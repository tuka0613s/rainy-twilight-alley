(function(){const t=document.createElement("link").relList;if(t&&t.supports&&t.supports("modulepreload"))return;for(const s of document.querySelectorAll('link[rel="modulepreload"]'))n(s);new MutationObserver(s=>{for(const o of s)if(o.type==="childList")for(const r of o.addedNodes)r.tagName==="LINK"&&r.rel==="modulepreload"&&n(r)}).observe(document,{childList:!0,subtree:!0});function e(s){const o={};return s.integrity&&(o.integrity=s.integrity),s.referrerPolicy&&(o.referrerPolicy=s.referrerPolicy),s.crossOrigin==="use-credentials"?o.credentials="include":s.crossOrigin==="anonymous"?o.credentials="omit":o.credentials="same-origin",o}function n(s){if(s.ep)return;s.ep=!0;const o=e(s);fetch(s.href,o)}})();/**
 * @license
 * Copyright 2010-2025 Three.js Authors
 * SPDX-License-Identifier: MIT
 */const Wa="174",Lu=0,fc=1,Du=2,Ol=1,Va=2,ai=3,hi=0,cn=1,on=2,bi=0,ms=1,qo=2,hc=3,pc=4,Iu=5,Oi=100,Nu=101,Uu=102,Fu=103,Bu=104,Ou=200,ku=201,zu=202,Hu=203,Jr=204,jr=205,Gu=206,Wu=207,Vu=208,Xu=209,qu=210,Yu=211,$u=212,Zu=213,Ku=214,Qr=0,ta=1,ea=2,_s=3,na=4,ia=5,sa=6,oa=7,Xa=0,Ju=1,ju=2,An=0,Qu=1,td=2,ed=3,nd=4,id=5,kl=6,sd=7,zl=300,Ms=301,Ss=302,ra=303,aa=304,sr=306,We=1e3,Zt=1001,ca=1002,mn=1003,od=1004,no=1005,Fe=1006,fr=1007,li=1008,Jn=1009,Hl=1010,Gl=1011,Qs=1012,qa=1013,Gi=1014,Zn=1015,Sn=1016,Ya=1017,$a=1018,ys=1020,Wl=35902,Vl=1021,Xl=1022,Mn=1023,ql=1024,Yl=1025,gs=1026,ws=1027,Za=1028,Ka=1029,$l=1030,Ja=1031,ja=1033,Bo=33776,Oo=33777,ko=33778,zo=33779,la=35840,ua=35841,da=35842,fa=35843,ha=36196,pa=37492,ma=37496,ga=37808,va=37809,xa=37810,_a=37811,Ma=37812,Sa=37813,ya=37814,wa=37815,ba=37816,Ea=37817,Ta=37818,Aa=37819,Ra=37820,Ca=37821,Ho=36492,Pa=36494,La=36495,Zl=36283,Da=36284,Ia=36285,Na=36286,rd=3200,Qa=3201,tc=0,ad=1,Me="",te="srgb",Un="srgb-linear",Yo="linear",Te="srgb",qi=7680,mc=519,cd=512,ld=513,ud=514,Kl=515,dd=516,fd=517,hd=518,pd=519,Ua=35044,gc="300 es",Kn=2e3,$o=2001;class As{addEventListener(t,e){this._listeners===void 0&&(this._listeners={});const n=this._listeners;n[t]===void 0&&(n[t]=[]),n[t].indexOf(e)===-1&&n[t].push(e)}hasEventListener(t,e){const n=this._listeners;return n===void 0?!1:n[t]!==void 0&&n[t].indexOf(e)!==-1}removeEventListener(t,e){const n=this._listeners;if(n===void 0)return;const s=n[t];if(s!==void 0){const o=s.indexOf(e);o!==-1&&s.splice(o,1)}}dispatchEvent(t){const e=this._listeners;if(e===void 0)return;const n=e[t.type];if(n!==void 0){t.target=this;const s=n.slice(0);for(let o=0,r=s.length;o<r;o++)s[o].call(this,t);t.target=null}}}const tn=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"];let vc=1234567;const Ys=Math.PI/180,bs=180/Math.PI;function ui(){const i=Math.random()*4294967295|0,t=Math.random()*4294967295|0,e=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(tn[i&255]+tn[i>>8&255]+tn[i>>16&255]+tn[i>>24&255]+"-"+tn[t&255]+tn[t>>8&255]+"-"+tn[t>>16&15|64]+tn[t>>24&255]+"-"+tn[e&63|128]+tn[e>>8&255]+"-"+tn[e>>16&255]+tn[e>>24&255]+tn[n&255]+tn[n>>8&255]+tn[n>>16&255]+tn[n>>24&255]).toLowerCase()}function fe(i,t,e){return Math.max(t,Math.min(e,i))}function ec(i,t){return(i%t+t)%t}function md(i,t,e,n,s){return n+(i-t)*(s-n)/(e-t)}function gd(i,t,e){return i!==t?(e-i)/(t-i):0}function $s(i,t,e){return(1-e)*i+e*t}function vd(i,t,e,n){return $s(i,t,1-Math.exp(-e*n))}function xd(i,t=1){return t-Math.abs(ec(i,t*2)-t)}function _d(i,t,e){return i<=t?0:i>=e?1:(i=(i-t)/(e-t),i*i*(3-2*i))}function Md(i,t,e){return i<=t?0:i>=e?1:(i=(i-t)/(e-t),i*i*i*(i*(i*6-15)+10))}function Sd(i,t){return i+Math.floor(Math.random()*(t-i+1))}function yd(i,t){return i+Math.random()*(t-i)}function wd(i){return i*(.5-Math.random())}function bd(i){i!==void 0&&(vc=i);let t=vc+=1831565813;return t=Math.imul(t^t>>>15,t|1),t^=t+Math.imul(t^t>>>7,t|61),((t^t>>>14)>>>0)/4294967296}function Ed(i){return i*Ys}function Td(i){return i*bs}function Ad(i){return(i&i-1)===0&&i!==0}function Rd(i){return Math.pow(2,Math.ceil(Math.log(i)/Math.LN2))}function Cd(i){return Math.pow(2,Math.floor(Math.log(i)/Math.LN2))}function Pd(i,t,e,n,s){const o=Math.cos,r=Math.sin,a=o(e/2),c=r(e/2),d=o((t+n)/2),l=r((t+n)/2),u=o((t-n)/2),f=r((t-n)/2),h=o((n-t)/2),g=r((n-t)/2);switch(s){case"XYX":i.set(a*l,c*u,c*f,a*d);break;case"YZY":i.set(c*f,a*l,c*u,a*d);break;case"ZXZ":i.set(c*u,c*f,a*l,a*d);break;case"XZX":i.set(a*l,c*g,c*h,a*d);break;case"YXY":i.set(c*h,a*l,c*g,a*d);break;case"ZYZ":i.set(c*g,c*h,a*l,a*d);break;default:console.warn("THREE.MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+s)}}function Gn(i,t){switch(t.constructor){case Float32Array:return i;case Uint32Array:return i/4294967295;case Uint16Array:return i/65535;case Uint8Array:return i/255;case Int32Array:return Math.max(i/2147483647,-1);case Int16Array:return Math.max(i/32767,-1);case Int8Array:return Math.max(i/127,-1);default:throw new Error("Invalid component type.")}}function Ee(i,t){switch(t.constructor){case Float32Array:return i;case Uint32Array:return Math.round(i*4294967295);case Uint16Array:return Math.round(i*65535);case Uint8Array:return Math.round(i*255);case Int32Array:return Math.round(i*2147483647);case Int16Array:return Math.round(i*32767);case Int8Array:return Math.round(i*127);default:throw new Error("Invalid component type.")}}const di={DEG2RAD:Ys,RAD2DEG:bs,generateUUID:ui,clamp:fe,euclideanModulo:ec,mapLinear:md,inverseLerp:gd,lerp:$s,damp:vd,pingpong:xd,smoothstep:_d,smootherstep:Md,randInt:Sd,randFloat:yd,randFloatSpread:wd,seededRandom:bd,degToRad:Ed,radToDeg:Td,isPowerOfTwo:Ad,ceilPowerOfTwo:Rd,floorPowerOfTwo:Cd,setQuaternionFromProperEuler:Pd,normalize:Ee,denormalize:Gn};class Lt{constructor(t=0,e=0){Lt.prototype.isVector2=!0,this.x=t,this.y=e}get width(){return this.x}set width(t){this.x=t}get height(){return this.y}set height(t){this.y=t}set(t,e){return this.x=t,this.y=e,this}setScalar(t){return this.x=t,this.y=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y)}copy(t){return this.x=t.x,this.y=t.y,this}add(t){return this.x+=t.x,this.y+=t.y,this}addScalar(t){return this.x+=t,this.y+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this}subScalar(t){return this.x-=t,this.y-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this}multiply(t){return this.x*=t.x,this.y*=t.y,this}multiplyScalar(t){return this.x*=t,this.y*=t,this}divide(t){return this.x/=t.x,this.y/=t.y,this}divideScalar(t){return this.multiplyScalar(1/t)}applyMatrix3(t){const e=this.x,n=this.y,s=t.elements;return this.x=s[0]*e+s[3]*n+s[6],this.y=s[1]*e+s[4]*n+s[7],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this}clamp(t,e){return this.x=fe(this.x,t.x,e.x),this.y=fe(this.y,t.y,e.y),this}clampScalar(t,e){return this.x=fe(this.x,t,e),this.y=fe(this.y,t,e),this}clampLength(t,e){const n=this.length();return this.divideScalar(n||1).multiplyScalar(fe(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(t){return this.x*t.x+this.y*t.y}cross(t){return this.x*t.y-this.y*t.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(t){const e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;const n=this.dot(t)/e;return Math.acos(fe(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){const e=this.x-t.x,n=this.y-t.y;return e*e+n*n}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this}equals(t){return t.x===this.x&&t.y===this.y}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this}rotateAround(t,e){const n=Math.cos(e),s=Math.sin(e),o=this.x-t.x,r=this.y-t.y;return this.x=o*n-r*s+t.x,this.y=o*s+r*n+t.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}}class de{constructor(t,e,n,s,o,r,a,c,d){de.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],t!==void 0&&this.set(t,e,n,s,o,r,a,c,d)}set(t,e,n,s,o,r,a,c,d){const l=this.elements;return l[0]=t,l[1]=s,l[2]=a,l[3]=e,l[4]=o,l[5]=c,l[6]=n,l[7]=r,l[8]=d,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(t){const e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],this}extractBasis(t,e,n){return t.setFromMatrix3Column(this,0),e.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(t){const e=t.elements;return this.set(e[0],e[4],e[8],e[1],e[5],e[9],e[2],e[6],e[10]),this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){const n=t.elements,s=e.elements,o=this.elements,r=n[0],a=n[3],c=n[6],d=n[1],l=n[4],u=n[7],f=n[2],h=n[5],g=n[8],v=s[0],m=s[3],p=s[6],S=s[1],M=s[4],x=s[7],T=s[2],w=s[5],E=s[8];return o[0]=r*v+a*S+c*T,o[3]=r*m+a*M+c*w,o[6]=r*p+a*x+c*E,o[1]=d*v+l*S+u*T,o[4]=d*m+l*M+u*w,o[7]=d*p+l*x+u*E,o[2]=f*v+h*S+g*T,o[5]=f*m+h*M+g*w,o[8]=f*p+h*x+g*E,this}multiplyScalar(t){const e=this.elements;return e[0]*=t,e[3]*=t,e[6]*=t,e[1]*=t,e[4]*=t,e[7]*=t,e[2]*=t,e[5]*=t,e[8]*=t,this}determinant(){const t=this.elements,e=t[0],n=t[1],s=t[2],o=t[3],r=t[4],a=t[5],c=t[6],d=t[7],l=t[8];return e*r*l-e*a*d-n*o*l+n*a*c+s*o*d-s*r*c}invert(){const t=this.elements,e=t[0],n=t[1],s=t[2],o=t[3],r=t[4],a=t[5],c=t[6],d=t[7],l=t[8],u=l*r-a*d,f=a*c-l*o,h=d*o-r*c,g=e*u+n*f+s*h;if(g===0)return this.set(0,0,0,0,0,0,0,0,0);const v=1/g;return t[0]=u*v,t[1]=(s*d-l*n)*v,t[2]=(a*n-s*r)*v,t[3]=f*v,t[4]=(l*e-s*c)*v,t[5]=(s*o-a*e)*v,t[6]=h*v,t[7]=(n*c-d*e)*v,t[8]=(r*e-n*o)*v,this}transpose(){let t;const e=this.elements;return t=e[1],e[1]=e[3],e[3]=t,t=e[2],e[2]=e[6],e[6]=t,t=e[5],e[5]=e[7],e[7]=t,this}getNormalMatrix(t){return this.setFromMatrix4(t).invert().transpose()}transposeIntoArray(t){const e=this.elements;return t[0]=e[0],t[1]=e[3],t[2]=e[6],t[3]=e[1],t[4]=e[4],t[5]=e[7],t[6]=e[2],t[7]=e[5],t[8]=e[8],this}setUvTransform(t,e,n,s,o,r,a){const c=Math.cos(o),d=Math.sin(o);return this.set(n*c,n*d,-n*(c*r+d*a)+r+t,-s*d,s*c,-s*(-d*r+c*a)+a+e,0,0,1),this}scale(t,e){return this.premultiply(hr.makeScale(t,e)),this}rotate(t){return this.premultiply(hr.makeRotation(-t)),this}translate(t,e){return this.premultiply(hr.makeTranslation(t,e)),this}makeTranslation(t,e){return t.isVector2?this.set(1,0,t.x,0,1,t.y,0,0,1):this.set(1,0,t,0,1,e,0,0,1),this}makeRotation(t){const e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,n,e,0,0,0,1),this}makeScale(t,e){return this.set(t,0,0,0,e,0,0,0,1),this}equals(t){const e=this.elements,n=t.elements;for(let s=0;s<9;s++)if(e[s]!==n[s])return!1;return!0}fromArray(t,e=0){for(let n=0;n<9;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){const n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t}clone(){return new this.constructor().fromArray(this.elements)}}const hr=new de;function Jl(i){for(let t=i.length-1;t>=0;--t)if(i[t]>=65535)return!0;return!1}function Zo(i){return document.createElementNS("http://www.w3.org/1999/xhtml",i)}function Ld(){const i=Zo("canvas");return i.style.display="block",i}const xc={};function Fi(i){i in xc||(xc[i]=!0,console.warn(i))}function Dd(i,t,e){return new Promise(function(n,s){function o(){switch(i.clientWaitSync(t,i.SYNC_FLUSH_COMMANDS_BIT,0)){case i.WAIT_FAILED:s();break;case i.TIMEOUT_EXPIRED:setTimeout(o,e);break;default:n()}}setTimeout(o,e)})}function Id(i){const t=i.elements;t[2]=.5*t[2]+.5*t[3],t[6]=.5*t[6]+.5*t[7],t[10]=.5*t[10]+.5*t[11],t[14]=.5*t[14]+.5*t[15]}function Nd(i){const t=i.elements;t[11]===-1?(t[10]=-t[10]-1,t[14]=-t[14]):(t[10]=-t[10],t[14]=-t[14]+1)}const _c=new de().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),Mc=new de().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function Ud(){const i={enabled:!0,workingColorSpace:Un,spaces:{},convert:function(s,o,r){return this.enabled===!1||o===r||!o||!r||(this.spaces[o].transfer===Te&&(s.r=fi(s.r),s.g=fi(s.g),s.b=fi(s.b)),this.spaces[o].primaries!==this.spaces[r].primaries&&(s.applyMatrix3(this.spaces[o].toXYZ),s.applyMatrix3(this.spaces[r].fromXYZ)),this.spaces[r].transfer===Te&&(s.r=vs(s.r),s.g=vs(s.g),s.b=vs(s.b))),s},fromWorkingColorSpace:function(s,o){return this.convert(s,this.workingColorSpace,o)},toWorkingColorSpace:function(s,o){return this.convert(s,o,this.workingColorSpace)},getPrimaries:function(s){return this.spaces[s].primaries},getTransfer:function(s){return s===Me?Yo:this.spaces[s].transfer},getLuminanceCoefficients:function(s,o=this.workingColorSpace){return s.fromArray(this.spaces[o].luminanceCoefficients)},define:function(s){Object.assign(this.spaces,s)},_getMatrix:function(s,o,r){return s.copy(this.spaces[o].toXYZ).multiply(this.spaces[r].fromXYZ)},_getDrawingBufferColorSpace:function(s){return this.spaces[s].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(s=this.workingColorSpace){return this.spaces[s].workingColorSpaceConfig.unpackColorSpace}},t=[.64,.33,.3,.6,.15,.06],e=[.2126,.7152,.0722],n=[.3127,.329];return i.define({[Un]:{primaries:t,whitePoint:n,transfer:Yo,toXYZ:_c,fromXYZ:Mc,luminanceCoefficients:e,workingColorSpaceConfig:{unpackColorSpace:te},outputColorSpaceConfig:{drawingBufferColorSpace:te}},[te]:{primaries:t,whitePoint:n,transfer:Te,toXYZ:_c,fromXYZ:Mc,luminanceCoefficients:e,outputColorSpaceConfig:{drawingBufferColorSpace:te}}}),i}const _e=Ud();function fi(i){return i<.04045?i*.0773993808:Math.pow(i*.9478672986+.0521327014,2.4)}function vs(i){return i<.0031308?i*12.92:1.055*Math.pow(i,.41666)-.055}let Yi;class Fd{static getDataURL(t){if(/^data:/i.test(t.src)||typeof HTMLCanvasElement>"u")return t.src;let e;if(t instanceof HTMLCanvasElement)e=t;else{Yi===void 0&&(Yi=Zo("canvas")),Yi.width=t.width,Yi.height=t.height;const n=Yi.getContext("2d");t instanceof ImageData?n.putImageData(t,0,0):n.drawImage(t,0,0,t.width,t.height),e=Yi}return e.toDataURL("image/png")}static sRGBToLinear(t){if(typeof HTMLImageElement<"u"&&t instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&t instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&t instanceof ImageBitmap){const e=Zo("canvas");e.width=t.width,e.height=t.height;const n=e.getContext("2d");n.drawImage(t,0,0,t.width,t.height);const s=n.getImageData(0,0,t.width,t.height),o=s.data;for(let r=0;r<o.length;r++)o[r]=fi(o[r]/255)*255;return n.putImageData(s,0,0),e}else if(t.data){const e=t.data.slice(0);for(let n=0;n<e.length;n++)e instanceof Uint8Array||e instanceof Uint8ClampedArray?e[n]=Math.floor(fi(e[n]/255)*255):e[n]=fi(e[n]);return{data:e,width:t.width,height:t.height}}else return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),t}}let Bd=0;class nc{constructor(t=null){this.isSource=!0,Object.defineProperty(this,"id",{value:Bd++}),this.uuid=ui(),this.data=t,this.dataReady=!0,this.version=0}set needsUpdate(t){t===!0&&this.version++}toJSON(t){const e=t===void 0||typeof t=="string";if(!e&&t.images[this.uuid]!==void 0)return t.images[this.uuid];const n={uuid:this.uuid,url:""},s=this.data;if(s!==null){let o;if(Array.isArray(s)){o=[];for(let r=0,a=s.length;r<a;r++)s[r].isDataTexture?o.push(pr(s[r].image)):o.push(pr(s[r]))}else o=pr(s);n.url=o}return e||(t.images[this.uuid]=n),n}}function pr(i){return typeof HTMLImageElement<"u"&&i instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&i instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&i instanceof ImageBitmap?Fd.getDataURL(i):i.data?{data:Array.from(i.data),width:i.width,height:i.height,type:i.data.constructor.name}:(console.warn("THREE.Texture: Unable to serialize Texture."),{})}let Od=0;class ln extends As{constructor(t=ln.DEFAULT_IMAGE,e=ln.DEFAULT_MAPPING,n=Zt,s=Zt,o=Fe,r=li,a=Mn,c=Jn,d=ln.DEFAULT_ANISOTROPY,l=Me){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:Od++}),this.uuid=ui(),this.name="",this.source=new nc(t),this.mipmaps=[],this.mapping=e,this.channel=0,this.wrapS=n,this.wrapT=s,this.magFilter=o,this.minFilter=r,this.anisotropy=d,this.format=a,this.internalFormat=null,this.type=c,this.offset=new Lt(0,0),this.repeat=new Lt(1,1),this.center=new Lt(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new de,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=l,this.userData={},this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.pmremVersion=0}get image(){return this.source.data}set image(t=null){this.source.data=t}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}clone(){return new this.constructor().copy(this)}copy(t){return this.name=t.name,this.source=t.source,this.mipmaps=t.mipmaps.slice(0),this.mapping=t.mapping,this.channel=t.channel,this.wrapS=t.wrapS,this.wrapT=t.wrapT,this.magFilter=t.magFilter,this.minFilter=t.minFilter,this.anisotropy=t.anisotropy,this.format=t.format,this.internalFormat=t.internalFormat,this.type=t.type,this.offset.copy(t.offset),this.repeat.copy(t.repeat),this.center.copy(t.center),this.rotation=t.rotation,this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrix.copy(t.matrix),this.generateMipmaps=t.generateMipmaps,this.premultiplyAlpha=t.premultiplyAlpha,this.flipY=t.flipY,this.unpackAlignment=t.unpackAlignment,this.colorSpace=t.colorSpace,this.renderTarget=t.renderTarget,this.isRenderTargetTexture=t.isRenderTargetTexture,this.userData=JSON.parse(JSON.stringify(t.userData)),this.needsUpdate=!0,this}toJSON(t){const e=t===void 0||typeof t=="string";if(!e&&t.textures[this.uuid]!==void 0)return t.textures[this.uuid];const n={metadata:{version:4.6,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(t).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),e||(t.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(t){if(this.mapping!==zl)return t;if(t.applyMatrix3(this.matrix),t.x<0||t.x>1)switch(this.wrapS){case We:t.x=t.x-Math.floor(t.x);break;case Zt:t.x=t.x<0?0:1;break;case ca:Math.abs(Math.floor(t.x)%2)===1?t.x=Math.ceil(t.x)-t.x:t.x=t.x-Math.floor(t.x);break}if(t.y<0||t.y>1)switch(this.wrapT){case We:t.y=t.y-Math.floor(t.y);break;case Zt:t.y=t.y<0?0:1;break;case ca:Math.abs(Math.floor(t.y)%2)===1?t.y=Math.ceil(t.y)-t.y:t.y=t.y-Math.floor(t.y);break}return this.flipY&&(t.y=1-t.y),t}set needsUpdate(t){t===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(t){t===!0&&this.pmremVersion++}}ln.DEFAULT_IMAGE=null;ln.DEFAULT_MAPPING=zl;ln.DEFAULT_ANISOTROPY=1;class be{constructor(t=0,e=0,n=0,s=1){be.prototype.isVector4=!0,this.x=t,this.y=e,this.z=n,this.w=s}get width(){return this.z}set width(t){this.z=t}get height(){return this.w}set height(t){this.w=t}set(t,e,n,s){return this.x=t,this.y=e,this.z=n,this.w=s,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this.w=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setW(t){return this.w=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;case 3:this.w=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this.w=t.w!==void 0?t.w:1,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this.w+=t.w,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this.w+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this.w=t.w+e.w,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this.w+=t.w*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this.w-=t.w,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this.w-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this.w=t.w-e.w,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this.w*=t.w,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this.w*=t,this}applyMatrix4(t){const e=this.x,n=this.y,s=this.z,o=this.w,r=t.elements;return this.x=r[0]*e+r[4]*n+r[8]*s+r[12]*o,this.y=r[1]*e+r[5]*n+r[9]*s+r[13]*o,this.z=r[2]*e+r[6]*n+r[10]*s+r[14]*o,this.w=r[3]*e+r[7]*n+r[11]*s+r[15]*o,this}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this.w/=t.w,this}divideScalar(t){return this.multiplyScalar(1/t)}setAxisAngleFromQuaternion(t){this.w=2*Math.acos(t.w);const e=Math.sqrt(1-t.w*t.w);return e<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=t.x/e,this.y=t.y/e,this.z=t.z/e),this}setAxisAngleFromRotationMatrix(t){let e,n,s,o;const c=t.elements,d=c[0],l=c[4],u=c[8],f=c[1],h=c[5],g=c[9],v=c[2],m=c[6],p=c[10];if(Math.abs(l-f)<.01&&Math.abs(u-v)<.01&&Math.abs(g-m)<.01){if(Math.abs(l+f)<.1&&Math.abs(u+v)<.1&&Math.abs(g+m)<.1&&Math.abs(d+h+p-3)<.1)return this.set(1,0,0,0),this;e=Math.PI;const M=(d+1)/2,x=(h+1)/2,T=(p+1)/2,w=(l+f)/4,E=(u+v)/4,C=(g+m)/4;return M>x&&M>T?M<.01?(n=0,s=.707106781,o=.707106781):(n=Math.sqrt(M),s=w/n,o=E/n):x>T?x<.01?(n=.707106781,s=0,o=.707106781):(s=Math.sqrt(x),n=w/s,o=C/s):T<.01?(n=.707106781,s=.707106781,o=0):(o=Math.sqrt(T),n=E/o,s=C/o),this.set(n,s,o,e),this}let S=Math.sqrt((m-g)*(m-g)+(u-v)*(u-v)+(f-l)*(f-l));return Math.abs(S)<.001&&(S=1),this.x=(m-g)/S,this.y=(u-v)/S,this.z=(f-l)/S,this.w=Math.acos((d+h+p-1)/2),this}setFromMatrixPosition(t){const e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this.w=e[15],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this.w=Math.min(this.w,t.w),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this.w=Math.max(this.w,t.w),this}clamp(t,e){return this.x=fe(this.x,t.x,e.x),this.y=fe(this.y,t.y,e.y),this.z=fe(this.z,t.z,e.z),this.w=fe(this.w,t.w,e.w),this}clampScalar(t,e){return this.x=fe(this.x,t,e),this.y=fe(this.y,t,e),this.z=fe(this.z,t,e),this.w=fe(this.w,t,e),this}clampLength(t,e){const n=this.length();return this.divideScalar(n||1).multiplyScalar(fe(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z+this.w*t.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this.w+=(t.w-this.w)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this.w=t.w+(e.w-t.w)*n,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z&&t.w===this.w}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this.w=t[e+3],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t[e+3]=this.w,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this.w=t.getW(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}}class kd extends As{constructor(t=1,e=1,n={}){super(),this.isRenderTarget=!0,this.width=t,this.height=e,this.depth=1,this.scissor=new be(0,0,t,e),this.scissorTest=!1,this.viewport=new be(0,0,t,e);const s={width:t,height:e,depth:1};n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:Fe,depthBuffer:!0,stencilBuffer:!1,resolveDepthBuffer:!0,resolveStencilBuffer:!0,depthTexture:null,samples:0,count:1},n);const o=new ln(s,n.mapping,n.wrapS,n.wrapT,n.magFilter,n.minFilter,n.format,n.type,n.anisotropy,n.colorSpace);o.flipY=!1,o.generateMipmaps=n.generateMipmaps,o.internalFormat=n.internalFormat,this.textures=[];const r=n.count;for(let a=0;a<r;a++)this.textures[a]=o.clone(),this.textures[a].isRenderTargetTexture=!0,this.textures[a].renderTarget=this;this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this._depthTexture=null,this.depthTexture=n.depthTexture,this.samples=n.samples}get texture(){return this.textures[0]}set texture(t){this.textures[0]=t}set depthTexture(t){this._depthTexture!==null&&(this._depthTexture.renderTarget=null),t!==null&&(t.renderTarget=this),this._depthTexture=t}get depthTexture(){return this._depthTexture}setSize(t,e,n=1){if(this.width!==t||this.height!==e||this.depth!==n){this.width=t,this.height=e,this.depth=n;for(let s=0,o=this.textures.length;s<o;s++)this.textures[s].image.width=t,this.textures[s].image.height=e,this.textures[s].image.depth=n;this.dispose()}this.viewport.set(0,0,t,e),this.scissor.set(0,0,t,e)}clone(){return new this.constructor().copy(this)}copy(t){this.width=t.width,this.height=t.height,this.depth=t.depth,this.scissor.copy(t.scissor),this.scissorTest=t.scissorTest,this.viewport.copy(t.viewport),this.textures.length=0;for(let e=0,n=t.textures.length;e<n;e++){this.textures[e]=t.textures[e].clone(),this.textures[e].isRenderTargetTexture=!0,this.textures[e].renderTarget=this;const s=Object.assign({},t.textures[e].image);this.textures[e].source=new nc(s)}return this.depthBuffer=t.depthBuffer,this.stencilBuffer=t.stencilBuffer,this.resolveDepthBuffer=t.resolveDepthBuffer,this.resolveStencilBuffer=t.resolveStencilBuffer,t.depthTexture!==null&&(this.depthTexture=t.depthTexture.clone()),this.samples=t.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}}class jn extends kd{constructor(t=1,e=1,n={}){super(t,e,n),this.isWebGLRenderTarget=!0}}class jl extends ln{constructor(t=null,e=1,n=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:t,width:e,height:n,depth:s},this.magFilter=mn,this.minFilter=mn,this.wrapR=Zt,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}addLayerUpdate(t){this.layerUpdates.add(t)}clearLayerUpdates(){this.layerUpdates.clear()}}class zd extends ln{constructor(t=null,e=1,n=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:t,width:e,height:n,depth:s},this.magFilter=mn,this.minFilter=mn,this.wrapR=Zt,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}}class Ce{constructor(t=0,e=0,n=0,s=1){this.isQuaternion=!0,this._x=t,this._y=e,this._z=n,this._w=s}static slerpFlat(t,e,n,s,o,r,a){let c=n[s+0],d=n[s+1],l=n[s+2],u=n[s+3];const f=o[r+0],h=o[r+1],g=o[r+2],v=o[r+3];if(a===0){t[e+0]=c,t[e+1]=d,t[e+2]=l,t[e+3]=u;return}if(a===1){t[e+0]=f,t[e+1]=h,t[e+2]=g,t[e+3]=v;return}if(u!==v||c!==f||d!==h||l!==g){let m=1-a;const p=c*f+d*h+l*g+u*v,S=p>=0?1:-1,M=1-p*p;if(M>Number.EPSILON){const T=Math.sqrt(M),w=Math.atan2(T,p*S);m=Math.sin(m*w)/T,a=Math.sin(a*w)/T}const x=a*S;if(c=c*m+f*x,d=d*m+h*x,l=l*m+g*x,u=u*m+v*x,m===1-a){const T=1/Math.sqrt(c*c+d*d+l*l+u*u);c*=T,d*=T,l*=T,u*=T}}t[e]=c,t[e+1]=d,t[e+2]=l,t[e+3]=u}static multiplyQuaternionsFlat(t,e,n,s,o,r){const a=n[s],c=n[s+1],d=n[s+2],l=n[s+3],u=o[r],f=o[r+1],h=o[r+2],g=o[r+3];return t[e]=a*g+l*u+c*h-d*f,t[e+1]=c*g+l*f+d*u-a*h,t[e+2]=d*g+l*h+a*f-c*u,t[e+3]=l*g-a*u-c*f-d*h,t}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get w(){return this._w}set w(t){this._w=t,this._onChangeCallback()}set(t,e,n,s){return this._x=t,this._y=e,this._z=n,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(t){return this._x=t.x,this._y=t.y,this._z=t.z,this._w=t.w,this._onChangeCallback(),this}setFromEuler(t,e=!0){const n=t._x,s=t._y,o=t._z,r=t._order,a=Math.cos,c=Math.sin,d=a(n/2),l=a(s/2),u=a(o/2),f=c(n/2),h=c(s/2),g=c(o/2);switch(r){case"XYZ":this._x=f*l*u+d*h*g,this._y=d*h*u-f*l*g,this._z=d*l*g+f*h*u,this._w=d*l*u-f*h*g;break;case"YXZ":this._x=f*l*u+d*h*g,this._y=d*h*u-f*l*g,this._z=d*l*g-f*h*u,this._w=d*l*u+f*h*g;break;case"ZXY":this._x=f*l*u-d*h*g,this._y=d*h*u+f*l*g,this._z=d*l*g+f*h*u,this._w=d*l*u-f*h*g;break;case"ZYX":this._x=f*l*u-d*h*g,this._y=d*h*u+f*l*g,this._z=d*l*g-f*h*u,this._w=d*l*u+f*h*g;break;case"YZX":this._x=f*l*u+d*h*g,this._y=d*h*u+f*l*g,this._z=d*l*g-f*h*u,this._w=d*l*u-f*h*g;break;case"XZY":this._x=f*l*u-d*h*g,this._y=d*h*u-f*l*g,this._z=d*l*g+f*h*u,this._w=d*l*u+f*h*g;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+r)}return e===!0&&this._onChangeCallback(),this}setFromAxisAngle(t,e){const n=e/2,s=Math.sin(n);return this._x=t.x*s,this._y=t.y*s,this._z=t.z*s,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(t){const e=t.elements,n=e[0],s=e[4],o=e[8],r=e[1],a=e[5],c=e[9],d=e[2],l=e[6],u=e[10],f=n+a+u;if(f>0){const h=.5/Math.sqrt(f+1);this._w=.25/h,this._x=(l-c)*h,this._y=(o-d)*h,this._z=(r-s)*h}else if(n>a&&n>u){const h=2*Math.sqrt(1+n-a-u);this._w=(l-c)/h,this._x=.25*h,this._y=(s+r)/h,this._z=(o+d)/h}else if(a>u){const h=2*Math.sqrt(1+a-n-u);this._w=(o-d)/h,this._x=(s+r)/h,this._y=.25*h,this._z=(c+l)/h}else{const h=2*Math.sqrt(1+u-n-a);this._w=(r-s)/h,this._x=(o+d)/h,this._y=(c+l)/h,this._z=.25*h}return this._onChangeCallback(),this}setFromUnitVectors(t,e){let n=t.dot(e)+1;return n<Number.EPSILON?(n=0,Math.abs(t.x)>Math.abs(t.z)?(this._x=-t.y,this._y=t.x,this._z=0,this._w=n):(this._x=0,this._y=-t.z,this._z=t.y,this._w=n)):(this._x=t.y*e.z-t.z*e.y,this._y=t.z*e.x-t.x*e.z,this._z=t.x*e.y-t.y*e.x,this._w=n),this.normalize()}angleTo(t){return 2*Math.acos(Math.abs(fe(this.dot(t),-1,1)))}rotateTowards(t,e){const n=this.angleTo(t);if(n===0)return this;const s=Math.min(1,e/n);return this.slerp(t,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(t){return this._x*t._x+this._y*t._y+this._z*t._z+this._w*t._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let t=this.length();return t===0?(this._x=0,this._y=0,this._z=0,this._w=1):(t=1/t,this._x=this._x*t,this._y=this._y*t,this._z=this._z*t,this._w=this._w*t),this._onChangeCallback(),this}multiply(t){return this.multiplyQuaternions(this,t)}premultiply(t){return this.multiplyQuaternions(t,this)}multiplyQuaternions(t,e){const n=t._x,s=t._y,o=t._z,r=t._w,a=e._x,c=e._y,d=e._z,l=e._w;return this._x=n*l+r*a+s*d-o*c,this._y=s*l+r*c+o*a-n*d,this._z=o*l+r*d+n*c-s*a,this._w=r*l-n*a-s*c-o*d,this._onChangeCallback(),this}slerp(t,e){if(e===0)return this;if(e===1)return this.copy(t);const n=this._x,s=this._y,o=this._z,r=this._w;let a=r*t._w+n*t._x+s*t._y+o*t._z;if(a<0?(this._w=-t._w,this._x=-t._x,this._y=-t._y,this._z=-t._z,a=-a):this.copy(t),a>=1)return this._w=r,this._x=n,this._y=s,this._z=o,this;const c=1-a*a;if(c<=Number.EPSILON){const h=1-e;return this._w=h*r+e*this._w,this._x=h*n+e*this._x,this._y=h*s+e*this._y,this._z=h*o+e*this._z,this.normalize(),this}const d=Math.sqrt(c),l=Math.atan2(d,a),u=Math.sin((1-e)*l)/d,f=Math.sin(e*l)/d;return this._w=r*u+this._w*f,this._x=n*u+this._x*f,this._y=s*u+this._y*f,this._z=o*u+this._z*f,this._onChangeCallback(),this}slerpQuaternions(t,e,n){return this.copy(t).slerp(e,n)}random(){const t=2*Math.PI*Math.random(),e=2*Math.PI*Math.random(),n=Math.random(),s=Math.sqrt(1-n),o=Math.sqrt(n);return this.set(s*Math.sin(t),s*Math.cos(t),o*Math.sin(e),o*Math.cos(e))}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._w===this._w}fromArray(t,e=0){return this._x=t[e],this._y=t[e+1],this._z=t[e+2],this._w=t[e+3],this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._w,t}fromBufferAttribute(t,e){return this._x=t.getX(e),this._y=t.getY(e),this._z=t.getZ(e),this._w=t.getW(e),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}}class R{constructor(t=0,e=0,n=0){R.prototype.isVector3=!0,this.x=t,this.y=e,this.z=n}set(t,e,n){return n===void 0&&(n=this.z),this.x=t,this.y=e,this.z=n,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this}multiplyVectors(t,e){return this.x=t.x*e.x,this.y=t.y*e.y,this.z=t.z*e.z,this}applyEuler(t){return this.applyQuaternion(Sc.setFromEuler(t))}applyAxisAngle(t,e){return this.applyQuaternion(Sc.setFromAxisAngle(t,e))}applyMatrix3(t){const e=this.x,n=this.y,s=this.z,o=t.elements;return this.x=o[0]*e+o[3]*n+o[6]*s,this.y=o[1]*e+o[4]*n+o[7]*s,this.z=o[2]*e+o[5]*n+o[8]*s,this}applyNormalMatrix(t){return this.applyMatrix3(t).normalize()}applyMatrix4(t){const e=this.x,n=this.y,s=this.z,o=t.elements,r=1/(o[3]*e+o[7]*n+o[11]*s+o[15]);return this.x=(o[0]*e+o[4]*n+o[8]*s+o[12])*r,this.y=(o[1]*e+o[5]*n+o[9]*s+o[13])*r,this.z=(o[2]*e+o[6]*n+o[10]*s+o[14])*r,this}applyQuaternion(t){const e=this.x,n=this.y,s=this.z,o=t.x,r=t.y,a=t.z,c=t.w,d=2*(r*s-a*n),l=2*(a*e-o*s),u=2*(o*n-r*e);return this.x=e+c*d+r*u-a*l,this.y=n+c*l+a*d-o*u,this.z=s+c*u+o*l-r*d,this}project(t){return this.applyMatrix4(t.matrixWorldInverse).applyMatrix4(t.projectionMatrix)}unproject(t){return this.applyMatrix4(t.projectionMatrixInverse).applyMatrix4(t.matrixWorld)}transformDirection(t){const e=this.x,n=this.y,s=this.z,o=t.elements;return this.x=o[0]*e+o[4]*n+o[8]*s,this.y=o[1]*e+o[5]*n+o[9]*s,this.z=o[2]*e+o[6]*n+o[10]*s,this.normalize()}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this}divideScalar(t){return this.multiplyScalar(1/t)}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this}clamp(t,e){return this.x=fe(this.x,t.x,e.x),this.y=fe(this.y,t.y,e.y),this.z=fe(this.z,t.z,e.z),this}clampScalar(t,e){return this.x=fe(this.x,t,e),this.y=fe(this.y,t,e),this.z=fe(this.z,t,e),this}clampLength(t,e){const n=this.length();return this.divideScalar(n||1).multiplyScalar(fe(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this}cross(t){return this.crossVectors(this,t)}crossVectors(t,e){const n=t.x,s=t.y,o=t.z,r=e.x,a=e.y,c=e.z;return this.x=s*c-o*a,this.y=o*r-n*c,this.z=n*a-s*r,this}projectOnVector(t){const e=t.lengthSq();if(e===0)return this.set(0,0,0);const n=t.dot(this)/e;return this.copy(t).multiplyScalar(n)}projectOnPlane(t){return mr.copy(this).projectOnVector(t),this.sub(mr)}reflect(t){return this.sub(mr.copy(t).multiplyScalar(2*this.dot(t)))}angleTo(t){const e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;const n=this.dot(t)/e;return Math.acos(fe(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){const e=this.x-t.x,n=this.y-t.y,s=this.z-t.z;return e*e+n*n+s*s}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)+Math.abs(this.z-t.z)}setFromSpherical(t){return this.setFromSphericalCoords(t.radius,t.phi,t.theta)}setFromSphericalCoords(t,e,n){const s=Math.sin(e)*t;return this.x=s*Math.sin(n),this.y=Math.cos(e)*t,this.z=s*Math.cos(n),this}setFromCylindrical(t){return this.setFromCylindricalCoords(t.radius,t.theta,t.y)}setFromCylindricalCoords(t,e,n){return this.x=t*Math.sin(e),this.y=n,this.z=t*Math.cos(e),this}setFromMatrixPosition(t){const e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this}setFromMatrixScale(t){const e=this.setFromMatrixColumn(t,0).length(),n=this.setFromMatrixColumn(t,1).length(),s=this.setFromMatrixColumn(t,2).length();return this.x=e,this.y=n,this.z=s,this}setFromMatrixColumn(t,e){return this.fromArray(t.elements,e*4)}setFromMatrix3Column(t,e){return this.fromArray(t.elements,e*3)}setFromEuler(t){return this.x=t._x,this.y=t._y,this.z=t._z,this}setFromColor(t){return this.x=t.r,this.y=t.g,this.z=t.b,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){const t=Math.random()*Math.PI*2,e=Math.random()*2-1,n=Math.sqrt(1-e*e);return this.x=n*Math.cos(t),this.y=e,this.z=n*Math.sin(t),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}}const mr=new R,Sc=new Ce;class Vi{constructor(t=new R(1/0,1/0,1/0),e=new R(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=t,this.max=e}set(t,e){return this.min.copy(t),this.max.copy(e),this}setFromArray(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e+=3)this.expandByPoint(kn.fromArray(t,e));return this}setFromBufferAttribute(t){this.makeEmpty();for(let e=0,n=t.count;e<n;e++)this.expandByPoint(kn.fromBufferAttribute(t,e));return this}setFromPoints(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e++)this.expandByPoint(t[e]);return this}setFromCenterAndSize(t,e){const n=kn.copy(e).multiplyScalar(.5);return this.min.copy(t).sub(n),this.max.copy(t).add(n),this}setFromObject(t,e=!1){return this.makeEmpty(),this.expandByObject(t,e)}clone(){return new this.constructor().copy(this)}copy(t){return this.min.copy(t.min),this.max.copy(t.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(t){return this.isEmpty()?t.set(0,0,0):t.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(t){return this.isEmpty()?t.set(0,0,0):t.subVectors(this.max,this.min)}expandByPoint(t){return this.min.min(t),this.max.max(t),this}expandByVector(t){return this.min.sub(t),this.max.add(t),this}expandByScalar(t){return this.min.addScalar(-t),this.max.addScalar(t),this}expandByObject(t,e=!1){t.updateWorldMatrix(!1,!1);const n=t.geometry;if(n!==void 0){const o=n.getAttribute("position");if(e===!0&&o!==void 0&&t.isInstancedMesh!==!0)for(let r=0,a=o.count;r<a;r++)t.isMesh===!0?t.getVertexPosition(r,kn):kn.fromBufferAttribute(o,r),kn.applyMatrix4(t.matrixWorld),this.expandByPoint(kn);else t.boundingBox!==void 0?(t.boundingBox===null&&t.computeBoundingBox(),io.copy(t.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),io.copy(n.boundingBox)),io.applyMatrix4(t.matrixWorld),this.union(io)}const s=t.children;for(let o=0,r=s.length;o<r;o++)this.expandByObject(s[o],e);return this}containsPoint(t){return t.x>=this.min.x&&t.x<=this.max.x&&t.y>=this.min.y&&t.y<=this.max.y&&t.z>=this.min.z&&t.z<=this.max.z}containsBox(t){return this.min.x<=t.min.x&&t.max.x<=this.max.x&&this.min.y<=t.min.y&&t.max.y<=this.max.y&&this.min.z<=t.min.z&&t.max.z<=this.max.z}getParameter(t,e){return e.set((t.x-this.min.x)/(this.max.x-this.min.x),(t.y-this.min.y)/(this.max.y-this.min.y),(t.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(t){return t.max.x>=this.min.x&&t.min.x<=this.max.x&&t.max.y>=this.min.y&&t.min.y<=this.max.y&&t.max.z>=this.min.z&&t.min.z<=this.max.z}intersectsSphere(t){return this.clampPoint(t.center,kn),kn.distanceToSquared(t.center)<=t.radius*t.radius}intersectsPlane(t){let e,n;return t.normal.x>0?(e=t.normal.x*this.min.x,n=t.normal.x*this.max.x):(e=t.normal.x*this.max.x,n=t.normal.x*this.min.x),t.normal.y>0?(e+=t.normal.y*this.min.y,n+=t.normal.y*this.max.y):(e+=t.normal.y*this.max.y,n+=t.normal.y*this.min.y),t.normal.z>0?(e+=t.normal.z*this.min.z,n+=t.normal.z*this.max.z):(e+=t.normal.z*this.max.z,n+=t.normal.z*this.min.z),e<=-t.constant&&n>=-t.constant}intersectsTriangle(t){if(this.isEmpty())return!1;this.getCenter(Ds),so.subVectors(this.max,Ds),$i.subVectors(t.a,Ds),Zi.subVectors(t.b,Ds),Ki.subVectors(t.c,Ds),gi.subVectors(Zi,$i),vi.subVectors(Ki,Zi),Ri.subVectors($i,Ki);let e=[0,-gi.z,gi.y,0,-vi.z,vi.y,0,-Ri.z,Ri.y,gi.z,0,-gi.x,vi.z,0,-vi.x,Ri.z,0,-Ri.x,-gi.y,gi.x,0,-vi.y,vi.x,0,-Ri.y,Ri.x,0];return!gr(e,$i,Zi,Ki,so)||(e=[1,0,0,0,1,0,0,0,1],!gr(e,$i,Zi,Ki,so))?!1:(oo.crossVectors(gi,vi),e=[oo.x,oo.y,oo.z],gr(e,$i,Zi,Ki,so))}clampPoint(t,e){return e.copy(t).clamp(this.min,this.max)}distanceToPoint(t){return this.clampPoint(t,kn).distanceTo(t)}getBoundingSphere(t){return this.isEmpty()?t.makeEmpty():(this.getCenter(t.center),t.radius=this.getSize(kn).length()*.5),t}intersect(t){return this.min.max(t.min),this.max.min(t.max),this.isEmpty()&&this.makeEmpty(),this}union(t){return this.min.min(t.min),this.max.max(t.max),this}applyMatrix4(t){return this.isEmpty()?this:(ni[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(t),ni[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(t),ni[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(t),ni[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(t),ni[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(t),ni[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(t),ni[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(t),ni[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(t),this.setFromPoints(ni),this)}translate(t){return this.min.add(t),this.max.add(t),this}equals(t){return t.min.equals(this.min)&&t.max.equals(this.max)}}const ni=[new R,new R,new R,new R,new R,new R,new R,new R],kn=new R,io=new Vi,$i=new R,Zi=new R,Ki=new R,gi=new R,vi=new R,Ri=new R,Ds=new R,so=new R,oo=new R,Ci=new R;function gr(i,t,e,n,s){for(let o=0,r=i.length-3;o<=r;o+=3){Ci.fromArray(i,o);const a=s.x*Math.abs(Ci.x)+s.y*Math.abs(Ci.y)+s.z*Math.abs(Ci.z),c=t.dot(Ci),d=e.dot(Ci),l=n.dot(Ci);if(Math.max(-Math.max(c,d,l),Math.min(c,d,l))>a)return!1}return!0}const Hd=new Vi,Is=new R,vr=new R;class Rs{constructor(t=new R,e=-1){this.isSphere=!0,this.center=t,this.radius=e}set(t,e){return this.center.copy(t),this.radius=e,this}setFromPoints(t,e){const n=this.center;e!==void 0?n.copy(e):Hd.setFromPoints(t).getCenter(n);let s=0;for(let o=0,r=t.length;o<r;o++)s=Math.max(s,n.distanceToSquared(t[o]));return this.radius=Math.sqrt(s),this}copy(t){return this.center.copy(t.center),this.radius=t.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(t){return t.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(t){return t.distanceTo(this.center)-this.radius}intersectsSphere(t){const e=this.radius+t.radius;return t.center.distanceToSquared(this.center)<=e*e}intersectsBox(t){return t.intersectsSphere(this)}intersectsPlane(t){return Math.abs(t.distanceToPoint(this.center))<=this.radius}clampPoint(t,e){const n=this.center.distanceToSquared(t);return e.copy(t),n>this.radius*this.radius&&(e.sub(this.center).normalize(),e.multiplyScalar(this.radius).add(this.center)),e}getBoundingBox(t){return this.isEmpty()?(t.makeEmpty(),t):(t.set(this.center,this.center),t.expandByScalar(this.radius),t)}applyMatrix4(t){return this.center.applyMatrix4(t),this.radius=this.radius*t.getMaxScaleOnAxis(),this}translate(t){return this.center.add(t),this}expandByPoint(t){if(this.isEmpty())return this.center.copy(t),this.radius=0,this;Is.subVectors(t,this.center);const e=Is.lengthSq();if(e>this.radius*this.radius){const n=Math.sqrt(e),s=(n-this.radius)*.5;this.center.addScaledVector(Is,s/n),this.radius+=s}return this}union(t){return t.isEmpty()?this:this.isEmpty()?(this.copy(t),this):(this.center.equals(t.center)===!0?this.radius=Math.max(this.radius,t.radius):(vr.subVectors(t.center,this.center).setLength(t.radius),this.expandByPoint(Is.copy(t.center).add(vr)),this.expandByPoint(Is.copy(t.center).sub(vr))),this)}equals(t){return t.center.equals(this.center)&&t.radius===this.radius}clone(){return new this.constructor().copy(this)}}const ii=new R,xr=new R,ro=new R,xi=new R,_r=new R,ao=new R,Mr=new R;class Ql{constructor(t=new R,e=new R(0,0,-1)){this.origin=t,this.direction=e}set(t,e){return this.origin.copy(t),this.direction.copy(e),this}copy(t){return this.origin.copy(t.origin),this.direction.copy(t.direction),this}at(t,e){return e.copy(this.origin).addScaledVector(this.direction,t)}lookAt(t){return this.direction.copy(t).sub(this.origin).normalize(),this}recast(t){return this.origin.copy(this.at(t,ii)),this}closestPointToPoint(t,e){e.subVectors(t,this.origin);const n=e.dot(this.direction);return n<0?e.copy(this.origin):e.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(t){return Math.sqrt(this.distanceSqToPoint(t))}distanceSqToPoint(t){const e=ii.subVectors(t,this.origin).dot(this.direction);return e<0?this.origin.distanceToSquared(t):(ii.copy(this.origin).addScaledVector(this.direction,e),ii.distanceToSquared(t))}distanceSqToSegment(t,e,n,s){xr.copy(t).add(e).multiplyScalar(.5),ro.copy(e).sub(t).normalize(),xi.copy(this.origin).sub(xr);const o=t.distanceTo(e)*.5,r=-this.direction.dot(ro),a=xi.dot(this.direction),c=-xi.dot(ro),d=xi.lengthSq(),l=Math.abs(1-r*r);let u,f,h,g;if(l>0)if(u=r*c-a,f=r*a-c,g=o*l,u>=0)if(f>=-g)if(f<=g){const v=1/l;u*=v,f*=v,h=u*(u+r*f+2*a)+f*(r*u+f+2*c)+d}else f=o,u=Math.max(0,-(r*f+a)),h=-u*u+f*(f+2*c)+d;else f=-o,u=Math.max(0,-(r*f+a)),h=-u*u+f*(f+2*c)+d;else f<=-g?(u=Math.max(0,-(-r*o+a)),f=u>0?-o:Math.min(Math.max(-o,-c),o),h=-u*u+f*(f+2*c)+d):f<=g?(u=0,f=Math.min(Math.max(-o,-c),o),h=f*(f+2*c)+d):(u=Math.max(0,-(r*o+a)),f=u>0?o:Math.min(Math.max(-o,-c),o),h=-u*u+f*(f+2*c)+d);else f=r>0?-o:o,u=Math.max(0,-(r*f+a)),h=-u*u+f*(f+2*c)+d;return n&&n.copy(this.origin).addScaledVector(this.direction,u),s&&s.copy(xr).addScaledVector(ro,f),h}intersectSphere(t,e){ii.subVectors(t.center,this.origin);const n=ii.dot(this.direction),s=ii.dot(ii)-n*n,o=t.radius*t.radius;if(s>o)return null;const r=Math.sqrt(o-s),a=n-r,c=n+r;return c<0?null:a<0?this.at(c,e):this.at(a,e)}intersectsSphere(t){return this.distanceSqToPoint(t.center)<=t.radius*t.radius}distanceToPlane(t){const e=t.normal.dot(this.direction);if(e===0)return t.distanceToPoint(this.origin)===0?0:null;const n=-(this.origin.dot(t.normal)+t.constant)/e;return n>=0?n:null}intersectPlane(t,e){const n=this.distanceToPlane(t);return n===null?null:this.at(n,e)}intersectsPlane(t){const e=t.distanceToPoint(this.origin);return e===0||t.normal.dot(this.direction)*e<0}intersectBox(t,e){let n,s,o,r,a,c;const d=1/this.direction.x,l=1/this.direction.y,u=1/this.direction.z,f=this.origin;return d>=0?(n=(t.min.x-f.x)*d,s=(t.max.x-f.x)*d):(n=(t.max.x-f.x)*d,s=(t.min.x-f.x)*d),l>=0?(o=(t.min.y-f.y)*l,r=(t.max.y-f.y)*l):(o=(t.max.y-f.y)*l,r=(t.min.y-f.y)*l),n>r||o>s||((o>n||isNaN(n))&&(n=o),(r<s||isNaN(s))&&(s=r),u>=0?(a=(t.min.z-f.z)*u,c=(t.max.z-f.z)*u):(a=(t.max.z-f.z)*u,c=(t.min.z-f.z)*u),n>c||a>s)||((a>n||n!==n)&&(n=a),(c<s||s!==s)&&(s=c),s<0)?null:this.at(n>=0?n:s,e)}intersectsBox(t){return this.intersectBox(t,ii)!==null}intersectTriangle(t,e,n,s,o){_r.subVectors(e,t),ao.subVectors(n,t),Mr.crossVectors(_r,ao);let r=this.direction.dot(Mr),a;if(r>0){if(s)return null;a=1}else if(r<0)a=-1,r=-r;else return null;xi.subVectors(this.origin,t);const c=a*this.direction.dot(ao.crossVectors(xi,ao));if(c<0)return null;const d=a*this.direction.dot(_r.cross(xi));if(d<0||c+d>r)return null;const l=-a*xi.dot(Mr);return l<0?null:this.at(l/r,o)}applyMatrix4(t){return this.origin.applyMatrix4(t),this.direction.transformDirection(t),this}equals(t){return t.origin.equals(this.origin)&&t.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}}class Vt{constructor(t,e,n,s,o,r,a,c,d,l,u,f,h,g,v,m){Vt.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],t!==void 0&&this.set(t,e,n,s,o,r,a,c,d,l,u,f,h,g,v,m)}set(t,e,n,s,o,r,a,c,d,l,u,f,h,g,v,m){const p=this.elements;return p[0]=t,p[4]=e,p[8]=n,p[12]=s,p[1]=o,p[5]=r,p[9]=a,p[13]=c,p[2]=d,p[6]=l,p[10]=u,p[14]=f,p[3]=h,p[7]=g,p[11]=v,p[15]=m,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new Vt().fromArray(this.elements)}copy(t){const e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],e[9]=n[9],e[10]=n[10],e[11]=n[11],e[12]=n[12],e[13]=n[13],e[14]=n[14],e[15]=n[15],this}copyPosition(t){const e=this.elements,n=t.elements;return e[12]=n[12],e[13]=n[13],e[14]=n[14],this}setFromMatrix3(t){const e=t.elements;return this.set(e[0],e[3],e[6],0,e[1],e[4],e[7],0,e[2],e[5],e[8],0,0,0,0,1),this}extractBasis(t,e,n){return t.setFromMatrixColumn(this,0),e.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this}makeBasis(t,e,n){return this.set(t.x,e.x,n.x,0,t.y,e.y,n.y,0,t.z,e.z,n.z,0,0,0,0,1),this}extractRotation(t){const e=this.elements,n=t.elements,s=1/Ji.setFromMatrixColumn(t,0).length(),o=1/Ji.setFromMatrixColumn(t,1).length(),r=1/Ji.setFromMatrixColumn(t,2).length();return e[0]=n[0]*s,e[1]=n[1]*s,e[2]=n[2]*s,e[3]=0,e[4]=n[4]*o,e[5]=n[5]*o,e[6]=n[6]*o,e[7]=0,e[8]=n[8]*r,e[9]=n[9]*r,e[10]=n[10]*r,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromEuler(t){const e=this.elements,n=t.x,s=t.y,o=t.z,r=Math.cos(n),a=Math.sin(n),c=Math.cos(s),d=Math.sin(s),l=Math.cos(o),u=Math.sin(o);if(t.order==="XYZ"){const f=r*l,h=r*u,g=a*l,v=a*u;e[0]=c*l,e[4]=-c*u,e[8]=d,e[1]=h+g*d,e[5]=f-v*d,e[9]=-a*c,e[2]=v-f*d,e[6]=g+h*d,e[10]=r*c}else if(t.order==="YXZ"){const f=c*l,h=c*u,g=d*l,v=d*u;e[0]=f+v*a,e[4]=g*a-h,e[8]=r*d,e[1]=r*u,e[5]=r*l,e[9]=-a,e[2]=h*a-g,e[6]=v+f*a,e[10]=r*c}else if(t.order==="ZXY"){const f=c*l,h=c*u,g=d*l,v=d*u;e[0]=f-v*a,e[4]=-r*u,e[8]=g+h*a,e[1]=h+g*a,e[5]=r*l,e[9]=v-f*a,e[2]=-r*d,e[6]=a,e[10]=r*c}else if(t.order==="ZYX"){const f=r*l,h=r*u,g=a*l,v=a*u;e[0]=c*l,e[4]=g*d-h,e[8]=f*d+v,e[1]=c*u,e[5]=v*d+f,e[9]=h*d-g,e[2]=-d,e[6]=a*c,e[10]=r*c}else if(t.order==="YZX"){const f=r*c,h=r*d,g=a*c,v=a*d;e[0]=c*l,e[4]=v-f*u,e[8]=g*u+h,e[1]=u,e[5]=r*l,e[9]=-a*l,e[2]=-d*l,e[6]=h*u+g,e[10]=f-v*u}else if(t.order==="XZY"){const f=r*c,h=r*d,g=a*c,v=a*d;e[0]=c*l,e[4]=-u,e[8]=d*l,e[1]=f*u+v,e[5]=r*l,e[9]=h*u-g,e[2]=g*u-h,e[6]=a*l,e[10]=v*u+f}return e[3]=0,e[7]=0,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromQuaternion(t){return this.compose(Gd,t,Wd)}lookAt(t,e,n){const s=this.elements;return bn.subVectors(t,e),bn.lengthSq()===0&&(bn.z=1),bn.normalize(),_i.crossVectors(n,bn),_i.lengthSq()===0&&(Math.abs(n.z)===1?bn.x+=1e-4:bn.z+=1e-4,bn.normalize(),_i.crossVectors(n,bn)),_i.normalize(),co.crossVectors(bn,_i),s[0]=_i.x,s[4]=co.x,s[8]=bn.x,s[1]=_i.y,s[5]=co.y,s[9]=bn.y,s[2]=_i.z,s[6]=co.z,s[10]=bn.z,this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){const n=t.elements,s=e.elements,o=this.elements,r=n[0],a=n[4],c=n[8],d=n[12],l=n[1],u=n[5],f=n[9],h=n[13],g=n[2],v=n[6],m=n[10],p=n[14],S=n[3],M=n[7],x=n[11],T=n[15],w=s[0],E=s[4],C=s[8],b=s[12],_=s[1],y=s[5],I=s[9],L=s[13],H=s[2],q=s[6],z=s[10],W=s[14],N=s[3],V=s[7],X=s[11],Q=s[15];return o[0]=r*w+a*_+c*H+d*N,o[4]=r*E+a*y+c*q+d*V,o[8]=r*C+a*I+c*z+d*X,o[12]=r*b+a*L+c*W+d*Q,o[1]=l*w+u*_+f*H+h*N,o[5]=l*E+u*y+f*q+h*V,o[9]=l*C+u*I+f*z+h*X,o[13]=l*b+u*L+f*W+h*Q,o[2]=g*w+v*_+m*H+p*N,o[6]=g*E+v*y+m*q+p*V,o[10]=g*C+v*I+m*z+p*X,o[14]=g*b+v*L+m*W+p*Q,o[3]=S*w+M*_+x*H+T*N,o[7]=S*E+M*y+x*q+T*V,o[11]=S*C+M*I+x*z+T*X,o[15]=S*b+M*L+x*W+T*Q,this}multiplyScalar(t){const e=this.elements;return e[0]*=t,e[4]*=t,e[8]*=t,e[12]*=t,e[1]*=t,e[5]*=t,e[9]*=t,e[13]*=t,e[2]*=t,e[6]*=t,e[10]*=t,e[14]*=t,e[3]*=t,e[7]*=t,e[11]*=t,e[15]*=t,this}determinant(){const t=this.elements,e=t[0],n=t[4],s=t[8],o=t[12],r=t[1],a=t[5],c=t[9],d=t[13],l=t[2],u=t[6],f=t[10],h=t[14],g=t[3],v=t[7],m=t[11],p=t[15];return g*(+o*c*u-s*d*u-o*a*f+n*d*f+s*a*h-n*c*h)+v*(+e*c*h-e*d*f+o*r*f-s*r*h+s*d*l-o*c*l)+m*(+e*d*u-e*a*h-o*r*u+n*r*h+o*a*l-n*d*l)+p*(-s*a*l-e*c*u+e*a*f+s*r*u-n*r*f+n*c*l)}transpose(){const t=this.elements;let e;return e=t[1],t[1]=t[4],t[4]=e,e=t[2],t[2]=t[8],t[8]=e,e=t[6],t[6]=t[9],t[9]=e,e=t[3],t[3]=t[12],t[12]=e,e=t[7],t[7]=t[13],t[13]=e,e=t[11],t[11]=t[14],t[14]=e,this}setPosition(t,e,n){const s=this.elements;return t.isVector3?(s[12]=t.x,s[13]=t.y,s[14]=t.z):(s[12]=t,s[13]=e,s[14]=n),this}invert(){const t=this.elements,e=t[0],n=t[1],s=t[2],o=t[3],r=t[4],a=t[5],c=t[6],d=t[7],l=t[8],u=t[9],f=t[10],h=t[11],g=t[12],v=t[13],m=t[14],p=t[15],S=u*m*d-v*f*d+v*c*h-a*m*h-u*c*p+a*f*p,M=g*f*d-l*m*d-g*c*h+r*m*h+l*c*p-r*f*p,x=l*v*d-g*u*d+g*a*h-r*v*h-l*a*p+r*u*p,T=g*u*c-l*v*c-g*a*f+r*v*f+l*a*m-r*u*m,w=e*S+n*M+s*x+o*T;if(w===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);const E=1/w;return t[0]=S*E,t[1]=(v*f*o-u*m*o-v*s*h+n*m*h+u*s*p-n*f*p)*E,t[2]=(a*m*o-v*c*o+v*s*d-n*m*d-a*s*p+n*c*p)*E,t[3]=(u*c*o-a*f*o-u*s*d+n*f*d+a*s*h-n*c*h)*E,t[4]=M*E,t[5]=(l*m*o-g*f*o+g*s*h-e*m*h-l*s*p+e*f*p)*E,t[6]=(g*c*o-r*m*o-g*s*d+e*m*d+r*s*p-e*c*p)*E,t[7]=(r*f*o-l*c*o+l*s*d-e*f*d-r*s*h+e*c*h)*E,t[8]=x*E,t[9]=(g*u*o-l*v*o-g*n*h+e*v*h+l*n*p-e*u*p)*E,t[10]=(r*v*o-g*a*o+g*n*d-e*v*d-r*n*p+e*a*p)*E,t[11]=(l*a*o-r*u*o-l*n*d+e*u*d+r*n*h-e*a*h)*E,t[12]=T*E,t[13]=(l*v*s-g*u*s+g*n*f-e*v*f-l*n*m+e*u*m)*E,t[14]=(g*a*s-r*v*s-g*n*c+e*v*c+r*n*m-e*a*m)*E,t[15]=(r*u*s-l*a*s+l*n*c-e*u*c-r*n*f+e*a*f)*E,this}scale(t){const e=this.elements,n=t.x,s=t.y,o=t.z;return e[0]*=n,e[4]*=s,e[8]*=o,e[1]*=n,e[5]*=s,e[9]*=o,e[2]*=n,e[6]*=s,e[10]*=o,e[3]*=n,e[7]*=s,e[11]*=o,this}getMaxScaleOnAxis(){const t=this.elements,e=t[0]*t[0]+t[1]*t[1]+t[2]*t[2],n=t[4]*t[4]+t[5]*t[5]+t[6]*t[6],s=t[8]*t[8]+t[9]*t[9]+t[10]*t[10];return Math.sqrt(Math.max(e,n,s))}makeTranslation(t,e,n){return t.isVector3?this.set(1,0,0,t.x,0,1,0,t.y,0,0,1,t.z,0,0,0,1):this.set(1,0,0,t,0,1,0,e,0,0,1,n,0,0,0,1),this}makeRotationX(t){const e=Math.cos(t),n=Math.sin(t);return this.set(1,0,0,0,0,e,-n,0,0,n,e,0,0,0,0,1),this}makeRotationY(t){const e=Math.cos(t),n=Math.sin(t);return this.set(e,0,n,0,0,1,0,0,-n,0,e,0,0,0,0,1),this}makeRotationZ(t){const e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,0,n,e,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(t,e){const n=Math.cos(e),s=Math.sin(e),o=1-n,r=t.x,a=t.y,c=t.z,d=o*r,l=o*a;return this.set(d*r+n,d*a-s*c,d*c+s*a,0,d*a+s*c,l*a+n,l*c-s*r,0,d*c-s*a,l*c+s*r,o*c*c+n,0,0,0,0,1),this}makeScale(t,e,n){return this.set(t,0,0,0,0,e,0,0,0,0,n,0,0,0,0,1),this}makeShear(t,e,n,s,o,r){return this.set(1,n,o,0,t,1,r,0,e,s,1,0,0,0,0,1),this}compose(t,e,n){const s=this.elements,o=e._x,r=e._y,a=e._z,c=e._w,d=o+o,l=r+r,u=a+a,f=o*d,h=o*l,g=o*u,v=r*l,m=r*u,p=a*u,S=c*d,M=c*l,x=c*u,T=n.x,w=n.y,E=n.z;return s[0]=(1-(v+p))*T,s[1]=(h+x)*T,s[2]=(g-M)*T,s[3]=0,s[4]=(h-x)*w,s[5]=(1-(f+p))*w,s[6]=(m+S)*w,s[7]=0,s[8]=(g+M)*E,s[9]=(m-S)*E,s[10]=(1-(f+v))*E,s[11]=0,s[12]=t.x,s[13]=t.y,s[14]=t.z,s[15]=1,this}decompose(t,e,n){const s=this.elements;let o=Ji.set(s[0],s[1],s[2]).length();const r=Ji.set(s[4],s[5],s[6]).length(),a=Ji.set(s[8],s[9],s[10]).length();this.determinant()<0&&(o=-o),t.x=s[12],t.y=s[13],t.z=s[14],zn.copy(this);const d=1/o,l=1/r,u=1/a;return zn.elements[0]*=d,zn.elements[1]*=d,zn.elements[2]*=d,zn.elements[4]*=l,zn.elements[5]*=l,zn.elements[6]*=l,zn.elements[8]*=u,zn.elements[9]*=u,zn.elements[10]*=u,e.setFromRotationMatrix(zn),n.x=o,n.y=r,n.z=a,this}makePerspective(t,e,n,s,o,r,a=Kn){const c=this.elements,d=2*o/(e-t),l=2*o/(n-s),u=(e+t)/(e-t),f=(n+s)/(n-s);let h,g;if(a===Kn)h=-(r+o)/(r-o),g=-2*r*o/(r-o);else if(a===$o)h=-r/(r-o),g=-r*o/(r-o);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+a);return c[0]=d,c[4]=0,c[8]=u,c[12]=0,c[1]=0,c[5]=l,c[9]=f,c[13]=0,c[2]=0,c[6]=0,c[10]=h,c[14]=g,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(t,e,n,s,o,r,a=Kn){const c=this.elements,d=1/(e-t),l=1/(n-s),u=1/(r-o),f=(e+t)*d,h=(n+s)*l;let g,v;if(a===Kn)g=(r+o)*u,v=-2*u;else if(a===$o)g=o*u,v=-1*u;else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+a);return c[0]=2*d,c[4]=0,c[8]=0,c[12]=-f,c[1]=0,c[5]=2*l,c[9]=0,c[13]=-h,c[2]=0,c[6]=0,c[10]=v,c[14]=-g,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(t){const e=this.elements,n=t.elements;for(let s=0;s<16;s++)if(e[s]!==n[s])return!1;return!0}fromArray(t,e=0){for(let n=0;n<16;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){const n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t[e+9]=n[9],t[e+10]=n[10],t[e+11]=n[11],t[e+12]=n[12],t[e+13]=n[13],t[e+14]=n[14],t[e+15]=n[15],t}}const Ji=new R,zn=new Vt,Gd=new R(0,0,0),Wd=new R(1,1,1),_i=new R,co=new R,bn=new R,yc=new Vt,wc=new Ce;class Oe{constructor(t=0,e=0,n=0,s=Oe.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=e,this._z=n,this._order=s}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get order(){return this._order}set order(t){this._order=t,this._onChangeCallback()}set(t,e,n,s=this._order){return this._x=t,this._y=e,this._z=n,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(t){return this._x=t._x,this._y=t._y,this._z=t._z,this._order=t._order,this._onChangeCallback(),this}setFromRotationMatrix(t,e=this._order,n=!0){const s=t.elements,o=s[0],r=s[4],a=s[8],c=s[1],d=s[5],l=s[9],u=s[2],f=s[6],h=s[10];switch(e){case"XYZ":this._y=Math.asin(fe(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(-l,h),this._z=Math.atan2(-r,o)):(this._x=Math.atan2(f,d),this._z=0);break;case"YXZ":this._x=Math.asin(-fe(l,-1,1)),Math.abs(l)<.9999999?(this._y=Math.atan2(a,h),this._z=Math.atan2(c,d)):(this._y=Math.atan2(-u,o),this._z=0);break;case"ZXY":this._x=Math.asin(fe(f,-1,1)),Math.abs(f)<.9999999?(this._y=Math.atan2(-u,h),this._z=Math.atan2(-r,d)):(this._y=0,this._z=Math.atan2(c,o));break;case"ZYX":this._y=Math.asin(-fe(u,-1,1)),Math.abs(u)<.9999999?(this._x=Math.atan2(f,h),this._z=Math.atan2(c,o)):(this._x=0,this._z=Math.atan2(-r,d));break;case"YZX":this._z=Math.asin(fe(c,-1,1)),Math.abs(c)<.9999999?(this._x=Math.atan2(-l,d),this._y=Math.atan2(-u,o)):(this._x=0,this._y=Math.atan2(a,h));break;case"XZY":this._z=Math.asin(-fe(r,-1,1)),Math.abs(r)<.9999999?(this._x=Math.atan2(f,d),this._y=Math.atan2(a,o)):(this._x=Math.atan2(-l,h),this._y=0);break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+e)}return this._order=e,n===!0&&this._onChangeCallback(),this}setFromQuaternion(t,e,n){return yc.makeRotationFromQuaternion(t),this.setFromRotationMatrix(yc,e,n)}setFromVector3(t,e=this._order){return this.set(t.x,t.y,t.z,e)}reorder(t){return wc.setFromEuler(this),this.setFromQuaternion(wc,t)}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._order===this._order}fromArray(t){return this._x=t[0],this._y=t[1],this._z=t[2],t[3]!==void 0&&(this._order=t[3]),this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._order,t}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}}Oe.DEFAULT_ORDER="XYZ";class tu{constructor(){this.mask=1}set(t){this.mask=(1<<t|0)>>>0}enable(t){this.mask|=1<<t|0}enableAll(){this.mask=-1}toggle(t){this.mask^=1<<t|0}disable(t){this.mask&=~(1<<t|0)}disableAll(){this.mask=0}test(t){return(this.mask&t.mask)!==0}isEnabled(t){return(this.mask&(1<<t|0))!==0}}let Vd=0;const bc=new R,ji=new Ce,si=new Vt,lo=new R,Ns=new R,Xd=new R,qd=new Ce,Ec=new R(1,0,0),Tc=new R(0,1,0),Ac=new R(0,0,1),Rc={type:"added"},Yd={type:"removed"},Qi={type:"childadded",child:null},Sr={type:"childremoved",child:null};class Ae extends As{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:Vd++}),this.uuid=ui(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=Ae.DEFAULT_UP.clone();const t=new R,e=new Oe,n=new Ce,s=new R(1,1,1);function o(){n.setFromEuler(e,!1)}function r(){e.setFromQuaternion(n,void 0,!1)}e._onChange(o),n._onChange(r),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:e},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new Vt},normalMatrix:{value:new de}}),this.matrix=new Vt,this.matrixWorld=new Vt,this.matrixAutoUpdate=Ae.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=Ae.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new tu,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(t){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(t),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(t){return this.quaternion.premultiply(t),this}setRotationFromAxisAngle(t,e){this.quaternion.setFromAxisAngle(t,e)}setRotationFromEuler(t){this.quaternion.setFromEuler(t,!0)}setRotationFromMatrix(t){this.quaternion.setFromRotationMatrix(t)}setRotationFromQuaternion(t){this.quaternion.copy(t)}rotateOnAxis(t,e){return ji.setFromAxisAngle(t,e),this.quaternion.multiply(ji),this}rotateOnWorldAxis(t,e){return ji.setFromAxisAngle(t,e),this.quaternion.premultiply(ji),this}rotateX(t){return this.rotateOnAxis(Ec,t)}rotateY(t){return this.rotateOnAxis(Tc,t)}rotateZ(t){return this.rotateOnAxis(Ac,t)}translateOnAxis(t,e){return bc.copy(t).applyQuaternion(this.quaternion),this.position.add(bc.multiplyScalar(e)),this}translateX(t){return this.translateOnAxis(Ec,t)}translateY(t){return this.translateOnAxis(Tc,t)}translateZ(t){return this.translateOnAxis(Ac,t)}localToWorld(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(this.matrixWorld)}worldToLocal(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(si.copy(this.matrixWorld).invert())}lookAt(t,e,n){t.isVector3?lo.copy(t):lo.set(t,e,n);const s=this.parent;this.updateWorldMatrix(!0,!1),Ns.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?si.lookAt(Ns,lo,this.up):si.lookAt(lo,Ns,this.up),this.quaternion.setFromRotationMatrix(si),s&&(si.extractRotation(s.matrixWorld),ji.setFromRotationMatrix(si),this.quaternion.premultiply(ji.invert()))}add(t){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.add(arguments[e]);return this}return t===this?(console.error("THREE.Object3D.add: object can't be added as a child of itself.",t),this):(t&&t.isObject3D?(t.removeFromParent(),t.parent=this,this.children.push(t),t.dispatchEvent(Rc),Qi.child=t,this.dispatchEvent(Qi),Qi.child=null):console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",t),this)}remove(t){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}const e=this.children.indexOf(t);return e!==-1&&(t.parent=null,this.children.splice(e,1),t.dispatchEvent(Yd),Sr.child=t,this.dispatchEvent(Sr),Sr.child=null),this}removeFromParent(){const t=this.parent;return t!==null&&t.remove(this),this}clear(){return this.remove(...this.children)}attach(t){return this.updateWorldMatrix(!0,!1),si.copy(this.matrixWorld).invert(),t.parent!==null&&(t.parent.updateWorldMatrix(!0,!1),si.multiply(t.parent.matrixWorld)),t.applyMatrix4(si),t.removeFromParent(),t.parent=this,this.children.push(t),t.updateWorldMatrix(!1,!0),t.dispatchEvent(Rc),Qi.child=t,this.dispatchEvent(Qi),Qi.child=null,this}getObjectById(t){return this.getObjectByProperty("id",t)}getObjectByName(t){return this.getObjectByProperty("name",t)}getObjectByProperty(t,e){if(this[t]===e)return this;for(let n=0,s=this.children.length;n<s;n++){const r=this.children[n].getObjectByProperty(t,e);if(r!==void 0)return r}}getObjectsByProperty(t,e,n=[]){this[t]===e&&n.push(this);const s=this.children;for(let o=0,r=s.length;o<r;o++)s[o].getObjectsByProperty(t,e,n);return n}getWorldPosition(t){return this.updateWorldMatrix(!0,!1),t.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Ns,t,Xd),t}getWorldScale(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Ns,qd,t),t}getWorldDirection(t){this.updateWorldMatrix(!0,!1);const e=this.matrixWorld.elements;return t.set(e[8],e[9],e[10]).normalize()}raycast(){}traverse(t){t(this);const e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].traverse(t)}traverseVisible(t){if(this.visible===!1)return;t(this);const e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].traverseVisible(t)}traverseAncestors(t){const e=this.parent;e!==null&&(t(e),e.traverseAncestors(t))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(t){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||t)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,t=!0);const e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].updateMatrixWorld(t)}updateWorldMatrix(t,e){const n=this.parent;if(t===!0&&n!==null&&n.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),e===!0){const s=this.children;for(let o=0,r=s.length;o<r;o++)s[o].updateWorldMatrix(!1,!0)}}toJSON(t){const e=t===void 0||typeof t=="string",n={};e&&(t={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.6,type:"Object",generator:"Object3D.toJSON"});const s={};s.uuid=this.uuid,s.type=this.type,this.name!==""&&(s.name=this.name),this.castShadow===!0&&(s.castShadow=!0),this.receiveShadow===!0&&(s.receiveShadow=!0),this.visible===!1&&(s.visible=!1),this.frustumCulled===!1&&(s.frustumCulled=!1),this.renderOrder!==0&&(s.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(s.matrixAutoUpdate=!1),this.isInstancedMesh&&(s.type="InstancedMesh",s.count=this.count,s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.visibility=this._visibility,s.active=this._active,s.bounds=this._bounds.map(a=>({boxInitialized:a.boxInitialized,boxMin:a.box.min.toArray(),boxMax:a.box.max.toArray(),sphereInitialized:a.sphereInitialized,sphereRadius:a.sphere.radius,sphereCenter:a.sphere.center.toArray()})),s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.geometryCount=this._geometryCount,s.matricesTexture=this._matricesTexture.toJSON(t),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(t)),this.boundingSphere!==null&&(s.boundingSphere={center:s.boundingSphere.center.toArray(),radius:s.boundingSphere.radius}),this.boundingBox!==null&&(s.boundingBox={min:s.boundingBox.min.toArray(),max:s.boundingBox.max.toArray()}));function o(a,c){return a[c.uuid]===void 0&&(a[c.uuid]=c.toJSON(t)),c.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(t).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(t).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=o(t.geometries,this.geometry);const a=this.geometry.parameters;if(a!==void 0&&a.shapes!==void 0){const c=a.shapes;if(Array.isArray(c))for(let d=0,l=c.length;d<l;d++){const u=c[d];o(t.shapes,u)}else o(t.shapes,c)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(o(t.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){const a=[];for(let c=0,d=this.material.length;c<d;c++)a.push(o(t.materials,this.material[c]));s.material=a}else s.material=o(t.materials,this.material);if(this.children.length>0){s.children=[];for(let a=0;a<this.children.length;a++)s.children.push(this.children[a].toJSON(t).object)}if(this.animations.length>0){s.animations=[];for(let a=0;a<this.animations.length;a++){const c=this.animations[a];s.animations.push(o(t.animations,c))}}if(e){const a=r(t.geometries),c=r(t.materials),d=r(t.textures),l=r(t.images),u=r(t.shapes),f=r(t.skeletons),h=r(t.animations),g=r(t.nodes);a.length>0&&(n.geometries=a),c.length>0&&(n.materials=c),d.length>0&&(n.textures=d),l.length>0&&(n.images=l),u.length>0&&(n.shapes=u),f.length>0&&(n.skeletons=f),h.length>0&&(n.animations=h),g.length>0&&(n.nodes=g)}return n.object=s,n;function r(a){const c=[];for(const d in a){const l=a[d];delete l.metadata,c.push(l)}return c}}clone(t){return new this.constructor().copy(this,t)}copy(t,e=!0){if(this.name=t.name,this.up.copy(t.up),this.position.copy(t.position),this.rotation.order=t.rotation.order,this.quaternion.copy(t.quaternion),this.scale.copy(t.scale),this.matrix.copy(t.matrix),this.matrixWorld.copy(t.matrixWorld),this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrixWorldAutoUpdate=t.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=t.matrixWorldNeedsUpdate,this.layers.mask=t.layers.mask,this.visible=t.visible,this.castShadow=t.castShadow,this.receiveShadow=t.receiveShadow,this.frustumCulled=t.frustumCulled,this.renderOrder=t.renderOrder,this.animations=t.animations.slice(),this.userData=JSON.parse(JSON.stringify(t.userData)),e===!0)for(let n=0;n<t.children.length;n++){const s=t.children[n];this.add(s.clone())}return this}}Ae.DEFAULT_UP=new R(0,1,0);Ae.DEFAULT_MATRIX_AUTO_UPDATE=!0;Ae.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;const Hn=new R,oi=new R,yr=new R,ri=new R,ts=new R,es=new R,Cc=new R,wr=new R,br=new R,Er=new R,Tr=new be,Ar=new be,Rr=new be;class Nn{constructor(t=new R,e=new R,n=new R){this.a=t,this.b=e,this.c=n}static getNormal(t,e,n,s){s.subVectors(n,e),Hn.subVectors(t,e),s.cross(Hn);const o=s.lengthSq();return o>0?s.multiplyScalar(1/Math.sqrt(o)):s.set(0,0,0)}static getBarycoord(t,e,n,s,o){Hn.subVectors(s,e),oi.subVectors(n,e),yr.subVectors(t,e);const r=Hn.dot(Hn),a=Hn.dot(oi),c=Hn.dot(yr),d=oi.dot(oi),l=oi.dot(yr),u=r*d-a*a;if(u===0)return o.set(0,0,0),null;const f=1/u,h=(d*c-a*l)*f,g=(r*l-a*c)*f;return o.set(1-h-g,g,h)}static containsPoint(t,e,n,s){return this.getBarycoord(t,e,n,s,ri)===null?!1:ri.x>=0&&ri.y>=0&&ri.x+ri.y<=1}static getInterpolation(t,e,n,s,o,r,a,c){return this.getBarycoord(t,e,n,s,ri)===null?(c.x=0,c.y=0,"z"in c&&(c.z=0),"w"in c&&(c.w=0),null):(c.setScalar(0),c.addScaledVector(o,ri.x),c.addScaledVector(r,ri.y),c.addScaledVector(a,ri.z),c)}static getInterpolatedAttribute(t,e,n,s,o,r){return Tr.setScalar(0),Ar.setScalar(0),Rr.setScalar(0),Tr.fromBufferAttribute(t,e),Ar.fromBufferAttribute(t,n),Rr.fromBufferAttribute(t,s),r.setScalar(0),r.addScaledVector(Tr,o.x),r.addScaledVector(Ar,o.y),r.addScaledVector(Rr,o.z),r}static isFrontFacing(t,e,n,s){return Hn.subVectors(n,e),oi.subVectors(t,e),Hn.cross(oi).dot(s)<0}set(t,e,n){return this.a.copy(t),this.b.copy(e),this.c.copy(n),this}setFromPointsAndIndices(t,e,n,s){return this.a.copy(t[e]),this.b.copy(t[n]),this.c.copy(t[s]),this}setFromAttributeAndIndices(t,e,n,s){return this.a.fromBufferAttribute(t,e),this.b.fromBufferAttribute(t,n),this.c.fromBufferAttribute(t,s),this}clone(){return new this.constructor().copy(this)}copy(t){return this.a.copy(t.a),this.b.copy(t.b),this.c.copy(t.c),this}getArea(){return Hn.subVectors(this.c,this.b),oi.subVectors(this.a,this.b),Hn.cross(oi).length()*.5}getMidpoint(t){return t.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return Nn.getNormal(this.a,this.b,this.c,t)}getPlane(t){return t.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,e){return Nn.getBarycoord(t,this.a,this.b,this.c,e)}getInterpolation(t,e,n,s,o){return Nn.getInterpolation(t,this.a,this.b,this.c,e,n,s,o)}containsPoint(t){return Nn.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return Nn.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(t){return t.intersectsTriangle(this)}closestPointToPoint(t,e){const n=this.a,s=this.b,o=this.c;let r,a;ts.subVectors(s,n),es.subVectors(o,n),wr.subVectors(t,n);const c=ts.dot(wr),d=es.dot(wr);if(c<=0&&d<=0)return e.copy(n);br.subVectors(t,s);const l=ts.dot(br),u=es.dot(br);if(l>=0&&u<=l)return e.copy(s);const f=c*u-l*d;if(f<=0&&c>=0&&l<=0)return r=c/(c-l),e.copy(n).addScaledVector(ts,r);Er.subVectors(t,o);const h=ts.dot(Er),g=es.dot(Er);if(g>=0&&h<=g)return e.copy(o);const v=h*d-c*g;if(v<=0&&d>=0&&g<=0)return a=d/(d-g),e.copy(n).addScaledVector(es,a);const m=l*g-h*u;if(m<=0&&u-l>=0&&h-g>=0)return Cc.subVectors(o,s),a=(u-l)/(u-l+(h-g)),e.copy(s).addScaledVector(Cc,a);const p=1/(m+v+f);return r=v*p,a=f*p,e.copy(n).addScaledVector(ts,r).addScaledVector(es,a)}equals(t){return t.a.equals(this.a)&&t.b.equals(this.b)&&t.c.equals(this.c)}}const eu={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},Mi={h:0,s:0,l:0},uo={h:0,s:0,l:0};function Cr(i,t,e){return e<0&&(e+=1),e>1&&(e-=1),e<1/6?i+(t-i)*6*e:e<1/2?t:e<2/3?i+(t-i)*6*(2/3-e):i}class Kt{constructor(t,e,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(t,e,n)}set(t,e,n){if(e===void 0&&n===void 0){const s=t;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(t,e,n);return this}setScalar(t){return this.r=t,this.g=t,this.b=t,this}setHex(t,e=te){return t=Math.floor(t),this.r=(t>>16&255)/255,this.g=(t>>8&255)/255,this.b=(t&255)/255,_e.toWorkingColorSpace(this,e),this}setRGB(t,e,n,s=_e.workingColorSpace){return this.r=t,this.g=e,this.b=n,_e.toWorkingColorSpace(this,s),this}setHSL(t,e,n,s=_e.workingColorSpace){if(t=ec(t,1),e=fe(e,0,1),n=fe(n,0,1),e===0)this.r=this.g=this.b=n;else{const o=n<=.5?n*(1+e):n+e-n*e,r=2*n-o;this.r=Cr(r,o,t+1/3),this.g=Cr(r,o,t),this.b=Cr(r,o,t-1/3)}return _e.toWorkingColorSpace(this,s),this}setStyle(t,e=te){function n(o){o!==void 0&&parseFloat(o)<1&&console.warn("THREE.Color: Alpha component of "+t+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(t)){let o;const r=s[1],a=s[2];switch(r){case"rgb":case"rgba":if(o=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(o[4]),this.setRGB(Math.min(255,parseInt(o[1],10))/255,Math.min(255,parseInt(o[2],10))/255,Math.min(255,parseInt(o[3],10))/255,e);if(o=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(o[4]),this.setRGB(Math.min(100,parseInt(o[1],10))/100,Math.min(100,parseInt(o[2],10))/100,Math.min(100,parseInt(o[3],10))/100,e);break;case"hsl":case"hsla":if(o=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(o[4]),this.setHSL(parseFloat(o[1])/360,parseFloat(o[2])/100,parseFloat(o[3])/100,e);break;default:console.warn("THREE.Color: Unknown color model "+t)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(t)){const o=s[1],r=o.length;if(r===3)return this.setRGB(parseInt(o.charAt(0),16)/15,parseInt(o.charAt(1),16)/15,parseInt(o.charAt(2),16)/15,e);if(r===6)return this.setHex(parseInt(o,16),e);console.warn("THREE.Color: Invalid hex color "+t)}else if(t&&t.length>0)return this.setColorName(t,e);return this}setColorName(t,e=te){const n=eu[t.toLowerCase()];return n!==void 0?this.setHex(n,e):console.warn("THREE.Color: Unknown color "+t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(t){return this.r=t.r,this.g=t.g,this.b=t.b,this}copySRGBToLinear(t){return this.r=fi(t.r),this.g=fi(t.g),this.b=fi(t.b),this}copyLinearToSRGB(t){return this.r=vs(t.r),this.g=vs(t.g),this.b=vs(t.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(t=te){return _e.fromWorkingColorSpace(en.copy(this),t),Math.round(fe(en.r*255,0,255))*65536+Math.round(fe(en.g*255,0,255))*256+Math.round(fe(en.b*255,0,255))}getHexString(t=te){return("000000"+this.getHex(t).toString(16)).slice(-6)}getHSL(t,e=_e.workingColorSpace){_e.fromWorkingColorSpace(en.copy(this),e);const n=en.r,s=en.g,o=en.b,r=Math.max(n,s,o),a=Math.min(n,s,o);let c,d;const l=(a+r)/2;if(a===r)c=0,d=0;else{const u=r-a;switch(d=l<=.5?u/(r+a):u/(2-r-a),r){case n:c=(s-o)/u+(s<o?6:0);break;case s:c=(o-n)/u+2;break;case o:c=(n-s)/u+4;break}c/=6}return t.h=c,t.s=d,t.l=l,t}getRGB(t,e=_e.workingColorSpace){return _e.fromWorkingColorSpace(en.copy(this),e),t.r=en.r,t.g=en.g,t.b=en.b,t}getStyle(t=te){_e.fromWorkingColorSpace(en.copy(this),t);const e=en.r,n=en.g,s=en.b;return t!==te?`color(${t} ${e.toFixed(3)} ${n.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(e*255)},${Math.round(n*255)},${Math.round(s*255)})`}offsetHSL(t,e,n){return this.getHSL(Mi),this.setHSL(Mi.h+t,Mi.s+e,Mi.l+n)}add(t){return this.r+=t.r,this.g+=t.g,this.b+=t.b,this}addColors(t,e){return this.r=t.r+e.r,this.g=t.g+e.g,this.b=t.b+e.b,this}addScalar(t){return this.r+=t,this.g+=t,this.b+=t,this}sub(t){return this.r=Math.max(0,this.r-t.r),this.g=Math.max(0,this.g-t.g),this.b=Math.max(0,this.b-t.b),this}multiply(t){return this.r*=t.r,this.g*=t.g,this.b*=t.b,this}multiplyScalar(t){return this.r*=t,this.g*=t,this.b*=t,this}lerp(t,e){return this.r+=(t.r-this.r)*e,this.g+=(t.g-this.g)*e,this.b+=(t.b-this.b)*e,this}lerpColors(t,e,n){return this.r=t.r+(e.r-t.r)*n,this.g=t.g+(e.g-t.g)*n,this.b=t.b+(e.b-t.b)*n,this}lerpHSL(t,e){this.getHSL(Mi),t.getHSL(uo);const n=$s(Mi.h,uo.h,e),s=$s(Mi.s,uo.s,e),o=$s(Mi.l,uo.l,e);return this.setHSL(n,s,o),this}setFromVector3(t){return this.r=t.x,this.g=t.y,this.b=t.z,this}applyMatrix3(t){const e=this.r,n=this.g,s=this.b,o=t.elements;return this.r=o[0]*e+o[3]*n+o[6]*s,this.g=o[1]*e+o[4]*n+o[7]*s,this.b=o[2]*e+o[5]*n+o[8]*s,this}equals(t){return t.r===this.r&&t.g===this.g&&t.b===this.b}fromArray(t,e=0){return this.r=t[e],this.g=t[e+1],this.b=t[e+2],this}toArray(t=[],e=0){return t[e]=this.r,t[e+1]=this.g,t[e+2]=this.b,t}fromBufferAttribute(t,e){return this.r=t.getX(e),this.g=t.getY(e),this.b=t.getZ(e),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}}const en=new Kt;Kt.NAMES=eu;let $d=0;class Ti extends As{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:$d++}),this.uuid=ui(),this.name="",this.type="Material",this.blending=ms,this.side=hi,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=Jr,this.blendDst=jr,this.blendEquation=Oi,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new Kt(0,0,0),this.blendAlpha=0,this.depthFunc=_s,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=mc,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=qi,this.stencilZFail=qi,this.stencilZPass=qi,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(t){this._alphaTest>0!=t>0&&this.version++,this._alphaTest=t}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(t){if(t!==void 0)for(const e in t){const n=t[e];if(n===void 0){console.warn(`THREE.Material: parameter '${e}' has value of undefined.`);continue}const s=this[e];if(s===void 0){console.warn(`THREE.Material: '${e}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(n):s&&s.isVector3&&n&&n.isVector3?s.copy(n):this[e]=n}}toJSON(t){const e=t===void 0||typeof t=="string";e&&(t={textures:{},images:{}});const n={metadata:{version:4.6,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,this.name!==""&&(n.name=this.name),this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&this.emissiveIntensity!==1&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(t).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(t).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(t).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(n.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(t).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(t).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(t).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(t).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(t).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(t).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(t).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(t).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(t).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(t).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(t).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(t).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(t).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(t).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(t).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(t).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(t).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(t).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(t).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(t).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(t).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.shadowSide!==null&&(n.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),this.blending!==ms&&(n.blending=this.blending),this.side!==hi&&(n.side=this.side),this.vertexColors===!0&&(n.vertexColors=!0),this.opacity<1&&(n.opacity=this.opacity),this.transparent===!0&&(n.transparent=!0),this.blendSrc!==Jr&&(n.blendSrc=this.blendSrc),this.blendDst!==jr&&(n.blendDst=this.blendDst),this.blendEquation!==Oi&&(n.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(n.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(n.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(n.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(n.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(n.blendAlpha=this.blendAlpha),this.depthFunc!==_s&&(n.depthFunc=this.depthFunc),this.depthTest===!1&&(n.depthTest=this.depthTest),this.depthWrite===!1&&(n.depthWrite=this.depthWrite),this.colorWrite===!1&&(n.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(n.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==mc&&(n.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(n.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(n.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==qi&&(n.stencilFail=this.stencilFail),this.stencilZFail!==qi&&(n.stencilZFail=this.stencilZFail),this.stencilZPass!==qi&&(n.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(n.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(n.rotation=this.rotation),this.polygonOffset===!0&&(n.polygonOffset=!0),this.polygonOffsetFactor!==0&&(n.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(n.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(n.linewidth=this.linewidth),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.dithering===!0&&(n.dithering=!0),this.alphaTest>0&&(n.alphaTest=this.alphaTest),this.alphaHash===!0&&(n.alphaHash=!0),this.alphaToCoverage===!0&&(n.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(n.premultipliedAlpha=!0),this.forceSinglePass===!0&&(n.forceSinglePass=!0),this.wireframe===!0&&(n.wireframe=!0),this.wireframeLinewidth>1&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(n.flatShading=!0),this.visible===!1&&(n.visible=!1),this.toneMapped===!1&&(n.toneMapped=!1),this.fog===!1&&(n.fog=!1),Object.keys(this.userData).length>0&&(n.userData=this.userData);function s(o){const r=[];for(const a in o){const c=o[a];delete c.metadata,r.push(c)}return r}if(e){const o=s(t.textures),r=s(t.images);o.length>0&&(n.textures=o),r.length>0&&(n.images=r)}return n}clone(){return new this.constructor().copy(this)}copy(t){this.name=t.name,this.blending=t.blending,this.side=t.side,this.vertexColors=t.vertexColors,this.opacity=t.opacity,this.transparent=t.transparent,this.blendSrc=t.blendSrc,this.blendDst=t.blendDst,this.blendEquation=t.blendEquation,this.blendSrcAlpha=t.blendSrcAlpha,this.blendDstAlpha=t.blendDstAlpha,this.blendEquationAlpha=t.blendEquationAlpha,this.blendColor.copy(t.blendColor),this.blendAlpha=t.blendAlpha,this.depthFunc=t.depthFunc,this.depthTest=t.depthTest,this.depthWrite=t.depthWrite,this.stencilWriteMask=t.stencilWriteMask,this.stencilFunc=t.stencilFunc,this.stencilRef=t.stencilRef,this.stencilFuncMask=t.stencilFuncMask,this.stencilFail=t.stencilFail,this.stencilZFail=t.stencilZFail,this.stencilZPass=t.stencilZPass,this.stencilWrite=t.stencilWrite;const e=t.clippingPlanes;let n=null;if(e!==null){const s=e.length;n=new Array(s);for(let o=0;o!==s;++o)n[o]=e[o].clone()}return this.clippingPlanes=n,this.clipIntersection=t.clipIntersection,this.clipShadows=t.clipShadows,this.shadowSide=t.shadowSide,this.colorWrite=t.colorWrite,this.precision=t.precision,this.polygonOffset=t.polygonOffset,this.polygonOffsetFactor=t.polygonOffsetFactor,this.polygonOffsetUnits=t.polygonOffsetUnits,this.dithering=t.dithering,this.alphaTest=t.alphaTest,this.alphaHash=t.alphaHash,this.alphaToCoverage=t.alphaToCoverage,this.premultipliedAlpha=t.premultipliedAlpha,this.forceSinglePass=t.forceSinglePass,this.visible=t.visible,this.toneMapped=t.toneMapped,this.userData=JSON.parse(JSON.stringify(t.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(t){t===!0&&this.version++}onBuild(){console.warn("Material: onBuild() has been removed.")}}class Es extends Ti{constructor(t){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new Kt(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Oe,this.combine=Xa,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.fog=t.fog,this}}const ci=Zd();function Zd(){const i=new ArrayBuffer(4),t=new Float32Array(i),e=new Uint32Array(i),n=new Uint32Array(512),s=new Uint32Array(512);for(let c=0;c<256;++c){const d=c-127;d<-27?(n[c]=0,n[c|256]=32768,s[c]=24,s[c|256]=24):d<-14?(n[c]=1024>>-d-14,n[c|256]=1024>>-d-14|32768,s[c]=-d-1,s[c|256]=-d-1):d<=15?(n[c]=d+15<<10,n[c|256]=d+15<<10|32768,s[c]=13,s[c|256]=13):d<128?(n[c]=31744,n[c|256]=64512,s[c]=24,s[c|256]=24):(n[c]=31744,n[c|256]=64512,s[c]=13,s[c|256]=13)}const o=new Uint32Array(2048),r=new Uint32Array(64),a=new Uint32Array(64);for(let c=1;c<1024;++c){let d=c<<13,l=0;for(;(d&8388608)===0;)d<<=1,l-=8388608;d&=-8388609,l+=947912704,o[c]=d|l}for(let c=1024;c<2048;++c)o[c]=939524096+(c-1024<<13);for(let c=1;c<31;++c)r[c]=c<<23;r[31]=1199570944,r[32]=2147483648;for(let c=33;c<63;++c)r[c]=2147483648+(c-32<<23);r[63]=3347054592;for(let c=1;c<64;++c)c!==32&&(a[c]=1024);return{floatView:t,uint32View:e,baseTable:n,shiftTable:s,mantissaTable:o,exponentTable:r,offsetTable:a}}function Kd(i){Math.abs(i)>65504&&console.warn("THREE.DataUtils.toHalfFloat(): Value out of range."),i=fe(i,-65504,65504),ci.floatView[0]=i;const t=ci.uint32View[0],e=t>>23&511;return ci.baseTable[e]+((t&8388607)>>ci.shiftTable[e])}function Jd(i){const t=i>>10;return ci.uint32View[0]=ci.mantissaTable[ci.offsetTable[t]+(i&1023)]+ci.exponentTable[t],ci.floatView[0]}class Pr{static toHalfFloat(t){return Kd(t)}static fromHalfFloat(t){return Jd(t)}}const He=new R,fo=new Lt;let jd=0;class Le{constructor(t,e,n=!1){if(Array.isArray(t))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:jd++}),this.name="",this.array=t,this.itemSize=e,this.count=t!==void 0?t.length/e:0,this.normalized=n,this.usage=Ua,this.updateRanges=[],this.gpuType=Zn,this.version=0}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.name=t.name,this.array=new t.array.constructor(t.array),this.itemSize=t.itemSize,this.count=t.count,this.normalized=t.normalized,this.usage=t.usage,this.gpuType=t.gpuType,this}copyAt(t,e,n){t*=this.itemSize,n*=e.itemSize;for(let s=0,o=this.itemSize;s<o;s++)this.array[t+s]=e.array[n+s];return this}copyArray(t){return this.array.set(t),this}applyMatrix3(t){if(this.itemSize===2)for(let e=0,n=this.count;e<n;e++)fo.fromBufferAttribute(this,e),fo.applyMatrix3(t),this.setXY(e,fo.x,fo.y);else if(this.itemSize===3)for(let e=0,n=this.count;e<n;e++)He.fromBufferAttribute(this,e),He.applyMatrix3(t),this.setXYZ(e,He.x,He.y,He.z);return this}applyMatrix4(t){for(let e=0,n=this.count;e<n;e++)He.fromBufferAttribute(this,e),He.applyMatrix4(t),this.setXYZ(e,He.x,He.y,He.z);return this}applyNormalMatrix(t){for(let e=0,n=this.count;e<n;e++)He.fromBufferAttribute(this,e),He.applyNormalMatrix(t),this.setXYZ(e,He.x,He.y,He.z);return this}transformDirection(t){for(let e=0,n=this.count;e<n;e++)He.fromBufferAttribute(this,e),He.transformDirection(t),this.setXYZ(e,He.x,He.y,He.z);return this}set(t,e=0){return this.array.set(t,e),this}getComponent(t,e){let n=this.array[t*this.itemSize+e];return this.normalized&&(n=Gn(n,this.array)),n}setComponent(t,e,n){return this.normalized&&(n=Ee(n,this.array)),this.array[t*this.itemSize+e]=n,this}getX(t){let e=this.array[t*this.itemSize];return this.normalized&&(e=Gn(e,this.array)),e}setX(t,e){return this.normalized&&(e=Ee(e,this.array)),this.array[t*this.itemSize]=e,this}getY(t){let e=this.array[t*this.itemSize+1];return this.normalized&&(e=Gn(e,this.array)),e}setY(t,e){return this.normalized&&(e=Ee(e,this.array)),this.array[t*this.itemSize+1]=e,this}getZ(t){let e=this.array[t*this.itemSize+2];return this.normalized&&(e=Gn(e,this.array)),e}setZ(t,e){return this.normalized&&(e=Ee(e,this.array)),this.array[t*this.itemSize+2]=e,this}getW(t){let e=this.array[t*this.itemSize+3];return this.normalized&&(e=Gn(e,this.array)),e}setW(t,e){return this.normalized&&(e=Ee(e,this.array)),this.array[t*this.itemSize+3]=e,this}setXY(t,e,n){return t*=this.itemSize,this.normalized&&(e=Ee(e,this.array),n=Ee(n,this.array)),this.array[t+0]=e,this.array[t+1]=n,this}setXYZ(t,e,n,s){return t*=this.itemSize,this.normalized&&(e=Ee(e,this.array),n=Ee(n,this.array),s=Ee(s,this.array)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=s,this}setXYZW(t,e,n,s,o){return t*=this.itemSize,this.normalized&&(e=Ee(e,this.array),n=Ee(n,this.array),s=Ee(s,this.array),o=Ee(o,this.array)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=s,this.array[t+3]=o,this}onUpload(t){return this.onUploadCallback=t,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){const t={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(t.name=this.name),this.usage!==Ua&&(t.usage=this.usage),t}}class nu extends Le{constructor(t,e,n){super(new Uint16Array(t),e,n)}}class iu extends Le{constructor(t,e,n){super(new Uint32Array(t),e,n)}}class ee extends Le{constructor(t,e,n){super(new Float32Array(t),e,n)}}let Qd=0;const Ln=new Vt,Lr=new Ae,ns=new R,En=new Vi,Us=new Vi,$e=new R;class Se extends As{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:Qd++}),this.uuid=ui(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(t){return Array.isArray(t)?this.index=new(Jl(t)?iu:nu)(t,1):this.index=t,this}setIndirect(t){return this.indirect=t,this}getIndirect(){return this.indirect}getAttribute(t){return this.attributes[t]}setAttribute(t,e){return this.attributes[t]=e,this}deleteAttribute(t){return delete this.attributes[t],this}hasAttribute(t){return this.attributes[t]!==void 0}addGroup(t,e,n=0){this.groups.push({start:t,count:e,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(t,e){this.drawRange.start=t,this.drawRange.count=e}applyMatrix4(t){const e=this.attributes.position;e!==void 0&&(e.applyMatrix4(t),e.needsUpdate=!0);const n=this.attributes.normal;if(n!==void 0){const o=new de().getNormalMatrix(t);n.applyNormalMatrix(o),n.needsUpdate=!0}const s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(t),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(t){return Ln.makeRotationFromQuaternion(t),this.applyMatrix4(Ln),this}rotateX(t){return Ln.makeRotationX(t),this.applyMatrix4(Ln),this}rotateY(t){return Ln.makeRotationY(t),this.applyMatrix4(Ln),this}rotateZ(t){return Ln.makeRotationZ(t),this.applyMatrix4(Ln),this}translate(t,e,n){return Ln.makeTranslation(t,e,n),this.applyMatrix4(Ln),this}scale(t,e,n){return Ln.makeScale(t,e,n),this.applyMatrix4(Ln),this}lookAt(t){return Lr.lookAt(t),Lr.updateMatrix(),this.applyMatrix4(Lr.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(ns).negate(),this.translate(ns.x,ns.y,ns.z),this}setFromPoints(t){const e=this.getAttribute("position");if(e===void 0){const n=[];for(let s=0,o=t.length;s<o;s++){const r=t[s];n.push(r.x,r.y,r.z||0)}this.setAttribute("position",new ee(n,3))}else{const n=Math.min(t.length,e.count);for(let s=0;s<n;s++){const o=t[s];e.setXYZ(s,o.x,o.y,o.z||0)}t.length>e.count&&console.warn("THREE.BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),e.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new Vi);const t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new R(-1/0,-1/0,-1/0),new R(1/0,1/0,1/0));return}if(t!==void 0){if(this.boundingBox.setFromBufferAttribute(t),e)for(let n=0,s=e.length;n<s;n++){const o=e[n];En.setFromBufferAttribute(o),this.morphTargetsRelative?($e.addVectors(this.boundingBox.min,En.min),this.boundingBox.expandByPoint($e),$e.addVectors(this.boundingBox.max,En.max),this.boundingBox.expandByPoint($e)):(this.boundingBox.expandByPoint(En.min),this.boundingBox.expandByPoint(En.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new Rs);const t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new R,1/0);return}if(t){const n=this.boundingSphere.center;if(En.setFromBufferAttribute(t),e)for(let o=0,r=e.length;o<r;o++){const a=e[o];Us.setFromBufferAttribute(a),this.morphTargetsRelative?($e.addVectors(En.min,Us.min),En.expandByPoint($e),$e.addVectors(En.max,Us.max),En.expandByPoint($e)):(En.expandByPoint(Us.min),En.expandByPoint(Us.max))}En.getCenter(n);let s=0;for(let o=0,r=t.count;o<r;o++)$e.fromBufferAttribute(t,o),s=Math.max(s,n.distanceToSquared($e));if(e)for(let o=0,r=e.length;o<r;o++){const a=e[o],c=this.morphTargetsRelative;for(let d=0,l=a.count;d<l;d++)$e.fromBufferAttribute(a,d),c&&(ns.fromBufferAttribute(t,d),$e.add(ns)),s=Math.max(s,n.distanceToSquared($e))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){const t=this.index,e=this.attributes;if(t===null||e.position===void 0||e.normal===void 0||e.uv===void 0){console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}const n=e.position,s=e.normal,o=e.uv;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new Le(new Float32Array(4*n.count),4));const r=this.getAttribute("tangent"),a=[],c=[];for(let C=0;C<n.count;C++)a[C]=new R,c[C]=new R;const d=new R,l=new R,u=new R,f=new Lt,h=new Lt,g=new Lt,v=new R,m=new R;function p(C,b,_){d.fromBufferAttribute(n,C),l.fromBufferAttribute(n,b),u.fromBufferAttribute(n,_),f.fromBufferAttribute(o,C),h.fromBufferAttribute(o,b),g.fromBufferAttribute(o,_),l.sub(d),u.sub(d),h.sub(f),g.sub(f);const y=1/(h.x*g.y-g.x*h.y);isFinite(y)&&(v.copy(l).multiplyScalar(g.y).addScaledVector(u,-h.y).multiplyScalar(y),m.copy(u).multiplyScalar(h.x).addScaledVector(l,-g.x).multiplyScalar(y),a[C].add(v),a[b].add(v),a[_].add(v),c[C].add(m),c[b].add(m),c[_].add(m))}let S=this.groups;S.length===0&&(S=[{start:0,count:t.count}]);for(let C=0,b=S.length;C<b;++C){const _=S[C],y=_.start,I=_.count;for(let L=y,H=y+I;L<H;L+=3)p(t.getX(L+0),t.getX(L+1),t.getX(L+2))}const M=new R,x=new R,T=new R,w=new R;function E(C){T.fromBufferAttribute(s,C),w.copy(T);const b=a[C];M.copy(b),M.sub(T.multiplyScalar(T.dot(b))).normalize(),x.crossVectors(w,b);const y=x.dot(c[C])<0?-1:1;r.setXYZW(C,M.x,M.y,M.z,y)}for(let C=0,b=S.length;C<b;++C){const _=S[C],y=_.start,I=_.count;for(let L=y,H=y+I;L<H;L+=3)E(t.getX(L+0)),E(t.getX(L+1)),E(t.getX(L+2))}}computeVertexNormals(){const t=this.index,e=this.getAttribute("position");if(e!==void 0){let n=this.getAttribute("normal");if(n===void 0)n=new Le(new Float32Array(e.count*3),3),this.setAttribute("normal",n);else for(let f=0,h=n.count;f<h;f++)n.setXYZ(f,0,0,0);const s=new R,o=new R,r=new R,a=new R,c=new R,d=new R,l=new R,u=new R;if(t)for(let f=0,h=t.count;f<h;f+=3){const g=t.getX(f+0),v=t.getX(f+1),m=t.getX(f+2);s.fromBufferAttribute(e,g),o.fromBufferAttribute(e,v),r.fromBufferAttribute(e,m),l.subVectors(r,o),u.subVectors(s,o),l.cross(u),a.fromBufferAttribute(n,g),c.fromBufferAttribute(n,v),d.fromBufferAttribute(n,m),a.add(l),c.add(l),d.add(l),n.setXYZ(g,a.x,a.y,a.z),n.setXYZ(v,c.x,c.y,c.z),n.setXYZ(m,d.x,d.y,d.z)}else for(let f=0,h=e.count;f<h;f+=3)s.fromBufferAttribute(e,f+0),o.fromBufferAttribute(e,f+1),r.fromBufferAttribute(e,f+2),l.subVectors(r,o),u.subVectors(s,o),l.cross(u),n.setXYZ(f+0,l.x,l.y,l.z),n.setXYZ(f+1,l.x,l.y,l.z),n.setXYZ(f+2,l.x,l.y,l.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){const t=this.attributes.normal;for(let e=0,n=t.count;e<n;e++)$e.fromBufferAttribute(t,e),$e.normalize(),t.setXYZ(e,$e.x,$e.y,$e.z)}toNonIndexed(){function t(a,c){const d=a.array,l=a.itemSize,u=a.normalized,f=new d.constructor(c.length*l);let h=0,g=0;for(let v=0,m=c.length;v<m;v++){a.isInterleavedBufferAttribute?h=c[v]*a.data.stride+a.offset:h=c[v]*l;for(let p=0;p<l;p++)f[g++]=d[h++]}return new Le(f,l,u)}if(this.index===null)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;const e=new Se,n=this.index.array,s=this.attributes;for(const a in s){const c=s[a],d=t(c,n);e.setAttribute(a,d)}const o=this.morphAttributes;for(const a in o){const c=[],d=o[a];for(let l=0,u=d.length;l<u;l++){const f=d[l],h=t(f,n);c.push(h)}e.morphAttributes[a]=c}e.morphTargetsRelative=this.morphTargetsRelative;const r=this.groups;for(let a=0,c=r.length;a<c;a++){const d=r[a];e.addGroup(d.start,d.count,d.materialIndex)}return e}toJSON(){const t={metadata:{version:4.6,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(t.uuid=this.uuid,t.type=this.type,this.name!==""&&(t.name=this.name),Object.keys(this.userData).length>0&&(t.userData=this.userData),this.parameters!==void 0){const c=this.parameters;for(const d in c)c[d]!==void 0&&(t[d]=c[d]);return t}t.data={attributes:{}};const e=this.index;e!==null&&(t.data.index={type:e.array.constructor.name,array:Array.prototype.slice.call(e.array)});const n=this.attributes;for(const c in n){const d=n[c];t.data.attributes[c]=d.toJSON(t.data)}const s={};let o=!1;for(const c in this.morphAttributes){const d=this.morphAttributes[c],l=[];for(let u=0,f=d.length;u<f;u++){const h=d[u];l.push(h.toJSON(t.data))}l.length>0&&(s[c]=l,o=!0)}o&&(t.data.morphAttributes=s,t.data.morphTargetsRelative=this.morphTargetsRelative);const r=this.groups;r.length>0&&(t.data.groups=JSON.parse(JSON.stringify(r)));const a=this.boundingSphere;return a!==null&&(t.data.boundingSphere={center:a.center.toArray(),radius:a.radius}),t}clone(){return new this.constructor().copy(this)}copy(t){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;const e={};this.name=t.name;const n=t.index;n!==null&&this.setIndex(n.clone(e));const s=t.attributes;for(const d in s){const l=s[d];this.setAttribute(d,l.clone(e))}const o=t.morphAttributes;for(const d in o){const l=[],u=o[d];for(let f=0,h=u.length;f<h;f++)l.push(u[f].clone(e));this.morphAttributes[d]=l}this.morphTargetsRelative=t.morphTargetsRelative;const r=t.groups;for(let d=0,l=r.length;d<l;d++){const u=r[d];this.addGroup(u.start,u.count,u.materialIndex)}const a=t.boundingBox;a!==null&&(this.boundingBox=a.clone());const c=t.boundingSphere;return c!==null&&(this.boundingSphere=c.clone()),this.drawRange.start=t.drawRange.start,this.drawRange.count=t.drawRange.count,this.userData=t.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}}const Pc=new Vt,Pi=new Ql,ho=new Rs,Lc=new R,po=new R,mo=new R,go=new R,Dr=new R,vo=new R,Dc=new R,xo=new R;class et extends Ae{constructor(t=new Se,e=new Es){super(),this.isMesh=!0,this.type="Mesh",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=t.morphTargetInfluences.slice()),t.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary)),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}updateMorphTargets(){const e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){const s=e[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let o=0,r=s.length;o<r;o++){const a=s[o].name||String(o);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=o}}}}getVertexPosition(t,e){const n=this.geometry,s=n.attributes.position,o=n.morphAttributes.position,r=n.morphTargetsRelative;e.fromBufferAttribute(s,t);const a=this.morphTargetInfluences;if(o&&a){vo.set(0,0,0);for(let c=0,d=o.length;c<d;c++){const l=a[c],u=o[c];l!==0&&(Dr.fromBufferAttribute(u,t),r?vo.addScaledVector(Dr,l):vo.addScaledVector(Dr.sub(e),l))}e.add(vo)}return e}raycast(t,e){const n=this.geometry,s=this.material,o=this.matrixWorld;s!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),ho.copy(n.boundingSphere),ho.applyMatrix4(o),Pi.copy(t.ray).recast(t.near),!(ho.containsPoint(Pi.origin)===!1&&(Pi.intersectSphere(ho,Lc)===null||Pi.origin.distanceToSquared(Lc)>(t.far-t.near)**2))&&(Pc.copy(o).invert(),Pi.copy(t.ray).applyMatrix4(Pc),!(n.boundingBox!==null&&Pi.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(t,e,Pi)))}_computeIntersections(t,e,n){let s;const o=this.geometry,r=this.material,a=o.index,c=o.attributes.position,d=o.attributes.uv,l=o.attributes.uv1,u=o.attributes.normal,f=o.groups,h=o.drawRange;if(a!==null)if(Array.isArray(r))for(let g=0,v=f.length;g<v;g++){const m=f[g],p=r[m.materialIndex],S=Math.max(m.start,h.start),M=Math.min(a.count,Math.min(m.start+m.count,h.start+h.count));for(let x=S,T=M;x<T;x+=3){const w=a.getX(x),E=a.getX(x+1),C=a.getX(x+2);s=_o(this,p,t,n,d,l,u,w,E,C),s&&(s.faceIndex=Math.floor(x/3),s.face.materialIndex=m.materialIndex,e.push(s))}}else{const g=Math.max(0,h.start),v=Math.min(a.count,h.start+h.count);for(let m=g,p=v;m<p;m+=3){const S=a.getX(m),M=a.getX(m+1),x=a.getX(m+2);s=_o(this,r,t,n,d,l,u,S,M,x),s&&(s.faceIndex=Math.floor(m/3),e.push(s))}}else if(c!==void 0)if(Array.isArray(r))for(let g=0,v=f.length;g<v;g++){const m=f[g],p=r[m.materialIndex],S=Math.max(m.start,h.start),M=Math.min(c.count,Math.min(m.start+m.count,h.start+h.count));for(let x=S,T=M;x<T;x+=3){const w=x,E=x+1,C=x+2;s=_o(this,p,t,n,d,l,u,w,E,C),s&&(s.faceIndex=Math.floor(x/3),s.face.materialIndex=m.materialIndex,e.push(s))}}else{const g=Math.max(0,h.start),v=Math.min(c.count,h.start+h.count);for(let m=g,p=v;m<p;m+=3){const S=m,M=m+1,x=m+2;s=_o(this,r,t,n,d,l,u,S,M,x),s&&(s.faceIndex=Math.floor(m/3),e.push(s))}}}}function tf(i,t,e,n,s,o,r,a){let c;if(t.side===cn?c=n.intersectTriangle(r,o,s,!0,a):c=n.intersectTriangle(s,o,r,t.side===hi,a),c===null)return null;xo.copy(a),xo.applyMatrix4(i.matrixWorld);const d=e.ray.origin.distanceTo(xo);return d<e.near||d>e.far?null:{distance:d,point:xo.clone(),object:i}}function _o(i,t,e,n,s,o,r,a,c,d){i.getVertexPosition(a,po),i.getVertexPosition(c,mo),i.getVertexPosition(d,go);const l=tf(i,t,e,n,po,mo,go,Dc);if(l){const u=new R;Nn.getBarycoord(Dc,po,mo,go,u),s&&(l.uv=Nn.getInterpolatedAttribute(s,a,c,d,u,new Lt)),o&&(l.uv1=Nn.getInterpolatedAttribute(o,a,c,d,u,new Lt)),r&&(l.normal=Nn.getInterpolatedAttribute(r,a,c,d,u,new R),l.normal.dot(n.direction)>0&&l.normal.multiplyScalar(-1));const f={a,b:c,c:d,normal:new R,materialIndex:0};Nn.getNormal(po,mo,go,f.normal),l.face=f,l.barycoord=u}return l}class Ot extends Se{constructor(t=1,e=1,n=1,s=1,o=1,r=1){super(),this.type="BoxGeometry",this.parameters={width:t,height:e,depth:n,widthSegments:s,heightSegments:o,depthSegments:r};const a=this;s=Math.floor(s),o=Math.floor(o),r=Math.floor(r);const c=[],d=[],l=[],u=[];let f=0,h=0;g("z","y","x",-1,-1,n,e,t,r,o,0),g("z","y","x",1,-1,n,e,-t,r,o,1),g("x","z","y",1,1,t,n,e,s,r,2),g("x","z","y",1,-1,t,n,-e,s,r,3),g("x","y","z",1,-1,t,e,n,s,o,4),g("x","y","z",-1,-1,t,e,-n,s,o,5),this.setIndex(c),this.setAttribute("position",new ee(d,3)),this.setAttribute("normal",new ee(l,3)),this.setAttribute("uv",new ee(u,2));function g(v,m,p,S,M,x,T,w,E,C,b){const _=x/E,y=T/C,I=x/2,L=T/2,H=w/2,q=E+1,z=C+1;let W=0,N=0;const V=new R;for(let X=0;X<z;X++){const Q=X*y-L;for(let J=0;J<q;J++){const nt=J*_-I;V[v]=nt*S,V[m]=Q*M,V[p]=H,d.push(V.x,V.y,V.z),V[v]=0,V[m]=0,V[p]=w>0?1:-1,l.push(V.x,V.y,V.z),u.push(J/E),u.push(1-X/C),W+=1}}for(let X=0;X<C;X++)for(let Q=0;Q<E;Q++){const J=f+Q+q*X,nt=f+Q+q*(X+1),A=f+(Q+1)+q*(X+1),F=f+(Q+1)+q*X;c.push(J,nt,F),c.push(nt,A,F),N+=6}a.addGroup(h,N,b),h+=N,f+=W}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new Ot(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}}function Ts(i){const t={};for(const e in i){t[e]={};for(const n in i[e]){const s=i[e][n];s&&(s.isColor||s.isMatrix3||s.isMatrix4||s.isVector2||s.isVector3||s.isVector4||s.isTexture||s.isQuaternion)?s.isRenderTargetTexture?(console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),t[e][n]=null):t[e][n]=s.clone():Array.isArray(s)?t[e][n]=s.slice():t[e][n]=s}}return t}function hn(i){const t={};for(let e=0;e<i.length;e++){const n=Ts(i[e]);for(const s in n)t[s]=n[s]}return t}function ef(i){const t=[];for(let e=0;e<i.length;e++)t.push(i[e].clone());return t}function su(i){const t=i.getRenderTarget();return t===null?i.outputColorSpace:t.isXRRenderTarget===!0?t.texture.colorSpace:_e.workingColorSpace}const nf={clone:Ts,merge:hn};var sf=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,of=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`;class rn extends Ti{constructor(t){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=sf,this.fragmentShader=of,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,t!==void 0&&this.setValues(t)}copy(t){return super.copy(t),this.fragmentShader=t.fragmentShader,this.vertexShader=t.vertexShader,this.uniforms=Ts(t.uniforms),this.uniformsGroups=ef(t.uniformsGroups),this.defines=Object.assign({},t.defines),this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.fog=t.fog,this.lights=t.lights,this.clipping=t.clipping,this.extensions=Object.assign({},t.extensions),this.glslVersion=t.glslVersion,this}toJSON(t){const e=super.toJSON(t);e.glslVersion=this.glslVersion,e.uniforms={};for(const s in this.uniforms){const r=this.uniforms[s].value;r&&r.isTexture?e.uniforms[s]={type:"t",value:r.toJSON(t).uuid}:r&&r.isColor?e.uniforms[s]={type:"c",value:r.getHex()}:r&&r.isVector2?e.uniforms[s]={type:"v2",value:r.toArray()}:r&&r.isVector3?e.uniforms[s]={type:"v3",value:r.toArray()}:r&&r.isVector4?e.uniforms[s]={type:"v4",value:r.toArray()}:r&&r.isMatrix3?e.uniforms[s]={type:"m3",value:r.toArray()}:r&&r.isMatrix4?e.uniforms[s]={type:"m4",value:r.toArray()}:e.uniforms[s]={value:r}}Object.keys(this.defines).length>0&&(e.defines=this.defines),e.vertexShader=this.vertexShader,e.fragmentShader=this.fragmentShader,e.lights=this.lights,e.clipping=this.clipping;const n={};for(const s in this.extensions)this.extensions[s]===!0&&(n[s]=!0);return Object.keys(n).length>0&&(e.extensions=n),e}}class ou extends Ae{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new Vt,this.projectionMatrix=new Vt,this.projectionMatrixInverse=new Vt,this.coordinateSystem=Kn}copy(t,e){return super.copy(t,e),this.matrixWorldInverse.copy(t.matrixWorldInverse),this.projectionMatrix.copy(t.projectionMatrix),this.projectionMatrixInverse.copy(t.projectionMatrixInverse),this.coordinateSystem=t.coordinateSystem,this}getWorldDirection(t){return super.getWorldDirection(t).negate()}updateMatrixWorld(t){super.updateMatrixWorld(t),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(t,e){super.updateWorldMatrix(t,e),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}}const Si=new R,Ic=new Lt,Nc=new Lt;class pn extends ou{constructor(t=50,e=1,n=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=t,this.zoom=1,this.near=n,this.far=s,this.focus=10,this.aspect=e,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.fov=t.fov,this.zoom=t.zoom,this.near=t.near,this.far=t.far,this.focus=t.focus,this.aspect=t.aspect,this.view=t.view===null?null:Object.assign({},t.view),this.filmGauge=t.filmGauge,this.filmOffset=t.filmOffset,this}setFocalLength(t){const e=.5*this.getFilmHeight()/t;this.fov=bs*2*Math.atan(e),this.updateProjectionMatrix()}getFocalLength(){const t=Math.tan(Ys*.5*this.fov);return .5*this.getFilmHeight()/t}getEffectiveFOV(){return bs*2*Math.atan(Math.tan(Ys*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(t,e,n){Si.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),e.set(Si.x,Si.y).multiplyScalar(-t/Si.z),Si.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(Si.x,Si.y).multiplyScalar(-t/Si.z)}getViewSize(t,e){return this.getViewBounds(t,Ic,Nc),e.subVectors(Nc,Ic)}setViewOffset(t,e,n,s,o,r){this.aspect=t/e,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=s,this.view.width=o,this.view.height=r,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const t=this.near;let e=t*Math.tan(Ys*.5*this.fov)/this.zoom,n=2*e,s=this.aspect*n,o=-.5*s;const r=this.view;if(this.view!==null&&this.view.enabled){const c=r.fullWidth,d=r.fullHeight;o+=r.offsetX*s/c,e-=r.offsetY*n/d,s*=r.width/c,n*=r.height/d}const a=this.filmOffset;a!==0&&(o+=t*a/this.getFilmWidth()),this.projectionMatrix.makePerspective(o,o+s,e,e-n,t,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){const e=super.toJSON(t);return e.object.fov=this.fov,e.object.zoom=this.zoom,e.object.near=this.near,e.object.far=this.far,e.object.focus=this.focus,e.object.aspect=this.aspect,this.view!==null&&(e.object.view=Object.assign({},this.view)),e.object.filmGauge=this.filmGauge,e.object.filmOffset=this.filmOffset,e}}const is=-90,ss=1;class Ko extends Ae{constructor(t,e,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;const s=new pn(is,ss,t,e);s.layers=this.layers,this.add(s);const o=new pn(is,ss,t,e);o.layers=this.layers,this.add(o);const r=new pn(is,ss,t,e);r.layers=this.layers,this.add(r);const a=new pn(is,ss,t,e);a.layers=this.layers,this.add(a);const c=new pn(is,ss,t,e);c.layers=this.layers,this.add(c);const d=new pn(is,ss,t,e);d.layers=this.layers,this.add(d)}updateCoordinateSystem(){const t=this.coordinateSystem,e=this.children.concat(),[n,s,o,r,a,c]=e;for(const d of e)this.remove(d);if(t===Kn)n.up.set(0,1,0),n.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),o.up.set(0,0,-1),o.lookAt(0,1,0),r.up.set(0,0,1),r.lookAt(0,-1,0),a.up.set(0,1,0),a.lookAt(0,0,1),c.up.set(0,1,0),c.lookAt(0,0,-1);else if(t===$o)n.up.set(0,-1,0),n.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),o.up.set(0,0,1),o.lookAt(0,1,0),r.up.set(0,0,-1),r.lookAt(0,-1,0),a.up.set(0,-1,0),a.lookAt(0,0,1),c.up.set(0,-1,0),c.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+t);for(const d of e)this.add(d),d.updateMatrixWorld()}update(t,e){this.parent===null&&this.updateMatrixWorld();const{renderTarget:n,activeMipmapLevel:s}=this;this.coordinateSystem!==t.coordinateSystem&&(this.coordinateSystem=t.coordinateSystem,this.updateCoordinateSystem());const[o,r,a,c,d,l]=this.children,u=t.getRenderTarget(),f=t.getActiveCubeFace(),h=t.getActiveMipmapLevel(),g=t.xr.enabled;t.xr.enabled=!1;const v=n.texture.generateMipmaps;n.texture.generateMipmaps=!1,t.setRenderTarget(n,0,s),t.render(e,o),t.setRenderTarget(n,1,s),t.render(e,r),t.setRenderTarget(n,2,s),t.render(e,a),t.setRenderTarget(n,3,s),t.render(e,c),t.setRenderTarget(n,4,s),t.render(e,d),n.texture.generateMipmaps=v,t.setRenderTarget(n,5,s),t.render(e,l),t.setRenderTarget(u,f,h),t.xr.enabled=g,n.texture.needsPMREMUpdate=!0}}class ru extends ln{constructor(t,e,n,s,o,r,a,c,d,l){t=t!==void 0?t:[],e=e!==void 0?e:Ms,super(t,e,n,s,o,r,a,c,d,l),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(t){this.image=t}}class Jo extends jn{constructor(t=1,e={}){super(t,t,e),this.isWebGLCubeRenderTarget=!0;const n={width:t,height:t,depth:1},s=[n,n,n,n,n,n];this.texture=new ru(s,e.mapping,e.wrapS,e.wrapT,e.magFilter,e.minFilter,e.format,e.type,e.anisotropy,e.colorSpace),this.texture.isRenderTargetTexture=!0,this.texture.generateMipmaps=e.generateMipmaps!==void 0?e.generateMipmaps:!1,this.texture.minFilter=e.minFilter!==void 0?e.minFilter:Fe}fromEquirectangularTexture(t,e){this.texture.type=e.type,this.texture.colorSpace=e.colorSpace,this.texture.generateMipmaps=e.generateMipmaps,this.texture.minFilter=e.minFilter,this.texture.magFilter=e.magFilter;const n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},s=new Ot(5,5,5),o=new rn({name:"CubemapFromEquirect",uniforms:Ts(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:cn,blending:bi});o.uniforms.tEquirect.value=e;const r=new et(s,o),a=e.minFilter;return e.minFilter===li&&(e.minFilter=Fe),new Ko(1,10,this).update(t,r),e.minFilter=a,r.geometry.dispose(),r.material.dispose(),this}clear(t,e,n,s){const o=t.getRenderTarget();for(let r=0;r<6;r++)t.setRenderTarget(this,r),t.clear(e,n,s);t.setRenderTarget(o)}}class le extends Ae{constructor(){super(),this.isGroup=!0,this.type="Group"}}const rf={type:"move"};class Ir{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new le,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new le,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new R,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new R),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new le,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new R,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new R),this._grip}dispatchEvent(t){return this._targetRay!==null&&this._targetRay.dispatchEvent(t),this._grip!==null&&this._grip.dispatchEvent(t),this._hand!==null&&this._hand.dispatchEvent(t),this}connect(t){if(t&&t.hand){const e=this._hand;if(e)for(const n of t.hand.values())this._getHandJoint(e,n)}return this.dispatchEvent({type:"connected",data:t}),this}disconnect(t){return this.dispatchEvent({type:"disconnected",data:t}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(t,e,n){let s=null,o=null,r=null;const a=this._targetRay,c=this._grip,d=this._hand;if(t&&e.session.visibilityState!=="visible-blurred"){if(d&&t.hand){r=!0;for(const v of t.hand.values()){const m=e.getJointPose(v,n),p=this._getHandJoint(d,v);m!==null&&(p.matrix.fromArray(m.transform.matrix),p.matrix.decompose(p.position,p.rotation,p.scale),p.matrixWorldNeedsUpdate=!0,p.jointRadius=m.radius),p.visible=m!==null}const l=d.joints["index-finger-tip"],u=d.joints["thumb-tip"],f=l.position.distanceTo(u.position),h=.02,g=.005;d.inputState.pinching&&f>h+g?(d.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:t.handedness,target:this})):!d.inputState.pinching&&f<=h-g&&(d.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:t.handedness,target:this}))}else c!==null&&t.gripSpace&&(o=e.getPose(t.gripSpace,n),o!==null&&(c.matrix.fromArray(o.transform.matrix),c.matrix.decompose(c.position,c.rotation,c.scale),c.matrixWorldNeedsUpdate=!0,o.linearVelocity?(c.hasLinearVelocity=!0,c.linearVelocity.copy(o.linearVelocity)):c.hasLinearVelocity=!1,o.angularVelocity?(c.hasAngularVelocity=!0,c.angularVelocity.copy(o.angularVelocity)):c.hasAngularVelocity=!1));a!==null&&(s=e.getPose(t.targetRaySpace,n),s===null&&o!==null&&(s=o),s!==null&&(a.matrix.fromArray(s.transform.matrix),a.matrix.decompose(a.position,a.rotation,a.scale),a.matrixWorldNeedsUpdate=!0,s.linearVelocity?(a.hasLinearVelocity=!0,a.linearVelocity.copy(s.linearVelocity)):a.hasLinearVelocity=!1,s.angularVelocity?(a.hasAngularVelocity=!0,a.angularVelocity.copy(s.angularVelocity)):a.hasAngularVelocity=!1,this.dispatchEvent(rf)))}return a!==null&&(a.visible=s!==null),c!==null&&(c.visible=o!==null),d!==null&&(d.visible=r!==null),this}_getHandJoint(t,e){if(t.joints[e.jointName]===void 0){const n=new le;n.matrixAutoUpdate=!1,n.visible=!1,t.joints[e.jointName]=n,t.add(n)}return t.joints[e.jointName]}}class ic{constructor(t,e=25e-5){this.isFogExp2=!0,this.name="",this.color=new Kt(t),this.density=e}clone(){return new ic(this.color,this.density)}toJSON(){return{type:"FogExp2",name:this.name,color:this.color.getHex(),density:this.density}}}class jo extends Ae{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new Oe,this.environmentIntensity=1,this.environmentRotation=new Oe,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(t,e){return super.copy(t,e),t.background!==null&&(this.background=t.background.clone()),t.environment!==null&&(this.environment=t.environment.clone()),t.fog!==null&&(this.fog=t.fog.clone()),this.backgroundBlurriness=t.backgroundBlurriness,this.backgroundIntensity=t.backgroundIntensity,this.backgroundRotation.copy(t.backgroundRotation),this.environmentIntensity=t.environmentIntensity,this.environmentRotation.copy(t.environmentRotation),t.overrideMaterial!==null&&(this.overrideMaterial=t.overrideMaterial.clone()),this.matrixAutoUpdate=t.matrixAutoUpdate,this}toJSON(t){const e=super.toJSON(t);return this.fog!==null&&(e.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(e.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(e.object.backgroundIntensity=this.backgroundIntensity),e.object.backgroundRotation=this.backgroundRotation.toArray(),this.environmentIntensity!==1&&(e.object.environmentIntensity=this.environmentIntensity),e.object.environmentRotation=this.environmentRotation.toArray(),e}}class af{constructor(t,e){this.isInterleavedBuffer=!0,this.array=t,this.stride=e,this.count=t!==void 0?t.length/e:0,this.usage=Ua,this.updateRanges=[],this.version=0,this.uuid=ui()}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.array=new t.array.constructor(t.array),this.count=t.count,this.stride=t.stride,this.usage=t.usage,this}copyAt(t,e,n){t*=this.stride,n*=e.stride;for(let s=0,o=this.stride;s<o;s++)this.array[t+s]=e.array[n+s];return this}set(t,e=0){return this.array.set(t,e),this}clone(t){t.arrayBuffers===void 0&&(t.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=ui()),t.arrayBuffers[this.array.buffer._uuid]===void 0&&(t.arrayBuffers[this.array.buffer._uuid]=this.array.slice(0).buffer);const e=new this.array.constructor(t.arrayBuffers[this.array.buffer._uuid]),n=new this.constructor(e,this.stride);return n.setUsage(this.usage),n}onUpload(t){return this.onUploadCallback=t,this}toJSON(t){return t.arrayBuffers===void 0&&(t.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=ui()),t.arrayBuffers[this.array.buffer._uuid]===void 0&&(t.arrayBuffers[this.array.buffer._uuid]=Array.from(new Uint32Array(this.array.buffer))),{uuid:this.uuid,buffer:this.array.buffer._uuid,type:this.array.constructor.name,stride:this.stride}}}const fn=new R;class Qo{constructor(t,e,n,s=!1){this.isInterleavedBufferAttribute=!0,this.name="",this.data=t,this.itemSize=e,this.offset=n,this.normalized=s}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(t){this.data.needsUpdate=t}applyMatrix4(t){for(let e=0,n=this.data.count;e<n;e++)fn.fromBufferAttribute(this,e),fn.applyMatrix4(t),this.setXYZ(e,fn.x,fn.y,fn.z);return this}applyNormalMatrix(t){for(let e=0,n=this.count;e<n;e++)fn.fromBufferAttribute(this,e),fn.applyNormalMatrix(t),this.setXYZ(e,fn.x,fn.y,fn.z);return this}transformDirection(t){for(let e=0,n=this.count;e<n;e++)fn.fromBufferAttribute(this,e),fn.transformDirection(t),this.setXYZ(e,fn.x,fn.y,fn.z);return this}getComponent(t,e){let n=this.array[t*this.data.stride+this.offset+e];return this.normalized&&(n=Gn(n,this.array)),n}setComponent(t,e,n){return this.normalized&&(n=Ee(n,this.array)),this.data.array[t*this.data.stride+this.offset+e]=n,this}setX(t,e){return this.normalized&&(e=Ee(e,this.array)),this.data.array[t*this.data.stride+this.offset]=e,this}setY(t,e){return this.normalized&&(e=Ee(e,this.array)),this.data.array[t*this.data.stride+this.offset+1]=e,this}setZ(t,e){return this.normalized&&(e=Ee(e,this.array)),this.data.array[t*this.data.stride+this.offset+2]=e,this}setW(t,e){return this.normalized&&(e=Ee(e,this.array)),this.data.array[t*this.data.stride+this.offset+3]=e,this}getX(t){let e=this.data.array[t*this.data.stride+this.offset];return this.normalized&&(e=Gn(e,this.array)),e}getY(t){let e=this.data.array[t*this.data.stride+this.offset+1];return this.normalized&&(e=Gn(e,this.array)),e}getZ(t){let e=this.data.array[t*this.data.stride+this.offset+2];return this.normalized&&(e=Gn(e,this.array)),e}getW(t){let e=this.data.array[t*this.data.stride+this.offset+3];return this.normalized&&(e=Gn(e,this.array)),e}setXY(t,e,n){return t=t*this.data.stride+this.offset,this.normalized&&(e=Ee(e,this.array),n=Ee(n,this.array)),this.data.array[t+0]=e,this.data.array[t+1]=n,this}setXYZ(t,e,n,s){return t=t*this.data.stride+this.offset,this.normalized&&(e=Ee(e,this.array),n=Ee(n,this.array),s=Ee(s,this.array)),this.data.array[t+0]=e,this.data.array[t+1]=n,this.data.array[t+2]=s,this}setXYZW(t,e,n,s,o){return t=t*this.data.stride+this.offset,this.normalized&&(e=Ee(e,this.array),n=Ee(n,this.array),s=Ee(s,this.array),o=Ee(o,this.array)),this.data.array[t+0]=e,this.data.array[t+1]=n,this.data.array[t+2]=s,this.data.array[t+3]=o,this}clone(t){if(t===void 0){console.log("THREE.InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.");const e=[];for(let n=0;n<this.count;n++){const s=n*this.data.stride+this.offset;for(let o=0;o<this.itemSize;o++)e.push(this.data.array[s+o])}return new Le(new this.array.constructor(e),this.itemSize,this.normalized)}else return t.interleavedBuffers===void 0&&(t.interleavedBuffers={}),t.interleavedBuffers[this.data.uuid]===void 0&&(t.interleavedBuffers[this.data.uuid]=this.data.clone(t)),new Qo(t.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}toJSON(t){if(t===void 0){console.log("THREE.InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.");const e=[];for(let n=0;n<this.count;n++){const s=n*this.data.stride+this.offset;for(let o=0;o<this.itemSize;o++)e.push(this.data.array[s+o])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:e,normalized:this.normalized}}else return t.interleavedBuffers===void 0&&(t.interleavedBuffers={}),t.interleavedBuffers[this.data.uuid]===void 0&&(t.interleavedBuffers[this.data.uuid]=this.data.toJSON(t)),{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}}class au extends Ti{constructor(t){super(),this.isSpriteMaterial=!0,this.type="SpriteMaterial",this.color=new Kt(16777215),this.map=null,this.alphaMap=null,this.rotation=0,this.sizeAttenuation=!0,this.transparent=!0,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.alphaMap=t.alphaMap,this.rotation=t.rotation,this.sizeAttenuation=t.sizeAttenuation,this.fog=t.fog,this}}let os;const Fs=new R,rs=new R,as=new R,cs=new Lt,Bs=new Lt,cu=new Vt,Mo=new R,Os=new R,So=new R,Uc=new Lt,Nr=new Lt,Fc=new Lt;class cf extends Ae{constructor(t=new au){if(super(),this.isSprite=!0,this.type="Sprite",os===void 0){os=new Se;const e=new Float32Array([-.5,-.5,0,0,0,.5,-.5,0,1,0,.5,.5,0,1,1,-.5,.5,0,0,1]),n=new af(e,5);os.setIndex([0,1,2,0,2,3]),os.setAttribute("position",new Qo(n,3,0,!1)),os.setAttribute("uv",new Qo(n,2,3,!1))}this.geometry=os,this.material=t,this.center=new Lt(.5,.5)}raycast(t,e){t.camera===null&&console.error('THREE.Sprite: "Raycaster.camera" needs to be set in order to raycast against sprites.'),rs.setFromMatrixScale(this.matrixWorld),cu.copy(t.camera.matrixWorld),this.modelViewMatrix.multiplyMatrices(t.camera.matrixWorldInverse,this.matrixWorld),as.setFromMatrixPosition(this.modelViewMatrix),t.camera.isPerspectiveCamera&&this.material.sizeAttenuation===!1&&rs.multiplyScalar(-as.z);const n=this.material.rotation;let s,o;n!==0&&(o=Math.cos(n),s=Math.sin(n));const r=this.center;yo(Mo.set(-.5,-.5,0),as,r,rs,s,o),yo(Os.set(.5,-.5,0),as,r,rs,s,o),yo(So.set(.5,.5,0),as,r,rs,s,o),Uc.set(0,0),Nr.set(1,0),Fc.set(1,1);let a=t.ray.intersectTriangle(Mo,Os,So,!1,Fs);if(a===null&&(yo(Os.set(-.5,.5,0),as,r,rs,s,o),Nr.set(0,1),a=t.ray.intersectTriangle(Mo,So,Os,!1,Fs),a===null))return;const c=t.ray.origin.distanceTo(Fs);c<t.near||c>t.far||e.push({distance:c,point:Fs.clone(),uv:Nn.getInterpolation(Fs,Mo,Os,So,Uc,Nr,Fc,new Lt),face:null,object:this})}copy(t,e){return super.copy(t,e),t.center!==void 0&&this.center.copy(t.center),this.material=t.material,this}}function yo(i,t,e,n,s,o){cs.subVectors(i,e).addScalar(.5).multiply(n),s!==void 0?(Bs.x=o*cs.x-s*cs.y,Bs.y=s*cs.x+o*cs.y):Bs.copy(cs),i.copy(t),i.x+=Bs.x,i.y+=Bs.y,i.applyMatrix4(cu)}class lf extends ln{constructor(t=null,e=1,n=1,s,o,r,a,c,d=mn,l=mn,u,f){super(null,r,a,c,d,l,s,o,u,f),this.isDataTexture=!0,this.image={data:t,width:e,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}}class Bc extends Le{constructor(t,e,n,s=1){super(t,e,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=s}copy(t){return super.copy(t),this.meshPerAttribute=t.meshPerAttribute,this}toJSON(){const t=super.toJSON();return t.meshPerAttribute=this.meshPerAttribute,t.isInstancedBufferAttribute=!0,t}}const ls=new Vt,Oc=new Vt,wo=[],kc=new Vi,uf=new Vt,ks=new et,zs=new Rs;class tr extends et{constructor(t,e,n){super(t,e),this.isInstancedMesh=!0,this.instanceMatrix=new Bc(new Float32Array(n*16),16),this.instanceColor=null,this.morphTexture=null,this.count=n,this.boundingBox=null,this.boundingSphere=null;for(let s=0;s<n;s++)this.setMatrixAt(s,uf)}computeBoundingBox(){const t=this.geometry,e=this.count;this.boundingBox===null&&(this.boundingBox=new Vi),t.boundingBox===null&&t.computeBoundingBox(),this.boundingBox.makeEmpty();for(let n=0;n<e;n++)this.getMatrixAt(n,ls),kc.copy(t.boundingBox).applyMatrix4(ls),this.boundingBox.union(kc)}computeBoundingSphere(){const t=this.geometry,e=this.count;this.boundingSphere===null&&(this.boundingSphere=new Rs),t.boundingSphere===null&&t.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let n=0;n<e;n++)this.getMatrixAt(n,ls),zs.copy(t.boundingSphere).applyMatrix4(ls),this.boundingSphere.union(zs)}copy(t,e){return super.copy(t,e),this.instanceMatrix.copy(t.instanceMatrix),t.morphTexture!==null&&(this.morphTexture=t.morphTexture.clone()),t.instanceColor!==null&&(this.instanceColor=t.instanceColor.clone()),this.count=t.count,t.boundingBox!==null&&(this.boundingBox=t.boundingBox.clone()),t.boundingSphere!==null&&(this.boundingSphere=t.boundingSphere.clone()),this}getColorAt(t,e){e.fromArray(this.instanceColor.array,t*3)}getMatrixAt(t,e){e.fromArray(this.instanceMatrix.array,t*16)}getMorphAt(t,e){const n=e.morphTargetInfluences,s=this.morphTexture.source.data.data,o=n.length+1,r=t*o+1;for(let a=0;a<n.length;a++)n[a]=s[r+a]}raycast(t,e){const n=this.matrixWorld,s=this.count;if(ks.geometry=this.geometry,ks.material=this.material,ks.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),zs.copy(this.boundingSphere),zs.applyMatrix4(n),t.ray.intersectsSphere(zs)!==!1))for(let o=0;o<s;o++){this.getMatrixAt(o,ls),Oc.multiplyMatrices(n,ls),ks.matrixWorld=Oc,ks.raycast(t,wo);for(let r=0,a=wo.length;r<a;r++){const c=wo[r];c.instanceId=o,c.object=this,e.push(c)}wo.length=0}}setColorAt(t,e){this.instanceColor===null&&(this.instanceColor=new Bc(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),e.toArray(this.instanceColor.array,t*3)}setMatrixAt(t,e){e.toArray(this.instanceMatrix.array,t*16)}setMorphAt(t,e){const n=e.morphTargetInfluences,s=n.length+1;this.morphTexture===null&&(this.morphTexture=new lf(new Float32Array(s*this.count),s,this.count,Za,Zn));const o=this.morphTexture.source.data.data;let r=0;for(let d=0;d<n.length;d++)r+=n[d];const a=this.geometry.morphTargetsRelative?1:1-r,c=s*t;o[c]=a,o.set(n,c+1)}updateMorphTargets(){}dispose(){this.dispatchEvent({type:"dispose"}),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null)}}const Ur=new R,df=new R,ff=new de;class wi{constructor(t=new R(1,0,0),e=0){this.isPlane=!0,this.normal=t,this.constant=e}set(t,e){return this.normal.copy(t),this.constant=e,this}setComponents(t,e,n,s){return this.normal.set(t,e,n),this.constant=s,this}setFromNormalAndCoplanarPoint(t,e){return this.normal.copy(t),this.constant=-e.dot(this.normal),this}setFromCoplanarPoints(t,e,n){const s=Ur.subVectors(n,e).cross(df.subVectors(t,e)).normalize();return this.setFromNormalAndCoplanarPoint(s,t),this}copy(t){return this.normal.copy(t.normal),this.constant=t.constant,this}normalize(){const t=1/this.normal.length();return this.normal.multiplyScalar(t),this.constant*=t,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(t){return this.normal.dot(t)+this.constant}distanceToSphere(t){return this.distanceToPoint(t.center)-t.radius}projectPoint(t,e){return e.copy(t).addScaledVector(this.normal,-this.distanceToPoint(t))}intersectLine(t,e){const n=t.delta(Ur),s=this.normal.dot(n);if(s===0)return this.distanceToPoint(t.start)===0?e.copy(t.start):null;const o=-(t.start.dot(this.normal)+this.constant)/s;return o<0||o>1?null:e.copy(t.start).addScaledVector(n,o)}intersectsLine(t){const e=this.distanceToPoint(t.start),n=this.distanceToPoint(t.end);return e<0&&n>0||n<0&&e>0}intersectsBox(t){return t.intersectsPlane(this)}intersectsSphere(t){return t.intersectsPlane(this)}coplanarPoint(t){return t.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(t,e){const n=e||ff.getNormalMatrix(t),s=this.coplanarPoint(Ur).applyMatrix4(t),o=this.normal.applyMatrix3(n).normalize();return this.constant=-s.dot(o),this}translate(t){return this.constant-=t.dot(this.normal),this}equals(t){return t.normal.equals(this.normal)&&t.constant===this.constant}clone(){return new this.constructor().copy(this)}}const Li=new Rs,bo=new R;class sc{constructor(t=new wi,e=new wi,n=new wi,s=new wi,o=new wi,r=new wi){this.planes=[t,e,n,s,o,r]}set(t,e,n,s,o,r){const a=this.planes;return a[0].copy(t),a[1].copy(e),a[2].copy(n),a[3].copy(s),a[4].copy(o),a[5].copy(r),this}copy(t){const e=this.planes;for(let n=0;n<6;n++)e[n].copy(t.planes[n]);return this}setFromProjectionMatrix(t,e=Kn){const n=this.planes,s=t.elements,o=s[0],r=s[1],a=s[2],c=s[3],d=s[4],l=s[5],u=s[6],f=s[7],h=s[8],g=s[9],v=s[10],m=s[11],p=s[12],S=s[13],M=s[14],x=s[15];if(n[0].setComponents(c-o,f-d,m-h,x-p).normalize(),n[1].setComponents(c+o,f+d,m+h,x+p).normalize(),n[2].setComponents(c+r,f+l,m+g,x+S).normalize(),n[3].setComponents(c-r,f-l,m-g,x-S).normalize(),n[4].setComponents(c-a,f-u,m-v,x-M).normalize(),e===Kn)n[5].setComponents(c+a,f+u,m+v,x+M).normalize();else if(e===$o)n[5].setComponents(a,u,v,M).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+e);return this}intersectsObject(t){if(t.boundingSphere!==void 0)t.boundingSphere===null&&t.computeBoundingSphere(),Li.copy(t.boundingSphere).applyMatrix4(t.matrixWorld);else{const e=t.geometry;e.boundingSphere===null&&e.computeBoundingSphere(),Li.copy(e.boundingSphere).applyMatrix4(t.matrixWorld)}return this.intersectsSphere(Li)}intersectsSprite(t){return Li.center.set(0,0,0),Li.radius=.7071067811865476,Li.applyMatrix4(t.matrixWorld),this.intersectsSphere(Li)}intersectsSphere(t){const e=this.planes,n=t.center,s=-t.radius;for(let o=0;o<6;o++)if(e[o].distanceToPoint(n)<s)return!1;return!0}intersectsBox(t){const e=this.planes;for(let n=0;n<6;n++){const s=e[n];if(bo.x=s.normal.x>0?t.max.x:t.min.x,bo.y=s.normal.y>0?t.max.y:t.min.y,bo.z=s.normal.z>0?t.max.z:t.min.z,s.distanceToPoint(bo)<0)return!1}return!0}containsPoint(t){const e=this.planes;for(let n=0;n<6;n++)if(e[n].distanceToPoint(t)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}}class Fa extends Ti{constructor(t){super(),this.isLineBasicMaterial=!0,this.type="LineBasicMaterial",this.color=new Kt(16777215),this.map=null,this.linewidth=1,this.linecap="round",this.linejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.linewidth=t.linewidth,this.linecap=t.linecap,this.linejoin=t.linejoin,this.fog=t.fog,this}}const er=new R,nr=new R,zc=new Vt,Hs=new Ql,Eo=new Rs,Fr=new R,Hc=new R;class Gc extends Ae{constructor(t=new Se,e=new Fa){super(),this.isLine=!0,this.type="Line",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}computeLineDistances(){const t=this.geometry;if(t.index===null){const e=t.attributes.position,n=[0];for(let s=1,o=e.count;s<o;s++)er.fromBufferAttribute(e,s-1),nr.fromBufferAttribute(e,s),n[s]=n[s-1],n[s]+=er.distanceTo(nr);t.setAttribute("lineDistance",new ee(n,1))}else console.warn("THREE.Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}raycast(t,e){const n=this.geometry,s=this.matrixWorld,o=t.params.Line.threshold,r=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),Eo.copy(n.boundingSphere),Eo.applyMatrix4(s),Eo.radius+=o,t.ray.intersectsSphere(Eo)===!1)return;zc.copy(s).invert(),Hs.copy(t.ray).applyMatrix4(zc);const a=o/((this.scale.x+this.scale.y+this.scale.z)/3),c=a*a,d=this.isLineSegments?2:1,l=n.index,f=n.attributes.position;if(l!==null){const h=Math.max(0,r.start),g=Math.min(l.count,r.start+r.count);for(let v=h,m=g-1;v<m;v+=d){const p=l.getX(v),S=l.getX(v+1),M=To(this,t,Hs,c,p,S,v);M&&e.push(M)}if(this.isLineLoop){const v=l.getX(g-1),m=l.getX(h),p=To(this,t,Hs,c,v,m,g-1);p&&e.push(p)}}else{const h=Math.max(0,r.start),g=Math.min(f.count,r.start+r.count);for(let v=h,m=g-1;v<m;v+=d){const p=To(this,t,Hs,c,v,v+1,v);p&&e.push(p)}if(this.isLineLoop){const v=To(this,t,Hs,c,g-1,h,g-1);v&&e.push(v)}}}updateMorphTargets(){const e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){const s=e[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let o=0,r=s.length;o<r;o++){const a=s[o].name||String(o);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=o}}}}}function To(i,t,e,n,s,o,r){const a=i.geometry.attributes.position;if(er.fromBufferAttribute(a,s),nr.fromBufferAttribute(a,o),e.distanceSqToSegment(er,nr,Fr,Hc)>n)return;Fr.applyMatrix4(i.matrixWorld);const d=t.ray.origin.distanceTo(Fr);if(!(d<t.near||d>t.far))return{distance:d,point:Hc.clone().applyMatrix4(i.matrixWorld),index:r,face:null,faceIndex:null,barycoord:null,object:i}}class Ve extends ln{constructor(t,e,n,s,o,r,a,c,d){super(t,e,n,s,o,r,a,c,d),this.isCanvasTexture=!0,this.needsUpdate=!0}}class lu extends ln{constructor(t,e,n,s,o,r,a,c,d,l=gs){if(l!==gs&&l!==ws)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");n===void 0&&l===gs&&(n=Gi),n===void 0&&l===ws&&(n=ys),super(null,s,o,r,a,c,l,n,d),this.isDepthTexture=!0,this.image={width:t,height:e},this.magFilter=a!==void 0?a:mn,this.minFilter=c!==void 0?c:mn,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(t){return super.copy(t),this.source=new nc(Object.assign({},t.image)),this.compareFunction=t.compareFunction,this}toJSON(t){const e=super.toJSON(t);return this.compareFunction!==null&&(e.compareFunction=this.compareFunction),e}}class pi{constructor(){this.type="Curve",this.arcLengthDivisions=200,this.needsUpdate=!1,this.cacheArcLengths=null}getPoint(){console.warn("THREE.Curve: .getPoint() not implemented.")}getPointAt(t,e){const n=this.getUtoTmapping(t);return this.getPoint(n,e)}getPoints(t=5){const e=[];for(let n=0;n<=t;n++)e.push(this.getPoint(n/t));return e}getSpacedPoints(t=5){const e=[];for(let n=0;n<=t;n++)e.push(this.getPointAt(n/t));return e}getLength(){const t=this.getLengths();return t[t.length-1]}getLengths(t=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===t+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;const e=[];let n,s=this.getPoint(0),o=0;e.push(0);for(let r=1;r<=t;r++)n=this.getPoint(r/t),o+=n.distanceTo(s),e.push(o),s=n;return this.cacheArcLengths=e,e}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(t,e=null){const n=this.getLengths();let s=0;const o=n.length;let r;e?r=e:r=t*n[o-1];let a=0,c=o-1,d;for(;a<=c;)if(s=Math.floor(a+(c-a)/2),d=n[s]-r,d<0)a=s+1;else if(d>0)c=s-1;else{c=s;break}if(s=c,n[s]===r)return s/(o-1);const l=n[s],f=n[s+1]-l,h=(r-l)/f;return(s+h)/(o-1)}getTangent(t,e){let s=t-1e-4,o=t+1e-4;s<0&&(s=0),o>1&&(o=1);const r=this.getPoint(s),a=this.getPoint(o),c=e||(r.isVector2?new Lt:new R);return c.copy(a).sub(r).normalize(),c}getTangentAt(t,e){const n=this.getUtoTmapping(t);return this.getTangent(n,e)}computeFrenetFrames(t,e=!1){const n=new R,s=[],o=[],r=[],a=new R,c=new Vt;for(let h=0;h<=t;h++){const g=h/t;s[h]=this.getTangentAt(g,new R)}o[0]=new R,r[0]=new R;let d=Number.MAX_VALUE;const l=Math.abs(s[0].x),u=Math.abs(s[0].y),f=Math.abs(s[0].z);l<=d&&(d=l,n.set(1,0,0)),u<=d&&(d=u,n.set(0,1,0)),f<=d&&n.set(0,0,1),a.crossVectors(s[0],n).normalize(),o[0].crossVectors(s[0],a),r[0].crossVectors(s[0],o[0]);for(let h=1;h<=t;h++){if(o[h]=o[h-1].clone(),r[h]=r[h-1].clone(),a.crossVectors(s[h-1],s[h]),a.length()>Number.EPSILON){a.normalize();const g=Math.acos(fe(s[h-1].dot(s[h]),-1,1));o[h].applyMatrix4(c.makeRotationAxis(a,g))}r[h].crossVectors(s[h],o[h])}if(e===!0){let h=Math.acos(fe(o[0].dot(o[t]),-1,1));h/=t,s[0].dot(a.crossVectors(o[0],o[t]))>0&&(h=-h);for(let g=1;g<=t;g++)o[g].applyMatrix4(c.makeRotationAxis(s[g],h*g)),r[g].crossVectors(s[g],o[g])}return{tangents:s,normals:o,binormals:r}}clone(){return new this.constructor().copy(this)}copy(t){return this.arcLengthDivisions=t.arcLengthDivisions,this}toJSON(){const t={metadata:{version:4.6,type:"Curve",generator:"Curve.toJSON"}};return t.arcLengthDivisions=this.arcLengthDivisions,t.type=this.type,t}fromJSON(t){return this.arcLengthDivisions=t.arcLengthDivisions,this}}class uu extends pi{constructor(t=0,e=0,n=1,s=1,o=0,r=Math.PI*2,a=!1,c=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=t,this.aY=e,this.xRadius=n,this.yRadius=s,this.aStartAngle=o,this.aEndAngle=r,this.aClockwise=a,this.aRotation=c}getPoint(t,e=new Lt){const n=e,s=Math.PI*2;let o=this.aEndAngle-this.aStartAngle;const r=Math.abs(o)<Number.EPSILON;for(;o<0;)o+=s;for(;o>s;)o-=s;o<Number.EPSILON&&(r?o=0:o=s),this.aClockwise===!0&&!r&&(o===s?o=-s:o=o-s);const a=this.aStartAngle+t*o;let c=this.aX+this.xRadius*Math.cos(a),d=this.aY+this.yRadius*Math.sin(a);if(this.aRotation!==0){const l=Math.cos(this.aRotation),u=Math.sin(this.aRotation),f=c-this.aX,h=d-this.aY;c=f*l-h*u+this.aX,d=f*u+h*l+this.aY}return n.set(c,d)}copy(t){return super.copy(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}toJSON(){const t=super.toJSON();return t.aX=this.aX,t.aY=this.aY,t.xRadius=this.xRadius,t.yRadius=this.yRadius,t.aStartAngle=this.aStartAngle,t.aEndAngle=this.aEndAngle,t.aClockwise=this.aClockwise,t.aRotation=this.aRotation,t}fromJSON(t){return super.fromJSON(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}}class hf extends uu{constructor(t,e,n,s,o,r){super(t,e,n,n,s,o,r),this.isArcCurve=!0,this.type="ArcCurve"}}function oc(){let i=0,t=0,e=0,n=0;function s(o,r,a,c){i=o,t=a,e=-3*o+3*r-2*a-c,n=2*o-2*r+a+c}return{initCatmullRom:function(o,r,a,c,d){s(r,a,d*(a-o),d*(c-r))},initNonuniformCatmullRom:function(o,r,a,c,d,l,u){let f=(r-o)/d-(a-o)/(d+l)+(a-r)/l,h=(a-r)/l-(c-r)/(l+u)+(c-a)/u;f*=l,h*=l,s(r,a,f,h)},calc:function(o){const r=o*o,a=r*o;return i+t*o+e*r+n*a}}}const Ao=new R,Br=new oc,Or=new oc,kr=new oc;class xn extends pi{constructor(t=[],e=!1,n="centripetal",s=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=t,this.closed=e,this.curveType=n,this.tension=s}getPoint(t,e=new R){const n=e,s=this.points,o=s.length,r=(o-(this.closed?0:1))*t;let a=Math.floor(r),c=r-a;this.closed?a+=a>0?0:(Math.floor(Math.abs(a)/o)+1)*o:c===0&&a===o-1&&(a=o-2,c=1);let d,l;this.closed||a>0?d=s[(a-1)%o]:(Ao.subVectors(s[0],s[1]).add(s[0]),d=Ao);const u=s[a%o],f=s[(a+1)%o];if(this.closed||a+2<o?l=s[(a+2)%o]:(Ao.subVectors(s[o-1],s[o-2]).add(s[o-1]),l=Ao),this.curveType==="centripetal"||this.curveType==="chordal"){const h=this.curveType==="chordal"?.5:.25;let g=Math.pow(d.distanceToSquared(u),h),v=Math.pow(u.distanceToSquared(f),h),m=Math.pow(f.distanceToSquared(l),h);v<1e-4&&(v=1),g<1e-4&&(g=v),m<1e-4&&(m=v),Br.initNonuniformCatmullRom(d.x,u.x,f.x,l.x,g,v,m),Or.initNonuniformCatmullRom(d.y,u.y,f.y,l.y,g,v,m),kr.initNonuniformCatmullRom(d.z,u.z,f.z,l.z,g,v,m)}else this.curveType==="catmullrom"&&(Br.initCatmullRom(d.x,u.x,f.x,l.x,this.tension),Or.initCatmullRom(d.y,u.y,f.y,l.y,this.tension),kr.initCatmullRom(d.z,u.z,f.z,l.z,this.tension));return n.set(Br.calc(c),Or.calc(c),kr.calc(c)),n}copy(t){super.copy(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){const s=t.points[e];this.points.push(s.clone())}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}toJSON(){const t=super.toJSON();t.points=[];for(let e=0,n=this.points.length;e<n;e++){const s=this.points[e];t.points.push(s.toArray())}return t.closed=this.closed,t.curveType=this.curveType,t.tension=this.tension,t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){const s=t.points[e];this.points.push(new R().fromArray(s))}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}}function Wc(i,t,e,n,s){const o=(n-t)*.5,r=(s-e)*.5,a=i*i,c=i*a;return(2*e-2*n+o+r)*c+(-3*e+3*n-2*o-r)*a+o*i+e}function pf(i,t){const e=1-i;return e*e*t}function mf(i,t){return 2*(1-i)*i*t}function gf(i,t){return i*i*t}function Zs(i,t,e,n){return pf(i,t)+mf(i,e)+gf(i,n)}function vf(i,t){const e=1-i;return e*e*e*t}function xf(i,t){const e=1-i;return 3*e*e*i*t}function _f(i,t){return 3*(1-i)*i*i*t}function Mf(i,t){return i*i*i*t}function Ks(i,t,e,n,s){return vf(i,t)+xf(i,e)+_f(i,n)+Mf(i,s)}class Sf extends pi{constructor(t=new Lt,e=new Lt,n=new Lt,s=new Lt){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=t,this.v1=e,this.v2=n,this.v3=s}getPoint(t,e=new Lt){const n=e,s=this.v0,o=this.v1,r=this.v2,a=this.v3;return n.set(Ks(t,s.x,o.x,r.x,a.x),Ks(t,s.y,o.y,r.y,a.y)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){const t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}}class yf extends pi{constructor(t=new R,e=new R,n=new R,s=new R){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=t,this.v1=e,this.v2=n,this.v3=s}getPoint(t,e=new R){const n=e,s=this.v0,o=this.v1,r=this.v2,a=this.v3;return n.set(Ks(t,s.x,o.x,r.x,a.x),Ks(t,s.y,o.y,r.y,a.y),Ks(t,s.z,o.z,r.z,a.z)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){const t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}}class wf extends pi{constructor(t=new Lt,e=new Lt){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=t,this.v2=e}getPoint(t,e=new Lt){const n=e;return t===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(t).add(this.v1)),n}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new Lt){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){const t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}}class Ba extends pi{constructor(t=new R,e=new R){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=t,this.v2=e}getPoint(t,e=new R){const n=e;return t===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(t).add(this.v1)),n}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new R){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){const t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}}class bf extends pi{constructor(t=new Lt,e=new Lt,n=new Lt){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=t,this.v1=e,this.v2=n}getPoint(t,e=new Lt){const n=e,s=this.v0,o=this.v1,r=this.v2;return n.set(Zs(t,s.x,o.x,r.x),Zs(t,s.y,o.y,r.y)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){const t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}}class du extends pi{constructor(t=new R,e=new R,n=new R){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=t,this.v1=e,this.v2=n}getPoint(t,e=new R){const n=e,s=this.v0,o=this.v1,r=this.v2;return n.set(Zs(t,s.x,o.x,r.x),Zs(t,s.y,o.y,r.y),Zs(t,s.z,o.z,r.z)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){const t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}}class Ef extends pi{constructor(t=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=t}getPoint(t,e=new Lt){const n=e,s=this.points,o=(s.length-1)*t,r=Math.floor(o),a=o-r,c=s[r===0?r:r-1],d=s[r],l=s[r>s.length-2?s.length-1:r+1],u=s[r>s.length-3?s.length-1:r+2];return n.set(Wc(a,c.x,d.x,l.x,u.x),Wc(a,c.y,d.y,l.y,u.y)),n}copy(t){super.copy(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){const s=t.points[e];this.points.push(s.clone())}return this}toJSON(){const t=super.toJSON();t.points=[];for(let e=0,n=this.points.length;e<n;e++){const s=this.points[e];t.points.push(s.toArray())}return t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){const s=t.points[e];this.points.push(new Lt().fromArray(s))}return this}}var Tf=Object.freeze({__proto__:null,ArcCurve:hf,CatmullRomCurve3:xn,CubicBezierCurve:Sf,CubicBezierCurve3:yf,EllipseCurve:uu,LineCurve:wf,LineCurve3:Ba,QuadraticBezierCurve:bf,QuadraticBezierCurve3:du,SplineCurve:Ef});class to extends Se{constructor(t=[new Lt(0,-.5),new Lt(.5,0),new Lt(0,.5)],e=12,n=0,s=Math.PI*2){super(),this.type="LatheGeometry",this.parameters={points:t,segments:e,phiStart:n,phiLength:s},e=Math.floor(e),s=fe(s,0,Math.PI*2);const o=[],r=[],a=[],c=[],d=[],l=1/e,u=new R,f=new Lt,h=new R,g=new R,v=new R;let m=0,p=0;for(let S=0;S<=t.length-1;S++)switch(S){case 0:m=t[S+1].x-t[S].x,p=t[S+1].y-t[S].y,h.x=p*1,h.y=-m,h.z=p*0,v.copy(h),h.normalize(),c.push(h.x,h.y,h.z);break;case t.length-1:c.push(v.x,v.y,v.z);break;default:m=t[S+1].x-t[S].x,p=t[S+1].y-t[S].y,h.x=p*1,h.y=-m,h.z=p*0,g.copy(h),h.x+=v.x,h.y+=v.y,h.z+=v.z,h.normalize(),c.push(h.x,h.y,h.z),v.copy(g)}for(let S=0;S<=e;S++){const M=n+S*l*s,x=Math.sin(M),T=Math.cos(M);for(let w=0;w<=t.length-1;w++){u.x=t[w].x*x,u.y=t[w].y,u.z=t[w].x*T,r.push(u.x,u.y,u.z),f.x=S/e,f.y=w/(t.length-1),a.push(f.x,f.y);const E=c[3*w+0]*x,C=c[3*w+1],b=c[3*w+0]*T;d.push(E,C,b)}}for(let S=0;S<e;S++)for(let M=0;M<t.length-1;M++){const x=M+S*t.length,T=x,w=x+t.length,E=x+t.length+1,C=x+1;o.push(T,w,C),o.push(E,C,w)}this.setIndex(o),this.setAttribute("position",new ee(r,3)),this.setAttribute("uv",new ee(a,2)),this.setAttribute("normal",new ee(d,3))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new to(t.points,t.segments,t.phiStart,t.phiLength)}}class or extends Se{constructor(t=1,e=32,n=0,s=Math.PI*2){super(),this.type="CircleGeometry",this.parameters={radius:t,segments:e,thetaStart:n,thetaLength:s},e=Math.max(3,e);const o=[],r=[],a=[],c=[],d=new R,l=new Lt;r.push(0,0,0),a.push(0,0,1),c.push(.5,.5);for(let u=0,f=3;u<=e;u++,f+=3){const h=n+u/e*s;d.x=t*Math.cos(h),d.y=t*Math.sin(h),r.push(d.x,d.y,d.z),a.push(0,0,1),l.x=(r[f]/t+1)/2,l.y=(r[f+1]/t+1)/2,c.push(l.x,l.y)}for(let u=1;u<=e;u++)o.push(u,u+1,0);this.setIndex(o),this.setAttribute("position",new ee(r,3)),this.setAttribute("normal",new ee(a,3)),this.setAttribute("uv",new ee(c,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new or(t.radius,t.segments,t.thetaStart,t.thetaLength)}}class ae extends Se{constructor(t=1,e=1,n=1,s=32,o=1,r=!1,a=0,c=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:t,radiusBottom:e,height:n,radialSegments:s,heightSegments:o,openEnded:r,thetaStart:a,thetaLength:c};const d=this;s=Math.floor(s),o=Math.floor(o);const l=[],u=[],f=[],h=[];let g=0;const v=[],m=n/2;let p=0;S(),r===!1&&(t>0&&M(!0),e>0&&M(!1)),this.setIndex(l),this.setAttribute("position",new ee(u,3)),this.setAttribute("normal",new ee(f,3)),this.setAttribute("uv",new ee(h,2));function S(){const x=new R,T=new R;let w=0;const E=(e-t)/n;for(let C=0;C<=o;C++){const b=[],_=C/o,y=_*(e-t)+t;for(let I=0;I<=s;I++){const L=I/s,H=L*c+a,q=Math.sin(H),z=Math.cos(H);T.x=y*q,T.y=-_*n+m,T.z=y*z,u.push(T.x,T.y,T.z),x.set(q,E,z).normalize(),f.push(x.x,x.y,x.z),h.push(L,1-_),b.push(g++)}v.push(b)}for(let C=0;C<s;C++)for(let b=0;b<o;b++){const _=v[b][C],y=v[b+1][C],I=v[b+1][C+1],L=v[b][C+1];(t>0||b!==0)&&(l.push(_,y,L),w+=3),(e>0||b!==o-1)&&(l.push(y,I,L),w+=3)}d.addGroup(p,w,0),p+=w}function M(x){const T=g,w=new Lt,E=new R;let C=0;const b=x===!0?t:e,_=x===!0?1:-1;for(let I=1;I<=s;I++)u.push(0,m*_,0),f.push(0,_,0),h.push(.5,.5),g++;const y=g;for(let I=0;I<=s;I++){const H=I/s*c+a,q=Math.cos(H),z=Math.sin(H);E.x=b*z,E.y=m*_,E.z=b*q,u.push(E.x,E.y,E.z),f.push(0,_,0),w.x=q*.5+.5,w.y=z*.5*_+.5,h.push(w.x,w.y),g++}for(let I=0;I<s;I++){const L=T+I,H=y+I;x===!0?l.push(H,H+1,L):l.push(H+1,H,L),C+=3}d.addGroup(p,C,x===!0?1:2),p+=C}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new ae(t.radiusTop,t.radiusBottom,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}}class rr extends ae{constructor(t=1,e=1,n=32,s=1,o=!1,r=0,a=Math.PI*2){super(0,t,e,n,s,o,r,a),this.type="ConeGeometry",this.parameters={radius:t,height:e,radialSegments:n,heightSegments:s,openEnded:o,thetaStart:r,thetaLength:a}}static fromJSON(t){return new rr(t.radius,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}}class Xn extends Se{constructor(t=1,e=1,n=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:t,height:e,widthSegments:n,heightSegments:s};const o=t/2,r=e/2,a=Math.floor(n),c=Math.floor(s),d=a+1,l=c+1,u=t/a,f=e/c,h=[],g=[],v=[],m=[];for(let p=0;p<l;p++){const S=p*f-r;for(let M=0;M<d;M++){const x=M*u-o;g.push(x,-S,0),v.push(0,0,1),m.push(M/a),m.push(1-p/c)}}for(let p=0;p<c;p++)for(let S=0;S<a;S++){const M=S+d*p,x=S+d*(p+1),T=S+1+d*(p+1),w=S+1+d*p;h.push(M,x,w),h.push(x,T,w)}this.setIndex(h),this.setAttribute("position",new ee(g,3)),this.setAttribute("normal",new ee(v,3)),this.setAttribute("uv",new ee(m,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new Xn(t.width,t.height,t.widthSegments,t.heightSegments)}}class ar extends Se{constructor(t=.5,e=1,n=32,s=1,o=0,r=Math.PI*2){super(),this.type="RingGeometry",this.parameters={innerRadius:t,outerRadius:e,thetaSegments:n,phiSegments:s,thetaStart:o,thetaLength:r},n=Math.max(3,n),s=Math.max(1,s);const a=[],c=[],d=[],l=[];let u=t;const f=(e-t)/s,h=new R,g=new Lt;for(let v=0;v<=s;v++){for(let m=0;m<=n;m++){const p=o+m/n*r;h.x=u*Math.cos(p),h.y=u*Math.sin(p),c.push(h.x,h.y,h.z),d.push(0,0,1),g.x=(h.x/e+1)/2,g.y=(h.y/e+1)/2,l.push(g.x,g.y)}u+=f}for(let v=0;v<s;v++){const m=v*(n+1);for(let p=0;p<n;p++){const S=p+m,M=S,x=S+n+1,T=S+n+2,w=S+1;a.push(M,x,w),a.push(x,T,w)}}this.setIndex(a),this.setAttribute("position",new ee(c,3)),this.setAttribute("normal",new ee(d,3)),this.setAttribute("uv",new ee(l,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new ar(t.innerRadius,t.outerRadius,t.thetaSegments,t.phiSegments,t.thetaStart,t.thetaLength)}}class Cs extends Se{constructor(t=1,e=32,n=16,s=0,o=Math.PI*2,r=0,a=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:t,widthSegments:e,heightSegments:n,phiStart:s,phiLength:o,thetaStart:r,thetaLength:a},e=Math.max(3,Math.floor(e)),n=Math.max(2,Math.floor(n));const c=Math.min(r+a,Math.PI);let d=0;const l=[],u=new R,f=new R,h=[],g=[],v=[],m=[];for(let p=0;p<=n;p++){const S=[],M=p/n;let x=0;p===0&&r===0?x=.5/e:p===n&&c===Math.PI&&(x=-.5/e);for(let T=0;T<=e;T++){const w=T/e;u.x=-t*Math.cos(s+w*o)*Math.sin(r+M*a),u.y=t*Math.cos(r+M*a),u.z=t*Math.sin(s+w*o)*Math.sin(r+M*a),g.push(u.x,u.y,u.z),f.copy(u).normalize(),v.push(f.x,f.y,f.z),m.push(w+x,1-M),S.push(d++)}l.push(S)}for(let p=0;p<n;p++)for(let S=0;S<e;S++){const M=l[p][S+1],x=l[p][S],T=l[p+1][S],w=l[p+1][S+1];(p!==0||r>0)&&h.push(M,x,w),(p!==n-1||c<Math.PI)&&h.push(x,T,w)}this.setIndex(h),this.setAttribute("position",new ee(g,3)),this.setAttribute("normal",new ee(v,3)),this.setAttribute("uv",new ee(m,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new Cs(t.radius,t.widthSegments,t.heightSegments,t.phiStart,t.phiLength,t.thetaStart,t.thetaLength)}}class _n extends Se{constructor(t=1,e=.4,n=12,s=48,o=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:t,tube:e,radialSegments:n,tubularSegments:s,arc:o},n=Math.floor(n),s=Math.floor(s);const r=[],a=[],c=[],d=[],l=new R,u=new R,f=new R;for(let h=0;h<=n;h++)for(let g=0;g<=s;g++){const v=g/s*o,m=h/n*Math.PI*2;u.x=(t+e*Math.cos(m))*Math.cos(v),u.y=(t+e*Math.cos(m))*Math.sin(v),u.z=e*Math.sin(m),a.push(u.x,u.y,u.z),l.x=t*Math.cos(v),l.y=t*Math.sin(v),f.subVectors(u,l).normalize(),c.push(f.x,f.y,f.z),d.push(g/s),d.push(h/n)}for(let h=1;h<=n;h++)for(let g=1;g<=s;g++){const v=(s+1)*h+g-1,m=(s+1)*(h-1)+g-1,p=(s+1)*(h-1)+g,S=(s+1)*h+g;r.push(v,m,S),r.push(m,p,S)}this.setIndex(r),this.setAttribute("position",new ee(a,3)),this.setAttribute("normal",new ee(c,3)),this.setAttribute("uv",new ee(d,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new _n(t.radius,t.tube,t.radialSegments,t.tubularSegments,t.arc)}}class Wn extends Se{constructor(t=new du(new R(-1,-1,0),new R(-1,1,0),new R(1,1,0)),e=64,n=1,s=8,o=!1){super(),this.type="TubeGeometry",this.parameters={path:t,tubularSegments:e,radius:n,radialSegments:s,closed:o};const r=t.computeFrenetFrames(e,o);this.tangents=r.tangents,this.normals=r.normals,this.binormals=r.binormals;const a=new R,c=new R,d=new Lt;let l=new R;const u=[],f=[],h=[],g=[];v(),this.setIndex(g),this.setAttribute("position",new ee(u,3)),this.setAttribute("normal",new ee(f,3)),this.setAttribute("uv",new ee(h,2));function v(){for(let M=0;M<e;M++)m(M);m(o===!1?e:0),S(),p()}function m(M){l=t.getPointAt(M/e,l);const x=r.normals[M],T=r.binormals[M];for(let w=0;w<=s;w++){const E=w/s*Math.PI*2,C=Math.sin(E),b=-Math.cos(E);c.x=b*x.x+C*T.x,c.y=b*x.y+C*T.y,c.z=b*x.z+C*T.z,c.normalize(),f.push(c.x,c.y,c.z),a.x=l.x+n*c.x,a.y=l.y+n*c.y,a.z=l.z+n*c.z,u.push(a.x,a.y,a.z)}}function p(){for(let M=1;M<=e;M++)for(let x=1;x<=s;x++){const T=(s+1)*(M-1)+(x-1),w=(s+1)*M+(x-1),E=(s+1)*M+x,C=(s+1)*(M-1)+x;g.push(T,w,C),g.push(w,E,C)}}function S(){for(let M=0;M<=e;M++)for(let x=0;x<=s;x++)d.x=M/e,d.y=x/s,h.push(d.x,d.y)}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}toJSON(){const t=super.toJSON();return t.path=this.parameters.path.toJSON(),t}static fromJSON(t){return new Wn(new Tf[t.path.type]().fromJSON(t.path),t.tubularSegments,t.radius,t.radialSegments,t.closed)}}class Ut extends Ti{constructor(t){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new Kt(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Kt(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=tc,this.normalScale=new Lt(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Oe,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.defines={STANDARD:""},this.color.copy(t.color),this.roughness=t.roughness,this.metalness=t.metalness,this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.roughnessMap=t.roughnessMap,this.metalnessMap=t.metalnessMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.envMapIntensity=t.envMapIntensity,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}}class Go extends Ut{constructor(t){super(),this.isMeshPhysicalMaterial=!0,this.defines={STANDARD:"",PHYSICAL:""},this.type="MeshPhysicalMaterial",this.anisotropyRotation=0,this.anisotropyMap=null,this.clearcoatMap=null,this.clearcoatRoughness=0,this.clearcoatRoughnessMap=null,this.clearcoatNormalScale=new Lt(1,1),this.clearcoatNormalMap=null,this.ior=1.5,Object.defineProperty(this,"reflectivity",{get:function(){return fe(2.5*(this.ior-1)/(this.ior+1),0,1)},set:function(e){this.ior=(1+.4*e)/(1-.4*e)}}),this.iridescenceMap=null,this.iridescenceIOR=1.3,this.iridescenceThicknessRange=[100,400],this.iridescenceThicknessMap=null,this.sheenColor=new Kt(0),this.sheenColorMap=null,this.sheenRoughness=1,this.sheenRoughnessMap=null,this.transmissionMap=null,this.thickness=0,this.thicknessMap=null,this.attenuationDistance=1/0,this.attenuationColor=new Kt(1,1,1),this.specularIntensity=1,this.specularIntensityMap=null,this.specularColor=new Kt(1,1,1),this.specularColorMap=null,this._anisotropy=0,this._clearcoat=0,this._dispersion=0,this._iridescence=0,this._sheen=0,this._transmission=0,this.setValues(t)}get anisotropy(){return this._anisotropy}set anisotropy(t){this._anisotropy>0!=t>0&&this.version++,this._anisotropy=t}get clearcoat(){return this._clearcoat}set clearcoat(t){this._clearcoat>0!=t>0&&this.version++,this._clearcoat=t}get iridescence(){return this._iridescence}set iridescence(t){this._iridescence>0!=t>0&&this.version++,this._iridescence=t}get dispersion(){return this._dispersion}set dispersion(t){this._dispersion>0!=t>0&&this.version++,this._dispersion=t}get sheen(){return this._sheen}set sheen(t){this._sheen>0!=t>0&&this.version++,this._sheen=t}get transmission(){return this._transmission}set transmission(t){this._transmission>0!=t>0&&this.version++,this._transmission=t}copy(t){return super.copy(t),this.defines={STANDARD:"",PHYSICAL:""},this.anisotropy=t.anisotropy,this.anisotropyRotation=t.anisotropyRotation,this.anisotropyMap=t.anisotropyMap,this.clearcoat=t.clearcoat,this.clearcoatMap=t.clearcoatMap,this.clearcoatRoughness=t.clearcoatRoughness,this.clearcoatRoughnessMap=t.clearcoatRoughnessMap,this.clearcoatNormalMap=t.clearcoatNormalMap,this.clearcoatNormalScale.copy(t.clearcoatNormalScale),this.dispersion=t.dispersion,this.ior=t.ior,this.iridescence=t.iridescence,this.iridescenceMap=t.iridescenceMap,this.iridescenceIOR=t.iridescenceIOR,this.iridescenceThicknessRange=[...t.iridescenceThicknessRange],this.iridescenceThicknessMap=t.iridescenceThicknessMap,this.sheen=t.sheen,this.sheenColor.copy(t.sheenColor),this.sheenColorMap=t.sheenColorMap,this.sheenRoughness=t.sheenRoughness,this.sheenRoughnessMap=t.sheenRoughnessMap,this.transmission=t.transmission,this.transmissionMap=t.transmissionMap,this.thickness=t.thickness,this.thicknessMap=t.thicknessMap,this.attenuationDistance=t.attenuationDistance,this.attenuationColor.copy(t.attenuationColor),this.specularIntensity=t.specularIntensity,this.specularIntensityMap=t.specularIntensityMap,this.specularColor.copy(t.specularColor),this.specularColorMap=t.specularColorMap,this}}class Vc extends Ti{constructor(t){super(),this.isMeshLambertMaterial=!0,this.type="MeshLambertMaterial",this.color=new Kt(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Kt(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=tc,this.normalScale=new Lt(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Oe,this.combine=Xa,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}}class rc extends Ti{constructor(t){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=rd,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(t)}copy(t){return super.copy(t),this.depthPacking=t.depthPacking,this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this}}class Af extends Ti{constructor(t){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(t)}copy(t){return super.copy(t),this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this}}class eo extends Ae{constructor(t,e=1){super(),this.isLight=!0,this.type="Light",this.color=new Kt(t),this.intensity=e}dispose(){}copy(t,e){return super.copy(t,e),this.color.copy(t.color),this.intensity=t.intensity,this}toJSON(t){const e=super.toJSON(t);return e.object.color=this.color.getHex(),e.object.intensity=this.intensity,this.groundColor!==void 0&&(e.object.groundColor=this.groundColor.getHex()),this.distance!==void 0&&(e.object.distance=this.distance),this.angle!==void 0&&(e.object.angle=this.angle),this.decay!==void 0&&(e.object.decay=this.decay),this.penumbra!==void 0&&(e.object.penumbra=this.penumbra),this.shadow!==void 0&&(e.object.shadow=this.shadow.toJSON()),this.target!==void 0&&(e.object.target=this.target.uuid),e}}class Rf extends eo{constructor(t,e,n){super(t,n),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(Ae.DEFAULT_UP),this.updateMatrix(),this.groundColor=new Kt(e)}copy(t,e){return super.copy(t,e),this.groundColor.copy(t.groundColor),this}}const zr=new Vt,Xc=new R,qc=new R;class ac{constructor(t){this.camera=t,this.intensity=1,this.bias=0,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new Lt(512,512),this.map=null,this.mapPass=null,this.matrix=new Vt,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new sc,this._frameExtents=new Lt(1,1),this._viewportCount=1,this._viewports=[new be(0,0,1,1)]}getViewportCount(){return this._viewportCount}getFrustum(){return this._frustum}updateMatrices(t){const e=this.camera,n=this.matrix;Xc.setFromMatrixPosition(t.matrixWorld),e.position.copy(Xc),qc.setFromMatrixPosition(t.target.matrixWorld),e.lookAt(qc),e.updateMatrixWorld(),zr.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),this._frustum.setFromProjectionMatrix(zr),n.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),n.multiply(zr)}getViewport(t){return this._viewports[t]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(t){return this.camera=t.camera.clone(),this.intensity=t.intensity,this.bias=t.bias,this.radius=t.radius,this.mapSize.copy(t.mapSize),this}clone(){return new this.constructor().copy(this)}toJSON(){const t={};return this.intensity!==1&&(t.intensity=this.intensity),this.bias!==0&&(t.bias=this.bias),this.normalBias!==0&&(t.normalBias=this.normalBias),this.radius!==1&&(t.radius=this.radius),(this.mapSize.x!==512||this.mapSize.y!==512)&&(t.mapSize=this.mapSize.toArray()),t.camera=this.camera.toJSON(!1).object,delete t.camera.matrix,t}}class Cf extends ac{constructor(){super(new pn(50,1,.5,500)),this.isSpotLightShadow=!0,this.focus=1}updateMatrices(t){const e=this.camera,n=bs*2*t.angle*this.focus,s=this.mapSize.width/this.mapSize.height,o=t.distance||e.far;(n!==e.fov||s!==e.aspect||o!==e.far)&&(e.fov=n,e.aspect=s,e.far=o,e.updateProjectionMatrix()),super.updateMatrices(t)}copy(t){return super.copy(t),this.focus=t.focus,this}}class Pf extends eo{constructor(t,e,n=0,s=Math.PI/3,o=0,r=2){super(t,e),this.isSpotLight=!0,this.type="SpotLight",this.position.copy(Ae.DEFAULT_UP),this.updateMatrix(),this.target=new Ae,this.distance=n,this.angle=s,this.penumbra=o,this.decay=r,this.map=null,this.shadow=new Cf}get power(){return this.intensity*Math.PI}set power(t){this.intensity=t/Math.PI}dispose(){this.shadow.dispose()}copy(t,e){return super.copy(t,e),this.distance=t.distance,this.angle=t.angle,this.penumbra=t.penumbra,this.decay=t.decay,this.target=t.target.clone(),this.shadow=t.shadow.clone(),this}}const Yc=new Vt,Gs=new R,Hr=new R;class Lf extends ac{constructor(){super(new pn(90,1,.5,500)),this.isPointLightShadow=!0,this._frameExtents=new Lt(4,2),this._viewportCount=6,this._viewports=[new be(2,1,1,1),new be(0,1,1,1),new be(3,1,1,1),new be(1,1,1,1),new be(3,0,1,1),new be(1,0,1,1)],this._cubeDirections=[new R(1,0,0),new R(-1,0,0),new R(0,0,1),new R(0,0,-1),new R(0,1,0),new R(0,-1,0)],this._cubeUps=[new R(0,1,0),new R(0,1,0),new R(0,1,0),new R(0,1,0),new R(0,0,1),new R(0,0,-1)]}updateMatrices(t,e=0){const n=this.camera,s=this.matrix,o=t.distance||n.far;o!==n.far&&(n.far=o,n.updateProjectionMatrix()),Gs.setFromMatrixPosition(t.matrixWorld),n.position.copy(Gs),Hr.copy(n.position),Hr.add(this._cubeDirections[e]),n.up.copy(this._cubeUps[e]),n.lookAt(Hr),n.updateMatrixWorld(),s.makeTranslation(-Gs.x,-Gs.y,-Gs.z),Yc.multiplyMatrices(n.projectionMatrix,n.matrixWorldInverse),this._frustum.setFromProjectionMatrix(Yc)}}class $c extends eo{constructor(t,e,n=0,s=2){super(t,e),this.isPointLight=!0,this.type="PointLight",this.distance=n,this.decay=s,this.shadow=new Lf}get power(){return this.intensity*4*Math.PI}set power(t){this.intensity=t/(4*Math.PI)}dispose(){this.shadow.dispose()}copy(t,e){return super.copy(t,e),this.distance=t.distance,this.decay=t.decay,this.shadow=t.shadow.clone(),this}}class cc extends ou{constructor(t=-1,e=1,n=1,s=-1,o=.1,r=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=t,this.right=e,this.top=n,this.bottom=s,this.near=o,this.far=r,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.left=t.left,this.right=t.right,this.top=t.top,this.bottom=t.bottom,this.near=t.near,this.far=t.far,this.zoom=t.zoom,this.view=t.view===null?null:Object.assign({},t.view),this}setViewOffset(t,e,n,s,o,r){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=s,this.view.width=o,this.view.height=r,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const t=(this.right-this.left)/(2*this.zoom),e=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,s=(this.top+this.bottom)/2;let o=n-t,r=n+t,a=s+e,c=s-e;if(this.view!==null&&this.view.enabled){const d=(this.right-this.left)/this.view.fullWidth/this.zoom,l=(this.top-this.bottom)/this.view.fullHeight/this.zoom;o+=d*this.view.offsetX,r=o+d*this.view.width,a-=l*this.view.offsetY,c=a-l*this.view.height}this.projectionMatrix.makeOrthographic(o,r,a,c,this.near,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){const e=super.toJSON(t);return e.object.zoom=this.zoom,e.object.left=this.left,e.object.right=this.right,e.object.top=this.top,e.object.bottom=this.bottom,e.object.near=this.near,e.object.far=this.far,this.view!==null&&(e.object.view=Object.assign({},this.view)),e}}class Df extends ac{constructor(){super(new cc(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}}class If extends eo{constructor(t,e){super(t,e),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(Ae.DEFAULT_UP),this.updateMatrix(),this.target=new Ae,this.shadow=new Df}dispose(){this.shadow.dispose()}copy(t){return super.copy(t),this.target=t.target.clone(),this.shadow=t.shadow.clone(),this}}class Xs{constructor(){this.isSphericalHarmonics3=!0,this.coefficients=[];for(let t=0;t<9;t++)this.coefficients.push(new R)}set(t){for(let e=0;e<9;e++)this.coefficients[e].copy(t[e]);return this}zero(){for(let t=0;t<9;t++)this.coefficients[t].set(0,0,0);return this}getAt(t,e){const n=t.x,s=t.y,o=t.z,r=this.coefficients;return e.copy(r[0]).multiplyScalar(.282095),e.addScaledVector(r[1],.488603*s),e.addScaledVector(r[2],.488603*o),e.addScaledVector(r[3],.488603*n),e.addScaledVector(r[4],1.092548*(n*s)),e.addScaledVector(r[5],1.092548*(s*o)),e.addScaledVector(r[6],.315392*(3*o*o-1)),e.addScaledVector(r[7],1.092548*(n*o)),e.addScaledVector(r[8],.546274*(n*n-s*s)),e}getIrradianceAt(t,e){const n=t.x,s=t.y,o=t.z,r=this.coefficients;return e.copy(r[0]).multiplyScalar(.886227),e.addScaledVector(r[1],2*.511664*s),e.addScaledVector(r[2],2*.511664*o),e.addScaledVector(r[3],2*.511664*n),e.addScaledVector(r[4],2*.429043*n*s),e.addScaledVector(r[5],2*.429043*s*o),e.addScaledVector(r[6],.743125*o*o-.247708),e.addScaledVector(r[7],2*.429043*n*o),e.addScaledVector(r[8],.429043*(n*n-s*s)),e}add(t){for(let e=0;e<9;e++)this.coefficients[e].add(t.coefficients[e]);return this}addScaledSH(t,e){for(let n=0;n<9;n++)this.coefficients[n].addScaledVector(t.coefficients[n],e);return this}scale(t){for(let e=0;e<9;e++)this.coefficients[e].multiplyScalar(t);return this}lerp(t,e){for(let n=0;n<9;n++)this.coefficients[n].lerp(t.coefficients[n],e);return this}equals(t){for(let e=0;e<9;e++)if(!this.coefficients[e].equals(t.coefficients[e]))return!1;return!0}copy(t){return this.set(t.coefficients)}clone(){return new this.constructor().copy(this)}fromArray(t,e=0){const n=this.coefficients;for(let s=0;s<9;s++)n[s].fromArray(t,e+s*3);return this}toArray(t=[],e=0){const n=this.coefficients;for(let s=0;s<9;s++)n[s].toArray(t,e+s*3);return t}static getBasisAt(t,e){const n=t.x,s=t.y,o=t.z;e[0]=.282095,e[1]=.488603*s,e[2]=.488603*o,e[3]=.488603*n,e[4]=1.092548*n*s,e[5]=1.092548*s*o,e[6]=.315392*(3*o*o-1),e[7]=1.092548*n*o,e[8]=.546274*(n*n-s*s)}}class Oa extends eo{constructor(t=new Xs,e=1){super(void 0,e),this.isLightProbe=!0,this.sh=t}copy(t){return super.copy(t),this.sh.copy(t.sh),this}fromJSON(t){return this.intensity=t.intensity,this.sh.fromArray(t.sh),this}toJSON(t){const e=super.toJSON(t);return e.object.sh=this.sh.toArray(),e}}class Nf extends pn{constructor(t=[]){super(),this.isArrayCamera=!0,this.cameras=t,this.index=0}}class Uf{constructor(t=!0){this.autoStart=t,this.startTime=0,this.oldTime=0,this.elapsedTime=0,this.running=!1}start(){this.startTime=Zc(),this.oldTime=this.startTime,this.elapsedTime=0,this.running=!0}stop(){this.getElapsedTime(),this.running=!1,this.autoStart=!1}getElapsedTime(){return this.getDelta(),this.elapsedTime}getDelta(){let t=0;if(this.autoStart&&!this.running)return this.start(),0;if(this.running){const e=Zc();t=(e-this.oldTime)/1e3,this.oldTime=e,this.elapsedTime+=t}return t}}function Zc(){return performance.now()}function Kc(i,t,e,n){const s=Ff(n);switch(e){case Vl:return i*t;case ql:return i*t;case Yl:return i*t*2;case Za:return i*t/s.components*s.byteLength;case Ka:return i*t/s.components*s.byteLength;case $l:return i*t*2/s.components*s.byteLength;case Ja:return i*t*2/s.components*s.byteLength;case Xl:return i*t*3/s.components*s.byteLength;case Mn:return i*t*4/s.components*s.byteLength;case ja:return i*t*4/s.components*s.byteLength;case Bo:case Oo:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*8;case ko:case zo:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case ua:case fa:return Math.max(i,16)*Math.max(t,8)/4;case la:case da:return Math.max(i,8)*Math.max(t,8)/2;case ha:case pa:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*8;case ma:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case ga:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case va:return Math.floor((i+4)/5)*Math.floor((t+3)/4)*16;case xa:return Math.floor((i+4)/5)*Math.floor((t+4)/5)*16;case _a:return Math.floor((i+5)/6)*Math.floor((t+4)/5)*16;case Ma:return Math.floor((i+5)/6)*Math.floor((t+5)/6)*16;case Sa:return Math.floor((i+7)/8)*Math.floor((t+4)/5)*16;case ya:return Math.floor((i+7)/8)*Math.floor((t+5)/6)*16;case wa:return Math.floor((i+7)/8)*Math.floor((t+7)/8)*16;case ba:return Math.floor((i+9)/10)*Math.floor((t+4)/5)*16;case Ea:return Math.floor((i+9)/10)*Math.floor((t+5)/6)*16;case Ta:return Math.floor((i+9)/10)*Math.floor((t+7)/8)*16;case Aa:return Math.floor((i+9)/10)*Math.floor((t+9)/10)*16;case Ra:return Math.floor((i+11)/12)*Math.floor((t+9)/10)*16;case Ca:return Math.floor((i+11)/12)*Math.floor((t+11)/12)*16;case Ho:case Pa:case La:return Math.ceil(i/4)*Math.ceil(t/4)*16;case Zl:case Da:return Math.ceil(i/4)*Math.ceil(t/4)*8;case Ia:case Na:return Math.ceil(i/4)*Math.ceil(t/4)*16}throw new Error(`Unable to determine texture byte length for ${e} format.`)}function Ff(i){switch(i){case Jn:case Hl:return{byteLength:1,components:1};case Qs:case Gl:case Sn:return{byteLength:2,components:1};case Ya:case $a:return{byteLength:2,components:4};case Gi:case qa:case Zn:return{byteLength:4,components:1};case Wl:return{byteLength:4,components:3}}throw new Error(`Unknown texture type ${i}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:Wa}}));typeof window<"u"&&(window.__THREE__?console.warn("WARNING: Multiple instances of Three.js being imported."):window.__THREE__=Wa);/**
 * @license
 * Copyright 2010-2025 Three.js Authors
 * SPDX-License-Identifier: MIT
 */function fu(){let i=null,t=!1,e=null,n=null;function s(o,r){e(o,r),n=i.requestAnimationFrame(s)}return{start:function(){t!==!0&&e!==null&&(n=i.requestAnimationFrame(s),t=!0)},stop:function(){i.cancelAnimationFrame(n),t=!1},setAnimationLoop:function(o){e=o},setContext:function(o){i=o}}}function Bf(i){const t=new WeakMap;function e(a,c){const d=a.array,l=a.usage,u=d.byteLength,f=i.createBuffer();i.bindBuffer(c,f),i.bufferData(c,d,l),a.onUploadCallback();let h;if(d instanceof Float32Array)h=i.FLOAT;else if(d instanceof Uint16Array)a.isFloat16BufferAttribute?h=i.HALF_FLOAT:h=i.UNSIGNED_SHORT;else if(d instanceof Int16Array)h=i.SHORT;else if(d instanceof Uint32Array)h=i.UNSIGNED_INT;else if(d instanceof Int32Array)h=i.INT;else if(d instanceof Int8Array)h=i.BYTE;else if(d instanceof Uint8Array)h=i.UNSIGNED_BYTE;else if(d instanceof Uint8ClampedArray)h=i.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+d);return{buffer:f,type:h,bytesPerElement:d.BYTES_PER_ELEMENT,version:a.version,size:u}}function n(a,c,d){const l=c.array,u=c.updateRanges;if(i.bindBuffer(d,a),u.length===0)i.bufferSubData(d,0,l);else{u.sort((h,g)=>h.start-g.start);let f=0;for(let h=1;h<u.length;h++){const g=u[f],v=u[h];v.start<=g.start+g.count+1?g.count=Math.max(g.count,v.start+v.count-g.start):(++f,u[f]=v)}u.length=f+1;for(let h=0,g=u.length;h<g;h++){const v=u[h];i.bufferSubData(d,v.start*l.BYTES_PER_ELEMENT,l,v.start,v.count)}c.clearUpdateRanges()}c.onUploadCallback()}function s(a){return a.isInterleavedBufferAttribute&&(a=a.data),t.get(a)}function o(a){a.isInterleavedBufferAttribute&&(a=a.data);const c=t.get(a);c&&(i.deleteBuffer(c.buffer),t.delete(a))}function r(a,c){if(a.isInterleavedBufferAttribute&&(a=a.data),a.isGLBufferAttribute){const l=t.get(a);(!l||l.version<a.version)&&t.set(a,{buffer:a.buffer,type:a.type,bytesPerElement:a.elementSize,version:a.version});return}const d=t.get(a);if(d===void 0)t.set(a,e(a,c));else if(d.version<a.version){if(d.size!==a.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(d.buffer,a,c),d.version=a.version}}return{get:s,remove:o,update:r}}var Of=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,kf=`#ifdef USE_ALPHAHASH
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
#endif`,zf=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,Hf=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,Gf=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,Wf=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,Vf=`#ifdef USE_AOMAP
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
#endif`,Xf=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,qf=`#ifdef USE_BATCHING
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
#endif`,Yf=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,$f=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,Zf=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,Kf=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,Jf=`#ifdef USE_IRIDESCENCE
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
#endif`,jf=`#ifdef USE_BUMPMAP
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
#endif`,Qf=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,th=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,eh=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,nh=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,ih=`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,sh=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,oh=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec3 vColor;
#endif`,rh=`#if defined( USE_COLOR_ALPHA )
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
#endif`,ah=`#define PI 3.141592653589793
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
} // validated`,ch=`#ifdef ENVMAP_TYPE_CUBE_UV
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
#endif`,lh=`vec3 transformedNormal = objectNormal;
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
#endif`,uh=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,dh=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,fh=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,hh=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,ph="gl_FragColor = linearToOutputTexel( gl_FragColor );",mh=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,gh=`#ifdef USE_ENVMAP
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
#endif`,vh=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
	
#endif`,xh=`#ifdef USE_ENVMAP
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
#endif`,_h=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,Mh=`#ifdef USE_ENVMAP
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
#endif`,Sh=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,yh=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,wh=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,bh=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,Eh=`#ifdef USE_GRADIENTMAP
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
}`,Th=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,Ah=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,Rh=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,Ch=`uniform bool receiveShadow;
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
#endif`,Ph=`#ifdef USE_ENVMAP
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
#endif`,Lh=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,Dh=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,Ih=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,Nh=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,Uh=`PhysicalMaterial material;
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
#endif`,Fh=`struct PhysicalMaterial {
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
}`,Bh=`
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
#endif`,Oh=`#if defined( RE_IndirectDiffuse )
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
#endif`,kh=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,zh=`#if defined( USE_LOGDEPTHBUF )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,Hh=`#if defined( USE_LOGDEPTHBUF )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Gh=`#ifdef USE_LOGDEPTHBUF
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Wh=`#ifdef USE_LOGDEPTHBUF
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,Vh=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,Xh=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,qh=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,Yh=`#if defined( USE_POINTS_UV )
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
#endif`,$h=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,Zh=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,Kh=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,Jh=`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,jh=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Qh=`#ifdef USE_MORPHTARGETS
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
#endif`,t0=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,e0=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,n0=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,i0=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,s0=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,o0=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,r0=`#ifdef USE_NORMALMAP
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
#endif`,a0=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,c0=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,l0=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,u0=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,d0=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,f0=`vec3 packNormalToRGB( const in vec3 normal ) {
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
#endif`,p0=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,m0=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,g0=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,v0=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,x0=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,_0=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,M0=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,S0=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,y0=`float getShadowMask() {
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
}`,w0=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,b0=`#ifdef USE_SKINNING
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
#endif`,E0=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,T0=`#ifdef USE_SKINNING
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
#endif`,A0=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,R0=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,C0=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,P0=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,L0=`#ifdef USE_TRANSMISSION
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
#endif`,D0=`#ifdef USE_TRANSMISSION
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
#endif`,I0=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,N0=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,U0=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,F0=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`;const B0=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,O0=`uniform sampler2D t2D;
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
}`,k0=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,z0=`#ifdef ENVMAP_TYPE_CUBE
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
}`,H0=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,G0=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,W0=`#include <common>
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
}`,V0=`#if DEPTH_PACKING == 3200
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
}`,X0=`#define DISTANCE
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
}`,q0=`#define DISTANCE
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
}`,Y0=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,$0=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Z0=`uniform float scale;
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
}`,K0=`uniform vec3 diffuse;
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
}`,J0=`#include <common>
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
}`,j0=`uniform vec3 diffuse;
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
}`,Q0=`#define LAMBERT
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
}`,tp=`#define LAMBERT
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
}`,ep=`#define MATCAP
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
}`,np=`#define MATCAP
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
}`,ip=`#define NORMAL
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
}`,sp=`#define NORMAL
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
}`,op=`#define PHONG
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
}`,rp=`#define PHONG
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
}`,ap=`#define STANDARD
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
}`,cp=`#define STANDARD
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
}`,lp=`#define TOON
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
}`,up=`#define TOON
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
}`,dp=`uniform float size;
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
}`,fp=`uniform vec3 diffuse;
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
}`,hp=`#include <common>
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
}`,pp=`uniform vec3 color;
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
}`,mp=`uniform float rotation;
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
}`,gp=`uniform vec3 diffuse;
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
}`,he={alphahash_fragment:Of,alphahash_pars_fragment:kf,alphamap_fragment:zf,alphamap_pars_fragment:Hf,alphatest_fragment:Gf,alphatest_pars_fragment:Wf,aomap_fragment:Vf,aomap_pars_fragment:Xf,batching_pars_vertex:qf,batching_vertex:Yf,begin_vertex:$f,beginnormal_vertex:Zf,bsdfs:Kf,iridescence_fragment:Jf,bumpmap_pars_fragment:jf,clipping_planes_fragment:Qf,clipping_planes_pars_fragment:th,clipping_planes_pars_vertex:eh,clipping_planes_vertex:nh,color_fragment:ih,color_pars_fragment:sh,color_pars_vertex:oh,color_vertex:rh,common:ah,cube_uv_reflection_fragment:ch,defaultnormal_vertex:lh,displacementmap_pars_vertex:uh,displacementmap_vertex:dh,emissivemap_fragment:fh,emissivemap_pars_fragment:hh,colorspace_fragment:ph,colorspace_pars_fragment:mh,envmap_fragment:gh,envmap_common_pars_fragment:vh,envmap_pars_fragment:xh,envmap_pars_vertex:_h,envmap_physical_pars_fragment:Ph,envmap_vertex:Mh,fog_vertex:Sh,fog_pars_vertex:yh,fog_fragment:wh,fog_pars_fragment:bh,gradientmap_pars_fragment:Eh,lightmap_pars_fragment:Th,lights_lambert_fragment:Ah,lights_lambert_pars_fragment:Rh,lights_pars_begin:Ch,lights_toon_fragment:Lh,lights_toon_pars_fragment:Dh,lights_phong_fragment:Ih,lights_phong_pars_fragment:Nh,lights_physical_fragment:Uh,lights_physical_pars_fragment:Fh,lights_fragment_begin:Bh,lights_fragment_maps:Oh,lights_fragment_end:kh,logdepthbuf_fragment:zh,logdepthbuf_pars_fragment:Hh,logdepthbuf_pars_vertex:Gh,logdepthbuf_vertex:Wh,map_fragment:Vh,map_pars_fragment:Xh,map_particle_fragment:qh,map_particle_pars_fragment:Yh,metalnessmap_fragment:$h,metalnessmap_pars_fragment:Zh,morphinstance_vertex:Kh,morphcolor_vertex:Jh,morphnormal_vertex:jh,morphtarget_pars_vertex:Qh,morphtarget_vertex:t0,normal_fragment_begin:e0,normal_fragment_maps:n0,normal_pars_fragment:i0,normal_pars_vertex:s0,normal_vertex:o0,normalmap_pars_fragment:r0,clearcoat_normal_fragment_begin:a0,clearcoat_normal_fragment_maps:c0,clearcoat_pars_fragment:l0,iridescence_pars_fragment:u0,opaque_fragment:d0,packing:f0,premultiplied_alpha_fragment:h0,project_vertex:p0,dithering_fragment:m0,dithering_pars_fragment:g0,roughnessmap_fragment:v0,roughnessmap_pars_fragment:x0,shadowmap_pars_fragment:_0,shadowmap_pars_vertex:M0,shadowmap_vertex:S0,shadowmask_pars_fragment:y0,skinbase_vertex:w0,skinning_pars_vertex:b0,skinning_vertex:E0,skinnormal_vertex:T0,specularmap_fragment:A0,specularmap_pars_fragment:R0,tonemapping_fragment:C0,tonemapping_pars_fragment:P0,transmission_fragment:L0,transmission_pars_fragment:D0,uv_pars_fragment:I0,uv_pars_vertex:N0,uv_vertex:U0,worldpos_vertex:F0,background_vert:B0,background_frag:O0,backgroundCube_vert:k0,backgroundCube_frag:z0,cube_vert:H0,cube_frag:G0,depth_vert:W0,depth_frag:V0,distanceRGBA_vert:X0,distanceRGBA_frag:q0,equirect_vert:Y0,equirect_frag:$0,linedashed_vert:Z0,linedashed_frag:K0,meshbasic_vert:J0,meshbasic_frag:j0,meshlambert_vert:Q0,meshlambert_frag:tp,meshmatcap_vert:ep,meshmatcap_frag:np,meshnormal_vert:ip,meshnormal_frag:sp,meshphong_vert:op,meshphong_frag:rp,meshphysical_vert:ap,meshphysical_frag:cp,meshtoon_vert:lp,meshtoon_frag:up,points_vert:dp,points_frag:fp,shadow_vert:hp,shadow_frag:pp,sprite_vert:mp,sprite_frag:gp},zt={common:{diffuse:{value:new Kt(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new de},alphaMap:{value:null},alphaMapTransform:{value:new de},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new de}},envmap:{envMap:{value:null},envMapRotation:{value:new de},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new de}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new de}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new de},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new de},normalScale:{value:new Lt(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new de},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new de}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new de}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new de}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new Kt(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new Kt(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new de},alphaTest:{value:0},uvTransform:{value:new de}},sprite:{diffuse:{value:new Kt(16777215)},opacity:{value:1},center:{value:new Lt(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new de},alphaMap:{value:null},alphaMapTransform:{value:new de},alphaTest:{value:0}}},$n={basic:{uniforms:hn([zt.common,zt.specularmap,zt.envmap,zt.aomap,zt.lightmap,zt.fog]),vertexShader:he.meshbasic_vert,fragmentShader:he.meshbasic_frag},lambert:{uniforms:hn([zt.common,zt.specularmap,zt.envmap,zt.aomap,zt.lightmap,zt.emissivemap,zt.bumpmap,zt.normalmap,zt.displacementmap,zt.fog,zt.lights,{emissive:{value:new Kt(0)}}]),vertexShader:he.meshlambert_vert,fragmentShader:he.meshlambert_frag},phong:{uniforms:hn([zt.common,zt.specularmap,zt.envmap,zt.aomap,zt.lightmap,zt.emissivemap,zt.bumpmap,zt.normalmap,zt.displacementmap,zt.fog,zt.lights,{emissive:{value:new Kt(0)},specular:{value:new Kt(1118481)},shininess:{value:30}}]),vertexShader:he.meshphong_vert,fragmentShader:he.meshphong_frag},standard:{uniforms:hn([zt.common,zt.envmap,zt.aomap,zt.lightmap,zt.emissivemap,zt.bumpmap,zt.normalmap,zt.displacementmap,zt.roughnessmap,zt.metalnessmap,zt.fog,zt.lights,{emissive:{value:new Kt(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:he.meshphysical_vert,fragmentShader:he.meshphysical_frag},toon:{uniforms:hn([zt.common,zt.aomap,zt.lightmap,zt.emissivemap,zt.bumpmap,zt.normalmap,zt.displacementmap,zt.gradientmap,zt.fog,zt.lights,{emissive:{value:new Kt(0)}}]),vertexShader:he.meshtoon_vert,fragmentShader:he.meshtoon_frag},matcap:{uniforms:hn([zt.common,zt.bumpmap,zt.normalmap,zt.displacementmap,zt.fog,{matcap:{value:null}}]),vertexShader:he.meshmatcap_vert,fragmentShader:he.meshmatcap_frag},points:{uniforms:hn([zt.points,zt.fog]),vertexShader:he.points_vert,fragmentShader:he.points_frag},dashed:{uniforms:hn([zt.common,zt.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:he.linedashed_vert,fragmentShader:he.linedashed_frag},depth:{uniforms:hn([zt.common,zt.displacementmap]),vertexShader:he.depth_vert,fragmentShader:he.depth_frag},normal:{uniforms:hn([zt.common,zt.bumpmap,zt.normalmap,zt.displacementmap,{opacity:{value:1}}]),vertexShader:he.meshnormal_vert,fragmentShader:he.meshnormal_frag},sprite:{uniforms:hn([zt.sprite,zt.fog]),vertexShader:he.sprite_vert,fragmentShader:he.sprite_frag},background:{uniforms:{uvTransform:{value:new de},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:he.background_vert,fragmentShader:he.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new de}},vertexShader:he.backgroundCube_vert,fragmentShader:he.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:he.cube_vert,fragmentShader:he.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:he.equirect_vert,fragmentShader:he.equirect_frag},distanceRGBA:{uniforms:hn([zt.common,zt.displacementmap,{referencePosition:{value:new R},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:he.distanceRGBA_vert,fragmentShader:he.distanceRGBA_frag},shadow:{uniforms:hn([zt.lights,zt.fog,{color:{value:new Kt(0)},opacity:{value:1}}]),vertexShader:he.shadow_vert,fragmentShader:he.shadow_frag}};$n.physical={uniforms:hn([$n.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new de},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new de},clearcoatNormalScale:{value:new Lt(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new de},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new de},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new de},sheen:{value:0},sheenColor:{value:new Kt(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new de},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new de},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new de},transmissionSamplerSize:{value:new Lt},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new de},attenuationDistance:{value:0},attenuationColor:{value:new Kt(0)},specularColor:{value:new Kt(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new de},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new de},anisotropyVector:{value:new Lt},anisotropyMap:{value:null},anisotropyMapTransform:{value:new de}}]),vertexShader:he.meshphysical_vert,fragmentShader:he.meshphysical_frag};const Ro={r:0,b:0,g:0},Di=new Oe,vp=new Vt;function xp(i,t,e,n,s,o,r){const a=new Kt(0);let c=o===!0?0:1,d,l,u=null,f=0,h=null;function g(M){let x=M.isScene===!0?M.background:null;return x&&x.isTexture&&(x=(M.backgroundBlurriness>0?e:t).get(x)),x}function v(M){let x=!1;const T=g(M);T===null?p(a,c):T&&T.isColor&&(p(T,1),x=!0);const w=i.xr.getEnvironmentBlendMode();w==="additive"?n.buffers.color.setClear(0,0,0,1,r):w==="alpha-blend"&&n.buffers.color.setClear(0,0,0,0,r),(i.autoClear||x)&&(n.buffers.depth.setTest(!0),n.buffers.depth.setMask(!0),n.buffers.color.setMask(!0),i.clear(i.autoClearColor,i.autoClearDepth,i.autoClearStencil))}function m(M,x){const T=g(x);T&&(T.isCubeTexture||T.mapping===sr)?(l===void 0&&(l=new et(new Ot(1,1,1),new rn({name:"BackgroundCubeMaterial",uniforms:Ts($n.backgroundCube.uniforms),vertexShader:$n.backgroundCube.vertexShader,fragmentShader:$n.backgroundCube.fragmentShader,side:cn,depthTest:!1,depthWrite:!1,fog:!1})),l.geometry.deleteAttribute("normal"),l.geometry.deleteAttribute("uv"),l.onBeforeRender=function(w,E,C){this.matrixWorld.copyPosition(C.matrixWorld)},Object.defineProperty(l.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),s.update(l)),Di.copy(x.backgroundRotation),Di.x*=-1,Di.y*=-1,Di.z*=-1,T.isCubeTexture&&T.isRenderTargetTexture===!1&&(Di.y*=-1,Di.z*=-1),l.material.uniforms.envMap.value=T,l.material.uniforms.flipEnvMap.value=T.isCubeTexture&&T.isRenderTargetTexture===!1?-1:1,l.material.uniforms.backgroundBlurriness.value=x.backgroundBlurriness,l.material.uniforms.backgroundIntensity.value=x.backgroundIntensity,l.material.uniforms.backgroundRotation.value.setFromMatrix4(vp.makeRotationFromEuler(Di)),l.material.toneMapped=_e.getTransfer(T.colorSpace)!==Te,(u!==T||f!==T.version||h!==i.toneMapping)&&(l.material.needsUpdate=!0,u=T,f=T.version,h=i.toneMapping),l.layers.enableAll(),M.unshift(l,l.geometry,l.material,0,0,null)):T&&T.isTexture&&(d===void 0&&(d=new et(new Xn(2,2),new rn({name:"BackgroundMaterial",uniforms:Ts($n.background.uniforms),vertexShader:$n.background.vertexShader,fragmentShader:$n.background.fragmentShader,side:hi,depthTest:!1,depthWrite:!1,fog:!1})),d.geometry.deleteAttribute("normal"),Object.defineProperty(d.material,"map",{get:function(){return this.uniforms.t2D.value}}),s.update(d)),d.material.uniforms.t2D.value=T,d.material.uniforms.backgroundIntensity.value=x.backgroundIntensity,d.material.toneMapped=_e.getTransfer(T.colorSpace)!==Te,T.matrixAutoUpdate===!0&&T.updateMatrix(),d.material.uniforms.uvTransform.value.copy(T.matrix),(u!==T||f!==T.version||h!==i.toneMapping)&&(d.material.needsUpdate=!0,u=T,f=T.version,h=i.toneMapping),d.layers.enableAll(),M.unshift(d,d.geometry,d.material,0,0,null))}function p(M,x){M.getRGB(Ro,su(i)),n.buffers.color.setClear(Ro.r,Ro.g,Ro.b,x,r)}function S(){l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0),d!==void 0&&(d.geometry.dispose(),d.material.dispose(),d=void 0)}return{getClearColor:function(){return a},setClearColor:function(M,x=1){a.set(M),c=x,p(a,c)},getClearAlpha:function(){return c},setClearAlpha:function(M){c=M,p(a,c)},render:v,addToRenderList:m,dispose:S}}function _p(i,t){const e=i.getParameter(i.MAX_VERTEX_ATTRIBS),n={},s=f(null);let o=s,r=!1;function a(_,y,I,L,H){let q=!1;const z=u(L,I,y);o!==z&&(o=z,d(o.object)),q=h(_,L,I,H),q&&g(_,L,I,H),H!==null&&t.update(H,i.ELEMENT_ARRAY_BUFFER),(q||r)&&(r=!1,x(_,y,I,L),H!==null&&i.bindBuffer(i.ELEMENT_ARRAY_BUFFER,t.get(H).buffer))}function c(){return i.createVertexArray()}function d(_){return i.bindVertexArray(_)}function l(_){return i.deleteVertexArray(_)}function u(_,y,I){const L=I.wireframe===!0;let H=n[_.id];H===void 0&&(H={},n[_.id]=H);let q=H[y.id];q===void 0&&(q={},H[y.id]=q);let z=q[L];return z===void 0&&(z=f(c()),q[L]=z),z}function f(_){const y=[],I=[],L=[];for(let H=0;H<e;H++)y[H]=0,I[H]=0,L[H]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:y,enabledAttributes:I,attributeDivisors:L,object:_,attributes:{},index:null}}function h(_,y,I,L){const H=o.attributes,q=y.attributes;let z=0;const W=I.getAttributes();for(const N in W)if(W[N].location>=0){const X=H[N];let Q=q[N];if(Q===void 0&&(N==="instanceMatrix"&&_.instanceMatrix&&(Q=_.instanceMatrix),N==="instanceColor"&&_.instanceColor&&(Q=_.instanceColor)),X===void 0||X.attribute!==Q||Q&&X.data!==Q.data)return!0;z++}return o.attributesNum!==z||o.index!==L}function g(_,y,I,L){const H={},q=y.attributes;let z=0;const W=I.getAttributes();for(const N in W)if(W[N].location>=0){let X=q[N];X===void 0&&(N==="instanceMatrix"&&_.instanceMatrix&&(X=_.instanceMatrix),N==="instanceColor"&&_.instanceColor&&(X=_.instanceColor));const Q={};Q.attribute=X,X&&X.data&&(Q.data=X.data),H[N]=Q,z++}o.attributes=H,o.attributesNum=z,o.index=L}function v(){const _=o.newAttributes;for(let y=0,I=_.length;y<I;y++)_[y]=0}function m(_){p(_,0)}function p(_,y){const I=o.newAttributes,L=o.enabledAttributes,H=o.attributeDivisors;I[_]=1,L[_]===0&&(i.enableVertexAttribArray(_),L[_]=1),H[_]!==y&&(i.vertexAttribDivisor(_,y),H[_]=y)}function S(){const _=o.newAttributes,y=o.enabledAttributes;for(let I=0,L=y.length;I<L;I++)y[I]!==_[I]&&(i.disableVertexAttribArray(I),y[I]=0)}function M(_,y,I,L,H,q,z){z===!0?i.vertexAttribIPointer(_,y,I,H,q):i.vertexAttribPointer(_,y,I,L,H,q)}function x(_,y,I,L){v();const H=L.attributes,q=I.getAttributes(),z=y.defaultAttributeValues;for(const W in q){const N=q[W];if(N.location>=0){let V=H[W];if(V===void 0&&(W==="instanceMatrix"&&_.instanceMatrix&&(V=_.instanceMatrix),W==="instanceColor"&&_.instanceColor&&(V=_.instanceColor)),V!==void 0){const X=V.normalized,Q=V.itemSize,J=t.get(V);if(J===void 0)continue;const nt=J.buffer,A=J.type,F=J.bytesPerElement,O=A===i.INT||A===i.UNSIGNED_INT||V.gpuType===qa;if(V.isInterleavedBufferAttribute){const G=V.data,Y=G.stride,Z=V.offset;if(G.isInstancedInterleavedBuffer){for(let $=0;$<N.locationSize;$++)p(N.location+$,G.meshPerAttribute);_.isInstancedMesh!==!0&&L._maxInstanceCount===void 0&&(L._maxInstanceCount=G.meshPerAttribute*G.count)}else for(let $=0;$<N.locationSize;$++)m(N.location+$);i.bindBuffer(i.ARRAY_BUFFER,nt);for(let $=0;$<N.locationSize;$++)M(N.location+$,Q/N.locationSize,A,X,Y*F,(Z+Q/N.locationSize*$)*F,O)}else{if(V.isInstancedBufferAttribute){for(let G=0;G<N.locationSize;G++)p(N.location+G,V.meshPerAttribute);_.isInstancedMesh!==!0&&L._maxInstanceCount===void 0&&(L._maxInstanceCount=V.meshPerAttribute*V.count)}else for(let G=0;G<N.locationSize;G++)m(N.location+G);i.bindBuffer(i.ARRAY_BUFFER,nt);for(let G=0;G<N.locationSize;G++)M(N.location+G,Q/N.locationSize,A,X,Q*F,Q/N.locationSize*G*F,O)}}else if(z!==void 0){const X=z[W];if(X!==void 0)switch(X.length){case 2:i.vertexAttrib2fv(N.location,X);break;case 3:i.vertexAttrib3fv(N.location,X);break;case 4:i.vertexAttrib4fv(N.location,X);break;default:i.vertexAttrib1fv(N.location,X)}}}}S()}function T(){C();for(const _ in n){const y=n[_];for(const I in y){const L=y[I];for(const H in L)l(L[H].object),delete L[H];delete y[I]}delete n[_]}}function w(_){if(n[_.id]===void 0)return;const y=n[_.id];for(const I in y){const L=y[I];for(const H in L)l(L[H].object),delete L[H];delete y[I]}delete n[_.id]}function E(_){for(const y in n){const I=n[y];if(I[_.id]===void 0)continue;const L=I[_.id];for(const H in L)l(L[H].object),delete L[H];delete I[_.id]}}function C(){b(),r=!0,o!==s&&(o=s,d(o.object))}function b(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:a,reset:C,resetDefaultState:b,dispose:T,releaseStatesOfGeometry:w,releaseStatesOfProgram:E,initAttributes:v,enableAttribute:m,disableUnusedAttributes:S}}function Mp(i,t,e){let n;function s(d){n=d}function o(d,l){i.drawArrays(n,d,l),e.update(l,n,1)}function r(d,l,u){u!==0&&(i.drawArraysInstanced(n,d,l,u),e.update(l,n,u))}function a(d,l,u){if(u===0)return;t.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,d,0,l,0,u);let h=0;for(let g=0;g<u;g++)h+=l[g];e.update(h,n,1)}function c(d,l,u,f){if(u===0)return;const h=t.get("WEBGL_multi_draw");if(h===null)for(let g=0;g<d.length;g++)r(d[g],l[g],f[g]);else{h.multiDrawArraysInstancedWEBGL(n,d,0,l,0,f,0,u);let g=0;for(let v=0;v<u;v++)g+=l[v]*f[v];e.update(g,n,1)}}this.setMode=s,this.render=o,this.renderInstances=r,this.renderMultiDraw=a,this.renderMultiDrawInstances=c}function Sp(i,t,e,n){let s;function o(){if(s!==void 0)return s;if(t.has("EXT_texture_filter_anisotropic")===!0){const E=t.get("EXT_texture_filter_anisotropic");s=i.getParameter(E.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function r(E){return!(E!==Mn&&n.convert(E)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_FORMAT))}function a(E){const C=E===Sn&&(t.has("EXT_color_buffer_half_float")||t.has("EXT_color_buffer_float"));return!(E!==Jn&&n.convert(E)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_TYPE)&&E!==Zn&&!C)}function c(E){if(E==="highp"){if(i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.HIGH_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.HIGH_FLOAT).precision>0)return"highp";E="mediump"}return E==="mediump"&&i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.MEDIUM_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let d=e.precision!==void 0?e.precision:"highp";const l=c(d);l!==d&&(console.warn("THREE.WebGLRenderer:",d,"not supported, using",l,"instead."),d=l);const u=e.logarithmicDepthBuffer===!0,f=e.reverseDepthBuffer===!0&&t.has("EXT_clip_control"),h=i.getParameter(i.MAX_TEXTURE_IMAGE_UNITS),g=i.getParameter(i.MAX_VERTEX_TEXTURE_IMAGE_UNITS),v=i.getParameter(i.MAX_TEXTURE_SIZE),m=i.getParameter(i.MAX_CUBE_MAP_TEXTURE_SIZE),p=i.getParameter(i.MAX_VERTEX_ATTRIBS),S=i.getParameter(i.MAX_VERTEX_UNIFORM_VECTORS),M=i.getParameter(i.MAX_VARYING_VECTORS),x=i.getParameter(i.MAX_FRAGMENT_UNIFORM_VECTORS),T=g>0,w=i.getParameter(i.MAX_SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:o,getMaxPrecision:c,textureFormatReadable:r,textureTypeReadable:a,precision:d,logarithmicDepthBuffer:u,reverseDepthBuffer:f,maxTextures:h,maxVertexTextures:g,maxTextureSize:v,maxCubemapSize:m,maxAttributes:p,maxVertexUniforms:S,maxVaryings:M,maxFragmentUniforms:x,vertexTextures:T,maxSamples:w}}function yp(i){const t=this;let e=null,n=0,s=!1,o=!1;const r=new wi,a=new de,c={value:null,needsUpdate:!1};this.uniform=c,this.numPlanes=0,this.numIntersection=0,this.init=function(u,f){const h=u.length!==0||f||n!==0||s;return s=f,n=u.length,h},this.beginShadows=function(){o=!0,l(null)},this.endShadows=function(){o=!1},this.setGlobalState=function(u,f){e=l(u,f,0)},this.setState=function(u,f,h){const g=u.clippingPlanes,v=u.clipIntersection,m=u.clipShadows,p=i.get(u);if(!s||g===null||g.length===0||o&&!m)o?l(null):d();else{const S=o?0:n,M=S*4;let x=p.clippingState||null;c.value=x,x=l(g,f,M,h);for(let T=0;T!==M;++T)x[T]=e[T];p.clippingState=x,this.numIntersection=v?this.numPlanes:0,this.numPlanes+=S}};function d(){c.value!==e&&(c.value=e,c.needsUpdate=n>0),t.numPlanes=n,t.numIntersection=0}function l(u,f,h,g){const v=u!==null?u.length:0;let m=null;if(v!==0){if(m=c.value,g!==!0||m===null){const p=h+v*4,S=f.matrixWorldInverse;a.getNormalMatrix(S),(m===null||m.length<p)&&(m=new Float32Array(p));for(let M=0,x=h;M!==v;++M,x+=4)r.copy(u[M]).applyMatrix4(S,a),r.normal.toArray(m,x),m[x+3]=r.constant}c.value=m,c.needsUpdate=!0}return t.numPlanes=v,t.numIntersection=0,m}}function wp(i){let t=new WeakMap;function e(r,a){return a===ra?r.mapping=Ms:a===aa&&(r.mapping=Ss),r}function n(r){if(r&&r.isTexture){const a=r.mapping;if(a===ra||a===aa)if(t.has(r)){const c=t.get(r).texture;return e(c,r.mapping)}else{const c=r.image;if(c&&c.height>0){const d=new Jo(c.height);return d.fromEquirectangularTexture(i,r),t.set(r,d),r.addEventListener("dispose",s),e(d.texture,r.mapping)}else return null}}return r}function s(r){const a=r.target;a.removeEventListener("dispose",s);const c=t.get(a);c!==void 0&&(t.delete(a),c.dispose())}function o(){t=new WeakMap}return{get:n,dispose:o}}const ps=4,Jc=[.125,.215,.35,.446,.526,.582],ki=20,Gr=new cc,jc=new Kt;let Wr=null,Vr=0,Xr=0,qr=!1;const Bi=(1+Math.sqrt(5))/2,us=1/Bi,Qc=[new R(-Bi,us,0),new R(Bi,us,0),new R(-us,0,Bi),new R(us,0,Bi),new R(0,Bi,-us),new R(0,Bi,us),new R(-1,1,-1),new R(1,1,-1),new R(-1,1,1),new R(1,1,1)],bp=new R;class ka{constructor(t){this._renderer=t,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(t,e=0,n=.1,s=100,o={}){const{size:r=256,position:a=bp}=o;Wr=this._renderer.getRenderTarget(),Vr=this._renderer.getActiveCubeFace(),Xr=this._renderer.getActiveMipmapLevel(),qr=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(r);const c=this._allocateTargets();return c.depthBuffer=!0,this._sceneToCubeUV(t,n,s,c,a),e>0&&this._blur(c,0,0,e),this._applyPMREM(c),this._cleanup(c),c}fromEquirectangular(t,e=null){return this._fromTexture(t,e)}fromCubemap(t,e=null){return this._fromTexture(t,e)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=nl(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=el(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose()}_setSize(t){this._lodMax=Math.floor(Math.log2(t)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let t=0;t<this._lodPlanes.length;t++)this._lodPlanes[t].dispose()}_cleanup(t){this._renderer.setRenderTarget(Wr,Vr,Xr),this._renderer.xr.enabled=qr,t.scissorTest=!1,Co(t,0,0,t.width,t.height)}_fromTexture(t,e){t.mapping===Ms||t.mapping===Ss?this._setSize(t.image.length===0?16:t.image[0].width||t.image[0].image.width):this._setSize(t.image.width/4),Wr=this._renderer.getRenderTarget(),Vr=this._renderer.getActiveCubeFace(),Xr=this._renderer.getActiveMipmapLevel(),qr=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;const n=e||this._allocateTargets();return this._textureToCubeUV(t,n),this._applyPMREM(n),this._cleanup(n),n}_allocateTargets(){const t=3*Math.max(this._cubeSize,112),e=4*this._cubeSize,n={magFilter:Fe,minFilter:Fe,generateMipmaps:!1,type:Sn,format:Mn,colorSpace:Un,depthBuffer:!1},s=tl(t,e,n);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==t||this._pingPongRenderTarget.height!==e){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=tl(t,e,n);const{_lodMax:o}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=Ep(o)),this._blurMaterial=Tp(o,t,e)}return s}_compileMaterial(t){const e=new et(this._lodPlanes[0],t);this._renderer.compile(e,Gr)}_sceneToCubeUV(t,e,n,s,o){const c=new pn(90,1,e,n),d=[1,-1,1,1,1,1],l=[1,1,1,-1,-1,-1],u=this._renderer,f=u.autoClear,h=u.toneMapping;u.getClearColor(jc),u.toneMapping=An,u.autoClear=!1;const g=new Es({name:"PMREM.Background",side:cn,depthWrite:!1,depthTest:!1}),v=new et(new Ot,g);let m=!1;const p=t.background;p?p.isColor&&(g.color.copy(p),t.background=null,m=!0):(g.color.copy(jc),m=!0);for(let S=0;S<6;S++){const M=S%3;M===0?(c.up.set(0,d[S],0),c.position.set(o.x,o.y,o.z),c.lookAt(o.x+l[S],o.y,o.z)):M===1?(c.up.set(0,0,d[S]),c.position.set(o.x,o.y,o.z),c.lookAt(o.x,o.y+l[S],o.z)):(c.up.set(0,d[S],0),c.position.set(o.x,o.y,o.z),c.lookAt(o.x,o.y,o.z+l[S]));const x=this._cubeSize;Co(s,M*x,S>2?x:0,x,x),u.setRenderTarget(s),m&&u.render(v,c),u.render(t,c)}v.geometry.dispose(),v.material.dispose(),u.toneMapping=h,u.autoClear=f,t.background=p}_textureToCubeUV(t,e){const n=this._renderer,s=t.mapping===Ms||t.mapping===Ss;s?(this._cubemapMaterial===null&&(this._cubemapMaterial=nl()),this._cubemapMaterial.uniforms.flipEnvMap.value=t.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=el());const o=s?this._cubemapMaterial:this._equirectMaterial,r=new et(this._lodPlanes[0],o),a=o.uniforms;a.envMap.value=t;const c=this._cubeSize;Co(e,0,0,3*c,2*c),n.setRenderTarget(e),n.render(r,Gr)}_applyPMREM(t){const e=this._renderer,n=e.autoClear;e.autoClear=!1;const s=this._lodPlanes.length;for(let o=1;o<s;o++){const r=Math.sqrt(this._sigmas[o]*this._sigmas[o]-this._sigmas[o-1]*this._sigmas[o-1]),a=Qc[(s-o-1)%Qc.length];this._blur(t,o-1,o,r,a)}e.autoClear=n}_blur(t,e,n,s,o){const r=this._pingPongRenderTarget;this._halfBlur(t,r,e,n,s,"latitudinal",o),this._halfBlur(r,t,n,n,s,"longitudinal",o)}_halfBlur(t,e,n,s,o,r,a){const c=this._renderer,d=this._blurMaterial;r!=="latitudinal"&&r!=="longitudinal"&&console.error("blur direction must be either latitudinal or longitudinal!");const l=3,u=new et(this._lodPlanes[s],d),f=d.uniforms,h=this._sizeLods[n]-1,g=isFinite(o)?Math.PI/(2*h):2*Math.PI/(2*ki-1),v=o/g,m=isFinite(o)?1+Math.floor(l*v):ki;m>ki&&console.warn(`sigmaRadians, ${o}, is too large and will clip, as it requested ${m} samples when the maximum is set to ${ki}`);const p=[];let S=0;for(let E=0;E<ki;++E){const C=E/v,b=Math.exp(-C*C/2);p.push(b),E===0?S+=b:E<m&&(S+=2*b)}for(let E=0;E<p.length;E++)p[E]=p[E]/S;f.envMap.value=t.texture,f.samples.value=m,f.weights.value=p,f.latitudinal.value=r==="latitudinal",a&&(f.poleAxis.value=a);const{_lodMax:M}=this;f.dTheta.value=g,f.mipInt.value=M-n;const x=this._sizeLods[s],T=3*x*(s>M-ps?s-M+ps:0),w=4*(this._cubeSize-x);Co(e,T,w,3*x,2*x),c.setRenderTarget(e),c.render(u,Gr)}}function Ep(i){const t=[],e=[],n=[];let s=i;const o=i-ps+1+Jc.length;for(let r=0;r<o;r++){const a=Math.pow(2,s);e.push(a);let c=1/a;r>i-ps?c=Jc[r-i+ps-1]:r===0&&(c=0),n.push(c);const d=1/(a-2),l=-d,u=1+d,f=[l,l,u,l,u,u,l,l,u,u,l,u],h=6,g=6,v=3,m=2,p=1,S=new Float32Array(v*g*h),M=new Float32Array(m*g*h),x=new Float32Array(p*g*h);for(let w=0;w<h;w++){const E=w%3*2/3-1,C=w>2?0:-1,b=[E,C,0,E+2/3,C,0,E+2/3,C+1,0,E,C,0,E+2/3,C+1,0,E,C+1,0];S.set(b,v*g*w),M.set(f,m*g*w);const _=[w,w,w,w,w,w];x.set(_,p*g*w)}const T=new Se;T.setAttribute("position",new Le(S,v)),T.setAttribute("uv",new Le(M,m)),T.setAttribute("faceIndex",new Le(x,p)),t.push(T),s>ps&&s--}return{lodPlanes:t,sizeLods:e,sigmas:n}}function tl(i,t,e){const n=new jn(i,t,e);return n.texture.mapping=sr,n.texture.name="PMREM.cubeUv",n.scissorTest=!0,n}function Co(i,t,e,n,s){i.viewport.set(t,e,n,s),i.scissor.set(t,e,n,s)}function Tp(i,t,e){const n=new Float32Array(ki),s=new R(0,1,0);return new rn({name:"SphericalGaussianBlur",defines:{n:ki,CUBEUV_TEXEL_WIDTH:1/t,CUBEUV_TEXEL_HEIGHT:1/e,CUBEUV_MAX_MIP:`${i}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:n},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:s}},vertexShader:lc(),fragmentShader:`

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
		`,blending:bi,depthTest:!1,depthWrite:!1})}function el(){return new rn({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:lc(),fragmentShader:`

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
		`,blending:bi,depthTest:!1,depthWrite:!1})}function nl(){return new rn({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:lc(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:bi,depthTest:!1,depthWrite:!1})}function lc(){return`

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
	`}function Ap(i){let t=new WeakMap,e=null;function n(a){if(a&&a.isTexture){const c=a.mapping,d=c===ra||c===aa,l=c===Ms||c===Ss;if(d||l){let u=t.get(a);const f=u!==void 0?u.texture.pmremVersion:0;if(a.isRenderTargetTexture&&a.pmremVersion!==f)return e===null&&(e=new ka(i)),u=d?e.fromEquirectangular(a,u):e.fromCubemap(a,u),u.texture.pmremVersion=a.pmremVersion,t.set(a,u),u.texture;if(u!==void 0)return u.texture;{const h=a.image;return d&&h&&h.height>0||l&&h&&s(h)?(e===null&&(e=new ka(i)),u=d?e.fromEquirectangular(a):e.fromCubemap(a),u.texture.pmremVersion=a.pmremVersion,t.set(a,u),a.addEventListener("dispose",o),u.texture):null}}}return a}function s(a){let c=0;const d=6;for(let l=0;l<d;l++)a[l]!==void 0&&c++;return c===d}function o(a){const c=a.target;c.removeEventListener("dispose",o);const d=t.get(c);d!==void 0&&(t.delete(c),d.dispose())}function r(){t=new WeakMap,e!==null&&(e.dispose(),e=null)}return{get:n,dispose:r}}function Rp(i){const t={};function e(n){if(t[n]!==void 0)return t[n];let s;switch(n){case"WEBGL_depth_texture":s=i.getExtension("WEBGL_depth_texture")||i.getExtension("MOZ_WEBGL_depth_texture")||i.getExtension("WEBKIT_WEBGL_depth_texture");break;case"EXT_texture_filter_anisotropic":s=i.getExtension("EXT_texture_filter_anisotropic")||i.getExtension("MOZ_EXT_texture_filter_anisotropic")||i.getExtension("WEBKIT_EXT_texture_filter_anisotropic");break;case"WEBGL_compressed_texture_s3tc":s=i.getExtension("WEBGL_compressed_texture_s3tc")||i.getExtension("MOZ_WEBGL_compressed_texture_s3tc")||i.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");break;case"WEBGL_compressed_texture_pvrtc":s=i.getExtension("WEBGL_compressed_texture_pvrtc")||i.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");break;default:s=i.getExtension(n)}return t[n]=s,s}return{has:function(n){return e(n)!==null},init:function(){e("EXT_color_buffer_float"),e("WEBGL_clip_cull_distance"),e("OES_texture_float_linear"),e("EXT_color_buffer_half_float"),e("WEBGL_multisampled_render_to_texture"),e("WEBGL_render_shared_exponent")},get:function(n){const s=e(n);return s===null&&Fi("THREE.WebGLRenderer: "+n+" extension not supported."),s}}}function Cp(i,t,e,n){const s={},o=new WeakMap;function r(u){const f=u.target;f.index!==null&&t.remove(f.index);for(const g in f.attributes)t.remove(f.attributes[g]);f.removeEventListener("dispose",r),delete s[f.id];const h=o.get(f);h&&(t.remove(h),o.delete(f)),n.releaseStatesOfGeometry(f),f.isInstancedBufferGeometry===!0&&delete f._maxInstanceCount,e.memory.geometries--}function a(u,f){return s[f.id]===!0||(f.addEventListener("dispose",r),s[f.id]=!0,e.memory.geometries++),f}function c(u){const f=u.attributes;for(const h in f)t.update(f[h],i.ARRAY_BUFFER)}function d(u){const f=[],h=u.index,g=u.attributes.position;let v=0;if(h!==null){const S=h.array;v=h.version;for(let M=0,x=S.length;M<x;M+=3){const T=S[M+0],w=S[M+1],E=S[M+2];f.push(T,w,w,E,E,T)}}else if(g!==void 0){const S=g.array;v=g.version;for(let M=0,x=S.length/3-1;M<x;M+=3){const T=M+0,w=M+1,E=M+2;f.push(T,w,w,E,E,T)}}else return;const m=new(Jl(f)?iu:nu)(f,1);m.version=v;const p=o.get(u);p&&t.remove(p),o.set(u,m)}function l(u){const f=o.get(u);if(f){const h=u.index;h!==null&&f.version<h.version&&d(u)}else d(u);return o.get(u)}return{get:a,update:c,getWireframeAttribute:l}}function Pp(i,t,e){let n;function s(f){n=f}let o,r;function a(f){o=f.type,r=f.bytesPerElement}function c(f,h){i.drawElements(n,h,o,f*r),e.update(h,n,1)}function d(f,h,g){g!==0&&(i.drawElementsInstanced(n,h,o,f*r,g),e.update(h,n,g))}function l(f,h,g){if(g===0)return;t.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,h,0,o,f,0,g);let m=0;for(let p=0;p<g;p++)m+=h[p];e.update(m,n,1)}function u(f,h,g,v){if(g===0)return;const m=t.get("WEBGL_multi_draw");if(m===null)for(let p=0;p<f.length;p++)d(f[p]/r,h[p],v[p]);else{m.multiDrawElementsInstancedWEBGL(n,h,0,o,f,0,v,0,g);let p=0;for(let S=0;S<g;S++)p+=h[S]*v[S];e.update(p,n,1)}}this.setMode=s,this.setIndex=a,this.render=c,this.renderInstances=d,this.renderMultiDraw=l,this.renderMultiDrawInstances=u}function Lp(i){const t={geometries:0,textures:0},e={frame:0,calls:0,triangles:0,points:0,lines:0};function n(o,r,a){switch(e.calls++,r){case i.TRIANGLES:e.triangles+=a*(o/3);break;case i.LINES:e.lines+=a*(o/2);break;case i.LINE_STRIP:e.lines+=a*(o-1);break;case i.LINE_LOOP:e.lines+=a*o;break;case i.POINTS:e.points+=a*o;break;default:console.error("THREE.WebGLInfo: Unknown draw mode:",r);break}}function s(){e.calls=0,e.triangles=0,e.points=0,e.lines=0}return{memory:t,render:e,programs:null,autoReset:!0,reset:s,update:n}}function Dp(i,t,e){const n=new WeakMap,s=new be;function o(r,a,c){const d=r.morphTargetInfluences,l=a.morphAttributes.position||a.morphAttributes.normal||a.morphAttributes.color,u=l!==void 0?l.length:0;let f=n.get(a);if(f===void 0||f.count!==u){let _=function(){C.dispose(),n.delete(a),a.removeEventListener("dispose",_)};var h=_;f!==void 0&&f.texture.dispose();const g=a.morphAttributes.position!==void 0,v=a.morphAttributes.normal!==void 0,m=a.morphAttributes.color!==void 0,p=a.morphAttributes.position||[],S=a.morphAttributes.normal||[],M=a.morphAttributes.color||[];let x=0;g===!0&&(x=1),v===!0&&(x=2),m===!0&&(x=3);let T=a.attributes.position.count*x,w=1;T>t.maxTextureSize&&(w=Math.ceil(T/t.maxTextureSize),T=t.maxTextureSize);const E=new Float32Array(T*w*4*u),C=new jl(E,T,w,u);C.type=Zn,C.needsUpdate=!0;const b=x*4;for(let y=0;y<u;y++){const I=p[y],L=S[y],H=M[y],q=T*w*4*y;for(let z=0;z<I.count;z++){const W=z*b;g===!0&&(s.fromBufferAttribute(I,z),E[q+W+0]=s.x,E[q+W+1]=s.y,E[q+W+2]=s.z,E[q+W+3]=0),v===!0&&(s.fromBufferAttribute(L,z),E[q+W+4]=s.x,E[q+W+5]=s.y,E[q+W+6]=s.z,E[q+W+7]=0),m===!0&&(s.fromBufferAttribute(H,z),E[q+W+8]=s.x,E[q+W+9]=s.y,E[q+W+10]=s.z,E[q+W+11]=H.itemSize===4?s.w:1)}}f={count:u,texture:C,size:new Lt(T,w)},n.set(a,f),a.addEventListener("dispose",_)}if(r.isInstancedMesh===!0&&r.morphTexture!==null)c.getUniforms().setValue(i,"morphTexture",r.morphTexture,e);else{let g=0;for(let m=0;m<d.length;m++)g+=d[m];const v=a.morphTargetsRelative?1:1-g;c.getUniforms().setValue(i,"morphTargetBaseInfluence",v),c.getUniforms().setValue(i,"morphTargetInfluences",d)}c.getUniforms().setValue(i,"morphTargetsTexture",f.texture,e),c.getUniforms().setValue(i,"morphTargetsTextureSize",f.size)}return{update:o}}function Ip(i,t,e,n){let s=new WeakMap;function o(c){const d=n.render.frame,l=c.geometry,u=t.get(c,l);if(s.get(u)!==d&&(t.update(u),s.set(u,d)),c.isInstancedMesh&&(c.hasEventListener("dispose",a)===!1&&c.addEventListener("dispose",a),s.get(c)!==d&&(e.update(c.instanceMatrix,i.ARRAY_BUFFER),c.instanceColor!==null&&e.update(c.instanceColor,i.ARRAY_BUFFER),s.set(c,d))),c.isSkinnedMesh){const f=c.skeleton;s.get(f)!==d&&(f.update(),s.set(f,d))}return u}function r(){s=new WeakMap}function a(c){const d=c.target;d.removeEventListener("dispose",a),e.remove(d.instanceMatrix),d.instanceColor!==null&&e.remove(d.instanceColor)}return{update:o,dispose:r}}const hu=new ln,il=new lu(1,1),pu=new jl,mu=new zd,gu=new ru,sl=[],ol=[],rl=new Float32Array(16),al=new Float32Array(9),cl=new Float32Array(4);function Ps(i,t,e){const n=i[0];if(n<=0||n>0)return i;const s=t*e;let o=sl[s];if(o===void 0&&(o=new Float32Array(s),sl[s]=o),t!==0){n.toArray(o,0);for(let r=1,a=0;r!==t;++r)a+=e,i[r].toArray(o,a)}return o}function Xe(i,t){if(i.length!==t.length)return!1;for(let e=0,n=i.length;e<n;e++)if(i[e]!==t[e])return!1;return!0}function qe(i,t){for(let e=0,n=t.length;e<n;e++)i[e]=t[e]}function cr(i,t){let e=ol[t];e===void 0&&(e=new Int32Array(t),ol[t]=e);for(let n=0;n!==t;++n)e[n]=i.allocateTextureUnit();return e}function Np(i,t){const e=this.cache;e[0]!==t&&(i.uniform1f(this.addr,t),e[0]=t)}function Up(i,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2f(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Xe(e,t))return;i.uniform2fv(this.addr,t),qe(e,t)}}function Fp(i,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3f(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else if(t.r!==void 0)(e[0]!==t.r||e[1]!==t.g||e[2]!==t.b)&&(i.uniform3f(this.addr,t.r,t.g,t.b),e[0]=t.r,e[1]=t.g,e[2]=t.b);else{if(Xe(e,t))return;i.uniform3fv(this.addr,t),qe(e,t)}}function Bp(i,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4f(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Xe(e,t))return;i.uniform4fv(this.addr,t),qe(e,t)}}function Op(i,t){const e=this.cache,n=t.elements;if(n===void 0){if(Xe(e,t))return;i.uniformMatrix2fv(this.addr,!1,t),qe(e,t)}else{if(Xe(e,n))return;cl.set(n),i.uniformMatrix2fv(this.addr,!1,cl),qe(e,n)}}function kp(i,t){const e=this.cache,n=t.elements;if(n===void 0){if(Xe(e,t))return;i.uniformMatrix3fv(this.addr,!1,t),qe(e,t)}else{if(Xe(e,n))return;al.set(n),i.uniformMatrix3fv(this.addr,!1,al),qe(e,n)}}function zp(i,t){const e=this.cache,n=t.elements;if(n===void 0){if(Xe(e,t))return;i.uniformMatrix4fv(this.addr,!1,t),qe(e,t)}else{if(Xe(e,n))return;rl.set(n),i.uniformMatrix4fv(this.addr,!1,rl),qe(e,n)}}function Hp(i,t){const e=this.cache;e[0]!==t&&(i.uniform1i(this.addr,t),e[0]=t)}function Gp(i,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2i(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Xe(e,t))return;i.uniform2iv(this.addr,t),qe(e,t)}}function Wp(i,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3i(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(Xe(e,t))return;i.uniform3iv(this.addr,t),qe(e,t)}}function Vp(i,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4i(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Xe(e,t))return;i.uniform4iv(this.addr,t),qe(e,t)}}function Xp(i,t){const e=this.cache;e[0]!==t&&(i.uniform1ui(this.addr,t),e[0]=t)}function qp(i,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2ui(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Xe(e,t))return;i.uniform2uiv(this.addr,t),qe(e,t)}}function Yp(i,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3ui(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(Xe(e,t))return;i.uniform3uiv(this.addr,t),qe(e,t)}}function $p(i,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4ui(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Xe(e,t))return;i.uniform4uiv(this.addr,t),qe(e,t)}}function Zp(i,t,e){const n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let o;this.type===i.SAMPLER_2D_SHADOW?(il.compareFunction=Kl,o=il):o=hu,e.setTexture2D(t||o,s)}function Kp(i,t,e){const n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTexture3D(t||mu,s)}function Jp(i,t,e){const n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTextureCube(t||gu,s)}function jp(i,t,e){const n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTexture2DArray(t||pu,s)}function Qp(i){switch(i){case 5126:return Np;case 35664:return Up;case 35665:return Fp;case 35666:return Bp;case 35674:return Op;case 35675:return kp;case 35676:return zp;case 5124:case 35670:return Hp;case 35667:case 35671:return Gp;case 35668:case 35672:return Wp;case 35669:case 35673:return Vp;case 5125:return Xp;case 36294:return qp;case 36295:return Yp;case 36296:return $p;case 35678:case 36198:case 36298:case 36306:case 35682:return Zp;case 35679:case 36299:case 36307:return Kp;case 35680:case 36300:case 36308:case 36293:return Jp;case 36289:case 36303:case 36311:case 36292:return jp}}function tm(i,t){i.uniform1fv(this.addr,t)}function em(i,t){const e=Ps(t,this.size,2);i.uniform2fv(this.addr,e)}function nm(i,t){const e=Ps(t,this.size,3);i.uniform3fv(this.addr,e)}function im(i,t){const e=Ps(t,this.size,4);i.uniform4fv(this.addr,e)}function sm(i,t){const e=Ps(t,this.size,4);i.uniformMatrix2fv(this.addr,!1,e)}function om(i,t){const e=Ps(t,this.size,9);i.uniformMatrix3fv(this.addr,!1,e)}function rm(i,t){const e=Ps(t,this.size,16);i.uniformMatrix4fv(this.addr,!1,e)}function am(i,t){i.uniform1iv(this.addr,t)}function cm(i,t){i.uniform2iv(this.addr,t)}function lm(i,t){i.uniform3iv(this.addr,t)}function um(i,t){i.uniform4iv(this.addr,t)}function dm(i,t){i.uniform1uiv(this.addr,t)}function fm(i,t){i.uniform2uiv(this.addr,t)}function hm(i,t){i.uniform3uiv(this.addr,t)}function pm(i,t){i.uniform4uiv(this.addr,t)}function mm(i,t,e){const n=this.cache,s=t.length,o=cr(e,s);Xe(n,o)||(i.uniform1iv(this.addr,o),qe(n,o));for(let r=0;r!==s;++r)e.setTexture2D(t[r]||hu,o[r])}function gm(i,t,e){const n=this.cache,s=t.length,o=cr(e,s);Xe(n,o)||(i.uniform1iv(this.addr,o),qe(n,o));for(let r=0;r!==s;++r)e.setTexture3D(t[r]||mu,o[r])}function vm(i,t,e){const n=this.cache,s=t.length,o=cr(e,s);Xe(n,o)||(i.uniform1iv(this.addr,o),qe(n,o));for(let r=0;r!==s;++r)e.setTextureCube(t[r]||gu,o[r])}function xm(i,t,e){const n=this.cache,s=t.length,o=cr(e,s);Xe(n,o)||(i.uniform1iv(this.addr,o),qe(n,o));for(let r=0;r!==s;++r)e.setTexture2DArray(t[r]||pu,o[r])}function _m(i){switch(i){case 5126:return tm;case 35664:return em;case 35665:return nm;case 35666:return im;case 35674:return sm;case 35675:return om;case 35676:return rm;case 5124:case 35670:return am;case 35667:case 35671:return cm;case 35668:case 35672:return lm;case 35669:case 35673:return um;case 5125:return dm;case 36294:return fm;case 36295:return hm;case 36296:return pm;case 35678:case 36198:case 36298:case 36306:case 35682:return mm;case 35679:case 36299:case 36307:return gm;case 35680:case 36300:case 36308:case 36293:return vm;case 36289:case 36303:case 36311:case 36292:return xm}}class Mm{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.setValue=Qp(e.type)}}class Sm{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.size=e.size,this.setValue=_m(e.type)}}class ym{constructor(t){this.id=t,this.seq=[],this.map={}}setValue(t,e,n){const s=this.seq;for(let o=0,r=s.length;o!==r;++o){const a=s[o];a.setValue(t,e[a.id],n)}}}const Yr=/(\w+)(\])?(\[|\.)?/g;function ll(i,t){i.seq.push(t),i.map[t.id]=t}function wm(i,t,e){const n=i.name,s=n.length;for(Yr.lastIndex=0;;){const o=Yr.exec(n),r=Yr.lastIndex;let a=o[1];const c=o[2]==="]",d=o[3];if(c&&(a=a|0),d===void 0||d==="["&&r+2===s){ll(e,d===void 0?new Mm(a,i,t):new Sm(a,i,t));break}else{let u=e.map[a];u===void 0&&(u=new ym(a),ll(e,u)),e=u}}}class Wo{constructor(t,e){this.seq=[],this.map={};const n=t.getProgramParameter(e,t.ACTIVE_UNIFORMS);for(let s=0;s<n;++s){const o=t.getActiveUniform(e,s),r=t.getUniformLocation(e,o.name);wm(o,r,this)}}setValue(t,e,n,s){const o=this.map[e];o!==void 0&&o.setValue(t,n,s)}setOptional(t,e,n){const s=e[n];s!==void 0&&this.setValue(t,n,s)}static upload(t,e,n,s){for(let o=0,r=e.length;o!==r;++o){const a=e[o],c=n[a.id];c.needsUpdate!==!1&&a.setValue(t,c.value,s)}}static seqWithValue(t,e){const n=[];for(let s=0,o=t.length;s!==o;++s){const r=t[s];r.id in e&&n.push(r)}return n}}function ul(i,t,e){const n=i.createShader(t);return i.shaderSource(n,e),i.compileShader(n),n}const bm=37297;let Em=0;function Tm(i,t){const e=i.split(`
`),n=[],s=Math.max(t-6,0),o=Math.min(t+6,e.length);for(let r=s;r<o;r++){const a=r+1;n.push(`${a===t?">":" "} ${a}: ${e[r]}`)}return n.join(`
`)}const dl=new de;function Am(i){_e._getMatrix(dl,_e.workingColorSpace,i);const t=`mat3( ${dl.elements.map(e=>e.toFixed(4))} )`;switch(_e.getTransfer(i)){case Yo:return[t,"LinearTransferOETF"];case Te:return[t,"sRGBTransferOETF"];default:return console.warn("THREE.WebGLProgram: Unsupported color space: ",i),[t,"LinearTransferOETF"]}}function fl(i,t,e){const n=i.getShaderParameter(t,i.COMPILE_STATUS),s=i.getShaderInfoLog(t).trim();if(n&&s==="")return"";const o=/ERROR: 0:(\d+)/.exec(s);if(o){const r=parseInt(o[1]);return e.toUpperCase()+`

`+s+`

`+Tm(i.getShaderSource(t),r)}else return s}function Rm(i,t){const e=Am(t);return[`vec4 ${i}( vec4 value ) {`,`	return ${e[1]}( vec4( value.rgb * ${e[0]}, value.a ) );`,"}"].join(`
`)}function Cm(i,t){let e;switch(t){case Qu:e="Linear";break;case td:e="Reinhard";break;case ed:e="Cineon";break;case nd:e="ACESFilmic";break;case kl:e="AgX";break;case sd:e="Neutral";break;case id:e="Custom";break;default:console.warn("THREE.WebGLProgram: Unsupported toneMapping:",t),e="Linear"}return"vec3 "+i+"( vec3 color ) { return "+e+"ToneMapping( color ); }"}const Po=new R;function Pm(){_e.getLuminanceCoefficients(Po);const i=Po.x.toFixed(4),t=Po.y.toFixed(4),e=Po.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${i}, ${t}, ${e} );`,"	return dot( weights, rgb );","}"].join(`
`)}function Lm(i){return[i.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",i.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(qs).join(`
`)}function Dm(i){const t=[];for(const e in i){const n=i[e];n!==!1&&t.push("#define "+e+" "+n)}return t.join(`
`)}function Im(i,t){const e={},n=i.getProgramParameter(t,i.ACTIVE_ATTRIBUTES);for(let s=0;s<n;s++){const o=i.getActiveAttrib(t,s),r=o.name;let a=1;o.type===i.FLOAT_MAT2&&(a=2),o.type===i.FLOAT_MAT3&&(a=3),o.type===i.FLOAT_MAT4&&(a=4),e[r]={type:o.type,location:i.getAttribLocation(t,r),locationSize:a}}return e}function qs(i){return i!==""}function hl(i,t){const e=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return i.replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,e).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows)}function pl(i,t){return i.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}const Nm=/^[ \t]*#include +<([\w\d./]+)>/gm;function za(i){return i.replace(Nm,Fm)}const Um=new Map;function Fm(i,t){let e=he[t];if(e===void 0){const n=Um.get(t);if(n!==void 0)e=he[n],console.warn('THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',t,n);else throw new Error("Can not resolve #include <"+t+">")}return za(e)}const Bm=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function ml(i){return i.replace(Bm,Om)}function Om(i,t,e,n){let s="";for(let o=parseInt(t);o<parseInt(e);o++)s+=n.replace(/\[\s*i\s*\]/g,"[ "+o+" ]").replace(/UNROLLED_LOOP_INDEX/g,o);return s}function gl(i){let t=`precision ${i.precision} float;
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
#define LOW_PRECISION`),t}function km(i){let t="SHADOWMAP_TYPE_BASIC";return i.shadowMapType===Ol?t="SHADOWMAP_TYPE_PCF":i.shadowMapType===Va?t="SHADOWMAP_TYPE_PCF_SOFT":i.shadowMapType===ai&&(t="SHADOWMAP_TYPE_VSM"),t}function zm(i){let t="ENVMAP_TYPE_CUBE";if(i.envMap)switch(i.envMapMode){case Ms:case Ss:t="ENVMAP_TYPE_CUBE";break;case sr:t="ENVMAP_TYPE_CUBE_UV";break}return t}function Hm(i){let t="ENVMAP_MODE_REFLECTION";if(i.envMap)switch(i.envMapMode){case Ss:t="ENVMAP_MODE_REFRACTION";break}return t}function Gm(i){let t="ENVMAP_BLENDING_NONE";if(i.envMap)switch(i.combine){case Xa:t="ENVMAP_BLENDING_MULTIPLY";break;case Ju:t="ENVMAP_BLENDING_MIX";break;case ju:t="ENVMAP_BLENDING_ADD";break}return t}function Wm(i){const t=i.envMapCubeUVHeight;if(t===null)return null;const e=Math.log2(t)-2,n=1/t;return{texelWidth:1/(3*Math.max(Math.pow(2,e),112)),texelHeight:n,maxMip:e}}function Vm(i,t,e,n){const s=i.getContext(),o=e.defines;let r=e.vertexShader,a=e.fragmentShader;const c=km(e),d=zm(e),l=Hm(e),u=Gm(e),f=Wm(e),h=Lm(e),g=Dm(o),v=s.createProgram();let m,p,S=e.glslVersion?"#version "+e.glslVersion+`
`:"";e.isRawShaderMaterial?(m=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,g].filter(qs).join(`
`),m.length>0&&(m+=`
`),p=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,g].filter(qs).join(`
`),p.length>0&&(p+=`
`)):(m=[gl(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,g,e.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",e.batching?"#define USE_BATCHING":"",e.batchingColor?"#define USE_BATCHING_COLOR":"",e.instancing?"#define USE_INSTANCING":"",e.instancingColor?"#define USE_INSTANCING_COLOR":"",e.instancingMorph?"#define USE_INSTANCING_MORPH":"",e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.map?"#define USE_MAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+l:"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.displacementMap?"#define USE_DISPLACEMENTMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.mapUv?"#define MAP_UV "+e.mapUv:"",e.alphaMapUv?"#define ALPHAMAP_UV "+e.alphaMapUv:"",e.lightMapUv?"#define LIGHTMAP_UV "+e.lightMapUv:"",e.aoMapUv?"#define AOMAP_UV "+e.aoMapUv:"",e.emissiveMapUv?"#define EMISSIVEMAP_UV "+e.emissiveMapUv:"",e.bumpMapUv?"#define BUMPMAP_UV "+e.bumpMapUv:"",e.normalMapUv?"#define NORMALMAP_UV "+e.normalMapUv:"",e.displacementMapUv?"#define DISPLACEMENTMAP_UV "+e.displacementMapUv:"",e.metalnessMapUv?"#define METALNESSMAP_UV "+e.metalnessMapUv:"",e.roughnessMapUv?"#define ROUGHNESSMAP_UV "+e.roughnessMapUv:"",e.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+e.anisotropyMapUv:"",e.clearcoatMapUv?"#define CLEARCOATMAP_UV "+e.clearcoatMapUv:"",e.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+e.clearcoatNormalMapUv:"",e.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+e.clearcoatRoughnessMapUv:"",e.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+e.iridescenceMapUv:"",e.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+e.iridescenceThicknessMapUv:"",e.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+e.sheenColorMapUv:"",e.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+e.sheenRoughnessMapUv:"",e.specularMapUv?"#define SPECULARMAP_UV "+e.specularMapUv:"",e.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+e.specularColorMapUv:"",e.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+e.specularIntensityMapUv:"",e.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+e.transmissionMapUv:"",e.thicknessMapUv?"#define THICKNESSMAP_UV "+e.thicknessMapUv:"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.flatShading?"#define FLAT_SHADED":"",e.skinning?"#define USE_SKINNING":"",e.morphTargets?"#define USE_MORPHTARGETS":"",e.morphNormals&&e.flatShading===!1?"#define USE_MORPHNORMALS":"",e.morphColors?"#define USE_MORPHCOLORS":"",e.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+e.morphTextureStride:"",e.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+e.morphTargetsCount:"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+c:"",e.sizeAttenuation?"#define USE_SIZEATTENUATION":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",e.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(qs).join(`
`),p=[gl(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,g,e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",e.map?"#define USE_MAP":"",e.matcap?"#define USE_MATCAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+d:"",e.envMap?"#define "+l:"",e.envMap?"#define "+u:"",f?"#define CUBEUV_TEXEL_WIDTH "+f.texelWidth:"",f?"#define CUBEUV_TEXEL_HEIGHT "+f.texelHeight:"",f?"#define CUBEUV_MAX_MIP "+f.maxMip+".0":"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoat?"#define USE_CLEARCOAT":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.dispersion?"#define USE_DISPERSION":"",e.iridescence?"#define USE_IRIDESCENCE":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaTest?"#define USE_ALPHATEST":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.sheen?"#define USE_SHEEN":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors||e.instancingColor||e.batchingColor?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.gradientMap?"#define USE_GRADIENTMAP":"",e.flatShading?"#define FLAT_SHADED":"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+c:"",e.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",e.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",e.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",e.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",e.toneMapping!==An?"#define TONE_MAPPING":"",e.toneMapping!==An?he.tonemapping_pars_fragment:"",e.toneMapping!==An?Cm("toneMapping",e.toneMapping):"",e.dithering?"#define DITHERING":"",e.opaque?"#define OPAQUE":"",he.colorspace_pars_fragment,Rm("linearToOutputTexel",e.outputColorSpace),Pm(),e.useDepthPacking?"#define DEPTH_PACKING "+e.depthPacking:"",`
`].filter(qs).join(`
`)),r=za(r),r=hl(r,e),r=pl(r,e),a=za(a),a=hl(a,e),a=pl(a,e),r=ml(r),a=ml(a),e.isRawShaderMaterial!==!0&&(S=`#version 300 es
`,m=[h,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+m,p=["#define varying in",e.glslVersion===gc?"":"layout(location = 0) out highp vec4 pc_fragColor;",e.glslVersion===gc?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+p);const M=S+m+r,x=S+p+a,T=ul(s,s.VERTEX_SHADER,M),w=ul(s,s.FRAGMENT_SHADER,x);s.attachShader(v,T),s.attachShader(v,w),e.index0AttributeName!==void 0?s.bindAttribLocation(v,0,e.index0AttributeName):e.morphTargets===!0&&s.bindAttribLocation(v,0,"position"),s.linkProgram(v);function E(y){if(i.debug.checkShaderErrors){const I=s.getProgramInfoLog(v).trim(),L=s.getShaderInfoLog(T).trim(),H=s.getShaderInfoLog(w).trim();let q=!0,z=!0;if(s.getProgramParameter(v,s.LINK_STATUS)===!1)if(q=!1,typeof i.debug.onShaderError=="function")i.debug.onShaderError(s,v,T,w);else{const W=fl(s,T,"vertex"),N=fl(s,w,"fragment");console.error("THREE.WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(v,s.VALIDATE_STATUS)+`

Material Name: `+y.name+`
Material Type: `+y.type+`

Program Info Log: `+I+`
`+W+`
`+N)}else I!==""?console.warn("THREE.WebGLProgram: Program Info Log:",I):(L===""||H==="")&&(z=!1);z&&(y.diagnostics={runnable:q,programLog:I,vertexShader:{log:L,prefix:m},fragmentShader:{log:H,prefix:p}})}s.deleteShader(T),s.deleteShader(w),C=new Wo(s,v),b=Im(s,v)}let C;this.getUniforms=function(){return C===void 0&&E(this),C};let b;this.getAttributes=function(){return b===void 0&&E(this),b};let _=e.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return _===!1&&(_=s.getProgramParameter(v,bm)),_},this.destroy=function(){n.releaseStatesOfProgram(this),s.deleteProgram(v),this.program=void 0},this.type=e.shaderType,this.name=e.shaderName,this.id=Em++,this.cacheKey=t,this.usedTimes=1,this.program=v,this.vertexShader=T,this.fragmentShader=w,this}let Xm=0;class qm{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(t){const e=t.vertexShader,n=t.fragmentShader,s=this._getShaderStage(e),o=this._getShaderStage(n),r=this._getShaderCacheForMaterial(t);return r.has(s)===!1&&(r.add(s),s.usedTimes++),r.has(o)===!1&&(r.add(o),o.usedTimes++),this}remove(t){const e=this.materialCache.get(t);for(const n of e)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(t),this}getVertexShaderID(t){return this._getShaderStage(t.vertexShader).id}getFragmentShaderID(t){return this._getShaderStage(t.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(t){const e=this.materialCache;let n=e.get(t);return n===void 0&&(n=new Set,e.set(t,n)),n}_getShaderStage(t){const e=this.shaderCache;let n=e.get(t);return n===void 0&&(n=new Ym(t),e.set(t,n)),n}}class Ym{constructor(t){this.id=Xm++,this.code=t,this.usedTimes=0}}function $m(i,t,e,n,s,o,r){const a=new tu,c=new qm,d=new Set,l=[],u=s.logarithmicDepthBuffer,f=s.vertexTextures;let h=s.precision;const g={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function v(b){return d.add(b),b===0?"uv":`uv${b}`}function m(b,_,y,I,L){const H=I.fog,q=L.geometry,z=b.isMeshStandardMaterial?I.environment:null,W=(b.isMeshStandardMaterial?e:t).get(b.envMap||z),N=W&&W.mapping===sr?W.image.height:null,V=g[b.type];b.precision!==null&&(h=s.getMaxPrecision(b.precision),h!==b.precision&&console.warn("THREE.WebGLProgram.getParameters:",b.precision,"not supported, using",h,"instead."));const X=q.morphAttributes.position||q.morphAttributes.normal||q.morphAttributes.color,Q=X!==void 0?X.length:0;let J=0;q.morphAttributes.position!==void 0&&(J=1),q.morphAttributes.normal!==void 0&&(J=2),q.morphAttributes.color!==void 0&&(J=3);let nt,A,F,O;if(V){const Xt=$n[V];nt=Xt.vertexShader,A=Xt.fragmentShader}else nt=b.vertexShader,A=b.fragmentShader,c.update(b),F=c.getVertexShaderID(b),O=c.getFragmentShaderID(b);const G=i.getRenderTarget(),Y=i.state.buffers.depth.getReversed(),Z=L.isInstancedMesh===!0,$=L.isBatchedMesh===!0,yt=!!b.map,wt=!!b.matcap,gt=!!W,B=!!b.aoMap,vt=!!b.lightMap,lt=!!b.bumpMap,Et=!!b.normalMap,bt=!!b.displacementMap,Nt=!!b.emissiveMap,St=!!b.metalnessMap,D=!!b.roughnessMap,P=b.anisotropy>0,j=b.clearcoat>0,at=b.dispersion>0,dt=b.iridescence>0,ot=b.sheen>0,Dt=b.transmission>0,Tt=P&&!!b.anisotropyMap,Ct=j&&!!b.clearcoatMap,kt=j&&!!b.clearcoatNormalMap,_t=j&&!!b.clearcoatRoughnessMap,Bt=dt&&!!b.iridescenceMap,ct=dt&&!!b.iridescenceThicknessMap,xt=ot&&!!b.sheenColorMap,pt=ot&&!!b.sheenRoughnessMap,Pt=!!b.specularMap,At=!!b.specularColorMap,Mt=!!b.specularIntensityMap,k=Dt&&!!b.transmissionMap,tt=Dt&&!!b.thicknessMap,K=!!b.gradientMap,rt=!!b.alphaMap,ft=b.alphaTest>0,mt=!!b.alphaHash,It=!!b.extensions;let Gt=An;b.toneMapped&&(G===null||G.isXRRenderTarget===!0)&&(Gt=i.toneMapping);const ne={shaderID:V,shaderType:b.type,shaderName:b.name,vertexShader:nt,fragmentShader:A,defines:b.defines,customVertexShaderID:F,customFragmentShaderID:O,isRawShaderMaterial:b.isRawShaderMaterial===!0,glslVersion:b.glslVersion,precision:h,batching:$,batchingColor:$&&L._colorsTexture!==null,instancing:Z,instancingColor:Z&&L.instanceColor!==null,instancingMorph:Z&&L.morphTexture!==null,supportsVertexTextures:f,outputColorSpace:G===null?i.outputColorSpace:G.isXRRenderTarget===!0?G.texture.colorSpace:Un,alphaToCoverage:!!b.alphaToCoverage,map:yt,matcap:wt,envMap:gt,envMapMode:gt&&W.mapping,envMapCubeUVHeight:N,aoMap:B,lightMap:vt,bumpMap:lt,normalMap:Et,displacementMap:f&&bt,emissiveMap:Nt,normalMapObjectSpace:Et&&b.normalMapType===ad,normalMapTangentSpace:Et&&b.normalMapType===tc,metalnessMap:St,roughnessMap:D,anisotropy:P,anisotropyMap:Tt,clearcoat:j,clearcoatMap:Ct,clearcoatNormalMap:kt,clearcoatRoughnessMap:_t,dispersion:at,iridescence:dt,iridescenceMap:Bt,iridescenceThicknessMap:ct,sheen:ot,sheenColorMap:xt,sheenRoughnessMap:pt,specularMap:Pt,specularColorMap:At,specularIntensityMap:Mt,transmission:Dt,transmissionMap:k,thicknessMap:tt,gradientMap:K,opaque:b.transparent===!1&&b.blending===ms&&b.alphaToCoverage===!1,alphaMap:rt,alphaTest:ft,alphaHash:mt,combine:b.combine,mapUv:yt&&v(b.map.channel),aoMapUv:B&&v(b.aoMap.channel),lightMapUv:vt&&v(b.lightMap.channel),bumpMapUv:lt&&v(b.bumpMap.channel),normalMapUv:Et&&v(b.normalMap.channel),displacementMapUv:bt&&v(b.displacementMap.channel),emissiveMapUv:Nt&&v(b.emissiveMap.channel),metalnessMapUv:St&&v(b.metalnessMap.channel),roughnessMapUv:D&&v(b.roughnessMap.channel),anisotropyMapUv:Tt&&v(b.anisotropyMap.channel),clearcoatMapUv:Ct&&v(b.clearcoatMap.channel),clearcoatNormalMapUv:kt&&v(b.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:_t&&v(b.clearcoatRoughnessMap.channel),iridescenceMapUv:Bt&&v(b.iridescenceMap.channel),iridescenceThicknessMapUv:ct&&v(b.iridescenceThicknessMap.channel),sheenColorMapUv:xt&&v(b.sheenColorMap.channel),sheenRoughnessMapUv:pt&&v(b.sheenRoughnessMap.channel),specularMapUv:Pt&&v(b.specularMap.channel),specularColorMapUv:At&&v(b.specularColorMap.channel),specularIntensityMapUv:Mt&&v(b.specularIntensityMap.channel),transmissionMapUv:k&&v(b.transmissionMap.channel),thicknessMapUv:tt&&v(b.thicknessMap.channel),alphaMapUv:rt&&v(b.alphaMap.channel),vertexTangents:!!q.attributes.tangent&&(Et||P),vertexColors:b.vertexColors,vertexAlphas:b.vertexColors===!0&&!!q.attributes.color&&q.attributes.color.itemSize===4,pointsUvs:L.isPoints===!0&&!!q.attributes.uv&&(yt||rt),fog:!!H,useFog:b.fog===!0,fogExp2:!!H&&H.isFogExp2,flatShading:b.flatShading===!0,sizeAttenuation:b.sizeAttenuation===!0,logarithmicDepthBuffer:u,reverseDepthBuffer:Y,skinning:L.isSkinnedMesh===!0,morphTargets:q.morphAttributes.position!==void 0,morphNormals:q.morphAttributes.normal!==void 0,morphColors:q.morphAttributes.color!==void 0,morphTargetsCount:Q,morphTextureStride:J,numDirLights:_.directional.length,numPointLights:_.point.length,numSpotLights:_.spot.length,numSpotLightMaps:_.spotLightMap.length,numRectAreaLights:_.rectArea.length,numHemiLights:_.hemi.length,numDirLightShadows:_.directionalShadowMap.length,numPointLightShadows:_.pointShadowMap.length,numSpotLightShadows:_.spotShadowMap.length,numSpotLightShadowsWithMaps:_.numSpotLightShadowsWithMaps,numLightProbes:_.numLightProbes,numClippingPlanes:r.numPlanes,numClipIntersection:r.numIntersection,dithering:b.dithering,shadowMapEnabled:i.shadowMap.enabled&&y.length>0,shadowMapType:i.shadowMap.type,toneMapping:Gt,decodeVideoTexture:yt&&b.map.isVideoTexture===!0&&_e.getTransfer(b.map.colorSpace)===Te,decodeVideoTextureEmissive:Nt&&b.emissiveMap.isVideoTexture===!0&&_e.getTransfer(b.emissiveMap.colorSpace)===Te,premultipliedAlpha:b.premultipliedAlpha,doubleSided:b.side===on,flipSided:b.side===cn,useDepthPacking:b.depthPacking>=0,depthPacking:b.depthPacking||0,index0AttributeName:b.index0AttributeName,extensionClipCullDistance:It&&b.extensions.clipCullDistance===!0&&n.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(It&&b.extensions.multiDraw===!0||$)&&n.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:n.has("KHR_parallel_shader_compile"),customProgramCacheKey:b.customProgramCacheKey()};return ne.vertexUv1s=d.has(1),ne.vertexUv2s=d.has(2),ne.vertexUv3s=d.has(3),d.clear(),ne}function p(b){const _=[];if(b.shaderID?_.push(b.shaderID):(_.push(b.customVertexShaderID),_.push(b.customFragmentShaderID)),b.defines!==void 0)for(const y in b.defines)_.push(y),_.push(b.defines[y]);return b.isRawShaderMaterial===!1&&(S(_,b),M(_,b),_.push(i.outputColorSpace)),_.push(b.customProgramCacheKey),_.join()}function S(b,_){b.push(_.precision),b.push(_.outputColorSpace),b.push(_.envMapMode),b.push(_.envMapCubeUVHeight),b.push(_.mapUv),b.push(_.alphaMapUv),b.push(_.lightMapUv),b.push(_.aoMapUv),b.push(_.bumpMapUv),b.push(_.normalMapUv),b.push(_.displacementMapUv),b.push(_.emissiveMapUv),b.push(_.metalnessMapUv),b.push(_.roughnessMapUv),b.push(_.anisotropyMapUv),b.push(_.clearcoatMapUv),b.push(_.clearcoatNormalMapUv),b.push(_.clearcoatRoughnessMapUv),b.push(_.iridescenceMapUv),b.push(_.iridescenceThicknessMapUv),b.push(_.sheenColorMapUv),b.push(_.sheenRoughnessMapUv),b.push(_.specularMapUv),b.push(_.specularColorMapUv),b.push(_.specularIntensityMapUv),b.push(_.transmissionMapUv),b.push(_.thicknessMapUv),b.push(_.combine),b.push(_.fogExp2),b.push(_.sizeAttenuation),b.push(_.morphTargetsCount),b.push(_.morphAttributeCount),b.push(_.numDirLights),b.push(_.numPointLights),b.push(_.numSpotLights),b.push(_.numSpotLightMaps),b.push(_.numHemiLights),b.push(_.numRectAreaLights),b.push(_.numDirLightShadows),b.push(_.numPointLightShadows),b.push(_.numSpotLightShadows),b.push(_.numSpotLightShadowsWithMaps),b.push(_.numLightProbes),b.push(_.shadowMapType),b.push(_.toneMapping),b.push(_.numClippingPlanes),b.push(_.numClipIntersection),b.push(_.depthPacking)}function M(b,_){a.disableAll(),_.supportsVertexTextures&&a.enable(0),_.instancing&&a.enable(1),_.instancingColor&&a.enable(2),_.instancingMorph&&a.enable(3),_.matcap&&a.enable(4),_.envMap&&a.enable(5),_.normalMapObjectSpace&&a.enable(6),_.normalMapTangentSpace&&a.enable(7),_.clearcoat&&a.enable(8),_.iridescence&&a.enable(9),_.alphaTest&&a.enable(10),_.vertexColors&&a.enable(11),_.vertexAlphas&&a.enable(12),_.vertexUv1s&&a.enable(13),_.vertexUv2s&&a.enable(14),_.vertexUv3s&&a.enable(15),_.vertexTangents&&a.enable(16),_.anisotropy&&a.enable(17),_.alphaHash&&a.enable(18),_.batching&&a.enable(19),_.dispersion&&a.enable(20),_.batchingColor&&a.enable(21),b.push(a.mask),a.disableAll(),_.fog&&a.enable(0),_.useFog&&a.enable(1),_.flatShading&&a.enable(2),_.logarithmicDepthBuffer&&a.enable(3),_.reverseDepthBuffer&&a.enable(4),_.skinning&&a.enable(5),_.morphTargets&&a.enable(6),_.morphNormals&&a.enable(7),_.morphColors&&a.enable(8),_.premultipliedAlpha&&a.enable(9),_.shadowMapEnabled&&a.enable(10),_.doubleSided&&a.enable(11),_.flipSided&&a.enable(12),_.useDepthPacking&&a.enable(13),_.dithering&&a.enable(14),_.transmission&&a.enable(15),_.sheen&&a.enable(16),_.opaque&&a.enable(17),_.pointsUvs&&a.enable(18),_.decodeVideoTexture&&a.enable(19),_.decodeVideoTextureEmissive&&a.enable(20),_.alphaToCoverage&&a.enable(21),b.push(a.mask)}function x(b){const _=g[b.type];let y;if(_){const I=$n[_];y=nf.clone(I.uniforms)}else y=b.uniforms;return y}function T(b,_){let y;for(let I=0,L=l.length;I<L;I++){const H=l[I];if(H.cacheKey===_){y=H,++y.usedTimes;break}}return y===void 0&&(y=new Vm(i,_,b,o),l.push(y)),y}function w(b){if(--b.usedTimes===0){const _=l.indexOf(b);l[_]=l[l.length-1],l.pop(),b.destroy()}}function E(b){c.remove(b)}function C(){c.dispose()}return{getParameters:m,getProgramCacheKey:p,getUniforms:x,acquireProgram:T,releaseProgram:w,releaseShaderCache:E,programs:l,dispose:C}}function Zm(){let i=new WeakMap;function t(r){return i.has(r)}function e(r){let a=i.get(r);return a===void 0&&(a={},i.set(r,a)),a}function n(r){i.delete(r)}function s(r,a,c){i.get(r)[a]=c}function o(){i=new WeakMap}return{has:t,get:e,remove:n,update:s,dispose:o}}function Km(i,t){return i.groupOrder!==t.groupOrder?i.groupOrder-t.groupOrder:i.renderOrder!==t.renderOrder?i.renderOrder-t.renderOrder:i.material.id!==t.material.id?i.material.id-t.material.id:i.z!==t.z?i.z-t.z:i.id-t.id}function vl(i,t){return i.groupOrder!==t.groupOrder?i.groupOrder-t.groupOrder:i.renderOrder!==t.renderOrder?i.renderOrder-t.renderOrder:i.z!==t.z?t.z-i.z:i.id-t.id}function xl(){const i=[];let t=0;const e=[],n=[],s=[];function o(){t=0,e.length=0,n.length=0,s.length=0}function r(u,f,h,g,v,m){let p=i[t];return p===void 0?(p={id:u.id,object:u,geometry:f,material:h,groupOrder:g,renderOrder:u.renderOrder,z:v,group:m},i[t]=p):(p.id=u.id,p.object=u,p.geometry=f,p.material=h,p.groupOrder=g,p.renderOrder=u.renderOrder,p.z=v,p.group=m),t++,p}function a(u,f,h,g,v,m){const p=r(u,f,h,g,v,m);h.transmission>0?n.push(p):h.transparent===!0?s.push(p):e.push(p)}function c(u,f,h,g,v,m){const p=r(u,f,h,g,v,m);h.transmission>0?n.unshift(p):h.transparent===!0?s.unshift(p):e.unshift(p)}function d(u,f){e.length>1&&e.sort(u||Km),n.length>1&&n.sort(f||vl),s.length>1&&s.sort(f||vl)}function l(){for(let u=t,f=i.length;u<f;u++){const h=i[u];if(h.id===null)break;h.id=null,h.object=null,h.geometry=null,h.material=null,h.group=null}}return{opaque:e,transmissive:n,transparent:s,init:o,push:a,unshift:c,finish:l,sort:d}}function Jm(){let i=new WeakMap;function t(n,s){const o=i.get(n);let r;return o===void 0?(r=new xl,i.set(n,[r])):s>=o.length?(r=new xl,o.push(r)):r=o[s],r}function e(){i=new WeakMap}return{get:t,dispose:e}}function jm(){const i={};return{get:function(t){if(i[t.id]!==void 0)return i[t.id];let e;switch(t.type){case"DirectionalLight":e={direction:new R,color:new Kt};break;case"SpotLight":e={position:new R,direction:new R,color:new Kt,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":e={position:new R,color:new Kt,distance:0,decay:0};break;case"HemisphereLight":e={direction:new R,skyColor:new Kt,groundColor:new Kt};break;case"RectAreaLight":e={color:new Kt,position:new R,halfWidth:new R,halfHeight:new R};break}return i[t.id]=e,e}}}function Qm(){const i={};return{get:function(t){if(i[t.id]!==void 0)return i[t.id];let e;switch(t.type){case"DirectionalLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Lt};break;case"SpotLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Lt};break;case"PointLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Lt,shadowCameraNear:1,shadowCameraFar:1e3};break}return i[t.id]=e,e}}}let tg=0;function eg(i,t){return(t.castShadow?2:0)-(i.castShadow?2:0)+(t.map?1:0)-(i.map?1:0)}function ng(i){const t=new jm,e=Qm(),n={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let d=0;d<9;d++)n.probe.push(new R);const s=new R,o=new Vt,r=new Vt;function a(d){let l=0,u=0,f=0;for(let b=0;b<9;b++)n.probe[b].set(0,0,0);let h=0,g=0,v=0,m=0,p=0,S=0,M=0,x=0,T=0,w=0,E=0;d.sort(eg);for(let b=0,_=d.length;b<_;b++){const y=d[b],I=y.color,L=y.intensity,H=y.distance,q=y.shadow&&y.shadow.map?y.shadow.map.texture:null;if(y.isAmbientLight)l+=I.r*L,u+=I.g*L,f+=I.b*L;else if(y.isLightProbe){for(let z=0;z<9;z++)n.probe[z].addScaledVector(y.sh.coefficients[z],L);E++}else if(y.isDirectionalLight){const z=t.get(y);if(z.color.copy(y.color).multiplyScalar(y.intensity),y.castShadow){const W=y.shadow,N=e.get(y);N.shadowIntensity=W.intensity,N.shadowBias=W.bias,N.shadowNormalBias=W.normalBias,N.shadowRadius=W.radius,N.shadowMapSize=W.mapSize,n.directionalShadow[h]=N,n.directionalShadowMap[h]=q,n.directionalShadowMatrix[h]=y.shadow.matrix,S++}n.directional[h]=z,h++}else if(y.isSpotLight){const z=t.get(y);z.position.setFromMatrixPosition(y.matrixWorld),z.color.copy(I).multiplyScalar(L),z.distance=H,z.coneCos=Math.cos(y.angle),z.penumbraCos=Math.cos(y.angle*(1-y.penumbra)),z.decay=y.decay,n.spot[v]=z;const W=y.shadow;if(y.map&&(n.spotLightMap[T]=y.map,T++,W.updateMatrices(y),y.castShadow&&w++),n.spotLightMatrix[v]=W.matrix,y.castShadow){const N=e.get(y);N.shadowIntensity=W.intensity,N.shadowBias=W.bias,N.shadowNormalBias=W.normalBias,N.shadowRadius=W.radius,N.shadowMapSize=W.mapSize,n.spotShadow[v]=N,n.spotShadowMap[v]=q,x++}v++}else if(y.isRectAreaLight){const z=t.get(y);z.color.copy(I).multiplyScalar(L),z.halfWidth.set(y.width*.5,0,0),z.halfHeight.set(0,y.height*.5,0),n.rectArea[m]=z,m++}else if(y.isPointLight){const z=t.get(y);if(z.color.copy(y.color).multiplyScalar(y.intensity),z.distance=y.distance,z.decay=y.decay,y.castShadow){const W=y.shadow,N=e.get(y);N.shadowIntensity=W.intensity,N.shadowBias=W.bias,N.shadowNormalBias=W.normalBias,N.shadowRadius=W.radius,N.shadowMapSize=W.mapSize,N.shadowCameraNear=W.camera.near,N.shadowCameraFar=W.camera.far,n.pointShadow[g]=N,n.pointShadowMap[g]=q,n.pointShadowMatrix[g]=y.shadow.matrix,M++}n.point[g]=z,g++}else if(y.isHemisphereLight){const z=t.get(y);z.skyColor.copy(y.color).multiplyScalar(L),z.groundColor.copy(y.groundColor).multiplyScalar(L),n.hemi[p]=z,p++}}m>0&&(i.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=zt.LTC_FLOAT_1,n.rectAreaLTC2=zt.LTC_FLOAT_2):(n.rectAreaLTC1=zt.LTC_HALF_1,n.rectAreaLTC2=zt.LTC_HALF_2)),n.ambient[0]=l,n.ambient[1]=u,n.ambient[2]=f;const C=n.hash;(C.directionalLength!==h||C.pointLength!==g||C.spotLength!==v||C.rectAreaLength!==m||C.hemiLength!==p||C.numDirectionalShadows!==S||C.numPointShadows!==M||C.numSpotShadows!==x||C.numSpotMaps!==T||C.numLightProbes!==E)&&(n.directional.length=h,n.spot.length=v,n.rectArea.length=m,n.point.length=g,n.hemi.length=p,n.directionalShadow.length=S,n.directionalShadowMap.length=S,n.pointShadow.length=M,n.pointShadowMap.length=M,n.spotShadow.length=x,n.spotShadowMap.length=x,n.directionalShadowMatrix.length=S,n.pointShadowMatrix.length=M,n.spotLightMatrix.length=x+T-w,n.spotLightMap.length=T,n.numSpotLightShadowsWithMaps=w,n.numLightProbes=E,C.directionalLength=h,C.pointLength=g,C.spotLength=v,C.rectAreaLength=m,C.hemiLength=p,C.numDirectionalShadows=S,C.numPointShadows=M,C.numSpotShadows=x,C.numSpotMaps=T,C.numLightProbes=E,n.version=tg++)}function c(d,l){let u=0,f=0,h=0,g=0,v=0;const m=l.matrixWorldInverse;for(let p=0,S=d.length;p<S;p++){const M=d[p];if(M.isDirectionalLight){const x=n.directional[u];x.direction.setFromMatrixPosition(M.matrixWorld),s.setFromMatrixPosition(M.target.matrixWorld),x.direction.sub(s),x.direction.transformDirection(m),u++}else if(M.isSpotLight){const x=n.spot[h];x.position.setFromMatrixPosition(M.matrixWorld),x.position.applyMatrix4(m),x.direction.setFromMatrixPosition(M.matrixWorld),s.setFromMatrixPosition(M.target.matrixWorld),x.direction.sub(s),x.direction.transformDirection(m),h++}else if(M.isRectAreaLight){const x=n.rectArea[g];x.position.setFromMatrixPosition(M.matrixWorld),x.position.applyMatrix4(m),r.identity(),o.copy(M.matrixWorld),o.premultiply(m),r.extractRotation(o),x.halfWidth.set(M.width*.5,0,0),x.halfHeight.set(0,M.height*.5,0),x.halfWidth.applyMatrix4(r),x.halfHeight.applyMatrix4(r),g++}else if(M.isPointLight){const x=n.point[f];x.position.setFromMatrixPosition(M.matrixWorld),x.position.applyMatrix4(m),f++}else if(M.isHemisphereLight){const x=n.hemi[v];x.direction.setFromMatrixPosition(M.matrixWorld),x.direction.transformDirection(m),v++}}}return{setup:a,setupView:c,state:n}}function _l(i){const t=new ng(i),e=[],n=[];function s(l){d.camera=l,e.length=0,n.length=0}function o(l){e.push(l)}function r(l){n.push(l)}function a(){t.setup(e)}function c(l){t.setupView(e,l)}const d={lightsArray:e,shadowsArray:n,camera:null,lights:t,transmissionRenderTarget:{}};return{init:s,state:d,setupLights:a,setupLightsView:c,pushLight:o,pushShadow:r}}function ig(i){let t=new WeakMap;function e(s,o=0){const r=t.get(s);let a;return r===void 0?(a=new _l(i),t.set(s,[a])):o>=r.length?(a=new _l(i),r.push(a)):a=r[o],a}function n(){t=new WeakMap}return{get:e,dispose:n}}const sg=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,og=`uniform sampler2D shadow_pass;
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
}`;function rg(i,t,e){let n=new sc;const s=new Lt,o=new Lt,r=new be,a=new rc({depthPacking:Qa}),c=new Af,d={},l=e.maxTextureSize,u={[hi]:cn,[cn]:hi,[on]:on},f=new rn({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new Lt},radius:{value:4}},vertexShader:sg,fragmentShader:og}),h=f.clone();h.defines.HORIZONTAL_PASS=1;const g=new Se;g.setAttribute("position",new Le(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));const v=new et(g,f),m=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=Ol;let p=this.type;this.render=function(w,E,C){if(m.enabled===!1||m.autoUpdate===!1&&m.needsUpdate===!1||w.length===0)return;const b=i.getRenderTarget(),_=i.getActiveCubeFace(),y=i.getActiveMipmapLevel(),I=i.state;I.setBlending(bi),I.buffers.color.setClear(1,1,1,1),I.buffers.depth.setTest(!0),I.setScissorTest(!1);const L=p!==ai&&this.type===ai,H=p===ai&&this.type!==ai;for(let q=0,z=w.length;q<z;q++){const W=w[q],N=W.shadow;if(N===void 0){console.warn("THREE.WebGLShadowMap:",W,"has no shadow.");continue}if(N.autoUpdate===!1&&N.needsUpdate===!1)continue;s.copy(N.mapSize);const V=N.getFrameExtents();if(s.multiply(V),o.copy(N.mapSize),(s.x>l||s.y>l)&&(s.x>l&&(o.x=Math.floor(l/V.x),s.x=o.x*V.x,N.mapSize.x=o.x),s.y>l&&(o.y=Math.floor(l/V.y),s.y=o.y*V.y,N.mapSize.y=o.y)),N.map===null||L===!0||H===!0){const Q=this.type!==ai?{minFilter:mn,magFilter:mn}:{};N.map!==null&&N.map.dispose(),N.map=new jn(s.x,s.y,Q),N.map.texture.name=W.name+".shadowMap",N.camera.updateProjectionMatrix()}i.setRenderTarget(N.map),i.clear();const X=N.getViewportCount();for(let Q=0;Q<X;Q++){const J=N.getViewport(Q);r.set(o.x*J.x,o.y*J.y,o.x*J.z,o.y*J.w),I.viewport(r),N.updateMatrices(W,Q),n=N.getFrustum(),x(E,C,N.camera,W,this.type)}N.isPointLightShadow!==!0&&this.type===ai&&S(N,C),N.needsUpdate=!1}p=this.type,m.needsUpdate=!1,i.setRenderTarget(b,_,y)};function S(w,E){const C=t.update(v);f.defines.VSM_SAMPLES!==w.blurSamples&&(f.defines.VSM_SAMPLES=w.blurSamples,h.defines.VSM_SAMPLES=w.blurSamples,f.needsUpdate=!0,h.needsUpdate=!0),w.mapPass===null&&(w.mapPass=new jn(s.x,s.y)),f.uniforms.shadow_pass.value=w.map.texture,f.uniforms.resolution.value=w.mapSize,f.uniforms.radius.value=w.radius,i.setRenderTarget(w.mapPass),i.clear(),i.renderBufferDirect(E,null,C,f,v,null),h.uniforms.shadow_pass.value=w.mapPass.texture,h.uniforms.resolution.value=w.mapSize,h.uniforms.radius.value=w.radius,i.setRenderTarget(w.map),i.clear(),i.renderBufferDirect(E,null,C,h,v,null)}function M(w,E,C,b){let _=null;const y=C.isPointLight===!0?w.customDistanceMaterial:w.customDepthMaterial;if(y!==void 0)_=y;else if(_=C.isPointLight===!0?c:a,i.localClippingEnabled&&E.clipShadows===!0&&Array.isArray(E.clippingPlanes)&&E.clippingPlanes.length!==0||E.displacementMap&&E.displacementScale!==0||E.alphaMap&&E.alphaTest>0||E.map&&E.alphaTest>0){const I=_.uuid,L=E.uuid;let H=d[I];H===void 0&&(H={},d[I]=H);let q=H[L];q===void 0&&(q=_.clone(),H[L]=q,E.addEventListener("dispose",T)),_=q}if(_.visible=E.visible,_.wireframe=E.wireframe,b===ai?_.side=E.shadowSide!==null?E.shadowSide:E.side:_.side=E.shadowSide!==null?E.shadowSide:u[E.side],_.alphaMap=E.alphaMap,_.alphaTest=E.alphaTest,_.map=E.map,_.clipShadows=E.clipShadows,_.clippingPlanes=E.clippingPlanes,_.clipIntersection=E.clipIntersection,_.displacementMap=E.displacementMap,_.displacementScale=E.displacementScale,_.displacementBias=E.displacementBias,_.wireframeLinewidth=E.wireframeLinewidth,_.linewidth=E.linewidth,C.isPointLight===!0&&_.isMeshDistanceMaterial===!0){const I=i.properties.get(_);I.light=C}return _}function x(w,E,C,b,_){if(w.visible===!1)return;if(w.layers.test(E.layers)&&(w.isMesh||w.isLine||w.isPoints)&&(w.castShadow||w.receiveShadow&&_===ai)&&(!w.frustumCulled||n.intersectsObject(w))){w.modelViewMatrix.multiplyMatrices(C.matrixWorldInverse,w.matrixWorld);const L=t.update(w),H=w.material;if(Array.isArray(H)){const q=L.groups;for(let z=0,W=q.length;z<W;z++){const N=q[z],V=H[N.materialIndex];if(V&&V.visible){const X=M(w,V,b,_);w.onBeforeShadow(i,w,E,C,L,X,N),i.renderBufferDirect(C,null,L,X,w,N),w.onAfterShadow(i,w,E,C,L,X,N)}}}else if(H.visible){const q=M(w,H,b,_);w.onBeforeShadow(i,w,E,C,L,q,null),i.renderBufferDirect(C,null,L,q,w,null),w.onAfterShadow(i,w,E,C,L,q,null)}}const I=w.children;for(let L=0,H=I.length;L<H;L++)x(I[L],E,C,b,_)}function T(w){w.target.removeEventListener("dispose",T);for(const C in d){const b=d[C],_=w.target.uuid;_ in b&&(b[_].dispose(),delete b[_])}}}const ag={[Qr]:ta,[ea]:sa,[na]:oa,[_s]:ia,[ta]:Qr,[sa]:ea,[oa]:na,[ia]:_s};function cg(i,t){function e(){let k=!1;const tt=new be;let K=null;const rt=new be(0,0,0,0);return{setMask:function(ft){K!==ft&&!k&&(i.colorMask(ft,ft,ft,ft),K=ft)},setLocked:function(ft){k=ft},setClear:function(ft,mt,It,Gt,ne){ne===!0&&(ft*=Gt,mt*=Gt,It*=Gt),tt.set(ft,mt,It,Gt),rt.equals(tt)===!1&&(i.clearColor(ft,mt,It,Gt),rt.copy(tt))},reset:function(){k=!1,K=null,rt.set(-1,0,0,0)}}}function n(){let k=!1,tt=!1,K=null,rt=null,ft=null;return{setReversed:function(mt){if(tt!==mt){const It=t.get("EXT_clip_control");tt?It.clipControlEXT(It.LOWER_LEFT_EXT,It.ZERO_TO_ONE_EXT):It.clipControlEXT(It.LOWER_LEFT_EXT,It.NEGATIVE_ONE_TO_ONE_EXT);const Gt=ft;ft=null,this.setClear(Gt)}tt=mt},getReversed:function(){return tt},setTest:function(mt){mt?G(i.DEPTH_TEST):Y(i.DEPTH_TEST)},setMask:function(mt){K!==mt&&!k&&(i.depthMask(mt),K=mt)},setFunc:function(mt){if(tt&&(mt=ag[mt]),rt!==mt){switch(mt){case Qr:i.depthFunc(i.NEVER);break;case ta:i.depthFunc(i.ALWAYS);break;case ea:i.depthFunc(i.LESS);break;case _s:i.depthFunc(i.LEQUAL);break;case na:i.depthFunc(i.EQUAL);break;case ia:i.depthFunc(i.GEQUAL);break;case sa:i.depthFunc(i.GREATER);break;case oa:i.depthFunc(i.NOTEQUAL);break;default:i.depthFunc(i.LEQUAL)}rt=mt}},setLocked:function(mt){k=mt},setClear:function(mt){ft!==mt&&(tt&&(mt=1-mt),i.clearDepth(mt),ft=mt)},reset:function(){k=!1,K=null,rt=null,ft=null,tt=!1}}}function s(){let k=!1,tt=null,K=null,rt=null,ft=null,mt=null,It=null,Gt=null,ne=null;return{setTest:function(Xt){k||(Xt?G(i.STENCIL_TEST):Y(i.STENCIL_TEST))},setMask:function(Xt){tt!==Xt&&!k&&(i.stencilMask(Xt),tt=Xt)},setFunc:function(Xt,ue,me){(K!==Xt||rt!==ue||ft!==me)&&(i.stencilFunc(Xt,ue,me),K=Xt,rt=ue,ft=me)},setOp:function(Xt,ue,me){(mt!==Xt||It!==ue||Gt!==me)&&(i.stencilOp(Xt,ue,me),mt=Xt,It=ue,Gt=me)},setLocked:function(Xt){k=Xt},setClear:function(Xt){ne!==Xt&&(i.clearStencil(Xt),ne=Xt)},reset:function(){k=!1,tt=null,K=null,rt=null,ft=null,mt=null,It=null,Gt=null,ne=null}}}const o=new e,r=new n,a=new s,c=new WeakMap,d=new WeakMap;let l={},u={},f=new WeakMap,h=[],g=null,v=!1,m=null,p=null,S=null,M=null,x=null,T=null,w=null,E=new Kt(0,0,0),C=0,b=!1,_=null,y=null,I=null,L=null,H=null;const q=i.getParameter(i.MAX_COMBINED_TEXTURE_IMAGE_UNITS);let z=!1,W=0;const N=i.getParameter(i.VERSION);N.indexOf("WebGL")!==-1?(W=parseFloat(/^WebGL (\d)/.exec(N)[1]),z=W>=1):N.indexOf("OpenGL ES")!==-1&&(W=parseFloat(/^OpenGL ES (\d)/.exec(N)[1]),z=W>=2);let V=null,X={};const Q=i.getParameter(i.SCISSOR_BOX),J=i.getParameter(i.VIEWPORT),nt=new be().fromArray(Q),A=new be().fromArray(J);function F(k,tt,K,rt){const ft=new Uint8Array(4),mt=i.createTexture();i.bindTexture(k,mt),i.texParameteri(k,i.TEXTURE_MIN_FILTER,i.NEAREST),i.texParameteri(k,i.TEXTURE_MAG_FILTER,i.NEAREST);for(let It=0;It<K;It++)k===i.TEXTURE_3D||k===i.TEXTURE_2D_ARRAY?i.texImage3D(tt,0,i.RGBA,1,1,rt,0,i.RGBA,i.UNSIGNED_BYTE,ft):i.texImage2D(tt+It,0,i.RGBA,1,1,0,i.RGBA,i.UNSIGNED_BYTE,ft);return mt}const O={};O[i.TEXTURE_2D]=F(i.TEXTURE_2D,i.TEXTURE_2D,1),O[i.TEXTURE_CUBE_MAP]=F(i.TEXTURE_CUBE_MAP,i.TEXTURE_CUBE_MAP_POSITIVE_X,6),O[i.TEXTURE_2D_ARRAY]=F(i.TEXTURE_2D_ARRAY,i.TEXTURE_2D_ARRAY,1,1),O[i.TEXTURE_3D]=F(i.TEXTURE_3D,i.TEXTURE_3D,1,1),o.setClear(0,0,0,1),r.setClear(1),a.setClear(0),G(i.DEPTH_TEST),r.setFunc(_s),lt(!1),Et(fc),G(i.CULL_FACE),B(bi);function G(k){l[k]!==!0&&(i.enable(k),l[k]=!0)}function Y(k){l[k]!==!1&&(i.disable(k),l[k]=!1)}function Z(k,tt){return u[k]!==tt?(i.bindFramebuffer(k,tt),u[k]=tt,k===i.DRAW_FRAMEBUFFER&&(u[i.FRAMEBUFFER]=tt),k===i.FRAMEBUFFER&&(u[i.DRAW_FRAMEBUFFER]=tt),!0):!1}function $(k,tt){let K=h,rt=!1;if(k){K=f.get(tt),K===void 0&&(K=[],f.set(tt,K));const ft=k.textures;if(K.length!==ft.length||K[0]!==i.COLOR_ATTACHMENT0){for(let mt=0,It=ft.length;mt<It;mt++)K[mt]=i.COLOR_ATTACHMENT0+mt;K.length=ft.length,rt=!0}}else K[0]!==i.BACK&&(K[0]=i.BACK,rt=!0);rt&&i.drawBuffers(K)}function yt(k){return g!==k?(i.useProgram(k),g=k,!0):!1}const wt={[Oi]:i.FUNC_ADD,[Nu]:i.FUNC_SUBTRACT,[Uu]:i.FUNC_REVERSE_SUBTRACT};wt[Fu]=i.MIN,wt[Bu]=i.MAX;const gt={[Ou]:i.ZERO,[ku]:i.ONE,[zu]:i.SRC_COLOR,[Jr]:i.SRC_ALPHA,[qu]:i.SRC_ALPHA_SATURATE,[Vu]:i.DST_COLOR,[Gu]:i.DST_ALPHA,[Hu]:i.ONE_MINUS_SRC_COLOR,[jr]:i.ONE_MINUS_SRC_ALPHA,[Xu]:i.ONE_MINUS_DST_COLOR,[Wu]:i.ONE_MINUS_DST_ALPHA,[Yu]:i.CONSTANT_COLOR,[$u]:i.ONE_MINUS_CONSTANT_COLOR,[Zu]:i.CONSTANT_ALPHA,[Ku]:i.ONE_MINUS_CONSTANT_ALPHA};function B(k,tt,K,rt,ft,mt,It,Gt,ne,Xt){if(k===bi){v===!0&&(Y(i.BLEND),v=!1);return}if(v===!1&&(G(i.BLEND),v=!0),k!==Iu){if(k!==m||Xt!==b){if((p!==Oi||x!==Oi)&&(i.blendEquation(i.FUNC_ADD),p=Oi,x=Oi),Xt)switch(k){case ms:i.blendFuncSeparate(i.ONE,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case qo:i.blendFunc(i.ONE,i.ONE);break;case hc:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case pc:i.blendFuncSeparate(i.ZERO,i.SRC_COLOR,i.ZERO,i.SRC_ALPHA);break;default:console.error("THREE.WebGLState: Invalid blending: ",k);break}else switch(k){case ms:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case qo:i.blendFunc(i.SRC_ALPHA,i.ONE);break;case hc:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case pc:i.blendFunc(i.ZERO,i.SRC_COLOR);break;default:console.error("THREE.WebGLState: Invalid blending: ",k);break}S=null,M=null,T=null,w=null,E.set(0,0,0),C=0,m=k,b=Xt}return}ft=ft||tt,mt=mt||K,It=It||rt,(tt!==p||ft!==x)&&(i.blendEquationSeparate(wt[tt],wt[ft]),p=tt,x=ft),(K!==S||rt!==M||mt!==T||It!==w)&&(i.blendFuncSeparate(gt[K],gt[rt],gt[mt],gt[It]),S=K,M=rt,T=mt,w=It),(Gt.equals(E)===!1||ne!==C)&&(i.blendColor(Gt.r,Gt.g,Gt.b,ne),E.copy(Gt),C=ne),m=k,b=!1}function vt(k,tt){k.side===on?Y(i.CULL_FACE):G(i.CULL_FACE);let K=k.side===cn;tt&&(K=!K),lt(K),k.blending===ms&&k.transparent===!1?B(bi):B(k.blending,k.blendEquation,k.blendSrc,k.blendDst,k.blendEquationAlpha,k.blendSrcAlpha,k.blendDstAlpha,k.blendColor,k.blendAlpha,k.premultipliedAlpha),r.setFunc(k.depthFunc),r.setTest(k.depthTest),r.setMask(k.depthWrite),o.setMask(k.colorWrite);const rt=k.stencilWrite;a.setTest(rt),rt&&(a.setMask(k.stencilWriteMask),a.setFunc(k.stencilFunc,k.stencilRef,k.stencilFuncMask),a.setOp(k.stencilFail,k.stencilZFail,k.stencilZPass)),Nt(k.polygonOffset,k.polygonOffsetFactor,k.polygonOffsetUnits),k.alphaToCoverage===!0?G(i.SAMPLE_ALPHA_TO_COVERAGE):Y(i.SAMPLE_ALPHA_TO_COVERAGE)}function lt(k){_!==k&&(k?i.frontFace(i.CW):i.frontFace(i.CCW),_=k)}function Et(k){k!==Lu?(G(i.CULL_FACE),k!==y&&(k===fc?i.cullFace(i.BACK):k===Du?i.cullFace(i.FRONT):i.cullFace(i.FRONT_AND_BACK))):Y(i.CULL_FACE),y=k}function bt(k){k!==I&&(z&&i.lineWidth(k),I=k)}function Nt(k,tt,K){k?(G(i.POLYGON_OFFSET_FILL),(L!==tt||H!==K)&&(i.polygonOffset(tt,K),L=tt,H=K)):Y(i.POLYGON_OFFSET_FILL)}function St(k){k?G(i.SCISSOR_TEST):Y(i.SCISSOR_TEST)}function D(k){k===void 0&&(k=i.TEXTURE0+q-1),V!==k&&(i.activeTexture(k),V=k)}function P(k,tt,K){K===void 0&&(V===null?K=i.TEXTURE0+q-1:K=V);let rt=X[K];rt===void 0&&(rt={type:void 0,texture:void 0},X[K]=rt),(rt.type!==k||rt.texture!==tt)&&(V!==K&&(i.activeTexture(K),V=K),i.bindTexture(k,tt||O[k]),rt.type=k,rt.texture=tt)}function j(){const k=X[V];k!==void 0&&k.type!==void 0&&(i.bindTexture(k.type,null),k.type=void 0,k.texture=void 0)}function at(){try{i.compressedTexImage2D(...arguments)}catch(k){console.error("THREE.WebGLState:",k)}}function dt(){try{i.compressedTexImage3D(...arguments)}catch(k){console.error("THREE.WebGLState:",k)}}function ot(){try{i.texSubImage2D(...arguments)}catch(k){console.error("THREE.WebGLState:",k)}}function Dt(){try{i.texSubImage3D(...arguments)}catch(k){console.error("THREE.WebGLState:",k)}}function Tt(){try{i.compressedTexSubImage2D(...arguments)}catch(k){console.error("THREE.WebGLState:",k)}}function Ct(){try{i.compressedTexSubImage3D(...arguments)}catch(k){console.error("THREE.WebGLState:",k)}}function kt(){try{i.texStorage2D(...arguments)}catch(k){console.error("THREE.WebGLState:",k)}}function _t(){try{i.texStorage3D(...arguments)}catch(k){console.error("THREE.WebGLState:",k)}}function Bt(){try{i.texImage2D(...arguments)}catch(k){console.error("THREE.WebGLState:",k)}}function ct(){try{i.texImage3D(...arguments)}catch(k){console.error("THREE.WebGLState:",k)}}function xt(k){nt.equals(k)===!1&&(i.scissor(k.x,k.y,k.z,k.w),nt.copy(k))}function pt(k){A.equals(k)===!1&&(i.viewport(k.x,k.y,k.z,k.w),A.copy(k))}function Pt(k,tt){let K=d.get(tt);K===void 0&&(K=new WeakMap,d.set(tt,K));let rt=K.get(k);rt===void 0&&(rt=i.getUniformBlockIndex(tt,k.name),K.set(k,rt))}function At(k,tt){const rt=d.get(tt).get(k);c.get(tt)!==rt&&(i.uniformBlockBinding(tt,rt,k.__bindingPointIndex),c.set(tt,rt))}function Mt(){i.disable(i.BLEND),i.disable(i.CULL_FACE),i.disable(i.DEPTH_TEST),i.disable(i.POLYGON_OFFSET_FILL),i.disable(i.SCISSOR_TEST),i.disable(i.STENCIL_TEST),i.disable(i.SAMPLE_ALPHA_TO_COVERAGE),i.blendEquation(i.FUNC_ADD),i.blendFunc(i.ONE,i.ZERO),i.blendFuncSeparate(i.ONE,i.ZERO,i.ONE,i.ZERO),i.blendColor(0,0,0,0),i.colorMask(!0,!0,!0,!0),i.clearColor(0,0,0,0),i.depthMask(!0),i.depthFunc(i.LESS),r.setReversed(!1),i.clearDepth(1),i.stencilMask(4294967295),i.stencilFunc(i.ALWAYS,0,4294967295),i.stencilOp(i.KEEP,i.KEEP,i.KEEP),i.clearStencil(0),i.cullFace(i.BACK),i.frontFace(i.CCW),i.polygonOffset(0,0),i.activeTexture(i.TEXTURE0),i.bindFramebuffer(i.FRAMEBUFFER,null),i.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),i.bindFramebuffer(i.READ_FRAMEBUFFER,null),i.useProgram(null),i.lineWidth(1),i.scissor(0,0,i.canvas.width,i.canvas.height),i.viewport(0,0,i.canvas.width,i.canvas.height),l={},V=null,X={},u={},f=new WeakMap,h=[],g=null,v=!1,m=null,p=null,S=null,M=null,x=null,T=null,w=null,E=new Kt(0,0,0),C=0,b=!1,_=null,y=null,I=null,L=null,H=null,nt.set(0,0,i.canvas.width,i.canvas.height),A.set(0,0,i.canvas.width,i.canvas.height),o.reset(),r.reset(),a.reset()}return{buffers:{color:o,depth:r,stencil:a},enable:G,disable:Y,bindFramebuffer:Z,drawBuffers:$,useProgram:yt,setBlending:B,setMaterial:vt,setFlipSided:lt,setCullFace:Et,setLineWidth:bt,setPolygonOffset:Nt,setScissorTest:St,activeTexture:D,bindTexture:P,unbindTexture:j,compressedTexImage2D:at,compressedTexImage3D:dt,texImage2D:Bt,texImage3D:ct,updateUBOMapping:Pt,uniformBlockBinding:At,texStorage2D:kt,texStorage3D:_t,texSubImage2D:ot,texSubImage3D:Dt,compressedTexSubImage2D:Tt,compressedTexSubImage3D:Ct,scissor:xt,viewport:pt,reset:Mt}}function lg(i,t,e,n,s,o,r){const a=t.has("WEBGL_multisampled_render_to_texture")?t.get("WEBGL_multisampled_render_to_texture"):null,c=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),d=new Lt,l=new WeakMap;let u;const f=new WeakMap;let h=!1;try{h=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function g(D,P){return h?new OffscreenCanvas(D,P):Zo("canvas")}function v(D,P,j){let at=1;const dt=St(D);if((dt.width>j||dt.height>j)&&(at=j/Math.max(dt.width,dt.height)),at<1)if(typeof HTMLImageElement<"u"&&D instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&D instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&D instanceof ImageBitmap||typeof VideoFrame<"u"&&D instanceof VideoFrame){const ot=Math.floor(at*dt.width),Dt=Math.floor(at*dt.height);u===void 0&&(u=g(ot,Dt));const Tt=P?g(ot,Dt):u;return Tt.width=ot,Tt.height=Dt,Tt.getContext("2d").drawImage(D,0,0,ot,Dt),console.warn("THREE.WebGLRenderer: Texture has been resized from ("+dt.width+"x"+dt.height+") to ("+ot+"x"+Dt+")."),Tt}else return"data"in D&&console.warn("THREE.WebGLRenderer: Image in DataTexture is too big ("+dt.width+"x"+dt.height+")."),D;return D}function m(D){return D.generateMipmaps}function p(D){i.generateMipmap(D)}function S(D){return D.isWebGLCubeRenderTarget?i.TEXTURE_CUBE_MAP:D.isWebGL3DRenderTarget?i.TEXTURE_3D:D.isWebGLArrayRenderTarget||D.isCompressedArrayTexture?i.TEXTURE_2D_ARRAY:i.TEXTURE_2D}function M(D,P,j,at,dt=!1){if(D!==null){if(i[D]!==void 0)return i[D];console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '"+D+"'")}let ot=P;if(P===i.RED&&(j===i.FLOAT&&(ot=i.R32F),j===i.HALF_FLOAT&&(ot=i.R16F),j===i.UNSIGNED_BYTE&&(ot=i.R8)),P===i.RED_INTEGER&&(j===i.UNSIGNED_BYTE&&(ot=i.R8UI),j===i.UNSIGNED_SHORT&&(ot=i.R16UI),j===i.UNSIGNED_INT&&(ot=i.R32UI),j===i.BYTE&&(ot=i.R8I),j===i.SHORT&&(ot=i.R16I),j===i.INT&&(ot=i.R32I)),P===i.RG&&(j===i.FLOAT&&(ot=i.RG32F),j===i.HALF_FLOAT&&(ot=i.RG16F),j===i.UNSIGNED_BYTE&&(ot=i.RG8)),P===i.RG_INTEGER&&(j===i.UNSIGNED_BYTE&&(ot=i.RG8UI),j===i.UNSIGNED_SHORT&&(ot=i.RG16UI),j===i.UNSIGNED_INT&&(ot=i.RG32UI),j===i.BYTE&&(ot=i.RG8I),j===i.SHORT&&(ot=i.RG16I),j===i.INT&&(ot=i.RG32I)),P===i.RGB_INTEGER&&(j===i.UNSIGNED_BYTE&&(ot=i.RGB8UI),j===i.UNSIGNED_SHORT&&(ot=i.RGB16UI),j===i.UNSIGNED_INT&&(ot=i.RGB32UI),j===i.BYTE&&(ot=i.RGB8I),j===i.SHORT&&(ot=i.RGB16I),j===i.INT&&(ot=i.RGB32I)),P===i.RGBA_INTEGER&&(j===i.UNSIGNED_BYTE&&(ot=i.RGBA8UI),j===i.UNSIGNED_SHORT&&(ot=i.RGBA16UI),j===i.UNSIGNED_INT&&(ot=i.RGBA32UI),j===i.BYTE&&(ot=i.RGBA8I),j===i.SHORT&&(ot=i.RGBA16I),j===i.INT&&(ot=i.RGBA32I)),P===i.RGB&&j===i.UNSIGNED_INT_5_9_9_9_REV&&(ot=i.RGB9_E5),P===i.RGBA){const Dt=dt?Yo:_e.getTransfer(at);j===i.FLOAT&&(ot=i.RGBA32F),j===i.HALF_FLOAT&&(ot=i.RGBA16F),j===i.UNSIGNED_BYTE&&(ot=Dt===Te?i.SRGB8_ALPHA8:i.RGBA8),j===i.UNSIGNED_SHORT_4_4_4_4&&(ot=i.RGBA4),j===i.UNSIGNED_SHORT_5_5_5_1&&(ot=i.RGB5_A1)}return(ot===i.R16F||ot===i.R32F||ot===i.RG16F||ot===i.RG32F||ot===i.RGBA16F||ot===i.RGBA32F)&&t.get("EXT_color_buffer_float"),ot}function x(D,P){let j;return D?P===null||P===Gi||P===ys?j=i.DEPTH24_STENCIL8:P===Zn?j=i.DEPTH32F_STENCIL8:P===Qs&&(j=i.DEPTH24_STENCIL8,console.warn("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):P===null||P===Gi||P===ys?j=i.DEPTH_COMPONENT24:P===Zn?j=i.DEPTH_COMPONENT32F:P===Qs&&(j=i.DEPTH_COMPONENT16),j}function T(D,P){return m(D)===!0||D.isFramebufferTexture&&D.minFilter!==mn&&D.minFilter!==Fe?Math.log2(Math.max(P.width,P.height))+1:D.mipmaps!==void 0&&D.mipmaps.length>0?D.mipmaps.length:D.isCompressedTexture&&Array.isArray(D.image)?P.mipmaps.length:1}function w(D){const P=D.target;P.removeEventListener("dispose",w),C(P),P.isVideoTexture&&l.delete(P)}function E(D){const P=D.target;P.removeEventListener("dispose",E),_(P)}function C(D){const P=n.get(D);if(P.__webglInit===void 0)return;const j=D.source,at=f.get(j);if(at){const dt=at[P.__cacheKey];dt.usedTimes--,dt.usedTimes===0&&b(D),Object.keys(at).length===0&&f.delete(j)}n.remove(D)}function b(D){const P=n.get(D);i.deleteTexture(P.__webglTexture);const j=D.source,at=f.get(j);delete at[P.__cacheKey],r.memory.textures--}function _(D){const P=n.get(D);if(D.depthTexture&&(D.depthTexture.dispose(),n.remove(D.depthTexture)),D.isWebGLCubeRenderTarget)for(let at=0;at<6;at++){if(Array.isArray(P.__webglFramebuffer[at]))for(let dt=0;dt<P.__webglFramebuffer[at].length;dt++)i.deleteFramebuffer(P.__webglFramebuffer[at][dt]);else i.deleteFramebuffer(P.__webglFramebuffer[at]);P.__webglDepthbuffer&&i.deleteRenderbuffer(P.__webglDepthbuffer[at])}else{if(Array.isArray(P.__webglFramebuffer))for(let at=0;at<P.__webglFramebuffer.length;at++)i.deleteFramebuffer(P.__webglFramebuffer[at]);else i.deleteFramebuffer(P.__webglFramebuffer);if(P.__webglDepthbuffer&&i.deleteRenderbuffer(P.__webglDepthbuffer),P.__webglMultisampledFramebuffer&&i.deleteFramebuffer(P.__webglMultisampledFramebuffer),P.__webglColorRenderbuffer)for(let at=0;at<P.__webglColorRenderbuffer.length;at++)P.__webglColorRenderbuffer[at]&&i.deleteRenderbuffer(P.__webglColorRenderbuffer[at]);P.__webglDepthRenderbuffer&&i.deleteRenderbuffer(P.__webglDepthRenderbuffer)}const j=D.textures;for(let at=0,dt=j.length;at<dt;at++){const ot=n.get(j[at]);ot.__webglTexture&&(i.deleteTexture(ot.__webglTexture),r.memory.textures--),n.remove(j[at])}n.remove(D)}let y=0;function I(){y=0}function L(){const D=y;return D>=s.maxTextures&&console.warn("THREE.WebGLTextures: Trying to use "+D+" texture units while this GPU supports only "+s.maxTextures),y+=1,D}function H(D){const P=[];return P.push(D.wrapS),P.push(D.wrapT),P.push(D.wrapR||0),P.push(D.magFilter),P.push(D.minFilter),P.push(D.anisotropy),P.push(D.internalFormat),P.push(D.format),P.push(D.type),P.push(D.generateMipmaps),P.push(D.premultiplyAlpha),P.push(D.flipY),P.push(D.unpackAlignment),P.push(D.colorSpace),P.join()}function q(D,P){const j=n.get(D);if(D.isVideoTexture&&bt(D),D.isRenderTargetTexture===!1&&D.version>0&&j.__version!==D.version){const at=D.image;if(at===null)console.warn("THREE.WebGLRenderer: Texture marked for update but no image data found.");else if(at.complete===!1)console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete");else{A(j,D,P);return}}e.bindTexture(i.TEXTURE_2D,j.__webglTexture,i.TEXTURE0+P)}function z(D,P){const j=n.get(D);if(D.version>0&&j.__version!==D.version){A(j,D,P);return}e.bindTexture(i.TEXTURE_2D_ARRAY,j.__webglTexture,i.TEXTURE0+P)}function W(D,P){const j=n.get(D);if(D.version>0&&j.__version!==D.version){A(j,D,P);return}e.bindTexture(i.TEXTURE_3D,j.__webglTexture,i.TEXTURE0+P)}function N(D,P){const j=n.get(D);if(D.version>0&&j.__version!==D.version){F(j,D,P);return}e.bindTexture(i.TEXTURE_CUBE_MAP,j.__webglTexture,i.TEXTURE0+P)}const V={[We]:i.REPEAT,[Zt]:i.CLAMP_TO_EDGE,[ca]:i.MIRRORED_REPEAT},X={[mn]:i.NEAREST,[od]:i.NEAREST_MIPMAP_NEAREST,[no]:i.NEAREST_MIPMAP_LINEAR,[Fe]:i.LINEAR,[fr]:i.LINEAR_MIPMAP_NEAREST,[li]:i.LINEAR_MIPMAP_LINEAR},Q={[cd]:i.NEVER,[pd]:i.ALWAYS,[ld]:i.LESS,[Kl]:i.LEQUAL,[ud]:i.EQUAL,[hd]:i.GEQUAL,[dd]:i.GREATER,[fd]:i.NOTEQUAL};function J(D,P){if(P.type===Zn&&t.has("OES_texture_float_linear")===!1&&(P.magFilter===Fe||P.magFilter===fr||P.magFilter===no||P.magFilter===li||P.minFilter===Fe||P.minFilter===fr||P.minFilter===no||P.minFilter===li)&&console.warn("THREE.WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),i.texParameteri(D,i.TEXTURE_WRAP_S,V[P.wrapS]),i.texParameteri(D,i.TEXTURE_WRAP_T,V[P.wrapT]),(D===i.TEXTURE_3D||D===i.TEXTURE_2D_ARRAY)&&i.texParameteri(D,i.TEXTURE_WRAP_R,V[P.wrapR]),i.texParameteri(D,i.TEXTURE_MAG_FILTER,X[P.magFilter]),i.texParameteri(D,i.TEXTURE_MIN_FILTER,X[P.minFilter]),P.compareFunction&&(i.texParameteri(D,i.TEXTURE_COMPARE_MODE,i.COMPARE_REF_TO_TEXTURE),i.texParameteri(D,i.TEXTURE_COMPARE_FUNC,Q[P.compareFunction])),t.has("EXT_texture_filter_anisotropic")===!0){if(P.magFilter===mn||P.minFilter!==no&&P.minFilter!==li||P.type===Zn&&t.has("OES_texture_float_linear")===!1)return;if(P.anisotropy>1||n.get(P).__currentAnisotropy){const j=t.get("EXT_texture_filter_anisotropic");i.texParameterf(D,j.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(P.anisotropy,s.getMaxAnisotropy())),n.get(P).__currentAnisotropy=P.anisotropy}}}function nt(D,P){let j=!1;D.__webglInit===void 0&&(D.__webglInit=!0,P.addEventListener("dispose",w));const at=P.source;let dt=f.get(at);dt===void 0&&(dt={},f.set(at,dt));const ot=H(P);if(ot!==D.__cacheKey){dt[ot]===void 0&&(dt[ot]={texture:i.createTexture(),usedTimes:0},r.memory.textures++,j=!0),dt[ot].usedTimes++;const Dt=dt[D.__cacheKey];Dt!==void 0&&(dt[D.__cacheKey].usedTimes--,Dt.usedTimes===0&&b(P)),D.__cacheKey=ot,D.__webglTexture=dt[ot].texture}return j}function A(D,P,j){let at=i.TEXTURE_2D;(P.isDataArrayTexture||P.isCompressedArrayTexture)&&(at=i.TEXTURE_2D_ARRAY),P.isData3DTexture&&(at=i.TEXTURE_3D);const dt=nt(D,P),ot=P.source;e.bindTexture(at,D.__webglTexture,i.TEXTURE0+j);const Dt=n.get(ot);if(ot.version!==Dt.__version||dt===!0){e.activeTexture(i.TEXTURE0+j);const Tt=_e.getPrimaries(_e.workingColorSpace),Ct=P.colorSpace===Me?null:_e.getPrimaries(P.colorSpace),kt=P.colorSpace===Me||Tt===Ct?i.NONE:i.BROWSER_DEFAULT_WEBGL;i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,P.flipY),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,P.premultiplyAlpha),i.pixelStorei(i.UNPACK_ALIGNMENT,P.unpackAlignment),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,kt);let _t=v(P.image,!1,s.maxTextureSize);_t=Nt(P,_t);const Bt=o.convert(P.format,P.colorSpace),ct=o.convert(P.type);let xt=M(P.internalFormat,Bt,ct,P.colorSpace,P.isVideoTexture);J(at,P);let pt;const Pt=P.mipmaps,At=P.isVideoTexture!==!0,Mt=Dt.__version===void 0||dt===!0,k=ot.dataReady,tt=T(P,_t);if(P.isDepthTexture)xt=x(P.format===ws,P.type),Mt&&(At?e.texStorage2D(i.TEXTURE_2D,1,xt,_t.width,_t.height):e.texImage2D(i.TEXTURE_2D,0,xt,_t.width,_t.height,0,Bt,ct,null));else if(P.isDataTexture)if(Pt.length>0){At&&Mt&&e.texStorage2D(i.TEXTURE_2D,tt,xt,Pt[0].width,Pt[0].height);for(let K=0,rt=Pt.length;K<rt;K++)pt=Pt[K],At?k&&e.texSubImage2D(i.TEXTURE_2D,K,0,0,pt.width,pt.height,Bt,ct,pt.data):e.texImage2D(i.TEXTURE_2D,K,xt,pt.width,pt.height,0,Bt,ct,pt.data);P.generateMipmaps=!1}else At?(Mt&&e.texStorage2D(i.TEXTURE_2D,tt,xt,_t.width,_t.height),k&&e.texSubImage2D(i.TEXTURE_2D,0,0,0,_t.width,_t.height,Bt,ct,_t.data)):e.texImage2D(i.TEXTURE_2D,0,xt,_t.width,_t.height,0,Bt,ct,_t.data);else if(P.isCompressedTexture)if(P.isCompressedArrayTexture){At&&Mt&&e.texStorage3D(i.TEXTURE_2D_ARRAY,tt,xt,Pt[0].width,Pt[0].height,_t.depth);for(let K=0,rt=Pt.length;K<rt;K++)if(pt=Pt[K],P.format!==Mn)if(Bt!==null)if(At){if(k)if(P.layerUpdates.size>0){const ft=Kc(pt.width,pt.height,P.format,P.type);for(const mt of P.layerUpdates){const It=pt.data.subarray(mt*ft/pt.data.BYTES_PER_ELEMENT,(mt+1)*ft/pt.data.BYTES_PER_ELEMENT);e.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,K,0,0,mt,pt.width,pt.height,1,Bt,It)}P.clearLayerUpdates()}else e.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,K,0,0,0,pt.width,pt.height,_t.depth,Bt,pt.data)}else e.compressedTexImage3D(i.TEXTURE_2D_ARRAY,K,xt,pt.width,pt.height,_t.depth,0,pt.data,0,0);else console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else At?k&&e.texSubImage3D(i.TEXTURE_2D_ARRAY,K,0,0,0,pt.width,pt.height,_t.depth,Bt,ct,pt.data):e.texImage3D(i.TEXTURE_2D_ARRAY,K,xt,pt.width,pt.height,_t.depth,0,Bt,ct,pt.data)}else{At&&Mt&&e.texStorage2D(i.TEXTURE_2D,tt,xt,Pt[0].width,Pt[0].height);for(let K=0,rt=Pt.length;K<rt;K++)pt=Pt[K],P.format!==Mn?Bt!==null?At?k&&e.compressedTexSubImage2D(i.TEXTURE_2D,K,0,0,pt.width,pt.height,Bt,pt.data):e.compressedTexImage2D(i.TEXTURE_2D,K,xt,pt.width,pt.height,0,pt.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):At?k&&e.texSubImage2D(i.TEXTURE_2D,K,0,0,pt.width,pt.height,Bt,ct,pt.data):e.texImage2D(i.TEXTURE_2D,K,xt,pt.width,pt.height,0,Bt,ct,pt.data)}else if(P.isDataArrayTexture)if(At){if(Mt&&e.texStorage3D(i.TEXTURE_2D_ARRAY,tt,xt,_t.width,_t.height,_t.depth),k)if(P.layerUpdates.size>0){const K=Kc(_t.width,_t.height,P.format,P.type);for(const rt of P.layerUpdates){const ft=_t.data.subarray(rt*K/_t.data.BYTES_PER_ELEMENT,(rt+1)*K/_t.data.BYTES_PER_ELEMENT);e.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,rt,_t.width,_t.height,1,Bt,ct,ft)}P.clearLayerUpdates()}else e.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,0,_t.width,_t.height,_t.depth,Bt,ct,_t.data)}else e.texImage3D(i.TEXTURE_2D_ARRAY,0,xt,_t.width,_t.height,_t.depth,0,Bt,ct,_t.data);else if(P.isData3DTexture)At?(Mt&&e.texStorage3D(i.TEXTURE_3D,tt,xt,_t.width,_t.height,_t.depth),k&&e.texSubImage3D(i.TEXTURE_3D,0,0,0,0,_t.width,_t.height,_t.depth,Bt,ct,_t.data)):e.texImage3D(i.TEXTURE_3D,0,xt,_t.width,_t.height,_t.depth,0,Bt,ct,_t.data);else if(P.isFramebufferTexture){if(Mt)if(At)e.texStorage2D(i.TEXTURE_2D,tt,xt,_t.width,_t.height);else{let K=_t.width,rt=_t.height;for(let ft=0;ft<tt;ft++)e.texImage2D(i.TEXTURE_2D,ft,xt,K,rt,0,Bt,ct,null),K>>=1,rt>>=1}}else if(Pt.length>0){if(At&&Mt){const K=St(Pt[0]);e.texStorage2D(i.TEXTURE_2D,tt,xt,K.width,K.height)}for(let K=0,rt=Pt.length;K<rt;K++)pt=Pt[K],At?k&&e.texSubImage2D(i.TEXTURE_2D,K,0,0,Bt,ct,pt):e.texImage2D(i.TEXTURE_2D,K,xt,Bt,ct,pt);P.generateMipmaps=!1}else if(At){if(Mt){const K=St(_t);e.texStorage2D(i.TEXTURE_2D,tt,xt,K.width,K.height)}k&&e.texSubImage2D(i.TEXTURE_2D,0,0,0,Bt,ct,_t)}else e.texImage2D(i.TEXTURE_2D,0,xt,Bt,ct,_t);m(P)&&p(at),Dt.__version=ot.version,P.onUpdate&&P.onUpdate(P)}D.__version=P.version}function F(D,P,j){if(P.image.length!==6)return;const at=nt(D,P),dt=P.source;e.bindTexture(i.TEXTURE_CUBE_MAP,D.__webglTexture,i.TEXTURE0+j);const ot=n.get(dt);if(dt.version!==ot.__version||at===!0){e.activeTexture(i.TEXTURE0+j);const Dt=_e.getPrimaries(_e.workingColorSpace),Tt=P.colorSpace===Me?null:_e.getPrimaries(P.colorSpace),Ct=P.colorSpace===Me||Dt===Tt?i.NONE:i.BROWSER_DEFAULT_WEBGL;i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,P.flipY),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,P.premultiplyAlpha),i.pixelStorei(i.UNPACK_ALIGNMENT,P.unpackAlignment),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,Ct);const kt=P.isCompressedTexture||P.image[0].isCompressedTexture,_t=P.image[0]&&P.image[0].isDataTexture,Bt=[];for(let rt=0;rt<6;rt++)!kt&&!_t?Bt[rt]=v(P.image[rt],!0,s.maxCubemapSize):Bt[rt]=_t?P.image[rt].image:P.image[rt],Bt[rt]=Nt(P,Bt[rt]);const ct=Bt[0],xt=o.convert(P.format,P.colorSpace),pt=o.convert(P.type),Pt=M(P.internalFormat,xt,pt,P.colorSpace),At=P.isVideoTexture!==!0,Mt=ot.__version===void 0||at===!0,k=dt.dataReady;let tt=T(P,ct);J(i.TEXTURE_CUBE_MAP,P);let K;if(kt){At&&Mt&&e.texStorage2D(i.TEXTURE_CUBE_MAP,tt,Pt,ct.width,ct.height);for(let rt=0;rt<6;rt++){K=Bt[rt].mipmaps;for(let ft=0;ft<K.length;ft++){const mt=K[ft];P.format!==Mn?xt!==null?At?k&&e.compressedTexSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+rt,ft,0,0,mt.width,mt.height,xt,mt.data):e.compressedTexImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+rt,ft,Pt,mt.width,mt.height,0,mt.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):At?k&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+rt,ft,0,0,mt.width,mt.height,xt,pt,mt.data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+rt,ft,Pt,mt.width,mt.height,0,xt,pt,mt.data)}}}else{if(K=P.mipmaps,At&&Mt){K.length>0&&tt++;const rt=St(Bt[0]);e.texStorage2D(i.TEXTURE_CUBE_MAP,tt,Pt,rt.width,rt.height)}for(let rt=0;rt<6;rt++)if(_t){At?k&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+rt,0,0,0,Bt[rt].width,Bt[rt].height,xt,pt,Bt[rt].data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+rt,0,Pt,Bt[rt].width,Bt[rt].height,0,xt,pt,Bt[rt].data);for(let ft=0;ft<K.length;ft++){const It=K[ft].image[rt].image;At?k&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+rt,ft+1,0,0,It.width,It.height,xt,pt,It.data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+rt,ft+1,Pt,It.width,It.height,0,xt,pt,It.data)}}else{At?k&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+rt,0,0,0,xt,pt,Bt[rt]):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+rt,0,Pt,xt,pt,Bt[rt]);for(let ft=0;ft<K.length;ft++){const mt=K[ft];At?k&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+rt,ft+1,0,0,xt,pt,mt.image[rt]):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+rt,ft+1,Pt,xt,pt,mt.image[rt])}}}m(P)&&p(i.TEXTURE_CUBE_MAP),ot.__version=dt.version,P.onUpdate&&P.onUpdate(P)}D.__version=P.version}function O(D,P,j,at,dt,ot){const Dt=o.convert(j.format,j.colorSpace),Tt=o.convert(j.type),Ct=M(j.internalFormat,Dt,Tt,j.colorSpace),kt=n.get(P),_t=n.get(j);if(_t.__renderTarget=P,!kt.__hasExternalTextures){const Bt=Math.max(1,P.width>>ot),ct=Math.max(1,P.height>>ot);dt===i.TEXTURE_3D||dt===i.TEXTURE_2D_ARRAY?e.texImage3D(dt,ot,Ct,Bt,ct,P.depth,0,Dt,Tt,null):e.texImage2D(dt,ot,Ct,Bt,ct,0,Dt,Tt,null)}e.bindFramebuffer(i.FRAMEBUFFER,D),Et(P)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,at,dt,_t.__webglTexture,0,lt(P)):(dt===i.TEXTURE_2D||dt>=i.TEXTURE_CUBE_MAP_POSITIVE_X&&dt<=i.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&i.framebufferTexture2D(i.FRAMEBUFFER,at,dt,_t.__webglTexture,ot),e.bindFramebuffer(i.FRAMEBUFFER,null)}function G(D,P,j){if(i.bindRenderbuffer(i.RENDERBUFFER,D),P.depthBuffer){const at=P.depthTexture,dt=at&&at.isDepthTexture?at.type:null,ot=x(P.stencilBuffer,dt),Dt=P.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,Tt=lt(P);Et(P)?a.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,Tt,ot,P.width,P.height):j?i.renderbufferStorageMultisample(i.RENDERBUFFER,Tt,ot,P.width,P.height):i.renderbufferStorage(i.RENDERBUFFER,ot,P.width,P.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,Dt,i.RENDERBUFFER,D)}else{const at=P.textures;for(let dt=0;dt<at.length;dt++){const ot=at[dt],Dt=o.convert(ot.format,ot.colorSpace),Tt=o.convert(ot.type),Ct=M(ot.internalFormat,Dt,Tt,ot.colorSpace),kt=lt(P);j&&Et(P)===!1?i.renderbufferStorageMultisample(i.RENDERBUFFER,kt,Ct,P.width,P.height):Et(P)?a.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,kt,Ct,P.width,P.height):i.renderbufferStorage(i.RENDERBUFFER,Ct,P.width,P.height)}}i.bindRenderbuffer(i.RENDERBUFFER,null)}function Y(D,P){if(P&&P.isWebGLCubeRenderTarget)throw new Error("Depth Texture with cube render targets is not supported");if(e.bindFramebuffer(i.FRAMEBUFFER,D),!(P.depthTexture&&P.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");const at=n.get(P.depthTexture);at.__renderTarget=P,(!at.__webglTexture||P.depthTexture.image.width!==P.width||P.depthTexture.image.height!==P.height)&&(P.depthTexture.image.width=P.width,P.depthTexture.image.height=P.height,P.depthTexture.needsUpdate=!0),q(P.depthTexture,0);const dt=at.__webglTexture,ot=lt(P);if(P.depthTexture.format===gs)Et(P)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,i.DEPTH_ATTACHMENT,i.TEXTURE_2D,dt,0,ot):i.framebufferTexture2D(i.FRAMEBUFFER,i.DEPTH_ATTACHMENT,i.TEXTURE_2D,dt,0);else if(P.depthTexture.format===ws)Et(P)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,i.DEPTH_STENCIL_ATTACHMENT,i.TEXTURE_2D,dt,0,ot):i.framebufferTexture2D(i.FRAMEBUFFER,i.DEPTH_STENCIL_ATTACHMENT,i.TEXTURE_2D,dt,0);else throw new Error("Unknown depthTexture format")}function Z(D){const P=n.get(D),j=D.isWebGLCubeRenderTarget===!0;if(P.__boundDepthTexture!==D.depthTexture){const at=D.depthTexture;if(P.__depthDisposeCallback&&P.__depthDisposeCallback(),at){const dt=()=>{delete P.__boundDepthTexture,delete P.__depthDisposeCallback,at.removeEventListener("dispose",dt)};at.addEventListener("dispose",dt),P.__depthDisposeCallback=dt}P.__boundDepthTexture=at}if(D.depthTexture&&!P.__autoAllocateDepthBuffer){if(j)throw new Error("target.depthTexture not supported in Cube render targets");Y(P.__webglFramebuffer,D)}else if(j){P.__webglDepthbuffer=[];for(let at=0;at<6;at++)if(e.bindFramebuffer(i.FRAMEBUFFER,P.__webglFramebuffer[at]),P.__webglDepthbuffer[at]===void 0)P.__webglDepthbuffer[at]=i.createRenderbuffer(),G(P.__webglDepthbuffer[at],D,!1);else{const dt=D.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,ot=P.__webglDepthbuffer[at];i.bindRenderbuffer(i.RENDERBUFFER,ot),i.framebufferRenderbuffer(i.FRAMEBUFFER,dt,i.RENDERBUFFER,ot)}}else if(e.bindFramebuffer(i.FRAMEBUFFER,P.__webglFramebuffer),P.__webglDepthbuffer===void 0)P.__webglDepthbuffer=i.createRenderbuffer(),G(P.__webglDepthbuffer,D,!1);else{const at=D.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,dt=P.__webglDepthbuffer;i.bindRenderbuffer(i.RENDERBUFFER,dt),i.framebufferRenderbuffer(i.FRAMEBUFFER,at,i.RENDERBUFFER,dt)}e.bindFramebuffer(i.FRAMEBUFFER,null)}function $(D,P,j){const at=n.get(D);P!==void 0&&O(at.__webglFramebuffer,D,D.texture,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,0),j!==void 0&&Z(D)}function yt(D){const P=D.texture,j=n.get(D),at=n.get(P);D.addEventListener("dispose",E);const dt=D.textures,ot=D.isWebGLCubeRenderTarget===!0,Dt=dt.length>1;if(Dt||(at.__webglTexture===void 0&&(at.__webglTexture=i.createTexture()),at.__version=P.version,r.memory.textures++),ot){j.__webglFramebuffer=[];for(let Tt=0;Tt<6;Tt++)if(P.mipmaps&&P.mipmaps.length>0){j.__webglFramebuffer[Tt]=[];for(let Ct=0;Ct<P.mipmaps.length;Ct++)j.__webglFramebuffer[Tt][Ct]=i.createFramebuffer()}else j.__webglFramebuffer[Tt]=i.createFramebuffer()}else{if(P.mipmaps&&P.mipmaps.length>0){j.__webglFramebuffer=[];for(let Tt=0;Tt<P.mipmaps.length;Tt++)j.__webglFramebuffer[Tt]=i.createFramebuffer()}else j.__webglFramebuffer=i.createFramebuffer();if(Dt)for(let Tt=0,Ct=dt.length;Tt<Ct;Tt++){const kt=n.get(dt[Tt]);kt.__webglTexture===void 0&&(kt.__webglTexture=i.createTexture(),r.memory.textures++)}if(D.samples>0&&Et(D)===!1){j.__webglMultisampledFramebuffer=i.createFramebuffer(),j.__webglColorRenderbuffer=[],e.bindFramebuffer(i.FRAMEBUFFER,j.__webglMultisampledFramebuffer);for(let Tt=0;Tt<dt.length;Tt++){const Ct=dt[Tt];j.__webglColorRenderbuffer[Tt]=i.createRenderbuffer(),i.bindRenderbuffer(i.RENDERBUFFER,j.__webglColorRenderbuffer[Tt]);const kt=o.convert(Ct.format,Ct.colorSpace),_t=o.convert(Ct.type),Bt=M(Ct.internalFormat,kt,_t,Ct.colorSpace,D.isXRRenderTarget===!0),ct=lt(D);i.renderbufferStorageMultisample(i.RENDERBUFFER,ct,Bt,D.width,D.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+Tt,i.RENDERBUFFER,j.__webglColorRenderbuffer[Tt])}i.bindRenderbuffer(i.RENDERBUFFER,null),D.depthBuffer&&(j.__webglDepthRenderbuffer=i.createRenderbuffer(),G(j.__webglDepthRenderbuffer,D,!0)),e.bindFramebuffer(i.FRAMEBUFFER,null)}}if(ot){e.bindTexture(i.TEXTURE_CUBE_MAP,at.__webglTexture),J(i.TEXTURE_CUBE_MAP,P);for(let Tt=0;Tt<6;Tt++)if(P.mipmaps&&P.mipmaps.length>0)for(let Ct=0;Ct<P.mipmaps.length;Ct++)O(j.__webglFramebuffer[Tt][Ct],D,P,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+Tt,Ct);else O(j.__webglFramebuffer[Tt],D,P,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+Tt,0);m(P)&&p(i.TEXTURE_CUBE_MAP),e.unbindTexture()}else if(Dt){for(let Tt=0,Ct=dt.length;Tt<Ct;Tt++){const kt=dt[Tt],_t=n.get(kt);e.bindTexture(i.TEXTURE_2D,_t.__webglTexture),J(i.TEXTURE_2D,kt),O(j.__webglFramebuffer,D,kt,i.COLOR_ATTACHMENT0+Tt,i.TEXTURE_2D,0),m(kt)&&p(i.TEXTURE_2D)}e.unbindTexture()}else{let Tt=i.TEXTURE_2D;if((D.isWebGL3DRenderTarget||D.isWebGLArrayRenderTarget)&&(Tt=D.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),e.bindTexture(Tt,at.__webglTexture),J(Tt,P),P.mipmaps&&P.mipmaps.length>0)for(let Ct=0;Ct<P.mipmaps.length;Ct++)O(j.__webglFramebuffer[Ct],D,P,i.COLOR_ATTACHMENT0,Tt,Ct);else O(j.__webglFramebuffer,D,P,i.COLOR_ATTACHMENT0,Tt,0);m(P)&&p(Tt),e.unbindTexture()}D.depthBuffer&&Z(D)}function wt(D){const P=D.textures;for(let j=0,at=P.length;j<at;j++){const dt=P[j];if(m(dt)){const ot=S(D),Dt=n.get(dt).__webglTexture;e.bindTexture(ot,Dt),p(ot),e.unbindTexture()}}}const gt=[],B=[];function vt(D){if(D.samples>0){if(Et(D)===!1){const P=D.textures,j=D.width,at=D.height;let dt=i.COLOR_BUFFER_BIT;const ot=D.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,Dt=n.get(D),Tt=P.length>1;if(Tt)for(let Ct=0;Ct<P.length;Ct++)e.bindFramebuffer(i.FRAMEBUFFER,Dt.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+Ct,i.RENDERBUFFER,null),e.bindFramebuffer(i.FRAMEBUFFER,Dt.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+Ct,i.TEXTURE_2D,null,0);e.bindFramebuffer(i.READ_FRAMEBUFFER,Dt.__webglMultisampledFramebuffer),e.bindFramebuffer(i.DRAW_FRAMEBUFFER,Dt.__webglFramebuffer);for(let Ct=0;Ct<P.length;Ct++){if(D.resolveDepthBuffer&&(D.depthBuffer&&(dt|=i.DEPTH_BUFFER_BIT),D.stencilBuffer&&D.resolveStencilBuffer&&(dt|=i.STENCIL_BUFFER_BIT)),Tt){i.framebufferRenderbuffer(i.READ_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.RENDERBUFFER,Dt.__webglColorRenderbuffer[Ct]);const kt=n.get(P[Ct]).__webglTexture;i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,kt,0)}i.blitFramebuffer(0,0,j,at,0,0,j,at,dt,i.NEAREST),c===!0&&(gt.length=0,B.length=0,gt.push(i.COLOR_ATTACHMENT0+Ct),D.depthBuffer&&D.resolveDepthBuffer===!1&&(gt.push(ot),B.push(ot),i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,B)),i.invalidateFramebuffer(i.READ_FRAMEBUFFER,gt))}if(e.bindFramebuffer(i.READ_FRAMEBUFFER,null),e.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),Tt)for(let Ct=0;Ct<P.length;Ct++){e.bindFramebuffer(i.FRAMEBUFFER,Dt.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+Ct,i.RENDERBUFFER,Dt.__webglColorRenderbuffer[Ct]);const kt=n.get(P[Ct]).__webglTexture;e.bindFramebuffer(i.FRAMEBUFFER,Dt.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+Ct,i.TEXTURE_2D,kt,0)}e.bindFramebuffer(i.DRAW_FRAMEBUFFER,Dt.__webglMultisampledFramebuffer)}else if(D.depthBuffer&&D.resolveDepthBuffer===!1&&c){const P=D.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,[P])}}}function lt(D){return Math.min(s.maxSamples,D.samples)}function Et(D){const P=n.get(D);return D.samples>0&&t.has("WEBGL_multisampled_render_to_texture")===!0&&P.__useRenderToTexture!==!1}function bt(D){const P=r.render.frame;l.get(D)!==P&&(l.set(D,P),D.update())}function Nt(D,P){const j=D.colorSpace,at=D.format,dt=D.type;return D.isCompressedTexture===!0||D.isVideoTexture===!0||j!==Un&&j!==Me&&(_e.getTransfer(j)===Te?(at!==Mn||dt!==Jn)&&console.warn("THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):console.error("THREE.WebGLTextures: Unsupported texture color space:",j)),P}function St(D){return typeof HTMLImageElement<"u"&&D instanceof HTMLImageElement?(d.width=D.naturalWidth||D.width,d.height=D.naturalHeight||D.height):typeof VideoFrame<"u"&&D instanceof VideoFrame?(d.width=D.displayWidth,d.height=D.displayHeight):(d.width=D.width,d.height=D.height),d}this.allocateTextureUnit=L,this.resetTextureUnits=I,this.setTexture2D=q,this.setTexture2DArray=z,this.setTexture3D=W,this.setTextureCube=N,this.rebindTextures=$,this.setupRenderTarget=yt,this.updateRenderTargetMipmap=wt,this.updateMultisampleRenderTarget=vt,this.setupDepthRenderbuffer=Z,this.setupFrameBufferTexture=O,this.useMultisampledRTT=Et}function ug(i,t){function e(n,s=Me){let o;const r=_e.getTransfer(s);if(n===Jn)return i.UNSIGNED_BYTE;if(n===Ya)return i.UNSIGNED_SHORT_4_4_4_4;if(n===$a)return i.UNSIGNED_SHORT_5_5_5_1;if(n===Wl)return i.UNSIGNED_INT_5_9_9_9_REV;if(n===Hl)return i.BYTE;if(n===Gl)return i.SHORT;if(n===Qs)return i.UNSIGNED_SHORT;if(n===qa)return i.INT;if(n===Gi)return i.UNSIGNED_INT;if(n===Zn)return i.FLOAT;if(n===Sn)return i.HALF_FLOAT;if(n===Vl)return i.ALPHA;if(n===Xl)return i.RGB;if(n===Mn)return i.RGBA;if(n===ql)return i.LUMINANCE;if(n===Yl)return i.LUMINANCE_ALPHA;if(n===gs)return i.DEPTH_COMPONENT;if(n===ws)return i.DEPTH_STENCIL;if(n===Za)return i.RED;if(n===Ka)return i.RED_INTEGER;if(n===$l)return i.RG;if(n===Ja)return i.RG_INTEGER;if(n===ja)return i.RGBA_INTEGER;if(n===Bo||n===Oo||n===ko||n===zo)if(r===Te)if(o=t.get("WEBGL_compressed_texture_s3tc_srgb"),o!==null){if(n===Bo)return o.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===Oo)return o.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===ko)return o.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===zo)return o.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(o=t.get("WEBGL_compressed_texture_s3tc"),o!==null){if(n===Bo)return o.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===Oo)return o.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===ko)return o.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===zo)return o.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===la||n===ua||n===da||n===fa)if(o=t.get("WEBGL_compressed_texture_pvrtc"),o!==null){if(n===la)return o.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===ua)return o.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===da)return o.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===fa)return o.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===ha||n===pa||n===ma)if(o=t.get("WEBGL_compressed_texture_etc"),o!==null){if(n===ha||n===pa)return r===Te?o.COMPRESSED_SRGB8_ETC2:o.COMPRESSED_RGB8_ETC2;if(n===ma)return r===Te?o.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:o.COMPRESSED_RGBA8_ETC2_EAC}else return null;if(n===ga||n===va||n===xa||n===_a||n===Ma||n===Sa||n===ya||n===wa||n===ba||n===Ea||n===Ta||n===Aa||n===Ra||n===Ca)if(o=t.get("WEBGL_compressed_texture_astc"),o!==null){if(n===ga)return r===Te?o.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:o.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===va)return r===Te?o.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:o.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===xa)return r===Te?o.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:o.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===_a)return r===Te?o.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:o.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===Ma)return r===Te?o.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:o.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===Sa)return r===Te?o.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:o.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===ya)return r===Te?o.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:o.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===wa)return r===Te?o.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:o.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===ba)return r===Te?o.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:o.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===Ea)return r===Te?o.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:o.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===Ta)return r===Te?o.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:o.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===Aa)return r===Te?o.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:o.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===Ra)return r===Te?o.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:o.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===Ca)return r===Te?o.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:o.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===Ho||n===Pa||n===La)if(o=t.get("EXT_texture_compression_bptc"),o!==null){if(n===Ho)return r===Te?o.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:o.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===Pa)return o.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===La)return o.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===Zl||n===Da||n===Ia||n===Na)if(o=t.get("EXT_texture_compression_rgtc"),o!==null){if(n===Ho)return o.COMPRESSED_RED_RGTC1_EXT;if(n===Da)return o.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===Ia)return o.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===Na)return o.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===ys?i.UNSIGNED_INT_24_8:i[n]!==void 0?i[n]:null}return{convert:e}}const dg=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,fg=`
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

}`;class hg{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(t,e,n){if(this.texture===null){const s=new ln,o=t.properties.get(s);o.__webglTexture=e.texture,(e.depthNear!==n.depthNear||e.depthFar!==n.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=s}}getMesh(t){if(this.texture!==null&&this.mesh===null){const e=t.cameras[0].viewport,n=new rn({vertexShader:dg,fragmentShader:fg,uniforms:{depthColor:{value:this.texture},depthWidth:{value:e.z},depthHeight:{value:e.w}}});this.mesh=new et(new Xn(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}}class pg extends As{constructor(t,e){super();const n=this;let s=null,o=1,r=null,a="local-floor",c=1,d=null,l=null,u=null,f=null,h=null,g=null;const v=new hg,m=e.getContextAttributes();let p=null,S=null;const M=[],x=[],T=new Lt;let w=null;const E=new pn;E.viewport=new be;const C=new pn;C.viewport=new be;const b=[E,C],_=new Nf;let y=null,I=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(A){let F=M[A];return F===void 0&&(F=new Ir,M[A]=F),F.getTargetRaySpace()},this.getControllerGrip=function(A){let F=M[A];return F===void 0&&(F=new Ir,M[A]=F),F.getGripSpace()},this.getHand=function(A){let F=M[A];return F===void 0&&(F=new Ir,M[A]=F),F.getHandSpace()};function L(A){const F=x.indexOf(A.inputSource);if(F===-1)return;const O=M[F];O!==void 0&&(O.update(A.inputSource,A.frame,d||r),O.dispatchEvent({type:A.type,data:A.inputSource}))}function H(){s.removeEventListener("select",L),s.removeEventListener("selectstart",L),s.removeEventListener("selectend",L),s.removeEventListener("squeeze",L),s.removeEventListener("squeezestart",L),s.removeEventListener("squeezeend",L),s.removeEventListener("end",H),s.removeEventListener("inputsourceschange",q);for(let A=0;A<M.length;A++){const F=x[A];F!==null&&(x[A]=null,M[A].disconnect(F))}y=null,I=null,v.reset(),t.setRenderTarget(p),h=null,f=null,u=null,s=null,S=null,nt.stop(),n.isPresenting=!1,t.setPixelRatio(w),t.setSize(T.width,T.height,!1),n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(A){o=A,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(A){a=A,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return d||r},this.setReferenceSpace=function(A){d=A},this.getBaseLayer=function(){return f!==null?f:h},this.getBinding=function(){return u},this.getFrame=function(){return g},this.getSession=function(){return s},this.setSession=async function(A){if(s=A,s!==null){if(p=t.getRenderTarget(),s.addEventListener("select",L),s.addEventListener("selectstart",L),s.addEventListener("selectend",L),s.addEventListener("squeeze",L),s.addEventListener("squeezestart",L),s.addEventListener("squeezeend",L),s.addEventListener("end",H),s.addEventListener("inputsourceschange",q),m.xrCompatible!==!0&&await e.makeXRCompatible(),w=t.getPixelRatio(),t.getSize(T),typeof XRWebGLBinding<"u"&&"createProjectionLayer"in XRWebGLBinding.prototype){let O=null,G=null,Y=null;m.depth&&(Y=m.stencil?e.DEPTH24_STENCIL8:e.DEPTH_COMPONENT24,O=m.stencil?ws:gs,G=m.stencil?ys:Gi);const Z={colorFormat:e.RGBA8,depthFormat:Y,scaleFactor:o};u=new XRWebGLBinding(s,e),f=u.createProjectionLayer(Z),s.updateRenderState({layers:[f]}),t.setPixelRatio(1),t.setSize(f.textureWidth,f.textureHeight,!1),S=new jn(f.textureWidth,f.textureHeight,{format:Mn,type:Jn,depthTexture:new lu(f.textureWidth,f.textureHeight,G,void 0,void 0,void 0,void 0,void 0,void 0,O),stencilBuffer:m.stencil,colorSpace:t.outputColorSpace,samples:m.antialias?4:0,resolveDepthBuffer:f.ignoreDepthValues===!1,resolveStencilBuffer:f.ignoreDepthValues===!1})}else{const O={antialias:m.antialias,alpha:!0,depth:m.depth,stencil:m.stencil,framebufferScaleFactor:o};h=new XRWebGLLayer(s,e,O),s.updateRenderState({baseLayer:h}),t.setPixelRatio(1),t.setSize(h.framebufferWidth,h.framebufferHeight,!1),S=new jn(h.framebufferWidth,h.framebufferHeight,{format:Mn,type:Jn,colorSpace:t.outputColorSpace,stencilBuffer:m.stencil,resolveDepthBuffer:h.ignoreDepthValues===!1,resolveStencilBuffer:h.ignoreDepthValues===!1})}S.isXRRenderTarget=!0,this.setFoveation(c),d=null,r=await s.requestReferenceSpace(a),nt.setContext(s),nt.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return v.getDepthTexture()};function q(A){for(let F=0;F<A.removed.length;F++){const O=A.removed[F],G=x.indexOf(O);G>=0&&(x[G]=null,M[G].disconnect(O))}for(let F=0;F<A.added.length;F++){const O=A.added[F];let G=x.indexOf(O);if(G===-1){for(let Z=0;Z<M.length;Z++)if(Z>=x.length){x.push(O),G=Z;break}else if(x[Z]===null){x[Z]=O,G=Z;break}if(G===-1)break}const Y=M[G];Y&&Y.connect(O)}}const z=new R,W=new R;function N(A,F,O){z.setFromMatrixPosition(F.matrixWorld),W.setFromMatrixPosition(O.matrixWorld);const G=z.distanceTo(W),Y=F.projectionMatrix.elements,Z=O.projectionMatrix.elements,$=Y[14]/(Y[10]-1),yt=Y[14]/(Y[10]+1),wt=(Y[9]+1)/Y[5],gt=(Y[9]-1)/Y[5],B=(Y[8]-1)/Y[0],vt=(Z[8]+1)/Z[0],lt=$*B,Et=$*vt,bt=G/(-B+vt),Nt=bt*-B;if(F.matrixWorld.decompose(A.position,A.quaternion,A.scale),A.translateX(Nt),A.translateZ(bt),A.matrixWorld.compose(A.position,A.quaternion,A.scale),A.matrixWorldInverse.copy(A.matrixWorld).invert(),Y[10]===-1)A.projectionMatrix.copy(F.projectionMatrix),A.projectionMatrixInverse.copy(F.projectionMatrixInverse);else{const St=$+bt,D=yt+bt,P=lt-Nt,j=Et+(G-Nt),at=wt*yt/D*St,dt=gt*yt/D*St;A.projectionMatrix.makePerspective(P,j,at,dt,St,D),A.projectionMatrixInverse.copy(A.projectionMatrix).invert()}}function V(A,F){F===null?A.matrixWorld.copy(A.matrix):A.matrixWorld.multiplyMatrices(F.matrixWorld,A.matrix),A.matrixWorldInverse.copy(A.matrixWorld).invert()}this.updateCamera=function(A){if(s===null)return;let F=A.near,O=A.far;v.texture!==null&&(v.depthNear>0&&(F=v.depthNear),v.depthFar>0&&(O=v.depthFar)),_.near=C.near=E.near=F,_.far=C.far=E.far=O,(y!==_.near||I!==_.far)&&(s.updateRenderState({depthNear:_.near,depthFar:_.far}),y=_.near,I=_.far),E.layers.mask=A.layers.mask|2,C.layers.mask=A.layers.mask|4,_.layers.mask=E.layers.mask|C.layers.mask;const G=A.parent,Y=_.cameras;V(_,G);for(let Z=0;Z<Y.length;Z++)V(Y[Z],G);Y.length===2?N(_,E,C):_.projectionMatrix.copy(E.projectionMatrix),X(A,_,G)};function X(A,F,O){O===null?A.matrix.copy(F.matrixWorld):(A.matrix.copy(O.matrixWorld),A.matrix.invert(),A.matrix.multiply(F.matrixWorld)),A.matrix.decompose(A.position,A.quaternion,A.scale),A.updateMatrixWorld(!0),A.projectionMatrix.copy(F.projectionMatrix),A.projectionMatrixInverse.copy(F.projectionMatrixInverse),A.isPerspectiveCamera&&(A.fov=bs*2*Math.atan(1/A.projectionMatrix.elements[5]),A.zoom=1)}this.getCamera=function(){return _},this.getFoveation=function(){if(!(f===null&&h===null))return c},this.setFoveation=function(A){c=A,f!==null&&(f.fixedFoveation=A),h!==null&&h.fixedFoveation!==void 0&&(h.fixedFoveation=A)},this.hasDepthSensing=function(){return v.texture!==null},this.getDepthSensingMesh=function(){return v.getMesh(_)};let Q=null;function J(A,F){if(l=F.getViewerPose(d||r),g=F,l!==null){const O=l.views;h!==null&&(t.setRenderTargetFramebuffer(S,h.framebuffer),t.setRenderTarget(S));let G=!1;O.length!==_.cameras.length&&(_.cameras.length=0,G=!0);for(let $=0;$<O.length;$++){const yt=O[$];let wt=null;if(h!==null)wt=h.getViewport(yt);else{const B=u.getViewSubImage(f,yt);wt=B.viewport,$===0&&(t.setRenderTargetTextures(S,B.colorTexture,f.ignoreDepthValues?void 0:B.depthStencilTexture),t.setRenderTarget(S))}let gt=b[$];gt===void 0&&(gt=new pn,gt.layers.enable($),gt.viewport=new be,b[$]=gt),gt.matrix.fromArray(yt.transform.matrix),gt.matrix.decompose(gt.position,gt.quaternion,gt.scale),gt.projectionMatrix.fromArray(yt.projectionMatrix),gt.projectionMatrixInverse.copy(gt.projectionMatrix).invert(),gt.viewport.set(wt.x,wt.y,wt.width,wt.height),$===0&&(_.matrix.copy(gt.matrix),_.matrix.decompose(_.position,_.quaternion,_.scale)),G===!0&&_.cameras.push(gt)}const Y=s.enabledFeatures;if(Y&&Y.includes("depth-sensing")&&s.depthUsage=="gpu-optimized"&&u){const $=u.getDepthInformation(O[0]);$&&$.isValid&&$.texture&&v.init(t,$,s.renderState)}}for(let O=0;O<M.length;O++){const G=x[O],Y=M[O];G!==null&&Y!==void 0&&Y.update(G,F,d||r)}Q&&Q(A,F),F.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:F}),g=null}const nt=new fu;nt.setAnimationLoop(J),this.setAnimationLoop=function(A){Q=A},this.dispose=function(){}}}const Ii=new Oe,mg=new Vt;function gg(i,t){function e(m,p){m.matrixAutoUpdate===!0&&m.updateMatrix(),p.value.copy(m.matrix)}function n(m,p){p.color.getRGB(m.fogColor.value,su(i)),p.isFog?(m.fogNear.value=p.near,m.fogFar.value=p.far):p.isFogExp2&&(m.fogDensity.value=p.density)}function s(m,p,S,M,x){p.isMeshBasicMaterial||p.isMeshLambertMaterial?o(m,p):p.isMeshToonMaterial?(o(m,p),u(m,p)):p.isMeshPhongMaterial?(o(m,p),l(m,p)):p.isMeshStandardMaterial?(o(m,p),f(m,p),p.isMeshPhysicalMaterial&&h(m,p,x)):p.isMeshMatcapMaterial?(o(m,p),g(m,p)):p.isMeshDepthMaterial?o(m,p):p.isMeshDistanceMaterial?(o(m,p),v(m,p)):p.isMeshNormalMaterial?o(m,p):p.isLineBasicMaterial?(r(m,p),p.isLineDashedMaterial&&a(m,p)):p.isPointsMaterial?c(m,p,S,M):p.isSpriteMaterial?d(m,p):p.isShadowMaterial?(m.color.value.copy(p.color),m.opacity.value=p.opacity):p.isShaderMaterial&&(p.uniformsNeedUpdate=!1)}function o(m,p){m.opacity.value=p.opacity,p.color&&m.diffuse.value.copy(p.color),p.emissive&&m.emissive.value.copy(p.emissive).multiplyScalar(p.emissiveIntensity),p.map&&(m.map.value=p.map,e(p.map,m.mapTransform)),p.alphaMap&&(m.alphaMap.value=p.alphaMap,e(p.alphaMap,m.alphaMapTransform)),p.bumpMap&&(m.bumpMap.value=p.bumpMap,e(p.bumpMap,m.bumpMapTransform),m.bumpScale.value=p.bumpScale,p.side===cn&&(m.bumpScale.value*=-1)),p.normalMap&&(m.normalMap.value=p.normalMap,e(p.normalMap,m.normalMapTransform),m.normalScale.value.copy(p.normalScale),p.side===cn&&m.normalScale.value.negate()),p.displacementMap&&(m.displacementMap.value=p.displacementMap,e(p.displacementMap,m.displacementMapTransform),m.displacementScale.value=p.displacementScale,m.displacementBias.value=p.displacementBias),p.emissiveMap&&(m.emissiveMap.value=p.emissiveMap,e(p.emissiveMap,m.emissiveMapTransform)),p.specularMap&&(m.specularMap.value=p.specularMap,e(p.specularMap,m.specularMapTransform)),p.alphaTest>0&&(m.alphaTest.value=p.alphaTest);const S=t.get(p),M=S.envMap,x=S.envMapRotation;M&&(m.envMap.value=M,Ii.copy(x),Ii.x*=-1,Ii.y*=-1,Ii.z*=-1,M.isCubeTexture&&M.isRenderTargetTexture===!1&&(Ii.y*=-1,Ii.z*=-1),m.envMapRotation.value.setFromMatrix4(mg.makeRotationFromEuler(Ii)),m.flipEnvMap.value=M.isCubeTexture&&M.isRenderTargetTexture===!1?-1:1,m.reflectivity.value=p.reflectivity,m.ior.value=p.ior,m.refractionRatio.value=p.refractionRatio),p.lightMap&&(m.lightMap.value=p.lightMap,m.lightMapIntensity.value=p.lightMapIntensity,e(p.lightMap,m.lightMapTransform)),p.aoMap&&(m.aoMap.value=p.aoMap,m.aoMapIntensity.value=p.aoMapIntensity,e(p.aoMap,m.aoMapTransform))}function r(m,p){m.diffuse.value.copy(p.color),m.opacity.value=p.opacity,p.map&&(m.map.value=p.map,e(p.map,m.mapTransform))}function a(m,p){m.dashSize.value=p.dashSize,m.totalSize.value=p.dashSize+p.gapSize,m.scale.value=p.scale}function c(m,p,S,M){m.diffuse.value.copy(p.color),m.opacity.value=p.opacity,m.size.value=p.size*S,m.scale.value=M*.5,p.map&&(m.map.value=p.map,e(p.map,m.uvTransform)),p.alphaMap&&(m.alphaMap.value=p.alphaMap,e(p.alphaMap,m.alphaMapTransform)),p.alphaTest>0&&(m.alphaTest.value=p.alphaTest)}function d(m,p){m.diffuse.value.copy(p.color),m.opacity.value=p.opacity,m.rotation.value=p.rotation,p.map&&(m.map.value=p.map,e(p.map,m.mapTransform)),p.alphaMap&&(m.alphaMap.value=p.alphaMap,e(p.alphaMap,m.alphaMapTransform)),p.alphaTest>0&&(m.alphaTest.value=p.alphaTest)}function l(m,p){m.specular.value.copy(p.specular),m.shininess.value=Math.max(p.shininess,1e-4)}function u(m,p){p.gradientMap&&(m.gradientMap.value=p.gradientMap)}function f(m,p){m.metalness.value=p.metalness,p.metalnessMap&&(m.metalnessMap.value=p.metalnessMap,e(p.metalnessMap,m.metalnessMapTransform)),m.roughness.value=p.roughness,p.roughnessMap&&(m.roughnessMap.value=p.roughnessMap,e(p.roughnessMap,m.roughnessMapTransform)),p.envMap&&(m.envMapIntensity.value=p.envMapIntensity)}function h(m,p,S){m.ior.value=p.ior,p.sheen>0&&(m.sheenColor.value.copy(p.sheenColor).multiplyScalar(p.sheen),m.sheenRoughness.value=p.sheenRoughness,p.sheenColorMap&&(m.sheenColorMap.value=p.sheenColorMap,e(p.sheenColorMap,m.sheenColorMapTransform)),p.sheenRoughnessMap&&(m.sheenRoughnessMap.value=p.sheenRoughnessMap,e(p.sheenRoughnessMap,m.sheenRoughnessMapTransform))),p.clearcoat>0&&(m.clearcoat.value=p.clearcoat,m.clearcoatRoughness.value=p.clearcoatRoughness,p.clearcoatMap&&(m.clearcoatMap.value=p.clearcoatMap,e(p.clearcoatMap,m.clearcoatMapTransform)),p.clearcoatRoughnessMap&&(m.clearcoatRoughnessMap.value=p.clearcoatRoughnessMap,e(p.clearcoatRoughnessMap,m.clearcoatRoughnessMapTransform)),p.clearcoatNormalMap&&(m.clearcoatNormalMap.value=p.clearcoatNormalMap,e(p.clearcoatNormalMap,m.clearcoatNormalMapTransform),m.clearcoatNormalScale.value.copy(p.clearcoatNormalScale),p.side===cn&&m.clearcoatNormalScale.value.negate())),p.dispersion>0&&(m.dispersion.value=p.dispersion),p.iridescence>0&&(m.iridescence.value=p.iridescence,m.iridescenceIOR.value=p.iridescenceIOR,m.iridescenceThicknessMinimum.value=p.iridescenceThicknessRange[0],m.iridescenceThicknessMaximum.value=p.iridescenceThicknessRange[1],p.iridescenceMap&&(m.iridescenceMap.value=p.iridescenceMap,e(p.iridescenceMap,m.iridescenceMapTransform)),p.iridescenceThicknessMap&&(m.iridescenceThicknessMap.value=p.iridescenceThicknessMap,e(p.iridescenceThicknessMap,m.iridescenceThicknessMapTransform))),p.transmission>0&&(m.transmission.value=p.transmission,m.transmissionSamplerMap.value=S.texture,m.transmissionSamplerSize.value.set(S.width,S.height),p.transmissionMap&&(m.transmissionMap.value=p.transmissionMap,e(p.transmissionMap,m.transmissionMapTransform)),m.thickness.value=p.thickness,p.thicknessMap&&(m.thicknessMap.value=p.thicknessMap,e(p.thicknessMap,m.thicknessMapTransform)),m.attenuationDistance.value=p.attenuationDistance,m.attenuationColor.value.copy(p.attenuationColor)),p.anisotropy>0&&(m.anisotropyVector.value.set(p.anisotropy*Math.cos(p.anisotropyRotation),p.anisotropy*Math.sin(p.anisotropyRotation)),p.anisotropyMap&&(m.anisotropyMap.value=p.anisotropyMap,e(p.anisotropyMap,m.anisotropyMapTransform))),m.specularIntensity.value=p.specularIntensity,m.specularColor.value.copy(p.specularColor),p.specularColorMap&&(m.specularColorMap.value=p.specularColorMap,e(p.specularColorMap,m.specularColorMapTransform)),p.specularIntensityMap&&(m.specularIntensityMap.value=p.specularIntensityMap,e(p.specularIntensityMap,m.specularIntensityMapTransform))}function g(m,p){p.matcap&&(m.matcap.value=p.matcap)}function v(m,p){const S=t.get(p).light;m.referencePosition.value.setFromMatrixPosition(S.matrixWorld),m.nearDistance.value=S.shadow.camera.near,m.farDistance.value=S.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:s}}function vg(i,t,e,n){let s={},o={},r=[];const a=i.getParameter(i.MAX_UNIFORM_BUFFER_BINDINGS);function c(S,M){const x=M.program;n.uniformBlockBinding(S,x)}function d(S,M){let x=s[S.id];x===void 0&&(g(S),x=l(S),s[S.id]=x,S.addEventListener("dispose",m));const T=M.program;n.updateUBOMapping(S,T);const w=t.render.frame;o[S.id]!==w&&(f(S),o[S.id]=w)}function l(S){const M=u();S.__bindingPointIndex=M;const x=i.createBuffer(),T=S.__size,w=S.usage;return i.bindBuffer(i.UNIFORM_BUFFER,x),i.bufferData(i.UNIFORM_BUFFER,T,w),i.bindBuffer(i.UNIFORM_BUFFER,null),i.bindBufferBase(i.UNIFORM_BUFFER,M,x),x}function u(){for(let S=0;S<a;S++)if(r.indexOf(S)===-1)return r.push(S),S;return console.error("THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function f(S){const M=s[S.id],x=S.uniforms,T=S.__cache;i.bindBuffer(i.UNIFORM_BUFFER,M);for(let w=0,E=x.length;w<E;w++){const C=Array.isArray(x[w])?x[w]:[x[w]];for(let b=0,_=C.length;b<_;b++){const y=C[b];if(h(y,w,b,T)===!0){const I=y.__offset,L=Array.isArray(y.value)?y.value:[y.value];let H=0;for(let q=0;q<L.length;q++){const z=L[q],W=v(z);typeof z=="number"||typeof z=="boolean"?(y.__data[0]=z,i.bufferSubData(i.UNIFORM_BUFFER,I+H,y.__data)):z.isMatrix3?(y.__data[0]=z.elements[0],y.__data[1]=z.elements[1],y.__data[2]=z.elements[2],y.__data[3]=0,y.__data[4]=z.elements[3],y.__data[5]=z.elements[4],y.__data[6]=z.elements[5],y.__data[7]=0,y.__data[8]=z.elements[6],y.__data[9]=z.elements[7],y.__data[10]=z.elements[8],y.__data[11]=0):(z.toArray(y.__data,H),H+=W.storage/Float32Array.BYTES_PER_ELEMENT)}i.bufferSubData(i.UNIFORM_BUFFER,I,y.__data)}}}i.bindBuffer(i.UNIFORM_BUFFER,null)}function h(S,M,x,T){const w=S.value,E=M+"_"+x;if(T[E]===void 0)return typeof w=="number"||typeof w=="boolean"?T[E]=w:T[E]=w.clone(),!0;{const C=T[E];if(typeof w=="number"||typeof w=="boolean"){if(C!==w)return T[E]=w,!0}else if(C.equals(w)===!1)return C.copy(w),!0}return!1}function g(S){const M=S.uniforms;let x=0;const T=16;for(let E=0,C=M.length;E<C;E++){const b=Array.isArray(M[E])?M[E]:[M[E]];for(let _=0,y=b.length;_<y;_++){const I=b[_],L=Array.isArray(I.value)?I.value:[I.value];for(let H=0,q=L.length;H<q;H++){const z=L[H],W=v(z),N=x%T,V=N%W.boundary,X=N+V;x+=V,X!==0&&T-X<W.storage&&(x+=T-X),I.__data=new Float32Array(W.storage/Float32Array.BYTES_PER_ELEMENT),I.__offset=x,x+=W.storage}}}const w=x%T;return w>0&&(x+=T-w),S.__size=x,S.__cache={},this}function v(S){const M={boundary:0,storage:0};return typeof S=="number"||typeof S=="boolean"?(M.boundary=4,M.storage=4):S.isVector2?(M.boundary=8,M.storage=8):S.isVector3||S.isColor?(M.boundary=16,M.storage=12):S.isVector4?(M.boundary=16,M.storage=16):S.isMatrix3?(M.boundary=48,M.storage=48):S.isMatrix4?(M.boundary=64,M.storage=64):S.isTexture?console.warn("THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group."):console.warn("THREE.WebGLRenderer: Unsupported uniform value type.",S),M}function m(S){const M=S.target;M.removeEventListener("dispose",m);const x=r.indexOf(M.__bindingPointIndex);r.splice(x,1),i.deleteBuffer(s[M.id]),delete s[M.id],delete o[M.id]}function p(){for(const S in s)i.deleteBuffer(s[S]);r=[],s={},o={}}return{bind:c,update:d,dispose:p}}class xg{constructor(t={}){const{canvas:e=Ld(),context:n=null,depth:s=!0,stencil:o=!1,alpha:r=!1,antialias:a=!1,premultipliedAlpha:c=!0,preserveDrawingBuffer:d=!1,powerPreference:l="default",failIfMajorPerformanceCaveat:u=!1,reverseDepthBuffer:f=!1}=t;this.isWebGLRenderer=!0;let h;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");h=n.getContextAttributes().alpha}else h=r;const g=new Uint32Array(4),v=new Int32Array(4);let m=null,p=null;const S=[],M=[];this.domElement=e,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this._outputColorSpace=te,this.toneMapping=An,this.toneMappingExposure=1;const x=this;let T=!1,w=0,E=0,C=null,b=-1,_=null;const y=new be,I=new be;let L=null;const H=new Kt(0);let q=0,z=e.width,W=e.height,N=1,V=null,X=null;const Q=new be(0,0,z,W),J=new be(0,0,z,W);let nt=!1;const A=new sc;let F=!1,O=!1;this.transmissionResolutionScale=1;const G=new Vt,Y=new Vt,Z=new R,$=new be,yt={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0};let wt=!1;function gt(){return C===null?N:1}let B=n;function vt(U,it){return e.getContext(U,it)}try{const U={alpha:!0,depth:s,stencil:o,antialias:a,premultipliedAlpha:c,preserveDrawingBuffer:d,powerPreference:l,failIfMajorPerformanceCaveat:u};if("setAttribute"in e&&e.setAttribute("data-engine",`three.js r${Wa}`),e.addEventListener("webglcontextlost",rt,!1),e.addEventListener("webglcontextrestored",ft,!1),e.addEventListener("webglcontextcreationerror",mt,!1),B===null){const it="webgl2";if(B=vt(it,U),B===null)throw vt(it)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}}catch(U){throw console.error("THREE.WebGLRenderer: "+U.message),U}let lt,Et,bt,Nt,St,D,P,j,at,dt,ot,Dt,Tt,Ct,kt,_t,Bt,ct,xt,pt,Pt,At,Mt,k;function tt(){lt=new Rp(B),lt.init(),At=new ug(B,lt),Et=new Sp(B,lt,t,At),bt=new cg(B,lt),Et.reverseDepthBuffer&&f&&bt.buffers.depth.setReversed(!0),Nt=new Lp(B),St=new Zm,D=new lg(B,lt,bt,St,Et,At,Nt),P=new wp(x),j=new Ap(x),at=new Bf(B),Mt=new _p(B,at),dt=new Cp(B,at,Nt,Mt),ot=new Ip(B,dt,at,Nt),xt=new Dp(B,Et,D),_t=new yp(St),Dt=new $m(x,P,j,lt,Et,Mt,_t),Tt=new gg(x,St),Ct=new Jm,kt=new ig(lt),ct=new xp(x,P,j,bt,ot,h,c),Bt=new rg(x,ot,Et),k=new vg(B,Nt,Et,bt),pt=new Mp(B,lt,Nt),Pt=new Pp(B,lt,Nt),Nt.programs=Dt.programs,x.capabilities=Et,x.extensions=lt,x.properties=St,x.renderLists=Ct,x.shadowMap=Bt,x.state=bt,x.info=Nt}tt();const K=new pg(x,B);this.xr=K,this.getContext=function(){return B},this.getContextAttributes=function(){return B.getContextAttributes()},this.forceContextLoss=function(){const U=lt.get("WEBGL_lose_context");U&&U.loseContext()},this.forceContextRestore=function(){const U=lt.get("WEBGL_lose_context");U&&U.restoreContext()},this.getPixelRatio=function(){return N},this.setPixelRatio=function(U){U!==void 0&&(N=U,this.setSize(z,W,!1))},this.getSize=function(U){return U.set(z,W)},this.setSize=function(U,it,ut=!0){if(K.isPresenting){console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting.");return}z=U,W=it,e.width=Math.floor(U*N),e.height=Math.floor(it*N),ut===!0&&(e.style.width=U+"px",e.style.height=it+"px"),this.setViewport(0,0,U,it)},this.getDrawingBufferSize=function(U){return U.set(z*N,W*N).floor()},this.setDrawingBufferSize=function(U,it,ut){z=U,W=it,N=ut,e.width=Math.floor(U*ut),e.height=Math.floor(it*ut),this.setViewport(0,0,U,it)},this.getCurrentViewport=function(U){return U.copy(y)},this.getViewport=function(U){return U.copy(Q)},this.setViewport=function(U,it,ut,ht){U.isVector4?Q.set(U.x,U.y,U.z,U.w):Q.set(U,it,ut,ht),bt.viewport(y.copy(Q).multiplyScalar(N).round())},this.getScissor=function(U){return U.copy(J)},this.setScissor=function(U,it,ut,ht){U.isVector4?J.set(U.x,U.y,U.z,U.w):J.set(U,it,ut,ht),bt.scissor(I.copy(J).multiplyScalar(N).round())},this.getScissorTest=function(){return nt},this.setScissorTest=function(U){bt.setScissorTest(nt=U)},this.setOpaqueSort=function(U){V=U},this.setTransparentSort=function(U){X=U},this.getClearColor=function(U){return U.copy(ct.getClearColor())},this.setClearColor=function(){ct.setClearColor(...arguments)},this.getClearAlpha=function(){return ct.getClearAlpha()},this.setClearAlpha=function(){ct.setClearAlpha(...arguments)},this.clear=function(U=!0,it=!0,ut=!0){let ht=0;if(U){let st=!1;if(C!==null){const Ft=C.texture.format;st=Ft===ja||Ft===Ja||Ft===Ka}if(st){const Ft=C.texture.type,Ht=Ft===Jn||Ft===Gi||Ft===Qs||Ft===ys||Ft===Ya||Ft===$a,Wt=ct.getClearColor(),qt=ct.getClearAlpha(),oe=Wt.r,re=Wt.g,Jt=Wt.b;Ht?(g[0]=oe,g[1]=re,g[2]=Jt,g[3]=qt,B.clearBufferuiv(B.COLOR,0,g)):(v[0]=oe,v[1]=re,v[2]=Jt,v[3]=qt,B.clearBufferiv(B.COLOR,0,v))}else ht|=B.COLOR_BUFFER_BIT}it&&(ht|=B.DEPTH_BUFFER_BIT),ut&&(ht|=B.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),B.clear(ht)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){e.removeEventListener("webglcontextlost",rt,!1),e.removeEventListener("webglcontextrestored",ft,!1),e.removeEventListener("webglcontextcreationerror",mt,!1),ct.dispose(),Ct.dispose(),kt.dispose(),St.dispose(),P.dispose(),j.dispose(),ot.dispose(),Mt.dispose(),k.dispose(),Dt.dispose(),K.dispose(),K.removeEventListener("sessionstart",Pe),K.removeEventListener("sessionend",Ke),Ye.stop()};function rt(U){U.preventDefault(),console.log("THREE.WebGLRenderer: Context Lost."),T=!0}function ft(){console.log("THREE.WebGLRenderer: Context Restored."),T=!1;const U=Nt.autoReset,it=Bt.enabled,ut=Bt.autoUpdate,ht=Bt.needsUpdate,st=Bt.type;tt(),Nt.autoReset=U,Bt.enabled=it,Bt.autoUpdate=ut,Bt.needsUpdate=ht,Bt.type=st}function mt(U){console.error("THREE.WebGLRenderer: A WebGL context could not be created. Reason: ",U.statusMessage)}function It(U){const it=U.target;it.removeEventListener("dispose",It),Gt(it)}function Gt(U){ne(U),St.remove(U)}function ne(U){const it=St.get(U).programs;it!==void 0&&(it.forEach(function(ut){Dt.releaseProgram(ut)}),U.isShaderMaterial&&Dt.releaseShaderCache(U))}this.renderBufferDirect=function(U,it,ut,ht,st,Ft){it===null&&(it=yt);const Ht=st.isMesh&&st.matrixWorld.determinant()<0,Wt=mi(U,it,ut,ht,st);bt.setMaterial(ht,Ht);let qt=ut.index,oe=1;if(ht.wireframe===!0){if(qt=dt.getWireframeAttribute(ut),qt===void 0)return;oe=2}const re=ut.drawRange,Jt=ut.attributes.position;let ge=re.start*oe,ye=(re.start+re.count)*oe;Ft!==null&&(ge=Math.max(ge,Ft.start*oe),ye=Math.min(ye,(Ft.start+Ft.count)*oe)),qt!==null?(ge=Math.max(ge,0),ye=Math.min(ye,qt.count)):Jt!=null&&(ge=Math.max(ge,0),ye=Math.min(ye,Jt.count));const ze=ye-ge;if(ze<0||ze===1/0)return;Mt.setup(st,ht,Wt,ut,qt);let Ue,xe=pt;if(qt!==null&&(Ue=at.get(qt),xe=Pt,xe.setIndex(Ue)),st.isMesh)ht.wireframe===!0?(bt.setLineWidth(ht.wireframeLinewidth*gt()),xe.setMode(B.LINES)):xe.setMode(B.TRIANGLES);else if(st.isLine){let jt=ht.linewidth;jt===void 0&&(jt=1),bt.setLineWidth(jt*gt()),st.isLineSegments?xe.setMode(B.LINES):st.isLineLoop?xe.setMode(B.LINE_LOOP):xe.setMode(B.LINE_STRIP)}else st.isPoints?xe.setMode(B.POINTS):st.isSprite&&xe.setMode(B.TRIANGLES);if(st.isBatchedMesh)if(st._multiDrawInstances!==null)Fi("THREE.WebGLRenderer: renderMultiDrawInstances has been deprecated and will be removed in r184. Append to renderMultiDraw arguments and use indirection."),xe.renderMultiDrawInstances(st._multiDrawStarts,st._multiDrawCounts,st._multiDrawCount,st._multiDrawInstances);else if(lt.get("WEBGL_multi_draw"))xe.renderMultiDraw(st._multiDrawStarts,st._multiDrawCounts,st._multiDrawCount);else{const jt=st._multiDrawStarts,Je=st._multiDrawCounts,we=st._multiDrawCount,On=qt?at.get(qt).bytesPerElement:1,Xi=St.get(ht).currentProgram.getUniforms();for(let wn=0;wn<we;wn++)Xi.setValue(B,"_gl_DrawID",wn),xe.render(jt[wn]/On,Je[wn])}else if(st.isInstancedMesh)xe.renderInstances(ge,ze,st.count);else if(ut.isInstancedBufferGeometry){const jt=ut._maxInstanceCount!==void 0?ut._maxInstanceCount:1/0,Je=Math.min(ut.instanceCount,jt);xe.renderInstances(ge,ze,Je)}else xe.render(ge,ze)};function Xt(U,it,ut){U.transparent===!0&&U.side===on&&U.forceSinglePass===!1?(U.side=cn,U.needsUpdate=!0,Be(U,it,ut),U.side=hi,U.needsUpdate=!0,Be(U,it,ut),U.side=on):Be(U,it,ut)}this.compile=function(U,it,ut=null){ut===null&&(ut=U),p=kt.get(ut),p.init(it),M.push(p),ut.traverseVisible(function(st){st.isLight&&st.layers.test(it.layers)&&(p.pushLight(st),st.castShadow&&p.pushShadow(st))}),U!==ut&&U.traverseVisible(function(st){st.isLight&&st.layers.test(it.layers)&&(p.pushLight(st),st.castShadow&&p.pushShadow(st))}),p.setupLights();const ht=new Set;return U.traverse(function(st){if(!(st.isMesh||st.isPoints||st.isLine||st.isSprite))return;const Ft=st.material;if(Ft)if(Array.isArray(Ft))for(let Ht=0;Ht<Ft.length;Ht++){const Wt=Ft[Ht];Xt(Wt,ut,st),ht.add(Wt)}else Xt(Ft,ut,st),ht.add(Ft)}),p=M.pop(),ht},this.compileAsync=function(U,it,ut=null){const ht=this.compile(U,it,ut);return new Promise(st=>{function Ft(){if(ht.forEach(function(Ht){St.get(Ht).currentProgram.isReady()&&ht.delete(Ht)}),ht.size===0){st(U);return}setTimeout(Ft,10)}lt.get("KHR_parallel_shader_compile")!==null?Ft():setTimeout(Ft,10)})};let ue=null;function me(U){ue&&ue(U)}function Pe(){Ye.stop()}function Ke(){Ye.start()}const Ye=new fu;Ye.setAnimationLoop(me),typeof self<"u"&&Ye.setContext(self),this.setAnimationLoop=function(U){ue=U,K.setAnimationLoop(U),U===null?Ye.stop():Ye.start()},K.addEventListener("sessionstart",Pe),K.addEventListener("sessionend",Ke),this.render=function(U,it){if(it!==void 0&&it.isCamera!==!0){console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(T===!0)return;if(U.matrixWorldAutoUpdate===!0&&U.updateMatrixWorld(),it.parent===null&&it.matrixWorldAutoUpdate===!0&&it.updateMatrixWorld(),K.enabled===!0&&K.isPresenting===!0&&(K.cameraAutoUpdate===!0&&K.updateCamera(it),it=K.getCamera()),U.isScene===!0&&U.onBeforeRender(x,U,it,C),p=kt.get(U,M.length),p.init(it),M.push(p),Y.multiplyMatrices(it.projectionMatrix,it.matrixWorldInverse),A.setFromProjectionMatrix(Y),O=this.localClippingEnabled,F=_t.init(this.clippingPlanes,O),m=Ct.get(U,S.length),m.init(),S.push(m),K.enabled===!0&&K.isPresenting===!0){const Ft=x.xr.getDepthSensingMesh();Ft!==null&&yn(Ft,it,-1/0,x.sortObjects)}yn(U,it,0,x.sortObjects),m.finish(),x.sortObjects===!0&&m.sort(V,X),wt=K.enabled===!1||K.isPresenting===!1||K.hasDepthSensing()===!1,wt&&ct.addToRenderList(m,U),this.info.render.frame++,F===!0&&_t.beginShadows();const ut=p.state.shadowsArray;Bt.render(ut,U,it),F===!0&&_t.endShadows(),this.info.autoReset===!0&&this.info.reset();const ht=m.opaque,st=m.transmissive;if(p.setupLights(),it.isArrayCamera){const Ft=it.cameras;if(st.length>0)for(let Ht=0,Wt=Ft.length;Ht<Wt;Ht++){const qt=Ft[Ht];Bn(ht,st,U,qt)}wt&&ct.render(U);for(let Ht=0,Wt=Ft.length;Ht<Wt;Ht++){const qt=Ft[Ht];ei(m,U,qt,qt.viewport)}}else st.length>0&&Bn(ht,st,U,it),wt&&ct.render(U),ei(m,U,it);C!==null&&E===0&&(D.updateMultisampleRenderTarget(C),D.updateRenderTargetMipmap(C)),U.isScene===!0&&U.onAfterRender(x,U,it),Mt.resetDefaultState(),b=-1,_=null,M.pop(),M.length>0?(p=M[M.length-1],F===!0&&_t.setGlobalState(x.clippingPlanes,p.state.camera)):p=null,S.pop(),S.length>0?m=S[S.length-1]:m=null};function yn(U,it,ut,ht){if(U.visible===!1)return;if(U.layers.test(it.layers)){if(U.isGroup)ut=U.renderOrder;else if(U.isLOD)U.autoUpdate===!0&&U.update(it);else if(U.isLight)p.pushLight(U),U.castShadow&&p.pushShadow(U);else if(U.isSprite){if(!U.frustumCulled||A.intersectsSprite(U)){ht&&$.setFromMatrixPosition(U.matrixWorld).applyMatrix4(Y);const Ht=ot.update(U),Wt=U.material;Wt.visible&&m.push(U,Ht,Wt,ut,$.z,null)}}else if((U.isMesh||U.isLine||U.isPoints)&&(!U.frustumCulled||A.intersectsObject(U))){const Ht=ot.update(U),Wt=U.material;if(ht&&(U.boundingSphere!==void 0?(U.boundingSphere===null&&U.computeBoundingSphere(),$.copy(U.boundingSphere.center)):(Ht.boundingSphere===null&&Ht.computeBoundingSphere(),$.copy(Ht.boundingSphere.center)),$.applyMatrix4(U.matrixWorld).applyMatrix4(Y)),Array.isArray(Wt)){const qt=Ht.groups;for(let oe=0,re=qt.length;oe<re;oe++){const Jt=qt[oe],ge=Wt[Jt.materialIndex];ge&&ge.visible&&m.push(U,Ht,ge,ut,$.z,Jt)}}else Wt.visible&&m.push(U,Ht,Wt,ut,$.z,null)}}const Ft=U.children;for(let Ht=0,Wt=Ft.length;Ht<Wt;Ht++)yn(Ft[Ht],it,ut,ht)}function ei(U,it,ut,ht){const st=U.opaque,Ft=U.transmissive,Ht=U.transparent;p.setupLightsView(ut),F===!0&&_t.setGlobalState(x.clippingPlanes,ut),ht&&bt.viewport(y.copy(ht)),st.length>0&&ke(st,it,ut),Ft.length>0&&ke(Ft,it,ut),Ht.length>0&&ke(Ht,it,ut),bt.buffers.depth.setTest(!0),bt.buffers.depth.setMask(!0),bt.buffers.color.setMask(!0),bt.setPolygonOffset(!1)}function Bn(U,it,ut,ht){if((ut.isScene===!0?ut.overrideMaterial:null)!==null)return;p.state.transmissionRenderTarget[ht.id]===void 0&&(p.state.transmissionRenderTarget[ht.id]=new jn(1,1,{generateMipmaps:!0,type:lt.has("EXT_color_buffer_half_float")||lt.has("EXT_color_buffer_float")?Sn:Jn,minFilter:li,samples:4,stencilBuffer:o,resolveDepthBuffer:!1,resolveStencilBuffer:!1,colorSpace:_e.workingColorSpace}));const Ft=p.state.transmissionRenderTarget[ht.id],Ht=ht.viewport||y;Ft.setSize(Ht.z*x.transmissionResolutionScale,Ht.w*x.transmissionResolutionScale);const Wt=x.getRenderTarget();x.setRenderTarget(Ft),x.getClearColor(H),q=x.getClearAlpha(),q<1&&x.setClearColor(16777215,.5),x.clear(),wt&&ct.render(ut);const qt=x.toneMapping;x.toneMapping=An;const oe=ht.viewport;if(ht.viewport!==void 0&&(ht.viewport=void 0),p.setupLightsView(ht),F===!0&&_t.setGlobalState(x.clippingPlanes,ht),ke(U,ut,ht),D.updateMultisampleRenderTarget(Ft),D.updateRenderTargetMipmap(Ft),lt.has("WEBGL_multisampled_render_to_texture")===!1){let re=!1;for(let Jt=0,ge=it.length;Jt<ge;Jt++){const ye=it[Jt],ze=ye.object,Ue=ye.geometry,xe=ye.material,jt=ye.group;if(xe.side===on&&ze.layers.test(ht.layers)){const Je=xe.side;xe.side=cn,xe.needsUpdate=!0,Rn(ze,ut,ht,Ue,xe,jt),xe.side=Je,xe.needsUpdate=!0,re=!0}}re===!0&&(D.updateMultisampleRenderTarget(Ft),D.updateRenderTargetMipmap(Ft))}x.setRenderTarget(Wt),x.setClearColor(H,q),oe!==void 0&&(ht.viewport=oe),x.toneMapping=qt}function ke(U,it,ut){const ht=it.isScene===!0?it.overrideMaterial:null;for(let st=0,Ft=U.length;st<Ft;st++){const Ht=U[st],Wt=Ht.object,qt=Ht.geometry,oe=ht===null?Ht.material:ht,re=Ht.group;Wt.layers.test(ut.layers)&&Rn(Wt,it,ut,qt,oe,re)}}function Rn(U,it,ut,ht,st,Ft){U.onBeforeRender(x,it,ut,ht,st,Ft),U.modelViewMatrix.multiplyMatrices(ut.matrixWorldInverse,U.matrixWorld),U.normalMatrix.getNormalMatrix(U.modelViewMatrix),st.onBeforeRender(x,it,ut,ht,U,Ft),st.transparent===!0&&st.side===on&&st.forceSinglePass===!1?(st.side=cn,st.needsUpdate=!0,x.renderBufferDirect(ut,it,ht,st,U,Ft),st.side=hi,st.needsUpdate=!0,x.renderBufferDirect(ut,it,ht,st,U,Ft),st.side=on):x.renderBufferDirect(ut,it,ht,st,U,Ft),U.onAfterRender(x,it,ut,ht,st,Ft)}function Be(U,it,ut){it.isScene!==!0&&(it=yt);const ht=St.get(U),st=p.state.lights,Ft=p.state.shadowsArray,Ht=st.state.version,Wt=Dt.getParameters(U,st.state,Ft,it,ut),qt=Dt.getProgramCacheKey(Wt);let oe=ht.programs;ht.environment=U.isMeshStandardMaterial?it.environment:null,ht.fog=it.fog,ht.envMap=(U.isMeshStandardMaterial?j:P).get(U.envMap||ht.environment),ht.envMapRotation=ht.environment!==null&&U.envMap===null?it.environmentRotation:U.envMapRotation,oe===void 0&&(U.addEventListener("dispose",It),oe=new Map,ht.programs=oe);let re=oe.get(qt);if(re!==void 0){if(ht.currentProgram===re&&ht.lightsStateVersion===Ht)return Qe(U,Wt),re}else Wt.uniforms=Dt.getUniforms(U),U.onBeforeCompile(Wt,x),re=Dt.acquireProgram(Wt,qt),oe.set(qt,re),ht.uniforms=Wt.uniforms;const Jt=ht.uniforms;return(!U.isShaderMaterial&&!U.isRawShaderMaterial||U.clipping===!0)&&(Jt.clippingPlanes=_t.uniform),Qe(U,Wt),ht.needsLights=ur(U),ht.lightsStateVersion=Ht,ht.needsLights&&(Jt.ambientLightColor.value=st.state.ambient,Jt.lightProbe.value=st.state.probe,Jt.directionalLights.value=st.state.directional,Jt.directionalLightShadows.value=st.state.directionalShadow,Jt.spotLights.value=st.state.spot,Jt.spotLightShadows.value=st.state.spotShadow,Jt.rectAreaLights.value=st.state.rectArea,Jt.ltc_1.value=st.state.rectAreaLTC1,Jt.ltc_2.value=st.state.rectAreaLTC2,Jt.pointLights.value=st.state.point,Jt.pointLightShadows.value=st.state.pointShadow,Jt.hemisphereLights.value=st.state.hemi,Jt.directionalShadowMap.value=st.state.directionalShadowMap,Jt.directionalShadowMatrix.value=st.state.directionalShadowMatrix,Jt.spotShadowMap.value=st.state.spotShadowMap,Jt.spotLightMatrix.value=st.state.spotLightMatrix,Jt.spotLightMap.value=st.state.spotLightMap,Jt.pointShadowMap.value=st.state.pointShadowMap,Jt.pointShadowMatrix.value=st.state.pointShadowMatrix),ht.currentProgram=re,ht.uniformsList=null,re}function je(U){if(U.uniformsList===null){const it=U.currentProgram.getUniforms();U.uniformsList=Wo.seqWithValue(it.seq,U.uniforms)}return U.uniformsList}function Qe(U,it){const ut=St.get(U);ut.outputColorSpace=it.outputColorSpace,ut.batching=it.batching,ut.batchingColor=it.batchingColor,ut.instancing=it.instancing,ut.instancingColor=it.instancingColor,ut.instancingMorph=it.instancingMorph,ut.skinning=it.skinning,ut.morphTargets=it.morphTargets,ut.morphNormals=it.morphNormals,ut.morphColors=it.morphColors,ut.morphTargetsCount=it.morphTargetsCount,ut.numClippingPlanes=it.numClippingPlanes,ut.numIntersection=it.numClipIntersection,ut.vertexAlphas=it.vertexAlphas,ut.vertexTangents=it.vertexTangents,ut.toneMapping=it.toneMapping}function mi(U,it,ut,ht,st){it.isScene!==!0&&(it=yt),D.resetTextureUnits();const Ft=it.fog,Ht=ht.isMeshStandardMaterial?it.environment:null,Wt=C===null?x.outputColorSpace:C.isXRRenderTarget===!0?C.texture.colorSpace:Un,qt=(ht.isMeshStandardMaterial?j:P).get(ht.envMap||Ht),oe=ht.vertexColors===!0&&!!ut.attributes.color&&ut.attributes.color.itemSize===4,re=!!ut.attributes.tangent&&(!!ht.normalMap||ht.anisotropy>0),Jt=!!ut.morphAttributes.position,ge=!!ut.morphAttributes.normal,ye=!!ut.morphAttributes.color;let ze=An;ht.toneMapped&&(C===null||C.isXRRenderTarget===!0)&&(ze=x.toneMapping);const Ue=ut.morphAttributes.position||ut.morphAttributes.normal||ut.morphAttributes.color,xe=Ue!==void 0?Ue.length:0,jt=St.get(ht),Je=p.state.lights;if(F===!0&&(O===!0||U!==_)){const dn=U===_&&ht.id===b;_t.setState(ht,U,dn)}let we=!1;ht.version===jt.__version?(jt.needsLights&&jt.lightsStateVersion!==Je.state.version||jt.outputColorSpace!==Wt||st.isBatchedMesh&&jt.batching===!1||!st.isBatchedMesh&&jt.batching===!0||st.isBatchedMesh&&jt.batchingColor===!0&&st.colorTexture===null||st.isBatchedMesh&&jt.batchingColor===!1&&st.colorTexture!==null||st.isInstancedMesh&&jt.instancing===!1||!st.isInstancedMesh&&jt.instancing===!0||st.isSkinnedMesh&&jt.skinning===!1||!st.isSkinnedMesh&&jt.skinning===!0||st.isInstancedMesh&&jt.instancingColor===!0&&st.instanceColor===null||st.isInstancedMesh&&jt.instancingColor===!1&&st.instanceColor!==null||st.isInstancedMesh&&jt.instancingMorph===!0&&st.morphTexture===null||st.isInstancedMesh&&jt.instancingMorph===!1&&st.morphTexture!==null||jt.envMap!==qt||ht.fog===!0&&jt.fog!==Ft||jt.numClippingPlanes!==void 0&&(jt.numClippingPlanes!==_t.numPlanes||jt.numIntersection!==_t.numIntersection)||jt.vertexAlphas!==oe||jt.vertexTangents!==re||jt.morphTargets!==Jt||jt.morphNormals!==ge||jt.morphColors!==ye||jt.toneMapping!==ze||jt.morphTargetsCount!==xe)&&(we=!0):(we=!0,jt.__version=ht.version);let On=jt.currentProgram;we===!0&&(On=Be(ht,it,st));let Xi=!1,wn=!1,Ls=!1;const De=On.getUniforms(),Cn=jt.uniforms;if(bt.useProgram(On.program)&&(Xi=!0,wn=!0,Ls=!0),ht.id!==b&&(b=ht.id,wn=!0),Xi||_!==U){bt.buffers.depth.getReversed()?(G.copy(U.projectionMatrix),Id(G),Nd(G),De.setValue(B,"projectionMatrix",G)):De.setValue(B,"projectionMatrix",U.projectionMatrix),De.setValue(B,"viewMatrix",U.matrixWorldInverse);const gn=De.map.cameraPosition;gn!==void 0&&gn.setValue(B,Z.setFromMatrixPosition(U.matrixWorld)),Et.logarithmicDepthBuffer&&De.setValue(B,"logDepthBufFC",2/(Math.log(U.far+1)/Math.LN2)),(ht.isMeshPhongMaterial||ht.isMeshToonMaterial||ht.isMeshLambertMaterial||ht.isMeshBasicMaterial||ht.isMeshStandardMaterial||ht.isShaderMaterial)&&De.setValue(B,"isOrthographic",U.isOrthographicCamera===!0),_!==U&&(_=U,wn=!0,Ls=!0)}if(st.isSkinnedMesh){De.setOptional(B,st,"bindMatrix"),De.setOptional(B,st,"bindMatrixInverse");const dn=st.skeleton;dn&&(dn.boneTexture===null&&dn.computeBoneTexture(),De.setValue(B,"boneTexture",dn.boneTexture,D))}st.isBatchedMesh&&(De.setOptional(B,st,"batchingTexture"),De.setValue(B,"batchingTexture",st._matricesTexture,D),De.setOptional(B,st,"batchingIdTexture"),De.setValue(B,"batchingIdTexture",st._indirectTexture,D),De.setOptional(B,st,"batchingColorTexture"),st._colorsTexture!==null&&De.setValue(B,"batchingColorTexture",st._colorsTexture,D));const Pn=ut.morphAttributes;if((Pn.position!==void 0||Pn.normal!==void 0||Pn.color!==void 0)&&xt.update(st,ut,On),(wn||jt.receiveShadow!==st.receiveShadow)&&(jt.receiveShadow=st.receiveShadow,De.setValue(B,"receiveShadow",st.receiveShadow)),ht.isMeshGouraudMaterial&&ht.envMap!==null&&(Cn.envMap.value=qt,Cn.flipEnvMap.value=qt.isCubeTexture&&qt.isRenderTargetTexture===!1?-1:1),ht.isMeshStandardMaterial&&ht.envMap===null&&it.environment!==null&&(Cn.envMapIntensity.value=it.environmentIntensity),wn&&(De.setValue(B,"toneMappingExposure",x.toneMappingExposure),jt.needsLights&&qn(Cn,Ls),Ft&&ht.fog===!0&&Tt.refreshFogUniforms(Cn,Ft),Tt.refreshMaterialUniforms(Cn,ht,N,W,p.state.transmissionRenderTarget[U.id]),Wo.upload(B,je(jt),Cn,D)),ht.isShaderMaterial&&ht.uniformsNeedUpdate===!0&&(Wo.upload(B,je(jt),Cn,D),ht.uniformsNeedUpdate=!1),ht.isSpriteMaterial&&De.setValue(B,"center",st.center),De.setValue(B,"modelViewMatrix",st.modelViewMatrix),De.setValue(B,"normalMatrix",st.normalMatrix),De.setValue(B,"modelMatrix",st.matrixWorld),ht.isShaderMaterial||ht.isRawShaderMaterial){const dn=ht.uniformsGroups;for(let gn=0,dr=dn.length;gn<dr;gn++){const Ai=dn[gn];k.update(Ai,On),k.bind(Ai,On)}}return On}function qn(U,it){U.ambientLightColor.needsUpdate=it,U.lightProbe.needsUpdate=it,U.directionalLights.needsUpdate=it,U.directionalLightShadows.needsUpdate=it,U.pointLights.needsUpdate=it,U.pointLightShadows.needsUpdate=it,U.spotLights.needsUpdate=it,U.spotLightShadows.needsUpdate=it,U.rectAreaLights.needsUpdate=it,U.hemisphereLights.needsUpdate=it}function ur(U){return U.isMeshLambertMaterial||U.isMeshToonMaterial||U.isMeshPhongMaterial||U.isMeshStandardMaterial||U.isShadowMaterial||U.isShaderMaterial&&U.lights===!0}this.getActiveCubeFace=function(){return w},this.getActiveMipmapLevel=function(){return E},this.getRenderTarget=function(){return C},this.setRenderTargetTextures=function(U,it,ut){St.get(U.texture).__webglTexture=it,St.get(U.depthTexture).__webglTexture=ut;const ht=St.get(U);ht.__hasExternalTextures=!0,ht.__autoAllocateDepthBuffer=ut===void 0,ht.__autoAllocateDepthBuffer||lt.has("WEBGL_multisampled_render_to_texture")===!0&&(console.warn("THREE.WebGLRenderer: Render-to-texture extension was disabled because an external texture was provided"),ht.__useRenderToTexture=!1)},this.setRenderTargetFramebuffer=function(U,it){const ut=St.get(U);ut.__webglFramebuffer=it,ut.__useDefaultFramebuffer=it===void 0};const Ru=B.createFramebuffer();this.setRenderTarget=function(U,it=0,ut=0){C=U,w=it,E=ut;let ht=!0,st=null,Ft=!1,Ht=!1;if(U){const qt=St.get(U);if(qt.__useDefaultFramebuffer!==void 0)bt.bindFramebuffer(B.FRAMEBUFFER,null),ht=!1;else if(qt.__webglFramebuffer===void 0)D.setupRenderTarget(U);else if(qt.__hasExternalTextures)D.rebindTextures(U,St.get(U.texture).__webglTexture,St.get(U.depthTexture).__webglTexture);else if(U.depthBuffer){const Jt=U.depthTexture;if(qt.__boundDepthTexture!==Jt){if(Jt!==null&&St.has(Jt)&&(U.width!==Jt.image.width||U.height!==Jt.image.height))throw new Error("WebGLRenderTarget: Attached DepthTexture is initialized to the incorrect size.");D.setupDepthRenderbuffer(U)}}const oe=U.texture;(oe.isData3DTexture||oe.isDataArrayTexture||oe.isCompressedArrayTexture)&&(Ht=!0);const re=St.get(U).__webglFramebuffer;U.isWebGLCubeRenderTarget?(Array.isArray(re[it])?st=re[it][ut]:st=re[it],Ft=!0):U.samples>0&&D.useMultisampledRTT(U)===!1?st=St.get(U).__webglMultisampledFramebuffer:Array.isArray(re)?st=re[ut]:st=re,y.copy(U.viewport),I.copy(U.scissor),L=U.scissorTest}else y.copy(Q).multiplyScalar(N).floor(),I.copy(J).multiplyScalar(N).floor(),L=nt;if(ut!==0&&(st=Ru),bt.bindFramebuffer(B.FRAMEBUFFER,st)&&ht&&bt.drawBuffers(U,st),bt.viewport(y),bt.scissor(I),bt.setScissorTest(L),Ft){const qt=St.get(U.texture);B.framebufferTexture2D(B.FRAMEBUFFER,B.COLOR_ATTACHMENT0,B.TEXTURE_CUBE_MAP_POSITIVE_X+it,qt.__webglTexture,ut)}else if(Ht){const qt=St.get(U.texture),oe=it;B.framebufferTextureLayer(B.FRAMEBUFFER,B.COLOR_ATTACHMENT0,qt.__webglTexture,ut,oe)}else if(U!==null&&ut!==0){const qt=St.get(U.texture);B.framebufferTexture2D(B.FRAMEBUFFER,B.COLOR_ATTACHMENT0,B.TEXTURE_2D,qt.__webglTexture,ut)}b=-1},this.readRenderTargetPixels=function(U,it,ut,ht,st,Ft,Ht){if(!(U&&U.isWebGLRenderTarget)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Wt=St.get(U).__webglFramebuffer;if(U.isWebGLCubeRenderTarget&&Ht!==void 0&&(Wt=Wt[Ht]),Wt){bt.bindFramebuffer(B.FRAMEBUFFER,Wt);try{const qt=U.texture,oe=qt.format,re=qt.type;if(!Et.textureFormatReadable(oe)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(!Et.textureTypeReadable(re)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}it>=0&&it<=U.width-ht&&ut>=0&&ut<=U.height-st&&B.readPixels(it,ut,ht,st,At.convert(oe),At.convert(re),Ft)}finally{const qt=C!==null?St.get(C).__webglFramebuffer:null;bt.bindFramebuffer(B.FRAMEBUFFER,qt)}}},this.readRenderTargetPixelsAsync=async function(U,it,ut,ht,st,Ft,Ht){if(!(U&&U.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let Wt=St.get(U).__webglFramebuffer;if(U.isWebGLCubeRenderTarget&&Ht!==void 0&&(Wt=Wt[Ht]),Wt){const qt=U.texture,oe=qt.format,re=qt.type;if(!Et.textureFormatReadable(oe))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(!Et.textureTypeReadable(re))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");if(it>=0&&it<=U.width-ht&&ut>=0&&ut<=U.height-st){bt.bindFramebuffer(B.FRAMEBUFFER,Wt);const Jt=B.createBuffer();B.bindBuffer(B.PIXEL_PACK_BUFFER,Jt),B.bufferData(B.PIXEL_PACK_BUFFER,Ft.byteLength,B.STREAM_READ),B.readPixels(it,ut,ht,st,At.convert(oe),At.convert(re),0);const ge=C!==null?St.get(C).__webglFramebuffer:null;bt.bindFramebuffer(B.FRAMEBUFFER,ge);const ye=B.fenceSync(B.SYNC_GPU_COMMANDS_COMPLETE,0);return B.flush(),await Dd(B,ye,4),B.bindBuffer(B.PIXEL_PACK_BUFFER,Jt),B.getBufferSubData(B.PIXEL_PACK_BUFFER,0,Ft),B.deleteBuffer(Jt),B.deleteSync(ye),Ft}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")}},this.copyFramebufferToTexture=function(U,it=null,ut=0){U.isTexture!==!0&&(Fi("WebGLRenderer: copyFramebufferToTexture function signature has changed."),it=arguments[0]||null,U=arguments[1]);const ht=Math.pow(2,-ut),st=Math.floor(U.image.width*ht),Ft=Math.floor(U.image.height*ht),Ht=it!==null?it.x:0,Wt=it!==null?it.y:0;D.setTexture2D(U,0),B.copyTexSubImage2D(B.TEXTURE_2D,ut,0,0,Ht,Wt,st,Ft),bt.unbindTexture()};const Cu=B.createFramebuffer(),Pu=B.createFramebuffer();this.copyTextureToTexture=function(U,it,ut=null,ht=null,st=0,Ft=null){U.isTexture!==!0&&(Fi("WebGLRenderer: copyTextureToTexture function signature has changed."),ht=arguments[0]||null,U=arguments[1],it=arguments[2],Ft=arguments[3]||0,ut=null),Ft===null&&(st!==0?(Fi("WebGLRenderer: copyTextureToTexture function signature has changed to support src and dst mipmap levels."),Ft=st,st=0):Ft=0);let Ht,Wt,qt,oe,re,Jt,ge,ye,ze;const Ue=U.isCompressedTexture?U.mipmaps[Ft]:U.image;if(ut!==null)Ht=ut.max.x-ut.min.x,Wt=ut.max.y-ut.min.y,qt=ut.isBox3?ut.max.z-ut.min.z:1,oe=ut.min.x,re=ut.min.y,Jt=ut.isBox3?ut.min.z:0;else{const Pn=Math.pow(2,-st);Ht=Math.floor(Ue.width*Pn),Wt=Math.floor(Ue.height*Pn),U.isDataArrayTexture?qt=Ue.depth:U.isData3DTexture?qt=Math.floor(Ue.depth*Pn):qt=1,oe=0,re=0,Jt=0}ht!==null?(ge=ht.x,ye=ht.y,ze=ht.z):(ge=0,ye=0,ze=0);const xe=At.convert(it.format),jt=At.convert(it.type);let Je;it.isData3DTexture?(D.setTexture3D(it,0),Je=B.TEXTURE_3D):it.isDataArrayTexture||it.isCompressedArrayTexture?(D.setTexture2DArray(it,0),Je=B.TEXTURE_2D_ARRAY):(D.setTexture2D(it,0),Je=B.TEXTURE_2D),B.pixelStorei(B.UNPACK_FLIP_Y_WEBGL,it.flipY),B.pixelStorei(B.UNPACK_PREMULTIPLY_ALPHA_WEBGL,it.premultiplyAlpha),B.pixelStorei(B.UNPACK_ALIGNMENT,it.unpackAlignment);const we=B.getParameter(B.UNPACK_ROW_LENGTH),On=B.getParameter(B.UNPACK_IMAGE_HEIGHT),Xi=B.getParameter(B.UNPACK_SKIP_PIXELS),wn=B.getParameter(B.UNPACK_SKIP_ROWS),Ls=B.getParameter(B.UNPACK_SKIP_IMAGES);B.pixelStorei(B.UNPACK_ROW_LENGTH,Ue.width),B.pixelStorei(B.UNPACK_IMAGE_HEIGHT,Ue.height),B.pixelStorei(B.UNPACK_SKIP_PIXELS,oe),B.pixelStorei(B.UNPACK_SKIP_ROWS,re),B.pixelStorei(B.UNPACK_SKIP_IMAGES,Jt);const De=U.isDataArrayTexture||U.isData3DTexture,Cn=it.isDataArrayTexture||it.isData3DTexture;if(U.isDepthTexture){const Pn=St.get(U),dn=St.get(it),gn=St.get(Pn.__renderTarget),dr=St.get(dn.__renderTarget);bt.bindFramebuffer(B.READ_FRAMEBUFFER,gn.__webglFramebuffer),bt.bindFramebuffer(B.DRAW_FRAMEBUFFER,dr.__webglFramebuffer);for(let Ai=0;Ai<qt;Ai++)De&&(B.framebufferTextureLayer(B.READ_FRAMEBUFFER,B.COLOR_ATTACHMENT0,St.get(U).__webglTexture,st,Jt+Ai),B.framebufferTextureLayer(B.DRAW_FRAMEBUFFER,B.COLOR_ATTACHMENT0,St.get(it).__webglTexture,Ft,ze+Ai)),B.blitFramebuffer(oe,re,Ht,Wt,ge,ye,Ht,Wt,B.DEPTH_BUFFER_BIT,B.NEAREST);bt.bindFramebuffer(B.READ_FRAMEBUFFER,null),bt.bindFramebuffer(B.DRAW_FRAMEBUFFER,null)}else if(st!==0||U.isRenderTargetTexture||St.has(U)){const Pn=St.get(U),dn=St.get(it);bt.bindFramebuffer(B.READ_FRAMEBUFFER,Cu),bt.bindFramebuffer(B.DRAW_FRAMEBUFFER,Pu);for(let gn=0;gn<qt;gn++)De?B.framebufferTextureLayer(B.READ_FRAMEBUFFER,B.COLOR_ATTACHMENT0,Pn.__webglTexture,st,Jt+gn):B.framebufferTexture2D(B.READ_FRAMEBUFFER,B.COLOR_ATTACHMENT0,B.TEXTURE_2D,Pn.__webglTexture,st),Cn?B.framebufferTextureLayer(B.DRAW_FRAMEBUFFER,B.COLOR_ATTACHMENT0,dn.__webglTexture,Ft,ze+gn):B.framebufferTexture2D(B.DRAW_FRAMEBUFFER,B.COLOR_ATTACHMENT0,B.TEXTURE_2D,dn.__webglTexture,Ft),st!==0?B.blitFramebuffer(oe,re,Ht,Wt,ge,ye,Ht,Wt,B.COLOR_BUFFER_BIT,B.NEAREST):Cn?B.copyTexSubImage3D(Je,Ft,ge,ye,ze+gn,oe,re,Ht,Wt):B.copyTexSubImage2D(Je,Ft,ge,ye,oe,re,Ht,Wt);bt.bindFramebuffer(B.READ_FRAMEBUFFER,null),bt.bindFramebuffer(B.DRAW_FRAMEBUFFER,null)}else Cn?U.isDataTexture||U.isData3DTexture?B.texSubImage3D(Je,Ft,ge,ye,ze,Ht,Wt,qt,xe,jt,Ue.data):it.isCompressedArrayTexture?B.compressedTexSubImage3D(Je,Ft,ge,ye,ze,Ht,Wt,qt,xe,Ue.data):B.texSubImage3D(Je,Ft,ge,ye,ze,Ht,Wt,qt,xe,jt,Ue):U.isDataTexture?B.texSubImage2D(B.TEXTURE_2D,Ft,ge,ye,Ht,Wt,xe,jt,Ue.data):U.isCompressedTexture?B.compressedTexSubImage2D(B.TEXTURE_2D,Ft,ge,ye,Ue.width,Ue.height,xe,Ue.data):B.texSubImage2D(B.TEXTURE_2D,Ft,ge,ye,Ht,Wt,xe,jt,Ue);B.pixelStorei(B.UNPACK_ROW_LENGTH,we),B.pixelStorei(B.UNPACK_IMAGE_HEIGHT,On),B.pixelStorei(B.UNPACK_SKIP_PIXELS,Xi),B.pixelStorei(B.UNPACK_SKIP_ROWS,wn),B.pixelStorei(B.UNPACK_SKIP_IMAGES,Ls),Ft===0&&it.generateMipmaps&&B.generateMipmap(Je),bt.unbindTexture()},this.copyTextureToTexture3D=function(U,it,ut=null,ht=null,st=0){return U.isTexture!==!0&&(Fi("WebGLRenderer: copyTextureToTexture3D function signature has changed."),ut=arguments[0]||null,ht=arguments[1]||null,U=arguments[2],it=arguments[3],st=arguments[4]||0),Fi('WebGLRenderer: copyTextureToTexture3D function has been deprecated. Use "copyTextureToTexture" instead.'),this.copyTextureToTexture(U,it,ut,ht,st)},this.initRenderTarget=function(U){St.get(U).__webglFramebuffer===void 0&&D.setupRenderTarget(U)},this.initTexture=function(U){U.isCubeTexture?D.setTextureCube(U,0):U.isData3DTexture?D.setTexture3D(U,0):U.isDataArrayTexture||U.isCompressedArrayTexture?D.setTexture2DArray(U,0):D.setTexture2D(U,0),bt.unbindTexture()},this.resetState=function(){w=0,E=0,C=null,bt.reset(),Mt.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return Kn}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(t){this._outputColorSpace=t;const e=this.getContext();e.drawingBufferColorspace=_e._getDrawingBufferColorSpace(t),e.unpackColorSpace=_e._getUnpackColorSpace()}}function pe(i=1337){let t=i>>>0;return function(){t|=0,t=t+1831565813|0;let n=Math.imul(t^t>>>15,1|t);return n=n+Math.imul(n^n>>>7,61|n)^n,((n^n>>>14)>>>0)/4294967296}}function ce(i,t,e){return t+i()*(e-t)}function $t(i,t,e){return Math.max(t,Math.min(e,i))}function an(i,t,e){const n=$t((e-i)/(t-i),0,1);return n*n*(3-2*n)}const un={REFLECTION_PLANE_Y:.016,EYE_HEIGHT:1.56,SUN_DIR:new R(-.24,.145,-.96).normalize(),LAMP_WARM_HEX:16757596,WINDOW_WARM_HEX:16754253,PORCH_WARM_HEX:16759662,HEADLIGHT_HEX:16773332,FOG_COLOR_HEX:2765132,FOG_DENSITY:.0105};function _g(){return{lightAnchors:[],wireAnchors:[],wallZones:[],colliders:[],updateCallbacks:[]}}let lr=8;function Ei(i){return i<0?0:i>1?1:i}function Rt(i,t,e){const n=(e-i)/(t-i);return n<=0?0:n>=1?1:n*n*(3-2*n)}function Ge(i,t){const e=document.createElement("canvas");e.width=i,e.height=t;const n=e.getContext("2d",{willReadFrequently:!0});return{canvas:e,ctx:n}}function Ze(i,{colorSpace:t=Me,wrapS:e=We,wrapT:n=We,anisotropy:s=lr}={}){const o=new Ve(i);return o.colorSpace=t,o.wrapS=e,o.wrapT=n,o.anisotropy=s,o.generateMipmaps=!0,o.minFilter=li,o.magFilter=Fe,o.needsUpdate=!0,o}function Ie(i,t){const{canvas:e,ctx:n}=Ge(i,t),s=n.createImageData(i,t);return{canvas:e,ctx:n,img:s,data:s.data}}function Ne(i,t){return i.ctx.putImageData(i.img,0,0),Ze(i.canvas,t)}function vu(i,t,e,n){const s=Ie(t,e),o=s.data,r=t*e;for(let a=0;a<r;a++){const c=i[a]*255,d=a*4;o[d]=c,o[d+1]=c,o[d+2]=c,o[d+3]=255}return Ne(s,{...n,colorSpace:Me})}function Fn(i,t,e,n,s,o){const{canvas:r,ctx:a}=Ge(t,e),c=a.createImageData(t,e),d=c.data,l=t-1,u=e-1,f=(t&l)===0&&(e&u)===0;for(let h=0;h<e;h++){const g=s?f?h-1&u:(h-1+e)%e:Math.max(0,h-1),v=s?f?h+1&u:(h+1)%e:Math.min(e-1,h+1),m=g*t,p=h*t,S=v*t;for(let M=0;M<t;M++){const x=s?f?M-1&l:(M-1+t)%t:Math.max(0,M-1),T=s?f?M+1&l:(M+1)%t:Math.min(t-1,M+1),w=i[m+x],E=i[m+M],C=i[m+T],b=i[p+x],_=i[p+T],y=i[S+x],I=i[S+M],L=i[S+T],H=C+2*_+L-(w+2*b+y),q=y+2*I+L-(w+2*E+C),z=-H*n,W=q*n,N=1/Math.sqrt(z*z+W*W+1),V=(p+M)*4;d[V]=(z*N*.5+.5)*255,d[V+1]=(W*N*.5+.5)*255,d[V+2]=(N*.5+.5)*255,d[V+3]=255}}return a.putImageData(c,0,0),Ze(r,{...o,colorSpace:Me})}function Mg(i,t,e,n,s,o,r){const a=new Float32Array(n*s),c=new Float32Array(n*s);for(let M=0;M<a.length;M++){const x=r()*Math.PI*2;a[M]=Math.cos(x),c[M]=Math.sin(x)}const d=new Int32Array(t),l=new Int32Array(t),u=new Float32Array(t),f=new Float32Array(t),h=new Float32Array(t);for(let M=0;M<t;M++){const x=M*n/t,T=Math.floor(x),w=T%n,E=x-T;d[M]=w,l[M]=(w+1)%n,u[M]=E,f[M]=E-1,h[M]=E*E*E*(E*(E*6-15)+10)}const g=new Int32Array(e),v=new Int32Array(e),m=new Float32Array(e),p=new Float32Array(e),S=new Float32Array(e);for(let M=0;M<e;M++){const x=M*s/e,T=Math.floor(x),w=T%s,E=x-T;g[M]=w,v[M]=(w+1)%s,m[M]=E,p[M]=E-1,S[M]=E*E*E*(E*(E*6-15)+10)}for(let M=0;M<e;M++){const x=g[M]*n,T=v[M]*n,w=m[M],E=p[M],C=S[M],b=M*t;for(let _=0;_<t;_++){const y=d[_],I=l[_],L=u[_],H=f[_],q=h[_],z=x+y,W=x+I,N=T+y,V=T+I,X=a[z]*L+c[z]*w,Q=a[W]*H+c[W]*w,J=a[N]*L+c[N]*E,nt=a[V]*H+c[V]*E,A=X+(Q-X)*q,F=J+(nt-J)*q;i[b+_]+=o*(A+(F-A)*C)}}}function Ha(i,t,e){if(t===e)return i;const n=new Float32Array(e*e),s=t/e,o=t-1,r=(t&o)===0,a=new Int32Array(e),c=new Int32Array(e),d=new Float32Array(e);for(let l=0;l<e;l++){const u=l*s,f=u|0;a[l]=r?f&o:f%t,c[l]=r?f+1&o:(f+1)%t,d[l]=u-f}for(let l=0;l<e;l++){const u=l*s,f=u|0,h=r?f&o:f%t,g=r?f+1&o:(f+1)%t,v=u-f,m=h*t,p=g*t,S=l*e;for(let M=0;M<e;M++){const x=a[M],T=c[M],w=d[M],E=i[m+x],C=i[m+T],b=i[p+x],_=i[p+T],y=E+(C-E)*w,I=b+(_-b)*w;n[S+M]=y+(I-y)*v}}return n}function ve(i,t,e,n=0){let s=1;for(let d=0;d<t.length;d++){const l=Math.max(t[d].px??t[d].p,t[d].py??t[d].p);l>s&&(s=l)}let o=i;n>0&&n<i?o=n:i>=512&&(s<=16?o=128:s<=64?o=256:i===1024&&s<=160&&(o=512));const r=new Float32Array(o*o);let a=0;for(let d=0;d<t.length;d++){const l=t[d],u=l.px??l.p,f=l.py??l.p;Mg(r,o,o,u,f,l.amp,e),a+=l.amp*.62}const c=1/(a*2);for(let d=0;d<r.length;d++){const l=r[d]*c+.5;r[d]=l<0?0:l>1?1:l}return o===i?r:Ha(r,o,i)}function Sg(i){const t=new Float32Array(65536);for(let e=0;e<t.length;e++)t[e]=i();return t}function Ml(i,t,e,n,s,o){const r=t*t,a=new Float32Array(r),c=new Float32Array(r),d=new Float32Array(r);for(let f=0;f<t;f++)for(let h=0;h<t;h++){const g=f*t+h;a[g]=h+.14+o()*.72,c[g]=f+.14+o()*.72,d[g]=o()}const l=new Float32Array(i*i),u=t/i;for(let f=0;f<i;f++){const h=f*u,g=f*i;for(let v=0;v<i;v++){const m=g+v;let p=v*u+(e?(e[m]-.5)*s:0),S=h+(n?(n[m]-.5)*s:0);p<0?p+=t:p>=t&&(p-=t),S<0?S+=t:S>=t&&(S-=t);const M=p|0,x=S|0;let T=999,w=999;for(let E=-1;E<=1;E++){let C=x+E,b=0;C<0?(C+=t,b=-t):C>=t&&(C-=t,b=t);const _=C*t;for(let y=-1;y<=1;y++){let I=M+y,L=0;I<0?(I+=t,L=-t):I>=t&&(I-=t,L=t);const H=_+I,q=a[H]+L-p,z=c[H]+b-S,W=q*q+z*z;W<T?(w=T,T=W):W<w&&(w=W)}}l[m]=Math.sqrt(w)-Math.sqrt(T)}}return l}function yg(i,t,e,n,s,o){const r=t*t,a=new Float32Array(r),c=new Float32Array(r),d=new Float32Array(r);for(let f=0;f<t;f++)for(let h=0;h<t;h++){const g=f*t+h;a[g]=h+.14+o()*.72,c[g]=f+.14+o()*.72,d[g]=o()}const l=new Float32Array(i*i),u=t/i;for(let f=0;f<i;f++){const h=f*u,g=f*i;for(let v=0;v<i;v++){const m=g+v;let p=v*u+(e?(e[m]-.5)*s:0),S=h+(n?(n[m]-.5)*s:0);p<0?p+=t:p>=t&&(p-=t),S<0?S+=t:S>=t&&(S-=t);const M=p|0,x=S|0;let T=999,w=0;for(let E=-1;E<=1;E++){let C=x+E,b=0;C<0?(C+=t,b=-t):C>=t&&(C-=t,b=t);const _=C*t;for(let y=-1;y<=1;y++){let I=M+y,L=0;I<0?(I+=t,L=-t):I>=t&&(I-=t,L=t);const H=_+I,q=a[H]+L-p,z=c[H]+b-S,W=q*q+z*z;W<T&&(T=W,w=H)}}l[m]=d[w]}}return l}function xu(i,t,e,n,s,o){const r=i.getImageData(0,0,t,e),a=r.data,c=t*e,d=new Float32Array(c);for(let S=0;S<c;S++)d[S]=a[S*4+3]/255;const l=new Uint8Array(c*3),u=new Uint8Array(c*3),f=new Uint8Array(c),h=new Uint8Array(c);for(let S=0;S<c;S++){const M=S*4,x=S*3;a[M+3]>=24?(l[x]=a[M],l[x+1]=a[M+1],l[x+2]=a[M+2],f[S]=1):(l[x]=n,l[x+1]=s,l[x+2]=o,f[S]=0)}let g=l,v=u,m=f,p=h;for(let S=0;S<6;S++){v.set(g),p.set(m);for(let T=1;T<e-1;T++){const w=T*t;for(let E=1;E<t-1;E++){const C=w+E;if(m[C])continue;let b=0,_=0,y=0,I=0;if(m[C-1]){const L=(C-1)*3;b+=g[L],_+=g[L+1],y+=g[L+2],I++}if(m[C+1]){const L=(C+1)*3;b+=g[L],_+=g[L+1],y+=g[L+2],I++}if(m[C-t]){const L=(C-t)*3;b+=g[L],_+=g[L+1],y+=g[L+2],I++}if(m[C+t]){const L=(C+t)*3;b+=g[L],_+=g[L+1],y+=g[L+2],I++}if(I>0){const L=C*3;v[L]=Math.round(b/I),v[L+1]=Math.round(_/I),v[L+2]=Math.round(y/I),p[C]=1}}}const M=g;g=v,v=M;const x=m;m=p,p=x}for(let S=0;S<c;S++){const M=S*4,x=S*3;a[M]=g[x],a[M+1]=g[x+1],a[M+2]=g[x+2],a[M+3]=255}return i.putImageData(r,0,0),d}function wg(i,t){const s=pe(41021),o=ve(512,[{p:3,amp:.55},{p:7,amp:.3},{p:13,amp:.15}],s),r=ve(512,[{p:4,amp:.5},{p:9,amp:.3},{p:19,amp:.2}],s),a=ve(512,[{p:5,amp:.55},{p:13,amp:.3},{p:29,amp:.15}],s,128),c=ve(512,[{p:5,amp:.55},{p:13,amp:.3},{p:29,amp:.15}],s,128),d=ve(512,[{px:3,py:1,amp:.7},{px:7,py:3,amp:.3}],s),l=ve(1024,[{p:47,amp:.5},{p:97,amp:.35},{p:151,amp:.25}],s,512),u=Ha(Ml(512,7,a,c,1.35,s),512,1024),f=Ha(Ml(512,19,a,c,1.85,s),512,1024),h=ve(1024,[{p:2,amp:.58},{p:5,amp:.28},{p:11,amp:.14}],s),g=Ie(1024,1024),v=Ie(1024,1024),m=Ie(1024,1024),p=g.data,S=v.data,M=m.data,x=new Float32Array(1048576);for(let T=0;T<1024;T++){const w=T*1024,E=(T>>1)*512,C=(T&255)<<8,b=(T>>1&255)<<8;for(let _=0;_<1024;_++){const y=w+_,I=E+(_>>1),L=_/1024,H=t[C|_&255],q=t[b|(_>>1)+73&255],z=t[(T*2+19&255)<<8|_*2+113&255],W=L+(d[I]-.5)*.08,N=Math.abs(W-.27),V=Math.abs(W-.73),X=Math.max(Rt(.18,.02,N),Rt(.18,.02,V)),Q=Rt(.36,.72,r[I]),J=u[y]*7,nt=f[y]*19,A=Rt(.105,.015,J),F=Rt(.24,.06,J)*Rt(.42,.65,o[I]),O=Rt(.15,.02,nt)*Q,G=Ei(Math.max(A,O*.92)),Y=(q-.5)*.055+(l[y]-.5)*.08,Z=h[y]*.78+X*.14+(1-Rt(0,.28,J))*.1+Y,$=Rt(.525,.585,Z),yt=Rt(.41,.55,Z),wt=(H-.5)*.34+(q-.5)*.24+(z-.5)*.16,gt=H>.9?(H-.9)*3.8:0,B=H<.14?(.14-H)*1.9:0;let vt=60+(o[I]-.5)*16+wt*34+gt*36-B*24,lt=vt+(z-.5)*7+gt*8,Et=vt+(q-.5)*4,bt=vt+3+(.5-z)*6;const Nt=1-X*.14;if(lt*=Nt,Et*=Nt,bt*=Nt,F>.01){const Dt=F*(1-A*.5);lt=lt*(1-Dt)+21*Dt,Et=Et*(1-Dt)+22*Dt,bt=bt*(1-Dt)+25*Dt}if(G>.01){const Dt=G*.85;lt=lt*(1-Dt)+14*Dt,Et=Et*(1-Dt)+15*Dt,bt=bt*(1-Dt)+18*Dt}const St=1-yt*.34-$*.18;lt*=St,Et*=St,bt*=St+$*.02;const D=y*4;p[D]=lt,p[D+1]=Et,p[D+2]=bt,p[D+3]=255;const P=.55+(l[y]-.5)*.16+wt*.18+F*.055-G*.42-X*.04,j=.51+(o[I]-.5)*.008;x[y]=P*(1-$)+j*$;let at=.8+(q-.5)*.15-X*.24+G*.1-F*.44;at=at*(1-yt*.62)+.18*yt,at=at*(1-$)+(.04+(z-.5)*.02)*$;const dt=(at<.03?.03:at>.94?.94:at)*255;S[D]=dt,S[D+1]=dt,S[D+2]=dt,S[D+3]=255;const ot=$*255;M[D]=ot,M[D+1]=ot,M[D+2]=ot,M[D+3]=255}}return{map:Ne(g,{colorSpace:te,anisotropy:i}),normalMap:Fn(x,1024,1024,1.35,!0,{anisotropy:i}),roughnessMap:Ne(v,{colorSpace:Me,anisotropy:i}),puddleMap:Ne(m,{colorSpace:Me,anisotropy:i})}}function bg(i,t){const s=pe(88317),o=ve(512,[{p:4,amp:.5},{p:11,amp:.3},{p:23,amp:.2}],s),r=ve(512,[{p:7,amp:.45},{p:19,amp:.35},{p:41,amp:.2}],s),a=ve(512,[{p:6,amp:.5},{p:15,amp:.35},{p:31,amp:.15}],s),c=ve(512,[{px:28,py:2,amp:.52},{px:64,py:5,amp:.32},{px:120,py:9,amp:.16}],s,256),d=4,l=8,u=1024/d,f=1024/l,h=new Float32Array(d*l),g=new Float32Array(d*l);for(let x=0;x<h.length;x++)h[x]=(s()-.5)*20,g[x]=(s()-.5)*8;const v=Ie(1024,1024),m=Ie(1024,1024),p=v.data,S=m.data,M=new Float32Array(1048576);for(let x=0;x<1024;x++){const T=x/1024,w=x*1024,E=(x&255)<<8,C=(x>>1&255)<<8,b=Math.min(l-1,Math.floor(x/f)),_=x-b*f,y=(b&1)*(u*.5),I=1-Rt(16,62,x),L=(x>>1)*512,H=Rt(.72,.99,T),q=Rt(.77,.96,T+(r[L]-.5)*.08),z=Math.exp(-T*2.6),W=1-H*.34;for(let N=0;N<1024;N++){const V=w+N,X=L+(N>>1),Q=t[E|N&255],J=t[C|(N>>1)+37&255],nt=N+y&1023,A=nt>>8&3,F=nt&255,O=Math.min(F,u-F),G=Math.min(_,f-_),Y=Math.min(O,G),Z=1-Rt(3.2,5.2,Y),$=Rt(3.5,9.5,Y),yt=(o[X]-.5)*4.5+(Q-.5)*2.5,wt=Z>.1?1:Rt(3.2,6.2,Y+yt*.4),gt=b*d+A,B=h[gt],vt=g[gt],lt=t[(x*3+11&255)<<8|N*3+53&255],Et=lt<.07?(.07-lt)*8.5:0,bt=(Q-.5)*22+(J-.5)*14+(o[X]-.5)*20;let Nt=113+B+bt-Et*28,St=Nt+vt*.6,D=Nt+vt*.2,P=Nt-vt*.5;if(Z>.01){const At=96+(J-.5)*16;St=St*(1-Z)+(At+3)*Z,D=D*(1-Z)+(At+1)*Z,P=P*(1-Z)+(At-4)*Z}const j=Rt(.48,.78,c[X])*(.35+.65*z),at=Rt(.2,.8,1-Math.min(1,O/16))*.28,dt=j*.55+at*z+I*.42,ot=dt>.72?.72:dt;St=St*(1-ot)+46*ot,D=D*(1-ot)+48*ot,P=P*(1-ot)+44*ot;const Dt=Rt(.6,.8,a[X])*Rt(.28,.55,T)*(1-Rt(.8,.96,T));if(Dt>.01){const At=Dt*.48;St=St*(1-At)+168*At,D=D*(1-At)+170*At,P=P*(1-At)+164*At}St*=W,D*=W,P*=W;const Tt=Rt(.76,.96,T+(r[X]-.5)*.12+Z*.06)*Rt(.32,.68,r[X]+Z*.22),Ct=Ei(Math.max(Tt,q*.14));if(Ct>.01){const At=42+(Q-.5)*16+r[X]*22,Mt=58+(J-.5)*18+r[X]*28,k=22+(Q-.5)*10;St=St*(1-Ct)+At*Ct,D=D*(1-Ct)+Mt*Ct,P=P*(1-Ct)+k*Ct}const kt=V*4;p[kt]=St,p[kt+1]=D,p[kt+2]=P,p[kt+3]=255;const _t=.72+(o[X]-.5)*.09+(Q-.5)*.08-Et*.22,Bt=.28+(J-.5)*.05,ct=Bt+(_t-Bt)*$*wt;M[V]=ct+Ct*(.14+(Q-.5)*.12);const pt=(.84+(J-.5)*.14+Et*.08+Z*.04)*(1-H*.16)+Ct*.05,Pt=(pt<.7?.7:pt>.96?.96:pt)*255;S[kt]=Pt,S[kt+1]=Pt,S[kt+2]=Pt,S[kt+3]=255}}return{map:Ne(v,{colorSpace:te,wrapS:We,wrapT:We,anisotropy:i}),normalMap:Fn(M,1024,1024,1.45,!0,{wrapS:We,wrapT:We,anisotropy:i}),roughnessMap:Ne(m,{colorSpace:Me,wrapS:We,wrapT:We,anisotropy:i})}}function Lo(i,t,e,n){const r=pe(t),a=ve(512,[{p:3,amp:.55},{p:7,amp:.3},{p:17,amp:.15}],r),c=ve(512,[{p:43,amp:.55},{p:89,amp:.35},{p:149,amp:.25}],r,256),d=ve(512,[{px:19,py:2,amp:.48},{px:43,py:4,amp:.34},{px:83,py:7,amp:.18}],r,256),l=ve(512,[{px:5,py:2,amp:.65},{px:11,py:3,amp:.35}],r),u=new Float32Array(262144),f=3;for(let S=0;S<f;S++){let M=r()*512,x=r()*512;const T=(r()>.5?.55:2.55)+(r()-.5)*.35,w=150+Math.floor(r()*140);let E=Math.cos(T),C=Math.sin(T);for(let b=0;b<w;b++){E+=(r()-.5)*.22,C+=(r()-.5)*.22;const _=Math.hypot(E,C)||1;E/=_,C/=_,M=(M+E*1.4+512)%512,x=(x+C*1.4+512)%512;const y=Math.sin(b/w*Math.PI),I=Math.floor(M),L=Math.floor(x);for(let H=-1;H<=1;H++){const q=(L+H+512)%512;for(let z=-1;z<=1;z++){const W=(I+z+512)%512,N=Math.hypot(z,H);if(N<=1.35){const V=(1-N/1.45)*y,X=q*512+W;V>u[X]&&(u[X]=V)}}}}}const h=Ie(512,512),g=Ie(512,512),v=h.data,m=g.data,p=new Float32Array(262144);for(let S=0;S<512;S++){const M=S/512,x=S*512,T=(S&255)<<8,w=(S>>1&255)<<8,E=.5+.5*Math.cos(M*Math.PI*2),C=Math.max(Rt(0,.14,M)*(1-Rt(.14,.65,M)),Rt(.45,.54,M)*(1-Rt(.54,.94,M))*.8);for(let b=0;b<512;b++){const _=x+b,y=n[T|b&255],I=n[w|(b>>1)+t&255],L=(c[_]-.5)*26+(y-.5)*20+(I-.5)*12,H=(a[_]-.5)*14;let q=i[0]+L+H,z=i[1]+L+H,W=i[2]+L+H;const N=Rt(.48,.78,d[_])*(.28+.72*C)*Rt(.28,.72,l[_]),V=N*.58+E*.14,X=V>.64?.64:V;q=q*(1-X)+52*X,z=z*(1-X)+50*X,W=W*(1-X)+46*X;const Q=u[_];if(Q>.01){const F=Q*.68;q=q*(1-F)+44*F,z=z*(1-F)+43*F,W=W*(1-F)+41*F}const J=_*4;v[J]=q,v[J+1]=z,v[J+2]=W,v[J+3]=255,p[_]=.55+(a[_]-.5)*.08+(c[_]-.5)*.24+(y-.5)*.1-Q*.24;const nt=.87+(I-.5)*.1-N*.05+Q*.04,A=(nt<.8?.8:nt>.95?.95:nt)*255;m[J]=A,m[J+1]=A,m[J+2]=A,m[J+3]=255}}return{map:Ne(h,{colorSpace:te,anisotropy:e}),normalMap:Fn(p,512,512,1.25,!0,{anisotropy:e}),roughnessMap:Ne(g,{colorSpace:Me,anisotropy:e})}}function Sl(i,t,e,n){const r=pe(t),a=8,c=512/a,d=ve(512,[{px:48,py:4,amp:.45},{px:96,py:8,amp:.35},{px:192,py:14,amp:.2}],r,256),l=ve(512,[{px:12,py:2,amp:.55},{px:28,py:5,amp:.3},{px:56,py:11,amp:.15}],r),u=i?ve(512,[{p:9,amp:.5},{p:21,amp:.35},{p:43,amp:.15}],r):null,f=new Float32Array(a),h=new Float32Array(a);for(let M=0;M<a;M++)f[M]=(r()-.5)*18,h[M]=r();const g=Ie(512,512),v=Ie(512,512),m=g.data,p=v.data,S=new Float32Array(262144);for(let M=0;M<512;M++){const x=M/512,T=M*512,w=(M&255)<<8,E=Rt(.62,.94,x)*(1-Rt(.96,1,x)*.5)+(1-Rt(0,.04,x))*.5,C=i?Rt(.75,.93,x+(u[T]-.5)*.08)*(1-Rt(.965,1,x)):0;for(let b=0;b<512;b++){const _=T+b,y=n[w|b&255],I=Math.floor(b/c),L=b-I*c,H=Math.min(L,c-L),q=1-Rt(1.4,3.2,H),z=Rt(1.8,5,H),W=(L/c*3.5+h[I]*6+l[_]*2.2)*Math.PI*2,N=.5+.5*Math.sin(W),V=d[_];let X,Q,J;if(i){const Z=74+f[I]+(V-.5)*24+(N-.5)*14+(y-.5)*10;X=Z+12,Q=Z*.84+4,J=Z*.68+1;const $=Rt(.56,.82,l[_])*(1-E*.7);X=X*(1-$*.45)+112*($*.45),Q=Q*(1-$*.45)+105*($*.45),J=J*(1-$*.45)+96*($*.45)}else{const Z=44+f[I]+(V-.5)*26+(N-.5)*14+(y-.5)*8;X=Z+14,Q=Z*.72+4,J=Z*.52+1;const $=Rt(.54,.78,l[_])*Rt(.45,.75,V)*(1-E*.85);X=X*(1-$*.55)+96*($*.55),Q=Q*(1-$*.55)+89*($*.55),J=J*(1-$*.55)+82*($*.55)}X=X*(1-q*.75)+14*(q*.75),Q=Q*(1-q*.75)+11*(q*.75),J=J*(1-q*.75)+9*(q*.75);const nt=1-E*.42;if(X*=nt,Q*=nt,J*=nt,C>.01){const Z=C*Rt(.36,.7,u[_]);X=X*(1-Z)+(44+(y-.5)*14)*Z,Q=Q*(1-Z)+(62+(y-.5)*18)*Z,J=J*(1-Z)+24*Z}const A=_*4;m[A]=X,m[A+1]=Q,m[A+2]=J,m[A+3]=255;const F=.66+(V-.5)*.16+(N-.5)*.08+(y-.5)*.04;S[_]=.18+(F-.18)*z;const G=(i?.8:.78)+(V-.5)*.16-E*.14+q*.08,Y=(G<.65?.65:G>.92?.92:G)*255;p[A]=Y,p[A+1]=Y,p[A+2]=Y,p[A+3]=255}}return{map:Ne(g,{colorSpace:te,anisotropy:e}),normalMap:Fn(S,512,512,1.35,!0,{anisotropy:e}),roughnessMap:Ne(v,{colorSpace:Me,anisotropy:e})}}function Eg(i,t){const s=pe(55901),o=ve(512,[{p:8,amp:.5},{p:21,amp:.32},{p:47,amp:.18}],s),r=ve(512,[{p:11,amp:.5},{p:29,amp:.35},{p:61,amp:.15}],s),a=4,c=4,d=512/a,l=512/c,u=new Float32Array(a*c);for(let p=0;p<u.length;p++)u[p]=(s()-.5)*14;const f=Ie(512,512),h=Ie(512,512),g=f.data,v=h.data,m=new Float32Array(262144);for(let p=0;p<512;p++){const S=p*512,M=(p&255)<<8,x=Math.floor(p/l),T=(p-x*l)/l,w=T<.91?T/.91*.34:.34*(1-Rt(.91,.99,T)),E=Rt(0,.14,T),C=Rt(.84,.91,T)*(1-Rt(.91,.96,T));for(let b=0;b<512;b++){const _=S+b,y=t[M|b&255],I=Math.floor(b/d),L=(b-I*d)/d;let H,q=0,z=0;if(L<.56){const Y=L/.56;H=.2-.19*Math.sin(Y*Math.PI),z=Math.sin(Y*Math.PI)}else if(L<.93){const Y=(L-.56)/.37;H=.2+.44*Math.sin(Y*Math.PI*.88),q=Math.sin(Y*Math.PI*.88)}else H=.2+.16*(1-Rt(.93,.99,L));const W=Rt(.92,.99,L)*.5+(1-Rt(0,.06,L))*.4,N=u[x*a+I],V=(o[_]-.5)*14+(y-.5)*8;let X=54+N+V+q*24-z*10+C*16;X*=.38+.62*E,X*=1-W*.55;let Q=X-1,J=X+1,nt=X+6;const A=(z*.55+(1-E)*.75)*Rt(.45,.78,r[_]);if(A>.01){const Y=A>1?.45:A*.45;Q=Q*(1-Y)+52*Y,J=J*(1-Y)+56*Y,nt=nt*(1-Y)+42*Y}const F=_*4;g[F]=Q,g[F+1]=J,g[F+2]=nt,g[F+3]=255,m[_]=H+w+(o[_]-.5)*.025;const O=.5-q*.22+z*.16+(1-E)*.22+(o[_]-.5)*.08+A*.12,G=(O<.24?.24:O>.78?.78:O)*255;v[F]=G,v[F+1]=G,v[F+2]=G,v[F+3]=255}}return{map:Ne(f,{colorSpace:te,anisotropy:i}),normalMap:Fn(m,512,512,2.35,!0,{anisotropy:i}),roughnessMap:Ne(h,{colorSpace:Me,anisotropy:i})}}function Tg(i,t){const s=pe(77123),o=ve(512,[{p:9,amp:.5},{p:23,amp:.3},{p:47,amp:.2}],s),r=yg(512,26,o,o,.6,s),a=ve(512,[{px:24,py:3,amp:.5},{px:48,py:6,amp:.32},{px:96,py:12,amp:.18}],s,256),c=ve(512,[{p:6,amp:.5},{p:15,amp:.35},{p:31,amp:.15}],s),d=16,l=512/d,u=128,f=384,h=Ie(512,512),g=Ie(512,512),v=h.data,m=g.data,p=new Float32Array(262144),S=new Float32Array(512),M=new Float32Array(512),x=new Float32Array(512);for(let T=0;T<512;T++){S[T]=Math.sin(T/512*d*Math.PI*2);const w=Math.abs(T%l-l*.25);x[T]=w,M[T]=1-Rt(2,5.5,w)}for(let T=0;T<512;T++){const w=T/512,E=T*512,C=(T&255)<<8,b=Math.min(Math.abs(T-u),Math.abs(T-f)),_=1-Rt(1.5,4.5,b),y=(T>u&&T<u+95?Math.exp(-(T-u)/36):0)+(T>f&&T<f+95?Math.exp(-(T-f)/36):0),I=Rt(.76,.94,w)*(1-Rt(.96,1,w)*.6),L=Math.min(Math.abs(T-(u-7)),Math.abs(T-(f-7))),H=L*L,q=(T>=u-6&&T<u+78?Math.exp(-(T-u+6)/28):0)+(T>=f-6&&T<f+78?Math.exp(-(T-f+6)/28):0),z=T>u&&T<f?-.04:.04;for(let W=0;W<512;W++){const N=E+W,V=t[C|W&255],X=S[W],Q=x[W],J=Math.sqrt(Q*Q+H),nt=J<3.8?1-Rt(2.2,3.8,J):0,A=M[W],F=(r[N]-.5)*14+(o[N]-.5)*12;let O=97+F+X*8+(V-.5)*8,G=108+F+X*9+(V-.5)*8,Y=117+F+X*10+(V-.5)*8;const Z=Ei(A*q*.85+y*Rt(.45,.72,a[N])*.75+I*Rt(.36,.68,c[N])+Rt(.68,.86,c[N])*.7);if(Z>.01){const gt=104+(V-.5)*28-c[N]*22,B=54+(V-.5)*16-c[N]*12,vt=31+(V-.5)*10;O=O*(1-Z)+gt*Z,G=G*(1-Z)+B*Z,Y=Y*(1-Z)+vt*Z}O*=1-_*.55,G*=1-_*.55,Y*=1-_*.55,nt>.01&&(O=O*(1-nt)+128*nt,G=G*(1-nt)+124*nt,Y=Y*(1-nt)+118*nt);const $=N*4;v[$]=O,v[$+1]=G,v[$+2]=Y,v[$+3]=255,p[N]=.5+X*.34+z-_*.14+nt*.14-Z*.05+(V-.5)*.02;const yt=.46+(r[N]-.5)*.12+Z*.4-nt*.16,wt=(yt<.3?.3:yt>.93?.93:yt)*255;m[$]=wt,m[$+1]=wt,m[$+2]=wt,m[$+3]=255}}return{map:Ne(h,{colorSpace:te,anisotropy:i}),normalMap:Fn(p,512,512,1.55,!0,{anisotropy:i}),roughnessMap:Ne(g,{colorSpace:Me,anisotropy:i})}}function Ag(i,t){const s=pe(62044),o=ve(512,[{p:4,amp:.5},{p:11,amp:.3},{p:25,amp:.2}],s),r=ve(512,[{p:3,amp:.55},{p:7,amp:.3},{p:17,amp:.15}],s),a=ve(512,[{p:13,amp:.5},{p:31,amp:.35},{p:59,amp:.15}],s),c=256,d=Ie(512,512),l=Ie(512,512),u=d.data,f=l.data,h=new Float32Array(262144);for(let g=0;g<512;g++){const v=g*512,m=(g&255)<<8,p=(g>>1&255)<<8,S=g%c,M=Math.min(S,c-S),x=1-Rt(2.5,5.5,M),T=Rt(3,9.5,M),w=Math.min(S,c-S);for(let E=0;E<512;E++){const C=v+E,b=t[m|E&255],_=t[p|(E>>1)+91&255],y=Math.min(E,511-E),I=1-Rt(4,10,y),L=Rt(5,15,y),H=(E-512*.5)*.45,q=Math.sqrt(H*H+w*w),z=1-Rt(10,14,q),W=Ei(Math.max(x,I,z)),N=Rt(.42,.68,r[C]);let X=88+((b-.5)*20+(_-.5)*14+(o[C]-.5)*18),Q=X+2,J=X+1,nt=X-3;const A=1-N*.34;Q*=A,J*=A,nt*=A,Q=Q*(1-W*.72)+22*(W*.72),J=J*(1-W*.72)+22*(W*.72),nt=nt*(1-W*.72)+20*(W*.72);const F=(1-Rt(4,48,y))*Rt(.4,.7,a[C])+x*Rt(.45,.75,a[C])*.65,O=F>.92?.92:F<0?0:F;O>.01&&(Q=Q*(1-O)+(45+(b-.5)*14)*O,J=J*(1-O)+(62+(_-.5)*16)*O,nt=nt*(1-O)+25*O);const G=C*4;u[G]=Q,u[G+1]=J,u[G+2]=nt,u[G+3]=255;const Y=.72+(o[C]-.5)*.08+(b-.5)*.06;h[C]=.14+(Y-.14)*Math.min(T,L)*(1-z*.85)+O*.06;const Z=.76-N*.24+(_-.5)*.1+W*.1+O*.08,$=(Z<.52?.52:Z>.86?.86:Z)*255;f[G]=$,f[G+1]=$,f[G+2]=$,f[G+3]=255}}return{map:Ne(d,{colorSpace:te,anisotropy:i}),normalMap:Fn(h,512,512,1.45,!0,{anisotropy:i}),roughnessMap:Ne(l,{colorSpace:Me,anisotropy:i})}}function Rg(i,t){const s=pe(91204),o=ve(512,[{p:7,amp:.5},{p:17,amp:.35},{p:37,amp:.15}],s),a=512/16,c=5.5,l=512/4,u=4.5,f=Ie(512,512),h=Ie(512,512),g=Ie(512,512),v=f.data,m=h.data,p=g.data,S=new Float32Array(262144);for(let M=0;M<512;M++){const x=M*512,T=(M&255)<<8,w=M%l,E=Math.min(w,l-w),C=1-Rt(u-1,u+1,E);for(let b=0;b<512;b++){const _=x+b,y=t[T|b&255],I=Math.min(b,511-b),L=1-Rt(14,17,I),H=b%a,q=Math.min(H,a-H),z=1-Rt(c-.8,c+.9,q),W=1-Rt(0,c*.72,q),N=Ei(Math.max(z,C,L)),V=Ei(Rt(.36,.72,o[_])*.85+(1-W)*.35+C*.25-W*.35);let X=46+(y-.5)*10,Q=48+(y-.5)*10,J=52+(y-.5)*10;X=X*(1-V)+(98+(y-.5)*22)*V,Q=Q*(1-V)+(53+(y-.5)*12)*V,J=J*(1-V)+32*V;const nt=Math.max(W*z,L*.55)*(1-V*.55);X=X*(1-nt)+128*nt,Q=Q*(1-nt)+133*nt,J=J*(1-nt)+140*nt;const A=Rt(.05,.85,N);X*=.22+.78*A,Q*=.22+.78*A,J*=.22+.78*A;const F=_*4;v[F]=X,v[F+1]=Q,v[F+2]=J,v[F+3]=255,S[_]=.05+z*(.68+W*.14)+C*.52+L*.76+(y-.5)*.03*N;const O=.55-nt*.3+V*.34,G=(O<.24?.24:O>.9?.9:O)*255;m[F]=G,m[F+1]=G,m[F+2]=G,m[F+3]=255;const Y=N*255;p[F]=Y,p[F+1]=Y,p[F+2]=Y,p[F+3]=255}}return{map:Ne(f,{colorSpace:te,anisotropy:i}),normalMap:Fn(S,512,512,1.8,!0,{anisotropy:i}),roughnessMap:Ne(h,{colorSpace:Me,anisotropy:i}),alphaMap:Ne(g,{colorSpace:Me,anisotropy:i})}}function Cg(i,t){const s=pe(33409),o=ve(512,[{p:5,amp:.5},{p:13,amp:.3},{p:29,amp:.2}],s),r=ve(512,[{px:17,py:2,amp:.52},{px:39,py:4,amp:.32},{px:79,py:8,amp:.16}],s,256),a=ve(512,[{p:11,amp:.5},{p:27,amp:.35},{p:55,amp:.15}],s),c=Ie(512,512),d=Ie(512,512),l=c.data,u=d.data,f=new Float32Array(262144);for(let h=0;h<512;h++){const g=h/512,v=h*512,m=(h&255)<<8,p=Math.min(h%256,256-h%256),S=1-Rt(1,3,p),M=Rt(.75,.94,g)*(1-Rt(.97,1,g)*.5);for(let x=0;x<512;x++){const T=v+x,w=t[m|x&255],E=Math.min(x%256,256-x%256),C=1-Rt(1.2,3.2,E),b=(w-.5)*18+(o[T]-.5)*18;let _=107+b,y=108+b,I=103+b;const L=Rt(.46,.78,r[T])*.48+M*.34;_=_*(1-L)+56*L,y=y*(1-L)+58*L,I=I*(1-L)+54*L;const H=Rt(.66,.84,a[T])*.55;H>.01&&(_=_*(1-H)+108*H,y=y*(1-H)+120*H,I=I*(1-H)+96*H);const q=Math.max(C,S*.65);_*=1-q*.24,y*=1-q*.24,I*=1-q*.24;const z=T*4;l[z]=_,l[z+1]=y,l[z+2]=I,l[z+3]=255,f[T]=.55+(o[T]-.5)*.1+(w-.5)*.08+C*.12-S*.08;const W=.86+(w-.5)*.1-L*.08,N=(W<.76?.76:W>.94?.94:W)*255;u[z]=N,u[z+1]=N,u[z+2]=N,u[z+3]=255}}return{map:Ne(c,{colorSpace:te,anisotropy:i}),normalMap:Fn(f,512,512,1.15,!0,{anisotropy:i}),roughnessMap:Ne(d,{colorSpace:Me,anisotropy:i})}}function Pg(i,t){const s=pe(19842),o=ve(512,[{p:9,amp:.5},{p:25,amp:.35},{p:57,amp:.15}],s),r=Ie(512,512),a=Ie(512,512),c=r.data,d=a.data,l=new Float32Array(262144),u=512*.5,f=1/(512*.475);for(let h=0;h<512;h++){const g=h-u,v=g*g,m=h*512,p=(h&255)<<8;for(let S=0;S<512;S++){const M=m+S,x=t[p|S&255],T=S-u,w=Math.sqrt(T*T+v)*f;let E=0,C=0;if(w<=1.04){const W=Math.atan2(g,T),N=(W+Math.PI)*.15915494309189535,V=w>.91?Rt(.91,.94,w)*(1-Rt(1.01,1.04,w)):0,X=w>.84&&w<.91?Rt(.84,.87,w)*(1-Rt(.89,.91,w)):0,Q=w>.67&&w<.73?Rt(.67,.69,w)*(1-Rt(.71,.73,w)):0,J=w>.46&&w<.52?Rt(.46,.48,w)*(1-Rt(.5,.52,w)):0,nt=w>.24&&w<.3?Rt(.24,.26,w)*(1-Rt(.28,.3,w)):0,A=w<.14?1-Rt(.11,.14,w):0;let F=0;if(w>.24&&w<.88){const $=Math.abs(Math.sin(W*4));F=(1-Rt(.04,.11,$))*Rt(.24,.28,w)*(1-Rt(.85,.88,w))}let O=0;if(w>.73&&w<.85){const $=Rt(.73,.75,w)*(1-Rt(.83,.85,w));O=Math.max(0,Math.sin(W*32))*$}let G=0;if(w>.52&&w<.68){const $=Rt(.52,.54,w)*(1-Rt(.66,.68,w));G=Math.max(0,Math.sin(W*24+Math.sin(w*68)*1.1))*Math.max(0,Math.cos(w*95))*$}let Y=0;if(w>.3&&w<.47){const $=Rt(.3,.32,w)*(1-Rt(.45,.47,w));Y=Math.max(0,Math.sin(W*16))*Math.max(0,Math.sin(w*82))*$}let Z=0;if(w>.14&&w<.24&&(Z=(1-Rt(.05,.08,Math.abs(Math.sin(W*2))))*Rt(.14,.16,w)*(1-Rt(.22,.24,w))),w>.86&&w<.97){const $=Math.min(Math.abs(N-.25),Math.abs(N-.75));C=(1-Rt(.015,.025,$))*Rt(.86,.88,w)*(1-Rt(.95,.97,w))}E=Math.max(V,X,Q,J,nt,A,F,O,G,Y,Z),E>1&&(E=1),E*=1-C}const b=Rt(.35,.8,E),_=Ei(Rt(.38,.72,o[M])*(1-b*.78));let y=38+(o[M]-.5)*14+(x-.5)*10,I=37+(o[M]-.5)*14+(x-.5)*10,L=38+(o[M]-.5)*14+(x-.5)*10;y=y*(1-_*.65)+74*(_*.65),I=I*(1-_*.65)+42*(_*.65),L=L*(1-_*.65)+28*(_*.65),y=y*(1-b*.78)+(98+(x-.5)*14)*(b*.78),I=I*(1-b*.78)+(103+(x-.5)*14)*(b*.78),L=L*(1-b*.78)+(110+(x-.5)*14)*(b*.78),y*=1-C*.75,I*=1-C*.75,L*=1-C*.75;const H=M*4;c[H]=y,c[H+1]=I,c[H+2]=L,c[H+3]=255,l[M]=.25+E*.52-C*.22+(x-.5)*.04;const q=.76-b*.44+_*.14+C*.16,z=(q<.26?.26:q>.9?.9:q)*255;d[H]=z,d[H+1]=z,d[H+2]=z,d[H+3]=255}}return{map:Ne(r,{colorSpace:te,wrapS:Zt,wrapT:Zt,anisotropy:i}),normalMap:Fn(l,512,512,1.9,!1,{wrapS:Zt,wrapT:Zt,anisotropy:i}),roughnessMap:Ne(a,{colorSpace:Me,wrapS:Zt,wrapT:Zt,anisotropy:i})}}function _u(i,t,e){i.fillStyle="#1f1d1b",i.fillRect(0,0,t,18),i.fillRect(0,t-20,t,20),i.fillRect(0,0,18,t),i.fillRect(t-18,0,18,t),i.strokeStyle="rgba(130, 124, 118, 0.22)",i.lineWidth=2,i.strokeRect(18,18,t-36,t-38);{i.save(),i.beginPath(),i.rect(t*.5,18,t*.5-18,t-38),i.clip(),i.fillStyle="rgba(12, 14, 18, 0.22)",i.fillRect(t*.5,18,t*.5-18,t-38),i.strokeStyle="rgba(15, 16, 18, 0.28)",i.lineWidth=1;for(let n=t*.5;n<t-18;n+=4)i.beginPath(),i.moveTo(n,18),i.lineTo(n,t-20),i.stroke();for(let n=18;n<t-20;n+=4)i.beginPath(),i.moveTo(t*.5,n),i.lineTo(t-18,n),i.stroke();i.restore()}i.fillStyle="#252220",i.fillRect(18,Math.round(t*.24),t-36,9),i.fillStyle="#191716",i.fillRect(t*.5-11,16,22,t-34),i.fillStyle="#2e2a27",i.fillRect(t*.5-7,16,6,t-34)}function Lg(i,t){const n=pe(11402),{canvas:s,ctx:o}=Ge(512,512),{canvas:r,ctx:a}=Ge(512,512),c=(u,f)=>{const h=u.createRadialGradient(225.28,317.44,24,256,266.24,337.92);f?(h.addColorStop(0,"#ffd48a"),h.addColorStop(.45,"#ffaa47"),h.addColorStop(.85,"#c86a20"),h.addColorStop(1,"#783b14")):(h.addColorStop(0,"#ffe0a8"),h.addColorStop(.45,"#f2a44c"),h.addColorStop(.85,"#a85b22"),h.addColorStop(1,"#623519")),u.fillStyle=h,u.fillRect(0,0,512,512);for(let m=20;m<492;m+=26){const p=.06+n()*.08;u.fillStyle=`rgba(62, 26, 8, ${p.toFixed(3)})`,u.fillRect(m,18,12+n()*8,474)}u.fillStyle="rgba(42, 18, 6, 0.24)",u.fillRect(18,512*.78,476,512*.22);const g=u.getImageData(0,0,512,512),v=g.data;for(let m=0;m<512;m++){const p=(m>>1&255)<<8,S=m*512;for(let M=0;M<512;M++){const T=.9+t[p|M>>1&255]*.2,w=(S+M)*4;v[w]=v[w]*T,v[w+1]=v[w+1]*T,v[w+2]=v[w+2]*T}}u.putImageData(g,0,0)};c(o,!1),c(a,!0),_u(o,512),a.fillStyle="rgba(0, 0, 0, 0.26)",a.fillRect(512*.5,18,512*.5-18,474),a.fillStyle="#000000",a.fillRect(0,0,512,18),a.fillRect(0,492,512,20),a.fillRect(0,0,18,512),a.fillRect(494,0,18,512),a.fillRect(18,Math.round(512*.24),476,9),a.fillRect(512*.5-11,16,22,478);const{canvas:d,ctx:l}=Ge(512,512);return l.fillStyle="rgb(42, 42, 42)",l.fillRect(0,0,512,512),l.fillStyle="rgb(74, 74, 74)",l.fillRect(512*.5,18,512*.5-18,474),l.fillStyle="rgb(158, 158, 158)",l.fillRect(0,0,512,18),l.fillRect(0,492,512,20),l.fillRect(0,0,18,512),l.fillRect(494,0,18,512),l.fillRect(18,Math.round(512*.24),476,9),l.fillRect(512*.5-11,16,22,478),{map:Ze(s,{colorSpace:te,wrapS:Zt,wrapT:Zt,anisotropy:i}),emissiveMap:Ze(r,{colorSpace:te,wrapS:Zt,wrapT:Zt,anisotropy:i}),roughnessMap:Ze(d,{colorSpace:Me,wrapS:Zt,wrapT:Zt,anisotropy:i})}}function Dg(i){const{canvas:e,ctx:n}=Ge(512,512),s=n.createLinearGradient(0,0,0,512);s.addColorStop(0,"#161b25"),s.addColorStop(.55,"#1d2431"),s.addColorStop(1,"#12151d"),n.fillStyle=s,n.fillRect(0,0,512,512),n.fillStyle="rgba(10, 12, 16, 0.35)";for(let a=24;a<512*.46;a+=28)n.fillRect(a,18,13,474);_u(n,512);const{canvas:o,ctx:r}=Ge(512,512);return r.fillStyle="rgb(20, 20, 20)",r.fillRect(0,0,512,512),r.fillStyle="rgb(52, 52, 52)",r.fillRect(512*.5,18,512*.5-18,474),r.fillStyle="rgb(166, 166, 166)",r.fillRect(0,0,512,18),r.fillRect(0,492,512,20),r.fillRect(0,0,18,512),r.fillRect(494,0,18,512),r.fillRect(18,Math.round(512*.24),476,9),r.fillRect(512*.5-11,16,22,478),{map:Ze(e,{colorSpace:te,wrapS:Zt,wrapT:Zt,anisotropy:i}),roughnessMap:Ze(o,{colorSpace:Me,wrapS:Zt,wrapT:Zt,anisotropy:i})}}function Ig(i,t){const{canvas:n,ctx:s}=Ge(512,512),{canvas:o,ctx:r}=Ge(512,512),{ctx:a}=Ge(512,512),{canvas:c,ctx:d}=Ge(512,512),l=Math.round(512*.69),u=(E,C)=>{const b=E.createRadialGradient(256,143.36,30,256,194.56,286.72);C?(b.addColorStop(0,"#ffd894"),b.addColorStop(.45,"#ffb154"),b.addColorStop(.85,"#d17023"),b.addColorStop(1,"#823f15")):(b.addColorStop(0,"#ffe2ad"),b.addColorStop(.45,"#f2a44c"),b.addColorStop(.85,"#b86222"),b.addColorStop(1,"#723c18")),E.fillStyle=b,E.fillRect(0,0,512,l+6),E.fillStyle="rgba(65, 28, 8, 0.22)",E.fillRect(512*.34,42,16,l-42),E.fillRect(512*.66,65,22,l-65)};u(s,!1),u(r,!0),r.fillStyle="#000000",r.fillRect(0,l,512,512-l),a.fillStyle="rgb(42, 42, 42)",a.fillRect(0,0,512,l),d.fillStyle="rgb(44, 44, 44)",d.fillRect(0,0,512,l);const f=(E,C,b,_,y,I,L)=>{s.fillStyle=y,s.fillRect(E,C,b,_),r.fillStyle="#000000",r.fillRect(E,C,b,_),a.fillStyle=`rgb(${I},${I},${I})`,a.fillRect(E,C,b,_),d.fillStyle=`rgb(${L},${L},${L})`,d.fillRect(E,C,b,_)};f(0,l,512,512-l,"#2e2016",148,168);const h=36,g=512*.5-h-18,v=l+26,m=512-l-46;for(let E=0;E<2;E++){const C=E===0?h:274;f(C-5,v-5,g+10,m+10,"#1f150e",175,174),f(C,v,g,m,"#36251a",96,160),f(C+14,v+12,g-28,m-24,"#291c13",124,166),f(C+20,v+18,g-40,m-36,"#3d2a1d",112,158),s.strokeStyle="#241810",s.lineWidth=4,s.beginPath(),s.ellipse(C+g*.5,v+m*.5,g*.24,m*.26,0,0,Math.PI*2),s.stroke(),a.strokeStyle="rgb(155, 155, 155)",a.lineWidth=4,a.beginPath(),a.ellipse(C+g*.5,v+m*.5,g*.24,m*.26,0,0,Math.PI*2),a.stroke()}const p=9;for(let E=0;E<2;E++){const C=E===0?22:264,_=(E===0?512*.5-8:490)-C;for(let y=1;y<=p;y++){const I=Math.round(C+y/(p+1)*_-4);f(I,14,8,l-12,"#3d2a1d",194,158),s.fillStyle="rgba(255, 180, 95, 0.12)",s.fillRect(I,14,2,l-12)}}f(12,Math.round(512*.14),488,10,"#362418",206,162),f(12,Math.round(512*.36),488,10,"#362418",206,162),f(12,Math.round(512*.54),488,10,"#362418",206,162),f(10,l-8,492,20,"#302016",220,164),f(0,0,18,512,"#2a1c13",240,172),f(494,0,18,512,"#2a1c13",240,172),f(0,0,512,16,"#281a12",242,172),f(0,498,512,14,"#241810",238,178),f(18,16,12,482,"#3b281c",222,164),f(482,16,12,482,"#3b281c",222,164),f(512*.5-12,16,24,482,"#342318",228,164);const S=s.getImageData(0,0,512,512),M=a.getImageData(0,0,512,512),x=S.data,T=M.data,w=new Float32Array(512*512);for(let E=0;E<512;E++){const C=(E&255)<<8,b=E*512,_=an(512*.88,512,E);for(let y=0;y<512;y++){const I=b+y,L=I*4,H=t[C|y&255],q=t[(E>>3&255)<<8|y*2&255],z=T[L]/255;if(z>.3){const W=.88+q*.24-_*.14;x[L]=x[L]*W,x[L+1]=x[L+1]*W,x[L+2]=x[L+2]*W,w[I]=z+(q-.5)*.04}else{const W=.92+H*.16;x[L]=x[L]*W,x[L+1]=x[L+1]*W,x[L+2]=x[L+2]*W,w[I]=z+(H-.5)*.02}}}return s.putImageData(S,0,0),{map:Ze(n,{colorSpace:te,wrapS:Zt,wrapT:Zt,anisotropy:i}),emissiveMap:Ze(o,{colorSpace:te,wrapS:Zt,wrapT:Zt,anisotropy:i}),normalMap:Fn(w,512,512,1.5,!1,{wrapS:Zt,wrapT:Zt,anisotropy:i}),roughnessMap:Ze(c,{colorSpace:Me,wrapS:Zt,wrapT:Zt,anisotropy:i})}}function Ng(i,t){const n=pe(66510),{canvas:s,ctx:o}=Ge(512,512),{ctx:r}=Ge(512,512),{canvas:a,ctx:c}=Ge(512,512),d=ve(512,[{p:8,amp:.5},{p:19,amp:.35},{p:41,amp:.15}],n),l=ve(512,[{px:16,py:3,amp:.55},{px:38,py:7,amp:.3},{px:76,py:13,amp:.15}],n,256);o.fillStyle="rgb(166, 164, 156)",o.fillRect(0,0,512,512),r.fillStyle="rgb(176, 176, 176)",r.fillRect(0,0,512,512),c.fillStyle="rgb(168, 168, 168)",c.fillRect(0,0,512,512),o.fillStyle="#7e7c74",o.fillRect(0,0,512,20),o.fillStyle="#54514a",o.fillRect(0,20,512,5),r.fillStyle="rgb(206, 206, 206)",r.fillRect(0,0,512,20),r.fillStyle="rgb(98, 98, 98)",r.fillRect(0,20,512,5);const u=172,f=266,h=136,g=26,v=48,m=292,p=426;o.fillStyle="#85837b",o.beginPath(),o.roundRect(g,v,m,p,26),o.fill(),r.fillStyle="rgb(142, 142, 142)",r.beginPath(),r.roundRect(g,v,m,p,26),r.fill(),o.save(),o.beginPath(),o.arc(u,f,h,0,Math.PI*2),o.fillStyle="#0d0f12",o.fill(),o.clip(),o.fillStyle="#1b1f26";for(let y=0;y<3;y++)o.save(),o.translate(u,f),o.rotate(.45+y*Math.PI*2/3),o.beginPath(),o.moveTo(0,0),o.bezierCurveTo(42,-55,115,-45,128,12),o.bezierCurveTo(105,42,48,36,0,12),o.closePath(),o.fill(),o.restore();o.fillStyle="#252930",o.beginPath(),o.arc(u,f,28,0,Math.PI*2),o.fill(),o.restore(),r.fillStyle="rgb(20, 20, 20)",r.beginPath(),r.arc(u,f,h,0,Math.PI*2),r.fill(),c.fillStyle="rgb(208, 208, 208)",c.beginPath(),c.arc(u,f,h,0,Math.PI*2),c.fill(),o.save(),r.save(),c.save(),o.beginPath(),o.roundRect(g+6,v+6,m-12,p-12,22),o.clip(),r.beginPath(),r.roundRect(g+6,v+6,m-12,p-12,22),r.clip(),c.beginPath(),c.roundRect(g+6,v+6,m-12,p-12,22),c.clip();for(let y=v+12;y<v+p-8;y+=11)o.fillStyle="#aeaba1",o.fillRect(g,y,m,2),o.fillStyle="#8c8980",o.fillRect(g,y+2,m,3),o.fillStyle="#44413c",o.fillRect(g,y+5,m,1),r.fillStyle="rgb(198, 198, 198)",r.fillRect(g,y,m,5),c.fillStyle="rgb(172, 172, 172)",c.fillRect(g,y,m,5);for(const y of[g+84,g+206])o.fillStyle="#969389",o.fillRect(y,v,7,p),r.fillStyle="rgb(208, 208, 208)",r.fillRect(y,v,7,p),c.fillStyle="rgb(166, 166, 166)",c.fillRect(y,v,7,p);o.restore(),r.restore(),c.restore();const S=338;o.fillStyle="#45423c",o.fillRect(S,24,4,488),r.fillStyle="rgb(88, 88, 88)",r.fillRect(S,24,4,488),o.fillStyle="#b4b1a6",o.fillRect(386,114,78,24),o.strokeStyle="#6f6c64",o.lineWidth=2,o.strokeRect(386,114,78,24),o.fillStyle="#4e555e",o.fillRect(396,122,58,7),r.fillStyle="rgb(196, 196, 196)",r.fillRect(386,114,78,24),o.fillStyle="#7c7870",o.beginPath(),o.roundRect(392,312,66,26,6),o.fill(),r.fillStyle="rgb(112, 112, 112)",r.beginPath(),r.roundRect(392,312,66,26,6),r.fill();const M=[[354,42],[492,42],[354,480],[492,480],[16,480]];for(const[y,I]of M)o.fillStyle="#68594c",o.beginPath(),o.arc(y,I,5,0,Math.PI*2),o.fill(),r.fillStyle="rgb(196, 196, 196)",r.beginPath(),r.arc(y,I,5,0,Math.PI*2),r.fill();const x=o.getImageData(0,0,512,512),T=r.getImageData(0,0,512,512),w=c.getImageData(0,0,512,512),E=x.data,C=T.data,b=w.data,_=new Float32Array(512*512);for(let y=0;y<512;y++){const I=y/512,L=y*512,H=(y&255)<<8,q=1-Rt(.01,.24,I),z=Rt(.76,.99,I);for(let W=0;W<512;W++){const N=L+W,V=N*4,X=t[H|W&255],Q=C[V]/255;let J=E[V],nt=E[V+1],A=E[V+2],F=b[V]/255;const O=Q>.35?1:.15,Y=(Rt(.4,.74,l[N])*(.34+.66*(1-I*.85))*.54+z*.48)*O,Z=Y>.72?.72:Y;J=J*(1-Z)+64*Z,nt=nt*(1-Z)+61*Z,A=A*(1-Z)+55*Z;const $=Math.max(1-Rt(0,.08,W/512),Rt(.92,1,W/512)),yt=1-Rt(0,14,Math.abs(W-S)),wt=q*1.15+z*.5+$*.34+yt*.32,gt=Ei(Rt(.36,.68,d[N]+wt*.46)*wt*O);if(gt>.01){const lt=112+(X-.5)*36-d[N]*26,Et=55+(X-.5)*20-d[N]*14,bt=28+(X-.5)*10;J=J*(1-gt)+lt*gt,nt=nt*(1-gt)+Et*gt,A=A*(1-gt)+bt*gt,.8+gt*.14>F&&(F=.8+gt*.14)}const B=(X-.5)*10;E[V]=J+B,E[V+1]=nt+B,E[V+2]=A+B;const vt=(F+(X-.5)*.06)*255;b[V]=vt,b[V+1]=vt,b[V+2]=vt,_[N]=Q-gt*.08+(X-.5)*.012}}return o.putImageData(x,0,0),c.putImageData(w,0,0),{map:Ze(s,{colorSpace:te,wrapS:Zt,wrapT:Zt,anisotropy:i}),normalMap:Fn(_,512,512,1.55,!1,{wrapS:Zt,wrapT:Zt,anisotropy:i}),roughnessMap:Ze(a,{colorSpace:Me,wrapS:Zt,wrapT:Zt,anisotropy:i})}}function Ug(i){const e=pe(99210),{canvas:n,ctx:s}=Ge(512,512),{canvas:o,ctx:r}=Ge(512,512);s.clearRect(0,0,512,512),s.fillStyle="rgba(18, 34, 16, 0)",s.fillRect(0,0,512,512),r.fillStyle="rgb(174, 174, 174)",r.fillRect(0,0,512,512);const a=[[256,360,-Math.PI*.5,1.04],[186,336,-Math.PI*.66,.96],[326,334,-Math.PI*.34,.96],[122,286,-Math.PI*.78,.9],[390,282,-Math.PI*.22,.9],[256,272,-Math.PI*.5,1.04],[174,240,-Math.PI*.62,.96],[338,238,-Math.PI*.38,.96],[124,198,-Math.PI*.72,.86],[388,196,-Math.PI*.28,.86],[214,170,-Math.PI*.58,.92],[298,168,-Math.PI*.42,.92],[256,134,-Math.PI*.5,.88],[256,208,-Math.PI*.5,.96]];s.lineCap="round";for(let u=0;u<a.length;u++){const[f,h]=a[u];s.strokeStyle=u%2===0?"#2b1f16":"#211710",s.lineWidth=u===0?12:7,s.beginPath(),s.moveTo(256,432),s.quadraticCurveTo((256+f)*.5+(e()-.5)*24,(432+h)*.5,f,h),s.stroke(),r.strokeStyle="rgb(212, 212, 212)",r.lineWidth=u===0?12:7,r.beginPath(),r.moveTo(256,432),r.quadraticCurveTo((256+f)*.5,(432+h)*.5,f,h),r.stroke()}const c=["#142917","#172e19","#1b351b","#142615"],d=["#1f3e20","#244422","#2a4a24","#1d391e"];for(let u=0;u<a.length;u++){const[f,h,g,v]=a[u],m=34,p=h<255;for(let S=0;S<m;S++){const M=(S/(m-1)-.5)*Math.PI*1.62+(e()-.5)*.16,x=g+M,T=(54+e()*38)*v,w=f+(e()-.5)*18,E=h+(e()-.5)*14;for(let C=-1;C<=1;C+=2){const b=x+C*(.045+e()*.055),_=(e()-.5)*11,y=w+Math.cos(b)*T,I=E+Math.sin(b)*T,L=$t(y,18,494),H=$t(I,18,494),q=(w+L)*.5-Math.sin(b)*_,z=(E+H)*.5+Math.cos(b)*_,W=p&&e()>.32?d:c;s.strokeStyle=W[Math.floor(e()*W.length)],s.lineWidth=2.6+e()*1.3,s.beginPath(),s.moveTo(w,E),s.quadraticCurveTo(q,z,L,H),s.stroke();const N=Math.round((.6+e()*.16)*255);r.strokeStyle=`rgb(${N},${N},${N})`,r.lineWidth=3,r.beginPath(),r.moveTo(w,E),r.quadraticCurveTo(q,z,L,H),r.stroke()}s.fillStyle="#36291b",s.beginPath(),s.arc(w,E,2.4,0,Math.PI*2),s.fill()}}const l=xu(s,512,512,18,34,16);for(let u=0;u<l.length;u++)l[u]=Rt(.14,.48,l[u]);return{map:Ze(n,{colorSpace:te,wrapS:Zt,wrapT:Zt,anisotropy:i}),alphaMap:vu(l,512,512,{wrapS:Zt,wrapT:Zt,anisotropy:i}),roughnessMap:Ze(o,{colorSpace:Me,wrapS:Zt,wrapT:Zt,anisotropy:i})}}function Fg(i){const e=pe(48105),{canvas:n,ctx:s}=Ge(512,512),{canvas:o,ctx:r}=Ge(512,512);s.clearRect(0,0,512,512),s.fillStyle="rgba(18, 34, 16, 0)",s.fillRect(0,0,512,512),r.fillStyle="rgb(164, 164, 164)",r.fillRect(0,0,512,512);const a=[["#142612","#1c3419"],["#172d14","#223d1d"],["#1c3419","#264421"],["#203b1c","#2b4d25"],["#264421","#32562a"]],c=[[256,445,256,115],[256,410,130,185],[256,410,382,185],[256,330,155,135],[256,330,355,135],[256,260,110,265],[256,260,400,265]];s.lineCap="round";for(const[u,f,h,g]of c)s.strokeStyle="#292017",s.lineWidth=5,s.beginPath(),s.moveTo(u,f),s.quadraticCurveTo((u+h)*.5,(f+g)*.5+18,h,g),s.stroke(),r.strokeStyle="rgb(208, 208, 208)",r.lineWidth=5,r.beginPath(),r.moveTo(u,f),r.quadraticCurveTo((u+h)*.5,(f+g)*.5+18,h,g),r.stroke();const d=(u,f,h,g,v,m,p)=>{const S=$t(u,108,404),M=$t(f,108,404),x=w=>{w.save(),w.translate(S,M),w.rotate(h),w.beginPath(),w.moveTo(0,0),w.bezierCurveTo(g*.25,-v,g*.72,-v*.78,g,0),w.bezierCurveTo(g*.72,v*.78,g*.25,v,0,0),w.closePath()};x(s);const T=s.createLinearGradient(0,-v,g,v);T.addColorStop(0,m[0]),T.addColorStop(.55,m[1]),T.addColorStop(1,m[0]),s.fillStyle=T,s.fill(),s.strokeStyle="#101f0e",s.lineWidth=1.4,s.stroke(),s.strokeStyle="rgba(18, 36, 15, 0.68)",s.lineWidth=1.6,s.beginPath(),s.moveTo(3,0),s.lineTo(g*.9,0),s.stroke(),s.strokeStyle="rgba(20, 40, 17, 0.52)",s.lineWidth=1;for(let w=.22;w<=.75;w+=.18){const E=g*w,C=v*(1-Math.abs(w-.45)*1.1)*.65;s.beginPath(),s.moveTo(E,0),s.quadraticCurveTo(E+g*.08,-C*.5,E+g*.14,-C),s.moveTo(E,0),s.quadraticCurveTo(E+g*.08,C*.5,E+g*.14,C),s.stroke()}s.restore(),x(r),r.fillStyle=`rgb(${p},${p},${p})`,r.fill(),r.strokeStyle="rgb(176, 176, 176)",r.lineWidth=2,r.beginPath(),r.moveTo(3,0),r.lineTo(g*.88,0),r.stroke(),r.restore()};for(let u=0;u<2;u++){const f=u===0?20:24;for(let h=0;h<f;h++){const g=h/f,v=26+e()*118,m=-Math.PI*.96+g*Math.PI*.92+(e()-.5)*.38,p=256+Math.cos(m)*v*1.1,S=285+Math.sin(m)*v*1.05,M=m+(e()-.5)*.68,x=54+e()*46,T=x*(.29+e()*.1),w=a[u===0?Math.floor(e()*2):2+Math.floor(e()*3)],E=Math.round((.54+e()*.2)*255);d(p,S,M,x,T,w,E)}}const l=xu(s,512,512,18,34,16);for(let u=0;u<l.length;u++)l[u]=Rt(.18,.52,l[u]);return{map:Ze(n,{colorSpace:te,wrapS:Zt,wrapT:Zt,anisotropy:i}),alphaMap:vu(l,512,512,{wrapS:Zt,wrapT:Zt,anisotropy:i}),roughnessMap:Ze(o,{colorSpace:Me,wrapS:Zt,wrapT:Zt,anisotropy:i})}}function Bg(i){const t=i&&i.capabilities&&typeof i.capabilities.getMaxAnisotropy=="function"?Math.min(8,i.capabilities.getMaxAnisotropy()):8;lr=t;const e=Sg(pe(104729));return{asphalt:wg(t,e),blockWall:bg(t,e),mortar_warm:Lo([144,136,124],21001,t,e),mortar_gray:Lo([120,123,128],21002,t,e),mortar_ochre:Lo([140,126,103],21003,t,e),mortar_sage:Lo([113,121,114],21004,t,e),wood_dark:Sl(!1,31001,t,e),wood_fence:Sl(!0,31002,t,e),kawara:Eg(t,e),galvanized:Tg(t,e),concrete_gutter:Ag(t,e),metal_grate:Rg(t,e),concrete_pole:Cg(t,e),manhole:Pg(t,e),window_lit:Lg(t,e),window_dark:Dg(t),lattice_door_lit:Ig(t,e),ac_grille:Ng(t,e),pine_needles:Ug(t),broadleaf:Fg(t)}}function Og(i="三丁目 14-8"){const{canvas:n,ctx:s}=Ge(256,512);let o=5381;for(let v=0;v<i.length;v++)o=(o<<5)+o+i.charCodeAt(v)|0;const r=pe(o>>>0),a=(o&1)===0,c=s.createLinearGradient(0,0,256,512);a?(c.addColorStop(0,"#185942"),c.addColorStop(.55,"#144c38"),c.addColorStop(1,"#0f3c2c")):(c.addColorStop(0,"#184b7a"),c.addColorStop(.55,"#143f69"),c.addColorStop(1,"#0f3154")),s.fillStyle=c,s.fillRect(0,0,256,512),s.strokeStyle="#ece9df",s.lineWidth=7,s.beginPath(),s.roundRect(16,16,224,480,12),s.stroke();const d=String(i).trim().split(/\s+/),l=d[0]||"",u=d.slice(1).join(" ");s.fillStyle="#f2efe6",s.textAlign="center",s.textBaseline="middle";const f='"Hiragino Kaku Gothic ProN", "Yu Gothic", "Meiryo", "Noto Sans JP", sans-serif';if(u){const v=Array.from(l),m=64,p=290,S=$t(Math.floor((p-m)/Math.max(1,v.length)*.82),34,62);s.font=`700 ${S}px ${f}`;const M=(p-m)/Math.max(1,v.length);for(let T=0;T<v.length;T++){const w=m+M*(T+.5);s.fillStyle="rgba(0,0,0,0.28)",s.fillText(v[T],256*.5+2,w+2),s.fillStyle="#f2efe6",s.fillText(v[T],256*.5,w)}s.fillStyle="rgba(236, 233, 223, 0.72)",s.fillRect(48,308,160,4);const x=u.split(/[-ー−]/);x.length===2?(s.font=`800 64px ${f}`,s.fillText(x[0],256*.5,360),s.fillRect(256*.5-24,396,48,6),s.fillText(x[1],256*.5,438)):(s.font=`800 54px ${f}`,s.fillText(u,256*.5,396))}else{const v=Array.from(l),m=$t(Math.floor(380/Math.max(1,v.length)*.8),32,60);s.font=`700 ${m}px ${f}`;const p=360/Math.max(1,v.length);for(let S=0;S<v.length;S++)s.fillText(v[S],256*.5,76+p*(S+.5))}const h=s.createLinearGradient(0,0,0,512);h.addColorStop(0,"rgba(30, 26, 20, 0.28)"),h.addColorStop(.22,"rgba(30, 26, 20, 0.05)"),h.addColorStop(.85,"rgba(24, 22, 18, 0.04)"),h.addColorStop(1,"rgba(24, 22, 18, 0.34)"),s.fillStyle=h,s.fillRect(0,0,256,512);const g=[[10,10,22],[246,14,18],[12,502,26],[244,500,24],[256*.5,28,12],[256*.5,484,13]];for(const[v,m,p]of g)for(let S=0;S<6;S++){const M=v+(r()-.5)*p,x=m+(r()-.5)*p,T=3+r()*(p*.45);s.fillStyle=S%2===0?"rgba(92, 43, 21, 0.82)":"rgba(54, 26, 15, 0.88)",s.beginPath(),s.ellipse(M,x,T,T*(.6+r()*.7),r()*Math.PI,0,Math.PI*2),s.fill()}for(const[v,m]of[[256*.5,34],[256*.5,478]])s.fillStyle="#291c14",s.beginPath(),s.arc(v,m,8.5,0,Math.PI*2),s.fill(),s.fillStyle="#6c5a4b",s.beginPath(),s.arc(v,m,6,0,Math.PI*2),s.fill(),s.strokeStyle="#1f1610",s.lineWidth=2,s.beginPath(),s.moveTo(v-4,m-1),s.lineTo(v+4,m+1),s.stroke();return Ze(n,{colorSpace:te,wrapS:Zt,wrapT:Zt,anisotropy:lr})}function kg(i="佐藤"){const{canvas:n,ctx:s}=Ge(128,256);let o=2166136261;for(let v=0;v<i.length;v++)o^=i.charCodeAt(v),o=Math.imul(o,16777619);const r=pe(o>>>0),a=s.createLinearGradient(0,0,128,256);a.addColorStop(0,"#a6804f"),a.addColorStop(.45,"#b68f5c"),a.addColorStop(1,"#8f6b3e"),s.fillStyle=a,s.fillRect(0,0,128,256);for(let v=2;v<126;v+=2){const m=.04+r()*.09;s.strokeStyle=r()>.45?`rgba(74, 48, 22, ${m.toFixed(3)})`:`rgba(218, 186, 138, ${m.toFixed(3)})`,s.lineWidth=1+r()*1.2,s.beginPath(),s.moveTo(v,0),s.bezierCurveTo(v+(r()-.5)*4,256*.33,v+(r()-.5)*4,256*.66,v+(r()-.5)*3,256),s.stroke()}s.strokeStyle="rgba(42, 26, 12, 0.55)",s.lineWidth=6,s.strokeRect(3,3,122,250),s.strokeStyle="rgba(232, 206, 168, 0.25)",s.lineWidth=2,s.strokeRect(7,7,114,242);const c=s.createLinearGradient(0,0,0,256);c.addColorStop(0,"rgba(35, 22, 10, 0.30)"),c.addColorStop(.25,"rgba(35, 22, 10, 0.0)"),c.addColorStop(.85,"rgba(35, 22, 10, 0.0)"),c.addColorStop(1,"rgba(35, 22, 10, 0.22)"),s.fillStyle=c,s.fillRect(0,0,128,256);const d=Array.from(String(i).trim()||"佐藤"),l=34,f=256-l-30,h=$t(Math.floor(f/Math.max(1,d.length)*.78),26,54);s.fillStyle="#18130f",s.textAlign="center",s.textBaseline="middle",s.font=`700 ${h}px "Yu Mincho", "Hiragino Mincho ProN", "MS PMincho", "Noto Serif JP", serif`;const g=f/Math.max(1,d.length);for(let v=0;v<d.length;v++)s.fillText(d[v],128*.5,l+g*(v+.5));for(const v of[15,241])s.fillStyle="#4a3a26",s.beginPath(),s.arc(128*.5,v,3,0,Math.PI*2),s.fill();return Ze(n,{colorSpace:te,wrapS:Zt,wrapT:Zt,anisotropy:lr})}const yl=`
varying vec3 vLocalDir;

void main() {
  vLocalDir = position;
  vec4 mvPosition = modelViewMatrix * vec4( position, 1.0 );
  gl_Position = projectionMatrix * mvPosition;
}
`,zg=`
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
`,Hg=`
uniform samplerCube uSkyCube;
uniform float uDirectOutput;
varying vec3 vLocalDir;

void main() {
  vec3 dir = normalize( vLocalDir );
  vec3 col = textureCube( uSkyCube, dir ).rgb;
  gl_FragColor = vec4( col, 1.0 );
  if ( uDirectOutput > 0.5 ) {
    #include <tonemapping_fragment>
    #include <colorspace_fragment>
  }
}
`;function Gg(){const i=new Cs(280,48,32),t={uTime:{value:0},uSunDir:{value:un.SUN_DIR.clone().normalize()}},e=new rn({name:"TwilightVolumetricSky",uniforms:t,vertexShader:yl,fragmentShader:zg,side:cn,depthWrite:!1,fog:!1,toneMapped:!1}),n=new et(i,e);n.name="SkyDome",n.frustumCulled=!1,n.renderOrder=-10;let s=null,o=null,r=!1;function a(u){r||(t.uTime.value=u)}function c(u){s||(s=new Jo(512,{type:Sn,generateMipmaps:!1,minFilter:Fe,magFilter:Fe,colorSpace:Un}));const f=new jo,h=new et(i,e);h.frustumCulled=!1,f.add(h);const g=u.getRenderTarget(),v=u.xr.enabled,m=u.toneMapping,p=u.clippingPlanes,S=u.shadowMap.autoUpdate;try{u.xr.enabled=!1,u.toneMapping=An,u.clippingPlanes=[],u.shadowMap.autoUpdate=!1,new Ko(.5,400,s).update(u,f)}finally{f.remove(h),u.shadowMap.autoUpdate=S,u.clippingPlanes=p,u.toneMapping=m,u.xr.enabled=v,u.setRenderTarget(g)}o?o.uniforms.uSkyCube.value=s.texture:o=new rn({name:"TwilightBakedVRSky",uniforms:{uSkyCube:{value:s.texture},uDirectOutput:{value:1}},vertexShader:yl,fragmentShader:Hg,side:cn,depthWrite:!1,fog:!1,toneMapped:!0})}function d(u,f,h=!0){u?(f&&!o&&c(f),o&&(o.uniforms.uDirectOutput.value=h?1:0,o.toneMapped=!!h,n.material=o,r=!0)):(n.material=e,r=!1)}function l(u,f){const h=new Jo(128,{type:Sn,generateMipmaps:!0,minFilter:li,magFilter:Fe,colorSpace:Un}),g=new jo,v=new et(i,e);v.frustumCulled=!1,g.add(v),new Ko(.5,400,h).update(u,g),f.compileCubemapShader();const S=f.fromCubemap(h.texture).texture;return g.remove(v),{envMap:S,cubeRenderTarget:h}}return{mesh:n,uniforms:t,update:a,setVRMode:d,buildEnvMap:l}}class wl{static fromCubeTexture(t){let e=0;const n=new R,s=new R,o=new Kt,r=[0,0,0,0,0,0,0,0,0],a=new Xs,c=a.coefficients;for(let l=0;l<6;l++){const u=t.image[l],f=u.width,h=u.height,g=document.createElement("canvas");g.width=f,g.height=h;const v=g.getContext("2d");v.drawImage(u,0,0,f,h);const m=v.getImageData(0,0,f,h),p=m.data,S=m.width,M=2/S;for(let x=0,T=p.length;x<T;x+=4){o.setRGB(p[x]/255,p[x+1]/255,p[x+2]/255),bl(o,t.colorSpace);const w=x/4,E=-1+(w%S+.5)*M,C=1-(Math.floor(w/S)+.5)*M;switch(l){case 0:n.set(-1,C,-E);break;case 1:n.set(1,C,E);break;case 2:n.set(-E,1,-C);break;case 3:n.set(-E,-1,C);break;case 4:n.set(-E,C,1);break;case 5:n.set(E,C,-1);break}const b=n.lengthSq(),_=4/(Math.sqrt(b)*b);e+=_,s.copy(n).normalize(),Xs.getBasisAt(s,r);for(let y=0;y<9;y++)c[y].x+=r[y]*o.r*_,c[y].y+=r[y]*o.g*_,c[y].z+=r[y]*o.b*_}}const d=4*Math.PI/e;for(let l=0;l<9;l++)c[l].x*=d,c[l].y*=d,c[l].z*=d;return new Oa(a)}static async fromCubeRenderTarget(t,e){const n=t.coordinateSystem===Kn?-1:1;let s=0;const o=new R,r=new R,a=new Kt,c=[0,0,0,0,0,0,0,0,0],d=new Xs,l=d.coefficients,u=e.texture.type,f=e.width;let h;t.isWebGLRenderer&&(u===Sn?h=new Uint16Array(f*f*4):h=new Uint8Array(f*f*4));for(let v=0;v<6;v++){t.isWebGLRenderer?await t.readRenderTargetPixelsAsync(e,0,0,f,f,h,v):h=await t.readRenderTargetPixelsAsync(e,0,0,f,f,0,v);const m=2/f;for(let p=0,S=h.length;p<S;p+=4){let M,x,T;u===Sn?(M=Pr.fromHalfFloat(h[p]),x=Pr.fromHalfFloat(h[p+1]),T=Pr.fromHalfFloat(h[p+2])):(M=h[p]/255,x=h[p+1]/255,T=h[p+2]/255),a.setRGB(M,x,T),bl(a,e.texture.colorSpace);const w=p/4,E=(1-(w%f+.5)*m)*n,C=1-(Math.floor(w/f)+.5)*m;switch(v){case 0:o.set(-1*n,C,E*n);break;case 1:o.set(1*n,C,-E*n);break;case 2:o.set(E,1,-C);break;case 3:o.set(E,-1,C);break;case 4:o.set(E,C,1);break;case 5:o.set(-E,C,-1);break}const b=o.lengthSq(),_=4/(Math.sqrt(b)*b);s+=_,r.copy(o).normalize(),Xs.getBasisAt(r,c);for(let y=0;y<9;y++)l[y].x+=c[y]*a.r*_,l[y].y+=c[y]*a.g*_,l[y].z+=c[y]*a.b*_}}const g=4*Math.PI/s;for(let v=0;v<9;v++)l[v].x*=g,l[v].y*=g,l[v].z*=g;return new Oa(d)}}function bl(i,t){switch(t){case te:i.convertSRGBToLinear();break;case Un:case Me:break;default:console.warn("WARNING: LightProbeGenerator convertColorToLinear() encountered an unsupported color space.");break}return i}const Qt={S_MIN:-10,S_MAX:84,WALK_S_MIN:1.5,WALK_S_MAX:48,ASPHALT_HALF_WIDTH:1.75,GUTTER_INNER:1.75,GUTTER_OUTER:2.17,WALL_LINE:2.22,WALK_HALF_WIDTH:1.88,CROWN_HEIGHT:.032,GUTTER_TOP_Y:.012,LOT_GROUND_Y:.055,CAR_S:41.5,CAR_U:.12};function Mu(i){if(i<=8)return 0;const t=i-8;return .00142*Math.pow(t,2.14)}function Su(i){if(i<=8)return 0;const t=i-8;return .00142*2.14*Math.pow(t,1.14)}function Tn(i,t){const e=Math.abs(t),n=.006*Math.sin(i*.17);if(e<=Qt.ASPHALT_HALF_WIDTH){const o=e/Qt.ASPHALT_HALF_WIDTH,r=Qt.CROWN_HEIGHT*(1-o*o);return Math.max(0,r+n*(1-o*.6))}if(e<=Qt.GUTTER_OUTER)return an(Qt.GUTTER_INNER,Qt.GUTTER_INNER+.04,e)*Qt.GUTTER_TOP_Y;const s=an(Qt.GUTTER_OUTER,Qt.WALL_LINE+.08,e);return Qt.GUTTER_TOP_Y+s*(Qt.LOT_GROUND_Y-Qt.GUTTER_TOP_Y)}function Re(i){const t=Mu(i),e=-i,n=Su(i),s=-1,o=Math.hypot(n,s),r=n/o,a=s/o,c=-a,d=r,l=Math.atan2(r,a);return{s:i,center:new R(t,Tn(i,0),e),tangent:new R(r,0,a),right:new R(c,0,d),yaw:l}}function se(i,t,e=0,n=!0){const s=Re(i),o=n?Tn(i,t):0;return new R(s.center.x+s.right.x*t,o+e,s.center.z+s.right.z*t)}function xs(i,t){let e=-t;for(let a=0;a<3;a++){const c=Mu(e),d=Su(e),l=i-c,u=t+e,f=l*d-u,h=d*d+1;e+=f/h}const n=Re(e),s=i-n.center.x,o=t-n.center.z,r=s*n.right.x+o*n.right.z;return{s:e,u:r,frame:n}}function Vo(i,t=[],e=.34){const{s:n,u:s,frame:o}=xs(i.x,i.z),r=$t(n,Qt.WALK_S_MIN,Qt.WALK_S_MAX),a=Qt.WALK_HALF_WIDTH-e*.5,c=$t(s,-a,a);if(r!==n||c!==s){const d=se(r,c,0,!0);i.x=d.x,i.z=d.z}for(let d=0;d<t.length;d++){const l=t[d],u=l.minX-e,f=l.maxX+e,h=l.minZ-e,g=l.maxZ+e;if(i.x>u&&i.x<f&&i.z>h&&i.z<g){const v=i.x-u,m=f-i.x,p=i.z-h,S=g-i.z,M=Math.min(v,m,p,S);M===v?i.x=u:M===m?i.x=f:M===p?i.z=h:i.z=g}}return{s:r,u:c,frame:o}}const Vn=[{id:"L0",side:-1,sStart:-8,sEnd:1.2,setback:.7,stories:2,wallStyle:"mortar_warm",lowerStyle:"wood_dark",roofStyle:"gable_parallel",fenceStyle:"block",fenceHeight:1.48,gateS:-2,hasLitGenkan:!1,litUpperWindow:!0,hasBalcony:!1,hasACGround:!0,hasACEave:!1,treePocket:null},{id:"L1",side:-1,sStart:2,sEnd:10.6,setback:.85,stories:2,wallStyle:"mortar_gray",lowerStyle:"mortar_gray",roofStyle:"gable_parallel",fenceStyle:"block",fenceHeight:1.52,gateS:7.4,hasLitGenkan:!0,litUpperWindow:!1,hasBalcony:!1,hasACGround:!1,hasACEave:!0,treePocket:{s:10.2,kind:"shrub"}},{id:"L2",side:-1,sStart:11.4,sEnd:20.8,setback:1.65,stories:2,wallStyle:"wood_dark",lowerStyle:"wood_dark",roofStyle:"hip",fenceStyle:"block",fenceHeight:1.46,gateS:12.6,hasLitGenkan:!0,litUpperWindow:!0,hasBalcony:!0,hasACGround:!0,hasACEave:!1,treePocket:{s:15.8,kind:"hero_pine",leanOver:1.35}},{id:"L3",side:-1,sStart:21.8,sEnd:30.2,setback:1.15,stories:2,wallStyle:"mortar_ochre",lowerStyle:"wood_dark",roofStyle:"gable_front",fenceStyle:"wood_tiled",fenceHeight:1.58,gateS:24.4,hasLitGenkan:!1,litUpperWindow:!0,hasBalcony:!0,hasACGround:!0,hasACEave:!1,treePocket:{s:22.8,kind:"broadleaf",leanOver:1.15}},{id:"L4",side:-1,sStart:31.1,sEnd:39.8,setback:.78,stories:2,wallStyle:"mortar_sage",lowerStyle:"mortar_sage",roofStyle:"gable_parallel",fenceStyle:"block",fenceHeight:1.42,gateS:35.8,hasLitGenkan:!0,litUpperWindow:!1,hasBalcony:!0,hasACGround:!0,hasACEave:!0,treePocket:null},{id:"L5",side:-1,sStart:40.7,sEnd:49.5,setback:1,stories:2,wallStyle:"mortar_warm",lowerStyle:"wood_dark",roofStyle:"hip",fenceStyle:"block",fenceHeight:1.38,gateS:44.5,hasLitGenkan:!0,litUpperWindow:!0,hasBalcony:!1,hasACGround:!0,hasACEave:!1,treePocket:{s:47.6,kind:"broadleaf",leanOver:1.1}},{id:"L6",side:-1,sStart:50.4,sEnd:59.8,setback:.85,stories:2,wallStyle:"mortar_gray",lowerStyle:"galvanized",roofStyle:"gable_parallel",fenceStyle:"block",fenceHeight:1.45,gateS:54,hasLitGenkan:!1,litUpperWindow:!0,hasBalcony:!0,hasACGround:!1,hasACEave:!1,treePocket:null},{id:"L7",side:-1,sStart:60.6,sEnd:71,setback:.9,stories:2,wallStyle:"mortar_ochre",lowerStyle:"wood_dark",roofStyle:"hip",fenceStyle:"wood_tiled",fenceHeight:1.5,gateS:65,hasLitGenkan:!0,litUpperWindow:!0,hasBalcony:!1,hasACGround:!1,hasACEave:!1,treePocket:{s:62.5,kind:"hero_pine",leanOver:1}},{id:"R0",side:1,sStart:-8,sEnd:1.4,setback:.65,stories:2,wallStyle:"mortar_gray",lowerStyle:"wood_dark",roofStyle:"gable_front",fenceStyle:"block",fenceHeight:1.42,gateS:-3.2,hasLitGenkan:!1,litUpperWindow:!1,hasBalcony:!1,hasACGround:!0,hasACEave:!1,treePocket:null},{id:"R1",side:1,sStart:2.3,sEnd:11.2,setback:.72,stories:2,wallStyle:"wood_dark",lowerStyle:"wood_dark",roofStyle:"gable_front",fenceStyle:"block",fenceHeight:1.32,gateS:8.6,hasLitGenkan:!0,litUpperWindow:!1,hasBalcony:!1,hasACGround:!0,hasACEave:!0,treePocket:null},{id:"R2",side:1,sStart:12.1,sEnd:21.6,setback:1.75,stories:2,wallStyle:"mortar_warm",lowerStyle:"mortar_warm",roofStyle:"gable_front",fenceStyle:"block",fenceHeight:1.44,gateS:19.6,hasLitGenkan:!1,litUpperWindow:!0,hasBalcony:!0,hasACGround:!0,hasACEave:!1,treePocket:{s:15.2,kind:"hero_pine",leanOver:1.45}},{id:"R3",side:1,sStart:22.5,sEnd:31.4,setback:.92,stories:2,wallStyle:"mortar_sage",lowerStyle:"wood_dark",roofStyle:"gable_parallel",fenceStyle:"wood_tiled",fenceHeight:1.54,gateS:26.2,hasLitGenkan:!0,litUpperWindow:!0,hasBalcony:!0,hasACGround:!0,hasACEave:!1,treePocket:{s:29.8,kind:"broadleaf",leanOver:1.2}},{id:"R4",side:1,sStart:32.3,sEnd:41,setback:.88,stories:2,wallStyle:"mortar_gray",lowerStyle:"mortar_gray",roofStyle:"hip",fenceStyle:"block",fenceHeight:1.4,gateS:36.4,hasLitGenkan:!0,litUpperWindow:!1,hasBalcony:!1,hasACGround:!0,hasACEave:!0,treePocket:null},{id:"R5",side:1,sStart:41.9,sEnd:51,setback:1.05,stories:2,wallStyle:"wood_dark",lowerStyle:"wood_dark",roofStyle:"gable_parallel",fenceStyle:"block",fenceHeight:1.48,gateS:46.2,hasLitGenkan:!1,litUpperWindow:!0,hasBalcony:!0,hasACGround:!0,hasACEave:!1,treePocket:{s:43.4,kind:"broadleaf",leanOver:1.05}},{id:"R6",side:1,sStart:51.9,sEnd:61.5,setback:.9,stories:2,wallStyle:"mortar_ochre",lowerStyle:"mortar_ochre",roofStyle:"gable_front",fenceStyle:"block",fenceHeight:1.44,gateS:56.5,hasLitGenkan:!0,litUpperWindow:!0,hasBalcony:!1,hasACGround:!1,hasACEave:!1,treePocket:null},{id:"R7",side:1,sStart:62.3,sEnd:73,setback:.85,stories:2,wallStyle:"mortar_warm",lowerStyle:"wood_dark",roofStyle:"hip",fenceStyle:"block",fenceHeight:1.45,gateS:67.5,hasLitGenkan:!1,litUpperWindow:!0,hasBalcony:!1,hasACGround:!1,hasACEave:!1,treePocket:null}],yu=[{s:-4.5,side:1,u:2.02,hasLamp:!1,hasTransformer:!1,hasGuyWire:!1},{s:16.8,side:-1,u:-2,hasLamp:!0,hasTransformer:!0,hasGuyWire:!1},{s:33.8,side:-1,u:-2.02,hasLamp:!0,hasTransformer:!1,hasGuyWire:!1},{s:49.5,side:1,u:2.02,hasLamp:!0,hasTransformer:!0,hasGuyWire:!0},{s:66.5,side:-1,u:-2.02,hasLamp:!0,hasTransformer:!1,hasGuyWire:!1}],Do=4,El=new WeakSet;function ds(i,t,e={}){if(!i||!i.isMeshStandardMaterial&&!i.isMeshPhysicalMaterial||El.has(i))return i;El.add(i);const n=e.capillaryWet===!1?0:1,s=e.skyOcclusion===!1?0:1,o=e.bounceStrength??1,r=e.wetHeight??.3,c=Object.prototype.hasOwnProperty.call(i,"customProgramCacheKey")&&typeof i.customProgramCacheKey=="function"?i.customProgramCacheKey.bind(i):null;i.customProgramCacheKey=()=>{const u=c?c():"";return u?`${u}|alley_gi_v1`:"alley_gi_v1"};const l=Object.prototype.hasOwnProperty.call(i,"onBeforeCompile")&&typeof i.onBeforeCompile=="function"?i.onBeforeCompile.bind(i):null;return i.onBeforeCompile=(u,f)=>{l&&l(u,f),u.uniforms.uGiBouncePos=t.uGiBouncePos,u.uniforms.uGiBounceCol=t.uGiBounceCol,u.uniforms.uGiSkyBounce=t.uGiSkyBounce,u.uniforms.uGiTime=t.uGiTime,u.uniforms.uGiCapillaryWet={value:n},u.uniforms.uGiSkyOcclusion={value:s},u.uniforms.uGiBounceStrength={value:o},u.uniforms.uGiWetHeight={value:r};const h=`varying vec3 vGiWorldPos;
`;u.vertexShader.includes("#include <clipping_planes_pars_vertex>")?u.vertexShader=u.vertexShader.replace("#include <clipping_planes_pars_vertex>",`#include <clipping_planes_pars_vertex>
${h}`):u.vertexShader=u.vertexShader.replace("void main()",`${h}void main()`);const g=`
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
uniform vec4 uGiBouncePos[ 4 ];
uniform vec4 uGiBounceCol[ 4 ];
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

  // Fast branchless 4-lobe wet-road indirect bounce GI (zero sqrt, zero branch divergence!)
  vec3 warmBounceIrradiance = vec3( 0.0 );
  for ( int i = 0; i < 4; i ++ ) {
    vec4 bPosRad = uGiBouncePos[ i ];
    vec4 bColInt = uGiBounceCol[ i ];
    vec3 toBounce = bPosRad.xyz - vGiWorldPos;
    float distSq = dot( toBounce, toBounce ) + 0.55;
    float invRadSq = bPosRad.w; // precomputed 1.0 / (radius * radius)
    float rangeFade = clamp( 1.0 - distSq * invRadSq, 0.0, 1.0 );
    warmBounceIrradiance += ( bColInt.rgb * bColInt.a ) * ( ( rangeFade * rangeFade ) / distSq );
  }

  float upFacingFloorBounce = clamp( -giWorldN.y * 0.5 + 0.5, 0.0, 1.0 );
  warmBounceIrradiance += uGiSkyBounce * ( 0.14 * upFacingFloorBounce );

  reflectedLight.indirectDiffuse += warmBounceIrradiance * bounceDirWeight * uGiBounceStrength * material.diffuseColor * RECIPROCAL_PI;
}
`;u.fragmentShader=u.fragmentShader.replace("#include <lights_fragment_end>",`#include <lights_fragment_end>
${p}`)},i.needsUpdate=!0,i}function Wg(i){const t=i.sh;t.coefficients[0].set(.19,.24,.4),t.coefficients[1].set(.14,.19,.36),t.coefficients[2].set(-.14,-.07,-.04),t.coefficients[3].set(-.03,-.02,.01),t.coefficients[4].set(0,0,0),t.coefficients[5].set(-.015,-.01,.01),t.coefficients[6].set(.025,.035,.075),t.coefficients[7].set(.03,.015,.01),t.coefficients[8].set(-.015,-.01,.02)}function Vg(){const t=document.createElement("canvas");t.width=128,t.height=128;const e=t.getContext("2d"),n=128*.5,s=e.createRadialGradient(n,n,0,n,n,n);s.addColorStop(0,"rgba(255, 255, 255, 1.0)"),s.addColorStop(.16,"rgba(255, 240, 220, 0.68)"),s.addColorStop(.42,"rgba(255, 210, 175, 0.20)"),s.addColorStop(.72,"rgba(255, 185, 145, 0.04)"),s.addColorStop(1,"rgba(255, 180, 140, 0.0)"),e.fillStyle=s,e.fillRect(0,0,128,128);const o=new Ve(t);return o.colorSpace=te,o.needsUpdate=!0,o}function Xg(i,t,e,n){t.shadowMap.enabled=!0,t.shadowMap.type=Va,t.extensions.get("EXT_color_buffer_float"),t.extensions.get("EXT_color_buffer_half_float");const s={uGiBouncePos:{value:Array.from({length:Do},()=>new be(0,-100,0,0))},uGiBounceCol:{value:Array.from({length:Do},()=>new be(0,0,0,0))},uGiSkyBounce:{value:new Kt(2833768)},uGiTime:{value:0}},o=new ka(t),{envMap:r,cubeRenderTarget:a}=e.buildEnvMap(t,o);o.dispose(),i.environment=r,i.environmentIntensity=.72;const c=new Oa;c.name="AlleyTwilightLightProbe",c.intensity=.62,Wg(c),i.add(c);let d=!1;t.capabilities.textureTypeReadable(Sn)&&wl.fromCubeRenderTarget(t,a).then(w=>{if(!d)c.sh.copy(w.sh);else for(let E=0;E<9;E++)c.sh.coefficients[E].lerp(w.sh.coefficients[E],.35)}).catch(()=>{});const l=new R(un.SUN_DIR.x,.36,un.SUN_DIR.z).normalize(),u=new If(16754294,.52);u.name="TwilightSunRimLight",u.target.position.set(2.2,0,-28),u.position.copy(u.target.position).addScaledVector(l,68),u.castShadow=!0,u.shadow.mapSize.set(1024,1024),u.shadow.bias=-6e-4,u.shadow.normalBias=.025,u.shadow.camera.near=6,u.shadow.camera.far=135,u.shadow.camera.left=-24,u.shadow.camera.right=24,u.shadow.camera.top=20,u.shadow.camera.bottom=-16,u.shadow.camera.updateProjectionMatrix(),i.add(u),i.add(u.target);const f=new Rf(5403832,2499368,.42);f.name="TwilightHemisphereFill",i.add(f);const h=Vg(),g=new le;g.name="AlleyAnchorLights",i.add(g);const v=[],m=new Kt;function p(){for(v.length=0;g.children.length>0;){const w=g.children[0];g.remove(w),w.material&&w.material.dispose()}for(let w=0;w<Do;w++)s.uGiBouncePos.value[w].set(0,-100,0,0),s.uGiBounceCol.value[w].set(0,0,0,0)}function S(w,E,C,b){const _=new au({map:h,color:E,transparent:!0,opacity:b,blending:qo,depthWrite:!1,fog:!1,toneMapped:!1}),y=new cf(_);y.position.copy(w),y.scale.set(C,C,1),g.add(y),v.push({sprite:y,baseScale:C,baseOpacity:b,phase:w.z*.73+w.x*1.1})}function M(){p();const w=n?.lightAnchors??[];if(w.length===0)return;const E=[],C=[],b=[];for(let N=0;N<w.length;N++){const V=w[N];!V||!V.position||(V.type==="streetlamp"?E.push(V):V.type==="headlight"?C.push(V):b.push(V))}E.sort((N,V)=>V.position.z-N.position.z);const _=16756306,y=16751938,I=16773330,L=1;for(let N=0;N<E.length;N++){const V=E[N],X=_,Q=(V.intensity??12)*1.55,J=Math.max(V.distance??18,20);if(N<L){const nt=new $c(X,Q,J,1.55);nt.position.copy(V.position),g.add(nt)}S(V.position,X,1.55,.42)}if(C.length>0){const N=new R,V=new R;for(let Q=0;Q<C.length;Q++){const J=C[Q];N.add(J.position),V.add(J.direction?J.direction:new R(-.08,-.09,1)),S(J.position,I,1.55,.5)}N.divideScalar(C.length),V.normalize();const X=new Pf(I,92,44,Math.PI*.26,.65,1.32);X.position.copy(N),X.target.position.copy(N).addScaledVector(V,15),X.castShadow=!0,X.shadow.mapSize.set(512,512),X.shadow.bias=-8e-4,X.shadow.normalBias=.02,X.shadow.camera.near=.5,X.shadow.camera.far=44,g.add(X),g.add(X.target)}const H=new R(0,1.56,-9);b.sort((N,V)=>{const X=(N.type==="porch"?-14:0)+(N.position.y<3?-8:6)+N.position.distanceTo(H),Q=(V.type==="porch"?-14:0)+(V.position.y<3?-8:6)+V.position.distanceTo(H);return X-Q});const q=1;for(let N=0;N<b.length;N++){const V=b[N],X=V.type==="porch",Q=y;if(N<q){const J=(V.intensity??3.2)*2.25,nt=9.5,A=new $c(Q,J,nt,1.75);A.position.copy(V.position),g.add(A)}X&&S(V.position,Q,.78,.3)}const z=[...E.slice(0,2).map(N=>({a:N,weight:100-Math.abs(N.position.z+18)*.5,isHeadlight:!1})),...C.length>0?[{a:C[0],weight:92,isHeadlight:!0}]:[],...b.slice(0,2).map(N=>({a:N,weight:(N.type==="porch"?88:40)-Math.abs(N.position.z+9)*.8,isHeadlight:!1}))];z.sort((N,V)=>V.weight-N.weight);const W=Math.min(Do,z.length);for(let N=0;N<W;N++){const{a:V,isHeadlight:X}=z[N],Q=X?I:V.type==="streetlamp"?_:y;m.setHex(Q);let J=V.position.x,nt=V.position.z,A=10,F=.52;if(X){const O=V.direction?V.direction:new R(-.08,-.1,1);J+=O.x*6,nt+=O.z*6,A=15,F=.68}else V.type==="streetlamp"?(A=13,F=.62):V.type==="porch"&&(J*=.85,A=9,F=.52);s.uGiBouncePos.value[N].set(J,.05,nt,1/(A*A)),s.uGiBounceCol.value[N].set(m.r,m.g,m.b,F)}}function x(){const w=new Jo(64,{type:Sn,generateMipmaps:!1,minFilter:Fe,magFilter:Fe,colorSpace:Un}),E=new Ko(.15,240,w),C=se(14,0,1.6,!0);return E.position.copy(C),E.update(t,i),t.capabilities.textureTypeReadable(Sn)?wl.fromCubeRenderTarget(t,w).then(b=>{d=!0;for(let _=0;_<9;_++)c.sh.coefficients[_].lerp(b.sh.coefficients[_],.45);return c}).catch(()=>c).finally(()=>{w.dispose()}):(w.dispose(),Promise.resolve(c))}function T(w){s.uGiTime.value=w;for(let E=0;E<v.length;E++){const C=v[E],b=1+.025*Math.sin(w*2.1+C.phase);C.sprite.scale.setScalar(C.baseScale*b),C.sprite.material.opacity=C.baseOpacity*(.96+.04*Math.cos(w*1.7+C.phase))}}return{envMap:r,giUniforms:s,lightProbe:c,populateAnchorLights:M,captureSceneGIProbe:x,update:T}}function qg(i,t={}){const e=t.planeY??un.REFLECTION_PLANE_Y,n=t.scale??.55;let s=t.vrResolution??256,o=t.vrFrameInterval??3,r=1,a=!0;const c=new Lt;i.getDrawingBufferSize(c);const d=Math.max(2,Math.floor(c.x*n)),l=Math.max(2,Math.floor(c.y*n)),u=new jn(d,l,{type:Sn,format:Mn,minFilter:Fe,magFilter:Fe,depthBuffer:!0,generateMipmaps:!1,colorSpace:Un}),f=new pn,h=new Vt,g=new R,v=new R,m=new R,p=new R,S=new Vt,M=new Oe(0,0,0,"YXZ"),x=new Ce,T=new Ce,w=new R(1e9,1e9,1e9),E=new Ce(0,0,0,1),C=new wi(new R(0,1,0),-e+.02);let b=!1,_=0,y=!0;function I(z,W){if(b)return;const N=i.getPixelRatio(),V=Math.max(2,Math.floor(z*N*n)),X=Math.max(2,Math.floor(W*N*n));(V!==u.width||X!==u.height)&&u.setSize(V,X)}function L(z,W=window.innerWidth,N=window.innerHeight){b=!!z,_=0,y=!0,b?(u.width!==s||u.height!==s)&&u.setSize(s,s):I(W,N)}function H(z={}){typeof z.enabled=="boolean"&&(a=z.enabled),typeof z.vrResolution=="number"&&(s=Math.max(64,Math.floor(z.vrResolution)),b&&u.setSize(s,s)),typeof z.vrFrameInterval=="number"&&(o=Math.max(1,Math.floor(z.vrFrameInterval))),typeof z.desktopFrameInterval=="number"&&(r=Math.max(1,Math.floor(z.desktopFrameInterval))),_=0,y=!0}function q(z,W,N=[],V=null){if(!W||!a)return;const X=!!(i.xr&&i.xr.isPresenting);if(X&&V&&V.position&&V.quaternion?(g.copy(V.position),M.setFromQuaternion(V.quaternion,"YXZ"),M.x=$t(M.x,-.52,.35),M.z=0,x.setFromEuler(M),T.copy(x),S.makeRotationFromQuaternion(x)):(W.updateMatrixWorld(),g.setFromMatrixPosition(W.matrixWorld),S.extractRotation(W.matrixWorld),T.setFromRotationMatrix(S)),g.y<=e)return;const Q=g.distanceToSquared(w)>15e-5,J=T.angleTo(E)>.0025,nt=X?o:r;if(!y){if(!Q&&!J)return;if(nt>1){const B=_%nt===0;if(_+=1,!B)return}}y=!1,w.copy(g),E.copy(T),f.position.set(g.x,2*e-g.y,g.z),v.set(0,0,-1).applyMatrix4(S).add(g),m.set(v.x,2*e-v.y,v.z),p.set(0,1,0).applyMatrix4(S),p.y=-p.y,f.up.copy(p),f.lookAt(m),X?(f.fov=112,f.aspect=1,f.near=.08,f.far=340,f.zoom=1,f.updateProjectionMatrix()):(f.fov=W.fov,f.aspect=W.aspect,f.near=W.near,f.far=W.far,f.zoom=W.zoom,f.projectionMatrix.copy(W.projectionMatrix),f.projectionMatrixInverse.copy(W.projectionMatrixInverse)),f.updateMatrixWorld(),h.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),h.multiply(f.projectionMatrix),h.multiply(f.matrixWorldInverse);const A=Array.isArray(N)?N:[N],F=new Array(A.length);for(let B=0;B<A.length;B++){const vt=A[B];vt&&(F[B]=vt.visible,vt.visible=!1)}const O=i.getRenderTarget(),G=i.getActiveCubeFace(),Y=i.getActiveMipmapLevel(),Z=i.xr.enabled,$=i.shadowMap.autoUpdate,yt=i.clippingPlanes,wt=i.autoClear,gt=i.toneMapping;try{i.xr.enabled=!1,i.toneMapping=An,i.shadowMap.autoUpdate=!1,i.clippingPlanes=[C],i.setRenderTarget(u),i.state.buffers.depth.setMask(!0),i.autoClear=!0,i.clear(),i.render(z,f)}finally{for(let B=0;B<A.length;B++){const vt=A[B];vt&&(vt.visible=F[B])}i.toneMapping=gt,i.clippingPlanes=yt,i.shadowMap.autoUpdate=$,i.xr.enabled=Z,i.autoClear=wt,i.setRenderTarget(O,G,Y)}}return{renderTarget:u,texture:u.texture,textureMatrix:h,planeY:e,update:q,setSize:I,setVRMode:L,setConfig:H}}const Ws=`
varying vec2 vUv;

void main() {
  vUv = uv;
  gl_Position = vec4( position.xy, 0.0, 1.0 );
}
`,Yg=`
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
`,$g=`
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
`,Zg=`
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
`,Kg=`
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
`,Jg=`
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
`;function jg(){const i=new Se,t=new Float32Array([-1,-1,0,3,-1,0,-1,3,0]),e=new Float32Array([0,0,2,0,0,2]);return i.setAttribute("position",new Le(t,3)),i.setAttribute("uv",new Le(e,2)),i}function $r(i,t,e=0,n=!1){return new jn(Math.max(1,i),Math.max(1,t),{type:Sn,format:Mn,minFilter:Fe,magFilter:Fe,depthBuffer:n,resolveDepthBuffer:!1,generateMipmaps:!1,samples:e,colorSpace:Un})}function Qg(i,t,e){i.extensions.get("EXT_color_buffer_float"),i.extensions.get("EXT_color_buffer_half_float"),i.toneMapping=An,i.outputColorSpace=te;const n=0,s=new Lt;i.getDrawingBufferSize(s);let o=Math.max(2,s.x),r=Math.max(2,s.y);const a=$r(o,r,n,!0),c=3,d=[],l=[];for(let V=0;V<c;V++){const X=1<<V+1,Q=Math.max(1,Math.floor(o/X)),J=Math.max(1,Math.floor(r/X));d.push($r(Q,J,0,!1)),V<c-1&&l.push($r(Q,J,0,!1))}const u=8,f=new jn(u,u,{type:Jn,format:Mn,minFilter:mn,magFilter:mn,depthBuffer:!1,generateMipmaps:!1}),h=new Uint8Array(u*u*4),g=jg(),v=new cc(-1,1,1,-1,0,1),m=new jo,p=new et(g,null);p.frustumCulled=!1,m.add(p);const S={uExposure:{value:1.08},uBloomIntensity:{value:.24},uThreshold:{value:1.35},uKnee:{value:.65},uSpread:{value:1.05},uDistortion:{value:.032},uChroma:{value:.0014},uGrain:{value:.022},uVignette:{value:.24},uTime:{value:0}},M=new rn({name:"BloomPrefilter",vertexShader:Ws,fragmentShader:Yg,uniforms:{tDiffuse:{value:a.texture},uTexelSize:{value:new Lt(1/o,1/r)},uThreshold:S.uThreshold,uKnee:S.uKnee},depthTest:!1,depthWrite:!1,toneMapped:!1,fog:!1}),x=new rn({name:"BloomDownsample",vertexShader:Ws,fragmentShader:$g,uniforms:{tDiffuse:{value:null},uTexelSize:{value:new Lt}},depthTest:!1,depthWrite:!1,toneMapped:!1,fog:!1}),T=new rn({name:"BloomUpsample",vertexShader:Ws,fragmentShader:Zg,uniforms:{tLowMip:{value:null},tCurrMip:{value:null},uTexelSize:{value:new Lt},uSpread:S.uSpread},depthTest:!1,depthWrite:!1,toneMapped:!1,fog:!1}),w=new rn({name:"AutoExposureLogLum",vertexShader:Ws,fragmentShader:Kg,uniforms:{tScene:{value:a.texture}},depthTest:!1,depthWrite:!1,toneMapped:!1,fog:!1}),E=new rn({name:"BodyCamAgXComposite",vertexShader:Ws,fragmentShader:Jg,uniforms:{tScene:{value:a.texture},tBloom:{value:l[0].texture},uExposure:S.uExposure,uBloomIntensity:S.uBloomIntensity,uDistortion:S.uDistortion,uChroma:S.uChroma,uGrain:S.uGrain,uVignette:S.uVignette,uTime:S.uTime},depthTest:!1,depthWrite:!1,toneMapped:!1,fog:!1});let C=1.08,b=1.08,_=1,y=0,I=0;function L(V,X){p.material=V,i.setRenderTarget(X),i.render(m,v)}function H(V){L(w,f),i.readRenderTargetPixels(f,0,0,u,u,h);let X=0,Q=0,J=0;for(let nt=0;nt<u;nt++){const A=(nt+.5)/u-.5;for(let F=0;F<u;F++){const O=(F+.5)/u-.5,G=.25+1.35*Math.exp(-(O*O+A*A)*5.2),Y=(nt*u+F)*4,yt=(h[Y]*256+h[Y+1])/65535*11-7,wt=h[Y+2]/255*4;X+=yt*G,Q+=wt*G,J+=G}}if(J>.001){const nt=X/J,A=Q/J,F=Math.pow(2,nt),O=A*A,G=Math.max(.5*F+.5*O,.015),$=1.08*Math.pow(.09/G,.33)*_;b=Math.min(1.55,Math.max(.65,$)),V&&(C=b)}}function q(V,X){const Q=i.getPixelRatio();o=Math.max(2,Math.floor(V*Q)),r=Math.max(2,Math.floor(X*Q)),a.setSize(o,r);for(let J=0;J<c;J++){const nt=1<<J+1,A=Math.max(1,Math.floor(o/nt)),F=Math.max(1,Math.floor(r/nt));d[J].setSize(A,F),J<c-1&&l[J].setSize(A,F)}}function z(V=.016,X){const Q=Math.min(Math.max(Number.isFinite(V)?V:.016,0),.1);X!==void 0&&Number.isFinite(X)?I=X:I+=Q,S.uTime.value=I;const J=i.autoClear,nt=i.getRenderTarget();try{i.autoClear=!0,i.setRenderTarget(a),i.clear(),i.render(t,e),(y===0||y%30===1)&&H(y===0);const A=1-Math.exp(-1.8*Q);C+=(b-C)*A,S.uExposure.value=C,M.uniforms.uTexelSize.value.set(1/o,1/r),L(M,d[0]);for(let F=1;F<c;F++){const O=d[F-1];x.uniforms.tDiffuse.value=O.texture,x.uniforms.uTexelSize.value.set(1/O.width,1/O.height),L(x,d[F])}for(let F=c-2;F>=0;F--){const O=F===c-2?d[F+1]:l[F+1],G=d[F];T.uniforms.tLowMip.value=O.texture,T.uniforms.tCurrMip.value=G.texture,T.uniforms.uTexelSize.value.set(1/O.width,1/O.height),L(T,l[F])}L(E,null)}finally{i.autoClear=J,nt!==null&&i.setRenderTarget(nt)}y++}function W(){return C}function N(V){_=Math.max(.1,Number(V)||1)}return{render:z,setSize:q,getExposure:W,setExposureBias:N,uniforms:S}}function Qn(i,t=!1){const e=i[0].index!==null,n=new Set(Object.keys(i[0].attributes)),s=new Set(Object.keys(i[0].morphAttributes)),o={},r={},a=i[0].morphTargetsRelative,c=new Se;let d=0;for(let l=0;l<i.length;++l){const u=i[l];let f=0;if(e!==(u.index!==null))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+l+". All geometries must have compatible attributes; make sure index attribute exists among all geometries, or in none of them."),null;for(const h in u.attributes){if(!n.has(h))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+l+'. All geometries must have compatible attributes; make sure "'+h+'" attribute exists among all geometries, or in none of them.'),null;o[h]===void 0&&(o[h]=[]),o[h].push(u.attributes[h]),f++}if(f!==n.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+l+". Make sure all geometries have the same number of attributes."),null;if(a!==u.morphTargetsRelative)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+l+". .morphTargetsRelative must be consistent throughout all geometries."),null;for(const h in u.morphAttributes){if(!s.has(h))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+l+".  .morphAttributes must be consistent throughout all geometries."),null;r[h]===void 0&&(r[h]=[]),r[h].push(u.morphAttributes[h])}if(t){let h;if(e)h=u.index.count;else if(u.attributes.position!==void 0)h=u.attributes.position.count;else return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+l+". The geometry must have either an index or a position attribute"),null;c.addGroup(d,h,l),d+=h}}if(e){let l=0;const u=[];for(let f=0;f<i.length;++f){const h=i[f].index;for(let g=0;g<h.count;++g)u.push(h.getX(g)+l);l+=i[f].attributes.position.count}c.setIndex(u)}for(const l in o){const u=Tl(o[l]);if(!u)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+l+" attribute."),null;c.setAttribute(l,u)}for(const l in r){const u=r[l][0].length;if(u===0)break;c.morphAttributes=c.morphAttributes||{},c.morphAttributes[l]=[];for(let f=0;f<u;++f){const h=[];for(let v=0;v<r[l].length;++v)h.push(r[l][v][f]);const g=Tl(h);if(!g)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+l+" morphAttribute."),null;c.morphAttributes[l].push(g)}}return c}function Tl(i){let t,e,n,s=-1,o=0;for(let d=0;d<i.length;++d){const l=i[d];if(t===void 0&&(t=l.array.constructor),t!==l.array.constructor)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.array must be of consistent array types across matching attributes."),null;if(e===void 0&&(e=l.itemSize),e!==l.itemSize)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.itemSize must be consistent across matching attributes."),null;if(n===void 0&&(n=l.normalized),n!==l.normalized)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.normalized must be consistent across matching attributes."),null;if(s===-1&&(s=l.gpuType),s!==l.gpuType)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.gpuType must be consistent across matching attributes."),null;o+=l.count*e}const r=new t(o),a=new Le(r,e,n);let c=0;for(let d=0;d<i.length;++d){const l=i[d];if(l.isInterleavedBufferAttribute){const u=c/e;for(let f=0,h=l.count;f<h;f++)for(let g=0;g<e;g++){const v=l.getComponent(f,g);a.setComponent(f+u,g,v)}}else r.set(l.array,c);c+=l.count*e}return s!==void 0&&(a.gpuType=s),a}function Vs(i){return i?i.isTexture?{map:i,normalMap:null,roughnessMap:null,puddleMap:null}:{map:i.map||null,normalMap:i.normalMap||null,roughnessMap:i.roughnessMap||null,bumpMap:i.bumpMap||null,puddleMap:i.puddleMap||null}:{map:null,normalMap:null,roughnessMap:null,puddleMap:null}}function Wi(i,t,e,{srgb:n=!0,repeat:s=[1,1]}={}){const o=document.createElement("canvas");o.width=i,o.height=t;const r=o.getContext("2d");e(r,i,t);const a=new Ve(o);return a.wrapS=We,a.wrapT=We,a.repeat.set(s[0],s[1]),a.colorSpace=n?te:Me,a.anisotropy=8,a.needsUpdate=!0,a}function t1(){const i=pe(9101),t=Wi(512,512,(n,s,o)=>{n.fillStyle="#36383d",n.fillRect(0,0,s,o);for(let r=0;r<16e3;r++){const a=i()*s,c=i()*o,d=Math.floor(38+i()*48);n.fillStyle=`rgb(${d},${d+1},${d+3})`,n.fillRect(a,c,1+i()*2,1+i()*2)}n.strokeStyle="rgba(12,13,16,0.72)",n.lineWidth=1.4;for(let r=0;r<18;r++){n.beginPath();let a=i()*s,c=i()*o;n.moveTo(a,c);for(let d=0;d<10;d++)a+=(i()-.5)*34,c+=(i()-.5)*34,n.lineTo(a,c);n.stroke()}}),e=Wi(256,256,(n,s,o)=>{n.fillStyle="#d4d4d4",n.fillRect(0,0,s,o);for(let r=0;r<4e3;r++){const a=Math.floor(175+i()*70);n.fillStyle=`rgb(${a},${a},${a})`,n.fillRect(i()*s,i()*o,2,2)}},{srgb:!1});return{map:t,normalMap:null,roughnessMap:e,puddleMap:null}}function e1(){const i=pe(4012);return{map:Wi(256,256,(e,n,s)=>{e.fillStyle="#6c6b66",e.fillRect(0,0,n,s);for(let o=0;o<5500;o++){const r=Math.floor(86+i()*52);e.fillStyle=`rgba(${r},${r-1},${r-3},0.35)`,e.fillRect(i()*n,i()*s,1+i()*3,1+i()*3)}for(let o=0;o<40;o++){const r=Math.floor(45+i()*30);e.fillStyle=`rgba(${r},${r+2},${r-4},0.16)`,e.beginPath(),e.arc(i()*n,i()*s,8+i()*20,0,Math.PI*2),e.fill()}})}}function n1(){const i=pe(7711),t=Wi(256,256,(n,s,o)=>{n.fillStyle="#3f2e24",n.fillRect(0,0,s,o);for(let a=0;a<1800;a++)n.fillStyle=i()>.5?"rgba(92,54,32,0.28)":"rgba(28,24,22,0.3)",n.fillRect(i()*s,i()*o,3+i()*7,2+i()*5);n.strokeStyle="rgba(130,115,105,0.45)",n.lineWidth=2.2;const r=16;for(let a=0;a<o;a+=r)for(let c=0;c<s;c+=r){const d=(c/r+a/r|0)%2===0;n.beginPath(),d?(n.moveTo(c+4,a+4),n.lineTo(c+12,a+12)):(n.moveTo(c+12,a+4),n.lineTo(c+4,a+12)),n.stroke()}}),e=Wi(256,256,(n,s,o)=>{n.fillStyle="#606060",n.fillRect(0,0,s,o),n.strokeStyle="#ececec",n.lineWidth=3;const r=16;for(let a=0;a<o;a+=r)for(let c=0;c<s;c+=r){const d=(c/r+a/r|0)%2===0;n.beginPath(),d?(n.moveTo(c+4,a+4),n.lineTo(c+12,a+12)):(n.moveTo(c+12,a+4),n.lineTo(c+4,a+12)),n.stroke()}},{srgb:!1});return{map:t,bumpMap:e}}function i1(){return{map:Wi(256,256,(t,e,n)=>{const s=e*.5,o=n*.5;t.fillStyle="#2d2f33",t.fillRect(0,0,e,n),t.strokeStyle="#52565c",t.lineWidth=4;for(let r=24;r<=112;r+=22)t.beginPath(),t.arc(s,o,r,0,Math.PI*2),t.stroke();for(let r=0;r<16;r++){const a=r/16*Math.PI*2;t.beginPath(),t.moveTo(s+Math.cos(a)*26,o+Math.sin(a)*26),t.lineTo(s+Math.cos(a)*114,o+Math.sin(a)*114),t.stroke()}}),normalMap:null,roughnessMap:null}}function s1(){return Wi(128,160,(i,t,e)=>{i.fillStyle="#2a2d31",i.fillRect(0,0,t,e),i.strokeStyle="#4e545c",i.lineWidth=6,i.strokeRect(8,8,t-16,e-16),i.fillStyle="#60666e",i.font="bold 26px sans-serif",i.textAlign="center",i.textBaseline="middle",i.fillText("仕切弁",t/2,e/2)})}function o1(i,t){const e=Qt.S_MIN,n=Qt.S_MAX,s=Qt.ASPHALT_HALF_WIDTH+.035,o=120,r=14,a=r+1,c=o+1,d=a*c,l=new Float32Array(d*3),u=new Float32Array(d*2),f=new Float32Array(d*2),h=t>8||i>8;let g=0,v=0;for(let S=0;S<=o;S++){const M=S/o,x=e+M*(n-e),T=Re(x);for(let w=0;w<=r;w++){const E=w/r,C=-s+E*(s*2),b=Math.abs(C);let _;if(b<=Qt.ASPHALT_HALF_WIDTH)_=Tn(x,C);else{const y=b-Qt.ASPHALT_HALF_WIDTH;_=Math.max(-.012,Tn(x,Qt.ASPHALT_HALF_WIDTH)-y*.25)}l[g]=T.center.x+T.right.x*C,l[g+1]=_,l[g+2]=T.center.z+T.right.z*C,h?(u[v]=E,u[v+1]=M):(u[v]=(C+s)/(2.5*Math.max(i,.5)),u[v+1]=(x-e)/(2.5*Math.max(t,.5))),f[v]=x,f[v+1]=C,g+=3,v+=2}}const m=[];for(let S=0;S<o;S++)for(let M=0;M<r;M++){const x=S*a+M,T=x+1,w=(S+1)*a+M,E=w+1;m.push(x,T,E),m.push(x,E,w)}const p=new Se;return p.setAttribute("position",new Le(l,3)),p.setAttribute("uv",new Le(u,2)),p.setAttribute("aAlleyCoord",new Le(f,2)),p.setIndex(m),p.computeVertexNormals(),p}function r1(i,t,e,n){const s=new Ut({map:i.map||null,normalMap:i.normalMap||null,normalScale:new Lt(1.15,1.15),roughnessMap:i.roughnessMap||null,roughness:1,metalness:.04,envMapIntensity:1});typeof n=="function"&&n(s,e);const o=s.onBeforeCompile,r=s.customProgramCacheKey?s.customProgramCacheKey.bind(s):null,a=i.puddleMap||null,c=t?.texture||null,d=t?.textureMatrix?.value||t?.textureMatrix,l={uPuddleMap:{value:a},uHasPuddleMap:{value:a?1:0},uReflectionMap:{value:c},uHasReflection:{value:c?1:0},uReflectionMatrix:{value:d&&d.isMatrix4?d.clone():new Vt},uTime:{value:0}};return s.customProgramCacheKey=()=>(r?r():"")+"|alley_wet_asphalt_v2",s.onBeforeCompile=(u,f)=>{typeof o=="function"&&o(u,f),Object.assign(u.uniforms,l),u.vertexShader=u.vertexShader.replace("#include <common>",`#include <common>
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
`:"",x=S==="#include <lights_fragment_end>"?"":`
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

  float stretchStep = ( 1.0 - roadPuddleZone ) * 0.032;
  vec3 dampRefl = vec3( 0.0 );
  dampRefl += texture2D( uReflectionMap, clamp( dampUvBase + vec2( 0.0, -0.85 * stretchStep ), vec2( 0.002 ), vec2( 0.998 ) ) ).rgb * 0.28;
  dampRefl += texture2D( uReflectionMap, clamp( dampUvBase, vec2( 0.002 ), vec2( 0.998 ) ) ).rgb * 0.44;
  dampRefl += texture2D( uReflectionMap, clamp( dampUvBase + vec2( 0.0, 0.85 * stretchStep ), vec2( 0.002 ), vec2( 0.998 ) ) ).rgb * 0.28;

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
}${x}
`)},{mat:s,customUniforms:l}}function a1(i,t,e){const n=Qt.S_MIN-2,s=Qt.S_MAX+12,o=140,r=[2.14,2.26,2.95,4.4,9.5,18.5],a=r.length,c=[];for(const f of[-1,1]){const h=[],g=[],v=[],m=[];for(let S=0;S<=o;S++){const M=n+S/o*(s-n),x=Re(M);for(let T=0;T<a;T++){const w=r[T],E=f*w,C=Tn(M,w);h.push(x.center.x+x.right.x*E,C,x.center.z+x.right.z*E),g.push(w*.55,M*.55),w<2.35?v.push(.24,.25,.23):w<4?v.push(.32,.31,.29):v.push(.14,.145,.135)}}for(let S=0;S<o;S++)for(let M=0;M<a-1;M++){const x=S*a+M,T=x+1,w=(S+1)*a+M,E=w+1;f===1?m.push(x,T,E,x,E,w):m.push(x,E,T,x,w,E)}const p=new Se;p.setAttribute("position",new ee(h,3)),p.setAttribute("uv",new ee(g,2)),p.setAttribute("color",new ee(v,3)),p.setIndex(m),p.computeVertexNormals(),c.push(p)}{const g=[],v=[],m=[],p=[];for(let x=0;x<=24;x++){const T=72+x/24*24,w=Re(T);for(let E=0;E<=16;E++){const C=-18+E/16*36,b=Tn(T,C);g.push(w.center.x+w.right.x*C,b-.005,w.center.z+w.right.z*C),v.push(C*.4,T*.4),m.push(.2,.2,.21)}}const S=17;for(let x=0;x<24;x++)for(let T=0;T<16;T++){const w=x*S+T,E=w+1,C=(x+1)*S+T,b=C+1;p.push(w,E,b,w,b,C)}const M=new Se;M.setAttribute("position",new ee(g,3)),M.setAttribute("uv",new ee(v,2)),M.setAttribute("color",new ee(m,3)),M.setIndex(p),M.computeVertexNormals(),c.push(M)}const d=Qn(c.map(f=>f.toNonIndexed()),!1),l=new Ut({map:i.map||null,vertexColors:!0,roughness:.78,metalness:.02});typeof e=="function"&&e(l,t);const u=new et(d,l);return u.name="LotGroundPads",u.receiveShadow=!0,u}function c1(){const o=[],d=new Ot(.378,.062,.508);d.translate(0,-.062*.5,0),o.push(d);for(const h of[-1,1]){for(const v of[-1,1]){const m=new Ot(.153,.062,.036);m.translate(v*(.072*.5+.153*.5),-.062*.5,h*(.29-.036*.5)),o.push(m)}const g=new Ot(.072,.062*.42,.036);g.translate(0,-.062+.062*.21,h*(.29-.036*.5)),o.push(g)}for(const h of[-1,1]){const g=new Ot(.016,.008,.57);g.translate(h*(.189-.012),.001,0),o.push(g)}const l=Qn(o.map(h=>h.toNonIndexed()),!1);l.computeVertexNormals();const u=l.attributes.position,f=l.attributes.uv;for(let h=0;h<u.count;h++){const g=u.getX(h),v=u.getZ(h),m=$t(g/.378+.5,.01,.99),p=.04+$t(v/.58+.5,0,1)*.42;f.setXY(h,m,p)}return f.needsUpdate=!0,l}function l1(){const n=[],s=new Ot(.018,.032,.576);s.translate(-.376*.5+.009,-.032*.5,0),n.push(s);const o=new Ot(.018,.032,.576);o.translate(.376*.5-.009,-.032*.5,0),n.push(o);const r=new Ot(.376,.032,.018);r.translate(0,-.032*.5,.576*.5-.009),n.push(r);const a=new Ot(.376,.032,.018);a.translate(0,-.032*.5,-.576*.5+.009),n.push(a);const c=.376-.044,d=10;for(let h=0;h<d;h++){const g=h/(d-1),v=-c*.5+g*c,m=new Ot(.0085,.032*.92,.576-.036);m.translate(v,-.032*.46,0),n.push(m)}for(const h of[-.19,-.064,.064,.19]){const g=new Ot(c+.01,.009,.01);g.translate(0,-.007,h),n.push(g)}const l=Qn(n.map(h=>h.toNonIndexed()),!1);l.computeVertexNormals();const u=l.attributes.position,f=l.attributes.uv;for(let h=0;h<u.count;h++){const g=u.getX(h),v=u.getZ(h),m=$t(g/.376+.5,.01,.99),p=.04+$t(v/.576+.5,0,1)*.42;f.setXY(h,m,p)}return f.needsUpdate=!0,l}function u1(i,t,e,n){const s=new le;s.name="DrainageGutters";const o=Qt.S_MIN,r=Qt.S_MAX,a=180,c=6,d=[],l=[];for(const y of[-1,1]){const I=[],L=[],H=[],q=[],z=[[1.745,-.004,.45],[1.77,.011,.65],[1.785,-.145,.1],[2.135,-.145,.1],[2.15,.011,.62],[2.185,.016,.52]];for(let nt=0;nt<=a;nt++){const A=o+nt/a*(r-o),F=Re(A);for(let O=0;O<c;O++){const[G,Y,Z]=z[O],$=y*G;I.push(F.center.x+F.right.x*$,Y,F.center.z+F.right.z*$),L.push(G*1.5,A*.8),H.push(Z,Z*.99,Z*.96)}}for(let nt=0;nt<a;nt++)for(let A=0;A<c-1;A++){const F=nt*c+A,O=F+1,G=(nt+1)*c+A,Y=G+1;y===1?q.push(F,O,Y,F,Y,G):q.push(F,Y,O,F,G,Y)}const W=new Se;W.setAttribute("position",new ee(I,3)),W.setAttribute("uv",new ee(L,2)),W.setAttribute("color",new ee(H,3)),W.setIndex(q),W.computeVertexNormals(),d.push(W);const N=[],V=[],X=[],Q=200;for(let nt=0;nt<=Q;nt++){const A=o+nt/Q*(r-o),F=Re(A),O=.014+.012*Math.sin(A*.85+y*1.4)+.008*Math.cos(A*2.3),G=.055+.025*Math.sin(A*1.15);for(let Y=0;Y<2;Y++){const Z=Y===0?2.155:2.165+G,$=Y===0?.014:.022+O,yt=y*Z;N.push(F.center.x+F.right.x*yt,$,F.center.z+F.right.z*yt),V.push(Y,A*1.2)}}for(let nt=0;nt<Q;nt++){const A=nt*2,F=A+1,O=A+2,G=A+3;y===1?X.push(A,F,G,A,G,O):X.push(A,G,F,A,O,G)}const J=new Se;J.setAttribute("position",new ee(N,3)),J.setAttribute("uv",new ee(V,2)),J.setIndex(X),J.computeVertexNormals(),l.push(J)}const u=new Ut({map:i.map||null,vertexColors:!0,roughness:.72,metalness:.05});typeof n=="function"&&n(u,e);const f=new et(Qn(d.map(y=>y.toNonIndexed()),!1),u);f.name="DrainageTroughBase",f.receiveShadow=!0,s.add(f);const h=new Ut({color:3164704,roughness:.86,metalness:0});typeof n=="function"&&n(h,e);const g=new et(Qn(l.map(y=>y.toNonIndexed()),!1),h);g.name="GutterJointMoss",g.receiveShadow=!0,s.add(g);const v=.6,m=Math.floor((r-o)/v),p={"-1":Vn.filter(y=>y.side===-1).map(y=>y.gateS),1:Vn.filter(y=>y.side===1).map(y=>y.gateS)},S=[],M=[],x=[],T=[],w=new Ae,E=pe(2026);for(const y of[-1,1]){const I=p[String(y)],L=yu.filter(H=>H.side===y);for(let H=0;H<m;H++){const q=o+(H+.5)*v,z=Re(q),W=y*1.96,N=L.some(J=>Math.abs(J.s-q)<.72),V=I.some(J=>Math.abs(J-q)<.31||Math.abs(J+1.6-q)<.3),X=H%7===3,Q=!N&&(X||V);if(w.position.set(z.center.x+z.right.x*W,Qt.GUTTER_TOP_Y,z.center.z+z.right.z*W),w.rotation.set(0,z.yaw,0),w.scale.set(1,1,1),w.updateMatrix(),Q){x.push(w.matrix.clone());const J=.85+E()*.25;T.push(new Kt(.56*J,.45*J,.38*J))}else{S.push(w.matrix.clone());const J=.64+E()*.24,nt=(E()-.5)*.04;M.push(new Kt(J+nt,J,J-nt*.7))}}}const C=c1(),b=new Ut({map:t.map||i.map||null,normalMap:t.normalMap||null,roughnessMap:t.roughnessMap||null,color:8158848,roughness:t.roughnessMap?.82:.48,metalness:.04});typeof n=="function"&&n(b,e);const _=new tr(C,b,S.length);_.name="ConcreteGutterLids",_.receiveShadow=!0,_.castShadow=!1;for(let y=0;y<S.length;y++)_.setMatrixAt(y,S[y]),_.setColorAt(y,M[y]);if(_.instanceMatrix.needsUpdate=!0,_.instanceColor&&(_.instanceColor.needsUpdate=!0),s.add(_),x.length>0){const y=l1(),I=new Ut({color:8158848,roughness:.54,metalness:.48});typeof n=="function"&&n(I,e);const L=new tr(y,I,x.length);L.name="DrainageSteelGrates",L.receiveShadow=!0,L.castShadow=!0;for(let H=0;H<x.length;H++)L.setMatrixAt(H,x[H]),L.setColorAt(H,T[H]);L.instanceMatrix.needsUpdate=!0,L.instanceColor&&(L.instanceColor.needsUpdate=!0),s.add(L)}return s}function d1(i,t,e,n){const s=new le;s.name="RoadSurfaceDetails";function o(p,S,M,x=.003){const T=Re(S),w=se(S,M,x,!0),E=se(S,M+.15,x,!0),C=se(S+.15,M,x,!0),b=E.clone().sub(w).normalize(),_=C.clone().sub(w).normalize(),y=new R().crossVectors(_,b).normalize();_.crossVectors(b,y).normalize();const I=new Vt().makeBasis(b,y,_);return p.position.copy(w),p.quaternion.setFromRotationMatrix(I),T}const r=new Ut({map:i.map||null,normalMap:i.normalMap||null,roughnessMap:i.roughnessMap||null,color:7106678,roughness:.34,metalness:.72});typeof n=="function"&&n(r,e);const a=new Ut({color:2763824,roughness:.45,metalness:.65});typeof n=="function"&&n(a,e);const c=new ae(.325,.335,.012,28),d=new ar(.32,.355,28);d.rotateX(-Math.PI/2);const l=[{s:5.6,u:-.36},{s:19.6,u:.28},{s:31.8,u:-.24},{s:52.4,u:.18}];for(const p of l){const S=new le,M=new et(c,r);M.position.y=-.002,M.receiveShadow=!0;const x=new et(d,a);x.position.y=.002,x.receiveShadow=!0,S.add(M,x),o(S,p.s,p.u,.004),s.add(S)}const u=s1(),f=new Ut({map:u,roughness:.38,metalness:.68});typeof n=="function"&&n(f,e);const h=new Ot(.24,.012,.32),g=[{s:11.4,u:-1.42},{s:23.6,u:1.44},{s:37.5,u:-1.4}];for(const p of g){const S=new et(h,f);S.receiveShadow=!0,o(S,p.s,p.u,.003),s.add(S)}const v=new Ut({map:t.map||null,bumpMap:t.bumpMap||null,bumpScale:.015,color:9074024,roughness:.44,metalness:.76});typeof n=="function"&&n(v,e);const m=[{s:7.4,side:-1,len:1.15},{s:24.4,side:-1,len:1.05},{s:36.4,side:1,len:1.05}];for(const p of m){const S=Re(p.s),M=.34,x=new Ot(M,.014,p.len),T=new et(x,v),w=p.side*1.62,E=se(p.s,w,.006,!0);T.position.copy(E),T.rotation.y=S.yaw,T.rotateZ(-p.side*.055),T.castShadow=!0,T.receiveShadow=!0,s.add(T)}return s}function f1(i={},t=null,e={},n=null){const s=new le;s.name="AlleyRoadSystem";const o=Vs(i?.asphalt),r=o.map?null:t1(),a={map:o.map||r.map,normalMap:o.normalMap||r?.normalMap||null,roughnessMap:o.roughnessMap||r?.roughnessMap||null,puddleMap:o.puddleMap||i?.puddleMap||null},c=Vs(i?.concrete),d=c.map?c:e1(),l=Vs(i?.concrete_gutter||i?.concrete),u=l.map?l:d,f=Vs(i?.manhole),h=f.map?f:i1(),g=Vs(i?.diamondPlate),v=g.map?g:n1(),m=a.map?.repeat?.x??1,p=a.map?.repeat?.y??1,S=o1(m,p),{mat:M,customUniforms:x}=r1(a,t,e,n),T=new et(S,M);T.name="CurvedAlleyRoad",T.receiveShadow=!0;let w=!0;function E(){if(!t)return;const L=t.texture||null;x.uReflectionMap.value!==L&&(x.uReflectionMap.value=L),x.uHasReflection.value=w&&L?1:0;const H=t.textureMatrix?.value||t.textureMatrix;H&&H.isMatrix4&&x.uReflectionMatrix.value.copy(H)}function C(L){w=!!L,x.uHasReflection.value=w&&x.uReflectionMap.value?1:0}T.onBeforeRender=()=>{E()},s.add(T);const b=a1(d,e,n);s.add(b);const _=u1(d,u,e,n);s.add(_);const y=d1(h,v,e,n);s.add(y);function I(L=0){x.uTime.value=L,E()}return{group:s,roadMesh:T,update:I,setPlanarReflectionEnabled:C}}const Al=["佐藤","鈴木","高橋","田中","渡辺","伊藤","山本","中村","小林","加藤","吉田","山田","佐々木","山口","松本","井上"];function Dn(i){return i?i.isTexture?{map:i,normalMap:null,roughnessMap:null,bumpMap:null,emissiveMap:i}:{map:i.map||null,normalMap:i.normalMap||null,roughnessMap:i.roughnessMap||null,bumpMap:i.bumpMap||null,emissiveMap:i.emissiveMap||i.map||null}:{map:null,normalMap:null,roughnessMap:null,bumpMap:null,emissiveMap:null}}function ti(i,t,e,{srgb:n=!0,repeat:s=[1,1]}={}){const o=document.createElement("canvas");o.width=i,o.height=t;const r=o.getContext("2d");e(r,i,t);const a=new Ve(o);return a.wrapS=We,a.wrapT=We,a.repeat.set(s[0],s[1]),a.colorSpace=n?te:Me,a.anisotropy=8,a.needsUpdate=!0,a}function Io(i,t){const e=pe(t),n=new Kt(i),s=Math.round(n.r*255),o=Math.round(n.g*255),r=Math.round(n.b*255),a=ti(256,256,(d,l,u)=>{d.fillStyle=`rgb(${s},${o},${r})`,d.fillRect(0,0,l,u);for(let f=0;f<6500;f++){const h=Math.floor((e()-.5)*32);d.fillStyle=`rgba(${$t(s+h,0,255)},${$t(o+h,0,255)},${$t(r+h,0,255)},0.45)`,d.fillRect(e()*l,e()*u,1+e()*2,1+e()*2)}for(let f=0;f<28;f++){const h=e()*l,g=e()*u*.45,v=30+e()*140,m=d.createLinearGradient(h,g,h,g+v);m.addColorStop(0,"rgba(20,22,18,0.16)"),m.addColorStop(1,"rgba(20,22,18,0)"),d.fillStyle=m,d.fillRect(h,g,2+e()*4,v)}}),c=ti(256,256,(d,l,u)=>{d.fillStyle="#808080",d.fillRect(0,0,l,u);for(let f=0;f<7e3;f++){const h=Math.floor(95+e()*65);d.fillStyle=`rgb(${h},${h},${h})`,d.fillRect(e()*l,e()*u,1.5,1.5)}},{srgb:!1});return{map:a,bumpMap:c}}function h1(i=3102){const t=pe(i),e=ti(256,256,(s,o,r)=>{s.fillStyle="#2d2119",s.fillRect(0,0,o,r);const a=8,c=o/a;for(let d=0;d<a;d++){const l=d*c,u=.8+t()*.35;s.fillStyle=`rgb(${Math.round(48*u)},${Math.round(35*u)},${Math.round(25*u)})`,s.fillRect(l,0,c-2,r);for(let f=0;f<18;f++)s.fillStyle=t()>.5?"rgba(18,12,8,0.28)":"rgba(72,54,38,0.16)",s.fillRect(l+2+t()*(c-5),0,1+t()*1.5,r);s.fillStyle="rgba(10,8,6,0.85)",s.fillRect(l+c-2,0,2,r)}}),n=ti(256,256,(s,o,r)=>{s.fillStyle="#909090",s.fillRect(0,0,o,r);const a=8,c=o/a;for(let d=0;d<a;d++)s.fillStyle="#282828",s.fillRect((d+1)*c-2,0,2,r)},{srgb:!1});return{map:e,bumpMap:n}}function p1(i=5109){const t=pe(i),e=ti(256,256,(s,o,r)=>{s.fillStyle="#53585e",s.fillRect(0,0,o,r);const a=16,c=o/a;for(let d=0;d<a;d++){const l=d*c,u=s.createLinearGradient(l,0,l+c,0);u.addColorStop(0,"#3e4348"),u.addColorStop(.5,"#686e75"),u.addColorStop(1,"#393e43"),s.fillStyle=u,s.fillRect(l,0,c,r)}for(let d=0;d<45;d++)s.fillStyle=`rgba(92,56,34,${.08+t()*.16})`,s.fillRect(t()*o,t()*r,4+t()*16,8+t()*35)}),n=ti(256,256,(s,o,r)=>{const c=o/16;for(let d=0;d<16;d++){const l=d*c,u=s.createLinearGradient(l,0,l+c,0);u.addColorStop(0,"#303030"),u.addColorStop(.5,"#e8e8e8"),u.addColorStop(1,"#303030"),s.fillStyle=u,s.fillRect(l,0,c,r)}},{srgb:!1});return{map:e,bumpMap:n}}function m1(){return ti(128,128,(i,t,e)=>{i.fillStyle="#36322d",i.fillRect(0,0,t,e);const n=14,s=e/n;for(let o=0;o<n;o++){const r=o*s;i.fillStyle="#4c4640",i.fillRect(4,r+1,t-8,s*.52),i.fillStyle="#201d1a",i.fillRect(4,r+s*.58,t-8,s*.35)}i.strokeStyle="#24211e",i.lineWidth=4,i.strokeRect(2,2,t-4,e-4)})}function g1(){const i=pe(9941),t=ti(256,64,(e,n,s)=>{const o=e.createLinearGradient(0,s,0,0);o.addColorStop(0,"#fff2cf"),o.addColorStop(.55,"#ffd796"),o.addColorStop(1,"#e39e52"),e.fillStyle=o,e.fillRect(0,0,n,s);for(let r=0;r<n;r+=4)e.fillStyle=r%8===0?"rgba(255,248,224,0.14)":"rgba(130,68,20,0.08)",e.fillRect(r,0,2,s);for(let r=0;r<650;r++){const a=.05+i()*.09;e.fillStyle=i()>.5?`rgba(255,244,210,${a})`:`rgba(120,62,18,${a})`,e.fillRect(i()*n,i()*s,1+i()*2,1+i()*2)}});return t.wrapS=Zt,t.wrapT=Zt,t}function v1(i){return ti(96,224,(t,e,n)=>{t.fillStyle="#1c4f91",t.fillRect(0,0,e,n),t.strokeStyle="#eef3fa",t.lineWidth=4,t.strokeRect(4,4,e-8,n-8),t.fillStyle="#f4f7fc",t.font="bold 26px sans-serif",t.textAlign="center",t.textBaseline="middle",String(i).split("-").forEach((o,r)=>{t.fillText(o,e/2,46+r*54)})})}function x1(i){return ti(96,224,(t,e,n)=>{t.fillStyle="#8b633c",t.fillRect(0,0,e,n),t.strokeStyle="#4e341c",t.lineWidth=4,t.strokeRect(3,3,e-6,n-6),t.fillStyle="#18120c",t.font="bold 34px serif",t.textAlign="center",t.textBaseline="middle",String(i).split("").forEach((o,r)=>{t.fillText(o,e/2,66+r*72)})})}function _1(i,t){const e=i?.createAddressPlateTexture,n="2-14",s=String(t+1);if(typeof e=="function")try{const o=e.length>=2?e(n,s):e(`${n}-${s}`);if(o&&o.isTexture)return o}catch{}return v1(`${n}-${s}`)}function M1(i,t){const e=i?.createNameplateTexture;if(typeof e=="function")try{const n=e(t);if(n&&n.isTexture)return n}catch{}return x1(t)}function S1(i,t,e){const n=Z=>(typeof e=="function"&&e(Z,t),Z),s=Dn(i?.kawara),o=Dn(i?.blockWall),r=Dn(i?.wood_fence),a=Dn(i?.window_lit),c=Dn(i?.window_dark),d=Dn(i?.lattice_door_lit),l=Dn(i?.mortar_warm||i?.mortar),u=Dn(i?.mortar_gray||i?.mortar_warm||i?.mortar),f=Dn(i?.mortar_ochre||i?.mortar_warm||i?.mortar),h=Dn(i?.mortar_sage||i?.mortar_warm||i?.mortar),g=l.map?null:Io(8946813,101),v=u.map?null:Io(7896194,202),m=f.map?null:Io(8879467,303),p=h.map?null:Io(7239793,404),S=Dn(i?.wood_dark||i?.woodSiding),M=S.map?null:h1(505),x=Dn(i?.galvanized),T=x.map?null:p1(606),w={mortar_warm:n(new Ut({map:l.map||g.map,normalMap:l.normalMap||null,roughnessMap:l.roughnessMap||null,bumpMap:l.normalMap?null:l.bumpMap||g.bumpMap,bumpScale:.015,color:l.map?13289150:16777215,roughness:l.roughnessMap?1:.88,metalness:.02})),mortar_gray:n(new Ut({map:u.map||v.map,normalMap:u.normalMap||null,roughnessMap:u.roughnessMap||null,bumpMap:u.normalMap?null:u.bumpMap||v.bumpMap,bumpScale:.015,color:u.map?12896720:16777215,roughness:u.roughnessMap?1:.88,metalness:.02})),mortar_ochre:n(new Ut({map:f.map||m.map,normalMap:f.normalMap||null,roughnessMap:f.roughnessMap||null,bumpMap:f.normalMap?null:f.bumpMap||m.bumpMap,bumpScale:.015,color:f.map?12761776:16777215,roughness:f.roughnessMap?1:.88,metalness:.02})),mortar_sage:n(new Ut({map:h.map||p.map,normalMap:h.normalMap||null,roughnessMap:h.roughnessMap||null,bumpMap:h.normalMap?null:h.bumpMap||p.bumpMap,bumpScale:.015,color:h.map?12239548:16777215,roughness:h.roughnessMap?1:.88,metalness:.02})),wood_dark:n(new Ut({map:S.map||M.map,normalMap:S.normalMap||null,roughnessMap:S.roughnessMap||null,bumpMap:S.normalMap?null:S.bumpMap||M.bumpMap,bumpScale:.018,color:S.map?10788762:13683910,roughness:S.roughnessMap?1:.8,metalness:.03})),galvanized:n(new Ut({map:x.map||T.map,normalMap:x.normalMap||null,roughnessMap:x.roughnessMap||null,bumpMap:x.normalMap?null:x.bumpMap||T.bumpMap,bumpScale:.018,color:13685978,roughness:x.roughnessMap?1:.58,metalness:.36}))},E=n(new Ut({color:4540234,roughness:.86,metalness:.04})),C=n(new Ut({color:2499620,roughness:.65,metalness:.15,envMapIntensity:.65})),b=n(new Ut({map:s.map||null,normalMap:s.normalMap||null,roughnessMap:s.roughnessMap||null,color:s.map?12107462:2895927,roughness:s.roughnessMap?.92:.45,metalness:.03,envMapIntensity:.68})),_=n(new Ut({map:s.map||null,normalMap:s.normalMap||null,roughnessMap:s.roughnessMap||null,color:s.map?9475742:2237997,roughness:s.roughnessMap?.9:.42,metalness:.04,envMapIntensity:.68})),y=n(new Ut({color:2499620,roughness:.74,metalness:.05,envMapIntensity:.65})),I=n(new Ut({color:4078392,roughness:.86,metalness:.02})),L=n(new Ut({color:2500651,roughness:.5,metalness:.36,envMapIntensity:.75})),H=n(new Ut({color:8817810,roughness:.34,metalness:.78})),q=n(new Ut({map:m1(),roughness:.64,metalness:.22})),z=n(new Ut({map:c.map||null,roughnessMap:c.roughnessMap||null,color:c.map?14213872:2239032,roughness:c.roughnessMap?1:.08,metalness:.15,envMapIntensity:1.6})),W=new Ut({map:a.map||null,emissiveMap:a.emissiveMap||null,roughnessMap:a.roughnessMap||null,color:16770238,emissive:new Kt(16754253),emissiveIntensity:3.1,roughness:a.roughnessMap?1:.22,metalness:.05}),N=new Ut({map:a.map||null,emissiveMap:a.emissiveMap||null,roughnessMap:a.roughnessMap||null,color:16771528,emissive:new Kt(16754253),emissiveIntensity:3.7,roughness:a.roughnessMap?1:.2,metalness:.05}),V=new Ut({map:d.map||null,emissiveMap:d.emissiveMap||null,normalMap:d.normalMap||null,roughnessMap:d.roughnessMap||null,color:16768432,emissive:new Kt(16753736),emissiveIntensity:3,roughness:d.roughnessMap?1:.35,metalness:.05}),X=g1(),Q=new Ut({map:X,emissiveMap:X,color:16770236,emissive:new Kt(16754764),emissiveIntensity:3.2,roughness:.22,metalness:.04}),J=n(new Ut({map:d.map||null,normalMap:d.normalMap||null,roughnessMap:d.roughnessMap||null,color:2892829,roughness:d.roughnessMap?1:.55,metalness:.12})),nt=new Ut({color:16773332,emissive:new Kt(un.PORCH_WARM_HEX),emissiveIntensity:3.6,roughness:.2}),A=n(new Ut({map:o.map||null,normalMap:o.normalMap||null,roughnessMap:o.roughnessMap||null,color:o.map?12238008:7302762,roughness:o.roughnessMap?.96:.88,metalness:.02})),F=n(new Ut({color:5658706,roughness:.86,metalness:.03})),O=n(new Ut({map:r.map||M?.map||null,normalMap:r.normalMap||null,roughnessMap:r.roughnessMap||null,color:r.map?6050634:3878178,roughness:r.roughnessMap?1:.84,metalness:.03})),G=n(new Ut({color:6711920,roughness:.38,metalness:.68})),Y=new Ut({color:15001836,roughness:.22,metalness:.05});return{wallMats:w,plinthMat:E,flashingMat:C,kawaraMat:b,ridgeMat:_,darkWoodMat:y,soffitMat:I,aluFrameMat:L,stainlessMat:H,shutterMat:q,windowDarkMat:z,windowLitWarmMat:W,windowLitBrightMat:N,latticeLitMat:V,transomLitMat:Q,latticeDarkMat:J,lanternGlowMat:nt,blockWallMat:A,copingMat:F,woodFenceMat:O,mailboxMat:G,insulatorMat:Y,texMeta:{kawaraRepeat:s.map?.repeat||new Lt(1,1),blockRepeat:o.map?.repeat||new Lt(1,1),woodFenceRepeat:r.map?.repeat||new Lt(1,1)}}}function sn(i,t,e,n=1.6,s=1.6,o=null,r=!1){const a=new Ot(i,t,e);if(!r){const c=o?Math.min(o.x,6):1,d=o?Math.min(o.y,6):1,l=a.attributes.position,u=a.attributes.normal,f=a.attributes.uv;for(let h=0;h<l.count;h++){const g=Math.abs(u.getX(h)),v=Math.abs(u.getY(h));let m,p;g>.5?(m=e/(n*c),p=t/(s*d)):v>.5?(m=i/(n*c),p=e/(s*d)):(m=i/(n*c),p=t/(s*d)),f.setXY(h,f.getX(h)*m,f.getY(h)*p)}f.needsUpdate=!0}return a.toNonIndexed()}function Ga(i,t,e,n=1.56){const s=new Ot(i,t,e),o=s.attributes.position,r=s.attributes.normal,a=s.attributes.uv;for(let c=0;c<o.count;c++){const d=Math.abs(r.getX(c)),l=Math.abs(r.getY(c)),u=a.getX(c),f=a.getY(c);d>.5?a.setXY(c,u*(e/n),$t(f,0,1)):l>.5?a.setXY(c,u*(i/n),$t(f*(e/n),0,1)):a.setXY(c,u*(i/n),$t(f,0,1))}return a.needsUpdate=!0,s.toNonIndexed()}function uc(){const i=new Map;function t(o,r,a=null){let c=r.index?r.toNonIndexed():r;a&&(c=c.clone(),c.applyMatrix4(a)),c.attributes.normal||c.computeVertexNormals(),i.has(o)||i.set(o,[]),i.get(o).push(c)}function e(o,r,a,c,d,l,u,f=0,h=0,g=0,v=1.8,m=1.8,p=null,S=!1){const M=sn(r,a,c,v,m,p,S),x=new Vt,T=new Ce().setFromEuler(new Oe(f,h,g,"YXZ"));x.compose(new R(d,l,u),T,new R(1,1,1)),t(o,M,x)}function n(o,r,a,c,d,l,u,f,h=0,g=0,v=0){const m=new ae(r,a,c,d).toNonIndexed(),p=new Vt,S=new Ce().setFromEuler(new Oe(h,g,v,"YXZ"));p.compose(new R(l,u,f),S,new R(1,1,1)),t(o,m,p)}function s(o,r=new Set,a=new Set){const c=new le;c.name=o;for(const[d,l]of i.entries()){if(l.length===0)continue;const u=Qn(l,!1);if(!u)continue;const f=new et(u,d);f.castShadow=r.has(d),f.receiveShadow=a.has(d),c.add(f)}return c}return{add:t,addBox:e,addCylinder:n,buildGroup:s}}function Rl(i,t,e,n=1.8){const s=i*.5,o=e*.5,r=[[-s,0,o],[s,0,o],[0,t,o],[s,0,-o],[-s,0,-o],[0,t,-o],[-s,0,-o],[-s,0,o],[0,t,o],[-s,0,-o],[0,t,o],[0,t,-o],[s,0,o],[s,0,-o],[0,t,-o],[s,0,o],[0,t,-o],[0,t,o]],a=new Float32Array(r.length*3),c=new Float32Array(r.length*2);for(let l=0;l<r.length;l++){const[u,f,h]=r[l];a[l*3]=u,a[l*3+1]=f,a[l*3+2]=h,c[l*2]=(u+s)/n,c[l*2+1]=f/n}const d=new Se;return d.setAttribute("position",new Le(a,3)),d.setAttribute("uv",new Le(c,2)),d.computeVertexNormals(),d}function y1(i,t,e,n,s=1.45,o=null){const r=i*.5,a=t*.5,c=Math.max(.25,e*.5),d=o?Math.min(o.x,6):1,l=o?Math.min(o.y,6):1,u=[-r,0,a],f=[r,0,a],h=[r,0,-a],g=[-r,0,-a],v=[-c,n,0],m=[c,n,0],p=[[u,f,m],[u,m,v],[h,g,v],[h,v,m],[g,u,v],[f,h,m],[u,g,h],[u,h,f]],S=new Float32Array(p.length*9),M=new Float32Array(p.length*6);let x=0,T=0;for(const E of p)for(const[C,b,_]of E){S[x++]=C,S[x++]=b,S[x++]=_;const y=Math.hypot(b,Math.abs(_)>Math.abs(C)?a-Math.abs(_):r-Math.abs(C));M[T++]=(C+r+_*.15)/(s*d),M[T++]=(y+b)/(s*l)}const w=new Se;return w.setAttribute("position",new Le(S,3)),w.setAttribute("uv",new Le(M,2)),w.computeVertexNormals(),w}function Js(i,t,{x:e,y:n,zFront:s,w:o,h:r,isLit:a,litMat:c,hasShutter:d=!1,shutterSide:l=1,hasGrille:u=!1}){const h=s+.055-.0325,g=.045;i.addBox(t.aluFrameMat,o,g,.065,e,n+r*.5-g*.5,h),i.addBox(t.aluFrameMat,o+.07,g*1.2,.09,e,n-r*.5+g*.4,s+.08-.045),i.addBox(t.aluFrameMat,g,r,.065,e-o*.5+g*.5,n,h),i.addBox(t.aluFrameMat,g,r,.065,e+o*.5-g*.5,n,h),i.addBox(t.aluFrameMat,.036,r-g*1.6,.024,e,n,s+.032),r>1.25&&i.addBox(t.aluFrameMat,o-g*1.6,.028,.022,e,n+r*.25,s+.032);const v=a?c:t.windowDarkMat;if(i.addBox(v,o-g*1.4,r-g*1.4,.008,e,n,s+.022,0,0,0,1,1,null,!0),d){const m=$t(o*.46,.62,.86),p=r+.06,S=e+l*(o*.5+m*.5+.04);i.addBox(t.aluFrameMat,m+.04,p+.04,.075,S,n,s+.032),i.addBox(t.shutterMat,m-.02,p-.02,.016,S,n,s+.066,0,0,0,1,1,null,!0)}if(u){const m=o+.06,p=r+.04,S=s+.07;i.addBox(t.darkWoodMat,m,.035,.032,e,n+p*.46,S),i.addBox(t.darkWoodMat,m,.035,.032,e,n-p*.46,S);const M=Math.max(6,Math.round(m/.105));for(let x=0;x<M;x++){const T=e-m*.46+x/(M-1)*(m*.92);i.addBox(t.darkWoodMat,.022,p,.024,T,n,S)}}}function wu(i,t,{x:e,zFront:n,isLit:s}){const l=2.3950000000000005,u=1.84+.055+.28;i.addBox(t.plinthMat,1.48+.38,.18,.56,e,.06,n+.28),i.addBox(t.plinthMat,1.48+.24,.18,.34,e,.24,n+.17);const f=.07,h=.09,g=n+.07-h*.5;i.addBox(t.darkWoodMat,1.48+f*2,f,h,e,.36+u+f*.5,g),i.addBox(t.darkWoodMat,f,u+f,h,e-1.48*.5-f*.5,.36+(u+f)*.5,g),i.addBox(t.darkWoodMat,f,u+f,h,e+1.48*.5+f*.5,.36+(u+f)*.5,g),i.addBox(t.darkWoodMat,1.48+f*2,.055,h,e,.36+1.84+.055*.5,g),i.addBox(t.aluFrameMat,1.48,.04,.085,e,.36+.02,n+.03);const v=s?t.latticeLitMat:t.latticeDarkMat;i.addBox(v,1.48,1.84-.02,.016,e,.36+1.84*.5,n+.025,0,0,0,1,1,null,!0),i.addBox(s?t.transomLitMat:t.windowDarkMat,1.48,.28,.016,e,l,n+.025,0,0,0,1,1,null,!0),i.addBox(t.darkWoodMat,.032,.28,.024,e,l,n+.038),i.addBox(t.darkWoodMat,1.48-.02,.052,.024,e,.36+1.84*.31,n+.038),i.addBox(t.darkWoodMat,.052,1.84-.02,.028,e,.36+1.84*.5,n+.04);for(let w=0;w<2;w++){const E=w===0?.04296875:.515625,b=(w===0?248/512:490/512)-E;for(let _=1;_<=9;_++){const y=E+_/10*b,I=e+(y-.5)*1.48;i.addBox(t.darkWoodMat,.018,1.84*.66,.014,I,.36+1.84*.65,n+.037)}}const m=1.48+.62,p=.56,S=.36+u+.16;i.addBox(t.darkWoodMat,m,.05,p,e,S,n+p*.5-.01,.22,0,0),i.addBox(t.kawaraMat,m+.06,.045,p+.06,e,S+.045,n+p*.5,.22,0,0,1.3,1.3,t.texMeta.kawaraRepeat);for(const w of[-1,1])i.addBox(t.darkWoodMat,.055,.055,.48,e+w*(m*.43),S-.14,n+.17,-.52,0,0);const M=e+(e>0?-1.48*.5-.24:1.48*.5+.24),x=.36+1.62;i.addBox(t.aluFrameMat,.06,.12,.04,M,x,n+.02),i.addBox(t.aluFrameMat,.15,.04,.15,M,x+.09,n+.09),i.addBox(s?t.lanternGlowMat:t.windowDarkMat,.11,.14,.11,M,x+.01,n+.09,0,0,0,1,1,null,!0),i.addBox(t.aluFrameMat,.13,.03,.13,M,x-.065,n+.09);const T=e+(e>0?1.48*.5+.24:-1.48*.5-.24);return i.addBox(t.mailboxMat,.24,.28,.1,T,.36+1.15,n+.05),i.addBox(t.aluFrameMat,.2,.035,.02,T,.36+1.24,n+.105),{lanternLocal:new R(M,x,n+.24),doorLocal:new R(e,.36+1.25,n+.32)}}function w1(i,t,{x:e,y:n,zFront:s,w:o}){const a=s+.34;i.addBox(t.flashingMat,o,.11,.68,e,n,a);for(const l of[-o*.42,0,o*.42])i.addBox(t.aluFrameMat,.06,.08,.68*.85,e+l,n-.1,a-.04,.18,0,0);const c=1.02;i.addBox(t.aluFrameMat,o,.045,.045,e,n+c,s+.68-.03),i.addBox(t.aluFrameMat,o,.03,.03,e,n+.18,s+.68-.03),i.addBox(t.aluFrameMat,.045,.045,.68,e-o*.5+.025,n+c,a),i.addBox(t.aluFrameMat,.045,.045,.68,e+o*.5-.025,n+c,a);const d=Math.max(8,Math.round(o/.14));for(let l=0;l<d;l++){const u=e-o*.48+l/(d-1)*(o*.96);i.addBox(t.aluFrameMat,.02,c-.06,.02,u,n+c*.5,s+.68-.03)}for(const l of[-o*.5+.025,o*.5-.025])for(let u=1;u<=3;u++)i.addBox(t.aluFrameMat,.02,c-.06,.02,e+l,n+c*.5,s+u*(.68*.24));i.addCylinder(t.stainlessMat,.015,.015,o+.28,8,e,n+c+.44,s+.68*.65,0,0,Math.PI*.5);for(const l of[-1,1])i.addBox(t.aluFrameMat,.025,.5,.025,e+l*(o*.44),n+c+.24,s+.68*.85,-.35,0,0)}function b1(i,t,{width:e,eaveY:n,eaveZ:s,wallZ:o,cornerX:r}){i.addBox(t.flashingMat,e,.065,.07,0,n-.03,s+.035);const a=r;i.addBox(t.flashingMat,.12,.14,.11,a,n-.09,s+.02);const c=Math.hypot(s-o,.25);i.addCylinder(t.flashingMat,.03,.03,c,8,a,n-.24,.5*(s+o)+.03,-Math.atan2(s-o,.25),0,0);const d=n-.34;i.addCylinder(t.flashingMat,.03,.03,d,8,a,d*.5,o+.045);for(const l of[.85,2.25,3.85])l<d&&i.addBox(t.aluFrameMat,.08,.025,.075,a,l,o+.03)}function bu(i,t,{roofStyle:e,width:n,depth:s,wallYTop:o,frontZ:r=0,rng:a}){const l=n+.84,u=s+.54+.44,f=r-s*.5+(.54-.44)*.5,h=r+.54,g=.42+a()*.07;if(e==="gable_parallel"){const x=u*.5,T=x*g,w=Math.atan2(T,x),E=Math.hypot(x,T)+.06;i.addBox(t.kawaraMat,l,.11,E,0,o+T*.5,f+x*.5,w,0,0,1.45,1.45,t.texMeta.kawaraRepeat),i.addBox(t.kawaraMat,l,.11,E,0,o+T*.5,f-x*.5,-w,0,0,1.45,1.45,t.texMeta.kawaraRepeat),i.addBox(t.soffitMat,l-.08,.04,E-.1,0,o+T*.5-.06,f+x*.5,w,0,0),i.addBox(t.darkWoodMat,l,.12,.055,0,o-.03,h-.02);const C=Math.max(8,Math.round(l/.48));for(let I=0;I<C;I++){const L=-l*.48+I/(C-1)*(l*.96);i.addBox(t.darkWoodMat,.048,.052,.7,L,o+.015,r+.54*.42,w,0,0)}const b=Rl(s,s*.5*g,n-.04),_=new Vt().compose(new R(0,o,f),new Ce().setFromAxisAngle(new R(0,1,0),Math.PI*.5),new R(1,1,1));i.add(t.darkWoodMat,b,_);const y=o+T+.08;i.addBox(t.ridgeMat,l+.06,.16,.24,0,y,f),i.addBox(t.ridgeMat,l+.08,.09,.3,0,y-.05,f);for(const I of[-l*.5,l*.5])i.addBox(t.ridgeMat,.12,.24,.28,I,y+.05,f);return{eaveY:o-.05,eaveZ:h,ridgeY:y}}if(e==="gable_front"){const x=l*.5,T=x*(g*.88),w=Math.atan2(T,x),E=Math.hypot(x,T)+.06;i.addBox(t.kawaraMat,E,.11,u,-x*.5,o+T*.5,f,0,0,w,1.45,1.45,t.texMeta.kawaraRepeat),i.addBox(t.kawaraMat,E,.11,u,x*.5,o+T*.5,f,0,0,-w,1.45,1.45,t.texMeta.kawaraRepeat);const C=Rl(n,n*.5*(g*.88),s);i.add(t.wallMats.wood_dark,C,new Vt().makeTranslation(0,o,r-s*.5));for(const y of[-1,1]){i.addBox(t.darkWoodMat,E,.13,.075,y*x*.5,o+T*.5-.04,h-.04,0,0,-y*w);const I=6;for(let L=0;L<I;L++){const H=(L+.5)/I,q=y*H*x*.92,z=o+(1-H)*T-.04;i.addBox(t.darkWoodMat,.055,.075,.54+.14,q,z,r+.54*.45)}}i.addBox(t.shutterMat,.56,.34,.06,0,o+T*.42,r+.032,0,0,0,1,1,null,!0);const b=o+T+.08;i.addBox(t.ridgeMat,.24,.16,u+.06,0,b,f),i.addBox(t.ridgeMat,.28,.25,.14,0,b+.05,h),i.addBox(t.ridgeMat,.28,.25,.14,0,b+.05,f-u*.5);const _=r+.22;return i.addBox(t.darkWoodMat,n+.3,.05,.44,0,o-.015,_-.01,.24,0,0),i.addBox(t.kawaraMat,n+.36,.06,.48,0,o+.042,_,.24,0,0,1.45,1.45,t.texMeta.kawaraRepeat),{eaveY:o-.04,eaveZ:r+.42,ridgeY:b}}const v=Math.min(u,l)*.46*g,m=Math.max(1.2,l-u*.72),p=y1(l,u,m,v,1.45,t.texMeta.kawaraRepeat);i.add(t.kawaraMat,p,new Vt().makeTranslation(0,o,f)),i.addBox(t.darkWoodMat,l,.11,.055,0,o-.03,h-.02);const S=Math.max(8,Math.round(l/.48));for(let x=0;x<S;x++){const T=-l*.47+x/(S-1)*(l*.94);i.addBox(t.darkWoodMat,.048,.06,.62,T,o-.01,r+.54*.45,.25,0,0)}const M=o+v+.06;i.addBox(t.ridgeMat,m+.12,.15,.22,0,M,f);for(const x of[-1,1]){i.addBox(t.ridgeMat,.12,.2,.24,x*(m*.5+.05),M+.03,f);for(const T of[-1,1]){const w=new R(x*(m*.5),o+v+.04,f),E=new R(x*(l*.5-.04),o+.05,f+T*(u*.5-.04)),C=w.clone().add(E).multiplyScalar(.5),b=E.clone().sub(w),_=b.length(),y=new Ce().setFromUnitVectors(new R(0,0,1),b.normalize()),I=new Vt().compose(C,y,new R(1,1,1));i.add(t.ridgeMat,sn(.14,.11,_,1,1,null,!0),I)}}return{eaveY:o-.05,eaveZ:h,ridgeY:M}}function E1(i,t,e,n,s){const o=pe(10007+t*919),r=.5*(i.sStart+i.sEnd),c=Re(r).right.clone().multiplyScalar(-i.side),d=new R(0,1,0),l=new R().crossVectors(d,c).normalize(),u=new Vt().makeBasis(l,d,c),f=se(r,i.side*(Qt.WALL_LINE+i.setback),0,!0),h=new le;h.name=`HouseLot_${i.id}`;const g=uc(),v=i.sEnd-i.sStart,m=Math.max(4.6,v-.58),p=6.2+o()*1.1,S=.44,M=.38,x=2.72,T=M+x,w=2.52+o()*.14,E=T+w,C=o()>.45?.18:0;g.addBox(e.plinthMat,m+.04,S,p+.04,0,M-S*.5,-p*.5),g.addBox(e.flashingMat,m+.07,.036,p+.07,0,M+.015,-p*.5);const b=-i.side*(i.gateS-r),_=$t(b,-m*.5+1.15,m*.5-1.15),y=_>=0?-1:1,I=y*$t(m*.25,1.4,2.5),L=r-i.side*I,q=!(i.treePocket&&Math.abs(L-i.treePocket.s)<1.15)&&Math.abs(I-_)>2,z=-y*(m*.14),W=i.hasBalcony?1.85:1.65,N=y*(m*.3),V=Math.abs(N-z)>2.15,X=e.wallMats[i.lowerStyle]||e.wallMats.mortar_gray;if(g.addBox(X,m,x,p,0,M+x*.5,-p*.5,0,0,0,1.8,1.8),i.lowerStyle==="wood_dark"){const kt=Math.round(m/.48);for(let _t=0;_t<=kt;_t++){const Bt=-m*.48+_t/kt*(m*.96);Math.abs(Bt-_)<.84||q&&Math.abs(Bt-I)<.8||g.addBox(e.darkWoodMat,.022,x-.04,.018,Bt,M+x*.5,.008)}}const Q=e.wallMats[i.wallStyle]||e.wallMats.mortar_warm,J=p-C,nt=-C-J*.5,A=-C;if(g.addBox(Q,m,w,J,0,T+w*.5,nt,0,0,0,1.8,1.8),g.addBox(e.darkWoodMat,m+.08,.09,.08,0,T,A+.02),i.wallStyle==="wood_dark"){const kt=Math.round(m/.52);for(let _t=0;_t<=kt;_t++){const Bt=-m*.48+_t/kt*(m*.96);Math.abs(Bt-z)<W*.52||V&&Math.abs(Bt-N)<.56||g.addBox(e.darkWoodMat,.02,w-.06,.018,Bt,T+w*.5,A+.008)}}let F=m-.4,O=0;i.treePocket&&i.treePocket.kind==="hero_pine"&&(F=m*.56,O=(Math.sign(-i.side*(i.gateS-r))||1)*(m*.2));const G=Math.min(.56,i.setback*.62)+C,Y=T-.06,Z=.26,$=A+G*.5,yt=Math.max(5,Math.round(F/.52));for(let kt=0;kt<yt;kt++){const _t=O-F*.46+kt/(yt-1)*(F*.92);g.addBox(e.darkWoodMat,.042,.044,G*.92,_t,Y-.045,$-.03,Z,0,0)}g.addBox(e.soffitMat,F-.04,.025,G,O,Y-.012,$-.02,Z,0,0),g.addBox(e.kawaraMat,F,.062,G+.06,O,Y+.032,$,Z,0,0,1.35,1.35,e.texMeta.kawaraRepeat);const wt=G*.5+.03,gt=$+wt*Math.cos(Z),B=Y+.01-wt*Math.sin(Z);g.addBox(e.flashingMat,F+.04,.055,.055,O,B-.018,gt+.03);const vt=bu(g,e,{roofStyle:i.roofStyle,width:m,depth:J,wallYTop:E,frontZ:A,rng:o}),lt=t%2===0?1:-1;b1(g,e,{width:m+.84,eaveY:vt.eaveY,eaveZ:vt.eaveZ,wallZ:A,cornerX:lt*(m*.48)});const Et=wu(g,e,{x:_,zFront:0,isLit:i.hasLitGenkan}),bt=i.id==="L4"||i.id==="R4"||i.id==="R6";q&&Js(g,e,{x:I,y:1.78,zFront:0,w:1.48,h:1.06,isLit:bt,litMat:e.windowLitWarmMat,hasShutter:o()>.55,shutterSide:y,hasGrille:o()>.22});const Nt=t%2===0?e.windowLitWarmMat:e.windowLitBrightMat;Js(g,e,{x:z,y:T+1.32,zFront:A,w:W,h:i.hasBalcony?1.56:1.24,isLit:!!i.litUpperWindow,litMat:Nt,hasShutter:!0,shutterSide:-y,hasGrille:!1}),V&&Js(g,e,{x:N,y:T+1.38,zFront:A,w:1.04,h:.98,isLit:!!i.litUpperWindow&&o()>.58,litMat:e.windowLitWarmMat,hasShutter:!1,hasGrille:o()>.65}),i.hasBalcony&&w1(g,e,{x:z,y:T+.08,zFront:A,w:Math.min(m*.48,3.2)});const St=$t(_*.4,-m*.35,m*.35),D=r-i.side*St,P=i.side*(Qt.WALL_LINE+i.setback-.35),j=.35,at=$t(vt.eaveY+.02,5.4,5.9);g.addBox(e.aluFrameMat,.14,.03,.14,St,at,j-.05),g.addCylinder(e.insulatorMat,.025,.025,.055,8,St-.04,at+.03,j),g.addCylinder(e.insulatorMat,.025,.025,.055,8,St+.04,at+.03,j);const dt=new Set([X,Q,e.plinthMat,e.kawaraMat,e.ridgeMat,e.darkWoodMat,e.aluFrameMat]),ot=new Set([X,Q,e.plinthMat,e.kawaraMat,e.ridgeMat,e.darkWoodMat,e.soffitMat,e.shutterMat,e.windowDarkMat]),Dt=g.buildGroup(`House_${i.id}`,dt,ot),Tt=new Vt().compose(f,new Ce().setFromRotationMatrix(u),new R(1,1,1));Dt.position.copy(f),Dt.quaternion.setFromRotationMatrix(u),h.add(Dt);const Ct=T1(i,t,e);if(h.add(Ct.fenceGroup),A1(h,Ct,t,s),n){const kt=_t=>_t.clone().applyMatrix4(Tt);if(i.hasLitGenkan&&n.lightAnchors&&n.lightAnchors.push({type:"porch",position:kt(Et.lanternLocal),color:un.PORCH_WARM_HEX,intensity:2.8,distance:6.4,castShadow:!1}),i.litUpperWindow&&n.lightAnchors){const _t=kt(new R(z,T+1.32,A+.35));n.lightAnchors.push({type:"window",position:_t,color:un.WINDOW_WARM_HEX,intensity:1.65,distance:6.6,castShadow:!1})}if(n.wireAnchors){const _t=se(D,P,at,!0);n.wireAnchors.push({side:i.side,s:D,position:_t,lotId:i.id})}n.wallZones&&n.wallZones.push({side:i.side,sStart:i.sStart,sEnd:i.sEnd,gateS:i.gateS,setback:i.setback,houseFaceU:i.side*(Qt.WALL_LINE+i.setback),fenceHeight:i.fenceHeight,hasACGround:!!i.hasACGround,hasACEave:!!i.hasACEave,lotId:i.id})}return h}function T1(i,t,e){const n=uc(),s=Qt.WALL_LINE,o=.16,r=i.side*(s+o*.5),a=i.fenceHeight||1.44,c=.06,d=.575,l=[[i.sStart,Math.max(i.sStart,i.gateS-d-.26)],[Math.min(i.sEnd,i.gateS+d+.26),i.sEnd]];for(const[L,H]of l){const q=H-L;if(q<.18)continue;const z=Math.max(1,Math.ceil(q/2.1));for(let W=0;W<z;W++){const N=L+W/z*q,V=L+(W+1)/z*q,X=.5*(N+V),Q=se(N,r,0,!0),J=se(V,r,0,!0),nt=Q.clone().add(J).multiplyScalar(.5),A=J.clone().sub(Q),F=A.length()+.015;A.y=0,A.normalize();const O=new R(0,1,0),G=new R().crossVectors(A,O).normalize();G.dot(Re(X).right.clone().multiplyScalar(i.side))<0&&G.negate();const Y=new Vt().makeBasis(A,O,G),Z=new Ce().setFromRotationMatrix(Y);if(i.fenceStyle==="wood_tiled"){const $=.38+c,yt=a-.38,wt=new Vt().compose(new R(nt.x,nt.y-c+$*.5,nt.z),Z,new R(1,1,1));n.add(e.plinthMat,sn(F,$,o,1.5,1),wt);const gt=new Vt().compose(new R(nt.x,nt.y+.38+yt*.5,nt.z),Z,new R(1,1,1));n.add(e.woodFenceMat,sn(F,yt,.065,1.5,yt,e.texMeta.woodFenceRepeat),gt);const B=Q.clone(),vt=new Vt().compose(new R(B.x,nt.y+.38+yt*.5,B.z),Z,new R(1,1,1));n.add(e.darkWoodMat,sn(.11,yt+.04,.11,1,1),vt);const lt=nt.y+a+.045,Et=Z.clone().multiply(new Ce().setFromAxisAngle(new R(1,0,0),.32)),bt=Z.clone().multiply(new Ce().setFromAxisAngle(new R(1,0,0),-.32)),Nt=G.clone().multiplyScalar(.085);n.add(e.kawaraMat,sn(F+.03,.045,.19,1.2,1.2,e.texMeta.kawaraRepeat),new Vt().compose(new R(nt.x+Nt.x,lt,nt.z+Nt.z),Et,new R(1,1,1))),n.add(e.kawaraMat,sn(F+.03,.045,.19,1.2,1.2,e.texMeta.kawaraRepeat),new Vt().compose(new R(nt.x-Nt.x,lt,nt.z-Nt.z),bt,new R(1,1,1))),n.add(e.ridgeMat,sn(F+.03,.055,.075,1,1),new Vt().compose(new R(nt.x,lt+.035,nt.z),Z,new R(1,1,1)))}else{const $=a+c,yt=new Vt().compose(new R(nt.x,nt.y-c+$*.5,nt.z),Z,new R(1,1,1));n.add(e.blockWallMat,Ga(F,$,o,1.56),yt);const wt=new Vt().compose(new R(nt.x,nt.y+a+.03,nt.z),Z,new R(1,1,1));n.add(e.copingMat,sn(F+.02,.065,.215,1.5,.5),wt)}}}const f=Re(i.gateS).right.clone().multiplyScalar(-i.side),h=new R(0,1,0),g=new R().crossVectors(h,f).normalize(),v=new Ce().setFromRotationMatrix(new Vt().makeBasis(g,h,f)),m=a+.14+c,p=a+.14,S=i.side*(s+.12),M=i.gateS-d-.13,x=i.gateS+d+.13;for(const L of[M,x]){const H=se(L,S,0,!0),z=Re(L).right.clone().multiplyScalar(-i.side),W=new R().crossVectors(h,z).normalize(),N=new Ce().setFromRotationMatrix(new Vt().makeBasis(W,h,z));n.add(e.blockWallMat,Ga(.26,m,.26,1.56),new Vt().compose(new R(H.x,H.y-c+m*.5,H.z),N,new R(1,1,1))),n.add(e.copingMat,sn(.31,.065,.31,1,1),new Vt().compose(new R(H.x,H.y+p+.03,H.z),N,new R(1,1,1)))}const T=se(i.gateS,S,0,!0),w=Math.min(1.08,a-.22),E=T.y+.05+w*.5;n.add(e.aluFrameMat,sn(1.06,.045,.04,1,1),new Vt().compose(new R(T.x,T.y+.05+w,T.z),v,new R(1,1,1))),n.add(e.aluFrameMat,sn(1.06,.045,.04,1,1),new Vt().compose(new R(T.x,T.y+.07,T.z),v,new R(1,1,1)));const C=10;for(let L=0;L<C;L++){const H=L/(C-1)-.5,q=T.clone().addScaledVector(g,H*.96);n.add(e.darkWoodMat,sn(.038,w-.03,.032,1,1),new Vt().compose(new R(q.x,E,q.z),v,new R(1,1,1)))}const b=T.clone().addScaledVector(g,.4);n.add(e.stainlessMat,sn(.06,.14,.06,1,1),new Vt().compose(new R(b.x,T.y+.78,b.z),v,new R(1,1,1)));const _=se(M,S,0,!0),y=_.clone().addScaledVector(f,.135);return n.add(e.mailboxMat,sn(.18,.1,.04,1,1),new Vt().compose(new R(y.x,_.y+a*.62,y.z),v,new R(1,1,1))),n.add(e.aluFrameMat,sn(.07,.11,.025,1,1),new Vt().compose(new R(y.x,_.y+a*.76,y.z),v,new R(1,1,1))),{fenceGroup:n.buildGroup(`Fence_${i.id}`,new Set([e.blockWallMat,e.copingMat,e.woodFenceMat,e.kawaraMat,e.darkWoodMat,e.aluFrameMat]),new Set([e.blockWallMat,e.copingMat,e.woodFenceMat,e.kawaraMat,e.plinthMat])),pLeftS:M,pRightS:x,pillarU:S,fenceH:a,gStreetward:f,gQuat:v}}function A1(i,t,e,n){const{pLeftS:s,pRightS:o,pillarU:r,fenceH:a,gStreetward:c,gQuat:d}=t,l=se(s,r,0,!0),u=l.clone().addScaledVector(c,.136),f=_1(n,e),h=new Ut({map:f,roughness:.42,metalness:.15}),g=new et(new Xn(.085,.21),h);g.position.set(u.x,l.y+a*.88,u.z),g.quaternion.copy(d),i.add(g);const v=se(o,r,0,!0),m=v.clone().addScaledVector(c,.136),p=Al[e%Al.length],S=M1(n,p),M=new Ut({map:S,roughness:.68,metalness:.04}),x=new et(new Xn(.075,.175),M);x.position.set(m.x,v.y+a*.86,m.z),x.quaternion.copy(d),i.add(x)}function R1(i){const t=new le;return t.name="ClosingVistaHouses",[{id:"C0",s:76.2,u:3.3,yawOffset:Math.PI*.5+.18,w:8.4,d:6.4,wallStyle:"mortar_warm",lowerStyle:"wood_dark",roofStyle:"gable_front",litUpper:!0,litGenkan:!0},{id:"C1",s:81.2,u:-.4,yawOffset:Math.PI-.22,w:9.2,d:6.6,wallStyle:"mortar_ochre",lowerStyle:"mortar_ochre",roofStyle:"gable_parallel",litUpper:!0,litGenkan:!1},{id:"C2",s:79.4,u:-4.4,yawOffset:-Math.PI*.5-.12,w:8.6,d:6.2,wallStyle:"mortar_gray",lowerStyle:"wood_dark",roofStyle:"hip",litUpper:!1,litGenkan:!0}].forEach((n,s)=>{const o=uc(),r=.44,a=2.75,c=2.6,d=.38+a,l=d+c;o.addBox(i.plinthMat,n.w+.04,r,n.d+.04,0,.38-r*.5,-n.d*.5),o.addBox(i.wallMats[n.lowerStyle]||i.wallMats.mortar_gray,n.w,a,n.d,0,.38+a*.5,-n.d*.5,0,0,0,1.8,1.8),o.addBox(i.wallMats[n.wallStyle]||i.wallMats.mortar_warm,n.w,c,n.d,0,d+c*.5,-n.d*.5,0,0,0,1.8,1.8),bu(o,i,{roofStyle:n.roofStyle,width:n.w,depth:n.d,wallYTop:l,rng:pe(8800+s)}),Js(o,i,{x:-1.4,y:d+1.32,zFront:0,w:1.7,h:1.25,isLit:n.litUpper,litMat:i.windowLitWarmMat,hasShutter:!0,shutterSide:-1}),Js(o,i,{x:1.8,y:d+1.32,zFront:0,w:1.2,h:1.05,isLit:s===1,litMat:i.windowLitBrightMat}),wu(o,i,{x:1.5,zFront:0,isLit:n.litGenkan}),o.add(i.blockWallMat,Ga(n.w+.8,1.48,.16,1.56),new Vt().makeTranslation(0,.7,.75)),o.addBox(i.copingMat,n.w+.84,.065,.21,0,1.46,.75);const u=o.buildGroup(`VistaHouse_${n.id}`,new Set([i.kawaraMat,i.ridgeMat,i.blockWallMat]),new Set([i.kawaraMat,i.blockWallMat])),f=Re(n.s),h=se(n.s,n.u,0,!0);u.position.copy(h),u.rotation.y=f.yaw+n.yawOffset,t.add(u)}),t}function C1(i={},t=null,e={},n=null){const s=new le;s.name="JapaneseResidentialArchitecture";const o=S1(i,e,n);Vn.forEach((a,c)=>{const d=E1(a,c,o,t,i);s.add(d)});const r=R1(o);return s.add(r),Object.defineProperty(s,"group",{value:s,enumerable:!1}),s}function P1(i){return i?i.isTexture?{map:i}:i:{}}function L1(i){const t=new R(0,1,0),e=i.tangent.clone().negate(),n=new Vt().makeBasis(i.right,t,e);return new Ce().setFromRotationMatrix(n)}function D1(){const i=document.createElement("canvas");i.width=512,i.height=256;const t=i.getContext("2d");t.fillStyle="#f2be1a",t.fillRect(0,0,i.width,i.height);const e=8,n=i.width/e;t.fillStyle="#15171a";for(let r=0;r<e;r+=2)t.fillRect(r*n,0,n,i.height);t.fillStyle="rgba(20, 22, 24, 0.35)",t.fillRect(0,0,i.width,8),t.fillRect(0,i.height-14,i.width,14);const s=t.createLinearGradient(0,i.height*.55,0,i.height);s.addColorStop(0,"rgba(30, 32, 28, 0)"),s.addColorStop(1,"rgba(28, 30, 25, 0.36)"),t.fillStyle=s,t.fillRect(0,0,i.width,i.height);const o=new Ve(i);return o.wrapS=We,o.wrapT=Zt,o.colorSpace=te,o.anisotropy=8,o}function I1(i){const t=document.createElement("canvas");t.width=128,t.height=256;const e=t.getContext("2d");e.fillStyle="#eceee8",e.fillRect(0,0,128,256),e.strokeStyle="#1d3258",e.lineWidth=6,e.strokeRect(8,8,112,240),e.fillStyle="#1b2c4e",e.font="bold 26px sans-serif",e.textAlign="center",i.split("").forEach((o,r)=>{e.fillText(o,64,48+r*32)}),e.fillStyle="rgba(40, 42, 36, 0.16)",e.fillRect(10,212,108,32);const s=new Ve(t);return s.colorSpace=te,s}function N1(){const i=document.createElement("canvas");i.width=256,i.height=512;const t=i.getContext("2d"),e=pe(9012);t.fillStyle="#8b8d88",t.fillRect(0,0,256,512);for(let o=0;o<2400;o++){const r=e()*256,a=e()*512,c=Math.floor(110+e()*52);t.fillStyle=`rgba(${c},${c},${c-3},0.22)`,t.fillRect(r,a,2+e()*5,2+e()*8)}const n=t.createLinearGradient(0,360,0,512);n.addColorStop(0,"rgba(35, 40, 32, 0)"),n.addColorStop(1,"rgba(34, 42, 30, 0.45)"),t.fillStyle=n,t.fillRect(0,360,256,152);const s=new Ve(i);return s.wrapS=We,s.wrapT=Zt,s.colorSpace=te,s}function U1(){const i=[new Lt(0,0),new Lt(.014,0),new Lt(.014,.032),new Lt(.046,.044),new Lt(.046,.062),new Lt(.028,.072),new Lt(.042,.088),new Lt(.042,.106),new Lt(.025,.118),new Lt(.022,.142),new Lt(0,.146)];return new to(i,12)}function F1(i,t,e,n,s=22,o=5,r=0){const a=[],d=new R().subVectors(t,i),l=new R(-d.z,0,d.x).normalize();for(let f=0;f<=8;f++){const h=f/8,g=new R().lerpVectors(i,t,h),v=4*h*(1-h);g.y-=e*v,r!==0&&g.addScaledVector(l,r*v),a.push(g)}const u=new xn(a);return new Wn(u,s,n,o,!1)}function B1(i,t,e,n,s){const o=new le,r=-t*.24,a=new et(new Ot(i,.068,.062),e);a.position.set(r,0,0),a.castShadow=!0,o.add(a);const c=new et(new ae(.125,.128,.075,14),e);o.add(c);const d=new Ot(.028,.58,.012);for(const f of[-1,1]){const h=new et(d,e),g=r+f*(i*.34);h.position.set(g*.5,-.22,f*.025),h.rotation.z=Math.atan2(g,.44),o.add(h)}const l=[r-i*.42,r-i*.14,r+i*.14,r+i*.42],u=[];for(const f of l){const h=new et(n,s);h.position.set(f,.034,0),h.castShadow=!0,o.add(h);const g=new Ae;g.position.set(f,.17,0),o.add(g),u.push(g)}return{armGroup:o,pinTips:u}}function O1(i,t,e,n,s){const o=new le,r=-i*.34;for(const f of[.16,-.18]){const h=new et(new ae(.124,.126,.042,16),e);h.position.y=f,o.add(h);const g=new et(new Ot(.28,.036,.045),e);g.position.set(r*.5,f,0),o.add(g)}const a=new et(new ae(.215,.21,.68,20),t);a.position.set(r,0,0),a.castShadow=!0,a.receiveShadow=!0,o.add(a);const c=new Ot(.016,.52,.045);for(let f=0;f<8;f++){const h=f/8*Math.PI*2,g=new et(c,t);g.position.set(r+Math.cos(h)*.218,-.02,Math.sin(h)*.218),g.rotation.y=-h,o.add(g)}const d=new et(new ae(.232,.232,.045,20),t);d.position.set(r,.345,0),o.add(d);const l=new et(new ae(.19,.228,.045,20),t);l.position.set(r,.385,0),o.add(l);const u=new ae(.02,.028,.16,10);for(const[f,h,g]of[[-.08,.06,.15],[.08,.06,-.15],[-.06,-.1,.1],[.06,-.1,-.1]]){const v=new et(u,n);v.position.set(r+f,.47,h),v.rotation.z=g,o.add(v);const m=new xn([new R(r+f,.54,h),new R(r+f*1.4,.72,h*.6),new R(r*.5+f*1.8,.85,h*.2)]),p=new et(new Wn(m,10,.009,5,!1),s);o.add(p)}return o}function k1(i,t,e,n){const s=new le,o=-i,r=new et(new ae(.145,.148,.11,16),t);s.add(r);const a=new et(new Ot(.42,.025,.025),t);a.position.set(o*.22,-.09,0),a.rotation.z=o*.42,s.add(a);const c=new xn([new R(o*.11,0,0),new R(o*.46,.18,0),new R(o*.78,.27,0),new R(o*.95,.25,0)]),d=new et(new Wn(c,14,.021,8,!1),t);d.castShadow=!0,s.add(d);const l=new le;l.position.set(o*.96,.24,0),l.rotation.z=-o*.18;const u=new et(new Ot(.38,.065,.16),e);u.position.set(o*.1,.015,0),u.castShadow=!0,l.add(u);const f=new et(new Cs(.082,12,8,0,Math.PI*2,0,Math.PI*.55),e);f.scale.set(1.2,.65,.98),f.position.set(o*.27,-.005,0),l.add(f);const h=new et(new Ot(.28,.042,.11),n);h.position.set(o*.12,-.018,0),l.add(h);const g=new Ae;return g.position.set(o*.12,-.055,0),l.add(g),s.add(l),{lampGroup:s,bulbMarker:g}}function z1(){const i=[];for(const t of Vn){if(t.sEnd<0||t.sStart>70)continue;const e=(t.sStart+t.sEnd)*.5,n=t.side*(Qt.WALL_LINE+t.setback+.1);i.push({side:t.side,s:e,lotId:t.id,position:se(e,n,5.1,!0)})}return i}function H1(i,t,e,n){const s=new le;s.name="UtilityNetwork";const o=_=>(typeof n=="function"&&n(_,e),_),r=pe(202604),a=P1(i?.concrete_pole),c=a.map||N1(),d=o(new Ut({color:13684940,map:c,roughnessMap:a.roughnessMap||null,bumpMap:a.bumpMap||c,bumpScale:.015,roughness:.88,metalness:.02})),l=o(new Ut({color:10134186,metalness:.72,roughness:.42})),u=o(new Ut({color:7765896,metalness:.42,roughness:.54})),f=o(new Ut({color:1777187,metalness:.15,roughness:.58})),h=o(new Ut({color:16053744,roughness:.14,metalness:.05})),g=o(new Ut({color:2501682,metalness:.48,roughness:.46})),v=new Ut({color:16770232,emissive:16762490,emissiveIntensity:16,roughness:.2,metalness:0}),m=new Ut({color:1053205,roughness:.56,metalness:.08}),p=D1(),S=o(new Ut({map:p,roughness:.42,metalness:.08})),M=U1(),x=[];let T=0;yu.forEach((_,y)=>{const I=Re(_.s),L=new le,H=se(_.s,_.u,0,!0);L.position.copy(H),L.quaternion.copy(L1(I));const q=_.hasTransformer?ce(r,10.8,11.2):ce(r,10.2,10.7),z=.15,W=q+z,N=new et(new ae(.095,.175,W,20,4),d);N.position.y=W*.5-z,N.castShadow=!0,N.receiveShadow=!0,L.add(N);const V=new et(new rr(.096,.08,16),d);V.position.y=q+.04,L.add(V);const X=di.lerp(.175,.095,(1.15+z)/W)+.004,Q=di.lerp(.175,.095,(1.95+z)/W)+.004,J=new et(new ae(Q,X,.8,20,1,!1),S);J.position.y=1.55,J.castShadow=!0,J.receiveShadow=!0,L.add(J);for(const[lt,Et]of[[1.16,X+.003],[1.94,Q+.003]]){const bt=new et(new ae(Et,Et,.016,18),l);bt.position.y=lt,L.add(bt)}const nt=I1(`桜路${12+y*7}`),A=new et(new Ot(.075,.21,.008),o(new Ut({map:nt,roughness:.42,metalness:.25})));A.position.set(-_.side*(Q-.004),2.22,.03),A.rotation.y=_.side<0?Math.PI*.5:-Math.PI*.5,L.add(A);const F=new ae(.0085,.0085,.16,6),O=new ae(.0085,.0085,.035,6);for(let lt=2.35,Et=0;lt<9.2;lt+=.42,Et++){const bt=Et%2===0?1:-1,Nt=di.lerp(.175,.095,(lt+z)/W),St=new et(F,l);St.rotation.x=Math.PI*.5,St.position.set(0,lt,bt*(Nt+.065)),L.add(St);const D=new et(O,l);D.position.set(0,lt+.015,bt*(Nt+.14)),L.add(D)}const G=new et(new ae(.012,.012,6.2,6),f);G.position.set(_.side*.13,3.1,.02),L.add(G);const Y=new et(new Ot(.13,.22,.09),u);Y.position.set(-_.side*.13,3.25,-.03),L.add(Y);const Z=_.hasTransformer||y===1||y===2?[7.4,8.6,9.65]:[7.6,9.35],$=[];for(let lt=0;lt<Z.length;lt++){const Et=Z[lt],bt=lt===Z.length-1?1.56:1.38,{armGroup:Nt,pinTips:St}=B1(bt,_.side,l,M,h);Nt.position.y=Et,L.add(Nt),$.push(St)}const yt=new Ae;yt.position.set(-_.side*.14,6.45,0),L.add(yt);const wt=new et(new _n(.145,.011,6,16),l);if(wt.rotation.x=Math.PI*.5,wt.position.y=6.45,L.add(wt),_.hasTransformer){const lt=O1(_.side,u,l,h,m);lt.position.y=7.8,L.add(lt);const Et=new et(new ae(.095,.095,.52,12),f);Et.rotation.x=Math.PI*.5,Et.position.set(-_.side*.21,6.18,.05),Et.castShadow=!0,L.add(Et);const bt=new et(new _n(.21,.011,6,20),m);bt.rotation.y=Math.PI*.5,bt.position.set(-_.side*.22,6.08,-.28),L.add(bt)}let gt=null;if(_.hasLamp){const lt=k1(_.side,l,g,v);lt.lampGroup.position.y=5.15,L.add(lt.lampGroup),gt=lt.bulbMarker}if(_.hasGuyWire){const lt=_.s+2.55,Et=se(lt,_.u+_.side*.03,-.02,!0),bt=new R(0,6.9,0);L.updateMatrixWorld(!0),bt.applyMatrix4(L.matrixWorld);const Nt=new Ba(bt,Et),St=new et(new Wn(Nt,4,.008,6,!1),l);s.add(St);const D=new R().lerpVectors(Et,bt,.02),P=new R().lerpVectors(Et,bt,.27),j=new Ba(D,P),at=new et(new Wn(j,4,.024,10,!1),S);s.add(at)}if(s.add(L),L.updateMatrixWorld(!0),gt){const lt=new R;gt.getWorldPosition(lt),t.lightAnchors.push({type:"streetlamp",position:lt,color:un.LAMP_WARM_HEX,intensity:14,distance:16.5,castShadow:T<2}),T++}t.colliders.push({minX:H.x-.24,maxX:H.x+.24,minZ:H.z-.24,maxZ:H.z+.24});const B=$.map(lt=>lt.map(Et=>{const bt=new R;return Et.getWorldPosition(bt),bt})),vt=new R;yt.getWorldPosition(vt),x.push({spot:_,baseWorld:H,poleHeight:q,tiersWorld:B,dropRackWorld:vt})});const w=[],E=(_,y,I,L,H=22,q=0)=>{w.push(F1(_,y,I,L,H,5,q))};for(let _=0;_<x.length-1;_++){const y=x[_],I=x[_+1],L=y.tiersWorld[y.tiersWorld.length-1],H=I.tiersWorld[I.tiersWorld.length-1],q=y.tiersWorld.length>=3?y.tiersWorld[1]:y.tiersWorld[0],z=I.tiersWorld.length>=3?I.tiersWorld[1]:I.tiersWorld[0],W=y.tiersWorld[0],N=I.tiersWorld[0];for(let Q=0;Q<3;Q++){const J=Math.min(Q,L.length-1),nt=Math.min(Q,H.length-1);E(L[J],H[nt],.28+Q*.018,.009,24)}for(let Q=0;Q<3;Q++){const J=Math.min(Q+1,q.length-1),nt=Math.min(Q+1,z.length-1);E(q[J],z[nt],.42+Q*.025,.01,24)}const V=y.dropRackWorld.clone().add(new R(0,.16,0)),X=I.dropRackWorld.clone().add(new R(0,.16,0));E(V,X,.52,.018,24),E(V.clone().add(new R(0,.06,0)),X.clone().add(new R(0,.06,0)),.46,.0065,20),E(W[0],N[N.length-1],.5,.0085,22,.04),E(W[W.length-1],N[0],.54,.0085,22,-.04),E(W[1],N[1],.45,.0105,22),E(y.dropRackWorld.clone().add(new R(0,-.16,0)),I.dropRackWorld.clone().add(new R(0,-.14,0)),.57,.011,22)}const C=x[x.length-1];if(C){const _=se(82,-2.02,0,!0);for(let y=0;y<4;y++){const I=C.tiersWorld[C.tiersWorld.length-1][y],L=new R(_.x+(y-1.5)*.36,9.4,_.z);E(I,L,.3,.009,18)}E(C.dropRackWorld,new R(_.x,6.5,_.z),.48,.016,18)}if(x.length>=2){const _=x[0],y=x[1],I=[{p:y.tiersWorld[2][0],to:se(4.2,-5.8,10.6,!1),sag:.24,r:.014},{p:y.tiersWorld[2][1],to:se(3,-6.4,10.9,!1),sag:.26,r:.011},{p:y.tiersWorld[1][0],to:se(5.8,-5.4,9.2,!1),sag:.32,r:.015},{p:y.dropRackWorld,to:se(6.5,-5.2,7.6,!1),sag:.36,r:.013},{p:y.tiersWorld[1][3],to:se(7.8,5.2,8.9,!1),sag:.34,r:.01},{p:y.tiersWorld[0][2],to:se(10.5,4.9,7.8,!1),sag:.3,r:.009},{p:_.tiersWorld[1][1],to:se(6,-5,9.6,!1),sag:.38,r:.011},{p:_.tiersWorld[0][0],to:se(9.4,-4.6,8.1,!1),sag:.34,r:.009}];for(const L of I)E(L.p,L.to,L.sag,L.r,18)}const b=t?.wireAnchors?.length>0?t.wireAnchors:z1();for(let _=0;_<b.length;_++){const y=b[_];if(!y?.position)continue;let I=x[0],L=1/0;for(const X of x){const Q=Math.abs(X.spot.s-y.s)+(X.spot.side===y.side?0:3.5);Q<L&&(L=Q,I=X)}if(!I)continue;const H=I.dropRackWorld.clone().add(new R(0,.05,0)),q=I.dropRackWorld.clone().add(new R(0,-.06,.04)),z=y.position.clone(),W=y.position.clone().add(new R(0,-.05,.05)),N=.18+_%3*.05,V=N+.04;E(H,z,N,.0065,16),E(q,W,V,.0062,16)}if(w.length>0){const _=Qn(w,!1),y=new et(_,m);y.castShadow=!0,s.add(y);for(const I of w)I.dispose()}return{group:s}}function Cl(i){return i?i.isTexture?{map:i}:i:{}}function Pl(i){const t=document.createElement("canvas");t.width=256,t.height=512;const e=t.getContext("2d"),n=pe(i?4101:4202);if(e.fillStyle=i?"#241c17":"#2c2621",e.fillRect(0,0,256,512),i){for(let o=0;o<520;o++){const r=n()*256,a=n()*512,c=10+n()*22,d=20+n()*48,l=Math.floor(24+n()*28);e.fillStyle=`rgb(${l+10}, ${l+4}, ${l})`,e.fillRect(r,a,c,d),e.strokeStyle="rgba(8, 6, 5, 0.88)",e.lineWidth=2.4,e.strokeRect(r,a,c,d)}for(let o=0;o<90;o++){const r=n()*256,a=n()*512;e.fillStyle="rgba(10, 8, 7, 0.72)",e.fillRect(r,a,2+n()*4,34+n()*86)}}else{for(let o=0;o<720;o++){const r=n()*256,a=n()*512,c=Math.floor(34+n()*28);e.fillStyle=`rgba(${c+6}, ${c+3}, ${c}, 0.42)`,e.fillRect(r,a,4+n()*14,12+n()*38)}for(let o=0;o<120;o++){const r=n()*256,a=n()*512;e.fillStyle="rgba(14, 12, 10, 0.48)",e.fillRect(r,a,1.5+n()*2.5,24+n()*64)}}const s=new Ve(t);return s.wrapS=We,s.wrapT=We,s.repeat.set(2,4),s.colorSpace=te,s}function G1(){const t=document.createElement("canvas");t.width=256,t.height=256;const e=t.getContext("2d"),n=document.createElement("canvas");n.width=256,n.height=256;const s=n.getContext("2d"),o=pe(7711);e.fillStyle="#142917",e.fillRect(0,0,256,256),s.fillStyle="#000000",s.fillRect(0,0,256,256);const r=256*.5,a=256*.54;for(let l=0;l<340;l++){const u=o()*Math.PI*2,f=36+o()*82,h=4+o()*20,g=r+Math.cos(u)*h,v=a+Math.sin(u)*h,m=g+Math.cos(u+(o()-.5)*.18)*f,p=v+Math.sin(u+(o()-.5)*.18)*f,S=Math.floor(42+o()*34),M=Math.floor(20+o()*18),x=Math.floor(18+o()*14);e.strokeStyle=`rgb(${M},${S},${x})`,e.lineWidth=2.5,e.beginPath(),e.moveTo(g,v),e.lineTo(m,p),e.stroke(),s.strokeStyle="#ffffff",s.lineWidth=2.7,s.beginPath(),s.moveTo(g,v),s.lineTo(m,p),s.stroke()}const c=new Ve(t);c.colorSpace=te;const d=new Ve(n);return{map:c,alphaMap:d}}function W1(){const t=document.createElement("canvas");t.width=256,t.height=256;const e=t.getContext("2d"),n=document.createElement("canvas");n.width=256,n.height=256;const s=n.getContext("2d"),o=pe(7722);e.fillStyle="#183016",e.fillRect(0,0,256,256),s.fillStyle="#000000",s.fillRect(0,0,256,256);for(let c=0;c<46;c++){const d=o()*Math.PI*2,l=12+o()*70,u=256*.5+Math.cos(d)*l,f=256*.5+Math.sin(d)*l,h=14+o()*14,g=7+o()*7;e.save(),e.translate(u,f),e.rotate(d);const v=Math.floor(46+o()*38);e.fillStyle=`rgb(${Math.floor(v*.52)},${v},${Math.floor(v*.42)})`,e.beginPath(),e.ellipse(0,0,h,g,0,0,Math.PI*2),e.fill(),e.restore(),s.save(),s.translate(u,f),s.rotate(d),s.fillStyle="#ffffff",s.beginPath(),s.ellipse(0,0,h,g,0,0,Math.PI*2),s.fill(),s.restore()}const r=new Ve(t);r.colorSpace=te;const a=new Ve(n);return{map:r,alphaMap:a}}function fs(i,t,e,n,s,o=!1){const r=i.getSpacedPoints(t),a=[];for(let m=0;m<=t;m++)a.push(i.getTangentAt(m/t).normalize());const c=new Array(t+1),d=new Array(t+1),l=Math.abs(a[0].y)<.9?new R(0,1,0):new R(1,0,0);c[0]=new R().crossVectors(a[0],l).normalize(),d[0]=new R().crossVectors(a[0],c[0]).normalize();for(let m=1;m<=t;m++){const p=new R().crossVectors(a[m-1],a[m]);if(p.lengthSq()>1e-8){p.normalize();const S=Math.acos($t(a[m-1].dot(a[m]),-1,1));c[m]=c[m-1].clone().applyAxisAngle(p,S).normalize()}else c[m]=c[m-1].clone();d[m]=new R().crossVectors(a[m],c[m]).normalize()}const u=[],f=[],h=[],g=[];for(let m=0;m<=t;m++){const p=m/t;let S=di.lerp(n,s,Math.pow(p,.85));o&&p<.16&&(S*=1+.36*Math.pow(1-p/.16,2));const M=r[m],x=c[m],T=d[m];for(let w=0;w<=e;w++){const E=w/e,C=E*Math.PI*2,b=1+.045*Math.sin(C*4+p*12),_=Math.cos(C),y=Math.sin(C),I=x.x*_+T.x*y,L=x.y*_+T.y*y,H=x.z*_+T.z*y;u.push(M.x+I*S*b,M.y+L*S*b,M.z+H*S*b),f.push(I,L,H),h.push(E,p*3)}}for(let m=0;m<t;m++)for(let p=0;p<e;p++){const S=m*(e+1)+p,M=(m+1)*(e+1)+p,x=(m+1)*(e+1)+(p+1),T=m*(e+1)+(p+1);g.push(S,M,T),g.push(M,x,T)}const v=new Se;return v.setAttribute("position",new ee(u,3)),v.setAttribute("normal",new ee(f,3)),v.setAttribute("uv",new ee(h,2)),v.setIndex(g),v}function Ll(i=.56,t=.42){const e=[],n=[],s=[],o=[];let r=0;const a=(d,l,u,f,h)=>{const g=f*.5,v=h*.5,m=[[-g,-v-u,0,0,0],[g,-v-u,0,1,0],[g,v,0,1,1],[-g,v,0,0,1]],p=new Oe(l,d,0,"YXZ"),S=new Ce().setFromEuler(p);for(const[M,x,T,w,E]of m){const C=new R(M,x,T).applyQuaternion(S);e.push(C.x,C.y,C.z);const b=new R(C.x,C.y+.35,C.z).normalize();n.push(b.x,b.y,b.z),s.push(w,E)}o.push(r,r+1,r+2,r,r+2,r+3),r+=4};a(.25,.36,.02,i*1.12,t*1.1),a(Math.PI*.5+.18,-.34,.02,i*1.12,t*1.1);const c=new Se;return c.setAttribute("position",new ee(e,3)),c.setAttribute("normal",new ee(n,3)),c.setAttribute("uv",new ee(s,2)),c.setIndex(o),c}function Dl(i,t,e,n=.022){const s=i.customProgramCacheKey?i.customProgramCacheKey.bind(i):()=>"";i.customProgramCacheKey=()=>`${s()}|foliageSway_${n.toFixed(3)}`;const o=i.onBeforeCompile;i.onBeforeCompile=(r,a)=>{o&&o(r,a),r.uniforms.uGiTime=t?.uGiTime||e,r.vertexShader.includes("uGiTime")||(r.vertexShader=`uniform float uGiTime;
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
      #endif`)}}function V1(i,t,e,n){const s=new le;s.name="AlleyFoliage";const o=pe(5150),r={value:0},a=(A,F={})=>(typeof n=="function"&&n(A,e,F),A),c=Pl(!0),d=Pl(!1),l=a(new Ut({color:4931897,map:c,bumpMap:c,bumpScale:.032,roughness:.92,metalness:0,envMapIntensity:.35})),u=a(new Ut({color:4931897,map:d,bumpMap:d,bumpScale:.02,roughness:.92,metalness:0,envMapIntensity:.35})),f=Cl(i?.pine_needles),h=!f.map||!f.alphaMap?G1():null,g=f.map||h.map,v=f.alphaMap||h.alphaMap,m=Cl(i?.broadleaf),p=!m.map||!m.alphaMap?W1():null,S=m.map||p.map,M=m.alphaMap||p.alphaMap,x=new Vc({color:9348744,map:g,alphaMap:v,alphaTest:.36,side:on});Dl(x,e,r,.016);const T=new Vc({color:8166004,map:S,alphaMap:M,alphaTest:.38,side:on});Dl(T,e,r,.024);const w=[],E=[],C=[],b=[],_=new Ae,y=(A,F,O=1.48)=>{for(let G=0;G<Vn.length;G++){const Y=Vn[G];if(Y.side===F&&A>=Y.sStart-.5&&A<=Y.sEnd+.5)return Y.fenceHeight??O}return O},I=(A,F,O=1.48,G=0)=>{const{s:Y,u:Z,frame:$}=xs(A.x,A.z),yt=y(Y,F,O),wt=Tn(Y,F*Qt.WALL_LINE),gt=A.y-wt,B=Qt.WALL_LINE+.38+G,vt=yt+.36+G*.8;if(gt<vt&&F*Z<B){const lt=B-F*Z;A.addScaledVector($.right,F*lt)}return A},L=(A,F,O,G,Y,Z=0)=>{_.position.copy(F),_.rotation.copy(G),_.scale.copy(O),_.updateMatrix();const $=new Kt().setRGB($t(Y+Z*.05,.4,.92),$t(Y+Z*.03,.44,.96),$t(Y-Z*.04,.36,.88));A.push({matrix:_.matrix.clone(),color:$})};function H(A){const F=A.treePocket,O=A.side,G=F.leanOver||1.25,Y=O*(Qt.WALL_LINE+Math.min(A.setback*.56,.86)),Z=se(F.s,Y,-.05,!0),$=Re(F.s),yt=$.right.clone().multiplyScalar(-O),wt=$.tangent.clone(),gt=A.fenceHeight||1.46,B=A.id==="L2"?-.78:A.id==="R2"?1.15:0,vt=A.id==="L2"?G*.84:A.id==="R2"?G*.72:G*.85,lt=A.id==="L7"?4.45:A.id==="L2"?4.85:5.45,Et=A.id==="L2"?.185:A.id==="R2"?.178:.165,bt=Z.clone(),Nt=Z.clone().addScaledVector(yt,-.18).add(new R(0,.95,0)).addScaledVector(wt,B*.25),St=Z.clone().addScaledVector(yt,.28).add(new R(0,1.88,0)).addScaledVector(wt,B*.48),D=Z.clone().addScaledVector(yt,vt*.64).add(new R(0,lt*.54,0)).addScaledVector(wt,B*.72),P=Z.clone().addScaledVector(yt,vt*.44).add(new R(0,lt*.72,0)).addScaledVector(wt,B*.86),j=Z.clone().addScaledVector(yt,vt*.76).add(new R(0,lt*.88,0)).addScaledVector(wt,B*.95),at=Z.clone().addScaledVector(yt,vt*.58).add(new R(0,lt,0)).addScaledVector(wt,B);for(const Tt of[Nt,St,D,P,j,at])I(Tt,O,gt,.08);const dt=new xn([bt,Nt,St,D,P,j,at]);w.push(fs(dt,26,10,Et,.046,!0));const ot=A.id==="L7"?.6:.72,Dt=[{t:.36,fwdOff:-.92,inOff:.92,yOff:.24,rad:.8,count:Math.round(42*ot)},{t:.44,fwdOff:.82,inOff:.64,yOff:.2,rad:.76,count:Math.round(40*ot)},{t:.54,fwdOff:-.34,inOff:1.24,yOff:.22,rad:.94,count:Math.round(52*ot)},{t:.63,fwdOff:.7,inOff:.54,yOff:.2,rad:.78,count:Math.round(42*ot)},{t:.72,fwdOff:-.66,inOff:.94,yOff:.2,rad:.86,count:Math.round(48*ot)},{t:.8,fwdOff:.52,inOff:.46,yOff:.18,rad:.74,count:Math.round(40*ot)},{t:.88,fwdOff:-.2,inOff:.76,yOff:.2,rad:.82,count:Math.round(42*ot)},{t:.94,fwdOff:.34,inOff:.24,yOff:.16,rad:.72,count:Math.round(36*ot)},{t:1,fwdOff:-.05,inOff:.4,yOff:.18,rad:.9,count:Math.round(48*ot)}];for(const Tt of Dt){const Ct=dt.getPointAt(Tt.t),kt=Ct.clone().addScaledVector(yt,Tt.inOff*.52).addScaledVector(wt,Tt.fwdOff*.52).add(new R(0,Tt.yOff*.35,0)),_t=Ct.clone().addScaledVector(yt,Tt.inOff).addScaledVector(wt,Tt.fwdOff).add(new R(0,Tt.yOff,0));I(kt,O,gt,.06),I(_t,O,gt,.1);const Bt=new xn([Ct,kt,_t]);w.push(fs(Bt,10,7,.056,.018));for(let ct=0;ct<4;ct++){const xt=ct/4*Math.PI*2+o()*.65,pt=_t.clone().add(new R(Math.cos(xt)*Tt.rad*.66,ce(o,-.03,.05),Math.sin(xt)*Tt.rad*.66));I(pt,O,gt,.08);const Pt=new xn([kt.clone().lerp(_t,.65),pt]);w.push(fs(Pt,5,5,.02,.007))}for(let ct=0;ct<Tt.count;ct++){const xt=Math.pow(o(),.58)*Tt.rad,pt=o()*Math.PI*2,Pt=(1-xt/Tt.rad*(xt/Tt.rad))*.22+ce(o,-.06,.06),At=_t.clone().add(new R(Math.cos(pt)*xt,Pt,Math.sin(pt)*xt));I(At,O,gt,.08);const Mt=ce(o,.42,.68),k=di.lerp(.54,.92,$t((Pt+.07)/.28,0,1)),tt=Pt>.12?.5:0;L(C,At,new R(Mt,Mt*ce(o,.58,.78),Mt),new Oe(ce(o,-.18,.18),o()*Math.PI*2,ce(o,-.18,.18)),k,tt)}}}function q(A){const F=A.treePocket,O=A.side,G=F.leanOver||1.1,Y=A.fenceHeight||1.5,Z=O*(Qt.WALL_LINE+Math.max(.46,Math.min(A.setback*.54,.66))),$=se(F.s,Z,-.04,!0),yt=Re(F.s),wt=yt.right.clone().multiplyScalar(-O),gt=yt.tangent.clone(),B=3;for(let vt=0;vt<B;vt++){const lt=(vt-1)*.55+ce(o,-.15,.15),Et=ce(o,4.2,5.5),bt=G*ce(o,.75,1.12),Nt=$.clone(),St=$.clone().addScaledVector(wt,bt*.14).addScaledVector(gt,lt*.3).add(new R(0,Math.max(Y+.4,Et*.38),0)),D=$.clone().addScaledVector(wt,bt*.66).addScaledVector(gt,lt*.75).add(new R(0,Et*.72,0)),P=$.clone().addScaledVector(wt,bt).addScaledVector(gt,lt).add(new R(0,Et,0));I(St,O,Y,.08),I(D,O,Y,.08);const j=new xn([Nt,St,D,P]);E.push(fs(j,14,7,.076,.017,!0));for(let at=0;at<4;at++){const dt=.54+at*.13,ot=j.getPointAt($t(dt,0,1)),Dt=new R(wt.x*ce(o,.35,.85)+gt.x*ce(o,-.65,.65),ce(o,.25,.65),wt.z*ce(o,.35,.85)+gt.z*ce(o,-.65,.65)),Tt=ot.clone().add(Dt);I(Tt,O,Y,.1),E.push(fs(new xn([ot,Tt]),6,5,.024,.008));const Ct=14;for(let kt=0;kt<Ct;kt++){const _t=new R(ce(o,-.44,.44),ce(o,-.2,.34),ce(o,-.44,.44)),Bt=Tt.clone().add(_t);I(Bt,O,Y,.08);const ct=ce(o,.44,.7),xt=di.lerp(.56,.92,$t((_t.y+.2)/.54,0,1));L(b,Bt,new R(ct,ct*.92,ct),new Oe(ce(o,-.45,.45),o()*Math.PI*2,ce(o,-.45,.45)),xt,_t.y>.1?.35:0)}}}}function z(A,F,O,G=1.1,Y=.26){const Z=Re(A),$=F*(Qt.WALL_LINE+.48),yt=se(A,$,-.02,!0),wt=Z.right.clone().multiplyScalar(-F),gt=6;for(let B=0;B<gt;B++){const vt=ce(o,-G*.45,G*.45),lt=yt.clone().addScaledVector(Z.tangent,vt),Et=y(A+vt,F,O),bt=Et+ce(o,.44,.86),Nt=ce(o,.14,Y+.22),St=lt.clone().addScaledVector(wt,.05).add(new R(0,Et+.36,0)),D=lt.clone().addScaledVector(wt,Nt).add(new R(0,bt,0));I(St,F,Et,.06),I(D,F,Et,.06),E.push(fs(new xn([lt,St,D]),6,5,.024,.007));for(let P=0;P<10;P++){const j=ce(o,.56,1.04),at=St.clone().lerp(D,$t((j-.5)*2,0,1)).add(new R(ce(o,-.24,.24),ce(o,-.06,.2),ce(o,-.24,.24))),dt=xs(at.x,at.z),ot=Tn(dt.s,F*Qt.WALL_LINE),Dt=at.y-ot,Tt=y(dt.s,F,Et);F*dt.u<Qt.WALL_LINE+.42&&Dt<Tt+.42&&(at.y=ot+Tt+.44+ce(o,0,.12)),I(at,F,Tt,.08);const Ct=ce(o,.34,.54),kt=di.lerp(.56,.9,$t((at.y-(ot+Tt))/.8,0,1));L(b,at,new R(Ct,Ct*.88,Ct),new Oe(ce(o,-.4,.4),o()*Math.PI*2,ce(o,-.4,.4)),kt,.15)}}}for(const A of Vn){if(!A.treePocket)continue;const F=A.treePocket.kind;F==="hero_pine"?H(A):F==="broadleaf"?q(A):F==="shrub"&&z(A.treePocket.s,A.side,A.fenceHeight,1.25,.28)}const W=[{s:14.3,side:-1,h:1.46,w:1.15,spill:.26},{s:17.8,side:-1,h:1.46,w:1.3,spill:.25},{s:13.4,side:1,h:1.44,w:1.45,spill:.3},{s:16.9,side:1,h:1.44,w:1.4,spill:.28},{s:26.8,side:-1,h:1.58,w:1.2,spill:.24},{s:28,side:1,h:1.54,w:1.3,spill:.26},{s:48.2,side:1,h:1.48,w:1.1,spill:.24}];for(const A of W)z(A.s,A.side,A.h,A.w,A.spill);if(w.length>0){const A=Qn(w,!1),F=new et(A,l);F.castShadow=!0,F.receiveShadow=!0,s.add(F);for(const O of w)O.dispose()}if(E.length>0){const A=Qn(E,!1),F=new et(A,u);F.castShadow=!0,F.receiveShadow=!0,s.add(F);for(const O of E)O.dispose()}function N(A,F,O,G,Y){if(A.length===0)return null;const Z=new tr(F,O,A.length);for(let $=0;$<A.length;$++)Z.setMatrixAt($,A[$].matrix),Z.setColorAt($,A[$].color);return Z.instanceMatrix.needsUpdate=!0,Z.instanceColor&&(Z.instanceColor.needsUpdate=!0),Z.castShadow=!0,Z.receiveShadow=!0,Z.customDepthMaterial=new rc({depthPacking:Qa,alphaMap:G,alphaTest:Y}),Z}const V=Ll(1,.78),X=N(C,V,x,v,.34);X&&s.add(X);const Q=Ll(.62,.5),J=N(b,Q,T,M,.36);J&&s.add(J);function nt(A){r.value=A}return{group:s,update:nt}}function Il(i){return i?i.isTexture?{map:i}:i:{}}function hs(i){const t=new R(0,1,0),e=i.tangent.clone().negate(),n=new Vt().makeBasis(i.right,t,e);return new Ce().setFromRotationMatrix(n)}function X1(){const i=document.createElement("canvas");i.width=256,i.height=256;const t=i.getContext("2d");t.fillStyle="rgb(166, 164, 156)",t.fillRect(0,0,256,256),t.fillStyle="#181a1d",t.beginPath(),t.arc(112,128,88,0,Math.PI*2),t.fill(),t.fillStyle="#929088";for(let s=32;s<=224;s+=9)t.fillRect(20,s,184,4);t.fillStyle="#84827a";for(let s=36;s<=190;s+=26)t.fillRect(s,32,4,194);t.strokeStyle="#6c6961",t.lineWidth=3,t.strokeRect(208,22,36,212),t.fillStyle="#2d4a78",t.fillRect(216,48,20,8);const e=t.createLinearGradient(0,0,0,60);e.addColorStop(0,"rgba(116, 58, 28, 0.58)"),e.addColorStop(1,"rgba(116, 58, 28, 0)"),t.fillStyle=e,t.fillRect(0,0,256,60);const n=new Ve(i);return n.colorSpace=te,n}function q1(){const i=document.createElement("canvas");i.width=256,i.height=256;const t=i.getContext("2d"),e=pe(3321);t.fillStyle="#a8a59c",t.fillRect(0,0,256,256);for(let o=0;o<140;o++){const r=e()*256,a=e()*140;t.fillStyle=`rgba(74, 68, 58, ${.08+e()*.14})`,t.fillRect(r,a,2+e()*4,24+e()*76)}const n=t.createLinearGradient(0,0,0,44);n.addColorStop(0,"rgba(116, 58, 26, 0.65)"),n.addColorStop(1,"rgba(116, 58, 26, 0)"),t.fillStyle=n,t.fillRect(0,0,256,44);const s=new Ve(i);return s.colorSpace=te,s}function Y1(){const t=document.createElement("canvas");t.width=256,t.height=256;const e=t.getContext("2d"),n=document.createElement("canvas");n.width=256,n.height=256;const s=n.getContext("2d"),o=pe(8844);e.fillStyle="#183016",e.fillRect(0,0,256,256),s.fillStyle="#000000",s.fillRect(0,0,256,256);for(let c=0;c<40;c++){const d=o()*Math.PI*2,l=12+o()*68,u=128+Math.cos(d)*l,f=128+Math.sin(d)*l,h=14+o()*14,g=7+o()*6;e.save(),e.translate(u,f),e.rotate(d);const v=Math.floor(46+o()*38);e.fillStyle=`rgb(${Math.floor(v*.52)},${v},${Math.floor(v*.42)})`,e.beginPath(),e.ellipse(0,0,h,g,0,0,Math.PI*2),e.fill(),e.restore(),s.save(),s.translate(u,f),s.rotate(d),s.fillStyle="#ffffff",s.beginPath(),s.ellipse(0,0,h,g,0,0,Math.PI*2),s.fill(),s.restore()}const r=new Ve(t);r.colorSpace=te;const a=new Ve(n);return{map:r,alphaMap:a}}function No(i,t,e,n=!0){const s=[new Lt(0,0),new Lt(t,0),new Lt(i*.94,e*.84)];return n?(s.push(new Lt(i*1.04,e*.87)),s.push(new Lt(i*1.04,e)),s.push(new Lt(i*.88,e))):(s.push(new Lt(i,e)),s.push(new Lt(i*.88,e))),s.push(new Lt(i*.85,e*.8)),s.push(new Lt(0,e*.78)),new to(s,18)}function $1(i,t,e,n){const s=new le;s.name="StreetProps";const o=pe(6024),r=(A,F={})=>(typeof n=="function"&&n(A,e,F),A),a=r(new Ut({color:6974566,roughness:.92,metalness:.02,envMapIntensity:.45})),c=r(new Ut({color:1447964,roughness:.78,metalness:.15})),d=q1(),l=r(new Ut({color:11710632,map:d,roughness:.72,metalness:.16,envMapIntensity:.55})),u=Il(i?.ac_grille),f=u.map||X1(),h=r(new Ut({color:15131868,map:f,bumpMap:u.bumpMap||f,bumpScale:.008,roughnessMap:u.roughnessMap||null,roughness:u.roughnessMap?.96:.7,metalness:.16,envMapIntensity:.55})),g=r(new Ut({color:11710114,roughness:.78,metalness:.03,envMapIntensity:.45})),v=r(new Ut({color:7107192,roughness:.68,metalness:.05})),m=r(new Ut({color:9344670,metalness:.72,roughness:.42,envMapIntensity:.72})),p=new Map;if(Array.isArray(t?.wallZones))for(const A of t.wallZones)A?.lotId&&p.set(A.lotId,A);function S(A){const F=p.get(A.id);return F&&typeof F.wallU=="number"?F.wallU:A.side*Qt.WALL_LINE}function M(A=!0,F=1.65){const O=new le,G=A?.115:0;if(A)for(const gt of[-.24,.24]){const B=new et(new Ot(.11,.125,.34),a);B.position.set(gt,.055,0),B.castShadow=!0,B.receiveShadow=!0,O.add(B);for(const vt of[-.025,.025]){const lt=new et(new Ot(.032,.052,.346),c);lt.position.set(gt+vt,.056,0),O.add(lt)}}const Y=new et(new Ot(.78,.56,.29),l);Y.position.set(0,G+.28,0),Y.castShadow=!0,Y.receiveShadow=!0,O.add(Y);const Z=new et(new Ot(.795,.022,.305),l);Z.position.set(0,G+.562,0),O.add(Z);const $=new et(new Xn(.74,.52),h);$.position.set(0,G+.28,.147),O.add($);const yt=new et(new _n(.195,.012,8,24),c);yt.position.set(-.07,G+.28,.146),O.add(yt);for(let gt=0;gt<8;gt++){const B=new et(new Ot(.012,.014,.21),l);B.position.set(-.394,G+.12+gt*.048,0),O.add(B)}const wt=new et(new Ot(.045,.16,.11),l);wt.position.set(.405,G+.16,-.03),O.add(wt);for(const[gt,B]of[[.015,.016],[-.018,.013]]){const vt=new xn([new R(.41,G+.14+gt,-.04),new R(.47,G+.16+gt,-.14),new R(.46,G+.36,-.19),new R(.46,G+F,-.19)]),lt=new et(new Wn(vt,16,B,6,!1),g);lt.castShadow=!0,O.add(lt)}if(A){const gt=new xn([new R(.4,G+.08,-.03),new R(.44,.06,.02),new R(.36,.012,.11),new R(.22,.008,.15)]),B=new et(new Wn(gt,14,.0085,6,!1),v);O.add(B)}return O}for(const A of Vn){if(A.sEnd<-2||A.sStart>62)continue;const F=p.get(A.id),O=S(A),G=F?.houseFaceU??A.side*(Math.abs(O)+A.setback);if(A.hasACGround){const Y=A.id==="R1"?9.38:A.id==="L3"?25.8:$t(A.gateS+A.side*1.15,A.sStart+.9,A.sEnd-.9),Z=Qt.WALL_LINE+.42,$=A.side*Math.max(Z,Math.abs(G)-.18),yt=Re(Y),wt=M(!0,1.72);wt.position.copy(se(Y,$,-.005,!0)),wt.quaternion.copy(hs(yt)),wt.rotateY(-A.side*Math.PI*.5),s.add(wt)}if(A.hasACEave){const Y=A.id==="L1"?5.3:A.id==="R4"?37.85:(A.sStart+A.sEnd)*.5-1.1,Z=A.side*(Math.abs(G)-.16),$=Re(Y),yt=M(!1,1.15);yt.position.copy(se(Y,Z,3.15,!0)),yt.quaternion.copy(hs($)),yt.rotateY(-A.side*Math.PI*.5);for(const wt of[-.24,.24]){const gt=new et(new Ot(.035,.035,.48),m);gt.position.set(wt,-.018,-.11),yt.add(gt);const B=new et(new Ot(.035,.36,.035),m);B.position.set(wt,-.18,-.16),yt.add(B);const vt=new et(new Ot(.028,.36,.028),m);vt.position.set(wt,-.15,-.05),vt.rotation.x=.72,yt.add(vt)}s.add(yt)}}const x=[r(new Ut({color:8143661,roughness:.72,metalness:.02})),r(new Ut({color:2241094,roughness:.34,metalness:.06})),r(new Ut({color:8026994,roughness:.72,metalness:.02})),r(new Ut({color:4078136,roughness:.72,metalness:.02}))],T=r(new Ut({color:2103828,roughness:.96,metalness:0})),w=Il(i?.broadleaf),E=!w.map||!w.alphaMap?Y1():null,C=w.map||E.map,b=w.alphaMap||E.alphaMap,_=r(new Ut({color:8298612,map:C,alphaMap:b,alphaTest:.36,side:on,roughness:.62,metalness:0,envMapIntensity:.4}),{capillaryWet:!1}),y=r(new Ut({color:3096098,roughness:.85,metalness:0})),I=new Se;{const A=[],F=[],O=[],G=[],Y=(Z,$,yt,wt)=>{const gt=A.length/3,B=new Ce().setFromEuler(new Oe($,Z,0,"YXZ")),vt=[[-yt*.5,0,0,0,0],[yt*.5,0,0,1,0],[yt*.5,wt,0,1,1],[-yt*.5,wt,0,0,1]];for(const[lt,Et,bt,Nt,St]of vt){const D=new R(lt,Et,bt).applyQuaternion(B);A.push(D.x,D.y,D.z);const P=new R(D.x,D.y+.3,D.z).normalize();F.push(P.x,P.y,P.z),O.push(Nt,St)}G.push(gt,gt+1,gt+2,gt,gt+2,gt+3)};Y(0,.38,.24,.28),Y(Math.PI*.5,-.35,.24,.28),I.setAttribute("position",new ee(A,3)),I.setAttribute("normal",new ee(F,3)),I.setAttribute("uv",new ee(O,2)),I.setIndex(G)}const L=[No(.135,.095,.22,!0),No(.165,.115,.27,!0),No(.11,.085,.18,!1),No(.15,.125,.15,!0)],H=[],q=new Ae,z={"-1":Vn.filter(A=>A.side===-1).map(A=>A.gateS),1:Vn.filter(A=>A.side===1).map(A=>A.gateS)};function W(A,F){const G=Math.floor((A-Qt.S_MIN)/.6),Y=Qt.S_MIN+(G+.5)*.6,$=(z[String(F)]||[]).some(yt=>Math.abs(yt-Y)<.31||Math.abs(yt+1.6-Y)<.3);return G%7===3||$}function N(A,F,O=1,G=0,Y=!1){const Z=Math.sign(F)||1;let $=A,yt=F;Math.abs(F)<Qt.WALL_LINE&&(yt=Z*$t(Math.abs(F),2.06,2.12),W($,Z)&&(W($+.6,Z)?W($-.6,Z)||($-=.6):$+=.6));const wt=se($,yt,-.002,!0),gt=new le;gt.position.copy(wt),gt.rotation.y=o()*Math.PI*2,gt.scale.setScalar(O);const B=[.22,.27,.18,.15][G%4],vt=[.135,.165,.11,.15][G%4],lt=new et(L[G%L.length],x[G%x.length]);lt.castShadow=!0,lt.receiveShadow=!0,gt.add(lt);const Et=new et(new ae(vt*.84,vt*.8,.025,14),T);Et.position.y=B*.83,gt.add(Et);const bt=Y?5:4,Nt=[];for(let St=0;St<bt;St++){const D=St/bt*Math.PI*2+o()*.6,P=ce(o,.02,vt*.55),j=Y?ce(o,.28,.55):ce(o,.14,.3),at=Math.cos(D)*P,dt=Math.sin(D)*P,ot=at+Math.cos(D)*ce(o,.04,.13),Dt=dt+Math.sin(D)*ce(o,.04,.13),Tt=B*.84,Ct=new xn([new R(at,Tt,dt),new R((at+ot)*.5,Tt+j*.55,(dt+Dt)*.5),new R(ot,Tt+j,Dt)]),kt=new et(new Wn(Ct,5,.006,4,!1),y);gt.add(kt),Nt.push(new R(ot,Tt+j*.72,Dt)),Nt.push(new R((at+ot)*.5,Tt+j*.45,(dt+Dt)*.5))}s.add(gt),gt.updateMatrixWorld(!0);for(const St of Nt){const D=St.clone().applyMatrix4(gt.matrixWorld),P=O*(Y?ce(o,.82,1.25):ce(o,.68,1.05));q.position.copy(D),q.rotation.set(ce(o,-.35,.35),o()*Math.PI*2,ce(o,-.35,.35)),q.scale.setScalar(P),q.updateMatrix();const j=ce(o,.64,.94);H.push({matrix:q.matrix.clone(),color:new Kt(j*.95,j*1.02,j*.88)})}}const V=[{s:8.85,u:2.6,sc:1.02,idx:0,tall:!0},{s:9.08,u:2.52,sc:.86,idx:2,tall:!1},{s:9.96,u:2.58,sc:1.08,idx:1,tall:!0},{s:10.22,u:2.52,sc:.84,idx:0,tall:!1},{s:9.48,u:2.09,sc:.96,idx:0,tall:!1},{s:9.7,u:2.11,sc:.78,idx:3,tall:!1},{s:12.36,u:2.08,sc:1.04,idx:0,tall:!0},{s:12.64,u:2.11,sc:.84,idx:2,tall:!1},{s:13.64,u:2.08,sc:.96,idx:0,tall:!0},{s:13.94,u:2.1,sc:1,idx:2,tall:!0},{s:14.26,u:2.09,sc:.82,idx:1,tall:!1},{s:6.46,u:-2.09,sc:.94,idx:0,tall:!0},{s:6.72,u:-2.11,sc:.78,idx:2,tall:!1},{s:11.74,u:-2.08,sc:1.02,idx:0,tall:!0},{s:12.02,u:-2.1,sc:.82,idx:3,tall:!1},{s:13.68,u:-2.09,sc:.9,idx:1,tall:!1},{s:23.62,u:-2.09,sc:.96,idx:0,tall:!0},{s:23.9,u:-2.11,sc:.8,idx:2,tall:!1},{s:26.86,u:2.08,sc:.95,idx:0,tall:!0},{s:27.14,u:2.11,sc:.84,idx:1,tall:!1},{s:35.12,u:-2.09,sc:.92,idx:0,tall:!1},{s:35.58,u:2.09,sc:.98,idx:2,tall:!0}];for(const A of V)N(A.s,A.u,A.sc,A.idx,A.tall);if(H.length>0){const A=new tr(I,_,H.length);for(let F=0;F<H.length;F++)A.setMatrixAt(F,H[F].matrix),A.setColorAt(F,H[F].color);A.instanceMatrix.needsUpdate=!0,A.instanceColor&&(A.instanceColor.needsUpdate=!0),A.castShadow=!0,A.receiveShadow=!0,A.customDepthMaterial=new rc({depthPacking:Qa,alphaMap:b,alphaTest:.36}),s.add(A)}{const O=Re(28.5),G=se(28.5,-2.06,-.02,!0),Y=new le;Y.position.copy(G),Y.quaternion.copy(hs(O));const Z=3.35,$=new et(new ae(.034,.036,Z,12),m);$.position.y=Z*.5,$.castShadow=!0,Y.add($);const yt=r(new Ut({color:13130530,roughness:.48,metalness:.12,envMapIntensity:.65})),wt=new et(new ae(.04,.04,.36,12),yt);wt.position.y=1.45,Y.add(wt);const gt=new le;gt.position.set(.14,3.06,.06),gt.rotation.y=.48,gt.rotation.x=.14;const B=new et(new Ot(.22,.04,.04),m);B.position.set(-.08,0,-.04),gt.add(B);const vt=new et(new ae(.32,.32,.06,24),yt);vt.rotation.x=Math.PI*.5,vt.castShadow=!0,gt.add(vt);const lt=yt.clone();lt.side=on;const Et=new et(new ae(.335,.335,.14,24,1,!0,-Math.PI*.45,Math.PI*.9),lt);Et.rotation.x=-Math.PI*.5,Et.position.z=.05,gt.add(Et);const bt=new Ut({color:15660024,metalness:.96,roughness:.04,envMapIntensity:1.85}),Nt=new et(new Cs(.46,24,16,0,Math.PI*2,0,.72),bt);Nt.rotation.x=Math.PI*.5,Nt.position.z=-.32,gt.add(Nt),Y.add(gt),s.add(Y),t.colliders.push({minX:G.x-.12,maxX:G.x+.12,minZ:G.z-.12,maxZ:G.z+.12})}{const O=Re(10.6),G=se(10.6,2.02,-.008,!0),Y=new le;Y.position.copy(G),Y.quaternion.copy(hs(O)),Y.rotateY(.06);const Z=new le;Z.rotation.z=.065;const $=r(new Ut({color:5665924,metalness:.58,roughness:.34})),yt=r(new Ut({color:1579548,roughness:.78,metalness:.04})),wt=r(new Ut({color:13949664,metalness:.88,roughness:.2})),gt=r(new Ut({color:2499104,roughness:.65,metalness:.05})),B=r(new Ut({color:2961718,metalness:.55,roughness:.45,wireframe:!0})),vt=.315,lt=j=>{const at=new le;at.position.set(0,vt,j);const dt=new et(new _n(vt-.018,.018,10,28),yt);dt.rotation.y=Math.PI*.5,dt.castShadow=!0,at.add(dt);const ot=new et(new _n(vt-.036,.009,8,28),wt);ot.rotation.y=Math.PI*.5,at.add(ot);const Dt=new et(new ae(.018,.018,.08,10),wt);Dt.rotation.z=Math.PI*.5,at.add(Dt);const Tt=new ae(.002,.002,(vt-.038)*2,4);for(let kt=0;kt<8;kt++){const _t=new et(Tt,wt);_t.rotation.x=kt/8*Math.PI,at.add(_t)}const Ct=new et(new _n(vt+.016,.022,6,18,Math.PI*1.15),$);return Ct.rotation.y=Math.PI*.5,Ct.rotation.z=-Math.PI*.08,at.add(Ct),at};Z.add(lt(-.54)),Z.add(lt(.54));const Et=(j,at,dt)=>{const ot=new xn(j),Dt=new et(new Wn(ot,12,at,6,!1),dt);Dt.castShadow=!0,Z.add(Dt)};Et([new R(0,.31,-.1),new R(0,.78,-.22)],.015,$),Et([new R(0,.58,.42),new R(0,.94,.34)],.016,$),Et([new R(0,.64,.4),new R(0,.39,.14),new R(0,.33,-.1)],.017,$),Et([new R(-.04,.315,.54),new R(-.02,.62,.41)],.011,$),Et([new R(.04,.315,.54),new R(.02,.62,.41)],.011,$);for(const j of[-.045,.045])Et([new R(j,.315,-.54),new R(j*.4,.31,-.1)],.009,$),Et([new R(j,.315,-.54),new R(j*.4,.69,-.2)],.009,$);const bt=new et(new Ot(.036,.13,.46),$);bt.position.set(.032,.31,-.32),Z.add(bt),Et([new R(-.24,.98,.18),new R(-.18,1.02,.34),new R(0,1.02,.35),new R(.18,1.02,.34),new R(.24,.98,.18)],.011,wt);const Nt=new et(new Ot(.16,.06,.23),gt);Nt.position.set(0,.84,-.24),Z.add(Nt);const St=new et(new Ot(.32,.21,.24),B);St.position.set(0,.78,.52),Z.add(St);const D=new et(new Ot(.16,.018,.36),wt);D.position.set(0,.69,-.49),Z.add(D);const P=new et(new Ot(.05,.035,.02),r(new Ut({color:12065304,roughness:.25})));P.position.set(0,.67,-.68),Z.add(P),Et([new R(.05,.31,-.54),new R(.11,.01,-.62),new R(-.08,.01,-.62),new R(-.05,.31,-.54)],.008,wt),Y.add(Z),s.add(Y),t.colliders.push({minX:G.x-.24,maxX:G.x+.24,minZ:G.z-.8,maxZ:G.z+.8})}const X=r(new Ut({color:8093306,roughness:.74,metalness:.18,envMapIntensity:.45})),Q=r(new Ut({color:4541010,roughness:.48,metalness:.52})),J=r(new Ut({color:3300224,roughness:.56,metalness:.04})),nt=r(new Go({color:14213352,roughness:.18,metalness:.05,transparent:!0,opacity:.65}));for(const A of Vn){if(A.sEnd<0||A.sStart>54)continue;const F=p.get(A.id),O=S(A),G=F?.houseFaceU??A.side*(Math.abs(O)+A.setback);if(A.id==="L1"||A.id==="R1"||A.id==="L2"||A.id==="R2"||A.id==="L3"){const Y=A.id==="R1"?5.95:$t(A.gateS-A.side*1.35,A.sStart+.6,A.sEnd-.6),Z=Re(Y),$=new le;$.position.copy(se(Y,G-A.side*.036,1.52,!0)),$.quaternion.copy(hs(Z)),$.rotateY(-A.side*Math.PI*.5);const yt=new et(new Ot(.16,.24,.075),X);yt.castShadow=!0,yt.receiveShadow=!0,$.add(yt);const wt=new et(new ae(.042,.042,.018,14),c);wt.rotation.x=Math.PI*.5,wt.position.set(0,.035,.042),$.add(wt);const gt=new et(new ae(.01,.01,2.1,6),X);gt.position.set(.035,.6,-.015),$.add(gt),s.add($)}if(A.id==="L1"||A.id==="R1"||A.id==="L2"||A.id==="R2"||A.id==="R3"){const Y=A.gateS-.78,Z=Re(Y),$=new et(new Ot(.32,.24,.12),Q);$.position.copy(se(Y,O-A.side*.05,A.fenceHeight*.72,!0)),$.quaternion.copy(hs(Z)),$.rotateY(-A.side*Math.PI*.5),$.castShadow=!0,s.add($)}}for(const A of[{s:9.05,u:2.54,rot:.4},{s:13.72,u:-2.09,rot:-.9}]){const F=new le;F.position.copy(se(A.s,A.u,-.008,!0)),F.rotation.y=A.rot;const O=new et(new ae(.085,.095,.21,14),J);O.position.y=.105,O.castShadow=!0,F.add(O);const G=new et(new ae(.012,.022,.26,8),J);G.position.set(.14,.18,0),G.rotation.z=-.78,F.add(G);const Y=new et(new _n(.07,.01,6,14,Math.PI*1.1),J);Y.position.set(-.05,.15,0),Y.rotation.z=.6,F.add(Y),s.add(F)}{const A=new le;A.position.copy(se(8.22,2.48,-.008,!0)),A.rotation.z=-.14,A.rotation.x=.06;const F=new et(new rr(.036,.64,10),nt);F.position.y=.36,F.rotation.x=Math.PI,A.add(F);const O=new et(new ae(.006,.006,.82,6),m);O.position.y=.41,A.add(O);const G=new et(new _n(.032,.008,6,12,Math.PI),r(new Ut({color:15131870,roughness:.4})));G.position.set(.032,.82,0),A.add(G),s.add(A)}{const A=new et(new Ot(.42,.28,.34),r(new Ut({color:3691122,roughness:.58,metalness:.08})));A.position.copy(se(25.1,-2.44,.13,!0)),A.rotation.y=.15,A.castShadow=!0,A.receiveShadow=!0,s.add(A)}return{group:s}}function Z1(i){const t=new R(0,1,0),e=i.tangent.clone().negate(),n=new Vt().makeBasis(i.right,t,e);return new Ce().setFromRotationMatrix(n)}function ie(i,t,e){return i+(t-i)*e}function nn(i,t=!1){const e=i.length,n=i[0].length,s=new Float32Array(e*n*3),o=new Float32Array(e*n*2);let r=0,a=0;for(let l=0;l<e;l++){const u=e>1?l/(e-1):0;for(let f=0;f<n;f++){const h=n>1?f/(n-1):0,g=i[l][f];s[r++]=g.x,s[r++]=g.y,s[r++]=g.z,o[a++]=h,o[a++]=u}}const c=[];for(let l=0;l<e-1;l++)for(let u=0;u<n-1;u++){const f=l*n+u,h=f+1,g=(l+1)*n+u,v=g+1;t?(c.push(f,g,h),c.push(h,g,v)):(c.push(f,h,g),c.push(h,v,g))}const d=new Se;return d.setAttribute("position",new Le(s,3)),d.setAttribute("uv",new Le(o,2)),d.setIndex(c),d.computeVertexNormals(),d}function K1(){const i=document.createElement("canvas");i.width=512,i.height=256;const t=i.getContext("2d"),e=t.createLinearGradient(0,0,0,256);e.addColorStop(0,"#f4c828"),e.addColorStop(1,"#e8b614"),t.fillStyle=e,t.fillRect(0,0,512,256),t.strokeStyle="#c4960c",t.lineWidth=8,t.strokeRect(10,10,492,236),t.fillStyle="#152317",t.textAlign="center",t.font='bold 48px "Hiragino Kaku Gothic ProN", "Yu Gothic", "Meiryo", sans-serif',t.fillText("品川 580",256,78),t.font='bold 96px "Hiragino Kaku Gothic ProN", "Yu Gothic", "Meiryo", sans-serif',t.fillText("さ 41-82",268,202),t.fillStyle="#bcc3cb";for(const s of[88,424])t.beginPath(),t.arc(s,42,9,0,Math.PI*2),t.fill(),t.strokeStyle="#6c737c",t.lineWidth=2,t.stroke();const n=new Ve(i);return n.colorSpace=te,n.anisotropy=8,n}function J1(){const e=document.createElement("canvas");e.width=256,e.height=512;const n=e.getContext("2d");n.clearRect(0,0,256,512);const s=(a,c,d,l,u)=>{n.save(),n.translate(a,c),n.scale(1,l/d);const f=n.createRadialGradient(0,0,d*.12,0,0,d);f.addColorStop(0,`rgba(4, 6, 10, ${u})`),f.addColorStop(.45,`rgba(5, 7, 12, ${u*.72})`),f.addColorStop(.76,`rgba(6, 8, 14, ${u*.25})`),f.addColorStop(1,"rgba(6, 8, 14, 0.0)"),n.fillStyle=f,n.beginPath(),n.arc(0,0,d,0,Math.PI*2),n.fill(),n.restore()};s(256*.5,512*.5,256*.48,512*.47,.76),s(256*.5,512*.5,256*.34,512*.37,.65);const o=[[256*.21,512*.235],[256*.79,512*.235],[256*.21,512*.765],[256*.79,512*.765]];for(const[a,c]of o)s(a,c,256*.13,512*.085,.85);const r=new Ve(e);return r.colorSpace=te,r.needsUpdate=!0,r}function j1(){return new rn({transparent:!0,depthWrite:!1,blending:qo,side:hi,uniforms:{uColor:{value:new Kt(un.HEADLIGHT_HEX)},uOpacity:{value:.044}},vertexShader:`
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
    `})}const Yt={beltHalfW:.73,roofHalfW:.61,zRearJoin:-1.42,zFrontJoin:1.44,frontArchZ:1.08,rearArchZ:-1.06,archR:.345,ySill:.21,yBelt:.96,yHoodNose:.815,yRoofEdge:1.59,trackHalf:.64,wheelR:.275,wheelW:.175};function Hi(i,t){const e=$t((t-Yt.ySill)/(Yt.yBelt-Yt.ySill),0,1);let n=Yt.beltHalfW-.036*Math.pow(1-e,2.2)+.018*Math.sin(Math.PI*Math.pow(e,.85));if(i>.96){const s=an(.96,Yt.zFrontJoin,i);n-=s*(.01+.016*an(.45,1,e))}else if(i<-1.1){const s=an(-1.1,Yt.zRearJoin,i);n-=s*(.01+.012*an(.45,1,e))}return n}function dc(i){if(i<=.96)return i<-1.1?ie(Yt.yBelt,.952,an(-1.1,Yt.zRearJoin,i)):Yt.yBelt;const t=an(.96,Yt.zFrontJoin,i);return ie(.972,Yt.yHoodNose,Math.pow(t,.92))}function js(i,t){const n=Math.sin(i),s=Math.max(0,Math.cos(i)),o=Math.sign(n)*Math.pow(Math.abs(n),.625),r=Math.pow(s,.625),a=Hi(Yt.zFrontJoin,t),c=$t((t-Yt.ySill)/(Yt.yHoodNose-Yt.ySill),0,1),d=.205+.058*Math.sin(Math.PI*Math.pow(c,.72))-.01*an(.75,1,c),l=o*a,u=Yt.zFrontJoin+r*d;return new R(l,t,u)}function Uo(i,t){const e=Hi(Yt.zFrontJoin,t),n=$t(i/e,-.99,.99),s=Math.sign(n)*Math.pow(Math.abs(n),3.2/2),o=Math.asin($t(s,-1,1)),r=js(o,t),a=js(o+.01,t).sub(js(o-.01,t)),c=Math.atan2(-a.z,a.x);return{point:r,phi:o,yaw:c}}function Q1(i,t){const n=Math.sin(i),s=Math.max(0,Math.cos(i)),o=Math.sign(n)*Math.pow(Math.abs(n),.625),r=Math.pow(s,.625),a=Hi(Yt.zRearJoin,t),c=$t((t-Yt.ySill)/(Yt.yBelt-Yt.ySill),0,1),d=.22-.045*an(.55,1,c);return new R(o*a,t,Yt.zRearJoin-r*d)}function tv(i){return Hi(i,dc(i))}function Eu(i){let t=Yt.roofHalfW;return i>.15?t-=.015*an(.15,.58,i):i<-1.05&&(t-=.018*an(-1.05,-1.4,i)),t}function Tu(i){return i>.15?ie(Yt.yRoofEdge,1.572,an(.15,.58,i)):i<-1.05?ie(Yt.yRoofEdge,1.578,an(-1.05,-1.4,i)):Yt.yRoofEdge}function Yn(i,t,e,n=0){const s=$t(t,Yt.zRearJoin,.96),o=$t(t,-1.4,.58),r=tv(s),a=Eu(o),c=dc(s),d=Tu(o),l=.012*Math.sin(Math.PI*e),u=ie(r,a,e)+l+n,f=ie(c,d,e);return new R(i*u,f,t)}function ev(i,t,e,n){const s=new le;s.name="DistantKeiWagon";const o=Qt.CAR_S,r=Qt.CAR_U,a=Re(o),c=se(o,r,0,!0);s.position.copy(c),s.quaternion.copy(Z1(a));const d=(ct,xt)=>(typeof n=="function"&&n(ct,e,xt),ct),l=d(new Go({color:8423828,metalness:.68,roughness:.16,clearcoat:1,clearcoatRoughness:.07,envMapIntensity:1.35})),u=new Go({color:725272,metalness:.1,roughness:.04,clearcoat:1,clearcoatRoughness:.03,transparent:!0,opacity:.8,envMapIntensity:1.8}),f=new Go({color:16777215,metalness:.02,roughness:.03,clearcoat:1,clearcoatRoughness:.02,transparent:!0,opacity:.24,envMapIntensity:1.85}),h=d(new Ut({color:1316378,roughness:.56,metalness:.16})),g=d(new Ut({color:855826,roughness:.92,metalness:.04})),v=d(new Ut({color:14476008,metalness:.94,roughness:.11,envMapIntensity:1.35})),m=d(new Ut({color:3488580,metalness:.9,roughness:.18,envMapIntensity:1.25})),p=d(new Ut({color:1382170,roughness:.8,metalness:.04})),S=d(new Ut({color:4541526,metalness:.86,roughness:.24,envMapIntensity:1.15})),M=new Ut({color:1447966,roughness:.88,metalness:.04}),x=new Ut({color:16774624,emissive:16773327,emissiveIntensity:36,roughness:.08}),T=new Ut({color:16772304,emissive:16770232,emissiveIntensity:9.5,roughness:.15}),w=new Ut({color:16753720,emissive:16747804,emissiveIntensity:6,roughness:.2}),E=new Ut({color:12065304,emissive:14489624,emissiveIntensity:5.5,roughness:.22}),C=new Ut({color:16769202,emissive:16760438,emissiveIntensity:1.8,roughness:.4}),b=new Es({map:J1(),transparent:!0,depthWrite:!1,polygonOffset:!0,polygonOffsetFactor:-2,polygonOffsetUnits:-2}),_=new et(new Xn(2.22,4.08),b);_.rotation.x=-Math.PI*.5,_.position.set(0,.008,.01),_.renderOrder=1,s.add(_);const y=new le;s.add(y);const I=(ct,xt)=>[ct-xt,ct+xt],[L,H]=I(Yt.rearArchZ,Yt.archR),[q,z]=I(Yt.frontArchZ,Yt.archR),W=[],N=(ct,xt,pt,Pt=!1)=>{for(let At=Pt?1:0;At<=pt;At++)W.push(ie(ct,xt,At/pt))};N(Yt.zRearJoin,L,3,!1);for(let ct=1;ct<=14;ct++){const xt=Math.PI-ct/14*Math.PI;W.push(Yt.rearArchZ+Yt.archR*Math.cos(xt))}N(H,q,10,!0);for(let ct=1;ct<=14;ct++){const xt=Math.PI-ct/14*Math.PI;W.push(Yt.frontArchZ+Yt.archR*Math.cos(xt))}N(z,Yt.zFrontJoin,3,!0);const V=ct=>{const xt=Math.abs(ct-Yt.rearArchZ);if(xt<Yt.archR)return .27+Math.sqrt(Math.max(0,Yt.archR*Yt.archR-xt*xt));const pt=Math.abs(ct-Yt.frontArchZ);return pt<Yt.archR?.27+Math.sqrt(Math.max(0,Yt.archR*Yt.archR-pt*pt)):Yt.ySill};for(const ct of[-1,1]){const pt=[];for(let Mt=0;Mt<=10;Mt++){const k=Mt/10,tt=[];for(const K of W){const rt=V(K),ft=dc(K),mt=ie(rt,ft,k),It=ct*Hi(K,mt);tt.push(new R(It,mt,K))}pt.push(tt)}const Pt=new et(nn(pt,ct===1),l);Pt.castShadow=!0,Pt.receiveShadow=!0,y.add(Pt);const At=new et(new Ot(.03,.045,1.4),h);At.position.set(ct*.692,.215,.01),y.add(At)}for(const ct of[Yt.frontArchZ,Yt.rearArchZ])for(const xt of[-1,1]){const pt=[];for(let K=0;K<=4;K++){const rt=K/4,ft=[];for(let mt=0;mt<=18;mt++){const It=mt/18*Math.PI,Gt=ie(Yt.archR-.004,Yt.archR+.042,rt),ne=ct-Gt*Math.cos(It),Xt=Math.max(Yt.ySill,.27+Gt*Math.sin(It)),ue=Hi(ne,Xt),me=rt===0?-.025:.017*Math.sin(Math.PI*Math.pow(rt,.65));ft.push(new R(xt*(ue+me),Xt,ne))}pt.push(ft)}const Mt=new et(nn(pt,xt===1),l);Mt.castShadow=!0,Mt.receiveShadow=!0,y.add(Mt);const k=new et(new ae(Yt.archR-.005,Yt.archR-.005,.27,20,1,!0,0,Math.PI),g);k.material.side=on,k.rotation.z=Math.PI*.5,k.position.set(xt*.585,.27,ct),y.add(k);const tt=new et(new or(Yt.archR-.005,18,0,Math.PI),g);tt.rotation.y=xt*Math.PI*.5,tt.position.set(xt*.455,.27,ct),y.add(tt)}const X=new et(new Ot(1.18,.06,3.04),g);X.position.set(0,.225,.01),y.add(X);{const pt=[];for(let tt=0;tt<=14;tt++){const K=tt/14,rt=ie(Yt.ySill,Yt.yHoodNose,K),ft=[];for(let mt=0;mt<=28;mt++){const It=ie(-Math.PI*.5,Math.PI*.5,mt/28),Gt=js(It,rt);Gt.y+=.014*Math.cos(It)*an(.65,1,K),ft.push(Gt)}pt.push(ft)}const Pt=new et(nn(pt,!1),l);Pt.castShadow=!0,Pt.receiveShadow=!0,y.add(Pt);const At=12,Mt=[];for(let tt=0;tt<=At;tt++){const K=tt/At,rt=[];for(let ft=0;ft<=28;ft++){const mt=ie(-Math.PI*.5,Math.PI*.5,ft/28),It=js(mt,Yt.yHoodNose);It.y+=.014*Math.cos(mt);const Gt=2/3.2,ne=Math.sign(Math.sin(mt))*Math.pow(Math.abs(Math.sin(mt)),Gt),Xt=Math.max(0,Math.cos(mt)),ue=ne*Hi(.96,.972),me=.96+.055*Math.pow(Xt,1.4),Pe=.972+.018*Xt,Ke=new R(ie(It.x,ue,K),ie(It.y,Pe,Math.pow(K,.9)),ie(It.z,me,K)),Ye=.016*Math.sin(Math.PI*K)*Math.pow(Xt,1.2),yn=.006*Math.sin(Math.PI*K)*Math.exp(-Math.pow((Math.abs(ne)-.62)/.14,2));Ke.y+=Ye+yn,rt.push(Ke)}Mt.push(rt)}const k=new et(nn(Mt,!1),l);k.castShadow=!0,k.receiveShadow=!0,y.add(k)}{const pt=[];for(let Mt=0;Mt<=12;Mt++){const k=Mt/12,tt=ie(Yt.ySill,.952,k),K=[];for(let rt=0;rt<=24;rt++){const ft=ie(Math.PI*.5,-Math.PI*.5,rt/24);K.push(Q1(ft,tt))}pt.push(K)}const Pt=new et(nn(pt,!1),l);Pt.castShadow=!0,Pt.receiveShadow=!0,y.add(Pt);const At=new et(new Ot(1.06,.075,.04),h);At.position.set(0,.245,-1.635),y.add(At)}const Q=new et(new Ot(1.26,.05,2.25),M);Q.position.set(0,.36,-.25),y.add(Q);const J=new et(new Ot(1.12,.04,1.88),M);J.position.set(0,1.565,-.4),y.add(J);for(const ct of[-1,1]){const xt=new et(new Ot(.05,.52,2.15),M);xt.position.set(ct*.65,.68,-.24),y.add(xt)}{const pt=[];for(let At=0;At<=16;At++){const Mt=At/16,k=[];for(let tt=0;tt<=20;tt++){const K=ie(-1,1,tt/20),rt=Math.abs(K),ft=Math.sqrt(Math.max(0,1-K*K)),mt=.58+.055*ft,It=-1.4-.055*ft,Gt=ie(mt,It,Mt),ne=Eu(Gt),Xt=Tu(Gt),ue=K*ne,me=Math.pow(Math.max(0,1-Math.pow(rt,4.2)),.48),Pe=Math.sin(Math.PI*Math.pow(Mt,.92)),Ke=Xt+.062*me*(.22+.78*Pe);k.push(new R(ue,Ke,Gt))}pt.push(k)}const Pt=new et(nn(pt,!1),l);Pt.castShadow=!0,Pt.receiveShadow=!0,y.add(Pt);for(const At of[-.545,.545]){const Mt=new et(new Ot(.022,.012,1.82),h);Mt.position.set(At,1.612,-.41),y.add(Mt)}}const nt=(ct,xt,pt,Pt,At,Mt=.002)=>{const K=[];for(let ft=0;ft<=8;ft++){const mt=ft/8,It=[];for(let Gt=0;Gt<=4;Gt++){const ne=ie(xt(mt),pt(mt),Gt/4);It.push(Yn(ct,ne,mt,Mt))}K.push(It)}const rt=new et(nn(K,ct===1),At);rt.castShadow=!0,rt.receiveShadow=!0,y.add(rt);for(const ft of[xt,pt]){const mt=ft===pt,It=[];for(let ne=0;ne<=8;ne++){const Xt=ne/8,ue=ft(Xt),me=Yn(ct,ue,Xt,-Pt),Pe=Yn(ct,ue,Xt,Mt);It.push(mt?[Pe,me]:[me,Pe])}const Gt=new et(nn(It,ct===1),At);y.add(Gt)}};for(const ct of[-1,1]){const Pt=[];for(let tt=0;tt<=6;tt++){const K=ie(.015,.985,tt/6),rt=ie(.89,.52,K),ft=ie(-1.34,-1.33,K),mt=[];for(let It=0;It<=16;It++){const Gt=ie(ft,rt,It/16);mt.push(Yn(ct,Gt,K,-.008))}Pt.push(mt)}const At=new et(nn(Pt,ct===1),u);y.add(At);const Mt=[];for(let tt=0;tt<=2;tt++){const K=ie(-.005,.032,tt/2),rt=[];for(let ft=0;ft<=12;ft++){const mt=ie(-1.36,.9,ft/12);rt.push(Yn(ct,mt,K,.004))}Mt.push(rt)}y.add(new et(nn(Mt,ct===1),h));const k=[];for(let tt=0;tt<=2;tt++){const K=ie(.958,.998,tt/2),rt=[];for(let ft=0;ft<=12;ft++){const mt=ie(-1.35,.56,ft/12);rt.push(Yn(ct,mt,K,.003))}k.push(rt)}y.add(new et(nn(k,ct===1),h)),nt(ct,tt=>ie(.875,.505,tt),tt=>ie(.955,.58,tt),.035,l,.002),nt(ct,tt=>ie(-.2,-.23,tt),tt=>ie(-.08,-.12,tt),.024,h,.001),nt(ct,tt=>ie(-.97,-.99,tt),tt=>ie(-.87,-.89,tt),.024,h,.001),nt(ct,tt=>ie(-1.42,-1.4,tt),tt=>ie(-1.32,-1.31,tt),.035,l,.002)}{const pt=(Mt,k,tt,K)=>{const rt=[];for(let ft=0;ft<=10;ft++){const mt=ie(Mt,k,ft/10),It=[];for(let Gt=0;Gt<=16;Gt++){const ne=ie(-1,1,Gt/16),Xt=Math.sqrt(Math.max(0,1-ne*ne)),ue=Yn(1,.945,0,-.008),me=Yn(1,.575,1,-.008),Pe=ie(ue.x-tt,me.x-tt,mt),Ke=.945+.055*Xt,Ye=.575+.055*Xt,yn=.972+.016*Xt,ei=1.572+.012*Xt,Bn=.014*Math.sin(Math.PI*mt)*Xt;It.push(new R(ne*Pe,ie(yn,ei,mt)+Bn*.4,ie(Ke,Ye,mt)+Bn+K))}rt.push(It)}return rt},Pt=new et(nn(pt(-.015,1.015,.004,-.008),!1),h);y.add(Pt);const At=new et(nn(pt(.015,.985,.022,.001),!1),u);y.add(At)}{const pt=(Pt,At,Mt,k)=>{const tt=[];for(let K=0;K<=8;K++){const rt=ie(Pt,At,K/8),ft=[];for(let mt=0;mt<=14;mt++){const It=ie(1,-1,mt/14),Gt=Math.sqrt(Math.max(0,1-It*It)),ne=Yn(1,-1.42,0,-.01),Xt=Yn(1,-1.4,1,-.01),ue=ie(ne.x-Mt,Xt.x-Mt,rt),me=ie(-1.53-.04*Gt,-1.42-.04*Gt,rt)+k,Pe=ie(.96,1.565,rt);ft.push(new R(It*ue,Pe,me))}tt.push(ft)}return tt};y.add(new et(nn(pt(-.01,1.01,.006,.006),!1),h)),y.add(new et(nn(pt(.02,.97,.024,-.002),!1),u))}const A=new et(new Ot(1.34,.025,.075),h);A.position.set(0,.975,.97),y.add(A);for(const[ct,xt,pt]of[[-.29,.48,.09],[.21,.44,.11]]){const Pt=new le;Pt.position.set(ct,1.005,.965),Pt.rotation.x=-.52,Pt.rotation.z=pt;const At=new et(new Ot(xt*.48,.012,.016),h);At.position.set(-xt*.2,-.006,0),At.rotation.z=.06,Pt.add(At);const Mt=new et(new Ot(xt,.014,.018),h);Mt.position.set(0,.004,.004),Pt.add(Mt),y.add(Pt)}const F=new et(new Ot(.28,.014,.016),h);F.position.set(.08,1.01,-1.575),F.rotation.z=.08,y.add(F);const O=new et(new Ot(1.18,.22,.34),M);O.position.set(0,.91,.65),y.add(O);const G=new et(new Xn(.23,.085),C);G.position.set(-.31,.99,.48),G.rotation.y=Math.PI,y.add(G);const Y=new et(new _n(.135,.017,8,18),M);Y.position.set(-.31,1,.37),Y.rotation.x=-.35,y.add(Y);for(const ct of[-.3,.3]){const xt=new et(new Ot(.37,.5,.14),M);xt.position.set(ct,1.02,-.04),xt.rotation.x=-.14,y.add(xt);const pt=new et(new Ot(.19,.16,.1),M);pt.position.set(ct,1.35,-.09),y.add(pt)}const Z=new et(new Ot(1.06,.44,.16),M);Z.position.set(0,.98,-.94),Z.rotation.x=-.12,y.add(Z);for(const ct of[-.32,.32]){const xt=new et(new Ot(.18,.14,.09),M);xt.position.set(ct,1.28,-.98),y.add(xt)}const $=new et(new Ot(.18,.045,.028),h);$.position.set(0,1.49,.55),y.add($);{const xt=(K,rt,ft,mt)=>{const It=[];for(let Gt=0;Gt<=2;Gt++){const ne=rt+ie(-ft,ft,Gt/2),Xt=[];for(let ue=0;ue<=12;ue++){const me=ie(-K,K,ue/12),{point:Pe}=Uo(me,ne);Xt.push(new R(Pe.x,Pe.y,Pe.z+mt))}It.push(Xt)}return nn(It,!1)},pt=new et(xt(.35,.705,.056,.004),h);y.add(pt);const Pt=new et(xt(.355,.715,.015,.011),v);y.add(Pt);const At=new et(xt(.355,.752,.007,.009),v);y.add(At);const Mt=new et(new Ot(.068,.046,.014),h);Mt.position.set(0,.715,1.701),y.add(Mt);const k=new et(new ae(.022,.022,.016,6),v);k.rotation.x=Math.PI*.5,k.scale.set(1.22,1,.9),k.position.set(0,.715,1.705),y.add(k);const tt=new et(xt(.42,.295,.062,.004),h);y.add(tt);for(const K of[.265,.295,.325]){const rt=new et(xt(.41,K,.007,.01),m);y.add(rt)}for(const K of[-.22,.22]){const{point:rt}=Uo(K,.295),ft=new et(new Ot(.016,.115,.014),h);ft.position.set(rt.x,.295,rt.z+.008),y.add(ft)}}for(const ct of[-.535,.535]){const{point:xt,yaw:pt}=Uo(ct,.305),Pt=new le;Pt.position.set(xt.x,.305,xt.z-.002),Pt.rotation.y=pt;const At=new et(new Ot(.115,.078,.028),h);Pt.add(At);const Mt=new et(new ae(.029,.025,.022,16),m);Mt.rotation.x=Math.PI*.5,Mt.position.set(Math.sign(ct)*.012,0,.008),Pt.add(Mt);const k=new et(new ae(.024,.024,.008,16),f);k.rotation.x=Math.PI*.5,k.position.set(Math.sign(ct)*.012,0,.018),Pt.add(k),y.add(Pt)}const yt=[];for(const ct of[-.495,.495]){const xt=Math.sign(ct),{point:pt,yaw:Pt}=Uo(ct,.705),At=new le;At.position.set(pt.x,.705,pt.z-.024),At.rotation.y=Pt*1.15;const Mt=new et(new Ot(.26,.13,.055),m);Mt.position.set(0,0,-.01),At.add(Mt);const k=new et(new Ot(.27,.14,.024),h);k.position.set(0,0,.004),At.add(k);const tt=new et(new ae(.044,.036,.032,20),v);tt.rotation.x=Math.PI*.5,tt.position.set(-xt*.032,.006,.012),At.add(tt);const K=new et(new ae(.028,.022,.028,16),v);K.rotation.x=Math.PI*.5,K.position.set(-xt*.095,.008,.01),At.add(K);const rt=new et(new Cs(.036,16,12),x);rt.scale.set(1.08,.92,.45),rt.position.set(-xt*.032,.006,.018),At.add(rt);const ft=new et(new Ot(.14,.011,.016),T);ft.position.set(-xt*.045,-.042,.02),At.add(ft);const mt=new et(new Ot(.052,.088,.026),w);mt.position.set(xt*.095,.004,.014),At.add(mt);const It=new ae(.55,.55,.13,18,1,!0,-.24,.48),Gt=new et(It,f);Gt.scale.set(1,1,.25),Gt.position.set(0,0,-.095),At.add(Gt),y.add(At);const ne=j1(),Xt=new ae(.065,1.42,8.8,24,1,!0),ue=new et(Xt,ne);ue.position.set(ct,.69-.33,1.72+4.4),ue.rotation.x=-Math.PI*.5+.075,y.add(ue),yt.push(new R(ct,.705,1.72))}const wt=K1(),gt=d(new Ut({map:wt,roughness:.28,metalness:.1})),B=new et(new Ot(.352,.184,.018),h);B.position.set(0,.445,1.708),y.add(B);const vt=new et(new Ot(.33,.165,.012),gt);vt.position.set(0,.445,1.716),y.add(vt);const lt=new et(new Ot(.352,.184,.018),h);lt.position.set(0,.62,-1.644),y.add(lt);const Et=new et(new Ot(.33,.165,.012),gt);Et.position.set(0,.62,-1.652),Et.rotation.y=Math.PI,y.add(Et);for(const ct of[-.6,.6]){const xt=new et(new Ot(.115,.36,.045),h);xt.position.set(ct,.76,-1.565),xt.rotation.y=-Math.sign(ct)*.18,y.add(xt);const pt=new et(new Ot(.095,.33,.032),E);pt.position.set(ct,.76,-1.575),pt.rotation.y=-Math.sign(ct)*.18,y.add(pt)}const bt=new et(new Ot(.26,.03,.025),E);bt.position.set(0,1.545,-1.465),y.add(bt);for(const ct of[-1,1]){const xt=new le;xt.position.set(ct*.72,.985,.76);const pt=new et(new Ot(.022,.065,.09),h);pt.rotation.z=ct*.18,xt.add(pt);const Pt=new et(new Ot(.075,.028,.038),h);Pt.position.set(ct*.042,.012,-.015),Pt.rotation.y=ct*.18,xt.add(Pt);const At=new et(new Ot(.125,.092,.072),l);At.position.set(ct*.098,.028,-.022),At.rotation.y=ct*.12,At.castShadow=!0,xt.add(At);const Mt=new et(new Xn(.108,.074),u);Mt.position.set(ct*.098,.028,-.059),Mt.rotation.y=Math.PI+ct*.12,xt.add(Mt),y.add(xt);for(const k of[.02,-.76]){const tt=new et(new Ot(.024,.024,.125),v);tt.position.set(ct*.742,.85,k),y.add(tt)}}const Nt=new et(new ae(.004,.007,.26,6),h);Nt.position.set(.4,1.69,-1.24),Nt.rotation.x=-.35,y.add(Nt);const St=Yt.wheelR,D=Yt.wheelW,P=D*.5,j=.178,at=[new Lt(j-.012,-P*.84),new Lt(St-.038,-P*.98),new Lt(St-.01,-P*.96),new Lt(St,-P*.76),new Lt(St,P*.76),new Lt(St-.01,P*.96),new Lt(St-.038,P*.98),new Lt(j-.012,P*.84)],dt=new to(at,28);dt.rotateZ(Math.PI*.5);for(const ct of[Yt.frontArchZ,Yt.rearArchZ])for(const xt of[-1,1]){const pt=new le;pt.position.set(xt*Yt.trackHalf,St-.004,ct);const Pt=new et(dt,p);Pt.castShadow=!0,Pt.receiveShadow=!0,pt.add(Pt);const At=new et(new ae(j-.012,j-.012,D*.72,20),g);At.rotation.z=Math.PI*.5,pt.add(At);const Mt=new et(new _n(j-.008,.014,10,28),S);Mt.rotation.y=Math.PI*.5,Mt.position.x=xt*(P*.8),pt.add(Mt);const k=new Ot(.018,(j-.016)*2,.022);for(let rt=0;rt<5;rt++){const ft=new et(k,S);ft.rotation.x=rt/5*Math.PI,ft.position.x=xt*(P*.77),pt.add(ft)}const tt=new et(new ae(.044,.046,.022,16),S);tt.rotation.z=Math.PI*.5,tt.position.x=xt*(P*.8),pt.add(tt);const K=new et(new _n(.024,.004,8,16),v);K.rotation.y=Math.PI*.5,K.position.x=xt*(P*.86),pt.add(K),s.add(pt)}s.updateMatrixWorld(!0);const ot=a.tangent.clone().negate();ot.y=-.085,ot.normalize();for(const ct of yt){const xt=ct.clone().applyMatrix4(s.matrixWorld);t.lightAnchors.push({type:"headlight",position:xt,direction:ot.clone(),color:un.HEADLIGHT_HEX,intensity:45,distance:34,angle:.42})}const Dt=[new R(-.77,0,-1.72),new R(.77,0,-1.72),new R(-.77,0,1.72),new R(.77,0,1.72)];let Tt=1/0,Ct=-1/0,kt=1/0,_t=-1/0;for(const ct of Dt)ct.applyMatrix4(s.matrixWorld),Tt=Math.min(Tt,ct.x),Ct=Math.max(Ct,ct.x),kt=Math.min(kt,ct.z),_t=Math.max(_t,ct.z);t.colliders.push({minX:Tt,maxX:Ct,minZ:kt,maxZ:_t});function Bt(ct){y.position.y=Math.sin(ct*150)*.0012}return{group:s,update:Bt}}const zi=[{name:"Hero Alley Overview",s:4.2,u:-.05,eyeOffset:0,lookS:34,lookU:1,lookY:2.35},{name:"Wet Puddle & Genkan Detail",s:6.4,u:-.55,eyeOffset:-.24,lookS:10,lookU:2.25,lookY:1.05},{name:"Under Utility Pole & Pines",s:13.8,u:.22,eyeOffset:0,lookS:36,lookU:.65,lookY:3.1},{name:"Mid-Alley Curve & Car Reflections",s:24.5,u:-.18,eyeOffset:-.06,lookS:44,lookU:.25,lookY:1.45},{name:"Skyward Cumulonimbus & Wires",s:11.2,u:.12,eyeOffset:-.05,lookS:32,lookU:.1,lookY:11.5},{name:"Close-Up Car & Far Curve",s:34,u:-.42,eyeOffset:-.1,lookS:44.5,lookU:.2,lookY:1.28}];function nv(i,t,e,n={}){const s=n.onStep||null,o=n.onInteract||null,r=new R,a=new R;let c=0,d=0,l=0,u=0,f=0,h=0,g=!1,v=!1,m=0,p=0,S=!1,M=!1;const x=Object.create(null);function T(N){const V=zi[$t(N,0,zi.length-1)],X=se(V.s,V.u,un.EYE_HEIGHT+V.eyeOffset,!0),Q=se(V.lookS,V.lookU,V.lookY,!1);r.copy(X),a.set(0,0,0);const J=Q.clone().sub(X).normalize();return c=Math.atan2(-J.x,-J.z),d=$t(Math.asin($t(J.y,-.98,.98)),-1.18,1.28),E(0,0),V}function w(N,V,X,Q,J){const nt=se(N,V,un.EYE_HEIGHT+(X||0),!0);r.copy(nt),a.set(0,0,0),c=Q,d=$t(J,-1.2,1.3),E(0,0)}function E(N,V){const X=l,Q=(Math.sin(X*2)*.032+Math.cos(X*4)*.006)*V,J=Math.sin(X)*.022*V,nt=Math.sin(X)*.0115*V,A=M?0:1,F=Math.sin(N*1.45)*.0055*A,O=(Math.sin(N*.71)*.0022+Math.cos(N*1.93)*9e-4)*A,G=(Math.cos(N*.89)*.0018+Math.sin(N*2.31)*7e-4)*A,Y=Math.sin(N*.53)*.0024*A,Z=Math.cos(c),$=-Math.sin(c);i.position.set(r.x+Z*J,r.y+Q+F,r.z+$*J);const yt=new Oe($t(d+G,-1.22,1.32),c+O,nt+Y+h,"YXZ");i.quaternion.setFromEuler(yt)}function C(N){const V=N.code;if(x[V]=!0,["KeyW","KeyA","KeyS","KeyD","ArrowUp","ArrowDown","ArrowLeft","ArrowRight"].includes(V)&&(S=!0,M=!1,o&&o()),V>="Digit1"&&V<="Digit6"){const X=parseInt(V.slice(5),10)-1;T(X)}}function b(){for(const N of Object.keys(x))x[N]=!1;v=!1}function _(N){x[N.code]=!1}function y(){document.hidden&&b()}function I(N){N.button===0&&(v=!0,m=N.clientX,p=N.clientY,o&&o())}function L(){v=!1}function H(){document.pointerLockElement!==t&&t.requestPointerLock&&t.requestPointerLock()}function q(N){if(g)c-=N.movementX*.0021,d=$t(d-N.movementY*.0021,-1.18,1.28),S=!0,M=!1;else if(v){const V=N.clientX-m,X=N.clientY-p;m=N.clientX,p=N.clientY;const Q=.0032;c-=V*Q,d=$t(d-X*Q,-1.18,1.28),S=!0,M=!1}}function z(){g=document.pointerLockElement===t}window.addEventListener("keydown",C),window.addEventListener("keyup",_),window.addEventListener("blur",b),document.addEventListener("visibilitychange",y),t.addEventListener("mousedown",I),window.addEventListener("mouseup",L),t.addEventListener("dblclick",H),window.addEventListener("mousemove",q),document.addEventListener("pointerlockchange",z),T(0);function W(N,V){const X=Math.min(N,.05),Q=(x.KeyW||x.ArrowUp?1:0)-(x.KeyS||x.ArrowDown?1:0),J=(x.KeyD||x.ArrowRight?1:0)-(x.KeyA||x.ArrowLeft?1:0),nt=-Math.sin(c),A=-Math.cos(c),F=Math.cos(c),O=-Math.sin(c),G=nt*Q+F*J,Y=A*Q+O*J,Z=Math.hypot(G,Y),$=!!(x.ShiftLeft||x.ShiftRight),yt=Z>.01?$?2.55:1.48:0,wt=Z>.01?G/Z*yt:0,gt=Z>.01?Y/Z*yt:0,B=Z>.01?8.5:10.5;a.x+=(wt-a.x)*(1-Math.exp(-B*X)),a.z+=(gt-a.z)*(1-Math.exp(-B*X)),r.x+=a.x*X,r.z+=a.z*X;const{s:vt,u:lt}=Vo(r,e.colliders,.34),bt=Tn(vt,lt)+un.EYE_HEIGHT;M||(r.y+=(bt-r.y)*(1-Math.exp(-12*X)));const Nt=Math.hypot(a.x,a.z);if(f+=(Nt-f)*(1-Math.exp(-9*X)),f>.06){l+=X*($?4.9:3.55)*$t(f/1.45,.35,1.55);const j=Math.floor(l/Math.PI);j!==u&&(u=j,s&&s(vt,lt,f))}const St=-J*.012;h+=(St-h)*(1-Math.exp(-7*X));const D=$t(f/1.45,0,1.25);E(V,D)}return{update:W,setPoseFromPreset:T,setCustomPose:w,setStaticMode(N){M=!!N},getState(){return{position:r.clone(),yaw:c,pitch:d,speed:f,userMoved:S,isPointerLocked:g}},dispose(){window.removeEventListener("keydown",C),window.removeEventListener("keyup",_),window.removeEventListener("blur",b),document.removeEventListener("visibilitychange",y),t.removeEventListener("mousedown",I),window.removeEventListener("mouseup",L),t.removeEventListener("dblclick",H),window.removeEventListener("mousemove",q),document.removeEventListener("pointerlockchange",z)}}}function iv(){let i=null,t=null,e=!1,n=!1,s=0;function o(){if(e){i&&i.state==="suspended"&&!n&&i.resume().catch(()=>{});return}const l=window.AudioContext||window.webkitAudioContext;if(l)try{i=new l,t=i.createGain(),t.gain.value=0,t.connect(i.destination);const u=i.sampleRate*3,f=i.createBuffer(1,u,i.sampleRate),h=f.getChannelData(0);let g=0,v=0,m=0;for(let x=0;x<u;x++){const T=Math.random()*2-1;g=.997*g+T*.029,v=.985*v+T*.032,m=.95*m+T*.048,h[x]=(g+v+m)*.35}const p=i.createBufferSource();p.buffer=f,p.loop=!0;const S=i.createBiquadFilter();S.type="lowpass",S.frequency.value=420;const M=i.createGain();M.gain.value=.14,p.connect(S),S.connect(M),M.connect(t),p.start(),t.gain.setTargetAtTime(.45,i.currentTime,.8),e=!0}catch{}}function r(){if(!i||n||i.state!=="running")return;const l=i.currentTime,u=i.createOscillator(),f=i.createGain(),h=i.createStereoPanner?i.createStereoPanner():null,g=950+Math.random()*1150;u.type="sine",u.frequency.setValueAtTime(g,l),u.frequency.exponentialRampToValueAtTime(g*1.55,l+.045),f.gain.setValueAtTime(1e-4,l),f.gain.linearRampToValueAtTime(.035+Math.random()*.03,l+.006),f.gain.exponentialRampToValueAtTime(1e-4,l+.09),u.connect(f),h?(h.pan.value=(Math.random()*2-1)*.85,f.connect(h),h.connect(t)):f.connect(t),u.start(l),u.stop(l+.1)}function a(l=!1){if(!i||n||i.state!=="running")return;const u=i.currentTime,f=Math.floor(i.sampleRate*(l?.14:.08)),h=i.createBuffer(1,f,i.sampleRate),g=h.getChannelData(0);for(let S=0;S<f;S++){const M=Math.exp(-S/f*(l?4.2:7.5));g[S]=(Math.random()*2-1)*M}const v=i.createBufferSource();v.buffer=h;const m=i.createBiquadFilter();m.type="bandpass",m.frequency.value=l?1450+Math.random()*450:620+Math.random()*220,m.Q.value=l?.9:1.4;const p=i.createGain();p.gain.value=l?.18:.13,v.connect(m),m.connect(p),p.connect(t),v.start(u)}function c(l){!e||n||(s-=l,s<=0&&(r(),s=.45+Math.random()*2.1))}function d(){return e?(n=!n,t&&i&&t.gain.setTargetAtTime(n?0:.45,i.currentTime,.15),n):(o(),!1)}return{init:o,update:c,playFootstep:a,toggleMute:d,isMuted:()=>n}}function sv(i,t,e,n,s={}){const o=s.onEnterVR||null,r=s.onExitVR||null,a=s.onStep||null,c=s.getDesktopPose||null,d=s.setDesktopPose||null,l=s.getVRConfig||(()=>({vrScale:.8,vrFoveation:1})),u=s.onCycleQualityPreset||null,f=s.onToggleVRHud||null,h=s.onLeftGripConnected||null,g=!!s.cleanMode;i.xr.enabled=!0,i.xr.setReferenceSpaceType("local-floor");const v=new le;v.name="XRRig",t.add(v),v.add(e);let m=null,p=!1,S=!1,M=0,x=!0,T=!0,w=!0,E=!0,C=0,b=!1,_=null,y=!1;const I=new R,L=Object.create(null);window.addEventListener("keydown",Mt=>{L[Mt.code]=!0}),window.addEventListener("keyup",Mt=>{L[Mt.code]=!1});const H=new R(0,1.56,0),q=new Ce,z=new R(0,1.56,-4.2),W=new Ce,N=new R,V=new R,X=new R,Q=new R,J=new Ce,nt=new R,A=new R,F=new R,O=new R,G=new Oe(0,0,0,"YXZ");function Y(Mt){if(v.updateMatrixWorld(!0),p){let k=!1;if(Mt){const tt=i.xr.getReferenceSpace();if(tt){const K=Mt.getViewerPose(tt);if(K&&K.transform){const rt=K.transform.position,ft=K.transform.orientation;H.set(rt.x,rt.y,rt.z),q.set(ft.x,ft.y,ft.z,ft.w),k=!0}}}if(!k){const tt=i.xr.getCamera();tt&&tt.position.lengthSq()>1e-6?(H.copy(tt.position),q.copy(tt.quaternion)):(H.copy(e.position),q.copy(e.quaternion))}z.copy(H).applyMatrix4(v.matrixWorld),W.copy(v.quaternion).multiply(q)}else e.updateMatrixWorld(),z.setFromMatrixPosition(e.matrixWorld),W.setFromRotationMatrix(e.matrixWorld)}const Z=new Ut({color:2500914,roughness:.45,metalness:.25}),$=new Ut({color:4936548,roughness:.35,metalness:.5});function yt(){const Mt=new le,k=new et(new ae(.017,.021,.105,10),Z);k.rotation.x=Math.PI*.36,k.position.set(0,-.028,.032),Mt.add(k);const tt=new et(new ae(.028,.024,.022,12),Z);tt.rotation.x=Math.PI*.14,tt.position.set(0,.008,-.006),Mt.add(tt);const K=new et(new _n(.026,.0035,6,16),$);return K.rotation.x=Math.PI*.48,K.position.set(0,.016,-.01),Mt.add(K),Mt.visible=!1,Mt}const wt=[i.xr.getController(0),i.xr.getController(1)],gt=[i.xr.getControllerGrip(0),i.xr.getControllerGrip(1)],B=[];for(let Mt=0;Mt<2;Mt++){const k=wt[Mt],tt=gt[Mt],K=yt();tt.add(K),B.push(K);const rt=new Se().setFromPoints([new R(0,0,0),new R(0,0,-.35)]),ft=new Fa({color:16763018,transparent:!0,opacity:.28,depthWrite:!1}),mt=new Gc(rt,ft);mt.visible=!1,k.add(mt),k.userData.rayLine=mt,k.addEventListener("connected",It=>{k.userData.inputSource=It.data,K.visible=!0,mt.visible=!0,It.data&&It.data.handedness==="left"&&h&&h(tt)}),k.addEventListener("disconnected",()=>{k.userData.inputSource=null,K.visible=!1,mt.visible=!1,_===k&&(b=!1,_=null)}),k.addEventListener("selectstart",()=>{p&&(b=!0,_=k)}),k.addEventListener("selectend",()=>{p&&b&&_===k&&(y&&dt(I),b=!1,_=null,Nt.visible=!1,St.visible=!1)}),v.add(k),v.add(tt)}const vt=20,lt=new Float32Array((vt+1)*3),Et=new Se;Et.setAttribute("position",new Le(lt,3));const bt=new Fa({color:16760438,transparent:!0,opacity:.85,depthWrite:!1}),Nt=new Gc(Et,bt);Nt.frustumCulled=!1,Nt.visible=!1,t.add(Nt);const St=new le,D=new et(new ar(.22,.27,24),new Es({color:16762493,side:on,transparent:!0,opacity:.88,depthWrite:!1}));D.rotation.x=-Math.PI*.5;const P=new et(new or(.18,24),new Es({color:16754253,side:on,transparent:!0,opacity:.22,depthWrite:!1}));P.rotation.x=-Math.PI*.5,St.add(D,P),St.visible=!1,t.add(St);function j(Mt,k,tt){const K=se(Mt,k,0,!0);v.position.copy(K),v.rotation.set(0,tt,0),v.updateMatrixWorld(!0)}function at(Mt){M=(Mt%zi.length+zi.length)%zi.length;const k=zi[M],tt=se(k.s,k.u,0,!0),K=se(k.lookS,k.lookU,0,!0),rt=K.x-tt.x,ft=K.z-tt.z,mt=Math.atan2(-rt,-ft);j(k.s,k.u,mt)}function dt(Mt){F.set(H.x,0,H.z).applyQuaternion(v.quaternion);const k=O.set(Mt.x,0,Mt.z),{s:tt,u:K}=Vo(k,n.colliders,.34);v.position.set(k.x-F.x,Tn(tt,K),k.z-F.z),v.updateMatrixWorld(!0),a&&a(tt,K,1.5)}function ot(Mt,k){if(!Mt){Nt.visible=!1,St.visible=!1,y=!1;return}Mt.updateMatrixWorld(),X.setFromMatrixPosition(Mt.matrixWorld),J.setFromRotationMatrix(Mt.matrixWorld),Q.set(0,0,-1).applyQuaternion(J).normalize();const tt=7.4,K=-9.8,rt=1.65;let ft=!1;const mt=nt;for(let It=0;It<=vt;It++){const Gt=It/vt*rt,ne=X.x+Q.x*tt*Gt,Xt=X.y+Q.y*tt*Gt+.5*K*Gt*Gt,ue=X.z+Q.z*tt*Gt;if(!ft&&It>0){const Pe=xs(ne,ue),Ke=Tn(Pe.s,Pe.u);if(Xt<=Ke+.02){const Ye=(It-1)*3,yn=lt[Ye+1],ei=Math.max(1e-4,yn-Xt),Bn=$t((yn-Ke)/ei,0,1),ke=di.lerp(lt[Ye],ne,Bn),Rn=di.lerp(lt[Ye+2],ue,Bn);A.set(ke,Ke,Rn);const Be=Vo(A,n.colliders,.36);mt.set(A.x,Tn(Be.s,Be.u),A.z),ft=!0}}const me=It*3;ft?(lt[me]=mt.x,lt[me+1]=mt.y+.03,lt[me+2]=mt.z):(lt[me]=ne,lt[me+1]=Xt,lt[me+2]=ue)}if(Et.attributes.position.needsUpdate=!0,Nt.visible=!0,y=ft,ft){St.visible=!0,St.position.set(mt.x,mt.y+.022,mt.z);const It=1+.08*Math.sin(k*5);St.scale.setScalar(It)}else St.visible=!1}function Dt(Mt){const k=Mt.axes||[];if(k.length>=4){const tt=k[2]||0,K=k[3]||0;if(Math.abs(tt)>.01||Math.abs(K)>.01)return[tt,K]}return[k[0]||0,k[1]||0]}async function Tt(){if(!navigator.xr)return pt(!0),!1;if(m)return await m.end(),!1;try{const Mt=l();typeof i.xr.setFramebufferScaleFactor=="function"&&i.xr.setFramebufferScaleFactor($t(Mt.vrScale??.8,.5,1));const k=await navigator.xr.requestSession("immersive-vr",{optionalFeatures:["local-floor","bounded-floor","hand-tracking"]});return await i.xr.setSession(k),!0}catch(Mt){return console.warn("WebXR session start failed:",Mt),Pt(),pt(!0),!1}}function Ct(Mt){if(typeof i.xr.setFoveation=="function")try{i.xr.setFoveation($t(Mt,0,1))}catch{}}i.xr.addEventListener("sessionstart",()=>{m=i.xr.getSession(),p=!0;const Mt=l();if(Ct(Mt.vrFoveation??1),c){const k=c(),{s:tt,u:K}=xs(k.position.x,k.position.z);j($t(tt,Qt.WALK_S_MIN,Qt.WALK_S_MAX),$t(K,-1.88+.25,Qt.WALK_HALF_WIDTH-.25),k.yaw)}else at(0);e.position.set(0,0,0),e.quaternion.identity(),H.set(0,1.56,0),q.identity(),Y(null),o&&o(),Pt()}),i.xr.addEventListener("sessionend",()=>{const{s:Mt,u:k}=xs(z.x,z.z);G.setFromQuaternion(W,"YXZ"),m=null,p=!1,b=!1,_=null,Nt.visible=!1,St.visible=!1;for(let tt=0;tt<B.length;tt++)B[tt].visible=!1,wt[tt].userData.rayLine&&(wt[tt].userData.rayLine.visible=!1);v.position.set(0,0,0),v.rotation.set(0,0,0),v.updateMatrixWorld(!0),d&&d($t(Mt,Qt.WALK_S_MIN,Qt.WALK_S_MAX),$t(k,-1.88+.2,Qt.WALK_HALF_WIDTH-.2),0,G.y,$t(G.x,-.8,.8)),r&&r(),Pt()});function kt(Mt,k,tt){if(Y(tt),!p)return;const K=Math.min(Mt,.05),rt=i.xr.getSession();if(!rt)return;let ft=!1,mt=0,It=0,Gt=0,ne=0,Xt=0,ue=0,me=null,Pe=!1,Ke=!1,Ye=!1,yn=!1;for(const ke of rt.inputSources){if(!ke||!ke.gamepad)continue;const Rn=ke.gamepad,Be=Rn.buttons||[],[je,Qe]=Dt(Rn),mi=ke.handedness;if(mi==="left")ft=!0,mt=Math.abs(je)>.12?je:0,It=Math.abs(Qe)>.12?Qe:0,(Be[1]?.pressed||Be[3]?.pressed)&&(Pe=!0),Be[4]?.pressed&&(Ke=!0),Be[5]?.pressed&&(yn=!0);else if(mi==="right"){Xt=je,ue=Qe,Gt=je,ne=-Qe>.78&&Math.abs(je)<.32?-Qe:0,(Be[1]?.pressed||Be[3]?.pressed)&&(Pe=!0),Be[4]?.pressed&&(Ke=!0),Be[5]?.pressed&&(Ye=!0);for(let qn=0;qn<wt.length;qn++)wt[qn].userData.inputSource===ke&&(me=wt[qn])}else Math.abs(je)>.12&&(mt=je),Math.abs(Qe)>.12&&(It=Qe)}!ft&&(Math.abs(Xt)>.12||Math.abs(ue)>.12)&&(mt=Math.abs(Xt)>.12?Xt:0,It=Math.abs(ue)>.12?ue:0,Gt=0,ne=0);const ei=(L.KeyW||L.ArrowUp?1:0)-(L.KeyS||L.ArrowDown?1:0),Bn=(L.KeyD||L.ArrowRight?1:0)-(L.KeyA||L.ArrowLeft?1:0);if((ei!==0||Bn!==0)&&(It=-ei,mt=Bn,(L.ShiftLeft||L.ShiftRight)&&(Pe=!0)),Math.abs(mt)>.01||Math.abs(It)>.01){N.set(0,0,-1).applyQuaternion(W),N.y=0,N.lengthSq()<1e-5&&(N.set(0,0,-1).applyQuaternion(v.quaternion),N.y=0),N.normalize(),V.set(-N.z,0,N.x);const ke=Pe?2.6:1.65,Rn=(N.x*-It+V.x*mt)*ke*K,Be=(N.z*-It+V.z*mt)*ke*K;O.set(z.x+Rn,0,z.z+Be);const{s:je,u:Qe}=Vo(O,n.colliders,.34),mi=O.x-z.x,qn=O.z-z.z;v.position.x+=mi,v.position.z+=qn,v.position.y=Tn(je,Qe),v.updateMatrixWorld(!0),z.x+=mi,z.z+=qn,z.y=v.position.y+H.y;const ur=Math.hypot(mi,qn);C+=ur,C>=.72&&(C=0,a&&a(je,Qe,ke))}if(Math.abs(Gt)>.62){if(x){x=!1;const ke=(Gt>0?-1:1)*(Math.PI/6),Rn=v.position.x-z.x,Be=v.position.z-z.z,je=Math.cos(ke),Qe=Math.sin(ke);v.position.x=z.x+Rn*je+Be*Qe,v.position.z=z.z-Rn*Qe+Be*je,v.rotation.y+=ke,v.updateMatrixWorld(!0),Y(tt)}}else Math.abs(Gt)<.25&&(x=!0);_?b&&ot(_,k):ne>.75&&me?(b=!0,ot(me,k)):b&&(y&&dt(I),b=!1,Nt.visible=!1,St.visible=!1),Ke?T&&(T=!1,at(M+1),Y(tt)):T=!0,Ye?w&&(w=!1,u&&u()):w=!0,yn?E&&(E=!1,f&&f()):E=!0}const _t=document.getElementById("vr-btn"),Bt=document.getElementById("vr-help-modal"),ct=document.getElementById("vr-help-close"),xt=document.getElementById("vr-origin-hint");function pt(Mt){if(Bt&&(Bt.classList.toggle("open",!!Mt),Mt&&xt)){const k=window.location.protocol,tt=window.isSecureContext;xt.textContent=tt?`現在の接続 (${k}//${window.location.host}) はセキュアコンテキストです。Meta Quest ブラウザで開くと「VRで体験」が有効になります。`:`現在は非HTTPS (${k}//${window.location.host}) です。Meta Quest からWi-Fi接続する場合は npm run dev:vr でHTTPS起動してください。`}}function Pt(){if(_t){if(g){_t.classList.add("hidden");return}p?(_t.textContent="VR を終了",_t.classList.add("vr-active"),_t.classList.remove("vr-fallback")):S?(_t.textContent="VRで体験 (Meta Quest / WebXR)",_t.classList.remove("vr-active","vr-fallback")):(_t.textContent="Meta Quest VR 接続ガイド",_t.classList.remove("vr-active"),_t.classList.add("vr-fallback"))}}_t&&_t.addEventListener("click",()=>{s.onInteract&&s.onInteract(),S||p?Tt():pt(!0)}),ct&&ct.addEventListener("click",()=>pt(!1)),Bt&&Bt.addEventListener("click",Mt=>{Mt.target===Bt&&pt(!1)});async function At(){if(typeof navigator<"u"&&navigator.xr&&typeof navigator.xr.isSessionSupported=="function")try{S=await navigator.xr.isSessionSupported("immersive-vr")}catch{S=!1}else S=!1;return Pt(),S}return At(),{xrRig:v,grips:gt,update:kt,startVR:Tt,setFoveation:Ct,placeRigFromPreset:at,checkSupport:At,isPresenting:()=>p,isSupported:()=>S,getLiveHeadPose(){return{position:z,quaternion:W}},getActiveWorldPosition(Mt=new R){return Mt.copy(z)}}}const Au="alley_perf_settings_v2",Xo={ultra:{label:"Ultra (高品質)",shortLabel:"ULTRA",planarReflection:"full",bakedSkyDesktop:!1,bakedSkyVR:!0,shadows:!0,postProcess:!0,pixelRatioCap:1.5,vrScale:.9,vrFoveation:.5,streetProps:!0,foliage:!0},balanced:{label:"Balanced (標準 / Quest 3)",shortLabel:"BALANCED",planarReflection:"throttled",bakedSkyDesktop:!0,bakedSkyVR:!0,shadows:!0,postProcess:!0,pixelRatioCap:1,vrScale:.75,vrFoveation:1,streetProps:!0,foliage:!0},quest_fast:{label:"Quest Fast (軽量 / 72-90Hz)",shortLabel:"QUEST FAST",planarReflection:"off",bakedSkyDesktop:!0,bakedSkyVR:!0,shadows:!1,postProcess:!0,pixelRatioCap:1,vrScale:.7,vrFoveation:1,streetProps:!0,foliage:!0},max_fps:{label:"Max FPS (最軽量デバッグ)",shortLabel:"MAX FPS",planarReflection:"off",bakedSkyDesktop:!0,bakedSkyVR:!0,shadows:!1,postProcess:!1,pixelRatioCap:1,vrScale:.65,vrFoveation:1,streetProps:!1,foliage:!0}},Zr=["balanced","quest_fast","max_fps","ultra"];function ov(){const i={preset:"balanced",...Xo.balanced,showVrHud:!0};try{const t=window.localStorage.getItem(Au);if(!t)return i;const e=JSON.parse(t);return{...i,...e}}catch{return i}}function Kr(i){try{window.localStorage.setItem(Au,JSON.stringify(i))}catch{}}function rv(i={}){const t=i.onChange||(()=>{}),e=!!i.cleanMode,n=ov(),s=60,o=new Float32Array(s);o.fill(16.6);let r=0,a=0,c=performance.now(),d=0;const l={fps:60,avgMs:16.6,p95Ms:16.6,maxMs:16.6,drawCalls:0,triangles:0,geometries:0,textures:0,modeLabel:"Desktop HDR",inVR:!1},u=document.getElementById("fps-pill"),f=document.getElementById("fps-dot"),h=document.getElementById("fps-text"),g=document.getElementById("perf-drawer"),v=document.getElementById("perf-drawer-close"),m=document.getElementById("perf-sparkline"),p=m?m.getContext("2d"):null,S=document.getElementById("perf-stats-detail"),M=document.getElementById("perf-vr-scale-note"),x=Array.from(document.querySelectorAll("[data-perf-preset]")),T=document.getElementById("opt-planar-refl"),w=document.getElementById("opt-baked-sky"),E=document.getElementById("opt-shadows"),C=document.getElementById("opt-postprocess"),b=document.getElementById("opt-dpr"),_=document.getElementById("opt-vr-scale"),y=document.getElementById("opt-vr-fov"),I=document.getElementById("opt-props"),L=document.getElementById("opt-foliage"),H=document.getElementById("opt-vr-hud"),q=document.getElementById("opt-reset");e&&u&&u.classList.add("hidden");function z(vt){g&&g.classList.toggle("open",!!vt)}function W(){g&&g.classList.toggle("open")}u&&u.addEventListener("click",()=>W()),v&&v.addEventListener("click",()=>z(!1));function N(){for(const vt of x)vt.classList.toggle("active",vt.dataset.perfPreset===n.preset);T&&(T.value=n.planarReflection),w&&(w.checked=!!n.bakedSkyDesktop),E&&(E.checked=!!n.shadows),C&&(C.checked=!!n.postProcess),b&&(b.value=String(n.pixelRatioCap)),_&&(_.value=String(n.vrScale)),y&&(y.value=String(n.vrFoveation)),I&&(I.checked=!!n.streetProps),L&&(L.checked=!!n.foliage),H&&(H.checked=!!n.showVrHud),M&&(M.textContent=l.inVR?"※ 解像度スケール変更は次回 VR 開始時に反映されます":"※ VR 開始前に選択すると Meta Quest にそのまま適用されます")}function V(vt=[]){Kr(n),N(),t(n,vt),wt()}function X(vt){const lt=Xo[vt];lt&&(n.preset=vt,Object.assign(n,lt),V(["preset"]))}function Q(){const vt=Zr.indexOf(n.preset),lt=Zr[(vt+1)%Zr.length];return X(lt),lt}function J(vt,lt){n[vt]=lt,n.preset="custom",V([vt])}for(const vt of x)vt.addEventListener("click",()=>X(vt.dataset.perfPreset));T&&T.addEventListener("change",()=>J("planarReflection",T.value)),w&&w.addEventListener("change",()=>{n.bakedSkyDesktop=w.checked,n.bakedSkyVR=w.checked,n.preset="custom",V(["bakedSky"])}),E&&E.addEventListener("change",()=>J("shadows",E.checked)),C&&C.addEventListener("change",()=>J("postProcess",C.checked)),b&&b.addEventListener("change",()=>J("pixelRatioCap",parseFloat(b.value))),_&&_.addEventListener("change",()=>J("vrScale",parseFloat(_.value))),y&&y.addEventListener("change",()=>J("vrFoveation",parseFloat(y.value))),I&&I.addEventListener("change",()=>J("streetProps",I.checked)),L&&L.addEventListener("change",()=>J("foliage",L.checked)),H&&H.addEventListener("change",()=>{n.showVrHud=H.checked,Kr(n),Z()}),q&&q.addEventListener("click",()=>X("balanced"));const nt=document.createElement("canvas");nt.width=512,nt.height=300;const A=nt.getContext("2d"),F=new Ve(nt);F.colorSpace=te,F.minFilter=Fe,F.magFilter=Fe;const O=new Es({map:F,transparent:!0,opacity:.94,depthTest:!0,depthWrite:!1,toneMapped:!1}),G=new et(new Xn(.18,.106),O);G.name="VRPerfWristHUD",G.renderOrder=50,G.visible=!1,G.position.set(0,.068,.03),G.rotation.set(-.55,.18,0);function Y(vt,lt){vt?vt.add(G):lt&&(lt.add(G),G.position.set(-.36,1.15,-.75),G.rotation.set(0,.25,0)),Z(),wt()}function Z(){G.visible=!!(l.inVR&&n.showVrHud)}function $(){return n.showVrHud=!n.showVrHud,Kr(n),N(),Z(),n.showVrHud}function yt(vt,lt){return lt?vt>=66?"#5ce68a":vt>=48?"#f5c259":"#f2665c":vt>=50?"#5ce68a":vt>=28?"#f5c259":"#f2665c"}function wt(){if(!A)return;const vt=nt.width,lt=nt.height;A.clearRect(0,0,vt,lt),A.fillStyle="rgba(10, 14, 24, 0.88)",A.strokeStyle="rgba(255, 198, 128, 0.42)",A.lineWidth=3,A.beginPath(),A.roundRect(4,4,vt-8,lt-8,18),A.fill(),A.stroke();const Et=yt(l.fps,!0);A.fillStyle=Et,A.font="bold 58px ui-monospace, Consolas, monospace",A.fillText(`${Math.round(l.fps)}`,22,66),A.fillStyle="rgba(220, 230, 248, 0.78)",A.font="bold 20px ui-monospace, Consolas, monospace",A.fillText("FPS",112,46),A.font="18px ui-monospace, Consolas, monospace",A.fillText(`${l.avgMs.toFixed(1)}ms (P95 ${l.p95Ms.toFixed(1)})`,112,70);const bt=Xo[n.preset]?.shortLabel||"CUSTOM";A.fillStyle="rgba(255, 178, 92, 0.2)",A.fillRect(346,20,144,34),A.fillStyle="#ffd5a2",A.font="bold 18px ui-monospace, Consolas, monospace",A.textAlign="center",A.fillText(bt,418,43),A.textAlign="left";const Nt=22,St=88,D=vt-44,P=54;A.fillStyle="rgba(255, 255, 255, 0.05)",A.fillRect(Nt,St,D,P);const j=St+P-Math.min(1,72/90)*P;A.strokeStyle="rgba(92, 230, 138, 0.35)",A.lineWidth=1.5,A.beginPath(),A.moveTo(Nt,j),A.lineTo(Nt+D,j),A.stroke();const at=Math.max(1,a),dt=D/s;for(let Ct=0;Ct<at;Ct++){const kt=(r-at+Ct+s)%s,_t=Math.min(90,1e3/Math.max(o[kt],1)),Bt=_t/90*P;A.fillStyle=yt(_t,!0),A.fillRect(Nt+Ct*dt,St+P-Bt,Math.max(2,dt-1.5),Bt)}A.fillStyle="#e5ecf8",A.font="19px ui-monospace, Consolas, monospace",A.fillText(`Calls: ${l.drawCalls}   Tris: ${(l.triangles/1e3).toFixed(1)}k`,22,174);const ot=n.planarReflection==="off"?"OFF(IBL)":n.planarReflection.toUpperCase(),Dt=n.bakedSkyVR?"BAKED":"LIVE",Tt=n.shadows?"ON":"OFF";A.fillStyle="rgba(205, 218, 240, 0.88)",A.font="18px ui-monospace, Consolas, monospace",A.fillText(`Refl:${ot}  Sky:${Dt}  Shd:${Tt}`,22,204),A.fillText(`VR Scale:${n.vrScale.toFixed(2)}x  Fov:${n.vrFoveation.toFixed(2)}`,22,232),A.fillStyle="rgba(255, 208, 148, 0.85)",A.font="bold 17px -apple-system, sans-serif",A.fillText("[B] 品質プリセット切替   [Y] HUD表示   [A/X] 視点",22,274),F.needsUpdate=!0}function gt(){if(!p||!g||!g.classList.contains("open"))return;const vt=m.width,lt=m.height;p.clearRect(0,0,vt,lt),p.fillStyle="rgba(255,255,255,0.04)",p.fillRect(0,0,vt,lt);const Et=Math.max(1,a),bt=vt/s;for(let Nt=0;Nt<Et;Nt++){const St=(r-Et+Nt+s)%s,D=Math.min(90,1e3/Math.max(o[St],1)),P=D/90*lt;p.fillStyle=yt(D,l.inVR),p.fillRect(Nt*bt,lt-P,Math.max(1.5,bt-1),P)}}function B(vt,lt,Et){const bt=performance.now(),Nt=Math.max(1,Math.min(250,bt-c));c=bt,o[r]=Nt,r=(r+1)%s,a<s&&(a+=1),d+=Nt;const St=l.inVR;if(l.inVR=!!lt,l.modeLabel=Et||(lt?"WebXR Stereo":"Desktop HDR"),St!==l.inVR&&(Z(),N()),d>=250){d=0;let D=0,P=0;const j=[];for(let dt=0;dt<a;dt++){const ot=o[dt];D+=ot,ot>P&&(P=ot),j.push(ot)}j.sort((dt,ot)=>dt-ot);const at=Math.min(j.length-1,Math.floor(j.length*.95));if(l.avgMs=D/Math.max(1,a),l.p95Ms=j[at]||l.avgMs,l.maxMs=P,l.fps=1e3/Math.max(l.avgMs,.5),vt&&vt.info&&(l.drawCalls=vt.info.render.calls,l.triangles=vt.info.render.triangles,l.geometries=vt.info.memory.geometries,l.textures=vt.info.memory.textures),!e&&h){const dt=yt(l.fps,l.inVR);f&&(f.style.background=dt);const ot=Xo[n.preset]?.shortLabel||"CUSTOM";h.textContent=`${Math.round(l.fps)} FPS · ${l.avgMs.toFixed(1)}ms · ${l.drawCalls} calls · ${ot}`}S&&g&&g.classList.contains("open")&&(S.textContent=`${l.modeLabel} | Avg ${l.avgMs.toFixed(1)}ms · P95 ${l.p95Ms.toFixed(1)}ms · Max ${l.maxMs.toFixed(1)}ms | Calls ${l.drawCalls} · Tris ${(l.triangles/1e3).toFixed(1)}k · Geo ${l.geometries} · Tex ${l.textures}`,gt()),G.visible&&wt()}}return window.addEventListener("keydown",vt=>{l.inVR||vt.code==="KeyP"&&W()}),N(),{settings:n,metrics:l,vrHudMesh:G,attachVrHud:Y,recordFrame:B,applyPreset:X,cyclePreset:Q,toggleDrawer:W,setDrawerOpen:z,toggleVrHud:$,syncVrHudVisibility:Z,setCleanMode(vt){u&&u.classList.toggle("hidden",!!vt),vt&&z(!1)}}}function Fo(i,t={}){const e=new Set(t.skipNames||[]);i.updateMatrixWorld(!0);const n=i.matrixWorld.clone().invert(),s=new Vt,o=new Map,r=[];i.traverse(l=>{if(!l.isMesh||l.isInstancedMesh||l.isSkinnedMesh||!l.visible||e.has(l.name)||Array.isArray(l.material)||!l.material||l.onBeforeRender&&l.onBeforeRender!==Ae.prototype.onBeforeRender)return;const u=l.geometry;if(!u||!u.attributes||!u.attributes.position)return;const f=Object.keys(u.attributes).sort();u.attributes.normal&&r.push({obj:l,attrKey:f.join(",")})});for(const{obj:l,attrKey:u}of r){const f=`${l.material.id}|${l.castShadow?1:0}|${l.receiveShadow?1:0}|${u}`;let h=o.get(f);h||(h={material:l.material,castShadow:l.castShadow,receiveShadow:l.receiveShadow,attrNames:u.split(","),items:[]},o.set(f,h)),h.items.push(l)}let a=0,c=0;const d=new le;d.name=`${i.name||"Static"}_Batched`;for(const l of o.values()){if(l.items.length<2)continue;const u=[];for(const g of l.items){let v=g.geometry;v=v.index?v.toNonIndexed():v.clone(),v.clearGroups();for(const m of Object.keys(v.attributes))l.attrNames.includes(m)||v.deleteAttribute(m);if(s.multiplyMatrices(n,g.matrixWorld),v.applyMatrix4(s),s.determinant()<0){const p=v.attributes.position.count;for(const S of l.attrNames){const M=v.attributes[S],x=M.itemSize,T=M.array;for(let w=0;w<p;w+=3)for(let E=0;E<x;E++){const C=(w+1)*x+E,b=(w+2)*x+E,_=T[C];T[C]=T[b],T[b]=_}M.needsUpdate=!0}}u.push(v)}if(u.length<2)continue;const f=Qn(u,!1);for(const g of u)g.dispose();if(!f)continue;const h=new et(f,l.material);h.castShadow=l.castShadow,h.receiveShadow=l.receiveShadow,h.frustumCulled=!1,d.add(h),c+=1;for(const g of l.items)g.parent&&g.parent.remove(g),a+=1}return c>0&&i.add(d),{mergedMeshCount:a,createdBatches:c}}const av=document.getElementById("app"),Nl=document.getElementById("loading"),Ul=document.getElementById("loading-bar"),ir=document.getElementById("loading-status"),In=document.getElementById("hud"),yi=document.getElementById("click-hint"),vn=document.getElementById("bodycam-overlay"),Fl=document.getElementById("bc-timecode"),Bl=document.getElementById("bc-exposure");function Ni(i,t){Ul&&(Ul.style.width=`${i}%`),ir&&(ir.textContent=t)}function Ui(){return new Promise(i=>requestAnimationFrame(()=>i()))}async function cv(){const i=new URLSearchParams(window.location.search),t=i.get("clean")==="1",e=i.get("cam"),n=i.get("bodycam")==="1";Ni(12,"WebGL2 HDR レンダラーを初期化中..."),await Ui();const s=new xg({antialias:!0,powerPreference:"high-performance",stencil:!1,depth:!0});s.setPixelRatio(Math.min(window.devicePixelRatio||1,2)),s.setSize(window.innerWidth,window.innerHeight),s.shadowMap.enabled=!0,s.shadowMap.type=Va,s.toneMapping=An,s.outputColorSpace=te,s.info.autoReset=!1,av.appendChild(s.domElement);const o=new jo;o.fog=new ic(un.FOG_COLOR_HEX,un.FOG_DENSITY);const r=new pn(55,window.innerWidth/window.innerHeight,.08,360);Ni(28,"高解像度PBRテクスチャ・ラフネスマップを生成中..."),await Ui();const a=Bg(s);a.createAddressPlateTexture=Og,a.createNameplateTexture=kg,Ni(48,"HDR夕暮れ空・入道雲シェーダーとGI環境を構築中..."),await Ui();const c=_g(),d=Gg();o.add(d.mesh);const l=Xg(o,s,d,c),u=qg(s,{planeY:un.REFLECTION_PLANE_Y,scale:.35,vrResolution:256,vrFrameInterval:4});Ni(64,"濡れたアスファルト路面・側溝・日本家屋を構築中..."),await Ui();const f=f1(a,u,l.giUniforms,ds);o.add(f.group);const h=C1(a,c,l.giUniforms,ds);o.add(h),Ni(80,"電柱・電線・庭木・生活プロップ・遠景車両を配置中..."),await Ui();const g=H1(a,c,l.giUniforms,ds);o.add(g.group);const v=V1(a,c,l.giUniforms,ds);o.add(v.group);const m=$1(a,c,l.giUniforms,ds);o.add(m.group);const p=ev(a,c,l.giUniforms,ds);o.add(p.group),Ni(90,"バウンスライト・HDRグローバルイルミネーションをベイク中..."),await Ui(),l.populateAnchorLights(),Fo(h),Fo(g.group),Fo(m.group);for(const O of p.group.children)O.isGroup&&Fo(O);o.traverse(O=>{O.isInstancedMesh&&(O.frustumCulled=!1)});const S=iv();let M=!1;function x(){S.init(),M||(M=!0,yi&&yi.classList.add("hidden"))}function T(O,G){const Y=Math.abs(G)>.72||O>13&&O<22&&G>.15||O>26&&O<38&&G>.05;S.playFootstep(Y)}const w=nv(r,s.domElement,c,{onInteract:x,onStep:T});let E=t,C=n,b=!0,_=null;function y(O){const G=s.xr.isPresenting,Y=G||!O.postProcess;O.planarReflection==="off"?(u.setConfig({enabled:!1}),f.setPlanarReflectionEnabled(!1)):O.planarReflection==="full"?(u.setConfig({enabled:!0,vrResolution:320,vrFrameInterval:1,desktopFrameInterval:1}),f.setPlanarReflectionEnabled(!0)):(u.setConfig({enabled:!0,vrResolution:256,vrFrameInterval:4,desktopFrameInterval:2}),f.setPlanarReflectionEnabled(!0));const Z=G?O.bakedSkyVR:O.bakedSkyDesktop;if(d.setVRMode(Z,s,Y),Y?(s.toneMapping=kl,s.toneMappingExposure=1.28):(s.toneMapping=An,s.toneMappingExposure=1),b!==!!O.shadows&&(b=!!O.shadows,s.shadowMap.enabled=b,o.traverse($=>{if($.isMesh&&$.material){const yt=Array.isArray($.material)?$.material:[$.material];for(let wt=0;wt<yt.length;wt++)yt[wt]&&(yt[wt].needsUpdate=!0)}}),b&&(s.shadowMap.autoUpdate=!1,s.shadowMap.needsUpdate=!0)),G)L.setFoveation(O.vrFoveation??1);else{const $=Math.min(window.devicePixelRatio||1,O.pixelRatioCap||1.5);Math.abs(s.getPixelRatio()-$)>.01&&(s.setPixelRatio($),s.setSize(window.innerWidth,window.innerHeight),u.setSize(window.innerWidth,window.innerHeight),I&&I.setSize(window.innerWidth,window.innerHeight))}m.group.visible=O.streetProps!==!1,v.group.visible=O.foliage!==!1}let I=null;_=rv({cleanMode:t,onChange(O){y(O)}});const L=sv(s,o,r,c,{cleanMode:t,onInteract:x,onStep:T,getDesktopPose:()=>w.getState(),setDesktopPose:(O,G,Y,Z,$)=>w.setCustomPose(O,G,Y,Z,$),getVRConfig:()=>({vrScale:_.settings.vrScale,vrFoveation:_.settings.vrFoveation}),onLeftGripConnected(O){_.attachVrHud(O,L.xrRig)},onCycleQualityPreset(){_.cyclePreset()},onToggleVRHud(){_.toggleVrHud()},onEnterVR(){u.setVRMode(!0),y(_.settings),_.syncVrHudVisibility(),E=In?In.classList.contains("hidden"):!0,C=vn?vn.classList.contains("active"):!1,In&&In.classList.add("hidden"),yi&&yi.classList.add("hidden"),vn&&vn.classList.remove("active")},onExitVR(){u.setVRMode(!1,window.innerWidth,window.innerHeight),y(_.settings),_.syncVrHudVisibility(),In&&!E&&In.classList.remove("hidden"),vn&&C&&vn.classList.add("active")}});if(_.attachVrHud(L.grips[0],L.xrRig),e!==null){const O=parseInt(e,10);Number.isNaN(O)||(w.setPoseFromPreset(O),w.setStaticMode(!0))}t&&(In&&In.classList.add("hidden"),yi&&yi.classList.add("hidden")),n&&vn&&vn.classList.add("active"),I=Qg(s,o,r),d.mesh.position.set(r.position.x,0,r.position.z),u.update(o,r,[f.roadMesh]),await l.captureSceneGIProbe(),y(_.settings),s.shadowMap.autoUpdate=!1,_.settings.shadows&&(s.shadowMap.needsUpdate=!0),Ni(100,"準備完了"),await Ui(),Nl&&Nl.classList.add("hidden"),window.addEventListener("keydown",O=>{L.isPresenting()||(O.code==="KeyH"&&In?In.classList.toggle("hidden"):O.code==="KeyB"&&vn?vn.classList.toggle("active"):O.code==="KeyM"&&S.toggleMute())});function H(){if(s.xr.isPresenting)return;const O=window.innerWidth,G=window.innerHeight;r.aspect=O/G,r.updateProjectionMatrix(),s.setSize(O,G),u.setSize(O,G),I.setSize(O,G)}window.addEventListener("resize",H);const q=new Uf,z=new R;let W=0,N=0,V=60,X=0,Q=0;const J=17*3600+2880+12;function nt(O){const G=Math.floor(J+O),Y=String(Math.floor(G/3600)%24).padStart(2,"0"),Z=String(Math.floor(G%3600/60)).padStart(2,"0"),$=String(G%60).padStart(2,"0");return`${Y}:${Z}:${$}`}function A(O){return Math.max(400,Math.min(6400,Math.round(O/100)*100))}window.__alleyDebug={ready:!0,presets:zi,setPreset(O,G=!0){return w.setStaticMode(G),w.setPoseFromPreset(O)},setCustomPose(O,G,Y,Z,$,yt=!0){w.setStaticMode(yt),w.setCustomPose(O,G,Y,Z,$)},setCleanUI(O){In&&In.classList.toggle("hidden",!!O),yi&&yi.classList.toggle("hidden",!!O);const G=document.getElementById("vr-btn");G&&G.classList.toggle("hidden",!!O),_.setCleanMode(!!O)},setBodycamOverlay(O){vn&&vn.classList.toggle("active",!!O)},setExposureBias(O){I.setExposureBias(O)},perf:_,recheckVR:()=>L.checkSupport(),enterVR:()=>L.startVR(),setBakedVRSkyPreview(O){_.settings.bakedSkyDesktop=!!O,y(_.settings)},vrRig:L.xrRig,getStats(){const O=w.getState();return{fps:Math.round(_.metrics.fps||V),avgMs:Number(_.metrics.avgMs.toFixed(1)),p95Ms:Number(_.metrics.p95Ms.toFixed(1)),preset:_.settings.preset,frameCount:N,exposure:Number(I.getExposure().toFixed(3)),vrEnabled:s.xr.enabled,vrSupported:L.isSupported(),vrPresenting:L.isPresenting(),cameraPos:[Number(r.position.x.toFixed(2)),Number(r.position.y.toFixed(2)),Number(r.position.z.toFixed(2))],yaw:Number(O.yaw.toFixed(3)),pitch:Number(O.pitch.toFixed(3)),drawCalls:_.metrics.drawCalls||s.info.render.calls,triangles:_.metrics.triangles||s.info.render.triangles,lightAnchors:c.lightAnchors.length,wireAnchors:c.wireAnchors.length,colliders:c.colliders.length}}};function F(O,G){s.info.reset();const Y=Math.min(q.getDelta(),.05);W+=Y,N+=1,X+=Y,Q+=1,X>=.5&&(V=Q/X,X=0,Q=0);const Z=s.xr.isPresenting;Z?L.update(Y,W,G):w.update(Y,W),d.update(W),l.update(W),f.update(W),v.group.visible&&v.update(W),p.update(W),S.update(Y);const $=Z?L.getLiveHeadPose():null;if($?z.copy($.position):z.copy(r.position),d.mesh.position.set(z.x,0,z.z),u.update(o,r,[f.roadMesh,m.group],$),Z||!_.settings.postProcess)s.render(o,r);else if(I.render(Y,W),N%8===0&&vn&&vn.classList.contains("active")&&(Fl&&(Fl.textContent=nt(W)),Bl)){const gt=I.getExposure(),B=Math.log2(Math.max(gt,.01)),vt=Math.round(A(800/Math.max(gt,.25)));Bl.textContent=`EV ${B>=0?"+":""}${B.toFixed(1)} / ISO ${vt}`}const wt=Z?"WebXR Stereo":_.settings.postProcess?"Desktop HDR":"Desktop Direct";_.recordFrame(s,Z,wt)}s.setAnimationLoop(F)}cv().catch(i=>{console.error("Failed to initialize Rainy Twilight Alley:",i),ir&&(ir.textContent=`初期化エラー: ${i.message||i}`)});
