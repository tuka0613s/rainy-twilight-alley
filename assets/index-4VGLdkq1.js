(function(){const t=document.createElement("link").relList;if(t&&t.supports&&t.supports("modulepreload"))return;for(const s of document.querySelectorAll('link[rel="modulepreload"]'))n(s);new MutationObserver(s=>{for(const o of s)if(o.type==="childList")for(const r of o.addedNodes)r.tagName==="LINK"&&r.rel==="modulepreload"&&n(r)}).observe(document,{childList:!0,subtree:!0});function e(s){const o={};return s.integrity&&(o.integrity=s.integrity),s.referrerPolicy&&(o.referrerPolicy=s.referrerPolicy),s.crossOrigin==="use-credentials"?o.credentials="include":s.crossOrigin==="anonymous"?o.credentials="omit":o.credentials="same-origin",o}function n(s){if(s.ep)return;s.ep=!0;const o=e(s);fetch(s.href,o)}})();/**
 * @license
 * Copyright 2010-2025 Three.js Authors
 * SPDX-License-Identifier: MIT
 */const Za="174",ku=0,Sc=1,zu=2,Jl=1,Ka=2,ui=3,vi=0,dn=1,Qe=2,Ai=0,ys=1,Jo=2,wc=3,bc=4,Hu=5,Hi=100,Gu=101,Vu=102,Wu=103,Xu=104,qu=200,Yu=201,$u=202,Zu=203,na=204,ia=205,Ku=206,Ju=207,ju=208,Qu=209,td=210,ed=211,nd=212,id=213,sd=214,sa=0,oa=1,ra=2,bs=3,aa=4,ca=5,la=6,ua=7,Ja=0,od=1,rd=2,Dn=0,ad=1,cd=2,ld=3,ud=4,dd=5,jl=6,fd=7,Ql=300,Es=301,Ts=302,da=303,fa=304,ur=306,qe=1e3,Jt=1001,ha=1002,Mn=1003,hd=1004,co=1005,Oe=1006,gr=1007,fi=1008,ei=1009,tu=1010,eu=1011,oo=1012,ja=1013,qi=1014,Qn=1015,Tn=1016,Qa=1017,tc=1018,As=1020,nu=35902,iu=1021,su=1022,En=1023,ou=1024,ru=1025,Ss=1026,Rs=1027,ec=1028,nc=1029,au=1030,ic=1031,sc=1033,Vo=33776,Wo=33777,Xo=33778,qo=33779,pa=35840,ma=35841,ga=35842,va=35843,xa=36196,_a=37492,Ma=37496,ya=37808,Sa=37809,wa=37810,ba=37811,Ea=37812,Ta=37813,Aa=37814,Ra=37815,Ca=37816,Pa=37817,La=37818,Da=37819,Ia=37820,Na=37821,Yo=36492,Ua=36494,Fa=36495,cu=36283,Ba=36284,Oa=36285,ka=36286,pd=3200,oc=3201,rc=0,md=1,ye="",ne="srgb",zn="srgb-linear",jo="linear",Te="srgb",ji=7680,Ec=519,gd=512,vd=513,xd=514,lu=515,_d=516,Md=517,yd=518,Sd=519,za=35044,Tc="300 es",ti=2e3,Qo=2001;class Ds{addEventListener(t,e){this._listeners===void 0&&(this._listeners={});const n=this._listeners;n[t]===void 0&&(n[t]=[]),n[t].indexOf(e)===-1&&n[t].push(e)}hasEventListener(t,e){const n=this._listeners;return n===void 0?!1:n[t]!==void 0&&n[t].indexOf(e)!==-1}removeEventListener(t,e){const n=this._listeners;if(n===void 0)return;const s=n[t];if(s!==void 0){const o=s.indexOf(e);o!==-1&&s.splice(o,1)}}dispatchEvent(t){const e=this._listeners;if(e===void 0)return;const n=e[t.type];if(n!==void 0){t.target=this;const s=n.slice(0);for(let o=0,r=s.length;o<r;o++)s[o].call(this,t);t.target=null}}}const sn=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"];let Ac=1234567;const Qs=Math.PI/180,Cs=180/Math.PI;function hi(){const i=Math.random()*4294967295|0,t=Math.random()*4294967295|0,e=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(sn[i&255]+sn[i>>8&255]+sn[i>>16&255]+sn[i>>24&255]+"-"+sn[t&255]+sn[t>>8&255]+"-"+sn[t>>16&15|64]+sn[t>>24&255]+"-"+sn[e&63|128]+sn[e>>8&255]+"-"+sn[e>>16&255]+sn[e>>24&255]+sn[n&255]+sn[n>>8&255]+sn[n>>16&255]+sn[n>>24&255]).toLowerCase()}function fe(i,t,e){return Math.max(t,Math.min(e,i))}function ac(i,t){return(i%t+t)%t}function wd(i,t,e,n,s){return n+(i-t)*(s-n)/(e-t)}function bd(i,t,e){return i!==t?(e-i)/(t-i):0}function to(i,t,e){return(1-e)*i+e*t}function Ed(i,t,e,n){return to(i,t,1-Math.exp(-e*n))}function Td(i,t=1){return t-Math.abs(ac(i,t*2)-t)}function Ad(i,t,e){return i<=t?0:i>=e?1:(i=(i-t)/(e-t),i*i*(3-2*i))}function Rd(i,t,e){return i<=t?0:i>=e?1:(i=(i-t)/(e-t),i*i*i*(i*(i*6-15)+10))}function Cd(i,t){return i+Math.floor(Math.random()*(t-i+1))}function Pd(i,t){return i+Math.random()*(t-i)}function Ld(i){return i*(.5-Math.random())}function Dd(i){i!==void 0&&(Ac=i);let t=Ac+=1831565813;return t=Math.imul(t^t>>>15,t|1),t^=t+Math.imul(t^t>>>7,t|61),((t^t>>>14)>>>0)/4294967296}function Id(i){return i*Qs}function Nd(i){return i*Cs}function Ud(i){return(i&i-1)===0&&i!==0}function Fd(i){return Math.pow(2,Math.ceil(Math.log(i)/Math.LN2))}function Bd(i){return Math.pow(2,Math.floor(Math.log(i)/Math.LN2))}function Od(i,t,e,n,s){const o=Math.cos,r=Math.sin,a=o(e/2),c=r(e/2),u=o((t+n)/2),l=r((t+n)/2),d=o((t-n)/2),f=r((t-n)/2),h=o((n-t)/2),g=r((n-t)/2);switch(s){case"XYX":i.set(a*l,c*d,c*f,a*u);break;case"YZY":i.set(c*f,a*l,c*d,a*u);break;case"ZXZ":i.set(c*d,c*f,a*l,a*u);break;case"XZX":i.set(a*l,c*g,c*h,a*u);break;case"YXY":i.set(c*h,a*l,c*g,a*u);break;case"ZYZ":i.set(c*g,c*h,a*l,a*u);break;default:console.warn("THREE.MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+s)}}function qn(i,t){switch(t.constructor){case Float32Array:return i;case Uint32Array:return i/4294967295;case Uint16Array:return i/65535;case Uint8Array:return i/255;case Int32Array:return Math.max(i/2147483647,-1);case Int16Array:return Math.max(i/32767,-1);case Int8Array:return Math.max(i/127,-1);default:throw new Error("Invalid component type.")}}function Ee(i,t){switch(t.constructor){case Float32Array:return i;case Uint32Array:return Math.round(i*4294967295);case Uint16Array:return Math.round(i*65535);case Uint8Array:return Math.round(i*255);case Int32Array:return Math.round(i*2147483647);case Int16Array:return Math.round(i*32767);case Int8Array:return Math.round(i*127);default:throw new Error("Invalid component type.")}}const pi={DEG2RAD:Qs,RAD2DEG:Cs,generateUUID:hi,clamp:fe,euclideanModulo:ac,mapLinear:wd,inverseLerp:bd,lerp:to,damp:Ed,pingpong:Td,smoothstep:Ad,smootherstep:Rd,randInt:Cd,randFloat:Pd,randFloatSpread:Ld,seededRandom:Dd,degToRad:Id,radToDeg:Nd,isPowerOfTwo:Ud,ceilPowerOfTwo:Fd,floorPowerOfTwo:Bd,setQuaternionFromProperEuler:Od,normalize:Ee,denormalize:qn};class Nt{constructor(t=0,e=0){Nt.prototype.isVector2=!0,this.x=t,this.y=e}get width(){return this.x}set width(t){this.x=t}get height(){return this.y}set height(t){this.y=t}set(t,e){return this.x=t,this.y=e,this}setScalar(t){return this.x=t,this.y=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y)}copy(t){return this.x=t.x,this.y=t.y,this}add(t){return this.x+=t.x,this.y+=t.y,this}addScalar(t){return this.x+=t,this.y+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this}subScalar(t){return this.x-=t,this.y-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this}multiply(t){return this.x*=t.x,this.y*=t.y,this}multiplyScalar(t){return this.x*=t,this.y*=t,this}divide(t){return this.x/=t.x,this.y/=t.y,this}divideScalar(t){return this.multiplyScalar(1/t)}applyMatrix3(t){const e=this.x,n=this.y,s=t.elements;return this.x=s[0]*e+s[3]*n+s[6],this.y=s[1]*e+s[4]*n+s[7],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this}clamp(t,e){return this.x=fe(this.x,t.x,e.x),this.y=fe(this.y,t.y,e.y),this}clampScalar(t,e){return this.x=fe(this.x,t,e),this.y=fe(this.y,t,e),this}clampLength(t,e){const n=this.length();return this.divideScalar(n||1).multiplyScalar(fe(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(t){return this.x*t.x+this.y*t.y}cross(t){return this.x*t.y-this.y*t.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(t){const e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;const n=this.dot(t)/e;return Math.acos(fe(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){const e=this.x-t.x,n=this.y-t.y;return e*e+n*n}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this}equals(t){return t.x===this.x&&t.y===this.y}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this}rotateAround(t,e){const n=Math.cos(e),s=Math.sin(e),o=this.x-t.x,r=this.y-t.y;return this.x=o*n-r*s+t.x,this.y=o*s+r*n+t.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}}class de{constructor(t,e,n,s,o,r,a,c,u){de.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],t!==void 0&&this.set(t,e,n,s,o,r,a,c,u)}set(t,e,n,s,o,r,a,c,u){const l=this.elements;return l[0]=t,l[1]=s,l[2]=a,l[3]=e,l[4]=o,l[5]=c,l[6]=n,l[7]=r,l[8]=u,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(t){const e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],this}extractBasis(t,e,n){return t.setFromMatrix3Column(this,0),e.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(t){const e=t.elements;return this.set(e[0],e[4],e[8],e[1],e[5],e[9],e[2],e[6],e[10]),this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){const n=t.elements,s=e.elements,o=this.elements,r=n[0],a=n[3],c=n[6],u=n[1],l=n[4],d=n[7],f=n[2],h=n[5],g=n[8],v=s[0],m=s[3],p=s[6],_=s[1],M=s[4],x=s[7],T=s[2],S=s[5],b=s[8];return o[0]=r*v+a*_+c*T,o[3]=r*m+a*M+c*S,o[6]=r*p+a*x+c*b,o[1]=u*v+l*_+d*T,o[4]=u*m+l*M+d*S,o[7]=u*p+l*x+d*b,o[2]=f*v+h*_+g*T,o[5]=f*m+h*M+g*S,o[8]=f*p+h*x+g*b,this}multiplyScalar(t){const e=this.elements;return e[0]*=t,e[3]*=t,e[6]*=t,e[1]*=t,e[4]*=t,e[7]*=t,e[2]*=t,e[5]*=t,e[8]*=t,this}determinant(){const t=this.elements,e=t[0],n=t[1],s=t[2],o=t[3],r=t[4],a=t[5],c=t[6],u=t[7],l=t[8];return e*r*l-e*a*u-n*o*l+n*a*c+s*o*u-s*r*c}invert(){const t=this.elements,e=t[0],n=t[1],s=t[2],o=t[3],r=t[4],a=t[5],c=t[6],u=t[7],l=t[8],d=l*r-a*u,f=a*c-l*o,h=u*o-r*c,g=e*d+n*f+s*h;if(g===0)return this.set(0,0,0,0,0,0,0,0,0);const v=1/g;return t[0]=d*v,t[1]=(s*u-l*n)*v,t[2]=(a*n-s*r)*v,t[3]=f*v,t[4]=(l*e-s*c)*v,t[5]=(s*o-a*e)*v,t[6]=h*v,t[7]=(n*c-u*e)*v,t[8]=(r*e-n*o)*v,this}transpose(){let t;const e=this.elements;return t=e[1],e[1]=e[3],e[3]=t,t=e[2],e[2]=e[6],e[6]=t,t=e[5],e[5]=e[7],e[7]=t,this}getNormalMatrix(t){return this.setFromMatrix4(t).invert().transpose()}transposeIntoArray(t){const e=this.elements;return t[0]=e[0],t[1]=e[3],t[2]=e[6],t[3]=e[1],t[4]=e[4],t[5]=e[7],t[6]=e[2],t[7]=e[5],t[8]=e[8],this}setUvTransform(t,e,n,s,o,r,a){const c=Math.cos(o),u=Math.sin(o);return this.set(n*c,n*u,-n*(c*r+u*a)+r+t,-s*u,s*c,-s*(-u*r+c*a)+a+e,0,0,1),this}scale(t,e){return this.premultiply(vr.makeScale(t,e)),this}rotate(t){return this.premultiply(vr.makeRotation(-t)),this}translate(t,e){return this.premultiply(vr.makeTranslation(t,e)),this}makeTranslation(t,e){return t.isVector2?this.set(1,0,t.x,0,1,t.y,0,0,1):this.set(1,0,t,0,1,e,0,0,1),this}makeRotation(t){const e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,n,e,0,0,0,1),this}makeScale(t,e){return this.set(t,0,0,0,e,0,0,0,1),this}equals(t){const e=this.elements,n=t.elements;for(let s=0;s<9;s++)if(e[s]!==n[s])return!1;return!0}fromArray(t,e=0){for(let n=0;n<9;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){const n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t}clone(){return new this.constructor().fromArray(this.elements)}}const vr=new de;function uu(i){for(let t=i.length-1;t>=0;--t)if(i[t]>=65535)return!0;return!1}function tr(i){return document.createElementNS("http://www.w3.org/1999/xhtml",i)}function kd(){const i=tr("canvas");return i.style.display="block",i}const Rc={};function ki(i){i in Rc||(Rc[i]=!0,console.warn(i))}function zd(i,t,e){return new Promise(function(n,s){function o(){switch(i.clientWaitSync(t,i.SYNC_FLUSH_COMMANDS_BIT,0)){case i.WAIT_FAILED:s();break;case i.TIMEOUT_EXPIRED:setTimeout(o,e);break;default:n()}}setTimeout(o,e)})}function Hd(i){const t=i.elements;t[2]=.5*t[2]+.5*t[3],t[6]=.5*t[6]+.5*t[7],t[10]=.5*t[10]+.5*t[11],t[14]=.5*t[14]+.5*t[15]}function Gd(i){const t=i.elements;t[11]===-1?(t[10]=-t[10]-1,t[14]=-t[14]):(t[10]=-t[10],t[14]=-t[14]+1)}const Cc=new de().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),Pc=new de().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function Vd(){const i={enabled:!0,workingColorSpace:zn,spaces:{},convert:function(s,o,r){return this.enabled===!1||o===r||!o||!r||(this.spaces[o].transfer===Te&&(s.r=mi(s.r),s.g=mi(s.g),s.b=mi(s.b)),this.spaces[o].primaries!==this.spaces[r].primaries&&(s.applyMatrix3(this.spaces[o].toXYZ),s.applyMatrix3(this.spaces[r].fromXYZ)),this.spaces[r].transfer===Te&&(s.r=ws(s.r),s.g=ws(s.g),s.b=ws(s.b))),s},fromWorkingColorSpace:function(s,o){return this.convert(s,this.workingColorSpace,o)},toWorkingColorSpace:function(s,o){return this.convert(s,o,this.workingColorSpace)},getPrimaries:function(s){return this.spaces[s].primaries},getTransfer:function(s){return s===ye?jo:this.spaces[s].transfer},getLuminanceCoefficients:function(s,o=this.workingColorSpace){return s.fromArray(this.spaces[o].luminanceCoefficients)},define:function(s){Object.assign(this.spaces,s)},_getMatrix:function(s,o,r){return s.copy(this.spaces[o].toXYZ).multiply(this.spaces[r].fromXYZ)},_getDrawingBufferColorSpace:function(s){return this.spaces[s].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(s=this.workingColorSpace){return this.spaces[s].workingColorSpaceConfig.unpackColorSpace}},t=[.64,.33,.3,.6,.15,.06],e=[.2126,.7152,.0722],n=[.3127,.329];return i.define({[zn]:{primaries:t,whitePoint:n,transfer:jo,toXYZ:Cc,fromXYZ:Pc,luminanceCoefficients:e,workingColorSpaceConfig:{unpackColorSpace:ne},outputColorSpaceConfig:{drawingBufferColorSpace:ne}},[ne]:{primaries:t,whitePoint:n,transfer:Te,toXYZ:Cc,fromXYZ:Pc,luminanceCoefficients:e,outputColorSpaceConfig:{drawingBufferColorSpace:ne}}}),i}const Me=Vd();function mi(i){return i<.04045?i*.0773993808:Math.pow(i*.9478672986+.0521327014,2.4)}function ws(i){return i<.0031308?i*12.92:1.055*Math.pow(i,.41666)-.055}let Qi;class Wd{static getDataURL(t){if(/^data:/i.test(t.src)||typeof HTMLCanvasElement>"u")return t.src;let e;if(t instanceof HTMLCanvasElement)e=t;else{Qi===void 0&&(Qi=tr("canvas")),Qi.width=t.width,Qi.height=t.height;const n=Qi.getContext("2d");t instanceof ImageData?n.putImageData(t,0,0):n.drawImage(t,0,0,t.width,t.height),e=Qi}return e.toDataURL("image/png")}static sRGBToLinear(t){if(typeof HTMLImageElement<"u"&&t instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&t instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&t instanceof ImageBitmap){const e=tr("canvas");e.width=t.width,e.height=t.height;const n=e.getContext("2d");n.drawImage(t,0,0,t.width,t.height);const s=n.getImageData(0,0,t.width,t.height),o=s.data;for(let r=0;r<o.length;r++)o[r]=mi(o[r]/255)*255;return n.putImageData(s,0,0),e}else if(t.data){const e=t.data.slice(0);for(let n=0;n<e.length;n++)e instanceof Uint8Array||e instanceof Uint8ClampedArray?e[n]=Math.floor(mi(e[n]/255)*255):e[n]=mi(e[n]);return{data:e,width:t.width,height:t.height}}else return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),t}}let Xd=0;class cc{constructor(t=null){this.isSource=!0,Object.defineProperty(this,"id",{value:Xd++}),this.uuid=hi(),this.data=t,this.dataReady=!0,this.version=0}set needsUpdate(t){t===!0&&this.version++}toJSON(t){const e=t===void 0||typeof t=="string";if(!e&&t.images[this.uuid]!==void 0)return t.images[this.uuid];const n={uuid:this.uuid,url:""},s=this.data;if(s!==null){let o;if(Array.isArray(s)){o=[];for(let r=0,a=s.length;r<a;r++)s[r].isDataTexture?o.push(xr(s[r].image)):o.push(xr(s[r]))}else o=xr(s);n.url=o}return e||(t.images[this.uuid]=n),n}}function xr(i){return typeof HTMLImageElement<"u"&&i instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&i instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&i instanceof ImageBitmap?Wd.getDataURL(i):i.data?{data:Array.from(i.data),width:i.width,height:i.height,type:i.data.constructor.name}:(console.warn("THREE.Texture: Unable to serialize Texture."),{})}let qd=0;class fn extends Ds{constructor(t=fn.DEFAULT_IMAGE,e=fn.DEFAULT_MAPPING,n=Jt,s=Jt,o=Oe,r=fi,a=En,c=ei,u=fn.DEFAULT_ANISOTROPY,l=ye){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:qd++}),this.uuid=hi(),this.name="",this.source=new cc(t),this.mipmaps=[],this.mapping=e,this.channel=0,this.wrapS=n,this.wrapT=s,this.magFilter=o,this.minFilter=r,this.anisotropy=u,this.format=a,this.internalFormat=null,this.type=c,this.offset=new Nt(0,0),this.repeat=new Nt(1,1),this.center=new Nt(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new de,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=l,this.userData={},this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.pmremVersion=0}get image(){return this.source.data}set image(t=null){this.source.data=t}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}clone(){return new this.constructor().copy(this)}copy(t){return this.name=t.name,this.source=t.source,this.mipmaps=t.mipmaps.slice(0),this.mapping=t.mapping,this.channel=t.channel,this.wrapS=t.wrapS,this.wrapT=t.wrapT,this.magFilter=t.magFilter,this.minFilter=t.minFilter,this.anisotropy=t.anisotropy,this.format=t.format,this.internalFormat=t.internalFormat,this.type=t.type,this.offset.copy(t.offset),this.repeat.copy(t.repeat),this.center.copy(t.center),this.rotation=t.rotation,this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrix.copy(t.matrix),this.generateMipmaps=t.generateMipmaps,this.premultiplyAlpha=t.premultiplyAlpha,this.flipY=t.flipY,this.unpackAlignment=t.unpackAlignment,this.colorSpace=t.colorSpace,this.renderTarget=t.renderTarget,this.isRenderTargetTexture=t.isRenderTargetTexture,this.userData=JSON.parse(JSON.stringify(t.userData)),this.needsUpdate=!0,this}toJSON(t){const e=t===void 0||typeof t=="string";if(!e&&t.textures[this.uuid]!==void 0)return t.textures[this.uuid];const n={metadata:{version:4.6,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(t).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),e||(t.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(t){if(this.mapping!==Ql)return t;if(t.applyMatrix3(this.matrix),t.x<0||t.x>1)switch(this.wrapS){case qe:t.x=t.x-Math.floor(t.x);break;case Jt:t.x=t.x<0?0:1;break;case ha:Math.abs(Math.floor(t.x)%2)===1?t.x=Math.ceil(t.x)-t.x:t.x=t.x-Math.floor(t.x);break}if(t.y<0||t.y>1)switch(this.wrapT){case qe:t.y=t.y-Math.floor(t.y);break;case Jt:t.y=t.y<0?0:1;break;case ha:Math.abs(Math.floor(t.y)%2)===1?t.y=Math.ceil(t.y)-t.y:t.y=t.y-Math.floor(t.y);break}return this.flipY&&(t.y=1-t.y),t}set needsUpdate(t){t===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(t){t===!0&&this.pmremVersion++}}fn.DEFAULT_IMAGE=null;fn.DEFAULT_MAPPING=Ql;fn.DEFAULT_ANISOTROPY=1;class be{constructor(t=0,e=0,n=0,s=1){be.prototype.isVector4=!0,this.x=t,this.y=e,this.z=n,this.w=s}get width(){return this.z}set width(t){this.z=t}get height(){return this.w}set height(t){this.w=t}set(t,e,n,s){return this.x=t,this.y=e,this.z=n,this.w=s,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this.w=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setW(t){return this.w=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;case 3:this.w=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this.w=t.w!==void 0?t.w:1,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this.w+=t.w,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this.w+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this.w=t.w+e.w,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this.w+=t.w*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this.w-=t.w,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this.w-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this.w=t.w-e.w,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this.w*=t.w,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this.w*=t,this}applyMatrix4(t){const e=this.x,n=this.y,s=this.z,o=this.w,r=t.elements;return this.x=r[0]*e+r[4]*n+r[8]*s+r[12]*o,this.y=r[1]*e+r[5]*n+r[9]*s+r[13]*o,this.z=r[2]*e+r[6]*n+r[10]*s+r[14]*o,this.w=r[3]*e+r[7]*n+r[11]*s+r[15]*o,this}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this.w/=t.w,this}divideScalar(t){return this.multiplyScalar(1/t)}setAxisAngleFromQuaternion(t){this.w=2*Math.acos(t.w);const e=Math.sqrt(1-t.w*t.w);return e<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=t.x/e,this.y=t.y/e,this.z=t.z/e),this}setAxisAngleFromRotationMatrix(t){let e,n,s,o;const c=t.elements,u=c[0],l=c[4],d=c[8],f=c[1],h=c[5],g=c[9],v=c[2],m=c[6],p=c[10];if(Math.abs(l-f)<.01&&Math.abs(d-v)<.01&&Math.abs(g-m)<.01){if(Math.abs(l+f)<.1&&Math.abs(d+v)<.1&&Math.abs(g+m)<.1&&Math.abs(u+h+p-3)<.1)return this.set(1,0,0,0),this;e=Math.PI;const M=(u+1)/2,x=(h+1)/2,T=(p+1)/2,S=(l+f)/4,b=(d+v)/4,R=(g+m)/4;return M>x&&M>T?M<.01?(n=0,s=.707106781,o=.707106781):(n=Math.sqrt(M),s=S/n,o=b/n):x>T?x<.01?(n=.707106781,s=0,o=.707106781):(s=Math.sqrt(x),n=S/s,o=R/s):T<.01?(n=.707106781,s=.707106781,o=0):(o=Math.sqrt(T),n=b/o,s=R/o),this.set(n,s,o,e),this}let _=Math.sqrt((m-g)*(m-g)+(d-v)*(d-v)+(f-l)*(f-l));return Math.abs(_)<.001&&(_=1),this.x=(m-g)/_,this.y=(d-v)/_,this.z=(f-l)/_,this.w=Math.acos((u+h+p-1)/2),this}setFromMatrixPosition(t){const e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this.w=e[15],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this.w=Math.min(this.w,t.w),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this.w=Math.max(this.w,t.w),this}clamp(t,e){return this.x=fe(this.x,t.x,e.x),this.y=fe(this.y,t.y,e.y),this.z=fe(this.z,t.z,e.z),this.w=fe(this.w,t.w,e.w),this}clampScalar(t,e){return this.x=fe(this.x,t,e),this.y=fe(this.y,t,e),this.z=fe(this.z,t,e),this.w=fe(this.w,t,e),this}clampLength(t,e){const n=this.length();return this.divideScalar(n||1).multiplyScalar(fe(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z+this.w*t.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this.w+=(t.w-this.w)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this.w=t.w+(e.w-t.w)*n,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z&&t.w===this.w}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this.w=t[e+3],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t[e+3]=this.w,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this.w=t.getW(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}}class Yd extends Ds{constructor(t=1,e=1,n={}){super(),this.isRenderTarget=!0,this.width=t,this.height=e,this.depth=1,this.scissor=new be(0,0,t,e),this.scissorTest=!1,this.viewport=new be(0,0,t,e);const s={width:t,height:e,depth:1};n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:Oe,depthBuffer:!0,stencilBuffer:!1,resolveDepthBuffer:!0,resolveStencilBuffer:!0,depthTexture:null,samples:0,count:1},n);const o=new fn(s,n.mapping,n.wrapS,n.wrapT,n.magFilter,n.minFilter,n.format,n.type,n.anisotropy,n.colorSpace);o.flipY=!1,o.generateMipmaps=n.generateMipmaps,o.internalFormat=n.internalFormat,this.textures=[];const r=n.count;for(let a=0;a<r;a++)this.textures[a]=o.clone(),this.textures[a].isRenderTargetTexture=!0,this.textures[a].renderTarget=this;this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this._depthTexture=null,this.depthTexture=n.depthTexture,this.samples=n.samples}get texture(){return this.textures[0]}set texture(t){this.textures[0]=t}set depthTexture(t){this._depthTexture!==null&&(this._depthTexture.renderTarget=null),t!==null&&(t.renderTarget=this),this._depthTexture=t}get depthTexture(){return this._depthTexture}setSize(t,e,n=1){if(this.width!==t||this.height!==e||this.depth!==n){this.width=t,this.height=e,this.depth=n;for(let s=0,o=this.textures.length;s<o;s++)this.textures[s].image.width=t,this.textures[s].image.height=e,this.textures[s].image.depth=n;this.dispose()}this.viewport.set(0,0,t,e),this.scissor.set(0,0,t,e)}clone(){return new this.constructor().copy(this)}copy(t){this.width=t.width,this.height=t.height,this.depth=t.depth,this.scissor.copy(t.scissor),this.scissorTest=t.scissorTest,this.viewport.copy(t.viewport),this.textures.length=0;for(let e=0,n=t.textures.length;e<n;e++){this.textures[e]=t.textures[e].clone(),this.textures[e].isRenderTargetTexture=!0,this.textures[e].renderTarget=this;const s=Object.assign({},t.textures[e].image);this.textures[e].source=new cc(s)}return this.depthBuffer=t.depthBuffer,this.stencilBuffer=t.stencilBuffer,this.resolveDepthBuffer=t.resolveDepthBuffer,this.resolveStencilBuffer=t.resolveStencilBuffer,t.depthTexture!==null&&(this.depthTexture=t.depthTexture.clone()),this.samples=t.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}}class ni extends Yd{constructor(t=1,e=1,n={}){super(t,e,n),this.isWebGLRenderTarget=!0}}class du extends fn{constructor(t=null,e=1,n=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:t,width:e,height:n,depth:s},this.magFilter=Mn,this.minFilter=Mn,this.wrapR=Jt,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}addLayerUpdate(t){this.layerUpdates.add(t)}clearLayerUpdates(){this.layerUpdates.clear()}}class $d extends fn{constructor(t=null,e=1,n=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:t,width:e,height:n,depth:s},this.magFilter=Mn,this.minFilter=Mn,this.wrapR=Jt,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}}class Ce{constructor(t=0,e=0,n=0,s=1){this.isQuaternion=!0,this._x=t,this._y=e,this._z=n,this._w=s}static slerpFlat(t,e,n,s,o,r,a){let c=n[s+0],u=n[s+1],l=n[s+2],d=n[s+3];const f=o[r+0],h=o[r+1],g=o[r+2],v=o[r+3];if(a===0){t[e+0]=c,t[e+1]=u,t[e+2]=l,t[e+3]=d;return}if(a===1){t[e+0]=f,t[e+1]=h,t[e+2]=g,t[e+3]=v;return}if(d!==v||c!==f||u!==h||l!==g){let m=1-a;const p=c*f+u*h+l*g+d*v,_=p>=0?1:-1,M=1-p*p;if(M>Number.EPSILON){const T=Math.sqrt(M),S=Math.atan2(T,p*_);m=Math.sin(m*S)/T,a=Math.sin(a*S)/T}const x=a*_;if(c=c*m+f*x,u=u*m+h*x,l=l*m+g*x,d=d*m+v*x,m===1-a){const T=1/Math.sqrt(c*c+u*u+l*l+d*d);c*=T,u*=T,l*=T,d*=T}}t[e]=c,t[e+1]=u,t[e+2]=l,t[e+3]=d}static multiplyQuaternionsFlat(t,e,n,s,o,r){const a=n[s],c=n[s+1],u=n[s+2],l=n[s+3],d=o[r],f=o[r+1],h=o[r+2],g=o[r+3];return t[e]=a*g+l*d+c*h-u*f,t[e+1]=c*g+l*f+u*d-a*h,t[e+2]=u*g+l*h+a*f-c*d,t[e+3]=l*g-a*d-c*f-u*h,t}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get w(){return this._w}set w(t){this._w=t,this._onChangeCallback()}set(t,e,n,s){return this._x=t,this._y=e,this._z=n,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(t){return this._x=t.x,this._y=t.y,this._z=t.z,this._w=t.w,this._onChangeCallback(),this}setFromEuler(t,e=!0){const n=t._x,s=t._y,o=t._z,r=t._order,a=Math.cos,c=Math.sin,u=a(n/2),l=a(s/2),d=a(o/2),f=c(n/2),h=c(s/2),g=c(o/2);switch(r){case"XYZ":this._x=f*l*d+u*h*g,this._y=u*h*d-f*l*g,this._z=u*l*g+f*h*d,this._w=u*l*d-f*h*g;break;case"YXZ":this._x=f*l*d+u*h*g,this._y=u*h*d-f*l*g,this._z=u*l*g-f*h*d,this._w=u*l*d+f*h*g;break;case"ZXY":this._x=f*l*d-u*h*g,this._y=u*h*d+f*l*g,this._z=u*l*g+f*h*d,this._w=u*l*d-f*h*g;break;case"ZYX":this._x=f*l*d-u*h*g,this._y=u*h*d+f*l*g,this._z=u*l*g-f*h*d,this._w=u*l*d+f*h*g;break;case"YZX":this._x=f*l*d+u*h*g,this._y=u*h*d+f*l*g,this._z=u*l*g-f*h*d,this._w=u*l*d-f*h*g;break;case"XZY":this._x=f*l*d-u*h*g,this._y=u*h*d-f*l*g,this._z=u*l*g+f*h*d,this._w=u*l*d+f*h*g;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+r)}return e===!0&&this._onChangeCallback(),this}setFromAxisAngle(t,e){const n=e/2,s=Math.sin(n);return this._x=t.x*s,this._y=t.y*s,this._z=t.z*s,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(t){const e=t.elements,n=e[0],s=e[4],o=e[8],r=e[1],a=e[5],c=e[9],u=e[2],l=e[6],d=e[10],f=n+a+d;if(f>0){const h=.5/Math.sqrt(f+1);this._w=.25/h,this._x=(l-c)*h,this._y=(o-u)*h,this._z=(r-s)*h}else if(n>a&&n>d){const h=2*Math.sqrt(1+n-a-d);this._w=(l-c)/h,this._x=.25*h,this._y=(s+r)/h,this._z=(o+u)/h}else if(a>d){const h=2*Math.sqrt(1+a-n-d);this._w=(o-u)/h,this._x=(s+r)/h,this._y=.25*h,this._z=(c+l)/h}else{const h=2*Math.sqrt(1+d-n-a);this._w=(r-s)/h,this._x=(o+u)/h,this._y=(c+l)/h,this._z=.25*h}return this._onChangeCallback(),this}setFromUnitVectors(t,e){let n=t.dot(e)+1;return n<Number.EPSILON?(n=0,Math.abs(t.x)>Math.abs(t.z)?(this._x=-t.y,this._y=t.x,this._z=0,this._w=n):(this._x=0,this._y=-t.z,this._z=t.y,this._w=n)):(this._x=t.y*e.z-t.z*e.y,this._y=t.z*e.x-t.x*e.z,this._z=t.x*e.y-t.y*e.x,this._w=n),this.normalize()}angleTo(t){return 2*Math.acos(Math.abs(fe(this.dot(t),-1,1)))}rotateTowards(t,e){const n=this.angleTo(t);if(n===0)return this;const s=Math.min(1,e/n);return this.slerp(t,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(t){return this._x*t._x+this._y*t._y+this._z*t._z+this._w*t._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let t=this.length();return t===0?(this._x=0,this._y=0,this._z=0,this._w=1):(t=1/t,this._x=this._x*t,this._y=this._y*t,this._z=this._z*t,this._w=this._w*t),this._onChangeCallback(),this}multiply(t){return this.multiplyQuaternions(this,t)}premultiply(t){return this.multiplyQuaternions(t,this)}multiplyQuaternions(t,e){const n=t._x,s=t._y,o=t._z,r=t._w,a=e._x,c=e._y,u=e._z,l=e._w;return this._x=n*l+r*a+s*u-o*c,this._y=s*l+r*c+o*a-n*u,this._z=o*l+r*u+n*c-s*a,this._w=r*l-n*a-s*c-o*u,this._onChangeCallback(),this}slerp(t,e){if(e===0)return this;if(e===1)return this.copy(t);const n=this._x,s=this._y,o=this._z,r=this._w;let a=r*t._w+n*t._x+s*t._y+o*t._z;if(a<0?(this._w=-t._w,this._x=-t._x,this._y=-t._y,this._z=-t._z,a=-a):this.copy(t),a>=1)return this._w=r,this._x=n,this._y=s,this._z=o,this;const c=1-a*a;if(c<=Number.EPSILON){const h=1-e;return this._w=h*r+e*this._w,this._x=h*n+e*this._x,this._y=h*s+e*this._y,this._z=h*o+e*this._z,this.normalize(),this}const u=Math.sqrt(c),l=Math.atan2(u,a),d=Math.sin((1-e)*l)/u,f=Math.sin(e*l)/u;return this._w=r*d+this._w*f,this._x=n*d+this._x*f,this._y=s*d+this._y*f,this._z=o*d+this._z*f,this._onChangeCallback(),this}slerpQuaternions(t,e,n){return this.copy(t).slerp(e,n)}random(){const t=2*Math.PI*Math.random(),e=2*Math.PI*Math.random(),n=Math.random(),s=Math.sqrt(1-n),o=Math.sqrt(n);return this.set(s*Math.sin(t),s*Math.cos(t),o*Math.sin(e),o*Math.cos(e))}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._w===this._w}fromArray(t,e=0){return this._x=t[e],this._y=t[e+1],this._z=t[e+2],this._w=t[e+3],this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._w,t}fromBufferAttribute(t,e){return this._x=t.getX(e),this._y=t.getY(e),this._z=t.getZ(e),this._w=t.getW(e),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}}class C{constructor(t=0,e=0,n=0){C.prototype.isVector3=!0,this.x=t,this.y=e,this.z=n}set(t,e,n){return n===void 0&&(n=this.z),this.x=t,this.y=e,this.z=n,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this}multiplyVectors(t,e){return this.x=t.x*e.x,this.y=t.y*e.y,this.z=t.z*e.z,this}applyEuler(t){return this.applyQuaternion(Lc.setFromEuler(t))}applyAxisAngle(t,e){return this.applyQuaternion(Lc.setFromAxisAngle(t,e))}applyMatrix3(t){const e=this.x,n=this.y,s=this.z,o=t.elements;return this.x=o[0]*e+o[3]*n+o[6]*s,this.y=o[1]*e+o[4]*n+o[7]*s,this.z=o[2]*e+o[5]*n+o[8]*s,this}applyNormalMatrix(t){return this.applyMatrix3(t).normalize()}applyMatrix4(t){const e=this.x,n=this.y,s=this.z,o=t.elements,r=1/(o[3]*e+o[7]*n+o[11]*s+o[15]);return this.x=(o[0]*e+o[4]*n+o[8]*s+o[12])*r,this.y=(o[1]*e+o[5]*n+o[9]*s+o[13])*r,this.z=(o[2]*e+o[6]*n+o[10]*s+o[14])*r,this}applyQuaternion(t){const e=this.x,n=this.y,s=this.z,o=t.x,r=t.y,a=t.z,c=t.w,u=2*(r*s-a*n),l=2*(a*e-o*s),d=2*(o*n-r*e);return this.x=e+c*u+r*d-a*l,this.y=n+c*l+a*u-o*d,this.z=s+c*d+o*l-r*u,this}project(t){return this.applyMatrix4(t.matrixWorldInverse).applyMatrix4(t.projectionMatrix)}unproject(t){return this.applyMatrix4(t.projectionMatrixInverse).applyMatrix4(t.matrixWorld)}transformDirection(t){const e=this.x,n=this.y,s=this.z,o=t.elements;return this.x=o[0]*e+o[4]*n+o[8]*s,this.y=o[1]*e+o[5]*n+o[9]*s,this.z=o[2]*e+o[6]*n+o[10]*s,this.normalize()}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this}divideScalar(t){return this.multiplyScalar(1/t)}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this}clamp(t,e){return this.x=fe(this.x,t.x,e.x),this.y=fe(this.y,t.y,e.y),this.z=fe(this.z,t.z,e.z),this}clampScalar(t,e){return this.x=fe(this.x,t,e),this.y=fe(this.y,t,e),this.z=fe(this.z,t,e),this}clampLength(t,e){const n=this.length();return this.divideScalar(n||1).multiplyScalar(fe(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this}cross(t){return this.crossVectors(this,t)}crossVectors(t,e){const n=t.x,s=t.y,o=t.z,r=e.x,a=e.y,c=e.z;return this.x=s*c-o*a,this.y=o*r-n*c,this.z=n*a-s*r,this}projectOnVector(t){const e=t.lengthSq();if(e===0)return this.set(0,0,0);const n=t.dot(this)/e;return this.copy(t).multiplyScalar(n)}projectOnPlane(t){return _r.copy(this).projectOnVector(t),this.sub(_r)}reflect(t){return this.sub(_r.copy(t).multiplyScalar(2*this.dot(t)))}angleTo(t){const e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;const n=this.dot(t)/e;return Math.acos(fe(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){const e=this.x-t.x,n=this.y-t.y,s=this.z-t.z;return e*e+n*n+s*s}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)+Math.abs(this.z-t.z)}setFromSpherical(t){return this.setFromSphericalCoords(t.radius,t.phi,t.theta)}setFromSphericalCoords(t,e,n){const s=Math.sin(e)*t;return this.x=s*Math.sin(n),this.y=Math.cos(e)*t,this.z=s*Math.cos(n),this}setFromCylindrical(t){return this.setFromCylindricalCoords(t.radius,t.theta,t.y)}setFromCylindricalCoords(t,e,n){return this.x=t*Math.sin(e),this.y=n,this.z=t*Math.cos(e),this}setFromMatrixPosition(t){const e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this}setFromMatrixScale(t){const e=this.setFromMatrixColumn(t,0).length(),n=this.setFromMatrixColumn(t,1).length(),s=this.setFromMatrixColumn(t,2).length();return this.x=e,this.y=n,this.z=s,this}setFromMatrixColumn(t,e){return this.fromArray(t.elements,e*4)}setFromMatrix3Column(t,e){return this.fromArray(t.elements,e*3)}setFromEuler(t){return this.x=t._x,this.y=t._y,this.z=t._z,this}setFromColor(t){return this.x=t.r,this.y=t.g,this.z=t.b,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){const t=Math.random()*Math.PI*2,e=Math.random()*2-1,n=Math.sqrt(1-e*e);return this.x=n*Math.cos(t),this.y=e,this.z=n*Math.sin(t),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}}const _r=new C,Lc=new Ce;class $i{constructor(t=new C(1/0,1/0,1/0),e=new C(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=t,this.max=e}set(t,e){return this.min.copy(t),this.max.copy(e),this}setFromArray(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e+=3)this.expandByPoint(Vn.fromArray(t,e));return this}setFromBufferAttribute(t){this.makeEmpty();for(let e=0,n=t.count;e<n;e++)this.expandByPoint(Vn.fromBufferAttribute(t,e));return this}setFromPoints(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e++)this.expandByPoint(t[e]);return this}setFromCenterAndSize(t,e){const n=Vn.copy(e).multiplyScalar(.5);return this.min.copy(t).sub(n),this.max.copy(t).add(n),this}setFromObject(t,e=!1){return this.makeEmpty(),this.expandByObject(t,e)}clone(){return new this.constructor().copy(this)}copy(t){return this.min.copy(t.min),this.max.copy(t.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(t){return this.isEmpty()?t.set(0,0,0):t.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(t){return this.isEmpty()?t.set(0,0,0):t.subVectors(this.max,this.min)}expandByPoint(t){return this.min.min(t),this.max.max(t),this}expandByVector(t){return this.min.sub(t),this.max.add(t),this}expandByScalar(t){return this.min.addScalar(-t),this.max.addScalar(t),this}expandByObject(t,e=!1){t.updateWorldMatrix(!1,!1);const n=t.geometry;if(n!==void 0){const o=n.getAttribute("position");if(e===!0&&o!==void 0&&t.isInstancedMesh!==!0)for(let r=0,a=o.count;r<a;r++)t.isMesh===!0?t.getVertexPosition(r,Vn):Vn.fromBufferAttribute(o,r),Vn.applyMatrix4(t.matrixWorld),this.expandByPoint(Vn);else t.boundingBox!==void 0?(t.boundingBox===null&&t.computeBoundingBox(),lo.copy(t.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),lo.copy(n.boundingBox)),lo.applyMatrix4(t.matrixWorld),this.union(lo)}const s=t.children;for(let o=0,r=s.length;o<r;o++)this.expandByObject(s[o],e);return this}containsPoint(t){return t.x>=this.min.x&&t.x<=this.max.x&&t.y>=this.min.y&&t.y<=this.max.y&&t.z>=this.min.z&&t.z<=this.max.z}containsBox(t){return this.min.x<=t.min.x&&t.max.x<=this.max.x&&this.min.y<=t.min.y&&t.max.y<=this.max.y&&this.min.z<=t.min.z&&t.max.z<=this.max.z}getParameter(t,e){return e.set((t.x-this.min.x)/(this.max.x-this.min.x),(t.y-this.min.y)/(this.max.y-this.min.y),(t.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(t){return t.max.x>=this.min.x&&t.min.x<=this.max.x&&t.max.y>=this.min.y&&t.min.y<=this.max.y&&t.max.z>=this.min.z&&t.min.z<=this.max.z}intersectsSphere(t){return this.clampPoint(t.center,Vn),Vn.distanceToSquared(t.center)<=t.radius*t.radius}intersectsPlane(t){let e,n;return t.normal.x>0?(e=t.normal.x*this.min.x,n=t.normal.x*this.max.x):(e=t.normal.x*this.max.x,n=t.normal.x*this.min.x),t.normal.y>0?(e+=t.normal.y*this.min.y,n+=t.normal.y*this.max.y):(e+=t.normal.y*this.max.y,n+=t.normal.y*this.min.y),t.normal.z>0?(e+=t.normal.z*this.min.z,n+=t.normal.z*this.max.z):(e+=t.normal.z*this.max.z,n+=t.normal.z*this.min.z),e<=-t.constant&&n>=-t.constant}intersectsTriangle(t){if(this.isEmpty())return!1;this.getCenter(Os),uo.subVectors(this.max,Os),ts.subVectors(t.a,Os),es.subVectors(t.b,Os),ns.subVectors(t.c,Os),_i.subVectors(es,ts),Mi.subVectors(ns,es),Li.subVectors(ts,ns);let e=[0,-_i.z,_i.y,0,-Mi.z,Mi.y,0,-Li.z,Li.y,_i.z,0,-_i.x,Mi.z,0,-Mi.x,Li.z,0,-Li.x,-_i.y,_i.x,0,-Mi.y,Mi.x,0,-Li.y,Li.x,0];return!Mr(e,ts,es,ns,uo)||(e=[1,0,0,0,1,0,0,0,1],!Mr(e,ts,es,ns,uo))?!1:(fo.crossVectors(_i,Mi),e=[fo.x,fo.y,fo.z],Mr(e,ts,es,ns,uo))}clampPoint(t,e){return e.copy(t).clamp(this.min,this.max)}distanceToPoint(t){return this.clampPoint(t,Vn).distanceTo(t)}getBoundingSphere(t){return this.isEmpty()?t.makeEmpty():(this.getCenter(t.center),t.radius=this.getSize(Vn).length()*.5),t}intersect(t){return this.min.max(t.min),this.max.min(t.max),this.isEmpty()&&this.makeEmpty(),this}union(t){return this.min.min(t.min),this.max.max(t.max),this}applyMatrix4(t){return this.isEmpty()?this:(oi[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(t),oi[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(t),oi[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(t),oi[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(t),oi[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(t),oi[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(t),oi[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(t),oi[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(t),this.setFromPoints(oi),this)}translate(t){return this.min.add(t),this.max.add(t),this}equals(t){return t.min.equals(this.min)&&t.max.equals(this.max)}}const oi=[new C,new C,new C,new C,new C,new C,new C,new C],Vn=new C,lo=new $i,ts=new C,es=new C,ns=new C,_i=new C,Mi=new C,Li=new C,Os=new C,uo=new C,fo=new C,Di=new C;function Mr(i,t,e,n,s){for(let o=0,r=i.length-3;o<=r;o+=3){Di.fromArray(i,o);const a=s.x*Math.abs(Di.x)+s.y*Math.abs(Di.y)+s.z*Math.abs(Di.z),c=t.dot(Di),u=e.dot(Di),l=n.dot(Di);if(Math.max(-Math.max(c,u,l),Math.min(c,u,l))>a)return!1}return!0}const Zd=new $i,ks=new C,yr=new C;class Is{constructor(t=new C,e=-1){this.isSphere=!0,this.center=t,this.radius=e}set(t,e){return this.center.copy(t),this.radius=e,this}setFromPoints(t,e){const n=this.center;e!==void 0?n.copy(e):Zd.setFromPoints(t).getCenter(n);let s=0;for(let o=0,r=t.length;o<r;o++)s=Math.max(s,n.distanceToSquared(t[o]));return this.radius=Math.sqrt(s),this}copy(t){return this.center.copy(t.center),this.radius=t.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(t){return t.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(t){return t.distanceTo(this.center)-this.radius}intersectsSphere(t){const e=this.radius+t.radius;return t.center.distanceToSquared(this.center)<=e*e}intersectsBox(t){return t.intersectsSphere(this)}intersectsPlane(t){return Math.abs(t.distanceToPoint(this.center))<=this.radius}clampPoint(t,e){const n=this.center.distanceToSquared(t);return e.copy(t),n>this.radius*this.radius&&(e.sub(this.center).normalize(),e.multiplyScalar(this.radius).add(this.center)),e}getBoundingBox(t){return this.isEmpty()?(t.makeEmpty(),t):(t.set(this.center,this.center),t.expandByScalar(this.radius),t)}applyMatrix4(t){return this.center.applyMatrix4(t),this.radius=this.radius*t.getMaxScaleOnAxis(),this}translate(t){return this.center.add(t),this}expandByPoint(t){if(this.isEmpty())return this.center.copy(t),this.radius=0,this;ks.subVectors(t,this.center);const e=ks.lengthSq();if(e>this.radius*this.radius){const n=Math.sqrt(e),s=(n-this.radius)*.5;this.center.addScaledVector(ks,s/n),this.radius+=s}return this}union(t){return t.isEmpty()?this:this.isEmpty()?(this.copy(t),this):(this.center.equals(t.center)===!0?this.radius=Math.max(this.radius,t.radius):(yr.subVectors(t.center,this.center).setLength(t.radius),this.expandByPoint(ks.copy(t.center).add(yr)),this.expandByPoint(ks.copy(t.center).sub(yr))),this)}equals(t){return t.center.equals(this.center)&&t.radius===this.radius}clone(){return new this.constructor().copy(this)}}const ri=new C,Sr=new C,ho=new C,yi=new C,wr=new C,po=new C,br=new C;class lc{constructor(t=new C,e=new C(0,0,-1)){this.origin=t,this.direction=e}set(t,e){return this.origin.copy(t),this.direction.copy(e),this}copy(t){return this.origin.copy(t.origin),this.direction.copy(t.direction),this}at(t,e){return e.copy(this.origin).addScaledVector(this.direction,t)}lookAt(t){return this.direction.copy(t).sub(this.origin).normalize(),this}recast(t){return this.origin.copy(this.at(t,ri)),this}closestPointToPoint(t,e){e.subVectors(t,this.origin);const n=e.dot(this.direction);return n<0?e.copy(this.origin):e.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(t){return Math.sqrt(this.distanceSqToPoint(t))}distanceSqToPoint(t){const e=ri.subVectors(t,this.origin).dot(this.direction);return e<0?this.origin.distanceToSquared(t):(ri.copy(this.origin).addScaledVector(this.direction,e),ri.distanceToSquared(t))}distanceSqToSegment(t,e,n,s){Sr.copy(t).add(e).multiplyScalar(.5),ho.copy(e).sub(t).normalize(),yi.copy(this.origin).sub(Sr);const o=t.distanceTo(e)*.5,r=-this.direction.dot(ho),a=yi.dot(this.direction),c=-yi.dot(ho),u=yi.lengthSq(),l=Math.abs(1-r*r);let d,f,h,g;if(l>0)if(d=r*c-a,f=r*a-c,g=o*l,d>=0)if(f>=-g)if(f<=g){const v=1/l;d*=v,f*=v,h=d*(d+r*f+2*a)+f*(r*d+f+2*c)+u}else f=o,d=Math.max(0,-(r*f+a)),h=-d*d+f*(f+2*c)+u;else f=-o,d=Math.max(0,-(r*f+a)),h=-d*d+f*(f+2*c)+u;else f<=-g?(d=Math.max(0,-(-r*o+a)),f=d>0?-o:Math.min(Math.max(-o,-c),o),h=-d*d+f*(f+2*c)+u):f<=g?(d=0,f=Math.min(Math.max(-o,-c),o),h=f*(f+2*c)+u):(d=Math.max(0,-(r*o+a)),f=d>0?o:Math.min(Math.max(-o,-c),o),h=-d*d+f*(f+2*c)+u);else f=r>0?-o:o,d=Math.max(0,-(r*f+a)),h=-d*d+f*(f+2*c)+u;return n&&n.copy(this.origin).addScaledVector(this.direction,d),s&&s.copy(Sr).addScaledVector(ho,f),h}intersectSphere(t,e){ri.subVectors(t.center,this.origin);const n=ri.dot(this.direction),s=ri.dot(ri)-n*n,o=t.radius*t.radius;if(s>o)return null;const r=Math.sqrt(o-s),a=n-r,c=n+r;return c<0?null:a<0?this.at(c,e):this.at(a,e)}intersectsSphere(t){return this.distanceSqToPoint(t.center)<=t.radius*t.radius}distanceToPlane(t){const e=t.normal.dot(this.direction);if(e===0)return t.distanceToPoint(this.origin)===0?0:null;const n=-(this.origin.dot(t.normal)+t.constant)/e;return n>=0?n:null}intersectPlane(t,e){const n=this.distanceToPlane(t);return n===null?null:this.at(n,e)}intersectsPlane(t){const e=t.distanceToPoint(this.origin);return e===0||t.normal.dot(this.direction)*e<0}intersectBox(t,e){let n,s,o,r,a,c;const u=1/this.direction.x,l=1/this.direction.y,d=1/this.direction.z,f=this.origin;return u>=0?(n=(t.min.x-f.x)*u,s=(t.max.x-f.x)*u):(n=(t.max.x-f.x)*u,s=(t.min.x-f.x)*u),l>=0?(o=(t.min.y-f.y)*l,r=(t.max.y-f.y)*l):(o=(t.max.y-f.y)*l,r=(t.min.y-f.y)*l),n>r||o>s||((o>n||isNaN(n))&&(n=o),(r<s||isNaN(s))&&(s=r),d>=0?(a=(t.min.z-f.z)*d,c=(t.max.z-f.z)*d):(a=(t.max.z-f.z)*d,c=(t.min.z-f.z)*d),n>c||a>s)||((a>n||n!==n)&&(n=a),(c<s||s!==s)&&(s=c),s<0)?null:this.at(n>=0?n:s,e)}intersectsBox(t){return this.intersectBox(t,ri)!==null}intersectTriangle(t,e,n,s,o){wr.subVectors(e,t),po.subVectors(n,t),br.crossVectors(wr,po);let r=this.direction.dot(br),a;if(r>0){if(s)return null;a=1}else if(r<0)a=-1,r=-r;else return null;yi.subVectors(this.origin,t);const c=a*this.direction.dot(po.crossVectors(yi,po));if(c<0)return null;const u=a*this.direction.dot(wr.cross(yi));if(u<0||c+u>r)return null;const l=-a*yi.dot(br);return l<0?null:this.at(l/r,o)}applyMatrix4(t){return this.origin.applyMatrix4(t),this.direction.transformDirection(t),this}equals(t){return t.origin.equals(this.origin)&&t.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}}class Xt{constructor(t,e,n,s,o,r,a,c,u,l,d,f,h,g,v,m){Xt.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],t!==void 0&&this.set(t,e,n,s,o,r,a,c,u,l,d,f,h,g,v,m)}set(t,e,n,s,o,r,a,c,u,l,d,f,h,g,v,m){const p=this.elements;return p[0]=t,p[4]=e,p[8]=n,p[12]=s,p[1]=o,p[5]=r,p[9]=a,p[13]=c,p[2]=u,p[6]=l,p[10]=d,p[14]=f,p[3]=h,p[7]=g,p[11]=v,p[15]=m,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new Xt().fromArray(this.elements)}copy(t){const e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],e[9]=n[9],e[10]=n[10],e[11]=n[11],e[12]=n[12],e[13]=n[13],e[14]=n[14],e[15]=n[15],this}copyPosition(t){const e=this.elements,n=t.elements;return e[12]=n[12],e[13]=n[13],e[14]=n[14],this}setFromMatrix3(t){const e=t.elements;return this.set(e[0],e[3],e[6],0,e[1],e[4],e[7],0,e[2],e[5],e[8],0,0,0,0,1),this}extractBasis(t,e,n){return t.setFromMatrixColumn(this,0),e.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this}makeBasis(t,e,n){return this.set(t.x,e.x,n.x,0,t.y,e.y,n.y,0,t.z,e.z,n.z,0,0,0,0,1),this}extractRotation(t){const e=this.elements,n=t.elements,s=1/is.setFromMatrixColumn(t,0).length(),o=1/is.setFromMatrixColumn(t,1).length(),r=1/is.setFromMatrixColumn(t,2).length();return e[0]=n[0]*s,e[1]=n[1]*s,e[2]=n[2]*s,e[3]=0,e[4]=n[4]*o,e[5]=n[5]*o,e[6]=n[6]*o,e[7]=0,e[8]=n[8]*r,e[9]=n[9]*r,e[10]=n[10]*r,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromEuler(t){const e=this.elements,n=t.x,s=t.y,o=t.z,r=Math.cos(n),a=Math.sin(n),c=Math.cos(s),u=Math.sin(s),l=Math.cos(o),d=Math.sin(o);if(t.order==="XYZ"){const f=r*l,h=r*d,g=a*l,v=a*d;e[0]=c*l,e[4]=-c*d,e[8]=u,e[1]=h+g*u,e[5]=f-v*u,e[9]=-a*c,e[2]=v-f*u,e[6]=g+h*u,e[10]=r*c}else if(t.order==="YXZ"){const f=c*l,h=c*d,g=u*l,v=u*d;e[0]=f+v*a,e[4]=g*a-h,e[8]=r*u,e[1]=r*d,e[5]=r*l,e[9]=-a,e[2]=h*a-g,e[6]=v+f*a,e[10]=r*c}else if(t.order==="ZXY"){const f=c*l,h=c*d,g=u*l,v=u*d;e[0]=f-v*a,e[4]=-r*d,e[8]=g+h*a,e[1]=h+g*a,e[5]=r*l,e[9]=v-f*a,e[2]=-r*u,e[6]=a,e[10]=r*c}else if(t.order==="ZYX"){const f=r*l,h=r*d,g=a*l,v=a*d;e[0]=c*l,e[4]=g*u-h,e[8]=f*u+v,e[1]=c*d,e[5]=v*u+f,e[9]=h*u-g,e[2]=-u,e[6]=a*c,e[10]=r*c}else if(t.order==="YZX"){const f=r*c,h=r*u,g=a*c,v=a*u;e[0]=c*l,e[4]=v-f*d,e[8]=g*d+h,e[1]=d,e[5]=r*l,e[9]=-a*l,e[2]=-u*l,e[6]=h*d+g,e[10]=f-v*d}else if(t.order==="XZY"){const f=r*c,h=r*u,g=a*c,v=a*u;e[0]=c*l,e[4]=-d,e[8]=u*l,e[1]=f*d+v,e[5]=r*l,e[9]=h*d-g,e[2]=g*d-h,e[6]=a*l,e[10]=v*d+f}return e[3]=0,e[7]=0,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromQuaternion(t){return this.compose(Kd,t,Jd)}lookAt(t,e,n){const s=this.elements;return Cn.subVectors(t,e),Cn.lengthSq()===0&&(Cn.z=1),Cn.normalize(),Si.crossVectors(n,Cn),Si.lengthSq()===0&&(Math.abs(n.z)===1?Cn.x+=1e-4:Cn.z+=1e-4,Cn.normalize(),Si.crossVectors(n,Cn)),Si.normalize(),mo.crossVectors(Cn,Si),s[0]=Si.x,s[4]=mo.x,s[8]=Cn.x,s[1]=Si.y,s[5]=mo.y,s[9]=Cn.y,s[2]=Si.z,s[6]=mo.z,s[10]=Cn.z,this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){const n=t.elements,s=e.elements,o=this.elements,r=n[0],a=n[4],c=n[8],u=n[12],l=n[1],d=n[5],f=n[9],h=n[13],g=n[2],v=n[6],m=n[10],p=n[14],_=n[3],M=n[7],x=n[11],T=n[15],S=s[0],b=s[4],R=s[8],E=s[12],y=s[1],w=s[5],I=s[9],L=s[13],k=s[2],q=s[6],H=s[10],G=s[14],F=s[3],X=s[7],W=s[11],tt=s[15];return o[0]=r*S+a*y+c*k+u*F,o[4]=r*b+a*w+c*q+u*X,o[8]=r*R+a*I+c*H+u*W,o[12]=r*E+a*L+c*G+u*tt,o[1]=l*S+d*y+f*k+h*F,o[5]=l*b+d*w+f*q+h*X,o[9]=l*R+d*I+f*H+h*W,o[13]=l*E+d*L+f*G+h*tt,o[2]=g*S+v*y+m*k+p*F,o[6]=g*b+v*w+m*q+p*X,o[10]=g*R+v*I+m*H+p*W,o[14]=g*E+v*L+m*G+p*tt,o[3]=_*S+M*y+x*k+T*F,o[7]=_*b+M*w+x*q+T*X,o[11]=_*R+M*I+x*H+T*W,o[15]=_*E+M*L+x*G+T*tt,this}multiplyScalar(t){const e=this.elements;return e[0]*=t,e[4]*=t,e[8]*=t,e[12]*=t,e[1]*=t,e[5]*=t,e[9]*=t,e[13]*=t,e[2]*=t,e[6]*=t,e[10]*=t,e[14]*=t,e[3]*=t,e[7]*=t,e[11]*=t,e[15]*=t,this}determinant(){const t=this.elements,e=t[0],n=t[4],s=t[8],o=t[12],r=t[1],a=t[5],c=t[9],u=t[13],l=t[2],d=t[6],f=t[10],h=t[14],g=t[3],v=t[7],m=t[11],p=t[15];return g*(+o*c*d-s*u*d-o*a*f+n*u*f+s*a*h-n*c*h)+v*(+e*c*h-e*u*f+o*r*f-s*r*h+s*u*l-o*c*l)+m*(+e*u*d-e*a*h-o*r*d+n*r*h+o*a*l-n*u*l)+p*(-s*a*l-e*c*d+e*a*f+s*r*d-n*r*f+n*c*l)}transpose(){const t=this.elements;let e;return e=t[1],t[1]=t[4],t[4]=e,e=t[2],t[2]=t[8],t[8]=e,e=t[6],t[6]=t[9],t[9]=e,e=t[3],t[3]=t[12],t[12]=e,e=t[7],t[7]=t[13],t[13]=e,e=t[11],t[11]=t[14],t[14]=e,this}setPosition(t,e,n){const s=this.elements;return t.isVector3?(s[12]=t.x,s[13]=t.y,s[14]=t.z):(s[12]=t,s[13]=e,s[14]=n),this}invert(){const t=this.elements,e=t[0],n=t[1],s=t[2],o=t[3],r=t[4],a=t[5],c=t[6],u=t[7],l=t[8],d=t[9],f=t[10],h=t[11],g=t[12],v=t[13],m=t[14],p=t[15],_=d*m*u-v*f*u+v*c*h-a*m*h-d*c*p+a*f*p,M=g*f*u-l*m*u-g*c*h+r*m*h+l*c*p-r*f*p,x=l*v*u-g*d*u+g*a*h-r*v*h-l*a*p+r*d*p,T=g*d*c-l*v*c-g*a*f+r*v*f+l*a*m-r*d*m,S=e*_+n*M+s*x+o*T;if(S===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);const b=1/S;return t[0]=_*b,t[1]=(v*f*o-d*m*o-v*s*h+n*m*h+d*s*p-n*f*p)*b,t[2]=(a*m*o-v*c*o+v*s*u-n*m*u-a*s*p+n*c*p)*b,t[3]=(d*c*o-a*f*o-d*s*u+n*f*u+a*s*h-n*c*h)*b,t[4]=M*b,t[5]=(l*m*o-g*f*o+g*s*h-e*m*h-l*s*p+e*f*p)*b,t[6]=(g*c*o-r*m*o-g*s*u+e*m*u+r*s*p-e*c*p)*b,t[7]=(r*f*o-l*c*o+l*s*u-e*f*u-r*s*h+e*c*h)*b,t[8]=x*b,t[9]=(g*d*o-l*v*o-g*n*h+e*v*h+l*n*p-e*d*p)*b,t[10]=(r*v*o-g*a*o+g*n*u-e*v*u-r*n*p+e*a*p)*b,t[11]=(l*a*o-r*d*o-l*n*u+e*d*u+r*n*h-e*a*h)*b,t[12]=T*b,t[13]=(l*v*s-g*d*s+g*n*f-e*v*f-l*n*m+e*d*m)*b,t[14]=(g*a*s-r*v*s-g*n*c+e*v*c+r*n*m-e*a*m)*b,t[15]=(r*d*s-l*a*s+l*n*c-e*d*c-r*n*f+e*a*f)*b,this}scale(t){const e=this.elements,n=t.x,s=t.y,o=t.z;return e[0]*=n,e[4]*=s,e[8]*=o,e[1]*=n,e[5]*=s,e[9]*=o,e[2]*=n,e[6]*=s,e[10]*=o,e[3]*=n,e[7]*=s,e[11]*=o,this}getMaxScaleOnAxis(){const t=this.elements,e=t[0]*t[0]+t[1]*t[1]+t[2]*t[2],n=t[4]*t[4]+t[5]*t[5]+t[6]*t[6],s=t[8]*t[8]+t[9]*t[9]+t[10]*t[10];return Math.sqrt(Math.max(e,n,s))}makeTranslation(t,e,n){return t.isVector3?this.set(1,0,0,t.x,0,1,0,t.y,0,0,1,t.z,0,0,0,1):this.set(1,0,0,t,0,1,0,e,0,0,1,n,0,0,0,1),this}makeRotationX(t){const e=Math.cos(t),n=Math.sin(t);return this.set(1,0,0,0,0,e,-n,0,0,n,e,0,0,0,0,1),this}makeRotationY(t){const e=Math.cos(t),n=Math.sin(t);return this.set(e,0,n,0,0,1,0,0,-n,0,e,0,0,0,0,1),this}makeRotationZ(t){const e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,0,n,e,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(t,e){const n=Math.cos(e),s=Math.sin(e),o=1-n,r=t.x,a=t.y,c=t.z,u=o*r,l=o*a;return this.set(u*r+n,u*a-s*c,u*c+s*a,0,u*a+s*c,l*a+n,l*c-s*r,0,u*c-s*a,l*c+s*r,o*c*c+n,0,0,0,0,1),this}makeScale(t,e,n){return this.set(t,0,0,0,0,e,0,0,0,0,n,0,0,0,0,1),this}makeShear(t,e,n,s,o,r){return this.set(1,n,o,0,t,1,r,0,e,s,1,0,0,0,0,1),this}compose(t,e,n){const s=this.elements,o=e._x,r=e._y,a=e._z,c=e._w,u=o+o,l=r+r,d=a+a,f=o*u,h=o*l,g=o*d,v=r*l,m=r*d,p=a*d,_=c*u,M=c*l,x=c*d,T=n.x,S=n.y,b=n.z;return s[0]=(1-(v+p))*T,s[1]=(h+x)*T,s[2]=(g-M)*T,s[3]=0,s[4]=(h-x)*S,s[5]=(1-(f+p))*S,s[6]=(m+_)*S,s[7]=0,s[8]=(g+M)*b,s[9]=(m-_)*b,s[10]=(1-(f+v))*b,s[11]=0,s[12]=t.x,s[13]=t.y,s[14]=t.z,s[15]=1,this}decompose(t,e,n){const s=this.elements;let o=is.set(s[0],s[1],s[2]).length();const r=is.set(s[4],s[5],s[6]).length(),a=is.set(s[8],s[9],s[10]).length();this.determinant()<0&&(o=-o),t.x=s[12],t.y=s[13],t.z=s[14],Wn.copy(this);const u=1/o,l=1/r,d=1/a;return Wn.elements[0]*=u,Wn.elements[1]*=u,Wn.elements[2]*=u,Wn.elements[4]*=l,Wn.elements[5]*=l,Wn.elements[6]*=l,Wn.elements[8]*=d,Wn.elements[9]*=d,Wn.elements[10]*=d,e.setFromRotationMatrix(Wn),n.x=o,n.y=r,n.z=a,this}makePerspective(t,e,n,s,o,r,a=ti){const c=this.elements,u=2*o/(e-t),l=2*o/(n-s),d=(e+t)/(e-t),f=(n+s)/(n-s);let h,g;if(a===ti)h=-(r+o)/(r-o),g=-2*r*o/(r-o);else if(a===Qo)h=-r/(r-o),g=-r*o/(r-o);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+a);return c[0]=u,c[4]=0,c[8]=d,c[12]=0,c[1]=0,c[5]=l,c[9]=f,c[13]=0,c[2]=0,c[6]=0,c[10]=h,c[14]=g,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(t,e,n,s,o,r,a=ti){const c=this.elements,u=1/(e-t),l=1/(n-s),d=1/(r-o),f=(e+t)*u,h=(n+s)*l;let g,v;if(a===ti)g=(r+o)*d,v=-2*d;else if(a===Qo)g=o*d,v=-1*d;else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+a);return c[0]=2*u,c[4]=0,c[8]=0,c[12]=-f,c[1]=0,c[5]=2*l,c[9]=0,c[13]=-h,c[2]=0,c[6]=0,c[10]=v,c[14]=-g,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(t){const e=this.elements,n=t.elements;for(let s=0;s<16;s++)if(e[s]!==n[s])return!1;return!0}fromArray(t,e=0){for(let n=0;n<16;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){const n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t[e+9]=n[9],t[e+10]=n[10],t[e+11]=n[11],t[e+12]=n[12],t[e+13]=n[13],t[e+14]=n[14],t[e+15]=n[15],t}}const is=new C,Wn=new Xt,Kd=new C(0,0,0),Jd=new C(1,1,1),Si=new C,mo=new C,Cn=new C,Dc=new Xt,Ic=new Ce;class ke{constructor(t=0,e=0,n=0,s=ke.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=e,this._z=n,this._order=s}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get order(){return this._order}set order(t){this._order=t,this._onChangeCallback()}set(t,e,n,s=this._order){return this._x=t,this._y=e,this._z=n,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(t){return this._x=t._x,this._y=t._y,this._z=t._z,this._order=t._order,this._onChangeCallback(),this}setFromRotationMatrix(t,e=this._order,n=!0){const s=t.elements,o=s[0],r=s[4],a=s[8],c=s[1],u=s[5],l=s[9],d=s[2],f=s[6],h=s[10];switch(e){case"XYZ":this._y=Math.asin(fe(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(-l,h),this._z=Math.atan2(-r,o)):(this._x=Math.atan2(f,u),this._z=0);break;case"YXZ":this._x=Math.asin(-fe(l,-1,1)),Math.abs(l)<.9999999?(this._y=Math.atan2(a,h),this._z=Math.atan2(c,u)):(this._y=Math.atan2(-d,o),this._z=0);break;case"ZXY":this._x=Math.asin(fe(f,-1,1)),Math.abs(f)<.9999999?(this._y=Math.atan2(-d,h),this._z=Math.atan2(-r,u)):(this._y=0,this._z=Math.atan2(c,o));break;case"ZYX":this._y=Math.asin(-fe(d,-1,1)),Math.abs(d)<.9999999?(this._x=Math.atan2(f,h),this._z=Math.atan2(c,o)):(this._x=0,this._z=Math.atan2(-r,u));break;case"YZX":this._z=Math.asin(fe(c,-1,1)),Math.abs(c)<.9999999?(this._x=Math.atan2(-l,u),this._y=Math.atan2(-d,o)):(this._x=0,this._y=Math.atan2(a,h));break;case"XZY":this._z=Math.asin(-fe(r,-1,1)),Math.abs(r)<.9999999?(this._x=Math.atan2(f,u),this._y=Math.atan2(a,o)):(this._x=Math.atan2(-l,h),this._y=0);break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+e)}return this._order=e,n===!0&&this._onChangeCallback(),this}setFromQuaternion(t,e,n){return Dc.makeRotationFromQuaternion(t),this.setFromRotationMatrix(Dc,e,n)}setFromVector3(t,e=this._order){return this.set(t.x,t.y,t.z,e)}reorder(t){return Ic.setFromEuler(this),this.setFromQuaternion(Ic,t)}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._order===this._order}fromArray(t){return this._x=t[0],this._y=t[1],this._z=t[2],t[3]!==void 0&&(this._order=t[3]),this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._order,t}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}}ke.DEFAULT_ORDER="XYZ";class uc{constructor(){this.mask=1}set(t){this.mask=(1<<t|0)>>>0}enable(t){this.mask|=1<<t|0}enableAll(){this.mask=-1}toggle(t){this.mask^=1<<t|0}disable(t){this.mask&=~(1<<t|0)}disableAll(){this.mask=0}test(t){return(this.mask&t.mask)!==0}isEnabled(t){return(this.mask&(1<<t|0))!==0}}let jd=0;const Nc=new C,ss=new Ce,ai=new Xt,go=new C,zs=new C,Qd=new C,tf=new Ce,Uc=new C(1,0,0),Fc=new C(0,1,0),Bc=new C(0,0,1),Oc={type:"added"},ef={type:"removed"},os={type:"childadded",child:null},Er={type:"childremoved",child:null};class Ae extends Ds{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:jd++}),this.uuid=hi(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=Ae.DEFAULT_UP.clone();const t=new C,e=new ke,n=new Ce,s=new C(1,1,1);function o(){n.setFromEuler(e,!1)}function r(){e.setFromQuaternion(n,void 0,!1)}e._onChange(o),n._onChange(r),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:e},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new Xt},normalMatrix:{value:new de}}),this.matrix=new Xt,this.matrixWorld=new Xt,this.matrixAutoUpdate=Ae.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=Ae.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new uc,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(t){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(t),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(t){return this.quaternion.premultiply(t),this}setRotationFromAxisAngle(t,e){this.quaternion.setFromAxisAngle(t,e)}setRotationFromEuler(t){this.quaternion.setFromEuler(t,!0)}setRotationFromMatrix(t){this.quaternion.setFromRotationMatrix(t)}setRotationFromQuaternion(t){this.quaternion.copy(t)}rotateOnAxis(t,e){return ss.setFromAxisAngle(t,e),this.quaternion.multiply(ss),this}rotateOnWorldAxis(t,e){return ss.setFromAxisAngle(t,e),this.quaternion.premultiply(ss),this}rotateX(t){return this.rotateOnAxis(Uc,t)}rotateY(t){return this.rotateOnAxis(Fc,t)}rotateZ(t){return this.rotateOnAxis(Bc,t)}translateOnAxis(t,e){return Nc.copy(t).applyQuaternion(this.quaternion),this.position.add(Nc.multiplyScalar(e)),this}translateX(t){return this.translateOnAxis(Uc,t)}translateY(t){return this.translateOnAxis(Fc,t)}translateZ(t){return this.translateOnAxis(Bc,t)}localToWorld(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(this.matrixWorld)}worldToLocal(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(ai.copy(this.matrixWorld).invert())}lookAt(t,e,n){t.isVector3?go.copy(t):go.set(t,e,n);const s=this.parent;this.updateWorldMatrix(!0,!1),zs.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?ai.lookAt(zs,go,this.up):ai.lookAt(go,zs,this.up),this.quaternion.setFromRotationMatrix(ai),s&&(ai.extractRotation(s.matrixWorld),ss.setFromRotationMatrix(ai),this.quaternion.premultiply(ss.invert()))}add(t){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.add(arguments[e]);return this}return t===this?(console.error("THREE.Object3D.add: object can't be added as a child of itself.",t),this):(t&&t.isObject3D?(t.removeFromParent(),t.parent=this,this.children.push(t),t.dispatchEvent(Oc),os.child=t,this.dispatchEvent(os),os.child=null):console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",t),this)}remove(t){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}const e=this.children.indexOf(t);return e!==-1&&(t.parent=null,this.children.splice(e,1),t.dispatchEvent(ef),Er.child=t,this.dispatchEvent(Er),Er.child=null),this}removeFromParent(){const t=this.parent;return t!==null&&t.remove(this),this}clear(){return this.remove(...this.children)}attach(t){return this.updateWorldMatrix(!0,!1),ai.copy(this.matrixWorld).invert(),t.parent!==null&&(t.parent.updateWorldMatrix(!0,!1),ai.multiply(t.parent.matrixWorld)),t.applyMatrix4(ai),t.removeFromParent(),t.parent=this,this.children.push(t),t.updateWorldMatrix(!1,!0),t.dispatchEvent(Oc),os.child=t,this.dispatchEvent(os),os.child=null,this}getObjectById(t){return this.getObjectByProperty("id",t)}getObjectByName(t){return this.getObjectByProperty("name",t)}getObjectByProperty(t,e){if(this[t]===e)return this;for(let n=0,s=this.children.length;n<s;n++){const r=this.children[n].getObjectByProperty(t,e);if(r!==void 0)return r}}getObjectsByProperty(t,e,n=[]){this[t]===e&&n.push(this);const s=this.children;for(let o=0,r=s.length;o<r;o++)s[o].getObjectsByProperty(t,e,n);return n}getWorldPosition(t){return this.updateWorldMatrix(!0,!1),t.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(zs,t,Qd),t}getWorldScale(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(zs,tf,t),t}getWorldDirection(t){this.updateWorldMatrix(!0,!1);const e=this.matrixWorld.elements;return t.set(e[8],e[9],e[10]).normalize()}raycast(){}traverse(t){t(this);const e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].traverse(t)}traverseVisible(t){if(this.visible===!1)return;t(this);const e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].traverseVisible(t)}traverseAncestors(t){const e=this.parent;e!==null&&(t(e),e.traverseAncestors(t))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(t){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||t)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,t=!0);const e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].updateMatrixWorld(t)}updateWorldMatrix(t,e){const n=this.parent;if(t===!0&&n!==null&&n.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),e===!0){const s=this.children;for(let o=0,r=s.length;o<r;o++)s[o].updateWorldMatrix(!1,!0)}}toJSON(t){const e=t===void 0||typeof t=="string",n={};e&&(t={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.6,type:"Object",generator:"Object3D.toJSON"});const s={};s.uuid=this.uuid,s.type=this.type,this.name!==""&&(s.name=this.name),this.castShadow===!0&&(s.castShadow=!0),this.receiveShadow===!0&&(s.receiveShadow=!0),this.visible===!1&&(s.visible=!1),this.frustumCulled===!1&&(s.frustumCulled=!1),this.renderOrder!==0&&(s.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(s.matrixAutoUpdate=!1),this.isInstancedMesh&&(s.type="InstancedMesh",s.count=this.count,s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.visibility=this._visibility,s.active=this._active,s.bounds=this._bounds.map(a=>({boxInitialized:a.boxInitialized,boxMin:a.box.min.toArray(),boxMax:a.box.max.toArray(),sphereInitialized:a.sphereInitialized,sphereRadius:a.sphere.radius,sphereCenter:a.sphere.center.toArray()})),s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.geometryCount=this._geometryCount,s.matricesTexture=this._matricesTexture.toJSON(t),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(t)),this.boundingSphere!==null&&(s.boundingSphere={center:s.boundingSphere.center.toArray(),radius:s.boundingSphere.radius}),this.boundingBox!==null&&(s.boundingBox={min:s.boundingBox.min.toArray(),max:s.boundingBox.max.toArray()}));function o(a,c){return a[c.uuid]===void 0&&(a[c.uuid]=c.toJSON(t)),c.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(t).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(t).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=o(t.geometries,this.geometry);const a=this.geometry.parameters;if(a!==void 0&&a.shapes!==void 0){const c=a.shapes;if(Array.isArray(c))for(let u=0,l=c.length;u<l;u++){const d=c[u];o(t.shapes,d)}else o(t.shapes,c)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(o(t.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){const a=[];for(let c=0,u=this.material.length;c<u;c++)a.push(o(t.materials,this.material[c]));s.material=a}else s.material=o(t.materials,this.material);if(this.children.length>0){s.children=[];for(let a=0;a<this.children.length;a++)s.children.push(this.children[a].toJSON(t).object)}if(this.animations.length>0){s.animations=[];for(let a=0;a<this.animations.length;a++){const c=this.animations[a];s.animations.push(o(t.animations,c))}}if(e){const a=r(t.geometries),c=r(t.materials),u=r(t.textures),l=r(t.images),d=r(t.shapes),f=r(t.skeletons),h=r(t.animations),g=r(t.nodes);a.length>0&&(n.geometries=a),c.length>0&&(n.materials=c),u.length>0&&(n.textures=u),l.length>0&&(n.images=l),d.length>0&&(n.shapes=d),f.length>0&&(n.skeletons=f),h.length>0&&(n.animations=h),g.length>0&&(n.nodes=g)}return n.object=s,n;function r(a){const c=[];for(const u in a){const l=a[u];delete l.metadata,c.push(l)}return c}}clone(t){return new this.constructor().copy(this,t)}copy(t,e=!0){if(this.name=t.name,this.up.copy(t.up),this.position.copy(t.position),this.rotation.order=t.rotation.order,this.quaternion.copy(t.quaternion),this.scale.copy(t.scale),this.matrix.copy(t.matrix),this.matrixWorld.copy(t.matrixWorld),this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrixWorldAutoUpdate=t.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=t.matrixWorldNeedsUpdate,this.layers.mask=t.layers.mask,this.visible=t.visible,this.castShadow=t.castShadow,this.receiveShadow=t.receiveShadow,this.frustumCulled=t.frustumCulled,this.renderOrder=t.renderOrder,this.animations=t.animations.slice(),this.userData=JSON.parse(JSON.stringify(t.userData)),e===!0)for(let n=0;n<t.children.length;n++){const s=t.children[n];this.add(s.clone())}return this}}Ae.DEFAULT_UP=new C(0,1,0);Ae.DEFAULT_MATRIX_AUTO_UPDATE=!0;Ae.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;const Xn=new C,ci=new C,Tr=new C,li=new C,rs=new C,as=new C,kc=new C,Ar=new C,Rr=new C,Cr=new C,Pr=new be,Lr=new be,Dr=new be;class kn{constructor(t=new C,e=new C,n=new C){this.a=t,this.b=e,this.c=n}static getNormal(t,e,n,s){s.subVectors(n,e),Xn.subVectors(t,e),s.cross(Xn);const o=s.lengthSq();return o>0?s.multiplyScalar(1/Math.sqrt(o)):s.set(0,0,0)}static getBarycoord(t,e,n,s,o){Xn.subVectors(s,e),ci.subVectors(n,e),Tr.subVectors(t,e);const r=Xn.dot(Xn),a=Xn.dot(ci),c=Xn.dot(Tr),u=ci.dot(ci),l=ci.dot(Tr),d=r*u-a*a;if(d===0)return o.set(0,0,0),null;const f=1/d,h=(u*c-a*l)*f,g=(r*l-a*c)*f;return o.set(1-h-g,g,h)}static containsPoint(t,e,n,s){return this.getBarycoord(t,e,n,s,li)===null?!1:li.x>=0&&li.y>=0&&li.x+li.y<=1}static getInterpolation(t,e,n,s,o,r,a,c){return this.getBarycoord(t,e,n,s,li)===null?(c.x=0,c.y=0,"z"in c&&(c.z=0),"w"in c&&(c.w=0),null):(c.setScalar(0),c.addScaledVector(o,li.x),c.addScaledVector(r,li.y),c.addScaledVector(a,li.z),c)}static getInterpolatedAttribute(t,e,n,s,o,r){return Pr.setScalar(0),Lr.setScalar(0),Dr.setScalar(0),Pr.fromBufferAttribute(t,e),Lr.fromBufferAttribute(t,n),Dr.fromBufferAttribute(t,s),r.setScalar(0),r.addScaledVector(Pr,o.x),r.addScaledVector(Lr,o.y),r.addScaledVector(Dr,o.z),r}static isFrontFacing(t,e,n,s){return Xn.subVectors(n,e),ci.subVectors(t,e),Xn.cross(ci).dot(s)<0}set(t,e,n){return this.a.copy(t),this.b.copy(e),this.c.copy(n),this}setFromPointsAndIndices(t,e,n,s){return this.a.copy(t[e]),this.b.copy(t[n]),this.c.copy(t[s]),this}setFromAttributeAndIndices(t,e,n,s){return this.a.fromBufferAttribute(t,e),this.b.fromBufferAttribute(t,n),this.c.fromBufferAttribute(t,s),this}clone(){return new this.constructor().copy(this)}copy(t){return this.a.copy(t.a),this.b.copy(t.b),this.c.copy(t.c),this}getArea(){return Xn.subVectors(this.c,this.b),ci.subVectors(this.a,this.b),Xn.cross(ci).length()*.5}getMidpoint(t){return t.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return kn.getNormal(this.a,this.b,this.c,t)}getPlane(t){return t.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,e){return kn.getBarycoord(t,this.a,this.b,this.c,e)}getInterpolation(t,e,n,s,o){return kn.getInterpolation(t,this.a,this.b,this.c,e,n,s,o)}containsPoint(t){return kn.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return kn.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(t){return t.intersectsTriangle(this)}closestPointToPoint(t,e){const n=this.a,s=this.b,o=this.c;let r,a;rs.subVectors(s,n),as.subVectors(o,n),Ar.subVectors(t,n);const c=rs.dot(Ar),u=as.dot(Ar);if(c<=0&&u<=0)return e.copy(n);Rr.subVectors(t,s);const l=rs.dot(Rr),d=as.dot(Rr);if(l>=0&&d<=l)return e.copy(s);const f=c*d-l*u;if(f<=0&&c>=0&&l<=0)return r=c/(c-l),e.copy(n).addScaledVector(rs,r);Cr.subVectors(t,o);const h=rs.dot(Cr),g=as.dot(Cr);if(g>=0&&h<=g)return e.copy(o);const v=h*u-c*g;if(v<=0&&u>=0&&g<=0)return a=u/(u-g),e.copy(n).addScaledVector(as,a);const m=l*g-h*d;if(m<=0&&d-l>=0&&h-g>=0)return kc.subVectors(o,s),a=(d-l)/(d-l+(h-g)),e.copy(s).addScaledVector(kc,a);const p=1/(m+v+f);return r=v*p,a=f*p,e.copy(n).addScaledVector(rs,r).addScaledVector(as,a)}equals(t){return t.a.equals(this.a)&&t.b.equals(this.b)&&t.c.equals(this.c)}}const fu={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},wi={h:0,s:0,l:0},vo={h:0,s:0,l:0};function Ir(i,t,e){return e<0&&(e+=1),e>1&&(e-=1),e<1/6?i+(t-i)*6*e:e<1/2?t:e<2/3?i+(t-i)*6*(2/3-e):i}class Kt{constructor(t,e,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(t,e,n)}set(t,e,n){if(e===void 0&&n===void 0){const s=t;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(t,e,n);return this}setScalar(t){return this.r=t,this.g=t,this.b=t,this}setHex(t,e=ne){return t=Math.floor(t),this.r=(t>>16&255)/255,this.g=(t>>8&255)/255,this.b=(t&255)/255,Me.toWorkingColorSpace(this,e),this}setRGB(t,e,n,s=Me.workingColorSpace){return this.r=t,this.g=e,this.b=n,Me.toWorkingColorSpace(this,s),this}setHSL(t,e,n,s=Me.workingColorSpace){if(t=ac(t,1),e=fe(e,0,1),n=fe(n,0,1),e===0)this.r=this.g=this.b=n;else{const o=n<=.5?n*(1+e):n+e-n*e,r=2*n-o;this.r=Ir(r,o,t+1/3),this.g=Ir(r,o,t),this.b=Ir(r,o,t-1/3)}return Me.toWorkingColorSpace(this,s),this}setStyle(t,e=ne){function n(o){o!==void 0&&parseFloat(o)<1&&console.warn("THREE.Color: Alpha component of "+t+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(t)){let o;const r=s[1],a=s[2];switch(r){case"rgb":case"rgba":if(o=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(o[4]),this.setRGB(Math.min(255,parseInt(o[1],10))/255,Math.min(255,parseInt(o[2],10))/255,Math.min(255,parseInt(o[3],10))/255,e);if(o=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(o[4]),this.setRGB(Math.min(100,parseInt(o[1],10))/100,Math.min(100,parseInt(o[2],10))/100,Math.min(100,parseInt(o[3],10))/100,e);break;case"hsl":case"hsla":if(o=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(o[4]),this.setHSL(parseFloat(o[1])/360,parseFloat(o[2])/100,parseFloat(o[3])/100,e);break;default:console.warn("THREE.Color: Unknown color model "+t)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(t)){const o=s[1],r=o.length;if(r===3)return this.setRGB(parseInt(o.charAt(0),16)/15,parseInt(o.charAt(1),16)/15,parseInt(o.charAt(2),16)/15,e);if(r===6)return this.setHex(parseInt(o,16),e);console.warn("THREE.Color: Invalid hex color "+t)}else if(t&&t.length>0)return this.setColorName(t,e);return this}setColorName(t,e=ne){const n=fu[t.toLowerCase()];return n!==void 0?this.setHex(n,e):console.warn("THREE.Color: Unknown color "+t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(t){return this.r=t.r,this.g=t.g,this.b=t.b,this}copySRGBToLinear(t){return this.r=mi(t.r),this.g=mi(t.g),this.b=mi(t.b),this}copyLinearToSRGB(t){return this.r=ws(t.r),this.g=ws(t.g),this.b=ws(t.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(t=ne){return Me.fromWorkingColorSpace(on.copy(this),t),Math.round(fe(on.r*255,0,255))*65536+Math.round(fe(on.g*255,0,255))*256+Math.round(fe(on.b*255,0,255))}getHexString(t=ne){return("000000"+this.getHex(t).toString(16)).slice(-6)}getHSL(t,e=Me.workingColorSpace){Me.fromWorkingColorSpace(on.copy(this),e);const n=on.r,s=on.g,o=on.b,r=Math.max(n,s,o),a=Math.min(n,s,o);let c,u;const l=(a+r)/2;if(a===r)c=0,u=0;else{const d=r-a;switch(u=l<=.5?d/(r+a):d/(2-r-a),r){case n:c=(s-o)/d+(s<o?6:0);break;case s:c=(o-n)/d+2;break;case o:c=(n-s)/d+4;break}c/=6}return t.h=c,t.s=u,t.l=l,t}getRGB(t,e=Me.workingColorSpace){return Me.fromWorkingColorSpace(on.copy(this),e),t.r=on.r,t.g=on.g,t.b=on.b,t}getStyle(t=ne){Me.fromWorkingColorSpace(on.copy(this),t);const e=on.r,n=on.g,s=on.b;return t!==ne?`color(${t} ${e.toFixed(3)} ${n.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(e*255)},${Math.round(n*255)},${Math.round(s*255)})`}offsetHSL(t,e,n){return this.getHSL(wi),this.setHSL(wi.h+t,wi.s+e,wi.l+n)}add(t){return this.r+=t.r,this.g+=t.g,this.b+=t.b,this}addColors(t,e){return this.r=t.r+e.r,this.g=t.g+e.g,this.b=t.b+e.b,this}addScalar(t){return this.r+=t,this.g+=t,this.b+=t,this}sub(t){return this.r=Math.max(0,this.r-t.r),this.g=Math.max(0,this.g-t.g),this.b=Math.max(0,this.b-t.b),this}multiply(t){return this.r*=t.r,this.g*=t.g,this.b*=t.b,this}multiplyScalar(t){return this.r*=t,this.g*=t,this.b*=t,this}lerp(t,e){return this.r+=(t.r-this.r)*e,this.g+=(t.g-this.g)*e,this.b+=(t.b-this.b)*e,this}lerpColors(t,e,n){return this.r=t.r+(e.r-t.r)*n,this.g=t.g+(e.g-t.g)*n,this.b=t.b+(e.b-t.b)*n,this}lerpHSL(t,e){this.getHSL(wi),t.getHSL(vo);const n=to(wi.h,vo.h,e),s=to(wi.s,vo.s,e),o=to(wi.l,vo.l,e);return this.setHSL(n,s,o),this}setFromVector3(t){return this.r=t.x,this.g=t.y,this.b=t.z,this}applyMatrix3(t){const e=this.r,n=this.g,s=this.b,o=t.elements;return this.r=o[0]*e+o[3]*n+o[6]*s,this.g=o[1]*e+o[4]*n+o[7]*s,this.b=o[2]*e+o[5]*n+o[8]*s,this}equals(t){return t.r===this.r&&t.g===this.g&&t.b===this.b}fromArray(t,e=0){return this.r=t[e],this.g=t[e+1],this.b=t[e+2],this}toArray(t=[],e=0){return t[e]=this.r,t[e+1]=this.g,t[e+2]=this.b,t}fromBufferAttribute(t,e){return this.r=t.getX(e),this.g=t.getY(e),this.b=t.getZ(e),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}}const on=new Kt;Kt.NAMES=fu;let nf=0;class Ci extends Ds{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:nf++}),this.uuid=hi(),this.name="",this.type="Material",this.blending=ys,this.side=vi,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=na,this.blendDst=ia,this.blendEquation=Hi,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new Kt(0,0,0),this.blendAlpha=0,this.depthFunc=bs,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=Ec,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=ji,this.stencilZFail=ji,this.stencilZPass=ji,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(t){this._alphaTest>0!=t>0&&this.version++,this._alphaTest=t}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(t){if(t!==void 0)for(const e in t){const n=t[e];if(n===void 0){console.warn(`THREE.Material: parameter '${e}' has value of undefined.`);continue}const s=this[e];if(s===void 0){console.warn(`THREE.Material: '${e}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(n):s&&s.isVector3&&n&&n.isVector3?s.copy(n):this[e]=n}}toJSON(t){const e=t===void 0||typeof t=="string";e&&(t={textures:{},images:{}});const n={metadata:{version:4.6,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,this.name!==""&&(n.name=this.name),this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&this.emissiveIntensity!==1&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(t).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(t).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(t).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(n.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(t).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(t).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(t).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(t).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(t).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(t).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(t).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(t).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(t).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(t).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(t).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(t).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(t).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(t).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(t).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(t).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(t).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(t).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(t).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(t).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(t).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.shadowSide!==null&&(n.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),this.blending!==ys&&(n.blending=this.blending),this.side!==vi&&(n.side=this.side),this.vertexColors===!0&&(n.vertexColors=!0),this.opacity<1&&(n.opacity=this.opacity),this.transparent===!0&&(n.transparent=!0),this.blendSrc!==na&&(n.blendSrc=this.blendSrc),this.blendDst!==ia&&(n.blendDst=this.blendDst),this.blendEquation!==Hi&&(n.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(n.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(n.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(n.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(n.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(n.blendAlpha=this.blendAlpha),this.depthFunc!==bs&&(n.depthFunc=this.depthFunc),this.depthTest===!1&&(n.depthTest=this.depthTest),this.depthWrite===!1&&(n.depthWrite=this.depthWrite),this.colorWrite===!1&&(n.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(n.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==Ec&&(n.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(n.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(n.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==ji&&(n.stencilFail=this.stencilFail),this.stencilZFail!==ji&&(n.stencilZFail=this.stencilZFail),this.stencilZPass!==ji&&(n.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(n.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(n.rotation=this.rotation),this.polygonOffset===!0&&(n.polygonOffset=!0),this.polygonOffsetFactor!==0&&(n.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(n.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(n.linewidth=this.linewidth),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.dithering===!0&&(n.dithering=!0),this.alphaTest>0&&(n.alphaTest=this.alphaTest),this.alphaHash===!0&&(n.alphaHash=!0),this.alphaToCoverage===!0&&(n.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(n.premultipliedAlpha=!0),this.forceSinglePass===!0&&(n.forceSinglePass=!0),this.wireframe===!0&&(n.wireframe=!0),this.wireframeLinewidth>1&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(n.flatShading=!0),this.visible===!1&&(n.visible=!1),this.toneMapped===!1&&(n.toneMapped=!1),this.fog===!1&&(n.fog=!1),Object.keys(this.userData).length>0&&(n.userData=this.userData);function s(o){const r=[];for(const a in o){const c=o[a];delete c.metadata,r.push(c)}return r}if(e){const o=s(t.textures),r=s(t.images);o.length>0&&(n.textures=o),r.length>0&&(n.images=r)}return n}clone(){return new this.constructor().copy(this)}copy(t){this.name=t.name,this.blending=t.blending,this.side=t.side,this.vertexColors=t.vertexColors,this.opacity=t.opacity,this.transparent=t.transparent,this.blendSrc=t.blendSrc,this.blendDst=t.blendDst,this.blendEquation=t.blendEquation,this.blendSrcAlpha=t.blendSrcAlpha,this.blendDstAlpha=t.blendDstAlpha,this.blendEquationAlpha=t.blendEquationAlpha,this.blendColor.copy(t.blendColor),this.blendAlpha=t.blendAlpha,this.depthFunc=t.depthFunc,this.depthTest=t.depthTest,this.depthWrite=t.depthWrite,this.stencilWriteMask=t.stencilWriteMask,this.stencilFunc=t.stencilFunc,this.stencilRef=t.stencilRef,this.stencilFuncMask=t.stencilFuncMask,this.stencilFail=t.stencilFail,this.stencilZFail=t.stencilZFail,this.stencilZPass=t.stencilZPass,this.stencilWrite=t.stencilWrite;const e=t.clippingPlanes;let n=null;if(e!==null){const s=e.length;n=new Array(s);for(let o=0;o!==s;++o)n[o]=e[o].clone()}return this.clippingPlanes=n,this.clipIntersection=t.clipIntersection,this.clipShadows=t.clipShadows,this.shadowSide=t.shadowSide,this.colorWrite=t.colorWrite,this.precision=t.precision,this.polygonOffset=t.polygonOffset,this.polygonOffsetFactor=t.polygonOffsetFactor,this.polygonOffsetUnits=t.polygonOffsetUnits,this.dithering=t.dithering,this.alphaTest=t.alphaTest,this.alphaHash=t.alphaHash,this.alphaToCoverage=t.alphaToCoverage,this.premultipliedAlpha=t.premultipliedAlpha,this.forceSinglePass=t.forceSinglePass,this.visible=t.visible,this.toneMapped=t.toneMapped,this.userData=JSON.parse(JSON.stringify(t.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(t){t===!0&&this.version++}onBuild(){console.warn("Material: onBuild() has been removed.")}}class gi extends Ci{constructor(t){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new Kt(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new ke,this.combine=Ja,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.fog=t.fog,this}}const di=sf();function sf(){const i=new ArrayBuffer(4),t=new Float32Array(i),e=new Uint32Array(i),n=new Uint32Array(512),s=new Uint32Array(512);for(let c=0;c<256;++c){const u=c-127;u<-27?(n[c]=0,n[c|256]=32768,s[c]=24,s[c|256]=24):u<-14?(n[c]=1024>>-u-14,n[c|256]=1024>>-u-14|32768,s[c]=-u-1,s[c|256]=-u-1):u<=15?(n[c]=u+15<<10,n[c|256]=u+15<<10|32768,s[c]=13,s[c|256]=13):u<128?(n[c]=31744,n[c|256]=64512,s[c]=24,s[c|256]=24):(n[c]=31744,n[c|256]=64512,s[c]=13,s[c|256]=13)}const o=new Uint32Array(2048),r=new Uint32Array(64),a=new Uint32Array(64);for(let c=1;c<1024;++c){let u=c<<13,l=0;for(;(u&8388608)===0;)u<<=1,l-=8388608;u&=-8388609,l+=947912704,o[c]=u|l}for(let c=1024;c<2048;++c)o[c]=939524096+(c-1024<<13);for(let c=1;c<31;++c)r[c]=c<<23;r[31]=1199570944,r[32]=2147483648;for(let c=33;c<63;++c)r[c]=2147483648+(c-32<<23);r[63]=3347054592;for(let c=1;c<64;++c)c!==32&&(a[c]=1024);return{floatView:t,uint32View:e,baseTable:n,shiftTable:s,mantissaTable:o,exponentTable:r,offsetTable:a}}function of(i){Math.abs(i)>65504&&console.warn("THREE.DataUtils.toHalfFloat(): Value out of range."),i=fe(i,-65504,65504),di.floatView[0]=i;const t=di.uint32View[0],e=t>>23&511;return di.baseTable[e]+((t&8388607)>>di.shiftTable[e])}function rf(i){const t=i>>10;return di.uint32View[0]=di.mantissaTable[di.offsetTable[t]+(i&1023)]+di.exponentTable[t],di.floatView[0]}class Nr{static toHalfFloat(t){return of(t)}static fromHalfFloat(t){return rf(t)}}const Ge=new C,xo=new Nt;let af=0;class Le{constructor(t,e,n=!1){if(Array.isArray(t))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:af++}),this.name="",this.array=t,this.itemSize=e,this.count=t!==void 0?t.length/e:0,this.normalized=n,this.usage=za,this.updateRanges=[],this.gpuType=Qn,this.version=0}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.name=t.name,this.array=new t.array.constructor(t.array),this.itemSize=t.itemSize,this.count=t.count,this.normalized=t.normalized,this.usage=t.usage,this.gpuType=t.gpuType,this}copyAt(t,e,n){t*=this.itemSize,n*=e.itemSize;for(let s=0,o=this.itemSize;s<o;s++)this.array[t+s]=e.array[n+s];return this}copyArray(t){return this.array.set(t),this}applyMatrix3(t){if(this.itemSize===2)for(let e=0,n=this.count;e<n;e++)xo.fromBufferAttribute(this,e),xo.applyMatrix3(t),this.setXY(e,xo.x,xo.y);else if(this.itemSize===3)for(let e=0,n=this.count;e<n;e++)Ge.fromBufferAttribute(this,e),Ge.applyMatrix3(t),this.setXYZ(e,Ge.x,Ge.y,Ge.z);return this}applyMatrix4(t){for(let e=0,n=this.count;e<n;e++)Ge.fromBufferAttribute(this,e),Ge.applyMatrix4(t),this.setXYZ(e,Ge.x,Ge.y,Ge.z);return this}applyNormalMatrix(t){for(let e=0,n=this.count;e<n;e++)Ge.fromBufferAttribute(this,e),Ge.applyNormalMatrix(t),this.setXYZ(e,Ge.x,Ge.y,Ge.z);return this}transformDirection(t){for(let e=0,n=this.count;e<n;e++)Ge.fromBufferAttribute(this,e),Ge.transformDirection(t),this.setXYZ(e,Ge.x,Ge.y,Ge.z);return this}set(t,e=0){return this.array.set(t,e),this}getComponent(t,e){let n=this.array[t*this.itemSize+e];return this.normalized&&(n=qn(n,this.array)),n}setComponent(t,e,n){return this.normalized&&(n=Ee(n,this.array)),this.array[t*this.itemSize+e]=n,this}getX(t){let e=this.array[t*this.itemSize];return this.normalized&&(e=qn(e,this.array)),e}setX(t,e){return this.normalized&&(e=Ee(e,this.array)),this.array[t*this.itemSize]=e,this}getY(t){let e=this.array[t*this.itemSize+1];return this.normalized&&(e=qn(e,this.array)),e}setY(t,e){return this.normalized&&(e=Ee(e,this.array)),this.array[t*this.itemSize+1]=e,this}getZ(t){let e=this.array[t*this.itemSize+2];return this.normalized&&(e=qn(e,this.array)),e}setZ(t,e){return this.normalized&&(e=Ee(e,this.array)),this.array[t*this.itemSize+2]=e,this}getW(t){let e=this.array[t*this.itemSize+3];return this.normalized&&(e=qn(e,this.array)),e}setW(t,e){return this.normalized&&(e=Ee(e,this.array)),this.array[t*this.itemSize+3]=e,this}setXY(t,e,n){return t*=this.itemSize,this.normalized&&(e=Ee(e,this.array),n=Ee(n,this.array)),this.array[t+0]=e,this.array[t+1]=n,this}setXYZ(t,e,n,s){return t*=this.itemSize,this.normalized&&(e=Ee(e,this.array),n=Ee(n,this.array),s=Ee(s,this.array)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=s,this}setXYZW(t,e,n,s,o){return t*=this.itemSize,this.normalized&&(e=Ee(e,this.array),n=Ee(n,this.array),s=Ee(s,this.array),o=Ee(o,this.array)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=s,this.array[t+3]=o,this}onUpload(t){return this.onUploadCallback=t,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){const t={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(t.name=this.name),this.usage!==za&&(t.usage=this.usage),t}}class hu extends Le{constructor(t,e,n){super(new Uint16Array(t),e,n)}}class pu extends Le{constructor(t,e,n){super(new Uint32Array(t),e,n)}}class te extends Le{constructor(t,e,n){super(new Float32Array(t),e,n)}}let cf=0;const Fn=new Xt,Ur=new Ae,cs=new C,Pn=new $i,Hs=new $i,je=new C;class xe extends Ds{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:cf++}),this.uuid=hi(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(t){return Array.isArray(t)?this.index=new(uu(t)?pu:hu)(t,1):this.index=t,this}setIndirect(t){return this.indirect=t,this}getIndirect(){return this.indirect}getAttribute(t){return this.attributes[t]}setAttribute(t,e){return this.attributes[t]=e,this}deleteAttribute(t){return delete this.attributes[t],this}hasAttribute(t){return this.attributes[t]!==void 0}addGroup(t,e,n=0){this.groups.push({start:t,count:e,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(t,e){this.drawRange.start=t,this.drawRange.count=e}applyMatrix4(t){const e=this.attributes.position;e!==void 0&&(e.applyMatrix4(t),e.needsUpdate=!0);const n=this.attributes.normal;if(n!==void 0){const o=new de().getNormalMatrix(t);n.applyNormalMatrix(o),n.needsUpdate=!0}const s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(t),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(t){return Fn.makeRotationFromQuaternion(t),this.applyMatrix4(Fn),this}rotateX(t){return Fn.makeRotationX(t),this.applyMatrix4(Fn),this}rotateY(t){return Fn.makeRotationY(t),this.applyMatrix4(Fn),this}rotateZ(t){return Fn.makeRotationZ(t),this.applyMatrix4(Fn),this}translate(t,e,n){return Fn.makeTranslation(t,e,n),this.applyMatrix4(Fn),this}scale(t,e,n){return Fn.makeScale(t,e,n),this.applyMatrix4(Fn),this}lookAt(t){return Ur.lookAt(t),Ur.updateMatrix(),this.applyMatrix4(Ur.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(cs).negate(),this.translate(cs.x,cs.y,cs.z),this}setFromPoints(t){const e=this.getAttribute("position");if(e===void 0){const n=[];for(let s=0,o=t.length;s<o;s++){const r=t[s];n.push(r.x,r.y,r.z||0)}this.setAttribute("position",new te(n,3))}else{const n=Math.min(t.length,e.count);for(let s=0;s<n;s++){const o=t[s];e.setXYZ(s,o.x,o.y,o.z||0)}t.length>e.count&&console.warn("THREE.BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),e.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new $i);const t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new C(-1/0,-1/0,-1/0),new C(1/0,1/0,1/0));return}if(t!==void 0){if(this.boundingBox.setFromBufferAttribute(t),e)for(let n=0,s=e.length;n<s;n++){const o=e[n];Pn.setFromBufferAttribute(o),this.morphTargetsRelative?(je.addVectors(this.boundingBox.min,Pn.min),this.boundingBox.expandByPoint(je),je.addVectors(this.boundingBox.max,Pn.max),this.boundingBox.expandByPoint(je)):(this.boundingBox.expandByPoint(Pn.min),this.boundingBox.expandByPoint(Pn.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new Is);const t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new C,1/0);return}if(t){const n=this.boundingSphere.center;if(Pn.setFromBufferAttribute(t),e)for(let o=0,r=e.length;o<r;o++){const a=e[o];Hs.setFromBufferAttribute(a),this.morphTargetsRelative?(je.addVectors(Pn.min,Hs.min),Pn.expandByPoint(je),je.addVectors(Pn.max,Hs.max),Pn.expandByPoint(je)):(Pn.expandByPoint(Hs.min),Pn.expandByPoint(Hs.max))}Pn.getCenter(n);let s=0;for(let o=0,r=t.count;o<r;o++)je.fromBufferAttribute(t,o),s=Math.max(s,n.distanceToSquared(je));if(e)for(let o=0,r=e.length;o<r;o++){const a=e[o],c=this.morphTargetsRelative;for(let u=0,l=a.count;u<l;u++)je.fromBufferAttribute(a,u),c&&(cs.fromBufferAttribute(t,u),je.add(cs)),s=Math.max(s,n.distanceToSquared(je))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){const t=this.index,e=this.attributes;if(t===null||e.position===void 0||e.normal===void 0||e.uv===void 0){console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}const n=e.position,s=e.normal,o=e.uv;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new Le(new Float32Array(4*n.count),4));const r=this.getAttribute("tangent"),a=[],c=[];for(let R=0;R<n.count;R++)a[R]=new C,c[R]=new C;const u=new C,l=new C,d=new C,f=new Nt,h=new Nt,g=new Nt,v=new C,m=new C;function p(R,E,y){u.fromBufferAttribute(n,R),l.fromBufferAttribute(n,E),d.fromBufferAttribute(n,y),f.fromBufferAttribute(o,R),h.fromBufferAttribute(o,E),g.fromBufferAttribute(o,y),l.sub(u),d.sub(u),h.sub(f),g.sub(f);const w=1/(h.x*g.y-g.x*h.y);isFinite(w)&&(v.copy(l).multiplyScalar(g.y).addScaledVector(d,-h.y).multiplyScalar(w),m.copy(d).multiplyScalar(h.x).addScaledVector(l,-g.x).multiplyScalar(w),a[R].add(v),a[E].add(v),a[y].add(v),c[R].add(m),c[E].add(m),c[y].add(m))}let _=this.groups;_.length===0&&(_=[{start:0,count:t.count}]);for(let R=0,E=_.length;R<E;++R){const y=_[R],w=y.start,I=y.count;for(let L=w,k=w+I;L<k;L+=3)p(t.getX(L+0),t.getX(L+1),t.getX(L+2))}const M=new C,x=new C,T=new C,S=new C;function b(R){T.fromBufferAttribute(s,R),S.copy(T);const E=a[R];M.copy(E),M.sub(T.multiplyScalar(T.dot(E))).normalize(),x.crossVectors(S,E);const w=x.dot(c[R])<0?-1:1;r.setXYZW(R,M.x,M.y,M.z,w)}for(let R=0,E=_.length;R<E;++R){const y=_[R],w=y.start,I=y.count;for(let L=w,k=w+I;L<k;L+=3)b(t.getX(L+0)),b(t.getX(L+1)),b(t.getX(L+2))}}computeVertexNormals(){const t=this.index,e=this.getAttribute("position");if(e!==void 0){let n=this.getAttribute("normal");if(n===void 0)n=new Le(new Float32Array(e.count*3),3),this.setAttribute("normal",n);else for(let f=0,h=n.count;f<h;f++)n.setXYZ(f,0,0,0);const s=new C,o=new C,r=new C,a=new C,c=new C,u=new C,l=new C,d=new C;if(t)for(let f=0,h=t.count;f<h;f+=3){const g=t.getX(f+0),v=t.getX(f+1),m=t.getX(f+2);s.fromBufferAttribute(e,g),o.fromBufferAttribute(e,v),r.fromBufferAttribute(e,m),l.subVectors(r,o),d.subVectors(s,o),l.cross(d),a.fromBufferAttribute(n,g),c.fromBufferAttribute(n,v),u.fromBufferAttribute(n,m),a.add(l),c.add(l),u.add(l),n.setXYZ(g,a.x,a.y,a.z),n.setXYZ(v,c.x,c.y,c.z),n.setXYZ(m,u.x,u.y,u.z)}else for(let f=0,h=e.count;f<h;f+=3)s.fromBufferAttribute(e,f+0),o.fromBufferAttribute(e,f+1),r.fromBufferAttribute(e,f+2),l.subVectors(r,o),d.subVectors(s,o),l.cross(d),n.setXYZ(f+0,l.x,l.y,l.z),n.setXYZ(f+1,l.x,l.y,l.z),n.setXYZ(f+2,l.x,l.y,l.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){const t=this.attributes.normal;for(let e=0,n=t.count;e<n;e++)je.fromBufferAttribute(t,e),je.normalize(),t.setXYZ(e,je.x,je.y,je.z)}toNonIndexed(){function t(a,c){const u=a.array,l=a.itemSize,d=a.normalized,f=new u.constructor(c.length*l);let h=0,g=0;for(let v=0,m=c.length;v<m;v++){a.isInterleavedBufferAttribute?h=c[v]*a.data.stride+a.offset:h=c[v]*l;for(let p=0;p<l;p++)f[g++]=u[h++]}return new Le(f,l,d)}if(this.index===null)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;const e=new xe,n=this.index.array,s=this.attributes;for(const a in s){const c=s[a],u=t(c,n);e.setAttribute(a,u)}const o=this.morphAttributes;for(const a in o){const c=[],u=o[a];for(let l=0,d=u.length;l<d;l++){const f=u[l],h=t(f,n);c.push(h)}e.morphAttributes[a]=c}e.morphTargetsRelative=this.morphTargetsRelative;const r=this.groups;for(let a=0,c=r.length;a<c;a++){const u=r[a];e.addGroup(u.start,u.count,u.materialIndex)}return e}toJSON(){const t={metadata:{version:4.6,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(t.uuid=this.uuid,t.type=this.type,this.name!==""&&(t.name=this.name),Object.keys(this.userData).length>0&&(t.userData=this.userData),this.parameters!==void 0){const c=this.parameters;for(const u in c)c[u]!==void 0&&(t[u]=c[u]);return t}t.data={attributes:{}};const e=this.index;e!==null&&(t.data.index={type:e.array.constructor.name,array:Array.prototype.slice.call(e.array)});const n=this.attributes;for(const c in n){const u=n[c];t.data.attributes[c]=u.toJSON(t.data)}const s={};let o=!1;for(const c in this.morphAttributes){const u=this.morphAttributes[c],l=[];for(let d=0,f=u.length;d<f;d++){const h=u[d];l.push(h.toJSON(t.data))}l.length>0&&(s[c]=l,o=!0)}o&&(t.data.morphAttributes=s,t.data.morphTargetsRelative=this.morphTargetsRelative);const r=this.groups;r.length>0&&(t.data.groups=JSON.parse(JSON.stringify(r)));const a=this.boundingSphere;return a!==null&&(t.data.boundingSphere={center:a.center.toArray(),radius:a.radius}),t}clone(){return new this.constructor().copy(this)}copy(t){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;const e={};this.name=t.name;const n=t.index;n!==null&&this.setIndex(n.clone(e));const s=t.attributes;for(const u in s){const l=s[u];this.setAttribute(u,l.clone(e))}const o=t.morphAttributes;for(const u in o){const l=[],d=o[u];for(let f=0,h=d.length;f<h;f++)l.push(d[f].clone(e));this.morphAttributes[u]=l}this.morphTargetsRelative=t.morphTargetsRelative;const r=t.groups;for(let u=0,l=r.length;u<l;u++){const d=r[u];this.addGroup(d.start,d.count,d.materialIndex)}const a=t.boundingBox;a!==null&&(this.boundingBox=a.clone());const c=t.boundingSphere;return c!==null&&(this.boundingSphere=c.clone()),this.drawRange.start=t.drawRange.start,this.drawRange.count=t.drawRange.count,this.userData=t.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}}const zc=new Xt,Ii=new lc,_o=new Is,Hc=new C,Mo=new C,yo=new C,So=new C,Fr=new C,wo=new C,Gc=new C,bo=new C;class it extends Ae{constructor(t=new xe,e=new gi){super(),this.isMesh=!0,this.type="Mesh",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=t.morphTargetInfluences.slice()),t.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary)),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}updateMorphTargets(){const e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){const s=e[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let o=0,r=s.length;o<r;o++){const a=s[o].name||String(o);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=o}}}}getVertexPosition(t,e){const n=this.geometry,s=n.attributes.position,o=n.morphAttributes.position,r=n.morphTargetsRelative;e.fromBufferAttribute(s,t);const a=this.morphTargetInfluences;if(o&&a){wo.set(0,0,0);for(let c=0,u=o.length;c<u;c++){const l=a[c],d=o[c];l!==0&&(Fr.fromBufferAttribute(d,t),r?wo.addScaledVector(Fr,l):wo.addScaledVector(Fr.sub(e),l))}e.add(wo)}return e}raycast(t,e){const n=this.geometry,s=this.material,o=this.matrixWorld;s!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),_o.copy(n.boundingSphere),_o.applyMatrix4(o),Ii.copy(t.ray).recast(t.near),!(_o.containsPoint(Ii.origin)===!1&&(Ii.intersectSphere(_o,Hc)===null||Ii.origin.distanceToSquared(Hc)>(t.far-t.near)**2))&&(zc.copy(o).invert(),Ii.copy(t.ray).applyMatrix4(zc),!(n.boundingBox!==null&&Ii.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(t,e,Ii)))}_computeIntersections(t,e,n){let s;const o=this.geometry,r=this.material,a=o.index,c=o.attributes.position,u=o.attributes.uv,l=o.attributes.uv1,d=o.attributes.normal,f=o.groups,h=o.drawRange;if(a!==null)if(Array.isArray(r))for(let g=0,v=f.length;g<v;g++){const m=f[g],p=r[m.materialIndex],_=Math.max(m.start,h.start),M=Math.min(a.count,Math.min(m.start+m.count,h.start+h.count));for(let x=_,T=M;x<T;x+=3){const S=a.getX(x),b=a.getX(x+1),R=a.getX(x+2);s=Eo(this,p,t,n,u,l,d,S,b,R),s&&(s.faceIndex=Math.floor(x/3),s.face.materialIndex=m.materialIndex,e.push(s))}}else{const g=Math.max(0,h.start),v=Math.min(a.count,h.start+h.count);for(let m=g,p=v;m<p;m+=3){const _=a.getX(m),M=a.getX(m+1),x=a.getX(m+2);s=Eo(this,r,t,n,u,l,d,_,M,x),s&&(s.faceIndex=Math.floor(m/3),e.push(s))}}else if(c!==void 0)if(Array.isArray(r))for(let g=0,v=f.length;g<v;g++){const m=f[g],p=r[m.materialIndex],_=Math.max(m.start,h.start),M=Math.min(c.count,Math.min(m.start+m.count,h.start+h.count));for(let x=_,T=M;x<T;x+=3){const S=x,b=x+1,R=x+2;s=Eo(this,p,t,n,u,l,d,S,b,R),s&&(s.faceIndex=Math.floor(x/3),s.face.materialIndex=m.materialIndex,e.push(s))}}else{const g=Math.max(0,h.start),v=Math.min(c.count,h.start+h.count);for(let m=g,p=v;m<p;m+=3){const _=m,M=m+1,x=m+2;s=Eo(this,r,t,n,u,l,d,_,M,x),s&&(s.faceIndex=Math.floor(m/3),e.push(s))}}}}function lf(i,t,e,n,s,o,r,a){let c;if(t.side===dn?c=n.intersectTriangle(r,o,s,!0,a):c=n.intersectTriangle(s,o,r,t.side===vi,a),c===null)return null;bo.copy(a),bo.applyMatrix4(i.matrixWorld);const u=e.ray.origin.distanceTo(bo);return u<e.near||u>e.far?null:{distance:u,point:bo.clone(),object:i}}function Eo(i,t,e,n,s,o,r,a,c,u){i.getVertexPosition(a,Mo),i.getVertexPosition(c,yo),i.getVertexPosition(u,So);const l=lf(i,t,e,n,Mo,yo,So,Gc);if(l){const d=new C;kn.getBarycoord(Gc,Mo,yo,So,d),s&&(l.uv=kn.getInterpolatedAttribute(s,a,c,u,d,new Nt)),o&&(l.uv1=kn.getInterpolatedAttribute(o,a,c,u,d,new Nt)),r&&(l.normal=kn.getInterpolatedAttribute(r,a,c,u,d,new C),l.normal.dot(n.direction)>0&&l.normal.multiplyScalar(-1));const f={a,b:c,c:u,normal:new C,materialIndex:0};kn.getNormal(Mo,yo,So,f.normal),l.face=f,l.barycoord=d}return l}class Ot extends xe{constructor(t=1,e=1,n=1,s=1,o=1,r=1){super(),this.type="BoxGeometry",this.parameters={width:t,height:e,depth:n,widthSegments:s,heightSegments:o,depthSegments:r};const a=this;s=Math.floor(s),o=Math.floor(o),r=Math.floor(r);const c=[],u=[],l=[],d=[];let f=0,h=0;g("z","y","x",-1,-1,n,e,t,r,o,0),g("z","y","x",1,-1,n,e,-t,r,o,1),g("x","z","y",1,1,t,n,e,s,r,2),g("x","z","y",1,-1,t,n,-e,s,r,3),g("x","y","z",1,-1,t,e,n,s,o,4),g("x","y","z",-1,-1,t,e,-n,s,o,5),this.setIndex(c),this.setAttribute("position",new te(u,3)),this.setAttribute("normal",new te(l,3)),this.setAttribute("uv",new te(d,2));function g(v,m,p,_,M,x,T,S,b,R,E){const y=x/b,w=T/R,I=x/2,L=T/2,k=S/2,q=b+1,H=R+1;let G=0,F=0;const X=new C;for(let W=0;W<H;W++){const tt=W*w-L;for(let K=0;K<q;K++){const st=K*y-I;X[v]=st*_,X[m]=tt*M,X[p]=k,u.push(X.x,X.y,X.z),X[v]=0,X[m]=0,X[p]=S>0?1:-1,l.push(X.x,X.y,X.z),d.push(K/b),d.push(1-W/R),G+=1}}for(let W=0;W<R;W++)for(let tt=0;tt<b;tt++){const K=f+tt+q*W,st=f+tt+q*(W+1),A=f+(tt+1)+q*(W+1),O=f+(tt+1)+q*W;c.push(K,st,O),c.push(st,A,O),F+=6}a.addGroup(h,F,E),h+=F,f+=G}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new Ot(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}}function Ps(i){const t={};for(const e in i){t[e]={};for(const n in i[e]){const s=i[e][n];s&&(s.isColor||s.isMatrix3||s.isMatrix4||s.isVector2||s.isVector3||s.isVector4||s.isTexture||s.isQuaternion)?s.isRenderTargetTexture?(console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),t[e][n]=null):t[e][n]=s.clone():Array.isArray(s)?t[e][n]=s.slice():t[e][n]=s}}return t}function xn(i){const t={};for(let e=0;e<i.length;e++){const n=Ps(i[e]);for(const s in n)t[s]=n[s]}return t}function uf(i){const t=[];for(let e=0;e<i.length;e++)t.push(i[e].clone());return t}function mu(i){const t=i.getRenderTarget();return t===null?i.outputColorSpace:t.isXRRenderTarget===!0?t.texture.colorSpace:Me.workingColorSpace}const df={clone:Ps,merge:xn};var ff=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,hf=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`;class ln extends Ci{constructor(t){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=ff,this.fragmentShader=hf,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,t!==void 0&&this.setValues(t)}copy(t){return super.copy(t),this.fragmentShader=t.fragmentShader,this.vertexShader=t.vertexShader,this.uniforms=Ps(t.uniforms),this.uniformsGroups=uf(t.uniformsGroups),this.defines=Object.assign({},t.defines),this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.fog=t.fog,this.lights=t.lights,this.clipping=t.clipping,this.extensions=Object.assign({},t.extensions),this.glslVersion=t.glslVersion,this}toJSON(t){const e=super.toJSON(t);e.glslVersion=this.glslVersion,e.uniforms={};for(const s in this.uniforms){const r=this.uniforms[s].value;r&&r.isTexture?e.uniforms[s]={type:"t",value:r.toJSON(t).uuid}:r&&r.isColor?e.uniforms[s]={type:"c",value:r.getHex()}:r&&r.isVector2?e.uniforms[s]={type:"v2",value:r.toArray()}:r&&r.isVector3?e.uniforms[s]={type:"v3",value:r.toArray()}:r&&r.isVector4?e.uniforms[s]={type:"v4",value:r.toArray()}:r&&r.isMatrix3?e.uniforms[s]={type:"m3",value:r.toArray()}:r&&r.isMatrix4?e.uniforms[s]={type:"m4",value:r.toArray()}:e.uniforms[s]={value:r}}Object.keys(this.defines).length>0&&(e.defines=this.defines),e.vertexShader=this.vertexShader,e.fragmentShader=this.fragmentShader,e.lights=this.lights,e.clipping=this.clipping;const n={};for(const s in this.extensions)this.extensions[s]===!0&&(n[s]=!0);return Object.keys(n).length>0&&(e.extensions=n),e}}class gu extends Ae{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new Xt,this.projectionMatrix=new Xt,this.projectionMatrixInverse=new Xt,this.coordinateSystem=ti}copy(t,e){return super.copy(t,e),this.matrixWorldInverse.copy(t.matrixWorldInverse),this.projectionMatrix.copy(t.projectionMatrix),this.projectionMatrixInverse.copy(t.projectionMatrixInverse),this.coordinateSystem=t.coordinateSystem,this}getWorldDirection(t){return super.getWorldDirection(t).negate()}updateMatrixWorld(t){super.updateMatrixWorld(t),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(t,e){super.updateWorldMatrix(t,e),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}}const bi=new C,Vc=new Nt,Wc=new Nt;class _n extends gu{constructor(t=50,e=1,n=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=t,this.zoom=1,this.near=n,this.far=s,this.focus=10,this.aspect=e,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.fov=t.fov,this.zoom=t.zoom,this.near=t.near,this.far=t.far,this.focus=t.focus,this.aspect=t.aspect,this.view=t.view===null?null:Object.assign({},t.view),this.filmGauge=t.filmGauge,this.filmOffset=t.filmOffset,this}setFocalLength(t){const e=.5*this.getFilmHeight()/t;this.fov=Cs*2*Math.atan(e),this.updateProjectionMatrix()}getFocalLength(){const t=Math.tan(Qs*.5*this.fov);return .5*this.getFilmHeight()/t}getEffectiveFOV(){return Cs*2*Math.atan(Math.tan(Qs*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(t,e,n){bi.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),e.set(bi.x,bi.y).multiplyScalar(-t/bi.z),bi.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(bi.x,bi.y).multiplyScalar(-t/bi.z)}getViewSize(t,e){return this.getViewBounds(t,Vc,Wc),e.subVectors(Wc,Vc)}setViewOffset(t,e,n,s,o,r){this.aspect=t/e,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=s,this.view.width=o,this.view.height=r,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const t=this.near;let e=t*Math.tan(Qs*.5*this.fov)/this.zoom,n=2*e,s=this.aspect*n,o=-.5*s;const r=this.view;if(this.view!==null&&this.view.enabled){const c=r.fullWidth,u=r.fullHeight;o+=r.offsetX*s/c,e-=r.offsetY*n/u,s*=r.width/c,n*=r.height/u}const a=this.filmOffset;a!==0&&(o+=t*a/this.getFilmWidth()),this.projectionMatrix.makePerspective(o,o+s,e,e-n,t,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){const e=super.toJSON(t);return e.object.fov=this.fov,e.object.zoom=this.zoom,e.object.near=this.near,e.object.far=this.far,e.object.focus=this.focus,e.object.aspect=this.aspect,this.view!==null&&(e.object.view=Object.assign({},this.view)),e.object.filmGauge=this.filmGauge,e.object.filmOffset=this.filmOffset,e}}const ls=-90,us=1;class er extends Ae{constructor(t,e,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;const s=new _n(ls,us,t,e);s.layers=this.layers,this.add(s);const o=new _n(ls,us,t,e);o.layers=this.layers,this.add(o);const r=new _n(ls,us,t,e);r.layers=this.layers,this.add(r);const a=new _n(ls,us,t,e);a.layers=this.layers,this.add(a);const c=new _n(ls,us,t,e);c.layers=this.layers,this.add(c);const u=new _n(ls,us,t,e);u.layers=this.layers,this.add(u)}updateCoordinateSystem(){const t=this.coordinateSystem,e=this.children.concat(),[n,s,o,r,a,c]=e;for(const u of e)this.remove(u);if(t===ti)n.up.set(0,1,0),n.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),o.up.set(0,0,-1),o.lookAt(0,1,0),r.up.set(0,0,1),r.lookAt(0,-1,0),a.up.set(0,1,0),a.lookAt(0,0,1),c.up.set(0,1,0),c.lookAt(0,0,-1);else if(t===Qo)n.up.set(0,-1,0),n.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),o.up.set(0,0,1),o.lookAt(0,1,0),r.up.set(0,0,-1),r.lookAt(0,-1,0),a.up.set(0,-1,0),a.lookAt(0,0,1),c.up.set(0,-1,0),c.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+t);for(const u of e)this.add(u),u.updateMatrixWorld()}update(t,e){this.parent===null&&this.updateMatrixWorld();const{renderTarget:n,activeMipmapLevel:s}=this;this.coordinateSystem!==t.coordinateSystem&&(this.coordinateSystem=t.coordinateSystem,this.updateCoordinateSystem());const[o,r,a,c,u,l]=this.children,d=t.getRenderTarget(),f=t.getActiveCubeFace(),h=t.getActiveMipmapLevel(),g=t.xr.enabled;t.xr.enabled=!1;const v=n.texture.generateMipmaps;n.texture.generateMipmaps=!1,t.setRenderTarget(n,0,s),t.render(e,o),t.setRenderTarget(n,1,s),t.render(e,r),t.setRenderTarget(n,2,s),t.render(e,a),t.setRenderTarget(n,3,s),t.render(e,c),t.setRenderTarget(n,4,s),t.render(e,u),n.texture.generateMipmaps=v,t.setRenderTarget(n,5,s),t.render(e,l),t.setRenderTarget(d,f,h),t.xr.enabled=g,n.texture.needsPMREMUpdate=!0}}class vu extends fn{constructor(t,e,n,s,o,r,a,c,u,l){t=t!==void 0?t:[],e=e!==void 0?e:Es,super(t,e,n,s,o,r,a,c,u,l),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(t){this.image=t}}class nr extends ni{constructor(t=1,e={}){super(t,t,e),this.isWebGLCubeRenderTarget=!0;const n={width:t,height:t,depth:1},s=[n,n,n,n,n,n];this.texture=new vu(s,e.mapping,e.wrapS,e.wrapT,e.magFilter,e.minFilter,e.format,e.type,e.anisotropy,e.colorSpace),this.texture.isRenderTargetTexture=!0,this.texture.generateMipmaps=e.generateMipmaps!==void 0?e.generateMipmaps:!1,this.texture.minFilter=e.minFilter!==void 0?e.minFilter:Oe}fromEquirectangularTexture(t,e){this.texture.type=e.type,this.texture.colorSpace=e.colorSpace,this.texture.generateMipmaps=e.generateMipmaps,this.texture.minFilter=e.minFilter,this.texture.magFilter=e.magFilter;const n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},s=new Ot(5,5,5),o=new ln({name:"CubemapFromEquirect",uniforms:Ps(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:dn,blending:Ai});o.uniforms.tEquirect.value=e;const r=new it(s,o),a=e.minFilter;return e.minFilter===fi&&(e.minFilter=Oe),new er(1,10,this).update(t,r),e.minFilter=a,r.geometry.dispose(),r.material.dispose(),this}clear(t,e,n,s){const o=t.getRenderTarget();for(let r=0;r<6;r++)t.setRenderTarget(this,r),t.clear(e,n,s);t.setRenderTarget(o)}}class ue extends Ae{constructor(){super(),this.isGroup=!0,this.type="Group"}}const pf={type:"move"};class Br{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new ue,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new ue,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new C,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new C),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new ue,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new C,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new C),this._grip}dispatchEvent(t){return this._targetRay!==null&&this._targetRay.dispatchEvent(t),this._grip!==null&&this._grip.dispatchEvent(t),this._hand!==null&&this._hand.dispatchEvent(t),this}connect(t){if(t&&t.hand){const e=this._hand;if(e)for(const n of t.hand.values())this._getHandJoint(e,n)}return this.dispatchEvent({type:"connected",data:t}),this}disconnect(t){return this.dispatchEvent({type:"disconnected",data:t}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(t,e,n){let s=null,o=null,r=null;const a=this._targetRay,c=this._grip,u=this._hand;if(t&&e.session.visibilityState!=="visible-blurred"){if(u&&t.hand){r=!0;for(const v of t.hand.values()){const m=e.getJointPose(v,n),p=this._getHandJoint(u,v);m!==null&&(p.matrix.fromArray(m.transform.matrix),p.matrix.decompose(p.position,p.rotation,p.scale),p.matrixWorldNeedsUpdate=!0,p.jointRadius=m.radius),p.visible=m!==null}const l=u.joints["index-finger-tip"],d=u.joints["thumb-tip"],f=l.position.distanceTo(d.position),h=.02,g=.005;u.inputState.pinching&&f>h+g?(u.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:t.handedness,target:this})):!u.inputState.pinching&&f<=h-g&&(u.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:t.handedness,target:this}))}else c!==null&&t.gripSpace&&(o=e.getPose(t.gripSpace,n),o!==null&&(c.matrix.fromArray(o.transform.matrix),c.matrix.decompose(c.position,c.rotation,c.scale),c.matrixWorldNeedsUpdate=!0,o.linearVelocity?(c.hasLinearVelocity=!0,c.linearVelocity.copy(o.linearVelocity)):c.hasLinearVelocity=!1,o.angularVelocity?(c.hasAngularVelocity=!0,c.angularVelocity.copy(o.angularVelocity)):c.hasAngularVelocity=!1));a!==null&&(s=e.getPose(t.targetRaySpace,n),s===null&&o!==null&&(s=o),s!==null&&(a.matrix.fromArray(s.transform.matrix),a.matrix.decompose(a.position,a.rotation,a.scale),a.matrixWorldNeedsUpdate=!0,s.linearVelocity?(a.hasLinearVelocity=!0,a.linearVelocity.copy(s.linearVelocity)):a.hasLinearVelocity=!1,s.angularVelocity?(a.hasAngularVelocity=!0,a.angularVelocity.copy(s.angularVelocity)):a.hasAngularVelocity=!1,this.dispatchEvent(pf)))}return a!==null&&(a.visible=s!==null),c!==null&&(c.visible=o!==null),u!==null&&(u.visible=r!==null),this}_getHandJoint(t,e){if(t.joints[e.jointName]===void 0){const n=new ue;n.matrixAutoUpdate=!1,n.visible=!1,t.joints[e.jointName]=n,t.add(n)}return t.joints[e.jointName]}}class dc{constructor(t,e=25e-5){this.isFogExp2=!0,this.name="",this.color=new Kt(t),this.density=e}clone(){return new dc(this.color,this.density)}toJSON(){return{type:"FogExp2",name:this.name,color:this.color.getHex(),density:this.density}}}class ir extends Ae{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new ke,this.environmentIntensity=1,this.environmentRotation=new ke,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(t,e){return super.copy(t,e),t.background!==null&&(this.background=t.background.clone()),t.environment!==null&&(this.environment=t.environment.clone()),t.fog!==null&&(this.fog=t.fog.clone()),this.backgroundBlurriness=t.backgroundBlurriness,this.backgroundIntensity=t.backgroundIntensity,this.backgroundRotation.copy(t.backgroundRotation),this.environmentIntensity=t.environmentIntensity,this.environmentRotation.copy(t.environmentRotation),t.overrideMaterial!==null&&(this.overrideMaterial=t.overrideMaterial.clone()),this.matrixAutoUpdate=t.matrixAutoUpdate,this}toJSON(t){const e=super.toJSON(t);return this.fog!==null&&(e.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(e.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(e.object.backgroundIntensity=this.backgroundIntensity),e.object.backgroundRotation=this.backgroundRotation.toArray(),this.environmentIntensity!==1&&(e.object.environmentIntensity=this.environmentIntensity),e.object.environmentRotation=this.environmentRotation.toArray(),e}}class mf{constructor(t,e){this.isInterleavedBuffer=!0,this.array=t,this.stride=e,this.count=t!==void 0?t.length/e:0,this.usage=za,this.updateRanges=[],this.version=0,this.uuid=hi()}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.array=new t.array.constructor(t.array),this.count=t.count,this.stride=t.stride,this.usage=t.usage,this}copyAt(t,e,n){t*=this.stride,n*=e.stride;for(let s=0,o=this.stride;s<o;s++)this.array[t+s]=e.array[n+s];return this}set(t,e=0){return this.array.set(t,e),this}clone(t){t.arrayBuffers===void 0&&(t.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=hi()),t.arrayBuffers[this.array.buffer._uuid]===void 0&&(t.arrayBuffers[this.array.buffer._uuid]=this.array.slice(0).buffer);const e=new this.array.constructor(t.arrayBuffers[this.array.buffer._uuid]),n=new this.constructor(e,this.stride);return n.setUsage(this.usage),n}onUpload(t){return this.onUploadCallback=t,this}toJSON(t){return t.arrayBuffers===void 0&&(t.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=hi()),t.arrayBuffers[this.array.buffer._uuid]===void 0&&(t.arrayBuffers[this.array.buffer._uuid]=Array.from(new Uint32Array(this.array.buffer))),{uuid:this.uuid,buffer:this.array.buffer._uuid,type:this.array.constructor.name,stride:this.stride}}}const vn=new C;class sr{constructor(t,e,n,s=!1){this.isInterleavedBufferAttribute=!0,this.name="",this.data=t,this.itemSize=e,this.offset=n,this.normalized=s}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(t){this.data.needsUpdate=t}applyMatrix4(t){for(let e=0,n=this.data.count;e<n;e++)vn.fromBufferAttribute(this,e),vn.applyMatrix4(t),this.setXYZ(e,vn.x,vn.y,vn.z);return this}applyNormalMatrix(t){for(let e=0,n=this.count;e<n;e++)vn.fromBufferAttribute(this,e),vn.applyNormalMatrix(t),this.setXYZ(e,vn.x,vn.y,vn.z);return this}transformDirection(t){for(let e=0,n=this.count;e<n;e++)vn.fromBufferAttribute(this,e),vn.transformDirection(t),this.setXYZ(e,vn.x,vn.y,vn.z);return this}getComponent(t,e){let n=this.array[t*this.data.stride+this.offset+e];return this.normalized&&(n=qn(n,this.array)),n}setComponent(t,e,n){return this.normalized&&(n=Ee(n,this.array)),this.data.array[t*this.data.stride+this.offset+e]=n,this}setX(t,e){return this.normalized&&(e=Ee(e,this.array)),this.data.array[t*this.data.stride+this.offset]=e,this}setY(t,e){return this.normalized&&(e=Ee(e,this.array)),this.data.array[t*this.data.stride+this.offset+1]=e,this}setZ(t,e){return this.normalized&&(e=Ee(e,this.array)),this.data.array[t*this.data.stride+this.offset+2]=e,this}setW(t,e){return this.normalized&&(e=Ee(e,this.array)),this.data.array[t*this.data.stride+this.offset+3]=e,this}getX(t){let e=this.data.array[t*this.data.stride+this.offset];return this.normalized&&(e=qn(e,this.array)),e}getY(t){let e=this.data.array[t*this.data.stride+this.offset+1];return this.normalized&&(e=qn(e,this.array)),e}getZ(t){let e=this.data.array[t*this.data.stride+this.offset+2];return this.normalized&&(e=qn(e,this.array)),e}getW(t){let e=this.data.array[t*this.data.stride+this.offset+3];return this.normalized&&(e=qn(e,this.array)),e}setXY(t,e,n){return t=t*this.data.stride+this.offset,this.normalized&&(e=Ee(e,this.array),n=Ee(n,this.array)),this.data.array[t+0]=e,this.data.array[t+1]=n,this}setXYZ(t,e,n,s){return t=t*this.data.stride+this.offset,this.normalized&&(e=Ee(e,this.array),n=Ee(n,this.array),s=Ee(s,this.array)),this.data.array[t+0]=e,this.data.array[t+1]=n,this.data.array[t+2]=s,this}setXYZW(t,e,n,s,o){return t=t*this.data.stride+this.offset,this.normalized&&(e=Ee(e,this.array),n=Ee(n,this.array),s=Ee(s,this.array),o=Ee(o,this.array)),this.data.array[t+0]=e,this.data.array[t+1]=n,this.data.array[t+2]=s,this.data.array[t+3]=o,this}clone(t){if(t===void 0){console.log("THREE.InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.");const e=[];for(let n=0;n<this.count;n++){const s=n*this.data.stride+this.offset;for(let o=0;o<this.itemSize;o++)e.push(this.data.array[s+o])}return new Le(new this.array.constructor(e),this.itemSize,this.normalized)}else return t.interleavedBuffers===void 0&&(t.interleavedBuffers={}),t.interleavedBuffers[this.data.uuid]===void 0&&(t.interleavedBuffers[this.data.uuid]=this.data.clone(t)),new sr(t.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}toJSON(t){if(t===void 0){console.log("THREE.InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.");const e=[];for(let n=0;n<this.count;n++){const s=n*this.data.stride+this.offset;for(let o=0;o<this.itemSize;o++)e.push(this.data.array[s+o])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:e,normalized:this.normalized}}else return t.interleavedBuffers===void 0&&(t.interleavedBuffers={}),t.interleavedBuffers[this.data.uuid]===void 0&&(t.interleavedBuffers[this.data.uuid]=this.data.toJSON(t)),{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}}class xu extends Ci{constructor(t){super(),this.isSpriteMaterial=!0,this.type="SpriteMaterial",this.color=new Kt(16777215),this.map=null,this.alphaMap=null,this.rotation=0,this.sizeAttenuation=!0,this.transparent=!0,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.alphaMap=t.alphaMap,this.rotation=t.rotation,this.sizeAttenuation=t.sizeAttenuation,this.fog=t.fog,this}}let ds;const Gs=new C,fs=new C,hs=new C,ps=new Nt,Vs=new Nt,_u=new Xt,To=new C,Ws=new C,Ao=new C,Xc=new Nt,Or=new Nt,qc=new Nt;class gf extends Ae{constructor(t=new xu){if(super(),this.isSprite=!0,this.type="Sprite",ds===void 0){ds=new xe;const e=new Float32Array([-.5,-.5,0,0,0,.5,-.5,0,1,0,.5,.5,0,1,1,-.5,.5,0,0,1]),n=new mf(e,5);ds.setIndex([0,1,2,0,2,3]),ds.setAttribute("position",new sr(n,3,0,!1)),ds.setAttribute("uv",new sr(n,2,3,!1))}this.geometry=ds,this.material=t,this.center=new Nt(.5,.5)}raycast(t,e){t.camera===null&&console.error('THREE.Sprite: "Raycaster.camera" needs to be set in order to raycast against sprites.'),fs.setFromMatrixScale(this.matrixWorld),_u.copy(t.camera.matrixWorld),this.modelViewMatrix.multiplyMatrices(t.camera.matrixWorldInverse,this.matrixWorld),hs.setFromMatrixPosition(this.modelViewMatrix),t.camera.isPerspectiveCamera&&this.material.sizeAttenuation===!1&&fs.multiplyScalar(-hs.z);const n=this.material.rotation;let s,o;n!==0&&(o=Math.cos(n),s=Math.sin(n));const r=this.center;Ro(To.set(-.5,-.5,0),hs,r,fs,s,o),Ro(Ws.set(.5,-.5,0),hs,r,fs,s,o),Ro(Ao.set(.5,.5,0),hs,r,fs,s,o),Xc.set(0,0),Or.set(1,0),qc.set(1,1);let a=t.ray.intersectTriangle(To,Ws,Ao,!1,Gs);if(a===null&&(Ro(Ws.set(-.5,.5,0),hs,r,fs,s,o),Or.set(0,1),a=t.ray.intersectTriangle(To,Ao,Ws,!1,Gs),a===null))return;const c=t.ray.origin.distanceTo(Gs);c<t.near||c>t.far||e.push({distance:c,point:Gs.clone(),uv:kn.getInterpolation(Gs,To,Ws,Ao,Xc,Or,qc,new Nt),face:null,object:this})}copy(t,e){return super.copy(t,e),t.center!==void 0&&this.center.copy(t.center),this.material=t.material,this}}function Ro(i,t,e,n,s,o){ps.subVectors(i,e).addScalar(.5).multiply(n),s!==void 0?(Vs.x=o*ps.x-s*ps.y,Vs.y=s*ps.x+o*ps.y):Vs.copy(ps),i.copy(t),i.x+=Vs.x,i.y+=Vs.y,i.applyMatrix4(_u)}class vf extends fn{constructor(t=null,e=1,n=1,s,o,r,a,c,u=Mn,l=Mn,d,f){super(null,r,a,c,u,l,s,o,d,f),this.isDataTexture=!0,this.image={data:t,width:e,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}}class Yc extends Le{constructor(t,e,n,s=1){super(t,e,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=s}copy(t){return super.copy(t),this.meshPerAttribute=t.meshPerAttribute,this}toJSON(){const t=super.toJSON();return t.meshPerAttribute=this.meshPerAttribute,t.isInstancedBufferAttribute=!0,t}}const ms=new Xt,$c=new Xt,Co=[],Zc=new $i,xf=new Xt,Xs=new it,qs=new Is;class or extends it{constructor(t,e,n){super(t,e),this.isInstancedMesh=!0,this.instanceMatrix=new Yc(new Float32Array(n*16),16),this.instanceColor=null,this.morphTexture=null,this.count=n,this.boundingBox=null,this.boundingSphere=null;for(let s=0;s<n;s++)this.setMatrixAt(s,xf)}computeBoundingBox(){const t=this.geometry,e=this.count;this.boundingBox===null&&(this.boundingBox=new $i),t.boundingBox===null&&t.computeBoundingBox(),this.boundingBox.makeEmpty();for(let n=0;n<e;n++)this.getMatrixAt(n,ms),Zc.copy(t.boundingBox).applyMatrix4(ms),this.boundingBox.union(Zc)}computeBoundingSphere(){const t=this.geometry,e=this.count;this.boundingSphere===null&&(this.boundingSphere=new Is),t.boundingSphere===null&&t.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let n=0;n<e;n++)this.getMatrixAt(n,ms),qs.copy(t.boundingSphere).applyMatrix4(ms),this.boundingSphere.union(qs)}copy(t,e){return super.copy(t,e),this.instanceMatrix.copy(t.instanceMatrix),t.morphTexture!==null&&(this.morphTexture=t.morphTexture.clone()),t.instanceColor!==null&&(this.instanceColor=t.instanceColor.clone()),this.count=t.count,t.boundingBox!==null&&(this.boundingBox=t.boundingBox.clone()),t.boundingSphere!==null&&(this.boundingSphere=t.boundingSphere.clone()),this}getColorAt(t,e){e.fromArray(this.instanceColor.array,t*3)}getMatrixAt(t,e){e.fromArray(this.instanceMatrix.array,t*16)}getMorphAt(t,e){const n=e.morphTargetInfluences,s=this.morphTexture.source.data.data,o=n.length+1,r=t*o+1;for(let a=0;a<n.length;a++)n[a]=s[r+a]}raycast(t,e){const n=this.matrixWorld,s=this.count;if(Xs.geometry=this.geometry,Xs.material=this.material,Xs.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),qs.copy(this.boundingSphere),qs.applyMatrix4(n),t.ray.intersectsSphere(qs)!==!1))for(let o=0;o<s;o++){this.getMatrixAt(o,ms),$c.multiplyMatrices(n,ms),Xs.matrixWorld=$c,Xs.raycast(t,Co);for(let r=0,a=Co.length;r<a;r++){const c=Co[r];c.instanceId=o,c.object=this,e.push(c)}Co.length=0}}setColorAt(t,e){this.instanceColor===null&&(this.instanceColor=new Yc(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),e.toArray(this.instanceColor.array,t*3)}setMatrixAt(t,e){e.toArray(this.instanceMatrix.array,t*16)}setMorphAt(t,e){const n=e.morphTargetInfluences,s=n.length+1;this.morphTexture===null&&(this.morphTexture=new vf(new Float32Array(s*this.count),s,this.count,ec,Qn));const o=this.morphTexture.source.data.data;let r=0;for(let u=0;u<n.length;u++)r+=n[u];const a=this.geometry.morphTargetsRelative?1:1-r,c=s*t;o[c]=a,o.set(n,c+1)}updateMorphTargets(){}dispose(){this.dispatchEvent({type:"dispose"}),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null)}}const kr=new C,_f=new C,Mf=new de;class Ti{constructor(t=new C(1,0,0),e=0){this.isPlane=!0,this.normal=t,this.constant=e}set(t,e){return this.normal.copy(t),this.constant=e,this}setComponents(t,e,n,s){return this.normal.set(t,e,n),this.constant=s,this}setFromNormalAndCoplanarPoint(t,e){return this.normal.copy(t),this.constant=-e.dot(this.normal),this}setFromCoplanarPoints(t,e,n){const s=kr.subVectors(n,e).cross(_f.subVectors(t,e)).normalize();return this.setFromNormalAndCoplanarPoint(s,t),this}copy(t){return this.normal.copy(t.normal),this.constant=t.constant,this}normalize(){const t=1/this.normal.length();return this.normal.multiplyScalar(t),this.constant*=t,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(t){return this.normal.dot(t)+this.constant}distanceToSphere(t){return this.distanceToPoint(t.center)-t.radius}projectPoint(t,e){return e.copy(t).addScaledVector(this.normal,-this.distanceToPoint(t))}intersectLine(t,e){const n=t.delta(kr),s=this.normal.dot(n);if(s===0)return this.distanceToPoint(t.start)===0?e.copy(t.start):null;const o=-(t.start.dot(this.normal)+this.constant)/s;return o<0||o>1?null:e.copy(t.start).addScaledVector(n,o)}intersectsLine(t){const e=this.distanceToPoint(t.start),n=this.distanceToPoint(t.end);return e<0&&n>0||n<0&&e>0}intersectsBox(t){return t.intersectsPlane(this)}intersectsSphere(t){return t.intersectsPlane(this)}coplanarPoint(t){return t.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(t,e){const n=e||Mf.getNormalMatrix(t),s=this.coplanarPoint(kr).applyMatrix4(t),o=this.normal.applyMatrix3(n).normalize();return this.constant=-s.dot(o),this}translate(t){return this.constant-=t.dot(this.normal),this}equals(t){return t.normal.equals(this.normal)&&t.constant===this.constant}clone(){return new this.constructor().copy(this)}}const Ni=new Is,Po=new C;class fc{constructor(t=new Ti,e=new Ti,n=new Ti,s=new Ti,o=new Ti,r=new Ti){this.planes=[t,e,n,s,o,r]}set(t,e,n,s,o,r){const a=this.planes;return a[0].copy(t),a[1].copy(e),a[2].copy(n),a[3].copy(s),a[4].copy(o),a[5].copy(r),this}copy(t){const e=this.planes;for(let n=0;n<6;n++)e[n].copy(t.planes[n]);return this}setFromProjectionMatrix(t,e=ti){const n=this.planes,s=t.elements,o=s[0],r=s[1],a=s[2],c=s[3],u=s[4],l=s[5],d=s[6],f=s[7],h=s[8],g=s[9],v=s[10],m=s[11],p=s[12],_=s[13],M=s[14],x=s[15];if(n[0].setComponents(c-o,f-u,m-h,x-p).normalize(),n[1].setComponents(c+o,f+u,m+h,x+p).normalize(),n[2].setComponents(c+r,f+l,m+g,x+_).normalize(),n[3].setComponents(c-r,f-l,m-g,x-_).normalize(),n[4].setComponents(c-a,f-d,m-v,x-M).normalize(),e===ti)n[5].setComponents(c+a,f+d,m+v,x+M).normalize();else if(e===Qo)n[5].setComponents(a,d,v,M).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+e);return this}intersectsObject(t){if(t.boundingSphere!==void 0)t.boundingSphere===null&&t.computeBoundingSphere(),Ni.copy(t.boundingSphere).applyMatrix4(t.matrixWorld);else{const e=t.geometry;e.boundingSphere===null&&e.computeBoundingSphere(),Ni.copy(e.boundingSphere).applyMatrix4(t.matrixWorld)}return this.intersectsSphere(Ni)}intersectsSprite(t){return Ni.center.set(0,0,0),Ni.radius=.7071067811865476,Ni.applyMatrix4(t.matrixWorld),this.intersectsSphere(Ni)}intersectsSphere(t){const e=this.planes,n=t.center,s=-t.radius;for(let o=0;o<6;o++)if(e[o].distanceToPoint(n)<s)return!1;return!0}intersectsBox(t){const e=this.planes;for(let n=0;n<6;n++){const s=e[n];if(Po.x=s.normal.x>0?t.max.x:t.min.x,Po.y=s.normal.y>0?t.max.y:t.min.y,Po.z=s.normal.z>0?t.max.z:t.min.z,s.distanceToPoint(Po)<0)return!1}return!0}containsPoint(t){const e=this.planes;for(let n=0;n<6;n++)if(e[n].distanceToPoint(t)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}}class rr extends Ci{constructor(t){super(),this.isLineBasicMaterial=!0,this.type="LineBasicMaterial",this.color=new Kt(16777215),this.map=null,this.linewidth=1,this.linecap="round",this.linejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.linewidth=t.linewidth,this.linecap=t.linecap,this.linejoin=t.linejoin,this.fog=t.fog,this}}const ar=new C,cr=new C,Kc=new Xt,Ys=new lc,Lo=new Is,zr=new C,Jc=new C;class Ha extends Ae{constructor(t=new xe,e=new rr){super(),this.isLine=!0,this.type="Line",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}computeLineDistances(){const t=this.geometry;if(t.index===null){const e=t.attributes.position,n=[0];for(let s=1,o=e.count;s<o;s++)ar.fromBufferAttribute(e,s-1),cr.fromBufferAttribute(e,s),n[s]=n[s-1],n[s]+=ar.distanceTo(cr);t.setAttribute("lineDistance",new te(n,1))}else console.warn("THREE.Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}raycast(t,e){const n=this.geometry,s=this.matrixWorld,o=t.params.Line.threshold,r=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),Lo.copy(n.boundingSphere),Lo.applyMatrix4(s),Lo.radius+=o,t.ray.intersectsSphere(Lo)===!1)return;Kc.copy(s).invert(),Ys.copy(t.ray).applyMatrix4(Kc);const a=o/((this.scale.x+this.scale.y+this.scale.z)/3),c=a*a,u=this.isLineSegments?2:1,l=n.index,f=n.attributes.position;if(l!==null){const h=Math.max(0,r.start),g=Math.min(l.count,r.start+r.count);for(let v=h,m=g-1;v<m;v+=u){const p=l.getX(v),_=l.getX(v+1),M=Do(this,t,Ys,c,p,_,v);M&&e.push(M)}if(this.isLineLoop){const v=l.getX(g-1),m=l.getX(h),p=Do(this,t,Ys,c,v,m,g-1);p&&e.push(p)}}else{const h=Math.max(0,r.start),g=Math.min(f.count,r.start+r.count);for(let v=h,m=g-1;v<m;v+=u){const p=Do(this,t,Ys,c,v,v+1,v);p&&e.push(p)}if(this.isLineLoop){const v=Do(this,t,Ys,c,g-1,h,g-1);v&&e.push(v)}}}updateMorphTargets(){const e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){const s=e[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let o=0,r=s.length;o<r;o++){const a=s[o].name||String(o);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=o}}}}}function Do(i,t,e,n,s,o,r){const a=i.geometry.attributes.position;if(ar.fromBufferAttribute(a,s),cr.fromBufferAttribute(a,o),e.distanceSqToSegment(ar,cr,zr,Jc)>n)return;zr.applyMatrix4(i.matrixWorld);const u=t.ray.origin.distanceTo(zr);if(!(u<t.near||u>t.far))return{distance:u,point:Jc.clone().applyMatrix4(i.matrixWorld),index:r,face:null,faceIndex:null,barycoord:null,object:i}}class Ye extends fn{constructor(t,e,n,s,o,r,a,c,u){super(t,e,n,s,o,r,a,c,u),this.isCanvasTexture=!0,this.needsUpdate=!0}}class Mu extends fn{constructor(t,e,n,s,o,r,a,c,u,l=Ss){if(l!==Ss&&l!==Rs)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");n===void 0&&l===Ss&&(n=qi),n===void 0&&l===Rs&&(n=As),super(null,s,o,r,a,c,l,n,u),this.isDepthTexture=!0,this.image={width:t,height:e},this.magFilter=a!==void 0?a:Mn,this.minFilter=c!==void 0?c:Mn,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(t){return super.copy(t),this.source=new cc(Object.assign({},t.image)),this.compareFunction=t.compareFunction,this}toJSON(t){const e=super.toJSON(t);return this.compareFunction!==null&&(e.compareFunction=this.compareFunction),e}}class xi{constructor(){this.type="Curve",this.arcLengthDivisions=200,this.needsUpdate=!1,this.cacheArcLengths=null}getPoint(){console.warn("THREE.Curve: .getPoint() not implemented.")}getPointAt(t,e){const n=this.getUtoTmapping(t);return this.getPoint(n,e)}getPoints(t=5){const e=[];for(let n=0;n<=t;n++)e.push(this.getPoint(n/t));return e}getSpacedPoints(t=5){const e=[];for(let n=0;n<=t;n++)e.push(this.getPointAt(n/t));return e}getLength(){const t=this.getLengths();return t[t.length-1]}getLengths(t=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===t+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;const e=[];let n,s=this.getPoint(0),o=0;e.push(0);for(let r=1;r<=t;r++)n=this.getPoint(r/t),o+=n.distanceTo(s),e.push(o),s=n;return this.cacheArcLengths=e,e}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(t,e=null){const n=this.getLengths();let s=0;const o=n.length;let r;e?r=e:r=t*n[o-1];let a=0,c=o-1,u;for(;a<=c;)if(s=Math.floor(a+(c-a)/2),u=n[s]-r,u<0)a=s+1;else if(u>0)c=s-1;else{c=s;break}if(s=c,n[s]===r)return s/(o-1);const l=n[s],f=n[s+1]-l,h=(r-l)/f;return(s+h)/(o-1)}getTangent(t,e){let s=t-1e-4,o=t+1e-4;s<0&&(s=0),o>1&&(o=1);const r=this.getPoint(s),a=this.getPoint(o),c=e||(r.isVector2?new Nt:new C);return c.copy(a).sub(r).normalize(),c}getTangentAt(t,e){const n=this.getUtoTmapping(t);return this.getTangent(n,e)}computeFrenetFrames(t,e=!1){const n=new C,s=[],o=[],r=[],a=new C,c=new Xt;for(let h=0;h<=t;h++){const g=h/t;s[h]=this.getTangentAt(g,new C)}o[0]=new C,r[0]=new C;let u=Number.MAX_VALUE;const l=Math.abs(s[0].x),d=Math.abs(s[0].y),f=Math.abs(s[0].z);l<=u&&(u=l,n.set(1,0,0)),d<=u&&(u=d,n.set(0,1,0)),f<=u&&n.set(0,0,1),a.crossVectors(s[0],n).normalize(),o[0].crossVectors(s[0],a),r[0].crossVectors(s[0],o[0]);for(let h=1;h<=t;h++){if(o[h]=o[h-1].clone(),r[h]=r[h-1].clone(),a.crossVectors(s[h-1],s[h]),a.length()>Number.EPSILON){a.normalize();const g=Math.acos(fe(s[h-1].dot(s[h]),-1,1));o[h].applyMatrix4(c.makeRotationAxis(a,g))}r[h].crossVectors(s[h],o[h])}if(e===!0){let h=Math.acos(fe(o[0].dot(o[t]),-1,1));h/=t,s[0].dot(a.crossVectors(o[0],o[t]))>0&&(h=-h);for(let g=1;g<=t;g++)o[g].applyMatrix4(c.makeRotationAxis(s[g],h*g)),r[g].crossVectors(s[g],o[g])}return{tangents:s,normals:o,binormals:r}}clone(){return new this.constructor().copy(this)}copy(t){return this.arcLengthDivisions=t.arcLengthDivisions,this}toJSON(){const t={metadata:{version:4.6,type:"Curve",generator:"Curve.toJSON"}};return t.arcLengthDivisions=this.arcLengthDivisions,t.type=this.type,t}fromJSON(t){return this.arcLengthDivisions=t.arcLengthDivisions,this}}class yu extends xi{constructor(t=0,e=0,n=1,s=1,o=0,r=Math.PI*2,a=!1,c=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=t,this.aY=e,this.xRadius=n,this.yRadius=s,this.aStartAngle=o,this.aEndAngle=r,this.aClockwise=a,this.aRotation=c}getPoint(t,e=new Nt){const n=e,s=Math.PI*2;let o=this.aEndAngle-this.aStartAngle;const r=Math.abs(o)<Number.EPSILON;for(;o<0;)o+=s;for(;o>s;)o-=s;o<Number.EPSILON&&(r?o=0:o=s),this.aClockwise===!0&&!r&&(o===s?o=-s:o=o-s);const a=this.aStartAngle+t*o;let c=this.aX+this.xRadius*Math.cos(a),u=this.aY+this.yRadius*Math.sin(a);if(this.aRotation!==0){const l=Math.cos(this.aRotation),d=Math.sin(this.aRotation),f=c-this.aX,h=u-this.aY;c=f*l-h*d+this.aX,u=f*d+h*l+this.aY}return n.set(c,u)}copy(t){return super.copy(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}toJSON(){const t=super.toJSON();return t.aX=this.aX,t.aY=this.aY,t.xRadius=this.xRadius,t.yRadius=this.yRadius,t.aStartAngle=this.aStartAngle,t.aEndAngle=this.aEndAngle,t.aClockwise=this.aClockwise,t.aRotation=this.aRotation,t}fromJSON(t){return super.fromJSON(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}}class yf extends yu{constructor(t,e,n,s,o,r){super(t,e,n,n,s,o,r),this.isArcCurve=!0,this.type="ArcCurve"}}function hc(){let i=0,t=0,e=0,n=0;function s(o,r,a,c){i=o,t=a,e=-3*o+3*r-2*a-c,n=2*o-2*r+a+c}return{initCatmullRom:function(o,r,a,c,u){s(r,a,u*(a-o),u*(c-r))},initNonuniformCatmullRom:function(o,r,a,c,u,l,d){let f=(r-o)/u-(a-o)/(u+l)+(a-r)/l,h=(a-r)/l-(c-r)/(l+d)+(c-a)/d;f*=l,h*=l,s(r,a,f,h)},calc:function(o){const r=o*o,a=r*o;return i+t*o+e*r+n*a}}}const Io=new C,Hr=new hc,Gr=new hc,Vr=new hc;class wn extends xi{constructor(t=[],e=!1,n="centripetal",s=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=t,this.closed=e,this.curveType=n,this.tension=s}getPoint(t,e=new C){const n=e,s=this.points,o=s.length,r=(o-(this.closed?0:1))*t;let a=Math.floor(r),c=r-a;this.closed?a+=a>0?0:(Math.floor(Math.abs(a)/o)+1)*o:c===0&&a===o-1&&(a=o-2,c=1);let u,l;this.closed||a>0?u=s[(a-1)%o]:(Io.subVectors(s[0],s[1]).add(s[0]),u=Io);const d=s[a%o],f=s[(a+1)%o];if(this.closed||a+2<o?l=s[(a+2)%o]:(Io.subVectors(s[o-1],s[o-2]).add(s[o-1]),l=Io),this.curveType==="centripetal"||this.curveType==="chordal"){const h=this.curveType==="chordal"?.5:.25;let g=Math.pow(u.distanceToSquared(d),h),v=Math.pow(d.distanceToSquared(f),h),m=Math.pow(f.distanceToSquared(l),h);v<1e-4&&(v=1),g<1e-4&&(g=v),m<1e-4&&(m=v),Hr.initNonuniformCatmullRom(u.x,d.x,f.x,l.x,g,v,m),Gr.initNonuniformCatmullRom(u.y,d.y,f.y,l.y,g,v,m),Vr.initNonuniformCatmullRom(u.z,d.z,f.z,l.z,g,v,m)}else this.curveType==="catmullrom"&&(Hr.initCatmullRom(u.x,d.x,f.x,l.x,this.tension),Gr.initCatmullRom(u.y,d.y,f.y,l.y,this.tension),Vr.initCatmullRom(u.z,d.z,f.z,l.z,this.tension));return n.set(Hr.calc(c),Gr.calc(c),Vr.calc(c)),n}copy(t){super.copy(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){const s=t.points[e];this.points.push(s.clone())}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}toJSON(){const t=super.toJSON();t.points=[];for(let e=0,n=this.points.length;e<n;e++){const s=this.points[e];t.points.push(s.toArray())}return t.closed=this.closed,t.curveType=this.curveType,t.tension=this.tension,t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){const s=t.points[e];this.points.push(new C().fromArray(s))}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}}function jc(i,t,e,n,s){const o=(n-t)*.5,r=(s-e)*.5,a=i*i,c=i*a;return(2*e-2*n+o+r)*c+(-3*e+3*n-2*o-r)*a+o*i+e}function Sf(i,t){const e=1-i;return e*e*t}function wf(i,t){return 2*(1-i)*i*t}function bf(i,t){return i*i*t}function eo(i,t,e,n){return Sf(i,t)+wf(i,e)+bf(i,n)}function Ef(i,t){const e=1-i;return e*e*e*t}function Tf(i,t){const e=1-i;return 3*e*e*i*t}function Af(i,t){return 3*(1-i)*i*i*t}function Rf(i,t){return i*i*i*t}function no(i,t,e,n,s){return Ef(i,t)+Tf(i,e)+Af(i,n)+Rf(i,s)}class Cf extends xi{constructor(t=new Nt,e=new Nt,n=new Nt,s=new Nt){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=t,this.v1=e,this.v2=n,this.v3=s}getPoint(t,e=new Nt){const n=e,s=this.v0,o=this.v1,r=this.v2,a=this.v3;return n.set(no(t,s.x,o.x,r.x,a.x),no(t,s.y,o.y,r.y,a.y)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){const t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}}class Pf extends xi{constructor(t=new C,e=new C,n=new C,s=new C){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=t,this.v1=e,this.v2=n,this.v3=s}getPoint(t,e=new C){const n=e,s=this.v0,o=this.v1,r=this.v2,a=this.v3;return n.set(no(t,s.x,o.x,r.x,a.x),no(t,s.y,o.y,r.y,a.y),no(t,s.z,o.z,r.z,a.z)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){const t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}}class Lf extends xi{constructor(t=new Nt,e=new Nt){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=t,this.v2=e}getPoint(t,e=new Nt){const n=e;return t===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(t).add(this.v1)),n}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new Nt){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){const t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}}class Ga extends xi{constructor(t=new C,e=new C){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=t,this.v2=e}getPoint(t,e=new C){const n=e;return t===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(t).add(this.v1)),n}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new C){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){const t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}}class Df extends xi{constructor(t=new Nt,e=new Nt,n=new Nt){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=t,this.v1=e,this.v2=n}getPoint(t,e=new Nt){const n=e,s=this.v0,o=this.v1,r=this.v2;return n.set(eo(t,s.x,o.x,r.x),eo(t,s.y,o.y,r.y)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){const t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}}class Su extends xi{constructor(t=new C,e=new C,n=new C){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=t,this.v1=e,this.v2=n}getPoint(t,e=new C){const n=e,s=this.v0,o=this.v1,r=this.v2;return n.set(eo(t,s.x,o.x,r.x),eo(t,s.y,o.y,r.y),eo(t,s.z,o.z,r.z)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){const t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}}class If extends xi{constructor(t=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=t}getPoint(t,e=new Nt){const n=e,s=this.points,o=(s.length-1)*t,r=Math.floor(o),a=o-r,c=s[r===0?r:r-1],u=s[r],l=s[r>s.length-2?s.length-1:r+1],d=s[r>s.length-3?s.length-1:r+2];return n.set(jc(a,c.x,u.x,l.x,d.x),jc(a,c.y,u.y,l.y,d.y)),n}copy(t){super.copy(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){const s=t.points[e];this.points.push(s.clone())}return this}toJSON(){const t=super.toJSON();t.points=[];for(let e=0,n=this.points.length;e<n;e++){const s=this.points[e];t.points.push(s.toArray())}return t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){const s=t.points[e];this.points.push(new Nt().fromArray(s))}return this}}var Nf=Object.freeze({__proto__:null,ArcCurve:yf,CatmullRomCurve3:wn,CubicBezierCurve:Cf,CubicBezierCurve3:Pf,EllipseCurve:yu,LineCurve:Lf,LineCurve3:Ga,QuadraticBezierCurve:Df,QuadraticBezierCurve3:Su,SplineCurve:If});class ro extends xe{constructor(t=[new Nt(0,-.5),new Nt(.5,0),new Nt(0,.5)],e=12,n=0,s=Math.PI*2){super(),this.type="LatheGeometry",this.parameters={points:t,segments:e,phiStart:n,phiLength:s},e=Math.floor(e),s=fe(s,0,Math.PI*2);const o=[],r=[],a=[],c=[],u=[],l=1/e,d=new C,f=new Nt,h=new C,g=new C,v=new C;let m=0,p=0;for(let _=0;_<=t.length-1;_++)switch(_){case 0:m=t[_+1].x-t[_].x,p=t[_+1].y-t[_].y,h.x=p*1,h.y=-m,h.z=p*0,v.copy(h),h.normalize(),c.push(h.x,h.y,h.z);break;case t.length-1:c.push(v.x,v.y,v.z);break;default:m=t[_+1].x-t[_].x,p=t[_+1].y-t[_].y,h.x=p*1,h.y=-m,h.z=p*0,g.copy(h),h.x+=v.x,h.y+=v.y,h.z+=v.z,h.normalize(),c.push(h.x,h.y,h.z),v.copy(g)}for(let _=0;_<=e;_++){const M=n+_*l*s,x=Math.sin(M),T=Math.cos(M);for(let S=0;S<=t.length-1;S++){d.x=t[S].x*x,d.y=t[S].y,d.z=t[S].x*T,r.push(d.x,d.y,d.z),f.x=_/e,f.y=S/(t.length-1),a.push(f.x,f.y);const b=c[3*S+0]*x,R=c[3*S+1],E=c[3*S+0]*T;u.push(b,R,E)}}for(let _=0;_<e;_++)for(let M=0;M<t.length-1;M++){const x=M+_*t.length,T=x,S=x+t.length,b=x+t.length+1,R=x+1;o.push(T,S,R),o.push(b,R,S)}this.setIndex(o),this.setAttribute("position",new te(r,3)),this.setAttribute("uv",new te(a,2)),this.setAttribute("normal",new te(u,3))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new ro(t.points,t.segments,t.phiStart,t.phiLength)}}class dr extends xe{constructor(t=1,e=32,n=0,s=Math.PI*2){super(),this.type="CircleGeometry",this.parameters={radius:t,segments:e,thetaStart:n,thetaLength:s},e=Math.max(3,e);const o=[],r=[],a=[],c=[],u=new C,l=new Nt;r.push(0,0,0),a.push(0,0,1),c.push(.5,.5);for(let d=0,f=3;d<=e;d++,f+=3){const h=n+d/e*s;u.x=t*Math.cos(h),u.y=t*Math.sin(h),r.push(u.x,u.y,u.z),a.push(0,0,1),l.x=(r[f]/t+1)/2,l.y=(r[f+1]/t+1)/2,c.push(l.x,l.y)}for(let d=1;d<=e;d++)o.push(d,d+1,0);this.setIndex(o),this.setAttribute("position",new te(r,3)),this.setAttribute("normal",new te(a,3)),this.setAttribute("uv",new te(c,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new dr(t.radius,t.segments,t.thetaStart,t.thetaLength)}}class ce extends xe{constructor(t=1,e=1,n=1,s=32,o=1,r=!1,a=0,c=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:t,radiusBottom:e,height:n,radialSegments:s,heightSegments:o,openEnded:r,thetaStart:a,thetaLength:c};const u=this;s=Math.floor(s),o=Math.floor(o);const l=[],d=[],f=[],h=[];let g=0;const v=[],m=n/2;let p=0;_(),r===!1&&(t>0&&M(!0),e>0&&M(!1)),this.setIndex(l),this.setAttribute("position",new te(d,3)),this.setAttribute("normal",new te(f,3)),this.setAttribute("uv",new te(h,2));function _(){const x=new C,T=new C;let S=0;const b=(e-t)/n;for(let R=0;R<=o;R++){const E=[],y=R/o,w=y*(e-t)+t;for(let I=0;I<=s;I++){const L=I/s,k=L*c+a,q=Math.sin(k),H=Math.cos(k);T.x=w*q,T.y=-y*n+m,T.z=w*H,d.push(T.x,T.y,T.z),x.set(q,b,H).normalize(),f.push(x.x,x.y,x.z),h.push(L,1-y),E.push(g++)}v.push(E)}for(let R=0;R<s;R++)for(let E=0;E<o;E++){const y=v[E][R],w=v[E+1][R],I=v[E+1][R+1],L=v[E][R+1];(t>0||E!==0)&&(l.push(y,w,L),S+=3),(e>0||E!==o-1)&&(l.push(w,I,L),S+=3)}u.addGroup(p,S,0),p+=S}function M(x){const T=g,S=new Nt,b=new C;let R=0;const E=x===!0?t:e,y=x===!0?1:-1;for(let I=1;I<=s;I++)d.push(0,m*y,0),f.push(0,y,0),h.push(.5,.5),g++;const w=g;for(let I=0;I<=s;I++){const k=I/s*c+a,q=Math.cos(k),H=Math.sin(k);b.x=E*H,b.y=m*y,b.z=E*q,d.push(b.x,b.y,b.z),f.push(0,y,0),S.x=q*.5+.5,S.y=H*.5*y+.5,h.push(S.x,S.y),g++}for(let I=0;I<s;I++){const L=T+I,k=w+I;x===!0?l.push(k,k+1,L):l.push(k+1,k,L),R+=3}u.addGroup(p,R,x===!0?1:2),p+=R}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new ce(t.radiusTop,t.radiusBottom,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}}class fr extends ce{constructor(t=1,e=1,n=32,s=1,o=!1,r=0,a=Math.PI*2){super(0,t,e,n,s,o,r,a),this.type="ConeGeometry",this.parameters={radius:t,height:e,radialSegments:n,heightSegments:s,openEnded:o,thetaStart:r,thetaLength:a}}static fromJSON(t){return new fr(t.radius,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}}class pc extends xe{constructor(t=[],e=[],n=1,s=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:t,indices:e,radius:n,detail:s};const o=[],r=[];a(s),u(n),l(),this.setAttribute("position",new te(o,3)),this.setAttribute("normal",new te(o.slice(),3)),this.setAttribute("uv",new te(r,2)),s===0?this.computeVertexNormals():this.normalizeNormals();function a(_){const M=new C,x=new C,T=new C;for(let S=0;S<e.length;S+=3)h(e[S+0],M),h(e[S+1],x),h(e[S+2],T),c(M,x,T,_)}function c(_,M,x,T){const S=T+1,b=[];for(let R=0;R<=S;R++){b[R]=[];const E=_.clone().lerp(x,R/S),y=M.clone().lerp(x,R/S),w=S-R;for(let I=0;I<=w;I++)I===0&&R===S?b[R][I]=E:b[R][I]=E.clone().lerp(y,I/w)}for(let R=0;R<S;R++)for(let E=0;E<2*(S-R)-1;E++){const y=Math.floor(E/2);E%2===0?(f(b[R][y+1]),f(b[R+1][y]),f(b[R][y])):(f(b[R][y+1]),f(b[R+1][y+1]),f(b[R+1][y]))}}function u(_){const M=new C;for(let x=0;x<o.length;x+=3)M.x=o[x+0],M.y=o[x+1],M.z=o[x+2],M.normalize().multiplyScalar(_),o[x+0]=M.x,o[x+1]=M.y,o[x+2]=M.z}function l(){const _=new C;for(let M=0;M<o.length;M+=3){_.x=o[M+0],_.y=o[M+1],_.z=o[M+2];const x=m(_)/2/Math.PI+.5,T=p(_)/Math.PI+.5;r.push(x,1-T)}g(),d()}function d(){for(let _=0;_<r.length;_+=6){const M=r[_+0],x=r[_+2],T=r[_+4],S=Math.max(M,x,T),b=Math.min(M,x,T);S>.9&&b<.1&&(M<.2&&(r[_+0]+=1),x<.2&&(r[_+2]+=1),T<.2&&(r[_+4]+=1))}}function f(_){o.push(_.x,_.y,_.z)}function h(_,M){const x=_*3;M.x=t[x+0],M.y=t[x+1],M.z=t[x+2]}function g(){const _=new C,M=new C,x=new C,T=new C,S=new Nt,b=new Nt,R=new Nt;for(let E=0,y=0;E<o.length;E+=9,y+=6){_.set(o[E+0],o[E+1],o[E+2]),M.set(o[E+3],o[E+4],o[E+5]),x.set(o[E+6],o[E+7],o[E+8]),S.set(r[y+0],r[y+1]),b.set(r[y+2],r[y+3]),R.set(r[y+4],r[y+5]),T.copy(_).add(M).add(x).divideScalar(3);const w=m(T);v(S,y+0,_,w),v(b,y+2,M,w),v(R,y+4,x,w)}}function v(_,M,x,T){T<0&&_.x===1&&(r[M]=_.x-1),x.x===0&&x.z===0&&(r[M]=T/2/Math.PI+.5)}function m(_){return Math.atan2(_.z,-_.x)}function p(_){return Math.atan2(-_.y,Math.sqrt(_.x*_.x+_.z*_.z))}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new pc(t.vertices,t.indices,t.radius,t.details)}}class mc extends pc{constructor(t=1,e=0){const n=[1,0,0,-1,0,0,0,1,0,0,-1,0,0,0,1,0,0,-1],s=[0,2,4,0,4,3,0,3,5,0,5,2,1,2,5,1,5,3,1,3,4,1,4,2];super(n,s,t,e),this.type="OctahedronGeometry",this.parameters={radius:t,detail:e}}static fromJSON(t){return new mc(t.radius,t.detail)}}class Zn extends xe{constructor(t=1,e=1,n=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:t,height:e,widthSegments:n,heightSegments:s};const o=t/2,r=e/2,a=Math.floor(n),c=Math.floor(s),u=a+1,l=c+1,d=t/a,f=e/c,h=[],g=[],v=[],m=[];for(let p=0;p<l;p++){const _=p*f-r;for(let M=0;M<u;M++){const x=M*d-o;g.push(x,-_,0),v.push(0,0,1),m.push(M/a),m.push(1-p/c)}}for(let p=0;p<c;p++)for(let _=0;_<a;_++){const M=_+u*p,x=_+u*(p+1),T=_+1+u*(p+1),S=_+1+u*p;h.push(M,x,S),h.push(x,T,S)}this.setIndex(h),this.setAttribute("position",new te(g,3)),this.setAttribute("normal",new te(v,3)),this.setAttribute("uv",new te(m,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new Zn(t.width,t.height,t.widthSegments,t.heightSegments)}}class Ls extends xe{constructor(t=.5,e=1,n=32,s=1,o=0,r=Math.PI*2){super(),this.type="RingGeometry",this.parameters={innerRadius:t,outerRadius:e,thetaSegments:n,phiSegments:s,thetaStart:o,thetaLength:r},n=Math.max(3,n),s=Math.max(1,s);const a=[],c=[],u=[],l=[];let d=t;const f=(e-t)/s,h=new C,g=new Nt;for(let v=0;v<=s;v++){for(let m=0;m<=n;m++){const p=o+m/n*r;h.x=d*Math.cos(p),h.y=d*Math.sin(p),c.push(h.x,h.y,h.z),u.push(0,0,1),g.x=(h.x/e+1)/2,g.y=(h.y/e+1)/2,l.push(g.x,g.y)}d+=f}for(let v=0;v<s;v++){const m=v*(n+1);for(let p=0;p<n;p++){const _=p+m,M=_,x=_+n+1,T=_+n+2,S=_+1;a.push(M,x,S),a.push(x,T,S)}}this.setIndex(a),this.setAttribute("position",new te(c,3)),this.setAttribute("normal",new te(u,3)),this.setAttribute("uv",new te(l,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new Ls(t.innerRadius,t.outerRadius,t.thetaSegments,t.phiSegments,t.thetaStart,t.thetaLength)}}class Ns extends xe{constructor(t=1,e=32,n=16,s=0,o=Math.PI*2,r=0,a=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:t,widthSegments:e,heightSegments:n,phiStart:s,phiLength:o,thetaStart:r,thetaLength:a},e=Math.max(3,Math.floor(e)),n=Math.max(2,Math.floor(n));const c=Math.min(r+a,Math.PI);let u=0;const l=[],d=new C,f=new C,h=[],g=[],v=[],m=[];for(let p=0;p<=n;p++){const _=[],M=p/n;let x=0;p===0&&r===0?x=.5/e:p===n&&c===Math.PI&&(x=-.5/e);for(let T=0;T<=e;T++){const S=T/e;d.x=-t*Math.cos(s+S*o)*Math.sin(r+M*a),d.y=t*Math.cos(r+M*a),d.z=t*Math.sin(s+S*o)*Math.sin(r+M*a),g.push(d.x,d.y,d.z),f.copy(d).normalize(),v.push(f.x,f.y,f.z),m.push(S+x,1-M),_.push(u++)}l.push(_)}for(let p=0;p<n;p++)for(let _=0;_<e;_++){const M=l[p][_+1],x=l[p][_],T=l[p+1][_],S=l[p+1][_+1];(p!==0||r>0)&&h.push(M,x,S),(p!==n-1||c<Math.PI)&&h.push(x,T,S)}this.setIndex(h),this.setAttribute("position",new te(g,3)),this.setAttribute("normal",new te(v,3)),this.setAttribute("uv",new te(m,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new Ns(t.radius,t.widthSegments,t.heightSegments,t.phiStart,t.phiLength,t.thetaStart,t.thetaLength)}}class bn extends xe{constructor(t=1,e=.4,n=12,s=48,o=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:t,tube:e,radialSegments:n,tubularSegments:s,arc:o},n=Math.floor(n),s=Math.floor(s);const r=[],a=[],c=[],u=[],l=new C,d=new C,f=new C;for(let h=0;h<=n;h++)for(let g=0;g<=s;g++){const v=g/s*o,m=h/n*Math.PI*2;d.x=(t+e*Math.cos(m))*Math.cos(v),d.y=(t+e*Math.cos(m))*Math.sin(v),d.z=e*Math.sin(m),a.push(d.x,d.y,d.z),l.x=t*Math.cos(v),l.y=t*Math.sin(v),f.subVectors(d,l).normalize(),c.push(f.x,f.y,f.z),u.push(g/s),u.push(h/n)}for(let h=1;h<=n;h++)for(let g=1;g<=s;g++){const v=(s+1)*h+g-1,m=(s+1)*(h-1)+g-1,p=(s+1)*(h-1)+g,_=(s+1)*h+g;r.push(v,m,_),r.push(m,p,_)}this.setIndex(r),this.setAttribute("position",new te(a,3)),this.setAttribute("normal",new te(c,3)),this.setAttribute("uv",new te(u,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new bn(t.radius,t.tube,t.radialSegments,t.tubularSegments,t.arc)}}class Yn extends xe{constructor(t=new Su(new C(-1,-1,0),new C(-1,1,0),new C(1,1,0)),e=64,n=1,s=8,o=!1){super(),this.type="TubeGeometry",this.parameters={path:t,tubularSegments:e,radius:n,radialSegments:s,closed:o};const r=t.computeFrenetFrames(e,o);this.tangents=r.tangents,this.normals=r.normals,this.binormals=r.binormals;const a=new C,c=new C,u=new Nt;let l=new C;const d=[],f=[],h=[],g=[];v(),this.setIndex(g),this.setAttribute("position",new te(d,3)),this.setAttribute("normal",new te(f,3)),this.setAttribute("uv",new te(h,2));function v(){for(let M=0;M<e;M++)m(M);m(o===!1?e:0),_(),p()}function m(M){l=t.getPointAt(M/e,l);const x=r.normals[M],T=r.binormals[M];for(let S=0;S<=s;S++){const b=S/s*Math.PI*2,R=Math.sin(b),E=-Math.cos(b);c.x=E*x.x+R*T.x,c.y=E*x.y+R*T.y,c.z=E*x.z+R*T.z,c.normalize(),f.push(c.x,c.y,c.z),a.x=l.x+n*c.x,a.y=l.y+n*c.y,a.z=l.z+n*c.z,d.push(a.x,a.y,a.z)}}function p(){for(let M=1;M<=e;M++)for(let x=1;x<=s;x++){const T=(s+1)*(M-1)+(x-1),S=(s+1)*M+(x-1),b=(s+1)*M+x,R=(s+1)*(M-1)+x;g.push(T,S,R),g.push(S,b,R)}}function _(){for(let M=0;M<=e;M++)for(let x=0;x<=s;x++)u.x=M/e,u.y=x/s,h.push(u.x,u.y)}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}toJSON(){const t=super.toJSON();return t.path=this.parameters.path.toJSON(),t}static fromJSON(t){return new Yn(new Nf[t.path.type]().fromJSON(t.path),t.tubularSegments,t.radius,t.radialSegments,t.closed)}}class Ft extends Ci{constructor(t){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new Kt(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Kt(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=rc,this.normalScale=new Nt(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new ke,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.defines={STANDARD:""},this.color.copy(t.color),this.roughness=t.roughness,this.metalness=t.metalness,this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.roughnessMap=t.roughnessMap,this.metalnessMap=t.metalnessMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.envMapIntensity=t.envMapIntensity,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}}class $o extends Ft{constructor(t){super(),this.isMeshPhysicalMaterial=!0,this.defines={STANDARD:"",PHYSICAL:""},this.type="MeshPhysicalMaterial",this.anisotropyRotation=0,this.anisotropyMap=null,this.clearcoatMap=null,this.clearcoatRoughness=0,this.clearcoatRoughnessMap=null,this.clearcoatNormalScale=new Nt(1,1),this.clearcoatNormalMap=null,this.ior=1.5,Object.defineProperty(this,"reflectivity",{get:function(){return fe(2.5*(this.ior-1)/(this.ior+1),0,1)},set:function(e){this.ior=(1+.4*e)/(1-.4*e)}}),this.iridescenceMap=null,this.iridescenceIOR=1.3,this.iridescenceThicknessRange=[100,400],this.iridescenceThicknessMap=null,this.sheenColor=new Kt(0),this.sheenColorMap=null,this.sheenRoughness=1,this.sheenRoughnessMap=null,this.transmissionMap=null,this.thickness=0,this.thicknessMap=null,this.attenuationDistance=1/0,this.attenuationColor=new Kt(1,1,1),this.specularIntensity=1,this.specularIntensityMap=null,this.specularColor=new Kt(1,1,1),this.specularColorMap=null,this._anisotropy=0,this._clearcoat=0,this._dispersion=0,this._iridescence=0,this._sheen=0,this._transmission=0,this.setValues(t)}get anisotropy(){return this._anisotropy}set anisotropy(t){this._anisotropy>0!=t>0&&this.version++,this._anisotropy=t}get clearcoat(){return this._clearcoat}set clearcoat(t){this._clearcoat>0!=t>0&&this.version++,this._clearcoat=t}get iridescence(){return this._iridescence}set iridescence(t){this._iridescence>0!=t>0&&this.version++,this._iridescence=t}get dispersion(){return this._dispersion}set dispersion(t){this._dispersion>0!=t>0&&this.version++,this._dispersion=t}get sheen(){return this._sheen}set sheen(t){this._sheen>0!=t>0&&this.version++,this._sheen=t}get transmission(){return this._transmission}set transmission(t){this._transmission>0!=t>0&&this.version++,this._transmission=t}copy(t){return super.copy(t),this.defines={STANDARD:"",PHYSICAL:""},this.anisotropy=t.anisotropy,this.anisotropyRotation=t.anisotropyRotation,this.anisotropyMap=t.anisotropyMap,this.clearcoat=t.clearcoat,this.clearcoatMap=t.clearcoatMap,this.clearcoatRoughness=t.clearcoatRoughness,this.clearcoatRoughnessMap=t.clearcoatRoughnessMap,this.clearcoatNormalMap=t.clearcoatNormalMap,this.clearcoatNormalScale.copy(t.clearcoatNormalScale),this.dispersion=t.dispersion,this.ior=t.ior,this.iridescence=t.iridescence,this.iridescenceMap=t.iridescenceMap,this.iridescenceIOR=t.iridescenceIOR,this.iridescenceThicknessRange=[...t.iridescenceThicknessRange],this.iridescenceThicknessMap=t.iridescenceThicknessMap,this.sheen=t.sheen,this.sheenColor.copy(t.sheenColor),this.sheenColorMap=t.sheenColorMap,this.sheenRoughness=t.sheenRoughness,this.sheenRoughnessMap=t.sheenRoughnessMap,this.transmission=t.transmission,this.transmissionMap=t.transmissionMap,this.thickness=t.thickness,this.thicknessMap=t.thicknessMap,this.attenuationDistance=t.attenuationDistance,this.attenuationColor.copy(t.attenuationColor),this.specularIntensity=t.specularIntensity,this.specularIntensityMap=t.specularIntensityMap,this.specularColor.copy(t.specularColor),this.specularColorMap=t.specularColorMap,this}}class Qc extends Ci{constructor(t){super(),this.isMeshLambertMaterial=!0,this.type="MeshLambertMaterial",this.color=new Kt(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Kt(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=rc,this.normalScale=new Nt(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new ke,this.combine=Ja,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}}class gc extends Ci{constructor(t){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=pd,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(t)}copy(t){return super.copy(t),this.depthPacking=t.depthPacking,this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this}}class Uf extends Ci{constructor(t){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(t)}copy(t){return super.copy(t),this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this}}class ao extends Ae{constructor(t,e=1){super(),this.isLight=!0,this.type="Light",this.color=new Kt(t),this.intensity=e}dispose(){}copy(t,e){return super.copy(t,e),this.color.copy(t.color),this.intensity=t.intensity,this}toJSON(t){const e=super.toJSON(t);return e.object.color=this.color.getHex(),e.object.intensity=this.intensity,this.groundColor!==void 0&&(e.object.groundColor=this.groundColor.getHex()),this.distance!==void 0&&(e.object.distance=this.distance),this.angle!==void 0&&(e.object.angle=this.angle),this.decay!==void 0&&(e.object.decay=this.decay),this.penumbra!==void 0&&(e.object.penumbra=this.penumbra),this.shadow!==void 0&&(e.object.shadow=this.shadow.toJSON()),this.target!==void 0&&(e.object.target=this.target.uuid),e}}class Ff extends ao{constructor(t,e,n){super(t,n),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(Ae.DEFAULT_UP),this.updateMatrix(),this.groundColor=new Kt(e)}copy(t,e){return super.copy(t,e),this.groundColor.copy(t.groundColor),this}}const Wr=new Xt,tl=new C,el=new C;class vc{constructor(t){this.camera=t,this.intensity=1,this.bias=0,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new Nt(512,512),this.map=null,this.mapPass=null,this.matrix=new Xt,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new fc,this._frameExtents=new Nt(1,1),this._viewportCount=1,this._viewports=[new be(0,0,1,1)]}getViewportCount(){return this._viewportCount}getFrustum(){return this._frustum}updateMatrices(t){const e=this.camera,n=this.matrix;tl.setFromMatrixPosition(t.matrixWorld),e.position.copy(tl),el.setFromMatrixPosition(t.target.matrixWorld),e.lookAt(el),e.updateMatrixWorld(),Wr.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),this._frustum.setFromProjectionMatrix(Wr),n.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),n.multiply(Wr)}getViewport(t){return this._viewports[t]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(t){return this.camera=t.camera.clone(),this.intensity=t.intensity,this.bias=t.bias,this.radius=t.radius,this.mapSize.copy(t.mapSize),this}clone(){return new this.constructor().copy(this)}toJSON(){const t={};return this.intensity!==1&&(t.intensity=this.intensity),this.bias!==0&&(t.bias=this.bias),this.normalBias!==0&&(t.normalBias=this.normalBias),this.radius!==1&&(t.radius=this.radius),(this.mapSize.x!==512||this.mapSize.y!==512)&&(t.mapSize=this.mapSize.toArray()),t.camera=this.camera.toJSON(!1).object,delete t.camera.matrix,t}}class Bf extends vc{constructor(){super(new _n(50,1,.5,500)),this.isSpotLightShadow=!0,this.focus=1}updateMatrices(t){const e=this.camera,n=Cs*2*t.angle*this.focus,s=this.mapSize.width/this.mapSize.height,o=t.distance||e.far;(n!==e.fov||s!==e.aspect||o!==e.far)&&(e.fov=n,e.aspect=s,e.far=o,e.updateProjectionMatrix()),super.updateMatrices(t)}copy(t){return super.copy(t),this.focus=t.focus,this}}class Of extends ao{constructor(t,e,n=0,s=Math.PI/3,o=0,r=2){super(t,e),this.isSpotLight=!0,this.type="SpotLight",this.position.copy(Ae.DEFAULT_UP),this.updateMatrix(),this.target=new Ae,this.distance=n,this.angle=s,this.penumbra=o,this.decay=r,this.map=null,this.shadow=new Bf}get power(){return this.intensity*Math.PI}set power(t){this.intensity=t/Math.PI}dispose(){this.shadow.dispose()}copy(t,e){return super.copy(t,e),this.distance=t.distance,this.angle=t.angle,this.penumbra=t.penumbra,this.decay=t.decay,this.target=t.target.clone(),this.shadow=t.shadow.clone(),this}}const nl=new Xt,$s=new C,Xr=new C;class kf extends vc{constructor(){super(new _n(90,1,.5,500)),this.isPointLightShadow=!0,this._frameExtents=new Nt(4,2),this._viewportCount=6,this._viewports=[new be(2,1,1,1),new be(0,1,1,1),new be(3,1,1,1),new be(1,1,1,1),new be(3,0,1,1),new be(1,0,1,1)],this._cubeDirections=[new C(1,0,0),new C(-1,0,0),new C(0,0,1),new C(0,0,-1),new C(0,1,0),new C(0,-1,0)],this._cubeUps=[new C(0,1,0),new C(0,1,0),new C(0,1,0),new C(0,1,0),new C(0,0,1),new C(0,0,-1)]}updateMatrices(t,e=0){const n=this.camera,s=this.matrix,o=t.distance||n.far;o!==n.far&&(n.far=o,n.updateProjectionMatrix()),$s.setFromMatrixPosition(t.matrixWorld),n.position.copy($s),Xr.copy(n.position),Xr.add(this._cubeDirections[e]),n.up.copy(this._cubeUps[e]),n.lookAt(Xr),n.updateMatrixWorld(),s.makeTranslation(-$s.x,-$s.y,-$s.z),nl.multiplyMatrices(n.projectionMatrix,n.matrixWorldInverse),this._frustum.setFromProjectionMatrix(nl)}}class il extends ao{constructor(t,e,n=0,s=2){super(t,e),this.isPointLight=!0,this.type="PointLight",this.distance=n,this.decay=s,this.shadow=new kf}get power(){return this.intensity*4*Math.PI}set power(t){this.intensity=t/(4*Math.PI)}dispose(){this.shadow.dispose()}copy(t,e){return super.copy(t,e),this.distance=t.distance,this.decay=t.decay,this.shadow=t.shadow.clone(),this}}class xc extends gu{constructor(t=-1,e=1,n=1,s=-1,o=.1,r=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=t,this.right=e,this.top=n,this.bottom=s,this.near=o,this.far=r,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.left=t.left,this.right=t.right,this.top=t.top,this.bottom=t.bottom,this.near=t.near,this.far=t.far,this.zoom=t.zoom,this.view=t.view===null?null:Object.assign({},t.view),this}setViewOffset(t,e,n,s,o,r){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=s,this.view.width=o,this.view.height=r,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const t=(this.right-this.left)/(2*this.zoom),e=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,s=(this.top+this.bottom)/2;let o=n-t,r=n+t,a=s+e,c=s-e;if(this.view!==null&&this.view.enabled){const u=(this.right-this.left)/this.view.fullWidth/this.zoom,l=(this.top-this.bottom)/this.view.fullHeight/this.zoom;o+=u*this.view.offsetX,r=o+u*this.view.width,a-=l*this.view.offsetY,c=a-l*this.view.height}this.projectionMatrix.makeOrthographic(o,r,a,c,this.near,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){const e=super.toJSON(t);return e.object.zoom=this.zoom,e.object.left=this.left,e.object.right=this.right,e.object.top=this.top,e.object.bottom=this.bottom,e.object.near=this.near,e.object.far=this.far,this.view!==null&&(e.object.view=Object.assign({},this.view)),e}}class zf extends vc{constructor(){super(new xc(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}}class Hf extends ao{constructor(t,e){super(t,e),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(Ae.DEFAULT_UP),this.updateMatrix(),this.target=new Ae,this.shadow=new zf}dispose(){this.shadow.dispose()}copy(t){return super.copy(t),this.target=t.target.clone(),this.shadow=t.shadow.clone(),this}}class Js{constructor(){this.isSphericalHarmonics3=!0,this.coefficients=[];for(let t=0;t<9;t++)this.coefficients.push(new C)}set(t){for(let e=0;e<9;e++)this.coefficients[e].copy(t[e]);return this}zero(){for(let t=0;t<9;t++)this.coefficients[t].set(0,0,0);return this}getAt(t,e){const n=t.x,s=t.y,o=t.z,r=this.coefficients;return e.copy(r[0]).multiplyScalar(.282095),e.addScaledVector(r[1],.488603*s),e.addScaledVector(r[2],.488603*o),e.addScaledVector(r[3],.488603*n),e.addScaledVector(r[4],1.092548*(n*s)),e.addScaledVector(r[5],1.092548*(s*o)),e.addScaledVector(r[6],.315392*(3*o*o-1)),e.addScaledVector(r[7],1.092548*(n*o)),e.addScaledVector(r[8],.546274*(n*n-s*s)),e}getIrradianceAt(t,e){const n=t.x,s=t.y,o=t.z,r=this.coefficients;return e.copy(r[0]).multiplyScalar(.886227),e.addScaledVector(r[1],2*.511664*s),e.addScaledVector(r[2],2*.511664*o),e.addScaledVector(r[3],2*.511664*n),e.addScaledVector(r[4],2*.429043*n*s),e.addScaledVector(r[5],2*.429043*s*o),e.addScaledVector(r[6],.743125*o*o-.247708),e.addScaledVector(r[7],2*.429043*n*o),e.addScaledVector(r[8],.429043*(n*n-s*s)),e}add(t){for(let e=0;e<9;e++)this.coefficients[e].add(t.coefficients[e]);return this}addScaledSH(t,e){for(let n=0;n<9;n++)this.coefficients[n].addScaledVector(t.coefficients[n],e);return this}scale(t){for(let e=0;e<9;e++)this.coefficients[e].multiplyScalar(t);return this}lerp(t,e){for(let n=0;n<9;n++)this.coefficients[n].lerp(t.coefficients[n],e);return this}equals(t){for(let e=0;e<9;e++)if(!this.coefficients[e].equals(t.coefficients[e]))return!1;return!0}copy(t){return this.set(t.coefficients)}clone(){return new this.constructor().copy(this)}fromArray(t,e=0){const n=this.coefficients;for(let s=0;s<9;s++)n[s].fromArray(t,e+s*3);return this}toArray(t=[],e=0){const n=this.coefficients;for(let s=0;s<9;s++)n[s].toArray(t,e+s*3);return t}static getBasisAt(t,e){const n=t.x,s=t.y,o=t.z;e[0]=.282095,e[1]=.488603*s,e[2]=.488603*o,e[3]=.488603*n,e[4]=1.092548*n*s,e[5]=1.092548*s*o,e[6]=.315392*(3*o*o-1),e[7]=1.092548*n*o,e[8]=.546274*(n*n-s*s)}}class Va extends ao{constructor(t=new Js,e=1){super(void 0,e),this.isLightProbe=!0,this.sh=t}copy(t){return super.copy(t),this.sh.copy(t.sh),this}fromJSON(t){return this.intensity=t.intensity,this.sh.fromArray(t.sh),this}toJSON(t){const e=super.toJSON(t);return e.object.sh=this.sh.toArray(),e}}class Gf extends _n{constructor(t=[]){super(),this.isArrayCamera=!0,this.cameras=t,this.index=0}}class Vf{constructor(t=!0){this.autoStart=t,this.startTime=0,this.oldTime=0,this.elapsedTime=0,this.running=!1}start(){this.startTime=sl(),this.oldTime=this.startTime,this.elapsedTime=0,this.running=!0}stop(){this.getElapsedTime(),this.running=!1,this.autoStart=!1}getElapsedTime(){return this.getDelta(),this.elapsedTime}getDelta(){let t=0;if(this.autoStart&&!this.running)return this.start(),0;if(this.running){const e=sl();t=(e-this.oldTime)/1e3,this.oldTime=e,this.elapsedTime+=t}return t}}function sl(){return performance.now()}const ol=new Xt;class Wf{constructor(t,e,n=0,s=1/0){this.ray=new lc(t,e),this.near=n,this.far=s,this.camera=null,this.layers=new uc,this.params={Mesh:{},Line:{threshold:1},LOD:{},Points:{threshold:1},Sprite:{}}}set(t,e){this.ray.set(t,e)}setFromCamera(t,e){e.isPerspectiveCamera?(this.ray.origin.setFromMatrixPosition(e.matrixWorld),this.ray.direction.set(t.x,t.y,.5).unproject(e).sub(this.ray.origin).normalize(),this.camera=e):e.isOrthographicCamera?(this.ray.origin.set(t.x,t.y,(e.near+e.far)/(e.near-e.far)).unproject(e),this.ray.direction.set(0,0,-1).transformDirection(e.matrixWorld),this.camera=e):console.error("THREE.Raycaster: Unsupported camera type: "+e.type)}setFromXRController(t){return ol.identity().extractRotation(t.matrixWorld),this.ray.origin.setFromMatrixPosition(t.matrixWorld),this.ray.direction.set(0,0,-1).applyMatrix4(ol),this}intersectObject(t,e=!0,n=[]){return Wa(t,this,n,e),n.sort(rl),n}intersectObjects(t,e=!0,n=[]){for(let s=0,o=t.length;s<o;s++)Wa(t[s],this,n,e);return n.sort(rl),n}}function rl(i,t){return i.distance-t.distance}function Wa(i,t,e,n){let s=!0;if(i.layers.test(t.layers)&&i.raycast(t,e)===!1&&(s=!1),s===!0&&n===!0){const o=i.children;for(let r=0,a=o.length;r<a;r++)Wa(o[r],t,e,!0)}}function al(i,t,e,n){const s=Xf(n);switch(e){case iu:return i*t;case ou:return i*t;case ru:return i*t*2;case ec:return i*t/s.components*s.byteLength;case nc:return i*t/s.components*s.byteLength;case au:return i*t*2/s.components*s.byteLength;case ic:return i*t*2/s.components*s.byteLength;case su:return i*t*3/s.components*s.byteLength;case En:return i*t*4/s.components*s.byteLength;case sc:return i*t*4/s.components*s.byteLength;case Vo:case Wo:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*8;case Xo:case qo:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case ma:case va:return Math.max(i,16)*Math.max(t,8)/4;case pa:case ga:return Math.max(i,8)*Math.max(t,8)/2;case xa:case _a:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*8;case Ma:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case ya:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case Sa:return Math.floor((i+4)/5)*Math.floor((t+3)/4)*16;case wa:return Math.floor((i+4)/5)*Math.floor((t+4)/5)*16;case ba:return Math.floor((i+5)/6)*Math.floor((t+4)/5)*16;case Ea:return Math.floor((i+5)/6)*Math.floor((t+5)/6)*16;case Ta:return Math.floor((i+7)/8)*Math.floor((t+4)/5)*16;case Aa:return Math.floor((i+7)/8)*Math.floor((t+5)/6)*16;case Ra:return Math.floor((i+7)/8)*Math.floor((t+7)/8)*16;case Ca:return Math.floor((i+9)/10)*Math.floor((t+4)/5)*16;case Pa:return Math.floor((i+9)/10)*Math.floor((t+5)/6)*16;case La:return Math.floor((i+9)/10)*Math.floor((t+7)/8)*16;case Da:return Math.floor((i+9)/10)*Math.floor((t+9)/10)*16;case Ia:return Math.floor((i+11)/12)*Math.floor((t+9)/10)*16;case Na:return Math.floor((i+11)/12)*Math.floor((t+11)/12)*16;case Yo:case Ua:case Fa:return Math.ceil(i/4)*Math.ceil(t/4)*16;case cu:case Ba:return Math.ceil(i/4)*Math.ceil(t/4)*8;case Oa:case ka:return Math.ceil(i/4)*Math.ceil(t/4)*16}throw new Error(`Unable to determine texture byte length for ${e} format.`)}function Xf(i){switch(i){case ei:case tu:return{byteLength:1,components:1};case oo:case eu:case Tn:return{byteLength:2,components:1};case Qa:case tc:return{byteLength:2,components:4};case qi:case ja:case Qn:return{byteLength:4,components:1};case nu:return{byteLength:4,components:3}}throw new Error(`Unknown texture type ${i}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:Za}}));typeof window<"u"&&(window.__THREE__?console.warn("WARNING: Multiple instances of Three.js being imported."):window.__THREE__=Za);/**
 * @license
 * Copyright 2010-2025 Three.js Authors
 * SPDX-License-Identifier: MIT
 */function wu(){let i=null,t=!1,e=null,n=null;function s(o,r){e(o,r),n=i.requestAnimationFrame(s)}return{start:function(){t!==!0&&e!==null&&(n=i.requestAnimationFrame(s),t=!0)},stop:function(){i.cancelAnimationFrame(n),t=!1},setAnimationLoop:function(o){e=o},setContext:function(o){i=o}}}function qf(i){const t=new WeakMap;function e(a,c){const u=a.array,l=a.usage,d=u.byteLength,f=i.createBuffer();i.bindBuffer(c,f),i.bufferData(c,u,l),a.onUploadCallback();let h;if(u instanceof Float32Array)h=i.FLOAT;else if(u instanceof Uint16Array)a.isFloat16BufferAttribute?h=i.HALF_FLOAT:h=i.UNSIGNED_SHORT;else if(u instanceof Int16Array)h=i.SHORT;else if(u instanceof Uint32Array)h=i.UNSIGNED_INT;else if(u instanceof Int32Array)h=i.INT;else if(u instanceof Int8Array)h=i.BYTE;else if(u instanceof Uint8Array)h=i.UNSIGNED_BYTE;else if(u instanceof Uint8ClampedArray)h=i.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+u);return{buffer:f,type:h,bytesPerElement:u.BYTES_PER_ELEMENT,version:a.version,size:d}}function n(a,c,u){const l=c.array,d=c.updateRanges;if(i.bindBuffer(u,a),d.length===0)i.bufferSubData(u,0,l);else{d.sort((h,g)=>h.start-g.start);let f=0;for(let h=1;h<d.length;h++){const g=d[f],v=d[h];v.start<=g.start+g.count+1?g.count=Math.max(g.count,v.start+v.count-g.start):(++f,d[f]=v)}d.length=f+1;for(let h=0,g=d.length;h<g;h++){const v=d[h];i.bufferSubData(u,v.start*l.BYTES_PER_ELEMENT,l,v.start,v.count)}c.clearUpdateRanges()}c.onUploadCallback()}function s(a){return a.isInterleavedBufferAttribute&&(a=a.data),t.get(a)}function o(a){a.isInterleavedBufferAttribute&&(a=a.data);const c=t.get(a);c&&(i.deleteBuffer(c.buffer),t.delete(a))}function r(a,c){if(a.isInterleavedBufferAttribute&&(a=a.data),a.isGLBufferAttribute){const l=t.get(a);(!l||l.version<a.version)&&t.set(a,{buffer:a.buffer,type:a.type,bytesPerElement:a.elementSize,version:a.version});return}const u=t.get(a);if(u===void 0)t.set(a,e(a,c));else if(u.version<a.version){if(u.size!==a.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(u.buffer,a,c),u.version=a.version}}return{get:s,remove:o,update:r}}var Yf=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,$f=`#ifdef USE_ALPHAHASH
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
#endif`,Zf=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,Kf=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,Jf=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,jf=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,Qf=`#ifdef USE_AOMAP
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
#endif`,th=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,eh=`#ifdef USE_BATCHING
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
#endif`,nh=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,ih=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,sh=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,oh=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,rh=`#ifdef USE_IRIDESCENCE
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
#endif`,ah=`#ifdef USE_BUMPMAP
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
#endif`,ch=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,lh=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,uh=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,dh=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,fh=`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,hh=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,ph=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec3 vColor;
#endif`,mh=`#if defined( USE_COLOR_ALPHA )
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
#endif`,gh=`#define PI 3.141592653589793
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
} // validated`,vh=`#ifdef ENVMAP_TYPE_CUBE_UV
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
#endif`,xh=`vec3 transformedNormal = objectNormal;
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
#endif`,_h=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,Mh=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,yh=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,Sh=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,wh="gl_FragColor = linearToOutputTexel( gl_FragColor );",bh=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,Eh=`#ifdef USE_ENVMAP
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
#endif`,Th=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
	
#endif`,Ah=`#ifdef USE_ENVMAP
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
#endif`,Rh=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,Ch=`#ifdef USE_ENVMAP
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
#endif`,Ph=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,Lh=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,Dh=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,Ih=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,Nh=`#ifdef USE_GRADIENTMAP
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
}`,Uh=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,Fh=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,Bh=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,Oh=`uniform bool receiveShadow;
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
#endif`,kh=`#ifdef USE_ENVMAP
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
#endif`,zh=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,Hh=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,Gh=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,Vh=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,Wh=`PhysicalMaterial material;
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
#endif`,Xh=`struct PhysicalMaterial {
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
}`,qh=`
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
#endif`,Yh=`#if defined( RE_IndirectDiffuse )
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
#endif`,$h=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,Zh=`#if defined( USE_LOGDEPTHBUF )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,Kh=`#if defined( USE_LOGDEPTHBUF )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Jh=`#ifdef USE_LOGDEPTHBUF
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,jh=`#ifdef USE_LOGDEPTHBUF
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,Qh=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,t0=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,e0=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,n0=`#if defined( USE_POINTS_UV )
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
#endif`,i0=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,s0=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,o0=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,r0=`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,a0=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,c0=`#ifdef USE_MORPHTARGETS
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
#endif`,l0=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,u0=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,d0=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,f0=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,h0=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,p0=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,m0=`#ifdef USE_NORMALMAP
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
#endif`,g0=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,v0=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,x0=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,_0=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,M0=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,y0=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,S0=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,w0=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,b0=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,E0=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,T0=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,A0=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,R0=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,C0=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,P0=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,L0=`float getShadowMask() {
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
}`,D0=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,I0=`#ifdef USE_SKINNING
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
#endif`,N0=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,U0=`#ifdef USE_SKINNING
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
#endif`,F0=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,B0=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,O0=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,k0=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,z0=`#ifdef USE_TRANSMISSION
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
#endif`,H0=`#ifdef USE_TRANSMISSION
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
#endif`,G0=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,V0=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,W0=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,X0=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`;const q0=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,Y0=`uniform sampler2D t2D;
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
}`,$0=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Z0=`#ifdef ENVMAP_TYPE_CUBE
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
}`,K0=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,J0=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,j0=`#include <common>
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
}`,Q0=`#if DEPTH_PACKING == 3200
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
}`,tp=`#define DISTANCE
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
}`,ep=`#define DISTANCE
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
}`,np=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,ip=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,sp=`uniform float scale;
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
}`,op=`uniform vec3 diffuse;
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
}`,rp=`#include <common>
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
}`,ap=`uniform vec3 diffuse;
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
}`,cp=`#define LAMBERT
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
}`,lp=`#define LAMBERT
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
}`,up=`#define MATCAP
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
}`,dp=`#define MATCAP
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
}`,fp=`#define NORMAL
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
}`,hp=`#define NORMAL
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
}`,pp=`#define PHONG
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
}`,mp=`#define PHONG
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
}`,gp=`#define STANDARD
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
}`,vp=`#define STANDARD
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
}`,xp=`#define TOON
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
}`,_p=`#define TOON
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
}`,Mp=`uniform float size;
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
}`,yp=`uniform vec3 diffuse;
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
}`,Sp=`#include <common>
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
}`,wp=`uniform vec3 color;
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
}`,bp=`uniform float rotation;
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
}`,Ep=`uniform vec3 diffuse;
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
}`,pe={alphahash_fragment:Yf,alphahash_pars_fragment:$f,alphamap_fragment:Zf,alphamap_pars_fragment:Kf,alphatest_fragment:Jf,alphatest_pars_fragment:jf,aomap_fragment:Qf,aomap_pars_fragment:th,batching_pars_vertex:eh,batching_vertex:nh,begin_vertex:ih,beginnormal_vertex:sh,bsdfs:oh,iridescence_fragment:rh,bumpmap_pars_fragment:ah,clipping_planes_fragment:ch,clipping_planes_pars_fragment:lh,clipping_planes_pars_vertex:uh,clipping_planes_vertex:dh,color_fragment:fh,color_pars_fragment:hh,color_pars_vertex:ph,color_vertex:mh,common:gh,cube_uv_reflection_fragment:vh,defaultnormal_vertex:xh,displacementmap_pars_vertex:_h,displacementmap_vertex:Mh,emissivemap_fragment:yh,emissivemap_pars_fragment:Sh,colorspace_fragment:wh,colorspace_pars_fragment:bh,envmap_fragment:Eh,envmap_common_pars_fragment:Th,envmap_pars_fragment:Ah,envmap_pars_vertex:Rh,envmap_physical_pars_fragment:kh,envmap_vertex:Ch,fog_vertex:Ph,fog_pars_vertex:Lh,fog_fragment:Dh,fog_pars_fragment:Ih,gradientmap_pars_fragment:Nh,lightmap_pars_fragment:Uh,lights_lambert_fragment:Fh,lights_lambert_pars_fragment:Bh,lights_pars_begin:Oh,lights_toon_fragment:zh,lights_toon_pars_fragment:Hh,lights_phong_fragment:Gh,lights_phong_pars_fragment:Vh,lights_physical_fragment:Wh,lights_physical_pars_fragment:Xh,lights_fragment_begin:qh,lights_fragment_maps:Yh,lights_fragment_end:$h,logdepthbuf_fragment:Zh,logdepthbuf_pars_fragment:Kh,logdepthbuf_pars_vertex:Jh,logdepthbuf_vertex:jh,map_fragment:Qh,map_pars_fragment:t0,map_particle_fragment:e0,map_particle_pars_fragment:n0,metalnessmap_fragment:i0,metalnessmap_pars_fragment:s0,morphinstance_vertex:o0,morphcolor_vertex:r0,morphnormal_vertex:a0,morphtarget_pars_vertex:c0,morphtarget_vertex:l0,normal_fragment_begin:u0,normal_fragment_maps:d0,normal_pars_fragment:f0,normal_pars_vertex:h0,normal_vertex:p0,normalmap_pars_fragment:m0,clearcoat_normal_fragment_begin:g0,clearcoat_normal_fragment_maps:v0,clearcoat_pars_fragment:x0,iridescence_pars_fragment:_0,opaque_fragment:M0,packing:y0,premultiplied_alpha_fragment:S0,project_vertex:w0,dithering_fragment:b0,dithering_pars_fragment:E0,roughnessmap_fragment:T0,roughnessmap_pars_fragment:A0,shadowmap_pars_fragment:R0,shadowmap_pars_vertex:C0,shadowmap_vertex:P0,shadowmask_pars_fragment:L0,skinbase_vertex:D0,skinning_pars_vertex:I0,skinning_vertex:N0,skinnormal_vertex:U0,specularmap_fragment:F0,specularmap_pars_fragment:B0,tonemapping_fragment:O0,tonemapping_pars_fragment:k0,transmission_fragment:z0,transmission_pars_fragment:H0,uv_pars_fragment:G0,uv_pars_vertex:V0,uv_vertex:W0,worldpos_vertex:X0,background_vert:q0,background_frag:Y0,backgroundCube_vert:$0,backgroundCube_frag:Z0,cube_vert:K0,cube_frag:J0,depth_vert:j0,depth_frag:Q0,distanceRGBA_vert:tp,distanceRGBA_frag:ep,equirect_vert:np,equirect_frag:ip,linedashed_vert:sp,linedashed_frag:op,meshbasic_vert:rp,meshbasic_frag:ap,meshlambert_vert:cp,meshlambert_frag:lp,meshmatcap_vert:up,meshmatcap_frag:dp,meshnormal_vert:fp,meshnormal_frag:hp,meshphong_vert:pp,meshphong_frag:mp,meshphysical_vert:gp,meshphysical_frag:vp,meshtoon_vert:xp,meshtoon_frag:_p,points_vert:Mp,points_frag:yp,shadow_vert:Sp,shadow_frag:wp,sprite_vert:bp,sprite_frag:Ep},Ht={common:{diffuse:{value:new Kt(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new de},alphaMap:{value:null},alphaMapTransform:{value:new de},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new de}},envmap:{envMap:{value:null},envMapRotation:{value:new de},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new de}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new de}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new de},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new de},normalScale:{value:new Nt(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new de},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new de}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new de}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new de}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new Kt(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new Kt(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new de},alphaTest:{value:0},uvTransform:{value:new de}},sprite:{diffuse:{value:new Kt(16777215)},opacity:{value:1},center:{value:new Nt(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new de},alphaMap:{value:null},alphaMapTransform:{value:new de},alphaTest:{value:0}}},jn={basic:{uniforms:xn([Ht.common,Ht.specularmap,Ht.envmap,Ht.aomap,Ht.lightmap,Ht.fog]),vertexShader:pe.meshbasic_vert,fragmentShader:pe.meshbasic_frag},lambert:{uniforms:xn([Ht.common,Ht.specularmap,Ht.envmap,Ht.aomap,Ht.lightmap,Ht.emissivemap,Ht.bumpmap,Ht.normalmap,Ht.displacementmap,Ht.fog,Ht.lights,{emissive:{value:new Kt(0)}}]),vertexShader:pe.meshlambert_vert,fragmentShader:pe.meshlambert_frag},phong:{uniforms:xn([Ht.common,Ht.specularmap,Ht.envmap,Ht.aomap,Ht.lightmap,Ht.emissivemap,Ht.bumpmap,Ht.normalmap,Ht.displacementmap,Ht.fog,Ht.lights,{emissive:{value:new Kt(0)},specular:{value:new Kt(1118481)},shininess:{value:30}}]),vertexShader:pe.meshphong_vert,fragmentShader:pe.meshphong_frag},standard:{uniforms:xn([Ht.common,Ht.envmap,Ht.aomap,Ht.lightmap,Ht.emissivemap,Ht.bumpmap,Ht.normalmap,Ht.displacementmap,Ht.roughnessmap,Ht.metalnessmap,Ht.fog,Ht.lights,{emissive:{value:new Kt(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:pe.meshphysical_vert,fragmentShader:pe.meshphysical_frag},toon:{uniforms:xn([Ht.common,Ht.aomap,Ht.lightmap,Ht.emissivemap,Ht.bumpmap,Ht.normalmap,Ht.displacementmap,Ht.gradientmap,Ht.fog,Ht.lights,{emissive:{value:new Kt(0)}}]),vertexShader:pe.meshtoon_vert,fragmentShader:pe.meshtoon_frag},matcap:{uniforms:xn([Ht.common,Ht.bumpmap,Ht.normalmap,Ht.displacementmap,Ht.fog,{matcap:{value:null}}]),vertexShader:pe.meshmatcap_vert,fragmentShader:pe.meshmatcap_frag},points:{uniforms:xn([Ht.points,Ht.fog]),vertexShader:pe.points_vert,fragmentShader:pe.points_frag},dashed:{uniforms:xn([Ht.common,Ht.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:pe.linedashed_vert,fragmentShader:pe.linedashed_frag},depth:{uniforms:xn([Ht.common,Ht.displacementmap]),vertexShader:pe.depth_vert,fragmentShader:pe.depth_frag},normal:{uniforms:xn([Ht.common,Ht.bumpmap,Ht.normalmap,Ht.displacementmap,{opacity:{value:1}}]),vertexShader:pe.meshnormal_vert,fragmentShader:pe.meshnormal_frag},sprite:{uniforms:xn([Ht.sprite,Ht.fog]),vertexShader:pe.sprite_vert,fragmentShader:pe.sprite_frag},background:{uniforms:{uvTransform:{value:new de},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:pe.background_vert,fragmentShader:pe.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new de}},vertexShader:pe.backgroundCube_vert,fragmentShader:pe.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:pe.cube_vert,fragmentShader:pe.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:pe.equirect_vert,fragmentShader:pe.equirect_frag},distanceRGBA:{uniforms:xn([Ht.common,Ht.displacementmap,{referencePosition:{value:new C},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:pe.distanceRGBA_vert,fragmentShader:pe.distanceRGBA_frag},shadow:{uniforms:xn([Ht.lights,Ht.fog,{color:{value:new Kt(0)},opacity:{value:1}}]),vertexShader:pe.shadow_vert,fragmentShader:pe.shadow_frag}};jn.physical={uniforms:xn([jn.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new de},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new de},clearcoatNormalScale:{value:new Nt(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new de},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new de},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new de},sheen:{value:0},sheenColor:{value:new Kt(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new de},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new de},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new de},transmissionSamplerSize:{value:new Nt},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new de},attenuationDistance:{value:0},attenuationColor:{value:new Kt(0)},specularColor:{value:new Kt(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new de},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new de},anisotropyVector:{value:new Nt},anisotropyMap:{value:null},anisotropyMapTransform:{value:new de}}]),vertexShader:pe.meshphysical_vert,fragmentShader:pe.meshphysical_frag};const No={r:0,b:0,g:0},Ui=new ke,Tp=new Xt;function Ap(i,t,e,n,s,o,r){const a=new Kt(0);let c=o===!0?0:1,u,l,d=null,f=0,h=null;function g(M){let x=M.isScene===!0?M.background:null;return x&&x.isTexture&&(x=(M.backgroundBlurriness>0?e:t).get(x)),x}function v(M){let x=!1;const T=g(M);T===null?p(a,c):T&&T.isColor&&(p(T,1),x=!0);const S=i.xr.getEnvironmentBlendMode();S==="additive"?n.buffers.color.setClear(0,0,0,1,r):S==="alpha-blend"&&n.buffers.color.setClear(0,0,0,0,r),(i.autoClear||x)&&(n.buffers.depth.setTest(!0),n.buffers.depth.setMask(!0),n.buffers.color.setMask(!0),i.clear(i.autoClearColor,i.autoClearDepth,i.autoClearStencil))}function m(M,x){const T=g(x);T&&(T.isCubeTexture||T.mapping===ur)?(l===void 0&&(l=new it(new Ot(1,1,1),new ln({name:"BackgroundCubeMaterial",uniforms:Ps(jn.backgroundCube.uniforms),vertexShader:jn.backgroundCube.vertexShader,fragmentShader:jn.backgroundCube.fragmentShader,side:dn,depthTest:!1,depthWrite:!1,fog:!1})),l.geometry.deleteAttribute("normal"),l.geometry.deleteAttribute("uv"),l.onBeforeRender=function(S,b,R){this.matrixWorld.copyPosition(R.matrixWorld)},Object.defineProperty(l.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),s.update(l)),Ui.copy(x.backgroundRotation),Ui.x*=-1,Ui.y*=-1,Ui.z*=-1,T.isCubeTexture&&T.isRenderTargetTexture===!1&&(Ui.y*=-1,Ui.z*=-1),l.material.uniforms.envMap.value=T,l.material.uniforms.flipEnvMap.value=T.isCubeTexture&&T.isRenderTargetTexture===!1?-1:1,l.material.uniforms.backgroundBlurriness.value=x.backgroundBlurriness,l.material.uniforms.backgroundIntensity.value=x.backgroundIntensity,l.material.uniforms.backgroundRotation.value.setFromMatrix4(Tp.makeRotationFromEuler(Ui)),l.material.toneMapped=Me.getTransfer(T.colorSpace)!==Te,(d!==T||f!==T.version||h!==i.toneMapping)&&(l.material.needsUpdate=!0,d=T,f=T.version,h=i.toneMapping),l.layers.enableAll(),M.unshift(l,l.geometry,l.material,0,0,null)):T&&T.isTexture&&(u===void 0&&(u=new it(new Zn(2,2),new ln({name:"BackgroundMaterial",uniforms:Ps(jn.background.uniforms),vertexShader:jn.background.vertexShader,fragmentShader:jn.background.fragmentShader,side:vi,depthTest:!1,depthWrite:!1,fog:!1})),u.geometry.deleteAttribute("normal"),Object.defineProperty(u.material,"map",{get:function(){return this.uniforms.t2D.value}}),s.update(u)),u.material.uniforms.t2D.value=T,u.material.uniforms.backgroundIntensity.value=x.backgroundIntensity,u.material.toneMapped=Me.getTransfer(T.colorSpace)!==Te,T.matrixAutoUpdate===!0&&T.updateMatrix(),u.material.uniforms.uvTransform.value.copy(T.matrix),(d!==T||f!==T.version||h!==i.toneMapping)&&(u.material.needsUpdate=!0,d=T,f=T.version,h=i.toneMapping),u.layers.enableAll(),M.unshift(u,u.geometry,u.material,0,0,null))}function p(M,x){M.getRGB(No,mu(i)),n.buffers.color.setClear(No.r,No.g,No.b,x,r)}function _(){l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0),u!==void 0&&(u.geometry.dispose(),u.material.dispose(),u=void 0)}return{getClearColor:function(){return a},setClearColor:function(M,x=1){a.set(M),c=x,p(a,c)},getClearAlpha:function(){return c},setClearAlpha:function(M){c=M,p(a,c)},render:v,addToRenderList:m,dispose:_}}function Rp(i,t){const e=i.getParameter(i.MAX_VERTEX_ATTRIBS),n={},s=f(null);let o=s,r=!1;function a(y,w,I,L,k){let q=!1;const H=d(L,I,w);o!==H&&(o=H,u(o.object)),q=h(y,L,I,k),q&&g(y,L,I,k),k!==null&&t.update(k,i.ELEMENT_ARRAY_BUFFER),(q||r)&&(r=!1,x(y,w,I,L),k!==null&&i.bindBuffer(i.ELEMENT_ARRAY_BUFFER,t.get(k).buffer))}function c(){return i.createVertexArray()}function u(y){return i.bindVertexArray(y)}function l(y){return i.deleteVertexArray(y)}function d(y,w,I){const L=I.wireframe===!0;let k=n[y.id];k===void 0&&(k={},n[y.id]=k);let q=k[w.id];q===void 0&&(q={},k[w.id]=q);let H=q[L];return H===void 0&&(H=f(c()),q[L]=H),H}function f(y){const w=[],I=[],L=[];for(let k=0;k<e;k++)w[k]=0,I[k]=0,L[k]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:w,enabledAttributes:I,attributeDivisors:L,object:y,attributes:{},index:null}}function h(y,w,I,L){const k=o.attributes,q=w.attributes;let H=0;const G=I.getAttributes();for(const F in G)if(G[F].location>=0){const W=k[F];let tt=q[F];if(tt===void 0&&(F==="instanceMatrix"&&y.instanceMatrix&&(tt=y.instanceMatrix),F==="instanceColor"&&y.instanceColor&&(tt=y.instanceColor)),W===void 0||W.attribute!==tt||tt&&W.data!==tt.data)return!0;H++}return o.attributesNum!==H||o.index!==L}function g(y,w,I,L){const k={},q=w.attributes;let H=0;const G=I.getAttributes();for(const F in G)if(G[F].location>=0){let W=q[F];W===void 0&&(F==="instanceMatrix"&&y.instanceMatrix&&(W=y.instanceMatrix),F==="instanceColor"&&y.instanceColor&&(W=y.instanceColor));const tt={};tt.attribute=W,W&&W.data&&(tt.data=W.data),k[F]=tt,H++}o.attributes=k,o.attributesNum=H,o.index=L}function v(){const y=o.newAttributes;for(let w=0,I=y.length;w<I;w++)y[w]=0}function m(y){p(y,0)}function p(y,w){const I=o.newAttributes,L=o.enabledAttributes,k=o.attributeDivisors;I[y]=1,L[y]===0&&(i.enableVertexAttribArray(y),L[y]=1),k[y]!==w&&(i.vertexAttribDivisor(y,w),k[y]=w)}function _(){const y=o.newAttributes,w=o.enabledAttributes;for(let I=0,L=w.length;I<L;I++)w[I]!==y[I]&&(i.disableVertexAttribArray(I),w[I]=0)}function M(y,w,I,L,k,q,H){H===!0?i.vertexAttribIPointer(y,w,I,k,q):i.vertexAttribPointer(y,w,I,L,k,q)}function x(y,w,I,L){v();const k=L.attributes,q=I.getAttributes(),H=w.defaultAttributeValues;for(const G in q){const F=q[G];if(F.location>=0){let X=k[G];if(X===void 0&&(G==="instanceMatrix"&&y.instanceMatrix&&(X=y.instanceMatrix),G==="instanceColor"&&y.instanceColor&&(X=y.instanceColor)),X!==void 0){const W=X.normalized,tt=X.itemSize,K=t.get(X);if(K===void 0)continue;const st=K.buffer,A=K.type,O=K.bytesPerElement,$=A===i.INT||A===i.UNSIGNED_INT||X.gpuType===ja;if(X.isInterleavedBufferAttribute){const B=X.data,V=B.stride,Z=X.offset;if(B.isInstancedInterleavedBuffer){for(let j=0;j<F.locationSize;j++)p(F.location+j,B.meshPerAttribute);y.isInstancedMesh!==!0&&L._maxInstanceCount===void 0&&(L._maxInstanceCount=B.meshPerAttribute*B.count)}else for(let j=0;j<F.locationSize;j++)m(F.location+j);i.bindBuffer(i.ARRAY_BUFFER,st);for(let j=0;j<F.locationSize;j++)M(F.location+j,tt/F.locationSize,A,W,V*O,(Z+tt/F.locationSize*j)*O,$)}else{if(X.isInstancedBufferAttribute){for(let B=0;B<F.locationSize;B++)p(F.location+B,X.meshPerAttribute);y.isInstancedMesh!==!0&&L._maxInstanceCount===void 0&&(L._maxInstanceCount=X.meshPerAttribute*X.count)}else for(let B=0;B<F.locationSize;B++)m(F.location+B);i.bindBuffer(i.ARRAY_BUFFER,st);for(let B=0;B<F.locationSize;B++)M(F.location+B,tt/F.locationSize,A,W,tt*O,tt/F.locationSize*B*O,$)}}else if(H!==void 0){const W=H[G];if(W!==void 0)switch(W.length){case 2:i.vertexAttrib2fv(F.location,W);break;case 3:i.vertexAttrib3fv(F.location,W);break;case 4:i.vertexAttrib4fv(F.location,W);break;default:i.vertexAttrib1fv(F.location,W)}}}}_()}function T(){R();for(const y in n){const w=n[y];for(const I in w){const L=w[I];for(const k in L)l(L[k].object),delete L[k];delete w[I]}delete n[y]}}function S(y){if(n[y.id]===void 0)return;const w=n[y.id];for(const I in w){const L=w[I];for(const k in L)l(L[k].object),delete L[k];delete w[I]}delete n[y.id]}function b(y){for(const w in n){const I=n[w];if(I[y.id]===void 0)continue;const L=I[y.id];for(const k in L)l(L[k].object),delete L[k];delete I[y.id]}}function R(){E(),r=!0,o!==s&&(o=s,u(o.object))}function E(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:a,reset:R,resetDefaultState:E,dispose:T,releaseStatesOfGeometry:S,releaseStatesOfProgram:b,initAttributes:v,enableAttribute:m,disableUnusedAttributes:_}}function Cp(i,t,e){let n;function s(u){n=u}function o(u,l){i.drawArrays(n,u,l),e.update(l,n,1)}function r(u,l,d){d!==0&&(i.drawArraysInstanced(n,u,l,d),e.update(l,n,d))}function a(u,l,d){if(d===0)return;t.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,u,0,l,0,d);let h=0;for(let g=0;g<d;g++)h+=l[g];e.update(h,n,1)}function c(u,l,d,f){if(d===0)return;const h=t.get("WEBGL_multi_draw");if(h===null)for(let g=0;g<u.length;g++)r(u[g],l[g],f[g]);else{h.multiDrawArraysInstancedWEBGL(n,u,0,l,0,f,0,d);let g=0;for(let v=0;v<d;v++)g+=l[v]*f[v];e.update(g,n,1)}}this.setMode=s,this.render=o,this.renderInstances=r,this.renderMultiDraw=a,this.renderMultiDrawInstances=c}function Pp(i,t,e,n){let s;function o(){if(s!==void 0)return s;if(t.has("EXT_texture_filter_anisotropic")===!0){const b=t.get("EXT_texture_filter_anisotropic");s=i.getParameter(b.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function r(b){return!(b!==En&&n.convert(b)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_FORMAT))}function a(b){const R=b===Tn&&(t.has("EXT_color_buffer_half_float")||t.has("EXT_color_buffer_float"));return!(b!==ei&&n.convert(b)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_TYPE)&&b!==Qn&&!R)}function c(b){if(b==="highp"){if(i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.HIGH_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.HIGH_FLOAT).precision>0)return"highp";b="mediump"}return b==="mediump"&&i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.MEDIUM_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let u=e.precision!==void 0?e.precision:"highp";const l=c(u);l!==u&&(console.warn("THREE.WebGLRenderer:",u,"not supported, using",l,"instead."),u=l);const d=e.logarithmicDepthBuffer===!0,f=e.reverseDepthBuffer===!0&&t.has("EXT_clip_control"),h=i.getParameter(i.MAX_TEXTURE_IMAGE_UNITS),g=i.getParameter(i.MAX_VERTEX_TEXTURE_IMAGE_UNITS),v=i.getParameter(i.MAX_TEXTURE_SIZE),m=i.getParameter(i.MAX_CUBE_MAP_TEXTURE_SIZE),p=i.getParameter(i.MAX_VERTEX_ATTRIBS),_=i.getParameter(i.MAX_VERTEX_UNIFORM_VECTORS),M=i.getParameter(i.MAX_VARYING_VECTORS),x=i.getParameter(i.MAX_FRAGMENT_UNIFORM_VECTORS),T=g>0,S=i.getParameter(i.MAX_SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:o,getMaxPrecision:c,textureFormatReadable:r,textureTypeReadable:a,precision:u,logarithmicDepthBuffer:d,reverseDepthBuffer:f,maxTextures:h,maxVertexTextures:g,maxTextureSize:v,maxCubemapSize:m,maxAttributes:p,maxVertexUniforms:_,maxVaryings:M,maxFragmentUniforms:x,vertexTextures:T,maxSamples:S}}function Lp(i){const t=this;let e=null,n=0,s=!1,o=!1;const r=new Ti,a=new de,c={value:null,needsUpdate:!1};this.uniform=c,this.numPlanes=0,this.numIntersection=0,this.init=function(d,f){const h=d.length!==0||f||n!==0||s;return s=f,n=d.length,h},this.beginShadows=function(){o=!0,l(null)},this.endShadows=function(){o=!1},this.setGlobalState=function(d,f){e=l(d,f,0)},this.setState=function(d,f,h){const g=d.clippingPlanes,v=d.clipIntersection,m=d.clipShadows,p=i.get(d);if(!s||g===null||g.length===0||o&&!m)o?l(null):u();else{const _=o?0:n,M=_*4;let x=p.clippingState||null;c.value=x,x=l(g,f,M,h);for(let T=0;T!==M;++T)x[T]=e[T];p.clippingState=x,this.numIntersection=v?this.numPlanes:0,this.numPlanes+=_}};function u(){c.value!==e&&(c.value=e,c.needsUpdate=n>0),t.numPlanes=n,t.numIntersection=0}function l(d,f,h,g){const v=d!==null?d.length:0;let m=null;if(v!==0){if(m=c.value,g!==!0||m===null){const p=h+v*4,_=f.matrixWorldInverse;a.getNormalMatrix(_),(m===null||m.length<p)&&(m=new Float32Array(p));for(let M=0,x=h;M!==v;++M,x+=4)r.copy(d[M]).applyMatrix4(_,a),r.normal.toArray(m,x),m[x+3]=r.constant}c.value=m,c.needsUpdate=!0}return t.numPlanes=v,t.numIntersection=0,m}}function Dp(i){let t=new WeakMap;function e(r,a){return a===da?r.mapping=Es:a===fa&&(r.mapping=Ts),r}function n(r){if(r&&r.isTexture){const a=r.mapping;if(a===da||a===fa)if(t.has(r)){const c=t.get(r).texture;return e(c,r.mapping)}else{const c=r.image;if(c&&c.height>0){const u=new nr(c.height);return u.fromEquirectangularTexture(i,r),t.set(r,u),r.addEventListener("dispose",s),e(u.texture,r.mapping)}else return null}}return r}function s(r){const a=r.target;a.removeEventListener("dispose",s);const c=t.get(a);c!==void 0&&(t.delete(a),c.dispose())}function o(){t=new WeakMap}return{get:n,dispose:o}}const Ms=4,cl=[.125,.215,.35,.446,.526,.582],Gi=20,qr=new xc,ll=new Kt;let Yr=null,$r=0,Zr=0,Kr=!1;const zi=(1+Math.sqrt(5))/2,gs=1/zi,ul=[new C(-zi,gs,0),new C(zi,gs,0),new C(-gs,0,zi),new C(gs,0,zi),new C(0,zi,-gs),new C(0,zi,gs),new C(-1,1,-1),new C(1,1,-1),new C(-1,1,1),new C(1,1,1)],Ip=new C;class Xa{constructor(t){this._renderer=t,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(t,e=0,n=.1,s=100,o={}){const{size:r=256,position:a=Ip}=o;Yr=this._renderer.getRenderTarget(),$r=this._renderer.getActiveCubeFace(),Zr=this._renderer.getActiveMipmapLevel(),Kr=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(r);const c=this._allocateTargets();return c.depthBuffer=!0,this._sceneToCubeUV(t,n,s,c,a),e>0&&this._blur(c,0,0,e),this._applyPMREM(c),this._cleanup(c),c}fromEquirectangular(t,e=null){return this._fromTexture(t,e)}fromCubemap(t,e=null){return this._fromTexture(t,e)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=hl(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=fl(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose()}_setSize(t){this._lodMax=Math.floor(Math.log2(t)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let t=0;t<this._lodPlanes.length;t++)this._lodPlanes[t].dispose()}_cleanup(t){this._renderer.setRenderTarget(Yr,$r,Zr),this._renderer.xr.enabled=Kr,t.scissorTest=!1,Uo(t,0,0,t.width,t.height)}_fromTexture(t,e){t.mapping===Es||t.mapping===Ts?this._setSize(t.image.length===0?16:t.image[0].width||t.image[0].image.width):this._setSize(t.image.width/4),Yr=this._renderer.getRenderTarget(),$r=this._renderer.getActiveCubeFace(),Zr=this._renderer.getActiveMipmapLevel(),Kr=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;const n=e||this._allocateTargets();return this._textureToCubeUV(t,n),this._applyPMREM(n),this._cleanup(n),n}_allocateTargets(){const t=3*Math.max(this._cubeSize,112),e=4*this._cubeSize,n={magFilter:Oe,minFilter:Oe,generateMipmaps:!1,type:Tn,format:En,colorSpace:zn,depthBuffer:!1},s=dl(t,e,n);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==t||this._pingPongRenderTarget.height!==e){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=dl(t,e,n);const{_lodMax:o}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=Np(o)),this._blurMaterial=Up(o,t,e)}return s}_compileMaterial(t){const e=new it(this._lodPlanes[0],t);this._renderer.compile(e,qr)}_sceneToCubeUV(t,e,n,s,o){const c=new _n(90,1,e,n),u=[1,-1,1,1,1,1],l=[1,1,1,-1,-1,-1],d=this._renderer,f=d.autoClear,h=d.toneMapping;d.getClearColor(ll),d.toneMapping=Dn,d.autoClear=!1;const g=new gi({name:"PMREM.Background",side:dn,depthWrite:!1,depthTest:!1}),v=new it(new Ot,g);let m=!1;const p=t.background;p?p.isColor&&(g.color.copy(p),t.background=null,m=!0):(g.color.copy(ll),m=!0);for(let _=0;_<6;_++){const M=_%3;M===0?(c.up.set(0,u[_],0),c.position.set(o.x,o.y,o.z),c.lookAt(o.x+l[_],o.y,o.z)):M===1?(c.up.set(0,0,u[_]),c.position.set(o.x,o.y,o.z),c.lookAt(o.x,o.y+l[_],o.z)):(c.up.set(0,u[_],0),c.position.set(o.x,o.y,o.z),c.lookAt(o.x,o.y,o.z+l[_]));const x=this._cubeSize;Uo(s,M*x,_>2?x:0,x,x),d.setRenderTarget(s),m&&d.render(v,c),d.render(t,c)}v.geometry.dispose(),v.material.dispose(),d.toneMapping=h,d.autoClear=f,t.background=p}_textureToCubeUV(t,e){const n=this._renderer,s=t.mapping===Es||t.mapping===Ts;s?(this._cubemapMaterial===null&&(this._cubemapMaterial=hl()),this._cubemapMaterial.uniforms.flipEnvMap.value=t.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=fl());const o=s?this._cubemapMaterial:this._equirectMaterial,r=new it(this._lodPlanes[0],o),a=o.uniforms;a.envMap.value=t;const c=this._cubeSize;Uo(e,0,0,3*c,2*c),n.setRenderTarget(e),n.render(r,qr)}_applyPMREM(t){const e=this._renderer,n=e.autoClear;e.autoClear=!1;const s=this._lodPlanes.length;for(let o=1;o<s;o++){const r=Math.sqrt(this._sigmas[o]*this._sigmas[o]-this._sigmas[o-1]*this._sigmas[o-1]),a=ul[(s-o-1)%ul.length];this._blur(t,o-1,o,r,a)}e.autoClear=n}_blur(t,e,n,s,o){const r=this._pingPongRenderTarget;this._halfBlur(t,r,e,n,s,"latitudinal",o),this._halfBlur(r,t,n,n,s,"longitudinal",o)}_halfBlur(t,e,n,s,o,r,a){const c=this._renderer,u=this._blurMaterial;r!=="latitudinal"&&r!=="longitudinal"&&console.error("blur direction must be either latitudinal or longitudinal!");const l=3,d=new it(this._lodPlanes[s],u),f=u.uniforms,h=this._sizeLods[n]-1,g=isFinite(o)?Math.PI/(2*h):2*Math.PI/(2*Gi-1),v=o/g,m=isFinite(o)?1+Math.floor(l*v):Gi;m>Gi&&console.warn(`sigmaRadians, ${o}, is too large and will clip, as it requested ${m} samples when the maximum is set to ${Gi}`);const p=[];let _=0;for(let b=0;b<Gi;++b){const R=b/v,E=Math.exp(-R*R/2);p.push(E),b===0?_+=E:b<m&&(_+=2*E)}for(let b=0;b<p.length;b++)p[b]=p[b]/_;f.envMap.value=t.texture,f.samples.value=m,f.weights.value=p,f.latitudinal.value=r==="latitudinal",a&&(f.poleAxis.value=a);const{_lodMax:M}=this;f.dTheta.value=g,f.mipInt.value=M-n;const x=this._sizeLods[s],T=3*x*(s>M-Ms?s-M+Ms:0),S=4*(this._cubeSize-x);Uo(e,T,S,3*x,2*x),c.setRenderTarget(e),c.render(d,qr)}}function Np(i){const t=[],e=[],n=[];let s=i;const o=i-Ms+1+cl.length;for(let r=0;r<o;r++){const a=Math.pow(2,s);e.push(a);let c=1/a;r>i-Ms?c=cl[r-i+Ms-1]:r===0&&(c=0),n.push(c);const u=1/(a-2),l=-u,d=1+u,f=[l,l,d,l,d,d,l,l,d,d,l,d],h=6,g=6,v=3,m=2,p=1,_=new Float32Array(v*g*h),M=new Float32Array(m*g*h),x=new Float32Array(p*g*h);for(let S=0;S<h;S++){const b=S%3*2/3-1,R=S>2?0:-1,E=[b,R,0,b+2/3,R,0,b+2/3,R+1,0,b,R,0,b+2/3,R+1,0,b,R+1,0];_.set(E,v*g*S),M.set(f,m*g*S);const y=[S,S,S,S,S,S];x.set(y,p*g*S)}const T=new xe;T.setAttribute("position",new Le(_,v)),T.setAttribute("uv",new Le(M,m)),T.setAttribute("faceIndex",new Le(x,p)),t.push(T),s>Ms&&s--}return{lodPlanes:t,sizeLods:e,sigmas:n}}function dl(i,t,e){const n=new ni(i,t,e);return n.texture.mapping=ur,n.texture.name="PMREM.cubeUv",n.scissorTest=!0,n}function Uo(i,t,e,n,s){i.viewport.set(t,e,n,s),i.scissor.set(t,e,n,s)}function Up(i,t,e){const n=new Float32Array(Gi),s=new C(0,1,0);return new ln({name:"SphericalGaussianBlur",defines:{n:Gi,CUBEUV_TEXEL_WIDTH:1/t,CUBEUV_TEXEL_HEIGHT:1/e,CUBEUV_MAX_MIP:`${i}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:n},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:s}},vertexShader:_c(),fragmentShader:`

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
		`,blending:Ai,depthTest:!1,depthWrite:!1})}function fl(){return new ln({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:_c(),fragmentShader:`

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
		`,blending:Ai,depthTest:!1,depthWrite:!1})}function hl(){return new ln({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:_c(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:Ai,depthTest:!1,depthWrite:!1})}function _c(){return`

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
	`}function Fp(i){let t=new WeakMap,e=null;function n(a){if(a&&a.isTexture){const c=a.mapping,u=c===da||c===fa,l=c===Es||c===Ts;if(u||l){let d=t.get(a);const f=d!==void 0?d.texture.pmremVersion:0;if(a.isRenderTargetTexture&&a.pmremVersion!==f)return e===null&&(e=new Xa(i)),d=u?e.fromEquirectangular(a,d):e.fromCubemap(a,d),d.texture.pmremVersion=a.pmremVersion,t.set(a,d),d.texture;if(d!==void 0)return d.texture;{const h=a.image;return u&&h&&h.height>0||l&&h&&s(h)?(e===null&&(e=new Xa(i)),d=u?e.fromEquirectangular(a):e.fromCubemap(a),d.texture.pmremVersion=a.pmremVersion,t.set(a,d),a.addEventListener("dispose",o),d.texture):null}}}return a}function s(a){let c=0;const u=6;for(let l=0;l<u;l++)a[l]!==void 0&&c++;return c===u}function o(a){const c=a.target;c.removeEventListener("dispose",o);const u=t.get(c);u!==void 0&&(t.delete(c),u.dispose())}function r(){t=new WeakMap,e!==null&&(e.dispose(),e=null)}return{get:n,dispose:r}}function Bp(i){const t={};function e(n){if(t[n]!==void 0)return t[n];let s;switch(n){case"WEBGL_depth_texture":s=i.getExtension("WEBGL_depth_texture")||i.getExtension("MOZ_WEBGL_depth_texture")||i.getExtension("WEBKIT_WEBGL_depth_texture");break;case"EXT_texture_filter_anisotropic":s=i.getExtension("EXT_texture_filter_anisotropic")||i.getExtension("MOZ_EXT_texture_filter_anisotropic")||i.getExtension("WEBKIT_EXT_texture_filter_anisotropic");break;case"WEBGL_compressed_texture_s3tc":s=i.getExtension("WEBGL_compressed_texture_s3tc")||i.getExtension("MOZ_WEBGL_compressed_texture_s3tc")||i.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");break;case"WEBGL_compressed_texture_pvrtc":s=i.getExtension("WEBGL_compressed_texture_pvrtc")||i.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");break;default:s=i.getExtension(n)}return t[n]=s,s}return{has:function(n){return e(n)!==null},init:function(){e("EXT_color_buffer_float"),e("WEBGL_clip_cull_distance"),e("OES_texture_float_linear"),e("EXT_color_buffer_half_float"),e("WEBGL_multisampled_render_to_texture"),e("WEBGL_render_shared_exponent")},get:function(n){const s=e(n);return s===null&&ki("THREE.WebGLRenderer: "+n+" extension not supported."),s}}}function Op(i,t,e,n){const s={},o=new WeakMap;function r(d){const f=d.target;f.index!==null&&t.remove(f.index);for(const g in f.attributes)t.remove(f.attributes[g]);f.removeEventListener("dispose",r),delete s[f.id];const h=o.get(f);h&&(t.remove(h),o.delete(f)),n.releaseStatesOfGeometry(f),f.isInstancedBufferGeometry===!0&&delete f._maxInstanceCount,e.memory.geometries--}function a(d,f){return s[f.id]===!0||(f.addEventListener("dispose",r),s[f.id]=!0,e.memory.geometries++),f}function c(d){const f=d.attributes;for(const h in f)t.update(f[h],i.ARRAY_BUFFER)}function u(d){const f=[],h=d.index,g=d.attributes.position;let v=0;if(h!==null){const _=h.array;v=h.version;for(let M=0,x=_.length;M<x;M+=3){const T=_[M+0],S=_[M+1],b=_[M+2];f.push(T,S,S,b,b,T)}}else if(g!==void 0){const _=g.array;v=g.version;for(let M=0,x=_.length/3-1;M<x;M+=3){const T=M+0,S=M+1,b=M+2;f.push(T,S,S,b,b,T)}}else return;const m=new(uu(f)?pu:hu)(f,1);m.version=v;const p=o.get(d);p&&t.remove(p),o.set(d,m)}function l(d){const f=o.get(d);if(f){const h=d.index;h!==null&&f.version<h.version&&u(d)}else u(d);return o.get(d)}return{get:a,update:c,getWireframeAttribute:l}}function kp(i,t,e){let n;function s(f){n=f}let o,r;function a(f){o=f.type,r=f.bytesPerElement}function c(f,h){i.drawElements(n,h,o,f*r),e.update(h,n,1)}function u(f,h,g){g!==0&&(i.drawElementsInstanced(n,h,o,f*r,g),e.update(h,n,g))}function l(f,h,g){if(g===0)return;t.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,h,0,o,f,0,g);let m=0;for(let p=0;p<g;p++)m+=h[p];e.update(m,n,1)}function d(f,h,g,v){if(g===0)return;const m=t.get("WEBGL_multi_draw");if(m===null)for(let p=0;p<f.length;p++)u(f[p]/r,h[p],v[p]);else{m.multiDrawElementsInstancedWEBGL(n,h,0,o,f,0,v,0,g);let p=0;for(let _=0;_<g;_++)p+=h[_]*v[_];e.update(p,n,1)}}this.setMode=s,this.setIndex=a,this.render=c,this.renderInstances=u,this.renderMultiDraw=l,this.renderMultiDrawInstances=d}function zp(i){const t={geometries:0,textures:0},e={frame:0,calls:0,triangles:0,points:0,lines:0};function n(o,r,a){switch(e.calls++,r){case i.TRIANGLES:e.triangles+=a*(o/3);break;case i.LINES:e.lines+=a*(o/2);break;case i.LINE_STRIP:e.lines+=a*(o-1);break;case i.LINE_LOOP:e.lines+=a*o;break;case i.POINTS:e.points+=a*o;break;default:console.error("THREE.WebGLInfo: Unknown draw mode:",r);break}}function s(){e.calls=0,e.triangles=0,e.points=0,e.lines=0}return{memory:t,render:e,programs:null,autoReset:!0,reset:s,update:n}}function Hp(i,t,e){const n=new WeakMap,s=new be;function o(r,a,c){const u=r.morphTargetInfluences,l=a.morphAttributes.position||a.morphAttributes.normal||a.morphAttributes.color,d=l!==void 0?l.length:0;let f=n.get(a);if(f===void 0||f.count!==d){let y=function(){R.dispose(),n.delete(a),a.removeEventListener("dispose",y)};var h=y;f!==void 0&&f.texture.dispose();const g=a.morphAttributes.position!==void 0,v=a.morphAttributes.normal!==void 0,m=a.morphAttributes.color!==void 0,p=a.morphAttributes.position||[],_=a.morphAttributes.normal||[],M=a.morphAttributes.color||[];let x=0;g===!0&&(x=1),v===!0&&(x=2),m===!0&&(x=3);let T=a.attributes.position.count*x,S=1;T>t.maxTextureSize&&(S=Math.ceil(T/t.maxTextureSize),T=t.maxTextureSize);const b=new Float32Array(T*S*4*d),R=new du(b,T,S,d);R.type=Qn,R.needsUpdate=!0;const E=x*4;for(let w=0;w<d;w++){const I=p[w],L=_[w],k=M[w],q=T*S*4*w;for(let H=0;H<I.count;H++){const G=H*E;g===!0&&(s.fromBufferAttribute(I,H),b[q+G+0]=s.x,b[q+G+1]=s.y,b[q+G+2]=s.z,b[q+G+3]=0),v===!0&&(s.fromBufferAttribute(L,H),b[q+G+4]=s.x,b[q+G+5]=s.y,b[q+G+6]=s.z,b[q+G+7]=0),m===!0&&(s.fromBufferAttribute(k,H),b[q+G+8]=s.x,b[q+G+9]=s.y,b[q+G+10]=s.z,b[q+G+11]=k.itemSize===4?s.w:1)}}f={count:d,texture:R,size:new Nt(T,S)},n.set(a,f),a.addEventListener("dispose",y)}if(r.isInstancedMesh===!0&&r.morphTexture!==null)c.getUniforms().setValue(i,"morphTexture",r.morphTexture,e);else{let g=0;for(let m=0;m<u.length;m++)g+=u[m];const v=a.morphTargetsRelative?1:1-g;c.getUniforms().setValue(i,"morphTargetBaseInfluence",v),c.getUniforms().setValue(i,"morphTargetInfluences",u)}c.getUniforms().setValue(i,"morphTargetsTexture",f.texture,e),c.getUniforms().setValue(i,"morphTargetsTextureSize",f.size)}return{update:o}}function Gp(i,t,e,n){let s=new WeakMap;function o(c){const u=n.render.frame,l=c.geometry,d=t.get(c,l);if(s.get(d)!==u&&(t.update(d),s.set(d,u)),c.isInstancedMesh&&(c.hasEventListener("dispose",a)===!1&&c.addEventListener("dispose",a),s.get(c)!==u&&(e.update(c.instanceMatrix,i.ARRAY_BUFFER),c.instanceColor!==null&&e.update(c.instanceColor,i.ARRAY_BUFFER),s.set(c,u))),c.isSkinnedMesh){const f=c.skeleton;s.get(f)!==u&&(f.update(),s.set(f,u))}return d}function r(){s=new WeakMap}function a(c){const u=c.target;u.removeEventListener("dispose",a),e.remove(u.instanceMatrix),u.instanceColor!==null&&e.remove(u.instanceColor)}return{update:o,dispose:r}}const bu=new fn,pl=new Mu(1,1),Eu=new du,Tu=new $d,Au=new vu,ml=[],gl=[],vl=new Float32Array(16),xl=new Float32Array(9),_l=new Float32Array(4);function Us(i,t,e){const n=i[0];if(n<=0||n>0)return i;const s=t*e;let o=ml[s];if(o===void 0&&(o=new Float32Array(s),ml[s]=o),t!==0){n.toArray(o,0);for(let r=1,a=0;r!==t;++r)a+=e,i[r].toArray(o,a)}return o}function $e(i,t){if(i.length!==t.length)return!1;for(let e=0,n=i.length;e<n;e++)if(i[e]!==t[e])return!1;return!0}function Ze(i,t){for(let e=0,n=t.length;e<n;e++)i[e]=t[e]}function hr(i,t){let e=gl[t];e===void 0&&(e=new Int32Array(t),gl[t]=e);for(let n=0;n!==t;++n)e[n]=i.allocateTextureUnit();return e}function Vp(i,t){const e=this.cache;e[0]!==t&&(i.uniform1f(this.addr,t),e[0]=t)}function Wp(i,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2f(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if($e(e,t))return;i.uniform2fv(this.addr,t),Ze(e,t)}}function Xp(i,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3f(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else if(t.r!==void 0)(e[0]!==t.r||e[1]!==t.g||e[2]!==t.b)&&(i.uniform3f(this.addr,t.r,t.g,t.b),e[0]=t.r,e[1]=t.g,e[2]=t.b);else{if($e(e,t))return;i.uniform3fv(this.addr,t),Ze(e,t)}}function qp(i,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4f(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if($e(e,t))return;i.uniform4fv(this.addr,t),Ze(e,t)}}function Yp(i,t){const e=this.cache,n=t.elements;if(n===void 0){if($e(e,t))return;i.uniformMatrix2fv(this.addr,!1,t),Ze(e,t)}else{if($e(e,n))return;_l.set(n),i.uniformMatrix2fv(this.addr,!1,_l),Ze(e,n)}}function $p(i,t){const e=this.cache,n=t.elements;if(n===void 0){if($e(e,t))return;i.uniformMatrix3fv(this.addr,!1,t),Ze(e,t)}else{if($e(e,n))return;xl.set(n),i.uniformMatrix3fv(this.addr,!1,xl),Ze(e,n)}}function Zp(i,t){const e=this.cache,n=t.elements;if(n===void 0){if($e(e,t))return;i.uniformMatrix4fv(this.addr,!1,t),Ze(e,t)}else{if($e(e,n))return;vl.set(n),i.uniformMatrix4fv(this.addr,!1,vl),Ze(e,n)}}function Kp(i,t){const e=this.cache;e[0]!==t&&(i.uniform1i(this.addr,t),e[0]=t)}function Jp(i,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2i(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if($e(e,t))return;i.uniform2iv(this.addr,t),Ze(e,t)}}function jp(i,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3i(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if($e(e,t))return;i.uniform3iv(this.addr,t),Ze(e,t)}}function Qp(i,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4i(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if($e(e,t))return;i.uniform4iv(this.addr,t),Ze(e,t)}}function tm(i,t){const e=this.cache;e[0]!==t&&(i.uniform1ui(this.addr,t),e[0]=t)}function em(i,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2ui(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if($e(e,t))return;i.uniform2uiv(this.addr,t),Ze(e,t)}}function nm(i,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3ui(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if($e(e,t))return;i.uniform3uiv(this.addr,t),Ze(e,t)}}function im(i,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4ui(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if($e(e,t))return;i.uniform4uiv(this.addr,t),Ze(e,t)}}function sm(i,t,e){const n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let o;this.type===i.SAMPLER_2D_SHADOW?(pl.compareFunction=lu,o=pl):o=bu,e.setTexture2D(t||o,s)}function om(i,t,e){const n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTexture3D(t||Tu,s)}function rm(i,t,e){const n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTextureCube(t||Au,s)}function am(i,t,e){const n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTexture2DArray(t||Eu,s)}function cm(i){switch(i){case 5126:return Vp;case 35664:return Wp;case 35665:return Xp;case 35666:return qp;case 35674:return Yp;case 35675:return $p;case 35676:return Zp;case 5124:case 35670:return Kp;case 35667:case 35671:return Jp;case 35668:case 35672:return jp;case 35669:case 35673:return Qp;case 5125:return tm;case 36294:return em;case 36295:return nm;case 36296:return im;case 35678:case 36198:case 36298:case 36306:case 35682:return sm;case 35679:case 36299:case 36307:return om;case 35680:case 36300:case 36308:case 36293:return rm;case 36289:case 36303:case 36311:case 36292:return am}}function lm(i,t){i.uniform1fv(this.addr,t)}function um(i,t){const e=Us(t,this.size,2);i.uniform2fv(this.addr,e)}function dm(i,t){const e=Us(t,this.size,3);i.uniform3fv(this.addr,e)}function fm(i,t){const e=Us(t,this.size,4);i.uniform4fv(this.addr,e)}function hm(i,t){const e=Us(t,this.size,4);i.uniformMatrix2fv(this.addr,!1,e)}function pm(i,t){const e=Us(t,this.size,9);i.uniformMatrix3fv(this.addr,!1,e)}function mm(i,t){const e=Us(t,this.size,16);i.uniformMatrix4fv(this.addr,!1,e)}function gm(i,t){i.uniform1iv(this.addr,t)}function vm(i,t){i.uniform2iv(this.addr,t)}function xm(i,t){i.uniform3iv(this.addr,t)}function _m(i,t){i.uniform4iv(this.addr,t)}function Mm(i,t){i.uniform1uiv(this.addr,t)}function ym(i,t){i.uniform2uiv(this.addr,t)}function Sm(i,t){i.uniform3uiv(this.addr,t)}function wm(i,t){i.uniform4uiv(this.addr,t)}function bm(i,t,e){const n=this.cache,s=t.length,o=hr(e,s);$e(n,o)||(i.uniform1iv(this.addr,o),Ze(n,o));for(let r=0;r!==s;++r)e.setTexture2D(t[r]||bu,o[r])}function Em(i,t,e){const n=this.cache,s=t.length,o=hr(e,s);$e(n,o)||(i.uniform1iv(this.addr,o),Ze(n,o));for(let r=0;r!==s;++r)e.setTexture3D(t[r]||Tu,o[r])}function Tm(i,t,e){const n=this.cache,s=t.length,o=hr(e,s);$e(n,o)||(i.uniform1iv(this.addr,o),Ze(n,o));for(let r=0;r!==s;++r)e.setTextureCube(t[r]||Au,o[r])}function Am(i,t,e){const n=this.cache,s=t.length,o=hr(e,s);$e(n,o)||(i.uniform1iv(this.addr,o),Ze(n,o));for(let r=0;r!==s;++r)e.setTexture2DArray(t[r]||Eu,o[r])}function Rm(i){switch(i){case 5126:return lm;case 35664:return um;case 35665:return dm;case 35666:return fm;case 35674:return hm;case 35675:return pm;case 35676:return mm;case 5124:case 35670:return gm;case 35667:case 35671:return vm;case 35668:case 35672:return xm;case 35669:case 35673:return _m;case 5125:return Mm;case 36294:return ym;case 36295:return Sm;case 36296:return wm;case 35678:case 36198:case 36298:case 36306:case 35682:return bm;case 35679:case 36299:case 36307:return Em;case 35680:case 36300:case 36308:case 36293:return Tm;case 36289:case 36303:case 36311:case 36292:return Am}}class Cm{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.setValue=cm(e.type)}}class Pm{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.size=e.size,this.setValue=Rm(e.type)}}class Lm{constructor(t){this.id=t,this.seq=[],this.map={}}setValue(t,e,n){const s=this.seq;for(let o=0,r=s.length;o!==r;++o){const a=s[o];a.setValue(t,e[a.id],n)}}}const Jr=/(\w+)(\])?(\[|\.)?/g;function Ml(i,t){i.seq.push(t),i.map[t.id]=t}function Dm(i,t,e){const n=i.name,s=n.length;for(Jr.lastIndex=0;;){const o=Jr.exec(n),r=Jr.lastIndex;let a=o[1];const c=o[2]==="]",u=o[3];if(c&&(a=a|0),u===void 0||u==="["&&r+2===s){Ml(e,u===void 0?new Cm(a,i,t):new Pm(a,i,t));break}else{let d=e.map[a];d===void 0&&(d=new Lm(a),Ml(e,d)),e=d}}}class Zo{constructor(t,e){this.seq=[],this.map={};const n=t.getProgramParameter(e,t.ACTIVE_UNIFORMS);for(let s=0;s<n;++s){const o=t.getActiveUniform(e,s),r=t.getUniformLocation(e,o.name);Dm(o,r,this)}}setValue(t,e,n,s){const o=this.map[e];o!==void 0&&o.setValue(t,n,s)}setOptional(t,e,n){const s=e[n];s!==void 0&&this.setValue(t,n,s)}static upload(t,e,n,s){for(let o=0,r=e.length;o!==r;++o){const a=e[o],c=n[a.id];c.needsUpdate!==!1&&a.setValue(t,c.value,s)}}static seqWithValue(t,e){const n=[];for(let s=0,o=t.length;s!==o;++s){const r=t[s];r.id in e&&n.push(r)}return n}}function yl(i,t,e){const n=i.createShader(t);return i.shaderSource(n,e),i.compileShader(n),n}const Im=37297;let Nm=0;function Um(i,t){const e=i.split(`
`),n=[],s=Math.max(t-6,0),o=Math.min(t+6,e.length);for(let r=s;r<o;r++){const a=r+1;n.push(`${a===t?">":" "} ${a}: ${e[r]}`)}return n.join(`
`)}const Sl=new de;function Fm(i){Me._getMatrix(Sl,Me.workingColorSpace,i);const t=`mat3( ${Sl.elements.map(e=>e.toFixed(4))} )`;switch(Me.getTransfer(i)){case jo:return[t,"LinearTransferOETF"];case Te:return[t,"sRGBTransferOETF"];default:return console.warn("THREE.WebGLProgram: Unsupported color space: ",i),[t,"LinearTransferOETF"]}}function wl(i,t,e){const n=i.getShaderParameter(t,i.COMPILE_STATUS),s=i.getShaderInfoLog(t).trim();if(n&&s==="")return"";const o=/ERROR: 0:(\d+)/.exec(s);if(o){const r=parseInt(o[1]);return e.toUpperCase()+`

`+s+`

`+Um(i.getShaderSource(t),r)}else return s}function Bm(i,t){const e=Fm(t);return[`vec4 ${i}( vec4 value ) {`,`	return ${e[1]}( vec4( value.rgb * ${e[0]}, value.a ) );`,"}"].join(`
`)}function Om(i,t){let e;switch(t){case ad:e="Linear";break;case cd:e="Reinhard";break;case ld:e="Cineon";break;case ud:e="ACESFilmic";break;case jl:e="AgX";break;case fd:e="Neutral";break;case dd:e="Custom";break;default:console.warn("THREE.WebGLProgram: Unsupported toneMapping:",t),e="Linear"}return"vec3 "+i+"( vec3 color ) { return "+e+"ToneMapping( color ); }"}const Fo=new C;function km(){Me.getLuminanceCoefficients(Fo);const i=Fo.x.toFixed(4),t=Fo.y.toFixed(4),e=Fo.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${i}, ${t}, ${e} );`,"	return dot( weights, rgb );","}"].join(`
`)}function zm(i){return[i.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",i.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(js).join(`
`)}function Hm(i){const t=[];for(const e in i){const n=i[e];n!==!1&&t.push("#define "+e+" "+n)}return t.join(`
`)}function Gm(i,t){const e={},n=i.getProgramParameter(t,i.ACTIVE_ATTRIBUTES);for(let s=0;s<n;s++){const o=i.getActiveAttrib(t,s),r=o.name;let a=1;o.type===i.FLOAT_MAT2&&(a=2),o.type===i.FLOAT_MAT3&&(a=3),o.type===i.FLOAT_MAT4&&(a=4),e[r]={type:o.type,location:i.getAttribLocation(t,r),locationSize:a}}return e}function js(i){return i!==""}function bl(i,t){const e=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return i.replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,e).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows)}function El(i,t){return i.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}const Vm=/^[ \t]*#include +<([\w\d./]+)>/gm;function qa(i){return i.replace(Vm,Xm)}const Wm=new Map;function Xm(i,t){let e=pe[t];if(e===void 0){const n=Wm.get(t);if(n!==void 0)e=pe[n],console.warn('THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',t,n);else throw new Error("Can not resolve #include <"+t+">")}return qa(e)}const qm=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function Tl(i){return i.replace(qm,Ym)}function Ym(i,t,e,n){let s="";for(let o=parseInt(t);o<parseInt(e);o++)s+=n.replace(/\[\s*i\s*\]/g,"[ "+o+" ]").replace(/UNROLLED_LOOP_INDEX/g,o);return s}function Al(i){let t=`precision ${i.precision} float;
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
#define LOW_PRECISION`),t}function $m(i){let t="SHADOWMAP_TYPE_BASIC";return i.shadowMapType===Jl?t="SHADOWMAP_TYPE_PCF":i.shadowMapType===Ka?t="SHADOWMAP_TYPE_PCF_SOFT":i.shadowMapType===ui&&(t="SHADOWMAP_TYPE_VSM"),t}function Zm(i){let t="ENVMAP_TYPE_CUBE";if(i.envMap)switch(i.envMapMode){case Es:case Ts:t="ENVMAP_TYPE_CUBE";break;case ur:t="ENVMAP_TYPE_CUBE_UV";break}return t}function Km(i){let t="ENVMAP_MODE_REFLECTION";if(i.envMap)switch(i.envMapMode){case Ts:t="ENVMAP_MODE_REFRACTION";break}return t}function Jm(i){let t="ENVMAP_BLENDING_NONE";if(i.envMap)switch(i.combine){case Ja:t="ENVMAP_BLENDING_MULTIPLY";break;case od:t="ENVMAP_BLENDING_MIX";break;case rd:t="ENVMAP_BLENDING_ADD";break}return t}function jm(i){const t=i.envMapCubeUVHeight;if(t===null)return null;const e=Math.log2(t)-2,n=1/t;return{texelWidth:1/(3*Math.max(Math.pow(2,e),112)),texelHeight:n,maxMip:e}}function Qm(i,t,e,n){const s=i.getContext(),o=e.defines;let r=e.vertexShader,a=e.fragmentShader;const c=$m(e),u=Zm(e),l=Km(e),d=Jm(e),f=jm(e),h=zm(e),g=Hm(o),v=s.createProgram();let m,p,_=e.glslVersion?"#version "+e.glslVersion+`
`:"";e.isRawShaderMaterial?(m=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,g].filter(js).join(`
`),m.length>0&&(m+=`
`),p=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,g].filter(js).join(`
`),p.length>0&&(p+=`
`)):(m=[Al(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,g,e.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",e.batching?"#define USE_BATCHING":"",e.batchingColor?"#define USE_BATCHING_COLOR":"",e.instancing?"#define USE_INSTANCING":"",e.instancingColor?"#define USE_INSTANCING_COLOR":"",e.instancingMorph?"#define USE_INSTANCING_MORPH":"",e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.map?"#define USE_MAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+l:"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.displacementMap?"#define USE_DISPLACEMENTMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.mapUv?"#define MAP_UV "+e.mapUv:"",e.alphaMapUv?"#define ALPHAMAP_UV "+e.alphaMapUv:"",e.lightMapUv?"#define LIGHTMAP_UV "+e.lightMapUv:"",e.aoMapUv?"#define AOMAP_UV "+e.aoMapUv:"",e.emissiveMapUv?"#define EMISSIVEMAP_UV "+e.emissiveMapUv:"",e.bumpMapUv?"#define BUMPMAP_UV "+e.bumpMapUv:"",e.normalMapUv?"#define NORMALMAP_UV "+e.normalMapUv:"",e.displacementMapUv?"#define DISPLACEMENTMAP_UV "+e.displacementMapUv:"",e.metalnessMapUv?"#define METALNESSMAP_UV "+e.metalnessMapUv:"",e.roughnessMapUv?"#define ROUGHNESSMAP_UV "+e.roughnessMapUv:"",e.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+e.anisotropyMapUv:"",e.clearcoatMapUv?"#define CLEARCOATMAP_UV "+e.clearcoatMapUv:"",e.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+e.clearcoatNormalMapUv:"",e.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+e.clearcoatRoughnessMapUv:"",e.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+e.iridescenceMapUv:"",e.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+e.iridescenceThicknessMapUv:"",e.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+e.sheenColorMapUv:"",e.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+e.sheenRoughnessMapUv:"",e.specularMapUv?"#define SPECULARMAP_UV "+e.specularMapUv:"",e.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+e.specularColorMapUv:"",e.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+e.specularIntensityMapUv:"",e.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+e.transmissionMapUv:"",e.thicknessMapUv?"#define THICKNESSMAP_UV "+e.thicknessMapUv:"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.flatShading?"#define FLAT_SHADED":"",e.skinning?"#define USE_SKINNING":"",e.morphTargets?"#define USE_MORPHTARGETS":"",e.morphNormals&&e.flatShading===!1?"#define USE_MORPHNORMALS":"",e.morphColors?"#define USE_MORPHCOLORS":"",e.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+e.morphTextureStride:"",e.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+e.morphTargetsCount:"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+c:"",e.sizeAttenuation?"#define USE_SIZEATTENUATION":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",e.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(js).join(`
`),p=[Al(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,g,e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",e.map?"#define USE_MAP":"",e.matcap?"#define USE_MATCAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+u:"",e.envMap?"#define "+l:"",e.envMap?"#define "+d:"",f?"#define CUBEUV_TEXEL_WIDTH "+f.texelWidth:"",f?"#define CUBEUV_TEXEL_HEIGHT "+f.texelHeight:"",f?"#define CUBEUV_MAX_MIP "+f.maxMip+".0":"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoat?"#define USE_CLEARCOAT":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.dispersion?"#define USE_DISPERSION":"",e.iridescence?"#define USE_IRIDESCENCE":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaTest?"#define USE_ALPHATEST":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.sheen?"#define USE_SHEEN":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors||e.instancingColor||e.batchingColor?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.gradientMap?"#define USE_GRADIENTMAP":"",e.flatShading?"#define FLAT_SHADED":"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+c:"",e.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",e.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",e.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",e.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",e.toneMapping!==Dn?"#define TONE_MAPPING":"",e.toneMapping!==Dn?pe.tonemapping_pars_fragment:"",e.toneMapping!==Dn?Om("toneMapping",e.toneMapping):"",e.dithering?"#define DITHERING":"",e.opaque?"#define OPAQUE":"",pe.colorspace_pars_fragment,Bm("linearToOutputTexel",e.outputColorSpace),km(),e.useDepthPacking?"#define DEPTH_PACKING "+e.depthPacking:"",`
`].filter(js).join(`
`)),r=qa(r),r=bl(r,e),r=El(r,e),a=qa(a),a=bl(a,e),a=El(a,e),r=Tl(r),a=Tl(a),e.isRawShaderMaterial!==!0&&(_=`#version 300 es
`,m=[h,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+m,p=["#define varying in",e.glslVersion===Tc?"":"layout(location = 0) out highp vec4 pc_fragColor;",e.glslVersion===Tc?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+p);const M=_+m+r,x=_+p+a,T=yl(s,s.VERTEX_SHADER,M),S=yl(s,s.FRAGMENT_SHADER,x);s.attachShader(v,T),s.attachShader(v,S),e.index0AttributeName!==void 0?s.bindAttribLocation(v,0,e.index0AttributeName):e.morphTargets===!0&&s.bindAttribLocation(v,0,"position"),s.linkProgram(v);function b(w){if(i.debug.checkShaderErrors){const I=s.getProgramInfoLog(v).trim(),L=s.getShaderInfoLog(T).trim(),k=s.getShaderInfoLog(S).trim();let q=!0,H=!0;if(s.getProgramParameter(v,s.LINK_STATUS)===!1)if(q=!1,typeof i.debug.onShaderError=="function")i.debug.onShaderError(s,v,T,S);else{const G=wl(s,T,"vertex"),F=wl(s,S,"fragment");console.error("THREE.WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(v,s.VALIDATE_STATUS)+`

Material Name: `+w.name+`
Material Type: `+w.type+`

Program Info Log: `+I+`
`+G+`
`+F)}else I!==""?console.warn("THREE.WebGLProgram: Program Info Log:",I):(L===""||k==="")&&(H=!1);H&&(w.diagnostics={runnable:q,programLog:I,vertexShader:{log:L,prefix:m},fragmentShader:{log:k,prefix:p}})}s.deleteShader(T),s.deleteShader(S),R=new Zo(s,v),E=Gm(s,v)}let R;this.getUniforms=function(){return R===void 0&&b(this),R};let E;this.getAttributes=function(){return E===void 0&&b(this),E};let y=e.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return y===!1&&(y=s.getProgramParameter(v,Im)),y},this.destroy=function(){n.releaseStatesOfProgram(this),s.deleteProgram(v),this.program=void 0},this.type=e.shaderType,this.name=e.shaderName,this.id=Nm++,this.cacheKey=t,this.usedTimes=1,this.program=v,this.vertexShader=T,this.fragmentShader=S,this}let tg=0;class eg{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(t){const e=t.vertexShader,n=t.fragmentShader,s=this._getShaderStage(e),o=this._getShaderStage(n),r=this._getShaderCacheForMaterial(t);return r.has(s)===!1&&(r.add(s),s.usedTimes++),r.has(o)===!1&&(r.add(o),o.usedTimes++),this}remove(t){const e=this.materialCache.get(t);for(const n of e)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(t),this}getVertexShaderID(t){return this._getShaderStage(t.vertexShader).id}getFragmentShaderID(t){return this._getShaderStage(t.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(t){const e=this.materialCache;let n=e.get(t);return n===void 0&&(n=new Set,e.set(t,n)),n}_getShaderStage(t){const e=this.shaderCache;let n=e.get(t);return n===void 0&&(n=new ng(t),e.set(t,n)),n}}class ng{constructor(t){this.id=tg++,this.code=t,this.usedTimes=0}}function ig(i,t,e,n,s,o,r){const a=new uc,c=new eg,u=new Set,l=[],d=s.logarithmicDepthBuffer,f=s.vertexTextures;let h=s.precision;const g={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function v(E){return u.add(E),E===0?"uv":`uv${E}`}function m(E,y,w,I,L){const k=I.fog,q=L.geometry,H=E.isMeshStandardMaterial?I.environment:null,G=(E.isMeshStandardMaterial?e:t).get(E.envMap||H),F=G&&G.mapping===ur?G.image.height:null,X=g[E.type];E.precision!==null&&(h=s.getMaxPrecision(E.precision),h!==E.precision&&console.warn("THREE.WebGLProgram.getParameters:",E.precision,"not supported, using",h,"instead."));const W=q.morphAttributes.position||q.morphAttributes.normal||q.morphAttributes.color,tt=W!==void 0?W.length:0;let K=0;q.morphAttributes.position!==void 0&&(K=1),q.morphAttributes.normal!==void 0&&(K=2),q.morphAttributes.color!==void 0&&(K=3);let st,A,O,$;if(X){const Vt=jn[X];st=Vt.vertexShader,A=Vt.fragmentShader}else st=E.vertexShader,A=E.fragmentShader,c.update(E),O=c.getVertexShaderID(E),$=c.getFragmentShaderID(E);const B=i.getRenderTarget(),V=i.state.buffers.depth.getReversed(),Z=L.isInstancedMesh===!0,j=L.isBatchedMesh===!0,St=!!E.map,mt=!!E.matcap,ht=!!G,U=!!E.aoMap,dt=!!E.lightMap,at=!!E.bumpMap,At=!!E.normalMap,bt=!!E.displacementMap,Dt=!!E.emissiveMap,gt=!!E.metalnessMap,D=!!E.roughnessMap,P=E.anisotropy>0,J=E.clearcoat>0,ut=E.dispersion>0,vt=E.iridescence>0,ct=E.sheen>0,Ut=E.transmission>0,Ct=P&&!!E.anisotropyMap,It=J&&!!E.clearcoatMap,kt=J&&!!E.clearcoatNormalMap,nt=J&&!!E.clearcoatRoughnessMap,Tt=vt&&!!E.iridescenceMap,Q=vt&&!!E.iridescenceThicknessMap,ft=ct&&!!E.sheenColorMap,pt=ct&&!!E.sheenRoughnessMap,Rt=!!E.specularMap,Et=!!E.specularColorMap,Mt=!!E.specularIntensityMap,z=Ut&&!!E.transmissionMap,et=Ut&&!!E.thicknessMap,Y=!!E.gradientMap,ot=!!E.alphaMap,xt=E.alphaTest>0,_t=!!E.alphaHash,Pt=!!E.extensions;let zt=Dn;E.toneMapped&&(B===null||B.isXRRenderTarget===!0)&&(zt=i.toneMapping);const Zt={shaderID:X,shaderType:E.type,shaderName:E.name,vertexShader:st,fragmentShader:A,defines:E.defines,customVertexShaderID:O,customFragmentShaderID:$,isRawShaderMaterial:E.isRawShaderMaterial===!0,glslVersion:E.glslVersion,precision:h,batching:j,batchingColor:j&&L._colorsTexture!==null,instancing:Z,instancingColor:Z&&L.instanceColor!==null,instancingMorph:Z&&L.morphTexture!==null,supportsVertexTextures:f,outputColorSpace:B===null?i.outputColorSpace:B.isXRRenderTarget===!0?B.texture.colorSpace:zn,alphaToCoverage:!!E.alphaToCoverage,map:St,matcap:mt,envMap:ht,envMapMode:ht&&G.mapping,envMapCubeUVHeight:F,aoMap:U,lightMap:dt,bumpMap:at,normalMap:At,displacementMap:f&&bt,emissiveMap:Dt,normalMapObjectSpace:At&&E.normalMapType===md,normalMapTangentSpace:At&&E.normalMapType===rc,metalnessMap:gt,roughnessMap:D,anisotropy:P,anisotropyMap:Ct,clearcoat:J,clearcoatMap:It,clearcoatNormalMap:kt,clearcoatRoughnessMap:nt,dispersion:ut,iridescence:vt,iridescenceMap:Tt,iridescenceThicknessMap:Q,sheen:ct,sheenColorMap:ft,sheenRoughnessMap:pt,specularMap:Rt,specularColorMap:Et,specularIntensityMap:Mt,transmission:Ut,transmissionMap:z,thicknessMap:et,gradientMap:Y,opaque:E.transparent===!1&&E.blending===ys&&E.alphaToCoverage===!1,alphaMap:ot,alphaTest:xt,alphaHash:_t,combine:E.combine,mapUv:St&&v(E.map.channel),aoMapUv:U&&v(E.aoMap.channel),lightMapUv:dt&&v(E.lightMap.channel),bumpMapUv:at&&v(E.bumpMap.channel),normalMapUv:At&&v(E.normalMap.channel),displacementMapUv:bt&&v(E.displacementMap.channel),emissiveMapUv:Dt&&v(E.emissiveMap.channel),metalnessMapUv:gt&&v(E.metalnessMap.channel),roughnessMapUv:D&&v(E.roughnessMap.channel),anisotropyMapUv:Ct&&v(E.anisotropyMap.channel),clearcoatMapUv:It&&v(E.clearcoatMap.channel),clearcoatNormalMapUv:kt&&v(E.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:nt&&v(E.clearcoatRoughnessMap.channel),iridescenceMapUv:Tt&&v(E.iridescenceMap.channel),iridescenceThicknessMapUv:Q&&v(E.iridescenceThicknessMap.channel),sheenColorMapUv:ft&&v(E.sheenColorMap.channel),sheenRoughnessMapUv:pt&&v(E.sheenRoughnessMap.channel),specularMapUv:Rt&&v(E.specularMap.channel),specularColorMapUv:Et&&v(E.specularColorMap.channel),specularIntensityMapUv:Mt&&v(E.specularIntensityMap.channel),transmissionMapUv:z&&v(E.transmissionMap.channel),thicknessMapUv:et&&v(E.thicknessMap.channel),alphaMapUv:ot&&v(E.alphaMap.channel),vertexTangents:!!q.attributes.tangent&&(At||P),vertexColors:E.vertexColors,vertexAlphas:E.vertexColors===!0&&!!q.attributes.color&&q.attributes.color.itemSize===4,pointsUvs:L.isPoints===!0&&!!q.attributes.uv&&(St||ot),fog:!!k,useFog:E.fog===!0,fogExp2:!!k&&k.isFogExp2,flatShading:E.flatShading===!0,sizeAttenuation:E.sizeAttenuation===!0,logarithmicDepthBuffer:d,reverseDepthBuffer:V,skinning:L.isSkinnedMesh===!0,morphTargets:q.morphAttributes.position!==void 0,morphNormals:q.morphAttributes.normal!==void 0,morphColors:q.morphAttributes.color!==void 0,morphTargetsCount:tt,morphTextureStride:K,numDirLights:y.directional.length,numPointLights:y.point.length,numSpotLights:y.spot.length,numSpotLightMaps:y.spotLightMap.length,numRectAreaLights:y.rectArea.length,numHemiLights:y.hemi.length,numDirLightShadows:y.directionalShadowMap.length,numPointLightShadows:y.pointShadowMap.length,numSpotLightShadows:y.spotShadowMap.length,numSpotLightShadowsWithMaps:y.numSpotLightShadowsWithMaps,numLightProbes:y.numLightProbes,numClippingPlanes:r.numPlanes,numClipIntersection:r.numIntersection,dithering:E.dithering,shadowMapEnabled:i.shadowMap.enabled&&w.length>0,shadowMapType:i.shadowMap.type,toneMapping:zt,decodeVideoTexture:St&&E.map.isVideoTexture===!0&&Me.getTransfer(E.map.colorSpace)===Te,decodeVideoTextureEmissive:Dt&&E.emissiveMap.isVideoTexture===!0&&Me.getTransfer(E.emissiveMap.colorSpace)===Te,premultipliedAlpha:E.premultipliedAlpha,doubleSided:E.side===Qe,flipSided:E.side===dn,useDepthPacking:E.depthPacking>=0,depthPacking:E.depthPacking||0,index0AttributeName:E.index0AttributeName,extensionClipCullDistance:Pt&&E.extensions.clipCullDistance===!0&&n.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(Pt&&E.extensions.multiDraw===!0||j)&&n.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:n.has("KHR_parallel_shader_compile"),customProgramCacheKey:E.customProgramCacheKey()};return Zt.vertexUv1s=u.has(1),Zt.vertexUv2s=u.has(2),Zt.vertexUv3s=u.has(3),u.clear(),Zt}function p(E){const y=[];if(E.shaderID?y.push(E.shaderID):(y.push(E.customVertexShaderID),y.push(E.customFragmentShaderID)),E.defines!==void 0)for(const w in E.defines)y.push(w),y.push(E.defines[w]);return E.isRawShaderMaterial===!1&&(_(y,E),M(y,E),y.push(i.outputColorSpace)),y.push(E.customProgramCacheKey),y.join()}function _(E,y){E.push(y.precision),E.push(y.outputColorSpace),E.push(y.envMapMode),E.push(y.envMapCubeUVHeight),E.push(y.mapUv),E.push(y.alphaMapUv),E.push(y.lightMapUv),E.push(y.aoMapUv),E.push(y.bumpMapUv),E.push(y.normalMapUv),E.push(y.displacementMapUv),E.push(y.emissiveMapUv),E.push(y.metalnessMapUv),E.push(y.roughnessMapUv),E.push(y.anisotropyMapUv),E.push(y.clearcoatMapUv),E.push(y.clearcoatNormalMapUv),E.push(y.clearcoatRoughnessMapUv),E.push(y.iridescenceMapUv),E.push(y.iridescenceThicknessMapUv),E.push(y.sheenColorMapUv),E.push(y.sheenRoughnessMapUv),E.push(y.specularMapUv),E.push(y.specularColorMapUv),E.push(y.specularIntensityMapUv),E.push(y.transmissionMapUv),E.push(y.thicknessMapUv),E.push(y.combine),E.push(y.fogExp2),E.push(y.sizeAttenuation),E.push(y.morphTargetsCount),E.push(y.morphAttributeCount),E.push(y.numDirLights),E.push(y.numPointLights),E.push(y.numSpotLights),E.push(y.numSpotLightMaps),E.push(y.numHemiLights),E.push(y.numRectAreaLights),E.push(y.numDirLightShadows),E.push(y.numPointLightShadows),E.push(y.numSpotLightShadows),E.push(y.numSpotLightShadowsWithMaps),E.push(y.numLightProbes),E.push(y.shadowMapType),E.push(y.toneMapping),E.push(y.numClippingPlanes),E.push(y.numClipIntersection),E.push(y.depthPacking)}function M(E,y){a.disableAll(),y.supportsVertexTextures&&a.enable(0),y.instancing&&a.enable(1),y.instancingColor&&a.enable(2),y.instancingMorph&&a.enable(3),y.matcap&&a.enable(4),y.envMap&&a.enable(5),y.normalMapObjectSpace&&a.enable(6),y.normalMapTangentSpace&&a.enable(7),y.clearcoat&&a.enable(8),y.iridescence&&a.enable(9),y.alphaTest&&a.enable(10),y.vertexColors&&a.enable(11),y.vertexAlphas&&a.enable(12),y.vertexUv1s&&a.enable(13),y.vertexUv2s&&a.enable(14),y.vertexUv3s&&a.enable(15),y.vertexTangents&&a.enable(16),y.anisotropy&&a.enable(17),y.alphaHash&&a.enable(18),y.batching&&a.enable(19),y.dispersion&&a.enable(20),y.batchingColor&&a.enable(21),E.push(a.mask),a.disableAll(),y.fog&&a.enable(0),y.useFog&&a.enable(1),y.flatShading&&a.enable(2),y.logarithmicDepthBuffer&&a.enable(3),y.reverseDepthBuffer&&a.enable(4),y.skinning&&a.enable(5),y.morphTargets&&a.enable(6),y.morphNormals&&a.enable(7),y.morphColors&&a.enable(8),y.premultipliedAlpha&&a.enable(9),y.shadowMapEnabled&&a.enable(10),y.doubleSided&&a.enable(11),y.flipSided&&a.enable(12),y.useDepthPacking&&a.enable(13),y.dithering&&a.enable(14),y.transmission&&a.enable(15),y.sheen&&a.enable(16),y.opaque&&a.enable(17),y.pointsUvs&&a.enable(18),y.decodeVideoTexture&&a.enable(19),y.decodeVideoTextureEmissive&&a.enable(20),y.alphaToCoverage&&a.enable(21),E.push(a.mask)}function x(E){const y=g[E.type];let w;if(y){const I=jn[y];w=df.clone(I.uniforms)}else w=E.uniforms;return w}function T(E,y){let w;for(let I=0,L=l.length;I<L;I++){const k=l[I];if(k.cacheKey===y){w=k,++w.usedTimes;break}}return w===void 0&&(w=new Qm(i,y,E,o),l.push(w)),w}function S(E){if(--E.usedTimes===0){const y=l.indexOf(E);l[y]=l[l.length-1],l.pop(),E.destroy()}}function b(E){c.remove(E)}function R(){c.dispose()}return{getParameters:m,getProgramCacheKey:p,getUniforms:x,acquireProgram:T,releaseProgram:S,releaseShaderCache:b,programs:l,dispose:R}}function sg(){let i=new WeakMap;function t(r){return i.has(r)}function e(r){let a=i.get(r);return a===void 0&&(a={},i.set(r,a)),a}function n(r){i.delete(r)}function s(r,a,c){i.get(r)[a]=c}function o(){i=new WeakMap}return{has:t,get:e,remove:n,update:s,dispose:o}}function og(i,t){return i.groupOrder!==t.groupOrder?i.groupOrder-t.groupOrder:i.renderOrder!==t.renderOrder?i.renderOrder-t.renderOrder:i.material.id!==t.material.id?i.material.id-t.material.id:i.z!==t.z?i.z-t.z:i.id-t.id}function Rl(i,t){return i.groupOrder!==t.groupOrder?i.groupOrder-t.groupOrder:i.renderOrder!==t.renderOrder?i.renderOrder-t.renderOrder:i.z!==t.z?t.z-i.z:i.id-t.id}function Cl(){const i=[];let t=0;const e=[],n=[],s=[];function o(){t=0,e.length=0,n.length=0,s.length=0}function r(d,f,h,g,v,m){let p=i[t];return p===void 0?(p={id:d.id,object:d,geometry:f,material:h,groupOrder:g,renderOrder:d.renderOrder,z:v,group:m},i[t]=p):(p.id=d.id,p.object=d,p.geometry=f,p.material=h,p.groupOrder=g,p.renderOrder=d.renderOrder,p.z=v,p.group=m),t++,p}function a(d,f,h,g,v,m){const p=r(d,f,h,g,v,m);h.transmission>0?n.push(p):h.transparent===!0?s.push(p):e.push(p)}function c(d,f,h,g,v,m){const p=r(d,f,h,g,v,m);h.transmission>0?n.unshift(p):h.transparent===!0?s.unshift(p):e.unshift(p)}function u(d,f){e.length>1&&e.sort(d||og),n.length>1&&n.sort(f||Rl),s.length>1&&s.sort(f||Rl)}function l(){for(let d=t,f=i.length;d<f;d++){const h=i[d];if(h.id===null)break;h.id=null,h.object=null,h.geometry=null,h.material=null,h.group=null}}return{opaque:e,transmissive:n,transparent:s,init:o,push:a,unshift:c,finish:l,sort:u}}function rg(){let i=new WeakMap;function t(n,s){const o=i.get(n);let r;return o===void 0?(r=new Cl,i.set(n,[r])):s>=o.length?(r=new Cl,o.push(r)):r=o[s],r}function e(){i=new WeakMap}return{get:t,dispose:e}}function ag(){const i={};return{get:function(t){if(i[t.id]!==void 0)return i[t.id];let e;switch(t.type){case"DirectionalLight":e={direction:new C,color:new Kt};break;case"SpotLight":e={position:new C,direction:new C,color:new Kt,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":e={position:new C,color:new Kt,distance:0,decay:0};break;case"HemisphereLight":e={direction:new C,skyColor:new Kt,groundColor:new Kt};break;case"RectAreaLight":e={color:new Kt,position:new C,halfWidth:new C,halfHeight:new C};break}return i[t.id]=e,e}}}function cg(){const i={};return{get:function(t){if(i[t.id]!==void 0)return i[t.id];let e;switch(t.type){case"DirectionalLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Nt};break;case"SpotLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Nt};break;case"PointLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Nt,shadowCameraNear:1,shadowCameraFar:1e3};break}return i[t.id]=e,e}}}let lg=0;function ug(i,t){return(t.castShadow?2:0)-(i.castShadow?2:0)+(t.map?1:0)-(i.map?1:0)}function dg(i){const t=new ag,e=cg(),n={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let u=0;u<9;u++)n.probe.push(new C);const s=new C,o=new Xt,r=new Xt;function a(u){let l=0,d=0,f=0;for(let E=0;E<9;E++)n.probe[E].set(0,0,0);let h=0,g=0,v=0,m=0,p=0,_=0,M=0,x=0,T=0,S=0,b=0;u.sort(ug);for(let E=0,y=u.length;E<y;E++){const w=u[E],I=w.color,L=w.intensity,k=w.distance,q=w.shadow&&w.shadow.map?w.shadow.map.texture:null;if(w.isAmbientLight)l+=I.r*L,d+=I.g*L,f+=I.b*L;else if(w.isLightProbe){for(let H=0;H<9;H++)n.probe[H].addScaledVector(w.sh.coefficients[H],L);b++}else if(w.isDirectionalLight){const H=t.get(w);if(H.color.copy(w.color).multiplyScalar(w.intensity),w.castShadow){const G=w.shadow,F=e.get(w);F.shadowIntensity=G.intensity,F.shadowBias=G.bias,F.shadowNormalBias=G.normalBias,F.shadowRadius=G.radius,F.shadowMapSize=G.mapSize,n.directionalShadow[h]=F,n.directionalShadowMap[h]=q,n.directionalShadowMatrix[h]=w.shadow.matrix,_++}n.directional[h]=H,h++}else if(w.isSpotLight){const H=t.get(w);H.position.setFromMatrixPosition(w.matrixWorld),H.color.copy(I).multiplyScalar(L),H.distance=k,H.coneCos=Math.cos(w.angle),H.penumbraCos=Math.cos(w.angle*(1-w.penumbra)),H.decay=w.decay,n.spot[v]=H;const G=w.shadow;if(w.map&&(n.spotLightMap[T]=w.map,T++,G.updateMatrices(w),w.castShadow&&S++),n.spotLightMatrix[v]=G.matrix,w.castShadow){const F=e.get(w);F.shadowIntensity=G.intensity,F.shadowBias=G.bias,F.shadowNormalBias=G.normalBias,F.shadowRadius=G.radius,F.shadowMapSize=G.mapSize,n.spotShadow[v]=F,n.spotShadowMap[v]=q,x++}v++}else if(w.isRectAreaLight){const H=t.get(w);H.color.copy(I).multiplyScalar(L),H.halfWidth.set(w.width*.5,0,0),H.halfHeight.set(0,w.height*.5,0),n.rectArea[m]=H,m++}else if(w.isPointLight){const H=t.get(w);if(H.color.copy(w.color).multiplyScalar(w.intensity),H.distance=w.distance,H.decay=w.decay,w.castShadow){const G=w.shadow,F=e.get(w);F.shadowIntensity=G.intensity,F.shadowBias=G.bias,F.shadowNormalBias=G.normalBias,F.shadowRadius=G.radius,F.shadowMapSize=G.mapSize,F.shadowCameraNear=G.camera.near,F.shadowCameraFar=G.camera.far,n.pointShadow[g]=F,n.pointShadowMap[g]=q,n.pointShadowMatrix[g]=w.shadow.matrix,M++}n.point[g]=H,g++}else if(w.isHemisphereLight){const H=t.get(w);H.skyColor.copy(w.color).multiplyScalar(L),H.groundColor.copy(w.groundColor).multiplyScalar(L),n.hemi[p]=H,p++}}m>0&&(i.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=Ht.LTC_FLOAT_1,n.rectAreaLTC2=Ht.LTC_FLOAT_2):(n.rectAreaLTC1=Ht.LTC_HALF_1,n.rectAreaLTC2=Ht.LTC_HALF_2)),n.ambient[0]=l,n.ambient[1]=d,n.ambient[2]=f;const R=n.hash;(R.directionalLength!==h||R.pointLength!==g||R.spotLength!==v||R.rectAreaLength!==m||R.hemiLength!==p||R.numDirectionalShadows!==_||R.numPointShadows!==M||R.numSpotShadows!==x||R.numSpotMaps!==T||R.numLightProbes!==b)&&(n.directional.length=h,n.spot.length=v,n.rectArea.length=m,n.point.length=g,n.hemi.length=p,n.directionalShadow.length=_,n.directionalShadowMap.length=_,n.pointShadow.length=M,n.pointShadowMap.length=M,n.spotShadow.length=x,n.spotShadowMap.length=x,n.directionalShadowMatrix.length=_,n.pointShadowMatrix.length=M,n.spotLightMatrix.length=x+T-S,n.spotLightMap.length=T,n.numSpotLightShadowsWithMaps=S,n.numLightProbes=b,R.directionalLength=h,R.pointLength=g,R.spotLength=v,R.rectAreaLength=m,R.hemiLength=p,R.numDirectionalShadows=_,R.numPointShadows=M,R.numSpotShadows=x,R.numSpotMaps=T,R.numLightProbes=b,n.version=lg++)}function c(u,l){let d=0,f=0,h=0,g=0,v=0;const m=l.matrixWorldInverse;for(let p=0,_=u.length;p<_;p++){const M=u[p];if(M.isDirectionalLight){const x=n.directional[d];x.direction.setFromMatrixPosition(M.matrixWorld),s.setFromMatrixPosition(M.target.matrixWorld),x.direction.sub(s),x.direction.transformDirection(m),d++}else if(M.isSpotLight){const x=n.spot[h];x.position.setFromMatrixPosition(M.matrixWorld),x.position.applyMatrix4(m),x.direction.setFromMatrixPosition(M.matrixWorld),s.setFromMatrixPosition(M.target.matrixWorld),x.direction.sub(s),x.direction.transformDirection(m),h++}else if(M.isRectAreaLight){const x=n.rectArea[g];x.position.setFromMatrixPosition(M.matrixWorld),x.position.applyMatrix4(m),r.identity(),o.copy(M.matrixWorld),o.premultiply(m),r.extractRotation(o),x.halfWidth.set(M.width*.5,0,0),x.halfHeight.set(0,M.height*.5,0),x.halfWidth.applyMatrix4(r),x.halfHeight.applyMatrix4(r),g++}else if(M.isPointLight){const x=n.point[f];x.position.setFromMatrixPosition(M.matrixWorld),x.position.applyMatrix4(m),f++}else if(M.isHemisphereLight){const x=n.hemi[v];x.direction.setFromMatrixPosition(M.matrixWorld),x.direction.transformDirection(m),v++}}}return{setup:a,setupView:c,state:n}}function Pl(i){const t=new dg(i),e=[],n=[];function s(l){u.camera=l,e.length=0,n.length=0}function o(l){e.push(l)}function r(l){n.push(l)}function a(){t.setup(e)}function c(l){t.setupView(e,l)}const u={lightsArray:e,shadowsArray:n,camera:null,lights:t,transmissionRenderTarget:{}};return{init:s,state:u,setupLights:a,setupLightsView:c,pushLight:o,pushShadow:r}}function fg(i){let t=new WeakMap;function e(s,o=0){const r=t.get(s);let a;return r===void 0?(a=new Pl(i),t.set(s,[a])):o>=r.length?(a=new Pl(i),r.push(a)):a=r[o],a}function n(){t=new WeakMap}return{get:e,dispose:n}}const hg=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,pg=`uniform sampler2D shadow_pass;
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
}`;function mg(i,t,e){let n=new fc;const s=new Nt,o=new Nt,r=new be,a=new gc({depthPacking:oc}),c=new Uf,u={},l=e.maxTextureSize,d={[vi]:dn,[dn]:vi,[Qe]:Qe},f=new ln({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new Nt},radius:{value:4}},vertexShader:hg,fragmentShader:pg}),h=f.clone();h.defines.HORIZONTAL_PASS=1;const g=new xe;g.setAttribute("position",new Le(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));const v=new it(g,f),m=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=Jl;let p=this.type;this.render=function(S,b,R){if(m.enabled===!1||m.autoUpdate===!1&&m.needsUpdate===!1||S.length===0)return;const E=i.getRenderTarget(),y=i.getActiveCubeFace(),w=i.getActiveMipmapLevel(),I=i.state;I.setBlending(Ai),I.buffers.color.setClear(1,1,1,1),I.buffers.depth.setTest(!0),I.setScissorTest(!1);const L=p!==ui&&this.type===ui,k=p===ui&&this.type!==ui;for(let q=0,H=S.length;q<H;q++){const G=S[q],F=G.shadow;if(F===void 0){console.warn("THREE.WebGLShadowMap:",G,"has no shadow.");continue}if(F.autoUpdate===!1&&F.needsUpdate===!1)continue;s.copy(F.mapSize);const X=F.getFrameExtents();if(s.multiply(X),o.copy(F.mapSize),(s.x>l||s.y>l)&&(s.x>l&&(o.x=Math.floor(l/X.x),s.x=o.x*X.x,F.mapSize.x=o.x),s.y>l&&(o.y=Math.floor(l/X.y),s.y=o.y*X.y,F.mapSize.y=o.y)),F.map===null||L===!0||k===!0){const tt=this.type!==ui?{minFilter:Mn,magFilter:Mn}:{};F.map!==null&&F.map.dispose(),F.map=new ni(s.x,s.y,tt),F.map.texture.name=G.name+".shadowMap",F.camera.updateProjectionMatrix()}i.setRenderTarget(F.map),i.clear();const W=F.getViewportCount();for(let tt=0;tt<W;tt++){const K=F.getViewport(tt);r.set(o.x*K.x,o.y*K.y,o.x*K.z,o.y*K.w),I.viewport(r),F.updateMatrices(G,tt),n=F.getFrustum(),x(b,R,F.camera,G,this.type)}F.isPointLightShadow!==!0&&this.type===ui&&_(F,R),F.needsUpdate=!1}p=this.type,m.needsUpdate=!1,i.setRenderTarget(E,y,w)};function _(S,b){const R=t.update(v);f.defines.VSM_SAMPLES!==S.blurSamples&&(f.defines.VSM_SAMPLES=S.blurSamples,h.defines.VSM_SAMPLES=S.blurSamples,f.needsUpdate=!0,h.needsUpdate=!0),S.mapPass===null&&(S.mapPass=new ni(s.x,s.y)),f.uniforms.shadow_pass.value=S.map.texture,f.uniforms.resolution.value=S.mapSize,f.uniforms.radius.value=S.radius,i.setRenderTarget(S.mapPass),i.clear(),i.renderBufferDirect(b,null,R,f,v,null),h.uniforms.shadow_pass.value=S.mapPass.texture,h.uniforms.resolution.value=S.mapSize,h.uniforms.radius.value=S.radius,i.setRenderTarget(S.map),i.clear(),i.renderBufferDirect(b,null,R,h,v,null)}function M(S,b,R,E){let y=null;const w=R.isPointLight===!0?S.customDistanceMaterial:S.customDepthMaterial;if(w!==void 0)y=w;else if(y=R.isPointLight===!0?c:a,i.localClippingEnabled&&b.clipShadows===!0&&Array.isArray(b.clippingPlanes)&&b.clippingPlanes.length!==0||b.displacementMap&&b.displacementScale!==0||b.alphaMap&&b.alphaTest>0||b.map&&b.alphaTest>0){const I=y.uuid,L=b.uuid;let k=u[I];k===void 0&&(k={},u[I]=k);let q=k[L];q===void 0&&(q=y.clone(),k[L]=q,b.addEventListener("dispose",T)),y=q}if(y.visible=b.visible,y.wireframe=b.wireframe,E===ui?y.side=b.shadowSide!==null?b.shadowSide:b.side:y.side=b.shadowSide!==null?b.shadowSide:d[b.side],y.alphaMap=b.alphaMap,y.alphaTest=b.alphaTest,y.map=b.map,y.clipShadows=b.clipShadows,y.clippingPlanes=b.clippingPlanes,y.clipIntersection=b.clipIntersection,y.displacementMap=b.displacementMap,y.displacementScale=b.displacementScale,y.displacementBias=b.displacementBias,y.wireframeLinewidth=b.wireframeLinewidth,y.linewidth=b.linewidth,R.isPointLight===!0&&y.isMeshDistanceMaterial===!0){const I=i.properties.get(y);I.light=R}return y}function x(S,b,R,E,y){if(S.visible===!1)return;if(S.layers.test(b.layers)&&(S.isMesh||S.isLine||S.isPoints)&&(S.castShadow||S.receiveShadow&&y===ui)&&(!S.frustumCulled||n.intersectsObject(S))){S.modelViewMatrix.multiplyMatrices(R.matrixWorldInverse,S.matrixWorld);const L=t.update(S),k=S.material;if(Array.isArray(k)){const q=L.groups;for(let H=0,G=q.length;H<G;H++){const F=q[H],X=k[F.materialIndex];if(X&&X.visible){const W=M(S,X,E,y);S.onBeforeShadow(i,S,b,R,L,W,F),i.renderBufferDirect(R,null,L,W,S,F),S.onAfterShadow(i,S,b,R,L,W,F)}}}else if(k.visible){const q=M(S,k,E,y);S.onBeforeShadow(i,S,b,R,L,q,null),i.renderBufferDirect(R,null,L,q,S,null),S.onAfterShadow(i,S,b,R,L,q,null)}}const I=S.children;for(let L=0,k=I.length;L<k;L++)x(I[L],b,R,E,y)}function T(S){S.target.removeEventListener("dispose",T);for(const R in u){const E=u[R],y=S.target.uuid;y in E&&(E[y].dispose(),delete E[y])}}}const gg={[sa]:oa,[ra]:la,[aa]:ua,[bs]:ca,[oa]:sa,[la]:ra,[ua]:aa,[ca]:bs};function vg(i,t){function e(){let z=!1;const et=new be;let Y=null;const ot=new be(0,0,0,0);return{setMask:function(xt){Y!==xt&&!z&&(i.colorMask(xt,xt,xt,xt),Y=xt)},setLocked:function(xt){z=xt},setClear:function(xt,_t,Pt,zt,Zt){Zt===!0&&(xt*=zt,_t*=zt,Pt*=zt),et.set(xt,_t,Pt,zt),ot.equals(et)===!1&&(i.clearColor(xt,_t,Pt,zt),ot.copy(et))},reset:function(){z=!1,Y=null,ot.set(-1,0,0,0)}}}function n(){let z=!1,et=!1,Y=null,ot=null,xt=null;return{setReversed:function(_t){if(et!==_t){const Pt=t.get("EXT_clip_control");et?Pt.clipControlEXT(Pt.LOWER_LEFT_EXT,Pt.ZERO_TO_ONE_EXT):Pt.clipControlEXT(Pt.LOWER_LEFT_EXT,Pt.NEGATIVE_ONE_TO_ONE_EXT);const zt=xt;xt=null,this.setClear(zt)}et=_t},getReversed:function(){return et},setTest:function(_t){_t?B(i.DEPTH_TEST):V(i.DEPTH_TEST)},setMask:function(_t){Y!==_t&&!z&&(i.depthMask(_t),Y=_t)},setFunc:function(_t){if(et&&(_t=gg[_t]),ot!==_t){switch(_t){case sa:i.depthFunc(i.NEVER);break;case oa:i.depthFunc(i.ALWAYS);break;case ra:i.depthFunc(i.LESS);break;case bs:i.depthFunc(i.LEQUAL);break;case aa:i.depthFunc(i.EQUAL);break;case ca:i.depthFunc(i.GEQUAL);break;case la:i.depthFunc(i.GREATER);break;case ua:i.depthFunc(i.NOTEQUAL);break;default:i.depthFunc(i.LEQUAL)}ot=_t}},setLocked:function(_t){z=_t},setClear:function(_t){xt!==_t&&(et&&(_t=1-_t),i.clearDepth(_t),xt=_t)},reset:function(){z=!1,Y=null,ot=null,xt=null,et=!1}}}function s(){let z=!1,et=null,Y=null,ot=null,xt=null,_t=null,Pt=null,zt=null,Zt=null;return{setTest:function(Vt){z||(Vt?B(i.STENCIL_TEST):V(i.STENCIL_TEST))},setMask:function(Vt){et!==Vt&&!z&&(i.stencilMask(Vt),et=Vt)},setFunc:function(Vt,oe,he){(Y!==Vt||ot!==oe||xt!==he)&&(i.stencilFunc(Vt,oe,he),Y=Vt,ot=oe,xt=he)},setOp:function(Vt,oe,he){(_t!==Vt||Pt!==oe||zt!==he)&&(i.stencilOp(Vt,oe,he),_t=Vt,Pt=oe,zt=he)},setLocked:function(Vt){z=Vt},setClear:function(Vt){Zt!==Vt&&(i.clearStencil(Vt),Zt=Vt)},reset:function(){z=!1,et=null,Y=null,ot=null,xt=null,_t=null,Pt=null,zt=null,Zt=null}}}const o=new e,r=new n,a=new s,c=new WeakMap,u=new WeakMap;let l={},d={},f=new WeakMap,h=[],g=null,v=!1,m=null,p=null,_=null,M=null,x=null,T=null,S=null,b=new Kt(0,0,0),R=0,E=!1,y=null,w=null,I=null,L=null,k=null;const q=i.getParameter(i.MAX_COMBINED_TEXTURE_IMAGE_UNITS);let H=!1,G=0;const F=i.getParameter(i.VERSION);F.indexOf("WebGL")!==-1?(G=parseFloat(/^WebGL (\d)/.exec(F)[1]),H=G>=1):F.indexOf("OpenGL ES")!==-1&&(G=parseFloat(/^OpenGL ES (\d)/.exec(F)[1]),H=G>=2);let X=null,W={};const tt=i.getParameter(i.SCISSOR_BOX),K=i.getParameter(i.VIEWPORT),st=new be().fromArray(tt),A=new be().fromArray(K);function O(z,et,Y,ot){const xt=new Uint8Array(4),_t=i.createTexture();i.bindTexture(z,_t),i.texParameteri(z,i.TEXTURE_MIN_FILTER,i.NEAREST),i.texParameteri(z,i.TEXTURE_MAG_FILTER,i.NEAREST);for(let Pt=0;Pt<Y;Pt++)z===i.TEXTURE_3D||z===i.TEXTURE_2D_ARRAY?i.texImage3D(et,0,i.RGBA,1,1,ot,0,i.RGBA,i.UNSIGNED_BYTE,xt):i.texImage2D(et+Pt,0,i.RGBA,1,1,0,i.RGBA,i.UNSIGNED_BYTE,xt);return _t}const $={};$[i.TEXTURE_2D]=O(i.TEXTURE_2D,i.TEXTURE_2D,1),$[i.TEXTURE_CUBE_MAP]=O(i.TEXTURE_CUBE_MAP,i.TEXTURE_CUBE_MAP_POSITIVE_X,6),$[i.TEXTURE_2D_ARRAY]=O(i.TEXTURE_2D_ARRAY,i.TEXTURE_2D_ARRAY,1,1),$[i.TEXTURE_3D]=O(i.TEXTURE_3D,i.TEXTURE_3D,1,1),o.setClear(0,0,0,1),r.setClear(1),a.setClear(0),B(i.DEPTH_TEST),r.setFunc(bs),at(!1),At(Sc),B(i.CULL_FACE),U(Ai);function B(z){l[z]!==!0&&(i.enable(z),l[z]=!0)}function V(z){l[z]!==!1&&(i.disable(z),l[z]=!1)}function Z(z,et){return d[z]!==et?(i.bindFramebuffer(z,et),d[z]=et,z===i.DRAW_FRAMEBUFFER&&(d[i.FRAMEBUFFER]=et),z===i.FRAMEBUFFER&&(d[i.DRAW_FRAMEBUFFER]=et),!0):!1}function j(z,et){let Y=h,ot=!1;if(z){Y=f.get(et),Y===void 0&&(Y=[],f.set(et,Y));const xt=z.textures;if(Y.length!==xt.length||Y[0]!==i.COLOR_ATTACHMENT0){for(let _t=0,Pt=xt.length;_t<Pt;_t++)Y[_t]=i.COLOR_ATTACHMENT0+_t;Y.length=xt.length,ot=!0}}else Y[0]!==i.BACK&&(Y[0]=i.BACK,ot=!0);ot&&i.drawBuffers(Y)}function St(z){return g!==z?(i.useProgram(z),g=z,!0):!1}const mt={[Hi]:i.FUNC_ADD,[Gu]:i.FUNC_SUBTRACT,[Vu]:i.FUNC_REVERSE_SUBTRACT};mt[Wu]=i.MIN,mt[Xu]=i.MAX;const ht={[qu]:i.ZERO,[Yu]:i.ONE,[$u]:i.SRC_COLOR,[na]:i.SRC_ALPHA,[td]:i.SRC_ALPHA_SATURATE,[ju]:i.DST_COLOR,[Ku]:i.DST_ALPHA,[Zu]:i.ONE_MINUS_SRC_COLOR,[ia]:i.ONE_MINUS_SRC_ALPHA,[Qu]:i.ONE_MINUS_DST_COLOR,[Ju]:i.ONE_MINUS_DST_ALPHA,[ed]:i.CONSTANT_COLOR,[nd]:i.ONE_MINUS_CONSTANT_COLOR,[id]:i.CONSTANT_ALPHA,[sd]:i.ONE_MINUS_CONSTANT_ALPHA};function U(z,et,Y,ot,xt,_t,Pt,zt,Zt,Vt){if(z===Ai){v===!0&&(V(i.BLEND),v=!1);return}if(v===!1&&(B(i.BLEND),v=!0),z!==Hu){if(z!==m||Vt!==E){if((p!==Hi||x!==Hi)&&(i.blendEquation(i.FUNC_ADD),p=Hi,x=Hi),Vt)switch(z){case ys:i.blendFuncSeparate(i.ONE,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case Jo:i.blendFunc(i.ONE,i.ONE);break;case wc:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case bc:i.blendFuncSeparate(i.ZERO,i.SRC_COLOR,i.ZERO,i.SRC_ALPHA);break;default:console.error("THREE.WebGLState: Invalid blending: ",z);break}else switch(z){case ys:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case Jo:i.blendFunc(i.SRC_ALPHA,i.ONE);break;case wc:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case bc:i.blendFunc(i.ZERO,i.SRC_COLOR);break;default:console.error("THREE.WebGLState: Invalid blending: ",z);break}_=null,M=null,T=null,S=null,b.set(0,0,0),R=0,m=z,E=Vt}return}xt=xt||et,_t=_t||Y,Pt=Pt||ot,(et!==p||xt!==x)&&(i.blendEquationSeparate(mt[et],mt[xt]),p=et,x=xt),(Y!==_||ot!==M||_t!==T||Pt!==S)&&(i.blendFuncSeparate(ht[Y],ht[ot],ht[_t],ht[Pt]),_=Y,M=ot,T=_t,S=Pt),(zt.equals(b)===!1||Zt!==R)&&(i.blendColor(zt.r,zt.g,zt.b,Zt),b.copy(zt),R=Zt),m=z,E=!1}function dt(z,et){z.side===Qe?V(i.CULL_FACE):B(i.CULL_FACE);let Y=z.side===dn;et&&(Y=!Y),at(Y),z.blending===ys&&z.transparent===!1?U(Ai):U(z.blending,z.blendEquation,z.blendSrc,z.blendDst,z.blendEquationAlpha,z.blendSrcAlpha,z.blendDstAlpha,z.blendColor,z.blendAlpha,z.premultipliedAlpha),r.setFunc(z.depthFunc),r.setTest(z.depthTest),r.setMask(z.depthWrite),o.setMask(z.colorWrite);const ot=z.stencilWrite;a.setTest(ot),ot&&(a.setMask(z.stencilWriteMask),a.setFunc(z.stencilFunc,z.stencilRef,z.stencilFuncMask),a.setOp(z.stencilFail,z.stencilZFail,z.stencilZPass)),Dt(z.polygonOffset,z.polygonOffsetFactor,z.polygonOffsetUnits),z.alphaToCoverage===!0?B(i.SAMPLE_ALPHA_TO_COVERAGE):V(i.SAMPLE_ALPHA_TO_COVERAGE)}function at(z){y!==z&&(z?i.frontFace(i.CW):i.frontFace(i.CCW),y=z)}function At(z){z!==ku?(B(i.CULL_FACE),z!==w&&(z===Sc?i.cullFace(i.BACK):z===zu?i.cullFace(i.FRONT):i.cullFace(i.FRONT_AND_BACK))):V(i.CULL_FACE),w=z}function bt(z){z!==I&&(H&&i.lineWidth(z),I=z)}function Dt(z,et,Y){z?(B(i.POLYGON_OFFSET_FILL),(L!==et||k!==Y)&&(i.polygonOffset(et,Y),L=et,k=Y)):V(i.POLYGON_OFFSET_FILL)}function gt(z){z?B(i.SCISSOR_TEST):V(i.SCISSOR_TEST)}function D(z){z===void 0&&(z=i.TEXTURE0+q-1),X!==z&&(i.activeTexture(z),X=z)}function P(z,et,Y){Y===void 0&&(X===null?Y=i.TEXTURE0+q-1:Y=X);let ot=W[Y];ot===void 0&&(ot={type:void 0,texture:void 0},W[Y]=ot),(ot.type!==z||ot.texture!==et)&&(X!==Y&&(i.activeTexture(Y),X=Y),i.bindTexture(z,et||$[z]),ot.type=z,ot.texture=et)}function J(){const z=W[X];z!==void 0&&z.type!==void 0&&(i.bindTexture(z.type,null),z.type=void 0,z.texture=void 0)}function ut(){try{i.compressedTexImage2D(...arguments)}catch(z){console.error("THREE.WebGLState:",z)}}function vt(){try{i.compressedTexImage3D(...arguments)}catch(z){console.error("THREE.WebGLState:",z)}}function ct(){try{i.texSubImage2D(...arguments)}catch(z){console.error("THREE.WebGLState:",z)}}function Ut(){try{i.texSubImage3D(...arguments)}catch(z){console.error("THREE.WebGLState:",z)}}function Ct(){try{i.compressedTexSubImage2D(...arguments)}catch(z){console.error("THREE.WebGLState:",z)}}function It(){try{i.compressedTexSubImage3D(...arguments)}catch(z){console.error("THREE.WebGLState:",z)}}function kt(){try{i.texStorage2D(...arguments)}catch(z){console.error("THREE.WebGLState:",z)}}function nt(){try{i.texStorage3D(...arguments)}catch(z){console.error("THREE.WebGLState:",z)}}function Tt(){try{i.texImage2D(...arguments)}catch(z){console.error("THREE.WebGLState:",z)}}function Q(){try{i.texImage3D(...arguments)}catch(z){console.error("THREE.WebGLState:",z)}}function ft(z){st.equals(z)===!1&&(i.scissor(z.x,z.y,z.z,z.w),st.copy(z))}function pt(z){A.equals(z)===!1&&(i.viewport(z.x,z.y,z.z,z.w),A.copy(z))}function Rt(z,et){let Y=u.get(et);Y===void 0&&(Y=new WeakMap,u.set(et,Y));let ot=Y.get(z);ot===void 0&&(ot=i.getUniformBlockIndex(et,z.name),Y.set(z,ot))}function Et(z,et){const ot=u.get(et).get(z);c.get(et)!==ot&&(i.uniformBlockBinding(et,ot,z.__bindingPointIndex),c.set(et,ot))}function Mt(){i.disable(i.BLEND),i.disable(i.CULL_FACE),i.disable(i.DEPTH_TEST),i.disable(i.POLYGON_OFFSET_FILL),i.disable(i.SCISSOR_TEST),i.disable(i.STENCIL_TEST),i.disable(i.SAMPLE_ALPHA_TO_COVERAGE),i.blendEquation(i.FUNC_ADD),i.blendFunc(i.ONE,i.ZERO),i.blendFuncSeparate(i.ONE,i.ZERO,i.ONE,i.ZERO),i.blendColor(0,0,0,0),i.colorMask(!0,!0,!0,!0),i.clearColor(0,0,0,0),i.depthMask(!0),i.depthFunc(i.LESS),r.setReversed(!1),i.clearDepth(1),i.stencilMask(4294967295),i.stencilFunc(i.ALWAYS,0,4294967295),i.stencilOp(i.KEEP,i.KEEP,i.KEEP),i.clearStencil(0),i.cullFace(i.BACK),i.frontFace(i.CCW),i.polygonOffset(0,0),i.activeTexture(i.TEXTURE0),i.bindFramebuffer(i.FRAMEBUFFER,null),i.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),i.bindFramebuffer(i.READ_FRAMEBUFFER,null),i.useProgram(null),i.lineWidth(1),i.scissor(0,0,i.canvas.width,i.canvas.height),i.viewport(0,0,i.canvas.width,i.canvas.height),l={},X=null,W={},d={},f=new WeakMap,h=[],g=null,v=!1,m=null,p=null,_=null,M=null,x=null,T=null,S=null,b=new Kt(0,0,0),R=0,E=!1,y=null,w=null,I=null,L=null,k=null,st.set(0,0,i.canvas.width,i.canvas.height),A.set(0,0,i.canvas.width,i.canvas.height),o.reset(),r.reset(),a.reset()}return{buffers:{color:o,depth:r,stencil:a},enable:B,disable:V,bindFramebuffer:Z,drawBuffers:j,useProgram:St,setBlending:U,setMaterial:dt,setFlipSided:at,setCullFace:At,setLineWidth:bt,setPolygonOffset:Dt,setScissorTest:gt,activeTexture:D,bindTexture:P,unbindTexture:J,compressedTexImage2D:ut,compressedTexImage3D:vt,texImage2D:Tt,texImage3D:Q,updateUBOMapping:Rt,uniformBlockBinding:Et,texStorage2D:kt,texStorage3D:nt,texSubImage2D:ct,texSubImage3D:Ut,compressedTexSubImage2D:Ct,compressedTexSubImage3D:It,scissor:ft,viewport:pt,reset:Mt}}function xg(i,t,e,n,s,o,r){const a=t.has("WEBGL_multisampled_render_to_texture")?t.get("WEBGL_multisampled_render_to_texture"):null,c=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),u=new Nt,l=new WeakMap;let d;const f=new WeakMap;let h=!1;try{h=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function g(D,P){return h?new OffscreenCanvas(D,P):tr("canvas")}function v(D,P,J){let ut=1;const vt=gt(D);if((vt.width>J||vt.height>J)&&(ut=J/Math.max(vt.width,vt.height)),ut<1)if(typeof HTMLImageElement<"u"&&D instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&D instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&D instanceof ImageBitmap||typeof VideoFrame<"u"&&D instanceof VideoFrame){const ct=Math.floor(ut*vt.width),Ut=Math.floor(ut*vt.height);d===void 0&&(d=g(ct,Ut));const Ct=P?g(ct,Ut):d;return Ct.width=ct,Ct.height=Ut,Ct.getContext("2d").drawImage(D,0,0,ct,Ut),console.warn("THREE.WebGLRenderer: Texture has been resized from ("+vt.width+"x"+vt.height+") to ("+ct+"x"+Ut+")."),Ct}else return"data"in D&&console.warn("THREE.WebGLRenderer: Image in DataTexture is too big ("+vt.width+"x"+vt.height+")."),D;return D}function m(D){return D.generateMipmaps}function p(D){i.generateMipmap(D)}function _(D){return D.isWebGLCubeRenderTarget?i.TEXTURE_CUBE_MAP:D.isWebGL3DRenderTarget?i.TEXTURE_3D:D.isWebGLArrayRenderTarget||D.isCompressedArrayTexture?i.TEXTURE_2D_ARRAY:i.TEXTURE_2D}function M(D,P,J,ut,vt=!1){if(D!==null){if(i[D]!==void 0)return i[D];console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '"+D+"'")}let ct=P;if(P===i.RED&&(J===i.FLOAT&&(ct=i.R32F),J===i.HALF_FLOAT&&(ct=i.R16F),J===i.UNSIGNED_BYTE&&(ct=i.R8)),P===i.RED_INTEGER&&(J===i.UNSIGNED_BYTE&&(ct=i.R8UI),J===i.UNSIGNED_SHORT&&(ct=i.R16UI),J===i.UNSIGNED_INT&&(ct=i.R32UI),J===i.BYTE&&(ct=i.R8I),J===i.SHORT&&(ct=i.R16I),J===i.INT&&(ct=i.R32I)),P===i.RG&&(J===i.FLOAT&&(ct=i.RG32F),J===i.HALF_FLOAT&&(ct=i.RG16F),J===i.UNSIGNED_BYTE&&(ct=i.RG8)),P===i.RG_INTEGER&&(J===i.UNSIGNED_BYTE&&(ct=i.RG8UI),J===i.UNSIGNED_SHORT&&(ct=i.RG16UI),J===i.UNSIGNED_INT&&(ct=i.RG32UI),J===i.BYTE&&(ct=i.RG8I),J===i.SHORT&&(ct=i.RG16I),J===i.INT&&(ct=i.RG32I)),P===i.RGB_INTEGER&&(J===i.UNSIGNED_BYTE&&(ct=i.RGB8UI),J===i.UNSIGNED_SHORT&&(ct=i.RGB16UI),J===i.UNSIGNED_INT&&(ct=i.RGB32UI),J===i.BYTE&&(ct=i.RGB8I),J===i.SHORT&&(ct=i.RGB16I),J===i.INT&&(ct=i.RGB32I)),P===i.RGBA_INTEGER&&(J===i.UNSIGNED_BYTE&&(ct=i.RGBA8UI),J===i.UNSIGNED_SHORT&&(ct=i.RGBA16UI),J===i.UNSIGNED_INT&&(ct=i.RGBA32UI),J===i.BYTE&&(ct=i.RGBA8I),J===i.SHORT&&(ct=i.RGBA16I),J===i.INT&&(ct=i.RGBA32I)),P===i.RGB&&J===i.UNSIGNED_INT_5_9_9_9_REV&&(ct=i.RGB9_E5),P===i.RGBA){const Ut=vt?jo:Me.getTransfer(ut);J===i.FLOAT&&(ct=i.RGBA32F),J===i.HALF_FLOAT&&(ct=i.RGBA16F),J===i.UNSIGNED_BYTE&&(ct=Ut===Te?i.SRGB8_ALPHA8:i.RGBA8),J===i.UNSIGNED_SHORT_4_4_4_4&&(ct=i.RGBA4),J===i.UNSIGNED_SHORT_5_5_5_1&&(ct=i.RGB5_A1)}return(ct===i.R16F||ct===i.R32F||ct===i.RG16F||ct===i.RG32F||ct===i.RGBA16F||ct===i.RGBA32F)&&t.get("EXT_color_buffer_float"),ct}function x(D,P){let J;return D?P===null||P===qi||P===As?J=i.DEPTH24_STENCIL8:P===Qn?J=i.DEPTH32F_STENCIL8:P===oo&&(J=i.DEPTH24_STENCIL8,console.warn("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):P===null||P===qi||P===As?J=i.DEPTH_COMPONENT24:P===Qn?J=i.DEPTH_COMPONENT32F:P===oo&&(J=i.DEPTH_COMPONENT16),J}function T(D,P){return m(D)===!0||D.isFramebufferTexture&&D.minFilter!==Mn&&D.minFilter!==Oe?Math.log2(Math.max(P.width,P.height))+1:D.mipmaps!==void 0&&D.mipmaps.length>0?D.mipmaps.length:D.isCompressedTexture&&Array.isArray(D.image)?P.mipmaps.length:1}function S(D){const P=D.target;P.removeEventListener("dispose",S),R(P),P.isVideoTexture&&l.delete(P)}function b(D){const P=D.target;P.removeEventListener("dispose",b),y(P)}function R(D){const P=n.get(D);if(P.__webglInit===void 0)return;const J=D.source,ut=f.get(J);if(ut){const vt=ut[P.__cacheKey];vt.usedTimes--,vt.usedTimes===0&&E(D),Object.keys(ut).length===0&&f.delete(J)}n.remove(D)}function E(D){const P=n.get(D);i.deleteTexture(P.__webglTexture);const J=D.source,ut=f.get(J);delete ut[P.__cacheKey],r.memory.textures--}function y(D){const P=n.get(D);if(D.depthTexture&&(D.depthTexture.dispose(),n.remove(D.depthTexture)),D.isWebGLCubeRenderTarget)for(let ut=0;ut<6;ut++){if(Array.isArray(P.__webglFramebuffer[ut]))for(let vt=0;vt<P.__webglFramebuffer[ut].length;vt++)i.deleteFramebuffer(P.__webglFramebuffer[ut][vt]);else i.deleteFramebuffer(P.__webglFramebuffer[ut]);P.__webglDepthbuffer&&i.deleteRenderbuffer(P.__webglDepthbuffer[ut])}else{if(Array.isArray(P.__webglFramebuffer))for(let ut=0;ut<P.__webglFramebuffer.length;ut++)i.deleteFramebuffer(P.__webglFramebuffer[ut]);else i.deleteFramebuffer(P.__webglFramebuffer);if(P.__webglDepthbuffer&&i.deleteRenderbuffer(P.__webglDepthbuffer),P.__webglMultisampledFramebuffer&&i.deleteFramebuffer(P.__webglMultisampledFramebuffer),P.__webglColorRenderbuffer)for(let ut=0;ut<P.__webglColorRenderbuffer.length;ut++)P.__webglColorRenderbuffer[ut]&&i.deleteRenderbuffer(P.__webglColorRenderbuffer[ut]);P.__webglDepthRenderbuffer&&i.deleteRenderbuffer(P.__webglDepthRenderbuffer)}const J=D.textures;for(let ut=0,vt=J.length;ut<vt;ut++){const ct=n.get(J[ut]);ct.__webglTexture&&(i.deleteTexture(ct.__webglTexture),r.memory.textures--),n.remove(J[ut])}n.remove(D)}let w=0;function I(){w=0}function L(){const D=w;return D>=s.maxTextures&&console.warn("THREE.WebGLTextures: Trying to use "+D+" texture units while this GPU supports only "+s.maxTextures),w+=1,D}function k(D){const P=[];return P.push(D.wrapS),P.push(D.wrapT),P.push(D.wrapR||0),P.push(D.magFilter),P.push(D.minFilter),P.push(D.anisotropy),P.push(D.internalFormat),P.push(D.format),P.push(D.type),P.push(D.generateMipmaps),P.push(D.premultiplyAlpha),P.push(D.flipY),P.push(D.unpackAlignment),P.push(D.colorSpace),P.join()}function q(D,P){const J=n.get(D);if(D.isVideoTexture&&bt(D),D.isRenderTargetTexture===!1&&D.version>0&&J.__version!==D.version){const ut=D.image;if(ut===null)console.warn("THREE.WebGLRenderer: Texture marked for update but no image data found.");else if(ut.complete===!1)console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete");else{A(J,D,P);return}}e.bindTexture(i.TEXTURE_2D,J.__webglTexture,i.TEXTURE0+P)}function H(D,P){const J=n.get(D);if(D.version>0&&J.__version!==D.version){A(J,D,P);return}e.bindTexture(i.TEXTURE_2D_ARRAY,J.__webglTexture,i.TEXTURE0+P)}function G(D,P){const J=n.get(D);if(D.version>0&&J.__version!==D.version){A(J,D,P);return}e.bindTexture(i.TEXTURE_3D,J.__webglTexture,i.TEXTURE0+P)}function F(D,P){const J=n.get(D);if(D.version>0&&J.__version!==D.version){O(J,D,P);return}e.bindTexture(i.TEXTURE_CUBE_MAP,J.__webglTexture,i.TEXTURE0+P)}const X={[qe]:i.REPEAT,[Jt]:i.CLAMP_TO_EDGE,[ha]:i.MIRRORED_REPEAT},W={[Mn]:i.NEAREST,[hd]:i.NEAREST_MIPMAP_NEAREST,[co]:i.NEAREST_MIPMAP_LINEAR,[Oe]:i.LINEAR,[gr]:i.LINEAR_MIPMAP_NEAREST,[fi]:i.LINEAR_MIPMAP_LINEAR},tt={[gd]:i.NEVER,[Sd]:i.ALWAYS,[vd]:i.LESS,[lu]:i.LEQUAL,[xd]:i.EQUAL,[yd]:i.GEQUAL,[_d]:i.GREATER,[Md]:i.NOTEQUAL};function K(D,P){if(P.type===Qn&&t.has("OES_texture_float_linear")===!1&&(P.magFilter===Oe||P.magFilter===gr||P.magFilter===co||P.magFilter===fi||P.minFilter===Oe||P.minFilter===gr||P.minFilter===co||P.minFilter===fi)&&console.warn("THREE.WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),i.texParameteri(D,i.TEXTURE_WRAP_S,X[P.wrapS]),i.texParameteri(D,i.TEXTURE_WRAP_T,X[P.wrapT]),(D===i.TEXTURE_3D||D===i.TEXTURE_2D_ARRAY)&&i.texParameteri(D,i.TEXTURE_WRAP_R,X[P.wrapR]),i.texParameteri(D,i.TEXTURE_MAG_FILTER,W[P.magFilter]),i.texParameteri(D,i.TEXTURE_MIN_FILTER,W[P.minFilter]),P.compareFunction&&(i.texParameteri(D,i.TEXTURE_COMPARE_MODE,i.COMPARE_REF_TO_TEXTURE),i.texParameteri(D,i.TEXTURE_COMPARE_FUNC,tt[P.compareFunction])),t.has("EXT_texture_filter_anisotropic")===!0){if(P.magFilter===Mn||P.minFilter!==co&&P.minFilter!==fi||P.type===Qn&&t.has("OES_texture_float_linear")===!1)return;if(P.anisotropy>1||n.get(P).__currentAnisotropy){const J=t.get("EXT_texture_filter_anisotropic");i.texParameterf(D,J.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(P.anisotropy,s.getMaxAnisotropy())),n.get(P).__currentAnisotropy=P.anisotropy}}}function st(D,P){let J=!1;D.__webglInit===void 0&&(D.__webglInit=!0,P.addEventListener("dispose",S));const ut=P.source;let vt=f.get(ut);vt===void 0&&(vt={},f.set(ut,vt));const ct=k(P);if(ct!==D.__cacheKey){vt[ct]===void 0&&(vt[ct]={texture:i.createTexture(),usedTimes:0},r.memory.textures++,J=!0),vt[ct].usedTimes++;const Ut=vt[D.__cacheKey];Ut!==void 0&&(vt[D.__cacheKey].usedTimes--,Ut.usedTimes===0&&E(P)),D.__cacheKey=ct,D.__webglTexture=vt[ct].texture}return J}function A(D,P,J){let ut=i.TEXTURE_2D;(P.isDataArrayTexture||P.isCompressedArrayTexture)&&(ut=i.TEXTURE_2D_ARRAY),P.isData3DTexture&&(ut=i.TEXTURE_3D);const vt=st(D,P),ct=P.source;e.bindTexture(ut,D.__webglTexture,i.TEXTURE0+J);const Ut=n.get(ct);if(ct.version!==Ut.__version||vt===!0){e.activeTexture(i.TEXTURE0+J);const Ct=Me.getPrimaries(Me.workingColorSpace),It=P.colorSpace===ye?null:Me.getPrimaries(P.colorSpace),kt=P.colorSpace===ye||Ct===It?i.NONE:i.BROWSER_DEFAULT_WEBGL;i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,P.flipY),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,P.premultiplyAlpha),i.pixelStorei(i.UNPACK_ALIGNMENT,P.unpackAlignment),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,kt);let nt=v(P.image,!1,s.maxTextureSize);nt=Dt(P,nt);const Tt=o.convert(P.format,P.colorSpace),Q=o.convert(P.type);let ft=M(P.internalFormat,Tt,Q,P.colorSpace,P.isVideoTexture);K(ut,P);let pt;const Rt=P.mipmaps,Et=P.isVideoTexture!==!0,Mt=Ut.__version===void 0||vt===!0,z=ct.dataReady,et=T(P,nt);if(P.isDepthTexture)ft=x(P.format===Rs,P.type),Mt&&(Et?e.texStorage2D(i.TEXTURE_2D,1,ft,nt.width,nt.height):e.texImage2D(i.TEXTURE_2D,0,ft,nt.width,nt.height,0,Tt,Q,null));else if(P.isDataTexture)if(Rt.length>0){Et&&Mt&&e.texStorage2D(i.TEXTURE_2D,et,ft,Rt[0].width,Rt[0].height);for(let Y=0,ot=Rt.length;Y<ot;Y++)pt=Rt[Y],Et?z&&e.texSubImage2D(i.TEXTURE_2D,Y,0,0,pt.width,pt.height,Tt,Q,pt.data):e.texImage2D(i.TEXTURE_2D,Y,ft,pt.width,pt.height,0,Tt,Q,pt.data);P.generateMipmaps=!1}else Et?(Mt&&e.texStorage2D(i.TEXTURE_2D,et,ft,nt.width,nt.height),z&&e.texSubImage2D(i.TEXTURE_2D,0,0,0,nt.width,nt.height,Tt,Q,nt.data)):e.texImage2D(i.TEXTURE_2D,0,ft,nt.width,nt.height,0,Tt,Q,nt.data);else if(P.isCompressedTexture)if(P.isCompressedArrayTexture){Et&&Mt&&e.texStorage3D(i.TEXTURE_2D_ARRAY,et,ft,Rt[0].width,Rt[0].height,nt.depth);for(let Y=0,ot=Rt.length;Y<ot;Y++)if(pt=Rt[Y],P.format!==En)if(Tt!==null)if(Et){if(z)if(P.layerUpdates.size>0){const xt=al(pt.width,pt.height,P.format,P.type);for(const _t of P.layerUpdates){const Pt=pt.data.subarray(_t*xt/pt.data.BYTES_PER_ELEMENT,(_t+1)*xt/pt.data.BYTES_PER_ELEMENT);e.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,Y,0,0,_t,pt.width,pt.height,1,Tt,Pt)}P.clearLayerUpdates()}else e.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,Y,0,0,0,pt.width,pt.height,nt.depth,Tt,pt.data)}else e.compressedTexImage3D(i.TEXTURE_2D_ARRAY,Y,ft,pt.width,pt.height,nt.depth,0,pt.data,0,0);else console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else Et?z&&e.texSubImage3D(i.TEXTURE_2D_ARRAY,Y,0,0,0,pt.width,pt.height,nt.depth,Tt,Q,pt.data):e.texImage3D(i.TEXTURE_2D_ARRAY,Y,ft,pt.width,pt.height,nt.depth,0,Tt,Q,pt.data)}else{Et&&Mt&&e.texStorage2D(i.TEXTURE_2D,et,ft,Rt[0].width,Rt[0].height);for(let Y=0,ot=Rt.length;Y<ot;Y++)pt=Rt[Y],P.format!==En?Tt!==null?Et?z&&e.compressedTexSubImage2D(i.TEXTURE_2D,Y,0,0,pt.width,pt.height,Tt,pt.data):e.compressedTexImage2D(i.TEXTURE_2D,Y,ft,pt.width,pt.height,0,pt.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):Et?z&&e.texSubImage2D(i.TEXTURE_2D,Y,0,0,pt.width,pt.height,Tt,Q,pt.data):e.texImage2D(i.TEXTURE_2D,Y,ft,pt.width,pt.height,0,Tt,Q,pt.data)}else if(P.isDataArrayTexture)if(Et){if(Mt&&e.texStorage3D(i.TEXTURE_2D_ARRAY,et,ft,nt.width,nt.height,nt.depth),z)if(P.layerUpdates.size>0){const Y=al(nt.width,nt.height,P.format,P.type);for(const ot of P.layerUpdates){const xt=nt.data.subarray(ot*Y/nt.data.BYTES_PER_ELEMENT,(ot+1)*Y/nt.data.BYTES_PER_ELEMENT);e.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,ot,nt.width,nt.height,1,Tt,Q,xt)}P.clearLayerUpdates()}else e.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,0,nt.width,nt.height,nt.depth,Tt,Q,nt.data)}else e.texImage3D(i.TEXTURE_2D_ARRAY,0,ft,nt.width,nt.height,nt.depth,0,Tt,Q,nt.data);else if(P.isData3DTexture)Et?(Mt&&e.texStorage3D(i.TEXTURE_3D,et,ft,nt.width,nt.height,nt.depth),z&&e.texSubImage3D(i.TEXTURE_3D,0,0,0,0,nt.width,nt.height,nt.depth,Tt,Q,nt.data)):e.texImage3D(i.TEXTURE_3D,0,ft,nt.width,nt.height,nt.depth,0,Tt,Q,nt.data);else if(P.isFramebufferTexture){if(Mt)if(Et)e.texStorage2D(i.TEXTURE_2D,et,ft,nt.width,nt.height);else{let Y=nt.width,ot=nt.height;for(let xt=0;xt<et;xt++)e.texImage2D(i.TEXTURE_2D,xt,ft,Y,ot,0,Tt,Q,null),Y>>=1,ot>>=1}}else if(Rt.length>0){if(Et&&Mt){const Y=gt(Rt[0]);e.texStorage2D(i.TEXTURE_2D,et,ft,Y.width,Y.height)}for(let Y=0,ot=Rt.length;Y<ot;Y++)pt=Rt[Y],Et?z&&e.texSubImage2D(i.TEXTURE_2D,Y,0,0,Tt,Q,pt):e.texImage2D(i.TEXTURE_2D,Y,ft,Tt,Q,pt);P.generateMipmaps=!1}else if(Et){if(Mt){const Y=gt(nt);e.texStorage2D(i.TEXTURE_2D,et,ft,Y.width,Y.height)}z&&e.texSubImage2D(i.TEXTURE_2D,0,0,0,Tt,Q,nt)}else e.texImage2D(i.TEXTURE_2D,0,ft,Tt,Q,nt);m(P)&&p(ut),Ut.__version=ct.version,P.onUpdate&&P.onUpdate(P)}D.__version=P.version}function O(D,P,J){if(P.image.length!==6)return;const ut=st(D,P),vt=P.source;e.bindTexture(i.TEXTURE_CUBE_MAP,D.__webglTexture,i.TEXTURE0+J);const ct=n.get(vt);if(vt.version!==ct.__version||ut===!0){e.activeTexture(i.TEXTURE0+J);const Ut=Me.getPrimaries(Me.workingColorSpace),Ct=P.colorSpace===ye?null:Me.getPrimaries(P.colorSpace),It=P.colorSpace===ye||Ut===Ct?i.NONE:i.BROWSER_DEFAULT_WEBGL;i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,P.flipY),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,P.premultiplyAlpha),i.pixelStorei(i.UNPACK_ALIGNMENT,P.unpackAlignment),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,It);const kt=P.isCompressedTexture||P.image[0].isCompressedTexture,nt=P.image[0]&&P.image[0].isDataTexture,Tt=[];for(let ot=0;ot<6;ot++)!kt&&!nt?Tt[ot]=v(P.image[ot],!0,s.maxCubemapSize):Tt[ot]=nt?P.image[ot].image:P.image[ot],Tt[ot]=Dt(P,Tt[ot]);const Q=Tt[0],ft=o.convert(P.format,P.colorSpace),pt=o.convert(P.type),Rt=M(P.internalFormat,ft,pt,P.colorSpace),Et=P.isVideoTexture!==!0,Mt=ct.__version===void 0||ut===!0,z=vt.dataReady;let et=T(P,Q);K(i.TEXTURE_CUBE_MAP,P);let Y;if(kt){Et&&Mt&&e.texStorage2D(i.TEXTURE_CUBE_MAP,et,Rt,Q.width,Q.height);for(let ot=0;ot<6;ot++){Y=Tt[ot].mipmaps;for(let xt=0;xt<Y.length;xt++){const _t=Y[xt];P.format!==En?ft!==null?Et?z&&e.compressedTexSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ot,xt,0,0,_t.width,_t.height,ft,_t.data):e.compressedTexImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ot,xt,Rt,_t.width,_t.height,0,_t.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):Et?z&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ot,xt,0,0,_t.width,_t.height,ft,pt,_t.data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ot,xt,Rt,_t.width,_t.height,0,ft,pt,_t.data)}}}else{if(Y=P.mipmaps,Et&&Mt){Y.length>0&&et++;const ot=gt(Tt[0]);e.texStorage2D(i.TEXTURE_CUBE_MAP,et,Rt,ot.width,ot.height)}for(let ot=0;ot<6;ot++)if(nt){Et?z&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ot,0,0,0,Tt[ot].width,Tt[ot].height,ft,pt,Tt[ot].data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ot,0,Rt,Tt[ot].width,Tt[ot].height,0,ft,pt,Tt[ot].data);for(let xt=0;xt<Y.length;xt++){const Pt=Y[xt].image[ot].image;Et?z&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ot,xt+1,0,0,Pt.width,Pt.height,ft,pt,Pt.data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ot,xt+1,Rt,Pt.width,Pt.height,0,ft,pt,Pt.data)}}else{Et?z&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ot,0,0,0,ft,pt,Tt[ot]):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ot,0,Rt,ft,pt,Tt[ot]);for(let xt=0;xt<Y.length;xt++){const _t=Y[xt];Et?z&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ot,xt+1,0,0,ft,pt,_t.image[ot]):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ot,xt+1,Rt,ft,pt,_t.image[ot])}}}m(P)&&p(i.TEXTURE_CUBE_MAP),ct.__version=vt.version,P.onUpdate&&P.onUpdate(P)}D.__version=P.version}function $(D,P,J,ut,vt,ct){const Ut=o.convert(J.format,J.colorSpace),Ct=o.convert(J.type),It=M(J.internalFormat,Ut,Ct,J.colorSpace),kt=n.get(P),nt=n.get(J);if(nt.__renderTarget=P,!kt.__hasExternalTextures){const Tt=Math.max(1,P.width>>ct),Q=Math.max(1,P.height>>ct);vt===i.TEXTURE_3D||vt===i.TEXTURE_2D_ARRAY?e.texImage3D(vt,ct,It,Tt,Q,P.depth,0,Ut,Ct,null):e.texImage2D(vt,ct,It,Tt,Q,0,Ut,Ct,null)}e.bindFramebuffer(i.FRAMEBUFFER,D),At(P)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,ut,vt,nt.__webglTexture,0,at(P)):(vt===i.TEXTURE_2D||vt>=i.TEXTURE_CUBE_MAP_POSITIVE_X&&vt<=i.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&i.framebufferTexture2D(i.FRAMEBUFFER,ut,vt,nt.__webglTexture,ct),e.bindFramebuffer(i.FRAMEBUFFER,null)}function B(D,P,J){if(i.bindRenderbuffer(i.RENDERBUFFER,D),P.depthBuffer){const ut=P.depthTexture,vt=ut&&ut.isDepthTexture?ut.type:null,ct=x(P.stencilBuffer,vt),Ut=P.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,Ct=at(P);At(P)?a.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,Ct,ct,P.width,P.height):J?i.renderbufferStorageMultisample(i.RENDERBUFFER,Ct,ct,P.width,P.height):i.renderbufferStorage(i.RENDERBUFFER,ct,P.width,P.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,Ut,i.RENDERBUFFER,D)}else{const ut=P.textures;for(let vt=0;vt<ut.length;vt++){const ct=ut[vt],Ut=o.convert(ct.format,ct.colorSpace),Ct=o.convert(ct.type),It=M(ct.internalFormat,Ut,Ct,ct.colorSpace),kt=at(P);J&&At(P)===!1?i.renderbufferStorageMultisample(i.RENDERBUFFER,kt,It,P.width,P.height):At(P)?a.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,kt,It,P.width,P.height):i.renderbufferStorage(i.RENDERBUFFER,It,P.width,P.height)}}i.bindRenderbuffer(i.RENDERBUFFER,null)}function V(D,P){if(P&&P.isWebGLCubeRenderTarget)throw new Error("Depth Texture with cube render targets is not supported");if(e.bindFramebuffer(i.FRAMEBUFFER,D),!(P.depthTexture&&P.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");const ut=n.get(P.depthTexture);ut.__renderTarget=P,(!ut.__webglTexture||P.depthTexture.image.width!==P.width||P.depthTexture.image.height!==P.height)&&(P.depthTexture.image.width=P.width,P.depthTexture.image.height=P.height,P.depthTexture.needsUpdate=!0),q(P.depthTexture,0);const vt=ut.__webglTexture,ct=at(P);if(P.depthTexture.format===Ss)At(P)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,i.DEPTH_ATTACHMENT,i.TEXTURE_2D,vt,0,ct):i.framebufferTexture2D(i.FRAMEBUFFER,i.DEPTH_ATTACHMENT,i.TEXTURE_2D,vt,0);else if(P.depthTexture.format===Rs)At(P)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,i.DEPTH_STENCIL_ATTACHMENT,i.TEXTURE_2D,vt,0,ct):i.framebufferTexture2D(i.FRAMEBUFFER,i.DEPTH_STENCIL_ATTACHMENT,i.TEXTURE_2D,vt,0);else throw new Error("Unknown depthTexture format")}function Z(D){const P=n.get(D),J=D.isWebGLCubeRenderTarget===!0;if(P.__boundDepthTexture!==D.depthTexture){const ut=D.depthTexture;if(P.__depthDisposeCallback&&P.__depthDisposeCallback(),ut){const vt=()=>{delete P.__boundDepthTexture,delete P.__depthDisposeCallback,ut.removeEventListener("dispose",vt)};ut.addEventListener("dispose",vt),P.__depthDisposeCallback=vt}P.__boundDepthTexture=ut}if(D.depthTexture&&!P.__autoAllocateDepthBuffer){if(J)throw new Error("target.depthTexture not supported in Cube render targets");V(P.__webglFramebuffer,D)}else if(J){P.__webglDepthbuffer=[];for(let ut=0;ut<6;ut++)if(e.bindFramebuffer(i.FRAMEBUFFER,P.__webglFramebuffer[ut]),P.__webglDepthbuffer[ut]===void 0)P.__webglDepthbuffer[ut]=i.createRenderbuffer(),B(P.__webglDepthbuffer[ut],D,!1);else{const vt=D.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,ct=P.__webglDepthbuffer[ut];i.bindRenderbuffer(i.RENDERBUFFER,ct),i.framebufferRenderbuffer(i.FRAMEBUFFER,vt,i.RENDERBUFFER,ct)}}else if(e.bindFramebuffer(i.FRAMEBUFFER,P.__webglFramebuffer),P.__webglDepthbuffer===void 0)P.__webglDepthbuffer=i.createRenderbuffer(),B(P.__webglDepthbuffer,D,!1);else{const ut=D.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,vt=P.__webglDepthbuffer;i.bindRenderbuffer(i.RENDERBUFFER,vt),i.framebufferRenderbuffer(i.FRAMEBUFFER,ut,i.RENDERBUFFER,vt)}e.bindFramebuffer(i.FRAMEBUFFER,null)}function j(D,P,J){const ut=n.get(D);P!==void 0&&$(ut.__webglFramebuffer,D,D.texture,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,0),J!==void 0&&Z(D)}function St(D){const P=D.texture,J=n.get(D),ut=n.get(P);D.addEventListener("dispose",b);const vt=D.textures,ct=D.isWebGLCubeRenderTarget===!0,Ut=vt.length>1;if(Ut||(ut.__webglTexture===void 0&&(ut.__webglTexture=i.createTexture()),ut.__version=P.version,r.memory.textures++),ct){J.__webglFramebuffer=[];for(let Ct=0;Ct<6;Ct++)if(P.mipmaps&&P.mipmaps.length>0){J.__webglFramebuffer[Ct]=[];for(let It=0;It<P.mipmaps.length;It++)J.__webglFramebuffer[Ct][It]=i.createFramebuffer()}else J.__webglFramebuffer[Ct]=i.createFramebuffer()}else{if(P.mipmaps&&P.mipmaps.length>0){J.__webglFramebuffer=[];for(let Ct=0;Ct<P.mipmaps.length;Ct++)J.__webglFramebuffer[Ct]=i.createFramebuffer()}else J.__webglFramebuffer=i.createFramebuffer();if(Ut)for(let Ct=0,It=vt.length;Ct<It;Ct++){const kt=n.get(vt[Ct]);kt.__webglTexture===void 0&&(kt.__webglTexture=i.createTexture(),r.memory.textures++)}if(D.samples>0&&At(D)===!1){J.__webglMultisampledFramebuffer=i.createFramebuffer(),J.__webglColorRenderbuffer=[],e.bindFramebuffer(i.FRAMEBUFFER,J.__webglMultisampledFramebuffer);for(let Ct=0;Ct<vt.length;Ct++){const It=vt[Ct];J.__webglColorRenderbuffer[Ct]=i.createRenderbuffer(),i.bindRenderbuffer(i.RENDERBUFFER,J.__webglColorRenderbuffer[Ct]);const kt=o.convert(It.format,It.colorSpace),nt=o.convert(It.type),Tt=M(It.internalFormat,kt,nt,It.colorSpace,D.isXRRenderTarget===!0),Q=at(D);i.renderbufferStorageMultisample(i.RENDERBUFFER,Q,Tt,D.width,D.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+Ct,i.RENDERBUFFER,J.__webglColorRenderbuffer[Ct])}i.bindRenderbuffer(i.RENDERBUFFER,null),D.depthBuffer&&(J.__webglDepthRenderbuffer=i.createRenderbuffer(),B(J.__webglDepthRenderbuffer,D,!0)),e.bindFramebuffer(i.FRAMEBUFFER,null)}}if(ct){e.bindTexture(i.TEXTURE_CUBE_MAP,ut.__webglTexture),K(i.TEXTURE_CUBE_MAP,P);for(let Ct=0;Ct<6;Ct++)if(P.mipmaps&&P.mipmaps.length>0)for(let It=0;It<P.mipmaps.length;It++)$(J.__webglFramebuffer[Ct][It],D,P,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+Ct,It);else $(J.__webglFramebuffer[Ct],D,P,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+Ct,0);m(P)&&p(i.TEXTURE_CUBE_MAP),e.unbindTexture()}else if(Ut){for(let Ct=0,It=vt.length;Ct<It;Ct++){const kt=vt[Ct],nt=n.get(kt);e.bindTexture(i.TEXTURE_2D,nt.__webglTexture),K(i.TEXTURE_2D,kt),$(J.__webglFramebuffer,D,kt,i.COLOR_ATTACHMENT0+Ct,i.TEXTURE_2D,0),m(kt)&&p(i.TEXTURE_2D)}e.unbindTexture()}else{let Ct=i.TEXTURE_2D;if((D.isWebGL3DRenderTarget||D.isWebGLArrayRenderTarget)&&(Ct=D.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),e.bindTexture(Ct,ut.__webglTexture),K(Ct,P),P.mipmaps&&P.mipmaps.length>0)for(let It=0;It<P.mipmaps.length;It++)$(J.__webglFramebuffer[It],D,P,i.COLOR_ATTACHMENT0,Ct,It);else $(J.__webglFramebuffer,D,P,i.COLOR_ATTACHMENT0,Ct,0);m(P)&&p(Ct),e.unbindTexture()}D.depthBuffer&&Z(D)}function mt(D){const P=D.textures;for(let J=0,ut=P.length;J<ut;J++){const vt=P[J];if(m(vt)){const ct=_(D),Ut=n.get(vt).__webglTexture;e.bindTexture(ct,Ut),p(ct),e.unbindTexture()}}}const ht=[],U=[];function dt(D){if(D.samples>0){if(At(D)===!1){const P=D.textures,J=D.width,ut=D.height;let vt=i.COLOR_BUFFER_BIT;const ct=D.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,Ut=n.get(D),Ct=P.length>1;if(Ct)for(let It=0;It<P.length;It++)e.bindFramebuffer(i.FRAMEBUFFER,Ut.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+It,i.RENDERBUFFER,null),e.bindFramebuffer(i.FRAMEBUFFER,Ut.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+It,i.TEXTURE_2D,null,0);e.bindFramebuffer(i.READ_FRAMEBUFFER,Ut.__webglMultisampledFramebuffer),e.bindFramebuffer(i.DRAW_FRAMEBUFFER,Ut.__webglFramebuffer);for(let It=0;It<P.length;It++){if(D.resolveDepthBuffer&&(D.depthBuffer&&(vt|=i.DEPTH_BUFFER_BIT),D.stencilBuffer&&D.resolveStencilBuffer&&(vt|=i.STENCIL_BUFFER_BIT)),Ct){i.framebufferRenderbuffer(i.READ_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.RENDERBUFFER,Ut.__webglColorRenderbuffer[It]);const kt=n.get(P[It]).__webglTexture;i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,kt,0)}i.blitFramebuffer(0,0,J,ut,0,0,J,ut,vt,i.NEAREST),c===!0&&(ht.length=0,U.length=0,ht.push(i.COLOR_ATTACHMENT0+It),D.depthBuffer&&D.resolveDepthBuffer===!1&&(ht.push(ct),U.push(ct),i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,U)),i.invalidateFramebuffer(i.READ_FRAMEBUFFER,ht))}if(e.bindFramebuffer(i.READ_FRAMEBUFFER,null),e.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),Ct)for(let It=0;It<P.length;It++){e.bindFramebuffer(i.FRAMEBUFFER,Ut.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+It,i.RENDERBUFFER,Ut.__webglColorRenderbuffer[It]);const kt=n.get(P[It]).__webglTexture;e.bindFramebuffer(i.FRAMEBUFFER,Ut.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+It,i.TEXTURE_2D,kt,0)}e.bindFramebuffer(i.DRAW_FRAMEBUFFER,Ut.__webglMultisampledFramebuffer)}else if(D.depthBuffer&&D.resolveDepthBuffer===!1&&c){const P=D.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,[P])}}}function at(D){return Math.min(s.maxSamples,D.samples)}function At(D){const P=n.get(D);return D.samples>0&&t.has("WEBGL_multisampled_render_to_texture")===!0&&P.__useRenderToTexture!==!1}function bt(D){const P=r.render.frame;l.get(D)!==P&&(l.set(D,P),D.update())}function Dt(D,P){const J=D.colorSpace,ut=D.format,vt=D.type;return D.isCompressedTexture===!0||D.isVideoTexture===!0||J!==zn&&J!==ye&&(Me.getTransfer(J)===Te?(ut!==En||vt!==ei)&&console.warn("THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):console.error("THREE.WebGLTextures: Unsupported texture color space:",J)),P}function gt(D){return typeof HTMLImageElement<"u"&&D instanceof HTMLImageElement?(u.width=D.naturalWidth||D.width,u.height=D.naturalHeight||D.height):typeof VideoFrame<"u"&&D instanceof VideoFrame?(u.width=D.displayWidth,u.height=D.displayHeight):(u.width=D.width,u.height=D.height),u}this.allocateTextureUnit=L,this.resetTextureUnits=I,this.setTexture2D=q,this.setTexture2DArray=H,this.setTexture3D=G,this.setTextureCube=F,this.rebindTextures=j,this.setupRenderTarget=St,this.updateRenderTargetMipmap=mt,this.updateMultisampleRenderTarget=dt,this.setupDepthRenderbuffer=Z,this.setupFrameBufferTexture=$,this.useMultisampledRTT=At}function _g(i,t){function e(n,s=ye){let o;const r=Me.getTransfer(s);if(n===ei)return i.UNSIGNED_BYTE;if(n===Qa)return i.UNSIGNED_SHORT_4_4_4_4;if(n===tc)return i.UNSIGNED_SHORT_5_5_5_1;if(n===nu)return i.UNSIGNED_INT_5_9_9_9_REV;if(n===tu)return i.BYTE;if(n===eu)return i.SHORT;if(n===oo)return i.UNSIGNED_SHORT;if(n===ja)return i.INT;if(n===qi)return i.UNSIGNED_INT;if(n===Qn)return i.FLOAT;if(n===Tn)return i.HALF_FLOAT;if(n===iu)return i.ALPHA;if(n===su)return i.RGB;if(n===En)return i.RGBA;if(n===ou)return i.LUMINANCE;if(n===ru)return i.LUMINANCE_ALPHA;if(n===Ss)return i.DEPTH_COMPONENT;if(n===Rs)return i.DEPTH_STENCIL;if(n===ec)return i.RED;if(n===nc)return i.RED_INTEGER;if(n===au)return i.RG;if(n===ic)return i.RG_INTEGER;if(n===sc)return i.RGBA_INTEGER;if(n===Vo||n===Wo||n===Xo||n===qo)if(r===Te)if(o=t.get("WEBGL_compressed_texture_s3tc_srgb"),o!==null){if(n===Vo)return o.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===Wo)return o.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===Xo)return o.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===qo)return o.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(o=t.get("WEBGL_compressed_texture_s3tc"),o!==null){if(n===Vo)return o.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===Wo)return o.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===Xo)return o.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===qo)return o.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===pa||n===ma||n===ga||n===va)if(o=t.get("WEBGL_compressed_texture_pvrtc"),o!==null){if(n===pa)return o.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===ma)return o.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===ga)return o.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===va)return o.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===xa||n===_a||n===Ma)if(o=t.get("WEBGL_compressed_texture_etc"),o!==null){if(n===xa||n===_a)return r===Te?o.COMPRESSED_SRGB8_ETC2:o.COMPRESSED_RGB8_ETC2;if(n===Ma)return r===Te?o.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:o.COMPRESSED_RGBA8_ETC2_EAC}else return null;if(n===ya||n===Sa||n===wa||n===ba||n===Ea||n===Ta||n===Aa||n===Ra||n===Ca||n===Pa||n===La||n===Da||n===Ia||n===Na)if(o=t.get("WEBGL_compressed_texture_astc"),o!==null){if(n===ya)return r===Te?o.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:o.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===Sa)return r===Te?o.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:o.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===wa)return r===Te?o.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:o.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===ba)return r===Te?o.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:o.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===Ea)return r===Te?o.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:o.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===Ta)return r===Te?o.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:o.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===Aa)return r===Te?o.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:o.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===Ra)return r===Te?o.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:o.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===Ca)return r===Te?o.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:o.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===Pa)return r===Te?o.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:o.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===La)return r===Te?o.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:o.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===Da)return r===Te?o.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:o.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===Ia)return r===Te?o.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:o.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===Na)return r===Te?o.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:o.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===Yo||n===Ua||n===Fa)if(o=t.get("EXT_texture_compression_bptc"),o!==null){if(n===Yo)return r===Te?o.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:o.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===Ua)return o.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===Fa)return o.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===cu||n===Ba||n===Oa||n===ka)if(o=t.get("EXT_texture_compression_rgtc"),o!==null){if(n===Yo)return o.COMPRESSED_RED_RGTC1_EXT;if(n===Ba)return o.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===Oa)return o.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===ka)return o.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===As?i.UNSIGNED_INT_24_8:i[n]!==void 0?i[n]:null}return{convert:e}}const Mg=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,yg=`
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

}`;class Sg{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(t,e,n){if(this.texture===null){const s=new fn,o=t.properties.get(s);o.__webglTexture=e.texture,(e.depthNear!==n.depthNear||e.depthFar!==n.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=s}}getMesh(t){if(this.texture!==null&&this.mesh===null){const e=t.cameras[0].viewport,n=new ln({vertexShader:Mg,fragmentShader:yg,uniforms:{depthColor:{value:this.texture},depthWidth:{value:e.z},depthHeight:{value:e.w}}});this.mesh=new it(new Zn(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}}class wg extends Ds{constructor(t,e){super();const n=this;let s=null,o=1,r=null,a="local-floor",c=1,u=null,l=null,d=null,f=null,h=null,g=null;const v=new Sg,m=e.getContextAttributes();let p=null,_=null;const M=[],x=[],T=new Nt;let S=null;const b=new _n;b.viewport=new be;const R=new _n;R.viewport=new be;const E=[b,R],y=new Gf;let w=null,I=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(A){let O=M[A];return O===void 0&&(O=new Br,M[A]=O),O.getTargetRaySpace()},this.getControllerGrip=function(A){let O=M[A];return O===void 0&&(O=new Br,M[A]=O),O.getGripSpace()},this.getHand=function(A){let O=M[A];return O===void 0&&(O=new Br,M[A]=O),O.getHandSpace()};function L(A){const O=x.indexOf(A.inputSource);if(O===-1)return;const $=M[O];$!==void 0&&($.update(A.inputSource,A.frame,u||r),$.dispatchEvent({type:A.type,data:A.inputSource}))}function k(){s.removeEventListener("select",L),s.removeEventListener("selectstart",L),s.removeEventListener("selectend",L),s.removeEventListener("squeeze",L),s.removeEventListener("squeezestart",L),s.removeEventListener("squeezeend",L),s.removeEventListener("end",k),s.removeEventListener("inputsourceschange",q);for(let A=0;A<M.length;A++){const O=x[A];O!==null&&(x[A]=null,M[A].disconnect(O))}w=null,I=null,v.reset(),t.setRenderTarget(p),h=null,f=null,d=null,s=null,_=null,st.stop(),n.isPresenting=!1,t.setPixelRatio(S),t.setSize(T.width,T.height,!1),n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(A){o=A,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(A){a=A,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return u||r},this.setReferenceSpace=function(A){u=A},this.getBaseLayer=function(){return f!==null?f:h},this.getBinding=function(){return d},this.getFrame=function(){return g},this.getSession=function(){return s},this.setSession=async function(A){if(s=A,s!==null){if(p=t.getRenderTarget(),s.addEventListener("select",L),s.addEventListener("selectstart",L),s.addEventListener("selectend",L),s.addEventListener("squeeze",L),s.addEventListener("squeezestart",L),s.addEventListener("squeezeend",L),s.addEventListener("end",k),s.addEventListener("inputsourceschange",q),m.xrCompatible!==!0&&await e.makeXRCompatible(),S=t.getPixelRatio(),t.getSize(T),typeof XRWebGLBinding<"u"&&"createProjectionLayer"in XRWebGLBinding.prototype){let $=null,B=null,V=null;m.depth&&(V=m.stencil?e.DEPTH24_STENCIL8:e.DEPTH_COMPONENT24,$=m.stencil?Rs:Ss,B=m.stencil?As:qi);const Z={colorFormat:e.RGBA8,depthFormat:V,scaleFactor:o};d=new XRWebGLBinding(s,e),f=d.createProjectionLayer(Z),s.updateRenderState({layers:[f]}),t.setPixelRatio(1),t.setSize(f.textureWidth,f.textureHeight,!1),_=new ni(f.textureWidth,f.textureHeight,{format:En,type:ei,depthTexture:new Mu(f.textureWidth,f.textureHeight,B,void 0,void 0,void 0,void 0,void 0,void 0,$),stencilBuffer:m.stencil,colorSpace:t.outputColorSpace,samples:m.antialias?4:0,resolveDepthBuffer:f.ignoreDepthValues===!1,resolveStencilBuffer:f.ignoreDepthValues===!1})}else{const $={antialias:m.antialias,alpha:!0,depth:m.depth,stencil:m.stencil,framebufferScaleFactor:o};h=new XRWebGLLayer(s,e,$),s.updateRenderState({baseLayer:h}),t.setPixelRatio(1),t.setSize(h.framebufferWidth,h.framebufferHeight,!1),_=new ni(h.framebufferWidth,h.framebufferHeight,{format:En,type:ei,colorSpace:t.outputColorSpace,stencilBuffer:m.stencil,resolveDepthBuffer:h.ignoreDepthValues===!1,resolveStencilBuffer:h.ignoreDepthValues===!1})}_.isXRRenderTarget=!0,this.setFoveation(c),u=null,r=await s.requestReferenceSpace(a),st.setContext(s),st.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return v.getDepthTexture()};function q(A){for(let O=0;O<A.removed.length;O++){const $=A.removed[O],B=x.indexOf($);B>=0&&(x[B]=null,M[B].disconnect($))}for(let O=0;O<A.added.length;O++){const $=A.added[O];let B=x.indexOf($);if(B===-1){for(let Z=0;Z<M.length;Z++)if(Z>=x.length){x.push($),B=Z;break}else if(x[Z]===null){x[Z]=$,B=Z;break}if(B===-1)break}const V=M[B];V&&V.connect($)}}const H=new C,G=new C;function F(A,O,$){H.setFromMatrixPosition(O.matrixWorld),G.setFromMatrixPosition($.matrixWorld);const B=H.distanceTo(G),V=O.projectionMatrix.elements,Z=$.projectionMatrix.elements,j=V[14]/(V[10]-1),St=V[14]/(V[10]+1),mt=(V[9]+1)/V[5],ht=(V[9]-1)/V[5],U=(V[8]-1)/V[0],dt=(Z[8]+1)/Z[0],at=j*U,At=j*dt,bt=B/(-U+dt),Dt=bt*-U;if(O.matrixWorld.decompose(A.position,A.quaternion,A.scale),A.translateX(Dt),A.translateZ(bt),A.matrixWorld.compose(A.position,A.quaternion,A.scale),A.matrixWorldInverse.copy(A.matrixWorld).invert(),V[10]===-1)A.projectionMatrix.copy(O.projectionMatrix),A.projectionMatrixInverse.copy(O.projectionMatrixInverse);else{const gt=j+bt,D=St+bt,P=at-Dt,J=At+(B-Dt),ut=mt*St/D*gt,vt=ht*St/D*gt;A.projectionMatrix.makePerspective(P,J,ut,vt,gt,D),A.projectionMatrixInverse.copy(A.projectionMatrix).invert()}}function X(A,O){O===null?A.matrixWorld.copy(A.matrix):A.matrixWorld.multiplyMatrices(O.matrixWorld,A.matrix),A.matrixWorldInverse.copy(A.matrixWorld).invert()}this.updateCamera=function(A){if(s===null)return;let O=A.near,$=A.far;v.texture!==null&&(v.depthNear>0&&(O=v.depthNear),v.depthFar>0&&($=v.depthFar)),y.near=R.near=b.near=O,y.far=R.far=b.far=$,(w!==y.near||I!==y.far)&&(s.updateRenderState({depthNear:y.near,depthFar:y.far}),w=y.near,I=y.far),b.layers.mask=A.layers.mask|2,R.layers.mask=A.layers.mask|4,y.layers.mask=b.layers.mask|R.layers.mask;const B=A.parent,V=y.cameras;X(y,B);for(let Z=0;Z<V.length;Z++)X(V[Z],B);V.length===2?F(y,b,R):y.projectionMatrix.copy(b.projectionMatrix),W(A,y,B)};function W(A,O,$){$===null?A.matrix.copy(O.matrixWorld):(A.matrix.copy($.matrixWorld),A.matrix.invert(),A.matrix.multiply(O.matrixWorld)),A.matrix.decompose(A.position,A.quaternion,A.scale),A.updateMatrixWorld(!0),A.projectionMatrix.copy(O.projectionMatrix),A.projectionMatrixInverse.copy(O.projectionMatrixInverse),A.isPerspectiveCamera&&(A.fov=Cs*2*Math.atan(1/A.projectionMatrix.elements[5]),A.zoom=1)}this.getCamera=function(){return y},this.getFoveation=function(){if(!(f===null&&h===null))return c},this.setFoveation=function(A){c=A,f!==null&&(f.fixedFoveation=A),h!==null&&h.fixedFoveation!==void 0&&(h.fixedFoveation=A)},this.hasDepthSensing=function(){return v.texture!==null},this.getDepthSensingMesh=function(){return v.getMesh(y)};let tt=null;function K(A,O){if(l=O.getViewerPose(u||r),g=O,l!==null){const $=l.views;h!==null&&(t.setRenderTargetFramebuffer(_,h.framebuffer),t.setRenderTarget(_));let B=!1;$.length!==y.cameras.length&&(y.cameras.length=0,B=!0);for(let j=0;j<$.length;j++){const St=$[j];let mt=null;if(h!==null)mt=h.getViewport(St);else{const U=d.getViewSubImage(f,St);mt=U.viewport,j===0&&(t.setRenderTargetTextures(_,U.colorTexture,f.ignoreDepthValues?void 0:U.depthStencilTexture),t.setRenderTarget(_))}let ht=E[j];ht===void 0&&(ht=new _n,ht.layers.enable(j),ht.viewport=new be,E[j]=ht),ht.matrix.fromArray(St.transform.matrix),ht.matrix.decompose(ht.position,ht.quaternion,ht.scale),ht.projectionMatrix.fromArray(St.projectionMatrix),ht.projectionMatrixInverse.copy(ht.projectionMatrix).invert(),ht.viewport.set(mt.x,mt.y,mt.width,mt.height),j===0&&(y.matrix.copy(ht.matrix),y.matrix.decompose(y.position,y.quaternion,y.scale)),B===!0&&y.cameras.push(ht)}const V=s.enabledFeatures;if(V&&V.includes("depth-sensing")&&s.depthUsage=="gpu-optimized"&&d){const j=d.getDepthInformation($[0]);j&&j.isValid&&j.texture&&v.init(t,j,s.renderState)}}for(let $=0;$<M.length;$++){const B=x[$],V=M[$];B!==null&&V!==void 0&&V.update(B,O,u||r)}tt&&tt(A,O),O.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:O}),g=null}const st=new wu;st.setAnimationLoop(K),this.setAnimationLoop=function(A){tt=A},this.dispose=function(){}}}const Fi=new ke,bg=new Xt;function Eg(i,t){function e(m,p){m.matrixAutoUpdate===!0&&m.updateMatrix(),p.value.copy(m.matrix)}function n(m,p){p.color.getRGB(m.fogColor.value,mu(i)),p.isFog?(m.fogNear.value=p.near,m.fogFar.value=p.far):p.isFogExp2&&(m.fogDensity.value=p.density)}function s(m,p,_,M,x){p.isMeshBasicMaterial||p.isMeshLambertMaterial?o(m,p):p.isMeshToonMaterial?(o(m,p),d(m,p)):p.isMeshPhongMaterial?(o(m,p),l(m,p)):p.isMeshStandardMaterial?(o(m,p),f(m,p),p.isMeshPhysicalMaterial&&h(m,p,x)):p.isMeshMatcapMaterial?(o(m,p),g(m,p)):p.isMeshDepthMaterial?o(m,p):p.isMeshDistanceMaterial?(o(m,p),v(m,p)):p.isMeshNormalMaterial?o(m,p):p.isLineBasicMaterial?(r(m,p),p.isLineDashedMaterial&&a(m,p)):p.isPointsMaterial?c(m,p,_,M):p.isSpriteMaterial?u(m,p):p.isShadowMaterial?(m.color.value.copy(p.color),m.opacity.value=p.opacity):p.isShaderMaterial&&(p.uniformsNeedUpdate=!1)}function o(m,p){m.opacity.value=p.opacity,p.color&&m.diffuse.value.copy(p.color),p.emissive&&m.emissive.value.copy(p.emissive).multiplyScalar(p.emissiveIntensity),p.map&&(m.map.value=p.map,e(p.map,m.mapTransform)),p.alphaMap&&(m.alphaMap.value=p.alphaMap,e(p.alphaMap,m.alphaMapTransform)),p.bumpMap&&(m.bumpMap.value=p.bumpMap,e(p.bumpMap,m.bumpMapTransform),m.bumpScale.value=p.bumpScale,p.side===dn&&(m.bumpScale.value*=-1)),p.normalMap&&(m.normalMap.value=p.normalMap,e(p.normalMap,m.normalMapTransform),m.normalScale.value.copy(p.normalScale),p.side===dn&&m.normalScale.value.negate()),p.displacementMap&&(m.displacementMap.value=p.displacementMap,e(p.displacementMap,m.displacementMapTransform),m.displacementScale.value=p.displacementScale,m.displacementBias.value=p.displacementBias),p.emissiveMap&&(m.emissiveMap.value=p.emissiveMap,e(p.emissiveMap,m.emissiveMapTransform)),p.specularMap&&(m.specularMap.value=p.specularMap,e(p.specularMap,m.specularMapTransform)),p.alphaTest>0&&(m.alphaTest.value=p.alphaTest);const _=t.get(p),M=_.envMap,x=_.envMapRotation;M&&(m.envMap.value=M,Fi.copy(x),Fi.x*=-1,Fi.y*=-1,Fi.z*=-1,M.isCubeTexture&&M.isRenderTargetTexture===!1&&(Fi.y*=-1,Fi.z*=-1),m.envMapRotation.value.setFromMatrix4(bg.makeRotationFromEuler(Fi)),m.flipEnvMap.value=M.isCubeTexture&&M.isRenderTargetTexture===!1?-1:1,m.reflectivity.value=p.reflectivity,m.ior.value=p.ior,m.refractionRatio.value=p.refractionRatio),p.lightMap&&(m.lightMap.value=p.lightMap,m.lightMapIntensity.value=p.lightMapIntensity,e(p.lightMap,m.lightMapTransform)),p.aoMap&&(m.aoMap.value=p.aoMap,m.aoMapIntensity.value=p.aoMapIntensity,e(p.aoMap,m.aoMapTransform))}function r(m,p){m.diffuse.value.copy(p.color),m.opacity.value=p.opacity,p.map&&(m.map.value=p.map,e(p.map,m.mapTransform))}function a(m,p){m.dashSize.value=p.dashSize,m.totalSize.value=p.dashSize+p.gapSize,m.scale.value=p.scale}function c(m,p,_,M){m.diffuse.value.copy(p.color),m.opacity.value=p.opacity,m.size.value=p.size*_,m.scale.value=M*.5,p.map&&(m.map.value=p.map,e(p.map,m.uvTransform)),p.alphaMap&&(m.alphaMap.value=p.alphaMap,e(p.alphaMap,m.alphaMapTransform)),p.alphaTest>0&&(m.alphaTest.value=p.alphaTest)}function u(m,p){m.diffuse.value.copy(p.color),m.opacity.value=p.opacity,m.rotation.value=p.rotation,p.map&&(m.map.value=p.map,e(p.map,m.mapTransform)),p.alphaMap&&(m.alphaMap.value=p.alphaMap,e(p.alphaMap,m.alphaMapTransform)),p.alphaTest>0&&(m.alphaTest.value=p.alphaTest)}function l(m,p){m.specular.value.copy(p.specular),m.shininess.value=Math.max(p.shininess,1e-4)}function d(m,p){p.gradientMap&&(m.gradientMap.value=p.gradientMap)}function f(m,p){m.metalness.value=p.metalness,p.metalnessMap&&(m.metalnessMap.value=p.metalnessMap,e(p.metalnessMap,m.metalnessMapTransform)),m.roughness.value=p.roughness,p.roughnessMap&&(m.roughnessMap.value=p.roughnessMap,e(p.roughnessMap,m.roughnessMapTransform)),p.envMap&&(m.envMapIntensity.value=p.envMapIntensity)}function h(m,p,_){m.ior.value=p.ior,p.sheen>0&&(m.sheenColor.value.copy(p.sheenColor).multiplyScalar(p.sheen),m.sheenRoughness.value=p.sheenRoughness,p.sheenColorMap&&(m.sheenColorMap.value=p.sheenColorMap,e(p.sheenColorMap,m.sheenColorMapTransform)),p.sheenRoughnessMap&&(m.sheenRoughnessMap.value=p.sheenRoughnessMap,e(p.sheenRoughnessMap,m.sheenRoughnessMapTransform))),p.clearcoat>0&&(m.clearcoat.value=p.clearcoat,m.clearcoatRoughness.value=p.clearcoatRoughness,p.clearcoatMap&&(m.clearcoatMap.value=p.clearcoatMap,e(p.clearcoatMap,m.clearcoatMapTransform)),p.clearcoatRoughnessMap&&(m.clearcoatRoughnessMap.value=p.clearcoatRoughnessMap,e(p.clearcoatRoughnessMap,m.clearcoatRoughnessMapTransform)),p.clearcoatNormalMap&&(m.clearcoatNormalMap.value=p.clearcoatNormalMap,e(p.clearcoatNormalMap,m.clearcoatNormalMapTransform),m.clearcoatNormalScale.value.copy(p.clearcoatNormalScale),p.side===dn&&m.clearcoatNormalScale.value.negate())),p.dispersion>0&&(m.dispersion.value=p.dispersion),p.iridescence>0&&(m.iridescence.value=p.iridescence,m.iridescenceIOR.value=p.iridescenceIOR,m.iridescenceThicknessMinimum.value=p.iridescenceThicknessRange[0],m.iridescenceThicknessMaximum.value=p.iridescenceThicknessRange[1],p.iridescenceMap&&(m.iridescenceMap.value=p.iridescenceMap,e(p.iridescenceMap,m.iridescenceMapTransform)),p.iridescenceThicknessMap&&(m.iridescenceThicknessMap.value=p.iridescenceThicknessMap,e(p.iridescenceThicknessMap,m.iridescenceThicknessMapTransform))),p.transmission>0&&(m.transmission.value=p.transmission,m.transmissionSamplerMap.value=_.texture,m.transmissionSamplerSize.value.set(_.width,_.height),p.transmissionMap&&(m.transmissionMap.value=p.transmissionMap,e(p.transmissionMap,m.transmissionMapTransform)),m.thickness.value=p.thickness,p.thicknessMap&&(m.thicknessMap.value=p.thicknessMap,e(p.thicknessMap,m.thicknessMapTransform)),m.attenuationDistance.value=p.attenuationDistance,m.attenuationColor.value.copy(p.attenuationColor)),p.anisotropy>0&&(m.anisotropyVector.value.set(p.anisotropy*Math.cos(p.anisotropyRotation),p.anisotropy*Math.sin(p.anisotropyRotation)),p.anisotropyMap&&(m.anisotropyMap.value=p.anisotropyMap,e(p.anisotropyMap,m.anisotropyMapTransform))),m.specularIntensity.value=p.specularIntensity,m.specularColor.value.copy(p.specularColor),p.specularColorMap&&(m.specularColorMap.value=p.specularColorMap,e(p.specularColorMap,m.specularColorMapTransform)),p.specularIntensityMap&&(m.specularIntensityMap.value=p.specularIntensityMap,e(p.specularIntensityMap,m.specularIntensityMapTransform))}function g(m,p){p.matcap&&(m.matcap.value=p.matcap)}function v(m,p){const _=t.get(p).light;m.referencePosition.value.setFromMatrixPosition(_.matrixWorld),m.nearDistance.value=_.shadow.camera.near,m.farDistance.value=_.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:s}}function Tg(i,t,e,n){let s={},o={},r=[];const a=i.getParameter(i.MAX_UNIFORM_BUFFER_BINDINGS);function c(_,M){const x=M.program;n.uniformBlockBinding(_,x)}function u(_,M){let x=s[_.id];x===void 0&&(g(_),x=l(_),s[_.id]=x,_.addEventListener("dispose",m));const T=M.program;n.updateUBOMapping(_,T);const S=t.render.frame;o[_.id]!==S&&(f(_),o[_.id]=S)}function l(_){const M=d();_.__bindingPointIndex=M;const x=i.createBuffer(),T=_.__size,S=_.usage;return i.bindBuffer(i.UNIFORM_BUFFER,x),i.bufferData(i.UNIFORM_BUFFER,T,S),i.bindBuffer(i.UNIFORM_BUFFER,null),i.bindBufferBase(i.UNIFORM_BUFFER,M,x),x}function d(){for(let _=0;_<a;_++)if(r.indexOf(_)===-1)return r.push(_),_;return console.error("THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function f(_){const M=s[_.id],x=_.uniforms,T=_.__cache;i.bindBuffer(i.UNIFORM_BUFFER,M);for(let S=0,b=x.length;S<b;S++){const R=Array.isArray(x[S])?x[S]:[x[S]];for(let E=0,y=R.length;E<y;E++){const w=R[E];if(h(w,S,E,T)===!0){const I=w.__offset,L=Array.isArray(w.value)?w.value:[w.value];let k=0;for(let q=0;q<L.length;q++){const H=L[q],G=v(H);typeof H=="number"||typeof H=="boolean"?(w.__data[0]=H,i.bufferSubData(i.UNIFORM_BUFFER,I+k,w.__data)):H.isMatrix3?(w.__data[0]=H.elements[0],w.__data[1]=H.elements[1],w.__data[2]=H.elements[2],w.__data[3]=0,w.__data[4]=H.elements[3],w.__data[5]=H.elements[4],w.__data[6]=H.elements[5],w.__data[7]=0,w.__data[8]=H.elements[6],w.__data[9]=H.elements[7],w.__data[10]=H.elements[8],w.__data[11]=0):(H.toArray(w.__data,k),k+=G.storage/Float32Array.BYTES_PER_ELEMENT)}i.bufferSubData(i.UNIFORM_BUFFER,I,w.__data)}}}i.bindBuffer(i.UNIFORM_BUFFER,null)}function h(_,M,x,T){const S=_.value,b=M+"_"+x;if(T[b]===void 0)return typeof S=="number"||typeof S=="boolean"?T[b]=S:T[b]=S.clone(),!0;{const R=T[b];if(typeof S=="number"||typeof S=="boolean"){if(R!==S)return T[b]=S,!0}else if(R.equals(S)===!1)return R.copy(S),!0}return!1}function g(_){const M=_.uniforms;let x=0;const T=16;for(let b=0,R=M.length;b<R;b++){const E=Array.isArray(M[b])?M[b]:[M[b]];for(let y=0,w=E.length;y<w;y++){const I=E[y],L=Array.isArray(I.value)?I.value:[I.value];for(let k=0,q=L.length;k<q;k++){const H=L[k],G=v(H),F=x%T,X=F%G.boundary,W=F+X;x+=X,W!==0&&T-W<G.storage&&(x+=T-W),I.__data=new Float32Array(G.storage/Float32Array.BYTES_PER_ELEMENT),I.__offset=x,x+=G.storage}}}const S=x%T;return S>0&&(x+=T-S),_.__size=x,_.__cache={},this}function v(_){const M={boundary:0,storage:0};return typeof _=="number"||typeof _=="boolean"?(M.boundary=4,M.storage=4):_.isVector2?(M.boundary=8,M.storage=8):_.isVector3||_.isColor?(M.boundary=16,M.storage=12):_.isVector4?(M.boundary=16,M.storage=16):_.isMatrix3?(M.boundary=48,M.storage=48):_.isMatrix4?(M.boundary=64,M.storage=64):_.isTexture?console.warn("THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group."):console.warn("THREE.WebGLRenderer: Unsupported uniform value type.",_),M}function m(_){const M=_.target;M.removeEventListener("dispose",m);const x=r.indexOf(M.__bindingPointIndex);r.splice(x,1),i.deleteBuffer(s[M.id]),delete s[M.id],delete o[M.id]}function p(){for(const _ in s)i.deleteBuffer(s[_]);r=[],s={},o={}}return{bind:c,update:u,dispose:p}}class Ag{constructor(t={}){const{canvas:e=kd(),context:n=null,depth:s=!0,stencil:o=!1,alpha:r=!1,antialias:a=!1,premultipliedAlpha:c=!0,preserveDrawingBuffer:u=!1,powerPreference:l="default",failIfMajorPerformanceCaveat:d=!1,reverseDepthBuffer:f=!1}=t;this.isWebGLRenderer=!0;let h;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");h=n.getContextAttributes().alpha}else h=r;const g=new Uint32Array(4),v=new Int32Array(4);let m=null,p=null;const _=[],M=[];this.domElement=e,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this._outputColorSpace=ne,this.toneMapping=Dn,this.toneMappingExposure=1;const x=this;let T=!1,S=0,b=0,R=null,E=-1,y=null;const w=new be,I=new be;let L=null;const k=new Kt(0);let q=0,H=e.width,G=e.height,F=1,X=null,W=null;const tt=new be(0,0,H,G),K=new be(0,0,H,G);let st=!1;const A=new fc;let O=!1,$=!1;this.transmissionResolutionScale=1;const B=new Xt,V=new Xt,Z=new C,j=new be,St={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0};let mt=!1;function ht(){return R===null?F:1}let U=n;function dt(N,rt){return e.getContext(N,rt)}try{const N={alpha:!0,depth:s,stencil:o,antialias:a,premultipliedAlpha:c,preserveDrawingBuffer:u,powerPreference:l,failIfMajorPerformanceCaveat:d};if("setAttribute"in e&&e.setAttribute("data-engine",`three.js r${Za}`),e.addEventListener("webglcontextlost",ot,!1),e.addEventListener("webglcontextrestored",xt,!1),e.addEventListener("webglcontextcreationerror",_t,!1),U===null){const rt="webgl2";if(U=dt(rt,N),U===null)throw dt(rt)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}}catch(N){throw console.error("THREE.WebGLRenderer: "+N.message),N}let at,At,bt,Dt,gt,D,P,J,ut,vt,ct,Ut,Ct,It,kt,nt,Tt,Q,ft,pt,Rt,Et,Mt,z;function et(){at=new Bp(U),at.init(),Et=new _g(U,at),At=new Pp(U,at,t,Et),bt=new vg(U,at),At.reverseDepthBuffer&&f&&bt.buffers.depth.setReversed(!0),Dt=new zp(U),gt=new sg,D=new xg(U,at,bt,gt,At,Et,Dt),P=new Dp(x),J=new Fp(x),ut=new qf(U),Mt=new Rp(U,ut),vt=new Op(U,ut,Dt,Mt),ct=new Gp(U,vt,ut,Dt),ft=new Hp(U,At,D),nt=new Lp(gt),Ut=new ig(x,P,J,at,At,Mt,nt),Ct=new Eg(x,gt),It=new rg,kt=new fg(at),Q=new Ap(x,P,J,bt,ct,h,c),Tt=new mg(x,ct,At),z=new Tg(U,Dt,At,bt),pt=new Cp(U,at,Dt),Rt=new kp(U,at,Dt),Dt.programs=Ut.programs,x.capabilities=At,x.extensions=at,x.properties=gt,x.renderLists=It,x.shadowMap=Tt,x.state=bt,x.info=Dt}et();const Y=new wg(x,U);this.xr=Y,this.getContext=function(){return U},this.getContextAttributes=function(){return U.getContextAttributes()},this.forceContextLoss=function(){const N=at.get("WEBGL_lose_context");N&&N.loseContext()},this.forceContextRestore=function(){const N=at.get("WEBGL_lose_context");N&&N.restoreContext()},this.getPixelRatio=function(){return F},this.setPixelRatio=function(N){N!==void 0&&(F=N,this.setSize(H,G,!1))},this.getSize=function(N){return N.set(H,G)},this.setSize=function(N,rt,yt=!0){if(Y.isPresenting){console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting.");return}H=N,G=rt,e.width=Math.floor(N*F),e.height=Math.floor(rt*F),yt===!0&&(e.style.width=N+"px",e.style.height=rt+"px"),this.setViewport(0,0,N,rt)},this.getDrawingBufferSize=function(N){return N.set(H*F,G*F).floor()},this.setDrawingBufferSize=function(N,rt,yt){H=N,G=rt,F=yt,e.width=Math.floor(N*yt),e.height=Math.floor(rt*yt),this.setViewport(0,0,N,rt)},this.getCurrentViewport=function(N){return N.copy(w)},this.getViewport=function(N){return N.copy(tt)},this.setViewport=function(N,rt,yt,wt){N.isVector4?tt.set(N.x,N.y,N.z,N.w):tt.set(N,rt,yt,wt),bt.viewport(w.copy(tt).multiplyScalar(F).round())},this.getScissor=function(N){return N.copy(K)},this.setScissor=function(N,rt,yt,wt){N.isVector4?K.set(N.x,N.y,N.z,N.w):K.set(N,rt,yt,wt),bt.scissor(I.copy(K).multiplyScalar(F).round())},this.getScissorTest=function(){return st},this.setScissorTest=function(N){bt.setScissorTest(st=N)},this.setOpaqueSort=function(N){X=N},this.setTransparentSort=function(N){W=N},this.getClearColor=function(N){return N.copy(Q.getClearColor())},this.setClearColor=function(){Q.setClearColor(...arguments)},this.getClearAlpha=function(){return Q.getClearAlpha()},this.setClearAlpha=function(){Q.setClearAlpha(...arguments)},this.clear=function(N=!0,rt=!0,yt=!0){let wt=0;if(N){let lt=!1;if(R!==null){const Bt=R.texture.format;lt=Bt===sc||Bt===ic||Bt===nc}if(lt){const Bt=R.texture.type,Wt=Bt===ei||Bt===qi||Bt===oo||Bt===As||Bt===Qa||Bt===tc,qt=Q.getClearColor(),Yt=Q.getClearAlpha(),re=qt.r,ae=qt.g,Qt=qt.b;Wt?(g[0]=re,g[1]=ae,g[2]=Qt,g[3]=Yt,U.clearBufferuiv(U.COLOR,0,g)):(v[0]=re,v[1]=ae,v[2]=Qt,v[3]=Yt,U.clearBufferiv(U.COLOR,0,v))}else wt|=U.COLOR_BUFFER_BIT}rt&&(wt|=U.DEPTH_BUFFER_BIT),yt&&(wt|=U.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),U.clear(wt)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){e.removeEventListener("webglcontextlost",ot,!1),e.removeEventListener("webglcontextrestored",xt,!1),e.removeEventListener("webglcontextcreationerror",_t,!1),Q.dispose(),It.dispose(),kt.dispose(),gt.dispose(),P.dispose(),J.dispose(),ct.dispose(),Mt.dispose(),z.dispose(),Ut.dispose(),Y.dispose(),Y.removeEventListener("sessionstart",Re),Y.removeEventListener("sessionend",We),ze.stop()};function ot(N){N.preventDefault(),console.log("THREE.WebGLRenderer: Context Lost."),T=!0}function xt(){console.log("THREE.WebGLRenderer: Context Restored."),T=!1;const N=Dt.autoReset,rt=Tt.enabled,yt=Tt.autoUpdate,wt=Tt.needsUpdate,lt=Tt.type;et(),Dt.autoReset=N,Tt.enabled=rt,Tt.autoUpdate=yt,Tt.needsUpdate=wt,Tt.type=lt}function _t(N){console.error("THREE.WebGLRenderer: A WebGL context could not be created. Reason: ",N.statusMessage)}function Pt(N){const rt=N.target;rt.removeEventListener("dispose",Pt),zt(rt)}function zt(N){Zt(N),gt.remove(N)}function Zt(N){const rt=gt.get(N).programs;rt!==void 0&&(rt.forEach(function(yt){Ut.releaseProgram(yt)}),N.isShaderMaterial&&Ut.releaseShaderCache(N))}this.renderBufferDirect=function(N,rt,yt,wt,lt,Bt){rt===null&&(rt=St);const Wt=lt.isMesh&&lt.matrixWorld.determinant()<0,qt=Kn(N,rt,yt,wt,lt);bt.setMaterial(wt,Wt);let Yt=yt.index,re=1;if(wt.wireframe===!0){if(Yt=vt.getWireframeAttribute(yt),Yt===void 0)return;re=2}const ae=yt.drawRange,Qt=yt.attributes.position;let ge=ae.start*re,Se=(ae.start+ae.count)*re;Bt!==null&&(ge=Math.max(ge,Bt.start*re),Se=Math.min(Se,(Bt.start+Bt.count)*re)),Yt!==null?(ge=Math.max(ge,0),Se=Math.min(Se,Yt.count)):Qt!=null&&(ge=Math.max(ge,0),Se=Math.min(Se,Qt.count));const He=Se-ge;if(He<0||He===1/0)return;Mt.setup(lt,wt,qt,yt,Yt);let Be,_e=pt;if(Yt!==null&&(Be=ut.get(Yt),_e=Rt,_e.setIndex(Be)),lt.isMesh)wt.wireframe===!0?(bt.setLineWidth(wt.wireframeLinewidth*ht()),_e.setMode(U.LINES)):_e.setMode(U.TRIANGLES);else if(lt.isLine){let ee=wt.linewidth;ee===void 0&&(ee=1),bt.setLineWidth(ee*ht()),lt.isLineSegments?_e.setMode(U.LINES):lt.isLineLoop?_e.setMode(U.LINE_LOOP):_e.setMode(U.LINE_STRIP)}else lt.isPoints?_e.setMode(U.POINTS):lt.isSprite&&_e.setMode(U.TRIANGLES);if(lt.isBatchedMesh)if(lt._multiDrawInstances!==null)ki("THREE.WebGLRenderer: renderMultiDrawInstances has been deprecated and will be removed in r184. Append to renderMultiDraw arguments and use indirection."),_e.renderMultiDrawInstances(lt._multiDrawStarts,lt._multiDrawCounts,lt._multiDrawCount,lt._multiDrawInstances);else if(at.get("WEBGL_multi_draw"))_e.renderMultiDraw(lt._multiDrawStarts,lt._multiDrawCounts,lt._multiDrawCount);else{const ee=lt._multiDrawStarts,en=lt._multiDrawCounts,we=lt._multiDrawCount,Gn=Yt?ut.get(Yt).bytesPerElement:1,Ji=gt.get(wt).currentProgram.getUniforms();for(let Rn=0;Rn<we;Rn++)Ji.setValue(U,"_gl_DrawID",Rn),_e.render(ee[Rn]/Gn,en[Rn])}else if(lt.isInstancedMesh)_e.renderInstances(ge,He,lt.count);else if(yt.isInstancedBufferGeometry){const ee=yt._maxInstanceCount!==void 0?yt._maxInstanceCount:1/0,en=Math.min(yt.instanceCount,ee);_e.renderInstances(ge,He,en)}else _e.render(ge,He)};function Vt(N,rt,yt){N.transparent===!0&&N.side===Qe&&N.forceSinglePass===!1?(N.side=dn,N.needsUpdate=!0,Ie(N,rt,yt),N.side=vi,N.needsUpdate=!0,Ie(N,rt,yt),N.side=Qe):Ie(N,rt,yt)}this.compile=function(N,rt,yt=null){yt===null&&(yt=N),p=kt.get(yt),p.init(rt),M.push(p),yt.traverseVisible(function(lt){lt.isLight&&lt.layers.test(rt.layers)&&(p.pushLight(lt),lt.castShadow&&p.pushShadow(lt))}),N!==yt&&N.traverseVisible(function(lt){lt.isLight&&lt.layers.test(rt.layers)&&(p.pushLight(lt),lt.castShadow&&p.pushShadow(lt))}),p.setupLights();const wt=new Set;return N.traverse(function(lt){if(!(lt.isMesh||lt.isPoints||lt.isLine||lt.isSprite))return;const Bt=lt.material;if(Bt)if(Array.isArray(Bt))for(let Wt=0;Wt<Bt.length;Wt++){const qt=Bt[Wt];Vt(qt,yt,lt),wt.add(qt)}else Vt(Bt,yt,lt),wt.add(Bt)}),p=M.pop(),wt},this.compileAsync=function(N,rt,yt=null){const wt=this.compile(N,rt,yt);return new Promise(lt=>{function Bt(){if(wt.forEach(function(Wt){gt.get(Wt).currentProgram.isReady()&&wt.delete(Wt)}),wt.size===0){lt(N);return}setTimeout(Bt,10)}at.get("KHR_parallel_shader_compile")!==null?Bt():setTimeout(Bt,10)})};let oe=null;function he(N){oe&&oe(N)}function Re(){ze.stop()}function We(){ze.start()}const ze=new wu;ze.setAnimationLoop(he),typeof self<"u"&&ze.setContext(self),this.setAnimationLoop=function(N){oe=N,Y.setAnimationLoop(N),N===null?ze.stop():ze.start()},Y.addEventListener("sessionstart",Re),Y.addEventListener("sessionend",We),this.render=function(N,rt){if(rt!==void 0&&rt.isCamera!==!0){console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(T===!0)return;if(N.matrixWorldAutoUpdate===!0&&N.updateMatrixWorld(),rt.parent===null&&rt.matrixWorldAutoUpdate===!0&&rt.updateMatrixWorld(),Y.enabled===!0&&Y.isPresenting===!0&&(Y.cameraAutoUpdate===!0&&Y.updateCamera(rt),rt=Y.getCamera()),N.isScene===!0&&N.onBeforeRender(x,N,rt,R),p=kt.get(N,M.length),p.init(rt),M.push(p),V.multiplyMatrices(rt.projectionMatrix,rt.matrixWorldInverse),A.setFromProjectionMatrix(V),$=this.localClippingEnabled,O=nt.init(this.clippingPlanes,$),m=It.get(N,_.length),m.init(),_.push(m),Y.enabled===!0&&Y.isPresenting===!0){const Bt=x.xr.getDepthSensingMesh();Bt!==null&&hn(Bt,rt,-1/0,x.sortObjects)}hn(N,rt,0,x.sortObjects),m.finish(),x.sortObjects===!0&&m.sort(X,W),mt=Y.enabled===!1||Y.isPresenting===!1||Y.hasDepthSensing()===!1,mt&&Q.addToRenderList(m,N),this.info.render.frame++,O===!0&&nt.beginShadows();const yt=p.state.shadowsArray;Tt.render(yt,N,rt),O===!0&&nt.endShadows(),this.info.autoReset===!0&&this.info.reset();const wt=m.opaque,lt=m.transmissive;if(p.setupLights(),rt.isArrayCamera){const Bt=rt.cameras;if(lt.length>0)for(let Wt=0,qt=Bt.length;Wt<qt;Wt++){const Yt=Bt[Wt];An(wt,lt,N,Yt)}mt&&Q.render(N);for(let Wt=0,qt=Bt.length;Wt<qt;Wt++){const Yt=Bt[Wt];In(m,N,Yt,Yt.viewport)}}else lt.length>0&&An(wt,lt,N,rt),mt&&Q.render(N),In(m,N,rt);R!==null&&b===0&&(D.updateMultisampleRenderTarget(R),D.updateRenderTargetMipmap(R)),N.isScene===!0&&N.onAfterRender(x,N,rt),Mt.resetDefaultState(),E=-1,y=null,M.pop(),M.length>0?(p=M[M.length-1],O===!0&&nt.setGlobalState(x.clippingPlanes,p.state.camera)):p=null,_.pop(),_.length>0?m=_[_.length-1]:m=null};function hn(N,rt,yt,wt){if(N.visible===!1)return;if(N.layers.test(rt.layers)){if(N.isGroup)yt=N.renderOrder;else if(N.isLOD)N.autoUpdate===!0&&N.update(rt);else if(N.isLight)p.pushLight(N),N.castShadow&&p.pushShadow(N);else if(N.isSprite){if(!N.frustumCulled||A.intersectsSprite(N)){wt&&j.setFromMatrixPosition(N.matrixWorld).applyMatrix4(V);const Wt=ct.update(N),qt=N.material;qt.visible&&m.push(N,Wt,qt,yt,j.z,null)}}else if((N.isMesh||N.isLine||N.isPoints)&&(!N.frustumCulled||A.intersectsObject(N))){const Wt=ct.update(N),qt=N.material;if(wt&&(N.boundingSphere!==void 0?(N.boundingSphere===null&&N.computeBoundingSphere(),j.copy(N.boundingSphere.center)):(Wt.boundingSphere===null&&Wt.computeBoundingSphere(),j.copy(Wt.boundingSphere.center)),j.applyMatrix4(N.matrixWorld).applyMatrix4(V)),Array.isArray(qt)){const Yt=Wt.groups;for(let re=0,ae=Yt.length;re<ae;re++){const Qt=Yt[re],ge=qt[Qt.materialIndex];ge&&ge.visible&&m.push(N,Wt,ge,yt,j.z,Qt)}}else qt.visible&&m.push(N,Wt,qt,yt,j.z,null)}}const Bt=N.children;for(let Wt=0,qt=Bt.length;Wt<qt;Wt++)hn(Bt[Wt],rt,yt,wt)}function In(N,rt,yt,wt){const lt=N.opaque,Bt=N.transmissive,Wt=N.transparent;p.setupLightsView(yt),O===!0&&nt.setGlobalState(x.clippingPlanes,yt),wt&&bt.viewport(w.copy(wt)),lt.length>0&&Fe(lt,rt,yt),Bt.length>0&&Fe(Bt,rt,yt),Wt.length>0&&Fe(Wt,rt,yt),bt.buffers.depth.setTest(!0),bt.buffers.depth.setMask(!0),bt.buffers.color.setMask(!0),bt.setPolygonOffset(!1)}function An(N,rt,yt,wt){if((yt.isScene===!0?yt.overrideMaterial:null)!==null)return;p.state.transmissionRenderTarget[wt.id]===void 0&&(p.state.transmissionRenderTarget[wt.id]=new ni(1,1,{generateMipmaps:!0,type:at.has("EXT_color_buffer_half_float")||at.has("EXT_color_buffer_float")?Tn:ei,minFilter:fi,samples:4,stencilBuffer:o,resolveDepthBuffer:!1,resolveStencilBuffer:!1,colorSpace:Me.workingColorSpace}));const Bt=p.state.transmissionRenderTarget[wt.id],Wt=wt.viewport||w;Bt.setSize(Wt.z*x.transmissionResolutionScale,Wt.w*x.transmissionResolutionScale);const qt=x.getRenderTarget();x.setRenderTarget(Bt),x.getClearColor(k),q=x.getClearAlpha(),q<1&&x.setClearColor(16777215,.5),x.clear(),mt&&Q.render(yt);const Yt=x.toneMapping;x.toneMapping=Dn;const re=wt.viewport;if(wt.viewport!==void 0&&(wt.viewport=void 0),p.setupLightsView(wt),O===!0&&nt.setGlobalState(x.clippingPlanes,wt),Fe(N,yt,wt),D.updateMultisampleRenderTarget(Bt),D.updateRenderTargetMipmap(Bt),at.has("WEBGL_multisampled_render_to_texture")===!1){let ae=!1;for(let Qt=0,ge=rt.length;Qt<ge;Qt++){const Se=rt[Qt],He=Se.object,Be=Se.geometry,_e=Se.material,ee=Se.group;if(_e.side===Qe&&He.layers.test(wt.layers)){const en=_e.side;_e.side=dn,_e.needsUpdate=!0,pn(He,yt,wt,Be,_e,ee),_e.side=en,_e.needsUpdate=!0,ae=!0}}ae===!0&&(D.updateMultisampleRenderTarget(Bt),D.updateRenderTargetMipmap(Bt))}x.setRenderTarget(qt),x.setClearColor(k,q),re!==void 0&&(wt.viewport=re),x.toneMapping=Yt}function Fe(N,rt,yt){const wt=rt.isScene===!0?rt.overrideMaterial:null;for(let lt=0,Bt=N.length;lt<Bt;lt++){const Wt=N[lt],qt=Wt.object,Yt=Wt.geometry,re=wt===null?Wt.material:wt,ae=Wt.group;qt.layers.test(yt.layers)&&pn(qt,rt,yt,Yt,re,ae)}}function pn(N,rt,yt,wt,lt,Bt){N.onBeforeRender(x,rt,yt,wt,lt,Bt),N.modelViewMatrix.multiplyMatrices(yt.matrixWorldInverse,N.matrixWorld),N.normalMatrix.getNormalMatrix(N.modelViewMatrix),lt.onBeforeRender(x,rt,yt,wt,N,Bt),lt.transparent===!0&&lt.side===Qe&&lt.forceSinglePass===!1?(lt.side=dn,lt.needsUpdate=!0,x.renderBufferDirect(yt,rt,wt,lt,N,Bt),lt.side=vi,lt.needsUpdate=!0,x.renderBufferDirect(yt,rt,wt,lt,N,Bt),lt.side=Qe):x.renderBufferDirect(yt,rt,wt,lt,N,Bt),N.onAfterRender(x,rt,yt,wt,lt,Bt)}function Ie(N,rt,yt){rt.isScene!==!0&&(rt=St);const wt=gt.get(N),lt=p.state.lights,Bt=p.state.shadowsArray,Wt=lt.state.version,qt=Ut.getParameters(N,lt.state,Bt,rt,yt),Yt=Ut.getProgramCacheKey(qt);let re=wt.programs;wt.environment=N.isMeshStandardMaterial?rt.environment:null,wt.fog=rt.fog,wt.envMap=(N.isMeshStandardMaterial?J:P).get(N.envMap||wt.environment),wt.envMapRotation=wt.environment!==null&&N.envMap===null?rt.environmentRotation:N.envMapRotation,re===void 0&&(N.addEventListener("dispose",Pt),re=new Map,wt.programs=re);let ae=re.get(Yt);if(ae!==void 0){if(wt.currentProgram===ae&&wt.lightsStateVersion===Wt)return Je(N,qt),ae}else qt.uniforms=Ut.getUniforms(N),N.onBeforeCompile(qt,x),ae=Ut.acquireProgram(qt,Yt),re.set(Yt,ae),wt.uniforms=qt.uniforms;const Qt=wt.uniforms;return(!N.isShaderMaterial&&!N.isRawShaderMaterial||N.clipping===!0)&&(Qt.clippingPlanes=nt.uniform),Je(N,qt),wt.needsLights=mn(N),wt.lightsStateVersion=Wt,wt.needsLights&&(Qt.ambientLightColor.value=lt.state.ambient,Qt.lightProbe.value=lt.state.probe,Qt.directionalLights.value=lt.state.directional,Qt.directionalLightShadows.value=lt.state.directionalShadow,Qt.spotLights.value=lt.state.spot,Qt.spotLightShadows.value=lt.state.spotShadow,Qt.rectAreaLights.value=lt.state.rectArea,Qt.ltc_1.value=lt.state.rectAreaLTC1,Qt.ltc_2.value=lt.state.rectAreaLTC2,Qt.pointLights.value=lt.state.point,Qt.pointLightShadows.value=lt.state.pointShadow,Qt.hemisphereLights.value=lt.state.hemi,Qt.directionalShadowMap.value=lt.state.directionalShadowMap,Qt.directionalShadowMatrix.value=lt.state.directionalShadowMatrix,Qt.spotShadowMap.value=lt.state.spotShadowMap,Qt.spotLightMatrix.value=lt.state.spotLightMatrix,Qt.spotLightMap.value=lt.state.spotLightMap,Qt.pointShadowMap.value=lt.state.pointShadowMap,Qt.pointShadowMatrix.value=lt.state.pointShadowMatrix),wt.currentProgram=ae,wt.uniformsList=null,ae}function Ke(N){if(N.uniformsList===null){const rt=N.currentProgram.getUniforms();N.uniformsList=Zo.seqWithValue(rt.seq,N.uniforms)}return N.uniformsList}function Je(N,rt){const yt=gt.get(N);yt.outputColorSpace=rt.outputColorSpace,yt.batching=rt.batching,yt.batchingColor=rt.batchingColor,yt.instancing=rt.instancing,yt.instancingColor=rt.instancingColor,yt.instancingMorph=rt.instancingMorph,yt.skinning=rt.skinning,yt.morphTargets=rt.morphTargets,yt.morphNormals=rt.morphNormals,yt.morphColors=rt.morphColors,yt.morphTargetsCount=rt.morphTargetsCount,yt.numClippingPlanes=rt.numClippingPlanes,yt.numIntersection=rt.numClipIntersection,yt.vertexAlphas=rt.vertexAlphas,yt.vertexTangents=rt.vertexTangents,yt.toneMapping=rt.toneMapping}function Kn(N,rt,yt,wt,lt){rt.isScene!==!0&&(rt=St),D.resetTextureUnits();const Bt=rt.fog,Wt=wt.isMeshStandardMaterial?rt.environment:null,qt=R===null?x.outputColorSpace:R.isXRRenderTarget===!0?R.texture.colorSpace:zn,Yt=(wt.isMeshStandardMaterial?J:P).get(wt.envMap||Wt),re=wt.vertexColors===!0&&!!yt.attributes.color&&yt.attributes.color.itemSize===4,ae=!!yt.attributes.tangent&&(!!wt.normalMap||wt.anisotropy>0),Qt=!!yt.morphAttributes.position,ge=!!yt.morphAttributes.normal,Se=!!yt.morphAttributes.color;let He=Dn;wt.toneMapped&&(R===null||R.isXRRenderTarget===!0)&&(He=x.toneMapping);const Be=yt.morphAttributes.position||yt.morphAttributes.normal||yt.morphAttributes.color,_e=Be!==void 0?Be.length:0,ee=gt.get(wt),en=p.state.lights;if(O===!0&&($===!0||N!==y)){const gn=N===y&&wt.id===E;nt.setState(wt,N,gn)}let we=!1;wt.version===ee.__version?(ee.needsLights&&ee.lightsStateVersion!==en.state.version||ee.outputColorSpace!==qt||lt.isBatchedMesh&&ee.batching===!1||!lt.isBatchedMesh&&ee.batching===!0||lt.isBatchedMesh&&ee.batchingColor===!0&&lt.colorTexture===null||lt.isBatchedMesh&&ee.batchingColor===!1&&lt.colorTexture!==null||lt.isInstancedMesh&&ee.instancing===!1||!lt.isInstancedMesh&&ee.instancing===!0||lt.isSkinnedMesh&&ee.skinning===!1||!lt.isSkinnedMesh&&ee.skinning===!0||lt.isInstancedMesh&&ee.instancingColor===!0&&lt.instanceColor===null||lt.isInstancedMesh&&ee.instancingColor===!1&&lt.instanceColor!==null||lt.isInstancedMesh&&ee.instancingMorph===!0&&lt.morphTexture===null||lt.isInstancedMesh&&ee.instancingMorph===!1&&lt.morphTexture!==null||ee.envMap!==Yt||wt.fog===!0&&ee.fog!==Bt||ee.numClippingPlanes!==void 0&&(ee.numClippingPlanes!==nt.numPlanes||ee.numIntersection!==nt.numIntersection)||ee.vertexAlphas!==re||ee.vertexTangents!==ae||ee.morphTargets!==Qt||ee.morphNormals!==ge||ee.morphColors!==Se||ee.toneMapping!==He||ee.morphTargetsCount!==_e)&&(we=!0):(we=!0,ee.__version=wt.version);let Gn=ee.currentProgram;we===!0&&(Gn=Ie(wt,rt,lt));let Ji=!1,Rn=!1,Bs=!1;const De=Gn.getUniforms(),Nn=ee.uniforms;if(bt.useProgram(Gn.program)&&(Ji=!0,Rn=!0,Bs=!0),wt.id!==E&&(E=wt.id,Rn=!0),Ji||y!==N){bt.buffers.depth.getReversed()?(B.copy(N.projectionMatrix),Hd(B),Gd(B),De.setValue(U,"projectionMatrix",B)):De.setValue(U,"projectionMatrix",N.projectionMatrix),De.setValue(U,"viewMatrix",N.matrixWorldInverse);const yn=De.map.cameraPosition;yn!==void 0&&yn.setValue(U,Z.setFromMatrixPosition(N.matrixWorld)),At.logarithmicDepthBuffer&&De.setValue(U,"logDepthBufFC",2/(Math.log(N.far+1)/Math.LN2)),(wt.isMeshPhongMaterial||wt.isMeshToonMaterial||wt.isMeshLambertMaterial||wt.isMeshBasicMaterial||wt.isMeshStandardMaterial||wt.isShaderMaterial)&&De.setValue(U,"isOrthographic",N.isOrthographicCamera===!0),y!==N&&(y=N,Rn=!0,Bs=!0)}if(lt.isSkinnedMesh){De.setOptional(U,lt,"bindMatrix"),De.setOptional(U,lt,"bindMatrixInverse");const gn=lt.skeleton;gn&&(gn.boneTexture===null&&gn.computeBoneTexture(),De.setValue(U,"boneTexture",gn.boneTexture,D))}lt.isBatchedMesh&&(De.setOptional(U,lt,"batchingTexture"),De.setValue(U,"batchingTexture",lt._matricesTexture,D),De.setOptional(U,lt,"batchingIdTexture"),De.setValue(U,"batchingIdTexture",lt._indirectTexture,D),De.setOptional(U,lt,"batchingColorTexture"),lt._colorsTexture!==null&&De.setValue(U,"batchingColorTexture",lt._colorsTexture,D));const Un=yt.morphAttributes;if((Un.position!==void 0||Un.normal!==void 0||Un.color!==void 0)&&ft.update(lt,yt,Gn),(Rn||ee.receiveShadow!==lt.receiveShadow)&&(ee.receiveShadow=lt.receiveShadow,De.setValue(U,"receiveShadow",lt.receiveShadow)),wt.isMeshGouraudMaterial&&wt.envMap!==null&&(Nn.envMap.value=Yt,Nn.flipEnvMap.value=Yt.isCubeTexture&&Yt.isRenderTargetTexture===!1?-1:1),wt.isMeshStandardMaterial&&wt.envMap===null&&rt.environment!==null&&(Nn.envMapIntensity.value=rt.environmentIntensity),Rn&&(De.setValue(U,"toneMappingExposure",x.toneMappingExposure),ee.needsLights&&Xe(Nn,Bs),Bt&&wt.fog===!0&&Ct.refreshFogUniforms(Nn,Bt),Ct.refreshMaterialUniforms(Nn,wt,F,G,p.state.transmissionRenderTarget[N.id]),Zo.upload(U,Ke(ee),Nn,D)),wt.isShaderMaterial&&wt.uniformsNeedUpdate===!0&&(Zo.upload(U,Ke(ee),Nn,D),wt.uniformsNeedUpdate=!1),wt.isSpriteMaterial&&De.setValue(U,"center",lt.center),De.setValue(U,"modelViewMatrix",lt.modelViewMatrix),De.setValue(U,"normalMatrix",lt.normalMatrix),De.setValue(U,"modelMatrix",lt.matrixWorld),wt.isShaderMaterial||wt.isRawShaderMaterial){const gn=wt.uniformsGroups;for(let yn=0,mr=gn.length;yn<mr;yn++){const Pi=gn[yn];z.update(Pi,Gn),z.bind(Pi,Gn)}}return Gn}function Xe(N,rt){N.ambientLightColor.needsUpdate=rt,N.lightProbe.needsUpdate=rt,N.directionalLights.needsUpdate=rt,N.directionalLightShadows.needsUpdate=rt,N.pointLights.needsUpdate=rt,N.pointLightShadows.needsUpdate=rt,N.spotLights.needsUpdate=rt,N.spotLightShadows.needsUpdate=rt,N.rectAreaLights.needsUpdate=rt,N.hemisphereLights.needsUpdate=rt}function mn(N){return N.isMeshLambertMaterial||N.isMeshToonMaterial||N.isMeshPhongMaterial||N.isMeshStandardMaterial||N.isShadowMaterial||N.isShaderMaterial&&N.lights===!0}this.getActiveCubeFace=function(){return S},this.getActiveMipmapLevel=function(){return b},this.getRenderTarget=function(){return R},this.setRenderTargetTextures=function(N,rt,yt){gt.get(N.texture).__webglTexture=rt,gt.get(N.depthTexture).__webglTexture=yt;const wt=gt.get(N);wt.__hasExternalTextures=!0,wt.__autoAllocateDepthBuffer=yt===void 0,wt.__autoAllocateDepthBuffer||at.has("WEBGL_multisampled_render_to_texture")===!0&&(console.warn("THREE.WebGLRenderer: Render-to-texture extension was disabled because an external texture was provided"),wt.__useRenderToTexture=!1)},this.setRenderTargetFramebuffer=function(N,rt){const yt=gt.get(N);yt.__webglFramebuffer=rt,yt.__useDefaultFramebuffer=rt===void 0};const Zi=U.createFramebuffer();this.setRenderTarget=function(N,rt=0,yt=0){R=N,S=rt,b=yt;let wt=!0,lt=null,Bt=!1,Wt=!1;if(N){const Yt=gt.get(N);if(Yt.__useDefaultFramebuffer!==void 0)bt.bindFramebuffer(U.FRAMEBUFFER,null),wt=!1;else if(Yt.__webglFramebuffer===void 0)D.setupRenderTarget(N);else if(Yt.__hasExternalTextures)D.rebindTextures(N,gt.get(N.texture).__webglTexture,gt.get(N.depthTexture).__webglTexture);else if(N.depthBuffer){const Qt=N.depthTexture;if(Yt.__boundDepthTexture!==Qt){if(Qt!==null&&gt.has(Qt)&&(N.width!==Qt.image.width||N.height!==Qt.image.height))throw new Error("WebGLRenderTarget: Attached DepthTexture is initialized to the incorrect size.");D.setupDepthRenderbuffer(N)}}const re=N.texture;(re.isData3DTexture||re.isDataArrayTexture||re.isCompressedArrayTexture)&&(Wt=!0);const ae=gt.get(N).__webglFramebuffer;N.isWebGLCubeRenderTarget?(Array.isArray(ae[rt])?lt=ae[rt][yt]:lt=ae[rt],Bt=!0):N.samples>0&&D.useMultisampledRTT(N)===!1?lt=gt.get(N).__webglMultisampledFramebuffer:Array.isArray(ae)?lt=ae[yt]:lt=ae,w.copy(N.viewport),I.copy(N.scissor),L=N.scissorTest}else w.copy(tt).multiplyScalar(F).floor(),I.copy(K).multiplyScalar(F).floor(),L=st;if(yt!==0&&(lt=Zi),bt.bindFramebuffer(U.FRAMEBUFFER,lt)&&wt&&bt.drawBuffers(N,lt),bt.viewport(w),bt.scissor(I),bt.setScissorTest(L),Bt){const Yt=gt.get(N.texture);U.framebufferTexture2D(U.FRAMEBUFFER,U.COLOR_ATTACHMENT0,U.TEXTURE_CUBE_MAP_POSITIVE_X+rt,Yt.__webglTexture,yt)}else if(Wt){const Yt=gt.get(N.texture),re=rt;U.framebufferTextureLayer(U.FRAMEBUFFER,U.COLOR_ATTACHMENT0,Yt.__webglTexture,yt,re)}else if(N!==null&&yt!==0){const Yt=gt.get(N.texture);U.framebufferTexture2D(U.FRAMEBUFFER,U.COLOR_ATTACHMENT0,U.TEXTURE_2D,Yt.__webglTexture,yt)}E=-1},this.readRenderTargetPixels=function(N,rt,yt,wt,lt,Bt,Wt){if(!(N&&N.isWebGLRenderTarget)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let qt=gt.get(N).__webglFramebuffer;if(N.isWebGLCubeRenderTarget&&Wt!==void 0&&(qt=qt[Wt]),qt){bt.bindFramebuffer(U.FRAMEBUFFER,qt);try{const Yt=N.texture,re=Yt.format,ae=Yt.type;if(!At.textureFormatReadable(re)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(!At.textureTypeReadable(ae)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}rt>=0&&rt<=N.width-wt&&yt>=0&&yt<=N.height-lt&&U.readPixels(rt,yt,wt,lt,Et.convert(re),Et.convert(ae),Bt)}finally{const Yt=R!==null?gt.get(R).__webglFramebuffer:null;bt.bindFramebuffer(U.FRAMEBUFFER,Yt)}}},this.readRenderTargetPixelsAsync=async function(N,rt,yt,wt,lt,Bt,Wt){if(!(N&&N.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let qt=gt.get(N).__webglFramebuffer;if(N.isWebGLCubeRenderTarget&&Wt!==void 0&&(qt=qt[Wt]),qt){const Yt=N.texture,re=Yt.format,ae=Yt.type;if(!At.textureFormatReadable(re))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(!At.textureTypeReadable(ae))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");if(rt>=0&&rt<=N.width-wt&&yt>=0&&yt<=N.height-lt){bt.bindFramebuffer(U.FRAMEBUFFER,qt);const Qt=U.createBuffer();U.bindBuffer(U.PIXEL_PACK_BUFFER,Qt),U.bufferData(U.PIXEL_PACK_BUFFER,Bt.byteLength,U.STREAM_READ),U.readPixels(rt,yt,wt,lt,Et.convert(re),Et.convert(ae),0);const ge=R!==null?gt.get(R).__webglFramebuffer:null;bt.bindFramebuffer(U.FRAMEBUFFER,ge);const Se=U.fenceSync(U.SYNC_GPU_COMMANDS_COMPLETE,0);return U.flush(),await zd(U,Se,4),U.bindBuffer(U.PIXEL_PACK_BUFFER,Qt),U.getBufferSubData(U.PIXEL_PACK_BUFFER,0,Bt),U.deleteBuffer(Qt),U.deleteSync(Se),Bt}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")}},this.copyFramebufferToTexture=function(N,rt=null,yt=0){N.isTexture!==!0&&(ki("WebGLRenderer: copyFramebufferToTexture function signature has changed."),rt=arguments[0]||null,N=arguments[1]);const wt=Math.pow(2,-yt),lt=Math.floor(N.image.width*wt),Bt=Math.floor(N.image.height*wt),Wt=rt!==null?rt.x:0,qt=rt!==null?rt.y:0;D.setTexture2D(N,0),U.copyTexSubImage2D(U.TEXTURE_2D,yt,0,0,Wt,qt,lt,Bt),bt.unbindTexture()};const Fs=U.createFramebuffer(),Ki=U.createFramebuffer();this.copyTextureToTexture=function(N,rt,yt=null,wt=null,lt=0,Bt=null){N.isTexture!==!0&&(ki("WebGLRenderer: copyTextureToTexture function signature has changed."),wt=arguments[0]||null,N=arguments[1],rt=arguments[2],Bt=arguments[3]||0,yt=null),Bt===null&&(lt!==0?(ki("WebGLRenderer: copyTextureToTexture function signature has changed to support src and dst mipmap levels."),Bt=lt,lt=0):Bt=0);let Wt,qt,Yt,re,ae,Qt,ge,Se,He;const Be=N.isCompressedTexture?N.mipmaps[Bt]:N.image;if(yt!==null)Wt=yt.max.x-yt.min.x,qt=yt.max.y-yt.min.y,Yt=yt.isBox3?yt.max.z-yt.min.z:1,re=yt.min.x,ae=yt.min.y,Qt=yt.isBox3?yt.min.z:0;else{const Un=Math.pow(2,-lt);Wt=Math.floor(Be.width*Un),qt=Math.floor(Be.height*Un),N.isDataArrayTexture?Yt=Be.depth:N.isData3DTexture?Yt=Math.floor(Be.depth*Un):Yt=1,re=0,ae=0,Qt=0}wt!==null?(ge=wt.x,Se=wt.y,He=wt.z):(ge=0,Se=0,He=0);const _e=Et.convert(rt.format),ee=Et.convert(rt.type);let en;rt.isData3DTexture?(D.setTexture3D(rt,0),en=U.TEXTURE_3D):rt.isDataArrayTexture||rt.isCompressedArrayTexture?(D.setTexture2DArray(rt,0),en=U.TEXTURE_2D_ARRAY):(D.setTexture2D(rt,0),en=U.TEXTURE_2D),U.pixelStorei(U.UNPACK_FLIP_Y_WEBGL,rt.flipY),U.pixelStorei(U.UNPACK_PREMULTIPLY_ALPHA_WEBGL,rt.premultiplyAlpha),U.pixelStorei(U.UNPACK_ALIGNMENT,rt.unpackAlignment);const we=U.getParameter(U.UNPACK_ROW_LENGTH),Gn=U.getParameter(U.UNPACK_IMAGE_HEIGHT),Ji=U.getParameter(U.UNPACK_SKIP_PIXELS),Rn=U.getParameter(U.UNPACK_SKIP_ROWS),Bs=U.getParameter(U.UNPACK_SKIP_IMAGES);U.pixelStorei(U.UNPACK_ROW_LENGTH,Be.width),U.pixelStorei(U.UNPACK_IMAGE_HEIGHT,Be.height),U.pixelStorei(U.UNPACK_SKIP_PIXELS,re),U.pixelStorei(U.UNPACK_SKIP_ROWS,ae),U.pixelStorei(U.UNPACK_SKIP_IMAGES,Qt);const De=N.isDataArrayTexture||N.isData3DTexture,Nn=rt.isDataArrayTexture||rt.isData3DTexture;if(N.isDepthTexture){const Un=gt.get(N),gn=gt.get(rt),yn=gt.get(Un.__renderTarget),mr=gt.get(gn.__renderTarget);bt.bindFramebuffer(U.READ_FRAMEBUFFER,yn.__webglFramebuffer),bt.bindFramebuffer(U.DRAW_FRAMEBUFFER,mr.__webglFramebuffer);for(let Pi=0;Pi<Yt;Pi++)De&&(U.framebufferTextureLayer(U.READ_FRAMEBUFFER,U.COLOR_ATTACHMENT0,gt.get(N).__webglTexture,lt,Qt+Pi),U.framebufferTextureLayer(U.DRAW_FRAMEBUFFER,U.COLOR_ATTACHMENT0,gt.get(rt).__webglTexture,Bt,He+Pi)),U.blitFramebuffer(re,ae,Wt,qt,ge,Se,Wt,qt,U.DEPTH_BUFFER_BIT,U.NEAREST);bt.bindFramebuffer(U.READ_FRAMEBUFFER,null),bt.bindFramebuffer(U.DRAW_FRAMEBUFFER,null)}else if(lt!==0||N.isRenderTargetTexture||gt.has(N)){const Un=gt.get(N),gn=gt.get(rt);bt.bindFramebuffer(U.READ_FRAMEBUFFER,Fs),bt.bindFramebuffer(U.DRAW_FRAMEBUFFER,Ki);for(let yn=0;yn<Yt;yn++)De?U.framebufferTextureLayer(U.READ_FRAMEBUFFER,U.COLOR_ATTACHMENT0,Un.__webglTexture,lt,Qt+yn):U.framebufferTexture2D(U.READ_FRAMEBUFFER,U.COLOR_ATTACHMENT0,U.TEXTURE_2D,Un.__webglTexture,lt),Nn?U.framebufferTextureLayer(U.DRAW_FRAMEBUFFER,U.COLOR_ATTACHMENT0,gn.__webglTexture,Bt,He+yn):U.framebufferTexture2D(U.DRAW_FRAMEBUFFER,U.COLOR_ATTACHMENT0,U.TEXTURE_2D,gn.__webglTexture,Bt),lt!==0?U.blitFramebuffer(re,ae,Wt,qt,ge,Se,Wt,qt,U.COLOR_BUFFER_BIT,U.NEAREST):Nn?U.copyTexSubImage3D(en,Bt,ge,Se,He+yn,re,ae,Wt,qt):U.copyTexSubImage2D(en,Bt,ge,Se,re,ae,Wt,qt);bt.bindFramebuffer(U.READ_FRAMEBUFFER,null),bt.bindFramebuffer(U.DRAW_FRAMEBUFFER,null)}else Nn?N.isDataTexture||N.isData3DTexture?U.texSubImage3D(en,Bt,ge,Se,He,Wt,qt,Yt,_e,ee,Be.data):rt.isCompressedArrayTexture?U.compressedTexSubImage3D(en,Bt,ge,Se,He,Wt,qt,Yt,_e,Be.data):U.texSubImage3D(en,Bt,ge,Se,He,Wt,qt,Yt,_e,ee,Be):N.isDataTexture?U.texSubImage2D(U.TEXTURE_2D,Bt,ge,Se,Wt,qt,_e,ee,Be.data):N.isCompressedTexture?U.compressedTexSubImage2D(U.TEXTURE_2D,Bt,ge,Se,Be.width,Be.height,_e,Be.data):U.texSubImage2D(U.TEXTURE_2D,Bt,ge,Se,Wt,qt,_e,ee,Be);U.pixelStorei(U.UNPACK_ROW_LENGTH,we),U.pixelStorei(U.UNPACK_IMAGE_HEIGHT,Gn),U.pixelStorei(U.UNPACK_SKIP_PIXELS,Ji),U.pixelStorei(U.UNPACK_SKIP_ROWS,Rn),U.pixelStorei(U.UNPACK_SKIP_IMAGES,Bs),Bt===0&&rt.generateMipmaps&&U.generateMipmap(en),bt.unbindTexture()},this.copyTextureToTexture3D=function(N,rt,yt=null,wt=null,lt=0){return N.isTexture!==!0&&(ki("WebGLRenderer: copyTextureToTexture3D function signature has changed."),yt=arguments[0]||null,wt=arguments[1]||null,N=arguments[2],rt=arguments[3],lt=arguments[4]||0),ki('WebGLRenderer: copyTextureToTexture3D function has been deprecated. Use "copyTextureToTexture" instead.'),this.copyTextureToTexture(N,rt,yt,wt,lt)},this.initRenderTarget=function(N){gt.get(N).__webglFramebuffer===void 0&&D.setupRenderTarget(N)},this.initTexture=function(N){N.isCubeTexture?D.setTextureCube(N,0):N.isData3DTexture?D.setTexture3D(N,0):N.isDataArrayTexture||N.isCompressedArrayTexture?D.setTexture2DArray(N,0):D.setTexture2D(N,0),bt.unbindTexture()},this.resetState=function(){S=0,b=0,R=null,bt.reset(),Mt.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return ti}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(t){this._outputColorSpace=t;const e=this.getContext();e.drawingBufferColorspace=Me._getDrawingBufferColorSpace(t),e.unpackColorSpace=Me._getUnpackColorSpace()}}function me(i=1337){let t=i>>>0;return function(){t|=0,t=t+1831565813|0;let n=Math.imul(t^t>>>15,1|t);return n=n+Math.imul(n^n>>>7,61|n)^n,((n^n>>>14)>>>0)/4294967296}}function le(i,t,e){return t+i()*(e-t)}function Gt(i,t,e){return Math.max(t,Math.min(e,i))}function un(i,t,e){const n=Gt((e-i)/(t-i),0,1);return n*n*(3-2*n)}const nn={REFLECTION_PLANE_Y:.016,EYE_HEIGHT:1.56,SUN_DIR:new C(-.24,.145,-.96).normalize(),LAMP_WARM_HEX:16757596,WINDOW_WARM_HEX:16754253,PORCH_WARM_HEX:16759662,HEADLIGHT_HEX:16773332,FOG_COLOR_HEX:2765132,FOG_DENSITY:.0105};function Rg(){return{lightAnchors:[],wireAnchors:[],wallZones:[],colliders:[],updateCallbacks:[]}}let pr=8;function Ri(i){return i<0?0:i>1?1:i}function Lt(i,t,e){const n=(e-i)/(t-i);return n<=0?0:n>=1?1:n*n*(3-2*n)}function Ve(i,t){const e=document.createElement("canvas");e.width=i,e.height=t;const n=e.getContext("2d",{willReadFrequently:!0});return{canvas:e,ctx:n}}function tn(i,{colorSpace:t=ye,wrapS:e=qe,wrapT:n=qe,anisotropy:s=pr}={}){const o=new Ye(i);return o.colorSpace=t,o.wrapS=e,o.wrapT=n,o.anisotropy=s,o.generateMipmaps=!0,o.minFilter=fi,o.magFilter=Oe,o.needsUpdate=!0,o}function Ne(i,t){const{canvas:e,ctx:n}=Ve(i,t),s=n.createImageData(i,t);return{canvas:e,ctx:n,img:s,data:s.data}}function Ue(i,t){return i.ctx.putImageData(i.img,0,0),tn(i.canvas,t)}function Ru(i,t,e,n){const s=Ne(t,e),o=s.data,r=t*e;for(let a=0;a<r;a++){const c=i[a]*255,u=a*4;o[u]=c,o[u+1]=c,o[u+2]=c,o[u+3]=255}return Ue(s,{...n,colorSpace:ye})}function Hn(i,t,e,n,s,o){const{canvas:r,ctx:a}=Ve(t,e),c=a.createImageData(t,e),u=c.data,l=t-1,d=e-1,f=(t&l)===0&&(e&d)===0;for(let h=0;h<e;h++){const g=s?f?h-1&d:(h-1+e)%e:Math.max(0,h-1),v=s?f?h+1&d:(h+1)%e:Math.min(e-1,h+1),m=g*t,p=h*t,_=v*t;for(let M=0;M<t;M++){const x=s?f?M-1&l:(M-1+t)%t:Math.max(0,M-1),T=s?f?M+1&l:(M+1)%t:Math.min(t-1,M+1),S=i[m+x],b=i[m+M],R=i[m+T],E=i[p+x],y=i[p+T],w=i[_+x],I=i[_+M],L=i[_+T],k=R+2*y+L-(S+2*E+w),q=w+2*I+L-(S+2*b+R),H=-k*n,G=q*n,F=1/Math.sqrt(H*H+G*G+1),X=(p+M)*4;u[X]=(H*F*.5+.5)*255,u[X+1]=(G*F*.5+.5)*255,u[X+2]=(F*.5+.5)*255,u[X+3]=255}}return a.putImageData(c,0,0),tn(r,{...o,colorSpace:ye})}function Cg(i,t,e,n,s,o,r){const a=new Float32Array(n*s),c=new Float32Array(n*s);for(let M=0;M<a.length;M++){const x=r()*Math.PI*2;a[M]=Math.cos(x),c[M]=Math.sin(x)}const u=new Int32Array(t),l=new Int32Array(t),d=new Float32Array(t),f=new Float32Array(t),h=new Float32Array(t);for(let M=0;M<t;M++){const x=M*n/t,T=Math.floor(x),S=T%n,b=x-T;u[M]=S,l[M]=(S+1)%n,d[M]=b,f[M]=b-1,h[M]=b*b*b*(b*(b*6-15)+10)}const g=new Int32Array(e),v=new Int32Array(e),m=new Float32Array(e),p=new Float32Array(e),_=new Float32Array(e);for(let M=0;M<e;M++){const x=M*s/e,T=Math.floor(x),S=T%s,b=x-T;g[M]=S,v[M]=(S+1)%s,m[M]=b,p[M]=b-1,_[M]=b*b*b*(b*(b*6-15)+10)}for(let M=0;M<e;M++){const x=g[M]*n,T=v[M]*n,S=m[M],b=p[M],R=_[M],E=M*t;for(let y=0;y<t;y++){const w=u[y],I=l[y],L=d[y],k=f[y],q=h[y],H=x+w,G=x+I,F=T+w,X=T+I,W=a[H]*L+c[H]*S,tt=a[G]*k+c[G]*S,K=a[F]*L+c[F]*b,st=a[X]*k+c[X]*b,A=W+(tt-W)*q,O=K+(st-K)*q;i[E+y]+=o*(A+(O-A)*R)}}}function Ya(i,t,e){if(t===e)return i;const n=new Float32Array(e*e),s=t/e,o=t-1,r=(t&o)===0,a=new Int32Array(e),c=new Int32Array(e),u=new Float32Array(e);for(let l=0;l<e;l++){const d=l*s,f=d|0;a[l]=r?f&o:f%t,c[l]=r?f+1&o:(f+1)%t,u[l]=d-f}for(let l=0;l<e;l++){const d=l*s,f=d|0,h=r?f&o:f%t,g=r?f+1&o:(f+1)%t,v=d-f,m=h*t,p=g*t,_=l*e;for(let M=0;M<e;M++){const x=a[M],T=c[M],S=u[M],b=i[m+x],R=i[m+T],E=i[p+x],y=i[p+T],w=b+(R-b)*S,I=E+(y-E)*S;n[_+M]=w+(I-w)*v}}return n}function ve(i,t,e,n=0){let s=1;for(let u=0;u<t.length;u++){const l=Math.max(t[u].px??t[u].p,t[u].py??t[u].p);l>s&&(s=l)}let o=i;n>0&&n<i?o=n:i>=512&&(s<=16?o=128:s<=64?o=256:i===1024&&s<=160&&(o=512));const r=new Float32Array(o*o);let a=0;for(let u=0;u<t.length;u++){const l=t[u],d=l.px??l.p,f=l.py??l.p;Cg(r,o,o,d,f,l.amp,e),a+=l.amp*.62}const c=1/(a*2);for(let u=0;u<r.length;u++){const l=r[u]*c+.5;r[u]=l<0?0:l>1?1:l}return o===i?r:Ya(r,o,i)}function Pg(i){const t=new Float32Array(65536);for(let e=0;e<t.length;e++)t[e]=i();return t}function Ll(i,t,e,n,s,o){const r=t*t,a=new Float32Array(r),c=new Float32Array(r),u=new Float32Array(r);for(let f=0;f<t;f++)for(let h=0;h<t;h++){const g=f*t+h;a[g]=h+.14+o()*.72,c[g]=f+.14+o()*.72,u[g]=o()}const l=new Float32Array(i*i),d=t/i;for(let f=0;f<i;f++){const h=f*d,g=f*i;for(let v=0;v<i;v++){const m=g+v;let p=v*d+(e?(e[m]-.5)*s:0),_=h+(n?(n[m]-.5)*s:0);p<0?p+=t:p>=t&&(p-=t),_<0?_+=t:_>=t&&(_-=t);const M=p|0,x=_|0;let T=999,S=999;for(let b=-1;b<=1;b++){let R=x+b,E=0;R<0?(R+=t,E=-t):R>=t&&(R-=t,E=t);const y=R*t;for(let w=-1;w<=1;w++){let I=M+w,L=0;I<0?(I+=t,L=-t):I>=t&&(I-=t,L=t);const k=y+I,q=a[k]+L-p,H=c[k]+E-_,G=q*q+H*H;G<T?(S=T,T=G):G<S&&(S=G)}}l[m]=Math.sqrt(S)-Math.sqrt(T)}}return l}function Lg(i,t,e,n,s,o){const r=t*t,a=new Float32Array(r),c=new Float32Array(r),u=new Float32Array(r);for(let f=0;f<t;f++)for(let h=0;h<t;h++){const g=f*t+h;a[g]=h+.14+o()*.72,c[g]=f+.14+o()*.72,u[g]=o()}const l=new Float32Array(i*i),d=t/i;for(let f=0;f<i;f++){const h=f*d,g=f*i;for(let v=0;v<i;v++){const m=g+v;let p=v*d+(e?(e[m]-.5)*s:0),_=h+(n?(n[m]-.5)*s:0);p<0?p+=t:p>=t&&(p-=t),_<0?_+=t:_>=t&&(_-=t);const M=p|0,x=_|0;let T=999,S=0;for(let b=-1;b<=1;b++){let R=x+b,E=0;R<0?(R+=t,E=-t):R>=t&&(R-=t,E=t);const y=R*t;for(let w=-1;w<=1;w++){let I=M+w,L=0;I<0?(I+=t,L=-t):I>=t&&(I-=t,L=t);const k=y+I,q=a[k]+L-p,H=c[k]+E-_,G=q*q+H*H;G<T&&(T=G,S=k)}}l[m]=u[S]}}return l}function Cu(i,t,e,n,s,o){const r=i.getImageData(0,0,t,e),a=r.data,c=t*e,u=new Float32Array(c);for(let _=0;_<c;_++)u[_]=a[_*4+3]/255;const l=new Uint8Array(c*3),d=new Uint8Array(c*3),f=new Uint8Array(c),h=new Uint8Array(c);for(let _=0;_<c;_++){const M=_*4,x=_*3;a[M+3]>=24?(l[x]=a[M],l[x+1]=a[M+1],l[x+2]=a[M+2],f[_]=1):(l[x]=n,l[x+1]=s,l[x+2]=o,f[_]=0)}let g=l,v=d,m=f,p=h;for(let _=0;_<6;_++){v.set(g),p.set(m);for(let T=1;T<e-1;T++){const S=T*t;for(let b=1;b<t-1;b++){const R=S+b;if(m[R])continue;let E=0,y=0,w=0,I=0;if(m[R-1]){const L=(R-1)*3;E+=g[L],y+=g[L+1],w+=g[L+2],I++}if(m[R+1]){const L=(R+1)*3;E+=g[L],y+=g[L+1],w+=g[L+2],I++}if(m[R-t]){const L=(R-t)*3;E+=g[L],y+=g[L+1],w+=g[L+2],I++}if(m[R+t]){const L=(R+t)*3;E+=g[L],y+=g[L+1],w+=g[L+2],I++}if(I>0){const L=R*3;v[L]=Math.round(E/I),v[L+1]=Math.round(y/I),v[L+2]=Math.round(w/I),p[R]=1}}}const M=g;g=v,v=M;const x=m;m=p,p=x}for(let _=0;_<c;_++){const M=_*4,x=_*3;a[M]=g[x],a[M+1]=g[x+1],a[M+2]=g[x+2],a[M+3]=255}return i.putImageData(r,0,0),u}function Dg(i,t){const s=me(41021),o=ve(512,[{p:3,amp:.55},{p:7,amp:.3},{p:13,amp:.15}],s),r=ve(512,[{p:4,amp:.5},{p:9,amp:.3},{p:19,amp:.2}],s),a=ve(512,[{p:5,amp:.55},{p:13,amp:.3},{p:29,amp:.15}],s,128),c=ve(512,[{p:5,amp:.55},{p:13,amp:.3},{p:29,amp:.15}],s,128),u=ve(512,[{px:3,py:1,amp:.7},{px:7,py:3,amp:.3}],s),l=ve(1024,[{p:47,amp:.5},{p:97,amp:.35},{p:151,amp:.25}],s,512),d=Ya(Ll(512,7,a,c,1.35,s),512,1024),f=Ya(Ll(512,19,a,c,1.85,s),512,1024),h=ve(1024,[{p:2,amp:.58},{p:5,amp:.28},{p:11,amp:.14}],s),g=Ne(1024,1024),v=Ne(1024,1024),m=Ne(1024,1024),p=g.data,_=v.data,M=m.data,x=new Float32Array(1048576);for(let T=0;T<1024;T++){const S=T*1024,b=(T>>1)*512,R=(T&255)<<8,E=(T>>1&255)<<8;for(let y=0;y<1024;y++){const w=S+y,I=b+(y>>1),L=y/1024,k=t[R|y&255],q=t[E|(y>>1)+73&255],H=t[(T*2+19&255)<<8|y*2+113&255],G=L+(u[I]-.5)*.08,F=Math.abs(G-.27),X=Math.abs(G-.73),W=Math.max(Lt(.18,.02,F),Lt(.18,.02,X)),tt=Lt(.36,.72,r[I]),K=d[w]*7,st=f[w]*19,A=Lt(.105,.015,K),O=Lt(.24,.06,K)*Lt(.42,.65,o[I]),$=Lt(.15,.02,st)*tt,B=Ri(Math.max(A,$*.92)),V=(q-.5)*.055+(l[w]-.5)*.08,Z=h[w]*.78+W*.14+(1-Lt(0,.28,K))*.1+V,j=Lt(.525,.585,Z),St=Lt(.41,.55,Z),mt=(k-.5)*.34+(q-.5)*.24+(H-.5)*.16,ht=k>.9?(k-.9)*3.8:0,U=k<.14?(.14-k)*1.9:0;let dt=60+(o[I]-.5)*16+mt*34+ht*36-U*24,at=dt+(H-.5)*7+ht*8,At=dt+(q-.5)*4,bt=dt+3+(.5-H)*6;const Dt=1-W*.14;if(at*=Dt,At*=Dt,bt*=Dt,O>.01){const Ut=O*(1-A*.5);at=at*(1-Ut)+21*Ut,At=At*(1-Ut)+22*Ut,bt=bt*(1-Ut)+25*Ut}if(B>.01){const Ut=B*.85;at=at*(1-Ut)+14*Ut,At=At*(1-Ut)+15*Ut,bt=bt*(1-Ut)+18*Ut}const gt=1-St*.34-j*.18;at*=gt,At*=gt,bt*=gt+j*.02;const D=w*4;p[D]=at,p[D+1]=At,p[D+2]=bt,p[D+3]=255;const P=.55+(l[w]-.5)*.16+mt*.18+O*.055-B*.42-W*.04,J=.51+(o[I]-.5)*.008;x[w]=P*(1-j)+J*j;let ut=.8+(q-.5)*.15-W*.24+B*.1-O*.44;ut=ut*(1-St*.62)+.18*St,ut=ut*(1-j)+(.04+(H-.5)*.02)*j;const vt=(ut<.03?.03:ut>.94?.94:ut)*255;_[D]=vt,_[D+1]=vt,_[D+2]=vt,_[D+3]=255;const ct=j*255;M[D]=ct,M[D+1]=ct,M[D+2]=ct,M[D+3]=255}}return{map:Ue(g,{colorSpace:ne,anisotropy:i}),normalMap:Hn(x,1024,1024,1.35,!0,{anisotropy:i}),roughnessMap:Ue(v,{colorSpace:ye,anisotropy:i}),puddleMap:Ue(m,{colorSpace:ye,anisotropy:i})}}function Ig(i,t){const s=me(88317),o=ve(512,[{p:4,amp:.5},{p:11,amp:.3},{p:23,amp:.2}],s),r=ve(512,[{p:7,amp:.45},{p:19,amp:.35},{p:41,amp:.2}],s),a=ve(512,[{p:6,amp:.5},{p:15,amp:.35},{p:31,amp:.15}],s),c=ve(512,[{px:28,py:2,amp:.52},{px:64,py:5,amp:.32},{px:120,py:9,amp:.16}],s,256),u=4,l=8,d=1024/u,f=1024/l,h=new Float32Array(u*l),g=new Float32Array(u*l);for(let x=0;x<h.length;x++)h[x]=(s()-.5)*20,g[x]=(s()-.5)*8;const v=Ne(1024,1024),m=Ne(1024,1024),p=v.data,_=m.data,M=new Float32Array(1048576);for(let x=0;x<1024;x++){const T=x/1024,S=x*1024,b=(x&255)<<8,R=(x>>1&255)<<8,E=Math.min(l-1,Math.floor(x/f)),y=x-E*f,w=(E&1)*(d*.5),I=1-Lt(16,62,x),L=(x>>1)*512,k=Lt(.72,.99,T),q=Lt(.77,.96,T+(r[L]-.5)*.08),H=Math.exp(-T*2.6),G=1-k*.34;for(let F=0;F<1024;F++){const X=S+F,W=L+(F>>1),tt=t[b|F&255],K=t[R|(F>>1)+37&255],st=F+w&1023,A=st>>8&3,O=st&255,$=Math.min(O,d-O),B=Math.min(y,f-y),V=Math.min($,B),Z=1-Lt(3.2,5.2,V),j=Lt(3.5,9.5,V),St=(o[W]-.5)*4.5+(tt-.5)*2.5,mt=Z>.1?1:Lt(3.2,6.2,V+St*.4),ht=E*u+A,U=h[ht],dt=g[ht],at=t[(x*3+11&255)<<8|F*3+53&255],At=at<.07?(.07-at)*8.5:0,bt=(tt-.5)*22+(K-.5)*14+(o[W]-.5)*20;let Dt=113+U+bt-At*28,gt=Dt+dt*.6,D=Dt+dt*.2,P=Dt-dt*.5;if(Z>.01){const Et=96+(K-.5)*16;gt=gt*(1-Z)+(Et+3)*Z,D=D*(1-Z)+(Et+1)*Z,P=P*(1-Z)+(Et-4)*Z}const J=Lt(.48,.78,c[W])*(.35+.65*H),ut=Lt(.2,.8,1-Math.min(1,$/16))*.28,vt=J*.55+ut*H+I*.42,ct=vt>.72?.72:vt;gt=gt*(1-ct)+46*ct,D=D*(1-ct)+48*ct,P=P*(1-ct)+44*ct;const Ut=Lt(.6,.8,a[W])*Lt(.28,.55,T)*(1-Lt(.8,.96,T));if(Ut>.01){const Et=Ut*.48;gt=gt*(1-Et)+168*Et,D=D*(1-Et)+170*Et,P=P*(1-Et)+164*Et}gt*=G,D*=G,P*=G;const Ct=Lt(.76,.96,T+(r[W]-.5)*.12+Z*.06)*Lt(.32,.68,r[W]+Z*.22),It=Ri(Math.max(Ct,q*.14));if(It>.01){const Et=42+(tt-.5)*16+r[W]*22,Mt=58+(K-.5)*18+r[W]*28,z=22+(tt-.5)*10;gt=gt*(1-It)+Et*It,D=D*(1-It)+Mt*It,P=P*(1-It)+z*It}const kt=X*4;p[kt]=gt,p[kt+1]=D,p[kt+2]=P,p[kt+3]=255;const nt=.72+(o[W]-.5)*.09+(tt-.5)*.08-At*.22,Tt=.28+(K-.5)*.05,Q=Tt+(nt-Tt)*j*mt;M[X]=Q+It*(.14+(tt-.5)*.12);const pt=(.84+(K-.5)*.14+At*.08+Z*.04)*(1-k*.16)+It*.05,Rt=(pt<.7?.7:pt>.96?.96:pt)*255;_[kt]=Rt,_[kt+1]=Rt,_[kt+2]=Rt,_[kt+3]=255}}return{map:Ue(v,{colorSpace:ne,wrapS:qe,wrapT:qe,anisotropy:i}),normalMap:Hn(M,1024,1024,1.45,!0,{wrapS:qe,wrapT:qe,anisotropy:i}),roughnessMap:Ue(m,{colorSpace:ye,wrapS:qe,wrapT:qe,anisotropy:i})}}function Bo(i,t,e,n){const r=me(t),a=ve(512,[{p:3,amp:.55},{p:7,amp:.3},{p:17,amp:.15}],r),c=ve(512,[{p:43,amp:.55},{p:89,amp:.35},{p:149,amp:.25}],r,256),u=ve(512,[{px:19,py:2,amp:.48},{px:43,py:4,amp:.34},{px:83,py:7,amp:.18}],r,256),l=ve(512,[{px:5,py:2,amp:.65},{px:11,py:3,amp:.35}],r),d=new Float32Array(262144),f=3;for(let _=0;_<f;_++){let M=r()*512,x=r()*512;const T=(r()>.5?.55:2.55)+(r()-.5)*.35,S=150+Math.floor(r()*140);let b=Math.cos(T),R=Math.sin(T);for(let E=0;E<S;E++){b+=(r()-.5)*.22,R+=(r()-.5)*.22;const y=Math.hypot(b,R)||1;b/=y,R/=y,M=(M+b*1.4+512)%512,x=(x+R*1.4+512)%512;const w=Math.sin(E/S*Math.PI),I=Math.floor(M),L=Math.floor(x);for(let k=-1;k<=1;k++){const q=(L+k+512)%512;for(let H=-1;H<=1;H++){const G=(I+H+512)%512,F=Math.hypot(H,k);if(F<=1.35){const X=(1-F/1.45)*w,W=q*512+G;X>d[W]&&(d[W]=X)}}}}}const h=Ne(512,512),g=Ne(512,512),v=h.data,m=g.data,p=new Float32Array(262144);for(let _=0;_<512;_++){const M=_/512,x=_*512,T=(_&255)<<8,S=(_>>1&255)<<8,b=.5+.5*Math.cos(M*Math.PI*2),R=Math.max(Lt(0,.14,M)*(1-Lt(.14,.65,M)),Lt(.45,.54,M)*(1-Lt(.54,.94,M))*.8);for(let E=0;E<512;E++){const y=x+E,w=n[T|E&255],I=n[S|(E>>1)+t&255],L=(c[y]-.5)*26+(w-.5)*20+(I-.5)*12,k=(a[y]-.5)*14;let q=i[0]+L+k,H=i[1]+L+k,G=i[2]+L+k;const F=Lt(.48,.78,u[y])*(.28+.72*R)*Lt(.28,.72,l[y]),X=F*.58+b*.14,W=X>.64?.64:X;q=q*(1-W)+52*W,H=H*(1-W)+50*W,G=G*(1-W)+46*W;const tt=d[y];if(tt>.01){const O=tt*.68;q=q*(1-O)+44*O,H=H*(1-O)+43*O,G=G*(1-O)+41*O}const K=y*4;v[K]=q,v[K+1]=H,v[K+2]=G,v[K+3]=255,p[y]=.55+(a[y]-.5)*.08+(c[y]-.5)*.24+(w-.5)*.1-tt*.24;const st=.87+(I-.5)*.1-F*.05+tt*.04,A=(st<.8?.8:st>.95?.95:st)*255;m[K]=A,m[K+1]=A,m[K+2]=A,m[K+3]=255}}return{map:Ue(h,{colorSpace:ne,anisotropy:e}),normalMap:Hn(p,512,512,1.25,!0,{anisotropy:e}),roughnessMap:Ue(g,{colorSpace:ye,anisotropy:e})}}function Dl(i,t,e,n){const r=me(t),a=8,c=512/a,u=ve(512,[{px:48,py:4,amp:.45},{px:96,py:8,amp:.35},{px:192,py:14,amp:.2}],r,256),l=ve(512,[{px:12,py:2,amp:.55},{px:28,py:5,amp:.3},{px:56,py:11,amp:.15}],r),d=i?ve(512,[{p:9,amp:.5},{p:21,amp:.35},{p:43,amp:.15}],r):null,f=new Float32Array(a),h=new Float32Array(a);for(let M=0;M<a;M++)f[M]=(r()-.5)*18,h[M]=r();const g=Ne(512,512),v=Ne(512,512),m=g.data,p=v.data,_=new Float32Array(262144);for(let M=0;M<512;M++){const x=M/512,T=M*512,S=(M&255)<<8,b=Lt(.62,.94,x)*(1-Lt(.96,1,x)*.5)+(1-Lt(0,.04,x))*.5,R=i?Lt(.75,.93,x+(d[T]-.5)*.08)*(1-Lt(.965,1,x)):0;for(let E=0;E<512;E++){const y=T+E,w=n[S|E&255],I=Math.floor(E/c),L=E-I*c,k=Math.min(L,c-L),q=1-Lt(1.4,3.2,k),H=Lt(1.8,5,k),G=(L/c*3.5+h[I]*6+l[y]*2.2)*Math.PI*2,F=.5+.5*Math.sin(G),X=u[y];let W,tt,K;if(i){const Z=74+f[I]+(X-.5)*24+(F-.5)*14+(w-.5)*10;W=Z+12,tt=Z*.84+4,K=Z*.68+1;const j=Lt(.56,.82,l[y])*(1-b*.7);W=W*(1-j*.45)+112*(j*.45),tt=tt*(1-j*.45)+105*(j*.45),K=K*(1-j*.45)+96*(j*.45)}else{const Z=44+f[I]+(X-.5)*26+(F-.5)*14+(w-.5)*8;W=Z+14,tt=Z*.72+4,K=Z*.52+1;const j=Lt(.54,.78,l[y])*Lt(.45,.75,X)*(1-b*.85);W=W*(1-j*.55)+96*(j*.55),tt=tt*(1-j*.55)+89*(j*.55),K=K*(1-j*.55)+82*(j*.55)}W=W*(1-q*.75)+14*(q*.75),tt=tt*(1-q*.75)+11*(q*.75),K=K*(1-q*.75)+9*(q*.75);const st=1-b*.42;if(W*=st,tt*=st,K*=st,R>.01){const Z=R*Lt(.36,.7,d[y]);W=W*(1-Z)+(44+(w-.5)*14)*Z,tt=tt*(1-Z)+(62+(w-.5)*18)*Z,K=K*(1-Z)+24*Z}const A=y*4;m[A]=W,m[A+1]=tt,m[A+2]=K,m[A+3]=255;const O=.66+(X-.5)*.16+(F-.5)*.08+(w-.5)*.04;_[y]=.18+(O-.18)*H;const B=(i?.8:.78)+(X-.5)*.16-b*.14+q*.08,V=(B<.65?.65:B>.92?.92:B)*255;p[A]=V,p[A+1]=V,p[A+2]=V,p[A+3]=255}}return{map:Ue(g,{colorSpace:ne,anisotropy:e}),normalMap:Hn(_,512,512,1.35,!0,{anisotropy:e}),roughnessMap:Ue(v,{colorSpace:ye,anisotropy:e})}}function Ng(i,t){const s=me(55901),o=ve(512,[{p:8,amp:.5},{p:21,amp:.32},{p:47,amp:.18}],s),r=ve(512,[{p:11,amp:.5},{p:29,amp:.35},{p:61,amp:.15}],s),a=4,c=4,u=512/a,l=512/c,d=new Float32Array(a*c);for(let p=0;p<d.length;p++)d[p]=(s()-.5)*14;const f=Ne(512,512),h=Ne(512,512),g=f.data,v=h.data,m=new Float32Array(262144);for(let p=0;p<512;p++){const _=p*512,M=(p&255)<<8,x=Math.floor(p/l),T=(p-x*l)/l,S=T<.91?T/.91*.34:.34*(1-Lt(.91,.99,T)),b=Lt(0,.14,T),R=Lt(.84,.91,T)*(1-Lt(.91,.96,T));for(let E=0;E<512;E++){const y=_+E,w=t[M|E&255],I=Math.floor(E/u),L=(E-I*u)/u;let k,q=0,H=0;if(L<.56){const V=L/.56;k=.2-.19*Math.sin(V*Math.PI),H=Math.sin(V*Math.PI)}else if(L<.93){const V=(L-.56)/.37;k=.2+.44*Math.sin(V*Math.PI*.88),q=Math.sin(V*Math.PI*.88)}else k=.2+.16*(1-Lt(.93,.99,L));const G=Lt(.92,.99,L)*.5+(1-Lt(0,.06,L))*.4,F=d[x*a+I],X=(o[y]-.5)*14+(w-.5)*8;let W=54+F+X+q*24-H*10+R*16;W*=.38+.62*b,W*=1-G*.55;let tt=W-1,K=W+1,st=W+6;const A=(H*.55+(1-b)*.75)*Lt(.45,.78,r[y]);if(A>.01){const V=A>1?.45:A*.45;tt=tt*(1-V)+52*V,K=K*(1-V)+56*V,st=st*(1-V)+42*V}const O=y*4;g[O]=tt,g[O+1]=K,g[O+2]=st,g[O+3]=255,m[y]=k+S+(o[y]-.5)*.025;const $=.5-q*.22+H*.16+(1-b)*.22+(o[y]-.5)*.08+A*.12,B=($<.24?.24:$>.78?.78:$)*255;v[O]=B,v[O+1]=B,v[O+2]=B,v[O+3]=255}}return{map:Ue(f,{colorSpace:ne,anisotropy:i}),normalMap:Hn(m,512,512,2.35,!0,{anisotropy:i}),roughnessMap:Ue(h,{colorSpace:ye,anisotropy:i})}}function Ug(i,t){const s=me(77123),o=ve(512,[{p:9,amp:.5},{p:23,amp:.3},{p:47,amp:.2}],s),r=Lg(512,26,o,o,.6,s),a=ve(512,[{px:24,py:3,amp:.5},{px:48,py:6,amp:.32},{px:96,py:12,amp:.18}],s,256),c=ve(512,[{p:6,amp:.5},{p:15,amp:.35},{p:31,amp:.15}],s),u=16,l=512/u,d=128,f=384,h=Ne(512,512),g=Ne(512,512),v=h.data,m=g.data,p=new Float32Array(262144),_=new Float32Array(512),M=new Float32Array(512),x=new Float32Array(512);for(let T=0;T<512;T++){_[T]=Math.sin(T/512*u*Math.PI*2);const S=Math.abs(T%l-l*.25);x[T]=S,M[T]=1-Lt(2,5.5,S)}for(let T=0;T<512;T++){const S=T/512,b=T*512,R=(T&255)<<8,E=Math.min(Math.abs(T-d),Math.abs(T-f)),y=1-Lt(1.5,4.5,E),w=(T>d&&T<d+95?Math.exp(-(T-d)/36):0)+(T>f&&T<f+95?Math.exp(-(T-f)/36):0),I=Lt(.76,.94,S)*(1-Lt(.96,1,S)*.6),L=Math.min(Math.abs(T-(d-7)),Math.abs(T-(f-7))),k=L*L,q=(T>=d-6&&T<d+78?Math.exp(-(T-d+6)/28):0)+(T>=f-6&&T<f+78?Math.exp(-(T-f+6)/28):0),H=T>d&&T<f?-.04:.04;for(let G=0;G<512;G++){const F=b+G,X=t[R|G&255],W=_[G],tt=x[G],K=Math.sqrt(tt*tt+k),st=K<3.8?1-Lt(2.2,3.8,K):0,A=M[G],O=(r[F]-.5)*14+(o[F]-.5)*12;let $=97+O+W*8+(X-.5)*8,B=108+O+W*9+(X-.5)*8,V=117+O+W*10+(X-.5)*8;const Z=Ri(A*q*.85+w*Lt(.45,.72,a[F])*.75+I*Lt(.36,.68,c[F])+Lt(.68,.86,c[F])*.7);if(Z>.01){const ht=104+(X-.5)*28-c[F]*22,U=54+(X-.5)*16-c[F]*12,dt=31+(X-.5)*10;$=$*(1-Z)+ht*Z,B=B*(1-Z)+U*Z,V=V*(1-Z)+dt*Z}$*=1-y*.55,B*=1-y*.55,V*=1-y*.55,st>.01&&($=$*(1-st)+128*st,B=B*(1-st)+124*st,V=V*(1-st)+118*st);const j=F*4;v[j]=$,v[j+1]=B,v[j+2]=V,v[j+3]=255,p[F]=.5+W*.34+H-y*.14+st*.14-Z*.05+(X-.5)*.02;const St=.46+(r[F]-.5)*.12+Z*.4-st*.16,mt=(St<.3?.3:St>.93?.93:St)*255;m[j]=mt,m[j+1]=mt,m[j+2]=mt,m[j+3]=255}}return{map:Ue(h,{colorSpace:ne,anisotropy:i}),normalMap:Hn(p,512,512,1.55,!0,{anisotropy:i}),roughnessMap:Ue(g,{colorSpace:ye,anisotropy:i})}}function Fg(i,t){const s=me(62044),o=ve(512,[{p:4,amp:.5},{p:11,amp:.3},{p:25,amp:.2}],s),r=ve(512,[{p:3,amp:.55},{p:7,amp:.3},{p:17,amp:.15}],s),a=ve(512,[{p:13,amp:.5},{p:31,amp:.35},{p:59,amp:.15}],s),c=256,u=Ne(512,512),l=Ne(512,512),d=u.data,f=l.data,h=new Float32Array(262144);for(let g=0;g<512;g++){const v=g*512,m=(g&255)<<8,p=(g>>1&255)<<8,_=g%c,M=Math.min(_,c-_),x=1-Lt(2.5,5.5,M),T=Lt(3,9.5,M),S=Math.min(_,c-_);for(let b=0;b<512;b++){const R=v+b,E=t[m|b&255],y=t[p|(b>>1)+91&255],w=Math.min(b,511-b),I=1-Lt(4,10,w),L=Lt(5,15,w),k=(b-512*.5)*.45,q=Math.sqrt(k*k+S*S),H=1-Lt(10,14,q),G=Ri(Math.max(x,I,H)),F=Lt(.42,.68,r[R]);let W=88+((E-.5)*20+(y-.5)*14+(o[R]-.5)*18),tt=W+2,K=W+1,st=W-3;const A=1-F*.34;tt*=A,K*=A,st*=A,tt=tt*(1-G*.72)+22*(G*.72),K=K*(1-G*.72)+22*(G*.72),st=st*(1-G*.72)+20*(G*.72);const O=(1-Lt(4,48,w))*Lt(.4,.7,a[R])+x*Lt(.45,.75,a[R])*.65,$=O>.92?.92:O<0?0:O;$>.01&&(tt=tt*(1-$)+(45+(E-.5)*14)*$,K=K*(1-$)+(62+(y-.5)*16)*$,st=st*(1-$)+25*$);const B=R*4;d[B]=tt,d[B+1]=K,d[B+2]=st,d[B+3]=255;const V=.72+(o[R]-.5)*.08+(E-.5)*.06;h[R]=.14+(V-.14)*Math.min(T,L)*(1-H*.85)+$*.06;const Z=.76-F*.24+(y-.5)*.1+G*.1+$*.08,j=(Z<.52?.52:Z>.86?.86:Z)*255;f[B]=j,f[B+1]=j,f[B+2]=j,f[B+3]=255}}return{map:Ue(u,{colorSpace:ne,anisotropy:i}),normalMap:Hn(h,512,512,1.45,!0,{anisotropy:i}),roughnessMap:Ue(l,{colorSpace:ye,anisotropy:i})}}function Bg(i,t){const s=me(91204),o=ve(512,[{p:7,amp:.5},{p:17,amp:.35},{p:37,amp:.15}],s),a=512/16,c=5.5,l=512/4,d=4.5,f=Ne(512,512),h=Ne(512,512),g=Ne(512,512),v=f.data,m=h.data,p=g.data,_=new Float32Array(262144);for(let M=0;M<512;M++){const x=M*512,T=(M&255)<<8,S=M%l,b=Math.min(S,l-S),R=1-Lt(d-1,d+1,b);for(let E=0;E<512;E++){const y=x+E,w=t[T|E&255],I=Math.min(E,511-E),L=1-Lt(14,17,I),k=E%a,q=Math.min(k,a-k),H=1-Lt(c-.8,c+.9,q),G=1-Lt(0,c*.72,q),F=Ri(Math.max(H,R,L)),X=Ri(Lt(.36,.72,o[y])*.85+(1-G)*.35+R*.25-G*.35);let W=46+(w-.5)*10,tt=48+(w-.5)*10,K=52+(w-.5)*10;W=W*(1-X)+(98+(w-.5)*22)*X,tt=tt*(1-X)+(53+(w-.5)*12)*X,K=K*(1-X)+32*X;const st=Math.max(G*H,L*.55)*(1-X*.55);W=W*(1-st)+128*st,tt=tt*(1-st)+133*st,K=K*(1-st)+140*st;const A=Lt(.05,.85,F);W*=.22+.78*A,tt*=.22+.78*A,K*=.22+.78*A;const O=y*4;v[O]=W,v[O+1]=tt,v[O+2]=K,v[O+3]=255,_[y]=.05+H*(.68+G*.14)+R*.52+L*.76+(w-.5)*.03*F;const $=.55-st*.3+X*.34,B=($<.24?.24:$>.9?.9:$)*255;m[O]=B,m[O+1]=B,m[O+2]=B,m[O+3]=255;const V=F*255;p[O]=V,p[O+1]=V,p[O+2]=V,p[O+3]=255}}return{map:Ue(f,{colorSpace:ne,anisotropy:i}),normalMap:Hn(_,512,512,1.8,!0,{anisotropy:i}),roughnessMap:Ue(h,{colorSpace:ye,anisotropy:i}),alphaMap:Ue(g,{colorSpace:ye,anisotropy:i})}}function Og(i,t){const s=me(33409),o=ve(512,[{p:5,amp:.5},{p:13,amp:.3},{p:29,amp:.2}],s),r=ve(512,[{px:17,py:2,amp:.52},{px:39,py:4,amp:.32},{px:79,py:8,amp:.16}],s,256),a=ve(512,[{p:11,amp:.5},{p:27,amp:.35},{p:55,amp:.15}],s),c=Ne(512,512),u=Ne(512,512),l=c.data,d=u.data,f=new Float32Array(262144);for(let h=0;h<512;h++){const g=h/512,v=h*512,m=(h&255)<<8,p=Math.min(h%256,256-h%256),_=1-Lt(1,3,p),M=Lt(.75,.94,g)*(1-Lt(.97,1,g)*.5);for(let x=0;x<512;x++){const T=v+x,S=t[m|x&255],b=Math.min(x%256,256-x%256),R=1-Lt(1.2,3.2,b),E=(S-.5)*18+(o[T]-.5)*18;let y=107+E,w=108+E,I=103+E;const L=Lt(.46,.78,r[T])*.48+M*.34;y=y*(1-L)+56*L,w=w*(1-L)+58*L,I=I*(1-L)+54*L;const k=Lt(.66,.84,a[T])*.55;k>.01&&(y=y*(1-k)+108*k,w=w*(1-k)+120*k,I=I*(1-k)+96*k);const q=Math.max(R,_*.65);y*=1-q*.24,w*=1-q*.24,I*=1-q*.24;const H=T*4;l[H]=y,l[H+1]=w,l[H+2]=I,l[H+3]=255,f[T]=.55+(o[T]-.5)*.1+(S-.5)*.08+R*.12-_*.08;const G=.86+(S-.5)*.1-L*.08,F=(G<.76?.76:G>.94?.94:G)*255;d[H]=F,d[H+1]=F,d[H+2]=F,d[H+3]=255}}return{map:Ue(c,{colorSpace:ne,anisotropy:i}),normalMap:Hn(f,512,512,1.15,!0,{anisotropy:i}),roughnessMap:Ue(u,{colorSpace:ye,anisotropy:i})}}function kg(i,t){const s=me(19842),o=ve(512,[{p:9,amp:.5},{p:25,amp:.35},{p:57,amp:.15}],s),r=Ne(512,512),a=Ne(512,512),c=r.data,u=a.data,l=new Float32Array(262144),d=512*.5,f=1/(512*.475);for(let h=0;h<512;h++){const g=h-d,v=g*g,m=h*512,p=(h&255)<<8;for(let _=0;_<512;_++){const M=m+_,x=t[p|_&255],T=_-d,S=Math.sqrt(T*T+v)*f;let b=0,R=0;if(S<=1.04){const G=Math.atan2(g,T),F=(G+Math.PI)*.15915494309189535,X=S>.91?Lt(.91,.94,S)*(1-Lt(1.01,1.04,S)):0,W=S>.84&&S<.91?Lt(.84,.87,S)*(1-Lt(.89,.91,S)):0,tt=S>.67&&S<.73?Lt(.67,.69,S)*(1-Lt(.71,.73,S)):0,K=S>.46&&S<.52?Lt(.46,.48,S)*(1-Lt(.5,.52,S)):0,st=S>.24&&S<.3?Lt(.24,.26,S)*(1-Lt(.28,.3,S)):0,A=S<.14?1-Lt(.11,.14,S):0;let O=0;if(S>.24&&S<.88){const j=Math.abs(Math.sin(G*4));O=(1-Lt(.04,.11,j))*Lt(.24,.28,S)*(1-Lt(.85,.88,S))}let $=0;if(S>.73&&S<.85){const j=Lt(.73,.75,S)*(1-Lt(.83,.85,S));$=Math.max(0,Math.sin(G*32))*j}let B=0;if(S>.52&&S<.68){const j=Lt(.52,.54,S)*(1-Lt(.66,.68,S));B=Math.max(0,Math.sin(G*24+Math.sin(S*68)*1.1))*Math.max(0,Math.cos(S*95))*j}let V=0;if(S>.3&&S<.47){const j=Lt(.3,.32,S)*(1-Lt(.45,.47,S));V=Math.max(0,Math.sin(G*16))*Math.max(0,Math.sin(S*82))*j}let Z=0;if(S>.14&&S<.24&&(Z=(1-Lt(.05,.08,Math.abs(Math.sin(G*2))))*Lt(.14,.16,S)*(1-Lt(.22,.24,S))),S>.86&&S<.97){const j=Math.min(Math.abs(F-.25),Math.abs(F-.75));R=(1-Lt(.015,.025,j))*Lt(.86,.88,S)*(1-Lt(.95,.97,S))}b=Math.max(X,W,tt,K,st,A,O,$,B,V,Z),b>1&&(b=1),b*=1-R}const E=Lt(.35,.8,b),y=Ri(Lt(.38,.72,o[M])*(1-E*.78));let w=38+(o[M]-.5)*14+(x-.5)*10,I=37+(o[M]-.5)*14+(x-.5)*10,L=38+(o[M]-.5)*14+(x-.5)*10;w=w*(1-y*.65)+74*(y*.65),I=I*(1-y*.65)+42*(y*.65),L=L*(1-y*.65)+28*(y*.65),w=w*(1-E*.78)+(98+(x-.5)*14)*(E*.78),I=I*(1-E*.78)+(103+(x-.5)*14)*(E*.78),L=L*(1-E*.78)+(110+(x-.5)*14)*(E*.78),w*=1-R*.75,I*=1-R*.75,L*=1-R*.75;const k=M*4;c[k]=w,c[k+1]=I,c[k+2]=L,c[k+3]=255,l[M]=.25+b*.52-R*.22+(x-.5)*.04;const q=.76-E*.44+y*.14+R*.16,H=(q<.26?.26:q>.9?.9:q)*255;u[k]=H,u[k+1]=H,u[k+2]=H,u[k+3]=255}}return{map:Ue(r,{colorSpace:ne,wrapS:Jt,wrapT:Jt,anisotropy:i}),normalMap:Hn(l,512,512,1.9,!1,{wrapS:Jt,wrapT:Jt,anisotropy:i}),roughnessMap:Ue(a,{colorSpace:ye,wrapS:Jt,wrapT:Jt,anisotropy:i})}}function Pu(i,t,e){i.fillStyle="#1f1d1b",i.fillRect(0,0,t,18),i.fillRect(0,t-20,t,20),i.fillRect(0,0,18,t),i.fillRect(t-18,0,18,t),i.strokeStyle="rgba(130, 124, 118, 0.22)",i.lineWidth=2,i.strokeRect(18,18,t-36,t-38);{i.save(),i.beginPath(),i.rect(t*.5,18,t*.5-18,t-38),i.clip(),i.fillStyle="rgba(12, 14, 18, 0.22)",i.fillRect(t*.5,18,t*.5-18,t-38),i.strokeStyle="rgba(15, 16, 18, 0.28)",i.lineWidth=1;for(let n=t*.5;n<t-18;n+=4)i.beginPath(),i.moveTo(n,18),i.lineTo(n,t-20),i.stroke();for(let n=18;n<t-20;n+=4)i.beginPath(),i.moveTo(t*.5,n),i.lineTo(t-18,n),i.stroke();i.restore()}i.fillStyle="#252220",i.fillRect(18,Math.round(t*.24),t-36,9),i.fillStyle="#191716",i.fillRect(t*.5-11,16,22,t-34),i.fillStyle="#2e2a27",i.fillRect(t*.5-7,16,6,t-34)}function zg(i,t){const n=me(11402),{canvas:s,ctx:o}=Ve(512,512),{canvas:r,ctx:a}=Ve(512,512),c=(d,f)=>{const h=d.createRadialGradient(225.28,317.44,24,256,266.24,337.92);f?(h.addColorStop(0,"#ffd48a"),h.addColorStop(.45,"#ffaa47"),h.addColorStop(.85,"#c86a20"),h.addColorStop(1,"#783b14")):(h.addColorStop(0,"#ffe0a8"),h.addColorStop(.45,"#f2a44c"),h.addColorStop(.85,"#a85b22"),h.addColorStop(1,"#623519")),d.fillStyle=h,d.fillRect(0,0,512,512);for(let m=20;m<492;m+=26){const p=.06+n()*.08;d.fillStyle=`rgba(62, 26, 8, ${p.toFixed(3)})`,d.fillRect(m,18,12+n()*8,474)}d.fillStyle="rgba(42, 18, 6, 0.24)",d.fillRect(18,512*.78,476,512*.22);const g=d.getImageData(0,0,512,512),v=g.data;for(let m=0;m<512;m++){const p=(m>>1&255)<<8,_=m*512;for(let M=0;M<512;M++){const T=.9+t[p|M>>1&255]*.2,S=(_+M)*4;v[S]=v[S]*T,v[S+1]=v[S+1]*T,v[S+2]=v[S+2]*T}}d.putImageData(g,0,0)};c(o,!1),c(a,!0),Pu(o,512),a.fillStyle="rgba(0, 0, 0, 0.26)",a.fillRect(512*.5,18,512*.5-18,474),a.fillStyle="#000000",a.fillRect(0,0,512,18),a.fillRect(0,492,512,20),a.fillRect(0,0,18,512),a.fillRect(494,0,18,512),a.fillRect(18,Math.round(512*.24),476,9),a.fillRect(512*.5-11,16,22,478);const{canvas:u,ctx:l}=Ve(512,512);return l.fillStyle="rgb(42, 42, 42)",l.fillRect(0,0,512,512),l.fillStyle="rgb(74, 74, 74)",l.fillRect(512*.5,18,512*.5-18,474),l.fillStyle="rgb(158, 158, 158)",l.fillRect(0,0,512,18),l.fillRect(0,492,512,20),l.fillRect(0,0,18,512),l.fillRect(494,0,18,512),l.fillRect(18,Math.round(512*.24),476,9),l.fillRect(512*.5-11,16,22,478),{map:tn(s,{colorSpace:ne,wrapS:Jt,wrapT:Jt,anisotropy:i}),emissiveMap:tn(r,{colorSpace:ne,wrapS:Jt,wrapT:Jt,anisotropy:i}),roughnessMap:tn(u,{colorSpace:ye,wrapS:Jt,wrapT:Jt,anisotropy:i})}}function Hg(i){const{canvas:e,ctx:n}=Ve(512,512),s=n.createLinearGradient(0,0,0,512);s.addColorStop(0,"#161b25"),s.addColorStop(.55,"#1d2431"),s.addColorStop(1,"#12151d"),n.fillStyle=s,n.fillRect(0,0,512,512),n.fillStyle="rgba(10, 12, 16, 0.35)";for(let a=24;a<512*.46;a+=28)n.fillRect(a,18,13,474);Pu(n,512);const{canvas:o,ctx:r}=Ve(512,512);return r.fillStyle="rgb(20, 20, 20)",r.fillRect(0,0,512,512),r.fillStyle="rgb(52, 52, 52)",r.fillRect(512*.5,18,512*.5-18,474),r.fillStyle="rgb(166, 166, 166)",r.fillRect(0,0,512,18),r.fillRect(0,492,512,20),r.fillRect(0,0,18,512),r.fillRect(494,0,18,512),r.fillRect(18,Math.round(512*.24),476,9),r.fillRect(512*.5-11,16,22,478),{map:tn(e,{colorSpace:ne,wrapS:Jt,wrapT:Jt,anisotropy:i}),roughnessMap:tn(o,{colorSpace:ye,wrapS:Jt,wrapT:Jt,anisotropy:i})}}function Gg(i,t){const{canvas:n,ctx:s}=Ve(512,512),{canvas:o,ctx:r}=Ve(512,512),{ctx:a}=Ve(512,512),{canvas:c,ctx:u}=Ve(512,512),l=Math.round(512*.69),d=(b,R)=>{const E=b.createRadialGradient(256,143.36,30,256,194.56,286.72);R?(E.addColorStop(0,"#ffd894"),E.addColorStop(.45,"#ffb154"),E.addColorStop(.85,"#d17023"),E.addColorStop(1,"#823f15")):(E.addColorStop(0,"#ffe2ad"),E.addColorStop(.45,"#f2a44c"),E.addColorStop(.85,"#b86222"),E.addColorStop(1,"#723c18")),b.fillStyle=E,b.fillRect(0,0,512,l+6),b.fillStyle="rgba(65, 28, 8, 0.22)",b.fillRect(512*.34,42,16,l-42),b.fillRect(512*.66,65,22,l-65)};d(s,!1),d(r,!0),r.fillStyle="#000000",r.fillRect(0,l,512,512-l),a.fillStyle="rgb(42, 42, 42)",a.fillRect(0,0,512,l),u.fillStyle="rgb(44, 44, 44)",u.fillRect(0,0,512,l);const f=(b,R,E,y,w,I,L)=>{s.fillStyle=w,s.fillRect(b,R,E,y),r.fillStyle="#000000",r.fillRect(b,R,E,y),a.fillStyle=`rgb(${I},${I},${I})`,a.fillRect(b,R,E,y),u.fillStyle=`rgb(${L},${L},${L})`,u.fillRect(b,R,E,y)};f(0,l,512,512-l,"#2e2016",148,168);const h=36,g=512*.5-h-18,v=l+26,m=512-l-46;for(let b=0;b<2;b++){const R=b===0?h:274;f(R-5,v-5,g+10,m+10,"#1f150e",175,174),f(R,v,g,m,"#36251a",96,160),f(R+14,v+12,g-28,m-24,"#291c13",124,166),f(R+20,v+18,g-40,m-36,"#3d2a1d",112,158),s.strokeStyle="#241810",s.lineWidth=4,s.beginPath(),s.ellipse(R+g*.5,v+m*.5,g*.24,m*.26,0,0,Math.PI*2),s.stroke(),a.strokeStyle="rgb(155, 155, 155)",a.lineWidth=4,a.beginPath(),a.ellipse(R+g*.5,v+m*.5,g*.24,m*.26,0,0,Math.PI*2),a.stroke()}const p=9;for(let b=0;b<2;b++){const R=b===0?22:264,y=(b===0?512*.5-8:490)-R;for(let w=1;w<=p;w++){const I=Math.round(R+w/(p+1)*y-4);f(I,14,8,l-12,"#3d2a1d",194,158),s.fillStyle="rgba(255, 180, 95, 0.12)",s.fillRect(I,14,2,l-12)}}f(12,Math.round(512*.14),488,10,"#362418",206,162),f(12,Math.round(512*.36),488,10,"#362418",206,162),f(12,Math.round(512*.54),488,10,"#362418",206,162),f(10,l-8,492,20,"#302016",220,164),f(0,0,18,512,"#2a1c13",240,172),f(494,0,18,512,"#2a1c13",240,172),f(0,0,512,16,"#281a12",242,172),f(0,498,512,14,"#241810",238,178),f(18,16,12,482,"#3b281c",222,164),f(482,16,12,482,"#3b281c",222,164),f(512*.5-12,16,24,482,"#342318",228,164);const _=s.getImageData(0,0,512,512),M=a.getImageData(0,0,512,512),x=_.data,T=M.data,S=new Float32Array(512*512);for(let b=0;b<512;b++){const R=(b&255)<<8,E=b*512,y=un(512*.88,512,b);for(let w=0;w<512;w++){const I=E+w,L=I*4,k=t[R|w&255],q=t[(b>>3&255)<<8|w*2&255],H=T[L]/255;if(H>.3){const G=.88+q*.24-y*.14;x[L]=x[L]*G,x[L+1]=x[L+1]*G,x[L+2]=x[L+2]*G,S[I]=H+(q-.5)*.04}else{const G=.92+k*.16;x[L]=x[L]*G,x[L+1]=x[L+1]*G,x[L+2]=x[L+2]*G,S[I]=H+(k-.5)*.02}}}return s.putImageData(_,0,0),{map:tn(n,{colorSpace:ne,wrapS:Jt,wrapT:Jt,anisotropy:i}),emissiveMap:tn(o,{colorSpace:ne,wrapS:Jt,wrapT:Jt,anisotropy:i}),normalMap:Hn(S,512,512,1.5,!1,{wrapS:Jt,wrapT:Jt,anisotropy:i}),roughnessMap:tn(c,{colorSpace:ye,wrapS:Jt,wrapT:Jt,anisotropy:i})}}function Vg(i,t){const n=me(66510),{canvas:s,ctx:o}=Ve(512,512),{ctx:r}=Ve(512,512),{canvas:a,ctx:c}=Ve(512,512),u=ve(512,[{p:8,amp:.5},{p:19,amp:.35},{p:41,amp:.15}],n),l=ve(512,[{px:16,py:3,amp:.55},{px:38,py:7,amp:.3},{px:76,py:13,amp:.15}],n,256);o.fillStyle="rgb(166, 164, 156)",o.fillRect(0,0,512,512),r.fillStyle="rgb(176, 176, 176)",r.fillRect(0,0,512,512),c.fillStyle="rgb(168, 168, 168)",c.fillRect(0,0,512,512),o.fillStyle="#7e7c74",o.fillRect(0,0,512,20),o.fillStyle="#54514a",o.fillRect(0,20,512,5),r.fillStyle="rgb(206, 206, 206)",r.fillRect(0,0,512,20),r.fillStyle="rgb(98, 98, 98)",r.fillRect(0,20,512,5);const d=172,f=266,h=136,g=26,v=48,m=292,p=426;o.fillStyle="#85837b",o.beginPath(),o.roundRect(g,v,m,p,26),o.fill(),r.fillStyle="rgb(142, 142, 142)",r.beginPath(),r.roundRect(g,v,m,p,26),r.fill(),o.save(),o.beginPath(),o.arc(d,f,h,0,Math.PI*2),o.fillStyle="#0d0f12",o.fill(),o.clip(),o.fillStyle="#1b1f26";for(let w=0;w<3;w++)o.save(),o.translate(d,f),o.rotate(.45+w*Math.PI*2/3),o.beginPath(),o.moveTo(0,0),o.bezierCurveTo(42,-55,115,-45,128,12),o.bezierCurveTo(105,42,48,36,0,12),o.closePath(),o.fill(),o.restore();o.fillStyle="#252930",o.beginPath(),o.arc(d,f,28,0,Math.PI*2),o.fill(),o.restore(),r.fillStyle="rgb(20, 20, 20)",r.beginPath(),r.arc(d,f,h,0,Math.PI*2),r.fill(),c.fillStyle="rgb(208, 208, 208)",c.beginPath(),c.arc(d,f,h,0,Math.PI*2),c.fill(),o.save(),r.save(),c.save(),o.beginPath(),o.roundRect(g+6,v+6,m-12,p-12,22),o.clip(),r.beginPath(),r.roundRect(g+6,v+6,m-12,p-12,22),r.clip(),c.beginPath(),c.roundRect(g+6,v+6,m-12,p-12,22),c.clip();for(let w=v+12;w<v+p-8;w+=11)o.fillStyle="#aeaba1",o.fillRect(g,w,m,2),o.fillStyle="#8c8980",o.fillRect(g,w+2,m,3),o.fillStyle="#44413c",o.fillRect(g,w+5,m,1),r.fillStyle="rgb(198, 198, 198)",r.fillRect(g,w,m,5),c.fillStyle="rgb(172, 172, 172)",c.fillRect(g,w,m,5);for(const w of[g+84,g+206])o.fillStyle="#969389",o.fillRect(w,v,7,p),r.fillStyle="rgb(208, 208, 208)",r.fillRect(w,v,7,p),c.fillStyle="rgb(166, 166, 166)",c.fillRect(w,v,7,p);o.restore(),r.restore(),c.restore();const _=338;o.fillStyle="#45423c",o.fillRect(_,24,4,488),r.fillStyle="rgb(88, 88, 88)",r.fillRect(_,24,4,488),o.fillStyle="#b4b1a6",o.fillRect(386,114,78,24),o.strokeStyle="#6f6c64",o.lineWidth=2,o.strokeRect(386,114,78,24),o.fillStyle="#4e555e",o.fillRect(396,122,58,7),r.fillStyle="rgb(196, 196, 196)",r.fillRect(386,114,78,24),o.fillStyle="#7c7870",o.beginPath(),o.roundRect(392,312,66,26,6),o.fill(),r.fillStyle="rgb(112, 112, 112)",r.beginPath(),r.roundRect(392,312,66,26,6),r.fill();const M=[[354,42],[492,42],[354,480],[492,480],[16,480]];for(const[w,I]of M)o.fillStyle="#68594c",o.beginPath(),o.arc(w,I,5,0,Math.PI*2),o.fill(),r.fillStyle="rgb(196, 196, 196)",r.beginPath(),r.arc(w,I,5,0,Math.PI*2),r.fill();const x=o.getImageData(0,0,512,512),T=r.getImageData(0,0,512,512),S=c.getImageData(0,0,512,512),b=x.data,R=T.data,E=S.data,y=new Float32Array(512*512);for(let w=0;w<512;w++){const I=w/512,L=w*512,k=(w&255)<<8,q=1-Lt(.01,.24,I),H=Lt(.76,.99,I);for(let G=0;G<512;G++){const F=L+G,X=F*4,W=t[k|G&255],tt=R[X]/255;let K=b[X],st=b[X+1],A=b[X+2],O=E[X]/255;const $=tt>.35?1:.15,V=(Lt(.4,.74,l[F])*(.34+.66*(1-I*.85))*.54+H*.48)*$,Z=V>.72?.72:V;K=K*(1-Z)+64*Z,st=st*(1-Z)+61*Z,A=A*(1-Z)+55*Z;const j=Math.max(1-Lt(0,.08,G/512),Lt(.92,1,G/512)),St=1-Lt(0,14,Math.abs(G-_)),mt=q*1.15+H*.5+j*.34+St*.32,ht=Ri(Lt(.36,.68,u[F]+mt*.46)*mt*$);if(ht>.01){const at=112+(W-.5)*36-u[F]*26,At=55+(W-.5)*20-u[F]*14,bt=28+(W-.5)*10;K=K*(1-ht)+at*ht,st=st*(1-ht)+At*ht,A=A*(1-ht)+bt*ht,.8+ht*.14>O&&(O=.8+ht*.14)}const U=(W-.5)*10;b[X]=K+U,b[X+1]=st+U,b[X+2]=A+U;const dt=(O+(W-.5)*.06)*255;E[X]=dt,E[X+1]=dt,E[X+2]=dt,y[F]=tt-ht*.08+(W-.5)*.012}}return o.putImageData(x,0,0),c.putImageData(S,0,0),{map:tn(s,{colorSpace:ne,wrapS:Jt,wrapT:Jt,anisotropy:i}),normalMap:Hn(y,512,512,1.55,!1,{wrapS:Jt,wrapT:Jt,anisotropy:i}),roughnessMap:tn(a,{colorSpace:ye,wrapS:Jt,wrapT:Jt,anisotropy:i})}}function Wg(i){const e=me(99210),{canvas:n,ctx:s}=Ve(512,512),{canvas:o,ctx:r}=Ve(512,512);s.clearRect(0,0,512,512),s.fillStyle="rgba(18, 34, 16, 0)",s.fillRect(0,0,512,512),r.fillStyle="rgb(174, 174, 174)",r.fillRect(0,0,512,512);const a=[[256,360,-Math.PI*.5,1.04],[186,336,-Math.PI*.66,.96],[326,334,-Math.PI*.34,.96],[122,286,-Math.PI*.78,.9],[390,282,-Math.PI*.22,.9],[256,272,-Math.PI*.5,1.04],[174,240,-Math.PI*.62,.96],[338,238,-Math.PI*.38,.96],[124,198,-Math.PI*.72,.86],[388,196,-Math.PI*.28,.86],[214,170,-Math.PI*.58,.92],[298,168,-Math.PI*.42,.92],[256,134,-Math.PI*.5,.88],[256,208,-Math.PI*.5,.96]];s.lineCap="round";for(let d=0;d<a.length;d++){const[f,h]=a[d];s.strokeStyle=d%2===0?"#2b1f16":"#211710",s.lineWidth=d===0?12:7,s.beginPath(),s.moveTo(256,432),s.quadraticCurveTo((256+f)*.5+(e()-.5)*24,(432+h)*.5,f,h),s.stroke(),r.strokeStyle="rgb(212, 212, 212)",r.lineWidth=d===0?12:7,r.beginPath(),r.moveTo(256,432),r.quadraticCurveTo((256+f)*.5,(432+h)*.5,f,h),r.stroke()}const c=["#142917","#172e19","#1b351b","#142615"],u=["#1f3e20","#244422","#2a4a24","#1d391e"];for(let d=0;d<a.length;d++){const[f,h,g,v]=a[d],m=34,p=h<255;for(let _=0;_<m;_++){const M=(_/(m-1)-.5)*Math.PI*1.62+(e()-.5)*.16,x=g+M,T=(54+e()*38)*v,S=f+(e()-.5)*18,b=h+(e()-.5)*14;for(let R=-1;R<=1;R+=2){const E=x+R*(.045+e()*.055),y=(e()-.5)*11,w=S+Math.cos(E)*T,I=b+Math.sin(E)*T,L=Gt(w,18,494),k=Gt(I,18,494),q=(S+L)*.5-Math.sin(E)*y,H=(b+k)*.5+Math.cos(E)*y,G=p&&e()>.32?u:c;s.strokeStyle=G[Math.floor(e()*G.length)],s.lineWidth=2.6+e()*1.3,s.beginPath(),s.moveTo(S,b),s.quadraticCurveTo(q,H,L,k),s.stroke();const F=Math.round((.6+e()*.16)*255);r.strokeStyle=`rgb(${F},${F},${F})`,r.lineWidth=3,r.beginPath(),r.moveTo(S,b),r.quadraticCurveTo(q,H,L,k),r.stroke()}s.fillStyle="#36291b",s.beginPath(),s.arc(S,b,2.4,0,Math.PI*2),s.fill()}}const l=Cu(s,512,512,18,34,16);for(let d=0;d<l.length;d++)l[d]=Lt(.14,.48,l[d]);return{map:tn(n,{colorSpace:ne,wrapS:Jt,wrapT:Jt,anisotropy:i}),alphaMap:Ru(l,512,512,{wrapS:Jt,wrapT:Jt,anisotropy:i}),roughnessMap:tn(o,{colorSpace:ye,wrapS:Jt,wrapT:Jt,anisotropy:i})}}function Xg(i){const e=me(48105),{canvas:n,ctx:s}=Ve(512,512),{canvas:o,ctx:r}=Ve(512,512);s.clearRect(0,0,512,512),s.fillStyle="rgba(18, 34, 16, 0)",s.fillRect(0,0,512,512),r.fillStyle="rgb(164, 164, 164)",r.fillRect(0,0,512,512);const a=[["#142612","#1c3419"],["#172d14","#223d1d"],["#1c3419","#264421"],["#203b1c","#2b4d25"],["#264421","#32562a"]],c=[[256,445,256,115],[256,410,130,185],[256,410,382,185],[256,330,155,135],[256,330,355,135],[256,260,110,265],[256,260,400,265]];s.lineCap="round";for(const[d,f,h,g]of c)s.strokeStyle="#292017",s.lineWidth=5,s.beginPath(),s.moveTo(d,f),s.quadraticCurveTo((d+h)*.5,(f+g)*.5+18,h,g),s.stroke(),r.strokeStyle="rgb(208, 208, 208)",r.lineWidth=5,r.beginPath(),r.moveTo(d,f),r.quadraticCurveTo((d+h)*.5,(f+g)*.5+18,h,g),r.stroke();const u=(d,f,h,g,v,m,p)=>{const _=Gt(d,108,404),M=Gt(f,108,404),x=S=>{S.save(),S.translate(_,M),S.rotate(h),S.beginPath(),S.moveTo(0,0),S.bezierCurveTo(g*.25,-v,g*.72,-v*.78,g,0),S.bezierCurveTo(g*.72,v*.78,g*.25,v,0,0),S.closePath()};x(s);const T=s.createLinearGradient(0,-v,g,v);T.addColorStop(0,m[0]),T.addColorStop(.55,m[1]),T.addColorStop(1,m[0]),s.fillStyle=T,s.fill(),s.strokeStyle="#101f0e",s.lineWidth=1.4,s.stroke(),s.strokeStyle="rgba(18, 36, 15, 0.68)",s.lineWidth=1.6,s.beginPath(),s.moveTo(3,0),s.lineTo(g*.9,0),s.stroke(),s.strokeStyle="rgba(20, 40, 17, 0.52)",s.lineWidth=1;for(let S=.22;S<=.75;S+=.18){const b=g*S,R=v*(1-Math.abs(S-.45)*1.1)*.65;s.beginPath(),s.moveTo(b,0),s.quadraticCurveTo(b+g*.08,-R*.5,b+g*.14,-R),s.moveTo(b,0),s.quadraticCurveTo(b+g*.08,R*.5,b+g*.14,R),s.stroke()}s.restore(),x(r),r.fillStyle=`rgb(${p},${p},${p})`,r.fill(),r.strokeStyle="rgb(176, 176, 176)",r.lineWidth=2,r.beginPath(),r.moveTo(3,0),r.lineTo(g*.88,0),r.stroke(),r.restore()};for(let d=0;d<2;d++){const f=d===0?20:24;for(let h=0;h<f;h++){const g=h/f,v=26+e()*118,m=-Math.PI*.96+g*Math.PI*.92+(e()-.5)*.38,p=256+Math.cos(m)*v*1.1,_=285+Math.sin(m)*v*1.05,M=m+(e()-.5)*.68,x=54+e()*46,T=x*(.29+e()*.1),S=a[d===0?Math.floor(e()*2):2+Math.floor(e()*3)],b=Math.round((.54+e()*.2)*255);u(p,_,M,x,T,S,b)}}const l=Cu(s,512,512,18,34,16);for(let d=0;d<l.length;d++)l[d]=Lt(.18,.52,l[d]);return{map:tn(n,{colorSpace:ne,wrapS:Jt,wrapT:Jt,anisotropy:i}),alphaMap:Ru(l,512,512,{wrapS:Jt,wrapT:Jt,anisotropy:i}),roughnessMap:tn(o,{colorSpace:ye,wrapS:Jt,wrapT:Jt,anisotropy:i})}}function qg(i){const t=i&&i.capabilities&&typeof i.capabilities.getMaxAnisotropy=="function"?Math.min(8,i.capabilities.getMaxAnisotropy()):8;pr=t;const e=Pg(me(104729));return{asphalt:Dg(t,e),blockWall:Ig(t,e),mortar_warm:Bo([144,136,124],21001,t,e),mortar_gray:Bo([120,123,128],21002,t,e),mortar_ochre:Bo([140,126,103],21003,t,e),mortar_sage:Bo([113,121,114],21004,t,e),wood_dark:Dl(!1,31001,t,e),wood_fence:Dl(!0,31002,t,e),kawara:Ng(t,e),galvanized:Ug(t,e),concrete_gutter:Fg(t,e),metal_grate:Bg(t,e),concrete_pole:Og(t,e),manhole:kg(t,e),window_lit:zg(t,e),window_dark:Hg(t),lattice_door_lit:Gg(t,e),ac_grille:Vg(t,e),pine_needles:Wg(t),broadleaf:Xg(t)}}function Yg(i="三丁目 14-8"){const{canvas:n,ctx:s}=Ve(256,512);let o=5381;for(let v=0;v<i.length;v++)o=(o<<5)+o+i.charCodeAt(v)|0;const r=me(o>>>0),a=(o&1)===0,c=s.createLinearGradient(0,0,256,512);a?(c.addColorStop(0,"#185942"),c.addColorStop(.55,"#144c38"),c.addColorStop(1,"#0f3c2c")):(c.addColorStop(0,"#184b7a"),c.addColorStop(.55,"#143f69"),c.addColorStop(1,"#0f3154")),s.fillStyle=c,s.fillRect(0,0,256,512),s.strokeStyle="#ece9df",s.lineWidth=7,s.beginPath(),s.roundRect(16,16,224,480,12),s.stroke();const u=String(i).trim().split(/\s+/),l=u[0]||"",d=u.slice(1).join(" ");s.fillStyle="#f2efe6",s.textAlign="center",s.textBaseline="middle";const f='"Hiragino Kaku Gothic ProN", "Yu Gothic", "Meiryo", "Noto Sans JP", sans-serif';if(d){const v=Array.from(l),m=64,p=290,_=Gt(Math.floor((p-m)/Math.max(1,v.length)*.82),34,62);s.font=`700 ${_}px ${f}`;const M=(p-m)/Math.max(1,v.length);for(let T=0;T<v.length;T++){const S=m+M*(T+.5);s.fillStyle="rgba(0,0,0,0.28)",s.fillText(v[T],256*.5+2,S+2),s.fillStyle="#f2efe6",s.fillText(v[T],256*.5,S)}s.fillStyle="rgba(236, 233, 223, 0.72)",s.fillRect(48,308,160,4);const x=d.split(/[-ー−]/);x.length===2?(s.font=`800 64px ${f}`,s.fillText(x[0],256*.5,360),s.fillRect(256*.5-24,396,48,6),s.fillText(x[1],256*.5,438)):(s.font=`800 54px ${f}`,s.fillText(d,256*.5,396))}else{const v=Array.from(l),m=Gt(Math.floor(380/Math.max(1,v.length)*.8),32,60);s.font=`700 ${m}px ${f}`;const p=360/Math.max(1,v.length);for(let _=0;_<v.length;_++)s.fillText(v[_],256*.5,76+p*(_+.5))}const h=s.createLinearGradient(0,0,0,512);h.addColorStop(0,"rgba(30, 26, 20, 0.28)"),h.addColorStop(.22,"rgba(30, 26, 20, 0.05)"),h.addColorStop(.85,"rgba(24, 22, 18, 0.04)"),h.addColorStop(1,"rgba(24, 22, 18, 0.34)"),s.fillStyle=h,s.fillRect(0,0,256,512);const g=[[10,10,22],[246,14,18],[12,502,26],[244,500,24],[256*.5,28,12],[256*.5,484,13]];for(const[v,m,p]of g)for(let _=0;_<6;_++){const M=v+(r()-.5)*p,x=m+(r()-.5)*p,T=3+r()*(p*.45);s.fillStyle=_%2===0?"rgba(92, 43, 21, 0.82)":"rgba(54, 26, 15, 0.88)",s.beginPath(),s.ellipse(M,x,T,T*(.6+r()*.7),r()*Math.PI,0,Math.PI*2),s.fill()}for(const[v,m]of[[256*.5,34],[256*.5,478]])s.fillStyle="#291c14",s.beginPath(),s.arc(v,m,8.5,0,Math.PI*2),s.fill(),s.fillStyle="#6c5a4b",s.beginPath(),s.arc(v,m,6,0,Math.PI*2),s.fill(),s.strokeStyle="#1f1610",s.lineWidth=2,s.beginPath(),s.moveTo(v-4,m-1),s.lineTo(v+4,m+1),s.stroke();return tn(n,{colorSpace:ne,wrapS:Jt,wrapT:Jt,anisotropy:pr})}function $g(i="佐藤"){const{canvas:n,ctx:s}=Ve(128,256);let o=2166136261;for(let v=0;v<i.length;v++)o^=i.charCodeAt(v),o=Math.imul(o,16777619);const r=me(o>>>0),a=s.createLinearGradient(0,0,128,256);a.addColorStop(0,"#a6804f"),a.addColorStop(.45,"#b68f5c"),a.addColorStop(1,"#8f6b3e"),s.fillStyle=a,s.fillRect(0,0,128,256);for(let v=2;v<126;v+=2){const m=.04+r()*.09;s.strokeStyle=r()>.45?`rgba(74, 48, 22, ${m.toFixed(3)})`:`rgba(218, 186, 138, ${m.toFixed(3)})`,s.lineWidth=1+r()*1.2,s.beginPath(),s.moveTo(v,0),s.bezierCurveTo(v+(r()-.5)*4,256*.33,v+(r()-.5)*4,256*.66,v+(r()-.5)*3,256),s.stroke()}s.strokeStyle="rgba(42, 26, 12, 0.55)",s.lineWidth=6,s.strokeRect(3,3,122,250),s.strokeStyle="rgba(232, 206, 168, 0.25)",s.lineWidth=2,s.strokeRect(7,7,114,242);const c=s.createLinearGradient(0,0,0,256);c.addColorStop(0,"rgba(35, 22, 10, 0.30)"),c.addColorStop(.25,"rgba(35, 22, 10, 0.0)"),c.addColorStop(.85,"rgba(35, 22, 10, 0.0)"),c.addColorStop(1,"rgba(35, 22, 10, 0.22)"),s.fillStyle=c,s.fillRect(0,0,128,256);const u=Array.from(String(i).trim()||"佐藤"),l=34,f=256-l-30,h=Gt(Math.floor(f/Math.max(1,u.length)*.78),26,54);s.fillStyle="#18130f",s.textAlign="center",s.textBaseline="middle",s.font=`700 ${h}px "Yu Mincho", "Hiragino Mincho ProN", "MS PMincho", "Noto Serif JP", serif`;const g=f/Math.max(1,u.length);for(let v=0;v<u.length;v++)s.fillText(u[v],128*.5,l+g*(v+.5));for(const v of[15,241])s.fillStyle="#4a3a26",s.beginPath(),s.arc(128*.5,v,3,0,Math.PI*2),s.fill();return tn(n,{colorSpace:ne,wrapS:Jt,wrapT:Jt,anisotropy:pr})}const Il=`
varying vec3 vLocalDir;

void main() {
  vLocalDir = position;
  vec4 mvPosition = modelViewMatrix * vec4( position, 1.0 );
  gl_Position = projectionMatrix * mvPosition;
}
`,Zg=`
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
`,Kg=`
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
`;function Jg(){const i=new Ns(280,48,32),t={uTime:{value:0},uSunDir:{value:nn.SUN_DIR.clone().normalize()}},e=new ln({name:"TwilightVolumetricSky",uniforms:t,vertexShader:Il,fragmentShader:Zg,side:dn,depthWrite:!1,fog:!1,toneMapped:!1}),n=new it(i,e);n.name="SkyDome",n.frustumCulled=!1,n.renderOrder=-10;let s=null,o=null,r=!1;function a(d){r||(t.uTime.value=d)}function c(d){s||(s=new nr(512,{type:Tn,generateMipmaps:!1,minFilter:Oe,magFilter:Oe,colorSpace:zn}));const f=new ir,h=new it(i,e);h.frustumCulled=!1,f.add(h);const g=d.getRenderTarget(),v=d.xr.enabled,m=d.toneMapping,p=d.clippingPlanes,_=d.shadowMap.autoUpdate;try{d.xr.enabled=!1,d.toneMapping=Dn,d.clippingPlanes=[],d.shadowMap.autoUpdate=!1,new er(.5,400,s).update(d,f)}finally{f.remove(h),d.shadowMap.autoUpdate=_,d.clippingPlanes=p,d.toneMapping=m,d.xr.enabled=v,d.setRenderTarget(g)}o?o.uniforms.uSkyCube.value=s.texture:o=new ln({name:"TwilightBakedVRSky",uniforms:{uSkyCube:{value:s.texture},uDirectOutput:{value:1}},vertexShader:Il,fragmentShader:Kg,side:dn,depthWrite:!1,fog:!1,toneMapped:!0})}function u(d,f,h=!0){d?(f&&!o&&c(f),o&&(o.uniforms.uDirectOutput.value=h?1:0,o.toneMapped=!!h,n.material=o,r=!0)):(n.material=e,r=!1)}function l(d,f){const h=new nr(128,{type:Tn,generateMipmaps:!0,minFilter:fi,magFilter:Oe,colorSpace:zn}),g=new ir,v=new it(i,e);v.frustumCulled=!1,g.add(v),new er(.5,400,h).update(d,g),f.compileCubemapShader();const _=f.fromCubemap(h.texture).texture;return g.remove(v),{envMap:_,cubeRenderTarget:h}}return{mesh:n,uniforms:t,update:a,setVRMode:u,buildEnvMap:l}}class Nl{static fromCubeTexture(t){let e=0;const n=new C,s=new C,o=new Kt,r=[0,0,0,0,0,0,0,0,0],a=new Js,c=a.coefficients;for(let l=0;l<6;l++){const d=t.image[l],f=d.width,h=d.height,g=document.createElement("canvas");g.width=f,g.height=h;const v=g.getContext("2d");v.drawImage(d,0,0,f,h);const m=v.getImageData(0,0,f,h),p=m.data,_=m.width,M=2/_;for(let x=0,T=p.length;x<T;x+=4){o.setRGB(p[x]/255,p[x+1]/255,p[x+2]/255),Ul(o,t.colorSpace);const S=x/4,b=-1+(S%_+.5)*M,R=1-(Math.floor(S/_)+.5)*M;switch(l){case 0:n.set(-1,R,-b);break;case 1:n.set(1,R,b);break;case 2:n.set(-b,1,-R);break;case 3:n.set(-b,-1,R);break;case 4:n.set(-b,R,1);break;case 5:n.set(b,R,-1);break}const E=n.lengthSq(),y=4/(Math.sqrt(E)*E);e+=y,s.copy(n).normalize(),Js.getBasisAt(s,r);for(let w=0;w<9;w++)c[w].x+=r[w]*o.r*y,c[w].y+=r[w]*o.g*y,c[w].z+=r[w]*o.b*y}}const u=4*Math.PI/e;for(let l=0;l<9;l++)c[l].x*=u,c[l].y*=u,c[l].z*=u;return new Va(a)}static async fromCubeRenderTarget(t,e){const n=t.coordinateSystem===ti?-1:1;let s=0;const o=new C,r=new C,a=new Kt,c=[0,0,0,0,0,0,0,0,0],u=new Js,l=u.coefficients,d=e.texture.type,f=e.width;let h;t.isWebGLRenderer&&(d===Tn?h=new Uint16Array(f*f*4):h=new Uint8Array(f*f*4));for(let v=0;v<6;v++){t.isWebGLRenderer?await t.readRenderTargetPixelsAsync(e,0,0,f,f,h,v):h=await t.readRenderTargetPixelsAsync(e,0,0,f,f,0,v);const m=2/f;for(let p=0,_=h.length;p<_;p+=4){let M,x,T;d===Tn?(M=Nr.fromHalfFloat(h[p]),x=Nr.fromHalfFloat(h[p+1]),T=Nr.fromHalfFloat(h[p+2])):(M=h[p]/255,x=h[p+1]/255,T=h[p+2]/255),a.setRGB(M,x,T),Ul(a,e.texture.colorSpace);const S=p/4,b=(1-(S%f+.5)*m)*n,R=1-(Math.floor(S/f)+.5)*m;switch(v){case 0:o.set(-1*n,R,b*n);break;case 1:o.set(1*n,R,-b*n);break;case 2:o.set(b,1,-R);break;case 3:o.set(b,-1,R);break;case 4:o.set(b,R,1);break;case 5:o.set(-b,R,-1);break}const E=o.lengthSq(),y=4/(Math.sqrt(E)*E);s+=y,r.copy(o).normalize(),Js.getBasisAt(r,c);for(let w=0;w<9;w++)l[w].x+=c[w]*a.r*y,l[w].y+=c[w]*a.g*y,l[w].z+=c[w]*a.b*y}}const g=4*Math.PI/s;for(let v=0;v<9;v++)l[v].x*=g,l[v].y*=g,l[v].z*=g;return new Va(u)}}function Ul(i,t){switch(t){case ne:i.convertSRGBToLinear();break;case zn:case ye:break;default:console.warn("WARNING: LightProbeGenerator convertColorToLinear() encountered an unsupported color space.");break}return i}const jt={S_MIN:-10,S_MAX:84,WALK_S_MIN:1.5,WALK_S_MAX:48,ASPHALT_HALF_WIDTH:1.75,GUTTER_INNER:1.75,GUTTER_OUTER:2.17,WALL_LINE:2.22,WALK_HALF_WIDTH:1.88,CROWN_HEIGHT:.032,GUTTER_TOP_Y:.012,LOT_GROUND_Y:.055,CAR_S:41.5,CAR_U:.12};function Lu(i){if(i<=8)return 0;const t=i-8;return .00142*Math.pow(t,2.14)}function Du(i){if(i<=8)return 0;const t=i-8;return .00142*2.14*Math.pow(t,1.14)}function Ln(i,t){const e=Math.abs(t),n=.006*Math.sin(i*.17);if(e<=jt.ASPHALT_HALF_WIDTH){const o=e/jt.ASPHALT_HALF_WIDTH,r=jt.CROWN_HEIGHT*(1-o*o);return Math.max(0,r+n*(1-o*.6))}if(e<=jt.GUTTER_OUTER)return un(jt.GUTTER_INNER,jt.GUTTER_INNER+.04,e)*jt.GUTTER_TOP_Y;const s=un(jt.GUTTER_OUTER,jt.WALL_LINE+.08,e);return jt.GUTTER_TOP_Y+s*(jt.LOT_GROUND_Y-jt.GUTTER_TOP_Y)}function Pe(i){const t=Lu(i),e=-i,n=Du(i),s=-1,o=Math.hypot(n,s),r=n/o,a=s/o,c=-a,u=r,l=Math.atan2(r,a);return{s:i,center:new C(t,Ln(i,0),e),tangent:new C(r,0,a),right:new C(c,0,u),yaw:l}}function ie(i,t,e=0,n=!0){const s=Pe(i),o=n?Ln(i,t):0;return new C(s.center.x+s.right.x*t,o+e,s.center.z+s.right.z*t)}function Wi(i,t){let e=-t;for(let a=0;a<3;a++){const c=Lu(e),u=Du(e),l=i-c,d=t+e,f=l*u-d,h=u*u+1;e+=f/h}const n=Pe(e),s=i-n.center.x,o=t-n.center.z,r=s*n.right.x+o*n.right.z;return{s:e,u:r,frame:n}}function jr(i,t=[],e=.34){const{s:n,u:s,frame:o}=Wi(i.x,i.z),r=Gt(n,jt.WALK_S_MIN,jt.WALK_S_MAX),a=jt.WALK_HALF_WIDTH-e*.5,c=Gt(s,-a,a);if(r!==n||c!==s){const u=ie(r,c,0,!0);i.x=u.x,i.z=u.z}for(let u=0;u<t.length;u++){const l=t[u],d=l.minX-e,f=l.maxX+e,h=l.minZ-e,g=l.maxZ+e;if(i.x>d&&i.x<f&&i.z>h&&i.z<g){const v=i.x-d,m=f-i.x,p=i.z-h,_=g-i.z,M=Math.min(v,m,p,_);M===v?i.x=d:M===m?i.x=f:M===p?i.z=h:i.z=g}}return{s:r,u:c,frame:o}}function jg(i,t,e=[],n=.34){const{s,u:o,frame:r}=Wi(i.x,i.z),a=Gt(s,-4,56);let c;t>=6.3?c=5.6:t>=1.65?c=2.35:c=jt.WALK_HALF_WIDTH-n*.5;const u=Gt(o,-c,c);if(a!==s||u!==o){const f=ie(a,u,0,!0);i.x=f.x,i.z=f.z}if(t<1.62)for(let f=0;f<e.length;f++){const h=e[f],g=h.minX-n,v=h.maxX+n,m=h.minZ-n,p=h.maxZ+n;if(i.x>g&&i.x<v&&i.z>m&&i.z<p){const _=i.x-g,M=v-i.x,x=i.z-m,T=p-i.z,S=Math.min(_,M,x,T);S===_?i.x=g:S===M?i.x=v:S===x?i.z=m:i.z=p}}let l=Ln(a,u);return Math.abs(a-jt.CAR_S)<1.85&&Math.abs(u-jt.CAR_U)<.85&&t>=1.48&&(l=Math.max(l,1.68)),{s:a,u,frame:r,supportY:l}}const $n=[{id:"L0",side:-1,sStart:-8,sEnd:1.2,setback:.7,stories:2,wallStyle:"mortar_warm",lowerStyle:"wood_dark",roofStyle:"gable_parallel",fenceStyle:"block",fenceHeight:1.48,gateS:-2,hasLitGenkan:!1,litUpperWindow:!0,hasBalcony:!1,hasACGround:!0,hasACEave:!1,treePocket:null},{id:"L1",side:-1,sStart:2,sEnd:10.6,setback:.85,stories:2,wallStyle:"mortar_gray",lowerStyle:"mortar_gray",roofStyle:"gable_parallel",fenceStyle:"block",fenceHeight:1.52,gateS:7.4,hasLitGenkan:!0,litUpperWindow:!1,hasBalcony:!1,hasACGround:!1,hasACEave:!0,treePocket:{s:10.2,kind:"shrub"}},{id:"L2",side:-1,sStart:11.4,sEnd:20.8,setback:1.65,stories:2,wallStyle:"wood_dark",lowerStyle:"wood_dark",roofStyle:"hip",fenceStyle:"block",fenceHeight:1.46,gateS:12.6,hasLitGenkan:!0,litUpperWindow:!0,hasBalcony:!0,hasACGround:!0,hasACEave:!1,treePocket:{s:15.8,kind:"hero_pine",leanOver:1.35}},{id:"L3",side:-1,sStart:21.8,sEnd:30.2,setback:1.15,stories:2,wallStyle:"mortar_ochre",lowerStyle:"wood_dark",roofStyle:"gable_front",fenceStyle:"wood_tiled",fenceHeight:1.58,gateS:24.4,hasLitGenkan:!1,litUpperWindow:!0,hasBalcony:!0,hasACGround:!0,hasACEave:!1,treePocket:{s:22.8,kind:"broadleaf",leanOver:1.15}},{id:"L4",side:-1,sStart:31.1,sEnd:39.8,setback:.78,stories:2,wallStyle:"mortar_sage",lowerStyle:"mortar_sage",roofStyle:"gable_parallel",fenceStyle:"block",fenceHeight:1.42,gateS:35.8,hasLitGenkan:!0,litUpperWindow:!1,hasBalcony:!0,hasACGround:!0,hasACEave:!0,treePocket:null},{id:"L5",side:-1,sStart:40.7,sEnd:49.5,setback:1,stories:2,wallStyle:"mortar_warm",lowerStyle:"wood_dark",roofStyle:"hip",fenceStyle:"block",fenceHeight:1.38,gateS:44.5,hasLitGenkan:!0,litUpperWindow:!0,hasBalcony:!1,hasACGround:!0,hasACEave:!1,treePocket:{s:47.6,kind:"broadleaf",leanOver:1.1}},{id:"L6",side:-1,sStart:50.4,sEnd:59.8,setback:.85,stories:2,wallStyle:"mortar_gray",lowerStyle:"galvanized",roofStyle:"gable_parallel",fenceStyle:"block",fenceHeight:1.45,gateS:54,hasLitGenkan:!1,litUpperWindow:!0,hasBalcony:!0,hasACGround:!1,hasACEave:!1,treePocket:null},{id:"L7",side:-1,sStart:60.6,sEnd:71,setback:.9,stories:2,wallStyle:"mortar_ochre",lowerStyle:"wood_dark",roofStyle:"hip",fenceStyle:"wood_tiled",fenceHeight:1.5,gateS:65,hasLitGenkan:!0,litUpperWindow:!0,hasBalcony:!1,hasACGround:!1,hasACEave:!1,treePocket:{s:62.5,kind:"hero_pine",leanOver:1}},{id:"R0",side:1,sStart:-8,sEnd:1.4,setback:.65,stories:2,wallStyle:"mortar_gray",lowerStyle:"wood_dark",roofStyle:"gable_front",fenceStyle:"block",fenceHeight:1.42,gateS:-3.2,hasLitGenkan:!1,litUpperWindow:!1,hasBalcony:!1,hasACGround:!0,hasACEave:!1,treePocket:null},{id:"R1",side:1,sStart:2.3,sEnd:11.2,setback:.72,stories:2,wallStyle:"wood_dark",lowerStyle:"wood_dark",roofStyle:"gable_front",fenceStyle:"block",fenceHeight:1.32,gateS:8.6,hasLitGenkan:!0,litUpperWindow:!1,hasBalcony:!1,hasACGround:!0,hasACEave:!0,treePocket:null},{id:"R2",side:1,sStart:12.1,sEnd:21.6,setback:1.75,stories:2,wallStyle:"mortar_warm",lowerStyle:"mortar_warm",roofStyle:"gable_front",fenceStyle:"block",fenceHeight:1.44,gateS:19.6,hasLitGenkan:!1,litUpperWindow:!0,hasBalcony:!0,hasACGround:!0,hasACEave:!1,treePocket:{s:15.2,kind:"hero_pine",leanOver:1.45}},{id:"R3",side:1,sStart:22.5,sEnd:31.4,setback:.92,stories:2,wallStyle:"mortar_sage",lowerStyle:"wood_dark",roofStyle:"gable_parallel",fenceStyle:"wood_tiled",fenceHeight:1.54,gateS:26.2,hasLitGenkan:!0,litUpperWindow:!0,hasBalcony:!0,hasACGround:!0,hasACEave:!1,treePocket:{s:29.8,kind:"broadleaf",leanOver:1.2}},{id:"R4",side:1,sStart:32.3,sEnd:41,setback:.88,stories:2,wallStyle:"mortar_gray",lowerStyle:"mortar_gray",roofStyle:"hip",fenceStyle:"block",fenceHeight:1.4,gateS:36.4,hasLitGenkan:!0,litUpperWindow:!1,hasBalcony:!1,hasACGround:!0,hasACEave:!0,treePocket:null},{id:"R5",side:1,sStart:41.9,sEnd:51,setback:1.05,stories:2,wallStyle:"wood_dark",lowerStyle:"wood_dark",roofStyle:"gable_parallel",fenceStyle:"block",fenceHeight:1.48,gateS:46.2,hasLitGenkan:!1,litUpperWindow:!0,hasBalcony:!0,hasACGround:!0,hasACEave:!1,treePocket:{s:43.4,kind:"broadleaf",leanOver:1.05}},{id:"R6",side:1,sStart:51.9,sEnd:61.5,setback:.9,stories:2,wallStyle:"mortar_ochre",lowerStyle:"mortar_ochre",roofStyle:"gable_front",fenceStyle:"block",fenceHeight:1.44,gateS:56.5,hasLitGenkan:!0,litUpperWindow:!0,hasBalcony:!1,hasACGround:!1,hasACEave:!1,treePocket:null},{id:"R7",side:1,sStart:62.3,sEnd:73,setback:.85,stories:2,wallStyle:"mortar_warm",lowerStyle:"wood_dark",roofStyle:"hip",fenceStyle:"block",fenceHeight:1.45,gateS:67.5,hasLitGenkan:!1,litUpperWindow:!0,hasBalcony:!1,hasACGround:!1,hasACEave:!1,treePocket:null}],Iu=[{s:-4.5,side:1,u:2.02,hasLamp:!1,hasTransformer:!1,hasGuyWire:!1},{s:16.8,side:-1,u:-2,hasLamp:!0,hasTransformer:!0,hasGuyWire:!1},{s:33.8,side:-1,u:-2.02,hasLamp:!0,hasTransformer:!1,hasGuyWire:!1},{s:49.5,side:1,u:2.02,hasLamp:!0,hasTransformer:!0,hasGuyWire:!0},{s:66.5,side:-1,u:-2.02,hasLamp:!0,hasTransformer:!1,hasGuyWire:!1}],Oo=4,Fl=new WeakSet;function vs(i,t,e={}){if(!i||!i.isMeshStandardMaterial&&!i.isMeshPhysicalMaterial||Fl.has(i))return i;Fl.add(i);const n=e.capillaryWet===!1?0:1,s=e.skyOcclusion===!1?0:1,o=e.bounceStrength??1,r=e.wetHeight??.3,c=Object.prototype.hasOwnProperty.call(i,"customProgramCacheKey")&&typeof i.customProgramCacheKey=="function"?i.customProgramCacheKey.bind(i):null;i.customProgramCacheKey=()=>{const d=c?c():"";return d?`${d}|alley_gi_v1`:"alley_gi_v1"};const l=Object.prototype.hasOwnProperty.call(i,"onBeforeCompile")&&typeof i.onBeforeCompile=="function"?i.onBeforeCompile.bind(i):null;return i.onBeforeCompile=(d,f)=>{l&&l(d,f),d.uniforms.uGiBouncePos=t.uGiBouncePos,d.uniforms.uGiBounceCol=t.uGiBounceCol,d.uniforms.uGiSkyBounce=t.uGiSkyBounce,d.uniforms.uGiTime=t.uGiTime,d.uniforms.uGiCapillaryWet={value:n},d.uniforms.uGiSkyOcclusion={value:s},d.uniforms.uGiBounceStrength={value:o},d.uniforms.uGiWetHeight={value:r};const h=`varying vec3 vGiWorldPos;
`;d.vertexShader.includes("#include <clipping_planes_pars_vertex>")?d.vertexShader=d.vertexShader.replace("#include <clipping_planes_pars_vertex>",`#include <clipping_planes_pars_vertex>
${h}`):d.vertexShader=d.vertexShader.replace("void main()",`${h}void main()`);const g=`
vec4 giLocalPos = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
  giLocalPos = batchingMatrix * giLocalPos;
#endif
#ifdef USE_INSTANCING
  giLocalPos = instanceMatrix * giLocalPos;
#endif
vec4 giWorldPos4 = modelMatrix * giLocalPos;
vGiWorldPos = giWorldPos4.xyz;
`;d.vertexShader.includes("#include <worldpos_vertex>")?d.vertexShader=d.vertexShader.replace("#include <worldpos_vertex>",`#include <worldpos_vertex>
${g}`):d.vertexShader=d.vertexShader.replace("#include <project_vertex>",`#include <project_vertex>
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
`;d.fragmentShader.includes("#include <clipping_planes_pars_fragment>")?d.fragmentShader=d.fragmentShader.replace("#include <clipping_planes_pars_fragment>",`#include <clipping_planes_pars_fragment>
${v}`):d.fragmentShader=d.fragmentShader.replace("void main()",`${v}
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
`;d.fragmentShader.includes("#include <roughnessmap_fragment>")?d.fragmentShader=d.fragmentShader.replace("#include <roughnessmap_fragment>",`#include <roughnessmap_fragment>
${m}`):d.fragmentShader=d.fragmentShader.replace("#include <lights_physical_fragment>",`${m}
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
`;d.fragmentShader=d.fragmentShader.replace("#include <lights_fragment_end>",`#include <lights_fragment_end>
${p}`)},i.needsUpdate=!0,i}function Qg(i){const t=i.sh;t.coefficients[0].set(.19,.24,.4),t.coefficients[1].set(.14,.19,.36),t.coefficients[2].set(-.14,-.07,-.04),t.coefficients[3].set(-.03,-.02,.01),t.coefficients[4].set(0,0,0),t.coefficients[5].set(-.015,-.01,.01),t.coefficients[6].set(.025,.035,.075),t.coefficients[7].set(.03,.015,.01),t.coefficients[8].set(-.015,-.01,.02)}function t1(){const t=document.createElement("canvas");t.width=128,t.height=128;const e=t.getContext("2d"),n=128*.5,s=e.createRadialGradient(n,n,0,n,n,n);s.addColorStop(0,"rgba(255, 255, 255, 1.0)"),s.addColorStop(.16,"rgba(255, 240, 220, 0.68)"),s.addColorStop(.42,"rgba(255, 210, 175, 0.20)"),s.addColorStop(.72,"rgba(255, 185, 145, 0.04)"),s.addColorStop(1,"rgba(255, 180, 140, 0.0)"),e.fillStyle=s,e.fillRect(0,0,128,128);const o=new Ye(t);return o.colorSpace=ne,o.needsUpdate=!0,o}function e1(i,t,e,n){t.shadowMap.enabled=!0,t.shadowMap.type=Ka,t.extensions.get("EXT_color_buffer_float"),t.extensions.get("EXT_color_buffer_half_float");const s={uGiBouncePos:{value:Array.from({length:Oo},()=>new be(0,-100,0,0))},uGiBounceCol:{value:Array.from({length:Oo},()=>new be(0,0,0,0))},uGiSkyBounce:{value:new Kt(2833768)},uGiTime:{value:0}},o=new Xa(t),{envMap:r,cubeRenderTarget:a}=e.buildEnvMap(t,o);o.dispose(),i.environment=r,i.environmentIntensity=.72;const c=new Va;c.name="AlleyTwilightLightProbe",c.intensity=.62,Qg(c),i.add(c);let u=!1;t.capabilities.textureTypeReadable(Tn)&&Nl.fromCubeRenderTarget(t,a).then(S=>{if(!u)c.sh.copy(S.sh);else for(let b=0;b<9;b++)c.sh.coefficients[b].lerp(S.sh.coefficients[b],.35)}).catch(()=>{});const l=new C(nn.SUN_DIR.x,.36,nn.SUN_DIR.z).normalize(),d=new Hf(16754294,.52);d.name="TwilightSunRimLight",d.target.position.set(2.2,0,-28),d.position.copy(d.target.position).addScaledVector(l,68),d.castShadow=!0,d.shadow.mapSize.set(1024,1024),d.shadow.bias=-6e-4,d.shadow.normalBias=.025,d.shadow.camera.near=6,d.shadow.camera.far=135,d.shadow.camera.left=-24,d.shadow.camera.right=24,d.shadow.camera.top=20,d.shadow.camera.bottom=-16,d.shadow.camera.updateProjectionMatrix(),i.add(d),i.add(d.target);const f=new Ff(5403832,2499368,.42);f.name="TwilightHemisphereFill",i.add(f);const h=t1(),g=new ue;g.name="AlleyAnchorLights",i.add(g);const v=[],m=new Kt;function p(){for(v.length=0;g.children.length>0;){const S=g.children[0];g.remove(S),S.material&&S.material.dispose()}for(let S=0;S<Oo;S++)s.uGiBouncePos.value[S].set(0,-100,0,0),s.uGiBounceCol.value[S].set(0,0,0,0)}function _(S,b,R,E){const y=new xu({map:h,color:b,transparent:!0,opacity:E,blending:Jo,depthWrite:!1,fog:!1,toneMapped:!1}),w=new gf(y);w.position.copy(S),w.scale.set(R,R,1),g.add(w),v.push({sprite:w,baseScale:R,baseOpacity:E,phase:S.z*.73+S.x*1.1})}function M(){p();const S=n?.lightAnchors??[];if(S.length===0)return;const b=[],R=[],E=[];for(let F=0;F<S.length;F++){const X=S[F];!X||!X.position||(X.type==="streetlamp"?b.push(X):X.type==="headlight"?R.push(X):E.push(X))}b.sort((F,X)=>X.position.z-F.position.z);const y=16756306,w=16751938,I=16773330,L=1;for(let F=0;F<b.length;F++){const X=b[F],W=y,tt=(X.intensity??12)*1.55,K=Math.max(X.distance??18,20);if(F<L){const st=new il(W,tt,K,1.55);st.position.copy(X.position),g.add(st)}_(X.position,W,1.55,.42)}if(R.length>0){const F=new C,X=new C;for(let tt=0;tt<R.length;tt++){const K=R[tt];F.add(K.position),X.add(K.direction?K.direction:new C(-.08,-.09,1)),_(K.position,I,1.55,.5)}F.divideScalar(R.length),X.normalize();const W=new Of(I,92,44,Math.PI*.26,.65,1.32);W.position.copy(F),W.target.position.copy(F).addScaledVector(X,15),W.castShadow=!0,W.shadow.mapSize.set(512,512),W.shadow.bias=-8e-4,W.shadow.normalBias=.02,W.shadow.camera.near=.5,W.shadow.camera.far=44,g.add(W),g.add(W.target)}const k=new C(0,1.56,-9);E.sort((F,X)=>{const W=(F.type==="porch"?-14:0)+(F.position.y<3?-8:6)+F.position.distanceTo(k),tt=(X.type==="porch"?-14:0)+(X.position.y<3?-8:6)+X.position.distanceTo(k);return W-tt});const q=1;for(let F=0;F<E.length;F++){const X=E[F],W=X.type==="porch",tt=w;if(F<q){const K=(X.intensity??3.2)*2.25,st=9.5,A=new il(tt,K,st,1.75);A.position.copy(X.position),g.add(A)}W&&_(X.position,tt,.78,.3)}const H=[...b.slice(0,2).map(F=>({a:F,weight:100-Math.abs(F.position.z+18)*.5,isHeadlight:!1})),...R.length>0?[{a:R[0],weight:92,isHeadlight:!0}]:[],...E.slice(0,2).map(F=>({a:F,weight:(F.type==="porch"?88:40)-Math.abs(F.position.z+9)*.8,isHeadlight:!1}))];H.sort((F,X)=>X.weight-F.weight);const G=Math.min(Oo,H.length);for(let F=0;F<G;F++){const{a:X,isHeadlight:W}=H[F],tt=W?I:X.type==="streetlamp"?y:w;m.setHex(tt);let K=X.position.x,st=X.position.z,A=10,O=.52;if(W){const $=X.direction?X.direction:new C(-.08,-.1,1);K+=$.x*6,st+=$.z*6,A=15,O=.68}else X.type==="streetlamp"?(A=13,O=.62):X.type==="porch"&&(K*=.85,A=9,O=.52);s.uGiBouncePos.value[F].set(K,.05,st,1/(A*A)),s.uGiBounceCol.value[F].set(m.r,m.g,m.b,O)}}function x(){const S=new nr(64,{type:Tn,generateMipmaps:!1,minFilter:Oe,magFilter:Oe,colorSpace:zn}),b=new er(.15,240,S),R=ie(14,0,1.6,!0);return b.position.copy(R),b.update(t,i),t.capabilities.textureTypeReadable(Tn)?Nl.fromCubeRenderTarget(t,S).then(E=>{u=!0;for(let y=0;y<9;y++)c.sh.coefficients[y].lerp(E.sh.coefficients[y],.45);return c}).catch(()=>c).finally(()=>{S.dispose()}):(S.dispose(),Promise.resolve(c))}function T(S){s.uGiTime.value=S;for(let b=0;b<v.length;b++){const R=v[b],E=1+.025*Math.sin(S*2.1+R.phase);R.sprite.scale.setScalar(R.baseScale*E),R.sprite.material.opacity=R.baseOpacity*(.96+.04*Math.cos(S*1.7+R.phase))}}return{envMap:r,giUniforms:s,lightProbe:c,populateAnchorLights:M,captureSceneGIProbe:x,update:T}}function n1(i,t={}){const e=t.planeY??nn.REFLECTION_PLANE_Y,n=t.scale??.55;let s=t.vrResolution??256,o=t.vrFrameInterval??3,r=1,a=!0;const c=new Nt;i.getDrawingBufferSize(c);const u=Math.max(2,Math.floor(c.x*n)),l=Math.max(2,Math.floor(c.y*n)),d=new ni(u,l,{type:Tn,format:En,minFilter:Oe,magFilter:Oe,depthBuffer:!0,generateMipmaps:!1,colorSpace:zn}),f=new _n,h=new Xt,g=new C,v=new C,m=new C,p=new C,_=new Xt,M=new ke(0,0,0,"YXZ"),x=new Ce,T=new Ce,S=new C(1e9,1e9,1e9),b=new Ce(0,0,0,1),R=new Ti(new C(0,1,0),-e+.02);let E=!1,y=0,w=!0;function I(H,G){if(E)return;const F=i.getPixelRatio(),X=Math.max(2,Math.floor(H*F*n)),W=Math.max(2,Math.floor(G*F*n));(X!==d.width||W!==d.height)&&d.setSize(X,W)}function L(H,G=window.innerWidth,F=window.innerHeight){E=!!H,y=0,w=!0,E?(d.width!==s||d.height!==s)&&d.setSize(s,s):I(G,F)}function k(H={}){typeof H.enabled=="boolean"&&(a=H.enabled),typeof H.vrResolution=="number"&&(s=Math.max(64,Math.floor(H.vrResolution)),E&&d.setSize(s,s)),typeof H.vrFrameInterval=="number"&&(o=Math.max(1,Math.floor(H.vrFrameInterval))),typeof H.desktopFrameInterval=="number"&&(r=Math.max(1,Math.floor(H.desktopFrameInterval))),y=0,w=!0}function q(H,G,F=[],X=null){if(!G||!a)return;const W=!!(i.xr&&i.xr.isPresenting);if(W&&X&&X.position&&X.quaternion?(g.copy(X.position),M.setFromQuaternion(X.quaternion,"YXZ"),M.x=Gt(M.x,-.52,.35),M.z=0,x.setFromEuler(M),T.copy(x),_.makeRotationFromQuaternion(x)):(G.updateMatrixWorld(),g.setFromMatrixPosition(G.matrixWorld),_.extractRotation(G.matrixWorld),T.setFromRotationMatrix(_)),g.y<=e)return;const tt=g.distanceToSquared(S)>15e-5,K=T.angleTo(b)>.0025,st=W?o:r;if(!w){if(!tt&&!K)return;if(st>1){const U=y%st===0;if(y+=1,!U)return}}w=!1,S.copy(g),b.copy(T),f.position.set(g.x,2*e-g.y,g.z),v.set(0,0,-1).applyMatrix4(_).add(g),m.set(v.x,2*e-v.y,v.z),p.set(0,1,0).applyMatrix4(_),p.y=-p.y,f.up.copy(p),f.lookAt(m),W?(f.fov=112,f.aspect=1,f.near=.08,f.far=340,f.zoom=1,f.updateProjectionMatrix()):(f.fov=G.fov,f.aspect=G.aspect,f.near=G.near,f.far=G.far,f.zoom=G.zoom,f.projectionMatrix.copy(G.projectionMatrix),f.projectionMatrixInverse.copy(G.projectionMatrixInverse)),f.updateMatrixWorld(),h.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),h.multiply(f.projectionMatrix),h.multiply(f.matrixWorldInverse);const A=Array.isArray(F)?F:[F],O=new Array(A.length);for(let U=0;U<A.length;U++){const dt=A[U];dt&&(O[U]=dt.visible,dt.visible=!1)}const $=i.getRenderTarget(),B=i.getActiveCubeFace(),V=i.getActiveMipmapLevel(),Z=i.xr.enabled,j=i.shadowMap.autoUpdate,St=i.clippingPlanes,mt=i.autoClear,ht=i.toneMapping;try{i.xr.enabled=!1,i.toneMapping=Dn,i.shadowMap.autoUpdate=!1,i.clippingPlanes=[R],i.setRenderTarget(d),i.state.buffers.depth.setMask(!0),i.autoClear=!0,i.clear(),i.render(H,f)}finally{for(let U=0;U<A.length;U++){const dt=A[U];dt&&(dt.visible=O[U])}i.toneMapping=ht,i.clippingPlanes=St,i.shadowMap.autoUpdate=j,i.xr.enabled=Z,i.autoClear=mt,i.setRenderTarget($,B,V)}}return{renderTarget:d,texture:d.texture,textureMatrix:h,planeY:e,update:q,setSize:I,setVRMode:L,setConfig:k}}const Zs=`
varying vec2 vUv;

void main() {
  vUv = uv;
  gl_Position = vec4( position.xy, 0.0, 1.0 );
}
`,i1=`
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
`,s1=`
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
`,o1=`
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
`,r1=`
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
`,a1=`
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
`;function c1(){const i=new xe,t=new Float32Array([-1,-1,0,3,-1,0,-1,3,0]),e=new Float32Array([0,0,2,0,0,2]);return i.setAttribute("position",new Le(t,3)),i.setAttribute("uv",new Le(e,2)),i}function Qr(i,t,e=0,n=!1){return new ni(Math.max(1,i),Math.max(1,t),{type:Tn,format:En,minFilter:Oe,magFilter:Oe,depthBuffer:n,resolveDepthBuffer:!1,generateMipmaps:!1,samples:e,colorSpace:zn})}function l1(i,t,e){i.extensions.get("EXT_color_buffer_float"),i.extensions.get("EXT_color_buffer_half_float"),i.toneMapping=Dn,i.outputColorSpace=ne;const n=0,s=new Nt;i.getDrawingBufferSize(s);let o=Math.max(2,s.x),r=Math.max(2,s.y);const a=Qr(o,r,n,!0),c=3,u=[],l=[];for(let X=0;X<c;X++){const W=1<<X+1,tt=Math.max(1,Math.floor(o/W)),K=Math.max(1,Math.floor(r/W));u.push(Qr(tt,K,0,!1)),X<c-1&&l.push(Qr(tt,K,0,!1))}const d=8,f=new ni(d,d,{type:ei,format:En,minFilter:Mn,magFilter:Mn,depthBuffer:!1,generateMipmaps:!1}),h=new Uint8Array(d*d*4),g=c1(),v=new xc(-1,1,1,-1,0,1),m=new ir,p=new it(g,null);p.frustumCulled=!1,m.add(p);const _={uExposure:{value:1.08},uBloomIntensity:{value:.24},uThreshold:{value:1.35},uKnee:{value:.65},uSpread:{value:1.05},uDistortion:{value:.032},uChroma:{value:.0014},uGrain:{value:.022},uVignette:{value:.24},uTime:{value:0}},M=new ln({name:"BloomPrefilter",vertexShader:Zs,fragmentShader:i1,uniforms:{tDiffuse:{value:a.texture},uTexelSize:{value:new Nt(1/o,1/r)},uThreshold:_.uThreshold,uKnee:_.uKnee},depthTest:!1,depthWrite:!1,toneMapped:!1,fog:!1}),x=new ln({name:"BloomDownsample",vertexShader:Zs,fragmentShader:s1,uniforms:{tDiffuse:{value:null},uTexelSize:{value:new Nt}},depthTest:!1,depthWrite:!1,toneMapped:!1,fog:!1}),T=new ln({name:"BloomUpsample",vertexShader:Zs,fragmentShader:o1,uniforms:{tLowMip:{value:null},tCurrMip:{value:null},uTexelSize:{value:new Nt},uSpread:_.uSpread},depthTest:!1,depthWrite:!1,toneMapped:!1,fog:!1}),S=new ln({name:"AutoExposureLogLum",vertexShader:Zs,fragmentShader:r1,uniforms:{tScene:{value:a.texture}},depthTest:!1,depthWrite:!1,toneMapped:!1,fog:!1}),b=new ln({name:"BodyCamAgXComposite",vertexShader:Zs,fragmentShader:a1,uniforms:{tScene:{value:a.texture},tBloom:{value:l[0].texture},uExposure:_.uExposure,uBloomIntensity:_.uBloomIntensity,uDistortion:_.uDistortion,uChroma:_.uChroma,uGrain:_.uGrain,uVignette:_.uVignette,uTime:_.uTime},depthTest:!1,depthWrite:!1,toneMapped:!1,fog:!1});let R=1.08,E=1.08,y=1,w=0,I=0;function L(X,W){p.material=X,i.setRenderTarget(W),i.render(m,v)}function k(X){L(S,f),i.readRenderTargetPixels(f,0,0,d,d,h);let W=0,tt=0,K=0;for(let st=0;st<d;st++){const A=(st+.5)/d-.5;for(let O=0;O<d;O++){const $=(O+.5)/d-.5,B=.25+1.35*Math.exp(-($*$+A*A)*5.2),V=(st*d+O)*4,St=(h[V]*256+h[V+1])/65535*11-7,mt=h[V+2]/255*4;W+=St*B,tt+=mt*B,K+=B}}if(K>.001){const st=W/K,A=tt/K,O=Math.pow(2,st),$=A*A,B=Math.max(.5*O+.5*$,.015),j=1.08*Math.pow(.09/B,.33)*y;E=Math.min(1.55,Math.max(.65,j)),X&&(R=E)}}function q(X,W){const tt=i.getPixelRatio();o=Math.max(2,Math.floor(X*tt)),r=Math.max(2,Math.floor(W*tt)),a.setSize(o,r);for(let K=0;K<c;K++){const st=1<<K+1,A=Math.max(1,Math.floor(o/st)),O=Math.max(1,Math.floor(r/st));u[K].setSize(A,O),K<c-1&&l[K].setSize(A,O)}}function H(X=.016,W){const tt=Math.min(Math.max(Number.isFinite(X)?X:.016,0),.1);W!==void 0&&Number.isFinite(W)?I=W:I+=tt,_.uTime.value=I;const K=i.autoClear,st=i.getRenderTarget();try{i.autoClear=!0,i.setRenderTarget(a),i.clear(),i.render(t,e),(w===0||w%30===1)&&k(w===0);const A=1-Math.exp(-1.8*tt);R+=(E-R)*A,_.uExposure.value=R,M.uniforms.uTexelSize.value.set(1/o,1/r),L(M,u[0]);for(let O=1;O<c;O++){const $=u[O-1];x.uniforms.tDiffuse.value=$.texture,x.uniforms.uTexelSize.value.set(1/$.width,1/$.height),L(x,u[O])}for(let O=c-2;O>=0;O--){const $=O===c-2?u[O+1]:l[O+1],B=u[O];T.uniforms.tLowMip.value=$.texture,T.uniforms.tCurrMip.value=B.texture,T.uniforms.uTexelSize.value.set(1/$.width,1/$.height),L(T,l[O])}L(b,null)}finally{i.autoClear=K,st!==null&&i.setRenderTarget(st)}w++}function G(){return R}function F(X){y=Math.max(.1,Number(X)||1)}return{render:H,setSize:q,getExposure:G,setExposureBias:F,uniforms:_}}function ii(i,t=!1){const e=i[0].index!==null,n=new Set(Object.keys(i[0].attributes)),s=new Set(Object.keys(i[0].morphAttributes)),o={},r={},a=i[0].morphTargetsRelative,c=new xe;let u=0;for(let l=0;l<i.length;++l){const d=i[l];let f=0;if(e!==(d.index!==null))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+l+". All geometries must have compatible attributes; make sure index attribute exists among all geometries, or in none of them."),null;for(const h in d.attributes){if(!n.has(h))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+l+'. All geometries must have compatible attributes; make sure "'+h+'" attribute exists among all geometries, or in none of them.'),null;o[h]===void 0&&(o[h]=[]),o[h].push(d.attributes[h]),f++}if(f!==n.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+l+". Make sure all geometries have the same number of attributes."),null;if(a!==d.morphTargetsRelative)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+l+". .morphTargetsRelative must be consistent throughout all geometries."),null;for(const h in d.morphAttributes){if(!s.has(h))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+l+".  .morphAttributes must be consistent throughout all geometries."),null;r[h]===void 0&&(r[h]=[]),r[h].push(d.morphAttributes[h])}if(t){let h;if(e)h=d.index.count;else if(d.attributes.position!==void 0)h=d.attributes.position.count;else return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+l+". The geometry must have either an index or a position attribute"),null;c.addGroup(u,h,l),u+=h}}if(e){let l=0;const d=[];for(let f=0;f<i.length;++f){const h=i[f].index;for(let g=0;g<h.count;++g)d.push(h.getX(g)+l);l+=i[f].attributes.position.count}c.setIndex(d)}for(const l in o){const d=Bl(o[l]);if(!d)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+l+" attribute."),null;c.setAttribute(l,d)}for(const l in r){const d=r[l][0].length;if(d===0)break;c.morphAttributes=c.morphAttributes||{},c.morphAttributes[l]=[];for(let f=0;f<d;++f){const h=[];for(let v=0;v<r[l].length;++v)h.push(r[l][v][f]);const g=Bl(h);if(!g)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+l+" morphAttribute."),null;c.morphAttributes[l].push(g)}}return c}function Bl(i){let t,e,n,s=-1,o=0;for(let u=0;u<i.length;++u){const l=i[u];if(t===void 0&&(t=l.array.constructor),t!==l.array.constructor)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.array must be of consistent array types across matching attributes."),null;if(e===void 0&&(e=l.itemSize),e!==l.itemSize)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.itemSize must be consistent across matching attributes."),null;if(n===void 0&&(n=l.normalized),n!==l.normalized)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.normalized must be consistent across matching attributes."),null;if(s===-1&&(s=l.gpuType),s!==l.gpuType)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.gpuType must be consistent across matching attributes."),null;o+=l.count*e}const r=new t(o),a=new Le(r,e,n);let c=0;for(let u=0;u<i.length;++u){const l=i[u];if(l.isInterleavedBufferAttribute){const d=c/e;for(let f=0,h=l.count;f<h;f++)for(let g=0;g<e;g++){const v=l.getComponent(f,g);a.setComponent(f+d,g,v)}}else r.set(l.array,c);c+=l.count*e}return s!==void 0&&(a.gpuType=s),a}function Ks(i){return i?i.isTexture?{map:i,normalMap:null,roughnessMap:null,puddleMap:null}:{map:i.map||null,normalMap:i.normalMap||null,roughnessMap:i.roughnessMap||null,bumpMap:i.bumpMap||null,puddleMap:i.puddleMap||null}:{map:null,normalMap:null,roughnessMap:null,puddleMap:null}}function Yi(i,t,e,{srgb:n=!0,repeat:s=[1,1]}={}){const o=document.createElement("canvas");o.width=i,o.height=t;const r=o.getContext("2d");e(r,i,t);const a=new Ye(o);return a.wrapS=qe,a.wrapT=qe,a.repeat.set(s[0],s[1]),a.colorSpace=n?ne:ye,a.anisotropy=8,a.needsUpdate=!0,a}function u1(){const i=me(9101),t=Yi(512,512,(n,s,o)=>{n.fillStyle="#36383d",n.fillRect(0,0,s,o);for(let r=0;r<16e3;r++){const a=i()*s,c=i()*o,u=Math.floor(38+i()*48);n.fillStyle=`rgb(${u},${u+1},${u+3})`,n.fillRect(a,c,1+i()*2,1+i()*2)}n.strokeStyle="rgba(12,13,16,0.72)",n.lineWidth=1.4;for(let r=0;r<18;r++){n.beginPath();let a=i()*s,c=i()*o;n.moveTo(a,c);for(let u=0;u<10;u++)a+=(i()-.5)*34,c+=(i()-.5)*34,n.lineTo(a,c);n.stroke()}}),e=Yi(256,256,(n,s,o)=>{n.fillStyle="#d4d4d4",n.fillRect(0,0,s,o);for(let r=0;r<4e3;r++){const a=Math.floor(175+i()*70);n.fillStyle=`rgb(${a},${a},${a})`,n.fillRect(i()*s,i()*o,2,2)}},{srgb:!1});return{map:t,normalMap:null,roughnessMap:e,puddleMap:null}}function d1(){const i=me(4012);return{map:Yi(256,256,(e,n,s)=>{e.fillStyle="#6c6b66",e.fillRect(0,0,n,s);for(let o=0;o<5500;o++){const r=Math.floor(86+i()*52);e.fillStyle=`rgba(${r},${r-1},${r-3},0.35)`,e.fillRect(i()*n,i()*s,1+i()*3,1+i()*3)}for(let o=0;o<40;o++){const r=Math.floor(45+i()*30);e.fillStyle=`rgba(${r},${r+2},${r-4},0.16)`,e.beginPath(),e.arc(i()*n,i()*s,8+i()*20,0,Math.PI*2),e.fill()}})}}function f1(){const i=me(7711),t=Yi(256,256,(n,s,o)=>{n.fillStyle="#3f2e24",n.fillRect(0,0,s,o);for(let a=0;a<1800;a++)n.fillStyle=i()>.5?"rgba(92,54,32,0.28)":"rgba(28,24,22,0.3)",n.fillRect(i()*s,i()*o,3+i()*7,2+i()*5);n.strokeStyle="rgba(130,115,105,0.45)",n.lineWidth=2.2;const r=16;for(let a=0;a<o;a+=r)for(let c=0;c<s;c+=r){const u=(c/r+a/r|0)%2===0;n.beginPath(),u?(n.moveTo(c+4,a+4),n.lineTo(c+12,a+12)):(n.moveTo(c+12,a+4),n.lineTo(c+4,a+12)),n.stroke()}}),e=Yi(256,256,(n,s,o)=>{n.fillStyle="#606060",n.fillRect(0,0,s,o),n.strokeStyle="#ececec",n.lineWidth=3;const r=16;for(let a=0;a<o;a+=r)for(let c=0;c<s;c+=r){const u=(c/r+a/r|0)%2===0;n.beginPath(),u?(n.moveTo(c+4,a+4),n.lineTo(c+12,a+12)):(n.moveTo(c+12,a+4),n.lineTo(c+4,a+12)),n.stroke()}},{srgb:!1});return{map:t,bumpMap:e}}function h1(){return{map:Yi(256,256,(t,e,n)=>{const s=e*.5,o=n*.5;t.fillStyle="#2d2f33",t.fillRect(0,0,e,n),t.strokeStyle="#52565c",t.lineWidth=4;for(let r=24;r<=112;r+=22)t.beginPath(),t.arc(s,o,r,0,Math.PI*2),t.stroke();for(let r=0;r<16;r++){const a=r/16*Math.PI*2;t.beginPath(),t.moveTo(s+Math.cos(a)*26,o+Math.sin(a)*26),t.lineTo(s+Math.cos(a)*114,o+Math.sin(a)*114),t.stroke()}}),normalMap:null,roughnessMap:null}}function p1(){return Yi(128,160,(i,t,e)=>{i.fillStyle="#2a2d31",i.fillRect(0,0,t,e),i.strokeStyle="#4e545c",i.lineWidth=6,i.strokeRect(8,8,t-16,e-16),i.fillStyle="#60666e",i.font="bold 26px sans-serif",i.textAlign="center",i.textBaseline="middle",i.fillText("仕切弁",t/2,e/2)})}function m1(i,t){const e=jt.S_MIN,n=jt.S_MAX,s=jt.ASPHALT_HALF_WIDTH+.035,o=120,r=14,a=r+1,c=o+1,u=a*c,l=new Float32Array(u*3),d=new Float32Array(u*2),f=new Float32Array(u*2),h=t>8||i>8;let g=0,v=0;for(let _=0;_<=o;_++){const M=_/o,x=e+M*(n-e),T=Pe(x);for(let S=0;S<=r;S++){const b=S/r,R=-s+b*(s*2),E=Math.abs(R);let y;if(E<=jt.ASPHALT_HALF_WIDTH)y=Ln(x,R);else{const w=E-jt.ASPHALT_HALF_WIDTH;y=Math.max(-.012,Ln(x,jt.ASPHALT_HALF_WIDTH)-w*.25)}l[g]=T.center.x+T.right.x*R,l[g+1]=y,l[g+2]=T.center.z+T.right.z*R,h?(d[v]=b,d[v+1]=M):(d[v]=(R+s)/(2.5*Math.max(i,.5)),d[v+1]=(x-e)/(2.5*Math.max(t,.5))),f[v]=x,f[v+1]=R,g+=3,v+=2}}const m=[];for(let _=0;_<o;_++)for(let M=0;M<r;M++){const x=_*a+M,T=x+1,S=(_+1)*a+M,b=S+1;m.push(x,T,b),m.push(x,b,S)}const p=new xe;return p.setAttribute("position",new Le(l,3)),p.setAttribute("uv",new Le(d,2)),p.setAttribute("aAlleyCoord",new Le(f,2)),p.setIndex(m),p.computeVertexNormals(),p}function g1(i,t,e,n){const s=new Ft({map:i.map||null,normalMap:i.normalMap||null,normalScale:new Nt(1.15,1.15),roughnessMap:i.roughnessMap||null,roughness:1,metalness:.04,envMapIntensity:1});typeof n=="function"&&n(s,e);const o=s.onBeforeCompile,r=s.customProgramCacheKey?s.customProgramCacheKey.bind(s):null,a=i.puddleMap||null,c=t?.texture||null,u=t?.textureMatrix?.value||t?.textureMatrix,l={uPuddleMap:{value:a},uHasPuddleMap:{value:a?1:0},uReflectionMap:{value:c},uHasReflection:{value:c?1:0},uReflectionMatrix:{value:u&&u.isMatrix4?u.clone():new Xt},uTime:{value:0}};return s.customProgramCacheKey=()=>(r?r():"")+"|alley_wet_asphalt_v2",s.onBeforeCompile=(d,f)=>{typeof o=="function"&&o(d,f),Object.assign(d.uniforms,l),d.vertexShader=d.vertexShader.replace("#include <common>",`#include <common>
attribute vec2 aAlleyCoord;
uniform mat4 uReflectionMatrix;
varying vec2 vAlleyCoord;
varying vec3 vRoadWorldPos;
varying vec4 vRoadReflectCoord;
`),d.vertexShader=d.vertexShader.replace("#include <project_vertex>",`#include <project_vertex>
vec4 roadWorldPos4 = modelMatrix * vec4( transformed, 1.0 );
vRoadWorldPos = roadWorldPos4.xyz;
vAlleyCoord = aAlleyCoord;
vRoadReflectCoord = uReflectionMatrix * roadWorldPos4;
`);const g=`
uniform sampler2D uPuddleMap;
uniform float uHasPuddleMap;
uniform sampler2D uReflectionMap;
uniform float uHasReflection;
${!d.fragmentShader.includes("uniform float uTime")?"uniform float uTime;":""}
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
`;d.fragmentShader=d.fragmentShader.replace("#include <common>",`#include <common>
${g}`);const v=d.fragmentShader.includes("#include <normal_fragment_maps>")?"#include <normal_fragment_maps>":"#include <lights_physical_fragment>",m=v==="#include <normal_fragment_maps>"?`#include <normal_fragment_maps>
`:"",p=v==="#include <normal_fragment_maps>"?"":`
#include <lights_physical_fragment>`;d.fragmentShader=d.fragmentShader.replace(v,`${m}float roadWetness = computeAlleyWetness( vRoadWorldPos.xz, vAlleyCoord );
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
`);const _=d.fragmentShader.includes("#include <lights_fragment_end>")?"#include <lights_fragment_end>":"#include <aomap_fragment>",M=_==="#include <lights_fragment_end>"?`#include <lights_fragment_end>
`:"",x=_==="#include <lights_fragment_end>"?"":`
#include <aomap_fragment>`;d.fragmentShader=d.fragmentShader.replace(_,`${M}if ( uHasReflection > 0.5 && roadDampZone > 0.004 && vRoadReflectCoord.w > 0.001 ) {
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
`)},{mat:s,customUniforms:l}}function v1(i,t,e){const n=jt.S_MIN-2,s=jt.S_MAX+12,o=140,r=[2.14,2.26,2.95,4.4,9.5,18.5],a=r.length,c=[];for(const f of[-1,1]){const h=[],g=[],v=[],m=[];for(let _=0;_<=o;_++){const M=n+_/o*(s-n),x=Pe(M);for(let T=0;T<a;T++){const S=r[T],b=f*S,R=Ln(M,S);h.push(x.center.x+x.right.x*b,R,x.center.z+x.right.z*b),g.push(S*.55,M*.55),S<2.35?v.push(.24,.25,.23):S<4?v.push(.32,.31,.29):v.push(.14,.145,.135)}}for(let _=0;_<o;_++)for(let M=0;M<a-1;M++){const x=_*a+M,T=x+1,S=(_+1)*a+M,b=S+1;f===1?m.push(x,T,b,x,b,S):m.push(x,b,T,x,S,b)}const p=new xe;p.setAttribute("position",new te(h,3)),p.setAttribute("uv",new te(g,2)),p.setAttribute("color",new te(v,3)),p.setIndex(m),p.computeVertexNormals(),c.push(p)}{const g=[],v=[],m=[],p=[];for(let x=0;x<=24;x++){const T=72+x/24*24,S=Pe(T);for(let b=0;b<=16;b++){const R=-18+b/16*36,E=Ln(T,R);g.push(S.center.x+S.right.x*R,E-.005,S.center.z+S.right.z*R),v.push(R*.4,T*.4),m.push(.2,.2,.21)}}const _=17;for(let x=0;x<24;x++)for(let T=0;T<16;T++){const S=x*_+T,b=S+1,R=(x+1)*_+T,E=R+1;p.push(S,b,E,S,E,R)}const M=new xe;M.setAttribute("position",new te(g,3)),M.setAttribute("uv",new te(v,2)),M.setAttribute("color",new te(m,3)),M.setIndex(p),M.computeVertexNormals(),c.push(M)}const u=ii(c.map(f=>f.toNonIndexed()),!1),l=new Ft({map:i.map||null,vertexColors:!0,roughness:.78,metalness:.02});typeof e=="function"&&e(l,t);const d=new it(u,l);return d.name="LotGroundPads",d.receiveShadow=!0,d}function x1(){const o=[],u=new Ot(.378,.062,.508);u.translate(0,-.062*.5,0),o.push(u);for(const h of[-1,1]){for(const v of[-1,1]){const m=new Ot(.153,.062,.036);m.translate(v*(.072*.5+.153*.5),-.062*.5,h*(.29-.036*.5)),o.push(m)}const g=new Ot(.072,.062*.42,.036);g.translate(0,-.062+.062*.21,h*(.29-.036*.5)),o.push(g)}for(const h of[-1,1]){const g=new Ot(.016,.008,.57);g.translate(h*(.189-.012),.001,0),o.push(g)}const l=ii(o.map(h=>h.toNonIndexed()),!1);l.computeVertexNormals();const d=l.attributes.position,f=l.attributes.uv;for(let h=0;h<d.count;h++){const g=d.getX(h),v=d.getZ(h),m=Gt(g/.378+.5,.01,.99),p=.04+Gt(v/.58+.5,0,1)*.42;f.setXY(h,m,p)}return f.needsUpdate=!0,l}function _1(){const n=[],s=new Ot(.018,.032,.576);s.translate(-.376*.5+.009,-.032*.5,0),n.push(s);const o=new Ot(.018,.032,.576);o.translate(.376*.5-.009,-.032*.5,0),n.push(o);const r=new Ot(.376,.032,.018);r.translate(0,-.032*.5,.576*.5-.009),n.push(r);const a=new Ot(.376,.032,.018);a.translate(0,-.032*.5,-.576*.5+.009),n.push(a);const c=.376-.044,u=10;for(let h=0;h<u;h++){const g=h/(u-1),v=-c*.5+g*c,m=new Ot(.0085,.032*.92,.576-.036);m.translate(v,-.032*.46,0),n.push(m)}for(const h of[-.19,-.064,.064,.19]){const g=new Ot(c+.01,.009,.01);g.translate(0,-.007,h),n.push(g)}const l=ii(n.map(h=>h.toNonIndexed()),!1);l.computeVertexNormals();const d=l.attributes.position,f=l.attributes.uv;for(let h=0;h<d.count;h++){const g=d.getX(h),v=d.getZ(h),m=Gt(g/.376+.5,.01,.99),p=.04+Gt(v/.576+.5,0,1)*.42;f.setXY(h,m,p)}return f.needsUpdate=!0,l}function M1(i,t,e,n){const s=new ue;s.name="DrainageGutters";const o=jt.S_MIN,r=jt.S_MAX,a=180,c=6,u=[],l=[];for(const w of[-1,1]){const I=[],L=[],k=[],q=[],H=[[1.745,-.004,.45],[1.77,.011,.65],[1.785,-.145,.1],[2.135,-.145,.1],[2.15,.011,.62],[2.185,.016,.52]];for(let st=0;st<=a;st++){const A=o+st/a*(r-o),O=Pe(A);for(let $=0;$<c;$++){const[B,V,Z]=H[$],j=w*B;I.push(O.center.x+O.right.x*j,V,O.center.z+O.right.z*j),L.push(B*1.5,A*.8),k.push(Z,Z*.99,Z*.96)}}for(let st=0;st<a;st++)for(let A=0;A<c-1;A++){const O=st*c+A,$=O+1,B=(st+1)*c+A,V=B+1;w===1?q.push(O,$,V,O,V,B):q.push(O,V,$,O,B,V)}const G=new xe;G.setAttribute("position",new te(I,3)),G.setAttribute("uv",new te(L,2)),G.setAttribute("color",new te(k,3)),G.setIndex(q),G.computeVertexNormals(),u.push(G);const F=[],X=[],W=[],tt=200;for(let st=0;st<=tt;st++){const A=o+st/tt*(r-o),O=Pe(A),$=.014+.012*Math.sin(A*.85+w*1.4)+.008*Math.cos(A*2.3),B=.055+.025*Math.sin(A*1.15);for(let V=0;V<2;V++){const Z=V===0?2.155:2.165+B,j=V===0?.014:.022+$,St=w*Z;F.push(O.center.x+O.right.x*St,j,O.center.z+O.right.z*St),X.push(V,A*1.2)}}for(let st=0;st<tt;st++){const A=st*2,O=A+1,$=A+2,B=A+3;w===1?W.push(A,O,B,A,B,$):W.push(A,B,O,A,$,B)}const K=new xe;K.setAttribute("position",new te(F,3)),K.setAttribute("uv",new te(X,2)),K.setIndex(W),K.computeVertexNormals(),l.push(K)}const d=new Ft({map:i.map||null,vertexColors:!0,roughness:.72,metalness:.05});typeof n=="function"&&n(d,e);const f=new it(ii(u.map(w=>w.toNonIndexed()),!1),d);f.name="DrainageTroughBase",f.receiveShadow=!0,s.add(f);const h=new Ft({color:3164704,roughness:.86,metalness:0});typeof n=="function"&&n(h,e);const g=new it(ii(l.map(w=>w.toNonIndexed()),!1),h);g.name="GutterJointMoss",g.receiveShadow=!0,s.add(g);const v=.6,m=Math.floor((r-o)/v),p={"-1":$n.filter(w=>w.side===-1).map(w=>w.gateS),1:$n.filter(w=>w.side===1).map(w=>w.gateS)},_=[],M=[],x=[],T=[],S=new Ae,b=me(2026);for(const w of[-1,1]){const I=p[String(w)],L=Iu.filter(k=>k.side===w);for(let k=0;k<m;k++){const q=o+(k+.5)*v,H=Pe(q),G=w*1.96,F=L.some(K=>Math.abs(K.s-q)<.72),X=I.some(K=>Math.abs(K-q)<.31||Math.abs(K+1.6-q)<.3),W=k%7===3,tt=!F&&(W||X);if(S.position.set(H.center.x+H.right.x*G,jt.GUTTER_TOP_Y,H.center.z+H.right.z*G),S.rotation.set(0,H.yaw,0),S.scale.set(1,1,1),S.updateMatrix(),tt){x.push(S.matrix.clone());const K=.85+b()*.25;T.push(new Kt(.56*K,.45*K,.38*K))}else{_.push(S.matrix.clone());const K=.64+b()*.24,st=(b()-.5)*.04;M.push(new Kt(K+st,K,K-st*.7))}}}const R=x1(),E=new Ft({map:t.map||i.map||null,normalMap:t.normalMap||null,roughnessMap:t.roughnessMap||null,color:8158848,roughness:t.roughnessMap?.82:.48,metalness:.04});typeof n=="function"&&n(E,e);const y=new or(R,E,_.length);y.name="ConcreteGutterLids",y.receiveShadow=!0,y.castShadow=!1;for(let w=0;w<_.length;w++)y.setMatrixAt(w,_[w]),y.setColorAt(w,M[w]);if(y.instanceMatrix.needsUpdate=!0,y.instanceColor&&(y.instanceColor.needsUpdate=!0),s.add(y),x.length>0){const w=_1(),I=new Ft({color:8158848,roughness:.54,metalness:.48});typeof n=="function"&&n(I,e);const L=new or(w,I,x.length);L.name="DrainageSteelGrates",L.receiveShadow=!0,L.castShadow=!0;for(let k=0;k<x.length;k++)L.setMatrixAt(k,x[k]),L.setColorAt(k,T[k]);L.instanceMatrix.needsUpdate=!0,L.instanceColor&&(L.instanceColor.needsUpdate=!0),s.add(L)}return s}function y1(i,t,e,n){const s=new ue;s.name="RoadSurfaceDetails";function o(p,_,M,x=.003){const T=Pe(_),S=ie(_,M,x,!0),b=ie(_,M+.15,x,!0),R=ie(_+.15,M,x,!0),E=b.clone().sub(S).normalize(),y=R.clone().sub(S).normalize(),w=new C().crossVectors(y,E).normalize();y.crossVectors(E,w).normalize();const I=new Xt().makeBasis(E,w,y);return p.position.copy(S),p.quaternion.setFromRotationMatrix(I),T}const r=new Ft({map:i.map||null,normalMap:i.normalMap||null,roughnessMap:i.roughnessMap||null,color:7106678,roughness:.34,metalness:.72});typeof n=="function"&&n(r,e);const a=new Ft({color:2763824,roughness:.45,metalness:.65});typeof n=="function"&&n(a,e);const c=new ce(.325,.335,.012,28),u=new Ls(.32,.355,28);u.rotateX(-Math.PI/2);const l=[{s:5.6,u:-.36},{s:19.6,u:.28},{s:31.8,u:-.24},{s:52.4,u:.18}];for(const p of l){const _=new ue,M=new it(c,r);M.position.y=-.002,M.receiveShadow=!0;const x=new it(u,a);x.position.y=.002,x.receiveShadow=!0,_.add(M,x),o(_,p.s,p.u,.004),s.add(_)}const d=p1(),f=new Ft({map:d,roughness:.38,metalness:.68});typeof n=="function"&&n(f,e);const h=new Ot(.24,.012,.32),g=[{s:11.4,u:-1.42},{s:23.6,u:1.44},{s:37.5,u:-1.4}];for(const p of g){const _=new it(h,f);_.receiveShadow=!0,o(_,p.s,p.u,.003),s.add(_)}const v=new Ft({map:t.map||null,bumpMap:t.bumpMap||null,bumpScale:.015,color:9074024,roughness:.44,metalness:.76});typeof n=="function"&&n(v,e);const m=[{s:7.4,side:-1,len:1.15},{s:24.4,side:-1,len:1.05},{s:36.4,side:1,len:1.05}];for(const p of m){const _=Pe(p.s),M=.34,x=new Ot(M,.014,p.len),T=new it(x,v),S=p.side*1.62,b=ie(p.s,S,.006,!0);T.position.copy(b),T.rotation.y=_.yaw,T.rotateZ(-p.side*.055),T.castShadow=!0,T.receiveShadow=!0,s.add(T)}return s}function S1(i={},t=null,e={},n=null){const s=new ue;s.name="AlleyRoadSystem";const o=Ks(i?.asphalt),r=o.map?null:u1(),a={map:o.map||r.map,normalMap:o.normalMap||r?.normalMap||null,roughnessMap:o.roughnessMap||r?.roughnessMap||null,puddleMap:o.puddleMap||i?.puddleMap||null},c=Ks(i?.concrete),u=c.map?c:d1(),l=Ks(i?.concrete_gutter||i?.concrete),d=l.map?l:u,f=Ks(i?.manhole),h=f.map?f:h1(),g=Ks(i?.diamondPlate),v=g.map?g:f1(),m=a.map?.repeat?.x??1,p=a.map?.repeat?.y??1,_=m1(m,p),{mat:M,customUniforms:x}=g1(a,t,e,n),T=new it(_,M);T.name="CurvedAlleyRoad",T.receiveShadow=!0;let S=!0;function b(){if(!t)return;const L=t.texture||null;x.uReflectionMap.value!==L&&(x.uReflectionMap.value=L),x.uHasReflection.value=S&&L?1:0;const k=t.textureMatrix?.value||t.textureMatrix;k&&k.isMatrix4&&x.uReflectionMatrix.value.copy(k)}function R(L){S=!!L,x.uHasReflection.value=S&&x.uReflectionMap.value?1:0}T.onBeforeRender=()=>{b()},s.add(T);const E=v1(u,e,n);s.add(E);const y=M1(u,d,e,n);s.add(y);const w=y1(h,v,e,n);s.add(w);function I(L=0){x.uTime.value=L,b()}return{group:s,roadMesh:T,update:I,setPlanarReflectionEnabled:R}}const Ol=["佐藤","鈴木","高橋","田中","渡辺","伊藤","山本","中村","小林","加藤","吉田","山田","佐々木","山口","松本","井上"];function Bn(i){return i?i.isTexture?{map:i,normalMap:null,roughnessMap:null,bumpMap:null,emissiveMap:i}:{map:i.map||null,normalMap:i.normalMap||null,roughnessMap:i.roughnessMap||null,bumpMap:i.bumpMap||null,emissiveMap:i.emissiveMap||i.map||null}:{map:null,normalMap:null,roughnessMap:null,bumpMap:null,emissiveMap:null}}function si(i,t,e,{srgb:n=!0,repeat:s=[1,1]}={}){const o=document.createElement("canvas");o.width=i,o.height=t;const r=o.getContext("2d");e(r,i,t);const a=new Ye(o);return a.wrapS=qe,a.wrapT=qe,a.repeat.set(s[0],s[1]),a.colorSpace=n?ne:ye,a.anisotropy=8,a.needsUpdate=!0,a}function ko(i,t){const e=me(t),n=new Kt(i),s=Math.round(n.r*255),o=Math.round(n.g*255),r=Math.round(n.b*255),a=si(256,256,(u,l,d)=>{u.fillStyle=`rgb(${s},${o},${r})`,u.fillRect(0,0,l,d);for(let f=0;f<6500;f++){const h=Math.floor((e()-.5)*32);u.fillStyle=`rgba(${Gt(s+h,0,255)},${Gt(o+h,0,255)},${Gt(r+h,0,255)},0.45)`,u.fillRect(e()*l,e()*d,1+e()*2,1+e()*2)}for(let f=0;f<28;f++){const h=e()*l,g=e()*d*.45,v=30+e()*140,m=u.createLinearGradient(h,g,h,g+v);m.addColorStop(0,"rgba(20,22,18,0.16)"),m.addColorStop(1,"rgba(20,22,18,0)"),u.fillStyle=m,u.fillRect(h,g,2+e()*4,v)}}),c=si(256,256,(u,l,d)=>{u.fillStyle="#808080",u.fillRect(0,0,l,d);for(let f=0;f<7e3;f++){const h=Math.floor(95+e()*65);u.fillStyle=`rgb(${h},${h},${h})`,u.fillRect(e()*l,e()*d,1.5,1.5)}},{srgb:!1});return{map:a,bumpMap:c}}function w1(i=3102){const t=me(i),e=si(256,256,(s,o,r)=>{s.fillStyle="#2d2119",s.fillRect(0,0,o,r);const a=8,c=o/a;for(let u=0;u<a;u++){const l=u*c,d=.8+t()*.35;s.fillStyle=`rgb(${Math.round(48*d)},${Math.round(35*d)},${Math.round(25*d)})`,s.fillRect(l,0,c-2,r);for(let f=0;f<18;f++)s.fillStyle=t()>.5?"rgba(18,12,8,0.28)":"rgba(72,54,38,0.16)",s.fillRect(l+2+t()*(c-5),0,1+t()*1.5,r);s.fillStyle="rgba(10,8,6,0.85)",s.fillRect(l+c-2,0,2,r)}}),n=si(256,256,(s,o,r)=>{s.fillStyle="#909090",s.fillRect(0,0,o,r);const a=8,c=o/a;for(let u=0;u<a;u++)s.fillStyle="#282828",s.fillRect((u+1)*c-2,0,2,r)},{srgb:!1});return{map:e,bumpMap:n}}function b1(i=5109){const t=me(i),e=si(256,256,(s,o,r)=>{s.fillStyle="#53585e",s.fillRect(0,0,o,r);const a=16,c=o/a;for(let u=0;u<a;u++){const l=u*c,d=s.createLinearGradient(l,0,l+c,0);d.addColorStop(0,"#3e4348"),d.addColorStop(.5,"#686e75"),d.addColorStop(1,"#393e43"),s.fillStyle=d,s.fillRect(l,0,c,r)}for(let u=0;u<45;u++)s.fillStyle=`rgba(92,56,34,${.08+t()*.16})`,s.fillRect(t()*o,t()*r,4+t()*16,8+t()*35)}),n=si(256,256,(s,o,r)=>{const c=o/16;for(let u=0;u<16;u++){const l=u*c,d=s.createLinearGradient(l,0,l+c,0);d.addColorStop(0,"#303030"),d.addColorStop(.5,"#e8e8e8"),d.addColorStop(1,"#303030"),s.fillStyle=d,s.fillRect(l,0,c,r)}},{srgb:!1});return{map:e,bumpMap:n}}function E1(){return si(128,128,(i,t,e)=>{i.fillStyle="#36322d",i.fillRect(0,0,t,e);const n=14,s=e/n;for(let o=0;o<n;o++){const r=o*s;i.fillStyle="#4c4640",i.fillRect(4,r+1,t-8,s*.52),i.fillStyle="#201d1a",i.fillRect(4,r+s*.58,t-8,s*.35)}i.strokeStyle="#24211e",i.lineWidth=4,i.strokeRect(2,2,t-4,e-4)})}function T1(){const i=me(9941),t=si(256,64,(e,n,s)=>{const o=e.createLinearGradient(0,s,0,0);o.addColorStop(0,"#fff2cf"),o.addColorStop(.55,"#ffd796"),o.addColorStop(1,"#e39e52"),e.fillStyle=o,e.fillRect(0,0,n,s);for(let r=0;r<n;r+=4)e.fillStyle=r%8===0?"rgba(255,248,224,0.14)":"rgba(130,68,20,0.08)",e.fillRect(r,0,2,s);for(let r=0;r<650;r++){const a=.05+i()*.09;e.fillStyle=i()>.5?`rgba(255,244,210,${a})`:`rgba(120,62,18,${a})`,e.fillRect(i()*n,i()*s,1+i()*2,1+i()*2)}});return t.wrapS=Jt,t.wrapT=Jt,t}function A1(i){return si(96,224,(t,e,n)=>{t.fillStyle="#1c4f91",t.fillRect(0,0,e,n),t.strokeStyle="#eef3fa",t.lineWidth=4,t.strokeRect(4,4,e-8,n-8),t.fillStyle="#f4f7fc",t.font="bold 26px sans-serif",t.textAlign="center",t.textBaseline="middle",String(i).split("-").forEach((o,r)=>{t.fillText(o,e/2,46+r*54)})})}function R1(i){return si(96,224,(t,e,n)=>{t.fillStyle="#8b633c",t.fillRect(0,0,e,n),t.strokeStyle="#4e341c",t.lineWidth=4,t.strokeRect(3,3,e-6,n-6),t.fillStyle="#18120c",t.font="bold 34px serif",t.textAlign="center",t.textBaseline="middle",String(i).split("").forEach((o,r)=>{t.fillText(o,e/2,66+r*72)})})}function C1(i,t){const e=i?.createAddressPlateTexture,n="2-14",s=String(t+1);if(typeof e=="function")try{const o=e.length>=2?e(n,s):e(`${n}-${s}`);if(o&&o.isTexture)return o}catch{}return A1(`${n}-${s}`)}function P1(i,t){const e=i?.createNameplateTexture;if(typeof e=="function")try{const n=e(t);if(n&&n.isTexture)return n}catch{}return R1(t)}function L1(i,t,e){const n=Z=>(typeof e=="function"&&e(Z,t),Z),s=Bn(i?.kawara),o=Bn(i?.blockWall),r=Bn(i?.wood_fence),a=Bn(i?.window_lit),c=Bn(i?.window_dark),u=Bn(i?.lattice_door_lit),l=Bn(i?.mortar_warm||i?.mortar),d=Bn(i?.mortar_gray||i?.mortar_warm||i?.mortar),f=Bn(i?.mortar_ochre||i?.mortar_warm||i?.mortar),h=Bn(i?.mortar_sage||i?.mortar_warm||i?.mortar),g=l.map?null:ko(8946813,101),v=d.map?null:ko(7896194,202),m=f.map?null:ko(8879467,303),p=h.map?null:ko(7239793,404),_=Bn(i?.wood_dark||i?.woodSiding),M=_.map?null:w1(505),x=Bn(i?.galvanized),T=x.map?null:b1(606),S={mortar_warm:n(new Ft({map:l.map||g.map,normalMap:l.normalMap||null,roughnessMap:l.roughnessMap||null,bumpMap:l.normalMap?null:l.bumpMap||g.bumpMap,bumpScale:.015,color:l.map?13289150:16777215,roughness:l.roughnessMap?1:.88,metalness:.02})),mortar_gray:n(new Ft({map:d.map||v.map,normalMap:d.normalMap||null,roughnessMap:d.roughnessMap||null,bumpMap:d.normalMap?null:d.bumpMap||v.bumpMap,bumpScale:.015,color:d.map?12896720:16777215,roughness:d.roughnessMap?1:.88,metalness:.02})),mortar_ochre:n(new Ft({map:f.map||m.map,normalMap:f.normalMap||null,roughnessMap:f.roughnessMap||null,bumpMap:f.normalMap?null:f.bumpMap||m.bumpMap,bumpScale:.015,color:f.map?12761776:16777215,roughness:f.roughnessMap?1:.88,metalness:.02})),mortar_sage:n(new Ft({map:h.map||p.map,normalMap:h.normalMap||null,roughnessMap:h.roughnessMap||null,bumpMap:h.normalMap?null:h.bumpMap||p.bumpMap,bumpScale:.015,color:h.map?12239548:16777215,roughness:h.roughnessMap?1:.88,metalness:.02})),wood_dark:n(new Ft({map:_.map||M.map,normalMap:_.normalMap||null,roughnessMap:_.roughnessMap||null,bumpMap:_.normalMap?null:_.bumpMap||M.bumpMap,bumpScale:.018,color:_.map?10788762:13683910,roughness:_.roughnessMap?1:.8,metalness:.03})),galvanized:n(new Ft({map:x.map||T.map,normalMap:x.normalMap||null,roughnessMap:x.roughnessMap||null,bumpMap:x.normalMap?null:x.bumpMap||T.bumpMap,bumpScale:.018,color:13685978,roughness:x.roughnessMap?1:.58,metalness:.36}))},b=n(new Ft({color:4540234,roughness:.86,metalness:.04})),R=n(new Ft({color:2499620,roughness:.65,metalness:.15,envMapIntensity:.65})),E=n(new Ft({map:s.map||null,normalMap:s.normalMap||null,roughnessMap:s.roughnessMap||null,color:s.map?12107462:2895927,roughness:s.roughnessMap?.92:.45,metalness:.03,envMapIntensity:.68})),y=n(new Ft({map:s.map||null,normalMap:s.normalMap||null,roughnessMap:s.roughnessMap||null,color:s.map?9475742:2237997,roughness:s.roughnessMap?.9:.42,metalness:.04,envMapIntensity:.68})),w=n(new Ft({color:2499620,roughness:.74,metalness:.05,envMapIntensity:.65})),I=n(new Ft({color:4078392,roughness:.86,metalness:.02})),L=n(new Ft({color:2500651,roughness:.5,metalness:.36,envMapIntensity:.75})),k=n(new Ft({color:8817810,roughness:.34,metalness:.78})),q=n(new Ft({map:E1(),roughness:.64,metalness:.22})),H=n(new Ft({map:c.map||null,roughnessMap:c.roughnessMap||null,color:c.map?14213872:2239032,roughness:c.roughnessMap?1:.08,metalness:.15,envMapIntensity:1.6})),G=new Ft({map:a.map||null,emissiveMap:a.emissiveMap||null,roughnessMap:a.roughnessMap||null,color:16770238,emissive:new Kt(16754253),emissiveIntensity:3.1,roughness:a.roughnessMap?1:.22,metalness:.05}),F=new Ft({map:a.map||null,emissiveMap:a.emissiveMap||null,roughnessMap:a.roughnessMap||null,color:16771528,emissive:new Kt(16754253),emissiveIntensity:3.7,roughness:a.roughnessMap?1:.2,metalness:.05}),X=new Ft({map:u.map||null,emissiveMap:u.emissiveMap||null,normalMap:u.normalMap||null,roughnessMap:u.roughnessMap||null,color:16768432,emissive:new Kt(16753736),emissiveIntensity:3,roughness:u.roughnessMap?1:.35,metalness:.05}),W=T1(),tt=new Ft({map:W,emissiveMap:W,color:16770236,emissive:new Kt(16754764),emissiveIntensity:3.2,roughness:.22,metalness:.04}),K=n(new Ft({map:u.map||null,normalMap:u.normalMap||null,roughnessMap:u.roughnessMap||null,color:2892829,roughness:u.roughnessMap?1:.55,metalness:.12})),st=new Ft({color:16773332,emissive:new Kt(nn.PORCH_WARM_HEX),emissiveIntensity:3.6,roughness:.2}),A=n(new Ft({map:o.map||null,normalMap:o.normalMap||null,roughnessMap:o.roughnessMap||null,color:o.map?12238008:7302762,roughness:o.roughnessMap?.96:.88,metalness:.02})),O=n(new Ft({color:5658706,roughness:.86,metalness:.03})),$=n(new Ft({map:r.map||M?.map||null,normalMap:r.normalMap||null,roughnessMap:r.roughnessMap||null,color:r.map?6050634:3878178,roughness:r.roughnessMap?1:.84,metalness:.03})),B=n(new Ft({color:6711920,roughness:.38,metalness:.68})),V=new Ft({color:15001836,roughness:.22,metalness:.05});return{wallMats:S,plinthMat:b,flashingMat:R,kawaraMat:E,ridgeMat:y,darkWoodMat:w,soffitMat:I,aluFrameMat:L,stainlessMat:k,shutterMat:q,windowDarkMat:H,windowLitWarmMat:G,windowLitBrightMat:F,latticeLitMat:X,transomLitMat:tt,latticeDarkMat:K,lanternGlowMat:st,blockWallMat:A,copingMat:O,woodFenceMat:$,mailboxMat:B,insulatorMat:V,texMeta:{kawaraRepeat:s.map?.repeat||new Nt(1,1),blockRepeat:o.map?.repeat||new Nt(1,1),woodFenceRepeat:r.map?.repeat||new Nt(1,1)}}}function cn(i,t,e,n=1.6,s=1.6,o=null,r=!1){const a=new Ot(i,t,e);if(!r){const c=o?Math.min(o.x,6):1,u=o?Math.min(o.y,6):1,l=a.attributes.position,d=a.attributes.normal,f=a.attributes.uv;for(let h=0;h<l.count;h++){const g=Math.abs(d.getX(h)),v=Math.abs(d.getY(h));let m,p;g>.5?(m=e/(n*c),p=t/(s*u)):v>.5?(m=i/(n*c),p=e/(s*u)):(m=i/(n*c),p=t/(s*u)),f.setXY(h,f.getX(h)*m,f.getY(h)*p)}f.needsUpdate=!0}return a.toNonIndexed()}function $a(i,t,e,n=1.56){const s=new Ot(i,t,e),o=s.attributes.position,r=s.attributes.normal,a=s.attributes.uv;for(let c=0;c<o.count;c++){const u=Math.abs(r.getX(c)),l=Math.abs(r.getY(c)),d=a.getX(c),f=a.getY(c);u>.5?a.setXY(c,d*(e/n),Gt(f,0,1)):l>.5?a.setXY(c,d*(i/n),Gt(f*(e/n),0,1)):a.setXY(c,d*(i/n),Gt(f,0,1))}return a.needsUpdate=!0,s.toNonIndexed()}function Mc(){const i=new Map;function t(o,r,a=null){let c=r.index?r.toNonIndexed():r;a&&(c=c.clone(),c.applyMatrix4(a)),c.attributes.normal||c.computeVertexNormals(),i.has(o)||i.set(o,[]),i.get(o).push(c)}function e(o,r,a,c,u,l,d,f=0,h=0,g=0,v=1.8,m=1.8,p=null,_=!1){const M=cn(r,a,c,v,m,p,_),x=new Xt,T=new Ce().setFromEuler(new ke(f,h,g,"YXZ"));x.compose(new C(u,l,d),T,new C(1,1,1)),t(o,M,x)}function n(o,r,a,c,u,l,d,f,h=0,g=0,v=0){const m=new ce(r,a,c,u).toNonIndexed(),p=new Xt,_=new Ce().setFromEuler(new ke(h,g,v,"YXZ"));p.compose(new C(l,d,f),_,new C(1,1,1)),t(o,m,p)}function s(o,r=new Set,a=new Set){const c=new ue;c.name=o;for(const[u,l]of i.entries()){if(l.length===0)continue;const d=ii(l,!1);if(!d)continue;const f=new it(d,u);f.castShadow=r.has(u),f.receiveShadow=a.has(u),c.add(f)}return c}return{add:t,addBox:e,addCylinder:n,buildGroup:s}}function kl(i,t,e,n=1.8){const s=i*.5,o=e*.5,r=[[-s,0,o],[s,0,o],[0,t,o],[s,0,-o],[-s,0,-o],[0,t,-o],[-s,0,-o],[-s,0,o],[0,t,o],[-s,0,-o],[0,t,o],[0,t,-o],[s,0,o],[s,0,-o],[0,t,-o],[s,0,o],[0,t,-o],[0,t,o]],a=new Float32Array(r.length*3),c=new Float32Array(r.length*2);for(let l=0;l<r.length;l++){const[d,f,h]=r[l];a[l*3]=d,a[l*3+1]=f,a[l*3+2]=h,c[l*2]=(d+s)/n,c[l*2+1]=f/n}const u=new xe;return u.setAttribute("position",new Le(a,3)),u.setAttribute("uv",new Le(c,2)),u.computeVertexNormals(),u}function D1(i,t,e,n,s=1.45,o=null){const r=i*.5,a=t*.5,c=Math.max(.25,e*.5),u=o?Math.min(o.x,6):1,l=o?Math.min(o.y,6):1,d=[-r,0,a],f=[r,0,a],h=[r,0,-a],g=[-r,0,-a],v=[-c,n,0],m=[c,n,0],p=[[d,f,m],[d,m,v],[h,g,v],[h,v,m],[g,d,v],[f,h,m],[d,g,h],[d,h,f]],_=new Float32Array(p.length*9),M=new Float32Array(p.length*6);let x=0,T=0;for(const b of p)for(const[R,E,y]of b){_[x++]=R,_[x++]=E,_[x++]=y;const w=Math.hypot(E,Math.abs(y)>Math.abs(R)?a-Math.abs(y):r-Math.abs(R));M[T++]=(R+r+y*.15)/(s*u),M[T++]=(w+E)/(s*l)}const S=new xe;return S.setAttribute("position",new Le(_,3)),S.setAttribute("uv",new Le(M,2)),S.computeVertexNormals(),S}function io(i,t,{x:e,y:n,zFront:s,w:o,h:r,isLit:a,litMat:c,hasShutter:u=!1,shutterSide:l=1,hasGrille:d=!1}){const h=s+.055-.0325,g=.045;i.addBox(t.aluFrameMat,o,g,.065,e,n+r*.5-g*.5,h),i.addBox(t.aluFrameMat,o+.07,g*1.2,.09,e,n-r*.5+g*.4,s+.08-.045),i.addBox(t.aluFrameMat,g,r,.065,e-o*.5+g*.5,n,h),i.addBox(t.aluFrameMat,g,r,.065,e+o*.5-g*.5,n,h),i.addBox(t.aluFrameMat,.036,r-g*1.6,.024,e,n,s+.032),r>1.25&&i.addBox(t.aluFrameMat,o-g*1.6,.028,.022,e,n+r*.25,s+.032);const v=a?c:t.windowDarkMat;if(i.addBox(v,o-g*1.4,r-g*1.4,.008,e,n,s+.022,0,0,0,1,1,null,!0),u){const m=Gt(o*.46,.62,.86),p=r+.06,_=e+l*(o*.5+m*.5+.04);i.addBox(t.aluFrameMat,m+.04,p+.04,.075,_,n,s+.032),i.addBox(t.shutterMat,m-.02,p-.02,.016,_,n,s+.066,0,0,0,1,1,null,!0)}if(d){const m=o+.06,p=r+.04,_=s+.07;i.addBox(t.darkWoodMat,m,.035,.032,e,n+p*.46,_),i.addBox(t.darkWoodMat,m,.035,.032,e,n-p*.46,_);const M=Math.max(6,Math.round(m/.105));for(let x=0;x<M;x++){const T=e-m*.46+x/(M-1)*(m*.92);i.addBox(t.darkWoodMat,.022,p,.024,T,n,_)}}}function Nu(i,t,{x:e,zFront:n,isLit:s}){const l=2.3950000000000005,d=1.84+.055+.28;i.addBox(t.plinthMat,1.48+.38,.18,.56,e,.06,n+.28),i.addBox(t.plinthMat,1.48+.24,.18,.34,e,.24,n+.17);const f=.07,h=.09,g=n+.07-h*.5;i.addBox(t.darkWoodMat,1.48+f*2,f,h,e,.36+d+f*.5,g),i.addBox(t.darkWoodMat,f,d+f,h,e-1.48*.5-f*.5,.36+(d+f)*.5,g),i.addBox(t.darkWoodMat,f,d+f,h,e+1.48*.5+f*.5,.36+(d+f)*.5,g),i.addBox(t.darkWoodMat,1.48+f*2,.055,h,e,.36+1.84+.055*.5,g),i.addBox(t.aluFrameMat,1.48,.04,.085,e,.36+.02,n+.03);const v=s?t.latticeLitMat:t.latticeDarkMat;i.addBox(v,1.48,1.84-.02,.016,e,.36+1.84*.5,n+.025,0,0,0,1,1,null,!0),i.addBox(s?t.transomLitMat:t.windowDarkMat,1.48,.28,.016,e,l,n+.025,0,0,0,1,1,null,!0),i.addBox(t.darkWoodMat,.032,.28,.024,e,l,n+.038),i.addBox(t.darkWoodMat,1.48-.02,.052,.024,e,.36+1.84*.31,n+.038),i.addBox(t.darkWoodMat,.052,1.84-.02,.028,e,.36+1.84*.5,n+.04);for(let S=0;S<2;S++){const b=S===0?.04296875:.515625,E=(S===0?248/512:490/512)-b;for(let y=1;y<=9;y++){const w=b+y/10*E,I=e+(w-.5)*1.48;i.addBox(t.darkWoodMat,.018,1.84*.66,.014,I,.36+1.84*.65,n+.037)}}const m=1.48+.62,p=.56,_=.36+d+.16;i.addBox(t.darkWoodMat,m,.05,p,e,_,n+p*.5-.01,.22,0,0),i.addBox(t.kawaraMat,m+.06,.045,p+.06,e,_+.045,n+p*.5,.22,0,0,1.3,1.3,t.texMeta.kawaraRepeat);for(const S of[-1,1])i.addBox(t.darkWoodMat,.055,.055,.48,e+S*(m*.43),_-.14,n+.17,-.52,0,0);const M=e+(e>0?-1.48*.5-.24:1.48*.5+.24),x=.36+1.62;i.addBox(t.aluFrameMat,.06,.12,.04,M,x,n+.02),i.addBox(t.aluFrameMat,.15,.04,.15,M,x+.09,n+.09),i.addBox(s?t.lanternGlowMat:t.windowDarkMat,.11,.14,.11,M,x+.01,n+.09,0,0,0,1,1,null,!0),i.addBox(t.aluFrameMat,.13,.03,.13,M,x-.065,n+.09);const T=e+(e>0?1.48*.5+.24:-1.48*.5-.24);return i.addBox(t.mailboxMat,.24,.28,.1,T,.36+1.15,n+.05),i.addBox(t.aluFrameMat,.2,.035,.02,T,.36+1.24,n+.105),{lanternLocal:new C(M,x,n+.24),doorLocal:new C(e,.36+1.25,n+.32)}}function I1(i,t,{x:e,y:n,zFront:s,w:o}){const a=s+.34;i.addBox(t.flashingMat,o,.11,.68,e,n,a);for(const l of[-o*.42,0,o*.42])i.addBox(t.aluFrameMat,.06,.08,.68*.85,e+l,n-.1,a-.04,.18,0,0);const c=1.02;i.addBox(t.aluFrameMat,o,.045,.045,e,n+c,s+.68-.03),i.addBox(t.aluFrameMat,o,.03,.03,e,n+.18,s+.68-.03),i.addBox(t.aluFrameMat,.045,.045,.68,e-o*.5+.025,n+c,a),i.addBox(t.aluFrameMat,.045,.045,.68,e+o*.5-.025,n+c,a);const u=Math.max(8,Math.round(o/.14));for(let l=0;l<u;l++){const d=e-o*.48+l/(u-1)*(o*.96);i.addBox(t.aluFrameMat,.02,c-.06,.02,d,n+c*.5,s+.68-.03)}for(const l of[-o*.5+.025,o*.5-.025])for(let d=1;d<=3;d++)i.addBox(t.aluFrameMat,.02,c-.06,.02,e+l,n+c*.5,s+d*(.68*.24));i.addCylinder(t.stainlessMat,.015,.015,o+.28,8,e,n+c+.44,s+.68*.65,0,0,Math.PI*.5);for(const l of[-1,1])i.addBox(t.aluFrameMat,.025,.5,.025,e+l*(o*.44),n+c+.24,s+.68*.85,-.35,0,0)}function N1(i,t,{width:e,eaveY:n,eaveZ:s,wallZ:o,cornerX:r}){i.addBox(t.flashingMat,e,.065,.07,0,n-.03,s+.035);const a=r;i.addBox(t.flashingMat,.12,.14,.11,a,n-.09,s+.02);const c=Math.hypot(s-o,.25);i.addCylinder(t.flashingMat,.03,.03,c,8,a,n-.24,.5*(s+o)+.03,-Math.atan2(s-o,.25),0,0);const u=n-.34;i.addCylinder(t.flashingMat,.03,.03,u,8,a,u*.5,o+.045);for(const l of[.85,2.25,3.85])l<u&&i.addBox(t.aluFrameMat,.08,.025,.075,a,l,o+.03)}function Uu(i,t,{roofStyle:e,width:n,depth:s,wallYTop:o,frontZ:r=0,rng:a}){const l=n+.84,d=s+.54+.44,f=r-s*.5+(.54-.44)*.5,h=r+.54,g=.42+a()*.07;if(e==="gable_parallel"){const x=d*.5,T=x*g,S=Math.atan2(T,x),b=Math.hypot(x,T)+.06;i.addBox(t.kawaraMat,l,.11,b,0,o+T*.5,f+x*.5,S,0,0,1.45,1.45,t.texMeta.kawaraRepeat),i.addBox(t.kawaraMat,l,.11,b,0,o+T*.5,f-x*.5,-S,0,0,1.45,1.45,t.texMeta.kawaraRepeat),i.addBox(t.soffitMat,l-.08,.04,b-.1,0,o+T*.5-.06,f+x*.5,S,0,0),i.addBox(t.darkWoodMat,l,.12,.055,0,o-.03,h-.02);const R=Math.max(8,Math.round(l/.48));for(let I=0;I<R;I++){const L=-l*.48+I/(R-1)*(l*.96);i.addBox(t.darkWoodMat,.048,.052,.7,L,o+.015,r+.54*.42,S,0,0)}const E=kl(s,s*.5*g,n-.04),y=new Xt().compose(new C(0,o,f),new Ce().setFromAxisAngle(new C(0,1,0),Math.PI*.5),new C(1,1,1));i.add(t.darkWoodMat,E,y);const w=o+T+.08;i.addBox(t.ridgeMat,l+.06,.16,.24,0,w,f),i.addBox(t.ridgeMat,l+.08,.09,.3,0,w-.05,f);for(const I of[-l*.5,l*.5])i.addBox(t.ridgeMat,.12,.24,.28,I,w+.05,f);return{eaveY:o-.05,eaveZ:h,ridgeY:w}}if(e==="gable_front"){const x=l*.5,T=x*(g*.88),S=Math.atan2(T,x),b=Math.hypot(x,T)+.06;i.addBox(t.kawaraMat,b,.11,d,-x*.5,o+T*.5,f,0,0,S,1.45,1.45,t.texMeta.kawaraRepeat),i.addBox(t.kawaraMat,b,.11,d,x*.5,o+T*.5,f,0,0,-S,1.45,1.45,t.texMeta.kawaraRepeat);const R=kl(n,n*.5*(g*.88),s);i.add(t.wallMats.wood_dark,R,new Xt().makeTranslation(0,o,r-s*.5));for(const w of[-1,1]){i.addBox(t.darkWoodMat,b,.13,.075,w*x*.5,o+T*.5-.04,h-.04,0,0,-w*S);const I=6;for(let L=0;L<I;L++){const k=(L+.5)/I,q=w*k*x*.92,H=o+(1-k)*T-.04;i.addBox(t.darkWoodMat,.055,.075,.54+.14,q,H,r+.54*.45)}}i.addBox(t.shutterMat,.56,.34,.06,0,o+T*.42,r+.032,0,0,0,1,1,null,!0);const E=o+T+.08;i.addBox(t.ridgeMat,.24,.16,d+.06,0,E,f),i.addBox(t.ridgeMat,.28,.25,.14,0,E+.05,h),i.addBox(t.ridgeMat,.28,.25,.14,0,E+.05,f-d*.5);const y=r+.22;return i.addBox(t.darkWoodMat,n+.3,.05,.44,0,o-.015,y-.01,.24,0,0),i.addBox(t.kawaraMat,n+.36,.06,.48,0,o+.042,y,.24,0,0,1.45,1.45,t.texMeta.kawaraRepeat),{eaveY:o-.04,eaveZ:r+.42,ridgeY:E}}const v=Math.min(d,l)*.46*g,m=Math.max(1.2,l-d*.72),p=D1(l,d,m,v,1.45,t.texMeta.kawaraRepeat);i.add(t.kawaraMat,p,new Xt().makeTranslation(0,o,f)),i.addBox(t.darkWoodMat,l,.11,.055,0,o-.03,h-.02);const _=Math.max(8,Math.round(l/.48));for(let x=0;x<_;x++){const T=-l*.47+x/(_-1)*(l*.94);i.addBox(t.darkWoodMat,.048,.06,.62,T,o-.01,r+.54*.45,.25,0,0)}const M=o+v+.06;i.addBox(t.ridgeMat,m+.12,.15,.22,0,M,f);for(const x of[-1,1]){i.addBox(t.ridgeMat,.12,.2,.24,x*(m*.5+.05),M+.03,f);for(const T of[-1,1]){const S=new C(x*(m*.5),o+v+.04,f),b=new C(x*(l*.5-.04),o+.05,f+T*(d*.5-.04)),R=S.clone().add(b).multiplyScalar(.5),E=b.clone().sub(S),y=E.length(),w=new Ce().setFromUnitVectors(new C(0,0,1),E.normalize()),I=new Xt().compose(R,w,new C(1,1,1));i.add(t.ridgeMat,cn(.14,.11,y,1,1,null,!0),I)}}return{eaveY:o-.05,eaveZ:h,ridgeY:M}}function U1(i,t,e,n,s){const o=me(10007+t*919),r=.5*(i.sStart+i.sEnd),c=Pe(r).right.clone().multiplyScalar(-i.side),u=new C(0,1,0),l=new C().crossVectors(u,c).normalize(),d=new Xt().makeBasis(l,u,c),f=ie(r,i.side*(jt.WALL_LINE+i.setback),0,!0),h=new ue;h.name=`HouseLot_${i.id}`;const g=Mc(),v=i.sEnd-i.sStart,m=Math.max(4.6,v-.58),p=6.2+o()*1.1,_=.44,M=.38,x=2.72,T=M+x,S=2.52+o()*.14,b=T+S,R=o()>.45?.18:0;g.addBox(e.plinthMat,m+.04,_,p+.04,0,M-_*.5,-p*.5),g.addBox(e.flashingMat,m+.07,.036,p+.07,0,M+.015,-p*.5);const E=-i.side*(i.gateS-r),y=Gt(E,-m*.5+1.15,m*.5-1.15),w=y>=0?-1:1,I=w*Gt(m*.25,1.4,2.5),L=r-i.side*I,q=!(i.treePocket&&Math.abs(L-i.treePocket.s)<1.15)&&Math.abs(I-y)>2,H=-w*(m*.14),G=i.hasBalcony?1.85:1.65,F=w*(m*.3),X=Math.abs(F-H)>2.15,W=e.wallMats[i.lowerStyle]||e.wallMats.mortar_gray;if(g.addBox(W,m,x,p,0,M+x*.5,-p*.5,0,0,0,1.8,1.8),i.lowerStyle==="wood_dark"){const kt=Math.round(m/.48);for(let nt=0;nt<=kt;nt++){const Tt=-m*.48+nt/kt*(m*.96);Math.abs(Tt-y)<.84||q&&Math.abs(Tt-I)<.8||g.addBox(e.darkWoodMat,.022,x-.04,.018,Tt,M+x*.5,.008)}}const tt=e.wallMats[i.wallStyle]||e.wallMats.mortar_warm,K=p-R,st=-R-K*.5,A=-R;if(g.addBox(tt,m,S,K,0,T+S*.5,st,0,0,0,1.8,1.8),g.addBox(e.darkWoodMat,m+.08,.09,.08,0,T,A+.02),i.wallStyle==="wood_dark"){const kt=Math.round(m/.52);for(let nt=0;nt<=kt;nt++){const Tt=-m*.48+nt/kt*(m*.96);Math.abs(Tt-H)<G*.52||X&&Math.abs(Tt-F)<.56||g.addBox(e.darkWoodMat,.02,S-.06,.018,Tt,T+S*.5,A+.008)}}let O=m-.4,$=0;i.treePocket&&i.treePocket.kind==="hero_pine"&&(O=m*.56,$=(Math.sign(-i.side*(i.gateS-r))||1)*(m*.2));const B=Math.min(.56,i.setback*.62)+R,V=T-.06,Z=.26,j=A+B*.5,St=Math.max(5,Math.round(O/.52));for(let kt=0;kt<St;kt++){const nt=$-O*.46+kt/(St-1)*(O*.92);g.addBox(e.darkWoodMat,.042,.044,B*.92,nt,V-.045,j-.03,Z,0,0)}g.addBox(e.soffitMat,O-.04,.025,B,$,V-.012,j-.02,Z,0,0),g.addBox(e.kawaraMat,O,.062,B+.06,$,V+.032,j,Z,0,0,1.35,1.35,e.texMeta.kawaraRepeat);const mt=B*.5+.03,ht=j+mt*Math.cos(Z),U=V+.01-mt*Math.sin(Z);g.addBox(e.flashingMat,O+.04,.055,.055,$,U-.018,ht+.03);const dt=Uu(g,e,{roofStyle:i.roofStyle,width:m,depth:K,wallYTop:b,frontZ:A,rng:o}),at=t%2===0?1:-1;N1(g,e,{width:m+.84,eaveY:dt.eaveY,eaveZ:dt.eaveZ,wallZ:A,cornerX:at*(m*.48)});const At=Nu(g,e,{x:y,zFront:0,isLit:i.hasLitGenkan}),bt=i.id==="L4"||i.id==="R4"||i.id==="R6";q&&io(g,e,{x:I,y:1.78,zFront:0,w:1.48,h:1.06,isLit:bt,litMat:e.windowLitWarmMat,hasShutter:o()>.55,shutterSide:w,hasGrille:o()>.22});const Dt=t%2===0?e.windowLitWarmMat:e.windowLitBrightMat;io(g,e,{x:H,y:T+1.32,zFront:A,w:G,h:i.hasBalcony?1.56:1.24,isLit:!!i.litUpperWindow,litMat:Dt,hasShutter:!0,shutterSide:-w,hasGrille:!1}),X&&io(g,e,{x:F,y:T+1.38,zFront:A,w:1.04,h:.98,isLit:!!i.litUpperWindow&&o()>.58,litMat:e.windowLitWarmMat,hasShutter:!1,hasGrille:o()>.65}),i.hasBalcony&&I1(g,e,{x:H,y:T+.08,zFront:A,w:Math.min(m*.48,3.2)});const gt=Gt(y*.4,-m*.35,m*.35),D=r-i.side*gt,P=i.side*(jt.WALL_LINE+i.setback-.35),J=.35,ut=Gt(dt.eaveY+.02,5.4,5.9);g.addBox(e.aluFrameMat,.14,.03,.14,gt,ut,J-.05),g.addCylinder(e.insulatorMat,.025,.025,.055,8,gt-.04,ut+.03,J),g.addCylinder(e.insulatorMat,.025,.025,.055,8,gt+.04,ut+.03,J);const vt=new Set([W,tt,e.plinthMat,e.kawaraMat,e.ridgeMat,e.darkWoodMat,e.aluFrameMat]),ct=new Set([W,tt,e.plinthMat,e.kawaraMat,e.ridgeMat,e.darkWoodMat,e.soffitMat,e.shutterMat,e.windowDarkMat]),Ut=g.buildGroup(`House_${i.id}`,vt,ct),Ct=new Xt().compose(f,new Ce().setFromRotationMatrix(d),new C(1,1,1));Ut.position.copy(f),Ut.quaternion.setFromRotationMatrix(d),h.add(Ut);const It=F1(i,t,e);if(h.add(It.fenceGroup),B1(h,It,t,s),n){const kt=nt=>nt.clone().applyMatrix4(Ct);if(i.hasLitGenkan&&n.lightAnchors&&n.lightAnchors.push({type:"porch",position:kt(At.lanternLocal),color:nn.PORCH_WARM_HEX,intensity:2.8,distance:6.4,castShadow:!1}),i.litUpperWindow&&n.lightAnchors){const nt=kt(new C(H,T+1.32,A+.35));n.lightAnchors.push({type:"window",position:nt,color:nn.WINDOW_WARM_HEX,intensity:1.65,distance:6.6,castShadow:!1})}if(n.wireAnchors){const nt=ie(D,P,ut,!0);n.wireAnchors.push({side:i.side,s:D,position:nt,lotId:i.id})}n.wallZones&&n.wallZones.push({side:i.side,sStart:i.sStart,sEnd:i.sEnd,gateS:i.gateS,setback:i.setback,houseFaceU:i.side*(jt.WALL_LINE+i.setback),fenceHeight:i.fenceHeight,hasACGround:!!i.hasACGround,hasACEave:!!i.hasACEave,lotId:i.id})}return h}function F1(i,t,e){const n=Mc(),s=jt.WALL_LINE,o=.16,r=i.side*(s+o*.5),a=i.fenceHeight||1.44,c=.06,u=.575,l=[[i.sStart,Math.max(i.sStart,i.gateS-u-.26)],[Math.min(i.sEnd,i.gateS+u+.26),i.sEnd]];for(const[L,k]of l){const q=k-L;if(q<.18)continue;const H=Math.max(1,Math.ceil(q/2.1));for(let G=0;G<H;G++){const F=L+G/H*q,X=L+(G+1)/H*q,W=.5*(F+X),tt=ie(F,r,0,!0),K=ie(X,r,0,!0),st=tt.clone().add(K).multiplyScalar(.5),A=K.clone().sub(tt),O=A.length()+.015;A.y=0,A.normalize();const $=new C(0,1,0),B=new C().crossVectors(A,$).normalize();B.dot(Pe(W).right.clone().multiplyScalar(i.side))<0&&B.negate();const V=new Xt().makeBasis(A,$,B),Z=new Ce().setFromRotationMatrix(V);if(i.fenceStyle==="wood_tiled"){const j=.38+c,St=a-.38,mt=new Xt().compose(new C(st.x,st.y-c+j*.5,st.z),Z,new C(1,1,1));n.add(e.plinthMat,cn(O,j,o,1.5,1),mt);const ht=new Xt().compose(new C(st.x,st.y+.38+St*.5,st.z),Z,new C(1,1,1));n.add(e.woodFenceMat,cn(O,St,.065,1.5,St,e.texMeta.woodFenceRepeat),ht);const U=tt.clone(),dt=new Xt().compose(new C(U.x,st.y+.38+St*.5,U.z),Z,new C(1,1,1));n.add(e.darkWoodMat,cn(.11,St+.04,.11,1,1),dt);const at=st.y+a+.045,At=Z.clone().multiply(new Ce().setFromAxisAngle(new C(1,0,0),.32)),bt=Z.clone().multiply(new Ce().setFromAxisAngle(new C(1,0,0),-.32)),Dt=B.clone().multiplyScalar(.085);n.add(e.kawaraMat,cn(O+.03,.045,.19,1.2,1.2,e.texMeta.kawaraRepeat),new Xt().compose(new C(st.x+Dt.x,at,st.z+Dt.z),At,new C(1,1,1))),n.add(e.kawaraMat,cn(O+.03,.045,.19,1.2,1.2,e.texMeta.kawaraRepeat),new Xt().compose(new C(st.x-Dt.x,at,st.z-Dt.z),bt,new C(1,1,1))),n.add(e.ridgeMat,cn(O+.03,.055,.075,1,1),new Xt().compose(new C(st.x,at+.035,st.z),Z,new C(1,1,1)))}else{const j=a+c,St=new Xt().compose(new C(st.x,st.y-c+j*.5,st.z),Z,new C(1,1,1));n.add(e.blockWallMat,$a(O,j,o,1.56),St);const mt=new Xt().compose(new C(st.x,st.y+a+.03,st.z),Z,new C(1,1,1));n.add(e.copingMat,cn(O+.02,.065,.215,1.5,.5),mt)}}}const f=Pe(i.gateS).right.clone().multiplyScalar(-i.side),h=new C(0,1,0),g=new C().crossVectors(h,f).normalize(),v=new Ce().setFromRotationMatrix(new Xt().makeBasis(g,h,f)),m=a+.14+c,p=a+.14,_=i.side*(s+.12),M=i.gateS-u-.13,x=i.gateS+u+.13;for(const L of[M,x]){const k=ie(L,_,0,!0),H=Pe(L).right.clone().multiplyScalar(-i.side),G=new C().crossVectors(h,H).normalize(),F=new Ce().setFromRotationMatrix(new Xt().makeBasis(G,h,H));n.add(e.blockWallMat,$a(.26,m,.26,1.56),new Xt().compose(new C(k.x,k.y-c+m*.5,k.z),F,new C(1,1,1))),n.add(e.copingMat,cn(.31,.065,.31,1,1),new Xt().compose(new C(k.x,k.y+p+.03,k.z),F,new C(1,1,1)))}const T=ie(i.gateS,_,0,!0),S=Math.min(1.08,a-.22),b=T.y+.05+S*.5;n.add(e.aluFrameMat,cn(1.06,.045,.04,1,1),new Xt().compose(new C(T.x,T.y+.05+S,T.z),v,new C(1,1,1))),n.add(e.aluFrameMat,cn(1.06,.045,.04,1,1),new Xt().compose(new C(T.x,T.y+.07,T.z),v,new C(1,1,1)));const R=10;for(let L=0;L<R;L++){const k=L/(R-1)-.5,q=T.clone().addScaledVector(g,k*.96);n.add(e.darkWoodMat,cn(.038,S-.03,.032,1,1),new Xt().compose(new C(q.x,b,q.z),v,new C(1,1,1)))}const E=T.clone().addScaledVector(g,.4);n.add(e.stainlessMat,cn(.06,.14,.06,1,1),new Xt().compose(new C(E.x,T.y+.78,E.z),v,new C(1,1,1)));const y=ie(M,_,0,!0),w=y.clone().addScaledVector(f,.135);return n.add(e.mailboxMat,cn(.18,.1,.04,1,1),new Xt().compose(new C(w.x,y.y+a*.62,w.z),v,new C(1,1,1))),n.add(e.aluFrameMat,cn(.07,.11,.025,1,1),new Xt().compose(new C(w.x,y.y+a*.76,w.z),v,new C(1,1,1))),{fenceGroup:n.buildGroup(`Fence_${i.id}`,new Set([e.blockWallMat,e.copingMat,e.woodFenceMat,e.kawaraMat,e.darkWoodMat,e.aluFrameMat]),new Set([e.blockWallMat,e.copingMat,e.woodFenceMat,e.kawaraMat,e.plinthMat])),pLeftS:M,pRightS:x,pillarU:_,fenceH:a,gStreetward:f,gQuat:v}}function B1(i,t,e,n){const{pLeftS:s,pRightS:o,pillarU:r,fenceH:a,gStreetward:c,gQuat:u}=t,l=ie(s,r,0,!0),d=l.clone().addScaledVector(c,.136),f=C1(n,e),h=new Ft({map:f,roughness:.42,metalness:.15}),g=new it(new Zn(.085,.21),h);g.position.set(d.x,l.y+a*.88,d.z),g.quaternion.copy(u),i.add(g);const v=ie(o,r,0,!0),m=v.clone().addScaledVector(c,.136),p=Ol[e%Ol.length],_=P1(n,p),M=new Ft({map:_,roughness:.68,metalness:.04}),x=new it(new Zn(.075,.175),M);x.position.set(m.x,v.y+a*.86,m.z),x.quaternion.copy(u),i.add(x)}function O1(i){const t=new ue;return t.name="ClosingVistaHouses",[{id:"C0",s:76.2,u:3.3,yawOffset:Math.PI*.5+.18,w:8.4,d:6.4,wallStyle:"mortar_warm",lowerStyle:"wood_dark",roofStyle:"gable_front",litUpper:!0,litGenkan:!0},{id:"C1",s:81.2,u:-.4,yawOffset:Math.PI-.22,w:9.2,d:6.6,wallStyle:"mortar_ochre",lowerStyle:"mortar_ochre",roofStyle:"gable_parallel",litUpper:!0,litGenkan:!1},{id:"C2",s:79.4,u:-4.4,yawOffset:-Math.PI*.5-.12,w:8.6,d:6.2,wallStyle:"mortar_gray",lowerStyle:"wood_dark",roofStyle:"hip",litUpper:!1,litGenkan:!0}].forEach((n,s)=>{const o=Mc(),r=.44,a=2.75,c=2.6,u=.38+a,l=u+c;o.addBox(i.plinthMat,n.w+.04,r,n.d+.04,0,.38-r*.5,-n.d*.5),o.addBox(i.wallMats[n.lowerStyle]||i.wallMats.mortar_gray,n.w,a,n.d,0,.38+a*.5,-n.d*.5,0,0,0,1.8,1.8),o.addBox(i.wallMats[n.wallStyle]||i.wallMats.mortar_warm,n.w,c,n.d,0,u+c*.5,-n.d*.5,0,0,0,1.8,1.8),Uu(o,i,{roofStyle:n.roofStyle,width:n.w,depth:n.d,wallYTop:l,rng:me(8800+s)}),io(o,i,{x:-1.4,y:u+1.32,zFront:0,w:1.7,h:1.25,isLit:n.litUpper,litMat:i.windowLitWarmMat,hasShutter:!0,shutterSide:-1}),io(o,i,{x:1.8,y:u+1.32,zFront:0,w:1.2,h:1.05,isLit:s===1,litMat:i.windowLitBrightMat}),Nu(o,i,{x:1.5,zFront:0,isLit:n.litGenkan}),o.add(i.blockWallMat,$a(n.w+.8,1.48,.16,1.56),new Xt().makeTranslation(0,.7,.75)),o.addBox(i.copingMat,n.w+.84,.065,.21,0,1.46,.75);const d=o.buildGroup(`VistaHouse_${n.id}`,new Set([i.kawaraMat,i.ridgeMat,i.blockWallMat]),new Set([i.kawaraMat,i.blockWallMat])),f=Pe(n.s),h=ie(n.s,n.u,0,!0);d.position.copy(h),d.rotation.y=f.yaw+n.yawOffset,t.add(d)}),t}function k1(i={},t=null,e={},n=null){const s=new ue;s.name="JapaneseResidentialArchitecture";const o=L1(i,e,n);$n.forEach((a,c)=>{const u=U1(a,c,o,t,i);s.add(u)});const r=O1(o);return s.add(r),Object.defineProperty(s,"group",{value:s,enumerable:!1}),s}function z1(i){return i?i.isTexture?{map:i}:i:{}}function H1(i){const t=new C(0,1,0),e=i.tangent.clone().negate(),n=new Xt().makeBasis(i.right,t,e);return new Ce().setFromRotationMatrix(n)}function G1(){const i=document.createElement("canvas");i.width=512,i.height=256;const t=i.getContext("2d");t.fillStyle="#f2be1a",t.fillRect(0,0,i.width,i.height);const e=8,n=i.width/e;t.fillStyle="#15171a";for(let r=0;r<e;r+=2)t.fillRect(r*n,0,n,i.height);t.fillStyle="rgba(20, 22, 24, 0.35)",t.fillRect(0,0,i.width,8),t.fillRect(0,i.height-14,i.width,14);const s=t.createLinearGradient(0,i.height*.55,0,i.height);s.addColorStop(0,"rgba(30, 32, 28, 0)"),s.addColorStop(1,"rgba(28, 30, 25, 0.36)"),t.fillStyle=s,t.fillRect(0,0,i.width,i.height);const o=new Ye(i);return o.wrapS=qe,o.wrapT=Jt,o.colorSpace=ne,o.anisotropy=8,o}function V1(i){const t=document.createElement("canvas");t.width=128,t.height=256;const e=t.getContext("2d");e.fillStyle="#eceee8",e.fillRect(0,0,128,256),e.strokeStyle="#1d3258",e.lineWidth=6,e.strokeRect(8,8,112,240),e.fillStyle="#1b2c4e",e.font="bold 26px sans-serif",e.textAlign="center",i.split("").forEach((o,r)=>{e.fillText(o,64,48+r*32)}),e.fillStyle="rgba(40, 42, 36, 0.16)",e.fillRect(10,212,108,32);const s=new Ye(t);return s.colorSpace=ne,s}function W1(){const i=document.createElement("canvas");i.width=256,i.height=512;const t=i.getContext("2d"),e=me(9012);t.fillStyle="#8b8d88",t.fillRect(0,0,256,512);for(let o=0;o<2400;o++){const r=e()*256,a=e()*512,c=Math.floor(110+e()*52);t.fillStyle=`rgba(${c},${c},${c-3},0.22)`,t.fillRect(r,a,2+e()*5,2+e()*8)}const n=t.createLinearGradient(0,360,0,512);n.addColorStop(0,"rgba(35, 40, 32, 0)"),n.addColorStop(1,"rgba(34, 42, 30, 0.45)"),t.fillStyle=n,t.fillRect(0,360,256,152);const s=new Ye(i);return s.wrapS=qe,s.wrapT=Jt,s.colorSpace=ne,s}function X1(){const i=[new Nt(0,0),new Nt(.014,0),new Nt(.014,.032),new Nt(.046,.044),new Nt(.046,.062),new Nt(.028,.072),new Nt(.042,.088),new Nt(.042,.106),new Nt(.025,.118),new Nt(.022,.142),new Nt(0,.146)];return new ro(i,12)}function q1(i,t,e,n,s=22,o=5,r=0){const a=[],u=new C().subVectors(t,i),l=new C(-u.z,0,u.x).normalize();for(let f=0;f<=8;f++){const h=f/8,g=new C().lerpVectors(i,t,h),v=4*h*(1-h);g.y-=e*v,r!==0&&g.addScaledVector(l,r*v),a.push(g)}const d=new wn(a);return new Yn(d,s,n,o,!1)}function Y1(i,t,e,n,s){const o=new ue,r=-t*.24,a=new it(new Ot(i,.068,.062),e);a.position.set(r,0,0),a.castShadow=!0,o.add(a);const c=new it(new ce(.125,.128,.075,14),e);o.add(c);const u=new Ot(.028,.58,.012);for(const f of[-1,1]){const h=new it(u,e),g=r+f*(i*.34);h.position.set(g*.5,-.22,f*.025),h.rotation.z=Math.atan2(g,.44),o.add(h)}const l=[r-i*.42,r-i*.14,r+i*.14,r+i*.42],d=[];for(const f of l){const h=new it(n,s);h.position.set(f,.034,0),h.castShadow=!0,o.add(h);const g=new Ae;g.position.set(f,.17,0),o.add(g),d.push(g)}return{armGroup:o,pinTips:d}}function $1(i,t,e,n,s){const o=new ue,r=-i*.34;for(const f of[.16,-.18]){const h=new it(new ce(.124,.126,.042,16),e);h.position.y=f,o.add(h);const g=new it(new Ot(.28,.036,.045),e);g.position.set(r*.5,f,0),o.add(g)}const a=new it(new ce(.215,.21,.68,20),t);a.position.set(r,0,0),a.castShadow=!0,a.receiveShadow=!0,o.add(a);const c=new Ot(.016,.52,.045);for(let f=0;f<8;f++){const h=f/8*Math.PI*2,g=new it(c,t);g.position.set(r+Math.cos(h)*.218,-.02,Math.sin(h)*.218),g.rotation.y=-h,o.add(g)}const u=new it(new ce(.232,.232,.045,20),t);u.position.set(r,.345,0),o.add(u);const l=new it(new ce(.19,.228,.045,20),t);l.position.set(r,.385,0),o.add(l);const d=new ce(.02,.028,.16,10);for(const[f,h,g]of[[-.08,.06,.15],[.08,.06,-.15],[-.06,-.1,.1],[.06,-.1,-.1]]){const v=new it(d,n);v.position.set(r+f,.47,h),v.rotation.z=g,o.add(v);const m=new wn([new C(r+f,.54,h),new C(r+f*1.4,.72,h*.6),new C(r*.5+f*1.8,.85,h*.2)]),p=new it(new Yn(m,10,.009,5,!1),s);o.add(p)}return o}function Z1(i,t,e,n){const s=new ue,o=-i,r=new it(new ce(.145,.148,.11,16),t);s.add(r);const a=new it(new Ot(.42,.025,.025),t);a.position.set(o*.22,-.09,0),a.rotation.z=o*.42,s.add(a);const c=new wn([new C(o*.11,0,0),new C(o*.46,.18,0),new C(o*.78,.27,0),new C(o*.95,.25,0)]),u=new it(new Yn(c,14,.021,8,!1),t);u.castShadow=!0,s.add(u);const l=new ue;l.position.set(o*.96,.24,0),l.rotation.z=-o*.18;const d=new it(new Ot(.38,.065,.16),e);d.position.set(o*.1,.015,0),d.castShadow=!0,l.add(d);const f=new it(new Ns(.082,12,8,0,Math.PI*2,0,Math.PI*.55),e);f.scale.set(1.2,.65,.98),f.position.set(o*.27,-.005,0),l.add(f);const h=new it(new Ot(.28,.042,.11),n);h.position.set(o*.12,-.018,0),l.add(h);const g=new Ae;return g.position.set(o*.12,-.055,0),l.add(g),s.add(l),{lampGroup:s,bulbMarker:g}}function K1(){const i=[];for(const t of $n){if(t.sEnd<0||t.sStart>70)continue;const e=(t.sStart+t.sEnd)*.5,n=t.side*(jt.WALL_LINE+t.setback+.1);i.push({side:t.side,s:e,lotId:t.id,position:ie(e,n,5.1,!0)})}return i}function J1(i,t,e,n){const s=new ue;s.name="UtilityNetwork";const o=y=>(typeof n=="function"&&n(y,e),y),r=me(202604),a=z1(i?.concrete_pole),c=a.map||W1(),u=o(new Ft({color:13684940,map:c,roughnessMap:a.roughnessMap||null,bumpMap:a.bumpMap||c,bumpScale:.015,roughness:.88,metalness:.02})),l=o(new Ft({color:10134186,metalness:.72,roughness:.42})),d=o(new Ft({color:7765896,metalness:.42,roughness:.54})),f=o(new Ft({color:1777187,metalness:.15,roughness:.58})),h=o(new Ft({color:16053744,roughness:.14,metalness:.05})),g=o(new Ft({color:2501682,metalness:.48,roughness:.46})),v=new Ft({color:16770232,emissive:16762490,emissiveIntensity:16,roughness:.2,metalness:0}),m=new Ft({color:1053205,roughness:.56,metalness:.08}),p=G1(),_=o(new Ft({map:p,roughness:.42,metalness:.08})),M=X1(),x=[];let T=0;Iu.forEach((y,w)=>{const I=Pe(y.s),L=new ue,k=ie(y.s,y.u,0,!0);L.position.copy(k),L.quaternion.copy(H1(I));const q=y.hasTransformer?le(r,10.8,11.2):le(r,10.2,10.7),H=.15,G=q+H,F=new it(new ce(.095,.175,G,20,4),u);F.position.y=G*.5-H,F.castShadow=!0,F.receiveShadow=!0,L.add(F);const X=new it(new fr(.096,.08,16),u);X.position.y=q+.04,L.add(X);const W=pi.lerp(.175,.095,(1.15+H)/G)+.004,tt=pi.lerp(.175,.095,(1.95+H)/G)+.004,K=new it(new ce(tt,W,.8,20,1,!1),_);K.position.y=1.55,K.castShadow=!0,K.receiveShadow=!0,L.add(K);for(const[at,At]of[[1.16,W+.003],[1.94,tt+.003]]){const bt=new it(new ce(At,At,.016,18),l);bt.position.y=at,L.add(bt)}const st=V1(`桜路${12+w*7}`),A=new it(new Ot(.075,.21,.008),o(new Ft({map:st,roughness:.42,metalness:.25})));A.position.set(-y.side*(tt-.004),2.22,.03),A.rotation.y=y.side<0?Math.PI*.5:-Math.PI*.5,L.add(A);const O=new ce(.0085,.0085,.16,6),$=new ce(.0085,.0085,.035,6);for(let at=2.35,At=0;at<9.2;at+=.42,At++){const bt=At%2===0?1:-1,Dt=pi.lerp(.175,.095,(at+H)/G),gt=new it(O,l);gt.rotation.x=Math.PI*.5,gt.position.set(0,at,bt*(Dt+.065)),L.add(gt);const D=new it($,l);D.position.set(0,at+.015,bt*(Dt+.14)),L.add(D)}const B=new it(new ce(.012,.012,6.2,6),f);B.position.set(y.side*.13,3.1,.02),L.add(B);const V=new it(new Ot(.13,.22,.09),d);V.position.set(-y.side*.13,3.25,-.03),L.add(V);const Z=y.hasTransformer||w===1||w===2?[7.4,8.6,9.65]:[7.6,9.35],j=[];for(let at=0;at<Z.length;at++){const At=Z[at],bt=at===Z.length-1?1.56:1.38,{armGroup:Dt,pinTips:gt}=Y1(bt,y.side,l,M,h);Dt.position.y=At,L.add(Dt),j.push(gt)}const St=new Ae;St.position.set(-y.side*.14,6.45,0),L.add(St);const mt=new it(new bn(.145,.011,6,16),l);if(mt.rotation.x=Math.PI*.5,mt.position.y=6.45,L.add(mt),y.hasTransformer){const at=$1(y.side,d,l,h,m);at.position.y=7.8,L.add(at);const At=new it(new ce(.095,.095,.52,12),f);At.rotation.x=Math.PI*.5,At.position.set(-y.side*.21,6.18,.05),At.castShadow=!0,L.add(At);const bt=new it(new bn(.21,.011,6,20),m);bt.rotation.y=Math.PI*.5,bt.position.set(-y.side*.22,6.08,-.28),L.add(bt)}let ht=null;if(y.hasLamp){const at=Z1(y.side,l,g,v);at.lampGroup.position.y=5.15,L.add(at.lampGroup),ht=at.bulbMarker}if(y.hasGuyWire){const at=y.s+2.55,At=ie(at,y.u+y.side*.03,-.02,!0),bt=new C(0,6.9,0);L.updateMatrixWorld(!0),bt.applyMatrix4(L.matrixWorld);const Dt=new Ga(bt,At),gt=new it(new Yn(Dt,4,.008,6,!1),l);s.add(gt);const D=new C().lerpVectors(At,bt,.02),P=new C().lerpVectors(At,bt,.27),J=new Ga(D,P),ut=new it(new Yn(J,4,.024,10,!1),_);s.add(ut)}if(s.add(L),L.updateMatrixWorld(!0),ht){const at=new C;ht.getWorldPosition(at),t.lightAnchors.push({type:"streetlamp",position:at,color:nn.LAMP_WARM_HEX,intensity:14,distance:16.5,castShadow:T<2}),T++}t.colliders.push({minX:k.x-.24,maxX:k.x+.24,minZ:k.z-.24,maxZ:k.z+.24});const U=j.map(at=>at.map(At=>{const bt=new C;return At.getWorldPosition(bt),bt})),dt=new C;St.getWorldPosition(dt),x.push({spot:y,baseWorld:k,poleHeight:q,tiersWorld:U,dropRackWorld:dt})});const S=[],b=(y,w,I,L,k=22,q=0)=>{S.push(q1(y,w,I,L,k,5,q))};for(let y=0;y<x.length-1;y++){const w=x[y],I=x[y+1],L=w.tiersWorld[w.tiersWorld.length-1],k=I.tiersWorld[I.tiersWorld.length-1],q=w.tiersWorld.length>=3?w.tiersWorld[1]:w.tiersWorld[0],H=I.tiersWorld.length>=3?I.tiersWorld[1]:I.tiersWorld[0],G=w.tiersWorld[0],F=I.tiersWorld[0];for(let tt=0;tt<3;tt++){const K=Math.min(tt,L.length-1),st=Math.min(tt,k.length-1);b(L[K],k[st],.28+tt*.018,.009,24)}for(let tt=0;tt<3;tt++){const K=Math.min(tt+1,q.length-1),st=Math.min(tt+1,H.length-1);b(q[K],H[st],.42+tt*.025,.01,24)}const X=w.dropRackWorld.clone().add(new C(0,.16,0)),W=I.dropRackWorld.clone().add(new C(0,.16,0));b(X,W,.52,.018,24),b(X.clone().add(new C(0,.06,0)),W.clone().add(new C(0,.06,0)),.46,.0065,20),b(G[0],F[F.length-1],.5,.0085,22,.04),b(G[G.length-1],F[0],.54,.0085,22,-.04),b(G[1],F[1],.45,.0105,22),b(w.dropRackWorld.clone().add(new C(0,-.16,0)),I.dropRackWorld.clone().add(new C(0,-.14,0)),.57,.011,22)}const R=x[x.length-1];if(R){const y=ie(82,-2.02,0,!0);for(let w=0;w<4;w++){const I=R.tiersWorld[R.tiersWorld.length-1][w],L=new C(y.x+(w-1.5)*.36,9.4,y.z);b(I,L,.3,.009,18)}b(R.dropRackWorld,new C(y.x,6.5,y.z),.48,.016,18)}if(x.length>=2){const y=x[0],w=x[1],I=[{p:w.tiersWorld[2][0],to:ie(4.2,-5.8,10.6,!1),sag:.24,r:.014},{p:w.tiersWorld[2][1],to:ie(3,-6.4,10.9,!1),sag:.26,r:.011},{p:w.tiersWorld[1][0],to:ie(5.8,-5.4,9.2,!1),sag:.32,r:.015},{p:w.dropRackWorld,to:ie(6.5,-5.2,7.6,!1),sag:.36,r:.013},{p:w.tiersWorld[1][3],to:ie(7.8,5.2,8.9,!1),sag:.34,r:.01},{p:w.tiersWorld[0][2],to:ie(10.5,4.9,7.8,!1),sag:.3,r:.009},{p:y.tiersWorld[1][1],to:ie(6,-5,9.6,!1),sag:.38,r:.011},{p:y.tiersWorld[0][0],to:ie(9.4,-4.6,8.1,!1),sag:.34,r:.009}];for(const L of I)b(L.p,L.to,L.sag,L.r,18)}const E=t?.wireAnchors?.length>0?t.wireAnchors:K1();for(let y=0;y<E.length;y++){const w=E[y];if(!w?.position)continue;let I=x[0],L=1/0;for(const W of x){const tt=Math.abs(W.spot.s-w.s)+(W.spot.side===w.side?0:3.5);tt<L&&(L=tt,I=W)}if(!I)continue;const k=I.dropRackWorld.clone().add(new C(0,.05,0)),q=I.dropRackWorld.clone().add(new C(0,-.06,.04)),H=w.position.clone(),G=w.position.clone().add(new C(0,-.05,.05)),F=.18+y%3*.05,X=F+.04;b(k,H,F,.0065,16),b(q,G,X,.0062,16)}if(S.length>0){const y=ii(S,!1),w=new it(y,m);w.castShadow=!0,s.add(w);for(const I of S)I.dispose()}return{group:s}}function zl(i){return i?i.isTexture?{map:i}:i:{}}function Hl(i){const t=document.createElement("canvas");t.width=256,t.height=512;const e=t.getContext("2d"),n=me(i?4101:4202);if(e.fillStyle=i?"#241c17":"#2c2621",e.fillRect(0,0,256,512),i){for(let o=0;o<520;o++){const r=n()*256,a=n()*512,c=10+n()*22,u=20+n()*48,l=Math.floor(24+n()*28);e.fillStyle=`rgb(${l+10}, ${l+4}, ${l})`,e.fillRect(r,a,c,u),e.strokeStyle="rgba(8, 6, 5, 0.88)",e.lineWidth=2.4,e.strokeRect(r,a,c,u)}for(let o=0;o<90;o++){const r=n()*256,a=n()*512;e.fillStyle="rgba(10, 8, 7, 0.72)",e.fillRect(r,a,2+n()*4,34+n()*86)}}else{for(let o=0;o<720;o++){const r=n()*256,a=n()*512,c=Math.floor(34+n()*28);e.fillStyle=`rgba(${c+6}, ${c+3}, ${c}, 0.42)`,e.fillRect(r,a,4+n()*14,12+n()*38)}for(let o=0;o<120;o++){const r=n()*256,a=n()*512;e.fillStyle="rgba(14, 12, 10, 0.48)",e.fillRect(r,a,1.5+n()*2.5,24+n()*64)}}const s=new Ye(t);return s.wrapS=qe,s.wrapT=qe,s.repeat.set(2,4),s.colorSpace=ne,s}function j1(){const t=document.createElement("canvas");t.width=256,t.height=256;const e=t.getContext("2d"),n=document.createElement("canvas");n.width=256,n.height=256;const s=n.getContext("2d"),o=me(7711);e.fillStyle="#142917",e.fillRect(0,0,256,256),s.fillStyle="#000000",s.fillRect(0,0,256,256);const r=256*.5,a=256*.54;for(let l=0;l<340;l++){const d=o()*Math.PI*2,f=36+o()*82,h=4+o()*20,g=r+Math.cos(d)*h,v=a+Math.sin(d)*h,m=g+Math.cos(d+(o()-.5)*.18)*f,p=v+Math.sin(d+(o()-.5)*.18)*f,_=Math.floor(42+o()*34),M=Math.floor(20+o()*18),x=Math.floor(18+o()*14);e.strokeStyle=`rgb(${M},${_},${x})`,e.lineWidth=2.5,e.beginPath(),e.moveTo(g,v),e.lineTo(m,p),e.stroke(),s.strokeStyle="#ffffff",s.lineWidth=2.7,s.beginPath(),s.moveTo(g,v),s.lineTo(m,p),s.stroke()}const c=new Ye(t);c.colorSpace=ne;const u=new Ye(n);return{map:c,alphaMap:u}}function Q1(){const t=document.createElement("canvas");t.width=256,t.height=256;const e=t.getContext("2d"),n=document.createElement("canvas");n.width=256,n.height=256;const s=n.getContext("2d"),o=me(7722);e.fillStyle="#183016",e.fillRect(0,0,256,256),s.fillStyle="#000000",s.fillRect(0,0,256,256);for(let c=0;c<46;c++){const u=o()*Math.PI*2,l=12+o()*70,d=256*.5+Math.cos(u)*l,f=256*.5+Math.sin(u)*l,h=14+o()*14,g=7+o()*7;e.save(),e.translate(d,f),e.rotate(u);const v=Math.floor(46+o()*38);e.fillStyle=`rgb(${Math.floor(v*.52)},${v},${Math.floor(v*.42)})`,e.beginPath(),e.ellipse(0,0,h,g,0,0,Math.PI*2),e.fill(),e.restore(),s.save(),s.translate(d,f),s.rotate(u),s.fillStyle="#ffffff",s.beginPath(),s.ellipse(0,0,h,g,0,0,Math.PI*2),s.fill(),s.restore()}const r=new Ye(t);r.colorSpace=ne;const a=new Ye(n);return{map:r,alphaMap:a}}function xs(i,t,e,n,s,o=!1){const r=i.getSpacedPoints(t),a=[];for(let m=0;m<=t;m++)a.push(i.getTangentAt(m/t).normalize());const c=new Array(t+1),u=new Array(t+1),l=Math.abs(a[0].y)<.9?new C(0,1,0):new C(1,0,0);c[0]=new C().crossVectors(a[0],l).normalize(),u[0]=new C().crossVectors(a[0],c[0]).normalize();for(let m=1;m<=t;m++){const p=new C().crossVectors(a[m-1],a[m]);if(p.lengthSq()>1e-8){p.normalize();const _=Math.acos(Gt(a[m-1].dot(a[m]),-1,1));c[m]=c[m-1].clone().applyAxisAngle(p,_).normalize()}else c[m]=c[m-1].clone();u[m]=new C().crossVectors(a[m],c[m]).normalize()}const d=[],f=[],h=[],g=[];for(let m=0;m<=t;m++){const p=m/t;let _=pi.lerp(n,s,Math.pow(p,.85));o&&p<.16&&(_*=1+.36*Math.pow(1-p/.16,2));const M=r[m],x=c[m],T=u[m];for(let S=0;S<=e;S++){const b=S/e,R=b*Math.PI*2,E=1+.045*Math.sin(R*4+p*12),y=Math.cos(R),w=Math.sin(R),I=x.x*y+T.x*w,L=x.y*y+T.y*w,k=x.z*y+T.z*w;d.push(M.x+I*_*E,M.y+L*_*E,M.z+k*_*E),f.push(I,L,k),h.push(b,p*3)}}for(let m=0;m<t;m++)for(let p=0;p<e;p++){const _=m*(e+1)+p,M=(m+1)*(e+1)+p,x=(m+1)*(e+1)+(p+1),T=m*(e+1)+(p+1);g.push(_,M,T),g.push(M,x,T)}const v=new xe;return v.setAttribute("position",new te(d,3)),v.setAttribute("normal",new te(f,3)),v.setAttribute("uv",new te(h,2)),v.setIndex(g),v}function Gl(i=.56,t=.42){const e=[],n=[],s=[],o=[];let r=0;const a=(u,l,d,f,h)=>{const g=f*.5,v=h*.5,m=[[-g,-v-d,0,0,0],[g,-v-d,0,1,0],[g,v,0,1,1],[-g,v,0,0,1]],p=new ke(l,u,0,"YXZ"),_=new Ce().setFromEuler(p);for(const[M,x,T,S,b]of m){const R=new C(M,x,T).applyQuaternion(_);e.push(R.x,R.y,R.z);const E=new C(R.x,R.y+.35,R.z).normalize();n.push(E.x,E.y,E.z),s.push(S,b)}o.push(r,r+1,r+2,r,r+2,r+3),r+=4};a(.25,.36,.02,i*1.12,t*1.1),a(Math.PI*.5+.18,-.34,.02,i*1.12,t*1.1);const c=new xe;return c.setAttribute("position",new te(e,3)),c.setAttribute("normal",new te(n,3)),c.setAttribute("uv",new te(s,2)),c.setIndex(o),c}function Vl(i,t,e,n=.022){const s=i.customProgramCacheKey?i.customProgramCacheKey.bind(i):()=>"";i.customProgramCacheKey=()=>`${s()}|foliageSway_${n.toFixed(3)}`;const o=i.onBeforeCompile;i.onBeforeCompile=(r,a)=>{o&&o(r,a),r.uniforms.uGiTime=t?.uGiTime||e,r.vertexShader.includes("uGiTime")||(r.vertexShader=`uniform float uGiTime;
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
      #endif`)}}function tv(i,t,e,n){const s=new ue;s.name="AlleyFoliage";const o=me(5150),r={value:0},a=(A,O={})=>(typeof n=="function"&&n(A,e,O),A),c=Hl(!0),u=Hl(!1),l=a(new Ft({color:4931897,map:c,bumpMap:c,bumpScale:.032,roughness:.92,metalness:0,envMapIntensity:.35})),d=a(new Ft({color:4931897,map:u,bumpMap:u,bumpScale:.02,roughness:.92,metalness:0,envMapIntensity:.35})),f=zl(i?.pine_needles),h=!f.map||!f.alphaMap?j1():null,g=f.map||h.map,v=f.alphaMap||h.alphaMap,m=zl(i?.broadleaf),p=!m.map||!m.alphaMap?Q1():null,_=m.map||p.map,M=m.alphaMap||p.alphaMap,x=new Qc({color:9348744,map:g,alphaMap:v,alphaTest:.36,side:Qe});Vl(x,e,r,.016);const T=new Qc({color:8166004,map:_,alphaMap:M,alphaTest:.38,side:Qe});Vl(T,e,r,.024);const S=[],b=[],R=[],E=[],y=new Ae,w=(A,O,$=1.48)=>{for(let B=0;B<$n.length;B++){const V=$n[B];if(V.side===O&&A>=V.sStart-.5&&A<=V.sEnd+.5)return V.fenceHeight??$}return $},I=(A,O,$=1.48,B=0)=>{const{s:V,u:Z,frame:j}=Wi(A.x,A.z),St=w(V,O,$),mt=Ln(V,O*jt.WALL_LINE),ht=A.y-mt,U=jt.WALL_LINE+.38+B,dt=St+.36+B*.8;if(ht<dt&&O*Z<U){const at=U-O*Z;A.addScaledVector(j.right,O*at)}return A},L=(A,O,$,B,V,Z=0)=>{y.position.copy(O),y.rotation.copy(B),y.scale.copy($),y.updateMatrix();const j=new Kt().setRGB(Gt(V+Z*.05,.4,.92),Gt(V+Z*.03,.44,.96),Gt(V-Z*.04,.36,.88));A.push({matrix:y.matrix.clone(),color:j})};function k(A){const O=A.treePocket,$=A.side,B=O.leanOver||1.25,V=$*(jt.WALL_LINE+Math.min(A.setback*.56,.86)),Z=ie(O.s,V,-.05,!0),j=Pe(O.s),St=j.right.clone().multiplyScalar(-$),mt=j.tangent.clone(),ht=A.fenceHeight||1.46,U=A.id==="L2"?-.78:A.id==="R2"?1.15:0,dt=A.id==="L2"?B*.84:A.id==="R2"?B*.72:B*.85,at=A.id==="L7"?4.45:A.id==="L2"?4.85:5.45,At=A.id==="L2"?.185:A.id==="R2"?.178:.165,bt=Z.clone(),Dt=Z.clone().addScaledVector(St,-.18).add(new C(0,.95,0)).addScaledVector(mt,U*.25),gt=Z.clone().addScaledVector(St,.28).add(new C(0,1.88,0)).addScaledVector(mt,U*.48),D=Z.clone().addScaledVector(St,dt*.64).add(new C(0,at*.54,0)).addScaledVector(mt,U*.72),P=Z.clone().addScaledVector(St,dt*.44).add(new C(0,at*.72,0)).addScaledVector(mt,U*.86),J=Z.clone().addScaledVector(St,dt*.76).add(new C(0,at*.88,0)).addScaledVector(mt,U*.95),ut=Z.clone().addScaledVector(St,dt*.58).add(new C(0,at,0)).addScaledVector(mt,U);for(const Ct of[Dt,gt,D,P,J,ut])I(Ct,$,ht,.08);const vt=new wn([bt,Dt,gt,D,P,J,ut]);S.push(xs(vt,26,10,At,.046,!0));const ct=A.id==="L7"?.6:.72,Ut=[{t:.36,fwdOff:-.92,inOff:.92,yOff:.24,rad:.8,count:Math.round(42*ct)},{t:.44,fwdOff:.82,inOff:.64,yOff:.2,rad:.76,count:Math.round(40*ct)},{t:.54,fwdOff:-.34,inOff:1.24,yOff:.22,rad:.94,count:Math.round(52*ct)},{t:.63,fwdOff:.7,inOff:.54,yOff:.2,rad:.78,count:Math.round(42*ct)},{t:.72,fwdOff:-.66,inOff:.94,yOff:.2,rad:.86,count:Math.round(48*ct)},{t:.8,fwdOff:.52,inOff:.46,yOff:.18,rad:.74,count:Math.round(40*ct)},{t:.88,fwdOff:-.2,inOff:.76,yOff:.2,rad:.82,count:Math.round(42*ct)},{t:.94,fwdOff:.34,inOff:.24,yOff:.16,rad:.72,count:Math.round(36*ct)},{t:1,fwdOff:-.05,inOff:.4,yOff:.18,rad:.9,count:Math.round(48*ct)}];for(const Ct of Ut){const It=vt.getPointAt(Ct.t),kt=It.clone().addScaledVector(St,Ct.inOff*.52).addScaledVector(mt,Ct.fwdOff*.52).add(new C(0,Ct.yOff*.35,0)),nt=It.clone().addScaledVector(St,Ct.inOff).addScaledVector(mt,Ct.fwdOff).add(new C(0,Ct.yOff,0));I(kt,$,ht,.06),I(nt,$,ht,.1);const Tt=new wn([It,kt,nt]);S.push(xs(Tt,10,7,.056,.018));for(let Q=0;Q<4;Q++){const ft=Q/4*Math.PI*2+o()*.65,pt=nt.clone().add(new C(Math.cos(ft)*Ct.rad*.66,le(o,-.03,.05),Math.sin(ft)*Ct.rad*.66));I(pt,$,ht,.08);const Rt=new wn([kt.clone().lerp(nt,.65),pt]);S.push(xs(Rt,5,5,.02,.007))}for(let Q=0;Q<Ct.count;Q++){const ft=Math.pow(o(),.58)*Ct.rad,pt=o()*Math.PI*2,Rt=(1-ft/Ct.rad*(ft/Ct.rad))*.22+le(o,-.06,.06),Et=nt.clone().add(new C(Math.cos(pt)*ft,Rt,Math.sin(pt)*ft));I(Et,$,ht,.08);const Mt=le(o,.42,.68),z=pi.lerp(.54,.92,Gt((Rt+.07)/.28,0,1)),et=Rt>.12?.5:0;L(R,Et,new C(Mt,Mt*le(o,.58,.78),Mt),new ke(le(o,-.18,.18),o()*Math.PI*2,le(o,-.18,.18)),z,et)}}}function q(A){const O=A.treePocket,$=A.side,B=O.leanOver||1.1,V=A.fenceHeight||1.5,Z=$*(jt.WALL_LINE+Math.max(.46,Math.min(A.setback*.54,.66))),j=ie(O.s,Z,-.04,!0),St=Pe(O.s),mt=St.right.clone().multiplyScalar(-$),ht=St.tangent.clone(),U=3;for(let dt=0;dt<U;dt++){const at=(dt-1)*.55+le(o,-.15,.15),At=le(o,4.2,5.5),bt=B*le(o,.75,1.12),Dt=j.clone(),gt=j.clone().addScaledVector(mt,bt*.14).addScaledVector(ht,at*.3).add(new C(0,Math.max(V+.4,At*.38),0)),D=j.clone().addScaledVector(mt,bt*.66).addScaledVector(ht,at*.75).add(new C(0,At*.72,0)),P=j.clone().addScaledVector(mt,bt).addScaledVector(ht,at).add(new C(0,At,0));I(gt,$,V,.08),I(D,$,V,.08);const J=new wn([Dt,gt,D,P]);b.push(xs(J,14,7,.076,.017,!0));for(let ut=0;ut<4;ut++){const vt=.54+ut*.13,ct=J.getPointAt(Gt(vt,0,1)),Ut=new C(mt.x*le(o,.35,.85)+ht.x*le(o,-.65,.65),le(o,.25,.65),mt.z*le(o,.35,.85)+ht.z*le(o,-.65,.65)),Ct=ct.clone().add(Ut);I(Ct,$,V,.1),b.push(xs(new wn([ct,Ct]),6,5,.024,.008));const It=14;for(let kt=0;kt<It;kt++){const nt=new C(le(o,-.44,.44),le(o,-.2,.34),le(o,-.44,.44)),Tt=Ct.clone().add(nt);I(Tt,$,V,.08);const Q=le(o,.44,.7),ft=pi.lerp(.56,.92,Gt((nt.y+.2)/.54,0,1));L(E,Tt,new C(Q,Q*.92,Q),new ke(le(o,-.45,.45),o()*Math.PI*2,le(o,-.45,.45)),ft,nt.y>.1?.35:0)}}}}function H(A,O,$,B=1.1,V=.26){const Z=Pe(A),j=O*(jt.WALL_LINE+.48),St=ie(A,j,-.02,!0),mt=Z.right.clone().multiplyScalar(-O),ht=6;for(let U=0;U<ht;U++){const dt=le(o,-B*.45,B*.45),at=St.clone().addScaledVector(Z.tangent,dt),At=w(A+dt,O,$),bt=At+le(o,.44,.86),Dt=le(o,.14,V+.22),gt=at.clone().addScaledVector(mt,.05).add(new C(0,At+.36,0)),D=at.clone().addScaledVector(mt,Dt).add(new C(0,bt,0));I(gt,O,At,.06),I(D,O,At,.06),b.push(xs(new wn([at,gt,D]),6,5,.024,.007));for(let P=0;P<10;P++){const J=le(o,.56,1.04),ut=gt.clone().lerp(D,Gt((J-.5)*2,0,1)).add(new C(le(o,-.24,.24),le(o,-.06,.2),le(o,-.24,.24))),vt=Wi(ut.x,ut.z),ct=Ln(vt.s,O*jt.WALL_LINE),Ut=ut.y-ct,Ct=w(vt.s,O,At);O*vt.u<jt.WALL_LINE+.42&&Ut<Ct+.42&&(ut.y=ct+Ct+.44+le(o,0,.12)),I(ut,O,Ct,.08);const It=le(o,.34,.54),kt=pi.lerp(.56,.9,Gt((ut.y-(ct+Ct))/.8,0,1));L(E,ut,new C(It,It*.88,It),new ke(le(o,-.4,.4),o()*Math.PI*2,le(o,-.4,.4)),kt,.15)}}}for(const A of $n){if(!A.treePocket)continue;const O=A.treePocket.kind;O==="hero_pine"?k(A):O==="broadleaf"?q(A):O==="shrub"&&H(A.treePocket.s,A.side,A.fenceHeight,1.25,.28)}const G=[{s:14.3,side:-1,h:1.46,w:1.15,spill:.26},{s:17.8,side:-1,h:1.46,w:1.3,spill:.25},{s:13.4,side:1,h:1.44,w:1.45,spill:.3},{s:16.9,side:1,h:1.44,w:1.4,spill:.28},{s:26.8,side:-1,h:1.58,w:1.2,spill:.24},{s:28,side:1,h:1.54,w:1.3,spill:.26},{s:48.2,side:1,h:1.48,w:1.1,spill:.24}];for(const A of G)H(A.s,A.side,A.h,A.w,A.spill);if(S.length>0){const A=ii(S,!1),O=new it(A,l);O.castShadow=!0,O.receiveShadow=!0,s.add(O);for(const $ of S)$.dispose()}if(b.length>0){const A=ii(b,!1),O=new it(A,d);O.castShadow=!0,O.receiveShadow=!0,s.add(O);for(const $ of b)$.dispose()}function F(A,O,$,B,V){if(A.length===0)return null;const Z=new or(O,$,A.length);for(let j=0;j<A.length;j++)Z.setMatrixAt(j,A[j].matrix),Z.setColorAt(j,A[j].color);return Z.instanceMatrix.needsUpdate=!0,Z.instanceColor&&(Z.instanceColor.needsUpdate=!0),Z.castShadow=!0,Z.receiveShadow=!0,Z.customDepthMaterial=new gc({depthPacking:oc,alphaMap:B,alphaTest:V}),Z}const X=Gl(1,.78),W=F(R,X,x,v,.34);W&&s.add(W);const tt=Gl(.62,.5),K=F(E,tt,T,M,.36);K&&s.add(K);function st(A){r.value=A}return{group:s,update:st}}function Wl(i){return i?i.isTexture?{map:i}:i:{}}function _s(i){const t=new C(0,1,0),e=i.tangent.clone().negate(),n=new Xt().makeBasis(i.right,t,e);return new Ce().setFromRotationMatrix(n)}function ev(){const i=document.createElement("canvas");i.width=256,i.height=256;const t=i.getContext("2d");t.fillStyle="rgb(166, 164, 156)",t.fillRect(0,0,256,256),t.fillStyle="#181a1d",t.beginPath(),t.arc(112,128,88,0,Math.PI*2),t.fill(),t.fillStyle="#929088";for(let s=32;s<=224;s+=9)t.fillRect(20,s,184,4);t.fillStyle="#84827a";for(let s=36;s<=190;s+=26)t.fillRect(s,32,4,194);t.strokeStyle="#6c6961",t.lineWidth=3,t.strokeRect(208,22,36,212),t.fillStyle="#2d4a78",t.fillRect(216,48,20,8);const e=t.createLinearGradient(0,0,0,60);e.addColorStop(0,"rgba(116, 58, 28, 0.58)"),e.addColorStop(1,"rgba(116, 58, 28, 0)"),t.fillStyle=e,t.fillRect(0,0,256,60);const n=new Ye(i);return n.colorSpace=ne,n}function nv(){const i=document.createElement("canvas");i.width=256,i.height=256;const t=i.getContext("2d"),e=me(3321);t.fillStyle="#a8a59c",t.fillRect(0,0,256,256);for(let o=0;o<140;o++){const r=e()*256,a=e()*140;t.fillStyle=`rgba(74, 68, 58, ${.08+e()*.14})`,t.fillRect(r,a,2+e()*4,24+e()*76)}const n=t.createLinearGradient(0,0,0,44);n.addColorStop(0,"rgba(116, 58, 26, 0.65)"),n.addColorStop(1,"rgba(116, 58, 26, 0)"),t.fillStyle=n,t.fillRect(0,0,256,44);const s=new Ye(i);return s.colorSpace=ne,s}function iv(){const t=document.createElement("canvas");t.width=256,t.height=256;const e=t.getContext("2d"),n=document.createElement("canvas");n.width=256,n.height=256;const s=n.getContext("2d"),o=me(8844);e.fillStyle="#183016",e.fillRect(0,0,256,256),s.fillStyle="#000000",s.fillRect(0,0,256,256);for(let c=0;c<40;c++){const u=o()*Math.PI*2,l=12+o()*68,d=128+Math.cos(u)*l,f=128+Math.sin(u)*l,h=14+o()*14,g=7+o()*6;e.save(),e.translate(d,f),e.rotate(u);const v=Math.floor(46+o()*38);e.fillStyle=`rgb(${Math.floor(v*.52)},${v},${Math.floor(v*.42)})`,e.beginPath(),e.ellipse(0,0,h,g,0,0,Math.PI*2),e.fill(),e.restore(),s.save(),s.translate(d,f),s.rotate(u),s.fillStyle="#ffffff",s.beginPath(),s.ellipse(0,0,h,g,0,0,Math.PI*2),s.fill(),s.restore()}const r=new Ye(t);r.colorSpace=ne;const a=new Ye(n);return{map:r,alphaMap:a}}function zo(i,t,e,n=!0){const s=[new Nt(0,0),new Nt(t,0),new Nt(i*.94,e*.84)];return n?(s.push(new Nt(i*1.04,e*.87)),s.push(new Nt(i*1.04,e)),s.push(new Nt(i*.88,e))):(s.push(new Nt(i,e)),s.push(new Nt(i*.88,e))),s.push(new Nt(i*.85,e*.8)),s.push(new Nt(0,e*.78)),new ro(s,18)}function sv(i,t,e,n){const s=new ue;s.name="StreetProps";const o=me(6024),r=(A,O={})=>(typeof n=="function"&&n(A,e,O),A),a=r(new Ft({color:6974566,roughness:.92,metalness:.02,envMapIntensity:.45})),c=r(new Ft({color:1447964,roughness:.78,metalness:.15})),u=nv(),l=r(new Ft({color:11710632,map:u,roughness:.72,metalness:.16,envMapIntensity:.55})),d=Wl(i?.ac_grille),f=d.map||ev(),h=r(new Ft({color:15131868,map:f,bumpMap:d.bumpMap||f,bumpScale:.008,roughnessMap:d.roughnessMap||null,roughness:d.roughnessMap?.96:.7,metalness:.16,envMapIntensity:.55})),g=r(new Ft({color:11710114,roughness:.78,metalness:.03,envMapIntensity:.45})),v=r(new Ft({color:7107192,roughness:.68,metalness:.05})),m=r(new Ft({color:9344670,metalness:.72,roughness:.42,envMapIntensity:.72})),p=new Map;if(Array.isArray(t?.wallZones))for(const A of t.wallZones)A?.lotId&&p.set(A.lotId,A);function _(A){const O=p.get(A.id);return O&&typeof O.wallU=="number"?O.wallU:A.side*jt.WALL_LINE}function M(A=!0,O=1.65){const $=new ue,B=A?.115:0;if(A)for(const ht of[-.24,.24]){const U=new it(new Ot(.11,.125,.34),a);U.position.set(ht,.055,0),U.castShadow=!0,U.receiveShadow=!0,$.add(U);for(const dt of[-.025,.025]){const at=new it(new Ot(.032,.052,.346),c);at.position.set(ht+dt,.056,0),$.add(at)}}const V=new it(new Ot(.78,.56,.29),l);V.position.set(0,B+.28,0),V.castShadow=!0,V.receiveShadow=!0,$.add(V);const Z=new it(new Ot(.795,.022,.305),l);Z.position.set(0,B+.562,0),$.add(Z);const j=new it(new Zn(.74,.52),h);j.position.set(0,B+.28,.147),$.add(j);const St=new it(new bn(.195,.012,8,24),c);St.position.set(-.07,B+.28,.146),$.add(St);for(let ht=0;ht<8;ht++){const U=new it(new Ot(.012,.014,.21),l);U.position.set(-.394,B+.12+ht*.048,0),$.add(U)}const mt=new it(new Ot(.045,.16,.11),l);mt.position.set(.405,B+.16,-.03),$.add(mt);for(const[ht,U]of[[.015,.016],[-.018,.013]]){const dt=new wn([new C(.41,B+.14+ht,-.04),new C(.47,B+.16+ht,-.14),new C(.46,B+.36,-.19),new C(.46,B+O,-.19)]),at=new it(new Yn(dt,16,U,6,!1),g);at.castShadow=!0,$.add(at)}if(A){const ht=new wn([new C(.4,B+.08,-.03),new C(.44,.06,.02),new C(.36,.012,.11),new C(.22,.008,.15)]),U=new it(new Yn(ht,14,.0085,6,!1),v);$.add(U)}return $}for(const A of $n){if(A.sEnd<-2||A.sStart>62)continue;const O=p.get(A.id),$=_(A),B=O?.houseFaceU??A.side*(Math.abs($)+A.setback);if(A.hasACGround){const V=A.id==="R1"?9.38:A.id==="L3"?25.8:Gt(A.gateS+A.side*1.15,A.sStart+.9,A.sEnd-.9),Z=jt.WALL_LINE+.42,j=A.side*Math.max(Z,Math.abs(B)-.18),St=Pe(V),mt=M(!0,1.72);mt.position.copy(ie(V,j,-.005,!0)),mt.quaternion.copy(_s(St)),mt.rotateY(-A.side*Math.PI*.5),s.add(mt)}if(A.hasACEave){const V=A.id==="L1"?5.3:A.id==="R4"?37.85:(A.sStart+A.sEnd)*.5-1.1,Z=A.side*(Math.abs(B)-.16),j=Pe(V),St=M(!1,1.15);St.position.copy(ie(V,Z,3.15,!0)),St.quaternion.copy(_s(j)),St.rotateY(-A.side*Math.PI*.5);for(const mt of[-.24,.24]){const ht=new it(new Ot(.035,.035,.48),m);ht.position.set(mt,-.018,-.11),St.add(ht);const U=new it(new Ot(.035,.36,.035),m);U.position.set(mt,-.18,-.16),St.add(U);const dt=new it(new Ot(.028,.36,.028),m);dt.position.set(mt,-.15,-.05),dt.rotation.x=.72,St.add(dt)}s.add(St)}}const x=[r(new Ft({color:8143661,roughness:.72,metalness:.02})),r(new Ft({color:2241094,roughness:.34,metalness:.06})),r(new Ft({color:8026994,roughness:.72,metalness:.02})),r(new Ft({color:4078136,roughness:.72,metalness:.02}))],T=r(new Ft({color:2103828,roughness:.96,metalness:0})),S=Wl(i?.broadleaf),b=!S.map||!S.alphaMap?iv():null,R=S.map||b.map,E=S.alphaMap||b.alphaMap,y=r(new Ft({color:8298612,map:R,alphaMap:E,alphaTest:.36,side:Qe,roughness:.62,metalness:0,envMapIntensity:.4}),{capillaryWet:!1}),w=r(new Ft({color:3096098,roughness:.85,metalness:0})),I=new xe;{const A=[],O=[],$=[],B=[],V=(Z,j,St,mt)=>{const ht=A.length/3,U=new Ce().setFromEuler(new ke(j,Z,0,"YXZ")),dt=[[-St*.5,0,0,0,0],[St*.5,0,0,1,0],[St*.5,mt,0,1,1],[-St*.5,mt,0,0,1]];for(const[at,At,bt,Dt,gt]of dt){const D=new C(at,At,bt).applyQuaternion(U);A.push(D.x,D.y,D.z);const P=new C(D.x,D.y+.3,D.z).normalize();O.push(P.x,P.y,P.z),$.push(Dt,gt)}B.push(ht,ht+1,ht+2,ht,ht+2,ht+3)};V(0,.38,.24,.28),V(Math.PI*.5,-.35,.24,.28),I.setAttribute("position",new te(A,3)),I.setAttribute("normal",new te(O,3)),I.setAttribute("uv",new te($,2)),I.setIndex(B)}const L=[zo(.135,.095,.22,!0),zo(.165,.115,.27,!0),zo(.11,.085,.18,!1),zo(.15,.125,.15,!0)],k=[],q=new Ae,H={"-1":$n.filter(A=>A.side===-1).map(A=>A.gateS),1:$n.filter(A=>A.side===1).map(A=>A.gateS)};function G(A,O){const B=Math.floor((A-jt.S_MIN)/.6),V=jt.S_MIN+(B+.5)*.6,j=(H[String(O)]||[]).some(St=>Math.abs(St-V)<.31||Math.abs(St+1.6-V)<.3);return B%7===3||j}function F(A,O,$=1,B=0,V=!1){const Z=Math.sign(O)||1;let j=A,St=O;Math.abs(O)<jt.WALL_LINE&&(St=Z*Gt(Math.abs(O),2.06,2.12),G(j,Z)&&(G(j+.6,Z)?G(j-.6,Z)||(j-=.6):j+=.6));const mt=ie(j,St,-.002,!0),ht=new ue;ht.position.copy(mt),ht.rotation.y=o()*Math.PI*2,ht.scale.setScalar($);const U=[.22,.27,.18,.15][B%4],dt=[.135,.165,.11,.15][B%4],at=new it(L[B%L.length],x[B%x.length]);at.castShadow=!0,at.receiveShadow=!0,ht.add(at);const At=new it(new ce(dt*.84,dt*.8,.025,14),T);At.position.y=U*.83,ht.add(At);const bt=V?5:4,Dt=[];for(let gt=0;gt<bt;gt++){const D=gt/bt*Math.PI*2+o()*.6,P=le(o,.02,dt*.55),J=V?le(o,.28,.55):le(o,.14,.3),ut=Math.cos(D)*P,vt=Math.sin(D)*P,ct=ut+Math.cos(D)*le(o,.04,.13),Ut=vt+Math.sin(D)*le(o,.04,.13),Ct=U*.84,It=new wn([new C(ut,Ct,vt),new C((ut+ct)*.5,Ct+J*.55,(vt+Ut)*.5),new C(ct,Ct+J,Ut)]),kt=new it(new Yn(It,5,.006,4,!1),w);ht.add(kt),Dt.push(new C(ct,Ct+J*.72,Ut)),Dt.push(new C((ut+ct)*.5,Ct+J*.45,(vt+Ut)*.5))}s.add(ht),ht.updateMatrixWorld(!0);for(const gt of Dt){const D=gt.clone().applyMatrix4(ht.matrixWorld),P=$*(V?le(o,.82,1.25):le(o,.68,1.05));q.position.copy(D),q.rotation.set(le(o,-.35,.35),o()*Math.PI*2,le(o,-.35,.35)),q.scale.setScalar(P),q.updateMatrix();const J=le(o,.64,.94);k.push({matrix:q.matrix.clone(),color:new Kt(J*.95,J*1.02,J*.88)})}}const X=[{s:8.85,u:2.6,sc:1.02,idx:0,tall:!0},{s:9.08,u:2.52,sc:.86,idx:2,tall:!1},{s:9.96,u:2.58,sc:1.08,idx:1,tall:!0},{s:10.22,u:2.52,sc:.84,idx:0,tall:!1},{s:9.48,u:2.09,sc:.96,idx:0,tall:!1},{s:9.7,u:2.11,sc:.78,idx:3,tall:!1},{s:12.36,u:2.08,sc:1.04,idx:0,tall:!0},{s:12.64,u:2.11,sc:.84,idx:2,tall:!1},{s:13.64,u:2.08,sc:.96,idx:0,tall:!0},{s:13.94,u:2.1,sc:1,idx:2,tall:!0},{s:14.26,u:2.09,sc:.82,idx:1,tall:!1},{s:6.46,u:-2.09,sc:.94,idx:0,tall:!0},{s:6.72,u:-2.11,sc:.78,idx:2,tall:!1},{s:11.74,u:-2.08,sc:1.02,idx:0,tall:!0},{s:12.02,u:-2.1,sc:.82,idx:3,tall:!1},{s:13.68,u:-2.09,sc:.9,idx:1,tall:!1},{s:23.62,u:-2.09,sc:.96,idx:0,tall:!0},{s:23.9,u:-2.11,sc:.8,idx:2,tall:!1},{s:26.86,u:2.08,sc:.95,idx:0,tall:!0},{s:27.14,u:2.11,sc:.84,idx:1,tall:!1},{s:35.12,u:-2.09,sc:.92,idx:0,tall:!1},{s:35.58,u:2.09,sc:.98,idx:2,tall:!0}];for(const A of X)F(A.s,A.u,A.sc,A.idx,A.tall);if(k.length>0){const A=new or(I,y,k.length);for(let O=0;O<k.length;O++)A.setMatrixAt(O,k[O].matrix),A.setColorAt(O,k[O].color);A.instanceMatrix.needsUpdate=!0,A.instanceColor&&(A.instanceColor.needsUpdate=!0),A.castShadow=!0,A.receiveShadow=!0,A.customDepthMaterial=new gc({depthPacking:oc,alphaMap:E,alphaTest:.36}),s.add(A)}{const $=Pe(28.5),B=ie(28.5,-2.06,-.02,!0),V=new ue;V.position.copy(B),V.quaternion.copy(_s($));const Z=3.35,j=new it(new ce(.034,.036,Z,12),m);j.position.y=Z*.5,j.castShadow=!0,V.add(j);const St=r(new Ft({color:13130530,roughness:.48,metalness:.12,envMapIntensity:.65})),mt=new it(new ce(.04,.04,.36,12),St);mt.position.y=1.45,V.add(mt);const ht=new ue;ht.position.set(.14,3.06,.06),ht.rotation.y=.48,ht.rotation.x=.14;const U=new it(new Ot(.22,.04,.04),m);U.position.set(-.08,0,-.04),ht.add(U);const dt=new it(new ce(.32,.32,.06,24),St);dt.rotation.x=Math.PI*.5,dt.castShadow=!0,ht.add(dt);const at=St.clone();at.side=Qe;const At=new it(new ce(.335,.335,.14,24,1,!0,-Math.PI*.45,Math.PI*.9),at);At.rotation.x=-Math.PI*.5,At.position.z=.05,ht.add(At);const bt=new Ft({color:15660024,metalness:.96,roughness:.04,envMapIntensity:1.85}),Dt=new it(new Ns(.46,24,16,0,Math.PI*2,0,.72),bt);Dt.rotation.x=Math.PI*.5,Dt.position.z=-.32,ht.add(Dt),V.add(ht),s.add(V),t.colliders.push({minX:B.x-.12,maxX:B.x+.12,minZ:B.z-.12,maxZ:B.z+.12})}{const $=Pe(10.6),B=ie(10.6,2.02,-.008,!0),V=new ue;V.position.copy(B),V.quaternion.copy(_s($)),V.rotateY(.06);const Z=new ue;Z.rotation.z=.065;const j=r(new Ft({color:5665924,metalness:.58,roughness:.34})),St=r(new Ft({color:1579548,roughness:.78,metalness:.04})),mt=r(new Ft({color:13949664,metalness:.88,roughness:.2})),ht=r(new Ft({color:2499104,roughness:.65,metalness:.05})),U=r(new Ft({color:2961718,metalness:.55,roughness:.45,wireframe:!0})),dt=.315,at=J=>{const ut=new ue;ut.position.set(0,dt,J);const vt=new it(new bn(dt-.018,.018,10,28),St);vt.rotation.y=Math.PI*.5,vt.castShadow=!0,ut.add(vt);const ct=new it(new bn(dt-.036,.009,8,28),mt);ct.rotation.y=Math.PI*.5,ut.add(ct);const Ut=new it(new ce(.018,.018,.08,10),mt);Ut.rotation.z=Math.PI*.5,ut.add(Ut);const Ct=new ce(.002,.002,(dt-.038)*2,4);for(let kt=0;kt<8;kt++){const nt=new it(Ct,mt);nt.rotation.x=kt/8*Math.PI,ut.add(nt)}const It=new it(new bn(dt+.016,.022,6,18,Math.PI*1.15),j);return It.rotation.y=Math.PI*.5,It.rotation.z=-Math.PI*.08,ut.add(It),ut};Z.add(at(-.54)),Z.add(at(.54));const At=(J,ut,vt)=>{const ct=new wn(J),Ut=new it(new Yn(ct,12,ut,6,!1),vt);Ut.castShadow=!0,Z.add(Ut)};At([new C(0,.31,-.1),new C(0,.78,-.22)],.015,j),At([new C(0,.58,.42),new C(0,.94,.34)],.016,j),At([new C(0,.64,.4),new C(0,.39,.14),new C(0,.33,-.1)],.017,j),At([new C(-.04,.315,.54),new C(-.02,.62,.41)],.011,j),At([new C(.04,.315,.54),new C(.02,.62,.41)],.011,j);for(const J of[-.045,.045])At([new C(J,.315,-.54),new C(J*.4,.31,-.1)],.009,j),At([new C(J,.315,-.54),new C(J*.4,.69,-.2)],.009,j);const bt=new it(new Ot(.036,.13,.46),j);bt.position.set(.032,.31,-.32),Z.add(bt),At([new C(-.24,.98,.18),new C(-.18,1.02,.34),new C(0,1.02,.35),new C(.18,1.02,.34),new C(.24,.98,.18)],.011,mt);const Dt=new it(new Ot(.16,.06,.23),ht);Dt.position.set(0,.84,-.24),Z.add(Dt);const gt=new it(new Ot(.32,.21,.24),U);gt.position.set(0,.78,.52),Z.add(gt);const D=new it(new Ot(.16,.018,.36),mt);D.position.set(0,.69,-.49),Z.add(D);const P=new it(new Ot(.05,.035,.02),r(new Ft({color:12065304,roughness:.25})));P.position.set(0,.67,-.68),Z.add(P),At([new C(.05,.31,-.54),new C(.11,.01,-.62),new C(-.08,.01,-.62),new C(-.05,.31,-.54)],.008,mt),V.add(Z),s.add(V),t.colliders.push({minX:B.x-.24,maxX:B.x+.24,minZ:B.z-.8,maxZ:B.z+.8})}const W=r(new Ft({color:8093306,roughness:.74,metalness:.18,envMapIntensity:.45})),tt=r(new Ft({color:4541010,roughness:.48,metalness:.52})),K=r(new Ft({color:3300224,roughness:.56,metalness:.04})),st=r(new $o({color:14213352,roughness:.18,metalness:.05,transparent:!0,opacity:.65}));for(const A of $n){if(A.sEnd<0||A.sStart>54)continue;const O=p.get(A.id),$=_(A),B=O?.houseFaceU??A.side*(Math.abs($)+A.setback);if(A.id==="L1"||A.id==="R1"||A.id==="L2"||A.id==="R2"||A.id==="L3"){const V=A.id==="R1"?5.95:Gt(A.gateS-A.side*1.35,A.sStart+.6,A.sEnd-.6),Z=Pe(V),j=new ue;j.position.copy(ie(V,B-A.side*.036,1.52,!0)),j.quaternion.copy(_s(Z)),j.rotateY(-A.side*Math.PI*.5);const St=new it(new Ot(.16,.24,.075),W);St.castShadow=!0,St.receiveShadow=!0,j.add(St);const mt=new it(new ce(.042,.042,.018,14),c);mt.rotation.x=Math.PI*.5,mt.position.set(0,.035,.042),j.add(mt);const ht=new it(new ce(.01,.01,2.1,6),W);ht.position.set(.035,.6,-.015),j.add(ht),s.add(j)}if(A.id==="L1"||A.id==="R1"||A.id==="L2"||A.id==="R2"||A.id==="R3"){const V=A.gateS-.78,Z=Pe(V),j=new it(new Ot(.32,.24,.12),tt);j.position.copy(ie(V,$-A.side*.05,A.fenceHeight*.72,!0)),j.quaternion.copy(_s(Z)),j.rotateY(-A.side*Math.PI*.5),j.castShadow=!0,s.add(j)}}for(const A of[{s:9.05,u:2.54,rot:.4},{s:13.72,u:-2.09,rot:-.9}]){const O=new ue;O.position.copy(ie(A.s,A.u,-.008,!0)),O.rotation.y=A.rot;const $=new it(new ce(.085,.095,.21,14),K);$.position.y=.105,$.castShadow=!0,O.add($);const B=new it(new ce(.012,.022,.26,8),K);B.position.set(.14,.18,0),B.rotation.z=-.78,O.add(B);const V=new it(new bn(.07,.01,6,14,Math.PI*1.1),K);V.position.set(-.05,.15,0),V.rotation.z=.6,O.add(V),s.add(O)}{const A=new ue;A.position.copy(ie(8.22,2.48,-.008,!0)),A.rotation.z=-.14,A.rotation.x=.06;const O=new it(new fr(.036,.64,10),st);O.position.y=.36,O.rotation.x=Math.PI,A.add(O);const $=new it(new ce(.006,.006,.82,6),m);$.position.y=.41,A.add($);const B=new it(new bn(.032,.008,6,12,Math.PI),r(new Ft({color:15131870,roughness:.4})));B.position.set(.032,.82,0),A.add(B),s.add(A)}{const A=new it(new Ot(.42,.28,.34),r(new Ft({color:3691122,roughness:.58,metalness:.08})));A.position.copy(ie(25.1,-2.44,.13,!0)),A.rotation.y=.15,A.castShadow=!0,A.receiveShadow=!0,s.add(A)}return{group:s}}function ov(i){const t=new C(0,1,0),e=i.tangent.clone().negate(),n=new Xt().makeBasis(i.right,t,e);return new Ce().setFromRotationMatrix(n)}function se(i,t,e){return i+(t-i)*e}function rn(i,t=!1){const e=i.length,n=i[0].length,s=new Float32Array(e*n*3),o=new Float32Array(e*n*2);let r=0,a=0;for(let l=0;l<e;l++){const d=e>1?l/(e-1):0;for(let f=0;f<n;f++){const h=n>1?f/(n-1):0,g=i[l][f];s[r++]=g.x,s[r++]=g.y,s[r++]=g.z,o[a++]=h,o[a++]=d}}const c=[];for(let l=0;l<e-1;l++)for(let d=0;d<n-1;d++){const f=l*n+d,h=f+1,g=(l+1)*n+d,v=g+1;t?(c.push(f,g,h),c.push(h,g,v)):(c.push(f,h,g),c.push(h,v,g))}const u=new xe;return u.setAttribute("position",new Le(s,3)),u.setAttribute("uv",new Le(o,2)),u.setIndex(c),u.computeVertexNormals(),u}function rv(){const i=document.createElement("canvas");i.width=512,i.height=256;const t=i.getContext("2d"),e=t.createLinearGradient(0,0,0,256);e.addColorStop(0,"#f4c828"),e.addColorStop(1,"#e8b614"),t.fillStyle=e,t.fillRect(0,0,512,256),t.strokeStyle="#c4960c",t.lineWidth=8,t.strokeRect(10,10,492,236),t.fillStyle="#152317",t.textAlign="center",t.font='bold 48px "Hiragino Kaku Gothic ProN", "Yu Gothic", "Meiryo", sans-serif',t.fillText("品川 580",256,78),t.font='bold 96px "Hiragino Kaku Gothic ProN", "Yu Gothic", "Meiryo", sans-serif',t.fillText("さ 41-82",268,202),t.fillStyle="#bcc3cb";for(const s of[88,424])t.beginPath(),t.arc(s,42,9,0,Math.PI*2),t.fill(),t.strokeStyle="#6c737c",t.lineWidth=2,t.stroke();const n=new Ye(i);return n.colorSpace=ne,n.anisotropy=8,n}function av(){const e=document.createElement("canvas");e.width=256,e.height=512;const n=e.getContext("2d");n.clearRect(0,0,256,512);const s=(a,c,u,l,d)=>{n.save(),n.translate(a,c),n.scale(1,l/u);const f=n.createRadialGradient(0,0,u*.12,0,0,u);f.addColorStop(0,`rgba(4, 6, 10, ${d})`),f.addColorStop(.45,`rgba(5, 7, 12, ${d*.72})`),f.addColorStop(.76,`rgba(6, 8, 14, ${d*.25})`),f.addColorStop(1,"rgba(6, 8, 14, 0.0)"),n.fillStyle=f,n.beginPath(),n.arc(0,0,u,0,Math.PI*2),n.fill(),n.restore()};s(256*.5,512*.5,256*.48,512*.47,.76),s(256*.5,512*.5,256*.34,512*.37,.65);const o=[[256*.21,512*.235],[256*.79,512*.235],[256*.21,512*.765],[256*.79,512*.765]];for(const[a,c]of o)s(a,c,256*.13,512*.085,.85);const r=new Ye(e);return r.colorSpace=ne,r.needsUpdate=!0,r}function cv(){return new ln({transparent:!0,depthWrite:!1,blending:Jo,side:vi,uniforms:{uColor:{value:new Kt(nn.HEADLIGHT_HEX)},uOpacity:{value:.044}},vertexShader:`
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
    `})}const $t={beltHalfW:.73,roofHalfW:.61,zRearJoin:-1.42,zFrontJoin:1.44,frontArchZ:1.08,rearArchZ:-1.06,archR:.345,ySill:.21,yBelt:.96,yHoodNose:.815,yRoofEdge:1.59,trackHalf:.64,wheelR:.275,wheelW:.175};function Xi(i,t){const e=Gt((t-$t.ySill)/($t.yBelt-$t.ySill),0,1);let n=$t.beltHalfW-.036*Math.pow(1-e,2.2)+.018*Math.sin(Math.PI*Math.pow(e,.85));if(i>.96){const s=un(.96,$t.zFrontJoin,i);n-=s*(.01+.016*un(.45,1,e))}else if(i<-1.1){const s=un(-1.1,$t.zRearJoin,i);n-=s*(.01+.012*un(.45,1,e))}return n}function yc(i){if(i<=.96)return i<-1.1?se($t.yBelt,.952,un(-1.1,$t.zRearJoin,i)):$t.yBelt;const t=un(.96,$t.zFrontJoin,i);return se(.972,$t.yHoodNose,Math.pow(t,.92))}function so(i,t){const n=Math.sin(i),s=Math.max(0,Math.cos(i)),o=Math.sign(n)*Math.pow(Math.abs(n),.625),r=Math.pow(s,.625),a=Xi($t.zFrontJoin,t),c=Gt((t-$t.ySill)/($t.yHoodNose-$t.ySill),0,1),u=.205+.058*Math.sin(Math.PI*Math.pow(c,.72))-.01*un(.75,1,c),l=o*a,d=$t.zFrontJoin+r*u;return new C(l,t,d)}function Ho(i,t){const e=Xi($t.zFrontJoin,t),n=Gt(i/e,-.99,.99),s=Math.sign(n)*Math.pow(Math.abs(n),3.2/2),o=Math.asin(Gt(s,-1,1)),r=so(o,t),a=so(o+.01,t).sub(so(o-.01,t)),c=Math.atan2(-a.z,a.x);return{point:r,phi:o,yaw:c}}function lv(i,t){const n=Math.sin(i),s=Math.max(0,Math.cos(i)),o=Math.sign(n)*Math.pow(Math.abs(n),.625),r=Math.pow(s,.625),a=Xi($t.zRearJoin,t),c=Gt((t-$t.ySill)/($t.yBelt-$t.ySill),0,1),u=.22-.045*un(.55,1,c);return new C(o*a,t,$t.zRearJoin-r*u)}function uv(i){return Xi(i,yc(i))}function Fu(i){let t=$t.roofHalfW;return i>.15?t-=.015*un(.15,.58,i):i<-1.05&&(t-=.018*un(-1.05,-1.4,i)),t}function Bu(i){return i>.15?se($t.yRoofEdge,1.572,un(.15,.58,i)):i<-1.05?se($t.yRoofEdge,1.578,un(-1.05,-1.4,i)):$t.yRoofEdge}function Jn(i,t,e,n=0){const s=Gt(t,$t.zRearJoin,.96),o=Gt(t,-1.4,.58),r=uv(s),a=Fu(o),c=yc(s),u=Bu(o),l=.012*Math.sin(Math.PI*e),d=se(r,a,e)+l+n,f=se(c,u,e);return new C(i*d,f,t)}function dv(i,t,e,n){const s=new ue;s.name="DistantKeiWagon";const o=jt.CAR_S,r=jt.CAR_U,a=Pe(o),c=ie(o,r,0,!0);s.position.copy(c),s.quaternion.copy(ov(a));const u=(Q,ft)=>(typeof n=="function"&&n(Q,e,ft),Q),l=u(new $o({color:8423828,metalness:.68,roughness:.16,clearcoat:1,clearcoatRoughness:.07,envMapIntensity:1.35})),d=new $o({color:725272,metalness:.1,roughness:.04,clearcoat:1,clearcoatRoughness:.03,transparent:!0,opacity:.8,envMapIntensity:1.8}),f=new $o({color:16777215,metalness:.02,roughness:.03,clearcoat:1,clearcoatRoughness:.02,transparent:!0,opacity:.24,envMapIntensity:1.85}),h=u(new Ft({color:1316378,roughness:.56,metalness:.16})),g=u(new Ft({color:855826,roughness:.92,metalness:.04})),v=u(new Ft({color:14476008,metalness:.94,roughness:.11,envMapIntensity:1.35})),m=u(new Ft({color:3488580,metalness:.9,roughness:.18,envMapIntensity:1.25})),p=u(new Ft({color:1382170,roughness:.8,metalness:.04})),_=u(new Ft({color:4541526,metalness:.86,roughness:.24,envMapIntensity:1.15})),M=new Ft({color:1447966,roughness:.88,metalness:.04}),x=new Ft({color:16774624,emissive:16773327,emissiveIntensity:36,roughness:.08}),T=new Ft({color:16772304,emissive:16770232,emissiveIntensity:9.5,roughness:.15}),S=new Ft({color:16753720,emissive:16747804,emissiveIntensity:6,roughness:.2}),b=new Ft({color:12065304,emissive:14489624,emissiveIntensity:5.5,roughness:.22}),R=new Ft({color:16769202,emissive:16760438,emissiveIntensity:1.8,roughness:.4}),E=new gi({map:av(),transparent:!0,depthWrite:!1,polygonOffset:!0,polygonOffsetFactor:-2,polygonOffsetUnits:-2}),y=new it(new Zn(2.22,4.08),E);y.rotation.x=-Math.PI*.5,y.position.set(0,.008,.01),y.renderOrder=1,s.add(y);const w=new ue;s.add(w);const I=(Q,ft)=>[Q-ft,Q+ft],[L,k]=I($t.rearArchZ,$t.archR),[q,H]=I($t.frontArchZ,$t.archR),G=[],F=(Q,ft,pt,Rt=!1)=>{for(let Et=Rt?1:0;Et<=pt;Et++)G.push(se(Q,ft,Et/pt))};F($t.zRearJoin,L,3,!1);for(let Q=1;Q<=14;Q++){const ft=Math.PI-Q/14*Math.PI;G.push($t.rearArchZ+$t.archR*Math.cos(ft))}F(k,q,10,!0);for(let Q=1;Q<=14;Q++){const ft=Math.PI-Q/14*Math.PI;G.push($t.frontArchZ+$t.archR*Math.cos(ft))}F(H,$t.zFrontJoin,3,!0);const X=Q=>{const ft=Math.abs(Q-$t.rearArchZ);if(ft<$t.archR)return .27+Math.sqrt(Math.max(0,$t.archR*$t.archR-ft*ft));const pt=Math.abs(Q-$t.frontArchZ);return pt<$t.archR?.27+Math.sqrt(Math.max(0,$t.archR*$t.archR-pt*pt)):$t.ySill};for(const Q of[-1,1]){const pt=[];for(let Mt=0;Mt<=10;Mt++){const z=Mt/10,et=[];for(const Y of G){const ot=X(Y),xt=yc(Y),_t=se(ot,xt,z),Pt=Q*Xi(Y,_t);et.push(new C(Pt,_t,Y))}pt.push(et)}const Rt=new it(rn(pt,Q===1),l);Rt.castShadow=!0,Rt.receiveShadow=!0,w.add(Rt);const Et=new it(new Ot(.03,.045,1.4),h);Et.position.set(Q*.692,.215,.01),w.add(Et)}for(const Q of[$t.frontArchZ,$t.rearArchZ])for(const ft of[-1,1]){const pt=[];for(let Y=0;Y<=4;Y++){const ot=Y/4,xt=[];for(let _t=0;_t<=18;_t++){const Pt=_t/18*Math.PI,zt=se($t.archR-.004,$t.archR+.042,ot),Zt=Q-zt*Math.cos(Pt),Vt=Math.max($t.ySill,.27+zt*Math.sin(Pt)),oe=Xi(Zt,Vt),he=ot===0?-.025:.017*Math.sin(Math.PI*Math.pow(ot,.65));xt.push(new C(ft*(oe+he),Vt,Zt))}pt.push(xt)}const Mt=new it(rn(pt,ft===1),l);Mt.castShadow=!0,Mt.receiveShadow=!0,w.add(Mt);const z=new it(new ce($t.archR-.005,$t.archR-.005,.27,20,1,!0,0,Math.PI),g);z.material.side=Qe,z.rotation.z=Math.PI*.5,z.position.set(ft*.585,.27,Q),w.add(z);const et=new it(new dr($t.archR-.005,18,0,Math.PI),g);et.rotation.y=ft*Math.PI*.5,et.position.set(ft*.455,.27,Q),w.add(et)}const W=new it(new Ot(1.18,.06,3.04),g);W.position.set(0,.225,.01),w.add(W);{const pt=[];for(let et=0;et<=14;et++){const Y=et/14,ot=se($t.ySill,$t.yHoodNose,Y),xt=[];for(let _t=0;_t<=28;_t++){const Pt=se(-Math.PI*.5,Math.PI*.5,_t/28),zt=so(Pt,ot);zt.y+=.014*Math.cos(Pt)*un(.65,1,Y),xt.push(zt)}pt.push(xt)}const Rt=new it(rn(pt,!1),l);Rt.castShadow=!0,Rt.receiveShadow=!0,w.add(Rt);const Et=12,Mt=[];for(let et=0;et<=Et;et++){const Y=et/Et,ot=[];for(let xt=0;xt<=28;xt++){const _t=se(-Math.PI*.5,Math.PI*.5,xt/28),Pt=so(_t,$t.yHoodNose);Pt.y+=.014*Math.cos(_t);const zt=2/3.2,Zt=Math.sign(Math.sin(_t))*Math.pow(Math.abs(Math.sin(_t)),zt),Vt=Math.max(0,Math.cos(_t)),oe=Zt*Xi(.96,.972),he=.96+.055*Math.pow(Vt,1.4),Re=.972+.018*Vt,We=new C(se(Pt.x,oe,Y),se(Pt.y,Re,Math.pow(Y,.9)),se(Pt.z,he,Y)),ze=.016*Math.sin(Math.PI*Y)*Math.pow(Vt,1.2),hn=.006*Math.sin(Math.PI*Y)*Math.exp(-Math.pow((Math.abs(Zt)-.62)/.14,2));We.y+=ze+hn,ot.push(We)}Mt.push(ot)}const z=new it(rn(Mt,!1),l);z.castShadow=!0,z.receiveShadow=!0,w.add(z)}{const pt=[];for(let Mt=0;Mt<=12;Mt++){const z=Mt/12,et=se($t.ySill,.952,z),Y=[];for(let ot=0;ot<=24;ot++){const xt=se(Math.PI*.5,-Math.PI*.5,ot/24);Y.push(lv(xt,et))}pt.push(Y)}const Rt=new it(rn(pt,!1),l);Rt.castShadow=!0,Rt.receiveShadow=!0,w.add(Rt);const Et=new it(new Ot(1.06,.075,.04),h);Et.position.set(0,.245,-1.635),w.add(Et)}const tt=new it(new Ot(1.26,.05,2.25),M);tt.position.set(0,.36,-.25),w.add(tt);const K=new it(new Ot(1.12,.04,1.88),M);K.position.set(0,1.565,-.4),w.add(K);for(const Q of[-1,1]){const ft=new it(new Ot(.05,.52,2.15),M);ft.position.set(Q*.65,.68,-.24),w.add(ft)}{const pt=[];for(let Et=0;Et<=16;Et++){const Mt=Et/16,z=[];for(let et=0;et<=20;et++){const Y=se(-1,1,et/20),ot=Math.abs(Y),xt=Math.sqrt(Math.max(0,1-Y*Y)),_t=.58+.055*xt,Pt=-1.4-.055*xt,zt=se(_t,Pt,Mt),Zt=Fu(zt),Vt=Bu(zt),oe=Y*Zt,he=Math.pow(Math.max(0,1-Math.pow(ot,4.2)),.48),Re=Math.sin(Math.PI*Math.pow(Mt,.92)),We=Vt+.062*he*(.22+.78*Re);z.push(new C(oe,We,zt))}pt.push(z)}const Rt=new it(rn(pt,!1),l);Rt.castShadow=!0,Rt.receiveShadow=!0,w.add(Rt);for(const Et of[-.545,.545]){const Mt=new it(new Ot(.022,.012,1.82),h);Mt.position.set(Et,1.612,-.41),w.add(Mt)}}const st=(Q,ft,pt,Rt,Et,Mt=.002)=>{const Y=[];for(let xt=0;xt<=8;xt++){const _t=xt/8,Pt=[];for(let zt=0;zt<=4;zt++){const Zt=se(ft(_t),pt(_t),zt/4);Pt.push(Jn(Q,Zt,_t,Mt))}Y.push(Pt)}const ot=new it(rn(Y,Q===1),Et);ot.castShadow=!0,ot.receiveShadow=!0,w.add(ot);for(const xt of[ft,pt]){const _t=xt===pt,Pt=[];for(let Zt=0;Zt<=8;Zt++){const Vt=Zt/8,oe=xt(Vt),he=Jn(Q,oe,Vt,-Rt),Re=Jn(Q,oe,Vt,Mt);Pt.push(_t?[Re,he]:[he,Re])}const zt=new it(rn(Pt,Q===1),Et);w.add(zt)}};for(const Q of[-1,1]){const Rt=[];for(let et=0;et<=6;et++){const Y=se(.015,.985,et/6),ot=se(.89,.52,Y),xt=se(-1.34,-1.33,Y),_t=[];for(let Pt=0;Pt<=16;Pt++){const zt=se(xt,ot,Pt/16);_t.push(Jn(Q,zt,Y,-.008))}Rt.push(_t)}const Et=new it(rn(Rt,Q===1),d);w.add(Et);const Mt=[];for(let et=0;et<=2;et++){const Y=se(-.005,.032,et/2),ot=[];for(let xt=0;xt<=12;xt++){const _t=se(-1.36,.9,xt/12);ot.push(Jn(Q,_t,Y,.004))}Mt.push(ot)}w.add(new it(rn(Mt,Q===1),h));const z=[];for(let et=0;et<=2;et++){const Y=se(.958,.998,et/2),ot=[];for(let xt=0;xt<=12;xt++){const _t=se(-1.35,.56,xt/12);ot.push(Jn(Q,_t,Y,.003))}z.push(ot)}w.add(new it(rn(z,Q===1),h)),st(Q,et=>se(.875,.505,et),et=>se(.955,.58,et),.035,l,.002),st(Q,et=>se(-.2,-.23,et),et=>se(-.08,-.12,et),.024,h,.001),st(Q,et=>se(-.97,-.99,et),et=>se(-.87,-.89,et),.024,h,.001),st(Q,et=>se(-1.42,-1.4,et),et=>se(-1.32,-1.31,et),.035,l,.002)}{const pt=(Mt,z,et,Y)=>{const ot=[];for(let xt=0;xt<=10;xt++){const _t=se(Mt,z,xt/10),Pt=[];for(let zt=0;zt<=16;zt++){const Zt=se(-1,1,zt/16),Vt=Math.sqrt(Math.max(0,1-Zt*Zt)),oe=Jn(1,.945,0,-.008),he=Jn(1,.575,1,-.008),Re=se(oe.x-et,he.x-et,_t),We=.945+.055*Vt,ze=.575+.055*Vt,hn=.972+.016*Vt,In=1.572+.012*Vt,An=.014*Math.sin(Math.PI*_t)*Vt;Pt.push(new C(Zt*Re,se(hn,In,_t)+An*.4,se(We,ze,_t)+An+Y))}ot.push(Pt)}return ot},Rt=new it(rn(pt(-.015,1.015,.004,-.008),!1),h);w.add(Rt);const Et=new it(rn(pt(.015,.985,.022,.001),!1),d);w.add(Et)}{const pt=(Rt,Et,Mt,z)=>{const et=[];for(let Y=0;Y<=8;Y++){const ot=se(Rt,Et,Y/8),xt=[];for(let _t=0;_t<=14;_t++){const Pt=se(1,-1,_t/14),zt=Math.sqrt(Math.max(0,1-Pt*Pt)),Zt=Jn(1,-1.42,0,-.01),Vt=Jn(1,-1.4,1,-.01),oe=se(Zt.x-Mt,Vt.x-Mt,ot),he=se(-1.53-.04*zt,-1.42-.04*zt,ot)+z,Re=se(.96,1.565,ot);xt.push(new C(Pt*oe,Re,he))}et.push(xt)}return et};w.add(new it(rn(pt(-.01,1.01,.006,.006),!1),h)),w.add(new it(rn(pt(.02,.97,.024,-.002),!1),d))}const A=new it(new Ot(1.34,.025,.075),h);A.position.set(0,.975,.97),w.add(A);for(const[Q,ft,pt]of[[-.29,.48,.09],[.21,.44,.11]]){const Rt=new ue;Rt.position.set(Q,1.005,.965),Rt.rotation.x=-.52,Rt.rotation.z=pt;const Et=new it(new Ot(ft*.48,.012,.016),h);Et.position.set(-ft*.2,-.006,0),Et.rotation.z=.06,Rt.add(Et);const Mt=new it(new Ot(ft,.014,.018),h);Mt.position.set(0,.004,.004),Rt.add(Mt),w.add(Rt)}const O=new it(new Ot(.28,.014,.016),h);O.position.set(.08,1.01,-1.575),O.rotation.z=.08,w.add(O);const $=new it(new Ot(1.18,.22,.34),M);$.position.set(0,.91,.65),w.add($);const B=new it(new Zn(.23,.085),R);B.position.set(-.31,.99,.48),B.rotation.y=Math.PI,w.add(B);const V=new it(new bn(.135,.017,8,18),M);V.position.set(-.31,1,.37),V.rotation.x=-.35,w.add(V);for(const Q of[-.3,.3]){const ft=new it(new Ot(.37,.5,.14),M);ft.position.set(Q,1.02,-.04),ft.rotation.x=-.14,w.add(ft);const pt=new it(new Ot(.19,.16,.1),M);pt.position.set(Q,1.35,-.09),w.add(pt)}const Z=new it(new Ot(1.06,.44,.16),M);Z.position.set(0,.98,-.94),Z.rotation.x=-.12,w.add(Z);for(const Q of[-.32,.32]){const ft=new it(new Ot(.18,.14,.09),M);ft.position.set(Q,1.28,-.98),w.add(ft)}const j=new it(new Ot(.18,.045,.028),h);j.position.set(0,1.49,.55),w.add(j);{const ft=(Y,ot,xt,_t)=>{const Pt=[];for(let zt=0;zt<=2;zt++){const Zt=ot+se(-xt,xt,zt/2),Vt=[];for(let oe=0;oe<=12;oe++){const he=se(-Y,Y,oe/12),{point:Re}=Ho(he,Zt);Vt.push(new C(Re.x,Re.y,Re.z+_t))}Pt.push(Vt)}return rn(Pt,!1)},pt=new it(ft(.35,.705,.056,.004),h);w.add(pt);const Rt=new it(ft(.355,.715,.015,.011),v);w.add(Rt);const Et=new it(ft(.355,.752,.007,.009),v);w.add(Et);const Mt=new it(new Ot(.068,.046,.014),h);Mt.position.set(0,.715,1.701),w.add(Mt);const z=new it(new ce(.022,.022,.016,6),v);z.rotation.x=Math.PI*.5,z.scale.set(1.22,1,.9),z.position.set(0,.715,1.705),w.add(z);const et=new it(ft(.42,.295,.062,.004),h);w.add(et);for(const Y of[.265,.295,.325]){const ot=new it(ft(.41,Y,.007,.01),m);w.add(ot)}for(const Y of[-.22,.22]){const{point:ot}=Ho(Y,.295),xt=new it(new Ot(.016,.115,.014),h);xt.position.set(ot.x,.295,ot.z+.008),w.add(xt)}}for(const Q of[-.535,.535]){const{point:ft,yaw:pt}=Ho(Q,.305),Rt=new ue;Rt.position.set(ft.x,.305,ft.z-.002),Rt.rotation.y=pt;const Et=new it(new Ot(.115,.078,.028),h);Rt.add(Et);const Mt=new it(new ce(.029,.025,.022,16),m);Mt.rotation.x=Math.PI*.5,Mt.position.set(Math.sign(Q)*.012,0,.008),Rt.add(Mt);const z=new it(new ce(.024,.024,.008,16),f);z.rotation.x=Math.PI*.5,z.position.set(Math.sign(Q)*.012,0,.018),Rt.add(z),w.add(Rt)}const St=[];for(const Q of[-.495,.495]){const ft=Math.sign(Q),{point:pt,yaw:Rt}=Ho(Q,.705),Et=new ue;Et.position.set(pt.x,.705,pt.z-.024),Et.rotation.y=Rt*1.15;const Mt=new it(new Ot(.26,.13,.055),m);Mt.position.set(0,0,-.01),Et.add(Mt);const z=new it(new Ot(.27,.14,.024),h);z.position.set(0,0,.004),Et.add(z);const et=new it(new ce(.044,.036,.032,20),v);et.rotation.x=Math.PI*.5,et.position.set(-ft*.032,.006,.012),Et.add(et);const Y=new it(new ce(.028,.022,.028,16),v);Y.rotation.x=Math.PI*.5,Y.position.set(-ft*.095,.008,.01),Et.add(Y);const ot=new it(new Ns(.036,16,12),x);ot.scale.set(1.08,.92,.45),ot.position.set(-ft*.032,.006,.018),Et.add(ot);const xt=new it(new Ot(.14,.011,.016),T);xt.position.set(-ft*.045,-.042,.02),Et.add(xt);const _t=new it(new Ot(.052,.088,.026),S);_t.position.set(ft*.095,.004,.014),Et.add(_t);const Pt=new ce(.55,.55,.13,18,1,!0,-.24,.48),zt=new it(Pt,f);zt.scale.set(1,1,.25),zt.position.set(0,0,-.095),Et.add(zt),w.add(Et);const Zt=cv(),Vt=new ce(.065,1.42,8.8,24,1,!0),oe=new it(Vt,Zt);oe.position.set(Q,.69-.33,1.72+4.4),oe.rotation.x=-Math.PI*.5+.075,w.add(oe),St.push(new C(Q,.705,1.72))}const mt=rv(),ht=u(new Ft({map:mt,roughness:.28,metalness:.1})),U=new it(new Ot(.352,.184,.018),h);U.position.set(0,.445,1.708),w.add(U);const dt=new it(new Ot(.33,.165,.012),ht);dt.position.set(0,.445,1.716),w.add(dt);const at=new it(new Ot(.352,.184,.018),h);at.position.set(0,.62,-1.644),w.add(at);const At=new it(new Ot(.33,.165,.012),ht);At.position.set(0,.62,-1.652),At.rotation.y=Math.PI,w.add(At);for(const Q of[-.6,.6]){const ft=new it(new Ot(.115,.36,.045),h);ft.position.set(Q,.76,-1.565),ft.rotation.y=-Math.sign(Q)*.18,w.add(ft);const pt=new it(new Ot(.095,.33,.032),b);pt.position.set(Q,.76,-1.575),pt.rotation.y=-Math.sign(Q)*.18,w.add(pt)}const bt=new it(new Ot(.26,.03,.025),b);bt.position.set(0,1.545,-1.465),w.add(bt);for(const Q of[-1,1]){const ft=new ue;ft.position.set(Q*.72,.985,.76);const pt=new it(new Ot(.022,.065,.09),h);pt.rotation.z=Q*.18,ft.add(pt);const Rt=new it(new Ot(.075,.028,.038),h);Rt.position.set(Q*.042,.012,-.015),Rt.rotation.y=Q*.18,ft.add(Rt);const Et=new it(new Ot(.125,.092,.072),l);Et.position.set(Q*.098,.028,-.022),Et.rotation.y=Q*.12,Et.castShadow=!0,ft.add(Et);const Mt=new it(new Zn(.108,.074),d);Mt.position.set(Q*.098,.028,-.059),Mt.rotation.y=Math.PI+Q*.12,ft.add(Mt),w.add(ft);for(const z of[.02,-.76]){const et=new it(new Ot(.024,.024,.125),v);et.position.set(Q*.742,.85,z),w.add(et)}}const Dt=new it(new ce(.004,.007,.26,6),h);Dt.position.set(.4,1.69,-1.24),Dt.rotation.x=-.35,w.add(Dt);const gt=$t.wheelR,D=$t.wheelW,P=D*.5,J=.178,ut=[new Nt(J-.012,-P*.84),new Nt(gt-.038,-P*.98),new Nt(gt-.01,-P*.96),new Nt(gt,-P*.76),new Nt(gt,P*.76),new Nt(gt-.01,P*.96),new Nt(gt-.038,P*.98),new Nt(J-.012,P*.84)],vt=new ro(ut,28);vt.rotateZ(Math.PI*.5);for(const Q of[$t.frontArchZ,$t.rearArchZ])for(const ft of[-1,1]){const pt=new ue;pt.position.set(ft*$t.trackHalf,gt-.004,Q);const Rt=new it(vt,p);Rt.castShadow=!0,Rt.receiveShadow=!0,pt.add(Rt);const Et=new it(new ce(J-.012,J-.012,D*.72,20),g);Et.rotation.z=Math.PI*.5,pt.add(Et);const Mt=new it(new bn(J-.008,.014,10,28),_);Mt.rotation.y=Math.PI*.5,Mt.position.x=ft*(P*.8),pt.add(Mt);const z=new Ot(.018,(J-.016)*2,.022);for(let ot=0;ot<5;ot++){const xt=new it(z,_);xt.rotation.x=ot/5*Math.PI,xt.position.x=ft*(P*.77),pt.add(xt)}const et=new it(new ce(.044,.046,.022,16),_);et.rotation.z=Math.PI*.5,et.position.x=ft*(P*.8),pt.add(et);const Y=new it(new bn(.024,.004,8,16),v);Y.rotation.y=Math.PI*.5,Y.position.x=ft*(P*.86),pt.add(Y),s.add(pt)}s.updateMatrixWorld(!0);const ct=a.tangent.clone().negate();ct.y=-.085,ct.normalize();for(const Q of St){const ft=Q.clone().applyMatrix4(s.matrixWorld);t.lightAnchors.push({type:"headlight",position:ft,direction:ct.clone(),color:nn.HEADLIGHT_HEX,intensity:45,distance:34,angle:.42})}const Ut=[new C(-.77,0,-1.72),new C(.77,0,-1.72),new C(-.77,0,1.72),new C(.77,0,1.72)];let Ct=1/0,It=-1/0,kt=1/0,nt=-1/0;for(const Q of Ut)Q.applyMatrix4(s.matrixWorld),Ct=Math.min(Ct,Q.x),It=Math.max(It,Q.x),kt=Math.min(kt,Q.z),nt=Math.max(nt,Q.z);t.colliders.push({minX:Ct,maxX:It,minZ:kt,maxZ:nt});function Tt(Q){w.position.y=Math.sin(Q*150)*.0012}return{group:s,update:Tt}}const Vi=[{name:"Hero Alley Overview",s:4.2,u:-.05,eyeOffset:0,lookS:34,lookU:1,lookY:2.35},{name:"Wet Puddle & Genkan Detail",s:6.4,u:-.55,eyeOffset:-.24,lookS:10,lookU:2.25,lookY:1.05},{name:"Under Utility Pole & Pines",s:13.8,u:.22,eyeOffset:0,lookS:36,lookU:.65,lookY:3.1},{name:"Mid-Alley Curve & Car Reflections",s:24.5,u:-.18,eyeOffset:-.06,lookS:44,lookU:.25,lookY:1.45},{name:"Skyward Cumulonimbus & Wires",s:11.2,u:.12,eyeOffset:-.05,lookS:32,lookU:.1,lookY:11.5},{name:"Close-Up Car & Far Curve",s:34,u:-.42,eyeOffset:-.1,lookS:44.5,lookU:.2,lookY:1.28}],fv=-16.8,hv=7.4,Xl=16.5;function pv(i,t,e,n={}){const s=n.onStep||null,o=n.onJump||null,r=n.onLand||null,a=n.onWireFire||null,c=n.onWireRelease||null,u=n.onInteract||null,l=n.onToggleBodycam||null,d=n.onToggleHud||null,f=n.onToggleMute||null,h=n.onTogglePerfDrawer||null,g=n.onGamepadChange||null,v=n.wireAction||null,m=new C,p=new C;let _=0,M=0,x=0,T=!0,S=0,b=0,R=!1,E=!1,y=!1,w=0,I=0,L=0,k=0,q=55,H=0,G=!1,F=!1,X=0,W=0,tt=!1,K=!1,st=null;const A=Object.create(null),O=new Array(20).fill(!1),$=new C,B=new C,V=new C,Z=new Ce,j=new C(.24,-.22,-.36);function St(nt){const Tt=Vi.length;x=(nt%Tt+Tt)%Tt;const Q=Vi[x],ft=ie(Q.s,Q.u,nn.EYE_HEIGHT+Q.eyeOffset,!0),pt=ie(Q.lookS,Q.lookU,Q.lookY,!1);v&&v.isActive()&&v.release(null,!1),m.copy(ft),p.set(0,0,0),T=!0,S=.12,b=0;const Rt=pt.clone().sub(ft).normalize();return _=Math.atan2(-Rt.x,-Rt.z),M=Gt(Math.asin(Gt(Rt.y,-.98,.98)),-1.18,1.28),dt(0,0),Q}function mt(nt,Tt,Q,ft,pt){const Rt=ie(nt,Tt,nn.EYE_HEIGHT+(Q||0),!0);v&&v.isActive()&&v.release(null,!1),m.copy(Rt),p.set(0,0,0),T=!0,_=ft,M=Gt(pt,-1.2,1.3),dt(0,0)}function ht(){if(tt=!0,K=!1,u&&u(),v&&v.isActive()){v.release(p,!0),T=!1,S=0,b=0,R=!1,E=!1,c&&c(!0);return}b=.14}function U(nt=$){const Tt=Math.cos(M);return nt.set(-Math.sin(_)*Tt,Math.sin(M),-Math.cos(_)*Tt).normalize()}function dt(nt,Tt){const Q=w,ft=T?Tt:0,pt=(Math.sin(Q*2)*.032+Math.cos(Q*4)*.006)*ft,Rt=Math.sin(Q)*.022*ft,Et=Math.sin(Q)*.0115*ft,Mt=K?0:1,z=Math.sin(nt*1.45)*.0055*Mt,et=(Math.sin(nt*.71)*.0022+Math.cos(nt*1.93)*9e-4)*Mt,Y=(Math.cos(nt*.89)*.0018+Math.sin(nt*2.31)*7e-4)*Mt,ot=Math.sin(nt*.53)*.0024*Mt,xt=Math.cos(_),_t=-Math.sin(_);i.position.set(m.x+xt*Rt,m.y+pt+z,m.z+_t*Rt);const Pt=new ke(Gt(M+Y,-1.24,1.34),_+et,Et+ot+k,"YXZ");i.quaternion.setFromEuler(Pt)}function at(nt){const Tt=nt.code,Q=!!A[Tt];if(A[Tt]=!0,Tt==="Space"){nt.preventDefault(),Q||ht();return}if(Tt==="KeyF"&&(E=!0,tt=!0,K=!1,u&&u()),["KeyW","KeyA","KeyS","KeyD","ArrowUp","ArrowDown","ArrowLeft","ArrowRight"].includes(Tt)&&(tt=!0,K=!1,u&&u()),Tt>="Digit1"&&Tt<="Digit6"){const ft=parseInt(Tt.slice(5),10)-1;St(ft)}}function At(){for(const nt of Object.keys(A))A[nt]=!1;F=!1,R=!1,E=!1}function bt(nt){A[nt.code]=!1,nt.code==="KeyF"&&(E=!1)}function Dt(){document.hidden&&At()}function gt(nt){nt.preventDefault()}function D(nt){if(nt.button===2){nt.preventDefault(),R=!0,tt=!0,K=!1,u&&u();return}nt.button===0&&(G?(R=!0,tt=!0,K=!1,u&&u()):(F=!0,X=nt.clientX,W=nt.clientY,u&&u()))}function P(nt){nt.button===2?R=!1:nt.button===0&&(F=!1,G&&(R=!1))}function J(){document.pointerLockElement!==t&&t.requestPointerLock&&t.requestPointerLock()}function ut(nt){if(G)_-=nt.movementX*.0021,M=Gt(M-nt.movementY*.0021,-1.2,1.3),tt=!0,K=!1;else if(F){const Tt=nt.clientX-X,Q=nt.clientY-W;X=nt.clientX,W=nt.clientY;const ft=.0032;_-=Tt*ft,M=Gt(M-Q*ft,-1.2,1.3),tt=!0,K=!1}}function vt(){G=document.pointerLockElement===t,G||(R=!1)}function ct(nt,Tt,Q=.14,ft=1.35){const pt=Math.hypot(nt,Tt);if(pt<=Q)return[0,0];const Rt=Gt((pt-Q)/(1-Q),0,1),Et=Math.pow(Rt,ft);return[nt/pt*Et,Tt/pt*Et]}function Ut(){if(typeof navigator>"u"||typeof navigator.getGamepads!="function")return null;const nt=navigator.getGamepads();if(!nt)return null;for(let Tt=0;Tt<nt.length;Tt++){const Q=nt[Tt];if(Q&&Q.connected)return Q}return null}function Ct(nt){const Tt=Ut(),Q=Tt?Tt.id||"Gamepad":null;if(Q!==st&&(st=Q,g&&g(st)),!Tt)return O.fill(!1),{moveForward:0,moveStrafe:0,brisk:!1,wireHold:!1,reelIn:!1,extendOut:!1};const ft=Tt.axes||[],pt=Tt.buttons||[],Rt=Vt=>!!(pt[Vt]&&(pt[Vt].pressed||pt[Vt].value>.5)),Et=Vt=>{const oe=Rt(Vt),he=O[Vt];return O[Vt]=oe,oe&&!he},[Mt,z]=ct(ft[0]||0,ft[1]||0,.14,1.3),[et,Y]=ct(ft[2]||0,ft[3]||0,.14,1.55);(et!==0||Y!==0)&&(_-=et*2.05*nt,M=Gt(M-Y*1.55*nt,-1.2,1.3),tt=!0,K=!1,u&&u()),(Mt!==0||z!==0)&&(tt=!0,K=!1,u&&u()),Et(0)&&ht();const ot=pt[7]?.value||0,xt=pt[6]?.value||0,_t=ot>.35||Rt(5),Pt=xt>.35,zt=Rt(4),Zt=Rt(10)||!_t&&(Rt(4)||xt>.35);return Et(15)&&(u&&u(),St(x+1)),Et(14)&&(u&&u(),St(x-1)),(Et(3)||Et(12))&&(u&&u(),l&&l()),Et(2)&&(u&&u(),f&&f()),Et(9)&&(u&&u(),h&&h()),(Et(8)||Et(13))&&(u&&u(),d&&d()),{moveForward:-z,moveStrafe:Mt,brisk:Zt,wireHold:_t,reelIn:Pt,extendOut:zt}}function It(){const nt=Ut(),Tt=nt?nt.id||"Gamepad":null;Tt!==st&&(st=Tt,g&&g(st))}window.addEventListener("keydown",at),window.addEventListener("keyup",bt),window.addEventListener("blur",At),window.addEventListener("gamepadconnected",It),window.addEventListener("gamepaddisconnected",It),document.addEventListener("visibilitychange",Dt),t.addEventListener("contextmenu",gt),t.addEventListener("mousedown",D),window.addEventListener("mouseup",P),t.addEventListener("dblclick",J),window.addEventListener("mousemove",ut),document.addEventListener("pointerlockchange",vt),St(0);function kt(nt,Tt){const Q=Math.min(nt,.05),ft=(A.KeyW||A.ArrowUp?1:0)-(A.KeyS||A.ArrowDown?1:0),pt=(A.KeyD||A.ArrowRight?1:0)-(A.KeyA||A.ArrowLeft?1:0),Rt=Ct(Q),Et=Gt(ft+Rt.moveForward,-1,1),Mt=Gt(pt+Rt.moveStrafe,-1,1),z=-Math.sin(_),et=-Math.cos(_),Y=Math.cos(_),ot=-Math.sin(_),xt=z*Et+Y*Mt,_t=et*Et+ot*Mt,Pt=Math.hypot(xt,_t),zt=R||E||Rt.wireHold;if(v)if(zt&&!y){const Xe=U();V.set(m.x,m.y-.35,m.z);const mn=v.fire(m,Xe,V);mn.latched&&(tt=!0,K=!1,T&&mn.point.y>m.y+.5&&(p.y=Math.max(p.y,2.4),T=!1),a&&a(mn))}else!zt&&y&&v.isActive()&&(v.release(p,!1),c&&c(!1));y=zt;const Zt=!!(v&&v.isActive()),Vt=Zt&&(A.ShiftLeft||A.ShiftRight||A.KeyE||Rt.reelIn),oe=Zt&&(A.KeyQ||A.ControlLeft||Rt.extendOut);T?S=.12:S=Math.max(0,S-Q),b>0&&(b=Math.max(0,b-Q),S>0&&!Zt&&(p.y=hv,T=!1,S=0,b=0,o&&o()));const he=!!(A.ShiftLeft||A.ShiftRight||Rt.brisk);if(T&&!Zt){const Xe=Gt(Pt,0,1),mn=he?2.55:1.48,Zi=Pt>.01?mn*Xe:0,Fs=Pt>.01?xt/Pt*Zi:0,Ki=Pt>.01?_t/Pt*Zi:0,N=Pt>.01?8.5:10.5;p.x+=(Fs-p.x)*(1-Math.exp(-N*Q)),p.z+=(Ki-p.z)*(1-Math.exp(-N*Q)),p.y=0}else{if(p.y+=fv*Q,Pt>.01){const Zi=xt/Pt,Fs=_t/Pt,Ki=Zt?10.5:5.2,N=Gt(Pt,0,1);p.x+=Zi*Ki*N*Q,p.z+=Fs*Ki*N*Q}const mn=Math.exp(-(Zt?.14:.24)*Q);p.x*=mn,p.z*=mn,p.y=Gt(p.y,-20,18),Zt&&(V.set(m.x,m.y-.35,m.z),v.stepPhysics(Q,V,p,{reelIn:Vt,extendOut:oe}),m.x=V.x,m.y=V.y+.35,m.z=V.z)}m.x+=p.x*Q,m.y+=p.y*Q,m.z+=p.z*Q;const Re=m.y-nn.EYE_HEIGHT,{s:We,u:ze,supportY:hn}=jg(m,Re,e.colliders,.34),In=hn+nn.EYE_HEIGHT;if(m.y<=In+.005&&p.y<=.05){const Xe=-p.y;!T&&Xe>1.8&&r&&r(Xe),m.y=K?m.y:In,p.y=0,T=!0}else T=!1,m.y>Xl&&(m.y=Xl,p.y>0&&(p.y=0));const An=Math.hypot(p.x,p.z);if(L+=(An-L)*(1-Math.exp(-9*Q)),T&&L>.06){w+=Q*(he?4.9:3.55)*Gt(L/1.45,.35,1.55);const mn=Math.floor(w/Math.PI);mn!==I&&(I=mn,s&&s(We,ze,L))}const Fe=p.length(),pn=55+Gt((Fe-3.2)*1.15,0,11);Math.abs(pn-q)>.02&&(q+=(pn-q)*(1-Math.exp(-6*Q)),i.fov=q,i.updateProjectionMatrix());const Ie=p.x*Y+p.z*ot,Ke=Zt?Gt(-Ie*.014,-.11,.11):0,Je=-Mt*.012+Ke;k+=(Je-k)*(1-Math.exp(-7.5*Q));const Kn=Gt(L/1.45,0,1.25);dt(Tt,Kn),v&&(v.isActive()?(Z.copy(i.quaternion),B.copy(j).applyQuaternion(Z).add(i.position),v.updateVisuals(i,B,Tt)):(H+=1,H%2===0&&v.updateAimPreview(i,i.position,U())))}return{update:kt,setPoseFromPreset:St,setCustomPose:mt,jump:ht,setStaticMode(nt){K=!!nt},getState(){return{position:m.clone(),velocity:p.clone(),yaw:_,pitch:M,speed:L,grounded:T,wireActive:!!(v&&v.isActive()),userMoved:tt,isPointerLocked:G,gamepadConnected:!!st,gamepadName:st}},dispose(){window.removeEventListener("keydown",at),window.removeEventListener("keyup",bt),window.removeEventListener("blur",At),window.removeEventListener("gamepadconnected",It),window.removeEventListener("gamepaddisconnected",It),document.removeEventListener("visibilitychange",Dt),t.removeEventListener("contextmenu",gt),t.removeEventListener("mousedown",D),window.removeEventListener("mouseup",P),t.removeEventListener("dblclick",J),window.removeEventListener("mousemove",ut),document.removeEventListener("pointerlockchange",vt)}}}function mv(){let i=null,t=null,e=!1,n=!1,s=0;function o(){if(e){i&&i.state==="suspended"&&!n&&i.resume().catch(()=>{});return}const g=window.AudioContext||window.webkitAudioContext;if(g)try{i=new g,t=i.createGain(),t.gain.value=0,t.connect(i.destination);const v=i.sampleRate*3,m=i.createBuffer(1,v,i.sampleRate),p=m.getChannelData(0);let _=0,M=0,x=0;for(let R=0;R<v;R++){const E=Math.random()*2-1;_=.997*_+E*.029,M=.985*M+E*.032,x=.95*x+E*.048,p[R]=(_+M+x)*.35}const T=i.createBufferSource();T.buffer=m,T.loop=!0;const S=i.createBiquadFilter();S.type="lowpass",S.frequency.value=420;const b=i.createGain();b.gain.value=.14,T.connect(S),S.connect(b),b.connect(t),T.start(),t.gain.setTargetAtTime(.45,i.currentTime,.8),e=!0}catch{}}function r(){if(!i||n||i.state!=="running")return;const g=i.currentTime,v=i.createOscillator(),m=i.createGain(),p=i.createStereoPanner?i.createStereoPanner():null,_=950+Math.random()*1150;v.type="sine",v.frequency.setValueAtTime(_,g),v.frequency.exponentialRampToValueAtTime(_*1.55,g+.045),m.gain.setValueAtTime(1e-4,g),m.gain.linearRampToValueAtTime(.035+Math.random()*.03,g+.006),m.gain.exponentialRampToValueAtTime(1e-4,g+.09),v.connect(m),p?(p.pan.value=(Math.random()*2-1)*.85,m.connect(p),p.connect(t)):m.connect(t),v.start(g),v.stop(g+.1)}function a(g=!1){if(!i||n||i.state!=="running")return;const v=i.currentTime,m=Math.floor(i.sampleRate*(g?.14:.08)),p=i.createBuffer(1,m,i.sampleRate),_=p.getChannelData(0);for(let S=0;S<m;S++){const b=Math.exp(-S/m*(g?4.2:7.5));_[S]=(Math.random()*2-1)*b}const M=i.createBufferSource();M.buffer=p;const x=i.createBiquadFilter();x.type="bandpass",x.frequency.value=g?1450+Math.random()*450:620+Math.random()*220,x.Q.value=g?.9:1.4;const T=i.createGain();T.gain.value=g?.18:.13,M.connect(x),x.connect(T),T.connect(t),M.start(v)}function c(){if(!i||n||i.state!=="running")return;const g=i.currentTime,v=i.createOscillator(),m=i.createGain();v.type="triangle",v.frequency.setValueAtTime(140,g),v.frequency.exponentialRampToValueAtTime(340,g+.09),m.gain.setValueAtTime(.001,g),m.gain.linearRampToValueAtTime(.11,g+.015),m.gain.exponentialRampToValueAtTime(1e-4,g+.11),v.connect(m),m.connect(t),v.start(g),v.stop(g+.12)}function u(g=4){if(!i||n||i.state!=="running")return;const v=Math.min(1,Math.max(.25,g/10)),m=i.currentTime,p=Math.floor(i.sampleRate*.16),_=i.createBuffer(1,p,i.sampleRate),M=_.getChannelData(0);for(let b=0;b<p;b++){const R=Math.exp(-b/p*5.2);M[b]=(Math.random()*2-1)*R}const x=i.createBufferSource();x.buffer=_;const T=i.createBiquadFilter();T.type="lowpass",T.frequency.value=950+v*900;const S=i.createGain();S.gain.value=.24*v,x.connect(T),T.connect(S),S.connect(t),x.start(m)}function l(){if(!i||n||i.state!=="running")return;const g=i.currentTime,v=Math.floor(i.sampleRate*.13),m=i.createBuffer(1,v,i.sampleRate),p=m.getChannelData(0);for(let b=0;b<v;b++){const R=Math.exp(-b/v*6);p[b]=(Math.random()*2-1)*R}const _=i.createBufferSource();_.buffer=m;const M=i.createBiquadFilter();M.type="bandpass",M.frequency.setValueAtTime(2400,g),M.frequency.exponentialRampToValueAtTime(900,g+.11),M.Q.value=2.2;const x=i.createGain();x.gain.value=.26,_.connect(M),M.connect(x),x.connect(t),_.start(g);const T=i.createOscillator(),S=i.createGain();T.type="sine",T.frequency.setValueAtTime(1650,g+.035),T.frequency.exponentialRampToValueAtTime(880,g+.11),S.gain.setValueAtTime(1e-4,g+.035),S.gain.linearRampToValueAtTime(.1,g+.042),S.gain.exponentialRampToValueAtTime(1e-4,g+.12),T.connect(S),S.connect(t),T.start(g+.035),T.stop(g+.13)}function d(g=!1){if(!i||n||i.state!=="running")return;const v=i.currentTime,m=i.createOscillator(),p=i.createGain();m.type="sine",m.frequency.setValueAtTime(g?420:280,v),m.frequency.exponentialRampToValueAtTime(g?920:180,v+.12),p.gain.setValueAtTime(.001,v),p.gain.linearRampToValueAtTime(g?.14:.07,v+.012),p.gain.exponentialRampToValueAtTime(1e-4,v+.13),m.connect(p),p.connect(t),m.start(v),m.stop(v+.14)}function f(g){!e||n||(s-=g,s<=0&&(r(),s=.45+Math.random()*2.1))}function h(){return e?(n=!n,t&&i&&t.gain.setTargetAtTime(n?0:.45,i.currentTime,.15),n):(o(),!1)}return{init:o,update:f,playFootstep:a,playJump:c,playLand:u,playWireFire:l,playWireRelease:d,toggleMute:h,isMuted:()=>n}}function gv(i,t,e,n,s={}){const o=s.onEnterVR||null,r=s.onExitVR||null,a=s.onStep||null,c=s.getDesktopPose||null,u=s.setDesktopPose||null,l=s.getVRConfig||(()=>({vrScale:.8,vrFoveation:1})),d=s.onCycleQualityPreset||null,f=s.onToggleVRHud||null,h=s.onLeftGripConnected||null,g=!!s.cleanMode;i.xr.enabled=!0,i.xr.setReferenceSpaceType("local-floor");const v=new ue;v.name="XRRig",t.add(v),v.add(e);let m=null,p=!1,_=!1,M=0,x=!0,T=!0,S=!0,b=!0,R=0,E=!1,y=null,w=!1;const I=new C,L=Object.create(null);window.addEventListener("keydown",Mt=>{L[Mt.code]=!0}),window.addEventListener("keyup",Mt=>{L[Mt.code]=!1});const k=new C(0,1.56,0),q=new Ce,H=new C(0,1.56,-4.2),G=new Ce,F=new C,X=new C,W=new C,tt=new C,K=new Ce,st=new C,A=new C,O=new C,$=new C,B=new ke(0,0,0,"YXZ");function V(Mt){if(v.updateMatrixWorld(!0),p){let z=!1;if(Mt){const et=i.xr.getReferenceSpace();if(et){const Y=Mt.getViewerPose(et);if(Y&&Y.transform){const ot=Y.transform.position,xt=Y.transform.orientation;k.set(ot.x,ot.y,ot.z),q.set(xt.x,xt.y,xt.z,xt.w),z=!0}}}if(!z){const et=i.xr.getCamera();et&&et.position.lengthSq()>1e-6?(k.copy(et.position),q.copy(et.quaternion)):(k.copy(e.position),q.copy(e.quaternion))}H.copy(k).applyMatrix4(v.matrixWorld),G.copy(v.quaternion).multiply(q)}else e.updateMatrixWorld(),H.setFromMatrixPosition(e.matrixWorld),G.setFromRotationMatrix(e.matrixWorld)}const Z=new Ft({color:2500914,roughness:.45,metalness:.25}),j=new Ft({color:4936548,roughness:.35,metalness:.5});function St(){const Mt=new ue,z=new it(new ce(.017,.021,.105,10),Z);z.rotation.x=Math.PI*.36,z.position.set(0,-.028,.032),Mt.add(z);const et=new it(new ce(.028,.024,.022,12),Z);et.rotation.x=Math.PI*.14,et.position.set(0,.008,-.006),Mt.add(et);const Y=new it(new bn(.026,.0035,6,16),j);return Y.rotation.x=Math.PI*.48,Y.position.set(0,.016,-.01),Mt.add(Y),Mt.visible=!1,Mt}const mt=[i.xr.getController(0),i.xr.getController(1)],ht=[i.xr.getControllerGrip(0),i.xr.getControllerGrip(1)],U=[];for(let Mt=0;Mt<2;Mt++){const z=mt[Mt],et=ht[Mt],Y=St();et.add(Y),U.push(Y);const ot=new xe().setFromPoints([new C(0,0,0),new C(0,0,-.35)]),xt=new rr({color:16763018,transparent:!0,opacity:.28,depthWrite:!1}),_t=new Ha(ot,xt);_t.visible=!1,z.add(_t),z.userData.rayLine=_t,z.addEventListener("connected",Pt=>{z.userData.inputSource=Pt.data,Y.visible=!0,_t.visible=!0,Pt.data&&Pt.data.handedness==="left"&&h&&h(et)}),z.addEventListener("disconnected",()=>{z.userData.inputSource=null,Y.visible=!1,_t.visible=!1,y===z&&(E=!1,y=null)}),z.addEventListener("selectstart",()=>{p&&(E=!0,y=z)}),z.addEventListener("selectend",()=>{p&&E&&y===z&&(w&&vt(I),E=!1,y=null,Dt.visible=!1,gt.visible=!1)}),v.add(z),v.add(et)}const dt=20,at=new Float32Array((dt+1)*3),At=new xe;At.setAttribute("position",new Le(at,3));const bt=new rr({color:16760438,transparent:!0,opacity:.85,depthWrite:!1}),Dt=new Ha(At,bt);Dt.frustumCulled=!1,Dt.visible=!1,t.add(Dt);const gt=new ue,D=new it(new Ls(.22,.27,24),new gi({color:16762493,side:Qe,transparent:!0,opacity:.88,depthWrite:!1}));D.rotation.x=-Math.PI*.5;const P=new it(new dr(.18,24),new gi({color:16754253,side:Qe,transparent:!0,opacity:.22,depthWrite:!1}));P.rotation.x=-Math.PI*.5,gt.add(D,P),gt.visible=!1,t.add(gt);function J(Mt,z,et){const Y=ie(Mt,z,0,!0);v.position.copy(Y),v.rotation.set(0,et,0),v.updateMatrixWorld(!0)}function ut(Mt){M=(Mt%Vi.length+Vi.length)%Vi.length;const z=Vi[M],et=ie(z.s,z.u,0,!0),Y=ie(z.lookS,z.lookU,0,!0),ot=Y.x-et.x,xt=Y.z-et.z,_t=Math.atan2(-ot,-xt);J(z.s,z.u,_t)}function vt(Mt){O.set(k.x,0,k.z).applyQuaternion(v.quaternion);const z=$.set(Mt.x,0,Mt.z),{s:et,u:Y}=jr(z,n.colliders,.34);v.position.set(z.x-O.x,Ln(et,Y),z.z-O.z),v.updateMatrixWorld(!0),a&&a(et,Y,1.5)}function ct(Mt,z){if(!Mt){Dt.visible=!1,gt.visible=!1,w=!1;return}Mt.updateMatrixWorld(),W.setFromMatrixPosition(Mt.matrixWorld),K.setFromRotationMatrix(Mt.matrixWorld),tt.set(0,0,-1).applyQuaternion(K).normalize();const et=7.4,Y=-9.8,ot=1.65;let xt=!1;const _t=st;for(let Pt=0;Pt<=dt;Pt++){const zt=Pt/dt*ot,Zt=W.x+tt.x*et*zt,Vt=W.y+tt.y*et*zt+.5*Y*zt*zt,oe=W.z+tt.z*et*zt;if(!xt&&Pt>0){const Re=Wi(Zt,oe),We=Ln(Re.s,Re.u);if(Vt<=We+.02){const ze=(Pt-1)*3,hn=at[ze+1],In=Math.max(1e-4,hn-Vt),An=Gt((hn-We)/In,0,1),Fe=pi.lerp(at[ze],Zt,An),pn=pi.lerp(at[ze+2],oe,An);A.set(Fe,We,pn);const Ie=jr(A,n.colliders,.36);_t.set(A.x,Ln(Ie.s,Ie.u),A.z),xt=!0}}const he=Pt*3;xt?(at[he]=_t.x,at[he+1]=_t.y+.03,at[he+2]=_t.z):(at[he]=Zt,at[he+1]=Vt,at[he+2]=oe)}if(At.attributes.position.needsUpdate=!0,Dt.visible=!0,w=xt,xt){gt.visible=!0,gt.position.set(_t.x,_t.y+.022,_t.z);const Pt=1+.08*Math.sin(z*5);gt.scale.setScalar(Pt)}else gt.visible=!1}function Ut(Mt){const z=Mt.axes||[];if(z.length>=4){const et=z[2]||0,Y=z[3]||0;if(Math.abs(et)>.01||Math.abs(Y)>.01)return[et,Y]}return[z[0]||0,z[1]||0]}async function Ct(){if(!navigator.xr)return pt(!0),!1;if(m)return await m.end(),!1;try{const Mt=l();typeof i.xr.setFramebufferScaleFactor=="function"&&i.xr.setFramebufferScaleFactor(Gt(Mt.vrScale??.8,.5,1));const z=await navigator.xr.requestSession("immersive-vr",{optionalFeatures:["local-floor","bounded-floor","hand-tracking"]});return await i.xr.setSession(z),!0}catch(Mt){return console.warn("WebXR session start failed:",Mt),Rt(),pt(!0),!1}}function It(Mt){if(typeof i.xr.setFoveation=="function")try{i.xr.setFoveation(Gt(Mt,0,1))}catch{}}i.xr.addEventListener("sessionstart",()=>{m=i.xr.getSession(),p=!0;const Mt=l();if(It(Mt.vrFoveation??1),c){const z=c(),{s:et,u:Y}=Wi(z.position.x,z.position.z);J(Gt(et,jt.WALK_S_MIN,jt.WALK_S_MAX),Gt(Y,-1.88+.25,jt.WALK_HALF_WIDTH-.25),z.yaw)}else ut(0);e.position.set(0,0,0),e.quaternion.identity(),k.set(0,1.56,0),q.identity(),V(null),o&&o(),Rt()}),i.xr.addEventListener("sessionend",()=>{const{s:Mt,u:z}=Wi(H.x,H.z);B.setFromQuaternion(G,"YXZ"),m=null,p=!1,E=!1,y=null,Dt.visible=!1,gt.visible=!1;for(let et=0;et<U.length;et++)U[et].visible=!1,mt[et].userData.rayLine&&(mt[et].userData.rayLine.visible=!1);v.position.set(0,0,0),v.rotation.set(0,0,0),v.updateMatrixWorld(!0),u&&u(Gt(Mt,jt.WALK_S_MIN,jt.WALK_S_MAX),Gt(z,-1.88+.2,jt.WALK_HALF_WIDTH-.2),0,B.y,Gt(B.x,-.8,.8)),r&&r(),Rt()});function kt(Mt,z,et){if(V(et),!p)return;const Y=Math.min(Mt,.05),ot=i.xr.getSession();if(!ot)return;let xt=!1,_t=0,Pt=0,zt=0,Zt=0,Vt=0,oe=0,he=null,Re=!1,We=!1,ze=!1,hn=!1;for(const Fe of ot.inputSources){if(!Fe||!Fe.gamepad)continue;const pn=Fe.gamepad,Ie=pn.buttons||[],[Ke,Je]=Ut(pn),Kn=Fe.handedness;if(Kn==="left")xt=!0,_t=Math.abs(Ke)>.12?Ke:0,Pt=Math.abs(Je)>.12?Je:0,(Ie[1]?.pressed||Ie[3]?.pressed)&&(Re=!0),Ie[4]?.pressed&&(We=!0),Ie[5]?.pressed&&(hn=!0);else if(Kn==="right"){Vt=Ke,oe=Je,zt=Ke,Zt=-Je>.78&&Math.abs(Ke)<.32?-Je:0,(Ie[1]?.pressed||Ie[3]?.pressed)&&(Re=!0),Ie[4]?.pressed&&(We=!0),Ie[5]?.pressed&&(ze=!0);for(let Xe=0;Xe<mt.length;Xe++)mt[Xe].userData.inputSource===Fe&&(he=mt[Xe])}else Math.abs(Ke)>.12&&(_t=Ke),Math.abs(Je)>.12&&(Pt=Je)}!xt&&(Math.abs(Vt)>.12||Math.abs(oe)>.12)&&(_t=Math.abs(Vt)>.12?Vt:0,Pt=Math.abs(oe)>.12?oe:0,zt=0,Zt=0);const In=(L.KeyW||L.ArrowUp?1:0)-(L.KeyS||L.ArrowDown?1:0),An=(L.KeyD||L.ArrowRight?1:0)-(L.KeyA||L.ArrowLeft?1:0);if((In!==0||An!==0)&&(Pt=-In,_t=An,(L.ShiftLeft||L.ShiftRight)&&(Re=!0)),Math.abs(_t)>.01||Math.abs(Pt)>.01){F.set(0,0,-1).applyQuaternion(G),F.y=0,F.lengthSq()<1e-5&&(F.set(0,0,-1).applyQuaternion(v.quaternion),F.y=0),F.normalize(),X.set(-F.z,0,F.x);const Fe=Re?2.6:1.65,pn=(F.x*-Pt+X.x*_t)*Fe*Y,Ie=(F.z*-Pt+X.z*_t)*Fe*Y;$.set(H.x+pn,0,H.z+Ie);const{s:Ke,u:Je}=jr($,n.colliders,.34),Kn=$.x-H.x,Xe=$.z-H.z;v.position.x+=Kn,v.position.z+=Xe,v.position.y=Ln(Ke,Je),v.updateMatrixWorld(!0),H.x+=Kn,H.z+=Xe,H.y=v.position.y+k.y;const mn=Math.hypot(Kn,Xe);R+=mn,R>=.72&&(R=0,a&&a(Ke,Je,Fe))}if(Math.abs(zt)>.62){if(x){x=!1;const Fe=(zt>0?-1:1)*(Math.PI/6),pn=v.position.x-H.x,Ie=v.position.z-H.z,Ke=Math.cos(Fe),Je=Math.sin(Fe);v.position.x=H.x+pn*Ke+Ie*Je,v.position.z=H.z-pn*Je+Ie*Ke,v.rotation.y+=Fe,v.updateMatrixWorld(!0),V(et)}}else Math.abs(zt)<.25&&(x=!0);y?E&&ct(y,z):Zt>.75&&he?(E=!0,ct(he,z)):E&&(w&&vt(I),E=!1,Dt.visible=!1,gt.visible=!1),We?T&&(T=!1,ut(M+1),V(et)):T=!0,ze?S&&(S=!1,d&&d()):S=!0,hn?b&&(b=!1,f&&f()):b=!0}const nt=document.getElementById("vr-btn"),Tt=document.getElementById("vr-help-modal"),Q=document.getElementById("vr-help-close"),ft=document.getElementById("vr-origin-hint");function pt(Mt){if(Tt&&(Tt.classList.toggle("open",!!Mt),Mt&&ft)){const z=window.location.protocol,et=window.isSecureContext;ft.textContent=et?`現在の接続 (${z}//${window.location.host}) はセキュアコンテキストです。Meta Quest ブラウザで開くと「VRで体験」が有効になります。`:`現在は非HTTPS (${z}//${window.location.host}) です。Meta Quest からWi-Fi接続する場合は npm run dev:vr でHTTPS起動してください。`}}function Rt(){if(nt){if(g){nt.classList.add("hidden");return}p?(nt.textContent="VR を終了",nt.classList.add("vr-active"),nt.classList.remove("vr-fallback")):_?(nt.textContent="VRで体験 (Meta Quest / WebXR)",nt.classList.remove("vr-active","vr-fallback")):(nt.textContent="Meta Quest VR 接続ガイド",nt.classList.remove("vr-active"),nt.classList.add("vr-fallback"))}}nt&&nt.addEventListener("click",()=>{s.onInteract&&s.onInteract(),_||p?Ct():pt(!0)}),Q&&Q.addEventListener("click",()=>pt(!1)),Tt&&Tt.addEventListener("click",Mt=>{Mt.target===Tt&&pt(!1)});async function Et(){if(typeof navigator<"u"&&navigator.xr&&typeof navigator.xr.isSessionSupported=="function")try{_=await navigator.xr.isSessionSupported("immersive-vr")}catch{_=!1}else _=!1;return Rt(),_}return Et(),{xrRig:v,grips:ht,update:kt,startVR:Ct,setFoveation:It,placeRigFromPreset:ut,checkSupport:Et,isPresenting:()=>p,isSupported:()=>_,getLiveHeadPose(){return{position:H,quaternion:G}},getActiveWorldPosition(Mt=new C){return Mt.copy(H)}}}const Ou="alley_perf_settings_v2",Ko={ultra:{label:"Ultra (高品質)",shortLabel:"ULTRA",planarReflection:"full",bakedSkyDesktop:!1,bakedSkyVR:!0,shadows:!0,postProcess:!0,pixelRatioCap:1.5,vrScale:.9,vrFoveation:.5,streetProps:!0,foliage:!0},balanced:{label:"Balanced (標準 / Quest 3)",shortLabel:"BALANCED",planarReflection:"throttled",bakedSkyDesktop:!0,bakedSkyVR:!0,shadows:!0,postProcess:!0,pixelRatioCap:1,vrScale:.75,vrFoveation:1,streetProps:!0,foliage:!0},quest_fast:{label:"Quest Fast (軽量 / 72-90Hz)",shortLabel:"QUEST FAST",planarReflection:"off",bakedSkyDesktop:!0,bakedSkyVR:!0,shadows:!1,postProcess:!0,pixelRatioCap:1,vrScale:.7,vrFoveation:1,streetProps:!0,foliage:!0},max_fps:{label:"Max FPS (最軽量デバッグ)",shortLabel:"MAX FPS",planarReflection:"off",bakedSkyDesktop:!0,bakedSkyVR:!0,shadows:!1,postProcess:!1,pixelRatioCap:1,vrScale:.65,vrFoveation:1,streetProps:!1,foliage:!0}},ta=["balanced","quest_fast","max_fps","ultra"];function vv(){const i={preset:"balanced",...Ko.balanced,showVrHud:!0};try{const t=window.localStorage.getItem(Ou);if(!t)return i;const e=JSON.parse(t);return{...i,...e}}catch{return i}}function ea(i){try{window.localStorage.setItem(Ou,JSON.stringify(i))}catch{}}function xv(i={}){const t=i.onChange||(()=>{}),e=!!i.cleanMode,n=vv(),s=60,o=new Float32Array(s);o.fill(16.6);let r=0,a=0,c=performance.now(),u=0;const l={fps:60,avgMs:16.6,p95Ms:16.6,maxMs:16.6,drawCalls:0,triangles:0,geometries:0,textures:0,modeLabel:"Desktop HDR",inVR:!1},d=document.getElementById("fps-pill"),f=document.getElementById("fps-dot"),h=document.getElementById("fps-text"),g=document.getElementById("perf-drawer"),v=document.getElementById("perf-drawer-close"),m=document.getElementById("perf-sparkline"),p=m?m.getContext("2d"):null,_=document.getElementById("perf-stats-detail"),M=document.getElementById("perf-vr-scale-note"),x=Array.from(document.querySelectorAll("[data-perf-preset]")),T=document.getElementById("opt-planar-refl"),S=document.getElementById("opt-baked-sky"),b=document.getElementById("opt-shadows"),R=document.getElementById("opt-postprocess"),E=document.getElementById("opt-dpr"),y=document.getElementById("opt-vr-scale"),w=document.getElementById("opt-vr-fov"),I=document.getElementById("opt-props"),L=document.getElementById("opt-foliage"),k=document.getElementById("opt-vr-hud"),q=document.getElementById("opt-reset");e&&d&&d.classList.add("hidden");function H(dt){g&&g.classList.toggle("open",!!dt)}function G(){g&&g.classList.toggle("open")}d&&d.addEventListener("click",()=>G()),v&&v.addEventListener("click",()=>H(!1));function F(){for(const dt of x)dt.classList.toggle("active",dt.dataset.perfPreset===n.preset);T&&(T.value=n.planarReflection),S&&(S.checked=!!n.bakedSkyDesktop),b&&(b.checked=!!n.shadows),R&&(R.checked=!!n.postProcess),E&&(E.value=String(n.pixelRatioCap)),y&&(y.value=String(n.vrScale)),w&&(w.value=String(n.vrFoveation)),I&&(I.checked=!!n.streetProps),L&&(L.checked=!!n.foliage),k&&(k.checked=!!n.showVrHud),M&&(M.textContent=l.inVR?"※ 解像度スケール変更は次回 VR 開始時に反映されます":"※ VR 開始前に選択すると Meta Quest にそのまま適用されます")}function X(dt=[]){ea(n),F(),t(n,dt),mt()}function W(dt){const at=Ko[dt];at&&(n.preset=dt,Object.assign(n,at),X(["preset"]))}function tt(){const dt=ta.indexOf(n.preset),at=ta[(dt+1)%ta.length];return W(at),at}function K(dt,at){n[dt]=at,n.preset="custom",X([dt])}for(const dt of x)dt.addEventListener("click",()=>W(dt.dataset.perfPreset));T&&T.addEventListener("change",()=>K("planarReflection",T.value)),S&&S.addEventListener("change",()=>{n.bakedSkyDesktop=S.checked,n.bakedSkyVR=S.checked,n.preset="custom",X(["bakedSky"])}),b&&b.addEventListener("change",()=>K("shadows",b.checked)),R&&R.addEventListener("change",()=>K("postProcess",R.checked)),E&&E.addEventListener("change",()=>K("pixelRatioCap",parseFloat(E.value))),y&&y.addEventListener("change",()=>K("vrScale",parseFloat(y.value))),w&&w.addEventListener("change",()=>K("vrFoveation",parseFloat(w.value))),I&&I.addEventListener("change",()=>K("streetProps",I.checked)),L&&L.addEventListener("change",()=>K("foliage",L.checked)),k&&k.addEventListener("change",()=>{n.showVrHud=k.checked,ea(n),Z()}),q&&q.addEventListener("click",()=>W("balanced"));const st=document.createElement("canvas");st.width=512,st.height=300;const A=st.getContext("2d"),O=new Ye(st);O.colorSpace=ne,O.minFilter=Oe,O.magFilter=Oe;const $=new gi({map:O,transparent:!0,opacity:.94,depthTest:!0,depthWrite:!1,toneMapped:!1}),B=new it(new Zn(.18,.106),$);B.name="VRPerfWristHUD",B.renderOrder=50,B.visible=!1,B.position.set(0,.068,.03),B.rotation.set(-.55,.18,0);function V(dt,at){dt?dt.add(B):at&&(at.add(B),B.position.set(-.36,1.15,-.75),B.rotation.set(0,.25,0)),Z(),mt()}function Z(){B.visible=!!(l.inVR&&n.showVrHud)}function j(){return n.showVrHud=!n.showVrHud,ea(n),F(),Z(),n.showVrHud}function St(dt,at){return at?dt>=66?"#5ce68a":dt>=48?"#f5c259":"#f2665c":dt>=50?"#5ce68a":dt>=28?"#f5c259":"#f2665c"}function mt(){if(!A)return;const dt=st.width,at=st.height;A.clearRect(0,0,dt,at),A.fillStyle="rgba(10, 14, 24, 0.88)",A.strokeStyle="rgba(255, 198, 128, 0.42)",A.lineWidth=3,A.beginPath(),A.roundRect(4,4,dt-8,at-8,18),A.fill(),A.stroke();const At=St(l.fps,!0);A.fillStyle=At,A.font="bold 58px ui-monospace, Consolas, monospace",A.fillText(`${Math.round(l.fps)}`,22,66),A.fillStyle="rgba(220, 230, 248, 0.78)",A.font="bold 20px ui-monospace, Consolas, monospace",A.fillText("FPS",112,46),A.font="18px ui-monospace, Consolas, monospace",A.fillText(`${l.avgMs.toFixed(1)}ms (P95 ${l.p95Ms.toFixed(1)})`,112,70);const bt=Ko[n.preset]?.shortLabel||"CUSTOM";A.fillStyle="rgba(255, 178, 92, 0.2)",A.fillRect(346,20,144,34),A.fillStyle="#ffd5a2",A.font="bold 18px ui-monospace, Consolas, monospace",A.textAlign="center",A.fillText(bt,418,43),A.textAlign="left";const Dt=22,gt=88,D=dt-44,P=54;A.fillStyle="rgba(255, 255, 255, 0.05)",A.fillRect(Dt,gt,D,P);const J=gt+P-Math.min(1,72/90)*P;A.strokeStyle="rgba(92, 230, 138, 0.35)",A.lineWidth=1.5,A.beginPath(),A.moveTo(Dt,J),A.lineTo(Dt+D,J),A.stroke();const ut=Math.max(1,a),vt=D/s;for(let It=0;It<ut;It++){const kt=(r-ut+It+s)%s,nt=Math.min(90,1e3/Math.max(o[kt],1)),Tt=nt/90*P;A.fillStyle=St(nt,!0),A.fillRect(Dt+It*vt,gt+P-Tt,Math.max(2,vt-1.5),Tt)}A.fillStyle="#e5ecf8",A.font="19px ui-monospace, Consolas, monospace",A.fillText(`Calls: ${l.drawCalls}   Tris: ${(l.triangles/1e3).toFixed(1)}k`,22,174);const ct=n.planarReflection==="off"?"OFF(IBL)":n.planarReflection.toUpperCase(),Ut=n.bakedSkyVR?"BAKED":"LIVE",Ct=n.shadows?"ON":"OFF";A.fillStyle="rgba(205, 218, 240, 0.88)",A.font="18px ui-monospace, Consolas, monospace",A.fillText(`Refl:${ct}  Sky:${Ut}  Shd:${Ct}`,22,204),A.fillText(`VR Scale:${n.vrScale.toFixed(2)}x  Fov:${n.vrFoveation.toFixed(2)}`,22,232),A.fillStyle="rgba(255, 208, 148, 0.85)",A.font="bold 17px -apple-system, sans-serif",A.fillText("[B] 品質プリセット切替   [Y] HUD表示   [A/X] 視点",22,274),O.needsUpdate=!0}function ht(){if(!p||!g||!g.classList.contains("open"))return;const dt=m.width,at=m.height;p.clearRect(0,0,dt,at),p.fillStyle="rgba(255,255,255,0.04)",p.fillRect(0,0,dt,at);const At=Math.max(1,a),bt=dt/s;for(let Dt=0;Dt<At;Dt++){const gt=(r-At+Dt+s)%s,D=Math.min(90,1e3/Math.max(o[gt],1)),P=D/90*at;p.fillStyle=St(D,l.inVR),p.fillRect(Dt*bt,at-P,Math.max(1.5,bt-1),P)}}function U(dt,at,At){const bt=performance.now(),Dt=Math.max(1,Math.min(250,bt-c));c=bt,o[r]=Dt,r=(r+1)%s,a<s&&(a+=1),u+=Dt;const gt=l.inVR;if(l.inVR=!!at,l.modeLabel=At||(at?"WebXR Stereo":"Desktop HDR"),gt!==l.inVR&&(Z(),F()),u>=250){u=0;let D=0,P=0;const J=[];for(let vt=0;vt<a;vt++){const ct=o[vt];D+=ct,ct>P&&(P=ct),J.push(ct)}J.sort((vt,ct)=>vt-ct);const ut=Math.min(J.length-1,Math.floor(J.length*.95));if(l.avgMs=D/Math.max(1,a),l.p95Ms=J[ut]||l.avgMs,l.maxMs=P,l.fps=1e3/Math.max(l.avgMs,.5),dt&&dt.info&&(l.drawCalls=dt.info.render.calls,l.triangles=dt.info.render.triangles,l.geometries=dt.info.memory.geometries,l.textures=dt.info.memory.textures),!e&&h){const vt=St(l.fps,l.inVR);f&&(f.style.background=vt);const ct=Ko[n.preset]?.shortLabel||"CUSTOM";h.textContent=`${Math.round(l.fps)} FPS · ${l.avgMs.toFixed(1)}ms · ${l.drawCalls} calls · ${ct}`}_&&g&&g.classList.contains("open")&&(_.textContent=`${l.modeLabel} | Avg ${l.avgMs.toFixed(1)}ms · P95 ${l.p95Ms.toFixed(1)}ms · Max ${l.maxMs.toFixed(1)}ms | Calls ${l.drawCalls} · Tris ${(l.triangles/1e3).toFixed(1)}k · Geo ${l.geometries} · Tex ${l.textures}`,ht()),B.visible&&mt()}}return window.addEventListener("keydown",dt=>{l.inVR||dt.code==="KeyP"&&G()}),F(),{settings:n,metrics:l,vrHudMesh:B,attachVrHud:V,recordFrame:U,applyPreset:W,cyclePreset:tt,toggleDrawer:G,setDrawerOpen:H,toggleVrHud:j,syncVrHudVisibility:Z,setCleanMode(dt){d&&d.classList.toggle("hidden",!!dt),dt&&H(!1)}}}function Go(i,t={}){const e=new Set(t.skipNames||[]);i.updateMatrixWorld(!0);const n=i.matrixWorld.clone().invert(),s=new Xt,o=new Map,r=[];i.traverse(l=>{if(!l.isMesh||l.isInstancedMesh||l.isSkinnedMesh||!l.visible||e.has(l.name)||Array.isArray(l.material)||!l.material||l.onBeforeRender&&l.onBeforeRender!==Ae.prototype.onBeforeRender)return;const d=l.geometry;if(!d||!d.attributes||!d.attributes.position)return;const f=Object.keys(d.attributes).sort();d.attributes.normal&&r.push({obj:l,attrKey:f.join(",")})});for(const{obj:l,attrKey:d}of r){const f=`${l.material.id}|${l.castShadow?1:0}|${l.receiveShadow?1:0}|${d}`;let h=o.get(f);h||(h={material:l.material,castShadow:l.castShadow,receiveShadow:l.receiveShadow,attrNames:d.split(","),items:[]},o.set(f,h)),h.items.push(l)}let a=0,c=0;const u=new ue;u.name=`${i.name||"Static"}_Batched`;for(const l of o.values()){if(l.items.length<2)continue;const d=[];for(const g of l.items){let v=g.geometry;v=v.index?v.toNonIndexed():v.clone(),v.clearGroups();for(const m of Object.keys(v.attributes))l.attrNames.includes(m)||v.deleteAttribute(m);if(s.multiplyMatrices(n,g.matrixWorld),v.applyMatrix4(s),s.determinant()<0){const p=v.attributes.position.count;for(const _ of l.attrNames){const M=v.attributes[_],x=M.itemSize,T=M.array;for(let S=0;S<p;S+=3)for(let b=0;b<x;b++){const R=(S+1)*x+b,E=(S+2)*x+b,y=T[R];T[R]=T[E],T[E]=y}M.needsUpdate=!0}}d.push(v)}if(d.length<2)continue;const f=ii(d,!1);for(const g of d)g.dispose();if(!f)continue;const h=new it(f,l.material);h.castShadow=l.castShadow,h.receiveShadow=l.receiveShadow,h.frustumCulled=!1,u.add(h),c+=1;for(const g of l.items)g.parent&&g.parent.remove(g),a+=1}return c>0&&i.add(u),{mergedMeshCount:a,createdBatches:c}}function _v(i,t={}){const e=t.maxRange??30,n=t.minLength??1.4,s=t.springK??36,o=t.radialDamp??5.2,r=t.reelSpeed??8.2,a=t.extendSpeed??6;let c=[],u=!1,l=0,d=0,f=0,h=0,g=0;const v=new C,m=new C;let p=!1,_=0;const M=new Wf;M.near=.6,M.far=e;const x=new C,T=new C,S=new C,b=new C,R=new C;new C;const E=new C,y=new C,w=new C(0,1,0),I=28,L=new Float32Array((I+1)*3),k=new xe;k.setAttribute("position",new Le(L,3));const q=new rr({color:15397631,transparent:!0,opacity:.92,depthTest:!0,depthWrite:!1}),H=new Ha(k,q);H.name="ElasticWireRope",H.frustumCulled=!1,H.visible=!1,H.renderOrder=25,i.add(H);const G=new ue;G.name="WireAnchorHook";const F=new it(new mc(.085,0),new gi({color:16765324,toneMapped:!1})),X=new it(new Ls(.11,.16,20),new gi({color:16757596,side:Qe,transparent:!0,opacity:.9,depthWrite:!1,toneMapped:!1}));G.add(F,X),G.visible=!1,G.renderOrder=26,i.add(G);const W=new it(new Ls(.08,.125,20),new gi({color:11065599,side:Qe,transparent:!0,opacity:.65,depthWrite:!1,toneMapped:!1}));W.name="WireAimPreview",W.visible=!1,W.renderOrder=24,i.add(W);const tt=new Kt(14478335),K=new Kt(16757844),st=new Kt(16739138),A=new Kt;function O(mt){c=Array.isArray(mt)?mt.filter(Boolean):[]}function $(mt,ht){if(c.length===0)return null;const U=At=>{M.set(mt,At);const bt=M.intersectObjects(c,!0);for(let Dt=0;Dt<bt.length;Dt++){const gt=bt[Dt];if(gt.distance>=1.2&&gt.distance<=e&&gt.point.y>=.45)return gt}return null},dt=U(ht);if(dt)return dt;b.crossVectors(ht,w),b.lengthSq()<1e-4&&b.set(1,0,0),b.normalize(),R.crossVectors(b,ht).normalize();const at=[[0,.06],[-.06,.03],[.06,.03],[-.09,.06],[.09,.06],[0,-.05]];for(let At=0;At<at.length;At++){const[bt,Dt]=at[At];E.copy(ht).addScaledVector(b,bt).addScaledVector(R,Dt).normalize();const gt=U(E);if(gt)return gt}return null}function B(mt,ht,U){if(u)return W.visible=!1,p=!1,!1;const dt=$(ht,U);if(dt){p=!0,m.copy(dt.point),_=dt.distance,W.visible=!0,W.position.copy(dt.point),W.lookAt(mt.position);const at=Gt(dt.distance*.085,.55,2.2);W.scale.setScalar(at)}else p=!1,_=0,W.visible=!1;return p}function V(mt,ht,U){const dt=$(mt,ht);if(!dt)return{latched:!1};u=!0,v.copy(dt.point);const at=U.distanceTo(v);return d=at,l=Gt(at*.93,n,e),f=.25,h=0,g=.22,W.visible=!1,H.visible=!0,G.visible=!0,G.position.copy(v),{latched:!0,point:v.clone(),distance:at}}function Z(mt,ht=!1){if(!u)return!1;if(u=!1,f=0,H.visible=!1,G.visible=!1,ht&&mt){const U=4.6+f*3;mt.y=Math.max(mt.y+U*.65,U),mt.x*=1.14,mt.z*=1.14;const dt=Math.hypot(mt.x,mt.z);if(dt>15.5){const at=15.5/dt;mt.x*=at,mt.z*=at}}return!0}function j(mt,ht,U,dt={}){if(!u)return;const at=!!dt.reelIn,At=!!dt.extendOut;at?l=Math.max(n,l-r*mt):At&&(l=Math.min(e,l+a*mt)),T.subVectors(v,ht);const bt=T.length();if(d=bt,bt>.001){if(x.copy(T).divideScalar(bt),bt>l){const gt=bt-l,D=Math.min(gt*s,68);U.addScaledVector(x,D*mt);const P=U.dot(x);if(P<0){const ut=-P*Math.min(1,o*mt*2.2);U.addScaledVector(x,ut)}const J=2.4;if(gt>J){const ut=gt-J;ht.addScaledVector(x,ut*.72);const vt=U.dot(x);vt<0&&U.addScaledVector(x,-vt*.85)}f=Gt(gt/1.85,.12,1)}else at&&(l=Math.min(l,bt)),f=Math.max(0,f-mt*4);at&&bt>n+.15&&U.addScaledVector(x,12.5*mt);const Dt=U.length();Dt>14.5&&U.multiplyScalar(14.5/Dt)}h+=mt*38,g*=Math.exp(-4.8*mt)}function St(mt,ht,U){if(!u)return;S.copy(ht),T.subVectors(v,S);const dt=Math.max(.01,T.length());x.copy(T).divideScalar(dt),b.crossVectors(x,w),b.lengthSq()<1e-4&&b.set(1,0,0),b.normalize(),R.crossVectors(b,x).normalize();const at=Math.max(0,l-dt),At=Math.min(1.35,at*.45);for(let Dt=0;Dt<=I;Dt++){const gt=Dt/I;y.lerpVectors(S,v,gt);const D=4*gt*(1-gt);if(y.y-=At*D,g>.002){const J=Math.sin(gt*Math.PI*3+h)*g*D*.25;y.addScaledVector(b,J),y.addScaledVector(R,J*.6)}const P=Dt*3;L[P]=y.x,L[P+1]=y.y,L[P+2]=y.z}k.attributes.position.needsUpdate=!0,f<.5?A.lerpColors(tt,K,f*2):A.lerpColors(K,st,(f-.5)*2),q.color.copy(A),G.position.copy(v),X.lookAt(mt.position),F.rotation.y=U*3.5,F.rotation.x=U*2.2;const bt=1+.14*Math.sin(U*10)+f*.25;X.scale.setScalar(bt)}return{setGrappableObjects:O,updateAimPreview:B,fire:V,release:Z,stepPhysics:j,updateVisuals:St,isActive:()=>u,isHoverValid:()=>p,getState(){return{active:u,hoverValid:p,hoverDist:_,restLength:l,currentLength:d,tension:f,anchorPos:v.clone()}}}}const Mv=document.getElementById("app"),ql=document.getElementById("loading"),Yl=document.getElementById("loading-bar"),lr=document.getElementById("loading-status"),Sn=document.getElementById("hud"),Ei=document.getElementById("click-hint"),an=document.getElementById("bodycam-overlay"),$l=document.getElementById("bc-timecode"),Zl=document.getElementById("bc-exposure"),On=document.getElementById("wire-reticle"),Kl=document.getElementById("wr-tension-bar");function Bi(i,t){Yl&&(Yl.style.width=`${i}%`),lr&&(lr.textContent=t)}function Oi(){return new Promise(i=>requestAnimationFrame(()=>i()))}async function yv(){const i=new URLSearchParams(window.location.search),t=i.get("clean")==="1",e=i.get("cam"),n=i.get("bodycam")==="1";Bi(12,"WebGL2 HDR レンダラーを初期化中..."),await Oi();const s=new Ag({antialias:!0,powerPreference:"high-performance",stencil:!1,depth:!0});s.setPixelRatio(Math.min(window.devicePixelRatio||1,2)),s.setSize(window.innerWidth,window.innerHeight),s.shadowMap.enabled=!0,s.shadowMap.type=Ka,s.toneMapping=Dn,s.outputColorSpace=ne,s.info.autoReset=!1,Mv.appendChild(s.domElement);const o=new ir;o.fog=new dc(nn.FOG_COLOR_HEX,nn.FOG_DENSITY);const r=new _n(55,window.innerWidth/window.innerHeight,.08,360);Bi(28,"高解像度PBRテクスチャ・ラフネスマップを生成中..."),await Oi();const a=qg(s);a.createAddressPlateTexture=Yg,a.createNameplateTexture=$g,Bi(48,"HDR夕暮れ空・入道雲シェーダーとGI環境を構築中..."),await Oi();const c=Rg(),u=Jg();o.add(u.mesh);const l=e1(o,s,u,c),d=n1(s,{planeY:nn.REFLECTION_PLANE_Y,scale:.35,vrResolution:256,vrFrameInterval:4});Bi(64,"濡れたアスファルト路面・側溝・日本家屋を構築中..."),await Oi();const f=S1(a,d,l.giUniforms,vs);o.add(f.group);const h=k1(a,c,l.giUniforms,vs);o.add(h),Bi(80,"電柱・電線・庭木・生活プロップ・遠景車両を配置中..."),await Oi();const g=J1(a,c,l.giUniforms,vs);o.add(g.group);const v=tv(a,c,l.giUniforms,vs);o.add(v.group);const m=sv(a,c,l.giUniforms,vs);o.add(m.group);const p=dv(a,c,l.giUniforms,vs);o.add(p.group),Bi(90,"バウンスライト・HDRグローバルイルミネーションをベイク中..."),await Oi(),l.populateAnchorLights(),Go(h),Go(g.group),Go(m.group);for(const B of p.group.children)B.isGroup&&Go(B);o.traverse(B=>{B.isInstancedMesh&&(B.frustumCulled=!1)});const _=mv();let M=!1;function x(){_.init(),M||(M=!0,Ei&&Ei.classList.add("hidden"))}function T(B,V){const Z=Math.abs(V)>.72||B>13&&B<22&&V>.15||B>26&&B<38&&V>.05;_.playFootstep(Z)}const S=_v(o,{maxRange:32});S.setGrappableObjects([h,g.group,v.group,p.group]);const b=pv(r,s.domElement,c,{wireAction:S,onInteract:x,onStep:T,onJump:()=>_.playJump(),onLand:B=>_.playLand(B),onWireFire:()=>_.playWireFire(),onWireRelease:B=>_.playWireRelease(B),onToggleBodycam(){an&&an.classList.toggle("active")},onToggleHud(){Sn&&Sn.classList.toggle("hidden")},onToggleMute(){_.toggleMute()},onTogglePerfDrawer(){w&&w.toggleDrawer()},onGamepadChange(B){const V=document.getElementById("hud-gamepad-line");V&&V.classList.toggle("connected",!!B)}});let R=t,E=n,y=!0,w=null;function I(B){const V=s.xr.isPresenting,Z=V||!B.postProcess;B.planarReflection==="off"?(d.setConfig({enabled:!1}),f.setPlanarReflectionEnabled(!1)):B.planarReflection==="full"?(d.setConfig({enabled:!0,vrResolution:320,vrFrameInterval:1,desktopFrameInterval:1}),f.setPlanarReflectionEnabled(!0)):(d.setConfig({enabled:!0,vrResolution:256,vrFrameInterval:4,desktopFrameInterval:2}),f.setPlanarReflectionEnabled(!0));const j=V?B.bakedSkyVR:B.bakedSkyDesktop;if(u.setVRMode(j,s,Z),Z?(s.toneMapping=jl,s.toneMappingExposure=1.28):(s.toneMapping=Dn,s.toneMappingExposure=1),y!==!!B.shadows&&(y=!!B.shadows,s.shadowMap.enabled=y,o.traverse(St=>{if(St.isMesh&&St.material){const mt=Array.isArray(St.material)?St.material:[St.material];for(let ht=0;ht<mt.length;ht++)mt[ht]&&(mt[ht].needsUpdate=!0)}}),y&&(s.shadowMap.autoUpdate=!1,s.shadowMap.needsUpdate=!0)),V)k.setFoveation(B.vrFoveation??1);else{const St=Math.min(window.devicePixelRatio||1,B.pixelRatioCap||1.5);Math.abs(s.getPixelRatio()-St)>.01&&(s.setPixelRatio(St),s.setSize(window.innerWidth,window.innerHeight),d.setSize(window.innerWidth,window.innerHeight),L&&L.setSize(window.innerWidth,window.innerHeight))}m.group.visible=B.streetProps!==!1,v.group.visible=B.foliage!==!1}let L=null;w=xv({cleanMode:t,onChange(B){I(B)}});const k=gv(s,o,r,c,{cleanMode:t,onInteract:x,onStep:T,getDesktopPose:()=>b.getState(),setDesktopPose:(B,V,Z,j,St)=>b.setCustomPose(B,V,Z,j,St),getVRConfig:()=>({vrScale:w.settings.vrScale,vrFoveation:w.settings.vrFoveation}),onLeftGripConnected(B){w.attachVrHud(B,k.xrRig)},onCycleQualityPreset(){w.cyclePreset()},onToggleVRHud(){w.toggleVrHud()},onEnterVR(){d.setVRMode(!0),I(w.settings),w.syncVrHudVisibility(),R=Sn?Sn.classList.contains("hidden"):!0,E=an?an.classList.contains("active"):!1,Sn&&Sn.classList.add("hidden"),Ei&&Ei.classList.add("hidden"),an&&an.classList.remove("active"),On&&On.classList.add("hidden"),S.isActive()&&S.release(null,!1)},onExitVR(){d.setVRMode(!1,window.innerWidth,window.innerHeight),I(w.settings),w.syncVrHudVisibility(),Sn&&!R&&Sn.classList.remove("hidden"),an&&E&&an.classList.add("active"),On&&!t&&On.classList.remove("hidden")}});if(w.attachVrHud(k.grips[0],k.xrRig),e!==null){const B=parseInt(e,10);Number.isNaN(B)||(b.setPoseFromPreset(B),b.setStaticMode(!0))}t&&(Sn&&Sn.classList.add("hidden"),Ei&&Ei.classList.add("hidden"),On&&On.classList.add("hidden")),n&&an&&an.classList.add("active"),L=l1(s,o,r),u.mesh.position.set(r.position.x,0,r.position.z),d.update(o,r,[f.roadMesh]),await l.captureSceneGIProbe(),I(w.settings),s.shadowMap.autoUpdate=!1,w.settings.shadows&&(s.shadowMap.needsUpdate=!0),Bi(100,"準備完了"),await Oi(),ql&&ql.classList.add("hidden"),window.addEventListener("keydown",B=>{k.isPresenting()||(B.code==="KeyH"&&Sn?Sn.classList.toggle("hidden"):B.code==="KeyB"&&an?an.classList.toggle("active"):B.code==="KeyM"&&_.toggleMute())});function q(){if(s.xr.isPresenting)return;const B=window.innerWidth,V=window.innerHeight;r.aspect=B/V,r.updateProjectionMatrix(),s.setSize(B,V),d.setSize(B,V),L.setSize(B,V)}window.addEventListener("resize",q);const H=new Vf,G=new C;let F=0,X=0,W=60,tt=0,K=0;const st=17*3600+2880+12;function A(B){const V=Math.floor(st+B),Z=String(Math.floor(V/3600)%24).padStart(2,"0"),j=String(Math.floor(V%3600/60)).padStart(2,"0"),St=String(V%60).padStart(2,"0");return`${Z}:${j}:${St}`}function O(B){return Math.max(400,Math.min(6400,Math.round(B/100)*100))}window.__alleyDebug={ready:!0,presets:Vi,setPreset(B,V=!0){return b.setStaticMode(V),b.setPoseFromPreset(B)},setCustomPose(B,V,Z,j,St,mt=!0){b.setStaticMode(mt),b.setCustomPose(B,V,Z,j,St)},setCleanUI(B){Sn&&Sn.classList.toggle("hidden",!!B),Ei&&Ei.classList.toggle("hidden",!!B),On&&On.classList.toggle("hidden",!!B);const V=document.getElementById("vr-btn");V&&V.classList.toggle("hidden",!!B),w.setCleanMode(!!B)},setBodycamOverlay(B){an&&an.classList.toggle("active",!!B)},setExposureBias(B){L.setExposureBias(B)},perf:w,wireAction:S,bodyCam:b,recheckVR:()=>k.checkSupport(),enterVR:()=>k.startVR(),setBakedVRSkyPreview(B){w.settings.bakedSkyDesktop=!!B,I(w.settings)},vrRig:k.xrRig,getStats(){const B=b.getState();return{fps:Math.round(w.metrics.fps||W),avgMs:Number(w.metrics.avgMs.toFixed(1)),p95Ms:Number(w.metrics.p95Ms.toFixed(1)),preset:w.settings.preset,frameCount:X,exposure:Number(L.getExposure().toFixed(3)),vrEnabled:s.xr.enabled,vrSupported:k.isSupported(),vrPresenting:k.isPresenting(),cameraPos:[Number(r.position.x.toFixed(2)),Number(r.position.y.toFixed(2)),Number(r.position.z.toFixed(2))],yaw:Number(B.yaw.toFixed(3)),pitch:Number(B.pitch.toFixed(3)),drawCalls:w.metrics.drawCalls||s.info.render.calls,triangles:w.metrics.triangles||s.info.render.triangles,lightAnchors:c.lightAnchors.length,wireAnchors:c.wireAnchors.length,colliders:c.colliders.length}}};function $(B,V){s.info.reset();const Z=Math.min(H.getDelta(),.05);F+=Z,X+=1,tt+=Z,K+=1,tt>=.5&&(W=K/tt,tt=0,K=0);const j=s.xr.isPresenting;if(j)k.update(Z,F,V);else if(b.update(Z,F),On&&!On.classList.contains("hidden")){const U=S.getState();On.classList.toggle("latched",U.active),On.classList.toggle("in-range",!U.active&&U.hoverValid),U.active&&Kl&&(Kl.style.width=`${Math.round(U.tension*100)}%`)}u.update(F),l.update(F),f.update(F),v.group.visible&&v.update(F),p.update(F),_.update(Z);const St=j?k.getLiveHeadPose():null;if(St?G.copy(St.position):G.copy(r.position),u.mesh.position.set(G.x,0,G.z),d.update(o,r,[f.roadMesh,m.group],St),j||!w.settings.postProcess)s.render(o,r);else if(L.render(Z,F),X%8===0&&an&&an.classList.contains("active")&&($l&&($l.textContent=A(F)),Zl)){const U=L.getExposure(),dt=Math.log2(Math.max(U,.01)),at=Math.round(O(800/Math.max(U,.25)));Zl.textContent=`EV ${dt>=0?"+":""}${dt.toFixed(1)} / ISO ${at}`}const ht=j?"WebXR Stereo":w.settings.postProcess?"Desktop HDR":"Desktop Direct";w.recordFrame(s,j,ht)}s.setAnimationLoop($)}yv().catch(i=>{console.error("Failed to initialize Rainy Twilight Alley:",i),lr&&(lr.textContent=`初期化エラー: ${i.message||i}`)});
