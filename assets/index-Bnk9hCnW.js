(function(){const t=document.createElement("link").relList;if(t&&t.supports&&t.supports("modulepreload"))return;for(const o of document.querySelectorAll('link[rel="modulepreload"]'))n(o);new MutationObserver(o=>{for(const s of o)if(s.type==="childList")for(const r of s.addedNodes)r.tagName==="LINK"&&r.rel==="modulepreload"&&n(r)}).observe(document,{childList:!0,subtree:!0});function e(o){const s={};return o.integrity&&(s.integrity=o.integrity),o.referrerPolicy&&(s.referrerPolicy=o.referrerPolicy),o.crossOrigin==="use-credentials"?s.credentials="include":o.crossOrigin==="anonymous"?s.credentials="omit":s.credentials="same-origin",s}function n(o){if(o.ep)return;o.ep=!0;const s=e(o);fetch(o.href,s)}})();/**
 * @license
 * Copyright 2010-2025 Three.js Authors
 * SPDX-License-Identifier: MIT
 */const Wa="174",Ru=0,uc=1,Cu=2,Ul=1,Va=2,ai=3,hi=0,cn=1,sn=2,bi=0,go=1,qs=2,dc=3,fc=4,Pu=5,Bi=100,Lu=101,Du=102,Iu=103,Nu=104,Uu=200,Fu=201,Bu=202,Ou=203,Jr=204,jr=205,ku=206,zu=207,Hu=208,Gu=209,Wu=210,Vu=211,Xu=212,qu=213,Yu=214,Qr=0,ta=1,ea=2,Mo=3,na=4,ia=5,oa=6,sa=7,Fl=0,$u=1,Zu=2,An=0,Ku=1,Ju=2,ju=3,Qu=4,td=5,Bl=6,ed=7,Ol=300,So=301,yo=302,ra=303,aa=304,or=306,We=1e3,Zt=1001,ca=1002,mn=1003,nd=1004,is=1005,Fe=1006,fr=1007,li=1008,Jn=1009,kl=1010,zl=1011,ts=1012,Xa=1013,Hi=1014,Zn=1015,Sn=1016,qa=1017,Ya=1018,wo=1020,Hl=35902,Gl=1021,Wl=1022,Mn=1023,Vl=1024,Xl=1025,vo=1026,bo=1027,$a=1028,Za=1029,ql=1030,Ka=1031,Ja=1033,Bs=33776,Os=33777,ks=33778,zs=33779,la=35840,ua=35841,da=35842,fa=35843,ha=36196,pa=37492,ma=37496,ga=37808,va=37809,xa=37810,_a=37811,Ma=37812,Sa=37813,ya=37814,wa=37815,ba=37816,Ea=37817,Ta=37818,Aa=37819,Ra=37820,Ca=37821,Hs=36492,Pa=36494,La=36495,Yl=36283,Da=36284,Ia=36285,Na=36286,id=3200,ja=3201,$l=0,od=1,Me="",te="srgb",Un="srgb-linear",Ys="linear",Te="srgb",qi=7680,hc=519,sd=512,rd=513,ad=514,Zl=515,cd=516,ld=517,ud=518,dd=519,Ua=35044,pc="300 es",Kn=2e3,$s=2001;class Ro{addEventListener(t,e){this._listeners===void 0&&(this._listeners={});const n=this._listeners;n[t]===void 0&&(n[t]=[]),n[t].indexOf(e)===-1&&n[t].push(e)}hasEventListener(t,e){const n=this._listeners;return n===void 0?!1:n[t]!==void 0&&n[t].indexOf(e)!==-1}removeEventListener(t,e){const n=this._listeners;if(n===void 0)return;const o=n[t];if(o!==void 0){const s=o.indexOf(e);s!==-1&&o.splice(s,1)}}dispatchEvent(t){const e=this._listeners;if(e===void 0)return;const n=e[t.type];if(n!==void 0){t.target=this;const o=n.slice(0);for(let s=0,r=o.length;s<r;s++)o[s].call(this,t);t.target=null}}}const tn=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"];let mc=1234567;const $o=Math.PI/180,Eo=180/Math.PI;function ui(){const i=Math.random()*4294967295|0,t=Math.random()*4294967295|0,e=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(tn[i&255]+tn[i>>8&255]+tn[i>>16&255]+tn[i>>24&255]+"-"+tn[t&255]+tn[t>>8&255]+"-"+tn[t>>16&15|64]+tn[t>>24&255]+"-"+tn[e&63|128]+tn[e>>8&255]+"-"+tn[e>>16&255]+tn[e>>24&255]+tn[n&255]+tn[n>>8&255]+tn[n>>16&255]+tn[n>>24&255]).toLowerCase()}function fe(i,t,e){return Math.max(t,Math.min(e,i))}function Qa(i,t){return(i%t+t)%t}function fd(i,t,e,n,o){return n+(i-t)*(o-n)/(e-t)}function hd(i,t,e){return i!==t?(e-i)/(t-i):0}function Zo(i,t,e){return(1-e)*i+e*t}function pd(i,t,e,n){return Zo(i,t,1-Math.exp(-e*n))}function md(i,t=1){return t-Math.abs(Qa(i,t*2)-t)}function gd(i,t,e){return i<=t?0:i>=e?1:(i=(i-t)/(e-t),i*i*(3-2*i))}function vd(i,t,e){return i<=t?0:i>=e?1:(i=(i-t)/(e-t),i*i*i*(i*(i*6-15)+10))}function xd(i,t){return i+Math.floor(Math.random()*(t-i+1))}function _d(i,t){return i+Math.random()*(t-i)}function Md(i){return i*(.5-Math.random())}function Sd(i){i!==void 0&&(mc=i);let t=mc+=1831565813;return t=Math.imul(t^t>>>15,t|1),t^=t+Math.imul(t^t>>>7,t|61),((t^t>>>14)>>>0)/4294967296}function yd(i){return i*$o}function wd(i){return i*Eo}function bd(i){return(i&i-1)===0&&i!==0}function Ed(i){return Math.pow(2,Math.ceil(Math.log(i)/Math.LN2))}function Td(i){return Math.pow(2,Math.floor(Math.log(i)/Math.LN2))}function Ad(i,t,e,n,o){const s=Math.cos,r=Math.sin,a=s(e/2),c=r(e/2),d=s((t+n)/2),l=r((t+n)/2),u=s((t-n)/2),f=r((t-n)/2),h=s((n-t)/2),g=r((n-t)/2);switch(o){case"XYX":i.set(a*l,c*u,c*f,a*d);break;case"YZY":i.set(c*f,a*l,c*u,a*d);break;case"ZXZ":i.set(c*u,c*f,a*l,a*d);break;case"XZX":i.set(a*l,c*g,c*h,a*d);break;case"YXY":i.set(c*h,a*l,c*g,a*d);break;case"ZYZ":i.set(c*g,c*h,a*l,a*d);break;default:console.warn("THREE.MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+o)}}function Gn(i,t){switch(t.constructor){case Float32Array:return i;case Uint32Array:return i/4294967295;case Uint16Array:return i/65535;case Uint8Array:return i/255;case Int32Array:return Math.max(i/2147483647,-1);case Int16Array:return Math.max(i/32767,-1);case Int8Array:return Math.max(i/127,-1);default:throw new Error("Invalid component type.")}}function Ee(i,t){switch(t.constructor){case Float32Array:return i;case Uint32Array:return Math.round(i*4294967295);case Uint16Array:return Math.round(i*65535);case Uint8Array:return Math.round(i*255);case Int32Array:return Math.round(i*2147483647);case Int16Array:return Math.round(i*32767);case Int8Array:return Math.round(i*127);default:throw new Error("Invalid component type.")}}const di={DEG2RAD:$o,RAD2DEG:Eo,generateUUID:ui,clamp:fe,euclideanModulo:Qa,mapLinear:fd,inverseLerp:hd,lerp:Zo,damp:pd,pingpong:md,smoothstep:gd,smootherstep:vd,randInt:xd,randFloat:_d,randFloatSpread:Md,seededRandom:Sd,degToRad:yd,radToDeg:wd,isPowerOfTwo:bd,ceilPowerOfTwo:Ed,floorPowerOfTwo:Td,setQuaternionFromProperEuler:Ad,normalize:Ee,denormalize:Gn};class Lt{constructor(t=0,e=0){Lt.prototype.isVector2=!0,this.x=t,this.y=e}get width(){return this.x}set width(t){this.x=t}get height(){return this.y}set height(t){this.y=t}set(t,e){return this.x=t,this.y=e,this}setScalar(t){return this.x=t,this.y=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y)}copy(t){return this.x=t.x,this.y=t.y,this}add(t){return this.x+=t.x,this.y+=t.y,this}addScalar(t){return this.x+=t,this.y+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this}subScalar(t){return this.x-=t,this.y-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this}multiply(t){return this.x*=t.x,this.y*=t.y,this}multiplyScalar(t){return this.x*=t,this.y*=t,this}divide(t){return this.x/=t.x,this.y/=t.y,this}divideScalar(t){return this.multiplyScalar(1/t)}applyMatrix3(t){const e=this.x,n=this.y,o=t.elements;return this.x=o[0]*e+o[3]*n+o[6],this.y=o[1]*e+o[4]*n+o[7],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this}clamp(t,e){return this.x=fe(this.x,t.x,e.x),this.y=fe(this.y,t.y,e.y),this}clampScalar(t,e){return this.x=fe(this.x,t,e),this.y=fe(this.y,t,e),this}clampLength(t,e){const n=this.length();return this.divideScalar(n||1).multiplyScalar(fe(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(t){return this.x*t.x+this.y*t.y}cross(t){return this.x*t.y-this.y*t.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(t){const e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;const n=this.dot(t)/e;return Math.acos(fe(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){const e=this.x-t.x,n=this.y-t.y;return e*e+n*n}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this}equals(t){return t.x===this.x&&t.y===this.y}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this}rotateAround(t,e){const n=Math.cos(e),o=Math.sin(e),s=this.x-t.x,r=this.y-t.y;return this.x=s*n-r*o+t.x,this.y=s*o+r*n+t.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}}class de{constructor(t,e,n,o,s,r,a,c,d){de.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],t!==void 0&&this.set(t,e,n,o,s,r,a,c,d)}set(t,e,n,o,s,r,a,c,d){const l=this.elements;return l[0]=t,l[1]=o,l[2]=a,l[3]=e,l[4]=s,l[5]=c,l[6]=n,l[7]=r,l[8]=d,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(t){const e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],this}extractBasis(t,e,n){return t.setFromMatrix3Column(this,0),e.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(t){const e=t.elements;return this.set(e[0],e[4],e[8],e[1],e[5],e[9],e[2],e[6],e[10]),this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){const n=t.elements,o=e.elements,s=this.elements,r=n[0],a=n[3],c=n[6],d=n[1],l=n[4],u=n[7],f=n[2],h=n[5],g=n[8],v=o[0],m=o[3],p=o[6],S=o[1],M=o[4],x=o[7],T=o[2],y=o[5],E=o[8];return s[0]=r*v+a*S+c*T,s[3]=r*m+a*M+c*y,s[6]=r*p+a*x+c*E,s[1]=d*v+l*S+u*T,s[4]=d*m+l*M+u*y,s[7]=d*p+l*x+u*E,s[2]=f*v+h*S+g*T,s[5]=f*m+h*M+g*y,s[8]=f*p+h*x+g*E,this}multiplyScalar(t){const e=this.elements;return e[0]*=t,e[3]*=t,e[6]*=t,e[1]*=t,e[4]*=t,e[7]*=t,e[2]*=t,e[5]*=t,e[8]*=t,this}determinant(){const t=this.elements,e=t[0],n=t[1],o=t[2],s=t[3],r=t[4],a=t[5],c=t[6],d=t[7],l=t[8];return e*r*l-e*a*d-n*s*l+n*a*c+o*s*d-o*r*c}invert(){const t=this.elements,e=t[0],n=t[1],o=t[2],s=t[3],r=t[4],a=t[5],c=t[6],d=t[7],l=t[8],u=l*r-a*d,f=a*c-l*s,h=d*s-r*c,g=e*u+n*f+o*h;if(g===0)return this.set(0,0,0,0,0,0,0,0,0);const v=1/g;return t[0]=u*v,t[1]=(o*d-l*n)*v,t[2]=(a*n-o*r)*v,t[3]=f*v,t[4]=(l*e-o*c)*v,t[5]=(o*s-a*e)*v,t[6]=h*v,t[7]=(n*c-d*e)*v,t[8]=(r*e-n*s)*v,this}transpose(){let t;const e=this.elements;return t=e[1],e[1]=e[3],e[3]=t,t=e[2],e[2]=e[6],e[6]=t,t=e[5],e[5]=e[7],e[7]=t,this}getNormalMatrix(t){return this.setFromMatrix4(t).invert().transpose()}transposeIntoArray(t){const e=this.elements;return t[0]=e[0],t[1]=e[3],t[2]=e[6],t[3]=e[1],t[4]=e[4],t[5]=e[7],t[6]=e[2],t[7]=e[5],t[8]=e[8],this}setUvTransform(t,e,n,o,s,r,a){const c=Math.cos(s),d=Math.sin(s);return this.set(n*c,n*d,-n*(c*r+d*a)+r+t,-o*d,o*c,-o*(-d*r+c*a)+a+e,0,0,1),this}scale(t,e){return this.premultiply(hr.makeScale(t,e)),this}rotate(t){return this.premultiply(hr.makeRotation(-t)),this}translate(t,e){return this.premultiply(hr.makeTranslation(t,e)),this}makeTranslation(t,e){return t.isVector2?this.set(1,0,t.x,0,1,t.y,0,0,1):this.set(1,0,t,0,1,e,0,0,1),this}makeRotation(t){const e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,n,e,0,0,0,1),this}makeScale(t,e){return this.set(t,0,0,0,e,0,0,0,1),this}equals(t){const e=this.elements,n=t.elements;for(let o=0;o<9;o++)if(e[o]!==n[o])return!1;return!0}fromArray(t,e=0){for(let n=0;n<9;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){const n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t}clone(){return new this.constructor().fromArray(this.elements)}}const hr=new de;function Kl(i){for(let t=i.length-1;t>=0;--t)if(i[t]>=65535)return!0;return!1}function Zs(i){return document.createElementNS("http://www.w3.org/1999/xhtml",i)}function Rd(){const i=Zs("canvas");return i.style.display="block",i}const gc={};function Ui(i){i in gc||(gc[i]=!0,console.warn(i))}function Cd(i,t,e){return new Promise(function(n,o){function s(){switch(i.clientWaitSync(t,i.SYNC_FLUSH_COMMANDS_BIT,0)){case i.WAIT_FAILED:o();break;case i.TIMEOUT_EXPIRED:setTimeout(s,e);break;default:n()}}setTimeout(s,e)})}function Pd(i){const t=i.elements;t[2]=.5*t[2]+.5*t[3],t[6]=.5*t[6]+.5*t[7],t[10]=.5*t[10]+.5*t[11],t[14]=.5*t[14]+.5*t[15]}function Ld(i){const t=i.elements;t[11]===-1?(t[10]=-t[10]-1,t[14]=-t[14]):(t[10]=-t[10],t[14]=-t[14]+1)}const vc=new de().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),xc=new de().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function Dd(){const i={enabled:!0,workingColorSpace:Un,spaces:{},convert:function(o,s,r){return this.enabled===!1||s===r||!s||!r||(this.spaces[s].transfer===Te&&(o.r=fi(o.r),o.g=fi(o.g),o.b=fi(o.b)),this.spaces[s].primaries!==this.spaces[r].primaries&&(o.applyMatrix3(this.spaces[s].toXYZ),o.applyMatrix3(this.spaces[r].fromXYZ)),this.spaces[r].transfer===Te&&(o.r=xo(o.r),o.g=xo(o.g),o.b=xo(o.b))),o},fromWorkingColorSpace:function(o,s){return this.convert(o,this.workingColorSpace,s)},toWorkingColorSpace:function(o,s){return this.convert(o,s,this.workingColorSpace)},getPrimaries:function(o){return this.spaces[o].primaries},getTransfer:function(o){return o===Me?Ys:this.spaces[o].transfer},getLuminanceCoefficients:function(o,s=this.workingColorSpace){return o.fromArray(this.spaces[s].luminanceCoefficients)},define:function(o){Object.assign(this.spaces,o)},_getMatrix:function(o,s,r){return o.copy(this.spaces[s].toXYZ).multiply(this.spaces[r].fromXYZ)},_getDrawingBufferColorSpace:function(o){return this.spaces[o].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(o=this.workingColorSpace){return this.spaces[o].workingColorSpaceConfig.unpackColorSpace}},t=[.64,.33,.3,.6,.15,.06],e=[.2126,.7152,.0722],n=[.3127,.329];return i.define({[Un]:{primaries:t,whitePoint:n,transfer:Ys,toXYZ:vc,fromXYZ:xc,luminanceCoefficients:e,workingColorSpaceConfig:{unpackColorSpace:te},outputColorSpaceConfig:{drawingBufferColorSpace:te}},[te]:{primaries:t,whitePoint:n,transfer:Te,toXYZ:vc,fromXYZ:xc,luminanceCoefficients:e,outputColorSpaceConfig:{drawingBufferColorSpace:te}}}),i}const _e=Dd();function fi(i){return i<.04045?i*.0773993808:Math.pow(i*.9478672986+.0521327014,2.4)}function xo(i){return i<.0031308?i*12.92:1.055*Math.pow(i,.41666)-.055}let Yi;class Id{static getDataURL(t){if(/^data:/i.test(t.src)||typeof HTMLCanvasElement>"u")return t.src;let e;if(t instanceof HTMLCanvasElement)e=t;else{Yi===void 0&&(Yi=Zs("canvas")),Yi.width=t.width,Yi.height=t.height;const n=Yi.getContext("2d");t instanceof ImageData?n.putImageData(t,0,0):n.drawImage(t,0,0,t.width,t.height),e=Yi}return e.toDataURL("image/png")}static sRGBToLinear(t){if(typeof HTMLImageElement<"u"&&t instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&t instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&t instanceof ImageBitmap){const e=Zs("canvas");e.width=t.width,e.height=t.height;const n=e.getContext("2d");n.drawImage(t,0,0,t.width,t.height);const o=n.getImageData(0,0,t.width,t.height),s=o.data;for(let r=0;r<s.length;r++)s[r]=fi(s[r]/255)*255;return n.putImageData(o,0,0),e}else if(t.data){const e=t.data.slice(0);for(let n=0;n<e.length;n++)e instanceof Uint8Array||e instanceof Uint8ClampedArray?e[n]=Math.floor(fi(e[n]/255)*255):e[n]=fi(e[n]);return{data:e,width:t.width,height:t.height}}else return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),t}}let Nd=0;class tc{constructor(t=null){this.isSource=!0,Object.defineProperty(this,"id",{value:Nd++}),this.uuid=ui(),this.data=t,this.dataReady=!0,this.version=0}set needsUpdate(t){t===!0&&this.version++}toJSON(t){const e=t===void 0||typeof t=="string";if(!e&&t.images[this.uuid]!==void 0)return t.images[this.uuid];const n={uuid:this.uuid,url:""},o=this.data;if(o!==null){let s;if(Array.isArray(o)){s=[];for(let r=0,a=o.length;r<a;r++)o[r].isDataTexture?s.push(pr(o[r].image)):s.push(pr(o[r]))}else s=pr(o);n.url=s}return e||(t.images[this.uuid]=n),n}}function pr(i){return typeof HTMLImageElement<"u"&&i instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&i instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&i instanceof ImageBitmap?Id.getDataURL(i):i.data?{data:Array.from(i.data),width:i.width,height:i.height,type:i.data.constructor.name}:(console.warn("THREE.Texture: Unable to serialize Texture."),{})}let Ud=0;class ln extends Ro{constructor(t=ln.DEFAULT_IMAGE,e=ln.DEFAULT_MAPPING,n=Zt,o=Zt,s=Fe,r=li,a=Mn,c=Jn,d=ln.DEFAULT_ANISOTROPY,l=Me){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:Ud++}),this.uuid=ui(),this.name="",this.source=new tc(t),this.mipmaps=[],this.mapping=e,this.channel=0,this.wrapS=n,this.wrapT=o,this.magFilter=s,this.minFilter=r,this.anisotropy=d,this.format=a,this.internalFormat=null,this.type=c,this.offset=new Lt(0,0),this.repeat=new Lt(1,1),this.center=new Lt(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new de,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=l,this.userData={},this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.pmremVersion=0}get image(){return this.source.data}set image(t=null){this.source.data=t}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}clone(){return new this.constructor().copy(this)}copy(t){return this.name=t.name,this.source=t.source,this.mipmaps=t.mipmaps.slice(0),this.mapping=t.mapping,this.channel=t.channel,this.wrapS=t.wrapS,this.wrapT=t.wrapT,this.magFilter=t.magFilter,this.minFilter=t.minFilter,this.anisotropy=t.anisotropy,this.format=t.format,this.internalFormat=t.internalFormat,this.type=t.type,this.offset.copy(t.offset),this.repeat.copy(t.repeat),this.center.copy(t.center),this.rotation=t.rotation,this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrix.copy(t.matrix),this.generateMipmaps=t.generateMipmaps,this.premultiplyAlpha=t.premultiplyAlpha,this.flipY=t.flipY,this.unpackAlignment=t.unpackAlignment,this.colorSpace=t.colorSpace,this.renderTarget=t.renderTarget,this.isRenderTargetTexture=t.isRenderTargetTexture,this.userData=JSON.parse(JSON.stringify(t.userData)),this.needsUpdate=!0,this}toJSON(t){const e=t===void 0||typeof t=="string";if(!e&&t.textures[this.uuid]!==void 0)return t.textures[this.uuid];const n={metadata:{version:4.6,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(t).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),e||(t.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(t){if(this.mapping!==Ol)return t;if(t.applyMatrix3(this.matrix),t.x<0||t.x>1)switch(this.wrapS){case We:t.x=t.x-Math.floor(t.x);break;case Zt:t.x=t.x<0?0:1;break;case ca:Math.abs(Math.floor(t.x)%2)===1?t.x=Math.ceil(t.x)-t.x:t.x=t.x-Math.floor(t.x);break}if(t.y<0||t.y>1)switch(this.wrapT){case We:t.y=t.y-Math.floor(t.y);break;case Zt:t.y=t.y<0?0:1;break;case ca:Math.abs(Math.floor(t.y)%2)===1?t.y=Math.ceil(t.y)-t.y:t.y=t.y-Math.floor(t.y);break}return this.flipY&&(t.y=1-t.y),t}set needsUpdate(t){t===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(t){t===!0&&this.pmremVersion++}}ln.DEFAULT_IMAGE=null;ln.DEFAULT_MAPPING=Ol;ln.DEFAULT_ANISOTROPY=1;class be{constructor(t=0,e=0,n=0,o=1){be.prototype.isVector4=!0,this.x=t,this.y=e,this.z=n,this.w=o}get width(){return this.z}set width(t){this.z=t}get height(){return this.w}set height(t){this.w=t}set(t,e,n,o){return this.x=t,this.y=e,this.z=n,this.w=o,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this.w=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setW(t){return this.w=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;case 3:this.w=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this.w=t.w!==void 0?t.w:1,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this.w+=t.w,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this.w+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this.w=t.w+e.w,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this.w+=t.w*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this.w-=t.w,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this.w-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this.w=t.w-e.w,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this.w*=t.w,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this.w*=t,this}applyMatrix4(t){const e=this.x,n=this.y,o=this.z,s=this.w,r=t.elements;return this.x=r[0]*e+r[4]*n+r[8]*o+r[12]*s,this.y=r[1]*e+r[5]*n+r[9]*o+r[13]*s,this.z=r[2]*e+r[6]*n+r[10]*o+r[14]*s,this.w=r[3]*e+r[7]*n+r[11]*o+r[15]*s,this}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this.w/=t.w,this}divideScalar(t){return this.multiplyScalar(1/t)}setAxisAngleFromQuaternion(t){this.w=2*Math.acos(t.w);const e=Math.sqrt(1-t.w*t.w);return e<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=t.x/e,this.y=t.y/e,this.z=t.z/e),this}setAxisAngleFromRotationMatrix(t){let e,n,o,s;const c=t.elements,d=c[0],l=c[4],u=c[8],f=c[1],h=c[5],g=c[9],v=c[2],m=c[6],p=c[10];if(Math.abs(l-f)<.01&&Math.abs(u-v)<.01&&Math.abs(g-m)<.01){if(Math.abs(l+f)<.1&&Math.abs(u+v)<.1&&Math.abs(g+m)<.1&&Math.abs(d+h+p-3)<.1)return this.set(1,0,0,0),this;e=Math.PI;const M=(d+1)/2,x=(h+1)/2,T=(p+1)/2,y=(l+f)/4,E=(u+v)/4,R=(g+m)/4;return M>x&&M>T?M<.01?(n=0,o=.707106781,s=.707106781):(n=Math.sqrt(M),o=y/n,s=E/n):x>T?x<.01?(n=.707106781,o=0,s=.707106781):(o=Math.sqrt(x),n=y/o,s=R/o):T<.01?(n=.707106781,o=.707106781,s=0):(s=Math.sqrt(T),n=E/s,o=R/s),this.set(n,o,s,e),this}let S=Math.sqrt((m-g)*(m-g)+(u-v)*(u-v)+(f-l)*(f-l));return Math.abs(S)<.001&&(S=1),this.x=(m-g)/S,this.y=(u-v)/S,this.z=(f-l)/S,this.w=Math.acos((d+h+p-1)/2),this}setFromMatrixPosition(t){const e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this.w=e[15],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this.w=Math.min(this.w,t.w),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this.w=Math.max(this.w,t.w),this}clamp(t,e){return this.x=fe(this.x,t.x,e.x),this.y=fe(this.y,t.y,e.y),this.z=fe(this.z,t.z,e.z),this.w=fe(this.w,t.w,e.w),this}clampScalar(t,e){return this.x=fe(this.x,t,e),this.y=fe(this.y,t,e),this.z=fe(this.z,t,e),this.w=fe(this.w,t,e),this}clampLength(t,e){const n=this.length();return this.divideScalar(n||1).multiplyScalar(fe(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z+this.w*t.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this.w+=(t.w-this.w)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this.w=t.w+(e.w-t.w)*n,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z&&t.w===this.w}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this.w=t[e+3],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t[e+3]=this.w,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this.w=t.getW(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}}class Fd extends Ro{constructor(t=1,e=1,n={}){super(),this.isRenderTarget=!0,this.width=t,this.height=e,this.depth=1,this.scissor=new be(0,0,t,e),this.scissorTest=!1,this.viewport=new be(0,0,t,e);const o={width:t,height:e,depth:1};n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:Fe,depthBuffer:!0,stencilBuffer:!1,resolveDepthBuffer:!0,resolveStencilBuffer:!0,depthTexture:null,samples:0,count:1},n);const s=new ln(o,n.mapping,n.wrapS,n.wrapT,n.magFilter,n.minFilter,n.format,n.type,n.anisotropy,n.colorSpace);s.flipY=!1,s.generateMipmaps=n.generateMipmaps,s.internalFormat=n.internalFormat,this.textures=[];const r=n.count;for(let a=0;a<r;a++)this.textures[a]=s.clone(),this.textures[a].isRenderTargetTexture=!0,this.textures[a].renderTarget=this;this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this._depthTexture=null,this.depthTexture=n.depthTexture,this.samples=n.samples}get texture(){return this.textures[0]}set texture(t){this.textures[0]=t}set depthTexture(t){this._depthTexture!==null&&(this._depthTexture.renderTarget=null),t!==null&&(t.renderTarget=this),this._depthTexture=t}get depthTexture(){return this._depthTexture}setSize(t,e,n=1){if(this.width!==t||this.height!==e||this.depth!==n){this.width=t,this.height=e,this.depth=n;for(let o=0,s=this.textures.length;o<s;o++)this.textures[o].image.width=t,this.textures[o].image.height=e,this.textures[o].image.depth=n;this.dispose()}this.viewport.set(0,0,t,e),this.scissor.set(0,0,t,e)}clone(){return new this.constructor().copy(this)}copy(t){this.width=t.width,this.height=t.height,this.depth=t.depth,this.scissor.copy(t.scissor),this.scissorTest=t.scissorTest,this.viewport.copy(t.viewport),this.textures.length=0;for(let e=0,n=t.textures.length;e<n;e++){this.textures[e]=t.textures[e].clone(),this.textures[e].isRenderTargetTexture=!0,this.textures[e].renderTarget=this;const o=Object.assign({},t.textures[e].image);this.textures[e].source=new tc(o)}return this.depthBuffer=t.depthBuffer,this.stencilBuffer=t.stencilBuffer,this.resolveDepthBuffer=t.resolveDepthBuffer,this.resolveStencilBuffer=t.resolveStencilBuffer,t.depthTexture!==null&&(this.depthTexture=t.depthTexture.clone()),this.samples=t.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}}class jn extends Fd{constructor(t=1,e=1,n={}){super(t,e,n),this.isWebGLRenderTarget=!0}}class Jl extends ln{constructor(t=null,e=1,n=1,o=1){super(null),this.isDataArrayTexture=!0,this.image={data:t,width:e,height:n,depth:o},this.magFilter=mn,this.minFilter=mn,this.wrapR=Zt,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}addLayerUpdate(t){this.layerUpdates.add(t)}clearLayerUpdates(){this.layerUpdates.clear()}}class Bd extends ln{constructor(t=null,e=1,n=1,o=1){super(null),this.isData3DTexture=!0,this.image={data:t,width:e,height:n,depth:o},this.magFilter=mn,this.minFilter=mn,this.wrapR=Zt,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}}class De{constructor(t=0,e=0,n=0,o=1){this.isQuaternion=!0,this._x=t,this._y=e,this._z=n,this._w=o}static slerpFlat(t,e,n,o,s,r,a){let c=n[o+0],d=n[o+1],l=n[o+2],u=n[o+3];const f=s[r+0],h=s[r+1],g=s[r+2],v=s[r+3];if(a===0){t[e+0]=c,t[e+1]=d,t[e+2]=l,t[e+3]=u;return}if(a===1){t[e+0]=f,t[e+1]=h,t[e+2]=g,t[e+3]=v;return}if(u!==v||c!==f||d!==h||l!==g){let m=1-a;const p=c*f+d*h+l*g+u*v,S=p>=0?1:-1,M=1-p*p;if(M>Number.EPSILON){const T=Math.sqrt(M),y=Math.atan2(T,p*S);m=Math.sin(m*y)/T,a=Math.sin(a*y)/T}const x=a*S;if(c=c*m+f*x,d=d*m+h*x,l=l*m+g*x,u=u*m+v*x,m===1-a){const T=1/Math.sqrt(c*c+d*d+l*l+u*u);c*=T,d*=T,l*=T,u*=T}}t[e]=c,t[e+1]=d,t[e+2]=l,t[e+3]=u}static multiplyQuaternionsFlat(t,e,n,o,s,r){const a=n[o],c=n[o+1],d=n[o+2],l=n[o+3],u=s[r],f=s[r+1],h=s[r+2],g=s[r+3];return t[e]=a*g+l*u+c*h-d*f,t[e+1]=c*g+l*f+d*u-a*h,t[e+2]=d*g+l*h+a*f-c*u,t[e+3]=l*g-a*u-c*f-d*h,t}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get w(){return this._w}set w(t){this._w=t,this._onChangeCallback()}set(t,e,n,o){return this._x=t,this._y=e,this._z=n,this._w=o,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(t){return this._x=t.x,this._y=t.y,this._z=t.z,this._w=t.w,this._onChangeCallback(),this}setFromEuler(t,e=!0){const n=t._x,o=t._y,s=t._z,r=t._order,a=Math.cos,c=Math.sin,d=a(n/2),l=a(o/2),u=a(s/2),f=c(n/2),h=c(o/2),g=c(s/2);switch(r){case"XYZ":this._x=f*l*u+d*h*g,this._y=d*h*u-f*l*g,this._z=d*l*g+f*h*u,this._w=d*l*u-f*h*g;break;case"YXZ":this._x=f*l*u+d*h*g,this._y=d*h*u-f*l*g,this._z=d*l*g-f*h*u,this._w=d*l*u+f*h*g;break;case"ZXY":this._x=f*l*u-d*h*g,this._y=d*h*u+f*l*g,this._z=d*l*g+f*h*u,this._w=d*l*u-f*h*g;break;case"ZYX":this._x=f*l*u-d*h*g,this._y=d*h*u+f*l*g,this._z=d*l*g-f*h*u,this._w=d*l*u+f*h*g;break;case"YZX":this._x=f*l*u+d*h*g,this._y=d*h*u+f*l*g,this._z=d*l*g-f*h*u,this._w=d*l*u-f*h*g;break;case"XZY":this._x=f*l*u-d*h*g,this._y=d*h*u-f*l*g,this._z=d*l*g+f*h*u,this._w=d*l*u+f*h*g;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+r)}return e===!0&&this._onChangeCallback(),this}setFromAxisAngle(t,e){const n=e/2,o=Math.sin(n);return this._x=t.x*o,this._y=t.y*o,this._z=t.z*o,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(t){const e=t.elements,n=e[0],o=e[4],s=e[8],r=e[1],a=e[5],c=e[9],d=e[2],l=e[6],u=e[10],f=n+a+u;if(f>0){const h=.5/Math.sqrt(f+1);this._w=.25/h,this._x=(l-c)*h,this._y=(s-d)*h,this._z=(r-o)*h}else if(n>a&&n>u){const h=2*Math.sqrt(1+n-a-u);this._w=(l-c)/h,this._x=.25*h,this._y=(o+r)/h,this._z=(s+d)/h}else if(a>u){const h=2*Math.sqrt(1+a-n-u);this._w=(s-d)/h,this._x=(o+r)/h,this._y=.25*h,this._z=(c+l)/h}else{const h=2*Math.sqrt(1+u-n-a);this._w=(r-o)/h,this._x=(s+d)/h,this._y=(c+l)/h,this._z=.25*h}return this._onChangeCallback(),this}setFromUnitVectors(t,e){let n=t.dot(e)+1;return n<Number.EPSILON?(n=0,Math.abs(t.x)>Math.abs(t.z)?(this._x=-t.y,this._y=t.x,this._z=0,this._w=n):(this._x=0,this._y=-t.z,this._z=t.y,this._w=n)):(this._x=t.y*e.z-t.z*e.y,this._y=t.z*e.x-t.x*e.z,this._z=t.x*e.y-t.y*e.x,this._w=n),this.normalize()}angleTo(t){return 2*Math.acos(Math.abs(fe(this.dot(t),-1,1)))}rotateTowards(t,e){const n=this.angleTo(t);if(n===0)return this;const o=Math.min(1,e/n);return this.slerp(t,o),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(t){return this._x*t._x+this._y*t._y+this._z*t._z+this._w*t._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let t=this.length();return t===0?(this._x=0,this._y=0,this._z=0,this._w=1):(t=1/t,this._x=this._x*t,this._y=this._y*t,this._z=this._z*t,this._w=this._w*t),this._onChangeCallback(),this}multiply(t){return this.multiplyQuaternions(this,t)}premultiply(t){return this.multiplyQuaternions(t,this)}multiplyQuaternions(t,e){const n=t._x,o=t._y,s=t._z,r=t._w,a=e._x,c=e._y,d=e._z,l=e._w;return this._x=n*l+r*a+o*d-s*c,this._y=o*l+r*c+s*a-n*d,this._z=s*l+r*d+n*c-o*a,this._w=r*l-n*a-o*c-s*d,this._onChangeCallback(),this}slerp(t,e){if(e===0)return this;if(e===1)return this.copy(t);const n=this._x,o=this._y,s=this._z,r=this._w;let a=r*t._w+n*t._x+o*t._y+s*t._z;if(a<0?(this._w=-t._w,this._x=-t._x,this._y=-t._y,this._z=-t._z,a=-a):this.copy(t),a>=1)return this._w=r,this._x=n,this._y=o,this._z=s,this;const c=1-a*a;if(c<=Number.EPSILON){const h=1-e;return this._w=h*r+e*this._w,this._x=h*n+e*this._x,this._y=h*o+e*this._y,this._z=h*s+e*this._z,this.normalize(),this}const d=Math.sqrt(c),l=Math.atan2(d,a),u=Math.sin((1-e)*l)/d,f=Math.sin(e*l)/d;return this._w=r*u+this._w*f,this._x=n*u+this._x*f,this._y=o*u+this._y*f,this._z=s*u+this._z*f,this._onChangeCallback(),this}slerpQuaternions(t,e,n){return this.copy(t).slerp(e,n)}random(){const t=2*Math.PI*Math.random(),e=2*Math.PI*Math.random(),n=Math.random(),o=Math.sqrt(1-n),s=Math.sqrt(n);return this.set(o*Math.sin(t),o*Math.cos(t),s*Math.sin(e),s*Math.cos(e))}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._w===this._w}fromArray(t,e=0){return this._x=t[e],this._y=t[e+1],this._z=t[e+2],this._w=t[e+3],this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._w,t}fromBufferAttribute(t,e){return this._x=t.getX(e),this._y=t.getY(e),this._z=t.getZ(e),this._w=t.getW(e),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}}class C{constructor(t=0,e=0,n=0){C.prototype.isVector3=!0,this.x=t,this.y=e,this.z=n}set(t,e,n){return n===void 0&&(n=this.z),this.x=t,this.y=e,this.z=n,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this}multiplyVectors(t,e){return this.x=t.x*e.x,this.y=t.y*e.y,this.z=t.z*e.z,this}applyEuler(t){return this.applyQuaternion(_c.setFromEuler(t))}applyAxisAngle(t,e){return this.applyQuaternion(_c.setFromAxisAngle(t,e))}applyMatrix3(t){const e=this.x,n=this.y,o=this.z,s=t.elements;return this.x=s[0]*e+s[3]*n+s[6]*o,this.y=s[1]*e+s[4]*n+s[7]*o,this.z=s[2]*e+s[5]*n+s[8]*o,this}applyNormalMatrix(t){return this.applyMatrix3(t).normalize()}applyMatrix4(t){const e=this.x,n=this.y,o=this.z,s=t.elements,r=1/(s[3]*e+s[7]*n+s[11]*o+s[15]);return this.x=(s[0]*e+s[4]*n+s[8]*o+s[12])*r,this.y=(s[1]*e+s[5]*n+s[9]*o+s[13])*r,this.z=(s[2]*e+s[6]*n+s[10]*o+s[14])*r,this}applyQuaternion(t){const e=this.x,n=this.y,o=this.z,s=t.x,r=t.y,a=t.z,c=t.w,d=2*(r*o-a*n),l=2*(a*e-s*o),u=2*(s*n-r*e);return this.x=e+c*d+r*u-a*l,this.y=n+c*l+a*d-s*u,this.z=o+c*u+s*l-r*d,this}project(t){return this.applyMatrix4(t.matrixWorldInverse).applyMatrix4(t.projectionMatrix)}unproject(t){return this.applyMatrix4(t.projectionMatrixInverse).applyMatrix4(t.matrixWorld)}transformDirection(t){const e=this.x,n=this.y,o=this.z,s=t.elements;return this.x=s[0]*e+s[4]*n+s[8]*o,this.y=s[1]*e+s[5]*n+s[9]*o,this.z=s[2]*e+s[6]*n+s[10]*o,this.normalize()}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this}divideScalar(t){return this.multiplyScalar(1/t)}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this}clamp(t,e){return this.x=fe(this.x,t.x,e.x),this.y=fe(this.y,t.y,e.y),this.z=fe(this.z,t.z,e.z),this}clampScalar(t,e){return this.x=fe(this.x,t,e),this.y=fe(this.y,t,e),this.z=fe(this.z,t,e),this}clampLength(t,e){const n=this.length();return this.divideScalar(n||1).multiplyScalar(fe(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this}cross(t){return this.crossVectors(this,t)}crossVectors(t,e){const n=t.x,o=t.y,s=t.z,r=e.x,a=e.y,c=e.z;return this.x=o*c-s*a,this.y=s*r-n*c,this.z=n*a-o*r,this}projectOnVector(t){const e=t.lengthSq();if(e===0)return this.set(0,0,0);const n=t.dot(this)/e;return this.copy(t).multiplyScalar(n)}projectOnPlane(t){return mr.copy(this).projectOnVector(t),this.sub(mr)}reflect(t){return this.sub(mr.copy(t).multiplyScalar(2*this.dot(t)))}angleTo(t){const e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;const n=this.dot(t)/e;return Math.acos(fe(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){const e=this.x-t.x,n=this.y-t.y,o=this.z-t.z;return e*e+n*n+o*o}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)+Math.abs(this.z-t.z)}setFromSpherical(t){return this.setFromSphericalCoords(t.radius,t.phi,t.theta)}setFromSphericalCoords(t,e,n){const o=Math.sin(e)*t;return this.x=o*Math.sin(n),this.y=Math.cos(e)*t,this.z=o*Math.cos(n),this}setFromCylindrical(t){return this.setFromCylindricalCoords(t.radius,t.theta,t.y)}setFromCylindricalCoords(t,e,n){return this.x=t*Math.sin(e),this.y=n,this.z=t*Math.cos(e),this}setFromMatrixPosition(t){const e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this}setFromMatrixScale(t){const e=this.setFromMatrixColumn(t,0).length(),n=this.setFromMatrixColumn(t,1).length(),o=this.setFromMatrixColumn(t,2).length();return this.x=e,this.y=n,this.z=o,this}setFromMatrixColumn(t,e){return this.fromArray(t.elements,e*4)}setFromMatrix3Column(t,e){return this.fromArray(t.elements,e*3)}setFromEuler(t){return this.x=t._x,this.y=t._y,this.z=t._z,this}setFromColor(t){return this.x=t.r,this.y=t.g,this.z=t.b,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){const t=Math.random()*Math.PI*2,e=Math.random()*2-1,n=Math.sqrt(1-e*e);return this.x=n*Math.cos(t),this.y=e,this.z=n*Math.sin(t),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}}const mr=new C,_c=new De;class Wi{constructor(t=new C(1/0,1/0,1/0),e=new C(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=t,this.max=e}set(t,e){return this.min.copy(t),this.max.copy(e),this}setFromArray(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e+=3)this.expandByPoint(kn.fromArray(t,e));return this}setFromBufferAttribute(t){this.makeEmpty();for(let e=0,n=t.count;e<n;e++)this.expandByPoint(kn.fromBufferAttribute(t,e));return this}setFromPoints(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e++)this.expandByPoint(t[e]);return this}setFromCenterAndSize(t,e){const n=kn.copy(e).multiplyScalar(.5);return this.min.copy(t).sub(n),this.max.copy(t).add(n),this}setFromObject(t,e=!1){return this.makeEmpty(),this.expandByObject(t,e)}clone(){return new this.constructor().copy(this)}copy(t){return this.min.copy(t.min),this.max.copy(t.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(t){return this.isEmpty()?t.set(0,0,0):t.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(t){return this.isEmpty()?t.set(0,0,0):t.subVectors(this.max,this.min)}expandByPoint(t){return this.min.min(t),this.max.max(t),this}expandByVector(t){return this.min.sub(t),this.max.add(t),this}expandByScalar(t){return this.min.addScalar(-t),this.max.addScalar(t),this}expandByObject(t,e=!1){t.updateWorldMatrix(!1,!1);const n=t.geometry;if(n!==void 0){const s=n.getAttribute("position");if(e===!0&&s!==void 0&&t.isInstancedMesh!==!0)for(let r=0,a=s.count;r<a;r++)t.isMesh===!0?t.getVertexPosition(r,kn):kn.fromBufferAttribute(s,r),kn.applyMatrix4(t.matrixWorld),this.expandByPoint(kn);else t.boundingBox!==void 0?(t.boundingBox===null&&t.computeBoundingBox(),os.copy(t.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),os.copy(n.boundingBox)),os.applyMatrix4(t.matrixWorld),this.union(os)}const o=t.children;for(let s=0,r=o.length;s<r;s++)this.expandByObject(o[s],e);return this}containsPoint(t){return t.x>=this.min.x&&t.x<=this.max.x&&t.y>=this.min.y&&t.y<=this.max.y&&t.z>=this.min.z&&t.z<=this.max.z}containsBox(t){return this.min.x<=t.min.x&&t.max.x<=this.max.x&&this.min.y<=t.min.y&&t.max.y<=this.max.y&&this.min.z<=t.min.z&&t.max.z<=this.max.z}getParameter(t,e){return e.set((t.x-this.min.x)/(this.max.x-this.min.x),(t.y-this.min.y)/(this.max.y-this.min.y),(t.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(t){return t.max.x>=this.min.x&&t.min.x<=this.max.x&&t.max.y>=this.min.y&&t.min.y<=this.max.y&&t.max.z>=this.min.z&&t.min.z<=this.max.z}intersectsSphere(t){return this.clampPoint(t.center,kn),kn.distanceToSquared(t.center)<=t.radius*t.radius}intersectsPlane(t){let e,n;return t.normal.x>0?(e=t.normal.x*this.min.x,n=t.normal.x*this.max.x):(e=t.normal.x*this.max.x,n=t.normal.x*this.min.x),t.normal.y>0?(e+=t.normal.y*this.min.y,n+=t.normal.y*this.max.y):(e+=t.normal.y*this.max.y,n+=t.normal.y*this.min.y),t.normal.z>0?(e+=t.normal.z*this.min.z,n+=t.normal.z*this.max.z):(e+=t.normal.z*this.max.z,n+=t.normal.z*this.min.z),e<=-t.constant&&n>=-t.constant}intersectsTriangle(t){if(this.isEmpty())return!1;this.getCenter(Io),ss.subVectors(this.max,Io),$i.subVectors(t.a,Io),Zi.subVectors(t.b,Io),Ki.subVectors(t.c,Io),gi.subVectors(Zi,$i),vi.subVectors(Ki,Zi),Ai.subVectors($i,Ki);let e=[0,-gi.z,gi.y,0,-vi.z,vi.y,0,-Ai.z,Ai.y,gi.z,0,-gi.x,vi.z,0,-vi.x,Ai.z,0,-Ai.x,-gi.y,gi.x,0,-vi.y,vi.x,0,-Ai.y,Ai.x,0];return!gr(e,$i,Zi,Ki,ss)||(e=[1,0,0,0,1,0,0,0,1],!gr(e,$i,Zi,Ki,ss))?!1:(rs.crossVectors(gi,vi),e=[rs.x,rs.y,rs.z],gr(e,$i,Zi,Ki,ss))}clampPoint(t,e){return e.copy(t).clamp(this.min,this.max)}distanceToPoint(t){return this.clampPoint(t,kn).distanceTo(t)}getBoundingSphere(t){return this.isEmpty()?t.makeEmpty():(this.getCenter(t.center),t.radius=this.getSize(kn).length()*.5),t}intersect(t){return this.min.max(t.min),this.max.min(t.max),this.isEmpty()&&this.makeEmpty(),this}union(t){return this.min.min(t.min),this.max.max(t.max),this}applyMatrix4(t){return this.isEmpty()?this:(ni[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(t),ni[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(t),ni[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(t),ni[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(t),ni[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(t),ni[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(t),ni[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(t),ni[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(t),this.setFromPoints(ni),this)}translate(t){return this.min.add(t),this.max.add(t),this}equals(t){return t.min.equals(this.min)&&t.max.equals(this.max)}}const ni=[new C,new C,new C,new C,new C,new C,new C,new C],kn=new C,os=new Wi,$i=new C,Zi=new C,Ki=new C,gi=new C,vi=new C,Ai=new C,Io=new C,ss=new C,rs=new C,Ri=new C;function gr(i,t,e,n,o){for(let s=0,r=i.length-3;s<=r;s+=3){Ri.fromArray(i,s);const a=o.x*Math.abs(Ri.x)+o.y*Math.abs(Ri.y)+o.z*Math.abs(Ri.z),c=t.dot(Ri),d=e.dot(Ri),l=n.dot(Ri);if(Math.max(-Math.max(c,d,l),Math.min(c,d,l))>a)return!1}return!0}const Od=new Wi,No=new C,vr=new C;class Co{constructor(t=new C,e=-1){this.isSphere=!0,this.center=t,this.radius=e}set(t,e){return this.center.copy(t),this.radius=e,this}setFromPoints(t,e){const n=this.center;e!==void 0?n.copy(e):Od.setFromPoints(t).getCenter(n);let o=0;for(let s=0,r=t.length;s<r;s++)o=Math.max(o,n.distanceToSquared(t[s]));return this.radius=Math.sqrt(o),this}copy(t){return this.center.copy(t.center),this.radius=t.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(t){return t.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(t){return t.distanceTo(this.center)-this.radius}intersectsSphere(t){const e=this.radius+t.radius;return t.center.distanceToSquared(this.center)<=e*e}intersectsBox(t){return t.intersectsSphere(this)}intersectsPlane(t){return Math.abs(t.distanceToPoint(this.center))<=this.radius}clampPoint(t,e){const n=this.center.distanceToSquared(t);return e.copy(t),n>this.radius*this.radius&&(e.sub(this.center).normalize(),e.multiplyScalar(this.radius).add(this.center)),e}getBoundingBox(t){return this.isEmpty()?(t.makeEmpty(),t):(t.set(this.center,this.center),t.expandByScalar(this.radius),t)}applyMatrix4(t){return this.center.applyMatrix4(t),this.radius=this.radius*t.getMaxScaleOnAxis(),this}translate(t){return this.center.add(t),this}expandByPoint(t){if(this.isEmpty())return this.center.copy(t),this.radius=0,this;No.subVectors(t,this.center);const e=No.lengthSq();if(e>this.radius*this.radius){const n=Math.sqrt(e),o=(n-this.radius)*.5;this.center.addScaledVector(No,o/n),this.radius+=o}return this}union(t){return t.isEmpty()?this:this.isEmpty()?(this.copy(t),this):(this.center.equals(t.center)===!0?this.radius=Math.max(this.radius,t.radius):(vr.subVectors(t.center,this.center).setLength(t.radius),this.expandByPoint(No.copy(t.center).add(vr)),this.expandByPoint(No.copy(t.center).sub(vr))),this)}equals(t){return t.center.equals(this.center)&&t.radius===this.radius}clone(){return new this.constructor().copy(this)}}const ii=new C,xr=new C,as=new C,xi=new C,_r=new C,cs=new C,Mr=new C;class jl{constructor(t=new C,e=new C(0,0,-1)){this.origin=t,this.direction=e}set(t,e){return this.origin.copy(t),this.direction.copy(e),this}copy(t){return this.origin.copy(t.origin),this.direction.copy(t.direction),this}at(t,e){return e.copy(this.origin).addScaledVector(this.direction,t)}lookAt(t){return this.direction.copy(t).sub(this.origin).normalize(),this}recast(t){return this.origin.copy(this.at(t,ii)),this}closestPointToPoint(t,e){e.subVectors(t,this.origin);const n=e.dot(this.direction);return n<0?e.copy(this.origin):e.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(t){return Math.sqrt(this.distanceSqToPoint(t))}distanceSqToPoint(t){const e=ii.subVectors(t,this.origin).dot(this.direction);return e<0?this.origin.distanceToSquared(t):(ii.copy(this.origin).addScaledVector(this.direction,e),ii.distanceToSquared(t))}distanceSqToSegment(t,e,n,o){xr.copy(t).add(e).multiplyScalar(.5),as.copy(e).sub(t).normalize(),xi.copy(this.origin).sub(xr);const s=t.distanceTo(e)*.5,r=-this.direction.dot(as),a=xi.dot(this.direction),c=-xi.dot(as),d=xi.lengthSq(),l=Math.abs(1-r*r);let u,f,h,g;if(l>0)if(u=r*c-a,f=r*a-c,g=s*l,u>=0)if(f>=-g)if(f<=g){const v=1/l;u*=v,f*=v,h=u*(u+r*f+2*a)+f*(r*u+f+2*c)+d}else f=s,u=Math.max(0,-(r*f+a)),h=-u*u+f*(f+2*c)+d;else f=-s,u=Math.max(0,-(r*f+a)),h=-u*u+f*(f+2*c)+d;else f<=-g?(u=Math.max(0,-(-r*s+a)),f=u>0?-s:Math.min(Math.max(-s,-c),s),h=-u*u+f*(f+2*c)+d):f<=g?(u=0,f=Math.min(Math.max(-s,-c),s),h=f*(f+2*c)+d):(u=Math.max(0,-(r*s+a)),f=u>0?s:Math.min(Math.max(-s,-c),s),h=-u*u+f*(f+2*c)+d);else f=r>0?-s:s,u=Math.max(0,-(r*f+a)),h=-u*u+f*(f+2*c)+d;return n&&n.copy(this.origin).addScaledVector(this.direction,u),o&&o.copy(xr).addScaledVector(as,f),h}intersectSphere(t,e){ii.subVectors(t.center,this.origin);const n=ii.dot(this.direction),o=ii.dot(ii)-n*n,s=t.radius*t.radius;if(o>s)return null;const r=Math.sqrt(s-o),a=n-r,c=n+r;return c<0?null:a<0?this.at(c,e):this.at(a,e)}intersectsSphere(t){return this.distanceSqToPoint(t.center)<=t.radius*t.radius}distanceToPlane(t){const e=t.normal.dot(this.direction);if(e===0)return t.distanceToPoint(this.origin)===0?0:null;const n=-(this.origin.dot(t.normal)+t.constant)/e;return n>=0?n:null}intersectPlane(t,e){const n=this.distanceToPlane(t);return n===null?null:this.at(n,e)}intersectsPlane(t){const e=t.distanceToPoint(this.origin);return e===0||t.normal.dot(this.direction)*e<0}intersectBox(t,e){let n,o,s,r,a,c;const d=1/this.direction.x,l=1/this.direction.y,u=1/this.direction.z,f=this.origin;return d>=0?(n=(t.min.x-f.x)*d,o=(t.max.x-f.x)*d):(n=(t.max.x-f.x)*d,o=(t.min.x-f.x)*d),l>=0?(s=(t.min.y-f.y)*l,r=(t.max.y-f.y)*l):(s=(t.max.y-f.y)*l,r=(t.min.y-f.y)*l),n>r||s>o||((s>n||isNaN(n))&&(n=s),(r<o||isNaN(o))&&(o=r),u>=0?(a=(t.min.z-f.z)*u,c=(t.max.z-f.z)*u):(a=(t.max.z-f.z)*u,c=(t.min.z-f.z)*u),n>c||a>o)||((a>n||n!==n)&&(n=a),(c<o||o!==o)&&(o=c),o<0)?null:this.at(n>=0?n:o,e)}intersectsBox(t){return this.intersectBox(t,ii)!==null}intersectTriangle(t,e,n,o,s){_r.subVectors(e,t),cs.subVectors(n,t),Mr.crossVectors(_r,cs);let r=this.direction.dot(Mr),a;if(r>0){if(o)return null;a=1}else if(r<0)a=-1,r=-r;else return null;xi.subVectors(this.origin,t);const c=a*this.direction.dot(cs.crossVectors(xi,cs));if(c<0)return null;const d=a*this.direction.dot(_r.cross(xi));if(d<0||c+d>r)return null;const l=-a*xi.dot(Mr);return l<0?null:this.at(l/r,s)}applyMatrix4(t){return this.origin.applyMatrix4(t),this.direction.transformDirection(t),this}equals(t){return t.origin.equals(this.origin)&&t.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}}class Vt{constructor(t,e,n,o,s,r,a,c,d,l,u,f,h,g,v,m){Vt.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],t!==void 0&&this.set(t,e,n,o,s,r,a,c,d,l,u,f,h,g,v,m)}set(t,e,n,o,s,r,a,c,d,l,u,f,h,g,v,m){const p=this.elements;return p[0]=t,p[4]=e,p[8]=n,p[12]=o,p[1]=s,p[5]=r,p[9]=a,p[13]=c,p[2]=d,p[6]=l,p[10]=u,p[14]=f,p[3]=h,p[7]=g,p[11]=v,p[15]=m,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new Vt().fromArray(this.elements)}copy(t){const e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],e[9]=n[9],e[10]=n[10],e[11]=n[11],e[12]=n[12],e[13]=n[13],e[14]=n[14],e[15]=n[15],this}copyPosition(t){const e=this.elements,n=t.elements;return e[12]=n[12],e[13]=n[13],e[14]=n[14],this}setFromMatrix3(t){const e=t.elements;return this.set(e[0],e[3],e[6],0,e[1],e[4],e[7],0,e[2],e[5],e[8],0,0,0,0,1),this}extractBasis(t,e,n){return t.setFromMatrixColumn(this,0),e.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this}makeBasis(t,e,n){return this.set(t.x,e.x,n.x,0,t.y,e.y,n.y,0,t.z,e.z,n.z,0,0,0,0,1),this}extractRotation(t){const e=this.elements,n=t.elements,o=1/Ji.setFromMatrixColumn(t,0).length(),s=1/Ji.setFromMatrixColumn(t,1).length(),r=1/Ji.setFromMatrixColumn(t,2).length();return e[0]=n[0]*o,e[1]=n[1]*o,e[2]=n[2]*o,e[3]=0,e[4]=n[4]*s,e[5]=n[5]*s,e[6]=n[6]*s,e[7]=0,e[8]=n[8]*r,e[9]=n[9]*r,e[10]=n[10]*r,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromEuler(t){const e=this.elements,n=t.x,o=t.y,s=t.z,r=Math.cos(n),a=Math.sin(n),c=Math.cos(o),d=Math.sin(o),l=Math.cos(s),u=Math.sin(s);if(t.order==="XYZ"){const f=r*l,h=r*u,g=a*l,v=a*u;e[0]=c*l,e[4]=-c*u,e[8]=d,e[1]=h+g*d,e[5]=f-v*d,e[9]=-a*c,e[2]=v-f*d,e[6]=g+h*d,e[10]=r*c}else if(t.order==="YXZ"){const f=c*l,h=c*u,g=d*l,v=d*u;e[0]=f+v*a,e[4]=g*a-h,e[8]=r*d,e[1]=r*u,e[5]=r*l,e[9]=-a,e[2]=h*a-g,e[6]=v+f*a,e[10]=r*c}else if(t.order==="ZXY"){const f=c*l,h=c*u,g=d*l,v=d*u;e[0]=f-v*a,e[4]=-r*u,e[8]=g+h*a,e[1]=h+g*a,e[5]=r*l,e[9]=v-f*a,e[2]=-r*d,e[6]=a,e[10]=r*c}else if(t.order==="ZYX"){const f=r*l,h=r*u,g=a*l,v=a*u;e[0]=c*l,e[4]=g*d-h,e[8]=f*d+v,e[1]=c*u,e[5]=v*d+f,e[9]=h*d-g,e[2]=-d,e[6]=a*c,e[10]=r*c}else if(t.order==="YZX"){const f=r*c,h=r*d,g=a*c,v=a*d;e[0]=c*l,e[4]=v-f*u,e[8]=g*u+h,e[1]=u,e[5]=r*l,e[9]=-a*l,e[2]=-d*l,e[6]=h*u+g,e[10]=f-v*u}else if(t.order==="XZY"){const f=r*c,h=r*d,g=a*c,v=a*d;e[0]=c*l,e[4]=-u,e[8]=d*l,e[1]=f*u+v,e[5]=r*l,e[9]=h*u-g,e[2]=g*u-h,e[6]=a*l,e[10]=v*u+f}return e[3]=0,e[7]=0,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromQuaternion(t){return this.compose(kd,t,zd)}lookAt(t,e,n){const o=this.elements;return bn.subVectors(t,e),bn.lengthSq()===0&&(bn.z=1),bn.normalize(),_i.crossVectors(n,bn),_i.lengthSq()===0&&(Math.abs(n.z)===1?bn.x+=1e-4:bn.z+=1e-4,bn.normalize(),_i.crossVectors(n,bn)),_i.normalize(),ls.crossVectors(bn,_i),o[0]=_i.x,o[4]=ls.x,o[8]=bn.x,o[1]=_i.y,o[5]=ls.y,o[9]=bn.y,o[2]=_i.z,o[6]=ls.z,o[10]=bn.z,this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){const n=t.elements,o=e.elements,s=this.elements,r=n[0],a=n[4],c=n[8],d=n[12],l=n[1],u=n[5],f=n[9],h=n[13],g=n[2],v=n[6],m=n[10],p=n[14],S=n[3],M=n[7],x=n[11],T=n[15],y=o[0],E=o[4],R=o[8],b=o[12],_=o[1],w=o[5],D=o[9],L=o[13],O=o[2],X=o[6],B=o[10],H=o[14],N=o[3],V=o[7],Y=o[11],Q=o[15];return s[0]=r*y+a*_+c*O+d*N,s[4]=r*E+a*w+c*X+d*V,s[8]=r*R+a*D+c*B+d*Y,s[12]=r*b+a*L+c*H+d*Q,s[1]=l*y+u*_+f*O+h*N,s[5]=l*E+u*w+f*X+h*V,s[9]=l*R+u*D+f*B+h*Y,s[13]=l*b+u*L+f*H+h*Q,s[2]=g*y+v*_+m*O+p*N,s[6]=g*E+v*w+m*X+p*V,s[10]=g*R+v*D+m*B+p*Y,s[14]=g*b+v*L+m*H+p*Q,s[3]=S*y+M*_+x*O+T*N,s[7]=S*E+M*w+x*X+T*V,s[11]=S*R+M*D+x*B+T*Y,s[15]=S*b+M*L+x*H+T*Q,this}multiplyScalar(t){const e=this.elements;return e[0]*=t,e[4]*=t,e[8]*=t,e[12]*=t,e[1]*=t,e[5]*=t,e[9]*=t,e[13]*=t,e[2]*=t,e[6]*=t,e[10]*=t,e[14]*=t,e[3]*=t,e[7]*=t,e[11]*=t,e[15]*=t,this}determinant(){const t=this.elements,e=t[0],n=t[4],o=t[8],s=t[12],r=t[1],a=t[5],c=t[9],d=t[13],l=t[2],u=t[6],f=t[10],h=t[14],g=t[3],v=t[7],m=t[11],p=t[15];return g*(+s*c*u-o*d*u-s*a*f+n*d*f+o*a*h-n*c*h)+v*(+e*c*h-e*d*f+s*r*f-o*r*h+o*d*l-s*c*l)+m*(+e*d*u-e*a*h-s*r*u+n*r*h+s*a*l-n*d*l)+p*(-o*a*l-e*c*u+e*a*f+o*r*u-n*r*f+n*c*l)}transpose(){const t=this.elements;let e;return e=t[1],t[1]=t[4],t[4]=e,e=t[2],t[2]=t[8],t[8]=e,e=t[6],t[6]=t[9],t[9]=e,e=t[3],t[3]=t[12],t[12]=e,e=t[7],t[7]=t[13],t[13]=e,e=t[11],t[11]=t[14],t[14]=e,this}setPosition(t,e,n){const o=this.elements;return t.isVector3?(o[12]=t.x,o[13]=t.y,o[14]=t.z):(o[12]=t,o[13]=e,o[14]=n),this}invert(){const t=this.elements,e=t[0],n=t[1],o=t[2],s=t[3],r=t[4],a=t[5],c=t[6],d=t[7],l=t[8],u=t[9],f=t[10],h=t[11],g=t[12],v=t[13],m=t[14],p=t[15],S=u*m*d-v*f*d+v*c*h-a*m*h-u*c*p+a*f*p,M=g*f*d-l*m*d-g*c*h+r*m*h+l*c*p-r*f*p,x=l*v*d-g*u*d+g*a*h-r*v*h-l*a*p+r*u*p,T=g*u*c-l*v*c-g*a*f+r*v*f+l*a*m-r*u*m,y=e*S+n*M+o*x+s*T;if(y===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);const E=1/y;return t[0]=S*E,t[1]=(v*f*s-u*m*s-v*o*h+n*m*h+u*o*p-n*f*p)*E,t[2]=(a*m*s-v*c*s+v*o*d-n*m*d-a*o*p+n*c*p)*E,t[3]=(u*c*s-a*f*s-u*o*d+n*f*d+a*o*h-n*c*h)*E,t[4]=M*E,t[5]=(l*m*s-g*f*s+g*o*h-e*m*h-l*o*p+e*f*p)*E,t[6]=(g*c*s-r*m*s-g*o*d+e*m*d+r*o*p-e*c*p)*E,t[7]=(r*f*s-l*c*s+l*o*d-e*f*d-r*o*h+e*c*h)*E,t[8]=x*E,t[9]=(g*u*s-l*v*s-g*n*h+e*v*h+l*n*p-e*u*p)*E,t[10]=(r*v*s-g*a*s+g*n*d-e*v*d-r*n*p+e*a*p)*E,t[11]=(l*a*s-r*u*s-l*n*d+e*u*d+r*n*h-e*a*h)*E,t[12]=T*E,t[13]=(l*v*o-g*u*o+g*n*f-e*v*f-l*n*m+e*u*m)*E,t[14]=(g*a*o-r*v*o-g*n*c+e*v*c+r*n*m-e*a*m)*E,t[15]=(r*u*o-l*a*o+l*n*c-e*u*c-r*n*f+e*a*f)*E,this}scale(t){const e=this.elements,n=t.x,o=t.y,s=t.z;return e[0]*=n,e[4]*=o,e[8]*=s,e[1]*=n,e[5]*=o,e[9]*=s,e[2]*=n,e[6]*=o,e[10]*=s,e[3]*=n,e[7]*=o,e[11]*=s,this}getMaxScaleOnAxis(){const t=this.elements,e=t[0]*t[0]+t[1]*t[1]+t[2]*t[2],n=t[4]*t[4]+t[5]*t[5]+t[6]*t[6],o=t[8]*t[8]+t[9]*t[9]+t[10]*t[10];return Math.sqrt(Math.max(e,n,o))}makeTranslation(t,e,n){return t.isVector3?this.set(1,0,0,t.x,0,1,0,t.y,0,0,1,t.z,0,0,0,1):this.set(1,0,0,t,0,1,0,e,0,0,1,n,0,0,0,1),this}makeRotationX(t){const e=Math.cos(t),n=Math.sin(t);return this.set(1,0,0,0,0,e,-n,0,0,n,e,0,0,0,0,1),this}makeRotationY(t){const e=Math.cos(t),n=Math.sin(t);return this.set(e,0,n,0,0,1,0,0,-n,0,e,0,0,0,0,1),this}makeRotationZ(t){const e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,0,n,e,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(t,e){const n=Math.cos(e),o=Math.sin(e),s=1-n,r=t.x,a=t.y,c=t.z,d=s*r,l=s*a;return this.set(d*r+n,d*a-o*c,d*c+o*a,0,d*a+o*c,l*a+n,l*c-o*r,0,d*c-o*a,l*c+o*r,s*c*c+n,0,0,0,0,1),this}makeScale(t,e,n){return this.set(t,0,0,0,0,e,0,0,0,0,n,0,0,0,0,1),this}makeShear(t,e,n,o,s,r){return this.set(1,n,s,0,t,1,r,0,e,o,1,0,0,0,0,1),this}compose(t,e,n){const o=this.elements,s=e._x,r=e._y,a=e._z,c=e._w,d=s+s,l=r+r,u=a+a,f=s*d,h=s*l,g=s*u,v=r*l,m=r*u,p=a*u,S=c*d,M=c*l,x=c*u,T=n.x,y=n.y,E=n.z;return o[0]=(1-(v+p))*T,o[1]=(h+x)*T,o[2]=(g-M)*T,o[3]=0,o[4]=(h-x)*y,o[5]=(1-(f+p))*y,o[6]=(m+S)*y,o[7]=0,o[8]=(g+M)*E,o[9]=(m-S)*E,o[10]=(1-(f+v))*E,o[11]=0,o[12]=t.x,o[13]=t.y,o[14]=t.z,o[15]=1,this}decompose(t,e,n){const o=this.elements;let s=Ji.set(o[0],o[1],o[2]).length();const r=Ji.set(o[4],o[5],o[6]).length(),a=Ji.set(o[8],o[9],o[10]).length();this.determinant()<0&&(s=-s),t.x=o[12],t.y=o[13],t.z=o[14],zn.copy(this);const d=1/s,l=1/r,u=1/a;return zn.elements[0]*=d,zn.elements[1]*=d,zn.elements[2]*=d,zn.elements[4]*=l,zn.elements[5]*=l,zn.elements[6]*=l,zn.elements[8]*=u,zn.elements[9]*=u,zn.elements[10]*=u,e.setFromRotationMatrix(zn),n.x=s,n.y=r,n.z=a,this}makePerspective(t,e,n,o,s,r,a=Kn){const c=this.elements,d=2*s/(e-t),l=2*s/(n-o),u=(e+t)/(e-t),f=(n+o)/(n-o);let h,g;if(a===Kn)h=-(r+s)/(r-s),g=-2*r*s/(r-s);else if(a===$s)h=-r/(r-s),g=-r*s/(r-s);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+a);return c[0]=d,c[4]=0,c[8]=u,c[12]=0,c[1]=0,c[5]=l,c[9]=f,c[13]=0,c[2]=0,c[6]=0,c[10]=h,c[14]=g,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(t,e,n,o,s,r,a=Kn){const c=this.elements,d=1/(e-t),l=1/(n-o),u=1/(r-s),f=(e+t)*d,h=(n+o)*l;let g,v;if(a===Kn)g=(r+s)*u,v=-2*u;else if(a===$s)g=s*u,v=-1*u;else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+a);return c[0]=2*d,c[4]=0,c[8]=0,c[12]=-f,c[1]=0,c[5]=2*l,c[9]=0,c[13]=-h,c[2]=0,c[6]=0,c[10]=v,c[14]=-g,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(t){const e=this.elements,n=t.elements;for(let o=0;o<16;o++)if(e[o]!==n[o])return!1;return!0}fromArray(t,e=0){for(let n=0;n<16;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){const n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t[e+9]=n[9],t[e+10]=n[10],t[e+11]=n[11],t[e+12]=n[12],t[e+13]=n[13],t[e+14]=n[14],t[e+15]=n[15],t}}const Ji=new C,zn=new Vt,kd=new C(0,0,0),zd=new C(1,1,1),_i=new C,ls=new C,bn=new C,Mc=new Vt,Sc=new De;class Ge{constructor(t=0,e=0,n=0,o=Ge.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=e,this._z=n,this._order=o}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get order(){return this._order}set order(t){this._order=t,this._onChangeCallback()}set(t,e,n,o=this._order){return this._x=t,this._y=e,this._z=n,this._order=o,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(t){return this._x=t._x,this._y=t._y,this._z=t._z,this._order=t._order,this._onChangeCallback(),this}setFromRotationMatrix(t,e=this._order,n=!0){const o=t.elements,s=o[0],r=o[4],a=o[8],c=o[1],d=o[5],l=o[9],u=o[2],f=o[6],h=o[10];switch(e){case"XYZ":this._y=Math.asin(fe(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(-l,h),this._z=Math.atan2(-r,s)):(this._x=Math.atan2(f,d),this._z=0);break;case"YXZ":this._x=Math.asin(-fe(l,-1,1)),Math.abs(l)<.9999999?(this._y=Math.atan2(a,h),this._z=Math.atan2(c,d)):(this._y=Math.atan2(-u,s),this._z=0);break;case"ZXY":this._x=Math.asin(fe(f,-1,1)),Math.abs(f)<.9999999?(this._y=Math.atan2(-u,h),this._z=Math.atan2(-r,d)):(this._y=0,this._z=Math.atan2(c,s));break;case"ZYX":this._y=Math.asin(-fe(u,-1,1)),Math.abs(u)<.9999999?(this._x=Math.atan2(f,h),this._z=Math.atan2(c,s)):(this._x=0,this._z=Math.atan2(-r,d));break;case"YZX":this._z=Math.asin(fe(c,-1,1)),Math.abs(c)<.9999999?(this._x=Math.atan2(-l,d),this._y=Math.atan2(-u,s)):(this._x=0,this._y=Math.atan2(a,h));break;case"XZY":this._z=Math.asin(-fe(r,-1,1)),Math.abs(r)<.9999999?(this._x=Math.atan2(f,d),this._y=Math.atan2(a,s)):(this._x=Math.atan2(-l,h),this._y=0);break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+e)}return this._order=e,n===!0&&this._onChangeCallback(),this}setFromQuaternion(t,e,n){return Mc.makeRotationFromQuaternion(t),this.setFromRotationMatrix(Mc,e,n)}setFromVector3(t,e=this._order){return this.set(t.x,t.y,t.z,e)}reorder(t){return Sc.setFromEuler(this),this.setFromQuaternion(Sc,t)}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._order===this._order}fromArray(t){return this._x=t[0],this._y=t[1],this._z=t[2],t[3]!==void 0&&(this._order=t[3]),this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._order,t}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}}Ge.DEFAULT_ORDER="XYZ";class Ql{constructor(){this.mask=1}set(t){this.mask=(1<<t|0)>>>0}enable(t){this.mask|=1<<t|0}enableAll(){this.mask=-1}toggle(t){this.mask^=1<<t|0}disable(t){this.mask&=~(1<<t|0)}disableAll(){this.mask=0}test(t){return(this.mask&t.mask)!==0}isEnabled(t){return(this.mask&(1<<t|0))!==0}}let Hd=0;const yc=new C,ji=new De,oi=new Vt,us=new C,Uo=new C,Gd=new C,Wd=new De,wc=new C(1,0,0),bc=new C(0,1,0),Ec=new C(0,0,1),Tc={type:"added"},Vd={type:"removed"},Qi={type:"childadded",child:null},Sr={type:"childremoved",child:null};class Ae extends Ro{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:Hd++}),this.uuid=ui(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=Ae.DEFAULT_UP.clone();const t=new C,e=new Ge,n=new De,o=new C(1,1,1);function s(){n.setFromEuler(e,!1)}function r(){e.setFromQuaternion(n,void 0,!1)}e._onChange(s),n._onChange(r),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:e},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:o},modelViewMatrix:{value:new Vt},normalMatrix:{value:new de}}),this.matrix=new Vt,this.matrixWorld=new Vt,this.matrixAutoUpdate=Ae.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=Ae.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new Ql,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(t){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(t),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(t){return this.quaternion.premultiply(t),this}setRotationFromAxisAngle(t,e){this.quaternion.setFromAxisAngle(t,e)}setRotationFromEuler(t){this.quaternion.setFromEuler(t,!0)}setRotationFromMatrix(t){this.quaternion.setFromRotationMatrix(t)}setRotationFromQuaternion(t){this.quaternion.copy(t)}rotateOnAxis(t,e){return ji.setFromAxisAngle(t,e),this.quaternion.multiply(ji),this}rotateOnWorldAxis(t,e){return ji.setFromAxisAngle(t,e),this.quaternion.premultiply(ji),this}rotateX(t){return this.rotateOnAxis(wc,t)}rotateY(t){return this.rotateOnAxis(bc,t)}rotateZ(t){return this.rotateOnAxis(Ec,t)}translateOnAxis(t,e){return yc.copy(t).applyQuaternion(this.quaternion),this.position.add(yc.multiplyScalar(e)),this}translateX(t){return this.translateOnAxis(wc,t)}translateY(t){return this.translateOnAxis(bc,t)}translateZ(t){return this.translateOnAxis(Ec,t)}localToWorld(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(this.matrixWorld)}worldToLocal(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(oi.copy(this.matrixWorld).invert())}lookAt(t,e,n){t.isVector3?us.copy(t):us.set(t,e,n);const o=this.parent;this.updateWorldMatrix(!0,!1),Uo.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?oi.lookAt(Uo,us,this.up):oi.lookAt(us,Uo,this.up),this.quaternion.setFromRotationMatrix(oi),o&&(oi.extractRotation(o.matrixWorld),ji.setFromRotationMatrix(oi),this.quaternion.premultiply(ji.invert()))}add(t){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.add(arguments[e]);return this}return t===this?(console.error("THREE.Object3D.add: object can't be added as a child of itself.",t),this):(t&&t.isObject3D?(t.removeFromParent(),t.parent=this,this.children.push(t),t.dispatchEvent(Tc),Qi.child=t,this.dispatchEvent(Qi),Qi.child=null):console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",t),this)}remove(t){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}const e=this.children.indexOf(t);return e!==-1&&(t.parent=null,this.children.splice(e,1),t.dispatchEvent(Vd),Sr.child=t,this.dispatchEvent(Sr),Sr.child=null),this}removeFromParent(){const t=this.parent;return t!==null&&t.remove(this),this}clear(){return this.remove(...this.children)}attach(t){return this.updateWorldMatrix(!0,!1),oi.copy(this.matrixWorld).invert(),t.parent!==null&&(t.parent.updateWorldMatrix(!0,!1),oi.multiply(t.parent.matrixWorld)),t.applyMatrix4(oi),t.removeFromParent(),t.parent=this,this.children.push(t),t.updateWorldMatrix(!1,!0),t.dispatchEvent(Tc),Qi.child=t,this.dispatchEvent(Qi),Qi.child=null,this}getObjectById(t){return this.getObjectByProperty("id",t)}getObjectByName(t){return this.getObjectByProperty("name",t)}getObjectByProperty(t,e){if(this[t]===e)return this;for(let n=0,o=this.children.length;n<o;n++){const r=this.children[n].getObjectByProperty(t,e);if(r!==void 0)return r}}getObjectsByProperty(t,e,n=[]){this[t]===e&&n.push(this);const o=this.children;for(let s=0,r=o.length;s<r;s++)o[s].getObjectsByProperty(t,e,n);return n}getWorldPosition(t){return this.updateWorldMatrix(!0,!1),t.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Uo,t,Gd),t}getWorldScale(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Uo,Wd,t),t}getWorldDirection(t){this.updateWorldMatrix(!0,!1);const e=this.matrixWorld.elements;return t.set(e[8],e[9],e[10]).normalize()}raycast(){}traverse(t){t(this);const e=this.children;for(let n=0,o=e.length;n<o;n++)e[n].traverse(t)}traverseVisible(t){if(this.visible===!1)return;t(this);const e=this.children;for(let n=0,o=e.length;n<o;n++)e[n].traverseVisible(t)}traverseAncestors(t){const e=this.parent;e!==null&&(t(e),e.traverseAncestors(t))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(t){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||t)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,t=!0);const e=this.children;for(let n=0,o=e.length;n<o;n++)e[n].updateMatrixWorld(t)}updateWorldMatrix(t,e){const n=this.parent;if(t===!0&&n!==null&&n.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),e===!0){const o=this.children;for(let s=0,r=o.length;s<r;s++)o[s].updateWorldMatrix(!1,!0)}}toJSON(t){const e=t===void 0||typeof t=="string",n={};e&&(t={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.6,type:"Object",generator:"Object3D.toJSON"});const o={};o.uuid=this.uuid,o.type=this.type,this.name!==""&&(o.name=this.name),this.castShadow===!0&&(o.castShadow=!0),this.receiveShadow===!0&&(o.receiveShadow=!0),this.visible===!1&&(o.visible=!1),this.frustumCulled===!1&&(o.frustumCulled=!1),this.renderOrder!==0&&(o.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(o.userData=this.userData),o.layers=this.layers.mask,o.matrix=this.matrix.toArray(),o.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(o.matrixAutoUpdate=!1),this.isInstancedMesh&&(o.type="InstancedMesh",o.count=this.count,o.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(o.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(o.type="BatchedMesh",o.perObjectFrustumCulled=this.perObjectFrustumCulled,o.sortObjects=this.sortObjects,o.drawRanges=this._drawRanges,o.reservedRanges=this._reservedRanges,o.visibility=this._visibility,o.active=this._active,o.bounds=this._bounds.map(a=>({boxInitialized:a.boxInitialized,boxMin:a.box.min.toArray(),boxMax:a.box.max.toArray(),sphereInitialized:a.sphereInitialized,sphereRadius:a.sphere.radius,sphereCenter:a.sphere.center.toArray()})),o.maxInstanceCount=this._maxInstanceCount,o.maxVertexCount=this._maxVertexCount,o.maxIndexCount=this._maxIndexCount,o.geometryInitialized=this._geometryInitialized,o.geometryCount=this._geometryCount,o.matricesTexture=this._matricesTexture.toJSON(t),this._colorsTexture!==null&&(o.colorsTexture=this._colorsTexture.toJSON(t)),this.boundingSphere!==null&&(o.boundingSphere={center:o.boundingSphere.center.toArray(),radius:o.boundingSphere.radius}),this.boundingBox!==null&&(o.boundingBox={min:o.boundingBox.min.toArray(),max:o.boundingBox.max.toArray()}));function s(a,c){return a[c.uuid]===void 0&&(a[c.uuid]=c.toJSON(t)),c.uuid}if(this.isScene)this.background&&(this.background.isColor?o.background=this.background.toJSON():this.background.isTexture&&(o.background=this.background.toJSON(t).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(o.environment=this.environment.toJSON(t).uuid);else if(this.isMesh||this.isLine||this.isPoints){o.geometry=s(t.geometries,this.geometry);const a=this.geometry.parameters;if(a!==void 0&&a.shapes!==void 0){const c=a.shapes;if(Array.isArray(c))for(let d=0,l=c.length;d<l;d++){const u=c[d];s(t.shapes,u)}else s(t.shapes,c)}}if(this.isSkinnedMesh&&(o.bindMode=this.bindMode,o.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(s(t.skeletons,this.skeleton),o.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){const a=[];for(let c=0,d=this.material.length;c<d;c++)a.push(s(t.materials,this.material[c]));o.material=a}else o.material=s(t.materials,this.material);if(this.children.length>0){o.children=[];for(let a=0;a<this.children.length;a++)o.children.push(this.children[a].toJSON(t).object)}if(this.animations.length>0){o.animations=[];for(let a=0;a<this.animations.length;a++){const c=this.animations[a];o.animations.push(s(t.animations,c))}}if(e){const a=r(t.geometries),c=r(t.materials),d=r(t.textures),l=r(t.images),u=r(t.shapes),f=r(t.skeletons),h=r(t.animations),g=r(t.nodes);a.length>0&&(n.geometries=a),c.length>0&&(n.materials=c),d.length>0&&(n.textures=d),l.length>0&&(n.images=l),u.length>0&&(n.shapes=u),f.length>0&&(n.skeletons=f),h.length>0&&(n.animations=h),g.length>0&&(n.nodes=g)}return n.object=o,n;function r(a){const c=[];for(const d in a){const l=a[d];delete l.metadata,c.push(l)}return c}}clone(t){return new this.constructor().copy(this,t)}copy(t,e=!0){if(this.name=t.name,this.up.copy(t.up),this.position.copy(t.position),this.rotation.order=t.rotation.order,this.quaternion.copy(t.quaternion),this.scale.copy(t.scale),this.matrix.copy(t.matrix),this.matrixWorld.copy(t.matrixWorld),this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrixWorldAutoUpdate=t.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=t.matrixWorldNeedsUpdate,this.layers.mask=t.layers.mask,this.visible=t.visible,this.castShadow=t.castShadow,this.receiveShadow=t.receiveShadow,this.frustumCulled=t.frustumCulled,this.renderOrder=t.renderOrder,this.animations=t.animations.slice(),this.userData=JSON.parse(JSON.stringify(t.userData)),e===!0)for(let n=0;n<t.children.length;n++){const o=t.children[n];this.add(o.clone())}return this}}Ae.DEFAULT_UP=new C(0,1,0);Ae.DEFAULT_MATRIX_AUTO_UPDATE=!0;Ae.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;const Hn=new C,si=new C,yr=new C,ri=new C,to=new C,eo=new C,Ac=new C,wr=new C,br=new C,Er=new C,Tr=new be,Ar=new be,Rr=new be;class Nn{constructor(t=new C,e=new C,n=new C){this.a=t,this.b=e,this.c=n}static getNormal(t,e,n,o){o.subVectors(n,e),Hn.subVectors(t,e),o.cross(Hn);const s=o.lengthSq();return s>0?o.multiplyScalar(1/Math.sqrt(s)):o.set(0,0,0)}static getBarycoord(t,e,n,o,s){Hn.subVectors(o,e),si.subVectors(n,e),yr.subVectors(t,e);const r=Hn.dot(Hn),a=Hn.dot(si),c=Hn.dot(yr),d=si.dot(si),l=si.dot(yr),u=r*d-a*a;if(u===0)return s.set(0,0,0),null;const f=1/u,h=(d*c-a*l)*f,g=(r*l-a*c)*f;return s.set(1-h-g,g,h)}static containsPoint(t,e,n,o){return this.getBarycoord(t,e,n,o,ri)===null?!1:ri.x>=0&&ri.y>=0&&ri.x+ri.y<=1}static getInterpolation(t,e,n,o,s,r,a,c){return this.getBarycoord(t,e,n,o,ri)===null?(c.x=0,c.y=0,"z"in c&&(c.z=0),"w"in c&&(c.w=0),null):(c.setScalar(0),c.addScaledVector(s,ri.x),c.addScaledVector(r,ri.y),c.addScaledVector(a,ri.z),c)}static getInterpolatedAttribute(t,e,n,o,s,r){return Tr.setScalar(0),Ar.setScalar(0),Rr.setScalar(0),Tr.fromBufferAttribute(t,e),Ar.fromBufferAttribute(t,n),Rr.fromBufferAttribute(t,o),r.setScalar(0),r.addScaledVector(Tr,s.x),r.addScaledVector(Ar,s.y),r.addScaledVector(Rr,s.z),r}static isFrontFacing(t,e,n,o){return Hn.subVectors(n,e),si.subVectors(t,e),Hn.cross(si).dot(o)<0}set(t,e,n){return this.a.copy(t),this.b.copy(e),this.c.copy(n),this}setFromPointsAndIndices(t,e,n,o){return this.a.copy(t[e]),this.b.copy(t[n]),this.c.copy(t[o]),this}setFromAttributeAndIndices(t,e,n,o){return this.a.fromBufferAttribute(t,e),this.b.fromBufferAttribute(t,n),this.c.fromBufferAttribute(t,o),this}clone(){return new this.constructor().copy(this)}copy(t){return this.a.copy(t.a),this.b.copy(t.b),this.c.copy(t.c),this}getArea(){return Hn.subVectors(this.c,this.b),si.subVectors(this.a,this.b),Hn.cross(si).length()*.5}getMidpoint(t){return t.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return Nn.getNormal(this.a,this.b,this.c,t)}getPlane(t){return t.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,e){return Nn.getBarycoord(t,this.a,this.b,this.c,e)}getInterpolation(t,e,n,o,s){return Nn.getInterpolation(t,this.a,this.b,this.c,e,n,o,s)}containsPoint(t){return Nn.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return Nn.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(t){return t.intersectsTriangle(this)}closestPointToPoint(t,e){const n=this.a,o=this.b,s=this.c;let r,a;to.subVectors(o,n),eo.subVectors(s,n),wr.subVectors(t,n);const c=to.dot(wr),d=eo.dot(wr);if(c<=0&&d<=0)return e.copy(n);br.subVectors(t,o);const l=to.dot(br),u=eo.dot(br);if(l>=0&&u<=l)return e.copy(o);const f=c*u-l*d;if(f<=0&&c>=0&&l<=0)return r=c/(c-l),e.copy(n).addScaledVector(to,r);Er.subVectors(t,s);const h=to.dot(Er),g=eo.dot(Er);if(g>=0&&h<=g)return e.copy(s);const v=h*d-c*g;if(v<=0&&d>=0&&g<=0)return a=d/(d-g),e.copy(n).addScaledVector(eo,a);const m=l*g-h*u;if(m<=0&&u-l>=0&&h-g>=0)return Ac.subVectors(s,o),a=(u-l)/(u-l+(h-g)),e.copy(o).addScaledVector(Ac,a);const p=1/(m+v+f);return r=v*p,a=f*p,e.copy(n).addScaledVector(to,r).addScaledVector(eo,a)}equals(t){return t.a.equals(this.a)&&t.b.equals(this.b)&&t.c.equals(this.c)}}const tu={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},Mi={h:0,s:0,l:0},ds={h:0,s:0,l:0};function Cr(i,t,e){return e<0&&(e+=1),e>1&&(e-=1),e<1/6?i+(t-i)*6*e:e<1/2?t:e<2/3?i+(t-i)*6*(2/3-e):i}class Kt{constructor(t,e,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(t,e,n)}set(t,e,n){if(e===void 0&&n===void 0){const o=t;o&&o.isColor?this.copy(o):typeof o=="number"?this.setHex(o):typeof o=="string"&&this.setStyle(o)}else this.setRGB(t,e,n);return this}setScalar(t){return this.r=t,this.g=t,this.b=t,this}setHex(t,e=te){return t=Math.floor(t),this.r=(t>>16&255)/255,this.g=(t>>8&255)/255,this.b=(t&255)/255,_e.toWorkingColorSpace(this,e),this}setRGB(t,e,n,o=_e.workingColorSpace){return this.r=t,this.g=e,this.b=n,_e.toWorkingColorSpace(this,o),this}setHSL(t,e,n,o=_e.workingColorSpace){if(t=Qa(t,1),e=fe(e,0,1),n=fe(n,0,1),e===0)this.r=this.g=this.b=n;else{const s=n<=.5?n*(1+e):n+e-n*e,r=2*n-s;this.r=Cr(r,s,t+1/3),this.g=Cr(r,s,t),this.b=Cr(r,s,t-1/3)}return _e.toWorkingColorSpace(this,o),this}setStyle(t,e=te){function n(s){s!==void 0&&parseFloat(s)<1&&console.warn("THREE.Color: Alpha component of "+t+" will be ignored.")}let o;if(o=/^(\w+)\(([^\)]*)\)/.exec(t)){let s;const r=o[1],a=o[2];switch(r){case"rgb":case"rgba":if(s=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(s[4]),this.setRGB(Math.min(255,parseInt(s[1],10))/255,Math.min(255,parseInt(s[2],10))/255,Math.min(255,parseInt(s[3],10))/255,e);if(s=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(s[4]),this.setRGB(Math.min(100,parseInt(s[1],10))/100,Math.min(100,parseInt(s[2],10))/100,Math.min(100,parseInt(s[3],10))/100,e);break;case"hsl":case"hsla":if(s=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(s[4]),this.setHSL(parseFloat(s[1])/360,parseFloat(s[2])/100,parseFloat(s[3])/100,e);break;default:console.warn("THREE.Color: Unknown color model "+t)}}else if(o=/^\#([A-Fa-f\d]+)$/.exec(t)){const s=o[1],r=s.length;if(r===3)return this.setRGB(parseInt(s.charAt(0),16)/15,parseInt(s.charAt(1),16)/15,parseInt(s.charAt(2),16)/15,e);if(r===6)return this.setHex(parseInt(s,16),e);console.warn("THREE.Color: Invalid hex color "+t)}else if(t&&t.length>0)return this.setColorName(t,e);return this}setColorName(t,e=te){const n=tu[t.toLowerCase()];return n!==void 0?this.setHex(n,e):console.warn("THREE.Color: Unknown color "+t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(t){return this.r=t.r,this.g=t.g,this.b=t.b,this}copySRGBToLinear(t){return this.r=fi(t.r),this.g=fi(t.g),this.b=fi(t.b),this}copyLinearToSRGB(t){return this.r=xo(t.r),this.g=xo(t.g),this.b=xo(t.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(t=te){return _e.fromWorkingColorSpace(en.copy(this),t),Math.round(fe(en.r*255,0,255))*65536+Math.round(fe(en.g*255,0,255))*256+Math.round(fe(en.b*255,0,255))}getHexString(t=te){return("000000"+this.getHex(t).toString(16)).slice(-6)}getHSL(t,e=_e.workingColorSpace){_e.fromWorkingColorSpace(en.copy(this),e);const n=en.r,o=en.g,s=en.b,r=Math.max(n,o,s),a=Math.min(n,o,s);let c,d;const l=(a+r)/2;if(a===r)c=0,d=0;else{const u=r-a;switch(d=l<=.5?u/(r+a):u/(2-r-a),r){case n:c=(o-s)/u+(o<s?6:0);break;case o:c=(s-n)/u+2;break;case s:c=(n-o)/u+4;break}c/=6}return t.h=c,t.s=d,t.l=l,t}getRGB(t,e=_e.workingColorSpace){return _e.fromWorkingColorSpace(en.copy(this),e),t.r=en.r,t.g=en.g,t.b=en.b,t}getStyle(t=te){_e.fromWorkingColorSpace(en.copy(this),t);const e=en.r,n=en.g,o=en.b;return t!==te?`color(${t} ${e.toFixed(3)} ${n.toFixed(3)} ${o.toFixed(3)})`:`rgb(${Math.round(e*255)},${Math.round(n*255)},${Math.round(o*255)})`}offsetHSL(t,e,n){return this.getHSL(Mi),this.setHSL(Mi.h+t,Mi.s+e,Mi.l+n)}add(t){return this.r+=t.r,this.g+=t.g,this.b+=t.b,this}addColors(t,e){return this.r=t.r+e.r,this.g=t.g+e.g,this.b=t.b+e.b,this}addScalar(t){return this.r+=t,this.g+=t,this.b+=t,this}sub(t){return this.r=Math.max(0,this.r-t.r),this.g=Math.max(0,this.g-t.g),this.b=Math.max(0,this.b-t.b),this}multiply(t){return this.r*=t.r,this.g*=t.g,this.b*=t.b,this}multiplyScalar(t){return this.r*=t,this.g*=t,this.b*=t,this}lerp(t,e){return this.r+=(t.r-this.r)*e,this.g+=(t.g-this.g)*e,this.b+=(t.b-this.b)*e,this}lerpColors(t,e,n){return this.r=t.r+(e.r-t.r)*n,this.g=t.g+(e.g-t.g)*n,this.b=t.b+(e.b-t.b)*n,this}lerpHSL(t,e){this.getHSL(Mi),t.getHSL(ds);const n=Zo(Mi.h,ds.h,e),o=Zo(Mi.s,ds.s,e),s=Zo(Mi.l,ds.l,e);return this.setHSL(n,o,s),this}setFromVector3(t){return this.r=t.x,this.g=t.y,this.b=t.z,this}applyMatrix3(t){const e=this.r,n=this.g,o=this.b,s=t.elements;return this.r=s[0]*e+s[3]*n+s[6]*o,this.g=s[1]*e+s[4]*n+s[7]*o,this.b=s[2]*e+s[5]*n+s[8]*o,this}equals(t){return t.r===this.r&&t.g===this.g&&t.b===this.b}fromArray(t,e=0){return this.r=t[e],this.g=t[e+1],this.b=t[e+2],this}toArray(t=[],e=0){return t[e]=this.r,t[e+1]=this.g,t[e+2]=this.b,t}fromBufferAttribute(t,e){return this.r=t.getX(e),this.g=t.getY(e),this.b=t.getZ(e),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}}const en=new Kt;Kt.NAMES=tu;let Xd=0;class Vi extends Ro{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:Xd++}),this.uuid=ui(),this.name="",this.type="Material",this.blending=go,this.side=hi,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=Jr,this.blendDst=jr,this.blendEquation=Bi,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new Kt(0,0,0),this.blendAlpha=0,this.depthFunc=Mo,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=hc,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=qi,this.stencilZFail=qi,this.stencilZPass=qi,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(t){this._alphaTest>0!=t>0&&this.version++,this._alphaTest=t}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(t){if(t!==void 0)for(const e in t){const n=t[e];if(n===void 0){console.warn(`THREE.Material: parameter '${e}' has value of undefined.`);continue}const o=this[e];if(o===void 0){console.warn(`THREE.Material: '${e}' is not a property of THREE.${this.type}.`);continue}o&&o.isColor?o.set(n):o&&o.isVector3&&n&&n.isVector3?o.copy(n):this[e]=n}}toJSON(t){const e=t===void 0||typeof t=="string";e&&(t={textures:{},images:{}});const n={metadata:{version:4.6,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,this.name!==""&&(n.name=this.name),this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&this.emissiveIntensity!==1&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(t).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(t).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(t).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(n.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(t).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(t).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(t).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(t).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(t).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(t).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(t).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(t).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(t).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(t).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(t).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(t).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(t).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(t).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(t).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(t).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(t).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(t).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(t).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(t).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(t).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.shadowSide!==null&&(n.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),this.blending!==go&&(n.blending=this.blending),this.side!==hi&&(n.side=this.side),this.vertexColors===!0&&(n.vertexColors=!0),this.opacity<1&&(n.opacity=this.opacity),this.transparent===!0&&(n.transparent=!0),this.blendSrc!==Jr&&(n.blendSrc=this.blendSrc),this.blendDst!==jr&&(n.blendDst=this.blendDst),this.blendEquation!==Bi&&(n.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(n.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(n.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(n.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(n.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(n.blendAlpha=this.blendAlpha),this.depthFunc!==Mo&&(n.depthFunc=this.depthFunc),this.depthTest===!1&&(n.depthTest=this.depthTest),this.depthWrite===!1&&(n.depthWrite=this.depthWrite),this.colorWrite===!1&&(n.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(n.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==hc&&(n.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(n.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(n.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==qi&&(n.stencilFail=this.stencilFail),this.stencilZFail!==qi&&(n.stencilZFail=this.stencilZFail),this.stencilZPass!==qi&&(n.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(n.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(n.rotation=this.rotation),this.polygonOffset===!0&&(n.polygonOffset=!0),this.polygonOffsetFactor!==0&&(n.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(n.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(n.linewidth=this.linewidth),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.dithering===!0&&(n.dithering=!0),this.alphaTest>0&&(n.alphaTest=this.alphaTest),this.alphaHash===!0&&(n.alphaHash=!0),this.alphaToCoverage===!0&&(n.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(n.premultipliedAlpha=!0),this.forceSinglePass===!0&&(n.forceSinglePass=!0),this.wireframe===!0&&(n.wireframe=!0),this.wireframeLinewidth>1&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(n.flatShading=!0),this.visible===!1&&(n.visible=!1),this.toneMapped===!1&&(n.toneMapped=!1),this.fog===!1&&(n.fog=!1),Object.keys(this.userData).length>0&&(n.userData=this.userData);function o(s){const r=[];for(const a in s){const c=s[a];delete c.metadata,r.push(c)}return r}if(e){const s=o(t.textures),r=o(t.images);s.length>0&&(n.textures=s),r.length>0&&(n.images=r)}return n}clone(){return new this.constructor().copy(this)}copy(t){this.name=t.name,this.blending=t.blending,this.side=t.side,this.vertexColors=t.vertexColors,this.opacity=t.opacity,this.transparent=t.transparent,this.blendSrc=t.blendSrc,this.blendDst=t.blendDst,this.blendEquation=t.blendEquation,this.blendSrcAlpha=t.blendSrcAlpha,this.blendDstAlpha=t.blendDstAlpha,this.blendEquationAlpha=t.blendEquationAlpha,this.blendColor.copy(t.blendColor),this.blendAlpha=t.blendAlpha,this.depthFunc=t.depthFunc,this.depthTest=t.depthTest,this.depthWrite=t.depthWrite,this.stencilWriteMask=t.stencilWriteMask,this.stencilFunc=t.stencilFunc,this.stencilRef=t.stencilRef,this.stencilFuncMask=t.stencilFuncMask,this.stencilFail=t.stencilFail,this.stencilZFail=t.stencilZFail,this.stencilZPass=t.stencilZPass,this.stencilWrite=t.stencilWrite;const e=t.clippingPlanes;let n=null;if(e!==null){const o=e.length;n=new Array(o);for(let s=0;s!==o;++s)n[s]=e[s].clone()}return this.clippingPlanes=n,this.clipIntersection=t.clipIntersection,this.clipShadows=t.clipShadows,this.shadowSide=t.shadowSide,this.colorWrite=t.colorWrite,this.precision=t.precision,this.polygonOffset=t.polygonOffset,this.polygonOffsetFactor=t.polygonOffsetFactor,this.polygonOffsetUnits=t.polygonOffsetUnits,this.dithering=t.dithering,this.alphaTest=t.alphaTest,this.alphaHash=t.alphaHash,this.alphaToCoverage=t.alphaToCoverage,this.premultipliedAlpha=t.premultipliedAlpha,this.forceSinglePass=t.forceSinglePass,this.visible=t.visible,this.toneMapped=t.toneMapped,this.userData=JSON.parse(JSON.stringify(t.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(t){t===!0&&this.version++}onBuild(){console.warn("Material: onBuild() has been removed.")}}class To extends Vi{constructor(t){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new Kt(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Ge,this.combine=Fl,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.fog=t.fog,this}}const ci=qd();function qd(){const i=new ArrayBuffer(4),t=new Float32Array(i),e=new Uint32Array(i),n=new Uint32Array(512),o=new Uint32Array(512);for(let c=0;c<256;++c){const d=c-127;d<-27?(n[c]=0,n[c|256]=32768,o[c]=24,o[c|256]=24):d<-14?(n[c]=1024>>-d-14,n[c|256]=1024>>-d-14|32768,o[c]=-d-1,o[c|256]=-d-1):d<=15?(n[c]=d+15<<10,n[c|256]=d+15<<10|32768,o[c]=13,o[c|256]=13):d<128?(n[c]=31744,n[c|256]=64512,o[c]=24,o[c|256]=24):(n[c]=31744,n[c|256]=64512,o[c]=13,o[c|256]=13)}const s=new Uint32Array(2048),r=new Uint32Array(64),a=new Uint32Array(64);for(let c=1;c<1024;++c){let d=c<<13,l=0;for(;(d&8388608)===0;)d<<=1,l-=8388608;d&=-8388609,l+=947912704,s[c]=d|l}for(let c=1024;c<2048;++c)s[c]=939524096+(c-1024<<13);for(let c=1;c<31;++c)r[c]=c<<23;r[31]=1199570944,r[32]=2147483648;for(let c=33;c<63;++c)r[c]=2147483648+(c-32<<23);r[63]=3347054592;for(let c=1;c<64;++c)c!==32&&(a[c]=1024);return{floatView:t,uint32View:e,baseTable:n,shiftTable:o,mantissaTable:s,exponentTable:r,offsetTable:a}}function Yd(i){Math.abs(i)>65504&&console.warn("THREE.DataUtils.toHalfFloat(): Value out of range."),i=fe(i,-65504,65504),ci.floatView[0]=i;const t=ci.uint32View[0],e=t>>23&511;return ci.baseTable[e]+((t&8388607)>>ci.shiftTable[e])}function $d(i){const t=i>>10;return ci.uint32View[0]=ci.mantissaTable[ci.offsetTable[t]+(i&1023)]+ci.exponentTable[t],ci.floatView[0]}class Pr{static toHalfFloat(t){return Yd(t)}static fromHalfFloat(t){return $d(t)}}const ze=new C,fs=new Lt;let Zd=0;class Pe{constructor(t,e,n=!1){if(Array.isArray(t))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:Zd++}),this.name="",this.array=t,this.itemSize=e,this.count=t!==void 0?t.length/e:0,this.normalized=n,this.usage=Ua,this.updateRanges=[],this.gpuType=Zn,this.version=0}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.name=t.name,this.array=new t.array.constructor(t.array),this.itemSize=t.itemSize,this.count=t.count,this.normalized=t.normalized,this.usage=t.usage,this.gpuType=t.gpuType,this}copyAt(t,e,n){t*=this.itemSize,n*=e.itemSize;for(let o=0,s=this.itemSize;o<s;o++)this.array[t+o]=e.array[n+o];return this}copyArray(t){return this.array.set(t),this}applyMatrix3(t){if(this.itemSize===2)for(let e=0,n=this.count;e<n;e++)fs.fromBufferAttribute(this,e),fs.applyMatrix3(t),this.setXY(e,fs.x,fs.y);else if(this.itemSize===3)for(let e=0,n=this.count;e<n;e++)ze.fromBufferAttribute(this,e),ze.applyMatrix3(t),this.setXYZ(e,ze.x,ze.y,ze.z);return this}applyMatrix4(t){for(let e=0,n=this.count;e<n;e++)ze.fromBufferAttribute(this,e),ze.applyMatrix4(t),this.setXYZ(e,ze.x,ze.y,ze.z);return this}applyNormalMatrix(t){for(let e=0,n=this.count;e<n;e++)ze.fromBufferAttribute(this,e),ze.applyNormalMatrix(t),this.setXYZ(e,ze.x,ze.y,ze.z);return this}transformDirection(t){for(let e=0,n=this.count;e<n;e++)ze.fromBufferAttribute(this,e),ze.transformDirection(t),this.setXYZ(e,ze.x,ze.y,ze.z);return this}set(t,e=0){return this.array.set(t,e),this}getComponent(t,e){let n=this.array[t*this.itemSize+e];return this.normalized&&(n=Gn(n,this.array)),n}setComponent(t,e,n){return this.normalized&&(n=Ee(n,this.array)),this.array[t*this.itemSize+e]=n,this}getX(t){let e=this.array[t*this.itemSize];return this.normalized&&(e=Gn(e,this.array)),e}setX(t,e){return this.normalized&&(e=Ee(e,this.array)),this.array[t*this.itemSize]=e,this}getY(t){let e=this.array[t*this.itemSize+1];return this.normalized&&(e=Gn(e,this.array)),e}setY(t,e){return this.normalized&&(e=Ee(e,this.array)),this.array[t*this.itemSize+1]=e,this}getZ(t){let e=this.array[t*this.itemSize+2];return this.normalized&&(e=Gn(e,this.array)),e}setZ(t,e){return this.normalized&&(e=Ee(e,this.array)),this.array[t*this.itemSize+2]=e,this}getW(t){let e=this.array[t*this.itemSize+3];return this.normalized&&(e=Gn(e,this.array)),e}setW(t,e){return this.normalized&&(e=Ee(e,this.array)),this.array[t*this.itemSize+3]=e,this}setXY(t,e,n){return t*=this.itemSize,this.normalized&&(e=Ee(e,this.array),n=Ee(n,this.array)),this.array[t+0]=e,this.array[t+1]=n,this}setXYZ(t,e,n,o){return t*=this.itemSize,this.normalized&&(e=Ee(e,this.array),n=Ee(n,this.array),o=Ee(o,this.array)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=o,this}setXYZW(t,e,n,o,s){return t*=this.itemSize,this.normalized&&(e=Ee(e,this.array),n=Ee(n,this.array),o=Ee(o,this.array),s=Ee(s,this.array)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=o,this.array[t+3]=s,this}onUpload(t){return this.onUploadCallback=t,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){const t={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(t.name=this.name),this.usage!==Ua&&(t.usage=this.usage),t}}class eu extends Pe{constructor(t,e,n){super(new Uint16Array(t),e,n)}}class nu extends Pe{constructor(t,e,n){super(new Uint32Array(t),e,n)}}class ee extends Pe{constructor(t,e,n){super(new Float32Array(t),e,n)}}let Kd=0;const Ln=new Vt,Lr=new Ae,no=new C,En=new Wi,Fo=new Wi,$e=new C;class Se extends Ro{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:Kd++}),this.uuid=ui(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(t){return Array.isArray(t)?this.index=new(Kl(t)?nu:eu)(t,1):this.index=t,this}setIndirect(t){return this.indirect=t,this}getIndirect(){return this.indirect}getAttribute(t){return this.attributes[t]}setAttribute(t,e){return this.attributes[t]=e,this}deleteAttribute(t){return delete this.attributes[t],this}hasAttribute(t){return this.attributes[t]!==void 0}addGroup(t,e,n=0){this.groups.push({start:t,count:e,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(t,e){this.drawRange.start=t,this.drawRange.count=e}applyMatrix4(t){const e=this.attributes.position;e!==void 0&&(e.applyMatrix4(t),e.needsUpdate=!0);const n=this.attributes.normal;if(n!==void 0){const s=new de().getNormalMatrix(t);n.applyNormalMatrix(s),n.needsUpdate=!0}const o=this.attributes.tangent;return o!==void 0&&(o.transformDirection(t),o.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(t){return Ln.makeRotationFromQuaternion(t),this.applyMatrix4(Ln),this}rotateX(t){return Ln.makeRotationX(t),this.applyMatrix4(Ln),this}rotateY(t){return Ln.makeRotationY(t),this.applyMatrix4(Ln),this}rotateZ(t){return Ln.makeRotationZ(t),this.applyMatrix4(Ln),this}translate(t,e,n){return Ln.makeTranslation(t,e,n),this.applyMatrix4(Ln),this}scale(t,e,n){return Ln.makeScale(t,e,n),this.applyMatrix4(Ln),this}lookAt(t){return Lr.lookAt(t),Lr.updateMatrix(),this.applyMatrix4(Lr.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(no).negate(),this.translate(no.x,no.y,no.z),this}setFromPoints(t){const e=this.getAttribute("position");if(e===void 0){const n=[];for(let o=0,s=t.length;o<s;o++){const r=t[o];n.push(r.x,r.y,r.z||0)}this.setAttribute("position",new ee(n,3))}else{const n=Math.min(t.length,e.count);for(let o=0;o<n;o++){const s=t[o];e.setXYZ(o,s.x,s.y,s.z||0)}t.length>e.count&&console.warn("THREE.BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),e.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new Wi);const t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new C(-1/0,-1/0,-1/0),new C(1/0,1/0,1/0));return}if(t!==void 0){if(this.boundingBox.setFromBufferAttribute(t),e)for(let n=0,o=e.length;n<o;n++){const s=e[n];En.setFromBufferAttribute(s),this.morphTargetsRelative?($e.addVectors(this.boundingBox.min,En.min),this.boundingBox.expandByPoint($e),$e.addVectors(this.boundingBox.max,En.max),this.boundingBox.expandByPoint($e)):(this.boundingBox.expandByPoint(En.min),this.boundingBox.expandByPoint(En.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new Co);const t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new C,1/0);return}if(t){const n=this.boundingSphere.center;if(En.setFromBufferAttribute(t),e)for(let s=0,r=e.length;s<r;s++){const a=e[s];Fo.setFromBufferAttribute(a),this.morphTargetsRelative?($e.addVectors(En.min,Fo.min),En.expandByPoint($e),$e.addVectors(En.max,Fo.max),En.expandByPoint($e)):(En.expandByPoint(Fo.min),En.expandByPoint(Fo.max))}En.getCenter(n);let o=0;for(let s=0,r=t.count;s<r;s++)$e.fromBufferAttribute(t,s),o=Math.max(o,n.distanceToSquared($e));if(e)for(let s=0,r=e.length;s<r;s++){const a=e[s],c=this.morphTargetsRelative;for(let d=0,l=a.count;d<l;d++)$e.fromBufferAttribute(a,d),c&&(no.fromBufferAttribute(t,d),$e.add(no)),o=Math.max(o,n.distanceToSquared($e))}this.boundingSphere.radius=Math.sqrt(o),isNaN(this.boundingSphere.radius)&&console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){const t=this.index,e=this.attributes;if(t===null||e.position===void 0||e.normal===void 0||e.uv===void 0){console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}const n=e.position,o=e.normal,s=e.uv;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new Pe(new Float32Array(4*n.count),4));const r=this.getAttribute("tangent"),a=[],c=[];for(let R=0;R<n.count;R++)a[R]=new C,c[R]=new C;const d=new C,l=new C,u=new C,f=new Lt,h=new Lt,g=new Lt,v=new C,m=new C;function p(R,b,_){d.fromBufferAttribute(n,R),l.fromBufferAttribute(n,b),u.fromBufferAttribute(n,_),f.fromBufferAttribute(s,R),h.fromBufferAttribute(s,b),g.fromBufferAttribute(s,_),l.sub(d),u.sub(d),h.sub(f),g.sub(f);const w=1/(h.x*g.y-g.x*h.y);isFinite(w)&&(v.copy(l).multiplyScalar(g.y).addScaledVector(u,-h.y).multiplyScalar(w),m.copy(u).multiplyScalar(h.x).addScaledVector(l,-g.x).multiplyScalar(w),a[R].add(v),a[b].add(v),a[_].add(v),c[R].add(m),c[b].add(m),c[_].add(m))}let S=this.groups;S.length===0&&(S=[{start:0,count:t.count}]);for(let R=0,b=S.length;R<b;++R){const _=S[R],w=_.start,D=_.count;for(let L=w,O=w+D;L<O;L+=3)p(t.getX(L+0),t.getX(L+1),t.getX(L+2))}const M=new C,x=new C,T=new C,y=new C;function E(R){T.fromBufferAttribute(o,R),y.copy(T);const b=a[R];M.copy(b),M.sub(T.multiplyScalar(T.dot(b))).normalize(),x.crossVectors(y,b);const w=x.dot(c[R])<0?-1:1;r.setXYZW(R,M.x,M.y,M.z,w)}for(let R=0,b=S.length;R<b;++R){const _=S[R],w=_.start,D=_.count;for(let L=w,O=w+D;L<O;L+=3)E(t.getX(L+0)),E(t.getX(L+1)),E(t.getX(L+2))}}computeVertexNormals(){const t=this.index,e=this.getAttribute("position");if(e!==void 0){let n=this.getAttribute("normal");if(n===void 0)n=new Pe(new Float32Array(e.count*3),3),this.setAttribute("normal",n);else for(let f=0,h=n.count;f<h;f++)n.setXYZ(f,0,0,0);const o=new C,s=new C,r=new C,a=new C,c=new C,d=new C,l=new C,u=new C;if(t)for(let f=0,h=t.count;f<h;f+=3){const g=t.getX(f+0),v=t.getX(f+1),m=t.getX(f+2);o.fromBufferAttribute(e,g),s.fromBufferAttribute(e,v),r.fromBufferAttribute(e,m),l.subVectors(r,s),u.subVectors(o,s),l.cross(u),a.fromBufferAttribute(n,g),c.fromBufferAttribute(n,v),d.fromBufferAttribute(n,m),a.add(l),c.add(l),d.add(l),n.setXYZ(g,a.x,a.y,a.z),n.setXYZ(v,c.x,c.y,c.z),n.setXYZ(m,d.x,d.y,d.z)}else for(let f=0,h=e.count;f<h;f+=3)o.fromBufferAttribute(e,f+0),s.fromBufferAttribute(e,f+1),r.fromBufferAttribute(e,f+2),l.subVectors(r,s),u.subVectors(o,s),l.cross(u),n.setXYZ(f+0,l.x,l.y,l.z),n.setXYZ(f+1,l.x,l.y,l.z),n.setXYZ(f+2,l.x,l.y,l.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){const t=this.attributes.normal;for(let e=0,n=t.count;e<n;e++)$e.fromBufferAttribute(t,e),$e.normalize(),t.setXYZ(e,$e.x,$e.y,$e.z)}toNonIndexed(){function t(a,c){const d=a.array,l=a.itemSize,u=a.normalized,f=new d.constructor(c.length*l);let h=0,g=0;for(let v=0,m=c.length;v<m;v++){a.isInterleavedBufferAttribute?h=c[v]*a.data.stride+a.offset:h=c[v]*l;for(let p=0;p<l;p++)f[g++]=d[h++]}return new Pe(f,l,u)}if(this.index===null)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;const e=new Se,n=this.index.array,o=this.attributes;for(const a in o){const c=o[a],d=t(c,n);e.setAttribute(a,d)}const s=this.morphAttributes;for(const a in s){const c=[],d=s[a];for(let l=0,u=d.length;l<u;l++){const f=d[l],h=t(f,n);c.push(h)}e.morphAttributes[a]=c}e.morphTargetsRelative=this.morphTargetsRelative;const r=this.groups;for(let a=0,c=r.length;a<c;a++){const d=r[a];e.addGroup(d.start,d.count,d.materialIndex)}return e}toJSON(){const t={metadata:{version:4.6,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(t.uuid=this.uuid,t.type=this.type,this.name!==""&&(t.name=this.name),Object.keys(this.userData).length>0&&(t.userData=this.userData),this.parameters!==void 0){const c=this.parameters;for(const d in c)c[d]!==void 0&&(t[d]=c[d]);return t}t.data={attributes:{}};const e=this.index;e!==null&&(t.data.index={type:e.array.constructor.name,array:Array.prototype.slice.call(e.array)});const n=this.attributes;for(const c in n){const d=n[c];t.data.attributes[c]=d.toJSON(t.data)}const o={};let s=!1;for(const c in this.morphAttributes){const d=this.morphAttributes[c],l=[];for(let u=0,f=d.length;u<f;u++){const h=d[u];l.push(h.toJSON(t.data))}l.length>0&&(o[c]=l,s=!0)}s&&(t.data.morphAttributes=o,t.data.morphTargetsRelative=this.morphTargetsRelative);const r=this.groups;r.length>0&&(t.data.groups=JSON.parse(JSON.stringify(r)));const a=this.boundingSphere;return a!==null&&(t.data.boundingSphere={center:a.center.toArray(),radius:a.radius}),t}clone(){return new this.constructor().copy(this)}copy(t){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;const e={};this.name=t.name;const n=t.index;n!==null&&this.setIndex(n.clone(e));const o=t.attributes;for(const d in o){const l=o[d];this.setAttribute(d,l.clone(e))}const s=t.morphAttributes;for(const d in s){const l=[],u=s[d];for(let f=0,h=u.length;f<h;f++)l.push(u[f].clone(e));this.morphAttributes[d]=l}this.morphTargetsRelative=t.morphTargetsRelative;const r=t.groups;for(let d=0,l=r.length;d<l;d++){const u=r[d];this.addGroup(u.start,u.count,u.materialIndex)}const a=t.boundingBox;a!==null&&(this.boundingBox=a.clone());const c=t.boundingSphere;return c!==null&&(this.boundingSphere=c.clone()),this.drawRange.start=t.drawRange.start,this.drawRange.count=t.drawRange.count,this.userData=t.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}}const Rc=new Vt,Ci=new jl,hs=new Co,Cc=new C,ps=new C,ms=new C,gs=new C,Dr=new C,vs=new C,Pc=new C,xs=new C;class et extends Ae{constructor(t=new Se,e=new To){super(),this.isMesh=!0,this.type="Mesh",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=t.morphTargetInfluences.slice()),t.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary)),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}updateMorphTargets(){const e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){const o=e[n[0]];if(o!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let s=0,r=o.length;s<r;s++){const a=o[s].name||String(s);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=s}}}}getVertexPosition(t,e){const n=this.geometry,o=n.attributes.position,s=n.morphAttributes.position,r=n.morphTargetsRelative;e.fromBufferAttribute(o,t);const a=this.morphTargetInfluences;if(s&&a){vs.set(0,0,0);for(let c=0,d=s.length;c<d;c++){const l=a[c],u=s[c];l!==0&&(Dr.fromBufferAttribute(u,t),r?vs.addScaledVector(Dr,l):vs.addScaledVector(Dr.sub(e),l))}e.add(vs)}return e}raycast(t,e){const n=this.geometry,o=this.material,s=this.matrixWorld;o!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),hs.copy(n.boundingSphere),hs.applyMatrix4(s),Ci.copy(t.ray).recast(t.near),!(hs.containsPoint(Ci.origin)===!1&&(Ci.intersectSphere(hs,Cc)===null||Ci.origin.distanceToSquared(Cc)>(t.far-t.near)**2))&&(Rc.copy(s).invert(),Ci.copy(t.ray).applyMatrix4(Rc),!(n.boundingBox!==null&&Ci.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(t,e,Ci)))}_computeIntersections(t,e,n){let o;const s=this.geometry,r=this.material,a=s.index,c=s.attributes.position,d=s.attributes.uv,l=s.attributes.uv1,u=s.attributes.normal,f=s.groups,h=s.drawRange;if(a!==null)if(Array.isArray(r))for(let g=0,v=f.length;g<v;g++){const m=f[g],p=r[m.materialIndex],S=Math.max(m.start,h.start),M=Math.min(a.count,Math.min(m.start+m.count,h.start+h.count));for(let x=S,T=M;x<T;x+=3){const y=a.getX(x),E=a.getX(x+1),R=a.getX(x+2);o=_s(this,p,t,n,d,l,u,y,E,R),o&&(o.faceIndex=Math.floor(x/3),o.face.materialIndex=m.materialIndex,e.push(o))}}else{const g=Math.max(0,h.start),v=Math.min(a.count,h.start+h.count);for(let m=g,p=v;m<p;m+=3){const S=a.getX(m),M=a.getX(m+1),x=a.getX(m+2);o=_s(this,r,t,n,d,l,u,S,M,x),o&&(o.faceIndex=Math.floor(m/3),e.push(o))}}else if(c!==void 0)if(Array.isArray(r))for(let g=0,v=f.length;g<v;g++){const m=f[g],p=r[m.materialIndex],S=Math.max(m.start,h.start),M=Math.min(c.count,Math.min(m.start+m.count,h.start+h.count));for(let x=S,T=M;x<T;x+=3){const y=x,E=x+1,R=x+2;o=_s(this,p,t,n,d,l,u,y,E,R),o&&(o.faceIndex=Math.floor(x/3),o.face.materialIndex=m.materialIndex,e.push(o))}}else{const g=Math.max(0,h.start),v=Math.min(c.count,h.start+h.count);for(let m=g,p=v;m<p;m+=3){const S=m,M=m+1,x=m+2;o=_s(this,r,t,n,d,l,u,S,M,x),o&&(o.faceIndex=Math.floor(m/3),e.push(o))}}}}function Jd(i,t,e,n,o,s,r,a){let c;if(t.side===cn?c=n.intersectTriangle(r,s,o,!0,a):c=n.intersectTriangle(o,s,r,t.side===hi,a),c===null)return null;xs.copy(a),xs.applyMatrix4(i.matrixWorld);const d=e.ray.origin.distanceTo(xs);return d<e.near||d>e.far?null:{distance:d,point:xs.clone(),object:i}}function _s(i,t,e,n,o,s,r,a,c,d){i.getVertexPosition(a,ps),i.getVertexPosition(c,ms),i.getVertexPosition(d,gs);const l=Jd(i,t,e,n,ps,ms,gs,Pc);if(l){const u=new C;Nn.getBarycoord(Pc,ps,ms,gs,u),o&&(l.uv=Nn.getInterpolatedAttribute(o,a,c,d,u,new Lt)),s&&(l.uv1=Nn.getInterpolatedAttribute(s,a,c,d,u,new Lt)),r&&(l.normal=Nn.getInterpolatedAttribute(r,a,c,d,u,new C),l.normal.dot(n.direction)>0&&l.normal.multiplyScalar(-1));const f={a,b:c,c:d,normal:new C,materialIndex:0};Nn.getNormal(ps,ms,gs,f.normal),l.face=f,l.barycoord=u}return l}class Ot extends Se{constructor(t=1,e=1,n=1,o=1,s=1,r=1){super(),this.type="BoxGeometry",this.parameters={width:t,height:e,depth:n,widthSegments:o,heightSegments:s,depthSegments:r};const a=this;o=Math.floor(o),s=Math.floor(s),r=Math.floor(r);const c=[],d=[],l=[],u=[];let f=0,h=0;g("z","y","x",-1,-1,n,e,t,r,s,0),g("z","y","x",1,-1,n,e,-t,r,s,1),g("x","z","y",1,1,t,n,e,o,r,2),g("x","z","y",1,-1,t,n,-e,o,r,3),g("x","y","z",1,-1,t,e,n,o,s,4),g("x","y","z",-1,-1,t,e,-n,o,s,5),this.setIndex(c),this.setAttribute("position",new ee(d,3)),this.setAttribute("normal",new ee(l,3)),this.setAttribute("uv",new ee(u,2));function g(v,m,p,S,M,x,T,y,E,R,b){const _=x/E,w=T/R,D=x/2,L=T/2,O=y/2,X=E+1,B=R+1;let H=0,N=0;const V=new C;for(let Y=0;Y<B;Y++){const Q=Y*w-L;for(let j=0;j<X;j++){const nt=j*_-D;V[v]=nt*S,V[m]=Q*M,V[p]=O,d.push(V.x,V.y,V.z),V[v]=0,V[m]=0,V[p]=y>0?1:-1,l.push(V.x,V.y,V.z),u.push(j/E),u.push(1-Y/R),H+=1}}for(let Y=0;Y<R;Y++)for(let Q=0;Q<E;Q++){const j=f+Q+X*Y,nt=f+Q+X*(Y+1),A=f+(Q+1)+X*(Y+1),F=f+(Q+1)+X*Y;c.push(j,nt,F),c.push(nt,A,F),N+=6}a.addGroup(h,N,b),h+=N,f+=H}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new Ot(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}}function Ao(i){const t={};for(const e in i){t[e]={};for(const n in i[e]){const o=i[e][n];o&&(o.isColor||o.isMatrix3||o.isMatrix4||o.isVector2||o.isVector3||o.isVector4||o.isTexture||o.isQuaternion)?o.isRenderTargetTexture?(console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),t[e][n]=null):t[e][n]=o.clone():Array.isArray(o)?t[e][n]=o.slice():t[e][n]=o}}return t}function hn(i){const t={};for(let e=0;e<i.length;e++){const n=Ao(i[e]);for(const o in n)t[o]=n[o]}return t}function jd(i){const t=[];for(let e=0;e<i.length;e++)t.push(i[e].clone());return t}function iu(i){const t=i.getRenderTarget();return t===null?i.outputColorSpace:t.isXRRenderTarget===!0?t.texture.colorSpace:_e.workingColorSpace}const Qd={clone:Ao,merge:hn};var tf=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,ef=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`;class rn extends Vi{constructor(t){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=tf,this.fragmentShader=ef,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,t!==void 0&&this.setValues(t)}copy(t){return super.copy(t),this.fragmentShader=t.fragmentShader,this.vertexShader=t.vertexShader,this.uniforms=Ao(t.uniforms),this.uniformsGroups=jd(t.uniformsGroups),this.defines=Object.assign({},t.defines),this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.fog=t.fog,this.lights=t.lights,this.clipping=t.clipping,this.extensions=Object.assign({},t.extensions),this.glslVersion=t.glslVersion,this}toJSON(t){const e=super.toJSON(t);e.glslVersion=this.glslVersion,e.uniforms={};for(const o in this.uniforms){const r=this.uniforms[o].value;r&&r.isTexture?e.uniforms[o]={type:"t",value:r.toJSON(t).uuid}:r&&r.isColor?e.uniforms[o]={type:"c",value:r.getHex()}:r&&r.isVector2?e.uniforms[o]={type:"v2",value:r.toArray()}:r&&r.isVector3?e.uniforms[o]={type:"v3",value:r.toArray()}:r&&r.isVector4?e.uniforms[o]={type:"v4",value:r.toArray()}:r&&r.isMatrix3?e.uniforms[o]={type:"m3",value:r.toArray()}:r&&r.isMatrix4?e.uniforms[o]={type:"m4",value:r.toArray()}:e.uniforms[o]={value:r}}Object.keys(this.defines).length>0&&(e.defines=this.defines),e.vertexShader=this.vertexShader,e.fragmentShader=this.fragmentShader,e.lights=this.lights,e.clipping=this.clipping;const n={};for(const o in this.extensions)this.extensions[o]===!0&&(n[o]=!0);return Object.keys(n).length>0&&(e.extensions=n),e}}class ou extends Ae{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new Vt,this.projectionMatrix=new Vt,this.projectionMatrixInverse=new Vt,this.coordinateSystem=Kn}copy(t,e){return super.copy(t,e),this.matrixWorldInverse.copy(t.matrixWorldInverse),this.projectionMatrix.copy(t.projectionMatrix),this.projectionMatrixInverse.copy(t.projectionMatrixInverse),this.coordinateSystem=t.coordinateSystem,this}getWorldDirection(t){return super.getWorldDirection(t).negate()}updateMatrixWorld(t){super.updateMatrixWorld(t),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(t,e){super.updateWorldMatrix(t,e),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}}const Si=new C,Lc=new Lt,Dc=new Lt;class pn extends ou{constructor(t=50,e=1,n=.1,o=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=t,this.zoom=1,this.near=n,this.far=o,this.focus=10,this.aspect=e,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.fov=t.fov,this.zoom=t.zoom,this.near=t.near,this.far=t.far,this.focus=t.focus,this.aspect=t.aspect,this.view=t.view===null?null:Object.assign({},t.view),this.filmGauge=t.filmGauge,this.filmOffset=t.filmOffset,this}setFocalLength(t){const e=.5*this.getFilmHeight()/t;this.fov=Eo*2*Math.atan(e),this.updateProjectionMatrix()}getFocalLength(){const t=Math.tan($o*.5*this.fov);return .5*this.getFilmHeight()/t}getEffectiveFOV(){return Eo*2*Math.atan(Math.tan($o*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(t,e,n){Si.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),e.set(Si.x,Si.y).multiplyScalar(-t/Si.z),Si.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(Si.x,Si.y).multiplyScalar(-t/Si.z)}getViewSize(t,e){return this.getViewBounds(t,Lc,Dc),e.subVectors(Dc,Lc)}setViewOffset(t,e,n,o,s,r){this.aspect=t/e,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=o,this.view.width=s,this.view.height=r,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const t=this.near;let e=t*Math.tan($o*.5*this.fov)/this.zoom,n=2*e,o=this.aspect*n,s=-.5*o;const r=this.view;if(this.view!==null&&this.view.enabled){const c=r.fullWidth,d=r.fullHeight;s+=r.offsetX*o/c,e-=r.offsetY*n/d,o*=r.width/c,n*=r.height/d}const a=this.filmOffset;a!==0&&(s+=t*a/this.getFilmWidth()),this.projectionMatrix.makePerspective(s,s+o,e,e-n,t,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){const e=super.toJSON(t);return e.object.fov=this.fov,e.object.zoom=this.zoom,e.object.near=this.near,e.object.far=this.far,e.object.focus=this.focus,e.object.aspect=this.aspect,this.view!==null&&(e.object.view=Object.assign({},this.view)),e.object.filmGauge=this.filmGauge,e.object.filmOffset=this.filmOffset,e}}const io=-90,oo=1;class Ks extends Ae{constructor(t,e,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;const o=new pn(io,oo,t,e);o.layers=this.layers,this.add(o);const s=new pn(io,oo,t,e);s.layers=this.layers,this.add(s);const r=new pn(io,oo,t,e);r.layers=this.layers,this.add(r);const a=new pn(io,oo,t,e);a.layers=this.layers,this.add(a);const c=new pn(io,oo,t,e);c.layers=this.layers,this.add(c);const d=new pn(io,oo,t,e);d.layers=this.layers,this.add(d)}updateCoordinateSystem(){const t=this.coordinateSystem,e=this.children.concat(),[n,o,s,r,a,c]=e;for(const d of e)this.remove(d);if(t===Kn)n.up.set(0,1,0),n.lookAt(1,0,0),o.up.set(0,1,0),o.lookAt(-1,0,0),s.up.set(0,0,-1),s.lookAt(0,1,0),r.up.set(0,0,1),r.lookAt(0,-1,0),a.up.set(0,1,0),a.lookAt(0,0,1),c.up.set(0,1,0),c.lookAt(0,0,-1);else if(t===$s)n.up.set(0,-1,0),n.lookAt(-1,0,0),o.up.set(0,-1,0),o.lookAt(1,0,0),s.up.set(0,0,1),s.lookAt(0,1,0),r.up.set(0,0,-1),r.lookAt(0,-1,0),a.up.set(0,-1,0),a.lookAt(0,0,1),c.up.set(0,-1,0),c.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+t);for(const d of e)this.add(d),d.updateMatrixWorld()}update(t,e){this.parent===null&&this.updateMatrixWorld();const{renderTarget:n,activeMipmapLevel:o}=this;this.coordinateSystem!==t.coordinateSystem&&(this.coordinateSystem=t.coordinateSystem,this.updateCoordinateSystem());const[s,r,a,c,d,l]=this.children,u=t.getRenderTarget(),f=t.getActiveCubeFace(),h=t.getActiveMipmapLevel(),g=t.xr.enabled;t.xr.enabled=!1;const v=n.texture.generateMipmaps;n.texture.generateMipmaps=!1,t.setRenderTarget(n,0,o),t.render(e,s),t.setRenderTarget(n,1,o),t.render(e,r),t.setRenderTarget(n,2,o),t.render(e,a),t.setRenderTarget(n,3,o),t.render(e,c),t.setRenderTarget(n,4,o),t.render(e,d),n.texture.generateMipmaps=v,t.setRenderTarget(n,5,o),t.render(e,l),t.setRenderTarget(u,f,h),t.xr.enabled=g,n.texture.needsPMREMUpdate=!0}}class su extends ln{constructor(t,e,n,o,s,r,a,c,d,l){t=t!==void 0?t:[],e=e!==void 0?e:So,super(t,e,n,o,s,r,a,c,d,l),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(t){this.image=t}}class Js extends jn{constructor(t=1,e={}){super(t,t,e),this.isWebGLCubeRenderTarget=!0;const n={width:t,height:t,depth:1},o=[n,n,n,n,n,n];this.texture=new su(o,e.mapping,e.wrapS,e.wrapT,e.magFilter,e.minFilter,e.format,e.type,e.anisotropy,e.colorSpace),this.texture.isRenderTargetTexture=!0,this.texture.generateMipmaps=e.generateMipmaps!==void 0?e.generateMipmaps:!1,this.texture.minFilter=e.minFilter!==void 0?e.minFilter:Fe}fromEquirectangularTexture(t,e){this.texture.type=e.type,this.texture.colorSpace=e.colorSpace,this.texture.generateMipmaps=e.generateMipmaps,this.texture.minFilter=e.minFilter,this.texture.magFilter=e.magFilter;const n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},o=new Ot(5,5,5),s=new rn({name:"CubemapFromEquirect",uniforms:Ao(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:cn,blending:bi});s.uniforms.tEquirect.value=e;const r=new et(o,s),a=e.minFilter;return e.minFilter===li&&(e.minFilter=Fe),new Ks(1,10,this).update(t,r),e.minFilter=a,r.geometry.dispose(),r.material.dispose(),this}clear(t,e,n,o){const s=t.getRenderTarget();for(let r=0;r<6;r++)t.setRenderTarget(this,r),t.clear(e,n,o);t.setRenderTarget(s)}}class le extends Ae{constructor(){super(),this.isGroup=!0,this.type="Group"}}const nf={type:"move"};class Ir{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new le,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new le,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new C,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new C),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new le,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new C,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new C),this._grip}dispatchEvent(t){return this._targetRay!==null&&this._targetRay.dispatchEvent(t),this._grip!==null&&this._grip.dispatchEvent(t),this._hand!==null&&this._hand.dispatchEvent(t),this}connect(t){if(t&&t.hand){const e=this._hand;if(e)for(const n of t.hand.values())this._getHandJoint(e,n)}return this.dispatchEvent({type:"connected",data:t}),this}disconnect(t){return this.dispatchEvent({type:"disconnected",data:t}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(t,e,n){let o=null,s=null,r=null;const a=this._targetRay,c=this._grip,d=this._hand;if(t&&e.session.visibilityState!=="visible-blurred"){if(d&&t.hand){r=!0;for(const v of t.hand.values()){const m=e.getJointPose(v,n),p=this._getHandJoint(d,v);m!==null&&(p.matrix.fromArray(m.transform.matrix),p.matrix.decompose(p.position,p.rotation,p.scale),p.matrixWorldNeedsUpdate=!0,p.jointRadius=m.radius),p.visible=m!==null}const l=d.joints["index-finger-tip"],u=d.joints["thumb-tip"],f=l.position.distanceTo(u.position),h=.02,g=.005;d.inputState.pinching&&f>h+g?(d.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:t.handedness,target:this})):!d.inputState.pinching&&f<=h-g&&(d.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:t.handedness,target:this}))}else c!==null&&t.gripSpace&&(s=e.getPose(t.gripSpace,n),s!==null&&(c.matrix.fromArray(s.transform.matrix),c.matrix.decompose(c.position,c.rotation,c.scale),c.matrixWorldNeedsUpdate=!0,s.linearVelocity?(c.hasLinearVelocity=!0,c.linearVelocity.copy(s.linearVelocity)):c.hasLinearVelocity=!1,s.angularVelocity?(c.hasAngularVelocity=!0,c.angularVelocity.copy(s.angularVelocity)):c.hasAngularVelocity=!1));a!==null&&(o=e.getPose(t.targetRaySpace,n),o===null&&s!==null&&(o=s),o!==null&&(a.matrix.fromArray(o.transform.matrix),a.matrix.decompose(a.position,a.rotation,a.scale),a.matrixWorldNeedsUpdate=!0,o.linearVelocity?(a.hasLinearVelocity=!0,a.linearVelocity.copy(o.linearVelocity)):a.hasLinearVelocity=!1,o.angularVelocity?(a.hasAngularVelocity=!0,a.angularVelocity.copy(o.angularVelocity)):a.hasAngularVelocity=!1,this.dispatchEvent(nf)))}return a!==null&&(a.visible=o!==null),c!==null&&(c.visible=s!==null),d!==null&&(d.visible=r!==null),this}_getHandJoint(t,e){if(t.joints[e.jointName]===void 0){const n=new le;n.matrixAutoUpdate=!1,n.visible=!1,t.joints[e.jointName]=n,t.add(n)}return t.joints[e.jointName]}}class ec{constructor(t,e=25e-5){this.isFogExp2=!0,this.name="",this.color=new Kt(t),this.density=e}clone(){return new ec(this.color,this.density)}toJSON(){return{type:"FogExp2",name:this.name,color:this.color.getHex(),density:this.density}}}class js extends Ae{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new Ge,this.environmentIntensity=1,this.environmentRotation=new Ge,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(t,e){return super.copy(t,e),t.background!==null&&(this.background=t.background.clone()),t.environment!==null&&(this.environment=t.environment.clone()),t.fog!==null&&(this.fog=t.fog.clone()),this.backgroundBlurriness=t.backgroundBlurriness,this.backgroundIntensity=t.backgroundIntensity,this.backgroundRotation.copy(t.backgroundRotation),this.environmentIntensity=t.environmentIntensity,this.environmentRotation.copy(t.environmentRotation),t.overrideMaterial!==null&&(this.overrideMaterial=t.overrideMaterial.clone()),this.matrixAutoUpdate=t.matrixAutoUpdate,this}toJSON(t){const e=super.toJSON(t);return this.fog!==null&&(e.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(e.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(e.object.backgroundIntensity=this.backgroundIntensity),e.object.backgroundRotation=this.backgroundRotation.toArray(),this.environmentIntensity!==1&&(e.object.environmentIntensity=this.environmentIntensity),e.object.environmentRotation=this.environmentRotation.toArray(),e}}class of{constructor(t,e){this.isInterleavedBuffer=!0,this.array=t,this.stride=e,this.count=t!==void 0?t.length/e:0,this.usage=Ua,this.updateRanges=[],this.version=0,this.uuid=ui()}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.array=new t.array.constructor(t.array),this.count=t.count,this.stride=t.stride,this.usage=t.usage,this}copyAt(t,e,n){t*=this.stride,n*=e.stride;for(let o=0,s=this.stride;o<s;o++)this.array[t+o]=e.array[n+o];return this}set(t,e=0){return this.array.set(t,e),this}clone(t){t.arrayBuffers===void 0&&(t.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=ui()),t.arrayBuffers[this.array.buffer._uuid]===void 0&&(t.arrayBuffers[this.array.buffer._uuid]=this.array.slice(0).buffer);const e=new this.array.constructor(t.arrayBuffers[this.array.buffer._uuid]),n=new this.constructor(e,this.stride);return n.setUsage(this.usage),n}onUpload(t){return this.onUploadCallback=t,this}toJSON(t){return t.arrayBuffers===void 0&&(t.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=ui()),t.arrayBuffers[this.array.buffer._uuid]===void 0&&(t.arrayBuffers[this.array.buffer._uuid]=Array.from(new Uint32Array(this.array.buffer))),{uuid:this.uuid,buffer:this.array.buffer._uuid,type:this.array.constructor.name,stride:this.stride}}}const fn=new C;class Qs{constructor(t,e,n,o=!1){this.isInterleavedBufferAttribute=!0,this.name="",this.data=t,this.itemSize=e,this.offset=n,this.normalized=o}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(t){this.data.needsUpdate=t}applyMatrix4(t){for(let e=0,n=this.data.count;e<n;e++)fn.fromBufferAttribute(this,e),fn.applyMatrix4(t),this.setXYZ(e,fn.x,fn.y,fn.z);return this}applyNormalMatrix(t){for(let e=0,n=this.count;e<n;e++)fn.fromBufferAttribute(this,e),fn.applyNormalMatrix(t),this.setXYZ(e,fn.x,fn.y,fn.z);return this}transformDirection(t){for(let e=0,n=this.count;e<n;e++)fn.fromBufferAttribute(this,e),fn.transformDirection(t),this.setXYZ(e,fn.x,fn.y,fn.z);return this}getComponent(t,e){let n=this.array[t*this.data.stride+this.offset+e];return this.normalized&&(n=Gn(n,this.array)),n}setComponent(t,e,n){return this.normalized&&(n=Ee(n,this.array)),this.data.array[t*this.data.stride+this.offset+e]=n,this}setX(t,e){return this.normalized&&(e=Ee(e,this.array)),this.data.array[t*this.data.stride+this.offset]=e,this}setY(t,e){return this.normalized&&(e=Ee(e,this.array)),this.data.array[t*this.data.stride+this.offset+1]=e,this}setZ(t,e){return this.normalized&&(e=Ee(e,this.array)),this.data.array[t*this.data.stride+this.offset+2]=e,this}setW(t,e){return this.normalized&&(e=Ee(e,this.array)),this.data.array[t*this.data.stride+this.offset+3]=e,this}getX(t){let e=this.data.array[t*this.data.stride+this.offset];return this.normalized&&(e=Gn(e,this.array)),e}getY(t){let e=this.data.array[t*this.data.stride+this.offset+1];return this.normalized&&(e=Gn(e,this.array)),e}getZ(t){let e=this.data.array[t*this.data.stride+this.offset+2];return this.normalized&&(e=Gn(e,this.array)),e}getW(t){let e=this.data.array[t*this.data.stride+this.offset+3];return this.normalized&&(e=Gn(e,this.array)),e}setXY(t,e,n){return t=t*this.data.stride+this.offset,this.normalized&&(e=Ee(e,this.array),n=Ee(n,this.array)),this.data.array[t+0]=e,this.data.array[t+1]=n,this}setXYZ(t,e,n,o){return t=t*this.data.stride+this.offset,this.normalized&&(e=Ee(e,this.array),n=Ee(n,this.array),o=Ee(o,this.array)),this.data.array[t+0]=e,this.data.array[t+1]=n,this.data.array[t+2]=o,this}setXYZW(t,e,n,o,s){return t=t*this.data.stride+this.offset,this.normalized&&(e=Ee(e,this.array),n=Ee(n,this.array),o=Ee(o,this.array),s=Ee(s,this.array)),this.data.array[t+0]=e,this.data.array[t+1]=n,this.data.array[t+2]=o,this.data.array[t+3]=s,this}clone(t){if(t===void 0){console.log("THREE.InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.");const e=[];for(let n=0;n<this.count;n++){const o=n*this.data.stride+this.offset;for(let s=0;s<this.itemSize;s++)e.push(this.data.array[o+s])}return new Pe(new this.array.constructor(e),this.itemSize,this.normalized)}else return t.interleavedBuffers===void 0&&(t.interleavedBuffers={}),t.interleavedBuffers[this.data.uuid]===void 0&&(t.interleavedBuffers[this.data.uuid]=this.data.clone(t)),new Qs(t.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}toJSON(t){if(t===void 0){console.log("THREE.InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.");const e=[];for(let n=0;n<this.count;n++){const o=n*this.data.stride+this.offset;for(let s=0;s<this.itemSize;s++)e.push(this.data.array[o+s])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:e,normalized:this.normalized}}else return t.interleavedBuffers===void 0&&(t.interleavedBuffers={}),t.interleavedBuffers[this.data.uuid]===void 0&&(t.interleavedBuffers[this.data.uuid]=this.data.toJSON(t)),{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}}class ru extends Vi{constructor(t){super(),this.isSpriteMaterial=!0,this.type="SpriteMaterial",this.color=new Kt(16777215),this.map=null,this.alphaMap=null,this.rotation=0,this.sizeAttenuation=!0,this.transparent=!0,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.alphaMap=t.alphaMap,this.rotation=t.rotation,this.sizeAttenuation=t.sizeAttenuation,this.fog=t.fog,this}}let so;const Bo=new C,ro=new C,ao=new C,co=new Lt,Oo=new Lt,au=new Vt,Ms=new C,ko=new C,Ss=new C,Ic=new Lt,Nr=new Lt,Nc=new Lt;class sf extends Ae{constructor(t=new ru){if(super(),this.isSprite=!0,this.type="Sprite",so===void 0){so=new Se;const e=new Float32Array([-.5,-.5,0,0,0,.5,-.5,0,1,0,.5,.5,0,1,1,-.5,.5,0,0,1]),n=new of(e,5);so.setIndex([0,1,2,0,2,3]),so.setAttribute("position",new Qs(n,3,0,!1)),so.setAttribute("uv",new Qs(n,2,3,!1))}this.geometry=so,this.material=t,this.center=new Lt(.5,.5)}raycast(t,e){t.camera===null&&console.error('THREE.Sprite: "Raycaster.camera" needs to be set in order to raycast against sprites.'),ro.setFromMatrixScale(this.matrixWorld),au.copy(t.camera.matrixWorld),this.modelViewMatrix.multiplyMatrices(t.camera.matrixWorldInverse,this.matrixWorld),ao.setFromMatrixPosition(this.modelViewMatrix),t.camera.isPerspectiveCamera&&this.material.sizeAttenuation===!1&&ro.multiplyScalar(-ao.z);const n=this.material.rotation;let o,s;n!==0&&(s=Math.cos(n),o=Math.sin(n));const r=this.center;ys(Ms.set(-.5,-.5,0),ao,r,ro,o,s),ys(ko.set(.5,-.5,0),ao,r,ro,o,s),ys(Ss.set(.5,.5,0),ao,r,ro,o,s),Ic.set(0,0),Nr.set(1,0),Nc.set(1,1);let a=t.ray.intersectTriangle(Ms,ko,Ss,!1,Bo);if(a===null&&(ys(ko.set(-.5,.5,0),ao,r,ro,o,s),Nr.set(0,1),a=t.ray.intersectTriangle(Ms,Ss,ko,!1,Bo),a===null))return;const c=t.ray.origin.distanceTo(Bo);c<t.near||c>t.far||e.push({distance:c,point:Bo.clone(),uv:Nn.getInterpolation(Bo,Ms,ko,Ss,Ic,Nr,Nc,new Lt),face:null,object:this})}copy(t,e){return super.copy(t,e),t.center!==void 0&&this.center.copy(t.center),this.material=t.material,this}}function ys(i,t,e,n,o,s){co.subVectors(i,e).addScalar(.5).multiply(n),o!==void 0?(Oo.x=s*co.x-o*co.y,Oo.y=o*co.x+s*co.y):Oo.copy(co),i.copy(t),i.x+=Oo.x,i.y+=Oo.y,i.applyMatrix4(au)}class rf extends ln{constructor(t=null,e=1,n=1,o,s,r,a,c,d=mn,l=mn,u,f){super(null,r,a,c,d,l,o,s,u,f),this.isDataTexture=!0,this.image={data:t,width:e,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}}class Uc extends Pe{constructor(t,e,n,o=1){super(t,e,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=o}copy(t){return super.copy(t),this.meshPerAttribute=t.meshPerAttribute,this}toJSON(){const t=super.toJSON();return t.meshPerAttribute=this.meshPerAttribute,t.isInstancedBufferAttribute=!0,t}}const lo=new Vt,Fc=new Vt,ws=[],Bc=new Wi,af=new Vt,zo=new et,Ho=new Co;class tr extends et{constructor(t,e,n){super(t,e),this.isInstancedMesh=!0,this.instanceMatrix=new Uc(new Float32Array(n*16),16),this.instanceColor=null,this.morphTexture=null,this.count=n,this.boundingBox=null,this.boundingSphere=null;for(let o=0;o<n;o++)this.setMatrixAt(o,af)}computeBoundingBox(){const t=this.geometry,e=this.count;this.boundingBox===null&&(this.boundingBox=new Wi),t.boundingBox===null&&t.computeBoundingBox(),this.boundingBox.makeEmpty();for(let n=0;n<e;n++)this.getMatrixAt(n,lo),Bc.copy(t.boundingBox).applyMatrix4(lo),this.boundingBox.union(Bc)}computeBoundingSphere(){const t=this.geometry,e=this.count;this.boundingSphere===null&&(this.boundingSphere=new Co),t.boundingSphere===null&&t.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let n=0;n<e;n++)this.getMatrixAt(n,lo),Ho.copy(t.boundingSphere).applyMatrix4(lo),this.boundingSphere.union(Ho)}copy(t,e){return super.copy(t,e),this.instanceMatrix.copy(t.instanceMatrix),t.morphTexture!==null&&(this.morphTexture=t.morphTexture.clone()),t.instanceColor!==null&&(this.instanceColor=t.instanceColor.clone()),this.count=t.count,t.boundingBox!==null&&(this.boundingBox=t.boundingBox.clone()),t.boundingSphere!==null&&(this.boundingSphere=t.boundingSphere.clone()),this}getColorAt(t,e){e.fromArray(this.instanceColor.array,t*3)}getMatrixAt(t,e){e.fromArray(this.instanceMatrix.array,t*16)}getMorphAt(t,e){const n=e.morphTargetInfluences,o=this.morphTexture.source.data.data,s=n.length+1,r=t*s+1;for(let a=0;a<n.length;a++)n[a]=o[r+a]}raycast(t,e){const n=this.matrixWorld,o=this.count;if(zo.geometry=this.geometry,zo.material=this.material,zo.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),Ho.copy(this.boundingSphere),Ho.applyMatrix4(n),t.ray.intersectsSphere(Ho)!==!1))for(let s=0;s<o;s++){this.getMatrixAt(s,lo),Fc.multiplyMatrices(n,lo),zo.matrixWorld=Fc,zo.raycast(t,ws);for(let r=0,a=ws.length;r<a;r++){const c=ws[r];c.instanceId=s,c.object=this,e.push(c)}ws.length=0}}setColorAt(t,e){this.instanceColor===null&&(this.instanceColor=new Uc(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),e.toArray(this.instanceColor.array,t*3)}setMatrixAt(t,e){e.toArray(this.instanceMatrix.array,t*16)}setMorphAt(t,e){const n=e.morphTargetInfluences,o=n.length+1;this.morphTexture===null&&(this.morphTexture=new rf(new Float32Array(o*this.count),o,this.count,$a,Zn));const s=this.morphTexture.source.data.data;let r=0;for(let d=0;d<n.length;d++)r+=n[d];const a=this.geometry.morphTargetsRelative?1:1-r,c=o*t;s[c]=a,s.set(n,c+1)}updateMorphTargets(){}dispose(){this.dispatchEvent({type:"dispose"}),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null)}}const Ur=new C,cf=new C,lf=new de;class wi{constructor(t=new C(1,0,0),e=0){this.isPlane=!0,this.normal=t,this.constant=e}set(t,e){return this.normal.copy(t),this.constant=e,this}setComponents(t,e,n,o){return this.normal.set(t,e,n),this.constant=o,this}setFromNormalAndCoplanarPoint(t,e){return this.normal.copy(t),this.constant=-e.dot(this.normal),this}setFromCoplanarPoints(t,e,n){const o=Ur.subVectors(n,e).cross(cf.subVectors(t,e)).normalize();return this.setFromNormalAndCoplanarPoint(o,t),this}copy(t){return this.normal.copy(t.normal),this.constant=t.constant,this}normalize(){const t=1/this.normal.length();return this.normal.multiplyScalar(t),this.constant*=t,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(t){return this.normal.dot(t)+this.constant}distanceToSphere(t){return this.distanceToPoint(t.center)-t.radius}projectPoint(t,e){return e.copy(t).addScaledVector(this.normal,-this.distanceToPoint(t))}intersectLine(t,e){const n=t.delta(Ur),o=this.normal.dot(n);if(o===0)return this.distanceToPoint(t.start)===0?e.copy(t.start):null;const s=-(t.start.dot(this.normal)+this.constant)/o;return s<0||s>1?null:e.copy(t.start).addScaledVector(n,s)}intersectsLine(t){const e=this.distanceToPoint(t.start),n=this.distanceToPoint(t.end);return e<0&&n>0||n<0&&e>0}intersectsBox(t){return t.intersectsPlane(this)}intersectsSphere(t){return t.intersectsPlane(this)}coplanarPoint(t){return t.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(t,e){const n=e||lf.getNormalMatrix(t),o=this.coplanarPoint(Ur).applyMatrix4(t),s=this.normal.applyMatrix3(n).normalize();return this.constant=-o.dot(s),this}translate(t){return this.constant-=t.dot(this.normal),this}equals(t){return t.normal.equals(this.normal)&&t.constant===this.constant}clone(){return new this.constructor().copy(this)}}const Pi=new Co,bs=new C;class nc{constructor(t=new wi,e=new wi,n=new wi,o=new wi,s=new wi,r=new wi){this.planes=[t,e,n,o,s,r]}set(t,e,n,o,s,r){const a=this.planes;return a[0].copy(t),a[1].copy(e),a[2].copy(n),a[3].copy(o),a[4].copy(s),a[5].copy(r),this}copy(t){const e=this.planes;for(let n=0;n<6;n++)e[n].copy(t.planes[n]);return this}setFromProjectionMatrix(t,e=Kn){const n=this.planes,o=t.elements,s=o[0],r=o[1],a=o[2],c=o[3],d=o[4],l=o[5],u=o[6],f=o[7],h=o[8],g=o[9],v=o[10],m=o[11],p=o[12],S=o[13],M=o[14],x=o[15];if(n[0].setComponents(c-s,f-d,m-h,x-p).normalize(),n[1].setComponents(c+s,f+d,m+h,x+p).normalize(),n[2].setComponents(c+r,f+l,m+g,x+S).normalize(),n[3].setComponents(c-r,f-l,m-g,x-S).normalize(),n[4].setComponents(c-a,f-u,m-v,x-M).normalize(),e===Kn)n[5].setComponents(c+a,f+u,m+v,x+M).normalize();else if(e===$s)n[5].setComponents(a,u,v,M).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+e);return this}intersectsObject(t){if(t.boundingSphere!==void 0)t.boundingSphere===null&&t.computeBoundingSphere(),Pi.copy(t.boundingSphere).applyMatrix4(t.matrixWorld);else{const e=t.geometry;e.boundingSphere===null&&e.computeBoundingSphere(),Pi.copy(e.boundingSphere).applyMatrix4(t.matrixWorld)}return this.intersectsSphere(Pi)}intersectsSprite(t){return Pi.center.set(0,0,0),Pi.radius=.7071067811865476,Pi.applyMatrix4(t.matrixWorld),this.intersectsSphere(Pi)}intersectsSphere(t){const e=this.planes,n=t.center,o=-t.radius;for(let s=0;s<6;s++)if(e[s].distanceToPoint(n)<o)return!1;return!0}intersectsBox(t){const e=this.planes;for(let n=0;n<6;n++){const o=e[n];if(bs.x=o.normal.x>0?t.max.x:t.min.x,bs.y=o.normal.y>0?t.max.y:t.min.y,bs.z=o.normal.z>0?t.max.z:t.min.z,o.distanceToPoint(bs)<0)return!1}return!0}containsPoint(t){const e=this.planes;for(let n=0;n<6;n++)if(e[n].distanceToPoint(t)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}}class Fa extends Vi{constructor(t){super(),this.isLineBasicMaterial=!0,this.type="LineBasicMaterial",this.color=new Kt(16777215),this.map=null,this.linewidth=1,this.linecap="round",this.linejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.linewidth=t.linewidth,this.linecap=t.linecap,this.linejoin=t.linejoin,this.fog=t.fog,this}}const er=new C,nr=new C,Oc=new Vt,Go=new jl,Es=new Co,Fr=new C,kc=new C;class zc extends Ae{constructor(t=new Se,e=new Fa){super(),this.isLine=!0,this.type="Line",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}computeLineDistances(){const t=this.geometry;if(t.index===null){const e=t.attributes.position,n=[0];for(let o=1,s=e.count;o<s;o++)er.fromBufferAttribute(e,o-1),nr.fromBufferAttribute(e,o),n[o]=n[o-1],n[o]+=er.distanceTo(nr);t.setAttribute("lineDistance",new ee(n,1))}else console.warn("THREE.Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}raycast(t,e){const n=this.geometry,o=this.matrixWorld,s=t.params.Line.threshold,r=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),Es.copy(n.boundingSphere),Es.applyMatrix4(o),Es.radius+=s,t.ray.intersectsSphere(Es)===!1)return;Oc.copy(o).invert(),Go.copy(t.ray).applyMatrix4(Oc);const a=s/((this.scale.x+this.scale.y+this.scale.z)/3),c=a*a,d=this.isLineSegments?2:1,l=n.index,f=n.attributes.position;if(l!==null){const h=Math.max(0,r.start),g=Math.min(l.count,r.start+r.count);for(let v=h,m=g-1;v<m;v+=d){const p=l.getX(v),S=l.getX(v+1),M=Ts(this,t,Go,c,p,S,v);M&&e.push(M)}if(this.isLineLoop){const v=l.getX(g-1),m=l.getX(h),p=Ts(this,t,Go,c,v,m,g-1);p&&e.push(p)}}else{const h=Math.max(0,r.start),g=Math.min(f.count,r.start+r.count);for(let v=h,m=g-1;v<m;v+=d){const p=Ts(this,t,Go,c,v,v+1,v);p&&e.push(p)}if(this.isLineLoop){const v=Ts(this,t,Go,c,g-1,h,g-1);v&&e.push(v)}}}updateMorphTargets(){const e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){const o=e[n[0]];if(o!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let s=0,r=o.length;s<r;s++){const a=o[s].name||String(s);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=s}}}}}function Ts(i,t,e,n,o,s,r){const a=i.geometry.attributes.position;if(er.fromBufferAttribute(a,o),nr.fromBufferAttribute(a,s),e.distanceSqToSegment(er,nr,Fr,kc)>n)return;Fr.applyMatrix4(i.matrixWorld);const d=t.ray.origin.distanceTo(Fr);if(!(d<t.near||d>t.far))return{distance:d,point:kc.clone().applyMatrix4(i.matrixWorld),index:r,face:null,faceIndex:null,barycoord:null,object:i}}class Ve extends ln{constructor(t,e,n,o,s,r,a,c,d){super(t,e,n,o,s,r,a,c,d),this.isCanvasTexture=!0,this.needsUpdate=!0}}class cu extends ln{constructor(t,e,n,o,s,r,a,c,d,l=vo){if(l!==vo&&l!==bo)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");n===void 0&&l===vo&&(n=Hi),n===void 0&&l===bo&&(n=wo),super(null,o,s,r,a,c,l,n,d),this.isDepthTexture=!0,this.image={width:t,height:e},this.magFilter=a!==void 0?a:mn,this.minFilter=c!==void 0?c:mn,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(t){return super.copy(t),this.source=new tc(Object.assign({},t.image)),this.compareFunction=t.compareFunction,this}toJSON(t){const e=super.toJSON(t);return this.compareFunction!==null&&(e.compareFunction=this.compareFunction),e}}class pi{constructor(){this.type="Curve",this.arcLengthDivisions=200,this.needsUpdate=!1,this.cacheArcLengths=null}getPoint(){console.warn("THREE.Curve: .getPoint() not implemented.")}getPointAt(t,e){const n=this.getUtoTmapping(t);return this.getPoint(n,e)}getPoints(t=5){const e=[];for(let n=0;n<=t;n++)e.push(this.getPoint(n/t));return e}getSpacedPoints(t=5){const e=[];for(let n=0;n<=t;n++)e.push(this.getPointAt(n/t));return e}getLength(){const t=this.getLengths();return t[t.length-1]}getLengths(t=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===t+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;const e=[];let n,o=this.getPoint(0),s=0;e.push(0);for(let r=1;r<=t;r++)n=this.getPoint(r/t),s+=n.distanceTo(o),e.push(s),o=n;return this.cacheArcLengths=e,e}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(t,e=null){const n=this.getLengths();let o=0;const s=n.length;let r;e?r=e:r=t*n[s-1];let a=0,c=s-1,d;for(;a<=c;)if(o=Math.floor(a+(c-a)/2),d=n[o]-r,d<0)a=o+1;else if(d>0)c=o-1;else{c=o;break}if(o=c,n[o]===r)return o/(s-1);const l=n[o],f=n[o+1]-l,h=(r-l)/f;return(o+h)/(s-1)}getTangent(t,e){let o=t-1e-4,s=t+1e-4;o<0&&(o=0),s>1&&(s=1);const r=this.getPoint(o),a=this.getPoint(s),c=e||(r.isVector2?new Lt:new C);return c.copy(a).sub(r).normalize(),c}getTangentAt(t,e){const n=this.getUtoTmapping(t);return this.getTangent(n,e)}computeFrenetFrames(t,e=!1){const n=new C,o=[],s=[],r=[],a=new C,c=new Vt;for(let h=0;h<=t;h++){const g=h/t;o[h]=this.getTangentAt(g,new C)}s[0]=new C,r[0]=new C;let d=Number.MAX_VALUE;const l=Math.abs(o[0].x),u=Math.abs(o[0].y),f=Math.abs(o[0].z);l<=d&&(d=l,n.set(1,0,0)),u<=d&&(d=u,n.set(0,1,0)),f<=d&&n.set(0,0,1),a.crossVectors(o[0],n).normalize(),s[0].crossVectors(o[0],a),r[0].crossVectors(o[0],s[0]);for(let h=1;h<=t;h++){if(s[h]=s[h-1].clone(),r[h]=r[h-1].clone(),a.crossVectors(o[h-1],o[h]),a.length()>Number.EPSILON){a.normalize();const g=Math.acos(fe(o[h-1].dot(o[h]),-1,1));s[h].applyMatrix4(c.makeRotationAxis(a,g))}r[h].crossVectors(o[h],s[h])}if(e===!0){let h=Math.acos(fe(s[0].dot(s[t]),-1,1));h/=t,o[0].dot(a.crossVectors(s[0],s[t]))>0&&(h=-h);for(let g=1;g<=t;g++)s[g].applyMatrix4(c.makeRotationAxis(o[g],h*g)),r[g].crossVectors(o[g],s[g])}return{tangents:o,normals:s,binormals:r}}clone(){return new this.constructor().copy(this)}copy(t){return this.arcLengthDivisions=t.arcLengthDivisions,this}toJSON(){const t={metadata:{version:4.6,type:"Curve",generator:"Curve.toJSON"}};return t.arcLengthDivisions=this.arcLengthDivisions,t.type=this.type,t}fromJSON(t){return this.arcLengthDivisions=t.arcLengthDivisions,this}}class lu extends pi{constructor(t=0,e=0,n=1,o=1,s=0,r=Math.PI*2,a=!1,c=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=t,this.aY=e,this.xRadius=n,this.yRadius=o,this.aStartAngle=s,this.aEndAngle=r,this.aClockwise=a,this.aRotation=c}getPoint(t,e=new Lt){const n=e,o=Math.PI*2;let s=this.aEndAngle-this.aStartAngle;const r=Math.abs(s)<Number.EPSILON;for(;s<0;)s+=o;for(;s>o;)s-=o;s<Number.EPSILON&&(r?s=0:s=o),this.aClockwise===!0&&!r&&(s===o?s=-o:s=s-o);const a=this.aStartAngle+t*s;let c=this.aX+this.xRadius*Math.cos(a),d=this.aY+this.yRadius*Math.sin(a);if(this.aRotation!==0){const l=Math.cos(this.aRotation),u=Math.sin(this.aRotation),f=c-this.aX,h=d-this.aY;c=f*l-h*u+this.aX,d=f*u+h*l+this.aY}return n.set(c,d)}copy(t){return super.copy(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}toJSON(){const t=super.toJSON();return t.aX=this.aX,t.aY=this.aY,t.xRadius=this.xRadius,t.yRadius=this.yRadius,t.aStartAngle=this.aStartAngle,t.aEndAngle=this.aEndAngle,t.aClockwise=this.aClockwise,t.aRotation=this.aRotation,t}fromJSON(t){return super.fromJSON(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}}class uf extends lu{constructor(t,e,n,o,s,r){super(t,e,n,n,o,s,r),this.isArcCurve=!0,this.type="ArcCurve"}}function ic(){let i=0,t=0,e=0,n=0;function o(s,r,a,c){i=s,t=a,e=-3*s+3*r-2*a-c,n=2*s-2*r+a+c}return{initCatmullRom:function(s,r,a,c,d){o(r,a,d*(a-s),d*(c-r))},initNonuniformCatmullRom:function(s,r,a,c,d,l,u){let f=(r-s)/d-(a-s)/(d+l)+(a-r)/l,h=(a-r)/l-(c-r)/(l+u)+(c-a)/u;f*=l,h*=l,o(r,a,f,h)},calc:function(s){const r=s*s,a=r*s;return i+t*s+e*r+n*a}}}const As=new C,Br=new ic,Or=new ic,kr=new ic;class xn extends pi{constructor(t=[],e=!1,n="centripetal",o=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=t,this.closed=e,this.curveType=n,this.tension=o}getPoint(t,e=new C){const n=e,o=this.points,s=o.length,r=(s-(this.closed?0:1))*t;let a=Math.floor(r),c=r-a;this.closed?a+=a>0?0:(Math.floor(Math.abs(a)/s)+1)*s:c===0&&a===s-1&&(a=s-2,c=1);let d,l;this.closed||a>0?d=o[(a-1)%s]:(As.subVectors(o[0],o[1]).add(o[0]),d=As);const u=o[a%s],f=o[(a+1)%s];if(this.closed||a+2<s?l=o[(a+2)%s]:(As.subVectors(o[s-1],o[s-2]).add(o[s-1]),l=As),this.curveType==="centripetal"||this.curveType==="chordal"){const h=this.curveType==="chordal"?.5:.25;let g=Math.pow(d.distanceToSquared(u),h),v=Math.pow(u.distanceToSquared(f),h),m=Math.pow(f.distanceToSquared(l),h);v<1e-4&&(v=1),g<1e-4&&(g=v),m<1e-4&&(m=v),Br.initNonuniformCatmullRom(d.x,u.x,f.x,l.x,g,v,m),Or.initNonuniformCatmullRom(d.y,u.y,f.y,l.y,g,v,m),kr.initNonuniformCatmullRom(d.z,u.z,f.z,l.z,g,v,m)}else this.curveType==="catmullrom"&&(Br.initCatmullRom(d.x,u.x,f.x,l.x,this.tension),Or.initCatmullRom(d.y,u.y,f.y,l.y,this.tension),kr.initCatmullRom(d.z,u.z,f.z,l.z,this.tension));return n.set(Br.calc(c),Or.calc(c),kr.calc(c)),n}copy(t){super.copy(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){const o=t.points[e];this.points.push(o.clone())}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}toJSON(){const t=super.toJSON();t.points=[];for(let e=0,n=this.points.length;e<n;e++){const o=this.points[e];t.points.push(o.toArray())}return t.closed=this.closed,t.curveType=this.curveType,t.tension=this.tension,t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){const o=t.points[e];this.points.push(new C().fromArray(o))}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}}function Hc(i,t,e,n,o){const s=(n-t)*.5,r=(o-e)*.5,a=i*i,c=i*a;return(2*e-2*n+s+r)*c+(-3*e+3*n-2*s-r)*a+s*i+e}function df(i,t){const e=1-i;return e*e*t}function ff(i,t){return 2*(1-i)*i*t}function hf(i,t){return i*i*t}function Ko(i,t,e,n){return df(i,t)+ff(i,e)+hf(i,n)}function pf(i,t){const e=1-i;return e*e*e*t}function mf(i,t){const e=1-i;return 3*e*e*i*t}function gf(i,t){return 3*(1-i)*i*i*t}function vf(i,t){return i*i*i*t}function Jo(i,t,e,n,o){return pf(i,t)+mf(i,e)+gf(i,n)+vf(i,o)}class xf extends pi{constructor(t=new Lt,e=new Lt,n=new Lt,o=new Lt){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=t,this.v1=e,this.v2=n,this.v3=o}getPoint(t,e=new Lt){const n=e,o=this.v0,s=this.v1,r=this.v2,a=this.v3;return n.set(Jo(t,o.x,s.x,r.x,a.x),Jo(t,o.y,s.y,r.y,a.y)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){const t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}}class _f extends pi{constructor(t=new C,e=new C,n=new C,o=new C){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=t,this.v1=e,this.v2=n,this.v3=o}getPoint(t,e=new C){const n=e,o=this.v0,s=this.v1,r=this.v2,a=this.v3;return n.set(Jo(t,o.x,s.x,r.x,a.x),Jo(t,o.y,s.y,r.y,a.y),Jo(t,o.z,s.z,r.z,a.z)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){const t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}}class Mf extends pi{constructor(t=new Lt,e=new Lt){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=t,this.v2=e}getPoint(t,e=new Lt){const n=e;return t===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(t).add(this.v1)),n}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new Lt){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){const t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}}class Ba extends pi{constructor(t=new C,e=new C){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=t,this.v2=e}getPoint(t,e=new C){const n=e;return t===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(t).add(this.v1)),n}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new C){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){const t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}}class Sf extends pi{constructor(t=new Lt,e=new Lt,n=new Lt){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=t,this.v1=e,this.v2=n}getPoint(t,e=new Lt){const n=e,o=this.v0,s=this.v1,r=this.v2;return n.set(Ko(t,o.x,s.x,r.x),Ko(t,o.y,s.y,r.y)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){const t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}}class uu extends pi{constructor(t=new C,e=new C,n=new C){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=t,this.v1=e,this.v2=n}getPoint(t,e=new C){const n=e,o=this.v0,s=this.v1,r=this.v2;return n.set(Ko(t,o.x,s.x,r.x),Ko(t,o.y,s.y,r.y),Ko(t,o.z,s.z,r.z)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){const t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}}class yf extends pi{constructor(t=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=t}getPoint(t,e=new Lt){const n=e,o=this.points,s=(o.length-1)*t,r=Math.floor(s),a=s-r,c=o[r===0?r:r-1],d=o[r],l=o[r>o.length-2?o.length-1:r+1],u=o[r>o.length-3?o.length-1:r+2];return n.set(Hc(a,c.x,d.x,l.x,u.x),Hc(a,c.y,d.y,l.y,u.y)),n}copy(t){super.copy(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){const o=t.points[e];this.points.push(o.clone())}return this}toJSON(){const t=super.toJSON();t.points=[];for(let e=0,n=this.points.length;e<n;e++){const o=this.points[e];t.points.push(o.toArray())}return t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){const o=t.points[e];this.points.push(new Lt().fromArray(o))}return this}}var wf=Object.freeze({__proto__:null,ArcCurve:uf,CatmullRomCurve3:xn,CubicBezierCurve:xf,CubicBezierCurve3:_f,EllipseCurve:lu,LineCurve:Mf,LineCurve3:Ba,QuadraticBezierCurve:Sf,QuadraticBezierCurve3:uu,SplineCurve:yf});class es extends Se{constructor(t=[new Lt(0,-.5),new Lt(.5,0),new Lt(0,.5)],e=12,n=0,o=Math.PI*2){super(),this.type="LatheGeometry",this.parameters={points:t,segments:e,phiStart:n,phiLength:o},e=Math.floor(e),o=fe(o,0,Math.PI*2);const s=[],r=[],a=[],c=[],d=[],l=1/e,u=new C,f=new Lt,h=new C,g=new C,v=new C;let m=0,p=0;for(let S=0;S<=t.length-1;S++)switch(S){case 0:m=t[S+1].x-t[S].x,p=t[S+1].y-t[S].y,h.x=p*1,h.y=-m,h.z=p*0,v.copy(h),h.normalize(),c.push(h.x,h.y,h.z);break;case t.length-1:c.push(v.x,v.y,v.z);break;default:m=t[S+1].x-t[S].x,p=t[S+1].y-t[S].y,h.x=p*1,h.y=-m,h.z=p*0,g.copy(h),h.x+=v.x,h.y+=v.y,h.z+=v.z,h.normalize(),c.push(h.x,h.y,h.z),v.copy(g)}for(let S=0;S<=e;S++){const M=n+S*l*o,x=Math.sin(M),T=Math.cos(M);for(let y=0;y<=t.length-1;y++){u.x=t[y].x*x,u.y=t[y].y,u.z=t[y].x*T,r.push(u.x,u.y,u.z),f.x=S/e,f.y=y/(t.length-1),a.push(f.x,f.y);const E=c[3*y+0]*x,R=c[3*y+1],b=c[3*y+0]*T;d.push(E,R,b)}}for(let S=0;S<e;S++)for(let M=0;M<t.length-1;M++){const x=M+S*t.length,T=x,y=x+t.length,E=x+t.length+1,R=x+1;s.push(T,y,R),s.push(E,R,y)}this.setIndex(s),this.setAttribute("position",new ee(r,3)),this.setAttribute("uv",new ee(a,2)),this.setAttribute("normal",new ee(d,3))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new es(t.points,t.segments,t.phiStart,t.phiLength)}}class sr extends Se{constructor(t=1,e=32,n=0,o=Math.PI*2){super(),this.type="CircleGeometry",this.parameters={radius:t,segments:e,thetaStart:n,thetaLength:o},e=Math.max(3,e);const s=[],r=[],a=[],c=[],d=new C,l=new Lt;r.push(0,0,0),a.push(0,0,1),c.push(.5,.5);for(let u=0,f=3;u<=e;u++,f+=3){const h=n+u/e*o;d.x=t*Math.cos(h),d.y=t*Math.sin(h),r.push(d.x,d.y,d.z),a.push(0,0,1),l.x=(r[f]/t+1)/2,l.y=(r[f+1]/t+1)/2,c.push(l.x,l.y)}for(let u=1;u<=e;u++)s.push(u,u+1,0);this.setIndex(s),this.setAttribute("position",new ee(r,3)),this.setAttribute("normal",new ee(a,3)),this.setAttribute("uv",new ee(c,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new sr(t.radius,t.segments,t.thetaStart,t.thetaLength)}}class ae extends Se{constructor(t=1,e=1,n=1,o=32,s=1,r=!1,a=0,c=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:t,radiusBottom:e,height:n,radialSegments:o,heightSegments:s,openEnded:r,thetaStart:a,thetaLength:c};const d=this;o=Math.floor(o),s=Math.floor(s);const l=[],u=[],f=[],h=[];let g=0;const v=[],m=n/2;let p=0;S(),r===!1&&(t>0&&M(!0),e>0&&M(!1)),this.setIndex(l),this.setAttribute("position",new ee(u,3)),this.setAttribute("normal",new ee(f,3)),this.setAttribute("uv",new ee(h,2));function S(){const x=new C,T=new C;let y=0;const E=(e-t)/n;for(let R=0;R<=s;R++){const b=[],_=R/s,w=_*(e-t)+t;for(let D=0;D<=o;D++){const L=D/o,O=L*c+a,X=Math.sin(O),B=Math.cos(O);T.x=w*X,T.y=-_*n+m,T.z=w*B,u.push(T.x,T.y,T.z),x.set(X,E,B).normalize(),f.push(x.x,x.y,x.z),h.push(L,1-_),b.push(g++)}v.push(b)}for(let R=0;R<o;R++)for(let b=0;b<s;b++){const _=v[b][R],w=v[b+1][R],D=v[b+1][R+1],L=v[b][R+1];(t>0||b!==0)&&(l.push(_,w,L),y+=3),(e>0||b!==s-1)&&(l.push(w,D,L),y+=3)}d.addGroup(p,y,0),p+=y}function M(x){const T=g,y=new Lt,E=new C;let R=0;const b=x===!0?t:e,_=x===!0?1:-1;for(let D=1;D<=o;D++)u.push(0,m*_,0),f.push(0,_,0),h.push(.5,.5),g++;const w=g;for(let D=0;D<=o;D++){const O=D/o*c+a,X=Math.cos(O),B=Math.sin(O);E.x=b*B,E.y=m*_,E.z=b*X,u.push(E.x,E.y,E.z),f.push(0,_,0),y.x=X*.5+.5,y.y=B*.5*_+.5,h.push(y.x,y.y),g++}for(let D=0;D<o;D++){const L=T+D,O=w+D;x===!0?l.push(O,O+1,L):l.push(O+1,O,L),R+=3}d.addGroup(p,R,x===!0?1:2),p+=R}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new ae(t.radiusTop,t.radiusBottom,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}}class rr extends ae{constructor(t=1,e=1,n=32,o=1,s=!1,r=0,a=Math.PI*2){super(0,t,e,n,o,s,r,a),this.type="ConeGeometry",this.parameters={radius:t,height:e,radialSegments:n,heightSegments:o,openEnded:s,thetaStart:r,thetaLength:a}}static fromJSON(t){return new rr(t.radius,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}}class Xn extends Se{constructor(t=1,e=1,n=1,o=1){super(),this.type="PlaneGeometry",this.parameters={width:t,height:e,widthSegments:n,heightSegments:o};const s=t/2,r=e/2,a=Math.floor(n),c=Math.floor(o),d=a+1,l=c+1,u=t/a,f=e/c,h=[],g=[],v=[],m=[];for(let p=0;p<l;p++){const S=p*f-r;for(let M=0;M<d;M++){const x=M*u-s;g.push(x,-S,0),v.push(0,0,1),m.push(M/a),m.push(1-p/c)}}for(let p=0;p<c;p++)for(let S=0;S<a;S++){const M=S+d*p,x=S+d*(p+1),T=S+1+d*(p+1),y=S+1+d*p;h.push(M,x,y),h.push(x,T,y)}this.setIndex(h),this.setAttribute("position",new ee(g,3)),this.setAttribute("normal",new ee(v,3)),this.setAttribute("uv",new ee(m,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new Xn(t.width,t.height,t.widthSegments,t.heightSegments)}}class ar extends Se{constructor(t=.5,e=1,n=32,o=1,s=0,r=Math.PI*2){super(),this.type="RingGeometry",this.parameters={innerRadius:t,outerRadius:e,thetaSegments:n,phiSegments:o,thetaStart:s,thetaLength:r},n=Math.max(3,n),o=Math.max(1,o);const a=[],c=[],d=[],l=[];let u=t;const f=(e-t)/o,h=new C,g=new Lt;for(let v=0;v<=o;v++){for(let m=0;m<=n;m++){const p=s+m/n*r;h.x=u*Math.cos(p),h.y=u*Math.sin(p),c.push(h.x,h.y,h.z),d.push(0,0,1),g.x=(h.x/e+1)/2,g.y=(h.y/e+1)/2,l.push(g.x,g.y)}u+=f}for(let v=0;v<o;v++){const m=v*(n+1);for(let p=0;p<n;p++){const S=p+m,M=S,x=S+n+1,T=S+n+2,y=S+1;a.push(M,x,y),a.push(x,T,y)}}this.setIndex(a),this.setAttribute("position",new ee(c,3)),this.setAttribute("normal",new ee(d,3)),this.setAttribute("uv",new ee(l,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new ar(t.innerRadius,t.outerRadius,t.thetaSegments,t.phiSegments,t.thetaStart,t.thetaLength)}}class Po extends Se{constructor(t=1,e=32,n=16,o=0,s=Math.PI*2,r=0,a=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:t,widthSegments:e,heightSegments:n,phiStart:o,phiLength:s,thetaStart:r,thetaLength:a},e=Math.max(3,Math.floor(e)),n=Math.max(2,Math.floor(n));const c=Math.min(r+a,Math.PI);let d=0;const l=[],u=new C,f=new C,h=[],g=[],v=[],m=[];for(let p=0;p<=n;p++){const S=[],M=p/n;let x=0;p===0&&r===0?x=.5/e:p===n&&c===Math.PI&&(x=-.5/e);for(let T=0;T<=e;T++){const y=T/e;u.x=-t*Math.cos(o+y*s)*Math.sin(r+M*a),u.y=t*Math.cos(r+M*a),u.z=t*Math.sin(o+y*s)*Math.sin(r+M*a),g.push(u.x,u.y,u.z),f.copy(u).normalize(),v.push(f.x,f.y,f.z),m.push(y+x,1-M),S.push(d++)}l.push(S)}for(let p=0;p<n;p++)for(let S=0;S<e;S++){const M=l[p][S+1],x=l[p][S],T=l[p+1][S],y=l[p+1][S+1];(p!==0||r>0)&&h.push(M,x,y),(p!==n-1||c<Math.PI)&&h.push(x,T,y)}this.setIndex(h),this.setAttribute("position",new ee(g,3)),this.setAttribute("normal",new ee(v,3)),this.setAttribute("uv",new ee(m,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new Po(t.radius,t.widthSegments,t.heightSegments,t.phiStart,t.phiLength,t.thetaStart,t.thetaLength)}}class _n extends Se{constructor(t=1,e=.4,n=12,o=48,s=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:t,tube:e,radialSegments:n,tubularSegments:o,arc:s},n=Math.floor(n),o=Math.floor(o);const r=[],a=[],c=[],d=[],l=new C,u=new C,f=new C;for(let h=0;h<=n;h++)for(let g=0;g<=o;g++){const v=g/o*s,m=h/n*Math.PI*2;u.x=(t+e*Math.cos(m))*Math.cos(v),u.y=(t+e*Math.cos(m))*Math.sin(v),u.z=e*Math.sin(m),a.push(u.x,u.y,u.z),l.x=t*Math.cos(v),l.y=t*Math.sin(v),f.subVectors(u,l).normalize(),c.push(f.x,f.y,f.z),d.push(g/o),d.push(h/n)}for(let h=1;h<=n;h++)for(let g=1;g<=o;g++){const v=(o+1)*h+g-1,m=(o+1)*(h-1)+g-1,p=(o+1)*(h-1)+g,S=(o+1)*h+g;r.push(v,m,S),r.push(m,p,S)}this.setIndex(r),this.setAttribute("position",new ee(a,3)),this.setAttribute("normal",new ee(c,3)),this.setAttribute("uv",new ee(d,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new _n(t.radius,t.tube,t.radialSegments,t.tubularSegments,t.arc)}}class Wn extends Se{constructor(t=new uu(new C(-1,-1,0),new C(-1,1,0),new C(1,1,0)),e=64,n=1,o=8,s=!1){super(),this.type="TubeGeometry",this.parameters={path:t,tubularSegments:e,radius:n,radialSegments:o,closed:s};const r=t.computeFrenetFrames(e,s);this.tangents=r.tangents,this.normals=r.normals,this.binormals=r.binormals;const a=new C,c=new C,d=new Lt;let l=new C;const u=[],f=[],h=[],g=[];v(),this.setIndex(g),this.setAttribute("position",new ee(u,3)),this.setAttribute("normal",new ee(f,3)),this.setAttribute("uv",new ee(h,2));function v(){for(let M=0;M<e;M++)m(M);m(s===!1?e:0),S(),p()}function m(M){l=t.getPointAt(M/e,l);const x=r.normals[M],T=r.binormals[M];for(let y=0;y<=o;y++){const E=y/o*Math.PI*2,R=Math.sin(E),b=-Math.cos(E);c.x=b*x.x+R*T.x,c.y=b*x.y+R*T.y,c.z=b*x.z+R*T.z,c.normalize(),f.push(c.x,c.y,c.z),a.x=l.x+n*c.x,a.y=l.y+n*c.y,a.z=l.z+n*c.z,u.push(a.x,a.y,a.z)}}function p(){for(let M=1;M<=e;M++)for(let x=1;x<=o;x++){const T=(o+1)*(M-1)+(x-1),y=(o+1)*M+(x-1),E=(o+1)*M+x,R=(o+1)*(M-1)+x;g.push(T,y,R),g.push(y,E,R)}}function S(){for(let M=0;M<=e;M++)for(let x=0;x<=o;x++)d.x=M/e,d.y=x/o,h.push(d.x,d.y)}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}toJSON(){const t=super.toJSON();return t.path=this.parameters.path.toJSON(),t}static fromJSON(t){return new Wn(new wf[t.path.type]().fromJSON(t.path),t.tubularSegments,t.radius,t.radialSegments,t.closed)}}class Ut extends Vi{constructor(t){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new Kt(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Kt(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=$l,this.normalScale=new Lt(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Ge,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.defines={STANDARD:""},this.color.copy(t.color),this.roughness=t.roughness,this.metalness=t.metalness,this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.roughnessMap=t.roughnessMap,this.metalnessMap=t.metalnessMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.envMapIntensity=t.envMapIntensity,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}}class Gs extends Ut{constructor(t){super(),this.isMeshPhysicalMaterial=!0,this.defines={STANDARD:"",PHYSICAL:""},this.type="MeshPhysicalMaterial",this.anisotropyRotation=0,this.anisotropyMap=null,this.clearcoatMap=null,this.clearcoatRoughness=0,this.clearcoatRoughnessMap=null,this.clearcoatNormalScale=new Lt(1,1),this.clearcoatNormalMap=null,this.ior=1.5,Object.defineProperty(this,"reflectivity",{get:function(){return fe(2.5*(this.ior-1)/(this.ior+1),0,1)},set:function(e){this.ior=(1+.4*e)/(1-.4*e)}}),this.iridescenceMap=null,this.iridescenceIOR=1.3,this.iridescenceThicknessRange=[100,400],this.iridescenceThicknessMap=null,this.sheenColor=new Kt(0),this.sheenColorMap=null,this.sheenRoughness=1,this.sheenRoughnessMap=null,this.transmissionMap=null,this.thickness=0,this.thicknessMap=null,this.attenuationDistance=1/0,this.attenuationColor=new Kt(1,1,1),this.specularIntensity=1,this.specularIntensityMap=null,this.specularColor=new Kt(1,1,1),this.specularColorMap=null,this._anisotropy=0,this._clearcoat=0,this._dispersion=0,this._iridescence=0,this._sheen=0,this._transmission=0,this.setValues(t)}get anisotropy(){return this._anisotropy}set anisotropy(t){this._anisotropy>0!=t>0&&this.version++,this._anisotropy=t}get clearcoat(){return this._clearcoat}set clearcoat(t){this._clearcoat>0!=t>0&&this.version++,this._clearcoat=t}get iridescence(){return this._iridescence}set iridescence(t){this._iridescence>0!=t>0&&this.version++,this._iridescence=t}get dispersion(){return this._dispersion}set dispersion(t){this._dispersion>0!=t>0&&this.version++,this._dispersion=t}get sheen(){return this._sheen}set sheen(t){this._sheen>0!=t>0&&this.version++,this._sheen=t}get transmission(){return this._transmission}set transmission(t){this._transmission>0!=t>0&&this.version++,this._transmission=t}copy(t){return super.copy(t),this.defines={STANDARD:"",PHYSICAL:""},this.anisotropy=t.anisotropy,this.anisotropyRotation=t.anisotropyRotation,this.anisotropyMap=t.anisotropyMap,this.clearcoat=t.clearcoat,this.clearcoatMap=t.clearcoatMap,this.clearcoatRoughness=t.clearcoatRoughness,this.clearcoatRoughnessMap=t.clearcoatRoughnessMap,this.clearcoatNormalMap=t.clearcoatNormalMap,this.clearcoatNormalScale.copy(t.clearcoatNormalScale),this.dispersion=t.dispersion,this.ior=t.ior,this.iridescence=t.iridescence,this.iridescenceMap=t.iridescenceMap,this.iridescenceIOR=t.iridescenceIOR,this.iridescenceThicknessRange=[...t.iridescenceThicknessRange],this.iridescenceThicknessMap=t.iridescenceThicknessMap,this.sheen=t.sheen,this.sheenColor.copy(t.sheenColor),this.sheenColorMap=t.sheenColorMap,this.sheenRoughness=t.sheenRoughness,this.sheenRoughnessMap=t.sheenRoughnessMap,this.transmission=t.transmission,this.transmissionMap=t.transmissionMap,this.thickness=t.thickness,this.thicknessMap=t.thicknessMap,this.attenuationDistance=t.attenuationDistance,this.attenuationColor.copy(t.attenuationColor),this.specularIntensity=t.specularIntensity,this.specularIntensityMap=t.specularIntensityMap,this.specularColor.copy(t.specularColor),this.specularColorMap=t.specularColorMap,this}}class oc extends Vi{constructor(t){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=id,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(t)}copy(t){return super.copy(t),this.depthPacking=t.depthPacking,this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this}}class bf extends Vi{constructor(t){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(t)}copy(t){return super.copy(t),this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this}}class ns extends Ae{constructor(t,e=1){super(),this.isLight=!0,this.type="Light",this.color=new Kt(t),this.intensity=e}dispose(){}copy(t,e){return super.copy(t,e),this.color.copy(t.color),this.intensity=t.intensity,this}toJSON(t){const e=super.toJSON(t);return e.object.color=this.color.getHex(),e.object.intensity=this.intensity,this.groundColor!==void 0&&(e.object.groundColor=this.groundColor.getHex()),this.distance!==void 0&&(e.object.distance=this.distance),this.angle!==void 0&&(e.object.angle=this.angle),this.decay!==void 0&&(e.object.decay=this.decay),this.penumbra!==void 0&&(e.object.penumbra=this.penumbra),this.shadow!==void 0&&(e.object.shadow=this.shadow.toJSON()),this.target!==void 0&&(e.object.target=this.target.uuid),e}}class Ef extends ns{constructor(t,e,n){super(t,n),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(Ae.DEFAULT_UP),this.updateMatrix(),this.groundColor=new Kt(e)}copy(t,e){return super.copy(t,e),this.groundColor.copy(t.groundColor),this}}const zr=new Vt,Gc=new C,Wc=new C;class sc{constructor(t){this.camera=t,this.intensity=1,this.bias=0,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new Lt(512,512),this.map=null,this.mapPass=null,this.matrix=new Vt,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new nc,this._frameExtents=new Lt(1,1),this._viewportCount=1,this._viewports=[new be(0,0,1,1)]}getViewportCount(){return this._viewportCount}getFrustum(){return this._frustum}updateMatrices(t){const e=this.camera,n=this.matrix;Gc.setFromMatrixPosition(t.matrixWorld),e.position.copy(Gc),Wc.setFromMatrixPosition(t.target.matrixWorld),e.lookAt(Wc),e.updateMatrixWorld(),zr.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),this._frustum.setFromProjectionMatrix(zr),n.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),n.multiply(zr)}getViewport(t){return this._viewports[t]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(t){return this.camera=t.camera.clone(),this.intensity=t.intensity,this.bias=t.bias,this.radius=t.radius,this.mapSize.copy(t.mapSize),this}clone(){return new this.constructor().copy(this)}toJSON(){const t={};return this.intensity!==1&&(t.intensity=this.intensity),this.bias!==0&&(t.bias=this.bias),this.normalBias!==0&&(t.normalBias=this.normalBias),this.radius!==1&&(t.radius=this.radius),(this.mapSize.x!==512||this.mapSize.y!==512)&&(t.mapSize=this.mapSize.toArray()),t.camera=this.camera.toJSON(!1).object,delete t.camera.matrix,t}}class Tf extends sc{constructor(){super(new pn(50,1,.5,500)),this.isSpotLightShadow=!0,this.focus=1}updateMatrices(t){const e=this.camera,n=Eo*2*t.angle*this.focus,o=this.mapSize.width/this.mapSize.height,s=t.distance||e.far;(n!==e.fov||o!==e.aspect||s!==e.far)&&(e.fov=n,e.aspect=o,e.far=s,e.updateProjectionMatrix()),super.updateMatrices(t)}copy(t){return super.copy(t),this.focus=t.focus,this}}class Af extends ns{constructor(t,e,n=0,o=Math.PI/3,s=0,r=2){super(t,e),this.isSpotLight=!0,this.type="SpotLight",this.position.copy(Ae.DEFAULT_UP),this.updateMatrix(),this.target=new Ae,this.distance=n,this.angle=o,this.penumbra=s,this.decay=r,this.map=null,this.shadow=new Tf}get power(){return this.intensity*Math.PI}set power(t){this.intensity=t/Math.PI}dispose(){this.shadow.dispose()}copy(t,e){return super.copy(t,e),this.distance=t.distance,this.angle=t.angle,this.penumbra=t.penumbra,this.decay=t.decay,this.target=t.target.clone(),this.shadow=t.shadow.clone(),this}}const Vc=new Vt,Wo=new C,Hr=new C;class Rf extends sc{constructor(){super(new pn(90,1,.5,500)),this.isPointLightShadow=!0,this._frameExtents=new Lt(4,2),this._viewportCount=6,this._viewports=[new be(2,1,1,1),new be(0,1,1,1),new be(3,1,1,1),new be(1,1,1,1),new be(3,0,1,1),new be(1,0,1,1)],this._cubeDirections=[new C(1,0,0),new C(-1,0,0),new C(0,0,1),new C(0,0,-1),new C(0,1,0),new C(0,-1,0)],this._cubeUps=[new C(0,1,0),new C(0,1,0),new C(0,1,0),new C(0,1,0),new C(0,0,1),new C(0,0,-1)]}updateMatrices(t,e=0){const n=this.camera,o=this.matrix,s=t.distance||n.far;s!==n.far&&(n.far=s,n.updateProjectionMatrix()),Wo.setFromMatrixPosition(t.matrixWorld),n.position.copy(Wo),Hr.copy(n.position),Hr.add(this._cubeDirections[e]),n.up.copy(this._cubeUps[e]),n.lookAt(Hr),n.updateMatrixWorld(),o.makeTranslation(-Wo.x,-Wo.y,-Wo.z),Vc.multiplyMatrices(n.projectionMatrix,n.matrixWorldInverse),this._frustum.setFromProjectionMatrix(Vc)}}class Xc extends ns{constructor(t,e,n=0,o=2){super(t,e),this.isPointLight=!0,this.type="PointLight",this.distance=n,this.decay=o,this.shadow=new Rf}get power(){return this.intensity*4*Math.PI}set power(t){this.intensity=t/(4*Math.PI)}dispose(){this.shadow.dispose()}copy(t,e){return super.copy(t,e),this.distance=t.distance,this.decay=t.decay,this.shadow=t.shadow.clone(),this}}class rc extends ou{constructor(t=-1,e=1,n=1,o=-1,s=.1,r=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=t,this.right=e,this.top=n,this.bottom=o,this.near=s,this.far=r,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.left=t.left,this.right=t.right,this.top=t.top,this.bottom=t.bottom,this.near=t.near,this.far=t.far,this.zoom=t.zoom,this.view=t.view===null?null:Object.assign({},t.view),this}setViewOffset(t,e,n,o,s,r){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=o,this.view.width=s,this.view.height=r,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const t=(this.right-this.left)/(2*this.zoom),e=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,o=(this.top+this.bottom)/2;let s=n-t,r=n+t,a=o+e,c=o-e;if(this.view!==null&&this.view.enabled){const d=(this.right-this.left)/this.view.fullWidth/this.zoom,l=(this.top-this.bottom)/this.view.fullHeight/this.zoom;s+=d*this.view.offsetX,r=s+d*this.view.width,a-=l*this.view.offsetY,c=a-l*this.view.height}this.projectionMatrix.makeOrthographic(s,r,a,c,this.near,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){const e=super.toJSON(t);return e.object.zoom=this.zoom,e.object.left=this.left,e.object.right=this.right,e.object.top=this.top,e.object.bottom=this.bottom,e.object.near=this.near,e.object.far=this.far,this.view!==null&&(e.object.view=Object.assign({},this.view)),e}}class Cf extends sc{constructor(){super(new rc(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}}class Pf extends ns{constructor(t,e){super(t,e),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(Ae.DEFAULT_UP),this.updateMatrix(),this.target=new Ae,this.shadow=new Cf}dispose(){this.shadow.dispose()}copy(t){return super.copy(t),this.target=t.target.clone(),this.shadow=t.shadow.clone(),this}}class qo{constructor(){this.isSphericalHarmonics3=!0,this.coefficients=[];for(let t=0;t<9;t++)this.coefficients.push(new C)}set(t){for(let e=0;e<9;e++)this.coefficients[e].copy(t[e]);return this}zero(){for(let t=0;t<9;t++)this.coefficients[t].set(0,0,0);return this}getAt(t,e){const n=t.x,o=t.y,s=t.z,r=this.coefficients;return e.copy(r[0]).multiplyScalar(.282095),e.addScaledVector(r[1],.488603*o),e.addScaledVector(r[2],.488603*s),e.addScaledVector(r[3],.488603*n),e.addScaledVector(r[4],1.092548*(n*o)),e.addScaledVector(r[5],1.092548*(o*s)),e.addScaledVector(r[6],.315392*(3*s*s-1)),e.addScaledVector(r[7],1.092548*(n*s)),e.addScaledVector(r[8],.546274*(n*n-o*o)),e}getIrradianceAt(t,e){const n=t.x,o=t.y,s=t.z,r=this.coefficients;return e.copy(r[0]).multiplyScalar(.886227),e.addScaledVector(r[1],2*.511664*o),e.addScaledVector(r[2],2*.511664*s),e.addScaledVector(r[3],2*.511664*n),e.addScaledVector(r[4],2*.429043*n*o),e.addScaledVector(r[5],2*.429043*o*s),e.addScaledVector(r[6],.743125*s*s-.247708),e.addScaledVector(r[7],2*.429043*n*s),e.addScaledVector(r[8],.429043*(n*n-o*o)),e}add(t){for(let e=0;e<9;e++)this.coefficients[e].add(t.coefficients[e]);return this}addScaledSH(t,e){for(let n=0;n<9;n++)this.coefficients[n].addScaledVector(t.coefficients[n],e);return this}scale(t){for(let e=0;e<9;e++)this.coefficients[e].multiplyScalar(t);return this}lerp(t,e){for(let n=0;n<9;n++)this.coefficients[n].lerp(t.coefficients[n],e);return this}equals(t){for(let e=0;e<9;e++)if(!this.coefficients[e].equals(t.coefficients[e]))return!1;return!0}copy(t){return this.set(t.coefficients)}clone(){return new this.constructor().copy(this)}fromArray(t,e=0){const n=this.coefficients;for(let o=0;o<9;o++)n[o].fromArray(t,e+o*3);return this}toArray(t=[],e=0){const n=this.coefficients;for(let o=0;o<9;o++)n[o].toArray(t,e+o*3);return t}static getBasisAt(t,e){const n=t.x,o=t.y,s=t.z;e[0]=.282095,e[1]=.488603*o,e[2]=.488603*s,e[3]=.488603*n,e[4]=1.092548*n*o,e[5]=1.092548*o*s,e[6]=.315392*(3*s*s-1),e[7]=1.092548*n*s,e[8]=.546274*(n*n-o*o)}}class Oa extends ns{constructor(t=new qo,e=1){super(void 0,e),this.isLightProbe=!0,this.sh=t}copy(t){return super.copy(t),this.sh.copy(t.sh),this}fromJSON(t){return this.intensity=t.intensity,this.sh.fromArray(t.sh),this}toJSON(t){const e=super.toJSON(t);return e.object.sh=this.sh.toArray(),e}}class Lf extends pn{constructor(t=[]){super(),this.isArrayCamera=!0,this.cameras=t,this.index=0}}class Df{constructor(t=!0){this.autoStart=t,this.startTime=0,this.oldTime=0,this.elapsedTime=0,this.running=!1}start(){this.startTime=qc(),this.oldTime=this.startTime,this.elapsedTime=0,this.running=!0}stop(){this.getElapsedTime(),this.running=!1,this.autoStart=!1}getElapsedTime(){return this.getDelta(),this.elapsedTime}getDelta(){let t=0;if(this.autoStart&&!this.running)return this.start(),0;if(this.running){const e=qc();t=(e-this.oldTime)/1e3,this.oldTime=e,this.elapsedTime+=t}return t}}function qc(){return performance.now()}function Yc(i,t,e,n){const o=If(n);switch(e){case Gl:return i*t;case Vl:return i*t;case Xl:return i*t*2;case $a:return i*t/o.components*o.byteLength;case Za:return i*t/o.components*o.byteLength;case ql:return i*t*2/o.components*o.byteLength;case Ka:return i*t*2/o.components*o.byteLength;case Wl:return i*t*3/o.components*o.byteLength;case Mn:return i*t*4/o.components*o.byteLength;case Ja:return i*t*4/o.components*o.byteLength;case Bs:case Os:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*8;case ks:case zs:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case ua:case fa:return Math.max(i,16)*Math.max(t,8)/4;case la:case da:return Math.max(i,8)*Math.max(t,8)/2;case ha:case pa:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*8;case ma:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case ga:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case va:return Math.floor((i+4)/5)*Math.floor((t+3)/4)*16;case xa:return Math.floor((i+4)/5)*Math.floor((t+4)/5)*16;case _a:return Math.floor((i+5)/6)*Math.floor((t+4)/5)*16;case Ma:return Math.floor((i+5)/6)*Math.floor((t+5)/6)*16;case Sa:return Math.floor((i+7)/8)*Math.floor((t+4)/5)*16;case ya:return Math.floor((i+7)/8)*Math.floor((t+5)/6)*16;case wa:return Math.floor((i+7)/8)*Math.floor((t+7)/8)*16;case ba:return Math.floor((i+9)/10)*Math.floor((t+4)/5)*16;case Ea:return Math.floor((i+9)/10)*Math.floor((t+5)/6)*16;case Ta:return Math.floor((i+9)/10)*Math.floor((t+7)/8)*16;case Aa:return Math.floor((i+9)/10)*Math.floor((t+9)/10)*16;case Ra:return Math.floor((i+11)/12)*Math.floor((t+9)/10)*16;case Ca:return Math.floor((i+11)/12)*Math.floor((t+11)/12)*16;case Hs:case Pa:case La:return Math.ceil(i/4)*Math.ceil(t/4)*16;case Yl:case Da:return Math.ceil(i/4)*Math.ceil(t/4)*8;case Ia:case Na:return Math.ceil(i/4)*Math.ceil(t/4)*16}throw new Error(`Unable to determine texture byte length for ${e} format.`)}function If(i){switch(i){case Jn:case kl:return{byteLength:1,components:1};case ts:case zl:case Sn:return{byteLength:2,components:1};case qa:case Ya:return{byteLength:2,components:4};case Hi:case Xa:case Zn:return{byteLength:4,components:1};case Hl:return{byteLength:4,components:3}}throw new Error(`Unknown texture type ${i}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:Wa}}));typeof window<"u"&&(window.__THREE__?console.warn("WARNING: Multiple instances of Three.js being imported."):window.__THREE__=Wa);/**
 * @license
 * Copyright 2010-2025 Three.js Authors
 * SPDX-License-Identifier: MIT
 */function du(){let i=null,t=!1,e=null,n=null;function o(s,r){e(s,r),n=i.requestAnimationFrame(o)}return{start:function(){t!==!0&&e!==null&&(n=i.requestAnimationFrame(o),t=!0)},stop:function(){i.cancelAnimationFrame(n),t=!1},setAnimationLoop:function(s){e=s},setContext:function(s){i=s}}}function Nf(i){const t=new WeakMap;function e(a,c){const d=a.array,l=a.usage,u=d.byteLength,f=i.createBuffer();i.bindBuffer(c,f),i.bufferData(c,d,l),a.onUploadCallback();let h;if(d instanceof Float32Array)h=i.FLOAT;else if(d instanceof Uint16Array)a.isFloat16BufferAttribute?h=i.HALF_FLOAT:h=i.UNSIGNED_SHORT;else if(d instanceof Int16Array)h=i.SHORT;else if(d instanceof Uint32Array)h=i.UNSIGNED_INT;else if(d instanceof Int32Array)h=i.INT;else if(d instanceof Int8Array)h=i.BYTE;else if(d instanceof Uint8Array)h=i.UNSIGNED_BYTE;else if(d instanceof Uint8ClampedArray)h=i.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+d);return{buffer:f,type:h,bytesPerElement:d.BYTES_PER_ELEMENT,version:a.version,size:u}}function n(a,c,d){const l=c.array,u=c.updateRanges;if(i.bindBuffer(d,a),u.length===0)i.bufferSubData(d,0,l);else{u.sort((h,g)=>h.start-g.start);let f=0;for(let h=1;h<u.length;h++){const g=u[f],v=u[h];v.start<=g.start+g.count+1?g.count=Math.max(g.count,v.start+v.count-g.start):(++f,u[f]=v)}u.length=f+1;for(let h=0,g=u.length;h<g;h++){const v=u[h];i.bufferSubData(d,v.start*l.BYTES_PER_ELEMENT,l,v.start,v.count)}c.clearUpdateRanges()}c.onUploadCallback()}function o(a){return a.isInterleavedBufferAttribute&&(a=a.data),t.get(a)}function s(a){a.isInterleavedBufferAttribute&&(a=a.data);const c=t.get(a);c&&(i.deleteBuffer(c.buffer),t.delete(a))}function r(a,c){if(a.isInterleavedBufferAttribute&&(a=a.data),a.isGLBufferAttribute){const l=t.get(a);(!l||l.version<a.version)&&t.set(a,{buffer:a.buffer,type:a.type,bytesPerElement:a.elementSize,version:a.version});return}const d=t.get(a);if(d===void 0)t.set(a,e(a,c));else if(d.version<a.version){if(d.size!==a.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(d.buffer,a,c),d.version=a.version}}return{get:o,remove:s,update:r}}var Uf=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,Ff=`#ifdef USE_ALPHAHASH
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
#endif`,Bf=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,Of=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,kf=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,zf=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,Hf=`#ifdef USE_AOMAP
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
#endif`,Gf=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,Wf=`#ifdef USE_BATCHING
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
#endif`,Vf=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,Xf=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,qf=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,Yf=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,$f=`#ifdef USE_IRIDESCENCE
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
#endif`,Zf=`#ifdef USE_BUMPMAP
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
#endif`,Kf=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,Jf=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,jf=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,Qf=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,th=`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,eh=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,nh=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec3 vColor;
#endif`,ih=`#if defined( USE_COLOR_ALPHA )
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
#endif`,oh=`#define PI 3.141592653589793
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
} // validated`,sh=`#ifdef ENVMAP_TYPE_CUBE_UV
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
#endif`,rh=`vec3 transformedNormal = objectNormal;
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
#endif`,ah=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,ch=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,lh=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,uh=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,dh="gl_FragColor = linearToOutputTexel( gl_FragColor );",fh=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,hh=`#ifdef USE_ENVMAP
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
#endif`,ph=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
	
#endif`,mh=`#ifdef USE_ENVMAP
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
#endif`,gh=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,vh=`#ifdef USE_ENVMAP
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
#endif`,xh=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,_h=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,Mh=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,Sh=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,yh=`#ifdef USE_GRADIENTMAP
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
}`,wh=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,bh=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,Eh=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,Th=`uniform bool receiveShadow;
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
#endif`,Ah=`#ifdef USE_ENVMAP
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
#endif`,Rh=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,Ch=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,Ph=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,Lh=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,Dh=`PhysicalMaterial material;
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
#endif`,Ih=`struct PhysicalMaterial {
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
}`,Nh=`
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
#endif`,Uh=`#if defined( RE_IndirectDiffuse )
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
#endif`,Fh=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,Bh=`#if defined( USE_LOGDEPTHBUF )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,Oh=`#if defined( USE_LOGDEPTHBUF )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,kh=`#ifdef USE_LOGDEPTHBUF
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,zh=`#ifdef USE_LOGDEPTHBUF
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,Hh=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,Gh=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,Wh=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,Vh=`#if defined( USE_POINTS_UV )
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
#endif`,Xh=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,qh=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,Yh=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,$h=`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,Zh=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Kh=`#ifdef USE_MORPHTARGETS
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
#endif`,Jh=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,jh=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,Qh=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,t0=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,e0=`#ifndef FLAT_SHADED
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
#endif`,o0=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,s0=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,r0=`#ifdef USE_CLEARCOATMAP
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
}`,u0=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,d0=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,f0=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,h0=`#ifdef DITHERING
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
#endif`,v0=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,x0=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,_0=`float getShadowMask() {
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
}`,M0=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,S0=`#ifdef USE_SKINNING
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
#endif`,y0=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,w0=`#ifdef USE_SKINNING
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
#endif`,b0=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,E0=`#ifdef USE_SPECULARMAP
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
#endif`,D0=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,I0=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`;const N0=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,U0=`uniform sampler2D t2D;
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
}`,B0=`#ifdef ENVMAP_TYPE_CUBE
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
}`,O0=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,k0=`uniform samplerCube tCube;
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
}`,G0=`#define DISTANCE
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
}`,W0=`#define DISTANCE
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
}`,V0=`varying vec3 vWorldDirection;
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
}`,$0=`#include <common>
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
}`,Z0=`uniform vec3 diffuse;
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
}`,K0=`#define LAMBERT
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
}`,J0=`#define LAMBERT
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
}`,j0=`#define MATCAP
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
}`,tp=`#define NORMAL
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
}`,ep=`#define NORMAL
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
}`,np=`#define PHONG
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
}`,ip=`#define PHONG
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
}`,op=`#define STANDARD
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
}`,sp=`#define STANDARD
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
}`,rp=`#define TOON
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
}`,ap=`#define TOON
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
}`,cp=`uniform float size;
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
}`,lp=`uniform vec3 diffuse;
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
}`,up=`#include <common>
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
}`,dp=`uniform vec3 color;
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
}`,fp=`uniform float rotation;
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
}`,hp=`uniform vec3 diffuse;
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
}`,he={alphahash_fragment:Uf,alphahash_pars_fragment:Ff,alphamap_fragment:Bf,alphamap_pars_fragment:Of,alphatest_fragment:kf,alphatest_pars_fragment:zf,aomap_fragment:Hf,aomap_pars_fragment:Gf,batching_pars_vertex:Wf,batching_vertex:Vf,begin_vertex:Xf,beginnormal_vertex:qf,bsdfs:Yf,iridescence_fragment:$f,bumpmap_pars_fragment:Zf,clipping_planes_fragment:Kf,clipping_planes_pars_fragment:Jf,clipping_planes_pars_vertex:jf,clipping_planes_vertex:Qf,color_fragment:th,color_pars_fragment:eh,color_pars_vertex:nh,color_vertex:ih,common:oh,cube_uv_reflection_fragment:sh,defaultnormal_vertex:rh,displacementmap_pars_vertex:ah,displacementmap_vertex:ch,emissivemap_fragment:lh,emissivemap_pars_fragment:uh,colorspace_fragment:dh,colorspace_pars_fragment:fh,envmap_fragment:hh,envmap_common_pars_fragment:ph,envmap_pars_fragment:mh,envmap_pars_vertex:gh,envmap_physical_pars_fragment:Ah,envmap_vertex:vh,fog_vertex:xh,fog_pars_vertex:_h,fog_fragment:Mh,fog_pars_fragment:Sh,gradientmap_pars_fragment:yh,lightmap_pars_fragment:wh,lights_lambert_fragment:bh,lights_lambert_pars_fragment:Eh,lights_pars_begin:Th,lights_toon_fragment:Rh,lights_toon_pars_fragment:Ch,lights_phong_fragment:Ph,lights_phong_pars_fragment:Lh,lights_physical_fragment:Dh,lights_physical_pars_fragment:Ih,lights_fragment_begin:Nh,lights_fragment_maps:Uh,lights_fragment_end:Fh,logdepthbuf_fragment:Bh,logdepthbuf_pars_fragment:Oh,logdepthbuf_pars_vertex:kh,logdepthbuf_vertex:zh,map_fragment:Hh,map_pars_fragment:Gh,map_particle_fragment:Wh,map_particle_pars_fragment:Vh,metalnessmap_fragment:Xh,metalnessmap_pars_fragment:qh,morphinstance_vertex:Yh,morphcolor_vertex:$h,morphnormal_vertex:Zh,morphtarget_pars_vertex:Kh,morphtarget_vertex:Jh,normal_fragment_begin:jh,normal_fragment_maps:Qh,normal_pars_fragment:t0,normal_pars_vertex:e0,normal_vertex:n0,normalmap_pars_fragment:i0,clearcoat_normal_fragment_begin:o0,clearcoat_normal_fragment_maps:s0,clearcoat_pars_fragment:r0,iridescence_pars_fragment:a0,opaque_fragment:c0,packing:l0,premultiplied_alpha_fragment:u0,project_vertex:d0,dithering_fragment:f0,dithering_pars_fragment:h0,roughnessmap_fragment:p0,roughnessmap_pars_fragment:m0,shadowmap_pars_fragment:g0,shadowmap_pars_vertex:v0,shadowmap_vertex:x0,shadowmask_pars_fragment:_0,skinbase_vertex:M0,skinning_pars_vertex:S0,skinning_vertex:y0,skinnormal_vertex:w0,specularmap_fragment:b0,specularmap_pars_fragment:E0,tonemapping_fragment:T0,tonemapping_pars_fragment:A0,transmission_fragment:R0,transmission_pars_fragment:C0,uv_pars_fragment:P0,uv_pars_vertex:L0,uv_vertex:D0,worldpos_vertex:I0,background_vert:N0,background_frag:U0,backgroundCube_vert:F0,backgroundCube_frag:B0,cube_vert:O0,cube_frag:k0,depth_vert:z0,depth_frag:H0,distanceRGBA_vert:G0,distanceRGBA_frag:W0,equirect_vert:V0,equirect_frag:X0,linedashed_vert:q0,linedashed_frag:Y0,meshbasic_vert:$0,meshbasic_frag:Z0,meshlambert_vert:K0,meshlambert_frag:J0,meshmatcap_vert:j0,meshmatcap_frag:Q0,meshnormal_vert:tp,meshnormal_frag:ep,meshphong_vert:np,meshphong_frag:ip,meshphysical_vert:op,meshphysical_frag:sp,meshtoon_vert:rp,meshtoon_frag:ap,points_vert:cp,points_frag:lp,shadow_vert:up,shadow_frag:dp,sprite_vert:fp,sprite_frag:hp},zt={common:{diffuse:{value:new Kt(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new de},alphaMap:{value:null},alphaMapTransform:{value:new de},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new de}},envmap:{envMap:{value:null},envMapRotation:{value:new de},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new de}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new de}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new de},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new de},normalScale:{value:new Lt(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new de},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new de}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new de}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new de}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new Kt(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new Kt(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new de},alphaTest:{value:0},uvTransform:{value:new de}},sprite:{diffuse:{value:new Kt(16777215)},opacity:{value:1},center:{value:new Lt(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new de},alphaMap:{value:null},alphaMapTransform:{value:new de},alphaTest:{value:0}}},$n={basic:{uniforms:hn([zt.common,zt.specularmap,zt.envmap,zt.aomap,zt.lightmap,zt.fog]),vertexShader:he.meshbasic_vert,fragmentShader:he.meshbasic_frag},lambert:{uniforms:hn([zt.common,zt.specularmap,zt.envmap,zt.aomap,zt.lightmap,zt.emissivemap,zt.bumpmap,zt.normalmap,zt.displacementmap,zt.fog,zt.lights,{emissive:{value:new Kt(0)}}]),vertexShader:he.meshlambert_vert,fragmentShader:he.meshlambert_frag},phong:{uniforms:hn([zt.common,zt.specularmap,zt.envmap,zt.aomap,zt.lightmap,zt.emissivemap,zt.bumpmap,zt.normalmap,zt.displacementmap,zt.fog,zt.lights,{emissive:{value:new Kt(0)},specular:{value:new Kt(1118481)},shininess:{value:30}}]),vertexShader:he.meshphong_vert,fragmentShader:he.meshphong_frag},standard:{uniforms:hn([zt.common,zt.envmap,zt.aomap,zt.lightmap,zt.emissivemap,zt.bumpmap,zt.normalmap,zt.displacementmap,zt.roughnessmap,zt.metalnessmap,zt.fog,zt.lights,{emissive:{value:new Kt(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:he.meshphysical_vert,fragmentShader:he.meshphysical_frag},toon:{uniforms:hn([zt.common,zt.aomap,zt.lightmap,zt.emissivemap,zt.bumpmap,zt.normalmap,zt.displacementmap,zt.gradientmap,zt.fog,zt.lights,{emissive:{value:new Kt(0)}}]),vertexShader:he.meshtoon_vert,fragmentShader:he.meshtoon_frag},matcap:{uniforms:hn([zt.common,zt.bumpmap,zt.normalmap,zt.displacementmap,zt.fog,{matcap:{value:null}}]),vertexShader:he.meshmatcap_vert,fragmentShader:he.meshmatcap_frag},points:{uniforms:hn([zt.points,zt.fog]),vertexShader:he.points_vert,fragmentShader:he.points_frag},dashed:{uniforms:hn([zt.common,zt.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:he.linedashed_vert,fragmentShader:he.linedashed_frag},depth:{uniforms:hn([zt.common,zt.displacementmap]),vertexShader:he.depth_vert,fragmentShader:he.depth_frag},normal:{uniforms:hn([zt.common,zt.bumpmap,zt.normalmap,zt.displacementmap,{opacity:{value:1}}]),vertexShader:he.meshnormal_vert,fragmentShader:he.meshnormal_frag},sprite:{uniforms:hn([zt.sprite,zt.fog]),vertexShader:he.sprite_vert,fragmentShader:he.sprite_frag},background:{uniforms:{uvTransform:{value:new de},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:he.background_vert,fragmentShader:he.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new de}},vertexShader:he.backgroundCube_vert,fragmentShader:he.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:he.cube_vert,fragmentShader:he.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:he.equirect_vert,fragmentShader:he.equirect_frag},distanceRGBA:{uniforms:hn([zt.common,zt.displacementmap,{referencePosition:{value:new C},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:he.distanceRGBA_vert,fragmentShader:he.distanceRGBA_frag},shadow:{uniforms:hn([zt.lights,zt.fog,{color:{value:new Kt(0)},opacity:{value:1}}]),vertexShader:he.shadow_vert,fragmentShader:he.shadow_frag}};$n.physical={uniforms:hn([$n.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new de},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new de},clearcoatNormalScale:{value:new Lt(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new de},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new de},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new de},sheen:{value:0},sheenColor:{value:new Kt(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new de},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new de},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new de},transmissionSamplerSize:{value:new Lt},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new de},attenuationDistance:{value:0},attenuationColor:{value:new Kt(0)},specularColor:{value:new Kt(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new de},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new de},anisotropyVector:{value:new Lt},anisotropyMap:{value:null},anisotropyMapTransform:{value:new de}}]),vertexShader:he.meshphysical_vert,fragmentShader:he.meshphysical_frag};const Rs={r:0,b:0,g:0},Li=new Ge,pp=new Vt;function mp(i,t,e,n,o,s,r){const a=new Kt(0);let c=s===!0?0:1,d,l,u=null,f=0,h=null;function g(M){let x=M.isScene===!0?M.background:null;return x&&x.isTexture&&(x=(M.backgroundBlurriness>0?e:t).get(x)),x}function v(M){let x=!1;const T=g(M);T===null?p(a,c):T&&T.isColor&&(p(T,1),x=!0);const y=i.xr.getEnvironmentBlendMode();y==="additive"?n.buffers.color.setClear(0,0,0,1,r):y==="alpha-blend"&&n.buffers.color.setClear(0,0,0,0,r),(i.autoClear||x)&&(n.buffers.depth.setTest(!0),n.buffers.depth.setMask(!0),n.buffers.color.setMask(!0),i.clear(i.autoClearColor,i.autoClearDepth,i.autoClearStencil))}function m(M,x){const T=g(x);T&&(T.isCubeTexture||T.mapping===or)?(l===void 0&&(l=new et(new Ot(1,1,1),new rn({name:"BackgroundCubeMaterial",uniforms:Ao($n.backgroundCube.uniforms),vertexShader:$n.backgroundCube.vertexShader,fragmentShader:$n.backgroundCube.fragmentShader,side:cn,depthTest:!1,depthWrite:!1,fog:!1})),l.geometry.deleteAttribute("normal"),l.geometry.deleteAttribute("uv"),l.onBeforeRender=function(y,E,R){this.matrixWorld.copyPosition(R.matrixWorld)},Object.defineProperty(l.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),o.update(l)),Li.copy(x.backgroundRotation),Li.x*=-1,Li.y*=-1,Li.z*=-1,T.isCubeTexture&&T.isRenderTargetTexture===!1&&(Li.y*=-1,Li.z*=-1),l.material.uniforms.envMap.value=T,l.material.uniforms.flipEnvMap.value=T.isCubeTexture&&T.isRenderTargetTexture===!1?-1:1,l.material.uniforms.backgroundBlurriness.value=x.backgroundBlurriness,l.material.uniforms.backgroundIntensity.value=x.backgroundIntensity,l.material.uniforms.backgroundRotation.value.setFromMatrix4(pp.makeRotationFromEuler(Li)),l.material.toneMapped=_e.getTransfer(T.colorSpace)!==Te,(u!==T||f!==T.version||h!==i.toneMapping)&&(l.material.needsUpdate=!0,u=T,f=T.version,h=i.toneMapping),l.layers.enableAll(),M.unshift(l,l.geometry,l.material,0,0,null)):T&&T.isTexture&&(d===void 0&&(d=new et(new Xn(2,2),new rn({name:"BackgroundMaterial",uniforms:Ao($n.background.uniforms),vertexShader:$n.background.vertexShader,fragmentShader:$n.background.fragmentShader,side:hi,depthTest:!1,depthWrite:!1,fog:!1})),d.geometry.deleteAttribute("normal"),Object.defineProperty(d.material,"map",{get:function(){return this.uniforms.t2D.value}}),o.update(d)),d.material.uniforms.t2D.value=T,d.material.uniforms.backgroundIntensity.value=x.backgroundIntensity,d.material.toneMapped=_e.getTransfer(T.colorSpace)!==Te,T.matrixAutoUpdate===!0&&T.updateMatrix(),d.material.uniforms.uvTransform.value.copy(T.matrix),(u!==T||f!==T.version||h!==i.toneMapping)&&(d.material.needsUpdate=!0,u=T,f=T.version,h=i.toneMapping),d.layers.enableAll(),M.unshift(d,d.geometry,d.material,0,0,null))}function p(M,x){M.getRGB(Rs,iu(i)),n.buffers.color.setClear(Rs.r,Rs.g,Rs.b,x,r)}function S(){l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0),d!==void 0&&(d.geometry.dispose(),d.material.dispose(),d=void 0)}return{getClearColor:function(){return a},setClearColor:function(M,x=1){a.set(M),c=x,p(a,c)},getClearAlpha:function(){return c},setClearAlpha:function(M){c=M,p(a,c)},render:v,addToRenderList:m,dispose:S}}function gp(i,t){const e=i.getParameter(i.MAX_VERTEX_ATTRIBS),n={},o=f(null);let s=o,r=!1;function a(_,w,D,L,O){let X=!1;const B=u(L,D,w);s!==B&&(s=B,d(s.object)),X=h(_,L,D,O),X&&g(_,L,D,O),O!==null&&t.update(O,i.ELEMENT_ARRAY_BUFFER),(X||r)&&(r=!1,x(_,w,D,L),O!==null&&i.bindBuffer(i.ELEMENT_ARRAY_BUFFER,t.get(O).buffer))}function c(){return i.createVertexArray()}function d(_){return i.bindVertexArray(_)}function l(_){return i.deleteVertexArray(_)}function u(_,w,D){const L=D.wireframe===!0;let O=n[_.id];O===void 0&&(O={},n[_.id]=O);let X=O[w.id];X===void 0&&(X={},O[w.id]=X);let B=X[L];return B===void 0&&(B=f(c()),X[L]=B),B}function f(_){const w=[],D=[],L=[];for(let O=0;O<e;O++)w[O]=0,D[O]=0,L[O]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:w,enabledAttributes:D,attributeDivisors:L,object:_,attributes:{},index:null}}function h(_,w,D,L){const O=s.attributes,X=w.attributes;let B=0;const H=D.getAttributes();for(const N in H)if(H[N].location>=0){const Y=O[N];let Q=X[N];if(Q===void 0&&(N==="instanceMatrix"&&_.instanceMatrix&&(Q=_.instanceMatrix),N==="instanceColor"&&_.instanceColor&&(Q=_.instanceColor)),Y===void 0||Y.attribute!==Q||Q&&Y.data!==Q.data)return!0;B++}return s.attributesNum!==B||s.index!==L}function g(_,w,D,L){const O={},X=w.attributes;let B=0;const H=D.getAttributes();for(const N in H)if(H[N].location>=0){let Y=X[N];Y===void 0&&(N==="instanceMatrix"&&_.instanceMatrix&&(Y=_.instanceMatrix),N==="instanceColor"&&_.instanceColor&&(Y=_.instanceColor));const Q={};Q.attribute=Y,Y&&Y.data&&(Q.data=Y.data),O[N]=Q,B++}s.attributes=O,s.attributesNum=B,s.index=L}function v(){const _=s.newAttributes;for(let w=0,D=_.length;w<D;w++)_[w]=0}function m(_){p(_,0)}function p(_,w){const D=s.newAttributes,L=s.enabledAttributes,O=s.attributeDivisors;D[_]=1,L[_]===0&&(i.enableVertexAttribArray(_),L[_]=1),O[_]!==w&&(i.vertexAttribDivisor(_,w),O[_]=w)}function S(){const _=s.newAttributes,w=s.enabledAttributes;for(let D=0,L=w.length;D<L;D++)w[D]!==_[D]&&(i.disableVertexAttribArray(D),w[D]=0)}function M(_,w,D,L,O,X,B){B===!0?i.vertexAttribIPointer(_,w,D,O,X):i.vertexAttribPointer(_,w,D,L,O,X)}function x(_,w,D,L){v();const O=L.attributes,X=D.getAttributes(),B=w.defaultAttributeValues;for(const H in X){const N=X[H];if(N.location>=0){let V=O[H];if(V===void 0&&(H==="instanceMatrix"&&_.instanceMatrix&&(V=_.instanceMatrix),H==="instanceColor"&&_.instanceColor&&(V=_.instanceColor)),V!==void 0){const Y=V.normalized,Q=V.itemSize,j=t.get(V);if(j===void 0)continue;const nt=j.buffer,A=j.type,F=j.bytesPerElement,k=A===i.INT||A===i.UNSIGNED_INT||V.gpuType===Xa;if(V.isInterleavedBufferAttribute){const W=V.data,q=W.stride,$=V.offset;if(W.isInstancedInterleavedBuffer){for(let K=0;K<N.locationSize;K++)p(N.location+K,W.meshPerAttribute);_.isInstancedMesh!==!0&&L._maxInstanceCount===void 0&&(L._maxInstanceCount=W.meshPerAttribute*W.count)}else for(let K=0;K<N.locationSize;K++)m(N.location+K);i.bindBuffer(i.ARRAY_BUFFER,nt);for(let K=0;K<N.locationSize;K++)M(N.location+K,Q/N.locationSize,A,Y,q*F,($+Q/N.locationSize*K)*F,k)}else{if(V.isInstancedBufferAttribute){for(let W=0;W<N.locationSize;W++)p(N.location+W,V.meshPerAttribute);_.isInstancedMesh!==!0&&L._maxInstanceCount===void 0&&(L._maxInstanceCount=V.meshPerAttribute*V.count)}else for(let W=0;W<N.locationSize;W++)m(N.location+W);i.bindBuffer(i.ARRAY_BUFFER,nt);for(let W=0;W<N.locationSize;W++)M(N.location+W,Q/N.locationSize,A,Y,Q*F,Q/N.locationSize*W*F,k)}}else if(B!==void 0){const Y=B[H];if(Y!==void 0)switch(Y.length){case 2:i.vertexAttrib2fv(N.location,Y);break;case 3:i.vertexAttrib3fv(N.location,Y);break;case 4:i.vertexAttrib4fv(N.location,Y);break;default:i.vertexAttrib1fv(N.location,Y)}}}}S()}function T(){R();for(const _ in n){const w=n[_];for(const D in w){const L=w[D];for(const O in L)l(L[O].object),delete L[O];delete w[D]}delete n[_]}}function y(_){if(n[_.id]===void 0)return;const w=n[_.id];for(const D in w){const L=w[D];for(const O in L)l(L[O].object),delete L[O];delete w[D]}delete n[_.id]}function E(_){for(const w in n){const D=n[w];if(D[_.id]===void 0)continue;const L=D[_.id];for(const O in L)l(L[O].object),delete L[O];delete D[_.id]}}function R(){b(),r=!0,s!==o&&(s=o,d(s.object))}function b(){o.geometry=null,o.program=null,o.wireframe=!1}return{setup:a,reset:R,resetDefaultState:b,dispose:T,releaseStatesOfGeometry:y,releaseStatesOfProgram:E,initAttributes:v,enableAttribute:m,disableUnusedAttributes:S}}function vp(i,t,e){let n;function o(d){n=d}function s(d,l){i.drawArrays(n,d,l),e.update(l,n,1)}function r(d,l,u){u!==0&&(i.drawArraysInstanced(n,d,l,u),e.update(l,n,u))}function a(d,l,u){if(u===0)return;t.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,d,0,l,0,u);let h=0;for(let g=0;g<u;g++)h+=l[g];e.update(h,n,1)}function c(d,l,u,f){if(u===0)return;const h=t.get("WEBGL_multi_draw");if(h===null)for(let g=0;g<d.length;g++)r(d[g],l[g],f[g]);else{h.multiDrawArraysInstancedWEBGL(n,d,0,l,0,f,0,u);let g=0;for(let v=0;v<u;v++)g+=l[v]*f[v];e.update(g,n,1)}}this.setMode=o,this.render=s,this.renderInstances=r,this.renderMultiDraw=a,this.renderMultiDrawInstances=c}function xp(i,t,e,n){let o;function s(){if(o!==void 0)return o;if(t.has("EXT_texture_filter_anisotropic")===!0){const E=t.get("EXT_texture_filter_anisotropic");o=i.getParameter(E.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else o=0;return o}function r(E){return!(E!==Mn&&n.convert(E)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_FORMAT))}function a(E){const R=E===Sn&&(t.has("EXT_color_buffer_half_float")||t.has("EXT_color_buffer_float"));return!(E!==Jn&&n.convert(E)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_TYPE)&&E!==Zn&&!R)}function c(E){if(E==="highp"){if(i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.HIGH_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.HIGH_FLOAT).precision>0)return"highp";E="mediump"}return E==="mediump"&&i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.MEDIUM_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let d=e.precision!==void 0?e.precision:"highp";const l=c(d);l!==d&&(console.warn("THREE.WebGLRenderer:",d,"not supported, using",l,"instead."),d=l);const u=e.logarithmicDepthBuffer===!0,f=e.reverseDepthBuffer===!0&&t.has("EXT_clip_control"),h=i.getParameter(i.MAX_TEXTURE_IMAGE_UNITS),g=i.getParameter(i.MAX_VERTEX_TEXTURE_IMAGE_UNITS),v=i.getParameter(i.MAX_TEXTURE_SIZE),m=i.getParameter(i.MAX_CUBE_MAP_TEXTURE_SIZE),p=i.getParameter(i.MAX_VERTEX_ATTRIBS),S=i.getParameter(i.MAX_VERTEX_UNIFORM_VECTORS),M=i.getParameter(i.MAX_VARYING_VECTORS),x=i.getParameter(i.MAX_FRAGMENT_UNIFORM_VECTORS),T=g>0,y=i.getParameter(i.MAX_SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:s,getMaxPrecision:c,textureFormatReadable:r,textureTypeReadable:a,precision:d,logarithmicDepthBuffer:u,reverseDepthBuffer:f,maxTextures:h,maxVertexTextures:g,maxTextureSize:v,maxCubemapSize:m,maxAttributes:p,maxVertexUniforms:S,maxVaryings:M,maxFragmentUniforms:x,vertexTextures:T,maxSamples:y}}function _p(i){const t=this;let e=null,n=0,o=!1,s=!1;const r=new wi,a=new de,c={value:null,needsUpdate:!1};this.uniform=c,this.numPlanes=0,this.numIntersection=0,this.init=function(u,f){const h=u.length!==0||f||n!==0||o;return o=f,n=u.length,h},this.beginShadows=function(){s=!0,l(null)},this.endShadows=function(){s=!1},this.setGlobalState=function(u,f){e=l(u,f,0)},this.setState=function(u,f,h){const g=u.clippingPlanes,v=u.clipIntersection,m=u.clipShadows,p=i.get(u);if(!o||g===null||g.length===0||s&&!m)s?l(null):d();else{const S=s?0:n,M=S*4;let x=p.clippingState||null;c.value=x,x=l(g,f,M,h);for(let T=0;T!==M;++T)x[T]=e[T];p.clippingState=x,this.numIntersection=v?this.numPlanes:0,this.numPlanes+=S}};function d(){c.value!==e&&(c.value=e,c.needsUpdate=n>0),t.numPlanes=n,t.numIntersection=0}function l(u,f,h,g){const v=u!==null?u.length:0;let m=null;if(v!==0){if(m=c.value,g!==!0||m===null){const p=h+v*4,S=f.matrixWorldInverse;a.getNormalMatrix(S),(m===null||m.length<p)&&(m=new Float32Array(p));for(let M=0,x=h;M!==v;++M,x+=4)r.copy(u[M]).applyMatrix4(S,a),r.normal.toArray(m,x),m[x+3]=r.constant}c.value=m,c.needsUpdate=!0}return t.numPlanes=v,t.numIntersection=0,m}}function Mp(i){let t=new WeakMap;function e(r,a){return a===ra?r.mapping=So:a===aa&&(r.mapping=yo),r}function n(r){if(r&&r.isTexture){const a=r.mapping;if(a===ra||a===aa)if(t.has(r)){const c=t.get(r).texture;return e(c,r.mapping)}else{const c=r.image;if(c&&c.height>0){const d=new Js(c.height);return d.fromEquirectangularTexture(i,r),t.set(r,d),r.addEventListener("dispose",o),e(d.texture,r.mapping)}else return null}}return r}function o(r){const a=r.target;a.removeEventListener("dispose",o);const c=t.get(a);c!==void 0&&(t.delete(a),c.dispose())}function s(){t=new WeakMap}return{get:n,dispose:s}}const mo=4,$c=[.125,.215,.35,.446,.526,.582],Oi=20,Gr=new rc,Zc=new Kt;let Wr=null,Vr=0,Xr=0,qr=!1;const Fi=(1+Math.sqrt(5))/2,uo=1/Fi,Kc=[new C(-Fi,uo,0),new C(Fi,uo,0),new C(-uo,0,Fi),new C(uo,0,Fi),new C(0,Fi,-uo),new C(0,Fi,uo),new C(-1,1,-1),new C(1,1,-1),new C(-1,1,1),new C(1,1,1)],Sp=new C;class ka{constructor(t){this._renderer=t,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(t,e=0,n=.1,o=100,s={}){const{size:r=256,position:a=Sp}=s;Wr=this._renderer.getRenderTarget(),Vr=this._renderer.getActiveCubeFace(),Xr=this._renderer.getActiveMipmapLevel(),qr=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(r);const c=this._allocateTargets();return c.depthBuffer=!0,this._sceneToCubeUV(t,n,o,c,a),e>0&&this._blur(c,0,0,e),this._applyPMREM(c),this._cleanup(c),c}fromEquirectangular(t,e=null){return this._fromTexture(t,e)}fromCubemap(t,e=null){return this._fromTexture(t,e)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=Qc(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=jc(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose()}_setSize(t){this._lodMax=Math.floor(Math.log2(t)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let t=0;t<this._lodPlanes.length;t++)this._lodPlanes[t].dispose()}_cleanup(t){this._renderer.setRenderTarget(Wr,Vr,Xr),this._renderer.xr.enabled=qr,t.scissorTest=!1,Cs(t,0,0,t.width,t.height)}_fromTexture(t,e){t.mapping===So||t.mapping===yo?this._setSize(t.image.length===0?16:t.image[0].width||t.image[0].image.width):this._setSize(t.image.width/4),Wr=this._renderer.getRenderTarget(),Vr=this._renderer.getActiveCubeFace(),Xr=this._renderer.getActiveMipmapLevel(),qr=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;const n=e||this._allocateTargets();return this._textureToCubeUV(t,n),this._applyPMREM(n),this._cleanup(n),n}_allocateTargets(){const t=3*Math.max(this._cubeSize,112),e=4*this._cubeSize,n={magFilter:Fe,minFilter:Fe,generateMipmaps:!1,type:Sn,format:Mn,colorSpace:Un,depthBuffer:!1},o=Jc(t,e,n);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==t||this._pingPongRenderTarget.height!==e){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=Jc(t,e,n);const{_lodMax:s}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=yp(s)),this._blurMaterial=wp(s,t,e)}return o}_compileMaterial(t){const e=new et(this._lodPlanes[0],t);this._renderer.compile(e,Gr)}_sceneToCubeUV(t,e,n,o,s){const c=new pn(90,1,e,n),d=[1,-1,1,1,1,1],l=[1,1,1,-1,-1,-1],u=this._renderer,f=u.autoClear,h=u.toneMapping;u.getClearColor(Zc),u.toneMapping=An,u.autoClear=!1;const g=new To({name:"PMREM.Background",side:cn,depthWrite:!1,depthTest:!1}),v=new et(new Ot,g);let m=!1;const p=t.background;p?p.isColor&&(g.color.copy(p),t.background=null,m=!0):(g.color.copy(Zc),m=!0);for(let S=0;S<6;S++){const M=S%3;M===0?(c.up.set(0,d[S],0),c.position.set(s.x,s.y,s.z),c.lookAt(s.x+l[S],s.y,s.z)):M===1?(c.up.set(0,0,d[S]),c.position.set(s.x,s.y,s.z),c.lookAt(s.x,s.y+l[S],s.z)):(c.up.set(0,d[S],0),c.position.set(s.x,s.y,s.z),c.lookAt(s.x,s.y,s.z+l[S]));const x=this._cubeSize;Cs(o,M*x,S>2?x:0,x,x),u.setRenderTarget(o),m&&u.render(v,c),u.render(t,c)}v.geometry.dispose(),v.material.dispose(),u.toneMapping=h,u.autoClear=f,t.background=p}_textureToCubeUV(t,e){const n=this._renderer,o=t.mapping===So||t.mapping===yo;o?(this._cubemapMaterial===null&&(this._cubemapMaterial=Qc()),this._cubemapMaterial.uniforms.flipEnvMap.value=t.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=jc());const s=o?this._cubemapMaterial:this._equirectMaterial,r=new et(this._lodPlanes[0],s),a=s.uniforms;a.envMap.value=t;const c=this._cubeSize;Cs(e,0,0,3*c,2*c),n.setRenderTarget(e),n.render(r,Gr)}_applyPMREM(t){const e=this._renderer,n=e.autoClear;e.autoClear=!1;const o=this._lodPlanes.length;for(let s=1;s<o;s++){const r=Math.sqrt(this._sigmas[s]*this._sigmas[s]-this._sigmas[s-1]*this._sigmas[s-1]),a=Kc[(o-s-1)%Kc.length];this._blur(t,s-1,s,r,a)}e.autoClear=n}_blur(t,e,n,o,s){const r=this._pingPongRenderTarget;this._halfBlur(t,r,e,n,o,"latitudinal",s),this._halfBlur(r,t,n,n,o,"longitudinal",s)}_halfBlur(t,e,n,o,s,r,a){const c=this._renderer,d=this._blurMaterial;r!=="latitudinal"&&r!=="longitudinal"&&console.error("blur direction must be either latitudinal or longitudinal!");const l=3,u=new et(this._lodPlanes[o],d),f=d.uniforms,h=this._sizeLods[n]-1,g=isFinite(s)?Math.PI/(2*h):2*Math.PI/(2*Oi-1),v=s/g,m=isFinite(s)?1+Math.floor(l*v):Oi;m>Oi&&console.warn(`sigmaRadians, ${s}, is too large and will clip, as it requested ${m} samples when the maximum is set to ${Oi}`);const p=[];let S=0;for(let E=0;E<Oi;++E){const R=E/v,b=Math.exp(-R*R/2);p.push(b),E===0?S+=b:E<m&&(S+=2*b)}for(let E=0;E<p.length;E++)p[E]=p[E]/S;f.envMap.value=t.texture,f.samples.value=m,f.weights.value=p,f.latitudinal.value=r==="latitudinal",a&&(f.poleAxis.value=a);const{_lodMax:M}=this;f.dTheta.value=g,f.mipInt.value=M-n;const x=this._sizeLods[o],T=3*x*(o>M-mo?o-M+mo:0),y=4*(this._cubeSize-x);Cs(e,T,y,3*x,2*x),c.setRenderTarget(e),c.render(u,Gr)}}function yp(i){const t=[],e=[],n=[];let o=i;const s=i-mo+1+$c.length;for(let r=0;r<s;r++){const a=Math.pow(2,o);e.push(a);let c=1/a;r>i-mo?c=$c[r-i+mo-1]:r===0&&(c=0),n.push(c);const d=1/(a-2),l=-d,u=1+d,f=[l,l,u,l,u,u,l,l,u,u,l,u],h=6,g=6,v=3,m=2,p=1,S=new Float32Array(v*g*h),M=new Float32Array(m*g*h),x=new Float32Array(p*g*h);for(let y=0;y<h;y++){const E=y%3*2/3-1,R=y>2?0:-1,b=[E,R,0,E+2/3,R,0,E+2/3,R+1,0,E,R,0,E+2/3,R+1,0,E,R+1,0];S.set(b,v*g*y),M.set(f,m*g*y);const _=[y,y,y,y,y,y];x.set(_,p*g*y)}const T=new Se;T.setAttribute("position",new Pe(S,v)),T.setAttribute("uv",new Pe(M,m)),T.setAttribute("faceIndex",new Pe(x,p)),t.push(T),o>mo&&o--}return{lodPlanes:t,sizeLods:e,sigmas:n}}function Jc(i,t,e){const n=new jn(i,t,e);return n.texture.mapping=or,n.texture.name="PMREM.cubeUv",n.scissorTest=!0,n}function Cs(i,t,e,n,o){i.viewport.set(t,e,n,o),i.scissor.set(t,e,n,o)}function wp(i,t,e){const n=new Float32Array(Oi),o=new C(0,1,0);return new rn({name:"SphericalGaussianBlur",defines:{n:Oi,CUBEUV_TEXEL_WIDTH:1/t,CUBEUV_TEXEL_HEIGHT:1/e,CUBEUV_MAX_MIP:`${i}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:n},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:o}},vertexShader:ac(),fragmentShader:`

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
		`,blending:bi,depthTest:!1,depthWrite:!1})}function jc(){return new rn({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:ac(),fragmentShader:`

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
		`,blending:bi,depthTest:!1,depthWrite:!1})}function Qc(){return new rn({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:ac(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:bi,depthTest:!1,depthWrite:!1})}function ac(){return`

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
	`}function bp(i){let t=new WeakMap,e=null;function n(a){if(a&&a.isTexture){const c=a.mapping,d=c===ra||c===aa,l=c===So||c===yo;if(d||l){let u=t.get(a);const f=u!==void 0?u.texture.pmremVersion:0;if(a.isRenderTargetTexture&&a.pmremVersion!==f)return e===null&&(e=new ka(i)),u=d?e.fromEquirectangular(a,u):e.fromCubemap(a,u),u.texture.pmremVersion=a.pmremVersion,t.set(a,u),u.texture;if(u!==void 0)return u.texture;{const h=a.image;return d&&h&&h.height>0||l&&h&&o(h)?(e===null&&(e=new ka(i)),u=d?e.fromEquirectangular(a):e.fromCubemap(a),u.texture.pmremVersion=a.pmremVersion,t.set(a,u),a.addEventListener("dispose",s),u.texture):null}}}return a}function o(a){let c=0;const d=6;for(let l=0;l<d;l++)a[l]!==void 0&&c++;return c===d}function s(a){const c=a.target;c.removeEventListener("dispose",s);const d=t.get(c);d!==void 0&&(t.delete(c),d.dispose())}function r(){t=new WeakMap,e!==null&&(e.dispose(),e=null)}return{get:n,dispose:r}}function Ep(i){const t={};function e(n){if(t[n]!==void 0)return t[n];let o;switch(n){case"WEBGL_depth_texture":o=i.getExtension("WEBGL_depth_texture")||i.getExtension("MOZ_WEBGL_depth_texture")||i.getExtension("WEBKIT_WEBGL_depth_texture");break;case"EXT_texture_filter_anisotropic":o=i.getExtension("EXT_texture_filter_anisotropic")||i.getExtension("MOZ_EXT_texture_filter_anisotropic")||i.getExtension("WEBKIT_EXT_texture_filter_anisotropic");break;case"WEBGL_compressed_texture_s3tc":o=i.getExtension("WEBGL_compressed_texture_s3tc")||i.getExtension("MOZ_WEBGL_compressed_texture_s3tc")||i.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");break;case"WEBGL_compressed_texture_pvrtc":o=i.getExtension("WEBGL_compressed_texture_pvrtc")||i.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");break;default:o=i.getExtension(n)}return t[n]=o,o}return{has:function(n){return e(n)!==null},init:function(){e("EXT_color_buffer_float"),e("WEBGL_clip_cull_distance"),e("OES_texture_float_linear"),e("EXT_color_buffer_half_float"),e("WEBGL_multisampled_render_to_texture"),e("WEBGL_render_shared_exponent")},get:function(n){const o=e(n);return o===null&&Ui("THREE.WebGLRenderer: "+n+" extension not supported."),o}}}function Tp(i,t,e,n){const o={},s=new WeakMap;function r(u){const f=u.target;f.index!==null&&t.remove(f.index);for(const g in f.attributes)t.remove(f.attributes[g]);f.removeEventListener("dispose",r),delete o[f.id];const h=s.get(f);h&&(t.remove(h),s.delete(f)),n.releaseStatesOfGeometry(f),f.isInstancedBufferGeometry===!0&&delete f._maxInstanceCount,e.memory.geometries--}function a(u,f){return o[f.id]===!0||(f.addEventListener("dispose",r),o[f.id]=!0,e.memory.geometries++),f}function c(u){const f=u.attributes;for(const h in f)t.update(f[h],i.ARRAY_BUFFER)}function d(u){const f=[],h=u.index,g=u.attributes.position;let v=0;if(h!==null){const S=h.array;v=h.version;for(let M=0,x=S.length;M<x;M+=3){const T=S[M+0],y=S[M+1],E=S[M+2];f.push(T,y,y,E,E,T)}}else if(g!==void 0){const S=g.array;v=g.version;for(let M=0,x=S.length/3-1;M<x;M+=3){const T=M+0,y=M+1,E=M+2;f.push(T,y,y,E,E,T)}}else return;const m=new(Kl(f)?nu:eu)(f,1);m.version=v;const p=s.get(u);p&&t.remove(p),s.set(u,m)}function l(u){const f=s.get(u);if(f){const h=u.index;h!==null&&f.version<h.version&&d(u)}else d(u);return s.get(u)}return{get:a,update:c,getWireframeAttribute:l}}function Ap(i,t,e){let n;function o(f){n=f}let s,r;function a(f){s=f.type,r=f.bytesPerElement}function c(f,h){i.drawElements(n,h,s,f*r),e.update(h,n,1)}function d(f,h,g){g!==0&&(i.drawElementsInstanced(n,h,s,f*r,g),e.update(h,n,g))}function l(f,h,g){if(g===0)return;t.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,h,0,s,f,0,g);let m=0;for(let p=0;p<g;p++)m+=h[p];e.update(m,n,1)}function u(f,h,g,v){if(g===0)return;const m=t.get("WEBGL_multi_draw");if(m===null)for(let p=0;p<f.length;p++)d(f[p]/r,h[p],v[p]);else{m.multiDrawElementsInstancedWEBGL(n,h,0,s,f,0,v,0,g);let p=0;for(let S=0;S<g;S++)p+=h[S]*v[S];e.update(p,n,1)}}this.setMode=o,this.setIndex=a,this.render=c,this.renderInstances=d,this.renderMultiDraw=l,this.renderMultiDrawInstances=u}function Rp(i){const t={geometries:0,textures:0},e={frame:0,calls:0,triangles:0,points:0,lines:0};function n(s,r,a){switch(e.calls++,r){case i.TRIANGLES:e.triangles+=a*(s/3);break;case i.LINES:e.lines+=a*(s/2);break;case i.LINE_STRIP:e.lines+=a*(s-1);break;case i.LINE_LOOP:e.lines+=a*s;break;case i.POINTS:e.points+=a*s;break;default:console.error("THREE.WebGLInfo: Unknown draw mode:",r);break}}function o(){e.calls=0,e.triangles=0,e.points=0,e.lines=0}return{memory:t,render:e,programs:null,autoReset:!0,reset:o,update:n}}function Cp(i,t,e){const n=new WeakMap,o=new be;function s(r,a,c){const d=r.morphTargetInfluences,l=a.morphAttributes.position||a.morphAttributes.normal||a.morphAttributes.color,u=l!==void 0?l.length:0;let f=n.get(a);if(f===void 0||f.count!==u){let _=function(){R.dispose(),n.delete(a),a.removeEventListener("dispose",_)};var h=_;f!==void 0&&f.texture.dispose();const g=a.morphAttributes.position!==void 0,v=a.morphAttributes.normal!==void 0,m=a.morphAttributes.color!==void 0,p=a.morphAttributes.position||[],S=a.morphAttributes.normal||[],M=a.morphAttributes.color||[];let x=0;g===!0&&(x=1),v===!0&&(x=2),m===!0&&(x=3);let T=a.attributes.position.count*x,y=1;T>t.maxTextureSize&&(y=Math.ceil(T/t.maxTextureSize),T=t.maxTextureSize);const E=new Float32Array(T*y*4*u),R=new Jl(E,T,y,u);R.type=Zn,R.needsUpdate=!0;const b=x*4;for(let w=0;w<u;w++){const D=p[w],L=S[w],O=M[w],X=T*y*4*w;for(let B=0;B<D.count;B++){const H=B*b;g===!0&&(o.fromBufferAttribute(D,B),E[X+H+0]=o.x,E[X+H+1]=o.y,E[X+H+2]=o.z,E[X+H+3]=0),v===!0&&(o.fromBufferAttribute(L,B),E[X+H+4]=o.x,E[X+H+5]=o.y,E[X+H+6]=o.z,E[X+H+7]=0),m===!0&&(o.fromBufferAttribute(O,B),E[X+H+8]=o.x,E[X+H+9]=o.y,E[X+H+10]=o.z,E[X+H+11]=O.itemSize===4?o.w:1)}}f={count:u,texture:R,size:new Lt(T,y)},n.set(a,f),a.addEventListener("dispose",_)}if(r.isInstancedMesh===!0&&r.morphTexture!==null)c.getUniforms().setValue(i,"morphTexture",r.morphTexture,e);else{let g=0;for(let m=0;m<d.length;m++)g+=d[m];const v=a.morphTargetsRelative?1:1-g;c.getUniforms().setValue(i,"morphTargetBaseInfluence",v),c.getUniforms().setValue(i,"morphTargetInfluences",d)}c.getUniforms().setValue(i,"morphTargetsTexture",f.texture,e),c.getUniforms().setValue(i,"morphTargetsTextureSize",f.size)}return{update:s}}function Pp(i,t,e,n){let o=new WeakMap;function s(c){const d=n.render.frame,l=c.geometry,u=t.get(c,l);if(o.get(u)!==d&&(t.update(u),o.set(u,d)),c.isInstancedMesh&&(c.hasEventListener("dispose",a)===!1&&c.addEventListener("dispose",a),o.get(c)!==d&&(e.update(c.instanceMatrix,i.ARRAY_BUFFER),c.instanceColor!==null&&e.update(c.instanceColor,i.ARRAY_BUFFER),o.set(c,d))),c.isSkinnedMesh){const f=c.skeleton;o.get(f)!==d&&(f.update(),o.set(f,d))}return u}function r(){o=new WeakMap}function a(c){const d=c.target;d.removeEventListener("dispose",a),e.remove(d.instanceMatrix),d.instanceColor!==null&&e.remove(d.instanceColor)}return{update:s,dispose:r}}const fu=new ln,tl=new cu(1,1),hu=new Jl,pu=new Bd,mu=new su,el=[],nl=[],il=new Float32Array(16),ol=new Float32Array(9),sl=new Float32Array(4);function Lo(i,t,e){const n=i[0];if(n<=0||n>0)return i;const o=t*e;let s=el[o];if(s===void 0&&(s=new Float32Array(o),el[o]=s),t!==0){n.toArray(s,0);for(let r=1,a=0;r!==t;++r)a+=e,i[r].toArray(s,a)}return s}function Xe(i,t){if(i.length!==t.length)return!1;for(let e=0,n=i.length;e<n;e++)if(i[e]!==t[e])return!1;return!0}function qe(i,t){for(let e=0,n=t.length;e<n;e++)i[e]=t[e]}function cr(i,t){let e=nl[t];e===void 0&&(e=new Int32Array(t),nl[t]=e);for(let n=0;n!==t;++n)e[n]=i.allocateTextureUnit();return e}function Lp(i,t){const e=this.cache;e[0]!==t&&(i.uniform1f(this.addr,t),e[0]=t)}function Dp(i,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2f(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Xe(e,t))return;i.uniform2fv(this.addr,t),qe(e,t)}}function Ip(i,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3f(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else if(t.r!==void 0)(e[0]!==t.r||e[1]!==t.g||e[2]!==t.b)&&(i.uniform3f(this.addr,t.r,t.g,t.b),e[0]=t.r,e[1]=t.g,e[2]=t.b);else{if(Xe(e,t))return;i.uniform3fv(this.addr,t),qe(e,t)}}function Np(i,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4f(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Xe(e,t))return;i.uniform4fv(this.addr,t),qe(e,t)}}function Up(i,t){const e=this.cache,n=t.elements;if(n===void 0){if(Xe(e,t))return;i.uniformMatrix2fv(this.addr,!1,t),qe(e,t)}else{if(Xe(e,n))return;sl.set(n),i.uniformMatrix2fv(this.addr,!1,sl),qe(e,n)}}function Fp(i,t){const e=this.cache,n=t.elements;if(n===void 0){if(Xe(e,t))return;i.uniformMatrix3fv(this.addr,!1,t),qe(e,t)}else{if(Xe(e,n))return;ol.set(n),i.uniformMatrix3fv(this.addr,!1,ol),qe(e,n)}}function Bp(i,t){const e=this.cache,n=t.elements;if(n===void 0){if(Xe(e,t))return;i.uniformMatrix4fv(this.addr,!1,t),qe(e,t)}else{if(Xe(e,n))return;il.set(n),i.uniformMatrix4fv(this.addr,!1,il),qe(e,n)}}function Op(i,t){const e=this.cache;e[0]!==t&&(i.uniform1i(this.addr,t),e[0]=t)}function kp(i,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2i(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Xe(e,t))return;i.uniform2iv(this.addr,t),qe(e,t)}}function zp(i,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3i(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(Xe(e,t))return;i.uniform3iv(this.addr,t),qe(e,t)}}function Hp(i,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4i(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Xe(e,t))return;i.uniform4iv(this.addr,t),qe(e,t)}}function Gp(i,t){const e=this.cache;e[0]!==t&&(i.uniform1ui(this.addr,t),e[0]=t)}function Wp(i,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2ui(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Xe(e,t))return;i.uniform2uiv(this.addr,t),qe(e,t)}}function Vp(i,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3ui(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(Xe(e,t))return;i.uniform3uiv(this.addr,t),qe(e,t)}}function Xp(i,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4ui(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Xe(e,t))return;i.uniform4uiv(this.addr,t),qe(e,t)}}function qp(i,t,e){const n=this.cache,o=e.allocateTextureUnit();n[0]!==o&&(i.uniform1i(this.addr,o),n[0]=o);let s;this.type===i.SAMPLER_2D_SHADOW?(tl.compareFunction=Zl,s=tl):s=fu,e.setTexture2D(t||s,o)}function Yp(i,t,e){const n=this.cache,o=e.allocateTextureUnit();n[0]!==o&&(i.uniform1i(this.addr,o),n[0]=o),e.setTexture3D(t||pu,o)}function $p(i,t,e){const n=this.cache,o=e.allocateTextureUnit();n[0]!==o&&(i.uniform1i(this.addr,o),n[0]=o),e.setTextureCube(t||mu,o)}function Zp(i,t,e){const n=this.cache,o=e.allocateTextureUnit();n[0]!==o&&(i.uniform1i(this.addr,o),n[0]=o),e.setTexture2DArray(t||hu,o)}function Kp(i){switch(i){case 5126:return Lp;case 35664:return Dp;case 35665:return Ip;case 35666:return Np;case 35674:return Up;case 35675:return Fp;case 35676:return Bp;case 5124:case 35670:return Op;case 35667:case 35671:return kp;case 35668:case 35672:return zp;case 35669:case 35673:return Hp;case 5125:return Gp;case 36294:return Wp;case 36295:return Vp;case 36296:return Xp;case 35678:case 36198:case 36298:case 36306:case 35682:return qp;case 35679:case 36299:case 36307:return Yp;case 35680:case 36300:case 36308:case 36293:return $p;case 36289:case 36303:case 36311:case 36292:return Zp}}function Jp(i,t){i.uniform1fv(this.addr,t)}function jp(i,t){const e=Lo(t,this.size,2);i.uniform2fv(this.addr,e)}function Qp(i,t){const e=Lo(t,this.size,3);i.uniform3fv(this.addr,e)}function tm(i,t){const e=Lo(t,this.size,4);i.uniform4fv(this.addr,e)}function em(i,t){const e=Lo(t,this.size,4);i.uniformMatrix2fv(this.addr,!1,e)}function nm(i,t){const e=Lo(t,this.size,9);i.uniformMatrix3fv(this.addr,!1,e)}function im(i,t){const e=Lo(t,this.size,16);i.uniformMatrix4fv(this.addr,!1,e)}function om(i,t){i.uniform1iv(this.addr,t)}function sm(i,t){i.uniform2iv(this.addr,t)}function rm(i,t){i.uniform3iv(this.addr,t)}function am(i,t){i.uniform4iv(this.addr,t)}function cm(i,t){i.uniform1uiv(this.addr,t)}function lm(i,t){i.uniform2uiv(this.addr,t)}function um(i,t){i.uniform3uiv(this.addr,t)}function dm(i,t){i.uniform4uiv(this.addr,t)}function fm(i,t,e){const n=this.cache,o=t.length,s=cr(e,o);Xe(n,s)||(i.uniform1iv(this.addr,s),qe(n,s));for(let r=0;r!==o;++r)e.setTexture2D(t[r]||fu,s[r])}function hm(i,t,e){const n=this.cache,o=t.length,s=cr(e,o);Xe(n,s)||(i.uniform1iv(this.addr,s),qe(n,s));for(let r=0;r!==o;++r)e.setTexture3D(t[r]||pu,s[r])}function pm(i,t,e){const n=this.cache,o=t.length,s=cr(e,o);Xe(n,s)||(i.uniform1iv(this.addr,s),qe(n,s));for(let r=0;r!==o;++r)e.setTextureCube(t[r]||mu,s[r])}function mm(i,t,e){const n=this.cache,o=t.length,s=cr(e,o);Xe(n,s)||(i.uniform1iv(this.addr,s),qe(n,s));for(let r=0;r!==o;++r)e.setTexture2DArray(t[r]||hu,s[r])}function gm(i){switch(i){case 5126:return Jp;case 35664:return jp;case 35665:return Qp;case 35666:return tm;case 35674:return em;case 35675:return nm;case 35676:return im;case 5124:case 35670:return om;case 35667:case 35671:return sm;case 35668:case 35672:return rm;case 35669:case 35673:return am;case 5125:return cm;case 36294:return lm;case 36295:return um;case 36296:return dm;case 35678:case 36198:case 36298:case 36306:case 35682:return fm;case 35679:case 36299:case 36307:return hm;case 35680:case 36300:case 36308:case 36293:return pm;case 36289:case 36303:case 36311:case 36292:return mm}}class vm{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.setValue=Kp(e.type)}}class xm{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.size=e.size,this.setValue=gm(e.type)}}class _m{constructor(t){this.id=t,this.seq=[],this.map={}}setValue(t,e,n){const o=this.seq;for(let s=0,r=o.length;s!==r;++s){const a=o[s];a.setValue(t,e[a.id],n)}}}const Yr=/(\w+)(\])?(\[|\.)?/g;function rl(i,t){i.seq.push(t),i.map[t.id]=t}function Mm(i,t,e){const n=i.name,o=n.length;for(Yr.lastIndex=0;;){const s=Yr.exec(n),r=Yr.lastIndex;let a=s[1];const c=s[2]==="]",d=s[3];if(c&&(a=a|0),d===void 0||d==="["&&r+2===o){rl(e,d===void 0?new vm(a,i,t):new xm(a,i,t));break}else{let u=e.map[a];u===void 0&&(u=new _m(a),rl(e,u)),e=u}}}class Ws{constructor(t,e){this.seq=[],this.map={};const n=t.getProgramParameter(e,t.ACTIVE_UNIFORMS);for(let o=0;o<n;++o){const s=t.getActiveUniform(e,o),r=t.getUniformLocation(e,s.name);Mm(s,r,this)}}setValue(t,e,n,o){const s=this.map[e];s!==void 0&&s.setValue(t,n,o)}setOptional(t,e,n){const o=e[n];o!==void 0&&this.setValue(t,n,o)}static upload(t,e,n,o){for(let s=0,r=e.length;s!==r;++s){const a=e[s],c=n[a.id];c.needsUpdate!==!1&&a.setValue(t,c.value,o)}}static seqWithValue(t,e){const n=[];for(let o=0,s=t.length;o!==s;++o){const r=t[o];r.id in e&&n.push(r)}return n}}function al(i,t,e){const n=i.createShader(t);return i.shaderSource(n,e),i.compileShader(n),n}const Sm=37297;let ym=0;function wm(i,t){const e=i.split(`
`),n=[],o=Math.max(t-6,0),s=Math.min(t+6,e.length);for(let r=o;r<s;r++){const a=r+1;n.push(`${a===t?">":" "} ${a}: ${e[r]}`)}return n.join(`
`)}const cl=new de;function bm(i){_e._getMatrix(cl,_e.workingColorSpace,i);const t=`mat3( ${cl.elements.map(e=>e.toFixed(4))} )`;switch(_e.getTransfer(i)){case Ys:return[t,"LinearTransferOETF"];case Te:return[t,"sRGBTransferOETF"];default:return console.warn("THREE.WebGLProgram: Unsupported color space: ",i),[t,"LinearTransferOETF"]}}function ll(i,t,e){const n=i.getShaderParameter(t,i.COMPILE_STATUS),o=i.getShaderInfoLog(t).trim();if(n&&o==="")return"";const s=/ERROR: 0:(\d+)/.exec(o);if(s){const r=parseInt(s[1]);return e.toUpperCase()+`

`+o+`

`+wm(i.getShaderSource(t),r)}else return o}function Em(i,t){const e=bm(t);return[`vec4 ${i}( vec4 value ) {`,`	return ${e[1]}( vec4( value.rgb * ${e[0]}, value.a ) );`,"}"].join(`
`)}function Tm(i,t){let e;switch(t){case Ku:e="Linear";break;case Ju:e="Reinhard";break;case ju:e="Cineon";break;case Qu:e="ACESFilmic";break;case Bl:e="AgX";break;case ed:e="Neutral";break;case td:e="Custom";break;default:console.warn("THREE.WebGLProgram: Unsupported toneMapping:",t),e="Linear"}return"vec3 "+i+"( vec3 color ) { return "+e+"ToneMapping( color ); }"}const Ps=new C;function Am(){_e.getLuminanceCoefficients(Ps);const i=Ps.x.toFixed(4),t=Ps.y.toFixed(4),e=Ps.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${i}, ${t}, ${e} );`,"	return dot( weights, rgb );","}"].join(`
`)}function Rm(i){return[i.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",i.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(Yo).join(`
`)}function Cm(i){const t=[];for(const e in i){const n=i[e];n!==!1&&t.push("#define "+e+" "+n)}return t.join(`
`)}function Pm(i,t){const e={},n=i.getProgramParameter(t,i.ACTIVE_ATTRIBUTES);for(let o=0;o<n;o++){const s=i.getActiveAttrib(t,o),r=s.name;let a=1;s.type===i.FLOAT_MAT2&&(a=2),s.type===i.FLOAT_MAT3&&(a=3),s.type===i.FLOAT_MAT4&&(a=4),e[r]={type:s.type,location:i.getAttribLocation(t,r),locationSize:a}}return e}function Yo(i){return i!==""}function ul(i,t){const e=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return i.replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,e).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows)}function dl(i,t){return i.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}const Lm=/^[ \t]*#include +<([\w\d./]+)>/gm;function za(i){return i.replace(Lm,Im)}const Dm=new Map;function Im(i,t){let e=he[t];if(e===void 0){const n=Dm.get(t);if(n!==void 0)e=he[n],console.warn('THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',t,n);else throw new Error("Can not resolve #include <"+t+">")}return za(e)}const Nm=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function fl(i){return i.replace(Nm,Um)}function Um(i,t,e,n){let o="";for(let s=parseInt(t);s<parseInt(e);s++)o+=n.replace(/\[\s*i\s*\]/g,"[ "+s+" ]").replace(/UNROLLED_LOOP_INDEX/g,s);return o}function hl(i){let t=`precision ${i.precision} float;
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
#define LOW_PRECISION`),t}function Fm(i){let t="SHADOWMAP_TYPE_BASIC";return i.shadowMapType===Ul?t="SHADOWMAP_TYPE_PCF":i.shadowMapType===Va?t="SHADOWMAP_TYPE_PCF_SOFT":i.shadowMapType===ai&&(t="SHADOWMAP_TYPE_VSM"),t}function Bm(i){let t="ENVMAP_TYPE_CUBE";if(i.envMap)switch(i.envMapMode){case So:case yo:t="ENVMAP_TYPE_CUBE";break;case or:t="ENVMAP_TYPE_CUBE_UV";break}return t}function Om(i){let t="ENVMAP_MODE_REFLECTION";if(i.envMap)switch(i.envMapMode){case yo:t="ENVMAP_MODE_REFRACTION";break}return t}function km(i){let t="ENVMAP_BLENDING_NONE";if(i.envMap)switch(i.combine){case Fl:t="ENVMAP_BLENDING_MULTIPLY";break;case $u:t="ENVMAP_BLENDING_MIX";break;case Zu:t="ENVMAP_BLENDING_ADD";break}return t}function zm(i){const t=i.envMapCubeUVHeight;if(t===null)return null;const e=Math.log2(t)-2,n=1/t;return{texelWidth:1/(3*Math.max(Math.pow(2,e),112)),texelHeight:n,maxMip:e}}function Hm(i,t,e,n){const o=i.getContext(),s=e.defines;let r=e.vertexShader,a=e.fragmentShader;const c=Fm(e),d=Bm(e),l=Om(e),u=km(e),f=zm(e),h=Rm(e),g=Cm(s),v=o.createProgram();let m,p,S=e.glslVersion?"#version "+e.glslVersion+`
`:"";e.isRawShaderMaterial?(m=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,g].filter(Yo).join(`
`),m.length>0&&(m+=`
`),p=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,g].filter(Yo).join(`
`),p.length>0&&(p+=`
`)):(m=[hl(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,g,e.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",e.batching?"#define USE_BATCHING":"",e.batchingColor?"#define USE_BATCHING_COLOR":"",e.instancing?"#define USE_INSTANCING":"",e.instancingColor?"#define USE_INSTANCING_COLOR":"",e.instancingMorph?"#define USE_INSTANCING_MORPH":"",e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.map?"#define USE_MAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+l:"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.displacementMap?"#define USE_DISPLACEMENTMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.mapUv?"#define MAP_UV "+e.mapUv:"",e.alphaMapUv?"#define ALPHAMAP_UV "+e.alphaMapUv:"",e.lightMapUv?"#define LIGHTMAP_UV "+e.lightMapUv:"",e.aoMapUv?"#define AOMAP_UV "+e.aoMapUv:"",e.emissiveMapUv?"#define EMISSIVEMAP_UV "+e.emissiveMapUv:"",e.bumpMapUv?"#define BUMPMAP_UV "+e.bumpMapUv:"",e.normalMapUv?"#define NORMALMAP_UV "+e.normalMapUv:"",e.displacementMapUv?"#define DISPLACEMENTMAP_UV "+e.displacementMapUv:"",e.metalnessMapUv?"#define METALNESSMAP_UV "+e.metalnessMapUv:"",e.roughnessMapUv?"#define ROUGHNESSMAP_UV "+e.roughnessMapUv:"",e.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+e.anisotropyMapUv:"",e.clearcoatMapUv?"#define CLEARCOATMAP_UV "+e.clearcoatMapUv:"",e.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+e.clearcoatNormalMapUv:"",e.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+e.clearcoatRoughnessMapUv:"",e.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+e.iridescenceMapUv:"",e.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+e.iridescenceThicknessMapUv:"",e.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+e.sheenColorMapUv:"",e.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+e.sheenRoughnessMapUv:"",e.specularMapUv?"#define SPECULARMAP_UV "+e.specularMapUv:"",e.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+e.specularColorMapUv:"",e.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+e.specularIntensityMapUv:"",e.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+e.transmissionMapUv:"",e.thicknessMapUv?"#define THICKNESSMAP_UV "+e.thicknessMapUv:"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.flatShading?"#define FLAT_SHADED":"",e.skinning?"#define USE_SKINNING":"",e.morphTargets?"#define USE_MORPHTARGETS":"",e.morphNormals&&e.flatShading===!1?"#define USE_MORPHNORMALS":"",e.morphColors?"#define USE_MORPHCOLORS":"",e.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+e.morphTextureStride:"",e.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+e.morphTargetsCount:"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+c:"",e.sizeAttenuation?"#define USE_SIZEATTENUATION":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",e.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(Yo).join(`
`),p=[hl(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,g,e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",e.map?"#define USE_MAP":"",e.matcap?"#define USE_MATCAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+d:"",e.envMap?"#define "+l:"",e.envMap?"#define "+u:"",f?"#define CUBEUV_TEXEL_WIDTH "+f.texelWidth:"",f?"#define CUBEUV_TEXEL_HEIGHT "+f.texelHeight:"",f?"#define CUBEUV_MAX_MIP "+f.maxMip+".0":"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoat?"#define USE_CLEARCOAT":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.dispersion?"#define USE_DISPERSION":"",e.iridescence?"#define USE_IRIDESCENCE":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaTest?"#define USE_ALPHATEST":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.sheen?"#define USE_SHEEN":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors||e.instancingColor||e.batchingColor?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.gradientMap?"#define USE_GRADIENTMAP":"",e.flatShading?"#define FLAT_SHADED":"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+c:"",e.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",e.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",e.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",e.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",e.toneMapping!==An?"#define TONE_MAPPING":"",e.toneMapping!==An?he.tonemapping_pars_fragment:"",e.toneMapping!==An?Tm("toneMapping",e.toneMapping):"",e.dithering?"#define DITHERING":"",e.opaque?"#define OPAQUE":"",he.colorspace_pars_fragment,Em("linearToOutputTexel",e.outputColorSpace),Am(),e.useDepthPacking?"#define DEPTH_PACKING "+e.depthPacking:"",`
`].filter(Yo).join(`
`)),r=za(r),r=ul(r,e),r=dl(r,e),a=za(a),a=ul(a,e),a=dl(a,e),r=fl(r),a=fl(a),e.isRawShaderMaterial!==!0&&(S=`#version 300 es
`,m=[h,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+m,p=["#define varying in",e.glslVersion===pc?"":"layout(location = 0) out highp vec4 pc_fragColor;",e.glslVersion===pc?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+p);const M=S+m+r,x=S+p+a,T=al(o,o.VERTEX_SHADER,M),y=al(o,o.FRAGMENT_SHADER,x);o.attachShader(v,T),o.attachShader(v,y),e.index0AttributeName!==void 0?o.bindAttribLocation(v,0,e.index0AttributeName):e.morphTargets===!0&&o.bindAttribLocation(v,0,"position"),o.linkProgram(v);function E(w){if(i.debug.checkShaderErrors){const D=o.getProgramInfoLog(v).trim(),L=o.getShaderInfoLog(T).trim(),O=o.getShaderInfoLog(y).trim();let X=!0,B=!0;if(o.getProgramParameter(v,o.LINK_STATUS)===!1)if(X=!1,typeof i.debug.onShaderError=="function")i.debug.onShaderError(o,v,T,y);else{const H=ll(o,T,"vertex"),N=ll(o,y,"fragment");console.error("THREE.WebGLProgram: Shader Error "+o.getError()+" - VALIDATE_STATUS "+o.getProgramParameter(v,o.VALIDATE_STATUS)+`

Material Name: `+w.name+`
Material Type: `+w.type+`

Program Info Log: `+D+`
`+H+`
`+N)}else D!==""?console.warn("THREE.WebGLProgram: Program Info Log:",D):(L===""||O==="")&&(B=!1);B&&(w.diagnostics={runnable:X,programLog:D,vertexShader:{log:L,prefix:m},fragmentShader:{log:O,prefix:p}})}o.deleteShader(T),o.deleteShader(y),R=new Ws(o,v),b=Pm(o,v)}let R;this.getUniforms=function(){return R===void 0&&E(this),R};let b;this.getAttributes=function(){return b===void 0&&E(this),b};let _=e.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return _===!1&&(_=o.getProgramParameter(v,Sm)),_},this.destroy=function(){n.releaseStatesOfProgram(this),o.deleteProgram(v),this.program=void 0},this.type=e.shaderType,this.name=e.shaderName,this.id=ym++,this.cacheKey=t,this.usedTimes=1,this.program=v,this.vertexShader=T,this.fragmentShader=y,this}let Gm=0;class Wm{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(t){const e=t.vertexShader,n=t.fragmentShader,o=this._getShaderStage(e),s=this._getShaderStage(n),r=this._getShaderCacheForMaterial(t);return r.has(o)===!1&&(r.add(o),o.usedTimes++),r.has(s)===!1&&(r.add(s),s.usedTimes++),this}remove(t){const e=this.materialCache.get(t);for(const n of e)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(t),this}getVertexShaderID(t){return this._getShaderStage(t.vertexShader).id}getFragmentShaderID(t){return this._getShaderStage(t.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(t){const e=this.materialCache;let n=e.get(t);return n===void 0&&(n=new Set,e.set(t,n)),n}_getShaderStage(t){const e=this.shaderCache;let n=e.get(t);return n===void 0&&(n=new Vm(t),e.set(t,n)),n}}class Vm{constructor(t){this.id=Gm++,this.code=t,this.usedTimes=0}}function Xm(i,t,e,n,o,s,r){const a=new Ql,c=new Wm,d=new Set,l=[],u=o.logarithmicDepthBuffer,f=o.vertexTextures;let h=o.precision;const g={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function v(b){return d.add(b),b===0?"uv":`uv${b}`}function m(b,_,w,D,L){const O=D.fog,X=L.geometry,B=b.isMeshStandardMaterial?D.environment:null,H=(b.isMeshStandardMaterial?e:t).get(b.envMap||B),N=H&&H.mapping===or?H.image.height:null,V=g[b.type];b.precision!==null&&(h=o.getMaxPrecision(b.precision),h!==b.precision&&console.warn("THREE.WebGLProgram.getParameters:",b.precision,"not supported, using",h,"instead."));const Y=X.morphAttributes.position||X.morphAttributes.normal||X.morphAttributes.color,Q=Y!==void 0?Y.length:0;let j=0;X.morphAttributes.position!==void 0&&(j=1),X.morphAttributes.normal!==void 0&&(j=2),X.morphAttributes.color!==void 0&&(j=3);let nt,A,F,k;if(V){const Xt=$n[V];nt=Xt.vertexShader,A=Xt.fragmentShader}else nt=b.vertexShader,A=b.fragmentShader,c.update(b),F=c.getVertexShaderID(b),k=c.getFragmentShaderID(b);const W=i.getRenderTarget(),q=i.state.buffers.depth.getReversed(),$=L.isInstancedMesh===!0,K=L.isBatchedMesh===!0,yt=!!b.map,wt=!!b.matcap,vt=!!H,G=!!b.aoMap,St=!!b.lightMap,lt=!!b.bumpMap,Et=!!b.normalMap,bt=!!b.displacementMap,Nt=!!b.emissiveMap,Mt=!!b.metalnessMap,I=!!b.roughnessMap,P=b.anisotropy>0,J=b.clearcoat>0,at=b.dispersion>0,dt=b.iridescence>0,st=b.sheen>0,Dt=b.transmission>0,Tt=P&&!!b.anisotropyMap,Ct=J&&!!b.clearcoatMap,kt=J&&!!b.clearcoatNormalMap,xt=J&&!!b.clearcoatRoughnessMap,Bt=dt&&!!b.iridescenceMap,ct=dt&&!!b.iridescenceThicknessMap,gt=st&&!!b.sheenColorMap,pt=st&&!!b.sheenRoughnessMap,Pt=!!b.specularMap,At=!!b.specularColorMap,_t=!!b.specularIntensityMap,z=Dt&&!!b.transmissionMap,tt=Dt&&!!b.thicknessMap,Z=!!b.gradientMap,rt=!!b.alphaMap,ft=b.alphaTest>0,mt=!!b.alphaHash,It=!!b.extensions;let Gt=An;b.toneMapped&&(W===null||W.isXRRenderTarget===!0)&&(Gt=i.toneMapping);const ne={shaderID:V,shaderType:b.type,shaderName:b.name,vertexShader:nt,fragmentShader:A,defines:b.defines,customVertexShaderID:F,customFragmentShaderID:k,isRawShaderMaterial:b.isRawShaderMaterial===!0,glslVersion:b.glslVersion,precision:h,batching:K,batchingColor:K&&L._colorsTexture!==null,instancing:$,instancingColor:$&&L.instanceColor!==null,instancingMorph:$&&L.morphTexture!==null,supportsVertexTextures:f,outputColorSpace:W===null?i.outputColorSpace:W.isXRRenderTarget===!0?W.texture.colorSpace:Un,alphaToCoverage:!!b.alphaToCoverage,map:yt,matcap:wt,envMap:vt,envMapMode:vt&&H.mapping,envMapCubeUVHeight:N,aoMap:G,lightMap:St,bumpMap:lt,normalMap:Et,displacementMap:f&&bt,emissiveMap:Nt,normalMapObjectSpace:Et&&b.normalMapType===od,normalMapTangentSpace:Et&&b.normalMapType===$l,metalnessMap:Mt,roughnessMap:I,anisotropy:P,anisotropyMap:Tt,clearcoat:J,clearcoatMap:Ct,clearcoatNormalMap:kt,clearcoatRoughnessMap:xt,dispersion:at,iridescence:dt,iridescenceMap:Bt,iridescenceThicknessMap:ct,sheen:st,sheenColorMap:gt,sheenRoughnessMap:pt,specularMap:Pt,specularColorMap:At,specularIntensityMap:_t,transmission:Dt,transmissionMap:z,thicknessMap:tt,gradientMap:Z,opaque:b.transparent===!1&&b.blending===go&&b.alphaToCoverage===!1,alphaMap:rt,alphaTest:ft,alphaHash:mt,combine:b.combine,mapUv:yt&&v(b.map.channel),aoMapUv:G&&v(b.aoMap.channel),lightMapUv:St&&v(b.lightMap.channel),bumpMapUv:lt&&v(b.bumpMap.channel),normalMapUv:Et&&v(b.normalMap.channel),displacementMapUv:bt&&v(b.displacementMap.channel),emissiveMapUv:Nt&&v(b.emissiveMap.channel),metalnessMapUv:Mt&&v(b.metalnessMap.channel),roughnessMapUv:I&&v(b.roughnessMap.channel),anisotropyMapUv:Tt&&v(b.anisotropyMap.channel),clearcoatMapUv:Ct&&v(b.clearcoatMap.channel),clearcoatNormalMapUv:kt&&v(b.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:xt&&v(b.clearcoatRoughnessMap.channel),iridescenceMapUv:Bt&&v(b.iridescenceMap.channel),iridescenceThicknessMapUv:ct&&v(b.iridescenceThicknessMap.channel),sheenColorMapUv:gt&&v(b.sheenColorMap.channel),sheenRoughnessMapUv:pt&&v(b.sheenRoughnessMap.channel),specularMapUv:Pt&&v(b.specularMap.channel),specularColorMapUv:At&&v(b.specularColorMap.channel),specularIntensityMapUv:_t&&v(b.specularIntensityMap.channel),transmissionMapUv:z&&v(b.transmissionMap.channel),thicknessMapUv:tt&&v(b.thicknessMap.channel),alphaMapUv:rt&&v(b.alphaMap.channel),vertexTangents:!!X.attributes.tangent&&(Et||P),vertexColors:b.vertexColors,vertexAlphas:b.vertexColors===!0&&!!X.attributes.color&&X.attributes.color.itemSize===4,pointsUvs:L.isPoints===!0&&!!X.attributes.uv&&(yt||rt),fog:!!O,useFog:b.fog===!0,fogExp2:!!O&&O.isFogExp2,flatShading:b.flatShading===!0,sizeAttenuation:b.sizeAttenuation===!0,logarithmicDepthBuffer:u,reverseDepthBuffer:q,skinning:L.isSkinnedMesh===!0,morphTargets:X.morphAttributes.position!==void 0,morphNormals:X.morphAttributes.normal!==void 0,morphColors:X.morphAttributes.color!==void 0,morphTargetsCount:Q,morphTextureStride:j,numDirLights:_.directional.length,numPointLights:_.point.length,numSpotLights:_.spot.length,numSpotLightMaps:_.spotLightMap.length,numRectAreaLights:_.rectArea.length,numHemiLights:_.hemi.length,numDirLightShadows:_.directionalShadowMap.length,numPointLightShadows:_.pointShadowMap.length,numSpotLightShadows:_.spotShadowMap.length,numSpotLightShadowsWithMaps:_.numSpotLightShadowsWithMaps,numLightProbes:_.numLightProbes,numClippingPlanes:r.numPlanes,numClipIntersection:r.numIntersection,dithering:b.dithering,shadowMapEnabled:i.shadowMap.enabled&&w.length>0,shadowMapType:i.shadowMap.type,toneMapping:Gt,decodeVideoTexture:yt&&b.map.isVideoTexture===!0&&_e.getTransfer(b.map.colorSpace)===Te,decodeVideoTextureEmissive:Nt&&b.emissiveMap.isVideoTexture===!0&&_e.getTransfer(b.emissiveMap.colorSpace)===Te,premultipliedAlpha:b.premultipliedAlpha,doubleSided:b.side===sn,flipSided:b.side===cn,useDepthPacking:b.depthPacking>=0,depthPacking:b.depthPacking||0,index0AttributeName:b.index0AttributeName,extensionClipCullDistance:It&&b.extensions.clipCullDistance===!0&&n.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(It&&b.extensions.multiDraw===!0||K)&&n.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:n.has("KHR_parallel_shader_compile"),customProgramCacheKey:b.customProgramCacheKey()};return ne.vertexUv1s=d.has(1),ne.vertexUv2s=d.has(2),ne.vertexUv3s=d.has(3),d.clear(),ne}function p(b){const _=[];if(b.shaderID?_.push(b.shaderID):(_.push(b.customVertexShaderID),_.push(b.customFragmentShaderID)),b.defines!==void 0)for(const w in b.defines)_.push(w),_.push(b.defines[w]);return b.isRawShaderMaterial===!1&&(S(_,b),M(_,b),_.push(i.outputColorSpace)),_.push(b.customProgramCacheKey),_.join()}function S(b,_){b.push(_.precision),b.push(_.outputColorSpace),b.push(_.envMapMode),b.push(_.envMapCubeUVHeight),b.push(_.mapUv),b.push(_.alphaMapUv),b.push(_.lightMapUv),b.push(_.aoMapUv),b.push(_.bumpMapUv),b.push(_.normalMapUv),b.push(_.displacementMapUv),b.push(_.emissiveMapUv),b.push(_.metalnessMapUv),b.push(_.roughnessMapUv),b.push(_.anisotropyMapUv),b.push(_.clearcoatMapUv),b.push(_.clearcoatNormalMapUv),b.push(_.clearcoatRoughnessMapUv),b.push(_.iridescenceMapUv),b.push(_.iridescenceThicknessMapUv),b.push(_.sheenColorMapUv),b.push(_.sheenRoughnessMapUv),b.push(_.specularMapUv),b.push(_.specularColorMapUv),b.push(_.specularIntensityMapUv),b.push(_.transmissionMapUv),b.push(_.thicknessMapUv),b.push(_.combine),b.push(_.fogExp2),b.push(_.sizeAttenuation),b.push(_.morphTargetsCount),b.push(_.morphAttributeCount),b.push(_.numDirLights),b.push(_.numPointLights),b.push(_.numSpotLights),b.push(_.numSpotLightMaps),b.push(_.numHemiLights),b.push(_.numRectAreaLights),b.push(_.numDirLightShadows),b.push(_.numPointLightShadows),b.push(_.numSpotLightShadows),b.push(_.numSpotLightShadowsWithMaps),b.push(_.numLightProbes),b.push(_.shadowMapType),b.push(_.toneMapping),b.push(_.numClippingPlanes),b.push(_.numClipIntersection),b.push(_.depthPacking)}function M(b,_){a.disableAll(),_.supportsVertexTextures&&a.enable(0),_.instancing&&a.enable(1),_.instancingColor&&a.enable(2),_.instancingMorph&&a.enable(3),_.matcap&&a.enable(4),_.envMap&&a.enable(5),_.normalMapObjectSpace&&a.enable(6),_.normalMapTangentSpace&&a.enable(7),_.clearcoat&&a.enable(8),_.iridescence&&a.enable(9),_.alphaTest&&a.enable(10),_.vertexColors&&a.enable(11),_.vertexAlphas&&a.enable(12),_.vertexUv1s&&a.enable(13),_.vertexUv2s&&a.enable(14),_.vertexUv3s&&a.enable(15),_.vertexTangents&&a.enable(16),_.anisotropy&&a.enable(17),_.alphaHash&&a.enable(18),_.batching&&a.enable(19),_.dispersion&&a.enable(20),_.batchingColor&&a.enable(21),b.push(a.mask),a.disableAll(),_.fog&&a.enable(0),_.useFog&&a.enable(1),_.flatShading&&a.enable(2),_.logarithmicDepthBuffer&&a.enable(3),_.reverseDepthBuffer&&a.enable(4),_.skinning&&a.enable(5),_.morphTargets&&a.enable(6),_.morphNormals&&a.enable(7),_.morphColors&&a.enable(8),_.premultipliedAlpha&&a.enable(9),_.shadowMapEnabled&&a.enable(10),_.doubleSided&&a.enable(11),_.flipSided&&a.enable(12),_.useDepthPacking&&a.enable(13),_.dithering&&a.enable(14),_.transmission&&a.enable(15),_.sheen&&a.enable(16),_.opaque&&a.enable(17),_.pointsUvs&&a.enable(18),_.decodeVideoTexture&&a.enable(19),_.decodeVideoTextureEmissive&&a.enable(20),_.alphaToCoverage&&a.enable(21),b.push(a.mask)}function x(b){const _=g[b.type];let w;if(_){const D=$n[_];w=Qd.clone(D.uniforms)}else w=b.uniforms;return w}function T(b,_){let w;for(let D=0,L=l.length;D<L;D++){const O=l[D];if(O.cacheKey===_){w=O,++w.usedTimes;break}}return w===void 0&&(w=new Hm(i,_,b,s),l.push(w)),w}function y(b){if(--b.usedTimes===0){const _=l.indexOf(b);l[_]=l[l.length-1],l.pop(),b.destroy()}}function E(b){c.remove(b)}function R(){c.dispose()}return{getParameters:m,getProgramCacheKey:p,getUniforms:x,acquireProgram:T,releaseProgram:y,releaseShaderCache:E,programs:l,dispose:R}}function qm(){let i=new WeakMap;function t(r){return i.has(r)}function e(r){let a=i.get(r);return a===void 0&&(a={},i.set(r,a)),a}function n(r){i.delete(r)}function o(r,a,c){i.get(r)[a]=c}function s(){i=new WeakMap}return{has:t,get:e,remove:n,update:o,dispose:s}}function Ym(i,t){return i.groupOrder!==t.groupOrder?i.groupOrder-t.groupOrder:i.renderOrder!==t.renderOrder?i.renderOrder-t.renderOrder:i.material.id!==t.material.id?i.material.id-t.material.id:i.z!==t.z?i.z-t.z:i.id-t.id}function pl(i,t){return i.groupOrder!==t.groupOrder?i.groupOrder-t.groupOrder:i.renderOrder!==t.renderOrder?i.renderOrder-t.renderOrder:i.z!==t.z?t.z-i.z:i.id-t.id}function ml(){const i=[];let t=0;const e=[],n=[],o=[];function s(){t=0,e.length=0,n.length=0,o.length=0}function r(u,f,h,g,v,m){let p=i[t];return p===void 0?(p={id:u.id,object:u,geometry:f,material:h,groupOrder:g,renderOrder:u.renderOrder,z:v,group:m},i[t]=p):(p.id=u.id,p.object=u,p.geometry=f,p.material=h,p.groupOrder=g,p.renderOrder=u.renderOrder,p.z=v,p.group=m),t++,p}function a(u,f,h,g,v,m){const p=r(u,f,h,g,v,m);h.transmission>0?n.push(p):h.transparent===!0?o.push(p):e.push(p)}function c(u,f,h,g,v,m){const p=r(u,f,h,g,v,m);h.transmission>0?n.unshift(p):h.transparent===!0?o.unshift(p):e.unshift(p)}function d(u,f){e.length>1&&e.sort(u||Ym),n.length>1&&n.sort(f||pl),o.length>1&&o.sort(f||pl)}function l(){for(let u=t,f=i.length;u<f;u++){const h=i[u];if(h.id===null)break;h.id=null,h.object=null,h.geometry=null,h.material=null,h.group=null}}return{opaque:e,transmissive:n,transparent:o,init:s,push:a,unshift:c,finish:l,sort:d}}function $m(){let i=new WeakMap;function t(n,o){const s=i.get(n);let r;return s===void 0?(r=new ml,i.set(n,[r])):o>=s.length?(r=new ml,s.push(r)):r=s[o],r}function e(){i=new WeakMap}return{get:t,dispose:e}}function Zm(){const i={};return{get:function(t){if(i[t.id]!==void 0)return i[t.id];let e;switch(t.type){case"DirectionalLight":e={direction:new C,color:new Kt};break;case"SpotLight":e={position:new C,direction:new C,color:new Kt,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":e={position:new C,color:new Kt,distance:0,decay:0};break;case"HemisphereLight":e={direction:new C,skyColor:new Kt,groundColor:new Kt};break;case"RectAreaLight":e={color:new Kt,position:new C,halfWidth:new C,halfHeight:new C};break}return i[t.id]=e,e}}}function Km(){const i={};return{get:function(t){if(i[t.id]!==void 0)return i[t.id];let e;switch(t.type){case"DirectionalLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Lt};break;case"SpotLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Lt};break;case"PointLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Lt,shadowCameraNear:1,shadowCameraFar:1e3};break}return i[t.id]=e,e}}}let Jm=0;function jm(i,t){return(t.castShadow?2:0)-(i.castShadow?2:0)+(t.map?1:0)-(i.map?1:0)}function Qm(i){const t=new Zm,e=Km(),n={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let d=0;d<9;d++)n.probe.push(new C);const o=new C,s=new Vt,r=new Vt;function a(d){let l=0,u=0,f=0;for(let b=0;b<9;b++)n.probe[b].set(0,0,0);let h=0,g=0,v=0,m=0,p=0,S=0,M=0,x=0,T=0,y=0,E=0;d.sort(jm);for(let b=0,_=d.length;b<_;b++){const w=d[b],D=w.color,L=w.intensity,O=w.distance,X=w.shadow&&w.shadow.map?w.shadow.map.texture:null;if(w.isAmbientLight)l+=D.r*L,u+=D.g*L,f+=D.b*L;else if(w.isLightProbe){for(let B=0;B<9;B++)n.probe[B].addScaledVector(w.sh.coefficients[B],L);E++}else if(w.isDirectionalLight){const B=t.get(w);if(B.color.copy(w.color).multiplyScalar(w.intensity),w.castShadow){const H=w.shadow,N=e.get(w);N.shadowIntensity=H.intensity,N.shadowBias=H.bias,N.shadowNormalBias=H.normalBias,N.shadowRadius=H.radius,N.shadowMapSize=H.mapSize,n.directionalShadow[h]=N,n.directionalShadowMap[h]=X,n.directionalShadowMatrix[h]=w.shadow.matrix,S++}n.directional[h]=B,h++}else if(w.isSpotLight){const B=t.get(w);B.position.setFromMatrixPosition(w.matrixWorld),B.color.copy(D).multiplyScalar(L),B.distance=O,B.coneCos=Math.cos(w.angle),B.penumbraCos=Math.cos(w.angle*(1-w.penumbra)),B.decay=w.decay,n.spot[v]=B;const H=w.shadow;if(w.map&&(n.spotLightMap[T]=w.map,T++,H.updateMatrices(w),w.castShadow&&y++),n.spotLightMatrix[v]=H.matrix,w.castShadow){const N=e.get(w);N.shadowIntensity=H.intensity,N.shadowBias=H.bias,N.shadowNormalBias=H.normalBias,N.shadowRadius=H.radius,N.shadowMapSize=H.mapSize,n.spotShadow[v]=N,n.spotShadowMap[v]=X,x++}v++}else if(w.isRectAreaLight){const B=t.get(w);B.color.copy(D).multiplyScalar(L),B.halfWidth.set(w.width*.5,0,0),B.halfHeight.set(0,w.height*.5,0),n.rectArea[m]=B,m++}else if(w.isPointLight){const B=t.get(w);if(B.color.copy(w.color).multiplyScalar(w.intensity),B.distance=w.distance,B.decay=w.decay,w.castShadow){const H=w.shadow,N=e.get(w);N.shadowIntensity=H.intensity,N.shadowBias=H.bias,N.shadowNormalBias=H.normalBias,N.shadowRadius=H.radius,N.shadowMapSize=H.mapSize,N.shadowCameraNear=H.camera.near,N.shadowCameraFar=H.camera.far,n.pointShadow[g]=N,n.pointShadowMap[g]=X,n.pointShadowMatrix[g]=w.shadow.matrix,M++}n.point[g]=B,g++}else if(w.isHemisphereLight){const B=t.get(w);B.skyColor.copy(w.color).multiplyScalar(L),B.groundColor.copy(w.groundColor).multiplyScalar(L),n.hemi[p]=B,p++}}m>0&&(i.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=zt.LTC_FLOAT_1,n.rectAreaLTC2=zt.LTC_FLOAT_2):(n.rectAreaLTC1=zt.LTC_HALF_1,n.rectAreaLTC2=zt.LTC_HALF_2)),n.ambient[0]=l,n.ambient[1]=u,n.ambient[2]=f;const R=n.hash;(R.directionalLength!==h||R.pointLength!==g||R.spotLength!==v||R.rectAreaLength!==m||R.hemiLength!==p||R.numDirectionalShadows!==S||R.numPointShadows!==M||R.numSpotShadows!==x||R.numSpotMaps!==T||R.numLightProbes!==E)&&(n.directional.length=h,n.spot.length=v,n.rectArea.length=m,n.point.length=g,n.hemi.length=p,n.directionalShadow.length=S,n.directionalShadowMap.length=S,n.pointShadow.length=M,n.pointShadowMap.length=M,n.spotShadow.length=x,n.spotShadowMap.length=x,n.directionalShadowMatrix.length=S,n.pointShadowMatrix.length=M,n.spotLightMatrix.length=x+T-y,n.spotLightMap.length=T,n.numSpotLightShadowsWithMaps=y,n.numLightProbes=E,R.directionalLength=h,R.pointLength=g,R.spotLength=v,R.rectAreaLength=m,R.hemiLength=p,R.numDirectionalShadows=S,R.numPointShadows=M,R.numSpotShadows=x,R.numSpotMaps=T,R.numLightProbes=E,n.version=Jm++)}function c(d,l){let u=0,f=0,h=0,g=0,v=0;const m=l.matrixWorldInverse;for(let p=0,S=d.length;p<S;p++){const M=d[p];if(M.isDirectionalLight){const x=n.directional[u];x.direction.setFromMatrixPosition(M.matrixWorld),o.setFromMatrixPosition(M.target.matrixWorld),x.direction.sub(o),x.direction.transformDirection(m),u++}else if(M.isSpotLight){const x=n.spot[h];x.position.setFromMatrixPosition(M.matrixWorld),x.position.applyMatrix4(m),x.direction.setFromMatrixPosition(M.matrixWorld),o.setFromMatrixPosition(M.target.matrixWorld),x.direction.sub(o),x.direction.transformDirection(m),h++}else if(M.isRectAreaLight){const x=n.rectArea[g];x.position.setFromMatrixPosition(M.matrixWorld),x.position.applyMatrix4(m),r.identity(),s.copy(M.matrixWorld),s.premultiply(m),r.extractRotation(s),x.halfWidth.set(M.width*.5,0,0),x.halfHeight.set(0,M.height*.5,0),x.halfWidth.applyMatrix4(r),x.halfHeight.applyMatrix4(r),g++}else if(M.isPointLight){const x=n.point[f];x.position.setFromMatrixPosition(M.matrixWorld),x.position.applyMatrix4(m),f++}else if(M.isHemisphereLight){const x=n.hemi[v];x.direction.setFromMatrixPosition(M.matrixWorld),x.direction.transformDirection(m),v++}}}return{setup:a,setupView:c,state:n}}function gl(i){const t=new Qm(i),e=[],n=[];function o(l){d.camera=l,e.length=0,n.length=0}function s(l){e.push(l)}function r(l){n.push(l)}function a(){t.setup(e)}function c(l){t.setupView(e,l)}const d={lightsArray:e,shadowsArray:n,camera:null,lights:t,transmissionRenderTarget:{}};return{init:o,state:d,setupLights:a,setupLightsView:c,pushLight:s,pushShadow:r}}function tg(i){let t=new WeakMap;function e(o,s=0){const r=t.get(o);let a;return r===void 0?(a=new gl(i),t.set(o,[a])):s>=r.length?(a=new gl(i),r.push(a)):a=r[s],a}function n(){t=new WeakMap}return{get:e,dispose:n}}const eg=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,ng=`uniform sampler2D shadow_pass;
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
}`;function ig(i,t,e){let n=new nc;const o=new Lt,s=new Lt,r=new be,a=new oc({depthPacking:ja}),c=new bf,d={},l=e.maxTextureSize,u={[hi]:cn,[cn]:hi,[sn]:sn},f=new rn({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new Lt},radius:{value:4}},vertexShader:eg,fragmentShader:ng}),h=f.clone();h.defines.HORIZONTAL_PASS=1;const g=new Se;g.setAttribute("position",new Pe(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));const v=new et(g,f),m=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=Ul;let p=this.type;this.render=function(y,E,R){if(m.enabled===!1||m.autoUpdate===!1&&m.needsUpdate===!1||y.length===0)return;const b=i.getRenderTarget(),_=i.getActiveCubeFace(),w=i.getActiveMipmapLevel(),D=i.state;D.setBlending(bi),D.buffers.color.setClear(1,1,1,1),D.buffers.depth.setTest(!0),D.setScissorTest(!1);const L=p!==ai&&this.type===ai,O=p===ai&&this.type!==ai;for(let X=0,B=y.length;X<B;X++){const H=y[X],N=H.shadow;if(N===void 0){console.warn("THREE.WebGLShadowMap:",H,"has no shadow.");continue}if(N.autoUpdate===!1&&N.needsUpdate===!1)continue;o.copy(N.mapSize);const V=N.getFrameExtents();if(o.multiply(V),s.copy(N.mapSize),(o.x>l||o.y>l)&&(o.x>l&&(s.x=Math.floor(l/V.x),o.x=s.x*V.x,N.mapSize.x=s.x),o.y>l&&(s.y=Math.floor(l/V.y),o.y=s.y*V.y,N.mapSize.y=s.y)),N.map===null||L===!0||O===!0){const Q=this.type!==ai?{minFilter:mn,magFilter:mn}:{};N.map!==null&&N.map.dispose(),N.map=new jn(o.x,o.y,Q),N.map.texture.name=H.name+".shadowMap",N.camera.updateProjectionMatrix()}i.setRenderTarget(N.map),i.clear();const Y=N.getViewportCount();for(let Q=0;Q<Y;Q++){const j=N.getViewport(Q);r.set(s.x*j.x,s.y*j.y,s.x*j.z,s.y*j.w),D.viewport(r),N.updateMatrices(H,Q),n=N.getFrustum(),x(E,R,N.camera,H,this.type)}N.isPointLightShadow!==!0&&this.type===ai&&S(N,R),N.needsUpdate=!1}p=this.type,m.needsUpdate=!1,i.setRenderTarget(b,_,w)};function S(y,E){const R=t.update(v);f.defines.VSM_SAMPLES!==y.blurSamples&&(f.defines.VSM_SAMPLES=y.blurSamples,h.defines.VSM_SAMPLES=y.blurSamples,f.needsUpdate=!0,h.needsUpdate=!0),y.mapPass===null&&(y.mapPass=new jn(o.x,o.y)),f.uniforms.shadow_pass.value=y.map.texture,f.uniforms.resolution.value=y.mapSize,f.uniforms.radius.value=y.radius,i.setRenderTarget(y.mapPass),i.clear(),i.renderBufferDirect(E,null,R,f,v,null),h.uniforms.shadow_pass.value=y.mapPass.texture,h.uniforms.resolution.value=y.mapSize,h.uniforms.radius.value=y.radius,i.setRenderTarget(y.map),i.clear(),i.renderBufferDirect(E,null,R,h,v,null)}function M(y,E,R,b){let _=null;const w=R.isPointLight===!0?y.customDistanceMaterial:y.customDepthMaterial;if(w!==void 0)_=w;else if(_=R.isPointLight===!0?c:a,i.localClippingEnabled&&E.clipShadows===!0&&Array.isArray(E.clippingPlanes)&&E.clippingPlanes.length!==0||E.displacementMap&&E.displacementScale!==0||E.alphaMap&&E.alphaTest>0||E.map&&E.alphaTest>0){const D=_.uuid,L=E.uuid;let O=d[D];O===void 0&&(O={},d[D]=O);let X=O[L];X===void 0&&(X=_.clone(),O[L]=X,E.addEventListener("dispose",T)),_=X}if(_.visible=E.visible,_.wireframe=E.wireframe,b===ai?_.side=E.shadowSide!==null?E.shadowSide:E.side:_.side=E.shadowSide!==null?E.shadowSide:u[E.side],_.alphaMap=E.alphaMap,_.alphaTest=E.alphaTest,_.map=E.map,_.clipShadows=E.clipShadows,_.clippingPlanes=E.clippingPlanes,_.clipIntersection=E.clipIntersection,_.displacementMap=E.displacementMap,_.displacementScale=E.displacementScale,_.displacementBias=E.displacementBias,_.wireframeLinewidth=E.wireframeLinewidth,_.linewidth=E.linewidth,R.isPointLight===!0&&_.isMeshDistanceMaterial===!0){const D=i.properties.get(_);D.light=R}return _}function x(y,E,R,b,_){if(y.visible===!1)return;if(y.layers.test(E.layers)&&(y.isMesh||y.isLine||y.isPoints)&&(y.castShadow||y.receiveShadow&&_===ai)&&(!y.frustumCulled||n.intersectsObject(y))){y.modelViewMatrix.multiplyMatrices(R.matrixWorldInverse,y.matrixWorld);const L=t.update(y),O=y.material;if(Array.isArray(O)){const X=L.groups;for(let B=0,H=X.length;B<H;B++){const N=X[B],V=O[N.materialIndex];if(V&&V.visible){const Y=M(y,V,b,_);y.onBeforeShadow(i,y,E,R,L,Y,N),i.renderBufferDirect(R,null,L,Y,y,N),y.onAfterShadow(i,y,E,R,L,Y,N)}}}else if(O.visible){const X=M(y,O,b,_);y.onBeforeShadow(i,y,E,R,L,X,null),i.renderBufferDirect(R,null,L,X,y,null),y.onAfterShadow(i,y,E,R,L,X,null)}}const D=y.children;for(let L=0,O=D.length;L<O;L++)x(D[L],E,R,b,_)}function T(y){y.target.removeEventListener("dispose",T);for(const R in d){const b=d[R],_=y.target.uuid;_ in b&&(b[_].dispose(),delete b[_])}}}const og={[Qr]:ta,[ea]:oa,[na]:sa,[Mo]:ia,[ta]:Qr,[oa]:ea,[sa]:na,[ia]:Mo};function sg(i,t){function e(){let z=!1;const tt=new be;let Z=null;const rt=new be(0,0,0,0);return{setMask:function(ft){Z!==ft&&!z&&(i.colorMask(ft,ft,ft,ft),Z=ft)},setLocked:function(ft){z=ft},setClear:function(ft,mt,It,Gt,ne){ne===!0&&(ft*=Gt,mt*=Gt,It*=Gt),tt.set(ft,mt,It,Gt),rt.equals(tt)===!1&&(i.clearColor(ft,mt,It,Gt),rt.copy(tt))},reset:function(){z=!1,Z=null,rt.set(-1,0,0,0)}}}function n(){let z=!1,tt=!1,Z=null,rt=null,ft=null;return{setReversed:function(mt){if(tt!==mt){const It=t.get("EXT_clip_control");tt?It.clipControlEXT(It.LOWER_LEFT_EXT,It.ZERO_TO_ONE_EXT):It.clipControlEXT(It.LOWER_LEFT_EXT,It.NEGATIVE_ONE_TO_ONE_EXT);const Gt=ft;ft=null,this.setClear(Gt)}tt=mt},getReversed:function(){return tt},setTest:function(mt){mt?W(i.DEPTH_TEST):q(i.DEPTH_TEST)},setMask:function(mt){Z!==mt&&!z&&(i.depthMask(mt),Z=mt)},setFunc:function(mt){if(tt&&(mt=og[mt]),rt!==mt){switch(mt){case Qr:i.depthFunc(i.NEVER);break;case ta:i.depthFunc(i.ALWAYS);break;case ea:i.depthFunc(i.LESS);break;case Mo:i.depthFunc(i.LEQUAL);break;case na:i.depthFunc(i.EQUAL);break;case ia:i.depthFunc(i.GEQUAL);break;case oa:i.depthFunc(i.GREATER);break;case sa:i.depthFunc(i.NOTEQUAL);break;default:i.depthFunc(i.LEQUAL)}rt=mt}},setLocked:function(mt){z=mt},setClear:function(mt){ft!==mt&&(tt&&(mt=1-mt),i.clearDepth(mt),ft=mt)},reset:function(){z=!1,Z=null,rt=null,ft=null,tt=!1}}}function o(){let z=!1,tt=null,Z=null,rt=null,ft=null,mt=null,It=null,Gt=null,ne=null;return{setTest:function(Xt){z||(Xt?W(i.STENCIL_TEST):q(i.STENCIL_TEST))},setMask:function(Xt){tt!==Xt&&!z&&(i.stencilMask(Xt),tt=Xt)},setFunc:function(Xt,ue,me){(Z!==Xt||rt!==ue||ft!==me)&&(i.stencilFunc(Xt,ue,me),Z=Xt,rt=ue,ft=me)},setOp:function(Xt,ue,me){(mt!==Xt||It!==ue||Gt!==me)&&(i.stencilOp(Xt,ue,me),mt=Xt,It=ue,Gt=me)},setLocked:function(Xt){z=Xt},setClear:function(Xt){ne!==Xt&&(i.clearStencil(Xt),ne=Xt)},reset:function(){z=!1,tt=null,Z=null,rt=null,ft=null,mt=null,It=null,Gt=null,ne=null}}}const s=new e,r=new n,a=new o,c=new WeakMap,d=new WeakMap;let l={},u={},f=new WeakMap,h=[],g=null,v=!1,m=null,p=null,S=null,M=null,x=null,T=null,y=null,E=new Kt(0,0,0),R=0,b=!1,_=null,w=null,D=null,L=null,O=null;const X=i.getParameter(i.MAX_COMBINED_TEXTURE_IMAGE_UNITS);let B=!1,H=0;const N=i.getParameter(i.VERSION);N.indexOf("WebGL")!==-1?(H=parseFloat(/^WebGL (\d)/.exec(N)[1]),B=H>=1):N.indexOf("OpenGL ES")!==-1&&(H=parseFloat(/^OpenGL ES (\d)/.exec(N)[1]),B=H>=2);let V=null,Y={};const Q=i.getParameter(i.SCISSOR_BOX),j=i.getParameter(i.VIEWPORT),nt=new be().fromArray(Q),A=new be().fromArray(j);function F(z,tt,Z,rt){const ft=new Uint8Array(4),mt=i.createTexture();i.bindTexture(z,mt),i.texParameteri(z,i.TEXTURE_MIN_FILTER,i.NEAREST),i.texParameteri(z,i.TEXTURE_MAG_FILTER,i.NEAREST);for(let It=0;It<Z;It++)z===i.TEXTURE_3D||z===i.TEXTURE_2D_ARRAY?i.texImage3D(tt,0,i.RGBA,1,1,rt,0,i.RGBA,i.UNSIGNED_BYTE,ft):i.texImage2D(tt+It,0,i.RGBA,1,1,0,i.RGBA,i.UNSIGNED_BYTE,ft);return mt}const k={};k[i.TEXTURE_2D]=F(i.TEXTURE_2D,i.TEXTURE_2D,1),k[i.TEXTURE_CUBE_MAP]=F(i.TEXTURE_CUBE_MAP,i.TEXTURE_CUBE_MAP_POSITIVE_X,6),k[i.TEXTURE_2D_ARRAY]=F(i.TEXTURE_2D_ARRAY,i.TEXTURE_2D_ARRAY,1,1),k[i.TEXTURE_3D]=F(i.TEXTURE_3D,i.TEXTURE_3D,1,1),s.setClear(0,0,0,1),r.setClear(1),a.setClear(0),W(i.DEPTH_TEST),r.setFunc(Mo),lt(!1),Et(uc),W(i.CULL_FACE),G(bi);function W(z){l[z]!==!0&&(i.enable(z),l[z]=!0)}function q(z){l[z]!==!1&&(i.disable(z),l[z]=!1)}function $(z,tt){return u[z]!==tt?(i.bindFramebuffer(z,tt),u[z]=tt,z===i.DRAW_FRAMEBUFFER&&(u[i.FRAMEBUFFER]=tt),z===i.FRAMEBUFFER&&(u[i.DRAW_FRAMEBUFFER]=tt),!0):!1}function K(z,tt){let Z=h,rt=!1;if(z){Z=f.get(tt),Z===void 0&&(Z=[],f.set(tt,Z));const ft=z.textures;if(Z.length!==ft.length||Z[0]!==i.COLOR_ATTACHMENT0){for(let mt=0,It=ft.length;mt<It;mt++)Z[mt]=i.COLOR_ATTACHMENT0+mt;Z.length=ft.length,rt=!0}}else Z[0]!==i.BACK&&(Z[0]=i.BACK,rt=!0);rt&&i.drawBuffers(Z)}function yt(z){return g!==z?(i.useProgram(z),g=z,!0):!1}const wt={[Bi]:i.FUNC_ADD,[Lu]:i.FUNC_SUBTRACT,[Du]:i.FUNC_REVERSE_SUBTRACT};wt[Iu]=i.MIN,wt[Nu]=i.MAX;const vt={[Uu]:i.ZERO,[Fu]:i.ONE,[Bu]:i.SRC_COLOR,[Jr]:i.SRC_ALPHA,[Wu]:i.SRC_ALPHA_SATURATE,[Hu]:i.DST_COLOR,[ku]:i.DST_ALPHA,[Ou]:i.ONE_MINUS_SRC_COLOR,[jr]:i.ONE_MINUS_SRC_ALPHA,[Gu]:i.ONE_MINUS_DST_COLOR,[zu]:i.ONE_MINUS_DST_ALPHA,[Vu]:i.CONSTANT_COLOR,[Xu]:i.ONE_MINUS_CONSTANT_COLOR,[qu]:i.CONSTANT_ALPHA,[Yu]:i.ONE_MINUS_CONSTANT_ALPHA};function G(z,tt,Z,rt,ft,mt,It,Gt,ne,Xt){if(z===bi){v===!0&&(q(i.BLEND),v=!1);return}if(v===!1&&(W(i.BLEND),v=!0),z!==Pu){if(z!==m||Xt!==b){if((p!==Bi||x!==Bi)&&(i.blendEquation(i.FUNC_ADD),p=Bi,x=Bi),Xt)switch(z){case go:i.blendFuncSeparate(i.ONE,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case qs:i.blendFunc(i.ONE,i.ONE);break;case dc:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case fc:i.blendFuncSeparate(i.ZERO,i.SRC_COLOR,i.ZERO,i.SRC_ALPHA);break;default:console.error("THREE.WebGLState: Invalid blending: ",z);break}else switch(z){case go:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case qs:i.blendFunc(i.SRC_ALPHA,i.ONE);break;case dc:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case fc:i.blendFunc(i.ZERO,i.SRC_COLOR);break;default:console.error("THREE.WebGLState: Invalid blending: ",z);break}S=null,M=null,T=null,y=null,E.set(0,0,0),R=0,m=z,b=Xt}return}ft=ft||tt,mt=mt||Z,It=It||rt,(tt!==p||ft!==x)&&(i.blendEquationSeparate(wt[tt],wt[ft]),p=tt,x=ft),(Z!==S||rt!==M||mt!==T||It!==y)&&(i.blendFuncSeparate(vt[Z],vt[rt],vt[mt],vt[It]),S=Z,M=rt,T=mt,y=It),(Gt.equals(E)===!1||ne!==R)&&(i.blendColor(Gt.r,Gt.g,Gt.b,ne),E.copy(Gt),R=ne),m=z,b=!1}function St(z,tt){z.side===sn?q(i.CULL_FACE):W(i.CULL_FACE);let Z=z.side===cn;tt&&(Z=!Z),lt(Z),z.blending===go&&z.transparent===!1?G(bi):G(z.blending,z.blendEquation,z.blendSrc,z.blendDst,z.blendEquationAlpha,z.blendSrcAlpha,z.blendDstAlpha,z.blendColor,z.blendAlpha,z.premultipliedAlpha),r.setFunc(z.depthFunc),r.setTest(z.depthTest),r.setMask(z.depthWrite),s.setMask(z.colorWrite);const rt=z.stencilWrite;a.setTest(rt),rt&&(a.setMask(z.stencilWriteMask),a.setFunc(z.stencilFunc,z.stencilRef,z.stencilFuncMask),a.setOp(z.stencilFail,z.stencilZFail,z.stencilZPass)),Nt(z.polygonOffset,z.polygonOffsetFactor,z.polygonOffsetUnits),z.alphaToCoverage===!0?W(i.SAMPLE_ALPHA_TO_COVERAGE):q(i.SAMPLE_ALPHA_TO_COVERAGE)}function lt(z){_!==z&&(z?i.frontFace(i.CW):i.frontFace(i.CCW),_=z)}function Et(z){z!==Ru?(W(i.CULL_FACE),z!==w&&(z===uc?i.cullFace(i.BACK):z===Cu?i.cullFace(i.FRONT):i.cullFace(i.FRONT_AND_BACK))):q(i.CULL_FACE),w=z}function bt(z){z!==D&&(B&&i.lineWidth(z),D=z)}function Nt(z,tt,Z){z?(W(i.POLYGON_OFFSET_FILL),(L!==tt||O!==Z)&&(i.polygonOffset(tt,Z),L=tt,O=Z)):q(i.POLYGON_OFFSET_FILL)}function Mt(z){z?W(i.SCISSOR_TEST):q(i.SCISSOR_TEST)}function I(z){z===void 0&&(z=i.TEXTURE0+X-1),V!==z&&(i.activeTexture(z),V=z)}function P(z,tt,Z){Z===void 0&&(V===null?Z=i.TEXTURE0+X-1:Z=V);let rt=Y[Z];rt===void 0&&(rt={type:void 0,texture:void 0},Y[Z]=rt),(rt.type!==z||rt.texture!==tt)&&(V!==Z&&(i.activeTexture(Z),V=Z),i.bindTexture(z,tt||k[z]),rt.type=z,rt.texture=tt)}function J(){const z=Y[V];z!==void 0&&z.type!==void 0&&(i.bindTexture(z.type,null),z.type=void 0,z.texture=void 0)}function at(){try{i.compressedTexImage2D(...arguments)}catch(z){console.error("THREE.WebGLState:",z)}}function dt(){try{i.compressedTexImage3D(...arguments)}catch(z){console.error("THREE.WebGLState:",z)}}function st(){try{i.texSubImage2D(...arguments)}catch(z){console.error("THREE.WebGLState:",z)}}function Dt(){try{i.texSubImage3D(...arguments)}catch(z){console.error("THREE.WebGLState:",z)}}function Tt(){try{i.compressedTexSubImage2D(...arguments)}catch(z){console.error("THREE.WebGLState:",z)}}function Ct(){try{i.compressedTexSubImage3D(...arguments)}catch(z){console.error("THREE.WebGLState:",z)}}function kt(){try{i.texStorage2D(...arguments)}catch(z){console.error("THREE.WebGLState:",z)}}function xt(){try{i.texStorage3D(...arguments)}catch(z){console.error("THREE.WebGLState:",z)}}function Bt(){try{i.texImage2D(...arguments)}catch(z){console.error("THREE.WebGLState:",z)}}function ct(){try{i.texImage3D(...arguments)}catch(z){console.error("THREE.WebGLState:",z)}}function gt(z){nt.equals(z)===!1&&(i.scissor(z.x,z.y,z.z,z.w),nt.copy(z))}function pt(z){A.equals(z)===!1&&(i.viewport(z.x,z.y,z.z,z.w),A.copy(z))}function Pt(z,tt){let Z=d.get(tt);Z===void 0&&(Z=new WeakMap,d.set(tt,Z));let rt=Z.get(z);rt===void 0&&(rt=i.getUniformBlockIndex(tt,z.name),Z.set(z,rt))}function At(z,tt){const rt=d.get(tt).get(z);c.get(tt)!==rt&&(i.uniformBlockBinding(tt,rt,z.__bindingPointIndex),c.set(tt,rt))}function _t(){i.disable(i.BLEND),i.disable(i.CULL_FACE),i.disable(i.DEPTH_TEST),i.disable(i.POLYGON_OFFSET_FILL),i.disable(i.SCISSOR_TEST),i.disable(i.STENCIL_TEST),i.disable(i.SAMPLE_ALPHA_TO_COVERAGE),i.blendEquation(i.FUNC_ADD),i.blendFunc(i.ONE,i.ZERO),i.blendFuncSeparate(i.ONE,i.ZERO,i.ONE,i.ZERO),i.blendColor(0,0,0,0),i.colorMask(!0,!0,!0,!0),i.clearColor(0,0,0,0),i.depthMask(!0),i.depthFunc(i.LESS),r.setReversed(!1),i.clearDepth(1),i.stencilMask(4294967295),i.stencilFunc(i.ALWAYS,0,4294967295),i.stencilOp(i.KEEP,i.KEEP,i.KEEP),i.clearStencil(0),i.cullFace(i.BACK),i.frontFace(i.CCW),i.polygonOffset(0,0),i.activeTexture(i.TEXTURE0),i.bindFramebuffer(i.FRAMEBUFFER,null),i.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),i.bindFramebuffer(i.READ_FRAMEBUFFER,null),i.useProgram(null),i.lineWidth(1),i.scissor(0,0,i.canvas.width,i.canvas.height),i.viewport(0,0,i.canvas.width,i.canvas.height),l={},V=null,Y={},u={},f=new WeakMap,h=[],g=null,v=!1,m=null,p=null,S=null,M=null,x=null,T=null,y=null,E=new Kt(0,0,0),R=0,b=!1,_=null,w=null,D=null,L=null,O=null,nt.set(0,0,i.canvas.width,i.canvas.height),A.set(0,0,i.canvas.width,i.canvas.height),s.reset(),r.reset(),a.reset()}return{buffers:{color:s,depth:r,stencil:a},enable:W,disable:q,bindFramebuffer:$,drawBuffers:K,useProgram:yt,setBlending:G,setMaterial:St,setFlipSided:lt,setCullFace:Et,setLineWidth:bt,setPolygonOffset:Nt,setScissorTest:Mt,activeTexture:I,bindTexture:P,unbindTexture:J,compressedTexImage2D:at,compressedTexImage3D:dt,texImage2D:Bt,texImage3D:ct,updateUBOMapping:Pt,uniformBlockBinding:At,texStorage2D:kt,texStorage3D:xt,texSubImage2D:st,texSubImage3D:Dt,compressedTexSubImage2D:Tt,compressedTexSubImage3D:Ct,scissor:gt,viewport:pt,reset:_t}}function rg(i,t,e,n,o,s,r){const a=t.has("WEBGL_multisampled_render_to_texture")?t.get("WEBGL_multisampled_render_to_texture"):null,c=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),d=new Lt,l=new WeakMap;let u;const f=new WeakMap;let h=!1;try{h=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function g(I,P){return h?new OffscreenCanvas(I,P):Zs("canvas")}function v(I,P,J){let at=1;const dt=Mt(I);if((dt.width>J||dt.height>J)&&(at=J/Math.max(dt.width,dt.height)),at<1)if(typeof HTMLImageElement<"u"&&I instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&I instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&I instanceof ImageBitmap||typeof VideoFrame<"u"&&I instanceof VideoFrame){const st=Math.floor(at*dt.width),Dt=Math.floor(at*dt.height);u===void 0&&(u=g(st,Dt));const Tt=P?g(st,Dt):u;return Tt.width=st,Tt.height=Dt,Tt.getContext("2d").drawImage(I,0,0,st,Dt),console.warn("THREE.WebGLRenderer: Texture has been resized from ("+dt.width+"x"+dt.height+") to ("+st+"x"+Dt+")."),Tt}else return"data"in I&&console.warn("THREE.WebGLRenderer: Image in DataTexture is too big ("+dt.width+"x"+dt.height+")."),I;return I}function m(I){return I.generateMipmaps}function p(I){i.generateMipmap(I)}function S(I){return I.isWebGLCubeRenderTarget?i.TEXTURE_CUBE_MAP:I.isWebGL3DRenderTarget?i.TEXTURE_3D:I.isWebGLArrayRenderTarget||I.isCompressedArrayTexture?i.TEXTURE_2D_ARRAY:i.TEXTURE_2D}function M(I,P,J,at,dt=!1){if(I!==null){if(i[I]!==void 0)return i[I];console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '"+I+"'")}let st=P;if(P===i.RED&&(J===i.FLOAT&&(st=i.R32F),J===i.HALF_FLOAT&&(st=i.R16F),J===i.UNSIGNED_BYTE&&(st=i.R8)),P===i.RED_INTEGER&&(J===i.UNSIGNED_BYTE&&(st=i.R8UI),J===i.UNSIGNED_SHORT&&(st=i.R16UI),J===i.UNSIGNED_INT&&(st=i.R32UI),J===i.BYTE&&(st=i.R8I),J===i.SHORT&&(st=i.R16I),J===i.INT&&(st=i.R32I)),P===i.RG&&(J===i.FLOAT&&(st=i.RG32F),J===i.HALF_FLOAT&&(st=i.RG16F),J===i.UNSIGNED_BYTE&&(st=i.RG8)),P===i.RG_INTEGER&&(J===i.UNSIGNED_BYTE&&(st=i.RG8UI),J===i.UNSIGNED_SHORT&&(st=i.RG16UI),J===i.UNSIGNED_INT&&(st=i.RG32UI),J===i.BYTE&&(st=i.RG8I),J===i.SHORT&&(st=i.RG16I),J===i.INT&&(st=i.RG32I)),P===i.RGB_INTEGER&&(J===i.UNSIGNED_BYTE&&(st=i.RGB8UI),J===i.UNSIGNED_SHORT&&(st=i.RGB16UI),J===i.UNSIGNED_INT&&(st=i.RGB32UI),J===i.BYTE&&(st=i.RGB8I),J===i.SHORT&&(st=i.RGB16I),J===i.INT&&(st=i.RGB32I)),P===i.RGBA_INTEGER&&(J===i.UNSIGNED_BYTE&&(st=i.RGBA8UI),J===i.UNSIGNED_SHORT&&(st=i.RGBA16UI),J===i.UNSIGNED_INT&&(st=i.RGBA32UI),J===i.BYTE&&(st=i.RGBA8I),J===i.SHORT&&(st=i.RGBA16I),J===i.INT&&(st=i.RGBA32I)),P===i.RGB&&J===i.UNSIGNED_INT_5_9_9_9_REV&&(st=i.RGB9_E5),P===i.RGBA){const Dt=dt?Ys:_e.getTransfer(at);J===i.FLOAT&&(st=i.RGBA32F),J===i.HALF_FLOAT&&(st=i.RGBA16F),J===i.UNSIGNED_BYTE&&(st=Dt===Te?i.SRGB8_ALPHA8:i.RGBA8),J===i.UNSIGNED_SHORT_4_4_4_4&&(st=i.RGBA4),J===i.UNSIGNED_SHORT_5_5_5_1&&(st=i.RGB5_A1)}return(st===i.R16F||st===i.R32F||st===i.RG16F||st===i.RG32F||st===i.RGBA16F||st===i.RGBA32F)&&t.get("EXT_color_buffer_float"),st}function x(I,P){let J;return I?P===null||P===Hi||P===wo?J=i.DEPTH24_STENCIL8:P===Zn?J=i.DEPTH32F_STENCIL8:P===ts&&(J=i.DEPTH24_STENCIL8,console.warn("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):P===null||P===Hi||P===wo?J=i.DEPTH_COMPONENT24:P===Zn?J=i.DEPTH_COMPONENT32F:P===ts&&(J=i.DEPTH_COMPONENT16),J}function T(I,P){return m(I)===!0||I.isFramebufferTexture&&I.minFilter!==mn&&I.minFilter!==Fe?Math.log2(Math.max(P.width,P.height))+1:I.mipmaps!==void 0&&I.mipmaps.length>0?I.mipmaps.length:I.isCompressedTexture&&Array.isArray(I.image)?P.mipmaps.length:1}function y(I){const P=I.target;P.removeEventListener("dispose",y),R(P),P.isVideoTexture&&l.delete(P)}function E(I){const P=I.target;P.removeEventListener("dispose",E),_(P)}function R(I){const P=n.get(I);if(P.__webglInit===void 0)return;const J=I.source,at=f.get(J);if(at){const dt=at[P.__cacheKey];dt.usedTimes--,dt.usedTimes===0&&b(I),Object.keys(at).length===0&&f.delete(J)}n.remove(I)}function b(I){const P=n.get(I);i.deleteTexture(P.__webglTexture);const J=I.source,at=f.get(J);delete at[P.__cacheKey],r.memory.textures--}function _(I){const P=n.get(I);if(I.depthTexture&&(I.depthTexture.dispose(),n.remove(I.depthTexture)),I.isWebGLCubeRenderTarget)for(let at=0;at<6;at++){if(Array.isArray(P.__webglFramebuffer[at]))for(let dt=0;dt<P.__webglFramebuffer[at].length;dt++)i.deleteFramebuffer(P.__webglFramebuffer[at][dt]);else i.deleteFramebuffer(P.__webglFramebuffer[at]);P.__webglDepthbuffer&&i.deleteRenderbuffer(P.__webglDepthbuffer[at])}else{if(Array.isArray(P.__webglFramebuffer))for(let at=0;at<P.__webglFramebuffer.length;at++)i.deleteFramebuffer(P.__webglFramebuffer[at]);else i.deleteFramebuffer(P.__webglFramebuffer);if(P.__webglDepthbuffer&&i.deleteRenderbuffer(P.__webglDepthbuffer),P.__webglMultisampledFramebuffer&&i.deleteFramebuffer(P.__webglMultisampledFramebuffer),P.__webglColorRenderbuffer)for(let at=0;at<P.__webglColorRenderbuffer.length;at++)P.__webglColorRenderbuffer[at]&&i.deleteRenderbuffer(P.__webglColorRenderbuffer[at]);P.__webglDepthRenderbuffer&&i.deleteRenderbuffer(P.__webglDepthRenderbuffer)}const J=I.textures;for(let at=0,dt=J.length;at<dt;at++){const st=n.get(J[at]);st.__webglTexture&&(i.deleteTexture(st.__webglTexture),r.memory.textures--),n.remove(J[at])}n.remove(I)}let w=0;function D(){w=0}function L(){const I=w;return I>=o.maxTextures&&console.warn("THREE.WebGLTextures: Trying to use "+I+" texture units while this GPU supports only "+o.maxTextures),w+=1,I}function O(I){const P=[];return P.push(I.wrapS),P.push(I.wrapT),P.push(I.wrapR||0),P.push(I.magFilter),P.push(I.minFilter),P.push(I.anisotropy),P.push(I.internalFormat),P.push(I.format),P.push(I.type),P.push(I.generateMipmaps),P.push(I.premultiplyAlpha),P.push(I.flipY),P.push(I.unpackAlignment),P.push(I.colorSpace),P.join()}function X(I,P){const J=n.get(I);if(I.isVideoTexture&&bt(I),I.isRenderTargetTexture===!1&&I.version>0&&J.__version!==I.version){const at=I.image;if(at===null)console.warn("THREE.WebGLRenderer: Texture marked for update but no image data found.");else if(at.complete===!1)console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete");else{A(J,I,P);return}}e.bindTexture(i.TEXTURE_2D,J.__webglTexture,i.TEXTURE0+P)}function B(I,P){const J=n.get(I);if(I.version>0&&J.__version!==I.version){A(J,I,P);return}e.bindTexture(i.TEXTURE_2D_ARRAY,J.__webglTexture,i.TEXTURE0+P)}function H(I,P){const J=n.get(I);if(I.version>0&&J.__version!==I.version){A(J,I,P);return}e.bindTexture(i.TEXTURE_3D,J.__webglTexture,i.TEXTURE0+P)}function N(I,P){const J=n.get(I);if(I.version>0&&J.__version!==I.version){F(J,I,P);return}e.bindTexture(i.TEXTURE_CUBE_MAP,J.__webglTexture,i.TEXTURE0+P)}const V={[We]:i.REPEAT,[Zt]:i.CLAMP_TO_EDGE,[ca]:i.MIRRORED_REPEAT},Y={[mn]:i.NEAREST,[nd]:i.NEAREST_MIPMAP_NEAREST,[is]:i.NEAREST_MIPMAP_LINEAR,[Fe]:i.LINEAR,[fr]:i.LINEAR_MIPMAP_NEAREST,[li]:i.LINEAR_MIPMAP_LINEAR},Q={[sd]:i.NEVER,[dd]:i.ALWAYS,[rd]:i.LESS,[Zl]:i.LEQUAL,[ad]:i.EQUAL,[ud]:i.GEQUAL,[cd]:i.GREATER,[ld]:i.NOTEQUAL};function j(I,P){if(P.type===Zn&&t.has("OES_texture_float_linear")===!1&&(P.magFilter===Fe||P.magFilter===fr||P.magFilter===is||P.magFilter===li||P.minFilter===Fe||P.minFilter===fr||P.minFilter===is||P.minFilter===li)&&console.warn("THREE.WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),i.texParameteri(I,i.TEXTURE_WRAP_S,V[P.wrapS]),i.texParameteri(I,i.TEXTURE_WRAP_T,V[P.wrapT]),(I===i.TEXTURE_3D||I===i.TEXTURE_2D_ARRAY)&&i.texParameteri(I,i.TEXTURE_WRAP_R,V[P.wrapR]),i.texParameteri(I,i.TEXTURE_MAG_FILTER,Y[P.magFilter]),i.texParameteri(I,i.TEXTURE_MIN_FILTER,Y[P.minFilter]),P.compareFunction&&(i.texParameteri(I,i.TEXTURE_COMPARE_MODE,i.COMPARE_REF_TO_TEXTURE),i.texParameteri(I,i.TEXTURE_COMPARE_FUNC,Q[P.compareFunction])),t.has("EXT_texture_filter_anisotropic")===!0){if(P.magFilter===mn||P.minFilter!==is&&P.minFilter!==li||P.type===Zn&&t.has("OES_texture_float_linear")===!1)return;if(P.anisotropy>1||n.get(P).__currentAnisotropy){const J=t.get("EXT_texture_filter_anisotropic");i.texParameterf(I,J.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(P.anisotropy,o.getMaxAnisotropy())),n.get(P).__currentAnisotropy=P.anisotropy}}}function nt(I,P){let J=!1;I.__webglInit===void 0&&(I.__webglInit=!0,P.addEventListener("dispose",y));const at=P.source;let dt=f.get(at);dt===void 0&&(dt={},f.set(at,dt));const st=O(P);if(st!==I.__cacheKey){dt[st]===void 0&&(dt[st]={texture:i.createTexture(),usedTimes:0},r.memory.textures++,J=!0),dt[st].usedTimes++;const Dt=dt[I.__cacheKey];Dt!==void 0&&(dt[I.__cacheKey].usedTimes--,Dt.usedTimes===0&&b(P)),I.__cacheKey=st,I.__webglTexture=dt[st].texture}return J}function A(I,P,J){let at=i.TEXTURE_2D;(P.isDataArrayTexture||P.isCompressedArrayTexture)&&(at=i.TEXTURE_2D_ARRAY),P.isData3DTexture&&(at=i.TEXTURE_3D);const dt=nt(I,P),st=P.source;e.bindTexture(at,I.__webglTexture,i.TEXTURE0+J);const Dt=n.get(st);if(st.version!==Dt.__version||dt===!0){e.activeTexture(i.TEXTURE0+J);const Tt=_e.getPrimaries(_e.workingColorSpace),Ct=P.colorSpace===Me?null:_e.getPrimaries(P.colorSpace),kt=P.colorSpace===Me||Tt===Ct?i.NONE:i.BROWSER_DEFAULT_WEBGL;i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,P.flipY),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,P.premultiplyAlpha),i.pixelStorei(i.UNPACK_ALIGNMENT,P.unpackAlignment),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,kt);let xt=v(P.image,!1,o.maxTextureSize);xt=Nt(P,xt);const Bt=s.convert(P.format,P.colorSpace),ct=s.convert(P.type);let gt=M(P.internalFormat,Bt,ct,P.colorSpace,P.isVideoTexture);j(at,P);let pt;const Pt=P.mipmaps,At=P.isVideoTexture!==!0,_t=Dt.__version===void 0||dt===!0,z=st.dataReady,tt=T(P,xt);if(P.isDepthTexture)gt=x(P.format===bo,P.type),_t&&(At?e.texStorage2D(i.TEXTURE_2D,1,gt,xt.width,xt.height):e.texImage2D(i.TEXTURE_2D,0,gt,xt.width,xt.height,0,Bt,ct,null));else if(P.isDataTexture)if(Pt.length>0){At&&_t&&e.texStorage2D(i.TEXTURE_2D,tt,gt,Pt[0].width,Pt[0].height);for(let Z=0,rt=Pt.length;Z<rt;Z++)pt=Pt[Z],At?z&&e.texSubImage2D(i.TEXTURE_2D,Z,0,0,pt.width,pt.height,Bt,ct,pt.data):e.texImage2D(i.TEXTURE_2D,Z,gt,pt.width,pt.height,0,Bt,ct,pt.data);P.generateMipmaps=!1}else At?(_t&&e.texStorage2D(i.TEXTURE_2D,tt,gt,xt.width,xt.height),z&&e.texSubImage2D(i.TEXTURE_2D,0,0,0,xt.width,xt.height,Bt,ct,xt.data)):e.texImage2D(i.TEXTURE_2D,0,gt,xt.width,xt.height,0,Bt,ct,xt.data);else if(P.isCompressedTexture)if(P.isCompressedArrayTexture){At&&_t&&e.texStorage3D(i.TEXTURE_2D_ARRAY,tt,gt,Pt[0].width,Pt[0].height,xt.depth);for(let Z=0,rt=Pt.length;Z<rt;Z++)if(pt=Pt[Z],P.format!==Mn)if(Bt!==null)if(At){if(z)if(P.layerUpdates.size>0){const ft=Yc(pt.width,pt.height,P.format,P.type);for(const mt of P.layerUpdates){const It=pt.data.subarray(mt*ft/pt.data.BYTES_PER_ELEMENT,(mt+1)*ft/pt.data.BYTES_PER_ELEMENT);e.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,Z,0,0,mt,pt.width,pt.height,1,Bt,It)}P.clearLayerUpdates()}else e.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,Z,0,0,0,pt.width,pt.height,xt.depth,Bt,pt.data)}else e.compressedTexImage3D(i.TEXTURE_2D_ARRAY,Z,gt,pt.width,pt.height,xt.depth,0,pt.data,0,0);else console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else At?z&&e.texSubImage3D(i.TEXTURE_2D_ARRAY,Z,0,0,0,pt.width,pt.height,xt.depth,Bt,ct,pt.data):e.texImage3D(i.TEXTURE_2D_ARRAY,Z,gt,pt.width,pt.height,xt.depth,0,Bt,ct,pt.data)}else{At&&_t&&e.texStorage2D(i.TEXTURE_2D,tt,gt,Pt[0].width,Pt[0].height);for(let Z=0,rt=Pt.length;Z<rt;Z++)pt=Pt[Z],P.format!==Mn?Bt!==null?At?z&&e.compressedTexSubImage2D(i.TEXTURE_2D,Z,0,0,pt.width,pt.height,Bt,pt.data):e.compressedTexImage2D(i.TEXTURE_2D,Z,gt,pt.width,pt.height,0,pt.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):At?z&&e.texSubImage2D(i.TEXTURE_2D,Z,0,0,pt.width,pt.height,Bt,ct,pt.data):e.texImage2D(i.TEXTURE_2D,Z,gt,pt.width,pt.height,0,Bt,ct,pt.data)}else if(P.isDataArrayTexture)if(At){if(_t&&e.texStorage3D(i.TEXTURE_2D_ARRAY,tt,gt,xt.width,xt.height,xt.depth),z)if(P.layerUpdates.size>0){const Z=Yc(xt.width,xt.height,P.format,P.type);for(const rt of P.layerUpdates){const ft=xt.data.subarray(rt*Z/xt.data.BYTES_PER_ELEMENT,(rt+1)*Z/xt.data.BYTES_PER_ELEMENT);e.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,rt,xt.width,xt.height,1,Bt,ct,ft)}P.clearLayerUpdates()}else e.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,0,xt.width,xt.height,xt.depth,Bt,ct,xt.data)}else e.texImage3D(i.TEXTURE_2D_ARRAY,0,gt,xt.width,xt.height,xt.depth,0,Bt,ct,xt.data);else if(P.isData3DTexture)At?(_t&&e.texStorage3D(i.TEXTURE_3D,tt,gt,xt.width,xt.height,xt.depth),z&&e.texSubImage3D(i.TEXTURE_3D,0,0,0,0,xt.width,xt.height,xt.depth,Bt,ct,xt.data)):e.texImage3D(i.TEXTURE_3D,0,gt,xt.width,xt.height,xt.depth,0,Bt,ct,xt.data);else if(P.isFramebufferTexture){if(_t)if(At)e.texStorage2D(i.TEXTURE_2D,tt,gt,xt.width,xt.height);else{let Z=xt.width,rt=xt.height;for(let ft=0;ft<tt;ft++)e.texImage2D(i.TEXTURE_2D,ft,gt,Z,rt,0,Bt,ct,null),Z>>=1,rt>>=1}}else if(Pt.length>0){if(At&&_t){const Z=Mt(Pt[0]);e.texStorage2D(i.TEXTURE_2D,tt,gt,Z.width,Z.height)}for(let Z=0,rt=Pt.length;Z<rt;Z++)pt=Pt[Z],At?z&&e.texSubImage2D(i.TEXTURE_2D,Z,0,0,Bt,ct,pt):e.texImage2D(i.TEXTURE_2D,Z,gt,Bt,ct,pt);P.generateMipmaps=!1}else if(At){if(_t){const Z=Mt(xt);e.texStorage2D(i.TEXTURE_2D,tt,gt,Z.width,Z.height)}z&&e.texSubImage2D(i.TEXTURE_2D,0,0,0,Bt,ct,xt)}else e.texImage2D(i.TEXTURE_2D,0,gt,Bt,ct,xt);m(P)&&p(at),Dt.__version=st.version,P.onUpdate&&P.onUpdate(P)}I.__version=P.version}function F(I,P,J){if(P.image.length!==6)return;const at=nt(I,P),dt=P.source;e.bindTexture(i.TEXTURE_CUBE_MAP,I.__webglTexture,i.TEXTURE0+J);const st=n.get(dt);if(dt.version!==st.__version||at===!0){e.activeTexture(i.TEXTURE0+J);const Dt=_e.getPrimaries(_e.workingColorSpace),Tt=P.colorSpace===Me?null:_e.getPrimaries(P.colorSpace),Ct=P.colorSpace===Me||Dt===Tt?i.NONE:i.BROWSER_DEFAULT_WEBGL;i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,P.flipY),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,P.premultiplyAlpha),i.pixelStorei(i.UNPACK_ALIGNMENT,P.unpackAlignment),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,Ct);const kt=P.isCompressedTexture||P.image[0].isCompressedTexture,xt=P.image[0]&&P.image[0].isDataTexture,Bt=[];for(let rt=0;rt<6;rt++)!kt&&!xt?Bt[rt]=v(P.image[rt],!0,o.maxCubemapSize):Bt[rt]=xt?P.image[rt].image:P.image[rt],Bt[rt]=Nt(P,Bt[rt]);const ct=Bt[0],gt=s.convert(P.format,P.colorSpace),pt=s.convert(P.type),Pt=M(P.internalFormat,gt,pt,P.colorSpace),At=P.isVideoTexture!==!0,_t=st.__version===void 0||at===!0,z=dt.dataReady;let tt=T(P,ct);j(i.TEXTURE_CUBE_MAP,P);let Z;if(kt){At&&_t&&e.texStorage2D(i.TEXTURE_CUBE_MAP,tt,Pt,ct.width,ct.height);for(let rt=0;rt<6;rt++){Z=Bt[rt].mipmaps;for(let ft=0;ft<Z.length;ft++){const mt=Z[ft];P.format!==Mn?gt!==null?At?z&&e.compressedTexSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+rt,ft,0,0,mt.width,mt.height,gt,mt.data):e.compressedTexImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+rt,ft,Pt,mt.width,mt.height,0,mt.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):At?z&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+rt,ft,0,0,mt.width,mt.height,gt,pt,mt.data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+rt,ft,Pt,mt.width,mt.height,0,gt,pt,mt.data)}}}else{if(Z=P.mipmaps,At&&_t){Z.length>0&&tt++;const rt=Mt(Bt[0]);e.texStorage2D(i.TEXTURE_CUBE_MAP,tt,Pt,rt.width,rt.height)}for(let rt=0;rt<6;rt++)if(xt){At?z&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+rt,0,0,0,Bt[rt].width,Bt[rt].height,gt,pt,Bt[rt].data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+rt,0,Pt,Bt[rt].width,Bt[rt].height,0,gt,pt,Bt[rt].data);for(let ft=0;ft<Z.length;ft++){const It=Z[ft].image[rt].image;At?z&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+rt,ft+1,0,0,It.width,It.height,gt,pt,It.data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+rt,ft+1,Pt,It.width,It.height,0,gt,pt,It.data)}}else{At?z&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+rt,0,0,0,gt,pt,Bt[rt]):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+rt,0,Pt,gt,pt,Bt[rt]);for(let ft=0;ft<Z.length;ft++){const mt=Z[ft];At?z&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+rt,ft+1,0,0,gt,pt,mt.image[rt]):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+rt,ft+1,Pt,gt,pt,mt.image[rt])}}}m(P)&&p(i.TEXTURE_CUBE_MAP),st.__version=dt.version,P.onUpdate&&P.onUpdate(P)}I.__version=P.version}function k(I,P,J,at,dt,st){const Dt=s.convert(J.format,J.colorSpace),Tt=s.convert(J.type),Ct=M(J.internalFormat,Dt,Tt,J.colorSpace),kt=n.get(P),xt=n.get(J);if(xt.__renderTarget=P,!kt.__hasExternalTextures){const Bt=Math.max(1,P.width>>st),ct=Math.max(1,P.height>>st);dt===i.TEXTURE_3D||dt===i.TEXTURE_2D_ARRAY?e.texImage3D(dt,st,Ct,Bt,ct,P.depth,0,Dt,Tt,null):e.texImage2D(dt,st,Ct,Bt,ct,0,Dt,Tt,null)}e.bindFramebuffer(i.FRAMEBUFFER,I),Et(P)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,at,dt,xt.__webglTexture,0,lt(P)):(dt===i.TEXTURE_2D||dt>=i.TEXTURE_CUBE_MAP_POSITIVE_X&&dt<=i.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&i.framebufferTexture2D(i.FRAMEBUFFER,at,dt,xt.__webglTexture,st),e.bindFramebuffer(i.FRAMEBUFFER,null)}function W(I,P,J){if(i.bindRenderbuffer(i.RENDERBUFFER,I),P.depthBuffer){const at=P.depthTexture,dt=at&&at.isDepthTexture?at.type:null,st=x(P.stencilBuffer,dt),Dt=P.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,Tt=lt(P);Et(P)?a.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,Tt,st,P.width,P.height):J?i.renderbufferStorageMultisample(i.RENDERBUFFER,Tt,st,P.width,P.height):i.renderbufferStorage(i.RENDERBUFFER,st,P.width,P.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,Dt,i.RENDERBUFFER,I)}else{const at=P.textures;for(let dt=0;dt<at.length;dt++){const st=at[dt],Dt=s.convert(st.format,st.colorSpace),Tt=s.convert(st.type),Ct=M(st.internalFormat,Dt,Tt,st.colorSpace),kt=lt(P);J&&Et(P)===!1?i.renderbufferStorageMultisample(i.RENDERBUFFER,kt,Ct,P.width,P.height):Et(P)?a.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,kt,Ct,P.width,P.height):i.renderbufferStorage(i.RENDERBUFFER,Ct,P.width,P.height)}}i.bindRenderbuffer(i.RENDERBUFFER,null)}function q(I,P){if(P&&P.isWebGLCubeRenderTarget)throw new Error("Depth Texture with cube render targets is not supported");if(e.bindFramebuffer(i.FRAMEBUFFER,I),!(P.depthTexture&&P.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");const at=n.get(P.depthTexture);at.__renderTarget=P,(!at.__webglTexture||P.depthTexture.image.width!==P.width||P.depthTexture.image.height!==P.height)&&(P.depthTexture.image.width=P.width,P.depthTexture.image.height=P.height,P.depthTexture.needsUpdate=!0),X(P.depthTexture,0);const dt=at.__webglTexture,st=lt(P);if(P.depthTexture.format===vo)Et(P)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,i.DEPTH_ATTACHMENT,i.TEXTURE_2D,dt,0,st):i.framebufferTexture2D(i.FRAMEBUFFER,i.DEPTH_ATTACHMENT,i.TEXTURE_2D,dt,0);else if(P.depthTexture.format===bo)Et(P)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,i.DEPTH_STENCIL_ATTACHMENT,i.TEXTURE_2D,dt,0,st):i.framebufferTexture2D(i.FRAMEBUFFER,i.DEPTH_STENCIL_ATTACHMENT,i.TEXTURE_2D,dt,0);else throw new Error("Unknown depthTexture format")}function $(I){const P=n.get(I),J=I.isWebGLCubeRenderTarget===!0;if(P.__boundDepthTexture!==I.depthTexture){const at=I.depthTexture;if(P.__depthDisposeCallback&&P.__depthDisposeCallback(),at){const dt=()=>{delete P.__boundDepthTexture,delete P.__depthDisposeCallback,at.removeEventListener("dispose",dt)};at.addEventListener("dispose",dt),P.__depthDisposeCallback=dt}P.__boundDepthTexture=at}if(I.depthTexture&&!P.__autoAllocateDepthBuffer){if(J)throw new Error("target.depthTexture not supported in Cube render targets");q(P.__webglFramebuffer,I)}else if(J){P.__webglDepthbuffer=[];for(let at=0;at<6;at++)if(e.bindFramebuffer(i.FRAMEBUFFER,P.__webglFramebuffer[at]),P.__webglDepthbuffer[at]===void 0)P.__webglDepthbuffer[at]=i.createRenderbuffer(),W(P.__webglDepthbuffer[at],I,!1);else{const dt=I.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,st=P.__webglDepthbuffer[at];i.bindRenderbuffer(i.RENDERBUFFER,st),i.framebufferRenderbuffer(i.FRAMEBUFFER,dt,i.RENDERBUFFER,st)}}else if(e.bindFramebuffer(i.FRAMEBUFFER,P.__webglFramebuffer),P.__webglDepthbuffer===void 0)P.__webglDepthbuffer=i.createRenderbuffer(),W(P.__webglDepthbuffer,I,!1);else{const at=I.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,dt=P.__webglDepthbuffer;i.bindRenderbuffer(i.RENDERBUFFER,dt),i.framebufferRenderbuffer(i.FRAMEBUFFER,at,i.RENDERBUFFER,dt)}e.bindFramebuffer(i.FRAMEBUFFER,null)}function K(I,P,J){const at=n.get(I);P!==void 0&&k(at.__webglFramebuffer,I,I.texture,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,0),J!==void 0&&$(I)}function yt(I){const P=I.texture,J=n.get(I),at=n.get(P);I.addEventListener("dispose",E);const dt=I.textures,st=I.isWebGLCubeRenderTarget===!0,Dt=dt.length>1;if(Dt||(at.__webglTexture===void 0&&(at.__webglTexture=i.createTexture()),at.__version=P.version,r.memory.textures++),st){J.__webglFramebuffer=[];for(let Tt=0;Tt<6;Tt++)if(P.mipmaps&&P.mipmaps.length>0){J.__webglFramebuffer[Tt]=[];for(let Ct=0;Ct<P.mipmaps.length;Ct++)J.__webglFramebuffer[Tt][Ct]=i.createFramebuffer()}else J.__webglFramebuffer[Tt]=i.createFramebuffer()}else{if(P.mipmaps&&P.mipmaps.length>0){J.__webglFramebuffer=[];for(let Tt=0;Tt<P.mipmaps.length;Tt++)J.__webglFramebuffer[Tt]=i.createFramebuffer()}else J.__webglFramebuffer=i.createFramebuffer();if(Dt)for(let Tt=0,Ct=dt.length;Tt<Ct;Tt++){const kt=n.get(dt[Tt]);kt.__webglTexture===void 0&&(kt.__webglTexture=i.createTexture(),r.memory.textures++)}if(I.samples>0&&Et(I)===!1){J.__webglMultisampledFramebuffer=i.createFramebuffer(),J.__webglColorRenderbuffer=[],e.bindFramebuffer(i.FRAMEBUFFER,J.__webglMultisampledFramebuffer);for(let Tt=0;Tt<dt.length;Tt++){const Ct=dt[Tt];J.__webglColorRenderbuffer[Tt]=i.createRenderbuffer(),i.bindRenderbuffer(i.RENDERBUFFER,J.__webglColorRenderbuffer[Tt]);const kt=s.convert(Ct.format,Ct.colorSpace),xt=s.convert(Ct.type),Bt=M(Ct.internalFormat,kt,xt,Ct.colorSpace,I.isXRRenderTarget===!0),ct=lt(I);i.renderbufferStorageMultisample(i.RENDERBUFFER,ct,Bt,I.width,I.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+Tt,i.RENDERBUFFER,J.__webglColorRenderbuffer[Tt])}i.bindRenderbuffer(i.RENDERBUFFER,null),I.depthBuffer&&(J.__webglDepthRenderbuffer=i.createRenderbuffer(),W(J.__webglDepthRenderbuffer,I,!0)),e.bindFramebuffer(i.FRAMEBUFFER,null)}}if(st){e.bindTexture(i.TEXTURE_CUBE_MAP,at.__webglTexture),j(i.TEXTURE_CUBE_MAP,P);for(let Tt=0;Tt<6;Tt++)if(P.mipmaps&&P.mipmaps.length>0)for(let Ct=0;Ct<P.mipmaps.length;Ct++)k(J.__webglFramebuffer[Tt][Ct],I,P,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+Tt,Ct);else k(J.__webglFramebuffer[Tt],I,P,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+Tt,0);m(P)&&p(i.TEXTURE_CUBE_MAP),e.unbindTexture()}else if(Dt){for(let Tt=0,Ct=dt.length;Tt<Ct;Tt++){const kt=dt[Tt],xt=n.get(kt);e.bindTexture(i.TEXTURE_2D,xt.__webglTexture),j(i.TEXTURE_2D,kt),k(J.__webglFramebuffer,I,kt,i.COLOR_ATTACHMENT0+Tt,i.TEXTURE_2D,0),m(kt)&&p(i.TEXTURE_2D)}e.unbindTexture()}else{let Tt=i.TEXTURE_2D;if((I.isWebGL3DRenderTarget||I.isWebGLArrayRenderTarget)&&(Tt=I.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),e.bindTexture(Tt,at.__webglTexture),j(Tt,P),P.mipmaps&&P.mipmaps.length>0)for(let Ct=0;Ct<P.mipmaps.length;Ct++)k(J.__webglFramebuffer[Ct],I,P,i.COLOR_ATTACHMENT0,Tt,Ct);else k(J.__webglFramebuffer,I,P,i.COLOR_ATTACHMENT0,Tt,0);m(P)&&p(Tt),e.unbindTexture()}I.depthBuffer&&$(I)}function wt(I){const P=I.textures;for(let J=0,at=P.length;J<at;J++){const dt=P[J];if(m(dt)){const st=S(I),Dt=n.get(dt).__webglTexture;e.bindTexture(st,Dt),p(st),e.unbindTexture()}}}const vt=[],G=[];function St(I){if(I.samples>0){if(Et(I)===!1){const P=I.textures,J=I.width,at=I.height;let dt=i.COLOR_BUFFER_BIT;const st=I.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,Dt=n.get(I),Tt=P.length>1;if(Tt)for(let Ct=0;Ct<P.length;Ct++)e.bindFramebuffer(i.FRAMEBUFFER,Dt.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+Ct,i.RENDERBUFFER,null),e.bindFramebuffer(i.FRAMEBUFFER,Dt.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+Ct,i.TEXTURE_2D,null,0);e.bindFramebuffer(i.READ_FRAMEBUFFER,Dt.__webglMultisampledFramebuffer),e.bindFramebuffer(i.DRAW_FRAMEBUFFER,Dt.__webglFramebuffer);for(let Ct=0;Ct<P.length;Ct++){if(I.resolveDepthBuffer&&(I.depthBuffer&&(dt|=i.DEPTH_BUFFER_BIT),I.stencilBuffer&&I.resolveStencilBuffer&&(dt|=i.STENCIL_BUFFER_BIT)),Tt){i.framebufferRenderbuffer(i.READ_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.RENDERBUFFER,Dt.__webglColorRenderbuffer[Ct]);const kt=n.get(P[Ct]).__webglTexture;i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,kt,0)}i.blitFramebuffer(0,0,J,at,0,0,J,at,dt,i.NEAREST),c===!0&&(vt.length=0,G.length=0,vt.push(i.COLOR_ATTACHMENT0+Ct),I.depthBuffer&&I.resolveDepthBuffer===!1&&(vt.push(st),G.push(st),i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,G)),i.invalidateFramebuffer(i.READ_FRAMEBUFFER,vt))}if(e.bindFramebuffer(i.READ_FRAMEBUFFER,null),e.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),Tt)for(let Ct=0;Ct<P.length;Ct++){e.bindFramebuffer(i.FRAMEBUFFER,Dt.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+Ct,i.RENDERBUFFER,Dt.__webglColorRenderbuffer[Ct]);const kt=n.get(P[Ct]).__webglTexture;e.bindFramebuffer(i.FRAMEBUFFER,Dt.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+Ct,i.TEXTURE_2D,kt,0)}e.bindFramebuffer(i.DRAW_FRAMEBUFFER,Dt.__webglMultisampledFramebuffer)}else if(I.depthBuffer&&I.resolveDepthBuffer===!1&&c){const P=I.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,[P])}}}function lt(I){return Math.min(o.maxSamples,I.samples)}function Et(I){const P=n.get(I);return I.samples>0&&t.has("WEBGL_multisampled_render_to_texture")===!0&&P.__useRenderToTexture!==!1}function bt(I){const P=r.render.frame;l.get(I)!==P&&(l.set(I,P),I.update())}function Nt(I,P){const J=I.colorSpace,at=I.format,dt=I.type;return I.isCompressedTexture===!0||I.isVideoTexture===!0||J!==Un&&J!==Me&&(_e.getTransfer(J)===Te?(at!==Mn||dt!==Jn)&&console.warn("THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):console.error("THREE.WebGLTextures: Unsupported texture color space:",J)),P}function Mt(I){return typeof HTMLImageElement<"u"&&I instanceof HTMLImageElement?(d.width=I.naturalWidth||I.width,d.height=I.naturalHeight||I.height):typeof VideoFrame<"u"&&I instanceof VideoFrame?(d.width=I.displayWidth,d.height=I.displayHeight):(d.width=I.width,d.height=I.height),d}this.allocateTextureUnit=L,this.resetTextureUnits=D,this.setTexture2D=X,this.setTexture2DArray=B,this.setTexture3D=H,this.setTextureCube=N,this.rebindTextures=K,this.setupRenderTarget=yt,this.updateRenderTargetMipmap=wt,this.updateMultisampleRenderTarget=St,this.setupDepthRenderbuffer=$,this.setupFrameBufferTexture=k,this.useMultisampledRTT=Et}function ag(i,t){function e(n,o=Me){let s;const r=_e.getTransfer(o);if(n===Jn)return i.UNSIGNED_BYTE;if(n===qa)return i.UNSIGNED_SHORT_4_4_4_4;if(n===Ya)return i.UNSIGNED_SHORT_5_5_5_1;if(n===Hl)return i.UNSIGNED_INT_5_9_9_9_REV;if(n===kl)return i.BYTE;if(n===zl)return i.SHORT;if(n===ts)return i.UNSIGNED_SHORT;if(n===Xa)return i.INT;if(n===Hi)return i.UNSIGNED_INT;if(n===Zn)return i.FLOAT;if(n===Sn)return i.HALF_FLOAT;if(n===Gl)return i.ALPHA;if(n===Wl)return i.RGB;if(n===Mn)return i.RGBA;if(n===Vl)return i.LUMINANCE;if(n===Xl)return i.LUMINANCE_ALPHA;if(n===vo)return i.DEPTH_COMPONENT;if(n===bo)return i.DEPTH_STENCIL;if(n===$a)return i.RED;if(n===Za)return i.RED_INTEGER;if(n===ql)return i.RG;if(n===Ka)return i.RG_INTEGER;if(n===Ja)return i.RGBA_INTEGER;if(n===Bs||n===Os||n===ks||n===zs)if(r===Te)if(s=t.get("WEBGL_compressed_texture_s3tc_srgb"),s!==null){if(n===Bs)return s.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===Os)return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===ks)return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===zs)return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(s=t.get("WEBGL_compressed_texture_s3tc"),s!==null){if(n===Bs)return s.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===Os)return s.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===ks)return s.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===zs)return s.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===la||n===ua||n===da||n===fa)if(s=t.get("WEBGL_compressed_texture_pvrtc"),s!==null){if(n===la)return s.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===ua)return s.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===da)return s.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===fa)return s.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===ha||n===pa||n===ma)if(s=t.get("WEBGL_compressed_texture_etc"),s!==null){if(n===ha||n===pa)return r===Te?s.COMPRESSED_SRGB8_ETC2:s.COMPRESSED_RGB8_ETC2;if(n===ma)return r===Te?s.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:s.COMPRESSED_RGBA8_ETC2_EAC}else return null;if(n===ga||n===va||n===xa||n===_a||n===Ma||n===Sa||n===ya||n===wa||n===ba||n===Ea||n===Ta||n===Aa||n===Ra||n===Ca)if(s=t.get("WEBGL_compressed_texture_astc"),s!==null){if(n===ga)return r===Te?s.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:s.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===va)return r===Te?s.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:s.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===xa)return r===Te?s.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:s.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===_a)return r===Te?s.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:s.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===Ma)return r===Te?s.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:s.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===Sa)return r===Te?s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:s.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===ya)return r===Te?s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:s.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===wa)return r===Te?s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:s.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===ba)return r===Te?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:s.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===Ea)return r===Te?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:s.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===Ta)return r===Te?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:s.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===Aa)return r===Te?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:s.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===Ra)return r===Te?s.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:s.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===Ca)return r===Te?s.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:s.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===Hs||n===Pa||n===La)if(s=t.get("EXT_texture_compression_bptc"),s!==null){if(n===Hs)return r===Te?s.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:s.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===Pa)return s.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===La)return s.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===Yl||n===Da||n===Ia||n===Na)if(s=t.get("EXT_texture_compression_rgtc"),s!==null){if(n===Hs)return s.COMPRESSED_RED_RGTC1_EXT;if(n===Da)return s.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===Ia)return s.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===Na)return s.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===wo?i.UNSIGNED_INT_24_8:i[n]!==void 0?i[n]:null}return{convert:e}}const cg=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,lg=`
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

}`;class ug{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(t,e,n){if(this.texture===null){const o=new ln,s=t.properties.get(o);s.__webglTexture=e.texture,(e.depthNear!==n.depthNear||e.depthFar!==n.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=o}}getMesh(t){if(this.texture!==null&&this.mesh===null){const e=t.cameras[0].viewport,n=new rn({vertexShader:cg,fragmentShader:lg,uniforms:{depthColor:{value:this.texture},depthWidth:{value:e.z},depthHeight:{value:e.w}}});this.mesh=new et(new Xn(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}}class dg extends Ro{constructor(t,e){super();const n=this;let o=null,s=1,r=null,a="local-floor",c=1,d=null,l=null,u=null,f=null,h=null,g=null;const v=new ug,m=e.getContextAttributes();let p=null,S=null;const M=[],x=[],T=new Lt;let y=null;const E=new pn;E.viewport=new be;const R=new pn;R.viewport=new be;const b=[E,R],_=new Lf;let w=null,D=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(A){let F=M[A];return F===void 0&&(F=new Ir,M[A]=F),F.getTargetRaySpace()},this.getControllerGrip=function(A){let F=M[A];return F===void 0&&(F=new Ir,M[A]=F),F.getGripSpace()},this.getHand=function(A){let F=M[A];return F===void 0&&(F=new Ir,M[A]=F),F.getHandSpace()};function L(A){const F=x.indexOf(A.inputSource);if(F===-1)return;const k=M[F];k!==void 0&&(k.update(A.inputSource,A.frame,d||r),k.dispatchEvent({type:A.type,data:A.inputSource}))}function O(){o.removeEventListener("select",L),o.removeEventListener("selectstart",L),o.removeEventListener("selectend",L),o.removeEventListener("squeeze",L),o.removeEventListener("squeezestart",L),o.removeEventListener("squeezeend",L),o.removeEventListener("end",O),o.removeEventListener("inputsourceschange",X);for(let A=0;A<M.length;A++){const F=x[A];F!==null&&(x[A]=null,M[A].disconnect(F))}w=null,D=null,v.reset(),t.setRenderTarget(p),h=null,f=null,u=null,o=null,S=null,nt.stop(),n.isPresenting=!1,t.setPixelRatio(y),t.setSize(T.width,T.height,!1),n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(A){s=A,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(A){a=A,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return d||r},this.setReferenceSpace=function(A){d=A},this.getBaseLayer=function(){return f!==null?f:h},this.getBinding=function(){return u},this.getFrame=function(){return g},this.getSession=function(){return o},this.setSession=async function(A){if(o=A,o!==null){if(p=t.getRenderTarget(),o.addEventListener("select",L),o.addEventListener("selectstart",L),o.addEventListener("selectend",L),o.addEventListener("squeeze",L),o.addEventListener("squeezestart",L),o.addEventListener("squeezeend",L),o.addEventListener("end",O),o.addEventListener("inputsourceschange",X),m.xrCompatible!==!0&&await e.makeXRCompatible(),y=t.getPixelRatio(),t.getSize(T),typeof XRWebGLBinding<"u"&&"createProjectionLayer"in XRWebGLBinding.prototype){let k=null,W=null,q=null;m.depth&&(q=m.stencil?e.DEPTH24_STENCIL8:e.DEPTH_COMPONENT24,k=m.stencil?bo:vo,W=m.stencil?wo:Hi);const $={colorFormat:e.RGBA8,depthFormat:q,scaleFactor:s};u=new XRWebGLBinding(o,e),f=u.createProjectionLayer($),o.updateRenderState({layers:[f]}),t.setPixelRatio(1),t.setSize(f.textureWidth,f.textureHeight,!1),S=new jn(f.textureWidth,f.textureHeight,{format:Mn,type:Jn,depthTexture:new cu(f.textureWidth,f.textureHeight,W,void 0,void 0,void 0,void 0,void 0,void 0,k),stencilBuffer:m.stencil,colorSpace:t.outputColorSpace,samples:m.antialias?4:0,resolveDepthBuffer:f.ignoreDepthValues===!1,resolveStencilBuffer:f.ignoreDepthValues===!1})}else{const k={antialias:m.antialias,alpha:!0,depth:m.depth,stencil:m.stencil,framebufferScaleFactor:s};h=new XRWebGLLayer(o,e,k),o.updateRenderState({baseLayer:h}),t.setPixelRatio(1),t.setSize(h.framebufferWidth,h.framebufferHeight,!1),S=new jn(h.framebufferWidth,h.framebufferHeight,{format:Mn,type:Jn,colorSpace:t.outputColorSpace,stencilBuffer:m.stencil,resolveDepthBuffer:h.ignoreDepthValues===!1,resolveStencilBuffer:h.ignoreDepthValues===!1})}S.isXRRenderTarget=!0,this.setFoveation(c),d=null,r=await o.requestReferenceSpace(a),nt.setContext(o),nt.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(o!==null)return o.environmentBlendMode},this.getDepthTexture=function(){return v.getDepthTexture()};function X(A){for(let F=0;F<A.removed.length;F++){const k=A.removed[F],W=x.indexOf(k);W>=0&&(x[W]=null,M[W].disconnect(k))}for(let F=0;F<A.added.length;F++){const k=A.added[F];let W=x.indexOf(k);if(W===-1){for(let $=0;$<M.length;$++)if($>=x.length){x.push(k),W=$;break}else if(x[$]===null){x[$]=k,W=$;break}if(W===-1)break}const q=M[W];q&&q.connect(k)}}const B=new C,H=new C;function N(A,F,k){B.setFromMatrixPosition(F.matrixWorld),H.setFromMatrixPosition(k.matrixWorld);const W=B.distanceTo(H),q=F.projectionMatrix.elements,$=k.projectionMatrix.elements,K=q[14]/(q[10]-1),yt=q[14]/(q[10]+1),wt=(q[9]+1)/q[5],vt=(q[9]-1)/q[5],G=(q[8]-1)/q[0],St=($[8]+1)/$[0],lt=K*G,Et=K*St,bt=W/(-G+St),Nt=bt*-G;if(F.matrixWorld.decompose(A.position,A.quaternion,A.scale),A.translateX(Nt),A.translateZ(bt),A.matrixWorld.compose(A.position,A.quaternion,A.scale),A.matrixWorldInverse.copy(A.matrixWorld).invert(),q[10]===-1)A.projectionMatrix.copy(F.projectionMatrix),A.projectionMatrixInverse.copy(F.projectionMatrixInverse);else{const Mt=K+bt,I=yt+bt,P=lt-Nt,J=Et+(W-Nt),at=wt*yt/I*Mt,dt=vt*yt/I*Mt;A.projectionMatrix.makePerspective(P,J,at,dt,Mt,I),A.projectionMatrixInverse.copy(A.projectionMatrix).invert()}}function V(A,F){F===null?A.matrixWorld.copy(A.matrix):A.matrixWorld.multiplyMatrices(F.matrixWorld,A.matrix),A.matrixWorldInverse.copy(A.matrixWorld).invert()}this.updateCamera=function(A){if(o===null)return;let F=A.near,k=A.far;v.texture!==null&&(v.depthNear>0&&(F=v.depthNear),v.depthFar>0&&(k=v.depthFar)),_.near=R.near=E.near=F,_.far=R.far=E.far=k,(w!==_.near||D!==_.far)&&(o.updateRenderState({depthNear:_.near,depthFar:_.far}),w=_.near,D=_.far),E.layers.mask=A.layers.mask|2,R.layers.mask=A.layers.mask|4,_.layers.mask=E.layers.mask|R.layers.mask;const W=A.parent,q=_.cameras;V(_,W);for(let $=0;$<q.length;$++)V(q[$],W);q.length===2?N(_,E,R):_.projectionMatrix.copy(E.projectionMatrix),Y(A,_,W)};function Y(A,F,k){k===null?A.matrix.copy(F.matrixWorld):(A.matrix.copy(k.matrixWorld),A.matrix.invert(),A.matrix.multiply(F.matrixWorld)),A.matrix.decompose(A.position,A.quaternion,A.scale),A.updateMatrixWorld(!0),A.projectionMatrix.copy(F.projectionMatrix),A.projectionMatrixInverse.copy(F.projectionMatrixInverse),A.isPerspectiveCamera&&(A.fov=Eo*2*Math.atan(1/A.projectionMatrix.elements[5]),A.zoom=1)}this.getCamera=function(){return _},this.getFoveation=function(){if(!(f===null&&h===null))return c},this.setFoveation=function(A){c=A,f!==null&&(f.fixedFoveation=A),h!==null&&h.fixedFoveation!==void 0&&(h.fixedFoveation=A)},this.hasDepthSensing=function(){return v.texture!==null},this.getDepthSensingMesh=function(){return v.getMesh(_)};let Q=null;function j(A,F){if(l=F.getViewerPose(d||r),g=F,l!==null){const k=l.views;h!==null&&(t.setRenderTargetFramebuffer(S,h.framebuffer),t.setRenderTarget(S));let W=!1;k.length!==_.cameras.length&&(_.cameras.length=0,W=!0);for(let K=0;K<k.length;K++){const yt=k[K];let wt=null;if(h!==null)wt=h.getViewport(yt);else{const G=u.getViewSubImage(f,yt);wt=G.viewport,K===0&&(t.setRenderTargetTextures(S,G.colorTexture,f.ignoreDepthValues?void 0:G.depthStencilTexture),t.setRenderTarget(S))}let vt=b[K];vt===void 0&&(vt=new pn,vt.layers.enable(K),vt.viewport=new be,b[K]=vt),vt.matrix.fromArray(yt.transform.matrix),vt.matrix.decompose(vt.position,vt.quaternion,vt.scale),vt.projectionMatrix.fromArray(yt.projectionMatrix),vt.projectionMatrixInverse.copy(vt.projectionMatrix).invert(),vt.viewport.set(wt.x,wt.y,wt.width,wt.height),K===0&&(_.matrix.copy(vt.matrix),_.matrix.decompose(_.position,_.quaternion,_.scale)),W===!0&&_.cameras.push(vt)}const q=o.enabledFeatures;if(q&&q.includes("depth-sensing")&&o.depthUsage=="gpu-optimized"&&u){const K=u.getDepthInformation(k[0]);K&&K.isValid&&K.texture&&v.init(t,K,o.renderState)}}for(let k=0;k<M.length;k++){const W=x[k],q=M[k];W!==null&&q!==void 0&&q.update(W,F,d||r)}Q&&Q(A,F),F.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:F}),g=null}const nt=new du;nt.setAnimationLoop(j),this.setAnimationLoop=function(A){Q=A},this.dispose=function(){}}}const Di=new Ge,fg=new Vt;function hg(i,t){function e(m,p){m.matrixAutoUpdate===!0&&m.updateMatrix(),p.value.copy(m.matrix)}function n(m,p){p.color.getRGB(m.fogColor.value,iu(i)),p.isFog?(m.fogNear.value=p.near,m.fogFar.value=p.far):p.isFogExp2&&(m.fogDensity.value=p.density)}function o(m,p,S,M,x){p.isMeshBasicMaterial||p.isMeshLambertMaterial?s(m,p):p.isMeshToonMaterial?(s(m,p),u(m,p)):p.isMeshPhongMaterial?(s(m,p),l(m,p)):p.isMeshStandardMaterial?(s(m,p),f(m,p),p.isMeshPhysicalMaterial&&h(m,p,x)):p.isMeshMatcapMaterial?(s(m,p),g(m,p)):p.isMeshDepthMaterial?s(m,p):p.isMeshDistanceMaterial?(s(m,p),v(m,p)):p.isMeshNormalMaterial?s(m,p):p.isLineBasicMaterial?(r(m,p),p.isLineDashedMaterial&&a(m,p)):p.isPointsMaterial?c(m,p,S,M):p.isSpriteMaterial?d(m,p):p.isShadowMaterial?(m.color.value.copy(p.color),m.opacity.value=p.opacity):p.isShaderMaterial&&(p.uniformsNeedUpdate=!1)}function s(m,p){m.opacity.value=p.opacity,p.color&&m.diffuse.value.copy(p.color),p.emissive&&m.emissive.value.copy(p.emissive).multiplyScalar(p.emissiveIntensity),p.map&&(m.map.value=p.map,e(p.map,m.mapTransform)),p.alphaMap&&(m.alphaMap.value=p.alphaMap,e(p.alphaMap,m.alphaMapTransform)),p.bumpMap&&(m.bumpMap.value=p.bumpMap,e(p.bumpMap,m.bumpMapTransform),m.bumpScale.value=p.bumpScale,p.side===cn&&(m.bumpScale.value*=-1)),p.normalMap&&(m.normalMap.value=p.normalMap,e(p.normalMap,m.normalMapTransform),m.normalScale.value.copy(p.normalScale),p.side===cn&&m.normalScale.value.negate()),p.displacementMap&&(m.displacementMap.value=p.displacementMap,e(p.displacementMap,m.displacementMapTransform),m.displacementScale.value=p.displacementScale,m.displacementBias.value=p.displacementBias),p.emissiveMap&&(m.emissiveMap.value=p.emissiveMap,e(p.emissiveMap,m.emissiveMapTransform)),p.specularMap&&(m.specularMap.value=p.specularMap,e(p.specularMap,m.specularMapTransform)),p.alphaTest>0&&(m.alphaTest.value=p.alphaTest);const S=t.get(p),M=S.envMap,x=S.envMapRotation;M&&(m.envMap.value=M,Di.copy(x),Di.x*=-1,Di.y*=-1,Di.z*=-1,M.isCubeTexture&&M.isRenderTargetTexture===!1&&(Di.y*=-1,Di.z*=-1),m.envMapRotation.value.setFromMatrix4(fg.makeRotationFromEuler(Di)),m.flipEnvMap.value=M.isCubeTexture&&M.isRenderTargetTexture===!1?-1:1,m.reflectivity.value=p.reflectivity,m.ior.value=p.ior,m.refractionRatio.value=p.refractionRatio),p.lightMap&&(m.lightMap.value=p.lightMap,m.lightMapIntensity.value=p.lightMapIntensity,e(p.lightMap,m.lightMapTransform)),p.aoMap&&(m.aoMap.value=p.aoMap,m.aoMapIntensity.value=p.aoMapIntensity,e(p.aoMap,m.aoMapTransform))}function r(m,p){m.diffuse.value.copy(p.color),m.opacity.value=p.opacity,p.map&&(m.map.value=p.map,e(p.map,m.mapTransform))}function a(m,p){m.dashSize.value=p.dashSize,m.totalSize.value=p.dashSize+p.gapSize,m.scale.value=p.scale}function c(m,p,S,M){m.diffuse.value.copy(p.color),m.opacity.value=p.opacity,m.size.value=p.size*S,m.scale.value=M*.5,p.map&&(m.map.value=p.map,e(p.map,m.uvTransform)),p.alphaMap&&(m.alphaMap.value=p.alphaMap,e(p.alphaMap,m.alphaMapTransform)),p.alphaTest>0&&(m.alphaTest.value=p.alphaTest)}function d(m,p){m.diffuse.value.copy(p.color),m.opacity.value=p.opacity,m.rotation.value=p.rotation,p.map&&(m.map.value=p.map,e(p.map,m.mapTransform)),p.alphaMap&&(m.alphaMap.value=p.alphaMap,e(p.alphaMap,m.alphaMapTransform)),p.alphaTest>0&&(m.alphaTest.value=p.alphaTest)}function l(m,p){m.specular.value.copy(p.specular),m.shininess.value=Math.max(p.shininess,1e-4)}function u(m,p){p.gradientMap&&(m.gradientMap.value=p.gradientMap)}function f(m,p){m.metalness.value=p.metalness,p.metalnessMap&&(m.metalnessMap.value=p.metalnessMap,e(p.metalnessMap,m.metalnessMapTransform)),m.roughness.value=p.roughness,p.roughnessMap&&(m.roughnessMap.value=p.roughnessMap,e(p.roughnessMap,m.roughnessMapTransform)),p.envMap&&(m.envMapIntensity.value=p.envMapIntensity)}function h(m,p,S){m.ior.value=p.ior,p.sheen>0&&(m.sheenColor.value.copy(p.sheenColor).multiplyScalar(p.sheen),m.sheenRoughness.value=p.sheenRoughness,p.sheenColorMap&&(m.sheenColorMap.value=p.sheenColorMap,e(p.sheenColorMap,m.sheenColorMapTransform)),p.sheenRoughnessMap&&(m.sheenRoughnessMap.value=p.sheenRoughnessMap,e(p.sheenRoughnessMap,m.sheenRoughnessMapTransform))),p.clearcoat>0&&(m.clearcoat.value=p.clearcoat,m.clearcoatRoughness.value=p.clearcoatRoughness,p.clearcoatMap&&(m.clearcoatMap.value=p.clearcoatMap,e(p.clearcoatMap,m.clearcoatMapTransform)),p.clearcoatRoughnessMap&&(m.clearcoatRoughnessMap.value=p.clearcoatRoughnessMap,e(p.clearcoatRoughnessMap,m.clearcoatRoughnessMapTransform)),p.clearcoatNormalMap&&(m.clearcoatNormalMap.value=p.clearcoatNormalMap,e(p.clearcoatNormalMap,m.clearcoatNormalMapTransform),m.clearcoatNormalScale.value.copy(p.clearcoatNormalScale),p.side===cn&&m.clearcoatNormalScale.value.negate())),p.dispersion>0&&(m.dispersion.value=p.dispersion),p.iridescence>0&&(m.iridescence.value=p.iridescence,m.iridescenceIOR.value=p.iridescenceIOR,m.iridescenceThicknessMinimum.value=p.iridescenceThicknessRange[0],m.iridescenceThicknessMaximum.value=p.iridescenceThicknessRange[1],p.iridescenceMap&&(m.iridescenceMap.value=p.iridescenceMap,e(p.iridescenceMap,m.iridescenceMapTransform)),p.iridescenceThicknessMap&&(m.iridescenceThicknessMap.value=p.iridescenceThicknessMap,e(p.iridescenceThicknessMap,m.iridescenceThicknessMapTransform))),p.transmission>0&&(m.transmission.value=p.transmission,m.transmissionSamplerMap.value=S.texture,m.transmissionSamplerSize.value.set(S.width,S.height),p.transmissionMap&&(m.transmissionMap.value=p.transmissionMap,e(p.transmissionMap,m.transmissionMapTransform)),m.thickness.value=p.thickness,p.thicknessMap&&(m.thicknessMap.value=p.thicknessMap,e(p.thicknessMap,m.thicknessMapTransform)),m.attenuationDistance.value=p.attenuationDistance,m.attenuationColor.value.copy(p.attenuationColor)),p.anisotropy>0&&(m.anisotropyVector.value.set(p.anisotropy*Math.cos(p.anisotropyRotation),p.anisotropy*Math.sin(p.anisotropyRotation)),p.anisotropyMap&&(m.anisotropyMap.value=p.anisotropyMap,e(p.anisotropyMap,m.anisotropyMapTransform))),m.specularIntensity.value=p.specularIntensity,m.specularColor.value.copy(p.specularColor),p.specularColorMap&&(m.specularColorMap.value=p.specularColorMap,e(p.specularColorMap,m.specularColorMapTransform)),p.specularIntensityMap&&(m.specularIntensityMap.value=p.specularIntensityMap,e(p.specularIntensityMap,m.specularIntensityMapTransform))}function g(m,p){p.matcap&&(m.matcap.value=p.matcap)}function v(m,p){const S=t.get(p).light;m.referencePosition.value.setFromMatrixPosition(S.matrixWorld),m.nearDistance.value=S.shadow.camera.near,m.farDistance.value=S.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:o}}function pg(i,t,e,n){let o={},s={},r=[];const a=i.getParameter(i.MAX_UNIFORM_BUFFER_BINDINGS);function c(S,M){const x=M.program;n.uniformBlockBinding(S,x)}function d(S,M){let x=o[S.id];x===void 0&&(g(S),x=l(S),o[S.id]=x,S.addEventListener("dispose",m));const T=M.program;n.updateUBOMapping(S,T);const y=t.render.frame;s[S.id]!==y&&(f(S),s[S.id]=y)}function l(S){const M=u();S.__bindingPointIndex=M;const x=i.createBuffer(),T=S.__size,y=S.usage;return i.bindBuffer(i.UNIFORM_BUFFER,x),i.bufferData(i.UNIFORM_BUFFER,T,y),i.bindBuffer(i.UNIFORM_BUFFER,null),i.bindBufferBase(i.UNIFORM_BUFFER,M,x),x}function u(){for(let S=0;S<a;S++)if(r.indexOf(S)===-1)return r.push(S),S;return console.error("THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function f(S){const M=o[S.id],x=S.uniforms,T=S.__cache;i.bindBuffer(i.UNIFORM_BUFFER,M);for(let y=0,E=x.length;y<E;y++){const R=Array.isArray(x[y])?x[y]:[x[y]];for(let b=0,_=R.length;b<_;b++){const w=R[b];if(h(w,y,b,T)===!0){const D=w.__offset,L=Array.isArray(w.value)?w.value:[w.value];let O=0;for(let X=0;X<L.length;X++){const B=L[X],H=v(B);typeof B=="number"||typeof B=="boolean"?(w.__data[0]=B,i.bufferSubData(i.UNIFORM_BUFFER,D+O,w.__data)):B.isMatrix3?(w.__data[0]=B.elements[0],w.__data[1]=B.elements[1],w.__data[2]=B.elements[2],w.__data[3]=0,w.__data[4]=B.elements[3],w.__data[5]=B.elements[4],w.__data[6]=B.elements[5],w.__data[7]=0,w.__data[8]=B.elements[6],w.__data[9]=B.elements[7],w.__data[10]=B.elements[8],w.__data[11]=0):(B.toArray(w.__data,O),O+=H.storage/Float32Array.BYTES_PER_ELEMENT)}i.bufferSubData(i.UNIFORM_BUFFER,D,w.__data)}}}i.bindBuffer(i.UNIFORM_BUFFER,null)}function h(S,M,x,T){const y=S.value,E=M+"_"+x;if(T[E]===void 0)return typeof y=="number"||typeof y=="boolean"?T[E]=y:T[E]=y.clone(),!0;{const R=T[E];if(typeof y=="number"||typeof y=="boolean"){if(R!==y)return T[E]=y,!0}else if(R.equals(y)===!1)return R.copy(y),!0}return!1}function g(S){const M=S.uniforms;let x=0;const T=16;for(let E=0,R=M.length;E<R;E++){const b=Array.isArray(M[E])?M[E]:[M[E]];for(let _=0,w=b.length;_<w;_++){const D=b[_],L=Array.isArray(D.value)?D.value:[D.value];for(let O=0,X=L.length;O<X;O++){const B=L[O],H=v(B),N=x%T,V=N%H.boundary,Y=N+V;x+=V,Y!==0&&T-Y<H.storage&&(x+=T-Y),D.__data=new Float32Array(H.storage/Float32Array.BYTES_PER_ELEMENT),D.__offset=x,x+=H.storage}}}const y=x%T;return y>0&&(x+=T-y),S.__size=x,S.__cache={},this}function v(S){const M={boundary:0,storage:0};return typeof S=="number"||typeof S=="boolean"?(M.boundary=4,M.storage=4):S.isVector2?(M.boundary=8,M.storage=8):S.isVector3||S.isColor?(M.boundary=16,M.storage=12):S.isVector4?(M.boundary=16,M.storage=16):S.isMatrix3?(M.boundary=48,M.storage=48):S.isMatrix4?(M.boundary=64,M.storage=64):S.isTexture?console.warn("THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group."):console.warn("THREE.WebGLRenderer: Unsupported uniform value type.",S),M}function m(S){const M=S.target;M.removeEventListener("dispose",m);const x=r.indexOf(M.__bindingPointIndex);r.splice(x,1),i.deleteBuffer(o[M.id]),delete o[M.id],delete s[M.id]}function p(){for(const S in o)i.deleteBuffer(o[S]);r=[],o={},s={}}return{bind:c,update:d,dispose:p}}class mg{constructor(t={}){const{canvas:e=Rd(),context:n=null,depth:o=!0,stencil:s=!1,alpha:r=!1,antialias:a=!1,premultipliedAlpha:c=!0,preserveDrawingBuffer:d=!1,powerPreference:l="default",failIfMajorPerformanceCaveat:u=!1,reverseDepthBuffer:f=!1}=t;this.isWebGLRenderer=!0;let h;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");h=n.getContextAttributes().alpha}else h=r;const g=new Uint32Array(4),v=new Int32Array(4);let m=null,p=null;const S=[],M=[];this.domElement=e,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this._outputColorSpace=te,this.toneMapping=An,this.toneMappingExposure=1;const x=this;let T=!1,y=0,E=0,R=null,b=-1,_=null;const w=new be,D=new be;let L=null;const O=new Kt(0);let X=0,B=e.width,H=e.height,N=1,V=null,Y=null;const Q=new be(0,0,B,H),j=new be(0,0,B,H);let nt=!1;const A=new nc;let F=!1,k=!1;this.transmissionResolutionScale=1;const W=new Vt,q=new Vt,$=new C,K=new be,yt={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0};let wt=!1;function vt(){return R===null?N:1}let G=n;function St(U,it){return e.getContext(U,it)}try{const U={alpha:!0,depth:o,stencil:s,antialias:a,premultipliedAlpha:c,preserveDrawingBuffer:d,powerPreference:l,failIfMajorPerformanceCaveat:u};if("setAttribute"in e&&e.setAttribute("data-engine",`three.js r${Wa}`),e.addEventListener("webglcontextlost",rt,!1),e.addEventListener("webglcontextrestored",ft,!1),e.addEventListener("webglcontextcreationerror",mt,!1),G===null){const it="webgl2";if(G=St(it,U),G===null)throw St(it)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}}catch(U){throw console.error("THREE.WebGLRenderer: "+U.message),U}let lt,Et,bt,Nt,Mt,I,P,J,at,dt,st,Dt,Tt,Ct,kt,xt,Bt,ct,gt,pt,Pt,At,_t,z;function tt(){lt=new Ep(G),lt.init(),At=new ag(G,lt),Et=new xp(G,lt,t,At),bt=new sg(G,lt),Et.reverseDepthBuffer&&f&&bt.buffers.depth.setReversed(!0),Nt=new Rp(G),Mt=new qm,I=new rg(G,lt,bt,Mt,Et,At,Nt),P=new Mp(x),J=new bp(x),at=new Nf(G),_t=new gp(G,at),dt=new Tp(G,at,Nt,_t),st=new Pp(G,dt,at,Nt),gt=new Cp(G,Et,I),xt=new _p(Mt),Dt=new Xm(x,P,J,lt,Et,_t,xt),Tt=new hg(x,Mt),Ct=new $m,kt=new tg(lt),ct=new mp(x,P,J,bt,st,h,c),Bt=new ig(x,st,Et),z=new pg(G,Nt,Et,bt),pt=new vp(G,lt,Nt),Pt=new Ap(G,lt,Nt),Nt.programs=Dt.programs,x.capabilities=Et,x.extensions=lt,x.properties=Mt,x.renderLists=Ct,x.shadowMap=Bt,x.state=bt,x.info=Nt}tt();const Z=new dg(x,G);this.xr=Z,this.getContext=function(){return G},this.getContextAttributes=function(){return G.getContextAttributes()},this.forceContextLoss=function(){const U=lt.get("WEBGL_lose_context");U&&U.loseContext()},this.forceContextRestore=function(){const U=lt.get("WEBGL_lose_context");U&&U.restoreContext()},this.getPixelRatio=function(){return N},this.setPixelRatio=function(U){U!==void 0&&(N=U,this.setSize(B,H,!1))},this.getSize=function(U){return U.set(B,H)},this.setSize=function(U,it,ut=!0){if(Z.isPresenting){console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting.");return}B=U,H=it,e.width=Math.floor(U*N),e.height=Math.floor(it*N),ut===!0&&(e.style.width=U+"px",e.style.height=it+"px"),this.setViewport(0,0,U,it)},this.getDrawingBufferSize=function(U){return U.set(B*N,H*N).floor()},this.setDrawingBufferSize=function(U,it,ut){B=U,H=it,N=ut,e.width=Math.floor(U*ut),e.height=Math.floor(it*ut),this.setViewport(0,0,U,it)},this.getCurrentViewport=function(U){return U.copy(w)},this.getViewport=function(U){return U.copy(Q)},this.setViewport=function(U,it,ut,ht){U.isVector4?Q.set(U.x,U.y,U.z,U.w):Q.set(U,it,ut,ht),bt.viewport(w.copy(Q).multiplyScalar(N).round())},this.getScissor=function(U){return U.copy(j)},this.setScissor=function(U,it,ut,ht){U.isVector4?j.set(U.x,U.y,U.z,U.w):j.set(U,it,ut,ht),bt.scissor(D.copy(j).multiplyScalar(N).round())},this.getScissorTest=function(){return nt},this.setScissorTest=function(U){bt.setScissorTest(nt=U)},this.setOpaqueSort=function(U){V=U},this.setTransparentSort=function(U){Y=U},this.getClearColor=function(U){return U.copy(ct.getClearColor())},this.setClearColor=function(){ct.setClearColor(...arguments)},this.getClearAlpha=function(){return ct.getClearAlpha()},this.setClearAlpha=function(){ct.setClearAlpha(...arguments)},this.clear=function(U=!0,it=!0,ut=!0){let ht=0;if(U){let ot=!1;if(R!==null){const Ft=R.texture.format;ot=Ft===Ja||Ft===Ka||Ft===Za}if(ot){const Ft=R.texture.type,Ht=Ft===Jn||Ft===Hi||Ft===ts||Ft===wo||Ft===qa||Ft===Ya,Wt=ct.getClearColor(),qt=ct.getClearAlpha(),se=Wt.r,re=Wt.g,Jt=Wt.b;Ht?(g[0]=se,g[1]=re,g[2]=Jt,g[3]=qt,G.clearBufferuiv(G.COLOR,0,g)):(v[0]=se,v[1]=re,v[2]=Jt,v[3]=qt,G.clearBufferiv(G.COLOR,0,v))}else ht|=G.COLOR_BUFFER_BIT}it&&(ht|=G.DEPTH_BUFFER_BIT),ut&&(ht|=G.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),G.clear(ht)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){e.removeEventListener("webglcontextlost",rt,!1),e.removeEventListener("webglcontextrestored",ft,!1),e.removeEventListener("webglcontextcreationerror",mt,!1),ct.dispose(),Ct.dispose(),kt.dispose(),Mt.dispose(),P.dispose(),J.dispose(),st.dispose(),_t.dispose(),z.dispose(),Dt.dispose(),Z.dispose(),Z.removeEventListener("sessionstart",Ce),Z.removeEventListener("sessionend",Ke),Ye.stop()};function rt(U){U.preventDefault(),console.log("THREE.WebGLRenderer: Context Lost."),T=!0}function ft(){console.log("THREE.WebGLRenderer: Context Restored."),T=!1;const U=Nt.autoReset,it=Bt.enabled,ut=Bt.autoUpdate,ht=Bt.needsUpdate,ot=Bt.type;tt(),Nt.autoReset=U,Bt.enabled=it,Bt.autoUpdate=ut,Bt.needsUpdate=ht,Bt.type=ot}function mt(U){console.error("THREE.WebGLRenderer: A WebGL context could not be created. Reason: ",U.statusMessage)}function It(U){const it=U.target;it.removeEventListener("dispose",It),Gt(it)}function Gt(U){ne(U),Mt.remove(U)}function ne(U){const it=Mt.get(U).programs;it!==void 0&&(it.forEach(function(ut){Dt.releaseProgram(ut)}),U.isShaderMaterial&&Dt.releaseShaderCache(U))}this.renderBufferDirect=function(U,it,ut,ht,ot,Ft){it===null&&(it=yt);const Ht=ot.isMesh&&ot.matrixWorld.determinant()<0,Wt=mi(U,it,ut,ht,ot);bt.setMaterial(ht,Ht);let qt=ut.index,se=1;if(ht.wireframe===!0){if(qt=dt.getWireframeAttribute(ut),qt===void 0)return;se=2}const re=ut.drawRange,Jt=ut.attributes.position;let ge=re.start*se,ye=(re.start+re.count)*se;Ft!==null&&(ge=Math.max(ge,Ft.start*se),ye=Math.min(ye,(Ft.start+Ft.count)*se)),qt!==null?(ge=Math.max(ge,0),ye=Math.min(ye,qt.count)):Jt!=null&&(ge=Math.max(ge,0),ye=Math.min(ye,Jt.count));const ke=ye-ge;if(ke<0||ke===1/0)return;_t.setup(ot,ht,Wt,ut,qt);let Ue,xe=pt;if(qt!==null&&(Ue=at.get(qt),xe=Pt,xe.setIndex(Ue)),ot.isMesh)ht.wireframe===!0?(bt.setLineWidth(ht.wireframeLinewidth*vt()),xe.setMode(G.LINES)):xe.setMode(G.TRIANGLES);else if(ot.isLine){let jt=ht.linewidth;jt===void 0&&(jt=1),bt.setLineWidth(jt*vt()),ot.isLineSegments?xe.setMode(G.LINES):ot.isLineLoop?xe.setMode(G.LINE_LOOP):xe.setMode(G.LINE_STRIP)}else ot.isPoints?xe.setMode(G.POINTS):ot.isSprite&&xe.setMode(G.TRIANGLES);if(ot.isBatchedMesh)if(ot._multiDrawInstances!==null)Ui("THREE.WebGLRenderer: renderMultiDrawInstances has been deprecated and will be removed in r184. Append to renderMultiDraw arguments and use indirection."),xe.renderMultiDrawInstances(ot._multiDrawStarts,ot._multiDrawCounts,ot._multiDrawCount,ot._multiDrawInstances);else if(lt.get("WEBGL_multi_draw"))xe.renderMultiDraw(ot._multiDrawStarts,ot._multiDrawCounts,ot._multiDrawCount);else{const jt=ot._multiDrawStarts,Je=ot._multiDrawCounts,we=ot._multiDrawCount,On=qt?at.get(qt).bytesPerElement:1,Xi=Mt.get(ht).currentProgram.getUniforms();for(let wn=0;wn<we;wn++)Xi.setValue(G,"_gl_DrawID",wn),xe.render(jt[wn]/On,Je[wn])}else if(ot.isInstancedMesh)xe.renderInstances(ge,ke,ot.count);else if(ut.isInstancedBufferGeometry){const jt=ut._maxInstanceCount!==void 0?ut._maxInstanceCount:1/0,Je=Math.min(ut.instanceCount,jt);xe.renderInstances(ge,ke,Je)}else xe.render(ge,ke)};function Xt(U,it,ut){U.transparent===!0&&U.side===sn&&U.forceSinglePass===!1?(U.side=cn,U.needsUpdate=!0,Be(U,it,ut),U.side=hi,U.needsUpdate=!0,Be(U,it,ut),U.side=sn):Be(U,it,ut)}this.compile=function(U,it,ut=null){ut===null&&(ut=U),p=kt.get(ut),p.init(it),M.push(p),ut.traverseVisible(function(ot){ot.isLight&&ot.layers.test(it.layers)&&(p.pushLight(ot),ot.castShadow&&p.pushShadow(ot))}),U!==ut&&U.traverseVisible(function(ot){ot.isLight&&ot.layers.test(it.layers)&&(p.pushLight(ot),ot.castShadow&&p.pushShadow(ot))}),p.setupLights();const ht=new Set;return U.traverse(function(ot){if(!(ot.isMesh||ot.isPoints||ot.isLine||ot.isSprite))return;const Ft=ot.material;if(Ft)if(Array.isArray(Ft))for(let Ht=0;Ht<Ft.length;Ht++){const Wt=Ft[Ht];Xt(Wt,ut,ot),ht.add(Wt)}else Xt(Ft,ut,ot),ht.add(Ft)}),p=M.pop(),ht},this.compileAsync=function(U,it,ut=null){const ht=this.compile(U,it,ut);return new Promise(ot=>{function Ft(){if(ht.forEach(function(Ht){Mt.get(Ht).currentProgram.isReady()&&ht.delete(Ht)}),ht.size===0){ot(U);return}setTimeout(Ft,10)}lt.get("KHR_parallel_shader_compile")!==null?Ft():setTimeout(Ft,10)})};let ue=null;function me(U){ue&&ue(U)}function Ce(){Ye.stop()}function Ke(){Ye.start()}const Ye=new du;Ye.setAnimationLoop(me),typeof self<"u"&&Ye.setContext(self),this.setAnimationLoop=function(U){ue=U,Z.setAnimationLoop(U),U===null?Ye.stop():Ye.start()},Z.addEventListener("sessionstart",Ce),Z.addEventListener("sessionend",Ke),this.render=function(U,it){if(it!==void 0&&it.isCamera!==!0){console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(T===!0)return;if(U.matrixWorldAutoUpdate===!0&&U.updateMatrixWorld(),it.parent===null&&it.matrixWorldAutoUpdate===!0&&it.updateMatrixWorld(),Z.enabled===!0&&Z.isPresenting===!0&&(Z.cameraAutoUpdate===!0&&Z.updateCamera(it),it=Z.getCamera()),U.isScene===!0&&U.onBeforeRender(x,U,it,R),p=kt.get(U,M.length),p.init(it),M.push(p),q.multiplyMatrices(it.projectionMatrix,it.matrixWorldInverse),A.setFromProjectionMatrix(q),k=this.localClippingEnabled,F=xt.init(this.clippingPlanes,k),m=Ct.get(U,S.length),m.init(),S.push(m),Z.enabled===!0&&Z.isPresenting===!0){const Ft=x.xr.getDepthSensingMesh();Ft!==null&&yn(Ft,it,-1/0,x.sortObjects)}yn(U,it,0,x.sortObjects),m.finish(),x.sortObjects===!0&&m.sort(V,Y),wt=Z.enabled===!1||Z.isPresenting===!1||Z.hasDepthSensing()===!1,wt&&ct.addToRenderList(m,U),this.info.render.frame++,F===!0&&xt.beginShadows();const ut=p.state.shadowsArray;Bt.render(ut,U,it),F===!0&&xt.endShadows(),this.info.autoReset===!0&&this.info.reset();const ht=m.opaque,ot=m.transmissive;if(p.setupLights(),it.isArrayCamera){const Ft=it.cameras;if(ot.length>0)for(let Ht=0,Wt=Ft.length;Ht<Wt;Ht++){const qt=Ft[Ht];Bn(ht,ot,U,qt)}wt&&ct.render(U);for(let Ht=0,Wt=Ft.length;Ht<Wt;Ht++){const qt=Ft[Ht];ei(m,U,qt,qt.viewport)}}else ot.length>0&&Bn(ht,ot,U,it),wt&&ct.render(U),ei(m,U,it);R!==null&&E===0&&(I.updateMultisampleRenderTarget(R),I.updateRenderTargetMipmap(R)),U.isScene===!0&&U.onAfterRender(x,U,it),_t.resetDefaultState(),b=-1,_=null,M.pop(),M.length>0?(p=M[M.length-1],F===!0&&xt.setGlobalState(x.clippingPlanes,p.state.camera)):p=null,S.pop(),S.length>0?m=S[S.length-1]:m=null};function yn(U,it,ut,ht){if(U.visible===!1)return;if(U.layers.test(it.layers)){if(U.isGroup)ut=U.renderOrder;else if(U.isLOD)U.autoUpdate===!0&&U.update(it);else if(U.isLight)p.pushLight(U),U.castShadow&&p.pushShadow(U);else if(U.isSprite){if(!U.frustumCulled||A.intersectsSprite(U)){ht&&K.setFromMatrixPosition(U.matrixWorld).applyMatrix4(q);const Ht=st.update(U),Wt=U.material;Wt.visible&&m.push(U,Ht,Wt,ut,K.z,null)}}else if((U.isMesh||U.isLine||U.isPoints)&&(!U.frustumCulled||A.intersectsObject(U))){const Ht=st.update(U),Wt=U.material;if(ht&&(U.boundingSphere!==void 0?(U.boundingSphere===null&&U.computeBoundingSphere(),K.copy(U.boundingSphere.center)):(Ht.boundingSphere===null&&Ht.computeBoundingSphere(),K.copy(Ht.boundingSphere.center)),K.applyMatrix4(U.matrixWorld).applyMatrix4(q)),Array.isArray(Wt)){const qt=Ht.groups;for(let se=0,re=qt.length;se<re;se++){const Jt=qt[se],ge=Wt[Jt.materialIndex];ge&&ge.visible&&m.push(U,Ht,ge,ut,K.z,Jt)}}else Wt.visible&&m.push(U,Ht,Wt,ut,K.z,null)}}const Ft=U.children;for(let Ht=0,Wt=Ft.length;Ht<Wt;Ht++)yn(Ft[Ht],it,ut,ht)}function ei(U,it,ut,ht){const ot=U.opaque,Ft=U.transmissive,Ht=U.transparent;p.setupLightsView(ut),F===!0&&xt.setGlobalState(x.clippingPlanes,ut),ht&&bt.viewport(w.copy(ht)),ot.length>0&&Oe(ot,it,ut),Ft.length>0&&Oe(Ft,it,ut),Ht.length>0&&Oe(Ht,it,ut),bt.buffers.depth.setTest(!0),bt.buffers.depth.setMask(!0),bt.buffers.color.setMask(!0),bt.setPolygonOffset(!1)}function Bn(U,it,ut,ht){if((ut.isScene===!0?ut.overrideMaterial:null)!==null)return;p.state.transmissionRenderTarget[ht.id]===void 0&&(p.state.transmissionRenderTarget[ht.id]=new jn(1,1,{generateMipmaps:!0,type:lt.has("EXT_color_buffer_half_float")||lt.has("EXT_color_buffer_float")?Sn:Jn,minFilter:li,samples:4,stencilBuffer:s,resolveDepthBuffer:!1,resolveStencilBuffer:!1,colorSpace:_e.workingColorSpace}));const Ft=p.state.transmissionRenderTarget[ht.id],Ht=ht.viewport||w;Ft.setSize(Ht.z*x.transmissionResolutionScale,Ht.w*x.transmissionResolutionScale);const Wt=x.getRenderTarget();x.setRenderTarget(Ft),x.getClearColor(O),X=x.getClearAlpha(),X<1&&x.setClearColor(16777215,.5),x.clear(),wt&&ct.render(ut);const qt=x.toneMapping;x.toneMapping=An;const se=ht.viewport;if(ht.viewport!==void 0&&(ht.viewport=void 0),p.setupLightsView(ht),F===!0&&xt.setGlobalState(x.clippingPlanes,ht),Oe(U,ut,ht),I.updateMultisampleRenderTarget(Ft),I.updateRenderTargetMipmap(Ft),lt.has("WEBGL_multisampled_render_to_texture")===!1){let re=!1;for(let Jt=0,ge=it.length;Jt<ge;Jt++){const ye=it[Jt],ke=ye.object,Ue=ye.geometry,xe=ye.material,jt=ye.group;if(xe.side===sn&&ke.layers.test(ht.layers)){const Je=xe.side;xe.side=cn,xe.needsUpdate=!0,Rn(ke,ut,ht,Ue,xe,jt),xe.side=Je,xe.needsUpdate=!0,re=!0}}re===!0&&(I.updateMultisampleRenderTarget(Ft),I.updateRenderTargetMipmap(Ft))}x.setRenderTarget(Wt),x.setClearColor(O,X),se!==void 0&&(ht.viewport=se),x.toneMapping=qt}function Oe(U,it,ut){const ht=it.isScene===!0?it.overrideMaterial:null;for(let ot=0,Ft=U.length;ot<Ft;ot++){const Ht=U[ot],Wt=Ht.object,qt=Ht.geometry,se=ht===null?Ht.material:ht,re=Ht.group;Wt.layers.test(ut.layers)&&Rn(Wt,it,ut,qt,se,re)}}function Rn(U,it,ut,ht,ot,Ft){U.onBeforeRender(x,it,ut,ht,ot,Ft),U.modelViewMatrix.multiplyMatrices(ut.matrixWorldInverse,U.matrixWorld),U.normalMatrix.getNormalMatrix(U.modelViewMatrix),ot.onBeforeRender(x,it,ut,ht,U,Ft),ot.transparent===!0&&ot.side===sn&&ot.forceSinglePass===!1?(ot.side=cn,ot.needsUpdate=!0,x.renderBufferDirect(ut,it,ht,ot,U,Ft),ot.side=hi,ot.needsUpdate=!0,x.renderBufferDirect(ut,it,ht,ot,U,Ft),ot.side=sn):x.renderBufferDirect(ut,it,ht,ot,U,Ft),U.onAfterRender(x,it,ut,ht,ot,Ft)}function Be(U,it,ut){it.isScene!==!0&&(it=yt);const ht=Mt.get(U),ot=p.state.lights,Ft=p.state.shadowsArray,Ht=ot.state.version,Wt=Dt.getParameters(U,ot.state,Ft,it,ut),qt=Dt.getProgramCacheKey(Wt);let se=ht.programs;ht.environment=U.isMeshStandardMaterial?it.environment:null,ht.fog=it.fog,ht.envMap=(U.isMeshStandardMaterial?J:P).get(U.envMap||ht.environment),ht.envMapRotation=ht.environment!==null&&U.envMap===null?it.environmentRotation:U.envMapRotation,se===void 0&&(U.addEventListener("dispose",It),se=new Map,ht.programs=se);let re=se.get(qt);if(re!==void 0){if(ht.currentProgram===re&&ht.lightsStateVersion===Ht)return Qe(U,Wt),re}else Wt.uniforms=Dt.getUniforms(U),U.onBeforeCompile(Wt,x),re=Dt.acquireProgram(Wt,qt),se.set(qt,re),ht.uniforms=Wt.uniforms;const Jt=ht.uniforms;return(!U.isShaderMaterial&&!U.isRawShaderMaterial||U.clipping===!0)&&(Jt.clippingPlanes=xt.uniform),Qe(U,Wt),ht.needsLights=ur(U),ht.lightsStateVersion=Ht,ht.needsLights&&(Jt.ambientLightColor.value=ot.state.ambient,Jt.lightProbe.value=ot.state.probe,Jt.directionalLights.value=ot.state.directional,Jt.directionalLightShadows.value=ot.state.directionalShadow,Jt.spotLights.value=ot.state.spot,Jt.spotLightShadows.value=ot.state.spotShadow,Jt.rectAreaLights.value=ot.state.rectArea,Jt.ltc_1.value=ot.state.rectAreaLTC1,Jt.ltc_2.value=ot.state.rectAreaLTC2,Jt.pointLights.value=ot.state.point,Jt.pointLightShadows.value=ot.state.pointShadow,Jt.hemisphereLights.value=ot.state.hemi,Jt.directionalShadowMap.value=ot.state.directionalShadowMap,Jt.directionalShadowMatrix.value=ot.state.directionalShadowMatrix,Jt.spotShadowMap.value=ot.state.spotShadowMap,Jt.spotLightMatrix.value=ot.state.spotLightMatrix,Jt.spotLightMap.value=ot.state.spotLightMap,Jt.pointShadowMap.value=ot.state.pointShadowMap,Jt.pointShadowMatrix.value=ot.state.pointShadowMatrix),ht.currentProgram=re,ht.uniformsList=null,re}function je(U){if(U.uniformsList===null){const it=U.currentProgram.getUniforms();U.uniformsList=Ws.seqWithValue(it.seq,U.uniforms)}return U.uniformsList}function Qe(U,it){const ut=Mt.get(U);ut.outputColorSpace=it.outputColorSpace,ut.batching=it.batching,ut.batchingColor=it.batchingColor,ut.instancing=it.instancing,ut.instancingColor=it.instancingColor,ut.instancingMorph=it.instancingMorph,ut.skinning=it.skinning,ut.morphTargets=it.morphTargets,ut.morphNormals=it.morphNormals,ut.morphColors=it.morphColors,ut.morphTargetsCount=it.morphTargetsCount,ut.numClippingPlanes=it.numClippingPlanes,ut.numIntersection=it.numClipIntersection,ut.vertexAlphas=it.vertexAlphas,ut.vertexTangents=it.vertexTangents,ut.toneMapping=it.toneMapping}function mi(U,it,ut,ht,ot){it.isScene!==!0&&(it=yt),I.resetTextureUnits();const Ft=it.fog,Ht=ht.isMeshStandardMaterial?it.environment:null,Wt=R===null?x.outputColorSpace:R.isXRRenderTarget===!0?R.texture.colorSpace:Un,qt=(ht.isMeshStandardMaterial?J:P).get(ht.envMap||Ht),se=ht.vertexColors===!0&&!!ut.attributes.color&&ut.attributes.color.itemSize===4,re=!!ut.attributes.tangent&&(!!ht.normalMap||ht.anisotropy>0),Jt=!!ut.morphAttributes.position,ge=!!ut.morphAttributes.normal,ye=!!ut.morphAttributes.color;let ke=An;ht.toneMapped&&(R===null||R.isXRRenderTarget===!0)&&(ke=x.toneMapping);const Ue=ut.morphAttributes.position||ut.morphAttributes.normal||ut.morphAttributes.color,xe=Ue!==void 0?Ue.length:0,jt=Mt.get(ht),Je=p.state.lights;if(F===!0&&(k===!0||U!==_)){const dn=U===_&&ht.id===b;xt.setState(ht,U,dn)}let we=!1;ht.version===jt.__version?(jt.needsLights&&jt.lightsStateVersion!==Je.state.version||jt.outputColorSpace!==Wt||ot.isBatchedMesh&&jt.batching===!1||!ot.isBatchedMesh&&jt.batching===!0||ot.isBatchedMesh&&jt.batchingColor===!0&&ot.colorTexture===null||ot.isBatchedMesh&&jt.batchingColor===!1&&ot.colorTexture!==null||ot.isInstancedMesh&&jt.instancing===!1||!ot.isInstancedMesh&&jt.instancing===!0||ot.isSkinnedMesh&&jt.skinning===!1||!ot.isSkinnedMesh&&jt.skinning===!0||ot.isInstancedMesh&&jt.instancingColor===!0&&ot.instanceColor===null||ot.isInstancedMesh&&jt.instancingColor===!1&&ot.instanceColor!==null||ot.isInstancedMesh&&jt.instancingMorph===!0&&ot.morphTexture===null||ot.isInstancedMesh&&jt.instancingMorph===!1&&ot.morphTexture!==null||jt.envMap!==qt||ht.fog===!0&&jt.fog!==Ft||jt.numClippingPlanes!==void 0&&(jt.numClippingPlanes!==xt.numPlanes||jt.numIntersection!==xt.numIntersection)||jt.vertexAlphas!==se||jt.vertexTangents!==re||jt.morphTargets!==Jt||jt.morphNormals!==ge||jt.morphColors!==ye||jt.toneMapping!==ke||jt.morphTargetsCount!==xe)&&(we=!0):(we=!0,jt.__version=ht.version);let On=jt.currentProgram;we===!0&&(On=Be(ht,it,ot));let Xi=!1,wn=!1,Do=!1;const Le=On.getUniforms(),Cn=jt.uniforms;if(bt.useProgram(On.program)&&(Xi=!0,wn=!0,Do=!0),ht.id!==b&&(b=ht.id,wn=!0),Xi||_!==U){bt.buffers.depth.getReversed()?(W.copy(U.projectionMatrix),Pd(W),Ld(W),Le.setValue(G,"projectionMatrix",W)):Le.setValue(G,"projectionMatrix",U.projectionMatrix),Le.setValue(G,"viewMatrix",U.matrixWorldInverse);const gn=Le.map.cameraPosition;gn!==void 0&&gn.setValue(G,$.setFromMatrixPosition(U.matrixWorld)),Et.logarithmicDepthBuffer&&Le.setValue(G,"logDepthBufFC",2/(Math.log(U.far+1)/Math.LN2)),(ht.isMeshPhongMaterial||ht.isMeshToonMaterial||ht.isMeshLambertMaterial||ht.isMeshBasicMaterial||ht.isMeshStandardMaterial||ht.isShaderMaterial)&&Le.setValue(G,"isOrthographic",U.isOrthographicCamera===!0),_!==U&&(_=U,wn=!0,Do=!0)}if(ot.isSkinnedMesh){Le.setOptional(G,ot,"bindMatrix"),Le.setOptional(G,ot,"bindMatrixInverse");const dn=ot.skeleton;dn&&(dn.boneTexture===null&&dn.computeBoneTexture(),Le.setValue(G,"boneTexture",dn.boneTexture,I))}ot.isBatchedMesh&&(Le.setOptional(G,ot,"batchingTexture"),Le.setValue(G,"batchingTexture",ot._matricesTexture,I),Le.setOptional(G,ot,"batchingIdTexture"),Le.setValue(G,"batchingIdTexture",ot._indirectTexture,I),Le.setOptional(G,ot,"batchingColorTexture"),ot._colorsTexture!==null&&Le.setValue(G,"batchingColorTexture",ot._colorsTexture,I));const Pn=ut.morphAttributes;if((Pn.position!==void 0||Pn.normal!==void 0||Pn.color!==void 0)&&gt.update(ot,ut,On),(wn||jt.receiveShadow!==ot.receiveShadow)&&(jt.receiveShadow=ot.receiveShadow,Le.setValue(G,"receiveShadow",ot.receiveShadow)),ht.isMeshGouraudMaterial&&ht.envMap!==null&&(Cn.envMap.value=qt,Cn.flipEnvMap.value=qt.isCubeTexture&&qt.isRenderTargetTexture===!1?-1:1),ht.isMeshStandardMaterial&&ht.envMap===null&&it.environment!==null&&(Cn.envMapIntensity.value=it.environmentIntensity),wn&&(Le.setValue(G,"toneMappingExposure",x.toneMappingExposure),jt.needsLights&&qn(Cn,Do),Ft&&ht.fog===!0&&Tt.refreshFogUniforms(Cn,Ft),Tt.refreshMaterialUniforms(Cn,ht,N,H,p.state.transmissionRenderTarget[U.id]),Ws.upload(G,je(jt),Cn,I)),ht.isShaderMaterial&&ht.uniformsNeedUpdate===!0&&(Ws.upload(G,je(jt),Cn,I),ht.uniformsNeedUpdate=!1),ht.isSpriteMaterial&&Le.setValue(G,"center",ot.center),Le.setValue(G,"modelViewMatrix",ot.modelViewMatrix),Le.setValue(G,"normalMatrix",ot.normalMatrix),Le.setValue(G,"modelMatrix",ot.matrixWorld),ht.isShaderMaterial||ht.isRawShaderMaterial){const dn=ht.uniformsGroups;for(let gn=0,dr=dn.length;gn<dr;gn++){const Ti=dn[gn];z.update(Ti,On),z.bind(Ti,On)}}return On}function qn(U,it){U.ambientLightColor.needsUpdate=it,U.lightProbe.needsUpdate=it,U.directionalLights.needsUpdate=it,U.directionalLightShadows.needsUpdate=it,U.pointLights.needsUpdate=it,U.pointLightShadows.needsUpdate=it,U.spotLights.needsUpdate=it,U.spotLightShadows.needsUpdate=it,U.rectAreaLights.needsUpdate=it,U.hemisphereLights.needsUpdate=it}function ur(U){return U.isMeshLambertMaterial||U.isMeshToonMaterial||U.isMeshPhongMaterial||U.isMeshStandardMaterial||U.isShadowMaterial||U.isShaderMaterial&&U.lights===!0}this.getActiveCubeFace=function(){return y},this.getActiveMipmapLevel=function(){return E},this.getRenderTarget=function(){return R},this.setRenderTargetTextures=function(U,it,ut){Mt.get(U.texture).__webglTexture=it,Mt.get(U.depthTexture).__webglTexture=ut;const ht=Mt.get(U);ht.__hasExternalTextures=!0,ht.__autoAllocateDepthBuffer=ut===void 0,ht.__autoAllocateDepthBuffer||lt.has("WEBGL_multisampled_render_to_texture")===!0&&(console.warn("THREE.WebGLRenderer: Render-to-texture extension was disabled because an external texture was provided"),ht.__useRenderToTexture=!1)},this.setRenderTargetFramebuffer=function(U,it){const ut=Mt.get(U);ut.__webglFramebuffer=it,ut.__useDefaultFramebuffer=it===void 0};const Eu=G.createFramebuffer();this.setRenderTarget=function(U,it=0,ut=0){R=U,y=it,E=ut;let ht=!0,ot=null,Ft=!1,Ht=!1;if(U){const qt=Mt.get(U);if(qt.__useDefaultFramebuffer!==void 0)bt.bindFramebuffer(G.FRAMEBUFFER,null),ht=!1;else if(qt.__webglFramebuffer===void 0)I.setupRenderTarget(U);else if(qt.__hasExternalTextures)I.rebindTextures(U,Mt.get(U.texture).__webglTexture,Mt.get(U.depthTexture).__webglTexture);else if(U.depthBuffer){const Jt=U.depthTexture;if(qt.__boundDepthTexture!==Jt){if(Jt!==null&&Mt.has(Jt)&&(U.width!==Jt.image.width||U.height!==Jt.image.height))throw new Error("WebGLRenderTarget: Attached DepthTexture is initialized to the incorrect size.");I.setupDepthRenderbuffer(U)}}const se=U.texture;(se.isData3DTexture||se.isDataArrayTexture||se.isCompressedArrayTexture)&&(Ht=!0);const re=Mt.get(U).__webglFramebuffer;U.isWebGLCubeRenderTarget?(Array.isArray(re[it])?ot=re[it][ut]:ot=re[it],Ft=!0):U.samples>0&&I.useMultisampledRTT(U)===!1?ot=Mt.get(U).__webglMultisampledFramebuffer:Array.isArray(re)?ot=re[ut]:ot=re,w.copy(U.viewport),D.copy(U.scissor),L=U.scissorTest}else w.copy(Q).multiplyScalar(N).floor(),D.copy(j).multiplyScalar(N).floor(),L=nt;if(ut!==0&&(ot=Eu),bt.bindFramebuffer(G.FRAMEBUFFER,ot)&&ht&&bt.drawBuffers(U,ot),bt.viewport(w),bt.scissor(D),bt.setScissorTest(L),Ft){const qt=Mt.get(U.texture);G.framebufferTexture2D(G.FRAMEBUFFER,G.COLOR_ATTACHMENT0,G.TEXTURE_CUBE_MAP_POSITIVE_X+it,qt.__webglTexture,ut)}else if(Ht){const qt=Mt.get(U.texture),se=it;G.framebufferTextureLayer(G.FRAMEBUFFER,G.COLOR_ATTACHMENT0,qt.__webglTexture,ut,se)}else if(U!==null&&ut!==0){const qt=Mt.get(U.texture);G.framebufferTexture2D(G.FRAMEBUFFER,G.COLOR_ATTACHMENT0,G.TEXTURE_2D,qt.__webglTexture,ut)}b=-1},this.readRenderTargetPixels=function(U,it,ut,ht,ot,Ft,Ht){if(!(U&&U.isWebGLRenderTarget)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Wt=Mt.get(U).__webglFramebuffer;if(U.isWebGLCubeRenderTarget&&Ht!==void 0&&(Wt=Wt[Ht]),Wt){bt.bindFramebuffer(G.FRAMEBUFFER,Wt);try{const qt=U.texture,se=qt.format,re=qt.type;if(!Et.textureFormatReadable(se)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(!Et.textureTypeReadable(re)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}it>=0&&it<=U.width-ht&&ut>=0&&ut<=U.height-ot&&G.readPixels(it,ut,ht,ot,At.convert(se),At.convert(re),Ft)}finally{const qt=R!==null?Mt.get(R).__webglFramebuffer:null;bt.bindFramebuffer(G.FRAMEBUFFER,qt)}}},this.readRenderTargetPixelsAsync=async function(U,it,ut,ht,ot,Ft,Ht){if(!(U&&U.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let Wt=Mt.get(U).__webglFramebuffer;if(U.isWebGLCubeRenderTarget&&Ht!==void 0&&(Wt=Wt[Ht]),Wt){const qt=U.texture,se=qt.format,re=qt.type;if(!Et.textureFormatReadable(se))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(!Et.textureTypeReadable(re))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");if(it>=0&&it<=U.width-ht&&ut>=0&&ut<=U.height-ot){bt.bindFramebuffer(G.FRAMEBUFFER,Wt);const Jt=G.createBuffer();G.bindBuffer(G.PIXEL_PACK_BUFFER,Jt),G.bufferData(G.PIXEL_PACK_BUFFER,Ft.byteLength,G.STREAM_READ),G.readPixels(it,ut,ht,ot,At.convert(se),At.convert(re),0);const ge=R!==null?Mt.get(R).__webglFramebuffer:null;bt.bindFramebuffer(G.FRAMEBUFFER,ge);const ye=G.fenceSync(G.SYNC_GPU_COMMANDS_COMPLETE,0);return G.flush(),await Cd(G,ye,4),G.bindBuffer(G.PIXEL_PACK_BUFFER,Jt),G.getBufferSubData(G.PIXEL_PACK_BUFFER,0,Ft),G.deleteBuffer(Jt),G.deleteSync(ye),Ft}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")}},this.copyFramebufferToTexture=function(U,it=null,ut=0){U.isTexture!==!0&&(Ui("WebGLRenderer: copyFramebufferToTexture function signature has changed."),it=arguments[0]||null,U=arguments[1]);const ht=Math.pow(2,-ut),ot=Math.floor(U.image.width*ht),Ft=Math.floor(U.image.height*ht),Ht=it!==null?it.x:0,Wt=it!==null?it.y:0;I.setTexture2D(U,0),G.copyTexSubImage2D(G.TEXTURE_2D,ut,0,0,Ht,Wt,ot,Ft),bt.unbindTexture()};const Tu=G.createFramebuffer(),Au=G.createFramebuffer();this.copyTextureToTexture=function(U,it,ut=null,ht=null,ot=0,Ft=null){U.isTexture!==!0&&(Ui("WebGLRenderer: copyTextureToTexture function signature has changed."),ht=arguments[0]||null,U=arguments[1],it=arguments[2],Ft=arguments[3]||0,ut=null),Ft===null&&(ot!==0?(Ui("WebGLRenderer: copyTextureToTexture function signature has changed to support src and dst mipmap levels."),Ft=ot,ot=0):Ft=0);let Ht,Wt,qt,se,re,Jt,ge,ye,ke;const Ue=U.isCompressedTexture?U.mipmaps[Ft]:U.image;if(ut!==null)Ht=ut.max.x-ut.min.x,Wt=ut.max.y-ut.min.y,qt=ut.isBox3?ut.max.z-ut.min.z:1,se=ut.min.x,re=ut.min.y,Jt=ut.isBox3?ut.min.z:0;else{const Pn=Math.pow(2,-ot);Ht=Math.floor(Ue.width*Pn),Wt=Math.floor(Ue.height*Pn),U.isDataArrayTexture?qt=Ue.depth:U.isData3DTexture?qt=Math.floor(Ue.depth*Pn):qt=1,se=0,re=0,Jt=0}ht!==null?(ge=ht.x,ye=ht.y,ke=ht.z):(ge=0,ye=0,ke=0);const xe=At.convert(it.format),jt=At.convert(it.type);let Je;it.isData3DTexture?(I.setTexture3D(it,0),Je=G.TEXTURE_3D):it.isDataArrayTexture||it.isCompressedArrayTexture?(I.setTexture2DArray(it,0),Je=G.TEXTURE_2D_ARRAY):(I.setTexture2D(it,0),Je=G.TEXTURE_2D),G.pixelStorei(G.UNPACK_FLIP_Y_WEBGL,it.flipY),G.pixelStorei(G.UNPACK_PREMULTIPLY_ALPHA_WEBGL,it.premultiplyAlpha),G.pixelStorei(G.UNPACK_ALIGNMENT,it.unpackAlignment);const we=G.getParameter(G.UNPACK_ROW_LENGTH),On=G.getParameter(G.UNPACK_IMAGE_HEIGHT),Xi=G.getParameter(G.UNPACK_SKIP_PIXELS),wn=G.getParameter(G.UNPACK_SKIP_ROWS),Do=G.getParameter(G.UNPACK_SKIP_IMAGES);G.pixelStorei(G.UNPACK_ROW_LENGTH,Ue.width),G.pixelStorei(G.UNPACK_IMAGE_HEIGHT,Ue.height),G.pixelStorei(G.UNPACK_SKIP_PIXELS,se),G.pixelStorei(G.UNPACK_SKIP_ROWS,re),G.pixelStorei(G.UNPACK_SKIP_IMAGES,Jt);const Le=U.isDataArrayTexture||U.isData3DTexture,Cn=it.isDataArrayTexture||it.isData3DTexture;if(U.isDepthTexture){const Pn=Mt.get(U),dn=Mt.get(it),gn=Mt.get(Pn.__renderTarget),dr=Mt.get(dn.__renderTarget);bt.bindFramebuffer(G.READ_FRAMEBUFFER,gn.__webglFramebuffer),bt.bindFramebuffer(G.DRAW_FRAMEBUFFER,dr.__webglFramebuffer);for(let Ti=0;Ti<qt;Ti++)Le&&(G.framebufferTextureLayer(G.READ_FRAMEBUFFER,G.COLOR_ATTACHMENT0,Mt.get(U).__webglTexture,ot,Jt+Ti),G.framebufferTextureLayer(G.DRAW_FRAMEBUFFER,G.COLOR_ATTACHMENT0,Mt.get(it).__webglTexture,Ft,ke+Ti)),G.blitFramebuffer(se,re,Ht,Wt,ge,ye,Ht,Wt,G.DEPTH_BUFFER_BIT,G.NEAREST);bt.bindFramebuffer(G.READ_FRAMEBUFFER,null),bt.bindFramebuffer(G.DRAW_FRAMEBUFFER,null)}else if(ot!==0||U.isRenderTargetTexture||Mt.has(U)){const Pn=Mt.get(U),dn=Mt.get(it);bt.bindFramebuffer(G.READ_FRAMEBUFFER,Tu),bt.bindFramebuffer(G.DRAW_FRAMEBUFFER,Au);for(let gn=0;gn<qt;gn++)Le?G.framebufferTextureLayer(G.READ_FRAMEBUFFER,G.COLOR_ATTACHMENT0,Pn.__webglTexture,ot,Jt+gn):G.framebufferTexture2D(G.READ_FRAMEBUFFER,G.COLOR_ATTACHMENT0,G.TEXTURE_2D,Pn.__webglTexture,ot),Cn?G.framebufferTextureLayer(G.DRAW_FRAMEBUFFER,G.COLOR_ATTACHMENT0,dn.__webglTexture,Ft,ke+gn):G.framebufferTexture2D(G.DRAW_FRAMEBUFFER,G.COLOR_ATTACHMENT0,G.TEXTURE_2D,dn.__webglTexture,Ft),ot!==0?G.blitFramebuffer(se,re,Ht,Wt,ge,ye,Ht,Wt,G.COLOR_BUFFER_BIT,G.NEAREST):Cn?G.copyTexSubImage3D(Je,Ft,ge,ye,ke+gn,se,re,Ht,Wt):G.copyTexSubImage2D(Je,Ft,ge,ye,se,re,Ht,Wt);bt.bindFramebuffer(G.READ_FRAMEBUFFER,null),bt.bindFramebuffer(G.DRAW_FRAMEBUFFER,null)}else Cn?U.isDataTexture||U.isData3DTexture?G.texSubImage3D(Je,Ft,ge,ye,ke,Ht,Wt,qt,xe,jt,Ue.data):it.isCompressedArrayTexture?G.compressedTexSubImage3D(Je,Ft,ge,ye,ke,Ht,Wt,qt,xe,Ue.data):G.texSubImage3D(Je,Ft,ge,ye,ke,Ht,Wt,qt,xe,jt,Ue):U.isDataTexture?G.texSubImage2D(G.TEXTURE_2D,Ft,ge,ye,Ht,Wt,xe,jt,Ue.data):U.isCompressedTexture?G.compressedTexSubImage2D(G.TEXTURE_2D,Ft,ge,ye,Ue.width,Ue.height,xe,Ue.data):G.texSubImage2D(G.TEXTURE_2D,Ft,ge,ye,Ht,Wt,xe,jt,Ue);G.pixelStorei(G.UNPACK_ROW_LENGTH,we),G.pixelStorei(G.UNPACK_IMAGE_HEIGHT,On),G.pixelStorei(G.UNPACK_SKIP_PIXELS,Xi),G.pixelStorei(G.UNPACK_SKIP_ROWS,wn),G.pixelStorei(G.UNPACK_SKIP_IMAGES,Do),Ft===0&&it.generateMipmaps&&G.generateMipmap(Je),bt.unbindTexture()},this.copyTextureToTexture3D=function(U,it,ut=null,ht=null,ot=0){return U.isTexture!==!0&&(Ui("WebGLRenderer: copyTextureToTexture3D function signature has changed."),ut=arguments[0]||null,ht=arguments[1]||null,U=arguments[2],it=arguments[3],ot=arguments[4]||0),Ui('WebGLRenderer: copyTextureToTexture3D function has been deprecated. Use "copyTextureToTexture" instead.'),this.copyTextureToTexture(U,it,ut,ht,ot)},this.initRenderTarget=function(U){Mt.get(U).__webglFramebuffer===void 0&&I.setupRenderTarget(U)},this.initTexture=function(U){U.isCubeTexture?I.setTextureCube(U,0):U.isData3DTexture?I.setTexture3D(U,0):U.isDataArrayTexture||U.isCompressedArrayTexture?I.setTexture2DArray(U,0):I.setTexture2D(U,0),bt.unbindTexture()},this.resetState=function(){y=0,E=0,R=null,bt.reset(),_t.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return Kn}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(t){this._outputColorSpace=t;const e=this.getContext();e.drawingBufferColorspace=_e._getDrawingBufferColorSpace(t),e.unpackColorSpace=_e._getUnpackColorSpace()}}function pe(i=1337){let t=i>>>0;return function(){t|=0,t=t+1831565813|0;let n=Math.imul(t^t>>>15,1|t);return n=n+Math.imul(n^n>>>7,61|n)^n,((n^n>>>14)>>>0)/4294967296}}function ce(i,t,e){return t+i()*(e-t)}function $t(i,t,e){return Math.max(t,Math.min(e,i))}function an(i,t,e){const n=$t((e-i)/(t-i),0,1);return n*n*(3-2*n)}const un={REFLECTION_PLANE_Y:.016,EYE_HEIGHT:1.56,SUN_DIR:new C(-.24,.145,-.96).normalize(),LAMP_WARM_HEX:16757596,WINDOW_WARM_HEX:16754253,PORCH_WARM_HEX:16759662,HEADLIGHT_HEX:16773332,FOG_COLOR_HEX:2765132,FOG_DENSITY:.0105};function gg(){return{lightAnchors:[],wireAnchors:[],wallZones:[],colliders:[],updateCallbacks:[]}}let lr=8;function Ei(i){return i<0?0:i>1?1:i}function Rt(i,t,e){const n=(e-i)/(t-i);return n<=0?0:n>=1?1:n*n*(3-2*n)}function He(i,t){const e=document.createElement("canvas");e.width=i,e.height=t;const n=e.getContext("2d",{willReadFrequently:!0});return{canvas:e,ctx:n}}function Ze(i,{colorSpace:t=Me,wrapS:e=We,wrapT:n=We,anisotropy:o=lr}={}){const s=new Ve(i);return s.colorSpace=t,s.wrapS=e,s.wrapT=n,s.anisotropy=o,s.generateMipmaps=!0,s.minFilter=li,s.magFilter=Fe,s.needsUpdate=!0,s}function Ie(i,t){const{canvas:e,ctx:n}=He(i,t),o=n.createImageData(i,t);return{canvas:e,ctx:n,img:o,data:o.data}}function Ne(i,t){return i.ctx.putImageData(i.img,0,0),Ze(i.canvas,t)}function gu(i,t,e,n){const o=Ie(t,e),s=o.data,r=t*e;for(let a=0;a<r;a++){const c=i[a]*255,d=a*4;s[d]=c,s[d+1]=c,s[d+2]=c,s[d+3]=255}return Ne(o,{...n,colorSpace:Me})}function Fn(i,t,e,n,o,s){const{canvas:r,ctx:a}=He(t,e),c=a.createImageData(t,e),d=c.data,l=t-1,u=e-1,f=(t&l)===0&&(e&u)===0;for(let h=0;h<e;h++){const g=o?f?h-1&u:(h-1+e)%e:Math.max(0,h-1),v=o?f?h+1&u:(h+1)%e:Math.min(e-1,h+1),m=g*t,p=h*t,S=v*t;for(let M=0;M<t;M++){const x=o?f?M-1&l:(M-1+t)%t:Math.max(0,M-1),T=o?f?M+1&l:(M+1)%t:Math.min(t-1,M+1),y=i[m+x],E=i[m+M],R=i[m+T],b=i[p+x],_=i[p+T],w=i[S+x],D=i[S+M],L=i[S+T],O=R+2*_+L-(y+2*b+w),X=w+2*D+L-(y+2*E+R),B=-O*n,H=X*n,N=1/Math.sqrt(B*B+H*H+1),V=(p+M)*4;d[V]=(B*N*.5+.5)*255,d[V+1]=(H*N*.5+.5)*255,d[V+2]=(N*.5+.5)*255,d[V+3]=255}}return a.putImageData(c,0,0),Ze(r,{...s,colorSpace:Me})}function vg(i,t,e,n,o,s,r){const a=new Float32Array(n*o),c=new Float32Array(n*o);for(let M=0;M<a.length;M++){const x=r()*Math.PI*2;a[M]=Math.cos(x),c[M]=Math.sin(x)}const d=new Int32Array(t),l=new Int32Array(t),u=new Float32Array(t),f=new Float32Array(t),h=new Float32Array(t);for(let M=0;M<t;M++){const x=M*n/t,T=Math.floor(x),y=T%n,E=x-T;d[M]=y,l[M]=(y+1)%n,u[M]=E,f[M]=E-1,h[M]=E*E*E*(E*(E*6-15)+10)}const g=new Int32Array(e),v=new Int32Array(e),m=new Float32Array(e),p=new Float32Array(e),S=new Float32Array(e);for(let M=0;M<e;M++){const x=M*o/e,T=Math.floor(x),y=T%o,E=x-T;g[M]=y,v[M]=(y+1)%o,m[M]=E,p[M]=E-1,S[M]=E*E*E*(E*(E*6-15)+10)}for(let M=0;M<e;M++){const x=g[M]*n,T=v[M]*n,y=m[M],E=p[M],R=S[M],b=M*t;for(let _=0;_<t;_++){const w=d[_],D=l[_],L=u[_],O=f[_],X=h[_],B=x+w,H=x+D,N=T+w,V=T+D,Y=a[B]*L+c[B]*y,Q=a[H]*O+c[H]*y,j=a[N]*L+c[N]*E,nt=a[V]*O+c[V]*E,A=Y+(Q-Y)*X,F=j+(nt-j)*X;i[b+_]+=s*(A+(F-A)*R)}}}function Ha(i,t,e){if(t===e)return i;const n=new Float32Array(e*e),o=t/e,s=t-1,r=(t&s)===0,a=new Int32Array(e),c=new Int32Array(e),d=new Float32Array(e);for(let l=0;l<e;l++){const u=l*o,f=u|0;a[l]=r?f&s:f%t,c[l]=r?f+1&s:(f+1)%t,d[l]=u-f}for(let l=0;l<e;l++){const u=l*o,f=u|0,h=r?f&s:f%t,g=r?f+1&s:(f+1)%t,v=u-f,m=h*t,p=g*t,S=l*e;for(let M=0;M<e;M++){const x=a[M],T=c[M],y=d[M],E=i[m+x],R=i[m+T],b=i[p+x],_=i[p+T],w=E+(R-E)*y,D=b+(_-b)*y;n[S+M]=w+(D-w)*v}}return n}function ve(i,t,e,n=0){let o=1;for(let d=0;d<t.length;d++){const l=Math.max(t[d].px??t[d].p,t[d].py??t[d].p);l>o&&(o=l)}let s=i;n>0&&n<i?s=n:i>=512&&(o<=16?s=128:o<=64?s=256:i===1024&&o<=160&&(s=512));const r=new Float32Array(s*s);let a=0;for(let d=0;d<t.length;d++){const l=t[d],u=l.px??l.p,f=l.py??l.p;vg(r,s,s,u,f,l.amp,e),a+=l.amp*.62}const c=1/(a*2);for(let d=0;d<r.length;d++){const l=r[d]*c+.5;r[d]=l<0?0:l>1?1:l}return s===i?r:Ha(r,s,i)}function xg(i){const t=new Float32Array(65536);for(let e=0;e<t.length;e++)t[e]=i();return t}function vl(i,t,e,n,o,s){const r=t*t,a=new Float32Array(r),c=new Float32Array(r),d=new Float32Array(r);for(let f=0;f<t;f++)for(let h=0;h<t;h++){const g=f*t+h;a[g]=h+.14+s()*.72,c[g]=f+.14+s()*.72,d[g]=s()}const l=new Float32Array(i*i),u=t/i;for(let f=0;f<i;f++){const h=f*u,g=f*i;for(let v=0;v<i;v++){const m=g+v;let p=v*u+(e?(e[m]-.5)*o:0),S=h+(n?(n[m]-.5)*o:0);p<0?p+=t:p>=t&&(p-=t),S<0?S+=t:S>=t&&(S-=t);const M=p|0,x=S|0;let T=999,y=999;for(let E=-1;E<=1;E++){let R=x+E,b=0;R<0?(R+=t,b=-t):R>=t&&(R-=t,b=t);const _=R*t;for(let w=-1;w<=1;w++){let D=M+w,L=0;D<0?(D+=t,L=-t):D>=t&&(D-=t,L=t);const O=_+D,X=a[O]+L-p,B=c[O]+b-S,H=X*X+B*B;H<T?(y=T,T=H):H<y&&(y=H)}}l[m]=Math.sqrt(y)-Math.sqrt(T)}}return l}function _g(i,t,e,n,o,s){const r=t*t,a=new Float32Array(r),c=new Float32Array(r),d=new Float32Array(r);for(let f=0;f<t;f++)for(let h=0;h<t;h++){const g=f*t+h;a[g]=h+.14+s()*.72,c[g]=f+.14+s()*.72,d[g]=s()}const l=new Float32Array(i*i),u=t/i;for(let f=0;f<i;f++){const h=f*u,g=f*i;for(let v=0;v<i;v++){const m=g+v;let p=v*u+(e?(e[m]-.5)*o:0),S=h+(n?(n[m]-.5)*o:0);p<0?p+=t:p>=t&&(p-=t),S<0?S+=t:S>=t&&(S-=t);const M=p|0,x=S|0;let T=999,y=0;for(let E=-1;E<=1;E++){let R=x+E,b=0;R<0?(R+=t,b=-t):R>=t&&(R-=t,b=t);const _=R*t;for(let w=-1;w<=1;w++){let D=M+w,L=0;D<0?(D+=t,L=-t):D>=t&&(D-=t,L=t);const O=_+D,X=a[O]+L-p,B=c[O]+b-S,H=X*X+B*B;H<T&&(T=H,y=O)}}l[m]=d[y]}}return l}function vu(i,t,e,n,o,s){const r=i.getImageData(0,0,t,e),a=r.data,c=t*e,d=new Float32Array(c);for(let S=0;S<c;S++)d[S]=a[S*4+3]/255;const l=new Uint8Array(c*3),u=new Uint8Array(c*3),f=new Uint8Array(c),h=new Uint8Array(c);for(let S=0;S<c;S++){const M=S*4,x=S*3;a[M+3]>=24?(l[x]=a[M],l[x+1]=a[M+1],l[x+2]=a[M+2],f[S]=1):(l[x]=n,l[x+1]=o,l[x+2]=s,f[S]=0)}let g=l,v=u,m=f,p=h;for(let S=0;S<6;S++){v.set(g),p.set(m);for(let T=1;T<e-1;T++){const y=T*t;for(let E=1;E<t-1;E++){const R=y+E;if(m[R])continue;let b=0,_=0,w=0,D=0;if(m[R-1]){const L=(R-1)*3;b+=g[L],_+=g[L+1],w+=g[L+2],D++}if(m[R+1]){const L=(R+1)*3;b+=g[L],_+=g[L+1],w+=g[L+2],D++}if(m[R-t]){const L=(R-t)*3;b+=g[L],_+=g[L+1],w+=g[L+2],D++}if(m[R+t]){const L=(R+t)*3;b+=g[L],_+=g[L+1],w+=g[L+2],D++}if(D>0){const L=R*3;v[L]=Math.round(b/D),v[L+1]=Math.round(_/D),v[L+2]=Math.round(w/D),p[R]=1}}}const M=g;g=v,v=M;const x=m;m=p,p=x}for(let S=0;S<c;S++){const M=S*4,x=S*3;a[M]=g[x],a[M+1]=g[x+1],a[M+2]=g[x+2],a[M+3]=255}return i.putImageData(r,0,0),d}function Mg(i,t){const o=pe(41021),s=ve(512,[{p:3,amp:.55},{p:7,amp:.3},{p:13,amp:.15}],o),r=ve(512,[{p:4,amp:.5},{p:9,amp:.3},{p:19,amp:.2}],o),a=ve(512,[{p:5,amp:.55},{p:13,amp:.3},{p:29,amp:.15}],o,128),c=ve(512,[{p:5,amp:.55},{p:13,amp:.3},{p:29,amp:.15}],o,128),d=ve(512,[{px:3,py:1,amp:.7},{px:7,py:3,amp:.3}],o),l=ve(1024,[{p:47,amp:.5},{p:97,amp:.35},{p:151,amp:.25}],o,512),u=Ha(vl(512,7,a,c,1.35,o),512,1024),f=Ha(vl(512,19,a,c,1.85,o),512,1024),h=ve(1024,[{p:2,amp:.58},{p:5,amp:.28},{p:11,amp:.14}],o),g=Ie(1024,1024),v=Ie(1024,1024),m=Ie(1024,1024),p=g.data,S=v.data,M=m.data,x=new Float32Array(1048576);for(let T=0;T<1024;T++){const y=T*1024,E=(T>>1)*512,R=(T&255)<<8,b=(T>>1&255)<<8;for(let _=0;_<1024;_++){const w=y+_,D=E+(_>>1),L=_/1024,O=t[R|_&255],X=t[b|(_>>1)+73&255],B=t[(T*2+19&255)<<8|_*2+113&255],H=L+(d[D]-.5)*.08,N=Math.abs(H-.27),V=Math.abs(H-.73),Y=Math.max(Rt(.18,.02,N),Rt(.18,.02,V)),Q=Rt(.36,.72,r[D]),j=u[w]*7,nt=f[w]*19,A=Rt(.105,.015,j),F=Rt(.24,.06,j)*Rt(.42,.65,s[D]),k=Rt(.15,.02,nt)*Q,W=Ei(Math.max(A,k*.92)),q=(X-.5)*.055+(l[w]-.5)*.08,$=h[w]*.78+Y*.14+(1-Rt(0,.28,j))*.1+q,K=Rt(.525,.585,$),yt=Rt(.41,.55,$),wt=(O-.5)*.34+(X-.5)*.24+(B-.5)*.16,vt=O>.9?(O-.9)*3.8:0,G=O<.14?(.14-O)*1.9:0;let St=60+(s[D]-.5)*16+wt*34+vt*36-G*24,lt=St+(B-.5)*7+vt*8,Et=St+(X-.5)*4,bt=St+3+(.5-B)*6;const Nt=1-Y*.14;if(lt*=Nt,Et*=Nt,bt*=Nt,F>.01){const Dt=F*(1-A*.5);lt=lt*(1-Dt)+21*Dt,Et=Et*(1-Dt)+22*Dt,bt=bt*(1-Dt)+25*Dt}if(W>.01){const Dt=W*.85;lt=lt*(1-Dt)+14*Dt,Et=Et*(1-Dt)+15*Dt,bt=bt*(1-Dt)+18*Dt}const Mt=1-yt*.34-K*.18;lt*=Mt,Et*=Mt,bt*=Mt+K*.02;const I=w*4;p[I]=lt,p[I+1]=Et,p[I+2]=bt,p[I+3]=255;const P=.55+(l[w]-.5)*.16+wt*.18+F*.055-W*.42-Y*.04,J=.51+(s[D]-.5)*.008;x[w]=P*(1-K)+J*K;let at=.8+(X-.5)*.15-Y*.24+W*.1-F*.44;at=at*(1-yt*.62)+.18*yt,at=at*(1-K)+(.04+(B-.5)*.02)*K;const dt=(at<.03?.03:at>.94?.94:at)*255;S[I]=dt,S[I+1]=dt,S[I+2]=dt,S[I+3]=255;const st=K*255;M[I]=st,M[I+1]=st,M[I+2]=st,M[I+3]=255}}return{map:Ne(g,{colorSpace:te,anisotropy:i}),normalMap:Fn(x,1024,1024,1.35,!0,{anisotropy:i}),roughnessMap:Ne(v,{colorSpace:Me,anisotropy:i}),puddleMap:Ne(m,{colorSpace:Me,anisotropy:i})}}function Sg(i,t){const o=pe(88317),s=ve(512,[{p:4,amp:.5},{p:11,amp:.3},{p:23,amp:.2}],o),r=ve(512,[{p:7,amp:.45},{p:19,amp:.35},{p:41,amp:.2}],o),a=ve(512,[{p:6,amp:.5},{p:15,amp:.35},{p:31,amp:.15}],o),c=ve(512,[{px:28,py:2,amp:.52},{px:64,py:5,amp:.32},{px:120,py:9,amp:.16}],o,256),d=4,l=8,u=1024/d,f=1024/l,h=new Float32Array(d*l),g=new Float32Array(d*l);for(let x=0;x<h.length;x++)h[x]=(o()-.5)*20,g[x]=(o()-.5)*8;const v=Ie(1024,1024),m=Ie(1024,1024),p=v.data,S=m.data,M=new Float32Array(1048576);for(let x=0;x<1024;x++){const T=x/1024,y=x*1024,E=(x&255)<<8,R=(x>>1&255)<<8,b=Math.min(l-1,Math.floor(x/f)),_=x-b*f,w=(b&1)*(u*.5),D=1-Rt(16,62,x),L=(x>>1)*512,O=Rt(.72,.99,T),X=Rt(.77,.96,T+(r[L]-.5)*.08),B=Math.exp(-T*2.6),H=1-O*.34;for(let N=0;N<1024;N++){const V=y+N,Y=L+(N>>1),Q=t[E|N&255],j=t[R|(N>>1)+37&255],nt=N+w&1023,A=nt>>8&3,F=nt&255,k=Math.min(F,u-F),W=Math.min(_,f-_),q=Math.min(k,W),$=1-Rt(3.2,5.2,q),K=Rt(3.5,9.5,q),yt=(s[Y]-.5)*4.5+(Q-.5)*2.5,wt=$>.1?1:Rt(3.2,6.2,q+yt*.4),vt=b*d+A,G=h[vt],St=g[vt],lt=t[(x*3+11&255)<<8|N*3+53&255],Et=lt<.07?(.07-lt)*8.5:0,bt=(Q-.5)*22+(j-.5)*14+(s[Y]-.5)*20;let Nt=113+G+bt-Et*28,Mt=Nt+St*.6,I=Nt+St*.2,P=Nt-St*.5;if($>.01){const At=96+(j-.5)*16;Mt=Mt*(1-$)+(At+3)*$,I=I*(1-$)+(At+1)*$,P=P*(1-$)+(At-4)*$}const J=Rt(.48,.78,c[Y])*(.35+.65*B),at=Rt(.2,.8,1-Math.min(1,k/16))*.28,dt=J*.55+at*B+D*.42,st=dt>.72?.72:dt;Mt=Mt*(1-st)+46*st,I=I*(1-st)+48*st,P=P*(1-st)+44*st;const Dt=Rt(.6,.8,a[Y])*Rt(.28,.55,T)*(1-Rt(.8,.96,T));if(Dt>.01){const At=Dt*.48;Mt=Mt*(1-At)+168*At,I=I*(1-At)+170*At,P=P*(1-At)+164*At}Mt*=H,I*=H,P*=H;const Tt=Rt(.76,.96,T+(r[Y]-.5)*.12+$*.06)*Rt(.32,.68,r[Y]+$*.22),Ct=Ei(Math.max(Tt,X*.14));if(Ct>.01){const At=42+(Q-.5)*16+r[Y]*22,_t=58+(j-.5)*18+r[Y]*28,z=22+(Q-.5)*10;Mt=Mt*(1-Ct)+At*Ct,I=I*(1-Ct)+_t*Ct,P=P*(1-Ct)+z*Ct}const kt=V*4;p[kt]=Mt,p[kt+1]=I,p[kt+2]=P,p[kt+3]=255;const xt=.72+(s[Y]-.5)*.09+(Q-.5)*.08-Et*.22,Bt=.28+(j-.5)*.05,ct=Bt+(xt-Bt)*K*wt;M[V]=ct+Ct*(.14+(Q-.5)*.12);const pt=(.84+(j-.5)*.14+Et*.08+$*.04)*(1-O*.16)+Ct*.05,Pt=(pt<.7?.7:pt>.96?.96:pt)*255;S[kt]=Pt,S[kt+1]=Pt,S[kt+2]=Pt,S[kt+3]=255}}return{map:Ne(v,{colorSpace:te,wrapS:We,wrapT:We,anisotropy:i}),normalMap:Fn(M,1024,1024,1.45,!0,{wrapS:We,wrapT:We,anisotropy:i}),roughnessMap:Ne(m,{colorSpace:Me,wrapS:We,wrapT:We,anisotropy:i})}}function Ls(i,t,e,n){const r=pe(t),a=ve(512,[{p:3,amp:.55},{p:7,amp:.3},{p:17,amp:.15}],r),c=ve(512,[{p:43,amp:.55},{p:89,amp:.35},{p:149,amp:.25}],r,256),d=ve(512,[{px:19,py:2,amp:.48},{px:43,py:4,amp:.34},{px:83,py:7,amp:.18}],r,256),l=ve(512,[{px:5,py:2,amp:.65},{px:11,py:3,amp:.35}],r),u=new Float32Array(262144),f=3;for(let S=0;S<f;S++){let M=r()*512,x=r()*512;const T=(r()>.5?.55:2.55)+(r()-.5)*.35,y=150+Math.floor(r()*140);let E=Math.cos(T),R=Math.sin(T);for(let b=0;b<y;b++){E+=(r()-.5)*.22,R+=(r()-.5)*.22;const _=Math.hypot(E,R)||1;E/=_,R/=_,M=(M+E*1.4+512)%512,x=(x+R*1.4+512)%512;const w=Math.sin(b/y*Math.PI),D=Math.floor(M),L=Math.floor(x);for(let O=-1;O<=1;O++){const X=(L+O+512)%512;for(let B=-1;B<=1;B++){const H=(D+B+512)%512,N=Math.hypot(B,O);if(N<=1.35){const V=(1-N/1.45)*w,Y=X*512+H;V>u[Y]&&(u[Y]=V)}}}}}const h=Ie(512,512),g=Ie(512,512),v=h.data,m=g.data,p=new Float32Array(262144);for(let S=0;S<512;S++){const M=S/512,x=S*512,T=(S&255)<<8,y=(S>>1&255)<<8,E=.5+.5*Math.cos(M*Math.PI*2),R=Math.max(Rt(0,.14,M)*(1-Rt(.14,.65,M)),Rt(.45,.54,M)*(1-Rt(.54,.94,M))*.8);for(let b=0;b<512;b++){const _=x+b,w=n[T|b&255],D=n[y|(b>>1)+t&255],L=(c[_]-.5)*26+(w-.5)*20+(D-.5)*12,O=(a[_]-.5)*14;let X=i[0]+L+O,B=i[1]+L+O,H=i[2]+L+O;const N=Rt(.48,.78,d[_])*(.28+.72*R)*Rt(.28,.72,l[_]),V=N*.58+E*.14,Y=V>.64?.64:V;X=X*(1-Y)+52*Y,B=B*(1-Y)+50*Y,H=H*(1-Y)+46*Y;const Q=u[_];if(Q>.01){const F=Q*.68;X=X*(1-F)+44*F,B=B*(1-F)+43*F,H=H*(1-F)+41*F}const j=_*4;v[j]=X,v[j+1]=B,v[j+2]=H,v[j+3]=255,p[_]=.55+(a[_]-.5)*.08+(c[_]-.5)*.24+(w-.5)*.1-Q*.24;const nt=.87+(D-.5)*.1-N*.05+Q*.04,A=(nt<.8?.8:nt>.95?.95:nt)*255;m[j]=A,m[j+1]=A,m[j+2]=A,m[j+3]=255}}return{map:Ne(h,{colorSpace:te,anisotropy:e}),normalMap:Fn(p,512,512,1.25,!0,{anisotropy:e}),roughnessMap:Ne(g,{colorSpace:Me,anisotropy:e})}}function xl(i,t,e,n){const r=pe(t),a=8,c=512/a,d=ve(512,[{px:48,py:4,amp:.45},{px:96,py:8,amp:.35},{px:192,py:14,amp:.2}],r,256),l=ve(512,[{px:12,py:2,amp:.55},{px:28,py:5,amp:.3},{px:56,py:11,amp:.15}],r),u=i?ve(512,[{p:9,amp:.5},{p:21,amp:.35},{p:43,amp:.15}],r):null,f=new Float32Array(a),h=new Float32Array(a);for(let M=0;M<a;M++)f[M]=(r()-.5)*18,h[M]=r();const g=Ie(512,512),v=Ie(512,512),m=g.data,p=v.data,S=new Float32Array(262144);for(let M=0;M<512;M++){const x=M/512,T=M*512,y=(M&255)<<8,E=Rt(.62,.94,x)*(1-Rt(.96,1,x)*.5)+(1-Rt(0,.04,x))*.5,R=i?Rt(.75,.93,x+(u[T]-.5)*.08)*(1-Rt(.965,1,x)):0;for(let b=0;b<512;b++){const _=T+b,w=n[y|b&255],D=Math.floor(b/c),L=b-D*c,O=Math.min(L,c-L),X=1-Rt(1.4,3.2,O),B=Rt(1.8,5,O),H=(L/c*3.5+h[D]*6+l[_]*2.2)*Math.PI*2,N=.5+.5*Math.sin(H),V=d[_];let Y,Q,j;if(i){const $=74+f[D]+(V-.5)*24+(N-.5)*14+(w-.5)*10;Y=$+12,Q=$*.84+4,j=$*.68+1;const K=Rt(.56,.82,l[_])*(1-E*.7);Y=Y*(1-K*.45)+112*(K*.45),Q=Q*(1-K*.45)+105*(K*.45),j=j*(1-K*.45)+96*(K*.45)}else{const $=44+f[D]+(V-.5)*26+(N-.5)*14+(w-.5)*8;Y=$+14,Q=$*.72+4,j=$*.52+1;const K=Rt(.54,.78,l[_])*Rt(.45,.75,V)*(1-E*.85);Y=Y*(1-K*.55)+96*(K*.55),Q=Q*(1-K*.55)+89*(K*.55),j=j*(1-K*.55)+82*(K*.55)}Y=Y*(1-X*.75)+14*(X*.75),Q=Q*(1-X*.75)+11*(X*.75),j=j*(1-X*.75)+9*(X*.75);const nt=1-E*.42;if(Y*=nt,Q*=nt,j*=nt,R>.01){const $=R*Rt(.36,.7,u[_]);Y=Y*(1-$)+(44+(w-.5)*14)*$,Q=Q*(1-$)+(62+(w-.5)*18)*$,j=j*(1-$)+24*$}const A=_*4;m[A]=Y,m[A+1]=Q,m[A+2]=j,m[A+3]=255;const F=.66+(V-.5)*.16+(N-.5)*.08+(w-.5)*.04;S[_]=.18+(F-.18)*B;const W=(i?.8:.78)+(V-.5)*.16-E*.14+X*.08,q=(W<.65?.65:W>.92?.92:W)*255;p[A]=q,p[A+1]=q,p[A+2]=q,p[A+3]=255}}return{map:Ne(g,{colorSpace:te,anisotropy:e}),normalMap:Fn(S,512,512,1.35,!0,{anisotropy:e}),roughnessMap:Ne(v,{colorSpace:Me,anisotropy:e})}}function yg(i,t){const o=pe(55901),s=ve(512,[{p:8,amp:.5},{p:21,amp:.32},{p:47,amp:.18}],o),r=ve(512,[{p:11,amp:.5},{p:29,amp:.35},{p:61,amp:.15}],o),a=4,c=4,d=512/a,l=512/c,u=new Float32Array(a*c);for(let p=0;p<u.length;p++)u[p]=(o()-.5)*14;const f=Ie(512,512),h=Ie(512,512),g=f.data,v=h.data,m=new Float32Array(262144);for(let p=0;p<512;p++){const S=p*512,M=(p&255)<<8,x=Math.floor(p/l),T=(p-x*l)/l,y=T<.91?T/.91*.34:.34*(1-Rt(.91,.99,T)),E=Rt(0,.14,T),R=Rt(.84,.91,T)*(1-Rt(.91,.96,T));for(let b=0;b<512;b++){const _=S+b,w=t[M|b&255],D=Math.floor(b/d),L=(b-D*d)/d;let O,X=0,B=0;if(L<.56){const q=L/.56;O=.2-.19*Math.sin(q*Math.PI),B=Math.sin(q*Math.PI)}else if(L<.93){const q=(L-.56)/.37;O=.2+.44*Math.sin(q*Math.PI*.88),X=Math.sin(q*Math.PI*.88)}else O=.2+.16*(1-Rt(.93,.99,L));const H=Rt(.92,.99,L)*.5+(1-Rt(0,.06,L))*.4,N=u[x*a+D],V=(s[_]-.5)*14+(w-.5)*8;let Y=54+N+V+X*24-B*10+R*16;Y*=.38+.62*E,Y*=1-H*.55;let Q=Y-1,j=Y+1,nt=Y+6;const A=(B*.55+(1-E)*.75)*Rt(.45,.78,r[_]);if(A>.01){const q=A>1?.45:A*.45;Q=Q*(1-q)+52*q,j=j*(1-q)+56*q,nt=nt*(1-q)+42*q}const F=_*4;g[F]=Q,g[F+1]=j,g[F+2]=nt,g[F+3]=255,m[_]=O+y+(s[_]-.5)*.025;const k=.5-X*.22+B*.16+(1-E)*.22+(s[_]-.5)*.08+A*.12,W=(k<.24?.24:k>.78?.78:k)*255;v[F]=W,v[F+1]=W,v[F+2]=W,v[F+3]=255}}return{map:Ne(f,{colorSpace:te,anisotropy:i}),normalMap:Fn(m,512,512,2.35,!0,{anisotropy:i}),roughnessMap:Ne(h,{colorSpace:Me,anisotropy:i})}}function wg(i,t){const o=pe(77123),s=ve(512,[{p:9,amp:.5},{p:23,amp:.3},{p:47,amp:.2}],o),r=_g(512,26,s,s,.6,o),a=ve(512,[{px:24,py:3,amp:.5},{px:48,py:6,amp:.32},{px:96,py:12,amp:.18}],o,256),c=ve(512,[{p:6,amp:.5},{p:15,amp:.35},{p:31,amp:.15}],o),d=16,l=512/d,u=128,f=384,h=Ie(512,512),g=Ie(512,512),v=h.data,m=g.data,p=new Float32Array(262144),S=new Float32Array(512),M=new Float32Array(512),x=new Float32Array(512);for(let T=0;T<512;T++){S[T]=Math.sin(T/512*d*Math.PI*2);const y=Math.abs(T%l-l*.25);x[T]=y,M[T]=1-Rt(2,5.5,y)}for(let T=0;T<512;T++){const y=T/512,E=T*512,R=(T&255)<<8,b=Math.min(Math.abs(T-u),Math.abs(T-f)),_=1-Rt(1.5,4.5,b),w=(T>u&&T<u+95?Math.exp(-(T-u)/36):0)+(T>f&&T<f+95?Math.exp(-(T-f)/36):0),D=Rt(.76,.94,y)*(1-Rt(.96,1,y)*.6),L=Math.min(Math.abs(T-(u-7)),Math.abs(T-(f-7))),O=L*L,X=(T>=u-6&&T<u+78?Math.exp(-(T-u+6)/28):0)+(T>=f-6&&T<f+78?Math.exp(-(T-f+6)/28):0),B=T>u&&T<f?-.04:.04;for(let H=0;H<512;H++){const N=E+H,V=t[R|H&255],Y=S[H],Q=x[H],j=Math.sqrt(Q*Q+O),nt=j<3.8?1-Rt(2.2,3.8,j):0,A=M[H],F=(r[N]-.5)*14+(s[N]-.5)*12;let k=97+F+Y*8+(V-.5)*8,W=108+F+Y*9+(V-.5)*8,q=117+F+Y*10+(V-.5)*8;const $=Ei(A*X*.85+w*Rt(.45,.72,a[N])*.75+D*Rt(.36,.68,c[N])+Rt(.68,.86,c[N])*.7);if($>.01){const vt=104+(V-.5)*28-c[N]*22,G=54+(V-.5)*16-c[N]*12,St=31+(V-.5)*10;k=k*(1-$)+vt*$,W=W*(1-$)+G*$,q=q*(1-$)+St*$}k*=1-_*.55,W*=1-_*.55,q*=1-_*.55,nt>.01&&(k=k*(1-nt)+128*nt,W=W*(1-nt)+124*nt,q=q*(1-nt)+118*nt);const K=N*4;v[K]=k,v[K+1]=W,v[K+2]=q,v[K+3]=255,p[N]=.5+Y*.34+B-_*.14+nt*.14-$*.05+(V-.5)*.02;const yt=.46+(r[N]-.5)*.12+$*.4-nt*.16,wt=(yt<.3?.3:yt>.93?.93:yt)*255;m[K]=wt,m[K+1]=wt,m[K+2]=wt,m[K+3]=255}}return{map:Ne(h,{colorSpace:te,anisotropy:i}),normalMap:Fn(p,512,512,1.55,!0,{anisotropy:i}),roughnessMap:Ne(g,{colorSpace:Me,anisotropy:i})}}function bg(i,t){const o=pe(62044),s=ve(512,[{p:4,amp:.5},{p:11,amp:.3},{p:25,amp:.2}],o),r=ve(512,[{p:3,amp:.55},{p:7,amp:.3},{p:17,amp:.15}],o),a=ve(512,[{p:13,amp:.5},{p:31,amp:.35},{p:59,amp:.15}],o),c=256,d=Ie(512,512),l=Ie(512,512),u=d.data,f=l.data,h=new Float32Array(262144);for(let g=0;g<512;g++){const v=g*512,m=(g&255)<<8,p=(g>>1&255)<<8,S=g%c,M=Math.min(S,c-S),x=1-Rt(2.5,5.5,M),T=Rt(3,9.5,M),y=Math.min(S,c-S);for(let E=0;E<512;E++){const R=v+E,b=t[m|E&255],_=t[p|(E>>1)+91&255],w=Math.min(E,511-E),D=1-Rt(4,10,w),L=Rt(5,15,w),O=(E-512*.5)*.45,X=Math.sqrt(O*O+y*y),B=1-Rt(10,14,X),H=Ei(Math.max(x,D,B)),N=Rt(.42,.68,r[R]);let Y=88+((b-.5)*20+(_-.5)*14+(s[R]-.5)*18),Q=Y+2,j=Y+1,nt=Y-3;const A=1-N*.34;Q*=A,j*=A,nt*=A,Q=Q*(1-H*.72)+22*(H*.72),j=j*(1-H*.72)+22*(H*.72),nt=nt*(1-H*.72)+20*(H*.72);const F=(1-Rt(4,48,w))*Rt(.4,.7,a[R])+x*Rt(.45,.75,a[R])*.65,k=F>.92?.92:F<0?0:F;k>.01&&(Q=Q*(1-k)+(45+(b-.5)*14)*k,j=j*(1-k)+(62+(_-.5)*16)*k,nt=nt*(1-k)+25*k);const W=R*4;u[W]=Q,u[W+1]=j,u[W+2]=nt,u[W+3]=255;const q=.72+(s[R]-.5)*.08+(b-.5)*.06;h[R]=.14+(q-.14)*Math.min(T,L)*(1-B*.85)+k*.06;const $=.76-N*.24+(_-.5)*.1+H*.1+k*.08,K=($<.52?.52:$>.86?.86:$)*255;f[W]=K,f[W+1]=K,f[W+2]=K,f[W+3]=255}}return{map:Ne(d,{colorSpace:te,anisotropy:i}),normalMap:Fn(h,512,512,1.45,!0,{anisotropy:i}),roughnessMap:Ne(l,{colorSpace:Me,anisotropy:i})}}function Eg(i,t){const o=pe(91204),s=ve(512,[{p:7,amp:.5},{p:17,amp:.35},{p:37,amp:.15}],o),a=512/16,c=5.5,l=512/4,u=4.5,f=Ie(512,512),h=Ie(512,512),g=Ie(512,512),v=f.data,m=h.data,p=g.data,S=new Float32Array(262144);for(let M=0;M<512;M++){const x=M*512,T=(M&255)<<8,y=M%l,E=Math.min(y,l-y),R=1-Rt(u-1,u+1,E);for(let b=0;b<512;b++){const _=x+b,w=t[T|b&255],D=Math.min(b,511-b),L=1-Rt(14,17,D),O=b%a,X=Math.min(O,a-O),B=1-Rt(c-.8,c+.9,X),H=1-Rt(0,c*.72,X),N=Ei(Math.max(B,R,L)),V=Ei(Rt(.36,.72,s[_])*.85+(1-H)*.35+R*.25-H*.35);let Y=46+(w-.5)*10,Q=48+(w-.5)*10,j=52+(w-.5)*10;Y=Y*(1-V)+(98+(w-.5)*22)*V,Q=Q*(1-V)+(53+(w-.5)*12)*V,j=j*(1-V)+32*V;const nt=Math.max(H*B,L*.55)*(1-V*.55);Y=Y*(1-nt)+128*nt,Q=Q*(1-nt)+133*nt,j=j*(1-nt)+140*nt;const A=Rt(.05,.85,N);Y*=.22+.78*A,Q*=.22+.78*A,j*=.22+.78*A;const F=_*4;v[F]=Y,v[F+1]=Q,v[F+2]=j,v[F+3]=255,S[_]=.05+B*(.68+H*.14)+R*.52+L*.76+(w-.5)*.03*N;const k=.55-nt*.3+V*.34,W=(k<.24?.24:k>.9?.9:k)*255;m[F]=W,m[F+1]=W,m[F+2]=W,m[F+3]=255;const q=N*255;p[F]=q,p[F+1]=q,p[F+2]=q,p[F+3]=255}}return{map:Ne(f,{colorSpace:te,anisotropy:i}),normalMap:Fn(S,512,512,1.8,!0,{anisotropy:i}),roughnessMap:Ne(h,{colorSpace:Me,anisotropy:i}),alphaMap:Ne(g,{colorSpace:Me,anisotropy:i})}}function Tg(i,t){const o=pe(33409),s=ve(512,[{p:5,amp:.5},{p:13,amp:.3},{p:29,amp:.2}],o),r=ve(512,[{px:17,py:2,amp:.52},{px:39,py:4,amp:.32},{px:79,py:8,amp:.16}],o,256),a=ve(512,[{p:11,amp:.5},{p:27,amp:.35},{p:55,amp:.15}],o),c=Ie(512,512),d=Ie(512,512),l=c.data,u=d.data,f=new Float32Array(262144);for(let h=0;h<512;h++){const g=h/512,v=h*512,m=(h&255)<<8,p=Math.min(h%256,256-h%256),S=1-Rt(1,3,p),M=Rt(.75,.94,g)*(1-Rt(.97,1,g)*.5);for(let x=0;x<512;x++){const T=v+x,y=t[m|x&255],E=Math.min(x%256,256-x%256),R=1-Rt(1.2,3.2,E),b=(y-.5)*18+(s[T]-.5)*18;let _=107+b,w=108+b,D=103+b;const L=Rt(.46,.78,r[T])*.48+M*.34;_=_*(1-L)+56*L,w=w*(1-L)+58*L,D=D*(1-L)+54*L;const O=Rt(.66,.84,a[T])*.55;O>.01&&(_=_*(1-O)+108*O,w=w*(1-O)+120*O,D=D*(1-O)+96*O);const X=Math.max(R,S*.65);_*=1-X*.24,w*=1-X*.24,D*=1-X*.24;const B=T*4;l[B]=_,l[B+1]=w,l[B+2]=D,l[B+3]=255,f[T]=.55+(s[T]-.5)*.1+(y-.5)*.08+R*.12-S*.08;const H=.86+(y-.5)*.1-L*.08,N=(H<.76?.76:H>.94?.94:H)*255;u[B]=N,u[B+1]=N,u[B+2]=N,u[B+3]=255}}return{map:Ne(c,{colorSpace:te,anisotropy:i}),normalMap:Fn(f,512,512,1.15,!0,{anisotropy:i}),roughnessMap:Ne(d,{colorSpace:Me,anisotropy:i})}}function Ag(i,t){const o=pe(19842),s=ve(512,[{p:9,amp:.5},{p:25,amp:.35},{p:57,amp:.15}],o),r=Ie(512,512),a=Ie(512,512),c=r.data,d=a.data,l=new Float32Array(262144),u=512*.5,f=1/(512*.475);for(let h=0;h<512;h++){const g=h-u,v=g*g,m=h*512,p=(h&255)<<8;for(let S=0;S<512;S++){const M=m+S,x=t[p|S&255],T=S-u,y=Math.sqrt(T*T+v)*f;let E=0,R=0;if(y<=1.04){const H=Math.atan2(g,T),N=(H+Math.PI)*.15915494309189535,V=y>.91?Rt(.91,.94,y)*(1-Rt(1.01,1.04,y)):0,Y=y>.84&&y<.91?Rt(.84,.87,y)*(1-Rt(.89,.91,y)):0,Q=y>.67&&y<.73?Rt(.67,.69,y)*(1-Rt(.71,.73,y)):0,j=y>.46&&y<.52?Rt(.46,.48,y)*(1-Rt(.5,.52,y)):0,nt=y>.24&&y<.3?Rt(.24,.26,y)*(1-Rt(.28,.3,y)):0,A=y<.14?1-Rt(.11,.14,y):0;let F=0;if(y>.24&&y<.88){const K=Math.abs(Math.sin(H*4));F=(1-Rt(.04,.11,K))*Rt(.24,.28,y)*(1-Rt(.85,.88,y))}let k=0;if(y>.73&&y<.85){const K=Rt(.73,.75,y)*(1-Rt(.83,.85,y));k=Math.max(0,Math.sin(H*32))*K}let W=0;if(y>.52&&y<.68){const K=Rt(.52,.54,y)*(1-Rt(.66,.68,y));W=Math.max(0,Math.sin(H*24+Math.sin(y*68)*1.1))*Math.max(0,Math.cos(y*95))*K}let q=0;if(y>.3&&y<.47){const K=Rt(.3,.32,y)*(1-Rt(.45,.47,y));q=Math.max(0,Math.sin(H*16))*Math.max(0,Math.sin(y*82))*K}let $=0;if(y>.14&&y<.24&&($=(1-Rt(.05,.08,Math.abs(Math.sin(H*2))))*Rt(.14,.16,y)*(1-Rt(.22,.24,y))),y>.86&&y<.97){const K=Math.min(Math.abs(N-.25),Math.abs(N-.75));R=(1-Rt(.015,.025,K))*Rt(.86,.88,y)*(1-Rt(.95,.97,y))}E=Math.max(V,Y,Q,j,nt,A,F,k,W,q,$),E>1&&(E=1),E*=1-R}const b=Rt(.35,.8,E),_=Ei(Rt(.38,.72,s[M])*(1-b*.78));let w=38+(s[M]-.5)*14+(x-.5)*10,D=37+(s[M]-.5)*14+(x-.5)*10,L=38+(s[M]-.5)*14+(x-.5)*10;w=w*(1-_*.65)+74*(_*.65),D=D*(1-_*.65)+42*(_*.65),L=L*(1-_*.65)+28*(_*.65),w=w*(1-b*.78)+(98+(x-.5)*14)*(b*.78),D=D*(1-b*.78)+(103+(x-.5)*14)*(b*.78),L=L*(1-b*.78)+(110+(x-.5)*14)*(b*.78),w*=1-R*.75,D*=1-R*.75,L*=1-R*.75;const O=M*4;c[O]=w,c[O+1]=D,c[O+2]=L,c[O+3]=255,l[M]=.25+E*.52-R*.22+(x-.5)*.04;const X=.76-b*.44+_*.14+R*.16,B=(X<.26?.26:X>.9?.9:X)*255;d[O]=B,d[O+1]=B,d[O+2]=B,d[O+3]=255}}return{map:Ne(r,{colorSpace:te,wrapS:Zt,wrapT:Zt,anisotropy:i}),normalMap:Fn(l,512,512,1.9,!1,{wrapS:Zt,wrapT:Zt,anisotropy:i}),roughnessMap:Ne(a,{colorSpace:Me,wrapS:Zt,wrapT:Zt,anisotropy:i})}}function xu(i,t,e){i.fillStyle="#1f1d1b",i.fillRect(0,0,t,18),i.fillRect(0,t-20,t,20),i.fillRect(0,0,18,t),i.fillRect(t-18,0,18,t),i.strokeStyle="rgba(130, 124, 118, 0.22)",i.lineWidth=2,i.strokeRect(18,18,t-36,t-38);{i.save(),i.beginPath(),i.rect(t*.5,18,t*.5-18,t-38),i.clip(),i.fillStyle="rgba(12, 14, 18, 0.22)",i.fillRect(t*.5,18,t*.5-18,t-38),i.strokeStyle="rgba(15, 16, 18, 0.28)",i.lineWidth=1;for(let n=t*.5;n<t-18;n+=4)i.beginPath(),i.moveTo(n,18),i.lineTo(n,t-20),i.stroke();for(let n=18;n<t-20;n+=4)i.beginPath(),i.moveTo(t*.5,n),i.lineTo(t-18,n),i.stroke();i.restore()}i.fillStyle="#252220",i.fillRect(18,Math.round(t*.24),t-36,9),i.fillStyle="#191716",i.fillRect(t*.5-11,16,22,t-34),i.fillStyle="#2e2a27",i.fillRect(t*.5-7,16,6,t-34)}function Rg(i,t){const n=pe(11402),{canvas:o,ctx:s}=He(512,512),{canvas:r,ctx:a}=He(512,512),c=(u,f)=>{const h=u.createRadialGradient(225.28,317.44,24,256,266.24,337.92);f?(h.addColorStop(0,"#ffd48a"),h.addColorStop(.45,"#ffaa47"),h.addColorStop(.85,"#c86a20"),h.addColorStop(1,"#783b14")):(h.addColorStop(0,"#ffe0a8"),h.addColorStop(.45,"#f2a44c"),h.addColorStop(.85,"#a85b22"),h.addColorStop(1,"#623519")),u.fillStyle=h,u.fillRect(0,0,512,512);for(let m=20;m<492;m+=26){const p=.06+n()*.08;u.fillStyle=`rgba(62, 26, 8, ${p.toFixed(3)})`,u.fillRect(m,18,12+n()*8,474)}u.fillStyle="rgba(42, 18, 6, 0.24)",u.fillRect(18,512*.78,476,512*.22);const g=u.getImageData(0,0,512,512),v=g.data;for(let m=0;m<512;m++){const p=(m>>1&255)<<8,S=m*512;for(let M=0;M<512;M++){const T=.9+t[p|M>>1&255]*.2,y=(S+M)*4;v[y]=v[y]*T,v[y+1]=v[y+1]*T,v[y+2]=v[y+2]*T}}u.putImageData(g,0,0)};c(s,!1),c(a,!0),xu(s,512),a.fillStyle="rgba(0, 0, 0, 0.26)",a.fillRect(512*.5,18,512*.5-18,474),a.fillStyle="#000000",a.fillRect(0,0,512,18),a.fillRect(0,492,512,20),a.fillRect(0,0,18,512),a.fillRect(494,0,18,512),a.fillRect(18,Math.round(512*.24),476,9),a.fillRect(512*.5-11,16,22,478);const{canvas:d,ctx:l}=He(512,512);return l.fillStyle="rgb(42, 42, 42)",l.fillRect(0,0,512,512),l.fillStyle="rgb(74, 74, 74)",l.fillRect(512*.5,18,512*.5-18,474),l.fillStyle="rgb(158, 158, 158)",l.fillRect(0,0,512,18),l.fillRect(0,492,512,20),l.fillRect(0,0,18,512),l.fillRect(494,0,18,512),l.fillRect(18,Math.round(512*.24),476,9),l.fillRect(512*.5-11,16,22,478),{map:Ze(o,{colorSpace:te,wrapS:Zt,wrapT:Zt,anisotropy:i}),emissiveMap:Ze(r,{colorSpace:te,wrapS:Zt,wrapT:Zt,anisotropy:i}),roughnessMap:Ze(d,{colorSpace:Me,wrapS:Zt,wrapT:Zt,anisotropy:i})}}function Cg(i){const{canvas:e,ctx:n}=He(512,512),o=n.createLinearGradient(0,0,0,512);o.addColorStop(0,"#161b25"),o.addColorStop(.55,"#1d2431"),o.addColorStop(1,"#12151d"),n.fillStyle=o,n.fillRect(0,0,512,512),n.fillStyle="rgba(10, 12, 16, 0.35)";for(let a=24;a<512*.46;a+=28)n.fillRect(a,18,13,474);xu(n,512);const{canvas:s,ctx:r}=He(512,512);return r.fillStyle="rgb(20, 20, 20)",r.fillRect(0,0,512,512),r.fillStyle="rgb(52, 52, 52)",r.fillRect(512*.5,18,512*.5-18,474),r.fillStyle="rgb(166, 166, 166)",r.fillRect(0,0,512,18),r.fillRect(0,492,512,20),r.fillRect(0,0,18,512),r.fillRect(494,0,18,512),r.fillRect(18,Math.round(512*.24),476,9),r.fillRect(512*.5-11,16,22,478),{map:Ze(e,{colorSpace:te,wrapS:Zt,wrapT:Zt,anisotropy:i}),roughnessMap:Ze(s,{colorSpace:Me,wrapS:Zt,wrapT:Zt,anisotropy:i})}}function Pg(i,t){const{canvas:n,ctx:o}=He(512,512),{canvas:s,ctx:r}=He(512,512),{ctx:a}=He(512,512),{canvas:c,ctx:d}=He(512,512),l=Math.round(512*.69),u=(E,R)=>{const b=E.createRadialGradient(256,143.36,30,256,194.56,286.72);R?(b.addColorStop(0,"#ffd894"),b.addColorStop(.45,"#ffb154"),b.addColorStop(.85,"#d17023"),b.addColorStop(1,"#823f15")):(b.addColorStop(0,"#ffe2ad"),b.addColorStop(.45,"#f2a44c"),b.addColorStop(.85,"#b86222"),b.addColorStop(1,"#723c18")),E.fillStyle=b,E.fillRect(0,0,512,l+6),E.fillStyle="rgba(65, 28, 8, 0.22)",E.fillRect(512*.34,42,16,l-42),E.fillRect(512*.66,65,22,l-65)};u(o,!1),u(r,!0),r.fillStyle="#000000",r.fillRect(0,l,512,512-l),a.fillStyle="rgb(42, 42, 42)",a.fillRect(0,0,512,l),d.fillStyle="rgb(44, 44, 44)",d.fillRect(0,0,512,l);const f=(E,R,b,_,w,D,L)=>{o.fillStyle=w,o.fillRect(E,R,b,_),r.fillStyle="#000000",r.fillRect(E,R,b,_),a.fillStyle=`rgb(${D},${D},${D})`,a.fillRect(E,R,b,_),d.fillStyle=`rgb(${L},${L},${L})`,d.fillRect(E,R,b,_)};f(0,l,512,512-l,"#2e2016",148,168);const h=36,g=512*.5-h-18,v=l+26,m=512-l-46;for(let E=0;E<2;E++){const R=E===0?h:274;f(R-5,v-5,g+10,m+10,"#1f150e",175,174),f(R,v,g,m,"#36251a",96,160),f(R+14,v+12,g-28,m-24,"#291c13",124,166),f(R+20,v+18,g-40,m-36,"#3d2a1d",112,158),o.strokeStyle="#241810",o.lineWidth=4,o.beginPath(),o.ellipse(R+g*.5,v+m*.5,g*.24,m*.26,0,0,Math.PI*2),o.stroke(),a.strokeStyle="rgb(155, 155, 155)",a.lineWidth=4,a.beginPath(),a.ellipse(R+g*.5,v+m*.5,g*.24,m*.26,0,0,Math.PI*2),a.stroke()}const p=9;for(let E=0;E<2;E++){const R=E===0?22:264,_=(E===0?512*.5-8:490)-R;for(let w=1;w<=p;w++){const D=Math.round(R+w/(p+1)*_-4);f(D,14,8,l-12,"#3d2a1d",194,158),o.fillStyle="rgba(255, 180, 95, 0.12)",o.fillRect(D,14,2,l-12)}}f(12,Math.round(512*.14),488,10,"#362418",206,162),f(12,Math.round(512*.36),488,10,"#362418",206,162),f(12,Math.round(512*.54),488,10,"#362418",206,162),f(10,l-8,492,20,"#302016",220,164),f(0,0,18,512,"#2a1c13",240,172),f(494,0,18,512,"#2a1c13",240,172),f(0,0,512,16,"#281a12",242,172),f(0,498,512,14,"#241810",238,178),f(18,16,12,482,"#3b281c",222,164),f(482,16,12,482,"#3b281c",222,164),f(512*.5-12,16,24,482,"#342318",228,164);const S=o.getImageData(0,0,512,512),M=a.getImageData(0,0,512,512),x=S.data,T=M.data,y=new Float32Array(512*512);for(let E=0;E<512;E++){const R=(E&255)<<8,b=E*512,_=an(512*.88,512,E);for(let w=0;w<512;w++){const D=b+w,L=D*4,O=t[R|w&255],X=t[(E>>3&255)<<8|w*2&255],B=T[L]/255;if(B>.3){const H=.88+X*.24-_*.14;x[L]=x[L]*H,x[L+1]=x[L+1]*H,x[L+2]=x[L+2]*H,y[D]=B+(X-.5)*.04}else{const H=.92+O*.16;x[L]=x[L]*H,x[L+1]=x[L+1]*H,x[L+2]=x[L+2]*H,y[D]=B+(O-.5)*.02}}}return o.putImageData(S,0,0),{map:Ze(n,{colorSpace:te,wrapS:Zt,wrapT:Zt,anisotropy:i}),emissiveMap:Ze(s,{colorSpace:te,wrapS:Zt,wrapT:Zt,anisotropy:i}),normalMap:Fn(y,512,512,1.5,!1,{wrapS:Zt,wrapT:Zt,anisotropy:i}),roughnessMap:Ze(c,{colorSpace:Me,wrapS:Zt,wrapT:Zt,anisotropy:i})}}function Lg(i,t){const n=pe(66510),{canvas:o,ctx:s}=He(512,512),{ctx:r}=He(512,512),{canvas:a,ctx:c}=He(512,512),d=ve(512,[{p:8,amp:.5},{p:19,amp:.35},{p:41,amp:.15}],n),l=ve(512,[{px:16,py:3,amp:.55},{px:38,py:7,amp:.3},{px:76,py:13,amp:.15}],n,256);s.fillStyle="rgb(166, 164, 156)",s.fillRect(0,0,512,512),r.fillStyle="rgb(176, 176, 176)",r.fillRect(0,0,512,512),c.fillStyle="rgb(168, 168, 168)",c.fillRect(0,0,512,512),s.fillStyle="#7e7c74",s.fillRect(0,0,512,20),s.fillStyle="#54514a",s.fillRect(0,20,512,5),r.fillStyle="rgb(206, 206, 206)",r.fillRect(0,0,512,20),r.fillStyle="rgb(98, 98, 98)",r.fillRect(0,20,512,5);const u=172,f=266,h=136,g=26,v=48,m=292,p=426;s.fillStyle="#85837b",s.beginPath(),s.roundRect(g,v,m,p,26),s.fill(),r.fillStyle="rgb(142, 142, 142)",r.beginPath(),r.roundRect(g,v,m,p,26),r.fill(),s.save(),s.beginPath(),s.arc(u,f,h,0,Math.PI*2),s.fillStyle="#0d0f12",s.fill(),s.clip(),s.fillStyle="#1b1f26";for(let w=0;w<3;w++)s.save(),s.translate(u,f),s.rotate(.45+w*Math.PI*2/3),s.beginPath(),s.moveTo(0,0),s.bezierCurveTo(42,-55,115,-45,128,12),s.bezierCurveTo(105,42,48,36,0,12),s.closePath(),s.fill(),s.restore();s.fillStyle="#252930",s.beginPath(),s.arc(u,f,28,0,Math.PI*2),s.fill(),s.restore(),r.fillStyle="rgb(20, 20, 20)",r.beginPath(),r.arc(u,f,h,0,Math.PI*2),r.fill(),c.fillStyle="rgb(208, 208, 208)",c.beginPath(),c.arc(u,f,h,0,Math.PI*2),c.fill(),s.save(),r.save(),c.save(),s.beginPath(),s.roundRect(g+6,v+6,m-12,p-12,22),s.clip(),r.beginPath(),r.roundRect(g+6,v+6,m-12,p-12,22),r.clip(),c.beginPath(),c.roundRect(g+6,v+6,m-12,p-12,22),c.clip();for(let w=v+12;w<v+p-8;w+=11)s.fillStyle="#aeaba1",s.fillRect(g,w,m,2),s.fillStyle="#8c8980",s.fillRect(g,w+2,m,3),s.fillStyle="#44413c",s.fillRect(g,w+5,m,1),r.fillStyle="rgb(198, 198, 198)",r.fillRect(g,w,m,5),c.fillStyle="rgb(172, 172, 172)",c.fillRect(g,w,m,5);for(const w of[g+84,g+206])s.fillStyle="#969389",s.fillRect(w,v,7,p),r.fillStyle="rgb(208, 208, 208)",r.fillRect(w,v,7,p),c.fillStyle="rgb(166, 166, 166)",c.fillRect(w,v,7,p);s.restore(),r.restore(),c.restore();const S=338;s.fillStyle="#45423c",s.fillRect(S,24,4,488),r.fillStyle="rgb(88, 88, 88)",r.fillRect(S,24,4,488),s.fillStyle="#b4b1a6",s.fillRect(386,114,78,24),s.strokeStyle="#6f6c64",s.lineWidth=2,s.strokeRect(386,114,78,24),s.fillStyle="#4e555e",s.fillRect(396,122,58,7),r.fillStyle="rgb(196, 196, 196)",r.fillRect(386,114,78,24),s.fillStyle="#7c7870",s.beginPath(),s.roundRect(392,312,66,26,6),s.fill(),r.fillStyle="rgb(112, 112, 112)",r.beginPath(),r.roundRect(392,312,66,26,6),r.fill();const M=[[354,42],[492,42],[354,480],[492,480],[16,480]];for(const[w,D]of M)s.fillStyle="#68594c",s.beginPath(),s.arc(w,D,5,0,Math.PI*2),s.fill(),r.fillStyle="rgb(196, 196, 196)",r.beginPath(),r.arc(w,D,5,0,Math.PI*2),r.fill();const x=s.getImageData(0,0,512,512),T=r.getImageData(0,0,512,512),y=c.getImageData(0,0,512,512),E=x.data,R=T.data,b=y.data,_=new Float32Array(512*512);for(let w=0;w<512;w++){const D=w/512,L=w*512,O=(w&255)<<8,X=1-Rt(.01,.24,D),B=Rt(.76,.99,D);for(let H=0;H<512;H++){const N=L+H,V=N*4,Y=t[O|H&255],Q=R[V]/255;let j=E[V],nt=E[V+1],A=E[V+2],F=b[V]/255;const k=Q>.35?1:.15,q=(Rt(.4,.74,l[N])*(.34+.66*(1-D*.85))*.54+B*.48)*k,$=q>.72?.72:q;j=j*(1-$)+64*$,nt=nt*(1-$)+61*$,A=A*(1-$)+55*$;const K=Math.max(1-Rt(0,.08,H/512),Rt(.92,1,H/512)),yt=1-Rt(0,14,Math.abs(H-S)),wt=X*1.15+B*.5+K*.34+yt*.32,vt=Ei(Rt(.36,.68,d[N]+wt*.46)*wt*k);if(vt>.01){const lt=112+(Y-.5)*36-d[N]*26,Et=55+(Y-.5)*20-d[N]*14,bt=28+(Y-.5)*10;j=j*(1-vt)+lt*vt,nt=nt*(1-vt)+Et*vt,A=A*(1-vt)+bt*vt,.8+vt*.14>F&&(F=.8+vt*.14)}const G=(Y-.5)*10;E[V]=j+G,E[V+1]=nt+G,E[V+2]=A+G;const St=(F+(Y-.5)*.06)*255;b[V]=St,b[V+1]=St,b[V+2]=St,_[N]=Q-vt*.08+(Y-.5)*.012}}return s.putImageData(x,0,0),c.putImageData(y,0,0),{map:Ze(o,{colorSpace:te,wrapS:Zt,wrapT:Zt,anisotropy:i}),normalMap:Fn(_,512,512,1.55,!1,{wrapS:Zt,wrapT:Zt,anisotropy:i}),roughnessMap:Ze(a,{colorSpace:Me,wrapS:Zt,wrapT:Zt,anisotropy:i})}}function Dg(i){const e=pe(99210),{canvas:n,ctx:o}=He(512,512),{canvas:s,ctx:r}=He(512,512);o.clearRect(0,0,512,512),o.fillStyle="rgba(18, 34, 16, 0)",o.fillRect(0,0,512,512),r.fillStyle="rgb(174, 174, 174)",r.fillRect(0,0,512,512);const a=[[256,360,-Math.PI*.5,1.04],[186,336,-Math.PI*.66,.96],[326,334,-Math.PI*.34,.96],[122,286,-Math.PI*.78,.9],[390,282,-Math.PI*.22,.9],[256,272,-Math.PI*.5,1.04],[174,240,-Math.PI*.62,.96],[338,238,-Math.PI*.38,.96],[124,198,-Math.PI*.72,.86],[388,196,-Math.PI*.28,.86],[214,170,-Math.PI*.58,.92],[298,168,-Math.PI*.42,.92],[256,134,-Math.PI*.5,.88],[256,208,-Math.PI*.5,.96]];o.lineCap="round";for(let u=0;u<a.length;u++){const[f,h]=a[u];o.strokeStyle=u%2===0?"#2b1f16":"#211710",o.lineWidth=u===0?12:7,o.beginPath(),o.moveTo(256,432),o.quadraticCurveTo((256+f)*.5+(e()-.5)*24,(432+h)*.5,f,h),o.stroke(),r.strokeStyle="rgb(212, 212, 212)",r.lineWidth=u===0?12:7,r.beginPath(),r.moveTo(256,432),r.quadraticCurveTo((256+f)*.5,(432+h)*.5,f,h),r.stroke()}const c=["#142917","#172e19","#1b351b","#142615"],d=["#1f3e20","#244422","#2a4a24","#1d391e"];for(let u=0;u<a.length;u++){const[f,h,g,v]=a[u],m=34,p=h<255;for(let S=0;S<m;S++){const M=(S/(m-1)-.5)*Math.PI*1.62+(e()-.5)*.16,x=g+M,T=(54+e()*38)*v,y=f+(e()-.5)*18,E=h+(e()-.5)*14;for(let R=-1;R<=1;R+=2){const b=x+R*(.045+e()*.055),_=(e()-.5)*11,w=y+Math.cos(b)*T,D=E+Math.sin(b)*T,L=$t(w,18,494),O=$t(D,18,494),X=(y+L)*.5-Math.sin(b)*_,B=(E+O)*.5+Math.cos(b)*_,H=p&&e()>.32?d:c;o.strokeStyle=H[Math.floor(e()*H.length)],o.lineWidth=2.6+e()*1.3,o.beginPath(),o.moveTo(y,E),o.quadraticCurveTo(X,B,L,O),o.stroke();const N=Math.round((.6+e()*.16)*255);r.strokeStyle=`rgb(${N},${N},${N})`,r.lineWidth=3,r.beginPath(),r.moveTo(y,E),r.quadraticCurveTo(X,B,L,O),r.stroke()}o.fillStyle="#36291b",o.beginPath(),o.arc(y,E,2.4,0,Math.PI*2),o.fill()}}const l=vu(o,512,512,18,34,16);for(let u=0;u<l.length;u++)l[u]=Rt(.14,.48,l[u]);return{map:Ze(n,{colorSpace:te,wrapS:Zt,wrapT:Zt,anisotropy:i}),alphaMap:gu(l,512,512,{wrapS:Zt,wrapT:Zt,anisotropy:i}),roughnessMap:Ze(s,{colorSpace:Me,wrapS:Zt,wrapT:Zt,anisotropy:i})}}function Ig(i){const e=pe(48105),{canvas:n,ctx:o}=He(512,512),{canvas:s,ctx:r}=He(512,512);o.clearRect(0,0,512,512),o.fillStyle="rgba(18, 34, 16, 0)",o.fillRect(0,0,512,512),r.fillStyle="rgb(164, 164, 164)",r.fillRect(0,0,512,512);const a=[["#142612","#1c3419"],["#172d14","#223d1d"],["#1c3419","#264421"],["#203b1c","#2b4d25"],["#264421","#32562a"]],c=[[256,445,256,115],[256,410,130,185],[256,410,382,185],[256,330,155,135],[256,330,355,135],[256,260,110,265],[256,260,400,265]];o.lineCap="round";for(const[u,f,h,g]of c)o.strokeStyle="#292017",o.lineWidth=5,o.beginPath(),o.moveTo(u,f),o.quadraticCurveTo((u+h)*.5,(f+g)*.5+18,h,g),o.stroke(),r.strokeStyle="rgb(208, 208, 208)",r.lineWidth=5,r.beginPath(),r.moveTo(u,f),r.quadraticCurveTo((u+h)*.5,(f+g)*.5+18,h,g),r.stroke();const d=(u,f,h,g,v,m,p)=>{const S=$t(u,108,404),M=$t(f,108,404),x=y=>{y.save(),y.translate(S,M),y.rotate(h),y.beginPath(),y.moveTo(0,0),y.bezierCurveTo(g*.25,-v,g*.72,-v*.78,g,0),y.bezierCurveTo(g*.72,v*.78,g*.25,v,0,0),y.closePath()};x(o);const T=o.createLinearGradient(0,-v,g,v);T.addColorStop(0,m[0]),T.addColorStop(.55,m[1]),T.addColorStop(1,m[0]),o.fillStyle=T,o.fill(),o.strokeStyle="#101f0e",o.lineWidth=1.4,o.stroke(),o.strokeStyle="rgba(18, 36, 15, 0.68)",o.lineWidth=1.6,o.beginPath(),o.moveTo(3,0),o.lineTo(g*.9,0),o.stroke(),o.strokeStyle="rgba(20, 40, 17, 0.52)",o.lineWidth=1;for(let y=.22;y<=.75;y+=.18){const E=g*y,R=v*(1-Math.abs(y-.45)*1.1)*.65;o.beginPath(),o.moveTo(E,0),o.quadraticCurveTo(E+g*.08,-R*.5,E+g*.14,-R),o.moveTo(E,0),o.quadraticCurveTo(E+g*.08,R*.5,E+g*.14,R),o.stroke()}o.restore(),x(r),r.fillStyle=`rgb(${p},${p},${p})`,r.fill(),r.strokeStyle="rgb(176, 176, 176)",r.lineWidth=2,r.beginPath(),r.moveTo(3,0),r.lineTo(g*.88,0),r.stroke(),r.restore()};for(let u=0;u<2;u++){const f=u===0?20:24;for(let h=0;h<f;h++){const g=h/f,v=26+e()*118,m=-Math.PI*.96+g*Math.PI*.92+(e()-.5)*.38,p=256+Math.cos(m)*v*1.1,S=285+Math.sin(m)*v*1.05,M=m+(e()-.5)*.68,x=54+e()*46,T=x*(.29+e()*.1),y=a[u===0?Math.floor(e()*2):2+Math.floor(e()*3)],E=Math.round((.54+e()*.2)*255);d(p,S,M,x,T,y,E)}}const l=vu(o,512,512,18,34,16);for(let u=0;u<l.length;u++)l[u]=Rt(.18,.52,l[u]);return{map:Ze(n,{colorSpace:te,wrapS:Zt,wrapT:Zt,anisotropy:i}),alphaMap:gu(l,512,512,{wrapS:Zt,wrapT:Zt,anisotropy:i}),roughnessMap:Ze(s,{colorSpace:Me,wrapS:Zt,wrapT:Zt,anisotropy:i})}}function Ng(i){const t=i&&i.capabilities&&typeof i.capabilities.getMaxAnisotropy=="function"?Math.min(8,i.capabilities.getMaxAnisotropy()):8;lr=t;const e=xg(pe(104729));return{asphalt:Mg(t,e),blockWall:Sg(t,e),mortar_warm:Ls([144,136,124],21001,t,e),mortar_gray:Ls([120,123,128],21002,t,e),mortar_ochre:Ls([140,126,103],21003,t,e),mortar_sage:Ls([113,121,114],21004,t,e),wood_dark:xl(!1,31001,t,e),wood_fence:xl(!0,31002,t,e),kawara:yg(t,e),galvanized:wg(t,e),concrete_gutter:bg(t,e),metal_grate:Eg(t,e),concrete_pole:Tg(t,e),manhole:Ag(t,e),window_lit:Rg(t,e),window_dark:Cg(t),lattice_door_lit:Pg(t,e),ac_grille:Lg(t,e),pine_needles:Dg(t),broadleaf:Ig(t)}}function Ug(i="三丁目 14-8"){const{canvas:n,ctx:o}=He(256,512);let s=5381;for(let v=0;v<i.length;v++)s=(s<<5)+s+i.charCodeAt(v)|0;const r=pe(s>>>0),a=(s&1)===0,c=o.createLinearGradient(0,0,256,512);a?(c.addColorStop(0,"#185942"),c.addColorStop(.55,"#144c38"),c.addColorStop(1,"#0f3c2c")):(c.addColorStop(0,"#184b7a"),c.addColorStop(.55,"#143f69"),c.addColorStop(1,"#0f3154")),o.fillStyle=c,o.fillRect(0,0,256,512),o.strokeStyle="#ece9df",o.lineWidth=7,o.beginPath(),o.roundRect(16,16,224,480,12),o.stroke();const d=String(i).trim().split(/\s+/),l=d[0]||"",u=d.slice(1).join(" ");o.fillStyle="#f2efe6",o.textAlign="center",o.textBaseline="middle";const f='"Hiragino Kaku Gothic ProN", "Yu Gothic", "Meiryo", "Noto Sans JP", sans-serif';if(u){const v=Array.from(l),m=64,p=290,S=$t(Math.floor((p-m)/Math.max(1,v.length)*.82),34,62);o.font=`700 ${S}px ${f}`;const M=(p-m)/Math.max(1,v.length);for(let T=0;T<v.length;T++){const y=m+M*(T+.5);o.fillStyle="rgba(0,0,0,0.28)",o.fillText(v[T],256*.5+2,y+2),o.fillStyle="#f2efe6",o.fillText(v[T],256*.5,y)}o.fillStyle="rgba(236, 233, 223, 0.72)",o.fillRect(48,308,160,4);const x=u.split(/[-ー−]/);x.length===2?(o.font=`800 64px ${f}`,o.fillText(x[0],256*.5,360),o.fillRect(256*.5-24,396,48,6),o.fillText(x[1],256*.5,438)):(o.font=`800 54px ${f}`,o.fillText(u,256*.5,396))}else{const v=Array.from(l),m=$t(Math.floor(380/Math.max(1,v.length)*.8),32,60);o.font=`700 ${m}px ${f}`;const p=360/Math.max(1,v.length);for(let S=0;S<v.length;S++)o.fillText(v[S],256*.5,76+p*(S+.5))}const h=o.createLinearGradient(0,0,0,512);h.addColorStop(0,"rgba(30, 26, 20, 0.28)"),h.addColorStop(.22,"rgba(30, 26, 20, 0.05)"),h.addColorStop(.85,"rgba(24, 22, 18, 0.04)"),h.addColorStop(1,"rgba(24, 22, 18, 0.34)"),o.fillStyle=h,o.fillRect(0,0,256,512);const g=[[10,10,22],[246,14,18],[12,502,26],[244,500,24],[256*.5,28,12],[256*.5,484,13]];for(const[v,m,p]of g)for(let S=0;S<6;S++){const M=v+(r()-.5)*p,x=m+(r()-.5)*p,T=3+r()*(p*.45);o.fillStyle=S%2===0?"rgba(92, 43, 21, 0.82)":"rgba(54, 26, 15, 0.88)",o.beginPath(),o.ellipse(M,x,T,T*(.6+r()*.7),r()*Math.PI,0,Math.PI*2),o.fill()}for(const[v,m]of[[256*.5,34],[256*.5,478]])o.fillStyle="#291c14",o.beginPath(),o.arc(v,m,8.5,0,Math.PI*2),o.fill(),o.fillStyle="#6c5a4b",o.beginPath(),o.arc(v,m,6,0,Math.PI*2),o.fill(),o.strokeStyle="#1f1610",o.lineWidth=2,o.beginPath(),o.moveTo(v-4,m-1),o.lineTo(v+4,m+1),o.stroke();return Ze(n,{colorSpace:te,wrapS:Zt,wrapT:Zt,anisotropy:lr})}function Fg(i="佐藤"){const{canvas:n,ctx:o}=He(128,256);let s=2166136261;for(let v=0;v<i.length;v++)s^=i.charCodeAt(v),s=Math.imul(s,16777619);const r=pe(s>>>0),a=o.createLinearGradient(0,0,128,256);a.addColorStop(0,"#a6804f"),a.addColorStop(.45,"#b68f5c"),a.addColorStop(1,"#8f6b3e"),o.fillStyle=a,o.fillRect(0,0,128,256);for(let v=2;v<126;v+=2){const m=.04+r()*.09;o.strokeStyle=r()>.45?`rgba(74, 48, 22, ${m.toFixed(3)})`:`rgba(218, 186, 138, ${m.toFixed(3)})`,o.lineWidth=1+r()*1.2,o.beginPath(),o.moveTo(v,0),o.bezierCurveTo(v+(r()-.5)*4,256*.33,v+(r()-.5)*4,256*.66,v+(r()-.5)*3,256),o.stroke()}o.strokeStyle="rgba(42, 26, 12, 0.55)",o.lineWidth=6,o.strokeRect(3,3,122,250),o.strokeStyle="rgba(232, 206, 168, 0.25)",o.lineWidth=2,o.strokeRect(7,7,114,242);const c=o.createLinearGradient(0,0,0,256);c.addColorStop(0,"rgba(35, 22, 10, 0.30)"),c.addColorStop(.25,"rgba(35, 22, 10, 0.0)"),c.addColorStop(.85,"rgba(35, 22, 10, 0.0)"),c.addColorStop(1,"rgba(35, 22, 10, 0.22)"),o.fillStyle=c,o.fillRect(0,0,128,256);const d=Array.from(String(i).trim()||"佐藤"),l=34,f=256-l-30,h=$t(Math.floor(f/Math.max(1,d.length)*.78),26,54);o.fillStyle="#18130f",o.textAlign="center",o.textBaseline="middle",o.font=`700 ${h}px "Yu Mincho", "Hiragino Mincho ProN", "MS PMincho", "Noto Serif JP", serif`;const g=f/Math.max(1,d.length);for(let v=0;v<d.length;v++)o.fillText(d[v],128*.5,l+g*(v+.5));for(const v of[15,241])o.fillStyle="#4a3a26",o.beginPath(),o.arc(128*.5,v,3,0,Math.PI*2),o.fill();return Ze(n,{colorSpace:te,wrapS:Zt,wrapT:Zt,anisotropy:lr})}const _l=`
varying vec3 vLocalDir;

void main() {
  vLocalDir = position;
  vec4 mvPosition = modelViewMatrix * vec4( position, 1.0 );
  gl_Position = projectionMatrix * mvPosition;
}
`,Bg=`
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
`,Og=`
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
`;function kg(){const i=new Po(280,48,32),t={uTime:{value:0},uSunDir:{value:un.SUN_DIR.clone().normalize()}},e=new rn({name:"TwilightVolumetricSky",uniforms:t,vertexShader:_l,fragmentShader:Bg,side:cn,depthWrite:!1,fog:!1,toneMapped:!1}),n=new et(i,e);n.name="SkyDome",n.frustumCulled=!1,n.renderOrder=-10;let o=null,s=null,r=!1;function a(u){r||(t.uTime.value=u)}function c(u){o||(o=new Js(512,{type:Sn,generateMipmaps:!1,minFilter:Fe,magFilter:Fe,colorSpace:Un}));const f=new js,h=new et(i,e);h.frustumCulled=!1,f.add(h);const g=u.getRenderTarget(),v=u.xr.enabled,m=u.toneMapping,p=u.clippingPlanes,S=u.shadowMap.autoUpdate;try{u.xr.enabled=!1,u.toneMapping=An,u.clippingPlanes=[],u.shadowMap.autoUpdate=!1,new Ks(.5,400,o).update(u,f)}finally{f.remove(h),u.shadowMap.autoUpdate=S,u.clippingPlanes=p,u.toneMapping=m,u.xr.enabled=v,u.setRenderTarget(g)}s?s.uniforms.uSkyCube.value=o.texture:s=new rn({name:"TwilightBakedVRSky",uniforms:{uSkyCube:{value:o.texture},uDirectOutput:{value:1}},vertexShader:_l,fragmentShader:Og,side:cn,depthWrite:!1,fog:!1,toneMapped:!0})}function d(u,f,h=!0){u?(f&&!s&&c(f),s&&(s.uniforms.uDirectOutput.value=h?1:0,s.toneMapped=!!h,n.material=s,r=!0)):(n.material=e,r=!1)}function l(u,f){const h=new Js(128,{type:Sn,generateMipmaps:!0,minFilter:li,magFilter:Fe,colorSpace:Un}),g=new js,v=new et(i,e);v.frustumCulled=!1,g.add(v),new Ks(.5,400,h).update(u,g),f.compileCubemapShader();const S=f.fromCubemap(h.texture).texture;return g.remove(v),{envMap:S,cubeRenderTarget:h}}return{mesh:n,uniforms:t,update:a,setVRMode:d,buildEnvMap:l}}class Ml{static fromCubeTexture(t){let e=0;const n=new C,o=new C,s=new Kt,r=[0,0,0,0,0,0,0,0,0],a=new qo,c=a.coefficients;for(let l=0;l<6;l++){const u=t.image[l],f=u.width,h=u.height,g=document.createElement("canvas");g.width=f,g.height=h;const v=g.getContext("2d");v.drawImage(u,0,0,f,h);const m=v.getImageData(0,0,f,h),p=m.data,S=m.width,M=2/S;for(let x=0,T=p.length;x<T;x+=4){s.setRGB(p[x]/255,p[x+1]/255,p[x+2]/255),Sl(s,t.colorSpace);const y=x/4,E=-1+(y%S+.5)*M,R=1-(Math.floor(y/S)+.5)*M;switch(l){case 0:n.set(-1,R,-E);break;case 1:n.set(1,R,E);break;case 2:n.set(-E,1,-R);break;case 3:n.set(-E,-1,R);break;case 4:n.set(-E,R,1);break;case 5:n.set(E,R,-1);break}const b=n.lengthSq(),_=4/(Math.sqrt(b)*b);e+=_,o.copy(n).normalize(),qo.getBasisAt(o,r);for(let w=0;w<9;w++)c[w].x+=r[w]*s.r*_,c[w].y+=r[w]*s.g*_,c[w].z+=r[w]*s.b*_}}const d=4*Math.PI/e;for(let l=0;l<9;l++)c[l].x*=d,c[l].y*=d,c[l].z*=d;return new Oa(a)}static async fromCubeRenderTarget(t,e){const n=t.coordinateSystem===Kn?-1:1;let o=0;const s=new C,r=new C,a=new Kt,c=[0,0,0,0,0,0,0,0,0],d=new qo,l=d.coefficients,u=e.texture.type,f=e.width;let h;t.isWebGLRenderer&&(u===Sn?h=new Uint16Array(f*f*4):h=new Uint8Array(f*f*4));for(let v=0;v<6;v++){t.isWebGLRenderer?await t.readRenderTargetPixelsAsync(e,0,0,f,f,h,v):h=await t.readRenderTargetPixelsAsync(e,0,0,f,f,0,v);const m=2/f;for(let p=0,S=h.length;p<S;p+=4){let M,x,T;u===Sn?(M=Pr.fromHalfFloat(h[p]),x=Pr.fromHalfFloat(h[p+1]),T=Pr.fromHalfFloat(h[p+2])):(M=h[p]/255,x=h[p+1]/255,T=h[p+2]/255),a.setRGB(M,x,T),Sl(a,e.texture.colorSpace);const y=p/4,E=(1-(y%f+.5)*m)*n,R=1-(Math.floor(y/f)+.5)*m;switch(v){case 0:s.set(-1*n,R,E*n);break;case 1:s.set(1*n,R,-E*n);break;case 2:s.set(E,1,-R);break;case 3:s.set(E,-1,R);break;case 4:s.set(E,R,1);break;case 5:s.set(-E,R,-1);break}const b=s.lengthSq(),_=4/(Math.sqrt(b)*b);o+=_,r.copy(s).normalize(),qo.getBasisAt(r,c);for(let w=0;w<9;w++)l[w].x+=c[w]*a.r*_,l[w].y+=c[w]*a.g*_,l[w].z+=c[w]*a.b*_}}const g=4*Math.PI/o;for(let v=0;v<9;v++)l[v].x*=g,l[v].y*=g,l[v].z*=g;return new Oa(d)}}function Sl(i,t){switch(t){case te:i.convertSRGBToLinear();break;case Un:case Me:break;default:console.warn("WARNING: LightProbeGenerator convertColorToLinear() encountered an unsupported color space.");break}return i}const Qt={S_MIN:-10,S_MAX:84,WALK_S_MIN:1.5,WALK_S_MAX:48,ASPHALT_HALF_WIDTH:1.75,GUTTER_INNER:1.75,GUTTER_OUTER:2.17,WALL_LINE:2.22,WALK_HALF_WIDTH:1.88,CROWN_HEIGHT:.032,GUTTER_TOP_Y:.012,LOT_GROUND_Y:.055,CAR_S:41.5,CAR_U:.12};function zg(i){if(i<=8)return 0;const t=i-8;return .00142*Math.pow(t,2.14)}function Hg(i){if(i<=8)return 0;const t=i-8;return .00142*2.14*Math.pow(t,1.14)}function Tn(i,t){const e=Math.abs(t),n=.006*Math.sin(i*.17);if(e<=Qt.ASPHALT_HALF_WIDTH){const s=e/Qt.ASPHALT_HALF_WIDTH,r=Qt.CROWN_HEIGHT*(1-s*s);return Math.max(0,r+n*(1-s*.6))}if(e<=Qt.GUTTER_OUTER)return an(Qt.GUTTER_INNER,Qt.GUTTER_INNER+.04,e)*Qt.GUTTER_TOP_Y;const o=an(Qt.GUTTER_OUTER,Qt.WALL_LINE+.08,e);return Qt.GUTTER_TOP_Y+o*(Qt.LOT_GROUND_Y-Qt.GUTTER_TOP_Y)}function Re(i){const t=zg(i),e=-i,n=Hg(i),o=-1,s=Math.hypot(n,o),r=n/s,a=o/s,c=-a,d=r,l=Math.atan2(r,a);return{s:i,center:new C(t,Tn(i,0),e),tangent:new C(r,0,a),right:new C(c,0,d),yaw:l}}function oe(i,t,e=0,n=!0){const o=Re(i),s=n?Tn(i,t):0;return new C(o.center.x+o.right.x*t,s+e,o.center.z+o.right.z*t)}function _o(i,t){const e=-t,n=Re(e),o=i-n.center.x,s=t-n.center.z,r=o*n.right.x+s*n.right.z;return{s:e,u:r,frame:n}}function Vs(i,t=[],e=.34){const{s:n,u:o,frame:s}=_o(i.x,i.z),r=$t(n,Qt.WALK_S_MIN,Qt.WALK_S_MAX),a=Qt.WALK_HALF_WIDTH-e*.5,c=$t(o,-a,a),d=oe(r,c,0,!0);i.x=d.x,i.z=d.z;for(let l=0;l<t.length;l++){const u=t[l],f=u.minX-e,h=u.maxX+e,g=u.minZ-e,v=u.maxZ+e;if(i.x>f&&i.x<h&&i.z>g&&i.z<v){const m=i.x-f,p=h-i.x,S=i.z-g,M=v-i.z,x=Math.min(m,p,S,M);x===m?i.x=f:x===p?i.x=h:x===S?i.z=g:i.z=v}}return{s:r,u:c,frame:s}}const Vn=[{id:"L0",side:-1,sStart:-8,sEnd:1.2,setback:.7,stories:2,wallStyle:"mortar_warm",lowerStyle:"wood_dark",roofStyle:"gable_parallel",fenceStyle:"block",fenceHeight:1.48,gateS:-2,hasLitGenkan:!1,litUpperWindow:!0,hasBalcony:!1,hasACGround:!0,hasACEave:!1,treePocket:null},{id:"L1",side:-1,sStart:2,sEnd:10.6,setback:.85,stories:2,wallStyle:"mortar_gray",lowerStyle:"mortar_gray",roofStyle:"gable_parallel",fenceStyle:"block",fenceHeight:1.52,gateS:7.4,hasLitGenkan:!0,litUpperWindow:!1,hasBalcony:!1,hasACGround:!1,hasACEave:!0,treePocket:{s:10.2,kind:"shrub"}},{id:"L2",side:-1,sStart:11.4,sEnd:20.8,setback:1.65,stories:2,wallStyle:"wood_dark",lowerStyle:"wood_dark",roofStyle:"hip",fenceStyle:"block",fenceHeight:1.46,gateS:12.6,hasLitGenkan:!0,litUpperWindow:!0,hasBalcony:!0,hasACGround:!0,hasACEave:!1,treePocket:{s:15.8,kind:"hero_pine",leanOver:1.35}},{id:"L3",side:-1,sStart:21.8,sEnd:30.2,setback:1.15,stories:2,wallStyle:"mortar_ochre",lowerStyle:"wood_dark",roofStyle:"gable_front",fenceStyle:"wood_tiled",fenceHeight:1.58,gateS:24.4,hasLitGenkan:!1,litUpperWindow:!0,hasBalcony:!0,hasACGround:!0,hasACEave:!1,treePocket:{s:22.8,kind:"broadleaf",leanOver:1.15}},{id:"L4",side:-1,sStart:31.1,sEnd:39.8,setback:.78,stories:2,wallStyle:"mortar_sage",lowerStyle:"mortar_sage",roofStyle:"gable_parallel",fenceStyle:"block",fenceHeight:1.42,gateS:35.8,hasLitGenkan:!0,litUpperWindow:!1,hasBalcony:!0,hasACGround:!0,hasACEave:!0,treePocket:null},{id:"L5",side:-1,sStart:40.7,sEnd:49.5,setback:1,stories:2,wallStyle:"mortar_warm",lowerStyle:"wood_dark",roofStyle:"hip",fenceStyle:"block",fenceHeight:1.38,gateS:44.5,hasLitGenkan:!0,litUpperWindow:!0,hasBalcony:!1,hasACGround:!0,hasACEave:!1,treePocket:{s:47.6,kind:"broadleaf",leanOver:1.1}},{id:"L6",side:-1,sStart:50.4,sEnd:59.8,setback:.85,stories:2,wallStyle:"mortar_gray",lowerStyle:"galvanized",roofStyle:"gable_parallel",fenceStyle:"block",fenceHeight:1.45,gateS:54,hasLitGenkan:!1,litUpperWindow:!0,hasBalcony:!0,hasACGround:!1,hasACEave:!1,treePocket:null},{id:"L7",side:-1,sStart:60.6,sEnd:71,setback:.9,stories:2,wallStyle:"mortar_ochre",lowerStyle:"wood_dark",roofStyle:"hip",fenceStyle:"wood_tiled",fenceHeight:1.5,gateS:65,hasLitGenkan:!0,litUpperWindow:!0,hasBalcony:!1,hasACGround:!1,hasACEave:!1,treePocket:{s:62.5,kind:"hero_pine",leanOver:1}},{id:"R0",side:1,sStart:-8,sEnd:1.4,setback:.65,stories:2,wallStyle:"mortar_gray",lowerStyle:"wood_dark",roofStyle:"gable_front",fenceStyle:"block",fenceHeight:1.42,gateS:-3.2,hasLitGenkan:!1,litUpperWindow:!1,hasBalcony:!1,hasACGround:!0,hasACEave:!1,treePocket:null},{id:"R1",side:1,sStart:2.3,sEnd:11.2,setback:.72,stories:2,wallStyle:"wood_dark",lowerStyle:"wood_dark",roofStyle:"gable_front",fenceStyle:"block",fenceHeight:1.32,gateS:8.6,hasLitGenkan:!0,litUpperWindow:!1,hasBalcony:!1,hasACGround:!0,hasACEave:!0,treePocket:null},{id:"R2",side:1,sStart:12.1,sEnd:21.6,setback:1.75,stories:2,wallStyle:"mortar_warm",lowerStyle:"mortar_warm",roofStyle:"gable_front",fenceStyle:"block",fenceHeight:1.44,gateS:19.6,hasLitGenkan:!1,litUpperWindow:!0,hasBalcony:!0,hasACGround:!0,hasACEave:!1,treePocket:{s:15.2,kind:"hero_pine",leanOver:1.45}},{id:"R3",side:1,sStart:22.5,sEnd:31.4,setback:.92,stories:2,wallStyle:"mortar_sage",lowerStyle:"wood_dark",roofStyle:"gable_parallel",fenceStyle:"wood_tiled",fenceHeight:1.54,gateS:26.2,hasLitGenkan:!0,litUpperWindow:!0,hasBalcony:!0,hasACGround:!0,hasACEave:!1,treePocket:{s:29.8,kind:"broadleaf",leanOver:1.2}},{id:"R4",side:1,sStart:32.3,sEnd:41,setback:.88,stories:2,wallStyle:"mortar_gray",lowerStyle:"mortar_gray",roofStyle:"hip",fenceStyle:"block",fenceHeight:1.4,gateS:36.4,hasLitGenkan:!0,litUpperWindow:!1,hasBalcony:!1,hasACGround:!0,hasACEave:!0,treePocket:null},{id:"R5",side:1,sStart:41.9,sEnd:51,setback:1.05,stories:2,wallStyle:"wood_dark",lowerStyle:"wood_dark",roofStyle:"gable_parallel",fenceStyle:"block",fenceHeight:1.48,gateS:46.2,hasLitGenkan:!1,litUpperWindow:!0,hasBalcony:!0,hasACGround:!0,hasACEave:!1,treePocket:{s:43.4,kind:"broadleaf",leanOver:1.05}},{id:"R6",side:1,sStart:51.9,sEnd:61.5,setback:.9,stories:2,wallStyle:"mortar_ochre",lowerStyle:"mortar_ochre",roofStyle:"gable_front",fenceStyle:"block",fenceHeight:1.44,gateS:56.5,hasLitGenkan:!0,litUpperWindow:!0,hasBalcony:!1,hasACGround:!1,hasACEave:!1,treePocket:null},{id:"R7",side:1,sStart:62.3,sEnd:73,setback:.85,stories:2,wallStyle:"mortar_warm",lowerStyle:"wood_dark",roofStyle:"hip",fenceStyle:"block",fenceHeight:1.45,gateS:67.5,hasLitGenkan:!1,litUpperWindow:!0,hasBalcony:!1,hasACGround:!1,hasACEave:!1,treePocket:null}],_u=[{s:-4.5,side:1,u:2.02,hasLamp:!1,hasTransformer:!1,hasGuyWire:!1},{s:16.8,side:-1,u:-2,hasLamp:!0,hasTransformer:!0,hasGuyWire:!1},{s:33.8,side:-1,u:-2.02,hasLamp:!0,hasTransformer:!1,hasGuyWire:!1},{s:49.5,side:1,u:2.02,hasLamp:!0,hasTransformer:!0,hasGuyWire:!0},{s:66.5,side:-1,u:-2.02,hasLamp:!0,hasTransformer:!1,hasGuyWire:!1}],Ds=10,yl=new WeakSet;function fo(i,t,e={}){if(!i||!i.isMeshStandardMaterial&&!i.isMeshPhysicalMaterial||yl.has(i))return i;yl.add(i);const n=e.capillaryWet===!1?0:1,o=e.skyOcclusion===!1?0:1,s=e.bounceStrength??1,r=e.wetHeight??.3,c=Object.prototype.hasOwnProperty.call(i,"customProgramCacheKey")&&typeof i.customProgramCacheKey=="function"?i.customProgramCacheKey.bind(i):null;i.customProgramCacheKey=()=>{const u=c?c():"";return u?`${u}|alley_gi_v1`:"alley_gi_v1"};const l=Object.prototype.hasOwnProperty.call(i,"onBeforeCompile")&&typeof i.onBeforeCompile=="function"?i.onBeforeCompile.bind(i):null;return i.onBeforeCompile=(u,f)=>{l&&l(u,f),u.uniforms.uGiBouncePos=t.uGiBouncePos,u.uniforms.uGiBounceCol=t.uGiBounceCol,u.uniforms.uGiSkyBounce=t.uGiSkyBounce,u.uniforms.uGiTime=t.uGiTime,u.uniforms.uGiCapillaryWet={value:n},u.uniforms.uGiSkyOcclusion={value:o},u.uniforms.uGiBounceStrength={value:s},u.uniforms.uGiWetHeight={value:r};const h=`varying vec3 vGiWorldPos;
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
${p}`)},i.needsUpdate=!0,i}function Gg(i){const t=i.sh;t.coefficients[0].set(.19,.24,.4),t.coefficients[1].set(.14,.19,.36),t.coefficients[2].set(-.14,-.07,-.04),t.coefficients[3].set(-.03,-.02,.01),t.coefficients[4].set(0,0,0),t.coefficients[5].set(-.015,-.01,.01),t.coefficients[6].set(.025,.035,.075),t.coefficients[7].set(.03,.015,.01),t.coefficients[8].set(-.015,-.01,.02)}function Wg(){const t=document.createElement("canvas");t.width=128,t.height=128;const e=t.getContext("2d"),n=128*.5,o=e.createRadialGradient(n,n,0,n,n,n);o.addColorStop(0,"rgba(255, 255, 255, 1.0)"),o.addColorStop(.16,"rgba(255, 240, 220, 0.68)"),o.addColorStop(.42,"rgba(255, 210, 175, 0.20)"),o.addColorStop(.72,"rgba(255, 185, 145, 0.04)"),o.addColorStop(1,"rgba(255, 180, 140, 0.0)"),e.fillStyle=o,e.fillRect(0,0,128,128);const s=new Ve(t);return s.colorSpace=te,s.needsUpdate=!0,s}function Vg(i,t,e,n){t.shadowMap.enabled=!0,t.shadowMap.type=Va,t.extensions.get("EXT_color_buffer_float"),t.extensions.get("EXT_color_buffer_half_float");const o={uGiBouncePos:{value:Array.from({length:Ds},()=>new be(0,-100,0,0))},uGiBounceCol:{value:Array.from({length:Ds},()=>new be(0,0,0,0))},uGiSkyBounce:{value:new Kt(2833768)},uGiTime:{value:0}},s=new ka(t),{envMap:r,cubeRenderTarget:a}=e.buildEnvMap(t,s);s.dispose(),i.environment=r,i.environmentIntensity=.72;const c=new Oa;c.name="AlleyTwilightLightProbe",c.intensity=.62,Gg(c),i.add(c);let d=!1;t.capabilities.textureTypeReadable(Sn)&&Ml.fromCubeRenderTarget(t,a).then(y=>{if(!d)c.sh.copy(y.sh);else for(let E=0;E<9;E++)c.sh.coefficients[E].lerp(y.sh.coefficients[E],.35)}).catch(()=>{});const l=new C(un.SUN_DIR.x,.36,un.SUN_DIR.z).normalize(),u=new Pf(16754294,.52);u.name="TwilightSunRimLight",u.target.position.set(2.2,0,-28),u.position.copy(u.target.position).addScaledVector(l,68),u.castShadow=!0,u.shadow.mapSize.set(2048,2048),u.shadow.bias=-4e-4,u.shadow.normalBias=.025,u.shadow.camera.near=6,u.shadow.camera.far=135,u.shadow.camera.left=-24,u.shadow.camera.right=24,u.shadow.camera.top=20,u.shadow.camera.bottom=-16,u.shadow.camera.updateProjectionMatrix(),i.add(u),i.add(u.target);const f=new Ef(5403832,2499368,.42);f.name="TwilightHemisphereFill",i.add(f);const h=Wg(),g=new le;g.name="AlleyAnchorLights",i.add(g);const v=[],m=new Kt;function p(){for(v.length=0;g.children.length>0;){const y=g.children[0];g.remove(y),y.material&&y.material.dispose()}for(let y=0;y<Ds;y++)o.uGiBouncePos.value[y].set(0,-100,0,0),o.uGiBounceCol.value[y].set(0,0,0,0)}function S(y,E,R,b){const _=new ru({map:h,color:E,transparent:!0,opacity:b,blending:qs,depthWrite:!1,fog:!1,toneMapped:!1}),w=new sf(_);w.position.copy(y),w.scale.set(R,R,1),g.add(w),v.push({sprite:w,baseScale:R,baseOpacity:b,phase:y.z*.73+y.x*1.1})}function M(){p();const y=n?.lightAnchors??[];if(y.length===0)return;const E=[],R=[],b=[];for(let N=0;N<y.length;N++){const V=y[N];!V||!V.position||(V.type==="streetlamp"?E.push(V):V.type==="headlight"?R.push(V):b.push(V))}E.sort((N,V)=>V.position.z-N.position.z);const _=16756306,w=16751938,D=16773330,L=3;for(let N=0;N<E.length;N++){const V=E[N],Y=_,Q=(V.intensity??12)*1.48,j=Math.max(V.distance??16.5,18);if(N<L){const nt=new Xc(Y,Q,j,1.65);nt.position.copy(V.position),N===0&&V.castShadow!==!1&&(nt.castShadow=!0,nt.shadow.mapSize.set(512,512),nt.shadow.bias=-.0015,nt.shadow.normalBias=.03,nt.shadow.camera.near=.25,nt.shadow.camera.far=j),g.add(nt)}S(V.position,Y,1.55,.42)}for(let N=0;N<R.length;N++){const V=R[N],Y=D,Q=(V.intensity??36)*1.45,j=Math.max(V.distance??38,42),nt=(V.direction?V.direction.clone():new C(-.08,-.09,1)).normalize(),A=new Af(Y,Q,j,V.angle??Math.PI*.21,.62,1.35);A.position.copy(V.position),A.target.position.copy(V.position).addScaledVector(nt,14),N===0&&V.castShadow!==!1&&(A.castShadow=!0,A.shadow.mapSize.set(512,512),A.shadow.bias=-8e-4,A.shadow.normalBias=.02,A.shadow.camera.near=.5,A.shadow.camera.far=j),g.add(A),g.add(A.target),S(V.position,Y,1.55,.5)}const O=new C(0,1.56,-12);b.sort((N,V)=>{const Y=(N.type==="porch"?-14:0)+(N.position.y<3?-8:6)+N.position.distanceTo(O),Q=(V.type==="porch"?-14:0)+(V.position.y<3?-8:6)+V.position.distanceTo(O);return Y-Q});const X=6;for(let N=0;N<b.length;N++){const V=b[N],Y=V.type==="porch",Q=w;if(N<X){const j=Y?(V.intensity??3.2)*2.05:(V.intensity??2)*1.6,nt=Y?Math.max(V.distance??7.2,8):Math.max(V.distance??6.6,7.2),A=new Xc(Q,j,nt,Y?1.85:1.9);A.position.copy(V.position),g.add(A)}Y&&S(V.position,Q,.78,.3)}const B=[...E.map(N=>({a:N,weight:100-Math.abs(N.position.z+20)*.5,isHeadlight:!1})),...R.map(N=>({a:N,weight:85,isHeadlight:!0})),...b.map(N=>({a:N,weight:(N.type==="porch"?58:34)-Math.abs(N.position.z+18)*.6-Math.max(0,N.position.y-2.2)*4,isHeadlight:!1}))];B.sort((N,V)=>V.weight-N.weight);const H=Math.min(Ds,B.length);for(let N=0;N<H;N++){const{a:V,isHeadlight:Y}=B[N],Q=Y?D:V.type==="streetlamp"?_:w;m.setHex(Q);let j=V.position.x,nt=V.position.z,A=7.5,F=.38;if(Y){const k=V.direction?V.direction:new C(-.08,-.1,1);j+=k.x*5,nt+=k.z*5,A=12.5,F=.5}else V.type==="streetlamp"?(A=10.5,F=.48):V.type==="porch"?(j*=.88,A=6.8,F=.38):(A=6.2,F=.35);o.uGiBouncePos.value[N].set(j,.05,nt,A),o.uGiBounceCol.value[N].set(m.r,m.g,m.b,F)}}function x(){const y=new Js(64,{type:Sn,generateMipmaps:!1,minFilter:Fe,magFilter:Fe,colorSpace:Un}),E=new Ks(.15,240,y),R=oe(14,0,1.6,!0);return E.position.copy(R),E.update(t,i),t.capabilities.textureTypeReadable(Sn)?Ml.fromCubeRenderTarget(t,y).then(b=>{d=!0;for(let _=0;_<9;_++)c.sh.coefficients[_].lerp(b.sh.coefficients[_],.45);return c}).catch(()=>c).finally(()=>{y.dispose()}):(y.dispose(),Promise.resolve(c))}function T(y){o.uGiTime.value=y;for(let E=0;E<v.length;E++){const R=v[E],b=1+.025*Math.sin(y*2.1+R.phase);R.sprite.scale.setScalar(R.baseScale*b),R.sprite.material.opacity=R.baseOpacity*(.96+.04*Math.cos(y*1.7+R.phase))}}return{envMap:r,giUniforms:o,lightProbe:c,populateAnchorLights:M,captureSceneGIProbe:x,update:T}}function Xg(i,t={}){const e=t.planeY??un.REFLECTION_PLANE_Y,n=t.scale??.55;let o=t.vrResolution??256,s=t.vrFrameInterval??3,r=1,a=!0;const c=new Lt;i.getDrawingBufferSize(c);const d=Math.max(2,Math.floor(c.x*n)),l=Math.max(2,Math.floor(c.y*n)),u=new jn(d,l,{type:Sn,format:Mn,minFilter:Fe,magFilter:Fe,depthBuffer:!0,generateMipmaps:!1,colorSpace:Un}),f=new pn,h=new Vt,g=new C,v=new C,m=new C,p=new C,S=new Vt,M=new Ge(0,0,0,"YXZ"),x=new De,T=new wi(new C(0,1,0),-e+.02);let y=!1,E=0;function R(D,L){if(y)return;const O=i.getPixelRatio(),X=Math.max(2,Math.floor(D*O*n)),B=Math.max(2,Math.floor(L*O*n));(X!==u.width||B!==u.height)&&u.setSize(X,B)}function b(D,L=window.innerWidth,O=window.innerHeight){y=!!D,E=0,y?(u.width!==o||u.height!==o)&&u.setSize(o,o):R(L,O)}function _(D={}){typeof D.enabled=="boolean"&&(a=D.enabled),typeof D.vrResolution=="number"&&(o=Math.max(64,Math.floor(D.vrResolution)),y&&u.setSize(o,o)),typeof D.vrFrameInterval=="number"&&(s=Math.max(1,Math.floor(D.vrFrameInterval))),typeof D.desktopFrameInterval=="number"&&(r=Math.max(1,Math.floor(D.desktopFrameInterval))),E=0}function w(D,L,O=[],X=null){if(!L||!a)return;const B=!!(i.xr&&i.xr.isPresenting),H=B?s:r;if(H>1){const q=E%H===0;if(E+=1,!q)return}if(B&&X&&X.position&&X.quaternion?(g.copy(X.position),M.setFromQuaternion(X.quaternion,"YXZ"),M.x=$t(M.x,-.52,.35),M.z=0,x.setFromEuler(M),S.makeRotationFromQuaternion(x)):(L.updateMatrixWorld(),g.setFromMatrixPosition(L.matrixWorld),S.extractRotation(L.matrixWorld)),g.y<=e)return;f.position.set(g.x,2*e-g.y,g.z),v.set(0,0,-1).applyMatrix4(S).add(g),m.set(v.x,2*e-v.y,v.z),p.set(0,1,0).applyMatrix4(S),p.y=-p.y,f.up.copy(p),f.lookAt(m),B?(f.fov=112,f.aspect=1,f.near=.08,f.far=340,f.zoom=1,f.updateProjectionMatrix()):(f.fov=L.fov,f.aspect=L.aspect,f.near=L.near,f.far=L.far,f.zoom=L.zoom,f.projectionMatrix.copy(L.projectionMatrix),f.projectionMatrixInverse.copy(L.projectionMatrixInverse)),f.updateMatrixWorld(),h.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),h.multiply(f.projectionMatrix),h.multiply(f.matrixWorldInverse);const N=Array.isArray(O)?O:[O],V=new Array(N.length);for(let q=0;q<N.length;q++){const $=N[q];$&&(V[q]=$.visible,$.visible=!1)}const Y=i.getRenderTarget(),Q=i.getActiveCubeFace(),j=i.getActiveMipmapLevel(),nt=i.xr.enabled,A=i.shadowMap.autoUpdate,F=i.clippingPlanes,k=i.autoClear,W=i.toneMapping;try{i.xr.enabled=!1,i.toneMapping=An,i.shadowMap.autoUpdate=!1,i.clippingPlanes=[T],i.setRenderTarget(u),i.state.buffers.depth.setMask(!0),i.autoClear=!0,i.clear(),i.render(D,f)}finally{for(let q=0;q<N.length;q++){const $=N[q];$&&($.visible=V[q])}i.toneMapping=W,i.clippingPlanes=F,i.shadowMap.autoUpdate=A,i.xr.enabled=nt,i.autoClear=k,i.setRenderTarget(Y,Q,j)}}return{renderTarget:u,texture:u.texture,textureMatrix:h,planeY:e,update:w,setSize:R,setVRMode:b,setConfig:_}}const Vo=`
varying vec2 vUv;

void main() {
  vUv = uv;
  gl_Position = vec4( position.xy, 0.0, 1.0 );
}
`,qg=`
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
`,Yg=`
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
`,$g=`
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
`,Zg=`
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
`,Kg=`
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
`;function Jg(){const i=new Se,t=new Float32Array([-1,-1,0,3,-1,0,-1,3,0]),e=new Float32Array([0,0,2,0,0,2]);return i.setAttribute("position",new Pe(t,3)),i.setAttribute("uv",new Pe(e,2)),i}function $r(i,t,e=0,n=!1){return new jn(Math.max(1,i),Math.max(1,t),{type:Sn,format:Mn,minFilter:Fe,magFilter:Fe,depthBuffer:n,resolveDepthBuffer:!1,generateMipmaps:!1,samples:e,colorSpace:Un})}function jg(i,t,e){i.extensions.get("EXT_color_buffer_float"),i.extensions.get("EXT_color_buffer_half_float"),i.toneMapping=An,i.outputColorSpace=te;const n=i.capabilities.maxSamples||0,o=n>=4?4:n>=2?2:0,s=new Lt;i.getDrawingBufferSize(s);let r=Math.max(2,s.x),a=Math.max(2,s.y);const c=$r(r,a,o,!0),d=5,l=[],u=[];for(let V=0;V<d;V++){const Y=1<<V+1,Q=Math.max(1,Math.floor(r/Y)),j=Math.max(1,Math.floor(a/Y));l.push($r(Q,j,0,!1)),V<d-1&&u.push($r(Q,j,0,!1))}const f=new jn(16,16,{type:Jn,format:Mn,minFilter:mn,magFilter:mn,depthBuffer:!1,generateMipmaps:!1}),h=new Uint8Array(256*4),g=Jg(),v=new rc(-1,1,1,-1,0,1),m=new js,p=new et(g,null);p.frustumCulled=!1,m.add(p);const S={uExposure:{value:1.08},uBloomIntensity:{value:.24},uThreshold:{value:1.35},uKnee:{value:.65},uSpread:{value:1.05},uDistortion:{value:.032},uChroma:{value:.0014},uGrain:{value:.022},uVignette:{value:.24},uTime:{value:0}},M=new rn({name:"BloomPrefilter",vertexShader:Vo,fragmentShader:qg,uniforms:{tDiffuse:{value:c.texture},uTexelSize:{value:new Lt(1/r,1/a)},uThreshold:S.uThreshold,uKnee:S.uKnee},depthTest:!1,depthWrite:!1,toneMapped:!1,fog:!1}),x=new rn({name:"BloomDownsample",vertexShader:Vo,fragmentShader:Yg,uniforms:{tDiffuse:{value:null},uTexelSize:{value:new Lt}},depthTest:!1,depthWrite:!1,toneMapped:!1,fog:!1}),T=new rn({name:"BloomUpsample",vertexShader:Vo,fragmentShader:$g,uniforms:{tLowMip:{value:null},tCurrMip:{value:null},uTexelSize:{value:new Lt},uSpread:S.uSpread},depthTest:!1,depthWrite:!1,toneMapped:!1,fog:!1}),y=new rn({name:"AutoExposureLogLum",vertexShader:Vo,fragmentShader:Zg,uniforms:{tScene:{value:c.texture}},depthTest:!1,depthWrite:!1,toneMapped:!1,fog:!1}),E=new rn({name:"BodyCamAgXComposite",vertexShader:Vo,fragmentShader:Kg,uniforms:{tScene:{value:c.texture},tBloom:{value:u[0].texture},uExposure:S.uExposure,uBloomIntensity:S.uBloomIntensity,uDistortion:S.uDistortion,uChroma:S.uChroma,uGrain:S.uGrain,uVignette:S.uVignette,uTime:S.uTime},depthTest:!1,depthWrite:!1,toneMapped:!1,fog:!1});let R=1.08,b=1.08,_=1,w=0,D=0;function L(V,Y){p.material=V,i.setRenderTarget(Y),i.render(m,v)}function O(V){L(y,f),i.readRenderTargetPixels(f,0,0,16,16,h);let Y=0,Q=0,j=0;for(let nt=0;nt<16;nt++){const A=(nt+.5)/16-.5;for(let F=0;F<16;F++){const k=(F+.5)/16-.5,W=.25+1.35*Math.exp(-(k*k+A*A)*5.2),q=(nt*16+F)*4,yt=(h[q]*256+h[q+1])/65535*11-7,wt=h[q+2]/255*4;Y+=yt*W,Q+=wt*W,j+=W}}if(j>.001){const nt=Y/j,A=Q/j,F=Math.pow(2,nt),k=A*A,W=Math.max(.5*F+.5*k,.015),K=1.08*Math.pow(.09/W,.33)*_;b=Math.min(1.55,Math.max(.65,K)),V&&(R=b)}}function X(V,Y){const Q=i.getPixelRatio();r=Math.max(2,Math.floor(V*Q)),a=Math.max(2,Math.floor(Y*Q)),c.setSize(r,a);for(let j=0;j<d;j++){const nt=1<<j+1,A=Math.max(1,Math.floor(r/nt)),F=Math.max(1,Math.floor(a/nt));l[j].setSize(A,F),j<d-1&&u[j].setSize(A,F)}}function B(V=.016,Y){const Q=Math.min(Math.max(Number.isFinite(V)?V:.016,0),.1);Y!==void 0&&Number.isFinite(Y)?D=Y:D+=Q,S.uTime.value=D;const j=i.autoClear,nt=i.getRenderTarget();try{i.autoClear=!0,i.setRenderTarget(c),i.clear(),i.render(t,e),(w===0||w%4===0)&&O(w===0);const A=1-Math.exp(-1.8*Q);R+=(b-R)*A,S.uExposure.value=R,M.uniforms.uTexelSize.value.set(1/r,1/a),L(M,l[0]);for(let F=1;F<d;F++){const k=l[F-1];x.uniforms.tDiffuse.value=k.texture,x.uniforms.uTexelSize.value.set(1/k.width,1/k.height),L(x,l[F])}for(let F=d-2;F>=0;F--){const k=F===d-2?l[F+1]:u[F+1],W=l[F];T.uniforms.tLowMip.value=k.texture,T.uniforms.tCurrMip.value=W.texture,T.uniforms.uTexelSize.value.set(1/k.width,1/k.height),L(T,u[F])}L(E,null)}finally{i.autoClear=j,nt!==null&&i.setRenderTarget(nt)}w++}function H(){return R}function N(V){_=Math.max(.1,Number(V)||1)}return{render:B,setSize:X,getExposure:H,setExposureBias:N,uniforms:S}}function Qn(i,t=!1){const e=i[0].index!==null,n=new Set(Object.keys(i[0].attributes)),o=new Set(Object.keys(i[0].morphAttributes)),s={},r={},a=i[0].morphTargetsRelative,c=new Se;let d=0;for(let l=0;l<i.length;++l){const u=i[l];let f=0;if(e!==(u.index!==null))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+l+". All geometries must have compatible attributes; make sure index attribute exists among all geometries, or in none of them."),null;for(const h in u.attributes){if(!n.has(h))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+l+'. All geometries must have compatible attributes; make sure "'+h+'" attribute exists among all geometries, or in none of them.'),null;s[h]===void 0&&(s[h]=[]),s[h].push(u.attributes[h]),f++}if(f!==n.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+l+". Make sure all geometries have the same number of attributes."),null;if(a!==u.morphTargetsRelative)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+l+". .morphTargetsRelative must be consistent throughout all geometries."),null;for(const h in u.morphAttributes){if(!o.has(h))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+l+".  .morphAttributes must be consistent throughout all geometries."),null;r[h]===void 0&&(r[h]=[]),r[h].push(u.morphAttributes[h])}if(t){let h;if(e)h=u.index.count;else if(u.attributes.position!==void 0)h=u.attributes.position.count;else return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+l+". The geometry must have either an index or a position attribute"),null;c.addGroup(d,h,l),d+=h}}if(e){let l=0;const u=[];for(let f=0;f<i.length;++f){const h=i[f].index;for(let g=0;g<h.count;++g)u.push(h.getX(g)+l);l+=i[f].attributes.position.count}c.setIndex(u)}for(const l in s){const u=wl(s[l]);if(!u)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+l+" attribute."),null;c.setAttribute(l,u)}for(const l in r){const u=r[l][0].length;if(u===0)break;c.morphAttributes=c.morphAttributes||{},c.morphAttributes[l]=[];for(let f=0;f<u;++f){const h=[];for(let v=0;v<r[l].length;++v)h.push(r[l][v][f]);const g=wl(h);if(!g)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+l+" morphAttribute."),null;c.morphAttributes[l].push(g)}}return c}function wl(i){let t,e,n,o=-1,s=0;for(let d=0;d<i.length;++d){const l=i[d];if(t===void 0&&(t=l.array.constructor),t!==l.array.constructor)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.array must be of consistent array types across matching attributes."),null;if(e===void 0&&(e=l.itemSize),e!==l.itemSize)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.itemSize must be consistent across matching attributes."),null;if(n===void 0&&(n=l.normalized),n!==l.normalized)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.normalized must be consistent across matching attributes."),null;if(o===-1&&(o=l.gpuType),o!==l.gpuType)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.gpuType must be consistent across matching attributes."),null;s+=l.count*e}const r=new t(s),a=new Pe(r,e,n);let c=0;for(let d=0;d<i.length;++d){const l=i[d];if(l.isInterleavedBufferAttribute){const u=c/e;for(let f=0,h=l.count;f<h;f++)for(let g=0;g<e;g++){const v=l.getComponent(f,g);a.setComponent(f+u,g,v)}}else r.set(l.array,c);c+=l.count*e}return o!==void 0&&(a.gpuType=o),a}function Xo(i){return i?i.isTexture?{map:i,normalMap:null,roughnessMap:null,puddleMap:null}:{map:i.map||null,normalMap:i.normalMap||null,roughnessMap:i.roughnessMap||null,bumpMap:i.bumpMap||null,puddleMap:i.puddleMap||null}:{map:null,normalMap:null,roughnessMap:null,puddleMap:null}}function Gi(i,t,e,{srgb:n=!0,repeat:o=[1,1]}={}){const s=document.createElement("canvas");s.width=i,s.height=t;const r=s.getContext("2d");e(r,i,t);const a=new Ve(s);return a.wrapS=We,a.wrapT=We,a.repeat.set(o[0],o[1]),a.colorSpace=n?te:Me,a.anisotropy=8,a.needsUpdate=!0,a}function Qg(){const i=pe(9101),t=Gi(512,512,(n,o,s)=>{n.fillStyle="#36383d",n.fillRect(0,0,o,s);for(let r=0;r<16e3;r++){const a=i()*o,c=i()*s,d=Math.floor(38+i()*48);n.fillStyle=`rgb(${d},${d+1},${d+3})`,n.fillRect(a,c,1+i()*2,1+i()*2)}n.strokeStyle="rgba(12,13,16,0.72)",n.lineWidth=1.4;for(let r=0;r<18;r++){n.beginPath();let a=i()*o,c=i()*s;n.moveTo(a,c);for(let d=0;d<10;d++)a+=(i()-.5)*34,c+=(i()-.5)*34,n.lineTo(a,c);n.stroke()}}),e=Gi(256,256,(n,o,s)=>{n.fillStyle="#d4d4d4",n.fillRect(0,0,o,s);for(let r=0;r<4e3;r++){const a=Math.floor(175+i()*70);n.fillStyle=`rgb(${a},${a},${a})`,n.fillRect(i()*o,i()*s,2,2)}},{srgb:!1});return{map:t,normalMap:null,roughnessMap:e,puddleMap:null}}function t1(){const i=pe(4012);return{map:Gi(256,256,(e,n,o)=>{e.fillStyle="#6c6b66",e.fillRect(0,0,n,o);for(let s=0;s<5500;s++){const r=Math.floor(86+i()*52);e.fillStyle=`rgba(${r},${r-1},${r-3},0.35)`,e.fillRect(i()*n,i()*o,1+i()*3,1+i()*3)}for(let s=0;s<40;s++){const r=Math.floor(45+i()*30);e.fillStyle=`rgba(${r},${r+2},${r-4},0.16)`,e.beginPath(),e.arc(i()*n,i()*o,8+i()*20,0,Math.PI*2),e.fill()}})}}function e1(){const i=pe(7711),t=Gi(256,256,(n,o,s)=>{n.fillStyle="#3f2e24",n.fillRect(0,0,o,s);for(let a=0;a<1800;a++)n.fillStyle=i()>.5?"rgba(92,54,32,0.28)":"rgba(28,24,22,0.3)",n.fillRect(i()*o,i()*s,3+i()*7,2+i()*5);n.strokeStyle="rgba(130,115,105,0.45)",n.lineWidth=2.2;const r=16;for(let a=0;a<s;a+=r)for(let c=0;c<o;c+=r){const d=(c/r+a/r|0)%2===0;n.beginPath(),d?(n.moveTo(c+4,a+4),n.lineTo(c+12,a+12)):(n.moveTo(c+12,a+4),n.lineTo(c+4,a+12)),n.stroke()}}),e=Gi(256,256,(n,o,s)=>{n.fillStyle="#606060",n.fillRect(0,0,o,s),n.strokeStyle="#ececec",n.lineWidth=3;const r=16;for(let a=0;a<s;a+=r)for(let c=0;c<o;c+=r){const d=(c/r+a/r|0)%2===0;n.beginPath(),d?(n.moveTo(c+4,a+4),n.lineTo(c+12,a+12)):(n.moveTo(c+12,a+4),n.lineTo(c+4,a+12)),n.stroke()}},{srgb:!1});return{map:t,bumpMap:e}}function n1(){return{map:Gi(256,256,(t,e,n)=>{const o=e*.5,s=n*.5;t.fillStyle="#2d2f33",t.fillRect(0,0,e,n),t.strokeStyle="#52565c",t.lineWidth=4;for(let r=24;r<=112;r+=22)t.beginPath(),t.arc(o,s,r,0,Math.PI*2),t.stroke();for(let r=0;r<16;r++){const a=r/16*Math.PI*2;t.beginPath(),t.moveTo(o+Math.cos(a)*26,s+Math.sin(a)*26),t.lineTo(o+Math.cos(a)*114,s+Math.sin(a)*114),t.stroke()}}),normalMap:null,roughnessMap:null}}function i1(){return Gi(128,160,(i,t,e)=>{i.fillStyle="#2a2d31",i.fillRect(0,0,t,e),i.strokeStyle="#4e545c",i.lineWidth=6,i.strokeRect(8,8,t-16,e-16),i.fillStyle="#60666e",i.font="bold 26px sans-serif",i.textAlign="center",i.textBaseline="middle",i.fillText("仕切弁",t/2,e/2)})}function o1(i,t){const e=Qt.S_MIN,n=Qt.S_MAX,o=Qt.ASPHALT_HALF_WIDTH+.035,s=240,r=28,a=r+1,c=s+1,d=a*c,l=new Float32Array(d*3),u=new Float32Array(d*2),f=new Float32Array(d*2),h=t>8||i>8;let g=0,v=0;for(let S=0;S<=s;S++){const M=S/s,x=e+M*(n-e),T=Re(x);for(let y=0;y<=r;y++){const E=y/r,R=-o+E*(o*2),b=Math.abs(R);let _;if(b<=Qt.ASPHALT_HALF_WIDTH)_=Tn(x,R);else{const w=b-Qt.ASPHALT_HALF_WIDTH;_=Math.max(-.012,Tn(x,Qt.ASPHALT_HALF_WIDTH)-w*.25)}l[g]=T.center.x+T.right.x*R,l[g+1]=_,l[g+2]=T.center.z+T.right.z*R,h?(u[v]=E,u[v+1]=M):(u[v]=(R+o)/(2.5*Math.max(i,.5)),u[v+1]=(x-e)/(2.5*Math.max(t,.5))),f[v]=x,f[v+1]=R,g+=3,v+=2}}const m=[];for(let S=0;S<s;S++)for(let M=0;M<r;M++){const x=S*a+M,T=x+1,y=(S+1)*a+M,E=y+1;m.push(x,T,E),m.push(x,E,y)}const p=new Se;return p.setAttribute("position",new Pe(l,3)),p.setAttribute("uv",new Pe(u,2)),p.setAttribute("aAlleyCoord",new Pe(f,2)),p.setIndex(m),p.computeVertexNormals(),p}function s1(i,t,e,n){const o=new Ut({map:i.map||null,normalMap:i.normalMap||null,normalScale:new Lt(1.15,1.15),roughnessMap:i.roughnessMap||null,roughness:1,metalness:.04,envMapIntensity:1});typeof n=="function"&&n(o,e);const s=o.onBeforeCompile,r=o.customProgramCacheKey?o.customProgramCacheKey.bind(o):null,a=i.puddleMap||null,c=t?.texture||null,d=t?.textureMatrix?.value||t?.textureMatrix,l={uPuddleMap:{value:a},uHasPuddleMap:{value:a?1:0},uReflectionMap:{value:c},uHasReflection:{value:c?1:0},uReflectionMatrix:{value:d&&d.isMatrix4?d.clone():new Vt},uTime:{value:0}};return o.customProgramCacheKey=()=>(r?r():"")+"|alley_wet_asphalt_v2",o.onBeforeCompile=(u,f)=>{typeof s=="function"&&s(u,f),Object.assign(u.uniforms,l),u.vertexShader=u.vertexShader.replace("#include <common>",`#include <common>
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
}${x}
`)},{mat:o,customUniforms:l}}function r1(i,t,e){const n=Qt.S_MIN-2,o=Qt.S_MAX+12,s=140,r=[2.14,2.26,2.95,4.4,9.5,18.5],a=r.length,c=[];for(const f of[-1,1]){const h=[],g=[],v=[],m=[];for(let S=0;S<=s;S++){const M=n+S/s*(o-n),x=Re(M);for(let T=0;T<a;T++){const y=r[T],E=f*y,R=Tn(M,y);h.push(x.center.x+x.right.x*E,R,x.center.z+x.right.z*E),g.push(y*.55,M*.55),y<2.35?v.push(.24,.25,.23):y<4?v.push(.32,.31,.29):v.push(.14,.145,.135)}}for(let S=0;S<s;S++)for(let M=0;M<a-1;M++){const x=S*a+M,T=x+1,y=(S+1)*a+M,E=y+1;f===1?m.push(x,T,E,x,E,y):m.push(x,E,T,x,y,E)}const p=new Se;p.setAttribute("position",new ee(h,3)),p.setAttribute("uv",new ee(g,2)),p.setAttribute("color",new ee(v,3)),p.setIndex(m),p.computeVertexNormals(),c.push(p)}{const g=[],v=[],m=[],p=[];for(let x=0;x<=24;x++){const T=72+x/24*24,y=Re(T);for(let E=0;E<=16;E++){const R=-18+E/16*36,b=Tn(T,R);g.push(y.center.x+y.right.x*R,b-.005,y.center.z+y.right.z*R),v.push(R*.4,T*.4),m.push(.2,.2,.21)}}const S=17;for(let x=0;x<24;x++)for(let T=0;T<16;T++){const y=x*S+T,E=y+1,R=(x+1)*S+T,b=R+1;p.push(y,E,b,y,b,R)}const M=new Se;M.setAttribute("position",new ee(g,3)),M.setAttribute("uv",new ee(v,2)),M.setAttribute("color",new ee(m,3)),M.setIndex(p),M.computeVertexNormals(),c.push(M)}const d=Qn(c.map(f=>f.toNonIndexed()),!1),l=new Ut({map:i.map||null,vertexColors:!0,roughness:.78,metalness:.02});typeof e=="function"&&e(l,t);const u=new et(d,l);return u.name="LotGroundPads",u.receiveShadow=!0,u}function a1(){const s=[],d=new Ot(.378,.062,.508);d.translate(0,-.062*.5,0),s.push(d);for(const h of[-1,1]){for(const v of[-1,1]){const m=new Ot(.153,.062,.036);m.translate(v*(.072*.5+.153*.5),-.062*.5,h*(.29-.036*.5)),s.push(m)}const g=new Ot(.072,.062*.42,.036);g.translate(0,-.062+.062*.21,h*(.29-.036*.5)),s.push(g)}for(const h of[-1,1]){const g=new Ot(.016,.008,.57);g.translate(h*(.189-.012),.001,0),s.push(g)}const l=Qn(s.map(h=>h.toNonIndexed()),!1);l.computeVertexNormals();const u=l.attributes.position,f=l.attributes.uv;for(let h=0;h<u.count;h++){const g=u.getX(h),v=u.getZ(h),m=$t(g/.378+.5,.01,.99),p=.04+$t(v/.58+.5,0,1)*.42;f.setXY(h,m,p)}return f.needsUpdate=!0,l}function c1(){const n=[],o=new Ot(.018,.032,.576);o.translate(-.376*.5+.009,-.032*.5,0),n.push(o);const s=new Ot(.018,.032,.576);s.translate(.376*.5-.009,-.032*.5,0),n.push(s);const r=new Ot(.376,.032,.018);r.translate(0,-.032*.5,.576*.5-.009),n.push(r);const a=new Ot(.376,.032,.018);a.translate(0,-.032*.5,-.576*.5+.009),n.push(a);const c=.376-.044,d=10;for(let h=0;h<d;h++){const g=h/(d-1),v=-c*.5+g*c,m=new Ot(.0085,.032*.92,.576-.036);m.translate(v,-.032*.46,0),n.push(m)}for(const h of[-.19,-.064,.064,.19]){const g=new Ot(c+.01,.009,.01);g.translate(0,-.007,h),n.push(g)}const l=Qn(n.map(h=>h.toNonIndexed()),!1);l.computeVertexNormals();const u=l.attributes.position,f=l.attributes.uv;for(let h=0;h<u.count;h++){const g=u.getX(h),v=u.getZ(h),m=$t(g/.376+.5,.01,.99),p=.04+$t(v/.576+.5,0,1)*.42;f.setXY(h,m,p)}return f.needsUpdate=!0,l}function l1(i,t,e,n){const o=new le;o.name="DrainageGutters";const s=Qt.S_MIN,r=Qt.S_MAX,a=180,c=6,d=[],l=[];for(const w of[-1,1]){const D=[],L=[],O=[],X=[],B=[[1.745,-.004,.45],[1.77,.011,.65],[1.785,-.145,.1],[2.135,-.145,.1],[2.15,.011,.62],[2.185,.016,.52]];for(let nt=0;nt<=a;nt++){const A=s+nt/a*(r-s),F=Re(A);for(let k=0;k<c;k++){const[W,q,$]=B[k],K=w*W;D.push(F.center.x+F.right.x*K,q,F.center.z+F.right.z*K),L.push(W*1.5,A*.8),O.push($,$*.99,$*.96)}}for(let nt=0;nt<a;nt++)for(let A=0;A<c-1;A++){const F=nt*c+A,k=F+1,W=(nt+1)*c+A,q=W+1;w===1?X.push(F,k,q,F,q,W):X.push(F,q,k,F,W,q)}const H=new Se;H.setAttribute("position",new ee(D,3)),H.setAttribute("uv",new ee(L,2)),H.setAttribute("color",new ee(O,3)),H.setIndex(X),H.computeVertexNormals(),d.push(H);const N=[],V=[],Y=[],Q=200;for(let nt=0;nt<=Q;nt++){const A=s+nt/Q*(r-s),F=Re(A),k=.014+.012*Math.sin(A*.85+w*1.4)+.008*Math.cos(A*2.3),W=.055+.025*Math.sin(A*1.15);for(let q=0;q<2;q++){const $=q===0?2.155:2.165+W,K=q===0?.014:.022+k,yt=w*$;N.push(F.center.x+F.right.x*yt,K,F.center.z+F.right.z*yt),V.push(q,A*1.2)}}for(let nt=0;nt<Q;nt++){const A=nt*2,F=A+1,k=A+2,W=A+3;w===1?Y.push(A,F,W,A,W,k):Y.push(A,W,F,A,k,W)}const j=new Se;j.setAttribute("position",new ee(N,3)),j.setAttribute("uv",new ee(V,2)),j.setIndex(Y),j.computeVertexNormals(),l.push(j)}const u=new Ut({map:i.map||null,vertexColors:!0,roughness:.72,metalness:.05});typeof n=="function"&&n(u,e);const f=new et(Qn(d.map(w=>w.toNonIndexed()),!1),u);f.name="DrainageTroughBase",f.receiveShadow=!0,o.add(f);const h=new Ut({color:3164704,roughness:.86,metalness:0});typeof n=="function"&&n(h,e);const g=new et(Qn(l.map(w=>w.toNonIndexed()),!1),h);g.name="GutterJointMoss",g.receiveShadow=!0,o.add(g);const v=.6,m=Math.floor((r-s)/v),p={"-1":Vn.filter(w=>w.side===-1).map(w=>w.gateS),1:Vn.filter(w=>w.side===1).map(w=>w.gateS)},S=[],M=[],x=[],T=[],y=new Ae,E=pe(2026);for(const w of[-1,1]){const D=p[String(w)],L=_u.filter(O=>O.side===w);for(let O=0;O<m;O++){const X=s+(O+.5)*v,B=Re(X),H=w*1.96,N=L.some(j=>Math.abs(j.s-X)<.72),V=D.some(j=>Math.abs(j-X)<.31||Math.abs(j+1.6-X)<.3),Y=O%7===3,Q=!N&&(Y||V);if(y.position.set(B.center.x+B.right.x*H,Qt.GUTTER_TOP_Y,B.center.z+B.right.z*H),y.rotation.set(0,B.yaw,0),y.scale.set(1,1,1),y.updateMatrix(),Q){x.push(y.matrix.clone());const j=.85+E()*.25;T.push(new Kt(.56*j,.45*j,.38*j))}else{S.push(y.matrix.clone());const j=.64+E()*.24,nt=(E()-.5)*.04;M.push(new Kt(j+nt,j,j-nt*.7))}}}const R=a1(),b=new Ut({map:t.map||i.map||null,normalMap:t.normalMap||null,roughnessMap:t.roughnessMap||null,color:8158848,roughness:t.roughnessMap?.82:.48,metalness:.04});typeof n=="function"&&n(b,e);const _=new tr(R,b,S.length);_.name="ConcreteGutterLids",_.receiveShadow=!0,_.castShadow=!1;for(let w=0;w<S.length;w++)_.setMatrixAt(w,S[w]),_.setColorAt(w,M[w]);if(_.instanceMatrix.needsUpdate=!0,_.instanceColor&&(_.instanceColor.needsUpdate=!0),o.add(_),x.length>0){const w=c1(),D=new Ut({color:8158848,roughness:.54,metalness:.48});typeof n=="function"&&n(D,e);const L=new tr(w,D,x.length);L.name="DrainageSteelGrates",L.receiveShadow=!0,L.castShadow=!0;for(let O=0;O<x.length;O++)L.setMatrixAt(O,x[O]),L.setColorAt(O,T[O]);L.instanceMatrix.needsUpdate=!0,L.instanceColor&&(L.instanceColor.needsUpdate=!0),o.add(L)}return o}function u1(i,t,e,n){const o=new le;o.name="RoadSurfaceDetails";function s(p,S,M,x=.003){const T=Re(S),y=oe(S,M,x,!0),E=oe(S,M+.15,x,!0),R=oe(S+.15,M,x,!0),b=E.clone().sub(y).normalize(),_=R.clone().sub(y).normalize(),w=new C().crossVectors(_,b).normalize();_.crossVectors(b,w).normalize();const D=new Vt().makeBasis(b,w,_);return p.position.copy(y),p.quaternion.setFromRotationMatrix(D),T}const r=new Ut({map:i.map||null,normalMap:i.normalMap||null,roughnessMap:i.roughnessMap||null,color:7106678,roughness:.34,metalness:.72});typeof n=="function"&&n(r,e);const a=new Ut({color:2763824,roughness:.45,metalness:.65});typeof n=="function"&&n(a,e);const c=new ae(.325,.335,.012,28),d=new ar(.32,.355,28);d.rotateX(-Math.PI/2);const l=[{s:5.6,u:-.36},{s:19.6,u:.28},{s:31.8,u:-.24},{s:52.4,u:.18}];for(const p of l){const S=new le,M=new et(c,r);M.position.y=-.002,M.receiveShadow=!0;const x=new et(d,a);x.position.y=.002,x.receiveShadow=!0,S.add(M,x),s(S,p.s,p.u,.004),o.add(S)}const u=i1(),f=new Ut({map:u,roughness:.38,metalness:.68});typeof n=="function"&&n(f,e);const h=new Ot(.24,.012,.32),g=[{s:11.4,u:-1.42},{s:23.6,u:1.44},{s:37.5,u:-1.4}];for(const p of g){const S=new et(h,f);S.receiveShadow=!0,s(S,p.s,p.u,.003),o.add(S)}const v=new Ut({map:t.map||null,bumpMap:t.bumpMap||null,bumpScale:.015,color:9074024,roughness:.44,metalness:.76});typeof n=="function"&&n(v,e);const m=[{s:7.4,side:-1,len:1.15},{s:24.4,side:-1,len:1.05},{s:36.4,side:1,len:1.05}];for(const p of m){const S=Re(p.s),M=.34,x=new Ot(M,.014,p.len),T=new et(x,v),y=p.side*1.62,E=oe(p.s,y,.006,!0);T.position.copy(E),T.rotation.y=S.yaw,T.rotateZ(-p.side*.055),T.castShadow=!0,T.receiveShadow=!0,o.add(T)}return o}function d1(i={},t=null,e={},n=null){const o=new le;o.name="AlleyRoadSystem";const s=Xo(i?.asphalt),r=s.map?null:Qg(),a={map:s.map||r.map,normalMap:s.normalMap||r?.normalMap||null,roughnessMap:s.roughnessMap||r?.roughnessMap||null,puddleMap:s.puddleMap||i?.puddleMap||null},c=Xo(i?.concrete),d=c.map?c:t1(),l=Xo(i?.concrete_gutter||i?.concrete),u=l.map?l:d,f=Xo(i?.manhole),h=f.map?f:n1(),g=Xo(i?.diamondPlate),v=g.map?g:e1(),m=a.map?.repeat?.x??1,p=a.map?.repeat?.y??1,S=o1(m,p),{mat:M,customUniforms:x}=s1(a,t,e,n),T=new et(S,M);T.name="CurvedAlleyRoad",T.receiveShadow=!0;let y=!0;function E(){if(!t)return;const L=t.texture||null;x.uReflectionMap.value!==L&&(x.uReflectionMap.value=L),x.uHasReflection.value=y&&L?1:0;const O=t.textureMatrix?.value||t.textureMatrix;O&&O.isMatrix4&&x.uReflectionMatrix.value.copy(O)}function R(L){y=!!L,x.uHasReflection.value=y&&x.uReflectionMap.value?1:0}T.onBeforeRender=()=>{E()},o.add(T);const b=r1(d,e,n);o.add(b);const _=l1(d,u,e,n);o.add(_);const w=u1(h,v,e,n);o.add(w);function D(L=0){x.uTime.value=L,E()}return{group:o,roadMesh:T,update:D,setPlanarReflectionEnabled:R}}const bl=["佐藤","鈴木","高橋","田中","渡辺","伊藤","山本","中村","小林","加藤","吉田","山田","佐々木","山口","松本","井上"];function Dn(i){return i?i.isTexture?{map:i,normalMap:null,roughnessMap:null,bumpMap:null,emissiveMap:i}:{map:i.map||null,normalMap:i.normalMap||null,roughnessMap:i.roughnessMap||null,bumpMap:i.bumpMap||null,emissiveMap:i.emissiveMap||i.map||null}:{map:null,normalMap:null,roughnessMap:null,bumpMap:null,emissiveMap:null}}function ti(i,t,e,{srgb:n=!0,repeat:o=[1,1]}={}){const s=document.createElement("canvas");s.width=i,s.height=t;const r=s.getContext("2d");e(r,i,t);const a=new Ve(s);return a.wrapS=We,a.wrapT=We,a.repeat.set(o[0],o[1]),a.colorSpace=n?te:Me,a.anisotropy=8,a.needsUpdate=!0,a}function Is(i,t){const e=pe(t),n=new Kt(i),o=Math.round(n.r*255),s=Math.round(n.g*255),r=Math.round(n.b*255),a=ti(256,256,(d,l,u)=>{d.fillStyle=`rgb(${o},${s},${r})`,d.fillRect(0,0,l,u);for(let f=0;f<6500;f++){const h=Math.floor((e()-.5)*32);d.fillStyle=`rgba(${$t(o+h,0,255)},${$t(s+h,0,255)},${$t(r+h,0,255)},0.45)`,d.fillRect(e()*l,e()*u,1+e()*2,1+e()*2)}for(let f=0;f<28;f++){const h=e()*l,g=e()*u*.45,v=30+e()*140,m=d.createLinearGradient(h,g,h,g+v);m.addColorStop(0,"rgba(20,22,18,0.16)"),m.addColorStop(1,"rgba(20,22,18,0)"),d.fillStyle=m,d.fillRect(h,g,2+e()*4,v)}}),c=ti(256,256,(d,l,u)=>{d.fillStyle="#808080",d.fillRect(0,0,l,u);for(let f=0;f<7e3;f++){const h=Math.floor(95+e()*65);d.fillStyle=`rgb(${h},${h},${h})`,d.fillRect(e()*l,e()*u,1.5,1.5)}},{srgb:!1});return{map:a,bumpMap:c}}function f1(i=3102){const t=pe(i),e=ti(256,256,(o,s,r)=>{o.fillStyle="#2d2119",o.fillRect(0,0,s,r);const a=8,c=s/a;for(let d=0;d<a;d++){const l=d*c,u=.8+t()*.35;o.fillStyle=`rgb(${Math.round(48*u)},${Math.round(35*u)},${Math.round(25*u)})`,o.fillRect(l,0,c-2,r);for(let f=0;f<18;f++)o.fillStyle=t()>.5?"rgba(18,12,8,0.28)":"rgba(72,54,38,0.16)",o.fillRect(l+2+t()*(c-5),0,1+t()*1.5,r);o.fillStyle="rgba(10,8,6,0.85)",o.fillRect(l+c-2,0,2,r)}}),n=ti(256,256,(o,s,r)=>{o.fillStyle="#909090",o.fillRect(0,0,s,r);const a=8,c=s/a;for(let d=0;d<a;d++)o.fillStyle="#282828",o.fillRect((d+1)*c-2,0,2,r)},{srgb:!1});return{map:e,bumpMap:n}}function h1(i=5109){const t=pe(i),e=ti(256,256,(o,s,r)=>{o.fillStyle="#53585e",o.fillRect(0,0,s,r);const a=16,c=s/a;for(let d=0;d<a;d++){const l=d*c,u=o.createLinearGradient(l,0,l+c,0);u.addColorStop(0,"#3e4348"),u.addColorStop(.5,"#686e75"),u.addColorStop(1,"#393e43"),o.fillStyle=u,o.fillRect(l,0,c,r)}for(let d=0;d<45;d++)o.fillStyle=`rgba(92,56,34,${.08+t()*.16})`,o.fillRect(t()*s,t()*r,4+t()*16,8+t()*35)}),n=ti(256,256,(o,s,r)=>{const c=s/16;for(let d=0;d<16;d++){const l=d*c,u=o.createLinearGradient(l,0,l+c,0);u.addColorStop(0,"#303030"),u.addColorStop(.5,"#e8e8e8"),u.addColorStop(1,"#303030"),o.fillStyle=u,o.fillRect(l,0,c,r)}},{srgb:!1});return{map:e,bumpMap:n}}function p1(){return ti(128,128,(i,t,e)=>{i.fillStyle="#36322d",i.fillRect(0,0,t,e);const n=14,o=e/n;for(let s=0;s<n;s++){const r=s*o;i.fillStyle="#4c4640",i.fillRect(4,r+1,t-8,o*.52),i.fillStyle="#201d1a",i.fillRect(4,r+o*.58,t-8,o*.35)}i.strokeStyle="#24211e",i.lineWidth=4,i.strokeRect(2,2,t-4,e-4)})}function m1(){const i=pe(9941),t=ti(256,64,(e,n,o)=>{const s=e.createLinearGradient(0,o,0,0);s.addColorStop(0,"#fff2cf"),s.addColorStop(.55,"#ffd796"),s.addColorStop(1,"#e39e52"),e.fillStyle=s,e.fillRect(0,0,n,o);for(let r=0;r<n;r+=4)e.fillStyle=r%8===0?"rgba(255,248,224,0.14)":"rgba(130,68,20,0.08)",e.fillRect(r,0,2,o);for(let r=0;r<650;r++){const a=.05+i()*.09;e.fillStyle=i()>.5?`rgba(255,244,210,${a})`:`rgba(120,62,18,${a})`,e.fillRect(i()*n,i()*o,1+i()*2,1+i()*2)}});return t.wrapS=Zt,t.wrapT=Zt,t}function g1(i){return ti(96,224,(t,e,n)=>{t.fillStyle="#1c4f91",t.fillRect(0,0,e,n),t.strokeStyle="#eef3fa",t.lineWidth=4,t.strokeRect(4,4,e-8,n-8),t.fillStyle="#f4f7fc",t.font="bold 26px sans-serif",t.textAlign="center",t.textBaseline="middle",String(i).split("-").forEach((s,r)=>{t.fillText(s,e/2,46+r*54)})})}function v1(i){return ti(96,224,(t,e,n)=>{t.fillStyle="#8b633c",t.fillRect(0,0,e,n),t.strokeStyle="#4e341c",t.lineWidth=4,t.strokeRect(3,3,e-6,n-6),t.fillStyle="#18120c",t.font="bold 34px serif",t.textAlign="center",t.textBaseline="middle",String(i).split("").forEach((s,r)=>{t.fillText(s,e/2,66+r*72)})})}function x1(i,t){const e=i?.createAddressPlateTexture,n="2-14",o=String(t+1);if(typeof e=="function")try{const s=e.length>=2?e(n,o):e(`${n}-${o}`);if(s&&s.isTexture)return s}catch{}return g1(`${n}-${o}`)}function _1(i,t){const e=i?.createNameplateTexture;if(typeof e=="function")try{const n=e(t);if(n&&n.isTexture)return n}catch{}return v1(t)}function M1(i,t,e){const n=$=>(typeof e=="function"&&e($,t),$),o=Dn(i?.kawara),s=Dn(i?.blockWall),r=Dn(i?.wood_fence),a=Dn(i?.window_lit),c=Dn(i?.window_dark),d=Dn(i?.lattice_door_lit),l=Dn(i?.mortar_warm||i?.mortar),u=Dn(i?.mortar_gray||i?.mortar_warm||i?.mortar),f=Dn(i?.mortar_ochre||i?.mortar_warm||i?.mortar),h=Dn(i?.mortar_sage||i?.mortar_warm||i?.mortar),g=l.map?null:Is(8946813,101),v=u.map?null:Is(7896194,202),m=f.map?null:Is(8879467,303),p=h.map?null:Is(7239793,404),S=Dn(i?.wood_dark||i?.woodSiding),M=S.map?null:f1(505),x=Dn(i?.galvanized),T=x.map?null:h1(606),y={mortar_warm:n(new Ut({map:l.map||g.map,normalMap:l.normalMap||null,roughnessMap:l.roughnessMap||null,bumpMap:l.normalMap?null:l.bumpMap||g.bumpMap,bumpScale:.015,color:l.map?13289150:16777215,roughness:l.roughnessMap?1:.88,metalness:.02})),mortar_gray:n(new Ut({map:u.map||v.map,normalMap:u.normalMap||null,roughnessMap:u.roughnessMap||null,bumpMap:u.normalMap?null:u.bumpMap||v.bumpMap,bumpScale:.015,color:u.map?12896720:16777215,roughness:u.roughnessMap?1:.88,metalness:.02})),mortar_ochre:n(new Ut({map:f.map||m.map,normalMap:f.normalMap||null,roughnessMap:f.roughnessMap||null,bumpMap:f.normalMap?null:f.bumpMap||m.bumpMap,bumpScale:.015,color:f.map?12761776:16777215,roughness:f.roughnessMap?1:.88,metalness:.02})),mortar_sage:n(new Ut({map:h.map||p.map,normalMap:h.normalMap||null,roughnessMap:h.roughnessMap||null,bumpMap:h.normalMap?null:h.bumpMap||p.bumpMap,bumpScale:.015,color:h.map?12239548:16777215,roughness:h.roughnessMap?1:.88,metalness:.02})),wood_dark:n(new Ut({map:S.map||M.map,normalMap:S.normalMap||null,roughnessMap:S.roughnessMap||null,bumpMap:S.normalMap?null:S.bumpMap||M.bumpMap,bumpScale:.018,color:S.map?10788762:13683910,roughness:S.roughnessMap?1:.8,metalness:.03})),galvanized:n(new Ut({map:x.map||T.map,normalMap:x.normalMap||null,roughnessMap:x.roughnessMap||null,bumpMap:x.normalMap?null:x.bumpMap||T.bumpMap,bumpScale:.018,color:13685978,roughness:x.roughnessMap?1:.58,metalness:.36}))},E=n(new Ut({color:4540234,roughness:.86,metalness:.04})),R=n(new Ut({color:2499620,roughness:.65,metalness:.15,envMapIntensity:.65})),b=n(new Ut({map:o.map||null,normalMap:o.normalMap||null,roughnessMap:o.roughnessMap||null,color:o.map?12107462:2895927,roughness:o.roughnessMap?.92:.45,metalness:.03,envMapIntensity:.68})),_=n(new Ut({map:o.map||null,normalMap:o.normalMap||null,roughnessMap:o.roughnessMap||null,color:o.map?9475742:2237997,roughness:o.roughnessMap?.9:.42,metalness:.04,envMapIntensity:.68})),w=n(new Ut({color:2499620,roughness:.74,metalness:.05,envMapIntensity:.65})),D=n(new Ut({color:4078392,roughness:.86,metalness:.02})),L=n(new Ut({color:2500651,roughness:.5,metalness:.36,envMapIntensity:.75})),O=n(new Ut({color:8817810,roughness:.34,metalness:.78})),X=n(new Ut({map:p1(),roughness:.64,metalness:.22})),B=n(new Ut({map:c.map||null,roughnessMap:c.roughnessMap||null,color:c.map?14213872:2239032,roughness:c.roughnessMap?1:.08,metalness:.15,envMapIntensity:1.6})),H=new Ut({map:a.map||null,emissiveMap:a.emissiveMap||null,roughnessMap:a.roughnessMap||null,color:16770238,emissive:new Kt(16754253),emissiveIntensity:3.1,roughness:a.roughnessMap?1:.22,metalness:.05}),N=new Ut({map:a.map||null,emissiveMap:a.emissiveMap||null,roughnessMap:a.roughnessMap||null,color:16771528,emissive:new Kt(16754253),emissiveIntensity:3.7,roughness:a.roughnessMap?1:.2,metalness:.05}),V=new Ut({map:d.map||null,emissiveMap:d.emissiveMap||null,normalMap:d.normalMap||null,roughnessMap:d.roughnessMap||null,color:16768432,emissive:new Kt(16753736),emissiveIntensity:3,roughness:d.roughnessMap?1:.35,metalness:.05}),Y=m1(),Q=new Ut({map:Y,emissiveMap:Y,color:16770236,emissive:new Kt(16754764),emissiveIntensity:3.2,roughness:.22,metalness:.04}),j=n(new Ut({map:d.map||null,normalMap:d.normalMap||null,roughnessMap:d.roughnessMap||null,color:2892829,roughness:d.roughnessMap?1:.55,metalness:.12})),nt=new Ut({color:16773332,emissive:new Kt(un.PORCH_WARM_HEX),emissiveIntensity:3.6,roughness:.2}),A=n(new Ut({map:s.map||null,normalMap:s.normalMap||null,roughnessMap:s.roughnessMap||null,color:s.map?12238008:7302762,roughness:s.roughnessMap?.96:.88,metalness:.02})),F=n(new Ut({color:5658706,roughness:.86,metalness:.03})),k=n(new Ut({map:r.map||M?.map||null,normalMap:r.normalMap||null,roughnessMap:r.roughnessMap||null,color:r.map?6050634:3878178,roughness:r.roughnessMap?1:.84,metalness:.03})),W=n(new Ut({color:6711920,roughness:.38,metalness:.68})),q=new Ut({color:15001836,roughness:.22,metalness:.05});return{wallMats:y,plinthMat:E,flashingMat:R,kawaraMat:b,ridgeMat:_,darkWoodMat:w,soffitMat:D,aluFrameMat:L,stainlessMat:O,shutterMat:X,windowDarkMat:B,windowLitWarmMat:H,windowLitBrightMat:N,latticeLitMat:V,transomLitMat:Q,latticeDarkMat:j,lanternGlowMat:nt,blockWallMat:A,copingMat:F,woodFenceMat:k,mailboxMat:W,insulatorMat:q,texMeta:{kawaraRepeat:o.map?.repeat||new Lt(1,1),blockRepeat:s.map?.repeat||new Lt(1,1),woodFenceRepeat:r.map?.repeat||new Lt(1,1)}}}function on(i,t,e,n=1.6,o=1.6,s=null,r=!1){const a=new Ot(i,t,e);if(!r){const c=s?Math.min(s.x,6):1,d=s?Math.min(s.y,6):1,l=a.attributes.position,u=a.attributes.normal,f=a.attributes.uv;for(let h=0;h<l.count;h++){const g=Math.abs(u.getX(h)),v=Math.abs(u.getY(h));let m,p;g>.5?(m=e/(n*c),p=t/(o*d)):v>.5?(m=i/(n*c),p=e/(o*d)):(m=i/(n*c),p=t/(o*d)),f.setXY(h,f.getX(h)*m,f.getY(h)*p)}f.needsUpdate=!0}return a.toNonIndexed()}function Ga(i,t,e,n=1.56){const o=new Ot(i,t,e),s=o.attributes.position,r=o.attributes.normal,a=o.attributes.uv;for(let c=0;c<s.count;c++){const d=Math.abs(r.getX(c)),l=Math.abs(r.getY(c)),u=a.getX(c),f=a.getY(c);d>.5?a.setXY(c,u*(e/n),$t(f,0,1)):l>.5?a.setXY(c,u*(i/n),$t(f*(e/n),0,1)):a.setXY(c,u*(i/n),$t(f,0,1))}return a.needsUpdate=!0,o.toNonIndexed()}function cc(){const i=new Map;function t(s,r,a=null){let c=r.index?r.toNonIndexed():r;a&&(c=c.clone(),c.applyMatrix4(a)),c.attributes.normal||c.computeVertexNormals(),i.has(s)||i.set(s,[]),i.get(s).push(c)}function e(s,r,a,c,d,l,u,f=0,h=0,g=0,v=1.8,m=1.8,p=null,S=!1){const M=on(r,a,c,v,m,p,S),x=new Vt,T=new De().setFromEuler(new Ge(f,h,g,"YXZ"));x.compose(new C(d,l,u),T,new C(1,1,1)),t(s,M,x)}function n(s,r,a,c,d,l,u,f,h=0,g=0,v=0){const m=new ae(r,a,c,d).toNonIndexed(),p=new Vt,S=new De().setFromEuler(new Ge(h,g,v,"YXZ"));p.compose(new C(l,u,f),S,new C(1,1,1)),t(s,m,p)}function o(s,r=new Set,a=new Set){const c=new le;c.name=s;for(const[d,l]of i.entries()){if(l.length===0)continue;const u=Qn(l,!1);if(!u)continue;const f=new et(u,d);f.castShadow=r.has(d),f.receiveShadow=a.has(d),c.add(f)}return c}return{add:t,addBox:e,addCylinder:n,buildGroup:o}}function El(i,t,e,n=1.8){const o=i*.5,s=e*.5,r=[[-o,0,s],[o,0,s],[0,t,s],[o,0,-s],[-o,0,-s],[0,t,-s],[-o,0,-s],[-o,0,s],[0,t,s],[-o,0,-s],[0,t,s],[0,t,-s],[o,0,s],[o,0,-s],[0,t,-s],[o,0,s],[0,t,-s],[0,t,s]],a=new Float32Array(r.length*3),c=new Float32Array(r.length*2);for(let l=0;l<r.length;l++){const[u,f,h]=r[l];a[l*3]=u,a[l*3+1]=f,a[l*3+2]=h,c[l*2]=(u+o)/n,c[l*2+1]=f/n}const d=new Se;return d.setAttribute("position",new Pe(a,3)),d.setAttribute("uv",new Pe(c,2)),d.computeVertexNormals(),d}function S1(i,t,e,n,o=1.45,s=null){const r=i*.5,a=t*.5,c=Math.max(.25,e*.5),d=s?Math.min(s.x,6):1,l=s?Math.min(s.y,6):1,u=[-r,0,a],f=[r,0,a],h=[r,0,-a],g=[-r,0,-a],v=[-c,n,0],m=[c,n,0],p=[[u,f,m],[u,m,v],[h,g,v],[h,v,m],[g,u,v],[f,h,m],[u,g,h],[u,h,f]],S=new Float32Array(p.length*9),M=new Float32Array(p.length*6);let x=0,T=0;for(const E of p)for(const[R,b,_]of E){S[x++]=R,S[x++]=b,S[x++]=_;const w=Math.hypot(b,Math.abs(_)>Math.abs(R)?a-Math.abs(_):r-Math.abs(R));M[T++]=(R+r+_*.15)/(o*d),M[T++]=(w+b)/(o*l)}const y=new Se;return y.setAttribute("position",new Pe(S,3)),y.setAttribute("uv",new Pe(M,2)),y.computeVertexNormals(),y}function jo(i,t,{x:e,y:n,zFront:o,w:s,h:r,isLit:a,litMat:c,hasShutter:d=!1,shutterSide:l=1,hasGrille:u=!1}){const h=o+.055-.0325,g=.045;i.addBox(t.aluFrameMat,s,g,.065,e,n+r*.5-g*.5,h),i.addBox(t.aluFrameMat,s+.07,g*1.2,.09,e,n-r*.5+g*.4,o+.08-.045),i.addBox(t.aluFrameMat,g,r,.065,e-s*.5+g*.5,n,h),i.addBox(t.aluFrameMat,g,r,.065,e+s*.5-g*.5,n,h),i.addBox(t.aluFrameMat,.036,r-g*1.6,.024,e,n,o+.032),r>1.25&&i.addBox(t.aluFrameMat,s-g*1.6,.028,.022,e,n+r*.25,o+.032);const v=a?c:t.windowDarkMat;if(i.addBox(v,s-g*1.4,r-g*1.4,.008,e,n,o+.022,0,0,0,1,1,null,!0),d){const m=$t(s*.46,.62,.86),p=r+.06,S=e+l*(s*.5+m*.5+.04);i.addBox(t.aluFrameMat,m+.04,p+.04,.075,S,n,o+.032),i.addBox(t.shutterMat,m-.02,p-.02,.016,S,n,o+.066,0,0,0,1,1,null,!0)}if(u){const m=s+.06,p=r+.04,S=o+.07;i.addBox(t.darkWoodMat,m,.035,.032,e,n+p*.46,S),i.addBox(t.darkWoodMat,m,.035,.032,e,n-p*.46,S);const M=Math.max(6,Math.round(m/.105));for(let x=0;x<M;x++){const T=e-m*.46+x/(M-1)*(m*.92);i.addBox(t.darkWoodMat,.022,p,.024,T,n,S)}}}function Mu(i,t,{x:e,zFront:n,isLit:o}){const l=2.3950000000000005,u=1.84+.055+.28;i.addBox(t.plinthMat,1.48+.38,.18,.56,e,.06,n+.28),i.addBox(t.plinthMat,1.48+.24,.18,.34,e,.24,n+.17);const f=.07,h=.09,g=n+.07-h*.5;i.addBox(t.darkWoodMat,1.48+f*2,f,h,e,.36+u+f*.5,g),i.addBox(t.darkWoodMat,f,u+f,h,e-1.48*.5-f*.5,.36+(u+f)*.5,g),i.addBox(t.darkWoodMat,f,u+f,h,e+1.48*.5+f*.5,.36+(u+f)*.5,g),i.addBox(t.darkWoodMat,1.48+f*2,.055,h,e,.36+1.84+.055*.5,g),i.addBox(t.aluFrameMat,1.48,.04,.085,e,.36+.02,n+.03);const v=o?t.latticeLitMat:t.latticeDarkMat;i.addBox(v,1.48,1.84-.02,.016,e,.36+1.84*.5,n+.025,0,0,0,1,1,null,!0),i.addBox(o?t.transomLitMat:t.windowDarkMat,1.48,.28,.016,e,l,n+.025,0,0,0,1,1,null,!0),i.addBox(t.darkWoodMat,.032,.28,.024,e,l,n+.038),i.addBox(t.darkWoodMat,1.48-.02,.052,.024,e,.36+1.84*.31,n+.038),i.addBox(t.darkWoodMat,.052,1.84-.02,.028,e,.36+1.84*.5,n+.04);for(let y=0;y<2;y++){const E=y===0?.04296875:.515625,b=(y===0?248/512:490/512)-E;for(let _=1;_<=9;_++){const w=E+_/10*b,D=e+(w-.5)*1.48;i.addBox(t.darkWoodMat,.018,1.84*.66,.014,D,.36+1.84*.65,n+.037)}}const m=1.48+.62,p=.56,S=.36+u+.16;i.addBox(t.darkWoodMat,m,.05,p,e,S,n+p*.5-.01,.22,0,0),i.addBox(t.kawaraMat,m+.06,.045,p+.06,e,S+.045,n+p*.5,.22,0,0,1.3,1.3,t.texMeta.kawaraRepeat);for(const y of[-1,1])i.addBox(t.darkWoodMat,.055,.055,.48,e+y*(m*.43),S-.14,n+.17,-.52,0,0);const M=e+(e>0?-1.48*.5-.24:1.48*.5+.24),x=.36+1.62;i.addBox(t.aluFrameMat,.06,.12,.04,M,x,n+.02),i.addBox(t.aluFrameMat,.15,.04,.15,M,x+.09,n+.09),i.addBox(o?t.lanternGlowMat:t.windowDarkMat,.11,.14,.11,M,x+.01,n+.09,0,0,0,1,1,null,!0),i.addBox(t.aluFrameMat,.13,.03,.13,M,x-.065,n+.09);const T=e+(e>0?1.48*.5+.24:-1.48*.5-.24);return i.addBox(t.mailboxMat,.24,.28,.1,T,.36+1.15,n+.05),i.addBox(t.aluFrameMat,.2,.035,.02,T,.36+1.24,n+.105),{lanternLocal:new C(M,x,n+.24),doorLocal:new C(e,.36+1.25,n+.32)}}function y1(i,t,{x:e,y:n,zFront:o,w:s}){const a=o+.34;i.addBox(t.flashingMat,s,.11,.68,e,n,a);for(const l of[-s*.42,0,s*.42])i.addBox(t.aluFrameMat,.06,.08,.68*.85,e+l,n-.1,a-.04,.18,0,0);const c=1.02;i.addBox(t.aluFrameMat,s,.045,.045,e,n+c,o+.68-.03),i.addBox(t.aluFrameMat,s,.03,.03,e,n+.18,o+.68-.03),i.addBox(t.aluFrameMat,.045,.045,.68,e-s*.5+.025,n+c,a),i.addBox(t.aluFrameMat,.045,.045,.68,e+s*.5-.025,n+c,a);const d=Math.max(8,Math.round(s/.14));for(let l=0;l<d;l++){const u=e-s*.48+l/(d-1)*(s*.96);i.addBox(t.aluFrameMat,.02,c-.06,.02,u,n+c*.5,o+.68-.03)}for(const l of[-s*.5+.025,s*.5-.025])for(let u=1;u<=3;u++)i.addBox(t.aluFrameMat,.02,c-.06,.02,e+l,n+c*.5,o+u*(.68*.24));i.addCylinder(t.stainlessMat,.015,.015,s+.28,8,e,n+c+.44,o+.68*.65,0,0,Math.PI*.5);for(const l of[-1,1])i.addBox(t.aluFrameMat,.025,.5,.025,e+l*(s*.44),n+c+.24,o+.68*.85,-.35,0,0)}function w1(i,t,{width:e,eaveY:n,eaveZ:o,wallZ:s,cornerX:r}){i.addBox(t.flashingMat,e,.065,.07,0,n-.03,o+.035);const a=r;i.addBox(t.flashingMat,.12,.14,.11,a,n-.09,o+.02);const c=Math.hypot(o-s,.25);i.addCylinder(t.flashingMat,.03,.03,c,8,a,n-.24,.5*(o+s)+.03,-Math.atan2(o-s,.25),0,0);const d=n-.34;i.addCylinder(t.flashingMat,.03,.03,d,8,a,d*.5,s+.045);for(const l of[.85,2.25,3.85])l<d&&i.addBox(t.aluFrameMat,.08,.025,.075,a,l,s+.03)}function Su(i,t,{roofStyle:e,width:n,depth:o,wallYTop:s,frontZ:r=0,rng:a}){const l=n+.84,u=o+.54+.44,f=r-o*.5+(.54-.44)*.5,h=r+.54,g=.42+a()*.07;if(e==="gable_parallel"){const x=u*.5,T=x*g,y=Math.atan2(T,x),E=Math.hypot(x,T)+.06;i.addBox(t.kawaraMat,l,.11,E,0,s+T*.5,f+x*.5,y,0,0,1.45,1.45,t.texMeta.kawaraRepeat),i.addBox(t.kawaraMat,l,.11,E,0,s+T*.5,f-x*.5,-y,0,0,1.45,1.45,t.texMeta.kawaraRepeat),i.addBox(t.soffitMat,l-.08,.04,E-.1,0,s+T*.5-.06,f+x*.5,y,0,0),i.addBox(t.darkWoodMat,l,.12,.055,0,s-.03,h-.02);const R=Math.max(8,Math.round(l/.48));for(let D=0;D<R;D++){const L=-l*.48+D/(R-1)*(l*.96);i.addBox(t.darkWoodMat,.048,.052,.7,L,s+.015,r+.54*.42,y,0,0)}const b=El(o,o*.5*g,n-.04),_=new Vt().compose(new C(0,s,f),new De().setFromAxisAngle(new C(0,1,0),Math.PI*.5),new C(1,1,1));i.add(t.darkWoodMat,b,_);const w=s+T+.08;i.addBox(t.ridgeMat,l+.06,.16,.24,0,w,f),i.addBox(t.ridgeMat,l+.08,.09,.3,0,w-.05,f);for(const D of[-l*.5,l*.5])i.addBox(t.ridgeMat,.12,.24,.28,D,w+.05,f);return{eaveY:s-.05,eaveZ:h,ridgeY:w}}if(e==="gable_front"){const x=l*.5,T=x*(g*.88),y=Math.atan2(T,x),E=Math.hypot(x,T)+.06;i.addBox(t.kawaraMat,E,.11,u,-x*.5,s+T*.5,f,0,0,y,1.45,1.45,t.texMeta.kawaraRepeat),i.addBox(t.kawaraMat,E,.11,u,x*.5,s+T*.5,f,0,0,-y,1.45,1.45,t.texMeta.kawaraRepeat);const R=El(n,n*.5*(g*.88),o);i.add(t.wallMats.wood_dark,R,new Vt().makeTranslation(0,s,r-o*.5));for(const w of[-1,1]){i.addBox(t.darkWoodMat,E,.13,.075,w*x*.5,s+T*.5-.04,h-.04,0,0,-w*y);const D=6;for(let L=0;L<D;L++){const O=(L+.5)/D,X=w*O*x*.92,B=s+(1-O)*T-.04;i.addBox(t.darkWoodMat,.055,.075,.54+.14,X,B,r+.54*.45)}}i.addBox(t.shutterMat,.56,.34,.06,0,s+T*.42,r+.032,0,0,0,1,1,null,!0);const b=s+T+.08;i.addBox(t.ridgeMat,.24,.16,u+.06,0,b,f),i.addBox(t.ridgeMat,.28,.25,.14,0,b+.05,h),i.addBox(t.ridgeMat,.28,.25,.14,0,b+.05,f-u*.5);const _=r+.22;return i.addBox(t.darkWoodMat,n+.3,.05,.44,0,s-.015,_-.01,.24,0,0),i.addBox(t.kawaraMat,n+.36,.06,.48,0,s+.042,_,.24,0,0,1.45,1.45,t.texMeta.kawaraRepeat),{eaveY:s-.04,eaveZ:r+.42,ridgeY:b}}const v=Math.min(u,l)*.46*g,m=Math.max(1.2,l-u*.72),p=S1(l,u,m,v,1.45,t.texMeta.kawaraRepeat);i.add(t.kawaraMat,p,new Vt().makeTranslation(0,s,f)),i.addBox(t.darkWoodMat,l,.11,.055,0,s-.03,h-.02);const S=Math.max(8,Math.round(l/.48));for(let x=0;x<S;x++){const T=-l*.47+x/(S-1)*(l*.94);i.addBox(t.darkWoodMat,.048,.06,.62,T,s-.01,r+.54*.45,.25,0,0)}const M=s+v+.06;i.addBox(t.ridgeMat,m+.12,.15,.22,0,M,f);for(const x of[-1,1]){i.addBox(t.ridgeMat,.12,.2,.24,x*(m*.5+.05),M+.03,f);for(const T of[-1,1]){const y=new C(x*(m*.5),s+v+.04,f),E=new C(x*(l*.5-.04),s+.05,f+T*(u*.5-.04)),R=y.clone().add(E).multiplyScalar(.5),b=E.clone().sub(y),_=b.length(),w=new De().setFromUnitVectors(new C(0,0,1),b.normalize()),D=new Vt().compose(R,w,new C(1,1,1));i.add(t.ridgeMat,on(.14,.11,_,1,1,null,!0),D)}}return{eaveY:s-.05,eaveZ:h,ridgeY:M}}function b1(i,t,e,n,o){const s=pe(10007+t*919),r=.5*(i.sStart+i.sEnd),c=Re(r).right.clone().multiplyScalar(-i.side),d=new C(0,1,0),l=new C().crossVectors(d,c).normalize(),u=new Vt().makeBasis(l,d,c),f=oe(r,i.side*(Qt.WALL_LINE+i.setback),0,!0),h=new le;h.name=`HouseLot_${i.id}`;const g=cc(),v=i.sEnd-i.sStart,m=Math.max(4.6,v-.58),p=6.2+s()*1.1,S=.44,M=.38,x=2.72,T=M+x,y=2.52+s()*.14,E=T+y,R=s()>.45?.18:0;g.addBox(e.plinthMat,m+.04,S,p+.04,0,M-S*.5,-p*.5),g.addBox(e.flashingMat,m+.07,.036,p+.07,0,M+.015,-p*.5);const b=-i.side*(i.gateS-r),_=$t(b,-m*.5+1.15,m*.5-1.15),w=_>=0?-1:1,D=w*$t(m*.25,1.4,2.5),L=r-i.side*D,X=!(i.treePocket&&Math.abs(L-i.treePocket.s)<1.15)&&Math.abs(D-_)>2,B=-w*(m*.14),H=i.hasBalcony?1.85:1.65,N=w*(m*.3),V=Math.abs(N-B)>2.15,Y=e.wallMats[i.lowerStyle]||e.wallMats.mortar_gray;if(g.addBox(Y,m,x,p,0,M+x*.5,-p*.5,0,0,0,1.8,1.8),i.lowerStyle==="wood_dark"){const kt=Math.round(m/.48);for(let xt=0;xt<=kt;xt++){const Bt=-m*.48+xt/kt*(m*.96);Math.abs(Bt-_)<.84||X&&Math.abs(Bt-D)<.8||g.addBox(e.darkWoodMat,.022,x-.04,.018,Bt,M+x*.5,.008)}}const Q=e.wallMats[i.wallStyle]||e.wallMats.mortar_warm,j=p-R,nt=-R-j*.5,A=-R;if(g.addBox(Q,m,y,j,0,T+y*.5,nt,0,0,0,1.8,1.8),g.addBox(e.darkWoodMat,m+.08,.09,.08,0,T,A+.02),i.wallStyle==="wood_dark"){const kt=Math.round(m/.52);for(let xt=0;xt<=kt;xt++){const Bt=-m*.48+xt/kt*(m*.96);Math.abs(Bt-B)<H*.52||V&&Math.abs(Bt-N)<.56||g.addBox(e.darkWoodMat,.02,y-.06,.018,Bt,T+y*.5,A+.008)}}let F=m-.4,k=0;i.treePocket&&i.treePocket.kind==="hero_pine"&&(F=m*.56,k=(Math.sign(-i.side*(i.gateS-r))||1)*(m*.2));const W=Math.min(.56,i.setback*.62)+R,q=T-.06,$=.26,K=A+W*.5,yt=Math.max(5,Math.round(F/.52));for(let kt=0;kt<yt;kt++){const xt=k-F*.46+kt/(yt-1)*(F*.92);g.addBox(e.darkWoodMat,.042,.044,W*.92,xt,q-.045,K-.03,$,0,0)}g.addBox(e.soffitMat,F-.04,.025,W,k,q-.012,K-.02,$,0,0),g.addBox(e.kawaraMat,F,.062,W+.06,k,q+.032,K,$,0,0,1.35,1.35,e.texMeta.kawaraRepeat);const wt=W*.5+.03,vt=K+wt*Math.cos($),G=q+.01-wt*Math.sin($);g.addBox(e.flashingMat,F+.04,.055,.055,k,G-.018,vt+.03);const St=Su(g,e,{roofStyle:i.roofStyle,width:m,depth:j,wallYTop:E,frontZ:A,rng:s}),lt=t%2===0?1:-1;w1(g,e,{width:m+.84,eaveY:St.eaveY,eaveZ:St.eaveZ,wallZ:A,cornerX:lt*(m*.48)});const Et=Mu(g,e,{x:_,zFront:0,isLit:i.hasLitGenkan}),bt=i.id==="L4"||i.id==="R4"||i.id==="R6";X&&jo(g,e,{x:D,y:1.78,zFront:0,w:1.48,h:1.06,isLit:bt,litMat:e.windowLitWarmMat,hasShutter:s()>.55,shutterSide:w,hasGrille:s()>.22});const Nt=t%2===0?e.windowLitWarmMat:e.windowLitBrightMat;jo(g,e,{x:B,y:T+1.32,zFront:A,w:H,h:i.hasBalcony?1.56:1.24,isLit:!!i.litUpperWindow,litMat:Nt,hasShutter:!0,shutterSide:-w,hasGrille:!1}),V&&jo(g,e,{x:N,y:T+1.38,zFront:A,w:1.04,h:.98,isLit:!!i.litUpperWindow&&s()>.58,litMat:e.windowLitWarmMat,hasShutter:!1,hasGrille:s()>.65}),i.hasBalcony&&y1(g,e,{x:B,y:T+.08,zFront:A,w:Math.min(m*.48,3.2)});const Mt=$t(_*.4,-m*.35,m*.35),I=r-i.side*Mt,P=i.side*(Qt.WALL_LINE+i.setback-.35),J=.35,at=$t(St.eaveY+.02,5.4,5.9);g.addBox(e.aluFrameMat,.14,.03,.14,Mt,at,J-.05),g.addCylinder(e.insulatorMat,.025,.025,.055,8,Mt-.04,at+.03,J),g.addCylinder(e.insulatorMat,.025,.025,.055,8,Mt+.04,at+.03,J);const dt=new Set([Y,Q,e.plinthMat,e.kawaraMat,e.ridgeMat,e.darkWoodMat,e.aluFrameMat]),st=new Set([Y,Q,e.plinthMat,e.kawaraMat,e.ridgeMat,e.darkWoodMat,e.soffitMat,e.shutterMat,e.windowDarkMat]),Dt=g.buildGroup(`House_${i.id}`,dt,st),Tt=new Vt().compose(f,new De().setFromRotationMatrix(u),new C(1,1,1));Dt.position.copy(f),Dt.quaternion.setFromRotationMatrix(u),h.add(Dt);const Ct=E1(i,t,e);if(h.add(Ct.fenceGroup),T1(h,Ct,t,o),n){const kt=xt=>xt.clone().applyMatrix4(Tt);if(i.hasLitGenkan&&n.lightAnchors&&n.lightAnchors.push({type:"porch",position:kt(Et.lanternLocal),color:un.PORCH_WARM_HEX,intensity:2.8,distance:6.4,castShadow:!1}),i.litUpperWindow&&n.lightAnchors){const xt=kt(new C(B,T+1.32,A+.35));n.lightAnchors.push({type:"window",position:xt,color:un.WINDOW_WARM_HEX,intensity:1.65,distance:6.6,castShadow:!1})}if(n.wireAnchors){const xt=oe(I,P,at,!0);n.wireAnchors.push({side:i.side,s:I,position:xt,lotId:i.id})}n.wallZones&&n.wallZones.push({side:i.side,sStart:i.sStart,sEnd:i.sEnd,gateS:i.gateS,setback:i.setback,houseFaceU:i.side*(Qt.WALL_LINE+i.setback),fenceHeight:i.fenceHeight,hasACGround:!!i.hasACGround,hasACEave:!!i.hasACEave,lotId:i.id})}return h}function E1(i,t,e){const n=cc(),o=Qt.WALL_LINE,s=.16,r=i.side*(o+s*.5),a=i.fenceHeight||1.44,c=.06,d=.575,l=[[i.sStart,Math.max(i.sStart,i.gateS-d-.26)],[Math.min(i.sEnd,i.gateS+d+.26),i.sEnd]];for(const[L,O]of l){const X=O-L;if(X<.18)continue;const B=Math.max(1,Math.ceil(X/2.1));for(let H=0;H<B;H++){const N=L+H/B*X,V=L+(H+1)/B*X,Y=.5*(N+V),Q=oe(N,r,0,!0),j=oe(V,r,0,!0),nt=Q.clone().add(j).multiplyScalar(.5),A=j.clone().sub(Q),F=A.length()+.015;A.y=0,A.normalize();const k=new C(0,1,0),W=new C().crossVectors(A,k).normalize();W.dot(Re(Y).right.clone().multiplyScalar(i.side))<0&&W.negate();const q=new Vt().makeBasis(A,k,W),$=new De().setFromRotationMatrix(q);if(i.fenceStyle==="wood_tiled"){const K=.38+c,yt=a-.38,wt=new Vt().compose(new C(nt.x,nt.y-c+K*.5,nt.z),$,new C(1,1,1));n.add(e.plinthMat,on(F,K,s,1.5,1),wt);const vt=new Vt().compose(new C(nt.x,nt.y+.38+yt*.5,nt.z),$,new C(1,1,1));n.add(e.woodFenceMat,on(F,yt,.065,1.5,yt,e.texMeta.woodFenceRepeat),vt);const G=Q.clone(),St=new Vt().compose(new C(G.x,nt.y+.38+yt*.5,G.z),$,new C(1,1,1));n.add(e.darkWoodMat,on(.11,yt+.04,.11,1,1),St);const lt=nt.y+a+.045,Et=$.clone().multiply(new De().setFromAxisAngle(new C(1,0,0),.32)),bt=$.clone().multiply(new De().setFromAxisAngle(new C(1,0,0),-.32)),Nt=W.clone().multiplyScalar(.085);n.add(e.kawaraMat,on(F+.03,.045,.19,1.2,1.2,e.texMeta.kawaraRepeat),new Vt().compose(new C(nt.x+Nt.x,lt,nt.z+Nt.z),Et,new C(1,1,1))),n.add(e.kawaraMat,on(F+.03,.045,.19,1.2,1.2,e.texMeta.kawaraRepeat),new Vt().compose(new C(nt.x-Nt.x,lt,nt.z-Nt.z),bt,new C(1,1,1))),n.add(e.ridgeMat,on(F+.03,.055,.075,1,1),new Vt().compose(new C(nt.x,lt+.035,nt.z),$,new C(1,1,1)))}else{const K=a+c,yt=new Vt().compose(new C(nt.x,nt.y-c+K*.5,nt.z),$,new C(1,1,1));n.add(e.blockWallMat,Ga(F,K,s,1.56),yt);const wt=new Vt().compose(new C(nt.x,nt.y+a+.03,nt.z),$,new C(1,1,1));n.add(e.copingMat,on(F+.02,.065,.215,1.5,.5),wt)}}}const f=Re(i.gateS).right.clone().multiplyScalar(-i.side),h=new C(0,1,0),g=new C().crossVectors(h,f).normalize(),v=new De().setFromRotationMatrix(new Vt().makeBasis(g,h,f)),m=a+.14+c,p=a+.14,S=i.side*(o+.12),M=i.gateS-d-.13,x=i.gateS+d+.13;for(const L of[M,x]){const O=oe(L,S,0,!0),B=Re(L).right.clone().multiplyScalar(-i.side),H=new C().crossVectors(h,B).normalize(),N=new De().setFromRotationMatrix(new Vt().makeBasis(H,h,B));n.add(e.blockWallMat,Ga(.26,m,.26,1.56),new Vt().compose(new C(O.x,O.y-c+m*.5,O.z),N,new C(1,1,1))),n.add(e.copingMat,on(.31,.065,.31,1,1),new Vt().compose(new C(O.x,O.y+p+.03,O.z),N,new C(1,1,1)))}const T=oe(i.gateS,S,0,!0),y=Math.min(1.08,a-.22),E=T.y+.05+y*.5;n.add(e.aluFrameMat,on(1.06,.045,.04,1,1),new Vt().compose(new C(T.x,T.y+.05+y,T.z),v,new C(1,1,1))),n.add(e.aluFrameMat,on(1.06,.045,.04,1,1),new Vt().compose(new C(T.x,T.y+.07,T.z),v,new C(1,1,1)));const R=10;for(let L=0;L<R;L++){const O=L/(R-1)-.5,X=T.clone().addScaledVector(g,O*.96);n.add(e.darkWoodMat,on(.038,y-.03,.032,1,1),new Vt().compose(new C(X.x,E,X.z),v,new C(1,1,1)))}const b=T.clone().addScaledVector(g,.4);n.add(e.stainlessMat,on(.06,.14,.06,1,1),new Vt().compose(new C(b.x,T.y+.78,b.z),v,new C(1,1,1)));const _=oe(M,S,0,!0),w=_.clone().addScaledVector(f,.135);return n.add(e.mailboxMat,on(.18,.1,.04,1,1),new Vt().compose(new C(w.x,_.y+a*.62,w.z),v,new C(1,1,1))),n.add(e.aluFrameMat,on(.07,.11,.025,1,1),new Vt().compose(new C(w.x,_.y+a*.76,w.z),v,new C(1,1,1))),{fenceGroup:n.buildGroup(`Fence_${i.id}`,new Set([e.blockWallMat,e.copingMat,e.woodFenceMat,e.kawaraMat,e.darkWoodMat,e.aluFrameMat]),new Set([e.blockWallMat,e.copingMat,e.woodFenceMat,e.kawaraMat,e.plinthMat])),pLeftS:M,pRightS:x,pillarU:S,fenceH:a,gStreetward:f,gQuat:v}}function T1(i,t,e,n){const{pLeftS:o,pRightS:s,pillarU:r,fenceH:a,gStreetward:c,gQuat:d}=t,l=oe(o,r,0,!0),u=l.clone().addScaledVector(c,.136),f=x1(n,e),h=new Ut({map:f,roughness:.42,metalness:.15}),g=new et(new Xn(.085,.21),h);g.position.set(u.x,l.y+a*.88,u.z),g.quaternion.copy(d),i.add(g);const v=oe(s,r,0,!0),m=v.clone().addScaledVector(c,.136),p=bl[e%bl.length],S=_1(n,p),M=new Ut({map:S,roughness:.68,metalness:.04}),x=new et(new Xn(.075,.175),M);x.position.set(m.x,v.y+a*.86,m.z),x.quaternion.copy(d),i.add(x)}function A1(i){const t=new le;return t.name="ClosingVistaHouses",[{id:"C0",s:76.2,u:3.3,yawOffset:Math.PI*.5+.18,w:8.4,d:6.4,wallStyle:"mortar_warm",lowerStyle:"wood_dark",roofStyle:"gable_front",litUpper:!0,litGenkan:!0},{id:"C1",s:81.2,u:-.4,yawOffset:Math.PI-.22,w:9.2,d:6.6,wallStyle:"mortar_ochre",lowerStyle:"mortar_ochre",roofStyle:"gable_parallel",litUpper:!0,litGenkan:!1},{id:"C2",s:79.4,u:-4.4,yawOffset:-Math.PI*.5-.12,w:8.6,d:6.2,wallStyle:"mortar_gray",lowerStyle:"wood_dark",roofStyle:"hip",litUpper:!1,litGenkan:!0}].forEach((n,o)=>{const s=cc(),r=.44,a=2.75,c=2.6,d=.38+a,l=d+c;s.addBox(i.plinthMat,n.w+.04,r,n.d+.04,0,.38-r*.5,-n.d*.5),s.addBox(i.wallMats[n.lowerStyle]||i.wallMats.mortar_gray,n.w,a,n.d,0,.38+a*.5,-n.d*.5,0,0,0,1.8,1.8),s.addBox(i.wallMats[n.wallStyle]||i.wallMats.mortar_warm,n.w,c,n.d,0,d+c*.5,-n.d*.5,0,0,0,1.8,1.8),Su(s,i,{roofStyle:n.roofStyle,width:n.w,depth:n.d,wallYTop:l,rng:pe(8800+o)}),jo(s,i,{x:-1.4,y:d+1.32,zFront:0,w:1.7,h:1.25,isLit:n.litUpper,litMat:i.windowLitWarmMat,hasShutter:!0,shutterSide:-1}),jo(s,i,{x:1.8,y:d+1.32,zFront:0,w:1.2,h:1.05,isLit:o===1,litMat:i.windowLitBrightMat}),Mu(s,i,{x:1.5,zFront:0,isLit:n.litGenkan}),s.add(i.blockWallMat,Ga(n.w+.8,1.48,.16,1.56),new Vt().makeTranslation(0,.7,.75)),s.addBox(i.copingMat,n.w+.84,.065,.21,0,1.46,.75);const u=s.buildGroup(`VistaHouse_${n.id}`,new Set([i.kawaraMat,i.ridgeMat,i.blockWallMat]),new Set([i.kawaraMat,i.blockWallMat])),f=Re(n.s),h=oe(n.s,n.u,0,!0);u.position.copy(h),u.rotation.y=f.yaw+n.yawOffset,t.add(u)}),t}function R1(i={},t=null,e={},n=null){const o=new le;o.name="JapaneseResidentialArchitecture";const s=M1(i,e,n);Vn.forEach((a,c)=>{const d=b1(a,c,s,t,i);o.add(d)});const r=A1(s);return o.add(r),Object.defineProperty(o,"group",{value:o,enumerable:!1}),o}function C1(i){return i?i.isTexture?{map:i}:i:{}}function P1(i){const t=new C(0,1,0),e=i.tangent.clone().negate(),n=new Vt().makeBasis(i.right,t,e);return new De().setFromRotationMatrix(n)}function L1(){const i=document.createElement("canvas");i.width=512,i.height=256;const t=i.getContext("2d");t.fillStyle="#f2be1a",t.fillRect(0,0,i.width,i.height);const e=8,n=i.width/e;t.fillStyle="#15171a";for(let r=0;r<e;r+=2)t.fillRect(r*n,0,n,i.height);t.fillStyle="rgba(20, 22, 24, 0.35)",t.fillRect(0,0,i.width,8),t.fillRect(0,i.height-14,i.width,14);const o=t.createLinearGradient(0,i.height*.55,0,i.height);o.addColorStop(0,"rgba(30, 32, 28, 0)"),o.addColorStop(1,"rgba(28, 30, 25, 0.36)"),t.fillStyle=o,t.fillRect(0,0,i.width,i.height);const s=new Ve(i);return s.wrapS=We,s.wrapT=Zt,s.colorSpace=te,s.anisotropy=8,s}function D1(i){const t=document.createElement("canvas");t.width=128,t.height=256;const e=t.getContext("2d");e.fillStyle="#eceee8",e.fillRect(0,0,128,256),e.strokeStyle="#1d3258",e.lineWidth=6,e.strokeRect(8,8,112,240),e.fillStyle="#1b2c4e",e.font="bold 26px sans-serif",e.textAlign="center",i.split("").forEach((s,r)=>{e.fillText(s,64,48+r*32)}),e.fillStyle="rgba(40, 42, 36, 0.16)",e.fillRect(10,212,108,32);const o=new Ve(t);return o.colorSpace=te,o}function I1(){const i=document.createElement("canvas");i.width=256,i.height=512;const t=i.getContext("2d"),e=pe(9012);t.fillStyle="#8b8d88",t.fillRect(0,0,256,512);for(let s=0;s<2400;s++){const r=e()*256,a=e()*512,c=Math.floor(110+e()*52);t.fillStyle=`rgba(${c},${c},${c-3},0.22)`,t.fillRect(r,a,2+e()*5,2+e()*8)}const n=t.createLinearGradient(0,360,0,512);n.addColorStop(0,"rgba(35, 40, 32, 0)"),n.addColorStop(1,"rgba(34, 42, 30, 0.45)"),t.fillStyle=n,t.fillRect(0,360,256,152);const o=new Ve(i);return o.wrapS=We,o.wrapT=Zt,o.colorSpace=te,o}function N1(){const i=[new Lt(0,0),new Lt(.014,0),new Lt(.014,.032),new Lt(.046,.044),new Lt(.046,.062),new Lt(.028,.072),new Lt(.042,.088),new Lt(.042,.106),new Lt(.025,.118),new Lt(.022,.142),new Lt(0,.146)];return new es(i,12)}function U1(i,t,e,n,o=22,s=5,r=0){const a=[],d=new C().subVectors(t,i),l=new C(-d.z,0,d.x).normalize();for(let f=0;f<=8;f++){const h=f/8,g=new C().lerpVectors(i,t,h),v=4*h*(1-h);g.y-=e*v,r!==0&&g.addScaledVector(l,r*v),a.push(g)}const u=new xn(a);return new Wn(u,o,n,s,!1)}function F1(i,t,e,n,o){const s=new le,r=-t*.24,a=new et(new Ot(i,.068,.062),e);a.position.set(r,0,0),a.castShadow=!0,s.add(a);const c=new et(new ae(.125,.128,.075,14),e);s.add(c);const d=new Ot(.028,.58,.012);for(const f of[-1,1]){const h=new et(d,e),g=r+f*(i*.34);h.position.set(g*.5,-.22,f*.025),h.rotation.z=Math.atan2(g,.44),s.add(h)}const l=[r-i*.42,r-i*.14,r+i*.14,r+i*.42],u=[];for(const f of l){const h=new et(n,o);h.position.set(f,.034,0),h.castShadow=!0,s.add(h);const g=new Ae;g.position.set(f,.17,0),s.add(g),u.push(g)}return{armGroup:s,pinTips:u}}function B1(i,t,e,n,o){const s=new le,r=-i*.34;for(const f of[.16,-.18]){const h=new et(new ae(.124,.126,.042,16),e);h.position.y=f,s.add(h);const g=new et(new Ot(.28,.036,.045),e);g.position.set(r*.5,f,0),s.add(g)}const a=new et(new ae(.215,.21,.68,20),t);a.position.set(r,0,0),a.castShadow=!0,a.receiveShadow=!0,s.add(a);const c=new Ot(.016,.52,.045);for(let f=0;f<8;f++){const h=f/8*Math.PI*2,g=new et(c,t);g.position.set(r+Math.cos(h)*.218,-.02,Math.sin(h)*.218),g.rotation.y=-h,s.add(g)}const d=new et(new ae(.232,.232,.045,20),t);d.position.set(r,.345,0),s.add(d);const l=new et(new ae(.19,.228,.045,20),t);l.position.set(r,.385,0),s.add(l);const u=new ae(.02,.028,.16,10);for(const[f,h,g]of[[-.08,.06,.15],[.08,.06,-.15],[-.06,-.1,.1],[.06,-.1,-.1]]){const v=new et(u,n);v.position.set(r+f,.47,h),v.rotation.z=g,s.add(v);const m=new xn([new C(r+f,.54,h),new C(r+f*1.4,.72,h*.6),new C(r*.5+f*1.8,.85,h*.2)]),p=new et(new Wn(m,10,.009,5,!1),o);s.add(p)}return s}function O1(i,t,e,n){const o=new le,s=-i,r=new et(new ae(.145,.148,.11,16),t);o.add(r);const a=new et(new Ot(.42,.025,.025),t);a.position.set(s*.22,-.09,0),a.rotation.z=s*.42,o.add(a);const c=new xn([new C(s*.11,0,0),new C(s*.46,.18,0),new C(s*.78,.27,0),new C(s*.95,.25,0)]),d=new et(new Wn(c,14,.021,8,!1),t);d.castShadow=!0,o.add(d);const l=new le;l.position.set(s*.96,.24,0),l.rotation.z=-s*.18;const u=new et(new Ot(.38,.065,.16),e);u.position.set(s*.1,.015,0),u.castShadow=!0,l.add(u);const f=new et(new Po(.082,12,8,0,Math.PI*2,0,Math.PI*.55),e);f.scale.set(1.2,.65,.98),f.position.set(s*.27,-.005,0),l.add(f);const h=new et(new Ot(.28,.042,.11),n);h.position.set(s*.12,-.018,0),l.add(h);const g=new Ae;return g.position.set(s*.12,-.055,0),l.add(g),o.add(l),{lampGroup:o,bulbMarker:g}}function k1(){const i=[];for(const t of Vn){if(t.sEnd<0||t.sStart>70)continue;const e=(t.sStart+t.sEnd)*.5,n=t.side*(Qt.WALL_LINE+t.setback+.1);i.push({side:t.side,s:e,lotId:t.id,position:oe(e,n,5.1,!0)})}return i}function z1(i,t,e,n){const o=new le;o.name="UtilityNetwork";const s=_=>(typeof n=="function"&&n(_,e),_),r=pe(202604),a=C1(i?.concrete_pole),c=a.map||I1(),d=s(new Ut({color:13684940,map:c,roughnessMap:a.roughnessMap||null,bumpMap:a.bumpMap||c,bumpScale:.015,roughness:.88,metalness:.02})),l=s(new Ut({color:10134186,metalness:.72,roughness:.42})),u=s(new Ut({color:7765896,metalness:.42,roughness:.54})),f=s(new Ut({color:1777187,metalness:.15,roughness:.58})),h=s(new Ut({color:16053744,roughness:.14,metalness:.05})),g=s(new Ut({color:2501682,metalness:.48,roughness:.46})),v=new Ut({color:16770232,emissive:16762490,emissiveIntensity:16,roughness:.2,metalness:0}),m=new Ut({color:1053205,roughness:.56,metalness:.08}),p=L1(),S=s(new Ut({map:p,roughness:.42,metalness:.08})),M=N1(),x=[];let T=0;_u.forEach((_,w)=>{const D=Re(_.s),L=new le,O=oe(_.s,_.u,0,!0);L.position.copy(O),L.quaternion.copy(P1(D));const X=_.hasTransformer?ce(r,10.8,11.2):ce(r,10.2,10.7),B=.15,H=X+B,N=new et(new ae(.095,.175,H,20,4),d);N.position.y=H*.5-B,N.castShadow=!0,N.receiveShadow=!0,L.add(N);const V=new et(new rr(.096,.08,16),d);V.position.y=X+.04,L.add(V);const Y=di.lerp(.175,.095,(1.15+B)/H)+.004,Q=di.lerp(.175,.095,(1.95+B)/H)+.004,j=new et(new ae(Q,Y,.8,20,1,!1),S);j.position.y=1.55,j.castShadow=!0,j.receiveShadow=!0,L.add(j);for(const[lt,Et]of[[1.16,Y+.003],[1.94,Q+.003]]){const bt=new et(new ae(Et,Et,.016,18),l);bt.position.y=lt,L.add(bt)}const nt=D1(`桜路${12+w*7}`),A=new et(new Ot(.075,.21,.008),s(new Ut({map:nt,roughness:.42,metalness:.25})));A.position.set(-_.side*(Q-.004),2.22,.03),A.rotation.y=_.side<0?Math.PI*.5:-Math.PI*.5,L.add(A);const F=new ae(.0085,.0085,.16,6),k=new ae(.0085,.0085,.035,6);for(let lt=2.35,Et=0;lt<9.2;lt+=.42,Et++){const bt=Et%2===0?1:-1,Nt=di.lerp(.175,.095,(lt+B)/H),Mt=new et(F,l);Mt.rotation.x=Math.PI*.5,Mt.position.set(0,lt,bt*(Nt+.065)),L.add(Mt);const I=new et(k,l);I.position.set(0,lt+.015,bt*(Nt+.14)),L.add(I)}const W=new et(new ae(.012,.012,6.2,6),f);W.position.set(_.side*.13,3.1,.02),L.add(W);const q=new et(new Ot(.13,.22,.09),u);q.position.set(-_.side*.13,3.25,-.03),L.add(q);const $=_.hasTransformer||w===1||w===2?[7.4,8.6,9.65]:[7.6,9.35],K=[];for(let lt=0;lt<$.length;lt++){const Et=$[lt],bt=lt===$.length-1?1.56:1.38,{armGroup:Nt,pinTips:Mt}=F1(bt,_.side,l,M,h);Nt.position.y=Et,L.add(Nt),K.push(Mt)}const yt=new Ae;yt.position.set(-_.side*.14,6.45,0),L.add(yt);const wt=new et(new _n(.145,.011,6,16),l);if(wt.rotation.x=Math.PI*.5,wt.position.y=6.45,L.add(wt),_.hasTransformer){const lt=B1(_.side,u,l,h,m);lt.position.y=7.8,L.add(lt);const Et=new et(new ae(.095,.095,.52,12),f);Et.rotation.x=Math.PI*.5,Et.position.set(-_.side*.21,6.18,.05),Et.castShadow=!0,L.add(Et);const bt=new et(new _n(.21,.011,6,20),m);bt.rotation.y=Math.PI*.5,bt.position.set(-_.side*.22,6.08,-.28),L.add(bt)}let vt=null;if(_.hasLamp){const lt=O1(_.side,l,g,v);lt.lampGroup.position.y=5.15,L.add(lt.lampGroup),vt=lt.bulbMarker}if(_.hasGuyWire){const lt=_.s+2.55,Et=oe(lt,_.u+_.side*.03,-.02,!0),bt=new C(0,6.9,0);L.updateMatrixWorld(!0),bt.applyMatrix4(L.matrixWorld);const Nt=new Ba(bt,Et),Mt=new et(new Wn(Nt,4,.008,6,!1),l);o.add(Mt);const I=new C().lerpVectors(Et,bt,.02),P=new C().lerpVectors(Et,bt,.27),J=new Ba(I,P),at=new et(new Wn(J,4,.024,10,!1),S);o.add(at)}if(o.add(L),L.updateMatrixWorld(!0),vt){const lt=new C;vt.getWorldPosition(lt),t.lightAnchors.push({type:"streetlamp",position:lt,color:un.LAMP_WARM_HEX,intensity:14,distance:16.5,castShadow:T<2}),T++}t.colliders.push({minX:O.x-.24,maxX:O.x+.24,minZ:O.z-.24,maxZ:O.z+.24});const G=K.map(lt=>lt.map(Et=>{const bt=new C;return Et.getWorldPosition(bt),bt})),St=new C;yt.getWorldPosition(St),x.push({spot:_,baseWorld:O,poleHeight:X,tiersWorld:G,dropRackWorld:St})});const y=[],E=(_,w,D,L,O=22,X=0)=>{y.push(U1(_,w,D,L,O,5,X))};for(let _=0;_<x.length-1;_++){const w=x[_],D=x[_+1],L=w.tiersWorld[w.tiersWorld.length-1],O=D.tiersWorld[D.tiersWorld.length-1],X=w.tiersWorld.length>=3?w.tiersWorld[1]:w.tiersWorld[0],B=D.tiersWorld.length>=3?D.tiersWorld[1]:D.tiersWorld[0],H=w.tiersWorld[0],N=D.tiersWorld[0];for(let Q=0;Q<3;Q++){const j=Math.min(Q,L.length-1),nt=Math.min(Q,O.length-1);E(L[j],O[nt],.28+Q*.018,.009,24)}for(let Q=0;Q<3;Q++){const j=Math.min(Q+1,X.length-1),nt=Math.min(Q+1,B.length-1);E(X[j],B[nt],.42+Q*.025,.01,24)}const V=w.dropRackWorld.clone().add(new C(0,.16,0)),Y=D.dropRackWorld.clone().add(new C(0,.16,0));E(V,Y,.52,.018,24),E(V.clone().add(new C(0,.06,0)),Y.clone().add(new C(0,.06,0)),.46,.0065,20),E(H[0],N[N.length-1],.5,.0085,22,.04),E(H[H.length-1],N[0],.54,.0085,22,-.04),E(H[1],N[1],.45,.0105,22),E(w.dropRackWorld.clone().add(new C(0,-.16,0)),D.dropRackWorld.clone().add(new C(0,-.14,0)),.57,.011,22)}const R=x[x.length-1];if(R){const _=oe(82,-2.02,0,!0);for(let w=0;w<4;w++){const D=R.tiersWorld[R.tiersWorld.length-1][w],L=new C(_.x+(w-1.5)*.36,9.4,_.z);E(D,L,.3,.009,18)}E(R.dropRackWorld,new C(_.x,6.5,_.z),.48,.016,18)}if(x.length>=2){const _=x[0],w=x[1],D=[{p:w.tiersWorld[2][0],to:oe(4.2,-5.8,10.6,!1),sag:.24,r:.014},{p:w.tiersWorld[2][1],to:oe(3,-6.4,10.9,!1),sag:.26,r:.011},{p:w.tiersWorld[1][0],to:oe(5.8,-5.4,9.2,!1),sag:.32,r:.015},{p:w.dropRackWorld,to:oe(6.5,-5.2,7.6,!1),sag:.36,r:.013},{p:w.tiersWorld[1][3],to:oe(7.8,5.2,8.9,!1),sag:.34,r:.01},{p:w.tiersWorld[0][2],to:oe(10.5,4.9,7.8,!1),sag:.3,r:.009},{p:_.tiersWorld[1][1],to:oe(6,-5,9.6,!1),sag:.38,r:.011},{p:_.tiersWorld[0][0],to:oe(9.4,-4.6,8.1,!1),sag:.34,r:.009}];for(const L of D)E(L.p,L.to,L.sag,L.r,18)}const b=t?.wireAnchors?.length>0?t.wireAnchors:k1();for(let _=0;_<b.length;_++){const w=b[_];if(!w?.position)continue;let D=x[0],L=1/0;for(const Y of x){const Q=Math.abs(Y.spot.s-w.s)+(Y.spot.side===w.side?0:3.5);Q<L&&(L=Q,D=Y)}if(!D)continue;const O=D.dropRackWorld.clone().add(new C(0,.05,0)),X=D.dropRackWorld.clone().add(new C(0,-.06,.04)),B=w.position.clone(),H=w.position.clone().add(new C(0,-.05,.05)),N=.18+_%3*.05,V=N+.04;E(O,B,N,.0065,16),E(X,H,V,.0062,16)}if(y.length>0){const _=Qn(y,!1),w=new et(_,m);w.castShadow=!0,o.add(w);for(const D of y)D.dispose()}return{group:o}}function Tl(i){return i?i.isTexture?{map:i}:i:{}}function Al(i){const t=document.createElement("canvas");t.width=256,t.height=512;const e=t.getContext("2d"),n=pe(i?4101:4202);if(e.fillStyle=i?"#241c17":"#2c2621",e.fillRect(0,0,256,512),i){for(let s=0;s<520;s++){const r=n()*256,a=n()*512,c=10+n()*22,d=20+n()*48,l=Math.floor(24+n()*28);e.fillStyle=`rgb(${l+10}, ${l+4}, ${l})`,e.fillRect(r,a,c,d),e.strokeStyle="rgba(8, 6, 5, 0.88)",e.lineWidth=2.4,e.strokeRect(r,a,c,d)}for(let s=0;s<90;s++){const r=n()*256,a=n()*512;e.fillStyle="rgba(10, 8, 7, 0.72)",e.fillRect(r,a,2+n()*4,34+n()*86)}}else{for(let s=0;s<720;s++){const r=n()*256,a=n()*512,c=Math.floor(34+n()*28);e.fillStyle=`rgba(${c+6}, ${c+3}, ${c}, 0.42)`,e.fillRect(r,a,4+n()*14,12+n()*38)}for(let s=0;s<120;s++){const r=n()*256,a=n()*512;e.fillStyle="rgba(14, 12, 10, 0.48)",e.fillRect(r,a,1.5+n()*2.5,24+n()*64)}}const o=new Ve(t);return o.wrapS=We,o.wrapT=We,o.repeat.set(2,4),o.colorSpace=te,o}function H1(){const t=document.createElement("canvas");t.width=256,t.height=256;const e=t.getContext("2d"),n=document.createElement("canvas");n.width=256,n.height=256;const o=n.getContext("2d"),s=pe(7711);e.fillStyle="#142917",e.fillRect(0,0,256,256),o.fillStyle="#000000",o.fillRect(0,0,256,256);const r=256*.5,a=256*.54;for(let l=0;l<340;l++){const u=s()*Math.PI*2,f=36+s()*82,h=4+s()*20,g=r+Math.cos(u)*h,v=a+Math.sin(u)*h,m=g+Math.cos(u+(s()-.5)*.18)*f,p=v+Math.sin(u+(s()-.5)*.18)*f,S=Math.floor(42+s()*34),M=Math.floor(20+s()*18),x=Math.floor(18+s()*14);e.strokeStyle=`rgb(${M},${S},${x})`,e.lineWidth=2.5,e.beginPath(),e.moveTo(g,v),e.lineTo(m,p),e.stroke(),o.strokeStyle="#ffffff",o.lineWidth=2.7,o.beginPath(),o.moveTo(g,v),o.lineTo(m,p),o.stroke()}const c=new Ve(t);c.colorSpace=te;const d=new Ve(n);return{map:c,alphaMap:d}}function G1(){const t=document.createElement("canvas");t.width=256,t.height=256;const e=t.getContext("2d"),n=document.createElement("canvas");n.width=256,n.height=256;const o=n.getContext("2d"),s=pe(7722);e.fillStyle="#183016",e.fillRect(0,0,256,256),o.fillStyle="#000000",o.fillRect(0,0,256,256);for(let c=0;c<46;c++){const d=s()*Math.PI*2,l=12+s()*70,u=256*.5+Math.cos(d)*l,f=256*.5+Math.sin(d)*l,h=14+s()*14,g=7+s()*7;e.save(),e.translate(u,f),e.rotate(d);const v=Math.floor(46+s()*38);e.fillStyle=`rgb(${Math.floor(v*.52)},${v},${Math.floor(v*.42)})`,e.beginPath(),e.ellipse(0,0,h,g,0,0,Math.PI*2),e.fill(),e.restore(),o.save(),o.translate(u,f),o.rotate(d),o.fillStyle="#ffffff",o.beginPath(),o.ellipse(0,0,h,g,0,0,Math.PI*2),o.fill(),o.restore()}const r=new Ve(t);r.colorSpace=te;const a=new Ve(n);return{map:r,alphaMap:a}}function ho(i,t,e,n,o,s=!1){const r=i.getSpacedPoints(t),a=[];for(let m=0;m<=t;m++)a.push(i.getTangentAt(m/t).normalize());const c=new Array(t+1),d=new Array(t+1),l=Math.abs(a[0].y)<.9?new C(0,1,0):new C(1,0,0);c[0]=new C().crossVectors(a[0],l).normalize(),d[0]=new C().crossVectors(a[0],c[0]).normalize();for(let m=1;m<=t;m++){const p=new C().crossVectors(a[m-1],a[m]);if(p.lengthSq()>1e-8){p.normalize();const S=Math.acos($t(a[m-1].dot(a[m]),-1,1));c[m]=c[m-1].clone().applyAxisAngle(p,S).normalize()}else c[m]=c[m-1].clone();d[m]=new C().crossVectors(a[m],c[m]).normalize()}const u=[],f=[],h=[],g=[];for(let m=0;m<=t;m++){const p=m/t;let S=di.lerp(n,o,Math.pow(p,.85));s&&p<.16&&(S*=1+.36*Math.pow(1-p/.16,2));const M=r[m],x=c[m],T=d[m];for(let y=0;y<=e;y++){const E=y/e,R=E*Math.PI*2,b=1+.045*Math.sin(R*4+p*12),_=Math.cos(R),w=Math.sin(R),D=x.x*_+T.x*w,L=x.y*_+T.y*w,O=x.z*_+T.z*w;u.push(M.x+D*S*b,M.y+L*S*b,M.z+O*S*b),f.push(D,L,O),h.push(E,p*3)}}for(let m=0;m<t;m++)for(let p=0;p<e;p++){const S=m*(e+1)+p,M=(m+1)*(e+1)+p,x=(m+1)*(e+1)+(p+1),T=m*(e+1)+(p+1);g.push(S,M,T),g.push(M,x,T)}const v=new Se;return v.setAttribute("position",new ee(u,3)),v.setAttribute("normal",new ee(f,3)),v.setAttribute("uv",new ee(h,2)),v.setIndex(g),v}function Rl(i=.56,t=.42){const e=[],n=[],o=[],s=[];let r=0;const a=(d,l,u,f,h)=>{const g=f*.5,v=h*.5,m=[[-g,-v-u,0,0,0],[g,-v-u,0,1,0],[g,v,0,1,1],[-g,v,0,0,1]],p=new Ge(l,d,0,"YXZ"),S=new De().setFromEuler(p);for(const[M,x,T,y,E]of m){const R=new C(M,x,T).applyQuaternion(S);e.push(R.x,R.y,R.z);const b=new C(R.x,R.y+.35,R.z).normalize();n.push(b.x,b.y,b.z),o.push(y,E)}s.push(r,r+1,r+2,r,r+2,r+3),r+=4};a(.25,.35,.02,i,t),a(Math.PI*.5+.15,-.32,.02,i,t),a(-.4,Math.PI*.44,.03,i*1.05,t*.96);const c=new Se;return c.setAttribute("position",new ee(e,3)),c.setAttribute("normal",new ee(n,3)),c.setAttribute("uv",new ee(o,2)),c.setIndex(s),c}function Cl(i,t,e,n=.022){const o=i.customProgramCacheKey?i.customProgramCacheKey.bind(i):()=>"";i.customProgramCacheKey=()=>`${o()}|foliageSway_${n.toFixed(3)}`;const s=i.onBeforeCompile;i.onBeforeCompile=(r,a)=>{s&&s(r,a),r.uniforms.uGiTime=t?.uGiTime||e,r.vertexShader.includes("uGiTime")||(r.vertexShader=`uniform float uGiTime;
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
      #endif`)}}function W1(i,t,e,n){const o=new le;o.name="AlleyFoliage";const s=pe(5150),r={value:0},a=(A,F={})=>(typeof n=="function"&&n(A,e,F),A),c=Al(!0),d=Al(!1),l=a(new Ut({color:4931897,map:c,bumpMap:c,bumpScale:.032,roughness:.92,metalness:0,envMapIntensity:.35})),u=a(new Ut({color:4931897,map:d,bumpMap:d,bumpScale:.02,roughness:.92,metalness:0,envMapIntensity:.35})),f=Tl(i?.pine_needles),h=!f.map||!f.alphaMap?H1():null,g=f.map||h.map,v=f.alphaMap||h.alphaMap,m=Tl(i?.broadleaf),p=!m.map||!m.alphaMap?G1():null,S=m.map||p.map,M=m.alphaMap||p.alphaMap,x=a(new Ut({color:9348744,map:g,alphaMap:v,alphaTest:.34,side:sn,roughness:.74,metalness:0,envMapIntensity:.32}),{capillaryWet:!1,bounceStrength:.22});Cl(x,e,r,.016);const T=a(new Ut({color:8166004,map:S,alphaMap:M,alphaTest:.36,side:sn,roughness:.68,metalness:0,envMapIntensity:.35}),{capillaryWet:!1,bounceStrength:.24});Cl(T,e,r,.024);const y=[],E=[],R=[],b=[],_=new Ae,w=(A,F,k=1.48)=>{for(let W=0;W<Vn.length;W++){const q=Vn[W];if(q.side===F&&A>=q.sStart-.5&&A<=q.sEnd+.5)return q.fenceHeight??k}return k},D=(A,F,k=1.48,W=0)=>{const{s:q,u:$,frame:K}=_o(A.x,A.z),yt=w(q,F,k),wt=Tn(q,F*Qt.WALL_LINE),vt=A.y-wt,G=Qt.WALL_LINE+.38+W,St=yt+.36+W*.8;if(vt<St&&F*$<G){const lt=G-F*$;A.addScaledVector(K.right,F*lt)}return A},L=(A,F,k,W,q,$=0)=>{_.position.copy(F),_.rotation.copy(W),_.scale.copy(k),_.updateMatrix();const K=new Kt().setRGB($t(q+$*.05,.4,.92),$t(q+$*.03,.44,.96),$t(q-$*.04,.36,.88));A.push({matrix:_.matrix.clone(),color:K})};function O(A){const F=A.treePocket,k=A.side,W=F.leanOver||1.25,q=k*(Qt.WALL_LINE+Math.min(A.setback*.56,.86)),$=oe(F.s,q,-.05,!0),K=Re(F.s),yt=K.right.clone().multiplyScalar(-k),wt=K.tangent.clone(),vt=A.fenceHeight||1.46,G=A.id==="L2"?-.78:A.id==="R2"?1.15:0,St=A.id==="L2"?W*.84:A.id==="R2"?W*.72:W*.85,lt=A.id==="L7"?4.45:A.id==="L2"?4.85:5.45,Et=A.id==="L2"?.185:A.id==="R2"?.178:.165,bt=$.clone(),Nt=$.clone().addScaledVector(yt,-.18).add(new C(0,.95,0)).addScaledVector(wt,G*.25),Mt=$.clone().addScaledVector(yt,.28).add(new C(0,1.88,0)).addScaledVector(wt,G*.48),I=$.clone().addScaledVector(yt,St*.64).add(new C(0,lt*.54,0)).addScaledVector(wt,G*.72),P=$.clone().addScaledVector(yt,St*.44).add(new C(0,lt*.72,0)).addScaledVector(wt,G*.86),J=$.clone().addScaledVector(yt,St*.76).add(new C(0,lt*.88,0)).addScaledVector(wt,G*.95),at=$.clone().addScaledVector(yt,St*.58).add(new C(0,lt,0)).addScaledVector(wt,G);for(const Tt of[Nt,Mt,I,P,J,at])D(Tt,k,vt,.08);const dt=new xn([bt,Nt,Mt,I,P,J,at]);y.push(ho(dt,26,10,Et,.046,!0));const st=A.id==="L7"?.85:1,Dt=[{t:.36,fwdOff:-.92,inOff:.92,yOff:.24,rad:.8,count:Math.round(42*st)},{t:.44,fwdOff:.82,inOff:.64,yOff:.2,rad:.76,count:Math.round(40*st)},{t:.54,fwdOff:-.34,inOff:1.24,yOff:.22,rad:.94,count:Math.round(52*st)},{t:.63,fwdOff:.7,inOff:.54,yOff:.2,rad:.78,count:Math.round(42*st)},{t:.72,fwdOff:-.66,inOff:.94,yOff:.2,rad:.86,count:Math.round(48*st)},{t:.8,fwdOff:.52,inOff:.46,yOff:.18,rad:.74,count:Math.round(40*st)},{t:.88,fwdOff:-.2,inOff:.76,yOff:.2,rad:.82,count:Math.round(42*st)},{t:.94,fwdOff:.34,inOff:.24,yOff:.16,rad:.72,count:Math.round(36*st)},{t:1,fwdOff:-.05,inOff:.4,yOff:.18,rad:.9,count:Math.round(48*st)}];for(const Tt of Dt){const Ct=dt.getPointAt(Tt.t),kt=Ct.clone().addScaledVector(yt,Tt.inOff*.52).addScaledVector(wt,Tt.fwdOff*.52).add(new C(0,Tt.yOff*.35,0)),xt=Ct.clone().addScaledVector(yt,Tt.inOff).addScaledVector(wt,Tt.fwdOff).add(new C(0,Tt.yOff,0));D(kt,k,vt,.06),D(xt,k,vt,.1);const Bt=new xn([Ct,kt,xt]);y.push(ho(Bt,10,7,.056,.018));for(let ct=0;ct<4;ct++){const gt=ct/4*Math.PI*2+s()*.65,pt=xt.clone().add(new C(Math.cos(gt)*Tt.rad*.66,ce(s,-.03,.05),Math.sin(gt)*Tt.rad*.66));D(pt,k,vt,.08);const Pt=new xn([kt.clone().lerp(xt,.65),pt]);y.push(ho(Pt,5,5,.02,.007))}for(let ct=0;ct<Tt.count;ct++){const gt=Math.pow(s(),.58)*Tt.rad,pt=s()*Math.PI*2,Pt=(1-gt/Tt.rad*(gt/Tt.rad))*.22+ce(s,-.06,.06),At=xt.clone().add(new C(Math.cos(pt)*gt,Pt,Math.sin(pt)*gt));D(At,k,vt,.08);const _t=ce(s,.42,.68),z=di.lerp(.54,.92,$t((Pt+.07)/.28,0,1)),tt=Pt>.12?.5:0;L(R,At,new C(_t,_t*ce(s,.58,.78),_t),new Ge(ce(s,-.18,.18),s()*Math.PI*2,ce(s,-.18,.18)),z,tt)}}}function X(A){const F=A.treePocket,k=A.side,W=F.leanOver||1.1,q=A.fenceHeight||1.5,$=k*(Qt.WALL_LINE+Math.max(.46,Math.min(A.setback*.54,.66))),K=oe(F.s,$,-.04,!0),yt=Re(F.s),wt=yt.right.clone().multiplyScalar(-k),vt=yt.tangent.clone(),G=3;for(let St=0;St<G;St++){const lt=(St-1)*.55+ce(s,-.15,.15),Et=ce(s,4.2,5.5),bt=W*ce(s,.75,1.12),Nt=K.clone(),Mt=K.clone().addScaledVector(wt,bt*.14).addScaledVector(vt,lt*.3).add(new C(0,Math.max(q+.4,Et*.38),0)),I=K.clone().addScaledVector(wt,bt*.66).addScaledVector(vt,lt*.75).add(new C(0,Et*.72,0)),P=K.clone().addScaledVector(wt,bt).addScaledVector(vt,lt).add(new C(0,Et,0));D(Mt,k,q,.08),D(I,k,q,.08);const J=new xn([Nt,Mt,I,P]);E.push(ho(J,14,7,.076,.017,!0));for(let at=0;at<4;at++){const dt=.54+at*.13,st=J.getPointAt($t(dt,0,1)),Dt=new C(wt.x*ce(s,.35,.85)+vt.x*ce(s,-.65,.65),ce(s,.25,.65),wt.z*ce(s,.35,.85)+vt.z*ce(s,-.65,.65)),Tt=st.clone().add(Dt);D(Tt,k,q,.1),E.push(ho(new xn([st,Tt]),6,5,.024,.008));const Ct=14;for(let kt=0;kt<Ct;kt++){const xt=new C(ce(s,-.44,.44),ce(s,-.2,.34),ce(s,-.44,.44)),Bt=Tt.clone().add(xt);D(Bt,k,q,.08);const ct=ce(s,.44,.7),gt=di.lerp(.56,.92,$t((xt.y+.2)/.54,0,1));L(b,Bt,new C(ct,ct*.92,ct),new Ge(ce(s,-.45,.45),s()*Math.PI*2,ce(s,-.45,.45)),gt,xt.y>.1?.35:0)}}}}function B(A,F,k,W=1.1,q=.26){const $=Re(A),K=F*(Qt.WALL_LINE+.48),yt=oe(A,K,-.02,!0),wt=$.right.clone().multiplyScalar(-F),vt=6;for(let G=0;G<vt;G++){const St=ce(s,-W*.45,W*.45),lt=yt.clone().addScaledVector($.tangent,St),Et=w(A+St,F,k),bt=Et+ce(s,.44,.86),Nt=ce(s,.14,q+.22),Mt=lt.clone().addScaledVector(wt,.05).add(new C(0,Et+.36,0)),I=lt.clone().addScaledVector(wt,Nt).add(new C(0,bt,0));D(Mt,F,Et,.06),D(I,F,Et,.06),E.push(ho(new xn([lt,Mt,I]),6,5,.024,.007));for(let P=0;P<10;P++){const J=ce(s,.56,1.04),at=Mt.clone().lerp(I,$t((J-.5)*2,0,1)).add(new C(ce(s,-.24,.24),ce(s,-.06,.2),ce(s,-.24,.24))),dt=_o(at.x,at.z),st=Tn(dt.s,F*Qt.WALL_LINE),Dt=at.y-st,Tt=w(dt.s,F,Et);F*dt.u<Qt.WALL_LINE+.42&&Dt<Tt+.42&&(at.y=st+Tt+.44+ce(s,0,.12)),D(at,F,Tt,.08);const Ct=ce(s,.34,.54),kt=di.lerp(.56,.9,$t((at.y-(st+Tt))/.8,0,1));L(b,at,new C(Ct,Ct*.88,Ct),new Ge(ce(s,-.4,.4),s()*Math.PI*2,ce(s,-.4,.4)),kt,.15)}}}for(const A of Vn){if(!A.treePocket)continue;const F=A.treePocket.kind;F==="hero_pine"?O(A):F==="broadleaf"?X(A):F==="shrub"&&B(A.treePocket.s,A.side,A.fenceHeight,1.25,.28)}const H=[{s:14.3,side:-1,h:1.46,w:1.15,spill:.26},{s:17.8,side:-1,h:1.46,w:1.3,spill:.25},{s:13.4,side:1,h:1.44,w:1.45,spill:.3},{s:16.9,side:1,h:1.44,w:1.4,spill:.28},{s:26.8,side:-1,h:1.58,w:1.2,spill:.24},{s:28,side:1,h:1.54,w:1.3,spill:.26},{s:48.2,side:1,h:1.48,w:1.1,spill:.24}];for(const A of H)B(A.s,A.side,A.h,A.w,A.spill);if(y.length>0){const A=Qn(y,!1),F=new et(A,l);F.castShadow=!0,F.receiveShadow=!0,o.add(F);for(const k of y)k.dispose()}if(E.length>0){const A=Qn(E,!1),F=new et(A,u);F.castShadow=!0,F.receiveShadow=!0,o.add(F);for(const k of E)k.dispose()}function N(A,F,k,W,q){if(A.length===0)return null;const $=new tr(F,k,A.length);for(let K=0;K<A.length;K++)$.setMatrixAt(K,A[K].matrix),$.setColorAt(K,A[K].color);return $.instanceMatrix.needsUpdate=!0,$.instanceColor&&($.instanceColor.needsUpdate=!0),$.castShadow=!0,$.receiveShadow=!0,$.customDepthMaterial=new oc({depthPacking:ja,alphaMap:W,alphaTest:q}),$}const V=Rl(1,.78),Y=N(R,V,x,v,.34);Y&&o.add(Y);const Q=Rl(.62,.5),j=N(b,Q,T,M,.36);j&&o.add(j);function nt(A){r.value=A}return{group:o,update:nt}}function Pl(i){return i?i.isTexture?{map:i}:i:{}}function po(i){const t=new C(0,1,0),e=i.tangent.clone().negate(),n=new Vt().makeBasis(i.right,t,e);return new De().setFromRotationMatrix(n)}function V1(){const i=document.createElement("canvas");i.width=256,i.height=256;const t=i.getContext("2d");t.fillStyle="rgb(166, 164, 156)",t.fillRect(0,0,256,256),t.fillStyle="#181a1d",t.beginPath(),t.arc(112,128,88,0,Math.PI*2),t.fill(),t.fillStyle="#929088";for(let o=32;o<=224;o+=9)t.fillRect(20,o,184,4);t.fillStyle="#84827a";for(let o=36;o<=190;o+=26)t.fillRect(o,32,4,194);t.strokeStyle="#6c6961",t.lineWidth=3,t.strokeRect(208,22,36,212),t.fillStyle="#2d4a78",t.fillRect(216,48,20,8);const e=t.createLinearGradient(0,0,0,60);e.addColorStop(0,"rgba(116, 58, 28, 0.58)"),e.addColorStop(1,"rgba(116, 58, 28, 0)"),t.fillStyle=e,t.fillRect(0,0,256,60);const n=new Ve(i);return n.colorSpace=te,n}function X1(){const i=document.createElement("canvas");i.width=256,i.height=256;const t=i.getContext("2d"),e=pe(3321);t.fillStyle="#a8a59c",t.fillRect(0,0,256,256);for(let s=0;s<140;s++){const r=e()*256,a=e()*140;t.fillStyle=`rgba(74, 68, 58, ${.08+e()*.14})`,t.fillRect(r,a,2+e()*4,24+e()*76)}const n=t.createLinearGradient(0,0,0,44);n.addColorStop(0,"rgba(116, 58, 26, 0.65)"),n.addColorStop(1,"rgba(116, 58, 26, 0)"),t.fillStyle=n,t.fillRect(0,0,256,44);const o=new Ve(i);return o.colorSpace=te,o}function q1(){const t=document.createElement("canvas");t.width=256,t.height=256;const e=t.getContext("2d"),n=document.createElement("canvas");n.width=256,n.height=256;const o=n.getContext("2d"),s=pe(8844);e.fillStyle="#183016",e.fillRect(0,0,256,256),o.fillStyle="#000000",o.fillRect(0,0,256,256);for(let c=0;c<40;c++){const d=s()*Math.PI*2,l=12+s()*68,u=128+Math.cos(d)*l,f=128+Math.sin(d)*l,h=14+s()*14,g=7+s()*6;e.save(),e.translate(u,f),e.rotate(d);const v=Math.floor(46+s()*38);e.fillStyle=`rgb(${Math.floor(v*.52)},${v},${Math.floor(v*.42)})`,e.beginPath(),e.ellipse(0,0,h,g,0,0,Math.PI*2),e.fill(),e.restore(),o.save(),o.translate(u,f),o.rotate(d),o.fillStyle="#ffffff",o.beginPath(),o.ellipse(0,0,h,g,0,0,Math.PI*2),o.fill(),o.restore()}const r=new Ve(t);r.colorSpace=te;const a=new Ve(n);return{map:r,alphaMap:a}}function Ns(i,t,e,n=!0){const o=[new Lt(0,0),new Lt(t,0),new Lt(i*.94,e*.84)];return n?(o.push(new Lt(i*1.04,e*.87)),o.push(new Lt(i*1.04,e)),o.push(new Lt(i*.88,e))):(o.push(new Lt(i,e)),o.push(new Lt(i*.88,e))),o.push(new Lt(i*.85,e*.8)),o.push(new Lt(0,e*.78)),new es(o,18)}function Y1(i,t,e,n){const o=new le;o.name="StreetProps";const s=pe(6024),r=(A,F={})=>(typeof n=="function"&&n(A,e,F),A),a=r(new Ut({color:6974566,roughness:.92,metalness:.02,envMapIntensity:.45})),c=r(new Ut({color:1447964,roughness:.78,metalness:.15})),d=X1(),l=r(new Ut({color:11710632,map:d,roughness:.72,metalness:.16,envMapIntensity:.55})),u=Pl(i?.ac_grille),f=u.map||V1(),h=r(new Ut({color:15131868,map:f,bumpMap:u.bumpMap||f,bumpScale:.008,roughnessMap:u.roughnessMap||null,roughness:u.roughnessMap?.96:.7,metalness:.16,envMapIntensity:.55})),g=r(new Ut({color:11710114,roughness:.78,metalness:.03,envMapIntensity:.45})),v=r(new Ut({color:7107192,roughness:.68,metalness:.05})),m=r(new Ut({color:9344670,metalness:.72,roughness:.42,envMapIntensity:.72})),p=new Map;if(Array.isArray(t?.wallZones))for(const A of t.wallZones)A?.lotId&&p.set(A.lotId,A);function S(A){const F=p.get(A.id);return F&&typeof F.wallU=="number"?F.wallU:A.side*Qt.WALL_LINE}function M(A=!0,F=1.65){const k=new le,W=A?.115:0;if(A)for(const vt of[-.24,.24]){const G=new et(new Ot(.11,.125,.34),a);G.position.set(vt,.055,0),G.castShadow=!0,G.receiveShadow=!0,k.add(G);for(const St of[-.025,.025]){const lt=new et(new Ot(.032,.052,.346),c);lt.position.set(vt+St,.056,0),k.add(lt)}}const q=new et(new Ot(.78,.56,.29),l);q.position.set(0,W+.28,0),q.castShadow=!0,q.receiveShadow=!0,k.add(q);const $=new et(new Ot(.795,.022,.305),l);$.position.set(0,W+.562,0),k.add($);const K=new et(new Xn(.74,.52),h);K.position.set(0,W+.28,.147),k.add(K);const yt=new et(new _n(.195,.012,8,24),c);yt.position.set(-.07,W+.28,.146),k.add(yt);for(let vt=0;vt<8;vt++){const G=new et(new Ot(.012,.014,.21),l);G.position.set(-.394,W+.12+vt*.048,0),k.add(G)}const wt=new et(new Ot(.045,.16,.11),l);wt.position.set(.405,W+.16,-.03),k.add(wt);for(const[vt,G]of[[.015,.016],[-.018,.013]]){const St=new xn([new C(.41,W+.14+vt,-.04),new C(.47,W+.16+vt,-.14),new C(.46,W+.36,-.19),new C(.46,W+F,-.19)]),lt=new et(new Wn(St,16,G,6,!1),g);lt.castShadow=!0,k.add(lt)}if(A){const vt=new xn([new C(.4,W+.08,-.03),new C(.44,.06,.02),new C(.36,.012,.11),new C(.22,.008,.15)]),G=new et(new Wn(vt,14,.0085,6,!1),v);k.add(G)}return k}for(const A of Vn){if(A.sEnd<-2||A.sStart>62)continue;const F=p.get(A.id),k=S(A),W=F?.houseFaceU??A.side*(Math.abs(k)+A.setback);if(A.hasACGround){const q=A.id==="R1"?9.38:A.id==="L3"?25.8:$t(A.gateS+A.side*1.15,A.sStart+.9,A.sEnd-.9),$=Qt.WALL_LINE+.42,K=A.side*Math.max($,Math.abs(W)-.18),yt=Re(q),wt=M(!0,1.72);wt.position.copy(oe(q,K,-.005,!0)),wt.quaternion.copy(po(yt)),wt.rotateY(-A.side*Math.PI*.5),o.add(wt)}if(A.hasACEave){const q=A.id==="L1"?5.3:A.id==="R4"?37.85:(A.sStart+A.sEnd)*.5-1.1,$=A.side*(Math.abs(W)-.16),K=Re(q),yt=M(!1,1.15);yt.position.copy(oe(q,$,3.15,!0)),yt.quaternion.copy(po(K)),yt.rotateY(-A.side*Math.PI*.5);for(const wt of[-.24,.24]){const vt=new et(new Ot(.035,.035,.48),m);vt.position.set(wt,-.018,-.11),yt.add(vt);const G=new et(new Ot(.035,.36,.035),m);G.position.set(wt,-.18,-.16),yt.add(G);const St=new et(new Ot(.028,.36,.028),m);St.position.set(wt,-.15,-.05),St.rotation.x=.72,yt.add(St)}o.add(yt)}}const x=[r(new Ut({color:8143661,roughness:.72,metalness:.02})),r(new Ut({color:2241094,roughness:.34,metalness:.06})),r(new Ut({color:8026994,roughness:.72,metalness:.02})),r(new Ut({color:4078136,roughness:.72,metalness:.02}))],T=r(new Ut({color:2103828,roughness:.96,metalness:0})),y=Pl(i?.broadleaf),E=!y.map||!y.alphaMap?q1():null,R=y.map||E.map,b=y.alphaMap||E.alphaMap,_=r(new Ut({color:8298612,map:R,alphaMap:b,alphaTest:.36,side:sn,roughness:.62,metalness:0,envMapIntensity:.4}),{capillaryWet:!1}),w=r(new Ut({color:3096098,roughness:.85,metalness:0})),D=new Se;{const A=[],F=[],k=[],W=[],q=($,K,yt,wt)=>{const vt=A.length/3,G=new De().setFromEuler(new Ge(K,$,0,"YXZ")),St=[[-yt*.5,0,0,0,0],[yt*.5,0,0,1,0],[yt*.5,wt,0,1,1],[-yt*.5,wt,0,0,1]];for(const[lt,Et,bt,Nt,Mt]of St){const I=new C(lt,Et,bt).applyQuaternion(G);A.push(I.x,I.y,I.z);const P=new C(I.x,I.y+.3,I.z).normalize();F.push(P.x,P.y,P.z),k.push(Nt,Mt)}W.push(vt,vt+1,vt+2,vt,vt+2,vt+3)};q(0,.38,.24,.28),q(Math.PI*.5,-.35,.24,.28),D.setAttribute("position",new ee(A,3)),D.setAttribute("normal",new ee(F,3)),D.setAttribute("uv",new ee(k,2)),D.setIndex(W)}const L=[Ns(.135,.095,.22,!0),Ns(.165,.115,.27,!0),Ns(.11,.085,.18,!1),Ns(.15,.125,.15,!0)],O=[],X=new Ae,B={"-1":Vn.filter(A=>A.side===-1).map(A=>A.gateS),1:Vn.filter(A=>A.side===1).map(A=>A.gateS)};function H(A,F){const W=Math.floor((A-Qt.S_MIN)/.6),q=Qt.S_MIN+(W+.5)*.6,K=(B[String(F)]||[]).some(yt=>Math.abs(yt-q)<.31||Math.abs(yt+1.6-q)<.3);return W%7===3||K}function N(A,F,k=1,W=0,q=!1){const $=Math.sign(F)||1;let K=A,yt=F;Math.abs(F)<Qt.WALL_LINE&&(yt=$*$t(Math.abs(F),2.06,2.12),H(K,$)&&(H(K+.6,$)?H(K-.6,$)||(K-=.6):K+=.6));const wt=oe(K,yt,-.002,!0),vt=new le;vt.position.copy(wt),vt.rotation.y=s()*Math.PI*2,vt.scale.setScalar(k);const G=[.22,.27,.18,.15][W%4],St=[.135,.165,.11,.15][W%4],lt=new et(L[W%L.length],x[W%x.length]);lt.castShadow=!0,lt.receiveShadow=!0,vt.add(lt);const Et=new et(new ae(St*.84,St*.8,.025,14),T);Et.position.y=G*.83,vt.add(Et);const bt=q?5:4,Nt=[];for(let Mt=0;Mt<bt;Mt++){const I=Mt/bt*Math.PI*2+s()*.6,P=ce(s,.02,St*.55),J=q?ce(s,.28,.55):ce(s,.14,.3),at=Math.cos(I)*P,dt=Math.sin(I)*P,st=at+Math.cos(I)*ce(s,.04,.13),Dt=dt+Math.sin(I)*ce(s,.04,.13),Tt=G*.84,Ct=new xn([new C(at,Tt,dt),new C((at+st)*.5,Tt+J*.55,(dt+Dt)*.5),new C(st,Tt+J,Dt)]),kt=new et(new Wn(Ct,5,.006,4,!1),w);vt.add(kt),Nt.push(new C(st,Tt+J*.72,Dt)),Nt.push(new C((at+st)*.5,Tt+J*.45,(dt+Dt)*.5))}o.add(vt),vt.updateMatrixWorld(!0);for(const Mt of Nt){const I=Mt.clone().applyMatrix4(vt.matrixWorld),P=k*(q?ce(s,.82,1.25):ce(s,.68,1.05));X.position.copy(I),X.rotation.set(ce(s,-.35,.35),s()*Math.PI*2,ce(s,-.35,.35)),X.scale.setScalar(P),X.updateMatrix();const J=ce(s,.64,.94);O.push({matrix:X.matrix.clone(),color:new Kt(J*.95,J*1.02,J*.88)})}}const V=[{s:8.85,u:2.6,sc:1.02,idx:0,tall:!0},{s:9.08,u:2.52,sc:.86,idx:2,tall:!1},{s:9.96,u:2.58,sc:1.08,idx:1,tall:!0},{s:10.22,u:2.52,sc:.84,idx:0,tall:!1},{s:9.48,u:2.09,sc:.96,idx:0,tall:!1},{s:9.7,u:2.11,sc:.78,idx:3,tall:!1},{s:12.36,u:2.08,sc:1.04,idx:0,tall:!0},{s:12.64,u:2.11,sc:.84,idx:2,tall:!1},{s:13.64,u:2.08,sc:.96,idx:0,tall:!0},{s:13.94,u:2.1,sc:1,idx:2,tall:!0},{s:14.26,u:2.09,sc:.82,idx:1,tall:!1},{s:6.46,u:-2.09,sc:.94,idx:0,tall:!0},{s:6.72,u:-2.11,sc:.78,idx:2,tall:!1},{s:11.74,u:-2.08,sc:1.02,idx:0,tall:!0},{s:12.02,u:-2.1,sc:.82,idx:3,tall:!1},{s:13.68,u:-2.09,sc:.9,idx:1,tall:!1},{s:23.62,u:-2.09,sc:.96,idx:0,tall:!0},{s:23.9,u:-2.11,sc:.8,idx:2,tall:!1},{s:26.86,u:2.08,sc:.95,idx:0,tall:!0},{s:27.14,u:2.11,sc:.84,idx:1,tall:!1},{s:35.12,u:-2.09,sc:.92,idx:0,tall:!1},{s:35.58,u:2.09,sc:.98,idx:2,tall:!0}];for(const A of V)N(A.s,A.u,A.sc,A.idx,A.tall);if(O.length>0){const A=new tr(D,_,O.length);for(let F=0;F<O.length;F++)A.setMatrixAt(F,O[F].matrix),A.setColorAt(F,O[F].color);A.instanceMatrix.needsUpdate=!0,A.instanceColor&&(A.instanceColor.needsUpdate=!0),A.castShadow=!0,A.receiveShadow=!0,A.customDepthMaterial=new oc({depthPacking:ja,alphaMap:b,alphaTest:.36}),o.add(A)}{const k=Re(28.5),W=oe(28.5,-2.06,-.02,!0),q=new le;q.position.copy(W),q.quaternion.copy(po(k));const $=3.35,K=new et(new ae(.034,.036,$,12),m);K.position.y=$*.5,K.castShadow=!0,q.add(K);const yt=r(new Ut({color:13130530,roughness:.48,metalness:.12,envMapIntensity:.65})),wt=new et(new ae(.04,.04,.36,12),yt);wt.position.y=1.45,q.add(wt);const vt=new le;vt.position.set(.14,3.06,.06),vt.rotation.y=.48,vt.rotation.x=.14;const G=new et(new Ot(.22,.04,.04),m);G.position.set(-.08,0,-.04),vt.add(G);const St=new et(new ae(.32,.32,.06,24),yt);St.rotation.x=Math.PI*.5,St.castShadow=!0,vt.add(St);const lt=yt.clone();lt.side=sn;const Et=new et(new ae(.335,.335,.14,24,1,!0,-Math.PI*.45,Math.PI*.9),lt);Et.rotation.x=-Math.PI*.5,Et.position.z=.05,vt.add(Et);const bt=new Ut({color:15660024,metalness:.96,roughness:.04,envMapIntensity:1.85}),Nt=new et(new Po(.46,24,16,0,Math.PI*2,0,.72),bt);Nt.rotation.x=Math.PI*.5,Nt.position.z=-.32,vt.add(Nt),q.add(vt),o.add(q),t.colliders.push({minX:W.x-.12,maxX:W.x+.12,minZ:W.z-.12,maxZ:W.z+.12})}{const k=Re(10.6),W=oe(10.6,2.02,-.008,!0),q=new le;q.position.copy(W),q.quaternion.copy(po(k)),q.rotateY(.06);const $=new le;$.rotation.z=.065;const K=r(new Ut({color:5665924,metalness:.58,roughness:.34})),yt=r(new Ut({color:1579548,roughness:.78,metalness:.04})),wt=r(new Ut({color:13949664,metalness:.88,roughness:.2})),vt=r(new Ut({color:2499104,roughness:.65,metalness:.05})),G=r(new Ut({color:2961718,metalness:.55,roughness:.45,wireframe:!0})),St=.315,lt=J=>{const at=new le;at.position.set(0,St,J);const dt=new et(new _n(St-.018,.018,10,28),yt);dt.rotation.y=Math.PI*.5,dt.castShadow=!0,at.add(dt);const st=new et(new _n(St-.036,.009,8,28),wt);st.rotation.y=Math.PI*.5,at.add(st);const Dt=new et(new ae(.018,.018,.08,10),wt);Dt.rotation.z=Math.PI*.5,at.add(Dt);const Tt=new ae(.002,.002,(St-.038)*2,4);for(let kt=0;kt<8;kt++){const xt=new et(Tt,wt);xt.rotation.x=kt/8*Math.PI,at.add(xt)}const Ct=new et(new _n(St+.016,.022,6,18,Math.PI*1.15),K);return Ct.rotation.y=Math.PI*.5,Ct.rotation.z=-Math.PI*.08,at.add(Ct),at};$.add(lt(-.54)),$.add(lt(.54));const Et=(J,at,dt)=>{const st=new xn(J),Dt=new et(new Wn(st,12,at,6,!1),dt);Dt.castShadow=!0,$.add(Dt)};Et([new C(0,.31,-.1),new C(0,.78,-.22)],.015,K),Et([new C(0,.58,.42),new C(0,.94,.34)],.016,K),Et([new C(0,.64,.4),new C(0,.39,.14),new C(0,.33,-.1)],.017,K),Et([new C(-.04,.315,.54),new C(-.02,.62,.41)],.011,K),Et([new C(.04,.315,.54),new C(.02,.62,.41)],.011,K);for(const J of[-.045,.045])Et([new C(J,.315,-.54),new C(J*.4,.31,-.1)],.009,K),Et([new C(J,.315,-.54),new C(J*.4,.69,-.2)],.009,K);const bt=new et(new Ot(.036,.13,.46),K);bt.position.set(.032,.31,-.32),$.add(bt),Et([new C(-.24,.98,.18),new C(-.18,1.02,.34),new C(0,1.02,.35),new C(.18,1.02,.34),new C(.24,.98,.18)],.011,wt);const Nt=new et(new Ot(.16,.06,.23),vt);Nt.position.set(0,.84,-.24),$.add(Nt);const Mt=new et(new Ot(.32,.21,.24),G);Mt.position.set(0,.78,.52),$.add(Mt);const I=new et(new Ot(.16,.018,.36),wt);I.position.set(0,.69,-.49),$.add(I);const P=new et(new Ot(.05,.035,.02),r(new Ut({color:12065304,roughness:.25})));P.position.set(0,.67,-.68),$.add(P),Et([new C(.05,.31,-.54),new C(.11,.01,-.62),new C(-.08,.01,-.62),new C(-.05,.31,-.54)],.008,wt),q.add($),o.add(q),t.colliders.push({minX:W.x-.24,maxX:W.x+.24,minZ:W.z-.8,maxZ:W.z+.8})}const Y=r(new Ut({color:8093306,roughness:.74,metalness:.18,envMapIntensity:.45})),Q=r(new Ut({color:4541010,roughness:.48,metalness:.52})),j=r(new Ut({color:3300224,roughness:.56,metalness:.04})),nt=r(new Gs({color:14213352,roughness:.18,metalness:.05,transparent:!0,opacity:.65}));for(const A of Vn){if(A.sEnd<0||A.sStart>54)continue;const F=p.get(A.id),k=S(A),W=F?.houseFaceU??A.side*(Math.abs(k)+A.setback);if(A.id==="L1"||A.id==="R1"||A.id==="L2"||A.id==="R2"||A.id==="L3"){const q=A.id==="R1"?5.95:$t(A.gateS-A.side*1.35,A.sStart+.6,A.sEnd-.6),$=Re(q),K=new le;K.position.copy(oe(q,W-A.side*.036,1.52,!0)),K.quaternion.copy(po($)),K.rotateY(-A.side*Math.PI*.5);const yt=new et(new Ot(.16,.24,.075),Y);yt.castShadow=!0,yt.receiveShadow=!0,K.add(yt);const wt=new et(new ae(.042,.042,.018,14),c);wt.rotation.x=Math.PI*.5,wt.position.set(0,.035,.042),K.add(wt);const vt=new et(new ae(.01,.01,2.1,6),Y);vt.position.set(.035,.6,-.015),K.add(vt),o.add(K)}if(A.id==="L1"||A.id==="R1"||A.id==="L2"||A.id==="R2"||A.id==="R3"){const q=A.gateS-.78,$=Re(q),K=new et(new Ot(.32,.24,.12),Q);K.position.copy(oe(q,k-A.side*.05,A.fenceHeight*.72,!0)),K.quaternion.copy(po($)),K.rotateY(-A.side*Math.PI*.5),K.castShadow=!0,o.add(K)}}for(const A of[{s:9.05,u:2.54,rot:.4},{s:13.72,u:-2.09,rot:-.9}]){const F=new le;F.position.copy(oe(A.s,A.u,-.008,!0)),F.rotation.y=A.rot;const k=new et(new ae(.085,.095,.21,14),j);k.position.y=.105,k.castShadow=!0,F.add(k);const W=new et(new ae(.012,.022,.26,8),j);W.position.set(.14,.18,0),W.rotation.z=-.78,F.add(W);const q=new et(new _n(.07,.01,6,14,Math.PI*1.1),j);q.position.set(-.05,.15,0),q.rotation.z=.6,F.add(q),o.add(F)}{const A=new le;A.position.copy(oe(8.22,2.48,-.008,!0)),A.rotation.z=-.14,A.rotation.x=.06;const F=new et(new rr(.036,.64,10),nt);F.position.y=.36,F.rotation.x=Math.PI,A.add(F);const k=new et(new ae(.006,.006,.82,6),m);k.position.y=.41,A.add(k);const W=new et(new _n(.032,.008,6,12,Math.PI),r(new Ut({color:15131870,roughness:.4})));W.position.set(.032,.82,0),A.add(W),o.add(A)}{const A=new et(new Ot(.42,.28,.34),r(new Ut({color:3691122,roughness:.58,metalness:.08})));A.position.copy(oe(25.1,-2.44,.13,!0)),A.rotation.y=.15,A.castShadow=!0,A.receiveShadow=!0,o.add(A)}return{group:o}}function $1(i){const t=new C(0,1,0),e=i.tangent.clone().negate(),n=new Vt().makeBasis(i.right,t,e);return new De().setFromRotationMatrix(n)}function ie(i,t,e){return i+(t-i)*e}function nn(i,t=!1){const e=i.length,n=i[0].length,o=new Float32Array(e*n*3),s=new Float32Array(e*n*2);let r=0,a=0;for(let l=0;l<e;l++){const u=e>1?l/(e-1):0;for(let f=0;f<n;f++){const h=n>1?f/(n-1):0,g=i[l][f];o[r++]=g.x,o[r++]=g.y,o[r++]=g.z,s[a++]=h,s[a++]=u}}const c=[];for(let l=0;l<e-1;l++)for(let u=0;u<n-1;u++){const f=l*n+u,h=f+1,g=(l+1)*n+u,v=g+1;t?(c.push(f,g,h),c.push(h,g,v)):(c.push(f,h,g),c.push(h,v,g))}const d=new Se;return d.setAttribute("position",new Pe(o,3)),d.setAttribute("uv",new Pe(s,2)),d.setIndex(c),d.computeVertexNormals(),d}function Z1(){const i=document.createElement("canvas");i.width=512,i.height=256;const t=i.getContext("2d"),e=t.createLinearGradient(0,0,0,256);e.addColorStop(0,"#f4c828"),e.addColorStop(1,"#e8b614"),t.fillStyle=e,t.fillRect(0,0,512,256),t.strokeStyle="#c4960c",t.lineWidth=8,t.strokeRect(10,10,492,236),t.fillStyle="#152317",t.textAlign="center",t.font='bold 48px "Hiragino Kaku Gothic ProN", "Yu Gothic", "Meiryo", sans-serif',t.fillText("品川 580",256,78),t.font='bold 96px "Hiragino Kaku Gothic ProN", "Yu Gothic", "Meiryo", sans-serif',t.fillText("さ 41-82",268,202),t.fillStyle="#bcc3cb";for(const o of[88,424])t.beginPath(),t.arc(o,42,9,0,Math.PI*2),t.fill(),t.strokeStyle="#6c737c",t.lineWidth=2,t.stroke();const n=new Ve(i);return n.colorSpace=te,n.anisotropy=8,n}function K1(){const e=document.createElement("canvas");e.width=256,e.height=512;const n=e.getContext("2d");n.clearRect(0,0,256,512);const o=(a,c,d,l,u)=>{n.save(),n.translate(a,c),n.scale(1,l/d);const f=n.createRadialGradient(0,0,d*.12,0,0,d);f.addColorStop(0,`rgba(4, 6, 10, ${u})`),f.addColorStop(.45,`rgba(5, 7, 12, ${u*.72})`),f.addColorStop(.76,`rgba(6, 8, 14, ${u*.25})`),f.addColorStop(1,"rgba(6, 8, 14, 0.0)"),n.fillStyle=f,n.beginPath(),n.arc(0,0,d,0,Math.PI*2),n.fill(),n.restore()};o(256*.5,512*.5,256*.48,512*.47,.76),o(256*.5,512*.5,256*.34,512*.37,.65);const s=[[256*.21,512*.235],[256*.79,512*.235],[256*.21,512*.765],[256*.79,512*.765]];for(const[a,c]of s)o(a,c,256*.13,512*.085,.85);const r=new Ve(e);return r.colorSpace=te,r.needsUpdate=!0,r}function J1(){return new rn({transparent:!0,depthWrite:!1,blending:qs,side:hi,uniforms:{uColor:{value:new Kt(un.HEADLIGHT_HEX)},uOpacity:{value:.044}},vertexShader:`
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
    `})}const Yt={beltHalfW:.73,roofHalfW:.61,zRearJoin:-1.42,zFrontJoin:1.44,frontArchZ:1.08,rearArchZ:-1.06,archR:.345,ySill:.21,yBelt:.96,yHoodNose:.815,yRoofEdge:1.59,trackHalf:.64,wheelR:.275,wheelW:.175};function zi(i,t){const e=$t((t-Yt.ySill)/(Yt.yBelt-Yt.ySill),0,1);let n=Yt.beltHalfW-.036*Math.pow(1-e,2.2)+.018*Math.sin(Math.PI*Math.pow(e,.85));if(i>.96){const o=an(.96,Yt.zFrontJoin,i);n-=o*(.01+.016*an(.45,1,e))}else if(i<-1.1){const o=an(-1.1,Yt.zRearJoin,i);n-=o*(.01+.012*an(.45,1,e))}return n}function lc(i){if(i<=.96)return i<-1.1?ie(Yt.yBelt,.952,an(-1.1,Yt.zRearJoin,i)):Yt.yBelt;const t=an(.96,Yt.zFrontJoin,i);return ie(.972,Yt.yHoodNose,Math.pow(t,.92))}function Qo(i,t){const n=Math.sin(i),o=Math.max(0,Math.cos(i)),s=Math.sign(n)*Math.pow(Math.abs(n),.625),r=Math.pow(o,.625),a=zi(Yt.zFrontJoin,t),c=$t((t-Yt.ySill)/(Yt.yHoodNose-Yt.ySill),0,1),d=.205+.058*Math.sin(Math.PI*Math.pow(c,.72))-.01*an(.75,1,c),l=s*a,u=Yt.zFrontJoin+r*d;return new C(l,t,u)}function Us(i,t){const e=zi(Yt.zFrontJoin,t),n=$t(i/e,-.99,.99),o=Math.sign(n)*Math.pow(Math.abs(n),3.2/2),s=Math.asin($t(o,-1,1)),r=Qo(s,t),a=Qo(s+.01,t).sub(Qo(s-.01,t)),c=Math.atan2(-a.z,a.x);return{point:r,phi:s,yaw:c}}function j1(i,t){const n=Math.sin(i),o=Math.max(0,Math.cos(i)),s=Math.sign(n)*Math.pow(Math.abs(n),.625),r=Math.pow(o,.625),a=zi(Yt.zRearJoin,t),c=$t((t-Yt.ySill)/(Yt.yBelt-Yt.ySill),0,1),d=.22-.045*an(.55,1,c);return new C(s*a,t,Yt.zRearJoin-r*d)}function Q1(i){return zi(i,lc(i))}function yu(i){let t=Yt.roofHalfW;return i>.15?t-=.015*an(.15,.58,i):i<-1.05&&(t-=.018*an(-1.05,-1.4,i)),t}function wu(i){return i>.15?ie(Yt.yRoofEdge,1.572,an(.15,.58,i)):i<-1.05?ie(Yt.yRoofEdge,1.578,an(-1.05,-1.4,i)):Yt.yRoofEdge}function Yn(i,t,e,n=0){const o=$t(t,Yt.zRearJoin,.96),s=$t(t,-1.4,.58),r=Q1(o),a=yu(s),c=lc(o),d=wu(s),l=.012*Math.sin(Math.PI*e),u=ie(r,a,e)+l+n,f=ie(c,d,e);return new C(i*u,f,t)}function tv(i,t,e,n){const o=new le;o.name="DistantKeiWagon";const s=Qt.CAR_S,r=Qt.CAR_U,a=Re(s),c=oe(s,r,0,!0);o.position.copy(c),o.quaternion.copy($1(a));const d=(ct,gt)=>(typeof n=="function"&&n(ct,e,gt),ct),l=d(new Gs({color:8423828,metalness:.68,roughness:.16,clearcoat:1,clearcoatRoughness:.07,envMapIntensity:1.35})),u=new Gs({color:725272,metalness:.1,roughness:.04,clearcoat:1,clearcoatRoughness:.03,transparent:!0,opacity:.8,envMapIntensity:1.8}),f=new Gs({color:16777215,metalness:.02,roughness:.03,clearcoat:1,clearcoatRoughness:.02,transparent:!0,opacity:.24,envMapIntensity:1.85}),h=d(new Ut({color:1316378,roughness:.56,metalness:.16})),g=d(new Ut({color:855826,roughness:.92,metalness:.04})),v=d(new Ut({color:14476008,metalness:.94,roughness:.11,envMapIntensity:1.35})),m=d(new Ut({color:3488580,metalness:.9,roughness:.18,envMapIntensity:1.25})),p=d(new Ut({color:1382170,roughness:.8,metalness:.04})),S=d(new Ut({color:4541526,metalness:.86,roughness:.24,envMapIntensity:1.15})),M=new Ut({color:1447966,roughness:.88,metalness:.04}),x=new Ut({color:16774624,emissive:16773327,emissiveIntensity:36,roughness:.08}),T=new Ut({color:16772304,emissive:16770232,emissiveIntensity:9.5,roughness:.15}),y=new Ut({color:16753720,emissive:16747804,emissiveIntensity:6,roughness:.2}),E=new Ut({color:12065304,emissive:14489624,emissiveIntensity:5.5,roughness:.22}),R=new Ut({color:16769202,emissive:16760438,emissiveIntensity:1.8,roughness:.4}),b=new To({map:K1(),transparent:!0,depthWrite:!1,polygonOffset:!0,polygonOffsetFactor:-2,polygonOffsetUnits:-2}),_=new et(new Xn(2.22,4.08),b);_.rotation.x=-Math.PI*.5,_.position.set(0,.008,.01),_.renderOrder=1,o.add(_);const w=new le;o.add(w);const D=(ct,gt)=>[ct-gt,ct+gt],[L,O]=D(Yt.rearArchZ,Yt.archR),[X,B]=D(Yt.frontArchZ,Yt.archR),H=[],N=(ct,gt,pt,Pt=!1)=>{for(let At=Pt?1:0;At<=pt;At++)H.push(ie(ct,gt,At/pt))};N(Yt.zRearJoin,L,3,!1);for(let ct=1;ct<=14;ct++){const gt=Math.PI-ct/14*Math.PI;H.push(Yt.rearArchZ+Yt.archR*Math.cos(gt))}N(O,X,10,!0);for(let ct=1;ct<=14;ct++){const gt=Math.PI-ct/14*Math.PI;H.push(Yt.frontArchZ+Yt.archR*Math.cos(gt))}N(B,Yt.zFrontJoin,3,!0);const V=ct=>{const gt=Math.abs(ct-Yt.rearArchZ);if(gt<Yt.archR)return .27+Math.sqrt(Math.max(0,Yt.archR*Yt.archR-gt*gt));const pt=Math.abs(ct-Yt.frontArchZ);return pt<Yt.archR?.27+Math.sqrt(Math.max(0,Yt.archR*Yt.archR-pt*pt)):Yt.ySill};for(const ct of[-1,1]){const pt=[];for(let _t=0;_t<=10;_t++){const z=_t/10,tt=[];for(const Z of H){const rt=V(Z),ft=lc(Z),mt=ie(rt,ft,z),It=ct*zi(Z,mt);tt.push(new C(It,mt,Z))}pt.push(tt)}const Pt=new et(nn(pt,ct===1),l);Pt.castShadow=!0,Pt.receiveShadow=!0,w.add(Pt);const At=new et(new Ot(.03,.045,1.4),h);At.position.set(ct*.692,.215,.01),w.add(At)}for(const ct of[Yt.frontArchZ,Yt.rearArchZ])for(const gt of[-1,1]){const pt=[];for(let Z=0;Z<=4;Z++){const rt=Z/4,ft=[];for(let mt=0;mt<=18;mt++){const It=mt/18*Math.PI,Gt=ie(Yt.archR-.004,Yt.archR+.042,rt),ne=ct-Gt*Math.cos(It),Xt=Math.max(Yt.ySill,.27+Gt*Math.sin(It)),ue=zi(ne,Xt),me=rt===0?-.025:.017*Math.sin(Math.PI*Math.pow(rt,.65));ft.push(new C(gt*(ue+me),Xt,ne))}pt.push(ft)}const _t=new et(nn(pt,gt===1),l);_t.castShadow=!0,_t.receiveShadow=!0,w.add(_t);const z=new et(new ae(Yt.archR-.005,Yt.archR-.005,.27,20,1,!0,0,Math.PI),g);z.material.side=sn,z.rotation.z=Math.PI*.5,z.position.set(gt*.585,.27,ct),w.add(z);const tt=new et(new sr(Yt.archR-.005,18,0,Math.PI),g);tt.rotation.y=gt*Math.PI*.5,tt.position.set(gt*.455,.27,ct),w.add(tt)}const Y=new et(new Ot(1.18,.06,3.04),g);Y.position.set(0,.225,.01),w.add(Y);{const pt=[];for(let tt=0;tt<=14;tt++){const Z=tt/14,rt=ie(Yt.ySill,Yt.yHoodNose,Z),ft=[];for(let mt=0;mt<=28;mt++){const It=ie(-Math.PI*.5,Math.PI*.5,mt/28),Gt=Qo(It,rt);Gt.y+=.014*Math.cos(It)*an(.65,1,Z),ft.push(Gt)}pt.push(ft)}const Pt=new et(nn(pt,!1),l);Pt.castShadow=!0,Pt.receiveShadow=!0,w.add(Pt);const At=12,_t=[];for(let tt=0;tt<=At;tt++){const Z=tt/At,rt=[];for(let ft=0;ft<=28;ft++){const mt=ie(-Math.PI*.5,Math.PI*.5,ft/28),It=Qo(mt,Yt.yHoodNose);It.y+=.014*Math.cos(mt);const Gt=2/3.2,ne=Math.sign(Math.sin(mt))*Math.pow(Math.abs(Math.sin(mt)),Gt),Xt=Math.max(0,Math.cos(mt)),ue=ne*zi(.96,.972),me=.96+.055*Math.pow(Xt,1.4),Ce=.972+.018*Xt,Ke=new C(ie(It.x,ue,Z),ie(It.y,Ce,Math.pow(Z,.9)),ie(It.z,me,Z)),Ye=.016*Math.sin(Math.PI*Z)*Math.pow(Xt,1.2),yn=.006*Math.sin(Math.PI*Z)*Math.exp(-Math.pow((Math.abs(ne)-.62)/.14,2));Ke.y+=Ye+yn,rt.push(Ke)}_t.push(rt)}const z=new et(nn(_t,!1),l);z.castShadow=!0,z.receiveShadow=!0,w.add(z)}{const pt=[];for(let _t=0;_t<=12;_t++){const z=_t/12,tt=ie(Yt.ySill,.952,z),Z=[];for(let rt=0;rt<=24;rt++){const ft=ie(Math.PI*.5,-Math.PI*.5,rt/24);Z.push(j1(ft,tt))}pt.push(Z)}const Pt=new et(nn(pt,!1),l);Pt.castShadow=!0,Pt.receiveShadow=!0,w.add(Pt);const At=new et(new Ot(1.06,.075,.04),h);At.position.set(0,.245,-1.635),w.add(At)}const Q=new et(new Ot(1.26,.05,2.25),M);Q.position.set(0,.36,-.25),w.add(Q);const j=new et(new Ot(1.12,.04,1.88),M);j.position.set(0,1.565,-.4),w.add(j);for(const ct of[-1,1]){const gt=new et(new Ot(.05,.52,2.15),M);gt.position.set(ct*.65,.68,-.24),w.add(gt)}{const pt=[];for(let At=0;At<=16;At++){const _t=At/16,z=[];for(let tt=0;tt<=20;tt++){const Z=ie(-1,1,tt/20),rt=Math.abs(Z),ft=Math.sqrt(Math.max(0,1-Z*Z)),mt=.58+.055*ft,It=-1.4-.055*ft,Gt=ie(mt,It,_t),ne=yu(Gt),Xt=wu(Gt),ue=Z*ne,me=Math.pow(Math.max(0,1-Math.pow(rt,4.2)),.48),Ce=Math.sin(Math.PI*Math.pow(_t,.92)),Ke=Xt+.062*me*(.22+.78*Ce);z.push(new C(ue,Ke,Gt))}pt.push(z)}const Pt=new et(nn(pt,!1),l);Pt.castShadow=!0,Pt.receiveShadow=!0,w.add(Pt);for(const At of[-.545,.545]){const _t=new et(new Ot(.022,.012,1.82),h);_t.position.set(At,1.612,-.41),w.add(_t)}}const nt=(ct,gt,pt,Pt,At,_t=.002)=>{const Z=[];for(let ft=0;ft<=8;ft++){const mt=ft/8,It=[];for(let Gt=0;Gt<=4;Gt++){const ne=ie(gt(mt),pt(mt),Gt/4);It.push(Yn(ct,ne,mt,_t))}Z.push(It)}const rt=new et(nn(Z,ct===1),At);rt.castShadow=!0,rt.receiveShadow=!0,w.add(rt);for(const ft of[gt,pt]){const mt=ft===pt,It=[];for(let ne=0;ne<=8;ne++){const Xt=ne/8,ue=ft(Xt),me=Yn(ct,ue,Xt,-Pt),Ce=Yn(ct,ue,Xt,_t);It.push(mt?[Ce,me]:[me,Ce])}const Gt=new et(nn(It,ct===1),At);w.add(Gt)}};for(const ct of[-1,1]){const Pt=[];for(let tt=0;tt<=6;tt++){const Z=ie(.015,.985,tt/6),rt=ie(.89,.52,Z),ft=ie(-1.34,-1.33,Z),mt=[];for(let It=0;It<=16;It++){const Gt=ie(ft,rt,It/16);mt.push(Yn(ct,Gt,Z,-.008))}Pt.push(mt)}const At=new et(nn(Pt,ct===1),u);w.add(At);const _t=[];for(let tt=0;tt<=2;tt++){const Z=ie(-.005,.032,tt/2),rt=[];for(let ft=0;ft<=12;ft++){const mt=ie(-1.36,.9,ft/12);rt.push(Yn(ct,mt,Z,.004))}_t.push(rt)}w.add(new et(nn(_t,ct===1),h));const z=[];for(let tt=0;tt<=2;tt++){const Z=ie(.958,.998,tt/2),rt=[];for(let ft=0;ft<=12;ft++){const mt=ie(-1.35,.56,ft/12);rt.push(Yn(ct,mt,Z,.003))}z.push(rt)}w.add(new et(nn(z,ct===1),h)),nt(ct,tt=>ie(.875,.505,tt),tt=>ie(.955,.58,tt),.035,l,.002),nt(ct,tt=>ie(-.2,-.23,tt),tt=>ie(-.08,-.12,tt),.024,h,.001),nt(ct,tt=>ie(-.97,-.99,tt),tt=>ie(-.87,-.89,tt),.024,h,.001),nt(ct,tt=>ie(-1.42,-1.4,tt),tt=>ie(-1.32,-1.31,tt),.035,l,.002)}{const pt=(_t,z,tt,Z)=>{const rt=[];for(let ft=0;ft<=10;ft++){const mt=ie(_t,z,ft/10),It=[];for(let Gt=0;Gt<=16;Gt++){const ne=ie(-1,1,Gt/16),Xt=Math.sqrt(Math.max(0,1-ne*ne)),ue=Yn(1,.945,0,-.008),me=Yn(1,.575,1,-.008),Ce=ie(ue.x-tt,me.x-tt,mt),Ke=.945+.055*Xt,Ye=.575+.055*Xt,yn=.972+.016*Xt,ei=1.572+.012*Xt,Bn=.014*Math.sin(Math.PI*mt)*Xt;It.push(new C(ne*Ce,ie(yn,ei,mt)+Bn*.4,ie(Ke,Ye,mt)+Bn+Z))}rt.push(It)}return rt},Pt=new et(nn(pt(-.015,1.015,.004,-.008),!1),h);w.add(Pt);const At=new et(nn(pt(.015,.985,.022,.001),!1),u);w.add(At)}{const pt=(Pt,At,_t,z)=>{const tt=[];for(let Z=0;Z<=8;Z++){const rt=ie(Pt,At,Z/8),ft=[];for(let mt=0;mt<=14;mt++){const It=ie(1,-1,mt/14),Gt=Math.sqrt(Math.max(0,1-It*It)),ne=Yn(1,-1.42,0,-.01),Xt=Yn(1,-1.4,1,-.01),ue=ie(ne.x-_t,Xt.x-_t,rt),me=ie(-1.53-.04*Gt,-1.42-.04*Gt,rt)+z,Ce=ie(.96,1.565,rt);ft.push(new C(It*ue,Ce,me))}tt.push(ft)}return tt};w.add(new et(nn(pt(-.01,1.01,.006,.006),!1),h)),w.add(new et(nn(pt(.02,.97,.024,-.002),!1),u))}const A=new et(new Ot(1.34,.025,.075),h);A.position.set(0,.975,.97),w.add(A);for(const[ct,gt,pt]of[[-.29,.48,.09],[.21,.44,.11]]){const Pt=new le;Pt.position.set(ct,1.005,.965),Pt.rotation.x=-.52,Pt.rotation.z=pt;const At=new et(new Ot(gt*.48,.012,.016),h);At.position.set(-gt*.2,-.006,0),At.rotation.z=.06,Pt.add(At);const _t=new et(new Ot(gt,.014,.018),h);_t.position.set(0,.004,.004),Pt.add(_t),w.add(Pt)}const F=new et(new Ot(.28,.014,.016),h);F.position.set(.08,1.01,-1.575),F.rotation.z=.08,w.add(F);const k=new et(new Ot(1.18,.22,.34),M);k.position.set(0,.91,.65),w.add(k);const W=new et(new Xn(.23,.085),R);W.position.set(-.31,.99,.48),W.rotation.y=Math.PI,w.add(W);const q=new et(new _n(.135,.017,8,18),M);q.position.set(-.31,1,.37),q.rotation.x=-.35,w.add(q);for(const ct of[-.3,.3]){const gt=new et(new Ot(.37,.5,.14),M);gt.position.set(ct,1.02,-.04),gt.rotation.x=-.14,w.add(gt);const pt=new et(new Ot(.19,.16,.1),M);pt.position.set(ct,1.35,-.09),w.add(pt)}const $=new et(new Ot(1.06,.44,.16),M);$.position.set(0,.98,-.94),$.rotation.x=-.12,w.add($);for(const ct of[-.32,.32]){const gt=new et(new Ot(.18,.14,.09),M);gt.position.set(ct,1.28,-.98),w.add(gt)}const K=new et(new Ot(.18,.045,.028),h);K.position.set(0,1.49,.55),w.add(K);{const gt=(Z,rt,ft,mt)=>{const It=[];for(let Gt=0;Gt<=2;Gt++){const ne=rt+ie(-ft,ft,Gt/2),Xt=[];for(let ue=0;ue<=12;ue++){const me=ie(-Z,Z,ue/12),{point:Ce}=Us(me,ne);Xt.push(new C(Ce.x,Ce.y,Ce.z+mt))}It.push(Xt)}return nn(It,!1)},pt=new et(gt(.35,.705,.056,.004),h);w.add(pt);const Pt=new et(gt(.355,.715,.015,.011),v);w.add(Pt);const At=new et(gt(.355,.752,.007,.009),v);w.add(At);const _t=new et(new Ot(.068,.046,.014),h);_t.position.set(0,.715,1.701),w.add(_t);const z=new et(new ae(.022,.022,.016,6),v);z.rotation.x=Math.PI*.5,z.scale.set(1.22,1,.9),z.position.set(0,.715,1.705),w.add(z);const tt=new et(gt(.42,.295,.062,.004),h);w.add(tt);for(const Z of[.265,.295,.325]){const rt=new et(gt(.41,Z,.007,.01),m);w.add(rt)}for(const Z of[-.22,.22]){const{point:rt}=Us(Z,.295),ft=new et(new Ot(.016,.115,.014),h);ft.position.set(rt.x,.295,rt.z+.008),w.add(ft)}}for(const ct of[-.535,.535]){const{point:gt,yaw:pt}=Us(ct,.305),Pt=new le;Pt.position.set(gt.x,.305,gt.z-.002),Pt.rotation.y=pt;const At=new et(new Ot(.115,.078,.028),h);Pt.add(At);const _t=new et(new ae(.029,.025,.022,16),m);_t.rotation.x=Math.PI*.5,_t.position.set(Math.sign(ct)*.012,0,.008),Pt.add(_t);const z=new et(new ae(.024,.024,.008,16),f);z.rotation.x=Math.PI*.5,z.position.set(Math.sign(ct)*.012,0,.018),Pt.add(z),w.add(Pt)}const yt=[];for(const ct of[-.495,.495]){const gt=Math.sign(ct),{point:pt,yaw:Pt}=Us(ct,.705),At=new le;At.position.set(pt.x,.705,pt.z-.024),At.rotation.y=Pt*1.15;const _t=new et(new Ot(.26,.13,.055),m);_t.position.set(0,0,-.01),At.add(_t);const z=new et(new Ot(.27,.14,.024),h);z.position.set(0,0,.004),At.add(z);const tt=new et(new ae(.044,.036,.032,20),v);tt.rotation.x=Math.PI*.5,tt.position.set(-gt*.032,.006,.012),At.add(tt);const Z=new et(new ae(.028,.022,.028,16),v);Z.rotation.x=Math.PI*.5,Z.position.set(-gt*.095,.008,.01),At.add(Z);const rt=new et(new Po(.036,16,12),x);rt.scale.set(1.08,.92,.45),rt.position.set(-gt*.032,.006,.018),At.add(rt);const ft=new et(new Ot(.14,.011,.016),T);ft.position.set(-gt*.045,-.042,.02),At.add(ft);const mt=new et(new Ot(.052,.088,.026),y);mt.position.set(gt*.095,.004,.014),At.add(mt);const It=new ae(.55,.55,.13,18,1,!0,-.24,.48),Gt=new et(It,f);Gt.scale.set(1,1,.25),Gt.position.set(0,0,-.095),At.add(Gt),w.add(At);const ne=J1(),Xt=new ae(.065,1.42,8.8,24,1,!0),ue=new et(Xt,ne);ue.position.set(ct,.69-.33,1.72+4.4),ue.rotation.x=-Math.PI*.5+.075,w.add(ue),yt.push(new C(ct,.705,1.72))}const wt=Z1(),vt=d(new Ut({map:wt,roughness:.28,metalness:.1})),G=new et(new Ot(.352,.184,.018),h);G.position.set(0,.445,1.708),w.add(G);const St=new et(new Ot(.33,.165,.012),vt);St.position.set(0,.445,1.716),w.add(St);const lt=new et(new Ot(.352,.184,.018),h);lt.position.set(0,.62,-1.644),w.add(lt);const Et=new et(new Ot(.33,.165,.012),vt);Et.position.set(0,.62,-1.652),Et.rotation.y=Math.PI,w.add(Et);for(const ct of[-.6,.6]){const gt=new et(new Ot(.115,.36,.045),h);gt.position.set(ct,.76,-1.565),gt.rotation.y=-Math.sign(ct)*.18,w.add(gt);const pt=new et(new Ot(.095,.33,.032),E);pt.position.set(ct,.76,-1.575),pt.rotation.y=-Math.sign(ct)*.18,w.add(pt)}const bt=new et(new Ot(.26,.03,.025),E);bt.position.set(0,1.545,-1.465),w.add(bt);for(const ct of[-1,1]){const gt=new le;gt.position.set(ct*.72,.985,.76);const pt=new et(new Ot(.022,.065,.09),h);pt.rotation.z=ct*.18,gt.add(pt);const Pt=new et(new Ot(.075,.028,.038),h);Pt.position.set(ct*.042,.012,-.015),Pt.rotation.y=ct*.18,gt.add(Pt);const At=new et(new Ot(.125,.092,.072),l);At.position.set(ct*.098,.028,-.022),At.rotation.y=ct*.12,At.castShadow=!0,gt.add(At);const _t=new et(new Xn(.108,.074),u);_t.position.set(ct*.098,.028,-.059),_t.rotation.y=Math.PI+ct*.12,gt.add(_t),w.add(gt);for(const z of[.02,-.76]){const tt=new et(new Ot(.024,.024,.125),v);tt.position.set(ct*.742,.85,z),w.add(tt)}}const Nt=new et(new ae(.004,.007,.26,6),h);Nt.position.set(.4,1.69,-1.24),Nt.rotation.x=-.35,w.add(Nt);const Mt=Yt.wheelR,I=Yt.wheelW,P=I*.5,J=.178,at=[new Lt(J-.012,-P*.84),new Lt(Mt-.038,-P*.98),new Lt(Mt-.01,-P*.96),new Lt(Mt,-P*.76),new Lt(Mt,P*.76),new Lt(Mt-.01,P*.96),new Lt(Mt-.038,P*.98),new Lt(J-.012,P*.84)],dt=new es(at,28);dt.rotateZ(Math.PI*.5);for(const ct of[Yt.frontArchZ,Yt.rearArchZ])for(const gt of[-1,1]){const pt=new le;pt.position.set(gt*Yt.trackHalf,Mt-.004,ct);const Pt=new et(dt,p);Pt.castShadow=!0,Pt.receiveShadow=!0,pt.add(Pt);const At=new et(new ae(J-.012,J-.012,I*.72,20),g);At.rotation.z=Math.PI*.5,pt.add(At);const _t=new et(new _n(J-.008,.014,10,28),S);_t.rotation.y=Math.PI*.5,_t.position.x=gt*(P*.8),pt.add(_t);const z=new Ot(.018,(J-.016)*2,.022);for(let rt=0;rt<5;rt++){const ft=new et(z,S);ft.rotation.x=rt/5*Math.PI,ft.position.x=gt*(P*.77),pt.add(ft)}const tt=new et(new ae(.044,.046,.022,16),S);tt.rotation.z=Math.PI*.5,tt.position.x=gt*(P*.8),pt.add(tt);const Z=new et(new _n(.024,.004,8,16),v);Z.rotation.y=Math.PI*.5,Z.position.x=gt*(P*.86),pt.add(Z),o.add(pt)}o.updateMatrixWorld(!0);const st=a.tangent.clone().negate();st.y=-.085,st.normalize();for(const ct of yt){const gt=ct.clone().applyMatrix4(o.matrixWorld);t.lightAnchors.push({type:"headlight",position:gt,direction:st.clone(),color:un.HEADLIGHT_HEX,intensity:45,distance:34,angle:.42})}const Dt=[new C(-.77,0,-1.72),new C(.77,0,-1.72),new C(-.77,0,1.72),new C(.77,0,1.72)];let Tt=1/0,Ct=-1/0,kt=1/0,xt=-1/0;for(const ct of Dt)ct.applyMatrix4(o.matrixWorld),Tt=Math.min(Tt,ct.x),Ct=Math.max(Ct,ct.x),kt=Math.min(kt,ct.z),xt=Math.max(xt,ct.z);t.colliders.push({minX:Tt,maxX:Ct,minZ:kt,maxZ:xt});function Bt(ct){w.position.y=Math.sin(ct*150)*.0012}return{group:o,update:Bt}}const ki=[{name:"Hero Alley Overview",s:4.2,u:-.05,eyeOffset:0,lookS:34,lookU:1,lookY:2.35},{name:"Wet Puddle & Genkan Detail",s:6.4,u:-.55,eyeOffset:-.24,lookS:10,lookU:2.25,lookY:1.05},{name:"Under Utility Pole & Pines",s:13.8,u:.22,eyeOffset:0,lookS:36,lookU:.65,lookY:3.1},{name:"Mid-Alley Curve & Car Reflections",s:24.5,u:-.18,eyeOffset:-.06,lookS:44,lookU:.25,lookY:1.45},{name:"Skyward Cumulonimbus & Wires",s:11.2,u:.12,eyeOffset:-.05,lookS:32,lookU:.1,lookY:11.5},{name:"Close-Up Car & Far Curve",s:34,u:-.42,eyeOffset:-.1,lookS:44.5,lookU:.2,lookY:1.28}];function ev(i,t,e,n={}){const o=n.onStep||null,s=n.onInteract||null,r=new C,a=new C;let c=0,d=0,l=0,u=0,f=0,h=0,g=!1,v=!1,m=0,p=0,S=!1,M=!1;const x=Object.create(null);function T(B){const H=ki[$t(B,0,ki.length-1)],N=oe(H.s,H.u,un.EYE_HEIGHT+H.eyeOffset,!0),V=oe(H.lookS,H.lookU,H.lookY,!1);r.copy(N),a.set(0,0,0);const Y=V.clone().sub(N).normalize();return c=Math.atan2(-Y.x,-Y.z),d=$t(Math.asin($t(Y.y,-.98,.98)),-1.18,1.28),E(0,0),H}function y(B,H,N,V,Y){const Q=oe(B,H,un.EYE_HEIGHT+(N||0),!0);r.copy(Q),a.set(0,0,0),c=V,d=$t(Y,-1.2,1.3),E(0,0)}function E(B,H){const N=l,V=(Math.sin(N*2)*.032+Math.cos(N*4)*.006)*H,Y=Math.sin(N)*.022*H,Q=Math.sin(N)*.0115*H,j=M?0:1,nt=Math.sin(B*1.45)*.0055*j,A=(Math.sin(B*.71)*.0022+Math.cos(B*1.93)*9e-4)*j,F=(Math.cos(B*.89)*.0018+Math.sin(B*2.31)*7e-4)*j,k=Math.sin(B*.53)*.0024*j,W=Math.cos(c),q=-Math.sin(c);i.position.set(r.x+W*Y,r.y+V+nt,r.z+q*Y);const $=new Ge($t(d+F,-1.22,1.32),c+A,Q+k+h,"YXZ");i.quaternion.setFromEuler($)}function R(B){const H=B.code;if(x[H]=!0,["KeyW","KeyA","KeyS","KeyD","ArrowUp","ArrowDown","ArrowLeft","ArrowRight"].includes(H)&&(S=!0,M=!1,s&&s()),H>="Digit1"&&H<="Digit6"){const N=parseInt(H.slice(5),10)-1;T(N)}}function b(B){x[B.code]=!1}function _(B){B.button===0&&(v=!0,m=B.clientX,p=B.clientY,s&&s())}function w(){v=!1}function D(){document.pointerLockElement!==t&&t.requestPointerLock&&t.requestPointerLock()}function L(B){if(g)c-=B.movementX*.0021,d=$t(d-B.movementY*.0021,-1.18,1.28),S=!0,M=!1;else if(v){const H=B.clientX-m,N=B.clientY-p;m=B.clientX,p=B.clientY;const V=.0032;c-=H*V,d=$t(d-N*V,-1.18,1.28),S=!0,M=!1}}function O(){g=document.pointerLockElement===t}window.addEventListener("keydown",R),window.addEventListener("keyup",b),t.addEventListener("mousedown",_),window.addEventListener("mouseup",w),t.addEventListener("dblclick",D),window.addEventListener("mousemove",L),document.addEventListener("pointerlockchange",O),T(0);function X(B,H){const N=Math.min(B,.05),V=(x.KeyW||x.ArrowUp?1:0)-(x.KeyS||x.ArrowDown?1:0),Y=(x.KeyD||x.ArrowRight?1:0)-(x.KeyA||x.ArrowLeft?1:0),Q=-Math.sin(c),j=-Math.cos(c),nt=Math.cos(c),A=-Math.sin(c),F=Q*V+nt*Y,k=j*V+A*Y,W=Math.hypot(F,k),q=!!(x.ShiftLeft||x.ShiftRight),$=W>.01?q?2.55:1.48:0,K=W>.01?F/W*$:0,yt=W>.01?k/W*$:0,wt=W>.01?8.5:10.5;a.x+=(K-a.x)*(1-Math.exp(-wt*N)),a.z+=(yt-a.z)*(1-Math.exp(-wt*N)),r.x+=a.x*N,r.z+=a.z*N;const{s:vt,u:G}=Vs(r,e.colliders,.34),lt=Tn(vt,G)+un.EYE_HEIGHT;M||(r.y+=(lt-r.y)*(1-Math.exp(-12*N)));const Et=Math.hypot(a.x,a.z);if(f+=(Et-f)*(1-Math.exp(-9*N)),f>.06){l+=N*(q?4.9:3.55)*$t(f/1.45,.35,1.55);const I=Math.floor(l/Math.PI);I!==u&&(u=I,o&&o(vt,G,f))}const bt=-Y*.012;h+=(bt-h)*(1-Math.exp(-7*N));const Nt=$t(f/1.45,0,1.25);E(H,Nt)}return{update:X,setPoseFromPreset:T,setCustomPose:y,setStaticMode(B){M=!!B},getState(){return{position:r.clone(),yaw:c,pitch:d,speed:f,userMoved:S,isPointerLocked:g}},dispose(){window.removeEventListener("keydown",R),window.removeEventListener("keyup",b),t.removeEventListener("mousedown",_),window.removeEventListener("mouseup",w),t.removeEventListener("dblclick",D),window.removeEventListener("mousemove",L),document.removeEventListener("pointerlockchange",O)}}}function nv(){let i=null,t=null,e=!1,n=!1,o=0;function s(){if(e){i&&i.state==="suspended"&&!n&&i.resume().catch(()=>{});return}const l=window.AudioContext||window.webkitAudioContext;if(l)try{i=new l,t=i.createGain(),t.gain.value=0,t.connect(i.destination);const u=i.sampleRate*3,f=i.createBuffer(1,u,i.sampleRate),h=f.getChannelData(0);let g=0,v=0,m=0;for(let x=0;x<u;x++){const T=Math.random()*2-1;g=.997*g+T*.029,v=.985*v+T*.032,m=.95*m+T*.048,h[x]=(g+v+m)*.35}const p=i.createBufferSource();p.buffer=f,p.loop=!0;const S=i.createBiquadFilter();S.type="lowpass",S.frequency.value=420;const M=i.createGain();M.gain.value=.14,p.connect(S),S.connect(M),M.connect(t),p.start(),t.gain.setTargetAtTime(.45,i.currentTime,.8),e=!0}catch{}}function r(){if(!i||n||i.state!=="running")return;const l=i.currentTime,u=i.createOscillator(),f=i.createGain(),h=i.createStereoPanner?i.createStereoPanner():null,g=950+Math.random()*1150;u.type="sine",u.frequency.setValueAtTime(g,l),u.frequency.exponentialRampToValueAtTime(g*1.55,l+.045),f.gain.setValueAtTime(1e-4,l),f.gain.linearRampToValueAtTime(.035+Math.random()*.03,l+.006),f.gain.exponentialRampToValueAtTime(1e-4,l+.09),u.connect(f),h?(h.pan.value=(Math.random()*2-1)*.85,f.connect(h),h.connect(t)):f.connect(t),u.start(l),u.stop(l+.1)}function a(l=!1){if(!i||n||i.state!=="running")return;const u=i.currentTime,f=Math.floor(i.sampleRate*(l?.14:.08)),h=i.createBuffer(1,f,i.sampleRate),g=h.getChannelData(0);for(let S=0;S<f;S++){const M=Math.exp(-S/f*(l?4.2:7.5));g[S]=(Math.random()*2-1)*M}const v=i.createBufferSource();v.buffer=h;const m=i.createBiquadFilter();m.type="bandpass",m.frequency.value=l?1450+Math.random()*450:620+Math.random()*220,m.Q.value=l?.9:1.4;const p=i.createGain();p.gain.value=l?.18:.13,v.connect(m),m.connect(p),p.connect(t),v.start(u)}function c(l){!e||n||(o-=l,o<=0&&(r(),o=.45+Math.random()*2.1))}function d(){return e?(n=!n,t&&i&&t.gain.setTargetAtTime(n?0:.45,i.currentTime,.15),n):(s(),!1)}return{init:s,update:c,playFootstep:a,toggleMute:d,isMuted:()=>n}}function iv(i,t,e,n,o={}){const s=o.onEnterVR||null,r=o.onExitVR||null,a=o.onStep||null,c=o.getDesktopPose||null,d=o.setDesktopPose||null,l=o.getVRConfig||(()=>({vrScale:.8,vrFoveation:1})),u=o.onCycleQualityPreset||null,f=o.onToggleVRHud||null,h=o.onLeftGripConnected||null,g=!!o.cleanMode;i.xr.enabled=!0,i.xr.setReferenceSpaceType("local-floor");const v=new le;v.name="XRRig",t.add(v),v.add(e);let m=null,p=!1,S=!1,M=0,x=!0,T=!0,y=!0,E=!0,R=0,b=!1,_=null,w=!1;const D=new C,L=Object.create(null);window.addEventListener("keydown",_t=>{L[_t.code]=!0}),window.addEventListener("keyup",_t=>{L[_t.code]=!1});const O=new C(0,1.56,0),X=new De,B=new C(0,1.56,-4.2),H=new De,N=new C,V=new C,Y=new C,Q=new C,j=new De,nt=new C,A=new C,F=new C,k=new C,W=new Ge(0,0,0,"YXZ");function q(_t){if(v.updateMatrixWorld(!0),p){let z=!1;if(_t){const tt=i.xr.getReferenceSpace();if(tt){const Z=_t.getViewerPose(tt);if(Z&&Z.transform){const rt=Z.transform.position,ft=Z.transform.orientation;O.set(rt.x,rt.y,rt.z),X.set(ft.x,ft.y,ft.z,ft.w),z=!0}}}if(!z){const tt=i.xr.getCamera();tt&&tt.position.lengthSq()>1e-6?(O.copy(tt.position),X.copy(tt.quaternion)):(O.copy(e.position),X.copy(e.quaternion))}B.copy(O).applyMatrix4(v.matrixWorld),H.copy(v.quaternion).multiply(X)}else e.updateMatrixWorld(),B.setFromMatrixPosition(e.matrixWorld),H.setFromRotationMatrix(e.matrixWorld)}const $=new Ut({color:2500914,roughness:.45,metalness:.25}),K=new Ut({color:4936548,roughness:.35,metalness:.5});function yt(){const _t=new le,z=new et(new ae(.017,.021,.105,10),$);z.rotation.x=Math.PI*.36,z.position.set(0,-.028,.032),_t.add(z);const tt=new et(new ae(.028,.024,.022,12),$);tt.rotation.x=Math.PI*.14,tt.position.set(0,.008,-.006),_t.add(tt);const Z=new et(new _n(.026,.0035,6,16),K);return Z.rotation.x=Math.PI*.48,Z.position.set(0,.016,-.01),_t.add(Z),_t.visible=!1,_t}const wt=[i.xr.getController(0),i.xr.getController(1)],vt=[i.xr.getControllerGrip(0),i.xr.getControllerGrip(1)],G=[];for(let _t=0;_t<2;_t++){const z=wt[_t],tt=vt[_t],Z=yt();tt.add(Z),G.push(Z);const rt=new Se().setFromPoints([new C(0,0,0),new C(0,0,-.35)]),ft=new Fa({color:16763018,transparent:!0,opacity:.28,depthWrite:!1}),mt=new zc(rt,ft);mt.visible=!1,z.add(mt),z.userData.rayLine=mt,z.addEventListener("connected",It=>{z.userData.inputSource=It.data,Z.visible=!0,mt.visible=!0,It.data&&It.data.handedness==="left"&&h&&h(tt)}),z.addEventListener("disconnected",()=>{z.userData.inputSource=null,Z.visible=!1,mt.visible=!1,_===z&&(b=!1,_=null)}),z.addEventListener("selectstart",()=>{p&&(b=!0,_=z)}),z.addEventListener("selectend",()=>{p&&b&&_===z&&(w&&dt(D),b=!1,_=null,Nt.visible=!1,Mt.visible=!1)}),v.add(z),v.add(tt)}const St=20,lt=new Float32Array((St+1)*3),Et=new Se;Et.setAttribute("position",new Pe(lt,3));const bt=new Fa({color:16760438,transparent:!0,opacity:.85,depthWrite:!1}),Nt=new zc(Et,bt);Nt.frustumCulled=!1,Nt.visible=!1,t.add(Nt);const Mt=new le,I=new et(new ar(.22,.27,24),new To({color:16762493,side:sn,transparent:!0,opacity:.88,depthWrite:!1}));I.rotation.x=-Math.PI*.5;const P=new et(new sr(.18,24),new To({color:16754253,side:sn,transparent:!0,opacity:.22,depthWrite:!1}));P.rotation.x=-Math.PI*.5,Mt.add(I,P),Mt.visible=!1,t.add(Mt);function J(_t,z,tt){const Z=oe(_t,z,0,!0);v.position.copy(Z),v.rotation.set(0,tt,0),v.updateMatrixWorld(!0)}function at(_t){M=(_t%ki.length+ki.length)%ki.length;const z=ki[M],tt=oe(z.s,z.u,0,!0),Z=oe(z.lookS,z.lookU,0,!0),rt=Z.x-tt.x,ft=Z.z-tt.z,mt=Math.atan2(-rt,-ft);J(z.s,z.u,mt)}function dt(_t){F.set(O.x,0,O.z).applyQuaternion(v.quaternion);const z=k.set(_t.x,0,_t.z),{s:tt,u:Z}=Vs(z,n.colliders,.34);v.position.set(z.x-F.x,Tn(tt,Z),z.z-F.z),v.updateMatrixWorld(!0),a&&a(tt,Z,1.5)}function st(_t,z){if(!_t){Nt.visible=!1,Mt.visible=!1,w=!1;return}_t.updateMatrixWorld(),Y.setFromMatrixPosition(_t.matrixWorld),j.setFromRotationMatrix(_t.matrixWorld),Q.set(0,0,-1).applyQuaternion(j).normalize();const tt=7.4,Z=-9.8,rt=1.65;let ft=!1;const mt=nt;for(let It=0;It<=St;It++){const Gt=It/St*rt,ne=Y.x+Q.x*tt*Gt,Xt=Y.y+Q.y*tt*Gt+.5*Z*Gt*Gt,ue=Y.z+Q.z*tt*Gt;if(!ft&&It>0){const Ce=_o(ne,ue),Ke=Tn(Ce.s,Ce.u);if(Xt<=Ke+.02){const Ye=(It-1)*3,yn=lt[Ye+1],ei=Math.max(1e-4,yn-Xt),Bn=$t((yn-Ke)/ei,0,1),Oe=di.lerp(lt[Ye],ne,Bn),Rn=di.lerp(lt[Ye+2],ue,Bn);A.set(Oe,Ke,Rn);const Be=Vs(A,n.colliders,.36);mt.set(A.x,Tn(Be.s,Be.u),A.z),ft=!0}}const me=It*3;ft?(lt[me]=mt.x,lt[me+1]=mt.y+.03,lt[me+2]=mt.z):(lt[me]=ne,lt[me+1]=Xt,lt[me+2]=ue)}if(Et.attributes.position.needsUpdate=!0,Nt.visible=!0,w=ft,ft){Mt.visible=!0,Mt.position.set(mt.x,mt.y+.022,mt.z);const It=1+.08*Math.sin(z*5);Mt.scale.setScalar(It)}else Mt.visible=!1}function Dt(_t){const z=_t.axes||[];if(z.length>=4){const tt=z[2]||0,Z=z[3]||0;if(Math.abs(tt)>.01||Math.abs(Z)>.01)return[tt,Z]}return[z[0]||0,z[1]||0]}async function Tt(){if(!navigator.xr)return pt(!0),!1;if(m)return await m.end(),!1;try{const _t=l();typeof i.xr.setFramebufferScaleFactor=="function"&&i.xr.setFramebufferScaleFactor($t(_t.vrScale??.8,.5,1));const z=await navigator.xr.requestSession("immersive-vr",{optionalFeatures:["local-floor","bounded-floor","hand-tracking"]});return await i.xr.setSession(z),!0}catch(_t){return console.warn("WebXR session start failed:",_t),Pt(),pt(!0),!1}}function Ct(_t){if(typeof i.xr.setFoveation=="function")try{i.xr.setFoveation($t(_t,0,1))}catch{}}i.xr.addEventListener("sessionstart",()=>{m=i.xr.getSession(),p=!0;const _t=l();if(Ct(_t.vrFoveation??1),c){const z=c(),{s:tt,u:Z}=_o(z.position.x,z.position.z);J($t(tt,Qt.WALK_S_MIN,Qt.WALK_S_MAX),$t(Z,-1.88+.25,Qt.WALK_HALF_WIDTH-.25),z.yaw)}else at(0);e.position.set(0,0,0),e.quaternion.identity(),O.set(0,1.56,0),X.identity(),q(null),s&&s(),Pt()}),i.xr.addEventListener("sessionend",()=>{const{s:_t,u:z}=_o(B.x,B.z);W.setFromQuaternion(H,"YXZ"),m=null,p=!1,b=!1,_=null,Nt.visible=!1,Mt.visible=!1;for(let tt=0;tt<G.length;tt++)G[tt].visible=!1,wt[tt].userData.rayLine&&(wt[tt].userData.rayLine.visible=!1);v.position.set(0,0,0),v.rotation.set(0,0,0),v.updateMatrixWorld(!0),d&&d($t(_t,Qt.WALK_S_MIN,Qt.WALK_S_MAX),$t(z,-1.88+.2,Qt.WALK_HALF_WIDTH-.2),0,W.y,$t(W.x,-.8,.8)),r&&r(),Pt()});function kt(_t,z,tt){if(q(tt),!p)return;const Z=Math.min(_t,.05),rt=i.xr.getSession();if(!rt)return;let ft=!1,mt=0,It=0,Gt=0,ne=0,Xt=0,ue=0,me=null,Ce=!1,Ke=!1,Ye=!1,yn=!1;for(const Oe of rt.inputSources){if(!Oe||!Oe.gamepad)continue;const Rn=Oe.gamepad,Be=Rn.buttons||[],[je,Qe]=Dt(Rn),mi=Oe.handedness;if(mi==="left")ft=!0,mt=Math.abs(je)>.12?je:0,It=Math.abs(Qe)>.12?Qe:0,(Be[1]?.pressed||Be[3]?.pressed)&&(Ce=!0),Be[4]?.pressed&&(Ke=!0),Be[5]?.pressed&&(yn=!0);else if(mi==="right"){Xt=je,ue=Qe,Gt=je,ne=-Qe>.78&&Math.abs(je)<.32?-Qe:0,(Be[1]?.pressed||Be[3]?.pressed)&&(Ce=!0),Be[4]?.pressed&&(Ke=!0),Be[5]?.pressed&&(Ye=!0);for(let qn=0;qn<wt.length;qn++)wt[qn].userData.inputSource===Oe&&(me=wt[qn])}else Math.abs(je)>.12&&(mt=je),Math.abs(Qe)>.12&&(It=Qe)}!ft&&(Math.abs(Xt)>.12||Math.abs(ue)>.12)&&(mt=Math.abs(Xt)>.12?Xt:0,It=Math.abs(ue)>.12?ue:0,Gt=0,ne=0);const ei=(L.KeyW||L.ArrowUp?1:0)-(L.KeyS||L.ArrowDown?1:0),Bn=(L.KeyD||L.ArrowRight?1:0)-(L.KeyA||L.ArrowLeft?1:0);if((ei!==0||Bn!==0)&&(It=-ei,mt=Bn,(L.ShiftLeft||L.ShiftRight)&&(Ce=!0)),Math.abs(mt)>.01||Math.abs(It)>.01){N.set(0,0,-1).applyQuaternion(H),N.y=0,N.lengthSq()<1e-5&&(N.set(0,0,-1).applyQuaternion(v.quaternion),N.y=0),N.normalize(),V.set(-N.z,0,N.x);const Oe=Ce?2.6:1.65,Rn=(N.x*-It+V.x*mt)*Oe*Z,Be=(N.z*-It+V.z*mt)*Oe*Z;k.set(B.x+Rn,0,B.z+Be);const{s:je,u:Qe}=Vs(k,n.colliders,.34),mi=k.x-B.x,qn=k.z-B.z;v.position.x+=mi,v.position.z+=qn,v.position.y=Tn(je,Qe),v.updateMatrixWorld(!0),B.x+=mi,B.z+=qn,B.y=v.position.y+O.y;const ur=Math.hypot(mi,qn);R+=ur,R>=.72&&(R=0,a&&a(je,Qe,Oe))}if(Math.abs(Gt)>.62){if(x){x=!1;const Oe=(Gt>0?-1:1)*(Math.PI/6),Rn=v.position.x-B.x,Be=v.position.z-B.z,je=Math.cos(Oe),Qe=Math.sin(Oe);v.position.x=B.x+Rn*je+Be*Qe,v.position.z=B.z-Rn*Qe+Be*je,v.rotation.y+=Oe,v.updateMatrixWorld(!0),q(tt)}}else Math.abs(Gt)<.25&&(x=!0);_?b&&st(_,z):ne>.75&&me?(b=!0,st(me,z)):b&&(w&&dt(D),b=!1,Nt.visible=!1,Mt.visible=!1),Ke?T&&(T=!1,at(M+1),q(tt)):T=!0,Ye?y&&(y=!1,u&&u()):y=!0,yn?E&&(E=!1,f&&f()):E=!0}const xt=document.getElementById("vr-btn"),Bt=document.getElementById("vr-help-modal"),ct=document.getElementById("vr-help-close"),gt=document.getElementById("vr-origin-hint");function pt(_t){if(Bt&&(Bt.classList.toggle("open",!!_t),_t&&gt)){const z=window.location.protocol,tt=window.isSecureContext;gt.textContent=tt?`現在の接続 (${z}//${window.location.host}) はセキュアコンテキストです。Meta Quest ブラウザで開くと「VRで体験」が有効になります。`:`現在は非HTTPS (${z}//${window.location.host}) です。Meta Quest からWi-Fi接続する場合は npm run dev:vr でHTTPS起動してください。`}}function Pt(){if(xt){if(g){xt.classList.add("hidden");return}p?(xt.textContent="VR を終了",xt.classList.add("vr-active"),xt.classList.remove("vr-fallback")):S?(xt.textContent="VRで体験 (Meta Quest / WebXR)",xt.classList.remove("vr-active","vr-fallback")):(xt.textContent="Meta Quest VR 接続ガイド",xt.classList.remove("vr-active"),xt.classList.add("vr-fallback"))}}xt&&xt.addEventListener("click",()=>{o.onInteract&&o.onInteract(),S||p?Tt():pt(!0)}),ct&&ct.addEventListener("click",()=>pt(!1)),Bt&&Bt.addEventListener("click",_t=>{_t.target===Bt&&pt(!1)});async function At(){if(typeof navigator<"u"&&navigator.xr&&typeof navigator.xr.isSessionSupported=="function")try{S=await navigator.xr.isSessionSupported("immersive-vr")}catch{S=!1}else S=!1;return Pt(),S}return At(),{xrRig:v,grips:vt,update:kt,startVR:Tt,setFoveation:Ct,placeRigFromPreset:at,checkSupport:At,isPresenting:()=>p,isSupported:()=>S,getLiveHeadPose(){return{position:B,quaternion:H}},getActiveWorldPosition(_t=new C){return _t.copy(B)}}}const bu="alley_perf_settings_v1",Xs={ultra:{label:"Ultra (高品質)",shortLabel:"ULTRA",planarReflection:"full",bakedSkyDesktop:!1,bakedSkyVR:!0,shadows:!0,postProcess:!0,pixelRatioCap:2,vrScale:.95,vrFoveation:.5,streetProps:!0,foliage:!0},balanced:{label:"Balanced (標準 / Quest 3)",shortLabel:"BALANCED",planarReflection:"throttled",bakedSkyDesktop:!1,bakedSkyVR:!0,shadows:!0,postProcess:!0,pixelRatioCap:1.5,vrScale:.8,vrFoveation:1,streetProps:!0,foliage:!0},quest_fast:{label:"Quest Fast (軽量 / 72-90Hz)",shortLabel:"QUEST FAST",planarReflection:"off",bakedSkyDesktop:!0,bakedSkyVR:!0,shadows:!1,postProcess:!0,pixelRatioCap:1.25,vrScale:.72,vrFoveation:1,streetProps:!0,foliage:!0},max_fps:{label:"Max FPS (最軽量デバッグ)",shortLabel:"MAX FPS",planarReflection:"off",bakedSkyDesktop:!0,bakedSkyVR:!0,shadows:!1,postProcess:!1,pixelRatioCap:1,vrScale:.65,vrFoveation:1,streetProps:!1,foliage:!0}},Zr=["balanced","quest_fast","max_fps","ultra"];function ov(){const i={preset:"balanced",...Xs.balanced,showVrHud:!0};try{const t=window.localStorage.getItem(bu);if(!t)return i;const e=JSON.parse(t);return{...i,...e}}catch{return i}}function Kr(i){try{window.localStorage.setItem(bu,JSON.stringify(i))}catch{}}function sv(i={}){const t=i.onChange||(()=>{}),e=!!i.cleanMode,n=ov(),o=60,s=new Float32Array(o);s.fill(16.6);let r=0,a=0,c=performance.now(),d=0;const l={fps:60,avgMs:16.6,p95Ms:16.6,maxMs:16.6,drawCalls:0,triangles:0,geometries:0,textures:0,modeLabel:"Desktop HDR",inVR:!1},u=document.getElementById("fps-pill"),f=document.getElementById("fps-dot"),h=document.getElementById("fps-text"),g=document.getElementById("perf-drawer"),v=document.getElementById("perf-drawer-close"),m=document.getElementById("perf-sparkline"),p=m?m.getContext("2d"):null,S=document.getElementById("perf-stats-detail"),M=document.getElementById("perf-vr-scale-note"),x=Array.from(document.querySelectorAll("[data-perf-preset]")),T=document.getElementById("opt-planar-refl"),y=document.getElementById("opt-baked-sky"),E=document.getElementById("opt-shadows"),R=document.getElementById("opt-postprocess"),b=document.getElementById("opt-dpr"),_=document.getElementById("opt-vr-scale"),w=document.getElementById("opt-vr-fov"),D=document.getElementById("opt-props"),L=document.getElementById("opt-foliage"),O=document.getElementById("opt-vr-hud"),X=document.getElementById("opt-reset");e&&u&&u.classList.add("hidden");function B(St){g&&g.classList.toggle("open",!!St)}function H(){g&&g.classList.toggle("open")}u&&u.addEventListener("click",()=>H()),v&&v.addEventListener("click",()=>B(!1));function N(){for(const St of x)St.classList.toggle("active",St.dataset.perfPreset===n.preset);T&&(T.value=n.planarReflection),y&&(y.checked=!!n.bakedSkyDesktop),E&&(E.checked=!!n.shadows),R&&(R.checked=!!n.postProcess),b&&(b.value=String(n.pixelRatioCap)),_&&(_.value=String(n.vrScale)),w&&(w.value=String(n.vrFoveation)),D&&(D.checked=!!n.streetProps),L&&(L.checked=!!n.foliage),O&&(O.checked=!!n.showVrHud),M&&(M.textContent=l.inVR?"※ 解像度スケール変更は次回 VR 開始時に反映されます":"※ VR 開始前に選択すると Meta Quest にそのまま適用されます")}function V(St=[]){Kr(n),N(),t(n,St),wt()}function Y(St){const lt=Xs[St];lt&&(n.preset=St,Object.assign(n,lt),V(["preset"]))}function Q(){const St=Zr.indexOf(n.preset),lt=Zr[(St+1)%Zr.length];return Y(lt),lt}function j(St,lt){n[St]=lt,n.preset="custom",V([St])}for(const St of x)St.addEventListener("click",()=>Y(St.dataset.perfPreset));T&&T.addEventListener("change",()=>j("planarReflection",T.value)),y&&y.addEventListener("change",()=>{n.bakedSkyDesktop=y.checked,n.bakedSkyVR=y.checked,n.preset="custom",V(["bakedSky"])}),E&&E.addEventListener("change",()=>j("shadows",E.checked)),R&&R.addEventListener("change",()=>j("postProcess",R.checked)),b&&b.addEventListener("change",()=>j("pixelRatioCap",parseFloat(b.value))),_&&_.addEventListener("change",()=>j("vrScale",parseFloat(_.value))),w&&w.addEventListener("change",()=>j("vrFoveation",parseFloat(w.value))),D&&D.addEventListener("change",()=>j("streetProps",D.checked)),L&&L.addEventListener("change",()=>j("foliage",L.checked)),O&&O.addEventListener("change",()=>{n.showVrHud=O.checked,Kr(n),$()}),X&&X.addEventListener("click",()=>Y("balanced"));const nt=document.createElement("canvas");nt.width=512,nt.height=300;const A=nt.getContext("2d"),F=new Ve(nt);F.colorSpace=te,F.minFilter=Fe,F.magFilter=Fe;const k=new To({map:F,transparent:!0,opacity:.94,depthTest:!0,depthWrite:!1,toneMapped:!1}),W=new et(new Xn(.18,.106),k);W.name="VRPerfWristHUD",W.renderOrder=50,W.visible=!1,W.position.set(0,.068,.03),W.rotation.set(-.55,.18,0);function q(St,lt){St?St.add(W):lt&&(lt.add(W),W.position.set(-.36,1.15,-.75),W.rotation.set(0,.25,0)),$(),wt()}function $(){W.visible=!!(l.inVR&&n.showVrHud)}function K(){return n.showVrHud=!n.showVrHud,Kr(n),N(),$(),n.showVrHud}function yt(St,lt){return lt?St>=66?"#5ce68a":St>=48?"#f5c259":"#f2665c":St>=50?"#5ce68a":St>=28?"#f5c259":"#f2665c"}function wt(){if(!A)return;const St=nt.width,lt=nt.height;A.clearRect(0,0,St,lt),A.fillStyle="rgba(10, 14, 24, 0.88)",A.strokeStyle="rgba(255, 198, 128, 0.42)",A.lineWidth=3,A.beginPath(),A.roundRect(4,4,St-8,lt-8,18),A.fill(),A.stroke();const Et=yt(l.fps,!0);A.fillStyle=Et,A.font="bold 58px ui-monospace, Consolas, monospace",A.fillText(`${Math.round(l.fps)}`,22,66),A.fillStyle="rgba(220, 230, 248, 0.78)",A.font="bold 20px ui-monospace, Consolas, monospace",A.fillText("FPS",112,46),A.font="18px ui-monospace, Consolas, monospace",A.fillText(`${l.avgMs.toFixed(1)}ms (P95 ${l.p95Ms.toFixed(1)})`,112,70);const bt=Xs[n.preset]?.shortLabel||"CUSTOM";A.fillStyle="rgba(255, 178, 92, 0.2)",A.fillRect(346,20,144,34),A.fillStyle="#ffd5a2",A.font="bold 18px ui-monospace, Consolas, monospace",A.textAlign="center",A.fillText(bt,418,43),A.textAlign="left";const Nt=22,Mt=88,I=St-44,P=54;A.fillStyle="rgba(255, 255, 255, 0.05)",A.fillRect(Nt,Mt,I,P);const J=Mt+P-Math.min(1,72/90)*P;A.strokeStyle="rgba(92, 230, 138, 0.35)",A.lineWidth=1.5,A.beginPath(),A.moveTo(Nt,J),A.lineTo(Nt+I,J),A.stroke();const at=Math.max(1,a),dt=I/o;for(let Ct=0;Ct<at;Ct++){const kt=(r-at+Ct+o)%o,xt=Math.min(90,1e3/Math.max(s[kt],1)),Bt=xt/90*P;A.fillStyle=yt(xt,!0),A.fillRect(Nt+Ct*dt,Mt+P-Bt,Math.max(2,dt-1.5),Bt)}A.fillStyle="#e5ecf8",A.font="19px ui-monospace, Consolas, monospace",A.fillText(`Calls: ${l.drawCalls}   Tris: ${(l.triangles/1e3).toFixed(1)}k`,22,174);const st=n.planarReflection==="off"?"OFF(IBL)":n.planarReflection.toUpperCase(),Dt=n.bakedSkyVR?"BAKED":"LIVE",Tt=n.shadows?"ON":"OFF";A.fillStyle="rgba(205, 218, 240, 0.88)",A.font="18px ui-monospace, Consolas, monospace",A.fillText(`Refl:${st}  Sky:${Dt}  Shd:${Tt}`,22,204),A.fillText(`VR Scale:${n.vrScale.toFixed(2)}x  Fov:${n.vrFoveation.toFixed(2)}`,22,232),A.fillStyle="rgba(255, 208, 148, 0.85)",A.font="bold 17px -apple-system, sans-serif",A.fillText("[B] 品質プリセット切替   [Y] HUD表示   [A/X] 視点",22,274),F.needsUpdate=!0}function vt(){if(!p||!g||!g.classList.contains("open"))return;const St=m.width,lt=m.height;p.clearRect(0,0,St,lt),p.fillStyle="rgba(255,255,255,0.04)",p.fillRect(0,0,St,lt);const Et=Math.max(1,a),bt=St/o;for(let Nt=0;Nt<Et;Nt++){const Mt=(r-Et+Nt+o)%o,I=Math.min(90,1e3/Math.max(s[Mt],1)),P=I/90*lt;p.fillStyle=yt(I,l.inVR),p.fillRect(Nt*bt,lt-P,Math.max(1.5,bt-1),P)}}function G(St,lt,Et){const bt=performance.now(),Nt=Math.max(1,Math.min(250,bt-c));c=bt,s[r]=Nt,r=(r+1)%o,a<o&&(a+=1),d+=Nt;const Mt=l.inVR;if(l.inVR=!!lt,l.modeLabel=Et||(lt?"WebXR Stereo":"Desktop HDR"),Mt!==l.inVR&&($(),N()),d>=250){d=0;let I=0,P=0;const J=[];for(let dt=0;dt<a;dt++){const st=s[dt];I+=st,st>P&&(P=st),J.push(st)}J.sort((dt,st)=>dt-st);const at=Math.min(J.length-1,Math.floor(J.length*.95));if(l.avgMs=I/Math.max(1,a),l.p95Ms=J[at]||l.avgMs,l.maxMs=P,l.fps=1e3/Math.max(l.avgMs,.5),St&&St.info&&(l.drawCalls=St.info.render.calls,l.triangles=St.info.render.triangles,l.geometries=St.info.memory.geometries,l.textures=St.info.memory.textures),!e&&h){const dt=yt(l.fps,l.inVR);f&&(f.style.background=dt);const st=Xs[n.preset]?.shortLabel||"CUSTOM";h.textContent=`${Math.round(l.fps)} FPS · ${l.avgMs.toFixed(1)}ms · ${l.drawCalls} calls · ${st}`}S&&g&&g.classList.contains("open")&&(S.textContent=`${l.modeLabel} | Avg ${l.avgMs.toFixed(1)}ms · P95 ${l.p95Ms.toFixed(1)}ms · Max ${l.maxMs.toFixed(1)}ms | Calls ${l.drawCalls} · Tris ${(l.triangles/1e3).toFixed(1)}k · Geo ${l.geometries} · Tex ${l.textures}`,vt()),W.visible&&wt()}}return window.addEventListener("keydown",St=>{l.inVR||St.code==="KeyP"&&H()}),N(),{settings:n,metrics:l,vrHudMesh:W,attachVrHud:q,recordFrame:G,applyPreset:Y,cyclePreset:Q,toggleDrawer:H,setDrawerOpen:B,toggleVrHud:K,syncVrHudVisibility:$,setCleanMode(St){u&&u.classList.toggle("hidden",!!St),St&&B(!1)}}}function Fs(i,t={}){const e=new Set(t.skipNames||[]);i.updateMatrixWorld(!0);const n=i.matrixWorld.clone().invert(),o=new Vt,s=new Map,r=[];i.traverse(l=>{if(!l.isMesh||l.isInstancedMesh||l.isSkinnedMesh||!l.visible||e.has(l.name)||Array.isArray(l.material)||!l.material||l.onBeforeRender&&l.onBeforeRender!==Ae.prototype.onBeforeRender)return;const u=l.geometry;if(!u||!u.attributes||!u.attributes.position)return;const f=Object.keys(u.attributes).sort();u.attributes.normal&&r.push({obj:l,attrKey:f.join(",")})});for(const{obj:l,attrKey:u}of r){const f=`${l.material.id}|${l.castShadow?1:0}|${l.receiveShadow?1:0}|${u}`;let h=s.get(f);h||(h={material:l.material,castShadow:l.castShadow,receiveShadow:l.receiveShadow,attrNames:u.split(","),items:[]},s.set(f,h)),h.items.push(l)}let a=0,c=0;const d=new le;d.name=`${i.name||"Static"}_Batched`;for(const l of s.values()){if(l.items.length<2)continue;const u=[];for(const g of l.items){let v=g.geometry;v=v.index?v.toNonIndexed():v.clone(),v.clearGroups();for(const m of Object.keys(v.attributes))l.attrNames.includes(m)||v.deleteAttribute(m);if(o.multiplyMatrices(n,g.matrixWorld),v.applyMatrix4(o),o.determinant()<0){const p=v.attributes.position.count;for(const S of l.attrNames){const M=v.attributes[S],x=M.itemSize,T=M.array;for(let y=0;y<p;y+=3)for(let E=0;E<x;E++){const R=(y+1)*x+E,b=(y+2)*x+E,_=T[R];T[R]=T[b],T[b]=_}M.needsUpdate=!0}}u.push(v)}if(u.length<2)continue;const f=Qn(u,!1);for(const g of u)g.dispose();if(!f)continue;const h=new et(f,l.material);h.castShadow=l.castShadow,h.receiveShadow=l.receiveShadow,h.frustumCulled=!1,d.add(h),c+=1;for(const g of l.items)g.parent&&g.parent.remove(g),a+=1}return c>0&&i.add(d),{mergedMeshCount:a,createdBatches:c}}const rv=document.getElementById("app"),Ll=document.getElementById("loading"),Dl=document.getElementById("loading-bar"),ir=document.getElementById("loading-status"),In=document.getElementById("hud"),yi=document.getElementById("click-hint"),vn=document.getElementById("bodycam-overlay"),Il=document.getElementById("bc-timecode"),Nl=document.getElementById("bc-exposure");function Ii(i,t){Dl&&(Dl.style.width=`${i}%`),ir&&(ir.textContent=t)}function Ni(){return new Promise(i=>requestAnimationFrame(()=>i()))}async function av(){const i=new URLSearchParams(window.location.search),t=i.get("clean")==="1",e=i.get("cam"),n=i.get("bodycam")==="1";Ii(12,"WebGL2 HDR レンダラーを初期化中..."),await Ni();const o=new mg({antialias:!0,powerPreference:"high-performance",stencil:!1,depth:!0});o.setPixelRatio(Math.min(window.devicePixelRatio||1,2)),o.setSize(window.innerWidth,window.innerHeight),o.shadowMap.enabled=!0,o.shadowMap.type=Va,o.toneMapping=An,o.outputColorSpace=te,o.info.autoReset=!1,rv.appendChild(o.domElement);const s=new js;s.fog=new ec(un.FOG_COLOR_HEX,un.FOG_DENSITY);const r=new pn(55,window.innerWidth/window.innerHeight,.08,360);Ii(28,"高解像度PBRテクスチャ・ラフネスマップを生成中..."),await Ni();const a=Ng(o);a.createAddressPlateTexture=Ug,a.createNameplateTexture=Fg,Ii(48,"HDR夕暮れ空・入道雲シェーダーとGI環境を構築中..."),await Ni();const c=gg(),d=kg();s.add(d.mesh);const l=Vg(s,o,d,c),u=Xg(o,{planeY:un.REFLECTION_PLANE_Y,scale:.55,vrResolution:256,vrFrameInterval:3});Ii(64,"濡れたアスファルト路面・側溝・日本家屋を構築中..."),await Ni();const f=d1(a,u,l.giUniforms,fo);s.add(f.group);const h=R1(a,c,l.giUniforms,fo);s.add(h),Ii(80,"電柱・電線・庭木・生活プロップ・遠景車両を配置中..."),await Ni();const g=z1(a,c,l.giUniforms,fo);s.add(g.group);const v=W1(a,c,l.giUniforms,fo);s.add(v.group);const m=Y1(a,c,l.giUniforms,fo);s.add(m.group);const p=tv(a,c,l.giUniforms,fo);s.add(p.group),Ii(90,"バウンスライト・HDRグローバルイルミネーションをベイク中..."),await Ni(),l.populateAnchorLights(),Fs(h),Fs(g.group),Fs(m.group);for(const k of p.group.children)k.isGroup&&Fs(k);s.traverse(k=>{k.isInstancedMesh&&(k.frustumCulled=!1)});const S=nv();let M=!1;function x(){S.init(),M||(M=!0,yi&&yi.classList.add("hidden"))}function T(k,W){const q=Math.abs(W)>.72||k>13&&k<22&&W>.15||k>26&&k<38&&W>.05;S.playFootstep(q)}const y=ev(r,o.domElement,c,{onInteract:x,onStep:T});let E=t,R=n,b=!0,_=null;function w(k){const W=o.xr.isPresenting,q=W||!k.postProcess;k.planarReflection==="off"?(u.setConfig({enabled:!1}),f.setPlanarReflectionEnabled(!1)):k.planarReflection==="full"?(u.setConfig({enabled:!0,vrResolution:320,vrFrameInterval:1,desktopFrameInterval:1}),f.setPlanarReflectionEnabled(!0)):(u.setConfig({enabled:!0,vrResolution:256,vrFrameInterval:3,desktopFrameInterval:1}),f.setPlanarReflectionEnabled(!0));const $=W?k.bakedSkyVR:k.bakedSkyDesktop;if(d.setVRMode($,o,q),q?(o.toneMapping=Bl,o.toneMappingExposure=1.28):(o.toneMapping=An,o.toneMappingExposure=1),b!==!!k.shadows&&(b=!!k.shadows,o.shadowMap.enabled=b,s.traverse(K=>{if(K.isMesh&&K.material){const yt=Array.isArray(K.material)?K.material:[K.material];for(let wt=0;wt<yt.length;wt++)yt[wt]&&(yt[wt].needsUpdate=!0)}}),b&&(o.shadowMap.autoUpdate=!1,o.shadowMap.needsUpdate=!0)),W)L.setFoveation(k.vrFoveation??1);else{const K=Math.min(window.devicePixelRatio||1,k.pixelRatioCap||1.5);Math.abs(o.getPixelRatio()-K)>.01&&(o.setPixelRatio(K),o.setSize(window.innerWidth,window.innerHeight),u.setSize(window.innerWidth,window.innerHeight),D&&D.setSize(window.innerWidth,window.innerHeight))}m.group.visible=k.streetProps!==!1,v.group.visible=k.foliage!==!1}let D=null;_=sv({cleanMode:t,onChange(k){w(k)}});const L=iv(o,s,r,c,{cleanMode:t,onInteract:x,onStep:T,getDesktopPose:()=>y.getState(),setDesktopPose:(k,W,q,$,K)=>y.setCustomPose(k,W,q,$,K),getVRConfig:()=>({vrScale:_.settings.vrScale,vrFoveation:_.settings.vrFoveation}),onLeftGripConnected(k){_.attachVrHud(k,L.xrRig)},onCycleQualityPreset(){_.cyclePreset()},onToggleVRHud(){_.toggleVrHud()},onEnterVR(){u.setVRMode(!0),w(_.settings),_.syncVrHudVisibility(),E=In?In.classList.contains("hidden"):!0,R=vn?vn.classList.contains("active"):!1,In&&In.classList.add("hidden"),yi&&yi.classList.add("hidden"),vn&&vn.classList.remove("active")},onExitVR(){u.setVRMode(!1,window.innerWidth,window.innerHeight),w(_.settings),_.syncVrHudVisibility(),In&&!E&&In.classList.remove("hidden"),vn&&R&&vn.classList.add("active")}});if(_.attachVrHud(L.grips[0],L.xrRig),e!==null){const k=parseInt(e,10);Number.isNaN(k)||(y.setPoseFromPreset(k),y.setStaticMode(!0))}t&&(In&&In.classList.add("hidden"),yi&&yi.classList.add("hidden")),n&&vn&&vn.classList.add("active"),D=jg(o,s,r),d.mesh.position.set(r.position.x,0,r.position.z),u.update(s,r,[f.roadMesh]),await l.captureSceneGIProbe(),w(_.settings),o.shadowMap.autoUpdate=!1,_.settings.shadows&&(o.shadowMap.needsUpdate=!0),Ii(100,"準備完了"),await Ni(),Ll&&Ll.classList.add("hidden"),window.addEventListener("keydown",k=>{L.isPresenting()||(k.code==="KeyH"&&In?In.classList.toggle("hidden"):k.code==="KeyB"&&vn?vn.classList.toggle("active"):k.code==="KeyM"&&S.toggleMute())});function O(){if(o.xr.isPresenting)return;const k=window.innerWidth,W=window.innerHeight;r.aspect=k/W,r.updateProjectionMatrix(),o.setSize(k,W),u.setSize(k,W),D.setSize(k,W)}window.addEventListener("resize",O);const X=new Df,B=new C;let H=0,N=0,V=60,Y=0,Q=0;const j=17*3600+2880+12;function nt(k){const W=Math.floor(j+k),q=String(Math.floor(W/3600)%24).padStart(2,"0"),$=String(Math.floor(W%3600/60)).padStart(2,"0"),K=String(W%60).padStart(2,"0");return`${q}:${$}:${K}`}function A(k){return Math.max(400,Math.min(6400,Math.round(k/100)*100))}window.__alleyDebug={ready:!0,presets:ki,setPreset(k,W=!0){return y.setStaticMode(W),y.setPoseFromPreset(k)},setCustomPose(k,W,q,$,K,yt=!0){y.setStaticMode(yt),y.setCustomPose(k,W,q,$,K)},setCleanUI(k){In&&In.classList.toggle("hidden",!!k),yi&&yi.classList.toggle("hidden",!!k);const W=document.getElementById("vr-btn");W&&W.classList.toggle("hidden",!!k),_.setCleanMode(!!k)},setBodycamOverlay(k){vn&&vn.classList.toggle("active",!!k)},setExposureBias(k){D.setExposureBias(k)},perf:_,recheckVR:()=>L.checkSupport(),enterVR:()=>L.startVR(),setBakedVRSkyPreview(k){_.settings.bakedSkyDesktop=!!k,w(_.settings)},vrRig:L.xrRig,getStats(){const k=y.getState();return{fps:Math.round(_.metrics.fps||V),avgMs:Number(_.metrics.avgMs.toFixed(1)),p95Ms:Number(_.metrics.p95Ms.toFixed(1)),preset:_.settings.preset,frameCount:N,exposure:Number(D.getExposure().toFixed(3)),vrEnabled:o.xr.enabled,vrSupported:L.isSupported(),vrPresenting:L.isPresenting(),cameraPos:[Number(r.position.x.toFixed(2)),Number(r.position.y.toFixed(2)),Number(r.position.z.toFixed(2))],yaw:Number(k.yaw.toFixed(3)),pitch:Number(k.pitch.toFixed(3)),drawCalls:_.metrics.drawCalls||o.info.render.calls,triangles:_.metrics.triangles||o.info.render.triangles,lightAnchors:c.lightAnchors.length,wireAnchors:c.wireAnchors.length,colliders:c.colliders.length}}};function F(k,W){o.info.reset();const q=Math.min(X.getDelta(),.05);H+=q,N+=1,Y+=q,Q+=1,Y>=.5&&(V=Q/Y,Y=0,Q=0);const $=o.xr.isPresenting;$?L.update(q,H,W):y.update(q,H),d.update(H),l.update(H),f.update(H),v.group.visible&&v.update(H),p.update(H),S.update(q);const K=$?L.getLiveHeadPose():null;if(K?B.copy(K.position):B.copy(r.position),d.mesh.position.set(B.x,0,B.z),u.update(s,r,[f.roadMesh],K),$||!_.settings.postProcess)o.render(s,r);else if(D.render(q,H),N%8===0&&vn&&vn.classList.contains("active")&&(Il&&(Il.textContent=nt(H)),Nl)){const vt=D.getExposure(),G=Math.log2(Math.max(vt,.01)),St=Math.round(A(800/Math.max(vt,.25)));Nl.textContent=`EV ${G>=0?"+":""}${G.toFixed(1)} / ISO ${St}`}const wt=$?"WebXR Stereo":_.settings.postProcess?"Desktop HDR":"Desktop Direct";_.recordFrame(o,$,wt)}o.setAnimationLoop(F)}av().catch(i=>{console.error("Failed to initialize Rainy Twilight Alley:",i),ir&&(ir.textContent=`初期化エラー: ${i.message||i}`)});
