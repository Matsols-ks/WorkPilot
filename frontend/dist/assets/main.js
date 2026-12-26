"use strict";(()=>{var Fw=Object.create;var kv=Object.defineProperty;var Bw=Object.getOwnPropertyDescriptor;var zw=Object.getOwnPropertyNames;var Hw=Object.getPrototypeOf,Gw=Object.prototype.hasOwnProperty;var Bi=(e,t,n)=>()=>{if(n)throw n[0];try{return e&&(t=e(e=0)),t}catch(i){throw n=[i],i}};var As=(e,t)=>()=>{try{return t||e((t={exports:{}}).exports,t),t.exports}catch(n){throw t=0,n}};var kw=(e,t,n,i)=>{if(t&&typeof t=="object"||typeof t=="function")for(let s of zw(t))!Gw.call(e,s)&&s!==n&&kv(e,s,{get:()=>t[s],enumerable:!(i=Bw(t,s))||i.enumerable});return e};var tr=(e,t,n)=>(n=e!=null?Fw(Hw(e)):{},kw(t||!e||!e.__esModule?kv(n,"default",{value:e,enumerable:!0}):n,e));var ex=As(kt=>{"use strict";var jh=Symbol.for("react.transitional.element"),Vw=Symbol.for("react.portal"),Xw=Symbol.for("react.fragment"),Ww=Symbol.for("react.strict_mode"),qw=Symbol.for("react.profiler"),Yw=Symbol.for("react.consumer"),Zw=Symbol.for("react.context"),Kw=Symbol.for("react.forward_ref"),Jw=Symbol.for("react.suspense"),Qw=Symbol.for("react.memo"),Yv=Symbol.for("react.lazy"),jw=Symbol.for("react.activity"),$w=Symbol.for("react.view_transition"),Vv=Symbol.iterator;function tE(e){return e===null||typeof e!="object"?null:(e=Vv&&e[Vv]||e["@@iterator"],typeof e=="function"?e:null)}var Zv={isMounted:function(){return!1},enqueueForceUpdate:function(){},enqueueReplaceState:function(){},enqueueSetState:function(){}},Kv=Object.assign,Jv={};function Vr(e,t,n){this.props=e,this.context=t,this.refs=Jv,this.updater=n||Zv}Vr.prototype.isReactComponent={};Vr.prototype.setState=function(e,t){if(typeof e!="object"&&typeof e!="function"&&e!=null)throw Error("takes an object of state variables to update or a function which returns an object of state variables.");this.updater.enqueueSetState(this,e,t,"setState")};Vr.prototype.forceUpdate=function(e){this.updater.enqueueForceUpdate(this,e,"forceUpdate")};function Qv(){}Qv.prototype=Vr.prototype;function $h(e,t,n){this.props=e,this.context=t,this.refs=Jv,this.updater=n||Zv}var tp=$h.prototype=new Qv;tp.constructor=$h;Kv(tp,Vr.prototype);tp.isPureReactComponent=!0;var Xv=Array.isArray;function Qh(){}var Re={H:null,A:null,T:null,S:null},jv=Object.prototype.hasOwnProperty;function ep(e,t,n){var i=n.ref;return{$$typeof:jh,type:e,key:t,ref:i!==void 0?i:null,props:n}}function eE(e,t){return ep(e.type,t,e.props)}function np(e){return typeof e=="object"&&e!==null&&e.$$typeof===jh}function nE(e){var t={"=":"=0",":":"=2"};return"$"+e.replace(/[=:]/g,function(n){return t[n]})}var Wv=/\/+/g;function Jh(e,t){return typeof e=="object"&&e!==null&&e.key!=null?nE(""+e.key):t.toString(36)}function iE(e){switch(e.status){case"fulfilled":return e.value;case"rejected":throw e.reason;default:switch(typeof e.status=="string"?e.then(Qh,Qh):(e.status="pending",e.then(function(t){e.status==="pending"&&(e.status="fulfilled",e.value=t)},function(t){e.status==="pending"&&(e.status="rejected",e.reason=t)})),e.status){case"fulfilled":return e.value;case"rejected":throw e.reason}}throw e}function kr(e,t,n,i,s){var a=typeof e;(a==="undefined"||a==="boolean")&&(e=null);var r=!1;if(e===null)r=!0;else switch(a){case"bigint":case"string":case"number":r=!0;break;case"object":switch(e.$$typeof){case jh:case Vw:r=!0;break;case Yv:return r=e._init,kr(r(e._payload),t,n,i,s)}}if(r)return s=s(e),r=i===""?"."+Jh(e,0):i,Xv(s)?(n="",r!=null&&(n=r.replace(Wv,"$&/")+"/"),kr(s,t,n,"",function(c){return c})):s!=null&&(np(s)&&(s=eE(s,n+(s.key==null||e&&e.key===s.key?"":(""+s.key).replace(Wv,"$&/")+"/")+r)),t.push(s)),1;r=0;var o=i===""?".":i+":";if(Xv(e))for(var l=0;l<e.length;l++)i=e[l],a=o+Jh(i,l),r+=kr(i,t,n,a,s);else if(l=tE(e),typeof l=="function")for(e=l.call(e),l=0;!(i=e.next()).done;)i=i.value,a=o+Jh(i,l++),r+=kr(i,t,n,a,s);else if(a==="object"){if(typeof e.then=="function")return kr(iE(e),t,n,i,s);throw t=String(e),Error("Objects are not valid as a React child (found: "+(t==="[object Object]"?"object with keys {"+Object.keys(e).join(", ")+"}":t)+"). If you meant to render a collection of children, use an array instead.")}return r}function mu(e,t,n){if(e==null)return e;var i=[],s=0;return kr(e,i,"","",function(a){return t.call(n,a,s++)}),i}function sE(e){if(e._status===-1){var t=e._result,n=t();n.then(function(i){(e._status===0||e._status===-1)&&(e._status=1,e._result=i,n.status===void 0&&(n.status="fulfilled",n.value=i))},function(i){(e._status===0||e._status===-1)&&(e._status=2,e._result=i,n.status===void 0&&(n.status="rejected",n.reason=i))}),e._status===-1&&(e._status=0,e._result=n)}if(e._status===1)return e._result.default;throw e._result}var qv=typeof reportError=="function"?reportError:function(e){if(typeof window=="object"&&typeof window.ErrorEvent=="function"){var t=new window.ErrorEvent("error",{bubbles:!0,cancelable:!0,message:typeof e=="object"&&e!==null&&typeof e.message=="string"?String(e.message):String(e),error:e});if(!window.dispatchEvent(t))return}else if(typeof process=="object"&&typeof process.emit=="function"){process.emit("uncaughtException",e);return}console.error(e)};function $v(e){var t=Re.T,n={};n.types=t!==null?t.types:null,Re.T=n;try{var i=e(),s=Re.S;s!==null&&s(n,i),typeof i=="object"&&i!==null&&typeof i.then=="function"&&i.then(Qh,qv)}catch(a){qv(a)}finally{t!==null&&n.types!==null&&(t.types=n.types),Re.T=t}}function tx(e){var t=Re.T;if(t!==null){var n=t.types;n===null?t.types=[e]:n.indexOf(e)===-1&&n.push(e)}else $v(tx.bind(null,e))}var aE={map:mu,forEach:function(e,t,n){mu(e,function(){t.apply(this,arguments)},n)},count:function(e){var t=0;return mu(e,function(){t++}),t},toArray:function(e){return mu(e,function(t){return t})||[]},only:function(e){if(!np(e))throw Error("React.Children.only expected to receive a single React element child.");return e}};kt.Activity=jw;kt.Children=aE;kt.Component=Vr;kt.Fragment=Xw;kt.Profiler=qw;kt.PureComponent=$h;kt.StrictMode=Ww;kt.Suspense=Jw;kt.ViewTransition=$w;kt.__CLIENT_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE=Re;kt.__COMPILER_RUNTIME={__proto__:null,c:function(e){return Re.H.useMemoCache(e)}};kt.addTransitionType=tx;kt.cache=function(e){return function(){return e.apply(null,arguments)}};kt.cacheSignal=function(){return null};kt.cloneElement=function(e,t,n){if(e==null)throw Error("The argument must be a React element, but you passed "+e+".");var i=Kv({},e.props),s=e.key;if(t!=null)for(a in t.key!==void 0&&(s=""+t.key),t)!jv.call(t,a)||a==="key"||a==="__self"||a==="__source"||a==="ref"&&t.ref===void 0||(i[a]=t[a]);var a=arguments.length-2;if(a===1)i.children=n;else if(1<a){for(var r=Array(a),o=0;o<a;o++)r[o]=arguments[o+2];i.children=r}return ep(e.type,s,i)};kt.createContext=function(e){return e={$$typeof:Zw,_currentValue:e,_currentValue2:e,_threadCount:0,Provider:null,Consumer:null},e.Provider=e,e.Consumer={$$typeof:Yw,_context:e},e};kt.createElement=function(e,t,n){var i,s={},a=null;if(t!=null)for(i in t.key!==void 0&&(a=""+t.key),t)jv.call(t,i)&&i!=="key"&&i!=="__self"&&i!=="__source"&&(s[i]=t[i]);var r=arguments.length-2;if(r===1)s.children=n;else if(1<r){for(var o=Array(r),l=0;l<r;l++)o[l]=arguments[l+2];s.children=o}if(e&&e.defaultProps)for(i in r=e.defaultProps,r)s[i]===void 0&&(s[i]=r[i]);return ep(e,a,s)};kt.createRef=function(){return{current:null}};kt.forwardRef=function(e){return{$$typeof:Kw,render:e}};kt.isValidElement=np;kt.lazy=function(e){return{$$typeof:Yv,_payload:{_status:-1,_result:e},_init:sE}};kt.memo=function(e,t){return{$$typeof:Qw,type:e,compare:t===void 0?null:t}};kt.startTransition=$v;kt.unstable_useCacheRefresh=function(){return Re.H.useCacheRefresh()};kt.use=function(e){return Re.H.use(e)};kt.useActionState=function(e,t,n){return Re.H.useActionState(e,t,n)};kt.useCallback=function(e,t){return Re.H.useCallback(e,t)};kt.useContext=function(e){return Re.H.useContext(e)};kt.useDebugValue=function(){};kt.useDeferredValue=function(e,t){return Re.H.useDeferredValue(e,t)};kt.useEffect=function(e,t){return Re.H.useEffect(e,t)};kt.useEffectEvent=function(e){return Re.H.useEffectEvent(e)};kt.useId=function(){return Re.H.useId()};kt.useImperativeHandle=function(e,t,n){return Re.H.useImperativeHandle(e,t,n)};kt.useInsertionEffect=function(e,t){return Re.H.useInsertionEffect(e,t)};kt.useLayoutEffect=function(e,t){return Re.H.useLayoutEffect(e,t)};kt.useMemo=function(e,t){return Re.H.useMemo(e,t)};kt.useOptimistic=function(e,t){return Re.H.useOptimistic(e,t)};kt.useReducer=function(e,t,n){return Re.H.useReducer(e,t,n)};kt.useRef=function(e){return Re.H.useRef(e)};kt.useState=function(e){return Re.H.useState(e)};kt.useSyncExternalStore=function(e,t,n){return Re.H.useSyncExternalStore(e,t,n)};kt.useTransition=function(){return Re.H.useTransition()};kt.version="19.3.1"});var Cs=As((_L,nx)=>{"use strict";nx.exports=ex()});var fx=As(Fe=>{"use strict";function rp(e,t){var n=e.length;e.push(t);t:for(;0<n;){var i=n-1>>>1,s=e[i];if(0<gu(s,t))e[i]=t,e[n]=s,n=i;else break t}}function $i(e){return e.length===0?null:e[0]}function xu(e){if(e.length===0)return null;var t=e[0],n=e.pop();if(n!==t){e[0]=n;t:for(var i=0,s=e.length,a=s>>>1;i<a;){var r=2*(i+1)-1,o=e[r],l=r+1,c=e[l];if(0>gu(o,n))l<s&&0>gu(c,o)?(e[i]=c,e[l]=n,i=l):(e[i]=o,e[r]=n,i=r);else if(l<s&&0>gu(c,n))e[i]=c,e[l]=n,i=l;else break t}}return t}function gu(e,t){var n=e.sortIndex-t.sortIndex;return n!==0?n:e.id-t.id}Fe.unstable_now=void 0;typeof performance=="object"&&typeof performance.now=="function"?(ix=performance,Fe.unstable_now=function(){return ix.now()}):(ip=Date,sx=ip.now(),Fe.unstable_now=function(){return ip.now()-sx});var ix,ip,sx,Ns=[],aa=[],rE=1,Si=null,Nn=3,op=!1,wl=!1,El=!1,lp=!1,ox=typeof setTimeout=="function"?setTimeout:null,lx=typeof clearTimeout=="function"?clearTimeout:null,ax=typeof setImmediate!="undefined"?setImmediate:null;function vu(e){for(var t=$i(aa);t!==null;){if(t.callback===null)xu(aa);else if(t.startTime<=e)xu(aa),t.sortIndex=t.expirationTime,rp(Ns,t);else break;t=$i(aa)}}function cp(e){if(El=!1,vu(e),!wl)if($i(Ns)!==null)wl=!0,Wr||(Wr=!0,Xr());else{var t=$i(aa);t!==null&&up(cp,t.startTime-e)}}var Wr=!1,Tl=-1,cx=5,ux=-1;function dx(){return lp?!0:!(Fe.unstable_now()-ux<cx)}function sp(){if(lp=!1,Wr){var e=Fe.unstable_now();ux=e;var t=!0;try{t:{wl=!1,El&&(El=!1,lx(Tl),Tl=-1),op=!0;var n=Nn;try{e:{for(vu(e),Si=$i(Ns);Si!==null&&!(Si.expirationTime>e&&dx());){var i=Si.callback;if(typeof i=="function"){Si.callback=null,Nn=Si.priorityLevel;var s=i(Si.expirationTime<=e);if(e=Fe.unstable_now(),typeof s=="function"){Si.callback=s,vu(e),t=!0;break e}Si===$i(Ns)&&xu(Ns),vu(e)}else xu(Ns);Si=$i(Ns)}if(Si!==null)t=!0;else{var a=$i(aa);a!==null&&up(cp,a.startTime-e),t=!1}}break t}finally{Si=null,Nn=n,op=!1}t=void 0}}finally{t?Xr():Wr=!1}}}var Xr;typeof ax=="function"?Xr=function(){ax(sp)}:typeof MessageChannel!="undefined"?(ap=new MessageChannel,rx=ap.port2,ap.port1.onmessage=sp,Xr=function(){rx.postMessage(null)}):Xr=function(){ox(sp,0)};var ap,rx;function up(e,t){Tl=ox(function(){e(Fe.unstable_now())},t)}Fe.unstable_IdlePriority=5;Fe.unstable_ImmediatePriority=1;Fe.unstable_LowPriority=4;Fe.unstable_NormalPriority=3;Fe.unstable_Profiling=null;Fe.unstable_UserBlockingPriority=2;Fe.unstable_cancelCallback=function(e){e.callback=null};Fe.unstable_forceFrameRate=function(e){0>e||125<e?console.error("forceFrameRate takes a positive int between 0 and 125, forcing frame rates higher than 125 fps is not supported"):cx=0<e?Math.floor(1e3/e):5};Fe.unstable_getCurrentPriorityLevel=function(){return Nn};Fe.unstable_next=function(e){switch(Nn){case 1:case 2:case 3:var t=3;break;default:t=Nn}var n=Nn;Nn=t;try{return e()}finally{Nn=n}};Fe.unstable_requestPaint=function(){lp=!0};Fe.unstable_runWithPriority=function(e,t){switch(e){case 1:case 2:case 3:case 4:case 5:break;default:e=3}var n=Nn;Nn=e;try{return t()}finally{Nn=n}};Fe.unstable_scheduleCallback=function(e,t,n){var i=Fe.unstable_now();switch(typeof n=="object"&&n!==null?(n=n.delay,n=typeof n=="number"&&0<n?i+n:i):n=i,e){case 1:var s=-1;break;case 2:s=250;break;case 5:s=1073741823;break;case 4:s=1e4;break;default:s=5e3}return s=n+s,e={id:rE++,callback:t,priorityLevel:e,startTime:n,expirationTime:s,sortIndex:-1},n>i?(e.sortIndex=n,rp(aa,e),$i(Ns)===null&&e===$i(aa)&&(El?(lx(Tl),Tl=-1):El=!0,up(cp,n-i))):(e.sortIndex=s,rp(Ns,e),wl||op||(wl=!0,Wr||(Wr=!0,Xr()))),e};Fe.unstable_shouldYield=dx;Fe.unstable_wrapCallback=function(e){var t=Nn;return function(){var n=Nn;Nn=t;try{return e.apply(this,arguments)}finally{Nn=n}}}});var px=As((bL,hx)=>{"use strict";hx.exports=fx()});var vx=As(Rn=>{"use strict";var oE=Cs();function gx(e){var t="https://react.dev/errors/"+e;if(1<arguments.length){t+="?args[]="+encodeURIComponent(arguments[1]);for(var n=2;n<arguments.length;n++)t+="&args[]="+encodeURIComponent(arguments[n])}return"Minified React error #"+e+"; visit "+t+" for the full message or use the non-minified dev environment for full errors and additional helpful warnings."}function ra(){}var zn={d:{f:ra,r:function(){throw Error(gx(522))},D:ra,C:ra,L:ra,m:ra,X:ra,S:ra,M:ra},p:0,findDOMNode:null},lE=Symbol.for("react.portal"),cE=Symbol.for("react.recoverable"),mx=Symbol.for("react.optimistic_key");function uE(e,t,n){var i=3<arguments.length&&arguments[3]!==void 0?arguments[3]:null;return{$$typeof:lE,key:i==null?null:i===mx?mx:""+i,children:e,containerInfo:t,implementation:n}}var Al=oE.__CLIENT_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE;function _u(e,t){if(e==="font")return"";if(typeof t=="string")return t==="use-credentials"?t:""}Rn.__DOM_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE=zn;Rn.browser=function(e){return{$$typeof:cE,_reason:e}};Rn.createPortal=function(e,t){var n=2<arguments.length&&arguments[2]!==void 0?arguments[2]:null;if(!t||t.nodeType!==1&&t.nodeType!==9&&t.nodeType!==11)throw Error(gx(299));return uE(e,t,null,n)};Rn.flushSync=function(e){var t=Al.T,n=zn.p;try{if(Al.T=null,zn.p=2,e)return e()}finally{Al.T=t,zn.p=n,zn.d.f()}};Rn.preconnect=function(e,t){typeof e=="string"&&(t?(t=t.crossOrigin,t=typeof t=="string"?t==="use-credentials"?t:"":void 0):t=null,zn.d.C(e,t))};Rn.prefetchDNS=function(e){typeof e=="string"&&zn.d.D(e)};Rn.preinit=function(e,t){if(typeof e=="string"&&t&&typeof t.as=="string"){var n=t.as,i=_u(n,t.crossOrigin),s=typeof t.integrity=="string"?t.integrity:void 0,a=typeof t.fetchPriority=="string"?t.fetchPriority:void 0;n==="style"?zn.d.S(e,typeof t.precedence=="string"?t.precedence:void 0,{crossOrigin:i,integrity:s,fetchPriority:a}):n==="script"&&zn.d.X(e,{crossOrigin:i,integrity:s,fetchPriority:a,nonce:typeof t.nonce=="string"?t.nonce:void 0})}};Rn.preinitModule=function(e,t){if(typeof e=="string")if(typeof t=="object"&&t!==null){if(t.as==null||t.as==="script"){var n=_u(t.as,t.crossOrigin);zn.d.M(e,{crossOrigin:n,integrity:typeof t.integrity=="string"?t.integrity:void 0,nonce:typeof t.nonce=="string"?t.nonce:void 0,fetchPriority:typeof t.fetchPriority=="string"?t.fetchPriority:void 0})}}else t==null&&zn.d.M(e)};Rn.preload=function(e,t){if(typeof e=="string"&&typeof t=="object"&&t!==null&&typeof t.as=="string"){var n=t.as,i=_u(n,t.crossOrigin);zn.d.L(e,n,{crossOrigin:i,integrity:typeof t.integrity=="string"?t.integrity:void 0,nonce:typeof t.nonce=="string"?t.nonce:void 0,type:typeof t.type=="string"?t.type:void 0,fetchPriority:typeof t.fetchPriority=="string"?t.fetchPriority:void 0,referrerPolicy:typeof t.referrerPolicy=="string"?t.referrerPolicy:void 0,imageSrcSet:typeof t.imageSrcSet=="string"?t.imageSrcSet:void 0,imageSizes:typeof t.imageSizes=="string"?t.imageSizes:void 0,media:typeof t.media=="string"?t.media:void 0})}};Rn.preloadModule=function(e,t){if(typeof e=="string")if(t){var n=_u(t.as,t.crossOrigin);zn.d.m(e,{as:typeof t.as=="string"&&t.as!=="script"?t.as:void 0,crossOrigin:n,integrity:typeof t.integrity=="string"?t.integrity:void 0,nonce:typeof t.nonce=="string"?t.nonce:void 0,fetchPriority:typeof t.fetchPriority=="string"?t.fetchPriority:void 0})}else zn.d.m(e)};Rn.requestFormReset=function(e){zn.d.r(e)};Rn.unstable_batchedUpdates=function(e,t){return e(t)};Rn.useFormState=function(e,t,n){return Al.H.useFormState(e,t,n)};Rn.useFormStatus=function(){return Al.H.useHostTransitionStatus()};Rn.version="19.3.1"});var yx=As((ML,_x)=>{"use strict";function xx(){if(!(typeof __REACT_DEVTOOLS_GLOBAL_HOOK__=="undefined"||typeof __REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE!="function"))try{__REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE(xx)}catch(e){console.error(e)}}xx(),_x.exports=vx()});var r1=As(tf=>{"use strict";var an=px(),ay=Cs(),dE=yx();function it(e){var t="https://react.dev/errors/"+e;if(1<arguments.length){t+="?args[]="+encodeURIComponent(arguments[1]);for(var n=2;n<arguments.length;n++)t+="&args[]="+encodeURIComponent(arguments[n])}return"Minified React error #"+e+"; visit "+t+" for the full message or use the non-minified dev environment for full errors and additional helpful warnings."}function ry(e){return!(!e||e.nodeType!==1&&e.nodeType!==9&&e.nodeType!==11)}function pc(e){for(var t=e,n=t;n&&!n.alternate;)t=n,(t.flags&4098)!==0&&(e=t.return),n=t.return;for(;t.return;)t=t.return;return t.tag===3?e:null}function oy(e){if(e.tag===13){var t=e.memoizedState;if(t===null&&(e=e.alternate,e!==null&&(t=e.memoizedState)),t!==null)return t.dehydrated}return null}function ly(e){if(e.tag===31){var t=e.memoizedState;if(t===null&&(e=e.alternate,e!==null&&(t=e.memoizedState)),t!==null)return t.dehydrated}return null}function bx(e){if(pc(e)!==e)throw Error(it(188))}function fE(e){var t=e.alternate;if(!t){if(t=pc(e),t===null)throw Error(it(188));return t!==e?null:e}for(var n=e,i=t;;){var s=n.return;if(s===null)break;var a=s.alternate;if(a===null){if(i=s.return,i!==null){n=i;continue}break}if(s.child===a.child){for(a=s.child;a;){if(a===n)return bx(s),e;if(a===i)return bx(s),t;a=a.sibling}throw Error(it(188))}if(n.return!==i.return)n=s,i=a;else{for(var r=!1,o=s.child;o;){if(o===n){r=!0,n=s,i=a;break}if(o===i){r=!0,i=s,n=a;break}o=o.sibling}if(!r){for(o=a.child;o;){if(o===n){r=!0,n=a,i=s;break}if(o===i){r=!0,i=a,n=s;break}o=o.sibling}if(!r)throw Error(it(189))}}if(n.alternate!==i)throw Error(it(190))}if(n.tag!==3)throw Error(it(188));return n.stateNode.current===n?e:t}function cy(e){var t=e.tag;if(t===5||t===26||t===27||t===6)return e;for(e=e.child;e!==null;){if(t=cy(e),t!==null)return t;e=e.sibling}return null}function jn(e,t,n,i,s,a){for(;e!==null;){if((e.tag===5||e.tag===27||e.tag===6)&&n(e,i,s,a)||(e.tag!==22||e.memoizedState===null)&&(t||e.tag!==5&&e.tag!==27)&&jn(e.child,t,n,i,s,a))return!0;e=e.sibling}return!1}function br(e){for(e=e.return;e!==null;){if(e.tag===3||e.tag===5||e.tag===27)return e;e=e.return}return null}function Sx(e){var t=!1;for(e=e.return;e!==null&&(e.tag===4&&(t=!0),!(e.tag===3||e.tag===5||e.tag===27));)e=e.return;return t}function uy(e){var t=[null,null],n=br(e);return n===null||dy(t,e,n.child,{foundSelf:!1}),t}function dy(e,t,n,i){for(;n!==null;){if(n===t)i.foundSelf=!0;else if(n.tag===5||n.tag===27||n.tag===6){if(i.foundSelf)return e[1]=n,!0;e[0]=n}else if((n.tag!==22||n.memoizedState===null)&&dy(e,t,n.child,i))return!0;n=n.sibling}return!1}function sn(e){switch(e.tag){case 5:case 27:case 6:return e.stateNode;case 3:return e.stateNode.containerInfo;default:throw Error(it(559))}}var jr=null,kp=null;function hE(e,t,n){return e===n?!0:e===t?(jr=e,!0):!1}function pE(e,t,n){return e===n?(kp=e,!1):e===t?(kp!==null&&(jr=e),!0):!1}function Mx(e){if(e===null)return null;do e=e===null?null:e.return;while(e&&e.tag!==5&&e.tag!==27&&e.tag!==3);return e||null}function Vp(e,t,n){for(var i=0,s=e;s;s=n(s))i++;s=0;for(var a=t;a;a=n(a))s++;for(;0<i-s;)e=n(e),i--;for(;0<s-i;)t=n(t),s--;for(;i--;){if(e===t||t!==null&&e===t.alternate)return e;e=n(e),t=n(t)}return null}var Ae=Object.assign,mE=Symbol.for("react.element"),yu=Symbol.for("react.transitional.element"),Ul=Symbol.for("react.portal"),$r=Symbol.for("react.fragment"),fy=Symbol.for("react.strict_mode"),Xp=Symbol.for("react.profiler"),hy=Symbol.for("react.consumer"),as=Symbol.for("react.context"),$m=Symbol.for("react.forward_ref"),Wp=Symbol.for("react.suspense"),qp=Symbol.for("react.suspense_list"),tg=Symbol.for("react.memo"),ua=Symbol.for("react.lazy"),Yp=Symbol.for("react.activity"),gE=Symbol.for("react.legacy_hidden"),vE=Symbol.for("react.memo_cache_sentinel"),Zp=Symbol.for("react.view_transition"),xE=Symbol.for("react.recoverable"),wx=Symbol.iterator;function Cl(e){return e===null||typeof e!="object"?null:(e=wx&&e[wx]||e["@@iterator"],typeof e=="function"?e:null)}var _E=Symbol.for("react.client.reference");function Kp(e){if(e==null)return null;if(typeof e=="function")return e.$$typeof===_E?null:e.displayName||e.name||null;if(typeof e=="string")return e;switch(e){case $r:return"Fragment";case Xp:return"Profiler";case fy:return"StrictMode";case Wp:return"Suspense";case qp:return"SuspenseList";case Yp:return"Activity";case Zp:return"ViewTransition"}if(typeof e=="object")switch(e.$$typeof){case Ul:return"Portal";case as:return e.displayName||"Context";case hy:return(e._context.displayName||"Context")+".Consumer";case $m:var t=e.render;return e=e.displayName,e||(e=t.displayName||t.name||"",e=e!==""?"ForwardRef("+e+")":"ForwardRef"),e;case tg:return t=e.displayName||null,t!==null?t:Kp(e.type)||"Memo";case ua:t=e._payload,e=e._init;try{return Kp(e(t))}catch{}}return null}var Il=Array.isArray,zt=ay.__CLIENT_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE,pe=dE.__DOM_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE,lr={pending:!1,data:null,method:null,action:null},Jp=[],to=-1;function fs(e){return{current:e}}function bn(e){0>to||(e.current=Jp[to],Jp[to]=null,to--)}function Oe(e,t){to++,Jp[to]=e.current,e.current=t}var cs=fs(null),jl=fs(null),_a=fs(null),rd=fs(null);function od(e,t){switch(Oe(_a,t),Oe(jl,e),Oe(cs,null),t.nodeType){case 9:case 11:e=(e=t.documentElement)&&(e=e.namespaceURI)?B_(e):0;break;default:if(e=t.tagName,t=t.namespaceURI)t=B_(t),e=IS(t,e);else switch(e){case"svg":e=1;break;case"math":e=2;break;default:e=0}}bn(cs),Oe(cs,e)}function bo(){bn(cs),bn(jl),bn(_a)}function Qp(e){var t=e.memoizedState;t!==null&&(Do._currentValue=t.memoizedState,Oe(rd,e)),t=cs.current;var n=IS(t,e.type);t!==n&&(Oe(jl,e),Oe(cs,n))}function ld(e){jl.current===e&&(bn(cs),bn(jl)),rd.current===e&&(bn(rd),Do._currentValue=lr)}var dp,Ex;function la(e){if(dp===void 0)try{throw Error()}catch(n){var t=n.stack.trim().match(/\n( *(at )?)/);dp=t&&t[1]||"",Ex=-1<n.stack.indexOf(`
    at`)?" (<anonymous>)":-1<n.stack.indexOf("@")?"@unknown:0:0":""}return`
`+dp+e+Ex}var fp=!1;function hp(e,t){if(!e||fp)return"";fp=!0;var n=Error.prepareStackTrace;Error.prepareStackTrace=void 0;try{var i={DetermineComponentFrameRoot:function(){try{if(t){var p=function(){throw Error()};if(Object.defineProperty(p.prototype,"props",{set:function(){throw Error()}}),typeof Reflect=="object"&&Reflect.construct){try{Reflect.construct(p,[])}catch(x){var d=x}Reflect.construct(e,[],p)}else{try{p.call()}catch(x){d=x}p=!1;try{var h=Object.getOwnPropertyDescriptor(e.prototype,"props");Object.defineProperty(e.prototype,"props",{configurable:!0,set:function(){throw Error()}}),p=!0,new e}finally{p&&(h!==void 0?Object.defineProperty(e.prototype,"props",h):delete e.prototype.props)}}}else{try{throw Error()}catch(x){d=x}(p=e())&&typeof p.catch=="function"&&p.catch(function(){})}}catch(x){if(x&&d&&typeof x.stack=="string")return[x.stack,d.stack]}return[null,null]}};i.DetermineComponentFrameRoot.displayName="DetermineComponentFrameRoot";var s=Object.getOwnPropertyDescriptor(i.DetermineComponentFrameRoot,"name");s&&s.configurable&&Object.defineProperty(i.DetermineComponentFrameRoot,"name",{value:"DetermineComponentFrameRoot"});var a=i.DetermineComponentFrameRoot(),r=a[0],o=a[1];if(r&&o){var l=r.split(`
`),c=o.split(`
`);for(s=i=0;i<l.length&&!l[i].includes("DetermineComponentFrameRoot");)i++;for(;s<c.length&&!c[s].includes("DetermineComponentFrameRoot");)s++;if(i===l.length||s===c.length)for(i=l.length-1,s=c.length-1;1<=i&&0<=s&&l[i]!==c[s];)s--;for(;1<=i&&0<=s;i--,s--)if(l[i]!==c[s]){if(i!==1||s!==1)do if(i--,s--,0>s||l[i]!==c[s]){var f=`
`+l[i].replace(" at new "," at ");return e.displayName&&f.includes("<anonymous>")&&(f=f.replace("<anonymous>",e.displayName)),f}while(1<=i&&0<=s);break}}}finally{fp=!1,Error.prepareStackTrace=n}return(n=e?e.displayName||e.name:"")?la(n):""}function yE(e,t){switch(e.tag){case 26:case 27:case 5:return la(e.type);case 16:return la("Lazy");case 13:return e.child!==t&&t!==null?la("Suspense Fallback"):la("Suspense");case 19:return la("SuspenseList");case 0:case 15:return hp(e.type,!1);case 11:return hp(e.type.render,!1);case 1:return hp(e.type,!0);case 31:return la("Activity");case 30:return la("ViewTransition");default:return""}}function Tx(e){try{var t="",n=null;do t+=yE(e,n),n=e,e=e.return;while(e);return t}catch(i){return`
Error generating stack: `+i.message+`
`+i.stack}}var jp=Object.prototype.hasOwnProperty,eg=an.unstable_scheduleCallback,pp=an.unstable_cancelCallback,bE=an.unstable_shouldYield,SE=an.unstable_requestPaint,ci=an.unstable_now,ME=an.unstable_getCurrentPriorityLevel,py=an.unstable_ImmediatePriority,my=an.unstable_UserBlockingPriority,cd=an.unstable_NormalPriority,wE=an.unstable_LowPriority,gy=an.unstable_IdlePriority,EE=an.log,TE=an.unstable_setDisableYieldValue,mc=null,ui=null;function ha(e){if(typeof EE=="function"&&TE(e),ui&&typeof ui.setStrictMode=="function")try{ui.setStrictMode(mc,e)}catch{}}var di=Math.clz32?Math.clz32:NE,AE=Math.log,CE=Math.LN2;function NE(e){return e>>>=0,e===0?32:31-(AE(e)/CE|0)|0}var bu=256,Su=262144,Mu=4194304;function ir(e){var t=e&42;if(t!==0)return t;switch(e&-e){case 1:return 1;case 2:return 2;case 4:return 4;case 8:return 8;case 16:return 16;case 32:return 32;case 64:return 64;case 128:return 128;case 256:case 512:case 1024:case 2048:case 4096:case 8192:case 16384:case 32768:case 65536:case 131072:return e&-e;case 262144:case 524288:case 1048576:case 2097152:return e&3932160;case 4194304:case 8388608:case 16777216:case 33554432:return e&62914560;case 67108864:return 67108864;case 134217728:return 134217728;case 268435456:return 268435456;case 536870912:return 536870912;case 1073741824:return 0;default:return e}}function Id(e,t,n){var i=e.pendingLanes;if(i===0)return 0;var s=0,a=e.suspendedLanes,r=e.pingedLanes;e=e.warmLanes;var o=i&134217727;return o!==0?(i=o&~a,i!==0?s=ir(i):(r&=o,r!==0?s=ir(r):n||(n=o&~e,n!==0&&(s=ir(n))))):(o=i&~a,o!==0?s=ir(o):r!==0?s=ir(r):n||(n=i&~e,n!==0&&(s=ir(n)))),s===0?0:t!==0&&t!==s&&(t&a)===0&&(a=s&-s,n=t&-t,a>=n||a===32&&(n&4194048)!==0)?t:s}function gc(e,t){return(e.pendingLanes&~(e.suspendedLanes&~e.pingedLanes)&t)===0}function vy(e,t){(t&8)!==0&&(t|=t&32);var n=e.entangledLanes;if(n!==0)for(e=e.entanglements,n&=t;0<n;){var i=31-di(n),s=1<<i;t|=e[i],n&=~s}return t}function RE(e,t){switch(e){case 1:case 2:case 4:case 8:case 64:return t+250;case 16:case 32:case 128:case 256:case 512:case 1024:case 2048:case 4096:case 8192:case 16384:case 32768:case 65536:case 131072:case 262144:case 524288:case 1048576:case 2097152:return t+5e3;case 4194304:case 8388608:case 16777216:case 33554432:return-1;case 67108864:case 134217728:case 268435456:case 536870912:case 1073741824:return-1;default:return-1}}function xy(){var e=Mu;return Mu<<=1,(Mu&62914560)===0&&(Mu=4194304),e}function mp(e){for(var t=[],n=0;31>n;n++)t.push(e);return t}function vc(e,t){e.pendingLanes|=t,t!==268435456&&(e.suspendedLanes=0,e.pingedLanes=0,e.warmLanes=0)}function DE(e,t,n,i,s,a){var r=e.pendingLanes;e.pendingLanes=n,e.suspendedLanes=0,e.pingedLanes=0,e.warmLanes=0,e.expiredLanes&=n,e.entangledLanes&=n,e.errorRecoveryDisabledLanes&=n,e.shellSuspendCounter=0;var o=e.entanglements,l=e.expirationTimes,c=e.hiddenUpdates;for(n=r&~n;0<n;){var f=31-di(n),p=1<<f;o[f]=0,l[f]=-1;var d=c[f];if(d!==null)for(c[f]=null,f=0;f<d.length;f++){var h=d[f];h!==null&&(h.lane&=-536870913)}n&=~p}i!==0&&_y(e,i,0),a!==0&&s===0&&e.tag!==0&&(e.suspendedLanes|=a&~(r&~t))}function _y(e,t,n){e.pendingLanes|=t,e.suspendedLanes&=~t;var i=31-di(t);e.entangledLanes|=t,e.entanglements[i]=e.entanglements[i]|1073741824|n&261930}function yy(e,t){var n=e.entangledLanes|=t;for(e=e.entanglements;n;){var i=31-di(n),s=1<<i;s&t|e[i]&t&&(e[i]|=t),n&=~s}}function by(e,t){var n=t&-t;return n=(n&42)!==0?1:ng(n),(n&(e.suspendedLanes|t))!==0?0:n}function ng(e){switch(e){case 2:e=1;break;case 8:e=4;break;case 32:e=16;break;case 256:case 512:case 1024:case 2048:case 4096:case 8192:case 16384:case 32768:case 65536:case 131072:case 262144:case 524288:case 1048576:case 2097152:case 4194304:case 8388608:case 16777216:case 33554432:e=128;break;case 268435456:e=134217728;break;default:e=0}return e}function ig(e){return e&=-e,2<e?8<e?(e&134217727)!==0?32:268435456:8:2}function Sy(){var e=pe.p;return e!==0?e:(e=window.event,e===void 0?32:i1(e.type))}function Ax(e,t){var n=pe.p;try{return pe.p=e,t()}finally{pe.p=n}}var ks=Math.random().toString(36).slice(2),_n="__reactFiber$"+ks,$n="__reactProps$"+ks,Uo="__reactContainer$"+ks,Cx="__reactEvents$"+ks,LE="__reactListeners$"+ks,OE="__reactHandles$"+ks,Nx="__reactResources$"+ks,xc="__reactMarker$"+ks,ud="__reactLoad$"+ks;function Pd(e){delete e[_n],delete e[$n],delete e[LE],delete e[OE]}function rr(e){var t;if(t=e[_n])return t;for(var n=e.parentNode;n;){if(t=n[Uo]||n[_n]){if(n=t.alternate,t.child!==null||n!==null&&n.child!==null)for(e=q_(e);e!==null;){if(n=e[_n])return n;e=q_(e)}return t}e=n,n=e.parentNode}return null}function Io(e){if(e=e[_n]||e[Uo]){var t=e.tag;if(t===5||t===6||t===13||t===31||t===26||t===27||t===3)return e}return null}function Pl(e){var t=e.tag;if(t===5||t===26||t===27||t===6)return e.stateNode;throw Error(it(33))}function uo(e){var t=e[Nx];return t||(t=e[Nx]={hoistableStyles:new Map,hoistableScripts:new Map}),t}function fn(e){e[xc]=!0}function My(e){e[ud]=void 0}var wy=new Set,Ey={};function Sr(e,t){So(e,t),So(e+"Capture",t)}function So(e,t){for(Ey[e]=t,e=0;e<t.length;e++)wy.add(t[e])}var UE=RegExp("^[:A-Z_a-z\\u00C0-\\u00D6\\u00D8-\\u00F6\\u00F8-\\u02FF\\u0370-\\u037D\\u037F-\\u1FFF\\u200C-\\u200D\\u2070-\\u218F\\u2C00-\\u2FEF\\u3001-\\uD7FF\\uF900-\\uFDCF\\uFDF0-\\uFFFD][:A-Z_a-z\\u00C0-\\u00D6\\u00D8-\\u00F6\\u00F8-\\u02FF\\u0370-\\u037D\\u037F-\\u1FFF\\u200C-\\u200D\\u2070-\\u218F\\u2C00-\\u2FEF\\u3001-\\uD7FF\\uF900-\\uFDCF\\uFDF0-\\uFFFD\\-.0-9\\u00B7\\u0300-\\u036F\\u203F-\\u2040]*$"),Rx={},Dx={};function IE(e){return jp.call(Dx,e)?!0:jp.call(Rx,e)?!1:UE.test(e)?Dx[e]=!0:(Rx[e]=!0,!1)}var de=!1;function Lx(){var e=de;return de=!1,e}function Gu(e,t,n){if(IE(t))if(n===null)e.removeAttribute(t);else{switch(typeof n){case"undefined":case"function":case"symbol":e.removeAttribute(t);return;case"boolean":var i=t.toLowerCase().slice(0,5);if(i!=="data-"&&i!=="aria-"){e.removeAttribute(t);return}}e.setAttribute(t,n)}}function wu(e,t,n){if(n===null)e.removeAttribute(t);else{switch(typeof n){case"undefined":case"function":case"symbol":case"boolean":e.removeAttribute(t);return}e.setAttribute(t,n)}}function Rs(e,t,n,i){if(i===null)e.removeAttribute(n);else{switch(typeof i){case"undefined":case"function":case"symbol":case"boolean":e.removeAttribute(n);return}e.setAttributeNS(t,n,i)}}function ai(e){switch(typeof e){case"bigint":case"boolean":case"number":case"string":case"undefined":return e;case"object":return e;default:return""}}function Ty(e){var t=e.type;return(e=e.nodeName)&&e.toLowerCase()==="input"&&(t==="checkbox"||t==="radio")}function PE(e,t,n){var i=Object.getOwnPropertyDescriptor(e.constructor.prototype,t);if(!e.hasOwnProperty(t)&&typeof i!="undefined"&&typeof i.get=="function"&&typeof i.set=="function"){var s=i.get,a=i.set;return Object.defineProperty(e,t,{configurable:!0,get:function(){return s.call(this)},set:function(r){n=""+r,a.call(this,r)}}),Object.defineProperty(e,t,{enumerable:i.enumerable}),{getValue:function(){return n},setValue:function(r){n=""+r},stopTracking:function(){e._valueTracker=null,delete e[t]}}}}function $p(e){if(!e._valueTracker){var t=Ty(e)?"checked":"value";e._valueTracker=PE(e,t,""+e[t])}}function Ay(e){if(!e)return!1;var t=e._valueTracker;if(!t)return!0;var n=t.getValue(),i="";return e&&(i=Ty(e)?e.checked?"true":"false":e.value),e=i,e!==n?(t.setValue(e),!0):!1}var FE=/[\n"\\]/g;function Ai(e){return e.replace(FE,function(t){return"\\"+t.charCodeAt(0).toString(16)+" "})}function tm(e,t,n,i,s,a,r,o){e.name="",r!=null&&typeof r!="function"&&typeof r!="symbol"&&typeof r!="boolean"?e.type=r:e.removeAttribute("type"),t!=null?r==="number"?(t===0&&e.value===""||e.value!=t)&&(e.value=""+ai(t)):e.value!==""+ai(t)&&(e.value=""+ai(t)):r!=="submit"&&r!=="reset"||e.removeAttribute("value"),t!=null?r==="number"&&e.value==t?gp(e,ai(e.value)):gp(e,ai(t)):n!=null?gp(e,ai(n)):i!=null&&e.removeAttribute("value"),s==null&&a!=null&&(e.defaultChecked=!!a),s!=null&&(e.checked=s&&typeof s!="function"&&typeof s!="symbol"),o!=null&&typeof o!="function"&&typeof o!="symbol"&&typeof o!="boolean"?e.name=""+ai(o):e.removeAttribute("name")}function Cy(e,t,n,i,s,a,r,o){if(a!=null&&typeof a!="function"&&typeof a!="symbol"&&typeof a!="boolean"&&(e.type=a),t!=null||n!=null){if(!(a!=="submit"&&a!=="reset"||t!=null)){$p(e);return}n=n!=null?""+ai(n):"",t=t!=null?""+ai(t):n,o||t===e.value||(e.value=t),e.defaultValue=t}i=i!=null?i:s,i=typeof i!="function"&&typeof i!="symbol"&&!!i,e.checked=o?e.checked:!!i,e.defaultChecked=!!i,r!=null&&typeof r!="function"&&typeof r!="symbol"&&typeof r!="boolean"&&(e.name=r),$p(e)}function gp(e,t){e.defaultValue!==""+t&&(e.defaultValue=""+t)}function fo(e,t,n,i){if(e=e.options,t){t={};for(var s=0;s<n.length;s++)t["$"+n[s]]=!0;for(n=0;n<e.length;n++)s=t.hasOwnProperty("$"+e[n].value),e[n].selected!==s&&(e[n].selected=s),s&&i&&(e[n].defaultSelected=!0)}else{for(n=""+ai(n),t=null,s=0;s<e.length;s++){if(e[s].value===n){e[s].selected=!0,i&&(e[s].defaultSelected=!0);return}t!==null||e[s].disabled||(t=e[s])}t!==null&&(t.selected=!0)}}function Ny(e,t,n){if(t!=null&&(t=""+ai(t),t!==e.value&&(e.value=t),n==null)){e.defaultValue!==t&&(e.defaultValue=t);return}e.defaultValue=n!=null?""+ai(n):""}function Ry(e,t,n,i){if(t==null){if(i!=null){if(n!=null)throw Error(it(92));if(Il(i)){if(1<i.length)throw Error(it(93));i=i[0]}n=i}n==null&&(n=""),t=n}n=ai(t),e.defaultValue=n,i=e.textContent,i===n&&i!==""&&i!==null&&(e.value=i),$p(e)}function Mo(e,t){if(t){var n=e.firstChild;if(n&&n===e.lastChild&&n.nodeType===3){n.nodeValue=t;return}}e.textContent=t}var BE=new Set("animationIterationCount aspectRatio borderImageOutset borderImageSlice borderImageWidth boxFlex boxFlexGroup boxOrdinalGroup columnCount columns flex flexGrow flexPositive flexShrink flexNegative flexOrder gridArea gridRow gridRowEnd gridRowSpan gridRowStart gridColumn gridColumnEnd gridColumnSpan gridColumnStart fontWeight lineClamp lineHeight opacity order orphans scale tabSize widows zIndex zoom fillOpacity floodOpacity stopOpacity strokeDasharray strokeDashoffset strokeMiterlimit strokeOpacity strokeWidth MozAnimationIterationCount MozBoxFlex MozBoxFlexGroup MozLineClamp msAnimationIterationCount msFlex msZoom msFlexGrow msFlexNegative msFlexOrder msFlexPositive msFlexShrink msGridColumn msGridColumnSpan msGridRow msGridRowSpan WebkitAnimationIterationCount WebkitBoxFlex WebKitBoxFlexGroup WebkitBoxOrdinalGroup WebkitColumnCount WebkitColumns WebkitFlex WebkitFlexGrow WebkitFlexPositive WebkitFlexShrink WebkitLineClamp".split(" "));function Ox(e,t,n){var i=t.indexOf("--")===0;n==null||typeof n=="boolean"||n===""?i?e.setProperty(t,""):t==="float"?e.cssFloat="":e[t]="":i?e.setProperty(t,n):typeof n!="number"||n===0||BE.has(t)?t==="float"?e.cssFloat=n:e[t]=(""+n).trim():e[t]=n+"px"}function Dy(e,t,n){if(t!=null&&typeof t!="object")throw Error(it(62));if(e=e.style,n!=null){for(var i in n)!n.hasOwnProperty(i)||t!=null&&t.hasOwnProperty(i)||(i.indexOf("--")===0?e.setProperty(i,""):i==="float"?e.cssFloat="":e[i]="",de=!0);for(var s in t)i=t[s],t.hasOwnProperty(s)&&n[s]!==i&&(Ox(e,s,i),de=!0)}else for(var a in t)t.hasOwnProperty(a)&&Ox(e,a,t[a])}function sg(e){if(e.indexOf("-")===-1)return!1;switch(e){case"annotation-xml":case"color-profile":case"font-face":case"font-face-src":case"font-face-uri":case"font-face-format":case"font-face-name":case"missing-glyph":return!1;default:return!0}}var zE=new Map([["acceptCharset","accept-charset"],["htmlFor","for"],["httpEquiv","http-equiv"],["crossOrigin","crossorigin"],["accentHeight","accent-height"],["alignmentBaseline","alignment-baseline"],["arabicForm","arabic-form"],["baselineShift","baseline-shift"],["capHeight","cap-height"],["clipPath","clip-path"],["clipRule","clip-rule"],["colorInterpolation","color-interpolation"],["colorInterpolationFilters","color-interpolation-filters"],["colorProfile","color-profile"],["colorRendering","color-rendering"],["dominantBaseline","dominant-baseline"],["enableBackground","enable-background"],["fillOpacity","fill-opacity"],["fillRule","fill-rule"],["floodColor","flood-color"],["floodOpacity","flood-opacity"],["fontFamily","font-family"],["fontSize","font-size"],["fontSizeAdjust","font-size-adjust"],["fontStretch","font-stretch"],["fontStyle","font-style"],["fontVariant","font-variant"],["fontWeight","font-weight"],["glyphName","glyph-name"],["glyphOrientationHorizontal","glyph-orientation-horizontal"],["glyphOrientationVertical","glyph-orientation-vertical"],["horizAdvX","horiz-adv-x"],["horizOriginX","horiz-origin-x"],["imageRendering","image-rendering"],["letterSpacing","letter-spacing"],["lightingColor","lighting-color"],["markerEnd","marker-end"],["markerMid","marker-mid"],["markerStart","marker-start"],["maskType","mask-type"],["overlinePosition","overline-position"],["overlineThickness","overline-thickness"],["paintOrder","paint-order"],["panose-1","panose-1"],["pointerEvents","pointer-events"],["renderingIntent","rendering-intent"],["shapeRendering","shape-rendering"],["stopColor","stop-color"],["stopOpacity","stop-opacity"],["strikethroughPosition","strikethrough-position"],["strikethroughThickness","strikethrough-thickness"],["strokeDasharray","stroke-dasharray"],["strokeDashoffset","stroke-dashoffset"],["strokeLinecap","stroke-linecap"],["strokeLinejoin","stroke-linejoin"],["strokeMiterlimit","stroke-miterlimit"],["strokeOpacity","stroke-opacity"],["strokeWidth","stroke-width"],["textAnchor","text-anchor"],["textDecoration","text-decoration"],["textRendering","text-rendering"],["transformOrigin","transform-origin"],["underlinePosition","underline-position"],["underlineThickness","underline-thickness"],["unicodeBidi","unicode-bidi"],["unicodeRange","unicode-range"],["unitsPerEm","units-per-em"],["vAlphabetic","v-alphabetic"],["vHanging","v-hanging"],["vIdeographic","v-ideographic"],["vMathematical","v-mathematical"],["vectorEffect","vector-effect"],["vertAdvY","vert-adv-y"],["vertOriginX","vert-origin-x"],["vertOriginY","vert-origin-y"],["wordSpacing","word-spacing"],["writingMode","writing-mode"],["xmlnsXlink","xmlns:xlink"],["xHeight","x-height"]]),HE=/^[\u0000-\u001F ]*j[\r\n\t]*a[\r\n\t]*v[\r\n\t]*a[\r\n\t]*s[\r\n\t]*c[\r\n\t]*r[\r\n\t]*i[\r\n\t]*p[\r\n\t]*t[\r\n\t]*:/i;function ku(e){return HE.test(""+e)?"javascript:throw new Error('React has blocked a javascript: URL as a security precaution.')":e}function rs(){}var em=null;function ag(e){return e=e.target||e.srcElement||window,e.correspondingUseElement&&(e=e.correspondingUseElement),e.nodeType===3?e.parentNode:e}var eo=null,ho=null;function Ux(e){var t=Io(e);if(t&&(e=t.stateNode)){var n=e[$n]||null;t:switch(e=t.stateNode,t.type){case"input":if(tm(e,n.value,n.defaultValue,n.defaultValue,n.checked,n.defaultChecked,n.type,n.name),t=n.name,n.type==="radio"&&t!=null){for(n=e;n.parentNode;)n=n.parentNode;for(n=n.querySelectorAll('input[name="'+Ai(""+t)+'"][type="radio"]'),t=0;t<n.length;t++){var i=n[t];if(i!==e&&i.form===e.form){var s=i[$n]||null;if(!s)throw Error(it(90));tm(i,s.value,s.defaultValue,s.defaultValue,s.checked,s.defaultChecked,s.type,s.name)}}for(t=0;t<n.length;t++)i=n[t],i.form===e.form&&Ay(i)}break t;case"textarea":Ny(e,n.value,n.defaultValue);break t;case"select":t=n.value,t!=null&&fo(e,!!n.multiple,t,!1)}}}var vp=!1;function Ly(e,t,n){if(vp)return e(t,n);vp=!0;try{var i=e(t);return i}finally{if(vp=!1,(eo!==null||ho!==null)&&(Jd(),eo&&(t=eo,e=ho,ho=eo=null,Ux(t),e)))for(t=0;t<e.length;t++)Ux(e[t])}}function $l(e,t){var n=e.stateNode;if(n===null)return null;var i=n[$n]||null;if(i===null)return null;n=i[t];t:switch(t){case"onClick":case"onClickCapture":case"onDoubleClick":case"onDoubleClickCapture":case"onMouseDown":case"onMouseDownCapture":case"onMouseMove":case"onMouseMoveCapture":case"onMouseUp":case"onMouseUpCapture":case"onMouseEnter":(i=!i.disabled)||(e=e.type,i=!(e==="button"||e==="input"||e==="select"||e==="textarea")),e=!i;break t;default:e=!1}if(e)return null;if(n&&typeof n!="function")throw Error(it(231,t,typeof n));return n}var Ps=!(typeof window=="undefined"||typeof window.document=="undefined"||typeof window.document.createElement=="undefined"),nm=!1;if(Ps)try{qr={},Object.defineProperty(qr,"passive",{get:function(){nm=!0}}),window.addEventListener("test",qr,qr),window.removeEventListener("test",qr,qr)}catch{nm=!1}var qr,pa=null,rg=null,Vu=null;function Oy(){if(Vu)return Vu;var e,t=rg,n=t.length,i,s="value"in pa?pa.value:pa.textContent,a=s.length;for(e=0;e<n&&t[e]===s[e];e++);var r=n-e;for(i=1;i<=r&&t[n-i]===s[a-i];i++);return Vu=s.slice(e,1<i?1-i:void 0)}function Xu(e){var t=e.keyCode;return"charCode"in e?(e=e.charCode,e===0&&t===13&&(e=13)):e=t,e===10&&(e=13),32<=e||e===13?e:0}function Eu(){return!0}function Ix(){return!1}function Vn(e){function t(n,i,s,a,r){this._reactName=n,this._targetInst=s,this.type=i,this.nativeEvent=a,this.target=r,this.currentTarget=null;for(var o in e)e.hasOwnProperty(o)&&(n=e[o],this[o]=n?n(a):a[o]);return this.isDefaultPrevented=(a.defaultPrevented!=null?a.defaultPrevented:a.returnValue===!1)?Eu:Ix,this.isPropagationStopped=Ix,this}return Ae(t.prototype,{preventDefault:function(){this.defaultPrevented=!0;var n=this.nativeEvent;n&&(n.preventDefault?n.preventDefault():typeof n.returnValue!="unknown"&&(n.returnValue=!1),this.isDefaultPrevented=Eu)},stopPropagation:function(){var n=this.nativeEvent;n&&(n.stopPropagation?n.stopPropagation():typeof n.cancelBubble!="unknown"&&(n.cancelBubble=!0),this.isPropagationStopped=Eu)},persist:function(){},isPersistent:Eu}),t}var Ua={eventPhase:0,bubbles:0,cancelable:0,timeStamp:function(e){return e.timeStamp||Date.now()},defaultPrevented:0,isTrusted:0},Fd=Vn(Ua),_c=Ae({},Ua,{view:0,detail:0}),GE=Vn(_c),xp,_p,Nl,Bd=Ae({},_c,{screenX:0,screenY:0,clientX:0,clientY:0,pageX:0,pageY:0,ctrlKey:0,shiftKey:0,altKey:0,metaKey:0,getModifierState:og,button:0,buttons:0,relatedTarget:function(e){return e.relatedTarget===void 0?e.fromElement===e.srcElement?e.toElement:e.fromElement:e.relatedTarget},movementX:function(e){return"movementX"in e?e.movementX:(e!==Nl&&(Nl&&e.type==="mousemove"?(xp=e.screenX-Nl.screenX,_p=e.screenY-Nl.screenY):_p=xp=0,Nl=e),xp)},movementY:function(e){return"movementY"in e?e.movementY:_p}}),Px=Vn(Bd),kE=Ae({},Bd,{dataTransfer:0}),VE=Vn(kE),XE=Ae({},_c,{relatedTarget:0}),yp=Vn(XE),WE=Ae({},Ua,{animationName:0,elapsedTime:0,pseudoElement:0}),qE=Vn(WE),YE=Ae({},Ua,{clipboardData:function(e){return"clipboardData"in e?e.clipboardData:window.clipboardData}}),ZE=Vn(YE),KE=Ae({},Ua,{data:0}),Fx=Vn(KE),JE={Esc:"Escape",Spacebar:" ",Left:"ArrowLeft",Up:"ArrowUp",Right:"ArrowRight",Down:"ArrowDown",Del:"Delete",Win:"OS",Menu:"ContextMenu",Apps:"ContextMenu",Scroll:"ScrollLock",MozPrintableKey:"Unidentified"},QE={8:"Backspace",9:"Tab",12:"Clear",13:"Enter",16:"Shift",17:"Control",18:"Alt",19:"Pause",20:"CapsLock",27:"Escape",32:" ",33:"PageUp",34:"PageDown",35:"End",36:"Home",37:"ArrowLeft",38:"ArrowUp",39:"ArrowRight",40:"ArrowDown",45:"Insert",46:"Delete",112:"F1",113:"F2",114:"F3",115:"F4",116:"F5",117:"F6",118:"F7",119:"F8",120:"F9",121:"F10",122:"F11",123:"F12",144:"NumLock",145:"ScrollLock",224:"Meta"},jE={Alt:"altKey",Control:"ctrlKey",Meta:"metaKey",Shift:"shiftKey"};function $E(e){var t=this.nativeEvent;return t.getModifierState?t.getModifierState(e):(e=jE[e])?!!t[e]:!1}function og(){return $E}var tT=Ae({},_c,{key:function(e){if(e.key){var t=JE[e.key]||e.key;if(t!=="Unidentified")return t}return e.type==="keypress"?(e=Xu(e),e===13?"Enter":String.fromCharCode(e)):e.type==="keydown"||e.type==="keyup"?QE[e.keyCode]||"Unidentified":""},code:0,location:0,ctrlKey:0,shiftKey:0,altKey:0,metaKey:0,repeat:0,locale:0,getModifierState:og,charCode:function(e){return e.type==="keypress"?Xu(e):0},keyCode:function(e){return e.type==="keydown"||e.type==="keyup"?e.keyCode:0},which:function(e){return e.type==="keypress"?Xu(e):e.type==="keydown"||e.type==="keyup"?e.keyCode:0}}),eT=Vn(tT),nT=Ae({},Bd,{pointerId:0,width:0,height:0,pressure:0,tangentialPressure:0,tiltX:0,tiltY:0,twist:0,pointerType:0,isPrimary:0}),Bx=Vn(nT),iT=Ae({},Ua,{submitter:0}),sT=Vn(iT),aT=Ae({},_c,{touches:0,targetTouches:0,changedTouches:0,altKey:0,metaKey:0,ctrlKey:0,shiftKey:0,getModifierState:og}),rT=Vn(aT),oT=Ae({},Ua,{propertyName:0,elapsedTime:0,pseudoElement:0}),lT=Vn(oT),cT=Ae({},Bd,{deltaX:function(e){return"deltaX"in e?e.deltaX:"wheelDeltaX"in e?-e.wheelDeltaX:0},deltaY:function(e){return"deltaY"in e?e.deltaY:"wheelDeltaY"in e?-e.wheelDeltaY:"wheelDelta"in e?-e.wheelDelta:0},deltaZ:0,deltaMode:0}),uT=Vn(cT),dT=Ae({},Ua,{newState:0,oldState:0,source:0}),fT=Vn(dT),hT=[9,13,27,32],lg=Ps&&"CompositionEvent"in window,zl=null;Ps&&"documentMode"in document&&(zl=document.documentMode);var pT=Ps&&"TextEvent"in window&&!zl,Uy=Ps&&(!lg||zl&&8<zl&&11>=zl),zx=" ",Hx=!1;function Iy(e,t){switch(e){case"keyup":return hT.indexOf(t.keyCode)!==-1;case"keydown":return t.keyCode!==229;case"keypress":case"mousedown":case"focusout":return!0;default:return!1}}function Py(e){return e=e.detail,typeof e=="object"&&"data"in e?e.data:null}var no=!1;function mT(e,t){switch(e){case"compositionend":return Py(t);case"keypress":return t.which!==32?null:(Hx=!0,zx);case"textInput":return e=t.data,e===zx&&Hx?null:e;default:return null}}function gT(e,t){if(no)return e==="compositionend"||!lg&&Iy(e,t)?(e=Oy(),Vu=rg=pa=null,no=!1,e):null;switch(e){case"paste":return null;case"keypress":if(!(t.ctrlKey||t.altKey||t.metaKey)||t.ctrlKey&&t.altKey){if(t.char&&1<t.char.length)return t.char;if(t.which)return String.fromCharCode(t.which)}return null;case"compositionend":return Uy&&t.locale!=="ko"?null:t.data;default:return null}}var vT={color:!0,date:!0,datetime:!0,"datetime-local":!0,email:!0,month:!0,number:!0,password:!0,range:!0,search:!0,tel:!0,text:!0,time:!0,url:!0,week:!0};function Gx(e){var t=e&&e.nodeName&&e.nodeName.toLowerCase();return t==="input"?!!vT[e.type]:t==="textarea"}function Fy(e,t,n,i){eo?ho?ho.push(i):ho=[i]:eo=i,t=Ld(t,"onChange"),0<t.length&&(n=new Fd("onChange","change",null,n,i),e.push({event:n,listeners:t}))}var Hl=null,tc=null;function xT(e){LS(e,0)}function zd(e){var t=Pl(e);if(Ay(t))return e}function kx(e,t){if(e==="change")return t}var By=!1;Ps&&(Ps?(Au="oninput"in document,Au||(bp=document.createElement("div"),bp.setAttribute("oninput","return;"),Au=typeof bp.oninput=="function"),Tu=Au):Tu=!1,By=Tu&&(!document.documentMode||9<document.documentMode));var Tu,Au,bp;function Vx(){Hl&&(Hl.detachEvent("onpropertychange",zy),tc=Hl=null)}function zy(e){if(e.propertyName==="value"&&zd(tc)){var t=[];Fy(t,tc,e,ag(e)),Ly(xT,t)}}function _T(e,t,n){e==="focusin"?(Vx(),Hl=t,tc=n,Hl.attachEvent("onpropertychange",zy)):e==="focusout"&&Vx()}function yT(e){if(e==="selectionchange"||e==="keyup"||e==="keydown")return zd(tc)}function bT(e,t){if(e==="click")return zd(t)}function ST(e,t){if(e==="input"||e==="change")return zd(t)}function MT(e,t){return e===t&&(e!==0||1/e===1/t)||e!==e&&t!==t}var hi=typeof Object.is=="function"?Object.is:MT;function ec(e,t){if(hi(e,t))return!0;if(typeof e!="object"||e===null||typeof t!="object"||t===null)return!1;var n=Object.keys(e),i=Object.keys(t);if(n.length!==i.length)return!1;for(i=0;i<n.length;i++){var s=n[i];if(!jp.call(t,s)||!hi(e[s],t[s]))return!1}return!0}function im(e){if(e=e||(typeof document!="undefined"?document:void 0),typeof e=="undefined")return null;try{return e.activeElement||e.body}catch{return e.body}}function Xx(e){for(;e&&e.firstChild;)e=e.firstChild;return e}function Wx(e,t){var n=Xx(e);e=0;for(var i;n;){if(n.nodeType===3){if(i=e+n.textContent.length,e<=t&&i>=t)return{node:n,offset:t-e};e=i}t:{for(;n;){if(n.nextSibling){n=n.nextSibling;break t}n=n.parentNode}n=void 0}n=Xx(n)}}function Hy(e,t){return e&&t?e===t?!0:e&&e.nodeType===3?!1:t&&t.nodeType===3?Hy(e,t.parentNode):"contains"in e?e.contains(t):e.compareDocumentPosition?!!(e.compareDocumentPosition(t)&16):!1:!1}function Gy(e){e=e!=null&&e.ownerDocument!=null&&e.ownerDocument.defaultView!=null?e.ownerDocument.defaultView:window;for(var t=im(e.document);t instanceof e.HTMLIFrameElement;){try{var n=typeof t.contentWindow.location.href=="string"}catch{n=!1}if(n)e=t.contentWindow;else break;t=im(e.document)}return t}function cg(e){var t=e&&e.nodeName&&e.nodeName.toLowerCase();return t&&(t==="input"&&(e.type==="text"||e.type==="search"||e.type==="tel"||e.type==="url"||e.type==="password")||t==="textarea"||e.contentEditable==="true")}var wT=Ps&&"documentMode"in document&&11>=document.documentMode,io=null,sm=null,Gl=null,am=!1;function qx(e,t,n){var i=n.window===n?n.document:n.nodeType===9?n:n.ownerDocument;am||io==null||io!==im(i)||(i=io,"selectionStart"in i&&cg(i)?i={start:i.selectionStart,end:i.selectionEnd}:(i=(i.ownerDocument&&i.ownerDocument.defaultView||window).getSelection(),i={anchorNode:i.anchorNode,anchorOffset:i.anchorOffset,focusNode:i.focusNode,focusOffset:i.focusOffset}),Gl&&ec(Gl,i)||(Gl=i,i=Ld(sm,"onSelect"),0<i.length&&(t=new Fd("onSelect","select",null,t,n),e.push({event:t,listeners:i}),t.target=io)))}function er(e,t){var n={};return n[e.toLowerCase()]=t.toLowerCase(),n["Webkit"+e]="webkit"+t,n["Moz"+e]="moz"+t,n}var so={animationend:er("Animation","AnimationEnd"),animationiteration:er("Animation","AnimationIteration"),animationstart:er("Animation","AnimationStart"),transitionrun:er("Transition","TransitionRun"),transitionstart:er("Transition","TransitionStart"),transitioncancel:er("Transition","TransitionCancel"),transitionend:er("Transition","TransitionEnd")},Sp={},ky={};Ps&&(ky=document.createElement("div").style,"AnimationEvent"in window||(delete so.animationend.animation,delete so.animationiteration.animation,delete so.animationstart.animation),"TransitionEvent"in window||delete so.transitionend.transition);function Mr(e){if(Sp[e])return Sp[e];if(!so[e])return e;var t=so[e],n;for(n in t)if(t.hasOwnProperty(n)&&n in ky)return Sp[e]=t[n];return e}var Vy=Mr("animationend"),Xy=Mr("animationiteration"),Wy=Mr("animationstart"),ET=Mr("transitionrun"),TT=Mr("transitionstart"),AT=Mr("transitioncancel"),qy=Mr("transitionend"),Yy=new Map,rm="abort auxClick beforeToggle cancel canPlay canPlayThrough click close contextMenu copy cut drag dragEnd dragEnter dragExit dragLeave dragOver dragStart drop durationChange emptied encrypted ended error fullscreenChange fullscreenError gotPointerCapture input invalid keyDown keyPress keyUp load loadedData loadedMetadata loadStart lostPointerCapture mouseDown mouseMove mouseOut mouseOver mouseUp paste pause play playing pointerCancel pointerDown pointerMove pointerOut pointerOver pointerUp progress rateChange reset resize seeked seeking stalled submit suspend timeUpdate touchCancel touchEnd touchStart volumeChange scroll toggle touchMove waiting wheel".split(" ");rm.push("scrollEnd");function Xi(e,t){Yy.set(e,t),Sr(t,[e])}var CT=0;function Fs(e,t){if(e.name!=null&&e.name!=="auto")return e.name;if(t.autoName!==null)return t.autoName;e=Vi.identifierPrefix;var n=CT++;return e="_"+e+"t_"+n.toString(32)+"_",t.autoName=e}function Yx(e){if(e==null||typeof e=="string")return e;var t=null,n=yo;if(n!==null)for(var i=0;i<n.length;i++){var s=e[n[i]];if(s!=null){if(s==="none")return"none";t=t==null?s:t+(" "+s)}}return t==null?e.default:t}function Vs(e,t){return e=Yx(e),t=Yx(t),t==null?e==="auto"?null:e:t==="auto"?null:t}var dd=typeof reportError=="function"?reportError:function(e){if(typeof window=="object"&&typeof window.ErrorEvent=="function"){var t=new window.ErrorEvent("error",{bubbles:!0,cancelable:!0,message:typeof e=="object"&&e!==null&&typeof e.message=="string"?String(e.message):String(e),error:e});if(!window.dispatchEvent(t))return}else if(typeof process=="object"&&typeof process.emit=="function"){process.emit("uncaughtException",e);return}console.error(e)},wi=[],ao=0,ug=0;function Hd(){for(var e=ao,t=ug=ao=0;t<e;){var n=wi[t];wi[t++]=null;var i=wi[t];wi[t++]=null;var s=wi[t];wi[t++]=null;var a=wi[t];if(wi[t++]=null,i!==null&&s!==null){var r=i.pending;r===null?s.next=s:(s.next=r.next,r.next=s),i.pending=s}a!==0&&Zy(n,s,a)}}function Gd(e,t,n,i){wi[ao++]=e,wi[ao++]=t,wi[ao++]=n,wi[ao++]=i,ug|=i,e.lanes|=i,e=e.alternate,e!==null&&(e.lanes|=i)}function dg(e,t,n,i){return Gd(e,t,n,i),fd(e)}function wr(e,t){return Gd(e,null,null,t),fd(e)}function Zy(e,t,n){e.lanes|=n;var i=e.alternate;i!==null&&(i.lanes|=n);for(var s=!1,a=e.return;a!==null;)a.childLanes|=n,i=a.alternate,i!==null&&(i.childLanes|=n),a.tag===22&&(e=a.stateNode,e===null||e._visibility&1||(s=!0)),e=a,a=a.return;return e.tag===3?(a=e.stateNode,s&&t!==null&&(s=31-di(n),e=a.hiddenUpdates,i=e[s],i===null?e[s]=[t]:i.push(t),t.lane=n|536870912),a):null}function fd(e){if(50<Ql)throw Ql=0,td=null,Error(it(185));for(var t=e.return;t!==null;)e=t,t=e.return;return e.tag===3?e.stateNode:null}var ro={};function NT(e,t,n,i){this.tag=e,this.key=n,this.sibling=this.child=this.return=this.stateNode=this.type=this.elementType=null,this.index=0,this.refCleanup=this.ref=null,this.pendingProps=t,this.dependencies=this.memoizedState=this.updateQueue=this.memoizedProps=null,this.mode=i,this.subtreeFlags=this.flags=0,this.deletions=null,this.childLanes=this.lanes=0,this.alternate=null}function Jn(e,t,n,i){return new NT(e,t,n,i)}function fg(e){return e=e.prototype,!(!e||!e.isReactComponent)}function Us(e,t){var n=e.alternate;return n===null?(n=Jn(e.tag,t,e.key,e.mode),n.elementType=e.elementType,n.type=e.type,n.stateNode=e.stateNode,n.alternate=e,e.alternate=n):(n.pendingProps=t,n.type=e.type,n.flags=0,n.subtreeFlags=0,n.deletions=null),n.flags=e.flags&1206910976,n.childLanes=e.childLanes,n.lanes=e.lanes,n.child=e.child,n.memoizedProps=e.memoizedProps,n.memoizedState=e.memoizedState,n.updateQueue=e.updateQueue,t=e.dependencies,n.dependencies=t===null?null:{lanes:t.lanes,firstContext:t.firstContext},n.sibling=e.sibling,n.index=e.index,n.ref=e.ref,n.refCleanup=e.refCleanup,n}function Ky(e,t){e.flags&=1206910978;var n=e.alternate;return n===null?(e.childLanes=0,e.lanes=t,e.child=null,e.subtreeFlags=0,e.memoizedProps=null,e.memoizedState=null,e.updateQueue=null,e.dependencies=null,e.stateNode=null):(e.childLanes=n.childLanes,e.lanes=n.lanes,e.child=n.child,e.subtreeFlags=0,e.deletions=null,e.memoizedProps=n.memoizedProps,e.memoizedState=n.memoizedState,e.updateQueue=n.updateQueue,e.type=n.type,t=n.dependencies,e.dependencies=t===null?null:{lanes:t.lanes,firstContext:t.firstContext}),e}function Wu(e,t,n,i,s,a){var r=0;if(i=e,typeof i=="function")fg(i)&&(r=1);else if(typeof i=="string")r=e2(e,n,cs.current)?26:e==="html"||e==="head"||e==="body"?27:5;else t:switch(i){case Yp:return e=Jn(31,n,t,s),e.elementType=Yp,e.lanes=a,e;case $r:return cr(n.children,s,a,t);case fy:r=8,s|=24;break;case Xp:return e=Jn(12,n,t,s|2),e.elementType=Xp,e.lanes=a,e;case Wp:return e=Jn(13,n,t,s),e.elementType=Wp,e.lanes=a,e;case qp:return e=Jn(19,n,t,s),e.elementType=qp,e.lanes=a,e;case gE:case Zp:return e=s|32,e=Jn(30,n,t,e),e.elementType=Zp,e.lanes=a,e.stateNode={autoName:null,paired:null,clones:null,ref:null},e;default:if(typeof i=="object"&&i!==null)switch(i.$$typeof){case as:r=10;break t;case hy:r=9;break t;case $m:r=11;break t;case tg:r=14;break t;case ua:r=16,i=null;break t}r=29,n=Error(it(130,e===null?"null":typeof e,"")),i=null}return t=Jn(r,n,t,s),t.elementType=e,t.type=i,t.lanes=a,t}function cr(e,t,n,i){return e=Jn(7,e,i,t),e.lanes=n,e}function Mp(e,t,n){return e=Jn(6,e,null,t),e.lanes=n,e}function Jy(e){var t=Jn(18,null,null,0);return t.stateNode=e,t}function wp(e,t,n){return t=Jn(4,e.children!==null?e.children:[],e.key,t),t.lanes=n,t.stateNode={containerInfo:e.containerInfo,pendingChildren:null,implementation:e.implementation},t}var Zx=new WeakMap;function Ci(e,t){if(typeof e=="object"&&e!==null){var n=Zx.get(e);return n!==void 0?n:(t={value:e,source:t,stack:Tx(t)},Zx.set(e,t),t)}return{value:e,source:t,stack:Tx(t)}}var oo=[],lo=0,hd=null,nc=0,Ei=[],Ti=0,Na=null,os=1,ls="";function Ls(e,t){oo[lo++]=nc,oo[lo++]=hd,hd=e,nc=t}function Qy(e,t,n){Ei[Ti++]=os,Ei[Ti++]=ls,Ei[Ti++]=Na,Na=e;var i=os;e=ls;var s=32-di(i)-1;i&=~(1<<s),n+=1;var a=32-di(t)+s;if(30<a){var r=s-s%5;a=(i&(1<<r)-1).toString(32),i>>=r,s-=r,os=1<<32-di(t)+s|n<<s|i,ls=a+e}else os=1<<a|n<<s|i,ls=e}function kd(e){e.return!==null&&(Ls(e,1),Qy(e,1,0))}function hg(e){for(;e===hd;)hd=oo[--lo],oo[lo]=null,nc=oo[--lo],oo[lo]=null;for(;e===Na;)Na=Ei[--Ti],Ei[Ti]=null,ls=Ei[--Ti],Ei[Ti]=null,os=Ei[--Ti],Ei[Ti]=null}function jy(e,t){Ei[Ti++]=os,Ei[Ti++]=ls,Ei[Ti++]=Na,os=t.id,ls=t.overflow,Na=e}var hn=null,Le=null,Kt=!1,ya=null,Ni=!1,om=Error(it(519));function Ra(e){var t=Error(it(418,1<arguments.length&&arguments[1]!==void 0&&arguments[1]?"text":"HTML",""));throw ic(Ci(t,e)),om}function Kx(e){var t=e.stateNode,n=e.type,i=e.memoizedProps;switch(t[_n]=e,t[$n]=i,n){case"dialog":jt("cancel",t),jt("close",t);break;case"iframe":case"object":case"embed":jt("load",t);break;case"video":case"audio":for(n=0;n<oc.length;n++)jt(oc[n],t);break;case"source":jt("error",t);break;case"img":case"image":case"link":jt("error",t),jt("load",t);break;case"details":jt("toggle",t);break;case"input":jt("invalid",t),Cy(t,i.value,i.defaultValue,i.checked,i.defaultChecked,i.type,i.name,!0);break;case"select":jt("invalid",t);break;case"textarea":jt("invalid",t),Ry(t,i.value,i.defaultValue,i.children)}n=i.children,typeof n!="string"&&typeof n!="number"&&typeof n!="bigint"||t.textContent===""+n||i.suppressHydrationWarning===!0||US(t.textContent,n)?(i.popover!=null&&(jt("beforetoggle",t),jt("toggle",t)),i.onScroll!=null&&jt("scroll",t),i.onScrollEnd!=null&&jt("scrollend",t),i.onClick!=null&&(t.onclick=rs),t=!0):t=!1,t||Ra(e,!0)}function pd(e){for(hn=e.return;hn;)switch(hn.tag){case 5:case 31:case 13:Ni=!1;return;case 27:case 3:Ni=!0;return;default:hn=hn.return}}function Yr(e){if(e!==hn)return!1;if(!Kt)return pd(e),Kt=!0,!1;var t=e.tag,n;if((n=t!==3&&t!==27)&&((n=t===5)&&(n=e.type,n=!(n!=="form"&&n!=="button")||Wm(e.type,e.memoizedProps)),n=!n),n&&Le&&Ra(e),pd(e),t===13){if(e=e.memoizedState,e=e!==null?e.dehydrated:null,!e)throw Error(it(317));Le=W_(e)}else if(t===31){if(e=e.memoizedState,e=e!==null?e.dehydrated:null,!e)throw Error(it(317));Le=W_(e)}else t===27?(t=Le,Ia(e.type)?(e=Km,Km=null,Le=e):Le=t):Le=hn?Ri(e.stateNode.nextSibling):null;return!0}function hr(){Le=hn=null,Kt=!1}function Ep(){var e=ya;return e!==null&&(Zn===null?Zn=e:Zn.push.apply(Zn,e),ya=null),e}function ic(e){ya===null?ya=[e]:ya.push(e)}var lm=fs(null),Er=null,Os=null;function ma(e,t,n){Oe(lm,t._currentValue),t._currentValue=n}function Is(e){e._currentValue=lm.current,bn(lm)}function qu(e,t,n){for(;e!==null;){var i=e.alternate;if((e.childLanes&t)!==t?(e.childLanes|=t,i!==null&&(i.childLanes|=t)):i!==null&&(i.childLanes&t)!==t&&(i.childLanes|=t),e===n)break;e=e.return}}function cm(e,t,n,i){var s=e.child;for(s!==null&&(s.return=e);s!==null;){var a=s.dependencies;if(a!==null){var r=s.child;a=a.firstContext;t:for(;a!==null;){var o=a;a=s;for(var l=0;l<t.length;l++)if(o.context===t[l]){a.lanes|=n,o=a.alternate,o!==null&&(o.lanes|=n),qu(a.return,n,e),i||(r=null);break t}a=o.next}}else if(s.tag===18){if(r=s.return,r===null)throw Error(it(341));r.lanes|=n,a=r.alternate,a!==null&&(a.lanes|=n),qu(r,n,e),r=null}else s.tag===13&&s.memoizedState!==null&&s.memoizedState.dehydrated===null?(s.lanes|=n,r=s.alternate,r!==null&&(r.lanes|=n),qu(s.return,n,e),r=s.child,r=r!==null?r.sibling:null):r=s.child;if(r!==null)r.return=s;else for(r=s;r!==null;){if(r===e){r=null;break}if(s=r.sibling,s!==null){s.return=r.return,r=s;break}r=r.return}s=r}}function pr(e,t,n,i){e=null;for(var s=t,a=!1;s!==null;){if(!a){if((s.flags&524288)!==0)a=!0;else if((s.flags&262144)!==0)break}if(s.tag===10){var r=s.alternate;if(r===null)throw Error(it(387));if(r=r.memoizedProps,r!==null){var o=s.type;hi(s.pendingProps.value,r.value)||(e!==null?e.push(o):e=[o])}}else if(s===rd.current){if(r=s.alternate,r===null)throw Error(it(387));r.memoizedState.memoizedState!==s.memoizedState.memoizedState&&(e!==null?e.push(Do):e=[Do])}s=s.return}return e!==null&&cm(t,e,n,i),t.flags|=262144,e!==null}function md(e){for(e=e.firstContext;e!==null;){if(!hi(e.context._currentValue,e.memoizedValue))return!0;e=e.next}return!1}function mr(e){Er=e,Os=null,e=e.dependencies,e!==null&&(e.firstContext=null)}function yn(e){return $y(Er,e)}function Cu(e,t){return Er===null&&mr(e),$y(e,t)}function $y(e,t){var n=t._currentValue;if(t={context:t,memoizedValue:n,next:null},Os===null){if(e===null)throw Error(it(308));Os=t,e.dependencies={lanes:0,firstContext:t},e.flags|=524288}else Os=Os.next=t;return n}var RT=typeof AbortController!="undefined"?AbortController:function(){var e=[],t=this.signal={aborted:!1,addEventListener:function(n,i){e.push(i)}};this.abort=function(){t.aborted=!0,e.forEach(function(n){return n()})}},DT=an.unstable_scheduleCallback,LT=an.unstable_NormalPriority,Qe={$$typeof:as,Consumer:null,Provider:null,_currentValue:null,_currentValue2:null,_threadCount:0};function pg(){return{controller:new RT,data:new Map,refCount:0}}function yc(e){e.refCount--,e.refCount===0&&DT(LT,function(){e.controller.abort()})}function Jx(e,t){if((e.pendingLanes&4194048)!==0){var n=e.transitionTypes;for(n===null&&(n=e.transitionTypes=[]),e=0;e<t.length;e++){var i=t[e];n.indexOf(i)===-1&&n.push(i)}}}var Fl=null;function OT(e){var t=e.transitionTypes;return e.transitionTypes=null,t}var kl=null,um=0,gr=0,po=null;function UT(e,t){if(kl===null){var n=kl=[];um=0,gr=kg(),po={status:"pending",value:void 0,then:function(i){n.push(i)}}}return um++,t.then(Qx,Qx),t}function Qx(){if(--um===0&&(Fl=null,kl!==null)){po!==null&&(po.status="fulfilled");var e=kl;kl=null,gr=0,po=null;for(var t=0;t<e.length;t++)(0,e[t])()}}function IT(e,t){var n=[],i={status:"pending",value:null,reason:null,then:function(s){n.push(s)}};return e.then(function(){i.status="fulfilled",i.value=t;for(var s=0;s<n.length;s++)(0,n[s])(t)},function(s){for(i.status="rejected",i.reason=s,s=0;s<n.length;s++)(0,n[s])(void 0)}),i}var jx=zt.S;zt.S=function(e,t){if(vS=ci(),typeof t=="object"&&t!==null&&typeof t.then=="function"&&UT(e,t),Fl!==null)for(var n=Co;n!==null;)Jx(n,Fl),n=n.next;if(n=e.types,n!==null){for(var i=Co;i!==null;)Jx(i,n),i=i.next;if(gr!==0){i=Fl,i===null&&(i=Fl=[]);for(var s=0;s<n.length;s++){var a=n[s];i.indexOf(a)===-1&&i.push(a)}}}jx!==null&&jx(e,t)};var ur=fs(null);function mg(){var e=ur.current;return e!==null?e:Te.pooledCache}function Yu(e,t){t===null?Oe(ur,ur.current):Oe(ur,t.pool)}function tb(){var e=mg();return e===null?null:{parent:Qe._currentValue,pool:e}}var Po=Error(it(460)),gg=Error(it(474)),Vd=Error(it(542)),gd={then:function(){}};function $x(e){return e=e.status,e==="fulfilled"||e==="rejected"}function eb(e,t,n){switch(n=e[n],n===void 0?e.push(t):n!==t&&(t.then(rs,rs),t=n),t.status){case"fulfilled":return t.value;case"rejected":throw e=t.reason,e_(e),e===void 0&&!("reason"in t)?Error(it(600)):e;default:if(typeof t.status=="string")t.then(rs,rs);else{if(e=Te,e!==null&&100<e.shellSuspendCounter)throw Error(it(482));e=t,e.status="pending",e.then(function(i){if(t.status==="pending"){var s=t;s.status="fulfilled",s.value=i}},function(i){if(t.status==="pending"){var s=t;s.status="rejected",s.reason=i}})}switch(t.status){case"fulfilled":return t.value;case"rejected":throw e=t.reason,e_(e),e}throw dr=t,Po}}function sr(e){try{var t=e._init;return t(e._payload)}catch(n){throw n!==null&&typeof n=="object"&&typeof n.then=="function"?(dr=n,Po):n}}var dr=null;function t_(){if(dr===null)throw Error(it(459));var e=dr;return dr=null,e}function e_(e){if(e===Po||e===Vd)throw Error(it(483))}var mo=null,sc=0;function Nu(e){var t=sc;return sc+=1,mo===null&&(mo=[]),eb(mo,e,t)}function oa(e,t){t=t.props.ref,e.ref=t!==void 0?t:null}function Ru(e,t){throw t.$$typeof===mE?Error(it(525)):(e=Object.prototype.toString.call(t),Error(it(31,e==="[object Object]"?"object with keys {"+Object.keys(t).join(", ")+"}":e)))}function nb(e){function t(u,m){if(e){var _=u.deletions;_===null?(u.deletions=[m],u.flags|=16):_.push(m)}}function n(u,m){if(!e)return null;for(;m!==null;)t(u,m),m=m.sibling;return null}function i(u){for(var m=new Map;u!==null;)u.key===null?m.set(u.index,u):m.set(u.key,u),u=u.sibling;return m}function s(u,m){return u=Us(u,m),u.index=0,u.sibling=null,u}function a(u,m,_){return u.index=_,e?(_=u.alternate,_!==null?(_=_.index,_<m?(u.flags|=2,m):_):(u.flags|=134217730,m)):(u.flags|=1048576,m)}function r(u){return e&&u.alternate===null&&(u.flags|=134217730),u}function o(u,m,_,y){return m===null||m.tag!==6?(m=Mp(_,u.mode,y),m.return=u,m):(m=s(m,_),m.return=u,m)}function l(u,m,_,y){var E=_.type;return E===$r?(u=f(u,m,_.props.children,y,_.key),oa(u,_),u):m!==null&&(m.elementType===E||typeof E=="object"&&E!==null&&E.$$typeof===ua&&sr(E)===m.type)?(m=s(m,_.props),oa(m,_),m.return=u,m):(m=Wu(_.type,_.key,_.props,null,u.mode,y),oa(m,_),m.return=u,m)}function c(u,m,_,y){return m===null||m.tag!==4||m.stateNode.containerInfo!==_.containerInfo||m.stateNode.implementation!==_.implementation?(m=wp(_,u.mode,y),m.return=u,m):(m=s(m,_.children||[]),m.return=u,m)}function f(u,m,_,y,E){return m===null||m.tag!==7?(m=cr(_,u.mode,y,E),m.return=u,m):(m=s(m,_),m.return=u,m)}function p(u,m,_){if(typeof m=="string"&&m!==""||typeof m=="number"||typeof m=="bigint")return m=Mp(""+m,u.mode,_),m.return=u,m;if(typeof m=="object"&&m!==null){switch(m.$$typeof){case yu:return _=Wu(m.type,m.key,m.props,null,u.mode,_),oa(_,m),_.return=u,_;case Ul:return m=wp(m,u.mode,_),m.return=u,m;case ua:return m=sr(m),p(u,m,_)}if(Il(m)||Cl(m))return m=cr(m,u.mode,_,null),m.return=u,m;if(typeof m.then=="function")return p(u,Nu(m),_);if(m.$$typeof===as)return p(u,Cu(u,m),_);Ru(u,m)}return null}function d(u,m,_,y){var E=m!==null?m.key:null;if(typeof _=="string"&&_!==""||typeof _=="number"||typeof _=="bigint")return E!==null?null:o(u,m,""+_,y);if(typeof _=="object"&&_!==null){switch(_.$$typeof){case yu:return _.key===E?l(u,m,_,y):null;case Ul:return _.key===E?c(u,m,_,y):null;case ua:return _=sr(_),d(u,m,_,y)}if(Il(_)||Cl(_))return E!==null?null:f(u,m,_,y,null);if(typeof _.then=="function")return d(u,m,Nu(_),y);if(_.$$typeof===as)return d(u,m,Cu(u,_),y);Ru(u,_)}return null}function h(u,m,_,y,E){if(typeof y=="string"&&y!==""||typeof y=="number"||typeof y=="bigint")return u=u.get(_)||null,o(m,u,""+y,E);if(typeof y=="object"&&y!==null){switch(y.$$typeof){case yu:return u=u.get(y.key===null?_:y.key)||null,l(m,u,y,E);case Ul:return u=u.get(y.key===null?_:y.key)||null,c(m,u,y,E);case ua:return y=sr(y),h(u,m,_,y,E)}if(Il(y)||Cl(y))return u=u.get(_)||null,f(m,u,y,E,null);if(typeof y.then=="function")return h(u,m,_,Nu(y),E);if(y.$$typeof===as)return h(u,m,_,Cu(m,y),E);Ru(m,y)}return null}function x(u,m,_,y){for(var E=null,A=null,v=m,S=m=0,L=null;v!==null&&S<_.length;S++){v.index>S?(L=v,v=null):L=v.sibling;var N=d(u,v,_[S],y);if(N===null){v===null&&(v=L);break}e&&v&&N.alternate===null&&t(u,v),m=a(N,m,S),A===null?E=N:A.sibling=N,A=N,v=L}if(S===_.length)return n(u,v),Kt&&Ls(u,S),E;if(v===null){for(;S<_.length;S++)v=p(u,_[S],y),v!==null&&(m=a(v,m,S),A===null?E=v:A.sibling=v,A=v);return Kt&&Ls(u,S),E}for(v=i(v);S<_.length;S++)L=h(v,u,S,_[S],y),L!==null&&(e&&(N=L.alternate,N!==null&&v.delete(N.key===null?S:N.key)),m=a(L,m,S),A===null?E=L:A.sibling=L,A=L);return e&&v.forEach(function(O){return t(u,O)}),Kt&&Ls(u,S),E}function b(u,m,_,y){if(_==null)throw Error(it(151));for(var E=null,A=null,v=m,S=m=0,L=null,N=_.next();v!==null&&!N.done;S++,N=_.next()){v.index>S?(L=v,v=null):L=v.sibling;var O=d(u,v,N.value,y);if(O===null){v===null&&(v=L);break}e&&v&&O.alternate===null&&t(u,v),m=a(O,m,S),A===null?E=O:A.sibling=O,A=O,v=L}if(N.done)return n(u,v),Kt&&Ls(u,S),E;if(v===null){for(;!N.done;S++,N=_.next())N=p(u,N.value,y),N!==null&&(m=a(N,m,S),A===null?E=N:A.sibling=N,A=N);return Kt&&Ls(u,S),E}for(v=i(v);!N.done;S++,N=_.next())N=h(v,u,S,N.value,y),N!==null&&(e&&(L=N.alternate,L!==null&&v.delete(L.key===null?S:L.key)),m=a(N,m,S),A===null?E=N:A.sibling=N,A=N);return e&&v.forEach(function(P){return t(u,P)}),Kt&&Ls(u,S),E}function g(u,m,_,y){if(typeof _=="object"&&_!==null&&_.type===$r&&_.key===null&&_.props.ref===void 0&&(_=_.props.children),typeof _=="object"&&_!==null){switch(_.$$typeof){case yu:t:{for(var E=_.key;m!==null;){if(m.key===E){if(E=_.type,E===$r){if(m.tag===7){n(u,m.sibling),y=s(m,_.props.children),oa(y,_),y.return=u,u=y;break t}}else if(m.elementType===E||typeof E=="object"&&E!==null&&E.$$typeof===ua&&sr(E)===m.type){n(u,m.sibling),y=s(m,_.props),oa(y,_),y.return=u,u=y;break t}n(u,m);break}else t(u,m);m=m.sibling}_.type===$r?(y=cr(_.props.children,u.mode,y,_.key),oa(y,_),y.return=u,u=y):(y=Wu(_.type,_.key,_.props,null,u.mode,y),oa(y,_),y.return=u,u=y)}return r(u);case Ul:t:{for(E=_.key;m!==null;){if(m.key===E)if(m.tag===4&&m.stateNode.containerInfo===_.containerInfo&&m.stateNode.implementation===_.implementation){n(u,m.sibling),y=s(m,_.children||[]),y.return=u,u=y;break t}else{n(u,m);break}else t(u,m);m=m.sibling}y=wp(_,u.mode,y),y.return=u,u=y}return r(u);case ua:return _=sr(_),g(u,m,_,y)}if(Il(_))return x(u,m,_,y);if(Cl(_)){if(E=Cl(_),typeof E!="function")throw Error(it(150));return _=E.call(_),b(u,m,_,y)}if(typeof _.then=="function")return g(u,m,Nu(_),y);if(_.$$typeof===as)return g(u,m,Cu(u,_),y);Ru(u,_)}return typeof _=="string"&&_!==""||typeof _=="number"||typeof _=="bigint"?(_=""+_,m!==null&&m.tag===6?(n(u,m.sibling),y=s(m,_),y.return=u,u=y):(n(u,m),y=Mp(_,u.mode,y),y.return=u,u=y),r(u)):n(u,m)}return function(u,m,_,y){try{sc=0;var E=g(u,m,_,y);return mo=null,E}catch(v){if(v===Po||v===Vd)throw v;var A=Jn(29,v,null,u.mode);return A.lanes=y,A.return=u,A}}}var vr=nb(!0),ib=nb(!1),da=!1;function vg(e){e.updateQueue={baseState:e.memoizedState,firstBaseUpdate:null,lastBaseUpdate:null,shared:{pending:null,lanes:0,hiddenCallbacks:null},callbacks:null}}function dm(e,t){e=e.updateQueue,t.updateQueue===e&&(t.updateQueue={baseState:e.baseState,firstBaseUpdate:e.firstBaseUpdate,lastBaseUpdate:e.lastBaseUpdate,shared:e.shared,callbacks:null})}function ba(e){return{lane:e,tag:0,payload:null,callback:null,next:null}}function Sa(e,t,n){var i=e.updateQueue;if(i===null)return null;if(i=i.shared,(he&2)!==0){var s=i.pending;return s===null?t.next=t:(t.next=s.next,s.next=t),i.pending=t,t=fd(e),Zy(e,null,n),t}return Gd(e,i,t,n),fd(e)}function Vl(e,t,n){if(t=t.updateQueue,t!==null&&(t=t.shared,(n&4194048)!==0)){var i=t.lanes;i&=e.pendingLanes,n|=i,t.lanes=n,yy(e,n)}}function Tp(e,t){var n=e.updateQueue,i=e.alternate;if(i!==null&&(i=i.updateQueue,n===i)){var s=null,a=null;if(n=n.firstBaseUpdate,n!==null){do{var r={lane:n.lane,tag:n.tag,payload:n.payload,callback:null,next:null};a===null?s=a=r:a=a.next=r,n=n.next}while(n!==null);a===null?s=a=t:a=a.next=t}else s=a=t;n={baseState:i.baseState,firstBaseUpdate:s,lastBaseUpdate:a,shared:i.shared,callbacks:i.callbacks},e.updateQueue=n;return}e=n.lastBaseUpdate,e===null?n.firstBaseUpdate=t:e.next=t,n.lastBaseUpdate=t}var fm=!1;function Xl(){if(fm){var e=po;if(e!==null)throw e}}function Wl(e,t,n,i){fm=!1;var s=e.updateQueue;da=!1;var a=s.firstBaseUpdate,r=s.lastBaseUpdate,o=s.shared.pending;if(o!==null){s.shared.pending=null;var l=o,c=l.next;l.next=null,r===null?a=c:r.next=c,r=l;var f=e.alternate;f!==null&&(f=f.updateQueue,o=f.lastBaseUpdate,o!==r&&(o===null?f.firstBaseUpdate=c:o.next=c,f.lastBaseUpdate=l))}if(a!==null){var p=s.baseState;r=0,f=c=l=null,o=a;do{var d=o.lane&-536870913,h=d!==o.lane;if(h?(ae&d)===d:(i&d)===d){d!==0&&d===gr&&(fm=!0),f!==null&&(f=f.next={lane:0,tag:o.tag,payload:o.payload,callback:null,next:null});t:{var x=e,b=o;d=t;var g=n;switch(b.tag){case 1:if(x=b.payload,typeof x=="function"){p=x.call(g,p,d);break t}p=x;break t;case 3:x.flags=x.flags&-65537|128;case 0:if(x=b.payload,d=typeof x=="function"?x.call(g,p,d):x,d==null)break t;p=Ae({},p,d);break t;case 2:da=!0}}d=o.callback,d!==null&&(e.flags|=64,h&&(e.flags|=8192),h=s.callbacks,h===null?s.callbacks=[d]:h.push(d))}else h={lane:d,tag:o.tag,payload:o.payload,callback:o.callback,next:null},f===null?(c=f=h,l=p):f=f.next=h,r|=d;if(o=o.next,o===null){if(o=s.shared.pending,o===null)break;h=o,o=h.next,h.next=null,s.lastBaseUpdate=h,s.shared.pending=null}}while(!0);f===null&&(l=p),s.baseState=l,s.firstBaseUpdate=c,s.lastBaseUpdate=f,a===null&&(s.shared.lanes=0),Oa|=r,e.lanes=r,e.memoizedState=p}}function sb(e,t){if(typeof e!="function")throw Error(it(191,e));e.call(t)}function ab(e,t){var n=e.callbacks;if(n!==null)for(e.callbacks=null,e=0;e<n.length;e++)sb(n[e],t)}var Da=fs(null),vd=fs(0);function n_(e,t){e=Gs,Oe(vd,e),Oe(Da,t),Gs=e|t.baseLanes}function hm(){Oe(vd,Gs),Oe(Da,Da.current)}function xg(){Gs=vd.current,bn(Da),bn(vd)}var wn=fs(null),Dn=null;function Ma(e){var t=e.alternate;Oe(Sn,Sn.current&1),Oe(wn,e),Dn===null&&(t===null||Da.current!==null||t.memoizedState!==null)&&(Dn=e)}function pm(e){Oe(Sn,Sn.current),Oe(wn,e),Dn===null&&(Dn=e)}function rb(e){e.tag===22?(Oe(Sn,Sn.current),Oe(wn,e),Dn===null&&(Dn=e)):wa()}function wa(){Oe(Sn,Sn.current),Oe(wn,wn.current)}function ri(e){bn(wn),Dn===e&&(Dn=null),bn(Sn)}var Sn=fs(0);function ac(e,t){Oe(wn,wn.current),Oe(Sn,t)}function _g(e){bn(Sn),bn(wn),Dn===e&&(Dn=null)}function xd(e){for(var t=e;t!==null;){if(t.tag===13){var n=t.memoizedState;if(n!==null&&(n=n.dehydrated,n===null||Zm(n)||qg(n)))return t}else if(t.tag===19&&t.memoizedProps.revealOrder!=="independent"){if((t.flags&128)!==0)return t}else if(t.child!==null){t.child.return=t,t=t.child;continue}if(t===e)break;for(;t.sibling===null;){if(t.return===null||t.return===e)return null;t=t.return}t.sibling.return=t.return,t=t.sibling}return null}var Bs=0,Yt=null,Se=null,Je=null,_d=!1,go=!1,xr=!1,yd=0,rc=0,vo=null,PT=0;function Ve(){throw Error(it(321))}function yg(e,t){if(t===null)return!1;for(var n=0;n<t.length&&n<e.length;n++)if(!hi(e[n],t[n]))return!1;return!0}function bg(e,t,n,i,s,a){return Bs=a,Yt=t,t.memoizedState=null,t.updateQueue=null,t.lanes=0,zt.H=e===null||e.memoizedState===null?Fb:Bb,xr=!1,a=n(i,s),xr=!1,go&&(a=lb(t,n,i,s)),ob(e),a}function ob(e){zt.H=bd;var t=Se!==null&&Se.next!==null;if(Bs=0,Je=Se=Yt=null,_d=!1,rc=0,vo=null,t)throw Error(it(300));e===null||je||(e=e.dependencies,e!==null&&md(e)&&(je=!0))}function lb(e,t,n,i){Yt=e;var s=0;do{if(go&&(vo=null),rc=0,go=!1,25<=s)throw Error(it(301));if(s+=1,Je=Se=null,e.updateQueue!=null){var a=e.updateQueue;a.lastEffect=null,a.events=null,a.stores=null,a.memoCache!=null&&(a.memoCache.index=0)}zt.H=XT,a=t(n,i)}while(go);return a}function FT(){var e=zt.H,t=e.useState()[0];return t=typeof t.then=="function"?bc(t):t,e=e.useState()[0],(Se!==null?Se.memoizedState:null)!==e&&(Yt.flags|=1024),t}function Sg(){var e=yd!==0;return yd=0,e}function Mg(e,t,n){t.updateQueue=e.updateQueue,t.flags&=-2053,e.lanes&=~n}function wg(e){if(_d){for(e=e.memoizedState;e!==null;){var t=e.queue;t!==null&&(t.pending=null),e=e.next}_d=!1}Bs=0,Je=Se=Yt=null,go=!1,rc=yd=0,vo=null}function kn(){var e={memoizedState:null,baseState:null,baseQueue:null,queue:null,next:null};return Je===null?Yt.memoizedState=Je=e:Je=Je.next=e,Je}function Ye(){if(Se===null){var e=Yt.alternate;e=e!==null?e.memoizedState:null}else e=Se.next;var t=Je===null?Yt.memoizedState:Je.next;if(t!==null)Je=t,Se=e;else{if(e===null)throw Yt.alternate===null?Error(it(467)):Error(it(310));Se=e,e={memoizedState:Se.memoizedState,baseState:Se.baseState,baseQueue:Se.baseQueue,queue:Se.queue,next:null},Je===null?Yt.memoizedState=Je=e:Je=Je.next=e}return Je}function Xd(){return{lastEffect:null,events:null,stores:null,memoCache:null}}function bc(e){var t=rc;return rc+=1,vo===null&&(vo=[]),e=eb(vo,e,t),t=Yt,(Je===null?t.memoizedState:Je.next)===null&&(t=t.alternate,zt.H=t===null||t.memoizedState===null?Fb:Bb),e}function Wd(e){if(e!==null&&typeof e=="object"){if(typeof e.then=="function")return bc(e);if(e.$$typeof===xE)return;if(e.$$typeof===as)return yn(e)}throw Error(it(438,String(e)))}function Eg(e){var t=null,n=Yt.updateQueue;if(n!==null&&(t=n.memoCache),t==null){var i=Yt.alternate;i!==null&&(i=i.updateQueue,i!==null&&(i=i.memoCache,i!=null&&(t={data:i.data.map(function(s){return s.slice()}),index:0})))}if(t==null&&(t={data:[],index:0}),n===null&&(n=Xd(),Yt.updateQueue=n),n.memoCache=t,n=t.data[t.index],n===void 0)for(n=t.data[t.index]=Array(e),i=0;i<e;i++)n[i]=vE;return t.index++,n}function zs(e,t){return typeof t=="function"?t(e):t}function Zu(e){var t=Ye();return Tg(t,Se,e)}function Tg(e,t,n){var i=e.queue;if(i===null)throw Error(it(311));i.lastRenderedReducer=n;var s=e.baseQueue,a=i.pending;if(a!==null){if(s!==null){var r=s.next;s.next=a.next,a.next=r}t.baseQueue=s=a,i.pending=null}if(a=e.baseState,s===null)e.memoizedState=a;else{t=s.next;var o=r=null,l=null,c=t,f=!1;do{var p=c.lane&-536870913;if(p!==c.lane?(ae&p)===p:(Bs&p)===p){var d=c.revertLane;if(d===0)l!==null&&(l=l.next={lane:0,revertLane:0,gesture:null,action:c.action,hasEagerState:c.hasEagerState,eagerState:c.eagerState,next:null}),p===gr&&(f=!0);else if((Bs&d)===d){c=c.next,d===gr&&(f=!0);continue}else p={lane:0,revertLane:c.revertLane,gesture:null,action:c.action,hasEagerState:c.hasEagerState,eagerState:c.eagerState,next:null},l===null?(o=l=p,r=a):l=l.next=p,Yt.lanes|=d,Oa|=d;p=c.action,xr&&n(a,p),a=c.hasEagerState?c.eagerState:n(a,p)}else d={lane:p,revertLane:c.revertLane,gesture:c.gesture,action:c.action,hasEagerState:c.hasEagerState,eagerState:c.eagerState,next:null},l===null?(o=l=d,r=a):l=l.next=d,Yt.lanes|=p,Oa|=p;c=c.next}while(c!==null&&c!==t);if(l===null?r=a:l.next=o,!hi(a,e.memoizedState)&&(je=!0,f&&(n=po,n!==null)))throw n;e.memoizedState=a,e.baseState=r,e.baseQueue=l,i.lastRenderedState=a}return s===null&&(i.lanes=0),[e.memoizedState,i.dispatch]}function Ap(e){var t=Ye(),n=t.queue;if(n===null)throw Error(it(311));n.lastRenderedReducer=e;var i=n.dispatch,s=n.pending,a=t.memoizedState;if(s!==null){n.pending=null;var r=s=s.next;do a=e(a,r.action),r=r.next;while(r!==s);hi(a,t.memoizedState)||(je=!0),t.memoizedState=a,t.baseQueue===null&&(t.baseState=a),n.lastRenderedState=a}return[a,i]}function cb(e,t,n){var i=Yt,s=Ye(),a=Kt;if(a){if(n===void 0)throw Error(it(407));n=n()}else n=t();var r=!hi((Se||s).memoizedState,n);if(r&&(s.memoizedState=n,je=!0),s=s.queue,Ag(fb.bind(null,i,s,e),[e]),e=s.getSnapshot!==t||r||Je!==null&&(Je.memoizedState.tag&1)!==0,wo(e?9:8,{destroy:void 0},db.bind(null,i,s,n,t),null),e){if(i.flags|=2048,Te===null)throw Error(it(349));a||(Bs&127)!==0||ub(i,t,n)}return n}function ub(e,t,n){e.flags|=16384,e={getSnapshot:t,value:n},t=Yt.updateQueue,t===null?(t=Xd(),Yt.updateQueue=t,t.stores=[e]):(n=t.stores,n===null?t.stores=[e]:n.push(e))}function db(e,t,n,i){t.value=n,t.getSnapshot=i,hb(t)&&pb(e)}function fb(e,t,n){return n(function(){hb(t)&&pb(e)})}function hb(e){var t=e.getSnapshot;e=e.value;try{var n=t();return!hi(e,n)}catch{return!0}}function pb(e){var t=wr(e,2);t!==null&&Qn(t,e,2)}function mm(e){var t=kn();if(typeof e=="function"){var n=e;if(e=n(),xr){ha(!0);try{n()}finally{ha(!1)}}}return t.memoizedState=t.baseState=e,t.queue={pending:null,lanes:0,dispatch:null,lastRenderedReducer:zs,lastRenderedState:e},t}function mb(e,t,n,i){return e.baseState=n,Tg(e,Se,typeof i=="function"?i:zs)}function BT(e,t,n,i,s){if(Yd(e))throw Error(it(485));if(e=t.action,e!==null){var a={payload:s,action:e,next:null,isTransition:!0,status:"pending",value:null,reason:null,listeners:[],then:function(r){a.listeners.push(r)}};zt.T!==null?n(!0):a.isTransition=!1,i(a),n=t.pending,n===null?(a.next=t.pending=a,gb(t,a)):(a.next=n.next,t.pending=n.next=a)}}function gb(e,t){var n=t.action,i=t.payload,s=e.state;if(t.isTransition){var a=zt.T,r={};r.types=a!==null?a.types:null,zt.T=r;try{var o=n(s,i),l=zt.S;l!==null&&l(r,o),i_(e,t,o)}catch(c){gm(e,t,c)}finally{a!==null&&r.types!==null&&(a.types=r.types),zt.T=a}}else try{a=n(s,i),i_(e,t,a)}catch(c){gm(e,t,c)}}function i_(e,t,n){n!==null&&typeof n=="object"&&typeof n.then=="function"?n.then(function(i){s_(e,t,i)},function(i){return gm(e,t,i)}):s_(e,t,n)}function s_(e,t,n){t.status="fulfilled",t.value=n,vb(t),e.state=n,t=e.pending,t!==null&&(n=t.next,n===t?e.pending=null:(n=n.next,t.next=n,gb(e,n)))}function gm(e,t,n){var i=e.pending;if(e.pending=null,i!==null){i=i.next;do t.status="rejected",t.reason=n,vb(t),t=t.next;while(t!==i)}e.action=null}function vb(e){e=e.listeners;for(var t=0;t<e.length;t++)(0,e[t])()}function xb(e,t){return t}function a_(e,t){if(Kt){var n=Te.formState;if(n!==null){t:{var i=Yt;if(Kt){if(Le){e:{for(var s=Le,a=Ni;s.nodeType!==8;){if(!a){s=null;break e}if(s=Ri(s.nextSibling),s===null){s=null;break e}}a=s.data,s=a==="F!"||a==="F"?s:null}if(s){Le=Ri(s.nextSibling),i=s.data==="F!";break t}}Ra(i)}i=!1}i&&(t=n[0])}}return n=kn(),n.memoizedState=n.baseState=t,i={pending:null,lanes:0,dispatch:null,lastRenderedReducer:xb,lastRenderedState:t},n.queue=i,n=Ub.bind(null,Yt,i),i.dispatch=n,i=mm(!1),a=Dg.bind(null,Yt,!1,i.queue),i=kn(),s={state:t,dispatch:null,action:e,pending:null},i.queue=s,n=BT.bind(null,Yt,s,a,n),s.dispatch=n,i.memoizedState=e,[t,n,!1]}function r_(e){var t=Ye();return _b(t,Se,e)}function _b(e,t,n){if(t=Tg(e,t,xb)[0],e=Zu(zs)[0],typeof t=="object"&&t!==null&&typeof t.then=="function")try{var i=bc(t)}catch(r){throw r===Po?Vd:r}else i=t;t=Ye();var s=t.queue,a=s.dispatch;return n!==t.memoizedState&&(Yt.flags|=2048,wo(9,{destroy:void 0},zT.bind(null,s,n),null)),[i,a,e]}function zT(e,t){e.action=t}function o_(e){var t=Ye(),n=Se;if(n!==null)return _b(t,n,e);Ye(),t=t.memoizedState,n=Ye();var i=n.queue.dispatch;return n.memoizedState=e,[t,i,!1]}function wo(e,t,n,i){return e={tag:e,create:n,deps:i,inst:t,next:null},t=Yt.updateQueue,t===null&&(t=Xd(),Yt.updateQueue=t),n=t.lastEffect,n===null?t.lastEffect=e.next=e:(i=n.next,n.next=e,e.next=i,t.lastEffect=e),e}function yb(){return Ye().memoizedState}function Ku(e,t,n,i){var s=kn();Yt.flags|=e,s.memoizedState=wo(1|t,{destroy:void 0},n,i===void 0?null:i)}function qd(e,t,n,i){var s=Ye();i=i===void 0?null:i;var a=s.memoizedState.inst;Se!==null&&i!==null&&yg(i,Se.memoizedState.deps)?s.memoizedState=wo(t,a,n,i):(Yt.flags|=e,s.memoizedState=wo(1|t,a,n,i))}function l_(e,t){Ku(8390656,8,e,t)}function Ag(e,t){qd(2048,8,e,t)}function HT(e){Yt.flags|=4;var t=Yt.updateQueue;if(t===null)t=Xd(),Yt.updateQueue=t,t.events=[e];else{var n=t.events;n===null?t.events=[e]:n.push(e)}}function bb(e){var t=Ye().memoizedState;return HT({ref:t,nextImpl:e}),function(){if((he&2)!==0)throw Error(it(440));return t.impl.apply(void 0,arguments)}}function Sb(e,t){return qd(4,2,e,t)}function Mb(e,t){return qd(4,4,e,t)}function wb(e,t){if(typeof t=="function"){e=e();var n=t(e);return function(){typeof n=="function"?n():t(null)}}if(t!=null)return e=e(),t.current=e,function(){t.current=null}}function Eb(e,t,n){n=n!=null?n.concat([e]):null,qd(4,4,wb.bind(null,t,e),n)}function Cg(){}function Tb(e,t){var n=Ye();t=t===void 0?null:t;var i=n.memoizedState;return t!==null&&yg(t,i[1])?i[0]:(n.memoizedState=[e,t],e)}function Ab(e,t){var n=Ye();t=t===void 0?null:t;var i=n.memoizedState;if(t!==null&&yg(t,i[1]))return i[0];if(i=e(),xr){ha(!0);try{e()}finally{ha(!1)}}return n.memoizedState=[i,t],i}function Ng(e,t,n){return n===void 0||(Bs&1073741824)!==0&&(ae&261930)===0?e.memoizedState=t:(e.memoizedState=n,e=_S(),Yt.lanes|=e,Oa|=e,n)}function Cb(e,t,n,i){return hi(n,t)?n:Da.current!==null?(e=Ng(e,n,i),hi(e,t)||(je=!0),e):(Bs&106)===0||(Bs&1073741824)!==0&&(ae&261930)===0?(je=!0,e.memoizedState=n):(e=_S(),Yt.lanes|=e,Oa|=e,t)}function Nb(e,t,n,i,s){var a=pe.p;pe.p=a!==0&&8>a?a:8;var r=zt.T,o={};o.types=r!==null?r.types:null,zt.T=o,Dg(e,!1,t,n);try{var l=s(),c=zt.S;if(c!==null&&c(o,l),l!==null&&typeof l=="object"&&typeof l.then=="function"){var f=IT(l,i);ql(e,t,f,fi(e))}else ql(e,t,i,fi(e))}catch(p){ql(e,t,{then:function(){},status:"rejected",reason:p},fi())}finally{pe.p=a,r!==null&&o.types!==null&&(r.types=o.types),zt.T=r}}function GT(){}function vm(e,t,n,i){if(e.tag!==5)throw Error(it(476));var s=Rb(e).queue;Nb(e,s,t,lr,n===null?GT:function(){return Db(e),n(i)})}function Rb(e){var t=e.memoizedState;if(t!==null)return t;t={memoizedState:lr,baseState:lr,baseQueue:null,queue:{pending:null,lanes:0,dispatch:null,lastRenderedReducer:zs,lastRenderedState:lr},next:null};var n={};return t.next={memoizedState:n,baseState:n,baseQueue:null,queue:{pending:null,lanes:0,dispatch:null,lastRenderedReducer:zs,lastRenderedState:n},next:null},e.memoizedState=t,e=e.alternate,e!==null&&(e.memoizedState=t),t}function Db(e){var t=Rb(e);t.next===null&&(t=e.alternate.memoizedState),ql(e,t.next.queue,{},fi())}function Rg(){return yn(Do)}function Lb(){return Ye().memoizedState}function Ob(){return Ye().memoizedState}function kT(e){for(var t=e.return;t!==null;){switch(t.tag){case 24:case 3:var n=fi();e=ba(n);var i=Sa(t,e,n);i!==null&&(Qn(i,t,n),Vl(i,t,n)),t={cache:pg()},e.payload=t;return}t=t.return}}function VT(e,t,n){var i=fi();n={lane:i,revertLane:0,gesture:null,action:n,hasEagerState:!1,eagerState:null,next:null},Yd(e)?Ib(t,n):(n=dg(e,t,n,i),n!==null&&(Qn(n,e,i),Pb(n,t,i)))}function Ub(e,t,n){var i=fi();ql(e,t,n,i)}function ql(e,t,n,i){var s={lane:i,revertLane:0,gesture:null,action:n,hasEagerState:!1,eagerState:null,next:null};if(Yd(e))Ib(t,s);else{var a=e.alternate;if(e.lanes===0&&(a===null||a.lanes===0)&&(a=t.lastRenderedReducer,a!==null))try{var r=t.lastRenderedState,o=a(r,n);if(s.hasEagerState=!0,s.eagerState=o,hi(o,r))return Gd(e,t,s,0),Te===null&&Hd(),!1}catch{}if(n=dg(e,t,s,i),n!==null)return Qn(n,e,i),Pb(n,t,i),!0}return!1}function Dg(e,t,n,i){if(i={lane:2,revertLane:kg(),gesture:null,action:i,hasEagerState:!1,eagerState:null,next:null},Yd(e)){if(t)throw Error(it(479))}else t=dg(e,n,i,2),t!==null&&Qn(t,e,2)}function Yd(e){var t=e.alternate;return e===Yt||t!==null&&t===Yt}function Ib(e,t){go=_d=!0;var n=e.pending;n===null?t.next=t:(t.next=n.next,n.next=t),e.pending=t}function Pb(e,t,n){if((n&4194048)!==0){var i=t.lanes;i&=e.pendingLanes,n|=i,t.lanes=n,yy(e,n)}}var bd={readContext:yn,use:Wd,useCallback:Ve,useContext:Ve,useEffect:Ve,useImperativeHandle:Ve,useLayoutEffect:Ve,useInsertionEffect:Ve,useMemo:Ve,useReducer:Ve,useRef:Ve,useState:Ve,useDebugValue:Ve,useDeferredValue:Ve,useTransition:Ve,useSyncExternalStore:Ve,useId:Ve,useHostTransitionStatus:Ve,useFormState:Ve,useActionState:Ve,useOptimistic:Ve,useMemoCache:Ve,useCacheRefresh:Ve,useEffectEvent:Ve},Fb={readContext:yn,use:Wd,useCallback:function(e,t){return kn().memoizedState=[e,t===void 0?null:t],e},useContext:yn,useEffect:l_,useImperativeHandle:function(e,t,n){n=n!=null?n.concat([e]):null,Ku(4194308,4,wb.bind(null,t,e),n)},useLayoutEffect:function(e,t){return Ku(4194308,4,e,t)},useInsertionEffect:function(e,t){Ku(4,2,e,t)},useMemo:function(e,t){var n=kn();t=t===void 0?null:t;var i=e();if(xr){ha(!0);try{e()}finally{ha(!1)}}return n.memoizedState=[i,t],i},useReducer:function(e,t,n){var i=kn();if(n!==void 0){var s=n(t);if(xr){ha(!0);try{n(t)}finally{ha(!1)}}}else s=t;return i.memoizedState=i.baseState=s,e={pending:null,lanes:0,dispatch:null,lastRenderedReducer:e,lastRenderedState:s},i.queue=e,e=e.dispatch=VT.bind(null,Yt,e),[i.memoizedState,e]},useRef:function(e){var t=kn();return e={current:e},t.memoizedState=e},useState:function(e){e=mm(e);var t=e.queue,n=Ub.bind(null,Yt,t);return t.dispatch=n,[e.memoizedState,n]},useDebugValue:Cg,useDeferredValue:function(e,t){var n=kn();return Ng(n,e,t)},useTransition:function(){var e=mm(!1);return e=Nb.bind(null,Yt,e.queue,!0,!1),kn().memoizedState=e,[!1,e]},useSyncExternalStore:function(e,t,n){var i=Yt,s=kn();if(Kt){if(n===void 0)throw Error(it(407));n=n()}else{if(n=t(),Te===null)throw Error(it(349));(ae&127)!==0||ub(i,t,n)}s.memoizedState=n;var a={value:n,getSnapshot:t};return s.queue=a,l_(fb.bind(null,i,a,e),[e]),i.flags|=2048,wo(9,{destroy:void 0},db.bind(null,i,a,n,t),null),n},useId:function(){var e=kn(),t=Te.identifierPrefix;if(Kt){var n=ls,i=os;n=(i&~(1<<32-di(i)-1)).toString(32)+n,t="_"+t+"R_"+n,n=yd++,0<n&&(t+="H"+n.toString(32)),t+="_"}else n=PT++,t="_"+t+"r_"+n.toString(32)+"_";return e.memoizedState=t},useHostTransitionStatus:Rg,useFormState:a_,useActionState:a_,useOptimistic:function(e){var t=kn();t.memoizedState=t.baseState=e;var n={pending:null,lanes:0,dispatch:null,lastRenderedReducer:null,lastRenderedState:null};return t.queue=n,t=Dg.bind(null,Yt,!0,n),n.dispatch=t,[e,t]},useMemoCache:Eg,useCacheRefresh:function(){return kn().memoizedState=kT.bind(null,Yt)},useEffectEvent:function(e){var t=kn(),n={impl:e};return t.memoizedState=n,function(){if((he&2)!==0)throw Error(it(440));return n.impl.apply(void 0,arguments)}}},Bb={readContext:yn,use:Wd,useCallback:Tb,useContext:yn,useEffect:Ag,useImperativeHandle:Eb,useInsertionEffect:Sb,useLayoutEffect:Mb,useMemo:Ab,useReducer:Zu,useRef:yb,useState:function(){return Zu(zs)},useDebugValue:Cg,useDeferredValue:function(e,t){var n=Ye();return Cb(n,Se.memoizedState,e,t)},useTransition:function(){var e=Zu(zs)[0],t=Ye().memoizedState;return[typeof e=="boolean"?e:bc(e),t]},useSyncExternalStore:cb,useId:Lb,useHostTransitionStatus:Rg,useFormState:r_,useActionState:r_,useOptimistic:function(e,t){var n=Ye();return mb(n,Se,e,t)},useMemoCache:Eg,useCacheRefresh:Ob,useEffectEvent:bb},XT={readContext:yn,use:Wd,useCallback:Tb,useContext:yn,useEffect:Ag,useImperativeHandle:Eb,useInsertionEffect:Sb,useLayoutEffect:Mb,useMemo:Ab,useReducer:Ap,useRef:yb,useState:function(){return Ap(zs)},useDebugValue:Cg,useDeferredValue:function(e,t){var n=Ye();return Se===null?Ng(n,e,t):Cb(n,Se.memoizedState,e,t)},useTransition:function(){var e=Ap(zs)[0],t=Ye().memoizedState;return[typeof e=="boolean"?e:bc(e),t]},useSyncExternalStore:cb,useId:Lb,useHostTransitionStatus:Rg,useFormState:o_,useActionState:o_,useOptimistic:function(e,t){var n=Ye();return Se!==null?mb(n,Se,e,t):(n.baseState=e,[e,n.queue.dispatch])},useMemoCache:Eg,useCacheRefresh:Ob,useEffectEvent:bb};function Cp(e,t,n,i){t=e.memoizedState,n=n(i,t),n=n==null?t:Ae({},t,n),e.memoizedState=n,e.lanes===0&&(e.updateQueue.baseState=n)}var xm={enqueueSetState:function(e,t,n){e=e._reactInternals;var i=fi(),s=ba(i);s.payload=t,n!=null&&(s.callback=n),t=Sa(e,s,i),t!==null&&(Qn(t,e,i),Vl(t,e,i))},enqueueReplaceState:function(e,t,n){e=e._reactInternals;var i=fi(),s=ba(i);s.tag=1,s.payload=t,n!=null&&(s.callback=n),t=Sa(e,s,i),t!==null&&(Qn(t,e,i),Vl(t,e,i))},enqueueForceUpdate:function(e,t){e=e._reactInternals;var n=fi(),i=ba(n);i.tag=2,t!=null&&(i.callback=t),t=Sa(e,i,n),t!==null&&(Qn(t,e,n),Vl(t,e,n))}};function c_(e,t,n,i,s,a,r){return e=e.stateNode,typeof e.shouldComponentUpdate=="function"?e.shouldComponentUpdate(i,a,r):t.prototype&&t.prototype.isPureReactComponent?!ec(n,i)||!ec(s,a):!0}function u_(e,t,n,i){e=t.state,typeof t.componentWillReceiveProps=="function"&&t.componentWillReceiveProps(n,i),typeof t.UNSAFE_componentWillReceiveProps=="function"&&t.UNSAFE_componentWillReceiveProps(n,i),t.state!==e&&xm.enqueueReplaceState(t,t.state,null)}function _r(e,t){var n=t;if("ref"in t){n={};for(var i in t)i!=="ref"&&(n[i]=t[i])}if(e=e.defaultProps){n===t&&(n=Ae({},n));for(var s in e)n[s]===void 0&&(n[s]=e[s])}return n}function zb(e){dd(e)}function Hb(e){console.error(e)}function Gb(e){dd(e)}function Sd(e,t){try{var n=e.onUncaughtError;n(t.value,{componentStack:t.stack})}catch(i){setTimeout(function(){throw i})}}function d_(e,t,n){try{var i=e.onCaughtError;i(n.value,{componentStack:n.stack,errorBoundary:t.tag===1?t.stateNode:null})}catch(s){setTimeout(function(){throw s})}}function _m(e,t,n){return n=ba(n),n.tag=3,n.payload={element:null},n.callback=function(){Sd(e,t)},n}function kb(e){return e=ba(e),e.tag=3,e}function Vb(e,t,n,i){var s=n.type.getDerivedStateFromError;if(typeof s=="function"){var a=i.value;e.payload=function(){return s(a)},e.callback=function(){d_(t,n,i)}}var r=n.stateNode;r!==null&&typeof r.componentDidCatch=="function"&&(e.callback=function(){d_(t,n,i),typeof s!="function"&&(Ea===null?Ea=new Set([this]):Ea.add(this));var o=i.stack;this.componentDidCatch(i.value,{componentStack:o!==null?o:""})})}function WT(e,t,n,i,s){if(n.flags|=32768,i!==null&&typeof i=="object"&&typeof i.then=="function"){if(t=n.alternate,t!==null&&pr(t,n,s,!0),n=wn.current,n!==null){switch(n.tag){case 31:case 13:case 19:return Dn===null?Rd():n.alternate===null&&Xe===0&&(Xe=3),n.flags&=-257,n.flags|=65536,n.lanes=s,i===gd?n.flags|=16384:(t=n.updateQueue,t===null?n.updateQueue=new Set([i]):t.add(i),Ip(e,i,s)),!1;case 22:return n.flags|=65536,i===gd?n.flags|=16384:(t=n.updateQueue,t===null?(t={transitions:null,markerInstances:null,retryQueue:new Set([i])},n.updateQueue=t):(n=t.retryQueue,n===null?t.retryQueue=new Set([i]):n.add(i)),Ip(e,i,s)),!1}throw Error(it(435,n.tag))}return Ip(e,i,s),Rd(),!1}if(Kt)return t=wn.current,t!==null?((t.flags&65536)===0&&(t.flags|=256),t.flags|=65536,t.lanes=s,i!==om&&(e=Error(it(422),{cause:i}),ic(Ci(e,n)))):(i!==om&&(t=Error(it(423),{cause:i}),ic(Ci(t,n))),e=e.current.alternate,e.flags|=65536,s&=-s,e.lanes|=s,i=Ci(i,n),s=_m(e.stateNode,i,s),Tp(e,s),Xe!==4&&(Xe=2)),!1;var a=Error(it(520),{cause:i});if(a=Ci(a,n),Jl===null?Jl=[a]:Jl.push(a),Xe!==4&&(Xe=2),t===null)return!0;i=Ci(i,n),n=t;do{switch(n.tag){case 3:return n.flags|=65536,e=s&-s,n.lanes|=e,e=_m(n.stateNode,i,e),Tp(n,e),!1;case 1:if(t=n.type,a=n.stateNode,(n.flags&128)===0&&(typeof t.getDerivedStateFromError=="function"||a!==null&&typeof a.componentDidCatch=="function"&&(Ea===null||!Ea.has(a))))return n.flags|=65536,s&=-s,n.lanes|=s,s=kb(s),Vb(s,e,n,i),Tp(n,s),!1;break;case 22:if(n.memoizedState!==null)return n.flags|=65536,!1}n=n.return}while(n!==null);return!1}var Lg=Error(it(461)),je=!1;function nn(e,t,n,i){t.child=e===null?ib(t,null,n,i):vr(t,e.child,n,i)}function f_(e,t,n,i,s){n=n.render;var a=t.ref;if("ref"in i){var r={};for(var o in i)o!=="ref"&&(r[o]=i[o])}else r=i;return mr(t),i=bg(e,t,n,r,a,s),o=Sg(),e!==null&&!je?(Mg(e,t,s),Hs(e,t,s)):(Kt&&o&&kd(t),t.flags|=1,nn(e,t,i,s),t.child)}function h_(e,t,n,i,s){if(e===null){var a=n.type;return typeof a=="function"&&!fg(a)&&a.defaultProps===void 0&&n.compare===null?(t.tag=15,t.type=a,Xb(e,t,a,i,s)):(e=Wu(n.type,null,i,t,t.mode,s),e.ref=t.ref,e.return=t,t.child=e)}if(a=e.child,!Ug(e,s)){var r=a.memoizedProps;if(n=n.compare,n=n!==null?n:ec,n(r,i)&&e.ref===t.ref)return Hs(e,t,s)}return t.flags|=1,e=Us(a,i),e.ref=t.ref,e.return=t,t.child=e}function Xb(e,t,n,i,s){if(e!==null){var a=e.memoizedProps;if(ec(a,i)&&e.ref===t.ref)if(je=!1,t.pendingProps=i=a,Ug(e,s))(e.flags&131072)!==0&&(je=!0);else return t.lanes=e.lanes,Hs(e,t,s)}return ym(e,t,n,i,s)}function Wb(e,t,n,i){var s=i.children,a=e!==null?e.memoizedState:null;if(e===null&&t.stateNode===null&&(t.stateNode={_visibility:1,_pendingMarkers:null,_retryCache:null,_transitions:null}),i.mode==="hidden"){if((t.flags&128)!==0){if(a=a!==null?a.baseLanes|n:n,e!==null){for(i=t.child=e.child,s=0;i!==null;)s=s|i.lanes|i.childLanes,i=i.sibling;i=s&~a}else i=0,t.child=null;return p_(e,t,a,n,i)}if((n&536870912)!==0)t.memoizedState={baseLanes:0,cachePool:null},e!==null&&Yu(t,a!==null?a.cachePool:null),a!==null?n_(t,a):hm(),rb(t);else return i=t.lanes=536870912,p_(e,t,a!==null?a.baseLanes|n:n,n,i)}else a!==null?(Yu(t,a.cachePool),n_(t,a),wa(),t.memoizedState=null):(e!==null&&Yu(t,null),hm(),wa());return nn(e,t,s,n),t.child}function Yl(e,t){return e!==null&&e.tag===22||t.stateNode!==null||(t.stateNode={_visibility:1,_pendingMarkers:null,_retryCache:null,_transitions:null}),t.sibling}function p_(e,t,n,i,s){var a=mg();return a=a===null?null:{parent:Qe._currentValue,pool:a},t.memoizedState={baseLanes:n,cachePool:a},e!==null&&Yu(t,null),hm(),rb(t),e!==null&&pr(e,t,i,!0),t.childLanes=s,null}function Ju(e,t){return t=Zd({mode:t.mode,children:t.children},e.mode),t.ref=e.ref,e.child=t,t.return=e,t}function m_(e,t,n){return vr(t,e.child,null,n),e=Ju(t,t.pendingProps),e.flags|=2,ri(t),t.memoizedState=null,e}function qT(e,t,n){var i=t.pendingProps,s=(t.flags&128)!==0;if(t.flags&=-129,e===null){if(Kt){if(i.mode==="hidden")return e=Ju(t,i),t.lanes=536870912,e.memoizedState={baseLanes:0,cachePool:null},Yl(null,e);if(pm(t),(e=Le)?(e=WS(e,Ni),e=e!==null&&e.data==="&"?e:null,e!==null&&(t.memoizedState={dehydrated:e,treeContext:Na!==null?{id:os,overflow:ls}:null,retryLane:536870912,hydrationErrors:null},n=Jy(e),n.return=t,t.child=n,hn=t,Le=null)):e=null,e===null)throw Ra(t);return t.lanes=536870912,null}return Ju(t,i)}var a=e.memoizedState;if(a!==null){var r=a.dehydrated;if(pm(t),s)if(t.flags&256)t.flags&=-257,t=m_(e,t,n);else if(t.memoizedState!==null)t.child=e.child,t.flags|=128,t=null;else throw Error(it(558));else if(je||pr(e,t,n,!1),s=(n&e.childLanes)!==0,je||s){if(Da.current===null){if(i=Te,i!==null&&(r=by(i,n),r!==0&&r!==a.retryLane))throw a.retryLane=r,wr(e,r),Qn(i,e,r),Lg;Rd()}t=m_(e,t,n)}else e=a.treeContext,Le=Ri(r.nextSibling),hn=t,Kt=!0,ya=null,Ni=!1,e!==null&&jy(t,e),t=Ju(t,i),t.flags|=134221824;return t}return e=Us(e.child,{mode:i.mode,children:i.children}),e.ref=t.ref,t.child=e,e.return=t,e}function Kr(e,t){var n=t.ref;if(n===null)e!==null&&e.ref!==null&&(t.flags|=4194816);else{if(typeof n!="function"&&typeof n!="object")throw Error(it(284));(e===null||e.ref!==n)&&(t.flags|=4194816)}}function ym(e,t,n,i,s){return mr(t),n=bg(e,t,n,i,void 0,s),i=Sg(),e!==null&&!je?(Mg(e,t,s),Hs(e,t,s)):(Kt&&i&&kd(t),t.flags|=1,nn(e,t,n,s),t.child)}function g_(e,t,n,i,s,a){return mr(t),t.updateQueue=null,n=lb(t,i,n,s),ob(e),i=Sg(),e!==null&&!je?(Mg(e,t,a),Hs(e,t,a)):(Kt&&i&&kd(t),t.flags|=1,nn(e,t,n,a),t.child)}function v_(e,t,n,i,s){if(mr(t),t.stateNode===null){var a=ro,r=n.contextType;typeof r=="object"&&r!==null&&(a=yn(r)),a=new n(i,a),t.memoizedState=a.state!==null&&a.state!==void 0?a.state:null,a.updater=xm,t.stateNode=a,a._reactInternals=t,a=t.stateNode,a.props=i,a.state=t.memoizedState,a.refs={},vg(t),r=n.contextType,a.context=typeof r=="object"&&r!==null?yn(r):ro,a.state=t.memoizedState,r=n.getDerivedStateFromProps,typeof r=="function"&&(Cp(t,n,r,i),a.state=t.memoizedState),typeof n.getDerivedStateFromProps=="function"||typeof a.getSnapshotBeforeUpdate=="function"||typeof a.UNSAFE_componentWillMount!="function"&&typeof a.componentWillMount!="function"||(r=a.state,typeof a.componentWillMount=="function"&&a.componentWillMount(),typeof a.UNSAFE_componentWillMount=="function"&&a.UNSAFE_componentWillMount(),r!==a.state&&xm.enqueueReplaceState(a,a.state,null),Wl(t,i,a,s),Xl(),a.state=t.memoizedState),typeof a.componentDidMount=="function"&&(t.flags|=4194308),i=!0}else if(e===null){a=t.stateNode;var o=t.memoizedProps,l=_r(n,o);a.props=l;var c=a.context,f=n.contextType;r=ro,typeof f=="object"&&f!==null&&(r=yn(f));var p=n.getDerivedStateFromProps;f=typeof p=="function"||typeof a.getSnapshotBeforeUpdate=="function",o=t.pendingProps!==o,f||typeof a.UNSAFE_componentWillReceiveProps!="function"&&typeof a.componentWillReceiveProps!="function"||(o||c!==r)&&u_(t,a,i,r),da=!1;var d=t.memoizedState;a.state=d,Wl(t,i,a,s),Xl(),c=t.memoizedState,o||d!==c||da?(typeof p=="function"&&(Cp(t,n,p,i),c=t.memoizedState),(l=da||c_(t,n,l,i,d,c,r))?(f||typeof a.UNSAFE_componentWillMount!="function"&&typeof a.componentWillMount!="function"||(typeof a.componentWillMount=="function"&&a.componentWillMount(),typeof a.UNSAFE_componentWillMount=="function"&&a.UNSAFE_componentWillMount()),typeof a.componentDidMount=="function"&&(t.flags|=4194308)):(typeof a.componentDidMount=="function"&&(t.flags|=4194308),t.memoizedProps=i,t.memoizedState=c),a.props=i,a.state=c,a.context=r,i=l):(typeof a.componentDidMount=="function"&&(t.flags|=4194308),i=!1)}else{a=t.stateNode,dm(e,t),r=t.memoizedProps,f=_r(n,r),a.props=f,p=t.pendingProps,d=a.context,c=n.contextType,l=ro,typeof c=="object"&&c!==null&&(l=yn(c)),o=n.getDerivedStateFromProps,(c=typeof o=="function"||typeof a.getSnapshotBeforeUpdate=="function")||typeof a.UNSAFE_componentWillReceiveProps!="function"&&typeof a.componentWillReceiveProps!="function"||(r!==p||d!==l)&&u_(t,a,i,l),da=!1,d=t.memoizedState,a.state=d,Wl(t,i,a,s),Xl();var h=t.memoizedState;r!==p||d!==h||da||e!==null&&e.dependencies!==null&&md(e.dependencies)?(typeof o=="function"&&(Cp(t,n,o,i),h=t.memoizedState),(f=da||c_(t,n,f,i,d,h,l)||e!==null&&e.dependencies!==null&&md(e.dependencies))?(c||typeof a.UNSAFE_componentWillUpdate!="function"&&typeof a.componentWillUpdate!="function"||(typeof a.componentWillUpdate=="function"&&a.componentWillUpdate(i,h,l),typeof a.UNSAFE_componentWillUpdate=="function"&&a.UNSAFE_componentWillUpdate(i,h,l)),typeof a.componentDidUpdate=="function"&&(t.flags|=4),typeof a.getSnapshotBeforeUpdate=="function"&&(t.flags|=1024)):(typeof a.componentDidUpdate!="function"||r===e.memoizedProps&&d===e.memoizedState||(t.flags|=4),typeof a.getSnapshotBeforeUpdate!="function"||r===e.memoizedProps&&d===e.memoizedState||(t.flags|=1024),t.memoizedProps=i,t.memoizedState=h),a.props=i,a.state=h,a.context=l,i=f):(typeof a.componentDidUpdate!="function"||r===e.memoizedProps&&d===e.memoizedState||(t.flags|=4),typeof a.getSnapshotBeforeUpdate!="function"||r===e.memoizedProps&&d===e.memoizedState||(t.flags|=1024),i=!1)}return a=i,Kr(e,t),i=(t.flags&128)!==0,a||i?(a=t.stateNode,n=i&&typeof n.getDerivedStateFromError!="function"?null:a.render(),t.flags|=1,e!==null&&i?(t.child=vr(t,e.child,null,s),t.child=vr(t,null,n,s)):nn(e,t,n,s),t.memoizedState=a.state,e=t.child):e=Hs(e,t,s),e}function x_(e,t,n,i){return hr(),t.flags|=256,nn(e,t,n,i),t.child}var bm={dehydrated:null,treeContext:null,retryLane:0,hydrationErrors:null};function Sm(e){return{baseLanes:e,cachePool:tb()}}function Mm(e,t,n){return e=e!==null?e.childLanes&~n:0,t&&(e|=li),e}function qb(e,t,n){var i=t.pendingProps,s=!1,a=(t.flags&128)!==0,r;if((r=a)||(r=e!==null&&e.memoizedState===null?!1:(Sn.current&2)!==0),r&&(s=!0,t.flags&=-129),r=(t.flags&32)!==0,t.flags&=-33,e===null){if(Kt){if(s?Ma(t):wa(),(e=Le)?(e=WS(e,Ni),e=e!==null&&e.data!=="&"?e:null,e!==null&&(t.memoizedState={dehydrated:e,treeContext:Na!==null?{id:os,overflow:ls}:null,retryLane:536870912,hydrationErrors:null},n=Jy(e),n.return=t,t.child=n,hn=t,Le=null)):e=null,e===null)throw Ra(t);return qg(e)?t.lanes=32:t.lanes=536870912,null}return a=i.children,i=i.fallback,s?(wa(),s=t.mode,a=Zd({mode:"hidden",children:a},s),i=cr(i,s,n,null),a.return=t,i.return=t,a.sibling=i,t.child=a,i=t.child,i.memoizedState=Sm(n),i.childLanes=Mm(e,r,n),t.memoizedState=bm,Yl(null,i)):(Ma(t),Og(t,a))}var o=e.memoizedState;if(o!==null){var l=o.dehydrated;if(l!==null)return YT(e,t,a,r,i,l,o,n)}return s?(wa(),s=i.fallback,a=t.mode,o=e.child,l=o.sibling,i=Us(o,{mode:"hidden",children:i.children}),i.subtreeFlags=o.subtreeFlags&1206910976,l!==null?s=Us(l,s):(s=cr(s,a,n,null),s.flags|=2),s.return=t,i.return=t,i.sibling=s,t.child=i,Yl(null,i),i=t.child,s=e.child.memoizedState,s===null?s=Sm(n):(a=s.cachePool,a!==null?(o=Qe._currentValue,a=a.parent!==o?{parent:o,pool:o}:a):a=tb(),s={baseLanes:s.baseLanes|n,cachePool:a}),i.memoizedState=s,i.childLanes=Mm(e,r,n),t.memoizedState=bm,Yl(e.child,i)):(Ma(t),n=e.child,e=n.sibling,n=Us(n,{mode:"visible",children:i.children}),n.return=t,n.sibling=null,e!==null&&(r=t.deletions,r===null?(t.deletions=[e],t.flags|=16):r.push(e)),t.child=n,t.memoizedState=null,n)}function Og(e,t){return t=Zd({mode:"visible",children:t},e.mode),t.return=e,e.child=t}function Zd(e,t){return e=Jn(22,e,null,t),e.lanes=0,e}function Du(e,t,n){return vr(t,e.child,null,n),e=Og(t,t.pendingProps.children),e.flags|=2,t.memoizedState=null,e}function YT(e,t,n,i,s,a,r,o){if(n)return t.flags&256?(Ma(t),t.flags&=-257,Du(e,t,o)):t.memoizedState!==null?(wa(),t.child=e.child,t.flags|=128,null):(wa(),a=s.fallback,r=t.mode,s=Zd({mode:"visible",children:s.children},r),a=cr(a,r,o,null),a.flags|=2,s.return=t,a.return=t,s.sibling=a,t.child=s,vr(t,e.child,null,o),s=t.child,s.memoizedState=Sm(o),s.childLanes=Mm(e,i,o),t.memoizedState=bm,Yl(null,s));if(Ma(t),qg(a)){if(i=a.nextSibling&&a.nextSibling.dataset,i)var l=i.dgst;return i=l,i!==""&&(s=Error(it(419)),s.stack="",s.digest=i,ic({value:s,source:null,stack:null})),Du(e,t,o)}if(je||pr(e,t,o,!1),i=(o&e.childLanes)!==0,je||i){if(Da.current!==null)return Du(e,t,o);if(i=Te,i!==null&&(s=by(i,o),s!==0&&s!==r.retryLane))throw r.retryLane=s,wr(e,s),Qn(i,e,s),Lg;return Zm(a)||Rd(),Du(e,t,o)}return Zm(a)?(t.flags|=192,t.child=e.child,null):(e=r.treeContext,Le=Ri(a.nextSibling),hn=t,Kt=!0,ya=null,Ni=!1,e!==null&&jy(t,e),t=Og(t,s.children),t.flags|=134221824,t)}function __(e,t,n){e.lanes|=t;var i=e.alternate;i!==null&&(i.lanes|=t),qu(e.return,t,n)}function y_(e){for(var t=null;e!==null;){var n=e.alternate;n!==null&&xd(n)===null&&(t=e),e=e.sibling}return t}function Lu(e,t,n,i,s,a){var r=e.memoizedState;r===null?e.memoizedState={isBackwards:t,rendering:null,renderingStartTime:0,last:i,tail:n,tailMode:s,treeForkCount:a}:(r.isBackwards=t,r.rendering=null,r.renderingStartTime=0,r.last=i,r.tail=n,r.tailMode=s,r.treeForkCount=a)}function Np(e){var t=e.child;for(e.child=null;t!==null;){var n=t.sibling;t.sibling=e.child,e.child=t,t=n}}function wm(e,t,n){var i=t.pendingProps,s=i.revealOrder,a=i.tail;i=i.children;var r=Sn.current;if(t.flags&128)return ac(t,r),null;var o=(r&2)!==0;if(o?(r=r&1|2,t.flags|=128):r&=1,ac(t,r),s==="backwards"&&e!==null?(Np(e),nn(e,t,i,n),Np(e)):nn(e,t,i,n),i=Kt?nc:0,!o&&e!==null&&(e.flags&128)!==0)t:for(e=t.child;e!==null;){if(e.tag===13)e.memoizedState!==null&&__(e,n,t);else if(e.tag===19)__(e,n,t);else if(e.child!==null){e.child.return=e,e=e.child;continue}if(e===t)break t;for(;e.sibling===null;){if(e.return===null||e.return===t)break t;e=e.return}e.sibling.return=e.return,e=e.sibling}switch(s){case"backwards":n=y_(t.child),n===null?(s=t.child,t.child=null):(s=n.sibling,n.sibling=null,Np(t)),Lu(t,!0,s,null,a,i);break;case"unstable_legacy-backwards":for(n=null,s=t.child,t.child=null;s!==null;){if(e=s.alternate,e!==null&&xd(e)===null){t.child=s;break}e=s.sibling,s.sibling=n,n=s,s=e}Lu(t,!0,n,null,a,i);break;case"together":Lu(t,!1,null,null,void 0,i);break;case"independent":t.memoizedState=null;break;default:n=y_(t.child),n===null?(s=t.child,t.child=null):(s=n.sibling,n.sibling=null),Lu(t,!1,s,n,a,i)}return t.child}function b_(e,t,n){var i=t.pendingProps;return ma(t,t.type,i.value),nn(e,t,i.children,n),t.child}function Hs(e,t,n){if(e!==null&&(t.dependencies=e.dependencies),Oa|=t.lanes,(n&t.childLanes)===0)if(e!==null){if(pr(e,t,n,!1),(n&t.childLanes)===0)return null}else return null;if(e!==null&&t.child!==e.child)throw Error(it(153));if(t.child!==null){for(e=t.child,n=Us(e,e.pendingProps),t.child=n,n.return=t;e.sibling!==null;)e=e.sibling,n=n.sibling=Us(e,e.pendingProps),n.return=t;n.sibling=null}return t.child}function Ug(e,t){return(e.lanes&t)!==0?!0:(e=e.dependencies,!!(e!==null&&md(e)))}function ZT(e,t,n){switch(t.tag){case 3:od(t,t.stateNode.containerInfo),ma(t,Qe,e.memoizedState.cache),hr();break;case 27:case 5:Qp(t);break;case 4:od(t,t.stateNode.containerInfo);break;case 10:ma(t,t.type,t.memoizedProps.value);break;case 31:if(t.memoizedState!==null)return t.flags|=128,pm(t),null;break;case 13:var i=t.memoizedState;if(i!==null){if(i.dehydrated!==null)return Ma(t),t.flags|=128,null;i=pr(e,t,n,!1);var s=t.child.childLanes;return i||(n&s)!==0?qb(e,t,n):(Ma(t),e=Hs(e,t,n),e!==null?e.sibling:null)}Ma(t);break;case 19:if(t.flags&128)return wm(e,t,n);if(s=(e.flags&128)!==0,i=(n&t.childLanes)!==0,i||(pr(e,t,n,!1),i=(n&t.childLanes)!==0),s){if(i)return wm(e,t,n);t.flags|=128}if(s=t.memoizedState,s!==null&&(s.rendering=null,s.tail=null,s.lastEffect=null),ac(t,Sn.current),i)break;return null;case 22:return t.lanes=0,Wb(e,t,n,t.pendingProps);case 24:ma(t,Qe,e.memoizedState.cache)}return Hs(e,t,n)}function Yb(e,t,n){if(e!==null)if(e.memoizedProps!==t.pendingProps)je=!0;else{if(!Ug(e,n)&&(t.flags&128)===0)return je=!1,ZT(e,t,n);je=(e.flags&131072)!==0}else je=!1,Kt&&(t.flags&1048576)!==0&&Qy(t,nc,t.index);switch(t.lanes=0,t.tag){case 16:t:{var i=t.pendingProps;if(e=sr(t.elementType),t.type=e,typeof e=="function")fg(e)?(i=_r(e,i),t.tag=1,t=v_(null,t,e,i,n)):(t.tag=0,t=ym(null,t,e,i,n));else{if(e!=null){var s=e.$$typeof;if(s===$m){t.tag=11,t=f_(null,t,e,i,n);break t}else if(s===tg){t.tag=14,t=h_(null,t,e,i,n);break t}else if(s===as){t.tag=10,t.type=e,t=b_(null,t,n);break t}}throw t=Kp(e)||e,Error(it(306,t,""))}}return t;case 0:return ym(e,t,t.type,t.pendingProps,n);case 1:return i=t.type,s=_r(i,t.pendingProps),v_(e,t,i,s,n);case 3:t:{if(od(t,t.stateNode.containerInfo),e===null)throw Error(it(387));i=t.pendingProps;var a=t.memoizedState;s=a.element,dm(e,t),Wl(t,i,null,n);var r=t.memoizedState;if(i=r.cache,ma(t,Qe,i),i!==a.cache&&cm(t,[Qe],n,!0),Xl(),i=r.element,a.isDehydrated)if(a={element:i,isDehydrated:!1,cache:r.cache},t.updateQueue.baseState=a,t.memoizedState=a,t.flags&256){t=x_(e,t,i,n);break t}else if(i!==s){s=Ci(Error(it(424)),t),ic(s),t=x_(e,t,i,n);break t}else for(e=t.stateNode.containerInfo,e.nodeType===9?e=e.body:e=e.nodeName==="HTML"?e.ownerDocument.body:e,Le=Ri(e.firstChild),hn=t,Kt=!0,ya=null,Ni=!0,n=ib(t,null,i,n),t.child=n;n;)n.flags=n.flags&-3|134221824,n=n.sibling;else{if(hr(),i===s){t=Hs(e,t,n);break t}nn(e,t,i,n)}t=t.child}return t;case 26:return Kr(e,t),e===null?(n=Z_(t.type,null,t.pendingProps,null))?t.memoizedState=n:Kt||(t.stateNode=PS(t.type,t.pendingProps,_a.current,t)):t.memoizedState=Z_(t.type,e.memoizedProps,t.pendingProps,e.memoizedState),null;case 27:return Qp(t),e===null&&Kt&&(i=t.stateNode=qS(t.type,t.pendingProps,_a.current),hn=t,Ni=!0,s=Le,Ia(t.type)?(Km=s,Le=Ri(i.firstChild)):Le=s),nn(e,t,t.pendingProps.children,n),Kr(e,t),e===null&&(t.flags|=4194304),t.child;case 5:return e===null&&Kt&&((s=i=Le)&&(i=HA(i,t.type,t.pendingProps,Ni),i!==null?(t.stateNode=i,hn=t,Le=Ri(i.firstChild),Ni=!1,s=!0):s=!1),s||Ra(t)),Qp(t),s=t.type,a=t.pendingProps,r=e!==null?e.memoizedProps:null,i=a.children,Wm(s,a)?i=null:r!==null&&Wm(s,r)&&(t.flags|=32),t.memoizedState!==null&&(s=bg(e,t,FT,null,null,n),Do._currentValue=s),Kr(e,t),nn(e,t,i,n),t.child;case 6:return e===null&&Kt&&((e=n=Le)&&(n=GA(n,t.pendingProps,Ni),n!==null?(t.stateNode=n,hn=t,Le=null,e=!0):e=!1),e||Ra(t)),null;case 13:return qb(e,t,n);case 4:return od(t,t.stateNode.containerInfo),i=t.pendingProps,e===null?t.child=vr(t,null,i,n):nn(e,t,i,n),t.child;case 11:return f_(e,t,t.type,t.pendingProps,n);case 7:return i=t.pendingProps,Kr(e,t),nn(e,t,i,n),t.child;case 8:return nn(e,t,t.pendingProps.children,n),t.child;case 12:return nn(e,t,t.pendingProps.children,n),t.child;case 10:return b_(e,t,n);case 9:return s=t.type._context,i=t.pendingProps.children,mr(t),s=yn(s),i=i(s),t.flags|=1,nn(e,t,i,n),t.child;case 14:return h_(e,t,t.type,t.pendingProps,n);case 15:return Xb(e,t,t.type,t.pendingProps,n);case 19:return wm(e,t,n);case 31:return qT(e,t,n);case 22:return Wb(e,t,n,t.pendingProps);case 24:return mr(t),i=yn(Qe),e===null?(s=mg(),s===null&&(s=Te,a=pg(),s.pooledCache=a,a.refCount++,a!==null&&(s.pooledCacheLanes|=n),s=a),t.memoizedState={parent:i,cache:s},vg(t),ma(t,Qe,s)):((e.lanes&n)!==0&&(dm(e,t),Wl(t,null,null,n),Xl()),s=e.memoizedState,a=t.memoizedState,s.parent!==i?(s={parent:i,cache:i},t.memoizedState=s,t.lanes===0&&(t.memoizedState=t.updateQueue.baseState=s),ma(t,Qe,i)):(i=a.cache,ma(t,Qe,i),i!==s.cache&&cm(t,[Qe],n,!0))),nn(e,t,t.pendingProps.children,n),t.child;case 30:return t.stateNode===null&&(t.stateNode={autoName:null,paired:null,clones:null,ref:null}),i=t.pendingProps,i.name!=null&&i.name!=="auto"?t.flags|=e===null?18882560:18874368:Kt&&kd(t),e!==null&&e.memoizedProps.name!==i.name?t.flags|=4194816:Kr(e,t),nn(e,t,i.children,n),t.child;case 29:throw t.pendingProps}throw Error(it(156,t.tag))}function Ds(e){e.flags|=4}function Rp(e,t,n,i,s){var a;if((a=(e.mode&32)!==0)&&(a=n===null?Q_(t,i):Q_(t,i)&&(i.src!==n.src||i.srcSet!==n.srcSet)),a){if(e.flags|=16777216,(s&335544128)===s)if(e.stateNode.complete)e.flags|=8192;else if(SS())e.flags|=8192;else throw dr=gd,gg}else e.flags&=-16777217}function S_(e,t){if(t.type!=="stylesheet"||(t.state.loading&4)!==0)e.flags&=-16777217;else if(e.flags|=16777216,!JS(t))if(SS())e.flags|=8192;else throw dr=gd,gg}function Ou(e,t){t!==null&&(e.flags|=4),e.flags&16384&&(t=e.tag!==22?xy():536870912,e.lanes|=t,Eo|=t)}function Rl(e,t){if(!Kt)switch(e.tailMode){case"visible":break;case"collapsed":for(var n=e.tail,i=null;n!==null;)n.alternate!==null&&(i=n),n=n.sibling;i===null?t||e.tail===null?e.tail=null:e.tail.sibling=null:i.sibling=null;break;default:for(t=e.tail,n=null;t!==null;)t.alternate!==null&&(n=t),t=t.sibling;n===null?e.tail=null:n.sibling=null}}function De(e){var t=e.alternate!==null&&e.alternate.child===e.child,n=0,i=0;if(t)for(var s=e.child;s!==null;)n|=s.lanes|s.childLanes,i|=s.subtreeFlags&1206910976,i|=s.flags&1206910976,s.return=e,s=s.sibling;else for(s=e.child;s!==null;)n|=s.lanes|s.childLanes,i|=s.subtreeFlags,i|=s.flags,s.return=e,s=s.sibling;return e.subtreeFlags|=i,e.childLanes=n,t}function KT(e,t,n){var i=t.pendingProps;switch(hg(t),t.tag){case 16:case 15:case 0:case 11:case 7:case 8:case 12:case 9:case 14:return De(t),null;case 1:return De(t),null;case 3:return n=t.stateNode,i=null,e!==null&&(i=e.memoizedState.cache),t.memoizedState.cache!==i&&(t.flags|=2048),Is(Qe),bo(),n.pendingContext&&(n.context=n.pendingContext,n.pendingContext=null),(e===null||e.child===null)&&(Yr(t)?Ds(t):e===null||e.memoizedState.isDehydrated&&(t.flags&256)===0||(t.flags|=1024,Ep())),De(t),null;case 26:var s=t.type,a=t.memoizedState;return e===null?(Ds(t),a!==null?(De(t),S_(t,a)):(De(t),Rp(t,s,null,i,n))):a?a!==e.memoizedState?(Ds(t),De(t),S_(t,a)):(De(t),t.flags&=-16777217):(e=e.memoizedProps,e!==i&&Ds(t),De(t),Rp(t,s,e,i,n)),null;case 27:if(ld(t),n=_a.current,s=t.type,e!==null&&t.stateNode!=null)e.memoizedProps!==i&&Ds(t);else{if(!i){if(t.stateNode===null)throw Error(it(166));return De(t),t.subtreeFlags&=-33554433,null}e=cs.current,Yr(t)?Kx(t,e):(e=qS(s,i,n),t.stateNode=e,Ds(t))}return De(t),t.subtreeFlags&=-33554433,null;case 5:if(ld(t),s=t.type,e!==null&&t.stateNode!=null)e.memoizedProps!==i&&Ds(t);else{if(!i){if(t.stateNode===null)throw Error(it(166));return De(t),t.subtreeFlags&=-33554433,null}if(a=cs.current,Yr(t))Kx(t,a);else{var r=cc(_a.current);switch(a){case 1:a=r.createElementNS("http://www.w3.org/2000/svg",s);break;case 2:a=r.createElementNS("http://www.w3.org/1998/Math/MathML",s);break;default:switch(s){case"svg":a=r.createElementNS("http://www.w3.org/2000/svg",s);break;case"math":a=r.createElementNS("http://www.w3.org/1998/Math/MathML",s);break;case"script":a=r.createElement("div"),a.innerHTML="<script><\/script>",a=a.removeChild(a.firstChild);break;case"select":a=typeof i.is=="string"?r.createElement("select",{is:i.is}):r.createElement("select"),i.multiple?a.multiple=!0:i.size&&(a.size=i.size);break;default:a=typeof i.is=="string"?r.createElement(s,{is:i.is}):r.createElement(s)}}a[_n]=t,a[$n]=i;t:for(r=t.child;r!==null;){if(r.tag===5||r.tag===6)a.appendChild(r.stateNode);else if(r.tag!==4&&r.tag!==27&&r.child!==null){r.child.return=r,r=r.child;continue}if(r===t)break t;for(;r.sibling===null;){if(r.return===null||r.return===t)break t;r=r.return}r.sibling.return=r.return,r=r.sibling}t.stateNode=a;t:switch(Mn(a,s,i),s){case"button":case"input":case"select":case"textarea":i=!!i.autoFocus;break t;case"img":i=!0;break t;default:i=!1}i&&Ds(t)}}return De(t),t.subtreeFlags&=-33554433,Rp(t,t.type,e===null?null:e.memoizedProps,t.pendingProps,n),null;case 6:if(e&&t.stateNode!=null)e.memoizedProps!==i&&Ds(t);else{if(typeof i!="string"&&t.stateNode===null)throw Error(it(166));if(e=_a.current,Yr(t)){if(e=t.stateNode,n=t.memoizedProps,i=null,s=hn,s!==null)switch(s.tag){case 27:case 5:i=s.memoizedProps}e[_n]=t,e=!!(e.nodeValue===n||i!==null&&i.suppressHydrationWarning===!0||US(e.nodeValue,n)),e||Ra(t,!0)}else e=cc(e).createTextNode(i),e[_n]=t,t.stateNode=e}return De(t),null;case 31:if(n=t.memoizedState,e===null||e.memoizedState!==null){if(i=Yr(t),n!==null){if(e===null){if(!i)throw Error(it(318));if(e=t.memoizedState,e=e!==null?e.dehydrated:null,!e)throw Error(it(557));e[_n]=t}else hr(),(t.flags&128)===0&&(t.memoizedState=null),t.flags|=4;De(t),e=!1}else n=Ep(),e!==null&&e.memoizedState!==null&&(e.memoizedState.hydrationErrors=n),e=!0;if(!e)return t.flags&256?(ri(t),t):(ri(t),null);if((t.flags&128)!==0)throw Error(it(558))}return De(t),null;case 13:if(i=t.memoizedState,e===null||e.memoizedState!==null&&e.memoizedState.dehydrated!==null){if(s=Yr(t),i!==null&&i.dehydrated!==null){if(e===null){if(!s)throw Error(it(318));if(s=t.memoizedState,s=s!==null?s.dehydrated:null,!s)throw Error(it(317));s[_n]=t}else hr(),(t.flags&128)===0&&(t.memoizedState=null),t.flags|=4;De(t),s=!1}else s=Ep(),e!==null&&e.memoizedState!==null&&(e.memoizedState.hydrationErrors=s),s=!0;if(!s)return t.flags&256?(ri(t),t):(ri(t),null)}return ri(t),(t.flags&128)!==0?(t.lanes=n,t):(n=i!==null,e=e!==null&&e.memoizedState!==null,n&&(i=t.child,s=null,i.alternate!==null&&i.alternate.memoizedState!==null&&i.alternate.memoizedState.cachePool!==null&&(s=i.alternate.memoizedState.cachePool.pool),a=null,i.memoizedState!==null&&i.memoizedState.cachePool!==null&&(a=i.memoizedState.cachePool.pool),a!==s&&(i.flags|=2048)),n!==e&&n&&(t.child.flags|=8192),Ou(t,t.updateQueue),De(t),null);case 4:return bo(),e===null&&Vg(t.stateNode.containerInfo),t.flags|=67108864,De(t),null;case 10:return Is(t.type),De(t),null;case 19:if(_g(t),i=t.memoizedState,i===null)return De(t),null;if(s=(t.flags&128)!==0,a=i.rendering,a===null)if(s)Rl(i,!1);else{if(Xe!==0||e!==null&&(e.flags&128)!==0)for(e=t.child;e!==null;){if(a=xd(e),a!==null){for(t.flags|=128,Rl(i,!1),e=a.updateQueue,t.updateQueue=e,Ou(t,e),t.subtreeFlags=0,e=n,n=t.child;n!==null;)Ky(n,e),n=n.sibling;return ac(t,Sn.current&1|2),Kt&&Ls(t,i.treeForkCount),t.child}e=e.sibling}i.tail!==null&&ci()>Cd&&(t.flags|=128,s=!0,Rl(i,!1),t.lanes=4194304)}else{if(!s)if(e=xd(a),e!==null){if(t.flags|=128,s=!0,e=e.updateQueue,t.updateQueue=e,Ou(t,e),Rl(i,!0),i.tail===null&&i.tailMode!=="collapsed"&&i.tailMode!=="visible"&&!a.alternate&&!Kt)return De(t),null}else 2*ci()-i.renderingStartTime>Cd&&n!==536870912&&(t.flags|=128,s=!0,Rl(i,!1),t.lanes=4194304);i.isBackwards?(a.sibling=t.child,t.child=a):(e=i.last,e!==null?e.sibling=a:t.child=a,i.last=a)}if(i.tail!==null){e=i.tail;t:{for(n=e;n!==null;){if(n.alternate!==null){n=!1;break t}n=n.sibling}n=!0}return i.rendering=e,i.tail=e.sibling,i.renderingStartTime=ci(),e.sibling=null,a=Sn.current,a=s?a&1|2:a&1,i.tailMode==="visible"||i.tailMode==="collapsed"||!n||Kt?ac(t,a):(n=a,Oe(wn,t),Oe(Sn,n),Dn===null&&(Dn=t)),Kt&&Ls(t,i.treeForkCount),e}return De(t),null;case 22:case 23:return ri(t),xg(),i=t.memoizedState!==null,e!==null?e.memoizedState!==null!==i&&(t.flags|=8192):i&&(t.flags|=8192),i?(n&536870912)!==0&&(t.flags&128)===0&&(De(t),t.subtreeFlags&6&&(t.flags|=8192)):De(t),n=t.updateQueue,n!==null&&Ou(t,n.retryQueue),n=null,e!==null&&e.memoizedState!==null&&e.memoizedState.cachePool!==null&&(n=e.memoizedState.cachePool.pool),i=null,t.memoizedState!==null&&t.memoizedState.cachePool!==null&&(i=t.memoizedState.cachePool.pool),i!==n&&(t.flags|=2048),e!==null&&bn(ur),null;case 24:return n=null,e!==null&&(n=e.memoizedState.cache),t.memoizedState.cache!==n&&(t.flags|=2048),Is(Qe),De(t),null;case 25:return null;case 30:return t.flags|=33554432,De(t),null}throw Error(it(156,t.tag))}function JT(e,t){switch(hg(t),t.tag){case 1:return e=t.flags,e&65536?(t.flags=e&-65537|128,t):null;case 3:return Is(Qe),bo(),e=t.flags,(e&65536)!==0&&(e&128)===0?(t.flags=e&-65537|128,t):null;case 26:case 27:case 5:return ld(t),null;case 31:if(t.memoizedState!==null){if(ri(t),t.alternate===null)throw Error(it(340));hr()}return e=t.flags,e&65536?(t.flags=e&-65537|128,t):null;case 13:if(ri(t),e=t.memoizedState,e!==null&&e.dehydrated!==null){if(t.alternate===null)throw Error(it(340));hr()}return e=t.flags,e&65536?(t.flags=e&-65537|128,t):null;case 19:return _g(t),e=t.flags,e&65536?(t.flags=e&-65537|128,e=t.memoizedState,e!==null&&(e.rendering=null,e.tail=null),t.flags|=4,t):null;case 4:return bo(),null;case 10:return Is(t.type),null;case 22:case 23:return ri(t),xg(),e!==null&&bn(ur),e=t.flags,e&65536?(t.flags=e&-65537|128,t):null;case 24:return Is(Qe),null;case 25:return null;default:return null}}function Zb(e,t){switch(hg(t),t.tag){case 3:Is(Qe),bo();break;case 26:case 27:case 5:ld(t);break;case 4:bo();break;case 31:t.memoizedState!==null&&ri(t);break;case 13:ri(t);break;case 19:_g(t);break;case 10:Is(t.type);break;case 22:case 23:ri(t),xg(),e!==null&&bn(ur);break;case 24:Is(Qe)}}function Sc(e,t){try{var n=t.updateQueue,i=n!==null?n.lastEffect:null;if(i!==null){var s=i.next;n=s;do{if((n.tag&e)===e){i=void 0;var a=n.create,r=n.inst;i=a(),r.destroy=i}n=n.next}while(n!==s)}}catch(o){ye(t,t.return,o)}}function La(e,t,n){try{var i=t.updateQueue,s=i!==null?i.lastEffect:null;if(s!==null){var a=s.next;i=a;do{if((i.tag&e)===e){var r=i.inst,o=r.destroy;if(o!==void 0){r.destroy=void 0,s=t;var l=n,c=o;try{c()}catch(f){ye(s,l,f)}}}i=i.next}while(i!==a)}}catch(f){ye(t,t.return,f)}}function Kb(e){var t=e.updateQueue;if(t!==null){var n=e.stateNode;try{ab(t,n)}catch(i){ye(e,e.return,i)}}}function Jb(e,t,n){n.props=_r(e.type,e.memoizedProps),n.state=e.memoizedState;try{n.componentWillUnmount()}catch(i){ye(e,t,i)}}function is(e,t){try{var n=e.ref;if(n!==null){switch(e.tag){case 26:case 27:case 5:var i=e.stateNode;break;case 30:var s=e.stateNode,a=Fs(e.memoizedProps,s);(s.ref===null||s.ref.name!==a)&&(s.ref=HS(a)),i=s.ref;break;case 7:if(e.stateNode===null){var r=new pi(e);jn(e.child,!1,BA,r,void 0,void 0),e.stateNode=r}i=e.stateNode;break;default:i=e.stateNode}typeof n=="function"?e.refCleanup=n(i):n.current=i}}catch(o){ye(e,t,o)}}function xn(e,t){var n=e.ref,i=e.refCleanup;if(n!==null)if(typeof i=="function")try{i()}catch(s){ye(e,t,s)}finally{e.refCleanup=null,e=e.alternate,e!=null&&(e.refCleanup=null)}else if(typeof n=="function")try{n(null)}catch(s){ye(e,t,s)}else n.current=null}function Md(e,t){if((e.tag===5||e.tag===27||e.tag===6)&&e.alternate===null&&t!==null)for(var n=0;n<t.length;n++)XS(e.stateNode,t[n])}function M_(e){for(var t=e.return;t!==null&&(Pg(t)&&XS(e.stateNode,t.stateNode),!Ig(t));)t=t.return}function Zl(e){for(var t=e.return;t!==null&&(Pg(t)&&zA(e.stateNode,t.stateNode),!Ig(t));)t=t.return}function Ig(e){return e.tag===5||e.tag===3||e.tag===27}function Pg(e){return e&&e.tag===7&&e.stateNode!==null}function Em(e){var t=e.type,n=e.memoizedProps,i=e.stateNode;try{t:switch(t){case"button":case"input":case"select":case"textarea":n.autoFocus&&i.focus();break t;case"img":n.src?i.src=n.src:n.srcSet&&(i.srcset=n.srcSet)}}catch(s){ye(e,e.return,s)}}function Dp(e,t,n){try{var i=e.stateNode;yA(i,e.type,n,t),i[$n]=t}catch(s){ye(e,e.return,s)}}function Qb(e){return e.tag===5||e.tag===3||e.tag===26||e.tag===27&&Ia(e.type)||e.tag===4}function Lp(e){t:for(;;){for(;e.sibling===null;){if(e.return===null||Qb(e.return))return null;e=e.return}for(e.sibling.return=e.return,e=e.sibling;e.tag!==5&&e.tag!==6&&e.tag!==18;){if(e.tag===27&&Ia(e.type)||e.flags&2||e.child===null||e.tag===4)continue t;e.child.return=e,e=e.child}if(!(e.flags&2))return e.stateNode}}function Tm(e,t,n,i){var s=e.tag;if(s===5||s===6)s=e.stateNode,t?(n.nodeType===9?n.body:n.nodeName==="HTML"?n.ownerDocument.body:n).insertBefore(s,t):(t=n.nodeType===9?n.body:n.nodeName==="HTML"?n.ownerDocument.body:n,t.appendChild(s),n=n._reactRootContainer,n!=null||t.onclick!==null||(t.onclick=rs)),Md(e,i),de=!0;else if(s!==4&&(s===27&&(Md(e,i),i=null,Ia(e.type)&&(n=e.stateNode,t=null)),e=e.child,e!==null))for(Tm(e,t,n,i),e=e.sibling;e!==null;)Tm(e,t,n,i),e=e.sibling}function wd(e,t,n,i){var s=e.tag;if(s===5||s===6)s=e.stateNode,t?n.insertBefore(s,t):n.appendChild(s),Md(e,i),de=!0;else if(s!==4&&(s===27&&(Md(e,i),i=null,Ia(e.type)&&(n=e.stateNode)),e=e.child,e!==null))for(wd(e,t,n,i),e=e.sibling;e!==null;)wd(e,t,n,i),e=e.sibling}function jb(e){var t=e.stateNode,n=e.memoizedProps;try{for(var i=e.type,s=t.attributes;s.length;)t.removeAttributeNode(s[0]);Mn(t,i,n),t[_n]=e,t[$n]=n}catch(a){ye(e,e.return,a)}}var Ed=!1,oi=null;function w_(e){(e.tag===30||(e.subtreeFlags&33554432)!==0)&&(Ed=!0)}var ss=null;function E_(){var e=ss;return ss=null,e}var Kn=0;function Fo(e,t,n,i,s){return Kn=0,$b(e.child,t,n,i,s)}function $b(e,t,n,i,s){for(var a=!1;e!==null;){if(e.tag===5){var r=e.stateNode;if(i!==null){var o=qm(r);i.push(o),o.view&&(a=!0)}else a||qm(r).view&&(a=!0);Ed=!0,FS(r,Kn===0?t:t+"_"+Kn,n),Kn++}else(e.tag!==22||e.memoizedState===null)&&(e.tag===30&&s||$b(e.child,t,n,i,s)&&(a=!0));e=e.sibling}return a}function ds(e,t){for(;e!==null;)e.tag===5?BS(e.stateNode,e.memoizedProps):(e.tag!==22||e.memoizedState===null)&&(e.tag===30&&t||ds(e.child,t)),e=e.sibling}function Qu(e){if((e.subtreeFlags&18874368)!==0)for(e=e.child;e!==null;){if((e.tag!==22||e.memoizedState===null)&&(Qu(e),e.tag===30&&(e.flags&18874368)!==0&&e.stateNode.paired)){var t=e.memoizedProps;if(t.name==null||t.name==="auto")throw Error(it(544));var n=t.name;t=Vs(t.default,t.share),t!=="none"&&(Fo(e,n,t,null,!1)||ds(e.child,!1))}e=e.sibling}}function Am(e,t){if(e.tag===30){var n=e.stateNode,i=e.memoizedProps,s=Fs(i,n),a=Vs(i.default,n.paired?i.share:i.enter);a!=="none"?Fo(e,s,a,null,!1)?(Qu(e),n.paired||t||To(e,i.onEnter)):ds(e.child,!1):Qu(e)}else if((e.subtreeFlags&33554432)!==0)for(e=e.child;e!==null;)Am(e,t),e=e.sibling;else Qu(e)}function Cm(e){if(oi!==null&&oi.size!==0){var t=oi;if((e.subtreeFlags&18874368)!==0)for(e=e.child;e!==null;){if(e.tag!==22||e.memoizedState===null){if(e.tag===30&&(e.flags&18874368)!==0){var n=e.memoizedProps,i=n.name;if(i!=null&&i!=="auto"){var s=t.get(i);if(s!==void 0){var a=Vs(n.default,n.share);if(a!=="none"&&(Fo(e,i,a,null,!1)?(a=e.stateNode,s.paired=a,a.paired=s,To(e,n.onShare)):ds(e.child,!1)),t.delete(i),t.size===0)break}}}Cm(e)}e=e.sibling}}}function Nm(e){if(e.tag===30){var t=e.memoizedProps,n=Fs(t,e.stateNode),i=oi!==null?oi.get(n):void 0,s=Vs(t.default,i!==void 0?t.share:t.exit);s!=="none"&&(Fo(e,n,s,null,!1)?i!==void 0?(s=e.stateNode,i.paired=s,s.paired=i,oi.delete(n),To(e,t.onShare)):To(e,t.onExit):ds(e.child,!1)),oi!==null&&Cm(e)}else if((e.subtreeFlags&33554432)!==0)for(e=e.child;e!==null;)Nm(e),e=e.sibling;else oi!==null&&Cm(e)}function tS(e){for(e=e.child;e!==null;){if(e.tag===30){var t=e.memoizedProps,n=Fs(t,e.stateNode);t=Vs(t.default,t.update),e.flags&=-5,t!=="none"&&Fo(e,n,t,e.memoizedState=[],!1)}else(e.subtreeFlags&33554432)!==0&&tS(e);e=e.sibling}}function Rm(e){if((e.subtreeFlags&18874368)!==0)for(e=e.child;e!==null;){if(e.tag!==22||e.memoizedState===null){if(e.tag===30&&(e.flags&18874368)!==0){var t=e.stateNode;t.paired!==null&&(t.paired=null,ds(e.child,!1))}Rm(e)}e=e.sibling}}function ju(e){if(e.tag===30)e.stateNode.paired=null,ds(e.child,!1),Rm(e);else if((e.subtreeFlags&33554432)!==0)for(e=e.child;e!==null;)ju(e),e=e.sibling;else Rm(e)}function eS(e){for(e=e.child;e!==null;)e.tag===30?ds(e.child,!1):(e.subtreeFlags&33554432)!==0&&eS(e),e=e.sibling}function Fg(e,t,n,i,s,a,r){for(var o=!1;t!==null;){if(t.tag===5){var l=t.stateNode;if(a!==null&&Kn<a.length){var c=a[Kn],f=qm(l);(c.view||f.view)&&(o=!0);var p;if(p=(e.flags&4)===0)if(f.clip)p=!0;else{p=c.rect;var d=f.rect;p=p.y!==d.y||p.x!==d.x||p.height!==d.height||p.width!==d.width}p&&(e.flags|=4),f.abs?f=!c.abs:(c=c.rect,f=f.rect,f=c.height!==f.height||c.width!==f.width),f&&(e.flags|=32)}else e.flags|=32;(e.flags&4)!==0&&FS(l,Kn===0?n:n+"_"+Kn,s),o&&(e.flags&4)!==0||(ss===null&&(ss=[]),ss.push(l,Kn===0?i:i+"_"+Kn,t.memoizedProps)),Kn++}else(t.tag!==22||t.memoizedState===null)&&(t.tag===30&&r?e.flags|=t.flags&32:Fg(e,t.child,n,i,s,a,r)&&(o=!0));t=t.sibling}return o}function nS(e,t){for(e=e.child;e!==null;){if(e.tag===30){var n=e.memoizedProps,i=e.stateNode,s=Fs(n,i),a=Vs(n.default,n.update);if(t){i=i.clones;var r=i===null?null:i.map(TA)}else r=e.memoizedState,e.memoizedState=null;i=e;var o=e.child;Kn=0,s=Fg(i,o,s,s,a,r,!1),(e.flags&4)!==0&&s&&(t||To(e,n.onUpdate))}else(e.subtreeFlags&33554432)!==0&&nS(e,t);e=e.sibling}}var un=!1,ge=!1,ts=!1,Op=!1,T_=typeof WeakSet=="function"?WeakSet:Set,dn=null,es=!1,Bl=!1,Td=!1,Dm=!1;function QT(e,t,n){if(e=e.containerInfo,Vm=Lo,e=Gy(e),cg(e)){if("selectionStart"in e)var i={start:e.selectionStart,end:e.selectionEnd};else t:{i=(i=e.ownerDocument)&&i.defaultView||window;var s=i.getSelection&&i.getSelection();if(s&&s.rangeCount!==0){i=s.anchorNode;var a=s.anchorOffset,r=s.focusNode;s=s.focusOffset;try{i.nodeType,r.nodeType}catch{i=null;break t}var o=0,l=-1,c=-1,f=0,p=0,d=e,h=null;e:for(;;){for(var x;d!==i||a!==0&&d.nodeType!==3||(l=o+a),d!==r||s!==0&&d.nodeType!==3||(c=o+s),d.nodeType===3&&(o+=d.nodeValue.length),(x=d.firstChild)!==null;)h=d,d=x;for(;;){if(d===e)break e;if(h===i&&++f===a&&(l=o),h===r&&++p===s&&(c=o),(x=d.nextSibling)!==null)break;d=h,h=d.parentNode}d=x}i=l===-1||c===-1?null:{start:l,end:c}}else i=null}i=i||{start:0,end:0}}else i=null;for(Xm={focusedElem:e,selectionRange:i},Lo=!1,n=(n&335544064)===n,dn=t,t=n?9270:1024;dn!==null;){if(e=dn,n&&(i=e.deletions,i!==null))for(a=0;a<i.length;a++)n&&Nm(i[a]);if(e.alternate===null&&(e.flags&2)!==0)n&&w_(e),Uu(n);else{if(e.tag===22){if(i=e.alternate,e.memoizedState!==null){i!==null&&i.memoizedState===null&&n&&Nm(i),Uu(n);continue}else if(i!==null&&i.memoizedState!==null){n&&w_(e),Uu(n);continue}}i=e.child,(e.subtreeFlags&t)!==0&&i!==null?(i.return=e,dn=i):(n&&tS(e),Uu(n))}}oi=null}function Uu(e){for(;dn!==null;){var t=dn,n=e,i=t.alternate,s=t.flags;switch(t.tag){case 0:case 11:case 15:break;case 1:if((s&1024)!==0&&i!==null){n=void 0,s=i.memoizedProps,i=i.memoizedState;var a=t.stateNode;try{var r=_r(t.type,s);n=a.getSnapshotBeforeUpdate(r,i),a.__reactInternalSnapshotBeforeUpdate=n}catch(o){ye(t,t.return,o)}}break;case 3:if((s&1024)!==0){if(i=t.stateNode.containerInfo,n=i.nodeType,n===9)Ym(i);else if(n===1)switch(i.nodeName){case"HEAD":case"HTML":case"BODY":Ym(i);break;default:i.textContent=""}}break;case 5:case 26:case 27:case 6:case 4:case 17:break;case 30:n&&i!==null&&(n=Fs(i.memoizedProps,i.stateNode),s=t.memoizedProps,s=Vs(s.default,s.update),s!=="none"&&Fo(i,n,s,i.memoizedState=[],!0));break;default:if((s&1024)!==0)throw Error(it(163))}if(i=t.sibling,i!==null){i.return=t.return,dn=i;break}dn=t.return}}function iS(e,t,n){var i=n.flags;switch(n.tag){case 0:case 11:case 15:ns(e,n),i&4&&Sc(5,n);break;case 1:if(ns(e,n),i&4)if(e=n.stateNode,t===null)try{e.componentDidMount()}catch(r){ye(n,n.return,r)}else{var s=_r(n.type,t.memoizedProps);t=t.memoizedState;try{e.componentDidUpdate(s,t,e.__reactInternalSnapshotBeforeUpdate)}catch(r){ye(n,n.return,r)}}i&64&&Kb(n),i&512&&is(n,n.return);break;case 3:if(ns(e,n),i&64&&(e=n.updateQueue,e!==null)){if(t=null,n.child!==null)switch(n.child.tag){case 27:case 5:t=n.child.stateNode;break;case 1:t=n.child.stateNode}try{ab(e,t)}catch(r){ye(n,n.return,r)}}break;case 27:t===null&&i&4&&jb(n);case 26:case 5:ns(e,n),t===null&&i&4&&Em(n),i&512&&is(n,n.return);break;case 12:ns(e,n);break;case 31:ns(e,n),i&4&&oS(e,n);break;case 13:ns(e,n),i&4&&lS(e,n),i&64&&(e=n.memoizedState,e!==null&&(e=e.dehydrated,e!==null&&(n=cA.bind(null,n),kA(e,n))));break;case 22:if(i=n.memoizedState!==null||un,!i){var a=t!==null&&t.memoizedState!==null||ge;t=un,s=ge,un=i,(ge=a)&&!s?(i=2,(n.subtreeFlags&8772)!==0&&(i|=1),Hi(e,n,i)):ns(e,n),un=t,ge=s}break;case 30:ns(e,n),i&512&&is(n,n.return);break;case 7:i&512&&is(n,n.return);default:ns(e,n)}}function Lm(e,t){for(e=e.child;e!==null;)sS(e,t),e=e.sibling}function sS(e,t){switch(e.tag){case 5:case 26:try{var n=e.stateNode;if(t){var i=n.style;typeof i.setProperty=="function"?i.setProperty("display","none","important"):i.display="none"}else{var s=e.stateNode,a=e.memoizedProps.style,r=a!=null&&a.hasOwnProperty("display")?a.display:null;s.style.display=r==null||typeof r=="boolean"?"":(""+r).trim()}}catch(l){ye(e,e.return,l)}Om(e,t);break;case 6:try{e.stateNode.nodeValue=t?"":e.memoizedProps,de=!0}catch(l){ye(e,e.return,l)}break;case 18:try{var o=e.stateNode;t?k_(o,!0):k_(e.stateNode,!1)}catch(l){ye(e,e.return,l)}break;case 22:case 23:e.memoizedState===null&&Lm(e,t);break;default:Lm(e,t)}}function Om(e,t){if(e.subtreeFlags&67108864)for(e=e.child;e!==null;){t:{var n=e,i=t;switch(n.tag){case 4:sS(n,i);break t;case 22:n.memoizedState===null&&Om(n,i);break t;default:Om(n,i)}}e=e.sibling}}function aS(e){var t=e.alternate;t!==null&&(e.alternate=null,aS(t)),e.child=null,e.deletions=null,e.sibling=null,e.tag===5&&(t=e.stateNode,t!==null&&Pd(t)),e.stateNode=null,e.return=null,e.dependencies=null,e.memoizedProps=null,e.memoizedState=null,e.pendingProps=null,e.stateNode=null,e.updateQueue=null}var Be=null,Yn=!1;function zi(e,t,n){for(n=n.child;n!==null;)rS(e,t,n),n=n.sibling}function rS(e,t,n){if(ui&&typeof ui.onCommitFiberUnmount=="function")try{ui.onCommitFiberUnmount(mc,n)}catch{}switch(n.tag){case 26:ge||xn(n,t),zi(e,t,n),n.memoizedState?n.memoizedState.count--:n.stateNode&&!ge&&(n=n.stateNode,n.parentNode.removeChild(n));break;case 27:ge||xn(n,t),Zl(n);var i=Be,s=Yn;Ia(n.type)&&(Be=n.stateNode,Yn=!1),zi(e,t,n),YS(n.stateNode,n.type,n.memoizedProps),Be=i,Yn=s;break;case 5:ge||xn(n,t),Zl(n);case 6:if(n.tag===6&&Zl(n),i=Be,s=Yn,Be=null,zi(e,t,n),Be=i,Yn=s,Be!==null)if(Yn)try{(Be.nodeType===9?Be.body:Be.nodeName==="HTML"?Be.ownerDocument.body:Be).removeChild(n.stateNode),de=!0}catch(a){ye(n,t,a)}else try{Be.removeChild(n.stateNode),de=!0}catch(a){ye(n,t,a)}break;case 18:Be!==null&&(Yn?(e=Be,G_(e.nodeType===9?e.body:e.nodeName==="HTML"?e.ownerDocument.body:e,n.stateNode),Oo(e)):G_(Be,n.stateNode));break;case 4:i=Be,s=Yn,Be=n.stateNode.containerInfo,Yn=!0,zi(e,t,n),Be=i,Yn=s;break;case 0:case 11:case 14:case 15:La(2,n,t),ge||La(4,n,t),zi(e,t,n);break;case 1:ge||(xn(n,t),i=n.stateNode,typeof i.componentWillUnmount=="function"&&Jb(n,t,i)),zi(e,t,n);break;case 21:zi(e,t,n);break;case 22:ge=(i=ge)||n.memoizedState!==null,zi(e,t,n),ge=i;break;case 30:xn(n,t),zi(e,t,n);break;case 7:ge||xn(n,t),zi(e,t,n);break;default:zi(e,t,n)}}function oS(e,t){if(t.memoizedState===null&&(e=t.alternate,e!==null&&(e=e.memoizedState,e!==null))){e=e.dehydrated;try{Oo(e)}catch(n){ye(t,t.return,n)}}}function lS(e,t){if(t.memoizedState===null&&(e=t.alternate,e!==null&&(e=e.memoizedState,e!==null&&(e=e.dehydrated,e!==null))))try{Oo(e)}catch(n){ye(t,t.return,n)}}function jT(e){switch(e.tag){case 31:case 13:case 19:var t=e.stateNode;return t===null&&(t=e.stateNode=new T_),t;case 22:return e=e.stateNode,t=e._retryCache,t===null&&(t=e._retryCache=new T_),t;default:throw Error(it(435,e.tag))}}function Iu(e,t){var n=jT(e);t.forEach(function(i){if(!n.has(i)){n.add(i);var s=uA.bind(null,e,i);i.then(s,s)}})}function Hn(e,t,n){var i=t.deletions;if(i!==null)for(var s=0;s<i.length;s++){var a=i[s],r=e,o=t,l=o;t:for(;l!==null;){switch(l.tag){case 27:if(Ia(l.type)){Be=l.stateNode,Yn=!1;break t}break;case 5:Be=l.stateNode,Yn=!1;break t;case 3:case 4:Be=l.stateNode.containerInfo,Yn=!0;break t}l=l.return}if(Be===null)throw Error(it(160));rS(r,o,a),Be=null,Yn=!1,r=a.alternate,r!==null&&(r.return=null),a.return=null}if(t.subtreeFlags&13886)for(t=t.child;t!==null;)cS(t,e,n),t=t.sibling}var Gi=null;function cS(e,t,n){var i=e.alternate,s=e.flags;switch(e.tag){case 0:case 11:case 14:case 15:if(s&4&&(i=e.updateQueue,i=i!==null?i.events:null,i!==null))for(var a=0;a<i.length;a++){var r=i[a];r.ref.impl=r.nextImpl}Hn(t,e,n),Gn(e),s&4&&(La(3,e,e.return),Sc(3,e),La(5,e,e.return));break;case 1:Hn(t,e,n),Gn(e),s&512&&(ge||i===null||xn(i,i.return)),s&64&&un&&(e=e.updateQueue,e!==null&&(t=e.callbacks,t!==null&&(n=e.shared.hiddenCallbacks,e.shared.hiddenCallbacks=n===null?t:n.concat(t))));break;case 26:if(a=Gi,Hn(t,e,n),Gn(e),s&512&&(ge||i===null||xn(i,i.return)),s&4)if(s=i!==null?i.memoizedState:null,n=e.memoizedState,i===null)if(n===null)if(e.stateNode===null)if(un)e.stateNode=PS(e.type,e.memoizedProps,t.containerInfo,e);else{t:{t=e.type,n=e.memoizedProps,s=a.ownerDocument||a;e:switch(t){case"title":i=s.getElementsByTagName("title")[0],(!i||i[xc]||i[_n]||i.namespaceURI==="http://www.w3.org/2000/svg"||i.hasAttribute("itemprop"))&&(i=s.createElement(t),s.head.insertBefore(i,s.querySelector("head > title"))),Mn(i,t,n),i[_n]=e,fn(i),t=i;break t;case"link":if(a=J_("link","href",s).get(t+(n.href||""))){for(r=0;r<a.length;r++)if(i=a[r],i.getAttribute("href")===(n.href==null||n.href===""?null:n.href)&&i.getAttribute("rel")===(n.rel==null?null:n.rel)&&i.getAttribute("title")===(n.title==null?null:n.title)&&i.getAttribute("crossorigin")===(n.crossOrigin==null?null:n.crossOrigin)){a.splice(r,1);break e}}i=s.createElement(t),Mn(i,t,n),s.head.appendChild(i);break;case"meta":if(a=J_("meta","content",s).get(t+(n.content||""))){for(r=0;r<a.length;r++)if(i=a[r],i.getAttribute("content")===(n.content==null?null:""+n.content)&&i.getAttribute("name")===(n.name==null?null:n.name)&&i.getAttribute("property")===(n.property==null?null:n.property)&&i.getAttribute("http-equiv")===(n.httpEquiv==null?null:n.httpEquiv)&&i.getAttribute("charset")===(n.charSet==null?null:n.charSet)){a.splice(r,1);break e}}i=s.createElement(t),Mn(i,t,n),s.head.appendChild(i);break;default:throw Error(it(468,t))}i[_n]=e,fn(i),t=i}e.stateNode=t}else un||Jm(a,e.type,e.stateNode);else e.stateNode=K_(a,n,e.memoizedProps);else s!==n?(s===null?(t=i.stateNode,t===null||ge||t.parentNode.removeChild(t)):s.count--,n===null?un||Jm(a,e.type,e.stateNode):K_(a,n,e.memoizedProps)):n===null&&e.stateNode!==null&&Dp(e,e.memoizedProps,i.memoizedProps);break;case 27:Hn(t,e,n),Gn(e),s&512&&(ge||i===null||xn(i,i.return)),i!==null&&s&4&&Dp(e,e.memoizedProps,i.memoizedProps);break;case 5:if(a=ts,ts=!1,Hn(t,e,n),ts=a,Gn(e),s&512&&(ge||i===null||xn(i,i.return)),e.flags&32){t=e.stateNode;try{Mo(t,""),de=!0}catch(f){ye(e,e.return,f)}}s&4&&e.stateNode!=null&&(t=e.memoizedProps,Dp(e,t,i!==null?i.memoizedProps:t)),s&1024&&(Op=!0);break;case 6:if(Hn(t,e,n),Gn(e),s&4){if(e.stateNode===null)throw Error(it(162));t=e.memoizedProps,n=e.stateNode;try{n.nodeValue=t,de=!0}catch(f){ye(e,e.return,f)}}break;case 3:if(de=!1,nd=null,a=Gi,Gi=uc(t.containerInfo),Hn(t,e,n),Gi=a,Gn(e),s&4&&i!==null&&i.memoizedState.isDehydrated)try{Oo(t.containerInfo)}catch(f){ye(e,e.return,f)}Op&&(Op=!1,uS(e)),de=!1;break;case 4:s=ts,ts=un,i=Lx(),a=Gi,Gi=uc(e.stateNode.containerInfo),Hn(t,e,n),Gn(e),Gi=a,de&&Bl&&(Td=!0),de=i,ts=s;break;case 12:Hn(t,e,n),Gn(e);break;case 31:Hn(t,e,n),Gn(e),s&4&&(t=e.updateQueue,t!==null&&(e.updateQueue=null,Iu(e,t)));break;case 13:Hn(t,e,n),Gn(e),e.child.flags&8192&&e.memoizedState!==null!=(i!==null&&i.memoizedState!==null)&&(Kd=ci()),s&4&&(t=e.updateQueue,t!==null&&(e.updateQueue=null,Iu(e,t)));break;case 22:a=e.memoizedState!==null,r=i!==null&&i.memoizedState!==null;var o=un,l=ge,c=ts;un=o||a,ts=c||a,ge=l||r,Hn(t,e,n),ge=l,ts=c,un=o,Gn(e),s&8192&&(t=e.stateNode,t._visibility=a?t._visibility&-2:t._visibility|1,!a||i===null||r||un||ge||(t=r||ge,n=un,i=ge,un=a||un,ge=t,ca(e,2),un=n,ge=i),!a&&ts||Lm(e,a)),s&4&&(t=e.updateQueue,t!==null&&(n=t.retryQueue,n!==null&&(t.retryQueue=null,Iu(e,n))));break;case 19:Hn(t,e,n),Gn(e),s&4&&(t=e.updateQueue,t!==null&&(e.updateQueue=null,Iu(e,t)));break;case 30:s&512&&(ge||i===null||xn(i,i.return)),s=Lx(),a=Bl,r=(n&335544064)===n,o=e.memoizedProps,Bl=r&&Vs(o.default,o.update)!=="none",Hn(t,e,n),Gn(e),r&&i!==null&&de&&(e.flags|=4),Bl=a,de=s;break;case 21:break;case 7:s&512&&(ge||i===null||xn(i,i.return)),i&&i.stateNode!==null&&(i.stateNode._fragmentFiber=e);default:Hn(t,e,n),Gn(e)}}function Gn(e){var t=e.flags;if(t&2){try{for(var n,i=e.return;i!==null;){if(Qb(i)){n=i;break}i=i.return}i=null;for(var s=e.return;s!==null;){if(Pg(s)){var a=s.stateNode;i===null?i=[a]:i.push(a)}if(Ig(s))break;s=s.return}var r=i;if(n==null)throw Error(it(160));switch(n.tag){case 27:var o=n.stateNode,l=Lp(e);wd(e,l,o,r);break;case 5:var c=n.stateNode;n.flags&32&&(Mo(c,""),n.flags&=-33);var f=Lp(e);wd(e,f,c,r);break;case 3:case 4:var p=n.stateNode.containerInfo,d=Lp(e);Tm(e,d,p,r);break;default:throw Error(it(161))}}catch(h){ye(e,e.return,h)}e.flags&=-3}t&4096&&(e.flags&=-4097)}function uS(e){if(e.subtreeFlags&1024)for(e=e.child;e!==null;){var t=e;uS(t),t.tag===5&&t.flags&1024&&(t=t.stateNode,Lo=!0,t.reset(),Lo=!1),e=e.sibling}}function Zr(e,t){if(t.subtreeFlags&9270)for(t=t.child;t!==null;)dS(t,e),t=t.sibling;else nS(t,!1)}function dS(e,t){var n=e.alternate;if(n===null)Am(e,!1);else switch(e.tag){case 3:if(Dm=es=!1,E_(),Zr(t,e),!es&&!Td){if(e=ss,e!==null)for(var i=0;i<e.length;i+=3){n=e[i];var s=e[i+1];BS(n,e[i+2]),n=n.ownerDocument.documentElement,n!==null&&n.animate({opacity:[0,0],pointerEvents:["none","none"]},{duration:0,fill:"forwards",pseudoElement:"::view-transition-group("+s+")"})}e=t.containerInfo,e=e.nodeType===9?e.documentElement:e.ownerDocument.documentElement,e!==null&&e.style.viewTransitionName===""&&(e.style.viewTransitionName="none",e.animate({opacity:[0,0],pointerEvents:["none","none"]},{duration:0,fill:"forwards",pseudoElement:"::view-transition-group(root)"}),e.animate({width:[0,0],height:[0,0]},{duration:0,fill:"forwards",pseudoElement:"::view-transition"})),Dm=!0}ss=null;break;case 5:Zr(t,e);break;case 4:i=es,es=!1,Zr(t,e),es&&(Td=!0),es=i;break;case 22:e.memoizedState===null&&(n.memoizedState!==null?Am(e,!1):Zr(t,e));break;case 30:i=es,s=E_(),es=!1,Zr(t,e),es&&(e.flags|=4);var a=e.memoizedProps,r=e.stateNode;t=Fs(a,r),r=Fs(n.memoizedProps,r);var o=Vs(a.default,a.update);o==="none"?t=!1:(a=n.memoizedState,n.memoizedState=null,n=e.child,Kn=0,t=Fg(e,n,t,r,o,a,!0),Kn!==(a===null?0:a.length)&&(e.flags|=32)),(e.flags&4)!==0&&t?(To(e,e.memoizedProps.onUpdate),ss=s):s!==null&&(s.push.apply(s,ss),ss=s),es=(e.flags&32)!==0?!0:i;break;default:Zr(t,e)}}function ns(e,t){if(t.subtreeFlags&8772)for(t=t.child;t!==null;)iS(e,t.alternate,t),t=t.sibling}function ca(e,t){for(e=e.child;e!==null;){var n=e,i=t;switch(n.tag){case 0:case 11:case 14:case 15:La(4,n,n.return),ca(n,i);break;case 1:xn(n,n.return);var s=n.stateNode;typeof s.componentWillUnmount=="function"&&Jb(n,n.return,s),ca(n,i);break;case 27:(i&2)!==0&&YS(n.stateNode,n.type,n.memoizedProps);case 5:xn(n,n.return),n.tag!==5&&n.tag!==27||Zl(n),ca(n,i);break;case 6:Zl(n);break;case 26:xn(n,n.return),s=n.stateNode,n.memoizedState!==null||s===null||ge||s.parentNode.removeChild(s),ca(n,i);break;case 22:n.memoizedState===null&&ca(n,i);break;case 30:xn(n,n.return),ca(n,i);break;case 7:xn(n,n.return);default:ca(n,i)}e=e.sibling}}function Hi(e,t,n){for(n=(t.subtreeFlags&8772)!==0?n:n&-2,t=t.child;t!==null;){var i=t.alternate,s=e,a=t,r=a.flags,o=(n&1)!==0;switch(a.tag){case 0:case 11:case 15:Hi(s,a,n),Sc(4,a);break;case 1:if(Hi(s,a,n),i=a,s=i.stateNode,typeof s.componentDidMount=="function")try{s.componentDidMount()}catch(f){ye(i,i.return,f)}if(i=a,s=i.updateQueue,s!==null){var l=i.stateNode;try{var c=s.shared.hiddenCallbacks;if(c!==null)for(s.shared.hiddenCallbacks=null,s=0;s<c.length;s++)sb(c[s],l)}catch(f){ye(i,i.return,f)}}o&&r&64&&Kb(a),is(a,a.return);break;case 27:(n&2)!==0&&jb(a);case 5:a.tag!==5&&a.tag!==27||M_(a),Hi(s,a,n),o&&i===null&&r&4&&Em(a),is(a,a.return);break;case 6:M_(a);break;case 26:l=a.stateNode,a.memoizedState!==null||l===null||un||Jm(uc(l.ownerDocument),a.type,l),Hi(s,a,n),o&&i===null&&r&4&&Em(a),is(a,a.return);break;case 12:Hi(s,a,n);break;case 31:Hi(s,a,n),o&&r&4&&oS(s,a);break;case 13:Hi(s,a,n),o&&r&4&&lS(s,a);break;case 22:a.memoizedState===null&&Hi(s,a,n),is(a,a.return);break;case 30:Hi(s,a,n),is(a,a.return);break;case 7:is(a,a.return);default:Hi(s,a,n)}t=t.sibling}}function Bg(e,t){var n=null;e!==null&&e.memoizedState!==null&&e.memoizedState.cachePool!==null&&(n=e.memoizedState.cachePool.pool),e=null,t.memoizedState!==null&&t.memoizedState.cachePool!==null&&(e=t.memoizedState.cachePool.pool),e!==n&&(e!=null&&e.refCount++,n!=null&&yc(n))}function zg(e,t){e=null,t.alternate!==null&&(e=t.alternate.memoizedState.cache),t=t.memoizedState.cache,t!==e&&(t.refCount++,e!=null&&yc(e))}function Mi(e,t,n,i){var s=(n&335544064)===n;if(t.subtreeFlags&(s?10262:10256))for(t=t.child;t!==null;)fS(e,t,n,i),t=t.sibling;else s&&eS(t)}function fS(e,t,n,i){var s=(n&335544064)===n;s&&t.alternate===null&&t.return!==null&&t.return.alternate!==null&&ju(t);var a=t.flags;switch(t.tag){case 0:case 11:case 15:Mi(e,t,n,i),a&2048&&Sc(9,t);break;case 1:Mi(e,t,n,i);break;case 3:Mi(e,t,n,i),s&&Dm&&(e=e.containerInfo,e=e.nodeType===9?e.body:e.nodeName==="HTML"?e.ownerDocument.body:e,e.style.viewTransitionName==="root"&&(e.style.viewTransitionName=""),e=e.ownerDocument.documentElement,e!==null&&e.style.viewTransitionName==="none"&&(e.style.viewTransitionName="")),a&2048&&(a=null,t.alternate!==null&&(a=t.alternate.memoizedState.cache),t=t.memoizedState.cache,t!==a&&(t.refCount++,a!=null&&yc(a)));break;case 12:if(a&2048){Mi(e,t,n,i),a=t.stateNode;try{var r=t.memoizedProps,o=r.id,l=r.onPostCommit;typeof l=="function"&&l(o,t.alternate===null?"mount":"update",a.passiveEffectDuration,-0)}catch(c){ye(t,t.return,c)}}else Mi(e,t,n,i);break;case 31:Mi(e,t,n,i);break;case 13:Mi(e,t,n,i);break;case 23:break;case 22:r=t.stateNode,o=t.alternate,t.memoizedState!==null?(s&&o!==null&&o.memoizedState===null&&ju(o),r._visibility&2?Mi(e,t,n,i):Kl(e,t)):(s&&o!==null&&o.memoizedState!==null&&ju(t),r._visibility&2?Mi(e,t,n,i):(r._visibility|=2,Jr(e,t,n,i,(t.subtreeFlags&10256)!==0||!1))),a&2048&&Bg(o,t);break;case 24:Mi(e,t,n,i),a&2048&&zg(t.alternate,t);break;case 30:s&&(a=t.alternate,a!==null&&(ds(a.child,!0),ds(t.child,!0))),Mi(e,t,n,i);break;default:Mi(e,t,n,i)}}function Jr(e,t,n,i,s){for(s=s&&((t.subtreeFlags&10256)!==0||!1),t=t.child;t!==null;){var a=e,r=t,o=n,l=i,c=r.flags;switch(r.tag){case 0:case 11:case 15:Jr(a,r,o,l,s),Sc(8,r);break;case 23:break;case 22:var f=r.stateNode;r.memoizedState!==null?f._visibility&2?Jr(a,r,o,l,s):Kl(a,r):(f._visibility|=2,Jr(a,r,o,l,s)),s&&c&2048&&Bg(r.alternate,r);break;case 24:Jr(a,r,o,l,s),s&&c&2048&&zg(r.alternate,r);break;default:Jr(a,r,o,l,s)}t=t.sibling}}function Kl(e,t){if(t.subtreeFlags&10256)for(t=t.child;t!==null;){var n=e,i=t,s=i.flags;switch(i.tag){case 22:Kl(n,i),s&2048&&Bg(i.alternate,i);break;case 24:Kl(n,i),s&2048&&zg(i.alternate,i);break;default:Kl(n,i)}t=t.sibling}}var ar=8192;function nr(e,t,n){if(e.subtreeFlags&ar)for(e=e.child;e!==null;)hS(e,t,n),e=e.sibling}function hS(e,t,n){switch(e.tag){case 26:nr(e,t,n),e.flags&ar&&(e.memoizedState!==null?n2(n,Gi,e.memoizedState,e.memoizedProps):(e=e.stateNode,(t&335544128)===t&&j_(n,e)));break;case 5:nr(e,t,n),e.flags&ar&&(e=e.stateNode,(t&335544128)===t&&j_(n,e));break;case 3:case 4:var i=Gi;Gi=uc(e.stateNode.containerInfo),nr(e,t,n),Gi=i;break;case 22:e.memoizedState===null&&(i=e.alternate,i!==null&&i.memoizedState!==null?(i=ar,ar=16777216,nr(e,t,n),ar=i):nr(e,t,n));break;case 30:if((e.flags&ar)!==0&&(i=e.memoizedProps.name,i!=null&&i!=="auto")){var s=e.stateNode;s.paired=null,oi===null&&(oi=new Map),oi.set(i,s)}nr(e,t,n);break;default:nr(e,t,n)}}function pS(e){var t=e.alternate;if(t!==null&&(e=t.child,e!==null)){t.child=null;do t=e.sibling,e.sibling=null,e=t;while(e!==null)}}function Dl(e){var t=e.deletions;if((e.flags&16)!==0){if(t!==null)for(var n=0;n<t.length;n++){var i=t[n];dn=i,gS(i,e)}pS(e)}if(e.subtreeFlags&10256)for(e=e.child;e!==null;)mS(e),e=e.sibling}function mS(e){switch(e.tag){case 0:case 11:case 15:Dl(e),e.flags&2048&&La(9,e,e.return);break;case 3:Dl(e);break;case 12:Dl(e);break;case 22:var t=e.stateNode;e.memoizedState!==null&&t._visibility&2&&(e.return===null||e.return.tag!==13)?(t._visibility&=-3,$u(e)):Dl(e);break;default:Dl(e)}}function $u(e){var t=e.deletions;if((e.flags&16)!==0){if(t!==null)for(var n=0;n<t.length;n++){var i=t[n];dn=i,gS(i,e)}pS(e)}for(e=e.child;e!==null;){switch(t=e,t.tag){case 0:case 11:case 15:La(8,t,t.return),$u(t);break;case 22:n=t.stateNode,n._visibility&2&&(n._visibility&=-3,$u(t));break;default:$u(t)}e=e.sibling}}function gS(e,t){for(;dn!==null;){var n=dn;switch(n.tag){case 0:case 11:case 15:La(8,n,t);break;case 23:case 22:if(n.memoizedState!==null&&n.memoizedState.cachePool!==null){var i=n.memoizedState.cachePool.pool;i!=null&&i.refCount++}break;case 24:yc(n.memoizedState.cache)}if(i=n.child,i!==null)i.return=n,dn=i;else t:for(n=e;dn!==null;){i=dn;var s=i.sibling,a=i.return;if(aS(i),i===n){dn=null;break t}if(s!==null){s.return=a,dn=s;break t}dn=a}}}var $T={getCacheForType:function(e){var t=yn(Qe),n=t.data.get(e);return n===void 0&&(n=e(),t.data.set(e,n)),n},cacheSignal:function(){return yn(Qe).controller.signal}},tA=typeof WeakMap=="function"?WeakMap:Map,he=0,Te=null,$t=null,ae=0,xe=0,si=null,ga=!1,Bo=!1,Hg=!1,Gs=0,Xe=0,Oa=0,fr=0,Ad=0,li=0,Eo=0,Jl=null,Zn=null,Um=!1,Kd=0,vS=0,Cd=1/0,Nd=null,Ea=null,ke=0,Vi=null,yr=null,us=0,Im=0,Pm=null,xS=null,xo=null,_o=null,yo=null,Ql=0,td=null;function fi(){return(he&2)!==0&&ae!==0?ae&-ae:zt.T!==null?kg():Sy()}function _S(){if(li===0)if((ae&536870912)===0||Kt){var e=Su;Su<<=1,(Su&3932160)===0&&(Su=262144),li=e}else li=536870912;return e=wn.current,e!==null&&(e.flags|=32),li}function To(e,t){if(t!=null){var n=e.stateNode,i=n.ref;i===null&&(i=n.ref=HS(Fs(e.memoizedProps,n))),_o===null&&(_o=[]),_o.push(t.bind(null,i))}}function Qn(e,t,n){(e===Te&&(xe===2||xe===9)||e.cancelPendingCommit!==null)&&(Ao(e,0),va(e,ae,li,!1)),vc(e,n),((he&2)===0||e!==Te)&&(e===Te&&((he&2)===0&&(fr|=n),Xe===4&&va(e,ae,li,!1)),hs(e))}function yS(e,t,n){if((he&6)!==0)throw Error(it(327));var i=!n&&(t&127)===0&&(t&e.expiredLanes)===0||gc(e,t),s=i?iA(e,t):Up(e,t,!0),a=i;do{if(s===0){Bo&&!i&&va(e,t,0,!1);break}else{if(n=e.current.alternate,a&&!eA(n)){s=Up(e,t,!1),a=!1;continue}if(s===2){if(a=t,e.errorRecoveryDisabledLanes&a)var r=0;else r=e.pendingLanes&-536870913,r=r!==0?r:r&536870912?536870912:0;if(r!==0){t=r;t:{var o=e;s=Jl;var l=o.current.memoizedState.isDehydrated;if(l&&(Ao(o,r).flags|=256),r=Up(o,r,!1),r!==2&&r!==6){if(Hg&&!l){o.errorRecoveryDisabledLanes|=a,fr|=a,s=4;break t}a=Zn,Zn=s,a!==null&&(Zn===null?Zn=a:Zn.push.apply(Zn,a))}s=r}if(a=!1,s!==2)continue}}if(s===1){Ao(e,0),va(e,t,0,!0);break}t:{switch(i=e,a=s,a){case 0:case 1:throw Error(it(345));case 4:if((t&4194048)!==t&&(t&62914560)!==t)break;case 6:va(i,t,li,!ga);break t;case 2:Zn=null;break;case 3:case 5:break;default:throw Error(it(329))}if((t&62914560)===t&&(s=Kd+300-ci(),10<s)){if(va(i,t,li,!ga),Id(i,0,!0)!==0)break t;us=t,i.timeoutHandle=Xg(A_.bind(null,i,n,Zn,Nd,Um,t,li,fr,Eo,ga,a,"Throttled",-0,0),s);break t}A_(i,n,Zn,Nd,Um,t,li,fr,Eo,ga,a,null,-0,0)}}break}while(!0);hs(e)}function A_(e,t,n,i,s,a,r,o,l,c,f,p,d,h){e.timeoutHandle=-1;var x=t.subtreeFlags,b=(a&335544064)===a;if(p=null,(b||x&8192||(x&16785408)===16785408)&&(p={stylesheets:null,count:0,imgCount:0,imgBytes:0,suspenseyImages:[],waitingForImages:!0,waitingForViewTransition:!1,unsuspend:rs},oi=null,hS(t,a,p),b&&(x=p,b=e.containerInfo,b=(b.nodeType===9?b:b.ownerDocument).__reactViewTransition,b!=null&&(x.count++,x.waitingForViewTransition=!0,x=dc.bind(x),b.finished.then(x,x))),x=(a&62914560)===a?Kd-ci():(a&4194048)===a?vS-ci():0,x=i2(p,x),x!==null)){us=a,e.cancelPendingCommit=x(N_.bind(null,e,t,a,n,i,s,r,o,l,c,f,p,null,d,h)),va(e,a,r,!c);return}N_(e,t,a,n,i,s,r,o,l,c,f,p)}function eA(e){for(var t=e;;){var n=t.tag;if((n===0||n===11||n===15)&&t.flags&16384&&(n=t.updateQueue,n!==null&&(n=n.stores,n!==null)))for(var i=0;i<n.length;i++){var s=n[i],a=s.getSnapshot;s=s.value;try{if(!hi(a(),s))return!1}catch{return!1}}if(n=t.child,t.subtreeFlags&16384&&n!==null)n.return=t,t=n;else{if(t===e)break;for(;t.sibling===null;){if(t.return===null||t.return===e)return!0;t=t.return}t.sibling.return=t.return,t=t.sibling}}return!0}function va(e,t,n,i){t=vy(e,t),t&=~Ad,t&=~fr,e.suspendedLanes|=t,e.pingedLanes&=~t,i&&(e.warmLanes|=t),i=e.expirationTimes;for(var s=t;0<s;){var a=31-di(s),r=1<<a;i[a]=-1,s&=~r}n!==0&&_y(e,n,t)}function Jd(){return(he&6)===0?(Mc(0,!1),!1):!0}function Gg(){if($t!==null){if(xe===0)var e=$t.return;else e=$t,Os=Er=null,wg(e),mo=null,sc=0,e=$t;for(;e!==null;)Zb(e.alternate,e),e=e.return;$t=null}}function Ao(e,t){var n=e.timeoutHandle;return n!==-1&&(e.timeoutHandle=-1,MA(n)),n=e.cancelPendingCommit,n!==null&&(e.cancelPendingCommit=null,n()),us=0,Gg(),Te=e,$t=n=Us(e.current,null),ae=t,xe=0,si=null,ga=!1,Bo=gc(e,t),Hg=!1,Eo=li=Ad=fr=Oa=Xe=0,Zn=Jl=null,Um=!1,Gs=vy(e,t),Hd(),n}function bS(e,t){Yt=null,zt.H=bd,t===Po||t===Vd?(t=t_(),xe=3):t===gg?(t=t_(),xe=4):xe=t===Lg?8:t!==null&&typeof t=="object"&&typeof t.then=="function"?6:1,si=t,$t===null&&(Xe=1,Sd(e,Ci(t,e.current)))}function SS(){var e=wn.current;return e===null?!0:(ae&4194048)===ae?Dn===null:(ae&62914560)===ae||(ae&536870912)!==0?e===Dn:!1}function MS(){var e=zt.H;return zt.H=bd,e===null?bd:e}function wS(){var e=zt.A;return zt.A=$T,e}function Rd(){Xe=4,ga||(ae&4194048)!==ae&&wn.current!==null||(Bo=!0),(Oa&134217727)===0&&(fr&134217727)===0||Te===null||va(Te,ae,li,!1)}function Up(e,t,n){var i=he;he|=2;var s=MS(),a=wS();(Te!==e||ae!==t)&&(Nd=null,Ao(e,t)),t=!1;var r=Xe;t:do try{if(xe!==0&&$t!==null){var o=$t,l=si;switch(xe){case 8:Gg(),r=6;break t;case 3:case 2:case 9:case 6:wn.current===null&&(t=!0);var c=xe;if(xe=0,si=null,co(e,o,l,c),n&&Bo){r=0;break t}break;default:c=xe,xe=0,si=null,co(e,o,l,c)}}nA(),r=Xe;break}catch(f){bS(e,f)}while(!0);return t&&e.shellSuspendCounter++,Os=Er=null,he=i,zt.H=s,zt.A=a,$t===null&&(Te=null,ae=0,Hd()),r}function nA(){for(;$t!==null;)ES($t)}function iA(e,t){var n=he;he|=2;var i=MS(),s=wS();Te!==e||ae!==t?(Nd=null,Cd=ci()+500,Ao(e,t)):Bo=gc(e,t);t:do try{if(xe!==0&&$t!==null){t=$t;var a=si;e:switch(xe){case 1:xe=0,si=null,co(e,t,a,1);break;case 2:case 9:if($x(a)){xe=0,si=null,C_(t);break}t=function(){xe!==2&&xe!==9||Te!==e||(xe=7),hs(e)},a.then(t,t);break t;case 3:xe=7;break t;case 4:xe=5;break t;case 7:$x(a)?(xe=0,si=null,C_(t)):(xe=0,si=null,co(e,t,a,7));break;case 5:var r=null;switch($t.tag){case 26:r=$t.memoizedState;case 5:case 27:var o=$t;if(r?JS(r):o.stateNode.complete){xe=0,si=null;var l=o.sibling;if(l!==null)$t=l;else{var c=o.return;c!==null?($t=c,Qd(c)):$t=null}break e}}xe=0,si=null,co(e,t,a,5);break;case 6:xe=0,si=null,co(e,t,a,6);break;case 8:Gg(),Xe=6;break t;default:throw Error(it(462))}}sA();break}catch(f){bS(e,f)}while(!0);return Os=Er=null,zt.H=i,zt.A=s,he=n,$t!==null?0:(Te=null,ae=0,Hd(),Xe)}function sA(){for(;$t!==null&&!bE();)ES($t)}function ES(e){var t=Yb(e.alternate,e,Gs);e.memoizedProps=e.pendingProps,t===null?Qd(e):$t=t}function C_(e){var t=e,n=t.alternate;switch(t.tag){case 15:case 0:t=g_(n,t,t.pendingProps,t.type,void 0,ae);break;case 11:t=g_(n,t,t.pendingProps,t.type.render,t.ref,ae);break;case 5:wg(t);var i=t;i===hn&&(Kt?(pd(i),i.tag===5&&i.stateNode!=null&&(Le=i.stateNode)):(pd(i),Kt=!0));default:Zb(n,t),t=$t=Ky(t,Gs),t=Yb(n,t,Gs)}e.memoizedProps=e.pendingProps,t===null?Qd(e):$t=t}function co(e,t,n,i){Os=Er=null,wg(t),mo=null,sc=0;var s=t.return;try{if(WT(e,s,t,n,ae)){Xe=1,Sd(e,Ci(n,e.current)),$t=null;return}}catch(a){if(s!==null)throw $t=s,a;Xe=1,Sd(e,Ci(n,e.current)),$t=null;return}t.flags&32768?(Kt||i===1?e=!0:Bo||(ae&536870912)!==0?e=!1:(ga=e=!0,(i===2||i===9||i===3||i===6)&&(i=wn.current,i!==null&&i.tag===13&&(i.flags|=16384))),TS(t,e)):Qd(t)}function Qd(e){var t=e;do{if((t.flags&32768)!==0){TS(t,ga);return}e=t.return;var n=KT(t.alternate,t,Gs);if(n!==null){$t=n;return}if(t=t.sibling,t!==null){$t=t;return}$t=t=e}while(t!==null);Xe===0&&(Xe=5)}function TS(e,t){do{var n=JT(e.alternate,e);if(n!==null){n.flags&=32767,$t=n;return}if(n=e.return,n!==null&&(n.flags|=32768,n.subtreeFlags=0,n.deletions=null),!t&&(e=e.sibling,e!==null)){$t=e;return}$t=e=n}while(e!==null);Xe=6,$t=null}function N_(e,t,n,i,s,a,r,o,l,c,f,p){e.cancelPendingCommit=null;do jd();while(ke!==0);if((he&6)!==0)throw Error(it(327));if(t!==null){if(t===e.current)throw Error(it(177));e===Te&&($t=Te=null,ae=0),yr=t,Vi=e,us=n,Pm=s,xS=i,aA(e,t,n,r,o,l,p)}}function aA(e,t,n,i,s,a,r){var o=t.lanes|t.childLanes;if(Im=o,o|=ug,DE(e,n,o,i,s,a),_o=null,(n&335544064)===n?(yo=OT(e),i=10262):(yo=null,i=10256),(t.subtreeFlags&i)!==0||(t.flags&i)!==0?(e.callbackNode=null,e.callbackPriority=0,dA(cd,function(){return Hm(),null})):(e.callbackNode=null,e.callbackPriority=0),Ed=!1,i=(t.flags&13878)!==0,(t.subtreeFlags&13878)!==0||i){i=zt.T,zt.T=null,s=pe.p,pe.p=2,a=he,he|=4;try{QT(e,t,n)}finally{he=a,pe.p=s,zt.T=i}}ke=1,Ed?xo=NA(r,e.containerInfo,yo,Fm,Bm,oA,zm,Hm,rA,null,null):(Fm(),Bm(),zm())}function rA(e){if(ke!==0){var t=Vi.onRecoverableError;t(e,{componentStack:null})}}function oA(){ke===3&&(ke=0,dS(yr,Vi),ke=4)}function Fm(){if(ke===1){ke=0;var e=Vi,t=yr,n=us,i=(t.flags&13878)!==0;if((t.subtreeFlags&13878)!==0||i){i=zt.T,zt.T=null;var s=pe.p;pe.p=2;var a=he;he|=4;try{Bl=Td=!1,cS(t,e,n),n=Xm;var r=Gy(e.containerInfo),o=n.focusedElem,l=n.selectionRange;if(r!==o&&o&&o.ownerDocument&&Hy(o.ownerDocument.documentElement,o)){if(l!==null&&cg(o)){var c=l.start,f=l.end;if(f===void 0&&(f=c),"selectionStart"in o)o.selectionStart=c,o.selectionEnd=Math.min(f,o.value.length);else{var p=o.ownerDocument||document,d=p&&p.defaultView||window;if(d.getSelection){var h=d.getSelection(),x=o.textContent.length,b=Math.min(l.start,x),g=l.end===void 0?b:Math.min(l.end,x);!h.extend&&b>g&&(r=g,g=b,b=r);var u=Wx(o,b),m=Wx(o,g);if(u&&m&&(h.rangeCount!==1||h.anchorNode!==u.node||h.anchorOffset!==u.offset||h.focusNode!==m.node||h.focusOffset!==m.offset)){var _=p.createRange();_.setStart(u.node,u.offset),h.removeAllRanges(),b>g?(h.addRange(_),h.extend(m.node,m.offset)):(_.setEnd(m.node,m.offset),h.addRange(_))}}}}for(p=[],h=o;h=h.parentNode;)h.nodeType===1&&p.push({element:h,left:h.scrollLeft,top:h.scrollTop});for(typeof o.focus=="function"&&o.focus(),o=0;o<p.length;o++){var y=p[o];y.element.scrollLeft=y.left,y.element.scrollTop=y.top}}Lo=!!Vm,Xm=Vm=null}finally{he=a,pe.p=s,zt.T=i}}e.current=t,ke=2}}function Bm(){if(ke===2){ke=0;var e=Vi,t=yr,n=(t.flags&8772)!==0;if((t.subtreeFlags&8772)!==0||n){n=zt.T,zt.T=null;var i=pe.p;pe.p=2;var s=he;he|=4;try{iS(e,t.alternate,t)}finally{he=s,pe.p=i,zt.T=n}}ke=3}}function zm(){if(ke===4||ke===3){ke=0;var e=xo;xo=null,SE();var t=Vi,n=yr,i=us,s=xS,a=(i&335544064)===i?10262:10256;if((n.subtreeFlags&a)!==0||(n.flags&a)!==0?ke=5:(ke=0,yr=Vi=null,AS(t,t.pendingLanes)),a=t.pendingLanes,a===0&&(Ea=null),ig(i),n=n.stateNode,ui&&typeof ui.onCommitFiberRoot=="function")try{ui.onCommitFiberRoot(mc,n,void 0,(n.current.flags&128)===128)}catch{}if(s!==null){n=zt.T,a=pe.p,pe.p=2,zt.T=null;try{for(var r=t.onRecoverableError,o=0;o<s.length;o++){var l=s[o];r(l.value,{componentStack:l.stack})}}finally{zt.T=n,pe.p=a}}if(s=_o,r=yo,yo=null,s!==null&&(_o=null,r===null&&(r=[]),e!==null))for(l=0;l<s.length;l++)n=(0,s[l])(r),n!==void 0&&e.finished.finally(n);(us&3)!==0&&jd(),hs(t),a=t.pendingLanes,(i&261930)!==0&&(a&42)!==0?t===td?Ql++:(Ql=0,td=t):(Ql=0,td=null),Mc(0,!1)}}function AS(e,t){(e.pooledCacheLanes&=t)===0&&(t=e.pooledCache,t!=null&&(e.pooledCache=null,yc(t)))}function jd(){return xo!==null&&(xo.skipTransition(),xo=null),Fm(),Bm(),zm(),Hm()}function Hm(){if(ke!==5)return!1;var e=Vi,t=Im;Im=0;var n=ig(us),i=zt.T,s=pe.p;try{pe.p=32>n?32:n,zt.T=null,n=Pm,Pm=null;var a=Vi,r=us;if(ke=0,yr=Vi=null,us=0,(he&6)!==0)throw Error(it(331));var o=he;if(he|=4,mS(a.current),fS(a,a.current,r,n),he=o,Mc(0,!1),ui&&typeof ui.onPostCommitFiberRoot=="function")try{ui.onPostCommitFiberRoot(mc,a)}catch{}return!0}finally{pe.p=s,zt.T=i,AS(e,t)}}function R_(e,t,n){t=Ci(n,t),t=_m(e.stateNode,t,2),e=Sa(e,t,2),e!==null&&(vc(e,2),hs(e))}function ye(e,t,n){if(e.tag===3)R_(e,e,n);else for(;t!==null;){if(t.tag===3){R_(t,e,n);break}else if(t.tag===1){var i=t.stateNode;if(typeof t.type.getDerivedStateFromError=="function"||typeof i.componentDidCatch=="function"&&(Ea===null||!Ea.has(i))){e=Ci(n,e),n=kb(2),i=Sa(t,n,2),i!==null&&(Vb(n,i,t,e),vc(i,2),hs(i));break}}t=t.return}}function Ip(e,t,n){var i=e.pingCache;if(i===null){i=e.pingCache=new tA;var s=new Set;i.set(t,s)}else s=i.get(t),s===void 0&&(s=new Set,i.set(t,s));s.has(n)||(Hg=!0,s.add(n),e=lA.bind(null,e,t,n),t.then(e,e))}function lA(e,t,n){var i=e.pingCache;i!==null&&i.delete(t),e.pingedLanes|=e.suspendedLanes&n,e.warmLanes&=~n,Te===e&&(ae&n)===n&&((Xe===4||Xe===3&&(ae&62914560)===ae&&300>ci()-Kd)&&(he&2)===0?Ao(e,0):Ad|=n,Eo===ae&&(Eo=0)),hs(e)}function CS(e,t){t===0&&(t=xy()),e=wr(e,t),e!==null&&(vc(e,t),hs(e))}function cA(e){var t=e.memoizedState,n=0;t!==null&&(n=t.retryLane),CS(e,n)}function uA(e,t){var n=0;switch(e.tag){case 31:case 13:var i=e.stateNode,s=e.memoizedState;s!==null&&(n=s.retryLane);break;case 19:i=e.stateNode;break;case 22:i=e.stateNode._retryCache;break;default:throw Error(it(314))}i!==null&&i.delete(t),CS(e,n)}function dA(e,t){return eg(e,t)}var Co=null,Qr=null,Gm=!1,Dd=!1,Pp=!1,xa=0;function hs(e){e!==Qr&&e.next===null&&(Qr===null?Co=Qr=e:Qr=Qr.next=e),Dd=!0,Gm||(Gm=!0,hA())}function Mc(e,t){if(!Pp&&Dd){Pp=!0;do for(var n=!1,i=Co;i!==null;){if(!t)if(e!==0){var s=i.pendingLanes;if(s===0)var a=0;else{var r=i.suspendedLanes,o=i.pingedLanes;a=(1<<31-di(42|e)+1)-1,a&=s&~(r&~o),a=a&201326741?a&201326741|1:a?a|2:0}a!==0&&(n=!0,D_(i,a))}else a=ae,a=Id(i,i===Te?a:0,i.cancelPendingCommit!==null||i.timeoutHandle!==-1),(a&3)===0||gc(i,a)||(n=!0,D_(i,a));i=i.next}while(n);Pp=!1}}function fA(){NS()}function NS(){Dd=Gm=!1;var e=0;xa!==0&&SA()&&(e=xa);for(var t=ci(),n=null,i=Co;i!==null;){var s=i.next,a=RS(i,t);a===0?(i.next=null,n===null?Co=s:n.next=s,s===null&&(Qr=n)):(n=i,(e!==0||(a&3)!==0)&&(Dd=!0)),i=s}ke!==0&&ke!==5||Mc(e,!1),xa!==0&&(xa=0)}function RS(e,t){for(var n=e.suspendedLanes,i=e.pingedLanes,s=e.expirationTimes,a=e.pendingLanes&-62914561;0<a;){var r=31-di(a),o=1<<r,l=s[r];l===-1?((o&n)===0||(o&i)!==0)&&(s[r]=RE(o,t)):l<=t&&(e.expiredLanes|=o),a&=~o}if(t=Te,n=ae,n=Id(e,e===t?n:0,e.cancelPendingCommit!==null||e.timeoutHandle!==-1),i=e.callbackNode,n===0||e===t&&(xe===2||xe===9)||e.cancelPendingCommit!==null)return i!==null&&i!==null&&pp(i),e.callbackNode=null,e.callbackPriority=0;if((n&3)===0||gc(e,n)){if(t=n&-n,t===e.callbackPriority)return t;switch(i!==null&&pp(i),ig(n)){case 2:case 8:n=my;break;case 32:n=cd;break;case 268435456:n=gy;break;default:n=cd}return i=DS.bind(null,e),n=eg(n,i),e.callbackPriority=t,e.callbackNode=n,t}return i!==null&&i!==null&&pp(i),e.callbackPriority=2,e.callbackNode=null,2}function DS(e,t){if(ke!==0&&ke!==5)return e.callbackNode=null,e.callbackPriority=0,null;var n=e.callbackNode;if(jd()&&e.callbackNode!==n)return null;var i=ae;return i=Id(e,e===Te?i:0,e.cancelPendingCommit!==null||e.timeoutHandle!==-1),i===0?null:(yS(e,i,t),RS(e,ci()),e.callbackNode!=null&&e.callbackNode===n?DS.bind(null,e):null)}function D_(e,t){if(jd())return null;yS(e,t,!0)}function hA(){wA(function(){(he&6)!==0?eg(py,fA):NS()})}function kg(){if(xa===0){var e=gr;e===0&&(e=bu,bu<<=1,(bu&261888)===0&&(bu=256)),xa=e}return xa}function L_(e){return e==null||typeof e=="symbol"||typeof e=="boolean"?null:typeof e=="function"?e:ku(e)}function pA(e,t,n,i,s){if(t==="submit"&&n&&n.stateNode===s){var a=L_((s[$n]||null).action),r=i.submitter;r&&(t=(t=r[$n]||null)?L_(t.formAction):r.getAttribute("formAction"),t!==null&&(a=t,r=null));var o=new Fd("action","action",null,i,s);e.push({event:o,listeners:[{instance:null,listener:function(){if(i.defaultPrevented){if(xa!==0){var l=new FormData(s,r);vm(n,{pending:!0,data:l,method:s.method,action:a},null,l)}}else typeof a=="function"&&(o.preventDefault(),l=new FormData(s,r),vm(n,{pending:!0,data:l,method:s.method,action:a},a,l))},currentTarget:s}]})}}for(Pu=0;Pu<rm.length;Pu++)Fu=rm[Pu],O_=Fu.toLowerCase(),U_=Fu[0].toUpperCase()+Fu.slice(1),Xi(O_,"on"+U_);var Fu,O_,U_,Pu;Xi(Vy,"onAnimationEnd");Xi(Xy,"onAnimationIteration");Xi(Wy,"onAnimationStart");Xi("dblclick","onDoubleClick");Xi("focusin","onFocus");Xi("focusout","onBlur");Xi(ET,"onTransitionRun");Xi(TT,"onTransitionStart");Xi(AT,"onTransitionCancel");Xi(qy,"onTransitionEnd");So("onMouseEnter",["mouseout","mouseover"]);So("onMouseLeave",["mouseout","mouseover"]);So("onPointerEnter",["pointerout","pointerover"]);So("onPointerLeave",["pointerout","pointerover"]);Sr("onChange","change click focusin focusout input keydown keyup selectionchange".split(" "));Sr("onSelect","focusout contextmenu dragend focusin keydown keyup mousedown mouseup selectionchange".split(" "));Sr("onBeforeInput",["compositionend","keypress","textInput","paste"]);Sr("onCompositionEnd","compositionend focusout keydown keypress keyup mousedown".split(" "));Sr("onCompositionStart","compositionstart focusout keydown keypress keyup mousedown".split(" "));Sr("onCompositionUpdate","compositionupdate focusout keydown keypress keyup mousedown".split(" "));var oc="abort canplay canplaythrough durationchange emptied encrypted ended error loadeddata loadedmetadata loadstart pause play playing progress ratechange resize seeked seeking stalled suspend timeupdate volumechange waiting".split(" "),mA=new Set("beforetoggle cancel close invalid load scroll scrollend toggle".split(" ").concat(oc));function LS(e,t){t=(t&4)!==0;for(var n=0;n<e.length;n++){var i=e[n],s=i.event;i=i.listeners;t:{var a=void 0;if(t)for(var r=i.length-1;0<=r;r--){var o=i[r],l=o.instance,c=o.currentTarget;if(o=o.listener,l!==a&&s.isPropagationStopped())break t;a=o,s.currentTarget=c;try{a(s)}catch(f){dd(f)}s.currentTarget=null,a=l}else for(r=0;r<i.length;r++){if(o=i[r],l=o.instance,c=o.currentTarget,o=o.listener,l!==a&&s.isPropagationStopped())break t;a=o,s.currentTarget=c;try{a(s)}catch(f){dd(f)}s.currentTarget=null,a=l}}}}function jt(e,t){var n=t[Cx];n===void 0&&(n=t[Cx]=new Set);var i=e+"__bubble";n.has(i)||(OS(t,e,2,!1),n.add(i))}function Fp(e,t,n){var i=0;t&&(i|=4),OS(n,e,i,t)}var Bu="_reactListening"+Math.random().toString(36).slice(2);function Vg(e){if(!e[Bu]){e[Bu]=!0,wy.forEach(function(n){n!=="selectionchange"&&(mA.has(n)||Fp(n,!1,e),Fp(n,!0,e))});var t=e.nodeType===9?e:e.ownerDocument;t===null||t[Bu]||(t[Bu]=!0,Fp("selectionchange",!1,t))}}function OS(e,t,n,i){switch(i1(t)){case 2:var s=o2;break;case 8:s=l2;break;default:s=Jg}n=s.bind(null,t,n,e),s=void 0,!nm||t!=="touchstart"&&t!=="touchmove"&&t!=="wheel"||(s=!0),i?s!==void 0?e.addEventListener(t,n,{capture:!0,passive:s}):e.addEventListener(t,n,!0):s!==void 0?e.addEventListener(t,n,{passive:s}):e.addEventListener(t,n,!1)}function Bp(e,t,n,i,s){var a=i;if((t&1)===0&&(t&2)===0&&i!==null)t:for(;;){if(i===null)return;var r=i.tag;if(r===3||r===4){var o=i.stateNode.containerInfo;if(o===s)break;if(r===4)for(r=i.return;r!==null;){var l=r.tag;if((l===3||l===4)&&r.stateNode.containerInfo===s)return;r=r.return}for(;o!==null;){if(r=rr(o),r===null)return;if(l=r.tag,l===5||l===6||l===26||l===27){i=a=r;continue t}o=o.parentNode}}i=i.return}Ly(function(){var c=a,f=ag(n),p=[];t:{var d=Yy.get(e);if(d!==void 0){var h=Fd,x=e;switch(e){case"keypress":if(Xu(n)===0)break t;case"keydown":case"keyup":h=eT;break;case"focusin":x="focus",h=yp;break;case"focusout":x="blur",h=yp;break;case"beforeblur":case"afterblur":h=yp;break;case"click":if(n.button===2)break t;case"auxclick":case"dblclick":case"mousedown":case"mousemove":case"mouseup":case"mouseout":case"mouseover":case"contextmenu":h=Px;break;case"drag":case"dragend":case"dragenter":case"dragexit":case"dragleave":case"dragover":case"dragstart":case"drop":h=VE;break;case"touchcancel":case"touchend":case"touchmove":case"touchstart":h=rT;break;case Vy:case Xy:case Wy:h=qE;break;case qy:h=lT;break;case"scroll":case"scrollend":h=GE;break;case"wheel":h=uT;break;case"copy":case"cut":case"paste":h=ZE;break;case"gotpointercapture":case"lostpointercapture":case"pointercancel":case"pointerdown":case"pointermove":case"pointerout":case"pointerover":case"pointerup":h=Bx;break;case"submit":h=sT;break;case"toggle":case"beforetoggle":h=fT}var b=(t&4)!==0,g=!b&&(e==="scroll"||e==="scrollend"),u=b?d!==null?d+"Capture":null:d;b=[];for(var m=c,_;m!==null;){var y=m;if(_=y.stateNode,y=y.tag,y!==5&&y!==26&&y!==27||_===null||u===null||(y=$l(m,u),y!=null&&b.push(lc(m,y,_))),g)break;m=m.return}0<b.length&&(d=new h(d,x,null,n,f),p.push({event:d,listeners:b}))}}if((t&7)===0){t:{if(h=e==="mouseover"||e==="pointerover",d=e==="mouseout"||e==="pointerout",h&&n!==em&&(x=n.relatedTarget||n.fromElement)&&(rr(x)||x[Uo]))break t;(d||h)&&(x=f.window===f?f:(h=f.ownerDocument)?h.defaultView||h.parentWindow:window,d?(h=n.relatedTarget||n.toElement,d=c,h=h?rr(h):null,h!==null&&(g=pc(h),b=h.tag,h!==g||b!==5&&b!==27&&b!==6)&&(h=null)):(d=null,h=c),d!==h&&(b=Px,y="onMouseLeave",u="onMouseEnter",m="mouse",(e==="pointerout"||e==="pointerover")&&(b=Bx,y="onPointerLeave",u="onPointerEnter",m="pointer"),g=d==null?x:Pl(d),_=h==null?x:Pl(h),x=new b(y,m+"leave",d,n,f),x.target=g,x.relatedTarget=_,y=null,rr(f)===c&&(b=new b(u,m+"enter",h,n,f),b.target=_,b.relatedTarget=g,y=b),g=y,b=d&&h?Vp(d,h,gA):null,d!==null&&I_(p,x,d,b,!1),h!==null&&g!==null&&I_(p,g,h,b,!0)))}t:{if(d=c?Pl(c):window,h=d.nodeName&&d.nodeName.toLowerCase(),h==="select"||h==="input"&&d.type==="file")var E=kx;else if(Gx(d))if(By)E=ST;else{E=yT;var A=_T}else h=d.nodeName,!h||h.toLowerCase()!=="input"||d.type!=="checkbox"&&d.type!=="radio"?c&&sg(c.elementType)&&(E=kx):E=bT;if(E&&(E=E(e,c))){Fy(p,E,n,f);break t}A&&A(e,d,c)}switch(A=c?Pl(c):window,e){case"focusin":(Gx(A)||A.contentEditable==="true")&&(io=A,sm=c,Gl=null);break;case"focusout":Gl=sm=io=null;break;case"mousedown":am=!0;break;case"contextmenu":case"mouseup":case"dragend":am=!1,qx(p,n,f);break;case"selectionchange":if(wT)break;case"keydown":case"keyup":qx(p,n,f)}var v;if(lg)t:{switch(e){case"compositionstart":var S="onCompositionStart";break t;case"compositionend":S="onCompositionEnd";break t;case"compositionupdate":S="onCompositionUpdate";break t}S=void 0}else no?Iy(e,n)&&(S="onCompositionEnd"):e==="keydown"&&n.keyCode===229&&(S="onCompositionStart");S&&(Uy&&n.locale!=="ko"&&(no||S!=="onCompositionStart"?S==="onCompositionEnd"&&no&&(v=Oy()):(pa=f,rg="value"in pa?pa.value:pa.textContent,no=!0)),A=Ld(c,S),0<A.length&&(S=new Fx(S,e,null,n,f),p.push({event:S,listeners:A}),v?S.data=v:(v=Py(n),v!==null&&(S.data=v)))),(v=pT?mT(e,n):gT(e,n))&&(S=Ld(c,"onBeforeInput"),0<S.length&&(A=new Fx("onBeforeInput","beforeinput",null,n,f),p.push({event:A,listeners:S}),A.data=v)),pA(p,e,c,n,f)}LS(p,t)})}function lc(e,t,n){return{instance:e,listener:t,currentTarget:n}}function Ld(e,t){for(var n=t+"Capture",i=[];e!==null;){var s=e,a=s.stateNode;if(s=s.tag,s!==5&&s!==26&&s!==27||a===null||(s=$l(e,n),s!=null&&i.unshift(lc(e,s,a)),s=$l(e,t),s!=null&&i.push(lc(e,s,a))),e.tag===3)return i;e=e.return}return[]}function gA(e){if(e===null)return null;do e=e.return;while(e&&e.tag!==5&&e.tag!==27);return e||null}function I_(e,t,n,i,s){for(var a=t._reactName,r=[];n!==null&&n!==i;){var o=n,l=o.alternate,c=o.stateNode;if(o=o.tag,l!==null&&l===i)break;o!==5&&o!==26&&o!==27||c===null||(l=c,s?(c=$l(n,a),c!=null&&r.unshift(lc(n,c,l))):s||(c=$l(n,a),c!=null&&r.push(lc(n,c,l)))),n=n.return}r.length!==0&&e.push({event:t,listeners:r})}var vA=/\r\n?/g,xA=/\u0000|\uFFFD/g;function P_(e){return(typeof e=="string"?e:""+e).replace(vA,`
`).replace(xA,"")}function US(e,t){return t=P_(t),P_(e)===t}function _e(e,t,n,i,s,a){switch(n){case"children":if(typeof i=="string")t==="body"||t==="textarea"&&i===""||Mo(e,i);else if(typeof i=="number"||typeof i=="bigint")t!=="body"&&Mo(e,""+i);else return;break;case"className":wu(e,"class",i);break;case"tabIndex":wu(e,"tabindex",i);break;case"dir":case"role":case"viewBox":case"width":case"height":wu(e,n,i);break;case"style":Dy(e,i,a);return;case"data":if(t!=="object"){wu(e,"data",i);break}case"src":case"href":if(i===""&&(t!=="a"||n!=="href")){e.removeAttribute(n);break}if(i==null||typeof i=="function"||typeof i=="symbol"||typeof i=="boolean"){e.removeAttribute(n);break}i=ku(i),e.setAttribute(n,i);break;case"action":case"formAction":if(typeof i=="function"){e.setAttribute(n,"javascript:throw new Error('A React form was unexpectedly submitted. If you called form.submit() manually, consider using form.requestSubmit() instead. If you\\'re trying to use event.stopPropagation() in a submit event handler, consider also calling event.preventDefault().')");break}else typeof a=="function"&&(n==="formAction"?(t!=="input"&&_e(e,t,"name",s.name,s,null),_e(e,t,"formEncType",s.formEncType,s,null),_e(e,t,"formMethod",s.formMethod,s,null),_e(e,t,"formTarget",s.formTarget,s,null)):(_e(e,t,"encType",s.encType,s,null),_e(e,t,"method",s.method,s,null),_e(e,t,"target",s.target,s,null)));if(i==null||typeof i=="symbol"||typeof i=="boolean"){e.removeAttribute(n);break}i=ku(i),e.setAttribute(n,i);break;case"onClick":i!=null&&(e.onclick=rs);return;case"onScroll":i!=null&&jt("scroll",e);return;case"onScrollEnd":i!=null&&jt("scrollend",e);return;case"dangerouslySetInnerHTML":if(i!=null){if(typeof i!="object"||!("__html"in i))throw Error(it(61));if(n=i.__html,n!=null){if(s.children!=null)throw Error(it(60));(a!=null?a.__html:void 0)!==n&&(e.innerHTML=n)}}break;case"multiple":e.multiple=i&&typeof i!="function"&&typeof i!="symbol";break;case"muted":e.muted=i&&typeof i!="function"&&typeof i!="symbol";break;case"suppressContentEditableWarning":case"suppressHydrationWarning":case"defaultValue":case"defaultChecked":case"innerHTML":case"ref":break;case"autoFocus":break;case"xlinkHref":if(i==null||typeof i=="function"||typeof i=="boolean"||typeof i=="symbol"){e.removeAttribute("xlink:href");break}n=ku(i),e.setAttributeNS("http://www.w3.org/1999/xlink","xlink:href",n);break;case"contentEditable":case"spellCheck":case"draggable":case"value":case"autoReverse":case"externalResourcesRequired":case"focusable":case"preserveAlpha":i!=null&&typeof i!="function"&&typeof i!="symbol"?e.setAttribute(n,i):e.removeAttribute(n);break;case"inert":case"allowFullScreen":case"async":case"autoPlay":case"controls":case"credentialless":case"default":case"defer":case"disabled":case"disablePictureInPicture":case"disableRemotePlayback":case"formNoValidate":case"hidden":case"loop":case"noModule":case"noValidate":case"open":case"playsInline":case"readOnly":case"required":case"reversed":case"scoped":case"seamless":case"itemScope":i&&typeof i!="function"&&typeof i!="symbol"?e.setAttribute(n,""):e.removeAttribute(n);break;case"capture":case"download":i===!0?e.setAttribute(n,""):i!==!1&&i!=null&&typeof i!="function"&&typeof i!="symbol"?e.setAttribute(n,i):e.removeAttribute(n);break;case"cols":case"rows":case"size":case"span":i!=null&&typeof i!="function"&&typeof i!="symbol"&&!isNaN(i)&&1<=i?e.setAttribute(n,i):e.removeAttribute(n);break;case"rowSpan":case"start":i==null||typeof i=="function"||typeof i=="symbol"||isNaN(i)?e.removeAttribute(n):e.setAttribute(n,i);break;case"popover":jt("beforetoggle",e),jt("toggle",e),Gu(e,"popover",i);break;case"xlinkActuate":Rs(e,"http://www.w3.org/1999/xlink","xlink:actuate",i);break;case"xlinkArcrole":Rs(e,"http://www.w3.org/1999/xlink","xlink:arcrole",i);break;case"xlinkRole":Rs(e,"http://www.w3.org/1999/xlink","xlink:role",i);break;case"xlinkShow":Rs(e,"http://www.w3.org/1999/xlink","xlink:show",i);break;case"xlinkTitle":Rs(e,"http://www.w3.org/1999/xlink","xlink:title",i);break;case"xlinkType":Rs(e,"http://www.w3.org/1999/xlink","xlink:type",i);break;case"xmlBase":Rs(e,"http://www.w3.org/XML/1998/namespace","xml:base",i);break;case"xmlLang":Rs(e,"http://www.w3.org/XML/1998/namespace","xml:lang",i);break;case"xmlSpace":Rs(e,"http://www.w3.org/XML/1998/namespace","xml:space",i);break;case"is":Gu(e,"is",i);break;case"innerText":case"textContent":return;default:if(!(2<n.length)||n[0]!=="o"&&n[0]!=="O"||n[1]!=="n"&&n[1]!=="N")n=zE.get(n)||n,Gu(e,n,i);else return}de=!0}function km(e,t,n,i,s,a){switch(n){case"style":Dy(e,i,a);return;case"dangerouslySetInnerHTML":if(i!=null){if(typeof i!="object"||!("__html"in i))throw Error(it(61));if(n=i.__html,n!=null){if(s.children!=null)throw Error(it(60));(a!=null?a.__html:void 0)!==n&&(e.innerHTML=n)}}break;case"children":if(typeof i=="string")Mo(e,i);else if(typeof i=="number"||typeof i=="bigint")Mo(e,""+i);else return;break;case"onScroll":i!=null&&jt("scroll",e);return;case"onScrollEnd":i!=null&&jt("scrollend",e);return;case"onClick":i!=null&&(e.onclick=rs);return;case"suppressContentEditableWarning":case"suppressHydrationWarning":case"innerHTML":case"ref":return;case"innerText":case"textContent":return;default:if(!Ey.hasOwnProperty(n))t:{if(n[0]==="o"&&n[1]==="n"&&(s=n.endsWith("Capture"),a=n.slice(2,s?n.length-7:void 0),t=e[$n]||null,t=t!=null?t[n]:null,typeof t=="function"&&e.removeEventListener(a,t,s),typeof i=="function")){typeof t!="function"&&t!==null&&(n in e?e[n]=null:e.hasAttribute(n)&&e.removeAttribute(n)),e.addEventListener(a,i,s);break t}de=!0,n in e?e[n]=i:i===!0?e.setAttribute(n,""):Gu(e,n,i)}return}de=!0}function Mn(e,t,n){switch(t){case"div":case"span":case"svg":case"path":case"a":case"g":case"p":case"li":break;case"img":jt("error",e),jt("load",e);var i=!1,s=!1,a;for(a in n)if(n.hasOwnProperty(a)){var r=n[a];if(r!=null)switch(a){case"src":i=!0;break;case"srcSet":s=!0;break;case"children":case"dangerouslySetInnerHTML":throw Error(it(137,t));default:_e(e,t,a,r,n,null)}}s&&_e(e,t,"srcSet",n.srcSet,n,null),i&&_e(e,t,"src",n.src,n,null);return;case"input":jt("invalid",e);var o=a=r=s=null,l=null,c=null;for(i in n)if(n.hasOwnProperty(i)){var f=n[i];if(f!=null)switch(i){case"name":s=f;break;case"type":r=f;break;case"checked":l=f;break;case"defaultChecked":c=f;break;case"value":a=f;break;case"defaultValue":o=f;break;case"children":case"dangerouslySetInnerHTML":if(f!=null)throw Error(it(137,t));break;default:_e(e,t,i,f,n,null)}}Cy(e,a,o,l,c,r,s,!1);return;case"select":jt("invalid",e),i=r=a=null;for(s in n)if(n.hasOwnProperty(s)&&(o=n[s],o!=null))switch(s){case"value":a=o;break;case"defaultValue":r=o;break;case"multiple":i=o;default:_e(e,t,s,o,n,null)}t=a,n=r,e.multiple=!!i,t!=null?fo(e,!!i,t,!1):n!=null&&fo(e,!!i,n,!0);return;case"textarea":jt("invalid",e),a=s=i=null;for(r in n)if(n.hasOwnProperty(r)&&(o=n[r],o!=null))switch(r){case"value":i=o;break;case"defaultValue":s=o;break;case"children":a=o;break;case"dangerouslySetInnerHTML":if(o!=null)throw Error(it(91));break;default:_e(e,t,r,o,n,null)}Ry(e,i,s,a);return;case"option":for(l in n)n.hasOwnProperty(l)&&(i=n[l],i!=null)&&(l==="selected"?e.selected=i&&typeof i!="function"&&typeof i!="symbol":_e(e,t,l,i,n,null));return;case"dialog":jt("beforetoggle",e),jt("toggle",e),jt("cancel",e),jt("close",e);break;case"iframe":case"object":jt("load",e);break;case"video":case"audio":for(i=0;i<oc.length;i++)jt(oc[i],e);break;case"image":jt("error",e),jt("load",e);break;case"details":jt("toggle",e);break;case"embed":case"source":case"link":jt("error",e),jt("load",e);case"area":case"base":case"br":case"col":case"hr":case"keygen":case"meta":case"param":case"track":case"wbr":case"menuitem":for(c in n)if(n.hasOwnProperty(c)&&(i=n[c],i!=null))switch(c){case"children":case"dangerouslySetInnerHTML":throw Error(it(137,t));default:_e(e,t,c,i,n,null)}return;default:if(sg(t)){for(f in n)n.hasOwnProperty(f)&&(i=n[f],i!==void 0&&km(e,t,f,i,n,void 0));return}}for(o in n)n.hasOwnProperty(o)&&(i=n[o],i!=null&&_e(e,t,o,i,n,null))}var _A={};function yA(e,t,n,i){switch(t){case"div":case"span":case"svg":case"path":case"a":case"g":case"p":case"li":break;case"input":var s=null,a=null,r=null,o=null,l=null,c=null,f=null;for(h in n){var p=n[h];if(n.hasOwnProperty(h)&&p!=null)switch(h){case"checked":break;case"value":break;case"defaultValue":l=p;default:i.hasOwnProperty(h)||_e(e,t,h,null,i,p)}}for(var d in i){var h=i[d];if(p=n[d],i.hasOwnProperty(d)&&(h!=null||p!=null))switch(d){case"type":h!==p&&(de=!0),a=h;break;case"name":h!==p&&(de=!0),s=h;break;case"checked":h!==p&&(de=!0),c=h;break;case"defaultChecked":h!==p&&(de=!0),f=h;break;case"value":h!==p&&(de=!0),r=h;break;case"defaultValue":h!==p&&(de=!0),o=h;break;case"children":case"dangerouslySetInnerHTML":if(h!=null)throw Error(it(137,t));break;default:h!==p&&_e(e,t,d,h,i,p)}}tm(e,r,o,l,c,f,a,s);return;case"select":h=r=o=d=null;for(a in n)if(l=n[a],n.hasOwnProperty(a)&&l!=null)switch(a){case"value":break;case"multiple":h=l;default:i.hasOwnProperty(a)||_e(e,t,a,null,i,l)}for(s in i)if(a=i[s],l=n[s],i.hasOwnProperty(s)&&(a!=null||l!=null))switch(s){case"value":a!==l&&(de=!0),d=a;break;case"defaultValue":a!==l&&(de=!0),o=a;break;case"multiple":a!==l&&(de=!0),r=a;default:a!==l&&_e(e,t,s,a,i,l)}t=o,n=r,i=h,d!=null?fo(e,!!n,d,!1):!!i!=!!n&&(t!=null?fo(e,!!n,t,!0):fo(e,!!n,n?[]:"",!1));return;case"textarea":h=d=null;for(o in n)if(s=n[o],n.hasOwnProperty(o)&&s!=null&&!i.hasOwnProperty(o))switch(o){case"value":break;case"children":break;default:_e(e,t,o,null,i,s)}for(r in i)if(s=i[r],a=n[r],i.hasOwnProperty(r)&&(s!=null||a!=null))switch(r){case"value":s!==a&&(de=!0),d=s;break;case"defaultValue":s!==a&&(de=!0),h=s;break;case"children":break;case"dangerouslySetInnerHTML":if(s!=null)throw Error(it(91));break;default:s!==a&&_e(e,t,r,s,i,a)}Ny(e,d,h);return;case"option":for(var x in n)d=n[x],n.hasOwnProperty(x)&&d!=null&&!i.hasOwnProperty(x)&&(x==="selected"?e.selected=!1:_e(e,t,x,null,i,d));for(l in i)d=i[l],h=n[l],i.hasOwnProperty(l)&&d!==h&&(d!=null||h!=null)&&(l==="selected"?(d!==h&&(de=!0),e.selected=d&&typeof d!="function"&&typeof d!="symbol"):_e(e,t,l,d,i,h));return;case"img":case"link":case"area":case"base":case"br":case"col":case"embed":case"hr":case"keygen":case"meta":case"param":case"source":case"track":case"wbr":case"menuitem":for(var b in n)d=n[b],n.hasOwnProperty(b)&&d!=null&&!i.hasOwnProperty(b)&&_e(e,t,b,null,i,d);for(c in i)if(d=i[c],h=n[c],i.hasOwnProperty(c)&&d!==h&&(d!=null||h!=null))switch(c){case"children":case"dangerouslySetInnerHTML":if(d!=null)throw Error(it(137,t));break;default:_e(e,t,c,d,i,h)}return;default:if(sg(t)){for(var g in n)d=n[g],n.hasOwnProperty(g)&&d!==void 0&&!i.hasOwnProperty(g)&&km(e,t,g,void 0,i,d);for(f in i)d=i[f],h=n[f],!i.hasOwnProperty(f)||d===h||d===void 0&&h===void 0||km(e,t,f,d,i,h);return}}for(var u in n)d=n[u],n.hasOwnProperty(u)&&d!=null&&!i.hasOwnProperty(u)&&_e(e,t,u,null,i,d);for(p in i)d=i[p],h=n[p],!i.hasOwnProperty(p)||d===h||d==null&&h==null||_e(e,t,p,d,i,h)}function F_(e){switch(e){case"css":case"script":case"font":case"img":case"image":case"input":case"link":return!0;default:return!1}}function bA(){if(typeof performance.getEntriesByType=="function"){for(var e=0,t=0,n=performance.getEntriesByType("resource"),i=0;i<n.length;i++){var s=n[i],a=s.transferSize,r=s.initiatorType,o=s.duration;if(a&&o&&F_(r)){for(r=0,o=s.responseEnd,i+=1;i<n.length;i++){var l=n[i],c=l.startTime;if(c>o)break;var f=l.transferSize,p=l.initiatorType;f&&F_(p)&&(l=l.responseEnd,r+=f*(l<o?1:(o-c)/(l-c)))}if(--i,t+=8*(a+r)/(s.duration/1e3),e++,10<e)break}}if(0<e)return t/e/1e6}return navigator.connection&&(e=navigator.connection.downlink,typeof e=="number")?e:5}var Vm=null,Xm=null;function cc(e){return e.nodeType===9?e:e.ownerDocument}function B_(e){switch(e){case"http://www.w3.org/2000/svg":return 1;case"http://www.w3.org/1998/Math/MathML":return 2;default:return 0}}function IS(e,t){if(e===0)switch(t){case"svg":return 1;case"math":return 2;default:return 0}return e===1&&t==="foreignObject"?0:e}function PS(e,t,n,i){return n=cc(n).createElement(e),n[_n]=i,n[$n]=t,Mn(n,e,t),fn(n),n}function Wm(e,t){return e==="textarea"||e==="noscript"||typeof t.children=="string"||typeof t.children=="number"||typeof t.children=="bigint"||typeof t.dangerouslySetInnerHTML=="object"&&t.dangerouslySetInnerHTML!==null&&t.dangerouslySetInnerHTML.__html!=null}var zp=null;function SA(){var e=window.event;return e&&e.type==="popstate"?e===zp?!1:(zp=e,!0):(zp=null,!1)}var Xg=typeof setTimeout=="function"?setTimeout:void 0,MA=typeof clearTimeout=="function"?clearTimeout:void 0,z_=typeof Promise=="function"?Promise:void 0,H_=typeof requestAnimationFrame=="function"?requestAnimationFrame:Xg,wA=typeof queueMicrotask=="function"?queueMicrotask:typeof z_!="undefined"?function(e){return z_.resolve(null).then(e).catch(EA)}:Xg;function EA(e){setTimeout(function(){throw e})}function Ia(e){return e==="head"}function G_(e,t){var n=t,i=0;do{var s=n.nextSibling;if(e.removeChild(n),s&&s.nodeType===8)if(n=s.data,n==="/$"||n==="/&"){if(i===0){e.removeChild(s),Oo(t);return}i--}else if(n==="$"||n==="$?"||n==="$~"||n==="$!"||n==="&")i++;else if(n==="html")Gp(e.ownerDocument.documentElement);else if(n==="head"){n=e.ownerDocument.head,Gp(n);for(var a=n.firstChild;a;){var r=a.nextSibling,o=a.nodeName;a[xc]||o==="SCRIPT"||o==="STYLE"||o==="LINK"&&a.rel.toLowerCase()==="stylesheet"||n.removeChild(a),a=r}}else n==="body"&&Gp(e.ownerDocument.body);n=s}while(n);Oo(t)}function k_(e,t){var n=e;e=0;do{var i=n.nextSibling;if(n.nodeType===1?t?(n._stashedDisplay=n.style.display,n.style.display="none"):(n.style.display=n._stashedDisplay||"",n.getAttribute("style")===""&&n.removeAttribute("style")):n.nodeType===3&&(t?(n._stashedText=n.nodeValue,n.nodeValue=""):n.nodeValue=n._stashedText||""),i&&i.nodeType===8)if(n=i.data,n==="/$"){if(e===0)break;e--}else n!=="$"&&n!=="$?"&&n!=="$~"&&n!=="$!"||e++;n=i}while(n)}function FS(e,t,n){if(t=CSS.escape(t)!==t?"r-"+btoa(t).replace(/=/g,""):t,e.style.viewTransitionName=t,n!=null&&(e.style.viewTransitionClass=n),n=getComputedStyle(e),n.display==="inline"){if(t=e.getClientRects(),t.length===1)var i=1;else for(var s=i=0;s<t.length;s++){var a=t[s];0<a.width&&0<a.height&&i++}i===1&&(e=e.style,e.display=t.length===1?"inline-block":"block",e.marginTop="-"+n.paddingTop,e.marginBottom="-"+n.paddingBottom)}}function BS(e,t){e=e.style,t=t.style;var n=t!=null?t.hasOwnProperty("viewTransitionName")?t.viewTransitionName:t.hasOwnProperty("view-transition-name")?t["view-transition-name"]:null:null;e.viewTransitionName=n==null||typeof n=="boolean"?"":(""+n).trim(),n=t!=null?t.hasOwnProperty("viewTransitionClass")?t.viewTransitionClass:t.hasOwnProperty("view-transition-class")?t["view-transition-class"]:null:null,e.viewTransitionClass=n==null||typeof n=="boolean"?"":(""+n).trim(),e.display==="inline-block"&&(t==null?e.display=e.margin="":(n=t.display,e.display=n==null||typeof n=="boolean"?"":n,n=t.margin,n!=null?e.margin=n:(n=t.hasOwnProperty("marginTop")?t.marginTop:t["margin-top"],e.marginTop=n==null||typeof n=="boolean"?"":n,t=t.hasOwnProperty("marginBottom")?t.marginBottom:t["margin-bottom"],e.marginBottom=t==null||typeof t=="boolean"?"":t)))}function zS(e,t,n){return n=n.ownerDocument.defaultView,{rect:e,abs:t.position==="absolute"||t.position==="fixed",clip:t.clipPath!=="none"||t.overflow!=="visible"||t.filter!=="none"||t.mask!=="none"||t.mask!=="none"||t.borderRadius!=="0px",view:0<=e.bottom&&0<=e.right&&e.top<=n.innerHeight&&e.left<=n.innerWidth}}function qm(e){var t=e.getBoundingClientRect(),n=getComputedStyle(e);return zS(t,n,e)}function TA(e){var t=e.getBoundingClientRect();t=new DOMRect(t.x+2e4,t.y+2e4,t.width,t.height);var n=getComputedStyle(e);return zS(t,n,e)}function AA(e){return e.documentElement.clientHeight}function CA(e){this.addEventListener("load",e),this.addEventListener("error",e)}function NA(e,t,n,i,s,a,r,o,l){var c=t.nodeType===9?t:t.ownerDocument;try{var f=c.startViewTransition({update:function(){var d=c.defaultView,h=d.navigation&&d.navigation.transition,x=c.fonts.status;i();var b=[];if(x==="loaded"&&(AA(c),c.fonts.status==="loading"&&b.push(c.fonts.ready)),x=b.length,e!==null)for(var g=e.suspenseyImages,u=0,m=0;m<g.length;m++){var _=g[m];if(!_.complete){var y=_.getBoundingClientRect();if(0<y.bottom&&0<y.right&&y.top<d.innerHeight&&y.left<d.innerWidth){if(u+=QS(_),u>id){b.length=x;break}_=new Promise(CA.bind(_)),b.push(_)}}}if(0<b.length)return d=Promise.race([Promise.all(b),new Promise(function(E){return setTimeout(E,500)})]).then(s,s),(h?Promise.allSettled([h.finished,d]):d).then(a,a);if(s(),h)return h.finished.then(a,a);a()},types:n});c.__reactViewTransition=f;var p=[];return f.ready.then(function(){for(var d=c.documentElement.getAnimations({subtree:!0}),h=0;h<d.length;h++){var x=d[h],b=x.effect,g=b.pseudoElement;if(g!=null&&g.startsWith("::view-transition")){p.push(x),x=b.getKeyframes();for(var u=g=void 0,m=!0,_=0;_<x.length;_++){var y=x[_],E=y.width;if(g===void 0)g=E;else if(g!==E){m=!1;break}if(E=y.height,u===void 0)u=E;else if(u!==E){m=!1;break}delete y.width,delete y.height,y.transform==="none"&&delete y.transform}m&&g!==void 0&&u!==void 0&&(b.setKeyframes(x),m=getComputedStyle(b.target,b.pseudoElement),m.width!==g||m.height!==u)&&(m=x[0],m.width=g,m.height=u,m=x[x.length-1],m.width=g,m.height=u,b.setKeyframes(x))}}r()},function(d){c.__reactViewTransition===f&&(c.__reactViewTransition=null);try{typeof d=="object"&&d!==null&&d.name==="InvalidStateError"&&(d.message==="View transition was skipped because document visibility state is hidden."||d.message==="Skipping view transition because document visibility state has become hidden."||d.message==="Skipping view transition because viewport size changed."||d.message==="Transition was aborted because of invalid state")&&(d=null),d!==null&&l(d)}finally{i(),s(),r()}}),f.finished.finally(function(){for(var d=0;d<p.length;d++)p[d].cancel();c.__reactViewTransition===f&&(c.__reactViewTransition=null),o()}),f}catch{return i(),s(),r(),null}}function or(e,t){this._scope=document.documentElement,this._selector="::view-transition-"+e+"("+t+")"}or.prototype.animate=function(e,t){return t=typeof t=="number"?{duration:t}:Ae({},t),t.pseudoElement=this._selector,this._scope.animate(e,t)};or.prototype.getAnimations=function(){for(var e=this._scope,t=this._selector,n=e.getAnimations({subtree:!0}),i=[],s=0;s<n.length;s++){var a=n[s].effect;a!==null&&a.target===e&&a.pseudoElement===t&&i.push(n[s])}return i};or.prototype.getComputedStyle=function(){return getComputedStyle(this._scope,this._selector)};function HS(e){return{name:e,group:new or("group",e),imagePair:new or("image-pair",e),old:new or("old",e),new:new or("new",e)}}function pi(e){this._fragmentFiber=e,this._observers=this._eventListeners=null}pi.prototype.addEventListener=function(e,t,n){var i=null,s=null;if(!(n!=null&&typeof n!="boolean"&&(i=n.signal||null,i!==null&&i.aborted))){this._eventListeners===null&&(this._eventListeners=[]);var a=this._eventListeners;if(GS(a,e,t,n)===-1){var r=this,o=t;n!=null&&typeof n!="boolean"&&n.once===!0&&(o=function(l){r.removeEventListener(e,t,n),typeof t=="function"?t.call(this,l):t.handleEvent(l)}),i!==null&&(s=r.removeEventListener.bind(r,e,t,n),i.addEventListener("abort",s,{once:!0}),s=i.removeEventListener.bind(i,"abort",s)),i=No(n),a.push({type:e,listener:t,optionsOrUseCapture:n,attachedListener:o,cleanup:s}),jn(this._fragmentFiber.child,!1,RA,e,o,i)}this._eventListeners=a}};function RA(e,t,n,i){return sn(e).addEventListener(t,n,i),!1}pi.prototype.removeEventListener=function(e,t,n){var i=this._eventListeners;if(i!==null&&(t=GS(i,e,t,n),t!==-1)){var s=i[t];n=s.attachedListener;var a=s.cleanup;s=No(s.optionsOrUseCapture),jn(this._fragmentFiber.child,!1,DA,e,n,s),i.splice(t,1),a!==null&&a()}};function DA(e,t,n,i){return sn(e).removeEventListener(t,n,i),!1}function No(e){return e!=null&&typeof e!="boolean"&&(e.once===!0||e.signal instanceof AbortSignal)?{capture:e.capture,passive:e.passive}:e}function V_(e){return e==null?"c=0":typeof e=="boolean"?"c="+(e?"1":"0"):"c="+(e.capture?"1":"0")}function GS(e,t,n,i){if(e.length===0)return-1;i=V_(i);for(var s=0;s<e.length;s++){var a=e[s];if(a.type===t&&a.listener===n&&V_(a.optionsOrUseCapture)===i)return s}return-1}pi.prototype.dispatchEvent=function(e){var t=br(this._fragmentFiber);if(t===null)return!0;t=sn(t);var n=this._eventListeners;if(n!==null&&0<n.length||!e.bubbles){var i=t.nodeType===9?t.createComment(""):document.createTextNode("");if(n)for(var s=0;s<n.length;s++){var a=n[s];i.addEventListener(a.type,a.attachedListener,No(a.optionsOrUseCapture))}if(t.appendChild(i),e=i.dispatchEvent(e),n)for(s=0;s<n.length;s++)a=n[s],i.removeEventListener(a.type,a.attachedListener,No(a.optionsOrUseCapture));return t.removeChild(i),e}return t.dispatchEvent(e)};pi.prototype.focus=function(e){jn(this._fragmentFiber.child,!0,kS,e,void 0,void 0)};function kS(e,t){return e.tag===6?!1:(e=sn(e),VA(e,t))}pi.prototype.focusLast=function(e){var t=[];jn(this._fragmentFiber.child,!0,Wg,t,void 0,void 0);for(var n=t.length-1;0<=n&&!kS(t[n],e);n--);};function Wg(e,t){return t.push(e),!1}pi.prototype.blur=function(){var e=br(this._fragmentFiber);e!==null&&(e=sn(e),e=cc(e).activeElement,e!==null&&jn(this._fragmentFiber.child,!1,LA,e,void 0,void 0))};function LA(e,t){return e.tag===6?!1:(e=sn(e),e===t||e.contains(t)?(t.blur(),!0):!1)}pi.prototype.observeUsing=function(e){this._observers===null&&(this._observers=new Set),this._observers.add(e),jn(this._fragmentFiber.child,!1,OA,e,void 0,void 0)};function OA(e,t){return e.tag===6||(e=sn(e),t.observe(e)),!1}pi.prototype.unobserveUsing=function(e){var t=this._observers;if(t!==null&&t.has(e)){t.delete(e),jn(this._fragmentFiber.child,!1,UA,e,void 0,void 0);for(var n=t=0;n<ki.length;n++){var i=ki[n];i.fragmentInstance===this&&i.observer===e?e.unobserve(i.instance):ki[t++]=i}ki.length=t}};function UA(e,t){return e.tag===6||(e=sn(e),t.unobserve(e)),!1}var ki=[],Hp=!1;function IA(e,t,n){ki.push({fragmentInstance:e,observer:t,instance:n}),Hp||(Hp=!0,XA(function(){Hp=!1;var i=ki;ki=[];for(var s=0;s<i.length;s++){var a=i[s];a.observer.unobserve(a.instance)}}))}pi.prototype.getClientRects=function(){var e=[];return jn(this._fragmentFiber.child,!1,PA,e,void 0,void 0),e};function PA(e,t){if(e.tag===6){e=e.stateNode;var n=e.ownerDocument.createRange();n.selectNodeContents(e),t.push.apply(t,n.getClientRects())}else e=sn(e),t.push.apply(t,e.getClientRects());return!1}pi.prototype.getRootNode=function(e){var t=br(this._fragmentFiber);return t===null?this:sn(t).getRootNode(e)};pi.prototype.compareDocumentPosition=function(e){var t=br(this._fragmentFiber);if(t===null)return Node.DOCUMENT_POSITION_DISCONNECTED;var n=[];jn(this._fragmentFiber.child,!1,Wg,n,void 0,void 0);var i=sn(t);if(n.length===0){if(n=i,Sx(this._fragmentFiber)){t:{for(t=this._fragmentFiber.return;t!==null;){if(t.tag===4){t=t.stateNode.containerInfo;break t}if(t.tag===3||t.tag===5||t.tag===27)break;t=t.return}t=null}t!=null&&(n=t)}t=this._fragmentFiber;var s=i=n.compareDocumentPosition(e);return n===e?s=Node.DOCUMENT_POSITION_CONTAINS:i&Node.DOCUMENT_POSITION_CONTAINED_BY&&(n=uy(t)[1],n===null?s=Node.DOCUMENT_POSITION_PRECEDING:(e=sn(n).compareDocumentPosition(e),s=e===0||e&Node.DOCUMENT_POSITION_FOLLOWING?Node.DOCUMENT_POSITION_FOLLOWING:Node.DOCUMENT_POSITION_PRECEDING)),s|=Node.DOCUMENT_POSITION_IMPLEMENTATION_SPECIFIC}t=sn(n[0]),s=sn(n[n.length-1]);var a=Sx(this._fragmentFiber)?t.parentElement:i;if(a==null)return Node.DOCUMENT_POSITION_DISCONNECTED;i=a.compareDocumentPosition(t)&Node.DOCUMENT_POSITION_CONTAINED_BY,a=a.compareDocumentPosition(s)&Node.DOCUMENT_POSITION_CONTAINED_BY;var r=t.compareDocumentPosition(e),o=s.compareDocumentPosition(e),l=r&Node.DOCUMENT_POSITION_CONTAINED_BY||o&Node.DOCUMENT_POSITION_CONTAINED_BY;return o=i&&a&&r&Node.DOCUMENT_POSITION_FOLLOWING&&o&Node.DOCUMENT_POSITION_PRECEDING,t=i&&t===e||a&&s===e||l||o?Node.DOCUMENT_POSITION_CONTAINED_BY:!i&&t===e||!a&&s===e?Node.DOCUMENT_POSITION_IMPLEMENTATION_SPECIFIC:r,t&Node.DOCUMENT_POSITION_DISCONNECTED||t&Node.DOCUMENT_POSITION_IMPLEMENTATION_SPECIFIC||FA(t,this._fragmentFiber,n[0],n[n.length-1],e)?t:Node.DOCUMENT_POSITION_IMPLEMENTATION_SPECIFIC};function FA(e,t,n,i,s){var a=rr(s);if(e&Node.DOCUMENT_POSITION_CONTAINED_BY){if(n=!!a)t:{for(;a!==null;){if(a.tag===7&&(a===t||a.alternate===t)){n=!0;break t}a=a.return}n=!1}return n}if(e&Node.DOCUMENT_POSITION_CONTAINS){if(a===null)return a=s.ownerDocument,s===a||s===a.documentElement||s===a.body;t:{for(a=t,t=br(t);a!==null;){if(!(a.tag!==5&&a.tag!==3&&a.tag!==27||a!==t&&a.alternate!==t)){a=!0;break t}a=a.return}a=!1}return a}return e&Node.DOCUMENT_POSITION_PRECEDING?((t=!!a)&&!(t=a===n)&&(t=Vp(n,a,Mx),t===null?t=!1:(jn(t,!0,hE,a,n),a=jr,jr=null,t=a!==null)),t):e&Node.DOCUMENT_POSITION_FOLLOWING?((t=!!a)&&!(t=a===i)&&(t=Vp(i,a,Mx),t===null?t=!1:(jn(t,!0,pE,a,i),a=jr,kp=jr=null,t=a!==null)),t):!1}function X_(e,t){var n=e.ownerDocument.createRange();n.selectNodeContents(e),e=n.getBoundingClientRect(),window.scrollTo(window.scrollX+e.left,t?window.scrollY+e.top:window.scrollY+e.bottom-window.innerHeight)}pi.prototype.scrollIntoView=function(e){if(typeof e=="object")throw Error(it(566));var t=[];jn(this._fragmentFiber.child,!1,Wg,t,void 0,void 0);var n=e!==!1;if(t.length===0){var i=uy(this._fragmentFiber);if(i=n?i[1]||i[0]||br(this._fragmentFiber):i[0]||i[1],i===null)return;if(i.tag===6){e=sn(i),X_(e,n);return}if(i=sn(i),i.nodeType!==9){if(i.nodeType===11){n="host"in i?i.host:null,n!==null&&n.scrollIntoView(e);return}i.scrollIntoView(e)}}for(i=n?t.length-1:0;i!==(n?-1:t.length);){var s=t[i];s.tag===6?(s=sn(s),X_(s,n)):sn(s).scrollIntoView(e),i+=n?-1:1}};function BA(e,t){return e=sn(e),VS(e,t),!1}function VS(e,t){e.reactFragments==null&&(e.reactFragments=new Set),e.reactFragments.add(t)}function XS(e,t){var n=t._eventListeners;if(n!==null)for(var i=0;i<n.length;i++){var s=n[i];e.addEventListener(s.type,s.attachedListener,No(s.optionsOrUseCapture))}e.nodeType!==3&&(n=t._observers,n!==null&&n.forEach(function(a){for(var r=0,o=0;o<ki.length;o++){var l=ki[o];(l.fragmentInstance!==t||l.observer!==a||l.instance!==e)&&(ki[r++]=l)}ki.length=r,a.observe(e)}),VS(e,t))}function zA(e,t){var n=t._eventListeners;if(n!==null)for(var i=0;i<n.length;i++){var s=n[i];e.removeEventListener(s.type,s.attachedListener,No(s.optionsOrUseCapture))}e.nodeType!==3&&(n=t._observers,n!==null&&n.forEach(function(a){typeof a.rootMargin=="string"?IA(t,a,e):a.unobserve(e)}),e.reactFragments!=null&&e.reactFragments.delete(t))}function Ym(e){var t=e.firstChild;for(t&&t.nodeType===10&&(t=t.nextSibling);t;){var n=t;switch(t=t.nextSibling,n.nodeName){case"HTML":case"HEAD":case"BODY":Ym(n),Pd(n);continue;case"SCRIPT":case"STYLE":continue;case"LINK":if(n.rel.toLowerCase()==="stylesheet")continue}e.removeChild(n)}}function HA(e,t,n,i){for(;e.nodeType===1;){var s=n;if(e.nodeName.toLowerCase()!==t.toLowerCase()){if(!i&&(e.nodeName!=="INPUT"||e.type!=="hidden"))break}else if(i){if(!e[xc])switch(t){case"meta":if(!e.hasAttribute("itemprop"))break;return e;case"link":if(a=e.getAttribute("rel"),a==="stylesheet"&&e.hasAttribute("data-precedence"))break;if(a!==s.rel||e.getAttribute("href")!==(s.href==null||s.href===""?null:s.href)||e.getAttribute("crossorigin")!==(s.crossOrigin==null?null:s.crossOrigin)||e.getAttribute("title")!==(s.title==null?null:s.title))break;return e;case"style":if(e.hasAttribute("data-precedence"))break;return e;case"script":if(a=e.getAttribute("src"),(a!==(s.src==null?null:s.src)||e.getAttribute("type")!==(s.type==null?null:s.type)||e.getAttribute("crossorigin")!==(s.crossOrigin==null?null:s.crossOrigin))&&a&&e.hasAttribute("async")&&!e.hasAttribute("itemprop"))break;return e;default:return e}}else if(t==="input"&&e.type==="hidden"){var a=s.name==null?null:""+s.name;if(s.type==="hidden"&&e.getAttribute("name")===a)return e}else return e;if(e=Ri(e.nextSibling),e===null)break}return null}function GA(e,t,n){if(t==="")return null;for(;e.nodeType!==3;)if((e.nodeType!==1||e.nodeName!=="INPUT"||e.type!=="hidden")&&!n||(e=Ri(e.nextSibling),e===null))return null;return e}function WS(e,t){for(;e.nodeType!==8;)if((e.nodeType!==1||e.nodeName!=="INPUT"||e.type!=="hidden")&&!t||(e=Ri(e.nextSibling),e===null))return null;return e}function Zm(e){return e.data==="$?"||e.data==="$~"}function qg(e){return e.data==="$!"||e.data==="$?"&&e.ownerDocument.readyState!=="loading"}function kA(e,t){var n=e.ownerDocument;if(e.data==="$~")e._reactRetry=t;else if(e.data!=="$?"||n.readyState!=="loading")t();else{var i=function(){t(),n.removeEventListener("DOMContentLoaded",i)};n.addEventListener("DOMContentLoaded",i),e._reactRetry=i}}function Ri(e){for(;e!=null;e=e.nextSibling){var t=e.nodeType;if(t===1||t===3)break;if(t===8){if(t=e.data,t==="$"||t==="$!"||t==="$?"||t==="$~"||t==="&"||t==="F!"||t==="F")break;if(t==="/$"||t==="/&")return null}}return e}var Km=null;function W_(e){e=e.nextSibling;for(var t=0;e;){if(e.nodeType===8){var n=e.data;if(n==="/$"||n==="/&"){if(t===0)return Ri(e.nextSibling);t--}else n!=="$"&&n!=="$!"&&n!=="$?"&&n!=="$~"&&n!=="&"||t++}e=e.nextSibling}return null}function q_(e){e=e.previousSibling;for(var t=0;e;){if(e.nodeType===8){var n=e.data;if(n==="$"||n==="$!"||n==="$?"||n==="$~"||n==="&"){if(t===0)return e;t--}else n!=="/$"&&n!=="/&"||t++}e=e.previousSibling}return null}function VA(e,t){function n(){i=!0}if(e.ownerDocument.activeElement===e)return!0;var i=!1;try{e.ownerDocument.addEventListener("focus",n,!0),(e.focus||HTMLElement.prototype.focus).call(e,t)}finally{e.ownerDocument.removeEventListener("focus",n,!0)}return i}function XA(e){H_(function(){H_(function(t){return e(t)})})}function qS(e,t,n){switch(t=cc(n),e){case"html":if(e=t.documentElement,!e)throw Error(it(452));return e;case"head":if(e=t.head,!e)throw Error(it(453));return e;case"body":if(e=t.body,!e)throw Error(it(454));return e;default:throw Error(it(451))}}function YS(e,t,n){for(var i in n){var s=n[i];n.hasOwnProperty(i)&&s!=null&&_e(e,t,i,null,_A,s)}n.dangerouslySetInnerHTML!=null&&(e.textContent=""),e.onclick===rs&&(e.onclick=null),Pd(e)}function Gp(e){for(var t=e.attributes;t.length;)e.removeAttributeNode(t[0]);Pd(e)}var Di=new Map,Y_=new Set;function uc(e){if(typeof e.getRootNode=="function"){var t=e.getRootNode();if(t.nodeType===9||t.nodeType===11)return t}return e.nodeType===9?e:e.ownerDocument}var Xs=pe.d;pe.d={f:WA,r:qA,D:YA,C:ZA,L:KA,m:JA,X:jA,S:QA,M:$A};function WA(){var e=Xs.f(),t=Jd();return e||t}function qA(e){var t=Io(e);t!==null&&t.tag===5&&t.type==="form"?Db(t):Xs.r(e)}var zo=typeof document=="undefined"?null:document;function ZS(e,t,n){var i=zo;if(i&&typeof t=="string"&&t){var s=Ai(t);s='link[rel="'+e+'"][href="'+s+'"]',typeof n=="string"&&(s+='[crossorigin="'+n+'"]'),Y_.has(s)||(Y_.add(s),e={rel:e,crossOrigin:n,href:t},i.querySelector(s)===null&&(t=i.createElement("link"),Mn(t,"link",e),fn(t),i.head.appendChild(t)))}}function YA(e){Xs.D(e),ZS("dns-prefetch",e,null)}function ZA(e,t){Xs.C(e,t),ZS("preconnect",e,t)}function KA(e,t,n){Xs.L(e,t,n);var i=zo;if(i&&e&&t){var s='link[rel="preload"][as="'+Ai(t)+'"]';t==="image"&&n&&n.imageSrcSet?(s+='[imagesrcset="'+Ai(n.imageSrcSet)+'"]',typeof n.imageSizes=="string"&&(s+='[imagesizes="'+Ai(n.imageSizes)+'"]')):s+='[href="'+Ai(e)+'"]';var a=s;switch(t){case"style":a=Ro(e);break;case"script":a=Ho(e)}if(!(Di.has(a)||(e=Ae({rel:"preload",href:t==="image"&&n&&n.imageSrcSet?void 0:e,as:t},n),Di.set(a,e),i.querySelector(s)!==null||t==="style"&&i.querySelector(wc(a))||t==="script"&&i.querySelector(Ec(a))))){var r=i.createElement("link");Mn(r,"link",e),t==="style"&&(r[ud]=!0,r.onload=r.onerror=function(){My(r)}),fn(r),i.head.appendChild(r)}}}function JA(e,t){Xs.m(e,t);var n=zo;if(n&&e){var i=t&&typeof t.as=="string"?t.as:"script",s='link[rel="modulepreload"][as="'+Ai(i)+'"][href="'+Ai(e)+'"]',a=s;switch(i){case"audioworklet":case"paintworklet":case"serviceworker":case"sharedworker":case"worker":case"script":a=Ho(e)}if(!Di.has(a)&&(e=Ae({rel:"modulepreload",href:e},t),Di.set(a,e),n.querySelector(s)===null)){switch(i){case"audioworklet":case"paintworklet":case"serviceworker":case"sharedworker":case"worker":case"script":if(n.querySelector(Ec(a)))return}i=n.createElement("link"),Mn(i,"link",e),fn(i),n.head.appendChild(i)}}}function QA(e,t,n){Xs.S(e,t,n);var i=zo;if(i&&e){var s=uo(i).hoistableStyles,a=Ro(e);t=t||"default";var r=s.get(a);if(!r){var o={loading:0,preload:null};if(r=i.querySelector(wc(a)))o.loading=5;else{e=Ae({rel:"stylesheet",href:e,"data-precedence":t},n),(n=Di.get(a))&&Yg(e,n);var l=r=i.createElement("link");fn(l),Mn(l,"link",e),l._p=new Promise(function(c,f){l.onload=c,l.onerror=f}),l.addEventListener("load",function(){o.loading|=1}),l.addEventListener("error",function(){o.loading|=2}),o.loading|=4,ed(r,t,i)}r={type:"stylesheet",instance:r,count:1,state:o},s.set(a,r)}}}function jA(e,t){Xs.X(e,t);var n=zo;if(n&&e){var i=uo(n).hoistableScripts,s=Ho(e),a=i.get(s);a||(a=n.querySelector(Ec(s)),a||(e=Ae({src:e,async:!0},t),(t=Di.get(s))&&Zg(e,t),a=n.createElement("script"),fn(a),Mn(a,"link",e),n.head.appendChild(a)),a={type:"script",instance:a,count:1,state:null},i.set(s,a))}}function $A(e,t){Xs.M(e,t);var n=zo;if(n&&e){var i=uo(n).hoistableScripts,s=Ho(e),a=i.get(s);a||(a=n.querySelector(Ec(s)),a||(e=Ae({src:e,async:!0,type:"module"},t),(t=Di.get(s))&&Zg(e,t),a=n.createElement("script"),fn(a),Mn(a,"link",e),n.head.appendChild(a)),a={type:"script",instance:a,count:1,state:null},i.set(s,a))}}function Z_(e,t,n,i){var s=(s=_a.current)?uc(s):null;if(!s)throw Error(it(446));switch(e){case"meta":case"title":return null;case"style":return typeof n.precedence=="string"&&typeof n.href=="string"?(n=Ro(n.href),t=uo(s).hoistableStyles,i=t.get(n),i||(i={type:"style",instance:null,count:0,state:null},t.set(n,i)),i):{type:"void",instance:null,count:0,state:null};case"link":if(n.rel==="stylesheet"&&typeof n.href=="string"&&typeof n.precedence=="string"){e=Ro(n.href);var a=uo(s).hoistableStyles,r=a.get(e);if(r||(s=s.ownerDocument||s,r={type:"stylesheet",instance:null,count:0,state:{loading:0,preload:null}},a.set(e,r),(a=s.querySelector(wc(e)))?a._p||(r.instance=a,r.state.loading=5):(a=Di.get(e),a||(a={rel:"preload",as:"style",href:n.href,crossOrigin:n.crossOrigin,integrity:n.integrity,media:n.media,hrefLang:n.hrefLang,referrerPolicy:n.referrerPolicy},Di.set(e,a)),t2(s,e,a,r.state))),t&&i===null)throw Error(it(528,""));return r}if(t&&i!==null)throw Error(it(529,""));return null;case"script":return t=n.async,n=n.src,typeof n=="string"&&t&&typeof t!="function"&&typeof t!="symbol"?(n=Ho(n),t=uo(s).hoistableScripts,i=t.get(n),i||(i={type:"script",instance:null,count:0,state:null},t.set(n,i)),i):{type:"void",instance:null,count:0,state:null};default:throw Error(it(444,e))}}function Ro(e){return'href="'+Ai(e)+'"'}function wc(e){return'link[rel="stylesheet"]['+e+"]"}function KS(e){return Ae({},e,{"data-precedence":e.precedence,precedence:null})}function t2(e,t,n,i){if(t=e.querySelector('link[rel="preload"][as="style"]['+t+"]")){if(t[ud]!==!0){i.loading=1;return}}else t=e.createElement("link"),t[ud]=!0,t.onload=t.onerror=My.bind(null,t),Mn(t,"link",n),fn(t),e.head.appendChild(t);i.preload=t,t.addEventListener("load",function(){return i.loading|=1}),t.addEventListener("error",function(){return i.loading|=2})}function Ho(e){return'[src="'+Ai(e)+'"]'}function Ec(e){return"script[async]"+e}function K_(e,t,n){if(t.count++,t.instance===null)switch(t.type){case"style":var i=e.querySelector('style[data-href~="'+Ai(n.href)+'"]');if(i)return t.instance=i,fn(i),i;var s=Ae({},n,{"data-href":n.href,"data-precedence":n.precedence,href:null,precedence:null});return i=(e.ownerDocument||e).createElement("style"),fn(i),Mn(i,"style",s),ed(i,n.precedence,e),t.instance=i;case"stylesheet":s=Ro(n.href);var a=e.querySelector(wc(s));if(a)return t.state.loading|=4,t.instance=a,fn(a),a;i=KS(n),(s=Di.get(s))&&Yg(i,s),a=(e.ownerDocument||e).createElement("link"),fn(a);var r=a;return r._p=new Promise(function(o,l){r.onload=o,r.onerror=l}),Mn(a,"link",i),t.state.loading|=4,ed(a,n.precedence,e),t.instance=a;case"script":return a=Ho(n.src),(s=e.querySelector(Ec(a)))?(t.instance=s,fn(s),s):(i=n,(s=Di.get(a))&&(i=Ae({},n),Zg(i,s)),e=e.ownerDocument||e,s=e.createElement("script"),fn(s),Mn(s,"link",i),e.head.appendChild(s),t.instance=s);case"void":return null;default:throw Error(it(443,t.type))}else t.type==="stylesheet"&&(t.state.loading&4)===0&&(i=t.instance,t.state.loading|=4,ed(i,n.precedence,e));return t.instance}function ed(e,t,n){for(var i=n.querySelectorAll('link[rel="stylesheet"][data-precedence],style[data-precedence]'),s=i.length?i[i.length-1]:null,a=s,r=0;r<i.length;r++){var o=i[r];if(o.dataset.precedence===t)a=o;else if(a!==s)break}a?a.parentNode.insertBefore(e,a.nextSibling):(t=n.nodeType===9?n.head:n,t.insertBefore(e,t.firstChild))}function Yg(e,t){e.crossOrigin==null&&(e.crossOrigin=t.crossOrigin),e.referrerPolicy==null&&(e.referrerPolicy=t.referrerPolicy),e.title==null&&(e.title=t.title)}function Zg(e,t){e.crossOrigin==null&&(e.crossOrigin=t.crossOrigin),e.referrerPolicy==null&&(e.referrerPolicy=t.referrerPolicy),e.integrity==null&&(e.integrity=t.integrity)}var nd=null;function J_(e,t,n){if(nd===null){var i=new Map,s=nd=new Map;s.set(n,i)}else s=nd,i=s.get(n),i||(i=new Map,s.set(n,i));if(i.has(e))return i;for(i.set(e,null),n=n.getElementsByTagName(e),s=0;s<n.length;s++){var a=n[s];if(!(a[xc]||a[_n]||e==="link"&&a.getAttribute("rel")==="stylesheet")&&a.namespaceURI!=="http://www.w3.org/2000/svg"){var r=a.getAttribute(t)||"";r=e+r;var o=i.get(r);o?o.push(a):i.set(r,[a])}}return i}function Jm(e,t,n){e=e.ownerDocument||e,e.head.insertBefore(n,t==="title"?e.querySelector("head > title"):null)}function e2(e,t,n){if(n===1||t.itemProp!=null)return!1;switch(e){case"meta":case"title":return!0;case"style":if(typeof t.precedence!="string"||typeof t.href!="string"||t.href==="")break;return!0;case"link":if(typeof t.rel!="string"||typeof t.href!="string"||t.href===""||t.onLoad||t.onError)break;return t.rel==="stylesheet"?(e=t.disabled,typeof t.precedence=="string"&&e==null):!0;case"script":if(t.async&&typeof t.async!="function"&&typeof t.async!="symbol"&&!t.onLoad&&!t.onError&&t.src&&typeof t.src=="string")return!0}return!1}function Q_(e,t){return e==="img"&&t.src!=null&&t.src!==""&&t.onLoad==null&&t.loading!=="lazy"}function JS(e){return!(e.type==="stylesheet"&&(e.state.loading&3)===0)}function QS(e){return(e.width||100)*(e.height||100)*(typeof devicePixelRatio=="number"?devicePixelRatio:1)*.25}function j_(e,t){typeof t.decode=="function"&&(e.imgCount++,t.complete||(e.imgBytes+=QS(t),e.suspenseyImages.push(t)),e=s2.bind(e),t.decode().then(e,e))}function n2(e,t,n,i){if(n.type==="stylesheet"&&(typeof i.media!="string"||matchMedia(i.media).matches!==!1)&&(n.state.loading&4)===0){if(n.instance===null){var s=Ro(i.href),a=t.querySelector(wc(s));if(a){t=a._p,t!==null&&typeof t=="object"&&typeof t.then=="function"&&(e.count++,e=dc.bind(e),t.then(e,e)),n.state.loading|=4,n.instance=a,fn(a);return}a=t.ownerDocument||t,i=KS(i),(s=Di.get(s))&&Yg(i,s),a=a.createElement("link"),fn(a);var r=a;r._p=new Promise(function(o,l){r.onload=o,r.onerror=l}),Mn(a,"link",i),n.instance=a}e.stylesheets===null&&(e.stylesheets=new Map),e.stylesheets.set(n,t),(t=n.state.preload)&&(n.state.loading&3)===0&&(e.count++,n=dc.bind(e),t.addEventListener("load",n),t.addEventListener("error",n))}}var id=0;function i2(e,t){return e.stylesheets&&e.count===0&&sd(e,e.stylesheets),0<e.count||0<e.imgCount?function(n){var i=setTimeout(function(){if(e.stylesheets&&sd(e,e.stylesheets),e.unsuspend){var a=e.unsuspend;e.unsuspend=null,a()}},6e4+t);0<e.imgBytes&&id===0&&(id=62500*bA());var s=setTimeout(function(){if(e.waitingForImages=!1,e.count===0&&(e.stylesheets&&sd(e,e.stylesheets),e.unsuspend)){var a=e.unsuspend;e.unsuspend=null,a()}},(e.imgBytes>id?50:800)+t);return e.unsuspend=n,function(){e.unsuspend=null,clearTimeout(i),clearTimeout(s)}}:null}function jS(e){if(e.count===0&&(e.imgCount===0||!e.waitingForImages)){if(e.stylesheets)sd(e,e.stylesheets);else if(e.unsuspend){var t=e.unsuspend;e.unsuspend=null,t()}}}function dc(){this.count--,jS(this)}function s2(){this.imgCount--,jS(this)}var Od=null;function sd(e,t){e.stylesheets=null,e.unsuspend!==null&&(e.count++,Od=new Map,t.forEach(a2,e),Od=null,dc.call(e))}function a2(e,t){if(!(t.state.loading&4)){var n=Od.get(e);if(n)var i=n.get(null);else{n=new Map,Od.set(e,n);for(var s=e.querySelectorAll("link[data-precedence],style[data-precedence]"),a=0;a<s.length;a++){var r=s[a];(r.nodeName==="LINK"||r.getAttribute("media")!=="not all")&&(n.set(r.dataset.precedence,r),i=r)}i&&n.set(null,i)}s=t.instance,r=s.getAttribute("data-precedence"),a=n.get(r)||i,a===i&&n.set(null,s),n.set(r,s),this.count++,i=dc.bind(this),s.addEventListener("load",i),s.addEventListener("error",i),a?a.parentNode.insertBefore(s,a.nextSibling):(e=e.nodeType===9?e.head:e,e.insertBefore(s,e.firstChild)),t.state.loading|=4}}var Do={$$typeof:as,Provider:null,Consumer:null,_currentValue:lr,_currentValue2:lr,_threadCount:0};function r2(e,t,n,i,s,a,r,o,l){this.tag=1,this.containerInfo=e,this.pingCache=this.current=this.pendingChildren=null,this.timeoutHandle=-1,this.callbackNode=this.next=this.pendingContext=this.context=this.cancelPendingCommit=null,this.callbackPriority=0,this.expirationTimes=mp(-1),this.entangledLanes=this.shellSuspendCounter=this.errorRecoveryDisabledLanes=this.expiredLanes=this.warmLanes=this.pingedLanes=this.suspendedLanes=this.pendingLanes=0,this.entanglements=mp(0),this.hiddenUpdates=mp(null),this.identifierPrefix=i,this.onUncaughtError=s,this.onCaughtError=a,this.onRecoverableError=r,this.pooledCache=null,this.pooledCacheLanes=0,this.formState=l,this.transitionTypes=null,this.incompleteTransitions=new Map}function $S(e,t,n,i,s,a,r,o,l,c,f,p){return e=new r2(e,t,n,r,l,c,f,p,o),t=1,a===!0&&(t|=24),a=Jn(3,null,null,t),e.current=a,a.stateNode=e,t=pg(),t.refCount++,e.pooledCache=t,t.refCount++,a.memoizedState={element:i,isDehydrated:n,cache:t},vg(a),e}function t1(e){return e?(e=ro,e):ro}function e1(e,t,n,i,s,a){s=t1(s),i.context===null?i.context=s:i.pendingContext=s,i=ba(t),i.payload={element:n},a=a===void 0?null:a,a!==null&&(i.callback=a),n=Sa(e,i,t),n!==null&&(Qn(n,e,t),Vl(n,e,t))}function $_(e,t){if(e=e.memoizedState,e!==null&&e.dehydrated!==null){var n=e.retryLane;e.retryLane=n!==0&&n<t?n:t}}function Kg(e,t){$_(e,t),(e=e.alternate)&&$_(e,t)}function n1(e){if(e.tag===13||e.tag===31){var t=wr(e,67108864);t!==null&&Qn(t,e,67108864),Kg(e,67108864)}}function ty(e){if(e.tag===13||e.tag===31){var t=fi();t=ng(t);var n=wr(e,t);n!==null&&Qn(n,e,t),Kg(e,t)}}var Lo=!0;function o2(e,t,n,i){var s=zt.T;zt.T=null;var a=pe.p;try{pe.p=2,Jg(e,t,n,i)}finally{pe.p=a,zt.T=s}}function l2(e,t,n,i){var s=zt.T;zt.T=null;var a=pe.p;try{pe.p=8,Jg(e,t,n,i)}finally{pe.p=a,zt.T=s}}function Jg(e,t,n,i){if(Lo){var s=Qm(i);if(s===null)Bp(e,t,i,Ud,n),ey(e,i);else if(u2(s,e,t,n,i))i.stopPropagation();else if(ey(e,i),t&4&&-1<c2.indexOf(e)){for(;s!==null;){var a=Io(s);if(a!==null)switch(a.tag){case 3:if(a=a.stateNode,a.current.memoizedState.isDehydrated){var r=ir(a.pendingLanes);if(r!==0){var o=a;for(o.pendingLanes|=2,o.entangledLanes|=2;r;){var l=1<<31-di(r);o.entanglements[1]|=l,r&=~l}hs(a),(he&6)===0&&(Cd=ci()+500,Mc(0,!1))}}break;case 31:case 13:o=wr(a,2),o!==null&&Qn(o,a,2),Jd(),Kg(a,2)}if(a=Qm(i),a===null&&Bp(e,t,i,Ud,n),a===s)break;s=a}s!==null&&i.stopPropagation()}else Bp(e,t,i,null,n)}}function Qm(e){return e=ag(e),Qg(e)}var Ud=null;function Qg(e){if(Ud=null,e=rr(e),e!==null){var t=pc(e);if(t===null)e=null;else{var n=t.tag;if(n===13){if(e=oy(t),e!==null)return e;e=null}else if(n===31){if(e=ly(t),e!==null)return e;e=null}else if(n===3){if(t.stateNode.current.memoizedState.isDehydrated)return t.tag===3?t.stateNode.containerInfo:null;e=null}else t!==e&&(e=null)}}return Ud=e,null}function i1(e){switch(e){case"beforetoggle":case"cancel":case"click":case"close":case"contextmenu":case"copy":case"cut":case"auxclick":case"dblclick":case"dragend":case"dragstart":case"drop":case"focusin":case"focusout":case"input":case"invalid":case"keydown":case"keypress":case"keyup":case"mousedown":case"mouseup":case"paste":case"pause":case"play":case"pointercancel":case"pointerdown":case"pointerup":case"ratechange":case"reset":case"seeked":case"submit":case"toggle":case"touchcancel":case"touchend":case"touchstart":case"volumechange":case"change":case"selectionchange":case"textInput":case"compositionstart":case"compositionend":case"compositionupdate":case"beforeblur":case"afterblur":case"beforeinput":case"blur":case"fullscreenchange":case"fullscreenerror":case"focus":case"hashchange":case"popstate":case"select":case"selectstart":return 2;case"drag":case"dragenter":case"dragexit":case"dragleave":case"dragover":case"mousemove":case"mouseout":case"mouseover":case"pointermove":case"pointerout":case"pointerover":case"resize":case"scroll":case"touchmove":case"wheel":case"mouseenter":case"mouseleave":case"pointerenter":case"pointerleave":return 8;case"message":switch(ME()){case py:return 2;case my:return 8;case cd:case wE:return 32;case gy:return 268435456;default:return 32}default:return 32}}var jm=!1,Ta=null,Aa=null,Ca=null,fc=new Map,hc=new Map,fa=[],c2="mousedown mouseup touchcancel touchend touchstart auxclick dblclick pointercancel pointerdown pointerup dragend dragstart drop compositionend compositionstart keydown keypress keyup input textInput copy cut paste click change contextmenu reset".split(" ");function ey(e,t){switch(e){case"focusin":case"focusout":Ta=null;break;case"dragenter":case"dragleave":Aa=null;break;case"mouseover":case"mouseout":Ca=null;break;case"pointerover":case"pointerout":fc.delete(t.pointerId);break;case"gotpointercapture":case"lostpointercapture":hc.delete(t.pointerId)}}function Ll(e,t,n,i,s,a){return e===null||e.nativeEvent!==a?(e={blockedOn:t,domEventName:n,eventSystemFlags:i,nativeEvent:a,targetContainers:[s]},t!==null&&(t=Io(t),t!==null&&n1(t)),e):(e.eventSystemFlags|=i,t=e.targetContainers,s!==null&&t.indexOf(s)===-1&&t.push(s),e)}function u2(e,t,n,i,s){switch(t){case"focusin":return Ta=Ll(Ta,e,t,n,i,s),!0;case"dragenter":return Aa=Ll(Aa,e,t,n,i,s),!0;case"mouseover":return Ca=Ll(Ca,e,t,n,i,s),!0;case"pointerover":var a=s.pointerId;return fc.set(a,Ll(fc.get(a)||null,e,t,n,i,s)),!0;case"gotpointercapture":return a=s.pointerId,hc.set(a,Ll(hc.get(a)||null,e,t,n,i,s)),!0}return!1}function s1(e){var t=rr(e.target);if(t!==null){var n=pc(t);if(n!==null){if(t=n.tag,t===13){if(t=oy(n),t!==null){e.blockedOn=t,Ax(e.priority,function(){ty(n)});return}}else if(t===31){if(t=ly(n),t!==null){e.blockedOn=t,Ax(e.priority,function(){ty(n)});return}}else if(t===3&&n.stateNode.current.memoizedState.isDehydrated){e.blockedOn=n.tag===3?n.stateNode.containerInfo:null;return}}}e.blockedOn=null}function ad(e){if(e.blockedOn!==null)return!1;for(var t=e.targetContainers;0<t.length;){var n=Qm(e.nativeEvent);if(n===null){n=e.nativeEvent;var i=new n.constructor(n.type,n);em=i,n.target.dispatchEvent(i),em=null}else return t=Io(n),t!==null&&n1(t),e.blockedOn=n,!1;t.shift()}return!0}function ny(e,t,n){ad(e)&&n.delete(t)}function d2(){jm=!1,Ta!==null&&ad(Ta)&&(Ta=null),Aa!==null&&ad(Aa)&&(Aa=null),Ca!==null&&ad(Ca)&&(Ca=null),fc.forEach(ny),hc.forEach(ny)}function zu(e,t){e.blockedOn===t&&(e.blockedOn=null,jm||(jm=!0,an.unstable_scheduleCallback(an.unstable_NormalPriority,d2)))}var Hu=null;function iy(e){Hu!==e&&(Hu=e,an.unstable_scheduleCallback(an.unstable_NormalPriority,function(){Hu===e&&(Hu=null);for(var t=0;t<e.length;t+=3){var n=e[t],i=e[t+1],s=e[t+2];if(typeof i!="function"){if(Qg(i||n)===null)continue;break}var a=Io(n);a!==null&&(e.splice(t,3),t-=3,vm(a,{pending:!0,data:s,method:n.method,action:i},i,s))}}))}function Oo(e){function t(l){return zu(l,e)}Ta!==null&&zu(Ta,e),Aa!==null&&zu(Aa,e),Ca!==null&&zu(Ca,e),fc.forEach(t),hc.forEach(t);for(var n=0;n<fa.length;n++){var i=fa[n];i.blockedOn===e&&(i.blockedOn=null)}for(;0<fa.length&&(n=fa[0],n.blockedOn===null);)s1(n),n.blockedOn===null&&fa.shift();if(n=(e.ownerDocument||e).$$reactFormReplay,n!=null)for(i=0;i<n.length;i+=3){var s=n[i],a=n[i+1],r=s[$n]||null;if(typeof a=="function")r||iy(n);else if(r){var o=null;if(a&&a.hasAttribute("formAction")){if(s=a,r=a[$n]||null)o=r.formAction;else if(Qg(s)!==null)continue}else o=r.action;typeof o=="function"?n[i+1]=o:(n.splice(i,3),i-=3),iy(n)}}}function a1(){function e(a){a.canIntercept&&a.info==="react-transition"&&a.intercept({handler:function(){return new Promise(function(r){return s=r})},focusReset:"manual",scroll:"manual"})}function t(){s!==null&&(s(),s=null),i||setTimeout(n,20)}function n(){if(!i&&!navigation.transition){var a=navigation.currentEntry;a&&a.url!=null&&navigation.navigate(a.url,{state:a.getState(),info:"react-transition",history:"replace"})}}if(typeof navigation=="object"){var i=!1,s=null;return navigation.addEventListener("navigate",e),navigation.addEventListener("navigatesuccess",t),navigation.addEventListener("navigateerror",t),setTimeout(n,100),function(){i=!0,navigation.removeEventListener("navigate",e),navigation.removeEventListener("navigatesuccess",t),navigation.removeEventListener("navigateerror",t),s!==null&&(s(),s=null)}}}function jg(e){this._internalRoot=e}$d.prototype.render=jg.prototype.render=function(e){var t=this._internalRoot;if(t===null)throw Error(it(409));var n=t.current,i=fi();e1(n,i,e,t,null,null)};$d.prototype.unmount=jg.prototype.unmount=function(){var e=this._internalRoot;if(e!==null){this._internalRoot=null;var t=e.containerInfo;e1(e.current,2,null,e,null,null),Jd(),t[Uo]=null}};function $d(e){this._internalRoot=e}$d.prototype.unstable_scheduleHydration=function(e){if(e){var t=Sy();e={blockedOn:null,target:e,priority:t};for(var n=0;n<fa.length&&t!==0&&t<fa[n].priority;n++);fa.splice(n,0,e),n===0&&s1(e)}};var sy=ay.version;if(sy!=="19.3.1")throw Error(it(527,sy,"19.3.1"));pe.findDOMNode=function(e){var t=e._reactInternals;if(t===void 0)throw typeof e.render=="function"?Error(it(188)):(e=Object.keys(e).join(","),Error(it(268,e)));return e=fE(t),e=e!==null?cy(e):null,e=e===null?null:e.stateNode,e};var f2={bundleType:0,version:"19.3.1",rendererPackageName:"react-dom",currentDispatcherRef:zt,reconcilerVersion:"19.3.1"};if(typeof __REACT_DEVTOOLS_GLOBAL_HOOK__!="undefined"&&(Ol=__REACT_DEVTOOLS_GLOBAL_HOOK__,!Ol.isDisabled&&Ol.supportsFiber))try{mc=Ol.inject(f2),ui=Ol}catch{}var Ol;tf.createRoot=function(e,t){if(!ry(e))throw Error(it(299));var n=!1,i="",s=zb,a=Hb,r=Gb;return t!=null&&(t.unstable_strictMode===!0&&(n=!0),t.identifierPrefix!==void 0&&(i=t.identifierPrefix),t.onUncaughtError!==void 0&&(s=t.onUncaughtError),t.onCaughtError!==void 0&&(a=t.onCaughtError),t.onRecoverableError!==void 0&&(r=t.onRecoverableError)),t=$S(e,1,!1,null,null,n,i,null,s,a,r,a1),e[Uo]=t.current,Vg(e),new jg(t)};tf.hydrateRoot=function(e,t,n){if(!ry(e))throw Error(it(299));var i=!1,s="",a=zb,r=Hb,o=Gb,l=null;return n!=null&&(n.unstable_strictMode===!0&&(i=!0),n.identifierPrefix!==void 0&&(s=n.identifierPrefix),n.onUncaughtError!==void 0&&(a=n.onUncaughtError),n.onCaughtError!==void 0&&(r=n.onCaughtError),n.onRecoverableError!==void 0&&(o=n.onRecoverableError),n.formState!==void 0&&(l=n.formState)),t=$S(e,1,!0,t,n!=null?n:null,i,s,l,a,r,o,a1),t.context=t1(null),n=t.current,i=fi(),i=ng(i),s=ba(i),s.callback=null,Sa(n,s,i),n=i,t.current.lanes=n,vc(t,n),hs(t),e[Uo]=t.current,Vg(e),new $d(t)};tf.version="19.3.1"});var c1=As((EL,l1)=>{"use strict";function o1(){if(!(typeof __REACT_DEVTOOLS_GLOBAL_HOOK__=="undefined"||typeof __REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE!="function"))try{__REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE(o1)}catch(e){console.error(e)}}o1(),l1.exports=r1()});function d1(){try{let e=window.localStorage.getItem(u1);if(!e)return{};let t=JSON.parse(e);return t&&typeof t=="object"?t:{}}catch{return{}}}function h2(e){if(!e)return;let t=$g.get(e);if(t)return t;let n=d1()[e];if(typeof n=="string"&&n)return $g.set(e,n),n}function ps(e){if(!(!(e!=null&&e.id)||!e.state_token)){$g.set(e.id,e.state_token);try{let t=d1();delete t[e.id],t[e.id]=e.state_token;let n=Object.keys(t);if(n.length>20)for(let i of n.slice(0,n.length-20))delete t[i];window.localStorage.setItem(u1,JSON.stringify(t))}catch{}}}function f1(e,t=!1){let n={};t&&(n["Content-Type"]="application/json");let i=h2(e);return i&&i.length<=28e3&&(n["X-WorkPilot-State"]=i),n}async function ti(e,t,n="POST",i){let s=t!==void 0,a=f1(i,s),r=await fetch(e,{method:n,...Object.keys(a).length?{headers:a}:{},...s?{body:JSON.stringify(t)}:{}});if(!r.ok){let o=`Request failed (${r.status})`;try{o=(await r.json()).detail||o}catch{}throw new Error(o)}return r.json()}async function p2(e,t){var r,o;let n=await fetch("/api/sessions/stream",{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify(e)});if(!n.ok||!n.body)throw new Error(`Could not start simulation (${n.status}). Please retry.`);let i=n.body.getReader(),s=new TextDecoder,a="";for(;;){let{value:l,done:c}=await i.read();a+=s.decode(l,{stream:!c});let f;for(;(f=a.indexOf(`

`))>=0;){let p=a.slice(0,f);a=a.slice(f+2);let d=(r=p.split(`
`).find(b=>b.startsWith("event:")))==null?void 0:r.slice(6).trim(),h=(o=p.split(`
`).find(b=>b.startsWith("data:")))==null?void 0:o.slice(5).trim();if(!h)continue;let x=JSON.parse(h);if(d==="progress"&&t(x),d==="error")throw new Error(x.detail||"Scenario preparation failed. Please retry.");if(d==="done"){let b=x;return ps(b),await i.cancel(),b}}if(c)break}throw new Error("Scenario preparation connection closed. Please retry.")}var u1,$g,En,t0=Bi(()=>{"use strict";u1="workpilot_session_tokens_v1",$g=new Map;En={startStream:p2,start:async e=>{let t=await ti("/api/sessions",e);return ps(t),t},get:async e=>{let t=await ti(`/api/sessions/${e}`,void 0,"GET",e);return ps(t),t},respond:async(e,t,n)=>{let i=await ti(`/api/sessions/${e}/respond`,{event_id:t,text:n},"POST",e);return ps(i.session),i},respondStream:async(e,t,n,i)=>{var c,f,p;let s=await fetch(`/api/sessions/${e}/respond/stream`,{method:"POST",headers:f1(e,!0),body:JSON.stringify({event_id:t,text:n})});if(!s.ok){let d=`Request failed (${s.status})`;try{d=(await s.json()).detail||d}catch{}i.onError(d);return}if(!s.body){let d=await ti(`/api/sessions/${e}/respond`,{event_id:t,text:n},"POST",e);ps(d.session),i.onDone(d);return}let a=s.body.getReader(),r=new TextDecoder,o="",l=!1;for(;;){let{value:d,done:h}=await a.read();d&&(o+=r.decode(d,{stream:!h}));let x=o.indexOf(`

`);for(;x!==-1;){let b=o.slice(0,x);o=o.slice(x+2);let g="message",u="";for(let m of b.split(/\r?\n/))m.startsWith("event:")?g=m.slice(6).trim():m.startsWith("data:")&&(u+=m.slice(5).trim());if(u){let m=JSON.parse(u);if(g==="start")(c=i.onStart)==null||c.call(i,m);else if(g==="delta")(f=i.onDelta)==null||f.call(i,String(m.text||""));else if(g==="reset")(p=i.onReset)==null||p.call(i);else if(g==="done"){l=!0;let _=m;ps(_.session),i.onDone(_)}else g==="error"&&(l=!0,ps(m.session),i.onError(String(m.detail||"Generation failed"),m.session))}x=o.indexOf(`

`)}if(h)break}l||i.onError("Stream ended unexpectedly before completion.")},submitPlan:async(e,t)=>{let n=await ti(`/api/sessions/${e}/plan`,t,"POST",e);return ps(n.session),n},evaluate:async e=>{let t=await ti(`/api/sessions/${e}/evaluate`,void 0,"POST",e);return ps(t.session),t},llmStatus:()=>ti("/api/llm-status",void 0,"GET"),agentsStatus:()=>ti("/api/agents/status",void 0,"GET"),agentTraces:e=>ti(`/api/sessions/${e}/agent-traces`,void 0,"GET",e),smokeTest:()=>ti("/api/agents/smoke-test",void 0,"POST"),history:()=>ti("/api/history",void 0,"GET"),sessionsList:()=>ti("/api/sessions",void 0,"GET"),sessionAgentsStatus:e=>ti(`/api/sessions/${e}/agents-status`,void 0,"GET",e),retry:async e=>{let t=await ti(`/api/sessions/${e}/retry`,void 0,"POST",e);return ps(t.session),t}}});var Go,e0,n0,i0,s0,h1=Bi(()=>{"use strict";Go=e=>"generated_by"in e,e0=["Operations Associate","Project Coordinator","Customer Success Associate","Product Operations Associate","Business Analyst"],n0=["Software/SaaS","Retail","Healthcare administration","Logistics","Finance operations","E-commerce"],i0=["beginner","intermediate","high pressure"],s0=["customer escalation","missed deadline","budget reduction","team conflict","unexpected technical blocker","vendor failure","scope change","operational incident"]});var Li,ef,nf=Bi(()=>{"use strict";Li={scenario_director:{name:"Scenario Director",role:"Scenario designer",when:"When a simulation starts",contribution:"Creates the incident, constraints, timeline and conversation plan."},manager_agent:{name:"Manager Agent",role:"Your manager",when:"At the opening and during priority changes",contribution:"Sets business expectations and challenges your decisions."},teammate_agent:{name:"Teammate Agent",role:"Your colleague",when:"During operational discussions",contribution:"Raises dependencies, shares blockers and negotiates responsibilities."},client_agent:{name:"Client Agent",role:"Customer representative",when:"When customer impact or commitments arise",contribution:"Explains external concerns and asks for credible updates."},evaluator_agent:{name:"Evaluator Agent",role:"Independent reviewer",when:"After the conversation and plan",contribution:"Reviews your actual responses against the five workplace skills."}},ef=["scenario_director","manager_agent","teammate_agent","client_agent","evaluator_agent"]});function a0({onStart:e,loading:t,error:n,onHistory:i,onDemo:s,onSimulation:a,onBack:r,setupOnly:o=!1,progress:l}){let[c,f]=(0,w.useState)(null),[p,d]=(0,w.useState)("fast"),[h,x]=(0,w.useState)(e0[0]),[b,g]=(0,w.useState)(n0[0]),[u,m]=(0,w.useState)(i0[1]),[_,y]=(0,w.useState)(s0[7]),[E,A]=(0,w.useState)(null);(0,w.useEffect)(()=>{En.llmStatus().then(A).catch(()=>A(null))},[]);let v=E!=null&&E.models?E.models[p]:null,S=()=>{f("ai"),e({mode:"ai",speed_mode:p,role:h,industry:b,difficulty:u,scenario_type:_})},L={beginner:"Guided challenge with clear objectives and space to ask questions.",intermediate:"A realistic workday with competing priorities and stakeholder needs.","high pressure":"Time-sensitive decisions, ambiguity, and escalation risk."},N={"customer escalation":"Address a customer concern while aligning an internal response.","missed deadline":"Reset expectations and recover a delivery plan after a slip.","budget reduction":"Reprioritise work as available budget or capacity changes.","team conflict":"Bring different viewpoints together around a workable decision.","unexpected technical blocker":"Protect delivery when a critical technical issue emerges.","vendor failure":"Manage delivery risk when an external partner misses a commitment.","scope change":"Assess a new request against impact, time, and current commitments.","operational incident":"Coordinate a calm, structured response to a live issue."};return w.default.createElement("div",{className:o?"card simulation-setup":"card center landing-card"},!o&&w.default.createElement(w.default.Fragment,null,w.default.createElement("div",{className:"landing-hero"},w.default.createElement("span",{className:"eyebrow"},w.default.createElement("i",{className:"status-spark"})," WORKPILOT V3 \xB7 WORKPLACE SIMULATOR"),w.default.createElement("h1",{className:"logo"},"Practice real decisions",w.default.createElement("br",null),w.default.createElement("span",null,"before they count.")),w.default.createElement("p",{className:"tagline"},"WorkPilot places you in a realistic workplace challenge. Respond to AI stakeholders, adapt as the situation changes, and review your decisions."),w.default.createElement("div",{className:"hero-actions"},w.default.createElement("button",{className:"btn primary",disabled:t,onClick:a},"Open simulation"),w.default.createElement("button",{className:"btn hero-secondary",disabled:t,onClick:s},"Try interactive demo")),w.default.createElement("p",{className:"hero-note"},"Fast Mode uses five concise turns. Full Mode adds more detail and can include extra turns."),t&&c==="ai"&&w.default.createElement(p1,{progress:l}),n&&w.default.createElement("div",{className:"alert error",role:"alert"},n),E&&!E.connected&&w.default.createElement("p",{className:"hero-note"},"Live AI is unavailable. Explore the interactive demo or open settings for connection details."),w.default.createElement("div",{className:"landing-proof"},w.default.createElement("span",null,"01 ",w.default.createElement("b",null,"Understand the challenge")),w.default.createElement("span",null,"02 ",w.default.createElement("b",null,"Decide with stakeholders")),w.default.createElement("span",null,"03 ",w.default.createElement("b",null,"Review your skills")))),w.default.createElement("details",{className:"landing-guide"},w.default.createElement("summary",null,"Meet the five agents ",w.default.createElement("span",null,"Roles and contributions")),w.default.createElement("div",{className:"guide-list"},ef.map(O=>w.default.createElement("div",{key:O},w.default.createElement("strong",null,Li[O].name),w.default.createElement("small",null,Li[O].role," \xB7 ",Li[O].when),w.default.createElement("p",null,Li[O].contribution)))))),o&&w.default.createElement(w.default.Fragment,null,w.default.createElement("div",{className:"setup-intro"},w.default.createElement("span",{className:"eyebrow"},"WORKPLACE SIMULATION"),w.default.createElement("h1",null,"Prepare your simulation"),w.default.createElement("p",null,"Choose your workplace challenge and start when you are ready.")),w.default.createElement("div",{className:"simulation-settings"},w.default.createElement("div",{className:"panel setup-panel"},w.default.createElement("div",{className:"setup-heading"},w.default.createElement("div",null,w.default.createElement("span",{className:"eyebrow"},"YOUR NEXT CHALLENGE"),w.default.createElement("h2",null,"Simulation settings")),w.default.createElement("span",{className:"live-tag"},"LIVE AI")),E&&w.default.createElement("p",{className:"meta"},E.connected?`LLM configured (${v?`${v.scenario} / ${v.stakeholder}`:`model: ${E.model}`}). Every scenario and stakeholder message is generated live.`:`AI mode unavailable: ${E.note}`),w.default.createElement("div",{className:"wo-speed-row",role:"group","aria-label":"Simulation speed mode"},w.default.createElement("button",{type:"button",className:"wo-speed-btn"+(p==="fast"?" active":""),onClick:()=>d("fast"),disabled:t},w.default.createElement("strong",null,w.default.createElement("span",{className:"mode-index"},"01")," Fast Mode"),w.default.createElement("span",null,"Low-latency streaming \xB7 5 concise turns \xB7 full evaluation")),w.default.createElement("button",{type:"button",className:"wo-speed-btn"+(p==="full"?" active":""),onClick:()=>d("full"),disabled:t},w.default.createElement("strong",null,w.default.createElement("span",{className:"mode-index"},"02")," Full Mode"),w.default.createElement("span",null,"Richer scenario \xB7 detailed dialogue \xB7 deeper evaluation"))),w.default.createElement("div",{className:"grid2"},w.default.createElement("div",null,w.default.createElement("label",null,"Job role"),w.default.createElement("select",{value:h,onChange:O=>x(O.target.value)},e0.map(O=>w.default.createElement("option",{key:O},O)))),w.default.createElement("div",null,w.default.createElement("label",null,"Industry"),w.default.createElement("select",{value:b,onChange:O=>g(O.target.value)},n0.map(O=>w.default.createElement("option",{key:O},O)))),w.default.createElement("div",null,w.default.createElement("label",null,"Difficulty"),w.default.createElement("select",{value:u,onChange:O=>m(O.target.value)},i0.map(O=>w.default.createElement("option",{key:O},O)))),w.default.createElement("div",null,w.default.createElement("label",null,"Scenario type"),w.default.createElement("select",{value:_,onChange:O=>y(O.target.value)},s0.map(O=>w.default.createElement("option",{key:O},O))))),w.default.createElement("div",{className:"choice-context","aria-live":"polite"},w.default.createElement("div",null,w.default.createElement("span",{className:"choice-symbol"},u==="beginner"?"01":u==="intermediate"?"02":"03"),w.default.createElement("span",null,w.default.createElement("strong",null,u.replace(/\b\w/g,O=>O.toUpperCase())," level"),w.default.createElement("small",null,L[u]))),w.default.createElement("div",null,w.default.createElement("span",{className:"choice-symbol"},"\u2197"),w.default.createElement("span",null,w.default.createElement("strong",null,_.replace(/\b\w/g,O=>O.toUpperCase())),w.default.createElement("small",null,N[_])))),w.default.createElement("div",{className:"selection-note"},p==="fast"?"Fast Mode optimizes prompts, token budgets, and streaming for immediate stakeholder replies.":"Full Mode generates extended scenarios (5\u20137 turns), richer stakeholder replies, and higher-reasoning evaluation."),w.default.createElement("button",{className:"btn primary start-button",disabled:t||(E?!E.connected:!1),onClick:S},t&&c==="ai"?"Preparing simulation\u2026":"Start with these settings"),E&&!E.connected&&w.default.createElement("p",{className:"note"},"Start the Demo Mode below, or configure LLM_API_KEY on the server."))),t&&w.default.createElement("div",{className:"setup-progress"},w.default.createElement(p1,{progress:l})),n&&w.default.createElement("div",{className:"alert error",role:"alert"},n),w.default.createElement("button",{className:"btn ghost",onClick:r,disabled:t},"Back to home")),!o&&w.default.createElement("button",{className:"btn ghost",onClick:i},"View simulation history"))}function p1({progress:e}){var s,a;let[t]=(0,w.useState)(()=>Date.now()),[n,i]=(0,w.useState)(0);return(0,w.useEffect)(()=>{let r=window.setInterval(()=>i(Math.floor((Date.now()-t)/1e3)),1e3);return()=>window.clearInterval(r)},[t]),w.default.createElement("div",{className:"generation-progress",role:"status","aria-live":"polite"},w.default.createElement("span",{className:"progress-spinner","aria-hidden":"true"}),w.default.createElement("div",null,w.default.createElement("strong",null,(s=e==null?void 0:e.title)!=null?s:"Connecting to scenario preparation"),w.default.createElement("small",null,(a=e==null?void 0:e.detail)!=null?a:"Waiting for the server to accept your request.")),w.default.createElement("span",{className:"elapsed"},n,"s elapsed"))}function m1({briefing:e,onBegin:t,mode:n,speedMode:i,context:s}){return w.default.createElement("div",{className:"card briefing-card"},w.default.createElement("span",{className:"eyebrow"},"SIMULATION BRIEFING \xB7 STEP 01"),w.default.createElement("h1",null,"Here\u2019s the situation."),w.default.createElement("p",{className:"meta"},w.default.createElement("span",{className:"badge "+(n==="ai"?"ok":"warn")},n==="ai"?"AI SIMULATION \u2014 generated live by the Scenario Director":"DEMO MODE \u2014 fixed deterministic scenario"),n==="ai"&&w.default.createElement(w.default.Fragment,null," ",w.default.createElement("span",{className:"badge"},i==="fast"?"FAST MODE":"FULL MODE"))),w.default.createElement("div",{className:"panel"},w.default.createElement("div",{className:"meta"},e.company," \xB7 ",e.product),w.default.createElement("strong",null,e.role," \u2014 ",e.scenario),w.default.createElement("pre",{className:"briefing-text"},e.text),w.default.createElement("div",{className:"meta"},"\u2014 ",e.manager)),s&&w.default.createElement(g1,{context:s}),w.default.createElement("button",{className:"btn primary",onClick:t},"Begin conversation"))}function g1({context:e}){let t=e.timeline,n=(t==null?void 0:t.deadline_relation)==="same"?"Recovery and SLA deadlines coincide.":(t==null?void 0:t.deadline_relation)==="recovery_before_sla"?"Recovery target is before the SLA breach.":"Recovery target is after the SLA breach.",i=s=>s.replace("T"," ");return w.default.createElement("div",{className:"panel small scenario-context"},w.default.createElement("strong",null,"Scenario context"),w.default.createElement("p",{className:"meta"},e.company," (",e.industry,") \xB7 ",e.job_role," \xB7 difficulty: ",e.difficulty," \xB7 type: ",e.scenario_type),w.default.createElement("p",null,e.central_problem),w.default.createElement("ul",null,e.constraints.map((s,a)=>w.default.createElement("li",{key:a},s))),w.default.createElement("p",{className:"meta"},"Deadline: ",e.key_deadline),t&&w.default.createElement("div",{className:"timeline-facts"},w.default.createElement("strong",null,"Scenario timeline \xB7 ",t.timezone),w.default.createElement("dl",null,w.default.createElement("dt",null,"Incident began"),w.default.createElement("dd",null,i(t.incident_started_at)),w.default.createElement("dt",null,"Current scenario time"),w.default.createElement("dd",null,i(t.current_time)),w.default.createElement("dt",null,"SLA breach"),w.default.createElement("dd",null,i(t.sla_deadline)," \xB7 ",t.sla_minutes_remaining," min left"),w.default.createElement("dt",null,"Recovery target"),w.default.createElement("dd",null,i(t.recovery_deadline)," \xB7 ",t.recovery_minutes_remaining," min left")),w.default.createElement("p",null,n," ",t.deadline_relationship),w.default.createElement("p",null,w.default.createElement("strong",null,"Business impact")," \xB7 ",t.business_impact)),w.default.createElement("p",{className:"meta"},"Stakeholders: ",e.manager," (manager) \xB7 ",e.teammate," (teammate) \xB7 ",e.client," (client)"),w.default.createElement("p",{className:"meta"},"Final deliverable: ",e.final_deliverable))}function v1({session:e,currentEvent:t,onReplied:n,onFinish:i,onRetry:s,onBusy:a,onStreamingAgent:r,onStreamingResponse:o,onComposing:l,onSessionPatch:c,retrying:f,retryError:p}){var q,R,G;let d=(q=e.total)!=null?q:e.events.length,[h,x]=(0,w.useState)(""),[b,g]=(0,w.useState)(!1),[u,m]=(0,w.useState)(null),[_,y]=(0,w.useState)(null),[E,A]=(0,w.useState)(null),[v,S]=(0,w.useState)(""),L=!!h.trim()&&!b&&!!t;if((0,w.useEffect)(()=>(l==null||l(L),()=>l==null?void 0:l(!1)),[L,l]),e.mode==="ai"&&e.answered<d&&(!t||((R=e.responses)!=null?R:[]).some(B=>B.event_id===t.id)))return w.default.createElement("div",{className:"card"},w.default.createElement("h2",null,"Your reply was saved"),w.default.createElement("p",null,"The next stakeholder response still needs to be generated. Retry to continue from your saved reply."),p&&w.default.createElement("div",{className:"alert error",role:"alert"},p),w.default.createElement("button",{className:"btn primary",onClick:s,disabled:f},f?"Generating response\u2026":"Retry stakeholder response"));if(!t)return w.default.createElement("div",{className:"card center"},w.default.createElement("h2",null,"Conversations complete"),w.default.createElement("p",null,"You answered all ",d," messages. Next: your recovery plan."),w.default.createElement("button",{className:"btn primary",onClick:i},"Continue to recovery plan"));let O=async()=>{let B=h.trim();if(!B){m("Write a reply before sending.");return}g(!0),m(null),y(B),A(null),S(""),a==null||a(!0);try{await En.respondStream(e.id,t.id,B,{onStart:F=>{A(F),r==null||r(F.agent)},onDelta:F=>{o==null||o(!0),S(at=>at+F)},onReset:()=>{o==null||o(!1),S("")},onDone:F=>{x(""),y(null),A(null),S(""),r==null||r(null),n(F.session,F.next_event)},onError:(F,at)=>{y(null),A(null),S(""),r==null||r(null),at&&(c==null||c(at)),m(F)}})}catch(F){y(null),A(null),S(""),r==null||r(null),m(F.message)}finally{g(!1),a==null||a(!1)}},P={};for(let B of(G=e.responses)!=null?G:[])P[B.event_id]=B.text;return w.default.createElement("div",{className:"chat-layout single"},w.default.createElement("div",{className:"card chat-main"},w.default.createElement("div",{className:"progress",role:"progressbar"},"Message ",e.answered+1," of ",d,e.mode==="ai"&&w.default.createElement("span",{className:"meta"}," \xB7 ",e.speed_mode==="fast"?"Fast Mode":"Full Mode"),w.default.createElement("span",{className:"meter"},w.default.createElement("span",{style:{width:`${e.answered/Math.max(d,1)*100}%`}}))),w.default.createElement("div",{className:"current-objective"},w.default.createElement("span",{className:"eyebrow"},"CURRENT OBJECTIVE"),w.default.createElement("strong",null,t.prompt)),e.answered>0&&w.default.createElement("details",{key:t.id,className:"conversation-history"},w.default.createElement("summary",null,"Earlier exchanges (",e.answered,")"),e.events.slice(0,e.answered).map(B=>w.default.createElement(w.default.Fragment,{key:B.id},w.default.createElement("div",{className:"message other"},w.default.createElement("div",{className:"who"},B.speaker," ",w.default.createElement("span",{className:"meta"},"\xB7 ",B.channel)),w.default.createElement("p",null,B.text)),P[B.id]&&w.default.createElement("div",{className:"message self"},w.default.createElement("div",{className:"who"},"You ",w.default.createElement("span",{className:"meta"},"\xB7 reply")),w.default.createElement("p",null,P[B.id]))))),w.default.createElement("div",{className:"message other"+(b?"":" active-msg")},w.default.createElement("div",{className:"who"},t.speaker," ",w.default.createElement("span",{className:"meta"},"\xB7 ",t.channel)),w.default.createElement("p",null,t.text)),_&&w.default.createElement("div",{className:"message self"},w.default.createElement("div",{className:"who"},"You ",w.default.createElement("span",{className:"meta"},"\xB7 reply")),w.default.createElement("p",null,_)),b&&w.default.createElement("div",{className:"message other streaming active-msg","aria-live":"polite"},w.default.createElement("div",{className:"who"},E?E.speaker:e.mode==="ai"?"Next stakeholder":t.speaker,w.default.createElement("span",{className:"meta"}," \xB7 typing"),w.default.createElement("span",{className:"wo-typing-dots","aria-hidden":"true"},w.default.createElement("span",null),w.default.createElement("span",null),w.default.createElement("span",null))),v?w.default.createElement("p",{className:"wo-stream-text"},v,w.default.createElement("span",{className:"wo-stream-cursor","aria-hidden":"true"})):w.default.createElement("p",{className:"meta"},e.mode==="ai"?"Preparing response\u2026":"\u2026")),u&&w.default.createElement("div",{className:"alert error",role:"alert"},u),u&&e.mode==="ai"&&s&&w.default.createElement("button",{className:"btn",onClick:s,disabled:b},"Retry agent generation (your answer is kept)"),w.default.createElement("div",{className:"wo-composer"},w.default.createElement("div",{className:"wo-composer-head"},w.default.createElement("span",{className:"wo-mention-pill"},"@",t.speaker.split(" (")[0]),w.default.createElement("label",{className:"prompt",htmlFor:"reply"},"Your reply")),w.default.createElement("textarea",{id:"reply",value:h,onChange:B=>x(B.target.value),rows:3,placeholder:`Reply to ${t.speaker.split(" (")[0]}\u2026`,disabled:b}),w.default.createElement("div",{className:"wo-composer-foot"},w.default.createElement("span",{className:"meta"},"Be concrete about owners, timelines, and trade-offs."),w.default.createElement("button",{className:"btn primary",onClick:O,disabled:b},b?e.mode==="ai"?"Stakeholder responding\u2026":"Sending\u2026":"Send reply"))),e.blueprint&&w.default.createElement("details",{className:"context-disclosure"},w.default.createElement("summary",null,"Scenario constraints and timeline"),w.default.createElement(g1,{context:e.blueprint}))))}function x1({session:e,onSubmitted:t,onEvaluate:n,report:i,externalError:s}){var b,g;let[a,r]=(0,w.useState)((b=e.plan)!=null?b:x2(e)),[o,l]=(0,w.useState)(null),[c,f]=(0,w.useState)(null),p=e.luxor_result,d=(u,m)=>{var A;let _=(A=a.tasks[u])==null?void 0:A.title,y=m.title,E=a.tasks.map((v,S)=>S===u?{...v,...m}:y!==void 0&&_&&y!==_&&v.depends_on.includes(_)?{...v,depends_on:v.depends_on.map(L=>L===_?y:L)}:v);r({...a,tasks:E})},h=async()=>{l("submit"),f(null);try{let u=await En.submitPlan(e.id,a);t(u.session,u.luxor_result)}catch(u){f(u.message)}finally{l(null)}},x=async()=>{l("eval"),f(null);try{await n()}catch(u){f(u.message)}finally{l(null)}};return w.default.createElement("div",{className:"card"},w.default.createElement("h2",null,e.mode==="ai"?"Action & Recovery Plan":"Launch Recovery Plan"),w.default.createElement("p",{className:"meta"},e.mode==="ai"&&e.blueprint?`Deliverable: ${e.blueprint.final_deliverable} \u2014 validated in the sandbox.`:"Structured plan \u2014 the sandbox will check owners, deadlines, priorities, dependencies and schedule consistency."),w.default.createElement("label",null,e.mode==="ai"?"Target completion / launch date":"Launch date"),((g=e.blueprint)==null?void 0:g.timeline)&&w.default.createElement("p",{className:"meta"},"Scenario recovery target: ",e.blueprint.timeline.recovery_deadline," (",e.blueprint.timeline.timezone,"). Set task dates to fit your plan."),w.default.createElement("input",{type:"date",value:a.launch_date,onChange:u=>r({...a,launch_date:u.target.value})}),a.tasks.map((u,m)=>w.default.createElement("fieldset",{className:"task",key:m},w.default.createElement("legend",null,"Task ",m+1),w.default.createElement("label",null,"What needs doing?"),w.default.createElement("input",{value:u.title,onChange:_=>d(m,{title:_.target.value}),placeholder:"e.g. Fix migration script (blocker)"}),w.default.createElement("div",{className:"grid2"},w.default.createElement("div",null,w.default.createElement("label",null,"Owner"),w.default.createElement("input",{value:u.owner,onChange:_=>d(m,{owner:_.target.value}),placeholder:"Who owns it?"})),w.default.createElement("div",null,w.default.createElement("label",null,"Deadline"),w.default.createElement("input",{type:"date",value:u.deadline,onChange:_=>d(m,{deadline:_.target.value})}))),w.default.createElement("label",null,"Priority"),w.default.createElement("select",{value:u.priority,onChange:_=>d(m,{priority:_.target.value})},w.default.createElement("option",{value:"high"},"high"),w.default.createElement("option",{value:"medium"},"medium"),w.default.createElement("option",{value:"low"},"low")),w.default.createElement("label",null,"Depends on (must finish before this task)"),a.tasks.filter(_=>_.title!==u.title).length===0&&w.default.createElement("p",{className:"meta"},"No other tasks to depend on yet."),a.tasks.map((_,y)=>{if(!_.title||y===m)return null;let E=u.depends_on.includes(_.title),A=!E&&_2(a.tasks,m,_.title),v=E&&_.deadline&&u.deadline&&_.deadline>=u.deadline;return w.default.createElement("label",{className:"check",key:y},w.default.createElement("input",{type:"checkbox",checked:E,disabled:A,onChange:S=>{let L=S.target.checked?[...u.depends_on,_.title]:u.depends_on.filter(N=>N!==_.title);d(m,{depends_on:L})}})," ",_.title,A&&w.default.createElement("span",{className:"meta"}," (blocked: circular dependency)"),v&&w.default.createElement("span",{className:"bad-text"}," (due ",_.deadline," \u2014 must be before ",u.deadline,")"))}))),w.default.createElement("button",{className:"btn ghost",onClick:()=>r({...a,tasks:[...a.tasks,m2()]})},"+ Add task"),a.tasks.length>1&&w.default.createElement("button",{className:"btn ghost",onClick:()=>r({...a,tasks:a.tasks.slice(0,-1)})},"\u2212 Remove last task"),w.default.createElement("label",{className:"check"},w.default.createElement("input",{type:"checkbox",checked:a.stakeholder_communication,onChange:u=>r({...a,stakeholder_communication:u.target.checked})}),"Plan includes briefing stakeholders (client, leadership)"),w.default.createElement("label",null,"Risk / contingency note"),w.default.createElement("textarea",{rows:2,value:a.risk_note,onChange:u=>r({...a,risk_note:u.target.value}),placeholder:"What's the fallback if the fix slips?"}),c&&w.default.createElement("div",{className:"alert error",role:"alert"},c),s&&w.default.createElement("div",{className:"alert error",role:"alert"},s," You can retry the assessment."),p?w.default.createElement(w.default.Fragment,null,w.default.createElement(y2,{lux:p}),!i&&w.default.createElement("div",{style:{display:"flex",gap:"0.75rem",flexWrap:"wrap",alignItems:"center"}},w.default.createElement("button",{className:p.validation.passed?"btn ghost":"btn primary",onClick:h,disabled:o!==null},o==="submit"?"Validating in sandbox\u2026":"Re-run sandbox validation"),w.default.createElement("button",{className:p.validation.passed?"btn primary":"btn ghost",onClick:x,disabled:o!==null},o==="eval"?e.mode==="ai"?"Evaluator Agent assessing\u2026":"Evaluating\u2026":"Get my performance report"))):w.default.createElement("button",{className:"btn primary",onClick:h,disabled:o==="submit"},o==="submit"?"Validating in sandbox\u2026":"Submit plan \u2192 run sandbox validation"))}function y2({lux:e}){let t=e.validation;return w.default.createElement("div",{className:"panel luxor","aria-live":"polite"},w.default.createElement("strong",null,"\u{1F9EA} Sandbox execution \u2014 ",e.status)," ",w.default.createElement("span",{className:"badge "+(e.execution.verified?"ok":"warn")},e.execution.verified?"Luxor Sandbox (live)":"LOCAL FALLBACK RUNNER \u2014 not the real Luxor service (no API key configured)"),w.default.createElement("p",{className:"mono"},"session: ",e.execution.session_id),w.default.createElement("p",{className:t.passed?"ok-text":"bad-text"},t.summary),t.findings.length>0?w.default.createElement("ul",{className:"findings"},t.findings.map((n,i)=>w.default.createElement("li",{key:i,className:n.severity},w.default.createElement("span",{className:"badge"},n.severity)," ",n.message))):w.default.createElement("p",{className:"meta"},"No findings \u2014 the plan passed all checks."))}function _1({report:e,onRestart:t,onHistory:n}){var i,s;return w.default.createElement("div",{className:"card report-card"},w.default.createElement("div",{className:"report-hero"},w.default.createElement("div",null,w.default.createElement("span",{className:"eyebrow"},"WORKPILOT \xB7 PERFORMANCE REVIEW"),w.default.createElement("h1",null,"Performance report"),w.default.createElement("p",{className:"meta"},Go(e)?e.overall!=null?`Overall ${e.overall.toFixed(1)} / 5`:"Overall: not enough assessed dimensions":`Overall ${e.overall.toFixed(1)} / 5`," \u2014 simulation exercise only"),Go(e)&&e.overall_summary&&w.default.createElement("p",null,e.overall_summary)),w.default.createElement("div",{className:"overall-score"},w.default.createElement("strong",null,e.overall==null?"\u2014":e.overall.toFixed(1)),w.default.createElement("span",null,e.overall==null?"NOT ASSESSED":"OUT OF 5"),w.default.createElement("div",{className:"score-track"},w.default.createElement("i",{style:{width:`${Math.max(0,Math.min(100,((i=e.overall)!=null?i:0)*20))}%`}})))),w.default.createElement("section",{className:"report-section"},w.default.createElement("span",{className:"eyebrow"},"CORE COMPETENCIES"),w.default.createElement("h2",null,"How you showed up"),w.default.createElement("div",{className:"competency-grid"},Go(e)?e.dimensions.map(a=>w.default.createElement(S2,{key:a.dimension,d:a})):e.dimensions.map(a=>w.default.createElement(b2,{key:a.dimension,d:a})))),w.default.createElement("div",{className:"report-insights"},w.default.createElement("section",{className:"insight-panel"},w.default.createElement("h3",null,"Strengths"),w.default.createElement("ul",null,e.strengths.map(a=>w.default.createElement("li",{key:a},a))),!Go(e)&&((s=e.stretch_opportunities)!=null&&s.length)?w.default.createElement(w.default.Fragment,null,w.default.createElement("h3",null,"Stretch opportunities"),w.default.createElement("ul",null,e.stretch_opportunities.map(a=>w.default.createElement("li",{key:a},a)))):null,w.default.createElement("h3",null,"Areas for improvement"),w.default.createElement("ul",null,e.areas_for_improvement.map(a=>w.default.createElement("li",{key:a},a))),!Go(e)&&e.improvement_note?w.default.createElement("p",{className:"note"},e.improvement_note):null),w.default.createElement("section",{className:"insight-panel next-challenge"},w.default.createElement("h3",null,"Recommended next challenge"),w.default.createElement("p",null,e.recommended_next_challenge))),w.default.createElement("div",{className:"panel small"},w.default.createElement("strong",null,"Plan validation (separate from skill scores):")," ",e.plan_validation.passed?"passed":"failed"," \u2014 ",e.plan_validation.summary,!e.plan_validation.verified&&w.default.createElement("span",{className:"meta"}," (local fallback sandbox, not the real Luxor service)")),w.default.createElement("div",{className:"alert disclaimer"},e.disclaimer),w.default.createElement("button",{className:"btn primary",onClick:t},"Start a new simulation")," ",w.default.createElement("button",{className:"btn ghost",onClick:n},"Compare with history"))}function y1({score:e}){let t=e!=null?e:0;return w.default.createElement("span",{className:"score","aria-label":e==null?"not assessed":`score ${e} out of 5`},[1,2,3,4,5].map(n=>w.default.createElement("span",{key:n,className:n<=t?"star on":"star"},"\u2605")))}function b2({d:e}){return w.default.createElement("div",{className:"dim competency-card"},w.default.createElement("div",{className:"dim-head"},w.default.createElement("strong",null,e.dimension[0].toUpperCase()+e.dimension.slice(1)),w.default.createElement(y1,{score:e.score})),e.evidence.map((t,n)=>w.default.createElement("blockquote",{key:n},"\u201C",t.quote,"\u201D",w.default.createElement("footer",null,"\u2014 from ",t.source))),e.notes&&w.default.createElement("p",{className:"note"},e.notes))}function S2({d:e}){return w.default.createElement("div",{className:"dim competency-card"},w.default.createElement("div",{className:"dim-head"},w.default.createElement("strong",null,e.dimension[0].toUpperCase()+e.dimension.slice(1)),e.assessed?w.default.createElement(y1,{score:e.score}):w.default.createElement("span",{className:"badge warn"},"Not assessed")),w.default.createElement("p",null,e.explanation),e.what_went_well&&w.default.createElement("p",{className:"note"},w.default.createElement("strong",null,"What went well")," \xB7 ",e.what_went_well),e.what_to_improve&&w.default.createElement("p",{className:"note"},w.default.createElement("strong",null,"To improve")," \xB7 ",e.what_to_improve),e.recommendation&&w.default.createElement("p",{className:"note"},w.default.createElement("strong",null,"Recommendation")," \xB7 ",e.recommendation))}function b1({onBack:e,onOpen:t}){let[n,i]=(0,w.useState)(null),[s,a]=(0,w.useState)(null);return(0,w.useEffect)(()=>{En.history().then(r=>i(r.sessions)).catch(r=>a(r.message))},[]),w.default.createElement("div",{className:"card"},w.default.createElement("h2",null,"Simulation History"),w.default.createElement("p",{className:"meta"},"Compare your previous attempts. Scores are simulation feedback only and do not predict real hiring success."),s&&w.default.createElement("div",{className:"alert error",role:"alert"},s),n?n.length===0?w.default.createElement("p",{className:"meta"},"No simulations yet."):w.default.createElement("table",{className:"history-table"},w.default.createElement("thead",null,w.default.createElement("tr",null,w.default.createElement("th",null,"When"),w.default.createElement("th",null,"Mode"),w.default.createElement("th",null,"Session"),w.default.createElement("th",null,"Overall"),w.default.createElement("th",null,"Ownership"),w.default.createElement("th",null,"Priorit."),w.default.createElement("th",null,"Comm."),w.default.createElement("th",null,"Collab."),w.default.createElement("th",null,"Adapt."),w.default.createElement("th",null))),w.default.createElement("tbody",null,n.map(r=>w.default.createElement("tr",{key:r.id},w.default.createElement("td",null,new Date(r.created_at*1e3).toLocaleString()),w.default.createElement("td",null,w.default.createElement("span",{className:"badge "+(r.mode==="ai"?"ok":"warn")},r.mode==="ai"?"AI":"DEMO")),w.default.createElement("td",{className:"mono"},r.id),w.default.createElement("td",null,r.overall!=null?r.overall.toFixed(1):"\u2014"),["ownership","prioritisation","communication","collaboration","adaptability"].map(o=>{var l;return w.default.createElement("td",{key:o},r.dimensions&&(l=r.dimensions[o])!=null?l:"\u2014")}),w.default.createElement("td",null,r.stage==="report"&&w.default.createElement("button",{className:"btn ghost",onClick:()=>t(r.id)},"Open report")))))):w.default.createElement("p",{className:"meta"},"Loading\u2026"),w.default.createElement("button",{className:"btn ghost",onClick:e},"Back"))}var w,m2,g2,v2,x2,_2,S1=Bi(()=>{"use strict";w=tr(Cs());h1();t0();nf();m2=()=>({title:"",owner:"",deadline:"",priority:"high",depends_on:[]}),g2=()=>({launch_date:"2026-12-23",tasks:[{title:"Fix migration script (blocker)",owner:"Dev",deadline:"2026-12-18",priority:"high",depends_on:[]},{title:"Re-run QA on migration",owner:"Dev",deadline:"2026-12-20",priority:"high",depends_on:["Fix migration script (blocker)"]},{title:"Brief Halvorsen on status",owner:"Me",deadline:"2026-12-16",priority:"medium",depends_on:[]}],stakeholder_communication:!0,risk_note:""}),v2=(e,t=72)=>{let n=(e||"").trim().replace(/\s+/g," ");if(!n)return"Resolve critical action item";if(n.length<=t)return n.replace(/[.,;:\s]+$/,"");let i=n.slice(0,t),s=i.lastIndexOf(" "),a=s>24?i.slice(0,s):i;return a.replace(/(?:,|\band\b|\bor\b|\bwith\b|\bto\b|\bfor\b|[.,;:\s])+$/i,"").trim()||a.trim()},x2=e=>{var t,n;if(e.mode==="ai"&&e.blueprint){let i=`Align stakeholders (${e.blueprint.manager} & ${e.blueprint.client})`,s=v2(e.blueprint.final_deliverable);return{launch_date:(n=(t=e.blueprint.timeline)==null?void 0:t.recovery_deadline.slice(0,10))!=null?n:"",tasks:[{title:i,owner:"Me",deadline:"",priority:"high",depends_on:[]},{title:s===i?`${s} (final deliverable)`:s,owner:e.blueprint.teammate||"Me",deadline:"",priority:"high",depends_on:[i]}],stakeholder_communication:!0,risk_note:""}}return g2()},_2=(e,t,n)=>{var o;let i=(o=e[t])==null?void 0:o.title;if(!i||!n)return!1;if(n===i)return!0;let s=new Map;for(let l of e)l.title&&s.set(l.title,l.depends_on||[]);let a=new Set,r=[n];for(;r.length>0;){let l=r.pop();if(l===i)return!0;if(!a.has(l)){a.add(l);for(let c of s.get(l)||[])a.has(c)||r.push(c)}}return!1}});function M1({onExit:e,onStart:t,onFixedDemo:n,loading:i,error:s}){let[a,r]=(0,Rt.useState)(0);return Rt.default.createElement("section",{className:"card tour-card","aria-label":"Interactive guided demo"},Rt.default.createElement("div",{className:"tour-top"},Rt.default.createElement("span",{className:"live-tag"},"DEMO MODE \xB7 EXAMPLE"),Rt.default.createElement("button",{className:"btn ghost",onClick:e},"Skip demo")),Rt.default.createElement("div",{className:"tour-progress","aria-label":`Step ${a+1} of ${Tc.length}`},Tc.map((o,l)=>Rt.default.createElement("span",{key:o,className:l<=a?"filled":""}))),Rt.default.createElement("span",{className:"eyebrow"},"GUIDED WALKTHROUGH \xB7 ",a+1," OF ",Tc.length),Rt.default.createElement("h1",null,Tc[a]),a===0&&Rt.default.createElement(Rt.default.Fragment,null,Rt.default.createElement("p",null,"You are the operations coordinator for a data centre. A service outage is affecting customers. Your job is to coordinate recovery and communicate the plan."),Rt.default.createElement("div",{className:"tour-example"},Rt.default.createElement("strong",null,"Example incident"),Rt.default.createElement("p",null,"Current time: 09:00 UTC. The internal recovery target is 15:00 UTC; the customer SLA expires at 17:00 UTC. The earlier target leaves time for verification."))),a===1&&Rt.default.createElement(Rt.default.Fragment,null,Rt.default.createElement("p",null,"Three stakeholders speak with you. The Director prepares the scenario; the Evaluator reviews your decisions at the end."),Rt.default.createElement("div",{className:"guide-list"},ef.map(o=>Rt.default.createElement("div",{key:o},Rt.default.createElement("strong",null,Li[o].name),Rt.default.createElement("small",null,Li[o].role," \xB7 ",Li[o].when),Rt.default.createElement("p",null,Li[o].contribution))))),a===2&&Rt.default.createElement(Rt.default.Fragment,null,Rt.default.createElement("p",null,"Consider who owns each action and how customers will be kept informed. This is an example response; you can continue when ready."),Rt.default.createElement("div",{className:"tour-example"},Rt.default.createElement("span",{className:"eyebrow"},"EXAMPLE \xB7 YOUR RESPONSE"),Rt.default.createElement("p",null,M2))),a===3&&Rt.default.createElement(Rt.default.Fragment,null,Rt.default.createElement("p",null,"A stakeholder can introduce new information that changes your plan."),Rt.default.createElement("div",{className:"tour-example"},Rt.default.createElement("span",{className:"eyebrow"},"EXAMPLE \xB7 TEAMMATE"),Rt.default.createElement("p",null,"\u201CThe DNS race condition is worse than expected. Your current recovery plan may not restore all affected services.\u201D")),Rt.default.createElement("p",null,"In a real simulation, the stakeholder responds to your actual reply and the shared scenario context.")),a===4&&Rt.default.createElement(Rt.default.Fragment,null,Rt.default.createElement("p",null,"This illustrative report shows how a decision can support an assessment. Your real report uses your own responses and submitted plan."),Rt.default.createElement("div",{className:"guide-list"},w2.map(([o,l,c,f])=>Rt.default.createElement("div",{key:o},Rt.default.createElement("strong",null,o," \xB7 ",f===null?"Not assessed":`${f}/5 example`),Rt.default.createElement("p",null,l),Rt.default.createElement("small",null,c))))),Rt.default.createElement("div",{className:"tour-actions"},a>0&&Rt.default.createElement("button",{className:"btn ghost",onClick:()=>r(a-1)},"Back"),a<Tc.length-1?Rt.default.createElement("button",{className:"btn primary",onClick:()=>r(a+1)},"Next step"):Rt.default.createElement(Rt.default.Fragment,null,Rt.default.createElement("button",{className:"btn ghost",onClick:()=>r(0)},"Replay demo"),Rt.default.createElement("button",{className:"btn primary",onClick:t},"Start a real simulation"))),Rt.default.createElement("p",{className:"meta"},"Scripted example \xB7 no AI calls or saved performance scores."),a===0&&Rt.default.createElement("details",{className:"legacy-demo"},Rt.default.createElement("summary",null,"Original Launch Rescue exercise"),Rt.default.createElement("p",null,"This separate fixed exercise includes a saved plan and report."),Rt.default.createElement("button",{className:"btn ghost",onClick:n,disabled:i},i?"Opening exercise\u2026":"Open fixed exercise")),s&&Rt.default.createElement("div",{className:"alert error",role:"alert"},s))}var Rt,Tc,M2,w2,w1=Bi(()=>{"use strict";Rt=tr(Cs());nf();Tc=["Understand the situation","Meet the stakeholders","Make a decision","Handle a challenge","Read the assessment"],M2="I\u2019ll assign infrastructure to investigate the root cause, ask networking to validate connectivity, and have customer operations prepare an update.",w2=[["Ownership","The example assigns clear owners.","\u201CI\u2019ll assign infrastructure\u2026\u201D",4],["Prioritisation","The response could identify the first dependency more clearly.","\u201Cinvestigate the root cause\u201D",3],["Communication","The response plans a customer update.","\u201Ccustomer operations prepare an update\u201D",4],["Collaboration","The response brings several teams into recovery.","\u201Cask networking to validate connectivity\u201D",4],["Adaptability","The example needs a revised plan after the DNS challenge.","No revised decision shown in this example.",null]]});function E2(e){for(let t=e.length-1;t>=0;--t)if(e[t]>=65535)return!0;return!1}function T2(e){return ArrayBuffer.isView(e)&&!(e instanceof DataView)}function Fc(e){return document.createElementNS("http://www.w3.org/1999/xhtml",e)}function NM(){let e=Fc("canvas");return e.style.display="block",e}function av(...e){let t="THREE."+e.shift();sl?sl("log",t,...e):console.log(t,...e)}function RM(e){let t=e[0];if(typeof t=="string"&&t.startsWith("TSL:")){let n=e[1];n&&n.isStackTrace?e[0]+=" "+n.getLocation():e[1]='Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.'}return e}function Ft(...e){e=RM(e);let t="THREE."+e.shift();if(sl)sl("warn",t,...e);else{let n=e[0];n&&n.isStackTrace?console.warn(n.getError(t)):console.warn(t,...e)}}function Ht(...e){e=RM(e);let t="THREE."+e.shift();if(sl)sl("error",t,...e);else{let n=e[0];n&&n.isStackTrace?console.error(n.getError(t)):console.error(t,...e)}}function Dc(...e){let t=e.join(" ");t in E1||(E1[t]=!0,Ft(...e))}function DM(e,t,n){return new Promise(function(i,s){function a(){switch(e.clientWaitSync(t,e.SYNC_FLUSH_COMMANDS_BIT,0)){case e.WAIT_FAILED:s();break;case e.TIMEOUT_EXPIRED:setTimeout(a,n);break;default:i()}}setTimeout(a,n)})}function xl(){let e=Math.random()*4294967295|0,t=Math.random()*4294967295|0,n=Math.random()*4294967295|0,i=Math.random()*4294967295|0;return(Ln[e&255]+Ln[e>>8&255]+Ln[e>>16&255]+Ln[e>>24&255]+"-"+Ln[t&255]+Ln[t>>8&255]+"-"+Ln[t>>16&15|64]+Ln[t>>24&255]+"-"+Ln[n&63|128]+Ln[n>>8&255]+"-"+Ln[n>>16&255]+Ln[n>>24&255]+Ln[i&255]+Ln[i>>8&255]+Ln[i>>16&255]+Ln[i>>24&255]).toLowerCase()}function oe(e,t,n){return Math.max(t,Math.min(n,e))}function rv(e,t){return(e%t+t)%t}function A2(e,t,n,i,s){return i+(e-t)*(s-i)/(n-t)}function C2(e,t,n){return e!==t?(n-e)/(t-e):0}function Oc(e,t,n){return(1-n)*e+n*t}function N2(e,t,n,i){return Oc(e,t,1-Math.exp(-n*i))}function R2(e,t=1){return t-Math.abs(rv(e,t*2)-t)}function D2(e,t,n){return e<=t?0:e>=n?1:(e=(e-t)/(n-t),e*e*(3-2*e))}function L2(e,t,n){return e<=t?0:e>=n?1:(e=(e-t)/(n-t),e*e*e*(e*(e*6-15)+10))}function O2(e,t){return e+Math.floor(Math.random()*(t-e+1))}function U2(e,t){return e+Math.random()*(t-e)}function I2(e){return e*(.5-Math.random())}function P2(e){e!==void 0&&(T1=e);let t=T1+=1831565813;return t=Math.imul(t^t>>>15,t|1),t^=t+Math.imul(t^t>>>7,t|61),((t^t>>>14)>>>0)/4294967296}function F2(e){return e*Lc}function B2(e){return e*al}function z2(e){return e>0&&Number.isInteger(e)&&2**Math.round(Math.log2(e))===e}function H2(e){return Math.pow(2,Math.ceil(Math.log(e)/Math.LN2))}function ov(e){return Math.pow(2,Math.floor(Math.log(e)/Math.LN2))}function G2(e,t,n,i,s){let a=Math.cos,r=Math.sin,o=a(n/2),l=r(n/2),c=a((t+i)/2),f=r((t+i)/2),p=a((t-i)/2),d=r((t-i)/2),h=a((i-t)/2),x=r((i-t)/2);switch(s){case"XYX":e.set(o*f,l*p,l*d,o*c);break;case"YZY":e.set(l*d,o*f,l*p,o*c);break;case"ZXZ":e.set(l*p,l*d,o*f,o*c);break;case"XZX":e.set(o*f,l*x,l*h,o*c);break;case"YXY":e.set(l*h,o*f,l*x,o*c);break;case"ZYZ":e.set(l*x,l*h,o*f,o*c);break;default:Ft("MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+s)}}function lv(e){switch(e.constructor){case Uint32Array:return 4294967295;case Uint16Array:return 65535;case Uint8Array:case Uint8ClampedArray:return 255;case Int32Array:return 2147483647;case Int16Array:return 32767;case Int8Array:return 127;default:return}}function OM(e,t){if(t.constructor===Float32Array)return e;let n=lv(t);if(n===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.max(e/n,-1)}function UM(e,t){if(t.constructor===Float32Array)return e;let n=lv(t);if(n===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.round(e*n)}function k2(){let e={enabled:!0,workingColorSpace:Ic,spaces:{},convert:function(s,a,r){return this.enabled===!1||a===r||!a||!r||(this.spaces[a].transfer===ve&&(s.r=Js(s.r),s.g=Js(s.g),s.b=Js(s.b)),this.spaces[a].primaries!==this.spaces[r].primaries&&(s.applyMatrix3(this.spaces[a].toXYZ),s.applyMatrix3(this.spaces[r].fromXYZ)),this.spaces[r].transfer===ve&&(s.r=el(s.r),s.g=el(s.g),s.b=el(s.b))),s},workingToColorSpace:function(s,a){return this.convert(s,this.workingColorSpace,a)},colorSpaceToWorking:function(s,a){return this.convert(s,a,this.workingColorSpace)},getPrimaries:function(s){return this.spaces[s].primaries},getTransfer:function(s){return s===ia?Pc:this.spaces[s].transfer},getToneMappingMode:function(s){return this.spaces[s].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(s,a=this.workingColorSpace){return s.fromArray(this.spaces[a].luminanceCoefficients)},define:function(s){Object.assign(this.spaces,s)},_getMatrix:function(s,a,r){return s.copy(this.spaces[r].fromXYZ).multiply(this.spaces[a].toXYZ)},_getDrawingBufferColorSpace:function(s){return this.spaces[s].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(s=this.workingColorSpace){return this.spaces[s].workingColorSpaceConfig.unpackColorSpace}},t=[.64,.33,.3,.6,.15,.06],n=[.2126,.7152,.0722],i=[.3127,.329];return e.define({[Ic]:{primaries:t,whitePoint:i,transfer:Pc,toXYZ:C1,fromXYZ:N1,luminanceCoefficients:n,workingColorSpaceConfig:{unpackColorSpace:vi},outputColorSpaceConfig:{drawingBufferColorSpace:vi}},[vi]:{primaries:t,whitePoint:i,transfer:ve,toXYZ:C1,fromXYZ:N1,luminanceCoefficients:n,outputColorSpaceConfig:{drawingBufferColorSpace:vi}}}),e}function Js(e){return e<.04045?e*.0773993808:Math.pow(e*.9478672986+.0521327014,2.4)}function el(e){return e<.0031308?e*12.92:1.055*Math.pow(e,.41666)-.055}function l0(e){return typeof HTMLImageElement!="undefined"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement!="undefined"&&e instanceof HTMLCanvasElement||typeof ImageBitmap!="undefined"&&e instanceof ImageBitmap?If.getDataURL(e):e.data?{data:Array.from(e.data),width:e.width,height:e.height,type:e.data.constructor.name}:(Ft("Texture: Unable to serialize Texture."),{})}function d0(e,t,n){return n<0&&(n+=1),n>1&&(n-=1),n<1/6?e+(t-e)*6*n:n<1/2?t:n<2/3?e+(t-e)*6*(2/3-n):e}function _0(e,t,n,i,s){for(let a=0,r=e.length-3;a<=r;a+=3){Ar.fromArray(e,a);let o=s.x*Math.abs(Ar.x)+s.y*Math.abs(Ar.y)+s.z*Math.abs(Ar.z),l=t.dot(Ar),c=n.dot(Ar),f=i.dot(Ar);if(Math.max(-Math.max(l,c,f),Math.min(l,c,f))>o)return!1}return!0}function sC(e,t,n,i,s,a,r,o){let l;if(t.side===qn?l=i.intersectTriangle(r,a,s,!0,o):l=i.intersectTriangle(s,a,r,t.side===Ka,o),l===null)return null;xf.copy(o),xf.applyMatrix4(e.matrixWorld);let c=n.ray.origin.distanceTo(xf);return c<n.near||c>n.far?null:{distance:c,point:xf.clone(),object:e}}function _f(e,t,n,i,s,a,r,o,l,c){e.getVertexPosition(o,pf),e.getVertexPosition(l,mf),e.getVertexPosition(c,gf);let f=sC(e,t,n,i,pf,mf,gf,H1);if(f){let p=new Y;Ga.getBarycoord(H1,pf,mf,gf,p),s&&(f.uv=Ga.getInterpolatedAttribute(s,o,l,c,p,new Jt)),a&&(f.uv1=Ga.getInterpolatedAttribute(a,o,l,c,p,new Jt)),r&&(f.normal=Ga.getInterpolatedAttribute(r,o,l,c,p,new Y),f.normal.dot(i.direction)>0&&f.normal.multiplyScalar(-1));let d={a:o,b:l,c,normal:new Y,materialIndex:0};Ga.getNormal(pf,mf,gf,d.normal),f.face=d,f.barycoord=p}return f}function Br(e){let t={};for(let n in e){t[n]={};for(let i in e[n]){let s=e[n][i];if(k1(s))s.isRenderTargetTexture?(Ft("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),t[n][i]=null):t[n][i]=s.clone();else if(Array.isArray(s))if(k1(s[0])){let a=[];for(let r=0,o=s.length;r<o;r++)a[r]=s[r].clone();t[n][i]=a}else t[n][i]=s.slice();else t[n][i]=s}}return t}function In(e){let t={};for(let n=0;n<e.length;n++){let i=Br(e[n]);for(let s in i)t[s]=i[s]}return t}function k1(e){return e&&(e.isColor||e.isMatrix3||e.isMatrix4||e.isVector2||e.isVector3||e.isVector4||e.isTexture||e.isQuaternion)}function rC(e){let t=[];for(let n=0;n<e.length;n++)t.push(e[n].clone());return t}function cv(e){let t=e.getRenderTarget();return t===null?e.outputColorSpace:t.isXRRenderTarget===!0?t.texture.colorSpace:re.workingColorSpace}function jo(e,t){return!e||e.constructor===t?e:typeof t.BYTES_PER_ELEMENT=="number"?new t(e):Array.prototype.slice.call(e)}function bf(e){return e!==void 0&&e.inTangents!==void 0&&e.outTangents!==void 0}function FM(e,t,n,i,s){let a=1-e;return a*a*a*t+3*a*a*e*n+3*a*e*e*i+e*e*e*s}function cC(e,t,n,i,s){let a=1-e;return 3*a*a*(n-t)+6*a*e*(i-n)+3*e*e*(s-i)}function uC(e,t,n,i,s){let a=(e-t)/(s-t);for(let r=0;r<8;r++){let o=FM(a,t,n,i,s)-e;if(Math.abs(o)<1e-10)break;let l=cC(a,t,n,i,s);if(Math.abs(l)<1e-10)break;a=Math.max(0,Math.min(1,a-o/l))}return a}function V1(e,t){for(let n=0,i=e.length;n!==i;n+=2)e[n]+=t}function X1(e,t){for(let n=0,i=e.length;n!==i;n+=2)e[n]*=t}function J1(e,t){return e.distance-t.distance}function L0(e,t,n,i){let s=!0;if(e.layers.test(t.layers)&&e.raycast(t,n)===!1&&(s=!1),s===!0&&i===!0){let a=e.children;for(let r=0,o=a.length;r<o;r++)L0(a[r],t,n,!0)}}function fv(e,t,n,i){let s=_C(i);switch(n){case j0:return e*t;case tv:return e*t/s.components*s.byteLength;case ch:return e*t/s.components*s.byteLength;case Ja:return e*t*2/s.components*s.byteLength;case uh:return e*t*2/s.components*s.byteLength;case $0:return e*t*3/s.components*s.byteLength;case ji:return e*t*4/s.components*s.byteLength;case dh:return e*t*4/s.components*s.byteLength;case iu:case su:return Math.floor((e+3)/4)*Math.floor((t+3)/4)*8;case au:case ru:return Math.floor((e+3)/4)*Math.floor((t+3)/4)*16;case hh:case mh:return Math.max(e,16)*Math.max(t,8)/4;case fh:case ph:return Math.max(e,8)*Math.max(t,8)/2;case gh:case vh:case _h:case yh:return Math.floor((e+3)/4)*Math.floor((t+3)/4)*8;case xh:case ou:case bh:return Math.floor((e+3)/4)*Math.floor((t+3)/4)*16;case Sh:return Math.floor((e+3)/4)*Math.floor((t+3)/4)*16;case Mh:return Math.floor((e+4)/5)*Math.floor((t+3)/4)*16;case wh:return Math.floor((e+4)/5)*Math.floor((t+4)/5)*16;case Eh:return Math.floor((e+5)/6)*Math.floor((t+4)/5)*16;case Th:return Math.floor((e+5)/6)*Math.floor((t+5)/6)*16;case Ah:return Math.floor((e+7)/8)*Math.floor((t+4)/5)*16;case Ch:return Math.floor((e+7)/8)*Math.floor((t+5)/6)*16;case Nh:return Math.floor((e+7)/8)*Math.floor((t+7)/8)*16;case Rh:return Math.floor((e+9)/10)*Math.floor((t+4)/5)*16;case Dh:return Math.floor((e+9)/10)*Math.floor((t+5)/6)*16;case Lh:return Math.floor((e+9)/10)*Math.floor((t+7)/8)*16;case Oh:return Math.floor((e+9)/10)*Math.floor((t+9)/10)*16;case Uh:return Math.floor((e+11)/12)*Math.floor((t+9)/10)*16;case Ih:return Math.floor((e+11)/12)*Math.floor((t+11)/12)*16;case Ph:case Fh:case Bh:return Math.ceil(e/4)*Math.ceil(t/4)*16;case zh:case Hh:return Math.ceil(e/4)*Math.ceil(t/4)*8;case lu:case Gh:return Math.ceil(e/4)*Math.ceil(t/4)*16}throw new Error(`Unable to determine texture byte length for ${n} format.`)}function _C(e){switch(e){case ii:case Z0:return{byteLength:1,components:1};case vl:case K0:case Qi:return{byteLength:2,components:1};case oh:case lh:return{byteLength:2,components:4};case Ki:case rh:case Ji:return{byteLength:4,components:1};case J0:case Q0:return{byteLength:4,components:3}}throw new Error(`THREE.TextureUtils: Unknown texture type ${e}.`)}var Q1,U0,j1,tu,nh,pl,Ka,qn,bs,Ur,ml,I0,P0,F0,$1,Ir,tM,eM,nM,iM,sM,aM,rM,oM,B0,z0,lM,cM,uM,dM,fM,hM,pM,mM,gM,Tf,Af,Cf,nl,Nf,Rf,Df,Lf,H0,vM,xM,Ss,G0,k0,V0,eu,X0,W0,q0,Y0,Pr,gl,ih,sh,Rr,gs,Of,mn,_M,nu,Xn,ah,ea,ii,Z0,K0,vl,rh,Ki,Ji,Qi,oh,lh,Fr,J0,Q0,j0,$0,ji,Qs,na,tv,ch,Ja,uh,dh,iu,su,au,ru,fh,hh,ph,mh,gh,vh,xh,_h,yh,ou,bh,Sh,Mh,wh,Eh,Th,Ah,Ch,Nh,Rh,Dh,Lh,Oh,Uh,Ih,Ph,Fh,Bh,zh,Hh,lu,Gh,Uc,Uf,wf,T0,A0,C0,N0,yM,kh,bM,ia,vi,Ic,Pc,ve,Ef,SM,MM,wM,EM,ev,TM,AM,nv,iv,CM,sv,Ui,il,E1,sl,LM,xs,Ln,T1,Lc,al,Vh,hv,Jt,_s,pv,Y,r0,A1,mv,Gt,o0,C1,N1,re,ko,If,V2,rl,X2,c0,Wn,gv,ze,Pf,_i,Bc,Ff,eh,Ie,Vo,Wi,W2,q2,Pa,sf,mi,R1,D1,js,ol,Y2,L1,Xo,Ws,af,Ac,Z2,K2,O1,U1,I1,P1,J2,Wo,u0,Un,ei,Q2,ll,IM,Fa,rf,Qt,On,zc,qi,qs,f0,Ys,qo,Yo,F1,h0,p0,m0,g0,v0,x0,Ga,ka,Zs,Yi,of,Zo,Ko,Jo,Ba,za,Tr,Cc,lf,cf,Ar,$e,uf,j2,vs,Hc,Gc,Ce,$2,Nc,y0,cl,tC,Oi,b0,Qo,gi,Rc,pn,yi,S0,eC,nC,Zi,iC,Va,Ks,M0,df,ff,kc,Dr,B1,Cr,hf,z1,pf,mf,gf,w0,vf,H1,xf,me,Bf,Nr,aC,yf,Xa,G1,zf,Vc,ul,$s,Xc,Wc,ni,qc,ta,Wa,Yc,dl,Zc,PM,oC,lC,ys,Hf,Lr,Gf,kf,qa,Vf,Xf,Wf,qf,bi,Ya,Yf,Zf,Kf,Kc,Za,Jf,Qf,BM,jf,Jc,Qc,E0,W1,q1,$f,Sf,Mf,ms,jc,Ha,Y1,Z1,xi,Or,R0,fl,$o,tl,hl,th,uv,dC,dv,fC,hC,pC,mC,gC,vC,xC,D0,Ue,IL,K1,$c,vv,O0,xv=Bi(()=>{Q1=0,U0=1,j1=2,tu=1,nh=2,pl=3,Ka=0,qn=1,bs=2,Ur=0,ml=1,I0=2,P0=3,F0=4,$1=5,Ir=100,tM=101,eM=102,nM=103,iM=104,sM=200,aM=201,rM=202,oM=203,B0=204,z0=205,lM=206,cM=207,uM=208,dM=209,fM=210,hM=211,pM=212,mM=213,gM=214,Tf=0,Af=1,Cf=2,nl=3,Nf=4,Rf=5,Df=6,Lf=7,H0=0,vM=1,xM=2,Ss=0,G0=1,k0=2,V0=3,eu=4,X0=5,W0=6,q0=7,Y0=300,Pr=301,gl=302,ih=303,sh=304,Rr=1e3,gs=1001,Of=1002,mn=1003,_M=1004,nu=1005,Xn=1006,ah=1007,ea=1008,ii=1009,Z0=1010,K0=1011,vl=1012,rh=1013,Ki=1014,Ji=1015,Qi=1016,oh=1017,lh=1018,Fr=1020,J0=35902,Q0=35899,j0=1021,$0=1022,ji=1023,Qs=1026,na=1027,tv=1028,ch=1029,Ja=1030,uh=1031,dh=1033,iu=33776,su=33777,au=33778,ru=33779,fh=35840,hh=35841,ph=35842,mh=35843,gh=36196,vh=37492,xh=37496,_h=37488,yh=37489,ou=37490,bh=37491,Sh=37808,Mh=37809,wh=37810,Eh=37811,Th=37812,Ah=37813,Ch=37814,Nh=37815,Rh=37816,Dh=37817,Lh=37818,Oh=37819,Uh=37820,Ih=37821,Ph=36492,Fh=36494,Bh=36495,zh=36283,Hh=36284,lu=36285,Gh=36286,Uc=2300,Uf=2301,wf=2302,T0=2303,A0=2400,C0=2401,N0=2402,yM=3200,kh=0,bM=1,ia="",vi="srgb",Ic="srgb-linear",Pc="linear",ve="srgb",Ef=7680,SM=519,MM=512,wM=513,EM=514,ev=515,TM=516,AM=517,nv=518,iv=519,CM=35044,sv="300 es",Ui=2e3,il=2001;E1={},sl=null;LM={[Tf]:Tf,[Cf]:Df,[Nf]:Nf,[nl]:Rf,[Af]:Af,[Df]:Cf,[Lf]:Lf,[Rf]:nl},xs=class{addEventListener(t,n){this._listeners===void 0&&(this._listeners={});let i=this._listeners;i[t]===void 0&&(i[t]=[]),i[t].indexOf(n)===-1&&i[t].push(n)}hasEventListener(t,n){let i=this._listeners;return i===void 0?!1:i[t]!==void 0&&i[t].indexOf(n)!==-1}removeEventListener(t,n){let i=this._listeners;if(i===void 0)return;let s=i[t];if(s!==void 0){let a=s.indexOf(n);a!==-1&&s.splice(a,1)}}dispatchEvent(t){let n=this._listeners;if(n===void 0)return;let i=n[t.type];if(i!==void 0){t.target=this;let s=i.slice(0);for(let a=0,r=s.length;a<r;a++)s[a].call(this,t);t.target=null}}},Ln=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],T1=1234567,Lc=Math.PI/180,al=180/Math.PI;Vh={DEG2RAD:Lc,RAD2DEG:al,generateUUID:xl,clamp:oe,euclideanModulo:rv,mapLinear:A2,inverseLerp:C2,lerp:Oc,damp:N2,pingpong:R2,smoothstep:D2,smootherstep:L2,randInt:O2,randFloat:U2,randFloatSpread:I2,seededRandom:P2,degToRad:F2,radToDeg:B2,isPowerOfTwo:z2,ceilPowerOfTwo:H2,floorPowerOfTwo:ov,setQuaternionFromProperEuler:G2,normalize:UM,denormalize:OM},hv=class hv{constructor(t=0,n=0){this.x=t,this.y=n}get width(){return this.x}set width(t){this.x=t}get height(){return this.y}set height(t){this.y=t}set(t,n){return this.x=t,this.y=n,this}setScalar(t){return this.x=t,this.y=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setComponent(t,n){switch(t){case 0:this.x=n;break;case 1:this.y=n;break;default:throw new Error("THREE.Vector2: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;default:throw new Error("THREE.Vector2: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y)}copy(t){return this.x=t.x,this.y=t.y,this}add(t){return this.x+=t.x,this.y+=t.y,this}addScalar(t){return this.x+=t,this.y+=t,this}addVectors(t,n){return this.x=t.x+n.x,this.y=t.y+n.y,this}addScaledVector(t,n){return this.x+=t.x*n,this.y+=t.y*n,this}sub(t){return this.x-=t.x,this.y-=t.y,this}subScalar(t){return this.x-=t,this.y-=t,this}subVectors(t,n){return this.x=t.x-n.x,this.y=t.y-n.y,this}multiply(t){return this.x*=t.x,this.y*=t.y,this}multiplyScalar(t){return this.x*=t,this.y*=t,this}divide(t){return this.x/=t.x,this.y/=t.y,this}divideScalar(t){return this.multiplyScalar(1/t)}applyMatrix3(t){let n=this.x,i=this.y,s=t.elements;return this.x=s[0]*n+s[3]*i+s[6],this.y=s[1]*n+s[4]*i+s[7],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this}clamp(t,n){return this.x=oe(this.x,t.x,n.x),this.y=oe(this.y,t.y,n.y),this}clampScalar(t,n){return this.x=oe(this.x,t,n),this.y=oe(this.y,t,n),this}clampLength(t,n){let i=this.length();return this.divideScalar(i||1).multiplyScalar(oe(i,t,n))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(t){return this.x*t.x+this.y*t.y}cross(t){return this.x*t.y-this.y*t.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(t){let n=Math.sqrt(this.lengthSq()*t.lengthSq());if(n===0)return Math.PI/2;let i=this.dot(t)/n;return Math.acos(oe(i,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let n=this.x-t.x,i=this.y-t.y;return n*n+i*i}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,n){return this.x+=(t.x-this.x)*n,this.y+=(t.y-this.y)*n,this}lerpVectors(t,n,i){return this.x=t.x+(n.x-t.x)*i,this.y=t.y+(n.y-t.y)*i,this}equals(t){return t.x===this.x&&t.y===this.y}fromArray(t,n=0){return this.x=t[n],this.y=t[n+1],this}toArray(t=[],n=0){return t[n]=this.x,t[n+1]=this.y,t}fromBufferAttribute(t,n){return this.x=t.getX(n),this.y=t.getY(n),this}rotateAround(t,n){let i=Math.cos(n),s=Math.sin(n),a=this.x-t.x,r=this.y-t.y;return this.x=a*i-r*s+t.x,this.y=a*s+r*i+t.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}};hv.prototype.isVector2=!0;Jt=hv,_s=class{constructor(t=0,n=0,i=0,s=1){this.isQuaternion=!0,this._x=t,this._y=n,this._z=i,this._w=s}static slerpFlat(t,n,i,s,a,r,o){let l=i[s+0],c=i[s+1],f=i[s+2],p=i[s+3],d=a[r+0],h=a[r+1],x=a[r+2],b=a[r+3];if(p!==b||l!==d||c!==h||f!==x){let g=l*d+c*h+f*x+p*b;g<0&&(d=-d,h=-h,x=-x,b=-b,g=-g);let u=1-o;if(g<.9995){let m=Math.acos(g),_=Math.sin(m);u=Math.sin(u*m)/_,o=Math.sin(o*m)/_,l=l*u+d*o,c=c*u+h*o,f=f*u+x*o,p=p*u+b*o}else{l=l*u+d*o,c=c*u+h*o,f=f*u+x*o,p=p*u+b*o;let m=1/Math.sqrt(l*l+c*c+f*f+p*p);l*=m,c*=m,f*=m,p*=m}}t[n]=l,t[n+1]=c,t[n+2]=f,t[n+3]=p}static multiplyQuaternionsFlat(t,n,i,s,a,r){let o=i[s],l=i[s+1],c=i[s+2],f=i[s+3],p=a[r],d=a[r+1],h=a[r+2],x=a[r+3];return t[n]=o*x+f*p+l*h-c*d,t[n+1]=l*x+f*d+c*p-o*h,t[n+2]=c*x+f*h+o*d-l*p,t[n+3]=f*x-o*p-l*d-c*h,t}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get w(){return this._w}set w(t){this._w=t,this._onChangeCallback()}set(t,n,i,s){return this._x=t,this._y=n,this._z=i,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(t){return this._x=t.x,this._y=t.y,this._z=t.z,this._w=t.w,this._onChangeCallback(),this}setFromEuler(t,n=!0){let i=t._x,s=t._y,a=t._z,r=t._order,o=Math.cos,l=Math.sin,c=o(i/2),f=o(s/2),p=o(a/2),d=l(i/2),h=l(s/2),x=l(a/2);switch(r){case"XYZ":this._x=d*f*p+c*h*x,this._y=c*h*p-d*f*x,this._z=c*f*x+d*h*p,this._w=c*f*p-d*h*x;break;case"YXZ":this._x=d*f*p+c*h*x,this._y=c*h*p-d*f*x,this._z=c*f*x-d*h*p,this._w=c*f*p+d*h*x;break;case"ZXY":this._x=d*f*p-c*h*x,this._y=c*h*p+d*f*x,this._z=c*f*x+d*h*p,this._w=c*f*p-d*h*x;break;case"ZYX":this._x=d*f*p-c*h*x,this._y=c*h*p+d*f*x,this._z=c*f*x-d*h*p,this._w=c*f*p+d*h*x;break;case"YZX":this._x=d*f*p+c*h*x,this._y=c*h*p+d*f*x,this._z=c*f*x-d*h*p,this._w=c*f*p-d*h*x;break;case"XZY":this._x=d*f*p-c*h*x,this._y=c*h*p-d*f*x,this._z=c*f*x+d*h*p,this._w=c*f*p+d*h*x;break;default:Ft("Quaternion: .setFromEuler() encountered an unknown order: "+r)}return n===!0&&this._onChangeCallback(),this}setFromAxisAngle(t,n){let i=n/2,s=Math.sin(i);return this._x=t.x*s,this._y=t.y*s,this._z=t.z*s,this._w=Math.cos(i),this._onChangeCallback(),this}setFromRotationMatrix(t){let n=t.elements,i=n[0],s=n[4],a=n[8],r=n[1],o=n[5],l=n[9],c=n[2],f=n[6],p=n[10],d=i+o+p;if(d>0){let h=.5/Math.sqrt(d+1);this._w=.25/h,this._x=(f-l)*h,this._y=(a-c)*h,this._z=(r-s)*h}else if(i>o&&i>p){let h=2*Math.sqrt(1+i-o-p);this._w=(f-l)/h,this._x=.25*h,this._y=(s+r)/h,this._z=(a+c)/h}else if(o>p){let h=2*Math.sqrt(1+o-i-p);this._w=(a-c)/h,this._x=(s+r)/h,this._y=.25*h,this._z=(l+f)/h}else{let h=2*Math.sqrt(1+p-i-o);this._w=(r-s)/h,this._x=(a+c)/h,this._y=(l+f)/h,this._z=.25*h}return this._onChangeCallback(),this}setFromUnitVectors(t,n){let i=t.dot(n)+1;return i<1e-8?(i=0,Math.abs(t.x)>Math.abs(t.z)?(this._x=-t.y,this._y=t.x,this._z=0,this._w=i):(this._x=0,this._y=-t.z,this._z=t.y,this._w=i)):(this._x=t.y*n.z-t.z*n.y,this._y=t.z*n.x-t.x*n.z,this._z=t.x*n.y-t.y*n.x,this._w=i),this.normalize()}angleTo(t){return 2*Math.acos(Math.abs(oe(this.dot(t),-1,1)))}rotateTowards(t,n){let i=this.angleTo(t);if(i===0)return this;let s=Math.min(1,n/i);return this.slerp(t,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(t){return this._x*t._x+this._y*t._y+this._z*t._z+this._w*t._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let t=this.length();return t===0?(this._x=0,this._y=0,this._z=0,this._w=1):(t=1/t,this._x=this._x*t,this._y=this._y*t,this._z=this._z*t,this._w=this._w*t),this._onChangeCallback(),this}multiply(t){return this.multiplyQuaternions(this,t)}premultiply(t){return this.multiplyQuaternions(t,this)}multiplyQuaternions(t,n){let i=t._x,s=t._y,a=t._z,r=t._w,o=n._x,l=n._y,c=n._z,f=n._w;return this._x=i*f+r*o+s*c-a*l,this._y=s*f+r*l+a*o-i*c,this._z=a*f+r*c+i*l-s*o,this._w=r*f-i*o-s*l-a*c,this._onChangeCallback(),this}slerp(t,n){let i=t._x,s=t._y,a=t._z,r=t._w,o=this.dot(t);o<0&&(i=-i,s=-s,a=-a,r=-r,o=-o);let l=1-n;if(o<.9995){let c=Math.acos(o),f=Math.sin(c);l=Math.sin(l*c)/f,n=Math.sin(n*c)/f,this._x=this._x*l+i*n,this._y=this._y*l+s*n,this._z=this._z*l+a*n,this._w=this._w*l+r*n,this._onChangeCallback()}else this._x=this._x*l+i*n,this._y=this._y*l+s*n,this._z=this._z*l+a*n,this._w=this._w*l+r*n,this.normalize();return this}slerpQuaternions(t,n,i){return this.copy(t).slerp(n,i)}random(){let t=2*Math.PI*Math.random(),n=2*Math.PI*Math.random(),i=Math.random(),s=Math.sqrt(1-i),a=Math.sqrt(i);return this.set(s*Math.sin(t),s*Math.cos(t),a*Math.sin(n),a*Math.cos(n))}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._w===this._w}fromArray(t,n=0){return this._x=t[n],this._y=t[n+1],this._z=t[n+2],this._w=t[n+3],this._onChangeCallback(),this}toArray(t=[],n=0){return t[n]=this._x,t[n+1]=this._y,t[n+2]=this._z,t[n+3]=this._w,t}fromBufferAttribute(t,n){return this._x=t.getX(n),this._y=t.getY(n),this._z=t.getZ(n),this._w=t.getW(n),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},pv=class pv{constructor(t=0,n=0,i=0){this.x=t,this.y=n,this.z=i}set(t,n,i){return i===void 0&&(i=this.z),this.x=t,this.y=n,this.z=i,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setComponent(t,n){switch(t){case 0:this.x=n;break;case 1:this.y=n;break;case 2:this.z=n;break;default:throw new Error("THREE.Vector3: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("THREE.Vector3: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this}addVectors(t,n){return this.x=t.x+n.x,this.y=t.y+n.y,this.z=t.z+n.z,this}addScaledVector(t,n){return this.x+=t.x*n,this.y+=t.y*n,this.z+=t.z*n,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this}subVectors(t,n){return this.x=t.x-n.x,this.y=t.y-n.y,this.z=t.z-n.z,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this}multiplyVectors(t,n){return this.x=t.x*n.x,this.y=t.y*n.y,this.z=t.z*n.z,this}applyEuler(t){return this.applyQuaternion(A1.setFromEuler(t))}applyAxisAngle(t,n){return this.applyQuaternion(A1.setFromAxisAngle(t,n))}applyMatrix3(t){let n=this.x,i=this.y,s=this.z,a=t.elements;return this.x=a[0]*n+a[3]*i+a[6]*s,this.y=a[1]*n+a[4]*i+a[7]*s,this.z=a[2]*n+a[5]*i+a[8]*s,this}applyNormalMatrix(t){return this.applyMatrix3(t).normalize()}applyMatrix4(t){let n=this.x,i=this.y,s=this.z,a=t.elements,r=1/(a[3]*n+a[7]*i+a[11]*s+a[15]);return this.x=(a[0]*n+a[4]*i+a[8]*s+a[12])*r,this.y=(a[1]*n+a[5]*i+a[9]*s+a[13])*r,this.z=(a[2]*n+a[6]*i+a[10]*s+a[14])*r,this}applyQuaternion(t){let n=this.x,i=this.y,s=this.z,a=t.x,r=t.y,o=t.z,l=t.w,c=2*(r*s-o*i),f=2*(o*n-a*s),p=2*(a*i-r*n);return this.x=n+l*c+r*p-o*f,this.y=i+l*f+o*c-a*p,this.z=s+l*p+a*f-r*c,this}project(t){return this.applyMatrix4(t.matrixWorldInverse).applyMatrix4(t.projectionMatrix)}unproject(t){return this.applyMatrix4(t.projectionMatrixInverse).applyMatrix4(t.matrixWorld)}transformDirection(t){let n=this.x,i=this.y,s=this.z,a=t.elements;return this.x=a[0]*n+a[4]*i+a[8]*s,this.y=a[1]*n+a[5]*i+a[9]*s,this.z=a[2]*n+a[6]*i+a[10]*s,this.normalize()}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this}divideScalar(t){return this.multiplyScalar(1/t)}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this}clamp(t,n){return this.x=oe(this.x,t.x,n.x),this.y=oe(this.y,t.y,n.y),this.z=oe(this.z,t.z,n.z),this}clampScalar(t,n){return this.x=oe(this.x,t,n),this.y=oe(this.y,t,n),this.z=oe(this.z,t,n),this}clampLength(t,n){let i=this.length();return this.divideScalar(i||1).multiplyScalar(oe(i,t,n))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,n){return this.x+=(t.x-this.x)*n,this.y+=(t.y-this.y)*n,this.z+=(t.z-this.z)*n,this}lerpVectors(t,n,i){return this.x=t.x+(n.x-t.x)*i,this.y=t.y+(n.y-t.y)*i,this.z=t.z+(n.z-t.z)*i,this}cross(t){return this.crossVectors(this,t)}crossVectors(t,n){let i=t.x,s=t.y,a=t.z,r=n.x,o=n.y,l=n.z;return this.x=s*l-a*o,this.y=a*r-i*l,this.z=i*o-s*r,this}projectOnVector(t){let n=t.lengthSq();if(n===0)return this.set(0,0,0);let i=t.dot(this)/n;return this.copy(t).multiplyScalar(i)}projectOnPlane(t){return r0.copy(this).projectOnVector(t),this.sub(r0)}reflect(t){return this.sub(r0.copy(t).multiplyScalar(2*this.dot(t)))}angleTo(t){let n=Math.sqrt(this.lengthSq()*t.lengthSq());if(n===0)return Math.PI/2;let i=this.dot(t)/n;return Math.acos(oe(i,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let n=this.x-t.x,i=this.y-t.y,s=this.z-t.z;return n*n+i*i+s*s}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)+Math.abs(this.z-t.z)}setFromSpherical(t){return this.setFromSphericalCoords(t.radius,t.phi,t.theta)}setFromSphericalCoords(t,n,i){let s=Math.sin(n)*t;return this.x=s*Math.sin(i),this.y=Math.cos(n)*t,this.z=s*Math.cos(i),this}setFromCylindrical(t){return this.setFromCylindricalCoords(t.radius,t.theta,t.y)}setFromCylindricalCoords(t,n,i){return this.x=t*Math.sin(n),this.y=i,this.z=t*Math.cos(n),this}setFromMatrixPosition(t){let n=t.elements;return this.x=n[12],this.y=n[13],this.z=n[14],this}setFromMatrixScale(t){let n=this.setFromMatrixColumn(t,0).length(),i=this.setFromMatrixColumn(t,1).length(),s=this.setFromMatrixColumn(t,2).length();return this.x=n,this.y=i,this.z=s,this}setFromMatrixColumn(t,n){return this.fromArray(t.elements,n*4)}setFromMatrix3Column(t,n){return this.fromArray(t.elements,n*3)}setFromEuler(t){return this.x=t._x,this.y=t._y,this.z=t._z,this}setFromColor(t){return this.x=t.r,this.y=t.g,this.z=t.b,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z}fromArray(t,n=0){return this.x=t[n],this.y=t[n+1],this.z=t[n+2],this}toArray(t=[],n=0){return t[n]=this.x,t[n+1]=this.y,t[n+2]=this.z,t}fromBufferAttribute(t,n){return this.x=t.getX(n),this.y=t.getY(n),this.z=t.getZ(n),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let t=Math.random()*Math.PI*2,n=Math.random()*2-1,i=Math.sqrt(1-n*n);return this.x=i*Math.cos(t),this.y=n,this.z=i*Math.sin(t),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}};pv.prototype.isVector3=!0;Y=pv,r0=new Y,A1=new _s,mv=class mv{constructor(t,n,i,s,a,r,o,l,c){this.elements=[1,0,0,0,1,0,0,0,1],t!==void 0&&this.set(t,n,i,s,a,r,o,l,c)}set(t,n,i,s,a,r,o,l,c){let f=this.elements;return f[0]=t,f[1]=s,f[2]=o,f[3]=n,f[4]=a,f[5]=l,f[6]=i,f[7]=r,f[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(t){let n=this.elements,i=t.elements;return n[0]=i[0],n[1]=i[1],n[2]=i[2],n[3]=i[3],n[4]=i[4],n[5]=i[5],n[6]=i[6],n[7]=i[7],n[8]=i[8],this}extractBasis(t,n,i){return t.setFromMatrix3Column(this,0),n.setFromMatrix3Column(this,1),i.setFromMatrix3Column(this,2),this}setFromMatrix4(t){let n=t.elements;return this.set(n[0],n[4],n[8],n[1],n[5],n[9],n[2],n[6],n[10]),this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,n){let i=t.elements,s=n.elements,a=this.elements,r=i[0],o=i[3],l=i[6],c=i[1],f=i[4],p=i[7],d=i[2],h=i[5],x=i[8],b=s[0],g=s[3],u=s[6],m=s[1],_=s[4],y=s[7],E=s[2],A=s[5],v=s[8];return a[0]=r*b+o*m+l*E,a[3]=r*g+o*_+l*A,a[6]=r*u+o*y+l*v,a[1]=c*b+f*m+p*E,a[4]=c*g+f*_+p*A,a[7]=c*u+f*y+p*v,a[2]=d*b+h*m+x*E,a[5]=d*g+h*_+x*A,a[8]=d*u+h*y+x*v,this}multiplyScalar(t){let n=this.elements;return n[0]*=t,n[3]*=t,n[6]*=t,n[1]*=t,n[4]*=t,n[7]*=t,n[2]*=t,n[5]*=t,n[8]*=t,this}determinant(){let t=this.elements,n=t[0],i=t[1],s=t[2],a=t[3],r=t[4],o=t[5],l=t[6],c=t[7],f=t[8];return n*r*f-n*o*c-i*a*f+i*o*l+s*a*c-s*r*l}invert(){let t=this.elements,n=t[0],i=t[1],s=t[2],a=t[3],r=t[4],o=t[5],l=t[6],c=t[7],f=t[8],p=f*r-o*c,d=o*l-f*a,h=c*a-r*l,x=n*p+i*d+s*h;if(x===0)return this.set(0,0,0,0,0,0,0,0,0);let b=1/x;return t[0]=p*b,t[1]=(s*c-f*i)*b,t[2]=(o*i-s*r)*b,t[3]=d*b,t[4]=(f*n-s*l)*b,t[5]=(s*a-o*n)*b,t[6]=h*b,t[7]=(i*l-c*n)*b,t[8]=(r*n-i*a)*b,this}transpose(){let t,n=this.elements;return t=n[1],n[1]=n[3],n[3]=t,t=n[2],n[2]=n[6],n[6]=t,t=n[5],n[5]=n[7],n[7]=t,this}getNormalMatrix(t){return this.setFromMatrix4(t).invert().transpose()}transposeIntoArray(t){let n=this.elements;return t[0]=n[0],t[1]=n[3],t[2]=n[6],t[3]=n[1],t[4]=n[4],t[5]=n[7],t[6]=n[2],t[7]=n[5],t[8]=n[8],this}setUvTransform(t,n,i,s,a,r,o){let l=Math.cos(a),c=Math.sin(a);return this.set(i*l,i*c,-i*(l*r+c*o)+r+t,-s*c,s*l,-s*(-c*r+l*o)+o+n,0,0,1),this}scale(t,n){return Dc("Matrix3: .scale() is deprecated. Use .makeScale() instead."),this.premultiply(o0.makeScale(t,n)),this}rotate(t){return Dc("Matrix3: .rotate() is deprecated. Use .makeRotation() instead."),this.premultiply(o0.makeRotation(-t)),this}translate(t,n){return Dc("Matrix3: .translate() is deprecated. Use .makeTranslation() instead."),this.premultiply(o0.makeTranslation(t,n)),this}makeTranslation(t,n){return t.isVector2?this.set(1,0,t.x,0,1,t.y,0,0,1):this.set(1,0,t,0,1,n,0,0,1),this}makeRotation(t){let n=Math.cos(t),i=Math.sin(t);return this.set(n,-i,0,i,n,0,0,0,1),this}makeScale(t,n){return this.set(t,0,0,0,n,0,0,0,1),this}equals(t){let n=this.elements,i=t.elements;for(let s=0;s<9;s++)if(n[s]!==i[s])return!1;return!0}fromArray(t,n=0){for(let i=0;i<9;i++)this.elements[i]=t[i+n];return this}toArray(t=[],n=0){let i=this.elements;return t[n]=i[0],t[n+1]=i[1],t[n+2]=i[2],t[n+3]=i[3],t[n+4]=i[4],t[n+5]=i[5],t[n+6]=i[6],t[n+7]=i[7],t[n+8]=i[8],t}clone(){return new this.constructor().fromArray(this.elements)}};mv.prototype.isMatrix3=!0;Gt=mv,o0=new Gt,C1=new Gt().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),N1=new Gt().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);re=k2();If=class{static getDataURL(t,n="image/png"){if(/^data:/i.test(t.src)||typeof HTMLCanvasElement=="undefined")return t.src;let i;if(t instanceof HTMLCanvasElement)i=t;else{ko===void 0&&(ko=Fc("canvas")),ko.width=t.width,ko.height=t.height;let s=ko.getContext("2d");t instanceof ImageData?s.putImageData(t,0,0):s.drawImage(t,0,0,t.width,t.height),i=ko}return i.toDataURL(n)}static sRGBToLinear(t){if(typeof HTMLImageElement!="undefined"&&t instanceof HTMLImageElement||typeof HTMLCanvasElement!="undefined"&&t instanceof HTMLCanvasElement||typeof ImageBitmap!="undefined"&&t instanceof ImageBitmap){let n=Fc("canvas");n.width=t.width,n.height=t.height;let i=n.getContext("2d");i.drawImage(t,0,0,t.width,t.height);let s=i.getImageData(0,0,t.width,t.height),a=s.data;for(let r=0;r<a.length;r++)a[r]=Js(a[r]/255)*255;return i.putImageData(s,0,0),n}else if(t.data){let n=t.data.slice(0);for(let i=0;i<n.length;i++)n instanceof Uint8Array||n instanceof Uint8ClampedArray?n[i]=Math.floor(Js(n[i]/255)*255):n[i]=Js(n[i]);return{data:n,width:t.width,height:t.height}}else return Ft("ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),t}},V2=0,rl=class{constructor(t=null){this.isTextureSource=!0,Object.defineProperty(this,"id",{value:V2++}),this.uuid=xl(),this.data=t,this.dataReady=!0,this.version=0}getSize(t){let n=this.data;return typeof HTMLVideoElement!="undefined"&&n instanceof HTMLVideoElement?t.set(n.videoWidth,n.videoHeight,0):typeof VideoFrame!="undefined"&&n instanceof VideoFrame?t.set(n.displayWidth,n.displayHeight,0):n!==null?t.set(n.width||0,n.height||0,n.depth||0):t.set(0,0,0),t}set needsUpdate(t){t===!0&&this.version++}toJSON(t){let n=t===void 0||typeof t=="string";if(!n&&t.images[this.uuid]!==void 0)return t.images[this.uuid];let i={uuid:this.uuid,url:""},s=this.data;if(s!==null){let a;if(Array.isArray(s)){a=[];for(let r=0,o=s.length;r<o;r++)s[r].isDataTexture?a.push(l0(s[r].image)):a.push(l0(s[r]))}else a=l0(s);i.url=a}return n||(t.images[this.uuid]=i),i}};X2=0,c0=new Y,Wn=class e extends xs{constructor(t=e.DEFAULT_IMAGE,n=e.DEFAULT_MAPPING,i=gs,s=gs,a=Xn,r=ea,o=ji,l=ii,c=e.DEFAULT_ANISOTROPY,f=ia){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:X2++}),this.uuid=xl(),this.name="",this.source=new rl(t),this.mipmaps=[],this.mapping=n,this.channel=0,this.wrapS=i,this.wrapT=s,this.magFilter=a,this.minFilter=r,this.anisotropy=c,this.format=o,this.internalFormat=null,this.type=l,this.offset=new Jt(0,0),this.repeat=new Jt(1,1),this.center=new Jt(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new Gt,this.generateMipmaps=!0,this.mipmapsAutoUpdate=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=f,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(t&&t.depth&&t.depth>1),this.pmremVersion=0,this.isPMREMTexture=!1,this.normalized=!1}get width(){return this.source.getSize(c0).x}get height(){return this.source.getSize(c0).y}get depth(){return this.source.getSize(c0).z}get image(){return this.source.data}set image(t){this.source.data=t}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(t,n){this.updateRanges.push({start:t,count:n})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(t){return this.name=t.name,this.source=t.source,this.mipmaps=t.mipmaps.slice(0),this.mapping=t.mapping,this.channel=t.channel,this.wrapS=t.wrapS,this.wrapT=t.wrapT,this.magFilter=t.magFilter,this.minFilter=t.minFilter,this.anisotropy=t.anisotropy,this.format=t.format,this.internalFormat=t.internalFormat,this.type=t.type,this.normalized=t.normalized,this.offset.copy(t.offset),this.repeat.copy(t.repeat),this.center.copy(t.center),this.rotation=t.rotation,this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrix.copy(t.matrix),this.generateMipmaps=t.generateMipmaps,this.mipmapsAutoUpdate=t.mipmapsAutoUpdate,this.premultiplyAlpha=t.premultiplyAlpha,this.flipY=t.flipY,this.unpackAlignment=t.unpackAlignment,this.colorSpace=t.colorSpace,this.renderTarget=t.renderTarget,this.isRenderTargetTexture=t.isRenderTargetTexture,this.isPMREMTexture=t.isPMREMTexture,this.isArrayTexture=t.isArrayTexture,this.userData=JSON.parse(JSON.stringify(t.userData)),this.needsUpdate=!0,this}setValues(t){for(let n in t){let i=t[n];if(i===void 0){Ft(`Texture.setValues(): parameter '${n}' has value of undefined.`);continue}let s=this[n];if(s===void 0){Ft(`Texture.setValues(): property '${n}' does not exist.`);continue}s&&i&&s.isVector2&&i.isVector2||s&&i&&s.isVector3&&i.isVector3||s&&i&&s.isMatrix3&&i.isMatrix3?s.copy(i):this[n]=i}}toJSON(t){let n=t===void 0||typeof t=="string";if(!n&&t.textures[this.uuid]!==void 0)return t.textures[this.uuid];let i={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(t).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,mipmapsAutoUpdate:this.mipmapsAutoUpdate,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(i.userData=this.userData),n||(t.textures[this.uuid]=i),i}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(t){if(this.mapping!==Y0)return t;if(t.applyMatrix3(this.matrix),t.x<0||t.x>1)switch(this.wrapS){case Rr:t.x=t.x-Math.floor(t.x);break;case gs:t.x=t.x<0?0:1;break;case Of:Math.abs(Math.floor(t.x)%2)===1?t.x=Math.ceil(t.x)-t.x:t.x=t.x-Math.floor(t.x);break}if(t.y<0||t.y>1)switch(this.wrapT){case Rr:t.y=t.y-Math.floor(t.y);break;case gs:t.y=t.y<0?0:1;break;case Of:Math.abs(Math.floor(t.y)%2)===1?t.y=Math.ceil(t.y)-t.y:t.y=t.y-Math.floor(t.y);break}return this.flipY&&(t.y=1-t.y),t}set needsUpdate(t){t===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(t){t===!0&&this.pmremVersion++}};Wn.DEFAULT_IMAGE=null;Wn.DEFAULT_MAPPING=Y0;Wn.DEFAULT_ANISOTROPY=1;gv=class gv{constructor(t=0,n=0,i=0,s=1){this.x=t,this.y=n,this.z=i,this.w=s}get width(){return this.z}set width(t){this.z=t}get height(){return this.w}set height(t){this.w=t}set(t,n,i,s){return this.x=t,this.y=n,this.z=i,this.w=s,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this.w=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setW(t){return this.w=t,this}setComponent(t,n){switch(t){case 0:this.x=n;break;case 1:this.y=n;break;case 2:this.z=n;break;case 3:this.w=n;break;default:throw new Error("THREE.Vector4: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("THREE.Vector4: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this.w=t.w!==void 0?t.w:1,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this.w+=t.w,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this.w+=t,this}addVectors(t,n){return this.x=t.x+n.x,this.y=t.y+n.y,this.z=t.z+n.z,this.w=t.w+n.w,this}addScaledVector(t,n){return this.x+=t.x*n,this.y+=t.y*n,this.z+=t.z*n,this.w+=t.w*n,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this.w-=t.w,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this.w-=t,this}subVectors(t,n){return this.x=t.x-n.x,this.y=t.y-n.y,this.z=t.z-n.z,this.w=t.w-n.w,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this.w*=t.w,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this.w*=t,this}applyMatrix4(t){let n=this.x,i=this.y,s=this.z,a=this.w,r=t.elements;return this.x=r[0]*n+r[4]*i+r[8]*s+r[12]*a,this.y=r[1]*n+r[5]*i+r[9]*s+r[13]*a,this.z=r[2]*n+r[6]*i+r[10]*s+r[14]*a,this.w=r[3]*n+r[7]*i+r[11]*s+r[15]*a,this}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this.w/=t.w,this}divideScalar(t){return this.multiplyScalar(1/t)}setAxisAngleFromQuaternion(t){this.w=2*Math.acos(t.w);let n=Math.sqrt(1-t.w*t.w);return n<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=t.x/n,this.y=t.y/n,this.z=t.z/n),this}setAxisAngleFromRotationMatrix(t){let n,i,s,a,l=t.elements,c=l[0],f=l[4],p=l[8],d=l[1],h=l[5],x=l[9],b=l[2],g=l[6],u=l[10];if(Math.abs(f-d)<.01&&Math.abs(p-b)<.01&&Math.abs(x-g)<.01){if(Math.abs(f+d)<.1&&Math.abs(p+b)<.1&&Math.abs(x+g)<.1&&Math.abs(c+h+u-3)<.1)return this.set(1,0,0,0),this;n=Math.PI;let _=(c+1)/2,y=(h+1)/2,E=(u+1)/2,A=(f+d)/4,v=(p+b)/4,S=(x+g)/4;return _>y&&_>E?_<.01?(i=0,s=.707106781,a=.707106781):(i=Math.sqrt(_),s=A/i,a=v/i):y>E?y<.01?(i=.707106781,s=0,a=.707106781):(s=Math.sqrt(y),i=A/s,a=S/s):E<.01?(i=.707106781,s=.707106781,a=0):(a=Math.sqrt(E),i=v/a,s=S/a),this.set(i,s,a,n),this}let m=Math.sqrt((g-x)*(g-x)+(p-b)*(p-b)+(d-f)*(d-f));return Math.abs(m)<.001&&(m=1),this.x=(g-x)/m,this.y=(p-b)/m,this.z=(d-f)/m,this.w=Math.acos((c+h+u-1)/2),this}setFromMatrixPosition(t){let n=t.elements;return this.x=n[12],this.y=n[13],this.z=n[14],this.w=n[15],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this.w=Math.min(this.w,t.w),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this.w=Math.max(this.w,t.w),this}clamp(t,n){return this.x=oe(this.x,t.x,n.x),this.y=oe(this.y,t.y,n.y),this.z=oe(this.z,t.z,n.z),this.w=oe(this.w,t.w,n.w),this}clampScalar(t,n){return this.x=oe(this.x,t,n),this.y=oe(this.y,t,n),this.z=oe(this.z,t,n),this.w=oe(this.w,t,n),this}clampLength(t,n){let i=this.length();return this.divideScalar(i||1).multiplyScalar(oe(i,t,n))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z+this.w*t.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,n){return this.x+=(t.x-this.x)*n,this.y+=(t.y-this.y)*n,this.z+=(t.z-this.z)*n,this.w+=(t.w-this.w)*n,this}lerpVectors(t,n,i){return this.x=t.x+(n.x-t.x)*i,this.y=t.y+(n.y-t.y)*i,this.z=t.z+(n.z-t.z)*i,this.w=t.w+(n.w-t.w)*i,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z&&t.w===this.w}fromArray(t,n=0){return this.x=t[n],this.y=t[n+1],this.z=t[n+2],this.w=t[n+3],this}toArray(t=[],n=0){return t[n]=this.x,t[n+1]=this.y,t[n+2]=this.z,t[n+3]=this.w,t}fromBufferAttribute(t,n){return this.x=t.getX(n),this.y=t.getY(n),this.z=t.getZ(n),this.w=t.getW(n),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}};gv.prototype.isVector4=!0;ze=gv,Pf=class extends xs{constructor(t=1,n=1,i={}){super(),i=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:Xn,depthBuffer:!0,stencilBuffer:!1,resolveColorBuffer:!0,resolveDepthBuffer:!0,resolveStencilBuffer:!0,storeMultisampledColorBuffer:!0,storeMultisampledDepthBuffer:!0,storeMultisampledStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1,useArrayDepthTexture:!1},i),this.isRenderTarget=!0,this.width=t,this.height=n,this.depth=i.depth,this.scissor=new ze(0,0,t,n),this.scissorTest=!1,this.viewport=new ze(0,0,t,n),this.textures=[];let s=i.count;for(let a=0;a<s;a++)this.textures[a]=new Wn({width:t,height:n,depth:i.depth}),this.textures[a].isRenderTargetTexture=!0,this.textures[a].renderTarget=this;this._setTextureOptions(i),this.depthBuffer=i.depthBuffer,this.stencilBuffer=i.stencilBuffer,this.resolveColorBuffer=i.resolveColorBuffer,this.resolveDepthBuffer=i.resolveDepthBuffer,this.resolveStencilBuffer=i.resolveStencilBuffer,this.storeMultisampledColorBuffer=i.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=i.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=i.storeMultisampledStencilBuffer,this._depthTexture=null,this.depthTexture=i.depthTexture,this.samples=i.samples,this.multiview=i.multiview,this.useArrayDepthTexture=i.useArrayDepthTexture}_setTextureOptions(t={}){let n={minFilter:Xn,generateMipmaps:!1,flipY:!1,internalFormat:null};t.mapping!==void 0&&(n.mapping=t.mapping),t.wrapS!==void 0&&(n.wrapS=t.wrapS),t.wrapT!==void 0&&(n.wrapT=t.wrapT),t.wrapR!==void 0&&(n.wrapR=t.wrapR),t.magFilter!==void 0&&(n.magFilter=t.magFilter),t.minFilter!==void 0&&(n.minFilter=t.minFilter),t.format!==void 0&&(n.format=t.format),t.type!==void 0&&(n.type=t.type),t.anisotropy!==void 0&&(n.anisotropy=t.anisotropy),t.colorSpace!==void 0&&(n.colorSpace=t.colorSpace),t.flipY!==void 0&&(n.flipY=t.flipY),t.generateMipmaps!==void 0&&(n.generateMipmaps=t.generateMipmaps),t.mipmapsAutoUpdate!==void 0&&(n.mipmapsAutoUpdate=t.mipmapsAutoUpdate),t.internalFormat!==void 0&&(n.internalFormat=t.internalFormat);for(let i=0;i<this.textures.length;i++)this.textures[i].setValues(n)}get texture(){return this.textures[0]}set texture(t){this.textures[0]=t}set depthTexture(t){this._depthTexture!==null&&this._depthTexture.renderTarget===this&&(this._depthTexture.renderTarget=null),t!==null&&t.renderTarget===null&&(t.renderTarget=this),this._depthTexture=t}get depthTexture(){return this._depthTexture}setSize(t,n,i=1){if(this.width!==t||this.height!==n||this.depth!==i){this.width=t,this.height=n,this.depth=i;for(let s=0,a=this.textures.length;s<a;s++)this.textures[s].image.width=t,this.textures[s].image.height=n,this.textures[s].image.depth=i,this.textures[s].isData3DTexture!==!0&&(this.textures[s].isArrayTexture=this.textures[s].image.depth>1);this.dispose()}this.viewport.set(0,0,t,n),this.scissor.set(0,0,t,n)}clone(){return new this.constructor().copy(this)}copy(t){this.width=t.width,this.height=t.height,this.depth=t.depth,this.scissor.copy(t.scissor),this.scissorTest=t.scissorTest,this.viewport.copy(t.viewport),this.textures.length=0;for(let n=0,i=t.textures.length;n<i;n++){this.textures[n]=t.textures[n].clone(),this.textures[n].isRenderTargetTexture=!0,this.textures[n].renderTarget=this;let s=Object.assign({},t.textures[n].image);this.textures[n].source=new rl(s)}if(this.depthBuffer=t.depthBuffer,this.stencilBuffer=t.stencilBuffer,this.resolveColorBuffer=t.resolveColorBuffer,this.resolveDepthBuffer=t.resolveDepthBuffer,this.resolveStencilBuffer=t.resolveStencilBuffer,this.storeMultisampledColorBuffer=t.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=t.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=t.storeMultisampledStencilBuffer,t.depthTexture!==null)if(t.depthTexture.renderTarget===t){let n=t.depthTexture.clone();n.renderTarget=null,this.depthTexture=n}else this.depthTexture=t.depthTexture;else this.depthTexture=null;return this.samples=t.samples,this.multiview=t.multiview,this.useArrayDepthTexture=t.useArrayDepthTexture,this}dispose(){this.dispatchEvent({type:"dispose"})}},_i=class extends Pf{constructor(t=1,n=1,i={}){super(t,n,i),this.isWebGLRenderTarget=!0}},Bc=class extends Wn{constructor(t=null,n=1,i=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:t,width:n,height:i,depth:s},this.magFilter=mn,this.minFilter=mn,this.wrapR=gs,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}copy(t){return super.copy(t),this.wrapR=t.wrapR,this}addLayerUpdate(t){this.layerUpdates.add(t)}clearLayerUpdates(){this.layerUpdates.clear()}},Ff=class extends Wn{constructor(t=null,n=1,i=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:t,width:n,height:i,depth:s},this.magFilter=mn,this.minFilter=mn,this.wrapR=gs,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}copy(t){return super.copy(t),this.wrapR=t.wrapR,this}},eh=class eh{constructor(t,n,i,s,a,r,o,l,c,f,p,d,h,x,b,g){this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],t!==void 0&&this.set(t,n,i,s,a,r,o,l,c,f,p,d,h,x,b,g)}set(t,n,i,s,a,r,o,l,c,f,p,d,h,x,b,g){let u=this.elements;return u[0]=t,u[4]=n,u[8]=i,u[12]=s,u[1]=a,u[5]=r,u[9]=o,u[13]=l,u[2]=c,u[6]=f,u[10]=p,u[14]=d,u[3]=h,u[7]=x,u[11]=b,u[15]=g,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new eh().fromArray(this.elements)}copy(t){let n=this.elements,i=t.elements;return n[0]=i[0],n[1]=i[1],n[2]=i[2],n[3]=i[3],n[4]=i[4],n[5]=i[5],n[6]=i[6],n[7]=i[7],n[8]=i[8],n[9]=i[9],n[10]=i[10],n[11]=i[11],n[12]=i[12],n[13]=i[13],n[14]=i[14],n[15]=i[15],this}copyPosition(t){let n=this.elements,i=t.elements;return n[12]=i[12],n[13]=i[13],n[14]=i[14],this}setFromMatrix3(t){let n=t.elements;return this.set(n[0],n[3],n[6],0,n[1],n[4],n[7],0,n[2],n[5],n[8],0,0,0,0,1),this}extractBasis(t,n,i){return this.determinantAffine()===0?(t.set(1,0,0),n.set(0,1,0),i.set(0,0,1),this):(t.setFromMatrixColumn(this,0),n.setFromMatrixColumn(this,1),i.setFromMatrixColumn(this,2),this)}makeBasis(t,n,i){return this.set(t.x,n.x,i.x,0,t.y,n.y,i.y,0,t.z,n.z,i.z,0,0,0,0,1),this}extractRotation(t){if(t.determinantAffine()===0)return this.identity();let n=this.elements,i=t.elements,s=1/Vo.setFromMatrixColumn(t,0).length(),a=1/Vo.setFromMatrixColumn(t,1).length(),r=1/Vo.setFromMatrixColumn(t,2).length();return n[0]=i[0]*s,n[1]=i[1]*s,n[2]=i[2]*s,n[3]=0,n[4]=i[4]*a,n[5]=i[5]*a,n[6]=i[6]*a,n[7]=0,n[8]=i[8]*r,n[9]=i[9]*r,n[10]=i[10]*r,n[11]=0,n[12]=0,n[13]=0,n[14]=0,n[15]=1,this}makeRotationFromEuler(t){let n=this.elements,i=t.x,s=t.y,a=t.z,r=Math.cos(i),o=Math.sin(i),l=Math.cos(s),c=Math.sin(s),f=Math.cos(a),p=Math.sin(a);if(t.order==="XYZ"){let d=r*f,h=r*p,x=o*f,b=o*p;n[0]=l*f,n[4]=-l*p,n[8]=c,n[1]=h+x*c,n[5]=d-b*c,n[9]=-o*l,n[2]=b-d*c,n[6]=x+h*c,n[10]=r*l}else if(t.order==="YXZ"){let d=l*f,h=l*p,x=c*f,b=c*p;n[0]=d+b*o,n[4]=x*o-h,n[8]=r*c,n[1]=r*p,n[5]=r*f,n[9]=-o,n[2]=h*o-x,n[6]=b+d*o,n[10]=r*l}else if(t.order==="ZXY"){let d=l*f,h=l*p,x=c*f,b=c*p;n[0]=d-b*o,n[4]=-r*p,n[8]=x+h*o,n[1]=h+x*o,n[5]=r*f,n[9]=b-d*o,n[2]=-r*c,n[6]=o,n[10]=r*l}else if(t.order==="ZYX"){let d=r*f,h=r*p,x=o*f,b=o*p;n[0]=l*f,n[4]=x*c-h,n[8]=d*c+b,n[1]=l*p,n[5]=b*c+d,n[9]=h*c-x,n[2]=-c,n[6]=o*l,n[10]=r*l}else if(t.order==="YZX"){let d=r*l,h=r*c,x=o*l,b=o*c;n[0]=l*f,n[4]=b-d*p,n[8]=x*p+h,n[1]=p,n[5]=r*f,n[9]=-o*f,n[2]=-c*f,n[6]=h*p+x,n[10]=d-b*p}else if(t.order==="XZY"){let d=r*l,h=r*c,x=o*l,b=o*c;n[0]=l*f,n[4]=-p,n[8]=c*f,n[1]=d*p+b,n[5]=r*f,n[9]=h*p-x,n[2]=x*p-h,n[6]=o*f,n[10]=b*p+d}return n[3]=0,n[7]=0,n[11]=0,n[12]=0,n[13]=0,n[14]=0,n[15]=1,this}makeRotationFromQuaternion(t){return this.compose(W2,t,q2)}lookAt(t,n,i){let s=this.elements;return mi.subVectors(t,n),mi.lengthSq()===0&&(mi.z=1),mi.normalize(),Pa.crossVectors(i,mi),Pa.lengthSq()===0&&(Math.abs(i.z)===1?mi.x+=1e-4:mi.z+=1e-4,mi.normalize(),Pa.crossVectors(i,mi)),Pa.normalize(),sf.crossVectors(mi,Pa),s[0]=Pa.x,s[4]=sf.x,s[8]=mi.x,s[1]=Pa.y,s[5]=sf.y,s[9]=mi.y,s[2]=Pa.z,s[6]=sf.z,s[10]=mi.z,this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,n){let i=t.elements,s=n.elements,a=this.elements,r=i[0],o=i[4],l=i[8],c=i[12],f=i[1],p=i[5],d=i[9],h=i[13],x=i[2],b=i[6],g=i[10],u=i[14],m=i[3],_=i[7],y=i[11],E=i[15],A=s[0],v=s[4],S=s[8],L=s[12],N=s[1],O=s[5],P=s[9],q=s[13],R=s[2],G=s[6],B=s[10],F=s[14],at=s[3],z=s[7],nt=s[11],lt=s[15];return a[0]=r*A+o*N+l*R+c*at,a[4]=r*v+o*O+l*G+c*z,a[8]=r*S+o*P+l*B+c*nt,a[12]=r*L+o*q+l*F+c*lt,a[1]=f*A+p*N+d*R+h*at,a[5]=f*v+p*O+d*G+h*z,a[9]=f*S+p*P+d*B+h*nt,a[13]=f*L+p*q+d*F+h*lt,a[2]=x*A+b*N+g*R+u*at,a[6]=x*v+b*O+g*G+u*z,a[10]=x*S+b*P+g*B+u*nt,a[14]=x*L+b*q+g*F+u*lt,a[3]=m*A+_*N+y*R+E*at,a[7]=m*v+_*O+y*G+E*z,a[11]=m*S+_*P+y*B+E*nt,a[15]=m*L+_*q+y*F+E*lt,this}multiplyScalar(t){let n=this.elements;return n[0]*=t,n[4]*=t,n[8]*=t,n[12]*=t,n[1]*=t,n[5]*=t,n[9]*=t,n[13]*=t,n[2]*=t,n[6]*=t,n[10]*=t,n[14]*=t,n[3]*=t,n[7]*=t,n[11]*=t,n[15]*=t,this}determinant(){let t=this.elements,n=t[0],i=t[4],s=t[8],a=t[12],r=t[1],o=t[5],l=t[9],c=t[13],f=t[2],p=t[6],d=t[10],h=t[14],x=t[3],b=t[7],g=t[11],u=t[15],m=l*h-c*d,_=o*h-c*p,y=o*d-l*p,E=r*h-c*f,A=r*d-l*f,v=r*p-o*f;return n*(b*m-g*_+u*y)-i*(x*m-g*E+u*A)+s*(x*_-b*E+u*v)-a*(x*y-b*A+g*v)}determinantAffine(){let t=this.elements,n=t[0],i=t[4],s=t[8],a=t[1],r=t[5],o=t[9],l=t[2],c=t[6],f=t[10];return n*(r*f-o*c)-i*(a*f-o*l)+s*(a*c-r*l)}transpose(){let t=this.elements,n;return n=t[1],t[1]=t[4],t[4]=n,n=t[2],t[2]=t[8],t[8]=n,n=t[6],t[6]=t[9],t[9]=n,n=t[3],t[3]=t[12],t[12]=n,n=t[7],t[7]=t[13],t[13]=n,n=t[11],t[11]=t[14],t[14]=n,this}setPosition(t,n,i){let s=this.elements;return t.isVector3?(s[12]=t.x,s[13]=t.y,s[14]=t.z):(s[12]=t,s[13]=n,s[14]=i),this}invert(){let t=this.elements,n=t[0],i=t[1],s=t[2],a=t[3],r=t[4],o=t[5],l=t[6],c=t[7],f=t[8],p=t[9],d=t[10],h=t[11],x=t[12],b=t[13],g=t[14],u=t[15],m=n*o-i*r,_=n*l-s*r,y=n*c-a*r,E=i*l-s*o,A=i*c-a*o,v=s*c-a*l,S=f*b-p*x,L=f*g-d*x,N=f*u-h*x,O=p*g-d*b,P=p*u-h*b,q=d*u-h*g,R=m*q-_*P+y*O+E*N-A*L+v*S;if(R===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let G=1/R;return t[0]=(o*q-l*P+c*O)*G,t[1]=(s*P-i*q-a*O)*G,t[2]=(b*v-g*A+u*E)*G,t[3]=(d*A-p*v-h*E)*G,t[4]=(l*N-r*q-c*L)*G,t[5]=(n*q-s*N+a*L)*G,t[6]=(g*y-x*v-u*_)*G,t[7]=(f*v-d*y+h*_)*G,t[8]=(r*P-o*N+c*S)*G,t[9]=(i*N-n*P-a*S)*G,t[10]=(x*A-b*y+u*m)*G,t[11]=(p*y-f*A-h*m)*G,t[12]=(o*L-r*O-l*S)*G,t[13]=(n*O-i*L+s*S)*G,t[14]=(b*_-x*E-g*m)*G,t[15]=(f*E-p*_+d*m)*G,this}scale(t){let n=this.elements,i=t.x,s=t.y,a=t.z;return n[0]*=i,n[4]*=s,n[8]*=a,n[1]*=i,n[5]*=s,n[9]*=a,n[2]*=i,n[6]*=s,n[10]*=a,n[3]*=i,n[7]*=s,n[11]*=a,this}getMaxScaleOnAxis(){let t=this.elements,n=t[0]*t[0]+t[1]*t[1]+t[2]*t[2],i=t[4]*t[4]+t[5]*t[5]+t[6]*t[6],s=t[8]*t[8]+t[9]*t[9]+t[10]*t[10];return Math.sqrt(Math.max(n,i,s))}makeTranslation(t,n,i){return t.isVector3?this.set(1,0,0,t.x,0,1,0,t.y,0,0,1,t.z,0,0,0,1):this.set(1,0,0,t,0,1,0,n,0,0,1,i,0,0,0,1),this}makeRotationX(t){let n=Math.cos(t),i=Math.sin(t);return this.set(1,0,0,0,0,n,-i,0,0,i,n,0,0,0,0,1),this}makeRotationY(t){let n=Math.cos(t),i=Math.sin(t);return this.set(n,0,i,0,0,1,0,0,-i,0,n,0,0,0,0,1),this}makeRotationZ(t){let n=Math.cos(t),i=Math.sin(t);return this.set(n,-i,0,0,i,n,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(t,n){let i=Math.cos(n),s=Math.sin(n),a=1-i,r=t.x,o=t.y,l=t.z,c=a*r,f=a*o;return this.set(c*r+i,c*o-s*l,c*l+s*o,0,c*o+s*l,f*o+i,f*l-s*r,0,c*l-s*o,f*l+s*r,a*l*l+i,0,0,0,0,1),this}makeScale(t,n,i){return this.set(t,0,0,0,0,n,0,0,0,0,i,0,0,0,0,1),this}makeShear(t,n,i,s,a,r){return this.set(1,i,a,0,t,1,r,0,n,s,1,0,0,0,0,1),this}compose(t,n,i){let s=this.elements,a=n._x,r=n._y,o=n._z,l=n._w,c=a+a,f=r+r,p=o+o,d=a*c,h=a*f,x=a*p,b=r*f,g=r*p,u=o*p,m=l*c,_=l*f,y=l*p,E=i.x,A=i.y,v=i.z;return s[0]=(1-(b+u))*E,s[1]=(h+y)*E,s[2]=(x-_)*E,s[3]=0,s[4]=(h-y)*A,s[5]=(1-(d+u))*A,s[6]=(g+m)*A,s[7]=0,s[8]=(x+_)*v,s[9]=(g-m)*v,s[10]=(1-(d+b))*v,s[11]=0,s[12]=t.x,s[13]=t.y,s[14]=t.z,s[15]=1,this}decompose(t,n,i){let s=this.elements;t.x=s[12],t.y=s[13],t.z=s[14];let a=this.determinantAffine();if(a===0)return i.set(1,1,1),n.identity(),this;let r=Vo.set(s[0],s[1],s[2]).length(),o=Vo.set(s[4],s[5],s[6]).length(),l=Vo.set(s[8],s[9],s[10]).length();a<0&&(r=-r),Wi.copy(this);let c=1/r,f=1/o,p=1/l;return Wi.elements[0]*=c,Wi.elements[1]*=c,Wi.elements[2]*=c,Wi.elements[4]*=f,Wi.elements[5]*=f,Wi.elements[6]*=f,Wi.elements[8]*=p,Wi.elements[9]*=p,Wi.elements[10]*=p,n.setFromRotationMatrix(Wi),i.x=r,i.y=o,i.z=l,this}makePerspective(t,n,i,s,a,r,o=Ui,l=!1){let c=this.elements,f=2*a/(n-t),p=2*a/(i-s),d=(n+t)/(n-t),h=(i+s)/(i-s),x,b;if(l)x=a/(r-a),b=r*a/(r-a);else if(o===Ui)x=-(r+a)/(r-a),b=-2*r*a/(r-a);else if(o===il)x=-r/(r-a),b=-r*a/(r-a);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+o);return c[0]=f,c[4]=0,c[8]=d,c[12]=0,c[1]=0,c[5]=p,c[9]=h,c[13]=0,c[2]=0,c[6]=0,c[10]=x,c[14]=b,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(t,n,i,s,a,r,o=Ui,l=!1){let c=this.elements,f=2/(n-t),p=2/(i-s),d=-(n+t)/(n-t),h=-(i+s)/(i-s),x,b;if(l)x=1/(r-a),b=r/(r-a);else if(o===Ui)x=-2/(r-a),b=-(r+a)/(r-a);else if(o===il)x=-1/(r-a),b=-a/(r-a);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+o);return c[0]=f,c[4]=0,c[8]=0,c[12]=d,c[1]=0,c[5]=p,c[9]=0,c[13]=h,c[2]=0,c[6]=0,c[10]=x,c[14]=b,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(t){let n=this.elements,i=t.elements;for(let s=0;s<16;s++)if(n[s]!==i[s])return!1;return!0}fromArray(t,n=0){for(let i=0;i<16;i++)this.elements[i]=t[i+n];return this}toArray(t=[],n=0){let i=this.elements;return t[n]=i[0],t[n+1]=i[1],t[n+2]=i[2],t[n+3]=i[3],t[n+4]=i[4],t[n+5]=i[5],t[n+6]=i[6],t[n+7]=i[7],t[n+8]=i[8],t[n+9]=i[9],t[n+10]=i[10],t[n+11]=i[11],t[n+12]=i[12],t[n+13]=i[13],t[n+14]=i[14],t[n+15]=i[15],t}};eh.prototype.isMatrix4=!0;Ie=eh,Vo=new Y,Wi=new Ie,W2=new Y(0,0,0),q2=new Y(1,1,1),Pa=new Y,sf=new Y,mi=new Y,R1=new Ie,D1=new _s,js=class e{constructor(t=0,n=0,i=0,s=e.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=n,this._z=i,this._order=s}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get order(){return this._order}set order(t){this._order=t,this._onChangeCallback()}set(t,n,i,s=this._order){return this._x=t,this._y=n,this._z=i,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(t){return this._x=t._x,this._y=t._y,this._z=t._z,this._order=t._order,this._onChangeCallback(),this}setFromRotationMatrix(t,n=this._order,i=!0){let s=t.elements,a=s[0],r=s[4],o=s[8],l=s[1],c=s[5],f=s[9],p=s[2],d=s[6],h=s[10];switch(n){case"XYZ":this._y=Math.asin(oe(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(-f,h),this._z=Math.atan2(-r,a)):(this._x=Math.atan2(d,c),this._z=0);break;case"YXZ":this._x=Math.asin(-oe(f,-1,1)),Math.abs(f)<.9999999?(this._y=Math.atan2(o,h),this._z=Math.atan2(l,c)):(this._y=Math.atan2(-p,a),this._z=0);break;case"ZXY":this._x=Math.asin(oe(d,-1,1)),Math.abs(d)<.9999999?(this._y=Math.atan2(-p,h),this._z=Math.atan2(-r,c)):(this._y=0,this._z=Math.atan2(l,a));break;case"ZYX":this._y=Math.asin(-oe(p,-1,1)),Math.abs(p)<.9999999?(this._x=Math.atan2(d,h),this._z=Math.atan2(l,a)):(this._x=0,this._z=Math.atan2(-r,c));break;case"YZX":this._z=Math.asin(oe(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-f,c),this._y=Math.atan2(-p,a)):(this._x=0,this._y=Math.atan2(o,h));break;case"XZY":this._z=Math.asin(-oe(r,-1,1)),Math.abs(r)<.9999999?(this._x=Math.atan2(d,c),this._y=Math.atan2(o,a)):(this._x=Math.atan2(-f,h),this._y=0);break;default:Ft("Euler: .setFromRotationMatrix() encountered an unknown order: "+n)}return this._order=n,i===!0&&this._onChangeCallback(),this}setFromQuaternion(t,n,i){return R1.makeRotationFromQuaternion(t),this.setFromRotationMatrix(R1,n,i)}setFromVector3(t,n=this._order){return this.set(t.x,t.y,t.z,n)}reorder(t){return D1.setFromEuler(this),this.setFromQuaternion(D1,t)}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._order===this._order}fromArray(t){return this._x=t[0],this._y=t[1],this._z=t[2],t[3]!==void 0&&(this._order=t[3]),this._onChangeCallback(),this}toArray(t=[],n=0){return t[n]=this._x,t[n+1]=this._y,t[n+2]=this._z,t[n+3]=this._order,t}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};js.DEFAULT_ORDER="XYZ";ol=class{constructor(){this.mask=1}set(t){this.mask=(1<<t|0)>>>0}enable(t){this.mask|=1<<t|0}enableAll(){this.mask=-1}toggle(t){this.mask^=1<<t|0}disable(t){this.mask&=~(1<<t|0)}disableAll(){this.mask=0}test(t){return(this.mask&t.mask)!==0}isEnabled(t){return(this.mask&(1<<t|0))!==0}},Y2=0,L1=new Y,Xo=new _s,Ws=new Ie,af=new Y,Ac=new Y,Z2=new Y,K2=new _s,O1=new Y(1,0,0),U1=new Y(0,1,0),I1=new Y(0,0,1),P1={type:"added"},J2={type:"removed"},Wo={type:"childadded",child:null},u0={type:"childremoved",child:null},Un=class e extends xs{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:Y2++}),this.uuid=xl(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=e.DEFAULT_UP.clone();let t=new Y,n=new js,i=new _s,s=new Y(1,1,1);function a(){i.setFromEuler(n,!1)}function r(){n.setFromQuaternion(i,void 0,!1)}n._onChange(a),i._onChange(r),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:n},quaternion:{configurable:!0,enumerable:!0,value:i},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new Ie},normalMatrix:{value:new Gt}}),this.matrix=new Ie,this.matrixWorld=new Ie,this.matrixAutoUpdate=e.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=e.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new ol,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(t){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(t),this.matrix.decompose(this.position,this.quaternion,this.scale),this.pivot!==null&&this.position.copy(this.pivot).applyMatrix4(this.matrix).sub(this.pivot)}applyQuaternion(t){return this.quaternion.premultiply(t),this}setRotationFromAxisAngle(t,n){this.quaternion.setFromAxisAngle(t,n)}setRotationFromEuler(t){this.quaternion.setFromEuler(t,!0)}setRotationFromMatrix(t){this.quaternion.setFromRotationMatrix(t)}setRotationFromQuaternion(t){this.quaternion.copy(t)}rotateOnAxis(t,n){return Xo.setFromAxisAngle(t,n),this.quaternion.multiply(Xo),this}rotateOnWorldAxis(t,n){return Xo.setFromAxisAngle(t,n),this.quaternion.premultiply(Xo),this}rotateX(t){return this.rotateOnAxis(O1,t)}rotateY(t){return this.rotateOnAxis(U1,t)}rotateZ(t){return this.rotateOnAxis(I1,t)}translateOnAxis(t,n){return L1.copy(t).applyQuaternion(this.quaternion),this.position.add(L1.multiplyScalar(n)),this}translateX(t){return this.translateOnAxis(O1,t)}translateY(t){return this.translateOnAxis(U1,t)}translateZ(t){return this.translateOnAxis(I1,t)}localToWorld(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(this.matrixWorld)}worldToLocal(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(Ws.copy(this.matrixWorld).invert())}lookAt(t,n,i){t.isVector3?af.copy(t):af.set(t,n,i);let s=this.parent;this.updateWorldMatrix(!0,!1),Ac.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?Ws.lookAt(Ac,af,this.up):Ws.lookAt(af,Ac,this.up),this.quaternion.setFromRotationMatrix(Ws),s&&(Ws.extractRotation(s.matrixWorld),Xo.setFromRotationMatrix(Ws),this.quaternion.premultiply(Xo.invert()))}add(t){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.add(arguments[n]);return this}return t===this?(Ht("Object3D.add: object can't be added as a child of itself.",t),this):(t&&t.isObject3D?(t.removeFromParent(),t.parent=this,this.children.push(t),t.dispatchEvent(P1),Wo.child=t,this.dispatchEvent(Wo),Wo.child=null):Ht("Object3D.add: object not an instance of THREE.Object3D.",t),this)}remove(t){if(arguments.length>1){for(let i=0;i<arguments.length;i++)this.remove(arguments[i]);return this}let n=this.children.indexOf(t);return n!==-1&&(t.parent=null,this.children.splice(n,1),t.dispatchEvent(J2),u0.child=t,this.dispatchEvent(u0),u0.child=null),this}removeFromParent(){let t=this.parent;return t!==null&&t.remove(this),this}clear(){return this.remove(...this.children)}attach(t){return this.updateWorldMatrix(!0,!1),Ws.copy(this.matrixWorld).invert(),t.parent!==null&&(t.parent.updateWorldMatrix(!0,!1),Ws.multiply(t.parent.matrixWorld)),t.applyMatrix4(Ws),t.removeFromParent(),t.parent=this,this.children.push(t),t.updateWorldMatrix(!1,!0),t.dispatchEvent(P1),Wo.child=t,this.dispatchEvent(Wo),Wo.child=null,this}getObjectById(t){return this.getObjectByProperty("id",t)}getObjectByName(t){return this.getObjectByProperty("name",t)}getObjectByProperty(t,n){if(this[t]===n)return this;for(let i=0,s=this.children.length;i<s;i++){let r=this.children[i].getObjectByProperty(t,n);if(r!==void 0)return r}}getObjectsByProperty(t,n,i=[]){this[t]===n&&i.push(this);let s=this.children;for(let a=0,r=s.length;a<r;a++)s[a].getObjectsByProperty(t,n,i);return i}getWorldPosition(t){return this.updateWorldMatrix(!0,!1),t.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Ac,t,Z2),t}getWorldScale(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Ac,K2,t),t}getWorldDirection(t){this.updateWorldMatrix(!0,!1);let n=this.matrixWorld.elements;return t.set(n[8],n[9],n[10]).normalize()}raycast(){}intersectsFrustum(){return!0}traverse(t){t(this);let n=this.children;for(let i=0,s=n.length;i<s;i++)n[i].traverse(t)}traverseVisible(t){if(this.visible===!1)return;t(this);let n=this.children;for(let i=0,s=n.length;i<s;i++)n[i].traverseVisible(t)}traverseAncestors(t){let n=this.parent;n!==null&&(t(n),n.traverseAncestors(t))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);let t=this.pivot;if(t!==null){let n=t.x,i=t.y,s=t.z,a=this.matrix.elements;a[12]+=n-a[0]*n-a[4]*i-a[8]*s,a[13]+=i-a[1]*n-a[5]*i-a[9]*s,a[14]+=s-a[2]*n-a[6]*i-a[10]*s}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(t){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||t)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,t=!0);let n=this.children;for(let i=0,s=n.length;i<s;i++)n[i].updateMatrixWorld(t)}updateWorldMatrix(t,n,i=!1){let s=this.parent;if(t===!0&&s!==null&&s.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||i)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,i=!0),n===!0){let a=this.children;for(let r=0,o=a.length;r<o;r++)a[r].updateWorldMatrix(!1,!0,i)}}toJSON(t){let n=t===void 0||typeof t=="string",i={};n&&(t={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},i.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});let s={};s.uuid=this.uuid,s.type=this.type,s.name=this.name,s.castShadow=this.castShadow,s.receiveShadow=this.receiveShadow,s.visible=this.visible,s.frustumCulled=this.frustumCulled,s.renderOrder=this.renderOrder,s.static=this.static,s.matrixAutoUpdate=this.matrixAutoUpdate,Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.pivot!==null&&(s.pivot=this.pivot.toArray()),this.morphTargetDictionary!==void 0&&(s.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(s.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isInstancedMesh&&(s.type="InstancedMesh",s.count=this.count,s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.geometryInfo=this._geometryInfo.map(o=>({...o,boundingBox:o.boundingBox?o.boundingBox.toJSON():void 0,boundingSphere:o.boundingSphere?o.boundingSphere.toJSON():void 0})),s.instanceInfo=this._instanceInfo.map(o=>({...o})),s.availableInstanceIds=this._availableInstanceIds.slice(),s.availableGeometryIds=this._availableGeometryIds.slice(),s.nextIndexStart=this._nextIndexStart,s.nextVertexStart=this._nextVertexStart,s.geometryCount=this._geometryCount,s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.matricesTexture=this._matricesTexture.toJSON(t),s.indirectTexture=this._indirectTexture.toJSON(t),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(t)),this.boundingSphere!==null&&(s.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(s.boundingBox=this.boundingBox.toJSON()));function a(o,l){return o[l.uuid]===void 0&&(o[l.uuid]=l.toJSON(t)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(t).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(t).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=a(t.geometries,this.geometry);let o=this.geometry.parameters;if(o!==void 0&&o.shapes!==void 0){let l=o.shapes;if(Array.isArray(l))for(let c=0,f=l.length;c<f;c++){let p=l[c];a(t.shapes,p)}else a(t.shapes,l)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(a(t.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let o=[];for(let l=0,c=this.material.length;l<c;l++)o.push(a(t.materials,this.material[l]));s.material=o}else s.material=a(t.materials,this.material);if(this.children.length>0){s.children=[];for(let o=0;o<this.children.length;o++)s.children.push(this.children[o].toJSON(t).object)}if(this.animations.length>0){s.animations=[];for(let o=0;o<this.animations.length;o++){let l=this.animations[o];s.animations.push(a(t.animations,l))}}if(n){let o=r(t.geometries),l=r(t.materials),c=r(t.textures),f=r(t.images),p=r(t.shapes),d=r(t.skeletons),h=r(t.animations),x=r(t.nodes);o.length>0&&(i.geometries=o),l.length>0&&(i.materials=l),c.length>0&&(i.textures=c),f.length>0&&(i.images=f),p.length>0&&(i.shapes=p),d.length>0&&(i.skeletons=d),h.length>0&&(i.animations=h),x.length>0&&(i.nodes=x)}return i.object=s,i;function r(o){let l=[];for(let c in o){let f=o[c];delete f.metadata,l.push(f)}return l}}clone(t){return new this.constructor().copy(this,t)}copy(t,n=!0){if(this.name=t.name,this.up.copy(t.up),this.position.copy(t.position),this.rotation.order=t.rotation.order,this.quaternion.copy(t.quaternion),this.scale.copy(t.scale),this.pivot=t.pivot!==null?t.pivot.clone():null,this.matrix.copy(t.matrix),this.matrixWorld.copy(t.matrixWorld),this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrixWorldAutoUpdate=t.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=t.matrixWorldNeedsUpdate,this.layers.mask=t.layers.mask,this.visible=t.visible,this.castShadow=t.castShadow,this.receiveShadow=t.receiveShadow,this.frustumCulled=t.frustumCulled,this.renderOrder=t.renderOrder,this.static=t.static,this.animations=t.animations.slice(),this.userData=JSON.parse(JSON.stringify(t.userData)),n===!0)for(let i=0;i<t.children.length;i++){let s=t.children[i];this.add(s.clone())}return this}dispose(){this.dispatchEvent({type:"dispose"})}};Un.DEFAULT_UP=new Y(0,1,0);Un.DEFAULT_MATRIX_AUTO_UPDATE=!0;Un.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;ei=class extends Un{constructor(){super(),this.isGroup=!0,this.type="Group"}},Q2={type:"move"},ll=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new ei,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new ei,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new Y,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new Y),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new ei,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new Y,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new Y,this._grip.eventsEnabled=!1),this._grip}dispatchEvent(t){return this._targetRay!==null&&this._targetRay.dispatchEvent(t),this._grip!==null&&this._grip.dispatchEvent(t),this._hand!==null&&this._hand.dispatchEvent(t),this}connect(t){if(t&&t.hand){let n=this._hand;if(n)for(let i of t.hand.values())this._getHandJoint(n,i)}return this.dispatchEvent({type:"connected",data:t}),this}disconnect(t){return this.dispatchEvent({type:"disconnected",data:t}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(t,n,i){let s=null,a=null,r=null,o=this._targetRay,l=this._grip,c=this._hand;if(t&&n.session.visibilityState!=="visible-blurred"){if(c&&t.hand){r=!0;for(let b of t.hand.values()){let g=n.getJointPose(b,i),u=this._getHandJoint(c,b);g!==null&&(u.matrix.fromArray(g.transform.matrix),u.matrix.decompose(u.position,u.quaternion,u.scale),u.matrixWorldNeedsUpdate=!0,u.jointRadius=g.radius),u.visible=g!==null}let f=c.joints["index-finger-tip"],p=c.joints["thumb-tip"],d=f.position.distanceTo(p.position),h=.02,x=.005;c.inputState.pinching&&d>h+x?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:t.handedness,target:this})):!c.inputState.pinching&&d<=h-x&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:t.handedness,target:this}))}else l!==null&&t.gripSpace&&(a=n.getPose(t.gripSpace,i),a!==null&&(l.matrix.fromArray(a.transform.matrix),l.matrix.decompose(l.position,l.quaternion,l.scale),l.matrixWorldNeedsUpdate=!0,a.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(a.linearVelocity)):l.hasLinearVelocity=!1,a.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(a.angularVelocity)):l.hasAngularVelocity=!1,l.eventsEnabled&&l.dispatchEvent({type:"gripUpdated",data:t,target:this})));o!==null&&(s=n.getPose(t.targetRaySpace,i),s===null&&a!==null&&(s=a),s!==null&&(o.matrix.fromArray(s.transform.matrix),o.matrix.decompose(o.position,o.quaternion,o.scale),o.matrixWorldNeedsUpdate=!0,s.linearVelocity?(o.hasLinearVelocity=!0,o.linearVelocity.copy(s.linearVelocity)):o.hasLinearVelocity=!1,s.angularVelocity?(o.hasAngularVelocity=!0,o.angularVelocity.copy(s.angularVelocity)):o.hasAngularVelocity=!1,this.dispatchEvent(Q2)))}return o!==null&&(o.visible=s!==null),l!==null&&(l.visible=a!==null),c!==null&&(c.visible=r!==null),this}_getHandJoint(t,n){if(t.joints[n.jointName]===void 0){let i=new ei;i.matrixAutoUpdate=!1,i.visible=!1,t.joints[n.jointName]=i,t.add(i)}return t.joints[n.jointName]}},IM={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},Fa={h:0,s:0,l:0},rf={h:0,s:0,l:0};Qt=class{constructor(t,n,i){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(t,n,i)}set(t,n,i){if(n===void 0&&i===void 0){let s=t;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(t,n,i);return this}setScalar(t){return this.r=t,this.g=t,this.b=t,this}setHex(t,n=vi){return t=Math.floor(t),this.r=(t>>16&255)/255,this.g=(t>>8&255)/255,this.b=(t&255)/255,re.colorSpaceToWorking(this,n),this}setRGB(t,n,i,s=re.workingColorSpace){return this.r=t,this.g=n,this.b=i,re.colorSpaceToWorking(this,s),this}setHSL(t,n,i,s=re.workingColorSpace){if(t=rv(t,1),n=oe(n,0,1),i=oe(i,0,1),n===0)this.r=this.g=this.b=i;else{let a=i<=.5?i*(1+n):i+n-i*n,r=2*i-a;this.r=d0(r,a,t+1/3),this.g=d0(r,a,t),this.b=d0(r,a,t-1/3)}return re.colorSpaceToWorking(this,s),this}setStyle(t,n=vi){function i(a){a!==void 0&&parseFloat(a)<1&&Ft("Color: Alpha component of "+t+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(t)){let a,r=s[1],o=s[2];switch(r){case"rgb":case"rgba":if(a=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return i(a[4]),this.setRGB(Math.min(255,parseInt(a[1],10))/255,Math.min(255,parseInt(a[2],10))/255,Math.min(255,parseInt(a[3],10))/255,n);if(a=/^\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return i(a[4]),this.setRGB(Math.min(100,parseFloat(a[1]))/100,Math.min(100,parseFloat(a[2]))/100,Math.min(100,parseFloat(a[3]))/100,n);break;case"hsl":case"hsla":if(a=/^\s*([+-]?(?:\d+(?:\.\d+)?|\.\d+))\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return i(a[4]),this.setHSL(parseFloat(a[1])/360,parseFloat(a[2])/100,parseFloat(a[3])/100,n);break;default:Ft("Color: Unknown color model "+t)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(t)){let a=s[1],r=a.length;if(r===3)return this.setRGB(parseInt(a.charAt(0),16)/15,parseInt(a.charAt(1),16)/15,parseInt(a.charAt(2),16)/15,n);if(r===6)return this.setHex(parseInt(a,16),n);Ft("Color: Invalid hex color "+t)}else if(t&&t.length>0)return this.setColorName(t,n);return this}setColorName(t,n=vi){let i=IM[t.toLowerCase()];return i!==void 0?this.setHex(i,n):Ft("Color: Unknown color "+t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(t){return this.r=t.r,this.g=t.g,this.b=t.b,this}copySRGBToLinear(t){return this.r=Js(t.r),this.g=Js(t.g),this.b=Js(t.b),this}copyLinearToSRGB(t){return this.r=el(t.r),this.g=el(t.g),this.b=el(t.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(t=vi){return re.workingToColorSpace(On.copy(this),t),Math.round(oe(On.r*255,0,255))*65536+Math.round(oe(On.g*255,0,255))*256+Math.round(oe(On.b*255,0,255))}getHexString(t=vi){return("000000"+this.getHex(t).toString(16)).slice(-6)}getHSL(t,n=re.workingColorSpace){re.workingToColorSpace(On.copy(this),n);let i=On.r,s=On.g,a=On.b,r=Math.max(i,s,a),o=Math.min(i,s,a),l,c,f=(o+r)/2;if(o===r)l=0,c=0;else{let p=r-o;switch(c=f<=.5?p/(r+o):p/(2-r-o),r){case i:l=(s-a)/p+(s<a?6:0);break;case s:l=(a-i)/p+2;break;case a:l=(i-s)/p+4;break}l/=6}return t.h=l,t.s=c,t.l=f,t}getRGB(t,n=re.workingColorSpace){return re.workingToColorSpace(On.copy(this),n),t.r=On.r,t.g=On.g,t.b=On.b,t}getStyle(t=vi){re.workingToColorSpace(On.copy(this),t);let n=On.r,i=On.g,s=On.b;return t!==vi?`color(${t} ${n.toFixed(3)} ${i.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(n*255)},${Math.round(i*255)},${Math.round(s*255)})`}offsetHSL(t,n,i){return this.getHSL(Fa),this.setHSL(Fa.h+t,Fa.s+n,Fa.l+i)}add(t){return this.r+=t.r,this.g+=t.g,this.b+=t.b,this}addColors(t,n){return this.r=t.r+n.r,this.g=t.g+n.g,this.b=t.b+n.b,this}addScalar(t){return this.r+=t,this.g+=t,this.b+=t,this}sub(t){return this.r=Math.max(0,this.r-t.r),this.g=Math.max(0,this.g-t.g),this.b=Math.max(0,this.b-t.b),this}multiply(t){return this.r*=t.r,this.g*=t.g,this.b*=t.b,this}multiplyScalar(t){return this.r*=t,this.g*=t,this.b*=t,this}lerp(t,n){return this.r+=(t.r-this.r)*n,this.g+=(t.g-this.g)*n,this.b+=(t.b-this.b)*n,this}lerpColors(t,n,i){return this.r=t.r+(n.r-t.r)*i,this.g=t.g+(n.g-t.g)*i,this.b=t.b+(n.b-t.b)*i,this}lerpHSL(t,n){this.getHSL(Fa),t.getHSL(rf);let i=Oc(Fa.h,rf.h,n),s=Oc(Fa.s,rf.s,n),a=Oc(Fa.l,rf.l,n);return this.setHSL(i,s,a),this}setFromVector3(t){return this.r=t.x,this.g=t.y,this.b=t.z,this}applyMatrix3(t){let n=this.r,i=this.g,s=this.b,a=t.elements;return this.r=a[0]*n+a[3]*i+a[6]*s,this.g=a[1]*n+a[4]*i+a[7]*s,this.b=a[2]*n+a[5]*i+a[8]*s,this}equals(t){return t.r===this.r&&t.g===this.g&&t.b===this.b}fromArray(t,n=0){return this.r=t[n],this.g=t[n+1],this.b=t[n+2],this}toArray(t=[],n=0){return t[n]=this.r,t[n+1]=this.g,t[n+2]=this.b,t}fromBufferAttribute(t,n){return this.r=t.getX(n),this.g=t.getY(n),this.b=t.getZ(n),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},On=new Qt;Qt.NAMES=IM;zc=class extends Un{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new js,this.environmentIntensity=1,this.environmentRotation=new js,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__!="undefined"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(t,n){return super.copy(t,n),this.background=t.background!==null?t.background.clone():null,this.environment=t.environment!==null?t.environment.clone():null,this.fog=t.fog!==null?t.fog.clone():null,this.backgroundBlurriness=t.backgroundBlurriness,this.backgroundIntensity=t.backgroundIntensity,this.backgroundRotation.copy(t.backgroundRotation),this.environmentIntensity=t.environmentIntensity,this.environmentRotation.copy(t.environmentRotation),this.overrideMaterial=t.overrideMaterial!==null?t.overrideMaterial.clone():null,this.matrixAutoUpdate=t.matrixAutoUpdate,this}toJSON(t){let n=super.toJSON(t);return this.fog!==null&&(n.object.fog=this.fog.toJSON()),n.object.backgroundBlurriness=this.backgroundBlurriness,n.object.backgroundIntensity=this.backgroundIntensity,n.object.backgroundRotation=this.backgroundRotation.toArray(),n.object.environmentIntensity=this.environmentIntensity,n.object.environmentRotation=this.environmentRotation.toArray(),n}},qi=new Y,qs=new Y,f0=new Y,Ys=new Y,qo=new Y,Yo=new Y,F1=new Y,h0=new Y,p0=new Y,m0=new Y,g0=new ze,v0=new ze,x0=new ze,Ga=class e{constructor(t=new Y,n=new Y,i=new Y){this.a=t,this.b=n,this.c=i}static getNormal(t,n,i,s){s.subVectors(i,n),qi.subVectors(t,n),s.cross(qi);let a=s.lengthSq();return a>0?s.multiplyScalar(1/Math.sqrt(a)):s.set(0,0,0)}static getBarycoord(t,n,i,s,a){qi.subVectors(s,n),qs.subVectors(i,n),f0.subVectors(t,n);let r=qi.dot(qi),o=qi.dot(qs),l=qi.dot(f0),c=qs.dot(qs),f=qs.dot(f0),p=r*c-o*o;if(p===0)return a.set(0,0,0),null;let d=1/p,h=(c*l-o*f)*d,x=(r*f-o*l)*d;return a.set(1-h-x,x,h)}static containsPoint(t,n,i,s){return this.getBarycoord(t,n,i,s,Ys)===null?!1:Ys.x>=0&&Ys.y>=0&&Ys.x+Ys.y<=1}static getInterpolation(t,n,i,s,a,r,o,l){return this.getBarycoord(t,n,i,s,Ys)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(a,Ys.x),l.addScaledVector(r,Ys.y),l.addScaledVector(o,Ys.z),l)}static getInterpolatedAttribute(t,n,i,s,a,r){return g0.setScalar(0),v0.setScalar(0),x0.setScalar(0),g0.fromBufferAttribute(t,n),v0.fromBufferAttribute(t,i),x0.fromBufferAttribute(t,s),r.setScalar(0),r.addScaledVector(g0,a.x),r.addScaledVector(v0,a.y),r.addScaledVector(x0,a.z),r}static isFrontFacing(t,n,i,s){return qi.subVectors(i,n),qs.subVectors(t,n),qi.cross(qs).dot(s)<0}set(t,n,i){return this.a.copy(t),this.b.copy(n),this.c.copy(i),this}setFromPointsAndIndices(t,n,i,s){return this.a.copy(t[n]),this.b.copy(t[i]),this.c.copy(t[s]),this}setFromAttributeAndIndices(t,n,i,s){return this.a.fromBufferAttribute(t,n),this.b.fromBufferAttribute(t,i),this.c.fromBufferAttribute(t,s),this}clone(){return new this.constructor().copy(this)}copy(t){return this.a.copy(t.a),this.b.copy(t.b),this.c.copy(t.c),this}getArea(){return qi.subVectors(this.c,this.b),qs.subVectors(this.a,this.b),qi.cross(qs).length()*.5}getMidpoint(t){return t.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return e.getNormal(this.a,this.b,this.c,t)}getPlane(t){return t.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,n){return e.getBarycoord(t,this.a,this.b,this.c,n)}getInterpolation(t,n,i,s,a){return e.getInterpolation(t,this.a,this.b,this.c,n,i,s,a)}containsPoint(t){return e.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return e.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(t){return t.intersectsTriangle(this)}closestPointToPoint(t,n){let i=this.a,s=this.b,a=this.c,r,o;qo.subVectors(s,i),Yo.subVectors(a,i),h0.subVectors(t,i);let l=qo.dot(h0),c=Yo.dot(h0);if(l<=0&&c<=0)return n.copy(i);p0.subVectors(t,s);let f=qo.dot(p0),p=Yo.dot(p0);if(f>=0&&p<=f)return n.copy(s);let d=l*p-f*c;if(d<=0&&l>=0&&f<=0&&l-f>0)return r=l/(l-f),n.copy(i).addScaledVector(qo,r);m0.subVectors(t,a);let h=qo.dot(m0),x=Yo.dot(m0);if(x>=0&&h<=x)return n.copy(a);let b=h*c-l*x;if(b<=0&&c>=0&&x<=0)return o=c/(c-x),n.copy(i).addScaledVector(Yo,o);let g=f*x-h*p;if(g<=0&&p-f>=0&&h-x>=0)return F1.subVectors(a,s),o=(p-f)/(p-f+(h-x)),n.copy(s).addScaledVector(F1,o);let u=1/(g+b+d);return r=b*u,o=d*u,n.copy(i).addScaledVector(qo,r).addScaledVector(Yo,o)}equals(t){return t.a.equals(this.a)&&t.b.equals(this.b)&&t.c.equals(this.c)}},ka=class{constructor(t=new Y(1/0,1/0,1/0),n=new Y(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=t,this.max=n}set(t,n){return this.min.copy(t),this.max.copy(n),this}setFromArray(t){this.makeEmpty();for(let n=0,i=t.length;n<i;n+=3)this.expandByPoint(Yi.fromArray(t,n));return this}setFromBufferAttribute(t){this.makeEmpty();for(let n=0,i=t.count;n<i;n++)this.expandByPoint(Yi.fromBufferAttribute(t,n));return this}setFromPoints(t){this.makeEmpty();for(let n=0,i=t.length;n<i;n++)this.expandByPoint(t[n]);return this}setFromCenterAndSize(t,n){let i=Yi.copy(n).multiplyScalar(.5);return this.min.copy(t).sub(i),this.max.copy(t).add(i),this}setFromObject(t,n=!1){return this.makeEmpty(),this.expandByObject(t,n)}clone(){return new this.constructor().copy(this)}copy(t){return this.min.copy(t.min),this.max.copy(t.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(t){return this.isEmpty()?t.set(0,0,0):t.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(t){return this.isEmpty()?t.set(0,0,0):t.subVectors(this.max,this.min)}expandByPoint(t){return this.min.min(t),this.max.max(t),this}expandByVector(t){return this.min.sub(t),this.max.add(t),this}expandByScalar(t){return this.min.addScalar(-t),this.max.addScalar(t),this}expandByObject(t,n=!1){t.updateWorldMatrix(!1,!1);let i=t.geometry;if(i!==void 0){let a=i.getAttribute("position");if(n===!0&&a!==void 0&&t.isInstancedMesh!==!0&&t.isBatchedMesh!==!0)for(let r=0,o=a.count;r<o;r++)t.isMesh===!0?t.getVertexPosition(r,Yi):Yi.fromBufferAttribute(a,r),Yi.applyMatrix4(t.matrixWorld),this.expandByPoint(Yi);else t.boundingBox!==void 0?(t.boundingBox===null&&t.computeBoundingBox(),of.copy(t.boundingBox)):(i.boundingBox===null&&i.computeBoundingBox(),of.copy(i.boundingBox)),of.applyMatrix4(t.matrixWorld),this.union(of)}let s=t.children;for(let a=0,r=s.length;a<r;a++)this.expandByObject(s[a],n);return this}containsPoint(t){return t.x>=this.min.x&&t.x<=this.max.x&&t.y>=this.min.y&&t.y<=this.max.y&&t.z>=this.min.z&&t.z<=this.max.z}containsBox(t){return this.min.x<=t.min.x&&t.max.x<=this.max.x&&this.min.y<=t.min.y&&t.max.y<=this.max.y&&this.min.z<=t.min.z&&t.max.z<=this.max.z}getParameter(t,n){return n.set((t.x-this.min.x)/(this.max.x-this.min.x),(t.y-this.min.y)/(this.max.y-this.min.y),(t.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(t){return t.max.x>=this.min.x&&t.min.x<=this.max.x&&t.max.y>=this.min.y&&t.min.y<=this.max.y&&t.max.z>=this.min.z&&t.min.z<=this.max.z}intersectsSphere(t){return this.clampPoint(t.center,Yi),Yi.distanceToSquared(t.center)<=t.radius*t.radius}intersectsPlane(t){let n,i;return t.normal.x>0?(n=t.normal.x*this.min.x,i=t.normal.x*this.max.x):(n=t.normal.x*this.max.x,i=t.normal.x*this.min.x),t.normal.y>0?(n+=t.normal.y*this.min.y,i+=t.normal.y*this.max.y):(n+=t.normal.y*this.max.y,i+=t.normal.y*this.min.y),t.normal.z>0?(n+=t.normal.z*this.min.z,i+=t.normal.z*this.max.z):(n+=t.normal.z*this.max.z,i+=t.normal.z*this.min.z),n<=-t.constant&&i>=-t.constant}intersectsTriangle(t){if(this.isEmpty())return!1;this.getCenter(Cc),lf.subVectors(this.max,Cc),Zo.subVectors(t.a,Cc),Ko.subVectors(t.b,Cc),Jo.subVectors(t.c,Cc),Ba.subVectors(Ko,Zo),za.subVectors(Jo,Ko),Tr.subVectors(Zo,Jo);let n=[0,-Ba.z,Ba.y,0,-za.z,za.y,0,-Tr.z,Tr.y,Ba.z,0,-Ba.x,za.z,0,-za.x,Tr.z,0,-Tr.x,-Ba.y,Ba.x,0,-za.y,za.x,0,-Tr.y,Tr.x,0];return!_0(n,Zo,Ko,Jo,lf)||(n=[1,0,0,0,1,0,0,0,1],!_0(n,Zo,Ko,Jo,lf))?!1:(cf.crossVectors(Ba,za),n=[cf.x,cf.y,cf.z],_0(n,Zo,Ko,Jo,lf))}clampPoint(t,n){return n.copy(t).clamp(this.min,this.max)}distanceToPoint(t){return this.clampPoint(t,Yi).distanceTo(t)}getBoundingSphere(t){return this.isEmpty()?t.makeEmpty():(this.getCenter(t.center),t.radius=this.getSize(Yi).length()*.5),t}intersect(t){return this.min.max(t.min),this.max.min(t.max),this.isEmpty()&&this.makeEmpty(),this}union(t){return this.min.min(t.min),this.max.max(t.max),this}applyMatrix4(t){return this.isEmpty()?this:(Zs[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(t),Zs[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(t),Zs[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(t),Zs[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(t),Zs[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(t),Zs[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(t),Zs[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(t),Zs[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(t),this.setFromPoints(Zs),this)}translate(t){return this.min.add(t),this.max.add(t),this}equals(t){return t.min.equals(this.min)&&t.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(t){return this.min.fromArray(t.min),this.max.fromArray(t.max),this}},Zs=[new Y,new Y,new Y,new Y,new Y,new Y,new Y,new Y],Yi=new Y,of=new ka,Zo=new Y,Ko=new Y,Jo=new Y,Ba=new Y,za=new Y,Tr=new Y,Cc=new Y,lf=new Y,cf=new Y,Ar=new Y;$e=new Y,uf=new Jt,j2=0,vs=class extends xs{constructor(t,n,i=!1){if(super(),Array.isArray(t))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:j2++}),this.name="",this.array=t,this.itemSize=n,this.count=t!==void 0?t.length/n:0,this.normalized=i,this.usage=CM,this.updateRanges=[],this.gpuType=Ji,this.version=0,this._normalizationScale=t!==void 0?lv(t):void 0}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,n){this.updateRanges.push({start:t,count:n})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.name=t.name,this.array=new t.array.constructor(t.array),this.itemSize=t.itemSize,this.count=t.count,this.normalized=t.normalized,this.usage=t.usage,this.gpuType=t.gpuType,this._normalizationScale=t._normalizationScale,this}copyAt(t,n,i){t*=this.itemSize,i*=n.itemSize;for(let s=0,a=this.itemSize;s<a;s++)this.array[t+s]=n.array[i+s];return this}copyArray(t){return this.array.set(t),this}applyMatrix3(t){if(this.itemSize===2)for(let n=0,i=this.count;n<i;n++)uf.fromBufferAttribute(this,n),uf.applyMatrix3(t),this.setXY(n,uf.x,uf.y);else if(this.itemSize===3)for(let n=0,i=this.count;n<i;n++)$e.fromBufferAttribute(this,n),$e.applyMatrix3(t),this.setXYZ(n,$e.x,$e.y,$e.z);return this}applyMatrix4(t){for(let n=0,i=this.count;n<i;n++)$e.fromBufferAttribute(this,n),$e.applyMatrix4(t),this.setXYZ(n,$e.x,$e.y,$e.z);return this}applyNormalMatrix(t){for(let n=0,i=this.count;n<i;n++)$e.fromBufferAttribute(this,n),$e.applyNormalMatrix(t),this.setXYZ(n,$e.x,$e.y,$e.z);return this}transformDirection(t){for(let n=0,i=this.count;n<i;n++)$e.fromBufferAttribute(this,n),$e.transformDirection(t),this.setXYZ(n,$e.x,$e.y,$e.z);return this}set(t,n=0){return this.array.set(t,n),this}getComponent(t,n){let i=this.array[t*this.itemSize+n];return this.normalized&&(i=this._denormalize(i)),i}setComponent(t,n,i){return this.normalized&&(i=this._normalize(i)),this.array[t*this.itemSize+n]=i,this}getX(t){let n=this.array[t*this.itemSize];return this.normalized&&(n=this._denormalize(n)),n}setX(t,n){return this.normalized&&(n=this._normalize(n)),this.array[t*this.itemSize]=n,this}getY(t){let n=this.array[t*this.itemSize+1];return this.normalized&&(n=this._denormalize(n)),n}setY(t,n){return this.normalized&&(n=this._normalize(n)),this.array[t*this.itemSize+1]=n,this}getZ(t){let n=this.array[t*this.itemSize+2];return this.normalized&&(n=this._denormalize(n)),n}setZ(t,n){return this.normalized&&(n=this._normalize(n)),this.array[t*this.itemSize+2]=n,this}getW(t){let n=this.array[t*this.itemSize+3];return this.normalized&&(n=this._denormalize(n)),n}setW(t,n){return this.normalized&&(n=this._normalize(n)),this.array[t*this.itemSize+3]=n,this}setXY(t,n,i){return t*=this.itemSize,this.normalized&&(n=this._normalize(n),i=this._normalize(i)),this.array[t+0]=n,this.array[t+1]=i,this}setXYZ(t,n,i,s){return t*=this.itemSize,this.normalized&&(n=this._normalize(n),i=this._normalize(i),s=this._normalize(s)),this.array[t+0]=n,this.array[t+1]=i,this.array[t+2]=s,this}setXYZW(t,n,i,s,a){return t*=this.itemSize,this.normalized&&(n=this._normalize(n),i=this._normalize(i),s=this._normalize(s),a=this._normalize(a)),this.array[t+0]=n,this.array[t+1]=i,this.array[t+2]=s,this.array[t+3]=a,this}onUpload(t){return this.onUploadCallback=t,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let t={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return t.name=this.name,t.usage=this.usage,t.gpuType=this.gpuType,t}dispose(){this.dispatchEvent({type:"dispose"})}_denormalize(t){let n=this._normalizationScale;return n!==void 0?Math.max(t/n,-1):OM(t,this.array)}_normalize(t){let n=this._normalizationScale;return n!==void 0?Math.round(t*n):UM(t,this.array)}},Hc=class extends vs{constructor(t,n,i){super(new Uint16Array(t),n,i)}},Gc=class extends vs{constructor(t,n,i){super(new Uint32Array(t),n,i)}},Ce=class extends vs{constructor(t,n,i){super(new Float32Array(t),n,i)}},$2=new ka,Nc=new Y,y0=new Y,cl=class{constructor(t=new Y,n=-1){this.isSphere=!0,this.center=t,this.radius=n}set(t,n){return this.center.copy(t),this.radius=n,this}setFromPoints(t,n){let i=this.center;n!==void 0?i.copy(n):$2.setFromPoints(t).getCenter(i);let s=0;for(let a=0,r=t.length;a<r;a++)s=Math.max(s,i.distanceToSquared(t[a]));return this.radius=Math.sqrt(s),this}copy(t){return this.center.copy(t.center),this.radius=t.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(t){return t.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(t){return t.distanceTo(this.center)-this.radius}intersectsSphere(t){let n=this.radius+t.radius;return t.center.distanceToSquared(this.center)<=n*n}intersectsBox(t){return t.intersectsSphere(this)}intersectsPlane(t){return Math.abs(t.distanceToPoint(this.center))<=this.radius}clampPoint(t,n){let i=this.center.distanceToSquared(t);return n.copy(t),i>this.radius*this.radius&&(n.sub(this.center).normalize(),n.multiplyScalar(this.radius).add(this.center)),n}getBoundingBox(t){return this.isEmpty()?(t.makeEmpty(),t):(t.set(this.center,this.center),t.expandByScalar(this.radius),t)}applyMatrix4(t){return this.center.applyMatrix4(t),this.radius=this.radius*t.getMaxScaleOnAxis(),this}translate(t){return this.center.add(t),this}expandByPoint(t){if(this.isEmpty())return this.center.copy(t),this.radius=0,this;Nc.subVectors(t,this.center);let n=Nc.lengthSq();if(n>this.radius*this.radius){let i=Math.sqrt(n),s=(i-this.radius)*.5;this.center.addScaledVector(Nc,s/i),this.radius+=s}return this}union(t){return t.isEmpty()?this:this.isEmpty()?(this.copy(t),this):(this.center.equals(t.center)===!0?this.radius=Math.max(this.radius,t.radius):(y0.subVectors(t.center,this.center).setLength(t.radius),this.expandByPoint(Nc.copy(t.center).add(y0)),this.expandByPoint(Nc.copy(t.center).sub(y0))),this)}equals(t){return t.center.equals(this.center)&&t.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(t){return this.radius=t.radius,this.center.fromArray(t.center),this}},tC=0,Oi=new Ie,b0=new Un,Qo=new Y,gi=new ka,Rc=new ka,pn=new Y,yi=class e extends xs{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:tC++}),this.uuid=xl(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={},this._transformed=!1}getIndex(){return this.index}setIndex(t){return Array.isArray(t)?this.index=new(E2(t)?Gc:Hc)(t,1):this.index=t,this}setIndirect(t,n=0){return this.indirect=t,this.indirectOffset=n,this}getIndirect(){return this.indirect}getAttribute(t){return this.attributes[t]}setAttribute(t,n){return this.attributes[t]=n,this}deleteAttribute(t){return delete this.attributes[t],this}hasAttribute(t){return this.attributes[t]!==void 0}addGroup(t,n,i=0){this.groups.push({start:t,count:n,materialIndex:i})}clearGroups(){this.groups=[]}setDrawRange(t,n){this.drawRange.start=t,this.drawRange.count=n}applyMatrix4(t){let n=this.attributes.position;n!==void 0&&(n.applyMatrix4(t),n.needsUpdate=!0);let i=this.attributes.normal;if(i!==void 0){let a=new Gt().getNormalMatrix(t);i.applyNormalMatrix(a),i.needsUpdate=!0}let s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(t),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this._transformed=!0,this}applyQuaternion(t){return Oi.makeRotationFromQuaternion(t),this.applyMatrix4(Oi),this}rotateX(t){return Oi.makeRotationX(t),this.applyMatrix4(Oi),this}rotateY(t){return Oi.makeRotationY(t),this.applyMatrix4(Oi),this}rotateZ(t){return Oi.makeRotationZ(t),this.applyMatrix4(Oi),this}translate(t,n,i){return Oi.makeTranslation(t,n,i),this.applyMatrix4(Oi),this}scale(t,n,i){return Oi.makeScale(t,n,i),this.applyMatrix4(Oi),this}lookAt(t){return b0.lookAt(t),b0.updateMatrix(),this.applyMatrix4(b0.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(Qo).negate(),this.translate(Qo.x,Qo.y,Qo.z),this}setFromPoints(t){let n=this.getAttribute("position");if(n===void 0){let i=[];for(let s=0,a=t.length;s<a;s++){let r=t[s];i.push(r.x,r.y,r.z||0)}this.setAttribute("position",new Ce(i,3))}else{let i=Math.min(t.length,n.count);for(let s=0;s<i;s++){let a=t[s];n.setXYZ(s,a.x,a.y,a.z||0)}t.length>n.count&&Ft("BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),n.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new ka);let t=this.attributes.position,n=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){Ht("BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new Y(-1/0,-1/0,-1/0),new Y(1/0,1/0,1/0));return}if(t!==void 0){if(this.boundingBox.setFromBufferAttribute(t),n)for(let i=0,s=n.length;i<s;i++){let a=n[i];gi.setFromBufferAttribute(a),this.morphTargetsRelative?(pn.addVectors(this.boundingBox.min,gi.min),this.boundingBox.expandByPoint(pn),pn.addVectors(this.boundingBox.max,gi.max),this.boundingBox.expandByPoint(pn)):(this.boundingBox.expandByPoint(gi.min),this.boundingBox.expandByPoint(gi.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&Ht('BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new cl);let t=this.attributes.position,n=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){Ht("BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new Y,1/0);return}if(t){let i=this.boundingSphere.center;if(gi.setFromBufferAttribute(t),n)for(let a=0,r=n.length;a<r;a++){let o=n[a];Rc.setFromBufferAttribute(o),this.morphTargetsRelative?(pn.addVectors(gi.min,Rc.min),gi.expandByPoint(pn),pn.addVectors(gi.max,Rc.max),gi.expandByPoint(pn)):(gi.expandByPoint(Rc.min),gi.expandByPoint(Rc.max))}gi.getCenter(i);let s=0;for(let a=0,r=t.count;a<r;a++)pn.fromBufferAttribute(t,a),s=Math.max(s,i.distanceToSquared(pn));if(n)for(let a=0,r=n.length;a<r;a++){let o=n[a],l=this.morphTargetsRelative;for(let c=0,f=o.count;c<f;c++)pn.fromBufferAttribute(o,c),l&&(Qo.fromBufferAttribute(t,c),pn.add(Qo)),s=Math.max(s,i.distanceToSquared(pn))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&Ht('BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let t=this.index,n=this.attributes;if(t===null||n.position===void 0||n.normal===void 0||n.uv===void 0){Ht("BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let i=n.position,s=n.normal,a=n.uv,r=this.getAttribute("tangent");(r===void 0||r.count!==i.count)&&(r=new vs(new Float32Array(4*i.count),4),this.setAttribute("tangent",r));let o=[],l=[],c=new Uint8Array(i.count);for(let L=0;L<i.count;L++)o[L]=new Y,l[L]=new Y;let f=new Y,p=new Y,d=new Y,h=new Jt,x=new Jt,b=new Jt,g=new Y,u=new Y;function m(L,N,O){c[L]=c[N]=c[O]=1,f.fromBufferAttribute(i,L),p.fromBufferAttribute(i,N),d.fromBufferAttribute(i,O),h.fromBufferAttribute(a,L),x.fromBufferAttribute(a,N),b.fromBufferAttribute(a,O),p.sub(f),d.sub(f),x.sub(h),b.sub(h);let P=1/(x.x*b.y-b.x*x.y);isFinite(P)&&(g.copy(p).multiplyScalar(b.y).addScaledVector(d,-x.y).multiplyScalar(P),u.copy(d).multiplyScalar(x.x).addScaledVector(p,-b.x).multiplyScalar(P),o[L].add(g),o[N].add(g),o[O].add(g),l[L].add(u),l[N].add(u),l[O].add(u))}let _=this.groups;_.length===0&&(_=[{start:0,count:t.count}]);for(let L=0,N=_.length;L<N;++L){let O=_[L],P=O.start,q=O.count;for(let R=P,G=P+q;R<G;R+=3)m(t.getX(R+0),t.getX(R+1),t.getX(R+2))}let y=new Y,E=new Y,A=new Y,v=new Y;function S(L){A.fromBufferAttribute(s,L),v.copy(A);let N=o[L];y.copy(N),y.sub(A.multiplyScalar(A.dot(N))).normalize(),E.crossVectors(v,N);let P=E.dot(l[L])<0?-1:1;r.setXYZW(L,y.x,y.y,y.z,P)}for(let L=0,N=i.count;L<N;++L)c[L]&&S(L);this._transformed=!0}computeVertexNormals(){let t=this.index,n=this.getAttribute("position");if(n!==void 0){let i=this.getAttribute("normal");if(i===void 0||i.count!==n.count)i=new vs(new Float32Array(n.count*3),3),this.setAttribute("normal",i);else for(let d=0,h=i.count;d<h;d++)i.setXYZ(d,0,0,0);let s=new Y,a=new Y,r=new Y,o=new Y,l=new Y,c=new Y,f=new Y,p=new Y;if(t)for(let d=0,h=t.count;d<h;d+=3){let x=t.getX(d+0),b=t.getX(d+1),g=t.getX(d+2);s.fromBufferAttribute(n,x),a.fromBufferAttribute(n,b),r.fromBufferAttribute(n,g),f.subVectors(r,a),p.subVectors(s,a),f.cross(p),o.fromBufferAttribute(i,x),l.fromBufferAttribute(i,b),c.fromBufferAttribute(i,g),o.add(f),l.add(f),c.add(f),i.setXYZ(x,o.x,o.y,o.z),i.setXYZ(b,l.x,l.y,l.z),i.setXYZ(g,c.x,c.y,c.z)}else for(let d=0,h=n.count;d<h;d+=3)s.fromBufferAttribute(n,d+0),a.fromBufferAttribute(n,d+1),r.fromBufferAttribute(n,d+2),f.subVectors(r,a),p.subVectors(s,a),f.cross(p),i.setXYZ(d+0,f.x,f.y,f.z),i.setXYZ(d+1,f.x,f.y,f.z),i.setXYZ(d+2,f.x,f.y,f.z);this.normalizeNormals(),i.needsUpdate=!0}}normalizeNormals(){let t=this.attributes.normal;for(let n=0,i=t.count;n<i;n++)pn.fromBufferAttribute(t,n),pn.normalize(),t.setXYZ(n,pn.x,pn.y,pn.z)}toNonIndexed(){function t(o,l){let c=o.array,f=o.itemSize,p=o.normalized,d=new c.constructor(l.length*f),h=0,x=0;for(let b=0,g=l.length;b<g;b++){o.isInterleavedBufferAttribute?h=l[b]*o.data.stride+o.offset:h=l[b]*f;for(let u=0;u<f;u++)d[x++]=c[h++]}return new vs(d,f,p)}if(this.index===null)return Ft("BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let n=new e,i=this.index.array,s=this.attributes;for(let o in s){let l=s[o],c=t(l,i);n.setAttribute(o,c)}let a=this.morphAttributes;for(let o in a){let l=[],c=a[o];for(let f=0,p=c.length;f<p;f++){let d=c[f],h=t(d,i);l.push(h)}n.morphAttributes[o]=l}n.morphTargetsRelative=this.morphTargetsRelative;let r=this.groups;for(let o=0,l=r.length;o<l;o++){let c=r[o];n.addGroup(c.start,c.count,c.materialIndex)}return n}toJSON(){let t={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(t.uuid=this.uuid,t.type=this.parameters!==void 0&&this._transformed===!0?"BufferGeometry":this.type,t.name=this.name,Object.keys(this.userData).length>0&&(t.userData=this.userData),this.parameters!==void 0&&this._transformed!==!0){let l=this.parameters;for(let c in l)l[c]!==void 0&&(t[c]=l[c]);return t}t.data={attributes:{}};let n=this.index;n!==null&&(t.data.index={type:n.array.constructor.name,array:Array.prototype.slice.call(n.array)});let i=this.attributes;for(let l in i){let c=i[l];t.data.attributes[l]=c.toJSON(t.data)}let s={},a=!1;for(let l in this.morphAttributes){let c=this.morphAttributes[l],f=[];for(let p=0,d=c.length;p<d;p++){let h=c[p];f.push(h.toJSON(t.data))}f.length>0&&(s[l]=f,a=!0)}a&&(t.data.morphAttributes=s,t.data.morphTargetsRelative=this.morphTargetsRelative);let r=this.groups;r.length>0&&(t.data.groups=JSON.parse(JSON.stringify(r)));let o=this.boundingSphere;return o!==null&&(t.data.boundingSphere=o.toJSON()),t}clone(){return new this.constructor().copy(this)}copy(t){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let n={};this.name=t.name;let i=t.index;i!==null&&this.setIndex(i.clone());let s=t.attributes;for(let c in s){let f=s[c];this.setAttribute(c,f.clone(n))}let a=t.morphAttributes;for(let c in a){let f=[],p=a[c];for(let d=0,h=p.length;d<h;d++)f.push(p[d].clone(n));this.morphAttributes[c]=f}this.morphTargetsRelative=t.morphTargetsRelative;let r=t.groups;for(let c=0,f=r.length;c<f;c++){let p=r[c];this.addGroup(p.start,p.count,p.materialIndex)}let o=t.boundingBox;o!==null&&(this.boundingBox=o.clone());let l=t.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=t.drawRange.start,this.drawRange.count=t.drawRange.count,this.userData=t.userData,this._transformed=t._transformed,this}dispose(){this.dispatchEvent({type:"dispose"})}},S0=new Y,eC=new Y,nC=new Gt,Zi=class{constructor(t=new Y(1,0,0),n=0){this.isPlane=!0,this.normal=t,this.constant=n}set(t,n){return this.normal.copy(t),this.constant=n,this}setComponents(t,n,i,s){return this.normal.set(t,n,i),this.constant=s,this}setFromNormalAndCoplanarPoint(t,n){return this.normal.copy(t),this.constant=-n.dot(this.normal),this}setFromCoplanarPoints(t,n,i){let s=S0.subVectors(i,n).cross(eC.subVectors(t,n)).normalize();return this.setFromNormalAndCoplanarPoint(s,t),this}copy(t){return this.normal.copy(t.normal),this.constant=t.constant,this}normalize(){let t=1/this.normal.length();return this.normal.multiplyScalar(t),this.constant*=t,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(t){return this.normal.dot(t)+this.constant}distanceToSphere(t){return this.distanceToPoint(t.center)-t.radius}projectPoint(t,n){return n.copy(t).addScaledVector(this.normal,-this.distanceToPoint(t))}intersectLine(t,n,i=!0){let s=t.delta(S0),a=this.normal.dot(s);if(a===0)return this.distanceToPoint(t.start)===0?n.copy(t.start):null;let r=-(t.start.dot(this.normal)+this.constant)/a;return i===!0&&(r<0||r>1)?null:n.copy(t.start).addScaledVector(s,r)}intersectsLine(t){let n=this.distanceToPoint(t.start),i=this.distanceToPoint(t.end);return n<0&&i>0||i<0&&n>0}intersectsBox(t){return t.intersectsPlane(this)}intersectsSphere(t){return t.intersectsPlane(this)}coplanarPoint(t){return t.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(t,n){let i=n||nC.getNormalMatrix(t),s=this.coplanarPoint(S0).applyMatrix4(t),a=this.normal.applyMatrix3(i).normalize();return this.constant=-s.dot(a),this}translate(t){return this.constant-=t.dot(this.normal),this}equals(t){return t.normal.equals(this.normal)&&t.constant===this.constant}clone(){return new this.constructor().copy(this)}toJSON(){return{normal:this.normal.toArray(),constant:this.constant}}fromJSON(t){return this.normal.fromArray(t.normal),this.constant=t.constant,this}},iC=0,Va=class extends xs{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:iC++}),this.uuid=xl(),this.name="",this.type="Material",this.blending=ml,this.side=Ka,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=B0,this.blendDst=z0,this.blendEquation=Ir,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new Qt(0,0,0),this.blendAlpha=0,this.depthFunc=nl,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=SM,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=Ef,this.stencilZFail=Ef,this.stencilZPass=Ef,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(t){this._alphaTest>0!=t>0&&this.version++,this._alphaTest=t}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(t){if(t!==void 0)for(let n in t){let i=t[n];if(i===void 0){Ft(`Material: parameter '${n}' has value of undefined.`);continue}let s=this[n];if(s===void 0){Ft(`Material: '${n}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(i):s&&s.isVector2&&i&&i.isVector2||s&&s.isEuler&&i&&i.isEuler||s&&s.isVector3&&i&&i.isVector3?s.copy(i):this[n]=i}}toJSON(t){let n=t===void 0||typeof t=="string";n&&(t={textures:{},images:{}});let i={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};i.uuid=this.uuid,i.type=this.type,i.blending=this.blending,i.side=this.side,i.shadowSide=this.shadowSide,i.vertexColors=this.vertexColors,i.opacity=this.opacity,i.transparent=this.transparent,i.blendSrc=this.blendSrc,i.blendDst=this.blendDst,i.blendEquation=this.blendEquation,i.blendSrcAlpha=this.blendSrcAlpha,i.blendDstAlpha=this.blendDstAlpha,i.blendEquationAlpha=this.blendEquationAlpha,i.blendColor=this.blendColor.getHex(),i.blendAlpha=this.blendAlpha,i.depthFunc=this.depthFunc,i.depthTest=this.depthTest,i.depthWrite=this.depthWrite,i.colorWrite=this.colorWrite,i.clipIntersection=this.clipIntersection,i.clipShadows=this.clipShadows,i.stencilWriteMask=this.stencilWriteMask,i.stencilFunc=this.stencilFunc,i.stencilRef=this.stencilRef,i.stencilFuncMask=this.stencilFuncMask,i.stencilFail=this.stencilFail,i.stencilZFail=this.stencilZFail,i.stencilZPass=this.stencilZPass,i.stencilWrite=this.stencilWrite,i.polygonOffset=this.polygonOffset,i.polygonOffsetFactor=this.polygonOffsetFactor,i.polygonOffsetUnits=this.polygonOffsetUnits,i.dithering=this.dithering,i.alphaTest=this.alphaTest,i.alphaHash=this.alphaHash,i.alphaToCoverage=this.alphaToCoverage,i.premultipliedAlpha=this.premultipliedAlpha,i.forceSinglePass=this.forceSinglePass,i.allowOverride=this.allowOverride,i.visible=this.visible,i.toneMapped=this.toneMapped,i.name=this.name,this.color&&this.color.isColor&&(i.color=this.color.getHex()),this.roughness!==void 0&&(i.roughness=this.roughness),this.metalness!==void 0&&(i.metalness=this.metalness),this.sheen!==void 0&&(i.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(i.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(i.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(i.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&(i.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(i.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(i.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(i.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(i.shininess=this.shininess),this.clearcoat!==void 0&&(i.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(i.clearcoatRoughness=this.clearcoatRoughness),this.diffuseRoughness!==void 0&&(i.diffuseRoughness=this.diffuseRoughness),this.diffuseRoughnessMap&&this.diffuseRoughnessMap.isTexture&&(i.diffuseRoughnessMap=this.diffuseRoughnessMap.toJSON(t).uuid),this.clearcoatMap&&this.clearcoatMap.isTexture&&(i.clearcoatMap=this.clearcoatMap.toJSON(t).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(i.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(t).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(i.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(t).uuid,i.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(i.sheenColorMap=this.sheenColorMap.toJSON(t).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(i.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(t).uuid),this.dispersion!==void 0&&(i.dispersion=this.dispersion),this.retroreflectivity!==void 0&&(i.retroreflectivity=this.retroreflectivity),this.iridescence!==void 0&&(i.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(i.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessMinimum!==void 0&&(i.iridescenceThicknessMinimum=this.iridescenceThicknessMinimum),this.iridescenceThicknessMaximum!==void 0&&(i.iridescenceThicknessMaximum=this.iridescenceThicknessMaximum),this.iridescenceMap&&this.iridescenceMap.isTexture&&(i.iridescenceMap=this.iridescenceMap.toJSON(t).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(i.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(t).uuid),this.anisotropy!==void 0&&(i.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(i.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(i.anisotropyMap=this.anisotropyMap.toJSON(t).uuid),this.map&&this.map.isTexture&&(i.map=this.map.toJSON(t).uuid),this.matcap&&this.matcap.isTexture&&(i.matcap=this.matcap.toJSON(t).uuid),this.alphaMap&&this.alphaMap.isTexture&&(i.alphaMap=this.alphaMap.toJSON(t).uuid),this.lightMap&&this.lightMap.isTexture&&(i.lightMap=this.lightMap.toJSON(t).uuid,i.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(i.aoMap=this.aoMap.toJSON(t).uuid,i.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(i.bumpMap=this.bumpMap.toJSON(t).uuid,i.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(i.normalMap=this.normalMap.toJSON(t).uuid,i.normalMapType=this.normalMapType,i.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(i.displacementMap=this.displacementMap.toJSON(t).uuid,i.displacementScale=this.displacementScale,i.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(i.roughnessMap=this.roughnessMap.toJSON(t).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(i.metalnessMap=this.metalnessMap.toJSON(t).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(i.emissiveMap=this.emissiveMap.toJSON(t).uuid),this.specularMap&&this.specularMap.isTexture&&(i.specularMap=this.specularMap.toJSON(t).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(i.specularIntensityMap=this.specularIntensityMap.toJSON(t).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(i.specularColorMap=this.specularColorMap.toJSON(t).uuid),this.envMap&&this.envMap.isTexture&&(i.envMap=this.envMap.toJSON(t).uuid,this.combine!==void 0&&(i.combine=this.combine)),this.envMapRotation!==void 0&&(i.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(i.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(i.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(i.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(i.gradientMap=this.gradientMap.toJSON(t).uuid),this.transmission!==void 0&&(i.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(i.transmissionMap=this.transmissionMap.toJSON(t).uuid),this.thickness!==void 0&&(i.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(i.thicknessMap=this.thicknessMap.toJSON(t).uuid),this.attenuationDistance!==void 0&&(i.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(i.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(i.size=this.size),this.sizeAttenuation!==void 0&&(i.sizeAttenuation=this.sizeAttenuation),Array.isArray(this.clippingPlanes)&&this.clippingPlanes.length>0&&(i.clippingPlanes=this.clippingPlanes.map(a=>a.toJSON())),this.rotation!==void 0&&(i.rotation=this.rotation),this.depthPacking!==void 0&&(i.depthPacking=this.depthPacking),this.linewidth!==void 0&&(i.linewidth=this.linewidth),this.linecap!==void 0&&(i.linecap=this.linecap),this.linejoin!==void 0&&(i.linejoin=this.linejoin),this.dashSize!==void 0&&(i.dashSize=this.dashSize),this.gapSize!==void 0&&(i.gapSize=this.gapSize),this.scale!==void 0&&(i.scale=this.scale),this.wireframe!==void 0&&(i.wireframe=this.wireframe),this.wireframeLinewidth!==void 0&&(i.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!==void 0&&(i.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!==void 0&&(i.wireframeLinejoin=this.wireframeLinejoin),this.flatShading!==void 0&&(i.flatShading=this.flatShading),this.fog!==void 0&&(i.fog=this.fog),Object.keys(this.userData).length>0&&(i.userData=this.userData);function s(a){let r=[];for(let o in a){let l=a[o];delete l.metadata,r.push(l)}return r}if(n){let a=s(t.textures),r=s(t.images);a.length>0&&(i.textures=a),r.length>0&&(i.images=r)}return i}fromJSON(t,n){if(t.uuid!==void 0&&(this.uuid=t.uuid),t.name!==void 0&&(this.name=t.name),t.color!==void 0&&this.color!==void 0&&this.color.setHex(t.color),t.roughness!==void 0&&(this.roughness=t.roughness),t.metalness!==void 0&&(this.metalness=t.metalness),t.sheen!==void 0&&(this.sheen=t.sheen),t.sheenColor!==void 0&&(this.sheenColor=new Qt().setHex(t.sheenColor)),t.sheenRoughness!==void 0&&(this.sheenRoughness=t.sheenRoughness),t.emissive!==void 0&&this.emissive!==void 0&&this.emissive.setHex(t.emissive),t.specular!==void 0&&this.specular!==void 0&&this.specular.setHex(t.specular),t.specularIntensity!==void 0&&(this.specularIntensity=t.specularIntensity),t.specularColor!==void 0&&this.specularColor!==void 0&&this.specularColor.setHex(t.specularColor),t.shininess!==void 0&&(this.shininess=t.shininess),t.clearcoat!==void 0&&(this.clearcoat=t.clearcoat),t.clearcoatRoughness!==void 0&&(this.clearcoatRoughness=t.clearcoatRoughness),t.diffuseRoughness!==void 0&&(this.diffuseRoughness=t.diffuseRoughness),t.dispersion!==void 0&&(this.dispersion=t.dispersion),t.retroreflectivity!==void 0&&(this.retroreflectivity=t.retroreflectivity),t.iridescence!==void 0&&(this.iridescence=t.iridescence),t.iridescenceIOR!==void 0&&(this.iridescenceIOR=t.iridescenceIOR),t.iridescenceThicknessMinimum!==void 0&&(this.iridescenceThicknessMinimum=t.iridescenceThicknessMinimum),t.iridescenceThicknessMaximum!==void 0&&(this.iridescenceThicknessMaximum=t.iridescenceThicknessMaximum),t.iridescenceThicknessRange!==void 0&&(this.iridescenceThicknessMinimum=t.iridescenceThicknessRange[0],this.iridescenceThicknessMaximum=t.iridescenceThicknessRange[1]),t.transmission!==void 0&&(this.transmission=t.transmission),t.thickness!==void 0&&(this.thickness=t.thickness),t.attenuationDistance!==void 0&&(this.attenuationDistance=t.attenuationDistance),t.attenuationColor!==void 0&&this.attenuationColor!==void 0&&this.attenuationColor.setHex(t.attenuationColor),t.anisotropy!==void 0&&(this.anisotropy=t.anisotropy),t.anisotropyRotation!==void 0&&(this.anisotropyRotation=t.anisotropyRotation),t.fog!==void 0&&(this.fog=t.fog),t.flatShading!==void 0&&(this.flatShading=t.flatShading),t.blending!==void 0&&(this.blending=t.blending),t.combine!==void 0&&(this.combine=t.combine),t.side!==void 0&&(this.side=t.side),t.shadowSide!==void 0&&(this.shadowSide=t.shadowSide),t.opacity!==void 0&&(this.opacity=t.opacity),t.transparent!==void 0&&(this.transparent=t.transparent),t.alphaTest!==void 0&&(this.alphaTest=t.alphaTest),t.alphaHash!==void 0&&(this.alphaHash=t.alphaHash),t.depthFunc!==void 0&&(this.depthFunc=t.depthFunc),t.depthTest!==void 0&&(this.depthTest=t.depthTest),t.depthWrite!==void 0&&(this.depthWrite=t.depthWrite),t.colorWrite!==void 0&&(this.colorWrite=t.colorWrite),t.clippingPlanes!==void 0&&(this.clippingPlanes=t.clippingPlanes.map(i=>new Zi().fromJSON(i))),t.clipIntersection!==void 0&&(this.clipIntersection=t.clipIntersection),t.clipShadows!==void 0&&(this.clipShadows=t.clipShadows),t.depthPacking!==void 0&&(this.depthPacking=t.depthPacking),t.blendSrc!==void 0&&(this.blendSrc=t.blendSrc),t.blendDst!==void 0&&(this.blendDst=t.blendDst),t.blendEquation!==void 0&&(this.blendEquation=t.blendEquation),t.blendSrcAlpha!==void 0&&(this.blendSrcAlpha=t.blendSrcAlpha),t.blendDstAlpha!==void 0&&(this.blendDstAlpha=t.blendDstAlpha),t.blendEquationAlpha!==void 0&&(this.blendEquationAlpha=t.blendEquationAlpha),t.blendColor!==void 0&&this.blendColor!==void 0&&this.blendColor.setHex(t.blendColor),t.blendAlpha!==void 0&&(this.blendAlpha=t.blendAlpha),t.stencilWriteMask!==void 0&&(this.stencilWriteMask=t.stencilWriteMask),t.stencilFunc!==void 0&&(this.stencilFunc=t.stencilFunc),t.stencilRef!==void 0&&(this.stencilRef=t.stencilRef),t.stencilFuncMask!==void 0&&(this.stencilFuncMask=t.stencilFuncMask),t.stencilFail!==void 0&&(this.stencilFail=t.stencilFail),t.stencilZFail!==void 0&&(this.stencilZFail=t.stencilZFail),t.stencilZPass!==void 0&&(this.stencilZPass=t.stencilZPass),t.stencilWrite!==void 0&&(this.stencilWrite=t.stencilWrite),t.wireframe!==void 0&&(this.wireframe=t.wireframe),t.wireframeLinewidth!==void 0&&(this.wireframeLinewidth=t.wireframeLinewidth),t.wireframeLinecap!==void 0&&(this.wireframeLinecap=t.wireframeLinecap),t.wireframeLinejoin!==void 0&&(this.wireframeLinejoin=t.wireframeLinejoin),t.rotation!==void 0&&(this.rotation=t.rotation),t.linewidth!==void 0&&(this.linewidth=t.linewidth),t.linecap!==void 0&&(this.linecap=t.linecap),t.linejoin!==void 0&&(this.linejoin=t.linejoin),t.dashSize!==void 0&&(this.dashSize=t.dashSize),t.gapSize!==void 0&&(this.gapSize=t.gapSize),t.scale!==void 0&&(this.scale=t.scale),t.polygonOffset!==void 0&&(this.polygonOffset=t.polygonOffset),t.polygonOffsetFactor!==void 0&&(this.polygonOffsetFactor=t.polygonOffsetFactor),t.polygonOffsetUnits!==void 0&&(this.polygonOffsetUnits=t.polygonOffsetUnits),t.dithering!==void 0&&(this.dithering=t.dithering),t.alphaToCoverage!==void 0&&(this.alphaToCoverage=t.alphaToCoverage),t.premultipliedAlpha!==void 0&&(this.premultipliedAlpha=t.premultipliedAlpha),t.forceSinglePass!==void 0&&(this.forceSinglePass=t.forceSinglePass),t.allowOverride!==void 0&&(this.allowOverride=t.allowOverride),t.visible!==void 0&&(this.visible=t.visible),t.toneMapped!==void 0&&(this.toneMapped=t.toneMapped),t.userData!==void 0&&(this.userData=t.userData),t.vertexColors!==void 0&&(typeof t.vertexColors=="number"?this.vertexColors=t.vertexColors>0:this.vertexColors=t.vertexColors),t.size!==void 0&&(this.size=t.size),t.sizeAttenuation!==void 0&&(this.sizeAttenuation=t.sizeAttenuation),t.map!==void 0&&(this.map=n[t.map]||null),t.matcap!==void 0&&(this.matcap=n[t.matcap]||null),t.alphaMap!==void 0&&(this.alphaMap=n[t.alphaMap]||null),t.bumpMap!==void 0&&(this.bumpMap=n[t.bumpMap]||null),t.bumpScale!==void 0&&(this.bumpScale=t.bumpScale),t.normalMap!==void 0&&(this.normalMap=n[t.normalMap]||null),t.normalMapType!==void 0&&(this.normalMapType=t.normalMapType),t.normalScale!==void 0){let i=t.normalScale;Array.isArray(i)===!1&&(i=[i,i]),this.normalScale=new Jt().fromArray(i)}return t.displacementMap!==void 0&&(this.displacementMap=n[t.displacementMap]||null),t.displacementScale!==void 0&&(this.displacementScale=t.displacementScale),t.displacementBias!==void 0&&(this.displacementBias=t.displacementBias),t.roughnessMap!==void 0&&(this.roughnessMap=n[t.roughnessMap]||null),t.metalnessMap!==void 0&&(this.metalnessMap=n[t.metalnessMap]||null),t.emissiveMap!==void 0&&(this.emissiveMap=n[t.emissiveMap]||null),t.emissiveIntensity!==void 0&&(this.emissiveIntensity=t.emissiveIntensity),t.specularMap!==void 0&&(this.specularMap=n[t.specularMap]||null),t.specularIntensityMap!==void 0&&(this.specularIntensityMap=n[t.specularIntensityMap]||null),t.specularColorMap!==void 0&&(this.specularColorMap=n[t.specularColorMap]||null),t.envMap!==void 0&&(this.envMap=n[t.envMap]||null),t.envMapRotation!==void 0&&this.envMapRotation.fromArray(t.envMapRotation),t.envMapIntensity!==void 0&&(this.envMapIntensity=t.envMapIntensity),t.reflectivity!==void 0&&(this.reflectivity=t.reflectivity),t.refractionRatio!==void 0&&(this.refractionRatio=t.refractionRatio),t.lightMap!==void 0&&(this.lightMap=n[t.lightMap]||null),t.lightMapIntensity!==void 0&&(this.lightMapIntensity=t.lightMapIntensity),t.aoMap!==void 0&&(this.aoMap=n[t.aoMap]||null),t.aoMapIntensity!==void 0&&(this.aoMapIntensity=t.aoMapIntensity),t.gradientMap!==void 0&&(this.gradientMap=n[t.gradientMap]||null),t.clearcoatMap!==void 0&&(this.clearcoatMap=n[t.clearcoatMap]||null),t.clearcoatRoughnessMap!==void 0&&(this.clearcoatRoughnessMap=n[t.clearcoatRoughnessMap]||null),t.clearcoatNormalMap!==void 0&&(this.clearcoatNormalMap=n[t.clearcoatNormalMap]||null),t.clearcoatNormalScale!==void 0&&(this.clearcoatNormalScale=new Jt().fromArray(t.clearcoatNormalScale)),t.diffuseRoughnessMap!==void 0&&(this.diffuseRoughnessMap=n[t.diffuseRoughnessMap]||null),t.iridescenceMap!==void 0&&(this.iridescenceMap=n[t.iridescenceMap]||null),t.iridescenceThicknessMap!==void 0&&(this.iridescenceThicknessMap=n[t.iridescenceThicknessMap]||null),t.transmissionMap!==void 0&&(this.transmissionMap=n[t.transmissionMap]||null),t.thicknessMap!==void 0&&(this.thicknessMap=n[t.thicknessMap]||null),t.anisotropyMap!==void 0&&(this.anisotropyMap=n[t.anisotropyMap]||null),t.sheenColorMap!==void 0&&(this.sheenColorMap=n[t.sheenColorMap]||null),t.sheenRoughnessMap!==void 0&&(this.sheenRoughnessMap=n[t.sheenRoughnessMap]||null),this}clone(){return new this.constructor().copy(this)}copy(t){this.name=t.name,this.blending=t.blending,this.side=t.side,this.vertexColors=t.vertexColors,this.opacity=t.opacity,this.transparent=t.transparent,this.blendSrc=t.blendSrc,this.blendDst=t.blendDst,this.blendEquation=t.blendEquation,this.blendSrcAlpha=t.blendSrcAlpha,this.blendDstAlpha=t.blendDstAlpha,this.blendEquationAlpha=t.blendEquationAlpha,this.blendColor.copy(t.blendColor),this.blendAlpha=t.blendAlpha,this.depthFunc=t.depthFunc,this.depthTest=t.depthTest,this.depthWrite=t.depthWrite,this.stencilWriteMask=t.stencilWriteMask,this.stencilFunc=t.stencilFunc,this.stencilRef=t.stencilRef,this.stencilFuncMask=t.stencilFuncMask,this.stencilFail=t.stencilFail,this.stencilZFail=t.stencilZFail,this.stencilZPass=t.stencilZPass,this.stencilWrite=t.stencilWrite;let n=t.clippingPlanes,i=null;if(n!==null){let s=n.length;i=new Array(s);for(let a=0;a!==s;++a)i[a]=n[a].clone()}return this.clippingPlanes=i,this.clipIntersection=t.clipIntersection,this.clipShadows=t.clipShadows,this.shadowSide=t.shadowSide,this.colorWrite=t.colorWrite,this.precision=t.precision,this.polygonOffset=t.polygonOffset,this.polygonOffsetFactor=t.polygonOffsetFactor,this.polygonOffsetUnits=t.polygonOffsetUnits,this.dithering=t.dithering,this.alphaTest=t.alphaTest,this.alphaHash=t.alphaHash,this.alphaToCoverage=t.alphaToCoverage,this.premultipliedAlpha=t.premultipliedAlpha,this.forceSinglePass=t.forceSinglePass,this.allowOverride=t.allowOverride,this.visible=t.visible,this.toneMapped=t.toneMapped,this.userData=JSON.parse(JSON.stringify(t.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(t){t===!0&&this.version++}},Ks=new Y,M0=new Y,df=new Y,ff=new Y,kc=class{constructor(t=new Y,n=new Y(0,0,-1)){this.origin=t,this.direction=n}set(t,n){return this.origin.copy(t),this.direction.copy(n),this}copy(t){return this.origin.copy(t.origin),this.direction.copy(t.direction),this}at(t,n){return n.copy(this.origin).addScaledVector(this.direction,t)}lookAt(t){return this.direction.copy(t).sub(this.origin).normalize(),this}recast(t){return this.origin.copy(this.at(t,Ks)),this}closestPointToPoint(t,n){n.subVectors(t,this.origin);let i=n.dot(this.direction);return i<0?n.copy(this.origin):n.copy(this.origin).addScaledVector(this.direction,i)}distanceToPoint(t){return Math.sqrt(this.distanceSqToPoint(t))}distanceSqToPoint(t){let n=Ks.subVectors(t,this.origin).dot(this.direction);return n<0?this.origin.distanceToSquared(t):(Ks.copy(this.origin).addScaledVector(this.direction,n),Ks.distanceToSquared(t))}distanceSqToSegment(t,n,i,s){M0.copy(t).add(n).multiplyScalar(.5),df.copy(n).sub(t).normalize(),ff.copy(this.origin).sub(M0);let a=t.distanceTo(n)*.5,r=-this.direction.dot(df),o=ff.dot(this.direction),l=-ff.dot(df),c=ff.lengthSq(),f=Math.abs(1-r*r),p,d,h,x;if(f>0)if(p=r*l-o,d=r*o-l,x=a*f,p>=0)if(d>=-x)if(d<=x){let b=1/f;p*=b,d*=b,h=p*(p+r*d+2*o)+d*(r*p+d+2*l)+c}else d=a,p=Math.max(0,-(r*d+o)),h=-p*p+d*(d+2*l)+c;else d=-a,p=Math.max(0,-(r*d+o)),h=-p*p+d*(d+2*l)+c;else d<=-x?(p=Math.max(0,-(-r*a+o)),d=p>0?-a:Math.min(Math.max(-a,-l),a),h=-p*p+d*(d+2*l)+c):d<=x?(p=0,d=Math.min(Math.max(-a,-l),a),h=d*(d+2*l)+c):(p=Math.max(0,-(r*a+o)),d=p>0?a:Math.min(Math.max(-a,-l),a),h=-p*p+d*(d+2*l)+c);else d=r>0?-a:a,p=Math.max(0,-(r*d+o)),h=-p*p+d*(d+2*l)+c;return i&&i.copy(this.origin).addScaledVector(this.direction,p),s&&s.copy(M0).addScaledVector(df,d),h}intersectSphere(t,n){if(t.radius<0)return null;Ks.subVectors(t.center,this.origin);let i=Ks.dot(this.direction),s=Ks.dot(Ks)-i*i,a=t.radius*t.radius;if(s>a)return null;let r=Math.sqrt(a-s),o=i-r,l=i+r;return l<0?null:o<0?this.at(l,n):this.at(o,n)}intersectsSphere(t){return t.radius<0?!1:this.distanceSqToPoint(t.center)<=t.radius*t.radius}distanceToPlane(t){let n=t.normal.dot(this.direction);if(n===0)return t.distanceToPoint(this.origin)===0?0:null;let i=-(this.origin.dot(t.normal)+t.constant)/n;return i>=0?i:null}intersectPlane(t,n){let i=this.distanceToPlane(t);return i===null?null:this.at(i,n)}intersectsPlane(t){let n=t.distanceToPoint(this.origin);return n===0||t.normal.dot(this.direction)*n<0}intersectBox(t,n){let i,s,a,r,o,l,c=1/this.direction.x,f=1/this.direction.y,p=1/this.direction.z,d=this.origin;return c>=0?(i=(t.min.x-d.x)*c,s=(t.max.x-d.x)*c):(i=(t.max.x-d.x)*c,s=(t.min.x-d.x)*c),f>=0?(a=(t.min.y-d.y)*f,r=(t.max.y-d.y)*f):(a=(t.max.y-d.y)*f,r=(t.min.y-d.y)*f),i>r||a>s||((a>i||isNaN(i))&&(i=a),(r<s||isNaN(s))&&(s=r),p>=0?(o=(t.min.z-d.z)*p,l=(t.max.z-d.z)*p):(o=(t.max.z-d.z)*p,l=(t.min.z-d.z)*p),i>l||o>s)||((o>i||i!==i)&&(i=o),(l<s||s!==s)&&(s=l),s<0)?null:this.at(i>=0?i:s,n)}intersectsBox(t){return this.intersectBox(t,Ks)!==null}intersectTriangle(t,n,i,s,a){let r=this.origin,o=this.direction,l=o.x,c=o.y,f=o.z,p=t.x-r.x,d=t.y-r.y,h=t.z-r.z,x=n.x-r.x,b=n.y-r.y,g=n.z-r.z,u=i.x-r.x,m=i.y-r.y,_=i.z-r.z,y=Math.abs(l),E=Math.abs(c),A=Math.abs(f),v,S,L,N,O,P,q,R,G,B,F,at;if(y>=E&&y>=A?(L=l,P=p,G=x,at=u,l>=0?(v=c,S=f,N=d,O=h,q=b,R=g,B=m,F=_):(v=f,S=c,N=h,O=d,q=g,R=b,B=_,F=m)):E>=A?(L=c,P=d,G=b,at=m,c>=0?(v=f,S=l,N=h,O=p,q=g,R=x,B=_,F=u):(v=l,S=f,N=p,O=h,q=x,R=g,B=u,F=_)):(L=f,P=h,G=g,at=_,f>=0?(v=l,S=c,N=p,O=d,q=x,R=b,B=u,F=m):(v=c,S=l,N=d,O=p,q=b,R=x,B=m,F=u)),L===0)return null;let z=v/L,nt=S/L,lt=1/L,bt=N-z*P,It=O-nt*P,tt=q-z*G,gt=R-nt*G,yt=B-z*at,Nt=F-nt*at,ft=yt*gt-Nt*tt,Ut=bt*Nt-It*yt,Me=tt*It-gt*bt;if(s){if(ft<0||Ut<0||Me<0)return null}else if((ft<0||Ut<0||Me<0)&&(ft>0||Ut>0||Me>0))return null;let Lt=ft+Ut+Me;if(Lt===0)return null;let te=lt*(ft*P+Ut*G+Me*at);return(Lt>0?te<0:te>0)?null:this.at(te/Lt,a)}applyMatrix4(t){return this.origin.applyMatrix4(t),this.direction.transformDirection(t),this}equals(t){return t.origin.equals(this.origin)&&t.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},Dr=class extends Va{constructor(t){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new Qt(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new js,this.combine=H0,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.fog=t.fog,this}},B1=new Ie,Cr=new kc,hf=new cl,z1=new Y,pf=new Y,mf=new Y,gf=new Y,w0=new Y,vf=new Y,H1=new Y,xf=new Y,me=class extends Un{constructor(t=new yi,n=new Dr){super(),this.isMesh=!0,this.type="Mesh",this.geometry=t,this.material=n,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(t,n){return super.copy(t,n),t.morphTargetInfluences!==void 0?this.morphTargetInfluences=t.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,t.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}updateMorphTargets(){let n=this.geometry.morphAttributes,i=Object.keys(n);if(i.length>0){let s=n[i[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let a=0,r=s.length;a<r;a++){let o=s[a].name||String(a);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=a}}}}getVertexPosition(t,n){let i=this.geometry,s=i.attributes.position,a=i.morphAttributes.position,r=i.morphTargetsRelative;n.fromBufferAttribute(s,t);let o=this.morphTargetInfluences;if(a&&o){vf.set(0,0,0);for(let l=0,c=a.length;l<c;l++){let f=o[l],p=a[l];f!==0&&(w0.fromBufferAttribute(p,t),r?vf.addScaledVector(w0,f):vf.addScaledVector(w0.sub(n),f))}n.add(vf)}return n}intersectsFrustum(t){return t.intersectsObject(this)}raycast(t,n){let i=this.geometry,s=this.material,a=this.matrixWorld;s!==void 0&&(i.boundingSphere===null&&i.computeBoundingSphere(),hf.copy(i.boundingSphere),hf.applyMatrix4(a),Cr.copy(t.ray).recast(t.near),!(hf.containsPoint(Cr.origin)===!1&&(Cr.intersectSphere(hf,z1)===null||Cr.origin.distanceToSquared(z1)>(t.far-t.near)**2))&&(B1.copy(a).invert(),Cr.copy(t.ray).applyMatrix4(B1),!(i.boundingBox!==null&&Cr.intersectsBox(i.boundingBox)===!1)&&this._computeIntersections(t,n,Cr)))}_computeIntersections(t,n,i){let s,a=this.geometry,r=this.material,o=a.index,l=a.attributes.position,c=a.attributes.uv,f=a.attributes.uv1,p=a.attributes.normal,d=a.groups,h=a.drawRange;if(o!==null)if(Array.isArray(r))for(let x=0,b=d.length;x<b;x++){let g=d[x],u=r[g.materialIndex],m=Math.max(g.start,h.start),_=Math.min(o.count,Math.min(g.start+g.count,h.start+h.count));for(let y=m,E=_;y<E;y+=3){let A=o.getX(y),v=o.getX(y+1),S=o.getX(y+2);s=_f(this,u,t,i,c,f,p,A,v,S),s&&(s.faceIndex=Math.floor(y/3),s.face.materialIndex=g.materialIndex,n.push(s))}}else{let x=Math.max(0,h.start),b=Math.min(o.count,h.start+h.count);for(let g=x,u=b;g<u;g+=3){let m=o.getX(g),_=o.getX(g+1),y=o.getX(g+2);s=_f(this,r,t,i,c,f,p,m,_,y),s&&(s.faceIndex=Math.floor(g/3),n.push(s))}}else if(l!==void 0)if(Array.isArray(r))for(let x=0,b=d.length;x<b;x++){let g=d[x],u=r[g.materialIndex],m=Math.max(g.start,h.start),_=Math.min(l.count,Math.min(g.start+g.count,h.start+h.count));for(let y=m,E=_;y<E;y+=3){let A=y,v=y+1,S=y+2;s=_f(this,u,t,i,c,f,p,A,v,S),s&&(s.faceIndex=Math.floor(y/3),s.face.materialIndex=g.materialIndex,n.push(s))}}else{let x=Math.max(0,h.start),b=Math.min(l.count,h.start+h.count);for(let g=x,u=b;g<u;g+=3){let m=g,_=g+1,y=g+2;s=_f(this,r,t,i,c,f,p,m,_,y),s&&(s.faceIndex=Math.floor(g/3),n.push(s))}}}};Bf=class extends Wn{constructor(t=null,n=1,i=1,s,a,r,o,l,c=mn,f=mn,p,d){super(null,r,o,l,c,f,s,a,p,d),this.isDataTexture=!0,this.image={data:t,width:n,height:i},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}},Nr=new cl,aC=new Jt(.5,.5),yf=new Y,Xa=class{constructor(t=new Zi,n=new Zi,i=new Zi,s=new Zi,a=new Zi,r=new Zi){this.planes=[t,n,i,s,a,r]}set(t,n,i,s,a,r){let o=this.planes;return o[0].copy(t),o[1].copy(n),o[2].copy(i),o[3].copy(s),o[4].copy(a),o[5].copy(r),this}copy(t){let n=this.planes;for(let i=0;i<6;i++)n[i].copy(t.planes[i]);return this}setFromProjectionMatrix(t,n=Ui,i=!1){let s=this.planes,a=t.elements,r=a[0],o=a[1],l=a[2],c=a[3],f=a[4],p=a[5],d=a[6],h=a[7],x=a[8],b=a[9],g=a[10],u=a[11],m=a[12],_=a[13],y=a[14],E=a[15];if(s[0].setComponents(c-r,h-f,u-x,E-m).normalize(),s[1].setComponents(c+r,h+f,u+x,E+m).normalize(),s[2].setComponents(c+o,h+p,u+b,E+_).normalize(),s[3].setComponents(c-o,h-p,u-b,E-_).normalize(),i)s[4].setComponents(l,d,g,y).normalize(),s[5].setComponents(c-l,h-d,u-g,E-y).normalize();else if(s[4].setComponents(c-l,h-d,u-g,E-y).normalize(),n===Ui)s[5].setComponents(c+l,h+d,u+g,E+y).normalize();else if(n===il)s[5].setComponents(l,d,g,y).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+n);return this}intersectsObject(t){if(t.boundingSphere!==void 0)t.boundingSphere===null&&t.computeBoundingSphere(),Nr.copy(t.boundingSphere).applyMatrix4(t.matrixWorld);else{let n=t.geometry;n.boundingSphere===null&&n.computeBoundingSphere(),Nr.copy(n.boundingSphere).applyMatrix4(t.matrixWorld)}return this.intersectsSphere(Nr)}intersectsSprite(t){Nr.center.set(0,0,0);let n=aC.distanceTo(t.center);return Nr.radius=.7071067811865476+n,Nr.applyMatrix4(t.matrixWorld),this.intersectsSphere(Nr)}intersectsSphere(t){let n=this.planes,i=t.center,s=-t.radius;for(let a=0;a<6;a++)if(n[a].distanceToPoint(i)<s)return!1;return!0}intersectsBox(t){let n=this.planes;for(let i=0;i<6;i++){let s=n[i];if(yf.x=s.normal.x>0?t.max.x:t.min.x,yf.y=s.normal.y>0?t.max.y:t.min.y,yf.z=s.normal.z>0?t.max.z:t.min.z,s.distanceToPoint(yf)<0)return!1}return!0}containsPoint(t){let n=this.planes;for(let i=0;i<6;i++)if(n[i].distanceToPoint(t)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}},G1=new Ie,zf=class e{constructor(){this.coordinateSystem=Ui,this._frustums=[],this._count=0}setFromArrayCamera(t){let n=t.cameras,i=this._frustums;for(let s=0;s<n.length;s++){let a=n[s];G1.multiplyMatrices(a.projectionMatrix,a.matrixWorldInverse),i[s]===void 0&&(i[s]=new Xa),i[s].setFromProjectionMatrix(G1,a.coordinateSystem,a.reversedDepth)}return this._count=n.length,this}getFrustum(t){return this._frustums[t]}intersectsObject(t){let n=this._frustums;for(let i=0;i<this._count;i++)if(n[i].intersectsObject(t))return!0;return!1}intersectsSprite(t){let n=this._frustums;for(let i=0;i<this._count;i++)if(n[i].intersectsSprite(t))return!0;return!1}intersectsSphere(t){let n=this._frustums;for(let i=0;i<this._count;i++)if(n[i].intersectsSphere(t))return!0;return!1}intersectsBox(t){let n=this._frustums;for(let i=0;i<this._count;i++)if(n[i].intersectsBox(t))return!0;return!1}containsPoint(t){let n=this._frustums;for(let i=0;i<this._count;i++)if(n[i].containsPoint(t))return!0;return!1}copy(t){this.coordinateSystem=t.coordinateSystem;let n=this._frustums,i=t._frustums;for(let s=0;s<t._count;s++)n[s]===void 0&&(n[s]=new Xa),n[s].copy(i[s]);return this._count=t._count,this}clone(){return new e().copy(this)}},Vc=class extends Wn{constructor(t=[],n=Pr,i,s,a,r,o,l,c,f){super(t,n,i,s,a,r,o,l,c,f),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(t){this.image=t}},ul=class extends Wn{constructor(t,n,i,s,a,r,o,l,c){super(t,n,i,s,a,r,o,l,c),this.isCanvasTexture=!0,this.needsUpdate=!0}},$s=class extends Wn{constructor(t,n,i=Ki,s,a,r,o=mn,l=mn,c,f=Qs,p=1){if(f!==Qs&&f!==na)throw new Error("THREE.DepthTexture: format must be either THREE.DepthFormat or THREE.DepthStencilFormat");let d={width:t,height:n,depth:p};super(d,s,a,r,o,l,f,i,c),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(t){return super.copy(t),this.source=new rl(Object.assign({},t.image)),this.compareFunction=t.compareFunction,this}toJSON(t){let n=super.toJSON(t);return n.compareFunction=this.compareFunction,n}},Xc=class extends $s{constructor(t,n=Ki,i=Pr,s,a,r=mn,o=mn,l,c=Qs){let f={width:t,height:t,depth:1},p=[f,f,f,f,f,f];super(t,t,n,i,s,a,r,o,l,c),this.image=p,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(t){this.image=t}},Wc=class extends Wn{constructor(t=null){super(),this.sourceTexture=t,this.isExternalTexture=!0}copy(t){return super.copy(t),this.sourceTexture=t.sourceTexture,this}},ni=class e extends yi{constructor(t=1,n=1,i=1,s=1,a=1,r=1){super(),this.type="BoxGeometry",this.parameters={width:t,height:n,depth:i,widthSegments:s,heightSegments:a,depthSegments:r};let o=this;s=Math.floor(s),a=Math.floor(a),r=Math.floor(r);let l=[],c=[],f=[],p=[],d=0,h=0;x("z","y","x",-1,-1,i,n,t,r,a,0),x("z","y","x",1,-1,i,n,-t,r,a,1),x("x","z","y",1,1,t,i,n,s,r,2),x("x","z","y",1,-1,t,i,-n,s,r,3),x("x","y","z",1,-1,t,n,i,s,a,4),x("x","y","z",-1,-1,t,n,-i,s,a,5),this.setIndex(l),this.setAttribute("position",new Ce(c,3)),this.setAttribute("normal",new Ce(f,3)),this.setAttribute("uv",new Ce(p,2));function x(b,g,u,m,_,y,E,A,v,S,L){let N=y/v,O=E/S,P=y/2,q=E/2,R=A/2,G=v+1,B=S+1,F=0,at=0,z=new Y;for(let nt=0;nt<B;nt++){let lt=nt*O-q;for(let bt=0;bt<G;bt++){let It=bt*N-P;z[b]=It*m,z[g]=lt*_,z[u]=R,c.push(z.x,z.y,z.z),z[b]=0,z[g]=0,z[u]=A>0?1:-1,f.push(z.x,z.y,z.z),p.push(bt/v),p.push(1-nt/S),F+=1}}for(let nt=0;nt<S;nt++)for(let lt=0;lt<v;lt++){let bt=d+lt+G*nt,It=d+lt+G*(nt+1),tt=d+(lt+1)+G*(nt+1),gt=d+(lt+1)+G*nt;l.push(bt,It,gt),l.push(It,tt,gt),at+=6}o.addGroup(h,at,L),h+=at,d+=F}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new e(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}},qc=class e extends yi{constructor(t=1,n=1,i=4,s=8,a=1){super(),this.type="CapsuleGeometry",this.parameters={radius:t,height:n,capSegments:i,radialSegments:s,heightSegments:a},n=Math.max(0,n),i=Math.max(1,Math.floor(i)),s=Math.max(3,Math.floor(s)),a=Math.max(1,Math.floor(a));let r=[],o=[],l=[],c=[],f=n/2,p=Math.PI/2*t,d=n,h=2*p+d,x=i*2+a,b=s+1,g=new Y,u=new Y;for(let m=0;m<=x;m++){let _=0,y=0,E=0,A=0;if(m<=i){let L=m/i,N=L*Math.PI/2;y=-f-t*Math.cos(N),E=t*Math.sin(N),A=-t*Math.cos(N),_=L*p}else if(m<=i+a){let L=(m-i)/a;y=-f+L*n,E=t,A=0,_=p+L*d}else{let L=(m-i-a)/i,N=L*Math.PI/2;y=f+t*Math.sin(N),E=t*Math.cos(N),A=t*Math.sin(N),_=p+d+L*p}let v=Math.max(0,Math.min(1,_/h)),S=0;m===0?S=.5/s:m===x&&(S=-.5/s);for(let L=0;L<=s;L++){let N=L/s,O=N*Math.PI*2,P=Math.sin(O),q=Math.cos(O);u.x=-E*q,u.y=y,u.z=E*P,o.push(u.x,u.y,u.z),g.set(-E*q,A,E*P),g.normalize(),l.push(g.x,g.y,g.z),c.push(N+S,v)}if(m>0){let L=(m-1)*b;for(let N=0;N<s;N++){let O=L+N,P=L+N+1,q=m*b+N,R=m*b+N+1;r.push(O,P,q),r.push(P,R,q)}}}this.setIndex(r),this.setAttribute("position",new Ce(o,3)),this.setAttribute("normal",new Ce(l,3)),this.setAttribute("uv",new Ce(c,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new e(t.radius,t.height,t.capSegments,t.radialSegments,t.heightSegments)}},ta=class e extends yi{constructor(t=1,n=1,i=1,s=32,a=1,r=!1,o=0,l=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:t,radiusBottom:n,height:i,radialSegments:s,heightSegments:a,openEnded:r,thetaStart:o,thetaLength:l};let c=this;s=Math.floor(s),a=Math.floor(a);let f=[],p=[],d=[],h=[],x=0,b=[],g=i/2,u=0;m(),r===!1&&(t>0&&_(!0),n>0&&_(!1)),this.setIndex(f),this.setAttribute("position",new Ce(p,3)),this.setAttribute("normal",new Ce(d,3)),this.setAttribute("uv",new Ce(h,2));function m(){let y=new Y,E=new Y,A=0,v=(n-t)/i;for(let S=0;S<=a;S++){let L=[],N=S/a,O=N*(n-t)+t;for(let P=0;P<=s;P++){let q=P/s,R=q*l+o,G=Math.sin(R),B=Math.cos(R);E.x=O*G,E.y=-N*i+g,E.z=O*B,p.push(E.x,E.y,E.z),y.set(G,v,B).normalize(),d.push(y.x,y.y,y.z),h.push(q,1-N),L.push(x++)}b.push(L)}for(let S=0;S<s;S++)for(let L=0;L<a;L++){let N=b[L][S],O=b[L+1][S],P=b[L+1][S+1],q=b[L][S+1];(t>0||L!==0)&&(f.push(N,O,q),A+=3),(n>0||L!==a-1)&&(f.push(O,P,q),A+=3)}c.addGroup(u,A,0),u+=A}function _(y){let E=x,A=new Jt,v=new Y,S=0,L=y===!0?t:n,N=y===!0?1:-1;for(let P=1;P<=s;P++)p.push(0,g*N,0),d.push(0,N,0),h.push(.5,.5),x++;let O=x;for(let P=0;P<=s;P++){let R=P/s*l+o,G=Math.cos(R),B=Math.sin(R);v.x=L*B,v.y=g*N,v.z=L*G,p.push(v.x,v.y,v.z),d.push(0,N,0),A.x=G*.5+.5,A.y=B*.5*N+.5,h.push(A.x,A.y),x++}for(let P=0;P<s;P++){let q=E+P,R=O+P;y===!0?f.push(R,R+1,q):f.push(R+1,R,q),S+=3}c.addGroup(u,S,y===!0?1:2),u+=S}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new e(t.radiusTop,t.radiusBottom,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}},Wa=class e extends yi{constructor(t=1,n=1,i=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:t,height:n,widthSegments:i,heightSegments:s};let a=t/2,r=n/2,o=Math.floor(i),l=Math.floor(s),c=o+1,f=l+1,p=t/o,d=n/l,h=[],x=[],b=[],g=[];for(let u=0;u<f;u++){let m=u*d-r;for(let _=0;_<c;_++){let y=_*p-a;x.push(y,-m,0),b.push(0,0,1),g.push(_/o),g.push(1-u/l)}}for(let u=0;u<l;u++)for(let m=0;m<o;m++){let _=m+c*u,y=m+c*(u+1),E=m+1+c*(u+1),A=m+1+c*u;h.push(_,y,A),h.push(y,E,A)}this.setIndex(h),this.setAttribute("position",new Ce(x,3)),this.setAttribute("normal",new Ce(b,3)),this.setAttribute("uv",new Ce(g,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new e(t.width,t.height,t.widthSegments,t.heightSegments)}},Yc=class e extends yi{constructor(t=.5,n=1,i=32,s=1,a=0,r=Math.PI*2){super(),this.type="RingGeometry",this.parameters={innerRadius:t,outerRadius:n,thetaSegments:i,phiSegments:s,thetaStart:a,thetaLength:r},i=Math.max(3,i),s=Math.max(1,s);let o=[],l=[],c=[],f=[],p=t,d=(n-t)/s,h=new Y,x=new Jt;for(let b=0;b<=s;b++){for(let g=0;g<=i;g++){let u=a+g/i*r;h.x=p*Math.cos(u),h.y=p*Math.sin(u),l.push(h.x,h.y,h.z),c.push(0,0,1),x.x=(h.x/n+1)/2,x.y=(h.y/n+1)/2,f.push(x.x,x.y)}p+=d}for(let b=0;b<s;b++){let g=b*(i+1);for(let u=0;u<i;u++){let m=u+g,_=m,y=m+i+1,E=m+i+2,A=m+1;o.push(_,y,A),o.push(y,E,A)}}this.setIndex(o),this.setAttribute("position",new Ce(l,3)),this.setAttribute("normal",new Ce(c,3)),this.setAttribute("uv",new Ce(f,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new e(t.innerRadius,t.outerRadius,t.thetaSegments,t.phiSegments,t.thetaStart,t.thetaLength)}},dl=class e extends yi{constructor(t=1,n=32,i=16,s=0,a=Math.PI*2,r=0,o=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:t,widthSegments:n,heightSegments:i,phiStart:s,phiLength:a,thetaStart:r,thetaLength:o},n=Math.max(3,Math.floor(n)),i=Math.max(2,Math.floor(i));let l=Math.min(r+o,Math.PI),c=0,f=[],p=new Y,d=new Y,h=[],x=[],b=[],g=[];for(let u=0;u<=i;u++){let m=[],_=u/i,y=r+_*o,E=t*Math.cos(y),A=Math.sqrt(t*t-E*E),v=0;u===0&&r===0?v=.5/n:u===i&&l===Math.PI&&(v=-.5/n);for(let S=0;S<=n;S++){let L=S/n,N=s+L*a;p.x=-A*Math.cos(N),p.y=E,p.z=A*Math.sin(N),x.push(p.x,p.y,p.z),d.copy(p).normalize(),b.push(d.x,d.y,d.z),g.push(L+v,1-_),m.push(c++)}f.push(m)}for(let u=0;u<i;u++)for(let m=0;m<n;m++){let _=f[u][m+1],y=f[u][m],E=f[u+1][m],A=f[u+1][m+1];(u!==0||r>0)&&h.push(_,y,A),(u!==i-1||l<Math.PI)&&h.push(y,E,A)}this.setIndex(h),this.setAttribute("position",new Ce(x,3)),this.setAttribute("normal",new Ce(b,3)),this.setAttribute("uv",new Ce(g,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new e(t.radius,t.widthSegments,t.heightSegments,t.phiStart,t.phiLength,t.thetaStart,t.thetaLength)}},Zc=class e extends yi{constructor(t=1,n=.4,i=12,s=48,a=Math.PI*2,r=0,o=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:t,tube:n,radialSegments:i,tubularSegments:s,arc:a,thetaStart:r,thetaLength:o},i=Math.floor(i),s=Math.floor(s);let l=[],c=[],f=[],p=[],d=new Y,h=new Y,x=new Y;for(let b=0;b<=i;b++){let g=r+b/i*o;for(let u=0;u<=s;u++){let m=u/s*a;h.x=(t+n*Math.cos(g))*Math.cos(m),h.y=(t+n*Math.cos(g))*Math.sin(m),h.z=n*Math.sin(g),c.push(h.x,h.y,h.z),d.x=t*Math.cos(m),d.y=t*Math.sin(m),x.subVectors(h,d).normalize(),f.push(x.x,x.y,x.z),p.push(u/s),p.push(b/i)}}for(let b=1;b<=i;b++)for(let g=1;g<=s;g++){let u=(s+1)*b+g-1,m=(s+1)*(b-1)+g-1,_=(s+1)*(b-1)+g,y=(s+1)*b+g;l.push(u,m,y),l.push(m,_,y)}this.setIndex(l),this.setAttribute("position",new Ce(c,3)),this.setAttribute("normal",new Ce(f,3)),this.setAttribute("uv",new Ce(p,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new e(t.radius,t.tube,t.radialSegments,t.tubularSegments,t.arc,t.thetaStart,t.thetaLength)}};PM={clone:Br,merge:In},oC=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,lC=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,ys=class extends Va{constructor(t){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=oC,this.fragmentShader=lC,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,t!==void 0&&this.setValues(t)}copy(t){return super.copy(t),this.fragmentShader=t.fragmentShader,this.vertexShader=t.vertexShader,this.uniforms=Br(t.uniforms),this.uniformsGroups=rC(t.uniformsGroups),this.defines=Object.assign({},t.defines),this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.fog=t.fog,this.lights=t.lights,this.clipping=t.clipping,this.extensions=Object.assign({},t.extensions),this.glslVersion=t.glslVersion,this.defaultAttributeValues=Object.assign({},t.defaultAttributeValues),this.index0AttributeName=t.index0AttributeName,this.uniformsNeedUpdate=t.uniformsNeedUpdate,this}toJSON(t){let n=super.toJSON(t);n.glslVersion=this.glslVersion,n.uniforms={};for(let s in this.uniforms){let r=this.uniforms[s].value;r&&r.isTexture?n.uniforms[s]={type:"t",value:r.toJSON(t).uuid}:r&&r.isColor?n.uniforms[s]={type:"c",value:r.getHex()}:r&&r.isVector2?n.uniforms[s]={type:"v2",value:r.toArray()}:r&&r.isVector3?n.uniforms[s]={type:"v3",value:r.toArray()}:r&&r.isVector4?n.uniforms[s]={type:"v4",value:r.toArray()}:r&&r.isMatrix3?n.uniforms[s]={type:"m3",value:r.toArray()}:r&&r.isMatrix4?n.uniforms[s]={type:"m4",value:r.toArray()}:n.uniforms[s]={value:r}}Object.keys(this.defines).length>0&&(n.defines=this.defines),n.vertexShader=this.vertexShader,n.fragmentShader=this.fragmentShader,n.lights=this.lights,n.clipping=this.clipping;let i={};for(let s in this.extensions)this.extensions[s]===!0&&(i[s]=!0);return Object.keys(i).length>0&&(n.extensions=i),n}fromJSON(t,n){if(super.fromJSON(t,n),t.uniforms!==void 0)for(let i in t.uniforms){let s=t.uniforms[i];switch(this.uniforms[i]={},s.type){case"t":this.uniforms[i].value=n[s.value]||null;break;case"c":this.uniforms[i].value=new Qt().setHex(s.value);break;case"v2":this.uniforms[i].value=new Jt().fromArray(s.value);break;case"v3":this.uniforms[i].value=new Y().fromArray(s.value);break;case"v4":this.uniforms[i].value=new ze().fromArray(s.value);break;case"m3":this.uniforms[i].value=new Gt().fromArray(s.value);break;case"m4":this.uniforms[i].value=new Ie().fromArray(s.value);break;default:this.uniforms[i].value=s.value}}if(t.defines!==void 0&&(this.defines=t.defines),t.vertexShader!==void 0&&(this.vertexShader=t.vertexShader),t.fragmentShader!==void 0&&(this.fragmentShader=t.fragmentShader),t.glslVersion!==void 0&&(this.glslVersion=t.glslVersion),t.extensions!==void 0)for(let i in t.extensions)this.extensions[i]=t.extensions[i];return t.lights!==void 0&&(this.lights=t.lights),t.clipping!==void 0&&(this.clipping=t.clipping),this}},Hf=class extends ys{constructor(t){super(t),this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}},Lr=class extends Va{constructor(t){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new Qt(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Qt(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=kh,this.normalScale=new Jt(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new js,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.defines={STANDARD:""},this.color.copy(t.color),this.roughness=t.roughness,this.metalness=t.metalness,this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.roughnessMap=t.roughnessMap,this.metalnessMap=t.metalnessMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.envMapIntensity=t.envMapIntensity,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}},Gf=class extends Va{constructor(t){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=yM,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(t)}copy(t){return super.copy(t),this.depthPacking=t.depthPacking,this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this}},kf=class extends Va{constructor(t){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(t)}copy(t){return super.copy(t),this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this}};qa=class{constructor(t,n,i,s){this.parameterPositions=t,this._cachedIndex=0,this.resultBuffer=s!==void 0?s:new n.constructor(i),this.sampleValues=n,this.valueSize=i,this.settings=null,this.DefaultSettings_={}}evaluate(t){let n=this.parameterPositions,i=this._cachedIndex,s=n[i],a=n[i-1];t:{e:{let r;n:{i:if(!(t<s)){for(let o=i+2;;){if(s===void 0){if(t<a)break i;return i=n.length,this._cachedIndex=i,this.copySampleValue_(i-1)}if(i===o)break;if(a=s,s=n[++i],t<s)break e}r=n.length;break n}if(!(t>=a)){let o=n[1];t<o&&(i=2,a=o);for(let l=i-2;;){if(a===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(i===l)break;if(s=a,a=n[--i-1],t>=a)break e}r=i,i=0;break n}break t}for(;i<r;){let o=i+r>>>1;t<n[o]?r=o:i=o+1}if(s=n[i],a=n[i-1],a===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(s===void 0)return i=n.length,this._cachedIndex=i,this.copySampleValue_(i-1)}this._cachedIndex=i,this.intervalChanged_(i,a,s)}return this.interpolate_(i,a,t,s)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(t){let n=this.resultBuffer,i=this.sampleValues,s=this.valueSize,a=t*s;for(let r=0;r!==s;++r)n[r]=i[a+r];return n}interpolate_(){throw new Error("THREE.Interpolant: Call to abstract method.")}intervalChanged_(){}},Vf=class extends qa{constructor(t,n,i,s){super(t,n,i,s),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:A0,endingEnd:A0}}intervalChanged_(t,n,i){let s=this.parameterPositions,a=t-2,r=t+1,o=s[a],l=s[r];if(o===void 0)switch(this.getSettings_().endingStart){case C0:a=t,o=2*n-i;break;case N0:a=s.length-2,o=n+s[a]-s[a+1];break;default:a=t,o=i}if(l===void 0)switch(this.getSettings_().endingEnd){case C0:r=t,l=2*i-n;break;case N0:r=1,l=i+s[1]-s[0];break;default:r=t-1,l=n}let c=(i-n)*.5,f=this.valueSize;this._weightPrev=c/(n-o),this._weightNext=c/(l-i),this._offsetPrev=a*f,this._offsetNext=r*f}interpolate_(t,n,i,s){let a=this.resultBuffer,r=this.sampleValues,o=this.valueSize,l=t*o,c=l-o,f=this._offsetPrev,p=this._offsetNext,d=this._weightPrev,h=this._weightNext,x=(i-n)/(s-n),b=x*x,g=b*x,u=-d*g+2*d*b-d*x,m=(1+d)*g+(-1.5-2*d)*b+(-.5+d)*x+1,_=(-1-h)*g+(1.5+h)*b+.5*x,y=h*g-h*b;for(let E=0;E!==o;++E)a[E]=u*r[f+E]+m*r[c+E]+_*r[l+E]+y*r[p+E];return a}},Xf=class extends qa{constructor(t,n,i,s){super(t,n,i,s)}interpolate_(t,n,i,s){let a=this.resultBuffer,r=this.sampleValues,o=this.valueSize,l=t*o,c=l-o,f=(i-n)/(s-n),p=1-f;for(let d=0;d!==o;++d)a[d]=r[c+d]*p+r[l+d]*f;return a}},Wf=class extends qa{constructor(t,n,i,s){super(t,n,i,s)}interpolate_(t){return this.copySampleValue_(t-1)}},qf=class extends qa{interpolate_(t,n,i,s){let a=this.resultBuffer,r=this.sampleValues,o=this.valueSize,l=t*o,c=l-o,f=this.inTangents,p=this.outTangents;if(!f||!p){let x=(i-n)/(s-n),b=1-x;for(let g=0;g!==o;++g)a[g]=r[c+g]*b+r[l+g]*x;return a}let d=o*2,h=t-1;for(let x=0;x!==o;++x){let b=r[c+x],g=r[l+x],u=h*d+x*2,m=p[u],_=p[u+1],y=t*d+x*2,E=f[y],A=f[y+1],v=uC(i,n,m,E,s);a[x]=FM(v,b,_,A,g)}return a}};bi=class{constructor(t,n,i,s){if(t===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(n===void 0||n.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+t);this.name=t,this.times=jo(n,this.TimeBufferType),this.values=jo(i,this.ValueBufferType),this.setInterpolation(s||this.DefaultInterpolation)}static toJSON(t){let n=t.constructor,i;if(n.toJSON!==this.toJSON)i=n.toJSON(t);else{i={name:t.name,times:jo(t.times,Array),values:jo(t.values,Array)};let s=t.getInterpolation();s!==t.DefaultInterpolation&&(i.interpolation=s),bf(t.settings)&&(i.settings={inTangents:jo(t.settings.inTangents,Array),outTangents:jo(t.settings.outTangents,Array)})}return i.type=t.ValueTypeName,i}InterpolantFactoryMethodDiscrete(t){return new Wf(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodLinear(t){return new Xf(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodSmooth(t){return new Vf(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodBezier(t){let n=new qf(this.times,this.values,this.getValueSize(),t);return this.settings&&(n.inTangents=this.settings.inTangents,n.outTangents=this.settings.outTangents),n}setInterpolation(t){let n;switch(t){case Uc:n=this.InterpolantFactoryMethodDiscrete;break;case Uf:n=this.InterpolantFactoryMethodLinear;break;case wf:n=this.InterpolantFactoryMethodSmooth;break;case T0:n=this.InterpolantFactoryMethodBezier;break}if(n===void 0){let i="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(t!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(i);return Ft("KeyframeTrack:",i),this}return this.createInterpolant=n,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return Uc;case this.InterpolantFactoryMethodLinear:return Uf;case this.InterpolantFactoryMethodSmooth:return wf;case this.InterpolantFactoryMethodBezier:return T0}}getValueSize(){return this.values.length/this.times.length}shift(t){if(t!==0){let n=this.times;for(let i=0,s=n.length;i!==s;++i)n[i]+=t;bf(this.settings)&&(V1(this.settings.inTangents,t),V1(this.settings.outTangents,t))}return this}scale(t){if(t!==1){let n=this.times;for(let i=0,s=n.length;i!==s;++i)n[i]*=t;bf(this.settings)&&(X1(this.settings.inTangents,t),X1(this.settings.outTangents,t))}return this}trim(t,n){let i=this.times,s=i.length,a=0,r=s-1;for(;a!==s&&i[a]<t;)++a;for(;r!==-1&&i[r]>n;)--r;if(++r,a!==0||r!==s){a>=r&&(r=Math.max(r,1),a=r-1);let o=this.getValueSize();this.times=i.slice(a,r),this.values=this.values.slice(a*o,r*o)}return this}validate(){let t=!0,n=this.getValueSize();n-Math.floor(n)!==0&&(Ht("KeyframeTrack: Invalid value size in track.",this),t=!1);let i=this.times,s=this.values,a=i.length;a===0&&(Ht("KeyframeTrack: Track is empty.",this),t=!1);let r=null;for(let o=0;o!==a;o++){let l=i[o];if(typeof l=="number"&&isNaN(l)){Ht("KeyframeTrack: Time is not a valid number.",this,o,l),t=!1;break}if(r!==null&&r>l){Ht("KeyframeTrack: Out of order keys.",this,o,l,r),t=!1;break}r=l}if(s!==void 0&&T2(s))for(let o=0,l=s.length;o!==l;++o){let c=s[o];if(isNaN(c)){Ht("KeyframeTrack: Value is not a valid number.",this,o,c),t=!1;break}}return t}optimize(){let t=this.times.slice(),n=this.values.slice(),i=this.getValueSize(),s=this.getInterpolation()===wf,a=t.length-1,r=1;for(let o=1;o<a;++o){let l=!1,c=t[o],f=t[o+1];if(c!==f&&(o!==1||c!==t[0]))if(s)l=!0;else{let p=o*i,d=p-i,h=p+i;for(let x=0;x!==i;++x){let b=n[p+x];if(b!==n[d+x]||b!==n[h+x]){l=!0;break}}}if(l){if(o!==r){t[r]=t[o];let p=o*i,d=r*i;for(let h=0;h!==i;++h)n[d+h]=n[p+h]}++r}}if(a>0){t[r]=t[a];for(let o=a*i,l=r*i,c=0;c!==i;++c)n[l+c]=n[o+c];++r}return r!==t.length?(this.times=t.slice(0,r),this.values=n.slice(0,r*i)):(this.times=t,this.values=n),this}clone(){let t=this.times.slice(),n=this.values.slice(),i=this.constructor,s=new i(this.name,t,n);return s.createInterpolant=this.createInterpolant,bf(this.settings)&&(s.settings={inTangents:this.settings.inTangents.slice(),outTangents:this.settings.outTangents.slice()}),s}};bi.prototype.ValueTypeName="";bi.prototype.TimeBufferType=Float32Array;bi.prototype.ValueBufferType=Float32Array;bi.prototype.DefaultInterpolation=Uf;Ya=class extends bi{constructor(t,n,i){super(t,n,i)}};Ya.prototype.ValueTypeName="bool";Ya.prototype.ValueBufferType=Array;Ya.prototype.DefaultInterpolation=Uc;Ya.prototype.InterpolantFactoryMethodLinear=void 0;Ya.prototype.InterpolantFactoryMethodSmooth=void 0;Yf=class extends bi{constructor(t,n,i,s){super(t,n,i,s)}};Yf.prototype.ValueTypeName="color";Zf=class extends bi{constructor(t,n,i,s){super(t,n,i,s)}};Zf.prototype.ValueTypeName="number";Kf=class extends qa{constructor(t,n,i,s){super(t,n,i,s)}interpolate_(t,n,i,s){let a=this.resultBuffer,r=this.sampleValues,o=this.valueSize,l=(i-n)/(s-n),c=t*o;for(let f=c+o;c!==f;c+=4)_s.slerpFlat(a,0,r,c-o,r,c,l);return a}},Kc=class extends bi{constructor(t,n,i,s){super(t,n,i,s)}InterpolantFactoryMethodLinear(t){return new Kf(this.times,this.values,this.getValueSize(),t)}};Kc.prototype.ValueTypeName="quaternion";Kc.prototype.InterpolantFactoryMethodSmooth=void 0;Za=class extends bi{constructor(t,n,i){super(t,n,i)}};Za.prototype.ValueTypeName="string";Za.prototype.ValueBufferType=Array;Za.prototype.DefaultInterpolation=Uc;Za.prototype.InterpolantFactoryMethodLinear=void 0;Za.prototype.InterpolantFactoryMethodSmooth=void 0;Jf=class extends bi{constructor(t,n,i,s){super(t,n,i,s)}};Jf.prototype.ValueTypeName="vector";Qf=class{constructor(t,n,i){let s=this,a=!1,r=0,o=0,l,c=[];this.onStart=void 0,this.onLoad=t,this.onProgress=n,this.onError=i,this._abortController=null,this.itemStart=function(f){o++,a===!1&&s.onStart!==void 0&&s.onStart(f,r,o),a=!0},this.itemEnd=function(f){r++,s.onProgress!==void 0&&s.onProgress(f,r,o),r===o&&(a=!1,s.onLoad!==void 0&&s.onLoad())},this.itemError=function(f){s.onError!==void 0&&s.onError(f)},this.resolveURL=function(f){return f=f.normalize("NFC"),l?l(f):f},this.setURLModifier=function(f){return l=f,this},this.addHandler=function(f,p){return c.push(f,p),this},this.removeHandler=function(f){let p=c.indexOf(f);return p!==-1&&c.splice(p,2),this},this.getHandler=function(f){for(let p=0,d=c.length;p<d;p+=2){let h=c[p],x=c[p+1];if(h.global&&(h.lastIndex=0),h.test(f))return x}return null},this.abort=function(){return this.abortController.abort(),this._abortController=null,this}}get abortController(){return this._abortController||(this._abortController=new AbortController),this._abortController}},BM=new Qf,jf=class{constructor(t){this.manager=t!==void 0?t:BM,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={},this.priority="auto",this.cache="default",typeof __THREE_DEVTOOLS__!="undefined"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}load(){}loadAsync(t,n){let i=this;return new Promise(function(s,a){i.load(t,s,n,a)})}parse(){}setCrossOrigin(t){return this.crossOrigin=t,this}setWithCredentials(t){return this.withCredentials=t,this}setPath(t){return this.path=t,this}setResourcePath(t){return this.resourcePath=t,this}setRequestHeader(t){return this.requestHeader=t,this}setPriority(t){return this.priority=t,this}setCache(t){return this.cache=t,this}abort(){return this}};jf.DEFAULT_MATERIAL_NAME="__DEFAULT";Jc=class extends Un{static registerNode(t){this.prototype._lightNode=t}constructor(t,n=1){super(),this.isLight=!0,this.type="Light",this.color=new Qt(t),this.intensity=n}copy(t,n){return super.copy(t,n),this.color.copy(t.color),this.intensity=t.intensity,this}toJSON(t){let n=super.toJSON(t);return n.object.color=this.color.getHex(),n.object.intensity=this.intensity,n}},Qc=class extends Jc{constructor(t,n,i){super(t,i),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(Un.DEFAULT_UP),this.updateMatrix(),this.groundColor=new Qt(n)}copy(t,n){return super.copy(t,n),this.groundColor.copy(t.groundColor),this}toJSON(t){let n=super.toJSON(t);return n.object.groundColor=this.groundColor.getHex(),n}},E0=new Ie,W1=new Y,q1=new Y,$f=class{constructor(t){this.camera=t,this.intensity=1,this.bias=0,this.biasNode=null,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new Jt(512,512),this.mapType=ii,this.map=null,this.mapPass=null,this.matrix=new Ie,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new Xa,this._frameExtents=new Jt(1,1),this._viewportCount=1,this._viewports=[new ze(0,0,1,1)]}getViewportCount(){return this._viewportCount}getCamera(){return this.camera}getFrustum(){return this._frustum}updateMatrices(t){let n=this.camera;W1.setFromMatrixPosition(t.matrixWorld),n.position.copy(W1),q1.setFromMatrixPosition(t.target.matrixWorld),n.lookAt(q1),n.updateMatrixWorld(),this._updateMatrix(n,this.matrix,this._frustum)}_updateMatrix(t,n,i,s){E0.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse),i.setFromProjectionMatrix(E0,t.coordinateSystem,t.reversedDepth);let a=this._frameExtents,r=s?s.z/a.x:1,o=s?s.w/a.y:1,l=s?s.x/a.x:0,c=s?s.y/a.y:0;t.coordinateSystem===il||t.reversedDepth?n.set(.5*r,0,0,.5*r+l,0,.5*o,0,.5*o+c,0,0,1,0,0,0,0,1):n.set(.5*r,0,0,.5*r+l,0,.5*o,0,.5*o+c,0,0,.5,.5,0,0,0,1),n.multiply(E0)}getViewport(t){return this._viewports[t]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(t){return this.camera=t.camera.clone(),this.intensity=t.intensity,this.bias=t.bias,this.radius=t.radius,this.autoUpdate=t.autoUpdate,this.needsUpdate=t.needsUpdate,this.normalBias=t.normalBias,this.blurSamples=t.blurSamples,this.mapSize.copy(t.mapSize),this.mapType=t.mapType,this.biasNode=t.biasNode,this}clone(){return new this.constructor().copy(this)}toJSON(){let t={};return t.intensity=this.intensity,t.bias=this.bias,t.normalBias=this.normalBias,t.radius=this.radius,t.blurSamples=this.blurSamples,t.mapSize=this.mapSize.toArray(),t.mapType=this.mapType,t.camera=this.camera.toJSON(!1).object,delete t.camera.matrix,t}},Sf=new Y,Mf=new _s,ms=new Y,jc=class extends Un{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new Ie,this.projectionMatrix=new Ie,this.projectionMatrixInverse=new Ie,this.coordinateSystem=Ui,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(t,n){return super.copy(t,n),this.matrixWorldInverse.copy(t.matrixWorldInverse),this.projectionMatrix.copy(t.projectionMatrix),this.projectionMatrixInverse.copy(t.projectionMatrixInverse),this.coordinateSystem=t.coordinateSystem,this}getWorldDirection(t){return super.getWorldDirection(t).negate()}updateMatrixWorld(t){super.updateMatrixWorld(t),this.matrixWorld.decompose(Sf,Mf,ms),ms.x===1&&ms.y===1&&ms.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(Sf,Mf,ms.set(1,1,1)).invert()}updateWorldMatrix(t,n,i=!1){super.updateWorldMatrix(t,n,i),this.matrixWorld.decompose(Sf,Mf,ms),ms.x===1&&ms.y===1&&ms.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(Sf,Mf,ms.set(1,1,1)).invert()}clone(){return new this.constructor().copy(this)}},Ha=new Y,Y1=new Jt,Z1=new Jt,xi=class extends jc{constructor(t=50,n=1,i=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=t,this.zoom=1,this.near=i,this.far=s,this.focus=10,this.aspect=n,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(t,n){return super.copy(t,n),this.fov=t.fov,this.zoom=t.zoom,this.near=t.near,this.far=t.far,this.focus=t.focus,this.aspect=t.aspect,this.view=t.view===null?null:Object.assign({},t.view),this.filmGauge=t.filmGauge,this.filmOffset=t.filmOffset,this}setFocalLength(t){let n=.5*this.getFilmHeight()/t;this.fov=al*2*Math.atan(n),this.updateProjectionMatrix()}getFocalLength(){let t=Math.tan(Lc*.5*this.fov);return .5*this.getFilmHeight()/t}getEffectiveFOV(){return al*2*Math.atan(Math.tan(Lc*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(t,n,i){Ha.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(Ha.x,Ha.y).multiplyScalar(-t/Ha.z),Ha.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),i.set(Ha.x,Ha.y).multiplyScalar(-t/Ha.z)}getViewSize(t,n){return this.getViewBounds(t,Y1,Z1),n.subVectors(Z1,Y1)}setViewOffset(t,n,i,s,a,r){this.aspect=t/n,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=n,this.view.offsetX=i,this.view.offsetY=s,this.view.width=a,this.view.height=r,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=this.near,n=t*Math.tan(Lc*.5*this.fov)/this.zoom,i=2*n,s=this.aspect*i,a=-.5*s,r=this.view;if(this.view!==null&&this.view.enabled){let l=r.fullWidth,c=r.fullHeight;a+=r.offsetX*s/l,n-=r.offsetY*i/c,s*=r.width/l,i*=r.height/c}let o=this.filmOffset;o!==0&&(a+=t*o/this.getFilmWidth()),this.projectionMatrix.makePerspective(a,a+s,n,n-i,t,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let n=super.toJSON(t);return n.object.fov=this.fov,n.object.zoom=this.zoom,n.object.near=this.near,n.object.far=this.far,n.object.focus=this.focus,n.object.aspect=this.aspect,this.view!==null&&(n.object.view=Object.assign({},this.view)),n.object.filmGauge=this.filmGauge,n.object.filmOffset=this.filmOffset,n}},Or=class extends jc{constructor(t=-1,n=1,i=1,s=-1,a=.1,r=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=t,this.right=n,this.top=i,this.bottom=s,this.near=a,this.far=r,this.updateProjectionMatrix()}copy(t,n){return super.copy(t,n),this.left=t.left,this.right=t.right,this.top=t.top,this.bottom=t.bottom,this.near=t.near,this.far=t.far,this.zoom=t.zoom,this.view=t.view===null?null:Object.assign({},t.view),this}setViewOffset(t,n,i,s,a,r){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=n,this.view.offsetX=i,this.view.offsetY=s,this.view.width=a,this.view.height=r,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=(this.right-this.left)/(2*this.zoom),n=(this.top-this.bottom)/(2*this.zoom),i=(this.right+this.left)/2,s=(this.top+this.bottom)/2,a=i-t,r=i+t,o=s+n,l=s-n;if(this.view!==null&&this.view.enabled){let c=(this.right-this.left)/this.view.fullWidth/this.zoom,f=(this.top-this.bottom)/this.view.fullHeight/this.zoom;a+=c*this.view.offsetX,r=a+c*this.view.width,o-=f*this.view.offsetY,l=o-f*this.view.height}this.projectionMatrix.makeOrthographic(a,r,o,l,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let n=super.toJSON(t);return n.object.zoom=this.zoom,n.object.left=this.left,n.object.right=this.right,n.object.top=this.top,n.object.bottom=this.bottom,n.object.near=this.near,n.object.far=this.far,this.view!==null&&(n.object.view=Object.assign({},this.view)),n}},R0=class extends $f{constructor(){super(new Or(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},fl=class extends Jc{constructor(t,n){super(t,n),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(Un.DEFAULT_UP),this.updateMatrix(),this.target=new Un,this.shadow=new R0}dispose(){super.dispose(),this.shadow.dispose()}copy(t){return super.copy(t),this.target=t.target.clone(),this.shadow=t.shadow.clone(),this}toJSON(t){let n=super.toJSON(t);return n.object.shadow=this.shadow.toJSON(),n.object.target=this.target.uuid,n}},$o=-90,tl=1,hl=class extends Un{constructor(t,n,i){super(),this.type="CubeCamera",this.renderTarget=i,this.coordinateSystem=null,this.activeMipmapLevel=0;let s=new xi($o,tl,t,n);s.layers=this.layers,this.add(s);let a=new xi($o,tl,t,n);a.layers=this.layers,this.add(a);let r=new xi($o,tl,t,n);r.layers=this.layers,this.add(r);let o=new xi($o,tl,t,n);o.layers=this.layers,this.add(o);let l=new xi($o,tl,t,n);l.layers=this.layers,this.add(l);let c=new xi($o,tl,t,n);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){let t=this.coordinateSystem,n=this.children.concat(),[i,s,a,r,o,l]=n;for(let c of n)this.remove(c);if(t===Ui)i.up.set(0,1,0),i.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),a.up.set(0,0,-1),a.lookAt(0,1,0),r.up.set(0,0,1),r.lookAt(0,-1,0),o.up.set(0,1,0),o.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(t===il)i.up.set(0,-1,0),i.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),a.up.set(0,0,1),a.lookAt(0,1,0),r.up.set(0,0,-1),r.lookAt(0,-1,0),o.up.set(0,-1,0),o.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+t);for(let c of n)this.add(c),c.updateMatrixWorld()}update(t,n){this.parent===null&&this.updateMatrixWorld();let{renderTarget:i,activeMipmapLevel:s}=this;this.coordinateSystem!==t.coordinateSystem&&(this.coordinateSystem=t.coordinateSystem,this.updateCoordinateSystem());let[a,r,o,l,c,f]=this.children,p=t.getRenderTarget(),d=t.getActiveCubeFace(),h=t.getActiveMipmapLevel(),x=t.xr.enabled;t.xr.enabled=!1;let b=i.texture.mipmapsAutoUpdate;i.texture.mipmapsAutoUpdate=!1;let g=!1;t.isWebGLRenderer===!0?g=t.state.buffers.depth.getReversed():g=t.reversedDepthBuffer,t.setRenderTarget(i,0,s),g&&t.autoClear===!1&&t.clearDepth(),t.render(n,a),t.setRenderTarget(i,1,s),g&&t.autoClear===!1&&t.clearDepth(),t.render(n,r),t.setRenderTarget(i,2,s),g&&t.autoClear===!1&&t.clearDepth(),t.render(n,o),t.setRenderTarget(i,3,s),g&&t.autoClear===!1&&t.clearDepth(),t.render(n,l),t.setRenderTarget(i,4,s),g&&t.autoClear===!1&&t.clearDepth(),t.render(n,c),i.texture.mipmapsAutoUpdate=b,t.setRenderTarget(i,5,s),g&&t.autoClear===!1&&t.clearDepth(),t.render(n,f),t.setRenderTarget(p,d,h),t.xr.enabled=x,i.texture.needsPMREMUpdate=!0}},th=class extends xi{constructor(t=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=t,this.perCameraFrustumCulled=!1}},uv="\\[\\]\\.:\\/",dC=new RegExp("["+uv+"]","g"),dv="[^"+uv+"]",fC="[^"+uv.replace("\\.","")+"]",hC=/((?:WC+[\/:])*)/.source.replace("WC",dv),pC=/(WCOD+)?/.source.replace("WCOD",fC),mC=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",dv),gC=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",dv),vC=new RegExp("^"+hC+pC+mC+gC+"$"),xC=["material","materials","bones","map"],D0=class{constructor(t,n,i){let s=i||Ue.parseTrackName(n);this._targetGroup=t,this._bindings=t.subscribe_(n,s)}getValue(t,n){this.bind();let i=this._targetGroup.nCachedObjects_,s=this._bindings[i];s!==void 0&&s.getValue(t,n)}setValue(t,n){let i=this._bindings;for(let s=this._targetGroup.nCachedObjects_,a=i.length;s!==a;++s)i[s].setValue(t,n)}bind(){let t=this._bindings;for(let n=this._targetGroup.nCachedObjects_,i=t.length;n!==i;++n)t[n].bind()}unbind(){let t=this._bindings;for(let n=this._targetGroup.nCachedObjects_,i=t.length;n!==i;++n)t[n].unbind()}},Ue=class e{constructor(t,n,i){this.path=n,this.parsedPath=i||e.parseTrackName(n),this.node=e.findNode(t,this.parsedPath.nodeName),this.rootNode=t,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(t,n,i){return t&&t.isAnimationObjectGroup?new e.Composite(t,n,i):new e(t,n,i)}static sanitizeNodeName(t){return t.replace(/\s/g,"_").replace(dC,"")}static parseTrackName(t){let n=vC.exec(t);if(n===null)throw new Error("THREE.PropertyBinding: Cannot parse trackName: "+t);let i={nodeName:n[2],objectName:n[3],objectIndex:n[4],propertyName:n[5],propertyIndex:n[6]},s=i.nodeName&&i.nodeName.lastIndexOf(".");if(s!==void 0&&s!==-1){let a=i.nodeName.substring(s+1);xC.indexOf(a)!==-1&&(i.nodeName=i.nodeName.substring(0,s),i.objectName=a)}if(i.propertyName===null||i.propertyName.length===0)throw new Error("THREE.PropertyBinding: can not parse propertyName from trackName: "+t);return i}static findNode(t,n){if(n===void 0||n===""||n==="."||n===-1||n===t.name||n===t.uuid)return t;if(t.skeleton){let i=t.skeleton.getBoneByName(n);if(i!==void 0)return i}if(t.children){let i=function(a){for(let r=0;r<a.length;r++){let o=a[r];if(o.name===n||o.uuid===n)return o;let l=i(o.children);if(l)return l}return null},s=i(t.children);if(s)return s}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(t,n){t[n]=this.targetObject[this.propertyName]}_getValue_array(t,n){let i=this.resolvedProperty;for(let s=0,a=i.length;s!==a;++s)t[n++]=i[s]}_getValue_arrayElement(t,n){t[n]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(t,n){this.resolvedProperty.toArray(t,n)}_setValue_direct(t,n){this.targetObject[this.propertyName]=t[n]}_setValue_direct_setNeedsUpdate(t,n){this.targetObject[this.propertyName]=t[n],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(t,n){this.targetObject[this.propertyName]=t[n],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(t,n){let i=this.resolvedProperty;for(let s=0,a=i.length;s!==a;++s)i[s]=t[n++]}_setValue_array_setNeedsUpdate(t,n){let i=this.resolvedProperty;for(let s=0,a=i.length;s!==a;++s)i[s]=t[n++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(t,n){let i=this.resolvedProperty;for(let s=0,a=i.length;s!==a;++s)i[s]=t[n++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(t,n){this.resolvedProperty[this.propertyIndex]=t[n]}_setValue_arrayElement_setNeedsUpdate(t,n){this.resolvedProperty[this.propertyIndex]=t[n],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(t,n){this.resolvedProperty[this.propertyIndex]=t[n],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(t,n){this.resolvedProperty.fromArray(t,n)}_setValue_fromArray_setNeedsUpdate(t,n){this.resolvedProperty.fromArray(t,n),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(t,n){this.resolvedProperty.fromArray(t,n),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(t,n){this.bind(),this.getValue(t,n)}_setValue_unbound(t,n){this.bind(),this.setValue(t,n)}bind(){let t=this.node,n=this.parsedPath,i=n.objectName,s=n.propertyName,a=n.propertyIndex;if(t||(t=e.findNode(this.rootNode,n.nodeName),this.node=t),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!t){Ft("PropertyBinding: No target node found for track: "+this.path+".");return}if(i){let c=n.objectIndex;switch(i){case"materials":if(!t.material){Ht("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.materials){Ht("PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}t=t.material.materials;break;case"bones":if(!t.skeleton){Ht("PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}t=t.skeleton.bones;for(let f=0;f<t.length;f++)if(t[f].name===c){c=f;break}break;case"map":if("map"in t){t=t.map;break}if(!t.material){Ht("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.map){Ht("PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}t=t.material.map;break;default:if(t[i]===void 0){Ht("PropertyBinding: Can not bind to objectName of node undefined.",this);return}t=t[i]}if(c!==void 0){if(t[c]===void 0){Ht("PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,t);return}t=t[c]}}let r=t[s];if(r===void 0){let c=n.nodeName;Ht("PropertyBinding: Trying to update property for track: "+c+"."+s+" but it wasn't found.",t);return}let o=this.Versioning.None;this.targetObject=t,t.isMaterial===!0?o=this.Versioning.NeedsUpdate:t.isObject3D===!0&&(o=this.Versioning.MatrixWorldNeedsUpdate);let l=this.BindingType.Direct;if(a!==void 0){if(s==="morphTargetInfluences"){if(!t.geometry){Ht("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!t.geometry.morphAttributes){Ht("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}t.morphTargetDictionary[a]!==void 0&&(a=t.morphTargetDictionary[a])}l=this.BindingType.ArrayElement,this.resolvedProperty=r,this.propertyIndex=a}else r.fromArray!==void 0&&r.toArray!==void 0?(l=this.BindingType.HasFromToArray,this.resolvedProperty=r):Array.isArray(r)?(l=this.BindingType.EntireArray,this.resolvedProperty=r):this.propertyName=s;this.getValue=this.GetterByBindingType[l],this.setValue=this.SetterByBindingTypeAndVersioning[l][o]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};Ue.Composite=D0;Ue.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};Ue.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};Ue.prototype.GetterByBindingType=[Ue.prototype._getValue_direct,Ue.prototype._getValue_array,Ue.prototype._getValue_arrayElement,Ue.prototype._getValue_toArray];Ue.prototype.SetterByBindingTypeAndVersioning=[[Ue.prototype._setValue_direct,Ue.prototype._setValue_direct_setNeedsUpdate,Ue.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[Ue.prototype._setValue_array,Ue.prototype._setValue_array_setNeedsUpdate,Ue.prototype._setValue_array_setMatrixWorldNeedsUpdate],[Ue.prototype._setValue_arrayElement,Ue.prototype._setValue_arrayElement_setNeedsUpdate,Ue.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[Ue.prototype._setValue_fromArray,Ue.prototype._setValue_fromArray_setNeedsUpdate,Ue.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];IL=new Float32Array(1),K1=new Ie,$c=class{constructor(t,n,i=0,s=1/0){this.ray=new kc(t,n),this.near=i,this.far=s,this.camera=null,this.layers=new ol,this.params={Mesh:{},Line:{threshold:1},LOD:{},Points:{threshold:1},Sprite:{}}}set(t,n){this.ray.set(t,n)}setFromCamera(t,n){n.isPerspectiveCamera?(this.ray.origin.setFromMatrixPosition(n.matrixWorld),this.ray.direction.set(t.x,t.y,.5).unproject(n).sub(this.ray.origin).normalize(),this.camera=n):n.isOrthographicCamera?(this.ray.origin.set(t.x,t.y,n.projectionMatrix.elements[14]).unproject(n),this.ray.direction.set(0,0,-1).transformDirection(n.matrixWorld),this.camera=n):Ht("Raycaster: Unsupported camera type: "+n.type)}setFromXRController(t){return K1.identity().extractRotation(t.matrixWorld),this.ray.origin.setFromMatrixPosition(t.matrixWorld),this.ray.direction.set(0,0,-1).applyMatrix4(K1),this}intersectObject(t,n=!0,i=[]){return L0(t,this,i,n),i.sort(J1),i}intersectObjects(t,n=!0,i=[]){for(let s=0,a=t.length;s<a;s++)L0(t[s],this,i,n);return i.sort(J1),i}};vv=class vv{constructor(t,n,i,s){this.elements=[1,0,0,1],t!==void 0&&this.set(t,n,i,s)}identity(){return this.set(1,0,0,1),this}fromArray(t,n=0){for(let i=0;i<4;i++)this.elements[i]=t[i+n];return this}set(t,n,i,s){let a=this.elements;return a[0]=t,a[2]=n,a[1]=i,a[3]=s,this}};vv.prototype.isMatrix2=!0;O0=vv;typeof __THREE_DEVTOOLS__!="undefined"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"187"}}));typeof window!="undefined"&&(window.__THREE__?Ft("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="187")});function rw(){let e=null,t=!1,n=null,i=null;function s(a,r){i=e.requestAnimationFrame(s),n(a,r)}return{start:function(){t!==!0&&n!==null&&e!==null&&(i=e.requestAnimationFrame(s),t=!0)},stop:function(){e!==null&&e.cancelAnimationFrame(i),t=!1},setAnimationLoop:function(a){n=a},setContext:function(a){e=a}}}function bC(e){let t=new WeakMap;function n(o,l){let c=o.array,f=o.usage,p=c.byteLength,d=e.createBuffer();e.bindBuffer(l,d),e.bufferData(l,c,f),o.onUploadCallback();let h;if(c instanceof Float32Array)h=e.FLOAT;else if(typeof Float16Array!="undefined"&&c instanceof Float16Array)h=e.HALF_FLOAT;else if(c instanceof Uint16Array)o.isFloat16BufferAttribute?h=e.HALF_FLOAT:h=e.UNSIGNED_SHORT;else if(c instanceof Int16Array)h=e.SHORT;else if(c instanceof Uint32Array)h=e.UNSIGNED_INT;else if(c instanceof Int32Array)h=e.INT;else if(c instanceof Int8Array)h=e.BYTE;else if(c instanceof Uint8Array)h=e.UNSIGNED_BYTE;else if(c instanceof Uint8ClampedArray)h=e.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+c);return{buffer:d,type:h,bytesPerElement:c.BYTES_PER_ELEMENT,version:o.version,size:p}}function i(o,l,c){let f=l.array,p=l.updateRanges;if(e.bindBuffer(c,o),p.length===0)e.bufferSubData(c,0,f);else{p.sort((h,x)=>h.start-x.start);let d=0;for(let h=1;h<p.length;h++){let x=p[d],b=p[h];b.start<=x.start+x.count+1?x.count=Math.max(x.count,b.start+b.count-x.start):(++d,p[d]=b)}p.length=d+1;for(let h=0,x=p.length;h<x;h++){let b=p[h];e.bufferSubData(c,b.start*f.BYTES_PER_ELEMENT,f,b.start,b.count)}l.clearUpdateRanges()}l.onUploadCallback()}function s(o){return o.isInterleavedBufferAttribute&&(o=o.data),t.get(o)}function a(o){o.isInterleavedBufferAttribute&&(o=o.data);let l=t.get(o);l&&(e.deleteBuffer(l.buffer),t.delete(o))}function r(o,l){if(o.isInterleavedBufferAttribute&&(o=o.data),o.isGLBufferAttribute){let f=t.get(o);(!f||f.version<o.version)&&t.set(o,{buffer:o.buffer,type:o.type,bytesPerElement:o.elementSize,version:o.version});return}let c=t.get(o);if(c===void 0)t.set(o,n(o,l));else if(c.version<o.version){if(c.size!==o.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");i(c.buffer,o,l),c.version=o.version}}return{get:s,remove:a,update:r}}function nR(e,t,n,i,s,a){let r=new Qt(0),o=s===!0?0:1,l,c,f=null,p=0,d=null;function h(m){let _=m.isScene===!0?m.background:null;if(_&&_.isTexture){let y=m.backgroundBlurriness>0;_=t.get(_,y)}return _}function x(m){let _=!1,y=h(m);y===null?g(r,o):y&&y.isColor&&(g(y,1),_=!0);let E=e.xr.getEnvironmentBlendMode();E==="additive"?n.buffers.color.setClear(0,0,0,1,a):E==="alpha-blend"&&n.buffers.color.setClear(0,0,0,0,a),(e.autoClear||_)&&(n.buffers.depth.setTest(!0),n.buffers.depth.setMask(!0),n.buffers.color.setMask(!0),e.clear(e.autoClearColor,e.autoClearDepth,e.autoClearStencil))}function b(m,_){let y=h(_);y&&y.isCubeTexture?(c===void 0&&(c=new me(new ni(1,1,1),new ys({name:"BackgroundCubeMaterial",uniforms:Br(ws.backgroundCube.uniforms),vertexShader:ws.backgroundCube.vertexShader,fragmentShader:ws.backgroundCube.fragmentShader,side:qn,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute("normal"),c.geometry.deleteAttribute("uv"),c.onBeforeRender=function(E,A,v){this.matrixWorld.copyPosition(v.matrixWorld)},Object.defineProperty(c.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),i.update(c)),c.material.uniforms.envMap.value=y,c.material.uniforms.backgroundBlurriness.value=_.backgroundBlurriness,c.material.uniforms.backgroundIntensity.value=_.backgroundIntensity,c.material.uniforms.backgroundRotation.value.setFromMatrix4(eR.makeRotationFromEuler(_.backgroundRotation)).transpose(),y.isRenderTargetTexture===!1&&c.material.uniforms.backgroundRotation.value.premultiply(ow),c.material.toneMapped=re.getTransfer(y.colorSpace)!==ve,(f!==y||p!==y.version||d!==e.toneMapping)&&(c.material.needsUpdate=!0,f=y,p=y.version,d=e.toneMapping),c.layers.enableAll(),m.unshift(c,c.geometry,c.material,0,0,null)):y&&y.isTexture&&(l===void 0&&(l=new me(new Wa(2,2),new ys({name:"BackgroundMaterial",uniforms:Br(ws.background.uniforms),vertexShader:ws.background.vertexShader,fragmentShader:ws.background.fragmentShader,side:Ka,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute("normal"),Object.defineProperty(l.material,"map",{get:function(){return this.uniforms.t2D.value}}),i.update(l)),l.material.uniforms.t2D.value=y,l.material.uniforms.backgroundIntensity.value=_.backgroundIntensity,l.material.toneMapped=re.getTransfer(y.colorSpace)!==ve,y.matrixAutoUpdate===!0&&y.updateMatrix(),l.material.uniforms.uvTransform.value.copy(y.matrix),(f!==y||p!==y.version||d!==e.toneMapping)&&(l.material.needsUpdate=!0,f=y,p=y.version,d=e.toneMapping),l.layers.enableAll(),m.unshift(l,l.geometry,l.material,0,0,null))}function g(m,_){m.getRGB(Xh,cv(e)),n.buffers.color.setClear(Xh.r,Xh.g,Xh.b,_,a)}function u(){c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0),l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0)}return{getClearColor:function(){return r},setClearColor:function(m,_=1){r.set(m),o=_,g(r,o)},getClearAlpha:function(){return o},setClearAlpha:function(m){o=m,g(r,o)},render:x,addToRenderList:b,dispose:u}}function iR(e,t){let n=e.getParameter(e.MAX_VERTEX_ATTRIBS),i={},s=d(null),a=s,r=!1;function o(O,P,q,R,G){let B=!1,F=p(O,R,q,P);a!==F&&(a=F,c(a.object)),B=h(O,R,q,G),B&&x(O,R,q,G),G!==null&&t.update(G,e.ELEMENT_ARRAY_BUFFER),(B||r)&&(r=!1,y(O,P,q,R),G!==null&&e.bindBuffer(e.ELEMENT_ARRAY_BUFFER,t.get(G).buffer))}function l(){return e.createVertexArray()}function c(O){return e.bindVertexArray(O)}function f(O){return e.deleteVertexArray(O)}function p(O,P,q,R){let G=R.wireframe===!0,B=i[P.id];B===void 0&&(B={},i[P.id]=B);let F=O.isInstancedMesh===!0?O.id:0,at=B[F];at===void 0&&(at={},B[F]=at);let z=at[q.id];z===void 0&&(z={},at[q.id]=z);let nt=z[G];return nt===void 0&&(nt=d(l()),z[G]=nt),nt}function d(O){let P=[],q=[],R=[];for(let G=0;G<n;G++)P[G]=0,q[G]=0,R[G]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:P,enabledAttributes:q,attributeDivisors:R,object:O,attributes:{},index:null}}function h(O,P,q,R){let G=a.attributes,B=P.attributes,F=0,at=q.getAttributes();for(let z in at)if(at[z].location>=0){let lt=G[z],bt=B[z];if(bt===void 0&&(z==="instanceMatrix"&&O.instanceMatrix&&(bt=O.instanceMatrix),z==="instanceColor"&&O.instanceColor&&(bt=O.instanceColor)),lt===void 0||lt.attribute!==bt||bt&&lt.data!==bt.data)return!0;F++}return a.attributesNum!==F||a.index!==R}function x(O,P,q,R){let G={},B=P.attributes,F=0,at=q.getAttributes();for(let z in at)if(at[z].location>=0){let lt=B[z];lt===void 0&&(z==="instanceMatrix"&&O.instanceMatrix&&(lt=O.instanceMatrix),z==="instanceColor"&&O.instanceColor&&(lt=O.instanceColor));let bt={};bt.attribute=lt,lt&&lt.data&&(bt.data=lt.data),G[z]=bt,F++}a.attributes=G,a.attributesNum=F,a.index=R}function b(){let O=a.newAttributes;for(let P=0,q=O.length;P<q;P++)O[P]=0}function g(O){u(O,0)}function u(O,P){let q=a.newAttributes,R=a.enabledAttributes,G=a.attributeDivisors;q[O]=1,R[O]===0&&(e.enableVertexAttribArray(O),R[O]=1),G[O]!==P&&(e.vertexAttribDivisor(O,P),G[O]=P)}function m(){let O=a.newAttributes,P=a.enabledAttributes;for(let q=0,R=P.length;q<R;q++)P[q]!==O[q]&&(e.disableVertexAttribArray(q),P[q]=0)}function _(O,P,q,R,G,B,F){F===!0?e.vertexAttribIPointer(O,P,q,G,B):e.vertexAttribPointer(O,P,q,R,G,B)}function y(O,P,q,R){b();let G=R.attributes,B=q.getAttributes(),F=P.defaultAttributeValues;for(let at in B){let z=B[at];if(z.location>=0){let nt=G[at];if(nt===void 0&&(at==="instanceMatrix"&&O.instanceMatrix&&(nt=O.instanceMatrix),at==="instanceColor"&&O.instanceColor&&(nt=O.instanceColor)),nt!==void 0){let lt=nt.normalized,bt=nt.itemSize,It=t.get(nt);if(It===void 0)continue;let tt=It.buffer,gt=It.type,yt=It.bytesPerElement,Nt=gt===e.INT||gt===e.UNSIGNED_INT||nt.gpuType===rh;if(nt.isInterleavedBufferAttribute){let ft=nt.data,Ut=ft.isInterleavedBuffer===!0?ft.stride:ft.itemSize,Me=nt.offset;if(ft.isInstancedInterleavedBuffer||ft.isInstancedBufferAttribute){for(let Lt=0;Lt<z.locationSize;Lt++)u(z.location+Lt,ft.meshPerAttribute);O.isInstancedMesh!==!0&&R._maxInstanceCount===void 0&&(R._maxInstanceCount=ft.meshPerAttribute*ft.count)}else for(let Lt=0;Lt<z.locationSize;Lt++)g(z.location+Lt);e.bindBuffer(e.ARRAY_BUFFER,tt);for(let Lt=0;Lt<z.locationSize;Lt++)_(z.location+Lt,bt/z.locationSize,gt,lt,Ut*yt,(Me+bt/z.locationSize*Lt)*yt,Nt)}else{if(nt.isInstancedBufferAttribute){for(let ft=0;ft<z.locationSize;ft++)u(z.location+ft,nt.meshPerAttribute);O.isInstancedMesh!==!0&&R._maxInstanceCount===void 0&&(R._maxInstanceCount=nt.meshPerAttribute*nt.count)}else for(let ft=0;ft<z.locationSize;ft++)g(z.location+ft);e.bindBuffer(e.ARRAY_BUFFER,tt);for(let ft=0;ft<z.locationSize;ft++)_(z.location+ft,bt/z.locationSize,gt,lt,bt*yt,bt/z.locationSize*ft*yt,Nt)}}else if(F!==void 0){let lt=F[at];if(lt!==void 0)switch(lt.length){case 2:e.vertexAttrib2fv(z.location,lt);break;case 3:e.vertexAttrib3fv(z.location,lt);break;case 4:e.vertexAttrib4fv(z.location,lt);break;default:e.vertexAttrib1fv(z.location,lt)}}}}m()}function E(){L();for(let O in i){let P=i[O];for(let q in P){let R=P[q];for(let G in R){let B=R[G];for(let F in B)f(B[F].object),delete B[F];delete R[G]}}delete i[O]}}function A(O){if(i[O.id]===void 0)return;let P=i[O.id];for(let q in P){let R=P[q];for(let G in R){let B=R[G];for(let F in B)f(B[F].object),delete B[F];delete R[G]}}delete i[O.id]}function v(O){for(let P in i){let q=i[P];for(let R in q){let G=q[R];if(G[O.id]===void 0)continue;let B=G[O.id];for(let F in B)f(B[F].object),delete B[F];delete G[O.id]}}}function S(O){for(let P in i){let q=i[P],R=O.isInstancedMesh===!0?O.id:0,G=q[R];if(G!==void 0){for(let B in G){let F=G[B];for(let at in F)f(F[at].object),delete F[at];delete G[B]}delete q[R],Object.keys(q).length===0&&delete i[P]}}}function L(){N(),r=!0,a!==s&&(a=s,c(a.object))}function N(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:o,reset:L,resetDefaultState:N,dispose:E,releaseStatesOfGeometry:A,releaseStatesOfObject:S,releaseStatesOfProgram:v,initAttributes:b,enableAttribute:g,disableUnusedAttributes:m}}function sR(e,t,n){let i;function s(l){i=l}function a(l,c){e.drawArrays(i,l,c),n.update(c,i,1)}function r(l,c,f){f!==0&&(e.drawArraysInstanced(i,l,c,f),n.update(c,i,f))}function o(l,c,f){if(f===0)return;t.get("WEBGL_multi_draw").multiDrawArraysWEBGL(i,l,0,c,0,f);let d=0;for(let h=0;h<f;h++)d+=c[h];n.update(d,i,1)}this.setMode=s,this.render=a,this.renderInstances=r,this.renderMultiDraw=o}function aR(e,t,n,i){let s;function a(){if(s!==void 0)return s;if(t.has("EXT_texture_filter_anisotropic")===!0){let v=t.get("EXT_texture_filter_anisotropic");s=e.getParameter(v.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function r(v){return!(v!==ji&&i.convert(v)!==e.getParameter(e.IMPLEMENTATION_COLOR_READ_FORMAT))}function o(v){let S=v===Qi&&(t.has("EXT_color_buffer_half_float")||t.has("EXT_color_buffer_float"));return!(v!==ii&&v!==Ji&&!S&&i.convert(v)!==e.getParameter(e.IMPLEMENTATION_COLOR_READ_TYPE))}function l(v){if(v==="highp"){if(e.getShaderPrecisionFormat(e.VERTEX_SHADER,e.HIGH_FLOAT).precision>0&&e.getShaderPrecisionFormat(e.FRAGMENT_SHADER,e.HIGH_FLOAT).precision>0)return"highp";v="mediump"}return v==="mediump"&&e.getShaderPrecisionFormat(e.VERTEX_SHADER,e.MEDIUM_FLOAT).precision>0&&e.getShaderPrecisionFormat(e.FRAGMENT_SHADER,e.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let c=n.precision!==void 0?n.precision:"highp",f=l(c);f!==c&&(Ft("WebGLRenderer:",c,"not supported, using",f,"instead."),c=f);let p=n.reversedDepthBuffer===!0&&t.has("EXT_clip_control"),d=n.logarithmicDepthBuffer===!0&&p===!1;n.reversedDepthBuffer===!0&&p===!1&&Ft("WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer."),n.logarithmicDepthBuffer===!0&&p===!0&&Ft("WebGLRenderer: Logarithmic depth buffer is ignored when reversed depth buffer is enabled.");let h=e.getParameter(e.MAX_TEXTURE_IMAGE_UNITS),x=e.getParameter(e.MAX_VERTEX_TEXTURE_IMAGE_UNITS),b=e.getParameter(e.MAX_TEXTURE_SIZE),g=e.getParameter(e.MAX_CUBE_MAP_TEXTURE_SIZE),u=e.getParameter(e.MAX_VERTEX_ATTRIBS),m=e.getParameter(e.MAX_VERTEX_UNIFORM_VECTORS),_=e.getParameter(e.MAX_VARYING_VECTORS),y=e.getParameter(e.MAX_FRAGMENT_UNIFORM_VECTORS),E=e.getParameter(e.MAX_SAMPLES),A=e.getParameter(e.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:a,getMaxPrecision:l,textureFormatReadable:r,textureTypeReadable:o,precision:c,logarithmicDepthBuffer:d,reversedDepthBuffer:p,maxTextures:h,maxVertexTextures:x,maxTextureSize:b,maxCubemapSize:g,maxAttributes:u,maxVertexUniforms:m,maxVaryings:_,maxFragmentUniforms:y,maxSamples:E,samples:A}}function rR(e){let t=this,n=null,i=0,s=!1,a=!1,r=new Zi,o=new Gt,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(p,d){let h=p.length!==0||d||i!==0||s;return s=d,i=p.length,h},this.beginShadows=function(){a=!0,f(null)},this.endShadows=function(){a=!1},this.setGlobalState=function(p,d){n=f(p,d,0)},this.setState=function(p,d,h){let x=p.clippingPlanes,b=p.clipIntersection,g=p.clipShadows,u=e.get(p);if(!s||x===null||x.length===0||a&&!g)a?f(null):c();else{let m=a?0:i,_=m*4,y=u.clippingState||null;l.value=y,y=f(x,d,_,h);for(let E=0;E!==_;++E)y[E]=n[E];u.clippingState=y,this.numIntersection=b?this.numPlanes:0,this.numPlanes+=m}};function c(){l.value!==n&&(l.value=n,l.needsUpdate=i>0),t.numPlanes=i,t.numIntersection=0}function f(p,d,h,x){let b=p!==null?p.length:0,g=null;if(b!==0){if(g=l.value,x!==!0||g===null){let u=h+b*4,m=d.matrixWorldInverse;o.getNormalMatrix(m),(g===null||g.length<u)&&(g=new Float32Array(u));for(let _=0,y=h;_!==b;++_,y+=4)r.copy(p[_]).applyMatrix4(m,o),r.normal.toArray(g,y),g[y+3]=r.constant}l.value=g,l.needsUpdate=!0}return t.numPlanes=b,t.numIntersection=0,g}}function HM(e,t,n){return new du(e,{minFilter:ea,generateMipmaps:t,type:Qi,colorSpace:Ic,depthBuffer:n})}function fu(e,t,n){return new ys({name:e,uniforms:t,vertexShader:Zt.cube_vert,fragmentShader:n,side:qn,blending:Ur,depthTest:!1,depthWrite:!1})}function fR(){return fu("PMREMGGXConvolution",{envMap:{value:null},roughness:{value:0},lodBias:{value:0}},`

		#define GGX_SAMPLES ${lw}u

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float roughness;
		uniform float lodBias;

		#include <common>

		// Van der Corput radical inverse
		float radicalInverse_VdC( uint bits ) {

			bits = ( bits << 16u ) | ( bits >> 16u );
			bits = ( ( bits & 0x55555555u ) << 1u ) | ( ( bits & 0xAAAAAAAAu ) >> 1u );
			bits = ( ( bits & 0x33333333u ) << 2u ) | ( ( bits & 0xCCCCCCCCu ) >> 2u );
			bits = ( ( bits & 0x0F0F0F0Fu ) << 4u ) | ( ( bits & 0xF0F0F0F0u ) >> 4u );
			bits = ( ( bits & 0x00FF00FFu ) << 8u ) | ( ( bits & 0xFF00FF00u ) >> 8u );
			return float( bits ) * 2.3283064365386963e-10; // / 0x100000000

		}

		// Hammersley sequence
		vec2 hammersley( uint i, uint N ) {

			return vec2( float( i ) / float( N ), radicalInverse_VdC( i ) );

		}

		void main() {

			vec3 N = normalize( vWorldDirection );

			// For very low roughness, just sample the environment directly
			if ( roughness < 0.001 ) {

				gl_FragColor = vec4( textureLod( envMap, N, 0.0 ).rgb, 1.0 );
				return;

			}

			float alpha = roughness * roughness;
			float alpha2 = alpha * alpha;

			// Tangent space basis for VNDF sampling
			vec3 up = abs( N.z ) < 0.999 ? vec3( 0.0, 0.0, 1.0 ) : vec3( 1.0, 0.0, 0.0 );
			vec3 tangent = normalize( cross( up, N ) );
			vec3 bitangent = cross( N, tangent );

			vec3 prefilteredColor = vec3( 0.0 );
			float totalWeight = 0.0;

			for ( uint i = 0u; i < GGX_SAMPLES; i ++ ) {

				vec2 Xi = hammersley( i, GGX_SAMPLES );

				// With V = N, sample the reflected direction directly.
				float invQ = 1.0 / ( 1.0 - Xi.x + alpha2 * Xi.x );
				float NdotL = ( 1.0 - Xi.x - alpha2 * Xi.x ) * invQ;

				if ( NdotL > 0.0 ) {

					float phi = 2.0 * PI * Xi.y;
					float sinTheta = 2.0 * alpha * sqrt( Xi.x * ( 1.0 - Xi.x ) ) * invQ;
					vec3 L = N * NdotL + ( tangent * cos( phi ) + bitangent * sin( phi ) ) * sinTheta;

					// Match the source mip to the sample's solid angle. The terms
					// independent of the sample are precomputed in lodBias.
					float d = alpha2 * invQ;
					float lod = max( log2( d ) + lodBias, 0.0 );

					// Weight by NdotL for the split-sum approximation
					prefilteredColor += textureLod( envMap, L, lod ).rgb * NdotL;
					totalWeight += NdotL;

				}

			}

			gl_FragColor = vec4( prefilteredColor / totalWeight, 1.0 );

		}
	`)}function hR(){return fu("PMREMGGXIntegration",{envMap:{value:null},roughness:{value:0},sourceLod:{value:0},sourceSize:{value:cw}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float roughness;
		uniform float sourceLod;
		uniform int sourceSize;

		void main() {

			vec3 N = normalize( vWorldDirection );

			float alpha = roughness * roughness;
			float alpha2 = alpha * alpha;

			float texelSize = 2.0 / float( sourceSize );

			vec3 prefilteredColor = vec3( 0.0 );
			float totalWeight = 0.0;

			// Pair opposite texels: only the one in N's hemisphere contributes.
			for ( int face = 0; face < 3; face ++ ) {

				for ( int y = 0; y < sourceSize; y ++ ) {

					for ( int x = 0; x < sourceSize; x ++ ) {

						vec2 uv = ( vec2( x, y ) + 0.5 ) * texelSize - 1.0;
						vec3 texelDirection = face == 0 ? vec3( 1.0, uv ) : ( face == 1 ? vec3( uv.x, 1.0, uv.y ) : vec3( uv, 1.0 ) );

						float invDistance = inversesqrt( 1.0 + dot( uv, uv ) );
						float NdotL = dot( N, texelDirection );
						texelDirection *= NdotL < 0.0 ? - 1.0 : 1.0;
						NdotL = abs( NdotL ) * invDistance;

						// With V = N, NdotH squared is ( 1 + NdotL ) / 2. Common factors
						// in the GGX distribution and texel solid angle cancel when normalized.
						float d = 1.0 + alpha2 + ( alpha2 - 1.0 ) * NdotL;
						float weight = NdotL * invDistance * invDistance * invDistance / ( d * d );

						prefilteredColor += textureLod( envMap, texelDirection, sourceLod ).rgb * weight;
						totalWeight += weight;

					}

				}

			}

			gl_FragColor = vec4( prefilteredColor / totalWeight, 1.0 );

		}
	`)}function pR(){return fu("PMREMSphericalGaussianBlur",{envMap:{value:null},sigma:{value:0}},`

		#define SAMPLES ${lR}
		#define GOLDEN_ANGLE 2.39996322973

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float sigma;

		#include <common>

		void main() {

			vec3 outputDirection = normalize( vWorldDirection );

			vec3 up = abs( outputDirection.z ) < 0.999 ? vec3( 0.0, 0.0, 1.0 ) : vec3( 1.0, 0.0, 0.0 );
			vec3 tangent = normalize( cross( up, outputDirection ) );
			vec3 bitangent = cross( outputDirection, tangent );

			// Truncate the kernel at three standard deviations or at the antipode.
			float thetaMax = min( 3.0 * sigma, PI );
			float truncation = 1.0 - exp( - 0.5 * thetaMax * thetaMax / ( sigma * sigma ) );

			vec3 accumColor = vec3( 0.0 );
			float accumWeight = 0.0;

			for ( int i = 0; i < SAMPLES; i ++ ) {

				// Stratified inverse-CDF sampling of the Gaussian, placed on a golden-angle spiral.
				float stratum = ( float( i ) + 0.5 ) / float( SAMPLES );
				float theta = sigma * sqrt( - 2.0 * log( 1.0 - stratum * truncation ) );
				float phi = float( i ) * GOLDEN_ANGLE;

				vec3 offset = cos( phi ) * tangent + sin( phi ) * bitangent;
				vec3 sampleDirection = cos( theta ) * outputDirection + sin( theta ) * offset;

				// Correct the planar sample density to solid angle.
				float weight = sin( theta ) / theta;

				accumColor += weight * textureLod( envMap, sampleDirection, 0.0 ).rgb;
				accumWeight += weight;

			}

			gl_FragColor = vec4( accumColor / accumWeight, 1.0 );

		}
	`)}function GM(){return fu("PMREMEquirectangularToCubemap",{envMap:{value:null}},`

		varying vec3 vWorldDirection;

		uniform sampler2D envMap;

		#include <common>

		void main() {

			// Average four subpixel samples to preserve small, bright features.
			vec3 direction = normalize( vWorldDirection );
			vec3 dx = dFdx( direction ) * 0.25;
			vec3 dy = dFdy( direction ) * 0.25;

			vec3 color = textureLod( envMap, equirectUv( normalize( direction - dx - dy ) ), 0.0 ).rgb;
			color += textureLod( envMap, equirectUv( normalize( direction + dx - dy ) ), 0.0 ).rgb;
			color += textureLod( envMap, equirectUv( normalize( direction - dx + dy ) ), 0.0 ).rgb;
			color += textureLod( envMap, equirectUv( normalize( direction + dx + dy ) ), 0.0 ).rgb;
			gl_FragColor = vec4( color * 0.25, 1.0 );

		}
	`)}function kM(){return fu("PMREMCubemapToCubemap",{envMap:{value:null},flipEnvMap:{value:-1}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float flipEnvMap;

		void main() {

			gl_FragColor = vec4( textureCube( envMap, vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ) ).rgb, 1.0 );

		}
	`)}function mR(e){let t=new WeakMap,n=new WeakMap,i=null;function s(d,h=!1){return d==null?null:h?r(d):a(d)}function a(d){if(d&&d.isTexture){let h=d.mapping;if(h===ih||h===sh)if(t.has(d)){let x=t.get(d).texture;return o(x,d.mapping)}else{let x=d.image;if(x&&x.height>0){let b=new du(x.height);return b.fromEquirectangularTexture(e,d),t.set(d,b),d.addEventListener("dispose",c),o(b.texture,d.mapping)}else return null}}return d}function r(d){if(d&&d.isTexture&&d.isPMREMTexture!==!0){let h=d.mapping,x=h===ih||h===sh,b=h===Pr||h===gl;if(x||b){let g=n.get(d),u=g!==void 0?g.texture.pmremVersion:0;if(d.isRenderTargetTexture&&d.pmremVersion!==u)return i===null&&(i=new qh(e)),g=x?i.fromEquirectangular(d,g):i.fromCubemap(d,g),g.texture.pmremVersion=d.pmremVersion,n.set(d,g),g.texture;if(g!==void 0)return g.texture;{let m=d.image;return x&&m&&m.height>0||b&&m&&l(m)?(i===null&&(i=new qh(e)),g=x?i.fromEquirectangular(d):i.fromCubemap(d),g.texture.pmremVersion=d.pmremVersion,n.set(d,g),d.addEventListener("dispose",f),g.texture):null}}}return d}function o(d,h){return h===ih?d.mapping=Pr:h===sh&&(d.mapping=gl),d}function l(d){let h=0,x=6;for(let b=0;b<x;b++)d[b]!==void 0&&h++;return h===x}function c(d){let h=d.target;h.removeEventListener("dispose",c);let x=t.get(h);x!==void 0&&(t.delete(h),x.dispose())}function f(d){let h=d.target;h.removeEventListener("dispose",f);let x=n.get(h);x!==void 0&&(n.delete(h),x.dispose())}function p(){t=new WeakMap,n=new WeakMap,i!==null&&(i.dispose(),i=null)}return{get:s,dispose:p}}function gR(e){let t={};function n(i){if(t[i]!==void 0)return t[i];let s=e.getExtension(i);return t[i]=s,s}return{has:function(i){return n(i)!==null},init:function(){n("EXT_color_buffer_float"),n("WEBGL_clip_cull_distance"),n("OES_texture_float_linear"),n("EXT_color_buffer_half_float"),n("WEBGL_multisampled_render_to_texture"),n("WEBGL_render_shared_exponent")},get:function(i){let s=n(i);return s===null&&Dc("WebGLRenderer: "+i+" extension not supported."),s}}}function vR(e,t,n,i){let s={},a=new WeakMap,r=new FinalizationRegistry(x=>delete s[x]);function o(x){l(x.target)}function l(x){x.index!==null&&t.remove(x.index);for(let g in x.attributes)t.remove(x.attributes[g]);x.removeEventListener("dispose",o),delete s[x.id],r.unregister(x);let b=a.get(x);b&&(t.remove(b),a.delete(x)),i.releaseStatesOfGeometry(x),x.isInstancedBufferGeometry===!0&&delete x._maxInstanceCount,n.memory.geometries--}function c(x,b){return s[b.id]!==void 0||(b.addEventListener("dispose",o),s[b.id]=new WeakRef(b),r.register(b,b.id,b),n.memory.geometries++),b}function f(x){let b=x.attributes;for(let g in b)t.update(b[g],e.ARRAY_BUFFER)}function p(x){let b=x.index,g=x.attributes.position,u=0;if(g===void 0)return;let m=b!==null?b.array.length:g.array.length/3-1,_=g.count>=65535?Gc:Hc,y=new _(Math.ceil(m/3)*6,1),E=y.array;if(b!==null){let v=b.array;u=b.version;for(let S=0,L=0;S<m;S+=3){let N=v[S+0],O=v[S+1],P=v[S+2];E[L++]=N,E[L++]=O,E[L++]=O,E[L++]=P,E[L++]=P,E[L++]=N}}else{u=g.version;for(let v=0,S=0;v<m;v+=3){let L=v+0,N=v+1,O=v+2;E[S++]=L,E[S++]=N,E[S++]=N,E[S++]=O,E[S++]=O,E[S++]=L}}y.version=u;let A=a.get(x);A&&t.remove(A),a.set(x,y)}function d(x){let b=a.get(x);if(b){let g=x.index;g!==null&&b.version<g.version&&p(x)}else p(x);return a.get(x)}function h(){for(let x in s){let b=s[x].deref();b!==void 0&&l(b)}}return{get:c,update:f,getWireframeAttribute:d,dispose:h}}function xR(e,t,n){let i;function s(p){i=p}let a,r;function o(p){a=p.type,r=p.bytesPerElement}function l(p,d){e.drawElements(i,d,a,p*r),n.update(d,i,1)}function c(p,d,h){h!==0&&(e.drawElementsInstanced(i,d,a,p*r,h),n.update(d,i,h))}function f(p,d,h){if(h===0)return;t.get("WEBGL_multi_draw").multiDrawElementsWEBGL(i,d,0,a,p,0,h);let b=0;for(let g=0;g<h;g++)b+=d[g];n.update(b,i,1)}this.setMode=s,this.setIndex=o,this.render=l,this.renderInstances=c,this.renderMultiDraw=f}function _R(e){let t={geometries:0,textures:0},n={frame:0,calls:0,triangles:0,points:0,lines:0};function i(a,r,o){switch(n.calls++,r){case e.TRIANGLES:n.triangles+=o*(a/3);break;case e.LINES:n.lines+=o*(a/2);break;case e.LINE_STRIP:n.lines+=o*(a-1);break;case e.LINE_LOOP:n.lines+=o*a;break;case e.POINTS:n.points+=o*a;break;default:Ht("WebGLInfo: Unknown draw mode:",r);break}}function s(){n.calls=0,n.triangles=0,n.points=0,n.lines=0}return{memory:t,render:n,programs:null,autoReset:!0,reset:s,update:i}}function yR(e,t,n){let i=new WeakMap,s=new ze;function a(r,o,l){let c=r.morphTargetInfluences,f=o.morphAttributes.position||o.morphAttributes.normal||o.morphAttributes.color,p=f!==void 0?f.length:0,d=i.get(o);if(d===void 0||d.count!==p){let L=function(){v.dispose(),i.delete(o),o.removeEventListener("dispose",L)};d!==void 0&&d.texture.dispose();let h=o.morphAttributes.position!==void 0,x=o.morphAttributes.normal!==void 0,b=o.morphAttributes.color!==void 0,g=o.morphAttributes.position||[],u=o.morphAttributes.normal||[],m=o.morphAttributes.color||[],_=0;h===!0&&(_=1),x===!0&&(_=2),b===!0&&(_=3);let y=o.attributes.position.count*_,E=1;y>t.maxTextureSize&&(E=Math.ceil(y/t.maxTextureSize),y=t.maxTextureSize);let A=new Float32Array(y*E*4*p),v=new Bc(A,y,E,p);v.type=Ji,v.needsUpdate=!0;let S=_*4;for(let N=0;N<p;N++){let O=g[N],P=u[N],q=m[N],R=y*E*4*N;for(let G=0;G<O.count;G++){let B=G*S;h===!0&&(s.fromBufferAttribute(O,G),A[R+B+0]=s.x,A[R+B+1]=s.y,A[R+B+2]=s.z,A[R+B+3]=0),x===!0&&(s.fromBufferAttribute(P,G),A[R+B+4]=s.x,A[R+B+5]=s.y,A[R+B+6]=s.z,A[R+B+7]=0),b===!0&&(s.fromBufferAttribute(q,G),A[R+B+8]=s.x,A[R+B+9]=s.y,A[R+B+10]=s.z,A[R+B+11]=q.itemSize===4?s.w:1)}}d={count:p,texture:v,size:new Jt(y,E)},i.set(o,d),o.addEventListener("dispose",L)}if(r.isInstancedMesh===!0&&r.morphTexture!==null)l.getUniforms().setValue(e,"morphTexture",r.morphTexture,n);else{let h=0;for(let b=0;b<c.length;b++)h+=c[b];let x=o.morphTargetsRelative?1:1-h;l.getUniforms().setValue(e,"morphTargetBaseInfluence",x),l.getUniforms().setValue(e,"morphTargetInfluences",c)}l.getUniforms().setValue(e,"morphTargetsTexture",d.texture,n),l.getUniforms().setValue(e,"morphTargetsTextureSize",d.size)}return{update:a}}function bR(e,t,n,i,s){let a=new WeakMap;function r(c){let f=s.render.frame,p=c.geometry,d=t.get(c,p);if(a.get(d)!==f&&(t.update(d),a.set(d,f)),c.isInstancedMesh&&(c.hasEventListener("dispose",l)===!1&&c.addEventListener("dispose",l),a.get(c)!==f&&(n.update(c.instanceMatrix,e.ARRAY_BUFFER),c.instanceColor!==null&&n.update(c.instanceColor,e.ARRAY_BUFFER),a.set(c,f))),c.isSkinnedMesh){let h=c.skeleton;a.get(h)!==f&&(h.update(),a.set(h,f))}return d}function o(){a=new WeakMap}function l(c){let f=c.target;f.removeEventListener("dispose",l),i.releaseStatesOfObject(f),n.remove(f.instanceMatrix),f.instanceColor!==null&&n.remove(f.instanceColor)}return{update:r,dispose:o}}function MR(e,t,n,i,s,a){let r=new _i(t,n,{type:e,depthBuffer:s,stencilBuffer:a,samples:i?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1}),o=null,l=null,c=null,f=new yi;f.setAttribute("position",new Ce([-1,3,0,-1,-1,0,3,-1,0],3)),f.setAttribute("uv",new Ce([0,2,0,0,2,0],2));let p=new Hf({uniforms:{tDiffuse:{value:null}},vertexShader:`
			precision highp float;

			uniform mat4 modelViewMatrix;
			uniform mat4 projectionMatrix;

			attribute vec3 position;
			attribute vec2 uv;

			varying vec2 vUv;

			void main() {
				vUv = uv;
				gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
			}`,fragmentShader:`
			precision highp float;

			uniform sampler2D tDiffuse;

			varying vec2 vUv;

			#include <tonemapping_pars_fragment>
			#include <colorspace_pars_fragment>

			void main() {
				gl_FragColor = texture2D( tDiffuse, vUv );

				#ifdef LINEAR_TONE_MAPPING
					gl_FragColor.rgb = LinearToneMapping( gl_FragColor.rgb );
				#elif defined( REINHARD_TONE_MAPPING )
					gl_FragColor.rgb = ReinhardToneMapping( gl_FragColor.rgb );
				#elif defined( CINEON_TONE_MAPPING )
					gl_FragColor.rgb = CineonToneMapping( gl_FragColor.rgb );
				#elif defined( ACES_FILMIC_TONE_MAPPING )
					gl_FragColor.rgb = ACESFilmicToneMapping( gl_FragColor.rgb );
				#elif defined( AGX_TONE_MAPPING )
					gl_FragColor.rgb = AgXToneMapping( gl_FragColor.rgb );
				#elif defined( NEUTRAL_TONE_MAPPING )
					gl_FragColor.rgb = NeutralToneMapping( gl_FragColor.rgb );
				#elif defined( CUSTOM_TONE_MAPPING )
					gl_FragColor.rgb = CustomToneMapping( gl_FragColor.rgb );
				#endif

				#ifdef SRGB_TRANSFER
					gl_FragColor = sRGBTransferOETF( gl_FragColor );
				#endif
			}`,depthTest:!1,depthWrite:!1}),d=new me(f,p),h=new Or(-1,1,1,-1,0,1),x=null,b=null,g=!1,u,m=null,_=[],y=!1;this.setSize=function(E,A){r.setSize(E,A),o!==null&&o.setSize(E,A),l!==null&&l.setSize(E,A);for(let v=0;v<_.length;v++){let S=_[v];S.setSize&&S.setSize(E,A)}},this.setEffects=function(E){_=E,y=_.length>0&&_[0].isRenderPass===!0;let A=r.width,v=r.height;_.length>0&&o===null&&(o=new _i(A,v,{type:Qi,depthBuffer:!1,stencilBuffer:!1}),l=new _i(A,v,{type:Qi,depthBuffer:!1,stencilBuffer:!1}));let S=s===!0&&_.some(L=>L.needsDepthTexture===!0);S!==(r.depthTexture!==null)&&(S===!0&&c===null&&(c=new $s(A,v),a===!0&&(c.format=na,c.type=Fr)),r.dispose(),r.depthTexture=S?c:null,r.resolveDepthBuffer=S,r.storeMultisampledDepthBuffer=S);for(let L=0;L<_.length;L++){let N=_[L];N.setSize&&N.setSize(A,v),S&&N.needsDepthTexture===!0&&N.setDepthTexture&&N.setDepthTexture(c)}},this.begin=function(E,A){if(g||E.toneMapping===Ss&&_.length===0)return!1;if(m=A,A!==null){let v=A.width,S=A.height;(r.width!==v||r.height!==S)&&this.setSize(v,S)}return y===!1&&E.setRenderTarget(r),u=E.toneMapping,E.toneMapping=Ss,!0},this.hasRenderPass=function(){return y},this.end=function(E,A){E.toneMapping=u,g=!0;let v=r,S=o;for(let L=0;L<_.length;L++){let N=_[L];N.enabled!==!1&&(N.render(E,S,v,A),N.needsSwap!==!1&&(v=S,S=S===o?l:o))}if(x!==E.outputColorSpace||b!==E.toneMapping){x=E.outputColorSpace,b=E.toneMapping,p.defines={},re.getTransfer(x)===ve&&(p.defines.SRGB_TRANSFER="");let L=SR[b];L&&(p.defines[L]=""),p.needsUpdate=!0}p.uniforms.tDiffuse.value=v.texture,E.setRenderTarget(m),E.render(d,h),m=null,g=!1},this.isCompositing=function(){return g},this.dispose=function(){r.dispose(),o!==null&&o.dispose(),l!==null&&l.dispose(),f.dispose(),p.dispose()}}function yl(e,t,n){let i=e[0];if(i<=0||i>0)return e;let s=t*n,a=VM[s];if(a===void 0&&(a=new Float32Array(s),VM[s]=a),t!==0){i.toArray(a,0);for(let r=1,o=0;r!==t;++r)o+=n,e[r].toArray(a,o)}return a}function rn(e,t){if(e.length!==t.length)return!1;for(let n=0,i=e.length;n<i;n++)if(e[n]!==t[n])return!1;return!0}function on(e,t){for(let n=0,i=t.length;n<i;n++)e[n]=t[n]}function Zh(e,t){let n=XM[t];n===void 0&&(n=new Int32Array(t),XM[t]=n);for(let i=0;i!==t;++i)n[i]=e.allocateTextureUnit();return n}function wR(e,t){let n=this.cache;n[0]!==t&&(e.uniform1f(this.addr,t),n[0]=t)}function ER(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y)&&(e.uniform2f(this.addr,t.x,t.y),n[0]=t.x,n[1]=t.y);else{if(rn(n,t))return;e.uniform2fv(this.addr,t),on(n,t)}}function TR(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z)&&(e.uniform3f(this.addr,t.x,t.y,t.z),n[0]=t.x,n[1]=t.y,n[2]=t.z);else if(t.r!==void 0)(n[0]!==t.r||n[1]!==t.g||n[2]!==t.b)&&(e.uniform3f(this.addr,t.r,t.g,t.b),n[0]=t.r,n[1]=t.g,n[2]=t.b);else{if(rn(n,t))return;e.uniform3fv(this.addr,t),on(n,t)}}function AR(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z||n[3]!==t.w)&&(e.uniform4f(this.addr,t.x,t.y,t.z,t.w),n[0]=t.x,n[1]=t.y,n[2]=t.z,n[3]=t.w);else{if(rn(n,t))return;e.uniform4fv(this.addr,t),on(n,t)}}function CR(e,t){let n=this.cache,i=t.elements;if(i===void 0){if(rn(n,t))return;e.uniformMatrix2fv(this.addr,!1,t),on(n,t)}else{if(rn(n,i))return;YM.set(i),e.uniformMatrix2fv(this.addr,!1,YM),on(n,i)}}function NR(e,t){let n=this.cache,i=t.elements;if(i===void 0){if(rn(n,t))return;e.uniformMatrix3fv(this.addr,!1,t),on(n,t)}else{if(rn(n,i))return;qM.set(i),e.uniformMatrix3fv(this.addr,!1,qM),on(n,i)}}function RR(e,t){let n=this.cache,i=t.elements;if(i===void 0){if(rn(n,t))return;e.uniformMatrix4fv(this.addr,!1,t),on(n,t)}else{if(rn(n,i))return;WM.set(i),e.uniformMatrix4fv(this.addr,!1,WM),on(n,i)}}function DR(e,t){let n=this.cache;n[0]!==t&&(e.uniform1i(this.addr,t),n[0]=t)}function LR(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y)&&(e.uniform2i(this.addr,t.x,t.y),n[0]=t.x,n[1]=t.y);else{if(rn(n,t))return;e.uniform2iv(this.addr,t),on(n,t)}}function OR(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z)&&(e.uniform3i(this.addr,t.x,t.y,t.z),n[0]=t.x,n[1]=t.y,n[2]=t.z);else{if(rn(n,t))return;e.uniform3iv(this.addr,t),on(n,t)}}function UR(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z||n[3]!==t.w)&&(e.uniform4i(this.addr,t.x,t.y,t.z,t.w),n[0]=t.x,n[1]=t.y,n[2]=t.z,n[3]=t.w);else{if(rn(n,t))return;e.uniform4iv(this.addr,t),on(n,t)}}function IR(e,t){let n=this.cache;n[0]!==t&&(e.uniform1ui(this.addr,t),n[0]=t)}function PR(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y)&&(e.uniform2ui(this.addr,t.x,t.y),n[0]=t.x,n[1]=t.y);else{if(rn(n,t))return;e.uniform2uiv(this.addr,t),on(n,t)}}function FR(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z)&&(e.uniform3ui(this.addr,t.x,t.y,t.z),n[0]=t.x,n[1]=t.y,n[2]=t.z);else{if(rn(n,t))return;e.uniform3uiv(this.addr,t),on(n,t)}}function BR(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z||n[3]!==t.w)&&(e.uniform4ui(this.addr,t.x,t.y,t.z,t.w),n[0]=t.x,n[1]=t.y,n[2]=t.z,n[3]=t.w);else{if(rn(n,t))return;e.uniform4uiv(this.addr,t),on(n,t)}}function Kh(e){return e.version===0&&(e.compareFunction=iv,e.needsUpdate=!0),e}function zR(e,t,n){let i=this.cache,s=n.allocateTextureUnit();i[0]!==s&&(e.uniform1i(this.addr,s),i[0]=s);let a;this.type===e.SAMPLER_2D_SHADOW?a=Kh(dw):a=uw,n.setTexture2D(t||a,s)}function HR(e,t,n){let i=this.cache,s=n.allocateTextureUnit();i[0]!==s&&(e.uniform1i(this.addr,s),i[0]=s),n.setTexture3D(t||pw,s)}function GR(e,t,n){let i=this.cache,s=n.allocateTextureUnit();i[0]!==s&&(e.uniform1i(this.addr,s),i[0]=s);let a;this.type===e.SAMPLER_CUBE_SHADOW?a=Kh(fw):a=mw,n.setTextureCube(t||a,s)}function kR(e,t,n){let i=this.cache,s=n.allocateTextureUnit();i[0]!==s&&(e.uniform1i(this.addr,s),i[0]=s),n.setTexture2DArray(t||hw,s)}function VR(e){switch(e){case 5126:return wR;case 35664:return ER;case 35665:return TR;case 35666:return AR;case 35674:return CR;case 35675:return NR;case 35676:return RR;case 5124:case 35670:return DR;case 35667:case 35671:return LR;case 35668:case 35672:return OR;case 35669:case 35673:return UR;case 5125:return IR;case 36294:return PR;case 36295:return FR;case 36296:return BR;case 35678:case 36198:case 36298:case 36306:case 35682:return zR;case 35679:case 36299:case 36307:return HR;case 35680:case 36300:case 36308:case 36293:return GR;case 36289:case 36303:case 36311:case 36292:return kR}}function XR(e,t){e.uniform1fv(this.addr,t)}function WR(e,t){let n=yl(t,this.size,2);e.uniform2fv(this.addr,n)}function qR(e,t){let n=yl(t,this.size,3);e.uniform3fv(this.addr,n)}function YR(e,t){let n=yl(t,this.size,4);e.uniform4fv(this.addr,n)}function ZR(e,t){let n=yl(t,this.size,4);e.uniformMatrix2fv(this.addr,!1,n)}function KR(e,t){let n=yl(t,this.size,9);e.uniformMatrix3fv(this.addr,!1,n)}function JR(e,t){let n=yl(t,this.size,16);e.uniformMatrix4fv(this.addr,!1,n)}function QR(e,t){e.uniform1iv(this.addr,t)}function jR(e,t){e.uniform2iv(this.addr,t)}function $R(e,t){e.uniform3iv(this.addr,t)}function tD(e,t){e.uniform4iv(this.addr,t)}function eD(e,t){e.uniform1uiv(this.addr,t)}function nD(e,t){e.uniform2uiv(this.addr,t)}function iD(e,t){e.uniform3uiv(this.addr,t)}function sD(e,t){e.uniform4uiv(this.addr,t)}function aD(e,t,n){let i=this.cache,s=t.length,a=Zh(n,s);rn(i,a)||(e.uniform1iv(this.addr,a),on(i,a));let r;this.type===e.SAMPLER_2D_SHADOW?r=Kh(dw):r=uw;for(let o=0;o!==s;++o)n.setTexture2D(t[o]||r,a[o])}function rD(e,t,n){let i=this.cache,s=t.length,a=Zh(n,s);rn(i,a)||(e.uniform1iv(this.addr,a),on(i,a));for(let r=0;r!==s;++r)n.setTexture3D(t[r]||pw,a[r])}function oD(e,t,n){let i=this.cache,s=t.length,a=Zh(n,s);rn(i,a)||(e.uniform1iv(this.addr,a),on(i,a));let r;this.type===e.SAMPLER_CUBE_SHADOW?r=Kh(fw):r=mw;for(let o=0;o!==s;++o)n.setTextureCube(t[o]||r,a[o])}function lD(e,t,n){let i=this.cache,s=t.length,a=Zh(n,s);rn(i,a)||(e.uniform1iv(this.addr,a),on(i,a));for(let r=0;r!==s;++r)n.setTexture2DArray(t[r]||hw,a[r])}function cD(e){switch(e){case 5126:return XR;case 35664:return WR;case 35665:return qR;case 35666:return YR;case 35674:return ZR;case 35675:return KR;case 35676:return JR;case 5124:case 35670:return QR;case 35667:case 35671:return jR;case 35668:case 35672:return $R;case 35669:case 35673:return tD;case 5125:return eD;case 36294:return nD;case 36295:return iD;case 36296:return sD;case 35678:case 36198:case 36298:case 36306:case 35682:return aD;case 35679:case 36299:case 36307:return rD;case 35680:case 36300:case 36308:case 36293:return oD;case 36289:case 36303:case 36311:case 36292:return lD}}function ZM(e,t){e.seq.push(t),e.map[t.id]=t}function uD(e,t,n){let i=e.name,s=i.length;for(_v.lastIndex=0;;){let a=_v.exec(i),r=_v.lastIndex,o=a[1],l=a[2]==="]",c=a[3];if(l&&(o=o|0),c===void 0||c==="["&&r+2===s){ZM(n,c===void 0?new bv(o,e,t):new Sv(o,e,t));break}else{let p=n.map[o];p===void 0&&(p=new Mv(o),ZM(n,p)),n=p}}}function KM(e,t,n){let i=e.createShader(t);return e.shaderSource(i,n),e.compileShader(i),i}function hD(e,t){let n=e.split(`
`),i=[],s=Math.max(t-6,0),a=Math.min(t+6,n.length);for(let r=s;r<a;r++){let o=r+1;i.push(`${o===t?">":" "} ${o}: ${n[r]}`)}return i.join(`
`)}function pD(e){re._getMatrix(JM,re.workingColorSpace,e);let t=`mat3( ${JM.elements.map(n=>n.toFixed(4))} )`;switch(re.getTransfer(e)){case Pc:return[t,"LinearTransferOETF"];case ve:return[t,"sRGBTransferOETF"];default:return Ft("WebGLProgram: Unsupported color space: ",e),[t,"LinearTransferOETF"]}}function QM(e,t,n){let i=e.getShaderParameter(t,e.COMPILE_STATUS),a=(e.getShaderInfoLog(t)||"").trim();if(i&&a==="")return"";let r=/ERROR: 0:(\d+)/.exec(a);if(r){let o=parseInt(r[1]);return n.toUpperCase()+`

`+a+`

`+hD(e.getShaderSource(t),o)}else return a}function mD(e,t){let n=pD(t);return[`vec4 ${e}( vec4 value ) {`,`	return ${n[1]}( vec4( ${n[0]} * value.rgb, value.a ) );`,"}"].join(`
`)}function vD(e,t){let n=gD[t];return n===void 0?(Ft("WebGLProgram: Unsupported toneMapping:",t),"vec3 "+e+"( vec3 color ) { return LinearToneMapping( color ); }"):"vec3 "+e+"( vec3 color ) { return "+n+"ToneMapping( color ); }"}function xD(){re.getLuminanceCoefficients(Wh);let e=Wh.x.toFixed(4),t=Wh.y.toFixed(4),n=Wh.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${e}, ${t}, ${n} );`,"	return dot( weights, rgb );","}"].join(`
`)}function _D(e){return[e.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",e.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(uu).join(`
`)}function yD(e){let t=[];for(let n in e){let i=e[n];i!==!1&&t.push("#define "+n+" "+i)}return t.join(`
`)}function bD(e,t){let n={},i=e.getProgramParameter(t,e.ACTIVE_ATTRIBUTES);for(let s=0;s<i;s++){let a=e.getActiveAttrib(t,s),r=a.name,o=1;a.type===e.FLOAT_MAT2&&(o=2),a.type===e.FLOAT_MAT3&&(o=3),a.type===e.FLOAT_MAT4&&(o=4),n[r]={type:a.type,location:e.getAttribLocation(t,r),locationSize:o}}return n}function uu(e){return e!==""}function jM(e,t){let n=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return e.replace(/NUM_SUN_LIGHTS/g,t.numSunLights).replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,n).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,t.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows).replace(/NUM_LIGHT_PROBE_GRIDS/g,t.numLightProbeGrids)}function $M(e,t){return e.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}function wv(e){return e.replace(SD,MD)}function MD(e,t){let n=Zt[t];if(n===void 0)throw new Error("THREE.WebGLProgram: Can not resolve #include <"+t+">");return wv(n)}function tw(e){return e.replace(wD,ED)}function ED(e,t,n,i){let s="";for(let a=parseInt(t);a<parseInt(n);a++)s+=i.replace(/\[\s*i\s*\]/g,"[ "+a+" ]").replace(/UNROLLED_LOOP_INDEX/g,a);return s}function ew(e){let t=`precision ${e.precision} float;
	precision ${e.precision} int;
	precision ${e.precision} sampler2D;
	precision ${e.precision} samplerCube;
	precision ${e.precision} sampler3D;
	precision ${e.precision} sampler2DArray;
	precision ${e.precision} sampler2DShadow;
	precision ${e.precision} samplerCubeShadow;
	precision ${e.precision} sampler2DArrayShadow;
	precision ${e.precision} isampler2D;
	precision ${e.precision} isampler3D;
	precision ${e.precision} isamplerCube;
	precision ${e.precision} isampler2DArray;
	precision ${e.precision} usampler2D;
	precision ${e.precision} usampler3D;
	precision ${e.precision} usamplerCube;
	precision ${e.precision} usampler2DArray;
	`;return e.precision==="highp"?t+=`
#define HIGH_PRECISION`:e.precision==="mediump"?t+=`
#define MEDIUM_PRECISION`:e.precision==="lowp"&&(t+=`
#define LOW_PRECISION`),t}function AD(e){return TD[e.shadowMapType]||"SHADOWMAP_TYPE_BASIC"}function ND(e){return e.envMap===!1?"ENVMAP_MODE_REFLECTION":CD[e.envMapMode]||"ENVMAP_MODE_REFLECTION"}function DD(e){return e.envMap===!1?"ENVMAP_BLENDING_NONE":RD[e.combine]||"ENVMAP_BLENDING_NONE"}function LD(e,t,n,i){let s=e.getContext(),a=n.defines,r=n.vertexShader,o=n.fragmentShader,l=AD(n),c=n.envMapPMREM===!0?"ENVMAP_TYPE_PMREM":"ENVMAP_TYPE_CUBE",f=ND(n),p=DD(n),d=_D(n),h=yD(a),x=s.createProgram(),b,g,u=n.glslVersion?"#version "+n.glslVersion+`
`:"";n.isRawShaderMaterial?(b=["#define SHADER_TYPE "+n.shaderType,"#define SHADER_NAME "+n.shaderName,h].filter(uu).join(`
`),b.length>0&&(b+=`
`),g=["#define SHADER_TYPE "+n.shaderType,"#define SHADER_NAME "+n.shaderName,h].filter(uu).join(`
`),g.length>0&&(g+=`
`)):(b=[ew(n),"#define SHADER_TYPE "+n.shaderType,"#define SHADER_NAME "+n.shaderName,h,n.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",n.batching?"#define USE_BATCHING":"",n.batchingColor?"#define USE_BATCHING_COLOR":"",n.instancing?"#define USE_INSTANCING":"",n.instancingColor?"#define USE_INSTANCING_COLOR":"",n.instancingMorph?"#define USE_INSTANCING_MORPH":"",n.useFog&&n.fog?"#define USE_FOG":"",n.useFog&&n.fogExp2?"#define FOG_EXP2":"",n.map?"#define USE_MAP":"",n.envMap?"#define USE_ENVMAP":"",n.envMap?"#define "+f:"",n.lightMap?"#define USE_LIGHTMAP":"",n.aoMap?"#define USE_AOMAP":"",n.bumpMap?"#define USE_BUMPMAP":"",n.normalMap?"#define USE_NORMALMAP":"",n.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",n.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",n.displacementMap?"#define USE_DISPLACEMENTMAP":"",n.emissiveMap?"#define USE_EMISSIVEMAP":"",n.anisotropy?"#define USE_ANISOTROPY":"",n.anisotropyMap?"#define USE_ANISOTROPYMAP":"",n.clearcoatMap?"#define USE_CLEARCOATMAP":"",n.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",n.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",n.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",n.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",n.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",n.specularMap?"#define USE_SPECULARMAP":"",n.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",n.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",n.roughnessMap?"#define USE_ROUGHNESSMAP":"",n.metalnessMap?"#define USE_METALNESSMAP":"",n.alphaMap?"#define USE_ALPHAMAP":"",n.alphaHash?"#define USE_ALPHAHASH":"",n.transmission?"#define USE_TRANSMISSION":"",n.transmissionMap?"#define USE_TRANSMISSIONMAP":"",n.thicknessMap?"#define USE_THICKNESSMAP":"",n.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",n.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",n.mapUv?"#define MAP_UV "+n.mapUv:"",n.alphaMapUv?"#define ALPHAMAP_UV "+n.alphaMapUv:"",n.lightMapUv?"#define LIGHTMAP_UV "+n.lightMapUv:"",n.aoMapUv?"#define AOMAP_UV "+n.aoMapUv:"",n.emissiveMapUv?"#define EMISSIVEMAP_UV "+n.emissiveMapUv:"",n.bumpMapUv?"#define BUMPMAP_UV "+n.bumpMapUv:"",n.normalMapUv?"#define NORMALMAP_UV "+n.normalMapUv:"",n.displacementMapUv?"#define DISPLACEMENTMAP_UV "+n.displacementMapUv:"",n.metalnessMapUv?"#define METALNESSMAP_UV "+n.metalnessMapUv:"",n.roughnessMapUv?"#define ROUGHNESSMAP_UV "+n.roughnessMapUv:"",n.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+n.anisotropyMapUv:"",n.clearcoatMapUv?"#define CLEARCOATMAP_UV "+n.clearcoatMapUv:"",n.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+n.clearcoatNormalMapUv:"",n.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+n.clearcoatRoughnessMapUv:"",n.diffuseRoughnessMapUv?"#define DIFFUSE_ROUGHNESSMAP_UV "+n.diffuseRoughnessMapUv:"",n.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+n.iridescenceMapUv:"",n.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+n.iridescenceThicknessMapUv:"",n.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+n.sheenColorMapUv:"",n.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+n.sheenRoughnessMapUv:"",n.specularMapUv?"#define SPECULARMAP_UV "+n.specularMapUv:"",n.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+n.specularColorMapUv:"",n.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+n.specularIntensityMapUv:"",n.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+n.transmissionMapUv:"",n.thicknessMapUv?"#define THICKNESSMAP_UV "+n.thicknessMapUv:"",n.vertexTangents&&n.flatShading===!1?"#define USE_TANGENT":"",n.vertexNormals?"#define HAS_NORMAL":"",n.vertexColors?"#define USE_COLOR":"",n.vertexAlphas?"#define USE_COLOR_ALPHA":"",n.vertexUv1s?"#define USE_UV1":"",n.vertexUv2s?"#define USE_UV2":"",n.vertexUv3s?"#define USE_UV3":"",n.pointsUvs?"#define USE_POINTS_UV":"",n.flatShading?"#define FLAT_SHADED":"",n.skinning?"#define USE_SKINNING":"",n.morphTargets?"#define USE_MORPHTARGETS":"",n.morphNormals&&n.flatShading===!1?"#define USE_MORPHNORMALS":"",n.morphColors?"#define USE_MORPHCOLORS":"",n.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+n.morphTextureStride:"",n.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+n.morphTargetsCount:"",n.doubleSided?"#define DOUBLE_SIDED":"",n.flipSided?"#define FLIP_SIDED":"",n.shadowMapEnabled?"#define USE_SHADOWMAP":"",n.shadowMapEnabled?"#define "+l:"",n.sizeAttenuation?"#define USE_SIZEATTENUATION":"",n.numLightProbes>0?"#define USE_LIGHT_PROBES":"",n.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",n.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(uu).join(`
`),g=[ew(n),"#define SHADER_TYPE "+n.shaderType,"#define SHADER_NAME "+n.shaderName,h,n.useFog&&n.fog?"#define USE_FOG":"",n.useFog&&n.fogExp2?"#define FOG_EXP2":"",n.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",n.map?"#define USE_MAP":"",n.matcap?"#define USE_MATCAP":"",n.envMap?"#define USE_ENVMAP":"",n.envMap?"#define "+c:"",n.envMap?"#define "+f:"",n.envMap?"#define "+p:"",n.envMapPMREM?"#define ENVMAP_MAX_LOD "+n.envMapMaxLod+".0":"",n.envMapPMREM?"#define ENVMAP_SIZE "+n.envMapSize+".0":"",n.lightMap?"#define USE_LIGHTMAP":"",n.aoMap?"#define USE_AOMAP":"",n.bumpMap?"#define USE_BUMPMAP":"",n.normalMap?"#define USE_NORMALMAP":"",n.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",n.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",n.packedNormalMap?"#define USE_PACKED_NORMALMAP":"",n.emissiveMap?"#define USE_EMISSIVEMAP":"",n.anisotropy?"#define USE_ANISOTROPY":"",n.anisotropyMap?"#define USE_ANISOTROPYMAP":"",n.clearcoat?"#define USE_CLEARCOAT":"",n.clearcoatMap?"#define USE_CLEARCOATMAP":"",n.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",n.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",n.diffuseRoughness?"#define USE_DIFFUSE_ROUGHNESS":"",n.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",n.dispersion?"#define USE_DISPERSION":"",n.retroreflection?"#define USE_RETROREFLECTION":"",n.iridescence?"#define USE_IRIDESCENCE":"",n.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",n.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",n.specularMap?"#define USE_SPECULARMAP":"",n.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",n.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",n.roughnessMap?"#define USE_ROUGHNESSMAP":"",n.metalnessMap?"#define USE_METALNESSMAP":"",n.alphaMap?"#define USE_ALPHAMAP":"",n.alphaTest?"#define USE_ALPHATEST":"",n.alphaHash?"#define USE_ALPHAHASH":"",n.sheen?"#define USE_SHEEN":"",n.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",n.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",n.transmission?"#define USE_TRANSMISSION":"",n.transmissionMap?"#define USE_TRANSMISSIONMAP":"",n.thicknessMap?"#define USE_THICKNESSMAP":"",n.vertexTangents&&n.flatShading===!1?"#define USE_TANGENT":"",n.vertexColors||n.instancingColor?"#define USE_COLOR":"",n.vertexAlphas||n.batchingColor?"#define USE_COLOR_ALPHA":"",n.vertexUv1s?"#define USE_UV1":"",n.vertexUv2s?"#define USE_UV2":"",n.vertexUv3s?"#define USE_UV3":"",n.pointsUvs?"#define USE_POINTS_UV":"",n.gradientMap?"#define USE_GRADIENTMAP":"",n.flatShading?"#define FLAT_SHADED":"",n.doubleSided?"#define DOUBLE_SIDED":"",n.flipSided?"#define FLIP_SIDED":"",n.shadowMapEnabled?"#define USE_SHADOWMAP":"",n.shadowMapEnabled?"#define "+l:"",n.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",n.numLightProbes>0?"#define USE_LIGHT_PROBES":"",n.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",n.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",n.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",n.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",n.toneMapping!==Ss?"#define TONE_MAPPING":"",n.toneMapping!==Ss?Zt.tonemapping_pars_fragment:"",n.toneMapping!==Ss?vD("toneMapping",n.toneMapping):"",n.dithering?"#define DITHERING":"",n.opaque?"#define OPAQUE":"",Zt.colorspace_pars_fragment,mD("linearToOutputTexel",n.outputColorSpace),xD(),n.useDepthPacking?"#define DEPTH_PACKING "+n.depthPacking:"",`
`].filter(uu).join(`
`)),r=wv(r),r=jM(r,n),r=$M(r,n),o=wv(o),o=jM(o,n),o=$M(o,n),r=tw(r),o=tw(o),n.isRawShaderMaterial!==!0&&(u=`#version 300 es
`,b=[d,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+b,g=["#define varying in",n.glslVersion===sv?"":"layout(location = 0) out highp vec4 pc_fragColor;",n.glslVersion===sv?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+g);let m=u+b+r,_=u+g+o,y=KM(s,s.VERTEX_SHADER,m),E=KM(s,s.FRAGMENT_SHADER,_);s.attachShader(x,y),s.attachShader(x,E),n.index0AttributeName!==void 0?s.bindAttribLocation(x,0,n.index0AttributeName):n.hasPositionAttribute===!0&&s.bindAttribLocation(x,0,"position"),s.linkProgram(x);function A(N){if(e.debug.checkShaderErrors){let O=s.getProgramInfoLog(x)||"",P=s.getShaderInfoLog(y)||"",q=s.getShaderInfoLog(E)||"",R=O.trim(),G=P.trim(),B=q.trim(),F=!0,at=!0;if(s.getProgramParameter(x,s.LINK_STATUS)===!1)if(F=!1,typeof e.debug.onShaderError=="function")e.debug.onShaderError(s,x,y,E);else{let z=QM(s,y,"vertex"),nt=QM(s,E,"fragment");Ht("WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(x,s.VALIDATE_STATUS)+`

Material Name: `+N.name+`
Material Type: `+N.type+`

Program Info Log: `+R+`
`+z+`
`+nt)}else R!==""?Ft("WebGLProgram: Program Info Log:",R):(G===""||B==="")&&(at=!1);at&&(N.diagnostics={runnable:F,programLog:R,vertexShader:{log:G,prefix:b},fragmentShader:{log:B,prefix:g}})}s.deleteShader(y),s.deleteShader(E),v=new _l(s,x),S=bD(s,x)}let v;this.getUniforms=function(){return v===void 0&&A(this),v};let S;this.getAttributes=function(){return S===void 0&&A(this),S};let L=n.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return L===!1&&(L=s.getProgramParameter(x,dD)),L},this.destroy=function(){i.releaseStatesOfProgram(this),s.deleteProgram(x),this.program=void 0},this.type=n.shaderType,this.name=n.shaderName,this.id=fD++,this.cacheKey=t,this.usedTimes=1,this.program=x,this.vertexShader=y,this.fragmentShader=E,this}function UD(e){return e===Ja||e===ou||e===lu}function ID(e,t,n,i,s,a){let r=new ol,o=new Ev,l=new Set,c=[],f=new Map,p=i.logarithmicDepthBuffer,d={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distance",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function h(v){return l.add(v),v===0?"uv":`uv${v}`}function x(v,S,L,N,O,P){let q=N.fog,R=O.geometry,G=v.isMeshStandardMaterial||v.isMeshLambertMaterial||v.isMeshPhongMaterial?N.environment:null,B=v.isMeshStandardMaterial||v.isMeshLambertMaterial&&!v.envMap||v.isMeshPhongMaterial&&!v.envMap,F=t.get(v.envMap||G,B),at=d[v.type],z=i.precision;v.precision!==null&&(z=i.getMaxPrecision(v.precision),z!==v.precision&&Ft("WebGLProgram.getParameters:",v.precision,"not supported, using",z,"instead."));let nt=R.morphAttributes.position||R.morphAttributes.normal||R.morphAttributes.color,lt=nt!==void 0?nt.length:0,bt=0;R.morphAttributes.position!==void 0&&(bt=1),R.morphAttributes.normal!==void 0&&(bt=2),R.morphAttributes.color!==void 0&&(bt=3);let It,tt,gt,yt;if(at){let vt=ws[at];It=vt.vertexShader,tt=vt.fragmentShader}else{It=v.vertexShader,tt=v.fragmentShader;let vt=o.getVertexShaderStage(v),ce=o.getFragmentShaderStage(v);o.update(v,vt,ce),gt=vt.id,yt=ce.id}let Nt=e.getRenderTarget(),ft=e.state.buffers.depth.getReversed(),Ut=O.isInstancedMesh===!0,Me=O.isBatchedMesh===!0,Lt=!!v.map,te=!!v.matcap,ee=!!F,Wt=ee&&F.isPMREMTexture===!0,Pe=!!v.aoMap,we=!!v.lightMap,en=!!v.bumpMap&&v.wireframe===!1,be=!!v.normalMap,Pn=!!v.displacementMap,He=!!v.emissiveMap,We=!!v.metalnessMap,gn=!!v.roughnessMap,ln=v.anisotropy>0,D=v.clearcoat>0,ne=v.diffuseRoughness>0,Ot=v.dispersion>0,qt=v.retroreflectivity>0,j=v.iridescence>0,le=v.sheen>0,Tt=v.transmission>0,Pt=ln&&!!v.anisotropyMap,C=D&&!!v.clearcoatMap,M=D&&!!v.clearcoatNormalMap,H=D&&!!v.clearcoatRoughnessMap,rt=ne&&!!v.diffuseRoughnessMap,et=j&&!!v.iridescenceMap,Z=j&&!!v.iridescenceThicknessMap,st=le&&!!v.sheenColorMap,k=le&&!!v.sheenRoughnessMap,J=!!v.specularMap,ot=!!v.specularColorMap,U=!!v.specularIntensityMap,$=Tt&&!!v.transmissionMap,Q=Tt&&!!v.thicknessMap,ht=!!v.gradientMap,ut=!!v.alphaMap,dt=v.alphaTest>0,St=!!v.alphaHash,Vt=!!v.extensions,ct=Ss;v.toneMapped&&(Nt===null||Nt.isXRRenderTarget===!0)&&(ct=e.toneMapping);let At=Wt?F.isCompressedCubeTexture?F.image[0].mipmaps:F.mipmaps:null,Bt={shaderID:at,shaderType:v.type,shaderName:v.name,vertexShader:It,fragmentShader:tt,defines:v.defines,customVertexShaderID:gt,customFragmentShaderID:yt,isRawShaderMaterial:v.isRawShaderMaterial===!0,glslVersion:v.glslVersion,precision:z,batching:Me,batchingColor:Me&&O._colorsTexture!==null,instancing:Ut,instancingColor:Ut&&O.instanceColor!==null,instancingMorph:Ut&&O.morphTexture!==null,outputColorSpace:Nt===null?e.outputColorSpace:Nt.isXRRenderTarget===!0?Nt.texture.colorSpace:re.workingColorSpace,alphaToCoverage:!!v.alphaToCoverage,map:Lt,matcap:te,envMap:ee,envMapMode:ee&&F.mapping,envMapPMREM:Wt,envMapMaxLod:Wt?At.length-1:null,envMapSize:Wt?At[0].width:null,aoMap:Pe,lightMap:we,bumpMap:en,normalMap:be,displacementMap:Pn,emissiveMap:He,normalMapObjectSpace:be&&v.normalMapType===bM,normalMapTangentSpace:be&&v.normalMapType===kh,packedNormalMap:be&&v.normalMapType===kh&&UD(v.normalMap.format),metalnessMap:We,roughnessMap:gn,anisotropy:ln,anisotropyMap:Pt,clearcoat:D,clearcoatMap:C,clearcoatNormalMap:M,clearcoatRoughnessMap:H,diffuseRoughness:ne,diffuseRoughnessMap:rt,dispersion:Ot,retroreflection:qt,iridescence:j,iridescenceMap:et,iridescenceThicknessMap:Z,sheen:le,sheenColorMap:st,sheenRoughnessMap:k,specularMap:J,specularColorMap:ot,specularIntensityMap:U,transmission:Tt,transmissionMap:$,thicknessMap:Q,gradientMap:ht,opaque:v.transparent===!1&&v.blending===ml&&v.alphaToCoverage===!1,alphaMap:ut,alphaTest:dt,alphaHash:St,combine:v.combine,mapUv:Lt&&h(v.map.channel),aoMapUv:Pe&&h(v.aoMap.channel),lightMapUv:we&&h(v.lightMap.channel),bumpMapUv:en&&h(v.bumpMap.channel),normalMapUv:be&&h(v.normalMap.channel),displacementMapUv:Pn&&h(v.displacementMap.channel),emissiveMapUv:He&&h(v.emissiveMap.channel),metalnessMapUv:We&&h(v.metalnessMap.channel),roughnessMapUv:gn&&h(v.roughnessMap.channel),anisotropyMapUv:Pt&&h(v.anisotropyMap.channel),clearcoatMapUv:C&&h(v.clearcoatMap.channel),clearcoatNormalMapUv:M&&h(v.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:H&&h(v.clearcoatRoughnessMap.channel),diffuseRoughnessMapUv:rt&&h(v.diffuseRoughnessMap.channel),iridescenceMapUv:et&&h(v.iridescenceMap.channel),iridescenceThicknessMapUv:Z&&h(v.iridescenceThicknessMap.channel),sheenColorMapUv:st&&h(v.sheenColorMap.channel),sheenRoughnessMapUv:k&&h(v.sheenRoughnessMap.channel),specularMapUv:J&&h(v.specularMap.channel),specularColorMapUv:ot&&h(v.specularColorMap.channel),specularIntensityMapUv:U&&h(v.specularIntensityMap.channel),transmissionMapUv:$&&h(v.transmissionMap.channel),thicknessMapUv:Q&&h(v.thicknessMap.channel),alphaMapUv:ut&&h(v.alphaMap.channel),vertexTangents:!!R.attributes.tangent&&(be||ln),vertexNormals:!!R.attributes.normal,vertexColors:v.vertexColors,vertexAlphas:v.vertexColors===!0&&!!R.attributes.color&&R.attributes.color.itemSize===4,pointsUvs:O.isPoints===!0&&!!R.attributes.uv&&(Lt||ut),fog:!!q,useFog:v.fog===!0,fogExp2:!!q&&q.isFogExp2,flatShading:v.wireframe===!1&&(v.flatShading===!0||R.attributes.normal===void 0&&be===!1&&(v.isMeshLambertMaterial||v.isMeshPhongMaterial||v.isMeshStandardMaterial||v.isMeshPhysicalMaterial)),sizeAttenuation:v.sizeAttenuation===!0,logarithmicDepthBuffer:p,reversedDepthBuffer:ft,skinning:O.isSkinnedMesh===!0,hasPositionAttribute:R.attributes.position!==void 0,morphTargets:R.morphAttributes.position!==void 0,morphNormals:R.morphAttributes.normal!==void 0,morphColors:R.morphAttributes.color!==void 0,morphTargetsCount:lt,morphTextureStride:bt,numSunLights:S.sun.length,numDirLights:S.directional.length,numPointLights:S.point.length,numSpotLights:S.spot.length,numSpotLightMaps:S.spotLightMap.length,numRectAreaLights:S.rectArea.length,numHemiLights:S.hemi.length,numSunLightShadows:S.sunShadowMap.length,numDirLightShadows:S.directionalShadowMap.length,numPointLightShadows:S.pointShadowMap.length,numSpotLightShadows:S.spotShadowMap.length,numSpotLightShadowsWithMaps:S.numSpotLightShadowsWithMaps,numLightProbes:S.numLightProbes,numLightProbeGrids:P.filter(vt=>vt.texture!==null).length,numClippingPlanes:a.numPlanes,numClipIntersection:a.numIntersection,dithering:v.dithering,shadowMapEnabled:e.shadowMap.enabled&&L.length>0,shadowMapType:e.shadowMap.type,toneMapping:ct,decodeVideoTexture:Lt&&v.map.isVideoTexture===!0&&re.getTransfer(v.map.colorSpace)===ve,decodeVideoTextureEmissive:He&&v.emissiveMap.isVideoTexture===!0&&re.getTransfer(v.emissiveMap.colorSpace)===ve,premultipliedAlpha:v.premultipliedAlpha,doubleSided:v.side===bs,flipSided:v.side===qn,useDepthPacking:v.depthPacking>=0,depthPacking:v.depthPacking||0,index0AttributeName:v.index0AttributeName,extensionClipCullDistance:Vt&&v.extensions.clipCullDistance===!0&&n.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(Vt&&v.extensions.multiDraw===!0||Me)&&n.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:n.has("KHR_parallel_shader_compile"),customProgramCacheKey:v.customProgramCacheKey()};return Bt.vertexUv1s=l.has(1),Bt.vertexUv2s=l.has(2),Bt.vertexUv3s=l.has(3),l.clear(),Bt}function b(v){let S=[];if(v.shaderID?S.push(v.shaderID):(S.push(v.customVertexShaderID),S.push(v.customFragmentShaderID)),v.defines!==void 0)for(let L in v.defines)S.push(L),S.push(v.defines[L]);return v.isRawShaderMaterial===!1&&(g(S,v),u(S,v),S.push(e.outputColorSpace)),S.push(v.customProgramCacheKey),S.join()}function g(v,S){v.push(S.precision),v.push(S.outputColorSpace),v.push(S.envMapMode),v.push(S.envMapPMREM),v.push(S.envMapMaxLod),v.push(S.envMapSize),v.push(S.mapUv),v.push(S.alphaMapUv),v.push(S.lightMapUv),v.push(S.aoMapUv),v.push(S.bumpMapUv),v.push(S.normalMapUv),v.push(S.displacementMapUv),v.push(S.emissiveMapUv),v.push(S.metalnessMapUv),v.push(S.roughnessMapUv),v.push(S.anisotropyMapUv),v.push(S.clearcoatMapUv),v.push(S.clearcoatNormalMapUv),v.push(S.clearcoatRoughnessMapUv),v.push(S.diffuseRoughnessMapUv),v.push(S.iridescenceMapUv),v.push(S.iridescenceThicknessMapUv),v.push(S.sheenColorMapUv),v.push(S.sheenRoughnessMapUv),v.push(S.specularMapUv),v.push(S.specularColorMapUv),v.push(S.specularIntensityMapUv),v.push(S.transmissionMapUv),v.push(S.thicknessMapUv),v.push(S.combine),v.push(S.fogExp2),v.push(S.sizeAttenuation),v.push(S.morphTargetsCount),v.push(S.numSunLights),v.push(S.numDirLights),v.push(S.numPointLights),v.push(S.numSpotLights),v.push(S.numSpotLightMaps),v.push(S.numHemiLights),v.push(S.numRectAreaLights),v.push(S.numSunLightShadows),v.push(S.numDirLightShadows),v.push(S.numPointLightShadows),v.push(S.numSpotLightShadows),v.push(S.numSpotLightShadowsWithMaps),v.push(S.numLightProbes),v.push(S.numLightProbeGrids),v.push(S.shadowMapType),v.push(S.toneMapping),v.push(S.numClippingPlanes),v.push(S.numClipIntersection),v.push(S.depthPacking)}function u(v,S){r.disableAll(),S.instancing&&r.enable(0),S.instancingColor&&r.enable(1),S.instancingMorph&&r.enable(2),S.matcap&&r.enable(3),S.envMap&&r.enable(4),S.normalMapObjectSpace&&r.enable(5),S.normalMapTangentSpace&&r.enable(6),S.clearcoat&&r.enable(7),S.iridescence&&r.enable(8),S.alphaTest&&r.enable(9),S.vertexColors&&r.enable(10),S.vertexAlphas&&r.enable(11),S.vertexUv1s&&r.enable(12),S.vertexUv2s&&r.enable(13),S.vertexUv3s&&r.enable(14),S.vertexTangents&&r.enable(15),S.anisotropy&&r.enable(16),S.alphaHash&&r.enable(17),S.batching&&r.enable(18),S.dispersion&&r.enable(19),S.retroreflection&&r.enable(24),S.diffuseRoughness&&r.enable(25),S.batchingColor&&r.enable(20),S.gradientMap&&r.enable(21),S.packedNormalMap&&r.enable(22),S.vertexNormals&&r.enable(23),v.push(r.mask),r.disableAll(),S.fog&&r.enable(0),S.useFog&&r.enable(1),S.flatShading&&r.enable(2),S.logarithmicDepthBuffer&&r.enable(3),S.reversedDepthBuffer&&r.enable(4),S.skinning&&r.enable(5),S.morphTargets&&r.enable(6),S.morphNormals&&r.enable(7),S.morphColors&&r.enable(8),S.premultipliedAlpha&&r.enable(9),S.shadowMapEnabled&&r.enable(10),S.doubleSided&&r.enable(11),S.flipSided&&r.enable(12),S.useDepthPacking&&r.enable(13),S.dithering&&r.enable(14),S.transmission&&r.enable(15),S.sheen&&r.enable(16),S.opaque&&r.enable(17),S.pointsUvs&&r.enable(18),S.decodeVideoTexture&&r.enable(19),S.decodeVideoTextureEmissive&&r.enable(20),S.alphaToCoverage&&r.enable(21),S.numLightProbeGrids>0&&r.enable(22),S.hasPositionAttribute&&r.enable(23),v.push(r.mask)}function m(v){let S=d[v.type],L;if(S){let N=ws[S];L=PM.clone(N.uniforms)}else L=v.uniforms;return L}function _(v,S){let L=f.get(S);return L!==void 0?++L.usedTimes:(L=new LD(e,S,v,s),c.push(L),f.set(S,L)),L}function y(v){if(--v.usedTimes===0){let S=c.indexOf(v);c[S]=c[c.length-1],c.pop(),f.delete(v.cacheKey),v.destroy()}}function E(v){o.remove(v)}function A(){o.dispose()}return{getParameters:x,getProgramCacheKey:b,getUniforms:m,acquireProgram:_,releaseProgram:y,releaseShaderCache:E,programs:c,dispose:A}}function PD(){let e=new WeakMap;function t(r){return e.has(r)}function n(r){let o=e.get(r);return o===void 0&&(o={},e.set(r,o)),o}function i(r){e.delete(r)}function s(r,o,l){e.get(r)[o]=l}function a(){e=new WeakMap}return{has:t,get:n,remove:i,update:s,dispose:a}}function FD(e,t){return e.groupOrder!==t.groupOrder?e.groupOrder-t.groupOrder:e.renderOrder!==t.renderOrder?e.renderOrder-t.renderOrder:e.material.id!==t.material.id?e.material.id-t.material.id:e.materialVariant!==t.materialVariant?e.materialVariant-t.materialVariant:e.z!==t.z?e.z-t.z:e.id-t.id}function nw(e,t){return e.groupOrder!==t.groupOrder?e.groupOrder-t.groupOrder:e.renderOrder!==t.renderOrder?e.renderOrder-t.renderOrder:e.z!==t.z?t.z-e.z:e.id-t.id}function iw(){let e=[],t=0,n=[],i=[],s=[];function a(){t=0,n.length=0,i.length=0,s.length=0}function r(d){let h=0;return d.isInstancedMesh&&(h+=2),d.isSkinnedMesh&&(h+=1),h}function o(d,h,x,b,g,u){let m=e[t];return m===void 0?(m={id:d.id,object:d,geometry:h,material:x,materialVariant:r(d),groupOrder:b,renderOrder:d.renderOrder,z:g,group:u},e[t]=m):(m.id=d.id,m.object=d,m.geometry=h,m.material=x,m.materialVariant=r(d),m.groupOrder=b,m.renderOrder=d.renderOrder,m.z=g,m.group=u),t++,m}function l(d,h,x,b,g,u,m){m.reversedDepth===!0&&(g=-g);let _=o(d,h,x,b,g,u);x.transmission>0?i.push(_):x.transparent===!0?s.push(_):n.push(_)}function c(d,h,x,b,g,u){let m=o(d,h,x,b,g,u);x.transmission>0?i.unshift(m):x.transparent===!0?s.unshift(m):n.unshift(m)}function f(d,h){n.length>1&&n.sort(d||FD),i.length>1&&i.sort(h||nw),s.length>1&&s.sort(h||nw)}function p(){for(let d=t,h=e.length;d<h;d++){let x=e[d];if(x.id===null)break;x.id=null,x.object=null,x.geometry=null,x.material=null,x.group=null}}return{opaque:n,transmissive:i,transparent:s,init:a,push:l,unshift:c,finish:p,sort:f}}function BD(){let e=new WeakMap;function t(i,s){let a=e.get(i),r;return a===void 0?(r=new iw,e.set(i,[r])):s>=a.length?(r=new iw,a.push(r)):r=a[s],r}function n(){e=new WeakMap}return{get:t,dispose:n}}function zD(){let e={};return{get:function(t){if(e[t.id]!==void 0)return e[t.id];let n;switch(t.type){case"SunLight":case"DirectionalLight":n={direction:new Y,color:new Qt};break;case"SpotLight":n={position:new Y,direction:new Y,color:new Qt,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":n={position:new Y,color:new Qt,distance:0,decay:0};break;case"HemisphereLight":n={direction:new Y,skyColor:new Qt,groundColor:new Qt};break;case"RectAreaLight":n={color:new Qt,position:new Y,halfWidth:new Y,halfHeight:new Y};break}return e[t.id]=n,n}}}function HD(){let e={};return{get:function(t){if(e[t.id]!==void 0)return e[t.id];let n;switch(t.type){case"SunLight":case"DirectionalLight":n={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Jt};break;case"SpotLight":n={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Jt};break;case"PointLight":n={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Jt,shadowCameraNear:1,shadowCameraFar:1e3};break}return e[t.id]=n,n}}}function kD(e,t){return(t.castShadow?2:0)-(e.castShadow?2:0)+(t.map?1:0)-(e.map?1:0)}function VD(e){let t=new zD,n=HD(),i={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let c=0;c<9;c++)i.probe.push(new Y);let s=new Y,a=new Ie,r=new Ie;function o(c){let f=0,p=0,d=0;for(let P=0;P<9;P++)i.probe[P].set(0,0,0);let h=0,x=0,b=0,g=0,u=0,m=0,_=0,y=0,E=0,A=0,v=0,S=0,L=0,N=0;c.sort(kD);for(let P=0,q=c.length;P<q;P++){let R=c[P],G=R.color,B=R.intensity,F=R.distance,at=null;if(R.shadow&&R.shadow.map&&(R.shadow.map.texture.format===Ja?at=R.shadow.map.texture:at=R.shadow.map.depthTexture||R.shadow.map.texture),R.isAmbientLight)f+=G.r*B,p+=G.g*B,d+=G.b*B;else if(R.isLightProbe){for(let z=0;z<9;z++)i.probe[z].addScaledVector(R.sh.coefficients[z],B);N++}else if(R.isSunLight){let z=t.get(R);if(z.color.copy(R.color).multiplyScalar(R.intensity),R.castShadow){let nt=R.shadow,lt=n.get(R);lt.shadowIntensity=nt.intensity,lt.shadowBias=nt.bias,lt.shadowNormalBias=nt.normalBias,lt.shadowRadius=nt.radius,lt.shadowMapSize.copy(nt.mapSize).multiply(nt.getFrameExtents()),i.sunShadow[x]=lt,i.sunShadowMap[x]=at;let bt=nt.getViewportCount();for(let It=0;It<bt;It++)i.sunShadowMatrix[b+It]=nt.getMatrix(It),i.sunShadowCascade[b+It]=nt._cascadeData[It];b+=bt,x++}i.sun[h]=z,h++}else if(R.isDirectionalLight){let z=t.get(R);if(z.color.copy(R.color).multiplyScalar(R.intensity),R.castShadow){let nt=R.shadow,lt=n.get(R);lt.shadowIntensity=nt.intensity,lt.shadowBias=nt.bias,lt.shadowNormalBias=nt.normalBias,lt.shadowRadius=nt.radius,lt.shadowMapSize=nt.mapSize,i.directionalShadow[g]=lt,i.directionalShadowMap[g]=at,i.directionalShadowMatrix[g]=R.shadow.matrix,E++}i.directional[g]=z,g++}else if(R.isSpotLight){let z=t.get(R);z.position.setFromMatrixPosition(R.matrixWorld),z.color.copy(G).multiplyScalar(B),z.distance=F,z.coneCos=Math.cos(R.angle),z.penumbraCos=Math.cos(R.angle*(1-R.penumbra)),z.decay=R.decay,i.spot[m]=z;let nt=R.shadow;if(R.map&&(i.spotLightMap[S]=R.map,S++,nt.updateMatrices(R),R.castShadow&&L++),i.spotLightMatrix[m]=nt.matrix,R.castShadow){let lt=n.get(R);lt.shadowIntensity=nt.intensity,lt.shadowBias=nt.bias,lt.shadowNormalBias=nt.normalBias,lt.shadowRadius=nt.radius,lt.shadowMapSize=nt.mapSize,i.spotShadow[m]=lt,i.spotShadowMap[m]=at,v++}m++}else if(R.isRectAreaLight){let z=t.get(R);z.color.copy(G).multiplyScalar(B),z.halfWidth.set(R.width*.5,0,0),z.halfHeight.set(0,R.height*.5,0),i.rectArea[_]=z,_++}else if(R.isPointLight){let z=t.get(R);if(z.color.copy(R.color).multiplyScalar(R.intensity),z.distance=R.distance,z.decay=R.decay,R.castShadow){let nt=R.shadow,lt=n.get(R);lt.shadowIntensity=nt.intensity,lt.shadowBias=nt.bias,lt.shadowNormalBias=nt.normalBias,lt.shadowRadius=nt.radius,lt.shadowMapSize=nt.mapSize,lt.shadowCameraNear=nt.camera.near,lt.shadowCameraFar=nt.camera.far,i.pointShadow[u]=lt,i.pointShadowMap[u]=at,i.pointShadowMatrix[u]=R.shadow.matrix,A++}i.point[u]=z,u++}else if(R.isHemisphereLight){let z=t.get(R);z.skyColor.copy(R.color).multiplyScalar(B),z.groundColor.copy(R.groundColor).multiplyScalar(B),i.hemi[y]=z,y++}}_>0&&(e.has("OES_texture_float_linear")===!0?(i.rectAreaLTC1=xt.LTC_FLOAT_1,i.rectAreaLTC2=xt.LTC_FLOAT_2):(i.rectAreaLTC1=xt.LTC_HALF_1,i.rectAreaLTC2=xt.LTC_HALF_2)),i.ambient[0]=f,i.ambient[1]=p,i.ambient[2]=d;let O=i.hash;(O.sunLength!==h||O.directionalLength!==g||O.pointLength!==u||O.spotLength!==m||O.rectAreaLength!==_||O.hemiLength!==y||O.numSunShadows!==x||O.numDirectionalShadows!==E||O.numPointShadows!==A||O.numSpotShadows!==v||O.numSpotMaps!==S||O.numLightProbes!==N)&&(i.sun.length=h,i.directional.length=g,i.spot.length=m,i.rectArea.length=_,i.point.length=u,i.hemi.length=y,i.sunShadow.length=x,i.sunShadowMap.length=x,i.sunShadowMatrix.length=b,i.sunShadowCascade.length=b,i.directionalShadow.length=E,i.directionalShadowMap.length=E,i.directionalShadowMatrix.length=E,i.pointShadow.length=A,i.pointShadowMap.length=A,i.pointShadowMatrix.length=A,i.spotShadow.length=v,i.spotShadowMap.length=v,i.spotLightMatrix.length=v+S-L,i.spotLightMap.length=S,i.numSpotLightShadowsWithMaps=L,i.numLightProbes=N,O.sunLength=h,O.directionalLength=g,O.pointLength=u,O.spotLength=m,O.rectAreaLength=_,O.hemiLength=y,O.numSunShadows=x,O.numDirectionalShadows=E,O.numPointShadows=A,O.numSpotShadows=v,O.numSpotMaps=S,O.numLightProbes=N,i.version=GD++)}function l(c,f){let p=0,d=0,h=0,x=0,b=0,g=0,u=f.matrixWorldInverse;for(let m=0,_=c.length;m<_;m++){let y=c[m];if(y.isSunLight){let E=i.sun[p];E.direction.setFromMatrixPosition(y.matrixWorld),E.direction.transformDirection(u),p++}else if(y.isDirectionalLight){let E=i.directional[d];E.direction.setFromMatrixPosition(y.matrixWorld),s.setFromMatrixPosition(y.target.matrixWorld),E.direction.sub(s),E.direction.transformDirection(u),d++}else if(y.isSpotLight){let E=i.spot[x];E.position.setFromMatrixPosition(y.matrixWorld),E.position.applyMatrix4(u),E.direction.setFromMatrixPosition(y.matrixWorld),s.setFromMatrixPosition(y.target.matrixWorld),E.direction.sub(s),E.direction.transformDirection(u),x++}else if(y.isRectAreaLight){let E=i.rectArea[b];E.position.setFromMatrixPosition(y.matrixWorld),E.position.applyMatrix4(u),r.identity(),a.copy(y.matrixWorld),a.premultiply(u),r.extractRotation(a),E.halfWidth.set(y.width*.5,0,0),E.halfHeight.set(0,y.height*.5,0),E.halfWidth.applyMatrix4(r),E.halfHeight.applyMatrix4(r),b++}else if(y.isPointLight){let E=i.point[h];E.position.setFromMatrixPosition(y.matrixWorld),E.position.applyMatrix4(u),h++}else if(y.isHemisphereLight){let E=i.hemi[g];E.direction.setFromMatrixPosition(y.matrixWorld),E.direction.transformDirection(u),g++}}}return{setup:o,setupView:l,state:i}}function sw(e){let t=new VD(e),n=[],i=[],s=[];function a(p){f.camera=p,n.length=0,i.length=0,s.length=0}function r(p){p.isLightProbeGrid?s.push(p):n.push(p)}function o(p){i.push(p)}function l(){t.setup(n),s.sort((p,d)=>p.priority-d.priority||p.id-d.id)}function c(p){t.setupView(n,p)}let f={lightsArray:n,shadowsArray:i,lightProbeGridArray:s,camera:null,lights:t,transmissionRenderTarget:{},textureUnits:0};return{init:a,state:f,setupLights:l,setupLightsView:c,pushLight:r,pushShadow:o}}function XD(e){let t=new WeakMap;function n(s,a=0){let r=t.get(s),o;return r===void 0?(o=new sw(e),t.set(s,[o])):a>=r.length?(o=new sw(e),r.push(o)):o=r[a],o}function i(){t=new WeakMap}return{get:n,dispose:i}}function KD(e,t,n){let i=new Xa,s=new Jt,a=new Jt,r=new ze,o=new Gf,l=new kf,c={},f=n.maxTextureSize,p={[Ka]:qn,[qn]:Ka,[bs]:bs},d=new ys({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new Jt},radius:{value:4}},vertexShader:WD,fragmentShader:qD}),h=d.clone();h.defines.HORIZONTAL_PASS=1;let x=new yi;x.setAttribute("position",new vs(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let b=new me(x,d),g=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=tu;let u=this.type;this.render=function(A,v,S){if(g.enabled===!1||g.autoUpdate===!1&&g.needsUpdate===!1||A.length===0)return;this.type===nh&&(Ft("WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead."),this.type=tu);let L=e.getRenderTarget(),N=e.getActiveCubeFace(),O=e.getActiveMipmapLevel(),P=e.state;P.setBlending(Ur),P.buffers.depth.getReversed()===!0?P.buffers.color.setClear(0,0,0,0):P.buffers.color.setClear(1,1,1,1),P.buffers.depth.setTest(!0),P.setScissorTest(!1);let q=u!==this.type;q&&v.traverse(function(R){R.material&&(Array.isArray(R.material)?R.material.forEach(G=>G.needsUpdate=!0):R.material.needsUpdate=!0)});for(let R=0,G=A.length;R<G;R++){let B=A[R],F=B.shadow;if(F===void 0){Ft("WebGLShadowMap:",B,"has no shadow.");continue}if(F.autoUpdate===!1&&F.needsUpdate===!1)continue;s.copy(F.mapSize);let at=F.getFrameExtents();s.multiply(at),a.copy(F.mapSize),(s.x>f||s.y>f)&&(s.x>f&&(a.x=Math.floor(f/at.x),s.x=a.x*at.x,F.mapSize.x=a.x),s.y>f&&(a.y=Math.floor(f/at.y),s.y=a.y*at.y,F.mapSize.y=a.y));let z=e.state.buffers.depth.getReversed();if(F.camera._reversedDepth=z,F.map===null||q===!0){if(F.map!==null&&(F.map.depthTexture!==null&&(F.map.depthTexture.dispose(),F.map.depthTexture=null),F.map.dispose()),this.type===pl){if(B.isPointLight){Ft("WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.");continue}F.map=new _i(s.x,s.y,{format:Ja,type:Qi,minFilter:Xn,magFilter:Xn,generateMipmaps:!1}),F.map.texture.name=B.name+".shadowMap",F.map.depthTexture=new $s(s.x,s.y,Ji),F.map.depthTexture.name=B.name+".shadowMapDepth",F.map.depthTexture.format=Qs,F.map.depthTexture.compareFunction=null,F.map.depthTexture.minFilter=mn,F.map.depthTexture.magFilter=mn}else B.isPointLight?(F.map=new du(s.x),F.map.depthTexture=new Xc(s.x,Ki)):(F.map=new _i(s.x,s.y),F.map.depthTexture=new $s(s.x,s.y,Ki)),F.map.depthTexture.name=B.name+".shadowMap",F.map.depthTexture.format=Qs,this.type===tu?(F.map.depthTexture.compareFunction=z?nv:ev,F.map.depthTexture.minFilter=Xn,F.map.depthTexture.magFilter=Xn):(F.map.depthTexture.compareFunction=null,F.map.depthTexture.minFilter=mn,F.map.depthTexture.magFilter=mn);F.camera.updateProjectionMatrix()}F.map.isWebGLCubeRenderTarget!==!0&&(F.map.width!==s.x||F.map.height!==s.y)&&F.map.setSize(s.x,s.y);let nt=F.map.isWebGLCubeRenderTarget?6:F.getViewportCount();B.isPointLight!==!0&&F.updateMatrices(B,S);let lt=(F.camera.layers.mask&4294967294)!==0?F.camera.layers:S.layers;for(let bt=0;bt<nt;bt++){let It=F.getCamera(bt);if(B.isPointLight){let tt=F.camera,gt=F.matrix,yt=B.distance||tt.far;yt!==tt.far&&(tt.far=yt,tt.updateProjectionMatrix()),cu.setFromMatrixPosition(B.matrixWorld),tt.position.copy(cu),yv.copy(tt.position),yv.add(YD[bt]),tt.up.copy(ZD[bt]),tt.lookAt(yv),tt.updateMatrixWorld(),gt.makeTranslation(-cu.x,-cu.y,-cu.z),aw.multiplyMatrices(tt.projectionMatrix,tt.matrixWorldInverse),F._frustum.setFromProjectionMatrix(aw,tt.coordinateSystem,tt.reversedDepth)}if(F.map.isWebGLCubeRenderTarget)e.setRenderTarget(F.map,bt),e.clear();else{bt===0&&(e.setRenderTarget(F.map),e.clear());let tt=F.getViewport(bt);r.set(a.x*tt.x,a.y*tt.y,a.x*tt.z,a.y*tt.w),P.viewport(r)}i=F.getFrustum(bt),y(v,S,It,B,lt,this.type)}F.isPointLightShadow!==!0&&this.type===pl&&m(F,S),F.needsUpdate=!1}u=this.type,g.needsUpdate=!1,e.setRenderTarget(L,N,O)};function m(A,v){let S=t.update(b);d.defines.VSM_SAMPLES!==A.blurSamples&&(d.defines.VSM_SAMPLES=A.blurSamples,h.defines.VSM_SAMPLES=A.blurSamples,d.needsUpdate=!0,h.needsUpdate=!0),A.mapPass===null?A.mapPass=new _i(s.x,s.y,{format:Ja,type:Qi}):(A.mapPass.width!==A.map.width||A.mapPass.height!==A.map.height)&&A.mapPass.setSize(A.map.width,A.map.height),d.uniforms.shadow_pass.value=A.map.depthTexture,d.uniforms.resolution.value.set(A.map.width,A.map.height),d.uniforms.radius.value=A.radius,e.setRenderTarget(A.mapPass),e.clear(),e.renderBufferDirect(v,null,S,d,b,null),h.uniforms.shadow_pass.value=A.mapPass.texture,h.uniforms.resolution.value.set(A.map.width,A.map.height),h.uniforms.radius.value=A.radius,e.setRenderTarget(A.map),e.clear(),e.renderBufferDirect(v,null,S,h,b,null)}function _(A,v,S,L){let N=null,O=S.isPointLight===!0?A.customDistanceMaterial:A.customDepthMaterial;if(O!==void 0)N=O;else if(N=S.isPointLight===!0?l:o,e.localClippingEnabled&&v.clipShadows===!0&&Array.isArray(v.clippingPlanes)&&v.clippingPlanes.length!==0||v.displacementMap&&v.displacementScale!==0||v.alphaMap&&v.alphaTest>0||v.map&&v.alphaTest>0||v.alphaToCoverage===!0){let P=N.uuid,q=v.uuid,R=c[P];R===void 0&&(R={},c[P]=R);let G=R[q];G===void 0&&(G=N.clone(),R[q]=G,v.addEventListener("dispose",E)),N=G}if(N.visible=v.visible,N.wireframe=v.wireframe,L===pl?N.side=v.shadowSide!==null?v.shadowSide:v.side:N.side=v.shadowSide!==null?v.shadowSide:p[v.side],N.alphaMap=v.alphaMap,N.alphaTest=v.alphaToCoverage===!0?.5:v.alphaTest,N.map=v.map,N.clipShadows=v.clipShadows,N.clippingPlanes=v.clippingPlanes,N.clipIntersection=v.clipIntersection,N.displacementMap=v.displacementMap,N.displacementScale=v.displacementScale,N.displacementBias=v.displacementBias,N.wireframeLinewidth=v.wireframeLinewidth,N.linewidth=v.linewidth,S.isPointLight===!0&&N.isMeshDistanceMaterial===!0){let P=e.properties.get(N);P.light=S}return N}function y(A,v,S,L,N,O){if(A.visible===!1)return;if(A.layers.test(N)&&(A.isMesh||A.isLine||A.isPoints)&&(A.castShadow||A.receiveShadow&&O===pl)&&(!A.frustumCulled||A.intersectsFrustum(i))){A.modelViewMatrix.multiplyMatrices(S.matrixWorldInverse,A.matrixWorld);let R=t.update(A),G=A.material;if(Array.isArray(G)){let B=R.groups;for(let F=0,at=B.length;F<at;F++){let z=B[F],nt=G[z.materialIndex];if(nt&&nt.visible){let lt=_(A,nt,L,O);A.onBeforeShadow(e,A,v,S,R,lt,z),e.renderBufferDirect(S,null,R,lt,A,z),A.onAfterShadow(e,A,v,S,R,lt,z)}}}else if(G.visible){let B=_(A,G,L,O);A.onBeforeShadow(e,A,v,S,R,B,null),e.renderBufferDirect(S,null,R,B,A,null),A.onAfterShadow(e,A,v,S,R,B,null)}}let q=A.children;for(let R=0,G=q.length;R<G;R++)y(q[R],v,S,L,N,O)}function E(A){A.target.removeEventListener("dispose",E);for(let S in c){let L=c[S],N=A.target.uuid;N in L&&(L[N].dispose(),delete L[N])}}}function JD(e,t){function n(){let U=!1,$=new ze,Q=null,ht=new ze(0,0,0,0);return{setMask:function(ut){Q!==ut&&!U&&(e.colorMask(ut,ut,ut,ut),Q=ut)},setLocked:function(ut){U=ut},setClear:function(ut,dt,St,Vt,ct){ct===!0&&(ut*=Vt,dt*=Vt,St*=Vt),$.set(ut,dt,St,Vt),ht.equals($)===!1&&(e.clearColor(ut,dt,St,Vt),ht.copy($))},reset:function(){U=!1,Q=null,ht.set(-1,0,0,0)}}}function i(){let U=!1,$=!1,Q=null,ht=null,ut=null;return{setReversed:function(dt){if($!==dt){let St=t.get("EXT_clip_control");dt?St.clipControlEXT(St.LOWER_LEFT_EXT,St.ZERO_TO_ONE_EXT):St.clipControlEXT(St.LOWER_LEFT_EXT,St.NEGATIVE_ONE_TO_ONE_EXT),$=dt;let Vt=ut;ut=null,this.setClear(Vt)}},getReversed:function(){return $},setTest:function(dt){dt?ft(e.DEPTH_TEST):Ut(e.DEPTH_TEST)},setMask:function(dt){Q!==dt&&!U&&(e.depthMask(dt),Q=dt)},setFunc:function(dt){if($&&(dt=LM[dt]),ht!==dt){switch(dt){case Tf:e.depthFunc(e.NEVER);break;case Af:e.depthFunc(e.ALWAYS);break;case Cf:e.depthFunc(e.LESS);break;case nl:e.depthFunc(e.LEQUAL);break;case Nf:e.depthFunc(e.EQUAL);break;case Rf:e.depthFunc(e.GEQUAL);break;case Df:e.depthFunc(e.GREATER);break;case Lf:e.depthFunc(e.NOTEQUAL);break;default:e.depthFunc(e.LEQUAL)}ht=dt}},setLocked:function(dt){U=dt},setClear:function(dt){ut!==dt&&(ut=dt,$&&(dt=1-dt),e.clearDepth(dt))},reset:function(){U=!1,Q=null,ht=null,ut=null,$=!1}}}function s(){let U=!1,$=null,Q=null,ht=null,ut=null,dt=null,St=null,Vt=null,ct=null;return{setTest:function(At){U||(At?ft(e.STENCIL_TEST):Ut(e.STENCIL_TEST))},setMask:function(At){$!==At&&!U&&(e.stencilMask(At),$=At)},setFunc:function(At,Bt,vt){(Q!==At||ht!==Bt||ut!==vt)&&(e.stencilFunc(At,Bt,vt),Q=At,ht=Bt,ut=vt)},setOp:function(At,Bt,vt){(dt!==At||St!==Bt||Vt!==vt)&&(e.stencilOp(At,Bt,vt),dt=At,St=Bt,Vt=vt)},setLocked:function(At){U=At},setClear:function(At){ct!==At&&(e.clearStencil(At),ct=At)},reset:function(){U=!1,$=null,Q=null,ht=null,ut=null,dt=null,St=null,Vt=null,ct=null}}}let a=new n,r=new i,o=new s,l={},c=new WeakMap,f={},p={},d={},h=new WeakMap,x=[],b=null,g=!1,u=null,m=null,_=null,y=null,E=null,A=null,v=null,S=new Qt(0,0,0),L=0,N=!1,O=null,P=null,q=null,R=null,G=null,B=e.getParameter(e.MAX_COMBINED_TEXTURE_IMAGE_UNITS),F=!1,at=0,z=e.getParameter(e.VERSION);z.indexOf("WebGL")!==-1?(at=parseFloat(/^WebGL (\d)/.exec(z)[1]),F=at>=1):z.indexOf("OpenGL ES")!==-1&&(at=parseFloat(/^OpenGL ES (\d)/.exec(z)[1]),F=at>=2);let nt=null,lt={},bt=e.getParameter(e.SCISSOR_BOX),It=e.getParameter(e.VIEWPORT),tt=new ze().fromArray(bt),gt=new ze().fromArray(It);function yt(U,$,Q,ht){let ut=new Uint8Array(4),dt=e.createTexture();e.bindTexture(U,dt),e.texParameteri(U,e.TEXTURE_MIN_FILTER,e.NEAREST),e.texParameteri(U,e.TEXTURE_MAG_FILTER,e.NEAREST);for(let St=0;St<Q;St++)U===e.TEXTURE_3D||U===e.TEXTURE_2D_ARRAY?e.texImage3D($,0,e.RGBA,1,1,ht,0,e.RGBA,e.UNSIGNED_BYTE,ut):e.texImage2D($+St,0,e.RGBA,1,1,0,e.RGBA,e.UNSIGNED_BYTE,ut);return dt}let Nt={};Nt[e.TEXTURE_2D]=yt(e.TEXTURE_2D,e.TEXTURE_2D,1),Nt[e.TEXTURE_CUBE_MAP]=yt(e.TEXTURE_CUBE_MAP,e.TEXTURE_CUBE_MAP_POSITIVE_X,6),Nt[e.TEXTURE_2D_ARRAY]=yt(e.TEXTURE_2D_ARRAY,e.TEXTURE_2D_ARRAY,1,1),Nt[e.TEXTURE_3D]=yt(e.TEXTURE_3D,e.TEXTURE_3D,1,1),a.setClear(0,0,0,1),r.setClear(1),o.setClear(0),ft(e.DEPTH_TEST),r.setFunc(nl),en(!1),be(U0),ft(e.CULL_FACE),Pe(Ur);function ft(U){f[U]!==!0&&(e.enable(U),f[U]=!0)}function Ut(U){f[U]!==!1&&(e.disable(U),f[U]=!1)}function Me(U,$){return d[U]!==$?(e.bindFramebuffer(U,$),d[U]=$,U===e.DRAW_FRAMEBUFFER&&(d[e.FRAMEBUFFER]=$),U===e.FRAMEBUFFER&&(d[e.DRAW_FRAMEBUFFER]=$),!0):!1}function Lt(U,$){let Q=x,ht=!1;if(U){Q=h.get($),Q===void 0&&(Q=[],h.set($,Q));let ut=U.textures;if(Q.length!==ut.length||Q[0]!==e.COLOR_ATTACHMENT0){for(let dt=0,St=ut.length;dt<St;dt++)Q[dt]=e.COLOR_ATTACHMENT0+dt;Q.length=ut.length,ht=!0}}else Q[0]!==e.BACK&&(Q[0]=e.BACK,ht=!0);ht&&e.drawBuffers(Q)}function te(U){return b!==U?(e.useProgram(U),b=U,!0):!1}let ee={[Ir]:e.FUNC_ADD,[tM]:e.FUNC_SUBTRACT,[eM]:e.FUNC_REVERSE_SUBTRACT};ee[nM]=e.MIN,ee[iM]=e.MAX;let Wt={[sM]:e.ZERO,[aM]:e.ONE,[rM]:e.SRC_COLOR,[B0]:e.SRC_ALPHA,[fM]:e.SRC_ALPHA_SATURATE,[uM]:e.DST_COLOR,[lM]:e.DST_ALPHA,[oM]:e.ONE_MINUS_SRC_COLOR,[z0]:e.ONE_MINUS_SRC_ALPHA,[dM]:e.ONE_MINUS_DST_COLOR,[cM]:e.ONE_MINUS_DST_ALPHA,[hM]:e.CONSTANT_COLOR,[pM]:e.ONE_MINUS_CONSTANT_COLOR,[mM]:e.CONSTANT_ALPHA,[gM]:e.ONE_MINUS_CONSTANT_ALPHA};function Pe(U,$,Q,ht,ut,dt,St,Vt,ct,At){if(U===Ur){g===!0&&(Ut(e.BLEND),g=!1);return}if(g===!1&&(ft(e.BLEND),g=!0),U!==$1){if(U!==u||At!==N){if((m!==Ir||E!==Ir)&&(e.blendEquation(e.FUNC_ADD),m=Ir,E=Ir),At)switch(U){case ml:e.blendFuncSeparate(e.ONE,e.ONE_MINUS_SRC_ALPHA,e.ONE,e.ONE_MINUS_SRC_ALPHA);break;case I0:e.blendFunc(e.ONE,e.ONE);break;case P0:e.blendFuncSeparate(e.ZERO,e.ONE_MINUS_SRC_COLOR,e.ZERO,e.ONE);break;case F0:e.blendFuncSeparate(e.DST_COLOR,e.ONE_MINUS_SRC_ALPHA,e.ZERO,e.ONE);break;default:Ht("WebGLState: Invalid blending: ",U);break}else switch(U){case ml:e.blendFuncSeparate(e.SRC_ALPHA,e.ONE_MINUS_SRC_ALPHA,e.ONE,e.ONE_MINUS_SRC_ALPHA);break;case I0:e.blendFuncSeparate(e.SRC_ALPHA,e.ONE,e.ONE,e.ONE);break;case P0:Ht("WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case F0:Ht("WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:Ht("WebGLState: Invalid blending: ",U);break}_=null,y=null,A=null,v=null,S.set(0,0,0),L=0,u=U,N=At}return}ut=ut||$,dt=dt||Q,St=St||ht,($!==m||ut!==E)&&(e.blendEquationSeparate(ee[$],ee[ut]),m=$,E=ut),(Q!==_||ht!==y||dt!==A||St!==v)&&(e.blendFuncSeparate(Wt[Q],Wt[ht],Wt[dt],Wt[St]),_=Q,y=ht,A=dt,v=St),(Vt.equals(S)===!1||ct!==L)&&(e.blendColor(Vt.r,Vt.g,Vt.b,ct),S.copy(Vt),L=ct),u=U,N=!1}function we(U,$){U.side===bs?Ut(e.CULL_FACE):ft(e.CULL_FACE);let Q=U.side===qn;$&&(Q=!Q),en(Q),U.blending===ml&&U.transparent===!1?Pe(Ur):Pe(U.blending,U.blendEquation,U.blendSrc,U.blendDst,U.blendEquationAlpha,U.blendSrcAlpha,U.blendDstAlpha,U.blendColor,U.blendAlpha,U.premultipliedAlpha),r.setFunc(U.depthFunc),r.setTest(U.depthTest),r.setMask(U.depthWrite),a.setMask(U.colorWrite);let ht=U.stencilWrite;o.setTest(ht),ht&&(o.setMask(U.stencilWriteMask),o.setFunc(U.stencilFunc,U.stencilRef,U.stencilFuncMask),o.setOp(U.stencilFail,U.stencilZFail,U.stencilZPass)),He(U.polygonOffset,U.polygonOffsetFactor,U.polygonOffsetUnits),U.alphaToCoverage===!0?ft(e.SAMPLE_ALPHA_TO_COVERAGE):Ut(e.SAMPLE_ALPHA_TO_COVERAGE)}function en(U){O!==U&&(U?e.frontFace(e.CW):e.frontFace(e.CCW),O=U)}function be(U){U!==Q1?(ft(e.CULL_FACE),U!==P&&(U===U0?e.cullFace(e.BACK):U===j1?e.cullFace(e.FRONT):e.cullFace(e.FRONT_AND_BACK))):Ut(e.CULL_FACE),P=U}function Pn(U){U!==q&&(F&&e.lineWidth(U),q=U)}function He(U,$,Q){U?(ft(e.POLYGON_OFFSET_FILL),(R!==$||G!==Q)&&(R=$,G=Q,r.getReversed()&&($=-$,Q=-Q),e.polygonOffset($,Q))):Ut(e.POLYGON_OFFSET_FILL)}function We(U){U?ft(e.SCISSOR_TEST):Ut(e.SCISSOR_TEST)}function gn(U){U===void 0&&(U=e.TEXTURE0+B-1),nt!==U&&(e.activeTexture(U),nt=U)}function ln(U,$,Q){Q===void 0&&(nt===null?Q=e.TEXTURE0+B-1:Q=nt);let ht=lt[Q];ht===void 0&&(ht={type:void 0,texture:void 0},lt[Q]=ht),(ht.type!==U||ht.texture!==$)&&(nt!==Q&&(e.activeTexture(Q),nt=Q),e.bindTexture(U,$||Nt[U]),ht.type=U,ht.texture=$)}function D(){let U=lt[nt];U!==void 0&&U.type!==void 0&&(e.bindTexture(U.type,null),U.type=void 0,U.texture=void 0)}function ne(){try{e.compressedTexImage2D(...arguments)}catch(U){Ht("WebGLState:",U)}}function Ot(){try{e.compressedTexImage3D(...arguments)}catch(U){Ht("WebGLState:",U)}}function qt(){try{e.texSubImage2D(...arguments)}catch(U){Ht("WebGLState:",U)}}function j(){try{e.texSubImage3D(...arguments)}catch(U){Ht("WebGLState:",U)}}function le(){try{e.compressedTexSubImage2D(...arguments)}catch(U){Ht("WebGLState:",U)}}function Tt(){try{e.compressedTexSubImage3D(...arguments)}catch(U){Ht("WebGLState:",U)}}function Pt(){try{e.texStorage2D(...arguments)}catch(U){Ht("WebGLState:",U)}}function C(){try{e.texStorage3D(...arguments)}catch(U){Ht("WebGLState:",U)}}function M(){try{e.texImage2D(...arguments)}catch(U){Ht("WebGLState:",U)}}function H(){try{e.texImage3D(...arguments)}catch(U){Ht("WebGLState:",U)}}function rt(U){return p[U]!==void 0?p[U]:e.getParameter(U)}function et(U,$){p[U]!==$&&(e.pixelStorei(U,$),p[U]=$)}function Z(U){tt.equals(U)===!1&&(e.scissor(U.x,U.y,U.z,U.w),tt.copy(U))}function st(U){gt.equals(U)===!1&&(e.viewport(U.x,U.y,U.z,U.w),gt.copy(U))}function k(U,$){let Q=c.get($);Q===void 0&&(Q=new WeakMap,c.set($,Q));let ht=Q.get(U);ht===void 0&&(ht=e.getUniformBlockIndex($,U.name),e.uniformBlockBinding($,ht,ht),Q.set(U,ht))}function J(U,$,Q){let ut=c.get($).get(U);l[ut]!==Q&&(e.bindBufferBase(e.UNIFORM_BUFFER,ut,Q),l[ut]=Q)}function ot(){e.disable(e.BLEND),e.disable(e.CULL_FACE),e.disable(e.DEPTH_TEST),e.disable(e.POLYGON_OFFSET_FILL),e.disable(e.SCISSOR_TEST),e.disable(e.STENCIL_TEST),e.disable(e.SAMPLE_ALPHA_TO_COVERAGE),e.blendEquation(e.FUNC_ADD),e.blendFunc(e.ONE,e.ZERO),e.blendFuncSeparate(e.ONE,e.ZERO,e.ONE,e.ZERO),e.blendColor(0,0,0,0),e.colorMask(!0,!0,!0,!0),e.clearColor(0,0,0,0),e.depthMask(!0),e.depthFunc(e.LESS),r.setReversed(!1),e.clearDepth(1),e.stencilMask(4294967295),e.stencilFunc(e.ALWAYS,0,4294967295),e.stencilOp(e.KEEP,e.KEEP,e.KEEP),e.clearStencil(0),e.cullFace(e.BACK),e.frontFace(e.CCW),e.polygonOffset(0,0),e.activeTexture(e.TEXTURE0),e.bindFramebuffer(e.FRAMEBUFFER,null),e.bindFramebuffer(e.DRAW_FRAMEBUFFER,null),e.bindFramebuffer(e.READ_FRAMEBUFFER,null),e.useProgram(null),e.lineWidth(1),e.scissor(0,0,e.canvas.width,e.canvas.height),e.viewport(0,0,e.canvas.width,e.canvas.height),e.pixelStorei(e.PACK_ALIGNMENT,4),e.pixelStorei(e.UNPACK_ALIGNMENT,4),e.pixelStorei(e.UNPACK_FLIP_Y_WEBGL,!1),e.pixelStorei(e.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),e.pixelStorei(e.UNPACK_COLORSPACE_CONVERSION_WEBGL,e.BROWSER_DEFAULT_WEBGL),e.pixelStorei(e.PACK_ROW_LENGTH,0),e.pixelStorei(e.PACK_SKIP_PIXELS,0),e.pixelStorei(e.PACK_SKIP_ROWS,0),e.pixelStorei(e.UNPACK_ROW_LENGTH,0),e.pixelStorei(e.UNPACK_IMAGE_HEIGHT,0),e.pixelStorei(e.UNPACK_SKIP_PIXELS,0),e.pixelStorei(e.UNPACK_SKIP_ROWS,0),e.pixelStorei(e.UNPACK_SKIP_IMAGES,0),f={},p={},nt=null,lt={},d={},l={},h=new WeakMap,x=[],b=null,g=!1,u=null,m=null,_=null,y=null,E=null,A=null,v=null,S=new Qt(0,0,0),L=0,N=!1,O=null,P=null,q=null,R=null,G=null,tt.set(0,0,e.canvas.width,e.canvas.height),gt.set(0,0,e.canvas.width,e.canvas.height),a.reset(),r.reset(),o.reset()}return{buffers:{color:a,depth:r,stencil:o},enable:ft,disable:Ut,bindFramebuffer:Me,drawBuffers:Lt,useProgram:te,setBlending:Pe,setMaterial:we,setFlipSided:en,setCullFace:be,setLineWidth:Pn,setPolygonOffset:He,setScissorTest:We,activeTexture:gn,bindTexture:ln,unbindTexture:D,compressedTexImage2D:ne,compressedTexImage3D:Ot,texImage2D:M,texImage3D:H,pixelStorei:et,getParameter:rt,updateUBOMapping:k,uniformBlockBinding:J,texStorage2D:Pt,texStorage3D:C,texSubImage2D:qt,texSubImage3D:j,compressedTexSubImage2D:le,compressedTexSubImage3D:Tt,scissor:Z,viewport:st,reset:ot}}function QD(e,t,n,i,s,a,r){let o=t.has("WEBGL_multisampled_render_to_texture")?t.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator=="undefined"?!1:/OculusBrowser/g.test(navigator.userAgent),c=new Jt,f=new WeakMap,p=new Set,d,h=new WeakMap,x=new Set,b=new FinalizationRegistry(C=>x.delete(C)),g=!1;try{g=typeof OffscreenCanvas!="undefined"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function u(C,M){return g?new OffscreenCanvas(C,M):Fc("canvas")}function m(C,M,H){let rt=1,et=Pt(C);if((et.width>H||et.height>H)&&(rt=H/Math.max(et.width,et.height)),rt<1)if(typeof HTMLImageElement!="undefined"&&C instanceof HTMLImageElement||typeof HTMLCanvasElement!="undefined"&&C instanceof HTMLCanvasElement||typeof ImageBitmap!="undefined"&&C instanceof ImageBitmap||typeof VideoFrame!="undefined"&&C instanceof VideoFrame){let Z=Math.floor(rt*et.width),st=Math.floor(rt*et.height);d===void 0&&(d=u(Z,st));let k=M?u(Z,st):d;return k.width=Z,k.height=st,k.getContext("2d").drawImage(C,0,0,Z,st),Ft("WebGLRenderer: Texture has been resized from ("+et.width+"x"+et.height+") to ("+Z+"x"+st+")."),k}else return"data"in C&&Ft("WebGLRenderer: Image in DataTexture is too big ("+et.width+"x"+et.height+")."),C;return C}function _(C){return C.generateMipmaps}function y(C){e.generateMipmap(C)}function E(C){return C.isWebGLCubeRenderTarget?e.TEXTURE_CUBE_MAP:C.isWebGL3DRenderTarget?e.TEXTURE_3D:C.isWebGLArrayRenderTarget||C.isCompressedArrayTexture?e.TEXTURE_2D_ARRAY:e.TEXTURE_2D}function A(C,M,H,rt,et,Z=!1){if(C!==null){if(e[C]!==void 0)return e[C];Ft("WebGLRenderer: Attempt to use non-existing WebGL internal format '"+C+"'")}let st;rt&&(st=t.get("EXT_texture_norm16"),st||Ft("WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension"));let k=M;if(M===e.RED&&(H===e.FLOAT&&(k=e.R32F),H===e.HALF_FLOAT&&(k=e.R16F),H===e.UNSIGNED_BYTE&&(k=e.R8),H===e.UNSIGNED_SHORT&&st&&(k=st.R16_EXT),H===e.SHORT&&st&&(k=st.R16_SNORM_EXT)),M===e.RED_INTEGER&&(H===e.UNSIGNED_BYTE&&(k=e.R8UI),H===e.UNSIGNED_SHORT&&(k=e.R16UI),H===e.UNSIGNED_INT&&(k=e.R32UI),H===e.BYTE&&(k=e.R8I),H===e.SHORT&&(k=e.R16I),H===e.INT&&(k=e.R32I)),M===e.RG&&(H===e.FLOAT&&(k=e.RG32F),H===e.HALF_FLOAT&&(k=e.RG16F),H===e.UNSIGNED_BYTE&&(k=e.RG8),H===e.UNSIGNED_SHORT&&st&&(k=st.RG16_EXT),H===e.SHORT&&st&&(k=st.RG16_SNORM_EXT)),M===e.RG_INTEGER&&(H===e.UNSIGNED_BYTE&&(k=e.RG8UI),H===e.UNSIGNED_SHORT&&(k=e.RG16UI),H===e.UNSIGNED_INT&&(k=e.RG32UI),H===e.BYTE&&(k=e.RG8I),H===e.SHORT&&(k=e.RG16I),H===e.INT&&(k=e.RG32I)),M===e.RGB_INTEGER&&(H===e.UNSIGNED_BYTE&&(k=e.RGB8UI),H===e.UNSIGNED_SHORT&&(k=e.RGB16UI),H===e.UNSIGNED_INT&&(k=e.RGB32UI),H===e.BYTE&&(k=e.RGB8I),H===e.SHORT&&(k=e.RGB16I),H===e.INT&&(k=e.RGB32I)),M===e.RGBA_INTEGER&&(H===e.UNSIGNED_BYTE&&(k=e.RGBA8UI),H===e.UNSIGNED_SHORT&&(k=e.RGBA16UI),H===e.UNSIGNED_INT&&(k=e.RGBA32UI),H===e.BYTE&&(k=e.RGBA8I),H===e.SHORT&&(k=e.RGBA16I),H===e.INT&&(k=e.RGBA32I)),M===e.RGB&&(H===e.UNSIGNED_SHORT&&st&&(k=st.RGB16_EXT),H===e.SHORT&&st&&(k=st.RGB16_SNORM_EXT),H===e.UNSIGNED_INT_5_9_9_9_REV&&(k=e.RGB9_E5),H===e.UNSIGNED_INT_10F_11F_11F_REV&&(k=e.R11F_G11F_B10F)),M===e.RGBA){let J=Z?Pc:re.getTransfer(et);H===e.FLOAT&&(k=e.RGBA32F),H===e.HALF_FLOAT&&(k=e.RGBA16F),H===e.UNSIGNED_BYTE&&(k=J===ve?e.SRGB8_ALPHA8:e.RGBA8),H===e.UNSIGNED_SHORT&&st&&(k=st.RGBA16_EXT),H===e.SHORT&&st&&(k=st.RGBA16_SNORM_EXT),H===e.UNSIGNED_SHORT_4_4_4_4&&(k=e.RGBA4),H===e.UNSIGNED_SHORT_5_5_5_1&&(k=e.RGB5_A1)}return(k===e.R16F||k===e.R32F||k===e.RG16F||k===e.RG32F||k===e.RGBA16F||k===e.RGBA32F)&&t.get("EXT_color_buffer_float"),k}function v(C,M){let H;return C?M===null||M===Ki||M===Fr?H=e.DEPTH24_STENCIL8:M===Ji?H=e.DEPTH32F_STENCIL8:M===vl&&(H=e.DEPTH24_STENCIL8,Ft("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):M===null||M===Ki||M===Fr?H=e.DEPTH_COMPONENT24:M===Ji?H=e.DEPTH_COMPONENT32F:M===vl&&(H=e.DEPTH_COMPONENT16),H}function S(C,M){return _(C)===!0||C.isFramebufferTexture&&C.minFilter!==mn&&C.minFilter!==Xn?Math.log2(Math.max(M.width,M.height))+1:C.mipmaps.length>0?C.mipmaps.length:C.isCompressedTexture&&Array.isArray(C.image)?M.mipmaps.length:1}function L(C){let M=new WeakRef(C);i.get(C).__ref=M,x.add(M),b.register(C,M,M)}function N(C){let M=i.get(C).__ref;M!==void 0&&(x.delete(M),b.unregister(M))}function O(C){q(C.target)}function P(C){R(C.target)}function q(C){C.removeEventListener("dispose",O),N(C),B(C),C.isVideoTexture&&f.delete(C),C.isHTMLTexture&&p.delete(C)}function R(C){C.removeEventListener("dispose",P),N(C),at(C)}function G(){for(let C of x){let M=C.deref();M!==void 0&&(M.isRenderTarget===!0?R(M):q(M))}x.clear(),p.clear()}function B(C){let M=i.get(C);if(M.__webglInit===void 0)return;let H=C.source,rt=h.get(H);if(rt){let et=rt[M.__cacheKey];et.usedTimes--,et.usedTimes===0&&F(C),Object.keys(rt).length===0&&h.delete(H)}i.remove(C)}function F(C){let M=i.get(C);e.deleteTexture(M.__webglTexture);let H=C.source,rt=h.get(H);delete rt[M.__cacheKey],r.memory.textures--}function at(C){let M=i.get(C);M.__depthDisposeCallback&&M.__depthDisposeCallback();let H=C.depthTexture;if(H&&H.renderTarget===C&&q(H),C.isWebGLCubeRenderTarget)for(let et=0;et<6;et++){if(Array.isArray(M.__webglFramebuffer[et]))for(let Z=0;Z<M.__webglFramebuffer[et].length;Z++)e.deleteFramebuffer(M.__webglFramebuffer[et][Z]);else e.deleteFramebuffer(M.__webglFramebuffer[et]);M.__webglDepthbuffer&&e.deleteRenderbuffer(M.__webglDepthbuffer[et])}else{if(Array.isArray(M.__webglFramebuffer))for(let et=0;et<M.__webglFramebuffer.length;et++)e.deleteFramebuffer(M.__webglFramebuffer[et]);else e.deleteFramebuffer(M.__webglFramebuffer);if(M.__webglDepthbuffer&&e.deleteRenderbuffer(M.__webglDepthbuffer),M.__webglMultisampledFramebuffer&&e.deleteFramebuffer(M.__webglMultisampledFramebuffer),M.__webglColorRenderbuffer)for(let et=0;et<M.__webglColorRenderbuffer.length;et++)M.__webglColorRenderbuffer[et]&&e.deleteRenderbuffer(M.__webglColorRenderbuffer[et]);M.__webglDepthRenderbuffer&&e.deleteRenderbuffer(M.__webglDepthRenderbuffer)}let rt=C.textures;for(let et=0,Z=rt.length;et<Z;et++){let st=i.get(rt[et]);st.__webglTexture&&(e.deleteTexture(st.__webglTexture),r.memory.textures--),i.remove(rt[et])}i.remove(C)}let z=0;function nt(){z=0}function lt(){return z}function bt(C){z=C}function It(){let C=z;return C>=s.maxTextures&&Ft("WebGLTextures: Trying to use "+(C+1)+" texture units while this GPU supports only "+s.maxTextures),z+=1,C}function tt(C){let M=[];return M.push(C.wrapS),M.push(C.wrapT),M.push(C.wrapR||0),M.push(C.magFilter),M.push(C.minFilter),M.push(C.anisotropy),M.push(C.internalFormat),M.push(C.format),M.push(C.type),M.push(C.generateMipmaps),M.push(C.mipmapsAutoUpdate),M.push(C.premultiplyAlpha),M.push(C.flipY),M.push(C.unpackAlignment),M.push(C.colorSpace),M.join()}function gt(C,M){let H=i.get(C);if(C.isVideoTexture&&le(C),C.isRenderTargetTexture===!1&&C.isExternalTexture!==!0&&C.version>0&&H.__version!==C.version){let rt=C.image;if(rt===null)Ft("WebGLRenderer: Texture marked for update but no image data found.");else if(rt.complete===!1)Ft("WebGLRenderer: Texture marked for update but image is incomplete");else{we(H,C,M);return}}else C.isExternalTexture&&(H.__webglTexture=C.sourceTexture?C.sourceTexture:null);n.bindTexture(e.TEXTURE_2D,H.__webglTexture,e.TEXTURE0+M)}function yt(C,M){let H=i.get(C);if(C.isRenderTargetTexture===!1&&C.version>0&&H.__version!==C.version){we(H,C,M);return}else C.isExternalTexture&&(H.__webglTexture=C.sourceTexture?C.sourceTexture:null);n.bindTexture(e.TEXTURE_2D_ARRAY,H.__webglTexture,e.TEXTURE0+M)}function Nt(C,M){let H=i.get(C);if(C.isRenderTargetTexture===!1&&C.version>0&&H.__version!==C.version){we(H,C,M);return}n.bindTexture(e.TEXTURE_3D,H.__webglTexture,e.TEXTURE0+M)}function ft(C,M){let H=i.get(C);if(C.version>0&&H.__version!==C.version){en(H,C,M);return}n.bindTexture(e.TEXTURE_CUBE_MAP,H.__webglTexture,e.TEXTURE0+M)}let Ut={[Rr]:e.REPEAT,[gs]:e.CLAMP_TO_EDGE,[Of]:e.MIRRORED_REPEAT},Me={[mn]:e.NEAREST,[_M]:e.NEAREST_MIPMAP_NEAREST,[nu]:e.NEAREST_MIPMAP_LINEAR,[Xn]:e.LINEAR,[ah]:e.LINEAR_MIPMAP_NEAREST,[ea]:e.LINEAR_MIPMAP_LINEAR},Lt={[MM]:e.NEVER,[iv]:e.ALWAYS,[wM]:e.LESS,[ev]:e.LEQUAL,[EM]:e.EQUAL,[nv]:e.GEQUAL,[TM]:e.GREATER,[AM]:e.NOTEQUAL};function te(C,M){if(M.type===Ji&&t.has("OES_texture_float_linear")===!1&&(M.magFilter===Xn||M.magFilter===ah||M.magFilter===nu||M.magFilter===ea||M.minFilter===Xn||M.minFilter===ah||M.minFilter===nu||M.minFilter===ea)&&Ft("WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),e.texParameteri(C,e.TEXTURE_WRAP_S,Ut[M.wrapS]),e.texParameteri(C,e.TEXTURE_WRAP_T,Ut[M.wrapT]),(C===e.TEXTURE_3D||C===e.TEXTURE_2D_ARRAY)&&e.texParameteri(C,e.TEXTURE_WRAP_R,Ut[M.wrapR]),e.texParameteri(C,e.TEXTURE_MAG_FILTER,Me[M.magFilter]),e.texParameteri(C,e.TEXTURE_MIN_FILTER,Me[M.minFilter]),M.compareFunction&&(e.texParameteri(C,e.TEXTURE_COMPARE_MODE,e.COMPARE_REF_TO_TEXTURE),e.texParameteri(C,e.TEXTURE_COMPARE_FUNC,Lt[M.compareFunction])),t.has("EXT_texture_filter_anisotropic")===!0){if(M.magFilter===mn||M.minFilter!==nu&&M.minFilter!==ea||M.type===Ji&&t.has("OES_texture_float_linear")===!1)return;if(M.anisotropy>1||i.get(M).__currentAnisotropy){let H=t.get("EXT_texture_filter_anisotropic");e.texParameterf(C,H.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(M.anisotropy,s.getMaxAnisotropy())),i.get(M).__currentAnisotropy=M.anisotropy}}}function ee(C,M){let H=!1;C.__webglInit===void 0&&(C.__webglInit=!0,M.addEventListener("dispose",O),L(M));let rt=M.source,et=h.get(rt);et===void 0&&(et={},h.set(rt,et));let Z=tt(M);if(Z!==C.__cacheKey){et[Z]===void 0&&(et[Z]={texture:e.createTexture(),usedTimes:0},r.memory.textures++,H=!0),et[Z].usedTimes++;let st=et[C.__cacheKey];st!==void 0&&(et[C.__cacheKey].usedTimes--,st.usedTimes===0&&F(M)),C.__cacheKey=Z,C.__webglTexture=et[Z].texture}return H}function Wt(C,M,H){return Math.floor(Math.floor(C/H)/M)}function Pe(C,M,H,rt){let Z=C.updateRanges;if(Z.length===0)n.texSubImage2D(e.TEXTURE_2D,0,0,0,M.width,M.height,H,rt,M.data);else{Z.sort((U,$)=>U.start-$.start);let st=0;for(let U=1;U<Z.length;U++){let $=Z[st],Q=Z[U],ht=$.start+$.count,ut=Wt(Q.start,M.width,4),dt=Wt($.start,M.width,4);Q.start<=ht+1&&ut===dt&&Wt(Q.start+Q.count-1,M.width,4)===ut?$.count=Math.max($.count,Q.start+Q.count-$.start):(++st,Z[st]=Q)}Z.length=st+1;let k=n.getParameter(e.UNPACK_ROW_LENGTH),J=n.getParameter(e.UNPACK_SKIP_PIXELS),ot=n.getParameter(e.UNPACK_SKIP_ROWS);n.pixelStorei(e.UNPACK_ROW_LENGTH,M.width);for(let U=0,$=Z.length;U<$;U++){let Q=Z[U],ht=Math.floor(Q.start/4),ut=Math.ceil(Q.count/4),dt=ht%M.width,St=Math.floor(ht/M.width),Vt=ut,ct=1;n.pixelStorei(e.UNPACK_SKIP_PIXELS,dt),n.pixelStorei(e.UNPACK_SKIP_ROWS,St),n.texSubImage2D(e.TEXTURE_2D,0,dt,St,Vt,ct,H,rt,M.data)}C.clearUpdateRanges(),n.pixelStorei(e.UNPACK_ROW_LENGTH,k),n.pixelStorei(e.UNPACK_SKIP_PIXELS,J),n.pixelStorei(e.UNPACK_SKIP_ROWS,ot)}}function we(C,M,H){let rt=e.TEXTURE_2D;(M.isDataArrayTexture||M.isCompressedArrayTexture)&&(rt=e.TEXTURE_2D_ARRAY),M.isData3DTexture&&(rt=e.TEXTURE_3D);let et=ee(C,M),Z=M.source;n.bindTexture(rt,C.__webglTexture,e.TEXTURE0+H);let st=i.get(Z);if(Z.version!==st.__version||et===!0){if(n.activeTexture(e.TEXTURE0+H),(typeof ImageBitmap!="undefined"&&M.image instanceof ImageBitmap)===!1){let ct=re.getPrimaries(re.workingColorSpace),At=M.colorSpace===ia?null:re.getPrimaries(M.colorSpace),Bt=M.colorSpace===ia||ct===At?e.NONE:e.BROWSER_DEFAULT_WEBGL;n.pixelStorei(e.UNPACK_FLIP_Y_WEBGL,M.flipY),n.pixelStorei(e.UNPACK_PREMULTIPLY_ALPHA_WEBGL,M.premultiplyAlpha),n.pixelStorei(e.UNPACK_COLORSPACE_CONVERSION_WEBGL,Bt)}n.pixelStorei(e.UNPACK_ALIGNMENT,M.unpackAlignment);let J=m(M.image,!1,s.maxTextureSize);J=Tt(M,J);let ot=a.convert(M.format,M.colorSpace),U=a.convert(M.type),$=A(M.internalFormat,ot,U,M.normalized,M.colorSpace,M.isVideoTexture);te(rt,M);let Q,ht=M.mipmaps,ut=M.isVideoTexture!==!0,dt=st.__version===void 0||et===!0,St=Z.dataReady,Vt=S(M,J);if(M.isDepthTexture)$=v(M.format===na,M.type),dt&&(ut?n.texStorage2D(e.TEXTURE_2D,1,$,J.width,J.height):n.texImage2D(e.TEXTURE_2D,0,$,J.width,J.height,0,ot,U,null));else if(M.isDataTexture)if(ht.length>0){ut&&dt&&n.texStorage2D(e.TEXTURE_2D,Vt,$,ht[0].width,ht[0].height);for(let ct=0,At=ht.length;ct<At;ct++)Q=ht[ct],ut?St&&n.texSubImage2D(e.TEXTURE_2D,ct,0,0,Q.width,Q.height,ot,U,Q.data):n.texImage2D(e.TEXTURE_2D,ct,$,Q.width,Q.height,0,ot,U,Q.data);M.generateMipmaps=!1}else ut?(dt&&n.texStorage2D(e.TEXTURE_2D,Vt,$,J.width,J.height),St&&Pe(M,J,ot,U)):n.texImage2D(e.TEXTURE_2D,0,$,J.width,J.height,0,ot,U,J.data);else if(M.isCompressedTexture)if(M.isCompressedArrayTexture){ut&&dt&&n.texStorage3D(e.TEXTURE_2D_ARRAY,Vt,$,ht[0].width,ht[0].height,J.depth);for(let ct=0,At=ht.length;ct<At;ct++)if(Q=ht[ct],M.format!==ji)if(ot!==null)if(ut){if(St)if(M.layerUpdates.size>0){let Bt=fv(Q.width,Q.height,M.format,M.type);for(let vt of M.layerUpdates){let ce=Q.data.subarray(vt*Bt/Q.data.BYTES_PER_ELEMENT,(vt+1)*Bt/Q.data.BYTES_PER_ELEMENT);n.compressedTexSubImage3D(e.TEXTURE_2D_ARRAY,ct,0,0,vt,Q.width,Q.height,1,ot,ce)}}else n.compressedTexSubImage3D(e.TEXTURE_2D_ARRAY,ct,0,0,0,Q.width,Q.height,J.depth,ot,Q.data)}else n.compressedTexImage3D(e.TEXTURE_2D_ARRAY,ct,$,Q.width,Q.height,J.depth,0,Q.data,0,0);else Ft("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else ut?St&&n.texSubImage3D(e.TEXTURE_2D_ARRAY,ct,0,0,0,Q.width,Q.height,J.depth,ot,U,Q.data):n.texImage3D(e.TEXTURE_2D_ARRAY,ct,$,Q.width,Q.height,J.depth,0,ot,U,Q.data);M.layerUpdates.size>0&&M.clearLayerUpdates()}else{ut&&dt&&n.texStorage2D(e.TEXTURE_2D,Vt,$,ht[0].width,ht[0].height);for(let ct=0,At=ht.length;ct<At;ct++)Q=ht[ct],M.format!==ji?ot!==null?ut?St&&n.compressedTexSubImage2D(e.TEXTURE_2D,ct,0,0,Q.width,Q.height,ot,Q.data):n.compressedTexImage2D(e.TEXTURE_2D,ct,$,Q.width,Q.height,0,Q.data):Ft("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):ut?St&&n.texSubImage2D(e.TEXTURE_2D,ct,0,0,Q.width,Q.height,ot,U,Q.data):n.texImage2D(e.TEXTURE_2D,ct,$,Q.width,Q.height,0,ot,U,Q.data)}else if(M.isDataArrayTexture)if(ut){if(dt&&n.texStorage3D(e.TEXTURE_2D_ARRAY,Vt,$,J.width,J.height,J.depth),St)if(M.layerUpdates.size>0){let ct=fv(J.width,J.height,M.format,M.type);for(let At of M.layerUpdates){let Bt=J.data.subarray(At*ct/J.data.BYTES_PER_ELEMENT,(At+1)*ct/J.data.BYTES_PER_ELEMENT);n.texSubImage3D(e.TEXTURE_2D_ARRAY,0,0,0,At,J.width,J.height,1,ot,U,Bt)}M.clearLayerUpdates()}else n.texSubImage3D(e.TEXTURE_2D_ARRAY,0,0,0,0,J.width,J.height,J.depth,ot,U,J.data)}else n.texImage3D(e.TEXTURE_2D_ARRAY,0,$,J.width,J.height,J.depth,0,ot,U,J.data);else if(M.isData3DTexture)ut?(dt&&n.texStorage3D(e.TEXTURE_3D,Vt,$,J.width,J.height,J.depth),St&&n.texSubImage3D(e.TEXTURE_3D,0,0,0,0,J.width,J.height,J.depth,ot,U,J.data)):n.texImage3D(e.TEXTURE_3D,0,$,J.width,J.height,J.depth,0,ot,U,J.data);else if(M.isFramebufferTexture){if(dt)if(ut)n.texStorage2D(e.TEXTURE_2D,Vt,$,J.width,J.height);else{let ct=J.width,At=J.height;for(let Bt=0;Bt<Vt;Bt++)n.texImage2D(e.TEXTURE_2D,Bt,$,ct,At,0,ot,U,null),ct>>=1,At>>=1}}else if(M.isHTMLTexture){if("texElementImage2D"in e){let ct=e.canvas;if(ct.hasAttribute("layoutsubtree")||ct.setAttribute("layoutsubtree","true"),J.parentNode!==ct){ct.appendChild(J),p.add(M),ct.onpaint=At=>{let Bt=At.changedElements;for(let vt of p)Bt.includes(vt.image)&&(vt.needsUpdate=!0)},ct.requestPaint();return}if(e.texElementImage2D.length===3)e.texElementImage2D(e.TEXTURE_2D,e.RGBA8,J);else{let Bt=e.RGBA,vt=e.RGBA,ce=e.UNSIGNED_BYTE;e.texElementImage2D(e.TEXTURE_2D,0,Bt,vt,ce,J)}e.texParameteri(e.TEXTURE_2D,e.TEXTURE_MIN_FILTER,e.LINEAR),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_WRAP_S,e.CLAMP_TO_EDGE),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_WRAP_T,e.CLAMP_TO_EDGE)}}else if(ht.length>0){if(ut&&dt){let ct=Pt(ht[0]);n.texStorage2D(e.TEXTURE_2D,Vt,$,ct.width,ct.height)}for(let ct=0,At=ht.length;ct<At;ct++)Q=ht[ct],ut?St&&n.texSubImage2D(e.TEXTURE_2D,ct,0,0,ot,U,Q):n.texImage2D(e.TEXTURE_2D,ct,$,ot,U,Q);M.generateMipmaps=!1}else if(ut){if(dt){let ct=Pt(J);n.texStorage2D(e.TEXTURE_2D,Vt,$,ct.width,ct.height)}St&&n.texSubImage2D(e.TEXTURE_2D,0,0,0,ot,U,J)}else n.texImage2D(e.TEXTURE_2D,0,$,ot,U,J);_(M)&&M.mipmapsAutoUpdate===!0&&y(rt),st.__version=Z.version,M.onUpdate&&M.onUpdate(M)}C.__version=M.version}function en(C,M,H){if(M.image.length!==6)return;let rt=ee(C,M),et=M.source;n.bindTexture(e.TEXTURE_CUBE_MAP,C.__webglTexture,e.TEXTURE0+H);let Z=i.get(et);if(et.version!==Z.__version||rt===!0){n.activeTexture(e.TEXTURE0+H);let st=re.getPrimaries(re.workingColorSpace),k=M.colorSpace===ia?null:re.getPrimaries(M.colorSpace),J=M.colorSpace===ia||st===k?e.NONE:e.BROWSER_DEFAULT_WEBGL;n.pixelStorei(e.UNPACK_FLIP_Y_WEBGL,M.flipY),n.pixelStorei(e.UNPACK_PREMULTIPLY_ALPHA_WEBGL,M.premultiplyAlpha),n.pixelStorei(e.UNPACK_ALIGNMENT,M.unpackAlignment),n.pixelStorei(e.UNPACK_COLORSPACE_CONVERSION_WEBGL,J);let ot=M.isCompressedTexture||M.image[0].isCompressedTexture,U=M.image[0]&&M.image[0].isDataTexture,$=[];for(let vt=0;vt<6;vt++)!ot&&!U?$[vt]=m(M.image[vt],!0,s.maxCubemapSize):$[vt]=U?M.image[vt].image:M.image[vt],$[vt]=Tt(M,$[vt]);let Q=$[0],ht=a.convert(M.format,M.colorSpace),ut=a.convert(M.type),dt=A(M.internalFormat,ht,ut,M.normalized,M.colorSpace),St=M.isVideoTexture!==!0,Vt=Z.__version===void 0||rt===!0,ct=et.dataReady,At=S(M,Q);te(e.TEXTURE_CUBE_MAP,M);let Bt;if(M.isDepthTexture){if(dt=v(M.format===na,M.type),Vt)if(St)n.texStorage2D(e.TEXTURE_CUBE_MAP,1,dt,Q.width,Q.height);else for(let vt=0;vt<6;vt++)n.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+vt,0,dt,Q.width,Q.height,0,ht,ut,null)}else if(ot){St&&Vt&&n.texStorage2D(e.TEXTURE_CUBE_MAP,At,dt,Q.width,Q.height);for(let vt=0;vt<6;vt++){Bt=$[vt].mipmaps;for(let ce=0;ce<Bt.length;ce++){let qe=Bt[ce];M.format!==ji?ht!==null?St?ct&&n.compressedTexSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+vt,ce,0,0,qe.width,qe.height,ht,qe.data):n.compressedTexImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+vt,ce,dt,qe.width,qe.height,0,qe.data):Ft("WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):St?ct&&n.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+vt,ce,0,0,qe.width,qe.height,ht,ut,qe.data):n.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+vt,ce,dt,qe.width,qe.height,0,ht,ut,qe.data)}}}else{if(Bt=M.mipmaps,St&&Vt){Bt.length>0&&At++;let vt=Pt($[0]);n.texStorage2D(e.TEXTURE_CUBE_MAP,At,dt,vt.width,vt.height)}for(let vt=0;vt<6;vt++)if(U){St?ct&&n.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+vt,0,0,0,$[vt].width,$[vt].height,ht,ut,$[vt].data):n.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+vt,0,dt,$[vt].width,$[vt].height,0,ht,ut,$[vt].data);for(let ce=0;ce<Bt.length;ce++){let Ii=Bt[ce].image[vt].image;St?ct&&n.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+vt,ce+1,0,0,Ii.width,Ii.height,ht,ut,Ii.data):n.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+vt,ce+1,dt,Ii.width,Ii.height,0,ht,ut,Ii.data)}}else{St?ct&&n.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+vt,0,0,0,ht,ut,$[vt]):n.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+vt,0,dt,ht,ut,$[vt]);for(let ce=0;ce<Bt.length;ce++){let qe=Bt[ce];St?ct&&n.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+vt,ce+1,0,0,ht,ut,qe.image[vt]):n.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+vt,ce+1,dt,ht,ut,qe.image[vt])}}}_(M)&&M.mipmapsAutoUpdate===!0&&y(e.TEXTURE_CUBE_MAP),Z.__version=et.version,M.onUpdate&&M.onUpdate(M)}C.__version=M.version}function be(C,M,H,rt,et,Z){let st=a.convert(H.format,H.colorSpace),k=a.convert(H.type),J=A(H.internalFormat,st,k,H.normalized,H.colorSpace),ot=i.get(M),U=i.get(H);if(U.__renderTarget=M,!ot.__hasExternalTextures){let $=Math.max(1,M.width>>Z),Q=Math.max(1,M.height>>Z);et===e.TEXTURE_3D||et===e.TEXTURE_2D_ARRAY?n.texImage3D(et,Z,J,$,Q,M.depth,0,st,k,null):n.texImage2D(et,Z,J,$,Q,0,st,k,null)}n.bindFramebuffer(e.FRAMEBUFFER,C),j(M)?o.framebufferTexture2DMultisampleEXT(e.FRAMEBUFFER,rt,et,U.__webglTexture,0,qt(M)):(et===e.TEXTURE_2D||et>=e.TEXTURE_CUBE_MAP_POSITIVE_X&&et<=e.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&e.framebufferTexture2D(e.FRAMEBUFFER,rt,et,U.__webglTexture,Z),n.bindFramebuffer(e.FRAMEBUFFER,null)}function Pn(C,M,H){if(e.bindRenderbuffer(e.RENDERBUFFER,C),M.depthBuffer){let rt=M.depthTexture,et=rt&&rt.isDepthTexture?rt.type:null,Z=v(M.stencilBuffer,et),st=M.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT;j(M)?o.renderbufferStorageMultisampleEXT(e.RENDERBUFFER,qt(M),Z,M.width,M.height):H?e.renderbufferStorageMultisample(e.RENDERBUFFER,qt(M),Z,M.width,M.height):e.renderbufferStorage(e.RENDERBUFFER,Z,M.width,M.height),e.framebufferRenderbuffer(e.FRAMEBUFFER,st,e.RENDERBUFFER,C)}else{let rt=M.textures;for(let et=0;et<rt.length;et++){let Z=rt[et],st=a.convert(Z.format,Z.colorSpace),k=a.convert(Z.type),J=A(Z.internalFormat,st,k,Z.normalized,Z.colorSpace);j(M)?o.renderbufferStorageMultisampleEXT(e.RENDERBUFFER,qt(M),J,M.width,M.height):H?e.renderbufferStorageMultisample(e.RENDERBUFFER,qt(M),J,M.width,M.height):e.renderbufferStorage(e.RENDERBUFFER,J,M.width,M.height)}}e.bindRenderbuffer(e.RENDERBUFFER,null)}function He(C,M,H){let rt=M.isWebGLCubeRenderTarget===!0;if(n.bindFramebuffer(e.FRAMEBUFFER,C),!(M.depthTexture&&M.depthTexture.isDepthTexture))throw new Error("THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.");let et=i.get(M.depthTexture);et.__renderTarget=M;let Z=rt?M.depthTexture.image[0]:M.depthTexture.image;(!et.__webglTexture||Z.width!==M.width||Z.height!==M.height)&&(Z.width=M.width,Z.height=M.height,M.depthTexture.needsUpdate=!0),rt?ft(M.depthTexture,0):gt(M.depthTexture,0);let st=et.__webglTexture,k=qt(M),J=rt?e.TEXTURE_CUBE_MAP_POSITIVE_X+H:e.TEXTURE_2D,ot=M.depthTexture.format===na?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT;if(M.depthTexture.format===Qs)j(M)?o.framebufferTexture2DMultisampleEXT(e.FRAMEBUFFER,ot,J,st,0,k):e.framebufferTexture2D(e.FRAMEBUFFER,ot,J,st,0);else if(M.depthTexture.format===na)j(M)?o.framebufferTexture2DMultisampleEXT(e.FRAMEBUFFER,ot,J,st,0,k):e.framebufferTexture2D(e.FRAMEBUFFER,ot,J,st,0);else throw new Error("THREE.WebGLTextures: Unknown depthTexture format.")}function We(C){let M=i.get(C),H=C.isWebGLCubeRenderTarget===!0;if(M.__boundDepthTexture!==C.depthTexture){let rt=C.depthTexture;if(M.__depthDisposeCallback&&M.__depthDisposeCallback(),rt){let et=()=>{delete M.__boundDepthTexture,delete M.__depthDisposeCallback,rt.removeEventListener("dispose",et)};rt.addEventListener("dispose",et),M.__depthDisposeCallback=et}M.__boundDepthTexture=rt}if(C.depthTexture&&!M.__autoAllocateDepthBuffer)if(H)for(let rt=0;rt<6;rt++)He(M.__webglFramebuffer[rt],C,rt);else C.texture.mipmaps.length>0?He(M.__webglFramebuffer[0],C,0):He(M.__webglFramebuffer,C,0);else if(H){M.__webglDepthbuffer=[];for(let rt=0;rt<6;rt++)if(n.bindFramebuffer(e.FRAMEBUFFER,M.__webglFramebuffer[rt]),M.__webglDepthbuffer[rt]===void 0)M.__webglDepthbuffer[rt]=e.createRenderbuffer(),Pn(M.__webglDepthbuffer[rt],C,!1);else{let et=C.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT,Z=M.__webglDepthbuffer[rt];e.bindRenderbuffer(e.RENDERBUFFER,Z),e.framebufferRenderbuffer(e.FRAMEBUFFER,et,e.RENDERBUFFER,Z)}}else if(C.texture.mipmaps.length>0?n.bindFramebuffer(e.FRAMEBUFFER,M.__webglFramebuffer[0]):n.bindFramebuffer(e.FRAMEBUFFER,M.__webglFramebuffer),M.__webglDepthbuffer===void 0)M.__webglDepthbuffer=e.createRenderbuffer(),Pn(M.__webglDepthbuffer,C,!1);else{let et=C.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT,Z=M.__webglDepthbuffer;e.bindRenderbuffer(e.RENDERBUFFER,Z),e.framebufferRenderbuffer(e.FRAMEBUFFER,et,e.RENDERBUFFER,Z)}n.bindFramebuffer(e.FRAMEBUFFER,null)}function gn(C,M,H){let rt=i.get(C);M!==void 0&&be(rt.__webglFramebuffer,C,C.texture,e.COLOR_ATTACHMENT0,e.TEXTURE_2D,0),H!==void 0&&We(C)}function ln(C){let M=C.texture,H=i.get(C),rt=i.get(M);C.addEventListener("dispose",P),L(C);let et=C.textures,Z=C.isWebGLCubeRenderTarget===!0,st=et.length>1;if(st||(rt.__webglTexture===void 0&&(rt.__webglTexture=e.createTexture()),rt.__version=M.version,r.memory.textures++),Z){H.__webglFramebuffer=[];for(let k=0;k<6;k++)if(M.mipmaps.length>0){H.__webglFramebuffer[k]=[];for(let J=0;J<M.mipmaps.length;J++)H.__webglFramebuffer[k][J]=e.createFramebuffer()}else H.__webglFramebuffer[k]=e.createFramebuffer()}else{if(M.mipmaps.length>0){H.__webglFramebuffer=[];for(let k=0;k<M.mipmaps.length;k++)H.__webglFramebuffer[k]=e.createFramebuffer()}else H.__webglFramebuffer=e.createFramebuffer();if(st)for(let k=0,J=et.length;k<J;k++){let ot=i.get(et[k]);ot.__webglTexture===void 0&&(ot.__webglTexture=e.createTexture(),r.memory.textures++)}if(C.samples>0&&j(C)===!1){H.__webglMultisampledFramebuffer=e.createFramebuffer(),H.__webglColorRenderbuffer=[],n.bindFramebuffer(e.FRAMEBUFFER,H.__webglMultisampledFramebuffer);for(let k=0;k<et.length;k++){let J=et[k];H.__webglColorRenderbuffer[k]=e.createRenderbuffer(),e.bindRenderbuffer(e.RENDERBUFFER,H.__webglColorRenderbuffer[k]);let ot=a.convert(J.format,J.colorSpace),U=a.convert(J.type),$=A(J.internalFormat,ot,U,J.normalized,J.colorSpace,C.isXRRenderTarget===!0),Q=qt(C);e.renderbufferStorageMultisample(e.RENDERBUFFER,Q,$,C.width,C.height),e.framebufferRenderbuffer(e.FRAMEBUFFER,e.COLOR_ATTACHMENT0+k,e.RENDERBUFFER,H.__webglColorRenderbuffer[k])}e.bindRenderbuffer(e.RENDERBUFFER,null),C.depthBuffer&&(H.__webglDepthRenderbuffer=e.createRenderbuffer(),Pn(H.__webglDepthRenderbuffer,C,!0)),n.bindFramebuffer(e.FRAMEBUFFER,null)}}if(Z){n.bindTexture(e.TEXTURE_CUBE_MAP,rt.__webglTexture),te(e.TEXTURE_CUBE_MAP,M);for(let k=0;k<6;k++)if(M.mipmaps.length>0)for(let J=0;J<M.mipmaps.length;J++)be(H.__webglFramebuffer[k][J],C,M,e.COLOR_ATTACHMENT0,e.TEXTURE_CUBE_MAP_POSITIVE_X+k,J);else be(H.__webglFramebuffer[k],C,M,e.COLOR_ATTACHMENT0,e.TEXTURE_CUBE_MAP_POSITIVE_X+k,0);_(M)?y(e.TEXTURE_CUBE_MAP):M.mipmaps.length>0&&e.texParameteri(e.TEXTURE_CUBE_MAP,e.TEXTURE_MAX_LEVEL,M.mipmaps.length-1),n.unbindTexture()}else if(st){for(let k=0,J=et.length;k<J;k++){let ot=et[k],U=i.get(ot),$=e.TEXTURE_2D;(C.isWebGL3DRenderTarget||C.isWebGLArrayRenderTarget)&&($=C.isWebGL3DRenderTarget?e.TEXTURE_3D:e.TEXTURE_2D_ARRAY),n.bindTexture($,U.__webglTexture),te($,ot),be(H.__webglFramebuffer,C,ot,e.COLOR_ATTACHMENT0+k,$,0),_(ot)&&y($)}n.unbindTexture()}else{let k=e.TEXTURE_2D;if((C.isWebGL3DRenderTarget||C.isWebGLArrayRenderTarget)&&(k=C.isWebGL3DRenderTarget?e.TEXTURE_3D:e.TEXTURE_2D_ARRAY),n.bindTexture(k,rt.__webglTexture),te(k,M),M.mipmaps.length>0)for(let J=0;J<M.mipmaps.length;J++)be(H.__webglFramebuffer[J],C,M,e.COLOR_ATTACHMENT0,k,J);else be(H.__webglFramebuffer,C,M,e.COLOR_ATTACHMENT0,k,0);_(M)?y(k):M.mipmaps.length>0&&e.texParameteri(k,e.TEXTURE_MAX_LEVEL,M.mipmaps.length-1),n.unbindTexture()}C.depthBuffer&&We(C)}function D(C){let M=C.textures;for(let H=0,rt=M.length;H<rt;H++){let et=M[H];if(_(et)&&et.mipmapsAutoUpdate===!0){let Z=E(C),st=i.get(et).__webglTexture;n.bindTexture(Z,st),y(Z),n.unbindTexture()}}}let ne=[];function Ot(C){if(C.samples>0){if(j(C)===!1){let M=C.textures,H=C.width,rt=C.height,et=e.COLOR_BUFFER_BIT,Z=C.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT,st=i.get(C),k=M.length>1;if(k)for(let ot=0;ot<M.length;ot++)n.bindFramebuffer(e.FRAMEBUFFER,st.__webglMultisampledFramebuffer),e.framebufferRenderbuffer(e.FRAMEBUFFER,e.COLOR_ATTACHMENT0+ot,e.RENDERBUFFER,null),n.bindFramebuffer(e.FRAMEBUFFER,st.__webglFramebuffer),e.framebufferTexture2D(e.DRAW_FRAMEBUFFER,e.COLOR_ATTACHMENT0+ot,e.TEXTURE_2D,null,0);n.bindFramebuffer(e.READ_FRAMEBUFFER,st.__webglMultisampledFramebuffer),C.texture.mipmaps.length>0?n.bindFramebuffer(e.DRAW_FRAMEBUFFER,st.__webglFramebuffer[0]):n.bindFramebuffer(e.DRAW_FRAMEBUFFER,st.__webglFramebuffer);for(let ot=0;ot<M.length;ot++){if(C.resolveDepthBuffer&&(C.depthBuffer&&(et|=e.DEPTH_BUFFER_BIT),C.stencilBuffer&&C.resolveStencilBuffer&&(et|=e.STENCIL_BUFFER_BIT)),k){e.framebufferRenderbuffer(e.READ_FRAMEBUFFER,e.COLOR_ATTACHMENT0,e.RENDERBUFFER,st.__webglColorRenderbuffer[ot]);let U=i.get(M[ot]).__webglTexture;e.framebufferTexture2D(e.DRAW_FRAMEBUFFER,e.COLOR_ATTACHMENT0,e.TEXTURE_2D,U,0)}e.blitFramebuffer(0,0,H,rt,0,0,H,rt,et,e.NEAREST),l===!0&&(ne.length=0,ne.push(e.COLOR_ATTACHMENT0+ot),C.depthBuffer&&C.storeMultisampledDepthBuffer===!1&&ne.push(Z),e.invalidateFramebuffer(e.READ_FRAMEBUFFER,ne))}if(n.bindFramebuffer(e.READ_FRAMEBUFFER,null),n.bindFramebuffer(e.DRAW_FRAMEBUFFER,null),k)for(let ot=0;ot<M.length;ot++){n.bindFramebuffer(e.FRAMEBUFFER,st.__webglMultisampledFramebuffer),e.framebufferRenderbuffer(e.FRAMEBUFFER,e.COLOR_ATTACHMENT0+ot,e.RENDERBUFFER,st.__webglColorRenderbuffer[ot]);let U=i.get(M[ot]).__webglTexture;n.bindFramebuffer(e.FRAMEBUFFER,st.__webglFramebuffer),e.framebufferTexture2D(e.DRAW_FRAMEBUFFER,e.COLOR_ATTACHMENT0+ot,e.TEXTURE_2D,U,0)}n.bindFramebuffer(e.DRAW_FRAMEBUFFER,st.__webglMultisampledFramebuffer)}else if(C.depthBuffer&&C.storeMultisampledDepthBuffer===!1&&l){let M=C.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT;e.invalidateFramebuffer(e.DRAW_FRAMEBUFFER,[M])}}}function qt(C){return Math.min(s.maxSamples,C.samples)}function j(C){let M=i.get(C);return C.samples>0&&t.has("WEBGL_multisampled_render_to_texture")===!0&&M.__useRenderToTexture!==!1}function le(C){let M=r.render.frame;f.get(C)!==M&&(f.set(C,M),C.update())}function Tt(C,M){let H=C.colorSpace,rt=C.format,et=C.type;return C.isCompressedTexture===!0||C.isVideoTexture===!0||H!==Ic&&H!==ia&&(re.getTransfer(H)===ve?(rt!==ji||et!==ii)&&Ft("WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):Ht("WebGLTextures: Unsupported texture color space:",H)),M}function Pt(C){return typeof HTMLImageElement!="undefined"&&C instanceof HTMLImageElement?(c.width=C.naturalWidth||C.width,c.height=C.naturalHeight||C.height):typeof VideoFrame!="undefined"&&C instanceof VideoFrame?(c.width=C.displayWidth,c.height=C.displayHeight):(c.width=C.width,c.height=C.height),c}this.allocateTextureUnit=It,this.resetTextureUnits=nt,this.getTextureUnits=lt,this.setTextureUnits=bt,this.setTexture2D=gt,this.setTexture2DArray=yt,this.setTexture3D=Nt,this.setTextureCube=ft,this.rebindTextures=gn,this.setupRenderTarget=ln,this.updateRenderTargetMipmap=D,this.updateMultisampleRenderTarget=Ot,this.setupDepthRenderbuffer=We,this.setupFrameBufferTexture=be,this.useMultisampledRTT=j,this.dispose=G}function jD(e,t){function n(i,s=ia){let a,r=re.getTransfer(s);if(i===ii)return e.UNSIGNED_BYTE;if(i===oh)return e.UNSIGNED_SHORT_4_4_4_4;if(i===lh)return e.UNSIGNED_SHORT_5_5_5_1;if(i===J0)return e.UNSIGNED_INT_5_9_9_9_REV;if(i===Q0)return e.UNSIGNED_INT_10F_11F_11F_REV;if(i===Z0)return e.BYTE;if(i===K0)return e.SHORT;if(i===vl)return e.UNSIGNED_SHORT;if(i===rh)return e.INT;if(i===Ki)return e.UNSIGNED_INT;if(i===Ji)return e.FLOAT;if(i===Qi)return e.HALF_FLOAT;if(i===j0)return e.ALPHA;if(i===$0)return e.RGB;if(i===ji)return e.RGBA;if(i===Qs)return e.DEPTH_COMPONENT;if(i===na)return e.DEPTH_STENCIL;if(i===tv)return e.RED;if(i===ch)return e.RED_INTEGER;if(i===Ja)return e.RG;if(i===uh)return e.RG_INTEGER;if(i===dh)return e.RGBA_INTEGER;if(i===iu||i===su||i===au||i===ru)if(r===ve)if(a=t.get("WEBGL_compressed_texture_s3tc_srgb"),a!==null){if(i===iu)return a.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(i===su)return a.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(i===au)return a.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(i===ru)return a.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(a=t.get("WEBGL_compressed_texture_s3tc"),a!==null){if(i===iu)return a.COMPRESSED_RGB_S3TC_DXT1_EXT;if(i===su)return a.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(i===au)return a.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(i===ru)return a.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(i===fh||i===hh||i===ph||i===mh)if(a=t.get("WEBGL_compressed_texture_pvrtc"),a!==null){if(i===fh)return a.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(i===hh)return a.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(i===ph)return a.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(i===mh)return a.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(i===gh||i===vh||i===xh||i===_h||i===yh||i===ou||i===bh)if(a=t.get("WEBGL_compressed_texture_etc"),a!==null){if(i===gh||i===vh)return r===ve?a.COMPRESSED_SRGB8_ETC2:a.COMPRESSED_RGB8_ETC2;if(i===xh)return r===ve?a.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:a.COMPRESSED_RGBA8_ETC2_EAC;if(i===_h)return a.COMPRESSED_R11_EAC;if(i===yh)return a.COMPRESSED_SIGNED_R11_EAC;if(i===ou)return a.COMPRESSED_RG11_EAC;if(i===bh)return a.COMPRESSED_SIGNED_RG11_EAC}else return null;if(i===Sh||i===Mh||i===wh||i===Eh||i===Th||i===Ah||i===Ch||i===Nh||i===Rh||i===Dh||i===Lh||i===Oh||i===Uh||i===Ih)if(a=t.get("WEBGL_compressed_texture_astc"),a!==null){if(i===Sh)return r===ve?a.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:a.COMPRESSED_RGBA_ASTC_4x4_KHR;if(i===Mh)return r===ve?a.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:a.COMPRESSED_RGBA_ASTC_5x4_KHR;if(i===wh)return r===ve?a.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:a.COMPRESSED_RGBA_ASTC_5x5_KHR;if(i===Eh)return r===ve?a.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:a.COMPRESSED_RGBA_ASTC_6x5_KHR;if(i===Th)return r===ve?a.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:a.COMPRESSED_RGBA_ASTC_6x6_KHR;if(i===Ah)return r===ve?a.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:a.COMPRESSED_RGBA_ASTC_8x5_KHR;if(i===Ch)return r===ve?a.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:a.COMPRESSED_RGBA_ASTC_8x6_KHR;if(i===Nh)return r===ve?a.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:a.COMPRESSED_RGBA_ASTC_8x8_KHR;if(i===Rh)return r===ve?a.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:a.COMPRESSED_RGBA_ASTC_10x5_KHR;if(i===Dh)return r===ve?a.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:a.COMPRESSED_RGBA_ASTC_10x6_KHR;if(i===Lh)return r===ve?a.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:a.COMPRESSED_RGBA_ASTC_10x8_KHR;if(i===Oh)return r===ve?a.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:a.COMPRESSED_RGBA_ASTC_10x10_KHR;if(i===Uh)return r===ve?a.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:a.COMPRESSED_RGBA_ASTC_12x10_KHR;if(i===Ih)return r===ve?a.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:a.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(i===Ph||i===Fh||i===Bh)if(a=t.get("EXT_texture_compression_bptc"),a!==null){if(i===Ph)return r===ve?a.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:a.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(i===Fh)return a.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(i===Bh)return a.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(i===zh||i===Hh||i===lu||i===Gh)if(a=t.get("EXT_texture_compression_rgtc"),a!==null){if(i===zh)return a.COMPRESSED_RED_RGTC1_EXT;if(i===Hh)return a.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(i===lu)return a.COMPRESSED_RED_GREEN_RGTC2_EXT;if(i===Gh)return a.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return i===Fr?e.UNSIGNED_INT_24_8:e[i]!==void 0?e[i]:null}return{convert:n}}function nL(e,t){function n(g,u){g.matrixAutoUpdate===!0&&g.updateMatrix(),u.value.copy(g.matrix)}function i(g,u){u.color.getRGB(g.fogColor.value,cv(e)),u.isFog?(g.fogNear.value=u.near,g.fogFar.value=u.far):u.isFogExp2&&(g.fogDensity.value=u.density)}function s(g,u,m,_,y){u.isNodeMaterial?u.uniformsNeedUpdate=!1:u.isMeshBasicMaterial?a(g,u):u.isMeshLambertMaterial?(a(g,u),u.envMap&&(g.envMapIntensity.value=u.envMapIntensity)):u.isMeshToonMaterial?(a(g,u),p(g,u)):u.isMeshPhongMaterial?(a(g,u),f(g,u),u.envMap&&(g.envMapIntensity.value=u.envMapIntensity)):u.isMeshStandardMaterial?(a(g,u),d(g,u),u.isMeshPhysicalMaterial&&h(g,u,y)):u.isMeshMatcapMaterial?(a(g,u),x(g,u)):u.isMeshDepthMaterial?a(g,u):u.isMeshDistanceMaterial?(a(g,u),b(g,u)):u.isMeshNormalMaterial?a(g,u):u.isLineBasicMaterial?(r(g,u),u.isLineDashedMaterial&&o(g,u)):u.isPointsMaterial?l(g,u,m,_):u.isSpriteMaterial?c(g,u):u.isShadowMaterial?(g.color.value.copy(u.color),g.opacity.value=u.opacity):u.isShaderMaterial&&(u.uniformsNeedUpdate=!1)}function a(g,u){g.opacity.value=u.opacity,u.color&&g.diffuse.value.copy(u.color),u.emissive&&g.emissive.value.copy(u.emissive).multiplyScalar(u.emissiveIntensity),u.map&&(g.map.value=u.map,n(u.map,g.mapTransform)),u.alphaMap&&(g.alphaMap.value=u.alphaMap,n(u.alphaMap,g.alphaMapTransform)),u.bumpMap&&(g.bumpMap.value=u.bumpMap,n(u.bumpMap,g.bumpMapTransform),g.bumpScale.value=u.bumpScale,u.side===qn&&(g.bumpScale.value*=-1)),u.normalMap&&(g.normalMap.value=u.normalMap,n(u.normalMap,g.normalMapTransform),g.normalScale.value.copy(u.normalScale),u.side===qn&&g.normalScale.value.negate()),u.displacementMap&&(g.displacementMap.value=u.displacementMap,n(u.displacementMap,g.displacementMapTransform),g.displacementScale.value=u.displacementScale,g.displacementBias.value=u.displacementBias),u.emissiveMap&&(g.emissiveMap.value=u.emissiveMap,n(u.emissiveMap,g.emissiveMapTransform)),u.specularMap&&(g.specularMap.value=u.specularMap,n(u.specularMap,g.specularMapTransform)),u.alphaTest>0&&(g.alphaTest.value=u.alphaTest);let m=t.get(u),_=m.envMap,y=m.envMapRotation;_&&(g.envMap.value=_,g.envMapRotation.value.setFromMatrix4(eL.makeRotationFromEuler(y)).transpose(),_.isCubeTexture&&_.isRenderTargetTexture===!1&&g.envMapRotation.value.premultiply(gw),g.reflectivity.value=u.reflectivity,g.ior.value=u.ior,g.refractionRatio.value=u.refractionRatio),u.lightMap&&(g.lightMap.value=u.lightMap,g.lightMapIntensity.value=u.lightMapIntensity,n(u.lightMap,g.lightMapTransform)),u.aoMap&&(g.aoMap.value=u.aoMap,g.aoMapIntensity.value=u.aoMapIntensity,n(u.aoMap,g.aoMapTransform))}function r(g,u){g.diffuse.value.copy(u.color),g.opacity.value=u.opacity,u.map&&(g.map.value=u.map,n(u.map,g.mapTransform))}function o(g,u){g.dashSize.value=u.dashSize,g.totalSize.value=u.dashSize+u.gapSize,g.scale.value=u.scale}function l(g,u,m,_){g.diffuse.value.copy(u.color),g.opacity.value=u.opacity,g.size.value=u.size*m,g.scale.value=_*.5,u.map&&(g.map.value=u.map,n(u.map,g.uvTransform)),u.alphaMap&&(g.alphaMap.value=u.alphaMap,n(u.alphaMap,g.alphaMapTransform)),u.alphaTest>0&&(g.alphaTest.value=u.alphaTest)}function c(g,u){g.diffuse.value.copy(u.color),g.opacity.value=u.opacity,g.rotation.value=u.rotation,u.map&&(g.map.value=u.map,n(u.map,g.mapTransform)),u.alphaMap&&(g.alphaMap.value=u.alphaMap,n(u.alphaMap,g.alphaMapTransform)),u.alphaTest>0&&(g.alphaTest.value=u.alphaTest)}function f(g,u){g.specular.value.copy(u.specular),g.shininess.value=Math.max(u.shininess,1e-4)}function p(g,u){u.gradientMap&&(g.gradientMap.value=u.gradientMap)}function d(g,u){g.metalness.value=u.metalness,u.metalnessMap&&(g.metalnessMap.value=u.metalnessMap,n(u.metalnessMap,g.metalnessMapTransform)),g.roughness.value=u.roughness,u.roughnessMap&&(g.roughnessMap.value=u.roughnessMap,n(u.roughnessMap,g.roughnessMapTransform)),u.envMap&&(g.envMapIntensity.value=u.envMapIntensity)}function h(g,u,m){g.ior.value=u.ior,u.diffuseRoughness>0&&(g.diffuseRoughness.value=u.diffuseRoughness,u.diffuseRoughnessMap&&(g.diffuseRoughnessMap.value=u.diffuseRoughnessMap,n(u.diffuseRoughnessMap,g.diffuseRoughnessMapTransform))),u.sheen>0&&(g.sheenColor.value.copy(u.sheenColor).multiplyScalar(u.sheen),g.sheenRoughness.value=u.sheenRoughness,u.sheenColorMap&&(g.sheenColorMap.value=u.sheenColorMap,n(u.sheenColorMap,g.sheenColorMapTransform)),u.sheenRoughnessMap&&(g.sheenRoughnessMap.value=u.sheenRoughnessMap,n(u.sheenRoughnessMap,g.sheenRoughnessMapTransform))),u.clearcoat>0&&(g.clearcoat.value=u.clearcoat,g.clearcoatRoughness.value=u.clearcoatRoughness,u.clearcoatMap&&(g.clearcoatMap.value=u.clearcoatMap,n(u.clearcoatMap,g.clearcoatMapTransform)),u.clearcoatRoughnessMap&&(g.clearcoatRoughnessMap.value=u.clearcoatRoughnessMap,n(u.clearcoatRoughnessMap,g.clearcoatRoughnessMapTransform)),u.clearcoatNormalMap&&(g.clearcoatNormalMap.value=u.clearcoatNormalMap,n(u.clearcoatNormalMap,g.clearcoatNormalMapTransform),g.clearcoatNormalScale.value.copy(u.clearcoatNormalScale),u.side===qn&&g.clearcoatNormalScale.value.negate())),u.dispersion>0&&(g.dispersion.value=u.dispersion),u.retroreflectivity>0&&(g.retroreflectivity.value=u.retroreflectivity),u.iridescence>0&&(g.iridescence.value=u.iridescence,g.iridescenceIOR.value=u.iridescenceIOR,g.iridescenceThicknessMinimum.value=u.iridescenceThicknessMinimum,g.iridescenceThicknessMaximum.value=u.iridescenceThicknessMaximum,u.iridescenceMap&&(g.iridescenceMap.value=u.iridescenceMap,n(u.iridescenceMap,g.iridescenceMapTransform)),u.iridescenceThicknessMap&&(g.iridescenceThicknessMap.value=u.iridescenceThicknessMap,n(u.iridescenceThicknessMap,g.iridescenceThicknessMapTransform))),u.transmission>0&&(g.transmission.value=u.transmission,g.transmissionSamplerMap.value=m.texture,g.transmissionSamplerSize.value.set(m.width,m.height),u.transmissionMap&&(g.transmissionMap.value=u.transmissionMap,n(u.transmissionMap,g.transmissionMapTransform)),g.thickness.value=u.thickness,u.thicknessMap&&(g.thicknessMap.value=u.thicknessMap,n(u.thicknessMap,g.thicknessMapTransform)),g.attenuationDistance.value=u.attenuationDistance,g.attenuationColor.value.copy(u.attenuationColor)),u.anisotropy>0&&(g.anisotropyVector.value.set(u.anisotropy*Math.cos(u.anisotropyRotation),u.anisotropy*Math.sin(u.anisotropyRotation)),u.anisotropyMap&&(g.anisotropyMap.value=u.anisotropyMap,n(u.anisotropyMap,g.anisotropyMapTransform))),g.specularIntensity.value=u.specularIntensity,g.specularColor.value.copy(u.specularColor),u.specularColorMap&&(g.specularColorMap.value=u.specularColorMap,n(u.specularColorMap,g.specularColorMapTransform)),u.specularIntensityMap&&(g.specularIntensityMap.value=u.specularIntensityMap,n(u.specularIntensityMap,g.specularIntensityMapTransform))}function x(g,u){u.matcap&&(g.matcap.value=u.matcap)}function b(g,u){let m=t.get(u).light;g.referencePosition.value.setFromMatrixPosition(m.matrixWorld),g.nearDistance.value=m.shadow.camera.near,g.farDistance.value=m.shadow.camera.far}return{refreshFogUniforms:i,refreshMaterialUniforms:s}}function iL(e,t,n,i){let s={},a={};function r(m,_){let y=_.program;i.uniformBlockBinding(m,y,s[m.id])}function o(m,_){let y=s[m.id];y===void 0&&(x(m),y=l(m),s[m.id]=y,m.addEventListener("dispose",g));let E=_.program;i.updateUBOMapping(m,E);let A=t.render.frame;a[m.id]!==A&&(c(m),a[m.id]=A)}function l(m){let _=e.createBuffer(),y=m.__size,E=m.usage;return e.bindBuffer(e.UNIFORM_BUFFER,_),e.bufferData(e.UNIFORM_BUFFER,y,E),e.bindBuffer(e.UNIFORM_BUFFER,null),_}function c(m){let _=s[m.id],y=m.uniforms,E=m.__cache;e.bindBuffer(e.UNIFORM_BUFFER,_);for(let A=0,v=y.length;A<v;A++){let S=y[A];if(Array.isArray(S))for(let L=0,N=S.length;L<N;L++)f(S[L],A,L,E);else f(S,A,0,E)}e.bindBuffer(e.UNIFORM_BUFFER,null)}function f(m,_,y,E){if(d(m,_,y,E)===!0){let A=m.__offset,v=m.value;if(Array.isArray(v)){let S=0;for(let L=0;L<v.length;L++){let N=v[L],O=b(N,!0);p(N,m.__data,S),S+=O.storage/Float32Array.BYTES_PER_ELEMENT}}else p(v,m.__data,0);e.bufferSubData(e.UNIFORM_BUFFER,A,m.__data)}}function p(m,_,y){typeof m=="number"||typeof m=="boolean"?_[y]=m:m.isMatrix3?(_[y]=m.elements[0],_[y+1]=m.elements[1],_[y+2]=m.elements[2],_[y+3]=0,_[y+4]=m.elements[3],_[y+5]=m.elements[4],_[y+6]=m.elements[5],_[y+7]=0,_[y+8]=m.elements[6],_[y+9]=m.elements[7],_[y+10]=m.elements[8],_[y+11]=0):ArrayBuffer.isView(m)?_.set(m.subarray(0,_.length-y),y):m.toArray(_,y)}function d(m,_,y,E){let A=m.value,v=_+"_"+y;if(Array.isArray(A)){E[v]===void 0&&(E[v]=[]);let S=E[v],L=!1;for(let N=0;N<A.length;N++)h(A[N],S,N)===!0&&(L=!0);return L}return h(A,E,v)}function h(m,_,y){if(_[y]===void 0)return typeof m=="number"||typeof m=="boolean"?_[y]=m:ArrayBuffer.isView(m)?_[y]=m.slice():_[y]=m.clone(),!0;{let E=_[y];if(typeof m=="number"||typeof m=="boolean"){if(E!==m)return _[y]=m,!0}else{if(ArrayBuffer.isView(m))return!0;if(E.equals(m)===!1)return E.copy(m),!0}}return!1}function x(m){let _=m.uniforms,y=0,E=16;for(let v=0,S=_.length;v<S;v++){let L=Array.isArray(_[v])?_[v]:[_[v]];for(let N=0,O=L.length;N<O;N++){let P=L[N],q=Array.isArray(P.value)?P.value:[P.value],R=Array.isArray(_[v])||Array.isArray(P.value),G=y;for(let F=0,at=q.length;F<at;F++){let z=q[F],nt=b(z,R),lt=y%E,bt=lt%nt.boundary,It=lt+bt;y+=bt,It!==0&&E-It<nt.storage&&(y+=E-It),F===0&&(G=y),y+=nt.storage}let B=P.type==="int"?Int32Array:P.type==="uint"?Uint32Array:Float32Array;P.__data=new B((y-G)/Float32Array.BYTES_PER_ELEMENT),P.__offset=G}}let A=y%E;return A>0&&(y+=E-A),m.__size=y,m.__cache={},this}function b(m,_){let y={boundary:0,storage:0};return typeof m=="number"||typeof m=="boolean"?(y.boundary=4,y.storage=4):m.isVector2?(y.boundary=8,y.storage=8):m.isVector3||m.isColor?(y.boundary=16,y.storage=12):m.isVector4?(y.boundary=16,y.storage=16):m.isMatrix3?(y.boundary=16,y.storage=48):m.isMatrix4?(y.boundary=16,y.storage=64):m.isTexture?Ft("WebGLRenderer: Texture samplers can not be part of an uniforms group."):ArrayBuffer.isView(m)?(y.boundary=16,y.storage=m.byteLength):Ft("WebGLRenderer: Unsupported uniform value type.",m),_===!0&&(y.boundary=16,y.storage=Math.ceil(y.storage/16)*16),y}function g(m){let _=m.target;_.removeEventListener("dispose",g),e.deleteBuffer(s[_.id]),delete s[_.id],delete a[_.id]}function u(){for(let m in s)e.deleteBuffer(s[m]);s={},a={}}return{bind:r,update:o,dispose:u}}function aL(){return Ms===null&&(Ms=new Bf(sL,16,16,Ja,Qi),Ms.name="DFG_LUT",Ms.minFilter=Xn,Ms.magFilter=Xn,Ms.wrapS=gs,Ms.wrapT=gs,Ms.generateMipmaps=!1,Ms.needsUpdate=!0),Ms}var SC,MC,wC,EC,TC,AC,CC,NC,RC,DC,LC,OC,UC,IC,PC,FC,BC,zC,HC,GC,kC,VC,XC,WC,qC,YC,ZC,KC,JC,QC,jC,$C,t3,e3,n3,i3,s3,a3,r3,o3,l3,c3,u3,d3,f3,h3,p3,m3,g3,v3,x3,_3,y3,b3,S3,M3,w3,E3,T3,A3,C3,N3,R3,D3,L3,O3,U3,I3,P3,F3,B3,z3,H3,G3,k3,V3,X3,W3,q3,Y3,Z3,K3,J3,Q3,j3,$3,tN,eN,nN,iN,sN,aN,rN,oN,lN,cN,uN,dN,fN,hN,pN,mN,gN,vN,xN,_N,yN,bN,SN,MN,wN,EN,TN,AN,CN,NN,RN,DN,LN,ON,UN,IN,PN,FN,BN,zN,HN,GN,kN,VN,XN,WN,qN,YN,ZN,KN,JN,QN,jN,$N,tR,Zt,xt,ws,Xh,eR,ow,du,zM,oR,lR,lw,cw,cR,uR,dR,qh,SR,uw,dw,fw,hw,pw,mw,VM,XM,WM,qM,YM,bv,Sv,Mv,_v,_l,dD,fD,JM,gD,Wh,SD,wD,TD,CD,RD,OD,Ev,Tv,GD,WD,qD,YD,ZD,aw,cu,yv,$D,tL,Av,Cv,eL,gw,sL,Ms,Yh,vw=Bi(()=>{xv();xv();SC=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,MC=`#ifdef USE_ALPHAHASH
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
#endif`,wC=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,EC=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,TC=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,AC=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,CC=`#ifdef USE_AOMAP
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
#endif`,NC=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,RC=`#ifdef USE_BATCHING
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
	vec4 getBatchingColor( const in float i ) {
		int size = textureSize( batchingColorTexture, 0 ).x;
		int j = int( i );
		int x = j % size;
		int y = j / size;
		return texelFetch( batchingColorTexture, ivec2( x, y ), 0 );
	}
#endif`,DC=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,LC=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,OC=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,UC=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,IC=`#ifdef USE_IRIDESCENCE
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
#endif`,PC=`#ifdef USE_BUMPMAP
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
#endif`,FC=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,BC=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,zC=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,HC=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,GC=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,kC=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,VC=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,XC=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	vColor = vec4( 1.0 );
#endif
#ifdef USE_COLOR_ALPHA
	vColor *= color;
#elif defined( USE_COLOR )
	vColor.rgb *= color;
#endif
#ifdef USE_INSTANCING_COLOR
	vColor.rgb *= instanceColor.rgb;
#endif
#ifdef USE_BATCHING_COLOR
	vColor *= getBatchingColor( getIndirectIndex( gl_DrawID ) );
#endif`,WC=`#define PI 3.141592653589793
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
#define inverseTransformDirection transformDirectionByInverseViewMatrix
vec3 transformNormalByInverseViewMatrix( in vec3 normal, in mat4 viewMatrix ) {
	return normalize( ( vec4( normal, 0.0 ) * viewMatrix ).xyz );
}
vec3 transformDirectionByInverseViewMatrix( in vec3 dir, in mat4 viewMatrix ) {
	return normalize( ( vec4( dir, 0.0 ) * viewMatrix ).xyz );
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
} // validated`,qC=`vec3 transformedNormal = objectNormal;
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
#endif`,YC=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,ZC=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,KC=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,JC=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,QC="gl_FragColor = linearToOutputTexel( gl_FragColor );",jC=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,$C=`#ifdef USE_ENVMAP
	#ifdef ENV_WORLDPOS
		vec3 cameraToFrag;
		if ( isOrthographic ) {
			cameraToFrag = normalize( vec3( - viewMatrix[ 0 ][ 2 ], - viewMatrix[ 1 ][ 2 ], - viewMatrix[ 2 ][ 2 ] ) );
		} else {
			cameraToFrag = normalize( vWorldPosition - cameraPosition );
		}
		vec3 worldNormal = transformNormalByInverseViewMatrix( normal, viewMatrix );
		#ifdef ENVMAP_MODE_REFLECTION
			vec3 reflectVec = reflect( cameraToFrag, worldNormal );
		#else
			vec3 reflectVec = refract( cameraToFrag, worldNormal, refractionRatio );
		#endif
	#else
		vec3 reflectVec = vReflect;
	#endif
	#ifdef ENVMAP_TYPE_CUBE
		vec4 envColor = textureCube( envMap, envMapRotation * reflectVec );
		#ifdef ENVMAP_BLENDING_MULTIPLY
			outgoingLight = mix( outgoingLight, outgoingLight * envColor.xyz, specularStrength * reflectivity );
		#elif defined( ENVMAP_BLENDING_MIX )
			outgoingLight = mix( outgoingLight, envColor.xyz, specularStrength * reflectivity );
		#elif defined( ENVMAP_BLENDING_ADD )
			outgoingLight += envColor.xyz * specularStrength * reflectivity;
		#endif
	#endif
#endif`,t3=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform mat3 envMapRotation;
	uniform samplerCube envMap;
	#ifdef ENVMAP_TYPE_PMREM
		float roughnessToMip( const in float roughness ) {
			float r = clamp( roughness, 0.0, 1.0 );
			return ENVMAP_MAX_LOD * r * ( 2.0 - r );
		}
	#endif
#endif`,e3=`#ifdef USE_ENVMAP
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
#endif`,n3=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,i3=`#ifdef USE_ENVMAP
	#ifdef ENV_WORLDPOS
		vWorldPosition = worldPosition.xyz;
	#else
		vec3 cameraToVertex;
		if ( isOrthographic ) {
			cameraToVertex = normalize( vec3( - viewMatrix[ 0 ][ 2 ], - viewMatrix[ 1 ][ 2 ], - viewMatrix[ 2 ][ 2 ] ) );
		} else {
			cameraToVertex = normalize( worldPosition.xyz - cameraPosition );
		}
		vec3 worldNormal = transformNormalByInverseViewMatrix( transformedNormal, viewMatrix );
		#ifdef ENVMAP_MODE_REFLECTION
			vReflect = reflect( cameraToVertex, worldNormal );
		#else
			vReflect = refract( cameraToVertex, worldNormal, refractionRatio );
		#endif
	#endif
#endif`,s3=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,a3=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,r3=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,o3=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,l3=`#ifdef USE_GRADIENTMAP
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
}`,c3=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,u3=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,d3=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,f3=`uniform bool receiveShadow;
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
	vec3 worldNormal = transformNormalByInverseViewMatrix( normal, viewMatrix );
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
#if NUM_SUN_LIGHTS > 0
	struct SunLight {
		vec3 direction;
		vec3 color;
	};
	uniform SunLight sunLights[ NUM_SUN_LIGHTS ];
	void getSunLightInfo( const in SunLight sunLight, out IncidentLight light ) {
		light.color = sunLight.color;
		light.direction = sunLight.direction;
		light.visible = true;
	}
#endif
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
#endif
#include <lightprobes_pars_fragment>`,h3=`#ifdef USE_ENVMAP
	vec3 getIBLIrradiance( const in vec3 normal ) {
		#ifdef ENVMAP_TYPE_PMREM
			vec3 worldNormal = transformNormalByInverseViewMatrix( normal, viewMatrix );
			vec4 envMapColor = textureLod( envMap, envMapRotation * worldNormal, ENVMAP_MAX_LOD );
			return PI * envMapColor.rgb * envMapIntensity;
		#else
			return vec3( 0.0 );
		#endif
	}
	vec3 getIBLRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness ) {
		#ifdef ENVMAP_TYPE_PMREM
			vec3 reflectVec = reflect( - viewDir, normal );
			reflectVec = normalize( mix( reflectVec, normal, pow4( roughness ) ) );
			reflectVec = transformDirectionByInverseViewMatrix( reflectVec, viewMatrix );
			vec4 envMapColor = textureLod( envMap, envMapRotation * reflectVec, roughnessToMip( roughness ) );
			return envMapColor.rgb * envMapIntensity;
		#else
			return vec3( 0.0 );
		#endif
	}
	#ifdef USE_RETROREFLECTION
		vec3 getIBLRetroRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness ) {
			#ifdef ENVMAP_TYPE_PMREM
				vec3 retroVec = normalize( mix( viewDir, normal, pow4( roughness ) ) );
				retroVec = transformDirectionByInverseViewMatrix( retroVec, viewMatrix );
				vec4 envMapColor = textureLod( envMap, envMapRotation * retroVec, roughnessToMip( roughness ) );
				return envMapColor.rgb * envMapIntensity;
			#else
				return vec3( 0.0 );
			#endif
		}
	#endif
	#ifdef USE_ANISOTROPY
		vec3 getIBLAnisotropyRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness, const in vec3 bitangent, const in float anisotropy ) {
			#ifdef ENVMAP_TYPE_PMREM
				vec3 bentNormal = cross( bitangent, viewDir );
				bentNormal = normalize( cross( bentNormal, bitangent ) );
				bentNormal = normalize( mix( bentNormal, normal, pow2( pow2( 1.0 - anisotropy * ( 1.0 - roughness ) ) ) ) );
				return getIBLRadiance( viewDir, bentNormal, roughness );
			#else
				return vec3( 0.0 );
			#endif
		}
		#ifdef USE_RETROREFLECTION
			vec3 getIBLAnisotropyRetroRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness, const in vec3 bitangent, const in float anisotropy ) {
				#ifdef ENVMAP_TYPE_PMREM
					vec3 bentNormal = cross( bitangent, viewDir );
					bentNormal = normalize( cross( bentNormal, bitangent ) );
					bentNormal = normalize( mix( bentNormal, normal, pow2( pow2( 1.0 - anisotropy * ( 1.0 - roughness ) ) ) ) );
					return getIBLRetroRadiance( viewDir, bentNormal, roughness );
				#else
					return vec3( 0.0 );
				#endif
			}
		#endif
	#endif
#endif`,p3=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,m3=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,g3=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,v3=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,x3=`PhysicalMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.diffuseContribution = diffuseColor.rgb * ( 1.0 - metalnessFactor );
material.metalness = metalnessFactor;
vec3 dxy = max( abs( dFdx( nonPerturbedNormal ) ), abs( dFdy( nonPerturbedNormal ) ) );
float geometryRoughness = max( max( dxy.x, dxy.y ), dxy.z );
material.roughness = max( roughnessFactor, 0.045 );
material.roughness += geometryRoughness;
material.roughness = min( material.roughness, 1.0 );
#ifdef USE_DIFFUSE_ROUGHNESS
	float diffuseRoughnessFactor = diffuseRoughness;
	#ifdef USE_DIFFUSE_ROUGHNESSMAP
		diffuseRoughnessFactor *= texture2D( diffuseRoughnessMap, vDiffuseRoughnessMapUv ).r;
	#endif
	material.diffuseRoughness = saturate( diffuseRoughnessFactor );
#endif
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
	material.specularColor = min( pow2( ( material.ior - 1.0 ) / ( material.ior + 1.0 ) ) * specularColorFactor, vec3( 1.0 ) ) * specularIntensityFactor;
	material.specularColorBlended = mix( material.specularColor, diffuseColor.rgb, metalnessFactor );
#else
	material.specularColor = vec3( 0.04 );
	material.specularColorBlended = mix( material.specularColor, diffuseColor.rgb, metalnessFactor );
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
	material.clearcoat = saturate( material.clearcoat );	material.clearcoatRoughness = max( material.clearcoatRoughness, 0.045 );
	material.clearcoatRoughness += geometryRoughness;
	material.clearcoatRoughness = min( material.clearcoatRoughness, 1.0 );
#endif
#ifdef USE_DISPERSION
	material.dispersion = dispersion;
#endif
#ifdef USE_RETROREFLECTION
	material.retroreflectivity = retroreflectivity;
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
	material.sheenRoughness = clamp( sheenRoughness, 0.0001, 1.0 );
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
#endif`,_3=`uniform sampler2D dfgLUT;
struct PhysicalMaterial {
	vec3 diffuseColor;
	vec3 diffuseContribution;
	vec3 specularColor;
	vec3 specularColorBlended;
	float roughness;
	float metalness;
	float specularF90;
	float dispersion;
	vec2 dfg;
	vec3 multiScatteringCompensation;
	#ifdef USE_DIFFUSE_ROUGHNESS
		float diffuseRoughness;
	#endif
	#ifdef USE_RETROREFLECTION
		float retroreflectivity;
	#endif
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
		vec3 iridescenceF0Dielectric;
		vec3 iridescenceF0Metallic;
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
#ifdef USE_DIFFUSE_ROUGHNESS
	const float EON_EPSILON = 1e-7;
	float FON_DirectionalAlbedo( const in float mu, const in float roughness, const in float A ) {
		float muComp = 1.0 - mu;
		float gOverPi = muComp * ( 0.0571085289 + muComp * ( 0.491881867 + muComp * ( - 0.332181442 + muComp * 0.0714429953 ) ) );
		return A * ( 1.0 + roughness * gOverPi );
	}
	vec3 BRDF_EON( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in vec3 diffuseColor, const in float roughness ) {
		vec3 rho = saturate( diffuseColor );
		if ( roughness <= EON_EPSILON ) return BRDF_Lambert( rho );
		float dotNL = saturate( dot( normal, lightDir ) );
		float dotNV = saturate( dot( normal, viewDir ) );
		float s = dot( lightDir, viewDir ) - dotNL * dotNV;
		float sOverT = ( s > 0.0 ) ? s / max( max( dotNL, dotNV ), EON_EPSILON ) : s;
		float A = 1.0 / ( 1.0 + ( 0.5 - 2.0 / ( 3.0 * PI ) ) * roughness );
		vec3 singleScatter = rho * RECIPROCAL_PI * A * ( 1.0 + roughness * sOverT );
		float averageAlbedo = A * ( 1.0 + ( 2.0 / 3.0 - 28.0 / ( 15.0 * PI ) ) * roughness );
		float albedoV = FON_DirectionalAlbedo( dotNV, roughness, A );
		float albedoL = FON_DirectionalAlbedo( dotNL, roughness, A );
		vec3 rhoMultiScatter = rho * rho * averageAlbedo / max( vec3( EON_EPSILON ), vec3( 1.0 ) - rho * ( 1.0 - averageAlbedo ) );
		vec3 multiScatter = rhoMultiScatter * RECIPROCAL_PI
			* max( EON_EPSILON, 1.0 - albedoV )
			* max( EON_EPSILON, 1.0 - albedoL )
			/ max( EON_EPSILON, 1.0 - averageAlbedo );
		return singleScatter + multiScatter;
	}
	vec3 EON_DirectionalAlbedo( const in vec3 diffuseColor, const in float roughness, const in float dotNV ) {
		vec3 rho = saturate( diffuseColor );
		if ( roughness <= EON_EPSILON ) return rho;
		float A = 1.0 / ( 1.0 + ( 0.5 - 2.0 / ( 3.0 * PI ) ) * roughness );
		float directionalAlbedo = FON_DirectionalAlbedo( dotNV, roughness, A );
		float averageAlbedo = A * ( 1.0 + ( 2.0 / 3.0 - 28.0 / ( 15.0 * PI ) ) * roughness );
		vec3 rhoMultiScatter = rho * rho * averageAlbedo / max( vec3( EON_EPSILON ), vec3( 1.0 ) - rho * ( 1.0 - averageAlbedo ) );
		return rho * directionalAlbedo + rhoMultiScatter * ( 1.0 - directionalAlbedo );
	}
#endif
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
		return 0.5 / max( gv + gl, EPSILON );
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
		float roughness = max( material.clearcoatRoughness, 0.045 );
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
	vec3 f0 = material.specularColorBlended;
	float f90 = material.specularF90;
	float roughness = max( material.roughness, 0.045 );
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
		float alphaT = max( material.alphaT, alpha );
		float V = V_GGX_SmithCorrelated_Anisotropic( alphaT, alpha, dotTV, dotBV, dotTL, dotBL, dotNV, dotNL );
		float D = D_GGX_Anisotropic( alphaT, alpha, dotNH, dotTH, dotBH );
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
	mat3 mat = mInv * transpose( mat3( T1, T2, N ) );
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
	float rInv = 1.0 / ( roughness + 0.1 );
	float a = -1.9362 + 1.0678 * roughness + 0.4573 * r2 - 0.8469 * rInv;
	float b = -0.6014 + 0.5538 * roughness - 0.4670 * r2 - 0.1255 * rInv;
	float DG = exp( a * dotNV + b );
	return saturate( DG );
}
vec3 EnvironmentBRDF( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float roughness ) {
	float dotNV = saturate( dot( normal, viewDir ) );
	vec2 fab = texture2D( dfgLUT, vec2( roughness, dotNV ) ).rg;
	return specularColor * fab.x + specularF90 * fab.y;
}
#ifdef USE_IRIDESCENCE
void computeMultiscatteringIridescence( const in vec2 fab, const in vec3 specularColor, const in float specularF90, const in float iridescence, const in vec3 iridescenceF0, inout vec3 singleScatter, inout vec3 multiScatter ) {
#else
void computeMultiscattering( const in vec2 fab, const in vec3 specularColor, const in float specularF90, inout vec3 singleScatter, inout vec3 multiScatter ) {
#endif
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
		vec3 fresnel = ( material.specularColorBlended * t2.x + ( material.specularF90 - material.specularColorBlended ) * t2.y );
		reflectedLight.directSpecular += lightColor * fresnel * LTC_Evaluate( normal, viewDir, position, mInv, rectCoords );
		reflectedLight.directDiffuse += lightColor * material.diffuseContribution * LTC_Evaluate( normal, viewDir, position, mat3( 1.0 ), rectCoords );
		#ifdef USE_CLEARCOAT
			vec3 Ncc = geometryClearcoatNormal;
			vec2 uvClearcoat = LTC_Uv( Ncc, viewDir, material.clearcoatRoughness );
			vec4 t1Clearcoat = texture2D( ltc_1, uvClearcoat );
			vec4 t2Clearcoat = texture2D( ltc_2, uvClearcoat );
			mat3 mInvClearcoat = mat3(
				vec3( t1Clearcoat.x, 0, t1Clearcoat.y ),
				vec3(             0, 1,             0 ),
				vec3( t1Clearcoat.z, 0, t1Clearcoat.w )
			);
			vec3 fresnelClearcoat = material.clearcoatF0 * t2Clearcoat.x + ( material.clearcoatF90 - material.clearcoatF0 ) * t2Clearcoat.y;
			clearcoatSpecularDirect += lightColor * fresnelClearcoat * LTC_Evaluate( Ncc, viewDir, position, mInvClearcoat, rectCoords );
		#endif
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
 
 		float sheenAlbedoV = IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
 		float sheenAlbedoL = IBLSheenBRDF( geometryNormal, directLight.direction, material.sheenRoughness );
 
 		float sheenEnergyComp = 1.0 - max3( material.sheenColor ) * max( sheenAlbedoV, sheenAlbedoL );
 
 		irradiance *= sheenEnergyComp;
 
 	#endif
	vec3 specularBRDF = BRDF_GGX( directLight.direction, geometryViewDir, geometryNormal, material );
	#ifdef USE_RETROREFLECTION
		vec3 retroViewDir = reflect( - geometryViewDir, geometryNormal );
		vec3 retroSpecularBRDF = BRDF_GGX( directLight.direction, retroViewDir, geometryNormal, material );
		specularBRDF = mix( specularBRDF, retroSpecularBRDF, saturate( material.retroreflectivity ) );
	#endif
	reflectedLight.directSpecular += irradiance * specularBRDF * material.multiScatteringCompensation;
	vec3 halfDir = normalize( directLight.direction + geometryViewDir );
	float dotVH = saturate( dot( geometryViewDir, halfDir ) );
	vec3 F = F_Schlick( material.specularColor, material.specularF90, dotVH );
	#ifdef USE_RETROREFLECTION
		vec3 retroHalfDir = normalize( directLight.direction + retroViewDir );
		float dotRetroVH = saturate( dot( retroViewDir, retroHalfDir ) );
		vec3 retroF = F_Schlick( material.specularColor, material.specularF90, dotRetroVH );
		F = mix( F, retroF, saturate( material.retroreflectivity ) );
	#endif
	#ifdef USE_DIFFUSE_ROUGHNESS
		vec3 diffuseBRDF = BRDF_EON( directLight.direction, geometryViewDir, geometryNormal, material.diffuseColor, material.diffuseRoughness ) * ( 1.0 - material.metalness );
	#else
		vec3 diffuseBRDF = BRDF_Lambert( material.diffuseContribution );
	#endif
	reflectedLight.directDiffuse += irradiance * diffuseBRDF * ( 1.0 - F );
}
void RE_IndirectDiffuse_Physical( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
	vec3 singleScattering = vec3( 0.0 );
	vec3 multiScattering = vec3( 0.0 );
	#ifdef USE_IRIDESCENCE
		computeMultiscatteringIridescence( material.dfg, material.specularColor, material.specularF90, material.iridescence, material.iridescenceF0Dielectric, singleScattering, multiScattering );
	#else
		computeMultiscattering( material.dfg, material.specularColor, material.specularF90, singleScattering, multiScattering );
	#endif
	#ifdef USE_DIFFUSE_ROUGHNESS
		float dotNV = saturate( dot( geometryNormal, geometryViewDir ) );
		vec3 diffuseAlbedo = EON_DirectionalAlbedo( material.diffuseColor, material.diffuseRoughness, dotNV ) * ( 1.0 - material.metalness );
		vec3 diffuse = irradiance * RECIPROCAL_PI * diffuseAlbedo * ( 1.0 - singleScattering - multiScattering );
	#else
		vec3 diffuse = irradiance * BRDF_Lambert( material.diffuseContribution ) * ( 1.0 - singleScattering - multiScattering );
	#endif
	#ifdef USE_SHEEN
		float sheenAlbedo = IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
		sheenSpecularIndirect += irradiance * material.sheenColor * sheenAlbedo * RECIPROCAL_PI;
		float sheenEnergyComp = 1.0 - max3( material.sheenColor ) * sheenAlbedo;
		diffuse *= sheenEnergyComp;
	#endif
	reflectedLight.indirectDiffuse += diffuse;
}
void RE_IndirectSpecular_Physical( const in vec3 radiance, const in vec3 irradiance, const in vec3 clearcoatRadiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight) {
	#ifdef USE_CLEARCOAT
		clearcoatSpecularIndirect += clearcoatRadiance * EnvironmentBRDF( geometryClearcoatNormal, geometryViewDir, material.clearcoatF0, material.clearcoatF90, material.clearcoatRoughness );
	#endif
	#ifdef USE_SHEEN
		sheenSpecularIndirect += irradiance * material.sheenColor * IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness ) * RECIPROCAL_PI;
 	#endif
	vec3 singleScatteringDielectric = vec3( 0.0 );
	vec3 multiScatteringDielectric = vec3( 0.0 );
	vec3 singleScatteringMetallic = vec3( 0.0 );
	vec3 multiScatteringMetallic = vec3( 0.0 );
	#ifdef USE_IRIDESCENCE
		computeMultiscatteringIridescence( material.dfg, material.specularColor, material.specularF90, material.iridescence, material.iridescenceF0Dielectric, singleScatteringDielectric, multiScatteringDielectric );
		computeMultiscatteringIridescence( material.dfg, material.diffuseColor, material.specularF90, material.iridescence, material.iridescenceF0Metallic, singleScatteringMetallic, multiScatteringMetallic );
	#else
		computeMultiscattering( material.dfg, material.specularColor, material.specularF90, singleScatteringDielectric, multiScatteringDielectric );
		computeMultiscattering( material.dfg, material.diffuseColor, material.specularF90, singleScatteringMetallic, multiScatteringMetallic );
	#endif
	vec3 singleScattering = mix( singleScatteringDielectric, singleScatteringMetallic, material.metalness );
	vec3 multiScattering = mix( multiScatteringDielectric, multiScatteringMetallic, material.metalness );
	vec3 totalScatteringDielectric = singleScatteringDielectric + multiScatteringDielectric;
	#ifdef USE_DIFFUSE_ROUGHNESS
		float dotNV = saturate( dot( geometryNormal, geometryViewDir ) );
		vec3 diffuse = EON_DirectionalAlbedo( material.diffuseColor, material.diffuseRoughness, dotNV ) * ( 1.0 - material.metalness ) * ( 1.0 - totalScatteringDielectric );
	#else
		vec3 diffuse = material.diffuseContribution * ( 1.0 - totalScatteringDielectric );
	#endif
	vec3 cosineWeightedIrradiance = irradiance * RECIPROCAL_PI;
	vec3 indirectSpecular = radiance * singleScattering;
	indirectSpecular += multiScattering * cosineWeightedIrradiance;
	vec3 indirectDiffuse = diffuse * cosineWeightedIrradiance;
	#ifdef USE_SHEEN
		float sheenAlbedo = IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
		float sheenEnergyComp = 1.0 - max3( material.sheenColor ) * sheenAlbedo;
		indirectSpecular *= sheenEnergyComp;
		indirectDiffuse *= sheenEnergyComp;
	#endif
	reflectedLight.indirectSpecular += indirectSpecular;
	reflectedLight.indirectDiffuse += indirectDiffuse;
}
#define RE_Direct				RE_Direct_Physical
#define RE_Direct_RectArea		RE_Direct_RectArea_Physical
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Physical
#define RE_IndirectSpecular		RE_IndirectSpecular_Physical
float computeSpecularOcclusion( const in float dotNV, const in float ambientOcclusion, const in float roughness ) {
	return saturate( pow( dotNV + ambientOcclusion, exp2( - 16.0 * roughness - 1.0 ) ) - 1.0 + ambientOcclusion );
}`,y3=`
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
		vec3 iridescenceFresnelDielectric = evalIridescence( 1.0, material.iridescenceIOR, dotNVi, material.iridescenceThickness, material.specularColor );
		vec3 iridescenceFresnelMetallic = evalIridescence( 1.0, material.iridescenceIOR, dotNVi, material.iridescenceThickness, material.diffuseColor );
		material.iridescenceFresnel = mix( iridescenceFresnelDielectric, iridescenceFresnelMetallic, material.metalness );
		material.iridescenceF0Dielectric = Schlick_to_F0( iridescenceFresnelDielectric, 1.0, dotNVi );
		material.iridescenceF0Metallic = Schlick_to_F0( iridescenceFresnelMetallic, 1.0, dotNVi );
	}
#endif
#ifdef STANDARD
	float dotNVms = saturate( dot( geometryNormal, geometryViewDir ) );
	material.dfg = texture2D( dfgLUT, vec2( material.roughness, dotNVms ) ).rg;
	#if ( NUM_SUN_LIGHTS > 0 || NUM_DIR_LIGHTS > 0 || NUM_POINT_LIGHTS > 0 || NUM_SPOT_LIGHTS > 0 )
		float EssMs = material.dfg.x + material.dfg.y;
		material.multiScatteringCompensation = 1.0 + material.specularColorBlended * ( 1.0 / EssMs - 1.0 );
	#endif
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
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_POINT_LIGHT_SHADOWS ) && ( defined( SHADOWMAP_TYPE_PCF ) || defined( SHADOWMAP_TYPE_BASIC ) )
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
#if ( NUM_SUN_LIGHTS > 0 ) && defined( RE_Direct )
	SunLight sunLight;
	#if defined( USE_SHADOWMAP ) && NUM_SUN_LIGHT_SHADOWS > 0
	SunLightShadow sunLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SUN_LIGHTS; i ++ ) {
		sunLight = sunLights[ i ];
		getSunLightInfo( sunLight, directLight );
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_SUN_LIGHT_SHADOWS )
		sunLightShadow = sunLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getSunShadow( sunShadowMap[ i ], sunLightShadow, UNROLLED_LOOP_INDEX ) : 1.0;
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
	#if NUM_LIGHT_PROBE_GRIDS > 0
		vec3 probeWorldPos = ( ( vec4( geometryPosition, 1.0 ) - viewMatrix[ 3 ] ) * viewMatrix ).xyz;
		vec3 probeWorldNormal = transformNormalByInverseViewMatrix( geometryNormal, viewMatrix );
		int probeGrid = - 1;
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_LIGHT_PROBE_GRIDS; i ++ ) {
			if ( isInsideLightProbeGrid( probeWorldPos, probeWorldNormal, probesMin[ i ], probesMax[ i ], probesResolution[ i ] ) ) probeGrid = UNROLLED_LOOP_INDEX;
		}
		#pragma unroll_loop_end
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_LIGHT_PROBE_GRIDS; i ++ ) {
			if ( probeGrid == UNROLLED_LOOP_INDEX ) irradiance += getLightProbeGridIrradiance( probesSH[ i ], probesMin[ i ], probesMax[ i ], probesResolution[ i ], probeWorldPos, probeWorldNormal );
		}
		#pragma unroll_loop_end
	#endif
#endif
#if defined( RE_IndirectSpecular )
	vec3 radiance = vec3( 0.0 );
	vec3 clearcoatRadiance = vec3( 0.0 );
#endif`,b3=`#if defined( RE_IndirectDiffuse )
	#ifdef USE_LIGHTMAP
		vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );
		vec3 lightMapIrradiance = lightMapTexel.rgb * lightMapIntensity;
		irradiance += lightMapIrradiance;
	#endif
	#if defined( USE_ENVMAP ) && defined( ENVMAP_TYPE_PMREM )
		#if defined( STANDARD ) || defined( LAMBERT ) || defined( PHONG )
			iblIrradiance += getIBLIrradiance( geometryNormal );
		#endif
	#endif
#endif
#if defined( USE_ENVMAP ) && defined( RE_IndirectSpecular )
	#ifdef USE_ANISOTROPY
		vec3 iblRadiance = getIBLAnisotropyRadiance( geometryViewDir, geometryNormal, material.roughness, material.anisotropyB, material.anisotropy );
	#else
		vec3 iblRadiance = getIBLRadiance( geometryViewDir, geometryNormal, material.roughness );
	#endif
	#ifdef USE_RETROREFLECTION
		#ifdef USE_ANISOTROPY
			vec3 retroIBLRadiance = getIBLAnisotropyRetroRadiance( geometryViewDir, geometryNormal, material.roughness, material.anisotropyB, material.anisotropy );
		#else
			vec3 retroIBLRadiance = getIBLRetroRadiance( geometryViewDir, geometryNormal, material.roughness );
		#endif
		iblRadiance = mix( iblRadiance, retroIBLRadiance, saturate( material.retroreflectivity ) );
	#endif
	radiance += iblRadiance;
	#ifdef USE_CLEARCOAT
		clearcoatRadiance += getIBLRadiance( geometryViewDir, geometryClearcoatNormal, material.clearcoatRoughness );
	#endif
#endif`,S3=`#if defined( RE_IndirectDiffuse )
	#if defined( LAMBERT ) || defined( PHONG )
		irradiance += iblIrradiance;
	#endif
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,M3=`#if NUM_LIGHT_PROBE_GRIDS > 0
uniform highp sampler3D probesSH[ NUM_LIGHT_PROBE_GRIDS ];
uniform vec3 probesMin[ NUM_LIGHT_PROBE_GRIDS ];
uniform vec3 probesMax[ NUM_LIGHT_PROBE_GRIDS ];
uniform vec3 probesResolution[ NUM_LIGHT_PROBE_GRIDS ];
bool isInsideLightProbeGrid( vec3 worldPos, vec3 worldNormal, vec3 probesMin, vec3 probesMax, vec3 probesResolution ) {
	vec3 spacing = ( probesMax - probesMin ) / probesResolution;
	vec3 samplePos = worldPos + worldNormal * spacing * 0.5;
	vec3 margin = spacing * 0.01;
	return all( greaterThanEqual( samplePos, probesMin - margin ) ) && all( lessThanEqual( samplePos, probesMax + margin ) );
}
vec3 getLightProbeGridIrradiance( highp sampler3D probesSH, vec3 probesMin, vec3 probesMax, vec3 probesResolution, vec3 worldPos, vec3 worldNormal ) {
	vec3 res = probesResolution;
	vec3 gridRange = probesMax - probesMin;
	vec3 probeSpacing = gridRange / res;
	vec3 samplePos = worldPos + worldNormal * probeSpacing * 0.5;
	vec3 uvw = clamp( ( samplePos - probesMin ) / gridRange, 0.5 / res, 1.0 - 0.5 / res );
	float nz          = res.z;
	float paddedSlices = nz + 2.0;
	float atlasDepth  = 7.0 * paddedSlices;
	float uvZBase     = uvw.z * nz + 1.0;
	vec4 s0 = texture( probesSH, vec3( uvw.xy, ( uvZBase                       ) / atlasDepth ) );
	vec4 s1 = texture( probesSH, vec3( uvw.xy, ( uvZBase +       paddedSlices   ) / atlasDepth ) );
	vec4 s2 = texture( probesSH, vec3( uvw.xy, ( uvZBase + 2.0 * paddedSlices   ) / atlasDepth ) );
	vec4 s3 = texture( probesSH, vec3( uvw.xy, ( uvZBase + 3.0 * paddedSlices   ) / atlasDepth ) );
	vec4 s4 = texture( probesSH, vec3( uvw.xy, ( uvZBase + 4.0 * paddedSlices   ) / atlasDepth ) );
	vec4 s5 = texture( probesSH, vec3( uvw.xy, ( uvZBase + 5.0 * paddedSlices   ) / atlasDepth ) );
	vec4 s6 = texture( probesSH, vec3( uvw.xy, ( uvZBase + 6.0 * paddedSlices   ) / atlasDepth ) );
	vec3 c0 = s0.xyz;
	vec3 c1 = vec3( s0.w, s1.xy );
	vec3 c2 = vec3( s1.zw, s2.x );
	vec3 c3 = s2.yzw;
	vec3 c4 = s3.xyz;
	vec3 c5 = vec3( s3.w, s4.xy );
	vec3 c6 = vec3( s4.zw, s5.x );
	vec3 c7 = s5.yzw;
	vec3 c8 = s6.xyz;
	float x = worldNormal.x, y = worldNormal.y, z = worldNormal.z;
	vec3 result = c0 * 0.886227;
	result += c1 * 2.0 * 0.511664 * y;
	result += c2 * 2.0 * 0.511664 * z;
	result += c3 * 2.0 * 0.511664 * x;
	result += c4 * 2.0 * 0.429043 * x * y;
	result += c5 * 2.0 * 0.429043 * y * z;
	result += c6 * ( 0.743125 * z * z - 0.247708 );
	result += c7 * 2.0 * 0.429043 * x * z;
	result += c8 * 0.429043 * ( x * x - y * y );
	return max( result, vec3( 0.0 ) );
}
#endif`,w3=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,E3=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,T3=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,A3=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,C3=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,N3=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,R3=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,D3=`#if defined( USE_POINTS_UV )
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
#endif`,L3=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,O3=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,U3=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,I3=`#if defined( USE_MORPHCOLORS )
	#if defined( USE_COLOR_ALPHA )
		vColor *= morphTargetBaseInfluence;
	#elif defined( USE_COLOR )
		vColor.rgb *= morphTargetBaseInfluence;
	#endif
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor.rgb += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,P3=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,F3=`#ifdef USE_MORPHTARGETS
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
#endif`,B3=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,z3=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
	#ifdef DOUBLE_SIDED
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
	#ifdef DOUBLE_SIDED
		tbn2[0] *= faceDirection;
		tbn2[1] *= faceDirection;
	#endif
#endif
vec3 nonPerturbedNormal = normal;`,H3=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
	#if defined( USE_PACKED_NORMALMAP )
		mapN = vec3( mapN.xy, sqrt( saturate( 1.0 - dot( mapN.xy, mapN.xy ) ) ) );
	#endif
	mapN.xy *= normalScale;
	normal = normalize( tbn * mapN );
#elif defined( USE_BUMPMAP )
	normal = perturbNormalArb( - vViewPosition, normal, dHdxy_fwd(), faceDirection );
#endif`,G3=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,k3=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,V3=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
		#ifdef FLIP_SIDED
			vBitangent = - vBitangent;
		#endif
	#endif
#endif`,X3=`#ifdef USE_NORMALMAP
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
#endif`,W3=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,q3=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,Y3=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,Z3=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,K3=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,J3=`vec3 packNormalToRGB( const in vec3 normal ) {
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
	#ifdef USE_REVERSED_DEPTH_BUFFER
	
		return depth * ( far - near ) - far;
	#else
		return depth * ( near - far ) - near;
	#endif
}
float viewZToPerspectiveDepth( const in float viewZ, const in float near, const in float far ) {
	return ( ( near + viewZ ) * far ) / ( ( far - near ) * viewZ );
}
float perspectiveDepthToViewZ( const in float depth, const in float near, const in float far ) {
	
	#ifdef USE_REVERSED_DEPTH_BUFFER
		return ( near * far ) / ( ( near - far ) * depth - near );
	#else
		return ( near * far ) / ( ( far - near ) * depth - far );
	#endif
}`,Q3=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,j3=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,$3=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,tN=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,eN=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,nN=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,iN=`#if NUM_SPOT_LIGHT_COORDS > 0
	varying vec4 vSpotLightCoord[ NUM_SPOT_LIGHT_COORDS ];
#endif
#if NUM_SPOT_LIGHT_MAPS > 0
	uniform sampler2D spotLightMap[ NUM_SPOT_LIGHT_MAPS ];
#endif
#ifdef USE_SHADOWMAP
	#if NUM_SUN_LIGHT_SHADOWS > 0
		#define SUN_LIGHT_CASCADES 2
		#if defined( SHADOWMAP_TYPE_PCF )
			uniform sampler2DShadow sunShadowMap[ NUM_SUN_LIGHT_SHADOWS ];
		#else
			uniform sampler2D sunShadowMap[ NUM_SUN_LIGHT_SHADOWS ];
		#endif
		uniform mat4 sunShadowMatrix[ NUM_SUN_LIGHT_SHADOWS * SUN_LIGHT_CASCADES ];
		uniform vec4 sunShadowCascade[ NUM_SUN_LIGHT_SHADOWS * SUN_LIGHT_CASCADES ];
		varying vec4 vSunShadowWorldPosition;
		varying vec3 vSunShadowWorldNormal;
		struct SunLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform SunLightShadow sunLightShadows[ NUM_SUN_LIGHT_SHADOWS ];
	#endif
	#if NUM_DIR_LIGHT_SHADOWS > 0
		#if defined( SHADOWMAP_TYPE_PCF )
			uniform sampler2DShadow directionalShadowMap[ NUM_DIR_LIGHT_SHADOWS ];
		#else
			uniform sampler2D directionalShadowMap[ NUM_DIR_LIGHT_SHADOWS ];
		#endif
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
		#if defined( SHADOWMAP_TYPE_PCF )
			uniform sampler2DShadow spotShadowMap[ NUM_SPOT_LIGHT_SHADOWS ];
		#else
			uniform sampler2D spotShadowMap[ NUM_SPOT_LIGHT_SHADOWS ];
		#endif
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
		#if defined( SHADOWMAP_TYPE_PCF )
			uniform samplerCubeShadow pointShadowMap[ NUM_POINT_LIGHT_SHADOWS ];
		#elif defined( SHADOWMAP_TYPE_BASIC )
			uniform samplerCube pointShadowMap[ NUM_POINT_LIGHT_SHADOWS ];
		#endif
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
	#if defined( SHADOWMAP_TYPE_PCF )
		float interleavedGradientNoise( vec2 position ) {
			return fract( 52.9829189 * fract( dot( position, vec2( 0.06711056, 0.00583715 ) ) ) );
		}
		vec2 vogelDiskSample( int sampleIndex, int samplesCount, float phi ) {
			const float goldenAngle = 2.399963229728653;
			float r = sqrt( ( float( sampleIndex ) + 0.5 ) / float( samplesCount ) );
			float theta = float( sampleIndex ) * goldenAngle + phi;
			return vec2( cos( theta ), sin( theta ) ) * r;
		}
	#endif
	#if defined( SHADOWMAP_TYPE_PCF )
		float getShadow( sampler2DShadow shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord ) {
			float shadow = 1.0;
			shadowCoord.xyz /= shadowCoord.w;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				shadowCoord.z -= shadowBias;
			#else
				shadowCoord.z += shadowBias;
			#endif
			bool inFrustum = shadowCoord.x >= 0.0 && shadowCoord.x <= 1.0 && shadowCoord.y >= 0.0 && shadowCoord.y <= 1.0;
			bool frustumTest = inFrustum && shadowCoord.z <= 1.0;
			if ( frustumTest ) {
				vec2 texelSize = vec2( 1.0 ) / shadowMapSize;
				vec2 radius = shadowRadius * texelSize;
				float phi = interleavedGradientNoise( gl_FragCoord.xy ) * PI2;
				shadow = (
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 0, 5, phi ) * radius, shadowCoord.z ) ) +
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 1, 5, phi ) * radius, shadowCoord.z ) ) +
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 2, 5, phi ) * radius, shadowCoord.z ) ) +
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 3, 5, phi ) * radius, shadowCoord.z ) ) +
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 4, 5, phi ) * radius, shadowCoord.z ) )
				) * 0.2;
			}
			return mix( 1.0, shadow, shadowIntensity );
		}
	#elif defined( SHADOWMAP_TYPE_VSM )
		float getShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord ) {
			float shadow = 1.0;
			shadowCoord.xyz /= shadowCoord.w;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				shadowCoord.z -= shadowBias;
			#else
				shadowCoord.z += shadowBias;
			#endif
			bool inFrustum = shadowCoord.x >= 0.0 && shadowCoord.x <= 1.0 && shadowCoord.y >= 0.0 && shadowCoord.y <= 1.0;
			bool frustumTest = inFrustum && shadowCoord.z <= 1.0;
			if ( frustumTest ) {
				vec2 distribution = texture2D( shadowMap, shadowCoord.xy ).rg;
				float mean = distribution.x;
				float variance = distribution.y * distribution.y;
				#ifdef USE_REVERSED_DEPTH_BUFFER
					float hard_shadow = step( mean, shadowCoord.z );
				#else
					float hard_shadow = step( shadowCoord.z, mean );
				#endif
				
				if ( hard_shadow == 1.0 ) {
					shadow = 1.0;
				} else {
					variance = max( variance, 0.0000001 );
					float d = shadowCoord.z - mean;
					float p_max = variance / ( variance + d * d );
					p_max = clamp( ( p_max - 0.3 ) / 0.65, 0.0, 1.0 );
					shadow = max( hard_shadow, p_max );
				}
			}
			return mix( 1.0, shadow, shadowIntensity );
		}
	#else
		float getShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord ) {
			float shadow = 1.0;
			shadowCoord.xyz /= shadowCoord.w;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				shadowCoord.z -= shadowBias;
			#else
				shadowCoord.z += shadowBias;
			#endif
			bool inFrustum = shadowCoord.x >= 0.0 && shadowCoord.x <= 1.0 && shadowCoord.y >= 0.0 && shadowCoord.y <= 1.0;
			bool frustumTest = inFrustum && shadowCoord.z <= 1.0;
			if ( frustumTest ) {
				float depth = texture2D( shadowMap, shadowCoord.xy ).r;
				#ifdef USE_REVERSED_DEPTH_BUFFER
					shadow = step( depth, shadowCoord.z );
				#else
					shadow = step( shadowCoord.z, depth );
				#endif
			}
			return mix( 1.0, shadow, shadowIntensity );
		}
	#endif
	#if NUM_SUN_LIGHT_SHADOWS > 0
		float getSunShadow(
			#if defined( SHADOWMAP_TYPE_PCF )
				sampler2DShadow shadowMap,
			#else
				sampler2D shadowMap,
			#endif
			SunLightShadow sunLightShadow,
			int shadowIndex
		) {
			vec4 shadowWorldPosition = vec4( vSunShadowWorldPosition.xyz + vSunShadowWorldNormal * sunLightShadow.shadowNormalBias, 1.0 );
			float viewDepth = vSunShadowWorldPosition.w;
			int cascadeOffset = shadowIndex * SUN_LIGHT_CASCADES;
			float shadow = 1.0;
			for ( int i = SUN_LIGHT_CASCADES - 1; i >= 0; i -- ) {
				vec4 cascade = sunShadowCascade[ cascadeOffset + i ];
				if ( viewDepth >= cascade.x && viewDepth < cascade.y ) {
					float cascadeShadow = getShadow(
						shadowMap,
						sunLightShadow.shadowMapSize,
						sunLightShadow.shadowIntensity,
						sunLightShadow.shadowBias,
						sunLightShadow.shadowRadius,
						sunShadowMatrix[ cascadeOffset + i ] * shadowWorldPosition
					);
					shadow = mix( cascadeShadow, shadow, smoothstep( cascade.z, cascade.y, viewDepth ) );
				}
			}
			return shadow;
		}
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
	#if defined( SHADOWMAP_TYPE_PCF )
	float getPointShadow( samplerCubeShadow shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord, float shadowCameraNear, float shadowCameraFar ) {
		float shadow = 1.0;
		vec3 lightToPosition = shadowCoord.xyz;
		vec3 bd3D = normalize( lightToPosition );
		vec3 absVec = abs( lightToPosition );
		float viewSpaceZ = max( max( absVec.x, absVec.y ), absVec.z );
		if ( viewSpaceZ - shadowCameraFar <= 0.0 && viewSpaceZ - shadowCameraNear >= 0.0 ) {
			float lightDistance = length( lightToPosition );
			float depthRange = shadowCameraFar - shadowCameraNear;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				float depthA = - shadowCameraNear / depthRange - shadowBias;
				float depthB = shadowCameraNear * shadowCameraFar / ( depthRange * lightDistance );
			#else
				float depthA = shadowCameraFar / depthRange + shadowBias;
				float depthB = - shadowCameraNear * shadowCameraFar / ( depthRange * lightDistance );
			#endif
			float texelSize = shadowRadius / shadowMapSize.x;
			vec3 absDir = abs( bd3D );
			vec3 tangent = absDir.x > absDir.z ? vec3( 0.0, 1.0, 0.0 ) : vec3( 1.0, 0.0, 0.0 );
			tangent = normalize( cross( bd3D, tangent ) );
			vec3 bitangent = cross( bd3D, tangent );
			float phi = interleavedGradientNoise( gl_FragCoord.xy ) * PI2;
			shadow = 0.0;
			for ( int i = 0; i < 5; i ++ ) {
				vec2 offset = vogelDiskSample( i, 5, phi );
				vec3 direction = bd3D + ( tangent * offset.x + bitangent * offset.y ) * texelSize;
				vec3 absDirection = abs( direction );
				float dp = depthA + depthB / max( max( absDirection.x, absDirection.y ), absDirection.z );
				shadow += texture( shadowMap, vec4( direction, dp ) );
			}
			shadow *= 0.2;
		}
		return mix( 1.0, shadow, shadowIntensity );
	}
	#elif defined( SHADOWMAP_TYPE_BASIC )
	float getPointShadow( samplerCube shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord, float shadowCameraNear, float shadowCameraFar ) {
		float shadow = 1.0;
		vec3 lightToPosition = shadowCoord.xyz;
		vec3 absVec = abs( lightToPosition );
		float viewSpaceZ = max( max( absVec.x, absVec.y ), absVec.z );
		if ( viewSpaceZ - shadowCameraFar <= 0.0 && viewSpaceZ - shadowCameraNear >= 0.0 ) {
			float dp = ( shadowCameraFar * ( viewSpaceZ - shadowCameraNear ) ) / ( viewSpaceZ * ( shadowCameraFar - shadowCameraNear ) );
			dp += shadowBias;
			vec3 bd3D = normalize( lightToPosition );
			float depth = textureCube( shadowMap, bd3D ).r;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				depth = 1.0 - depth;
			#endif
			shadow = step( dp, depth );
		}
		return mix( 1.0, shadow, shadowIntensity );
	}
	#endif
	#endif
#endif`,sN=`#if NUM_SPOT_LIGHT_COORDS > 0
	uniform mat4 spotLightMatrix[ NUM_SPOT_LIGHT_COORDS ];
	varying vec4 vSpotLightCoord[ NUM_SPOT_LIGHT_COORDS ];
#endif
#ifdef USE_SHADOWMAP
	#if NUM_SUN_LIGHT_SHADOWS > 0
		varying vec4 vSunShadowWorldPosition;
		varying vec3 vSunShadowWorldNormal;
	#endif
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
#endif`,aN=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_SUN_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
	#ifdef HAS_NORMAL
		vec3 shadowWorldNormal = transformNormalByInverseViewMatrix( transformedNormal, viewMatrix );
	#else
		vec3 shadowWorldNormal = vec3( 0.0 );
	#endif
	vec4 shadowWorldPosition;
#endif
#if defined( USE_SHADOWMAP )
	#if NUM_SUN_LIGHT_SHADOWS > 0
		vSunShadowWorldPosition = vec4( worldPosition.xyz, - mvPosition.z );
		vSunShadowWorldNormal = shadowWorldNormal;
	#endif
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
#endif`,rN=`float getShadowMask() {
	float shadow = 1.0;
	#ifdef USE_SHADOWMAP
	#if NUM_SUN_LIGHT_SHADOWS > 0
	SunLightShadow sunLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SUN_LIGHT_SHADOWS; i ++ ) {
		sunLight = sunLightShadows[ i ];
		shadow *= receiveShadow ? getSunShadow( sunShadowMap[ i ], sunLight, UNROLLED_LOOP_INDEX ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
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
	#if NUM_POINT_LIGHT_SHADOWS > 0 && ( defined( SHADOWMAP_TYPE_PCF ) || defined( SHADOWMAP_TYPE_BASIC ) )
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
}`,oN=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,lN=`#ifdef USE_SKINNING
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
#endif`,cN=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,uN=`#ifdef USE_SKINNING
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
#endif`,dN=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,fN=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,hN=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,pN=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,mN=`#ifdef USE_TRANSMISSION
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
	vec3 n = transformNormalByInverseViewMatrix( normal, viewMatrix );
	vec4 transmitted = getIBLVolumeRefraction(
		n, v, material.roughness, material.diffuseContribution, material.specularColorBlended, material.specularF90,
		pos, modelMatrix, viewMatrix, projectionMatrix, material.dispersion, material.ior, material.thickness,
		material.attenuationColor, material.attenuationDistance );
	material.transmissionAlpha = mix( material.transmissionAlpha, transmitted.a, material.transmission );
	totalDiffuse = mix( totalDiffuse, transmitted.rgb, material.transmission );
#endif`,gN=`#ifdef USE_TRANSMISSION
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
#endif`,vN=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#ifdef USE_DIFFUSE_ROUGHNESSMAP
	varying vec2 vDiffuseRoughnessMapUv;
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
#endif`,xN=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#ifdef USE_DIFFUSE_ROUGHNESSMAP
	uniform mat3 diffuseRoughnessMapTransform;
	varying vec2 vDiffuseRoughnessMapUv;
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
#endif`,_N=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#ifdef USE_DIFFUSE_ROUGHNESSMAP
	vDiffuseRoughnessMapUv = ( diffuseRoughnessMapTransform * vec3( DIFFUSE_ROUGHNESSMAP_UV, 1 ) ).xy;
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
#endif`,yN=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,bN=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,SN=`uniform sampler2D t2D;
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
}`,MN=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,wN=`uniform float backgroundBlurriness;
uniform float backgroundIntensity;
uniform mat3 backgroundRotation;
varying vec3 vWorldDirection;
#include <envmap_common_pars_fragment>
void main() {
	#ifdef ENVMAP_TYPE_PMREM
		vec4 texColor = textureLod( envMap, backgroundRotation * vWorldDirection, roughnessToMip( backgroundBlurriness ) );
	#else
		vec4 texColor = textureCube( envMap, backgroundRotation * vWorldDirection );
	#endif
	texColor.rgb *= backgroundIntensity;
	gl_FragColor = texColor;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,EN=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,TN=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,AN=`#include <common>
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
}`,CN=`#if DEPTH_PACKING == 3200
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
}`,NN=`#define DISTANCE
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
}`,RN=`#define DISTANCE
uniform vec3 referencePosition;
uniform float nearDistance;
uniform float farDistance;
varying vec3 vWorldPosition;
#include <common>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( 1.0 );
	#include <clipping_planes_fragment>
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	float dist = length( vWorldPosition - referencePosition );
	dist = ( dist - nearDistance ) / ( farDistance - nearDistance );
	dist = saturate( dist );
	gl_FragColor = vec4( dist, 0.0, 0.0, 1.0 );
}`,DN=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,LN=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,ON=`uniform float scale;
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
}`,UN=`uniform vec3 diffuse;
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
}`,IN=`#include <common>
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
}`,PN=`uniform vec3 diffuse;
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
}`,FN=`#define LAMBERT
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
}`,BN=`#define LAMBERT
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float opacity;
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
#include <emissivemap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <envmap_physical_pars_fragment>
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
}`,zN=`#define MATCAP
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
}`,HN=`#define MATCAP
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
}`,GN=`#define NORMAL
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
}`,kN=`#define NORMAL
uniform float opacity;
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	varying vec3 vViewPosition;
#endif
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
	gl_FragColor = vec4( normalize( normal ) * 0.5 + 0.5, diffuseColor.a );
	#ifdef OPAQUE
		gl_FragColor.a = 1.0;
	#endif
}`,VN=`#define PHONG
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
}`,XN=`#define PHONG
uniform vec3 diffuse;
uniform vec3 emissive;
uniform vec3 specular;
uniform float shininess;
uniform float opacity;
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
#include <emissivemap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <envmap_physical_pars_fragment>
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
}`,WN=`#define STANDARD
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
}`,qN=`#define STANDARD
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
#ifdef USE_DIFFUSE_ROUGHNESS
	uniform float diffuseRoughness;
	#ifdef USE_DIFFUSE_ROUGHNESSMAP
		uniform sampler2D diffuseRoughnessMap;
	#endif
#endif
#ifdef USE_DISPERSION
	uniform float dispersion;
#endif
#ifdef USE_RETROREFLECTION
	uniform float retroreflectivity;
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
 
		outgoingLight = outgoingLight + sheenSpecularDirect + sheenSpecularIndirect;
 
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
}`,YN=`#define TOON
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
}`,ZN=`#define TOON
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float opacity;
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
}`,KN=`uniform float size;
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
}`,JN=`uniform vec3 diffuse;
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
}`,QN=`#include <common>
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
}`,jN=`uniform vec3 color;
uniform float opacity;
#include <common>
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
	#include <premultiplied_alpha_fragment>
}`,$N=`uniform float rotation;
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
}`,tR=`uniform vec3 diffuse;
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
}`,Zt={alphahash_fragment:SC,alphahash_pars_fragment:MC,alphamap_fragment:wC,alphamap_pars_fragment:EC,alphatest_fragment:TC,alphatest_pars_fragment:AC,aomap_fragment:CC,aomap_pars_fragment:NC,batching_pars_vertex:RC,batching_vertex:DC,begin_vertex:LC,beginnormal_vertex:OC,bsdfs:UC,iridescence_fragment:IC,bumpmap_pars_fragment:PC,clipping_planes_fragment:FC,clipping_planes_pars_fragment:BC,clipping_planes_pars_vertex:zC,clipping_planes_vertex:HC,color_fragment:GC,color_pars_fragment:kC,color_pars_vertex:VC,color_vertex:XC,common:WC,defaultnormal_vertex:qC,displacementmap_pars_vertex:YC,displacementmap_vertex:ZC,emissivemap_fragment:KC,emissivemap_pars_fragment:JC,colorspace_fragment:QC,colorspace_pars_fragment:jC,envmap_fragment:$C,envmap_common_pars_fragment:t3,envmap_pars_fragment:e3,envmap_pars_vertex:n3,envmap_physical_pars_fragment:h3,envmap_vertex:i3,fog_vertex:s3,fog_pars_vertex:a3,fog_fragment:r3,fog_pars_fragment:o3,gradientmap_pars_fragment:l3,lightmap_pars_fragment:c3,lights_lambert_fragment:u3,lights_lambert_pars_fragment:d3,lights_pars_begin:f3,lights_toon_fragment:p3,lights_toon_pars_fragment:m3,lights_phong_fragment:g3,lights_phong_pars_fragment:v3,lights_physical_fragment:x3,lights_physical_pars_fragment:_3,lights_fragment_begin:y3,lights_fragment_maps:b3,lights_fragment_end:S3,lightprobes_pars_fragment:M3,logdepthbuf_fragment:w3,logdepthbuf_pars_fragment:E3,logdepthbuf_pars_vertex:T3,logdepthbuf_vertex:A3,map_fragment:C3,map_pars_fragment:N3,map_particle_fragment:R3,map_particle_pars_fragment:D3,metalnessmap_fragment:L3,metalnessmap_pars_fragment:O3,morphinstance_vertex:U3,morphcolor_vertex:I3,morphnormal_vertex:P3,morphtarget_pars_vertex:F3,morphtarget_vertex:B3,normal_fragment_begin:z3,normal_fragment_maps:H3,normal_pars_fragment:G3,normal_pars_vertex:k3,normal_vertex:V3,normalmap_pars_fragment:X3,clearcoat_normal_fragment_begin:W3,clearcoat_normal_fragment_maps:q3,clearcoat_pars_fragment:Y3,iridescence_pars_fragment:Z3,opaque_fragment:K3,packing:J3,premultiplied_alpha_fragment:Q3,project_vertex:j3,dithering_fragment:$3,dithering_pars_fragment:tN,roughnessmap_fragment:eN,roughnessmap_pars_fragment:nN,shadowmap_pars_fragment:iN,shadowmap_pars_vertex:sN,shadowmap_vertex:aN,shadowmask_pars_fragment:rN,skinbase_vertex:oN,skinning_pars_vertex:lN,skinning_vertex:cN,skinnormal_vertex:uN,specularmap_fragment:dN,specularmap_pars_fragment:fN,tonemapping_fragment:hN,tonemapping_pars_fragment:pN,transmission_fragment:mN,transmission_pars_fragment:gN,uv_pars_fragment:vN,uv_pars_vertex:xN,uv_vertex:_N,worldpos_vertex:yN,background_vert:bN,background_frag:SN,backgroundCube_vert:MN,backgroundCube_frag:wN,cube_vert:EN,cube_frag:TN,depth_vert:AN,depth_frag:CN,distance_vert:NN,distance_frag:RN,equirect_vert:DN,equirect_frag:LN,linedashed_vert:ON,linedashed_frag:UN,meshbasic_vert:IN,meshbasic_frag:PN,meshlambert_vert:FN,meshlambert_frag:BN,meshmatcap_vert:zN,meshmatcap_frag:HN,meshnormal_vert:GN,meshnormal_frag:kN,meshphong_vert:VN,meshphong_frag:XN,meshphysical_vert:WN,meshphysical_frag:qN,meshtoon_vert:YN,meshtoon_frag:ZN,points_vert:KN,points_frag:JN,shadow_vert:QN,shadow_frag:jN,sprite_vert:$N,sprite_frag:tR},xt={common:{diffuse:{value:new Qt(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new Gt},alphaMap:{value:null},alphaMapTransform:{value:new Gt},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new Gt}},envmap:{envMap:{value:null},envMapRotation:{value:new Gt},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new Gt}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new Gt}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new Gt},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new Gt},normalScale:{value:new Jt(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new Gt},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new Gt}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new Gt}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new Gt}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new Qt(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:[]},probesMin:{value:[]},probesMax:{value:[]},probesResolution:{value:[]}},points:{diffuse:{value:new Qt(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new Gt},alphaTest:{value:0},uvTransform:{value:new Gt}},sprite:{diffuse:{value:new Qt(16777215)},opacity:{value:1},center:{value:new Jt(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new Gt},alphaMap:{value:null},alphaMapTransform:{value:new Gt},alphaTest:{value:0}}},ws={basic:{uniforms:In([xt.common,xt.specularmap,xt.envmap,xt.aomap,xt.lightmap,xt.fog]),vertexShader:Zt.meshbasic_vert,fragmentShader:Zt.meshbasic_frag},lambert:{uniforms:In([xt.common,xt.specularmap,xt.envmap,xt.aomap,xt.lightmap,xt.emissivemap,xt.bumpmap,xt.normalmap,xt.displacementmap,xt.fog,xt.lights,{emissive:{value:new Qt(0)},envMapIntensity:{value:1}}]),vertexShader:Zt.meshlambert_vert,fragmentShader:Zt.meshlambert_frag},phong:{uniforms:In([xt.common,xt.specularmap,xt.envmap,xt.aomap,xt.lightmap,xt.emissivemap,xt.bumpmap,xt.normalmap,xt.displacementmap,xt.fog,xt.lights,{emissive:{value:new Qt(0)},specular:{value:new Qt(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:Zt.meshphong_vert,fragmentShader:Zt.meshphong_frag},standard:{uniforms:In([xt.common,xt.envmap,xt.aomap,xt.lightmap,xt.emissivemap,xt.bumpmap,xt.normalmap,xt.displacementmap,xt.roughnessmap,xt.metalnessmap,xt.fog,xt.lights,{emissive:{value:new Qt(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:Zt.meshphysical_vert,fragmentShader:Zt.meshphysical_frag},toon:{uniforms:In([xt.common,xt.aomap,xt.lightmap,xt.emissivemap,xt.bumpmap,xt.normalmap,xt.displacementmap,xt.gradientmap,xt.fog,xt.lights,{emissive:{value:new Qt(0)}}]),vertexShader:Zt.meshtoon_vert,fragmentShader:Zt.meshtoon_frag},matcap:{uniforms:In([xt.common,xt.bumpmap,xt.normalmap,xt.displacementmap,xt.fog,{matcap:{value:null}}]),vertexShader:Zt.meshmatcap_vert,fragmentShader:Zt.meshmatcap_frag},points:{uniforms:In([xt.points,xt.fog]),vertexShader:Zt.points_vert,fragmentShader:Zt.points_frag},dashed:{uniforms:In([xt.common,xt.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:Zt.linedashed_vert,fragmentShader:Zt.linedashed_frag},depth:{uniforms:In([xt.common,xt.displacementmap]),vertexShader:Zt.depth_vert,fragmentShader:Zt.depth_frag},normal:{uniforms:In([xt.common,xt.bumpmap,xt.normalmap,xt.displacementmap,{opacity:{value:1}}]),vertexShader:Zt.meshnormal_vert,fragmentShader:Zt.meshnormal_frag},sprite:{uniforms:In([xt.sprite,xt.fog]),vertexShader:Zt.sprite_vert,fragmentShader:Zt.sprite_frag},background:{uniforms:{uvTransform:{value:new Gt},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:Zt.background_vert,fragmentShader:Zt.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new Gt}},vertexShader:Zt.backgroundCube_vert,fragmentShader:Zt.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:Zt.cube_vert,fragmentShader:Zt.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:Zt.equirect_vert,fragmentShader:Zt.equirect_frag},distance:{uniforms:In([xt.common,xt.displacementmap,{referencePosition:{value:new Y},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:Zt.distance_vert,fragmentShader:Zt.distance_frag},shadow:{uniforms:In([xt.lights,xt.fog,{color:{value:new Qt(0)},opacity:{value:1}}]),vertexShader:Zt.shadow_vert,fragmentShader:Zt.shadow_frag}};ws.physical={uniforms:In([ws.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new Gt},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new Gt},clearcoatNormalScale:{value:new Jt(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new Gt},diffuseRoughness:{value:0},diffuseRoughnessMap:{value:null},diffuseRoughnessMapTransform:{value:new Gt},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new Gt},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new Gt},sheen:{value:0},sheenColor:{value:new Qt(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new Gt},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new Gt},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new Gt},transmissionSamplerSize:{value:new Jt},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new Gt},attenuationDistance:{value:0},attenuationColor:{value:new Qt(0)},specularColor:{value:new Qt(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new Gt},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new Gt},anisotropyVector:{value:new Jt},anisotropyMap:{value:null},anisotropyMapTransform:{value:new Gt}}]),vertexShader:Zt.meshphysical_vert,fragmentShader:Zt.meshphysical_frag};Xh={r:0,b:0,g:0},eR=new Ie,ow=new Gt;ow.set(-1,0,0,0,1,0,0,0,1);du=class extends _i{constructor(t=1,n={}){super(t,t,n),this.isWebGLCubeRenderTarget=!0;let i={width:t,height:t,depth:1},s=[i,i,i,i,i,i];this.texture=new Vc(s),this._setTextureOptions(n),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(t,n){this.texture.type=n.type,this.texture.colorSpace=n.colorSpace,this.texture.generateMipmaps=n.generateMipmaps,this.texture.minFilter=n.minFilter,this.texture.magFilter=n.magFilter;let i={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},s=new ni(5,5,5),a=new ys({name:"CubemapFromEquirect",uniforms:Br(i.uniforms),vertexShader:i.vertexShader,fragmentShader:i.fragmentShader,side:qn,blending:Ur});a.uniforms.tEquirect.value=n;let r=new me(s,a),o=n.minFilter;return n.minFilter===ea&&(n.minFilter=Xn),new hl(1,10,this).update(t,r),n.minFilter=o,r.geometry.dispose(),r.material.dispose(),this}clear(t,n=!0,i=!0,s=!0){let a=t.getRenderTarget();for(let r=0;r<6;r++)t.setRenderTarget(this,r),t.clear(n,i,s);t.setRenderTarget(a)}},zM=256,oR=3,lR=20,lw=256,cw=16,cR=3,uR=new Y,dR=new Qt,qh=class e{constructor(t){this._renderer=t,this._cubeSize=0,this._sourceTarget=null,this._cubeCamera=new hl(1,10,null),this._boxMesh=new me(new ni(5,5,5),null),this._cubemapMaterial=null,this._equirectMaterial=null,this._blurMaterial=null,this._ggxMaterial=null,this._integrationMaterial=null}fromScene(t,n=0,i=.1,s=100,a={}){let{size:r=256,position:o=uR}=a,l=this._renderer;this._setSize(r);let c=this._allocateTarget(),f=this._getSourceTarget(!0);n>0&&(f.texture.mipmapsAutoUpdate=!1);let p=l.autoClear,d=l.autoClearColor,h=l.autoClearDepth,x=l.autoClearStencil,b=t.background;l.autoClear=!0,l.autoClearColor=!0,l.autoClearDepth=!0,l.autoClearStencil=!0,b===null&&(t.background=l.getClearColor(dR));let g=new hl(i,s,f);return g.position.copy(o),g.update(l,t),l.autoClear=p,l.autoClearColor=d,l.autoClearDepth=h,l.autoClearStencil=x,t.background=b,n>0&&(f.texture.mipmapsAutoUpdate=!0,this._blur(c,n)),this._applyPMREM(c),c}fromEquirectangular(t,n=null){return this._fromTexture(t,n)}fromCubemap(t,n=null){return this._fromTexture(t,n)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=kM(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=GM(),this._compileMaterial(this._equirectMaterial))}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._integrationMaterial!==null&&this._integrationMaterial.dispose(),this._boxMesh.geometry.dispose()}static lodToRoughness(t,n){return n>0?1-Math.sqrt(1-t/n):0}_setSize(t){this._cubeSize=Math.max(zM,ov(t))}_fromTexture(t,n){t.mapping===Pr||t.mapping===gl?this._setSize(t.image.length===0?zM:t.image[0].width||t.image[0].image.width):this._setSize(t.image.width/4);let i=n||this._allocateTarget();return this._textureToCubemap(t),this._applyPMREM(i),i}_allocateTarget(){let t=this._cubeSize,n=HM(t,!1,!1),i=Math.log2(t)-oR;for(let s=0;s<=i;s++)n.texture.mipmaps.push({width:t>>s,height:t>>s});return n.texture.name="PMREM",n.texture.isPMREMTexture=!0,n}_getSourceTarget(t=!1){let n=this._cubeSize,i=this._sourceTarget;return(i===null||i.width!==n||t&&i.depthBuffer===!1)&&(i!==null&&i.dispose(),this._sourceTarget=HM(n,!0,t)),this._sourceTarget}_compileMaterial(t){this._boxMesh.material=t,this._renderer.compile(this._boxMesh,this._cubeCamera.children[0])}_renderCube(t,n,i){let s=this._boxMesh,a=this._cubeCamera;s.material=i,a.renderTarget=t,a.activeMipmapLevel=n;let r=t.width>>n;t.viewport.set(0,0,r,r),a.update(this._renderer,s),t.viewport.set(0,0,t.width,t.height)}_textureToCubemap(t){let n;t.mapping===Pr||t.mapping===gl?(this._cubemapMaterial===null&&(this._cubemapMaterial=kM()),n=this._cubemapMaterial,n.uniforms.flipEnvMap.value=t.isRenderTargetTexture===!1?-1:1):(this._equirectMaterial===null&&(this._equirectMaterial=GM()),n=this._equirectMaterial),n.uniforms.envMap.value=t,this._renderCube(this._getSourceTarget(),0,n)}_applyPMREM(t){this._ggxMaterial===null&&(this._ggxMaterial=fR(),this._integrationMaterial=hR());let n=this._cubeSize,i=t.texture.mipmaps.length-1,s=this._ggxMaterial.uniforms;s.envMap.value=this._sourceTarget.texture;let a=this._integrationMaterial.uniforms;a.envMap.value=this._sourceTarget.texture,a.sourceLod.value=Math.log2(n/cw);for(let r=0;r<=i;r++){let o=e.lodToRoughness(r,i);if(r>i-cR)a.roughness.value=o,this._renderCube(t,r,this._integrationMaterial);else{let l=o>0?Math.log2(n)+.5*Math.log2(6/(lw*Math.pow(o,4)))+.5:0;s.roughness.value=o,s.lodBias.value=l,this._renderCube(t,r,this._ggxMaterial)}}}_blur(t,n){this._blurMaterial===null&&(this._blurMaterial=pR());let i=this._blurMaterial,s=i.uniforms,a=this._sourceTarget;s.sigma.value=Math.min(n,Math.PI)/Math.SQRT2,s.envMap.value=a.texture,this._renderCube(t,0,i),s.envMap.value=t.texture,this._renderCube(a,0,i)}};SR={[G0]:"LINEAR_TONE_MAPPING",[k0]:"REINHARD_TONE_MAPPING",[V0]:"CINEON_TONE_MAPPING",[eu]:"ACES_FILMIC_TONE_MAPPING",[W0]:"AGX_TONE_MAPPING",[q0]:"NEUTRAL_TONE_MAPPING",[X0]:"CUSTOM_TONE_MAPPING"};uw=new Wn,dw=new $s(1,1),fw=new Xc(1),hw=new Bc,pw=new Ff,mw=new Vc,VM=[],XM=[],WM=new Float32Array(16),qM=new Float32Array(9),YM=new Float32Array(4);bv=class{constructor(t,n,i){this.id=t,this.addr=i,this.cache=[],this.type=n.type,this.setValue=VR(n.type)}},Sv=class{constructor(t,n,i){this.id=t,this.addr=i,this.cache=[],this.type=n.type,this.size=n.size,this.setValue=cD(n.type)}},Mv=class{constructor(t){this.id=t,this.seq=[],this.map={}}setValue(t,n,i){let s=this.seq;for(let a=0,r=s.length;a!==r;++a){let o=s[a];o.setValue(t,n[o.id],i)}}},_v=/(\w+)(\])?(\[|\.)?/g;_l=class{constructor(t,n){this.seq=[],this.map={};let i=t.getProgramParameter(n,t.ACTIVE_UNIFORMS);for(let r=0;r<i;++r){let o=t.getActiveUniform(n,r),l=t.getUniformLocation(n,o.name);uD(o,l,this)}let s=[],a=[];for(let r of this.seq)r.type===t.SAMPLER_2D_SHADOW||r.type===t.SAMPLER_CUBE_SHADOW||r.type===t.SAMPLER_2D_ARRAY_SHADOW?s.push(r):a.push(r);s.length>0&&(this.seq=s.concat(a))}setValue(t,n,i,s){let a=this.map[n];a!==void 0&&a.setValue(t,i,s)}setOptional(t,n,i){let s=n[i];s!==void 0&&this.setValue(t,i,s)}static upload(t,n,i,s){for(let a=0,r=n.length;a!==r;++a){let o=n[a],l=i[o.id];l.needsUpdate!==!1&&o.setValue(t,l.value,s)}}static seqWithValue(t,n){let i=[];for(let s=0,a=t.length;s!==a;++s){let r=t[s];r.id in n&&i.push(r)}return i}};dD=37297,fD=0;JM=new Gt;gD={[G0]:"Linear",[k0]:"Reinhard",[V0]:"Cineon",[eu]:"ACESFilmic",[W0]:"AgX",[q0]:"Neutral",[X0]:"Custom"};Wh=new Y;SD=/^[ \t]*#include +<([\w\d./]+)>/gm;wD=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;TD={[tu]:"SHADOWMAP_TYPE_PCF",[pl]:"SHADOWMAP_TYPE_VSM"};CD={[gl]:"ENVMAP_MODE_REFRACTION"};RD={[H0]:"ENVMAP_BLENDING_MULTIPLY",[vM]:"ENVMAP_BLENDING_MIX",[xM]:"ENVMAP_BLENDING_ADD"};OD=0,Ev=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(t,n,i){let s=this._getShaderCacheForMaterial(t);return s.has(n)===!1&&(s.add(n),n.usedTimes++),s.has(i)===!1&&(s.add(i),i.usedTimes++),this}remove(t){let n=this.materialCache.get(t);for(let i of n)i.usedTimes--,i.usedTimes===0&&this.shaderCache.delete(i.code);return this.materialCache.delete(t),this}getVertexShaderStage(t){return this._getShaderStage(t.vertexShader)}getFragmentShaderStage(t){return this._getShaderStage(t.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(t){let n=this.materialCache,i=n.get(t);return i===void 0&&(i=new Set,n.set(t,i)),i}_getShaderStage(t){let n=this.shaderCache,i=n.get(t);return i===void 0&&(i=new Tv(t),n.set(t,i)),i}},Tv=class{constructor(t){this.id=OD++,this.code=t,this.usedTimes=0}};GD=0;WD=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,qD=`uniform sampler2D shadow_pass;
uniform vec2 resolution;
uniform float radius;
void main() {
	const float samples = float( VSM_SAMPLES );
	float mean = 0.0;
	float squared_mean = 0.0;
	float uvStride = samples <= 1.0 ? 0.0 : 2.0 / ( samples - 1.0 );
	float uvStart = samples <= 1.0 ? 0.0 : - 1.0;
	for ( float i = 0.0; i < samples; i ++ ) {
		float uvOffset = uvStart + i * uvStride;
		#ifdef HORIZONTAL_PASS
			vec2 distribution = texture2D( shadow_pass, ( gl_FragCoord.xy + vec2( uvOffset, 0.0 ) * radius ) / resolution ).rg;
			mean += distribution.x;
			squared_mean += distribution.y * distribution.y + distribution.x * distribution.x;
		#else
			float depth = texture2D( shadow_pass, ( gl_FragCoord.xy + vec2( 0.0, uvOffset ) * radius ) / resolution ).r;
			mean += depth;
			squared_mean += depth * depth;
		#endif
	}
	mean = mean / samples;
	squared_mean = squared_mean / samples;
	float std_dev = sqrt( max( 0.0, squared_mean - mean * mean ) );
	gl_FragColor = vec4( mean, std_dev, 0.0, 1.0 );
}`,YD=[new Y(1,0,0),new Y(-1,0,0),new Y(0,1,0),new Y(0,-1,0),new Y(0,0,1),new Y(0,0,-1)],ZD=[new Y(0,-1,0),new Y(0,-1,0),new Y(0,0,1),new Y(0,0,-1),new Y(0,-1,0),new Y(0,-1,0)],aw=new Ie,cu=new Y,yv=new Y;$D=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,tL=`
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

}`,Av=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(t,n){if(this.texture===null){let i=new Wc(t.texture);(t.depthNear!==n.depthNear||t.depthFar!==n.depthFar)&&(this.depthNear=t.depthNear,this.depthFar=t.depthFar),this.texture=i}}getMesh(t){if(this.texture!==null&&this.mesh===null){let n=t.cameras[0].viewport,i=new ys({vertexShader:$D,fragmentShader:tL,uniforms:{depthColor:{value:this.texture},depthWidth:{value:n.z},depthHeight:{value:n.w}}});this.mesh=new me(new Wa(20,20),i)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},Cv=class extends xs{constructor(t,n){super();let i=this,s=null,a=1,r=null,o="local-floor",l=1,c=null,f=null,p=null,d=null,h=null,x=null,b=typeof XRWebGLBinding!="undefined",g=new Av,u={},m=n.getContextAttributes(),_=null,y=null,E=[],A=[],v=new Jt,S=null,L=null,N=new xi;N.viewport=new ze;let O=new xi;O.viewport=new ze;let P=[N,O],q=new th,R=null,G=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(tt){let gt=E[tt];return gt===void 0&&(gt=new ll,E[tt]=gt),gt.getTargetRaySpace()},this.getControllerGrip=function(tt){let gt=E[tt];return gt===void 0&&(gt=new ll,E[tt]=gt),gt.getGripSpace()},this.getHand=function(tt){let gt=E[tt];return gt===void 0&&(gt=new ll,E[tt]=gt),gt.getHandSpace()};function B(tt){let gt=A.indexOf(tt.inputSource);if(gt===-1)return;let yt=E[gt];yt!==void 0&&(yt.update(tt.inputSource,tt.frame,c||r),yt.dispatchEvent({type:tt.type,data:tt.inputSource}))}function F(){s.removeEventListener("select",B),s.removeEventListener("selectstart",B),s.removeEventListener("selectend",B),s.removeEventListener("squeeze",B),s.removeEventListener("squeezestart",B),s.removeEventListener("squeezeend",B),s.removeEventListener("end",F),s.removeEventListener("inputsourceschange",at);for(let tt=0;tt<E.length;tt++){let gt=A[tt];gt!==null&&(A[tt]=null,E[tt].disconnect(gt))}R=null,G=null,g.reset();for(let tt in u)delete u[tt];if(t.setRenderTarget(_),h=null,d=null,p=null,s=null,y=null,It.stop(),i.isPresenting=!1,t.setPixelRatio(S),t.setSize(v.width,v.height,!1),L!==null){let tt=L.camera;tt.fov=L.fov,tt.zoom=L.zoom,tt.updateProjectionMatrix(),L=null}i.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(tt){a=tt,i.isPresenting===!0&&Ft("WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(tt){o=tt,i.isPresenting===!0&&Ft("WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||r},this.setReferenceSpace=function(tt){c=tt},this.getBaseLayer=function(){return d!==null?d:h},this.getBinding=function(){return p===null&&b&&(p=new XRWebGLBinding(s,n)),p},this.getFrame=function(){return x},this.getSession=function(){return s},this.setSession=async function(tt){if(s=tt,s!==null){if(_=t.getRenderTarget(),s.addEventListener("select",B),s.addEventListener("selectstart",B),s.addEventListener("selectend",B),s.addEventListener("squeeze",B),s.addEventListener("squeezestart",B),s.addEventListener("squeezeend",B),s.addEventListener("end",F),s.addEventListener("inputsourceschange",at),m.xrCompatible!==!0&&await n.makeXRCompatible(),S=t.getPixelRatio(),t.getSize(v),b&&"createProjectionLayer"in XRWebGLBinding.prototype){let yt=null,Nt=null,ft=null;m.depth&&(ft=m.stencil?n.DEPTH24_STENCIL8:n.DEPTH_COMPONENT24,yt=m.stencil?na:Qs,Nt=m.stencil?Fr:Ki);let Ut={colorFormat:n.RGBA8,depthFormat:ft,scaleFactor:a};p=this.getBinding(),d=p.createProjectionLayer(Ut),s.updateRenderState({layers:[d]}),t.setPixelRatio(1),t.setSize(d.textureWidth,d.textureHeight,!1),y=new _i(d.textureWidth,d.textureHeight,{format:ji,type:ii,depthTexture:new $s(d.textureWidth,d.textureHeight,Nt,void 0,void 0,void 0,void 0,void 0,void 0,yt),stencilBuffer:m.stencil,colorSpace:t.outputColorSpace,samples:m.antialias?4:0,resolveDepthBuffer:d.ignoreDepthValues===!1,resolveStencilBuffer:d.ignoreDepthValues===!1,storeMultisampledDepthBuffer:d.ignoreDepthValues===!1,storeMultisampledStencilBuffer:d.ignoreDepthValues===!1})}else{let yt={antialias:m.antialias,alpha:!0,depth:m.depth,stencil:m.stencil,framebufferScaleFactor:a};h=new XRWebGLLayer(s,n,yt),s.updateRenderState({baseLayer:h}),t.setPixelRatio(1),t.setSize(h.framebufferWidth,h.framebufferHeight,!1),y=new _i(h.framebufferWidth,h.framebufferHeight,{format:ji,type:ii,colorSpace:t.outputColorSpace,stencilBuffer:m.stencil,resolveDepthBuffer:h.ignoreDepthValues===!1,resolveStencilBuffer:h.ignoreDepthValues===!1,storeMultisampledDepthBuffer:h.ignoreDepthValues===!1,storeMultisampledStencilBuffer:h.ignoreDepthValues===!1})}y.isXRRenderTarget=!0,this.setFoveation(l),c=null,r=await s.requestReferenceSpace(o),It.setContext(s),It.start(),i.isPresenting=!0,i.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return g.getDepthTexture()};function at(tt){for(let gt=0;gt<tt.removed.length;gt++){let yt=tt.removed[gt],Nt=A.indexOf(yt);Nt>=0&&(A[Nt]=null,E[Nt].disconnect(yt))}for(let gt=0;gt<tt.added.length;gt++){let yt=tt.added[gt],Nt=A.indexOf(yt);if(Nt===-1){for(let Ut=0;Ut<E.length;Ut++)if(Ut>=A.length){A.push(yt),Nt=Ut;break}else if(A[Ut]===null){A[Ut]=yt,Nt=Ut;break}if(Nt===-1)break}let ft=E[Nt];ft&&ft.connect(yt)}}function z(tt,gt){gt===null?tt.matrixWorld.copy(tt.matrix):tt.matrixWorld.multiplyMatrices(gt.matrixWorld,tt.matrix),tt.matrixWorldInverse.copy(tt.matrixWorld).invert()}this.updateCamera=function(tt){if(s===null)return;let gt=tt.near,yt=tt.far;g.texture!==null&&(g.depthNear>0&&(gt=g.depthNear),g.depthFar>0&&(yt=g.depthFar)),q.near=O.near=N.near=gt,q.far=O.far=N.far=yt,(R!==q.near||G!==q.far)&&(s.updateRenderState({depthNear:q.near,depthFar:q.far}),R=q.near,G=q.far),q.layers.mask=tt.layers.mask|6,N.layers.mask=q.layers.mask&-5,O.layers.mask=q.layers.mask&-3;let Nt=tt.parent,ft=q.cameras;z(q,Nt);for(let Ut=0;Ut<ft.length;Ut++)z(ft[Ut],Nt);q.projectionMatrix.copy(N.projectionMatrix),q.projectionMatrixInverse.copy(N.projectionMatrixInverse),L===null&&tt.isPerspectiveCamera&&(L={camera:tt,fov:tt.fov,zoom:tt.zoom}),nt(tt,q,Nt)};function nt(tt,gt,yt){yt===null?tt.matrix.copy(gt.matrixWorld):(tt.matrix.copy(yt.matrixWorld),tt.matrix.invert(),tt.matrix.multiply(gt.matrixWorld)),tt.matrix.decompose(tt.position,tt.quaternion,tt.scale),tt.updateMatrixWorld(!0),tt.projectionMatrix.copy(gt.projectionMatrix),tt.projectionMatrixInverse.copy(gt.projectionMatrixInverse),tt.isPerspectiveCamera&&(tt.fov=al*2*Math.atan(1/tt.projectionMatrix.elements[5]),tt.zoom=1)}this.getCamera=function(){return q},this.getFoveation=function(){if(!(d===null&&h===null))return l},this.setFoveation=function(tt){l=tt,d!==null&&(d.fixedFoveation=tt),h!==null&&h.fixedFoveation!==void 0&&(h.fixedFoveation=tt)},this.hasDepthSensing=function(){return g.texture!==null},this.getDepthSensingMesh=function(){return g.getMesh(q)},this.getCameraTexture=function(tt){return u[tt]};let lt=null;function bt(tt,gt){if(f=gt.getViewerPose(c||r),x=gt,f!==null){let yt=f.views;h!==null&&(t.setRenderTargetFramebuffer(y,h.framebuffer),t.setRenderTarget(y));let Nt=!1;yt.length!==q.cameras.length&&(q.cameras.length=0,Nt=!0);for(let Lt=0;Lt<yt.length;Lt++){let te=yt[Lt],ee=null;if(h!==null)ee=h.getViewport(te);else{let Pe=p.getViewSubImage(d,te);ee=Pe.viewport,Lt===0&&(t.setRenderTargetTextures(y,Pe.colorTexture,Pe.depthStencilTexture),t.setRenderTarget(y))}let Wt=P[Lt];Wt===void 0&&(Wt=new xi,Wt.layers.enable(Lt),Wt.viewport=new ze,P[Lt]=Wt),Wt.matrix.fromArray(te.transform.matrix),Wt.matrix.decompose(Wt.position,Wt.quaternion,Wt.scale),Wt.projectionMatrix.fromArray(te.projectionMatrix),Wt.projectionMatrixInverse.copy(Wt.projectionMatrix).invert(),Wt.viewport.set(ee.x,ee.y,ee.width,ee.height),Lt===0&&(q.matrix.copy(Wt.matrix),q.matrix.decompose(q.position,q.quaternion,q.scale)),Nt===!0&&q.cameras.push(Wt)}let ft=s.enabledFeatures;if(ft&&ft.includes("depth-sensing")&&s.depthUsage=="gpu-optimized"&&b){p=i.getBinding();let Lt=p.getDepthInformation(yt[0]);Lt&&Lt.isValid&&Lt.texture&&g.init(Lt,s.renderState)}if(ft&&ft.includes("camera-access")&&b){t.state.unbindTexture(),p=i.getBinding();for(let Lt=0;Lt<yt.length;Lt++){let te=yt[Lt].camera;if(te){let ee=u[te];ee||(ee=new Wc,u[te]=ee);let Wt=p.getCameraImage(te);ee.sourceTexture=Wt}}}}for(let yt=0;yt<E.length;yt++){let Nt=A[yt],ft=E[yt];Nt!==null&&ft!==void 0&&ft.update(Nt,gt,c||r)}lt&&lt(tt,gt),gt.detectedPlanes&&i.dispatchEvent({type:"planesdetected",data:gt}),x=null}let It=new rw;It.setAnimationLoop(bt),this.setAnimationLoop=function(tt){lt=tt},this.dispose=function(){}}},eL=new Ie,gw=new Gt;gw.set(-1,0,0,0,1,0,0,0,1);sL=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]),Ms=null;Yh=class{constructor(t={}){let{canvas:n=NM(),context:i=null,depth:s=!0,stencil:a=!1,alpha:r=!1,antialias:o=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:c=!1,powerPreference:f="default",failIfMajorPerformanceCaveat:p=!1,reversedDepthBuffer:d=!1,outputBufferType:h=ii}=t;this.isWebGLRenderer=!0;let x;if(i!==null){if(typeof WebGLRenderingContext!="undefined"&&i instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");x=i.getContextAttributes().alpha}else x=r;let b=h,g=new Set([dh,uh,ch]),u=new Set([ii,Ki,vl,Fr,oh,lh]),m=new Uint32Array(4),_=new Int32Array(4),y={textures:[],min:[],max:[],resolution:[]},E=null,A=null,v=[],S=[],L=null;this.domElement=n,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=Ss,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let N=this,O=!1,P=null,q=null,R=null,G=null;this._outputColorSpace=vi;let B=0,F=0,at=null,z=-1,nt=null,lt=new ze,bt=new ze,It=null,tt=new Qt(0),gt=0,yt=n.width,Nt=n.height,ft=1,Ut=null,Me=null,Lt=new ze(0,0,yt,Nt),te=new ze(0,0,yt,Nt),ee=!1,Wt=new Xa,Pe=new zf,we=!1,en=!1,be=new Ie,Pn=new Y,He=new ze,We={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},gn=!1;function ln(){return at===null?ft:1}let D=i;function ne(T,I){return n.getContext(T,I)}let Ot,qt,j,le,Tt,Pt,C,M,H,rt,et,Z,st,k,J,ot,U,$,Q,ht,ut,dt,St;try{let T={alpha:!0,depth:s,stencil:a,antialias:o,premultipliedAlpha:l,preserveDrawingBuffer:c,powerPreference:f,failIfMajorPerformanceCaveat:p};if("setAttribute"in n&&n.setAttribute("data-engine",`three.js r${"187"}`),n.addEventListener("webglcontextlost",At,!1),n.addEventListener("webglcontextrestored",Bt,!1),n.addEventListener("webglcontextcreationerror",vt,!1),D===null){let I="webgl2";if(D=ne(I,T),D===null)throw ne(I)?new Error("THREE.WebGLRenderer: Error creating WebGL context with your selected attributes."):new Error("THREE.WebGLRenderer: Error creating WebGL context.")}Vt()}catch(T){throw n.removeEventListener("webglcontextlost",At,!1),n.removeEventListener("webglcontextrestored",Bt,!1),n.removeEventListener("webglcontextcreationerror",vt,!1),Ht("WebGLRenderer: "+T.message),T}function Vt(){Ot=new gR(D),Ot.init(),ut=new jD(D,Ot),qt=new aR(D,Ot,t,ut),j=new JD(D,Ot),qt.reversedDepthBuffer&&d&&j.buffers.depth.setReversed(!0),q=D.createFramebuffer(),R=D.createFramebuffer(),G=D.createFramebuffer(),le=new _R(D),Tt=new PD,Pt=new QD(D,Ot,j,Tt,qt,ut,le),C=new mR(N),M=new bC(D),dt=new iR(D,M),H=new vR(D,M,le,dt),rt=new bR(D,H,M,dt,le),$=new yR(D,qt,Pt),J=new rR(Tt),et=new ID(N,C,Ot,qt,dt,J),Z=new nL(N,Tt),st=new BD,k=new XD(Ot),U=new nR(N,C,j,rt,x,l),ot=new KD(N,rt,qt),St=new iL(D,le,qt,j),Q=new sR(D,Ot,le),ht=new xR(D,Ot,le),le.programs=et.programs,N.capabilities=qt,N.extensions=Ot,N.properties=Tt,N.renderLists=st,N.shadowMap=ot,N.state=j,N.info=le}b!==ii&&(L=new MR(b,n.width,n.height,o,s,a));let ct=new Cv(N,D);this.xr=ct,this.getContext=function(){return D},this.getContextAttributes=function(){return D.getContextAttributes()},this.forceContextLoss=function(){let T=Ot.get("WEBGL_lose_context");T&&T.loseContext()},this.forceContextRestore=function(){let T=Ot.get("WEBGL_lose_context");T&&T.restoreContext()},this.getPixelRatio=function(){return ft},this.setPixelRatio=function(T){T!==void 0&&(ft=T,this.setSize(yt,Nt,!1))},this.getSize=function(T){return T.set(yt,Nt)},this.setSize=function(T,I,K=!0){if(ct.isPresenting){Ft("WebGLRenderer: Can't change size while VR device is presenting.");return}yt=T,Nt=I,n.width=Math.floor(T*ft),n.height=Math.floor(I*ft),K===!0&&(n.style.width=T+"px",n.style.height=I+"px"),L!==null&&L.setSize(n.width,n.height),this.setViewport(0,0,T,I)},this.getDrawingBufferSize=function(T){return T.set(yt*ft,Nt*ft).floor()},this.setDrawingBufferSize=function(T,I,K){yt=T,Nt=I,ft=K,n.width=Math.floor(T*K),n.height=Math.floor(I*K),this.setViewport(0,0,T,I)},this.setEffects=function(T){if(b===ii){Ht("WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.");return}if(T){for(let I=0;I<T.length;I++)if(T[I].isOutputPass===!0){Ft("WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.");break}}L.setEffects(T||[])},this.getCurrentViewport=function(T){return T.copy(lt)},this.getViewport=function(T){return T.copy(Lt)},this.setViewport=function(T,I,K,V){T.isVector4?Lt.set(T.x,T.y,T.z,T.w):Lt.set(T,I,K,V),j.viewport(lt.copy(Lt).multiplyScalar(ln()).round())},this.getScissor=function(T){return T.copy(te)},this.setScissor=function(T,I,K,V){T.isVector4?te.set(T.x,T.y,T.z,T.w):te.set(T,I,K,V),j.scissor(bt.copy(te).multiplyScalar(ln()).round())},this.getScissorTest=function(){return ee},this.setScissorTest=function(T){j.setScissorTest(ee=T)},this.setOpaqueSort=function(T){Ut=T},this.setTransparentSort=function(T){Me=T},this.getClearColor=function(T){return T.copy(U.getClearColor())},this.setClearColor=function(){U.setClearColor(...arguments)},this.getClearAlpha=function(){return U.getClearAlpha()},this.setClearAlpha=function(){U.setClearAlpha(...arguments)},this.clear=function(T=!0,I=!0,K=!0){let V=0;if(T){let W=!1;if(at!==null){let mt=at.texture.format;W=g.has(mt)}if(W){let mt=at.texture.type,Mt=u.has(mt),pt=U.getClearColor(),_t=U.getClearAlpha(),Ct=pt.r,Xt=pt.g,ie=pt.b;Mt?(m[0]=Ct,m[1]=Xt,m[2]=ie,m[3]=_t,D.clearBufferuiv(D.COLOR,0,m)):(_[0]=Ct,_[1]=Xt,_[2]=ie,_[3]=_t,D.clearBufferiv(D.COLOR,0,_))}else V|=D.COLOR_BUFFER_BIT}I&&(V|=D.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),K&&(V|=D.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),V!==0&&D.clear(V)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(T){T.setRenderer(this),P=T},this.dispose=function(){n.removeEventListener("webglcontextlost",At,!1),n.removeEventListener("webglcontextrestored",Bt,!1),n.removeEventListener("webglcontextcreationerror",vt,!1),U.dispose(),st.dispose(),k.dispose(),Pt.dispose(),Tt.dispose(),C.dispose(),rt.dispose(),H.dispose(),dt.dispose(),St.dispose(),et.dispose(),ct.dispose(),ct.removeEventListener("sessionstart",Ze),ct.removeEventListener("sessionend",Fn),Pi.stop()};function At(T){T.preventDefault(),av("WebGLRenderer: Context Lost."),O=!0}function Bt(){av("WebGLRenderer: Context Restored."),O=!1;let T=le.autoReset,I=ot.enabled,K=ot.autoUpdate,V=ot.needsUpdate,W=ot.type;Vt(),le.autoReset=T,ot.enabled=I,ot.autoUpdate=K,ot.needsUpdate=V,ot.type=W}function vt(T){Ht("WebGLRenderer: A WebGL context could not be created. Reason: ",T.statusMessage)}function ce(T){let I=T.target;I.removeEventListener("dispose",ce),qe(I)}function qe(T){Ii(T),Tt.remove(T)}function Ii(T){let I=Tt.get(T).programs;I!==void 0&&(I.forEach(function(K){et.releaseProgram(K)}),T.isShaderMaterial&&et.releaseShaderCache(T))}this.renderBufferDirect=function(T,I,K,V,W,mt){I===null&&(I=We);let Mt=W.isMesh&&W.matrixWorld.determinantAffine()<0,pt=Uw(T,I,K,V,W);j.setMaterial(V,Mt);let _t=K.index,Ct=1;if(V.wireframe===!0){if(_t=H.getWireframeAttribute(K),_t===void 0)return;Ct=2}let Xt=K.drawRange,ie=K.attributes.position,wt=Xt.start*Ct,se=(Xt.start+Xt.count)*Ct;mt!==null&&(wt=Math.max(wt,mt.start*Ct),se=Math.min(se,(mt.start+mt.count)*Ct)),_t!==null?(wt=Math.max(wt,0),se=Math.min(se,_t.count)):ie!=null&&(wt=Math.max(wt,0),se=Math.min(se,ie.count));let Ke=se-wt;if(Ke<0||Ke===1/0)return;dt.setup(W,V,pt,K,_t);let Ne,Ee=Q;if(_t!==null&&(Ne=M.get(_t),Ee=ht,Ee.setIndex(Ne)),W.isMesh)V.wireframe===!0?(j.setLineWidth(V.wireframeLinewidth*ln()),Ee.setMode(D.LINES)):Ee.setMode(D.TRIANGLES);else if(W.isLine){let An=V.linewidth;An===void 0&&(An=1),j.setLineWidth(An*ln()),W.isLineSegments?Ee.setMode(D.LINES):W.isLineLoop?Ee.setMode(D.LINE_LOOP):Ee.setMode(D.LINE_STRIP)}else W.isPoints?Ee.setMode(D.POINTS):W.isSprite&&Ee.setMode(D.TRIANGLES);if(W.isBatchedMesh)if(Ot.get("WEBGL_multi_draw"))Ee.renderMultiDraw(W._multiDrawStarts,W._multiDrawCounts,W._multiDrawCount);else{let An=W._multiDrawStarts,Et=W._multiDrawCounts,Bn=W._multiDrawCount,fe=_t?M.get(_t).bytesPerElement:1,ja=Tt.get(V).currentProgram.getUniforms();for(let Cn=0;Cn<Bn;Cn++)ja.setValue(D,"_gl_DrawID",Cn),Ee.render(An[Cn]/fe,Et[Cn])}else if(W.isInstancedMesh)Ee.renderInstances(wt,Ke,W.count);else if(K.isInstancedBufferGeometry){let An=K._maxInstanceCount!==void 0?K._maxInstanceCount:1/0,Et=Math.min(K.instanceCount,An);Ee.renderInstances(wt,Ke,Et)}else Ee.render(wt,Ke)};function Qa(T,I,K,V){P!==null&&T.isNodeMaterial&&P.setObject(V,T),we===!0&&J.setState(T,K,!1),T.transparent===!0&&T.side===bs&&T.forceSinglePass===!1?(T.side=qn,T.needsUpdate=!0,Ml(T,I,V),T.side=Ka,T.needsUpdate=!0,Ml(T,I,V),T.side=bs):Ml(T,I,V)}this.compile=function(T,I,K=null){K===null&&(K=T),P!==null&&P.renderStart(T,I,K),A=k.get(K),A.init(I),S.push(A),K.traverseVisible(function(W){W.isLight&&W.layers.test(I.layers)&&(A.pushLight(W),W.castShadow&&A.pushShadow(W))}),T!==K&&T.traverseVisible(function(W){W.isLight&&W.layers.test(I.layers)&&(A.pushLight(W),W.castShadow&&A.pushShadow(W))}),A.setupLights(),P!==null&&P.updateLights(A.state.lightsArray),en=this.localClippingEnabled,we=J.init(this.clippingPlanes,en),we===!0&&J.setGlobalState(this.clippingPlanes,I),P!==null&&ot.render(A.state.shadowsArray,K,I);let V=new Set;return T.traverse(function(W){if(!(W.isMesh||W.isPoints||W.isLine||W.isSprite))return;let mt=W.material;if(mt)if(Array.isArray(mt))for(let Mt=0;Mt<mt.length;Mt++){let pt=mt[Mt];Qa(pt,K,I,W),V.add(pt)}else Qa(mt,K,I,W),V.add(mt)}),A=S.pop(),P!==null&&P.renderEnd(),V},this.compileAsync=function(T,I,K=null){let V=this.compile(T,I,K);return new Promise(W=>{function mt(){if(V.forEach(function(Mt){let _t=Tt.get(Mt).currentProgram;(_t===void 0||_t.isReady())&&V.delete(Mt)}),V.size===0){W(T);return}setTimeout(mt,10)}Ot.get("KHR_parallel_shader_compile")!==null?mt():setTimeout(mt,10)})};let Es=null;function bl(T){Es&&Es(T)}function Ze(){Pi.stop()}function Fn(){Pi.start()}let Pi=new rw;Pi.setAnimationLoop(bl),typeof self!="undefined"&&Pi.setContext(self),this.setAnimationLoop=function(T){Es=T,ct.setAnimationLoop(T),T===null?Pi.stop():Pi.start()},ct.addEventListener("sessionstart",Ze),ct.addEventListener("sessionend",Fn),this.render=function(T,I){if(I!==void 0&&I.isCamera!==!0){Ht("WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(O===!0)return;P!==null&&P.renderStart(T,I);let K=ct.enabled===!0&&ct.isPresenting===!0,V=L!==null&&(at===null||K)&&L.begin(N,at);if(T.matrixWorldAutoUpdate===!0&&T.updateMatrixWorld(),I.parent===null&&I.matrixWorldAutoUpdate===!0&&I.updateMatrixWorld(),ct.enabled===!0&&ct.isPresenting===!0&&(L===null||L.isCompositing()===!1)&&(ct.cameraAutoUpdate===!0&&ct.updateCamera(I),I=ct.getCamera()),T.isScene===!0&&T.onBeforeRender(N,T,I,at),A=k.get(T,S.length),A.init(I),A.state.textureUnits=Pt.getTextureUnits(),S.push(A),be.multiplyMatrices(I.projectionMatrix,I.matrixWorldInverse),I.isArrayCamera?Pe.setFromArrayCamera(I):Wt.setFromProjectionMatrix(be,Ui,I.reversedDepth),en=this.localClippingEnabled,we=J.init(this.clippingPlanes,en),E=st.get(T,v.length),E.init(),v.push(E),this.info.render.frame++,ct.enabled===!0&&ct.isPresenting===!0){let Mt=N.xr.getDepthSensingMesh();Mt!==null&&Sl(Mt,I,-1/0,N.sortObjects)}Sl(T,I,0,N.sortObjects),E.finish(),P!==null&&P.updateLights(A.state.lightsArray),N.sortObjects===!0&&E.sort(Ut,Me),gn=ct.enabled===!1||ct.isPresenting===!1||ct.hasDepthSensing()===!1,gn&&U.addToRenderList(E,T),this.info.autoReset===!0&&this.info.reset(),we===!0&&J.beginShadows();let W=A.state.shadowsArray;if(ot.render(W,T,I),we===!0&&J.endShadows(),(V&&L.hasRenderPass())===!1){let Mt=E.opaque,pt=E.transmissive;if(A.setupLights(),I.isArrayCamera){let _t=I.cameras;if(pt.length>0)for(let Ct=0,Xt=_t.length;Ct<Xt;Ct++){let ie=_t[Ct];Iv(Mt,pt,T,ie)}gn&&U.render(T);for(let Ct=0,Xt=_t.length;Ct<Xt;Ct++){let ie=_t[Ct];Uv(E,T,ie,ie.viewport)}}else pt.length>0&&Iv(Mt,pt,T,I),gn&&U.render(T),Uv(E,T,I)}at!==null&&F===0&&(Pt.updateMultisampleRenderTarget(at),Pt.updateRenderTargetMipmap(at)),V&&L.end(N),T.isScene===!0&&T.onAfterRender(N,T,I),dt.resetDefaultState(),z=-1,nt=null,S.pop(),S.length>0?(A=S[S.length-1],Pt.setTextureUnits(A.state.textureUnits),we===!0&&J.setGlobalState(N.clippingPlanes,A.state.camera)):A=null,v.pop(),v.length>0?E=v[v.length-1]:E=null,P!==null&&P.renderEnd()};function Sl(T,I,K,V){if(T.visible===!1)return;if(T.layers.test(I.layers)){if(T.isGroup)K=T.renderOrder;else if(T.isLOD)T.autoUpdate===!0&&T.update(I);else if(T.isLight)A.pushLight(T),T.castShadow&&A.pushShadow(T);else if(T.isSprite){let Mt=I.isArrayCamera?Pe:Wt;if(!T.frustumCulled||T.intersectsFrustum(Mt)){V&&He.setFromMatrixPosition(T.matrixWorld).applyMatrix4(be);let pt=rt.update(T),_t=T.material;_t.visible&&E.push(T,pt,_t,K,He.z,null,I)}}else if(T.isMesh||T.isLine||T.isPoints){let Mt=I.isArrayCamera?Pe:Wt;if(!T.frustumCulled||T.intersectsFrustum(Mt)){let pt=rt.update(T),_t=T.material;if(V&&(T.boundingSphere!==void 0?(T.boundingSphere===null&&T.computeBoundingSphere(),He.copy(T.boundingSphere.center)):(pt.boundingSphere===null&&pt.computeBoundingSphere(),He.copy(pt.boundingSphere.center)),He.applyMatrix4(T.matrixWorld).applyMatrix4(be)),Array.isArray(_t)){let Ct=pt.groups;for(let Xt=0,ie=Ct.length;Xt<ie;Xt++){let wt=Ct[Xt],se=_t[wt.materialIndex];se&&se.visible&&E.push(T,pt,se,K,He.z,wt,I)}}else _t.visible&&E.push(T,pt,_t,K,He.z,null,I)}}}let mt=T.children;for(let Mt=0,pt=mt.length;Mt<pt;Mt++)Sl(mt[Mt],I,K,V)}function Uv(T,I,K,V){let{opaque:W,transmissive:mt,transparent:Mt}=T;A.setupLightsView(K),we===!0&&J.setGlobalState(N.clippingPlanes,K),V&&j.viewport(lt.copy(V)),W.length>0&&hu(W,I,K),mt.length>0&&hu(mt,I,K),Mt.length>0&&hu(Mt,I,K),j.buffers.depth.setTest(!0),j.buffers.depth.setMask(!0),j.buffers.color.setMask(!0),j.setPolygonOffset(!1)}function Iv(T,I,K,V){if((K.isScene===!0?K.overrideMaterial:null)!==null)return;if(A.state.transmissionRenderTarget[V.id]===void 0){let wt=Ot.has("EXT_color_buffer_half_float")||Ot.has("EXT_color_buffer_float");A.state.transmissionRenderTarget[V.id]=new _i(1,1,{generateMipmaps:!0,type:wt?Qi:ii,minFilter:ea,samples:Math.max(4,qt.samples),stencilBuffer:a,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:re.workingColorSpace})}let mt=A.state.transmissionRenderTarget[V.id],Mt=V.viewport||lt;mt.setSize(Mt.z*N.transmissionResolutionScale,Mt.w*N.transmissionResolutionScale);let pt=N.getRenderTarget(),_t=N.getActiveCubeFace(),Ct=N.getActiveMipmapLevel();N.setRenderTarget(mt),N.getClearColor(tt),gt=N.getClearAlpha(),gt<1&&N.setClearColor(16777215,.5),N.clear(),gn&&U.render(K);let Xt=N.toneMapping;N.toneMapping=Ss;let ie=V.viewport;if(V.viewport!==void 0&&(V.viewport=void 0),A.setupLightsView(V),we===!0&&J.setGlobalState(N.clippingPlanes,V),hu(T,K,V),Pt.updateMultisampleRenderTarget(mt),Pt.updateRenderTargetMipmap(mt),Ot.has("WEBGL_multisampled_render_to_texture")===!1){let wt=!1;for(let se=0,Ke=I.length;se<Ke;se++){let Ne=I[se],{object:Ee,geometry:An,material:Et,group:Bn}=Ne;if(Et.side===bs&&Ee.layers.test(V.layers)){let fe=Et.side;Et.side=qn,Et.needsUpdate=!0,Pv(Ee,K,V,An,Et,Bn),Et.side=fe,Et.needsUpdate=!0,wt=!0}}wt===!0&&(Pt.updateMultisampleRenderTarget(mt),Pt.updateRenderTargetMipmap(mt))}N.setRenderTarget(pt,_t,Ct),N.setClearColor(tt,gt),ie!==void 0&&(V.viewport=ie),N.toneMapping=Xt}function hu(T,I,K){let V=I.isScene===!0?I.overrideMaterial:null;for(let W=0,mt=T.length;W<mt;W++){let Mt=T[W],{object:pt,geometry:_t,group:Ct}=Mt,Xt=Mt.material;Xt.allowOverride===!0&&V!==null&&(Xt=V),pt.layers.test(K.layers)&&Pv(pt,I,K,_t,Xt,Ct)}}function Pv(T,I,K,V,W,mt){P!==null&&W.isNodeMaterial&&P.setObject(T,W),T.onBeforeRender(N,I,K,V,W,mt),T.modelViewMatrix.multiplyMatrices(K.matrixWorldInverse,T.matrixWorld),T.normalMatrix.getNormalMatrix(T.modelViewMatrix),W.onBeforeRender(N,I,K,V,T,mt),W.transparent===!0&&W.side===bs&&W.forceSinglePass===!1?(W.side=qn,W.needsUpdate=!0,N.renderBufferDirect(K,I,V,W,T,mt),W.side=Ka,W.needsUpdate=!0,N.renderBufferDirect(K,I,V,W,T,mt),W.side=bs):N.renderBufferDirect(K,I,V,W,T,mt),T.onAfterRender(N,I,K,V,W,mt)}function Fv(T){let I=0;for(let K of T)K.texture!==null&&I++;return I}function Ml(T,I,K){I.isScene!==!0&&(I=We);let V=Tt.get(T),W=A.state.lights,mt=A.state.shadowsArray,Mt=W.state.version,pt=et.getParameters(T,W.state,mt,I,K,A.state.lightProbeGridArray),_t=et.getProgramCacheKey(pt),Ct=V.programs;V.environment=T.isMeshStandardMaterial||T.isMeshLambertMaterial||T.isMeshPhongMaterial?I.environment:null,V.fog=I.fog;let Xt=T.isMeshStandardMaterial||T.isMeshLambertMaterial&&!T.envMap||T.isMeshPhongMaterial&&!T.envMap;V.envMap=C.get(T.envMap||V.environment,Xt),V.envMapRotation=V.environment!==null&&T.envMap===null?I.environmentRotation:T.envMapRotation,Ct===void 0&&(T.addEventListener("dispose",ce),Ct=new Map,V.programs=Ct,V.programVariants=new Map);let ie=Ct.get(_t);if(ie!==void 0){if(V.currentProgram===ie&&V.lightsStateVersion===Mt)return zv(T,pt),ie}else pt.uniforms=et.getUniforms(T),P!==null&&T.isNodeMaterial&&P.build(T,K,pt),T.onBeforeCompile(pt,N),ie=et.acquireProgram(pt,_t),Ct.set(_t,ie),V.uniforms=pt.uniforms;let wt=V.uniforms;return(!T.isShaderMaterial&&!T.isRawShaderMaterial||T.clipping===!0)&&(wt.clippingPlanes=J.uniform),zv(T,pt),V.needsLights=Pw(T),V.lightsStateVersion=Mt,V.needsLights&&(wt.ambientLightColor.value=W.state.ambient,wt.lightProbe.value=W.state.probe,wt.sunLights.value=W.state.sun,wt.sunLightShadows.value=W.state.sunShadow,wt.directionalLights.value=W.state.directional,wt.directionalLightShadows.value=W.state.directionalShadow,wt.spotLights.value=W.state.spot,wt.spotLightShadows.value=W.state.spotShadow,wt.rectAreaLights.value=W.state.rectArea,wt.ltc_1.value=W.state.rectAreaLTC1,wt.ltc_2.value=W.state.rectAreaLTC2,wt.pointLights.value=W.state.point,wt.pointLightShadows.value=W.state.pointShadow,wt.hemisphereLights.value=W.state.hemi,wt.sunShadowMatrix.value=W.state.sunShadowMatrix,wt.sunShadowCascade.value=W.state.sunShadowCascade,wt.directionalShadowMatrix.value=W.state.directionalShadowMatrix,wt.spotLightMatrix.value=W.state.spotLightMatrix,wt.spotLightMap.value=W.state.spotLightMap,wt.pointShadowMatrix.value=W.state.pointShadowMatrix),V.numLightProbeGrids=Fv(A.state.lightProbeGridArray),V.currentProgram=ie,V.uniformsList=null,ie}function Ow(T,I,K,V,W){let mt=Tt.get(T),Mt=mt.currentProgram.id+","+V+","+W,pt=mt.programVariants.get(Mt);return pt===void 0?(pt=Ml(T,I,K),mt.programVariants.set(Mt,pt)):(mt.currentProgram=pt,mt.uniformsList=null,mt.outputColorSpace=V,mt.toneMapping=W),pt}function Bv(T){if(T.uniformsList===null){let I=T.currentProgram.getUniforms();T.uniformsList=_l.seqWithValue(I.seq,T.uniforms)}return T.uniformsList}function zv(T,I){let K=Tt.get(T);K.outputColorSpace=I.outputColorSpace,K.batching=I.batching,K.batchingColor=I.batchingColor,K.instancing=I.instancing,K.instancingColor=I.instancingColor,K.instancingMorph=I.instancingMorph,K.skinning=I.skinning,K.morphTargets=I.morphTargets,K.morphNormals=I.morphNormals,K.morphColors=I.morphColors,K.morphTargetsCount=I.morphTargetsCount,K.numClippingPlanes=I.numClippingPlanes,K.numIntersection=I.numClipIntersection,K.vertexAlphas=I.vertexAlphas,K.vertexTangents=I.vertexTangents,K.toneMapping=I.toneMapping}function Uw(T,I,K,V,W){I.isScene!==!0&&(I=We),Pt.resetTextureUnits();let mt=I.fog,Mt=V.isMeshStandardMaterial||V.isMeshLambertMaterial||V.isMeshPhongMaterial?I.environment:null,pt=at===null?N.outputColorSpace:at.isXRRenderTarget===!0?at.texture.colorSpace:re.workingColorSpace,_t=V.isMeshStandardMaterial||V.isMeshLambertMaterial&&!V.envMap||V.isMeshPhongMaterial&&!V.envMap,Ct=C.get(V.envMap||Mt,_t),Xt=V.vertexColors===!0&&!!K.attributes.color&&K.attributes.color.itemSize===4,ie=!!K.attributes.tangent&&(!!V.normalMap||V.anisotropy>0),wt=!!K.morphAttributes.position,se=!!K.morphAttributes.normal,Ke=!!K.morphAttributes.color,Ne=Ss;V.toneMapped&&(at===null||at.isXRRenderTarget===!0)&&(Ne=N.toneMapping);let Ee=K.morphAttributes.position||K.morphAttributes.normal||K.morphAttributes.color,An=Ee!==void 0?Ee.length:0,Et=Tt.get(V),Bn=A.state.lights;if(we===!0&&(en===!0||T!==nt)){let Ge=T===nt&&V.id===z;J.setState(V,T,Ge)}let fe=!1,ja=!1;V.version===Et.__version?Et.needsLights&&Et.lightsStateVersion!==Bn.state.version||W.isBatchedMesh&&Et.batching===!1||!W.isBatchedMesh&&Et.batching===!0||W.isBatchedMesh&&Et.batchingColor===!0&&W._colorsTexture===null||W.isBatchedMesh&&Et.batchingColor===!1&&W._colorsTexture!==null||W.isInstancedMesh&&Et.instancing===!1||!W.isInstancedMesh&&Et.instancing===!0||W.isSkinnedMesh&&Et.skinning===!1||!W.isSkinnedMesh&&Et.skinning===!0||W.isInstancedMesh&&Et.instancingColor===!0&&W.instanceColor===null||W.isInstancedMesh&&Et.instancingColor===!1&&W.instanceColor!==null||W.isInstancedMesh&&Et.instancingMorph===!0&&W.morphTexture===null||W.isInstancedMesh&&Et.instancingMorph===!1&&W.morphTexture!==null||Et.envMap!==Ct||V.fog===!0&&Et.fog!==mt||Et.numClippingPlanes!==void 0&&(Et.numClippingPlanes!==J.numPlanes||Et.numIntersection!==J.numIntersection)||Et.vertexAlphas!==Xt||Et.vertexTangents!==ie||Et.morphTargets!==wt||Et.morphNormals!==se||Et.morphColors!==Ke||Et.morphTargetsCount!==An||Et.numLightProbeGrids!==Fv(A.state.lightProbeGridArray)?fe=!0:(Et.outputColorSpace!==pt||Et.toneMapping!==Ne)&&(ja=!0):(fe=!0,Et.__version=V.version);let Cn=Et.currentProgram;(fe===!0||ja===!0)&&(Cn=ja===!0?Ow(V,I,W,pt,Ne):Ml(V,I,W),P&&V.isNodeMaterial&&P.onUpdateProgram(V,Cn,Et));let pu=!1,sa=!1,$a=!1,ue=Cn.getUniforms(),vn=Et.uniforms;if(j.useProgram(Cn.program)&&(pu=!0,sa=!0,$a=!0),V.id!==z&&(z=V.id,sa=!0),pu||nt!==T){j.buffers.depth.getReversed()&&T.reversedDepth!==!0&&(T._reversedDepth=!0,T.updateProjectionMatrix()),ue.setValue(D,"projectionMatrix",T.projectionMatrix),ue.setValue(D,"viewMatrix",T.matrixWorldInverse);let cn=ue.map.cameraPosition;cn!==void 0&&cn.setValue(D,Pn.setFromMatrixPosition(T.matrixWorld)),qt.logarithmicDepthBuffer&&ue.setValue(D,"logDepthBufFC",2/(Math.log(T.far+1)/Math.LN2)),(V.isMeshPhongMaterial||V.isMeshToonMaterial||V.isMeshLambertMaterial||V.isMeshBasicMaterial||V.isMeshStandardMaterial||V.isShaderMaterial)&&ue.setValue(D,"isOrthographic",T.isOrthographicCamera===!0),nt!==T&&(nt=T,sa=!0,$a=!0)}if(Et.needsLights&&(Bn.state.sunShadowMap.length>0&&ue.setValue(D,"sunShadowMap",Bn.state.sunShadowMap,Pt),Bn.state.directionalShadowMap.length>0&&ue.setValue(D,"directionalShadowMap",Bn.state.directionalShadowMap,Pt),Bn.state.spotShadowMap.length>0&&ue.setValue(D,"spotShadowMap",Bn.state.spotShadowMap,Pt),Bn.state.pointShadowMap.length>0&&ue.setValue(D,"pointShadowMap",Bn.state.pointShadowMap,Pt)),W.isSkinnedMesh){ue.setOptional(D,W,"bindMatrix"),ue.setOptional(D,W,"bindMatrixInverse");let Ge=W.skeleton;Ge&&(Ge.boneTexture===null&&Ge.computeBoneTexture(),ue.setValue(D,"boneTexture",Ge.boneTexture,Pt))}W.isBatchedMesh&&(ue.setOptional(D,W,"batchingTexture"),ue.setValue(D,"batchingTexture",W._matricesTexture,Pt),ue.setOptional(D,W,"batchingIdTexture"),ue.setValue(D,"batchingIdTexture",W._indirectTexture,Pt),ue.setOptional(D,W,"batchingColorTexture"),W._colorsTexture!==null&&ue.setValue(D,"batchingColorTexture",W._colorsTexture,Pt));let Fi=K.morphAttributes;if((Fi.position!==void 0||Fi.normal!==void 0||Fi.color!==void 0)&&$.update(W,K,Cn),(sa||Et.receiveShadow!==W.receiveShadow)&&(Et.receiveShadow=W.receiveShadow,ue.setValue(D,"receiveShadow",W.receiveShadow)),(V.isMeshStandardMaterial||V.isMeshLambertMaterial||V.isMeshPhongMaterial)&&V.envMap===null&&I.environment!==null&&(vn.envMapIntensity.value=I.environmentIntensity),vn.dfgLUT!==void 0&&(vn.dfgLUT.value=aL()),sa){if(ue.setValue(D,"toneMappingExposure",N.toneMappingExposure),Et.needsLights&&Iw(vn,$a),mt&&V.fog===!0&&Z.refreshFogUniforms(vn,mt),Z.refreshMaterialUniforms(vn,V,ft,Nt,A.state.transmissionRenderTarget[T.id]),Et.needsLights&&Et.numLightProbeGrids>0){let Ge=y,cn=0;for(let Ts of A.state.lightProbeGridArray)Ts.texture!==null&&(Ge.textures[cn]=Ts.texture,Ge.min[cn]=Ts.boundingBox.min,Ge.max[cn]=Ts.boundingBox.max,Ge.resolution[cn]=Ts.resolution,cn++);for(let Ts in Ge)Ge[Ts].length=cn;vn.probesSH.value=Ge.textures,vn.probesMin.value=Ge.min,vn.probesMax.value=Ge.max,vn.probesResolution.value=Ge.resolution}_l.upload(D,Bv(Et),vn,Pt)}if(V.isShaderMaterial&&V.uniformsNeedUpdate===!0&&(_l.upload(D,Bv(Et),vn,Pt),V.uniformsNeedUpdate=!1),V.isSpriteMaterial&&ue.setValue(D,"center",W.center),ue.setValue(D,"modelViewMatrix",W.modelViewMatrix),ue.setValue(D,"normalMatrix",W.normalMatrix),ue.setValue(D,"modelMatrix",W.matrixWorld),V.uniformsGroups!==void 0){let Ge=V.uniformsGroups;for(let cn=0,Ts=Ge.length;cn<Ts;cn++){let Gv=Ge[cn];St.update(Gv,Cn),St.bind(Gv,Cn)}}return Cn}function Iw(T,I){T.ambientLightColor.needsUpdate=I,T.lightProbe.needsUpdate=I,T.sunLights.needsUpdate=I,T.sunLightShadows.needsUpdate=I,T.directionalLights.needsUpdate=I,T.directionalLightShadows.needsUpdate=I,T.pointLights.needsUpdate=I,T.pointLightShadows.needsUpdate=I,T.spotLights.needsUpdate=I,T.spotLightShadows.needsUpdate=I,T.rectAreaLights.needsUpdate=I,T.hemisphereLights.needsUpdate=I}function Pw(T){return T.isMeshLambertMaterial||T.isMeshToonMaterial||T.isMeshPhongMaterial||T.isMeshStandardMaterial||T.isShadowMaterial||T.isShaderMaterial&&T.lights===!0}this.getActiveCubeFace=function(){return B},this.getActiveMipmapLevel=function(){return F},this.getRenderTarget=function(){return at},this.setRenderTargetTextures=function(T,I,K){let V=Tt.get(T);V.__autoAllocateDepthBuffer=T.resolveDepthBuffer===!1,V.__autoAllocateDepthBuffer===!1&&(V.__useRenderToTexture=!1),Tt.get(T.texture).__webglTexture=I,Tt.get(T.depthTexture).__webglTexture=V.__autoAllocateDepthBuffer?void 0:K,V.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(T,I){let K=Tt.get(T);K.__webglFramebuffer=I,K.__useDefaultFramebuffer=I===void 0},this.setRenderTarget=function(T,I=0,K=0){at=T,B=I,F=K;let V=null,W=!1,mt=!1;if(T){let pt=Tt.get(T);if(pt.__useDefaultFramebuffer!==void 0){j.bindFramebuffer(D.FRAMEBUFFER,pt.__webglFramebuffer),lt.copy(T.viewport),bt.copy(T.scissor),It=T.scissorTest,j.viewport(lt),j.scissor(bt),j.setScissorTest(It),z=-1;return}else if(pt.__webglFramebuffer===void 0)Pt.setupRenderTarget(T);else if(pt.__hasExternalTextures)Pt.rebindTextures(T,Tt.get(T.texture).__webglTexture,Tt.get(T.depthTexture).__webglTexture);else if(T.depthBuffer){let Xt=T.depthTexture;if(pt.__boundDepthTexture!==Xt){if(Xt!==null&&Tt.has(Xt)&&(T.width!==Xt.image.width||T.height!==Xt.image.height))throw new Error("THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.");Pt.setupDepthRenderbuffer(T)}}let _t=T.texture;(_t.isData3DTexture||_t.isDataArrayTexture||_t.isCompressedArrayTexture)&&(mt=!0);let Ct=Tt.get(T).__webglFramebuffer;T.isWebGLCubeRenderTarget?(Array.isArray(Ct[I])?V=Ct[I][K]:V=Ct[I],W=!0):T.samples>0&&Pt.useMultisampledRTT(T)===!1?V=Tt.get(T).__webglMultisampledFramebuffer:Array.isArray(Ct)?V=Ct[K]:V=Ct,lt.copy(T.viewport),bt.copy(T.scissor),It=T.scissorTest}else lt.copy(Lt).multiplyScalar(ft).floor(),bt.copy(te).multiplyScalar(ft).floor(),It=ee;if(K!==0&&(V=q),j.bindFramebuffer(D.FRAMEBUFFER,V)&&j.drawBuffers(T,V),j.viewport(lt),j.scissor(bt),j.setScissorTest(It),W){let pt=Tt.get(T.texture);D.framebufferTexture2D(D.FRAMEBUFFER,D.COLOR_ATTACHMENT0,D.TEXTURE_CUBE_MAP_POSITIVE_X+I,pt.__webglTexture,K)}else if(mt){let pt=I;for(let _t=0;_t<T.textures.length;_t++){let Ct=Tt.get(T.textures[_t]);D.framebufferTextureLayer(D.FRAMEBUFFER,D.COLOR_ATTACHMENT0+_t,Ct.__webglTexture,K,pt)}}else if(T!==null&&K!==0){let pt=Tt.get(T.texture);D.framebufferTexture2D(D.FRAMEBUFFER,D.COLOR_ATTACHMENT0,D.TEXTURE_2D,pt.__webglTexture,K)}z=-1};function Hv(T){let I=Tt.get(T);return(I.__readFormat!==T.format||I.__readType!==T.type)&&(I.__readFormat=T.format,I.__readType=T.type,I.__formatReadable=qt.textureFormatReadable(T.format),I.__typeReadable=qt.textureTypeReadable(T.type)),I}this.readRenderTargetPixels=function(T,I,K,V,W,mt,Mt,pt=0){if(!(T&&T.isWebGLRenderTarget)){Ht("WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let _t=Tt.get(T).__webglFramebuffer;if(T.isWebGLCubeRenderTarget&&Mt!==void 0&&(_t=_t[Mt],Array.isArray(_t)&&(_t=_t[0])),_t){j.bindFramebuffer(D.FRAMEBUFFER,_t);try{let Ct=T.textures[pt],Xt=Ct.format,ie=Ct.type;T.textures.length>1&&D.readBuffer(D.COLOR_ATTACHMENT0+pt);let wt=Hv(Ct);if(wt.__formatReadable===!1){Ht("WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(wt.__typeReadable===!1){Ht("WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}I>=0&&I<=T.width-V&&K>=0&&K<=T.height-W&&D.readPixels(I,K,V,W,ut.convert(Xt),ut.convert(ie),mt)}finally{let Ct=at!==null?Tt.get(at).__webglFramebuffer:null;j.bindFramebuffer(D.FRAMEBUFFER,Ct)}}},this.readRenderTargetPixelsAsync=async function(T,I,K,V,W,mt,Mt,pt=0){if(!(T&&T.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let _t=Tt.get(T).__webglFramebuffer;if(T.isWebGLCubeRenderTarget&&Mt!==void 0&&(_t=_t[Mt],Array.isArray(_t)&&(_t=_t[0])),_t)if(I>=0&&I<=T.width-V&&K>=0&&K<=T.height-W){j.bindFramebuffer(D.FRAMEBUFFER,_t);let Ct=T.textures[pt],Xt=Ct.format,ie=Ct.type;T.textures.length>1&&D.readBuffer(D.COLOR_ATTACHMENT0+pt);let wt=Hv(Ct);if(wt.__formatReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(wt.__typeReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");let se=D.createBuffer();D.bindBuffer(D.PIXEL_PACK_BUFFER,se),D.bufferData(D.PIXEL_PACK_BUFFER,mt.byteLength,D.STREAM_READ),D.readPixels(I,K,V,W,ut.convert(Xt),ut.convert(ie),0),D.bindBuffer(D.PIXEL_PACK_BUFFER,null);let Ke=at!==null?Tt.get(at).__webglFramebuffer:null;j.bindFramebuffer(D.FRAMEBUFFER,Ke);let Ne=D.fenceSync(D.SYNC_GPU_COMMANDS_COMPLETE,0);return D.flush(),await DM(D,Ne,4),D.bindBuffer(D.PIXEL_PACK_BUFFER,se),D.getBufferSubData(D.PIXEL_PACK_BUFFER,0,mt),D.bindBuffer(D.PIXEL_PACK_BUFFER,null),D.deleteBuffer(se),D.deleteSync(Ne),mt}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(T,I=null,K=0){let V=Math.pow(2,-K),W=Math.floor(T.image.width*V),mt=Math.floor(T.image.height*V),Mt=I!==null?I.x:0,pt=I!==null?I.y:0;Pt.setTexture2D(T,0),D.copyTexSubImage2D(D.TEXTURE_2D,K,0,0,Mt,pt,W,mt),j.unbindTexture()},this.copyTextureToTexture=function(T,I,K=null,V=null,W=0,mt=0){let Mt,pt,_t,Ct,Xt,ie,wt,se,Ke,Ne=T.isCompressedTexture?T.mipmaps[mt]:T.image;if(K!==null)Mt=K.max.x-K.min.x,pt=K.max.y-K.min.y,_t=K.isBox3?K.max.z-K.min.z:1,Ct=K.min.x,Xt=K.min.y,ie=K.isBox3?K.min.z:0;else{let ue=Math.pow(2,-W);Mt=Math.floor(Ne.width*ue),pt=Math.floor(Ne.height*ue),T.isDataArrayTexture?_t=Ne.depth:T.isData3DTexture?_t=Math.floor(Ne.depth*ue):_t=1,Ct=0,Xt=0,ie=0}V!==null?(wt=V.x,se=V.y,Ke=V.z):(wt=0,se=0,Ke=0);let Ee=ut.convert(I.format),An=ut.convert(I.type),Et;I.isData3DTexture?(Pt.setTexture3D(I,0),Et=D.TEXTURE_3D):I.isDataArrayTexture||I.isCompressedArrayTexture?(Pt.setTexture2DArray(I,0),Et=D.TEXTURE_2D_ARRAY):(Pt.setTexture2D(I,0),Et=D.TEXTURE_2D),j.activeTexture(D.TEXTURE0),j.pixelStorei(D.UNPACK_FLIP_Y_WEBGL,I.flipY),j.pixelStorei(D.UNPACK_PREMULTIPLY_ALPHA_WEBGL,I.premultiplyAlpha),j.pixelStorei(D.UNPACK_ALIGNMENT,I.unpackAlignment);let Bn=j.getParameter(D.UNPACK_ROW_LENGTH),fe=j.getParameter(D.UNPACK_IMAGE_HEIGHT),ja=j.getParameter(D.UNPACK_SKIP_PIXELS),Cn=j.getParameter(D.UNPACK_SKIP_ROWS),pu=j.getParameter(D.UNPACK_SKIP_IMAGES);j.pixelStorei(D.UNPACK_ROW_LENGTH,Ne.width),j.pixelStorei(D.UNPACK_IMAGE_HEIGHT,Ne.height),j.pixelStorei(D.UNPACK_SKIP_PIXELS,Ct),j.pixelStorei(D.UNPACK_SKIP_ROWS,Xt),j.pixelStorei(D.UNPACK_SKIP_IMAGES,ie);let sa=T.isDataArrayTexture||T.isData3DTexture,$a=I.isDataArrayTexture||I.isData3DTexture;if(T.isDepthTexture){let ue=Tt.get(T),vn=Tt.get(I),Fi=Tt.get(ue.__renderTarget),Ge=Tt.get(vn.__renderTarget);j.bindFramebuffer(D.READ_FRAMEBUFFER,Fi.__webglFramebuffer),j.bindFramebuffer(D.DRAW_FRAMEBUFFER,Ge.__webglFramebuffer);for(let cn=0;cn<_t;cn++)sa&&(D.framebufferTextureLayer(D.READ_FRAMEBUFFER,D.COLOR_ATTACHMENT0,Tt.get(T).__webglTexture,W,ie+cn),D.framebufferTextureLayer(D.DRAW_FRAMEBUFFER,D.COLOR_ATTACHMENT0,Tt.get(I).__webglTexture,mt,Ke+cn)),D.blitFramebuffer(Ct,Xt,Ct+Mt,Xt+pt,wt,se,wt+Mt,se+pt,D.DEPTH_BUFFER_BIT,D.NEAREST);j.bindFramebuffer(D.READ_FRAMEBUFFER,null),j.bindFramebuffer(D.DRAW_FRAMEBUFFER,null)}else if(W!==0||T.isRenderTargetTexture||Tt.has(T)){let ue=Tt.get(T),vn=Tt.get(I);j.bindFramebuffer(D.READ_FRAMEBUFFER,R),j.bindFramebuffer(D.DRAW_FRAMEBUFFER,G);for(let Fi=0;Fi<_t;Fi++)sa?D.framebufferTextureLayer(D.READ_FRAMEBUFFER,D.COLOR_ATTACHMENT0,ue.__webglTexture,W,ie+Fi):D.framebufferTexture2D(D.READ_FRAMEBUFFER,D.COLOR_ATTACHMENT0,D.TEXTURE_2D,ue.__webglTexture,W),$a?D.framebufferTextureLayer(D.DRAW_FRAMEBUFFER,D.COLOR_ATTACHMENT0,vn.__webglTexture,mt,Ke+Fi):D.framebufferTexture2D(D.DRAW_FRAMEBUFFER,D.COLOR_ATTACHMENT0,D.TEXTURE_2D,vn.__webglTexture,mt),W!==0?D.blitFramebuffer(Ct,Xt,Ct+Mt,Xt+pt,wt,se,wt+Mt,se+pt,D.COLOR_BUFFER_BIT,D.NEAREST):$a?D.copyTexSubImage3D(Et,mt,wt,se,Ke+Fi,Ct,Xt,Mt,pt):D.copyTexSubImage2D(Et,mt,wt,se,Ct,Xt,Mt,pt);j.bindFramebuffer(D.READ_FRAMEBUFFER,null),j.bindFramebuffer(D.DRAW_FRAMEBUFFER,null)}else $a?T.isDataTexture||T.isData3DTexture?D.texSubImage3D(Et,mt,wt,se,Ke,Mt,pt,_t,Ee,An,Ne.data):I.isCompressedArrayTexture?D.compressedTexSubImage3D(Et,mt,wt,se,Ke,Mt,pt,_t,Ee,Ne.data):D.texSubImage3D(Et,mt,wt,se,Ke,Mt,pt,_t,Ee,An,Ne):T.isDataTexture?D.texSubImage2D(D.TEXTURE_2D,mt,wt,se,Mt,pt,Ee,An,Ne.data):T.isCompressedTexture?D.compressedTexSubImage2D(D.TEXTURE_2D,mt,wt,se,Ne.width,Ne.height,Ee,Ne.data):D.texSubImage2D(D.TEXTURE_2D,mt,wt,se,Mt,pt,Ee,An,Ne);j.pixelStorei(D.UNPACK_ROW_LENGTH,Bn),j.pixelStorei(D.UNPACK_IMAGE_HEIGHT,fe),j.pixelStorei(D.UNPACK_SKIP_PIXELS,ja),j.pixelStorei(D.UNPACK_SKIP_ROWS,Cn),j.pixelStorei(D.UNPACK_SKIP_IMAGES,pu),mt===0&&I.generateMipmaps===!0&&I.mipmapsAutoUpdate===!0&&D.generateMipmap(Et),j.unbindTexture()},this.initRenderTarget=function(T){Tt.get(T).__webglFramebuffer===void 0&&Pt.setupRenderTarget(T)},this.initTexture=function(T){T.isCubeTexture?Pt.setTextureCube(T,0):T.isData3DTexture?Pt.setTexture3D(T,0):T.isDataArrayTexture||T.isCompressedArrayTexture?Pt.setTexture2DArray(T,0):Pt.setTexture2D(T,0),j.unbindTexture()},this.resetState=function(){B=0,F=0,at=null,j.reset(),dt.reset()},typeof __THREE_DEVTOOLS__!="undefined"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return Ui}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(t){this._outputColorSpace=t;let n=this.getContext();n.drawingBufferColorSpace=re._getDrawingBufferColorSpace(t),n.unpackColorSpace=re._getUnpackColorSpace()}}});function oL(){let e=document.createElement("canvas");e.width=512,e.height=280;let t=e.getContext("2d");t&&(t.fillStyle="#FFFFFF",t.fillRect(0,0,512,280),t.fillStyle="#F1F5F9",t.fillRect(16,16,480,248),t.fillStyle="#1E293B",t.font="bold 20px sans-serif",t.fillText("WORKPILOT    /    OPERATIONS",34,52),[{h:110,col:"#6366F1"},{h:150,col:"#3B82F6"},{h:85,col:"#F59E0B"},{h:135,col:"#10B981"},{h:165,col:"#EC4899"}].forEach((s,a)=>{t.fillStyle=s.col,t.fillRect(46+a*54,224-s.h,34,s.h)}),t.strokeStyle="#E2E8F0",t.lineWidth=18,t.beginPath(),t.arc(405,148,52,0,Math.PI*2),t.stroke(),t.strokeStyle="#6366F1",t.beginPath(),t.arc(405,148,52,-Math.PI/2,Math.PI*.9),t.stroke());let n=new ul(e);return n.needsUpdate=!0,n}function lL(){let e=document.createElement("canvas");e.width=512,e.height=512;let t=e.getContext("2d");if(t){t.fillStyle="#F6F8FC",t.fillRect(0,0,512,512),t.strokeStyle="#E6ECF5",t.lineWidth=2;for(let i=0;i<=512;i+=64)t.beginPath(),t.moveTo(i,0),t.lineTo(i,512),t.stroke(),t.beginPath(),t.moveTo(0,i),t.lineTo(512,i),t.stroke()}let n=new ul(e);return n.wrapS=Rr,n.wrapT=Rr,n.repeat.set(3,3),n}function Tn(e,t=.55){return new Lr({color:e,roughness:t,metalness:.05})}function cL(e,t,n){return new me(new qc(e,t,5,12),n)}function Nv(e,t,n,i,s=0){let a=new ei,r=new me(new ni(e,.1,t),Tn("#FFFFFF",.4));r.position.y=.85,r.castShadow=!0,r.receiveShadow=!0,a.add(r);let o=Tn("#CBD5E1",.5),l=e/2-.12,c=t/2-.12;for(let[f,p]of[[-l,-c],[l,-c],[-l,c],[l,c]]){let d=new me(new ta(.045,.04,.82,12),o);d.position.set(f,.41,p),d.castShadow=!0,a.add(d)}return a.position.set(n,.25,i),a.rotation.y=s,a}function xw(e,t,n,i=0,s="#6366F1"){let a=new ei,r=new me(new ni(.95,.56,.05),Tn("#E2E8F0",.35));r.position.y=.38,r.castShadow=!0,a.add(r);let o=new me(new Wa(.86,.47),new Lr({color:s,emissive:s,emissiveIntensity:.25,roughness:.25}));o.position.set(0,.38,.028),a.add(o);let l=new me(new ni(.12,.18,.08),Tn("#CBD5E1",.4));l.position.set(0,.09,-.02),a.add(l);let c=new me(new ni(.32,.03,.2),Tn("#CBD5E1",.4));return c.position.set(0,.015,0),a.add(c),a.position.set(e,t,n),a.rotation.y=i,a}function Rv(e,t,n=1){let i=new ei,s=new me(new ta(.24,.18,.38,16),Tn("#FFFFFF",.45));s.position.y=.19,s.castShadow=!0,i.add(s);let a=new me(new ta(.21,.21,.04,16),Tn("#78350F",.9));a.position.y=.37,i.add(a);let r=Tn("#22C55E",.55),o=Tn("#16A34A",.55),l=[[0,.62,0,.26,!1],[-.16,.54,.1,.18,!0],[.18,.56,-.08,.19,!1],[.04,.78,.06,.17,!0]];for(let[c,f,p,d,h]of l){let x=new me(new dl(d,16,16),h?o:r);x.position.set(c,f,p),x.castShadow=!0,i.add(x)}return i.position.set(e,.25,t),i.scale.setScalar(n),i}function uL(e,t,n=0){let i=new ei,s=new me(new ni(.54,.1,.5),Tn("#E2E8F0",.6));s.position.y=.5,s.castShadow=!0,i.add(s);let a=new me(new ni(.52,.52,.1),Tn("#CBD5E1",.6));a.position.set(0,.78,-.22),a.castShadow=!0,i.add(a);let r=new me(new ta(.05,.05,.45,10),Tn("#94A3B8",.4));r.position.y=.24,i.add(r);let o=new me(new ta(.28,.28,.05,16),Tn("#94A3B8",.4));return o.position.y=.025,i.add(o),i.position.set(e,.25,t),i.rotation.y=n,i}function Dv(e,t,n,i){let s=new me(new ni(...t),Tn(i));return s.position.fromArray(n),s.castShadow=s.receiveShadow=!0,e.add(s),s}function zr(e,t,n,i){let s=new ei;return s.position.set(t,n,i),e.add(s),s}function hL(e,t,n){let[i,s,a]=yw[t],r=zr(e,i,.26,s);r.rotation.y=a;let o=zr(r,0,0,0),l=t==="you"?"#5d63e8":Gr[t].color,c=dL[n],f=fL[n],p=(E,A,v,S)=>{let L=new me(new dl(1,16,12),Tn(S));return L.position.fromArray(A),L.scale.fromArray(v),L.castShadow=!0,E.add(L),L},d=(E,A,v,S,L)=>{let N=cL(v,S,Tn(L));return N.position.y=A,N.castShadow=!0,E.add(N),N},h=[],x=[],b=[],g=[];for(let E of[-1,1]){let A=zr(o,E*.108,.79,0);h.push(A),d(A,-.17,.102,.22,"#354155");let v=zr(A,0,-.36,0);g.push(v),d(v,-.17,.084,.22,"#354155"),p(v,[0,-.355,.044],[.103,.075,.17],"#1e293b");let S=zr(o,E*.249,1.245,0);x.push(S),d(S,-.123,.09,.16,l);let L=zr(S,0,-.29,0);b.push(L),d(L,-.111,.067,.135,c),p(L,[0,-.26,0],[.074,.091,.07],c)}d(o,1.055,.24,.23,l).scale.z=.72,d(o,1.37,.098,.12,c),p(o,[0,1.315,.04],[.159,.042,.12],"#fff"),Dv(o,[.102,.123,.017],[.104,1.14,.162],"#fff"),Dv(o,[.078,.027,.018],[.104,1.161,.174],"#354155");let u=zr(o,0,1.6,0);p(u,[0,0,0],[.236,.273,.217],c),p(u,[0,.143,-.046],[.254,.175,.232],f),p(u,[-.095,.148,.116],[.149,.089,.091],f),(n===0||n===3)&&p(u,[0,.212,-.19],[.143,.146,.145],f),n===2&&p(u,[.18,.12,-.03],[.11,.19,.19],f);for(let E of[-1,1])if(p(u,[E*.225,-.025,0],[.046,.065,.047],c),p(u,[E*.09,0,.203],[.021,.029,.018],"#172033"),n===1||n===4){let A=new me(new Zc(.068,.009,6,18),Tn("#172033"));A.position.set(E*.085,0,.211),u.add(A)}p(u,[0,-.048,.211],[.031,.033,.032],c);let m=p(u,[0,-.109,.2],[.05,.013,.012],"#673b3a"),_=new me(new Yc(.405,.455,48),new Dr({color:l}));_.rotation.x=-Math.PI/2,_.position.y=.013,r.add(_);let y=p(r,[0,.003,0],[.34,.004,.23],"#26334a");return y.material.transparent=!0,y.material.opacity=.14,r.traverse(E=>{E.userData.agentKey=t}),{root:r,body:o,head:u,legs:h,arms:x,knees:g,elbows:b,mouth:m,ring:_,stride:0,pace:0}}function bw({selected:e,onSelect:t,states:n,activeSpeakerKey:i,cue:s,displayOnly:a=!1}){let r=(0,tn.useRef)(s);r.current=s;let o=(0,tn.useRef)(null),l=(0,tn.useRef)(null),c=(0,tn.useRef)(n),f=(0,tn.useRef)(e),p=(0,tn.useRef)(i),d=(0,tn.useRef)(t);c.current=n,f.current=e,p.current=i,d.current=t;let[h,x]=(0,tn.useState)(!0),[b,g]=(0,tn.useState)(null),[u,m]=(0,tn.useState)(0),_=(0,tn.useRef)(0);return _.current=u,(0,tn.useEffect)(()=>{let y=o.current,E=l.current;if(!y||!E)return;let A;try{A=new Yh({canvas:E,antialias:!0,alpha:!0,powerPreference:"high-performance"})}catch{x(!1);return}if(!A.getContext()){x(!1);return}A.setPixelRatio(Math.min(window.devicePixelRatio||1,2)),A.shadowMap.enabled=!0,A.shadowMap.type=nh,A.toneMapping=eu,A.toneMappingExposure=1.08;let v=new zc;v.background=new Qt("#e9eef4");let S=new Qc(16777215,12898011,1.35);v.add(S);let L=new fl(16776171,1.3);L.position.set(10,16,11),L.castShadow=!0,L.shadow.mapSize.set(1024,1024),L.shadow.camera.near=1,L.shadow.camera.far=40;let N=13;L.shadow.camera.left=-N,L.shadow.camera.right=N,L.shadow.camera.top=N,L.shadow.camera.bottom=-N,L.shadow.bias=-5e-4,v.add(L);let O=new fl(14739455,.5);O.position.set(-10,9,-8),v.add(O);let P=new Or(-6,6,4,-4,-30,60),q=16,R=(D,ne,Ot)=>{let qt=Math.max(D/Math.max(ne,1),.5),j=Math.max(4.42+Math.abs(Ot)*3,8.87/qt);P.left=-j*qt,P.right=j*qt,P.top=j,P.bottom=-j,P.updateProjectionMatrix();let le=Math.PI/2-.105+Ot;P.position.set(Math.cos(le)*q,9.8,Math.sin(le)*q),P.lookAt(0,1.93,0)},G=new ei;v.add(G);let B="#354155",F="#f8fafd",at="#cbd5e1",z=(D,ne,Ot)=>Dv(G,D,ne,Ot),nt=z([16,.27,8.2],[0,.115,0],F);nt.material.map=lL(),nt.material.map.repeat.set(2,1),z([16.05,.09,8.25],[0,-.05,0],B);let lt=new Lr({color:"#b2d6eb",transparent:!0,opacity:.22,depthWrite:!1});for(let D of[-1,1]){let ne=z([.04,3.55,8],[D*7.93,2,0],F);ne.material=lt,ne.castShadow=!1,z([.09,.09,8],[D*7.93,3.8,0],B);for(let j of[-4,-1.3,1.3,4])z([.075,3.6,.075],[D*7.93,2,j],B);z([5.7,3.55,.13],[D*5.08,2,-4],"#c9e0ef");for(let j=0;j<12;j++){let le=.65+1.3*Math.abs(Math.sin(j*4.3));z([.43,le,.04],[D*(2.48+j*.467),.25+le/2,-3.91],j%2?"#aec5db":"#b6cee0")}for(let j=0;j<5;j++)z([.074,3.62,.09],[D*(2.23+j*1.42),2,-3.82],B);z([5.71,.1,.12],[D*5.07,3.77,-3.83],B),z([5.68,.12,.24],[D*5.07,.52,-3.77],F),z([1.66,1.22,.61],[D*6.56,.86,-3.25],F);for(let j=0;j<3;j++)z([.48,.95,.045],[D*6.56+(j-1)*.53,.84,-2.93],at),z([.17,.04,.05],[D*6.56+(j-1)*.53,1.15,-2.89],B);for(let j=0;j<5;j++)z([.11,.32+j%3*.065,.27],[D*6.56+j*.125-.35,1.64+j%3*.0325,-3.2],[B,"#5d63e8",at][j%3]);G.add(Rv(D*7.14,-1.9,1.58),Rv(D*7.18,3.18,1.35));let Ot=D*3.65;z([3.88,.025,2.54],[Ot,.265,-1.76],"#dbe4f0"),G.add(Nv(3.02,1.2,Ot,-1.87),xw(Ot,1.15,-2.08,0,D<0?"#5d63e8":"#3b82f6")),z([.81,.035,.28],[Ot,1.174,-1.48],B);for(let j=0;j<4;j++)z([.44+j%2*.19,.028,.009],[Ot-.06,1.4+j*.086,-2.045],F);z([.51,.72,.83],[Ot+D*1.12,.62,-1.9],at);let qt=Rv(Ot+D*1.14,-1.97,.62);qt.position.y=1.16,G.add(qt);for(let j=0;j<3;j++)z([.5,.042,.36],[Ot-D*1.04,1.18+j*.044,-1.7],j===1?B:F);z([3.65,.025,2.62],[D*5.43,.269,1.75],"#cdd8ea"),z([.94,.46,2.29],[D*6.75,.53,1.48],B),z([.23,.9,2.32],[D*7.12,.92,1.48],"#64748b");for(let j of[.95,2.05])z([.76,.18,1.04],[D*6.66,.84,j],"#98a9c3");G.add(Nv(1.15,1.64,D*4.4,1.52)),z([.54,.034,.67],[D*4.38,1.17,1.42],F),z([.12,.035,.61],[D*4.5,1.192,1.42],"#6366f1"),G.add(uL(D*4.4,2.75,Math.PI))}z([4.43,3.62,.24],[0,2,-3.93],B);for(let D=0;D<20;D++)z([.072,3.5,.055],[-2.09+D*.22,2,-3.78],"#536173");z([3.09,1.78,.14],[0,2.4,-3.66],"#172033");let bt=new me(new Wa(2.91,1.59),new Dr({map:oL()}));bt.position.set(0,2.4,-3.58),G.add(bt),G.add(Nv(2.48,.91,0,2.54),xw(.49,1.15,2.62,Math.PI)),z([.68,.04,.24],[.41,1.18,2.25],B),z([.53,.04,.35],[-.68,1.18,2.53],"#5d63e8"),z([.47,.022,.31],[-.68,1.21,2.53],F);let It=Object.fromEntries(_w.map((D,ne)=>[D,hL(G,D,ne)])),tt=window.matchMedia("(prefers-reduced-motion: reduce)"),gt=0,yt="",Nt=0,ft=y.clientWidth||720,Ut=y.clientHeight||400;A.setSize(ft,Ut,!1),R(ft,Ut,_.current);let Me=new ResizeObserver(()=>{y&&(ft=y.clientWidth||720,Ut=y.clientHeight||400,A.setSize(ft,Ut,!1),R(ft,Ut,we))});Me.observe(y);let Lt=new $c,te=new Jt,ee=null,Wt=0,Pe=!1,we=0,en=(D,ne)=>{var le;let Ot=E.getBoundingClientRect();te.x=(D-Ot.left)/Ot.width*2-1,te.y=-((ne-Ot.top)/Ot.height)*2+1,Lt.setFromCamera(te,P);let qt=Hr.map(Tt=>It[Tt].root),j=Lt.intersectObjects(qt,!0);if(j.length>0){let Tt=(le=j[0].object.userData)==null?void 0:le.agentKey;return Tt!=null?Tt:null}return null},be=D=>{ee=D.clientX,Wt=_.current,Pe=!1},Pn=D=>{if(ee!==null){let Ot=D.clientX-ee;Math.abs(Ot)>4&&(Pe=!0);let qt=Math.max(-.55,Math.min(.55,Wt+Ot*.004));m(qt);return}let ne=en(D.clientX,D.clientY);g(ne)},He=D=>{if(ee!==null&&!Pe){let ne=en(D.clientX,D.clientY);ne&&d.current(ne)}ee=null};E.addEventListener("pointerdown",be),window.addEventListener("pointermove",Pn),window.addEventListener("pointerup",He);let We=0,gn=performance.now(),ln=()=>{We=requestAnimationFrame(ln);let D=(performance.now()-gn)*.001;we+=(_.current-we)*.12,R(ft,Ut,we);let ne=f.current,Ot=p.current,qt=Math.min(.06,D-gt);gt=D;let{visit:j,urgent:le,turn:Tt,replying:Pt}=r.current,C=Ot,M=[C,j,Tt].join("/");yt!==M&&(yt=M,Nt=0);let H=C&&C!=="scenario_director",rt=tt.matches,et=It.you,Z=C?It[C].root.position:null,st=!!Z&&et.root.position.distanceTo(Z)<1.81;st&&!Nt&&(Nt=D);for(let[k,J]of _w.entries()){let ot=It[J],U=ot.root.position,[$,Q,ht]=yw[J],ut=J===C||J==="you"&&!!C,dt=$,St=Q;if(H&&J==="you"&&j&&(dt=-2.29,St=-.43),H&&J===C&&!j&&(dt=Math.sign($)*1.35,St=1.02),!rt&&(J==="client_agent"||J==="evaluator_agent")){let Ze=Math.sign($),Fn=Math.abs(U.x);ut?Fn>5.3&&U.z>.14?(dt=$,St=.1):Fn>3.3&&(dt=Ze*3.25,St=.1):Fn<5.41&&(dt=Fn<3.2?Ze*3.25:$,St=.1)}let Vt=dt-U.x,ct=St-U.z,At=Math.hypot(Vt,ct),Bt=At>.025&&!rt,vt=ht,ce=J==="you"?Z:et.root.position;if(Bt){vt=Math.atan2(Vt,ct);let Ze=Math.min(le&&ut?2.95:2.05,Math.sqrt(10*At)),Fn=Math.min(At,Ze*qt);U.x+=Fn*Vt/At,U.z+=Fn*ct/At,ot.stride+=Fn*5.6}else U.set(dt,.26,St),ut&&ce&&(vt=Math.atan2(ce.x-U.x,ce.z-U.z));let qe=vt-ot.root.rotation.y;ot.root.rotation.y+=Math.atan2(Math.sin(qe),Math.cos(qe))*(rt?1:1-Math.exp(-qt*10)),ot.pace=Vh.damp(ot.pace,Bt?1:0,13,qt);let Ii=rt?0:Math.sin(ot.stride)*ot.pace,Qa=ut&&!Bt&&!rt&&(J==="you"?Pt:!Pt&&(st||!H)&&(!Nt||D-Nt<8)),Es=rt?0:Math.sin(D*3.2+k),bl=!ut&&!Bt&&J!=="scenario_director";ot.body.position.y=rt?0:Math.abs(Ii)*.042+Es*.009,ot.head.rotation.x=Qa?.085*Es:bl?.13:0,ot.head.rotation.y=Bt?0:Es*.065,ot.mouth.scale.y=Qa?.013+.032*Math.abs(Math.sin(D*11)):.012;for(let Ze=0;Ze<2;Ze++){let Fn=Ii*(Ze?1:-1);ot.legs[Ze].rotation.x=Fn*.51,ot.knees[Ze].rotation.x=Math.max(0,-Fn)*.52;let Pi=Qa&&Ze===1,Sl=Bt?-Fn*.44:Pi?-.81+Es*.27:bl?-.49:-.1;ot.arms[Ze].rotation.x=Vh.damp(ot.arms[Ze].rotation.x,Sl,12,qt),ot.arms[Ze].rotation.z=Pi?.41*(Ze?1:-1):0,ot.elbows[Ze].rotation.x=Pi?-1.05:bl?-1.12+(rt?0:.09*Math.sin(D*7+Ze*3+k)):-.24}ot.ring.visible=J==="you"||J===ne||J===C,ot.ring.scale.setScalar(Qa?1.08+Es*.07:1)}A.render(v,P)};return ln(),()=>{cancelAnimationFrame(We),Me.disconnect(),E.removeEventListener("pointerdown",be),window.removeEventListener("pointermove",Pn),window.removeEventListener("pointerup",He),G.traverse(D=>{var ne;if(D instanceof me){D.geometry.dispose();for(let Ot of[D.material].flat())(ne=Ot.map)==null||ne.dispose(),Ot.dispose()}}),A.dispose()}},[]),tn.default.createElement("div",{className:"wo-office-visual",role:"region","aria-label":"3D virtual office"},tn.default.createElement("div",{ref:o,className:`wo-office-3d ${a?"display-only":b?"hovering":""}`},tn.default.createElement("canvas",{ref:l,className:"wo-3d-canvas",onDoubleClick:()=>m(0),"aria-label":"You in purple and five colleagues in a glass office. Double click to reset view."}),!h&&tn.default.createElement("div",{className:"wo-3d-fallback","aria-hidden":"true"},"3D view unavailable")))}var tn,Hr,Gr,Lv,_w,yw,dL,fL,Sw=Bi(()=>{"use strict";tn=tr(Cs());vw();Hr=["scenario_director","manager_agent","teammate_agent","client_agent","evaluator_agent"],Gr={scenario_director:{label:"Scenario Director",short:"Director",room:"Simulation Lounge",role:"Designs the scenario & conversation plan",color:"#EC4899",hair:"#F472B6",icon:"SD"},manager_agent:{label:"Manager Agent",short:"Manager",room:"Manager Office",role:"Assigns tasks, challenges decisions",color:"#F59E0B",hair:"#D97706",icon:"MA"},teammate_agent:{label:"Teammate Agent",short:"Teammate",room:"Team Workspace",role:"Raises dependencies, negotiates deadlines",color:"#3B82F6",hair:"#2563EB",icon:"TA"},client_agent:{label:"Client Agent",short:"Client",room:"Client Room",role:"Demands commitments, escalates concerns",color:"#FB7185",hair:"#E11D48",icon:"CA"},evaluator_agent:{label:"Evaluator Agent",short:"Evaluator",room:"Evaluator Room",role:"Independent scoring of your work",color:"#10B981",hair:"#059669",icon:"EA"}},Lv={"not in use":"#94A3B8",thinking:"#64748B",generating:"#6366F1","waiting for the candidate":"#F59E0B",completed:"#10B981",failed:"#EF4444"};_w=[...Hr,"you"],yw={manager_agent:[-3.65,-.85,-2.9],teammate_agent:[3.65,-.85,2.9],scenario_director:[-1.1,-2.6,.55],evaluator_agent:[-5.45,1.35,1.35],client_agent:[5.45,1.35,-1.35],you:[0,1.42,.25]},dL=["#C98762","#8F5D48","#E2B394","#A86F54","#D49A76","#BC805D"],fL=["#442c36","#292132","#56352a","#271f30","#655047","#242339"]});function pL(e,t,n,i,s,a,r=!1){if(!t)return{state:"not in use",note:"Ready in lounge \u2014 start a simulation to begin."};if(t.mode==="demo")return s&&e===`${s}_agent`?{state:"waiting for the candidate",note:"Demo script message awaiting your reply."}:t.report&&e==="evaluator_agent"?{state:"completed",note:"Rule-based evaluation report generated (Demo Mode)."}:{state:"not in use",note:"Demo Mode uses fixed script & rule-based scoring (no LLM calls)."};if(i&&a===e)return{state:r?"generating":"thinking",note:e==="evaluator_agent"?"Reviewing your decisions\u2026":r?"Sending a response\u2026":"Preparing a response\u2026"};if(!n)return{state:"not in use",note:"No AI session status loaded yet."};let o=n.agents[e];return o?o.status==="FAILED"?{state:"failed",note:o.last_error||"Last call failed."}:s&&e===`${s}_agent`?{state:"waiting for the candidate",note:"Message sent \u2014 waiting for your reply."}:o.calls>0?{state:o.last_call_status==="ok"?"completed":"failed",note:o.last_call_status==="ok"?`Last call ok (${o.last_latency_ms} ms, ${o.last_model}).`:o.last_error||"Last call failed."}:{state:"not in use",note:"No calls in this session yet."}:{state:"not in use",note:"No calls recorded in this session."}}function Mw({sessions:e,currentSid:t,onOpenSession:n,onNew:i,onHistory:s,status:a,selectedAgent:r,onSelectAgent:o}){let l=a?Object.values(a.agents).filter(c=>c.calls>0&&c.status!=="FAILED").length:0;return X.default.createElement("aside",{className:"wo-sidebar","aria-label":"WorkPilot navigation"},X.default.createElement("div",{className:"wo-logo"},X.default.createElement("span",{className:"wo-logo-mark"},"W")," WORKSPACE"),X.default.createElement("div",{className:"wo-lounge-card",onClick:()=>o==null?void 0:o("scenario_director"),role:"button",tabIndex:0,onKeyUp:c=>{(c.key==="Enter"||c.key===" ")&&(o==null||o("scenario_director"))}},X.default.createElement("span",{className:"wo-lounge-ico","aria-hidden":"true"},"L"),X.default.createElement("div",null,X.default.createElement("strong",null,"Lounge"),X.default.createElement("div",{className:"wo-lounge-sub"},"5 agents \xB7 ",l," used in session"))),X.default.createElement("nav",{className:"wo-nav"},X.default.createElement("button",{className:"wo-nav-primary",onClick:i},"\uFF0B New simulation"),X.default.createElement("button",{onClick:s},X.default.createElement("span",{className:"nav-glyph","aria-hidden":"true"},"\u2197")," Performance history")),X.default.createElement("div",{className:"wo-section-label"},"ROOM LIST ",X.default.createElement("span",{className:"wo-count"},Hr.length)),X.default.createElement("ul",{className:"wo-rooms"},Hr.map(c=>{let f=a==null?void 0:a.agents[c],p=Gr[c],d=f?f.status==="FAILED"?"#EF4444":f.calls>0?"#10B981":"#94A3B8":"#94A3B8";return X.default.createElement("li",{key:c,className:r===c?"active":""},X.default.createElement("button",{type:"button",className:"wo-room-btn",onClick:()=>o==null?void 0:o(c)},X.default.createElement("span",{className:"wo-room-left"},X.default.createElement("span",{className:"wo-room-ico",style:{background:`${p.color}18`,color:p.color}},p.icon),X.default.createElement("span",{className:"wo-room-name"},p.room)),X.default.createElement("span",{className:"wo-room-meta"},X.default.createElement("i",{className:"wo-dot",style:{background:d}}),f?f.calls>0?`${f.calls} call${f.calls>1?"s":""}`:"idle":"ready")))})),X.default.createElement("div",{className:"wo-agents-count"},l," agent",l===1?"":"s"," used in this session"),X.default.createElement("div",{className:"wo-section-label"},"CURRENT SIMULATIONS"),X.default.createElement("ul",{className:"wo-simlist"},e.length===0&&X.default.createElement("li",{className:"wo-empty"},"No sessions yet"),e.slice(0,8).map(c=>X.default.createElement("li",{key:c.id,className:c.id===t?"current":""},X.default.createElement("button",{onClick:()=>n(c.id)},X.default.createElement("span",{className:"wo-sim-mode"},c.mode==="ai"?"AI":"DEMO"),X.default.createElement("span",{className:"wo-sim-stage"},c.stage),c.overall!=null&&X.default.createElement("span",{className:"wo-sim-score"},c.overall,"/5"))))))}function ww({selected:e,onSelect:t,states:n,activeSpeakerKey:i,session:s,cue:a,displayOnly:r=!1}){var l,c;let o=(l=i!=null?i:e)!=null?l:"scenario_director";return X.default.createElement("div",{className:"wo-office"},X.default.createElement("div",{className:"wo-office-header"},X.default.createElement("div",null,X.default.createElement("strong",null,(c=s==null?void 0:s.briefing.scenario)!=null?c:"Simulation Lounge"),X.default.createElement("div",{className:"wo-office-sub"},a.replying?"Your reply":i?Gr[o].label:"Virtual workplace")),X.default.createElement("div",{className:"wo-live-pill"},X.default.createElement("i",{className:"wo-dot",style:{background:(s==null?void 0:s.mode)==="ai"?"#10B981":s?"#F59E0B":"#94A3B8"}}),s?s.mode==="ai"?"AI live":"Demo Mode":"Lounge")),X.default.createElement(bw,{cue:a,selected:e,onSelect:t,states:n,activeSpeakerKey:i!=null?i:null,displayOnly:r}),!r&&X.default.createElement("div",{className:"wo-office-caption"},X.default.createElement("span",{className:"you-key"},"You"),e?X.default.createElement("span",null,X.default.createElement("strong",null,Gr[e].label)," \xB7 ",n[e].note):X.default.createElement("span",null,a.visit?"Manager review":a.urgent&&i?"Urgent discussion":"Drag to rotate \xB7 Select a colleague to inspect")))}function Ew({session:e,status:t,traces:n,states:i,selected:s,onSelect:a,generating:r,events:o,currentEvent:l,onRetry:c,onFocusReply:f}){var v,S,L,N,O,P,q;let[p,d]=(0,X.useState)("inspector"),h=s!=null?s:"scenario_director",x=Gr[h],b=t==null?void 0:t.agents[h],g=(S=(v=i[h])==null?void 0:v.state)!=null?S:"not in use",u=Li[h],m=[...o].reverse().find(R=>R.agent===h),_=[...n].reverse().find(R=>R.agent===h),y=g==="not in use"?"Idle":g==="generating"?"Responding":g==="thinking"?"Preparing":g==="waiting for the candidate"?"Active":g==="failed"?"Error":"Completed",E=(0,X.useMemo)(()=>{var G;let R={};for(let B of(G=e==null?void 0:e.responses)!=null?G:[])R[B.event_id]=B.text;return R},[e==null?void 0:e.responses]),A=(0,X.useMemo)(()=>{var F,at;let R=[];if(!e)return R.push({title:"Simulation not started",detail:"Choose AI Simulation or Demo Mode in the center panel.",done:!1,active:!0}),R;R.push({title:e.mode==="ai"?"Scenario Director generated scenario":"Demo scenario loaded",detail:((F=e.briefing)==null?void 0:F.scenario)||"Workplace challenge",done:!0,active:!1});let G=e.answered||0,B=(at=e.total)!=null?at:o.length;return R.push({title:"Stakeholder conversations",detail:`${G} of ${B} messages answered`,done:G>=B&&B>0,active:G<B}),R.push({title:"Recovery plan & sandbox check",detail:e.luxor_result?`${e.luxor_result.validation.passed?"Passed":"Findings found"} (${e.luxor_result.execution.verified?"Luxor Sandbox live":"local fallback"})`:"Waiting for plan submission",done:!!e.luxor_result,active:G>=B&&!e.luxor_result}),R.push({title:e.mode==="ai"?"Evaluator Agent assessment":"Rule-based performance report",detail:e.report?"Final performance report generated":"Runs after sandbox validation",done:!!e.report,active:!!e.luxor_result&&!e.report}),R},[e,o.length]);return X.default.createElement("aside",{className:"wo-inspector","aria-label":"Agent inspector"},X.default.createElement("div",{className:"wo-tabs",role:"tablist"},["inspector","output","thread"].map(R=>X.default.createElement("button",{key:R,role:"tab","aria-selected":p===R,className:p===R?"active":"",onClick:()=>d(R)},R==="inspector"?"Inspector":R==="output"?"Output":"Thread"))),p==="inspector"&&X.default.createElement("div",{className:"wo-tab-body"},X.default.createElement("div",{className:"wo-agent-picker"},Hr.map(R=>X.default.createElement("button",{key:R,className:h===R?"active":"",onClick:()=>a(R)},Gr[R].short))),X.default.createElement("div",{className:"wo-agent-card"},X.default.createElement("div",{className:"wo-agent-card-head"},X.default.createElement("span",{className:"wo-avatar-chip",style:{background:`${x.color}20`,color:x.color}},x.icon),X.default.createElement("div",{className:"wo-agent-card-titles"},X.default.createElement("h3",null,x.label),X.default.createElement("p",{className:"wo-agent-role"},x.role)),X.default.createElement("span",{className:"wo-status-pill",style:{borderColor:Lv[g],color:Lv[g]}},y)),X.default.createElement("p",{className:"wo-note"},(L=i[h])==null?void 0:L.note),X.default.createElement("div",{className:"agent-contribution"},X.default.createElement("strong",null,"Contribution"),X.default.createElement("p",null,u.contribution),X.default.createElement("small",null,"Participates: ",u.when),X.default.createElement("p",null,X.default.createElement("strong",null,"Latest activity"),X.default.createElement("br",null),m?`${m.speaker} \xB7 ${m.prompt}`:_?`${_.status==="ok"?"Call completed":"Call failed"} \xB7 ${_.latency_ms} ms`:"No activity recorded in this session.")),b?X.default.createElement("table",{className:"wo-kv"},X.default.createElement("tbody",null,X.default.createElement("tr",null,X.default.createElement("td",null,"Status"),X.default.createElement("td",null,b.status)),X.default.createElement("tr",null,X.default.createElement("td",null,"Calls (session)"),X.default.createElement("td",null,b.calls)),X.default.createElement("tr",null,X.default.createElement("td",null,"Model"),X.default.createElement("td",null,(O=b.last_model)!=null?O:(N=t==null?void 0:t.model)!=null?N:"\u2014")),X.default.createElement("tr",null,X.default.createElement("td",null,"Last latency"),X.default.createElement("td",null,b.last_latency_ms!=null?`${b.last_latency_ms} ms`:"\u2014")),X.default.createElement("tr",null,X.default.createElement("td",null,"Retries"),X.default.createElement("td",null,(P=b.last_retries)!=null?P:"\u2014")),X.default.createElement("tr",null,X.default.createElement("td",null,"Last success"),X.default.createElement("td",null,b.last_success_ts?new Date(b.last_success_ts*1e3).toLocaleTimeString():"none in this session")),b.last_error&&X.default.createElement("tr",null,X.default.createElement("td",null,"Error"),X.default.createElement("td",{className:"wo-err"},b.last_error)))):X.default.createElement("p",{className:"wo-note subtle"},"No live AI calls in this session \u2014 Demo Mode or not started."),g==="failed"&&(e==null?void 0:e.mode)==="ai"&&e.answered===e.events.length&&e.answered<((q=e.total)!=null?q:0)&&X.default.createElement("button",{className:"wo-retry",onClick:c,disabled:r},"Retry agent generation (answers are kept)")),l&&X.default.createElement("div",{className:"wo-needs-you"},X.default.createElement("div",{className:"wo-needs-head"},X.default.createElement("span",{className:"wo-needs-tag"},"NEEDS YOU"),X.default.createElement("span",null,l.speaker)),X.default.createElement("p",null,l.text.slice(0,140),l.text.length>140?"\u2026":""),X.default.createElement("div",{className:"wo-needs-actions"},X.default.createElement("button",{type:"button",className:"btn ghost small-btn",onClick:()=>d("thread")},"View thread"),f&&X.default.createElement("button",{type:"button",className:"btn primary small-btn",onClick:f},"Reply now"))),X.default.createElement("div",{className:"wo-timeline-card"},X.default.createElement("div",{className:"wo-section-label"},"WHAT IT IS ACTUALLY DOING"),X.default.createElement("ul",{className:"wo-timeline"},A.map((R,G)=>X.default.createElement("li",{key:G,className:R.done?"done":R.active?"active":""},X.default.createElement("span",{className:"wo-tl-dot"},R.done?"\u2713":R.active?"\u2022":""),X.default.createElement("div",null,X.default.createElement("strong",null,R.title),X.default.createElement("div",{className:"wo-tl-detail"},R.detail))))))),p==="output"&&X.default.createElement("div",{className:"wo-tab-body"},X.default.createElement("h4",null,"Scenario generation summary"),e!=null&&e.blueprint?X.default.createElement(mL,{bp:e.blueprint}):X.default.createElement("p",{className:"wo-note"},"No AI-generated blueprint (Demo Mode or not started)."),X.default.createElement("h4",null,"Structured conversation plan"),e!=null&&e.conv_plan?X.default.createElement("ol",{className:"wo-plan"},e.conv_plan.turns.map(R=>X.default.createElement("li",{key:R.turn},X.default.createElement("strong",null,R.stakeholder),": ",R.intent))):X.default.createElement("p",{className:"wo-note"},"Plan is generated per AI session (hidden in Demo Mode)."),X.default.createElement("h4",null,"Task results (Luxor validation)"),e!=null&&e.luxor_result?X.default.createElement("div",{className:"wo-note"},X.default.createElement("span",{className:"badge "+(e.luxor_result.execution.verified?"ok":"warn")},e.luxor_result.execution.verified?"Luxor Sandbox (live)":"Local fallback")," ",e.luxor_result.validation.passed?"Validation passed":"Validation found issues"," \u2014 ",e.luxor_result.validation.summary):X.default.createElement("p",{className:"wo-note"},"No plan submitted yet."),X.default.createElement("h4",null,"Recent agent calls"),X.default.createElement("ul",{className:"wo-traces"},n.slice(-8).reverse().map((R,G)=>X.default.createElement("li",{key:G},X.default.createElement("span",{className:R.status==="ok"?"ok":"bad"},R.status==="ok"?"OK":"FAIL")," ",R.agent," \xB7 ",R.latency_ms," ms")),n.length===0&&X.default.createElement("li",{className:"wo-note"},"No agent calls in this session yet."))),p==="thread"&&X.default.createElement("div",{className:"wo-tab-body"},X.default.createElement("h4",null,"Candidate \u2194 stakeholder thread"),X.default.createElement("ul",{className:"wo-thread"},o.slice(0,e?e.answered+1:o.length).map(R=>X.default.createElement(X.default.Fragment,{key:R.id},X.default.createElement("li",{className:"wo-thread-msg other"},X.default.createElement("strong",null,R.speaker," \xB7 ",R.channel),X.default.createElement("p",null,R.text)),E[R.id]&&X.default.createElement("li",{className:"wo-thread-msg you"},X.default.createElement("strong",null,"You (Candidate)"),X.default.createElement("p",null,E[R.id])))),o.length===0&&X.default.createElement("li",{className:"wo-note"},"The conversation has not started."))))}function mL({bp:e}){return X.default.createElement("table",{className:"wo-kv"},X.default.createElement("tbody",null,X.default.createElement("tr",null,X.default.createElement("td",null,"Scenario"),X.default.createElement("td",null,e.scenario_title)),X.default.createElement("tr",null,X.default.createElement("td",null,"Company"),X.default.createElement("td",null,e.company," (",e.industry,")")),X.default.createElement("tr",null,X.default.createElement("td",null,"Role"),X.default.createElement("td",null,e.job_role)),X.default.createElement("tr",null,X.default.createElement("td",null,"Central problem"),X.default.createElement("td",null,e.central_problem)),X.default.createElement("tr",null,X.default.createElement("td",null,"Deadline"),X.default.createElement("td",null,e.key_deadline)),X.default.createElement("tr",null,X.default.createElement("td",null,"Deliverable"),X.default.createElement("td",null,e.final_deliverable))))}function Tw(e,t,n,i,s,a=!1){return(0,X.useMemo)(()=>{let r={};for(let o of Hr)r[o]=pL(o,e,t,n,i,s,a);return r},[e,t,n,i,s,a])}var X,Aw=Bi(()=>{"use strict";X=tr(Cs());nf();Sw()});function Cw(){return window.location.hash==="#demo"?"tour":window.location.hash==="#simulation"?"setup":"landing"}function Ov(){var ln,D,ne,Ot,qt,j,le,Tt,Pt,C,M,H,rt,et;let[e,t]=(0,Dt.useState)(Cw),[n,i]=(0,Dt.useState)("landing"),[s,a]=(0,Dt.useState)(null),[r,o]=(0,Dt.useState)(null),[l,c]=(0,Dt.useState)(!1),[f,p]=(0,Dt.useState)(null),[d,h]=(0,Dt.useState)(null),[x,b]=(0,Dt.useState)(null),[g,u]=(0,Dt.useState)(null),[m,_]=(0,Dt.useState)([]),[y,E]=(0,Dt.useState)([]),[A,v]=(0,Dt.useState)(null),[S,L]=(0,Dt.useState)(!1),[N,O]=(0,Dt.useState)(null),[P,q]=(0,Dt.useState)(!1),[R,G]=(0,Dt.useState)(!1),[B,F]=(0,Dt.useState)(!1),[at,z]=(0,Dt.useState)(!1);(0,Dt.useEffect)(()=>{document.title="WorkPilot \u2014 AI Workplace Simulator"},[]);let nt=Z=>{let st=Z==="tour"?"#demo":Z==="setup"?"#simulation":"";window.history.pushState(null,"",window.location.pathname+window.location.search+st),h(null),t(Z),window.scrollTo(0,0)};(0,Dt.useEffect)(()=>{let Z=()=>{let st=window.location.hash.match(/^#session=([a-zA-Z0-9_-]+)$/);st?En.get(st[1]).then(k=>{var J;a(k),o((J=k.events[k.answered])!=null?J:null),t(k.report?"report":k.stage==="plan"?"plan":k.answered>0?"events":"briefing")}).catch(()=>{a(null),t("landing")}):(a(null),o(null),u(null),v(null),t(Cw()),h(null))};return window.addEventListener("popstate",Z),()=>window.removeEventListener("popstate",Z)},[]),(0,Dt.useEffect)(()=>{let Z=window.location.hash.match(/^#session=([a-zA-Z0-9_-]+)$/);Z&&En.get(Z[1]).then(st=>{var k;a(st),o((k=st.events[st.answered])!=null?k:null),t(st.report?"report":st.stage==="plan"?"plan":st.answered>0?"events":"briefing")}).catch(()=>{window.history.replaceState(null,"",window.location.pathname+window.location.search)})},[]),(0,Dt.useEffect)(()=>{if(s!=null&&s.id){let Z=`#session=${s.id}`;window.location.hash!==Z&&window.history.replaceState(null,"",Z)}else window.location.hash.startsWith("#session=")&&window.history.replaceState(null,"",window.location.pathname+window.location.search)},[s==null?void 0:s.id]);let lt=()=>{En.sessionsList().then(Z=>E(Z.sessions)).catch(()=>{})};(0,Dt.useEffect)(()=>{lt()},[e,s==null?void 0:s.stage]),(0,Dt.useEffect)(()=>{if(!s||s.mode!=="ai"||!s.id){u(null),_([]);return}if(S)return;let Z=!1;return Promise.all([En.sessionAgentsStatus(s.id).catch(()=>null),En.agentTraces(s.id).then(st=>st.traces).catch(()=>[])]).then(([st,k])=>{Z||(st&&u(st),_(k))}),()=>{Z=!0}},[s==null?void 0:s.id,s==null?void 0:s.mode,s==null?void 0:s.stage,s==null?void 0:s.answered,e,S]),(0,Dt.useEffect)(()=>{s||e!=="landing"||En.agentsStatus().then(b).catch(()=>{})},[e,s]);let bt=async Z=>{var st;c(!0),h(null),p(null);try{let k=Z.mode==="ai"?await En.startStream(Z,p):await En.start(Z);a(k),o((st=k.events[0])!=null?st:null),t("briefing"),F(!1)}catch(k){h(k.message)}finally{c(!1),p(null)}},It=()=>{var Z;s&&(o((Z=s.events[0])!=null?Z:null),t("events"))},tt=async()=>{var st;if(!s)return;L(!0),h(null);let Z=(st=s.conv_plan)==null?void 0:st.turns.find(k=>k.turn===s.events.length+1);O(Z?Z.stakeholder+"_agent":null);try{let k=await En.retry(s.id);a(k.session),o(k.next_event)}catch(k){h(k.message)}finally{L(!1),O(null),q(!1)}},gt=async()=>{if(s){L(!0),h(null),O("evaluator_agent");try{let Z=await En.evaluate(s.id);a(Z.session),t("report")}catch(Z){h(Z.message)}finally{L(!1),O(null)}}},yt=()=>{h(null),a(null),o(null),u(null),_([]),v(null),O(null),nt("landing")},Nt=()=>{a(null),o(null),u(null),_([]),v(null),O(null),F(!1),z(!1),nt("setup")},ft=()=>{i(e),t("history"),F(!1)},Ut=async Z=>{var st;h(null);try{let k=await En.get(Z);a(k),o((st=k.events[k.answered])!=null?st:null),t(k.report?"report":k.stage==="plan"?"plan":k.answered>0?"events":"briefing"),F(!1)}catch(k){h(k.message)}},Me=(qt=(ln=r==null?void 0:r.agent)==null?void 0:ln.replace("_agent",""))!=null?qt:(D=r==null?void 0:r.speaker)!=null&&D.toLowerCase().includes("manager")?"manager":(ne=r==null?void 0:r.speaker)!=null&&ne.toLowerCase().includes("teammate")?"teammate":(Ot=r==null?void 0:r.speaker)!=null&&Ot.toLowerCase().includes("client")?"client":null,Lt=S&&N&&(P||e==="plan")?N:e==="events"&&Me?`${Me}_agent`:e==="briefing"?"scenario_director":e==="report"?"evaluator_agent":null,te=Tw(s,g,S,Me,N,P),ee=S&&P,Wt=((j=s==null?void 0:s.answered)!=null?j:0)+(ee?2:1),Pe=(Pt=(Tt=(le=s==null?void 0:s.conv_plan)==null?void 0:le.turns.find(Z=>Z.turn===Wt))==null?void 0:Tt.intent)!=null?Pt:"",we=ee?Pe:[Pe,r==null?void 0:r.text,r==null?void 0:r.prompt].join(" "),en=/\b(urgent|critical|immediately|blocker|outage|escalat\w*|p[01])\b/i.test(we),be=Lt==="manager_agent"&&Wt>1&&(/\b(approval|approve|brief|recommend\w*|decision|trade.off|priorit\w*|escalat\w*|report|choose)\b/i.test(we)||!!((C=r==null?void 0:r.assesses)!=null&&C.includes("prioritisation"))),Pn=e==="events"&&(R||S)&&!P;(0,Dt.useEffect)(()=>{window.scrollTo(0,0)},[e]);let He=()=>{if(e==="briefing"){It(),window.setTimeout(()=>{var st;return(st=document.getElementById("reply"))==null?void 0:st.focus()},80);return}let Z=document.getElementById("reply");Z&&(Z.scrollIntoView({behavior:"smooth",block:"center"}),Z.focus())},We=e==="landing"||e==="tour",gn=["setup","briefing","events","plan"].includes(e);return Dt.default.createElement("div",{className:"wo-app"},Dt.default.createElement("header",{className:"wo-topbar"},!We&&Dt.default.createElement("button",{className:"wo-burger","aria-label":"Open navigation",onClick:()=>F(Z=>!Z)},Dt.default.createElement("span",{"aria-hidden":"true"},"\u2630")),Dt.default.createElement("span",{className:"wo-brand"},Dt.default.createElement("span",{className:"brand-mark","aria-hidden":"true"},"W")," WorkPilot ",Dt.default.createElement("span",{className:"brand-version"},"V3")),Dt.default.createElement("span",{className:"wo-top-meta"},s?`${s.mode==="ai"?`AI Simulation (${s.speed_mode==="fast"?"Fast":"Full"})`:"DEMO MODE (fixed scenario)"} \xB7 ${s.blueprint?s.blueprint.scenario_title:"Launch Rescue"} \xB7 ${s.id}`:"AI workplace simulator"),!We&&Dt.default.createElement("button",{className:"wo-burger inspector-toggle","aria-label":"Open inspector",onClick:()=>z(Z=>!Z)},Dt.default.createElement("span",{"aria-hidden":"true"},"\u25CE")," Agents")),Dt.default.createElement("div",{"data-phase":e,className:`wo-layout ${We?"welcome-layout":""} ${gn?"simulation-layout":""} ${B?"nav-open":""} ${at?"insp-open":""}`},Dt.default.createElement("div",{className:"wo-scrim",onClick:()=>{F(!1),z(!1)}}),gn&&Dt.default.createElement(ww,{selected:A,onSelect:v,states:te,activeSpeakerKey:Lt,session:s,cue:{visit:be,urgent:en,turn:Wt,replying:Pn}}),!We&&Dt.default.createElement(Mw,{sessions:y,currentSid:(M=s==null?void 0:s.id)!=null?M:null,onOpenSession:Ut,onNew:Nt,onHistory:ft,status:g,selectedAgent:A,onSelectAgent:Z=>{v(Z),F(!1)}}),Dt.default.createElement("main",{className:"wo-center"},s&&e!=="landing"&&Dt.default.createElement("div",{className:"wo-progress"},Dt.default.createElement("div",{className:"wo-progress-bar"},Dt.default.createElement("div",{className:"wo-progress-fill",style:{width:`${Math.round(s.answered/Math.max((H=s.total)!=null?H:5,1)*100)}%`}}),Dt.default.createElement("span",null,s.answered,"/",(rt=s.total)!=null?rt:5," turns answered"))),e==="landing"&&Dt.default.createElement(a0,{onStart:bt,loading:l,error:d,onHistory:ft,onDemo:()=>nt("tour"),onSimulation:()=>nt("setup"),progress:f}),e==="setup"&&Dt.default.createElement(a0,{setupOnly:!0,onStart:bt,loading:l,error:d,onHistory:ft,onDemo:()=>nt("tour"),onSimulation:()=>{},onBack:yt,progress:f}),e==="tour"&&Dt.default.createElement(M1,{onExit:()=>nt("landing"),onStart:()=>nt("setup"),loading:l,error:d,onFixedDemo:()=>{bt({mode:"demo"})}}),e==="briefing"&&s&&Dt.default.createElement(m1,{briefing:s.briefing,onBegin:It,mode:s.mode,speedMode:s.speed_mode,context:s.blueprint}),e==="events"&&s&&Dt.default.createElement(v1,{key:s.id,session:s,currentEvent:r,onReplied:(Z,st)=>{a(Z),o(st)},onSessionPatch:Z=>a(Z),onStreamingAgent:Z=>O(Z),onStreamingResponse:q,onComposing:G,onRetry:tt,onBusy:Z=>{L(Z),Z||q(!1)},retrying:S,retryError:d,onFinish:()=>t("plan")}),e==="plan"&&s&&Dt.default.createElement(x1,{key:s.id,session:s,onSubmitted:Z=>a(Z),onEvaluate:gt,externalError:d,report:s.report}),e==="report"&&(s==null?void 0:s.report)&&Dt.default.createElement(_1,{report:s.report,onRestart:yt,onHistory:ft}),e==="history"&&Dt.default.createElement(b1,{onBack:()=>t(n),onOpen:Ut})),!We&&Dt.default.createElement(Ew,{session:s,status:g,traces:m,states:te,selected:A,onSelect:v,generating:S,events:(et=s==null?void 0:s.events)!=null?et:[],currentEvent:e==="events"?r:null,onRetry:tt,onFocusReply:He})),Dt.default.createElement("footer",{className:"wo-foot"},"WorkPilot is a fictional training simulation. Feedback is generated from this exercise only and does not predict real hiring success."))}var Dt,Nw=Bi(()=>{"use strict";Dt=tr(Cs());t0();S1();w1();Aw()});var Rw=Bi(()=>{});var gL=As(()=>{var Dw=tr(Cs()),Lw=tr(c1());Nw();Rw();(0,Lw.createRoot)(document.getElementById("root")).render(Dw.default.createElement(Ov,null))});gL();})();
/*! Bundled license information:

react/cjs/react.production.js:
  (**
   * @license React
   * react.production.js
   *
   * Copyright (c) Meta Platforms, Inc. and affiliates.
   *
   * This source code is licensed under the MIT license found in the
   * LICENSE file in the root directory of this source tree.
   *)

scheduler/cjs/scheduler.production.js:
  (**
   * @license React
   * scheduler.production.js
   *
   * Copyright (c) Meta Platforms, Inc. and affiliates.
   *
   * This source code is licensed under the MIT license found in the
   * LICENSE file in the root directory of this source tree.
   *)

react-dom/cjs/react-dom.production.js:
  (**
   * @license React
   * react-dom.production.js
   *
   * Copyright (c) Meta Platforms, Inc. and affiliates.
   *
   * This source code is licensed under the MIT license found in the
   * LICENSE file in the root directory of this source tree.
   *)

react-dom/cjs/react-dom-client.production.js:
  (**
   * @license React
   * react-dom-client.production.js
   *
   * Copyright (c) Meta Platforms, Inc. and affiliates.
   *
   * This source code is licensed under the MIT license found in the
   * LICENSE file in the root directory of this source tree.
   *)

three/build/three.core.js:
three/build/three.module.js:
  (**
   * @license
   * Copyright 2010-2026 Three.js Authors
   * SPDX-License-Identifier: MIT
   *)
*/
