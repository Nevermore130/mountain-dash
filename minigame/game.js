(()=>{var xc="160";var Ip=0,eu=1,Dp=2;var kf=0,zf=1,Np=2,Qn=3,Mn=0,Yt=1,Mt=2;var vi=0,Ns=1,Ro=2,tu=3,nu=4,Up=5,Yi=100,Op=101,Fp=102,iu=103,su=104,Bp=200,kp=201,zp=202,Hp=203,Fl=204,Bl=205,Vp=206,Gp=207,Wp=208,Xp=209,qp=210,Yp=211,Kp=212,$p=213,Zp=214,jp=0,Jp=1,Qp=2,Co=3,em=4,tm=5,nm=6,im=7,yc=0,sm=1,rm=2,kn=0,om=1,am=2,lm=3,cm=4,hm=5,um=6,ru="attached",fm="detached",Hf=300,Fs=301,Bs=302,kl=303,zl=304,ca=306,In=1e3,mn=1001,Er=1002,Je=1003,Po=1004;var Zi=1005;var dt=1006,vc=1007;var zn=1008;var Mi=1009,dm=1010,pm=1011,Mc=1012,Vf=1013,xi=1014,ti=1015,Ar=1016,Gf=1017,Wf=1018,ji=1020,mm=1021,cn=1023,gm=1024,_m=1025,Ji=1026,ks=1027,xm=1028,Xf=1029,ym=1030,qf=1031,Yf=1033,il=33776,sl=33777,rl=33778,ol=33779,ou=35840,au=35841,lu=35842,cu=35843,Kf=36196,hu=37492,uu=37496,fu=37808,du=37809,pu=37810,mu=37811,gu=37812,_u=37813,xu=37814,yu=37815,vu=37816,Mu=37817,bu=37818,Su=37819,Tu=37820,wu=37821,al=36492,Eu=36494,Au=36495,vm=36283,Ru=36284,Cu=36285,Pu=36286,bc=2200,Sc=2201,Mm=2202,zs=2300,es=2301,ll=2302,Ps=2400,Ls=2401,Lo=2402,Tc=2500,bm=2501,$f=0,ha=1,Br=2,Zf=3e3,Qi=3001,Sm=3200,wc=3201,Ec=0,Tm=1,bt="",rt="srgb",Dt="srgb-linear",Ac="display-p3",ua="display-p3-linear",Io="linear",ut="srgb",Do="rec709",No="p3";var cs=7680;var Lu=519,wm=512,Em=513,Am=514,jf=515,Rm=516,Cm=517,Pm=518,Lm=519,Hl=35044,wn=35048;var Iu="300 es",Vl=1035,ni=2e3,Uo=2001,ii=class{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});let n=this._listeners;n[e]===void 0&&(n[e]=[]),n[e].indexOf(t)===-1&&n[e].push(t)}hasEventListener(e,t){if(this._listeners===void 0)return!1;let n=this._listeners;return n[e]!==void 0&&n[e].indexOf(t)!==-1}removeEventListener(e,t){if(this._listeners===void 0)return;let i=this._listeners[e];if(i!==void 0){let r=i.indexOf(t);r!==-1&&i.splice(r,1)}}dispatchEvent(e){if(this._listeners===void 0)return;let n=this._listeners[e.type];if(n!==void 0){e.target=this;let i=n.slice(0);for(let r=0,o=i.length;r<o;r++)i[r].call(this,e);e.target=null}}},Wt=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],Du=1234567,br=Math.PI/180,Hs=180/Math.PI;function Ln(){let s=Math.random()*4294967295|0,e=Math.random()*4294967295|0,t=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(Wt[s&255]+Wt[s>>8&255]+Wt[s>>16&255]+Wt[s>>24&255]+"-"+Wt[e&255]+Wt[e>>8&255]+"-"+Wt[e>>16&15|64]+Wt[e>>24&255]+"-"+Wt[t&63|128]+Wt[t>>8&255]+"-"+Wt[t>>16&255]+Wt[t>>24&255]+Wt[n&255]+Wt[n>>8&255]+Wt[n>>16&255]+Wt[n>>24&255]).toLowerCase()}function qt(s,e,t){return Math.max(e,Math.min(t,s))}function Rc(s,e){return(s%e+e)%e}function Im(s,e,t,n,i){return n+(s-e)*(i-n)/(t-e)}function Dm(s,e,t){return s!==e?(t-s)/(e-s):0}function Sr(s,e,t){return(1-t)*s+t*e}function Nm(s,e,t,n){return Sr(s,e,1-Math.exp(-t*n))}function Um(s,e=1){return e-Math.abs(Rc(s,e*2)-e)}function Om(s,e,t){return s<=e?0:s>=t?1:(s=(s-e)/(t-e),s*s*(3-2*s))}function Fm(s,e,t){return s<=e?0:s>=t?1:(s=(s-e)/(t-e),s*s*s*(s*(s*6-15)+10))}function Bm(s,e){return s+Math.floor(Math.random()*(e-s+1))}function km(s,e){return s+Math.random()*(e-s)}function zm(s){return s*(.5-Math.random())}function Hm(s){s!==void 0&&(Du=s);let e=Du+=1831565813;return e=Math.imul(e^e>>>15,e|1),e^=e+Math.imul(e^e>>>7,e|61),((e^e>>>14)>>>0)/4294967296}function Vm(s){return s*br}function Gm(s){return s*Hs}function Gl(s){return(s&s-1)===0&&s!==0}function Wm(s){return Math.pow(2,Math.ceil(Math.log(s)/Math.LN2))}function Oo(s){return Math.pow(2,Math.floor(Math.log(s)/Math.LN2))}function Xm(s,e,t,n,i){let r=Math.cos,o=Math.sin,a=r(t/2),l=o(t/2),c=r((e+n)/2),h=o((e+n)/2),u=r((e-n)/2),f=o((e-n)/2),d=r((n-e)/2),g=o((n-e)/2);switch(i){case"XYX":s.set(a*h,l*u,l*f,a*c);break;case"YZY":s.set(l*f,a*h,l*u,a*c);break;case"ZXZ":s.set(l*u,l*f,a*h,a*c);break;case"XZX":s.set(a*h,l*g,l*d,a*c);break;case"YXY":s.set(l*d,a*h,l*g,a*c);break;case"ZYZ":s.set(l*g,l*d,a*h,a*c);break;default:console.warn("THREE.MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+i)}}function Bn(s,e){switch(e.constructor){case Float32Array:return s;case Uint32Array:return s/4294967295;case Uint16Array:return s/65535;case Uint8Array:return s/255;case Int32Array:return Math.max(s/2147483647,-1);case Int16Array:return Math.max(s/32767,-1);case Int8Array:return Math.max(s/127,-1);default:throw new Error("Invalid component type.")}}function it(s,e){switch(e.constructor){case Float32Array:return s;case Uint32Array:return Math.round(s*4294967295);case Uint16Array:return Math.round(s*65535);case Uint8Array:return Math.round(s*255);case Int32Array:return Math.round(s*2147483647);case Int16Array:return Math.round(s*32767);case Int8Array:return Math.round(s*127);default:throw new Error("Invalid component type.")}}var Jf={DEG2RAD:br,RAD2DEG:Hs,generateUUID:Ln,clamp:qt,euclideanModulo:Rc,mapLinear:Im,inverseLerp:Dm,lerp:Sr,damp:Nm,pingpong:Um,smoothstep:Om,smootherstep:Fm,randInt:Bm,randFloat:km,randFloatSpread:zm,seededRandom:Hm,degToRad:Vm,radToDeg:Gm,isPowerOfTwo:Gl,ceilPowerOfTwo:Wm,floorPowerOfTwo:Oo,setQuaternionFromProperEuler:Xm,normalize:it,denormalize:Bn},ve=class s{constructor(e=0,t=0){s.prototype.isVector2=!0,this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){let t=this.x,n=this.y,i=e.elements;return this.x=i[0]*t+i[3]*n+i[6],this.y=i[1]*t+i[4]*n+i[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=Math.max(e.x,Math.min(t.x,this.x)),this.y=Math.max(e.y,Math.min(t.y,this.y)),this}clampScalar(e,t){return this.x=Math.max(e,Math.min(t,this.x)),this.y=Math.max(e,Math.min(t,this.y)),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Math.max(e,Math.min(t,n)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(qt(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y;return t*t+n*n}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){let n=Math.cos(t),i=Math.sin(t),r=this.x-e.x,o=this.y-e.y;return this.x=r*n-o*i+e.x,this.y=r*i+o*n+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},We=class s{constructor(e,t,n,i,r,o,a,l,c){s.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,n,i,r,o,a,l,c)}set(e,t,n,i,r,o,a,l,c){let h=this.elements;return h[0]=e,h[1]=i,h[2]=a,h[3]=t,h[4]=r,h[5]=l,h[6]=n,h[7]=o,h[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],this}extractBasis(e,t,n){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(e){let t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,i=t.elements,r=this.elements,o=n[0],a=n[3],l=n[6],c=n[1],h=n[4],u=n[7],f=n[2],d=n[5],g=n[8],_=i[0],m=i[3],p=i[6],y=i[1],x=i[4],M=i[7],E=i[2],T=i[5],R=i[8];return r[0]=o*_+a*y+l*E,r[3]=o*m+a*x+l*T,r[6]=o*p+a*M+l*R,r[1]=c*_+h*y+u*E,r[4]=c*m+h*x+u*T,r[7]=c*p+h*M+u*R,r[2]=f*_+d*y+g*E,r[5]=f*m+d*x+g*T,r[8]=f*p+d*M+g*R,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[1],i=e[2],r=e[3],o=e[4],a=e[5],l=e[6],c=e[7],h=e[8];return t*o*h-t*a*c-n*r*h+n*a*l+i*r*c-i*o*l}invert(){let e=this.elements,t=e[0],n=e[1],i=e[2],r=e[3],o=e[4],a=e[5],l=e[6],c=e[7],h=e[8],u=h*o-a*c,f=a*l-h*r,d=c*r-o*l,g=t*u+n*f+i*d;if(g===0)return this.set(0,0,0,0,0,0,0,0,0);let _=1/g;return e[0]=u*_,e[1]=(i*c-h*n)*_,e[2]=(a*n-i*o)*_,e[3]=f*_,e[4]=(h*t-i*l)*_,e[5]=(i*r-a*t)*_,e[6]=d*_,e[7]=(n*l-c*t)*_,e[8]=(o*t-n*r)*_,this}transpose(){let e,t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){let t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,n,i,r,o,a){let l=Math.cos(r),c=Math.sin(r);return this.set(n*l,n*c,-n*(l*o+c*a)+o+e,-i*c,i*l,-i*(-c*o+l*a)+a+t,0,0,1),this}scale(e,t){return this.premultiply(cl.makeScale(e,t)),this}rotate(e){return this.premultiply(cl.makeRotation(-e)),this}translate(e,t){return this.premultiply(cl.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,n,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){let t=this.elements,n=e.elements;for(let i=0;i<9;i++)if(t[i]!==n[i])return!1;return!0}fromArray(e,t=0){for(let n=0;n<9;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e}clone(){return new this.constructor().fromArray(this.elements)}},cl=new We;function Qf(s){for(let e=s.length-1;e>=0;--e)if(s[e]>=65535)return!0;return!1}function Rr(s){return document.createElementNS("http://www.w3.org/1999/xhtml",s)}function qm(){let s=Rr("canvas");return s.style.display="block",s}var Nu={};function Tr(s){s in Nu||(Nu[s]=!0,console.warn(s))}var Uu=new We().set(.8224621,.177538,0,.0331941,.9668058,0,.0170827,.0723974,.9105199),Ou=new We().set(1.2249401,-.2249404,0,-.0420569,1.0420571,0,-.0196376,-.0786361,1.0982735),Zr={[Dt]:{transfer:Io,primaries:Do,toReference:s=>s,fromReference:s=>s},[rt]:{transfer:ut,primaries:Do,toReference:s=>s.convertSRGBToLinear(),fromReference:s=>s.convertLinearToSRGB()},[ua]:{transfer:Io,primaries:No,toReference:s=>s.applyMatrix3(Ou),fromReference:s=>s.applyMatrix3(Uu)},[Ac]:{transfer:ut,primaries:No,toReference:s=>s.convertSRGBToLinear().applyMatrix3(Ou),fromReference:s=>s.applyMatrix3(Uu).convertLinearToSRGB()}},Ym=new Set([Dt,ua]),Ze={enabled:!0,_workingColorSpace:Dt,get workingColorSpace(){return this._workingColorSpace},set workingColorSpace(s){if(!Ym.has(s))throw new Error(`Unsupported working color space, "${s}".`);this._workingColorSpace=s},convert:function(s,e,t){if(this.enabled===!1||e===t||!e||!t)return s;let n=Zr[e].toReference,i=Zr[t].fromReference;return i(n(s))},fromWorkingColorSpace:function(s,e){return this.convert(s,this._workingColorSpace,e)},toWorkingColorSpace:function(s,e){return this.convert(s,e,this._workingColorSpace)},getPrimaries:function(s){return Zr[s].primaries},getTransfer:function(s){return s===bt?Io:Zr[s].transfer}};function Us(s){return s<.04045?s*.0773993808:Math.pow(s*.9478672986+.0521327014,2.4)}function hl(s){return s<.0031308?s*12.92:1.055*Math.pow(s,.41666)-.055}var hs,Fo=class{static getDataURL(e){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement=="undefined")return e.src;let t;if(e instanceof HTMLCanvasElement)t=e;else{hs===void 0&&(hs=Rr("canvas")),hs.width=e.width,hs.height=e.height;let n=hs.getContext("2d");e instanceof ImageData?n.putImageData(e,0,0):n.drawImage(e,0,0,e.width,e.height),t=hs}return t.width>2048||t.height>2048?(console.warn("THREE.ImageUtils.getDataURL: Image converted to jpg for performance reasons",e),t.toDataURL("image/jpeg",.6)):t.toDataURL("image/png")}static sRGBToLinear(e){if(typeof HTMLImageElement!="undefined"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement!="undefined"&&e instanceof HTMLCanvasElement||typeof ImageBitmap!="undefined"&&e instanceof ImageBitmap){let t=Rr("canvas");t.width=e.width,t.height=e.height;let n=t.getContext("2d");n.drawImage(e,0,0,e.width,e.height);let i=n.getImageData(0,0,e.width,e.height),r=i.data;for(let o=0;o<r.length;o++)r[o]=Us(r[o]/255)*255;return n.putImageData(i,0,0),t}else if(e.data){let t=e.data.slice(0);for(let n=0;n<t.length;n++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[n]=Math.floor(Us(t[n]/255)*255):t[n]=Us(t[n]);return{data:t,width:e.width,height:e.height}}else return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}},Km=0,Bo=class{constructor(e=null){this.isSource=!0,Object.defineProperty(this,"id",{value:Km++}),this.uuid=Ln(),this.data=e,this.version=0}set needsUpdate(e){e===!0&&this.version++}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];let n={uuid:this.uuid,url:""},i=this.data;if(i!==null){let r;if(Array.isArray(i)){r=[];for(let o=0,a=i.length;o<a;o++)i[o].isDataTexture?r.push(ul(i[o].image)):r.push(ul(i[o]))}else r=ul(i);n.url=r}return t||(e.images[this.uuid]=n),n}};function ul(s){return typeof HTMLImageElement!="undefined"&&s instanceof HTMLImageElement||typeof HTMLCanvasElement!="undefined"&&s instanceof HTMLCanvasElement||typeof ImageBitmap!="undefined"&&s instanceof ImageBitmap?Fo.getDataURL(s):s.data?{data:Array.from(s.data),width:s.width,height:s.height,type:s.data.constructor.name}:(console.warn("THREE.Texture: Unable to serialize Texture."),{})}var $m=0,Nt=class s extends ii{constructor(e=s.DEFAULT_IMAGE,t=s.DEFAULT_MAPPING,n=mn,i=mn,r=dt,o=zn,a=cn,l=Mi,c=s.DEFAULT_ANISOTROPY,h=bt){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:$m++}),this.uuid=Ln(),this.name="",this.source=new Bo(e),this.mipmaps=[],this.mapping=t,this.channel=0,this.wrapS=n,this.wrapT=i,this.magFilter=r,this.minFilter=o,this.anisotropy=c,this.format=a,this.internalFormat=null,this.type=l,this.offset=new ve(0,0),this.repeat=new ve(1,1),this.center=new ve(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new We,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,typeof h=="string"?this.colorSpace=h:(Tr("THREE.Texture: Property .encoding has been replaced by .colorSpace."),this.colorSpace=h===Qi?rt:bt),this.userData={},this.version=0,this.onUpdate=null,this.isRenderTargetTexture=!1,this.needsPMREMUpdate=!1}get image(){return this.source.data}set image(e=null){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];let n={metadata:{version:4.6,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),t||(e.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(e){if(this.mapping!==Hf)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case In:e.x=e.x-Math.floor(e.x);break;case mn:e.x=e.x<0?0:1;break;case Er:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x=e.x-Math.floor(e.x);break}if(e.y<0||e.y>1)switch(this.wrapT){case In:e.y=e.y-Math.floor(e.y);break;case mn:e.y=e.y<0?0:1;break;case Er:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y=e.y-Math.floor(e.y);break}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}get encoding(){return Tr("THREE.Texture: Property .encoding has been replaced by .colorSpace."),this.colorSpace===rt?Qi:Zf}set encoding(e){Tr("THREE.Texture: Property .encoding has been replaced by .colorSpace."),this.colorSpace=e===Qi?rt:bt}};Nt.DEFAULT_IMAGE=null;Nt.DEFAULT_MAPPING=Hf;Nt.DEFAULT_ANISOTROPY=1;var ot=class s{constructor(e=0,t=0,n=0,i=1){s.prototype.isVector4=!0,this.x=e,this.y=t,this.z=n,this.w=i}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,n,i){return this.x=e,this.y=t,this.z=n,this.w=i,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w!==void 0?e.w:1,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){let t=this.x,n=this.y,i=this.z,r=this.w,o=e.elements;return this.x=o[0]*t+o[4]*n+o[8]*i+o[12]*r,this.y=o[1]*t+o[5]*n+o[9]*i+o[13]*r,this.z=o[2]*t+o[6]*n+o[10]*i+o[14]*r,this.w=o[3]*t+o[7]*n+o[11]*i+o[15]*r,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){this.w=2*Math.acos(e.w);let t=Math.sqrt(1-e.w*e.w);return t<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/t,this.y=e.y/t,this.z=e.z/t),this}setAxisAngleFromRotationMatrix(e){let t,n,i,r,l=e.elements,c=l[0],h=l[4],u=l[8],f=l[1],d=l[5],g=l[9],_=l[2],m=l[6],p=l[10];if(Math.abs(h-f)<.01&&Math.abs(u-_)<.01&&Math.abs(g-m)<.01){if(Math.abs(h+f)<.1&&Math.abs(u+_)<.1&&Math.abs(g+m)<.1&&Math.abs(c+d+p-3)<.1)return this.set(1,0,0,0),this;t=Math.PI;let x=(c+1)/2,M=(d+1)/2,E=(p+1)/2,T=(h+f)/4,R=(u+_)/4,I=(g+m)/4;return x>M&&x>E?x<.01?(n=0,i=.707106781,r=.707106781):(n=Math.sqrt(x),i=T/n,r=R/n):M>E?M<.01?(n=.707106781,i=0,r=.707106781):(i=Math.sqrt(M),n=T/i,r=I/i):E<.01?(n=.707106781,i=.707106781,r=0):(r=Math.sqrt(E),n=R/r,i=I/r),this.set(n,i,r,t),this}let y=Math.sqrt((m-g)*(m-g)+(u-_)*(u-_)+(f-h)*(f-h));return Math.abs(y)<.001&&(y=1),this.x=(m-g)/y,this.y=(u-_)/y,this.z=(f-h)/y,this.w=Math.acos((c+d+p-1)/2),this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=Math.max(e.x,Math.min(t.x,this.x)),this.y=Math.max(e.y,Math.min(t.y,this.y)),this.z=Math.max(e.z,Math.min(t.z,this.z)),this.w=Math.max(e.w,Math.min(t.w,this.w)),this}clampScalar(e,t){return this.x=Math.max(e,Math.min(t,this.x)),this.y=Math.max(e,Math.min(t,this.y)),this.z=Math.max(e,Math.min(t,this.z)),this.w=Math.max(e,Math.min(t,this.w)),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Math.max(e,Math.min(t,n)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this.w=e.w+(t.w-e.w)*n,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},Wl=class extends ii{constructor(e=1,t=1,n={}){super(),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=1,this.scissor=new ot(0,0,e,t),this.scissorTest=!1,this.viewport=new ot(0,0,e,t);let i={width:e,height:t,depth:1};n.encoding!==void 0&&(Tr("THREE.WebGLRenderTarget: option.encoding has been replaced by option.colorSpace."),n.colorSpace=n.encoding===Qi?rt:bt),n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:dt,depthBuffer:!0,stencilBuffer:!1,depthTexture:null,samples:0},n),this.texture=new Nt(i,n.mapping,n.wrapS,n.wrapT,n.magFilter,n.minFilter,n.format,n.type,n.anisotropy,n.colorSpace),this.texture.isRenderTargetTexture=!0,this.texture.flipY=!1,this.texture.generateMipmaps=n.generateMipmaps,this.texture.internalFormat=n.internalFormat,this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.depthTexture=n.depthTexture,this.samples=n.samples}setSize(e,t,n=1){(this.width!==e||this.height!==t||this.depth!==n)&&(this.width=e,this.height=t,this.depth=n,this.texture.image.width=e,this.texture.image.height=t,this.texture.image.depth=n,this.dispose()),this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.texture=e.texture.clone(),this.texture.isRenderTargetTexture=!0;let t=Object.assign({},e.texture.image);return this.texture.source=new Bo(t),this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,e.depthTexture!==null&&(this.depthTexture=e.depthTexture.clone()),this.samples=e.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}},Dn=class extends Wl{constructor(e=1,t=1,n={}){super(e,t,n),this.isWebGLRenderTarget=!0}},ko=class extends Nt{constructor(e=null,t=1,n=1,i=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:t,height:n,depth:i},this.magFilter=Je,this.minFilter=Je,this.wrapR=mn,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var Xl=class extends Nt{constructor(e=null,t=1,n=1,i=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:t,height:n,depth:i},this.magFilter=Je,this.minFilter=Je,this.wrapR=mn,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var hn=class{constructor(e=0,t=0,n=0,i=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=n,this._w=i}static slerpFlat(e,t,n,i,r,o,a){let l=n[i+0],c=n[i+1],h=n[i+2],u=n[i+3],f=r[o+0],d=r[o+1],g=r[o+2],_=r[o+3];if(a===0){e[t+0]=l,e[t+1]=c,e[t+2]=h,e[t+3]=u;return}if(a===1){e[t+0]=f,e[t+1]=d,e[t+2]=g,e[t+3]=_;return}if(u!==_||l!==f||c!==d||h!==g){let m=1-a,p=l*f+c*d+h*g+u*_,y=p>=0?1:-1,x=1-p*p;if(x>Number.EPSILON){let E=Math.sqrt(x),T=Math.atan2(E,p*y);m=Math.sin(m*T)/E,a=Math.sin(a*T)/E}let M=a*y;if(l=l*m+f*M,c=c*m+d*M,h=h*m+g*M,u=u*m+_*M,m===1-a){let E=1/Math.sqrt(l*l+c*c+h*h+u*u);l*=E,c*=E,h*=E,u*=E}}e[t]=l,e[t+1]=c,e[t+2]=h,e[t+3]=u}static multiplyQuaternionsFlat(e,t,n,i,r,o){let a=n[i],l=n[i+1],c=n[i+2],h=n[i+3],u=r[o],f=r[o+1],d=r[o+2],g=r[o+3];return e[t]=a*g+h*u+l*d-c*f,e[t+1]=l*g+h*f+c*u-a*d,e[t+2]=c*g+h*d+a*f-l*u,e[t+3]=h*g-a*u-l*f-c*d,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,n,i){return this._x=e,this._y=t,this._z=n,this._w=i,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){let n=e._x,i=e._y,r=e._z,o=e._order,a=Math.cos,l=Math.sin,c=a(n/2),h=a(i/2),u=a(r/2),f=l(n/2),d=l(i/2),g=l(r/2);switch(o){case"XYZ":this._x=f*h*u+c*d*g,this._y=c*d*u-f*h*g,this._z=c*h*g+f*d*u,this._w=c*h*u-f*d*g;break;case"YXZ":this._x=f*h*u+c*d*g,this._y=c*d*u-f*h*g,this._z=c*h*g-f*d*u,this._w=c*h*u+f*d*g;break;case"ZXY":this._x=f*h*u-c*d*g,this._y=c*d*u+f*h*g,this._z=c*h*g+f*d*u,this._w=c*h*u-f*d*g;break;case"ZYX":this._x=f*h*u-c*d*g,this._y=c*d*u+f*h*g,this._z=c*h*g-f*d*u,this._w=c*h*u+f*d*g;break;case"YZX":this._x=f*h*u+c*d*g,this._y=c*d*u+f*h*g,this._z=c*h*g-f*d*u,this._w=c*h*u-f*d*g;break;case"XZY":this._x=f*h*u-c*d*g,this._y=c*d*u-f*h*g,this._z=c*h*g+f*d*u,this._w=c*h*u+f*d*g;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+o)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){let n=t/2,i=Math.sin(n);return this._x=e.x*i,this._y=e.y*i,this._z=e.z*i,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(e){let t=e.elements,n=t[0],i=t[4],r=t[8],o=t[1],a=t[5],l=t[9],c=t[2],h=t[6],u=t[10],f=n+a+u;if(f>0){let d=.5/Math.sqrt(f+1);this._w=.25/d,this._x=(h-l)*d,this._y=(r-c)*d,this._z=(o-i)*d}else if(n>a&&n>u){let d=2*Math.sqrt(1+n-a-u);this._w=(h-l)/d,this._x=.25*d,this._y=(i+o)/d,this._z=(r+c)/d}else if(a>u){let d=2*Math.sqrt(1+a-n-u);this._w=(r-c)/d,this._x=(i+o)/d,this._y=.25*d,this._z=(l+h)/d}else{let d=2*Math.sqrt(1+u-n-a);this._w=(o-i)/d,this._x=(r+c)/d,this._y=(l+h)/d,this._z=.25*d}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let n=e.dot(t)+1;return n<Number.EPSILON?(n=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=n):(this._x=0,this._y=-e.z,this._z=e.y,this._w=n)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=n),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(qt(this.dot(e),-1,1)))}rotateTowards(e,t){let n=this.angleTo(e);if(n===0)return this;let i=Math.min(1,t/n);return this.slerp(e,i),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){let n=e._x,i=e._y,r=e._z,o=e._w,a=t._x,l=t._y,c=t._z,h=t._w;return this._x=n*h+o*a+i*c-r*l,this._y=i*h+o*l+r*a-n*c,this._z=r*h+o*c+n*l-i*a,this._w=o*h-n*a-i*l-r*c,this._onChangeCallback(),this}slerp(e,t){if(t===0)return this;if(t===1)return this.copy(e);let n=this._x,i=this._y,r=this._z,o=this._w,a=o*e._w+n*e._x+i*e._y+r*e._z;if(a<0?(this._w=-e._w,this._x=-e._x,this._y=-e._y,this._z=-e._z,a=-a):this.copy(e),a>=1)return this._w=o,this._x=n,this._y=i,this._z=r,this;let l=1-a*a;if(l<=Number.EPSILON){let d=1-t;return this._w=d*o+t*this._w,this._x=d*n+t*this._x,this._y=d*i+t*this._y,this._z=d*r+t*this._z,this.normalize(),this}let c=Math.sqrt(l),h=Math.atan2(c,a),u=Math.sin((1-t)*h)/c,f=Math.sin(t*h)/c;return this._w=o*u+this._w*f,this._x=n*u+this._x*f,this._y=i*u+this._y*f,this._z=r*u+this._z*f,this._onChangeCallback(),this}slerpQuaternions(e,t,n){return this.copy(e).slerp(t,n)}random(){let e=Math.random(),t=Math.sqrt(1-e),n=Math.sqrt(e),i=2*Math.PI*Math.random(),r=2*Math.PI*Math.random();return this.set(t*Math.cos(i),n*Math.sin(r),n*Math.cos(r),t*Math.sin(i))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},C=class s{constructor(e=0,t=0,n=0){s.prototype.isVector3=!0,this.x=e,this.y=t,this.z=n}set(e,t,n){return n===void 0&&(n=this.z),this.x=e,this.y=t,this.z=n,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(Fu.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(Fu.setFromAxisAngle(e,t))}applyMatrix3(e){let t=this.x,n=this.y,i=this.z,r=e.elements;return this.x=r[0]*t+r[3]*n+r[6]*i,this.y=r[1]*t+r[4]*n+r[7]*i,this.z=r[2]*t+r[5]*n+r[8]*i,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){let t=this.x,n=this.y,i=this.z,r=e.elements,o=1/(r[3]*t+r[7]*n+r[11]*i+r[15]);return this.x=(r[0]*t+r[4]*n+r[8]*i+r[12])*o,this.y=(r[1]*t+r[5]*n+r[9]*i+r[13])*o,this.z=(r[2]*t+r[6]*n+r[10]*i+r[14])*o,this}applyQuaternion(e){let t=this.x,n=this.y,i=this.z,r=e.x,o=e.y,a=e.z,l=e.w,c=2*(o*i-a*n),h=2*(a*t-r*i),u=2*(r*n-o*t);return this.x=t+l*c+o*u-a*h,this.y=n+l*h+a*c-r*u,this.z=i+l*u+r*h-o*c,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){let t=this.x,n=this.y,i=this.z,r=e.elements;return this.x=r[0]*t+r[4]*n+r[8]*i,this.y=r[1]*t+r[5]*n+r[9]*i,this.z=r[2]*t+r[6]*n+r[10]*i,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=Math.max(e.x,Math.min(t.x,this.x)),this.y=Math.max(e.y,Math.min(t.y,this.y)),this.z=Math.max(e.z,Math.min(t.z,this.z)),this}clampScalar(e,t){return this.x=Math.max(e,Math.min(t,this.x)),this.y=Math.max(e,Math.min(t,this.y)),this.z=Math.max(e,Math.min(t,this.z)),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Math.max(e,Math.min(t,n)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){let n=e.x,i=e.y,r=e.z,o=t.x,a=t.y,l=t.z;return this.x=i*l-r*a,this.y=r*o-n*l,this.z=n*a-i*o,this}projectOnVector(e){let t=e.lengthSq();if(t===0)return this.set(0,0,0);let n=e.dot(this)/t;return this.copy(e).multiplyScalar(n)}projectOnPlane(e){return fl.copy(this).projectOnVector(e),this.sub(fl)}reflect(e){return this.sub(fl.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(qt(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y,i=this.z-e.z;return t*t+n*n+i*i}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,n){let i=Math.sin(t)*e;return this.x=i*Math.sin(n),this.y=Math.cos(t)*e,this.z=i*Math.cos(n),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,n){return this.x=e*Math.sin(t),this.y=n,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){let t=this.setFromMatrixColumn(e,0).length(),n=this.setFromMatrixColumn(e,1).length(),i=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=n,this.z=i,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,t*4)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,t*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let e=(Math.random()-.5)*2,t=Math.random()*Math.PI*2,n=Math.sqrt(1-e**2);return this.x=n*Math.cos(t),this.y=n*Math.sin(t),this.z=e,this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},fl=new C,Fu=new hn,bn=class{constructor(e=new C(1/0,1/0,1/0),t=new C(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t+=3)this.expandByPoint(Rn.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,n=e.count;t<n;t++)this.expandByPoint(Rn.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){let n=Rn.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(n),this.max.copy(e).add(n),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);let n=e.geometry;if(n!==void 0){let r=n.getAttribute("position");if(t===!0&&r!==void 0&&e.isInstancedMesh!==!0)for(let o=0,a=r.count;o<a;o++)e.isMesh===!0?e.getVertexPosition(o,Rn):Rn.fromBufferAttribute(r,o),Rn.applyMatrix4(e.matrixWorld),this.expandByPoint(Rn);else e.boundingBox!==void 0?(e.boundingBox===null&&e.computeBoundingBox(),jr.copy(e.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),jr.copy(n.boundingBox)),jr.applyMatrix4(e.matrixWorld),this.union(jr)}let i=e.children;for(let r=0,o=i.length;r<o;r++)this.expandByObject(i[r],t);return this}containsPoint(e){return!(e.x<this.min.x||e.x>this.max.x||e.y<this.min.y||e.y>this.max.y||e.z<this.min.z||e.z>this.max.z)}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return!(e.max.x<this.min.x||e.min.x>this.max.x||e.max.y<this.min.y||e.min.y>this.max.y||e.max.z<this.min.z||e.min.z>this.max.z)}intersectsSphere(e){return this.clampPoint(e.center,Rn),Rn.distanceToSquared(e.center)<=e.radius*e.radius}intersectsPlane(e){let t,n;return e.normal.x>0?(t=e.normal.x*this.min.x,n=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,n=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,n+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,n+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,n+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,n+=e.normal.z*this.min.z),t<=-e.constant&&n>=-e.constant}intersectsTriangle(e){if(this.isEmpty())return!1;this.getCenter(fr),Jr.subVectors(this.max,fr),us.subVectors(e.a,fr),fs.subVectors(e.b,fr),ds.subVectors(e.c,fr),di.subVectors(fs,us),pi.subVectors(ds,fs),Vi.subVectors(us,ds);let t=[0,-di.z,di.y,0,-pi.z,pi.y,0,-Vi.z,Vi.y,di.z,0,-di.x,pi.z,0,-pi.x,Vi.z,0,-Vi.x,-di.y,di.x,0,-pi.y,pi.x,0,-Vi.y,Vi.x,0];return!dl(t,us,fs,ds,Jr)||(t=[1,0,0,0,1,0,0,0,1],!dl(t,us,fs,ds,Jr))?!1:(Qr.crossVectors(di,pi),t=[Qr.x,Qr.y,Qr.z],dl(t,us,fs,ds,Jr))}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,Rn).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(Rn).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()?this:(Yn[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),Yn[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),Yn[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),Yn[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),Yn[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),Yn[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),Yn[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),Yn[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(Yn),this)}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}},Yn=[new C,new C,new C,new C,new C,new C,new C,new C],Rn=new C,jr=new bn,us=new C,fs=new C,ds=new C,di=new C,pi=new C,Vi=new C,fr=new C,Jr=new C,Qr=new C,Gi=new C;function dl(s,e,t,n,i){for(let r=0,o=s.length-3;r<=o;r+=3){Gi.fromArray(s,r);let a=i.x*Math.abs(Gi.x)+i.y*Math.abs(Gi.y)+i.z*Math.abs(Gi.z),l=e.dot(Gi),c=t.dot(Gi),h=n.dot(Gi);if(Math.max(-Math.max(l,c,h),Math.min(l,c,h))>a)return!1}return!0}var Zm=new bn,dr=new C,pl=new C,sn=class{constructor(e=new C,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){let n=this.center;t!==void 0?n.copy(t):Zm.setFromPoints(e).getCenter(n);let i=0;for(let r=0,o=e.length;r<o;r++)i=Math.max(i,n.distanceToSquared(e[r]));return this.radius=Math.sqrt(i),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){let t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){let n=this.center.distanceToSquared(e);return t.copy(e),n>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;dr.subVectors(e,this.center);let t=dr.lengthSq();if(t>this.radius*this.radius){let n=Math.sqrt(t),i=(n-this.radius)*.5;this.center.addScaledVector(dr,i/n),this.radius+=i}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(pl.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(dr.copy(e.center).add(pl)),this.expandByPoint(dr.copy(e.center).sub(pl))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}},Kn=new C,ml=new C,eo=new C,mi=new C,gl=new C,to=new C,_l=new C,Vs=class{constructor(e=new C,t=new C(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,Kn)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);let n=t.dot(this.direction);return n<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){let t=Kn.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(Kn.copy(this.origin).addScaledVector(this.direction,t),Kn.distanceToSquared(e))}distanceSqToSegment(e,t,n,i){ml.copy(e).add(t).multiplyScalar(.5),eo.copy(t).sub(e).normalize(),mi.copy(this.origin).sub(ml);let r=e.distanceTo(t)*.5,o=-this.direction.dot(eo),a=mi.dot(this.direction),l=-mi.dot(eo),c=mi.lengthSq(),h=Math.abs(1-o*o),u,f,d,g;if(h>0)if(u=o*l-a,f=o*a-l,g=r*h,u>=0)if(f>=-g)if(f<=g){let _=1/h;u*=_,f*=_,d=u*(u+o*f+2*a)+f*(o*u+f+2*l)+c}else f=r,u=Math.max(0,-(o*f+a)),d=-u*u+f*(f+2*l)+c;else f=-r,u=Math.max(0,-(o*f+a)),d=-u*u+f*(f+2*l)+c;else f<=-g?(u=Math.max(0,-(-o*r+a)),f=u>0?-r:Math.min(Math.max(-r,-l),r),d=-u*u+f*(f+2*l)+c):f<=g?(u=0,f=Math.min(Math.max(-r,-l),r),d=f*(f+2*l)+c):(u=Math.max(0,-(o*r+a)),f=u>0?r:Math.min(Math.max(-r,-l),r),d=-u*u+f*(f+2*l)+c);else f=o>0?-r:r,u=Math.max(0,-(o*f+a)),d=-u*u+f*(f+2*l)+c;return n&&n.copy(this.origin).addScaledVector(this.direction,u),i&&i.copy(ml).addScaledVector(eo,f),d}intersectSphere(e,t){Kn.subVectors(e.center,this.origin);let n=Kn.dot(this.direction),i=Kn.dot(Kn)-n*n,r=e.radius*e.radius;if(i>r)return null;let o=Math.sqrt(r-i),a=n-o,l=n+o;return l<0?null:a<0?this.at(l,t):this.at(a,t)}intersectsSphere(e){return this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){let t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;let n=-(this.origin.dot(e.normal)+e.constant)/t;return n>=0?n:null}intersectPlane(e,t){let n=this.distanceToPlane(e);return n===null?null:this.at(n,t)}intersectsPlane(e){let t=e.distanceToPoint(this.origin);return t===0||e.normal.dot(this.direction)*t<0}intersectBox(e,t){let n,i,r,o,a,l,c=1/this.direction.x,h=1/this.direction.y,u=1/this.direction.z,f=this.origin;return c>=0?(n=(e.min.x-f.x)*c,i=(e.max.x-f.x)*c):(n=(e.max.x-f.x)*c,i=(e.min.x-f.x)*c),h>=0?(r=(e.min.y-f.y)*h,o=(e.max.y-f.y)*h):(r=(e.max.y-f.y)*h,o=(e.min.y-f.y)*h),n>o||r>i||((r>n||isNaN(n))&&(n=r),(o<i||isNaN(i))&&(i=o),u>=0?(a=(e.min.z-f.z)*u,l=(e.max.z-f.z)*u):(a=(e.max.z-f.z)*u,l=(e.min.z-f.z)*u),n>l||a>i)||((a>n||n!==n)&&(n=a),(l<i||i!==i)&&(i=l),i<0)?null:this.at(n>=0?n:i,t)}intersectsBox(e){return this.intersectBox(e,Kn)!==null}intersectTriangle(e,t,n,i,r){gl.subVectors(t,e),to.subVectors(n,e),_l.crossVectors(gl,to);let o=this.direction.dot(_l),a;if(o>0){if(i)return null;a=1}else if(o<0)a=-1,o=-o;else return null;mi.subVectors(this.origin,e);let l=a*this.direction.dot(to.crossVectors(mi,to));if(l<0)return null;let c=a*this.direction.dot(gl.cross(mi));if(c<0||l+c>o)return null;let h=-a*mi.dot(_l);return h<0?null:this.at(h/o,r)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},Ue=class s{constructor(e,t,n,i,r,o,a,l,c,h,u,f,d,g,_,m){s.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,t,n,i,r,o,a,l,c,h,u,f,d,g,_,m)}set(e,t,n,i,r,o,a,l,c,h,u,f,d,g,_,m){let p=this.elements;return p[0]=e,p[4]=t,p[8]=n,p[12]=i,p[1]=r,p[5]=o,p[9]=a,p[13]=l,p[2]=c,p[6]=h,p[10]=u,p[14]=f,p[3]=d,p[7]=g,p[11]=_,p[15]=m,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new s().fromArray(this.elements)}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],t[9]=n[9],t[10]=n[10],t[11]=n[11],t[12]=n[12],t[13]=n[13],t[14]=n[14],t[15]=n[15],this}copyPosition(e){let t=this.elements,n=e.elements;return t[12]=n[12],t[13]=n[13],t[14]=n[14],this}setFromMatrix3(e){let t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,n){return e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this}makeBasis(e,t,n){return this.set(e.x,t.x,n.x,0,e.y,t.y,n.y,0,e.z,t.z,n.z,0,0,0,0,1),this}extractRotation(e){let t=this.elements,n=e.elements,i=1/ps.setFromMatrixColumn(e,0).length(),r=1/ps.setFromMatrixColumn(e,1).length(),o=1/ps.setFromMatrixColumn(e,2).length();return t[0]=n[0]*i,t[1]=n[1]*i,t[2]=n[2]*i,t[3]=0,t[4]=n[4]*r,t[5]=n[5]*r,t[6]=n[6]*r,t[7]=0,t[8]=n[8]*o,t[9]=n[9]*o,t[10]=n[10]*o,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){let t=this.elements,n=e.x,i=e.y,r=e.z,o=Math.cos(n),a=Math.sin(n),l=Math.cos(i),c=Math.sin(i),h=Math.cos(r),u=Math.sin(r);if(e.order==="XYZ"){let f=o*h,d=o*u,g=a*h,_=a*u;t[0]=l*h,t[4]=-l*u,t[8]=c,t[1]=d+g*c,t[5]=f-_*c,t[9]=-a*l,t[2]=_-f*c,t[6]=g+d*c,t[10]=o*l}else if(e.order==="YXZ"){let f=l*h,d=l*u,g=c*h,_=c*u;t[0]=f+_*a,t[4]=g*a-d,t[8]=o*c,t[1]=o*u,t[5]=o*h,t[9]=-a,t[2]=d*a-g,t[6]=_+f*a,t[10]=o*l}else if(e.order==="ZXY"){let f=l*h,d=l*u,g=c*h,_=c*u;t[0]=f-_*a,t[4]=-o*u,t[8]=g+d*a,t[1]=d+g*a,t[5]=o*h,t[9]=_-f*a,t[2]=-o*c,t[6]=a,t[10]=o*l}else if(e.order==="ZYX"){let f=o*h,d=o*u,g=a*h,_=a*u;t[0]=l*h,t[4]=g*c-d,t[8]=f*c+_,t[1]=l*u,t[5]=_*c+f,t[9]=d*c-g,t[2]=-c,t[6]=a*l,t[10]=o*l}else if(e.order==="YZX"){let f=o*l,d=o*c,g=a*l,_=a*c;t[0]=l*h,t[4]=_-f*u,t[8]=g*u+d,t[1]=u,t[5]=o*h,t[9]=-a*h,t[2]=-c*h,t[6]=d*u+g,t[10]=f-_*u}else if(e.order==="XZY"){let f=o*l,d=o*c,g=a*l,_=a*c;t[0]=l*h,t[4]=-u,t[8]=c*h,t[1]=f*u+_,t[5]=o*h,t[9]=d*u-g,t[2]=g*u-d,t[6]=a*h,t[10]=_*u+f}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(jm,e,Jm)}lookAt(e,t,n){let i=this.elements;return dn.subVectors(e,t),dn.lengthSq()===0&&(dn.z=1),dn.normalize(),gi.crossVectors(n,dn),gi.lengthSq()===0&&(Math.abs(n.z)===1?dn.x+=1e-4:dn.z+=1e-4,dn.normalize(),gi.crossVectors(n,dn)),gi.normalize(),no.crossVectors(dn,gi),i[0]=gi.x,i[4]=no.x,i[8]=dn.x,i[1]=gi.y,i[5]=no.y,i[9]=dn.y,i[2]=gi.z,i[6]=no.z,i[10]=dn.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,i=t.elements,r=this.elements,o=n[0],a=n[4],l=n[8],c=n[12],h=n[1],u=n[5],f=n[9],d=n[13],g=n[2],_=n[6],m=n[10],p=n[14],y=n[3],x=n[7],M=n[11],E=n[15],T=i[0],R=i[4],I=i[8],v=i[12],S=i[1],N=i[5],V=i[9],ee=i[13],L=i[2],U=i[6],G=i[10],q=i[14],W=i[3],X=i[7],Y=i[11],j=i[15];return r[0]=o*T+a*S+l*L+c*W,r[4]=o*R+a*N+l*U+c*X,r[8]=o*I+a*V+l*G+c*Y,r[12]=o*v+a*ee+l*q+c*j,r[1]=h*T+u*S+f*L+d*W,r[5]=h*R+u*N+f*U+d*X,r[9]=h*I+u*V+f*G+d*Y,r[13]=h*v+u*ee+f*q+d*j,r[2]=g*T+_*S+m*L+p*W,r[6]=g*R+_*N+m*U+p*X,r[10]=g*I+_*V+m*G+p*Y,r[14]=g*v+_*ee+m*q+p*j,r[3]=y*T+x*S+M*L+E*W,r[7]=y*R+x*N+M*U+E*X,r[11]=y*I+x*V+M*G+E*Y,r[15]=y*v+x*ee+M*q+E*j,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[4],i=e[8],r=e[12],o=e[1],a=e[5],l=e[9],c=e[13],h=e[2],u=e[6],f=e[10],d=e[14],g=e[3],_=e[7],m=e[11],p=e[15];return g*(+r*l*u-i*c*u-r*a*f+n*c*f+i*a*d-n*l*d)+_*(+t*l*d-t*c*f+r*o*f-i*o*d+i*c*h-r*l*h)+m*(+t*c*u-t*a*d-r*o*u+n*o*d+r*a*h-n*c*h)+p*(-i*a*h-t*l*u+t*a*f+i*o*u-n*o*f+n*l*h)}transpose(){let e=this.elements,t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,n){let i=this.elements;return e.isVector3?(i[12]=e.x,i[13]=e.y,i[14]=e.z):(i[12]=e,i[13]=t,i[14]=n),this}invert(){let e=this.elements,t=e[0],n=e[1],i=e[2],r=e[3],o=e[4],a=e[5],l=e[6],c=e[7],h=e[8],u=e[9],f=e[10],d=e[11],g=e[12],_=e[13],m=e[14],p=e[15],y=u*m*c-_*f*c+_*l*d-a*m*d-u*l*p+a*f*p,x=g*f*c-h*m*c-g*l*d+o*m*d+h*l*p-o*f*p,M=h*_*c-g*u*c+g*a*d-o*_*d-h*a*p+o*u*p,E=g*u*l-h*_*l-g*a*f+o*_*f+h*a*m-o*u*m,T=t*y+n*x+i*M+r*E;if(T===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let R=1/T;return e[0]=y*R,e[1]=(_*f*r-u*m*r-_*i*d+n*m*d+u*i*p-n*f*p)*R,e[2]=(a*m*r-_*l*r+_*i*c-n*m*c-a*i*p+n*l*p)*R,e[3]=(u*l*r-a*f*r-u*i*c+n*f*c+a*i*d-n*l*d)*R,e[4]=x*R,e[5]=(h*m*r-g*f*r+g*i*d-t*m*d-h*i*p+t*f*p)*R,e[6]=(g*l*r-o*m*r-g*i*c+t*m*c+o*i*p-t*l*p)*R,e[7]=(o*f*r-h*l*r+h*i*c-t*f*c-o*i*d+t*l*d)*R,e[8]=M*R,e[9]=(g*u*r-h*_*r-g*n*d+t*_*d+h*n*p-t*u*p)*R,e[10]=(o*_*r-g*a*r+g*n*c-t*_*c-o*n*p+t*a*p)*R,e[11]=(h*a*r-o*u*r-h*n*c+t*u*c+o*n*d-t*a*d)*R,e[12]=E*R,e[13]=(h*_*i-g*u*i+g*n*f-t*_*f-h*n*m+t*u*m)*R,e[14]=(g*a*i-o*_*i-g*n*l+t*_*l+o*n*m-t*a*m)*R,e[15]=(o*u*i-h*a*i+h*n*l-t*u*l-o*n*f+t*a*f)*R,this}scale(e){let t=this.elements,n=e.x,i=e.y,r=e.z;return t[0]*=n,t[4]*=i,t[8]*=r,t[1]*=n,t[5]*=i,t[9]*=r,t[2]*=n,t[6]*=i,t[10]*=r,t[3]*=n,t[7]*=i,t[11]*=r,this}getMaxScaleOnAxis(){let e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],n=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],i=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,n,i))}makeTranslation(e,t,n){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,n,0,0,0,1),this}makeRotationX(e){let t=Math.cos(e),n=Math.sin(e);return this.set(1,0,0,0,0,t,-n,0,0,n,t,0,0,0,0,1),this}makeRotationY(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,0,n,0,0,1,0,0,-n,0,t,0,0,0,0,1),this}makeRotationZ(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,0,n,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){let n=Math.cos(t),i=Math.sin(t),r=1-n,o=e.x,a=e.y,l=e.z,c=r*o,h=r*a;return this.set(c*o+n,c*a-i*l,c*l+i*a,0,c*a+i*l,h*a+n,h*l-i*o,0,c*l-i*a,h*l+i*o,r*l*l+n,0,0,0,0,1),this}makeScale(e,t,n){return this.set(e,0,0,0,0,t,0,0,0,0,n,0,0,0,0,1),this}makeShear(e,t,n,i,r,o){return this.set(1,n,r,0,e,1,o,0,t,i,1,0,0,0,0,1),this}compose(e,t,n){let i=this.elements,r=t._x,o=t._y,a=t._z,l=t._w,c=r+r,h=o+o,u=a+a,f=r*c,d=r*h,g=r*u,_=o*h,m=o*u,p=a*u,y=l*c,x=l*h,M=l*u,E=n.x,T=n.y,R=n.z;return i[0]=(1-(_+p))*E,i[1]=(d+M)*E,i[2]=(g-x)*E,i[3]=0,i[4]=(d-M)*T,i[5]=(1-(f+p))*T,i[6]=(m+y)*T,i[7]=0,i[8]=(g+x)*R,i[9]=(m-y)*R,i[10]=(1-(f+_))*R,i[11]=0,i[12]=e.x,i[13]=e.y,i[14]=e.z,i[15]=1,this}decompose(e,t,n){let i=this.elements,r=ps.set(i[0],i[1],i[2]).length(),o=ps.set(i[4],i[5],i[6]).length(),a=ps.set(i[8],i[9],i[10]).length();this.determinant()<0&&(r=-r),e.x=i[12],e.y=i[13],e.z=i[14],Cn.copy(this);let c=1/r,h=1/o,u=1/a;return Cn.elements[0]*=c,Cn.elements[1]*=c,Cn.elements[2]*=c,Cn.elements[4]*=h,Cn.elements[5]*=h,Cn.elements[6]*=h,Cn.elements[8]*=u,Cn.elements[9]*=u,Cn.elements[10]*=u,t.setFromRotationMatrix(Cn),n.x=r,n.y=o,n.z=a,this}makePerspective(e,t,n,i,r,o,a=ni){let l=this.elements,c=2*r/(t-e),h=2*r/(n-i),u=(t+e)/(t-e),f=(n+i)/(n-i),d,g;if(a===ni)d=-(o+r)/(o-r),g=-2*o*r/(o-r);else if(a===Uo)d=-o/(o-r),g=-o*r/(o-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+a);return l[0]=c,l[4]=0,l[8]=u,l[12]=0,l[1]=0,l[5]=h,l[9]=f,l[13]=0,l[2]=0,l[6]=0,l[10]=d,l[14]=g,l[3]=0,l[7]=0,l[11]=-1,l[15]=0,this}makeOrthographic(e,t,n,i,r,o,a=ni){let l=this.elements,c=1/(t-e),h=1/(n-i),u=1/(o-r),f=(t+e)*c,d=(n+i)*h,g,_;if(a===ni)g=(o+r)*u,_=-2*u;else if(a===Uo)g=r*u,_=-1*u;else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+a);return l[0]=2*c,l[4]=0,l[8]=0,l[12]=-f,l[1]=0,l[5]=2*h,l[9]=0,l[13]=-d,l[2]=0,l[6]=0,l[10]=_,l[14]=-g,l[3]=0,l[7]=0,l[11]=0,l[15]=1,this}equals(e){let t=this.elements,n=e.elements;for(let i=0;i<16;i++)if(t[i]!==n[i])return!1;return!0}fromArray(e,t=0){for(let n=0;n<16;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e[t+9]=n[9],e[t+10]=n[10],e[t+11]=n[11],e[t+12]=n[12],e[t+13]=n[13],e[t+14]=n[14],e[t+15]=n[15],e}},ps=new C,Cn=new Ue,jm=new C(0,0,0),Jm=new C(1,1,1),gi=new C,no=new C,dn=new C,Bu=new Ue,ku=new hn,zo=class s{constructor(e=0,t=0,n=0,i=s.DEFAULT_ORDER){this.isEuler=!0,this._x=e,this._y=t,this._z=n,this._order=i}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,n,i=this._order){return this._x=e,this._y=t,this._z=n,this._order=i,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,n=!0){let i=e.elements,r=i[0],o=i[4],a=i[8],l=i[1],c=i[5],h=i[9],u=i[2],f=i[6],d=i[10];switch(t){case"XYZ":this._y=Math.asin(qt(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(-h,d),this._z=Math.atan2(-o,r)):(this._x=Math.atan2(f,c),this._z=0);break;case"YXZ":this._x=Math.asin(-qt(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(a,d),this._z=Math.atan2(l,c)):(this._y=Math.atan2(-u,r),this._z=0);break;case"ZXY":this._x=Math.asin(qt(f,-1,1)),Math.abs(f)<.9999999?(this._y=Math.atan2(-u,d),this._z=Math.atan2(-o,c)):(this._y=0,this._z=Math.atan2(l,r));break;case"ZYX":this._y=Math.asin(-qt(u,-1,1)),Math.abs(u)<.9999999?(this._x=Math.atan2(f,d),this._z=Math.atan2(l,r)):(this._x=0,this._z=Math.atan2(-o,c));break;case"YZX":this._z=Math.asin(qt(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-h,c),this._y=Math.atan2(-u,r)):(this._x=0,this._y=Math.atan2(a,d));break;case"XZY":this._z=Math.asin(-qt(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(f,c),this._y=Math.atan2(a,r)):(this._x=Math.atan2(-h,d),this._y=0);break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+t)}return this._order=t,n===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,n){return Bu.makeRotationFromQuaternion(e),this.setFromRotationMatrix(Bu,t,n)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return ku.setFromEuler(this),this.setFromQuaternion(ku,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};zo.DEFAULT_ORDER="XYZ";var Ho=class{constructor(){this.mask=1}set(e){this.mask=(1<<e|0)>>>0}enable(e){this.mask|=1<<e|0}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e|0}disable(e){this.mask&=~(1<<e|0)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return(this.mask&(1<<e|0))!==0}},Qm=0,zu=new C,ms=new hn,$n=new Ue,io=new C,pr=new C,e0=new C,t0=new hn,Hu=new C(1,0,0),Vu=new C(0,1,0),Gu=new C(0,0,1),n0={type:"added"},i0={type:"removed"},pt=class s extends ii{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:Qm++}),this.uuid=Ln(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=s.DEFAULT_UP.clone();let e=new C,t=new zo,n=new hn,i=new C(1,1,1);function r(){n.setFromEuler(t,!1)}function o(){t.setFromQuaternion(n,void 0,!1)}t._onChange(r),n._onChange(o),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:e},rotation:{configurable:!0,enumerable:!0,value:t},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:i},modelViewMatrix:{value:new Ue},normalMatrix:{value:new We}}),this.matrix=new Ue,this.matrixWorld=new Ue,this.matrixAutoUpdate=s.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=s.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new Ho,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return ms.setFromAxisAngle(e,t),this.quaternion.multiply(ms),this}rotateOnWorldAxis(e,t){return ms.setFromAxisAngle(e,t),this.quaternion.premultiply(ms),this}rotateX(e){return this.rotateOnAxis(Hu,e)}rotateY(e){return this.rotateOnAxis(Vu,e)}rotateZ(e){return this.rotateOnAxis(Gu,e)}translateOnAxis(e,t){return zu.copy(e).applyQuaternion(this.quaternion),this.position.add(zu.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(Hu,e)}translateY(e){return this.translateOnAxis(Vu,e)}translateZ(e){return this.translateOnAxis(Gu,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4($n.copy(this.matrixWorld).invert())}lookAt(e,t,n){e.isVector3?io.copy(e):io.set(e,t,n);let i=this.parent;this.updateWorldMatrix(!0,!1),pr.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?$n.lookAt(pr,io,this.up):$n.lookAt(io,pr,this.up),this.quaternion.setFromRotationMatrix($n),i&&($n.extractRotation(i.matrixWorld),ms.setFromRotationMatrix($n),this.quaternion.premultiply(ms.invert()))}add(e){if(arguments.length>1){for(let t=0;t<arguments.length;t++)this.add(arguments[t]);return this}return e===this?(console.error("THREE.Object3D.add: object can't be added as a child of itself.",e),this):(e&&e.isObject3D?(e.parent!==null&&e.parent.remove(e),e.parent=this,this.children.push(e),e.dispatchEvent(n0)):console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",e),this)}remove(e){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}let t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent(i0)),this}removeFromParent(){let e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),$n.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),$n.multiply(e.parent.matrixWorld)),e.applyMatrix4($n),this.add(e),e.updateWorldMatrix(!1,!0),this}getObjectById(e){return this.getObjectByProperty("id",e)}getObjectByName(e){return this.getObjectByProperty("name",e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let n=0,i=this.children.length;n<i;n++){let o=this.children[n].getObjectByProperty(e,t);if(o!==void 0)return o}}getObjectsByProperty(e,t,n=[]){this[e]===t&&n.push(this);let i=this.children;for(let r=0,o=i.length;r<o;r++)i[r].getObjectsByProperty(e,t,n);return n}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(pr,e,e0),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(pr,t0,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);let t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}traverse(e){e(this);let t=this.children;for(let n=0,i=t.length;n<i;n++)t[n].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);let t=this.children;for(let n=0,i=t.length;n<i;n++)t[n].traverseVisible(e)}traverseAncestors(e){let t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix),this.matrixWorldNeedsUpdate=!1,e=!0);let t=this.children;for(let n=0,i=t.length;n<i;n++){let r=t[n];(r.matrixWorldAutoUpdate===!0||e===!0)&&r.updateMatrixWorld(e)}}updateWorldMatrix(e,t){let n=this.parent;if(e===!0&&n!==null&&n.matrixWorldAutoUpdate===!0&&n.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix),t===!0){let i=this.children;for(let r=0,o=i.length;r<o;r++){let a=i[r];a.matrixWorldAutoUpdate===!0&&a.updateWorldMatrix(!1,!0)}}}toJSON(e){let t=e===void 0||typeof e=="string",n={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.6,type:"Object",generator:"Object3D.toJSON"});let i={};i.uuid=this.uuid,i.type=this.type,this.name!==""&&(i.name=this.name),this.castShadow===!0&&(i.castShadow=!0),this.receiveShadow===!0&&(i.receiveShadow=!0),this.visible===!1&&(i.visible=!1),this.frustumCulled===!1&&(i.frustumCulled=!1),this.renderOrder!==0&&(i.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(i.userData=this.userData),i.layers=this.layers.mask,i.matrix=this.matrix.toArray(),i.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(i.matrixAutoUpdate=!1),this.isInstancedMesh&&(i.type="InstancedMesh",i.count=this.count,i.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(i.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(i.type="BatchedMesh",i.perObjectFrustumCulled=this.perObjectFrustumCulled,i.sortObjects=this.sortObjects,i.drawRanges=this._drawRanges,i.reservedRanges=this._reservedRanges,i.visibility=this._visibility,i.active=this._active,i.bounds=this._bounds.map(a=>({boxInitialized:a.boxInitialized,boxMin:a.box.min.toArray(),boxMax:a.box.max.toArray(),sphereInitialized:a.sphereInitialized,sphereRadius:a.sphere.radius,sphereCenter:a.sphere.center.toArray()})),i.maxGeometryCount=this._maxGeometryCount,i.maxVertexCount=this._maxVertexCount,i.maxIndexCount=this._maxIndexCount,i.geometryInitialized=this._geometryInitialized,i.geometryCount=this._geometryCount,i.matricesTexture=this._matricesTexture.toJSON(e),this.boundingSphere!==null&&(i.boundingSphere={center:i.boundingSphere.center.toArray(),radius:i.boundingSphere.radius}),this.boundingBox!==null&&(i.boundingBox={min:i.boundingBox.min.toArray(),max:i.boundingBox.max.toArray()}));function r(a,l){return a[l.uuid]===void 0&&(a[l.uuid]=l.toJSON(e)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?i.background=this.background.toJSON():this.background.isTexture&&(i.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(i.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){i.geometry=r(e.geometries,this.geometry);let a=this.geometry.parameters;if(a!==void 0&&a.shapes!==void 0){let l=a.shapes;if(Array.isArray(l))for(let c=0,h=l.length;c<h;c++){let u=l[c];r(e.shapes,u)}else r(e.shapes,l)}}if(this.isSkinnedMesh&&(i.bindMode=this.bindMode,i.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(e.skeletons,this.skeleton),i.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let a=[];for(let l=0,c=this.material.length;l<c;l++)a.push(r(e.materials,this.material[l]));i.material=a}else i.material=r(e.materials,this.material);if(this.children.length>0){i.children=[];for(let a=0;a<this.children.length;a++)i.children.push(this.children[a].toJSON(e).object)}if(this.animations.length>0){i.animations=[];for(let a=0;a<this.animations.length;a++){let l=this.animations[a];i.animations.push(r(e.animations,l))}}if(t){let a=o(e.geometries),l=o(e.materials),c=o(e.textures),h=o(e.images),u=o(e.shapes),f=o(e.skeletons),d=o(e.animations),g=o(e.nodes);a.length>0&&(n.geometries=a),l.length>0&&(n.materials=l),c.length>0&&(n.textures=c),h.length>0&&(n.images=h),u.length>0&&(n.shapes=u),f.length>0&&(n.skeletons=f),d.length>0&&(n.animations=d),g.length>0&&(n.nodes=g)}return n.object=i,n;function o(a){let l=[];for(let c in a){let h=a[c];delete h.metadata,l.push(h)}return l}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let n=0;n<e.children.length;n++){let i=e.children[n];this.add(i.clone())}return this}};pt.DEFAULT_UP=new C(0,1,0);pt.DEFAULT_MATRIX_AUTO_UPDATE=!0;pt.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;var Pn=new C,Zn=new C,xl=new C,jn=new C,gs=new C,_s=new C,Wu=new C,yl=new C,vl=new C,Ml=new C,so=!1,$i=class s{constructor(e=new C,t=new C,n=new C){this.a=e,this.b=t,this.c=n}static getNormal(e,t,n,i){i.subVectors(n,t),Pn.subVectors(e,t),i.cross(Pn);let r=i.lengthSq();return r>0?i.multiplyScalar(1/Math.sqrt(r)):i.set(0,0,0)}static getBarycoord(e,t,n,i,r){Pn.subVectors(i,t),Zn.subVectors(n,t),xl.subVectors(e,t);let o=Pn.dot(Pn),a=Pn.dot(Zn),l=Pn.dot(xl),c=Zn.dot(Zn),h=Zn.dot(xl),u=o*c-a*a;if(u===0)return r.set(0,0,0),null;let f=1/u,d=(c*l-a*h)*f,g=(o*h-a*l)*f;return r.set(1-d-g,g,d)}static containsPoint(e,t,n,i){return this.getBarycoord(e,t,n,i,jn)===null?!1:jn.x>=0&&jn.y>=0&&jn.x+jn.y<=1}static getUV(e,t,n,i,r,o,a,l){return so===!1&&(console.warn("THREE.Triangle.getUV() has been renamed to THREE.Triangle.getInterpolation()."),so=!0),this.getInterpolation(e,t,n,i,r,o,a,l)}static getInterpolation(e,t,n,i,r,o,a,l){return this.getBarycoord(e,t,n,i,jn)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(r,jn.x),l.addScaledVector(o,jn.y),l.addScaledVector(a,jn.z),l)}static isFrontFacing(e,t,n,i){return Pn.subVectors(n,t),Zn.subVectors(e,t),Pn.cross(Zn).dot(i)<0}set(e,t,n){return this.a.copy(e),this.b.copy(t),this.c.copy(n),this}setFromPointsAndIndices(e,t,n,i){return this.a.copy(e[t]),this.b.copy(e[n]),this.c.copy(e[i]),this}setFromAttributeAndIndices(e,t,n,i){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,n),this.c.fromBufferAttribute(e,i),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return Pn.subVectors(this.c,this.b),Zn.subVectors(this.a,this.b),Pn.cross(Zn).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(e){return s.getNormal(this.a,this.b,this.c,e)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(e,t){return s.getBarycoord(e,this.a,this.b,this.c,t)}getUV(e,t,n,i,r){return so===!1&&(console.warn("THREE.Triangle.getUV() has been renamed to THREE.Triangle.getInterpolation()."),so=!0),s.getInterpolation(e,this.a,this.b,this.c,t,n,i,r)}getInterpolation(e,t,n,i,r){return s.getInterpolation(e,this.a,this.b,this.c,t,n,i,r)}containsPoint(e){return s.containsPoint(e,this.a,this.b,this.c)}isFrontFacing(e){return s.isFrontFacing(this.a,this.b,this.c,e)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){let n=this.a,i=this.b,r=this.c,o,a;gs.subVectors(i,n),_s.subVectors(r,n),yl.subVectors(e,n);let l=gs.dot(yl),c=_s.dot(yl);if(l<=0&&c<=0)return t.copy(n);vl.subVectors(e,i);let h=gs.dot(vl),u=_s.dot(vl);if(h>=0&&u<=h)return t.copy(i);let f=l*u-h*c;if(f<=0&&l>=0&&h<=0)return o=l/(l-h),t.copy(n).addScaledVector(gs,o);Ml.subVectors(e,r);let d=gs.dot(Ml),g=_s.dot(Ml);if(g>=0&&d<=g)return t.copy(r);let _=d*c-l*g;if(_<=0&&c>=0&&g<=0)return a=c/(c-g),t.copy(n).addScaledVector(_s,a);let m=h*g-d*u;if(m<=0&&u-h>=0&&d-g>=0)return Wu.subVectors(r,i),a=(u-h)/(u-h+(d-g)),t.copy(i).addScaledVector(Wu,a);let p=1/(m+_+f);return o=_*p,a=f*p,t.copy(n).addScaledVector(gs,o).addScaledVector(_s,a)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}},ed={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},_i={h:0,s:0,l:0},ro={h:0,s:0,l:0};function bl(s,e,t){return t<0&&(t+=1),t>1&&(t-=1),t<1/6?s+(e-s)*6*t:t<1/2?e:t<2/3?s+(e-s)*6*(2/3-t):s}var fe=class{constructor(e,t,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,n)}set(e,t,n){if(t===void 0&&n===void 0){let i=e;i&&i.isColor?this.copy(i):typeof i=="number"?this.setHex(i):typeof i=="string"&&this.setStyle(i)}else this.setRGB(e,t,n);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=rt){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,Ze.toWorkingColorSpace(this,t),this}setRGB(e,t,n,i=Ze.workingColorSpace){return this.r=e,this.g=t,this.b=n,Ze.toWorkingColorSpace(this,i),this}setHSL(e,t,n,i=Ze.workingColorSpace){if(e=Rc(e,1),t=qt(t,0,1),n=qt(n,0,1),t===0)this.r=this.g=this.b=n;else{let r=n<=.5?n*(1+t):n+t-n*t,o=2*n-r;this.r=bl(o,r,e+1/3),this.g=bl(o,r,e),this.b=bl(o,r,e-1/3)}return Ze.toWorkingColorSpace(this,i),this}setStyle(e,t=rt){function n(r){r!==void 0&&parseFloat(r)<1&&console.warn("THREE.Color: Alpha component of "+e+" will be ignored.")}let i;if(i=/^(\w+)\(([^\)]*)\)/.exec(e)){let r,o=i[1],a=i[2];switch(o){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,t);if(r=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(r[4]),this.setRGB(Math.min(100,parseInt(r[1],10))/100,Math.min(100,parseInt(r[2],10))/100,Math.min(100,parseInt(r[3],10))/100,t);break;case"hsl":case"hsla":if(r=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,t);break;default:console.warn("THREE.Color: Unknown color model "+e)}}else if(i=/^\#([A-Fa-f\d]+)$/.exec(e)){let r=i[1],o=r.length;if(o===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,t);if(o===6)return this.setHex(parseInt(r,16),t);console.warn("THREE.Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=rt){let n=ed[e.toLowerCase()];return n!==void 0?this.setHex(n,t):console.warn("THREE.Color: Unknown color "+e),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=Us(e.r),this.g=Us(e.g),this.b=Us(e.b),this}copyLinearToSRGB(e){return this.r=hl(e.r),this.g=hl(e.g),this.b=hl(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=rt){return Ze.fromWorkingColorSpace(Xt.copy(this),e),Math.round(qt(Xt.r*255,0,255))*65536+Math.round(qt(Xt.g*255,0,255))*256+Math.round(qt(Xt.b*255,0,255))}getHexString(e=rt){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=Ze.workingColorSpace){Ze.fromWorkingColorSpace(Xt.copy(this),t);let n=Xt.r,i=Xt.g,r=Xt.b,o=Math.max(n,i,r),a=Math.min(n,i,r),l,c,h=(a+o)/2;if(a===o)l=0,c=0;else{let u=o-a;switch(c=h<=.5?u/(o+a):u/(2-o-a),o){case n:l=(i-r)/u+(i<r?6:0);break;case i:l=(r-n)/u+2;break;case r:l=(n-i)/u+4;break}l/=6}return e.h=l,e.s=c,e.l=h,e}getRGB(e,t=Ze.workingColorSpace){return Ze.fromWorkingColorSpace(Xt.copy(this),t),e.r=Xt.r,e.g=Xt.g,e.b=Xt.b,e}getStyle(e=rt){Ze.fromWorkingColorSpace(Xt.copy(this),e);let t=Xt.r,n=Xt.g,i=Xt.b;return e!==rt?`color(${e} ${t.toFixed(3)} ${n.toFixed(3)} ${i.toFixed(3)})`:`rgb(${Math.round(t*255)},${Math.round(n*255)},${Math.round(i*255)})`}offsetHSL(e,t,n){return this.getHSL(_i),this.setHSL(_i.h+e,_i.s+t,_i.l+n)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,n){return this.r=e.r+(t.r-e.r)*n,this.g=e.g+(t.g-e.g)*n,this.b=e.b+(t.b-e.b)*n,this}lerpHSL(e,t){this.getHSL(_i),e.getHSL(ro);let n=Sr(_i.h,ro.h,t),i=Sr(_i.s,ro.s,t),r=Sr(_i.l,ro.l,t);return this.setHSL(n,i,r),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){let t=this.r,n=this.g,i=this.b,r=e.elements;return this.r=r[0]*t+r[3]*n+r[6]*i,this.g=r[1]*t+r[4]*n+r[7]*i,this.b=r[2]*t+r[5]*n+r[8]*i,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},Xt=new fe;fe.NAMES=ed;var s0=0,rn=class extends ii{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:s0++}),this.uuid=Ln(),this.name="",this.type="Material",this.blending=Ns,this.side=Mn,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=Fl,this.blendDst=Bl,this.blendEquation=Yi,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new fe(0,0,0),this.blendAlpha=0,this.depthFunc=Co,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=Lu,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=cs,this.stencilZFail=cs,this.stencilZPass=cs,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBuild(){}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(let t in e){let n=e[t];if(n===void 0){console.warn(`THREE.Material: parameter '${t}' has value of undefined.`);continue}let i=this[t];if(i===void 0){console.warn(`THREE.Material: '${t}' is not a property of THREE.${this.type}.`);continue}i&&i.isColor?i.set(n):i&&i.isVector3&&n&&n.isVector3?i.copy(n):this[t]=n}}toJSON(e){let t=e===void 0||typeof e=="string";t&&(e={textures:{},images:{}});let n={metadata:{version:4.6,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,this.name!==""&&(n.name=this.name),this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity&&this.emissiveIntensity!==1&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(n.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(e).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(e).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(e).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(e).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(e).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.shadowSide!==null&&(n.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),this.blending!==Ns&&(n.blending=this.blending),this.side!==Mn&&(n.side=this.side),this.vertexColors===!0&&(n.vertexColors=!0),this.opacity<1&&(n.opacity=this.opacity),this.transparent===!0&&(n.transparent=!0),this.blendSrc!==Fl&&(n.blendSrc=this.blendSrc),this.blendDst!==Bl&&(n.blendDst=this.blendDst),this.blendEquation!==Yi&&(n.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(n.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(n.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(n.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(n.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(n.blendAlpha=this.blendAlpha),this.depthFunc!==Co&&(n.depthFunc=this.depthFunc),this.depthTest===!1&&(n.depthTest=this.depthTest),this.depthWrite===!1&&(n.depthWrite=this.depthWrite),this.colorWrite===!1&&(n.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(n.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==Lu&&(n.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(n.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(n.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==cs&&(n.stencilFail=this.stencilFail),this.stencilZFail!==cs&&(n.stencilZFail=this.stencilZFail),this.stencilZPass!==cs&&(n.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(n.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(n.rotation=this.rotation),this.polygonOffset===!0&&(n.polygonOffset=!0),this.polygonOffsetFactor!==0&&(n.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(n.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(n.linewidth=this.linewidth),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.dithering===!0&&(n.dithering=!0),this.alphaTest>0&&(n.alphaTest=this.alphaTest),this.alphaHash===!0&&(n.alphaHash=!0),this.alphaToCoverage===!0&&(n.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(n.premultipliedAlpha=!0),this.forceSinglePass===!0&&(n.forceSinglePass=!0),this.wireframe===!0&&(n.wireframe=!0),this.wireframeLinewidth>1&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(n.flatShading=!0),this.visible===!1&&(n.visible=!1),this.toneMapped===!1&&(n.toneMapped=!1),this.fog===!1&&(n.fog=!1),Object.keys(this.userData).length>0&&(n.userData=this.userData);function i(r){let o=[];for(let a in r){let l=r[a];delete l.metadata,o.push(l)}return o}if(t){let r=i(e.textures),o=i(e.images);r.length>0&&(n.textures=r),o.length>0&&(n.images=o)}return n}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;let t=e.clippingPlanes,n=null;if(t!==null){let i=t.length;n=new Array(i);for(let r=0;r!==i;++r)n[r]=t[r].clone()}return this.clippingPlanes=n,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){e===!0&&this.version++}},Ct=class extends rn{constructor(e){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new fe(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.combine=yc,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}};var Rt=new C,oo=new ve,$e=class{constructor(e,t,n=!1){if(Array.isArray(e))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,this.name="",this.array=e,this.itemSize=t,this.count=e!==void 0?e.length/t:0,this.normalized=n,this.usage=Hl,this._updateRange={offset:0,count:-1},this.updateRanges=[],this.gpuType=ti,this.version=0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}get updateRange(){return console.warn("THREE.BufferAttribute: updateRange() is deprecated and will be removed in r169. Use addUpdateRange() instead."),this._updateRange}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this}copyAt(e,t,n){e*=this.itemSize,n*=t.itemSize;for(let i=0,r=this.itemSize;i<r;i++)this.array[e+i]=t.array[n+i];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,n=this.count;t<n;t++)oo.fromBufferAttribute(this,t),oo.applyMatrix3(e),this.setXY(t,oo.x,oo.y);else if(this.itemSize===3)for(let t=0,n=this.count;t<n;t++)Rt.fromBufferAttribute(this,t),Rt.applyMatrix3(e),this.setXYZ(t,Rt.x,Rt.y,Rt.z);return this}applyMatrix4(e){for(let t=0,n=this.count;t<n;t++)Rt.fromBufferAttribute(this,t),Rt.applyMatrix4(e),this.setXYZ(t,Rt.x,Rt.y,Rt.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)Rt.fromBufferAttribute(this,t),Rt.applyNormalMatrix(e),this.setXYZ(t,Rt.x,Rt.y,Rt.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)Rt.fromBufferAttribute(this,t),Rt.transformDirection(e),this.setXYZ(t,Rt.x,Rt.y,Rt.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let n=this.array[e*this.itemSize+t];return this.normalized&&(n=Bn(n,this.array)),n}setComponent(e,t,n){return this.normalized&&(n=it(n,this.array)),this.array[e*this.itemSize+t]=n,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=Bn(t,this.array)),t}setX(e,t){return this.normalized&&(t=it(t,this.array)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=Bn(t,this.array)),t}setY(e,t){return this.normalized&&(t=it(t,this.array)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=Bn(t,this.array)),t}setZ(e,t){return this.normalized&&(t=it(t,this.array)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=Bn(t,this.array)),t}setW(e,t){return this.normalized&&(t=it(t,this.array)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,n){return e*=this.itemSize,this.normalized&&(t=it(t,this.array),n=it(n,this.array)),this.array[e+0]=t,this.array[e+1]=n,this}setXYZ(e,t,n,i){return e*=this.itemSize,this.normalized&&(t=it(t,this.array),n=it(n,this.array),i=it(i,this.array)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=i,this}setXYZW(e,t,n,i,r){return e*=this.itemSize,this.normalized&&(t=it(t,this.array),n=it(n,this.array),i=it(i,this.array),r=it(r,this.array)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=i,this.array[e+3]=r,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(e.name=this.name),this.usage!==Hl&&(e.usage=this.usage),e}};var Vo=class extends $e{constructor(e,t,n){super(new Uint16Array(e),t,n)}};var Go=class extends $e{constructor(e,t,n){super(new Uint32Array(e),t,n)}};var wt=class extends $e{constructor(e,t,n){super(new Float32Array(e),t,n)}};var r0=0,vn=new Ue,Sl=new pt,xs=new C,pn=new bn,mr=new bn,zt=new C,xt=class s extends ii{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:r0++}),this.uuid=Ln(),this.name="",this.type="BufferGeometry",this.index=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(e){return Array.isArray(e)?this.index=new(Qf(e)?Go:Vo)(e,1):this.index=e,this}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,n=0){this.groups.push({start:e,count:t,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){let t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);let n=this.attributes.normal;if(n!==void 0){let r=new We().getNormalMatrix(e);n.applyNormalMatrix(r),n.needsUpdate=!0}let i=this.attributes.tangent;return i!==void 0&&(i.transformDirection(e),i.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(e){return vn.makeRotationFromQuaternion(e),this.applyMatrix4(vn),this}rotateX(e){return vn.makeRotationX(e),this.applyMatrix4(vn),this}rotateY(e){return vn.makeRotationY(e),this.applyMatrix4(vn),this}rotateZ(e){return vn.makeRotationZ(e),this.applyMatrix4(vn),this}translate(e,t,n){return vn.makeTranslation(e,t,n),this.applyMatrix4(vn),this}scale(e,t,n){return vn.makeScale(e,t,n),this.applyMatrix4(vn),this}lookAt(e){return Sl.lookAt(e),Sl.updateMatrix(),this.applyMatrix4(Sl.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(xs).negate(),this.translate(xs.x,xs.y,xs.z),this}setFromPoints(e){let t=[];for(let n=0,i=e.length;n<i;n++){let r=e[n];t.push(r.x,r.y,r.z||0)}return this.setAttribute("position",new wt(t,3)),this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new bn);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){console.error('THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box. Alternatively set "mesh.frustumCulled" to "false".',this),this.boundingBox.set(new C(-1/0,-1/0,-1/0),new C(1/0,1/0,1/0));return}if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let n=0,i=t.length;n<i;n++){let r=t[n];pn.setFromBufferAttribute(r),this.morphTargetsRelative?(zt.addVectors(this.boundingBox.min,pn.min),this.boundingBox.expandByPoint(zt),zt.addVectors(this.boundingBox.max,pn.max),this.boundingBox.expandByPoint(zt)):(this.boundingBox.expandByPoint(pn.min),this.boundingBox.expandByPoint(pn.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new sn);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){console.error('THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere. Alternatively set "mesh.frustumCulled" to "false".',this),this.boundingSphere.set(new C,1/0);return}if(e){let n=this.boundingSphere.center;if(pn.setFromBufferAttribute(e),t)for(let r=0,o=t.length;r<o;r++){let a=t[r];mr.setFromBufferAttribute(a),this.morphTargetsRelative?(zt.addVectors(pn.min,mr.min),pn.expandByPoint(zt),zt.addVectors(pn.max,mr.max),pn.expandByPoint(zt)):(pn.expandByPoint(mr.min),pn.expandByPoint(mr.max))}pn.getCenter(n);let i=0;for(let r=0,o=e.count;r<o;r++)zt.fromBufferAttribute(e,r),i=Math.max(i,n.distanceToSquared(zt));if(t)for(let r=0,o=t.length;r<o;r++){let a=t[r],l=this.morphTargetsRelative;for(let c=0,h=a.count;c<h;c++)zt.fromBufferAttribute(a,c),l&&(xs.fromBufferAttribute(e,c),zt.add(xs)),i=Math.max(i,n.distanceToSquared(zt))}this.boundingSphere.radius=Math.sqrt(i),isNaN(this.boundingSphere.radius)&&console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0){console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let n=e.array,i=t.position.array,r=t.normal.array,o=t.uv.array,a=i.length/3;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new $e(new Float32Array(4*a),4));let l=this.getAttribute("tangent").array,c=[],h=[];for(let S=0;S<a;S++)c[S]=new C,h[S]=new C;let u=new C,f=new C,d=new C,g=new ve,_=new ve,m=new ve,p=new C,y=new C;function x(S,N,V){u.fromArray(i,S*3),f.fromArray(i,N*3),d.fromArray(i,V*3),g.fromArray(o,S*2),_.fromArray(o,N*2),m.fromArray(o,V*2),f.sub(u),d.sub(u),_.sub(g),m.sub(g);let ee=1/(_.x*m.y-m.x*_.y);isFinite(ee)&&(p.copy(f).multiplyScalar(m.y).addScaledVector(d,-_.y).multiplyScalar(ee),y.copy(d).multiplyScalar(_.x).addScaledVector(f,-m.x).multiplyScalar(ee),c[S].add(p),c[N].add(p),c[V].add(p),h[S].add(y),h[N].add(y),h[V].add(y))}let M=this.groups;M.length===0&&(M=[{start:0,count:n.length}]);for(let S=0,N=M.length;S<N;++S){let V=M[S],ee=V.start,L=V.count;for(let U=ee,G=ee+L;U<G;U+=3)x(n[U+0],n[U+1],n[U+2])}let E=new C,T=new C,R=new C,I=new C;function v(S){R.fromArray(r,S*3),I.copy(R);let N=c[S];E.copy(N),E.sub(R.multiplyScalar(R.dot(N))).normalize(),T.crossVectors(I,N);let ee=T.dot(h[S])<0?-1:1;l[S*4]=E.x,l[S*4+1]=E.y,l[S*4+2]=E.z,l[S*4+3]=ee}for(let S=0,N=M.length;S<N;++S){let V=M[S],ee=V.start,L=V.count;for(let U=ee,G=ee+L;U<G;U+=3)v(n[U+0]),v(n[U+1]),v(n[U+2])}}computeVertexNormals(){let e=this.index,t=this.getAttribute("position");if(t!==void 0){let n=this.getAttribute("normal");if(n===void 0)n=new $e(new Float32Array(t.count*3),3),this.setAttribute("normal",n);else for(let f=0,d=n.count;f<d;f++)n.setXYZ(f,0,0,0);let i=new C,r=new C,o=new C,a=new C,l=new C,c=new C,h=new C,u=new C;if(e)for(let f=0,d=e.count;f<d;f+=3){let g=e.getX(f+0),_=e.getX(f+1),m=e.getX(f+2);i.fromBufferAttribute(t,g),r.fromBufferAttribute(t,_),o.fromBufferAttribute(t,m),h.subVectors(o,r),u.subVectors(i,r),h.cross(u),a.fromBufferAttribute(n,g),l.fromBufferAttribute(n,_),c.fromBufferAttribute(n,m),a.add(h),l.add(h),c.add(h),n.setXYZ(g,a.x,a.y,a.z),n.setXYZ(_,l.x,l.y,l.z),n.setXYZ(m,c.x,c.y,c.z)}else for(let f=0,d=t.count;f<d;f+=3)i.fromBufferAttribute(t,f+0),r.fromBufferAttribute(t,f+1),o.fromBufferAttribute(t,f+2),h.subVectors(o,r),u.subVectors(i,r),h.cross(u),n.setXYZ(f+0,h.x,h.y,h.z),n.setXYZ(f+1,h.x,h.y,h.z),n.setXYZ(f+2,h.x,h.y,h.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){let e=this.attributes.normal;for(let t=0,n=e.count;t<n;t++)zt.fromBufferAttribute(e,t),zt.normalize(),e.setXYZ(t,zt.x,zt.y,zt.z)}toNonIndexed(){function e(a,l){let c=a.array,h=a.itemSize,u=a.normalized,f=new c.constructor(l.length*h),d=0,g=0;for(let _=0,m=l.length;_<m;_++){a.isInterleavedBufferAttribute?d=l[_]*a.data.stride+a.offset:d=l[_]*h;for(let p=0;p<h;p++)f[g++]=c[d++]}return new $e(f,h,u)}if(this.index===null)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let t=new s,n=this.index.array,i=this.attributes;for(let a in i){let l=i[a],c=e(l,n);t.setAttribute(a,c)}let r=this.morphAttributes;for(let a in r){let l=[],c=r[a];for(let h=0,u=c.length;h<u;h++){let f=c[h],d=e(f,n);l.push(d)}t.morphAttributes[a]=l}t.morphTargetsRelative=this.morphTargetsRelative;let o=this.groups;for(let a=0,l=o.length;a<l;a++){let c=o[a];t.addGroup(c.start,c.count,c.materialIndex)}return t}toJSON(){let e={metadata:{version:4.6,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(e.uuid=this.uuid,e.type=this.type,this.name!==""&&(e.name=this.name),Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0){let l=this.parameters;for(let c in l)l[c]!==void 0&&(e[c]=l[c]);return e}e.data={attributes:{}};let t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});let n=this.attributes;for(let l in n){let c=n[l];e.data.attributes[l]=c.toJSON(e.data)}let i={},r=!1;for(let l in this.morphAttributes){let c=this.morphAttributes[l],h=[];for(let u=0,f=c.length;u<f;u++){let d=c[u];h.push(d.toJSON(e.data))}h.length>0&&(i[l]=h,r=!0)}r&&(e.data.morphAttributes=i,e.data.morphTargetsRelative=this.morphTargetsRelative);let o=this.groups;o.length>0&&(e.data.groups=JSON.parse(JSON.stringify(o)));let a=this.boundingSphere;return a!==null&&(e.data.boundingSphere={center:a.center.toArray(),radius:a.radius}),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let t={};this.name=e.name;let n=e.index;n!==null&&this.setIndex(n.clone(t));let i=e.attributes;for(let c in i){let h=i[c];this.setAttribute(c,h.clone(t))}let r=e.morphAttributes;for(let c in r){let h=[],u=r[c];for(let f=0,d=u.length;f<d;f++)h.push(u[f].clone(t));this.morphAttributes[c]=h}this.morphTargetsRelative=e.morphTargetsRelative;let o=e.groups;for(let c=0,h=o.length;c<h;c++){let u=o[c];this.addGroup(u.start,u.count,u.materialIndex)}let a=e.boundingBox;a!==null&&(this.boundingBox=a.clone());let l=e.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}},Xu=new Ue,Wi=new Vs,ao=new sn,qu=new C,ys=new C,vs=new C,Ms=new C,Tl=new C,lo=new C,co=new ve,ho=new ve,uo=new ve,Yu=new C,Ku=new C,$u=new C,fo=new C,po=new C,Xe=class extends pt{constructor(e=new xt,t=new Ct){super(),this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=t,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=e.morphTargetInfluences.slice()),e.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary)),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}updateMorphTargets(){let t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){let i=t[n[0]];if(i!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=i.length;r<o;r++){let a=i[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}getVertexPosition(e,t){let n=this.geometry,i=n.attributes.position,r=n.morphAttributes.position,o=n.morphTargetsRelative;t.fromBufferAttribute(i,e);let a=this.morphTargetInfluences;if(r&&a){lo.set(0,0,0);for(let l=0,c=r.length;l<c;l++){let h=a[l],u=r[l];h!==0&&(Tl.fromBufferAttribute(u,e),o?lo.addScaledVector(Tl,h):lo.addScaledVector(Tl.sub(t),h))}t.add(lo)}return t}raycast(e,t){let n=this.geometry,i=this.material,r=this.matrixWorld;i!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),ao.copy(n.boundingSphere),ao.applyMatrix4(r),Wi.copy(e.ray).recast(e.near),!(ao.containsPoint(Wi.origin)===!1&&(Wi.intersectSphere(ao,qu)===null||Wi.origin.distanceToSquared(qu)>(e.far-e.near)**2))&&(Xu.copy(r).invert(),Wi.copy(e.ray).applyMatrix4(Xu),!(n.boundingBox!==null&&Wi.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(e,t,Wi)))}_computeIntersections(e,t,n){let i,r=this.geometry,o=this.material,a=r.index,l=r.attributes.position,c=r.attributes.uv,h=r.attributes.uv1,u=r.attributes.normal,f=r.groups,d=r.drawRange;if(a!==null)if(Array.isArray(o))for(let g=0,_=f.length;g<_;g++){let m=f[g],p=o[m.materialIndex],y=Math.max(m.start,d.start),x=Math.min(a.count,Math.min(m.start+m.count,d.start+d.count));for(let M=y,E=x;M<E;M+=3){let T=a.getX(M),R=a.getX(M+1),I=a.getX(M+2);i=mo(this,p,e,n,c,h,u,T,R,I),i&&(i.faceIndex=Math.floor(M/3),i.face.materialIndex=m.materialIndex,t.push(i))}}else{let g=Math.max(0,d.start),_=Math.min(a.count,d.start+d.count);for(let m=g,p=_;m<p;m+=3){let y=a.getX(m),x=a.getX(m+1),M=a.getX(m+2);i=mo(this,o,e,n,c,h,u,y,x,M),i&&(i.faceIndex=Math.floor(m/3),t.push(i))}}else if(l!==void 0)if(Array.isArray(o))for(let g=0,_=f.length;g<_;g++){let m=f[g],p=o[m.materialIndex],y=Math.max(m.start,d.start),x=Math.min(l.count,Math.min(m.start+m.count,d.start+d.count));for(let M=y,E=x;M<E;M+=3){let T=M,R=M+1,I=M+2;i=mo(this,p,e,n,c,h,u,T,R,I),i&&(i.faceIndex=Math.floor(M/3),i.face.materialIndex=m.materialIndex,t.push(i))}}else{let g=Math.max(0,d.start),_=Math.min(l.count,d.start+d.count);for(let m=g,p=_;m<p;m+=3){let y=m,x=m+1,M=m+2;i=mo(this,o,e,n,c,h,u,y,x,M),i&&(i.faceIndex=Math.floor(m/3),t.push(i))}}}};function o0(s,e,t,n,i,r,o,a){let l;if(e.side===Yt?l=n.intersectTriangle(o,r,i,!0,a):l=n.intersectTriangle(i,r,o,e.side===Mn,a),l===null)return null;po.copy(a),po.applyMatrix4(s.matrixWorld);let c=t.ray.origin.distanceTo(po);return c<t.near||c>t.far?null:{distance:c,point:po.clone(),object:s}}function mo(s,e,t,n,i,r,o,a,l,c){s.getVertexPosition(a,ys),s.getVertexPosition(l,vs),s.getVertexPosition(c,Ms);let h=o0(s,e,t,n,ys,vs,Ms,fo);if(h){i&&(co.fromBufferAttribute(i,a),ho.fromBufferAttribute(i,l),uo.fromBufferAttribute(i,c),h.uv=$i.getInterpolation(fo,ys,vs,Ms,co,ho,uo,new ve)),r&&(co.fromBufferAttribute(r,a),ho.fromBufferAttribute(r,l),uo.fromBufferAttribute(r,c),h.uv1=$i.getInterpolation(fo,ys,vs,Ms,co,ho,uo,new ve),h.uv2=h.uv1),o&&(Yu.fromBufferAttribute(o,a),Ku.fromBufferAttribute(o,l),$u.fromBufferAttribute(o,c),h.normal=$i.getInterpolation(fo,ys,vs,Ms,Yu,Ku,$u,new C),h.normal.dot(n.direction)>0&&h.normal.multiplyScalar(-1));let u={a,b:l,c,normal:new C,materialIndex:0};$i.getNormal(ys,vs,Ms,u.normal),h.face=u}return h}var Cr=class s extends xt{constructor(e=1,t=1,n=1,i=1,r=1,o=1){super(),this.type="BoxGeometry",this.parameters={width:e,height:t,depth:n,widthSegments:i,heightSegments:r,depthSegments:o};let a=this;i=Math.floor(i),r=Math.floor(r),o=Math.floor(o);let l=[],c=[],h=[],u=[],f=0,d=0;g("z","y","x",-1,-1,n,t,e,o,r,0),g("z","y","x",1,-1,n,t,-e,o,r,1),g("x","z","y",1,1,e,n,t,i,o,2),g("x","z","y",1,-1,e,n,-t,i,o,3),g("x","y","z",1,-1,e,t,n,i,r,4),g("x","y","z",-1,-1,e,t,-n,i,r,5),this.setIndex(l),this.setAttribute("position",new wt(c,3)),this.setAttribute("normal",new wt(h,3)),this.setAttribute("uv",new wt(u,2));function g(_,m,p,y,x,M,E,T,R,I,v){let S=M/R,N=E/I,V=M/2,ee=E/2,L=T/2,U=R+1,G=I+1,q=0,W=0,X=new C;for(let Y=0;Y<G;Y++){let j=Y*N-ee;for(let ie=0;ie<U;ie++){let H=ie*S-V;X[_]=H*y,X[m]=j*x,X[p]=L,c.push(X.x,X.y,X.z),X[_]=0,X[m]=0,X[p]=T>0?1:-1,h.push(X.x,X.y,X.z),u.push(ie/R),u.push(1-Y/I),q+=1}}for(let Y=0;Y<I;Y++)for(let j=0;j<R;j++){let ie=f+j+U*Y,H=f+j+U*(Y+1),K=f+(j+1)+U*(Y+1),ce=f+(j+1)+U*Y;l.push(ie,H,ce),l.push(H,K,ce),W+=6}a.addGroup(d,W,v),d+=W,f+=q}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new s(e.width,e.height,e.depth,e.widthSegments,e.heightSegments,e.depthSegments)}};function Gs(s){let e={};for(let t in s){e[t]={};for(let n in s[t]){let i=s[t][n];i&&(i.isColor||i.isMatrix3||i.isMatrix4||i.isVector2||i.isVector3||i.isVector4||i.isTexture||i.isQuaternion)?i.isRenderTargetTexture?(console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),e[t][n]=null):e[t][n]=i.clone():Array.isArray(i)?e[t][n]=i.slice():e[t][n]=i}}return e}function nn(s){let e={};for(let t=0;t<s.length;t++){let n=Gs(s[t]);for(let i in n)e[i]=n[i]}return e}function a0(s){let e=[];for(let t=0;t<s.length;t++)e.push(s[t].clone());return e}function td(s){return s.getRenderTarget()===null?s.outputColorSpace:Ze.workingColorSpace}var l0={clone:Gs,merge:nn},c0=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,h0=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,Et=class extends rn{constructor(e){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=c0,this.fragmentShader=h0,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={derivatives:!1,fragDepth:!1,drawBuffers:!1,shaderTextureLOD:!1,clipCullDistance:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=Gs(e.uniforms),this.uniformsGroups=a0(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this}toJSON(e){let t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(let i in this.uniforms){let o=this.uniforms[i].value;o&&o.isTexture?t.uniforms[i]={type:"t",value:o.toJSON(e).uuid}:o&&o.isColor?t.uniforms[i]={type:"c",value:o.getHex()}:o&&o.isVector2?t.uniforms[i]={type:"v2",value:o.toArray()}:o&&o.isVector3?t.uniforms[i]={type:"v3",value:o.toArray()}:o&&o.isVector4?t.uniforms[i]={type:"v4",value:o.toArray()}:o&&o.isMatrix3?t.uniforms[i]={type:"m3",value:o.toArray()}:o&&o.isMatrix4?t.uniforms[i]={type:"m4",value:o.toArray()}:t.uniforms[i]={value:o}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;let n={};for(let i in this.extensions)this.extensions[i]===!0&&(n[i]=!0);return Object.keys(n).length>0&&(t.extensions=n),t}},Wo=class extends pt{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new Ue,this.projectionMatrix=new Ue,this.projectionMatrixInverse=new Ue,this.coordinateSystem=ni}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(e,t){super.updateWorldMatrix(e,t),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}},Lt=class extends Wo{constructor(e=50,t=1,n=.1,i=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=e,this.zoom=1,this.near=n,this.far=i,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){let t=.5*this.getFilmHeight()/e;this.fov=Hs*2*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){let e=Math.tan(br*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return Hs*2*Math.atan(Math.tan(br*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}setViewOffset(e,t,n,i,r,o){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=i,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=this.near,t=e*Math.tan(br*.5*this.fov)/this.zoom,n=2*t,i=this.aspect*n,r=-.5*i,o=this.view;if(this.view!==null&&this.view.enabled){let l=o.fullWidth,c=o.fullHeight;r+=o.offsetX*i/l,t-=o.offsetY*n/c,i*=o.width/l,n*=o.height/c}let a=this.filmOffset;a!==0&&(r+=e*a/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+i,t,t-n,e,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}},bs=-90,Ss=1,ql=class extends pt{constructor(e,t,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;let i=new Lt(bs,Ss,e,t);i.layers=this.layers,this.add(i);let r=new Lt(bs,Ss,e,t);r.layers=this.layers,this.add(r);let o=new Lt(bs,Ss,e,t);o.layers=this.layers,this.add(o);let a=new Lt(bs,Ss,e,t);a.layers=this.layers,this.add(a);let l=new Lt(bs,Ss,e,t);l.layers=this.layers,this.add(l);let c=new Lt(bs,Ss,e,t);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){let e=this.coordinateSystem,t=this.children.concat(),[n,i,r,o,a,l]=t;for(let c of t)this.remove(c);if(e===ni)n.up.set(0,1,0),n.lookAt(1,0,0),i.up.set(0,1,0),i.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),o.up.set(0,0,1),o.lookAt(0,-1,0),a.up.set(0,1,0),a.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(e===Uo)n.up.set(0,-1,0),n.lookAt(-1,0,0),i.up.set(0,-1,0),i.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),o.up.set(0,0,-1),o.lookAt(0,-1,0),a.up.set(0,-1,0),a.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+e);for(let c of t)this.add(c),c.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();let{renderTarget:n,activeMipmapLevel:i}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());let[r,o,a,l,c,h]=this.children,u=e.getRenderTarget(),f=e.getActiveCubeFace(),d=e.getActiveMipmapLevel(),g=e.xr.enabled;e.xr.enabled=!1;let _=n.texture.generateMipmaps;n.texture.generateMipmaps=!1,e.setRenderTarget(n,0,i),e.render(t,r),e.setRenderTarget(n,1,i),e.render(t,o),e.setRenderTarget(n,2,i),e.render(t,a),e.setRenderTarget(n,3,i),e.render(t,l),e.setRenderTarget(n,4,i),e.render(t,c),n.texture.generateMipmaps=_,e.setRenderTarget(n,5,i),e.render(t,h),e.setRenderTarget(u,f,d),e.xr.enabled=g,n.texture.needsPMREMUpdate=!0}},Xo=class extends Nt{constructor(e,t,n,i,r,o,a,l,c,h){e=e!==void 0?e:[],t=t!==void 0?t:Fs,super(e,t,n,i,r,o,a,l,c,h),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}},Yl=class extends Dn{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;let n={width:e,height:e,depth:1},i=[n,n,n,n,n,n];t.encoding!==void 0&&(Tr("THREE.WebGLCubeRenderTarget: option.encoding has been replaced by option.colorSpace."),t.colorSpace=t.encoding===Qi?rt:bt),this.texture=new Xo(i,t.mapping,t.wrapS,t.wrapT,t.magFilter,t.minFilter,t.format,t.type,t.anisotropy,t.colorSpace),this.texture.isRenderTargetTexture=!0,this.texture.generateMipmaps=t.generateMipmaps!==void 0?t.generateMipmaps:!1,this.texture.minFilter=t.minFilter!==void 0?t.minFilter:dt}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;let n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},i=new Cr(5,5,5),r=new Et({name:"CubemapFromEquirect",uniforms:Gs(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:Yt,blending:vi});r.uniforms.tEquirect.value=t;let o=new Xe(i,r),a=t.minFilter;return t.minFilter===zn&&(t.minFilter=dt),new ql(1,10,this).update(e,o),t.minFilter=a,o.geometry.dispose(),o.material.dispose(),this}clear(e,t,n,i){let r=e.getRenderTarget();for(let o=0;o<6;o++)e.setRenderTarget(this,o),e.clear(t,n,i);e.setRenderTarget(r)}},wl=new C,u0=new C,f0=new We,ei=class{constructor(e=new C(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,n,i){return this.normal.set(e,t,n),this.constant=i,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,n){let i=wl.subVectors(n,t).cross(u0.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(i,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){let e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t){let n=e.delta(wl),i=this.normal.dot(n);if(i===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;let r=-(e.start.dot(this.normal)+this.constant)/i;return r<0||r>1?null:t.copy(e.start).addScaledVector(n,r)}intersectsLine(e){let t=this.distanceToPoint(e.start),n=this.distanceToPoint(e.end);return t<0&&n>0||n<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){let n=t||f0.getNormalMatrix(e),i=this.coplanarPoint(wl).applyMatrix4(e),r=this.normal.applyMatrix3(n).normalize();return this.constant=-i.dot(r),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}},Xi=new sn,go=new C,Pr=class{constructor(e=new ei,t=new ei,n=new ei,i=new ei,r=new ei,o=new ei){this.planes=[e,t,n,i,r,o]}set(e,t,n,i,r,o){let a=this.planes;return a[0].copy(e),a[1].copy(t),a[2].copy(n),a[3].copy(i),a[4].copy(r),a[5].copy(o),this}copy(e){let t=this.planes;for(let n=0;n<6;n++)t[n].copy(e.planes[n]);return this}setFromProjectionMatrix(e,t=ni){let n=this.planes,i=e.elements,r=i[0],o=i[1],a=i[2],l=i[3],c=i[4],h=i[5],u=i[6],f=i[7],d=i[8],g=i[9],_=i[10],m=i[11],p=i[12],y=i[13],x=i[14],M=i[15];if(n[0].setComponents(l-r,f-c,m-d,M-p).normalize(),n[1].setComponents(l+r,f+c,m+d,M+p).normalize(),n[2].setComponents(l+o,f+h,m+g,M+y).normalize(),n[3].setComponents(l-o,f-h,m-g,M-y).normalize(),n[4].setComponents(l-a,f-u,m-_,M-x).normalize(),t===ni)n[5].setComponents(l+a,f+u,m+_,M+x).normalize();else if(t===Uo)n[5].setComponents(a,u,_,x).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+t);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),Xi.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{let t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),Xi.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(Xi)}intersectsSprite(e){return Xi.center.set(0,0,0),Xi.radius=.7071067811865476,Xi.applyMatrix4(e.matrixWorld),this.intersectsSphere(Xi)}intersectsSphere(e){let t=this.planes,n=e.center,i=-e.radius;for(let r=0;r<6;r++)if(t[r].distanceToPoint(n)<i)return!1;return!0}intersectsBox(e){let t=this.planes;for(let n=0;n<6;n++){let i=t[n];if(go.x=i.normal.x>0?e.max.x:e.min.x,go.y=i.normal.y>0?e.max.y:e.min.y,go.z=i.normal.z>0?e.max.z:e.min.z,i.distanceToPoint(go)<0)return!1}return!0}containsPoint(e){let t=this.planes;for(let n=0;n<6;n++)if(t[n].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}};function nd(){let s=null,e=!1,t=null,n=null;function i(r,o){t(r,o),n=s.requestAnimationFrame(i)}return{start:function(){e!==!0&&t!==null&&(n=s.requestAnimationFrame(i),e=!0)},stop:function(){s.cancelAnimationFrame(n),e=!1},setAnimationLoop:function(r){t=r},setContext:function(r){s=r}}}function d0(s,e){let t=e.isWebGL2,n=new WeakMap;function i(c,h){let u=c.array,f=c.usage,d=u.byteLength,g=s.createBuffer();s.bindBuffer(h,g),s.bufferData(h,u,f),c.onUploadCallback();let _;if(u instanceof Float32Array)_=s.FLOAT;else if(u instanceof Uint16Array)if(c.isFloat16BufferAttribute)if(t)_=s.HALF_FLOAT;else throw new Error("THREE.WebGLAttributes: Usage of Float16BufferAttribute requires WebGL2.");else _=s.UNSIGNED_SHORT;else if(u instanceof Int16Array)_=s.SHORT;else if(u instanceof Uint32Array)_=s.UNSIGNED_INT;else if(u instanceof Int32Array)_=s.INT;else if(u instanceof Int8Array)_=s.BYTE;else if(u instanceof Uint8Array)_=s.UNSIGNED_BYTE;else if(u instanceof Uint8ClampedArray)_=s.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+u);return{buffer:g,type:_,bytesPerElement:u.BYTES_PER_ELEMENT,version:c.version,size:d}}function r(c,h,u){let f=h.array,d=h._updateRange,g=h.updateRanges;if(s.bindBuffer(u,c),d.count===-1&&g.length===0&&s.bufferSubData(u,0,f),g.length!==0){for(let _=0,m=g.length;_<m;_++){let p=g[_];t?s.bufferSubData(u,p.start*f.BYTES_PER_ELEMENT,f,p.start,p.count):s.bufferSubData(u,p.start*f.BYTES_PER_ELEMENT,f.subarray(p.start,p.start+p.count))}h.clearUpdateRanges()}d.count!==-1&&(t?s.bufferSubData(u,d.offset*f.BYTES_PER_ELEMENT,f,d.offset,d.count):s.bufferSubData(u,d.offset*f.BYTES_PER_ELEMENT,f.subarray(d.offset,d.offset+d.count)),d.count=-1),h.onUploadCallback()}function o(c){return c.isInterleavedBufferAttribute&&(c=c.data),n.get(c)}function a(c){c.isInterleavedBufferAttribute&&(c=c.data);let h=n.get(c);h&&(s.deleteBuffer(h.buffer),n.delete(c))}function l(c,h){if(c.isGLBufferAttribute){let f=n.get(c);(!f||f.version<c.version)&&n.set(c,{buffer:c.buffer,type:c.type,bytesPerElement:c.elementSize,version:c.version});return}c.isInterleavedBufferAttribute&&(c=c.data);let u=n.get(c);if(u===void 0)n.set(c,i(c,h));else if(u.version<c.version){if(u.size!==c.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");r(u.buffer,c,h),u.version=c.version}}return{get:o,remove:a,update:l}}var gn=class s extends xt{constructor(e=1,t=1,n=1,i=1){super(),this.type="PlaneGeometry",this.parameters={width:e,height:t,widthSegments:n,heightSegments:i};let r=e/2,o=t/2,a=Math.floor(n),l=Math.floor(i),c=a+1,h=l+1,u=e/a,f=t/l,d=[],g=[],_=[],m=[];for(let p=0;p<h;p++){let y=p*f-o;for(let x=0;x<c;x++){let M=x*u-r;g.push(M,-y,0),_.push(0,0,1),m.push(x/a),m.push(1-p/l)}}for(let p=0;p<l;p++)for(let y=0;y<a;y++){let x=y+c*p,M=y+c*(p+1),E=y+1+c*(p+1),T=y+1+c*p;d.push(x,M,T),d.push(M,E,T)}this.setIndex(d),this.setAttribute("position",new wt(g,3)),this.setAttribute("normal",new wt(_,3)),this.setAttribute("uv",new wt(m,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new s(e.width,e.height,e.widthSegments,e.heightSegments)}},p0=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,m0=`#ifdef USE_ALPHAHASH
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
#endif`,g0=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,_0=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,x0=`#ifdef USE_ALPHATEST
	if ( diffuseColor.a < alphaTest ) discard;
#endif`,y0=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,v0=`#ifdef USE_AOMAP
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
#endif`,M0=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,b0=`#ifdef USE_BATCHING
	attribute float batchId;
	uniform highp sampler2D batchingTexture;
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
#endif`,S0=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( batchId );
#endif`,T0=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,w0=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,E0=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,A0=`#ifdef USE_IRIDESCENCE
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
#endif`,R0=`#ifdef USE_BUMPMAP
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
#endif`,C0=`#if NUM_CLIPPING_PLANES > 0
	vec4 plane;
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
#endif`,P0=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,L0=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,I0=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,D0=`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,N0=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,U0=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR )
	varying vec3 vColor;
#endif`,O0=`#if defined( USE_COLOR_ALPHA )
	vColor = vec4( 1.0 );
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR )
	vColor = vec3( 1.0 );
#endif
#ifdef USE_COLOR
	vColor *= color;
#endif
#ifdef USE_INSTANCING_COLOR
	vColor.xyz *= instanceColor.xyz;
#endif`,F0=`#define PI 3.141592653589793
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
float luminance( const in vec3 rgb ) {
	const vec3 weights = vec3( 0.2126729, 0.7151522, 0.0721750 );
	return dot( weights, rgb );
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
} // validated`,B0=`#ifdef ENVMAP_TYPE_CUBE_UV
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
#endif`,k0=`vec3 transformedNormal = objectNormal;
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
#endif`,z0=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,H0=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,V0=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,G0=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,W0="gl_FragColor = linearToOutputTexel( gl_FragColor );",X0=`
const mat3 LINEAR_SRGB_TO_LINEAR_DISPLAY_P3 = mat3(
	vec3( 0.8224621, 0.177538, 0.0 ),
	vec3( 0.0331941, 0.9668058, 0.0 ),
	vec3( 0.0170827, 0.0723974, 0.9105199 )
);
const mat3 LINEAR_DISPLAY_P3_TO_LINEAR_SRGB = mat3(
	vec3( 1.2249401, - 0.2249404, 0.0 ),
	vec3( - 0.0420569, 1.0420571, 0.0 ),
	vec3( - 0.0196376, - 0.0786361, 1.0982735 )
);
vec4 LinearSRGBToLinearDisplayP3( in vec4 value ) {
	return vec4( value.rgb * LINEAR_SRGB_TO_LINEAR_DISPLAY_P3, value.a );
}
vec4 LinearDisplayP3ToLinearSRGB( in vec4 value ) {
	return vec4( value.rgb * LINEAR_DISPLAY_P3_TO_LINEAR_SRGB, value.a );
}
vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}
vec4 LinearToLinear( in vec4 value ) {
	return value;
}
vec4 LinearTosRGB( in vec4 value ) {
	return sRGBTransferOETF( value );
}`,q0=`#ifdef USE_ENVMAP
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
		vec4 envColor = textureCube( envMap, vec3( flipEnvMap * reflectVec.x, reflectVec.yz ) );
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
#endif`,Y0=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
	
#endif`,K0=`#ifdef USE_ENVMAP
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
#endif`,$0=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,Z0=`#ifdef USE_ENVMAP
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
#endif`,j0=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,J0=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,Q0=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,eg=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,tg=`#ifdef USE_GRADIENTMAP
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
}`,ng=`#ifdef USE_LIGHTMAP
	vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );
	vec3 lightMapIrradiance = lightMapTexel.rgb * lightMapIntensity;
	reflectedLight.indirectDiffuse += lightMapIrradiance;
#endif`,ig=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,sg=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,rg=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,og=`uniform bool receiveShadow;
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
	#if defined ( LEGACY_LIGHTS )
		if ( cutoffDistance > 0.0 && decayExponent > 0.0 ) {
			return pow( saturate( - lightDistance / cutoffDistance + 1.0 ), decayExponent );
		}
		return 1.0;
	#else
		float distanceFalloff = 1.0 / max( pow( lightDistance, decayExponent ), 0.01 );
		if ( cutoffDistance > 0.0 ) {
			distanceFalloff *= pow2( saturate( 1.0 - pow4( lightDistance / cutoffDistance ) ) );
		}
		return distanceFalloff;
	#endif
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
#endif`,ag=`#ifdef USE_ENVMAP
	vec3 getIBLIrradiance( const in vec3 normal ) {
		#ifdef ENVMAP_TYPE_CUBE_UV
			vec3 worldNormal = inverseTransformDirection( normal, viewMatrix );
			vec4 envMapColor = textureCubeUV( envMap, worldNormal, 1.0 );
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
			vec4 envMapColor = textureCubeUV( envMap, reflectVec, roughness );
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
#endif`,lg=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,cg=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,hg=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,ug=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,fg=`PhysicalMaterial material;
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
#endif`,dg=`struct PhysicalMaterial {
	vec3 diffuseColor;
	float roughness;
	vec3 specularColor;
	float specularF90;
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
}`,pg=`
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
		directLight.color *= ( directLight.visible && receiveShadow ) ? getPointShadow( pointShadowMap[ i ], pointLightShadow.shadowMapSize, pointLightShadow.shadowBias, pointLightShadow.shadowRadius, vPointShadowCoord[ i ], pointLightShadow.shadowCameraNear, pointLightShadow.shadowCameraFar ) : 1.0;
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
		directLight.color *= ( directLight.visible && receiveShadow ) ? getShadow( spotShadowMap[ i ], spotLightShadow.shadowMapSize, spotLightShadow.shadowBias, spotLightShadow.shadowRadius, vSpotLightCoord[ i ] ) : 1.0;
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
		directLight.color *= ( directLight.visible && receiveShadow ) ? getShadow( directionalShadowMap[ i ], directionalLightShadow.shadowMapSize, directionalLightShadow.shadowBias, directionalLightShadow.shadowRadius, vDirectionalShadowCoord[ i ] ) : 1.0;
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
#endif`,mg=`#if defined( RE_IndirectDiffuse )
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
#endif`,gg=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,_g=`#if defined( USE_LOGDEPTHBUF ) && defined( USE_LOGDEPTHBUF_EXT )
	gl_FragDepthEXT = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,xg=`#if defined( USE_LOGDEPTHBUF ) && defined( USE_LOGDEPTHBUF_EXT )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,yg=`#ifdef USE_LOGDEPTHBUF
	#ifdef USE_LOGDEPTHBUF_EXT
		varying float vFragDepth;
		varying float vIsPerspective;
	#else
		uniform float logDepthBufFC;
	#endif
#endif`,vg=`#ifdef USE_LOGDEPTHBUF
	#ifdef USE_LOGDEPTHBUF_EXT
		vFragDepth = 1.0 + gl_Position.w;
		vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
	#else
		if ( isPerspectiveMatrix( projectionMatrix ) ) {
			gl_Position.z = log2( max( EPSILON, gl_Position.w + 1.0 ) ) * logDepthBufFC - 1.0;
			gl_Position.z *= gl_Position.w;
		}
	#endif
#endif`,Mg=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = vec4( mix( pow( sampledDiffuseColor.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), sampledDiffuseColor.rgb * 0.0773993808, vec3( lessThanEqual( sampledDiffuseColor.rgb, vec3( 0.04045 ) ) ) ), sampledDiffuseColor.w );
	
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,bg=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,Sg=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,Tg=`#if defined( USE_POINTS_UV )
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
#endif`,wg=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,Eg=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,Ag=`#if defined( USE_MORPHCOLORS ) && defined( MORPHTARGETS_TEXTURE )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,Rg=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	#ifdef MORPHTARGETS_TEXTURE
		for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
			if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
		}
	#else
		objectNormal += morphNormal0 * morphTargetInfluences[ 0 ];
		objectNormal += morphNormal1 * morphTargetInfluences[ 1 ];
		objectNormal += morphNormal2 * morphTargetInfluences[ 2 ];
		objectNormal += morphNormal3 * morphTargetInfluences[ 3 ];
	#endif
#endif`,Cg=`#ifdef USE_MORPHTARGETS
	uniform float morphTargetBaseInfluence;
	#ifdef MORPHTARGETS_TEXTURE
		uniform float morphTargetInfluences[ MORPHTARGETS_COUNT ];
		uniform sampler2DArray morphTargetsTexture;
		uniform ivec2 morphTargetsTextureSize;
		vec4 getMorph( const in int vertexIndex, const in int morphTargetIndex, const in int offset ) {
			int texelIndex = vertexIndex * MORPHTARGETS_TEXTURE_STRIDE + offset;
			int y = texelIndex / morphTargetsTextureSize.x;
			int x = texelIndex - y * morphTargetsTextureSize.x;
			ivec3 morphUV = ivec3( x, y, morphTargetIndex );
			return texelFetch( morphTargetsTexture, morphUV, 0 );
		}
	#else
		#ifndef USE_MORPHNORMALS
			uniform float morphTargetInfluences[ 8 ];
		#else
			uniform float morphTargetInfluences[ 4 ];
		#endif
	#endif
#endif`,Pg=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	#ifdef MORPHTARGETS_TEXTURE
		for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
			if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
		}
	#else
		transformed += morphTarget0 * morphTargetInfluences[ 0 ];
		transformed += morphTarget1 * morphTargetInfluences[ 1 ];
		transformed += morphTarget2 * morphTargetInfluences[ 2 ];
		transformed += morphTarget3 * morphTargetInfluences[ 3 ];
		#ifndef USE_MORPHNORMALS
			transformed += morphTarget4 * morphTargetInfluences[ 4 ];
			transformed += morphTarget5 * morphTargetInfluences[ 5 ];
			transformed += morphTarget6 * morphTargetInfluences[ 6 ];
			transformed += morphTarget7 * morphTargetInfluences[ 7 ];
		#endif
	#endif
#endif`,Lg=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,Ig=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,Dg=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Ng=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Ug=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,Og=`#ifdef USE_NORMALMAP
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
#endif`,Fg=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,Bg=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,kg=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,zg=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,Hg=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,Vg=`vec3 packNormalToRGB( const in vec3 normal ) {
	return normalize( normal ) * 0.5 + 0.5;
}
vec3 unpackRGBToNormal( const in vec3 rgb ) {
	return 2.0 * rgb.xyz - 1.0;
}
const float PackUpscale = 256. / 255.;const float UnpackDownscale = 255. / 256.;
const vec3 PackFactors = vec3( 256. * 256. * 256., 256. * 256., 256. );
const vec4 UnpackFactors = UnpackDownscale / vec4( PackFactors, 1. );
const float ShiftRight8 = 1. / 256.;
vec4 packDepthToRGBA( const in float v ) {
	vec4 r = vec4( fract( v * PackFactors ), v );
	r.yzw -= r.xyz * ShiftRight8;	return r * PackUpscale;
}
float unpackRGBAToDepth( const in vec4 v ) {
	return dot( v, UnpackFactors );
}
vec2 packDepthToRG( in highp float v ) {
	return packDepthToRGBA( v ).yx;
}
float unpackRGToDepth( const in highp vec2 v ) {
	return unpackRGBAToDepth( vec4( v.xy, 0.0, 0.0 ) );
}
vec4 pack2HalfToRGBA( vec2 v ) {
	vec4 r = vec4( v.x, fract( v.x * 255.0 ), v.y, fract( v.y * 255.0 ) );
	return vec4( r.x - r.y / 255.0, r.y, r.z - r.w / 255.0, r.w );
}
vec2 unpackRGBATo2Half( vec4 v ) {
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
}`,Gg=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,Wg=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,Xg=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,qg=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,Yg=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,Kg=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,$g=`#if NUM_SPOT_LIGHT_COORDS > 0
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
	float getShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowBias, float shadowRadius, vec4 shadowCoord ) {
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
		return shadow;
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
	float getPointShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowBias, float shadowRadius, vec4 shadowCoord, float shadowCameraNear, float shadowCameraFar ) {
		vec2 texelSize = vec2( 1.0 ) / ( shadowMapSize * vec2( 4.0, 2.0 ) );
		vec3 lightToPosition = shadowCoord.xyz;
		float dp = ( length( lightToPosition ) - shadowCameraNear ) / ( shadowCameraFar - shadowCameraNear );		dp += shadowBias;
		vec3 bd3D = normalize( lightToPosition );
		#if defined( SHADOWMAP_TYPE_PCF ) || defined( SHADOWMAP_TYPE_PCF_SOFT ) || defined( SHADOWMAP_TYPE_VSM )
			vec2 offset = vec2( - 1, 1 ) * shadowRadius * texelSize.y;
			return (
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
			return texture2DCompare( shadowMap, cubeToUV( bd3D, texelSize.y ), dp );
		#endif
	}
#endif`,Zg=`#if NUM_SPOT_LIGHT_COORDS > 0
	uniform mat4 spotLightMatrix[ NUM_SPOT_LIGHT_COORDS ];
	varying vec4 vSpotLightCoord[ NUM_SPOT_LIGHT_COORDS ];
#endif
#ifdef USE_SHADOWMAP
	#if NUM_DIR_LIGHT_SHADOWS > 0
		uniform mat4 directionalShadowMatrix[ NUM_DIR_LIGHT_SHADOWS ];
		varying vec4 vDirectionalShadowCoord[ NUM_DIR_LIGHT_SHADOWS ];
		struct DirectionalLightShadow {
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform DirectionalLightShadow directionalLightShadows[ NUM_DIR_LIGHT_SHADOWS ];
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
		struct SpotLightShadow {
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
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
			float shadowCameraNear;
			float shadowCameraFar;
		};
		uniform PointLightShadow pointLightShadows[ NUM_POINT_LIGHT_SHADOWS ];
	#endif
#endif`,jg=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,Jg=`float getShadowMask() {
	float shadow = 1.0;
	#ifdef USE_SHADOWMAP
	#if NUM_DIR_LIGHT_SHADOWS > 0
	DirectionalLightShadow directionalLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_DIR_LIGHT_SHADOWS; i ++ ) {
		directionalLight = directionalLightShadows[ i ];
		shadow *= receiveShadow ? getShadow( directionalShadowMap[ i ], directionalLight.shadowMapSize, directionalLight.shadowBias, directionalLight.shadowRadius, vDirectionalShadowCoord[ i ] ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
	SpotLightShadow spotLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHT_SHADOWS; i ++ ) {
		spotLight = spotLightShadows[ i ];
		shadow *= receiveShadow ? getShadow( spotShadowMap[ i ], spotLight.shadowMapSize, spotLight.shadowBias, spotLight.shadowRadius, vSpotLightCoord[ i ] ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
	PointLightShadow pointLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_POINT_LIGHT_SHADOWS; i ++ ) {
		pointLight = pointLightShadows[ i ];
		shadow *= receiveShadow ? getPointShadow( pointShadowMap[ i ], pointLight.shadowMapSize, pointLight.shadowBias, pointLight.shadowRadius, vPointShadowCoord[ i ], pointLight.shadowCameraNear, pointLight.shadowCameraFar ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#endif
	return shadow;
}`,Qg=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,e_=`#ifdef USE_SKINNING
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
#endif`,t_=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,n_=`#ifdef USE_SKINNING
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
#endif`,i_=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,s_=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,r_=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,o_=`#ifndef saturate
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
vec3 OptimizedCineonToneMapping( vec3 color ) {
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
	color = LINEAR_SRGB_TO_LINEAR_REC2020 * color;
	color *= toneMappingExposure;
	color = AgXInsetMatrix * color;
	color = max( color, 1e-10 );	color = log2( color );
	color = ( color - AgxMinEv ) / ( AgxMaxEv - AgxMinEv );
	color = clamp( color, 0.0, 1.0 );
	color = agxDefaultContrastApprox( color );
	color = AgXOutsetMatrix * color;
	color = pow( max( vec3( 0.0 ), color ), vec3( 2.2 ) );
	color = LINEAR_REC2020_TO_LINEAR_SRGB * color;
	return color;
}
vec3 CustomToneMapping( vec3 color ) { return color; }`,a_=`#ifdef USE_TRANSMISSION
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
		pos, modelMatrix, viewMatrix, projectionMatrix, material.ior, material.thickness,
		material.attenuationColor, material.attenuationDistance );
	material.transmissionAlpha = mix( material.transmissionAlpha, transmitted.a, material.transmission );
	totalDiffuse = mix( totalDiffuse, transmitted.rgb, material.transmission );
#endif`,l_=`#ifdef USE_TRANSMISSION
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
		const in mat4 viewMatrix, const in mat4 projMatrix, const in float ior, const in float thickness,
		const in vec3 attenuationColor, const in float attenuationDistance ) {
		vec3 transmissionRay = getVolumeTransmissionRay( n, v, thickness, ior, modelMatrix );
		vec3 refractedRayExit = position + transmissionRay;
		vec4 ndcPos = projMatrix * viewMatrix * vec4( refractedRayExit, 1.0 );
		vec2 refractionCoords = ndcPos.xy / ndcPos.w;
		refractionCoords += 1.0;
		refractionCoords /= 2.0;
		vec4 transmittedLight = getTransmissionSample( refractionCoords, roughness, ior );
		vec3 transmittance = diffuseColor * volumeAttenuation( length( transmissionRay ), attenuationColor, attenuationDistance );
		vec3 attenuatedColor = transmittance * transmittedLight.rgb;
		vec3 F = EnvironmentBRDF( n, v, specularColor, specularF90, roughness );
		float transmittanceFactor = ( transmittance.r + transmittance.g + transmittance.b ) / 3.0;
		return vec4( ( 1.0 - F ) * attenuatedColor, 1.0 - ( 1.0 - transmittedLight.a ) * transmittanceFactor );
	}
#endif`,c_=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,h_=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,u_=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,f_=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,d_=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,p_=`uniform sampler2D t2D;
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
}`,m_=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,g_=`#ifdef ENVMAP_TYPE_CUBE
	uniform samplerCube envMap;
#elif defined( ENVMAP_TYPE_CUBE_UV )
	uniform sampler2D envMap;
#endif
uniform float flipEnvMap;
uniform float backgroundBlurriness;
uniform float backgroundIntensity;
varying vec3 vWorldDirection;
#include <cube_uv_reflection_fragment>
void main() {
	#ifdef ENVMAP_TYPE_CUBE
		vec4 texColor = textureCube( envMap, vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ) );
	#elif defined( ENVMAP_TYPE_CUBE_UV )
		vec4 texColor = textureCubeUV( envMap, vWorldDirection, backgroundBlurriness );
	#else
		vec4 texColor = vec4( 0.0, 0.0, 0.0, 1.0 );
	#endif
	texColor.rgb *= backgroundIntensity;
	gl_FragColor = texColor;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,__=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,x_=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,y_=`#include <common>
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
}`,v_=`#if DEPTH_PACKING == 3200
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
	#include <clipping_planes_fragment>
	vec4 diffuseColor = vec4( 1.0 );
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
	#endif
}`,M_=`#define DISTANCE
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
}`,b_=`#define DISTANCE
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
	#include <clipping_planes_fragment>
	vec4 diffuseColor = vec4( 1.0 );
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	float dist = length( vWorldPosition - referencePosition );
	dist = ( dist - nearDistance ) / ( farDistance - nearDistance );
	dist = saturate( dist );
	gl_FragColor = packDepthToRGBA( dist );
}`,S_=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,T_=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,w_=`uniform float scale;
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
	#include <morphcolor_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
}`,E_=`uniform vec3 diffuse;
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
	#include <clipping_planes_fragment>
	if ( mod( vLineDistance, totalSize ) > dashSize ) {
		discard;
	}
	vec3 outgoingLight = vec3( 0.0 );
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
}`,A_=`#include <common>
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
}`,R_=`uniform vec3 diffuse;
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
	#include <clipping_planes_fragment>
	vec4 diffuseColor = vec4( diffuse, opacity );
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
}`,C_=`#define LAMBERT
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
}`,P_=`#define LAMBERT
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
	#include <clipping_planes_fragment>
	vec4 diffuseColor = vec4( diffuse, opacity );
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
}`,L_=`#define MATCAP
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
}`,I_=`#define MATCAP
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
	#include <clipping_planes_fragment>
	vec4 diffuseColor = vec4( diffuse, opacity );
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
}`,D_=`#define NORMAL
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
}`,N_=`#define NORMAL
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
	#include <clipping_planes_fragment>
	#include <logdepthbuf_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	gl_FragColor = vec4( packNormalToRGB( normal ), opacity );
	#ifdef OPAQUE
		gl_FragColor.a = 1.0;
	#endif
}`,U_=`#define PHONG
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
}`,O_=`#define PHONG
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
	#include <clipping_planes_fragment>
	vec4 diffuseColor = vec4( diffuse, opacity );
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
}`,F_=`#define STANDARD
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
}`,B_=`#define STANDARD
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
	#include <clipping_planes_fragment>
	vec4 diffuseColor = vec4( diffuse, opacity );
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
}`,k_=`#define TOON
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
}`,z_=`#define TOON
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
	#include <clipping_planes_fragment>
	vec4 diffuseColor = vec4( diffuse, opacity );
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
}`,H_=`uniform float size;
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
}`,V_=`uniform vec3 diffuse;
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
	#include <clipping_planes_fragment>
	vec3 outgoingLight = vec3( 0.0 );
	vec4 diffuseColor = vec4( diffuse, opacity );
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
}`,G_=`#include <common>
#include <batching_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <shadowmap_pars_vertex>
void main() {
	#include <batching_vertex>
	#include <beginnormal_vertex>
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
}`,W_=`uniform vec3 color;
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
}`,X_=`uniform float rotation;
uniform vec2 center;
#include <common>
#include <uv_pars_vertex>
#include <fog_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	vec4 mvPosition = modelViewMatrix * vec4( 0.0, 0.0, 0.0, 1.0 );
	vec2 scale;
	scale.x = length( vec3( modelMatrix[ 0 ].x, modelMatrix[ 0 ].y, modelMatrix[ 0 ].z ) );
	scale.y = length( vec3( modelMatrix[ 1 ].x, modelMatrix[ 1 ].y, modelMatrix[ 1 ].z ) );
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
}`,q_=`uniform vec3 diffuse;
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
	#include <clipping_planes_fragment>
	vec3 outgoingLight = vec3( 0.0 );
	vec4 diffuseColor = vec4( diffuse, opacity );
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
}`,Ie={alphahash_fragment:p0,alphahash_pars_fragment:m0,alphamap_fragment:g0,alphamap_pars_fragment:_0,alphatest_fragment:x0,alphatest_pars_fragment:y0,aomap_fragment:v0,aomap_pars_fragment:M0,batching_pars_vertex:b0,batching_vertex:S0,begin_vertex:T0,beginnormal_vertex:w0,bsdfs:E0,iridescence_fragment:A0,bumpmap_pars_fragment:R0,clipping_planes_fragment:C0,clipping_planes_pars_fragment:P0,clipping_planes_pars_vertex:L0,clipping_planes_vertex:I0,color_fragment:D0,color_pars_fragment:N0,color_pars_vertex:U0,color_vertex:O0,common:F0,cube_uv_reflection_fragment:B0,defaultnormal_vertex:k0,displacementmap_pars_vertex:z0,displacementmap_vertex:H0,emissivemap_fragment:V0,emissivemap_pars_fragment:G0,colorspace_fragment:W0,colorspace_pars_fragment:X0,envmap_fragment:q0,envmap_common_pars_fragment:Y0,envmap_pars_fragment:K0,envmap_pars_vertex:$0,envmap_physical_pars_fragment:ag,envmap_vertex:Z0,fog_vertex:j0,fog_pars_vertex:J0,fog_fragment:Q0,fog_pars_fragment:eg,gradientmap_pars_fragment:tg,lightmap_fragment:ng,lightmap_pars_fragment:ig,lights_lambert_fragment:sg,lights_lambert_pars_fragment:rg,lights_pars_begin:og,lights_toon_fragment:lg,lights_toon_pars_fragment:cg,lights_phong_fragment:hg,lights_phong_pars_fragment:ug,lights_physical_fragment:fg,lights_physical_pars_fragment:dg,lights_fragment_begin:pg,lights_fragment_maps:mg,lights_fragment_end:gg,logdepthbuf_fragment:_g,logdepthbuf_pars_fragment:xg,logdepthbuf_pars_vertex:yg,logdepthbuf_vertex:vg,map_fragment:Mg,map_pars_fragment:bg,map_particle_fragment:Sg,map_particle_pars_fragment:Tg,metalnessmap_fragment:wg,metalnessmap_pars_fragment:Eg,morphcolor_vertex:Ag,morphnormal_vertex:Rg,morphtarget_pars_vertex:Cg,morphtarget_vertex:Pg,normal_fragment_begin:Lg,normal_fragment_maps:Ig,normal_pars_fragment:Dg,normal_pars_vertex:Ng,normal_vertex:Ug,normalmap_pars_fragment:Og,clearcoat_normal_fragment_begin:Fg,clearcoat_normal_fragment_maps:Bg,clearcoat_pars_fragment:kg,iridescence_pars_fragment:zg,opaque_fragment:Hg,packing:Vg,premultiplied_alpha_fragment:Gg,project_vertex:Wg,dithering_fragment:Xg,dithering_pars_fragment:qg,roughnessmap_fragment:Yg,roughnessmap_pars_fragment:Kg,shadowmap_pars_fragment:$g,shadowmap_pars_vertex:Zg,shadowmap_vertex:jg,shadowmask_pars_fragment:Jg,skinbase_vertex:Qg,skinning_pars_vertex:e_,skinning_vertex:t_,skinnormal_vertex:n_,specularmap_fragment:i_,specularmap_pars_fragment:s_,tonemapping_fragment:r_,tonemapping_pars_fragment:o_,transmission_fragment:a_,transmission_pars_fragment:l_,uv_pars_fragment:c_,uv_pars_vertex:h_,uv_vertex:u_,worldpos_vertex:f_,background_vert:d_,background_frag:p_,backgroundCube_vert:m_,backgroundCube_frag:g_,cube_vert:__,cube_frag:x_,depth_vert:y_,depth_frag:v_,distanceRGBA_vert:M_,distanceRGBA_frag:b_,equirect_vert:S_,equirect_frag:T_,linedashed_vert:w_,linedashed_frag:E_,meshbasic_vert:A_,meshbasic_frag:R_,meshlambert_vert:C_,meshlambert_frag:P_,meshmatcap_vert:L_,meshmatcap_frag:I_,meshnormal_vert:D_,meshnormal_frag:N_,meshphong_vert:U_,meshphong_frag:O_,meshphysical_vert:F_,meshphysical_frag:B_,meshtoon_vert:k_,meshtoon_frag:z_,points_vert:H_,points_frag:V_,shadow_vert:G_,shadow_frag:W_,sprite_vert:X_,sprite_frag:q_},ne={common:{diffuse:{value:new fe(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new We},alphaMap:{value:null},alphaMapTransform:{value:new We},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new We}},envmap:{envMap:{value:null},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new We}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new We}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new We},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new We},normalScale:{value:new ve(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new We},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new We}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new We}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new We}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new fe(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new fe(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new We},alphaTest:{value:0},uvTransform:{value:new We}},sprite:{diffuse:{value:new fe(16777215)},opacity:{value:1},center:{value:new ve(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new We},alphaMap:{value:null},alphaMapTransform:{value:new We},alphaTest:{value:0}}},Fn={basic:{uniforms:nn([ne.common,ne.specularmap,ne.envmap,ne.aomap,ne.lightmap,ne.fog]),vertexShader:Ie.meshbasic_vert,fragmentShader:Ie.meshbasic_frag},lambert:{uniforms:nn([ne.common,ne.specularmap,ne.envmap,ne.aomap,ne.lightmap,ne.emissivemap,ne.bumpmap,ne.normalmap,ne.displacementmap,ne.fog,ne.lights,{emissive:{value:new fe(0)}}]),vertexShader:Ie.meshlambert_vert,fragmentShader:Ie.meshlambert_frag},phong:{uniforms:nn([ne.common,ne.specularmap,ne.envmap,ne.aomap,ne.lightmap,ne.emissivemap,ne.bumpmap,ne.normalmap,ne.displacementmap,ne.fog,ne.lights,{emissive:{value:new fe(0)},specular:{value:new fe(1118481)},shininess:{value:30}}]),vertexShader:Ie.meshphong_vert,fragmentShader:Ie.meshphong_frag},standard:{uniforms:nn([ne.common,ne.envmap,ne.aomap,ne.lightmap,ne.emissivemap,ne.bumpmap,ne.normalmap,ne.displacementmap,ne.roughnessmap,ne.metalnessmap,ne.fog,ne.lights,{emissive:{value:new fe(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:Ie.meshphysical_vert,fragmentShader:Ie.meshphysical_frag},toon:{uniforms:nn([ne.common,ne.aomap,ne.lightmap,ne.emissivemap,ne.bumpmap,ne.normalmap,ne.displacementmap,ne.gradientmap,ne.fog,ne.lights,{emissive:{value:new fe(0)}}]),vertexShader:Ie.meshtoon_vert,fragmentShader:Ie.meshtoon_frag},matcap:{uniforms:nn([ne.common,ne.bumpmap,ne.normalmap,ne.displacementmap,ne.fog,{matcap:{value:null}}]),vertexShader:Ie.meshmatcap_vert,fragmentShader:Ie.meshmatcap_frag},points:{uniforms:nn([ne.points,ne.fog]),vertexShader:Ie.points_vert,fragmentShader:Ie.points_frag},dashed:{uniforms:nn([ne.common,ne.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:Ie.linedashed_vert,fragmentShader:Ie.linedashed_frag},depth:{uniforms:nn([ne.common,ne.displacementmap]),vertexShader:Ie.depth_vert,fragmentShader:Ie.depth_frag},normal:{uniforms:nn([ne.common,ne.bumpmap,ne.normalmap,ne.displacementmap,{opacity:{value:1}}]),vertexShader:Ie.meshnormal_vert,fragmentShader:Ie.meshnormal_frag},sprite:{uniforms:nn([ne.sprite,ne.fog]),vertexShader:Ie.sprite_vert,fragmentShader:Ie.sprite_frag},background:{uniforms:{uvTransform:{value:new We},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:Ie.background_vert,fragmentShader:Ie.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1}},vertexShader:Ie.backgroundCube_vert,fragmentShader:Ie.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:Ie.cube_vert,fragmentShader:Ie.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:Ie.equirect_vert,fragmentShader:Ie.equirect_frag},distanceRGBA:{uniforms:nn([ne.common,ne.displacementmap,{referencePosition:{value:new C},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:Ie.distanceRGBA_vert,fragmentShader:Ie.distanceRGBA_frag},shadow:{uniforms:nn([ne.lights,ne.fog,{color:{value:new fe(0)},opacity:{value:1}}]),vertexShader:Ie.shadow_vert,fragmentShader:Ie.shadow_frag}};Fn.physical={uniforms:nn([Fn.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new We},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new We},clearcoatNormalScale:{value:new ve(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new We},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new We},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new We},sheen:{value:0},sheenColor:{value:new fe(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new We},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new We},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new We},transmissionSamplerSize:{value:new ve},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new We},attenuationDistance:{value:0},attenuationColor:{value:new fe(0)},specularColor:{value:new fe(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new We},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new We},anisotropyVector:{value:new ve},anisotropyMap:{value:null},anisotropyMapTransform:{value:new We}}]),vertexShader:Ie.meshphysical_vert,fragmentShader:Ie.meshphysical_frag};var _o={r:0,b:0,g:0};function Y_(s,e,t,n,i,r,o){let a=new fe(0),l=r===!0?0:1,c,h,u=null,f=0,d=null;function g(m,p){let y=!1,x=p.isScene===!0?p.background:null;x&&x.isTexture&&(x=(p.backgroundBlurriness>0?t:e).get(x)),x===null?_(a,l):x&&x.isColor&&(_(x,1),y=!0);let M=s.xr.getEnvironmentBlendMode();M==="additive"?n.buffers.color.setClear(0,0,0,1,o):M==="alpha-blend"&&n.buffers.color.setClear(0,0,0,0,o),(s.autoClear||y)&&s.clear(s.autoClearColor,s.autoClearDepth,s.autoClearStencil),x&&(x.isCubeTexture||x.mapping===ca)?(h===void 0&&(h=new Xe(new Cr(1,1,1),new Et({name:"BackgroundCubeMaterial",uniforms:Gs(Fn.backgroundCube.uniforms),vertexShader:Fn.backgroundCube.vertexShader,fragmentShader:Fn.backgroundCube.fragmentShader,side:Yt,depthTest:!1,depthWrite:!1,fog:!1})),h.geometry.deleteAttribute("normal"),h.geometry.deleteAttribute("uv"),h.onBeforeRender=function(E,T,R){this.matrixWorld.copyPosition(R.matrixWorld)},Object.defineProperty(h.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),i.update(h)),h.material.uniforms.envMap.value=x,h.material.uniforms.flipEnvMap.value=x.isCubeTexture&&x.isRenderTargetTexture===!1?-1:1,h.material.uniforms.backgroundBlurriness.value=p.backgroundBlurriness,h.material.uniforms.backgroundIntensity.value=p.backgroundIntensity,h.material.toneMapped=Ze.getTransfer(x.colorSpace)!==ut,(u!==x||f!==x.version||d!==s.toneMapping)&&(h.material.needsUpdate=!0,u=x,f=x.version,d=s.toneMapping),h.layers.enableAll(),m.unshift(h,h.geometry,h.material,0,0,null)):x&&x.isTexture&&(c===void 0&&(c=new Xe(new gn(2,2),new Et({name:"BackgroundMaterial",uniforms:Gs(Fn.background.uniforms),vertexShader:Fn.background.vertexShader,fragmentShader:Fn.background.fragmentShader,side:Mn,depthTest:!1,depthWrite:!1,fog:!1})),c.geometry.deleteAttribute("normal"),Object.defineProperty(c.material,"map",{get:function(){return this.uniforms.t2D.value}}),i.update(c)),c.material.uniforms.t2D.value=x,c.material.uniforms.backgroundIntensity.value=p.backgroundIntensity,c.material.toneMapped=Ze.getTransfer(x.colorSpace)!==ut,x.matrixAutoUpdate===!0&&x.updateMatrix(),c.material.uniforms.uvTransform.value.copy(x.matrix),(u!==x||f!==x.version||d!==s.toneMapping)&&(c.material.needsUpdate=!0,u=x,f=x.version,d=s.toneMapping),c.layers.enableAll(),m.unshift(c,c.geometry,c.material,0,0,null))}function _(m,p){m.getRGB(_o,td(s)),n.buffers.color.setClear(_o.r,_o.g,_o.b,p,o)}return{getClearColor:function(){return a},setClearColor:function(m,p=1){a.set(m),l=p,_(a,l)},getClearAlpha:function(){return l},setClearAlpha:function(m){l=m,_(a,l)},render:g}}function K_(s,e,t,n){let i=s.getParameter(s.MAX_VERTEX_ATTRIBS),r=n.isWebGL2?null:e.get("OES_vertex_array_object"),o=n.isWebGL2||r!==null,a={},l=m(null),c=l,h=!1;function u(L,U,G,q,W){let X=!1;if(o){let Y=_(q,G,U);c!==Y&&(c=Y,d(c.object)),X=p(L,q,G,W),X&&y(L,q,G,W)}else{let Y=U.wireframe===!0;(c.geometry!==q.id||c.program!==G.id||c.wireframe!==Y)&&(c.geometry=q.id,c.program=G.id,c.wireframe=Y,X=!0)}W!==null&&t.update(W,s.ELEMENT_ARRAY_BUFFER),(X||h)&&(h=!1,I(L,U,G,q),W!==null&&s.bindBuffer(s.ELEMENT_ARRAY_BUFFER,t.get(W).buffer))}function f(){return n.isWebGL2?s.createVertexArray():r.createVertexArrayOES()}function d(L){return n.isWebGL2?s.bindVertexArray(L):r.bindVertexArrayOES(L)}function g(L){return n.isWebGL2?s.deleteVertexArray(L):r.deleteVertexArrayOES(L)}function _(L,U,G){let q=G.wireframe===!0,W=a[L.id];W===void 0&&(W={},a[L.id]=W);let X=W[U.id];X===void 0&&(X={},W[U.id]=X);let Y=X[q];return Y===void 0&&(Y=m(f()),X[q]=Y),Y}function m(L){let U=[],G=[],q=[];for(let W=0;W<i;W++)U[W]=0,G[W]=0,q[W]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:U,enabledAttributes:G,attributeDivisors:q,object:L,attributes:{},index:null}}function p(L,U,G,q){let W=c.attributes,X=U.attributes,Y=0,j=G.getAttributes();for(let ie in j)if(j[ie].location>=0){let K=W[ie],ce=X[ie];if(ce===void 0&&(ie==="instanceMatrix"&&L.instanceMatrix&&(ce=L.instanceMatrix),ie==="instanceColor"&&L.instanceColor&&(ce=L.instanceColor)),K===void 0||K.attribute!==ce||ce&&K.data!==ce.data)return!0;Y++}return c.attributesNum!==Y||c.index!==q}function y(L,U,G,q){let W={},X=U.attributes,Y=0,j=G.getAttributes();for(let ie in j)if(j[ie].location>=0){let K=X[ie];K===void 0&&(ie==="instanceMatrix"&&L.instanceMatrix&&(K=L.instanceMatrix),ie==="instanceColor"&&L.instanceColor&&(K=L.instanceColor));let ce={};ce.attribute=K,K&&K.data&&(ce.data=K.data),W[ie]=ce,Y++}c.attributes=W,c.attributesNum=Y,c.index=q}function x(){let L=c.newAttributes;for(let U=0,G=L.length;U<G;U++)L[U]=0}function M(L){E(L,0)}function E(L,U){let G=c.newAttributes,q=c.enabledAttributes,W=c.attributeDivisors;G[L]=1,q[L]===0&&(s.enableVertexAttribArray(L),q[L]=1),W[L]!==U&&((n.isWebGL2?s:e.get("ANGLE_instanced_arrays"))[n.isWebGL2?"vertexAttribDivisor":"vertexAttribDivisorANGLE"](L,U),W[L]=U)}function T(){let L=c.newAttributes,U=c.enabledAttributes;for(let G=0,q=U.length;G<q;G++)U[G]!==L[G]&&(s.disableVertexAttribArray(G),U[G]=0)}function R(L,U,G,q,W,X,Y){Y===!0?s.vertexAttribIPointer(L,U,G,W,X):s.vertexAttribPointer(L,U,G,q,W,X)}function I(L,U,G,q){if(n.isWebGL2===!1&&(L.isInstancedMesh||q.isInstancedBufferGeometry)&&e.get("ANGLE_instanced_arrays")===null)return;x();let W=q.attributes,X=G.getAttributes(),Y=U.defaultAttributeValues;for(let j in X){let ie=X[j];if(ie.location>=0){let H=W[j];if(H===void 0&&(j==="instanceMatrix"&&L.instanceMatrix&&(H=L.instanceMatrix),j==="instanceColor"&&L.instanceColor&&(H=L.instanceColor)),H!==void 0){let K=H.normalized,ce=H.itemSize,ye=t.get(H);if(ye===void 0)continue;let xe=ye.buffer,De=ye.type,Fe=ye.bytesPerElement,Ee=n.isWebGL2===!0&&(De===s.INT||De===s.UNSIGNED_INT||H.gpuType===Vf);if(H.isInterleavedBufferAttribute){let Ke=H.data,O=Ke.stride,Jt=H.offset;if(Ke.isInstancedInterleavedBuffer){for(let be=0;be<ie.locationSize;be++)E(ie.location+be,Ke.meshPerAttribute);L.isInstancedMesh!==!0&&q._maxInstanceCount===void 0&&(q._maxInstanceCount=Ke.meshPerAttribute*Ke.count)}else for(let be=0;be<ie.locationSize;be++)M(ie.location+be);s.bindBuffer(s.ARRAY_BUFFER,xe);for(let be=0;be<ie.locationSize;be++)R(ie.location+be,ce/ie.locationSize,De,K,O*Fe,(Jt+ce/ie.locationSize*be)*Fe,Ee)}else{if(H.isInstancedBufferAttribute){for(let Ke=0;Ke<ie.locationSize;Ke++)E(ie.location+Ke,H.meshPerAttribute);L.isInstancedMesh!==!0&&q._maxInstanceCount===void 0&&(q._maxInstanceCount=H.meshPerAttribute*H.count)}else for(let Ke=0;Ke<ie.locationSize;Ke++)M(ie.location+Ke);s.bindBuffer(s.ARRAY_BUFFER,xe);for(let Ke=0;Ke<ie.locationSize;Ke++)R(ie.location+Ke,ce/ie.locationSize,De,K,ce*Fe,ce/ie.locationSize*Ke*Fe,Ee)}}else if(Y!==void 0){let K=Y[j];if(K!==void 0)switch(K.length){case 2:s.vertexAttrib2fv(ie.location,K);break;case 3:s.vertexAttrib3fv(ie.location,K);break;case 4:s.vertexAttrib4fv(ie.location,K);break;default:s.vertexAttrib1fv(ie.location,K)}}}}T()}function v(){V();for(let L in a){let U=a[L];for(let G in U){let q=U[G];for(let W in q)g(q[W].object),delete q[W];delete U[G]}delete a[L]}}function S(L){if(a[L.id]===void 0)return;let U=a[L.id];for(let G in U){let q=U[G];for(let W in q)g(q[W].object),delete q[W];delete U[G]}delete a[L.id]}function N(L){for(let U in a){let G=a[U];if(G[L.id]===void 0)continue;let q=G[L.id];for(let W in q)g(q[W].object),delete q[W];delete G[L.id]}}function V(){ee(),h=!0,c!==l&&(c=l,d(c.object))}function ee(){l.geometry=null,l.program=null,l.wireframe=!1}return{setup:u,reset:V,resetDefaultState:ee,dispose:v,releaseStatesOfGeometry:S,releaseStatesOfProgram:N,initAttributes:x,enableAttribute:M,disableUnusedAttributes:T}}function $_(s,e,t,n){let i=n.isWebGL2,r;function o(h){r=h}function a(h,u){s.drawArrays(r,h,u),t.update(u,r,1)}function l(h,u,f){if(f===0)return;let d,g;if(i)d=s,g="drawArraysInstanced";else if(d=e.get("ANGLE_instanced_arrays"),g="drawArraysInstancedANGLE",d===null){console.error("THREE.WebGLBufferRenderer: using THREE.InstancedBufferGeometry but hardware does not support extension ANGLE_instanced_arrays.");return}d[g](r,h,u,f),t.update(u,r,f)}function c(h,u,f){if(f===0)return;let d=e.get("WEBGL_multi_draw");if(d===null)for(let g=0;g<f;g++)this.render(h[g],u[g]);else{d.multiDrawArraysWEBGL(r,h,0,u,0,f);let g=0;for(let _=0;_<f;_++)g+=u[_];t.update(g,r,1)}}this.setMode=o,this.render=a,this.renderInstances=l,this.renderMultiDraw=c}function Z_(s,e,t){let n;function i(){if(n!==void 0)return n;if(e.has("EXT_texture_filter_anisotropic")===!0){let R=e.get("EXT_texture_filter_anisotropic");n=s.getParameter(R.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else n=0;return n}function r(R){if(R==="highp"){if(s.getShaderPrecisionFormat(s.VERTEX_SHADER,s.HIGH_FLOAT).precision>0&&s.getShaderPrecisionFormat(s.FRAGMENT_SHADER,s.HIGH_FLOAT).precision>0)return"highp";R="mediump"}return R==="mediump"&&s.getShaderPrecisionFormat(s.VERTEX_SHADER,s.MEDIUM_FLOAT).precision>0&&s.getShaderPrecisionFormat(s.FRAGMENT_SHADER,s.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let o=typeof WebGL2RenderingContext!="undefined"&&s.constructor.name==="WebGL2RenderingContext",a=t.precision!==void 0?t.precision:"highp",l=r(a);l!==a&&(console.warn("THREE.WebGLRenderer:",a,"not supported, using",l,"instead."),a=l);let c=o||e.has("WEBGL_draw_buffers"),h=t.logarithmicDepthBuffer===!0,u=s.getParameter(s.MAX_TEXTURE_IMAGE_UNITS),f=s.getParameter(s.MAX_VERTEX_TEXTURE_IMAGE_UNITS),d=s.getParameter(s.MAX_TEXTURE_SIZE),g=s.getParameter(s.MAX_CUBE_MAP_TEXTURE_SIZE),_=s.getParameter(s.MAX_VERTEX_ATTRIBS),m=s.getParameter(s.MAX_VERTEX_UNIFORM_VECTORS),p=s.getParameter(s.MAX_VARYING_VECTORS),y=s.getParameter(s.MAX_FRAGMENT_UNIFORM_VECTORS),x=f>0,M=o||e.has("OES_texture_float"),E=x&&M,T=o?s.getParameter(s.MAX_SAMPLES):0;return{isWebGL2:o,drawBuffers:c,getMaxAnisotropy:i,getMaxPrecision:r,precision:a,logarithmicDepthBuffer:h,maxTextures:u,maxVertexTextures:f,maxTextureSize:d,maxCubemapSize:g,maxAttributes:_,maxVertexUniforms:m,maxVaryings:p,maxFragmentUniforms:y,vertexTextures:x,floatFragmentTextures:M,floatVertexTextures:E,maxSamples:T}}function j_(s){let e=this,t=null,n=0,i=!1,r=!1,o=new ei,a=new We,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(u,f){let d=u.length!==0||f||n!==0||i;return i=f,n=u.length,d},this.beginShadows=function(){r=!0,h(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(u,f){t=h(u,f,0)},this.setState=function(u,f,d){let g=u.clippingPlanes,_=u.clipIntersection,m=u.clipShadows,p=s.get(u);if(!i||g===null||g.length===0||r&&!m)r?h(null):c();else{let y=r?0:n,x=y*4,M=p.clippingState||null;l.value=M,M=h(g,f,x,d);for(let E=0;E!==x;++E)M[E]=t[E];p.clippingState=M,this.numIntersection=_?this.numPlanes:0,this.numPlanes+=y}};function c(){l.value!==t&&(l.value=t,l.needsUpdate=n>0),e.numPlanes=n,e.numIntersection=0}function h(u,f,d,g){let _=u!==null?u.length:0,m=null;if(_!==0){if(m=l.value,g!==!0||m===null){let p=d+_*4,y=f.matrixWorldInverse;a.getNormalMatrix(y),(m===null||m.length<p)&&(m=new Float32Array(p));for(let x=0,M=d;x!==_;++x,M+=4)o.copy(u[x]).applyMatrix4(y,a),o.normal.toArray(m,M),m[M+3]=o.constant}l.value=m,l.needsUpdate=!0}return e.numPlanes=_,e.numIntersection=0,m}}function J_(s){let e=new WeakMap;function t(o,a){return a===kl?o.mapping=Fs:a===zl&&(o.mapping=Bs),o}function n(o){if(o&&o.isTexture){let a=o.mapping;if(a===kl||a===zl)if(e.has(o)){let l=e.get(o).texture;return t(l,o.mapping)}else{let l=o.image;if(l&&l.height>0){let c=new Yl(l.height/2);return c.fromEquirectangularTexture(s,o),e.set(o,c),o.addEventListener("dispose",i),t(c.texture,o.mapping)}else return null}}return o}function i(o){let a=o.target;a.removeEventListener("dispose",i);let l=e.get(a);l!==void 0&&(e.delete(a),l.dispose())}function r(){e=new WeakMap}return{get:n,dispose:r}}var bi=class extends Wo{constructor(e=-1,t=1,n=1,i=-1,r=.1,o=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=n,this.bottom=i,this.near=r,this.far=o,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,n,i,r,o){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=i,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,i=(this.top+this.bottom)/2,r=n-e,o=n+e,a=i+t,l=i-t;if(this.view!==null&&this.view.enabled){let c=(this.right-this.left)/this.view.fullWidth/this.zoom,h=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=c*this.view.offsetX,o=r+c*this.view.width,a-=h*this.view.offsetY,l=a-h*this.view.height}this.projectionMatrix.makeOrthographic(r,o,a,l,this.near,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}},Is=4,Zu=[.125,.215,.35,.446,.526,.582],Ki=20,El=new bi,ju=new fe,Al=null,Rl=0,Cl=0,qi=(1+Math.sqrt(5))/2,Ts=1/qi,Ju=[new C(1,1,1),new C(-1,1,1),new C(1,1,-1),new C(-1,1,-1),new C(0,qi,Ts),new C(0,qi,-Ts),new C(Ts,0,qi),new C(-Ts,0,qi),new C(qi,Ts,0),new C(-qi,Ts,0)],qo=class{constructor(e){this._renderer=e,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(e,t=0,n=.1,i=100){Al=this._renderer.getRenderTarget(),Rl=this._renderer.getActiveCubeFace(),Cl=this._renderer.getActiveMipmapLevel(),this._setSize(256);let r=this._allocateTargets();return r.depthBuffer=!0,this._sceneToCubeUV(e,n,i,r),t>0&&this._blur(r,0,0,t),this._applyPMREM(r),this._cleanup(r),r}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=tf(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=ef(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose()}_setSize(e){this._lodMax=Math.floor(Math.log2(e)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let e=0;e<this._lodPlanes.length;e++)this._lodPlanes[e].dispose()}_cleanup(e){this._renderer.setRenderTarget(Al,Rl,Cl),e.scissorTest=!1,xo(e,0,0,e.width,e.height)}_fromTexture(e,t){e.mapping===Fs||e.mapping===Bs?this._setSize(e.image.length===0?16:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4),Al=this._renderer.getRenderTarget(),Rl=this._renderer.getActiveCubeFace(),Cl=this._renderer.getActiveMipmapLevel();let n=t||this._allocateTargets();return this._textureToCubeUV(e,n),this._applyPMREM(n),this._cleanup(n),n}_allocateTargets(){let e=3*Math.max(this._cubeSize,112),t=4*this._cubeSize,n={magFilter:dt,minFilter:dt,generateMipmaps:!1,type:Ar,format:cn,colorSpace:Dt,depthBuffer:!1},i=Qu(e,t,n);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==e||this._pingPongRenderTarget.height!==t){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=Qu(e,t,n);let{_lodMax:r}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=Q_(r)),this._blurMaterial=ex(r,e,t)}return i}_compileMaterial(e){let t=new Xe(this._lodPlanes[0],e);this._renderer.compile(t,El)}_sceneToCubeUV(e,t,n,i){let a=new Lt(90,1,t,n),l=[1,-1,1,1,1,1],c=[1,1,1,-1,-1,-1],h=this._renderer,u=h.autoClear,f=h.toneMapping;h.getClearColor(ju),h.toneMapping=kn,h.autoClear=!1;let d=new Ct({name:"PMREM.Background",side:Yt,depthWrite:!1,depthTest:!1}),g=new Xe(new Cr,d),_=!1,m=e.background;m?m.isColor&&(d.color.copy(m),e.background=null,_=!0):(d.color.copy(ju),_=!0);for(let p=0;p<6;p++){let y=p%3;y===0?(a.up.set(0,l[p],0),a.lookAt(c[p],0,0)):y===1?(a.up.set(0,0,l[p]),a.lookAt(0,c[p],0)):(a.up.set(0,l[p],0),a.lookAt(0,0,c[p]));let x=this._cubeSize;xo(i,y*x,p>2?x:0,x,x),h.setRenderTarget(i),_&&h.render(g,a),h.render(e,a)}g.geometry.dispose(),g.material.dispose(),h.toneMapping=f,h.autoClear=u,e.background=m}_textureToCubeUV(e,t){let n=this._renderer,i=e.mapping===Fs||e.mapping===Bs;i?(this._cubemapMaterial===null&&(this._cubemapMaterial=tf()),this._cubemapMaterial.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=ef());let r=i?this._cubemapMaterial:this._equirectMaterial,o=new Xe(this._lodPlanes[0],r),a=r.uniforms;a.envMap.value=e;let l=this._cubeSize;xo(t,0,0,3*l,2*l),n.setRenderTarget(t),n.render(o,El)}_applyPMREM(e){let t=this._renderer,n=t.autoClear;t.autoClear=!1;for(let i=1;i<this._lodPlanes.length;i++){let r=Math.sqrt(this._sigmas[i]*this._sigmas[i]-this._sigmas[i-1]*this._sigmas[i-1]),o=Ju[(i-1)%Ju.length];this._blur(e,i-1,i,r,o)}t.autoClear=n}_blur(e,t,n,i,r){let o=this._pingPongRenderTarget;this._halfBlur(e,o,t,n,i,"latitudinal",r),this._halfBlur(o,e,n,n,i,"longitudinal",r)}_halfBlur(e,t,n,i,r,o,a){let l=this._renderer,c=this._blurMaterial;o!=="latitudinal"&&o!=="longitudinal"&&console.error("blur direction must be either latitudinal or longitudinal!");let h=3,u=new Xe(this._lodPlanes[i],c),f=c.uniforms,d=this._sizeLods[n]-1,g=isFinite(r)?Math.PI/(2*d):2*Math.PI/(2*Ki-1),_=r/g,m=isFinite(r)?1+Math.floor(h*_):Ki;m>Ki&&console.warn(`sigmaRadians, ${r}, is too large and will clip, as it requested ${m} samples when the maximum is set to ${Ki}`);let p=[],y=0;for(let R=0;R<Ki;++R){let I=R/_,v=Math.exp(-I*I/2);p.push(v),R===0?y+=v:R<m&&(y+=2*v)}for(let R=0;R<p.length;R++)p[R]=p[R]/y;f.envMap.value=e.texture,f.samples.value=m,f.weights.value=p,f.latitudinal.value=o==="latitudinal",a&&(f.poleAxis.value=a);let{_lodMax:x}=this;f.dTheta.value=g,f.mipInt.value=x-n;let M=this._sizeLods[i],E=3*M*(i>x-Is?i-x+Is:0),T=4*(this._cubeSize-M);xo(t,E,T,3*M,2*M),l.setRenderTarget(t),l.render(u,El)}};function Q_(s){let e=[],t=[],n=[],i=s,r=s-Is+1+Zu.length;for(let o=0;o<r;o++){let a=Math.pow(2,i);t.push(a);let l=1/a;o>s-Is?l=Zu[o-s+Is-1]:o===0&&(l=0),n.push(l);let c=1/(a-2),h=-c,u=1+c,f=[h,h,u,h,u,u,h,h,u,u,h,u],d=6,g=6,_=3,m=2,p=1,y=new Float32Array(_*g*d),x=new Float32Array(m*g*d),M=new Float32Array(p*g*d);for(let T=0;T<d;T++){let R=T%3*2/3-1,I=T>2?0:-1,v=[R,I,0,R+2/3,I,0,R+2/3,I+1,0,R,I,0,R+2/3,I+1,0,R,I+1,0];y.set(v,_*g*T),x.set(f,m*g*T);let S=[T,T,T,T,T,T];M.set(S,p*g*T)}let E=new xt;E.setAttribute("position",new $e(y,_)),E.setAttribute("uv",new $e(x,m)),E.setAttribute("faceIndex",new $e(M,p)),e.push(E),i>Is&&i--}return{lodPlanes:e,sizeLods:t,sigmas:n}}function Qu(s,e,t){let n=new Dn(s,e,t);return n.texture.mapping=ca,n.texture.name="PMREM.cubeUv",n.scissorTest=!0,n}function xo(s,e,t,n,i){s.viewport.set(e,t,n,i),s.scissor.set(e,t,n,i)}function ex(s,e,t){let n=new Float32Array(Ki),i=new C(0,1,0);return new Et({name:"SphericalGaussianBlur",defines:{n:Ki,CUBEUV_TEXEL_WIDTH:1/e,CUBEUV_TEXEL_HEIGHT:1/t,CUBEUV_MAX_MIP:`${s}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:n},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:i}},vertexShader:Cc(),fragmentShader:`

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
		`,blending:vi,depthTest:!1,depthWrite:!1})}function ef(){return new Et({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:Cc(),fragmentShader:`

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
		`,blending:vi,depthTest:!1,depthWrite:!1})}function tf(){return new Et({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:Cc(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:vi,depthTest:!1,depthWrite:!1})}function Cc(){return`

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
	`}function tx(s){let e=new WeakMap,t=null;function n(a){if(a&&a.isTexture){let l=a.mapping,c=l===kl||l===zl,h=l===Fs||l===Bs;if(c||h)if(a.isRenderTargetTexture&&a.needsPMREMUpdate===!0){a.needsPMREMUpdate=!1;let u=e.get(a);return t===null&&(t=new qo(s)),u=c?t.fromEquirectangular(a,u):t.fromCubemap(a,u),e.set(a,u),u.texture}else{if(e.has(a))return e.get(a).texture;{let u=a.image;if(c&&u&&u.height>0||h&&u&&i(u)){t===null&&(t=new qo(s));let f=c?t.fromEquirectangular(a):t.fromCubemap(a);return e.set(a,f),a.addEventListener("dispose",r),f.texture}else return null}}}return a}function i(a){let l=0,c=6;for(let h=0;h<c;h++)a[h]!==void 0&&l++;return l===c}function r(a){let l=a.target;l.removeEventListener("dispose",r);let c=e.get(l);c!==void 0&&(e.delete(l),c.dispose())}function o(){e=new WeakMap,t!==null&&(t.dispose(),t=null)}return{get:n,dispose:o}}function nx(s){let e={};function t(n){if(e[n]!==void 0)return e[n];let i;switch(n){case"WEBGL_depth_texture":i=s.getExtension("WEBGL_depth_texture")||s.getExtension("MOZ_WEBGL_depth_texture")||s.getExtension("WEBKIT_WEBGL_depth_texture");break;case"EXT_texture_filter_anisotropic":i=s.getExtension("EXT_texture_filter_anisotropic")||s.getExtension("MOZ_EXT_texture_filter_anisotropic")||s.getExtension("WEBKIT_EXT_texture_filter_anisotropic");break;case"WEBGL_compressed_texture_s3tc":i=s.getExtension("WEBGL_compressed_texture_s3tc")||s.getExtension("MOZ_WEBGL_compressed_texture_s3tc")||s.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");break;case"WEBGL_compressed_texture_pvrtc":i=s.getExtension("WEBGL_compressed_texture_pvrtc")||s.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");break;default:i=s.getExtension(n)}return e[n]=i,i}return{has:function(n){return t(n)!==null},init:function(n){n.isWebGL2?(t("EXT_color_buffer_float"),t("WEBGL_clip_cull_distance")):(t("WEBGL_depth_texture"),t("OES_texture_float"),t("OES_texture_half_float"),t("OES_texture_half_float_linear"),t("OES_standard_derivatives"),t("OES_element_index_uint"),t("OES_vertex_array_object"),t("ANGLE_instanced_arrays")),t("OES_texture_float_linear"),t("EXT_color_buffer_half_float"),t("WEBGL_multisampled_render_to_texture")},get:function(n){let i=t(n);return i===null&&console.warn("THREE.WebGLRenderer: "+n+" extension not supported."),i}}}function ix(s,e,t,n){let i={},r=new WeakMap;function o(u){let f=u.target;f.index!==null&&e.remove(f.index);for(let g in f.attributes)e.remove(f.attributes[g]);for(let g in f.morphAttributes){let _=f.morphAttributes[g];for(let m=0,p=_.length;m<p;m++)e.remove(_[m])}f.removeEventListener("dispose",o),delete i[f.id];let d=r.get(f);d&&(e.remove(d),r.delete(f)),n.releaseStatesOfGeometry(f),f.isInstancedBufferGeometry===!0&&delete f._maxInstanceCount,t.memory.geometries--}function a(u,f){return i[f.id]===!0||(f.addEventListener("dispose",o),i[f.id]=!0,t.memory.geometries++),f}function l(u){let f=u.attributes;for(let g in f)e.update(f[g],s.ARRAY_BUFFER);let d=u.morphAttributes;for(let g in d){let _=d[g];for(let m=0,p=_.length;m<p;m++)e.update(_[m],s.ARRAY_BUFFER)}}function c(u){let f=[],d=u.index,g=u.attributes.position,_=0;if(d!==null){let y=d.array;_=d.version;for(let x=0,M=y.length;x<M;x+=3){let E=y[x+0],T=y[x+1],R=y[x+2];f.push(E,T,T,R,R,E)}}else if(g!==void 0){let y=g.array;_=g.version;for(let x=0,M=y.length/3-1;x<M;x+=3){let E=x+0,T=x+1,R=x+2;f.push(E,T,T,R,R,E)}}else return;let m=new(Qf(f)?Go:Vo)(f,1);m.version=_;let p=r.get(u);p&&e.remove(p),r.set(u,m)}function h(u){let f=r.get(u);if(f){let d=u.index;d!==null&&f.version<d.version&&c(u)}else c(u);return r.get(u)}return{get:a,update:l,getWireframeAttribute:h}}function sx(s,e,t,n){let i=n.isWebGL2,r;function o(d){r=d}let a,l;function c(d){a=d.type,l=d.bytesPerElement}function h(d,g){s.drawElements(r,g,a,d*l),t.update(g,r,1)}function u(d,g,_){if(_===0)return;let m,p;if(i)m=s,p="drawElementsInstanced";else if(m=e.get("ANGLE_instanced_arrays"),p="drawElementsInstancedANGLE",m===null){console.error("THREE.WebGLIndexedBufferRenderer: using THREE.InstancedBufferGeometry but hardware does not support extension ANGLE_instanced_arrays.");return}m[p](r,g,a,d*l,_),t.update(g,r,_)}function f(d,g,_){if(_===0)return;let m=e.get("WEBGL_multi_draw");if(m===null)for(let p=0;p<_;p++)this.render(d[p]/l,g[p]);else{m.multiDrawElementsWEBGL(r,g,0,a,d,0,_);let p=0;for(let y=0;y<_;y++)p+=g[y];t.update(p,r,1)}}this.setMode=o,this.setIndex=c,this.render=h,this.renderInstances=u,this.renderMultiDraw=f}function rx(s){let e={geometries:0,textures:0},t={frame:0,calls:0,triangles:0,points:0,lines:0};function n(r,o,a){switch(t.calls++,o){case s.TRIANGLES:t.triangles+=a*(r/3);break;case s.LINES:t.lines+=a*(r/2);break;case s.LINE_STRIP:t.lines+=a*(r-1);break;case s.LINE_LOOP:t.lines+=a*r;break;case s.POINTS:t.points+=a*r;break;default:console.error("THREE.WebGLInfo: Unknown draw mode:",o);break}}function i(){t.calls=0,t.triangles=0,t.points=0,t.lines=0}return{memory:e,render:t,programs:null,autoReset:!0,reset:i,update:n}}function ox(s,e){return s[0]-e[0]}function ax(s,e){return Math.abs(e[1])-Math.abs(s[1])}function lx(s,e,t){let n={},i=new Float32Array(8),r=new WeakMap,o=new ot,a=[];for(let c=0;c<8;c++)a[c]=[c,0];function l(c,h,u){let f=c.morphTargetInfluences;if(e.isWebGL2===!0){let d=h.morphAttributes.position||h.morphAttributes.normal||h.morphAttributes.color,g=d!==void 0?d.length:0,_=r.get(h);if(_===void 0||_.count!==g){let L=function(){V.dispose(),r.delete(h),h.removeEventListener("dispose",L)};_!==void 0&&_.texture.dispose();let y=h.morphAttributes.position!==void 0,x=h.morphAttributes.normal!==void 0,M=h.morphAttributes.color!==void 0,E=h.morphAttributes.position||[],T=h.morphAttributes.normal||[],R=h.morphAttributes.color||[],I=0;y===!0&&(I=1),x===!0&&(I=2),M===!0&&(I=3);let v=h.attributes.position.count*I,S=1;v>e.maxTextureSize&&(S=Math.ceil(v/e.maxTextureSize),v=e.maxTextureSize);let N=new Float32Array(v*S*4*g),V=new ko(N,v,S,g);V.type=ti,V.needsUpdate=!0;let ee=I*4;for(let U=0;U<g;U++){let G=E[U],q=T[U],W=R[U],X=v*S*4*U;for(let Y=0;Y<G.count;Y++){let j=Y*ee;y===!0&&(o.fromBufferAttribute(G,Y),N[X+j+0]=o.x,N[X+j+1]=o.y,N[X+j+2]=o.z,N[X+j+3]=0),x===!0&&(o.fromBufferAttribute(q,Y),N[X+j+4]=o.x,N[X+j+5]=o.y,N[X+j+6]=o.z,N[X+j+7]=0),M===!0&&(o.fromBufferAttribute(W,Y),N[X+j+8]=o.x,N[X+j+9]=o.y,N[X+j+10]=o.z,N[X+j+11]=W.itemSize===4?o.w:1)}}_={count:g,texture:V,size:new ve(v,S)},r.set(h,_),h.addEventListener("dispose",L)}let m=0;for(let y=0;y<f.length;y++)m+=f[y];let p=h.morphTargetsRelative?1:1-m;u.getUniforms().setValue(s,"morphTargetBaseInfluence",p),u.getUniforms().setValue(s,"morphTargetInfluences",f),u.getUniforms().setValue(s,"morphTargetsTexture",_.texture,t),u.getUniforms().setValue(s,"morphTargetsTextureSize",_.size)}else{let d=f===void 0?0:f.length,g=n[h.id];if(g===void 0||g.length!==d){g=[];for(let x=0;x<d;x++)g[x]=[x,0];n[h.id]=g}for(let x=0;x<d;x++){let M=g[x];M[0]=x,M[1]=f[x]}g.sort(ax);for(let x=0;x<8;x++)x<d&&g[x][1]?(a[x][0]=g[x][0],a[x][1]=g[x][1]):(a[x][0]=Number.MAX_SAFE_INTEGER,a[x][1]=0);a.sort(ox);let _=h.morphAttributes.position,m=h.morphAttributes.normal,p=0;for(let x=0;x<8;x++){let M=a[x],E=M[0],T=M[1];E!==Number.MAX_SAFE_INTEGER&&T?(_&&h.getAttribute("morphTarget"+x)!==_[E]&&h.setAttribute("morphTarget"+x,_[E]),m&&h.getAttribute("morphNormal"+x)!==m[E]&&h.setAttribute("morphNormal"+x,m[E]),i[x]=T,p+=T):(_&&h.hasAttribute("morphTarget"+x)===!0&&h.deleteAttribute("morphTarget"+x),m&&h.hasAttribute("morphNormal"+x)===!0&&h.deleteAttribute("morphNormal"+x),i[x]=0)}let y=h.morphTargetsRelative?1:1-p;u.getUniforms().setValue(s,"morphTargetBaseInfluence",y),u.getUniforms().setValue(s,"morphTargetInfluences",i)}}return{update:l}}function cx(s,e,t,n){let i=new WeakMap;function r(l){let c=n.render.frame,h=l.geometry,u=e.get(l,h);if(i.get(u)!==c&&(e.update(u),i.set(u,c)),l.isInstancedMesh&&(l.hasEventListener("dispose",a)===!1&&l.addEventListener("dispose",a),i.get(l)!==c&&(t.update(l.instanceMatrix,s.ARRAY_BUFFER),l.instanceColor!==null&&t.update(l.instanceColor,s.ARRAY_BUFFER),i.set(l,c))),l.isSkinnedMesh){let f=l.skeleton;i.get(f)!==c&&(f.update(),i.set(f,c))}return u}function o(){i=new WeakMap}function a(l){let c=l.target;c.removeEventListener("dispose",a),t.remove(c.instanceMatrix),c.instanceColor!==null&&t.remove(c.instanceColor)}return{update:r,dispose:o}}var Yo=class extends Nt{constructor(e,t,n,i,r,o,a,l,c,h){if(h=h!==void 0?h:Ji,h!==Ji&&h!==ks)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");n===void 0&&h===Ji&&(n=xi),n===void 0&&h===ks&&(n=ji),super(null,i,r,o,a,l,h,n,c),this.isDepthTexture=!0,this.image={width:e,height:t},this.magFilter=a!==void 0?a:Je,this.minFilter=l!==void 0?l:Je,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.compareFunction=e.compareFunction,this}toJSON(e){let t=super.toJSON(e);return this.compareFunction!==null&&(t.compareFunction=this.compareFunction),t}},id=new Nt,sd=new Yo(1,1);sd.compareFunction=jf;var rd=new ko,od=new Xl,ad=new Xo,nf=[],sf=[],rf=new Float32Array(16),of=new Float32Array(9),af=new Float32Array(4);function Js(s,e,t){let n=s[0];if(n<=0||n>0)return s;let i=e*t,r=nf[i];if(r===void 0&&(r=new Float32Array(i),nf[i]=r),e!==0){n.toArray(r,0);for(let o=1,a=0;o!==e;++o)a+=t,s[o].toArray(r,a)}return r}function Ut(s,e){if(s.length!==e.length)return!1;for(let t=0,n=s.length;t<n;t++)if(s[t]!==e[t])return!1;return!0}function Ot(s,e){for(let t=0,n=e.length;t<n;t++)s[t]=e[t]}function fa(s,e){let t=sf[e];t===void 0&&(t=new Int32Array(e),sf[e]=t);for(let n=0;n!==e;++n)t[n]=s.allocateTextureUnit();return t}function hx(s,e){let t=this.cache;t[0]!==e&&(s.uniform1f(this.addr,e),t[0]=e)}function ux(s,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(s.uniform2f(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Ut(t,e))return;s.uniform2fv(this.addr,e),Ot(t,e)}}function fx(s,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(s.uniform3f(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else if(e.r!==void 0)(t[0]!==e.r||t[1]!==e.g||t[2]!==e.b)&&(s.uniform3f(this.addr,e.r,e.g,e.b),t[0]=e.r,t[1]=e.g,t[2]=e.b);else{if(Ut(t,e))return;s.uniform3fv(this.addr,e),Ot(t,e)}}function dx(s,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(s.uniform4f(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Ut(t,e))return;s.uniform4fv(this.addr,e),Ot(t,e)}}function px(s,e){let t=this.cache,n=e.elements;if(n===void 0){if(Ut(t,e))return;s.uniformMatrix2fv(this.addr,!1,e),Ot(t,e)}else{if(Ut(t,n))return;af.set(n),s.uniformMatrix2fv(this.addr,!1,af),Ot(t,n)}}function mx(s,e){let t=this.cache,n=e.elements;if(n===void 0){if(Ut(t,e))return;s.uniformMatrix3fv(this.addr,!1,e),Ot(t,e)}else{if(Ut(t,n))return;of.set(n),s.uniformMatrix3fv(this.addr,!1,of),Ot(t,n)}}function gx(s,e){let t=this.cache,n=e.elements;if(n===void 0){if(Ut(t,e))return;s.uniformMatrix4fv(this.addr,!1,e),Ot(t,e)}else{if(Ut(t,n))return;rf.set(n),s.uniformMatrix4fv(this.addr,!1,rf),Ot(t,n)}}function _x(s,e){let t=this.cache;t[0]!==e&&(s.uniform1i(this.addr,e),t[0]=e)}function xx(s,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(s.uniform2i(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Ut(t,e))return;s.uniform2iv(this.addr,e),Ot(t,e)}}function yx(s,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(s.uniform3i(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(Ut(t,e))return;s.uniform3iv(this.addr,e),Ot(t,e)}}function vx(s,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(s.uniform4i(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Ut(t,e))return;s.uniform4iv(this.addr,e),Ot(t,e)}}function Mx(s,e){let t=this.cache;t[0]!==e&&(s.uniform1ui(this.addr,e),t[0]=e)}function bx(s,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(s.uniform2ui(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Ut(t,e))return;s.uniform2uiv(this.addr,e),Ot(t,e)}}function Sx(s,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(s.uniform3ui(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(Ut(t,e))return;s.uniform3uiv(this.addr,e),Ot(t,e)}}function Tx(s,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(s.uniform4ui(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Ut(t,e))return;s.uniform4uiv(this.addr,e),Ot(t,e)}}function Ex(s,e,t){let n=this.cache,i=t.allocateTextureUnit();n[0]!==i&&(s.uniform1i(this.addr,i),n[0]=i);let r=this.type===s.SAMPLER_2D_SHADOW?sd:id;t.setTexture2D(e||r,i)}function Ax(s,e,t){let n=this.cache,i=t.allocateTextureUnit();n[0]!==i&&(s.uniform1i(this.addr,i),n[0]=i),t.setTexture3D(e||od,i)}function Rx(s,e,t){let n=this.cache,i=t.allocateTextureUnit();n[0]!==i&&(s.uniform1i(this.addr,i),n[0]=i),t.setTextureCube(e||ad,i)}function Cx(s,e,t){let n=this.cache,i=t.allocateTextureUnit();n[0]!==i&&(s.uniform1i(this.addr,i),n[0]=i),t.setTexture2DArray(e||rd,i)}function Px(s){switch(s){case 5126:return hx;case 35664:return ux;case 35665:return fx;case 35666:return dx;case 35674:return px;case 35675:return mx;case 35676:return gx;case 5124:case 35670:return _x;case 35667:case 35671:return xx;case 35668:case 35672:return yx;case 35669:case 35673:return vx;case 5125:return Mx;case 36294:return bx;case 36295:return Sx;case 36296:return Tx;case 35678:case 36198:case 36298:case 36306:case 35682:return Ex;case 35679:case 36299:case 36307:return Ax;case 35680:case 36300:case 36308:case 36293:return Rx;case 36289:case 36303:case 36311:case 36292:return Cx}}function Lx(s,e){s.uniform1fv(this.addr,e)}function Ix(s,e){let t=Js(e,this.size,2);s.uniform2fv(this.addr,t)}function Dx(s,e){let t=Js(e,this.size,3);s.uniform3fv(this.addr,t)}function Nx(s,e){let t=Js(e,this.size,4);s.uniform4fv(this.addr,t)}function Ux(s,e){let t=Js(e,this.size,4);s.uniformMatrix2fv(this.addr,!1,t)}function Ox(s,e){let t=Js(e,this.size,9);s.uniformMatrix3fv(this.addr,!1,t)}function Fx(s,e){let t=Js(e,this.size,16);s.uniformMatrix4fv(this.addr,!1,t)}function Bx(s,e){s.uniform1iv(this.addr,e)}function kx(s,e){s.uniform2iv(this.addr,e)}function zx(s,e){s.uniform3iv(this.addr,e)}function Hx(s,e){s.uniform4iv(this.addr,e)}function Vx(s,e){s.uniform1uiv(this.addr,e)}function Gx(s,e){s.uniform2uiv(this.addr,e)}function Wx(s,e){s.uniform3uiv(this.addr,e)}function Xx(s,e){s.uniform4uiv(this.addr,e)}function qx(s,e,t){let n=this.cache,i=e.length,r=fa(t,i);Ut(n,r)||(s.uniform1iv(this.addr,r),Ot(n,r));for(let o=0;o!==i;++o)t.setTexture2D(e[o]||id,r[o])}function Yx(s,e,t){let n=this.cache,i=e.length,r=fa(t,i);Ut(n,r)||(s.uniform1iv(this.addr,r),Ot(n,r));for(let o=0;o!==i;++o)t.setTexture3D(e[o]||od,r[o])}function Kx(s,e,t){let n=this.cache,i=e.length,r=fa(t,i);Ut(n,r)||(s.uniform1iv(this.addr,r),Ot(n,r));for(let o=0;o!==i;++o)t.setTextureCube(e[o]||ad,r[o])}function $x(s,e,t){let n=this.cache,i=e.length,r=fa(t,i);Ut(n,r)||(s.uniform1iv(this.addr,r),Ot(n,r));for(let o=0;o!==i;++o)t.setTexture2DArray(e[o]||rd,r[o])}function Zx(s){switch(s){case 5126:return Lx;case 35664:return Ix;case 35665:return Dx;case 35666:return Nx;case 35674:return Ux;case 35675:return Ox;case 35676:return Fx;case 5124:case 35670:return Bx;case 35667:case 35671:return kx;case 35668:case 35672:return zx;case 35669:case 35673:return Hx;case 5125:return Vx;case 36294:return Gx;case 36295:return Wx;case 36296:return Xx;case 35678:case 36198:case 36298:case 36306:case 35682:return qx;case 35679:case 36299:case 36307:return Yx;case 35680:case 36300:case 36308:case 36293:return Kx;case 36289:case 36303:case 36311:case 36292:return $x}}var Kl=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.setValue=Px(t.type)}},$l=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=Zx(t.type)}},Zl=class{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,n){let i=this.seq;for(let r=0,o=i.length;r!==o;++r){let a=i[r];a.setValue(e,t[a.id],n)}}},Pl=/(\w+)(\])?(\[|\.)?/g;function lf(s,e){s.seq.push(e),s.map[e.id]=e}function jx(s,e,t){let n=s.name,i=n.length;for(Pl.lastIndex=0;;){let r=Pl.exec(n),o=Pl.lastIndex,a=r[1],l=r[2]==="]",c=r[3];if(l&&(a=a|0),c===void 0||c==="["&&o+2===i){lf(t,c===void 0?new Kl(a,s,e):new $l(a,s,e));break}else{let u=t.map[a];u===void 0&&(u=new Zl(a),lf(t,u)),t=u}}}var Os=class{constructor(e,t){this.seq=[],this.map={};let n=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let i=0;i<n;++i){let r=e.getActiveUniform(t,i),o=e.getUniformLocation(t,r.name);jx(r,o,this)}}setValue(e,t,n,i){let r=this.map[t];r!==void 0&&r.setValue(e,n,i)}setOptional(e,t,n){let i=t[n];i!==void 0&&this.setValue(e,n,i)}static upload(e,t,n,i){for(let r=0,o=t.length;r!==o;++r){let a=t[r],l=n[a.id];l.needsUpdate!==!1&&a.setValue(e,l.value,i)}}static seqWithValue(e,t){let n=[];for(let i=0,r=e.length;i!==r;++i){let o=e[i];o.id in t&&n.push(o)}return n}};function cf(s,e,t){let n=s.createShader(e);return s.shaderSource(n,t),s.compileShader(n),n}var Jx=37297,Qx=0;function ey(s,e){let t=s.split(`
`),n=[],i=Math.max(e-6,0),r=Math.min(e+6,t.length);for(let o=i;o<r;o++){let a=o+1;n.push(`${a===e?">":" "} ${a}: ${t[o]}`)}return n.join(`
`)}function ty(s){let e=Ze.getPrimaries(Ze.workingColorSpace),t=Ze.getPrimaries(s),n;switch(e===t?n="":e===No&&t===Do?n="LinearDisplayP3ToLinearSRGB":e===Do&&t===No&&(n="LinearSRGBToLinearDisplayP3"),s){case Dt:case ua:return[n,"LinearTransferOETF"];case rt:case Ac:return[n,"sRGBTransferOETF"];default:return console.warn("THREE.WebGLProgram: Unsupported color space:",s),[n,"LinearTransferOETF"]}}function hf(s,e,t){let n=s.getShaderParameter(e,s.COMPILE_STATUS),i=s.getShaderInfoLog(e).trim();if(n&&i==="")return"";let r=/ERROR: 0:(\d+)/.exec(i);if(r){let o=parseInt(r[1]);return t.toUpperCase()+`

`+i+`

`+ey(s.getShaderSource(e),o)}else return i}function ny(s,e){let t=ty(e);return`vec4 ${s}( vec4 value ) { return ${t[0]}( ${t[1]}( value ) ); }`}function iy(s,e){let t;switch(e){case om:t="Linear";break;case am:t="Reinhard";break;case lm:t="OptimizedCineon";break;case cm:t="ACESFilmic";break;case um:t="AgX";break;case hm:t="Custom";break;default:console.warn("THREE.WebGLProgram: Unsupported toneMapping:",e),t="Linear"}return"vec3 "+s+"( vec3 color ) { return "+t+"ToneMapping( color ); }"}function sy(s){return[s.extensionDerivatives||s.envMapCubeUVHeight||s.bumpMap||s.normalMapTangentSpace||s.clearcoatNormalMap||s.flatShading||s.shaderID==="physical"?"#extension GL_OES_standard_derivatives : enable":"",(s.extensionFragDepth||s.logarithmicDepthBuffer)&&s.rendererExtensionFragDepth?"#extension GL_EXT_frag_depth : enable":"",s.extensionDrawBuffers&&s.rendererExtensionDrawBuffers?"#extension GL_EXT_draw_buffers : require":"",(s.extensionShaderTextureLOD||s.envMap||s.transmission)&&s.rendererExtensionShaderTextureLod?"#extension GL_EXT_shader_texture_lod : enable":""].filter(Ds).join(`
`)}function ry(s){return[s.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":""].filter(Ds).join(`
`)}function oy(s){let e=[];for(let t in s){let n=s[t];n!==!1&&e.push("#define "+t+" "+n)}return e.join(`
`)}function ay(s,e){let t={},n=s.getProgramParameter(e,s.ACTIVE_ATTRIBUTES);for(let i=0;i<n;i++){let r=s.getActiveAttrib(e,i),o=r.name,a=1;r.type===s.FLOAT_MAT2&&(a=2),r.type===s.FLOAT_MAT3&&(a=3),r.type===s.FLOAT_MAT4&&(a=4),t[o]={type:r.type,location:s.getAttribLocation(e,o),locationSize:a}}return t}function Ds(s){return s!==""}function uf(s,e){let t=e.numSpotLightShadows+e.numSpotLightMaps-e.numSpotLightShadowsWithMaps;return s.replace(/NUM_DIR_LIGHTS/g,e.numDirLights).replace(/NUM_SPOT_LIGHTS/g,e.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,e.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,t).replace(/NUM_RECT_AREA_LIGHTS/g,e.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,e.numPointLights).replace(/NUM_HEMI_LIGHTS/g,e.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,e.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,e.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,e.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,e.numPointLightShadows)}function ff(s,e){return s.replace(/NUM_CLIPPING_PLANES/g,e.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,e.numClippingPlanes-e.numClipIntersection)}var ly=/^[ \t]*#include +<([\w\d./]+)>/gm;function jl(s){return s.replace(ly,hy)}var cy=new Map([["encodings_fragment","colorspace_fragment"],["encodings_pars_fragment","colorspace_pars_fragment"],["output_fragment","opaque_fragment"]]);function hy(s,e){let t=Ie[e];if(t===void 0){let n=cy.get(e);if(n!==void 0)t=Ie[n],console.warn('THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',e,n);else throw new Error("Can not resolve #include <"+e+">")}return jl(t)}var uy=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function df(s){return s.replace(uy,fy)}function fy(s,e,t,n){let i="";for(let r=parseInt(e);r<parseInt(t);r++)i+=n.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return i}function pf(s){let e="precision "+s.precision+` float;
precision `+s.precision+" int;";return s.precision==="highp"?e+=`
#define HIGH_PRECISION`:s.precision==="mediump"?e+=`
#define MEDIUM_PRECISION`:s.precision==="lowp"&&(e+=`
#define LOW_PRECISION`),e}function dy(s){let e="SHADOWMAP_TYPE_BASIC";return s.shadowMapType===zf?e="SHADOWMAP_TYPE_PCF":s.shadowMapType===Np?e="SHADOWMAP_TYPE_PCF_SOFT":s.shadowMapType===Qn&&(e="SHADOWMAP_TYPE_VSM"),e}function py(s){let e="ENVMAP_TYPE_CUBE";if(s.envMap)switch(s.envMapMode){case Fs:case Bs:e="ENVMAP_TYPE_CUBE";break;case ca:e="ENVMAP_TYPE_CUBE_UV";break}return e}function my(s){let e="ENVMAP_MODE_REFLECTION";if(s.envMap)switch(s.envMapMode){case Bs:e="ENVMAP_MODE_REFRACTION";break}return e}function gy(s){let e="ENVMAP_BLENDING_NONE";if(s.envMap)switch(s.combine){case yc:e="ENVMAP_BLENDING_MULTIPLY";break;case sm:e="ENVMAP_BLENDING_MIX";break;case rm:e="ENVMAP_BLENDING_ADD";break}return e}function _y(s){let e=s.envMapCubeUVHeight;if(e===null)return null;let t=Math.log2(e)-2,n=1/e;return{texelWidth:1/(3*Math.max(Math.pow(2,t),7*16)),texelHeight:n,maxMip:t}}function xy(s,e,t,n){let i=s.getContext(),r=t.defines,o=t.vertexShader,a=t.fragmentShader,l=dy(t),c=py(t),h=my(t),u=gy(t),f=_y(t),d=t.isWebGL2?"":sy(t),g=ry(t),_=oy(r),m=i.createProgram(),p,y,x=t.glslVersion?"#version "+t.glslVersion+`
`:"";t.isRawShaderMaterial?(p=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,_].filter(Ds).join(`
`),p.length>0&&(p+=`
`),y=[d,"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,_].filter(Ds).join(`
`),y.length>0&&(y+=`
`)):(p=[pf(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,_,t.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",t.batching?"#define USE_BATCHING":"",t.instancing?"#define USE_INSTANCING":"",t.instancingColor?"#define USE_INSTANCING_COLOR":"",t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.map?"#define USE_MAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+h:"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.displacementMap?"#define USE_DISPLACEMENTMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.mapUv?"#define MAP_UV "+t.mapUv:"",t.alphaMapUv?"#define ALPHAMAP_UV "+t.alphaMapUv:"",t.lightMapUv?"#define LIGHTMAP_UV "+t.lightMapUv:"",t.aoMapUv?"#define AOMAP_UV "+t.aoMapUv:"",t.emissiveMapUv?"#define EMISSIVEMAP_UV "+t.emissiveMapUv:"",t.bumpMapUv?"#define BUMPMAP_UV "+t.bumpMapUv:"",t.normalMapUv?"#define NORMALMAP_UV "+t.normalMapUv:"",t.displacementMapUv?"#define DISPLACEMENTMAP_UV "+t.displacementMapUv:"",t.metalnessMapUv?"#define METALNESSMAP_UV "+t.metalnessMapUv:"",t.roughnessMapUv?"#define ROUGHNESSMAP_UV "+t.roughnessMapUv:"",t.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+t.anisotropyMapUv:"",t.clearcoatMapUv?"#define CLEARCOATMAP_UV "+t.clearcoatMapUv:"",t.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+t.clearcoatNormalMapUv:"",t.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+t.clearcoatRoughnessMapUv:"",t.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+t.iridescenceMapUv:"",t.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+t.iridescenceThicknessMapUv:"",t.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+t.sheenColorMapUv:"",t.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+t.sheenRoughnessMapUv:"",t.specularMapUv?"#define SPECULARMAP_UV "+t.specularMapUv:"",t.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+t.specularColorMapUv:"",t.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+t.specularIntensityMapUv:"",t.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+t.transmissionMapUv:"",t.thicknessMapUv?"#define THICKNESSMAP_UV "+t.thicknessMapUv:"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.flatShading?"#define FLAT_SHADED":"",t.skinning?"#define USE_SKINNING":"",t.morphTargets?"#define USE_MORPHTARGETS":"",t.morphNormals&&t.flatShading===!1?"#define USE_MORPHNORMALS":"",t.morphColors&&t.isWebGL2?"#define USE_MORPHCOLORS":"",t.morphTargetsCount>0&&t.isWebGL2?"#define MORPHTARGETS_TEXTURE":"",t.morphTargetsCount>0&&t.isWebGL2?"#define MORPHTARGETS_TEXTURE_STRIDE "+t.morphTextureStride:"",t.morphTargetsCount>0&&t.isWebGL2?"#define MORPHTARGETS_COUNT "+t.morphTargetsCount:"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+l:"",t.sizeAttenuation?"#define USE_SIZEATTENUATION":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.useLegacyLights?"#define LEGACY_LIGHTS":"",t.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",t.logarithmicDepthBuffer&&t.rendererExtensionFragDepth?"#define USE_LOGDEPTHBUF_EXT":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#if ( defined( USE_MORPHTARGETS ) && ! defined( MORPHTARGETS_TEXTURE ) )","	attribute vec3 morphTarget0;","	attribute vec3 morphTarget1;","	attribute vec3 morphTarget2;","	attribute vec3 morphTarget3;","	#ifdef USE_MORPHNORMALS","		attribute vec3 morphNormal0;","		attribute vec3 morphNormal1;","		attribute vec3 morphNormal2;","		attribute vec3 morphNormal3;","	#else","		attribute vec3 morphTarget4;","		attribute vec3 morphTarget5;","		attribute vec3 morphTarget6;","		attribute vec3 morphTarget7;","	#endif","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(Ds).join(`
`),y=[d,pf(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,_,t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.map?"#define USE_MAP":"",t.matcap?"#define USE_MATCAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+c:"",t.envMap?"#define "+h:"",t.envMap?"#define "+u:"",f?"#define CUBEUV_TEXEL_WIDTH "+f.texelWidth:"",f?"#define CUBEUV_TEXEL_HEIGHT "+f.texelHeight:"",f?"#define CUBEUV_MAX_MIP "+f.maxMip+".0":"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoat?"#define USE_CLEARCOAT":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.iridescence?"#define USE_IRIDESCENCE":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaTest?"#define USE_ALPHATEST":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.sheen?"#define USE_SHEEN":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors||t.instancingColor?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.gradientMap?"#define USE_GRADIENTMAP":"",t.flatShading?"#define FLAT_SHADED":"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+l:"",t.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.useLegacyLights?"#define LEGACY_LIGHTS":"",t.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",t.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",t.logarithmicDepthBuffer&&t.rendererExtensionFragDepth?"#define USE_LOGDEPTHBUF_EXT":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",t.toneMapping!==kn?"#define TONE_MAPPING":"",t.toneMapping!==kn?Ie.tonemapping_pars_fragment:"",t.toneMapping!==kn?iy("toneMapping",t.toneMapping):"",t.dithering?"#define DITHERING":"",t.opaque?"#define OPAQUE":"",Ie.colorspace_pars_fragment,ny("linearToOutputTexel",t.outputColorSpace),t.useDepthPacking?"#define DEPTH_PACKING "+t.depthPacking:"",`
`].filter(Ds).join(`
`)),o=jl(o),o=uf(o,t),o=ff(o,t),a=jl(a),a=uf(a,t),a=ff(a,t),o=df(o),a=df(a),t.isWebGL2&&t.isRawShaderMaterial!==!0&&(x=`#version 300 es
`,p=[g,"precision mediump sampler2DArray;","#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+p,y=["precision mediump sampler2DArray;","#define varying in",t.glslVersion===Iu?"":"layout(location = 0) out highp vec4 pc_fragColor;",t.glslVersion===Iu?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+y);let M=x+p+o,E=x+y+a,T=cf(i,i.VERTEX_SHADER,M),R=cf(i,i.FRAGMENT_SHADER,E);i.attachShader(m,T),i.attachShader(m,R),t.index0AttributeName!==void 0?i.bindAttribLocation(m,0,t.index0AttributeName):t.morphTargets===!0&&i.bindAttribLocation(m,0,"position"),i.linkProgram(m);function I(V){if(s.debug.checkShaderErrors){let ee=i.getProgramInfoLog(m).trim(),L=i.getShaderInfoLog(T).trim(),U=i.getShaderInfoLog(R).trim(),G=!0,q=!0;if(i.getProgramParameter(m,i.LINK_STATUS)===!1)if(G=!1,typeof s.debug.onShaderError=="function")s.debug.onShaderError(i,m,T,R);else{let W=hf(i,T,"vertex"),X=hf(i,R,"fragment");console.error("THREE.WebGLProgram: Shader Error "+i.getError()+" - VALIDATE_STATUS "+i.getProgramParameter(m,i.VALIDATE_STATUS)+`

Program Info Log: `+ee+`
`+W+`
`+X)}else ee!==""?console.warn("THREE.WebGLProgram: Program Info Log:",ee):(L===""||U==="")&&(q=!1);q&&(V.diagnostics={runnable:G,programLog:ee,vertexShader:{log:L,prefix:p},fragmentShader:{log:U,prefix:y}})}i.deleteShader(T),i.deleteShader(R),v=new Os(i,m),S=ay(i,m)}let v;this.getUniforms=function(){return v===void 0&&I(this),v};let S;this.getAttributes=function(){return S===void 0&&I(this),S};let N=t.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return N===!1&&(N=i.getProgramParameter(m,Jx)),N},this.destroy=function(){n.releaseStatesOfProgram(this),i.deleteProgram(m),this.program=void 0},this.type=t.shaderType,this.name=t.shaderName,this.id=Qx++,this.cacheKey=e,this.usedTimes=1,this.program=m,this.vertexShader=T,this.fragmentShader=R,this}var yy=0,Jl=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e){let t=e.vertexShader,n=e.fragmentShader,i=this._getShaderStage(t),r=this._getShaderStage(n),o=this._getShaderCacheForMaterial(e);return o.has(i)===!1&&(o.add(i),i.usedTimes++),o.has(r)===!1&&(o.add(r),r.usedTimes++),this}remove(e){let t=this.materialCache.get(e);for(let n of t)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(e),this}getVertexShaderID(e){return this._getShaderStage(e.vertexShader).id}getFragmentShaderID(e){return this._getShaderStage(e.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){let t=this.materialCache,n=t.get(e);return n===void 0&&(n=new Set,t.set(e,n)),n}_getShaderStage(e){let t=this.shaderCache,n=t.get(e);return n===void 0&&(n=new Ql(e),t.set(e,n)),n}},Ql=class{constructor(e){this.id=yy++,this.code=e,this.usedTimes=0}};function vy(s,e,t,n,i,r,o){let a=new Ho,l=new Jl,c=[],h=i.isWebGL2,u=i.logarithmicDepthBuffer,f=i.vertexTextures,d=i.precision,g={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function _(v){return v===0?"uv":`uv${v}`}function m(v,S,N,V,ee){let L=V.fog,U=ee.geometry,G=v.isMeshStandardMaterial?V.environment:null,q=(v.isMeshStandardMaterial?t:e).get(v.envMap||G),W=q&&q.mapping===ca?q.image.height:null,X=g[v.type];v.precision!==null&&(d=i.getMaxPrecision(v.precision),d!==v.precision&&console.warn("THREE.WebGLProgram.getParameters:",v.precision,"not supported, using",d,"instead."));let Y=U.morphAttributes.position||U.morphAttributes.normal||U.morphAttributes.color,j=Y!==void 0?Y.length:0,ie=0;U.morphAttributes.position!==void 0&&(ie=1),U.morphAttributes.normal!==void 0&&(ie=2),U.morphAttributes.color!==void 0&&(ie=3);let H,K,ce,ye;if(X){let Qt=Fn[X];H=Qt.vertexShader,K=Qt.fragmentShader}else H=v.vertexShader,K=v.fragmentShader,l.update(v),ce=l.getVertexShaderID(v),ye=l.getFragmentShaderID(v);let xe=s.getRenderTarget(),De=ee.isInstancedMesh===!0,Fe=ee.isBatchedMesh===!0,Ee=!!v.map,Ke=!!v.matcap,O=!!q,Jt=!!v.aoMap,be=!!v.lightMap,Pe=!!v.bumpMap,me=!!v.normalMap,gt=!!v.displacementMap,ke=!!v.emissiveMap,A=!!v.metalnessMap,b=!!v.roughnessMap,B=v.anisotropy>0,J=v.clearcoat>0,Z=v.iridescence>0,Q=v.sheen>0,ge=v.transmission>0,ae=B&&!!v.anisotropyMap,de=J&&!!v.clearcoatMap,we=J&&!!v.clearcoatNormalMap,ze=J&&!!v.clearcoatRoughnessMap,$=Z&&!!v.iridescenceMap,nt=Z&&!!v.iridescenceThicknessMap,qe=Q&&!!v.sheenColorMap,Ce=Q&&!!v.sheenRoughnessMap,Me=!!v.specularMap,pe=!!v.specularColorMap,Be=!!v.specularIntensityMap,et=ge&&!!v.transmissionMap,yt=ge&&!!v.thicknessMap,Ve=!!v.gradientMap,te=!!v.alphaMap,P=v.alphaTest>0,re=!!v.alphaHash,oe=!!v.extensions,Ae=!!U.attributes.uv1,Se=!!U.attributes.uv2,lt=!!U.attributes.uv3,ct=kn;return v.toneMapped&&(xe===null||xe.isXRRenderTarget===!0)&&(ct=s.toneMapping),{isWebGL2:h,shaderID:X,shaderType:v.type,shaderName:v.name,vertexShader:H,fragmentShader:K,defines:v.defines,customVertexShaderID:ce,customFragmentShaderID:ye,isRawShaderMaterial:v.isRawShaderMaterial===!0,glslVersion:v.glslVersion,precision:d,batching:Fe,instancing:De,instancingColor:De&&ee.instanceColor!==null,supportsVertexTextures:f,outputColorSpace:xe===null?s.outputColorSpace:xe.isXRRenderTarget===!0?xe.texture.colorSpace:Dt,map:Ee,matcap:Ke,envMap:O,envMapMode:O&&q.mapping,envMapCubeUVHeight:W,aoMap:Jt,lightMap:be,bumpMap:Pe,normalMap:me,displacementMap:f&&gt,emissiveMap:ke,normalMapObjectSpace:me&&v.normalMapType===Tm,normalMapTangentSpace:me&&v.normalMapType===Ec,metalnessMap:A,roughnessMap:b,anisotropy:B,anisotropyMap:ae,clearcoat:J,clearcoatMap:de,clearcoatNormalMap:we,clearcoatRoughnessMap:ze,iridescence:Z,iridescenceMap:$,iridescenceThicknessMap:nt,sheen:Q,sheenColorMap:qe,sheenRoughnessMap:Ce,specularMap:Me,specularColorMap:pe,specularIntensityMap:Be,transmission:ge,transmissionMap:et,thicknessMap:yt,gradientMap:Ve,opaque:v.transparent===!1&&v.blending===Ns,alphaMap:te,alphaTest:P,alphaHash:re,combine:v.combine,mapUv:Ee&&_(v.map.channel),aoMapUv:Jt&&_(v.aoMap.channel),lightMapUv:be&&_(v.lightMap.channel),bumpMapUv:Pe&&_(v.bumpMap.channel),normalMapUv:me&&_(v.normalMap.channel),displacementMapUv:gt&&_(v.displacementMap.channel),emissiveMapUv:ke&&_(v.emissiveMap.channel),metalnessMapUv:A&&_(v.metalnessMap.channel),roughnessMapUv:b&&_(v.roughnessMap.channel),anisotropyMapUv:ae&&_(v.anisotropyMap.channel),clearcoatMapUv:de&&_(v.clearcoatMap.channel),clearcoatNormalMapUv:we&&_(v.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:ze&&_(v.clearcoatRoughnessMap.channel),iridescenceMapUv:$&&_(v.iridescenceMap.channel),iridescenceThicknessMapUv:nt&&_(v.iridescenceThicknessMap.channel),sheenColorMapUv:qe&&_(v.sheenColorMap.channel),sheenRoughnessMapUv:Ce&&_(v.sheenRoughnessMap.channel),specularMapUv:Me&&_(v.specularMap.channel),specularColorMapUv:pe&&_(v.specularColorMap.channel),specularIntensityMapUv:Be&&_(v.specularIntensityMap.channel),transmissionMapUv:et&&_(v.transmissionMap.channel),thicknessMapUv:yt&&_(v.thicknessMap.channel),alphaMapUv:te&&_(v.alphaMap.channel),vertexTangents:!!U.attributes.tangent&&(me||B),vertexColors:v.vertexColors,vertexAlphas:v.vertexColors===!0&&!!U.attributes.color&&U.attributes.color.itemSize===4,vertexUv1s:Ae,vertexUv2s:Se,vertexUv3s:lt,pointsUvs:ee.isPoints===!0&&!!U.attributes.uv&&(Ee||te),fog:!!L,useFog:v.fog===!0,fogExp2:L&&L.isFogExp2,flatShading:v.flatShading===!0,sizeAttenuation:v.sizeAttenuation===!0,logarithmicDepthBuffer:u,skinning:ee.isSkinnedMesh===!0,morphTargets:U.morphAttributes.position!==void 0,morphNormals:U.morphAttributes.normal!==void 0,morphColors:U.morphAttributes.color!==void 0,morphTargetsCount:j,morphTextureStride:ie,numDirLights:S.directional.length,numPointLights:S.point.length,numSpotLights:S.spot.length,numSpotLightMaps:S.spotLightMap.length,numRectAreaLights:S.rectArea.length,numHemiLights:S.hemi.length,numDirLightShadows:S.directionalShadowMap.length,numPointLightShadows:S.pointShadowMap.length,numSpotLightShadows:S.spotShadowMap.length,numSpotLightShadowsWithMaps:S.numSpotLightShadowsWithMaps,numLightProbes:S.numLightProbes,numClippingPlanes:o.numPlanes,numClipIntersection:o.numIntersection,dithering:v.dithering,shadowMapEnabled:s.shadowMap.enabled&&N.length>0,shadowMapType:s.shadowMap.type,toneMapping:ct,useLegacyLights:s._useLegacyLights,decodeVideoTexture:Ee&&v.map.isVideoTexture===!0&&Ze.getTransfer(v.map.colorSpace)===ut,premultipliedAlpha:v.premultipliedAlpha,doubleSided:v.side===Mt,flipSided:v.side===Yt,useDepthPacking:v.depthPacking>=0,depthPacking:v.depthPacking||0,index0AttributeName:v.index0AttributeName,extensionDerivatives:oe&&v.extensions.derivatives===!0,extensionFragDepth:oe&&v.extensions.fragDepth===!0,extensionDrawBuffers:oe&&v.extensions.drawBuffers===!0,extensionShaderTextureLOD:oe&&v.extensions.shaderTextureLOD===!0,extensionClipCullDistance:oe&&v.extensions.clipCullDistance&&n.has("WEBGL_clip_cull_distance"),rendererExtensionFragDepth:h||n.has("EXT_frag_depth"),rendererExtensionDrawBuffers:h||n.has("WEBGL_draw_buffers"),rendererExtensionShaderTextureLod:h||n.has("EXT_shader_texture_lod"),rendererExtensionParallelShaderCompile:n.has("KHR_parallel_shader_compile"),customProgramCacheKey:v.customProgramCacheKey()}}function p(v){let S=[];if(v.shaderID?S.push(v.shaderID):(S.push(v.customVertexShaderID),S.push(v.customFragmentShaderID)),v.defines!==void 0)for(let N in v.defines)S.push(N),S.push(v.defines[N]);return v.isRawShaderMaterial===!1&&(y(S,v),x(S,v),S.push(s.outputColorSpace)),S.push(v.customProgramCacheKey),S.join()}function y(v,S){v.push(S.precision),v.push(S.outputColorSpace),v.push(S.envMapMode),v.push(S.envMapCubeUVHeight),v.push(S.mapUv),v.push(S.alphaMapUv),v.push(S.lightMapUv),v.push(S.aoMapUv),v.push(S.bumpMapUv),v.push(S.normalMapUv),v.push(S.displacementMapUv),v.push(S.emissiveMapUv),v.push(S.metalnessMapUv),v.push(S.roughnessMapUv),v.push(S.anisotropyMapUv),v.push(S.clearcoatMapUv),v.push(S.clearcoatNormalMapUv),v.push(S.clearcoatRoughnessMapUv),v.push(S.iridescenceMapUv),v.push(S.iridescenceThicknessMapUv),v.push(S.sheenColorMapUv),v.push(S.sheenRoughnessMapUv),v.push(S.specularMapUv),v.push(S.specularColorMapUv),v.push(S.specularIntensityMapUv),v.push(S.transmissionMapUv),v.push(S.thicknessMapUv),v.push(S.combine),v.push(S.fogExp2),v.push(S.sizeAttenuation),v.push(S.morphTargetsCount),v.push(S.morphAttributeCount),v.push(S.numDirLights),v.push(S.numPointLights),v.push(S.numSpotLights),v.push(S.numSpotLightMaps),v.push(S.numHemiLights),v.push(S.numRectAreaLights),v.push(S.numDirLightShadows),v.push(S.numPointLightShadows),v.push(S.numSpotLightShadows),v.push(S.numSpotLightShadowsWithMaps),v.push(S.numLightProbes),v.push(S.shadowMapType),v.push(S.toneMapping),v.push(S.numClippingPlanes),v.push(S.numClipIntersection),v.push(S.depthPacking)}function x(v,S){a.disableAll(),S.isWebGL2&&a.enable(0),S.supportsVertexTextures&&a.enable(1),S.instancing&&a.enable(2),S.instancingColor&&a.enable(3),S.matcap&&a.enable(4),S.envMap&&a.enable(5),S.normalMapObjectSpace&&a.enable(6),S.normalMapTangentSpace&&a.enable(7),S.clearcoat&&a.enable(8),S.iridescence&&a.enable(9),S.alphaTest&&a.enable(10),S.vertexColors&&a.enable(11),S.vertexAlphas&&a.enable(12),S.vertexUv1s&&a.enable(13),S.vertexUv2s&&a.enable(14),S.vertexUv3s&&a.enable(15),S.vertexTangents&&a.enable(16),S.anisotropy&&a.enable(17),S.alphaHash&&a.enable(18),S.batching&&a.enable(19),v.push(a.mask),a.disableAll(),S.fog&&a.enable(0),S.useFog&&a.enable(1),S.flatShading&&a.enable(2),S.logarithmicDepthBuffer&&a.enable(3),S.skinning&&a.enable(4),S.morphTargets&&a.enable(5),S.morphNormals&&a.enable(6),S.morphColors&&a.enable(7),S.premultipliedAlpha&&a.enable(8),S.shadowMapEnabled&&a.enable(9),S.useLegacyLights&&a.enable(10),S.doubleSided&&a.enable(11),S.flipSided&&a.enable(12),S.useDepthPacking&&a.enable(13),S.dithering&&a.enable(14),S.transmission&&a.enable(15),S.sheen&&a.enable(16),S.opaque&&a.enable(17),S.pointsUvs&&a.enable(18),S.decodeVideoTexture&&a.enable(19),v.push(a.mask)}function M(v){let S=g[v.type],N;if(S){let V=Fn[S];N=l0.clone(V.uniforms)}else N=v.uniforms;return N}function E(v,S){let N;for(let V=0,ee=c.length;V<ee;V++){let L=c[V];if(L.cacheKey===S){N=L,++N.usedTimes;break}}return N===void 0&&(N=new xy(s,S,v,r),c.push(N)),N}function T(v){if(--v.usedTimes===0){let S=c.indexOf(v);c[S]=c[c.length-1],c.pop(),v.destroy()}}function R(v){l.remove(v)}function I(){l.dispose()}return{getParameters:m,getProgramCacheKey:p,getUniforms:M,acquireProgram:E,releaseProgram:T,releaseShaderCache:R,programs:c,dispose:I}}function My(){let s=new WeakMap;function e(r){let o=s.get(r);return o===void 0&&(o={},s.set(r,o)),o}function t(r){s.delete(r)}function n(r,o,a){s.get(r)[o]=a}function i(){s=new WeakMap}return{get:e,remove:t,update:n,dispose:i}}function by(s,e){return s.groupOrder!==e.groupOrder?s.groupOrder-e.groupOrder:s.renderOrder!==e.renderOrder?s.renderOrder-e.renderOrder:s.material.id!==e.material.id?s.material.id-e.material.id:s.z!==e.z?s.z-e.z:s.id-e.id}function mf(s,e){return s.groupOrder!==e.groupOrder?s.groupOrder-e.groupOrder:s.renderOrder!==e.renderOrder?s.renderOrder-e.renderOrder:s.z!==e.z?e.z-s.z:s.id-e.id}function gf(){let s=[],e=0,t=[],n=[],i=[];function r(){e=0,t.length=0,n.length=0,i.length=0}function o(u,f,d,g,_,m){let p=s[e];return p===void 0?(p={id:u.id,object:u,geometry:f,material:d,groupOrder:g,renderOrder:u.renderOrder,z:_,group:m},s[e]=p):(p.id=u.id,p.object=u,p.geometry=f,p.material=d,p.groupOrder=g,p.renderOrder=u.renderOrder,p.z=_,p.group=m),e++,p}function a(u,f,d,g,_,m){let p=o(u,f,d,g,_,m);d.transmission>0?n.push(p):d.transparent===!0?i.push(p):t.push(p)}function l(u,f,d,g,_,m){let p=o(u,f,d,g,_,m);d.transmission>0?n.unshift(p):d.transparent===!0?i.unshift(p):t.unshift(p)}function c(u,f){t.length>1&&t.sort(u||by),n.length>1&&n.sort(f||mf),i.length>1&&i.sort(f||mf)}function h(){for(let u=e,f=s.length;u<f;u++){let d=s[u];if(d.id===null)break;d.id=null,d.object=null,d.geometry=null,d.material=null,d.group=null}}return{opaque:t,transmissive:n,transparent:i,init:r,push:a,unshift:l,finish:h,sort:c}}function Sy(){let s=new WeakMap;function e(n,i){let r=s.get(n),o;return r===void 0?(o=new gf,s.set(n,[o])):i>=r.length?(o=new gf,r.push(o)):o=r[i],o}function t(){s=new WeakMap}return{get:e,dispose:t}}function Ty(){let s={};return{get:function(e){if(s[e.id]!==void 0)return s[e.id];let t;switch(e.type){case"DirectionalLight":t={direction:new C,color:new fe};break;case"SpotLight":t={position:new C,direction:new C,color:new fe,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":t={position:new C,color:new fe,distance:0,decay:0};break;case"HemisphereLight":t={direction:new C,skyColor:new fe,groundColor:new fe};break;case"RectAreaLight":t={color:new fe,position:new C,halfWidth:new C,halfHeight:new C};break}return s[e.id]=t,t}}}function wy(){let s={};return{get:function(e){if(s[e.id]!==void 0)return s[e.id];let t;switch(e.type){case"DirectionalLight":t={shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new ve};break;case"SpotLight":t={shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new ve};break;case"PointLight":t={shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new ve,shadowCameraNear:1,shadowCameraFar:1e3};break}return s[e.id]=t,t}}}var Ey=0;function Ay(s,e){return(e.castShadow?2:0)-(s.castShadow?2:0)+(e.map?1:0)-(s.map?1:0)}function Ry(s,e){let t=new Ty,n=wy(),i={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let h=0;h<9;h++)i.probe.push(new C);let r=new C,o=new Ue,a=new Ue;function l(h,u){let f=0,d=0,g=0;for(let V=0;V<9;V++)i.probe[V].set(0,0,0);let _=0,m=0,p=0,y=0,x=0,M=0,E=0,T=0,R=0,I=0,v=0;h.sort(Ay);let S=u===!0?Math.PI:1;for(let V=0,ee=h.length;V<ee;V++){let L=h[V],U=L.color,G=L.intensity,q=L.distance,W=L.shadow&&L.shadow.map?L.shadow.map.texture:null;if(L.isAmbientLight)f+=U.r*G*S,d+=U.g*G*S,g+=U.b*G*S;else if(L.isLightProbe){for(let X=0;X<9;X++)i.probe[X].addScaledVector(L.sh.coefficients[X],G);v++}else if(L.isDirectionalLight){let X=t.get(L);if(X.color.copy(L.color).multiplyScalar(L.intensity*S),L.castShadow){let Y=L.shadow,j=n.get(L);j.shadowBias=Y.bias,j.shadowNormalBias=Y.normalBias,j.shadowRadius=Y.radius,j.shadowMapSize=Y.mapSize,i.directionalShadow[_]=j,i.directionalShadowMap[_]=W,i.directionalShadowMatrix[_]=L.shadow.matrix,M++}i.directional[_]=X,_++}else if(L.isSpotLight){let X=t.get(L);X.position.setFromMatrixPosition(L.matrixWorld),X.color.copy(U).multiplyScalar(G*S),X.distance=q,X.coneCos=Math.cos(L.angle),X.penumbraCos=Math.cos(L.angle*(1-L.penumbra)),X.decay=L.decay,i.spot[p]=X;let Y=L.shadow;if(L.map&&(i.spotLightMap[R]=L.map,R++,Y.updateMatrices(L),L.castShadow&&I++),i.spotLightMatrix[p]=Y.matrix,L.castShadow){let j=n.get(L);j.shadowBias=Y.bias,j.shadowNormalBias=Y.normalBias,j.shadowRadius=Y.radius,j.shadowMapSize=Y.mapSize,i.spotShadow[p]=j,i.spotShadowMap[p]=W,T++}p++}else if(L.isRectAreaLight){let X=t.get(L);X.color.copy(U).multiplyScalar(G),X.halfWidth.set(L.width*.5,0,0),X.halfHeight.set(0,L.height*.5,0),i.rectArea[y]=X,y++}else if(L.isPointLight){let X=t.get(L);if(X.color.copy(L.color).multiplyScalar(L.intensity*S),X.distance=L.distance,X.decay=L.decay,L.castShadow){let Y=L.shadow,j=n.get(L);j.shadowBias=Y.bias,j.shadowNormalBias=Y.normalBias,j.shadowRadius=Y.radius,j.shadowMapSize=Y.mapSize,j.shadowCameraNear=Y.camera.near,j.shadowCameraFar=Y.camera.far,i.pointShadow[m]=j,i.pointShadowMap[m]=W,i.pointShadowMatrix[m]=L.shadow.matrix,E++}i.point[m]=X,m++}else if(L.isHemisphereLight){let X=t.get(L);X.skyColor.copy(L.color).multiplyScalar(G*S),X.groundColor.copy(L.groundColor).multiplyScalar(G*S),i.hemi[x]=X,x++}}y>0&&(e.isWebGL2?s.has("OES_texture_float_linear")===!0?(i.rectAreaLTC1=ne.LTC_FLOAT_1,i.rectAreaLTC2=ne.LTC_FLOAT_2):(i.rectAreaLTC1=ne.LTC_HALF_1,i.rectAreaLTC2=ne.LTC_HALF_2):s.has("OES_texture_float_linear")===!0?(i.rectAreaLTC1=ne.LTC_FLOAT_1,i.rectAreaLTC2=ne.LTC_FLOAT_2):s.has("OES_texture_half_float_linear")===!0?(i.rectAreaLTC1=ne.LTC_HALF_1,i.rectAreaLTC2=ne.LTC_HALF_2):console.error("THREE.WebGLRenderer: Unable to use RectAreaLight. Missing WebGL extensions.")),i.ambient[0]=f,i.ambient[1]=d,i.ambient[2]=g;let N=i.hash;(N.directionalLength!==_||N.pointLength!==m||N.spotLength!==p||N.rectAreaLength!==y||N.hemiLength!==x||N.numDirectionalShadows!==M||N.numPointShadows!==E||N.numSpotShadows!==T||N.numSpotMaps!==R||N.numLightProbes!==v)&&(i.directional.length=_,i.spot.length=p,i.rectArea.length=y,i.point.length=m,i.hemi.length=x,i.directionalShadow.length=M,i.directionalShadowMap.length=M,i.pointShadow.length=E,i.pointShadowMap.length=E,i.spotShadow.length=T,i.spotShadowMap.length=T,i.directionalShadowMatrix.length=M,i.pointShadowMatrix.length=E,i.spotLightMatrix.length=T+R-I,i.spotLightMap.length=R,i.numSpotLightShadowsWithMaps=I,i.numLightProbes=v,N.directionalLength=_,N.pointLength=m,N.spotLength=p,N.rectAreaLength=y,N.hemiLength=x,N.numDirectionalShadows=M,N.numPointShadows=E,N.numSpotShadows=T,N.numSpotMaps=R,N.numLightProbes=v,i.version=Ey++)}function c(h,u){let f=0,d=0,g=0,_=0,m=0,p=u.matrixWorldInverse;for(let y=0,x=h.length;y<x;y++){let M=h[y];if(M.isDirectionalLight){let E=i.directional[f];E.direction.setFromMatrixPosition(M.matrixWorld),r.setFromMatrixPosition(M.target.matrixWorld),E.direction.sub(r),E.direction.transformDirection(p),f++}else if(M.isSpotLight){let E=i.spot[g];E.position.setFromMatrixPosition(M.matrixWorld),E.position.applyMatrix4(p),E.direction.setFromMatrixPosition(M.matrixWorld),r.setFromMatrixPosition(M.target.matrixWorld),E.direction.sub(r),E.direction.transformDirection(p),g++}else if(M.isRectAreaLight){let E=i.rectArea[_];E.position.setFromMatrixPosition(M.matrixWorld),E.position.applyMatrix4(p),a.identity(),o.copy(M.matrixWorld),o.premultiply(p),a.extractRotation(o),E.halfWidth.set(M.width*.5,0,0),E.halfHeight.set(0,M.height*.5,0),E.halfWidth.applyMatrix4(a),E.halfHeight.applyMatrix4(a),_++}else if(M.isPointLight){let E=i.point[d];E.position.setFromMatrixPosition(M.matrixWorld),E.position.applyMatrix4(p),d++}else if(M.isHemisphereLight){let E=i.hemi[m];E.direction.setFromMatrixPosition(M.matrixWorld),E.direction.transformDirection(p),m++}}}return{setup:l,setupView:c,state:i}}function _f(s,e){let t=new Ry(s,e),n=[],i=[];function r(){n.length=0,i.length=0}function o(u){n.push(u)}function a(u){i.push(u)}function l(u){t.setup(n,u)}function c(u){t.setupView(n,u)}return{init:r,state:{lightsArray:n,shadowsArray:i,lights:t},setupLights:l,setupLightsView:c,pushLight:o,pushShadow:a}}function Cy(s,e){let t=new WeakMap;function n(r,o=0){let a=t.get(r),l;return a===void 0?(l=new _f(s,e),t.set(r,[l])):o>=a.length?(l=new _f(s,e),a.push(l)):l=a[o],l}function i(){t=new WeakMap}return{get:n,dispose:i}}var Lr=class extends rn{constructor(e){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=Sm,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}},ec=class extends rn{constructor(e){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}},Py=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,Ly=`uniform sampler2D shadow_pass;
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
}`;function Iy(s,e,t){let n=new Pr,i=new ve,r=new ve,o=new ot,a=new Lr({depthPacking:wc}),l=new ec,c={},h=t.maxTextureSize,u={[Mn]:Yt,[Yt]:Mn,[Mt]:Mt},f=new Et({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new ve},radius:{value:4}},vertexShader:Py,fragmentShader:Ly}),d=f.clone();d.defines.HORIZONTAL_PASS=1;let g=new xt;g.setAttribute("position",new $e(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let _=new Xe(g,f),m=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=zf;let p=this.type;this.render=function(T,R,I){if(m.enabled===!1||m.autoUpdate===!1&&m.needsUpdate===!1||T.length===0)return;let v=s.getRenderTarget(),S=s.getActiveCubeFace(),N=s.getActiveMipmapLevel(),V=s.state;V.setBlending(vi),V.buffers.color.setClear(1,1,1,1),V.buffers.depth.setTest(!0),V.setScissorTest(!1);let ee=p!==Qn&&this.type===Qn,L=p===Qn&&this.type!==Qn;for(let U=0,G=T.length;U<G;U++){let q=T[U],W=q.shadow;if(W===void 0){console.warn("THREE.WebGLShadowMap:",q,"has no shadow.");continue}if(W.autoUpdate===!1&&W.needsUpdate===!1)continue;i.copy(W.mapSize);let X=W.getFrameExtents();if(i.multiply(X),r.copy(W.mapSize),(i.x>h||i.y>h)&&(i.x>h&&(r.x=Math.floor(h/X.x),i.x=r.x*X.x,W.mapSize.x=r.x),i.y>h&&(r.y=Math.floor(h/X.y),i.y=r.y*X.y,W.mapSize.y=r.y)),W.map===null||ee===!0||L===!0){let j=this.type!==Qn?{minFilter:Je,magFilter:Je}:{};W.map!==null&&W.map.dispose(),W.map=new Dn(i.x,i.y,j),W.map.texture.name=q.name+".shadowMap",W.camera.updateProjectionMatrix()}s.setRenderTarget(W.map),s.clear();let Y=W.getViewportCount();for(let j=0;j<Y;j++){let ie=W.getViewport(j);o.set(r.x*ie.x,r.y*ie.y,r.x*ie.z,r.y*ie.w),V.viewport(o),W.updateMatrices(q,j),n=W.getFrustum(),M(R,I,W.camera,q,this.type)}W.isPointLightShadow!==!0&&this.type===Qn&&y(W,I),W.needsUpdate=!1}p=this.type,m.needsUpdate=!1,s.setRenderTarget(v,S,N)};function y(T,R){let I=e.update(_);f.defines.VSM_SAMPLES!==T.blurSamples&&(f.defines.VSM_SAMPLES=T.blurSamples,d.defines.VSM_SAMPLES=T.blurSamples,f.needsUpdate=!0,d.needsUpdate=!0),T.mapPass===null&&(T.mapPass=new Dn(i.x,i.y)),f.uniforms.shadow_pass.value=T.map.texture,f.uniforms.resolution.value=T.mapSize,f.uniforms.radius.value=T.radius,s.setRenderTarget(T.mapPass),s.clear(),s.renderBufferDirect(R,null,I,f,_,null),d.uniforms.shadow_pass.value=T.mapPass.texture,d.uniforms.resolution.value=T.mapSize,d.uniforms.radius.value=T.radius,s.setRenderTarget(T.map),s.clear(),s.renderBufferDirect(R,null,I,d,_,null)}function x(T,R,I,v){let S=null,N=I.isPointLight===!0?T.customDistanceMaterial:T.customDepthMaterial;if(N!==void 0)S=N;else if(S=I.isPointLight===!0?l:a,s.localClippingEnabled&&R.clipShadows===!0&&Array.isArray(R.clippingPlanes)&&R.clippingPlanes.length!==0||R.displacementMap&&R.displacementScale!==0||R.alphaMap&&R.alphaTest>0||R.map&&R.alphaTest>0){let V=S.uuid,ee=R.uuid,L=c[V];L===void 0&&(L={},c[V]=L);let U=L[ee];U===void 0&&(U=S.clone(),L[ee]=U,R.addEventListener("dispose",E)),S=U}if(S.visible=R.visible,S.wireframe=R.wireframe,v===Qn?S.side=R.shadowSide!==null?R.shadowSide:R.side:S.side=R.shadowSide!==null?R.shadowSide:u[R.side],S.alphaMap=R.alphaMap,S.alphaTest=R.alphaTest,S.map=R.map,S.clipShadows=R.clipShadows,S.clippingPlanes=R.clippingPlanes,S.clipIntersection=R.clipIntersection,S.displacementMap=R.displacementMap,S.displacementScale=R.displacementScale,S.displacementBias=R.displacementBias,S.wireframeLinewidth=R.wireframeLinewidth,S.linewidth=R.linewidth,I.isPointLight===!0&&S.isMeshDistanceMaterial===!0){let V=s.properties.get(S);V.light=I}return S}function M(T,R,I,v,S){if(T.visible===!1)return;if(T.layers.test(R.layers)&&(T.isMesh||T.isLine||T.isPoints)&&(T.castShadow||T.receiveShadow&&S===Qn)&&(!T.frustumCulled||n.intersectsObject(T))){T.modelViewMatrix.multiplyMatrices(I.matrixWorldInverse,T.matrixWorld);let ee=e.update(T),L=T.material;if(Array.isArray(L)){let U=ee.groups;for(let G=0,q=U.length;G<q;G++){let W=U[G],X=L[W.materialIndex];if(X&&X.visible){let Y=x(T,X,v,S);T.onBeforeShadow(s,T,R,I,ee,Y,W),s.renderBufferDirect(I,null,ee,Y,T,W),T.onAfterShadow(s,T,R,I,ee,Y,W)}}}else if(L.visible){let U=x(T,L,v,S);T.onBeforeShadow(s,T,R,I,ee,U,null),s.renderBufferDirect(I,null,ee,U,T,null),T.onAfterShadow(s,T,R,I,ee,U,null)}}let V=T.children;for(let ee=0,L=V.length;ee<L;ee++)M(V[ee],R,I,v,S)}function E(T){T.target.removeEventListener("dispose",E);for(let I in c){let v=c[I],S=T.target.uuid;S in v&&(v[S].dispose(),delete v[S])}}}function Dy(s,e,t){let n=t.isWebGL2;function i(){let P=!1,re=new ot,oe=null,Ae=new ot(0,0,0,0);return{setMask:function(Se){oe!==Se&&!P&&(s.colorMask(Se,Se,Se,Se),oe=Se)},setLocked:function(Se){P=Se},setClear:function(Se,lt,ct,Bt,Qt){Qt===!0&&(Se*=Bt,lt*=Bt,ct*=Bt),re.set(Se,lt,ct,Bt),Ae.equals(re)===!1&&(s.clearColor(Se,lt,ct,Bt),Ae.copy(re))},reset:function(){P=!1,oe=null,Ae.set(-1,0,0,0)}}}function r(){let P=!1,re=null,oe=null,Ae=null;return{setTest:function(Se){Se?Fe(s.DEPTH_TEST):Ee(s.DEPTH_TEST)},setMask:function(Se){re!==Se&&!P&&(s.depthMask(Se),re=Se)},setFunc:function(Se){if(oe!==Se){switch(Se){case jp:s.depthFunc(s.NEVER);break;case Jp:s.depthFunc(s.ALWAYS);break;case Qp:s.depthFunc(s.LESS);break;case Co:s.depthFunc(s.LEQUAL);break;case em:s.depthFunc(s.EQUAL);break;case tm:s.depthFunc(s.GEQUAL);break;case nm:s.depthFunc(s.GREATER);break;case im:s.depthFunc(s.NOTEQUAL);break;default:s.depthFunc(s.LEQUAL)}oe=Se}},setLocked:function(Se){P=Se},setClear:function(Se){Ae!==Se&&(s.clearDepth(Se),Ae=Se)},reset:function(){P=!1,re=null,oe=null,Ae=null}}}function o(){let P=!1,re=null,oe=null,Ae=null,Se=null,lt=null,ct=null,Bt=null,Qt=null;return{setTest:function(ht){P||(ht?Fe(s.STENCIL_TEST):Ee(s.STENCIL_TEST))},setMask:function(ht){re!==ht&&!P&&(s.stencilMask(ht),re=ht)},setFunc:function(ht,en,On){(oe!==ht||Ae!==en||Se!==On)&&(s.stencilFunc(ht,en,On),oe=ht,Ae=en,Se=On)},setOp:function(ht,en,On){(lt!==ht||ct!==en||Bt!==On)&&(s.stencilOp(ht,en,On),lt=ht,ct=en,Bt=On)},setLocked:function(ht){P=ht},setClear:function(ht){Qt!==ht&&(s.clearStencil(ht),Qt=ht)},reset:function(){P=!1,re=null,oe=null,Ae=null,Se=null,lt=null,ct=null,Bt=null,Qt=null}}}let a=new i,l=new r,c=new o,h=new WeakMap,u=new WeakMap,f={},d={},g=new WeakMap,_=[],m=null,p=!1,y=null,x=null,M=null,E=null,T=null,R=null,I=null,v=new fe(0,0,0),S=0,N=!1,V=null,ee=null,L=null,U=null,G=null,q=s.getParameter(s.MAX_COMBINED_TEXTURE_IMAGE_UNITS),W=!1,X=0,Y=s.getParameter(s.VERSION);Y.indexOf("WebGL")!==-1?(X=parseFloat(/^WebGL (\d)/.exec(Y)[1]),W=X>=1):Y.indexOf("OpenGL ES")!==-1&&(X=parseFloat(/^OpenGL ES (\d)/.exec(Y)[1]),W=X>=2);let j=null,ie={},H=s.getParameter(s.SCISSOR_BOX),K=s.getParameter(s.VIEWPORT),ce=new ot().fromArray(H),ye=new ot().fromArray(K);function xe(P,re,oe,Ae){let Se=new Uint8Array(4),lt=s.createTexture();s.bindTexture(P,lt),s.texParameteri(P,s.TEXTURE_MIN_FILTER,s.NEAREST),s.texParameteri(P,s.TEXTURE_MAG_FILTER,s.NEAREST);for(let ct=0;ct<oe;ct++)n&&(P===s.TEXTURE_3D||P===s.TEXTURE_2D_ARRAY)?s.texImage3D(re,0,s.RGBA,1,1,Ae,0,s.RGBA,s.UNSIGNED_BYTE,Se):s.texImage2D(re+ct,0,s.RGBA,1,1,0,s.RGBA,s.UNSIGNED_BYTE,Se);return lt}let De={};De[s.TEXTURE_2D]=xe(s.TEXTURE_2D,s.TEXTURE_2D,1),De[s.TEXTURE_CUBE_MAP]=xe(s.TEXTURE_CUBE_MAP,s.TEXTURE_CUBE_MAP_POSITIVE_X,6),n&&(De[s.TEXTURE_2D_ARRAY]=xe(s.TEXTURE_2D_ARRAY,s.TEXTURE_2D_ARRAY,1,1),De[s.TEXTURE_3D]=xe(s.TEXTURE_3D,s.TEXTURE_3D,1,1)),a.setClear(0,0,0,1),l.setClear(1),c.setClear(0),Fe(s.DEPTH_TEST),l.setFunc(Co),ke(!1),A(eu),Fe(s.CULL_FACE),me(vi);function Fe(P){f[P]!==!0&&(s.enable(P),f[P]=!0)}function Ee(P){f[P]!==!1&&(s.disable(P),f[P]=!1)}function Ke(P,re){return d[P]!==re?(s.bindFramebuffer(P,re),d[P]=re,n&&(P===s.DRAW_FRAMEBUFFER&&(d[s.FRAMEBUFFER]=re),P===s.FRAMEBUFFER&&(d[s.DRAW_FRAMEBUFFER]=re)),!0):!1}function O(P,re){let oe=_,Ae=!1;if(P)if(oe=g.get(re),oe===void 0&&(oe=[],g.set(re,oe)),P.isWebGLMultipleRenderTargets){let Se=P.texture;if(oe.length!==Se.length||oe[0]!==s.COLOR_ATTACHMENT0){for(let lt=0,ct=Se.length;lt<ct;lt++)oe[lt]=s.COLOR_ATTACHMENT0+lt;oe.length=Se.length,Ae=!0}}else oe[0]!==s.COLOR_ATTACHMENT0&&(oe[0]=s.COLOR_ATTACHMENT0,Ae=!0);else oe[0]!==s.BACK&&(oe[0]=s.BACK,Ae=!0);Ae&&(t.isWebGL2?s.drawBuffers(oe):e.get("WEBGL_draw_buffers").drawBuffersWEBGL(oe))}function Jt(P){return m!==P?(s.useProgram(P),m=P,!0):!1}let be={[Yi]:s.FUNC_ADD,[Op]:s.FUNC_SUBTRACT,[Fp]:s.FUNC_REVERSE_SUBTRACT};if(n)be[iu]=s.MIN,be[su]=s.MAX;else{let P=e.get("EXT_blend_minmax");P!==null&&(be[iu]=P.MIN_EXT,be[su]=P.MAX_EXT)}let Pe={[Bp]:s.ZERO,[kp]:s.ONE,[zp]:s.SRC_COLOR,[Fl]:s.SRC_ALPHA,[qp]:s.SRC_ALPHA_SATURATE,[Wp]:s.DST_COLOR,[Vp]:s.DST_ALPHA,[Hp]:s.ONE_MINUS_SRC_COLOR,[Bl]:s.ONE_MINUS_SRC_ALPHA,[Xp]:s.ONE_MINUS_DST_COLOR,[Gp]:s.ONE_MINUS_DST_ALPHA,[Yp]:s.CONSTANT_COLOR,[Kp]:s.ONE_MINUS_CONSTANT_COLOR,[$p]:s.CONSTANT_ALPHA,[Zp]:s.ONE_MINUS_CONSTANT_ALPHA};function me(P,re,oe,Ae,Se,lt,ct,Bt,Qt,ht){if(P===vi){p===!0&&(Ee(s.BLEND),p=!1);return}if(p===!1&&(Fe(s.BLEND),p=!0),P!==Up){if(P!==y||ht!==N){if((x!==Yi||T!==Yi)&&(s.blendEquation(s.FUNC_ADD),x=Yi,T=Yi),ht)switch(P){case Ns:s.blendFuncSeparate(s.ONE,s.ONE_MINUS_SRC_ALPHA,s.ONE,s.ONE_MINUS_SRC_ALPHA);break;case Ro:s.blendFunc(s.ONE,s.ONE);break;case tu:s.blendFuncSeparate(s.ZERO,s.ONE_MINUS_SRC_COLOR,s.ZERO,s.ONE);break;case nu:s.blendFuncSeparate(s.ZERO,s.SRC_COLOR,s.ZERO,s.SRC_ALPHA);break;default:console.error("THREE.WebGLState: Invalid blending: ",P);break}else switch(P){case Ns:s.blendFuncSeparate(s.SRC_ALPHA,s.ONE_MINUS_SRC_ALPHA,s.ONE,s.ONE_MINUS_SRC_ALPHA);break;case Ro:s.blendFunc(s.SRC_ALPHA,s.ONE);break;case tu:s.blendFuncSeparate(s.ZERO,s.ONE_MINUS_SRC_COLOR,s.ZERO,s.ONE);break;case nu:s.blendFunc(s.ZERO,s.SRC_COLOR);break;default:console.error("THREE.WebGLState: Invalid blending: ",P);break}M=null,E=null,R=null,I=null,v.set(0,0,0),S=0,y=P,N=ht}return}Se=Se||re,lt=lt||oe,ct=ct||Ae,(re!==x||Se!==T)&&(s.blendEquationSeparate(be[re],be[Se]),x=re,T=Se),(oe!==M||Ae!==E||lt!==R||ct!==I)&&(s.blendFuncSeparate(Pe[oe],Pe[Ae],Pe[lt],Pe[ct]),M=oe,E=Ae,R=lt,I=ct),(Bt.equals(v)===!1||Qt!==S)&&(s.blendColor(Bt.r,Bt.g,Bt.b,Qt),v.copy(Bt),S=Qt),y=P,N=!1}function gt(P,re){P.side===Mt?Ee(s.CULL_FACE):Fe(s.CULL_FACE);let oe=P.side===Yt;re&&(oe=!oe),ke(oe),P.blending===Ns&&P.transparent===!1?me(vi):me(P.blending,P.blendEquation,P.blendSrc,P.blendDst,P.blendEquationAlpha,P.blendSrcAlpha,P.blendDstAlpha,P.blendColor,P.blendAlpha,P.premultipliedAlpha),l.setFunc(P.depthFunc),l.setTest(P.depthTest),l.setMask(P.depthWrite),a.setMask(P.colorWrite);let Ae=P.stencilWrite;c.setTest(Ae),Ae&&(c.setMask(P.stencilWriteMask),c.setFunc(P.stencilFunc,P.stencilRef,P.stencilFuncMask),c.setOp(P.stencilFail,P.stencilZFail,P.stencilZPass)),B(P.polygonOffset,P.polygonOffsetFactor,P.polygonOffsetUnits),P.alphaToCoverage===!0?Fe(s.SAMPLE_ALPHA_TO_COVERAGE):Ee(s.SAMPLE_ALPHA_TO_COVERAGE)}function ke(P){V!==P&&(P?s.frontFace(s.CW):s.frontFace(s.CCW),V=P)}function A(P){P!==Ip?(Fe(s.CULL_FACE),P!==ee&&(P===eu?s.cullFace(s.BACK):P===Dp?s.cullFace(s.FRONT):s.cullFace(s.FRONT_AND_BACK))):Ee(s.CULL_FACE),ee=P}function b(P){P!==L&&(W&&s.lineWidth(P),L=P)}function B(P,re,oe){P?(Fe(s.POLYGON_OFFSET_FILL),(U!==re||G!==oe)&&(s.polygonOffset(re,oe),U=re,G=oe)):Ee(s.POLYGON_OFFSET_FILL)}function J(P){P?Fe(s.SCISSOR_TEST):Ee(s.SCISSOR_TEST)}function Z(P){P===void 0&&(P=s.TEXTURE0+q-1),j!==P&&(s.activeTexture(P),j=P)}function Q(P,re,oe){oe===void 0&&(j===null?oe=s.TEXTURE0+q-1:oe=j);let Ae=ie[oe];Ae===void 0&&(Ae={type:void 0,texture:void 0},ie[oe]=Ae),(Ae.type!==P||Ae.texture!==re)&&(j!==oe&&(s.activeTexture(oe),j=oe),s.bindTexture(P,re||De[P]),Ae.type=P,Ae.texture=re)}function ge(){let P=ie[j];P!==void 0&&P.type!==void 0&&(s.bindTexture(P.type,null),P.type=void 0,P.texture=void 0)}function ae(){try{s.compressedTexImage2D.apply(s,arguments)}catch(P){console.error("THREE.WebGLState:",P)}}function de(){try{s.compressedTexImage3D.apply(s,arguments)}catch(P){console.error("THREE.WebGLState:",P)}}function we(){try{s.texSubImage2D.apply(s,arguments)}catch(P){console.error("THREE.WebGLState:",P)}}function ze(){try{s.texSubImage3D.apply(s,arguments)}catch(P){console.error("THREE.WebGLState:",P)}}function $(){try{s.compressedTexSubImage2D.apply(s,arguments)}catch(P){console.error("THREE.WebGLState:",P)}}function nt(){try{s.compressedTexSubImage3D.apply(s,arguments)}catch(P){console.error("THREE.WebGLState:",P)}}function qe(){try{s.texStorage2D.apply(s,arguments)}catch(P){console.error("THREE.WebGLState:",P)}}function Ce(){try{s.texStorage3D.apply(s,arguments)}catch(P){console.error("THREE.WebGLState:",P)}}function Me(){try{s.texImage2D.apply(s,arguments)}catch(P){console.error("THREE.WebGLState:",P)}}function pe(){try{s.texImage3D.apply(s,arguments)}catch(P){console.error("THREE.WebGLState:",P)}}function Be(P){ce.equals(P)===!1&&(s.scissor(P.x,P.y,P.z,P.w),ce.copy(P))}function et(P){ye.equals(P)===!1&&(s.viewport(P.x,P.y,P.z,P.w),ye.copy(P))}function yt(P,re){let oe=u.get(re);oe===void 0&&(oe=new WeakMap,u.set(re,oe));let Ae=oe.get(P);Ae===void 0&&(Ae=s.getUniformBlockIndex(re,P.name),oe.set(P,Ae))}function Ve(P,re){let Ae=u.get(re).get(P);h.get(re)!==Ae&&(s.uniformBlockBinding(re,Ae,P.__bindingPointIndex),h.set(re,Ae))}function te(){s.disable(s.BLEND),s.disable(s.CULL_FACE),s.disable(s.DEPTH_TEST),s.disable(s.POLYGON_OFFSET_FILL),s.disable(s.SCISSOR_TEST),s.disable(s.STENCIL_TEST),s.disable(s.SAMPLE_ALPHA_TO_COVERAGE),s.blendEquation(s.FUNC_ADD),s.blendFunc(s.ONE,s.ZERO),s.blendFuncSeparate(s.ONE,s.ZERO,s.ONE,s.ZERO),s.blendColor(0,0,0,0),s.colorMask(!0,!0,!0,!0),s.clearColor(0,0,0,0),s.depthMask(!0),s.depthFunc(s.LESS),s.clearDepth(1),s.stencilMask(4294967295),s.stencilFunc(s.ALWAYS,0,4294967295),s.stencilOp(s.KEEP,s.KEEP,s.KEEP),s.clearStencil(0),s.cullFace(s.BACK),s.frontFace(s.CCW),s.polygonOffset(0,0),s.activeTexture(s.TEXTURE0),s.bindFramebuffer(s.FRAMEBUFFER,null),n===!0&&(s.bindFramebuffer(s.DRAW_FRAMEBUFFER,null),s.bindFramebuffer(s.READ_FRAMEBUFFER,null)),s.useProgram(null),s.lineWidth(1),s.scissor(0,0,s.canvas.width,s.canvas.height),s.viewport(0,0,s.canvas.width,s.canvas.height),f={},j=null,ie={},d={},g=new WeakMap,_=[],m=null,p=!1,y=null,x=null,M=null,E=null,T=null,R=null,I=null,v=new fe(0,0,0),S=0,N=!1,V=null,ee=null,L=null,U=null,G=null,ce.set(0,0,s.canvas.width,s.canvas.height),ye.set(0,0,s.canvas.width,s.canvas.height),a.reset(),l.reset(),c.reset()}return{buffers:{color:a,depth:l,stencil:c},enable:Fe,disable:Ee,bindFramebuffer:Ke,drawBuffers:O,useProgram:Jt,setBlending:me,setMaterial:gt,setFlipSided:ke,setCullFace:A,setLineWidth:b,setPolygonOffset:B,setScissorTest:J,activeTexture:Z,bindTexture:Q,unbindTexture:ge,compressedTexImage2D:ae,compressedTexImage3D:de,texImage2D:Me,texImage3D:pe,updateUBOMapping:yt,uniformBlockBinding:Ve,texStorage2D:qe,texStorage3D:Ce,texSubImage2D:we,texSubImage3D:ze,compressedTexSubImage2D:$,compressedTexSubImage3D:nt,scissor:Be,viewport:et,reset:te}}function Ny(s,e,t,n,i,r,o){let a=i.isWebGL2,l=e.has("WEBGL_multisampled_render_to_texture")?e.get("WEBGL_multisampled_render_to_texture"):null,c=typeof navigator=="undefined"?!1:/OculusBrowser/g.test(navigator.userAgent),h=new WeakMap,u,f=new WeakMap,d=!1;try{d=typeof OffscreenCanvas!="undefined"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch(A){}function g(A,b){return d?new OffscreenCanvas(A,b):Rr("canvas")}function _(A,b,B,J){let Z=1;if((A.width>J||A.height>J)&&(Z=J/Math.max(A.width,A.height)),Z<1||b===!0)if(typeof HTMLImageElement!="undefined"&&A instanceof HTMLImageElement||typeof HTMLCanvasElement!="undefined"&&A instanceof HTMLCanvasElement||typeof ImageBitmap!="undefined"&&A instanceof ImageBitmap){let Q=b?Oo:Math.floor,ge=Q(Z*A.width),ae=Q(Z*A.height);u===void 0&&(u=g(ge,ae));let de=B?g(ge,ae):u;return de.width=ge,de.height=ae,de.getContext("2d").drawImage(A,0,0,ge,ae),console.warn("THREE.WebGLRenderer: Texture has been resized from ("+A.width+"x"+A.height+") to ("+ge+"x"+ae+")."),de}else return"data"in A&&console.warn("THREE.WebGLRenderer: Image in DataTexture is too big ("+A.width+"x"+A.height+")."),A;return A}function m(A){return Gl(A.width)&&Gl(A.height)}function p(A){return a?!1:A.wrapS!==mn||A.wrapT!==mn||A.minFilter!==Je&&A.minFilter!==dt}function y(A,b){return A.generateMipmaps&&b&&A.minFilter!==Je&&A.minFilter!==dt}function x(A){s.generateMipmap(A)}function M(A,b,B,J,Z=!1){if(a===!1)return b;if(A!==null){if(s[A]!==void 0)return s[A];console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '"+A+"'")}let Q=b;if(b===s.RED&&(B===s.FLOAT&&(Q=s.R32F),B===s.HALF_FLOAT&&(Q=s.R16F),B===s.UNSIGNED_BYTE&&(Q=s.R8)),b===s.RED_INTEGER&&(B===s.UNSIGNED_BYTE&&(Q=s.R8UI),B===s.UNSIGNED_SHORT&&(Q=s.R16UI),B===s.UNSIGNED_INT&&(Q=s.R32UI),B===s.BYTE&&(Q=s.R8I),B===s.SHORT&&(Q=s.R16I),B===s.INT&&(Q=s.R32I)),b===s.RG&&(B===s.FLOAT&&(Q=s.RG32F),B===s.HALF_FLOAT&&(Q=s.RG16F),B===s.UNSIGNED_BYTE&&(Q=s.RG8)),b===s.RGBA){let ge=Z?Io:Ze.getTransfer(J);B===s.FLOAT&&(Q=s.RGBA32F),B===s.HALF_FLOAT&&(Q=s.RGBA16F),B===s.UNSIGNED_BYTE&&(Q=ge===ut?s.SRGB8_ALPHA8:s.RGBA8),B===s.UNSIGNED_SHORT_4_4_4_4&&(Q=s.RGBA4),B===s.UNSIGNED_SHORT_5_5_5_1&&(Q=s.RGB5_A1)}return(Q===s.R16F||Q===s.R32F||Q===s.RG16F||Q===s.RG32F||Q===s.RGBA16F||Q===s.RGBA32F)&&e.get("EXT_color_buffer_float"),Q}function E(A,b,B){return y(A,B)===!0||A.isFramebufferTexture&&A.minFilter!==Je&&A.minFilter!==dt?Math.log2(Math.max(b.width,b.height))+1:A.mipmaps!==void 0&&A.mipmaps.length>0?A.mipmaps.length:A.isCompressedTexture&&Array.isArray(A.image)?b.mipmaps.length:1}function T(A){return A===Je||A===Po||A===Zi?s.NEAREST:s.LINEAR}function R(A){let b=A.target;b.removeEventListener("dispose",R),v(b),b.isVideoTexture&&h.delete(b)}function I(A){let b=A.target;b.removeEventListener("dispose",I),N(b)}function v(A){let b=n.get(A);if(b.__webglInit===void 0)return;let B=A.source,J=f.get(B);if(J){let Z=J[b.__cacheKey];Z.usedTimes--,Z.usedTimes===0&&S(A),Object.keys(J).length===0&&f.delete(B)}n.remove(A)}function S(A){let b=n.get(A);s.deleteTexture(b.__webglTexture);let B=A.source,J=f.get(B);delete J[b.__cacheKey],o.memory.textures--}function N(A){let b=A.texture,B=n.get(A),J=n.get(b);if(J.__webglTexture!==void 0&&(s.deleteTexture(J.__webglTexture),o.memory.textures--),A.depthTexture&&A.depthTexture.dispose(),A.isWebGLCubeRenderTarget)for(let Z=0;Z<6;Z++){if(Array.isArray(B.__webglFramebuffer[Z]))for(let Q=0;Q<B.__webglFramebuffer[Z].length;Q++)s.deleteFramebuffer(B.__webglFramebuffer[Z][Q]);else s.deleteFramebuffer(B.__webglFramebuffer[Z]);B.__webglDepthbuffer&&s.deleteRenderbuffer(B.__webglDepthbuffer[Z])}else{if(Array.isArray(B.__webglFramebuffer))for(let Z=0;Z<B.__webglFramebuffer.length;Z++)s.deleteFramebuffer(B.__webglFramebuffer[Z]);else s.deleteFramebuffer(B.__webglFramebuffer);if(B.__webglDepthbuffer&&s.deleteRenderbuffer(B.__webglDepthbuffer),B.__webglMultisampledFramebuffer&&s.deleteFramebuffer(B.__webglMultisampledFramebuffer),B.__webglColorRenderbuffer)for(let Z=0;Z<B.__webglColorRenderbuffer.length;Z++)B.__webglColorRenderbuffer[Z]&&s.deleteRenderbuffer(B.__webglColorRenderbuffer[Z]);B.__webglDepthRenderbuffer&&s.deleteRenderbuffer(B.__webglDepthRenderbuffer)}if(A.isWebGLMultipleRenderTargets)for(let Z=0,Q=b.length;Z<Q;Z++){let ge=n.get(b[Z]);ge.__webglTexture&&(s.deleteTexture(ge.__webglTexture),o.memory.textures--),n.remove(b[Z])}n.remove(b),n.remove(A)}let V=0;function ee(){V=0}function L(){let A=V;return A>=i.maxTextures&&console.warn("THREE.WebGLTextures: Trying to use "+A+" texture units while this GPU supports only "+i.maxTextures),V+=1,A}function U(A){let b=[];return b.push(A.wrapS),b.push(A.wrapT),b.push(A.wrapR||0),b.push(A.magFilter),b.push(A.minFilter),b.push(A.anisotropy),b.push(A.internalFormat),b.push(A.format),b.push(A.type),b.push(A.generateMipmaps),b.push(A.premultiplyAlpha),b.push(A.flipY),b.push(A.unpackAlignment),b.push(A.colorSpace),b.join()}function G(A,b){let B=n.get(A);if(A.isVideoTexture&&gt(A),A.isRenderTargetTexture===!1&&A.version>0&&B.__version!==A.version){let J=A.image;if(J===null)console.warn("THREE.WebGLRenderer: Texture marked for update but no image data found.");else if(J.complete===!1)console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete");else{ce(B,A,b);return}}t.bindTexture(s.TEXTURE_2D,B.__webglTexture,s.TEXTURE0+b)}function q(A,b){let B=n.get(A);if(A.version>0&&B.__version!==A.version){ce(B,A,b);return}t.bindTexture(s.TEXTURE_2D_ARRAY,B.__webglTexture,s.TEXTURE0+b)}function W(A,b){let B=n.get(A);if(A.version>0&&B.__version!==A.version){ce(B,A,b);return}t.bindTexture(s.TEXTURE_3D,B.__webglTexture,s.TEXTURE0+b)}function X(A,b){let B=n.get(A);if(A.version>0&&B.__version!==A.version){ye(B,A,b);return}t.bindTexture(s.TEXTURE_CUBE_MAP,B.__webglTexture,s.TEXTURE0+b)}let Y={[In]:s.REPEAT,[mn]:s.CLAMP_TO_EDGE,[Er]:s.MIRRORED_REPEAT},j={[Je]:s.NEAREST,[Po]:s.NEAREST_MIPMAP_NEAREST,[Zi]:s.NEAREST_MIPMAP_LINEAR,[dt]:s.LINEAR,[vc]:s.LINEAR_MIPMAP_NEAREST,[zn]:s.LINEAR_MIPMAP_LINEAR},ie={[wm]:s.NEVER,[Lm]:s.ALWAYS,[Em]:s.LESS,[jf]:s.LEQUAL,[Am]:s.EQUAL,[Pm]:s.GEQUAL,[Rm]:s.GREATER,[Cm]:s.NOTEQUAL};function H(A,b,B){if(B?(s.texParameteri(A,s.TEXTURE_WRAP_S,Y[b.wrapS]),s.texParameteri(A,s.TEXTURE_WRAP_T,Y[b.wrapT]),(A===s.TEXTURE_3D||A===s.TEXTURE_2D_ARRAY)&&s.texParameteri(A,s.TEXTURE_WRAP_R,Y[b.wrapR]),s.texParameteri(A,s.TEXTURE_MAG_FILTER,j[b.magFilter]),s.texParameteri(A,s.TEXTURE_MIN_FILTER,j[b.minFilter])):(s.texParameteri(A,s.TEXTURE_WRAP_S,s.CLAMP_TO_EDGE),s.texParameteri(A,s.TEXTURE_WRAP_T,s.CLAMP_TO_EDGE),(A===s.TEXTURE_3D||A===s.TEXTURE_2D_ARRAY)&&s.texParameteri(A,s.TEXTURE_WRAP_R,s.CLAMP_TO_EDGE),(b.wrapS!==mn||b.wrapT!==mn)&&console.warn("THREE.WebGLRenderer: Texture is not power of two. Texture.wrapS and Texture.wrapT should be set to THREE.ClampToEdgeWrapping."),s.texParameteri(A,s.TEXTURE_MAG_FILTER,T(b.magFilter)),s.texParameteri(A,s.TEXTURE_MIN_FILTER,T(b.minFilter)),b.minFilter!==Je&&b.minFilter!==dt&&console.warn("THREE.WebGLRenderer: Texture is not power of two. Texture.minFilter should be set to THREE.NearestFilter or THREE.LinearFilter.")),b.compareFunction&&(s.texParameteri(A,s.TEXTURE_COMPARE_MODE,s.COMPARE_REF_TO_TEXTURE),s.texParameteri(A,s.TEXTURE_COMPARE_FUNC,ie[b.compareFunction])),e.has("EXT_texture_filter_anisotropic")===!0){let J=e.get("EXT_texture_filter_anisotropic");if(b.magFilter===Je||b.minFilter!==Zi&&b.minFilter!==zn||b.type===ti&&e.has("OES_texture_float_linear")===!1||a===!1&&b.type===Ar&&e.has("OES_texture_half_float_linear")===!1)return;(b.anisotropy>1||n.get(b).__currentAnisotropy)&&(s.texParameterf(A,J.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(b.anisotropy,i.getMaxAnisotropy())),n.get(b).__currentAnisotropy=b.anisotropy)}}function K(A,b){let B=!1;A.__webglInit===void 0&&(A.__webglInit=!0,b.addEventListener("dispose",R));let J=b.source,Z=f.get(J);Z===void 0&&(Z={},f.set(J,Z));let Q=U(b);if(Q!==A.__cacheKey){Z[Q]===void 0&&(Z[Q]={texture:s.createTexture(),usedTimes:0},o.memory.textures++,B=!0),Z[Q].usedTimes++;let ge=Z[A.__cacheKey];ge!==void 0&&(Z[A.__cacheKey].usedTimes--,ge.usedTimes===0&&S(b)),A.__cacheKey=Q,A.__webglTexture=Z[Q].texture}return B}function ce(A,b,B){let J=s.TEXTURE_2D;(b.isDataArrayTexture||b.isCompressedArrayTexture)&&(J=s.TEXTURE_2D_ARRAY),b.isData3DTexture&&(J=s.TEXTURE_3D);let Z=K(A,b),Q=b.source;t.bindTexture(J,A.__webglTexture,s.TEXTURE0+B);let ge=n.get(Q);if(Q.version!==ge.__version||Z===!0){t.activeTexture(s.TEXTURE0+B);let ae=Ze.getPrimaries(Ze.workingColorSpace),de=b.colorSpace===bt?null:Ze.getPrimaries(b.colorSpace),we=b.colorSpace===bt||ae===de?s.NONE:s.BROWSER_DEFAULT_WEBGL;s.pixelStorei(s.UNPACK_FLIP_Y_WEBGL,b.flipY),s.pixelStorei(s.UNPACK_PREMULTIPLY_ALPHA_WEBGL,b.premultiplyAlpha),s.pixelStorei(s.UNPACK_ALIGNMENT,b.unpackAlignment),s.pixelStorei(s.UNPACK_COLORSPACE_CONVERSION_WEBGL,we);let ze=p(b)&&m(b.image)===!1,$=_(b.image,ze,!1,i.maxTextureSize);$=ke(b,$);let nt=m($)||a,qe=r.convert(b.format,b.colorSpace),Ce=r.convert(b.type),Me=M(b.internalFormat,qe,Ce,b.colorSpace,b.isVideoTexture);H(J,b,nt);let pe,Be=b.mipmaps,et=a&&b.isVideoTexture!==!0&&Me!==Kf,yt=ge.__version===void 0||Z===!0,Ve=E(b,$,nt);if(b.isDepthTexture)Me=s.DEPTH_COMPONENT,a?b.type===ti?Me=s.DEPTH_COMPONENT32F:b.type===xi?Me=s.DEPTH_COMPONENT24:b.type===ji?Me=s.DEPTH24_STENCIL8:Me=s.DEPTH_COMPONENT16:b.type===ti&&console.error("WebGLRenderer: Floating point depth texture requires WebGL2."),b.format===Ji&&Me===s.DEPTH_COMPONENT&&b.type!==Mc&&b.type!==xi&&(console.warn("THREE.WebGLRenderer: Use UnsignedShortType or UnsignedIntType for DepthFormat DepthTexture."),b.type=xi,Ce=r.convert(b.type)),b.format===ks&&Me===s.DEPTH_COMPONENT&&(Me=s.DEPTH_STENCIL,b.type!==ji&&(console.warn("THREE.WebGLRenderer: Use UnsignedInt248Type for DepthStencilFormat DepthTexture."),b.type=ji,Ce=r.convert(b.type))),yt&&(et?t.texStorage2D(s.TEXTURE_2D,1,Me,$.width,$.height):t.texImage2D(s.TEXTURE_2D,0,Me,$.width,$.height,0,qe,Ce,null));else if(b.isDataTexture)if(Be.length>0&&nt){et&&yt&&t.texStorage2D(s.TEXTURE_2D,Ve,Me,Be[0].width,Be[0].height);for(let te=0,P=Be.length;te<P;te++)pe=Be[te],et?t.texSubImage2D(s.TEXTURE_2D,te,0,0,pe.width,pe.height,qe,Ce,pe.data):t.texImage2D(s.TEXTURE_2D,te,Me,pe.width,pe.height,0,qe,Ce,pe.data);b.generateMipmaps=!1}else et?(yt&&t.texStorage2D(s.TEXTURE_2D,Ve,Me,$.width,$.height),t.texSubImage2D(s.TEXTURE_2D,0,0,0,$.width,$.height,qe,Ce,$.data)):t.texImage2D(s.TEXTURE_2D,0,Me,$.width,$.height,0,qe,Ce,$.data);else if(b.isCompressedTexture)if(b.isCompressedArrayTexture){et&&yt&&t.texStorage3D(s.TEXTURE_2D_ARRAY,Ve,Me,Be[0].width,Be[0].height,$.depth);for(let te=0,P=Be.length;te<P;te++)pe=Be[te],b.format!==cn?qe!==null?et?t.compressedTexSubImage3D(s.TEXTURE_2D_ARRAY,te,0,0,0,pe.width,pe.height,$.depth,qe,pe.data,0,0):t.compressedTexImage3D(s.TEXTURE_2D_ARRAY,te,Me,pe.width,pe.height,$.depth,0,pe.data,0,0):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):et?t.texSubImage3D(s.TEXTURE_2D_ARRAY,te,0,0,0,pe.width,pe.height,$.depth,qe,Ce,pe.data):t.texImage3D(s.TEXTURE_2D_ARRAY,te,Me,pe.width,pe.height,$.depth,0,qe,Ce,pe.data)}else{et&&yt&&t.texStorage2D(s.TEXTURE_2D,Ve,Me,Be[0].width,Be[0].height);for(let te=0,P=Be.length;te<P;te++)pe=Be[te],b.format!==cn?qe!==null?et?t.compressedTexSubImage2D(s.TEXTURE_2D,te,0,0,pe.width,pe.height,qe,pe.data):t.compressedTexImage2D(s.TEXTURE_2D,te,Me,pe.width,pe.height,0,pe.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):et?t.texSubImage2D(s.TEXTURE_2D,te,0,0,pe.width,pe.height,qe,Ce,pe.data):t.texImage2D(s.TEXTURE_2D,te,Me,pe.width,pe.height,0,qe,Ce,pe.data)}else if(b.isDataArrayTexture)et?(yt&&t.texStorage3D(s.TEXTURE_2D_ARRAY,Ve,Me,$.width,$.height,$.depth),t.texSubImage3D(s.TEXTURE_2D_ARRAY,0,0,0,0,$.width,$.height,$.depth,qe,Ce,$.data)):t.texImage3D(s.TEXTURE_2D_ARRAY,0,Me,$.width,$.height,$.depth,0,qe,Ce,$.data);else if(b.isData3DTexture)et?(yt&&t.texStorage3D(s.TEXTURE_3D,Ve,Me,$.width,$.height,$.depth),t.texSubImage3D(s.TEXTURE_3D,0,0,0,0,$.width,$.height,$.depth,qe,Ce,$.data)):t.texImage3D(s.TEXTURE_3D,0,Me,$.width,$.height,$.depth,0,qe,Ce,$.data);else if(b.isFramebufferTexture){if(yt)if(et)t.texStorage2D(s.TEXTURE_2D,Ve,Me,$.width,$.height);else{let te=$.width,P=$.height;for(let re=0;re<Ve;re++)t.texImage2D(s.TEXTURE_2D,re,Me,te,P,0,qe,Ce,null),te>>=1,P>>=1}}else if(Be.length>0&&nt){et&&yt&&t.texStorage2D(s.TEXTURE_2D,Ve,Me,Be[0].width,Be[0].height);for(let te=0,P=Be.length;te<P;te++)pe=Be[te],et?t.texSubImage2D(s.TEXTURE_2D,te,0,0,qe,Ce,pe):t.texImage2D(s.TEXTURE_2D,te,Me,qe,Ce,pe);b.generateMipmaps=!1}else et?(yt&&t.texStorage2D(s.TEXTURE_2D,Ve,Me,$.width,$.height),t.texSubImage2D(s.TEXTURE_2D,0,0,0,qe,Ce,$)):t.texImage2D(s.TEXTURE_2D,0,Me,qe,Ce,$);y(b,nt)&&x(J),ge.__version=Q.version,b.onUpdate&&b.onUpdate(b)}A.__version=b.version}function ye(A,b,B){if(b.image.length!==6)return;let J=K(A,b),Z=b.source;t.bindTexture(s.TEXTURE_CUBE_MAP,A.__webglTexture,s.TEXTURE0+B);let Q=n.get(Z);if(Z.version!==Q.__version||J===!0){t.activeTexture(s.TEXTURE0+B);let ge=Ze.getPrimaries(Ze.workingColorSpace),ae=b.colorSpace===bt?null:Ze.getPrimaries(b.colorSpace),de=b.colorSpace===bt||ge===ae?s.NONE:s.BROWSER_DEFAULT_WEBGL;s.pixelStorei(s.UNPACK_FLIP_Y_WEBGL,b.flipY),s.pixelStorei(s.UNPACK_PREMULTIPLY_ALPHA_WEBGL,b.premultiplyAlpha),s.pixelStorei(s.UNPACK_ALIGNMENT,b.unpackAlignment),s.pixelStorei(s.UNPACK_COLORSPACE_CONVERSION_WEBGL,de);let we=b.isCompressedTexture||b.image[0].isCompressedTexture,ze=b.image[0]&&b.image[0].isDataTexture,$=[];for(let te=0;te<6;te++)!we&&!ze?$[te]=_(b.image[te],!1,!0,i.maxCubemapSize):$[te]=ze?b.image[te].image:b.image[te],$[te]=ke(b,$[te]);let nt=$[0],qe=m(nt)||a,Ce=r.convert(b.format,b.colorSpace),Me=r.convert(b.type),pe=M(b.internalFormat,Ce,Me,b.colorSpace),Be=a&&b.isVideoTexture!==!0,et=Q.__version===void 0||J===!0,yt=E(b,nt,qe);H(s.TEXTURE_CUBE_MAP,b,qe);let Ve;if(we){Be&&et&&t.texStorage2D(s.TEXTURE_CUBE_MAP,yt,pe,nt.width,nt.height);for(let te=0;te<6;te++){Ve=$[te].mipmaps;for(let P=0;P<Ve.length;P++){let re=Ve[P];b.format!==cn?Ce!==null?Be?t.compressedTexSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+te,P,0,0,re.width,re.height,Ce,re.data):t.compressedTexImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+te,P,pe,re.width,re.height,0,re.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):Be?t.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+te,P,0,0,re.width,re.height,Ce,Me,re.data):t.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+te,P,pe,re.width,re.height,0,Ce,Me,re.data)}}}else{Ve=b.mipmaps,Be&&et&&(Ve.length>0&&yt++,t.texStorage2D(s.TEXTURE_CUBE_MAP,yt,pe,$[0].width,$[0].height));for(let te=0;te<6;te++)if(ze){Be?t.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+te,0,0,0,$[te].width,$[te].height,Ce,Me,$[te].data):t.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+te,0,pe,$[te].width,$[te].height,0,Ce,Me,$[te].data);for(let P=0;P<Ve.length;P++){let oe=Ve[P].image[te].image;Be?t.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+te,P+1,0,0,oe.width,oe.height,Ce,Me,oe.data):t.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+te,P+1,pe,oe.width,oe.height,0,Ce,Me,oe.data)}}else{Be?t.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+te,0,0,0,Ce,Me,$[te]):t.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+te,0,pe,Ce,Me,$[te]);for(let P=0;P<Ve.length;P++){let re=Ve[P];Be?t.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+te,P+1,0,0,Ce,Me,re.image[te]):t.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+te,P+1,pe,Ce,Me,re.image[te])}}}y(b,qe)&&x(s.TEXTURE_CUBE_MAP),Q.__version=Z.version,b.onUpdate&&b.onUpdate(b)}A.__version=b.version}function xe(A,b,B,J,Z,Q){let ge=r.convert(B.format,B.colorSpace),ae=r.convert(B.type),de=M(B.internalFormat,ge,ae,B.colorSpace);if(!n.get(b).__hasExternalTextures){let ze=Math.max(1,b.width>>Q),$=Math.max(1,b.height>>Q);Z===s.TEXTURE_3D||Z===s.TEXTURE_2D_ARRAY?t.texImage3D(Z,Q,de,ze,$,b.depth,0,ge,ae,null):t.texImage2D(Z,Q,de,ze,$,0,ge,ae,null)}t.bindFramebuffer(s.FRAMEBUFFER,A),me(b)?l.framebufferTexture2DMultisampleEXT(s.FRAMEBUFFER,J,Z,n.get(B).__webglTexture,0,Pe(b)):(Z===s.TEXTURE_2D||Z>=s.TEXTURE_CUBE_MAP_POSITIVE_X&&Z<=s.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&s.framebufferTexture2D(s.FRAMEBUFFER,J,Z,n.get(B).__webglTexture,Q),t.bindFramebuffer(s.FRAMEBUFFER,null)}function De(A,b,B){if(s.bindRenderbuffer(s.RENDERBUFFER,A),b.depthBuffer&&!b.stencilBuffer){let J=a===!0?s.DEPTH_COMPONENT24:s.DEPTH_COMPONENT16;if(B||me(b)){let Z=b.depthTexture;Z&&Z.isDepthTexture&&(Z.type===ti?J=s.DEPTH_COMPONENT32F:Z.type===xi&&(J=s.DEPTH_COMPONENT24));let Q=Pe(b);me(b)?l.renderbufferStorageMultisampleEXT(s.RENDERBUFFER,Q,J,b.width,b.height):s.renderbufferStorageMultisample(s.RENDERBUFFER,Q,J,b.width,b.height)}else s.renderbufferStorage(s.RENDERBUFFER,J,b.width,b.height);s.framebufferRenderbuffer(s.FRAMEBUFFER,s.DEPTH_ATTACHMENT,s.RENDERBUFFER,A)}else if(b.depthBuffer&&b.stencilBuffer){let J=Pe(b);B&&me(b)===!1?s.renderbufferStorageMultisample(s.RENDERBUFFER,J,s.DEPTH24_STENCIL8,b.width,b.height):me(b)?l.renderbufferStorageMultisampleEXT(s.RENDERBUFFER,J,s.DEPTH24_STENCIL8,b.width,b.height):s.renderbufferStorage(s.RENDERBUFFER,s.DEPTH_STENCIL,b.width,b.height),s.framebufferRenderbuffer(s.FRAMEBUFFER,s.DEPTH_STENCIL_ATTACHMENT,s.RENDERBUFFER,A)}else{let J=b.isWebGLMultipleRenderTargets===!0?b.texture:[b.texture];for(let Z=0;Z<J.length;Z++){let Q=J[Z],ge=r.convert(Q.format,Q.colorSpace),ae=r.convert(Q.type),de=M(Q.internalFormat,ge,ae,Q.colorSpace),we=Pe(b);B&&me(b)===!1?s.renderbufferStorageMultisample(s.RENDERBUFFER,we,de,b.width,b.height):me(b)?l.renderbufferStorageMultisampleEXT(s.RENDERBUFFER,we,de,b.width,b.height):s.renderbufferStorage(s.RENDERBUFFER,de,b.width,b.height)}}s.bindRenderbuffer(s.RENDERBUFFER,null)}function Fe(A,b){if(b&&b.isWebGLCubeRenderTarget)throw new Error("Depth Texture with cube render targets is not supported");if(t.bindFramebuffer(s.FRAMEBUFFER,A),!(b.depthTexture&&b.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");(!n.get(b.depthTexture).__webglTexture||b.depthTexture.image.width!==b.width||b.depthTexture.image.height!==b.height)&&(b.depthTexture.image.width=b.width,b.depthTexture.image.height=b.height,b.depthTexture.needsUpdate=!0),G(b.depthTexture,0);let J=n.get(b.depthTexture).__webglTexture,Z=Pe(b);if(b.depthTexture.format===Ji)me(b)?l.framebufferTexture2DMultisampleEXT(s.FRAMEBUFFER,s.DEPTH_ATTACHMENT,s.TEXTURE_2D,J,0,Z):s.framebufferTexture2D(s.FRAMEBUFFER,s.DEPTH_ATTACHMENT,s.TEXTURE_2D,J,0);else if(b.depthTexture.format===ks)me(b)?l.framebufferTexture2DMultisampleEXT(s.FRAMEBUFFER,s.DEPTH_STENCIL_ATTACHMENT,s.TEXTURE_2D,J,0,Z):s.framebufferTexture2D(s.FRAMEBUFFER,s.DEPTH_STENCIL_ATTACHMENT,s.TEXTURE_2D,J,0);else throw new Error("Unknown depthTexture format")}function Ee(A){let b=n.get(A),B=A.isWebGLCubeRenderTarget===!0;if(A.depthTexture&&!b.__autoAllocateDepthBuffer){if(B)throw new Error("target.depthTexture not supported in Cube render targets");Fe(b.__webglFramebuffer,A)}else if(B){b.__webglDepthbuffer=[];for(let J=0;J<6;J++)t.bindFramebuffer(s.FRAMEBUFFER,b.__webglFramebuffer[J]),b.__webglDepthbuffer[J]=s.createRenderbuffer(),De(b.__webglDepthbuffer[J],A,!1)}else t.bindFramebuffer(s.FRAMEBUFFER,b.__webglFramebuffer),b.__webglDepthbuffer=s.createRenderbuffer(),De(b.__webglDepthbuffer,A,!1);t.bindFramebuffer(s.FRAMEBUFFER,null)}function Ke(A,b,B){let J=n.get(A);b!==void 0&&xe(J.__webglFramebuffer,A,A.texture,s.COLOR_ATTACHMENT0,s.TEXTURE_2D,0),B!==void 0&&Ee(A)}function O(A){let b=A.texture,B=n.get(A),J=n.get(b);A.addEventListener("dispose",I),A.isWebGLMultipleRenderTargets!==!0&&(J.__webglTexture===void 0&&(J.__webglTexture=s.createTexture()),J.__version=b.version,o.memory.textures++);let Z=A.isWebGLCubeRenderTarget===!0,Q=A.isWebGLMultipleRenderTargets===!0,ge=m(A)||a;if(Z){B.__webglFramebuffer=[];for(let ae=0;ae<6;ae++)if(a&&b.mipmaps&&b.mipmaps.length>0){B.__webglFramebuffer[ae]=[];for(let de=0;de<b.mipmaps.length;de++)B.__webglFramebuffer[ae][de]=s.createFramebuffer()}else B.__webglFramebuffer[ae]=s.createFramebuffer()}else{if(a&&b.mipmaps&&b.mipmaps.length>0){B.__webglFramebuffer=[];for(let ae=0;ae<b.mipmaps.length;ae++)B.__webglFramebuffer[ae]=s.createFramebuffer()}else B.__webglFramebuffer=s.createFramebuffer();if(Q)if(i.drawBuffers){let ae=A.texture;for(let de=0,we=ae.length;de<we;de++){let ze=n.get(ae[de]);ze.__webglTexture===void 0&&(ze.__webglTexture=s.createTexture(),o.memory.textures++)}}else console.warn("THREE.WebGLRenderer: WebGLMultipleRenderTargets can only be used with WebGL2 or WEBGL_draw_buffers extension.");if(a&&A.samples>0&&me(A)===!1){let ae=Q?b:[b];B.__webglMultisampledFramebuffer=s.createFramebuffer(),B.__webglColorRenderbuffer=[],t.bindFramebuffer(s.FRAMEBUFFER,B.__webglMultisampledFramebuffer);for(let de=0;de<ae.length;de++){let we=ae[de];B.__webglColorRenderbuffer[de]=s.createRenderbuffer(),s.bindRenderbuffer(s.RENDERBUFFER,B.__webglColorRenderbuffer[de]);let ze=r.convert(we.format,we.colorSpace),$=r.convert(we.type),nt=M(we.internalFormat,ze,$,we.colorSpace,A.isXRRenderTarget===!0),qe=Pe(A);s.renderbufferStorageMultisample(s.RENDERBUFFER,qe,nt,A.width,A.height),s.framebufferRenderbuffer(s.FRAMEBUFFER,s.COLOR_ATTACHMENT0+de,s.RENDERBUFFER,B.__webglColorRenderbuffer[de])}s.bindRenderbuffer(s.RENDERBUFFER,null),A.depthBuffer&&(B.__webglDepthRenderbuffer=s.createRenderbuffer(),De(B.__webglDepthRenderbuffer,A,!0)),t.bindFramebuffer(s.FRAMEBUFFER,null)}}if(Z){t.bindTexture(s.TEXTURE_CUBE_MAP,J.__webglTexture),H(s.TEXTURE_CUBE_MAP,b,ge);for(let ae=0;ae<6;ae++)if(a&&b.mipmaps&&b.mipmaps.length>0)for(let de=0;de<b.mipmaps.length;de++)xe(B.__webglFramebuffer[ae][de],A,b,s.COLOR_ATTACHMENT0,s.TEXTURE_CUBE_MAP_POSITIVE_X+ae,de);else xe(B.__webglFramebuffer[ae],A,b,s.COLOR_ATTACHMENT0,s.TEXTURE_CUBE_MAP_POSITIVE_X+ae,0);y(b,ge)&&x(s.TEXTURE_CUBE_MAP),t.unbindTexture()}else if(Q){let ae=A.texture;for(let de=0,we=ae.length;de<we;de++){let ze=ae[de],$=n.get(ze);t.bindTexture(s.TEXTURE_2D,$.__webglTexture),H(s.TEXTURE_2D,ze,ge),xe(B.__webglFramebuffer,A,ze,s.COLOR_ATTACHMENT0+de,s.TEXTURE_2D,0),y(ze,ge)&&x(s.TEXTURE_2D)}t.unbindTexture()}else{let ae=s.TEXTURE_2D;if((A.isWebGL3DRenderTarget||A.isWebGLArrayRenderTarget)&&(a?ae=A.isWebGL3DRenderTarget?s.TEXTURE_3D:s.TEXTURE_2D_ARRAY:console.error("THREE.WebGLTextures: THREE.Data3DTexture and THREE.DataArrayTexture only supported with WebGL2.")),t.bindTexture(ae,J.__webglTexture),H(ae,b,ge),a&&b.mipmaps&&b.mipmaps.length>0)for(let de=0;de<b.mipmaps.length;de++)xe(B.__webglFramebuffer[de],A,b,s.COLOR_ATTACHMENT0,ae,de);else xe(B.__webglFramebuffer,A,b,s.COLOR_ATTACHMENT0,ae,0);y(b,ge)&&x(ae),t.unbindTexture()}A.depthBuffer&&Ee(A)}function Jt(A){let b=m(A)||a,B=A.isWebGLMultipleRenderTargets===!0?A.texture:[A.texture];for(let J=0,Z=B.length;J<Z;J++){let Q=B[J];if(y(Q,b)){let ge=A.isWebGLCubeRenderTarget?s.TEXTURE_CUBE_MAP:s.TEXTURE_2D,ae=n.get(Q).__webglTexture;t.bindTexture(ge,ae),x(ge),t.unbindTexture()}}}function be(A){if(a&&A.samples>0&&me(A)===!1){let b=A.isWebGLMultipleRenderTargets?A.texture:[A.texture],B=A.width,J=A.height,Z=s.COLOR_BUFFER_BIT,Q=[],ge=A.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT,ae=n.get(A),de=A.isWebGLMultipleRenderTargets===!0;if(de)for(let we=0;we<b.length;we++)t.bindFramebuffer(s.FRAMEBUFFER,ae.__webglMultisampledFramebuffer),s.framebufferRenderbuffer(s.FRAMEBUFFER,s.COLOR_ATTACHMENT0+we,s.RENDERBUFFER,null),t.bindFramebuffer(s.FRAMEBUFFER,ae.__webglFramebuffer),s.framebufferTexture2D(s.DRAW_FRAMEBUFFER,s.COLOR_ATTACHMENT0+we,s.TEXTURE_2D,null,0);t.bindFramebuffer(s.READ_FRAMEBUFFER,ae.__webglMultisampledFramebuffer),t.bindFramebuffer(s.DRAW_FRAMEBUFFER,ae.__webglFramebuffer);for(let we=0;we<b.length;we++){Q.push(s.COLOR_ATTACHMENT0+we),A.depthBuffer&&Q.push(ge);let ze=ae.__ignoreDepthValues!==void 0?ae.__ignoreDepthValues:!1;if(ze===!1&&(A.depthBuffer&&(Z|=s.DEPTH_BUFFER_BIT),A.stencilBuffer&&(Z|=s.STENCIL_BUFFER_BIT)),de&&s.framebufferRenderbuffer(s.READ_FRAMEBUFFER,s.COLOR_ATTACHMENT0,s.RENDERBUFFER,ae.__webglColorRenderbuffer[we]),ze===!0&&(s.invalidateFramebuffer(s.READ_FRAMEBUFFER,[ge]),s.invalidateFramebuffer(s.DRAW_FRAMEBUFFER,[ge])),de){let $=n.get(b[we]).__webglTexture;s.framebufferTexture2D(s.DRAW_FRAMEBUFFER,s.COLOR_ATTACHMENT0,s.TEXTURE_2D,$,0)}s.blitFramebuffer(0,0,B,J,0,0,B,J,Z,s.NEAREST),c&&s.invalidateFramebuffer(s.READ_FRAMEBUFFER,Q)}if(t.bindFramebuffer(s.READ_FRAMEBUFFER,null),t.bindFramebuffer(s.DRAW_FRAMEBUFFER,null),de)for(let we=0;we<b.length;we++){t.bindFramebuffer(s.FRAMEBUFFER,ae.__webglMultisampledFramebuffer),s.framebufferRenderbuffer(s.FRAMEBUFFER,s.COLOR_ATTACHMENT0+we,s.RENDERBUFFER,ae.__webglColorRenderbuffer[we]);let ze=n.get(b[we]).__webglTexture;t.bindFramebuffer(s.FRAMEBUFFER,ae.__webglFramebuffer),s.framebufferTexture2D(s.DRAW_FRAMEBUFFER,s.COLOR_ATTACHMENT0+we,s.TEXTURE_2D,ze,0)}t.bindFramebuffer(s.DRAW_FRAMEBUFFER,ae.__webglMultisampledFramebuffer)}}function Pe(A){return Math.min(i.maxSamples,A.samples)}function me(A){let b=n.get(A);return a&&A.samples>0&&e.has("WEBGL_multisampled_render_to_texture")===!0&&b.__useRenderToTexture!==!1}function gt(A){let b=o.render.frame;h.get(A)!==b&&(h.set(A,b),A.update())}function ke(A,b){let B=A.colorSpace,J=A.format,Z=A.type;return A.isCompressedTexture===!0||A.isVideoTexture===!0||A.format===Vl||B!==Dt&&B!==bt&&(Ze.getTransfer(B)===ut?a===!1?e.has("EXT_sRGB")===!0&&J===cn?(A.format=Vl,A.minFilter=dt,A.generateMipmaps=!1):b=Fo.sRGBToLinear(b):(J!==cn||Z!==Mi)&&console.warn("THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):console.error("THREE.WebGLTextures: Unsupported texture color space:",B)),b}this.allocateTextureUnit=L,this.resetTextureUnits=ee,this.setTexture2D=G,this.setTexture2DArray=q,this.setTexture3D=W,this.setTextureCube=X,this.rebindTextures=Ke,this.setupRenderTarget=O,this.updateRenderTargetMipmap=Jt,this.updateMultisampleRenderTarget=be,this.setupDepthRenderbuffer=Ee,this.setupFrameBufferTexture=xe,this.useMultisampledRTT=me}function Uy(s,e,t){let n=t.isWebGL2;function i(r,o=bt){let a,l=Ze.getTransfer(o);if(r===Mi)return s.UNSIGNED_BYTE;if(r===Gf)return s.UNSIGNED_SHORT_4_4_4_4;if(r===Wf)return s.UNSIGNED_SHORT_5_5_5_1;if(r===dm)return s.BYTE;if(r===pm)return s.SHORT;if(r===Mc)return s.UNSIGNED_SHORT;if(r===Vf)return s.INT;if(r===xi)return s.UNSIGNED_INT;if(r===ti)return s.FLOAT;if(r===Ar)return n?s.HALF_FLOAT:(a=e.get("OES_texture_half_float"),a!==null?a.HALF_FLOAT_OES:null);if(r===mm)return s.ALPHA;if(r===cn)return s.RGBA;if(r===gm)return s.LUMINANCE;if(r===_m)return s.LUMINANCE_ALPHA;if(r===Ji)return s.DEPTH_COMPONENT;if(r===ks)return s.DEPTH_STENCIL;if(r===Vl)return a=e.get("EXT_sRGB"),a!==null?a.SRGB_ALPHA_EXT:null;if(r===xm)return s.RED;if(r===Xf)return s.RED_INTEGER;if(r===ym)return s.RG;if(r===qf)return s.RG_INTEGER;if(r===Yf)return s.RGBA_INTEGER;if(r===il||r===sl||r===rl||r===ol)if(l===ut)if(a=e.get("WEBGL_compressed_texture_s3tc_srgb"),a!==null){if(r===il)return a.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(r===sl)return a.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(r===rl)return a.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(r===ol)return a.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(a=e.get("WEBGL_compressed_texture_s3tc"),a!==null){if(r===il)return a.COMPRESSED_RGB_S3TC_DXT1_EXT;if(r===sl)return a.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(r===rl)return a.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(r===ol)return a.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(r===ou||r===au||r===lu||r===cu)if(a=e.get("WEBGL_compressed_texture_pvrtc"),a!==null){if(r===ou)return a.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(r===au)return a.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(r===lu)return a.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(r===cu)return a.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(r===Kf)return a=e.get("WEBGL_compressed_texture_etc1"),a!==null?a.COMPRESSED_RGB_ETC1_WEBGL:null;if(r===hu||r===uu)if(a=e.get("WEBGL_compressed_texture_etc"),a!==null){if(r===hu)return l===ut?a.COMPRESSED_SRGB8_ETC2:a.COMPRESSED_RGB8_ETC2;if(r===uu)return l===ut?a.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:a.COMPRESSED_RGBA8_ETC2_EAC}else return null;if(r===fu||r===du||r===pu||r===mu||r===gu||r===_u||r===xu||r===yu||r===vu||r===Mu||r===bu||r===Su||r===Tu||r===wu)if(a=e.get("WEBGL_compressed_texture_astc"),a!==null){if(r===fu)return l===ut?a.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:a.COMPRESSED_RGBA_ASTC_4x4_KHR;if(r===du)return l===ut?a.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:a.COMPRESSED_RGBA_ASTC_5x4_KHR;if(r===pu)return l===ut?a.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:a.COMPRESSED_RGBA_ASTC_5x5_KHR;if(r===mu)return l===ut?a.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:a.COMPRESSED_RGBA_ASTC_6x5_KHR;if(r===gu)return l===ut?a.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:a.COMPRESSED_RGBA_ASTC_6x6_KHR;if(r===_u)return l===ut?a.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:a.COMPRESSED_RGBA_ASTC_8x5_KHR;if(r===xu)return l===ut?a.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:a.COMPRESSED_RGBA_ASTC_8x6_KHR;if(r===yu)return l===ut?a.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:a.COMPRESSED_RGBA_ASTC_8x8_KHR;if(r===vu)return l===ut?a.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:a.COMPRESSED_RGBA_ASTC_10x5_KHR;if(r===Mu)return l===ut?a.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:a.COMPRESSED_RGBA_ASTC_10x6_KHR;if(r===bu)return l===ut?a.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:a.COMPRESSED_RGBA_ASTC_10x8_KHR;if(r===Su)return l===ut?a.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:a.COMPRESSED_RGBA_ASTC_10x10_KHR;if(r===Tu)return l===ut?a.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:a.COMPRESSED_RGBA_ASTC_12x10_KHR;if(r===wu)return l===ut?a.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:a.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(r===al||r===Eu||r===Au)if(a=e.get("EXT_texture_compression_bptc"),a!==null){if(r===al)return l===ut?a.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:a.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(r===Eu)return a.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(r===Au)return a.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(r===vm||r===Ru||r===Cu||r===Pu)if(a=e.get("EXT_texture_compression_rgtc"),a!==null){if(r===al)return a.COMPRESSED_RED_RGTC1_EXT;if(r===Ru)return a.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(r===Cu)return a.COMPRESSED_RED_GREEN_RGTC2_EXT;if(r===Pu)return a.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return r===ji?n?s.UNSIGNED_INT_24_8:(a=e.get("WEBGL_depth_texture"),a!==null?a.UNSIGNED_INT_24_8_WEBGL:null):s[r]!==void 0?s[r]:null}return{convert:i}}var tc=class extends Lt{constructor(e=[]){super(),this.isArrayCamera=!0,this.cameras=e}},It=class extends pt{constructor(){super(),this.isGroup=!0,this.type="Group"}},Oy={type:"move"},wr=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new It,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new It,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new C,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new C),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new It,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new C,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new C),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){let t=this._hand;if(t)for(let n of e.hand.values())this._getHandJoint(t,n)}return this.dispatchEvent({type:"connected",data:e}),this}disconnect(e){return this.dispatchEvent({type:"disconnected",data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,n){let i=null,r=null,o=null,a=this._targetRay,l=this._grip,c=this._hand;if(e&&t.session.visibilityState!=="visible-blurred"){if(c&&e.hand){o=!0;for(let _ of e.hand.values()){let m=t.getJointPose(_,n),p=this._getHandJoint(c,_);m!==null&&(p.matrix.fromArray(m.transform.matrix),p.matrix.decompose(p.position,p.rotation,p.scale),p.matrixWorldNeedsUpdate=!0,p.jointRadius=m.radius),p.visible=m!==null}let h=c.joints["index-finger-tip"],u=c.joints["thumb-tip"],f=h.position.distanceTo(u.position),d=.02,g=.005;c.inputState.pinching&&f>d+g?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:e.handedness,target:this})):!c.inputState.pinching&&f<=d-g&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:e.handedness,target:this}))}else l!==null&&e.gripSpace&&(r=t.getPose(e.gripSpace,n),r!==null&&(l.matrix.fromArray(r.transform.matrix),l.matrix.decompose(l.position,l.rotation,l.scale),l.matrixWorldNeedsUpdate=!0,r.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(r.linearVelocity)):l.hasLinearVelocity=!1,r.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(r.angularVelocity)):l.hasAngularVelocity=!1));a!==null&&(i=t.getPose(e.targetRaySpace,n),i===null&&r!==null&&(i=r),i!==null&&(a.matrix.fromArray(i.transform.matrix),a.matrix.decompose(a.position,a.rotation,a.scale),a.matrixWorldNeedsUpdate=!0,i.linearVelocity?(a.hasLinearVelocity=!0,a.linearVelocity.copy(i.linearVelocity)):a.hasLinearVelocity=!1,i.angularVelocity?(a.hasAngularVelocity=!0,a.angularVelocity.copy(i.angularVelocity)):a.hasAngularVelocity=!1,this.dispatchEvent(Oy)))}return a!==null&&(a.visible=i!==null),l!==null&&(l.visible=r!==null),c!==null&&(c.visible=o!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){let n=new It;n.matrixAutoUpdate=!1,n.visible=!1,e.joints[t.jointName]=n,e.add(n)}return e.joints[t.jointName]}},nc=class extends ii{constructor(e,t){super();let n=this,i=null,r=1,o=null,a="local-floor",l=1,c=null,h=null,u=null,f=null,d=null,g=null,_=t.getContextAttributes(),m=null,p=null,y=[],x=[],M=new ve,E=null,T=new Lt;T.layers.enable(1),T.viewport=new ot;let R=new Lt;R.layers.enable(2),R.viewport=new ot;let I=[T,R],v=new tc;v.layers.enable(1),v.layers.enable(2);let S=null,N=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(H){let K=y[H];return K===void 0&&(K=new wr,y[H]=K),K.getTargetRaySpace()},this.getControllerGrip=function(H){let K=y[H];return K===void 0&&(K=new wr,y[H]=K),K.getGripSpace()},this.getHand=function(H){let K=y[H];return K===void 0&&(K=new wr,y[H]=K),K.getHandSpace()};function V(H){let K=x.indexOf(H.inputSource);if(K===-1)return;let ce=y[K];ce!==void 0&&(ce.update(H.inputSource,H.frame,c||o),ce.dispatchEvent({type:H.type,data:H.inputSource}))}function ee(){i.removeEventListener("select",V),i.removeEventListener("selectstart",V),i.removeEventListener("selectend",V),i.removeEventListener("squeeze",V),i.removeEventListener("squeezestart",V),i.removeEventListener("squeezeend",V),i.removeEventListener("end",ee),i.removeEventListener("inputsourceschange",L);for(let H=0;H<y.length;H++){let K=x[H];K!==null&&(x[H]=null,y[H].disconnect(K))}S=null,N=null,e.setRenderTarget(m),d=null,f=null,u=null,i=null,p=null,ie.stop(),n.isPresenting=!1,e.setPixelRatio(E),e.setSize(M.width,M.height,!1),n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(H){r=H,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(H){a=H,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||o},this.setReferenceSpace=function(H){c=H},this.getBaseLayer=function(){return f!==null?f:d},this.getBinding=function(){return u},this.getFrame=function(){return g},this.getSession=function(){return i},this.setSession=async function(H){if(i=H,i!==null){if(m=e.getRenderTarget(),i.addEventListener("select",V),i.addEventListener("selectstart",V),i.addEventListener("selectend",V),i.addEventListener("squeeze",V),i.addEventListener("squeezestart",V),i.addEventListener("squeezeend",V),i.addEventListener("end",ee),i.addEventListener("inputsourceschange",L),_.xrCompatible!==!0&&await t.makeXRCompatible(),E=e.getPixelRatio(),e.getSize(M),i.renderState.layers===void 0||e.capabilities.isWebGL2===!1){let K={antialias:i.renderState.layers===void 0?_.antialias:!0,alpha:!0,depth:_.depth,stencil:_.stencil,framebufferScaleFactor:r};d=new XRWebGLLayer(i,t,K),i.updateRenderState({baseLayer:d}),e.setPixelRatio(1),e.setSize(d.framebufferWidth,d.framebufferHeight,!1),p=new Dn(d.framebufferWidth,d.framebufferHeight,{format:cn,type:Mi,colorSpace:e.outputColorSpace,stencilBuffer:_.stencil})}else{let K=null,ce=null,ye=null;_.depth&&(ye=_.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,K=_.stencil?ks:Ji,ce=_.stencil?ji:xi);let xe={colorFormat:t.RGBA8,depthFormat:ye,scaleFactor:r};u=new XRWebGLBinding(i,t),f=u.createProjectionLayer(xe),i.updateRenderState({layers:[f]}),e.setPixelRatio(1),e.setSize(f.textureWidth,f.textureHeight,!1),p=new Dn(f.textureWidth,f.textureHeight,{format:cn,type:Mi,depthTexture:new Yo(f.textureWidth,f.textureHeight,ce,void 0,void 0,void 0,void 0,void 0,void 0,K),stencilBuffer:_.stencil,colorSpace:e.outputColorSpace,samples:_.antialias?4:0});let De=e.properties.get(p);De.__ignoreDepthValues=f.ignoreDepthValues}p.isXRRenderTarget=!0,this.setFoveation(l),c=null,o=await i.requestReferenceSpace(a),ie.setContext(i),ie.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(i!==null)return i.environmentBlendMode};function L(H){for(let K=0;K<H.removed.length;K++){let ce=H.removed[K],ye=x.indexOf(ce);ye>=0&&(x[ye]=null,y[ye].disconnect(ce))}for(let K=0;K<H.added.length;K++){let ce=H.added[K],ye=x.indexOf(ce);if(ye===-1){for(let De=0;De<y.length;De++)if(De>=x.length){x.push(ce),ye=De;break}else if(x[De]===null){x[De]=ce,ye=De;break}if(ye===-1)break}let xe=y[ye];xe&&xe.connect(ce)}}let U=new C,G=new C;function q(H,K,ce){U.setFromMatrixPosition(K.matrixWorld),G.setFromMatrixPosition(ce.matrixWorld);let ye=U.distanceTo(G),xe=K.projectionMatrix.elements,De=ce.projectionMatrix.elements,Fe=xe[14]/(xe[10]-1),Ee=xe[14]/(xe[10]+1),Ke=(xe[9]+1)/xe[5],O=(xe[9]-1)/xe[5],Jt=(xe[8]-1)/xe[0],be=(De[8]+1)/De[0],Pe=Fe*Jt,me=Fe*be,gt=ye/(-Jt+be),ke=gt*-Jt;K.matrixWorld.decompose(H.position,H.quaternion,H.scale),H.translateX(ke),H.translateZ(gt),H.matrixWorld.compose(H.position,H.quaternion,H.scale),H.matrixWorldInverse.copy(H.matrixWorld).invert();let A=Fe+gt,b=Ee+gt,B=Pe-ke,J=me+(ye-ke),Z=Ke*Ee/b*A,Q=O*Ee/b*A;H.projectionMatrix.makePerspective(B,J,Z,Q,A,b),H.projectionMatrixInverse.copy(H.projectionMatrix).invert()}function W(H,K){K===null?H.matrixWorld.copy(H.matrix):H.matrixWorld.multiplyMatrices(K.matrixWorld,H.matrix),H.matrixWorldInverse.copy(H.matrixWorld).invert()}this.updateCamera=function(H){if(i===null)return;v.near=R.near=T.near=H.near,v.far=R.far=T.far=H.far,(S!==v.near||N!==v.far)&&(i.updateRenderState({depthNear:v.near,depthFar:v.far}),S=v.near,N=v.far);let K=H.parent,ce=v.cameras;W(v,K);for(let ye=0;ye<ce.length;ye++)W(ce[ye],K);ce.length===2?q(v,T,R):v.projectionMatrix.copy(T.projectionMatrix),X(H,v,K)};function X(H,K,ce){ce===null?H.matrix.copy(K.matrixWorld):(H.matrix.copy(ce.matrixWorld),H.matrix.invert(),H.matrix.multiply(K.matrixWorld)),H.matrix.decompose(H.position,H.quaternion,H.scale),H.updateMatrixWorld(!0),H.projectionMatrix.copy(K.projectionMatrix),H.projectionMatrixInverse.copy(K.projectionMatrixInverse),H.isPerspectiveCamera&&(H.fov=Hs*2*Math.atan(1/H.projectionMatrix.elements[5]),H.zoom=1)}this.getCamera=function(){return v},this.getFoveation=function(){if(!(f===null&&d===null))return l},this.setFoveation=function(H){l=H,f!==null&&(f.fixedFoveation=H),d!==null&&d.fixedFoveation!==void 0&&(d.fixedFoveation=H)};let Y=null;function j(H,K){if(h=K.getViewerPose(c||o),g=K,h!==null){let ce=h.views;d!==null&&(e.setRenderTargetFramebuffer(p,d.framebuffer),e.setRenderTarget(p));let ye=!1;ce.length!==v.cameras.length&&(v.cameras.length=0,ye=!0);for(let xe=0;xe<ce.length;xe++){let De=ce[xe],Fe=null;if(d!==null)Fe=d.getViewport(De);else{let Ke=u.getViewSubImage(f,De);Fe=Ke.viewport,xe===0&&(e.setRenderTargetTextures(p,Ke.colorTexture,f.ignoreDepthValues?void 0:Ke.depthStencilTexture),e.setRenderTarget(p))}let Ee=I[xe];Ee===void 0&&(Ee=new Lt,Ee.layers.enable(xe),Ee.viewport=new ot,I[xe]=Ee),Ee.matrix.fromArray(De.transform.matrix),Ee.matrix.decompose(Ee.position,Ee.quaternion,Ee.scale),Ee.projectionMatrix.fromArray(De.projectionMatrix),Ee.projectionMatrixInverse.copy(Ee.projectionMatrix).invert(),Ee.viewport.set(Fe.x,Fe.y,Fe.width,Fe.height),xe===0&&(v.matrix.copy(Ee.matrix),v.matrix.decompose(v.position,v.quaternion,v.scale)),ye===!0&&v.cameras.push(Ee)}}for(let ce=0;ce<y.length;ce++){let ye=x[ce],xe=y[ce];ye!==null&&xe!==void 0&&xe.update(ye,K,c||o)}Y&&Y(H,K),K.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:K}),g=null}let ie=new nd;ie.setAnimationLoop(j),this.setAnimationLoop=function(H){Y=H},this.dispose=function(){}}};function Fy(s,e){function t(m,p){m.matrixAutoUpdate===!0&&m.updateMatrix(),p.value.copy(m.matrix)}function n(m,p){p.color.getRGB(m.fogColor.value,td(s)),p.isFog?(m.fogNear.value=p.near,m.fogFar.value=p.far):p.isFogExp2&&(m.fogDensity.value=p.density)}function i(m,p,y,x,M){p.isMeshBasicMaterial||p.isMeshLambertMaterial?r(m,p):p.isMeshToonMaterial?(r(m,p),u(m,p)):p.isMeshPhongMaterial?(r(m,p),h(m,p)):p.isMeshStandardMaterial?(r(m,p),f(m,p),p.isMeshPhysicalMaterial&&d(m,p,M)):p.isMeshMatcapMaterial?(r(m,p),g(m,p)):p.isMeshDepthMaterial?r(m,p):p.isMeshDistanceMaterial?(r(m,p),_(m,p)):p.isMeshNormalMaterial?r(m,p):p.isLineBasicMaterial?(o(m,p),p.isLineDashedMaterial&&a(m,p)):p.isPointsMaterial?l(m,p,y,x):p.isSpriteMaterial?c(m,p):p.isShadowMaterial?(m.color.value.copy(p.color),m.opacity.value=p.opacity):p.isShaderMaterial&&(p.uniformsNeedUpdate=!1)}function r(m,p){m.opacity.value=p.opacity,p.color&&m.diffuse.value.copy(p.color),p.emissive&&m.emissive.value.copy(p.emissive).multiplyScalar(p.emissiveIntensity),p.map&&(m.map.value=p.map,t(p.map,m.mapTransform)),p.alphaMap&&(m.alphaMap.value=p.alphaMap,t(p.alphaMap,m.alphaMapTransform)),p.bumpMap&&(m.bumpMap.value=p.bumpMap,t(p.bumpMap,m.bumpMapTransform),m.bumpScale.value=p.bumpScale,p.side===Yt&&(m.bumpScale.value*=-1)),p.normalMap&&(m.normalMap.value=p.normalMap,t(p.normalMap,m.normalMapTransform),m.normalScale.value.copy(p.normalScale),p.side===Yt&&m.normalScale.value.negate()),p.displacementMap&&(m.displacementMap.value=p.displacementMap,t(p.displacementMap,m.displacementMapTransform),m.displacementScale.value=p.displacementScale,m.displacementBias.value=p.displacementBias),p.emissiveMap&&(m.emissiveMap.value=p.emissiveMap,t(p.emissiveMap,m.emissiveMapTransform)),p.specularMap&&(m.specularMap.value=p.specularMap,t(p.specularMap,m.specularMapTransform)),p.alphaTest>0&&(m.alphaTest.value=p.alphaTest);let y=e.get(p).envMap;if(y&&(m.envMap.value=y,m.flipEnvMap.value=y.isCubeTexture&&y.isRenderTargetTexture===!1?-1:1,m.reflectivity.value=p.reflectivity,m.ior.value=p.ior,m.refractionRatio.value=p.refractionRatio),p.lightMap){m.lightMap.value=p.lightMap;let x=s._useLegacyLights===!0?Math.PI:1;m.lightMapIntensity.value=p.lightMapIntensity*x,t(p.lightMap,m.lightMapTransform)}p.aoMap&&(m.aoMap.value=p.aoMap,m.aoMapIntensity.value=p.aoMapIntensity,t(p.aoMap,m.aoMapTransform))}function o(m,p){m.diffuse.value.copy(p.color),m.opacity.value=p.opacity,p.map&&(m.map.value=p.map,t(p.map,m.mapTransform))}function a(m,p){m.dashSize.value=p.dashSize,m.totalSize.value=p.dashSize+p.gapSize,m.scale.value=p.scale}function l(m,p,y,x){m.diffuse.value.copy(p.color),m.opacity.value=p.opacity,m.size.value=p.size*y,m.scale.value=x*.5,p.map&&(m.map.value=p.map,t(p.map,m.uvTransform)),p.alphaMap&&(m.alphaMap.value=p.alphaMap,t(p.alphaMap,m.alphaMapTransform)),p.alphaTest>0&&(m.alphaTest.value=p.alphaTest)}function c(m,p){m.diffuse.value.copy(p.color),m.opacity.value=p.opacity,m.rotation.value=p.rotation,p.map&&(m.map.value=p.map,t(p.map,m.mapTransform)),p.alphaMap&&(m.alphaMap.value=p.alphaMap,t(p.alphaMap,m.alphaMapTransform)),p.alphaTest>0&&(m.alphaTest.value=p.alphaTest)}function h(m,p){m.specular.value.copy(p.specular),m.shininess.value=Math.max(p.shininess,1e-4)}function u(m,p){p.gradientMap&&(m.gradientMap.value=p.gradientMap)}function f(m,p){m.metalness.value=p.metalness,p.metalnessMap&&(m.metalnessMap.value=p.metalnessMap,t(p.metalnessMap,m.metalnessMapTransform)),m.roughness.value=p.roughness,p.roughnessMap&&(m.roughnessMap.value=p.roughnessMap,t(p.roughnessMap,m.roughnessMapTransform)),e.get(p).envMap&&(m.envMapIntensity.value=p.envMapIntensity)}function d(m,p,y){m.ior.value=p.ior,p.sheen>0&&(m.sheenColor.value.copy(p.sheenColor).multiplyScalar(p.sheen),m.sheenRoughness.value=p.sheenRoughness,p.sheenColorMap&&(m.sheenColorMap.value=p.sheenColorMap,t(p.sheenColorMap,m.sheenColorMapTransform)),p.sheenRoughnessMap&&(m.sheenRoughnessMap.value=p.sheenRoughnessMap,t(p.sheenRoughnessMap,m.sheenRoughnessMapTransform))),p.clearcoat>0&&(m.clearcoat.value=p.clearcoat,m.clearcoatRoughness.value=p.clearcoatRoughness,p.clearcoatMap&&(m.clearcoatMap.value=p.clearcoatMap,t(p.clearcoatMap,m.clearcoatMapTransform)),p.clearcoatRoughnessMap&&(m.clearcoatRoughnessMap.value=p.clearcoatRoughnessMap,t(p.clearcoatRoughnessMap,m.clearcoatRoughnessMapTransform)),p.clearcoatNormalMap&&(m.clearcoatNormalMap.value=p.clearcoatNormalMap,t(p.clearcoatNormalMap,m.clearcoatNormalMapTransform),m.clearcoatNormalScale.value.copy(p.clearcoatNormalScale),p.side===Yt&&m.clearcoatNormalScale.value.negate())),p.iridescence>0&&(m.iridescence.value=p.iridescence,m.iridescenceIOR.value=p.iridescenceIOR,m.iridescenceThicknessMinimum.value=p.iridescenceThicknessRange[0],m.iridescenceThicknessMaximum.value=p.iridescenceThicknessRange[1],p.iridescenceMap&&(m.iridescenceMap.value=p.iridescenceMap,t(p.iridescenceMap,m.iridescenceMapTransform)),p.iridescenceThicknessMap&&(m.iridescenceThicknessMap.value=p.iridescenceThicknessMap,t(p.iridescenceThicknessMap,m.iridescenceThicknessMapTransform))),p.transmission>0&&(m.transmission.value=p.transmission,m.transmissionSamplerMap.value=y.texture,m.transmissionSamplerSize.value.set(y.width,y.height),p.transmissionMap&&(m.transmissionMap.value=p.transmissionMap,t(p.transmissionMap,m.transmissionMapTransform)),m.thickness.value=p.thickness,p.thicknessMap&&(m.thicknessMap.value=p.thicknessMap,t(p.thicknessMap,m.thicknessMapTransform)),m.attenuationDistance.value=p.attenuationDistance,m.attenuationColor.value.copy(p.attenuationColor)),p.anisotropy>0&&(m.anisotropyVector.value.set(p.anisotropy*Math.cos(p.anisotropyRotation),p.anisotropy*Math.sin(p.anisotropyRotation)),p.anisotropyMap&&(m.anisotropyMap.value=p.anisotropyMap,t(p.anisotropyMap,m.anisotropyMapTransform))),m.specularIntensity.value=p.specularIntensity,m.specularColor.value.copy(p.specularColor),p.specularColorMap&&(m.specularColorMap.value=p.specularColorMap,t(p.specularColorMap,m.specularColorMapTransform)),p.specularIntensityMap&&(m.specularIntensityMap.value=p.specularIntensityMap,t(p.specularIntensityMap,m.specularIntensityMapTransform))}function g(m,p){p.matcap&&(m.matcap.value=p.matcap)}function _(m,p){let y=e.get(p).light;m.referencePosition.value.setFromMatrixPosition(y.matrixWorld),m.nearDistance.value=y.shadow.camera.near,m.farDistance.value=y.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:i}}function By(s,e,t,n){let i={},r={},o=[],a=t.isWebGL2?s.getParameter(s.MAX_UNIFORM_BUFFER_BINDINGS):0;function l(y,x){let M=x.program;n.uniformBlockBinding(y,M)}function c(y,x){let M=i[y.id];M===void 0&&(g(y),M=h(y),i[y.id]=M,y.addEventListener("dispose",m));let E=x.program;n.updateUBOMapping(y,E);let T=e.render.frame;r[y.id]!==T&&(f(y),r[y.id]=T)}function h(y){let x=u();y.__bindingPointIndex=x;let M=s.createBuffer(),E=y.__size,T=y.usage;return s.bindBuffer(s.UNIFORM_BUFFER,M),s.bufferData(s.UNIFORM_BUFFER,E,T),s.bindBuffer(s.UNIFORM_BUFFER,null),s.bindBufferBase(s.UNIFORM_BUFFER,x,M),M}function u(){for(let y=0;y<a;y++)if(o.indexOf(y)===-1)return o.push(y),y;return console.error("THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function f(y){let x=i[y.id],M=y.uniforms,E=y.__cache;s.bindBuffer(s.UNIFORM_BUFFER,x);for(let T=0,R=M.length;T<R;T++){let I=Array.isArray(M[T])?M[T]:[M[T]];for(let v=0,S=I.length;v<S;v++){let N=I[v];if(d(N,T,v,E)===!0){let V=N.__offset,ee=Array.isArray(N.value)?N.value:[N.value],L=0;for(let U=0;U<ee.length;U++){let G=ee[U],q=_(G);typeof G=="number"||typeof G=="boolean"?(N.__data[0]=G,s.bufferSubData(s.UNIFORM_BUFFER,V+L,N.__data)):G.isMatrix3?(N.__data[0]=G.elements[0],N.__data[1]=G.elements[1],N.__data[2]=G.elements[2],N.__data[3]=0,N.__data[4]=G.elements[3],N.__data[5]=G.elements[4],N.__data[6]=G.elements[5],N.__data[7]=0,N.__data[8]=G.elements[6],N.__data[9]=G.elements[7],N.__data[10]=G.elements[8],N.__data[11]=0):(G.toArray(N.__data,L),L+=q.storage/Float32Array.BYTES_PER_ELEMENT)}s.bufferSubData(s.UNIFORM_BUFFER,V,N.__data)}}}s.bindBuffer(s.UNIFORM_BUFFER,null)}function d(y,x,M,E){let T=y.value,R=x+"_"+M;if(E[R]===void 0)return typeof T=="number"||typeof T=="boolean"?E[R]=T:E[R]=T.clone(),!0;{let I=E[R];if(typeof T=="number"||typeof T=="boolean"){if(I!==T)return E[R]=T,!0}else if(I.equals(T)===!1)return I.copy(T),!0}return!1}function g(y){let x=y.uniforms,M=0,E=16;for(let R=0,I=x.length;R<I;R++){let v=Array.isArray(x[R])?x[R]:[x[R]];for(let S=0,N=v.length;S<N;S++){let V=v[S],ee=Array.isArray(V.value)?V.value:[V.value];for(let L=0,U=ee.length;L<U;L++){let G=ee[L],q=_(G),W=M%E;W!==0&&E-W<q.boundary&&(M+=E-W),V.__data=new Float32Array(q.storage/Float32Array.BYTES_PER_ELEMENT),V.__offset=M,M+=q.storage}}}let T=M%E;return T>0&&(M+=E-T),y.__size=M,y.__cache={},this}function _(y){let x={boundary:0,storage:0};return typeof y=="number"||typeof y=="boolean"?(x.boundary=4,x.storage=4):y.isVector2?(x.boundary=8,x.storage=8):y.isVector3||y.isColor?(x.boundary=16,x.storage=12):y.isVector4?(x.boundary=16,x.storage=16):y.isMatrix3?(x.boundary=48,x.storage=48):y.isMatrix4?(x.boundary=64,x.storage=64):y.isTexture?console.warn("THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group."):console.warn("THREE.WebGLRenderer: Unsupported uniform value type.",y),x}function m(y){let x=y.target;x.removeEventListener("dispose",m);let M=o.indexOf(x.__bindingPointIndex);o.splice(M,1),s.deleteBuffer(i[x.id]),delete i[x.id],delete r[x.id]}function p(){for(let y in i)s.deleteBuffer(i[y]);o=[],i={},r={}}return{bind:l,update:c,dispose:p}}var Ir=class{constructor(e={}){let{canvas:t=qm(),context:n=null,depth:i=!0,stencil:r=!0,alpha:o=!1,antialias:a=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:c=!1,powerPreference:h="default",failIfMajorPerformanceCaveat:u=!1}=e;this.isWebGLRenderer=!0;let f;n!==null?f=n.getContextAttributes().alpha:f=o;let d=new Uint32Array(4),g=new Int32Array(4),_=null,m=null,p=[],y=[];this.domElement=t,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this._outputColorSpace=rt,this._useLegacyLights=!1,this.toneMapping=kn,this.toneMappingExposure=1;let x=this,M=!1,E=0,T=0,R=null,I=-1,v=null,S=new ot,N=new ot,V=null,ee=new fe(0),L=0,U=t.width,G=t.height,q=1,W=null,X=null,Y=new ot(0,0,U,G),j=new ot(0,0,U,G),ie=!1,H=new Pr,K=!1,ce=!1,ye=null,xe=new Ue,De=new ve,Fe=new C,Ee={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0};function Ke(){return R===null?q:1}let O=n;function Jt(w,D){for(let k=0;k<w.length;k++){let z=w[k],F=t.getContext(z,D);if(F!==null)return F}return null}try{let w={alpha:!0,depth:i,stencil:r,antialias:a,premultipliedAlpha:l,preserveDrawingBuffer:c,powerPreference:h,failIfMajorPerformanceCaveat:u};if("setAttribute"in t&&t.setAttribute("data-engine",`three.js r${xc}`),t.addEventListener("webglcontextlost",te,!1),t.addEventListener("webglcontextrestored",P,!1),t.addEventListener("webglcontextcreationerror",re,!1),O===null){let D=["webgl2","webgl","experimental-webgl"];if(x.isWebGL1Renderer===!0&&D.shift(),O=Jt(D,w),O===null)throw Jt(D)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}typeof WebGLRenderingContext!="undefined"&&O instanceof WebGLRenderingContext&&console.warn("THREE.WebGLRenderer: WebGL 1 support was deprecated in r153 and will be removed in r163."),O.getShaderPrecisionFormat===void 0&&(O.getShaderPrecisionFormat=function(){return{rangeMin:1,rangeMax:1,precision:1}})}catch(w){throw console.error("THREE.WebGLRenderer: "+w.message),w}let be,Pe,me,gt,ke,A,b,B,J,Z,Q,ge,ae,de,we,ze,$,nt,qe,Ce,Me,pe,Be,et;function yt(){be=new nx(O),Pe=new Z_(O,be,e),be.init(Pe),pe=new Uy(O,be,Pe),me=new Dy(O,be,Pe),gt=new rx(O),ke=new My,A=new Ny(O,be,me,ke,Pe,pe,gt),b=new J_(x),B=new tx(x),J=new d0(O,Pe),Be=new K_(O,be,J,Pe),Z=new ix(O,J,gt,Be),Q=new cx(O,Z,J,gt),qe=new lx(O,Pe,A),ze=new j_(ke),ge=new vy(x,b,B,be,Pe,Be,ze),ae=new Fy(x,ke),de=new Sy,we=new Cy(be,Pe),nt=new Y_(x,b,B,me,Q,f,l),$=new Iy(x,Q,Pe),et=new By(O,gt,Pe,me),Ce=new $_(O,be,gt,Pe),Me=new sx(O,be,gt,Pe),gt.programs=ge.programs,x.capabilities=Pe,x.extensions=be,x.properties=ke,x.renderLists=de,x.shadowMap=$,x.state=me,x.info=gt}yt();let Ve=new nc(x,O);this.xr=Ve,this.getContext=function(){return O},this.getContextAttributes=function(){return O.getContextAttributes()},this.forceContextLoss=function(){let w=be.get("WEBGL_lose_context");w&&w.loseContext()},this.forceContextRestore=function(){let w=be.get("WEBGL_lose_context");w&&w.restoreContext()},this.getPixelRatio=function(){return q},this.setPixelRatio=function(w){w!==void 0&&(q=w,this.setSize(U,G,!1))},this.getSize=function(w){return w.set(U,G)},this.setSize=function(w,D,k=!0){if(Ve.isPresenting){console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting.");return}U=w,G=D,t.width=Math.floor(w*q),t.height=Math.floor(D*q),k===!0&&(t.style.width=w+"px",t.style.height=D+"px"),this.setViewport(0,0,w,D)},this.getDrawingBufferSize=function(w){return w.set(U*q,G*q).floor()},this.setDrawingBufferSize=function(w,D,k){U=w,G=D,q=k,t.width=Math.floor(w*k),t.height=Math.floor(D*k),this.setViewport(0,0,w,D)},this.getCurrentViewport=function(w){return w.copy(S)},this.getViewport=function(w){return w.copy(Y)},this.setViewport=function(w,D,k,z){w.isVector4?Y.set(w.x,w.y,w.z,w.w):Y.set(w,D,k,z),me.viewport(S.copy(Y).multiplyScalar(q).floor())},this.getScissor=function(w){return w.copy(j)},this.setScissor=function(w,D,k,z){w.isVector4?j.set(w.x,w.y,w.z,w.w):j.set(w,D,k,z),me.scissor(N.copy(j).multiplyScalar(q).floor())},this.getScissorTest=function(){return ie},this.setScissorTest=function(w){me.setScissorTest(ie=w)},this.setOpaqueSort=function(w){W=w},this.setTransparentSort=function(w){X=w},this.getClearColor=function(w){return w.copy(nt.getClearColor())},this.setClearColor=function(){nt.setClearColor.apply(nt,arguments)},this.getClearAlpha=function(){return nt.getClearAlpha()},this.setClearAlpha=function(){nt.setClearAlpha.apply(nt,arguments)},this.clear=function(w=!0,D=!0,k=!0){let z=0;if(w){let F=!1;if(R!==null){let he=R.texture.format;F=he===Yf||he===qf||he===Xf}if(F){let he=R.texture.type,_e=he===Mi||he===xi||he===Mc||he===ji||he===Gf||he===Wf,Te=nt.getClearColor(),Re=nt.getClearAlpha(),He=Te.r,Le=Te.g,Ne=Te.b;_e?(d[0]=He,d[1]=Le,d[2]=Ne,d[3]=Re,O.clearBufferuiv(O.COLOR,0,d)):(g[0]=He,g[1]=Le,g[2]=Ne,g[3]=Re,O.clearBufferiv(O.COLOR,0,g))}else z|=O.COLOR_BUFFER_BIT}D&&(z|=O.DEPTH_BUFFER_BIT),k&&(z|=O.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),O.clear(z)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){t.removeEventListener("webglcontextlost",te,!1),t.removeEventListener("webglcontextrestored",P,!1),t.removeEventListener("webglcontextcreationerror",re,!1),de.dispose(),we.dispose(),ke.dispose(),b.dispose(),B.dispose(),Q.dispose(),Be.dispose(),et.dispose(),ge.dispose(),Ve.dispose(),Ve.removeEventListener("sessionstart",Qt),Ve.removeEventListener("sessionend",ht),ye&&(ye.dispose(),ye=null),en.stop()};function te(w){w.preventDefault(),console.log("THREE.WebGLRenderer: Context Lost."),M=!0}function P(){console.log("THREE.WebGLRenderer: Context Restored."),M=!1;let w=gt.autoReset,D=$.enabled,k=$.autoUpdate,z=$.needsUpdate,F=$.type;yt(),gt.autoReset=w,$.enabled=D,$.autoUpdate=k,$.needsUpdate=z,$.type=F}function re(w){console.error("THREE.WebGLRenderer: A WebGL context could not be created. Reason: ",w.statusMessage)}function oe(w){let D=w.target;D.removeEventListener("dispose",oe),Ae(D)}function Ae(w){Se(w),ke.remove(w)}function Se(w){let D=ke.get(w).programs;D!==void 0&&(D.forEach(function(k){ge.releaseProgram(k)}),w.isShaderMaterial&&ge.releaseShaderCache(w))}this.renderBufferDirect=function(w,D,k,z,F,he){D===null&&(D=Ee);let _e=F.isMesh&&F.matrixWorld.determinant()<0,Te=Rp(w,D,k,z,F);me.setMaterial(z,_e);let Re=k.index,He=1;if(z.wireframe===!0){if(Re=Z.getWireframeAttribute(k),Re===void 0)return;He=2}let Le=k.drawRange,Ne=k.attributes.position,Tt=Le.start*He,fn=(Le.start+Le.count)*He;he!==null&&(Tt=Math.max(Tt,he.start*He),fn=Math.min(fn,(he.start+he.count)*He)),Re!==null?(Tt=Math.max(Tt,0),fn=Math.min(fn,Re.count)):Ne!=null&&(Tt=Math.max(Tt,0),fn=Math.min(fn,Ne.count));let kt=fn-Tt;if(kt<0||kt===1/0)return;Be.setup(F,z,Te,k,Re);let qn,_t=Ce;if(Re!==null&&(qn=J.get(Re),_t=Me,_t.setIndex(qn)),F.isMesh)z.wireframe===!0?(me.setLineWidth(z.wireframeLinewidth*Ke()),_t.setMode(O.LINES)):_t.setMode(O.TRIANGLES);else if(F.isLine){let Ge=z.linewidth;Ge===void 0&&(Ge=1),me.setLineWidth(Ge*Ke()),F.isLineSegments?_t.setMode(O.LINES):F.isLineLoop?_t.setMode(O.LINE_LOOP):_t.setMode(O.LINE_STRIP)}else F.isPoints?_t.setMode(O.POINTS):F.isSprite&&_t.setMode(O.TRIANGLES);if(F.isBatchedMesh)_t.renderMultiDraw(F._multiDrawStarts,F._multiDrawCounts,F._multiDrawCount);else if(F.isInstancedMesh)_t.renderInstances(Tt,kt,F.count);else if(k.isInstancedBufferGeometry){let Ge=k._maxInstanceCount!==void 0?k._maxInstanceCount:1/0,Qa=Math.min(k.instanceCount,Ge);_t.renderInstances(Tt,kt,Qa)}else _t.render(Tt,kt)};function lt(w,D,k){w.transparent===!0&&w.side===Mt&&w.forceSinglePass===!1?(w.side=Yt,w.needsUpdate=!0,$r(w,D,k),w.side=Mn,w.needsUpdate=!0,$r(w,D,k),w.side=Mt):$r(w,D,k)}this.compile=function(w,D,k=null){k===null&&(k=w),m=we.get(k),m.init(),y.push(m),k.traverseVisible(function(F){F.isLight&&F.layers.test(D.layers)&&(m.pushLight(F),F.castShadow&&m.pushShadow(F))}),w!==k&&w.traverseVisible(function(F){F.isLight&&F.layers.test(D.layers)&&(m.pushLight(F),F.castShadow&&m.pushShadow(F))}),m.setupLights(x._useLegacyLights);let z=new Set;return w.traverse(function(F){let he=F.material;if(he)if(Array.isArray(he))for(let _e=0;_e<he.length;_e++){let Te=he[_e];lt(Te,k,F),z.add(Te)}else lt(he,k,F),z.add(he)}),y.pop(),m=null,z},this.compileAsync=function(w,D,k=null){let z=this.compile(w,D,k);return new Promise(F=>{function he(){if(z.forEach(function(_e){ke.get(_e).currentProgram.isReady()&&z.delete(_e)}),z.size===0){F(w);return}setTimeout(he,10)}be.get("KHR_parallel_shader_compile")!==null?he():setTimeout(he,10)})};let ct=null;function Bt(w){ct&&ct(w)}function Qt(){en.stop()}function ht(){en.start()}let en=new nd;en.setAnimationLoop(Bt),typeof self!="undefined"&&en.setContext(self),this.setAnimationLoop=function(w){ct=w,Ve.setAnimationLoop(w),w===null?en.stop():en.start()},Ve.addEventListener("sessionstart",Qt),Ve.addEventListener("sessionend",ht),this.render=function(w,D){if(D!==void 0&&D.isCamera!==!0){console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(M===!0)return;w.matrixWorldAutoUpdate===!0&&w.updateMatrixWorld(),D.parent===null&&D.matrixWorldAutoUpdate===!0&&D.updateMatrixWorld(),Ve.enabled===!0&&Ve.isPresenting===!0&&(Ve.cameraAutoUpdate===!0&&Ve.updateCamera(D),D=Ve.getCamera()),w.isScene===!0&&w.onBeforeRender(x,w,D,R),m=we.get(w,y.length),m.init(),y.push(m),xe.multiplyMatrices(D.projectionMatrix,D.matrixWorldInverse),H.setFromProjectionMatrix(xe),ce=this.localClippingEnabled,K=ze.init(this.clippingPlanes,ce),_=de.get(w,p.length),_.init(),p.push(_),On(w,D,0,x.sortObjects),_.finish(),x.sortObjects===!0&&_.sort(W,X),this.info.render.frame++,K===!0&&ze.beginShadows();let k=m.state.shadowsArray;if($.render(k,w,D),K===!0&&ze.endShadows(),this.info.autoReset===!0&&this.info.reset(),nt.render(_,w),m.setupLights(x._useLegacyLights),D.isArrayCamera){let z=D.cameras;for(let F=0,he=z.length;F<he;F++){let _e=z[F];Kh(_,w,_e,_e.viewport)}}else Kh(_,w,D);R!==null&&(A.updateMultisampleRenderTarget(R),A.updateRenderTargetMipmap(R)),w.isScene===!0&&w.onAfterRender(x,w,D),Be.resetDefaultState(),I=-1,v=null,y.pop(),y.length>0?m=y[y.length-1]:m=null,p.pop(),p.length>0?_=p[p.length-1]:_=null};function On(w,D,k,z){if(w.visible===!1)return;if(w.layers.test(D.layers)){if(w.isGroup)k=w.renderOrder;else if(w.isLOD)w.autoUpdate===!0&&w.update(D);else if(w.isLight)m.pushLight(w),w.castShadow&&m.pushShadow(w);else if(w.isSprite){if(!w.frustumCulled||H.intersectsSprite(w)){z&&Fe.setFromMatrixPosition(w.matrixWorld).applyMatrix4(xe);let _e=Q.update(w),Te=w.material;Te.visible&&_.push(w,_e,Te,k,Fe.z,null)}}else if((w.isMesh||w.isLine||w.isPoints)&&(!w.frustumCulled||H.intersectsObject(w))){let _e=Q.update(w),Te=w.material;if(z&&(w.boundingSphere!==void 0?(w.boundingSphere===null&&w.computeBoundingSphere(),Fe.copy(w.boundingSphere.center)):(_e.boundingSphere===null&&_e.computeBoundingSphere(),Fe.copy(_e.boundingSphere.center)),Fe.applyMatrix4(w.matrixWorld).applyMatrix4(xe)),Array.isArray(Te)){let Re=_e.groups;for(let He=0,Le=Re.length;He<Le;He++){let Ne=Re[He],Tt=Te[Ne.materialIndex];Tt&&Tt.visible&&_.push(w,_e,Tt,k,Fe.z,Ne)}}else Te.visible&&_.push(w,_e,Te,k,Fe.z,null)}}let he=w.children;for(let _e=0,Te=he.length;_e<Te;_e++)On(he[_e],D,k,z)}function Kh(w,D,k,z){let F=w.opaque,he=w.transmissive,_e=w.transparent;m.setupLightsView(k),K===!0&&ze.setGlobalState(x.clippingPlanes,k),he.length>0&&Ap(F,he,D,k),z&&me.viewport(S.copy(z)),F.length>0&&Kr(F,D,k),he.length>0&&Kr(he,D,k),_e.length>0&&Kr(_e,D,k),me.buffers.depth.setTest(!0),me.buffers.depth.setMask(!0),me.buffers.color.setMask(!0),me.setPolygonOffset(!1)}function Ap(w,D,k,z){if((k.isScene===!0?k.overrideMaterial:null)!==null)return;let he=Pe.isWebGL2;ye===null&&(ye=new Dn(1,1,{generateMipmaps:!0,type:be.has("EXT_color_buffer_half_float")?Ar:Mi,minFilter:zn,samples:he?4:0})),x.getDrawingBufferSize(De),he?ye.setSize(De.x,De.y):ye.setSize(Oo(De.x),Oo(De.y));let _e=x.getRenderTarget();x.setRenderTarget(ye),x.getClearColor(ee),L=x.getClearAlpha(),L<1&&x.setClearColor(16777215,.5),x.clear();let Te=x.toneMapping;x.toneMapping=kn,Kr(w,k,z),A.updateMultisampleRenderTarget(ye),A.updateRenderTargetMipmap(ye);let Re=!1;for(let He=0,Le=D.length;He<Le;He++){let Ne=D[He],Tt=Ne.object,fn=Ne.geometry,kt=Ne.material,qn=Ne.group;if(kt.side===Mt&&Tt.layers.test(z.layers)){let _t=kt.side;kt.side=Yt,kt.needsUpdate=!0,$h(Tt,k,z,fn,kt,qn),kt.side=_t,kt.needsUpdate=!0,Re=!0}}Re===!0&&(A.updateMultisampleRenderTarget(ye),A.updateRenderTargetMipmap(ye)),x.setRenderTarget(_e),x.setClearColor(ee,L),x.toneMapping=Te}function Kr(w,D,k){let z=D.isScene===!0?D.overrideMaterial:null;for(let F=0,he=w.length;F<he;F++){let _e=w[F],Te=_e.object,Re=_e.geometry,He=z===null?_e.material:z,Le=_e.group;Te.layers.test(k.layers)&&$h(Te,D,k,Re,He,Le)}}function $h(w,D,k,z,F,he){w.onBeforeRender(x,D,k,z,F,he),w.modelViewMatrix.multiplyMatrices(k.matrixWorldInverse,w.matrixWorld),w.normalMatrix.getNormalMatrix(w.modelViewMatrix),F.onBeforeRender(x,D,k,z,w,he),F.transparent===!0&&F.side===Mt&&F.forceSinglePass===!1?(F.side=Yt,F.needsUpdate=!0,x.renderBufferDirect(k,D,z,F,w,he),F.side=Mn,F.needsUpdate=!0,x.renderBufferDirect(k,D,z,F,w,he),F.side=Mt):x.renderBufferDirect(k,D,z,F,w,he),w.onAfterRender(x,D,k,z,F,he)}function $r(w,D,k){D.isScene!==!0&&(D=Ee);let z=ke.get(w),F=m.state.lights,he=m.state.shadowsArray,_e=F.state.version,Te=ge.getParameters(w,F.state,he,D,k),Re=ge.getProgramCacheKey(Te),He=z.programs;z.environment=w.isMeshStandardMaterial?D.environment:null,z.fog=D.fog,z.envMap=(w.isMeshStandardMaterial?B:b).get(w.envMap||z.environment),He===void 0&&(w.addEventListener("dispose",oe),He=new Map,z.programs=He);let Le=He.get(Re);if(Le!==void 0){if(z.currentProgram===Le&&z.lightsStateVersion===_e)return jh(w,Te),Le}else Te.uniforms=ge.getUniforms(w),w.onBuild(k,Te,x),w.onBeforeCompile(Te,x),Le=ge.acquireProgram(Te,Re),He.set(Re,Le),z.uniforms=Te.uniforms;let Ne=z.uniforms;return(!w.isShaderMaterial&&!w.isRawShaderMaterial||w.clipping===!0)&&(Ne.clippingPlanes=ze.uniform),jh(w,Te),z.needsLights=Pp(w),z.lightsStateVersion=_e,z.needsLights&&(Ne.ambientLightColor.value=F.state.ambient,Ne.lightProbe.value=F.state.probe,Ne.directionalLights.value=F.state.directional,Ne.directionalLightShadows.value=F.state.directionalShadow,Ne.spotLights.value=F.state.spot,Ne.spotLightShadows.value=F.state.spotShadow,Ne.rectAreaLights.value=F.state.rectArea,Ne.ltc_1.value=F.state.rectAreaLTC1,Ne.ltc_2.value=F.state.rectAreaLTC2,Ne.pointLights.value=F.state.point,Ne.pointLightShadows.value=F.state.pointShadow,Ne.hemisphereLights.value=F.state.hemi,Ne.directionalShadowMap.value=F.state.directionalShadowMap,Ne.directionalShadowMatrix.value=F.state.directionalShadowMatrix,Ne.spotShadowMap.value=F.state.spotShadowMap,Ne.spotLightMatrix.value=F.state.spotLightMatrix,Ne.spotLightMap.value=F.state.spotLightMap,Ne.pointShadowMap.value=F.state.pointShadowMap,Ne.pointShadowMatrix.value=F.state.pointShadowMatrix),z.currentProgram=Le,z.uniformsList=null,Le}function Zh(w){if(w.uniformsList===null){let D=w.currentProgram.getUniforms();w.uniformsList=Os.seqWithValue(D.seq,w.uniforms)}return w.uniformsList}function jh(w,D){let k=ke.get(w);k.outputColorSpace=D.outputColorSpace,k.batching=D.batching,k.instancing=D.instancing,k.instancingColor=D.instancingColor,k.skinning=D.skinning,k.morphTargets=D.morphTargets,k.morphNormals=D.morphNormals,k.morphColors=D.morphColors,k.morphTargetsCount=D.morphTargetsCount,k.numClippingPlanes=D.numClippingPlanes,k.numIntersection=D.numClipIntersection,k.vertexAlphas=D.vertexAlphas,k.vertexTangents=D.vertexTangents,k.toneMapping=D.toneMapping}function Rp(w,D,k,z,F){D.isScene!==!0&&(D=Ee),A.resetTextureUnits();let he=D.fog,_e=z.isMeshStandardMaterial?D.environment:null,Te=R===null?x.outputColorSpace:R.isXRRenderTarget===!0?R.texture.colorSpace:Dt,Re=(z.isMeshStandardMaterial?B:b).get(z.envMap||_e),He=z.vertexColors===!0&&!!k.attributes.color&&k.attributes.color.itemSize===4,Le=!!k.attributes.tangent&&(!!z.normalMap||z.anisotropy>0),Ne=!!k.morphAttributes.position,Tt=!!k.morphAttributes.normal,fn=!!k.morphAttributes.color,kt=kn;z.toneMapped&&(R===null||R.isXRRenderTarget===!0)&&(kt=x.toneMapping);let qn=k.morphAttributes.position||k.morphAttributes.normal||k.morphAttributes.color,_t=qn!==void 0?qn.length:0,Ge=ke.get(z),Qa=m.state.lights;if(K===!0&&(ce===!0||w!==v)){let yn=w===v&&z.id===I;ze.setState(z,w,yn)}let vt=!1;z.version===Ge.__version?(Ge.needsLights&&Ge.lightsStateVersion!==Qa.state.version||Ge.outputColorSpace!==Te||F.isBatchedMesh&&Ge.batching===!1||!F.isBatchedMesh&&Ge.batching===!0||F.isInstancedMesh&&Ge.instancing===!1||!F.isInstancedMesh&&Ge.instancing===!0||F.isSkinnedMesh&&Ge.skinning===!1||!F.isSkinnedMesh&&Ge.skinning===!0||F.isInstancedMesh&&Ge.instancingColor===!0&&F.instanceColor===null||F.isInstancedMesh&&Ge.instancingColor===!1&&F.instanceColor!==null||Ge.envMap!==Re||z.fog===!0&&Ge.fog!==he||Ge.numClippingPlanes!==void 0&&(Ge.numClippingPlanes!==ze.numPlanes||Ge.numIntersection!==ze.numIntersection)||Ge.vertexAlphas!==He||Ge.vertexTangents!==Le||Ge.morphTargets!==Ne||Ge.morphNormals!==Tt||Ge.morphColors!==fn||Ge.toneMapping!==kt||Pe.isWebGL2===!0&&Ge.morphTargetsCount!==_t)&&(vt=!0):(vt=!0,Ge.__version=z.version);let zi=Ge.currentProgram;vt===!0&&(zi=$r(z,D,F));let Jh=!1,ur=!1,el=!1,Gt=zi.getUniforms(),Hi=Ge.uniforms;if(me.useProgram(zi.program)&&(Jh=!0,ur=!0,el=!0),z.id!==I&&(I=z.id,ur=!0),Jh||v!==w){Gt.setValue(O,"projectionMatrix",w.projectionMatrix),Gt.setValue(O,"viewMatrix",w.matrixWorldInverse);let yn=Gt.map.cameraPosition;yn!==void 0&&yn.setValue(O,Fe.setFromMatrixPosition(w.matrixWorld)),Pe.logarithmicDepthBuffer&&Gt.setValue(O,"logDepthBufFC",2/(Math.log(w.far+1)/Math.LN2)),(z.isMeshPhongMaterial||z.isMeshToonMaterial||z.isMeshLambertMaterial||z.isMeshBasicMaterial||z.isMeshStandardMaterial||z.isShaderMaterial)&&Gt.setValue(O,"isOrthographic",w.isOrthographicCamera===!0),v!==w&&(v=w,ur=!0,el=!0)}if(F.isSkinnedMesh){Gt.setOptional(O,F,"bindMatrix"),Gt.setOptional(O,F,"bindMatrixInverse");let yn=F.skeleton;yn&&(Pe.floatVertexTextures?(yn.boneTexture===null&&yn.computeBoneTexture(),Gt.setValue(O,"boneTexture",yn.boneTexture,A)):console.warn("THREE.WebGLRenderer: SkinnedMesh can only be used with WebGL 2. With WebGL 1 OES_texture_float and vertex textures support is required."))}F.isBatchedMesh&&(Gt.setOptional(O,F,"batchingTexture"),Gt.setValue(O,"batchingTexture",F._matricesTexture,A));let tl=k.morphAttributes;if((tl.position!==void 0||tl.normal!==void 0||tl.color!==void 0&&Pe.isWebGL2===!0)&&qe.update(F,k,zi),(ur||Ge.receiveShadow!==F.receiveShadow)&&(Ge.receiveShadow=F.receiveShadow,Gt.setValue(O,"receiveShadow",F.receiveShadow)),z.isMeshGouraudMaterial&&z.envMap!==null&&(Hi.envMap.value=Re,Hi.flipEnvMap.value=Re.isCubeTexture&&Re.isRenderTargetTexture===!1?-1:1),ur&&(Gt.setValue(O,"toneMappingExposure",x.toneMappingExposure),Ge.needsLights&&Cp(Hi,el),he&&z.fog===!0&&ae.refreshFogUniforms(Hi,he),ae.refreshMaterialUniforms(Hi,z,q,G,ye),Os.upload(O,Zh(Ge),Hi,A)),z.isShaderMaterial&&z.uniformsNeedUpdate===!0&&(Os.upload(O,Zh(Ge),Hi,A),z.uniformsNeedUpdate=!1),z.isSpriteMaterial&&Gt.setValue(O,"center",F.center),Gt.setValue(O,"modelViewMatrix",F.modelViewMatrix),Gt.setValue(O,"normalMatrix",F.normalMatrix),Gt.setValue(O,"modelMatrix",F.matrixWorld),z.isShaderMaterial||z.isRawShaderMaterial){let yn=z.uniformsGroups;for(let nl=0,Lp=yn.length;nl<Lp;nl++)if(Pe.isWebGL2){let Qh=yn[nl];et.update(Qh,zi),et.bind(Qh,zi)}else console.warn("THREE.WebGLRenderer: Uniform Buffer Objects can only be used with WebGL 2.")}return zi}function Cp(w,D){w.ambientLightColor.needsUpdate=D,w.lightProbe.needsUpdate=D,w.directionalLights.needsUpdate=D,w.directionalLightShadows.needsUpdate=D,w.pointLights.needsUpdate=D,w.pointLightShadows.needsUpdate=D,w.spotLights.needsUpdate=D,w.spotLightShadows.needsUpdate=D,w.rectAreaLights.needsUpdate=D,w.hemisphereLights.needsUpdate=D}function Pp(w){return w.isMeshLambertMaterial||w.isMeshToonMaterial||w.isMeshPhongMaterial||w.isMeshStandardMaterial||w.isShadowMaterial||w.isShaderMaterial&&w.lights===!0}this.getActiveCubeFace=function(){return E},this.getActiveMipmapLevel=function(){return T},this.getRenderTarget=function(){return R},this.setRenderTargetTextures=function(w,D,k){ke.get(w.texture).__webglTexture=D,ke.get(w.depthTexture).__webglTexture=k;let z=ke.get(w);z.__hasExternalTextures=!0,z.__hasExternalTextures&&(z.__autoAllocateDepthBuffer=k===void 0,z.__autoAllocateDepthBuffer||be.has("WEBGL_multisampled_render_to_texture")===!0&&(console.warn("THREE.WebGLRenderer: Render-to-texture extension was disabled because an external texture was provided"),z.__useRenderToTexture=!1))},this.setRenderTargetFramebuffer=function(w,D){let k=ke.get(w);k.__webglFramebuffer=D,k.__useDefaultFramebuffer=D===void 0},this.setRenderTarget=function(w,D=0,k=0){R=w,E=D,T=k;let z=!0,F=null,he=!1,_e=!1;if(w){let Re=ke.get(w);Re.__useDefaultFramebuffer!==void 0?(me.bindFramebuffer(O.FRAMEBUFFER,null),z=!1):Re.__webglFramebuffer===void 0?A.setupRenderTarget(w):Re.__hasExternalTextures&&A.rebindTextures(w,ke.get(w.texture).__webglTexture,ke.get(w.depthTexture).__webglTexture);let He=w.texture;(He.isData3DTexture||He.isDataArrayTexture||He.isCompressedArrayTexture)&&(_e=!0);let Le=ke.get(w).__webglFramebuffer;w.isWebGLCubeRenderTarget?(Array.isArray(Le[D])?F=Le[D][k]:F=Le[D],he=!0):Pe.isWebGL2&&w.samples>0&&A.useMultisampledRTT(w)===!1?F=ke.get(w).__webglMultisampledFramebuffer:Array.isArray(Le)?F=Le[k]:F=Le,S.copy(w.viewport),N.copy(w.scissor),V=w.scissorTest}else S.copy(Y).multiplyScalar(q).floor(),N.copy(j).multiplyScalar(q).floor(),V=ie;if(me.bindFramebuffer(O.FRAMEBUFFER,F)&&Pe.drawBuffers&&z&&me.drawBuffers(w,F),me.viewport(S),me.scissor(N),me.setScissorTest(V),he){let Re=ke.get(w.texture);O.framebufferTexture2D(O.FRAMEBUFFER,O.COLOR_ATTACHMENT0,O.TEXTURE_CUBE_MAP_POSITIVE_X+D,Re.__webglTexture,k)}else if(_e){let Re=ke.get(w.texture),He=D||0;O.framebufferTextureLayer(O.FRAMEBUFFER,O.COLOR_ATTACHMENT0,Re.__webglTexture,k||0,He)}I=-1},this.readRenderTargetPixels=function(w,D,k,z,F,he,_e){if(!(w&&w.isWebGLRenderTarget)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Te=ke.get(w).__webglFramebuffer;if(w.isWebGLCubeRenderTarget&&_e!==void 0&&(Te=Te[_e]),Te){me.bindFramebuffer(O.FRAMEBUFFER,Te);try{let Re=w.texture,He=Re.format,Le=Re.type;if(He!==cn&&pe.convert(He)!==O.getParameter(O.IMPLEMENTATION_COLOR_READ_FORMAT)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}let Ne=Le===Ar&&(be.has("EXT_color_buffer_half_float")||Pe.isWebGL2&&be.has("EXT_color_buffer_float"));if(Le!==Mi&&pe.convert(Le)!==O.getParameter(O.IMPLEMENTATION_COLOR_READ_TYPE)&&!(Le===ti&&(Pe.isWebGL2||be.has("OES_texture_float")||be.has("WEBGL_color_buffer_float")))&&!Ne){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}D>=0&&D<=w.width-z&&k>=0&&k<=w.height-F&&O.readPixels(D,k,z,F,pe.convert(He),pe.convert(Le),he)}finally{let Re=R!==null?ke.get(R).__webglFramebuffer:null;me.bindFramebuffer(O.FRAMEBUFFER,Re)}}},this.copyFramebufferToTexture=function(w,D,k=0){let z=Math.pow(2,-k),F=Math.floor(D.image.width*z),he=Math.floor(D.image.height*z);A.setTexture2D(D,0),O.copyTexSubImage2D(O.TEXTURE_2D,k,0,0,w.x,w.y,F,he),me.unbindTexture()},this.copyTextureToTexture=function(w,D,k,z=0){let F=D.image.width,he=D.image.height,_e=pe.convert(k.format),Te=pe.convert(k.type);A.setTexture2D(k,0),O.pixelStorei(O.UNPACK_FLIP_Y_WEBGL,k.flipY),O.pixelStorei(O.UNPACK_PREMULTIPLY_ALPHA_WEBGL,k.premultiplyAlpha),O.pixelStorei(O.UNPACK_ALIGNMENT,k.unpackAlignment),D.isDataTexture?O.texSubImage2D(O.TEXTURE_2D,z,w.x,w.y,F,he,_e,Te,D.image.data):D.isCompressedTexture?O.compressedTexSubImage2D(O.TEXTURE_2D,z,w.x,w.y,D.mipmaps[0].width,D.mipmaps[0].height,_e,D.mipmaps[0].data):O.texSubImage2D(O.TEXTURE_2D,z,w.x,w.y,_e,Te,D.image),z===0&&k.generateMipmaps&&O.generateMipmap(O.TEXTURE_2D),me.unbindTexture()},this.copyTextureToTexture3D=function(w,D,k,z,F=0){if(x.isWebGL1Renderer){console.warn("THREE.WebGLRenderer.copyTextureToTexture3D: can only be used with WebGL2.");return}let he=w.max.x-w.min.x+1,_e=w.max.y-w.min.y+1,Te=w.max.z-w.min.z+1,Re=pe.convert(z.format),He=pe.convert(z.type),Le;if(z.isData3DTexture)A.setTexture3D(z,0),Le=O.TEXTURE_3D;else if(z.isDataArrayTexture||z.isCompressedArrayTexture)A.setTexture2DArray(z,0),Le=O.TEXTURE_2D_ARRAY;else{console.warn("THREE.WebGLRenderer.copyTextureToTexture3D: only supports THREE.DataTexture3D and THREE.DataTexture2DArray.");return}O.pixelStorei(O.UNPACK_FLIP_Y_WEBGL,z.flipY),O.pixelStorei(O.UNPACK_PREMULTIPLY_ALPHA_WEBGL,z.premultiplyAlpha),O.pixelStorei(O.UNPACK_ALIGNMENT,z.unpackAlignment);let Ne=O.getParameter(O.UNPACK_ROW_LENGTH),Tt=O.getParameter(O.UNPACK_IMAGE_HEIGHT),fn=O.getParameter(O.UNPACK_SKIP_PIXELS),kt=O.getParameter(O.UNPACK_SKIP_ROWS),qn=O.getParameter(O.UNPACK_SKIP_IMAGES),_t=k.isCompressedTexture?k.mipmaps[F]:k.image;O.pixelStorei(O.UNPACK_ROW_LENGTH,_t.width),O.pixelStorei(O.UNPACK_IMAGE_HEIGHT,_t.height),O.pixelStorei(O.UNPACK_SKIP_PIXELS,w.min.x),O.pixelStorei(O.UNPACK_SKIP_ROWS,w.min.y),O.pixelStorei(O.UNPACK_SKIP_IMAGES,w.min.z),k.isDataTexture||k.isData3DTexture?O.texSubImage3D(Le,F,D.x,D.y,D.z,he,_e,Te,Re,He,_t.data):k.isCompressedArrayTexture?(console.warn("THREE.WebGLRenderer.copyTextureToTexture3D: untested support for compressed srcTexture."),O.compressedTexSubImage3D(Le,F,D.x,D.y,D.z,he,_e,Te,Re,_t.data)):O.texSubImage3D(Le,F,D.x,D.y,D.z,he,_e,Te,Re,He,_t),O.pixelStorei(O.UNPACK_ROW_LENGTH,Ne),O.pixelStorei(O.UNPACK_IMAGE_HEIGHT,Tt),O.pixelStorei(O.UNPACK_SKIP_PIXELS,fn),O.pixelStorei(O.UNPACK_SKIP_ROWS,kt),O.pixelStorei(O.UNPACK_SKIP_IMAGES,qn),F===0&&z.generateMipmaps&&O.generateMipmap(Le),me.unbindTexture()},this.initTexture=function(w){w.isCubeTexture?A.setTextureCube(w,0):w.isData3DTexture?A.setTexture3D(w,0):w.isDataArrayTexture||w.isCompressedArrayTexture?A.setTexture2DArray(w,0):A.setTexture2D(w,0),me.unbindTexture()},this.resetState=function(){E=0,T=0,R=null,me.reset(),Be.reset()},typeof __THREE_DEVTOOLS__!="undefined"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return ni}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;let t=this.getContext();t.drawingBufferColorSpace=e===Ac?"display-p3":"srgb",t.unpackColorSpace=Ze.workingColorSpace===ua?"display-p3":"srgb"}get outputEncoding(){return console.warn("THREE.WebGLRenderer: Property .outputEncoding has been removed. Use .outputColorSpace instead."),this.outputColorSpace===rt?Qi:Zf}set outputEncoding(e){console.warn("THREE.WebGLRenderer: Property .outputEncoding has been removed. Use .outputColorSpace instead."),this.outputColorSpace=e===Qi?rt:Dt}get useLegacyLights(){return console.warn("THREE.WebGLRenderer: The property .useLegacyLights has been deprecated. Migrate your lighting according to the following guide: https://discourse.threejs.org/t/updates-to-lighting-in-three-js-r155/53733."),this._useLegacyLights}set useLegacyLights(e){console.warn("THREE.WebGLRenderer: The property .useLegacyLights has been deprecated. Migrate your lighting according to the following guide: https://discourse.threejs.org/t/updates-to-lighting-in-three-js-r155/53733."),this._useLegacyLights=e}},ic=class extends Ir{};ic.prototype.isWebGL1Renderer=!0;var Ko=class s{constructor(e,t=25e-5){this.isFogExp2=!0,this.name="",this.color=new fe(e),this.density=t}clone(){return new s(this.color,this.density)}toJSON(){return{type:"FogExp2",name:this.name,color:this.color.getHex(),density:this.density}}};var Ws=class extends pt{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__!="undefined"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(e,t){return super.copy(e,t),e.background!==null&&(this.background=e.background.clone()),e.environment!==null&&(this.environment=e.environment.clone()),e.fog!==null&&(this.fog=e.fog.clone()),this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,e.overrideMaterial!==null&&(this.overrideMaterial=e.overrideMaterial.clone()),this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){let t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(t.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(t.object.backgroundIntensity=this.backgroundIntensity),t}},Xs=class{constructor(e,t){this.isInterleavedBuffer=!0,this.array=e,this.stride=t,this.count=e!==void 0?e.length/t:0,this.usage=Hl,this._updateRange={offset:0,count:-1},this.updateRanges=[],this.version=0,this.uuid=Ln()}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}get updateRange(){return console.warn("THREE.InterleavedBuffer: updateRange() is deprecated and will be removed in r169. Use addUpdateRange() instead."),this._updateRange}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.array=new e.array.constructor(e.array),this.count=e.count,this.stride=e.stride,this.usage=e.usage,this}copyAt(e,t,n){e*=this.stride,n*=t.stride;for(let i=0,r=this.stride;i<r;i++)this.array[e+i]=t.array[n+i];return this}set(e,t=0){return this.array.set(e,t),this}clone(e){e.arrayBuffers===void 0&&(e.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=Ln()),e.arrayBuffers[this.array.buffer._uuid]===void 0&&(e.arrayBuffers[this.array.buffer._uuid]=this.array.slice(0).buffer);let t=new this.array.constructor(e.arrayBuffers[this.array.buffer._uuid]),n=new this.constructor(t,this.stride);return n.setUsage(this.usage),n}onUpload(e){return this.onUploadCallback=e,this}toJSON(e){return e.arrayBuffers===void 0&&(e.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=Ln()),e.arrayBuffers[this.array.buffer._uuid]===void 0&&(e.arrayBuffers[this.array.buffer._uuid]=Array.from(new Uint32Array(this.array.buffer))),{uuid:this.uuid,buffer:this.array.buffer._uuid,type:this.array.constructor.name,stride:this.stride}}},tn=new C,ts=class s{constructor(e,t,n,i=!1){this.isInterleavedBufferAttribute=!0,this.name="",this.data=e,this.itemSize=t,this.offset=n,this.normalized=i}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(e){this.data.needsUpdate=e}applyMatrix4(e){for(let t=0,n=this.data.count;t<n;t++)tn.fromBufferAttribute(this,t),tn.applyMatrix4(e),this.setXYZ(t,tn.x,tn.y,tn.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)tn.fromBufferAttribute(this,t),tn.applyNormalMatrix(e),this.setXYZ(t,tn.x,tn.y,tn.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)tn.fromBufferAttribute(this,t),tn.transformDirection(e),this.setXYZ(t,tn.x,tn.y,tn.z);return this}setX(e,t){return this.normalized&&(t=it(t,this.array)),this.data.array[e*this.data.stride+this.offset]=t,this}setY(e,t){return this.normalized&&(t=it(t,this.array)),this.data.array[e*this.data.stride+this.offset+1]=t,this}setZ(e,t){return this.normalized&&(t=it(t,this.array)),this.data.array[e*this.data.stride+this.offset+2]=t,this}setW(e,t){return this.normalized&&(t=it(t,this.array)),this.data.array[e*this.data.stride+this.offset+3]=t,this}getX(e){let t=this.data.array[e*this.data.stride+this.offset];return this.normalized&&(t=Bn(t,this.array)),t}getY(e){let t=this.data.array[e*this.data.stride+this.offset+1];return this.normalized&&(t=Bn(t,this.array)),t}getZ(e){let t=this.data.array[e*this.data.stride+this.offset+2];return this.normalized&&(t=Bn(t,this.array)),t}getW(e){let t=this.data.array[e*this.data.stride+this.offset+3];return this.normalized&&(t=Bn(t,this.array)),t}setXY(e,t,n){return e=e*this.data.stride+this.offset,this.normalized&&(t=it(t,this.array),n=it(n,this.array)),this.data.array[e+0]=t,this.data.array[e+1]=n,this}setXYZ(e,t,n,i){return e=e*this.data.stride+this.offset,this.normalized&&(t=it(t,this.array),n=it(n,this.array),i=it(i,this.array)),this.data.array[e+0]=t,this.data.array[e+1]=n,this.data.array[e+2]=i,this}setXYZW(e,t,n,i,r){return e=e*this.data.stride+this.offset,this.normalized&&(t=it(t,this.array),n=it(n,this.array),i=it(i,this.array),r=it(r,this.array)),this.data.array[e+0]=t,this.data.array[e+1]=n,this.data.array[e+2]=i,this.data.array[e+3]=r,this}clone(e){if(e===void 0){console.log("THREE.InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.");let t=[];for(let n=0;n<this.count;n++){let i=n*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)t.push(this.data.array[i+r])}return new $e(new this.array.constructor(t),this.itemSize,this.normalized)}else return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.clone(e)),new s(e.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}toJSON(e){if(e===void 0){console.log("THREE.InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.");let t=[];for(let n=0;n<this.count;n++){let i=n*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)t.push(this.data.array[i+r])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:t,normalized:this.normalized}}else return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.toJSON(e)),{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}},Si=class extends rn{constructor(e){super(),this.isSpriteMaterial=!0,this.type="SpriteMaterial",this.color=new fe(16777215),this.map=null,this.alphaMap=null,this.rotation=0,this.sizeAttenuation=!0,this.transparent=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.rotation=e.rotation,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}},ws,gr=new C,Es=new C,As=new C,Rs=new ve,_r=new ve,ld=new Ue,yo=new C,xr=new C,vo=new C,xf=new ve,Ll=new ve,yf=new ve,Ti=class extends pt{constructor(e=new Si){if(super(),this.isSprite=!0,this.type="Sprite",ws===void 0){ws=new xt;let t=new Float32Array([-.5,-.5,0,0,0,.5,-.5,0,1,0,.5,.5,0,1,1,-.5,.5,0,0,1]),n=new Xs(t,5);ws.setIndex([0,1,2,0,2,3]),ws.setAttribute("position",new ts(n,3,0,!1)),ws.setAttribute("uv",new ts(n,2,3,!1))}this.geometry=ws,this.material=e,this.center=new ve(.5,.5)}raycast(e,t){e.camera===null&&console.error('THREE.Sprite: "Raycaster.camera" needs to be set in order to raycast against sprites.'),Es.setFromMatrixScale(this.matrixWorld),ld.copy(e.camera.matrixWorld),this.modelViewMatrix.multiplyMatrices(e.camera.matrixWorldInverse,this.matrixWorld),As.setFromMatrixPosition(this.modelViewMatrix),e.camera.isPerspectiveCamera&&this.material.sizeAttenuation===!1&&Es.multiplyScalar(-As.z);let n=this.material.rotation,i,r;n!==0&&(r=Math.cos(n),i=Math.sin(n));let o=this.center;Mo(yo.set(-.5,-.5,0),As,o,Es,i,r),Mo(xr.set(.5,-.5,0),As,o,Es,i,r),Mo(vo.set(.5,.5,0),As,o,Es,i,r),xf.set(0,0),Ll.set(1,0),yf.set(1,1);let a=e.ray.intersectTriangle(yo,xr,vo,!1,gr);if(a===null&&(Mo(xr.set(-.5,.5,0),As,o,Es,i,r),Ll.set(0,1),a=e.ray.intersectTriangle(yo,vo,xr,!1,gr),a===null))return;let l=e.ray.origin.distanceTo(gr);l<e.near||l>e.far||t.push({distance:l,point:gr.clone(),uv:$i.getInterpolation(gr,yo,xr,vo,xf,Ll,yf,new ve),face:null,object:this})}copy(e,t){return super.copy(e,t),e.center!==void 0&&this.center.copy(e.center),this.material=e.material,this}};function Mo(s,e,t,n,i,r){Rs.subVectors(s,t).addScalar(.5).multiply(n),i!==void 0?(_r.x=r*Rs.x-i*Rs.y,_r.y=i*Rs.x+r*Rs.y):_r.copy(Rs),s.copy(e),s.x+=_r.x,s.y+=_r.y,s.applyMatrix4(ld)}var vf=new C,Mf=new ot,bf=new ot,ky=new C,Sf=new Ue,bo=new C,Il=new sn,Tf=new Ue,Dl=new Vs,$o=class extends Xe{constructor(e,t){super(e,t),this.isSkinnedMesh=!0,this.type="SkinnedMesh",this.bindMode=ru,this.bindMatrix=new Ue,this.bindMatrixInverse=new Ue,this.boundingBox=null,this.boundingSphere=null}computeBoundingBox(){let e=this.geometry;this.boundingBox===null&&(this.boundingBox=new bn),this.boundingBox.makeEmpty();let t=e.getAttribute("position");for(let n=0;n<t.count;n++)this.getVertexPosition(n,bo),this.boundingBox.expandByPoint(bo)}computeBoundingSphere(){let e=this.geometry;this.boundingSphere===null&&(this.boundingSphere=new sn),this.boundingSphere.makeEmpty();let t=e.getAttribute("position");for(let n=0;n<t.count;n++)this.getVertexPosition(n,bo),this.boundingSphere.expandByPoint(bo)}copy(e,t){return super.copy(e,t),this.bindMode=e.bindMode,this.bindMatrix.copy(e.bindMatrix),this.bindMatrixInverse.copy(e.bindMatrixInverse),this.skeleton=e.skeleton,e.boundingBox!==null&&(this.boundingBox=e.boundingBox.clone()),e.boundingSphere!==null&&(this.boundingSphere=e.boundingSphere.clone()),this}raycast(e,t){let n=this.material,i=this.matrixWorld;n!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),Il.copy(this.boundingSphere),Il.applyMatrix4(i),e.ray.intersectsSphere(Il)!==!1&&(Tf.copy(i).invert(),Dl.copy(e.ray).applyMatrix4(Tf),!(this.boundingBox!==null&&Dl.intersectsBox(this.boundingBox)===!1)&&this._computeIntersections(e,t,Dl)))}getVertexPosition(e,t){return super.getVertexPosition(e,t),this.applyBoneTransform(e,t),t}bind(e,t){this.skeleton=e,t===void 0&&(this.updateMatrixWorld(!0),this.skeleton.calculateInverses(),t=this.matrixWorld),this.bindMatrix.copy(t),this.bindMatrixInverse.copy(t).invert()}pose(){this.skeleton.pose()}normalizeSkinWeights(){let e=new ot,t=this.geometry.attributes.skinWeight;for(let n=0,i=t.count;n<i;n++){e.fromBufferAttribute(t,n);let r=1/e.manhattanLength();r!==1/0?e.multiplyScalar(r):e.set(1,0,0,0),t.setXYZW(n,e.x,e.y,e.z,e.w)}}updateMatrixWorld(e){super.updateMatrixWorld(e),this.bindMode===ru?this.bindMatrixInverse.copy(this.matrixWorld).invert():this.bindMode===fm?this.bindMatrixInverse.copy(this.bindMatrix).invert():console.warn("THREE.SkinnedMesh: Unrecognized bindMode: "+this.bindMode)}applyBoneTransform(e,t){let n=this.skeleton,i=this.geometry;Mf.fromBufferAttribute(i.attributes.skinIndex,e),bf.fromBufferAttribute(i.attributes.skinWeight,e),vf.copy(t).applyMatrix4(this.bindMatrix),t.set(0,0,0);for(let r=0;r<4;r++){let o=bf.getComponent(r);if(o!==0){let a=Mf.getComponent(r);Sf.multiplyMatrices(n.bones[a].matrixWorld,n.boneInverses[a]),t.addScaledVector(ky.copy(vf).applyMatrix4(Sf),o)}}return t.applyMatrix4(this.bindMatrixInverse)}boneTransform(e,t){return console.warn("THREE.SkinnedMesh: .boneTransform() was renamed to .applyBoneTransform() in r151."),this.applyBoneTransform(e,t)}},Dr=class extends pt{constructor(){super(),this.isBone=!0,this.type="Bone"}},si=class extends Nt{constructor(e=null,t=1,n=1,i,r,o,a,l,c=Je,h=Je,u,f){super(null,o,a,l,c,h,i,r,u,f),this.isDataTexture=!0,this.image={data:e,width:t,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}},wf=new Ue,zy=new Ue,Zo=class s{constructor(e=[],t=[]){this.uuid=Ln(),this.bones=e.slice(0),this.boneInverses=t,this.boneMatrices=null,this.boneTexture=null,this.init()}init(){let e=this.bones,t=this.boneInverses;if(this.boneMatrices=new Float32Array(e.length*16),t.length===0)this.calculateInverses();else if(e.length!==t.length){console.warn("THREE.Skeleton: Number of inverse bone matrices does not match amount of bones."),this.boneInverses=[];for(let n=0,i=this.bones.length;n<i;n++)this.boneInverses.push(new Ue)}}calculateInverses(){this.boneInverses.length=0;for(let e=0,t=this.bones.length;e<t;e++){let n=new Ue;this.bones[e]&&n.copy(this.bones[e].matrixWorld).invert(),this.boneInverses.push(n)}}pose(){for(let e=0,t=this.bones.length;e<t;e++){let n=this.bones[e];n&&n.matrixWorld.copy(this.boneInverses[e]).invert()}for(let e=0,t=this.bones.length;e<t;e++){let n=this.bones[e];n&&(n.parent&&n.parent.isBone?(n.matrix.copy(n.parent.matrixWorld).invert(),n.matrix.multiply(n.matrixWorld)):n.matrix.copy(n.matrixWorld),n.matrix.decompose(n.position,n.quaternion,n.scale))}}update(){let e=this.bones,t=this.boneInverses,n=this.boneMatrices,i=this.boneTexture;for(let r=0,o=e.length;r<o;r++){let a=e[r]?e[r].matrixWorld:zy;wf.multiplyMatrices(a,t[r]),wf.toArray(n,r*16)}i!==null&&(i.needsUpdate=!0)}clone(){return new s(this.bones,this.boneInverses)}computeBoneTexture(){let e=Math.sqrt(this.bones.length*4);e=Math.ceil(e/4)*4,e=Math.max(e,4);let t=new Float32Array(e*e*4);t.set(this.boneMatrices);let n=new si(t,e,e,cn,ti);return n.needsUpdate=!0,this.boneMatrices=t,this.boneTexture=n,this}getBoneByName(e){for(let t=0,n=this.bones.length;t<n;t++){let i=this.bones[t];if(i.name===e)return i}}dispose(){this.boneTexture!==null&&(this.boneTexture.dispose(),this.boneTexture=null)}fromJSON(e,t){this.uuid=e.uuid;for(let n=0,i=e.bones.length;n<i;n++){let r=e.bones[n],o=t[r];o===void 0&&(console.warn("THREE.Skeleton: No bone found with UUID:",r),o=new Dr),this.bones.push(o),this.boneInverses.push(new Ue().fromArray(e.boneInverses[n]))}return this.init(),this}toJSON(){let e={metadata:{version:4.6,type:"Skeleton",generator:"Skeleton.toJSON"},bones:[],boneInverses:[]};e.uuid=this.uuid;let t=this.bones,n=this.boneInverses;for(let i=0,r=t.length;i<r;i++){let o=t[i];e.bones.push(o.uuid);let a=n[i];e.boneInverses.push(a.toArray())}return e}},ns=class extends $e{constructor(e,t,n,i=1){super(e,t,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=i}copy(e){return super.copy(e),this.meshPerAttribute=e.meshPerAttribute,this}toJSON(){let e=super.toJSON();return e.meshPerAttribute=this.meshPerAttribute,e.isInstancedBufferAttribute=!0,e}},Cs=new Ue,Ef=new Ue,So=[],Af=new bn,Hy=new Ue,yr=new Xe,vr=new sn,qs=class extends Xe{constructor(e,t,n){super(e,t),this.isInstancedMesh=!0,this.instanceMatrix=new ns(new Float32Array(n*16),16),this.instanceColor=null,this.count=n,this.boundingBox=null,this.boundingSphere=null;for(let i=0;i<n;i++)this.setMatrixAt(i,Hy)}computeBoundingBox(){let e=this.geometry,t=this.count;this.boundingBox===null&&(this.boundingBox=new bn),e.boundingBox===null&&e.computeBoundingBox(),this.boundingBox.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,Cs),Af.copy(e.boundingBox).applyMatrix4(Cs),this.boundingBox.union(Af)}computeBoundingSphere(){let e=this.geometry,t=this.count;this.boundingSphere===null&&(this.boundingSphere=new sn),e.boundingSphere===null&&e.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,Cs),vr.copy(e.boundingSphere).applyMatrix4(Cs),this.boundingSphere.union(vr)}copy(e,t){return super.copy(e,t),this.instanceMatrix.copy(e.instanceMatrix),e.instanceColor!==null&&(this.instanceColor=e.instanceColor.clone()),this.count=e.count,e.boundingBox!==null&&(this.boundingBox=e.boundingBox.clone()),e.boundingSphere!==null&&(this.boundingSphere=e.boundingSphere.clone()),this}getColorAt(e,t){t.fromArray(this.instanceColor.array,e*3)}getMatrixAt(e,t){t.fromArray(this.instanceMatrix.array,e*16)}raycast(e,t){let n=this.matrixWorld,i=this.count;if(yr.geometry=this.geometry,yr.material=this.material,yr.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),vr.copy(this.boundingSphere),vr.applyMatrix4(n),e.ray.intersectsSphere(vr)!==!1))for(let r=0;r<i;r++){this.getMatrixAt(r,Cs),Ef.multiplyMatrices(n,Cs),yr.matrixWorld=Ef,yr.raycast(e,So);for(let o=0,a=So.length;o<a;o++){let l=So[o];l.instanceId=r,l.object=this,t.push(l)}So.length=0}}setColorAt(e,t){this.instanceColor===null&&(this.instanceColor=new ns(new Float32Array(this.instanceMatrix.count*3),3)),t.toArray(this.instanceColor.array,e*3)}setMatrixAt(e,t){t.toArray(this.instanceMatrix.array,e*16)}updateMorphTargets(){}dispose(){this.dispatchEvent({type:"dispose"})}};var Nr=class extends rn{constructor(e){super(),this.isLineBasicMaterial=!0,this.type="LineBasicMaterial",this.color=new fe(16777215),this.map=null,this.linewidth=1,this.linecap="round",this.linejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.linewidth=e.linewidth,this.linecap=e.linecap,this.linejoin=e.linejoin,this.fog=e.fog,this}},Rf=new C,Cf=new C,Pf=new Ue,Nl=new Vs,To=new sn,Ys=class extends pt{constructor(e=new xt,t=new Nr){super(),this.isLine=!0,this.type="Line",this.geometry=e,this.material=t,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}computeLineDistances(){let e=this.geometry;if(e.index===null){let t=e.attributes.position,n=[0];for(let i=1,r=t.count;i<r;i++)Rf.fromBufferAttribute(t,i-1),Cf.fromBufferAttribute(t,i),n[i]=n[i-1],n[i]+=Rf.distanceTo(Cf);e.setAttribute("lineDistance",new wt(n,1))}else console.warn("THREE.Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}raycast(e,t){let n=this.geometry,i=this.matrixWorld,r=e.params.Line.threshold,o=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),To.copy(n.boundingSphere),To.applyMatrix4(i),To.radius+=r,e.ray.intersectsSphere(To)===!1)return;Pf.copy(i).invert(),Nl.copy(e.ray).applyMatrix4(Pf);let a=r/((this.scale.x+this.scale.y+this.scale.z)/3),l=a*a,c=new C,h=new C,u=new C,f=new C,d=this.isLineSegments?2:1,g=n.index,m=n.attributes.position;if(g!==null){let p=Math.max(0,o.start),y=Math.min(g.count,o.start+o.count);for(let x=p,M=y-1;x<M;x+=d){let E=g.getX(x),T=g.getX(x+1);if(c.fromBufferAttribute(m,E),h.fromBufferAttribute(m,T),Nl.distanceSqToSegment(c,h,f,u)>l)continue;f.applyMatrix4(this.matrixWorld);let I=e.ray.origin.distanceTo(f);I<e.near||I>e.far||t.push({distance:I,point:u.clone().applyMatrix4(this.matrixWorld),index:x,face:null,faceIndex:null,object:this})}}else{let p=Math.max(0,o.start),y=Math.min(m.count,o.start+o.count);for(let x=p,M=y-1;x<M;x+=d){if(c.fromBufferAttribute(m,x),h.fromBufferAttribute(m,x+1),Nl.distanceSqToSegment(c,h,f,u)>l)continue;f.applyMatrix4(this.matrixWorld);let T=e.ray.origin.distanceTo(f);T<e.near||T>e.far||t.push({distance:T,point:u.clone().applyMatrix4(this.matrixWorld),index:x,face:null,faceIndex:null,object:this})}}}updateMorphTargets(){let t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){let i=t[n[0]];if(i!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=i.length;r<o;r++){let a=i[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}},Lf=new C,If=new C,jo=class extends Ys{constructor(e,t){super(e,t),this.isLineSegments=!0,this.type="LineSegments"}computeLineDistances(){let e=this.geometry;if(e.index===null){let t=e.attributes.position,n=[];for(let i=0,r=t.count;i<r;i+=2)Lf.fromBufferAttribute(t,i),If.fromBufferAttribute(t,i+1),n[i]=i===0?0:n[i-1],n[i+1]=n[i]+Lf.distanceTo(If);e.setAttribute("lineDistance",new wt(n,1))}else console.warn("THREE.LineSegments.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}},Jo=class extends Ys{constructor(e,t){super(e,t),this.isLineLoop=!0,this.type="LineLoop"}},Ur=class extends rn{constructor(e){super(),this.isPointsMaterial=!0,this.type="PointsMaterial",this.color=new fe(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.size=e.size,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}},Df=new Ue,sc=new Vs,wo=new sn,Eo=new C,Ks=class extends pt{constructor(e=new xt,t=new Ur){super(),this.isPoints=!0,this.type="Points",this.geometry=e,this.material=t,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}raycast(e,t){let n=this.geometry,i=this.matrixWorld,r=e.params.Points.threshold,o=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),wo.copy(n.boundingSphere),wo.applyMatrix4(i),wo.radius+=r,e.ray.intersectsSphere(wo)===!1)return;Df.copy(i).invert(),sc.copy(e.ray).applyMatrix4(Df);let a=r/((this.scale.x+this.scale.y+this.scale.z)/3),l=a*a,c=n.index,u=n.attributes.position;if(c!==null){let f=Math.max(0,o.start),d=Math.min(c.count,o.start+o.count);for(let g=f,_=d;g<_;g++){let m=c.getX(g);Eo.fromBufferAttribute(u,m),Nf(Eo,m,l,i,e,t,this)}}else{let f=Math.max(0,o.start),d=Math.min(u.count,o.start+o.count);for(let g=f,_=d;g<_;g++)Eo.fromBufferAttribute(u,g),Nf(Eo,g,l,i,e,t,this)}}updateMorphTargets(){let t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){let i=t[n[0]];if(i!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=i.length;r<o;r++){let a=i[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}};function Nf(s,e,t,n,i,r,o){let a=sc.distanceSqToPoint(s);if(a<t){let l=new C;sc.closestPointToPoint(s,l),l.applyMatrix4(n);let c=i.ray.origin.distanceTo(l);if(c<i.near||c>i.far)return;r.push({distance:c,distanceToRay:Math.sqrt(a),point:l,index:e,face:null,object:o})}}var Hn=class extends Nt{constructor(e,t,n,i,r,o,a,l,c){super(e,t,n,i,r,o,a,l,c),this.isCanvasTexture=!0,this.needsUpdate=!0}};var is=class s extends xt{constructor(e=1,t=1,n=1,i=32,r=1,o=!1,a=0,l=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:e,radiusBottom:t,height:n,radialSegments:i,heightSegments:r,openEnded:o,thetaStart:a,thetaLength:l};let c=this;i=Math.floor(i),r=Math.floor(r);let h=[],u=[],f=[],d=[],g=0,_=[],m=n/2,p=0;y(),o===!1&&(e>0&&x(!0),t>0&&x(!1)),this.setIndex(h),this.setAttribute("position",new wt(u,3)),this.setAttribute("normal",new wt(f,3)),this.setAttribute("uv",new wt(d,2));function y(){let M=new C,E=new C,T=0,R=(t-e)/n;for(let I=0;I<=r;I++){let v=[],S=I/r,N=S*(t-e)+e;for(let V=0;V<=i;V++){let ee=V/i,L=ee*l+a,U=Math.sin(L),G=Math.cos(L);E.x=N*U,E.y=-S*n+m,E.z=N*G,u.push(E.x,E.y,E.z),M.set(U,R,G).normalize(),f.push(M.x,M.y,M.z),d.push(ee,1-S),v.push(g++)}_.push(v)}for(let I=0;I<i;I++)for(let v=0;v<r;v++){let S=_[v][I],N=_[v+1][I],V=_[v+1][I+1],ee=_[v][I+1];h.push(S,N,ee),h.push(N,V,ee),T+=6}c.addGroup(p,T,0),p+=T}function x(M){let E=g,T=new ve,R=new C,I=0,v=M===!0?e:t,S=M===!0?1:-1;for(let V=1;V<=i;V++)u.push(0,m*S,0),f.push(0,S,0),d.push(.5,.5),g++;let N=g;for(let V=0;V<=i;V++){let L=V/i*l+a,U=Math.cos(L),G=Math.sin(L);R.x=v*G,R.y=m*S,R.z=v*U,u.push(R.x,R.y,R.z),f.push(0,S,0),T.x=U*.5+.5,T.y=G*.5*S+.5,d.push(T.x,T.y),g++}for(let V=0;V<i;V++){let ee=E+V,L=N+V;M===!0?h.push(L,L+1,ee):h.push(L+1,L,ee),I+=3}c.addGroup(p,I,M===!0?1:2),p+=I}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new s(e.radiusTop,e.radiusBottom,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}};var rc=class s extends xt{constructor(e=[],t=[],n=1,i=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:e,indices:t,radius:n,detail:i};let r=[],o=[];a(i),c(n),h(),this.setAttribute("position",new wt(r,3)),this.setAttribute("normal",new wt(r.slice(),3)),this.setAttribute("uv",new wt(o,2)),i===0?this.computeVertexNormals():this.normalizeNormals();function a(y){let x=new C,M=new C,E=new C;for(let T=0;T<t.length;T+=3)d(t[T+0],x),d(t[T+1],M),d(t[T+2],E),l(x,M,E,y)}function l(y,x,M,E){let T=E+1,R=[];for(let I=0;I<=T;I++){R[I]=[];let v=y.clone().lerp(M,I/T),S=x.clone().lerp(M,I/T),N=T-I;for(let V=0;V<=N;V++)V===0&&I===T?R[I][V]=v:R[I][V]=v.clone().lerp(S,V/N)}for(let I=0;I<T;I++)for(let v=0;v<2*(T-I)-1;v++){let S=Math.floor(v/2);v%2===0?(f(R[I][S+1]),f(R[I+1][S]),f(R[I][S])):(f(R[I][S+1]),f(R[I+1][S+1]),f(R[I+1][S]))}}function c(y){let x=new C;for(let M=0;M<r.length;M+=3)x.x=r[M+0],x.y=r[M+1],x.z=r[M+2],x.normalize().multiplyScalar(y),r[M+0]=x.x,r[M+1]=x.y,r[M+2]=x.z}function h(){let y=new C;for(let x=0;x<r.length;x+=3){y.x=r[x+0],y.y=r[x+1],y.z=r[x+2];let M=m(y)/2/Math.PI+.5,E=p(y)/Math.PI+.5;o.push(M,1-E)}g(),u()}function u(){for(let y=0;y<o.length;y+=6){let x=o[y+0],M=o[y+2],E=o[y+4],T=Math.max(x,M,E),R=Math.min(x,M,E);T>.9&&R<.1&&(x<.2&&(o[y+0]+=1),M<.2&&(o[y+2]+=1),E<.2&&(o[y+4]+=1))}}function f(y){r.push(y.x,y.y,y.z)}function d(y,x){let M=y*3;x.x=e[M+0],x.y=e[M+1],x.z=e[M+2]}function g(){let y=new C,x=new C,M=new C,E=new C,T=new ve,R=new ve,I=new ve;for(let v=0,S=0;v<r.length;v+=9,S+=6){y.set(r[v+0],r[v+1],r[v+2]),x.set(r[v+3],r[v+4],r[v+5]),M.set(r[v+6],r[v+7],r[v+8]),T.set(o[S+0],o[S+1]),R.set(o[S+2],o[S+3]),I.set(o[S+4],o[S+5]),E.copy(y).add(x).add(M).divideScalar(3);let N=m(E);_(T,S+0,y,N),_(R,S+2,x,N),_(I,S+4,M,N)}}function _(y,x,M,E){E<0&&y.x===1&&(o[x]=y.x-1),M.x===0&&M.z===0&&(o[x]=E/2/Math.PI+.5)}function m(y){return Math.atan2(y.z,-y.x)}function p(y){return Math.atan2(-y.y,Math.sqrt(y.x*y.x+y.z*y.z))}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new s(e.vertices,e.indices,e.radius,e.details)}};var Qo=class s extends rc{constructor(e=1,t=0){let n=(1+Math.sqrt(5))/2,i=[-1,n,0,1,n,0,-1,-n,0,1,-n,0,0,-1,n,0,1,n,0,-1,-n,0,1,-n,n,0,-1,n,0,1,-n,0,-1,-n,0,1],r=[0,11,5,0,5,1,0,1,7,0,7,10,0,10,11,1,5,9,5,11,4,11,10,2,10,7,6,7,1,8,3,9,4,3,4,2,3,2,6,3,6,8,3,8,9,4,9,5,2,4,11,6,2,10,8,6,7,9,8,1];super(i,r,e,t),this.type="IcosahedronGeometry",this.parameters={radius:e,detail:t}}static fromJSON(e){return new s(e.radius,e.detail)}};var ea=class s extends xt{constructor(e=1,t=32,n=16,i=0,r=Math.PI*2,o=0,a=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:e,widthSegments:t,heightSegments:n,phiStart:i,phiLength:r,thetaStart:o,thetaLength:a},t=Math.max(3,Math.floor(t)),n=Math.max(2,Math.floor(n));let l=Math.min(o+a,Math.PI),c=0,h=[],u=new C,f=new C,d=[],g=[],_=[],m=[];for(let p=0;p<=n;p++){let y=[],x=p/n,M=0;p===0&&o===0?M=.5/t:p===n&&l===Math.PI&&(M=-.5/t);for(let E=0;E<=t;E++){let T=E/t;u.x=-e*Math.cos(i+T*r)*Math.sin(o+x*a),u.y=e*Math.cos(o+x*a),u.z=e*Math.sin(i+T*r)*Math.sin(o+x*a),g.push(u.x,u.y,u.z),f.copy(u).normalize(),_.push(f.x,f.y,f.z),m.push(T+M,1-x),y.push(c++)}h.push(y)}for(let p=0;p<n;p++)for(let y=0;y<t;y++){let x=h[p][y+1],M=h[p][y],E=h[p+1][y],T=h[p+1][y+1];(p!==0||o>0)&&d.push(x,M,T),(p!==n-1||l<Math.PI)&&d.push(M,E,T)}this.setIndex(d),this.setAttribute("position",new wt(g,3)),this.setAttribute("normal",new wt(_,3)),this.setAttribute("uv",new wt(m,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new s(e.radius,e.widthSegments,e.heightSegments,e.phiStart,e.phiLength,e.thetaStart,e.thetaLength)}};var ri=class extends rn{constructor(e){super(),this.isMeshStandardMaterial=!0,this.defines={STANDARD:""},this.type="MeshStandardMaterial",this.color=new fe(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new fe(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Ec,this.normalScale=new ve(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.defines={STANDARD:""},this.color.copy(e.color),this.roughness=e.roughness,this.metalness=e.metalness,this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.roughnessMap=e.roughnessMap,this.metalnessMap=e.metalnessMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapIntensity=e.envMapIntensity,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}},Sn=class extends ri{constructor(e){super(),this.isMeshPhysicalMaterial=!0,this.defines={STANDARD:"",PHYSICAL:""},this.type="MeshPhysicalMaterial",this.anisotropyRotation=0,this.anisotropyMap=null,this.clearcoatMap=null,this.clearcoatRoughness=0,this.clearcoatRoughnessMap=null,this.clearcoatNormalScale=new ve(1,1),this.clearcoatNormalMap=null,this.ior=1.5,Object.defineProperty(this,"reflectivity",{get:function(){return qt(2.5*(this.ior-1)/(this.ior+1),0,1)},set:function(t){this.ior=(1+.4*t)/(1-.4*t)}}),this.iridescenceMap=null,this.iridescenceIOR=1.3,this.iridescenceThicknessRange=[100,400],this.iridescenceThicknessMap=null,this.sheenColor=new fe(0),this.sheenColorMap=null,this.sheenRoughness=1,this.sheenRoughnessMap=null,this.transmissionMap=null,this.thickness=0,this.thicknessMap=null,this.attenuationDistance=1/0,this.attenuationColor=new fe(1,1,1),this.specularIntensity=1,this.specularIntensityMap=null,this.specularColor=new fe(1,1,1),this.specularColorMap=null,this._anisotropy=0,this._clearcoat=0,this._iridescence=0,this._sheen=0,this._transmission=0,this.setValues(e)}get anisotropy(){return this._anisotropy}set anisotropy(e){this._anisotropy>0!=e>0&&this.version++,this._anisotropy=e}get clearcoat(){return this._clearcoat}set clearcoat(e){this._clearcoat>0!=e>0&&this.version++,this._clearcoat=e}get iridescence(){return this._iridescence}set iridescence(e){this._iridescence>0!=e>0&&this.version++,this._iridescence=e}get sheen(){return this._sheen}set sheen(e){this._sheen>0!=e>0&&this.version++,this._sheen=e}get transmission(){return this._transmission}set transmission(e){this._transmission>0!=e>0&&this.version++,this._transmission=e}copy(e){return super.copy(e),this.defines={STANDARD:"",PHYSICAL:""},this.anisotropy=e.anisotropy,this.anisotropyRotation=e.anisotropyRotation,this.anisotropyMap=e.anisotropyMap,this.clearcoat=e.clearcoat,this.clearcoatMap=e.clearcoatMap,this.clearcoatRoughness=e.clearcoatRoughness,this.clearcoatRoughnessMap=e.clearcoatRoughnessMap,this.clearcoatNormalMap=e.clearcoatNormalMap,this.clearcoatNormalScale.copy(e.clearcoatNormalScale),this.ior=e.ior,this.iridescence=e.iridescence,this.iridescenceMap=e.iridescenceMap,this.iridescenceIOR=e.iridescenceIOR,this.iridescenceThicknessRange=[...e.iridescenceThicknessRange],this.iridescenceThicknessMap=e.iridescenceThicknessMap,this.sheen=e.sheen,this.sheenColor.copy(e.sheenColor),this.sheenColorMap=e.sheenColorMap,this.sheenRoughness=e.sheenRoughness,this.sheenRoughnessMap=e.sheenRoughnessMap,this.transmission=e.transmission,this.transmissionMap=e.transmissionMap,this.thickness=e.thickness,this.thicknessMap=e.thicknessMap,this.attenuationDistance=e.attenuationDistance,this.attenuationColor.copy(e.attenuationColor),this.specularIntensity=e.specularIntensity,this.specularIntensityMap=e.specularIntensityMap,this.specularColor.copy(e.specularColor),this.specularColorMap=e.specularColorMap,this}};var $s=class extends rn{constructor(e){super(),this.isMeshLambertMaterial=!0,this.type="MeshLambertMaterial",this.color=new fe(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new fe(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Ec,this.normalScale=new ve(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.combine=yc,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}};function Ao(s,e,t){return!s||!t&&s.constructor===e?s:typeof e.BYTES_PER_ELEMENT=="number"?new e(s):Array.prototype.slice.call(s)}function Vy(s){return ArrayBuffer.isView(s)&&!(s instanceof DataView)}function Gy(s){function e(i,r){return s[i]-s[r]}let t=s.length,n=new Array(t);for(let i=0;i!==t;++i)n[i]=i;return n.sort(e),n}function Uf(s,e,t){let n=s.length,i=new s.constructor(n);for(let r=0,o=0;o!==n;++r){let a=t[r]*e;for(let l=0;l!==e;++l)i[o++]=s[a+l]}return i}function cd(s,e,t,n){let i=1,r=s[0];for(;r!==void 0&&r[n]===void 0;)r=s[i++];if(r===void 0)return;let o=r[n];if(o!==void 0)if(Array.isArray(o))do o=r[n],o!==void 0&&(e.push(r.time),t.push.apply(t,o)),r=s[i++];while(r!==void 0);else if(o.toArray!==void 0)do o=r[n],o!==void 0&&(e.push(r.time),o.toArray(t,t.length)),r=s[i++];while(r!==void 0);else do o=r[n],o!==void 0&&(e.push(r.time),t.push(o)),r=s[i++];while(r!==void 0)}var wi=class{constructor(e,t,n,i){this.parameterPositions=e,this._cachedIndex=0,this.resultBuffer=i!==void 0?i:new t.constructor(n),this.sampleValues=t,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(e){let t=this.parameterPositions,n=this._cachedIndex,i=t[n],r=t[n-1];e:{t:{let o;n:{i:if(!(e<i)){for(let a=n+2;;){if(i===void 0){if(e<r)break i;return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===a)break;if(r=i,i=t[++n],e<i)break t}o=t.length;break n}if(!(e>=r)){let a=t[1];e<a&&(n=2,r=a);for(let l=n-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===l)break;if(i=r,r=t[--n-1],e>=r)break t}o=n,n=0;break n}break e}for(;n<o;){let a=n+o>>>1;e<t[a]?o=a:n=a+1}if(i=t[n],r=t[n-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(i===void 0)return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,r,i)}return this.interpolate_(n,r,e,i)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(e){let t=this.resultBuffer,n=this.sampleValues,i=this.valueSize,r=e*i;for(let o=0;o!==i;++o)t[o]=n[r+o];return t}interpolate_(){throw new Error("call to abstract method")}intervalChanged_(){}},oc=class extends wi{constructor(e,t,n,i){super(e,t,n,i),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:Ps,endingEnd:Ps}}intervalChanged_(e,t,n){let i=this.parameterPositions,r=e-2,o=e+1,a=i[r],l=i[o];if(a===void 0)switch(this.getSettings_().endingStart){case Ls:r=e,a=2*t-n;break;case Lo:r=i.length-2,a=t+i[r]-i[r+1];break;default:r=e,a=n}if(l===void 0)switch(this.getSettings_().endingEnd){case Ls:o=e,l=2*n-t;break;case Lo:o=1,l=n+i[1]-i[0];break;default:o=e-1,l=t}let c=(n-t)*.5,h=this.valueSize;this._weightPrev=c/(t-a),this._weightNext=c/(l-n),this._offsetPrev=r*h,this._offsetNext=o*h}interpolate_(e,t,n,i){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=e*a,c=l-a,h=this._offsetPrev,u=this._offsetNext,f=this._weightPrev,d=this._weightNext,g=(n-t)/(i-t),_=g*g,m=_*g,p=-f*m+2*f*_-f*g,y=(1+f)*m+(-1.5-2*f)*_+(-.5+f)*g+1,x=(-1-d)*m+(1.5+d)*_+.5*g,M=d*m-d*_;for(let E=0;E!==a;++E)r[E]=p*o[h+E]+y*o[c+E]+x*o[l+E]+M*o[u+E];return r}},ta=class extends wi{constructor(e,t,n,i){super(e,t,n,i)}interpolate_(e,t,n,i){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=e*a,c=l-a,h=(n-t)/(i-t),u=1-h;for(let f=0;f!==a;++f)r[f]=o[c+f]*u+o[l+f]*h;return r}},ac=class extends wi{constructor(e,t,n,i){super(e,t,n,i)}interpolate_(e){return this.copySampleValue_(e-1)}},Tn=class{constructor(e,t,n,i){if(e===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(t===void 0||t.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+e);this.name=e,this.times=Ao(t,this.TimeBufferType),this.values=Ao(n,this.ValueBufferType),this.setInterpolation(i||this.DefaultInterpolation)}static toJSON(e){let t=e.constructor,n;if(t.toJSON!==this.toJSON)n=t.toJSON(e);else{n={name:e.name,times:Ao(e.times,Array),values:Ao(e.values,Array)};let i=e.getInterpolation();i!==e.DefaultInterpolation&&(n.interpolation=i)}return n.type=e.ValueTypeName,n}InterpolantFactoryMethodDiscrete(e){return new ac(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodLinear(e){return new ta(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodSmooth(e){return new oc(this.times,this.values,this.getValueSize(),e)}setInterpolation(e){let t;switch(e){case zs:t=this.InterpolantFactoryMethodDiscrete;break;case es:t=this.InterpolantFactoryMethodLinear;break;case ll:t=this.InterpolantFactoryMethodSmooth;break}if(t===void 0){let n="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(e!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(n);return console.warn("THREE.KeyframeTrack:",n),this}return this.createInterpolant=t,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return zs;case this.InterpolantFactoryMethodLinear:return es;case this.InterpolantFactoryMethodSmooth:return ll}}getValueSize(){return this.values.length/this.times.length}shift(e){if(e!==0){let t=this.times;for(let n=0,i=t.length;n!==i;++n)t[n]+=e}return this}scale(e){if(e!==1){let t=this.times;for(let n=0,i=t.length;n!==i;++n)t[n]*=e}return this}trim(e,t){let n=this.times,i=n.length,r=0,o=i-1;for(;r!==i&&n[r]<e;)++r;for(;o!==-1&&n[o]>t;)--o;if(++o,r!==0||o!==i){r>=o&&(o=Math.max(o,1),r=o-1);let a=this.getValueSize();this.times=n.slice(r,o),this.values=this.values.slice(r*a,o*a)}return this}validate(){let e=!0,t=this.getValueSize();t-Math.floor(t)!==0&&(console.error("THREE.KeyframeTrack: Invalid value size in track.",this),e=!1);let n=this.times,i=this.values,r=n.length;r===0&&(console.error("THREE.KeyframeTrack: Track is empty.",this),e=!1);let o=null;for(let a=0;a!==r;a++){let l=n[a];if(typeof l=="number"&&isNaN(l)){console.error("THREE.KeyframeTrack: Time is not a valid number.",this,a,l),e=!1;break}if(o!==null&&o>l){console.error("THREE.KeyframeTrack: Out of order keys.",this,a,l,o),e=!1;break}o=l}if(i!==void 0&&Vy(i))for(let a=0,l=i.length;a!==l;++a){let c=i[a];if(isNaN(c)){console.error("THREE.KeyframeTrack: Value is not a valid number.",this,a,c),e=!1;break}}return e}optimize(){let e=this.times.slice(),t=this.values.slice(),n=this.getValueSize(),i=this.getInterpolation()===ll,r=e.length-1,o=1;for(let a=1;a<r;++a){let l=!1,c=e[a],h=e[a+1];if(c!==h&&(a!==1||c!==e[0]))if(i)l=!0;else{let u=a*n,f=u-n,d=u+n;for(let g=0;g!==n;++g){let _=t[u+g];if(_!==t[f+g]||_!==t[d+g]){l=!0;break}}}if(l){if(a!==o){e[o]=e[a];let u=a*n,f=o*n;for(let d=0;d!==n;++d)t[f+d]=t[u+d]}++o}}if(r>0){e[o]=e[r];for(let a=r*n,l=o*n,c=0;c!==n;++c)t[l+c]=t[a+c];++o}return o!==e.length?(this.times=e.slice(0,o),this.values=t.slice(0,o*n)):(this.times=e,this.values=t),this}clone(){let e=this.times.slice(),t=this.values.slice(),n=this.constructor,i=new n(this.name,e,t);return i.createInterpolant=this.createInterpolant,i}};Tn.prototype.TimeBufferType=Float32Array;Tn.prototype.ValueBufferType=Float32Array;Tn.prototype.DefaultInterpolation=es;var Ei=class extends Tn{};Ei.prototype.ValueTypeName="bool";Ei.prototype.ValueBufferType=Array;Ei.prototype.DefaultInterpolation=zs;Ei.prototype.InterpolantFactoryMethodLinear=void 0;Ei.prototype.InterpolantFactoryMethodSmooth=void 0;var na=class extends Tn{};na.prototype.ValueTypeName="color";var oi=class extends Tn{};oi.prototype.ValueTypeName="number";var lc=class extends wi{constructor(e,t,n,i){super(e,t,n,i)}interpolate_(e,t,n,i){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=(n-t)/(i-t),c=e*a;for(let h=c+a;c!==h;c+=4)hn.slerpFlat(r,0,o,c-a,o,c,l);return r}},Vn=class extends Tn{InterpolantFactoryMethodLinear(e){return new lc(this.times,this.values,this.getValueSize(),e)}};Vn.prototype.ValueTypeName="quaternion";Vn.prototype.DefaultInterpolation=es;Vn.prototype.InterpolantFactoryMethodSmooth=void 0;var Ai=class extends Tn{};Ai.prototype.ValueTypeName="string";Ai.prototype.ValueBufferType=Array;Ai.prototype.DefaultInterpolation=zs;Ai.prototype.InterpolantFactoryMethodLinear=void 0;Ai.prototype.InterpolantFactoryMethodSmooth=void 0;var Nn=class extends Tn{};Nn.prototype.ValueTypeName="vector";var Ri=class{constructor(e,t=-1,n,i=Tc){this.name=e,this.tracks=n,this.duration=t,this.blendMode=i,this.uuid=Ln(),this.duration<0&&this.resetDuration()}static parse(e){let t=[],n=e.tracks,i=1/(e.fps||1);for(let o=0,a=n.length;o!==a;++o)t.push(Xy(n[o]).scale(i));let r=new this(e.name,e.duration,t,e.blendMode);return r.uuid=e.uuid,r}static toJSON(e){let t=[],n=e.tracks,i={name:e.name,duration:e.duration,tracks:t,uuid:e.uuid,blendMode:e.blendMode};for(let r=0,o=n.length;r!==o;++r)t.push(Tn.toJSON(n[r]));return i}static CreateFromMorphTargetSequence(e,t,n,i){let r=t.length,o=[];for(let a=0;a<r;a++){let l=[],c=[];l.push((a+r-1)%r,a,(a+1)%r),c.push(0,1,0);let h=Gy(l);l=Uf(l,1,h),c=Uf(c,1,h),!i&&l[0]===0&&(l.push(r),c.push(c[0])),o.push(new oi(".morphTargetInfluences["+t[a].name+"]",l,c).scale(1/n))}return new this(e,-1,o)}static findByName(e,t){let n=e;if(!Array.isArray(e)){let i=e;n=i.geometry&&i.geometry.animations||i.animations}for(let i=0;i<n.length;i++)if(n[i].name===t)return n[i];return null}static CreateClipsFromMorphTargetSequences(e,t,n){let i={},r=/^([\w-]*?)([\d]+)$/;for(let a=0,l=e.length;a<l;a++){let c=e[a],h=c.name.match(r);if(h&&h.length>1){let u=h[1],f=i[u];f||(i[u]=f=[]),f.push(c)}}let o=[];for(let a in i)o.push(this.CreateFromMorphTargetSequence(a,i[a],t,n));return o}static parseAnimation(e,t){if(!e)return console.error("THREE.AnimationClip: No animation in JSONLoader data."),null;let n=function(u,f,d,g,_){if(d.length!==0){let m=[],p=[];cd(d,m,p,g),m.length!==0&&_.push(new u(f,m,p))}},i=[],r=e.name||"default",o=e.fps||30,a=e.blendMode,l=e.length||-1,c=e.hierarchy||[];for(let u=0;u<c.length;u++){let f=c[u].keys;if(!(!f||f.length===0))if(f[0].morphTargets){let d={},g;for(g=0;g<f.length;g++)if(f[g].morphTargets)for(let _=0;_<f[g].morphTargets.length;_++)d[f[g].morphTargets[_]]=-1;for(let _ in d){let m=[],p=[];for(let y=0;y!==f[g].morphTargets.length;++y){let x=f[g];m.push(x.time),p.push(x.morphTarget===_?1:0)}i.push(new oi(".morphTargetInfluence["+_+"]",m,p))}l=d.length*o}else{let d=".bones["+t[u].name+"]";n(Nn,d+".position",f,"pos",i),n(Vn,d+".quaternion",f,"rot",i),n(Nn,d+".scale",f,"scl",i)}}return i.length===0?null:new this(r,l,i,a)}resetDuration(){let e=this.tracks,t=0;for(let n=0,i=e.length;n!==i;++n){let r=this.tracks[n];t=Math.max(t,r.times[r.times.length-1])}return this.duration=t,this}trim(){for(let e=0;e<this.tracks.length;e++)this.tracks[e].trim(0,this.duration);return this}validate(){let e=!0;for(let t=0;t<this.tracks.length;t++)e=e&&this.tracks[t].validate();return e}optimize(){for(let e=0;e<this.tracks.length;e++)this.tracks[e].optimize();return this}clone(){let e=[];for(let t=0;t<this.tracks.length;t++)e.push(this.tracks[t].clone());return new this.constructor(this.name,this.duration,e,this.blendMode)}toJSON(){return this.constructor.toJSON(this)}};function Wy(s){switch(s.toLowerCase()){case"scalar":case"double":case"float":case"number":case"integer":return oi;case"vector":case"vector2":case"vector3":case"vector4":return Nn;case"color":return na;case"quaternion":return Vn;case"bool":case"boolean":return Ei;case"string":return Ai}throw new Error("THREE.KeyframeTrack: Unsupported typeName: "+s)}function Xy(s){if(s.type===void 0)throw new Error("THREE.KeyframeTrack: track type undefined, can not parse");let e=Wy(s.type);if(s.times===void 0){let t=[],n=[];cd(s.keys,t,n,"value"),s.times=t,s.values=n}return e.parse!==void 0?e.parse(s):new e(s.name,s.times,s.values,s.interpolation)}var yi={enabled:!1,files:{},add:function(s,e){this.enabled!==!1&&(this.files[s]=e)},get:function(s){if(this.enabled!==!1)return this.files[s]},remove:function(s){delete this.files[s]},clear:function(){this.files={}}},cc=class{constructor(e,t,n){let i=this,r=!1,o=0,a=0,l,c=[];this.onStart=void 0,this.onLoad=e,this.onProgress=t,this.onError=n,this.itemStart=function(h){a++,r===!1&&i.onStart!==void 0&&i.onStart(h,o,a),r=!0},this.itemEnd=function(h){o++,i.onProgress!==void 0&&i.onProgress(h,o,a),o===a&&(r=!1,i.onLoad!==void 0&&i.onLoad())},this.itemError=function(h){i.onError!==void 0&&i.onError(h)},this.resolveURL=function(h){return l?l(h):h},this.setURLModifier=function(h){return l=h,this},this.addHandler=function(h,u){return c.push(h,u),this},this.removeHandler=function(h){let u=c.indexOf(h);return u!==-1&&c.splice(u,2),this},this.getHandler=function(h){for(let u=0,f=c.length;u<f;u+=2){let d=c[u],g=c[u+1];if(d.global&&(d.lastIndex=0),d.test(h))return g}return null}}},qy=new cc,ai=class{constructor(e){this.manager=e!==void 0?e:qy,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={}}load(){}loadAsync(e,t){let n=this;return new Promise(function(i,r){n.load(e,i,t,r)})}parse(){}setCrossOrigin(e){return this.crossOrigin=e,this}setWithCredentials(e){return this.withCredentials=e,this}setPath(e){return this.path=e,this}setResourcePath(e){return this.resourcePath=e,this}setRequestHeader(e){return this.requestHeader=e,this}};ai.DEFAULT_MATERIAL_NAME="__DEFAULT";var Jn={},hc=class extends Error{constructor(e,t){super(e),this.response=t}},Or=class extends ai{constructor(e){super(e)}load(e,t,n,i){e===void 0&&(e=""),this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);let r=yi.get(e);if(r!==void 0)return this.manager.itemStart(e),setTimeout(()=>{t&&t(r),this.manager.itemEnd(e)},0),r;if(Jn[e]!==void 0){Jn[e].push({onLoad:t,onProgress:n,onError:i});return}Jn[e]=[],Jn[e].push({onLoad:t,onProgress:n,onError:i});let o=new Request(e,{headers:new Headers(this.requestHeader),credentials:this.withCredentials?"include":"same-origin"}),a=this.mimeType,l=this.responseType;fetch(o).then(c=>{if(c.status===200||c.status===0){if(c.status===0&&console.warn("THREE.FileLoader: HTTP Status 0 received."),typeof ReadableStream=="undefined"||c.body===void 0||c.body.getReader===void 0)return c;let h=Jn[e],u=c.body.getReader(),f=c.headers.get("Content-Length")||c.headers.get("X-File-Size"),d=f?parseInt(f):0,g=d!==0,_=0,m=new ReadableStream({start(p){y();function y(){u.read().then(({done:x,value:M})=>{if(x)p.close();else{_+=M.byteLength;let E=new ProgressEvent("progress",{lengthComputable:g,loaded:_,total:d});for(let T=0,R=h.length;T<R;T++){let I=h[T];I.onProgress&&I.onProgress(E)}p.enqueue(M),y()}})}}});return new Response(m)}else throw new hc(`fetch for "${c.url}" responded with ${c.status}: ${c.statusText}`,c)}).then(c=>{switch(l){case"arraybuffer":return c.arrayBuffer();case"blob":return c.blob();case"document":return c.text().then(h=>new DOMParser().parseFromString(h,a));case"json":return c.json();default:if(a===void 0)return c.text();{let u=/charset="?([^;"\s]*)"?/i.exec(a),f=u&&u[1]?u[1].toLowerCase():void 0,d=new TextDecoder(f);return c.arrayBuffer().then(g=>d.decode(g))}}}).then(c=>{yi.add(e,c);let h=Jn[e];delete Jn[e];for(let u=0,f=h.length;u<f;u++){let d=h[u];d.onLoad&&d.onLoad(c)}}).catch(c=>{let h=Jn[e];if(h===void 0)throw this.manager.itemError(e),c;delete Jn[e];for(let u=0,f=h.length;u<f;u++){let d=h[u];d.onError&&d.onError(c)}this.manager.itemError(e)}).finally(()=>{this.manager.itemEnd(e)}),this.manager.itemStart(e)}setResponseType(e){return this.responseType=e,this}setMimeType(e){return this.mimeType=e,this}};var uc=class extends ai{constructor(e){super(e)}load(e,t,n,i){this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);let r=this,o=yi.get(e);if(o!==void 0)return r.manager.itemStart(e),setTimeout(function(){t&&t(o),r.manager.itemEnd(e)},0),o;let a=Rr("img");function l(){h(),yi.add(e,this),t&&t(this),r.manager.itemEnd(e)}function c(u){h(),i&&i(u),r.manager.itemError(e),r.manager.itemEnd(e)}function h(){a.removeEventListener("load",l,!1),a.removeEventListener("error",c,!1)}return a.addEventListener("load",l,!1),a.addEventListener("error",c,!1),e.slice(0,5)!=="data:"&&this.crossOrigin!==void 0&&(a.crossOrigin=this.crossOrigin),r.manager.itemStart(e),a.src=e,a}};var ia=class extends ai{constructor(e){super(e)}load(e,t,n,i){let r=new Nt,o=new uc(this.manager);return o.setCrossOrigin(this.crossOrigin),o.setPath(this.path),o.load(e,function(a){r.image=a,r.needsUpdate=!0,t!==void 0&&t(r)},n,i),r}},Zs=class extends pt{constructor(e,t=1){super(),this.isLight=!0,this.type="Light",this.color=new fe(e),this.intensity=t}dispose(){}copy(e,t){return super.copy(e,t),this.color.copy(e.color),this.intensity=e.intensity,this}toJSON(e){let t=super.toJSON(e);return t.object.color=this.color.getHex(),t.object.intensity=this.intensity,this.groundColor!==void 0&&(t.object.groundColor=this.groundColor.getHex()),this.distance!==void 0&&(t.object.distance=this.distance),this.angle!==void 0&&(t.object.angle=this.angle),this.decay!==void 0&&(t.object.decay=this.decay),this.penumbra!==void 0&&(t.object.penumbra=this.penumbra),this.shadow!==void 0&&(t.object.shadow=this.shadow.toJSON()),t}},sa=class extends Zs{constructor(e,t,n){super(e,n),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(pt.DEFAULT_UP),this.updateMatrix(),this.groundColor=new fe(t)}copy(e,t){return super.copy(e,t),this.groundColor.copy(e.groundColor),this}},Ul=new Ue,Of=new C,Ff=new C,Fr=class{constructor(e){this.camera=e,this.bias=0,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new ve(512,512),this.map=null,this.mapPass=null,this.matrix=new Ue,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new Pr,this._frameExtents=new ve(1,1),this._viewportCount=1,this._viewports=[new ot(0,0,1,1)]}getViewportCount(){return this._viewportCount}getFrustum(){return this._frustum}updateMatrices(e){let t=this.camera,n=this.matrix;Of.setFromMatrixPosition(e.matrixWorld),t.position.copy(Of),Ff.setFromMatrixPosition(e.target.matrixWorld),t.lookAt(Ff),t.updateMatrixWorld(),Ul.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse),this._frustum.setFromProjectionMatrix(Ul),n.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),n.multiply(Ul)}getViewport(e){return this._viewports[e]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(e){return this.camera=e.camera.clone(),this.bias=e.bias,this.radius=e.radius,this.mapSize.copy(e.mapSize),this}clone(){return new this.constructor().copy(this)}toJSON(){let e={};return this.bias!==0&&(e.bias=this.bias),this.normalBias!==0&&(e.normalBias=this.normalBias),this.radius!==1&&(e.radius=this.radius),(this.mapSize.x!==512||this.mapSize.y!==512)&&(e.mapSize=this.mapSize.toArray()),e.camera=this.camera.toJSON(!1).object,delete e.camera.matrix,e}},fc=class extends Fr{constructor(){super(new Lt(50,1,.5,500)),this.isSpotLightShadow=!0,this.focus=1}updateMatrices(e){let t=this.camera,n=Hs*2*e.angle*this.focus,i=this.mapSize.width/this.mapSize.height,r=e.distance||t.far;(n!==t.fov||i!==t.aspect||r!==t.far)&&(t.fov=n,t.aspect=i,t.far=r,t.updateProjectionMatrix()),super.updateMatrices(e)}copy(e){return super.copy(e),this.focus=e.focus,this}},ra=class extends Zs{constructor(e,t,n=0,i=Math.PI/3,r=0,o=2){super(e,t),this.isSpotLight=!0,this.type="SpotLight",this.position.copy(pt.DEFAULT_UP),this.updateMatrix(),this.target=new pt,this.distance=n,this.angle=i,this.penumbra=r,this.decay=o,this.map=null,this.shadow=new fc}get power(){return this.intensity*Math.PI}set power(e){this.intensity=e/Math.PI}dispose(){this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.distance=e.distance,this.angle=e.angle,this.penumbra=e.penumbra,this.decay=e.decay,this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}},Bf=new Ue,Mr=new C,Ol=new C,dc=class extends Fr{constructor(){super(new Lt(90,1,.5,500)),this.isPointLightShadow=!0,this._frameExtents=new ve(4,2),this._viewportCount=6,this._viewports=[new ot(2,1,1,1),new ot(0,1,1,1),new ot(3,1,1,1),new ot(1,1,1,1),new ot(3,0,1,1),new ot(1,0,1,1)],this._cubeDirections=[new C(1,0,0),new C(-1,0,0),new C(0,0,1),new C(0,0,-1),new C(0,1,0),new C(0,-1,0)],this._cubeUps=[new C(0,1,0),new C(0,1,0),new C(0,1,0),new C(0,1,0),new C(0,0,1),new C(0,0,-1)]}updateMatrices(e,t=0){let n=this.camera,i=this.matrix,r=e.distance||n.far;r!==n.far&&(n.far=r,n.updateProjectionMatrix()),Mr.setFromMatrixPosition(e.matrixWorld),n.position.copy(Mr),Ol.copy(n.position),Ol.add(this._cubeDirections[t]),n.up.copy(this._cubeUps[t]),n.lookAt(Ol),n.updateMatrixWorld(),i.makeTranslation(-Mr.x,-Mr.y,-Mr.z),Bf.multiplyMatrices(n.projectionMatrix,n.matrixWorldInverse),this._frustum.setFromProjectionMatrix(Bf)}},oa=class extends Zs{constructor(e,t,n=0,i=2){super(e,t),this.isPointLight=!0,this.type="PointLight",this.distance=n,this.decay=i,this.shadow=new dc}get power(){return this.intensity*4*Math.PI}set power(e){this.intensity=e/(4*Math.PI)}dispose(){this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.distance=e.distance,this.decay=e.decay,this.shadow=e.shadow.clone(),this}},pc=class extends Fr{constructor(){super(new bi(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},js=class extends Zs{constructor(e,t){super(e,t),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(pt.DEFAULT_UP),this.updateMatrix(),this.target=new pt,this.shadow=new pc}dispose(){this.shadow.dispose()}copy(e){return super.copy(e),this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}};var Ci=class{static decodeText(e){if(typeof TextDecoder!="undefined")return new TextDecoder().decode(e);let t="";for(let n=0,i=e.length;n<i;n++)t+=String.fromCharCode(e[n]);try{return decodeURIComponent(escape(t))}catch(n){return t}}static extractUrlBase(e){let t=e.lastIndexOf("/");return t===-1?"./":e.slice(0,t+1)}static resolveURL(e,t){return typeof e!="string"||e===""?"":(/^https?:\/\//i.test(t)&&/^\//.test(e)&&(t=t.replace(/(^https?:\/\/[^\/]+).*/i,"$1")),/^(https?:)?\/\//i.test(e)||/^data:.*,.*$/i.test(e)||/^blob:.*$/i.test(e)?e:t+e)}};var aa=class extends ai{constructor(e){super(e),this.isImageBitmapLoader=!0,typeof createImageBitmap=="undefined"&&console.warn("THREE.ImageBitmapLoader: createImageBitmap() not supported."),typeof fetch=="undefined"&&console.warn("THREE.ImageBitmapLoader: fetch() not supported."),this.options={premultiplyAlpha:"none"}}setOptions(e){return this.options=e,this}load(e,t,n,i){e===void 0&&(e=""),this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);let r=this,o=yi.get(e);if(o!==void 0){if(r.manager.itemStart(e),o.then){o.then(c=>{t&&t(c),r.manager.itemEnd(e)}).catch(c=>{i&&i(c)});return}return setTimeout(function(){t&&t(o),r.manager.itemEnd(e)},0),o}let a={};a.credentials=this.crossOrigin==="anonymous"?"same-origin":"include",a.headers=this.requestHeader;let l=fetch(e,a).then(function(c){return c.blob()}).then(function(c){return createImageBitmap(c,Object.assign(r.options,{colorSpaceConversion:"none"}))}).then(function(c){return yi.add(e,c),t&&t(c),r.manager.itemEnd(e),c}).catch(function(c){i&&i(c),yi.remove(e),r.manager.itemError(e),r.manager.itemEnd(e)});yi.add(e,l),r.manager.itemStart(e)}};var mc=class{constructor(e,t,n){this.binding=e,this.valueSize=n;let i,r,o;switch(t){case"quaternion":i=this._slerp,r=this._slerpAdditive,o=this._setAdditiveIdentityQuaternion,this.buffer=new Float64Array(n*6),this._workIndex=5;break;case"string":case"bool":i=this._select,r=this._select,o=this._setAdditiveIdentityOther,this.buffer=new Array(n*5);break;default:i=this._lerp,r=this._lerpAdditive,o=this._setAdditiveIdentityNumeric,this.buffer=new Float64Array(n*5)}this._mixBufferRegion=i,this._mixBufferRegionAdditive=r,this._setIdentity=o,this._origIndex=3,this._addIndex=4,this.cumulativeWeight=0,this.cumulativeWeightAdditive=0,this.useCount=0,this.referenceCount=0}accumulate(e,t){let n=this.buffer,i=this.valueSize,r=e*i+i,o=this.cumulativeWeight;if(o===0){for(let a=0;a!==i;++a)n[r+a]=n[a];o=t}else{o+=t;let a=t/o;this._mixBufferRegion(n,r,0,a,i)}this.cumulativeWeight=o}accumulateAdditive(e){let t=this.buffer,n=this.valueSize,i=n*this._addIndex;this.cumulativeWeightAdditive===0&&this._setIdentity(),this._mixBufferRegionAdditive(t,i,0,e,n),this.cumulativeWeightAdditive+=e}apply(e){let t=this.valueSize,n=this.buffer,i=e*t+t,r=this.cumulativeWeight,o=this.cumulativeWeightAdditive,a=this.binding;if(this.cumulativeWeight=0,this.cumulativeWeightAdditive=0,r<1){let l=t*this._origIndex;this._mixBufferRegion(n,i,l,1-r,t)}o>0&&this._mixBufferRegionAdditive(n,i,this._addIndex*t,1,t);for(let l=t,c=t+t;l!==c;++l)if(n[l]!==n[l+t]){a.setValue(n,i);break}}saveOriginalState(){let e=this.binding,t=this.buffer,n=this.valueSize,i=n*this._origIndex;e.getValue(t,i);for(let r=n,o=i;r!==o;++r)t[r]=t[i+r%n];this._setIdentity(),this.cumulativeWeight=0,this.cumulativeWeightAdditive=0}restoreOriginalState(){let e=this.valueSize*3;this.binding.setValue(this.buffer,e)}_setAdditiveIdentityNumeric(){let e=this._addIndex*this.valueSize,t=e+this.valueSize;for(let n=e;n<t;n++)this.buffer[n]=0}_setAdditiveIdentityQuaternion(){this._setAdditiveIdentityNumeric(),this.buffer[this._addIndex*this.valueSize+3]=1}_setAdditiveIdentityOther(){let e=this._origIndex*this.valueSize,t=this._addIndex*this.valueSize;for(let n=0;n<this.valueSize;n++)this.buffer[t+n]=this.buffer[e+n]}_select(e,t,n,i,r){if(i>=.5)for(let o=0;o!==r;++o)e[t+o]=e[n+o]}_slerp(e,t,n,i){hn.slerpFlat(e,t,e,t,e,n,i)}_slerpAdditive(e,t,n,i,r){let o=this._workIndex*r;hn.multiplyQuaternionsFlat(e,o,e,t,e,n),hn.slerpFlat(e,t,e,t,e,o,i)}_lerp(e,t,n,i,r){let o=1-i;for(let a=0;a!==r;++a){let l=t+a;e[l]=e[l]*o+e[n+a]*i}}_lerpAdditive(e,t,n,i,r){for(let o=0;o!==r;++o){let a=t+o;e[a]=e[a]+e[n+o]*i}}},Pc="\\[\\]\\.:\\/",Yy=new RegExp("["+Pc+"]","g"),Lc="[^"+Pc+"]",Ky="[^"+Pc.replace("\\.","")+"]",$y=/((?:WC+[\/:])*)/.source.replace("WC",Lc),Zy=/(WCOD+)?/.source.replace("WCOD",Ky),jy=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",Lc),Jy=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",Lc),Qy=new RegExp("^"+$y+Zy+jy+Jy+"$"),ev=["material","materials","bones","map"],gc=class{constructor(e,t,n){let i=n||st.parseTrackName(t);this._targetGroup=e,this._bindings=e.subscribe_(t,i)}getValue(e,t){this.bind();let n=this._targetGroup.nCachedObjects_,i=this._bindings[n];i!==void 0&&i.getValue(e,t)}setValue(e,t){let n=this._bindings;for(let i=this._targetGroup.nCachedObjects_,r=n.length;i!==r;++i)n[i].setValue(e,t)}bind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].bind()}unbind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].unbind()}},st=class s{constructor(e,t,n){this.path=t,this.parsedPath=n||s.parseTrackName(t),this.node=s.findNode(e,this.parsedPath.nodeName),this.rootNode=e,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(e,t,n){return e&&e.isAnimationObjectGroup?new s.Composite(e,t,n):new s(e,t,n)}static sanitizeNodeName(e){return e.replace(/\s/g,"_").replace(Yy,"")}static parseTrackName(e){let t=Qy.exec(e);if(t===null)throw new Error("PropertyBinding: Cannot parse trackName: "+e);let n={nodeName:t[2],objectName:t[3],objectIndex:t[4],propertyName:t[5],propertyIndex:t[6]},i=n.nodeName&&n.nodeName.lastIndexOf(".");if(i!==void 0&&i!==-1){let r=n.nodeName.substring(i+1);ev.indexOf(r)!==-1&&(n.nodeName=n.nodeName.substring(0,i),n.objectName=r)}if(n.propertyName===null||n.propertyName.length===0)throw new Error("PropertyBinding: can not parse propertyName from trackName: "+e);return n}static findNode(e,t){if(t===void 0||t===""||t==="."||t===-1||t===e.name||t===e.uuid)return e;if(e.skeleton){let n=e.skeleton.getBoneByName(t);if(n!==void 0)return n}if(e.children){let n=function(r){for(let o=0;o<r.length;o++){let a=r[o];if(a.name===t||a.uuid===t)return a;let l=n(a.children);if(l)return l}return null},i=n(e.children);if(i)return i}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(e,t){e[t]=this.targetObject[this.propertyName]}_getValue_array(e,t){let n=this.resolvedProperty;for(let i=0,r=n.length;i!==r;++i)e[t++]=n[i]}_getValue_arrayElement(e,t){e[t]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(e,t){this.resolvedProperty.toArray(e,t)}_setValue_direct(e,t){this.targetObject[this.propertyName]=e[t]}_setValue_direct_setNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(e,t){let n=this.resolvedProperty;for(let i=0,r=n.length;i!==r;++i)n[i]=e[t++]}_setValue_array_setNeedsUpdate(e,t){let n=this.resolvedProperty;for(let i=0,r=n.length;i!==r;++i)n[i]=e[t++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(e,t){let n=this.resolvedProperty;for(let i=0,r=n.length;i!==r;++i)n[i]=e[t++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(e,t){this.resolvedProperty[this.propertyIndex]=e[t]}_setValue_arrayElement_setNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(e,t){this.resolvedProperty.fromArray(e,t)}_setValue_fromArray_setNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(e,t){this.bind(),this.getValue(e,t)}_setValue_unbound(e,t){this.bind(),this.setValue(e,t)}bind(){let e=this.node,t=this.parsedPath,n=t.objectName,i=t.propertyName,r=t.propertyIndex;if(e||(e=s.findNode(this.rootNode,t.nodeName),this.node=e),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!e){console.warn("THREE.PropertyBinding: No target node found for track: "+this.path+".");return}if(n){let c=t.objectIndex;switch(n){case"materials":if(!e.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.materials){console.error("THREE.PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}e=e.material.materials;break;case"bones":if(!e.skeleton){console.error("THREE.PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}e=e.skeleton.bones;for(let h=0;h<e.length;h++)if(e[h].name===c){c=h;break}break;case"map":if("map"in e){e=e.map;break}if(!e.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.map){console.error("THREE.PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}e=e.material.map;break;default:if(e[n]===void 0){console.error("THREE.PropertyBinding: Can not bind to objectName of node undefined.",this);return}e=e[n]}if(c!==void 0){if(e[c]===void 0){console.error("THREE.PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,e);return}e=e[c]}}let o=e[i];if(o===void 0){let c=t.nodeName;console.error("THREE.PropertyBinding: Trying to update property for track: "+c+"."+i+" but it wasn't found.",e);return}let a=this.Versioning.None;this.targetObject=e,e.needsUpdate!==void 0?a=this.Versioning.NeedsUpdate:e.matrixWorldNeedsUpdate!==void 0&&(a=this.Versioning.MatrixWorldNeedsUpdate);let l=this.BindingType.Direct;if(r!==void 0){if(i==="morphTargetInfluences"){if(!e.geometry){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!e.geometry.morphAttributes){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}e.morphTargetDictionary[r]!==void 0&&(r=e.morphTargetDictionary[r])}l=this.BindingType.ArrayElement,this.resolvedProperty=o,this.propertyIndex=r}else o.fromArray!==void 0&&o.toArray!==void 0?(l=this.BindingType.HasFromToArray,this.resolvedProperty=o):Array.isArray(o)?(l=this.BindingType.EntireArray,this.resolvedProperty=o):this.propertyName=i;this.getValue=this.GetterByBindingType[l],this.setValue=this.SetterByBindingTypeAndVersioning[l][a]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};st.Composite=gc;st.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};st.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};st.prototype.GetterByBindingType=[st.prototype._getValue_direct,st.prototype._getValue_array,st.prototype._getValue_arrayElement,st.prototype._getValue_toArray];st.prototype.SetterByBindingTypeAndVersioning=[[st.prototype._setValue_direct,st.prototype._setValue_direct_setNeedsUpdate,st.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[st.prototype._setValue_array,st.prototype._setValue_array_setNeedsUpdate,st.prototype._setValue_array_setMatrixWorldNeedsUpdate],[st.prototype._setValue_arrayElement,st.prototype._setValue_arrayElement_setNeedsUpdate,st.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[st.prototype._setValue_fromArray,st.prototype._setValue_fromArray_setNeedsUpdate,st.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var _c=class{constructor(e,t,n=null,i=t.blendMode){this._mixer=e,this._clip=t,this._localRoot=n,this.blendMode=i;let r=t.tracks,o=r.length,a=new Array(o),l={endingStart:Ps,endingEnd:Ps};for(let c=0;c!==o;++c){let h=r[c].createInterpolant(null);a[c]=h,h.settings=l}this._interpolantSettings=l,this._interpolants=a,this._propertyBindings=new Array(o),this._cacheIndex=null,this._byClipCacheIndex=null,this._timeScaleInterpolant=null,this._weightInterpolant=null,this.loop=Sc,this._loopCount=-1,this._startTime=null,this.time=0,this.timeScale=1,this._effectiveTimeScale=1,this.weight=1,this._effectiveWeight=1,this.repetitions=1/0,this.paused=!1,this.enabled=!0,this.clampWhenFinished=!1,this.zeroSlopeAtStart=!0,this.zeroSlopeAtEnd=!0}play(){return this._mixer._activateAction(this),this}stop(){return this._mixer._deactivateAction(this),this.reset()}reset(){return this.paused=!1,this.enabled=!0,this.time=0,this._loopCount=-1,this._startTime=null,this.stopFading().stopWarping()}isRunning(){return this.enabled&&!this.paused&&this.timeScale!==0&&this._startTime===null&&this._mixer._isActiveAction(this)}isScheduled(){return this._mixer._isActiveAction(this)}startAt(e){return this._startTime=e,this}setLoop(e,t){return this.loop=e,this.repetitions=t,this}setEffectiveWeight(e){return this.weight=e,this._effectiveWeight=this.enabled?e:0,this.stopFading()}getEffectiveWeight(){return this._effectiveWeight}fadeIn(e){return this._scheduleFading(e,0,1)}fadeOut(e){return this._scheduleFading(e,1,0)}crossFadeFrom(e,t,n){if(e.fadeOut(t),this.fadeIn(t),n){let i=this._clip.duration,r=e._clip.duration,o=r/i,a=i/r;e.warp(1,o,t),this.warp(a,1,t)}return this}crossFadeTo(e,t,n){return e.crossFadeFrom(this,t,n)}stopFading(){let e=this._weightInterpolant;return e!==null&&(this._weightInterpolant=null,this._mixer._takeBackControlInterpolant(e)),this}setEffectiveTimeScale(e){return this.timeScale=e,this._effectiveTimeScale=this.paused?0:e,this.stopWarping()}getEffectiveTimeScale(){return this._effectiveTimeScale}setDuration(e){return this.timeScale=this._clip.duration/e,this.stopWarping()}syncWith(e){return this.time=e.time,this.timeScale=e.timeScale,this.stopWarping()}halt(e){return this.warp(this._effectiveTimeScale,0,e)}warp(e,t,n){let i=this._mixer,r=i.time,o=this.timeScale,a=this._timeScaleInterpolant;a===null&&(a=i._lendControlInterpolant(),this._timeScaleInterpolant=a);let l=a.parameterPositions,c=a.sampleValues;return l[0]=r,l[1]=r+n,c[0]=e/o,c[1]=t/o,this}stopWarping(){let e=this._timeScaleInterpolant;return e!==null&&(this._timeScaleInterpolant=null,this._mixer._takeBackControlInterpolant(e)),this}getMixer(){return this._mixer}getClip(){return this._clip}getRoot(){return this._localRoot||this._mixer._root}_update(e,t,n,i){if(!this.enabled){this._updateWeight(e);return}let r=this._startTime;if(r!==null){let l=(e-r)*n;l<0||n===0?t=0:(this._startTime=null,t=n*l)}t*=this._updateTimeScale(e);let o=this._updateTime(t),a=this._updateWeight(e);if(a>0){let l=this._interpolants,c=this._propertyBindings;switch(this.blendMode){case bm:for(let h=0,u=l.length;h!==u;++h)l[h].evaluate(o),c[h].accumulateAdditive(a);break;case Tc:default:for(let h=0,u=l.length;h!==u;++h)l[h].evaluate(o),c[h].accumulate(i,a)}}}_updateWeight(e){let t=0;if(this.enabled){t=this.weight;let n=this._weightInterpolant;if(n!==null){let i=n.evaluate(e)[0];t*=i,e>n.parameterPositions[1]&&(this.stopFading(),i===0&&(this.enabled=!1))}}return this._effectiveWeight=t,t}_updateTimeScale(e){let t=0;if(!this.paused){t=this.timeScale;let n=this._timeScaleInterpolant;if(n!==null){let i=n.evaluate(e)[0];t*=i,e>n.parameterPositions[1]&&(this.stopWarping(),t===0?this.paused=!0:this.timeScale=t)}}return this._effectiveTimeScale=t,t}_updateTime(e){let t=this._clip.duration,n=this.loop,i=this.time+e,r=this._loopCount,o=n===Mm;if(e===0)return r===-1?i:o&&(r&1)===1?t-i:i;if(n===bc){r===-1&&(this._loopCount=0,this._setEndings(!0,!0,!1));e:{if(i>=t)i=t;else if(i<0)i=0;else{this.time=i;break e}this.clampWhenFinished?this.paused=!0:this.enabled=!1,this.time=i,this._mixer.dispatchEvent({type:"finished",action:this,direction:e<0?-1:1})}}else{if(r===-1&&(e>=0?(r=0,this._setEndings(!0,this.repetitions===0,o)):this._setEndings(this.repetitions===0,!0,o)),i>=t||i<0){let a=Math.floor(i/t);i-=t*a,r+=Math.abs(a);let l=this.repetitions-r;if(l<=0)this.clampWhenFinished?this.paused=!0:this.enabled=!1,i=e>0?t:0,this.time=i,this._mixer.dispatchEvent({type:"finished",action:this,direction:e>0?1:-1});else{if(l===1){let c=e<0;this._setEndings(c,!c,o)}else this._setEndings(!1,!1,o);this._loopCount=r,this.time=i,this._mixer.dispatchEvent({type:"loop",action:this,loopDelta:a})}}else this.time=i;if(o&&(r&1)===1)return t-i}return i}_setEndings(e,t,n){let i=this._interpolantSettings;n?(i.endingStart=Ls,i.endingEnd=Ls):(e?i.endingStart=this.zeroSlopeAtStart?Ls:Ps:i.endingStart=Lo,t?i.endingEnd=this.zeroSlopeAtEnd?Ls:Ps:i.endingEnd=Lo)}_scheduleFading(e,t,n){let i=this._mixer,r=i.time,o=this._weightInterpolant;o===null&&(o=i._lendControlInterpolant(),this._weightInterpolant=o);let a=o.parameterPositions,l=o.sampleValues;return a[0]=r,l[0]=t,a[1]=r+e,l[1]=n,this}},tv=new Float32Array(1),la=class extends ii{constructor(e){super(),this._root=e,this._initMemoryManager(),this._accuIndex=0,this.time=0,this.timeScale=1}_bindAction(e,t){let n=e._localRoot||this._root,i=e._clip.tracks,r=i.length,o=e._propertyBindings,a=e._interpolants,l=n.uuid,c=this._bindingsByRootAndName,h=c[l];h===void 0&&(h={},c[l]=h);for(let u=0;u!==r;++u){let f=i[u],d=f.name,g=h[d];if(g!==void 0)++g.referenceCount,o[u]=g;else{if(g=o[u],g!==void 0){g._cacheIndex===null&&(++g.referenceCount,this._addInactiveBinding(g,l,d));continue}let _=t&&t._propertyBindings[u].binding.parsedPath;g=new mc(st.create(n,d,_),f.ValueTypeName,f.getValueSize()),++g.referenceCount,this._addInactiveBinding(g,l,d),o[u]=g}a[u].resultBuffer=g.buffer}}_activateAction(e){if(!this._isActiveAction(e)){if(e._cacheIndex===null){let n=(e._localRoot||this._root).uuid,i=e._clip.uuid,r=this._actionsByClip[i];this._bindAction(e,r&&r.knownActions[0]),this._addInactiveAction(e,i,n)}let t=e._propertyBindings;for(let n=0,i=t.length;n!==i;++n){let r=t[n];r.useCount++===0&&(this._lendBinding(r),r.saveOriginalState())}this._lendAction(e)}}_deactivateAction(e){if(this._isActiveAction(e)){let t=e._propertyBindings;for(let n=0,i=t.length;n!==i;++n){let r=t[n];--r.useCount===0&&(r.restoreOriginalState(),this._takeBackBinding(r))}this._takeBackAction(e)}}_initMemoryManager(){this._actions=[],this._nActiveActions=0,this._actionsByClip={},this._bindings=[],this._nActiveBindings=0,this._bindingsByRootAndName={},this._controlInterpolants=[],this._nActiveControlInterpolants=0;let e=this;this.stats={actions:{get total(){return e._actions.length},get inUse(){return e._nActiveActions}},bindings:{get total(){return e._bindings.length},get inUse(){return e._nActiveBindings}},controlInterpolants:{get total(){return e._controlInterpolants.length},get inUse(){return e._nActiveControlInterpolants}}}}_isActiveAction(e){let t=e._cacheIndex;return t!==null&&t<this._nActiveActions}_addInactiveAction(e,t,n){let i=this._actions,r=this._actionsByClip,o=r[t];if(o===void 0)o={knownActions:[e],actionByRoot:{}},e._byClipCacheIndex=0,r[t]=o;else{let a=o.knownActions;e._byClipCacheIndex=a.length,a.push(e)}e._cacheIndex=i.length,i.push(e),o.actionByRoot[n]=e}_removeInactiveAction(e){let t=this._actions,n=t[t.length-1],i=e._cacheIndex;n._cacheIndex=i,t[i]=n,t.pop(),e._cacheIndex=null;let r=e._clip.uuid,o=this._actionsByClip,a=o[r],l=a.knownActions,c=l[l.length-1],h=e._byClipCacheIndex;c._byClipCacheIndex=h,l[h]=c,l.pop(),e._byClipCacheIndex=null;let u=a.actionByRoot,f=(e._localRoot||this._root).uuid;delete u[f],l.length===0&&delete o[r],this._removeInactiveBindingsForAction(e)}_removeInactiveBindingsForAction(e){let t=e._propertyBindings;for(let n=0,i=t.length;n!==i;++n){let r=t[n];--r.referenceCount===0&&this._removeInactiveBinding(r)}}_lendAction(e){let t=this._actions,n=e._cacheIndex,i=this._nActiveActions++,r=t[i];e._cacheIndex=i,t[i]=e,r._cacheIndex=n,t[n]=r}_takeBackAction(e){let t=this._actions,n=e._cacheIndex,i=--this._nActiveActions,r=t[i];e._cacheIndex=i,t[i]=e,r._cacheIndex=n,t[n]=r}_addInactiveBinding(e,t,n){let i=this._bindingsByRootAndName,r=this._bindings,o=i[t];o===void 0&&(o={},i[t]=o),o[n]=e,e._cacheIndex=r.length,r.push(e)}_removeInactiveBinding(e){let t=this._bindings,n=e.binding,i=n.rootNode.uuid,r=n.path,o=this._bindingsByRootAndName,a=o[i],l=t[t.length-1],c=e._cacheIndex;l._cacheIndex=c,t[c]=l,t.pop(),delete a[r],Object.keys(a).length===0&&delete o[i]}_lendBinding(e){let t=this._bindings,n=e._cacheIndex,i=this._nActiveBindings++,r=t[i];e._cacheIndex=i,t[i]=e,r._cacheIndex=n,t[n]=r}_takeBackBinding(e){let t=this._bindings,n=e._cacheIndex,i=--this._nActiveBindings,r=t[i];e._cacheIndex=i,t[i]=e,r._cacheIndex=n,t[n]=r}_lendControlInterpolant(){let e=this._controlInterpolants,t=this._nActiveControlInterpolants++,n=e[t];return n===void 0&&(n=new ta(new Float32Array(2),new Float32Array(2),1,tv),n.__cacheIndex=t,e[t]=n),n}_takeBackControlInterpolant(e){let t=this._controlInterpolants,n=e.__cacheIndex,i=--this._nActiveControlInterpolants,r=t[i];e.__cacheIndex=i,t[i]=e,r.__cacheIndex=n,t[n]=r}clipAction(e,t,n){let i=t||this._root,r=i.uuid,o=typeof e=="string"?Ri.findByName(i,e):e,a=o!==null?o.uuid:e,l=this._actionsByClip[a],c=null;if(n===void 0&&(o!==null?n=o.blendMode:n=Tc),l!==void 0){let u=l.actionByRoot[r];if(u!==void 0&&u.blendMode===n)return u;c=l.knownActions[0],o===null&&(o=c._clip)}if(o===null)return null;let h=new _c(this,o,t,n);return this._bindAction(h,c),this._addInactiveAction(h,a,r),h}existingAction(e,t){let n=t||this._root,i=n.uuid,r=typeof e=="string"?Ri.findByName(n,e):e,o=r?r.uuid:e,a=this._actionsByClip[o];return a!==void 0&&a.actionByRoot[i]||null}stopAllAction(){let e=this._actions,t=this._nActiveActions;for(let n=t-1;n>=0;--n)e[n].stop();return this}update(e){e*=this.timeScale;let t=this._actions,n=this._nActiveActions,i=this.time+=e,r=Math.sign(e),o=this._accuIndex^=1;for(let c=0;c!==n;++c)t[c]._update(i,e,r,o);let a=this._bindings,l=this._nActiveBindings;for(let c=0;c!==l;++c)a[c].apply(o);return this}setTime(e){this.time=0;for(let t=0;t<this._actions.length;t++)this._actions[t].time=0;return this.update(e)}getRoot(){return this._root}uncacheClip(e){let t=this._actions,n=e.uuid,i=this._actionsByClip,r=i[n];if(r!==void 0){let o=r.knownActions;for(let a=0,l=o.length;a!==l;++a){let c=o[a];this._deactivateAction(c);let h=c._cacheIndex,u=t[t.length-1];c._cacheIndex=null,c._byClipCacheIndex=null,u._cacheIndex=h,t[h]=u,t.pop(),this._removeInactiveBindingsForAction(c)}delete i[n]}}uncacheRoot(e){let t=e.uuid,n=this._actionsByClip;for(let o in n){let a=n[o].actionByRoot,l=a[t];l!==void 0&&(this._deactivateAction(l),this._removeInactiveAction(l))}let i=this._bindingsByRootAndName,r=i[t];if(r!==void 0)for(let o in r){let a=r[o];a.restoreOriginalState(),this._removeInactiveBinding(a)}}uncacheAction(e,t){let n=this.existingAction(e,t);n!==null&&(this._deactivateAction(n),this._removeInactiveAction(n))}};typeof __THREE_DEVTOOLS__!="undefined"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:xc}}));typeof window!="undefined"&&(window.__THREE__?console.warn("WARNING: Multiple instances of Three.js being imported."):window.__THREE__=xc);var Pi=typeof GameGlobal!="undefined"?GameGlobal:typeof window!="undefined"?window:{},ue=typeof wx!="undefined"?wx:Pi.wx,hd=ue.createCanvas();function ss(s,e){let t=ue.createCanvas();return t.width=s,t.height=e,t}function Dc(){let s=null;try{s=ue.getWindowInfo?ue.getWindowInfo():ue.getSystemInfoSync()}catch(r){s=ue.getSystemInfoSync()}let e=s.windowWidth,t=s.windowHeight,n=s.safeArea&&s.safeArea.top?s.safeArea.top:0,i=null;try{i=ue.getMenuButtonBoundingClientRect?ue.getMenuButtonBoundingClientRect():null}catch(r){i=null}return i&&!(i.width>0)&&(i=null),{width:e,height:t,pixelRatio:s.pixelRatio||1,safeTop:n,menu:i}}function ud(){try{let s=ue.getDeviceInfo?ue.getDeviceInfo():ue.getSystemInfoSync();return typeof s.benchmarkLevel=="number"?s.benchmarkLevel:-1}catch(s){return-1}}function Gn(s,e){try{let t=ue.getStorageSync(s);return t===""||t===void 0||t===null?e:t}catch(t){return e}}function Un(s,e){try{ue.setStorageSync(s,e)}catch(t){}}function Li(s){try{ue.vibrateShort({type:s?"heavy":"light"})}catch(e){}}function Qs(s){try{ue.showToast({title:s,icon:"none",duration:2200})}catch(e){}}function fd(s){try{ue.showLoading({title:s,mask:!0})}catch(e){}}function dd(){try{ue.hideLoading()}catch(s){}}var da;function pd(){if(da===void 0)try{da=ue.getOpenDataContext?ue.getOpenDataContext():null}catch(s){da=null}return da}function pa(s){let e=pd();if(!e)return!1;try{return e.postMessage(s),!0}catch(t){return!1}}function md(){let s=pd();return s&&s.canvas?s.canvas:null}var Ic="scope.WxFriendInteraction";function gd(s,e=!1){let t=!1,n=(r,o=!1,a="")=>{t||(t=!0,r||console.warn("[rank] \u5FAE\u4FE1\u670B\u53CB\u4FE1\u606F\u6388\u6743\u6CA1\u6709\u6210\u529F\uFF1A",(o?"\u5FAE\u4FE1\u8BB0\u7740\u7528\u6237\u62D2\u7EDD\u8FC7 ":"")+(a||(o?"":"\u672A\u77E5\u539F\u56E0"))),s({ok:r,denied:o,msg:a}))},i=r=>r&&r.authSetting?r.authSetting[Ic]:void 0;try{if(!ue.authorize)return n(!0);let r=()=>ue.authorize({scope:Ic,success:()=>n(!0),fail:o=>{let a=o&&o.errMsg||"";if(!ue.getSetting)return n(!1,!1,a);ue.getSetting({success:l=>n(!1,i(l)===!1&&!/privacy/i.test(a),a),fail:()=>n(!1,!1,a)})}});if(!ue.getSetting)return r();ue.getSetting({success:o=>{let a=i(o);a===!0?n(!0):a===!1&&!e?n(!1,!0):r()},fail:r})}catch(r){n(!0)}}function _d(s){try{ue.openSetting({success:e=>s(!!(e.authSetting&&e.authSetting[Ic])),fail:()=>s(!1)})}catch(e){s(!1)}}function Nc(s){try{ue.shareAppMessage&&ue.shareAppMessage(s)}catch(e){}}function xd(){try{let s=ue.getLaunchOptionsSync?ue.getLaunchOptionsSync():null;return s&&s.query||{}}catch(s){return{}}}function yd(s){try{ue.onHide&&ue.onHide(s)}catch(e){}}function ma(s){try{ue.onShow&&ue.onShow(s)}catch(e){}}function vd(s){try{ue.showShareMenu&&ue.showShareMenu({withShareTicket:!1,menus:["shareAppMessage","shareTimeline"]}),ue.onShareAppMessage&&ue.onShareAppMessage(()=>s()),ue.onShareTimeline&&ue.onShareTimeline(()=>({title:s().title}))}catch(e){}}var Kt=Pi.__MD_OPTS||{},Uc=s=>typeof requestAnimationFrame!="undefined"?requestAnimationFrame(s):Pi.requestAnimationFrame(s);var le={jumpDuration:.74,jumpHeight:1.3,slideDuration:.78,slideEnter:.07,slideExit:.12,laneSpeed:20,laneSnap:22,laneMinSpeed:5,laneFollow:.42,accel:9,peakAccel:16,decel:11,staminaDrain:1.1,hitStamina:12,hitSlow:.38,invulnerable:1.4,gelStamina:30,gelBoost:1.14,gelBoostTime:5,maxGels:3,fullStamina:8,waterStamina:6,hydrationMax:3,peakBoost:1.26,peakTime:5,peakGrace:.8,burstEvery:10,burstBoost:1.09,burstTime:3,comboSpeedStep:.006,comboSpeedMax:.08},Qe=[{name:"\u5C71\u811A\u70ED\u8EAB",from:0,to:300,speed:17,grade:.03,gap:1.95,biome:{pine:6,leaf:14,rock:8,grass:1,bush:10,flower:1,rocky:0,snow:0},atmo:{elev:17,az:-115,sun:[1,.76,.52],sunI:3.6,top:[.13,.53,.91],fog:[1,.86,.64],fogD:.009,hemiSky:[.66,.74,.92],hemiGround:[.42,.34,.22],hemiI:1.9,cloud:.46}},{name:"\u7B2C\u4E00\u9053\u5C71\u810A",from:300,to:650,speed:19,grade:.08,gap:1.7,biome:{pine:16,leaf:8,rock:14,grass:.9,bush:8,flower:.6,rocky:.15,snow:0},atmo:{elev:29,az:-128,sun:[1,.9,.74],sunI:3.6,top:[.09,.41,.86],fog:[.73,.94,1],fogD:.0078,hemiSky:[.62,.76,1],hemiGround:[.4,.38,.26],hemiI:1.7,cloud:.4}},{name:"\u5BC6\u6797\u7A7F\u8D8A",from:650,to:1050,speed:20.5,grade:.04,gap:1.5,biome:{pine:64,leaf:10,rock:10,grass:.7,bush:14,flower:.2,rocky:0,snow:0},atmo:{elev:42,az:-100,sun:[1,.95,.82],sunI:3.4,top:[.08,.56,.68],fog:[.68,.94,.82],fogD:.014,hemiSky:[.58,.74,.86],hemiGround:[.3,.36,.22],hemiI:1.55,cloud:.56}},{name:"\u788E\u77F3\u9661\u5761",from:1050,to:1400,speed:22,grade:.12,gap:1.4,biome:{pine:5,leaf:0,rock:46,grass:.35,bush:4,flower:.1,rocky:1,snow:0},atmo:{elev:57,az:-140,sun:[1,.98,.92],sunI:3.6,top:[.13,.36,.8],fog:[1,.9,.77],fogD:.0075,hemiSky:[.6,.76,1],hemiGround:[.46,.42,.36],hemiI:1.6,cloud:.26}},{name:"\u4E91\u7AEF\u5C71\u810A",from:1400,to:1750,speed:23.5,grade:.05,gap:1.3,biome:{pine:8,leaf:0,rock:30,grass:.5,bush:3,flower:.3,rocky:.55,snow:1},atmo:{elev:34,az:-72,sun:[1,.93,.84],sunI:3.4,top:[.17,.37,.86],fog:[.88,.96,1],fogD:.0095,hemiSky:[.7,.8,1],hemiGround:[.5,.5,.5],hemiI:1.8,cloud:.7}},{name:"\u51B2\u523A\u7EC8\u70B9",from:1750,to:2e3,speed:25,grade:-.07,gap:1.2,biome:{pine:20,leaf:12,rock:12,grass:.9,bush:10,flower:.8,rocky:0,snow:.15},atmo:{elev:11,az:-38,sun:[1,.58,.3],sunI:3.8,top:[.36,.22,.61],fog:[1,.56,.35],fogD:.009,hemiSky:[.7,.62,.78],hemiGround:[.42,.3,.22],hemiI:1.9,cloud:.52}}],Oc="player",nv=[{name:"\u963F\u5CF0",model:"afeng",color:3112920,lane:-1,start:.9,curve:[1.075,1.085,1.1,1.125,1.14,1.15]},{name:"\u8001\u5468",model:"laozhou",color:15330286,lane:1,start:.9,curve:[1.1,1.1,1.092,1.092,1.087,1.092]},{name:"\u5C0F\u91CE",model:"xiaoye",color:14235727,lane:0,start:2.3,curve:[1.16,1.14,1.097,1.055,1.03,1.022]}],iv=!1,er=iv?nv:[],Ii={name:"\u597D\u53CB",model:"afeng",color:3112920,side:.85},Pt={enabled:!0,dailyFree:2,refill:"share",refillReward:1,shareMinSeconds:2,adUnitId:"",freeOnAdError:!0},_n=Qe.slice(1).map(s=>s.from+70);function Di(s){for(let e=0;e<Qe.length;e++)if(s<Qe[e].to)return e;return Qe.length-1}function Vt(s,e,t){return s<e?e:s>t?t:s}function rs(s,e,t){let n=Vt((t-s)/(e-s),0,1);return n*n*(3-2*n)}function an(s,e,t){return s+(e-s)*t}function li(s,e,t=60){let n=Di(s),i=Qe[n],r=e(i),o=t/2;if(n>0&&s-i.from<o){let a=.5+.5*(s-i.from)/o;return an(e(Qe[n-1]),r,a*a*(3-2*a))}if(n<Qe.length-1&&i.to-s<o){let a=.5-.5*(i.to-s)/o;return an(r,e(Qe[n+1]),a*a*(3-2*a))}return r}function Md(s){let e=Qe.length,t=n=>(n.from+n.to)/2;if(s<=t(Qe[0]))return{a:0,b:0,t:0};for(let n=0;n<e-1;n++){let i=t(Qe[n]),r=t(Qe[n+1]);if(s<r){let o=(s-i)/(r-i);return{a:n,b:n+1,t:o*o*(3-2*o)}}}return{a:e-1,b:e-1,t:0}}function $t(s){let e=Math.floor(Math.round(s*1e3)/10),t=Math.floor(e/6e3),n=Math.floor(e/100)%60,i=e%100;return`${t<10?"0":""}${t}:${n<10?"0":""}${n}.${i<10?"0":""}${i}`}function Fc(s){if(!(s>.8))return`-'--"`;let e=Math.round(1e3/s),t=Math.floor(e/60),n=e%60;return`${t}'${n<10?"0":""}${n}"`}function Hc(s=Date.now()){return Math.floor((s/864e5+8/24+3)/7)}function sv(s,e){return e?s.t>0&&e.t>0?s.t<e.t:s.t>0?!0:e.t>0?!1:s.d>e.d:!0}function Ni(){let s=Hc(),e=Gn("week",null);return e&&e.wk===s?{wk:s,t:e.t>0?e.t:0,d:e.d>0?e.d:0}:{wk:s,t:0,d:0}}var Bc=null;function rv(){let s=Gn("weekrec",null);return s&&s.wk===Hc()&&typeof s.c=="string"?s.c:""}function Sd(s,e,t,n=""){let i=Ni(),r={wk:i.wk,t:s?Math.round(e*1e3):0,d:Math.floor(Math.min(2e3,Math.max(0,t)))},a=!(i.t>0||i.d>0)||sv(r,i),l=a?r:i;return Bc={t:r.t,d:r.d,c:n},a&&(Un("week",l),Un("weekrec",{wk:l.wk,c:n})),pa({type:"submit",wk:l.wk,t:l.t,d:l.d}),{improved:a,best:l}}var kc=0,zc=!1;function Td(){zc=!0}function wd(s,e){let t=++kc,n=zc;zc=!1,gd(i=>{t===kc&&(pa({type:"show",w:s.w,h:s.h,scale:s.scale,wk:Hc(),me:Ni(),auth:i.ok,denied:i.denied,authMsg:i.msg}),e&&e(i))},n)}function Ed(){kc++,pa({type:"hide"})}function ga(s=!1){let e=s&&Bc?Bc:Object.assign(Ni(),{c:rv()}),t="\u5C71\u91CE\u75BE\u9A70\uFF1A2000 \u7C73\u5C71\u5F84\u8D8A\u91CE\u8D5B\uFF0C\u6765\u548C\u6211\u6BD4\u6BD4\u672C\u5468\u6210\u7EE9";return e.c?t=e.t>0?`\u6211 2000 \u7C73\u5C71\u5F84\u8DD1\u4E86 ${$t(e.t/1e3)}\uFF0C\u540C\u4E00\u6761\u8D5B\u9053\uFF0C\u6562\u6765\u6BD4\u4E00\u6BD4\u5417\uFF1F`:`\u6211\u5728\u5C71\u91CE\u75BE\u9A70\u8DD1\u5230\u4E86 ${e.d} \u7C73\uFF0C\u540C\u4E00\u6761\u8D5B\u9053\uFF0C\u4F60\u80FD\u8DD1\u5F97\u66F4\u8FDC\u5417\uFF1F`:e.t>0?t=`\u6211\u672C\u5468 2000 \u7C73\u5C71\u5F84\u8DD1\u4E86 ${$t(e.t/1e3)}\uFF0C\u4F60\u80FD\u8DD1\u8FDB\u8FD9\u4E2A\u6210\u7EE9\u5417\uFF1F`:e.d>0&&(t=`\u6211\u5728\u5C71\u91CE\u75BE\u9A70\u8DD1\u5230\u4E86 ${e.d} \u7C73\uFF0C\u4F60\u80FD\u8DD1\u5B8C\u5168\u7A0B\u5417\uFF1F`),{title:t,query:e.c?`from=share&c=${e.c}`:"from=share"}}function Ad(s=!1){Nc(ga(s))}var ov=1500,Wn=null,bd=!1;function Rd(s){let e=Wn;e&&(Wn=null,clearTimeout(e.timer),e.cb(s))}function av(){bd||(bd=!0,yd(()=>{Wn&&(Wn.hidden=!0,clearTimeout(Wn.timer))}),ma(()=>{Wn&&Wn.hidden&&Rd(Date.now()-Wn.at>=Pt.shareMinSeconds*1e3?"shared":"cancelled")}))}function Cd(s){Wn||(av(),Wn={cb:s,at:Date.now(),hidden:!1,timer:setTimeout(()=>Rd("shared"),ov)},Nc(ga()))}var Pd=Pt.adUnitId||Kt.adUnitId||"",lv=8e3,ci=null,_a=null,Ld=!1,Vc=0,Gc=null;function Id(s){Gc=s}function Dd(s){try{Gc&&Gc(s)}catch(e){}}function Wc(s){s!==Ld&&(Ld=s,s?fd("\u89C6\u9891\u52A0\u8F7D\u4E2D"):dd())}function Xc(s){let e=_a;_a=null,Wc(!1),e&&e(s)}function qc(){if(!(ci||!Pd||!ue.createRewardedVideoAd))try{ci=ue.createRewardedVideoAd({adUnitId:Pd}),ci.onError(s=>console.warn("[ad] \u6FC0\u52B1\u89C6\u9891\u51FA\u9519",s&&(s.errCode||s.errMsg))),ci.onClose(s=>{Vc++,Dd(!1),Xc(!s||s.isEnded?"rewarded":"skipped")})}catch(s){ci=null}}function Nd(s){if(_a)return;if(qc(),!ci){s("unavailable");return}_a=s;let e=Vc,t=!1;Wc(!0);let n=setTimeout(()=>{t||Xc("unavailable")},lv),i=()=>{clearTimeout(n),Xc("unavailable")};try{ci.show().catch(()=>ci.load().then(()=>ci.show())).then(()=>{t=!0,clearTimeout(n),Wc(!1),Vc===e&&Dd(!0)},i)}catch(r){i()}}function Ht(s){let e=s>>>0;return function(){e=e+1831565813>>>0;let t=e;return t=Math.imul(t^t>>>15,t|1),t^=t+Math.imul(t^t>>>7,t|61),((t^t>>>14)>>>0)/4294967296}}var kr=256,zr=new Uint8Array(kr*2),Yc=new Float32Array(kr);{let s=Ht(20261113),e=[];for(let t=0;t<kr;t++)e.push(t),Yc[t]=s();for(let t=kr-1;t>0;t--){let n=Math.floor(s()*(t+1)),i=e[t];e[t]=e[n],e[n]=i}for(let t=0;t<kr*2;t++)zr[t]=e[t&255]}function xa(s,e){return Yc[zr[(s&255)+zr[e&255]]]}function St(s,e){let t=Math.floor(s),n=Math.floor(e),i=s-t,r=e-n,o=i*i*i*(i*(i*6-15)+10),a=r*r*r*(r*(r*6-15)+10),l=xa(t,n),c=xa(t+1,n),h=xa(t,n+1),u=xa(t+1,n+1);return l+(c-l)*o+(h-l)*a+(l-c-h+u)*o*a}function Kc(s,e,t=4){let n=.5,i=0,r=0;for(let o=0;o<t;o++)i+=n*St(s,e),r+=n,s=s*2.03+17.1,e=e*2.03+9.7,n*=.5;return i/r}function cv(s,e,t,n){let i=Math.floor(s),r=Math.floor(e),o=s-i,a=e-r,l=o*o*(3-2*o),c=a*a*(3-2*a),h=(_,m)=>{let p=(_%t+t)%t,y=(m%t+t)%t;return Yc[zr[p+n+zr[y+n*7&255]&255]]},u=h(i,r),f=h(i+1,r),d=h(i,r+1),g=h(i+1,r+1);return u+(f-u)*l+(d-u)*c+(u-f-d+g)*l*c}function Hr(s,e,t,n,i){let r=.5,o=0,a=0,l=t;for(let c=0;c<n;c++)o+=r*cv(s*l,e*l,l,i+c*13),a+=r,r*=.5,l*=2;return o/a}var ya=-400,hv=2700;function at(s){return rs(15,130,s)*(14*Math.sin(s*.011)+7*Math.sin(s*.027+1.3)+3*Math.sin(s*.058+.5))}function uv(s){return at(s+.5)-at(s-.5)}function tr(s){return-Math.atan(uv(s))}var Xn=new Float32Array(hv-ya+1);{let s=0;for(let t=0;t<Xn.length;t++){let n=ya+t;Xn[t]=s;let i=li(n,r=>r.grade,140);n<0&&(i=.02),n>2e3&&(i=-.03),i+=.052*Math.cos(n*.013)+.066*Math.cos(n*.037+2),s+=i}let e=Xn[-ya];for(let t=0;t<Xn.length;t++)Xn[t]-=e}function mt(s){let e=s-ya;e<0&&(e=0),e>Xn.length-1.001&&(e=Xn.length-1.001);let t=Math.floor(e),n=e-t;return Xn[t]+(Xn[t+1]-Xn[t])*n}function nr(s){return(mt(s+1)-mt(s-1))*.5}function fv(s){return .38*Math.sin(s*.0075+.7)+.2*Math.sin(s*.019+2.1)}function Ui(s,e){let t=mt(e),n=s-at(e),i=Math.abs(n)-3.1;if(i<=0)return t;let r=n>0?1:-1,o=t;return o+=.22*rs(0,1.3,i),o+=r*fv(e)*i*(1-.32*rs(50,220,i)),o+=rs(.5,6,i)*1.1*(Kc(s*.085,e*.085,2)-.5),o+=rs(5,90,i)*36*(Kc(s*.0068+50,e*.0068,4)-.44),o+=rs(40,200,i)*30*(St(s*.0031+7,e*.0031+3)-.35),o}function Ud(s,e,t){let i=Ui(s+.6,e)-Ui(s-.6,e),r=Ui(s,e+.6)-Ui(s,e-.6),o=-i,a=2*.6,l=r,c=Math.sqrt(o*o+a*a+l*l);return t[0]=o/c,t[1]=a/c,t[2]=l/c,t}var va=class{constructor(e){this.target=new Dn(1,1,{minFilter:Je,magFilter:Je,generateMipmaps:!1}),this.texel=new ve;let t=new Xe(e.quad,new Et({depthWrite:!1,depthTest:!1,uniforms:{world:{value:this.target.texture},texel:{value:this.texel}},vertexShader:`
        varying vec2 vUv;
        void main() {
          vUv = uv;
          gl_Position = vec4(position.xy * 2.0, 0.0, 1.0);
        }`,fragmentShader:`
        uniform sampler2D world;
        uniform vec2 texel;
        varying vec2 vUv;
        void main() {
          vec4 p = texture2D(world, vUv);
          // \u8DD1\u8005\u5728\u4E0D\u900F\u660E\u901A\u9053\u5199\u5165 alpha=0\uFF0C\u5F53\u4F5C\u526A\u5F71\u3002\u4EC5\u5728\u5916\u4FA7\u63CF\u4E00\u683C\u6DF1\u975B\u8272\u3002
          vec2 dx = vec2(texel.x, 0.0), dy = vec2(0.0, texel.y);
          float sides = min(texture2D(world, vUv-dx).a, texture2D(world, vUv+dx).a);
          sides = min(sides, min(texture2D(world, vUv-dy).a, texture2D(world, vUv+dy).a));
          vec3 c = linearToOutputTexel(vec4(p.rgb, 1.0)).rgb;
          if (p.a > 0.55 && sides < 0.45) c = vec3(0.095, 0.086, 0.18);
          gl_FragColor = vec4(floor(c * 31.0 + 0.5) / 31.0, 1.0);
        }`}));t.frustumCulled=!1,t.renderOrder=-2,e.scene.add(t)}resize(e,t){let n=Math.min(195/e,448/t),i=Math.max(1,Math.round(e*n)),r=Math.max(1,Math.round(t*n));this.target.setSize(i,r),this.texel.set(1/i,1/r)}};var ln=class{constructor(e,t){this.w=e,this.h=t,this.data=new Uint8Array(e*t*4)}dot(e,t,n){if(e=Math.round(e),t=Math.round(t),e<0||t<0||e>=this.w||t>=this.h)return;let i=4*(t*this.w+e);this.data[i]=n>>16,this.data[i+1]=n>>8,this.data[i+2]=n,this.data[i+3]=255}rect(e,t,n,i,r){for(let o=0;o<i;o++)for(let a=0;a<n;a++)this.dot(e+a,t+o,r)}line(e,t,n,i,r){let o=Math.max(1,Math.ceil(Math.max(Math.abs(n-e),Math.abs(i-t))));for(let a=0;a<=o;a++)this.dot(e+(n-e)*a/o,t+(i-t)*a/o,r)}oval(e,t,n,i,r){for(let o=-Math.floor(i);o<=i;o++){let a=Math.round(n*Math.sqrt(1-(o/i)**2));this.rect(e-a,t+o,2*a+1,1,r)}}texture(){let e=new si(this.data,this.w,this.h);return e.magFilter=e.minFilter=Je,e.flipY=!0,e.needsUpdate=!0,e}};var dv=[1059906,1066057,1073232,1672023,4236883,9556819],pv=[2045272,2315374,3241610,7450569,12379391,16449535],$c=[1456956,1335619,2524225,6598199,10802489,15005018],mv=[6104896,10107200,13784112,16022055,16757553,16771958],Od=[3482426,6303799,9982006,13862980];function Fd(s,e,t,n,i){for(let r=0;r<i;r++){let o=Math.ceil(n*(1-r/i));r<8&&(o+=Math.floor((8-r)/2));for(let a=-o;a<=o;a++){let l=St(a*.66,r/8),c=Math.floor(1.4-a/o*1.3+l);s.dot(e+a,t-r,Od[Math.min(3,c)])}}}function Zc(s=!1){let e=new ln(80,128),t=Ht(s?93:14),n=s?pv:dv;Fd(e,40,127,4,114);for(let i=0;i<10;i++){let r=84-9*i,o=35-3.4*i,a=32-1.7*i;for(let l of[-1,1])for(let c=0;c<10;c++){let h=1-c*.103,u=l*o*h*(.88+t()*.19),f=r+a*(.87+t()*.19)-(1-h)*7,d=(l<0?1:0)+(t()<.32?1:0);for(let g=0;g<f-r;g++){let _=g/(f-r),m=40+u*_*(.59+.41*_),p=Math.ceil((1-_*_)*(1+o*.14)+t()*1.3);for(let y=-p;y<=p;y++){let x=1+d-y/p+1.35*(1-_)+(t()-.5)*.9,M=y===p||_>.93?0:Math.min(5,Math.max(0,Math.floor(x)));e.dot(m+y,r+g,n[M])}}}}return e.texture()}function Bd(s,e,t,n,i,r,o){for(let a=-r;a<=r;a++)for(let l=-r;l<=r;l++){let c=St((n+l)/3,(i+a)/2);if((l*l+a*a)/(r*r)>.71+c*.54)continue;let u=o+1.7-(l+1.5*a)/r+(c-.5)*2.7;s.dot(n+l,i+a,t[Math.min(5,Math.max(0,Math.floor(u)))])}for(let a=0;a<r;a++){let l=e()*2.5+2.75,c=e()*r;s.rect(n+Math.cos(l)*c,i+Math.sin(l)*c,2,1,t[Math.floor(o+3.5)])}}function jc(s=!1){let e=new ln(112,128),t=Ht(s?67:444),n=s?mv:$c;Fd(e,56,127,7,98);for(let i of[-1,1])for(let r=0;r<10;r++)e.line(56,105-r,56+i*30,70-r*.6,Od[r<3?0:2]);for(let[i,r,o,a]of[[78,66,22,0],[45,68,25,0],[28,50,24,0],[89,48,19,.4],[64,49,28,.4],[36,31,23,1],[61,28,25,1],[77,38,16,1.2],[38,54,13,1.8],[26,61,17,1],[46,39,14,1.8],[57,17,13,1.8]])Bd(e,t,n,i,r,o,a);return e.texture()}function kd(){let s=new ln(48,32),e=Ht(14);for(let[t,n,i]of[[13,20,11],[36,19,10],[23,14,13],[29,23,8],[13,18,8]])Bd(s,e,$c,t,n,i,1);return s.texture()}function Jc(s=!1){let e=new ln(32,24),t=Ht(s?328:222);for(let n=0;n<40;n++){let i=4+t()*24,r=23-(5+11*t())*(1-Math.abs(16-i)/24),o=(i-16)*.26+t()*6-3,a=$c[Math.floor(n*.07+t()*2)+1];e.line(i,23,i+o,r,a),e.line(i+1,23,i+o,r+2,a)}if(s)for(let[n,i,r]of[[6,10,16763685],[15,4,16776173],[25,8,16776173],[20,14,16737347]])e.line(n,i,n-1,21,2517062),e.rect(n-3,i-1,7,3,r),e.rect(n-1,i-3,3,7,r),e.rect(n-1,i-1,3,3,r===16776173?16759587:16772986);return e.texture()}function zd(){let s=new ln(22,40);s.rect(2,2,4,38,4662071),s.rect(3,2,2,38,14518088),s.rect(3,3,1,36,16768647),s.rect(1,0,6,4,4268857),s.rect(2,0,4,2,16769912);for(let e=0;e<16;e++){let t=16-Math.floor(e/2)*2;s.rect(6+e,11-t/2,1,t+2,10233401),s.rect(6+e,11-t/2,1,t,16734498),(e===3||e===4)&&s.rect(6+e,11-t/2,1,t,16774345)}return s.texture()}function En(s){let e=s.onBeforeCompile,t=s.customProgramCacheKey;s.onBeforeCompile=(i,r)=>{e&&e(i,r),i.fragmentShader=i.fragmentShader.replace("#include <map_fragment>",`#include <map_fragment>
      #ifdef USE_MAP
        diffuseColor.rgb = pow(max(diffuseColor.rgb, vec3(0.0)), vec3(2.2));
      #endif`)};let n=Object.prototype.hasOwnProperty.call(s,"customProgramCacheKey");return s.customProgramCacheKey=()=>(n?t.call(s):"")+"|srgbmap",s}function sr(s,e=2){let t=new Qo(1,e);t.deleteAttribute("uv"),t.deleteAttribute("normal");let n=t.attributes.position,i=s*13.37;for(let l=0;l<n.count;l++){let c=n.getX(l),h=n.getY(l),u=n.getZ(l),f=.62+.5*St(c*1.3+i,h*1.3+u*1.1+i);f+=.22*St(c*3.1+u*2.2+i,h*3.1-u*1.7),f+=.07*St(c*7.3+i,h*7.3+u*6.1);let d=c*.55+h*.6+u*.3;d>.62&&(f*=1-(d-.62)*.7),n.setXYZ(l,c*f,h*f*.72,u*f*.9)}t.computeVertexNormals();let r=t.attributes.normal,o=[3156289,4800859,6642038,9668256,13680572].map(l=>new fe(l)),a=new Float32Array(r.count*3);for(let l=0;l<r.count;l++){let c=r.getY(l)*1.84-r.getX(l)*.68+2.18;o[Math.floor(c)].toArray(a,l*3)}return t.setAttribute("color",new $e(a,3)),t.computeBoundingSphere(),t}var Ma;function Sa(){if(Ma)return Ma;let s={value:0},e=new gn(1,1).translate(0,.5,0),t=(n,i=!1)=>{let r=new Ct({map:n,alphaTest:.5,side:Mt});return i&&(r.onBeforeCompile=o=>{o.uniforms.uTime=s,o.vertexShader=o.vertexShader.replace("#include <common>",`#include <common>
uniform float uTime;`).replace("#include <begin_vertex>",`#include <begin_vertex>
            transformed.x += 0.065 * uv.y * sin(2.4 * uTime + dot(instanceMatrix[3].xz,vec2(0.3,0.65)));`)},r.customProgramCacheKey=()=>"meadow"),En(r)};return Ma={windUniform:s,card:e,rock:sr(7,1),farRock:sr(7,0),materials:{fir:t(Zc()),ice:t(Zc(!0)),leaf:t(jc()),gold:t(jc(!0)),bush:t(kd()),grass:t(Jc(),!0),flower:t(Jc(!0),!0),marker:t(zd()),rock:new Ct({vertexColors:!0})}},Ma}var Vr={fir:96,ice:24,leaf:24,gold:22,rock:64,grass:390,flower:55,bush:32,marker:4},ba=new Ue,ir=new fe,Ta=class{constructor(e){let t=Sa();this.meshes={};for(let n in Vr){let i=new qs(n==="rock"?t.rock:t.card,t.materials[n],Vr[n]);i.castShadow=!["grass","flower","bush"].includes(n),i.instanceMatrix.setUsage(wn),i.setColorAt(0,ir.set(16777215)),i.instanceColor.setUsage(wn),i.count=0,this.meshes[n]=i,e.add(i)}}setLod(e){let t=Sa();this.meshes.rock.geometry=e?t.farRock:t.rock}setNear(e){for(let t of["grass","flower","bush"])this.meshes[t].visible=e&&this.meshes[t].count>0}setVisible(e){for(let t in this.meshes)this.meshes[t].visible=e&&this.meshes[t].count>0}populate(e,t,n){let i=Ht(e*7919+101);for(let d in this.meshes)this.meshes[d].count=0;let r=t+n/2,o=d=>li(r,g=>g.biome[d],80),a=o("snow"),l=o("rocky"),c=r>1750,h=new C,u=(d,g,_,m,p,y=1,x=0,M=.05)=>{let E=this.meshes[d];if(E.count>=Vr[d])return;let T=at(g)+_;ba.makeRotationY(x),ba.scale(h.set(m,p,y)),ba.setPosition(T,Ui(T,g)-M,-g),E.setMatrixAt(E.count,ba),E.setColorAt(E.count++,ir)},f=(d,g,_,m)=>{for(let p=0;p<Math.round(d);p++){let y=t+i()*n,x=i()<.5?-1:1,M=g+_*i()**1.9;ir.setScalar(.8+i()*.35),m(y,x*(3.1+M),M)}};f(o("pine")*1.35,2.6,60,(d,g,_)=>{let m=6+i()*9;u(i()<a?"ice":"fir",d,g,Math.min(m*(.44+i()*.22),(_-.3)*2),m,1,i()*.4-.2,.32)}),f(o("leaf")*1.3,3.7,52,(d,g,_)=>{let m=5.4+i()*5;u(i()<(c?.94:.19)?"gold":"leaf",d,g,Math.min(m*.94,_*2),m,1,0,.28)}),f(o("rock")*1.3,.85,52,(d,g,_)=>{let m=Math.min(_,.4+i()*i()*(1.8+Math.min(_*.23,6))+l*.66);ir.setRGB(.86+.23*l,.97,1.24+a),u("rock",d,g,m,m*(.83+i()),m,i()*6.28,m*.07)}),f(o("bush")*2.3,.64,16,(d,g,_)=>{let m=Math.min(_*2,1.2+i()*1.4);u("bush",d,g,m,m*.64,1,0,.16)}),f(Vr.grass*o("grass")*(1-a*.8),-.12,9,(d,g)=>{let _=.42+i()*.72;i()<.3&&ir.setRGB(1.32,1.1,.72),u("grass",d,g,_,_*(.32+i()*.3))}),f(Vr.flower*o("flower")*(1-a),.06,4,(d,g)=>{let _=.65+i()*.54;u("flower",d,g,_,_*.62)}),ir.set(16777215);for(let d=0;d<4;d++){let g=d&1?1:-1,_=t+(d+.36+i()*.28)*n/4;u("marker",_,g*(3.1+.22),.84,1.58,1,g<0?Math.PI:0)}for(let d in this.meshes){let g=this.meshes[d];g.count&&(g.instanceMatrix.needsUpdate=!0,g.instanceColor.needsUpdate=!0,g.computeBoundingSphere())}this.setVisible(!0)}};var Gr=40,Hd=2,wa=Gr/Hd+1,Ea=[0,.75,1.5,2.25,3.1,3.7,4.5,5.6,7.2,9.5,12.5,16.5,22,29,39,52,70,94,124,160,205,260],Ra=[];for(let s=Ea.length-1;s>0;s--)Ra.push(-Ea[s]);for(let s=0;s<Ea.length;s++)Ra.push(Ea[s]);var rr=Ra.length;function gv(){let e=new Uint8Array(65536),t=Ht(205);for(let i=0;i<128;i++)for(let r=0;r<128;r++){let o=(i*128+r)*4,a=r/128,l=i/128,c=Hr(a,l,7,3,52);e[o]=c>.68?170:c<.32?98:138,e[o+1]=Math.floor(Hr(a,l,6,4,81)*6)*50,e[o+2]=Math.floor(Hr(a,l,18,3,31)*5)*60,e[o+3]=255*Hr(a,l,4,4,89)}for(let i=0;i<320;i++){let r=Math.floor(t()*128),o=Math.floor(t()*128),a=1+Math.floor(t()**2*4);for(let l=0;l<a;l++){let c=((r+l)%128+o*128)*4;e[c]=a===1?78:49,a>1&&l<a-1&&(e[(c+128*4)%e.length]=218)}}let n=new si(e,128,128);return n.wrapS=n.wrapT=In,n.magFilter=Je,n.minFilter=Zi,n.generateMipmaps=!0,n.needsUpdate=!0,n}function _v(s){let e=new $s,t=gv();return e.onBeforeCompile=n=>{n.uniforms.ground={value:t},n.uniforms.feet={value:s},n.vertexShader=n.vertexShader.replace("#include <common>",`#include <common>
        attribute vec2 aBiome;
        varying vec2 vPath;
        varying vec2 vBiome;
        varying float vSlope;`).replace("#include <begin_vertex>",`#include <begin_vertex>
        vPath = uv;
        vBiome = aBiome;
        vSlope = 1.0 - normal.y;`),n.fragmentShader=n.fragmentShader.replace("#include <shadowmap_pars_fragment>",`#include <shadowmap_pars_fragment>
        #include <shadowmask_pars_fragment>
        uniform sampler2D ground;
        uniform vec2 feet;
        varying vec2 vPath;
        varying vec2 vBiome;
        varying float vSlope;`).replace("#include <opaque_fragment>",`
        vec4 tex = texture2D(ground, vPath / 12.8);
        float x = abs(vPath.x);
        float edge = x + (tex.a - 0.5) * 0.83 + (tex.g - 0.5) * 0.23;
        float lane = min(x, abs(x - ${1.7.toFixed(2)}));
        float wear = step(lane + (tex.b - 0.5) * 0.23, 0.57);

        // \u4E09\u6761\u6D45\u8272\u8E29\u8E0F\u5E26\uFF0C\u8DEF\u8FB9\u9732\u51FA\u6DF1\u8910\u571F\u5C42\u3002\u788E\u77F3\u6BB5\u504F\u7EA2\uFF0C\u96EA\u7EBF\u4EE5\u4E0A\u53D8\u51B7\u3002
        vec3 dirt = mix(vec3(0.83,0.51,0.29),vec3(1.0,0.81,0.49),tex.r);
        dirt += vec3(0.035,0.047,0.04) * wear;
        dirt -= vec3(0.075,0.11,0.07) * step(2.36, edge);
        dirt -= vec3(0.11,0.13,0.06) * step(2.78, edge);
        dirt = mix(dirt, vec3(0.89,0.57,0.39) + (tex.r - 0.5) * 0.38, vBiome.x * 0.64);
        dirt = mix(dirt, vec3(0.61,0.69,0.81) + (tex.r - 0.5) * 0.31, vBiome.y * 0.83);

        vec3 grass = mix(vec3(0.18,0.48,0.25),vec3(0.81,0.89,0.29),tex.g);
        grass += (tex.b - 0.5) * 0.08;
        vec3 rock = mix(vec3(0.24,0.24,0.36),vec3(0.83,0.69,0.57),tex.b);
        float cliff = step(0.14, vSlope + (tex.g - 0.5) * 0.12);
        vec3 land = mix(grass, rock, max(cliff, step(tex.a + 0.15, vBiome.x)));
        vec3 snow = mix(vec3(0.62,0.78,0.95),vec3(1.0),tex.g);
        land = mix(land, snow, step(tex.a + 0.09 + cliff * 0.42, vBiome.y));
        vec3 col = mix(dirt, land, step(${3.1.toFixed(2)}, edge + (tex.b-0.5)*0.24));

        float lit = getShadowMask();
        // \u5373\u4F7F\u4F4E\u6863\u5173\u95ED\u5B9E\u65F6\u9634\u5F71\u4E5F\u6709\u8DB3\u5E95\u6295\u5F71\uFF0C\u8D77\u8DF3\u65F6\u4ECD\u80FD\u5224\u65AD\u843D\u70B9\u3002
        float contact = length((vPath - feet) * vec2(2.15, 1.7));
        col *= mix(vec3(0.72,0.69,0.8), vec3(1.0), lit);
        col *= mix(vec3(0.63,0.57,0.65), vec3(1.0), step(1.0, contact));
        gl_FragColor = vec4(pow(max(col, vec3(0.0)), vec3(2.2)), 1.0);
      `)},e}var Qc=class{constructor(e,t){let n=wa*rr;this.geo=new xt,this.pos=new Float32Array(n*3),this.nrm=new Float32Array(n*3),this.uv=new Float32Array(n*2),this.biome=new Float32Array(n*2);let i=(a,l)=>{let c=new $e(a,l);return c.setUsage(wn),c};this.geo.setAttribute("position",i(this.pos,3)),this.geo.setAttribute("normal",i(this.nrm,3)),this.geo.setAttribute("uv",i(this.uv,2)),this.geo.setAttribute("aBiome",i(this.biome,2));let r=new Uint16Array((wa-1)*(rr-1)*6),o=0;for(let a=0;a<wa-1;a++)for(let l=0;l<rr-1;l++){let c=a*rr+l,h=c+1,u=c+rr,f=u+1;r[o++]=c,r[o++]=h,r[o++]=u,r[o++]=h,r[o++]=f,r[o++]=u}this.geo.setIndex(new $e(r,1)),this.mesh=new Xe(this.geo,t),this.mesh.receiveShadow=!0,this.mesh.matrixAutoUpdate=!1,e.add(this.mesh),this.props=new Ta(e),this.index=null}build(e){this.index=e;let t=e*Gr,n=[0,0,0],i=0;for(let r=0;r<wa;r++){let o=t+r*Hd,a=at(o),l=li(o,h=>h.biome.rocky,80),c=li(o,h=>h.biome.snow,80);for(let h=0;h<rr;h++,i++){let u=Ra[h],f=a+u;this.pos[i*3]=f,this.pos[i*3+1]=Ui(f,o),this.pos[i*3+2]=-o,Ud(f,o,n),this.nrm[i*3]=n[0],this.nrm[i*3+1]=n[1],this.nrm[i*3+2]=n[2],this.uv[i*2]=u,this.uv[i*2+1]=o,this.biome[i*2]=l,this.biome[i*2+1]=c}}for(let r in this.geo.attributes)this.geo.attributes[r].needsUpdate=!0;this.geo.computeBoundingSphere(),this.props.populate(e,t,Gr)}},Aa=class{constructor(e){this.scene=e,this.feet=new ve,this.material=_v(this.feet),this.chunks=[],this.byIndex=new Map,this.behind=1,this.maxAhead=10,this.ahead=this.maxAhead,this.hiRange=3,this.grassRange=3;for(let t=0;t<this.behind+this.maxAhead+1;t++)this.chunks.push(new Qc(e,this.material))}setDetail(e,t,n){this.hiRange=e,this.grassRange=t,this.maxAhead=Math.min(n,this.chunks.length-this.behind-1),this.ahead=Math.min(this.ahead,this.maxAhead)}setFogDensity(e){this.ahead=Math.max(6,Math.min(this.maxAhead,Math.ceil(2/e/Gr)))}update(e,t=1){let n=Math.floor(e/Gr),i=n-this.behind,r=n+this.ahead;for(let o of this.chunks)o.index!==null&&(o.index<i||o.index>r)&&(this.byIndex.delete(o.index),o.index=null);for(let o=i;o<=r&&t>0;o++){if(this.byIndex.has(o))continue;let a=this.chunks.find(l=>l.index===null);if(!a)break;a.build(o),this.byIndex.set(o,a),t--}for(let o of this.chunks){if(o.mesh.visible=o.index!==null,o.index===null){o.props.setVisible(!1);continue}o.props.setNear(o.index-n<=this.grassRange),o.props.setLod(o.index-n<=this.hiRange?0:1)}}rebuildAll(e){for(let t of this.chunks)t.index=null;this.byIndex.clear(),this.update(e,999)}};var hi=1024,Pa=256,Ca=196;function Vd(s){let e=s.texture();return e.wrapS=In,e}function Gd(){let s=new ln(hi,Pa),e=Ht(381),t=[20,133,228,324,417,496,542,625,712,792,893,964];for(let n=0;n<hi;n++){let i=46+34*St(n/41,15)+9*St(n/9,11);s.rect(n,Ca-i,1,105,11583196)}for(let n=0;n<t.length;n++){let i=t[n],r=i===542?114:64+Math.round(e()*44),o=65+Math.floor(e()*56),a=e()*.52-.28;for(let l=0;l<r;l++){let c=Ca-r+l,h=a*l+(St(l*.12,n*3)-.5)*Math.min(18,l*.55);for(let u=-o;u<=o;u++){let f=i+u,d=St(f*.095,c*.035)*13+St(f*.34,n)*4-8;if(Math.abs(u)>l*o/r+d*Math.min(1,l/9))continue;let g=u<h,_=u+l*(g?.68:-.52),m=St(_*.11,c*.056)+.32*St(_*.41,c*.18),p=l<r*.31+(m-.67)*40+d-Math.abs(u-h)*.13,y=g?9218768:6455216;m<.42&&(y=g?7443392:5401762),m>.84&&(y=g?11783914:7969483),(p||m>.96&&l<r*.6)&&(y=g?16775660:12245493),g&&m>.64&&p&&(y=16776958),s.dot((f+hi)%hi,c,y)}}}for(let n=0;n<hi;n++){let i=Ca-12-St(n*.017,25)*37-St(n*.08,8)*6;s.rect(n,i,1,Pa-i,5472161);let r=Ca-2-St(n/42,4)*23-e()*3;if(s.rect(n,r,1,Pa-r,3566464),e()>.6){let o=2+e()*7;for(let a=0;a<o;a++){let l=Math.floor(a*.23);s.rect(n-l,r-o+a,1+2*l,1,3566464)}}}return Vd(s)}function Wd(){let s=new ln(hi,Pa),e=Ht(99),t=(n,i,r,o)=>{let a=[];for(let l=0;l<9;l++){let c=(l+e())/9,h=(.4+e()*.7)*Math.sin(Math.PI*c);a.push([c*r,5+h*r*.14,2+o*h])}for(let l=0;l<r;l++){let c=0;for(let[u,f,d]of a){let g=(l-u)/f;Math.abs(g)<1&&(c=Math.max(c,d*Math.sqrt(1-g*g)))}let h=Math.round(St(l*.04,i)*4);for(let u=h;u<c;u++){let f=c-u,d=f<2?16777215:u<c*.43&&f>4?11850995:16774882;s.dot((n+l)%hi,i-u,d)}}for(let l=0;l<4;l++)s.rect(n+e()*r,i+e()*6,r*e()*.31,1,16774882)};for(let n=0;n<17;n++){let i=Math.floor(e()*hi);(i<365||i>600)&&t(i,35+Math.floor(e()*110),55+e()*90,10+e()*35)}t(331,91,113,29),t(531,78,125,37),t(438,59,46,7),t(407,129,79,17);for(let n=0;n<46;n++)s.rect(e()*hi,e()*160,3+e()*26,1,16776689);return Vd(s)}var Xd=Math.PI/180;function Wr(s,e,t,n){return n.setRGB(an(s[0],e[0],t),an(s[1],e[1],t),an(s[2],e[2],t),rt)}var xv=`
varying vec3 vDir;
void main() {
  vDir = position;
  gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
  gl_Position.z = gl_Position.w * 0.9999;
}`,yv=`
uniform vec3 uTop;
uniform vec3 uHorizon;
uniform float uTime;
uniform float uCloud;
uniform float uDusk;
uniform sampler2D uRidges;
uniform sampler2D uClouds;
varying vec3 vDir;

void main() {
  vec3 d = normalize(vDir);
  vec2 angle = vec2(atan(d.x, -d.z), d.y / max(0.01, length(d.xz)));
  vec2 pixel = floor(angle * vec2(325.9493, 320.0));
  vec2 uv = (pixel + vec2(512.5,60.5)) / vec2(1024.0, 256.0);
  float t = floor(smoothstep(0.02, 0.63, angle.y) * 16.0) / 16.0;
  vec3 middle = mix(vec3(0.41, 0.84, 0.97), vec3(1.0, 0.51, 0.53), uDusk);
  vec3 col = mix(mix(uHorizon, middle, min(1.0, 3.0*t)), uTop, max(0.0, 1.5*t - 0.5));

  // \u592A\u9633\u3001\u5149\u73AF\u548C\u843D\u65E5\u6A2A\u7EB9\uFF0C\u76F4\u5F84\u7EA6\u5360\u5E38\u89C4\u7AD6\u5C4F\u5BBD\u5EA6\u7684\u516D\u5206\u4E4B\u4E00\u3002
  vec2 sun = vec2(-48.0, 96.0 - 11.0 * uDusk);
  float r = length(pixel - sun);
  col = mix(col, vec3(1.0, 0.89, 0.55), floor(max(0.0, 1.0-r/65.0) * 6.0) * 0.085);
  if (r <= 19.5) col = vec3(1.0, 0.88, 0.52);
  if (r <= 17.8 && (pixel.y >= sun.y || mod(pixel.y, 5.0) > 0.0)) col = vec3(1.0, 1.0, 0.85);

  vec4 cloud = texture2D(uClouds, uv - vec2(floor(uTime * 2.5) / 1024.0, 0.0));
  vec3 cloudTint = mix(vec3(1.0), vec3(1.0, 0.74, 0.65), uDusk);
  col = mix(col, cloud.rgb * cloudTint, cloud.a * (0.7 + uCloud*0.4));

  vec4 m = texture2D(uRidges, uv);
  vec3 ridge = m.rgb * mix(vec3(1.0), vec3(1.18, 0.72, 0.76), uDusk);
  float mist = 1.0 - smoothstep(-0.05, 0.18, angle.y);
  ridge = mix(ridge, uHorizon, mist * 0.67);
  col = mix(col, ridge, m.a);
  gl_FragColor = vec4(pow(col, vec3(2.2)), 1.0);
}`,La=class{constructor(e){this.scene=e,this.time=0,this.horizon=new fe,e.fog=new Ko(16777215,.004),this.sunDir=new C(0,1,0),this.sunColor=new fe,this.skyTop=new fe,this.sun=new js(16777215,3),this.sun.castShadow=!0,this.sun.shadow.mapSize.set(1024,1024);let t=this.sun.shadow.camera;this.shadowHalf=21,t.left=-this.shadowHalf,t.right=this.shadowHalf,t.top=this.shadowHalf,t.bottom=-this.shadowHalf,t.near=1,t.far=220,this.sun.shadow.bias=-6e-4,this.sun.shadow.normalBias=.05,e.add(this.sun),e.add(this.sun.target),this.hemi=new sa(16777215,4473924,.8),e.add(this.hemi),this.skyUniforms={uTop:{value:this.skyTop},uHorizon:{value:this.horizon},uDusk:{value:0},uTime:{value:0},uCloud:{value:.5},uClouds:{value:Wd()},uRidges:{value:Gd()}},this.sky=new Xe(new ea(1,32,16),new Et({uniforms:this.skyUniforms,vertexShader:xv,fragmentShader:yv,side:Yt,depthWrite:!1,fog:!1})),this.sky.scale.setScalar(1500),this.sky.renderOrder=-10,this.sky.frustumCulled=!1,e.add(this.sky),this._hs=new fe,this._hg=new fe,this._lightRight=new C,this._lightUp=new C,this._center=new C}update(e,t,n,i){this.time+=e;let{a:r,b:o,t:a}=Md(t),l=Qe[r].atmo,c=Qe[o].atmo,h=an(l.elev,c.elev,a)*Xd,u=an(l.az,c.az,a)*Xd;this.sunDir.set(Math.sin(u)*Math.cos(h),Math.sin(h),-Math.cos(u)*Math.cos(h)),Wr(l.sun,c.sun,a,this.sunColor),Wr(l.top,c.top,a,this.skyTop).convertLinearToSRGB(),Wr(l.fog,c.fog,a,this.scene.fog.color);let f=an(l.sunI,c.sunI,a);this.horizon.copy(this.scene.fog.color).convertLinearToSRGB(),this.scene.fog.density=an(l.fogD,c.fogD,a),this.sun.color.copy(this.sunColor),this.sun.intensity=f,this.hemi.color.copy(Wr(l.hemiSky,c.hemiSky,a,this._hs)),this.hemi.groundColor.copy(Wr(l.hemiGround,c.hemiGround,a,this._hg)),this.hemi.intensity=an(l.hemiI,c.hemiI,a),this.skyUniforms.uCloud.value=an(l.cloud,c.cloud,a),this.skyUniforms.uTime.value=this.time,this.skyUniforms.uDusk.value=Math.max(0,an(r,o,a)-(Qe.length-2));let d=this.shadowHalf*2/this.sun.shadow.mapSize.x;this._lightRight.set(0,1,0).cross(this.sunDir).normalize(),this._lightUp.copy(this.sunDir).cross(this._lightRight).normalize();let g=Math.round(n.dot(this._lightRight)/d)*d,_=Math.round(n.dot(this._lightUp)/d)*d,m=n.dot(this.sunDir);this._center.set(0,0,0).addScaledVector(this._lightRight,g).addScaledVector(this._lightUp,_).addScaledVector(this.sunDir,m),this.sun.target.position.copy(this._center),this.sun.position.copy(this._center).addScaledVector(this.sunDir,110),this.sky.position.copy(i.position)}setShadowQuality(e){if(e<=0){this.sun.castShadow=!1;return}this.sun.castShadow=!0,this.sun.shadow.mapSize.x!==e&&(this.sun.shadow.mapSize.set(e,e),this.sun.shadow.map&&(this.sun.shadow.map.dispose(),this.sun.shadow.map=null))}};function Yd(s,e=!1){let t=s[0].index!==null,n=new Set(Object.keys(s[0].attributes)),i=new Set(Object.keys(s[0].morphAttributes)),r={},o={},a=s[0].morphTargetsRelative,l=new xt,c=0;for(let h=0;h<s.length;++h){let u=s[h],f=0;if(t!==(u.index!==null))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". All geometries must have compatible attributes; make sure index attribute exists among all geometries, or in none of them."),null;for(let d in u.attributes){if(!n.has(d))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+'. All geometries must have compatible attributes; make sure "'+d+'" attribute exists among all geometries, or in none of them.'),null;r[d]===void 0&&(r[d]=[]),r[d].push(u.attributes[d]),f++}if(f!==n.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". Make sure all geometries have the same number of attributes."),null;if(a!==u.morphTargetsRelative)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". .morphTargetsRelative must be consistent throughout all geometries."),null;for(let d in u.morphAttributes){if(!i.has(d))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+".  .morphAttributes must be consistent throughout all geometries."),null;o[d]===void 0&&(o[d]=[]),o[d].push(u.morphAttributes[d])}if(e){let d;if(t)d=u.index.count;else if(u.attributes.position!==void 0)d=u.attributes.position.count;else return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". The geometry must have either an index or a position attribute"),null;l.addGroup(c,d,h),c+=d}}if(t){let h=0,u=[];for(let f=0;f<s.length;++f){let d=s[f].index;for(let g=0;g<d.count;++g)u.push(d.getX(g)+h);h+=s[f].attributes.position.count}l.setIndex(u)}for(let h in r){let u=qd(r[h]);if(!u)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+h+" attribute."),null;l.setAttribute(h,u)}for(let h in o){let u=o[h][0].length;if(u===0)break;l.morphAttributes=l.morphAttributes||{},l.morphAttributes[h]=[];for(let f=0;f<u;++f){let d=[];for(let _=0;_<o[h].length;++_)d.push(o[h][_][f]);let g=qd(d);if(!g)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+h+" morphAttribute."),null;l.morphAttributes[h].push(g)}}return l}function qd(s){let e,t,n,i=-1,r=0;for(let c=0;c<s.length;++c){let h=s[c];if(h.isInterleavedBufferAttribute)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. InterleavedBufferAttributes are not supported."),null;if(e===void 0&&(e=h.array.constructor),e!==h.array.constructor)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.array must be of consistent array types across matching attributes."),null;if(t===void 0&&(t=h.itemSize),t!==h.itemSize)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.itemSize must be consistent across matching attributes."),null;if(n===void 0&&(n=h.normalized),n!==h.normalized)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.normalized must be consistent across matching attributes."),null;if(i===-1&&(i=h.gpuType),i!==h.gpuType)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.gpuType must be consistent across matching attributes."),null;r+=h.array.length}let o=new e(r),a=0;for(let c=0;c<s.length;++c)o.set(s[c].array,a),a+=s[c].array.length;let l=new $e(o,t,n);return i!==void 0&&(l.gpuType=i),l}function eh(s,e){if(e===$f)return console.warn("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Geometry already defined as triangles."),s;if(e===Br||e===ha){let t=s.getIndex();if(t===null){let o=[],a=s.getAttribute("position");if(a!==void 0){for(let l=0;l<a.count;l++)o.push(l);s.setIndex(o),t=s.getIndex()}else return console.error("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Undefined position attribute. Processing not possible."),s}let n=t.count-2,i=[];if(e===Br)for(let o=1;o<=n;o++)i.push(t.getX(0)),i.push(t.getX(o)),i.push(t.getX(o+1));else for(let o=0;o<n;o++)o%2===0?(i.push(t.getX(o)),i.push(t.getX(o+1)),i.push(t.getX(o+2))):(i.push(t.getX(o+2)),i.push(t.getX(o+1)),i.push(t.getX(o)));i.length/3!==n&&console.error("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Unable to generate correct amount of triangles.");let r=s.clone();return r.setIndex(i),r.clearGroups(),r}else return console.error("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Unknown draw mode:",e),s}var Ia=class extends ai{constructor(e){super(e),this.dracoLoader=null,this.ktx2Loader=null,this.meshoptDecoder=null,this.pluginCallbacks=[],this.register(function(t){return new ah(t)}),this.register(function(t){return new gh(t)}),this.register(function(t){return new _h(t)}),this.register(function(t){return new xh(t)}),this.register(function(t){return new ch(t)}),this.register(function(t){return new hh(t)}),this.register(function(t){return new uh(t)}),this.register(function(t){return new fh(t)}),this.register(function(t){return new oh(t)}),this.register(function(t){return new dh(t)}),this.register(function(t){return new lh(t)}),this.register(function(t){return new mh(t)}),this.register(function(t){return new ph(t)}),this.register(function(t){return new sh(t)}),this.register(function(t){return new yh(t)}),this.register(function(t){return new vh(t)})}load(e,t,n,i){let r=this,o;if(this.resourcePath!=="")o=this.resourcePath;else if(this.path!==""){let c=Ci.extractUrlBase(e);o=Ci.resolveURL(c,this.path)}else o=Ci.extractUrlBase(e);this.manager.itemStart(e);let a=function(c){i?i(c):console.error(c),r.manager.itemError(e),r.manager.itemEnd(e)},l=new Or(this.manager);l.setPath(this.path),l.setResponseType("arraybuffer"),l.setRequestHeader(this.requestHeader),l.setWithCredentials(this.withCredentials),l.load(e,function(c){try{r.parse(c,o,function(h){t(h),r.manager.itemEnd(e)},a)}catch(h){a(h)}},n,a)}setDRACOLoader(e){return this.dracoLoader=e,this}setDDSLoader(){throw new Error('THREE.GLTFLoader: "MSFT_texture_dds" no longer supported. Please update to "KHR_texture_basisu".')}setKTX2Loader(e){return this.ktx2Loader=e,this}setMeshoptDecoder(e){return this.meshoptDecoder=e,this}register(e){return this.pluginCallbacks.indexOf(e)===-1&&this.pluginCallbacks.push(e),this}unregister(e){return this.pluginCallbacks.indexOf(e)!==-1&&this.pluginCallbacks.splice(this.pluginCallbacks.indexOf(e),1),this}parse(e,t,n,i){let r,o={},a={},l=new TextDecoder;if(typeof e=="string")r=JSON.parse(e);else if(e instanceof ArrayBuffer)if(l.decode(new Uint8Array(e,0,4))===Jd){try{o[Ye.KHR_BINARY_GLTF]=new Mh(e)}catch(u){i&&i(u);return}r=JSON.parse(o[Ye.KHR_BINARY_GLTF].content)}else r=JSON.parse(l.decode(e));else r=e;if(r.asset===void 0||r.asset.version[0]<2){i&&i(new Error("THREE.GLTFLoader: Unsupported asset. glTF versions >=2.0 are supported."));return}let c=new Rh(r,{path:t||this.resourcePath||"",crossOrigin:this.crossOrigin,requestHeader:this.requestHeader,manager:this.manager,ktx2Loader:this.ktx2Loader,meshoptDecoder:this.meshoptDecoder});c.fileLoader.setRequestHeader(this.requestHeader);for(let h=0;h<this.pluginCallbacks.length;h++){let u=this.pluginCallbacks[h](c);u.name||console.error("THREE.GLTFLoader: Invalid plugin found: missing name"),a[u.name]=u,o[u.name]=!0}if(r.extensionsUsed)for(let h=0;h<r.extensionsUsed.length;++h){let u=r.extensionsUsed[h],f=r.extensionsRequired||[];switch(u){case Ye.KHR_MATERIALS_UNLIT:o[u]=new rh;break;case Ye.KHR_DRACO_MESH_COMPRESSION:o[u]=new bh(r,this.dracoLoader);break;case Ye.KHR_TEXTURE_TRANSFORM:o[u]=new Sh;break;case Ye.KHR_MESH_QUANTIZATION:o[u]=new Th;break;default:f.indexOf(u)>=0&&a[u]===void 0&&console.warn('THREE.GLTFLoader: Unknown extension "'+u+'".')}}c.setExtensions(o),c.setPlugins(a),c.parse(n,i)}parseAsync(e,t){let n=this;return new Promise(function(i,r){n.parse(e,t,i,r)})}};function vv(){let s={};return{get:function(e){return s[e]},add:function(e,t){s[e]=t},remove:function(e){delete s[e]},removeAll:function(){s={}}}}var Ye={KHR_BINARY_GLTF:"KHR_binary_glTF",KHR_DRACO_MESH_COMPRESSION:"KHR_draco_mesh_compression",KHR_LIGHTS_PUNCTUAL:"KHR_lights_punctual",KHR_MATERIALS_CLEARCOAT:"KHR_materials_clearcoat",KHR_MATERIALS_IOR:"KHR_materials_ior",KHR_MATERIALS_SHEEN:"KHR_materials_sheen",KHR_MATERIALS_SPECULAR:"KHR_materials_specular",KHR_MATERIALS_TRANSMISSION:"KHR_materials_transmission",KHR_MATERIALS_IRIDESCENCE:"KHR_materials_iridescence",KHR_MATERIALS_ANISOTROPY:"KHR_materials_anisotropy",KHR_MATERIALS_UNLIT:"KHR_materials_unlit",KHR_MATERIALS_VOLUME:"KHR_materials_volume",KHR_TEXTURE_BASISU:"KHR_texture_basisu",KHR_TEXTURE_TRANSFORM:"KHR_texture_transform",KHR_MESH_QUANTIZATION:"KHR_mesh_quantization",KHR_MATERIALS_EMISSIVE_STRENGTH:"KHR_materials_emissive_strength",EXT_MATERIALS_BUMP:"EXT_materials_bump",EXT_TEXTURE_WEBP:"EXT_texture_webp",EXT_TEXTURE_AVIF:"EXT_texture_avif",EXT_MESHOPT_COMPRESSION:"EXT_meshopt_compression",EXT_MESH_GPU_INSTANCING:"EXT_mesh_gpu_instancing"},sh=class{constructor(e){this.parser=e,this.name=Ye.KHR_LIGHTS_PUNCTUAL,this.cache={refs:{},uses:{}}}_markDefs(){let e=this.parser,t=this.parser.json.nodes||[];for(let n=0,i=t.length;n<i;n++){let r=t[n];r.extensions&&r.extensions[this.name]&&r.extensions[this.name].light!==void 0&&e._addNodeRef(this.cache,r.extensions[this.name].light)}}_loadLight(e){let t=this.parser,n="light:"+e,i=t.cache.get(n);if(i)return i;let r=t.json,l=((r.extensions&&r.extensions[this.name]||{}).lights||[])[e],c,h=new fe(16777215);l.color!==void 0&&h.setRGB(l.color[0],l.color[1],l.color[2],Dt);let u=l.range!==void 0?l.range:0;switch(l.type){case"directional":c=new js(h),c.target.position.set(0,0,-1),c.add(c.target);break;case"point":c=new oa(h),c.distance=u;break;case"spot":c=new ra(h),c.distance=u,l.spot=l.spot||{},l.spot.innerConeAngle=l.spot.innerConeAngle!==void 0?l.spot.innerConeAngle:0,l.spot.outerConeAngle=l.spot.outerConeAngle!==void 0?l.spot.outerConeAngle:Math.PI/4,c.angle=l.spot.outerConeAngle,c.penumbra=1-l.spot.innerConeAngle/l.spot.outerConeAngle,c.target.position.set(0,0,-1),c.add(c.target);break;default:throw new Error("THREE.GLTFLoader: Unexpected light type: "+l.type)}return c.position.set(0,0,0),c.decay=2,Fi(c,l),l.intensity!==void 0&&(c.intensity=l.intensity),c.name=t.createUniqueName(l.name||"light_"+e),i=Promise.resolve(c),t.cache.add(n,i),i}getDependency(e,t){if(e==="light")return this._loadLight(t)}createNodeAttachment(e){let t=this,n=this.parser,r=n.json.nodes[e],a=(r.extensions&&r.extensions[this.name]||{}).light;return a===void 0?null:this._loadLight(a).then(function(l){return n._getNodeRef(t.cache,a,l)})}},rh=class{constructor(){this.name=Ye.KHR_MATERIALS_UNLIT}getMaterialType(){return Ct}extendParams(e,t,n){let i=[];e.color=new fe(1,1,1),e.opacity=1;let r=t.pbrMetallicRoughness;if(r){if(Array.isArray(r.baseColorFactor)){let o=r.baseColorFactor;e.color.setRGB(o[0],o[1],o[2],Dt),e.opacity=o[3]}r.baseColorTexture!==void 0&&i.push(n.assignTexture(e,"map",r.baseColorTexture,rt))}return Promise.all(i)}},oh=class{constructor(e){this.parser=e,this.name=Ye.KHR_MATERIALS_EMISSIVE_STRENGTH}extendMaterialParams(e,t){let i=this.parser.json.materials[e];if(!i.extensions||!i.extensions[this.name])return Promise.resolve();let r=i.extensions[this.name].emissiveStrength;return r!==void 0&&(t.emissiveIntensity=r),Promise.resolve()}},ah=class{constructor(e){this.parser=e,this.name=Ye.KHR_MATERIALS_CLEARCOAT}getMaterialType(e){let n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:Sn}extendMaterialParams(e,t){let n=this.parser,i=n.json.materials[e];if(!i.extensions||!i.extensions[this.name])return Promise.resolve();let r=[],o=i.extensions[this.name];if(o.clearcoatFactor!==void 0&&(t.clearcoat=o.clearcoatFactor),o.clearcoatTexture!==void 0&&r.push(n.assignTexture(t,"clearcoatMap",o.clearcoatTexture)),o.clearcoatRoughnessFactor!==void 0&&(t.clearcoatRoughness=o.clearcoatRoughnessFactor),o.clearcoatRoughnessTexture!==void 0&&r.push(n.assignTexture(t,"clearcoatRoughnessMap",o.clearcoatRoughnessTexture)),o.clearcoatNormalTexture!==void 0&&(r.push(n.assignTexture(t,"clearcoatNormalMap",o.clearcoatNormalTexture)),o.clearcoatNormalTexture.scale!==void 0)){let a=o.clearcoatNormalTexture.scale;t.clearcoatNormalScale=new ve(a,a)}return Promise.all(r)}},lh=class{constructor(e){this.parser=e,this.name=Ye.KHR_MATERIALS_IRIDESCENCE}getMaterialType(e){let n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:Sn}extendMaterialParams(e,t){let n=this.parser,i=n.json.materials[e];if(!i.extensions||!i.extensions[this.name])return Promise.resolve();let r=[],o=i.extensions[this.name];return o.iridescenceFactor!==void 0&&(t.iridescence=o.iridescenceFactor),o.iridescenceTexture!==void 0&&r.push(n.assignTexture(t,"iridescenceMap",o.iridescenceTexture)),o.iridescenceIor!==void 0&&(t.iridescenceIOR=o.iridescenceIor),t.iridescenceThicknessRange===void 0&&(t.iridescenceThicknessRange=[100,400]),o.iridescenceThicknessMinimum!==void 0&&(t.iridescenceThicknessRange[0]=o.iridescenceThicknessMinimum),o.iridescenceThicknessMaximum!==void 0&&(t.iridescenceThicknessRange[1]=o.iridescenceThicknessMaximum),o.iridescenceThicknessTexture!==void 0&&r.push(n.assignTexture(t,"iridescenceThicknessMap",o.iridescenceThicknessTexture)),Promise.all(r)}},ch=class{constructor(e){this.parser=e,this.name=Ye.KHR_MATERIALS_SHEEN}getMaterialType(e){let n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:Sn}extendMaterialParams(e,t){let n=this.parser,i=n.json.materials[e];if(!i.extensions||!i.extensions[this.name])return Promise.resolve();let r=[];t.sheenColor=new fe(0,0,0),t.sheenRoughness=0,t.sheen=1;let o=i.extensions[this.name];if(o.sheenColorFactor!==void 0){let a=o.sheenColorFactor;t.sheenColor.setRGB(a[0],a[1],a[2],Dt)}return o.sheenRoughnessFactor!==void 0&&(t.sheenRoughness=o.sheenRoughnessFactor),o.sheenColorTexture!==void 0&&r.push(n.assignTexture(t,"sheenColorMap",o.sheenColorTexture,rt)),o.sheenRoughnessTexture!==void 0&&r.push(n.assignTexture(t,"sheenRoughnessMap",o.sheenRoughnessTexture)),Promise.all(r)}},hh=class{constructor(e){this.parser=e,this.name=Ye.KHR_MATERIALS_TRANSMISSION}getMaterialType(e){let n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:Sn}extendMaterialParams(e,t){let n=this.parser,i=n.json.materials[e];if(!i.extensions||!i.extensions[this.name])return Promise.resolve();let r=[],o=i.extensions[this.name];return o.transmissionFactor!==void 0&&(t.transmission=o.transmissionFactor),o.transmissionTexture!==void 0&&r.push(n.assignTexture(t,"transmissionMap",o.transmissionTexture)),Promise.all(r)}},uh=class{constructor(e){this.parser=e,this.name=Ye.KHR_MATERIALS_VOLUME}getMaterialType(e){let n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:Sn}extendMaterialParams(e,t){let n=this.parser,i=n.json.materials[e];if(!i.extensions||!i.extensions[this.name])return Promise.resolve();let r=[],o=i.extensions[this.name];t.thickness=o.thicknessFactor!==void 0?o.thicknessFactor:0,o.thicknessTexture!==void 0&&r.push(n.assignTexture(t,"thicknessMap",o.thicknessTexture)),t.attenuationDistance=o.attenuationDistance||1/0;let a=o.attenuationColor||[1,1,1];return t.attenuationColor=new fe().setRGB(a[0],a[1],a[2],Dt),Promise.all(r)}},fh=class{constructor(e){this.parser=e,this.name=Ye.KHR_MATERIALS_IOR}getMaterialType(e){let n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:Sn}extendMaterialParams(e,t){let i=this.parser.json.materials[e];if(!i.extensions||!i.extensions[this.name])return Promise.resolve();let r=i.extensions[this.name];return t.ior=r.ior!==void 0?r.ior:1.5,Promise.resolve()}},dh=class{constructor(e){this.parser=e,this.name=Ye.KHR_MATERIALS_SPECULAR}getMaterialType(e){let n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:Sn}extendMaterialParams(e,t){let n=this.parser,i=n.json.materials[e];if(!i.extensions||!i.extensions[this.name])return Promise.resolve();let r=[],o=i.extensions[this.name];t.specularIntensity=o.specularFactor!==void 0?o.specularFactor:1,o.specularTexture!==void 0&&r.push(n.assignTexture(t,"specularIntensityMap",o.specularTexture));let a=o.specularColorFactor||[1,1,1];return t.specularColor=new fe().setRGB(a[0],a[1],a[2],Dt),o.specularColorTexture!==void 0&&r.push(n.assignTexture(t,"specularColorMap",o.specularColorTexture,rt)),Promise.all(r)}},ph=class{constructor(e){this.parser=e,this.name=Ye.EXT_MATERIALS_BUMP}getMaterialType(e){let n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:Sn}extendMaterialParams(e,t){let n=this.parser,i=n.json.materials[e];if(!i.extensions||!i.extensions[this.name])return Promise.resolve();let r=[],o=i.extensions[this.name];return t.bumpScale=o.bumpFactor!==void 0?o.bumpFactor:1,o.bumpTexture!==void 0&&r.push(n.assignTexture(t,"bumpMap",o.bumpTexture)),Promise.all(r)}},mh=class{constructor(e){this.parser=e,this.name=Ye.KHR_MATERIALS_ANISOTROPY}getMaterialType(e){let n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:Sn}extendMaterialParams(e,t){let n=this.parser,i=n.json.materials[e];if(!i.extensions||!i.extensions[this.name])return Promise.resolve();let r=[],o=i.extensions[this.name];return o.anisotropyStrength!==void 0&&(t.anisotropy=o.anisotropyStrength),o.anisotropyRotation!==void 0&&(t.anisotropyRotation=o.anisotropyRotation),o.anisotropyTexture!==void 0&&r.push(n.assignTexture(t,"anisotropyMap",o.anisotropyTexture)),Promise.all(r)}},gh=class{constructor(e){this.parser=e,this.name=Ye.KHR_TEXTURE_BASISU}loadTexture(e){let t=this.parser,n=t.json,i=n.textures[e];if(!i.extensions||!i.extensions[this.name])return null;let r=i.extensions[this.name],o=t.options.ktx2Loader;if(!o){if(n.extensionsRequired&&n.extensionsRequired.indexOf(this.name)>=0)throw new Error("THREE.GLTFLoader: setKTX2Loader must be called before loading KTX2 textures");return null}return t.loadTextureImage(e,r.source,o)}},_h=class{constructor(e){this.parser=e,this.name=Ye.EXT_TEXTURE_WEBP,this.isSupported=null}loadTexture(e){let t=this.name,n=this.parser,i=n.json,r=i.textures[e];if(!r.extensions||!r.extensions[t])return null;let o=r.extensions[t],a=i.images[o.source],l=n.textureLoader;if(a.uri){let c=n.options.manager.getHandler(a.uri);c!==null&&(l=c)}return this.detectSupport().then(function(c){if(c)return n.loadTextureImage(e,o.source,l);if(i.extensionsRequired&&i.extensionsRequired.indexOf(t)>=0)throw new Error("THREE.GLTFLoader: WebP required by asset but unsupported.");return n.loadTexture(e)})}detectSupport(){return this.isSupported||(this.isSupported=new Promise(function(e){let t=new Image;t.src="data:image/webp;base64,UklGRiIAAABXRUJQVlA4IBYAAAAwAQCdASoBAAEADsD+JaQAA3AAAAAA",t.onload=t.onerror=function(){e(t.height===1)}})),this.isSupported}},xh=class{constructor(e){this.parser=e,this.name=Ye.EXT_TEXTURE_AVIF,this.isSupported=null}loadTexture(e){let t=this.name,n=this.parser,i=n.json,r=i.textures[e];if(!r.extensions||!r.extensions[t])return null;let o=r.extensions[t],a=i.images[o.source],l=n.textureLoader;if(a.uri){let c=n.options.manager.getHandler(a.uri);c!==null&&(l=c)}return this.detectSupport().then(function(c){if(c)return n.loadTextureImage(e,o.source,l);if(i.extensionsRequired&&i.extensionsRequired.indexOf(t)>=0)throw new Error("THREE.GLTFLoader: AVIF required by asset but unsupported.");return n.loadTexture(e)})}detectSupport(){return this.isSupported||(this.isSupported=new Promise(function(e){let t=new Image;t.src="data:image/avif;base64,AAAAIGZ0eXBhdmlmAAAAAGF2aWZtaWYxbWlhZk1BMUIAAADybWV0YQAAAAAAAAAoaGRscgAAAAAAAAAAcGljdAAAAAAAAAAAAAAAAGxpYmF2aWYAAAAADnBpdG0AAAAAAAEAAAAeaWxvYwAAAABEAAABAAEAAAABAAABGgAAABcAAAAoaWluZgAAAAAAAQAAABppbmZlAgAAAAABAABhdjAxQ29sb3IAAAAAamlwcnAAAABLaXBjbwAAABRpc3BlAAAAAAAAAAEAAAABAAAAEHBpeGkAAAAAAwgICAAAAAxhdjFDgQAMAAAAABNjb2xybmNseAACAAIABoAAAAAXaXBtYQAAAAAAAAABAAEEAQKDBAAAAB9tZGF0EgAKCBgABogQEDQgMgkQAAAAB8dSLfI=",t.onload=t.onerror=function(){e(t.height===1)}})),this.isSupported}},yh=class{constructor(e){this.name=Ye.EXT_MESHOPT_COMPRESSION,this.parser=e}loadBufferView(e){let t=this.parser.json,n=t.bufferViews[e];if(n.extensions&&n.extensions[this.name]){let i=n.extensions[this.name],r=this.parser.getDependency("buffer",i.buffer),o=this.parser.options.meshoptDecoder;if(!o||!o.supported){if(t.extensionsRequired&&t.extensionsRequired.indexOf(this.name)>=0)throw new Error("THREE.GLTFLoader: setMeshoptDecoder must be called before loading compressed files");return null}return r.then(function(a){let l=i.byteOffset||0,c=i.byteLength||0,h=i.count,u=i.byteStride,f=new Uint8Array(a,l,c);return o.decodeGltfBufferAsync?o.decodeGltfBufferAsync(h,u,f,i.mode,i.filter).then(function(d){return d.buffer}):o.ready.then(function(){let d=new ArrayBuffer(h*u);return o.decodeGltfBuffer(new Uint8Array(d),h,u,f,i.mode,i.filter),d})})}else return null}},vh=class{constructor(e){this.name=Ye.EXT_MESH_GPU_INSTANCING,this.parser=e}createNodeMesh(e){let t=this.parser.json,n=t.nodes[e];if(!n.extensions||!n.extensions[this.name]||n.mesh===void 0)return null;let i=t.meshes[n.mesh];for(let c of i.primitives)if(c.mode!==An.TRIANGLES&&c.mode!==An.TRIANGLE_STRIP&&c.mode!==An.TRIANGLE_FAN&&c.mode!==void 0)return null;let o=n.extensions[this.name].attributes,a=[],l={};for(let c in o)a.push(this.parser.getDependency("accessor",o[c]).then(h=>(l[c]=h,l[c])));return a.length<1?null:(a.push(this.parser.createNodeMesh(e)),Promise.all(a).then(c=>{let h=c.pop(),u=h.isGroup?h.children:[h],f=c[0].count,d=[];for(let g of u){let _=new Ue,m=new C,p=new hn,y=new C(1,1,1),x=new qs(g.geometry,g.material,f);for(let M=0;M<f;M++)l.TRANSLATION&&m.fromBufferAttribute(l.TRANSLATION,M),l.ROTATION&&p.fromBufferAttribute(l.ROTATION,M),l.SCALE&&y.fromBufferAttribute(l.SCALE,M),x.setMatrixAt(M,_.compose(m,p,y));for(let M in l)if(M==="_COLOR_0"){let E=l[M];x.instanceColor=new ns(E.array,E.itemSize,E.normalized)}else M!=="TRANSLATION"&&M!=="ROTATION"&&M!=="SCALE"&&g.geometry.setAttribute(M,l[M]);pt.prototype.copy.call(x,g),this.parser.assignFinalMaterial(x),d.push(x)}return h.isGroup?(h.clear(),h.add(...d),h):d[0]}))}},Jd="glTF",Xr=12,Kd={JSON:1313821514,BIN:5130562},Mh=class{constructor(e){this.name=Ye.KHR_BINARY_GLTF,this.content=null,this.body=null;let t=new DataView(e,0,Xr),n=new TextDecoder;if(this.header={magic:n.decode(new Uint8Array(e.slice(0,4))),version:t.getUint32(4,!0),length:t.getUint32(8,!0)},this.header.magic!==Jd)throw new Error("THREE.GLTFLoader: Unsupported glTF-Binary header.");if(this.header.version<2)throw new Error("THREE.GLTFLoader: Legacy binary file detected.");let i=this.header.length-Xr,r=new DataView(e,Xr),o=0;for(;o<i;){let a=r.getUint32(o,!0);o+=4;let l=r.getUint32(o,!0);if(o+=4,l===Kd.JSON){let c=new Uint8Array(e,Xr+o,a);this.content=n.decode(c)}else if(l===Kd.BIN){let c=Xr+o;this.body=e.slice(c,c+a)}o+=a}if(this.content===null)throw new Error("THREE.GLTFLoader: JSON content not found.")}},bh=class{constructor(e,t){if(!t)throw new Error("THREE.GLTFLoader: No DRACOLoader instance provided.");this.name=Ye.KHR_DRACO_MESH_COMPRESSION,this.json=e,this.dracoLoader=t,this.dracoLoader.preload()}decodePrimitive(e,t){let n=this.json,i=this.dracoLoader,r=e.extensions[this.name].bufferView,o=e.extensions[this.name].attributes,a={},l={},c={};for(let h in o){let u=Eh[h]||h.toLowerCase();a[u]=o[h]}for(let h in e.attributes){let u=Eh[h]||h.toLowerCase();if(o[h]!==void 0){let f=n.accessors[e.attributes[h]],d=or[f.componentType];c[u]=d.name,l[u]=f.normalized===!0}}return t.getDependency("bufferView",r).then(function(h){return new Promise(function(u,f){i.decodeDracoFile(h,function(d){for(let g in d.attributes){let _=d.attributes[g],m=l[g];m!==void 0&&(_.normalized=m)}u(d)},a,c,Dt,f)})})}},Sh=class{constructor(){this.name=Ye.KHR_TEXTURE_TRANSFORM}extendTexture(e,t){return(t.texCoord===void 0||t.texCoord===e.channel)&&t.offset===void 0&&t.rotation===void 0&&t.scale===void 0||(e=e.clone(),t.texCoord!==void 0&&(e.channel=t.texCoord),t.offset!==void 0&&e.offset.fromArray(t.offset),t.rotation!==void 0&&(e.rotation=t.rotation),t.scale!==void 0&&e.repeat.fromArray(t.scale),e.needsUpdate=!0),e}},Th=class{constructor(){this.name=Ye.KHR_MESH_QUANTIZATION}},Da=class extends wi{constructor(e,t,n,i){super(e,t,n,i)}copySampleValue_(e){let t=this.resultBuffer,n=this.sampleValues,i=this.valueSize,r=e*i*3+i;for(let o=0;o!==i;o++)t[o]=n[r+o];return t}interpolate_(e,t,n,i){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=a*2,c=a*3,h=i-t,u=(n-t)/h,f=u*u,d=f*u,g=e*c,_=g-c,m=-2*d+3*f,p=d-f,y=1-m,x=p-f+u;for(let M=0;M!==a;M++){let E=o[_+M+a],T=o[_+M+l]*h,R=o[g+M+a],I=o[g+M]*h;r[M]=y*E+x*T+m*R+p*I}return r}},Mv=new hn,wh=class extends Da{interpolate_(e,t,n,i){let r=super.interpolate_(e,t,n,i);return Mv.fromArray(r).normalize().toArray(r),r}},An={FLOAT:5126,FLOAT_MAT3:35675,FLOAT_MAT4:35676,FLOAT_VEC2:35664,FLOAT_VEC3:35665,FLOAT_VEC4:35666,LINEAR:9729,REPEAT:10497,SAMPLER_2D:35678,POINTS:0,LINES:1,LINE_LOOP:2,LINE_STRIP:3,TRIANGLES:4,TRIANGLE_STRIP:5,TRIANGLE_FAN:6,UNSIGNED_BYTE:5121,UNSIGNED_SHORT:5123},or={5120:Int8Array,5121:Uint8Array,5122:Int16Array,5123:Uint16Array,5125:Uint32Array,5126:Float32Array},$d={9728:Je,9729:dt,9984:Po,9985:vc,9986:Zi,9987:zn},Zd={33071:mn,33648:Er,10497:In},th={SCALAR:1,VEC2:2,VEC3:3,VEC4:4,MAT2:4,MAT3:9,MAT4:16},Eh={POSITION:"position",NORMAL:"normal",TANGENT:"tangent",TEXCOORD_0:"uv",TEXCOORD_1:"uv1",TEXCOORD_2:"uv2",TEXCOORD_3:"uv3",COLOR_0:"color",WEIGHTS_0:"skinWeight",JOINTS_0:"skinIndex"},Oi={scale:"scale",translation:"position",rotation:"quaternion",weights:"morphTargetInfluences"},bv={CUBICSPLINE:void 0,LINEAR:es,STEP:zs},nh={OPAQUE:"OPAQUE",MASK:"MASK",BLEND:"BLEND"};function Sv(s){return s.DefaultMaterial===void 0&&(s.DefaultMaterial=new ri({color:16777215,emissive:0,metalness:1,roughness:1,transparent:!1,depthTest:!0,side:Mn})),s.DefaultMaterial}function as(s,e,t){for(let n in t.extensions)s[n]===void 0&&(e.userData.gltfExtensions=e.userData.gltfExtensions||{},e.userData.gltfExtensions[n]=t.extensions[n])}function Fi(s,e){e.extras!==void 0&&(typeof e.extras=="object"?Object.assign(s.userData,e.extras):console.warn("THREE.GLTFLoader: Ignoring primitive type .extras, "+e.extras))}function Tv(s,e,t){let n=!1,i=!1,r=!1;for(let c=0,h=e.length;c<h;c++){let u=e[c];if(u.POSITION!==void 0&&(n=!0),u.NORMAL!==void 0&&(i=!0),u.COLOR_0!==void 0&&(r=!0),n&&i&&r)break}if(!n&&!i&&!r)return Promise.resolve(s);let o=[],a=[],l=[];for(let c=0,h=e.length;c<h;c++){let u=e[c];if(n){let f=u.POSITION!==void 0?t.getDependency("accessor",u.POSITION):s.attributes.position;o.push(f)}if(i){let f=u.NORMAL!==void 0?t.getDependency("accessor",u.NORMAL):s.attributes.normal;a.push(f)}if(r){let f=u.COLOR_0!==void 0?t.getDependency("accessor",u.COLOR_0):s.attributes.color;l.push(f)}}return Promise.all([Promise.all(o),Promise.all(a),Promise.all(l)]).then(function(c){let h=c[0],u=c[1],f=c[2];return n&&(s.morphAttributes.position=h),i&&(s.morphAttributes.normal=u),r&&(s.morphAttributes.color=f),s.morphTargetsRelative=!0,s})}function wv(s,e){if(s.updateMorphTargets(),e.weights!==void 0)for(let t=0,n=e.weights.length;t<n;t++)s.morphTargetInfluences[t]=e.weights[t];if(e.extras&&Array.isArray(e.extras.targetNames)){let t=e.extras.targetNames;if(s.morphTargetInfluences.length===t.length){s.morphTargetDictionary={};for(let n=0,i=t.length;n<i;n++)s.morphTargetDictionary[t[n]]=n}else console.warn("THREE.GLTFLoader: Invalid extras.targetNames length. Ignoring names.")}}function Ev(s){let e,t=s.extensions&&s.extensions[Ye.KHR_DRACO_MESH_COMPRESSION];if(t?e="draco:"+t.bufferView+":"+t.indices+":"+ih(t.attributes):e=s.indices+":"+ih(s.attributes)+":"+s.mode,s.targets!==void 0)for(let n=0,i=s.targets.length;n<i;n++)e+=":"+ih(s.targets[n]);return e}function ih(s){let e="",t=Object.keys(s).sort();for(let n=0,i=t.length;n<i;n++)e+=t[n]+":"+s[t[n]]+";";return e}function Ah(s){switch(s){case Int8Array:return 1/127;case Uint8Array:return 1/255;case Int16Array:return 1/32767;case Uint16Array:return 1/65535;default:throw new Error("THREE.GLTFLoader: Unsupported normalized accessor component type.")}}function Av(s){return s.search(/\.jpe?g($|\?)/i)>0||s.search(/^data\:image\/jpeg/)===0?"image/jpeg":s.search(/\.webp($|\?)/i)>0||s.search(/^data\:image\/webp/)===0?"image/webp":"image/png"}var Rv=new Ue,Rh=class{constructor(e={},t={}){this.json=e,this.extensions={},this.plugins={},this.options=t,this.cache=new vv,this.associations=new Map,this.primitiveCache={},this.nodeCache={},this.meshCache={refs:{},uses:{}},this.cameraCache={refs:{},uses:{}},this.lightCache={refs:{},uses:{}},this.sourceCache={},this.textureCache={},this.nodeNamesUsed={};let n=!1,i=!1,r=-1;typeof navigator!="undefined"&&(n=/^((?!chrome|android).)*safari/i.test(navigator.userAgent)===!0,i=navigator.userAgent.indexOf("Firefox")>-1,r=i?navigator.userAgent.match(/Firefox\/([0-9]+)\./)[1]:-1),typeof createImageBitmap=="undefined"||n||i&&r<98?this.textureLoader=new ia(this.options.manager):this.textureLoader=new aa(this.options.manager),this.textureLoader.setCrossOrigin(this.options.crossOrigin),this.textureLoader.setRequestHeader(this.options.requestHeader),this.fileLoader=new Or(this.options.manager),this.fileLoader.setResponseType("arraybuffer"),this.options.crossOrigin==="use-credentials"&&this.fileLoader.setWithCredentials(!0)}setExtensions(e){this.extensions=e}setPlugins(e){this.plugins=e}parse(e,t){let n=this,i=this.json,r=this.extensions;this.cache.removeAll(),this.nodeCache={},this._invokeAll(function(o){return o._markDefs&&o._markDefs()}),Promise.all(this._invokeAll(function(o){return o.beforeRoot&&o.beforeRoot()})).then(function(){return Promise.all([n.getDependencies("scene"),n.getDependencies("animation"),n.getDependencies("camera")])}).then(function(o){let a={scene:o[0][i.scene||0],scenes:o[0],animations:o[1],cameras:o[2],asset:i.asset,parser:n,userData:{}};return as(r,a,i),Fi(a,i),Promise.all(n._invokeAll(function(l){return l.afterRoot&&l.afterRoot(a)})).then(function(){e(a)})}).catch(t)}_markDefs(){let e=this.json.nodes||[],t=this.json.skins||[],n=this.json.meshes||[];for(let i=0,r=t.length;i<r;i++){let o=t[i].joints;for(let a=0,l=o.length;a<l;a++)e[o[a]].isBone=!0}for(let i=0,r=e.length;i<r;i++){let o=e[i];o.mesh!==void 0&&(this._addNodeRef(this.meshCache,o.mesh),o.skin!==void 0&&(n[o.mesh].isSkinnedMesh=!0)),o.camera!==void 0&&this._addNodeRef(this.cameraCache,o.camera)}}_addNodeRef(e,t){t!==void 0&&(e.refs[t]===void 0&&(e.refs[t]=e.uses[t]=0),e.refs[t]++)}_getNodeRef(e,t,n){if(e.refs[t]<=1)return n;let i=n.clone(),r=(o,a)=>{let l=this.associations.get(o);l!=null&&this.associations.set(a,l);for(let[c,h]of o.children.entries())r(h,a.children[c])};return r(n,i),i.name+="_instance_"+e.uses[t]++,i}_invokeOne(e){let t=Object.values(this.plugins);t.push(this);for(let n=0;n<t.length;n++){let i=e(t[n]);if(i)return i}return null}_invokeAll(e){let t=Object.values(this.plugins);t.unshift(this);let n=[];for(let i=0;i<t.length;i++){let r=e(t[i]);r&&n.push(r)}return n}getDependency(e,t){let n=e+":"+t,i=this.cache.get(n);if(!i){switch(e){case"scene":i=this.loadScene(t);break;case"node":i=this._invokeOne(function(r){return r.loadNode&&r.loadNode(t)});break;case"mesh":i=this._invokeOne(function(r){return r.loadMesh&&r.loadMesh(t)});break;case"accessor":i=this.loadAccessor(t);break;case"bufferView":i=this._invokeOne(function(r){return r.loadBufferView&&r.loadBufferView(t)});break;case"buffer":i=this.loadBuffer(t);break;case"material":i=this._invokeOne(function(r){return r.loadMaterial&&r.loadMaterial(t)});break;case"texture":i=this._invokeOne(function(r){return r.loadTexture&&r.loadTexture(t)});break;case"skin":i=this.loadSkin(t);break;case"animation":i=this._invokeOne(function(r){return r.loadAnimation&&r.loadAnimation(t)});break;case"camera":i=this.loadCamera(t);break;default:if(i=this._invokeOne(function(r){return r!=this&&r.getDependency&&r.getDependency(e,t)}),!i)throw new Error("Unknown type: "+e);break}this.cache.add(n,i)}return i}getDependencies(e){let t=this.cache.get(e);if(!t){let n=this,i=this.json[e+(e==="mesh"?"es":"s")]||[];t=Promise.all(i.map(function(r,o){return n.getDependency(e,o)})),this.cache.add(e,t)}return t}loadBuffer(e){let t=this.json.buffers[e],n=this.fileLoader;if(t.type&&t.type!=="arraybuffer")throw new Error("THREE.GLTFLoader: "+t.type+" buffer type is not supported.");if(t.uri===void 0&&e===0)return Promise.resolve(this.extensions[Ye.KHR_BINARY_GLTF].body);let i=this.options;return new Promise(function(r,o){n.load(Ci.resolveURL(t.uri,i.path),r,void 0,function(){o(new Error('THREE.GLTFLoader: Failed to load buffer "'+t.uri+'".'))})})}loadBufferView(e){let t=this.json.bufferViews[e];return this.getDependency("buffer",t.buffer).then(function(n){let i=t.byteLength||0,r=t.byteOffset||0;return n.slice(r,r+i)})}loadAccessor(e){let t=this,n=this.json,i=this.json.accessors[e];if(i.bufferView===void 0&&i.sparse===void 0){let o=th[i.type],a=or[i.componentType],l=i.normalized===!0,c=new a(i.count*o);return Promise.resolve(new $e(c,o,l))}let r=[];return i.bufferView!==void 0?r.push(this.getDependency("bufferView",i.bufferView)):r.push(null),i.sparse!==void 0&&(r.push(this.getDependency("bufferView",i.sparse.indices.bufferView)),r.push(this.getDependency("bufferView",i.sparse.values.bufferView))),Promise.all(r).then(function(o){let a=o[0],l=th[i.type],c=or[i.componentType],h=c.BYTES_PER_ELEMENT,u=h*l,f=i.byteOffset||0,d=i.bufferView!==void 0?n.bufferViews[i.bufferView].byteStride:void 0,g=i.normalized===!0,_,m;if(d&&d!==u){let p=Math.floor(f/d),y="InterleavedBuffer:"+i.bufferView+":"+i.componentType+":"+p+":"+i.count,x=t.cache.get(y);x||(_=new c(a,p*d,i.count*d/h),x=new Xs(_,d/h),t.cache.add(y,x)),m=new ts(x,l,f%d/h,g)}else a===null?_=new c(i.count*l):_=new c(a,f,i.count*l),m=new $e(_,l,g);if(i.sparse!==void 0){let p=th.SCALAR,y=or[i.sparse.indices.componentType],x=i.sparse.indices.byteOffset||0,M=i.sparse.values.byteOffset||0,E=new y(o[1],x,i.sparse.count*p),T=new c(o[2],M,i.sparse.count*l);a!==null&&(m=new $e(m.array.slice(),m.itemSize,m.normalized));for(let R=0,I=E.length;R<I;R++){let v=E[R];if(m.setX(v,T[R*l]),l>=2&&m.setY(v,T[R*l+1]),l>=3&&m.setZ(v,T[R*l+2]),l>=4&&m.setW(v,T[R*l+3]),l>=5)throw new Error("THREE.GLTFLoader: Unsupported itemSize in sparse BufferAttribute.")}}return m})}loadTexture(e){let t=this.json,n=this.options,r=t.textures[e].source,o=t.images[r],a=this.textureLoader;if(o.uri){let l=n.manager.getHandler(o.uri);l!==null&&(a=l)}return this.loadTextureImage(e,r,a)}loadTextureImage(e,t,n){let i=this,r=this.json,o=r.textures[e],a=r.images[t],l=(a.uri||a.bufferView)+":"+o.sampler;if(this.textureCache[l])return this.textureCache[l];let c=this.loadImageSource(t,n).then(function(h){h.flipY=!1,h.name=o.name||a.name||"",h.name===""&&typeof a.uri=="string"&&a.uri.startsWith("data:image/")===!1&&(h.name=a.uri);let f=(r.samplers||{})[o.sampler]||{};return h.magFilter=$d[f.magFilter]||dt,h.minFilter=$d[f.minFilter]||zn,h.wrapS=Zd[f.wrapS]||In,h.wrapT=Zd[f.wrapT]||In,i.associations.set(h,{textures:e}),h}).catch(function(){return null});return this.textureCache[l]=c,c}loadImageSource(e,t){let n=this,i=this.json,r=this.options;if(this.sourceCache[e]!==void 0)return this.sourceCache[e].then(u=>u.clone());let o=i.images[e],a=self.URL||self.webkitURL,l=o.uri||"",c=!1;if(o.bufferView!==void 0)l=n.getDependency("bufferView",o.bufferView).then(function(u){c=!0;let f=new Blob([u],{type:o.mimeType});return l=a.createObjectURL(f),l});else if(o.uri===void 0)throw new Error("THREE.GLTFLoader: Image "+e+" is missing URI and bufferView");let h=Promise.resolve(l).then(function(u){return new Promise(function(f,d){let g=f;t.isImageBitmapLoader===!0&&(g=function(_){let m=new Nt(_);m.needsUpdate=!0,f(m)}),t.load(Ci.resolveURL(u,r.path),g,void 0,d)})}).then(function(u){return c===!0&&a.revokeObjectURL(l),u.userData.mimeType=o.mimeType||Av(o.uri),u}).catch(function(u){throw console.error("THREE.GLTFLoader: Couldn't load texture",l),u});return this.sourceCache[e]=h,h}assignTexture(e,t,n,i){let r=this;return this.getDependency("texture",n.index).then(function(o){if(!o)return null;if(n.texCoord!==void 0&&n.texCoord>0&&(o=o.clone(),o.channel=n.texCoord),r.extensions[Ye.KHR_TEXTURE_TRANSFORM]){let a=n.extensions!==void 0?n.extensions[Ye.KHR_TEXTURE_TRANSFORM]:void 0;if(a){let l=r.associations.get(o);o=r.extensions[Ye.KHR_TEXTURE_TRANSFORM].extendTexture(o,a),r.associations.set(o,l)}}return i!==void 0&&(o.colorSpace=i),e[t]=o,o})}assignFinalMaterial(e){let t=e.geometry,n=e.material,i=t.attributes.tangent===void 0,r=t.attributes.color!==void 0,o=t.attributes.normal===void 0;if(e.isPoints){let a="PointsMaterial:"+n.uuid,l=this.cache.get(a);l||(l=new Ur,rn.prototype.copy.call(l,n),l.color.copy(n.color),l.map=n.map,l.sizeAttenuation=!1,this.cache.add(a,l)),n=l}else if(e.isLine){let a="LineBasicMaterial:"+n.uuid,l=this.cache.get(a);l||(l=new Nr,rn.prototype.copy.call(l,n),l.color.copy(n.color),l.map=n.map,this.cache.add(a,l)),n=l}if(i||r||o){let a="ClonedMaterial:"+n.uuid+":";i&&(a+="derivative-tangents:"),r&&(a+="vertex-colors:"),o&&(a+="flat-shading:");let l=this.cache.get(a);l||(l=n.clone(),r&&(l.vertexColors=!0),o&&(l.flatShading=!0),i&&(l.normalScale&&(l.normalScale.y*=-1),l.clearcoatNormalScale&&(l.clearcoatNormalScale.y*=-1)),this.cache.add(a,l),this.associations.set(l,this.associations.get(n))),n=l}e.material=n}getMaterialType(){return ri}loadMaterial(e){let t=this,n=this.json,i=this.extensions,r=n.materials[e],o,a={},l=r.extensions||{},c=[];if(l[Ye.KHR_MATERIALS_UNLIT]){let u=i[Ye.KHR_MATERIALS_UNLIT];o=u.getMaterialType(),c.push(u.extendParams(a,r,t))}else{let u=r.pbrMetallicRoughness||{};if(a.color=new fe(1,1,1),a.opacity=1,Array.isArray(u.baseColorFactor)){let f=u.baseColorFactor;a.color.setRGB(f[0],f[1],f[2],Dt),a.opacity=f[3]}u.baseColorTexture!==void 0&&c.push(t.assignTexture(a,"map",u.baseColorTexture,rt)),a.metalness=u.metallicFactor!==void 0?u.metallicFactor:1,a.roughness=u.roughnessFactor!==void 0?u.roughnessFactor:1,u.metallicRoughnessTexture!==void 0&&(c.push(t.assignTexture(a,"metalnessMap",u.metallicRoughnessTexture)),c.push(t.assignTexture(a,"roughnessMap",u.metallicRoughnessTexture))),o=this._invokeOne(function(f){return f.getMaterialType&&f.getMaterialType(e)}),c.push(Promise.all(this._invokeAll(function(f){return f.extendMaterialParams&&f.extendMaterialParams(e,a)})))}r.doubleSided===!0&&(a.side=Mt);let h=r.alphaMode||nh.OPAQUE;if(h===nh.BLEND?(a.transparent=!0,a.depthWrite=!1):(a.transparent=!1,h===nh.MASK&&(a.alphaTest=r.alphaCutoff!==void 0?r.alphaCutoff:.5)),r.normalTexture!==void 0&&o!==Ct&&(c.push(t.assignTexture(a,"normalMap",r.normalTexture)),a.normalScale=new ve(1,1),r.normalTexture.scale!==void 0)){let u=r.normalTexture.scale;a.normalScale.set(u,u)}if(r.occlusionTexture!==void 0&&o!==Ct&&(c.push(t.assignTexture(a,"aoMap",r.occlusionTexture)),r.occlusionTexture.strength!==void 0&&(a.aoMapIntensity=r.occlusionTexture.strength)),r.emissiveFactor!==void 0&&o!==Ct){let u=r.emissiveFactor;a.emissive=new fe().setRGB(u[0],u[1],u[2],Dt)}return r.emissiveTexture!==void 0&&o!==Ct&&c.push(t.assignTexture(a,"emissiveMap",r.emissiveTexture,rt)),Promise.all(c).then(function(){let u=new o(a);return r.name&&(u.name=r.name),Fi(u,r),t.associations.set(u,{materials:e}),r.extensions&&as(i,u,r),u})}createUniqueName(e){let t=st.sanitizeNodeName(e||"");return t in this.nodeNamesUsed?t+"_"+ ++this.nodeNamesUsed[t]:(this.nodeNamesUsed[t]=0,t)}loadGeometries(e){let t=this,n=this.extensions,i=this.primitiveCache;function r(a){return n[Ye.KHR_DRACO_MESH_COMPRESSION].decodePrimitive(a,t).then(function(l){return jd(l,a,t)})}let o=[];for(let a=0,l=e.length;a<l;a++){let c=e[a],h=Ev(c),u=i[h];if(u)o.push(u.promise);else{let f;c.extensions&&c.extensions[Ye.KHR_DRACO_MESH_COMPRESSION]?f=r(c):f=jd(new xt,c,t),i[h]={primitive:c,promise:f},o.push(f)}}return Promise.all(o)}loadMesh(e){let t=this,n=this.json,i=this.extensions,r=n.meshes[e],o=r.primitives,a=[];for(let l=0,c=o.length;l<c;l++){let h=o[l].material===void 0?Sv(this.cache):this.getDependency("material",o[l].material);a.push(h)}return a.push(t.loadGeometries(o)),Promise.all(a).then(function(l){let c=l.slice(0,l.length-1),h=l[l.length-1],u=[];for(let d=0,g=h.length;d<g;d++){let _=h[d],m=o[d],p,y=c[d];if(m.mode===An.TRIANGLES||m.mode===An.TRIANGLE_STRIP||m.mode===An.TRIANGLE_FAN||m.mode===void 0)p=r.isSkinnedMesh===!0?new $o(_,y):new Xe(_,y),p.isSkinnedMesh===!0&&p.normalizeSkinWeights(),m.mode===An.TRIANGLE_STRIP?p.geometry=eh(p.geometry,ha):m.mode===An.TRIANGLE_FAN&&(p.geometry=eh(p.geometry,Br));else if(m.mode===An.LINES)p=new jo(_,y);else if(m.mode===An.LINE_STRIP)p=new Ys(_,y);else if(m.mode===An.LINE_LOOP)p=new Jo(_,y);else if(m.mode===An.POINTS)p=new Ks(_,y);else throw new Error("THREE.GLTFLoader: Primitive mode unsupported: "+m.mode);Object.keys(p.geometry.morphAttributes).length>0&&wv(p,r),p.name=t.createUniqueName(r.name||"mesh_"+e),Fi(p,r),m.extensions&&as(i,p,m),t.assignFinalMaterial(p),u.push(p)}for(let d=0,g=u.length;d<g;d++)t.associations.set(u[d],{meshes:e,primitives:d});if(u.length===1)return r.extensions&&as(i,u[0],r),u[0];let f=new It;r.extensions&&as(i,f,r),t.associations.set(f,{meshes:e});for(let d=0,g=u.length;d<g;d++)f.add(u[d]);return f})}loadCamera(e){let t,n=this.json.cameras[e],i=n[n.type];if(!i){console.warn("THREE.GLTFLoader: Missing camera parameters.");return}return n.type==="perspective"?t=new Lt(Jf.radToDeg(i.yfov),i.aspectRatio||1,i.znear||1,i.zfar||2e6):n.type==="orthographic"&&(t=new bi(-i.xmag,i.xmag,i.ymag,-i.ymag,i.znear,i.zfar)),n.name&&(t.name=this.createUniqueName(n.name)),Fi(t,n),Promise.resolve(t)}loadSkin(e){let t=this.json.skins[e],n=[];for(let i=0,r=t.joints.length;i<r;i++)n.push(this._loadNodeShallow(t.joints[i]));return t.inverseBindMatrices!==void 0?n.push(this.getDependency("accessor",t.inverseBindMatrices)):n.push(null),Promise.all(n).then(function(i){let r=i.pop(),o=i,a=[],l=[];for(let c=0,h=o.length;c<h;c++){let u=o[c];if(u){a.push(u);let f=new Ue;r!==null&&f.fromArray(r.array,c*16),l.push(f)}else console.warn('THREE.GLTFLoader: Joint "%s" could not be found.',t.joints[c])}return new Zo(a,l)})}loadAnimation(e){let t=this.json,n=this,i=t.animations[e],r=i.name?i.name:"animation_"+e,o=[],a=[],l=[],c=[],h=[];for(let u=0,f=i.channels.length;u<f;u++){let d=i.channels[u],g=i.samplers[d.sampler],_=d.target,m=_.node,p=i.parameters!==void 0?i.parameters[g.input]:g.input,y=i.parameters!==void 0?i.parameters[g.output]:g.output;_.node!==void 0&&(o.push(this.getDependency("node",m)),a.push(this.getDependency("accessor",p)),l.push(this.getDependency("accessor",y)),c.push(g),h.push(_))}return Promise.all([Promise.all(o),Promise.all(a),Promise.all(l),Promise.all(c),Promise.all(h)]).then(function(u){let f=u[0],d=u[1],g=u[2],_=u[3],m=u[4],p=[];for(let y=0,x=f.length;y<x;y++){let M=f[y],E=d[y],T=g[y],R=_[y],I=m[y];if(M===void 0)continue;M.updateMatrix&&M.updateMatrix();let v=n._createAnimationTracks(M,E,T,R,I);if(v)for(let S=0;S<v.length;S++)p.push(v[S])}return new Ri(r,void 0,p)})}createNodeMesh(e){let t=this.json,n=this,i=t.nodes[e];return i.mesh===void 0?null:n.getDependency("mesh",i.mesh).then(function(r){let o=n._getNodeRef(n.meshCache,i.mesh,r);return i.weights!==void 0&&o.traverse(function(a){if(a.isMesh)for(let l=0,c=i.weights.length;l<c;l++)a.morphTargetInfluences[l]=i.weights[l]}),o})}loadNode(e){let t=this.json,n=this,i=t.nodes[e],r=n._loadNodeShallow(e),o=[],a=i.children||[];for(let c=0,h=a.length;c<h;c++)o.push(n.getDependency("node",a[c]));let l=i.skin===void 0?Promise.resolve(null):n.getDependency("skin",i.skin);return Promise.all([r,Promise.all(o),l]).then(function(c){let h=c[0],u=c[1],f=c[2];f!==null&&h.traverse(function(d){d.isSkinnedMesh&&d.bind(f,Rv)});for(let d=0,g=u.length;d<g;d++)h.add(u[d]);return h})}_loadNodeShallow(e){let t=this.json,n=this.extensions,i=this;if(this.nodeCache[e]!==void 0)return this.nodeCache[e];let r=t.nodes[e],o=r.name?i.createUniqueName(r.name):"",a=[],l=i._invokeOne(function(c){return c.createNodeMesh&&c.createNodeMesh(e)});return l&&a.push(l),r.camera!==void 0&&a.push(i.getDependency("camera",r.camera).then(function(c){return i._getNodeRef(i.cameraCache,r.camera,c)})),i._invokeAll(function(c){return c.createNodeAttachment&&c.createNodeAttachment(e)}).forEach(function(c){a.push(c)}),this.nodeCache[e]=Promise.all(a).then(function(c){let h;if(r.isBone===!0?h=new Dr:c.length>1?h=new It:c.length===1?h=c[0]:h=new pt,h!==c[0])for(let u=0,f=c.length;u<f;u++)h.add(c[u]);if(r.name&&(h.userData.name=r.name,h.name=o),Fi(h,r),r.extensions&&as(n,h,r),r.matrix!==void 0){let u=new Ue;u.fromArray(r.matrix),h.applyMatrix4(u)}else r.translation!==void 0&&h.position.fromArray(r.translation),r.rotation!==void 0&&h.quaternion.fromArray(r.rotation),r.scale!==void 0&&h.scale.fromArray(r.scale);return i.associations.has(h)||i.associations.set(h,{}),i.associations.get(h).nodes=e,h}),this.nodeCache[e]}loadScene(e){let t=this.extensions,n=this.json.scenes[e],i=this,r=new It;n.name&&(r.name=i.createUniqueName(n.name)),Fi(r,n),n.extensions&&as(t,r,n);let o=n.nodes||[],a=[];for(let l=0,c=o.length;l<c;l++)a.push(i.getDependency("node",o[l]));return Promise.all(a).then(function(l){for(let h=0,u=l.length;h<u;h++)r.add(l[h]);let c=h=>{let u=new Map;for(let[f,d]of i.associations)(f instanceof rn||f instanceof Nt)&&u.set(f,d);return h.traverse(f=>{let d=i.associations.get(f);d!=null&&u.set(f,d)}),u};return i.associations=c(r),r})}_createAnimationTracks(e,t,n,i,r){let o=[],a=e.name?e.name:e.uuid,l=[];Oi[r.path]===Oi.weights?e.traverse(function(f){f.morphTargetInfluences&&l.push(f.name?f.name:f.uuid)}):l.push(a);let c;switch(Oi[r.path]){case Oi.weights:c=oi;break;case Oi.rotation:c=Vn;break;case Oi.position:case Oi.scale:c=Nn;break;default:switch(n.itemSize){case 1:c=oi;break;case 2:case 3:default:c=Nn;break}break}let h=i.interpolation!==void 0?bv[i.interpolation]:es,u=this._getArrayFromAccessor(n);for(let f=0,d=l.length;f<d;f++){let g=new c(l[f]+"."+Oi[r.path],t.array,u,h);i.interpolation==="CUBICSPLINE"&&this._createCubicSplineTrackInterpolant(g),o.push(g)}return o}_getArrayFromAccessor(e){let t=e.array;if(e.normalized){let n=Ah(t.constructor),i=new Float32Array(t.length);for(let r=0,o=t.length;r<o;r++)i[r]=t[r]*n;t=i}return t}_createCubicSplineTrackInterpolant(e){e.createInterpolant=function(n){let i=this instanceof Vn?wh:Da;return new i(this.times,this.values,this.getValueSize()/3,n)},e.createInterpolant.isInterpolantFactoryMethodGLTFCubicSpline=!0}};function Cv(s,e,t){let n=e.attributes,i=new bn;if(n.POSITION!==void 0){let a=t.json.accessors[n.POSITION],l=a.min,c=a.max;if(l!==void 0&&c!==void 0){if(i.set(new C(l[0],l[1],l[2]),new C(c[0],c[1],c[2])),a.normalized){let h=Ah(or[a.componentType]);i.min.multiplyScalar(h),i.max.multiplyScalar(h)}}else{console.warn("THREE.GLTFLoader: Missing min/max properties for accessor POSITION.");return}}else return;let r=e.targets;if(r!==void 0){let a=new C,l=new C;for(let c=0,h=r.length;c<h;c++){let u=r[c];if(u.POSITION!==void 0){let f=t.json.accessors[u.POSITION],d=f.min,g=f.max;if(d!==void 0&&g!==void 0){if(l.setX(Math.max(Math.abs(d[0]),Math.abs(g[0]))),l.setY(Math.max(Math.abs(d[1]),Math.abs(g[1]))),l.setZ(Math.max(Math.abs(d[2]),Math.abs(g[2]))),f.normalized){let _=Ah(or[f.componentType]);l.multiplyScalar(_)}a.max(l)}else console.warn("THREE.GLTFLoader: Missing min/max properties for accessor POSITION.")}}i.expandByVector(a)}s.boundingBox=i;let o=new sn;i.getCenter(o.center),o.radius=i.min.distanceTo(i.max)/2,s.boundingSphere=o}function jd(s,e,t){let n=e.attributes,i=[];function r(o,a){return t.getDependency("accessor",o).then(function(l){s.setAttribute(a,l)})}for(let o in n){let a=Eh[o]||o.toLowerCase();a in s.attributes||i.push(r(n[o],a))}if(e.indices!==void 0&&!s.index){let o=t.getDependency("accessor",e.indices).then(function(a){s.setIndex(a)});i.push(o)}return Ze.workingColorSpace!==Dt&&"COLOR_0"in n&&console.warn(`THREE.GLTFLoader: Converting vertex colors from "srgb-linear" to "${Ze.workingColorSpace}" not supported.`),Fi(s,e),Cv(s,e,t),Promise.all(i).then(function(){return e.targets!==void 0?Tv(s,e.targets,t):s})}typeof TextDecoder=="undefined"&&(Pi.TextDecoder=class{decode(s){let e=s instanceof Uint8Array?s:new Uint8Array(s),t="",n=0;for(;n<e.length;){let i=e[n++],r=i;i>=240?r=(i&7)<<18|(e[n++]&63)<<12|(e[n++]&63)<<6|e[n++]&63:i>=224?r=(i&15)<<12|(e[n++]&63)<<6|e[n++]&63:i>=192&&(r=(i&31)<<6|e[n++]&63),r>65535?(r-=65536,t+=String.fromCharCode(55296+(r>>10),56320+(r&1023))):t+=String.fromCharCode(r)}return t}});function Pv(s){return new Promise((e,t)=>{ue.getFileSystemManager().readFile({filePath:s,success:n=>e(n.data),fail:n=>t(new Error(`\u8BFB\u53D6 ${s} \u5931\u8D25: ${n&&n.errMsg||n}`))})})}function Ch(s){return new Promise((e,t)=>{let n=ue.createImage();n.onload=()=>{let i=new Nt(n);i.colorSpace=bt,i.flipY=!1,i.generateMipmaps=!0,i.minFilter=zn,i.magFilter=dt,i.needsUpdate=!0,e(i)},n.onerror=()=>t(new Error(`\u52A0\u8F7D\u56FE\u7247 ${s} \u5931\u8D25`)),n.src=s})}function Ph(s){return Pv(s).then(e=>new Promise((t,n)=>{new Ia().parse(e,"",t,i=>n(new Error(`\u89E3\u6790 ${s} \u5931\u8D25: ${i&&i.message||i}`)))}))}var Na="assets/runners/",Ua=0;function Lv(s){if(Ua!==s){if(Ua)throw new Error(`\u4EBA\u7269\u9AA8\u9ABC\u6570\u4E0D\u4E00\u81F4\uFF1A${Ua} / ${s}`);Ua=s,Ie.skinning_pars_vertex=`
#ifdef USE_SKINNING
	uniform mat4 bindMatrix;
	uniform mat4 bindMatrixInverse;
	uniform vec4 boneRows[ ${s*3} ];
	mat4 getBoneMatrix( const in float i ) {
		int j = int( i ) * 3;
		vec4 r0 = boneRows[ j ];
		vec4 r1 = boneRows[ j + 1 ];
		vec4 r2 = boneRows[ j + 2 ];
		return mat4( r0.x, r1.x, r2.x, 0.0, r0.y, r1.y, r2.y, 0.0, r0.z, r1.z, r2.z, 0.0, r0.w, r1.w, r2.w, 1.0 );
	}
#endif`}}function Iv(s){if(s.boneRows)return;let e=s.bones.length,t=s.boneRows=new Float32Array(e*12),n=s.update;s.update=function(){n.call(this);let i=this.boneMatrices;for(let r=0;r<e;r++){let o=r*16,a=r*12;for(let l=0;l<3;l++)t[a+l*4]=i[o+l],t[a+l*4+1]=i[o+4+l],t[a+l*4+2]=i[o+8+l],t[a+l*4+3]=i[o+12+l]}}}function sp(s){s.capabilities.floatVertexTextures=!0}function Qd(s,e){Iv(e);let t=s.onBeforeCompile,n=Object.prototype.hasOwnProperty.call(s,"customProgramCacheKey")?s.customProgramCacheKey:null;return s.onBeforeCompile=(i,r)=>{t&&t(i,r),i.uniforms.boneRows={value:e.boneRows}},s.customProgramCacheKey=()=>(n?n.call(s):"")+"|bones",s}function rp(s){let e=t=>{let n=t.split("=").pop();return Promise.all([Ph(Na+n+".glb"),Ch(Na+n+"_body.jpg"),Ch(Na+n+"_extras.jpg")]).then(([i,r,o])=>({gltf:i,body:r,extras:o}))};return Promise.all([Ph(Na+"anims.glb"),...s.map(e)]).then(([t,...n])=>{let i=t.scene.userData,r={clips:{},pelvisRest:i.pelvisRest,contacts:i.contacts||{jog:0,sprint:0},models:{}};for(let o of t.animations)r.clips[o.name]=o;return s.forEach((o,a)=>r.models[o.split("=")[0]]=n[a]),r})}function Dv(s,e){let t=s.tracks.map(n=>{if(n.name!=="pelvis.position")return n;let i=new Float32Array(n.values.length);for(let r=0;r<i.length;r++)i[r]=n.values[r]*e;return new Nn(n.name,n.times,i)});return new Ri(s.name,s.duration,t)}var Nv=["idle","crouch","jog","sprint","slide_loop","cheer"],ep=.7,Uv=.54,tp=15,Ov=1.7,Fv=.14,Bv=.1,np=.26,ip=.2,kv=.12,zv=.14,Hv=.2,Vv=.42,Gv=2.2,Oa=s=>s<0?0:s>1?1:s;function Wv(s,e){let t=new $s({map:s,side:e});return t.onBeforeCompile=n=>{n.fragmentShader=n.fragmentShader.replace("#include <opaque_fragment>",`
      float key = dot(normal, directionalLights[0].direction);
      vec3 value = mix(vec3(0.55, 0.52, 0.68), vec3(1.04), step(-0.1, key));
      value += vec3(0.52, 0.38, 0.21) * step(0.52, key);
      vec3 cloth = floor(diffuseColor.rgb * 14.0 + 0.5) / 14.0;
      gl_FragColor = vec4(cloth * value + vec3(0.008, 0.009, 0.023), 0.0);
    `)},En(t)}var Fa=class{constructor(e,t,n={}){let i=e.models[t];if(!i)throw new Error(`\u6CA1\u6709\u540D\u4E3A ${t} \u7684\u4EBA\u7269\u6A21\u578B`);this.name=t,this.root=new It,this.tilt=new It,this.root.add(this.tilt),this.model=i.gltf.scene,this.model.rotation.y=Math.PI,this.model.position.y=.014,this.tilt.add(this.model),this.meshes=[],this.model.traverse(a=>{if(!a.isSkinnedMesh)return;Lv(a.skeleton.bones.length);let l=a.name==="body";a.material=Qd(Wv(l?i.body:i.extras,l?Mn:Mt),a.skeleton),a.customDepthMaterial=Qd(new Lr({depthPacking:wc}),a.skeleton),a.castShadow=!0,a.receiveShadow=!1,a.boundingSphere=new sn(new C(0,.9,0),2.3),this.meshes.push(a)});let o=(i.gltf.scene.userData.pelvisRest||e.pelvisRest)[2]/e.pelvisRest[2];this.mixer=new la(this.model),this.actions={},this.weights={};for(let a in e.clips){let l=this.mixer.clipAction(Dv(e.clips[a],o)),c=Nv.indexOf(a)>=0;l.setLoop(c?Sc:bc,1/0),l.clampWhenFinished=!c,l.setEffectiveWeight(0),l.play(),this.actions[a]=l,this.weights[a]=0}this.blend={};for(let a in this.actions)a!=="hit"&&a!=="jump_land"&&(this.blend[a]=0);this.contacts=e.contacts,this.phase=n.phase||0,this.footDown=!1,this.roll=0,this.reset()}reset(){for(let e in this.blend)this.blend[e]=0;this.blend.idle=1,this.hitT=0,this.landT=0,this.cheerT=0,this._air=!1,this._slide=!1,this._exiting=!1,this._down=!1,this._wasSliding=!1,this._wasAir=!1,this._half=Math.floor(this.phase*2),this.animate(0,{mode:"stand",speed:0})}addNameTag(e,t){let n=En(new Si({map:e,transparent:!0,depthWrite:!1,fog:!1,sizeAttenuation:!1,toneMapped:!1})),i=new Ti(n),r=.04;i.scale.set(r*t,r,1),i.position.y=2.08,i.renderOrder=5,this.root.add(i),this.tag=i}setShadow(e){for(let t of this.meshes)t.castShadow=e}_play(e,t=0){let n=this.actions[e];n.reset(),n.time=t,n.play()}animate(e,t){let n=t.speed||0,i=this.actions,r=this.weights,o={};for(let E in r)o[E]=0;let a=!!t.airborne,l=!!t.sliding&&!a,c=t.mode==="collapse";a&&!this._air&&this._play("jump_start",Fv),!a&&this._air&&!l&&(this._play("jump_land",Bv),this.landT=np),l&&!this._slide&&(this._play("slide_start",ip),this._exiting=!1),l&&!this._exiting&&t.slideLeft!==void 0&&t.slideLeft<=Hv&&(this._play("slide_exit",zv),this._exiting=!0),c&&!this._down&&this._play("collapse"),t.mode==="cheer"?(this.cheerT===0&&n<2.2&&this._play("yes"),n<2.2&&(this.cheerT+=e)):this.cheerT=0,this._air=a,this._slide=l,this._down=c;let h=Oa((n-9)/(tp-9)),u=10;if(l)u=22,this._exiting?o.slide_exit=1:i.slide_start.time<ip+kv?o.slide_start=1:o.slide_loop=1;else if(a)u=18,o.jump_start=1;else if(c)u=6,o.collapse=1;else if(t.mode==="ready")u=5,o.crouch=1;else if(t.mode==="cheer"&&n<2.2)u=5,this.cheerT<Gv?o.yes=1:o.cheer=1;else if(t.mode==="stand"||n<.6)u=6,o.idle=1;else{let E=Oa(n/3.5);o.idle=1-E,o.jog=E*(1-h),o.sprint=E*h,(this._wasSliding||this._wasAir)&&(u=14)}this._wasSliding=l,this._wasAir=a,this.hitT=Math.max(0,this.hitT-e),this.landT=l||a?0:Math.max(0,this.landT-e);let f=Oa(this.hitT/.16)*.85,d=Oa(this.landT/(np*.6))*.6,g=this.blend,_=e>0?Math.min(1,e*u):1,m=0;for(let E in g)g[E]+=(o[E]-g[E])*_,g[E]<.002&&(g[E]=0),m+=g[E];let p=(1-f)*(1-d)/(m||1);for(let E in g)r[E]=g[E]*p;r.hit=f,r.jump_land=d*(1-f);for(let E in r)i[E].setEffectiveWeight(r[E]);let y=r.jog+r.sprint>.02,x=Math.min(Ov,Math.max(1,n/tp));y&&(this.phase=(this.phase+e*x/(ep+(Uv-ep)*h))%1);for(let E of["jog","sprint"]){let T=i[E];T.timeScale=0,T.time=(this.phase+this.contacts[E])%1*T.getClip().duration}let M=Math.floor(this.phase*2);this.footDown=y&&M!==this._half&&n>1&&!a&&!l,this._half=M,this.mixer.update(e),this.roll+=((t.lean||0)-this.roll)*Math.min(1,e*10),this.tilt.rotation.z=-this.roll}hit(){this.hitT=Vv,this._play("hit")}};var Xv={A:[14,17,17,31,17,17,17],B:[30,17,17,30,17,17,30],C:[15,16,16,16,16,16,15],D:[30,17,17,17,17,17,30],E:[31,16,16,30,16,16,31],F:[31,16,16,30,16,16,16],G:[15,16,16,23,17,17,15],H:[17,17,17,31,17,17,17],I:[31,4,4,4,4,4,31],J:[7,2,2,2,2,18,12],K:[17,18,20,24,20,18,17],L:[16,16,16,16,16,16,31],M:[17,27,21,21,17,17,17],N:[17,25,25,21,19,19,17],O:[14,17,17,17,17,17,14],P:[30,17,17,30,16,16,16],Q:[14,17,17,17,21,18,13],R:[30,17,17,30,20,18,17],S:[15,16,16,14,1,1,30],T:[31,4,4,4,4,4,4],U:[17,17,17,17,17,17,14],V:[17,17,17,17,17,10,4],W:[17,17,17,21,21,21,10],X:[17,17,10,4,10,17,17],Y:[17,17,10,4,4,4,4],Z:[31,1,2,4,8,16,31],0:[14,17,17,17,17,17,14],1:[4,12,4,4,4,4,14],2:[30,1,1,14,16,16,31],3:[30,1,1,14,1,1,30],4:[2,6,10,18,31,2,2],5:[31,16,16,30,1,1,30],6:[14,16,16,30,17,17,14],7:[31,1,2,4,8,8,8],8:[14,17,17,14,17,17,14],9:[14,17,17,15,1,1,14],":":[0,1,1,0,1,1,0],".":[0,0,0,0,0,1,1]};function ls(s,e,t){let n=0;for(let i of s){let r=Xv[i],o=i===":"||i==="."?1:i===" "?3:5;if(r&&t)for(let a=0;a<7;a++)for(let l=0;l<o;l++)r[a]&1<<o-1-l&&t(n+l,a);n+=o+e}return n-e}var Zt=2367553,un=16775644;function op(s){let e=new ln(28,28);if(s==="water")e.rect(9,1,10,7,Zt),e.rect(10,2,8,3,3435500),e.rect(11,2,3,2,8255231),e.rect(7,7,14,19,Zt),e.rect(6,9,16,15,Zt),e.rect(9,8,10,16,1997823),e.rect(8,9,10,14,3792127),e.rect(8,14,12,6,un),e.rect(10,8,5,2,un),e.rect(9,10,2,3,un),e.rect(10,21,5,1,un),e.rect(13,15,2,4,1664745),e.rect(12,17,4,2,1664745);else if(s==="gel"){e.rect(10,1,8,6,Zt),e.rect(11,2,6,3,un),e.rect(7,6,14,21,Zt),e.rect(5,9,18,17,Zt),e.rect(7,10,14,14,15554336),e.rect(9,8,10,14,16751126),e.rect(7,10,2,12,16768338),e.rect(7,23,14,1,un);for(let n=0;n<11;n++)e.rect(14-Math.floor(n/2)+(n>4?2:0),10+n,4,1,16777150)}else for(let n of[1,-1])for(let i=0;i<24;i++){let r=14+n*(8-i*.7),o=i<7||i===20?3:2;e.rect(r-o,i+2,o*2+1,1,Zt),e.rect(r-o+1,i+2,o*2-1,1,i<8?8518451:un),e.dot(r+1,i+2,2730366)}let t=e.data.slice();for(let n=0;n<e.h;n++)for(let i=0;i<e.w;i++){let r=4*(e.w*n+i)+3;!t[r]&&(t[r-4]||t[r+4]||t[r-e.w*4]||t[r+e.w*4])&&e.dot(i,n,un)}return e.texture()}function qv(s){let e=new ln(84,192),t=Ht(165),n=[3481398,5514807,8796469,12014383,15438151,16762984];for(let i=0;i<64;i++){let r=i/64*Math.PI*2,o=Math.round(2.6+Math.sin(r)*1.9);e.rect(i,0,1,e.h,n[o]);for(let a=0;a<11;a++)e.rect(i,t()*e.h,1,1+t()*10,n[o-1])}for(let i of[6,52,70,116,134,180])e.rect(0,i-1,64,8,Zt),e.rect(0,i,64,6,s?1816809:16749850),e.rect(0,i,64,2,un);e.rect(64,0,20,20,Zt);for(let[i,r]of[[9,5448757],[8,16760681],[6,13526322],[5,16759915],[2,11819059]])e.oval(74,10,i,i,r);e.rect(64,20,20,18,Zt),e.rect(65,21,18,16,s?1277663:16147989),e.rect(65,21,18,2,s?4058623:16764738);for(let i=3;i<17;i++){let r=Math.floor(Math.abs(i-9.5)*.8);e.rect(64+i,s?30-r:24+r,1,4,un)}return e.texture()}function Lh(s){let e=s?.27:.3,t=qv(s),n=En(new Ct({map:t,side:Mt})),i=[];function r(o,a,l,c,h,u){let f=(l+.5+o.getX(a)*(h-1))/t.image.width,d=(c+.5+(1-o.getY(a))*(u-1))/t.image.height;o.setXY(a,f,1-d)}for(let o of s?[3]:[1,2,3]){let a=s?10.5:o===3?7.4:1.7*o+.25,l=10,c=new is(e,e,a,l),h=c.attributes.uv;for(let d=0;d<h.count;d++)d<2*(l+1)?r(h,d,0,0,64,64*o):r(h,d,64,0,20,20);c.rotateZ(Math.PI/2);let u=[c];for(let d=0;d<o;d++){let g=new gn(.74,.61);g.translate((d-(o-1)/2)*1.7,s?-.09:.04,e+.01);for(let _=0;_<g.attributes.uv.count;_++)r(g.attributes.uv,_,64,20,20,18);u.push(g)}let f=new Xe(Yd(u),n);f.castShadow=!0,i[o]=f}return i}function ap(s){let e=new ln(184,128),t=s==="FINISH",n=t?15545168:16737054,i=t?11611216:13186852,r=16760377;for(let a of[0,1]){let l=(c,h,u,f,d)=>e.rect(a?e.w-c-u:c,h,u,f,d);for(let c=6;c<120;c++){let h=6+Math.max(0,7-Math.floor((c-6)/4))*4;l(h,c,24,1,Zt),l(h+2,c,20,1,i),l(h+3,c,15,1,n),l(h+4,c,3,1,r),c>36&&c<108&&((c<56||c>90)&&l(8,c,20,1,un),c>=56&&c<90&&Math.floor((c-56)%12/2)<4&&l(11,c,13,1,r))}l(3,109,30,17,Zt),l(5,111,26,5,6381700),l(5,116,26,6,3947361),l(7,109,5,5,un)}e.rect(24,9,136,20,Zt),e.rect(24,11,136,15,n),e.rect(24,10,136,3,r),e.rect(37,3,110,33,Zt),e.rect(40,1,104,37,Zt),e.rect(40,4,104,29,i),e.rect(40,4,104,26,n),e.rect(40,4,104,3,r),e.rect(43,7,98,22,Zt);for(let a=0;a<5;a++)for(let l=0;l<3;l++)if(!((l+a)%2))for(let c of[45,127])e.rect(c+l*4,8+a*4,4,4,un);let o=ls(s,1);return ls(s,1,(a,l)=>e.rect(92-o+2*a,11+l*2,2,2,l<5?un:r)),e.texture()}var Dh=0,ft=1,Ft=2,ui=3,Yv={rock1:s=>{let e=[0,0,0];return e[Math.floor(s()*3)]=ft,e},rock2:s=>{let e=[ft,ft,ft];return e[Math.floor(s()*3)]=Dh,e},log:()=>[Ft,Ft,Ft],over:()=>[ui,ui,ui],rockLog:s=>{let e=[ft,ft,ft];return e[Math.floor(s()*3)]=Ft,e},logRock:s=>{let e=[Ft,Ft,Ft];return e[Math.floor(s()*3)]=ft,e},logHalf:s=>{let e=[Ft,Ft,Ft];return e[s()<.5?0:2]=Dh,e}},Kv=[{rock1:36,log:22,over:20,rock2:14,logHalf:8},{rock1:23,rock2:24,log:19,over:20,rockLog:7,logHalf:7},{rock1:14,rock2:27,log:17,over:20,rockLog:11,logRock:5,logHalf:6},{rock1:10,rock2:27,log:15,over:18,rockLog:13,logRock:11,logHalf:6},{rock1:8,rock2:27,log:15,over:18,rockLog:14,logRock:12,logHalf:6},{rock1:8,rock2:25,log:15,over:20,rockLog:14,logRock:12,logHalf:6}],$v=[.05,.1,.14,.17,.2,.22],lp=["log","over","logHalf","rock1"];function Zv(s,e,t,n){let i=Kv[s],r=0;for(let o in i)r+=i[o];for(let o=0;o<6;o++){let a=e()*r;for(let l in i)if(a-=i[l],a<=0){if(l===t&&l===n)break;return l}}return"rock1"}function hp(s,e={}){let t=Ht(s),n=[],i=[],r=e.tutorial?["rock1c","log","over","rock2"]:[],o=e.tutorial?78:58+t()*30,a=0,l="",c="",h=0,u="",f=1,d=Math.floor(t()*3),g=3,_=0,m=0,p=0,y=(T,R,I,v,S=0)=>i.push({s:T,lane:R,y:I,type:v,group:S,taken:!1,visual:null}),x=()=>Math.floor(t()*3)-1,M=()=>{let T;if(g>=3)T="water";else if(_>=2)T="gel";else{let R=t();T=R<.36?"water":R<.92?"gel":"pole"}return g=T==="water"?0:g+1,_=T==="gel"?0:_+1,T};for(;o<1945;){for(;p<_n.length&&o>_n[p]-Qe[Di(_n[p])].speed*1.7;){let W=_n[p++],X=Qe[Di(W)].speed;o<W+X*1.5&&(o=W+X*(1.5+t()*.6),h=0)}if(o>=1945)break;let T=Di(o),R=Qe[T],I=a<r.length,v=h>0,S;if(I)S=r[a];else if(v&&u==="slalom")S=t()<.45?"rock1":"rock2";else if(v)do S=lp[Math.floor(t()*lp.length)];while(S===l);else S=Zv(T,t,l,c);let N;S==="rock1c"?(N=[0,ft,0],S="rock1"):v&&S==="rock2"?(f=Math.max(0,Math.min(2,f+Math.floor(t()*3)-1)),N=[ft,ft,ft],N[f]=Dh):N=Yv[S](t);let V=[];N.forEach((W,X)=>W!==ft&&V.push(X)),V.length===1&&(f=V[0]),c=l,l=S;let ee=I?0:v?.8:2.2,L=N.map(W=>W===ft?(t()-.5)*ee:0);n.push({s:o,cells:N,off:L,kind:S,index:a,seed:Math.floor(t()*1e9),passed:!1,hit:!1,visual:null});let U=R.gap*R.speed,G,q=!1;if(I)G=U*1.3*(.94+t()*.22);else if(h>0?h--:t()<$v[T]&&(h=2+(t()<.35?1:0),u=t()<.6?"slalom":"mixed"),h>0){let W=u==="slalom"?Math.max(.74,R.gap*.56):Math.max(1.02,R.gap*.68);G=R.speed*W*(1+t()*.1)}else t()<(v?.4:.05)?(q=!0,G=U*(1.7+t()*.6)):G=U*(.8+t()*.52);if(d++,q){let W=x(),X=2+(t()<.4?1:0);for(let Y=0;Y<X;Y++)y(o+G*(.3+.42*Y/(X-1)),W,.95,M()),W=W===0?t()<.5?-1:1:0;d=0}else if(!I&&h===0&&(d>=4&&t()<.5||d>=6)){let W=M(),X=[],Y=[];N.forEach((ie,H)=>{ie===Ft?X.push(H):ie===ft&&(H>0&&N[H-1]!==ft||H<2&&N[H+1]!==ft)&&Y.push(H)});let j=t();if(W!=="pole"&&X.length&&j<.4)y(o,X[Math.floor(t()*X.length)]-1,1.85,W);else if(W==="water"&&Y.length&&j<.52){let ie=Y[Math.floor(t()*Y.length)];y(o+L[ie]+R.speed*.46,ie-1,.95,W)}else if(W!=="pole"&&j>.85){m++;let ie=x(),H=ie===0?t()<.5?-1:1:t()<.5?0:-ie;y(o+G*.5,ie,.95,"water",m),y(o+G*.5,H,.95,"gel",m)}else y(o+G*.5,x(),.95,W);d=0}o+=G,a++}let E=i.filter(T=>!_n.some(R=>Math.abs(T.s-R)<9));for(let T of _n){m++;let R=["water","gel","pole"];for(let I=-1;I<=1;I++){let v=R.splice(Math.floor(t()*R.length),1)[0];E.push({s:T,lane:I,y:.95,type:v,group:m,aid:!0,taken:!1,visual:null})}}return E.sort((T,R)=>T.s-R.s),{rows:n,items:E}}function lr(s,e,t=null){let n=e+1,i=n,r=99;for(let a=0;a<3;a++){if(s.cells[a]===ft)continue;let l=Math.abs(a-n)+(s.cells[a]?.4:0)+(t!==null&&a===t+1?1.5:0);l<r&&(r=l,i=a)}let o=s.cells[i];return{lane:i-1,action:o===Ft?"jump":o===ui?"slide":null}}var cp={gel:{glow:16755480,size:1.7},water:{glow:4376575,size:1.8},pole:{glow:8847226,size:1.9}},Ih=null;function Nh(s,e,t=.55){Ih||(Ih=jv());let n=new Ti(new Si({map:Ih,color:s,transparent:!0,opacity:t,depthWrite:!1,blending:Ro,fog:!1}));return n.scale.set(e,e,1),n}function jv(){let e=new Uint8Array(4096);for(let n=0;n<32;n++)for(let i=0;i<32;i++){let r=(i+.5)/32-.5,o=(n+.5)/32-.5,a=Math.sqrt(r*r+o*o)*2,l=a<.4?.42:a<.6?.21:a<.73?.105:0,c=(n*32+i)*4;e[c]=e[c+1]=e[c+2]=255,e[c+3]=Math.round(255*l)}let t=new si(e,32,32,cn);return t.magFilter=Je,t.minFilter=Je,t.needsUpdate=!0,t}var ar=class{constructor(e){this.factory=e,this.free=[]}get(){let e=this.free.pop()||this.factory();return e.visible=!0,e}put(e){e.visible=!1,this.free.push(e)}},ka=class{constructor(e){this.scene=e,this.group=new It,e.add(this.group);let t=new Ct({vertexColors:!0}),n=[sr(21,2),sr(34,2),sr(55,2)],i=Lh(!1),r=Lh(!0)[3],o=l=>(l.castShadow=!0,l.receiveShadow=!0,l),a=0;this.rockPool=new ar(()=>{let l=o(new Xe(n[a++%n.length],t));return this.group.add(l),l}),this.logPools=i.map(l=>new ar(()=>{let c=l.clone();return this.group.add(c),c})),this.overPool=new ar(()=>{let l=new It,c=r.clone();l.add(c);let h=o(new Xe(n[0],t));h.position.set(-4.7,-.9,0),h.scale.set(1,1.5,1.1);let u=o(new Xe(n[1],t));return u.position.set(4.8,-.75,.1),u.scale.set(1.2,1.9,1.2),u.rotation.y=2,l.add(h,u),this.group.add(l),l}),this.itemPools={};for(let l in cp){let c=cp[l],h=En(new Si({map:op(l),alphaTest:.5,transparent:!1})),u=Nh(c.glow,1).material;this.itemPools[l]=new ar(()=>{let f=new It,d=new Ti(h);d.scale.set(.89,.89,1);let g=new Ti(u);return g.scale.set(c.size,c.size,1),f.add(d,g),this.group.add(f),f})}this.course=null,this.firstRow=0,this.nextRow=0,this.firstItem=0,this.nextItem=0}reset(e){if(this.course){for(let t of this.course.rows)this.releaseRow(t);for(let t of this.course.items)this._releaseItem(t)}this.course=e,this.firstRow=this.nextRow=0,this.firstItem=this.nextItem=0}releaseRow(e){if(e.visual){for(let t of e.visual)t.pool.put(t.obj);e.visual=null}}_releaseItem(e){e.visual&&(this.itemPools[e.type].put(e.visual),e.visual=null)}_spawnRow(e){let t=Ht(e.seed),n=[],i=e.s,r=tr(i),o=mt(i),a=at(i),l=e.cells;if(l[0]===ui){let h=this.overPool.get(),u=t()<.5;h.position.set(a,o+1.52,-i),h.rotation.set(0,r,u?.035:-.035),n.push({obj:h,pool:this.overPool})}let c=0;for(;c<3;){if(l[c]!==Ft){c++;continue}let h=c;for(;h+1<3&&l[h+1]===Ft;)h++;let u=h-c+1,f=((c+h)/2-1)*1.7,d=this.logPools[u].get(),g=.92+t()*.2;d.scale.set(1,g,g),d.position.set(a+f,o+.27*g,-i),d.rotation.set(0,r+(t()-.5)*(u===3?.14:.04),0),n.push({obj:d,pool:this.logPools[u]}),c=h+1}for(let h=0;h<3;h++){if(l[h]!==ft)continue;let u=this.rockPool.get(),f=.76+t()*.1,d=1.05+t()*.4,g=i+e.off[h];u.scale.set(f,d,f*(.9+t()*.2)),u.position.set(at(g)+(h-1)*1.7+(t()-.5)*.12,mt(g)+d*.36,-g+(t()-.5)*.2),u.rotation.set(0,t()*6.28,0),n.push({obj:u,pool:this.rockPool})}e.visual=n}_spawnItem(e){let t=this.itemPools[e.type].get();t.position.set(at(e.s)+e.lane*1.7,mt(e.s)+e.y,-e.s),e.visual=t}takeItem(e){e.taken=!0,this._releaseItem(e)}update(e,t){if(!this.course)return;let{rows:n,items:i}=this.course,r=e+240,o=e-14;for(;this.nextRow<n.length&&n[this.nextRow].s<r;){let a=n[this.nextRow++];a.smashed||this._spawnRow(a)}for(;this.firstRow<this.nextRow&&n[this.firstRow].s<o;)this.releaseRow(n[this.firstRow++]);for(;this.nextItem<i.length&&i[this.nextItem].s<r;){let a=i[this.nextItem++];a.taken||this._spawnItem(a)}for(;this.firstItem<this.nextItem&&i[this.firstItem].s<o;)this._releaseItem(i[this.firstItem++]);for(let a=this.firstItem;a<this.nextItem;a++){let l=i[a];l.visual&&(l.visual.position.y=mt(l.s)+l.y+Math.sin(t*3+a*1.7)*.07)}}};function Jv(){let s=ss(256,32),e=s.getContext("2d");for(let n=0;n<2;n++)for(let i=0;i<16;i++)e.fillStyle=(i+n)%2===0?"#f2f2f2":"#1a1a1a",e.fillRect(i*16,n*16,16,16);let t=new Hn(s);return t.colorSpace=bt,t.magFilter=Je,t}var Ba=null;function Qv(){if(Ba)return Ba;let s=ss(1024,128),e=s.getContext("2d");e.fillStyle="#223254",e.fillRect(0,0,1024,128),e.fillStyle="#ffffff",e.fillRect(0,0,1024,10),e.fillRect(0,118,1024,10),e.textAlign="center",e.textBaseline="middle",e.font="bold 78px sans-serif",e.fillText("\u8865\u7ED9\u7AD9",250,66),e.fillStyle="#ffd24a",e.font="bold 66px monospace",e.fillText("AID STATION",690,66);let t=new Hn(s);return t.colorSpace=bt,Ba={poleGeo:new is(.07,.08,4.9,8),footGeo:new is(.34,.4,.3,12),bannerGeo:new gn(8.2,1.02),poleMat:new ri({color:14672872,roughness:.5,metalness:.3}),footMat:new ri({color:1842979,roughness:.7}),bannerMat:En(new Ct({map:t,side:Mt}))},Ba}function up(s){let e=Qv(),t=new It;for(let i of[-1,1]){let r=new Xe(e.poleGeo,e.poleMat);r.position.set(i*4.1,2.45,0),r.castShadow=!0;let o=new Xe(e.footGeo,e.footMat);o.position.set(i*4.1,.12,0),t.add(r,o)}let n=new Xe(e.bannerGeo,e.bannerMat);return n.position.set(0,4.35,0),n.castShadow=!0,t.add(n),t.position.set(at(s),mt(s),-s),t.rotation.y=tr(s),t}function Uh(s,e){let t=new It,n=new Xe(new gn(8.1,5.52),En(new Ct({map:ap(e),alphaTest:.5,side:Mt})));n.position.y=2.49,n.castShadow=!0,t.add(n);let i=new Xe(new gn(6.4,.8),En(new Ct({map:Jv(),polygonOffset:!0,polygonOffsetFactor:-2,polygonOffsetUnits:-2})));return i.rotation.x=-Math.PI/2+Math.atan(nr(s)),i.position.y=.035,i.receiveShadow=!0,t.add(i),t.position.set(at(s),mt(s),-s),t.rotation.y=tr(s),t}var za="#192040",Oh="#fff9df",e1=[[[8,0,3,16],[1,5,3,13],[15,5,3,13],[2,14,15,3]],[[0,1,9,2],[0,3,2,7],[7,3,2,7],[2,5,5,1],[2,8,5,2],[4,2,2,14],[0,11,9,2],[0,15,6,2],[5,14,4,2],[10,1,8,2],[15,3,2,1],[14,4,2,1],[11,4,2,1],[12,5,3,1],[13,6,2,1],[10,7,8,2],[16,9,2,2],[15,11,2,1],[13,8,2,10],[10,16,4,2]],[[9,0,3,3],[3,2,15,2],[3,4,2,10],[0,5,2,3],[1,7,2,2],[1,11,3,2],[0,12,2,2],[2,14,2,2],[1,16,2,2],[8,5,2,2],[7,7,2,2],[6,8,2,1],[9,6,8,2],[11,7,2,6],[6,10,12,2],[10,13,2,1],[9,14,2,1],[7,15,3,2],[5,16,3,2],[12,13,2,1],[13,14,2,1],[14,15,3,2],[16,16,2,2]],[[0,1,7,2],[5,3,2,6],[1,4,2,6],[0,8,8,2],[6,10,2,6],[5,16,2,2],[2,16,4,2],[0,12,5,2],[9,3,2,14],[12,0,2,14],[8,7,3,2],[10,6,3,2],[13,5,3,2],[15,4,3,2],[16,6,2,6],[14,10,2,2],[10,16,7,2],[16,14,2,3]]];function fp(s,e,t,n){let i=e-n*39,r=(l,c,h,u)=>{s.fillStyle=u,e1.forEach((f,d)=>{for(let[g,_,m,p]of f)s.fillRect(i+(d*20+g)*n+l-h,t+_*n+c-h,m*n+h*2,p*n+h*2)})},o=s.createLinearGradient(0,t,0,t+n*18);o.addColorStop(0,"#ffffff"),o.addColorStop(.52,Oh),o.addColorStop(.521,"#ffe478"),o.addColorStop(1,"#ffba36"),r(0,n*2,n,za),r(0,0,n,za),r(0,n,0,"#e76a24"),r(0,0,0,o);let a=t+n*21+12;qr(s,"MOUNTAIN DASH",e,a,2,Oh,2);for(let l=0;l<3;l++){s.fillStyle=["#fff7ac","#ffbd38","#ff7729"][l];for(let c of[-1,1])s.fillRect(e-3+c*(101+l*10),a-3,6,6)}}function qr(s,e,t,n,i,r=Oh,o=1){let a=Math.round(t-ls(e,o)*i/2),l=Math.round(n-3.5*i),c=Math.ceil(i*.5);s.fillStyle=za,ls(e,o,(h,u)=>s.fillRect(a+h*i-c,l+u*i-c,i+2*c,i+3*c)),s.fillStyle=r,ls(e,o,(h,u)=>s.fillRect(a+h*i,l+u*i,i,i))}function tt(s,e,t,n,i,r){let o=Math.min(Math.round(r/2),4,n/4,i/4);s.beginPath(),s.moveTo(e+2*o,t);for(let[a,l]of[[n-2*o,0],[n-2*o,o],[n-o,o],[n-o,2*o],[n,2*o],[n,i-2*o],[n-o,i-2*o],[n-o,i-o],[n-2*o,i-o],[n-2*o,i],[2*o,i],[2*o,i-o],[o,i-o],[o,i-2*o],[0,i-2*o],[0,2*o],[o,2*o],[o,o],[2*o,o]])s.lineTo(e+a,t+l);s.lineTo(e+2*o,t),s.closePath()}function dp(s,e,t,n,i,r){let o=(a,l,c)=>{s.fillStyle=c,tt(s,e+l,t+a+l,n-2*l,i-2*l,6),s.fill()};if(o(3,0,"#14152b"),o(0,0,za),o(0,2,r?"#ffca45":"#75839e"),o(0,4,r?"#cf401f":"#263052"),s.fillStyle=r?"#ff691f":"#354165",s.fillRect(e+5,t+6,n-10,i-16),s.fillStyle=r?"#ff8e25":"#404f74",s.fillRect(e+5,t+6,n-10,Math.round(i*.32)),s.fillStyle=r?"#fff3a0":"#97abc2",s.fillRect(e+8,t+3,n-16,2),r&&n>=250)for(let a of[-1,1])for(let l=0;l<7;l++){let c=n/2-30+Math.abs(l-3)*3;s.fillRect(e+n/2+a*c-3,t+i/2+l*3-11,6,3)}}function t1(s=Date.now()){return Math.floor(s/864e5+8/24)}function Fh(){let s=t1(),e=Gn("energy",null);return e&&e.day===s?{day:s,used:e.used>0?e.used:0,bonus:e.bonus>0?e.bonus:0}:{day:s,used:0,bonus:0}}function Bh(){if(!Pt.enabled)return{enabled:!1,left:1/0,max:0};let s=Fh();return{enabled:!0,left:Math.max(0,Pt.dailyFree-s.used)+s.bonus,max:Pt.dailyFree}}function kh(){if(!Pt.enabled)return!0;let s=Fh();if(s.used<Pt.dailyFree)s.used++;else if(s.bonus>0)s.bonus--;else return!1;return Un("energy",s),!0}function pp(s=Pt.refillReward){let e=Fh();e.bonus+=s,Un("energy",e)}var zh=Pt.refill==="ad"?"\u770B\u89C6\u9891":"\u9080\u8BF7\u597D\u53CB",Oe=390,jt="#ff6a13",Ha="#5cc4ff",Hh="#8fe87a",n1=["\u4EBA\u7269\u4E0E\u52A8\u753B\uFF1AQuaternius\uFF08CC0\uFF09 \xB7 \u592A\u9633\u955C\uFF1AiPoly3D\uFF08CC0\uFF09","\u5E3D\u5B50\uFF1A\u201CBaseball cap\u201D by jeremy\uFF0CCC BY 3.0\uFF0C\u5DF2\u6539\u8272","\u6765\u6E90 poly.pizza/m/dzfCdDABuiQ \xB7 \u8BB8\u53EF creativecommons.org/licenses/by/3.0"],i1='"PingFang SC", "Helvetica Neue", Helvetica, Arial, sans-serif';function xn(s,{bold:e=!0}={}){return`${e?"bold ":""}${s}px ${i1}`}function se(s,e,t,n,i,r={}){if(s.font=xn(i,r),s.textAlign=r.align||"left",s.textBaseline=r.baseline||"middle",r.shadow!==!1){i>=29&&(s.strokeStyle="#192040",s.lineWidth=Math.max(3,i*.115),s.lineJoin="round",s.strokeText(e,t,n)),s.fillStyle=r.shadowColor||"rgba(0,0,0,0.65)";let o=Math.max(1,i*.045);s.fillText(e,t+o*.6,n+o)}s.fillStyle=r.color||"#ffffff",s.fillText(e,t,n)}function s1(s,e,t,n,i){s.fillStyle=i,s.beginPath(),s.moveTo(e+.15*n,t-.5*n),s.lineTo(e-.3*n,t+.08*n),s.lineTo(e-.02*n,t+.08*n),s.lineTo(e-.15*n,t+.5*n),s.lineTo(e+.3*n,t-.1*n),s.lineTo(e+.02*n,t-.1*n),s.closePath(),s.fill()}function r1(s,e,t,n){s.beginPath(),s.moveTo(e,t-n*.56),s.bezierCurveTo(e+n*.12,t-n*.3,e+n*.36,t-n*.02,e+n*.36,t+n*.16),s.bezierCurveTo(e+n*.36,t+n*.5,e-n*.36,t+n*.5,e-n*.36,t+n*.16),s.bezierCurveTo(e-n*.36,t-n*.02,e-n*.12,t-n*.3,e,t-n*.56),s.closePath()}function o1(s,e,t,n,i){s.strokeStyle=i,s.fillStyle=i,s.lineCap="round";for(let r of[-1,1])s.lineWidth=n*.09,s.beginPath(),s.moveTo(e+r*n*.3,t-n*.5),s.lineTo(e-r*n*.3,t+n*.5),s.stroke(),s.lineWidth=n*.17,s.beginPath(),s.moveTo(e+r*n*.3,t-n*.5),s.lineTo(e+r*n*.21,t-n*.35),s.stroke(),s.lineWidth=n*.07,s.beginPath(),s.moveTo(e-r*n*.33,t+n*.3),s.lineTo(e-r*n*.13,t+n*.42),s.stroke()}function mp(s,e,t,n,i,r){s.save(),s.translate(e,t),s.rotate({up:0,right:Math.PI/2,down:Math.PI,left:-Math.PI/2}[n]),s.strokeStyle=r,s.lineWidth=i*.16,s.lineCap="round",s.lineJoin="round",s.beginPath(),s.moveTo(0,i*.42),s.lineTo(0,-i*.42),s.moveTo(-i*.3,-i*.1),s.lineTo(0,-i*.42),s.lineTo(i*.3,-i*.1),s.stroke(),s.restore()}var Bi=class{constructor(e,t,n,i,r){this.hud=e,this.x=t,this.y=n,this.w=i,this.h=r;let o=e.u*e.density;this.canvas=ss(Math.max(2,Math.round(i*o)),Math.max(2,Math.round(r*o))),this.ctx=this.canvas.getContext("2d"),this.texture=new Hn(this.canvas),this.texture.colorSpace=bt,this.texture.generateMipmaps=!1,this.texture.minFilter=dt,this.texture.magFilter=dt,this.uniforms={map:{value:this.texture},opacity:{value:1}},this.material=new Et({uniforms:this.uniforms,vertexShader:"varying vec2 vUv; void main(){ vUv = uv; gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0); }",fragmentShader:"uniform sampler2D map; uniform float opacity; varying vec2 vUv; void main(){ vec4 c = texture2D(map, vUv); gl_FragColor = vec4(c.rgb, c.a * opacity); }",transparent:!0,depthTest:!1,depthWrite:!1}),this.mesh=new Xe(e.quad,this.material),this.mesh.frustumCulled=!1,this.place(1),e.scene.add(this.mesh)}place(e){let t=this.hud.u;this.mesh.scale.set(this.w*t*e,this.h*t*e,1),this.mesh.position.set((this.x+this.w/2)*t,this.hud.H-(this.y+this.h/2)*t,0)}begin(){let e=this.ctx,t=this.hud.u*this.hud.density;return e.setTransform(1,0,0,1,0,0),e.clearRect(0,0,this.canvas.width,this.canvas.height),e.setTransform(t,0,0,t,-this.x*t,-this.y*t),e}end(){this.texture.needsUpdate=!0}dispose(){this.hud.scene.remove(this.mesh),this.texture.dispose(),this.material.dispose()}},Vh=class{constructor(e){this.hud=e,this.canvas=md(),this.texture=null,this.uniforms={map:{value:null},opacity:{value:1}},this.material=new Et({uniforms:this.uniforms,vertexShader:"varying vec2 vUv; void main(){ vUv = uv; gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0); }",fragmentShader:"uniform sampler2D map; uniform float opacity; varying vec2 vUv; void main(){ vec4 c = texture2D(map, vUv); gl_FragColor = vec4(c.rgb, c.a * opacity); }",transparent:!0,depthTest:!1,depthWrite:!1}),this.mesh=new Xe(e.quad,this.material),this.mesh.frustumCulled=!1,this.mesh.renderOrder=6,this.mesh.visible=!1,e.scene.add(this.mesh),this.acc=0}show(e,t,n,i){if(!this.canvas)return null;let r=this.hud,o=r.u*r.density,a=Math.max(2,Math.round(n*o)),l=Math.max(2,Math.round(i*o));if((this.canvas.width!==a||this.canvas.height!==l)&&(this.canvas.width=a,this.canvas.height=l,this.texture&&this.texture.dispose(),this.texture=null),!this.texture){let c=new Hn(this.canvas);c.colorSpace=bt,c.generateMipmaps=!1,c.minFilter=dt,c.magFilter=dt,this.texture=c,this.uniforms.map.value=c}return this.mesh.scale.set(n*r.u,i*r.u,1),this.mesh.position.set((e+n/2)*r.u,r.H-(t+i/2)*r.u,0),this.mesh.visible=!0,this.acc=1,{w:n,h:i,scale:a/n}}hide(){this.mesh.visible=!1}update(e){!this.mesh.visible||!this.texture||(this.acc+=e,this.acc>=.1&&(this.acc=0,this.texture.needsUpdate=!0))}},a1=`
uniform vec3 uColor;
uniform float uStrength;
uniform float uBase;
varying vec2 vUv;
void main() {
  vec2 p = vUv - 0.5;
  float r = length(p * vec2(1.0, 1.25)) * 1.6;
  float v = smoothstep(0.55, 1.25, r);
  // \u5E38\u9A7B\u7684\u6697\u89D2\u662F\u9ED1\u8272\uFF0C\u53D7\u51FB / \u529B\u7AED\u65F6\u53E0\u52A0\u5F69\u8272
  vec3 col = mix(vec3(0.0), uColor, clamp(uStrength / max(0.001, uStrength + uBase), 0.0, 1.0));
  gl_FragColor = vec4(col, v * clamp(uBase + uStrength, 0.0, 1.0));
}`,Va=class{constructor(e){this.scene=new Ws,this.camera=new bi(0,1,1,0,-1,1),this.quad=new gn(1,1),this.layers=null,this.buttons=[],this.hudButtons=[],this.soundOn=!0,this.toastT=0,this.toastDur=0,this.toastPop=0,this._topAcc=0,this._bottomKey="",this._midKey="",this.screenMode="",this.pendingChallenge=!1,this.coach=null,this.vignetteUniforms={uColor:{value:new fe(.8,.05,.02)},uStrength:{value:0},uBase:{value:.1}},this.vignette=new Xe(this.quad,new Et({uniforms:this.vignetteUniforms,vertexShader:"varying vec2 vUv; void main(){ vUv = uv; gl_Position = projectionMatrix * modelViewMatrix * vec4(position,1.0); }",fragmentShader:a1,transparent:!0,depthTest:!1,depthWrite:!1})),this.vignette.frustumCulled=!1,this.vignette.renderOrder=-1,this.scene.add(this.vignette),this.board=new Vh(this),this.resize(e)}resize(e){this.W=e.width,this.H=e.height,this.u=this.W/Oe,this.Hd=this.H/this.u,this.density=Math.min(e.pixelRatio,2);let t=e.menu?e.menu.bottom:0,n=e.menu?e.menu.top:e.safeTop;if(this.T=Math.max(8,n/this.u),this.menuLeft=e.menu?e.menu.left/this.u:Oe,this.rowH=e.menu?(t-n)/this.u:32,this.camera.left=0,this.camera.right=this.W,this.camera.top=this.H,this.camera.bottom=0,this.camera.updateProjectionMatrix(),this.vignette.scale.set(this.W,this.H,1),this.vignette.position.set(this.W/2,this.H/2,0),this.layers)for(let r in this.layers)this.layers[r].dispose();this.topH=this.T+this.rowH+122;let i=this.Hd<750?148:167;this.layers={top:new Bi(this,0,0,Oe,this.topH),mid:new Bi(this,310,this.topH,80,98),toast:new Bi(this,0,Math.min(this.topH+64,this.Hd*.36-85),Oe,170),coach:new Bi(this,0,Math.min(this.topH+25,this.Hd*.47-221),Oe,230),bottom:new Bi(this,0,this.Hd-i,Oe,i),screen:new Bi(this,0,0,Oe,this.Hd)},this.layers.top.mesh.renderOrder=1,this.layers.mid.mesh.renderOrder=2,this.layers.bottom.mesh.renderOrder=3,this.layers.toast.mesh.renderOrder=4,this.layers.coach.mesh.renderOrder=4,this.layers.screen.mesh.renderOrder=5,this.layers.toast.uniforms.opacity.value=0,this.layers.coach.mesh.visible=!1,this._bottomKey="",this._midKey="",this._topAcc=1,this.setRaceHudVisible(!1)}setRaceHudVisible(e){this.layers.top.mesh.visible=e,this.layers.mid.mesh.visible=e,this.layers.bottom.mesh.visible=e}hitTest(e,t){let n=e/this.u,i=t/this.u,r=6,o=a=>{for(let l of a)if(n>=l.x-r&&n<=l.x+l.w+r&&i>=l.y-r&&i<=l.y+l.h+r)return l.id;return null};return this.screenMode?o(this.buttons):o(this.hudButtons)}updateRace(e,t){this._topAcc+=e,this._topAcc>=1/15&&(this._topAcc=0,this._drawTop(t));let n=o=>o>0?Math.ceil(o*4):0,i=`${Math.floor(t.distance)}|${t.gels}|${n(t.boost)}|${t.hydration}|${n(t.peak)}|${t.shield}|${n(t.burst)}|${t.stamina<30?Math.floor(t.time*3)%2:0}|${t.rivals.map(o=>Math.floor(o/8)).join(",")}`;i!==this._bottomKey&&(this._bottomKey=i,this._drawBottom(t));let r=`${t.stage}|${t.combo}`;r!==this._midKey&&(this._midKey=r,this._drawMid(t)),this._animateToast(e),this._animateCoach(e),this.board.update(e)}_drawTop(e){let t=this.layers.top,n=t.begin(),i=this.T,r=n.createLinearGradient(0,0,0,t.h);r.addColorStop(0,"rgba(8,10,12,0.66)"),r.addColorStop(.6,"rgba(8,10,12,0.28)"),r.addColorStop(1,"rgba(8,10,12,0)"),n.fillStyle=r,n.fillRect(0,0,Oe,t.h);let o=this.rowH/2,a=i+o,l=S=>{n.fillStyle="#212d50",tt(n,S-o,a-o,o*2,o*2,6),n.fill(),n.strokeStyle="rgba(255,255,255,0.28)",n.lineWidth=1,n.stroke()},c=14+o;l(c),n.fillStyle="#fff",n.fillRect(c-5,a-6,3.4,12),n.fillRect(c+1.6,a-6,3.4,12);let h=c+o*2+10;l(h),n.fillStyle="#fff",n.beginPath(),n.moveTo(h-7,a-3),n.lineTo(h-3,a-3),n.lineTo(h+1.5,a-7),n.lineTo(h+1.5,a+7),n.lineTo(h-3,a+3),n.lineTo(h-7,a+3),n.closePath(),n.fill(),n.strokeStyle="#fff",n.lineWidth=1.5,n.lineCap="round",n.beginPath(),this.soundOn?(n.arc(h+2,a,4.5,-.8,.8),n.stroke()):(n.moveTo(h+4,a-3),n.lineTo(h+9,a+3),n.moveTo(h+9,a-3),n.lineTo(h+4,a+3),n.stroke()),this.hudButtons=[{id:"pause",x:c-o,y:i,w:o*2,h:o*2},{id:"sound",x:h-o,y:i,w:o*2,h:o*2},this._gelButton].filter(Boolean);let u=h+o+12;n.fillStyle="#202949",tt(n,u,i+3,126,this.rowH-6,5),n.fill(),n.fillStyle=jt,tt(n,u,i+3,34,this.rowH-6,5),n.fill(),qr(n,"0"+(e.stage+1),u+17,a,2),se(n,Qe[e.stage].name,u+80,a,14,{align:"center"});let f=i+this.rowH;qr(n,$t(e.time),Oe/2,f+34,5);let d=f+74,g=e.total>1;if(g){n.font=xn(26);let S=n.measureText(String(e.rank)).width;n.font=xn(13);let N=n.measureText(`/${e.total}`).width,V=Oe/2-(S+N+2)/2;se(n,String(e.rank),V,d,26,{color:jt}),se(n,`/${e.total}`,V+S+3,d+4,13,{color:"#fff"})}let _=g?d+15:d-11;n.fillStyle="rgba(24,33,64,0.8)",n.font=xn(10,{bold:!1});let m=n.measureText(e.gapText).width+14;tt(n,Oe/2-m/2,_,m,17,3),n.fill(),se(n,e.gapText,Oe/2,_+8.5,10,{align:"center",bold:!1,shadow:!1}),se(n,"\u6E38\u620F\u914D\u901F",16,f+71,10.5,{bold:!1,color:"rgba(255,255,255,0.86)"});let p=Fc(e.speed);se(n,p,14,f+95,27),n.font=xn(27);let y=n.measureText(p).width;se(n,"/km",14+y+6,f+100,10.5,{bold:!1,color:"rgba(255,255,255,0.86)"});let x=e.stamina<30;se(n,`${Math.round(e.stamina)}%`,376,f+71,16,{align:"right",color:x?"#ff4b3a":"#fff"}),n.font=xn(16);let M=n.measureText(`${Math.round(e.stamina)}%`).width;se(n,"\u4F53\u529B",376-M-8,f+72,10.5,{align:"right",bold:!1,color:"rgba(255,255,255,0.86)"});let E=8,T=12,R=2,I=376-E*(T+R)+R,v=f+86;for(let S=0;S<E;S++){let N=Math.max(0,Math.min(1,e.stamina/100*E-S)),V=I+S*(T+R);n.fillStyle="#192140",n.fillRect(V-1,v-2,T+2,16),N>.02&&(n.fillStyle=e.peak>0?Ha:x?"#ff4b3a":e.boost>0?"#ffc247":jt,n.fillRect(V,v,T*N,12),n.fillStyle="rgba(255,255,255,0.5)",n.fillRect(V,v,T*N,3))}t.end()}_drawMid(e){let t=this.layers.mid,n=t.begin(),i=this.topH-10;if(e.combo>=2){n.fillStyle="rgba(24,33,64,0.7)",tt(n,315,i+11,66,92,5),n.fill(),se(n,"\u8FDE\u7EED\u95EA\u907F",372,i+24,11.5,{align:"right",bold:!1}),qr(n,String(e.combo),348,i+54,4,"#ffec84"),n.fillStyle=jt,n.fillRect(323,i+77,50,2);let r=Math.round(Math.min(le.comboSpeedMax,e.combo*le.comboSpeedStep)*100);r>0&&se(n,`\u901F\u5EA6 +${r}%`,372,i+92,11,{align:"right",color:"#ffc59c"})}t.end()}_drawBottom(e){let t=this.layers.bottom,n=t.begin(),i=this.Hd-t.h,r=n.createLinearGradient(0,i,0,this.Hd);r.addColorStop(0,"rgba(8,10,12,0)"),r.addColorStop(.55,"rgba(8,10,12,0.26)"),r.addColorStop(1,"rgba(8,10,12,0.62)"),n.fillStyle=r,n.fillRect(0,i,Oe,t.h);let o=176,a=54,l=Oe/2-o/2,c=i+34,h=e.gels>0,u=h&&e.stamina<30&&Math.floor(e.time*3)%2===0;n.fillStyle=u?"rgba(255,106,19,0.92)":"rgba(25,32,64,0.94)",tt(n,l,c,o,a,12),n.fill(),n.strokeStyle=h?jt:"rgba(201,222,255,0.55)",n.lineWidth=h?2:1,n.stroke(),s1(n,l+30,c+a/2,26,h?u?"#fff":jt:"rgba(255,255,255,0.35)"),se(n,`\u80FD\u91CF\u80F6 ${e.gels}/${le.maxGels}`,l+52,c+20,15,{color:h?"#fff":"rgba(255,255,255,0.8)",shadow:!1});let f=e.boost>0?"\u52A0\u901F\u4E2D\u2026":e.burst>0?"\u8FDE\u7EED\u95EA\u907F \xB7 \u52A0\u901F\u4E2D\u2026":h?`\u70B9\u51FB\u4F7F\u7528 \xB7 \u4F53\u529B +${le.gelStamina}%`:"\u6CBF\u9014\u9009\u7EBF\u62FE\u53D6";if(se(n,f,l+52,c+38,10,{bold:!1,color:h?u?"#fff":"#ffc59c":e.burst>0?"#ffc59c":"rgba(255,255,255,0.72)",shadow:!1}),e.boost>0||e.burst>0){let v=e.boost>0?e.boost/le.gelBoostTime:e.burst/le.burstTime;n.fillStyle="#ffc247",tt(n,l+10,c+a-6,(o-20)*Math.min(1,v),3,1.5),n.fill()}this._gelButton={id:"gel",x:l,y:c,w:o,h:a};let d=81,g=e.peak>0,_=16;if(n.fillStyle=g?"rgba(40,140,220,0.9)":"rgba(25,32,64,0.94)",tt(n,_,c,d,a,12),n.fill(),n.strokeStyle=g||e.hydration>0?Ha:"rgba(201,222,255,0.55)",n.lineWidth=g?2:1,n.stroke(),g)se(n,"\u5DC5\u5CF0\u72B6\u6001",_+d/2,c+19,14,{align:"center",shadow:!1}),se(n,"\u65E0\u654C\u51B2\u523A",_+d/2,c+36,9.5,{align:"center",bold:!1,color:"rgba(255,255,255,0.9)",shadow:!1}),n.fillStyle="#fff",tt(n,_+9,c+a-6,(d-18)*Math.min(1,e.peak/le.peakTime),3,1.5),n.fill();else{for(let v=0;v<le.hydrationMax;v++){let S=_+d/2+(v-(le.hydrationMax-1)/2)*21;r1(n,S,c+20,21),v<e.hydration?(n.fillStyle=Ha,n.fill()):(n.fillStyle="rgba(255,255,255,0.08)",n.fill(),n.strokeStyle="rgba(255,255,255,0.4)",n.lineWidth=1,n.stroke())}se(n,`\u8865\u6C34 ${e.hydration}/${le.hydrationMax}`,_+d/2,c+42,10,{align:"center",bold:!1,color:e.hydration>0?"#bfe6ff":"rgba(255,255,255,0.72)",shadow:!1})}let m=Oe-16-d,p=e.shield>0;n.fillStyle="rgba(25,32,64,0.94)",tt(n,m,c,d,a,12),n.fill(),n.strokeStyle=p?Hh:"rgba(201,222,255,0.55)",n.lineWidth=p?2:1,n.stroke(),o1(n,m+d/2,c+20,24,p?Hh:"rgba(255,255,255,0.3)"),se(n,p?"\u53EF\u6321\u4E00\u6B21\u78B0\u649E":"\u767B\u5C71\u6756",m+d/2,c+42,10,{align:"center",bold:!1,color:p?"#d3ffc8":"rgba(255,255,255,0.72)",shadow:!1});let y=i+124,x=Math.min(2e3,Math.floor(e.distance));se(n,String(x),16,y,22),n.font=xn(22);let M=n.measureText(String(x)).width;se(n,`/ ${2e3} m`,16+M+7,y+3,11,{bold:!1,color:"rgba(255,255,255,0.8)"});let E=16+M+7+62,T=350;n.fillStyle="#252d4a",n.fillRect(E-2,y-4,T-E+4,8),n.fillStyle="#677394",tt(n,E,y-2,T-E,4,2),n.fill();let R=Math.max(0,Math.min(1,e.distance/2e3));n.fillStyle=jt,tt(n,E,y-2,Math.max(4,(T-E)*R),4,2),n.fill(),n.fillStyle="rgba(255,255,255,0.5)";for(let v=1;v<Qe.length;v++)n.fillRect(E+(T-E)*Qe[v].from/2e3-.5,y-4,1,8);e.rivals.forEach((v,S)=>{let N=Math.max(0,Math.min(1,v/2e3));n.fillStyle="#"+e.rivalColors[S].toString(16).padStart(6,"0"),n.beginPath(),n.arc(E+(T-E)*N,y,3.6,0,Math.PI*2),n.fill(),n.strokeStyle="rgba(0,0,0,0.6)",n.lineWidth=1,n.stroke()});let I=Math.round(E+(T-E)*R);n.fillStyle="#fff",n.fillRect(I-6,y-6,12,12),n.fillStyle=jt,n.fillRect(I-4,y-4,8,8),n.fillStyle="#fff",n.fillRect(362,y-9,2,18);for(let v=0;v<3;v++)for(let S=0;S<4;S++)n.fillStyle=(S+v)%2?"#fff":"#202949",n.fillRect(364+3*S,y-9+3*v,3,3);t.end()}toast(e,t="",n={}){let i=this.layers.toast,r=i.begin(),o=i.y+i.h/2,a=n.size||30,l=n.color||"#ffffff";if(n.tag){r.font=xn(13);let c=r.measureText(n.tag).width+20;r.fillStyle=jt,tt(r,Oe/2-c/2,o-a*.5-30,c,22,4),r.fill(),se(r,n.tag,Oe/2,o-a*.5-18.5,13,{align:"center",shadow:!1})}se(r,e,Oe/2,o-(t?8:0),a,{align:"center",color:l,shadowColor:"rgba(0,0,0,0.7)"}),t&&se(r,t,Oe/2,o+a*.5+10,14,{align:"center",bold:!0,color:"rgba(255,255,255,0.95)",shadowColor:"rgba(0,0,0,0.7)"}),i.end(),this.toastDur=n.duration||1.3,this.toastT=this.toastDur,this.toastPop=1}clearToast(){this.toastT=0,this.layers.toast.uniforms.opacity.value=0}_animateToast(e){let t=this.layers.toast;if(this.toastT<=0){t.uniforms.opacity.value=0,t.mesh.visible=!1;return}t.mesh.visible=!0,this.toastT-=e,this.toastPop=Math.max(0,this.toastPop-e*6);let n=Math.min(1,this.toastT/.25);t.uniforms.opacity.value=Math.max(0,n),t.place(1+this.toastPop*.35)}updateToastOnly(e){this._animateToast(e),this._animateCoach(e),this.board.update(e)}showCoach(e,t,n,i){this.clearToast();let r=this.coach;this.coach={dirs:e,tag:t,title:n,sub:i,t:0,fade:r&&r.on?r.fade:0,on:!0,nudge:0}}hideCoach(e=!1){this.coach&&(this.coach.on=!1,e&&(this.coach.fade=0))}nudgeCoach(){this.coach&&(this.coach.nudge=1)}_animateCoach(e){let t=this.coach,n=this.layers.coach;if(t&&(t.t+=e,t.nudge=Math.max(0,t.nudge-e*3),t.fade=t.on?Math.min(1,t.fade+e*6):t.fade-e*6,!t.on&&t.fade<=0&&(this.coach=null)),!this.coach){n.mesh.visible=!1;return}n.mesh.visible=!0,n.uniforms.opacity.value=t.fade,n.place(1+(1-t.fade)*.12);let i=n.begin(),r=Oe/2+Math.sin(t.nudge*30)*t.nudge*7,o=n.y+62,a=t.t%1.05/1.05,l=1-(1-Math.min(1,a/.75))**2,c=a<.12?a/.12:a>.75?Math.max(0,1-(a-.75)/.25):1,h=44;for(let g of t.dirs){let _=g==="left"?-1:g==="right"?1:0,m=g==="up"?-1:g==="down"?1:0,p=t.dirs.length>1?26:-h/2,y=r+_*p,x=o+m*p;i.strokeStyle="rgba(255,255,255,0.45)",i.lineWidth=5,i.lineCap="round",i.beginPath(),i.moveTo(y,x),i.lineTo(y+_*h,x+m*h),i.stroke();let M=y+_*h*l,E=x+m*h*l;i.globalAlpha=c,i.fillStyle=jt,i.strokeStyle="#ffffff",i.lineWidth=3,tt(i,M-24,E-24,48,48,6),i.fill(),i.stroke(),mp(i,M,E,g,26,"#ffffff"),i.globalAlpha=1}i.font=xn(13);let u=i.measureText(t.tag).width+22,f=n.y+128;i.fillStyle=jt,tt(i,Oe/2-u/2,f-11,u,22,4),i.fill(),se(i,t.tag,Oe/2,f+.5,13,{align:"center",shadow:!1}),se(i,t.title,Oe/2,f+44,40,{align:"center",shadowColor:"rgba(0,0,0,0.7)"}),i.fillStyle="rgba(24,33,64,0.86)",i.font=xn(14.5);let d=i.measureText(t.sub).width+20;tt(i,(Oe-d)/2,f+71,d,26,5),i.fill(),se(i,t.sub,Oe/2,f+84,14.5,{align:"center",color:"rgba(255,255,255,0.95)",shadowColor:"rgba(0,0,0,0.75)"}),n.end()}setVignette(e,t,n,i){this.vignetteUniforms.uStrength.value=e,this.vignetteUniforms.uColor.value.setRGB(t,n,i)}_button(e,t,n,i,r,o,a,l,c=""){dp(e,i,r,o,a,l),se(e,n,i+o/2,r+a/2-(c?8:1),l?19:15,{align:"center",shadowColor:l?"#ad3217":"#181932"}),c&&se(e,c,i+o/2,r+a/2+11,11,{align:"center",color:"#ffface",shadowColor:"#b13c13"}),this.buttons.push({id:t,x:i,y:r,w:o,h:a})}_playButton(e,t,n,i,r,o,a){let l=Bh();l.enabled?l.left>0?this._button(e,t,n,i,r,o,a,!0,l.left>l.max?`\u4F53\u529B\u503C ${l.left}`:`\u4ECA\u65E5\u4F53\u529B\u503C ${l.left}/${l.max}`):this._button(e,t,`${zh} \xB7 \u518D\u8DD1\u4E00\u5C40`,i,r,o,a,!0,"\u4ECA\u65E5\u4F53\u529B\u503C\u5DF2\u7528\u5B8C"):this._button(e,t,n,i,r,o,a,!0)}hideScreen(){this.screenMode="",this.buttons=[],this.layers.screen.mesh.visible=!1,this._hideBoard()}_placeBoard(e,t,n,i,r){let o=this.board.show(t,n,i,r);if(!o){se(e,"\u672C\u5468\u597D\u53CB\u699C",t,n+13,13.5,{shadow:!1}),se(e,"\u5F53\u524D\u5FAE\u4FE1\u7248\u672C\u4E0D\u652F\u6301\u597D\u53CB\u6392\u884C\u699C",t+i/2,n+r/2+10,12,{align:"center",bold:!1,color:"rgba(255,255,255,0.6)",shadow:!1});return}wd(o,a=>{a.ok||this.buttons.push({id:a.denied?"auth":"authRetry",x:t,y:n,w:i,h:r})})}_hideBoard(){this.board.mesh.visible&&(this.board.hide(),Ed())}showTitle(e,t="ready"){this.screenMode="title",this.buttons=[],this._hideBoard();let n=this.layers.screen;n.mesh.visible=!0;let i=n.begin(),r=this.Hd,o=i.createLinearGradient(0,r-270,0,r);o.addColorStop(0,"rgba(14,15,44,0)"),o.addColorStop(.6,"rgba(20,15,45,0.4)"),o.addColorStop(1,"rgba(15,14,36,0.86)"),i.fillStyle=o,i.fillRect(0,r-270,Oe,270);let a=r<750?3:4,l=Math.max(this.T+this.rowH+6,Math.round(r*.061));fp(i,Oe/2,l,a);let c=er.length?"2000 \u7C73\u5C71\u5F84 \xB7 6 \u4E2A\u8D5B\u6BB5 \xB7 "+er.length+" \u4F4D\u5BF9\u624B":"2000 \u7C73\u5C71\u5F84  \xB7  6 \u4E2A\u8D5B\u6BB5  \xB7  \u597D\u53CB\u5468\u699C",h=l+a*21+42;i.fillStyle="rgba(24,33,64,0.85)",tt(i,83,h-11,224,23,5),i.fill(),se(i,c,Oe/2,h+1,12,{align:"center",shadow:!1});let u=45,f=300,d=r-(r<750?160:176),g=d+(r<750?136:143),_="\u5DE6\u53F3\u6ED1\u52A8\u53D8\u9053 \xB7 \u4E0A\u6ED1\u8DF3\u8DC3 \xB7 \u4E0B\u6ED1\u6ED1\u94F2";if(t==="ready"){if(this._playButton(i,"start","\u5F00 \u59CB \u6BD4 \u8D5B",u,d,f,58),this.pendingChallenge){let E=(Oe-204)/2,T=d-50;i.fillStyle="rgba(18,20,23,0.78)",tt(i,E,T,204,34,34/2),i.fill(),i.strokeStyle="rgba(255,194,71,0.7)",i.lineWidth=1,i.stroke(),se(i,"\u597D\u53CB\u7684\u6311\u6218\u8FD8\u5728\u7B49\u4F60  \u203A",Oe/2,T+34/2+.5,12.5,{align:"center",color:"#ffc247",shadow:!1}),this.buttons.push({id:"challenge",x:E,y:T,w:204,h:34})}}else t==="error"?(this._button(i,"retry","\u52A0\u8F7D\u5931\u8D25 \xB7 \u70B9\u51FB\u91CD\u8BD5",u,d,f,58,!1),_="\u4EBA\u7269\u7D20\u6750\u6CA1\u6709\u52A0\u8F7D\u6210\u529F\uFF0C\u8BF7\u68C0\u67E5\u540E\u91CD\u8BD5"):(i.fillStyle="rgba(18,20,23,0.7)",tt(i,u,d,f,58,29),i.fill(),se(i,"\u6B63\u5728\u52A0\u8F7D\u9009\u624B\u2026",Oe/2,d+29.5,16,{align:"center",color:"rgba(255,255,255,0.7)",shadow:!1}),_="\u9A6C\u4E0A\u5C31\u597D");let m=(f-12)/2;this._button(i,"board","\u672C\u5468\u597D\u53CB\u699C",u,d+72,m,44,!1),this._button(i,"help","\u73A9\u6CD5\u8BF4\u660E",u+m+12,d+72,m,44,!1);let p=Ni(),y=[];if(e&&y.push(["\u4E2A\u4EBA\u6700\u4F73",$t(e)]),p.t>0?y.push(["\u672C\u5468\u6700\u4F73",$t(p.t/1e3)]):p.d>0&&y.push(["\u672C\u5468\u6700\u8FDC",`${p.d} m`]),t!=="ready"||!y.length)se(i,_,Oe/2,g,11,{align:"center",bold:!1,color:t==="error"?"#ffb4a8":"#fff4dd"});else{let M=y.map(([T,R])=>{i.font=xn(11.5,{bold:!1});let I=i.measureText(T).width;return i.font=xn(14),{k:T,v:R,kw:I,w:I+7+i.measureText(R).width}}),E=(Oe-M.reduce((T,R)=>T+R.w,0)-26*(M.length-1))/2;M.forEach((T,R)=>{R>0&&(i.fillStyle="rgba(255,255,255,0.3)",i.fillRect(E-26/2,g-7,1,14)),se(i,T.k,E,g,11.5,{bold:!1,color:"rgba(255,255,255,0.65)",shadow:!1}),se(i,T.v,E+T.kw+7,g,14,{shadow:!1}),E+=T.w+26})}n.end()}showHelp(){this.screenMode="help",this.buttons=[],this._hideBoard();let e=this.layers.screen;e.mesh.visible=!0;let t=e.begin();t.fillStyle="rgba(8,10,12,0.66)",t.fillRect(0,0,Oe,this.Hd);let n=["\u6BCF\u4E00\u5C40\u7684\u969C\u788D\u548C\u8865\u7ED9\u90FD\u4F1A\u91CD\u65B0\u968F\u673A\u6392\u5E03","\u4F53\u529B\u8017\u5C3D\u5373\u9000\u8D5B\uFF0C\u6BCF\u5468\u6700\u597D\u7684\u4E00\u6B21\u6210\u7EE9\u8BA1\u5165\u597D\u53CB\u699C","\u8F6C\u53D1\u6210\u7EE9\u7ED9\u597D\u53CB\uFF0C\u597D\u53CB\u80FD\u5728\u540C\u4E00\u6761\u8D5B\u9053\u4E0A\u548C\u4F60\u540C\u573A\u6BD4"];Pt.enabled&&n.push(`\u6BCF\u5C40\u6D88\u8017 1 \u70B9\u4F53\u529B\u503C\uFF0C\u6BCF\u5929 ${Pt.dailyFree} \u70B9\uFF0C\u7528\u5B8C\u53EF${zh}\u518D\u8DD1`);let i=334,r=468+n.length*19,{cx0:o,cy0:a}=this._card(t,i,r),l=o+24,c=i-48,h="rgba(255,255,255,0.7)",u=_=>{t.fillStyle="rgba(255,255,255,0.1)",t.fillRect(l,_,c,1)};se(t,"\u73A9\u6CD5\u8BF4\u660E",l,a+42,28,{shadow:!1}),se(t,"\u8DD1\u5B8C 2000 \u7C73\u5C71\u5F84\uFF0C\u522B\u8BA9\u4F53\u529B\u89C1\u5E95",l,a+70,12,{bold:!1,color:h,shadow:!1});let f=a+122;[["left","\u5DE6\u6ED1","\u5411\u5DE6\u53D8\u9053"],["right","\u53F3\u6ED1","\u5411\u53F3\u53D8\u9053"],["up","\u4E0A\u6ED1","\u8DF3\u8FC7\u5012\u6728"],["down","\u4E0B\u6ED1","\u6ED1\u94F2\u94BB\u8FC7"]].forEach(([_,m,p],y)=>{let x=l+c/4*(y+.5);t.fillStyle="rgba(255,255,255,0.07)",t.beginPath(),t.arc(x,f,23,0,Math.PI*2),t.fill(),mp(t,x,f,_,24,jt),se(t,m,x,f+40,14,{align:"center",shadow:!1}),se(t,p,x,f+58,10.5,{align:"center",bold:!1,color:h,shadow:!1})}),u(a+204),[["#ffb347","\u80FD\u91CF\u80F6","\u56DE\u590D\u4F53\u529B\u5E76\u52A0\u901F"],[Ha,"\u6C34","\u6512\u6EE1 3 \u74F6\u8FDB\u5165\u5DC5\u5CF0\u72B6\u6001\uFF0C\u65E0\u654C\u51B2\u523A"],[Hh,"\u767B\u5C71\u6756","\u6321\u4E0B\u4E00\u6B21\u78B0\u649E"]].forEach(([_,m,p],y)=>{let x=a+230+y*32;t.fillStyle=_,t.beginPath(),t.arc(l+6,x,4.5,0,Math.PI*2),t.fill(),se(t,m,l+20,x,13.5,{color:_,shadow:!1}),se(t,p,l+76,x,12,{bold:!1,color:"rgba(255,255,255,0.85)",shadow:!1})}),u(a+316),n.forEach((_,m)=>se(t,_,l,a+336+m*19,11.5,{bold:!1,color:h,shadow:!1})),n1.forEach((_,m)=>{let p=8.6;t.font=xn(p,{bold:!1});let y=t.measureText(_).width;y>c&&(p*=c/y),se(t,_,l,a+348+n.length*19+m*12.5,p,{bold:!1,color:"rgba(255,255,255,0.45)",shadow:!1})}),this._button(t,"back","\u77E5 \u9053 \u4E86",l,a+r-74,c,50,!0),e.end()}showPause(){this.screenMode="pause",this.buttons=[],this._hideBoard();let e=this.layers.screen;e.mesh.visible=!0;let t=e.begin(),n=this.Hd;t.fillStyle="rgba(8,10,12,0.66)",t.fillRect(0,0,Oe,n);let i=n*.4;se(t,"\u5DF2\u6682\u505C",Oe/2,i-30,44,{align:"center"}),se(t,"\u5598\u53E3\u6C14\uFF0C\u5C71\u8FD8\u5728\u90A3\u91CC",Oe/2,i+16,13,{align:"center",bold:!1,color:"rgba(255,255,255,0.8)"}),this._button(t,"resume","\u7EE7 \u7EED \u6BD4 \u8D5B",65,i+60,260,54,!0);let r=Bh(),o=r.enabled?r.left>0?"\u91CD\u65B0\u5F00\u59CB \xB7 \u6D88\u8017 1 \u4F53\u529B\u503C":`${zh} \xB7 \u91CD\u65B0\u5F00\u59CB`:"\u91CD\u65B0\u5F00\u59CB";this._button(t,"restart",o,65,i+130,260,46,!1),this._button(t,"home","\u8FD4\u56DE\u9996\u9875",65,i+190,260,46,!1),e.end()}showChallenge(e){this.screenMode="challenge",this.buttons=[],this._hideBoard();let t=this.layers.screen;t.mesh.visible=!0;let n=t.begin();n.fillStyle="rgba(8,10,12,0.66)",n.fillRect(0,0,Oe,this.Hd);let i=334,r=400,{cx0:o,cy0:a}=this._card(n,i,r),l=o+24,c=o+i-24,h=i-48,u="rgba(255,255,255,0.7)";se(n,"\u597D\u53CB\u53D1\u6765\u6311\u6218",l,a+42,28,{shadow:!1}),se(n,"\u540C\u4E00\u6761\u8D5B\u9053\uFF0C\u548C\u597D\u53CB\u7684\u8FD9\u4E00\u5C40\u540C\u573A\u6BD4",l,a+70,12,{bold:!1,color:u,shadow:!1});let f=a+96;n.fillStyle="rgba(255,255,255,0.06)",tt(n,l,f,h,70,10),n.fill(),se(n,e.finished?"\u597D\u53CB\u7684\u5B8C\u8D5B\u7528\u65F6":"\u597D\u53CB\u6CA1\u80FD\u8DD1\u5B8C",l+14,f+18,11,{bold:!1,color:"rgba(255,255,255,0.65)",shadow:!1}),se(n,e.finished?$t(e.endT):`\u6B62\u6B65 ${e.d} m`,l+12,f+46,e.finished?34:28,{shadow:!1}),se(n,e.finished?"\u6BD4 TA \u5148\u51B2\u7EBF\u5C31\u8D62":"\u8DD1\u5F97\u6BD4 TA \u8FDC\u5C31\u8D62",c-14,f+46,11.5,{align:"right",bold:!1,color:"#ffc247",shadow:!1}),["\u597D\u53CB\u4F1A\u4F5C\u4E3A\u53E6\u4E00\u540D\u8DD1\u8005\u51FA\u73B0\u5728\u8D5B\u9053\u4E0A\uFF0C","\u5F53\u65F6\u600E\u4E48\u53D8\u9053\u3001\u8D77\u8DF3\u3001\u6ED1\u94F2\uFF0C\u73B0\u5728\u5C31\u600E\u4E48\u8DD1\u3002","\u5DE6\u53F3\u6ED1\u53D8\u9053 \xB7 \u4E0A\u6ED1\u8DF3\u8DC3 \xB7 \u4E0B\u6ED1\u6ED1\u94F2"].forEach((_,m)=>se(n,_,l,f+96+m*20+(m===2?8:0),12,{bold:!1,color:m===2?"rgba(255,255,255,0.9)":u,shadow:!1}));let g=a+r-122;this._playButton(n,"accept","\u63A5 \u53D7 \u6311 \u6218",l,g,h,52),this._button(n,"decline","\u4EE5\u540E\u518D\u8BF4",l,g+62,h,42,!1),t.end()}_card(e,t,n){let i=(Oe-t)/2,r=Math.max(this.T+this.rowH+16,(this.Hd-n)/2-10);return e.fillStyle="rgba(24,31,59,0.96)",tt(e,i,r,t,n,18),e.fill(),e.strokeStyle="rgba(255,255,255,0.12)",e.lineWidth=1,e.stroke(),e.fillStyle=jt,tt(e,i+24,r,64,5,2),e.fill(),{cx0:i,cy0:r}}showLeaderboard(){this.screenMode="board",this.buttons=[];let e=this.layers.screen;e.mesh.visible=!0;let t=e.begin();t.fillStyle="rgba(8,10,12,0.66)",t.fillRect(0,0,Oe,this.Hd);let n=334,i=574,{cx0:r,cy0:o}=this._card(t,n,i),a=r+24,l=r+n-24;se(t,"\u548C\u597D\u53CB\u6BD4\u4E00\u6BD4",a,o+42,28,{shadow:!1}),se(t,"\u53EA\u7EDF\u8BA1\u672C\u5468\u8DD1\u8FC7\u7684\u5FAE\u4FE1\u597D\u53CB \xB7 \u5B8C\u8D5B\u6BD4\u7528\u65F6\uFF0C\u6CA1\u5B8C\u8D5B\u6BD4\u8DDD\u79BB",a,o+70,11,{bold:!1,color:"rgba(255,255,255,0.65)",shadow:!1});let c=Ni(),h=o+92;t.fillStyle="rgba(255,255,255,0.06)",tt(t,a,h,n-48,56,10),t.fill(),se(t,"\u6211\u7684\u672C\u5468\u6700\u4F73",a+14,h+28,12,{bold:!1,color:"rgba(255,255,255,0.7)",shadow:!1}),c.t>0?se(t,$t(c.t/1e3),l-14,h+28.5,26,{align:"right",shadow:!1}):se(t,c.d>0?`\u672A\u5B8C\u8D5B \xB7 ${c.d} m`:"\u672C\u5468\u8FD8\u6CA1\u8DD1",l-14,h+28.5,15,{align:"right",color:"rgba(255,255,255,0.75)",shadow:!1}),this._placeBoard(t,a,o+164,n-48,272);let u=o+i-122;this._button(t,"share","\u9080 \u8BF7 \u597D \u53CB",a,u,n-48,52,!0),this._button(t,"back","\u8FD4\u56DE",a,u+62,n-48,42,!1),e.end()}showResult(e){this.screenMode="result",this.buttons=[];let t=this.layers.screen;t.mesh.visible=!0;let n=t.begin(),i=this.Hd;n.fillStyle="rgba(8,10,12,0.6)",n.fillRect(0,0,Oe,i);let r=e.total>1&&!!e.standings,o=334,a=r?e.challenge:null,l=r?392+e.standings.length*27:572,{cx0:c,cy0:h}=this._card(n,o,l),u=c+24,f=c+o-24,d=()=>{e.weekBest&&(n.fillStyle="rgba(255,194,71,0.16)",tt(n,f-78,h+32,78,26,13),n.fill(),n.strokeStyle="#ffc247",n.lineWidth=1,n.stroke(),se(n,"\u672C\u5468\u6700\u4F73",f-39,h+45.5,12.5,{align:"center",color:"#ffc247",shadow:!1}))};if(e.finished){let M=r&&e.rank===1,E=a?a.won?"\u6311\u6218\u6210\u529F":"\u60DC\u8D25\u597D\u53CB":M?"\u8DD1\u5C71\u4E4B\u738B":"\u987A\u5229\u5B8C\u8D5B",T=a?a.text:M?"\u7B2C\u4E00\u4E2A\u51B2\u8FC7\u7EC8\u70B9\u7EBF":"\u7FFB\u8FC7\u4E86\u516D\u9053\u5C71\u6881";se(n,E,u,h+44,30,{shadow:!1}),se(n,T,u,h+72,12,{bold:!1,color:a?"#ffc247":"rgba(255,255,255,0.7)",shadow:!1}),r?(se(n,`${e.rank}`,f-22,h+50,58,{align:"right",color:e.rank===1?"#ffc247":jt,shadow:!1}),se(n,`/${e.total}`,f,h+62,16,{align:"right",color:"rgba(255,255,255,0.8)",shadow:!1})):d()}else se(n,"\u4F53\u529B\u8017\u5C3D",u,h+44,30,{shadow:!1,color:"#ff6b5a"}),se(n,`\u6B62\u6B65 ${Math.floor(e.distance)} m \xB7 ${a?a.text:Qe[e.stage].name}`,u,h+72,12,{bold:!1,color:"rgba(255,255,255,0.7)",shadow:!1}),r||!e.weekBest?se(n,"DNF",f,h+50,34,{align:"right",color:"rgba(255,255,255,0.35)",shadow:!1}):d();let g=h+104;n.fillStyle="rgba(255,255,255,0.06)",tt(n,u,g,o-48,70,10),n.fill(),se(n,e.finished?"\u5B8C\u8D5B\u7528\u65F6":"\u5DF2\u7528\u65F6\u95F4",u+14,g+18,11,{bold:!1,color:"rgba(255,255,255,0.65)",shadow:!1}),se(n,$t(e.time),u+12,g+46,34,{shadow:!1}),e.isRecord?(n.fillStyle=jt,tt(n,f-86,g+34,72,22,4),n.fill(),se(n,"\u65B0\u7EAA\u5F55",f-50,g+45.5,12,{align:"center",shadow:!1})):e.best&&(se(n,"\u4E2A\u4EBA\u6700\u4F73",f-14,g+18,11,{align:"right",bold:!1,color:"rgba(255,255,255,0.65)",shadow:!1}),se(n,$t(e.best),f-14,g+47,17,{align:"right",color:"rgba(255,255,255,0.85)",shadow:!1}));let _=g+86,m=[["\u5E73\u5747\u914D\u901F",Fc(e.avgSpeed)],["\u6700\u9AD8\u8FDE\u95EA",String(e.bestCombo)],["\u5DC5\u5CF0\u72B6\u6001",`${e.peaks||0} \u6B21`],["\u649E\u5230\u969C\u788D",`${e.hits} \u6B21`]],p=(o-48)/m.length;m.forEach(([M,E],T)=>{let R=u+p*T;se(n,M,R+2,_+10,10.5,{bold:!1,color:"rgba(255,255,255,0.6)",shadow:!1}),se(n,E,R+2,_+33,17,{shadow:!1})});let y=_+62;n.fillStyle="rgba(255,255,255,0.1)",n.fillRect(u,y-8,o-48,1);let x=h+l-122;if(!r){this._placeBoard(n,u,y,o-48,182);let M=(o-48-10)/2;this._playButton(n,"restart","\u518D \u8DD1 \u4E00 \u6B21",u,x,o-48,52),this._button(n,"share","\u6311\u6218\u597D\u53CB",u,x+62,M,42,!1),this._button(n,"home","\u8FD4\u56DE\u9996\u9875",u+M+10,x+62,M,42,!1),t.end();return}if(e.standings.forEach((M,E)=>{let T=y+12+E*27;M.me&&(n.fillStyle="rgba(255,106,19,0.16)",tt(n,u-6,T-12,o-36,24,5),n.fill()),se(n,String(E+1),u+4,T,14,{color:M.me?jt:"rgba(255,255,255,0.8)",shadow:!1}),n.fillStyle=M.color,n.beginPath(),n.arc(u+30,T,4.5,0,Math.PI*2),n.fill(),se(n,M.name,u+44,T,13.5,{bold:M.me,shadow:!1}),se(n,M.text,f,T,12.5,{align:"right",bold:!1,color:"rgba(255,255,255,0.8)",shadow:!1})}),this._hideBoard(),this._playButton(n,"restart",a?"\u518D \u6BD4 \u4E00 \u6B21":"\u518D \u8DD1 \u4E00 \u6B21",u,x,o-48,52),a){let M=(o-48-10)/2;this._button(n,"share","\u56DE\u656C\u597D\u53CB",u,x+62,M,42,!1),this._button(n,"home","\u8FD4\u56DE\u9996\u9875",u+M+10,x+62,M,42,!1)}else this._button(n,"home","\u8FD4\u56DE\u9996\u9875",u,x+62,o-48,42,!1);t.end()}};var gp=16,_p=30,l1=18,Gh=4,xp=6,c1=12,h1=450,Ga=class{constructor(){this.onSwipe=null,this.onDrag=null,this.onTap=null,this.onKey=null,this.touches=new Map,ue.onTouchStart(t=>{for(let n of t.changedTouches)this.touches.set(n.identifier,{x0:n.clientX,y0:n.clientY,t0:Date.now(),axis:null,dir:0,ex:0})}),ue.onTouchMove(t=>{for(let n of t.changedTouches){let i=this.touches.get(n.identifier);i&&this._move(i,n.clientX,n.clientY)}});let e=(t,n)=>{for(let i of t.changedTouches){let r=this.touches.get(i.identifier);if(!r||(this.touches.delete(i.identifier),r.axis!=="v"&&this._drag(0),!n||r.axis))continue;Math.hypot(i.clientX-r.x0,i.clientY-r.y0)<c1&&Date.now()-r.t0<h1&&this.onTap&&this.onTap(i.clientX,i.clientY)}};ue.onTouchEnd(t=>e(t,!0)),ue.onTouchCancel&&ue.onTouchCancel(t=>e(t,!1)),ue.onKeyDown&&ue.onKeyDown(t=>{let n=t.key||"",i={ArrowLeft:"left",a:"left",A:"left",ArrowRight:"right",d:"right",D:"right",ArrowUp:"up",w:"up",W:"up"," ":"up",ArrowDown:"down",s:"down",S:"down"};if(i[n]){this.onSwipe&&this.onSwipe(i[n]);return}let r={e:"gel",E:"gel",p:"pause",P:"pause",Escape:"pause",Enter:"confirm"};r[n]&&this.onKey&&this.onKey(r[n])})}_drag(e){this.onDrag&&this.onDrag(e)}_swipe(e){this.onSwipe&&this.onSwipe(e)}_move(e,t,n){if(e.axis==="v")return;if(e.axis==="h"){(t-e.ex)*e.dir>0&&(e.ex=t);let l=(e.ex-t)*e.dir;l>=_p?(e.dir=-e.dir,e.ex=t,this._drag(0),this._swipe(e.dir>0?"right":"left")):this._drag(-e.dir*Math.max(0,(l-xp)/(_p-xp)));return}let i=t-e.x0,r=n-e.y0,o=Math.abs(i),a=Math.abs(r);a>=l1&&a>o?(e.axis="v",this._drag(0),this._swipe(r>0?"down":"up")):o>=gp&&o>=a?(e.axis="h",e.dir=i>0?1:-1,e.ex=t,this._drag(0),this._swipe(i>0?"right":"left")):this._drag(o>a&&o>Gh?Math.sign(i)*Math.min(1,(o-Gh)/(gp-Gh)):0)}};var Wa=class{constructor(){this.ctx=null,this.enabled=!0,this.ready=!1,this.wind=null}unlock(){if(this.ready){this.ctx&&this.ctx.state==="suspended"&&this.ctx.resume&&this.ctx.resume();return}try{if(!ue.createWebAudioContext)return;this.ctx=ue.createWebAudioContext(),this.ctx.resume&&this.ctx.resume(),this.master=this.ctx.createGain(),this.master.gain.value=this.enabled?.9:0,this.master.connect(this.ctx.destination),this.noise=this._noiseBuffer(1.5),this.ready=!0,this._startWind()}catch(e){this.ctx=null,this.ready=!1}}setEnabled(e){this.enabled=e,this.master&&(this.master.gain.value=e?.9:0)}suspend(){try{this.ctx&&this.ctx.suspend&&this.ctx.suspend()}catch(e){}}resume(){try{this.ctx&&this.ctx.resume&&this.ctx.resume()}catch(e){}}_noiseBuffer(e){let t=this.ctx.sampleRate||44100,n=this.ctx.createBuffer(1,Math.floor(t*e),t),i=n.getChannelData(0);for(let r=0;r<i.length;r++)i[r]=Math.random()*2-1;return n}_startWind(){try{let e=this.ctx.createBufferSource();e.buffer=this.noise,e.loop=!0;let t=this.ctx.createBiquadFilter();t.type="lowpass",t.frequency.value=420;let n=this.ctx.createGain();n.gain.value=.05,e.connect(t),t.connect(n),n.connect(this.master),e.start(),this.wind={gain:n,filter:t}}catch(e){}}setSpeed(e){if(this.wind)try{this.wind.gain.gain.value=.035+.11*e,this.wind.filter.frequency.value=320+900*e}catch(t){}}_burst({freq:e=800,q:t=1,type:n="lowpass",dur:i=.1,gain:r=.3,rate:o=1,sweep:a=0}){if(!(!this.ready||!this.enabled))try{let l=this.ctx.currentTime,c=this.ctx.createBufferSource();c.buffer=this.noise,c.playbackRate.value=o;let h=this.ctx.createBiquadFilter();h.type=n,h.frequency.value=e,h.Q.value=t,a&&h.frequency.linearRampToValueAtTime(Math.max(40,e+a),l+i);let u=this.ctx.createGain();u.gain.setValueAtTime(r,l),u.gain.exponentialRampToValueAtTime(8e-4,l+i),c.connect(h),h.connect(u),u.connect(this.master),c.start(l,Math.random()*.8),c.stop(l+i+.03)}catch(l){}}_tone({freq:e=440,to:t=0,dur:n=.15,gain:i=.2,type:r="sine",delay:o=0}){if(!(!this.ready||!this.enabled))try{let a=this.ctx.currentTime+o,l=this.ctx.createOscillator();l.type=r,l.frequency.setValueAtTime(e,a),t&&l.frequency.exponentialRampToValueAtTime(t,a+n);let c=this.ctx.createGain();c.gain.setValueAtTime(8e-4,a),c.gain.linearRampToValueAtTime(i,a+.012),c.gain.exponentialRampToValueAtTime(8e-4,a+n),l.connect(c),c.connect(this.master),l.start(a),l.stop(a+n+.03)}catch(a){}}step(e){this._burst({freq:e?190:230,dur:.09,gain:.42}),this._burst({freq:2600,type:"bandpass",q:.8,dur:.05,gain:.05})}jump(){this._burst({freq:500,type:"bandpass",q:.9,dur:.22,gain:.16,sweep:900})}land(){this._burst({freq:160,dur:.14,gain:.6})}slide(){this._burst({freq:1500,type:"bandpass",q:.6,dur:.5,gain:.2,sweep:-900})}lane(){this._burst({freq:900,type:"bandpass",q:1.2,dur:.08,gain:.08})}hit(){this._tone({freq:120,to:45,dur:.3,gain:.6}),this._burst({freq:700,dur:.22,gain:.5})}gel(){this._tone({freq:660,dur:.1,gain:.2,type:"triangle"}),this._tone({freq:990,dur:.16,gain:.2,type:"triangle",delay:.07})}water(){this._tone({freq:380,to:620,dur:.09,gain:.22}),this._tone({freq:460,to:820,dur:.11,gain:.22,delay:.09})}pole(){this._tone({freq:1560,dur:.07,gain:.14,type:"square"}),this._tone({freq:2080,dur:.12,gain:.12,type:"square",delay:.06})}shield(){this._tone({freq:1240,to:620,dur:.22,gain:.2,type:"square"}),this._burst({freq:1800,type:"bandpass",q:1.5,dur:.16,gain:.3})}peak(){[523,659,784,1047,1319].forEach((e,t)=>this._tone({freq:e,dur:.22,gain:.18,type:"triangle",delay:t*.07})),this._burst({freq:600,type:"bandpass",q:.7,dur:.9,gain:.2,sweep:2600})}smash(){this._tone({freq:150,to:60,dur:.2,gain:.5}),this._burst({freq:2200,type:"bandpass",q:.6,dur:.28,gain:.4,sweep:-1500})}boost(){this._tone({freq:330,to:880,dur:.35,gain:.18,type:"triangle"}),this._burst({freq:800,type:"bandpass",q:.8,dur:.4,gain:.14,sweep:1600})}beep(e){this._tone({freq:e?1040:620,dur:e?.45:.16,gain:.25,type:"square"})}stage(){this._tone({freq:523,dur:.14,gain:.16,type:"triangle"}),this._tone({freq:784,dur:.22,gain:.16,type:"triangle",delay:.11})}finish(){[523,659,784,1047].forEach((e,t)=>this._tone({freq:e,dur:.3,gain:.2,type:"triangle",delay:t*.13}))}fail(){[392,330,262].forEach((e,t)=>this._tone({freq:e,dur:.32,gain:.2,type:"triangle",delay:t*.18}))}};var fi=90,u1=`
attribute float aSize;
attribute float aAlpha;
uniform float uScale;
varying float vAlpha;
void main() {
  vAlpha = aAlpha;
  vec4 mv = modelViewMatrix * vec4(position, 1.0);
  gl_Position = projectionMatrix * mv;
  gl_PointSize = aSize * uScale / max(0.1, -mv.z);
}`,f1=`
uniform vec3 uColor;
varying float vAlpha;
void main() {
  vec2 p = abs(floor(gl_PointCoord * 5.0) - 2.0);
  float a = (p.x+p.y < 3.5 ? 1.0 : 0.0) * vAlpha;
  if (a < 0.01) discard;
  gl_FragColor = vec4(uColor, a);
  #include <tonemapping_fragment>
  #include <colorspace_fragment>
}`,Xa=class{constructor(e){this.pos=new Float32Array(fi*3),this.size=new Float32Array(fi),this.alpha=new Float32Array(fi),this.vel=new Float32Array(fi*3),this.life=new Float32Array(fi),this.maxLife=new Float32Array(fi),this.baseSize=new Float32Array(fi),this.cursor=0;let t=new xt;t.setAttribute("position",new $e(this.pos,3).setUsage(wn)),t.setAttribute("aSize",new $e(this.size,1).setUsage(wn)),t.setAttribute("aAlpha",new $e(this.alpha,1).setUsage(wn)),this.uniforms={uColor:{value:new fe(.55,.47,.36)},uScale:{value:600}},this.points=new Ks(t,new Et({uniforms:this.uniforms,vertexShader:u1,fragmentShader:f1,transparent:!0,depthWrite:!1,fog:!1})),this.points.frustumCulled=!1,this.points.renderOrder=3,e.add(this.points)}setTint(e,t){this.uniforms.uColor.value.setRGB(.5,.42,.32).lerp(e,.35).multiply(t).multiplyScalar(1.5)}setViewport(e,t){this.uniforms.uScale.value=e/(2*Math.tan(t*Math.PI/360))}emit(e,t,n,i,r=.25,o=1){for(let a=0;a<i;a++){let l=this.cursor;this.cursor=(this.cursor+1)%fi,this.pos[l*3]=e+(Math.random()-.5)*r,this.pos[l*3+1]=t+Math.random()*.1,this.pos[l*3+2]=n+(Math.random()-.5)*r,this.vel[l*3]=(Math.random()-.5)*1.2*o,this.vel[l*3+1]=(.4+Math.random()*.9)*o,this.vel[l*3+2]=(Math.random()-.5)*1.2*o+1.5,this.maxLife[l]=this.life[l]=.45+Math.random()*.5,this.baseSize[l]=(.06+Math.random()*.12)*(.7+o*.3)}}update(e){for(let n=0;n<fi;n++){if(this.life[n]<=0){this.alpha[n]=0;continue}this.life[n]-=e;let i=1-Math.max(0,this.life[n])/this.maxLife[n];this.pos[n*3]+=this.vel[n*3]*e,this.pos[n*3+1]+=this.vel[n*3+1]*e,this.pos[n*3+2]+=this.vel[n*3+2]*e,this.vel[n*3+1]-=1.2*e,this.size[n]=this.baseSize[n]*(.6+i*1.8),this.alpha[n]=.68*(1-i)*Math.min(1,i*8)}let t=this.points.geometry.attributes;t.position.needsUpdate=!0,t.aSize.needsUpdate=!0,t.aAlpha.needsUpdate=!0}};var cr=56,Wh=46,d1=1.7,p1=.09,m1=`
attribute float aAlpha;
varying float vAlpha;
void main() {
  vAlpha = aAlpha;
  gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
}`,g1=`
uniform float uOpacity;
varying float vAlpha;
void main() {
  gl_FragColor = vec4(vec3(1.0), vAlpha * uOpacity);
}`,qa=class{constructor(e){this.pos=new Float32Array(cr*12),this.alpha=new Float32Array(cr*4);let t=[];for(let i=0;i<cr;i++){let r=i*4;t.push(r,r+1,r+2,r+2,r+1,r+3)}let n=new xt;n.setAttribute("position",new $e(this.pos,3).setUsage(wn)),n.setAttribute("aAlpha",new $e(this.alpha,1).setUsage(wn)),n.setIndex(t),this.uniforms={uOpacity:{value:0}},this.mesh=new Xe(n,new Et({uniforms:this.uniforms,vertexShader:m1,fragmentShader:g1,transparent:!0,depthWrite:!1,side:Mt})),this.mesh.frustumCulled=!1,this.mesh.matrixAutoUpdate=!1,this.mesh.visible=!1,e.add(this.mesh),this.lines=[];for(let i=0;i<cr;i++)this.lines.push(this.spawn({},!0));this.level=0}spawn(e,t){let n=Math.PI/3+Math.random()*(Math.PI*4/3),i=1.6+Math.random()*3.4;return e.x=Math.sin(n)*i*.6,e.y=-Math.cos(n)*i,e.z=t?-2-Math.random()*Wh:-Wh-Math.random()*10,e.w=.035+Math.random()*.04,e.len=.7+Math.random()*.6,e.a=.5+Math.random()*.5,e}update(e,t,n,i,r){if(this.level+=(r-this.level)*Math.min(1,t*3),this.mesh.visible=this.level>.01,!this.mesh.visible)return;this.uniforms.uOpacity.value=Math.min(1,this.level*1.3)*.7,n.updateMatrixWorld(),this.mesh.matrix.copy(n.matrixWorld),this.mesh.matrixWorldNeedsUpdate=!0;let o=i*d1,a=Math.round(cr*(.3+.7*this.level)),l=this.pos,c=this.alpha;for(let u=0;u<cr;u++){let f=this.lines[u];f.z+=o*e;let d=f.len*o*p1;f.z-d>-.5&&this.spawn(f,!1);let g=f.z,_=f.z-d,m=Math.hypot(f.x,f.y),p=-f.y/m*f.w,y=f.x/m*f.w,x=Math.min(1,Math.max(0,(Wh+10+g)/12)),M=u<a?f.a*x:0,E=u*12;l[E]=f.x+p,l[E+1]=f.y+y,l[E+2]=g,l[E+3]=f.x-p,l[E+4]=f.y-y,l[E+5]=g,l[E+6]=f.x+p*.3,l[E+7]=f.y+y*.3,l[E+8]=_,l[E+9]=f.x-p*.3,l[E+10]=f.y-y*.3,l[E+11]=_,c[u*4]=c[u*4+1]=M,c[u*4+2]=c[u*4+3]=0}let h=this.mesh.geometry.attributes;h.position.needsUpdate=!0,h.aAlpha.needsUpdate=!0}};var vp=1,Yr=40,Ka=.02,Mp=.5,_1=400,Ya=le.accel,Yh=36*36-1,bp="abc",ki="abcjsfn",Xh=Math.floor(Yh/ki.length),qh=s=>{let e=Math.max(0,Math.min(Yh,Math.round(s)));return(e<36?"0":"")+e.toString(36)},yp=(s,e)=>parseInt(s.substr(e,2),36),$a=class{constructor(){this.start(0,!1)}start(e,t){this.seed=e,this.tutorial=!!t,this.cps=[],this.events=[],this.on=!0}mark(e,t){if(!this.on)return;let n=Math.floor(2e3/Yr);for(;this.cps.length<n&&e>=(this.cps.length+1)*Yr;)this.cps.push(t)}lane(e,t){this.event(bp[e+1],t)}event(e,t){!this.on||this.events.length>=_1||this.events.push({s:Math.max(0,t),code:e})}end(e,t,n){return this.on=!1,x1({seed:this.seed,tutorial:this.tutorial,finished:e,t:Math.round(t*1e3),d:Math.floor(Math.min(2e3,Math.max(0,n))),cps:this.cps,events:this.events})}};function x1(s){let e="",t=0;for(let o of s.cps){let a=Math.max(1,Math.min(Yh,Math.round(o/Ka)-t));e+=qh(a),t+=a}let n="",i=0;for(let o of s.events){let a=Math.round(o.s/Mp);for(;a-i>Xh;)n+=qh(Xh*ki.length+ki.indexOf("n")),i+=Xh;a=Math.max(a,i),n+=qh((a-i)*ki.length+ki.indexOf(o.code)),i=a}let r=(s.tutorial?1:0)+(s.finished?2:0);return[vp,s.seed.toString(36),r,s.t.toString(36),s.d.toString(36),e,n].join(".")}function Sp(s){let e={ok:!1,reason:"bad"};if(typeof s!="string"||!/^[0-9a-z.]+$/.test(s)||s.length>4e3)return e;let t=s.split(".");if(t.length!==7)return e;if(parseInt(t[0],10)!==vp)return{ok:!1,reason:"version"};let n=parseInt(t[1],36),i=parseInt(t[2],10),r=parseInt(t[3],36),o=parseInt(t[4],36),a=t[5],l=t[6];if(!(n>0)||!(i>=0&&i<=3)||!(r>0)||!(o>=0&&o<=2e3)||a.length%2||l.length%2||a.length/2>2e3/Yr)return e;let c=(i&2)!==0,h=[0],u=[0],f=0;for(let x=0;x<a.length;x+=2){let M=yp(a,x);if(!(M>=1))return e;f+=M,h.push(h.length*Yr),u.push(f*Ka)}let d=r/1e3,g=c?2e3:o,_=h[h.length-1],m=u[u.length-1];if(c){if(_!==2e3||Math.abs(m-d)>1)return e;u[u.length-1]=Math.max(d,u[u.length-2]+Ka)}else{if(g<_||g-_>Yr+1||d<m-.05)return e;g>_&&d>m+Ka&&(h.push(g),u.push(d))}let p=[],y=0;for(let x=0;x<l.length;x+=2){let M=yp(l,x);if(!(M>=0))return e;let E=ki[M%ki.length];y+=Math.floor(M/ki.length),E!=="n"&&p.push({s:y*Mp,code:E})}return{ok:!0,rec:{seed:n,tutorial:(i&1)!==0,finished:c,t:r,d:o,endT:d,endS:g,ps:h,pt:u,events:p}}}var Za=class{constructor(e){this.rec=e,this.reset()}reset(){this.i=1,this.e=0;let{ps:e,pt:t}=this.rec;if(this.v0=0,e.length>1){let n=t[1]*t[1]-2*e[1]/Ya;n>0&&(this.v0=Ya*(t[1]-Math.sqrt(n)))}}at(e){let{ps:t,pt:n}=this.rec,i=t.length;for(;this.i<i-1&&n[this.i]<=e;)this.i++;let r=Math.min(this.i,i-1);if(i<2||e>=n[i-1])return t[i-1];if(r===1&&this.v0>0){let a=this.v0/Ya;return e<a?.5*Ya*e*e:this.v0*(e-a*.5)}let o=(e-n[r-1])/(n[r]-n[r-1]);return t[r-1]+(t[r]-t[r-1])*Math.max(0,Math.min(1,o))}next(e){let t=this.rec.events;return this.e<t.length&&t[this.e].s<=e?t[this.e++]:null}};function Tp(s){let e=bp.indexOf(s);return e<0?null:e-1}var y1=6.15,v1=2.75,wp=66,hr={lead:{lane:.7,jump:.36,slide:.36},ramp:.2,resume:.35,text:{lane:["\u524D\u65B9\u843D\u77F3","\u5DE6\u53F3\u6ED1\u52A8","\u6362\u5230\u65C1\u8FB9\u7684\u8DD1\u7EBF\u7ED5\u8FC7\u53BB"],jump:["\u5C31\u662F\u73B0\u5728","\u4E0A\u6ED1\u8DF3\u8DC3","\u5012\u6728\u5230\u4E86\u8DDF\u524D\u518D\u8DF3\uFF0C\u8DF3\u65E9\u4E86\u4F1A\u63D0\u524D\u843D\u5730"],slide:["\u5C31\u662F\u73B0\u5728","\u4E0B\u6ED1\u6ED1\u94F2","\u6811\u5E72\u5230\u4E86\u8DDF\u524D\u518D\u6ED1\uFF0C\u6ED1\u65E9\u4E86\u4F1A\u63D0\u524D\u8D77\u8EAB"]},praise:{lane:"\u5DE6\u53F3\u6ED1\u52A8\u5C31\u80FD\u53D8\u9053",jump:"\u8BB0\u4F4F\u8FD9\u4E2A\u8DDD\u79BB\uFF1A\u5012\u6728\u5230\u8DDF\u524D\u518D\u8DF3",slide:"\u8BB0\u4F4F\u8FD9\u4E2A\u8DDD\u79BB\uFF1A\u6811\u5E72\u5230\u8DDF\u524D\u518D\u6ED1"}};function Ep(s){return li(s,t=>t.speed,80)*Vt(1-nr(s)*1.1,.8,1.12)}function M1(s){let e=ss(256,96),t=e.getContext("2d");t.fillStyle="rgba(18,20,23,0.82)",t.fillRect(8,14,240,68),t.strokeStyle="rgba(255,255,255,0.35)",t.lineWidth=2,t.strokeRect(8,14,240,68),t.fillStyle="#ffffff",t.font='bold 44px "PingFang SC", "Helvetica Neue", sans-serif',t.textAlign="center",t.textBaseline="middle",t.fillText(s,128,50);let n=new Hn(e);return n.colorSpace=bt,n.generateMipmaps=!1,n.minFilter=dt,n}var ja=class{constructor(e,t){this.renderer=e,this.screen=t,this.scene=new Ws,this.camera=new Lt(wp,t.width/t.height,.3,2400),this.camPos=new C,this.camLook=new C,this.camOff=new C,this.focus=new C,this.shake=0,this.time=0,this.env=new La(this.scene),this.terrain=new Aa(this.scene),this.obstacles=new ka(this.scene),this.dust=new Xa(this.scene),this.speedLines=new qa(this.scene),this.props=Sa(),this.scene.add(Uh(7,"START")),this.scene.add(Uh(2e3,"FINISH"));for(let n of _n)this.scene.add(up(n));this.aura=Nh(5817599,3.4,.5),this.aura.visible=!1,this.scene.add(this.aura),this.player={runner:null,s:0,speed:0,lane:0,laneX:0,follow:0,y:0,jumpT:-1,fastFall:!1,slideT:0,slideDur:le.slideDuration,queuedSlide:!1,stamina:100,gels:0,hydration:0,shield:0,combo:0,bestCombo:0,hits:0,peaks:0,invuln:0,boostT:0,peakT:0,burstT:0,rowPtr:0,itemPtr:0},this.baseRivals=er.map(n=>({cfg:n,runner:null,s:n.start,speed:0,lane:n.lane,laneX:n.lane*1.7,y:0,jumpT:-1,slideT:0,rowPtr:0,finishTime:0})),this.ghost={cfg:{name:Ii.name,model:"ghost",color:Ii.color,lane:0,start:0},ghost:!0,runner:null,replay:null,s:0,speed:0,lane:0,laneX:0,side:0,y:0,jumpT:-1,fastFall:!1,queuedSlide:!1,slideT:0,rowPtr:0,finishTime:0,out:!1},this.rivals=this.baseRivals.slice(),this.challenge=null,this.incoming=null,this.lastChallenge="",this.declined=!1,this.wantChallenge=!1,this.rec=new $a,this.hud=new Va(t),this.world=new va(this.hud),this.audio=new Wa,Id(n=>n?this.onHide():this.onShow()),this.input=new Ga,this.input.onSwipe=n=>this.onSwipe(n),this.input.onDrag=n=>this.onDrag(n),this.input.onTap=(n,i)=>this.onTap(n,i),this.input.onKey=n=>this.onKey(n),this.best=Gn("best",0)||0,this.runs=Gn("runs",this.best?1:0)||0,this.soundOn=Gn("sound",1)!==0,this.audio.setEnabled(this.soundOn),this.hud.soundOn=this.soundOn,this.autopilot=!!Kt.autopilot,this.assets="loading",sp(e),this.lessons=Kt.tutorial===1?{}:Gn("lessons",null)||(this.best?{lane:!0,jump:!0,slide:!0}:{}),this.coach=null,this.state="title",this.paused=!1,this.raceTime=0,this.worldTime=0,this.countdown=0,this.endTimer=0,this.stage=0,this.hitFlash=0,this.stepAlt=!1,this.frame=0,this.resize(t),this.resetRace(),this.toTitle(),this.loadRunners(),ma(n=>this.receiveQuery(n&&n.query)),this.receiveQuery(xd())}resize(e){this.screen=e,this.camera.aspect=e.width/e.height,this.baseFov=Vt(wp+(.5-this.camera.aspect)*30,52,74),this.camera.fov=this.baseFov,this.camera.updateProjectionMatrix(),this.world.resize(e.width,e.height),this.dust.setViewport(this.world.target.height,this.camera.fov),(this.hud.W!==e.width||this.hud.H!==e.height)&&(this.hud.resize(e),this.refreshScreen())}refreshScreen(){this.state==="title"?this.hud.screenMode==="board"?this.hud.showLeaderboard():this.hud.screenMode==="help"?this.hud.showHelp():this.hud.screenMode==="challenge"&&this.incoming?this.hud.showChallenge(this.incoming):this.hud.showTitle(this.best,this.assets):this.paused?this.hud.showPause():this.result&&(this.state==="finished"||this.state==="failed")&&this.endTimer<=0&&this.hud.showResult(this.result),this.state!=="title"&&this.hud.setRaceHudVisible(!0)}loadRunners(){this.assets="loading",this.state==="title"&&this.hud.showTitle(this.best,this.assets),rp([Oc,...er.map(e=>e.model),`ghost=${Ii.model}`]).then(e=>{let t=(n,i,r,o)=>{let a=new Fa(e,i,{phase:r});a.root.rotation.order="YXZ",o&&a.addNameTag(M1(o),2.6666666666666665),this.scene.add(a.root),n.runner=a};t(this.player,Oc,0,null),this.baseRivals.forEach((n,i)=>t(n,n.cfg.model,(i+1)*.27,n.cfg.name)),t(this.ghost,"ghost",.5,Ii.name),this.ghost.runner.root.visible=!1,this.assets="ready",this.animateRunners(0)}).catch(e=>{console.error("[mountain-dash] \u4EBA\u7269\u7D20\u6750\u52A0\u8F7D\u5931\u8D25",e),this.assets="error"}).then(()=>{this.state==="title"&&this.hud.screenMode==="title"&&this.hud.showTitle(this.best,this.assets),this.maybeShowChallenge()})}receiveQuery(e){let t=e&&e.c;if(typeof t!="string"||!t||t===this.lastChallenge)return;this.lastChallenge=t;let n=Sp(t);if(!n.ok){Qs(n.reason==="version"?"\u8FD9\u4E2A\u6311\u6218\u6765\u81EA\u65E7\u7248\u672C\uFF0C\u5DF2\u7ECF\u5931\u6548\u4E86":"\u8FD9\u4E2A\u6311\u6218\u6253\u4E0D\u5F00\u4E86\uFF0C\u8BA9\u597D\u53CB\u518D\u53D1\u4E00\u6B21\u5427");return}this.incoming=n.rec,this.setDeclined(!1),this.maybeShowChallenge()}maybeShowChallenge(){this.incoming&&!this.declined&&this.state==="title"&&this.assets==="ready"&&this.hud.screenMode==="title"&&this.hud.showChallenge(this.incoming)}setDeclined(e){this.declined=e,this.hud.pendingChallenge=e&&!!this.incoming}challengeOutcome(e){let t=this.challenge;if(!t)return null;let n=Math.floor(this.player.s);if(e&&t.finished){let i=this.raceTime-t.endT;return{won:i<0,text:`\u6BD4\u597D\u53CB${i<0?"\u5FEB":"\u6162"}\u4E86 ${Math.abs(i).toFixed(2)} \u79D2`}}return e?{won:!0,text:`\u597D\u53CB\u6B62\u6B65 ${t.d} m`}:t.finished?{won:!1,text:`\u597D\u53CB\u7528\u65F6 ${$t(t.endT)}`}:{won:n>t.d,text:n>t.d?`\u6BD4\u597D\u53CB\u591A\u8DD1\u4E86 ${n-t.d} \u7C73`:`\u6BD4\u597D\u53CB\u5C11\u8DD1\u4E86 ${t.d-n} \u7C73`}}resetRace(){let e=this.challenge,t=e?e.seed:typeof Kt.seed=="number"?Kt.seed:((Date.now()&16777215^Math.floor(Math.random()*2147483647))>>>0)+1,n=e?e.tutorial:Kt.tutorial!==void 0?!!Kt.tutorial:!this.lessonsDone()&&!this.autopilot;this.coach=null,this.hud.hideCoach(!0),this.seed=t,this.tutorialOn=n,this.course=hp(t,{tutorial:n}),this.obstacles.reset(this.course);let i=this.player;for(Object.assign(i,{s:typeof Kt.startAt=="number"&&!e?Kt.startAt:0,speed:0,lane:0,laneX:0,follow:0,y:0,jumpT:-1,fastFall:!1,slideT:0,slideDur:le.slideDuration,queuedSlide:!1,jumpAt:-1e9,slideAt:-1e9,stamina:100,gels:0,hydration:0,shield:0,combo:0,bestCombo:0,hits:0,peaks:0,invuln:0,boostT:0,peakT:0,burstT:0,rowPtr:0,itemPtr:0});i.rowPtr<this.course.rows.length&&this.course.rows[i.rowPtr].s<i.s+30;)i.rowPtr++;for(;i.itemPtr<this.course.items.length&&this.course.items[i.itemPtr].s<i.s+30;)i.itemPtr++;for(this.aidPtr=0;this.aidPtr<_n.length&&_n[this.aidPtr]<i.s+30;)this.aidPtr++;let r=this.ghost;this.rivals=e?this.baseRivals.concat(r):this.baseRivals.slice(),this.rivals.forEach(a=>{Object.assign(a,{s:i.s+a.cfg.start,speed:0,lane:a.cfg.lane,laneX:a.cfg.lane*1.7,y:0,jumpT:-1,slideT:0,rowPtr:i.rowPtr,finishTime:0}),a.runner&&a.runner.reset()}),Object.assign(r,{replay:e?new Za(e):null,side:Ii.side,fastFall:!1,queuedSlide:!1,out:!1}),r.runner&&(r.runner.root.visible=!!e),i.runner&&(i.runner.reset(),i.runner.root.visible=!0),this.raceTime=0,this.worldTime=0;let o=Ni();this.weekText=o.t>0?`\u672C\u5468\u6700\u4F73 ${$t(o.t/1e3)}`:o.d>0?`\u672C\u5468\u6700\u8FDC ${o.d} m`:"\u672C\u5468\u9996\u8DD1",this.stage=Di(i.s),this.result=null,this.endTimer=0,this.hitFlash=0,this.shake=0,this.terrain.rebuildAll(i.s),this.snapCamera=!0}toTitle(){this.state="title",this.paused=!1,this.hud.setRaceHudVisible(!1),this.hud.clearToast(),this.hud.showTitle(this.best,this.assets),this.maybeShowChallenge()}tryStart(){if(this.autopilot||kh()){this.startCountdown();return}(Pt.refill==="ad"?Nd:Cd)(t=>{if(t==="cancelled"){Qs("\u8F6C\u53D1\u7ED9\u597D\u53CB\u540E\u624D\u80FD\u518D\u8DD1\u4E00\u5C40");return}if(t==="skipped"){Qs("\u5B8C\u6574\u770B\u5B8C\u89C6\u9891\u624D\u80FD\u518D\u8DD1\u4E00\u5C40");return}if(t==="unavailable"){if(!Pt.freeOnAdError){Qs("\u6682\u65F6\u6CA1\u6709\u53EF\u4EE5\u64AD\u653E\u7684\u89C6\u9891\uFF0C\u8BF7\u7A0D\u540E\u518D\u8BD5");return}Qs("\u89C6\u9891\u6682\u65F6\u653E\u4E0D\u51FA\u6765\uFF0C\u8FD9\u4E00\u5C40\u514D\u8D39\u9001\u4F60")}pp(),kh()?this.startCountdown():this.refreshScreen()})}startCountdown(){this.audio.unlock(),this.wantChallenge&&this.incoming&&(this.challenge=this.incoming,this.incoming=null,this.setDeclined(!1)),this.wantChallenge=!1,this.resetRace(),this.state="countdown",this.paused=!1,this.countdown=3.2,this.lastCount=4,this.hud.hideScreen(),this.hud.setRaceHudVisible(!0),this.hud._topAcc=1}startRace(){this.state="running",this.rec.start(this.seed,this.tutorialOn),this.autopilot||Un("runs",++this.runs),this.hud.toast("GO!","\u6ED1\u52A8\u5C4F\u5E55\u63A7\u5236\u8DD1\u8005",{size:64,color:"#ff8a2b",duration:1.1}),this.audio.beep(!0)}togglePause(){this.state!=="running"&&this.state!=="countdown"||(this.paused=!this.paused,this.player.follow=0,this.paused?(this.hud.showPause(),this.audio.suspend()):(this.hud.hideScreen(),this.audio.resume()))}onHide(){(this.state==="running"||this.state==="countdown")&&!this.paused?this.togglePause():this.audio.suspend()}onShow(){this.paused||this.audio.resume(),this.state==="title"&&this.hud.screenMode==="title"&&this.hud.showTitle(this.best,this.assets)}finishRace(){let e=this.player;this.state="finished",this.endTimer=3.5;let n=this.rivals.filter(l=>l.ghost?l.replay.rec.finished&&l.replay.rec.endT<this.raceTime:l.finishTime>0).length+1,i=!this.autopilot&&(!this.best||this.raceTime<this.best);i&&(this.best=this.raceTime,Un("best",this.best)),this.finalRank=n;let r=this.submitWeek(!0),o=this.challengeOutcome(!0);this.result={finished:!0,time:this.raceTime,rank:n,total:this.rivals.length+1,avgSpeed:2e3/this.raceTime,bestCombo:e.bestCombo,hits:e.hits,peaks:e.peaks,distance:2e3,stage:Qe.length-1,best:this.best,isRecord:i,weekBest:r,challenge:o};let a=o?o.won?"\u51B2\u7EBF\uFF01\u8D62\u4E86\u597D\u53CB":"\u51B2\u7EBF\uFF01":this.rivals.length?n===1?"\u51B2\u7EBF\uFF01\u7B2C 1 \u540D":`\u51B2\u7EBF\uFF01\u7B2C ${n} \u540D`:r?"\u51B2\u7EBF\uFF01\u672C\u5468\u6700\u4F73":"\u51B2\u7EBF\uFF01";this.hud.toast(a,$t(this.raceTime),{size:36,color:"#ffc247",duration:2.3}),this.audio.finish(),Li(!0)}failRace(){let e=this.player;this.state="failed",this.endTimer=3;let t=this.submitWeek(!1),n=this.challengeOutcome(!1);this.result={finished:!1,time:this.raceTime,rank:0,total:this.rivals.length+1,avgSpeed:e.s/Math.max(1,this.raceTime),bestCombo:e.bestCombo,hits:e.hits,peaks:e.peaks,distance:e.s,stage:this.stage,best:this.best,isRecord:!1,weekBest:t,challenge:n},this.hud.toast("\u4F53\u529B\u8017\u5C3D","\u8DD1\u4E0D\u52A8\u4E86\u2026",{size:40,color:"#ff6b5a",duration:1.9}),this.audio.fail(),Li(!0)}submitWeek(e){let t=this.rec.end(e,this.raceTime,this.player.s);return this.autopilot?!1:Sd(e,this.raceTime,this.player.s,t).improved}buildStandings(){let e=this.player,t=this.rivals.map(n=>{let i={name:n.cfg.name,me:!1,color:"#"+n.cfg.color.toString(16).padStart(6,"0"),time:n.finishTime>0?n.finishTime:1/0,s:n.s};if(n.ghost){let r=n.replay.rec;i.time=r.finished?r.endT:1/0,i.s=r.endS,i.out=!r.finished}return i});return t.push({name:"\u4F60",me:!0,color:"#e8521c",time:this.result.finished?this.raceTime:1/0,s:this.result.finished?e.s:this.result.distance}),t.sort((n,i)=>n.time!==i.time?n.time-i.time:i.s-n.s),t.forEach(n=>{n.time<1/0?n.text=$t(n.time):n.me||n.out?n.text=`\u672A\u5B8C\u8D5B \xB7 ${Math.floor(n.s)} m`:n.text=`\u8FD8\u5728\u8DEF\u4E0A \xB7 ${Math.floor(Math.min(2e3,n.s))} m`}),t}onSwipe(e){this.audio.unlock(),!(this.state!=="running"||this.paused||this.autopilot)&&this.act(e)}onDrag(e){this.player.follow=this.state==="running"&&!this.paused&&!this.autopilot?e:0}laneTarget(){let e=this.player,t=1.7+.3;return Vt(e.lane*1.7+e.follow*le.laneFollow*1.7,-t,t)}moveLane(e,t,n){let i=t-e.laneX,r=Vt(Math.abs(i)*le.laneSnap,le.laneMinSpeed,le.laneSpeed);e.laneX+=Vt(i,-r*n,r*n)}act(e){let t=this.coach&&this.coach.phase!=="go"?this.coach:null;if(t&&t.dirs.indexOf(e)<0){this.hud.nudgeCoach();return}this.doAct(e),t&&this.coachPassed()}doAct(e){let t=this.player;if(e==="left"||e==="right"){let n=Vt(t.lane+(e==="left"?-1:1),-1,1);n!==t.lane&&(t.lane=n,this.rec.lane(n,t.s),this.audio.lane())}else e==="up"?t.jumpT<0&&(t.jumpT=0,t.jumpAt=t.s,t.fastFall=!1,t.slideT=0,t.queuedSlide=!1,this.rec.event("j",t.s),this.audio.jump()):e==="down"&&(t.jumpT>=0?(t.fastFall=!0,t.queuedSlide=!0,this.rec.event("f",t.s)):(t.slideT=t.slideDur=le.slideDuration,t.slideAt=t.s,this.rec.event("s",t.s),this.audio.slide()))}onTap(e,t){this.audio.unlock();let n=this.hud.hitTest(e,t);n&&this.press(n)}onKey(e){this.audio.unlock(),e==="gel"?this.press("gel"):e==="pause"?(this.state==="running"||this.state==="countdown")&&this.togglePause():e==="confirm"&&(this.hud.screenMode==="board"||this.hud.screenMode==="help"?this.press("back"):this.hud.screenMode==="challenge"?this.press("accept"):this.state==="title"?this.press(this.assets==="error"?"retry":"start"):this.paused?this.press("resume"):this.hud.screenMode==="result"&&this.press("restart"))}press(e){switch(e){case"start":case"restart":this.assets==="ready"&&this.tryStart();break;case"retry":this.assets==="error"&&this.loadRunners();break;case"accept":this.incoming&&this.assets==="ready"&&(this.wantChallenge=!0,this.tryStart());break;case"decline":this.wantChallenge=!1,this.setDeclined(!0),this.state==="title"&&this.hud.showTitle(this.best,this.assets);break;case"challenge":this.incoming&&this.state==="title"&&this.hud.showChallenge(this.incoming);break;case"home":this.challenge=null,this.resetRace(),this.toTitle();break;case"resume":this.paused&&this.togglePause();break;case"pause":this.togglePause();break;case"sound":this.soundOn=!this.soundOn,this.hud.soundOn=this.soundOn,this.audio.setEnabled(this.soundOn),Un("sound",this.soundOn?1:0),this.hud._topAcc=1;break;case"gel":this.useGel();break;case"board":this.state==="title"&&this.hud.showLeaderboard();break;case"help":this.state==="title"&&this.hud.showHelp();break;case"back":this.state==="title"&&this.hud.showTitle(this.best,this.assets);break;case"share":Ad(this.hud.screenMode==="result");break;case"auth":_d(t=>{t||Td(),this.refreshScreen()});break;case"authRetry":this.refreshScreen();break}}useGel(){let e=this.player;this.state!=="running"||this.paused||e.gels<=0||(e.gels--,e.stamina=Math.min(100,e.stamina+le.gelStamina),e.boostT=le.gelBoostTime,this.hud.toast("\u80FD\u91CF\u80F6\uFF01",`\u4F53\u529B +${le.gelStamina}% \xB7 \u52A0\u901F ${le.gelBoostTime} \u79D2`,{color:"#ffc247"}),this.audio.boost(),Li(!1))}startPeak(){let e=this.player;e.hydration=0,e.peakT=le.peakTime,e.peaks++,this.hud.toast("\u5DC5\u5CF0\u72B6\u6001\uFF01",`\u65E0\u654C\u51B2\u523A ${le.peakTime} \u79D2 \xB7 \u969C\u788D\u4E00\u649E\u5C31\u788E`,{size:38,color:"#7fd8ff",duration:1.6}),this.audio.peak(),Li(!0)}update(e){let t=e*this.coachSpeed(e);this.time+=t,this.frame=this.frame+1|0;let n=this.player,i=this.hud;if(!this.paused){if(this.state==="countdown"){this.countdown-=t;let c=Math.ceil(this.countdown);c!==this.lastCount&&c>=1&&c<=3&&(this.lastCount=c,i.toast(String(c),c===3?"\u5404\u5C31\u5404\u4F4D":c===2?"\u9884\u5907":"",{size:110,duration:.95}),this.audio.beep(!1)),this.countdown<=0&&this.startRace()}(this.state==="running"||this.state==="finished"||this.state==="failed")&&(this.worldTime+=t),this.state==="running"?(this.raceTime+=t,this.autopilot&&this.autoDrive(),this.updatePlayer(t)):(this.state==="finished"||this.state==="failed")&&(n.speed=Math.max(0,n.speed-t*(this.state==="finished"?12:12.5)),n.s+=n.speed*t,n.follow=0,this.moveLane(n,this.laneTarget(),t),this.updateJump(n,t),this.endTimer>0&&(this.endTimer-=t,this.endTimer<=0&&(this.rivals.length&&(this.result.standings=this.buildStandings()),i.setRaceHudVisible(!1),i.showResult(this.result)))),this.state!=="title"&&this.updateRivals(t),this.animateRunners(t),this.dust.update(t),this.props.windUniform.value=this.time}this.terrain.update(n.s,1),this.terrain.feet.set(n.laneX,n.s),this.obstacles.update(n.s,this.time),this.updateCamera(t);let r=this.coach?this.coach.k:1,o=this.state==="running"?Vt((n.speed-10)/10,0,1)*.75+(n.peakT>0?.3:n.boostT>0?.2:n.burstT>0?.1:0):0;if(this.speedLines.update(this.paused?0:t,this.paused?0:e,this.camera,n.speed,o*r),this.focus.set(at(n.s+8),mt(n.s+8),-(n.s+8)),this.env.update(this.paused?0:t,n.s,this.focus,this.camera),this.terrain.setFogDensity(this.scene.fog.density),this.dust.setTint(this.scene.fog.color,this.env.sunColor),this.state!=="title"){let c=this.hudData();i.updateRace(e,c)}else i.updateToastOnly(e);this.hitFlash=Math.max(0,this.hitFlash-t*1.8);let a=this.state==="running"&&n.stamina<30?(.3+.2*Math.sin(this.time*6))*(1-n.stamina/30):0,l=this.state==="running";this.hitFlash>.01||a>.01?i.setVignette(Math.max(this.hitFlash*.75,a),.85,.06,.02):l&&this.coach?i.setVignette(.55*(1-this.coach.k),.02,.03,.04):l&&n.peakT>0?i.setVignette(.3+.06*Math.sin(this.time*9),.25,.7,1):l&&n.boostT>0?i.setVignette(.22,1,.55,.1):l&&n.burstT>0?i.setVignette(.14,1,.7,.3):i.setVignette(0,0,0,0),this.audio.setSpeed(this.state==="title"||this.paused?.1:Vt(n.speed/25,0,1)*r)}hudData(){let e=this.player,t=1,n=1/0,i=1/0;for(let a of this.rivals){let l=a.s-e.s;l>0?(t++,n=Math.min(n,l)):i=Math.min(i,-l)}this.state==="finished"&&(t=this.finalRank);let r,o=this.ghost;if(this.state==="finished")r="\u5DF2\u5B8C\u8D5B";else if(!this.rivals.length)r=this.weekText;else if(this.challenge&&this.rivals.length===1){let a=e.s-o.s;o.finishTime>0?r="\u597D\u53CB\u5DF2\u51B2\u7EBF":o.out?r=`\u597D\u53CB\u6B62\u6B65 ${this.challenge.d} m`:Math.abs(a)<1?r="\u548C\u597D\u53CB\u5E76\u80A9":r=a>0?`\u9886\u5148\u597D\u53CB ${Math.round(a)}m`:`\u843D\u540E\u597D\u53CB ${Math.round(-a)}m`}else t===1?r=i<1/0?`\u9886\u5148 ${Math.max(1,Math.round(i))}m`:"\u9886\u5148":r=`\u8DDD\u524D\u65B9 ${Math.max(1,Math.round(n))}m`;return{time:this.raceTime,speed:e.speed,stamina:e.stamina,rank:t,total:this.rivals.length+1,gapText:r,stage:this.stage,combo:e.combo,gels:e.gels,boost:e.boostT,hydration:e.hydration,peak:e.peakT,shield:e.shield,burst:e.burstT,distance:Math.max(0,e.s),rivals:this.rivals.map(a=>a.s),rivalColors:this.rivals.map(a=>a.cfg.color)}}updateJump(e,t){if(e.jumpT<0)return!1;if(e.fastFall)return e.y-=16*t,e.y<=0?(e.y=0,e.jumpT=-1,e.fastFall=!1,!0):!1;e.jumpT+=t;let n=e.jumpT/le.jumpDuration;return n>=1?(e.y=0,e.jumpT=-1,!0):(e.y=le.jumpHeight*4*n*(1-n),!1)}updatePlayer(e){let t=this.player,n=nr(t.s),i=Math.min(le.comboSpeedMax,t.combo*le.comboSpeedStep),r=t.stamina>=30?1:.78+.22*(t.stamina/30),o=t.peakT>0,a=o?le.peakBoost:t.boostT>0?le.gelBoost:t.burstT>0?le.burstBoost:1,l=Ep(t.s)*(1+i)*r*a;t.speed<l?t.speed=Math.min(l,t.speed+(o?le.peakAccel:le.accel)*e):t.speed=Math.max(l,t.speed-le.decel*e),t.s+=t.speed*e,this.rec.mark(t.s,this.raceTime),t.boostT=Math.max(0,t.boostT-e),t.burstT=Math.max(0,t.burstT-e),t.invuln=Math.max(0,t.invuln-e),o?(t.peakT-=e,Math.random()<e*40&&this.dust.emit(at(t.s)+t.laneX,mt(t.s)+.05,-t.s+.4,1,.5,1.2),t.peakT<=0&&(t.peakT=0,t.invuln=Math.max(t.invuln,le.peakGrace))):t.stamina-=le.staminaDrain*(1+Math.max(0,n)*5)*e,this.moveLane(t,this.laneTarget(),e),this.updateJump(t,e)&&(this.audio.land(),this.dust.emit(at(t.s)+t.laneX,mt(t.s)+.05,-t.s,7,.5,1.3),t.queuedSlide&&(t.queuedSlide=!1,t.slideT=t.slideDur=le.slideDuration*.8,t.slideAt=t.s,this.audio.slide())),t.slideT>0&&(t.slideT-=e,Math.random()<e*30&&this.dust.emit(at(t.s)+t.laneX,mt(t.s)+.05,-t.s+.3,1,.5,.8));let h=Di(t.s);if(h!==this.stage&&t.s<2e3&&(this.stage=h,this.hud.toast(Qe[h].name,h===Qe.length-1?"\u6700\u540E\u4E00\u6BB5\uFF0C\u5168\u529B\u51B2\u523A\uFF01":`\u7B2C ${h+1} \u8D5B\u6BB5`,{tag:`0${h+1} / 0${Qe.length}`,size:34,duration:2}),this.audio.stage()),this.aidPtr<_n.length&&_n[this.aidPtr]-t.s<t.speed*2.6&&(this.aidPtr++,this.hud.toast("\u8865\u7ED9\u7AD9","\u6C34 \xB7 \u80FD\u91CF\u80F6 \xB7 \u767B\u5C71\u6756\u3000\u4E09\u9009\u4E00",{size:32,color:"#8fd0ff",duration:1.5})),this.checkCollisions(),this.checkItems(),this.coachCheck(),t.s>=2e3){this.finishRace();return}t.stamina<=0&&(t.stamina=0,this.failRace())}checkCollisions(){let e=this.player,t=this.course.rows;for(;e.rowPtr<t.length&&t[e.rowPtr].s<e.s-2;){let n=t[e.rowPtr++];!n.hit&&!n.skipped&&this.onRowPassed(n)}for(let n=e.rowPtr;n<t.length;n++){let i=t[n],r=i.s-e.s;if(r>2)break;if(i.hit||i.smashed)continue;let o=0;for(let a=0;a<3&&!o;a++){let l=i.cells[a];if(!l)continue;let c=Math.abs(e.laneX-(a-1)*1.7);if(l===ft)Math.abs(r+i.off[a])<.75&&c<.95&&(o=ft);else if(l===Ft)Math.abs(r)<.42&&c<1&&e.y<.42&&(o=Ft);else if(l===ui){let h=e.slideT>le.slideExit&&e.slideDur-e.slideT>=le.slideEnter&&e.y<.3;Math.abs(r)<.36&&!h&&(o=ui)}}o&&(e.peakT>0?this.smashRow(i):e.invuln>0?i.skipped=!0:(i.hit=!0,this.onHit(o)))}}smashRow(e){e.smashed=!0,this.obstacles.releaseRow(e);for(let t=0;t<3;t++)e.cells[t]&&this.dust.emit(at(e.s)+(t-1)*1.7,mt(e.s)+.5,-e.s,9,.9,2.4);this.shake=Math.max(this.shake,.5),this.audio.smash(),Li(!1),(!this.hud.toastT||this.hud.toastT<.3)&&this.hud.toast("\u649E\u788E\uFF01","",{size:30,color:"#7fd8ff",duration:.6})}onRowPassed(e){let t=this.player;(e.coached||e.selfDone)&&this.learned(e),t.combo++,t.bestCombo=Math.max(t.bestCombo,t.combo),t.combo%le.burstEvery===0?(t.burstT=le.burstTime,this.audio.boost(),this.hud.toast(t.combo>=20?"\u884C\u4E91\u6D41\u6C34\uFF01":"\u8282\u594F\u771F\u7A33\uFF01",`\u8FDE\u7EED\u95EA\u907F \xD7${t.combo} \xB7 \u52A0\u901F ${le.burstTime} \u79D2`,{color:"#ffd9bf",duration:1.2})):t.combo===5&&this.hud.toast("\u6F02\u4EAE\uFF01",`\u8FDE\u7EED\u95EA\u907F \xD7${t.combo}`,{color:"#ffd9bf",duration:1.1})}onHit(e){let t=this.player;if(t.shield>0){t.shield--,t.invuln=1,this.shake=Math.max(this.shake,.5),this.audio.shield(),Li(!1),this.dust.emit(at(t.s)+t.laneX,mt(t.s)+.6,-t.s-.5,8,.7,1.6),this.hud.toast("\u767B\u5C71\u6756\u6491\u4F4F\u4E86\uFF01","\u62B5\u6321\u4E00\u6B21\u78B0\u649E",{color:"#9dff8a",duration:1.2});return}let n=this.hitTip(e);t.hits++,t.combo=0,t.speed*=le.hitSlow,t.stamina-=le.hitStamina,t.invuln=le.invulnerable,t.boostT=0,t.burstT=0;let i=t.hydration>0;i&&t.hydration--,t.runner.hit(),this.shake=1,this.hitFlash=1,this.audio.hit(),Li(!0),this.dust.emit(at(t.s)+t.laneX,mt(t.s)+.6,-t.s-.5,14,.9,2);let r=e===ft?"\u649E\u4E0A\u843D\u77F3\uFF01":e===Ft?"\u88AB\u5012\u6728\u7ECA\u5012\uFF01":"\u649E\u5230\u6811\u5E72\uFF01";this.hud.toast(r,`\u4F53\u529B -${le.hitStamina}%${i?" \xB7 \u6D12\u4E86\u4E00\u74F6\u6C34":""} \xB7 ${n}`,{color:"#ff6b5a",duration:1.3})}hitTip(e){let t=this.player,n=i=>(t.s-i)/Math.max(1,t.speed);if(e===Ft){if(t.slideT>0)return"\u5012\u6728\u94BB\u4E0D\u8FC7\u53BB\uFF0C\u8981\u4E0A\u6ED1\u8DF3\u8FC7";let i=n(t.jumpAt);return i>le.jumpDuration+.6?"\u4E0A\u6ED1\u8DF3\u8FC7\u53BB":i>le.jumpDuration*.5?"\u8DF3\u65E9\u4E86\uFF0C\u5012\u6728\u5230\u8DDF\u524D\u518D\u8DF3":"\u8DF3\u665A\u4E86\u4E00\u70B9"}if(e===ui){if(t.jumpT>=0)return"\u6811\u5E72\u8DF3\u4E0D\u8FC7\u53BB\uFF0C\u8981\u4E0B\u6ED1\u94BB\u8FC7";let i=n(t.slideAt);return i>le.slideDuration+.6?"\u4E0B\u6ED1\u4ECE\u5E95\u4E0B\u94BB\u8FC7":i>le.slideEnter+.05?"\u6ED1\u65E9\u4E86\uFF0C\u6811\u5E72\u5230\u8DDF\u524D\u518D\u6ED1":"\u6ED1\u665A\u4E86\u4E00\u70B9"}return"\u5DE6\u53F3\u6ED1\u52A8\u53D8\u9053\u7ED5\u5F00"}checkItems(){let e=this.player,t=this.course.items;for(;e.itemPtr<t.length&&t[e.itemPtr].s<e.s-1.2;)e.itemPtr++;for(let n=e.itemPtr;n<t.length;n++){let i=t[n];if(i.s-e.s>1.2)break;if(i.taken||Math.abs(e.laneX-i.lane*1.7)>.8)continue;let r=i.y-e.y;if(!(r<-.3||r>1.75)){if(this.obstacles.takeItem(i),i.group)for(let o=e.itemPtr;o<t.length&&t[o].s-i.s<.5;o++)t[o].group===i.group&&!t[o].taken&&this.obstacles.takeItem(t[o]);this.collect(i.type)}}}collect(e){let t=this.player,n=()=>(t.stamina=Math.min(100,t.stamina+le.fullStamina),`\u4F53\u529B +${le.fullStamina}%`);if(e==="gel")this.audio.gel(),t.gels<le.maxGels?(t.gels++,this.hud.toast("\u62FF\u5230\u80FD\u91CF\u80F6",`\u70B9\u51FB\u4E0B\u65B9\u6309\u94AE\u4F7F\u7528\uFF08${t.gels}/${le.maxGels}\uFF09`,{color:"#ffc247",duration:1.1})):this.hud.toast(n(),"\u80FD\u91CF\u80F6\u5DF2\u6EE1\uFF0C\u76F4\u63A5\u8865\u7ED9",{color:"#ffc247",duration:1});else if(e==="water")if(this.audio.water(),t.stamina=Math.min(100,t.stamina+le.waterStamina),t.hydration++,t.hydration>=le.hydrationMax)this.startPeak();else{let i=le.hydrationMax-t.hydration;this.hud.toast(`\u8865\u6C34 ${t.hydration}/${le.hydrationMax}`,t.peakT>0?"\u4E3A\u4E0B\u4E00\u6B21\u5DC5\u5CF0\u72B6\u6001\u6512\u7740":`\u518D\u559D ${i} \u74F6\u8FDB\u5165\u5DC5\u5CF0\u72B6\u6001`,{color:"#7fd8ff",duration:1.1})}else e==="pole"&&(this.audio.pole(),t.shield<1?(t.shield=1,this.hud.toast("\u62FF\u5230\u767B\u5C71\u6756","\u53EF\u4EE5\u62B5\u6321\u4E00\u6B21\u78B0\u649E",{color:"#9dff8a",duration:1.2})):this.hud.toast(n(),"\u5DF2\u7ECF\u6709\u767B\u5C71\u6756\u4E86\uFF0C\u76F4\u63A5\u8865\u7ED9",{color:"#9dff8a",duration:1}))}lessonsDone(){let e=this.lessons;return!!(e.lane&&e.jump&&e.slide)}coachSpeed(e){let t=this.coach;if(!t)return 1;if(this.state!=="running")return this.coach=null,this.hud.hideCoach(),1;if(this.paused)return t.k;if(t.phase==="slow"){let n=(t.row.s-this.player.s-t.freezeAt)/t.ramp;n<=0?(t.phase="hold",t.k=0):t.k=.05+.95*Math.min(1,n)}else if(t.phase==="go"&&(t.k=Math.min(1,t.k+e/hr.resume),t.k>=1))return this.coach=null,1;return t.k}coachCheck(){if(this.autopilot||Kt.tutorial===0||this.lessonsDone()||this.coach&&this.coach.phase!=="go")return;let e=this.player,t=this.course.rows[e.rowPtr];if(!t||t.hit||t.smashed||e.peakT>0)return;let n=t.s-e.s,i=lr(t,e.lane),r=i.lane!==e.lane?"lane":i.action==="jump"?"jump":i.action==="slide"?"slide":"";if(!r||this.lessons[r]||t.coached&&t.coached.indexOf(r)>=0)return;let o=e.speed*hr.lead[r],a=e.speed*hr.ramp;if(n>o+a||n<o*.5)return;if(r==="jump"&&e.jumpT>=0){this.jumpClears(n)&&(t.selfDone=r);return}if(r==="slide"&&(e.jumpT>=0&&e.queuedSlide||e.slideT-le.slideExit>(n+.4)/e.speed)){t.selfDone=r;return}let l=[i.action==="jump"?"up":"down"];r==="lane"&&(l=this.laneDirs(t)),t.coached=(t.coached||[]).concat(r),this.coach={row:t,lesson:r,dirs:l,freezeAt:o,ramp:a,phase:"slow",k:this.coach?this.coach.k:1},this.hud.showCoach(l,...hr.text[r])}jumpClears(e){let t=this.player;if(t.fastFall)return!1;let n=(t.jumpT+(e-.42)/t.speed)/le.jumpDuration,i=(t.jumpT+(e+.42)/t.speed)/le.jumpDuration;return n>=.09&&i<=.91}laneDirs(e){let t=this.player,n=[];return t.lane>-1&&e.cells[t.lane]!==ft&&n.push("left"),t.lane<1&&e.cells[t.lane+2]!==ft&&n.push("right"),n.length||n.push(lr(e,t.lane).lane<t.lane?"left":"right"),n}coachPassed(){let e=this.coach,t=this.player;if(e.lesson==="lane"&&lr(e.row,t.lane).lane!==t.lane){e.dirs=this.laneDirs(e.row),this.hud.showCoach(e.dirs,...hr.text.lane);return}e.phase="go",this.hud.hideCoach()}learned(e){let t=(e.coached||[]).concat(e.selfDone?[e.selfDone]:[]),n="";for(let i of t)this.lessons[i]||(this.lessons[i]=!0,n=i);n&&(Un("lessons",this.lessons),e.coached&&this.hud.toast("\u6F02\u4EAE\uFF01",this.lessonsDone()?"\u4E09\u79CD\u64CD\u4F5C\u90FD\u4F1A\u4E86\uFF0C\u63A5\u4E0B\u6765\u9760\u4F60\u81EA\u5DF1":hr.praise[n],{color:"#9dff8a",duration:1.4}))}autoDrive(){let e=this.player,t=this.course.rows[e.rowPtr];e.gels>0&&e.boostT<=0&&e.peakT<=0&&(e.stamina<55||e.gels>=2)&&this.useGel();let n=t?t.s-e.s:1/0;if(n>e.speed*.95){let r=this.course.items;for(let o=e.itemPtr;o<r.length;o++){let a=r[o];if(a.s-e.s>e.speed*1.2||t&&a.s>t.s-4)break;if(!(a.taken||a.s<e.s+.5)){a.lane!==e.lane&&this.act(a.lane<e.lane?"left":"right");break}}return}let i=lr(t,e.lane);if(i.lane!==e.lane)this.act(i.lane<e.lane?"left":"right");else{if(n<-.5)return;i.action==="jump"&&n<e.speed*le.jumpDuration*.5+.2&&e.jumpT<0?this.act("up"):i.action==="slide"&&n<e.speed*.3+.4&&e.slideT<=0&&this.act("down")}}updateRivals(e){let t=this.player,n=this.course.rows,i=this.state!=="countdown";this.rivals.forEach((r,o)=>{if(!i)return;if(r.ghost){this.updateGhost(r,e);return}if(r.finishTime>0)r.speed=Math.max(0,r.speed-7*e);else{let h=Vt(r.s/2e3,0,1)*(r.cfg.curve.length-1),u=Math.min(r.cfg.curve.length-2,Math.floor(h)),f=an(r.cfg.curve[u],r.cfg.curve[u+1],h-u),d=Ep(r.s)*f*(1+.012*Math.sin(this.time*.37+o*2.1));r.speed=r.speed<d?Math.min(d,r.speed+8*e):Math.max(d,r.speed-7*e)}for(r.s+=r.speed*e,!r.finishTime&&r.s>=2e3&&(r.finishTime=this.worldTime);r.rowPtr<n.length&&n[r.rowPtr].s<r.s-2;)r.rowPtr++;let a=n[r.rowPtr],l=r.cfg.lane,c=a?a.s-r.s:1/0;if(a&&c<r.speed*1){let h=Math.abs(t.s-r.s)<3.5?t.lane:null;for(let f of this.rivals)f!==r&&Math.abs(f.s-r.s)<2.5&&(h=f.lane);h===r.lane&&(h=null);let u=lr(a,r.lane,h);l=u.lane,u.lane===r.lane&&c>-.5&&(u.action==="jump"&&r.jumpT<0&&c<r.speed*le.jumpDuration*.5+.2&&(r.jumpT=0),u.action==="slide"&&r.slideT<=0&&c<r.speed*.3+.4&&(r.slideT=le.slideDuration))}else{let h=r.s-t.s;h>-1.5&&h<6&&t.lane===l&&(l=l===0?o%2?1:-1:0);for(let u of this.rivals)u!==r&&Math.abs(u.s-r.s)<2.2&&u.lane===l&&u.s>r.s&&(l=r.lane!==u.lane?r.lane:l)}r.lane=l,r.laneX+=Vt(r.lane*1.7-r.laneX,-9*e,9*e),this.updateJump(r,e),r.slideT>0&&(r.slideT-=e)})}updateGhost(e,t){let n=this.player,i=e.replay,r=i.rec,o=this.worldTime;if(o<r.pt[r.pt.length-1]){let c=i.at(o);t>0&&(e.speed+=((c-e.s)/t-e.speed)*Math.min(1,t*12)),e.s=c}else r.finished?e.finishTime||(e.finishTime=r.endT):e.out=!0,e.speed=Math.max(0,e.speed-(r.finished?7:12.5)*t),e.s+=e.speed*t;for(let c=i.next(e.s);c;c=i.next(e.s)){let h=Tp(c.code);h!==null?e.lane=h:c.code==="j"?e.jumpT<0&&(e.jumpT=0,e.fastFall=!1,e.slideT=0,e.queuedSlide=!1):c.code==="f"?e.jumpT>=0&&(e.fastFall=!0,e.queuedSlide=!0):c.code==="s"&&(e.slideT=le.slideDuration)}let l=Math.abs(e.s-n.s)<2.6&&Math.abs(e.lane*1.7-n.laneX)<1?e.lane>0?-Ii.side:Ii.side:0;e.side+=Vt(l-e.side,-2.5*t,2.5*t),this.moveLane(e,e.lane*1.7,t),this.updateJump(e,t)&&e.queuedSlide&&(e.queuedSlide=!1,e.slideT=le.slideDuration*.8),e.slideT>0&&(e.slideT-=t)}place(e,t,n,i,r){e.root.position.set(at(t)+n,mt(t)+i,-t),e.root.rotation.y=tr(t),e.root.rotation.x=Math.atan(nr(t))*r}animateRunners(e){if(this.assets!=="ready")return;let t=this.player,n=Vt((this.laneTarget()-t.laneX)*.35,-.35,.35),i="run";this.state==="title"?i="stand":this.state==="countdown"?i="ready":this.state==="finished"?i="cheer":this.state==="failed"&&(i=t.speed<2.6?"collapse":"run");let r=t.slideT>0&&t.jumpT<0;t.runner.animate(e,{mode:i,speed:t.speed,airborne:t.jumpT>=0,sliding:r,slideLeft:t.slideT,lean:n}),this.place(t.runner,t.s,t.laneX,t.y,r?.9:.5),t.runner.root.visible=t.invuln<=0||Math.floor(this.time*14)%2===0;let o=this.state==="running"&&t.peakT>0;if(this.aura.visible=o,o){let a=t.peakT<1?.25+.3*Math.abs(Math.sin(this.time*14)):.5+.08*Math.sin(this.time*9);this.aura.material.opacity=a,this.aura.position.set(at(t.s)+t.laneX,mt(t.s)+t.y+(r?.5:1),-t.s+.25)}t.runner.footDown&&this.state==="running"&&(this.stepAlt=!this.stepAlt,this.audio.step(this.stepAlt),this.dust.emit(at(t.s)+t.laneX,mt(t.s)+.03,-t.s+.2,2,.25,.7));for(let a of this.rivals){let l=a.s-t.s,c=l<260&&l>-30;if(a.runner.root.visible=c,!c||(a.animDt=(a.animDt||0)+e,Math.abs(l)>32&&!(this.frame&1)))continue;let h=a.animDt;a.animDt=0;let u=Vt((a.lane*1.7-a.laneX)*.35,-.3,.3),f=this.state==="title"?"stand":this.state==="countdown"?"ready":a.finishTime>0?"cheer":a.out&&a.speed<2.6?"collapse":"run",d=a.slideT>0&&a.jumpT<0;a.runner.animate(h,{mode:f,speed:a.speed,airborne:a.jumpT>=0,sliding:d,slideLeft:a.slideT,lean:u}),this.place(a.runner,a.s,a.laneX+(a.side||0),a.y,d?.9:.5),a.runner.setShadow(l<24&&l>-12),a.runner.footDown&&Math.abs(l)<25&&this.dust.emit(at(a.s)+a.laneX,mt(a.s)+.03,-a.s+.2,1,.25,.6)}}updateCamera(e){let t=this.player,n=this.camera,i=y1,r=v1,o=15,a=0;if(this.state==="title"){let m=this.time*.22;i=7.2+Math.sin(m)*.6,r=2.5+Math.sin(m*.7)*.25,a=Math.sin(m*.9)*1.6,o=14}this.state==="failed"&&(i+=1.6,r+=.6),i+=.72*Vt((n.aspect-.46)/.1,0,1);let l=t.s-i,c=t.s+o,h=mt(l)+r+t.y*.22-(t.slideT>0?.25:0),u=mt(c)+1.7,f=t.laneX*.6+a,d=t.laneX*.3;if(this.snapCamera)this.camOff.set(f,0,d),this.camPos.y=h,this.camLook.y=u,this.snapCamera=!1;else{let m=1-Math.exp(-e*9);this.camOff.x+=(f-this.camOff.x)*m,this.camOff.z+=(d-this.camOff.z)*m,this.camPos.y+=(h-this.camPos.y)*m,this.camLook.y+=(u-this.camLook.y)*m}if(this.camPos.x=at(l)+this.camOff.x,this.camPos.z=-l,this.camLook.x=at(c)+this.camOff.z,this.camLook.z=-c,n.position.copy(this.camPos),this.shake>0){this.shake=Math.max(0,this.shake-e*2.6);let m=this.shake*this.shake*.28;n.position.x+=Math.sin(this.time*71)*m,n.position.y+=Math.cos(this.time*83)*m}n.lookAt(this.camLook);let g=Vt((t.speed-15)/11,0,1),_=this.baseFov+g*6+(t.peakT>0?8:t.boostT>0?5:t.burstT>0?3:0);Math.abs(_-n.fov)>.02&&(n.fov+=(_-n.fov)*Math.min(1,e*4),n.updateProjectionMatrix())}render(){let e=this.renderer;e.autoClear=!0,e.setRenderTarget(this.world.target),e.render(this.scene,this.camera),e.setRenderTarget(null),e.render(this.hud.scene,this.hud.camera)}};var Ja=[{dpr:2,shadow:1024,hi:2,grass:3,ahead:10},{dpr:1.5,shadow:1024,hi:1,grass:3,ahead:10},{dpr:1.5,shadow:512,hi:1,grass:2,ahead:9},{dpr:1.25,shadow:0,hi:0,grass:2,ahead:8},{dpr:1,shadow:0,hi:-1,grass:1,ahead:7}];function b1(){let s=Dc(),e=hd;e.addEventListener||(e.addEventListener=()=>{}),e.removeEventListener||(e.removeEventListener=()=>{}),e.style||(e.style={});let t={alpha:!1,antialias:!1,depth:!0,stencil:!1,premultipliedAlpha:!0,preserveDrawingBuffer:!1,powerPreference:"high-performance"},n=e.getContext("webgl",t);if(!n)throw new Error("WebGL \u4E0D\u53EF\u7528");n.getContextAttributes||(n.getContextAttributes=()=>t);let i=new Ir({canvas:e,context:n,antialias:!1,alpha:!1,powerPreference:"high-performance"});i.outputColorSpace=rt,i.toneMapping=kn,i.shadowMap.enabled=!0,i.shadowMap.type=kf,i.setClearColor(10466504,1);let r=0,o=ud();o>0&&o<12?r=2:o>0&&o<22&&(r=1),typeof Kt.quality=="number"&&(r=Math.max(0,Math.min(Ja.length-1,Kt.quality)));let a=()=>{let x=Ja[r];i.setPixelRatio(Math.min(s.pixelRatio,x.dpr)),i.setSize(s.width,s.height,!1)};a();let l=new ja(i,s),c=()=>{let x=Ja[r];l.env.setShadowQuality(x.shadow),l.terrain.setDetail(x.hi,x.grass,x.ahead),l.resize(s)};c(),Pi.__mountainDash=l,Pi.__mountainDashQuality=()=>r;let h=x=>{r=x,a(),c()};ue.onWindowResize&&ue.onWindowResize(()=>{s=Dc(),a(),l.resize(s)});let u=Date.now(),f=!1;ue.onHide&&ue.onHide(()=>{f=!0,l.onHide()}),ue.onShow&&ue.onShow(()=>{f=!1,u=Date.now(),l.onShow()});try{ue.setKeepScreenOn&&ue.setKeepScreenOn({keepScreenOn:!0})}catch(x){}vd(ga),Pt.refill==="ad"&&qc();let d=0,g=0,_=4,m=0,p=Kt.quality===void 0,y=()=>{if(Uc(y),f)return;let x=Date.now(),M=(x-u)/1e3;u=x;let E=Math.min(.05,Math.max(.001,M));if(l.update(E),l.render(),p&&!l.paused){if(_>0)_-=M;else if(M<.25&&(d+=M,g++,d>=2)){let T=g/d;d=0,g=0,m=T<44?m+1:0,m>=2&&r<Ja.length-1&&(m=0,_=2,h(r+1))}}};Uc(y)}try{b1()}catch(s){console.error("[mountain-dash] \u542F\u52A8\u5931\u8D25",s)}})();
