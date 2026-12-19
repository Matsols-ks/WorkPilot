"use strict";(()=>{var LE=Object.create;var zv=Object.defineProperty;var OE=Object.getOwnPropertyDescriptor;var UE=Object.getOwnPropertyNames;var IE=Object.getPrototypeOf,PE=Object.prototype.hasOwnProperty;var Fi=(e,t,n)=>()=>{if(n)throw n[0];try{return e&&(t=e(e=0)),t}catch(i){throw n=[i],i}};var ws=(e,t)=>()=>{try{return t||e((t={exports:{}}).exports,t),t.exports}catch(n){throw t=0,n}};var FE=(e,t,n,i)=>{if(t&&typeof t=="object"||typeof t=="function")for(let s of UE(t))!PE.call(e,s)&&s!==n&&zv(e,s,{get:()=>t[s],enumerable:!(i=OE(t,s))||i.enumerable});return e};var tr=(e,t,n)=>(n=e!=null?LE(IE(e)):{},FE(t||!e||!e.__esModule?zv(n,"default",{value:e,enumerable:!0}):n,e));var jv=ws(Vt=>{"use strict";var Kh=Symbol.for("react.transitional.element"),BE=Symbol.for("react.portal"),zE=Symbol.for("react.fragment"),HE=Symbol.for("react.strict_mode"),GE=Symbol.for("react.profiler"),kE=Symbol.for("react.consumer"),VE=Symbol.for("react.context"),XE=Symbol.for("react.forward_ref"),WE=Symbol.for("react.suspense"),qE=Symbol.for("react.memo"),Xv=Symbol.for("react.lazy"),YE=Symbol.for("react.activity"),ZE=Symbol.for("react.view_transition"),Hv=Symbol.iterator;function KE(e){return e===null||typeof e!="object"?null:(e=Hv&&e[Hv]||e["@@iterator"],typeof e=="function"?e:null)}var Wv={isMounted:function(){return!1},enqueueForceUpdate:function(){},enqueueReplaceState:function(){},enqueueSetState:function(){}},qv=Object.assign,Yv={};function zr(e,t,n){this.props=e,this.context=t,this.refs=Yv,this.updater=n||Wv}zr.prototype.isReactComponent={};zr.prototype.setState=function(e,t){if(typeof e!="object"&&typeof e!="function"&&e!=null)throw Error("takes an object of state variables to update or a function which returns an object of state variables.");this.updater.enqueueSetState(this,e,t,"setState")};zr.prototype.forceUpdate=function(e){this.updater.enqueueForceUpdate(this,e,"forceUpdate")};function Zv(){}Zv.prototype=zr.prototype;function Jh(e,t,n){this.props=e,this.context=t,this.refs=Yv,this.updater=n||Wv}var Qh=Jh.prototype=new Zv;Qh.constructor=Jh;qv(Qh,zr.prototype);Qh.isPureReactComponent=!0;var Gv=Array.isArray;function Zh(){}var Oe={H:null,A:null,T:null,S:null},Kv=Object.prototype.hasOwnProperty;function jh(e,t,n){var i=n.ref;return{$$typeof:Kh,type:e,key:t,ref:i!==void 0?i:null,props:n}}function JE(e,t){return jh(e.type,t,e.props)}function $h(e){return typeof e=="object"&&e!==null&&e.$$typeof===Kh}function QE(e){var t={"=":"=0",":":"=2"};return"$"+e.replace(/[=:]/g,function(n){return t[n]})}var kv=/\/+/g;function Yh(e,t){return typeof e=="object"&&e!==null&&e.key!=null?QE(""+e.key):t.toString(36)}function jE(e){switch(e.status){case"fulfilled":return e.value;case"rejected":throw e.reason;default:switch(typeof e.status=="string"?e.then(Zh,Zh):(e.status="pending",e.then(function(t){e.status==="pending"&&(e.status="fulfilled",e.value=t)},function(t){e.status==="pending"&&(e.status="rejected",e.reason=t)})),e.status){case"fulfilled":return e.value;case"rejected":throw e.reason}}throw e}function Br(e,t,n,i,s){var a=typeof e;(a==="undefined"||a==="boolean")&&(e=null);var r=!1;if(e===null)r=!0;else switch(a){case"bigint":case"string":case"number":r=!0;break;case"object":switch(e.$$typeof){case Kh:case BE:r=!0;break;case Xv:return r=e._init,Br(r(e._payload),t,n,i,s)}}if(r)return s=s(e),r=i===""?"."+Yh(e,0):i,Gv(s)?(n="",r!=null&&(n=r.replace(kv,"$&/")+"/"),Br(s,t,n,"",function(c){return c})):s!=null&&($h(s)&&(s=JE(s,n+(s.key==null||e&&e.key===s.key?"":(""+s.key).replace(kv,"$&/")+"/")+r)),t.push(s)),1;r=0;var o=i===""?".":i+":";if(Gv(e))for(var l=0;l<e.length;l++)i=e[l],a=o+Yh(i,l),r+=Br(i,t,n,a,s);else if(l=KE(e),typeof l=="function")for(e=l.call(e),l=0;!(i=e.next()).done;)i=i.value,a=o+Yh(i,l++),r+=Br(i,t,n,a,s);else if(a==="object"){if(typeof e.then=="function")return Br(jE(e),t,n,i,s);throw t=String(e),Error("Objects are not valid as a React child (found: "+(t==="[object Object]"?"object with keys {"+Object.keys(e).join(", ")+"}":t)+"). If you meant to render a collection of children, use an array instead.")}return r}function lu(e,t,n){if(e==null)return e;var i=[],s=0;return Br(e,i,"","",function(a){return t.call(n,a,s++)}),i}function $E(e){if(e._status===-1){var t=e._result,n=t();n.then(function(i){(e._status===0||e._status===-1)&&(e._status=1,e._result=i,n.status===void 0&&(n.status="fulfilled",n.value=i))},function(i){(e._status===0||e._status===-1)&&(e._status=2,e._result=i,n.status===void 0&&(n.status="rejected",n.reason=i))}),e._status===-1&&(e._status=0,e._result=n)}if(e._status===1)return e._result.default;throw e._result}var Vv=typeof reportError=="function"?reportError:function(e){if(typeof window=="object"&&typeof window.ErrorEvent=="function"){var t=new window.ErrorEvent("error",{bubbles:!0,cancelable:!0,message:typeof e=="object"&&e!==null&&typeof e.message=="string"?String(e.message):String(e),error:e});if(!window.dispatchEvent(t))return}else if(typeof process=="object"&&typeof process.emit=="function"){process.emit("uncaughtException",e);return}console.error(e)};function Jv(e){var t=Oe.T,n={};n.types=t!==null?t.types:null,Oe.T=n;try{var i=e(),s=Oe.S;s!==null&&s(n,i),typeof i=="object"&&i!==null&&typeof i.then=="function"&&i.then(Zh,Vv)}catch(a){Vv(a)}finally{t!==null&&n.types!==null&&(t.types=n.types),Oe.T=t}}function Qv(e){var t=Oe.T;if(t!==null){var n=t.types;n===null?t.types=[e]:n.indexOf(e)===-1&&n.push(e)}else Jv(Qv.bind(null,e))}var tw={map:lu,forEach:function(e,t,n){lu(e,function(){t.apply(this,arguments)},n)},count:function(e){var t=0;return lu(e,function(){t++}),t},toArray:function(e){return lu(e,function(t){return t})||[]},only:function(e){if(!$h(e))throw Error("React.Children.only expected to receive a single React element child.");return e}};Vt.Activity=YE;Vt.Children=tw;Vt.Component=zr;Vt.Fragment=zE;Vt.Profiler=GE;Vt.PureComponent=Jh;Vt.StrictMode=HE;Vt.Suspense=WE;Vt.ViewTransition=ZE;Vt.__CLIENT_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE=Oe;Vt.__COMPILER_RUNTIME={__proto__:null,c:function(e){return Oe.H.useMemoCache(e)}};Vt.addTransitionType=Qv;Vt.cache=function(e){return function(){return e.apply(null,arguments)}};Vt.cacheSignal=function(){return null};Vt.cloneElement=function(e,t,n){if(e==null)throw Error("The argument must be a React element, but you passed "+e+".");var i=qv({},e.props),s=e.key;if(t!=null)for(a in t.key!==void 0&&(s=""+t.key),t)!Kv.call(t,a)||a==="key"||a==="__self"||a==="__source"||a==="ref"&&t.ref===void 0||(i[a]=t[a]);var a=arguments.length-2;if(a===1)i.children=n;else if(1<a){for(var r=Array(a),o=0;o<a;o++)r[o]=arguments[o+2];i.children=r}return jh(e.type,s,i)};Vt.createContext=function(e){return e={$$typeof:VE,_currentValue:e,_currentValue2:e,_threadCount:0,Provider:null,Consumer:null},e.Provider=e,e.Consumer={$$typeof:kE,_context:e},e};Vt.createElement=function(e,t,n){var i,s={},a=null;if(t!=null)for(i in t.key!==void 0&&(a=""+t.key),t)Kv.call(t,i)&&i!=="key"&&i!=="__self"&&i!=="__source"&&(s[i]=t[i]);var r=arguments.length-2;if(r===1)s.children=n;else if(1<r){for(var o=Array(r),l=0;l<r;l++)o[l]=arguments[l+2];s.children=o}if(e&&e.defaultProps)for(i in r=e.defaultProps,r)s[i]===void 0&&(s[i]=r[i]);return jh(e,a,s)};Vt.createRef=function(){return{current:null}};Vt.forwardRef=function(e){return{$$typeof:XE,render:e}};Vt.isValidElement=$h;Vt.lazy=function(e){return{$$typeof:Xv,_payload:{_status:-1,_result:e},_init:$E}};Vt.memo=function(e,t){return{$$typeof:qE,type:e,compare:t===void 0?null:t}};Vt.startTransition=Jv;Vt.unstable_useCacheRefresh=function(){return Oe.H.useCacheRefresh()};Vt.use=function(e){return Oe.H.use(e)};Vt.useActionState=function(e,t,n){return Oe.H.useActionState(e,t,n)};Vt.useCallback=function(e,t){return Oe.H.useCallback(e,t)};Vt.useContext=function(e){return Oe.H.useContext(e)};Vt.useDebugValue=function(){};Vt.useDeferredValue=function(e,t){return Oe.H.useDeferredValue(e,t)};Vt.useEffect=function(e,t){return Oe.H.useEffect(e,t)};Vt.useEffectEvent=function(e){return Oe.H.useEffectEvent(e)};Vt.useId=function(){return Oe.H.useId()};Vt.useImperativeHandle=function(e,t,n){return Oe.H.useImperativeHandle(e,t,n)};Vt.useInsertionEffect=function(e,t){return Oe.H.useInsertionEffect(e,t)};Vt.useLayoutEffect=function(e,t){return Oe.H.useLayoutEffect(e,t)};Vt.useMemo=function(e,t){return Oe.H.useMemo(e,t)};Vt.useOptimistic=function(e,t){return Oe.H.useOptimistic(e,t)};Vt.useReducer=function(e,t,n){return Oe.H.useReducer(e,t,n)};Vt.useRef=function(e){return Oe.H.useRef(e)};Vt.useState=function(e){return Oe.H.useState(e)};Vt.useSyncExternalStore=function(e,t,n){return Oe.H.useSyncExternalStore(e,t,n)};Vt.useTransition=function(){return Oe.H.useTransition()};Vt.version="19.3.1"});var Ts=ws((QD,$v)=>{"use strict";$v.exports=jv()});var cx=ws(He=>{"use strict";function ip(e,t){var n=e.length;e.push(t);t:for(;0<n;){var i=n-1>>>1,s=e[i];if(0<cu(s,t))e[i]=t,e[n]=s,n=i;else break t}}function ji(e){return e.length===0?null:e[0]}function du(e){if(e.length===0)return null;var t=e[0],n=e.pop();if(n!==t){e[0]=n;t:for(var i=0,s=e.length,a=s>>>1;i<a;){var r=2*(i+1)-1,o=e[r],l=r+1,c=e[l];if(0>cu(o,n))l<s&&0>cu(c,o)?(e[i]=c,e[l]=n,i=l):(e[i]=o,e[r]=n,i=r);else if(l<s&&0>cu(c,n))e[i]=c,e[l]=n,i=l;else break t}}return t}function cu(e,t){var n=e.sortIndex-t.sortIndex;return n!==0?n:e.id-t.id}He.unstable_now=void 0;typeof performance=="object"&&typeof performance.now=="function"?(tx=performance,He.unstable_now=function(){return tx.now()}):(tp=Date,ex=tp.now(),He.unstable_now=function(){return tp.now()-ex});var tx,tp,ex,As=[],ra=[],ew=1,bi=null,Nn=3,sp=!1,vl=!1,xl=!1,ap=!1,sx=typeof setTimeout=="function"?setTimeout:null,ax=typeof clearTimeout=="function"?clearTimeout:null,nx=typeof setImmediate!="undefined"?setImmediate:null;function uu(e){for(var t=ji(ra);t!==null;){if(t.callback===null)du(ra);else if(t.startTime<=e)du(ra),t.sortIndex=t.expirationTime,ip(As,t);else break;t=ji(ra)}}function rp(e){if(xl=!1,uu(e),!vl)if(ji(As)!==null)vl=!0,Gr||(Gr=!0,Hr());else{var t=ji(ra);t!==null&&op(rp,t.startTime-e)}}var Gr=!1,_l=-1,rx=5,ox=-1;function lx(){return ap?!0:!(He.unstable_now()-ox<rx)}function ep(){if(ap=!1,Gr){var e=He.unstable_now();ox=e;var t=!0;try{t:{vl=!1,xl&&(xl=!1,ax(_l),_l=-1),sp=!0;var n=Nn;try{e:{for(uu(e),bi=ji(As);bi!==null&&!(bi.expirationTime>e&&lx());){var i=bi.callback;if(typeof i=="function"){bi.callback=null,Nn=bi.priorityLevel;var s=i(bi.expirationTime<=e);if(e=He.unstable_now(),typeof s=="function"){bi.callback=s,uu(e),t=!0;break e}bi===ji(As)&&du(As),uu(e)}else du(As);bi=ji(As)}if(bi!==null)t=!0;else{var a=ji(ra);a!==null&&op(rp,a.startTime-e),t=!1}}break t}finally{bi=null,Nn=n,sp=!1}t=void 0}}finally{t?Hr():Gr=!1}}}var Hr;typeof nx=="function"?Hr=function(){nx(ep)}:typeof MessageChannel!="undefined"?(np=new MessageChannel,ix=np.port2,np.port1.onmessage=ep,Hr=function(){ix.postMessage(null)}):Hr=function(){sx(ep,0)};var np,ix;function op(e,t){_l=sx(function(){e(He.unstable_now())},t)}He.unstable_IdlePriority=5;He.unstable_ImmediatePriority=1;He.unstable_LowPriority=4;He.unstable_NormalPriority=3;He.unstable_Profiling=null;He.unstable_UserBlockingPriority=2;He.unstable_cancelCallback=function(e){e.callback=null};He.unstable_forceFrameRate=function(e){0>e||125<e?console.error("forceFrameRate takes a positive int between 0 and 125, forcing frame rates higher than 125 fps is not supported"):rx=0<e?Math.floor(1e3/e):5};He.unstable_getCurrentPriorityLevel=function(){return Nn};He.unstable_next=function(e){switch(Nn){case 1:case 2:case 3:var t=3;break;default:t=Nn}var n=Nn;Nn=t;try{return e()}finally{Nn=n}};He.unstable_requestPaint=function(){ap=!0};He.unstable_runWithPriority=function(e,t){switch(e){case 1:case 2:case 3:case 4:case 5:break;default:e=3}var n=Nn;Nn=e;try{return t()}finally{Nn=n}};He.unstable_scheduleCallback=function(e,t,n){var i=He.unstable_now();switch(typeof n=="object"&&n!==null?(n=n.delay,n=typeof n=="number"&&0<n?i+n:i):n=i,e){case 1:var s=-1;break;case 2:s=250;break;case 5:s=1073741823;break;case 4:s=1e4;break;default:s=5e3}return s=n+s,e={id:ew++,callback:t,priorityLevel:e,startTime:n,expirationTime:s,sortIndex:-1},n>i?(e.sortIndex=n,ip(ra,e),ji(As)===null&&e===ji(ra)&&(xl?(ax(_l),_l=-1):xl=!0,op(rp,n-i))):(e.sortIndex=s,ip(As,e),vl||sp||(vl=!0,Gr||(Gr=!0,Hr()))),e};He.unstable_shouldYield=lx;He.unstable_wrapCallback=function(e){var t=Nn;return function(){var n=Nn;Nn=t;try{return e.apply(this,arguments)}finally{Nn=n}}}});var dx=ws(($D,ux)=>{"use strict";ux.exports=cx()});var px=ws(Dn=>{"use strict";var nw=Ts();function hx(e){var t="https://react.dev/errors/"+e;if(1<arguments.length){t+="?args[]="+encodeURIComponent(arguments[1]);for(var n=2;n<arguments.length;n++)t+="&args[]="+encodeURIComponent(arguments[n])}return"Minified React error #"+e+"; visit "+t+" for the full message or use the non-minified dev environment for full errors and additional helpful warnings."}function oa(){}var Bn={d:{f:oa,r:function(){throw Error(hx(522))},D:oa,C:oa,L:oa,m:oa,X:oa,S:oa,M:oa},p:0,findDOMNode:null},iw=Symbol.for("react.portal"),sw=Symbol.for("react.recoverable"),fx=Symbol.for("react.optimistic_key");function aw(e,t,n){var i=3<arguments.length&&arguments[3]!==void 0?arguments[3]:null;return{$$typeof:iw,key:i==null?null:i===fx?fx:""+i,children:e,containerInfo:t,implementation:n}}var yl=nw.__CLIENT_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE;function fu(e,t){if(e==="font")return"";if(typeof t=="string")return t==="use-credentials"?t:""}Dn.__DOM_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE=Bn;Dn.browser=function(e){return{$$typeof:sw,_reason:e}};Dn.createPortal=function(e,t){var n=2<arguments.length&&arguments[2]!==void 0?arguments[2]:null;if(!t||t.nodeType!==1&&t.nodeType!==9&&t.nodeType!==11)throw Error(hx(299));return aw(e,t,null,n)};Dn.flushSync=function(e){var t=yl.T,n=Bn.p;try{if(yl.T=null,Bn.p=2,e)return e()}finally{yl.T=t,Bn.p=n,Bn.d.f()}};Dn.preconnect=function(e,t){typeof e=="string"&&(t?(t=t.crossOrigin,t=typeof t=="string"?t==="use-credentials"?t:"":void 0):t=null,Bn.d.C(e,t))};Dn.prefetchDNS=function(e){typeof e=="string"&&Bn.d.D(e)};Dn.preinit=function(e,t){if(typeof e=="string"&&t&&typeof t.as=="string"){var n=t.as,i=fu(n,t.crossOrigin),s=typeof t.integrity=="string"?t.integrity:void 0,a=typeof t.fetchPriority=="string"?t.fetchPriority:void 0;n==="style"?Bn.d.S(e,typeof t.precedence=="string"?t.precedence:void 0,{crossOrigin:i,integrity:s,fetchPriority:a}):n==="script"&&Bn.d.X(e,{crossOrigin:i,integrity:s,fetchPriority:a,nonce:typeof t.nonce=="string"?t.nonce:void 0})}};Dn.preinitModule=function(e,t){if(typeof e=="string")if(typeof t=="object"&&t!==null){if(t.as==null||t.as==="script"){var n=fu(t.as,t.crossOrigin);Bn.d.M(e,{crossOrigin:n,integrity:typeof t.integrity=="string"?t.integrity:void 0,nonce:typeof t.nonce=="string"?t.nonce:void 0,fetchPriority:typeof t.fetchPriority=="string"?t.fetchPriority:void 0})}}else t==null&&Bn.d.M(e)};Dn.preload=function(e,t){if(typeof e=="string"&&typeof t=="object"&&t!==null&&typeof t.as=="string"){var n=t.as,i=fu(n,t.crossOrigin);Bn.d.L(e,n,{crossOrigin:i,integrity:typeof t.integrity=="string"?t.integrity:void 0,nonce:typeof t.nonce=="string"?t.nonce:void 0,type:typeof t.type=="string"?t.type:void 0,fetchPriority:typeof t.fetchPriority=="string"?t.fetchPriority:void 0,referrerPolicy:typeof t.referrerPolicy=="string"?t.referrerPolicy:void 0,imageSrcSet:typeof t.imageSrcSet=="string"?t.imageSrcSet:void 0,imageSizes:typeof t.imageSizes=="string"?t.imageSizes:void 0,media:typeof t.media=="string"?t.media:void 0})}};Dn.preloadModule=function(e,t){if(typeof e=="string")if(t){var n=fu(t.as,t.crossOrigin);Bn.d.m(e,{as:typeof t.as=="string"&&t.as!=="script"?t.as:void 0,crossOrigin:n,integrity:typeof t.integrity=="string"?t.integrity:void 0,nonce:typeof t.nonce=="string"?t.nonce:void 0,fetchPriority:typeof t.fetchPriority=="string"?t.fetchPriority:void 0})}else Bn.d.m(e)};Dn.requestFormReset=function(e){Bn.d.r(e)};Dn.unstable_batchedUpdates=function(e,t){return e(t)};Dn.useFormState=function(e,t,n){return yl.H.useFormState(e,t,n)};Dn.useFormStatus=function(){return yl.H.useHostTransitionStatus()};Dn.version="19.3.1"});var vx=ws((eL,gx)=>{"use strict";function mx(){if(!(typeof __REACT_DEVTOOLS_GLOBAL_HOOK__=="undefined"||typeof __REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE!="function"))try{__REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE(mx)}catch(e){console.error(e)}}mx(),gx.exports=px()});var i1=ws(Yd=>{"use strict";var an=dx(),ny=Ts(),rw=vx();function tt(e){var t="https://react.dev/errors/"+e;if(1<arguments.length){t+="?args[]="+encodeURIComponent(arguments[1]);for(var n=2;n<arguments.length;n++)t+="&args[]="+encodeURIComponent(arguments[n])}return"Minified React error #"+e+"; visit "+t+" for the full message or use the non-minified dev environment for full errors and additional helpful warnings."}function iy(e){return!(!e||e.nodeType!==1&&e.nodeType!==9&&e.nodeType!==11)}function oc(e){for(var t=e,n=t;n&&!n.alternate;)t=n,(t.flags&4098)!==0&&(e=t.return),n=t.return;for(;t.return;)t=t.return;return t.tag===3?e:null}function sy(e){if(e.tag===13){var t=e.memoizedState;if(t===null&&(e=e.alternate,e!==null&&(t=e.memoizedState)),t!==null)return t.dehydrated}return null}function ay(e){if(e.tag===31){var t=e.memoizedState;if(t===null&&(e=e.alternate,e!==null&&(t=e.memoizedState)),t!==null)return t.dehydrated}return null}function xx(e){if(oc(e)!==e)throw Error(tt(188))}function ow(e){var t=e.alternate;if(!t){if(t=oc(e),t===null)throw Error(tt(188));return t!==e?null:e}for(var n=e,i=t;;){var s=n.return;if(s===null)break;var a=s.alternate;if(a===null){if(i=s.return,i!==null){n=i;continue}break}if(s.child===a.child){for(a=s.child;a;){if(a===n)return xx(s),e;if(a===i)return xx(s),t;a=a.sibling}throw Error(tt(188))}if(n.return!==i.return)n=s,i=a;else{for(var r=!1,o=s.child;o;){if(o===n){r=!0,n=s,i=a;break}if(o===i){r=!0,i=s,n=a;break}o=o.sibling}if(!r){for(o=a.child;o;){if(o===n){r=!0,n=a,i=s;break}if(o===i){r=!0,i=a,n=s;break}o=o.sibling}if(!r)throw Error(tt(189))}}if(n.alternate!==i)throw Error(tt(190))}if(n.tag!==3)throw Error(tt(188));return n.stateNode.current===n?e:t}function ry(e){var t=e.tag;if(t===5||t===26||t===27||t===6)return e;for(e=e.child;e!==null;){if(t=ry(e),t!==null)return t;e=e.sibling}return null}function $n(e,t,n,i,s,a){for(;e!==null;){if((e.tag===5||e.tag===27||e.tag===6)&&n(e,i,s,a)||(e.tag!==22||e.memoizedState===null)&&(t||e.tag!==5&&e.tag!==27)&&$n(e.child,t,n,i,s,a))return!0;e=e.sibling}return!1}function br(e){for(e=e.return;e!==null;){if(e.tag===3||e.tag===5||e.tag===27)return e;e=e.return}return null}function _x(e){var t=!1;for(e=e.return;e!==null&&(e.tag===4&&(t=!0),!(e.tag===3||e.tag===5||e.tag===27));)e=e.return;return t}function oy(e){var t=[null,null],n=br(e);return n===null||ly(t,e,n.child,{foundSelf:!1}),t}function ly(e,t,n,i){for(;n!==null;){if(n===t)i.foundSelf=!0;else if(n.tag===5||n.tag===27||n.tag===6){if(i.foundSelf)return e[1]=n,!0;e[0]=n}else if((n.tag!==22||n.memoizedState===null)&&ly(e,t,n.child,i))return!0;n=n.sibling}return!1}function sn(e){switch(e.tag){case 5:case 27:case 6:return e.stateNode;case 3:return e.stateNode.containerInfo;default:throw Error(tt(559))}}var Zr=null,zp=null;function lw(e,t,n){return e===n?!0:e===t?(Zr=e,!0):!1}function cw(e,t,n){return e===n?(zp=e,!1):e===t?(zp!==null&&(Zr=e),!0):!1}function yx(e){if(e===null)return null;do e=e===null?null:e.return;while(e&&e.tag!==5&&e.tag!==27&&e.tag!==3);return e||null}function Hp(e,t,n){for(var i=0,s=e;s;s=n(s))i++;s=0;for(var a=t;a;a=n(a))s++;for(;0<i-s;)e=n(e),i--;for(;0<s-i;)t=n(t),s--;for(;i--;){if(e===t||t!==null&&e===t.alternate)return e;e=n(e),t=n(t)}return null}var Ce=Object.assign,uw=Symbol.for("react.element"),hu=Symbol.for("react.transitional.element"),Al=Symbol.for("react.portal"),Kr=Symbol.for("react.fragment"),cy=Symbol.for("react.strict_mode"),Gp=Symbol.for("react.profiler"),uy=Symbol.for("react.consumer"),ss=Symbol.for("react.context"),Jm=Symbol.for("react.forward_ref"),kp=Symbol.for("react.suspense"),Vp=Symbol.for("react.suspense_list"),Qm=Symbol.for("react.memo"),da=Symbol.for("react.lazy"),Xp=Symbol.for("react.activity"),dw=Symbol.for("react.legacy_hidden"),fw=Symbol.for("react.memo_cache_sentinel"),Wp=Symbol.for("react.view_transition"),hw=Symbol.for("react.recoverable"),bx=Symbol.iterator;function bl(e){return e===null||typeof e!="object"?null:(e=bx&&e[bx]||e["@@iterator"],typeof e=="function"?e:null)}var pw=Symbol.for("react.client.reference");function qp(e){if(e==null)return null;if(typeof e=="function")return e.$$typeof===pw?null:e.displayName||e.name||null;if(typeof e=="string")return e;switch(e){case Kr:return"Fragment";case Gp:return"Profiler";case cy:return"StrictMode";case kp:return"Suspense";case Vp:return"SuspenseList";case Xp:return"Activity";case Wp:return"ViewTransition"}if(typeof e=="object")switch(e.$$typeof){case Al:return"Portal";case ss:return e.displayName||"Context";case uy:return(e._context.displayName||"Context")+".Consumer";case Jm:var t=e.render;return e=e.displayName,e||(e=t.displayName||t.name||"",e=e!==""?"ForwardRef("+e+")":"ForwardRef"),e;case Qm:return t=e.displayName||null,t!==null?t:qp(e.type)||"Memo";case da:t=e._payload,e=e._init;try{return qp(e(t))}catch{}}return null}var Cl=Array.isArray,Ht=ny.__CLIENT_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE,pe=rw.__DOM_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE,lr={pending:!1,data:null,method:null,action:null},Yp=[],Jr=-1;function ds(e){return{current:e}}function Mn(e){0>Jr||(e.current=Yp[Jr],Yp[Jr]=null,Jr--)}function Pe(e,t){Jr++,Yp[Jr]=e.current,e.current=t}var ls=ds(null),Wl=ds(null),ya=ds(null),$u=ds(null);function td(e,t){switch(Pe(ya,t),Pe(Wl,e),Pe(ls,null),t.nodeType){case 9:case 11:e=(e=t.documentElement)&&(e=e.namespaceURI)?I_(e):0;break;default:if(e=t.tagName,t=t.namespaceURI)t=I_(t),e=LS(t,e);else switch(e){case"svg":e=1;break;case"math":e=2;break;default:e=0}}Mn(ls),Pe(ls,e)}function vo(){Mn(ls),Mn(Wl),Mn(ya)}function Zp(e){var t=e.memoizedState;t!==null&&(Ao._currentValue=t.memoizedState,Pe($u,e)),t=ls.current;var n=LS(t,e.type);t!==n&&(Pe(Wl,e),Pe(ls,n))}function ed(e){Wl.current===e&&(Mn(ls),Mn(Wl)),$u.current===e&&(Mn($u),Ao._currentValue=lr)}var lp,Sx;function ca(e){if(lp===void 0)try{throw Error()}catch(n){var t=n.stack.trim().match(/\n( *(at )?)/);lp=t&&t[1]||"",Sx=-1<n.stack.indexOf(`
    at`)?" (<anonymous>)":-1<n.stack.indexOf("@")?"@unknown:0:0":""}return`
`+lp+e+Sx}var cp=!1;function up(e,t){if(!e||cp)return"";cp=!0;var n=Error.prepareStackTrace;Error.prepareStackTrace=void 0;try{var i={DetermineComponentFrameRoot:function(){try{if(t){var p=function(){throw Error()};if(Object.defineProperty(p.prototype,"props",{set:function(){throw Error()}}),typeof Reflect=="object"&&Reflect.construct){try{Reflect.construct(p,[])}catch(x){var d=x}Reflect.construct(e,[],p)}else{try{p.call()}catch(x){d=x}p=!1;try{var h=Object.getOwnPropertyDescriptor(e.prototype,"props");Object.defineProperty(e.prototype,"props",{configurable:!0,set:function(){throw Error()}}),p=!0,new e}finally{p&&(h!==void 0?Object.defineProperty(e.prototype,"props",h):delete e.prototype.props)}}}else{try{throw Error()}catch(x){d=x}(p=e())&&typeof p.catch=="function"&&p.catch(function(){})}}catch(x){if(x&&d&&typeof x.stack=="string")return[x.stack,d.stack]}return[null,null]}};i.DetermineComponentFrameRoot.displayName="DetermineComponentFrameRoot";var s=Object.getOwnPropertyDescriptor(i.DetermineComponentFrameRoot,"name");s&&s.configurable&&Object.defineProperty(i.DetermineComponentFrameRoot,"name",{value:"DetermineComponentFrameRoot"});var a=i.DetermineComponentFrameRoot(),r=a[0],o=a[1];if(r&&o){var l=r.split(`
`),c=o.split(`
`);for(s=i=0;i<l.length&&!l[i].includes("DetermineComponentFrameRoot");)i++;for(;s<c.length&&!c[s].includes("DetermineComponentFrameRoot");)s++;if(i===l.length||s===c.length)for(i=l.length-1,s=c.length-1;1<=i&&0<=s&&l[i]!==c[s];)s--;for(;1<=i&&0<=s;i--,s--)if(l[i]!==c[s]){if(i!==1||s!==1)do if(i--,s--,0>s||l[i]!==c[s]){var f=`
`+l[i].replace(" at new "," at ");return e.displayName&&f.includes("<anonymous>")&&(f=f.replace("<anonymous>",e.displayName)),f}while(1<=i&&0<=s);break}}}finally{cp=!1,Error.prepareStackTrace=n}return(n=e?e.displayName||e.name:"")?ca(n):""}function mw(e,t){switch(e.tag){case 26:case 27:case 5:return ca(e.type);case 16:return ca("Lazy");case 13:return e.child!==t&&t!==null?ca("Suspense Fallback"):ca("Suspense");case 19:return ca("SuspenseList");case 0:case 15:return up(e.type,!1);case 11:return up(e.type.render,!1);case 1:return up(e.type,!0);case 31:return ca("Activity");case 30:return ca("ViewTransition");default:return""}}function Mx(e){try{var t="",n=null;do t+=mw(e,n),n=e,e=e.return;while(e);return t}catch(i){return`
Error generating stack: `+i.message+`
`+i.stack}}var Kp=Object.prototype.hasOwnProperty,jm=an.unstable_scheduleCallback,dp=an.unstable_cancelCallback,gw=an.unstable_shouldYield,vw=an.unstable_requestPaint,li=an.unstable_now,xw=an.unstable_getCurrentPriorityLevel,dy=an.unstable_ImmediatePriority,fy=an.unstable_UserBlockingPriority,nd=an.unstable_NormalPriority,_w=an.unstable_LowPriority,hy=an.unstable_IdlePriority,yw=an.log,bw=an.unstable_setDisableYieldValue,lc=null,ci=null;function pa(e){if(typeof yw=="function"&&bw(e),ci&&typeof ci.setStrictMode=="function")try{ci.setStrictMode(lc,e)}catch{}}var ui=Math.clz32?Math.clz32:Ew,Sw=Math.log,Mw=Math.LN2;function Ew(e){return e>>>=0,e===0?32:31-(Sw(e)/Mw|0)|0}var pu=256,mu=262144,gu=4194304;function ir(e){var t=e&42;if(t!==0)return t;switch(e&-e){case 1:return 1;case 2:return 2;case 4:return 4;case 8:return 8;case 16:return 16;case 32:return 32;case 64:return 64;case 128:return 128;case 256:case 512:case 1024:case 2048:case 4096:case 8192:case 16384:case 32768:case 65536:case 131072:return e&-e;case 262144:case 524288:case 1048576:case 2097152:return e&3932160;case 4194304:case 8388608:case 16777216:case 33554432:return e&62914560;case 67108864:return 67108864;case 134217728:return 134217728;case 268435456:return 268435456;case 536870912:return 536870912;case 1073741824:return 0;default:return e}}function Cd(e,t,n){var i=e.pendingLanes;if(i===0)return 0;var s=0,a=e.suspendedLanes,r=e.pingedLanes;e=e.warmLanes;var o=i&134217727;return o!==0?(i=o&~a,i!==0?s=ir(i):(r&=o,r!==0?s=ir(r):n||(n=o&~e,n!==0&&(s=ir(n))))):(o=i&~a,o!==0?s=ir(o):r!==0?s=ir(r):n||(n=i&~e,n!==0&&(s=ir(n)))),s===0?0:t!==0&&t!==s&&(t&a)===0&&(a=s&-s,n=t&-t,a>=n||a===32&&(n&4194048)!==0)?t:s}function cc(e,t){return(e.pendingLanes&~(e.suspendedLanes&~e.pingedLanes)&t)===0}function py(e,t){(t&8)!==0&&(t|=t&32);var n=e.entangledLanes;if(n!==0)for(e=e.entanglements,n&=t;0<n;){var i=31-ui(n),s=1<<i;t|=e[i],n&=~s}return t}function ww(e,t){switch(e){case 1:case 2:case 4:case 8:case 64:return t+250;case 16:case 32:case 128:case 256:case 512:case 1024:case 2048:case 4096:case 8192:case 16384:case 32768:case 65536:case 131072:case 262144:case 524288:case 1048576:case 2097152:return t+5e3;case 4194304:case 8388608:case 16777216:case 33554432:return-1;case 67108864:case 134217728:case 268435456:case 536870912:case 1073741824:return-1;default:return-1}}function my(){var e=gu;return gu<<=1,(gu&62914560)===0&&(gu=4194304),e}function fp(e){for(var t=[],n=0;31>n;n++)t.push(e);return t}function uc(e,t){e.pendingLanes|=t,t!==268435456&&(e.suspendedLanes=0,e.pingedLanes=0,e.warmLanes=0)}function Tw(e,t,n,i,s,a){var r=e.pendingLanes;e.pendingLanes=n,e.suspendedLanes=0,e.pingedLanes=0,e.warmLanes=0,e.expiredLanes&=n,e.entangledLanes&=n,e.errorRecoveryDisabledLanes&=n,e.shellSuspendCounter=0;var o=e.entanglements,l=e.expirationTimes,c=e.hiddenUpdates;for(n=r&~n;0<n;){var f=31-ui(n),p=1<<f;o[f]=0,l[f]=-1;var d=c[f];if(d!==null)for(c[f]=null,f=0;f<d.length;f++){var h=d[f];h!==null&&(h.lane&=-536870913)}n&=~p}i!==0&&gy(e,i,0),a!==0&&s===0&&e.tag!==0&&(e.suspendedLanes|=a&~(r&~t))}function gy(e,t,n){e.pendingLanes|=t,e.suspendedLanes&=~t;var i=31-ui(t);e.entangledLanes|=t,e.entanglements[i]=e.entanglements[i]|1073741824|n&261930}function vy(e,t){var n=e.entangledLanes|=t;for(e=e.entanglements;n;){var i=31-ui(n),s=1<<i;s&t|e[i]&t&&(e[i]|=t),n&=~s}}function xy(e,t){var n=t&-t;return n=(n&42)!==0?1:$m(n),(n&(e.suspendedLanes|t))!==0?0:n}function $m(e){switch(e){case 2:e=1;break;case 8:e=4;break;case 32:e=16;break;case 256:case 512:case 1024:case 2048:case 4096:case 8192:case 16384:case 32768:case 65536:case 131072:case 262144:case 524288:case 1048576:case 2097152:case 4194304:case 8388608:case 16777216:case 33554432:e=128;break;case 268435456:e=134217728;break;default:e=0}return e}function tg(e){return e&=-e,2<e?8<e?(e&134217727)!==0?32:268435456:8:2}function _y(){var e=pe.p;return e!==0?e:(e=window.event,e===void 0?32:t1(e.type))}function Ex(e,t){var n=pe.p;try{return pe.p=e,t()}finally{pe.p=n}}var Hs=Math.random().toString(36).slice(2),bn="__reactFiber$"+Hs,ti="__reactProps$"+Hs,No="__reactContainer$"+Hs,wx="__reactEvents$"+Hs,Aw="__reactListeners$"+Hs,Cw="__reactHandles$"+Hs,Tx="__reactResources$"+Hs,dc="__reactMarker$"+Hs,id="__reactLoad$"+Hs;function Rd(e){delete e[bn],delete e[ti],delete e[Aw],delete e[Cw]}function rr(e){var t;if(t=e[bn])return t;for(var n=e.parentNode;n;){if(t=n[No]||n[bn]){if(n=t.alternate,t.child!==null||n!==null&&n.child!==null)for(e=V_(e);e!==null;){if(n=e[bn])return n;e=V_(e)}return t}e=n,n=e.parentNode}return null}function Do(e){if(e=e[bn]||e[No]){var t=e.tag;if(t===5||t===6||t===13||t===31||t===26||t===27||t===3)return e}return null}function Rl(e){var t=e.tag;if(t===5||t===26||t===27||t===6)return e.stateNode;throw Error(tt(33))}function ro(e){var t=e[Tx];return t||(t=e[Tx]={hoistableStyles:new Map,hoistableScripts:new Map}),t}function pn(e){e[dc]=!0}function yy(e){e[id]=void 0}var by=new Set,Sy={};function Sr(e,t){xo(e,t),xo(e+"Capture",t)}function xo(e,t){for(Sy[e]=t,e=0;e<t.length;e++)by.add(t[e])}var Rw=RegExp("^[:A-Z_a-z\\u00C0-\\u00D6\\u00D8-\\u00F6\\u00F8-\\u02FF\\u0370-\\u037D\\u037F-\\u1FFF\\u200C-\\u200D\\u2070-\\u218F\\u2C00-\\u2FEF\\u3001-\\uD7FF\\uF900-\\uFDCF\\uFDF0-\\uFFFD][:A-Z_a-z\\u00C0-\\u00D6\\u00D8-\\u00F6\\u00F8-\\u02FF\\u0370-\\u037D\\u037F-\\u1FFF\\u200C-\\u200D\\u2070-\\u218F\\u2C00-\\u2FEF\\u3001-\\uD7FF\\uF900-\\uFDCF\\uFDF0-\\uFFFD\\-.0-9\\u00B7\\u0300-\\u036F\\u203F-\\u2040]*$"),Ax={},Cx={};function Nw(e){return Kp.call(Cx,e)?!0:Kp.call(Ax,e)?!1:Rw.test(e)?Cx[e]=!0:(Ax[e]=!0,!1)}var de=!1;function Rx(){var e=de;return de=!1,e}function Uu(e,t,n){if(Nw(t))if(n===null)e.removeAttribute(t);else{switch(typeof n){case"undefined":case"function":case"symbol":e.removeAttribute(t);return;case"boolean":var i=t.toLowerCase().slice(0,5);if(i!=="data-"&&i!=="aria-"){e.removeAttribute(t);return}}e.setAttribute(t,n)}}function vu(e,t,n){if(n===null)e.removeAttribute(t);else{switch(typeof n){case"undefined":case"function":case"symbol":case"boolean":e.removeAttribute(t);return}e.setAttribute(t,n)}}function Cs(e,t,n,i){if(i===null)e.removeAttribute(n);else{switch(typeof i){case"undefined":case"function":case"symbol":case"boolean":e.removeAttribute(n);return}e.setAttributeNS(t,n,i)}}function si(e){switch(typeof e){case"bigint":case"boolean":case"number":case"string":case"undefined":return e;case"object":return e;default:return""}}function My(e){var t=e.type;return(e=e.nodeName)&&e.toLowerCase()==="input"&&(t==="checkbox"||t==="radio")}function Dw(e,t,n){var i=Object.getOwnPropertyDescriptor(e.constructor.prototype,t);if(!e.hasOwnProperty(t)&&typeof i!="undefined"&&typeof i.get=="function"&&typeof i.set=="function"){var s=i.get,a=i.set;return Object.defineProperty(e,t,{configurable:!0,get:function(){return s.call(this)},set:function(r){n=""+r,a.call(this,r)}}),Object.defineProperty(e,t,{enumerable:i.enumerable}),{getValue:function(){return n},setValue:function(r){n=""+r},stopTracking:function(){e._valueTracker=null,delete e[t]}}}}function Jp(e){if(!e._valueTracker){var t=My(e)?"checked":"value";e._valueTracker=Dw(e,t,""+e[t])}}function Ey(e){if(!e)return!1;var t=e._valueTracker;if(!t)return!0;var n=t.getValue(),i="";return e&&(i=My(e)?e.checked?"true":"false":e.value),e=i,e!==n?(t.setValue(e),!0):!1}var Lw=/[\n"\\]/g;function Ti(e){return e.replace(Lw,function(t){return"\\"+t.charCodeAt(0).toString(16)+" "})}function Qp(e,t,n,i,s,a,r,o){e.name="",r!=null&&typeof r!="function"&&typeof r!="symbol"&&typeof r!="boolean"?e.type=r:e.removeAttribute("type"),t!=null?r==="number"?(t===0&&e.value===""||e.value!=t)&&(e.value=""+si(t)):e.value!==""+si(t)&&(e.value=""+si(t)):r!=="submit"&&r!=="reset"||e.removeAttribute("value"),t!=null?r==="number"&&e.value==t?hp(e,si(e.value)):hp(e,si(t)):n!=null?hp(e,si(n)):i!=null&&e.removeAttribute("value"),s==null&&a!=null&&(e.defaultChecked=!!a),s!=null&&(e.checked=s&&typeof s!="function"&&typeof s!="symbol"),o!=null&&typeof o!="function"&&typeof o!="symbol"&&typeof o!="boolean"?e.name=""+si(o):e.removeAttribute("name")}function wy(e,t,n,i,s,a,r,o){if(a!=null&&typeof a!="function"&&typeof a!="symbol"&&typeof a!="boolean"&&(e.type=a),t!=null||n!=null){if(!(a!=="submit"&&a!=="reset"||t!=null)){Jp(e);return}n=n!=null?""+si(n):"",t=t!=null?""+si(t):n,o||t===e.value||(e.value=t),e.defaultValue=t}i=i!=null?i:s,i=typeof i!="function"&&typeof i!="symbol"&&!!i,e.checked=o?e.checked:!!i,e.defaultChecked=!!i,r!=null&&typeof r!="function"&&typeof r!="symbol"&&typeof r!="boolean"&&(e.name=r),Jp(e)}function hp(e,t){e.defaultValue!==""+t&&(e.defaultValue=""+t)}function oo(e,t,n,i){if(e=e.options,t){t={};for(var s=0;s<n.length;s++)t["$"+n[s]]=!0;for(n=0;n<e.length;n++)s=t.hasOwnProperty("$"+e[n].value),e[n].selected!==s&&(e[n].selected=s),s&&i&&(e[n].defaultSelected=!0)}else{for(n=""+si(n),t=null,s=0;s<e.length;s++){if(e[s].value===n){e[s].selected=!0,i&&(e[s].defaultSelected=!0);return}t!==null||e[s].disabled||(t=e[s])}t!==null&&(t.selected=!0)}}function Ty(e,t,n){if(t!=null&&(t=""+si(t),t!==e.value&&(e.value=t),n==null)){e.defaultValue!==t&&(e.defaultValue=t);return}e.defaultValue=n!=null?""+si(n):""}function Ay(e,t,n,i){if(t==null){if(i!=null){if(n!=null)throw Error(tt(92));if(Cl(i)){if(1<i.length)throw Error(tt(93));i=i[0]}n=i}n==null&&(n=""),t=n}n=si(t),e.defaultValue=n,i=e.textContent,i===n&&i!==""&&i!==null&&(e.value=i),Jp(e)}function _o(e,t){if(t){var n=e.firstChild;if(n&&n===e.lastChild&&n.nodeType===3){n.nodeValue=t;return}}e.textContent=t}var Ow=new Set("animationIterationCount aspectRatio borderImageOutset borderImageSlice borderImageWidth boxFlex boxFlexGroup boxOrdinalGroup columnCount columns flex flexGrow flexPositive flexShrink flexNegative flexOrder gridArea gridRow gridRowEnd gridRowSpan gridRowStart gridColumn gridColumnEnd gridColumnSpan gridColumnStart fontWeight lineClamp lineHeight opacity order orphans scale tabSize widows zIndex zoom fillOpacity floodOpacity stopOpacity strokeDasharray strokeDashoffset strokeMiterlimit strokeOpacity strokeWidth MozAnimationIterationCount MozBoxFlex MozBoxFlexGroup MozLineClamp msAnimationIterationCount msFlex msZoom msFlexGrow msFlexNegative msFlexOrder msFlexPositive msFlexShrink msGridColumn msGridColumnSpan msGridRow msGridRowSpan WebkitAnimationIterationCount WebkitBoxFlex WebKitBoxFlexGroup WebkitBoxOrdinalGroup WebkitColumnCount WebkitColumns WebkitFlex WebkitFlexGrow WebkitFlexPositive WebkitFlexShrink WebkitLineClamp".split(" "));function Nx(e,t,n){var i=t.indexOf("--")===0;n==null||typeof n=="boolean"||n===""?i?e.setProperty(t,""):t==="float"?e.cssFloat="":e[t]="":i?e.setProperty(t,n):typeof n!="number"||n===0||Ow.has(t)?t==="float"?e.cssFloat=n:e[t]=(""+n).trim():e[t]=n+"px"}function Cy(e,t,n){if(t!=null&&typeof t!="object")throw Error(tt(62));if(e=e.style,n!=null){for(var i in n)!n.hasOwnProperty(i)||t!=null&&t.hasOwnProperty(i)||(i.indexOf("--")===0?e.setProperty(i,""):i==="float"?e.cssFloat="":e[i]="",de=!0);for(var s in t)i=t[s],t.hasOwnProperty(s)&&n[s]!==i&&(Nx(e,s,i),de=!0)}else for(var a in t)t.hasOwnProperty(a)&&Nx(e,a,t[a])}function eg(e){if(e.indexOf("-")===-1)return!1;switch(e){case"annotation-xml":case"color-profile":case"font-face":case"font-face-src":case"font-face-uri":case"font-face-format":case"font-face-name":case"missing-glyph":return!1;default:return!0}}var Uw=new Map([["acceptCharset","accept-charset"],["htmlFor","for"],["httpEquiv","http-equiv"],["crossOrigin","crossorigin"],["accentHeight","accent-height"],["alignmentBaseline","alignment-baseline"],["arabicForm","arabic-form"],["baselineShift","baseline-shift"],["capHeight","cap-height"],["clipPath","clip-path"],["clipRule","clip-rule"],["colorInterpolation","color-interpolation"],["colorInterpolationFilters","color-interpolation-filters"],["colorProfile","color-profile"],["colorRendering","color-rendering"],["dominantBaseline","dominant-baseline"],["enableBackground","enable-background"],["fillOpacity","fill-opacity"],["fillRule","fill-rule"],["floodColor","flood-color"],["floodOpacity","flood-opacity"],["fontFamily","font-family"],["fontSize","font-size"],["fontSizeAdjust","font-size-adjust"],["fontStretch","font-stretch"],["fontStyle","font-style"],["fontVariant","font-variant"],["fontWeight","font-weight"],["glyphName","glyph-name"],["glyphOrientationHorizontal","glyph-orientation-horizontal"],["glyphOrientationVertical","glyph-orientation-vertical"],["horizAdvX","horiz-adv-x"],["horizOriginX","horiz-origin-x"],["imageRendering","image-rendering"],["letterSpacing","letter-spacing"],["lightingColor","lighting-color"],["markerEnd","marker-end"],["markerMid","marker-mid"],["markerStart","marker-start"],["maskType","mask-type"],["overlinePosition","overline-position"],["overlineThickness","overline-thickness"],["paintOrder","paint-order"],["panose-1","panose-1"],["pointerEvents","pointer-events"],["renderingIntent","rendering-intent"],["shapeRendering","shape-rendering"],["stopColor","stop-color"],["stopOpacity","stop-opacity"],["strikethroughPosition","strikethrough-position"],["strikethroughThickness","strikethrough-thickness"],["strokeDasharray","stroke-dasharray"],["strokeDashoffset","stroke-dashoffset"],["strokeLinecap","stroke-linecap"],["strokeLinejoin","stroke-linejoin"],["strokeMiterlimit","stroke-miterlimit"],["strokeOpacity","stroke-opacity"],["strokeWidth","stroke-width"],["textAnchor","text-anchor"],["textDecoration","text-decoration"],["textRendering","text-rendering"],["transformOrigin","transform-origin"],["underlinePosition","underline-position"],["underlineThickness","underline-thickness"],["unicodeBidi","unicode-bidi"],["unicodeRange","unicode-range"],["unitsPerEm","units-per-em"],["vAlphabetic","v-alphabetic"],["vHanging","v-hanging"],["vIdeographic","v-ideographic"],["vMathematical","v-mathematical"],["vectorEffect","vector-effect"],["vertAdvY","vert-adv-y"],["vertOriginX","vert-origin-x"],["vertOriginY","vert-origin-y"],["wordSpacing","word-spacing"],["writingMode","writing-mode"],["xmlnsXlink","xmlns:xlink"],["xHeight","x-height"]]),Iw=/^[\u0000-\u001F ]*j[\r\n\t]*a[\r\n\t]*v[\r\n\t]*a[\r\n\t]*s[\r\n\t]*c[\r\n\t]*r[\r\n\t]*i[\r\n\t]*p[\r\n\t]*t[\r\n\t]*:/i;function Iu(e){return Iw.test(""+e)?"javascript:throw new Error('React has blocked a javascript: URL as a security precaution.')":e}function as(){}var jp=null;function ng(e){return e=e.target||e.srcElement||window,e.correspondingUseElement&&(e=e.correspondingUseElement),e.nodeType===3?e.parentNode:e}var Qr=null,lo=null;function Dx(e){var t=Do(e);if(t&&(e=t.stateNode)){var n=e[ti]||null;t:switch(e=t.stateNode,t.type){case"input":if(Qp(e,n.value,n.defaultValue,n.defaultValue,n.checked,n.defaultChecked,n.type,n.name),t=n.name,n.type==="radio"&&t!=null){for(n=e;n.parentNode;)n=n.parentNode;for(n=n.querySelectorAll('input[name="'+Ti(""+t)+'"][type="radio"]'),t=0;t<n.length;t++){var i=n[t];if(i!==e&&i.form===e.form){var s=i[ti]||null;if(!s)throw Error(tt(90));Qp(i,s.value,s.defaultValue,s.defaultValue,s.checked,s.defaultChecked,s.type,s.name)}}for(t=0;t<n.length;t++)i=n[t],i.form===e.form&&Ey(i)}break t;case"textarea":Ty(e,n.value,n.defaultValue);break t;case"select":t=n.value,t!=null&&oo(e,!!n.multiple,t,!1)}}}var pp=!1;function Ry(e,t,n){if(pp)return e(t,n);pp=!0;try{var i=e(t);return i}finally{if(pp=!1,(Qr!==null||lo!==null)&&(Vd(),Qr&&(t=Qr,e=lo,lo=Qr=null,Dx(t),e)))for(t=0;t<e.length;t++)Dx(e[t])}}function ql(e,t){var n=e.stateNode;if(n===null)return null;var i=n[ti]||null;if(i===null)return null;n=i[t];t:switch(t){case"onClick":case"onClickCapture":case"onDoubleClick":case"onDoubleClickCapture":case"onMouseDown":case"onMouseDownCapture":case"onMouseMove":case"onMouseMoveCapture":case"onMouseUp":case"onMouseUpCapture":case"onMouseEnter":(i=!i.disabled)||(e=e.type,i=!(e==="button"||e==="input"||e==="select"||e==="textarea")),e=!i;break t;default:e=!1}if(e)return null;if(n&&typeof n!="function")throw Error(tt(231,t,typeof n));return n}var Us=!(typeof window=="undefined"||typeof window.document=="undefined"||typeof window.document.createElement=="undefined"),$p=!1;if(Us)try{kr={},Object.defineProperty(kr,"passive",{get:function(){$p=!0}}),window.addEventListener("test",kr,kr),window.removeEventListener("test",kr,kr)}catch{$p=!1}var kr,ma=null,ig=null,Pu=null;function Ny(){if(Pu)return Pu;var e,t=ig,n=t.length,i,s="value"in ma?ma.value:ma.textContent,a=s.length;for(e=0;e<n&&t[e]===s[e];e++);var r=n-e;for(i=1;i<=r&&t[n-i]===s[a-i];i++);return Pu=s.slice(e,1<i?1-i:void 0)}function Fu(e){var t=e.keyCode;return"charCode"in e?(e=e.charCode,e===0&&t===13&&(e=13)):e=t,e===10&&(e=13),32<=e||e===13?e:0}function xu(){return!0}function Lx(){return!1}function kn(e){function t(n,i,s,a,r){this._reactName=n,this._targetInst=s,this.type=i,this.nativeEvent=a,this.target=r,this.currentTarget=null;for(var o in e)e.hasOwnProperty(o)&&(n=e[o],this[o]=n?n(a):a[o]);return this.isDefaultPrevented=(a.defaultPrevented!=null?a.defaultPrevented:a.returnValue===!1)?xu:Lx,this.isPropagationStopped=Lx,this}return Ce(t.prototype,{preventDefault:function(){this.defaultPrevented=!0;var n=this.nativeEvent;n&&(n.preventDefault?n.preventDefault():typeof n.returnValue!="unknown"&&(n.returnValue=!1),this.isDefaultPrevented=xu)},stopPropagation:function(){var n=this.nativeEvent;n&&(n.stopPropagation?n.stopPropagation():typeof n.cancelBubble!="unknown"&&(n.cancelBubble=!0),this.isPropagationStopped=xu)},persist:function(){},isPersistent:xu}),t}var Ia={eventPhase:0,bubbles:0,cancelable:0,timeStamp:function(e){return e.timeStamp||Date.now()},defaultPrevented:0,isTrusted:0},Nd=kn(Ia),fc=Ce({},Ia,{view:0,detail:0}),Pw=kn(fc),mp,gp,Sl,Dd=Ce({},fc,{screenX:0,screenY:0,clientX:0,clientY:0,pageX:0,pageY:0,ctrlKey:0,shiftKey:0,altKey:0,metaKey:0,getModifierState:sg,button:0,buttons:0,relatedTarget:function(e){return e.relatedTarget===void 0?e.fromElement===e.srcElement?e.toElement:e.fromElement:e.relatedTarget},movementX:function(e){return"movementX"in e?e.movementX:(e!==Sl&&(Sl&&e.type==="mousemove"?(mp=e.screenX-Sl.screenX,gp=e.screenY-Sl.screenY):gp=mp=0,Sl=e),mp)},movementY:function(e){return"movementY"in e?e.movementY:gp}}),Ox=kn(Dd),Fw=Ce({},Dd,{dataTransfer:0}),Bw=kn(Fw),zw=Ce({},fc,{relatedTarget:0}),vp=kn(zw),Hw=Ce({},Ia,{animationName:0,elapsedTime:0,pseudoElement:0}),Gw=kn(Hw),kw=Ce({},Ia,{clipboardData:function(e){return"clipboardData"in e?e.clipboardData:window.clipboardData}}),Vw=kn(kw),Xw=Ce({},Ia,{data:0}),Ux=kn(Xw),Ww={Esc:"Escape",Spacebar:" ",Left:"ArrowLeft",Up:"ArrowUp",Right:"ArrowRight",Down:"ArrowDown",Del:"Delete",Win:"OS",Menu:"ContextMenu",Apps:"ContextMenu",Scroll:"ScrollLock",MozPrintableKey:"Unidentified"},qw={8:"Backspace",9:"Tab",12:"Clear",13:"Enter",16:"Shift",17:"Control",18:"Alt",19:"Pause",20:"CapsLock",27:"Escape",32:" ",33:"PageUp",34:"PageDown",35:"End",36:"Home",37:"ArrowLeft",38:"ArrowUp",39:"ArrowRight",40:"ArrowDown",45:"Insert",46:"Delete",112:"F1",113:"F2",114:"F3",115:"F4",116:"F5",117:"F6",118:"F7",119:"F8",120:"F9",121:"F10",122:"F11",123:"F12",144:"NumLock",145:"ScrollLock",224:"Meta"},Yw={Alt:"altKey",Control:"ctrlKey",Meta:"metaKey",Shift:"shiftKey"};function Zw(e){var t=this.nativeEvent;return t.getModifierState?t.getModifierState(e):(e=Yw[e])?!!t[e]:!1}function sg(){return Zw}var Kw=Ce({},fc,{key:function(e){if(e.key){var t=Ww[e.key]||e.key;if(t!=="Unidentified")return t}return e.type==="keypress"?(e=Fu(e),e===13?"Enter":String.fromCharCode(e)):e.type==="keydown"||e.type==="keyup"?qw[e.keyCode]||"Unidentified":""},code:0,location:0,ctrlKey:0,shiftKey:0,altKey:0,metaKey:0,repeat:0,locale:0,getModifierState:sg,charCode:function(e){return e.type==="keypress"?Fu(e):0},keyCode:function(e){return e.type==="keydown"||e.type==="keyup"?e.keyCode:0},which:function(e){return e.type==="keypress"?Fu(e):e.type==="keydown"||e.type==="keyup"?e.keyCode:0}}),Jw=kn(Kw),Qw=Ce({},Dd,{pointerId:0,width:0,height:0,pressure:0,tangentialPressure:0,tiltX:0,tiltY:0,twist:0,pointerType:0,isPrimary:0}),Ix=kn(Qw),jw=Ce({},Ia,{submitter:0}),$w=kn(jw),tT=Ce({},fc,{touches:0,targetTouches:0,changedTouches:0,altKey:0,metaKey:0,ctrlKey:0,shiftKey:0,getModifierState:sg}),eT=kn(tT),nT=Ce({},Ia,{propertyName:0,elapsedTime:0,pseudoElement:0}),iT=kn(nT),sT=Ce({},Dd,{deltaX:function(e){return"deltaX"in e?e.deltaX:"wheelDeltaX"in e?-e.wheelDeltaX:0},deltaY:function(e){return"deltaY"in e?e.deltaY:"wheelDeltaY"in e?-e.wheelDeltaY:"wheelDelta"in e?-e.wheelDelta:0},deltaZ:0,deltaMode:0}),aT=kn(sT),rT=Ce({},Ia,{newState:0,oldState:0,source:0}),oT=kn(rT),lT=[9,13,27,32],ag=Us&&"CompositionEvent"in window,Ll=null;Us&&"documentMode"in document&&(Ll=document.documentMode);var cT=Us&&"TextEvent"in window&&!Ll,Dy=Us&&(!ag||Ll&&8<Ll&&11>=Ll),Px=" ",Fx=!1;function Ly(e,t){switch(e){case"keyup":return lT.indexOf(t.keyCode)!==-1;case"keydown":return t.keyCode!==229;case"keypress":case"mousedown":case"focusout":return!0;default:return!1}}function Oy(e){return e=e.detail,typeof e=="object"&&"data"in e?e.data:null}var jr=!1;function uT(e,t){switch(e){case"compositionend":return Oy(t);case"keypress":return t.which!==32?null:(Fx=!0,Px);case"textInput":return e=t.data,e===Px&&Fx?null:e;default:return null}}function dT(e,t){if(jr)return e==="compositionend"||!ag&&Ly(e,t)?(e=Ny(),Pu=ig=ma=null,jr=!1,e):null;switch(e){case"paste":return null;case"keypress":if(!(t.ctrlKey||t.altKey||t.metaKey)||t.ctrlKey&&t.altKey){if(t.char&&1<t.char.length)return t.char;if(t.which)return String.fromCharCode(t.which)}return null;case"compositionend":return Dy&&t.locale!=="ko"?null:t.data;default:return null}}var fT={color:!0,date:!0,datetime:!0,"datetime-local":!0,email:!0,month:!0,number:!0,password:!0,range:!0,search:!0,tel:!0,text:!0,time:!0,url:!0,week:!0};function Bx(e){var t=e&&e.nodeName&&e.nodeName.toLowerCase();return t==="input"?!!fT[e.type]:t==="textarea"}function Uy(e,t,n,i){Qr?lo?lo.push(i):lo=[i]:Qr=i,t=wd(t,"onChange"),0<t.length&&(n=new Nd("onChange","change",null,n,i),e.push({event:n,listeners:t}))}var Ol=null,Yl=null;function hT(e){RS(e,0)}function Ld(e){var t=Rl(e);if(Ey(t))return e}function zx(e,t){if(e==="change")return t}var Iy=!1;Us&&(Us?(yu="oninput"in document,yu||(xp=document.createElement("div"),xp.setAttribute("oninput","return;"),yu=typeof xp.oninput=="function"),_u=yu):_u=!1,Iy=_u&&(!document.documentMode||9<document.documentMode));var _u,yu,xp;function Hx(){Ol&&(Ol.detachEvent("onpropertychange",Py),Yl=Ol=null)}function Py(e){if(e.propertyName==="value"&&Ld(Yl)){var t=[];Uy(t,Yl,e,ng(e)),Ry(hT,t)}}function pT(e,t,n){e==="focusin"?(Hx(),Ol=t,Yl=n,Ol.attachEvent("onpropertychange",Py)):e==="focusout"&&Hx()}function mT(e){if(e==="selectionchange"||e==="keyup"||e==="keydown")return Ld(Yl)}function gT(e,t){if(e==="click")return Ld(t)}function vT(e,t){if(e==="input"||e==="change")return Ld(t)}function xT(e,t){return e===t&&(e!==0||1/e===1/t)||e!==e&&t!==t}var fi=typeof Object.is=="function"?Object.is:xT;function Zl(e,t){if(fi(e,t))return!0;if(typeof e!="object"||e===null||typeof t!="object"||t===null)return!1;var n=Object.keys(e),i=Object.keys(t);if(n.length!==i.length)return!1;for(i=0;i<n.length;i++){var s=n[i];if(!Kp.call(t,s)||!fi(e[s],t[s]))return!1}return!0}function tm(e){if(e=e||(typeof document!="undefined"?document:void 0),typeof e=="undefined")return null;try{return e.activeElement||e.body}catch{return e.body}}function Gx(e){for(;e&&e.firstChild;)e=e.firstChild;return e}function kx(e,t){var n=Gx(e);e=0;for(var i;n;){if(n.nodeType===3){if(i=e+n.textContent.length,e<=t&&i>=t)return{node:n,offset:t-e};e=i}t:{for(;n;){if(n.nextSibling){n=n.nextSibling;break t}n=n.parentNode}n=void 0}n=Gx(n)}}function Fy(e,t){return e&&t?e===t?!0:e&&e.nodeType===3?!1:t&&t.nodeType===3?Fy(e,t.parentNode):"contains"in e?e.contains(t):e.compareDocumentPosition?!!(e.compareDocumentPosition(t)&16):!1:!1}function By(e){e=e!=null&&e.ownerDocument!=null&&e.ownerDocument.defaultView!=null?e.ownerDocument.defaultView:window;for(var t=tm(e.document);t instanceof e.HTMLIFrameElement;){try{var n=typeof t.contentWindow.location.href=="string"}catch{n=!1}if(n)e=t.contentWindow;else break;t=tm(e.document)}return t}function rg(e){var t=e&&e.nodeName&&e.nodeName.toLowerCase();return t&&(t==="input"&&(e.type==="text"||e.type==="search"||e.type==="tel"||e.type==="url"||e.type==="password")||t==="textarea"||e.contentEditable==="true")}var _T=Us&&"documentMode"in document&&11>=document.documentMode,$r=null,em=null,Ul=null,nm=!1;function Vx(e,t,n){var i=n.window===n?n.document:n.nodeType===9?n:n.ownerDocument;nm||$r==null||$r!==tm(i)||(i=$r,"selectionStart"in i&&rg(i)?i={start:i.selectionStart,end:i.selectionEnd}:(i=(i.ownerDocument&&i.ownerDocument.defaultView||window).getSelection(),i={anchorNode:i.anchorNode,anchorOffset:i.anchorOffset,focusNode:i.focusNode,focusOffset:i.focusOffset}),Ul&&Zl(Ul,i)||(Ul=i,i=wd(em,"onSelect"),0<i.length&&(t=new Nd("onSelect","select",null,t,n),e.push({event:t,listeners:i}),t.target=$r)))}function er(e,t){var n={};return n[e.toLowerCase()]=t.toLowerCase(),n["Webkit"+e]="webkit"+t,n["Moz"+e]="moz"+t,n}var to={animationend:er("Animation","AnimationEnd"),animationiteration:er("Animation","AnimationIteration"),animationstart:er("Animation","AnimationStart"),transitionrun:er("Transition","TransitionRun"),transitionstart:er("Transition","TransitionStart"),transitioncancel:er("Transition","TransitionCancel"),transitionend:er("Transition","TransitionEnd")},_p={},zy={};Us&&(zy=document.createElement("div").style,"AnimationEvent"in window||(delete to.animationend.animation,delete to.animationiteration.animation,delete to.animationstart.animation),"TransitionEvent"in window||delete to.transitionend.transition);function Mr(e){if(_p[e])return _p[e];if(!to[e])return e;var t=to[e],n;for(n in t)if(t.hasOwnProperty(n)&&n in zy)return _p[e]=t[n];return e}var Hy=Mr("animationend"),Gy=Mr("animationiteration"),ky=Mr("animationstart"),yT=Mr("transitionrun"),bT=Mr("transitionstart"),ST=Mr("transitioncancel"),Vy=Mr("transitionend"),Xy=new Map,im="abort auxClick beforeToggle cancel canPlay canPlayThrough click close contextMenu copy cut drag dragEnd dragEnter dragExit dragLeave dragOver dragStart drop durationChange emptied encrypted ended error fullscreenChange fullscreenError gotPointerCapture input invalid keyDown keyPress keyUp load loadedData loadedMetadata loadStart lostPointerCapture mouseDown mouseMove mouseOut mouseOver mouseUp paste pause play playing pointerCancel pointerDown pointerMove pointerOut pointerOver pointerUp progress rateChange reset resize seeked seeking stalled submit suspend timeUpdate touchCancel touchEnd touchStart volumeChange scroll toggle touchMove waiting wheel".split(" ");im.push("scrollEnd");function Vi(e,t){Xy.set(e,t),Sr(t,[e])}var MT=0;function Is(e,t){if(e.name!=null&&e.name!=="auto")return e.name;if(t.autoName!==null)return t.autoName;e=ki.identifierPrefix;var n=MT++;return e="_"+e+"t_"+n.toString(32)+"_",t.autoName=e}function Xx(e){if(e==null||typeof e=="string")return e;var t=null,n=go;if(n!==null)for(var i=0;i<n.length;i++){var s=e[n[i]];if(s!=null){if(s==="none")return"none";t=t==null?s:t+(" "+s)}}return t==null?e.default:t}function Gs(e,t){return e=Xx(e),t=Xx(t),t==null?e==="auto"?null:e:t==="auto"?null:t}var sd=typeof reportError=="function"?reportError:function(e){if(typeof window=="object"&&typeof window.ErrorEvent=="function"){var t=new window.ErrorEvent("error",{bubbles:!0,cancelable:!0,message:typeof e=="object"&&e!==null&&typeof e.message=="string"?String(e.message):String(e),error:e});if(!window.dispatchEvent(t))return}else if(typeof process=="object"&&typeof process.emit=="function"){process.emit("uncaughtException",e);return}console.error(e)},Mi=[],eo=0,og=0;function Od(){for(var e=eo,t=og=eo=0;t<e;){var n=Mi[t];Mi[t++]=null;var i=Mi[t];Mi[t++]=null;var s=Mi[t];Mi[t++]=null;var a=Mi[t];if(Mi[t++]=null,i!==null&&s!==null){var r=i.pending;r===null?s.next=s:(s.next=r.next,r.next=s),i.pending=s}a!==0&&Wy(n,s,a)}}function Ud(e,t,n,i){Mi[eo++]=e,Mi[eo++]=t,Mi[eo++]=n,Mi[eo++]=i,og|=i,e.lanes|=i,e=e.alternate,e!==null&&(e.lanes|=i)}function lg(e,t,n,i){return Ud(e,t,n,i),ad(e)}function Er(e,t){return Ud(e,null,null,t),ad(e)}function Wy(e,t,n){e.lanes|=n;var i=e.alternate;i!==null&&(i.lanes|=n);for(var s=!1,a=e.return;a!==null;)a.childLanes|=n,i=a.alternate,i!==null&&(i.childLanes|=n),a.tag===22&&(e=a.stateNode,e===null||e._visibility&1||(s=!0)),e=a,a=a.return;return e.tag===3?(a=e.stateNode,s&&t!==null&&(s=31-ui(n),e=a.hiddenUpdates,i=e[s],i===null?e[s]=[t]:i.push(t),t.lane=n|536870912),a):null}function ad(e){if(50<Xl)throw Xl=0,Yu=null,Error(tt(185));for(var t=e.return;t!==null;)e=t,t=e.return;return e.tag===3?e.stateNode:null}var no={};function ET(e,t,n,i){this.tag=e,this.key=n,this.sibling=this.child=this.return=this.stateNode=this.type=this.elementType=null,this.index=0,this.refCleanup=this.ref=null,this.pendingProps=t,this.dependencies=this.memoizedState=this.updateQueue=this.memoizedProps=null,this.mode=i,this.subtreeFlags=this.flags=0,this.deletions=null,this.childLanes=this.lanes=0,this.alternate=null}function Qn(e,t,n,i){return new ET(e,t,n,i)}function cg(e){return e=e.prototype,!(!e||!e.isReactComponent)}function Ls(e,t){var n=e.alternate;return n===null?(n=Qn(e.tag,t,e.key,e.mode),n.elementType=e.elementType,n.type=e.type,n.stateNode=e.stateNode,n.alternate=e,e.alternate=n):(n.pendingProps=t,n.type=e.type,n.flags=0,n.subtreeFlags=0,n.deletions=null),n.flags=e.flags&1206910976,n.childLanes=e.childLanes,n.lanes=e.lanes,n.child=e.child,n.memoizedProps=e.memoizedProps,n.memoizedState=e.memoizedState,n.updateQueue=e.updateQueue,t=e.dependencies,n.dependencies=t===null?null:{lanes:t.lanes,firstContext:t.firstContext},n.sibling=e.sibling,n.index=e.index,n.ref=e.ref,n.refCleanup=e.refCleanup,n}function qy(e,t){e.flags&=1206910978;var n=e.alternate;return n===null?(e.childLanes=0,e.lanes=t,e.child=null,e.subtreeFlags=0,e.memoizedProps=null,e.memoizedState=null,e.updateQueue=null,e.dependencies=null,e.stateNode=null):(e.childLanes=n.childLanes,e.lanes=n.lanes,e.child=n.child,e.subtreeFlags=0,e.deletions=null,e.memoizedProps=n.memoizedProps,e.memoizedState=n.memoizedState,e.updateQueue=n.updateQueue,e.type=n.type,t=n.dependencies,e.dependencies=t===null?null:{lanes:t.lanes,firstContext:t.firstContext}),e}function Bu(e,t,n,i,s,a){var r=0;if(i=e,typeof i=="function")cg(i)&&(r=1);else if(typeof i=="string")r=JA(e,n,ls.current)?26:e==="html"||e==="head"||e==="body"?27:5;else t:switch(i){case Xp:return e=Qn(31,n,t,s),e.elementType=Xp,e.lanes=a,e;case Kr:return cr(n.children,s,a,t);case cy:r=8,s|=24;break;case Gp:return e=Qn(12,n,t,s|2),e.elementType=Gp,e.lanes=a,e;case kp:return e=Qn(13,n,t,s),e.elementType=kp,e.lanes=a,e;case Vp:return e=Qn(19,n,t,s),e.elementType=Vp,e.lanes=a,e;case dw:case Wp:return e=s|32,e=Qn(30,n,t,e),e.elementType=Wp,e.lanes=a,e.stateNode={autoName:null,paired:null,clones:null,ref:null},e;default:if(typeof i=="object"&&i!==null)switch(i.$$typeof){case ss:r=10;break t;case uy:r=9;break t;case Jm:r=11;break t;case Qm:r=14;break t;case da:r=16,i=null;break t}r=29,n=Error(tt(130,e===null?"null":typeof e,"")),i=null}return t=Qn(r,n,t,s),t.elementType=e,t.type=i,t.lanes=a,t}function cr(e,t,n,i){return e=Qn(7,e,i,t),e.lanes=n,e}function yp(e,t,n){return e=Qn(6,e,null,t),e.lanes=n,e}function Yy(e){var t=Qn(18,null,null,0);return t.stateNode=e,t}function bp(e,t,n){return t=Qn(4,e.children!==null?e.children:[],e.key,t),t.lanes=n,t.stateNode={containerInfo:e.containerInfo,pendingChildren:null,implementation:e.implementation},t}var Wx=new WeakMap;function Ai(e,t){if(typeof e=="object"&&e!==null){var n=Wx.get(e);return n!==void 0?n:(t={value:e,source:t,stack:Mx(t)},Wx.set(e,t),t)}return{value:e,source:t,stack:Mx(t)}}var io=[],so=0,rd=null,Kl=0,Ei=[],wi=0,Na=null,rs=1,os="";function Ns(e,t){io[so++]=Kl,io[so++]=rd,rd=e,Kl=t}function Zy(e,t,n){Ei[wi++]=rs,Ei[wi++]=os,Ei[wi++]=Na,Na=e;var i=rs;e=os;var s=32-ui(i)-1;i&=~(1<<s),n+=1;var a=32-ui(t)+s;if(30<a){var r=s-s%5;a=(i&(1<<r)-1).toString(32),i>>=r,s-=r,rs=1<<32-ui(t)+s|n<<s|i,os=a+e}else rs=1<<a|n<<s|i,os=e}function Id(e){e.return!==null&&(Ns(e,1),Zy(e,1,0))}function ug(e){for(;e===rd;)rd=io[--so],io[so]=null,Kl=io[--so],io[so]=null;for(;e===Na;)Na=Ei[--wi],Ei[wi]=null,os=Ei[--wi],Ei[wi]=null,rs=Ei[--wi],Ei[wi]=null}function Ky(e,t){Ei[wi++]=rs,Ei[wi++]=os,Ei[wi++]=Na,rs=t.id,os=t.overflow,Na=e}var mn=null,Ie=null,$t=!1,ba=null,Ci=!1,sm=Error(tt(519));function Da(e){var t=Error(tt(418,1<arguments.length&&arguments[1]!==void 0&&arguments[1]?"text":"HTML",""));throw Jl(Ai(t,e)),sm}function qx(e){var t=e.stateNode,n=e.type,i=e.memoizedProps;switch(t[bn]=e,t[ti]=i,n){case"dialog":ie("cancel",t),ie("close",t);break;case"iframe":case"object":case"embed":ie("load",t);break;case"video":case"audio":for(n=0;n<tc.length;n++)ie(tc[n],t);break;case"source":ie("error",t);break;case"img":case"image":case"link":ie("error",t),ie("load",t);break;case"details":ie("toggle",t);break;case"input":ie("invalid",t),wy(t,i.value,i.defaultValue,i.checked,i.defaultChecked,i.type,i.name,!0);break;case"select":ie("invalid",t);break;case"textarea":ie("invalid",t),Ay(t,i.value,i.defaultValue,i.children)}n=i.children,typeof n!="string"&&typeof n!="number"&&typeof n!="bigint"||t.textContent===""+n||i.suppressHydrationWarning===!0||DS(t.textContent,n)?(i.popover!=null&&(ie("beforetoggle",t),ie("toggle",t)),i.onScroll!=null&&ie("scroll",t),i.onScrollEnd!=null&&ie("scrollend",t),i.onClick!=null&&(t.onclick=as),t=!0):t=!1,t||Da(e,!0)}function od(e){for(mn=e.return;mn;)switch(mn.tag){case 5:case 31:case 13:Ci=!1;return;case 27:case 3:Ci=!0;return;default:mn=mn.return}}function Vr(e){if(e!==mn)return!1;if(!$t)return od(e),$t=!0,!1;var t=e.tag,n;if((n=t!==3&&t!==27)&&((n=t===5)&&(n=e.type,n=!(n!=="form"&&n!=="button")||km(e.type,e.memoizedProps)),n=!n),n&&Ie&&Da(e),od(e),t===13){if(e=e.memoizedState,e=e!==null?e.dehydrated:null,!e)throw Error(tt(317));Ie=k_(e)}else if(t===31){if(e=e.memoizedState,e=e!==null?e.dehydrated:null,!e)throw Error(tt(317));Ie=k_(e)}else t===27?(t=Ie,Pa(e.type)?(e=qm,qm=null,Ie=e):Ie=t):Ie=mn?Ri(e.stateNode.nextSibling):null;return!0}function hr(){Ie=mn=null,$t=!1}function Sp(){var e=ba;return e!==null&&(Kn===null?Kn=e:Kn.push.apply(Kn,e),ba=null),e}function Jl(e){ba===null?ba=[e]:ba.push(e)}var am=ds(null),wr=null,Ds=null;function ga(e,t,n){Pe(am,t._currentValue),t._currentValue=n}function Os(e){e._currentValue=am.current,Mn(am)}function zu(e,t,n){for(;e!==null;){var i=e.alternate;if((e.childLanes&t)!==t?(e.childLanes|=t,i!==null&&(i.childLanes|=t)):i!==null&&(i.childLanes&t)!==t&&(i.childLanes|=t),e===n)break;e=e.return}}function rm(e,t,n,i){var s=e.child;for(s!==null&&(s.return=e);s!==null;){var a=s.dependencies;if(a!==null){var r=s.child;a=a.firstContext;t:for(;a!==null;){var o=a;a=s;for(var l=0;l<t.length;l++)if(o.context===t[l]){a.lanes|=n,o=a.alternate,o!==null&&(o.lanes|=n),zu(a.return,n,e),i||(r=null);break t}a=o.next}}else if(s.tag===18){if(r=s.return,r===null)throw Error(tt(341));r.lanes|=n,a=r.alternate,a!==null&&(a.lanes|=n),zu(r,n,e),r=null}else s.tag===13&&s.memoizedState!==null&&s.memoizedState.dehydrated===null?(s.lanes|=n,r=s.alternate,r!==null&&(r.lanes|=n),zu(s.return,n,e),r=s.child,r=r!==null?r.sibling:null):r=s.child;if(r!==null)r.return=s;else for(r=s;r!==null;){if(r===e){r=null;break}if(s=r.sibling,s!==null){s.return=r.return,r=s;break}r=r.return}s=r}}function pr(e,t,n,i){e=null;for(var s=t,a=!1;s!==null;){if(!a){if((s.flags&524288)!==0)a=!0;else if((s.flags&262144)!==0)break}if(s.tag===10){var r=s.alternate;if(r===null)throw Error(tt(387));if(r=r.memoizedProps,r!==null){var o=s.type;fi(s.pendingProps.value,r.value)||(e!==null?e.push(o):e=[o])}}else if(s===$u.current){if(r=s.alternate,r===null)throw Error(tt(387));r.memoizedState.memoizedState!==s.memoizedState.memoizedState&&(e!==null?e.push(Ao):e=[Ao])}s=s.return}return e!==null&&rm(t,e,n,i),t.flags|=262144,e!==null}function ld(e){for(e=e.firstContext;e!==null;){if(!fi(e.context._currentValue,e.memoizedValue))return!0;e=e.next}return!1}function mr(e){wr=e,Ds=null,e=e.dependencies,e!==null&&(e.firstContext=null)}function Sn(e){return Jy(wr,e)}function bu(e,t){return wr===null&&mr(e),Jy(e,t)}function Jy(e,t){var n=t._currentValue;if(t={context:t,memoizedValue:n,next:null},Ds===null){if(e===null)throw Error(tt(308));Ds=t,e.dependencies={lanes:0,firstContext:t},e.flags|=524288}else Ds=Ds.next=t;return n}var wT=typeof AbortController!="undefined"?AbortController:function(){var e=[],t=this.signal={aborted:!1,addEventListener:function(n,i){e.push(i)}};this.abort=function(){t.aborted=!0,e.forEach(function(n){return n()})}},TT=an.unstable_scheduleCallback,AT=an.unstable_NormalPriority,$e={$$typeof:ss,Consumer:null,Provider:null,_currentValue:null,_currentValue2:null,_threadCount:0};function dg(){return{controller:new wT,data:new Map,refCount:0}}function hc(e){e.refCount--,e.refCount===0&&TT(AT,function(){e.controller.abort()})}function Yx(e,t){if((e.pendingLanes&4194048)!==0){var n=e.transitionTypes;for(n===null&&(n=e.transitionTypes=[]),e=0;e<t.length;e++){var i=t[e];n.indexOf(i)===-1&&n.push(i)}}}var Nl=null;function CT(e){var t=e.transitionTypes;return e.transitionTypes=null,t}var Il=null,om=0,gr=0,co=null;function RT(e,t){if(Il===null){var n=Il=[];om=0,gr=zg(),co={status:"pending",value:void 0,then:function(i){n.push(i)}}}return om++,t.then(Zx,Zx),t}function Zx(){if(--om===0&&(Nl=null,Il!==null)){co!==null&&(co.status="fulfilled");var e=Il;Il=null,gr=0,co=null;for(var t=0;t<e.length;t++)(0,e[t])()}}function NT(e,t){var n=[],i={status:"pending",value:null,reason:null,then:function(s){n.push(s)}};return e.then(function(){i.status="fulfilled",i.value=t;for(var s=0;s<n.length;s++)(0,n[s])(t)},function(s){for(i.status="rejected",i.reason=s,s=0;s<n.length;s++)(0,n[s])(void 0)}),i}var Kx=Ht.S;Ht.S=function(e,t){if(pS=li(),typeof t=="object"&&t!==null&&typeof t.then=="function"&&RT(e,t),Nl!==null)for(var n=Eo;n!==null;)Yx(n,Nl),n=n.next;if(n=e.types,n!==null){for(var i=Eo;i!==null;)Yx(i,n),i=i.next;if(gr!==0){i=Nl,i===null&&(i=Nl=[]);for(var s=0;s<n.length;s++){var a=n[s];i.indexOf(a)===-1&&i.push(a)}}}Kx!==null&&Kx(e,t)};var ur=ds(null);function fg(){var e=ur.current;return e!==null?e:Ae.pooledCache}function Hu(e,t){t===null?Pe(ur,ur.current):Pe(ur,t.pool)}function Qy(){var e=fg();return e===null?null:{parent:$e._currentValue,pool:e}}var Lo=Error(tt(460)),hg=Error(tt(474)),Pd=Error(tt(542)),cd={then:function(){}};function Jx(e){return e=e.status,e==="fulfilled"||e==="rejected"}function jy(e,t,n){switch(n=e[n],n===void 0?e.push(t):n!==t&&(t.then(as,as),t=n),t.status){case"fulfilled":return t.value;case"rejected":throw e=t.reason,jx(e),e===void 0&&!("reason"in t)?Error(tt(600)):e;default:if(typeof t.status=="string")t.then(as,as);else{if(e=Ae,e!==null&&100<e.shellSuspendCounter)throw Error(tt(482));e=t,e.status="pending",e.then(function(i){if(t.status==="pending"){var s=t;s.status="fulfilled",s.value=i}},function(i){if(t.status==="pending"){var s=t;s.status="rejected",s.reason=i}})}switch(t.status){case"fulfilled":return t.value;case"rejected":throw e=t.reason,jx(e),e}throw dr=t,Lo}}function sr(e){try{var t=e._init;return t(e._payload)}catch(n){throw n!==null&&typeof n=="object"&&typeof n.then=="function"?(dr=n,Lo):n}}var dr=null;function Qx(){if(dr===null)throw Error(tt(459));var e=dr;return dr=null,e}function jx(e){if(e===Lo||e===Pd)throw Error(tt(483))}var uo=null,Ql=0;function Su(e){var t=Ql;return Ql+=1,uo===null&&(uo=[]),jy(uo,e,t)}function la(e,t){t=t.props.ref,e.ref=t!==void 0?t:null}function Mu(e,t){throw t.$$typeof===uw?Error(tt(525)):(e=Object.prototype.toString.call(t),Error(tt(31,e==="[object Object]"?"object with keys {"+Object.keys(t).join(", ")+"}":e)))}function $y(e){function t(u,m){if(e){var _=u.deletions;_===null?(u.deletions=[m],u.flags|=16):_.push(m)}}function n(u,m){if(!e)return null;for(;m!==null;)t(u,m),m=m.sibling;return null}function i(u){for(var m=new Map;u!==null;)u.key===null?m.set(u.index,u):m.set(u.key,u),u=u.sibling;return m}function s(u,m){return u=Ls(u,m),u.index=0,u.sibling=null,u}function a(u,m,_){return u.index=_,e?(_=u.alternate,_!==null?(_=_.index,_<m?(u.flags|=2,m):_):(u.flags|=134217730,m)):(u.flags|=1048576,m)}function r(u){return e&&u.alternate===null&&(u.flags|=134217730),u}function o(u,m,_,y){return m===null||m.tag!==6?(m=yp(_,u.mode,y),m.return=u,m):(m=s(m,_),m.return=u,m)}function l(u,m,_,y){var T=_.type;return T===Kr?(u=f(u,m,_.props.children,y,_.key),la(u,_),u):m!==null&&(m.elementType===T||typeof T=="object"&&T!==null&&T.$$typeof===da&&sr(T)===m.type)?(m=s(m,_.props),la(m,_),m.return=u,m):(m=Bu(_.type,_.key,_.props,null,u.mode,y),la(m,_),m.return=u,m)}function c(u,m,_,y){return m===null||m.tag!==4||m.stateNode.containerInfo!==_.containerInfo||m.stateNode.implementation!==_.implementation?(m=bp(_,u.mode,y),m.return=u,m):(m=s(m,_.children||[]),m.return=u,m)}function f(u,m,_,y,T){return m===null||m.tag!==7?(m=cr(_,u.mode,y,T),m.return=u,m):(m=s(m,_),m.return=u,m)}function p(u,m,_){if(typeof m=="string"&&m!==""||typeof m=="number"||typeof m=="bigint")return m=yp(""+m,u.mode,_),m.return=u,m;if(typeof m=="object"&&m!==null){switch(m.$$typeof){case hu:return _=Bu(m.type,m.key,m.props,null,u.mode,_),la(_,m),_.return=u,_;case Al:return m=bp(m,u.mode,_),m.return=u,m;case da:return m=sr(m),p(u,m,_)}if(Cl(m)||bl(m))return m=cr(m,u.mode,_,null),m.return=u,m;if(typeof m.then=="function")return p(u,Su(m),_);if(m.$$typeof===ss)return p(u,bu(u,m),_);Mu(u,m)}return null}function d(u,m,_,y){var T=m!==null?m.key:null;if(typeof _=="string"&&_!==""||typeof _=="number"||typeof _=="bigint")return T!==null?null:o(u,m,""+_,y);if(typeof _=="object"&&_!==null){switch(_.$$typeof){case hu:return _.key===T?l(u,m,_,y):null;case Al:return _.key===T?c(u,m,_,y):null;case da:return _=sr(_),d(u,m,_,y)}if(Cl(_)||bl(_))return T!==null?null:f(u,m,_,y,null);if(typeof _.then=="function")return d(u,m,Su(_),y);if(_.$$typeof===ss)return d(u,m,bu(u,_),y);Mu(u,_)}return null}function h(u,m,_,y,T){if(typeof y=="string"&&y!==""||typeof y=="number"||typeof y=="bigint")return u=u.get(_)||null,o(m,u,""+y,T);if(typeof y=="object"&&y!==null){switch(y.$$typeof){case hu:return u=u.get(y.key===null?_:y.key)||null,l(m,u,y,T);case Al:return u=u.get(y.key===null?_:y.key)||null,c(m,u,y,T);case da:return y=sr(y),h(u,m,_,y,T)}if(Cl(y)||bl(y))return u=u.get(_)||null,f(m,u,y,T,null);if(typeof y.then=="function")return h(u,m,_,Su(y),T);if(y.$$typeof===ss)return h(u,m,_,bu(m,y),T);Mu(m,y)}return null}function x(u,m,_,y){for(var T=null,A=null,v=m,S=m=0,D=null;v!==null&&S<_.length;S++){v.index>S?(D=v,v=null):D=v.sibling;var C=d(u,v,_[S],y);if(C===null){v===null&&(v=D);break}e&&v&&C.alternate===null&&t(u,v),m=a(C,m,S),A===null?T=C:A.sibling=C,A=C,v=D}if(S===_.length)return n(u,v),$t&&Ns(u,S),T;if(v===null){for(;S<_.length;S++)v=p(u,_[S],y),v!==null&&(m=a(v,m,S),A===null?T=v:A.sibling=v,A=v);return $t&&Ns(u,S),T}for(v=i(v);S<_.length;S++)D=h(v,u,S,_[S],y),D!==null&&(e&&(C=D.alternate,C!==null&&v.delete(C.key===null?S:C.key)),m=a(D,m,S),A===null?T=D:A.sibling=D,A=D);return e&&v.forEach(function(L){return t(u,L)}),$t&&Ns(u,S),T}function b(u,m,_,y){if(_==null)throw Error(tt(151));for(var T=null,A=null,v=m,S=m=0,D=null,C=_.next();v!==null&&!C.done;S++,C=_.next()){v.index>S?(D=v,v=null):D=v.sibling;var L=d(u,v,C.value,y);if(L===null){v===null&&(v=D);break}e&&v&&L.alternate===null&&t(u,v),m=a(L,m,S),A===null?T=L:A.sibling=L,A=L,v=D}if(C.done)return n(u,v),$t&&Ns(u,S),T;if(v===null){for(;!C.done;S++,C=_.next())C=p(u,C.value,y),C!==null&&(m=a(C,m,S),A===null?T=C:A.sibling=C,A=C);return $t&&Ns(u,S),T}for(v=i(v);!C.done;S++,C=_.next())C=h(v,u,S,C.value,y),C!==null&&(e&&(D=C.alternate,D!==null&&v.delete(D.key===null?S:D.key)),m=a(C,m,S),A===null?T=C:A.sibling=C,A=C);return e&&v.forEach(function(F){return t(u,F)}),$t&&Ns(u,S),T}function g(u,m,_,y){if(typeof _=="object"&&_!==null&&_.type===Kr&&_.key===null&&_.props.ref===void 0&&(_=_.props.children),typeof _=="object"&&_!==null){switch(_.$$typeof){case hu:t:{for(var T=_.key;m!==null;){if(m.key===T){if(T=_.type,T===Kr){if(m.tag===7){n(u,m.sibling),y=s(m,_.props.children),la(y,_),y.return=u,u=y;break t}}else if(m.elementType===T||typeof T=="object"&&T!==null&&T.$$typeof===da&&sr(T)===m.type){n(u,m.sibling),y=s(m,_.props),la(y,_),y.return=u,u=y;break t}n(u,m);break}else t(u,m);m=m.sibling}_.type===Kr?(y=cr(_.props.children,u.mode,y,_.key),la(y,_),y.return=u,u=y):(y=Bu(_.type,_.key,_.props,null,u.mode,y),la(y,_),y.return=u,u=y)}return r(u);case Al:t:{for(T=_.key;m!==null;){if(m.key===T)if(m.tag===4&&m.stateNode.containerInfo===_.containerInfo&&m.stateNode.implementation===_.implementation){n(u,m.sibling),y=s(m,_.children||[]),y.return=u,u=y;break t}else{n(u,m);break}else t(u,m);m=m.sibling}y=bp(_,u.mode,y),y.return=u,u=y}return r(u);case da:return _=sr(_),g(u,m,_,y)}if(Cl(_))return x(u,m,_,y);if(bl(_)){if(T=bl(_),typeof T!="function")throw Error(tt(150));return _=T.call(_),b(u,m,_,y)}if(typeof _.then=="function")return g(u,m,Su(_),y);if(_.$$typeof===ss)return g(u,m,bu(u,_),y);Mu(u,_)}return typeof _=="string"&&_!==""||typeof _=="number"||typeof _=="bigint"?(_=""+_,m!==null&&m.tag===6?(n(u,m.sibling),y=s(m,_),y.return=u,u=y):(n(u,m),y=yp(_,u.mode,y),y.return=u,u=y),r(u)):n(u,m)}return function(u,m,_,y){try{Ql=0;var T=g(u,m,_,y);return uo=null,T}catch(v){if(v===Lo||v===Pd)throw v;var A=Qn(29,v,null,u.mode);return A.lanes=y,A.return=u,A}}}var vr=$y(!0),tb=$y(!1),fa=!1;function pg(e){e.updateQueue={baseState:e.memoizedState,firstBaseUpdate:null,lastBaseUpdate:null,shared:{pending:null,lanes:0,hiddenCallbacks:null},callbacks:null}}function lm(e,t){e=e.updateQueue,t.updateQueue===e&&(t.updateQueue={baseState:e.baseState,firstBaseUpdate:e.firstBaseUpdate,lastBaseUpdate:e.lastBaseUpdate,shared:e.shared,callbacks:null})}function Sa(e){return{lane:e,tag:0,payload:null,callback:null,next:null}}function Ma(e,t,n){var i=e.updateQueue;if(i===null)return null;if(i=i.shared,(he&2)!==0){var s=i.pending;return s===null?t.next=t:(t.next=s.next,s.next=t),i.pending=t,t=ad(e),Wy(e,null,n),t}return Ud(e,i,t,n),ad(e)}function Pl(e,t,n){if(t=t.updateQueue,t!==null&&(t=t.shared,(n&4194048)!==0)){var i=t.lanes;i&=e.pendingLanes,n|=i,t.lanes=n,vy(e,n)}}function Mp(e,t){var n=e.updateQueue,i=e.alternate;if(i!==null&&(i=i.updateQueue,n===i)){var s=null,a=null;if(n=n.firstBaseUpdate,n!==null){do{var r={lane:n.lane,tag:n.tag,payload:n.payload,callback:null,next:null};a===null?s=a=r:a=a.next=r,n=n.next}while(n!==null);a===null?s=a=t:a=a.next=t}else s=a=t;n={baseState:i.baseState,firstBaseUpdate:s,lastBaseUpdate:a,shared:i.shared,callbacks:i.callbacks},e.updateQueue=n;return}e=n.lastBaseUpdate,e===null?n.firstBaseUpdate=t:e.next=t,n.lastBaseUpdate=t}var cm=!1;function Fl(){if(cm){var e=co;if(e!==null)throw e}}function Bl(e,t,n,i){cm=!1;var s=e.updateQueue;fa=!1;var a=s.firstBaseUpdate,r=s.lastBaseUpdate,o=s.shared.pending;if(o!==null){s.shared.pending=null;var l=o,c=l.next;l.next=null,r===null?a=c:r.next=c,r=l;var f=e.alternate;f!==null&&(f=f.updateQueue,o=f.lastBaseUpdate,o!==r&&(o===null?f.firstBaseUpdate=c:o.next=c,f.lastBaseUpdate=l))}if(a!==null){var p=s.baseState;r=0,f=c=l=null,o=a;do{var d=o.lane&-536870913,h=d!==o.lane;if(h?(oe&d)===d:(i&d)===d){d!==0&&d===gr&&(cm=!0),f!==null&&(f=f.next={lane:0,tag:o.tag,payload:o.payload,callback:null,next:null});t:{var x=e,b=o;d=t;var g=n;switch(b.tag){case 1:if(x=b.payload,typeof x=="function"){p=x.call(g,p,d);break t}p=x;break t;case 3:x.flags=x.flags&-65537|128;case 0:if(x=b.payload,d=typeof x=="function"?x.call(g,p,d):x,d==null)break t;p=Ce({},p,d);break t;case 2:fa=!0}}d=o.callback,d!==null&&(e.flags|=64,h&&(e.flags|=8192),h=s.callbacks,h===null?s.callbacks=[d]:h.push(d))}else h={lane:d,tag:o.tag,payload:o.payload,callback:o.callback,next:null},f===null?(c=f=h,l=p):f=f.next=h,r|=d;if(o=o.next,o===null){if(o=s.shared.pending,o===null)break;h=o,o=h.next,h.next=null,s.lastBaseUpdate=h,s.shared.pending=null}}while(!0);f===null&&(l=p),s.baseState=l,s.firstBaseUpdate=c,s.lastBaseUpdate=f,a===null&&(s.shared.lanes=0),Ua|=r,e.lanes=r,e.memoizedState=p}}function eb(e,t){if(typeof e!="function")throw Error(tt(191,e));e.call(t)}function nb(e,t){var n=e.callbacks;if(n!==null)for(e.callbacks=null,e=0;e<n.length;e++)eb(n[e],t)}var La=ds(null),ud=ds(0);function $x(e,t){e=zs,Pe(ud,e),Pe(La,t),zs=e|t.baseLanes}function um(){Pe(ud,zs),Pe(La,La.current)}function mg(){zs=ud.current,Mn(La),Mn(ud)}var Tn=ds(null),Ln=null;function Ea(e){var t=e.alternate;Pe(En,En.current&1),Pe(Tn,e),Ln===null&&(t===null||La.current!==null||t.memoizedState!==null)&&(Ln=e)}function dm(e){Pe(En,En.current),Pe(Tn,e),Ln===null&&(Ln=e)}function ib(e){e.tag===22?(Pe(En,En.current),Pe(Tn,e),Ln===null&&(Ln=e)):wa()}function wa(){Pe(En,En.current),Pe(Tn,Tn.current)}function ai(e){Mn(Tn),Ln===e&&(Ln=null),Mn(En)}var En=ds(0);function jl(e,t){Pe(Tn,Tn.current),Pe(En,t)}function gg(e){Mn(En),Mn(Tn),Ln===e&&(Ln=null)}function dd(e){for(var t=e;t!==null;){if(t.tag===13){var n=t.memoizedState;if(n!==null&&(n=n.dehydrated,n===null||Wm(n)||Vg(n)))return t}else if(t.tag===19&&t.memoizedProps.revealOrder!=="independent"){if((t.flags&128)!==0)return t}else if(t.child!==null){t.child.return=t,t=t.child;continue}if(t===e)break;for(;t.sibling===null;){if(t.return===null||t.return===e)return null;t=t.return}t.sibling.return=t.return,t=t.sibling}return null}var Ps=0,Yt=null,Ee=null,je=null,fd=!1,fo=!1,xr=!1,hd=0,$l=0,ho=null,DT=0;function Ze(){throw Error(tt(321))}function vg(e,t){if(t===null)return!1;for(var n=0;n<t.length&&n<e.length;n++)if(!fi(e[n],t[n]))return!1;return!0}function xg(e,t,n,i,s,a){return Ps=a,Yt=t,t.memoizedState=null,t.updateQueue=null,t.lanes=0,Ht.H=e===null||e.memoizedState===null?Ub:Ib,xr=!1,a=n(i,s),xr=!1,fo&&(a=ab(t,n,i,s)),sb(e),a}function sb(e){Ht.H=pd;var t=Ee!==null&&Ee.next!==null;if(Ps=0,je=Ee=Yt=null,fd=!1,$l=0,ho=null,t)throw Error(tt(300));e===null||tn||(e=e.dependencies,e!==null&&ld(e)&&(tn=!0))}function ab(e,t,n,i){Yt=e;var s=0;do{if(fo&&(ho=null),$l=0,fo=!1,25<=s)throw Error(tt(301));if(s+=1,je=Ee=null,e.updateQueue!=null){var a=e.updateQueue;a.lastEffect=null,a.events=null,a.stores=null,a.memoCache!=null&&(a.memoCache.index=0)}Ht.H=zT,a=t(n,i)}while(fo);return a}function LT(){var e=Ht.H,t=e.useState()[0];return t=typeof t.then=="function"?pc(t):t,e=e.useState()[0],(Ee!==null?Ee.memoizedState:null)!==e&&(Yt.flags|=1024),t}function _g(){var e=hd!==0;return hd=0,e}function yg(e,t,n){t.updateQueue=e.updateQueue,t.flags&=-2053,e.lanes&=~n}function bg(e){if(fd){for(e=e.memoizedState;e!==null;){var t=e.queue;t!==null&&(t.pending=null),e=e.next}fd=!1}Ps=0,je=Ee=Yt=null,fo=!1,$l=hd=0,ho=null}function Gn(){var e={memoizedState:null,baseState:null,baseQueue:null,queue:null,next:null};return je===null?Yt.memoizedState=je=e:je=je.next=e,je}function Je(){if(Ee===null){var e=Yt.alternate;e=e!==null?e.memoizedState:null}else e=Ee.next;var t=je===null?Yt.memoizedState:je.next;if(t!==null)je=t,Ee=e;else{if(e===null)throw Yt.alternate===null?Error(tt(467)):Error(tt(310));Ee=e,e={memoizedState:Ee.memoizedState,baseState:Ee.baseState,baseQueue:Ee.baseQueue,queue:Ee.queue,next:null},je===null?Yt.memoizedState=je=e:je=je.next=e}return je}function Fd(){return{lastEffect:null,events:null,stores:null,memoCache:null}}function pc(e){var t=$l;return $l+=1,ho===null&&(ho=[]),e=jy(ho,e,t),t=Yt,(je===null?t.memoizedState:je.next)===null&&(t=t.alternate,Ht.H=t===null||t.memoizedState===null?Ub:Ib),e}function Bd(e){if(e!==null&&typeof e=="object"){if(typeof e.then=="function")return pc(e);if(e.$$typeof===hw)return;if(e.$$typeof===ss)return Sn(e)}throw Error(tt(438,String(e)))}function Sg(e){var t=null,n=Yt.updateQueue;if(n!==null&&(t=n.memoCache),t==null){var i=Yt.alternate;i!==null&&(i=i.updateQueue,i!==null&&(i=i.memoCache,i!=null&&(t={data:i.data.map(function(s){return s.slice()}),index:0})))}if(t==null&&(t={data:[],index:0}),n===null&&(n=Fd(),Yt.updateQueue=n),n.memoCache=t,n=t.data[t.index],n===void 0)for(n=t.data[t.index]=Array(e),i=0;i<e;i++)n[i]=fw;return t.index++,n}function Fs(e,t){return typeof t=="function"?t(e):t}function Gu(e){var t=Je();return Mg(t,Ee,e)}function Mg(e,t,n){var i=e.queue;if(i===null)throw Error(tt(311));i.lastRenderedReducer=n;var s=e.baseQueue,a=i.pending;if(a!==null){if(s!==null){var r=s.next;s.next=a.next,a.next=r}t.baseQueue=s=a,i.pending=null}if(a=e.baseState,s===null)e.memoizedState=a;else{t=s.next;var o=r=null,l=null,c=t,f=!1;do{var p=c.lane&-536870913;if(p!==c.lane?(oe&p)===p:(Ps&p)===p){var d=c.revertLane;if(d===0)l!==null&&(l=l.next={lane:0,revertLane:0,gesture:null,action:c.action,hasEagerState:c.hasEagerState,eagerState:c.eagerState,next:null}),p===gr&&(f=!0);else if((Ps&d)===d){c=c.next,d===gr&&(f=!0);continue}else p={lane:0,revertLane:c.revertLane,gesture:null,action:c.action,hasEagerState:c.hasEagerState,eagerState:c.eagerState,next:null},l===null?(o=l=p,r=a):l=l.next=p,Yt.lanes|=d,Ua|=d;p=c.action,xr&&n(a,p),a=c.hasEagerState?c.eagerState:n(a,p)}else d={lane:p,revertLane:c.revertLane,gesture:c.gesture,action:c.action,hasEagerState:c.hasEagerState,eagerState:c.eagerState,next:null},l===null?(o=l=d,r=a):l=l.next=d,Yt.lanes|=p,Ua|=p;c=c.next}while(c!==null&&c!==t);if(l===null?r=a:l.next=o,!fi(a,e.memoizedState)&&(tn=!0,f&&(n=co,n!==null)))throw n;e.memoizedState=a,e.baseState=r,e.baseQueue=l,i.lastRenderedState=a}return s===null&&(i.lanes=0),[e.memoizedState,i.dispatch]}function Ep(e){var t=Je(),n=t.queue;if(n===null)throw Error(tt(311));n.lastRenderedReducer=e;var i=n.dispatch,s=n.pending,a=t.memoizedState;if(s!==null){n.pending=null;var r=s=s.next;do a=e(a,r.action),r=r.next;while(r!==s);fi(a,t.memoizedState)||(tn=!0),t.memoizedState=a,t.baseQueue===null&&(t.baseState=a),n.lastRenderedState=a}return[a,i]}function rb(e,t,n){var i=Yt,s=Je(),a=$t;if(a){if(n===void 0)throw Error(tt(407));n=n()}else n=t();var r=!fi((Ee||s).memoizedState,n);if(r&&(s.memoizedState=n,tn=!0),s=s.queue,Eg(cb.bind(null,i,s,e),[e]),e=s.getSnapshot!==t||r||je!==null&&(je.memoizedState.tag&1)!==0,yo(e?9:8,{destroy:void 0},lb.bind(null,i,s,n,t),null),e){if(i.flags|=2048,Ae===null)throw Error(tt(349));a||(Ps&127)!==0||ob(i,t,n)}return n}function ob(e,t,n){e.flags|=16384,e={getSnapshot:t,value:n},t=Yt.updateQueue,t===null?(t=Fd(),Yt.updateQueue=t,t.stores=[e]):(n=t.stores,n===null?t.stores=[e]:n.push(e))}function lb(e,t,n,i){t.value=n,t.getSnapshot=i,ub(t)&&db(e)}function cb(e,t,n){return n(function(){ub(t)&&db(e)})}function ub(e){var t=e.getSnapshot;e=e.value;try{var n=t();return!fi(e,n)}catch{return!0}}function db(e){var t=Er(e,2);t!==null&&jn(t,e,2)}function fm(e){var t=Gn();if(typeof e=="function"){var n=e;if(e=n(),xr){pa(!0);try{n()}finally{pa(!1)}}}return t.memoizedState=t.baseState=e,t.queue={pending:null,lanes:0,dispatch:null,lastRenderedReducer:Fs,lastRenderedState:e},t}function fb(e,t,n,i){return e.baseState=n,Mg(e,Ee,typeof i=="function"?i:Fs)}function OT(e,t,n,i,s){if(Hd(e))throw Error(tt(485));if(e=t.action,e!==null){var a={payload:s,action:e,next:null,isTransition:!0,status:"pending",value:null,reason:null,listeners:[],then:function(r){a.listeners.push(r)}};Ht.T!==null?n(!0):a.isTransition=!1,i(a),n=t.pending,n===null?(a.next=t.pending=a,hb(t,a)):(a.next=n.next,t.pending=n.next=a)}}function hb(e,t){var n=t.action,i=t.payload,s=e.state;if(t.isTransition){var a=Ht.T,r={};r.types=a!==null?a.types:null,Ht.T=r;try{var o=n(s,i),l=Ht.S;l!==null&&l(r,o),t_(e,t,o)}catch(c){hm(e,t,c)}finally{a!==null&&r.types!==null&&(a.types=r.types),Ht.T=a}}else try{a=n(s,i),t_(e,t,a)}catch(c){hm(e,t,c)}}function t_(e,t,n){n!==null&&typeof n=="object"&&typeof n.then=="function"?n.then(function(i){e_(e,t,i)},function(i){return hm(e,t,i)}):e_(e,t,n)}function e_(e,t,n){t.status="fulfilled",t.value=n,pb(t),e.state=n,t=e.pending,t!==null&&(n=t.next,n===t?e.pending=null:(n=n.next,t.next=n,hb(e,n)))}function hm(e,t,n){var i=e.pending;if(e.pending=null,i!==null){i=i.next;do t.status="rejected",t.reason=n,pb(t),t=t.next;while(t!==i)}e.action=null}function pb(e){e=e.listeners;for(var t=0;t<e.length;t++)(0,e[t])()}function mb(e,t){return t}function n_(e,t){if($t){var n=Ae.formState;if(n!==null){t:{var i=Yt;if($t){if(Ie){e:{for(var s=Ie,a=Ci;s.nodeType!==8;){if(!a){s=null;break e}if(s=Ri(s.nextSibling),s===null){s=null;break e}}a=s.data,s=a==="F!"||a==="F"?s:null}if(s){Ie=Ri(s.nextSibling),i=s.data==="F!";break t}}Da(i)}i=!1}i&&(t=n[0])}}return n=Gn(),n.memoizedState=n.baseState=t,i={pending:null,lanes:0,dispatch:null,lastRenderedReducer:mb,lastRenderedState:t},n.queue=i,n=Db.bind(null,Yt,i),i.dispatch=n,i=fm(!1),a=Cg.bind(null,Yt,!1,i.queue),i=Gn(),s={state:t,dispatch:null,action:e,pending:null},i.queue=s,n=OT.bind(null,Yt,s,a,n),s.dispatch=n,i.memoizedState=e,[t,n,!1]}function i_(e){var t=Je();return gb(t,Ee,e)}function gb(e,t,n){if(t=Mg(e,t,mb)[0],e=Gu(Fs)[0],typeof t=="object"&&t!==null&&typeof t.then=="function")try{var i=pc(t)}catch(r){throw r===Lo?Pd:r}else i=t;t=Je();var s=t.queue,a=s.dispatch;return n!==t.memoizedState&&(Yt.flags|=2048,yo(9,{destroy:void 0},UT.bind(null,s,n),null)),[i,a,e]}function UT(e,t){e.action=t}function s_(e){var t=Je(),n=Ee;if(n!==null)return gb(t,n,e);Je(),t=t.memoizedState,n=Je();var i=n.queue.dispatch;return n.memoizedState=e,[t,i,!1]}function yo(e,t,n,i){return e={tag:e,create:n,deps:i,inst:t,next:null},t=Yt.updateQueue,t===null&&(t=Fd(),Yt.updateQueue=t),n=t.lastEffect,n===null?t.lastEffect=e.next=e:(i=n.next,n.next=e,e.next=i,t.lastEffect=e),e}function vb(){return Je().memoizedState}function ku(e,t,n,i){var s=Gn();Yt.flags|=e,s.memoizedState=yo(1|t,{destroy:void 0},n,i===void 0?null:i)}function zd(e,t,n,i){var s=Je();i=i===void 0?null:i;var a=s.memoizedState.inst;Ee!==null&&i!==null&&vg(i,Ee.memoizedState.deps)?s.memoizedState=yo(t,a,n,i):(Yt.flags|=e,s.memoizedState=yo(1|t,a,n,i))}function a_(e,t){ku(8390656,8,e,t)}function Eg(e,t){zd(2048,8,e,t)}function IT(e){Yt.flags|=4;var t=Yt.updateQueue;if(t===null)t=Fd(),Yt.updateQueue=t,t.events=[e];else{var n=t.events;n===null?t.events=[e]:n.push(e)}}function xb(e){var t=Je().memoizedState;return IT({ref:t,nextImpl:e}),function(){if((he&2)!==0)throw Error(tt(440));return t.impl.apply(void 0,arguments)}}function _b(e,t){return zd(4,2,e,t)}function yb(e,t){return zd(4,4,e,t)}function bb(e,t){if(typeof t=="function"){e=e();var n=t(e);return function(){typeof n=="function"?n():t(null)}}if(t!=null)return e=e(),t.current=e,function(){t.current=null}}function Sb(e,t,n){n=n!=null?n.concat([e]):null,zd(4,4,bb.bind(null,t,e),n)}function wg(){}function Mb(e,t){var n=Je();t=t===void 0?null:t;var i=n.memoizedState;return t!==null&&vg(t,i[1])?i[0]:(n.memoizedState=[e,t],e)}function Eb(e,t){var n=Je();t=t===void 0?null:t;var i=n.memoizedState;if(t!==null&&vg(t,i[1]))return i[0];if(i=e(),xr){pa(!0);try{e()}finally{pa(!1)}}return n.memoizedState=[i,t],i}function Tg(e,t,n){return n===void 0||(Ps&1073741824)!==0&&(oe&261930)===0?e.memoizedState=t:(e.memoizedState=n,e=gS(),Yt.lanes|=e,Ua|=e,n)}function wb(e,t,n,i){return fi(n,t)?n:La.current!==null?(e=Tg(e,n,i),fi(e,t)||(tn=!0),e):(Ps&106)===0||(Ps&1073741824)!==0&&(oe&261930)===0?(tn=!0,e.memoizedState=n):(e=gS(),Yt.lanes|=e,Ua|=e,t)}function Tb(e,t,n,i,s){var a=pe.p;pe.p=a!==0&&8>a?a:8;var r=Ht.T,o={};o.types=r!==null?r.types:null,Ht.T=o,Cg(e,!1,t,n);try{var l=s(),c=Ht.S;if(c!==null&&c(o,l),l!==null&&typeof l=="object"&&typeof l.then=="function"){var f=NT(l,i);zl(e,t,f,di(e))}else zl(e,t,i,di(e))}catch(p){zl(e,t,{then:function(){},status:"rejected",reason:p},di())}finally{pe.p=a,r!==null&&o.types!==null&&(r.types=o.types),Ht.T=r}}function PT(){}function pm(e,t,n,i){if(e.tag!==5)throw Error(tt(476));var s=Ab(e).queue;Tb(e,s,t,lr,n===null?PT:function(){return Cb(e),n(i)})}function Ab(e){var t=e.memoizedState;if(t!==null)return t;t={memoizedState:lr,baseState:lr,baseQueue:null,queue:{pending:null,lanes:0,dispatch:null,lastRenderedReducer:Fs,lastRenderedState:lr},next:null};var n={};return t.next={memoizedState:n,baseState:n,baseQueue:null,queue:{pending:null,lanes:0,dispatch:null,lastRenderedReducer:Fs,lastRenderedState:n},next:null},e.memoizedState=t,e=e.alternate,e!==null&&(e.memoizedState=t),t}function Cb(e){var t=Ab(e);t.next===null&&(t=e.alternate.memoizedState),zl(e,t.next.queue,{},di())}function Ag(){return Sn(Ao)}function Rb(){return Je().memoizedState}function Nb(){return Je().memoizedState}function FT(e){for(var t=e.return;t!==null;){switch(t.tag){case 24:case 3:var n=di();e=Sa(n);var i=Ma(t,e,n);i!==null&&(jn(i,t,n),Pl(i,t,n)),t={cache:dg()},e.payload=t;return}t=t.return}}function BT(e,t,n){var i=di();n={lane:i,revertLane:0,gesture:null,action:n,hasEagerState:!1,eagerState:null,next:null},Hd(e)?Lb(t,n):(n=lg(e,t,n,i),n!==null&&(jn(n,e,i),Ob(n,t,i)))}function Db(e,t,n){var i=di();zl(e,t,n,i)}function zl(e,t,n,i){var s={lane:i,revertLane:0,gesture:null,action:n,hasEagerState:!1,eagerState:null,next:null};if(Hd(e))Lb(t,s);else{var a=e.alternate;if(e.lanes===0&&(a===null||a.lanes===0)&&(a=t.lastRenderedReducer,a!==null))try{var r=t.lastRenderedState,o=a(r,n);if(s.hasEagerState=!0,s.eagerState=o,fi(o,r))return Ud(e,t,s,0),Ae===null&&Od(),!1}catch{}if(n=lg(e,t,s,i),n!==null)return jn(n,e,i),Ob(n,t,i),!0}return!1}function Cg(e,t,n,i){if(i={lane:2,revertLane:zg(),gesture:null,action:i,hasEagerState:!1,eagerState:null,next:null},Hd(e)){if(t)throw Error(tt(479))}else t=lg(e,n,i,2),t!==null&&jn(t,e,2)}function Hd(e){var t=e.alternate;return e===Yt||t!==null&&t===Yt}function Lb(e,t){fo=fd=!0;var n=e.pending;n===null?t.next=t:(t.next=n.next,n.next=t),e.pending=t}function Ob(e,t,n){if((n&4194048)!==0){var i=t.lanes;i&=e.pendingLanes,n|=i,t.lanes=n,vy(e,n)}}var pd={readContext:Sn,use:Bd,useCallback:Ze,useContext:Ze,useEffect:Ze,useImperativeHandle:Ze,useLayoutEffect:Ze,useInsertionEffect:Ze,useMemo:Ze,useReducer:Ze,useRef:Ze,useState:Ze,useDebugValue:Ze,useDeferredValue:Ze,useTransition:Ze,useSyncExternalStore:Ze,useId:Ze,useHostTransitionStatus:Ze,useFormState:Ze,useActionState:Ze,useOptimistic:Ze,useMemoCache:Ze,useCacheRefresh:Ze,useEffectEvent:Ze},Ub={readContext:Sn,use:Bd,useCallback:function(e,t){return Gn().memoizedState=[e,t===void 0?null:t],e},useContext:Sn,useEffect:a_,useImperativeHandle:function(e,t,n){n=n!=null?n.concat([e]):null,ku(4194308,4,bb.bind(null,t,e),n)},useLayoutEffect:function(e,t){return ku(4194308,4,e,t)},useInsertionEffect:function(e,t){ku(4,2,e,t)},useMemo:function(e,t){var n=Gn();t=t===void 0?null:t;var i=e();if(xr){pa(!0);try{e()}finally{pa(!1)}}return n.memoizedState=[i,t],i},useReducer:function(e,t,n){var i=Gn();if(n!==void 0){var s=n(t);if(xr){pa(!0);try{n(t)}finally{pa(!1)}}}else s=t;return i.memoizedState=i.baseState=s,e={pending:null,lanes:0,dispatch:null,lastRenderedReducer:e,lastRenderedState:s},i.queue=e,e=e.dispatch=BT.bind(null,Yt,e),[i.memoizedState,e]},useRef:function(e){var t=Gn();return e={current:e},t.memoizedState=e},useState:function(e){e=fm(e);var t=e.queue,n=Db.bind(null,Yt,t);return t.dispatch=n,[e.memoizedState,n]},useDebugValue:wg,useDeferredValue:function(e,t){var n=Gn();return Tg(n,e,t)},useTransition:function(){var e=fm(!1);return e=Tb.bind(null,Yt,e.queue,!0,!1),Gn().memoizedState=e,[!1,e]},useSyncExternalStore:function(e,t,n){var i=Yt,s=Gn();if($t){if(n===void 0)throw Error(tt(407));n=n()}else{if(n=t(),Ae===null)throw Error(tt(349));(oe&127)!==0||ob(i,t,n)}s.memoizedState=n;var a={value:n,getSnapshot:t};return s.queue=a,a_(cb.bind(null,i,a,e),[e]),i.flags|=2048,yo(9,{destroy:void 0},lb.bind(null,i,a,n,t),null),n},useId:function(){var e=Gn(),t=Ae.identifierPrefix;if($t){var n=os,i=rs;n=(i&~(1<<32-ui(i)-1)).toString(32)+n,t="_"+t+"R_"+n,n=hd++,0<n&&(t+="H"+n.toString(32)),t+="_"}else n=DT++,t="_"+t+"r_"+n.toString(32)+"_";return e.memoizedState=t},useHostTransitionStatus:Ag,useFormState:n_,useActionState:n_,useOptimistic:function(e){var t=Gn();t.memoizedState=t.baseState=e;var n={pending:null,lanes:0,dispatch:null,lastRenderedReducer:null,lastRenderedState:null};return t.queue=n,t=Cg.bind(null,Yt,!0,n),n.dispatch=t,[e,t]},useMemoCache:Sg,useCacheRefresh:function(){return Gn().memoizedState=FT.bind(null,Yt)},useEffectEvent:function(e){var t=Gn(),n={impl:e};return t.memoizedState=n,function(){if((he&2)!==0)throw Error(tt(440));return n.impl.apply(void 0,arguments)}}},Ib={readContext:Sn,use:Bd,useCallback:Mb,useContext:Sn,useEffect:Eg,useImperativeHandle:Sb,useInsertionEffect:_b,useLayoutEffect:yb,useMemo:Eb,useReducer:Gu,useRef:vb,useState:function(){return Gu(Fs)},useDebugValue:wg,useDeferredValue:function(e,t){var n=Je();return wb(n,Ee.memoizedState,e,t)},useTransition:function(){var e=Gu(Fs)[0],t=Je().memoizedState;return[typeof e=="boolean"?e:pc(e),t]},useSyncExternalStore:rb,useId:Rb,useHostTransitionStatus:Ag,useFormState:i_,useActionState:i_,useOptimistic:function(e,t){var n=Je();return fb(n,Ee,e,t)},useMemoCache:Sg,useCacheRefresh:Nb,useEffectEvent:xb},zT={readContext:Sn,use:Bd,useCallback:Mb,useContext:Sn,useEffect:Eg,useImperativeHandle:Sb,useInsertionEffect:_b,useLayoutEffect:yb,useMemo:Eb,useReducer:Ep,useRef:vb,useState:function(){return Ep(Fs)},useDebugValue:wg,useDeferredValue:function(e,t){var n=Je();return Ee===null?Tg(n,e,t):wb(n,Ee.memoizedState,e,t)},useTransition:function(){var e=Ep(Fs)[0],t=Je().memoizedState;return[typeof e=="boolean"?e:pc(e),t]},useSyncExternalStore:rb,useId:Rb,useHostTransitionStatus:Ag,useFormState:s_,useActionState:s_,useOptimistic:function(e,t){var n=Je();return Ee!==null?fb(n,Ee,e,t):(n.baseState=e,[e,n.queue.dispatch])},useMemoCache:Sg,useCacheRefresh:Nb,useEffectEvent:xb};function wp(e,t,n,i){t=e.memoizedState,n=n(i,t),n=n==null?t:Ce({},t,n),e.memoizedState=n,e.lanes===0&&(e.updateQueue.baseState=n)}var mm={enqueueSetState:function(e,t,n){e=e._reactInternals;var i=di(),s=Sa(i);s.payload=t,n!=null&&(s.callback=n),t=Ma(e,s,i),t!==null&&(jn(t,e,i),Pl(t,e,i))},enqueueReplaceState:function(e,t,n){e=e._reactInternals;var i=di(),s=Sa(i);s.tag=1,s.payload=t,n!=null&&(s.callback=n),t=Ma(e,s,i),t!==null&&(jn(t,e,i),Pl(t,e,i))},enqueueForceUpdate:function(e,t){e=e._reactInternals;var n=di(),i=Sa(n);i.tag=2,t!=null&&(i.callback=t),t=Ma(e,i,n),t!==null&&(jn(t,e,n),Pl(t,e,n))}};function r_(e,t,n,i,s,a,r){return e=e.stateNode,typeof e.shouldComponentUpdate=="function"?e.shouldComponentUpdate(i,a,r):t.prototype&&t.prototype.isPureReactComponent?!Zl(n,i)||!Zl(s,a):!0}function o_(e,t,n,i){e=t.state,typeof t.componentWillReceiveProps=="function"&&t.componentWillReceiveProps(n,i),typeof t.UNSAFE_componentWillReceiveProps=="function"&&t.UNSAFE_componentWillReceiveProps(n,i),t.state!==e&&mm.enqueueReplaceState(t,t.state,null)}function _r(e,t){var n=t;if("ref"in t){n={};for(var i in t)i!=="ref"&&(n[i]=t[i])}if(e=e.defaultProps){n===t&&(n=Ce({},n));for(var s in e)n[s]===void 0&&(n[s]=e[s])}return n}function Pb(e){sd(e)}function Fb(e){console.error(e)}function Bb(e){sd(e)}function md(e,t){try{var n=e.onUncaughtError;n(t.value,{componentStack:t.stack})}catch(i){setTimeout(function(){throw i})}}function l_(e,t,n){try{var i=e.onCaughtError;i(n.value,{componentStack:n.stack,errorBoundary:t.tag===1?t.stateNode:null})}catch(s){setTimeout(function(){throw s})}}function gm(e,t,n){return n=Sa(n),n.tag=3,n.payload={element:null},n.callback=function(){md(e,t)},n}function zb(e){return e=Sa(e),e.tag=3,e}function Hb(e,t,n,i){var s=n.type.getDerivedStateFromError;if(typeof s=="function"){var a=i.value;e.payload=function(){return s(a)},e.callback=function(){l_(t,n,i)}}var r=n.stateNode;r!==null&&typeof r.componentDidCatch=="function"&&(e.callback=function(){l_(t,n,i),typeof s!="function"&&(Ta===null?Ta=new Set([this]):Ta.add(this));var o=i.stack;this.componentDidCatch(i.value,{componentStack:o!==null?o:""})})}function HT(e,t,n,i,s){if(n.flags|=32768,i!==null&&typeof i=="object"&&typeof i.then=="function"){if(t=n.alternate,t!==null&&pr(t,n,s,!0),n=Tn.current,n!==null){switch(n.tag){case 31:case 13:case 19:return Ln===null?Md():n.alternate===null&&Ke===0&&(Ke=3),n.flags&=-257,n.flags|=65536,n.lanes=s,i===cd?n.flags|=16384:(t=n.updateQueue,t===null?n.updateQueue=new Set([i]):t.add(i),Lp(e,i,s)),!1;case 22:return n.flags|=65536,i===cd?n.flags|=16384:(t=n.updateQueue,t===null?(t={transitions:null,markerInstances:null,retryQueue:new Set([i])},n.updateQueue=t):(n=t.retryQueue,n===null?t.retryQueue=new Set([i]):n.add(i)),Lp(e,i,s)),!1}throw Error(tt(435,n.tag))}return Lp(e,i,s),Md(),!1}if($t)return t=Tn.current,t!==null?((t.flags&65536)===0&&(t.flags|=256),t.flags|=65536,t.lanes=s,i!==sm&&(e=Error(tt(422),{cause:i}),Jl(Ai(e,n)))):(i!==sm&&(t=Error(tt(423),{cause:i}),Jl(Ai(t,n))),e=e.current.alternate,e.flags|=65536,s&=-s,e.lanes|=s,i=Ai(i,n),s=gm(e.stateNode,i,s),Mp(e,s),Ke!==4&&(Ke=2)),!1;var a=Error(tt(520),{cause:i});if(a=Ai(a,n),Vl===null?Vl=[a]:Vl.push(a),Ke!==4&&(Ke=2),t===null)return!0;i=Ai(i,n),n=t;do{switch(n.tag){case 3:return n.flags|=65536,e=s&-s,n.lanes|=e,e=gm(n.stateNode,i,e),Mp(n,e),!1;case 1:if(t=n.type,a=n.stateNode,(n.flags&128)===0&&(typeof t.getDerivedStateFromError=="function"||a!==null&&typeof a.componentDidCatch=="function"&&(Ta===null||!Ta.has(a))))return n.flags|=65536,s&=-s,n.lanes|=s,s=zb(s),Hb(s,e,n,i),Mp(n,s),!1;break;case 22:if(n.memoizedState!==null)return n.flags|=65536,!1}n=n.return}while(n!==null);return!1}var Rg=Error(tt(461)),tn=!1;function nn(e,t,n,i){t.child=e===null?tb(t,null,n,i):vr(t,e.child,n,i)}function c_(e,t,n,i,s){n=n.render;var a=t.ref;if("ref"in i){var r={};for(var o in i)o!=="ref"&&(r[o]=i[o])}else r=i;return mr(t),i=xg(e,t,n,r,a,s),o=_g(),e!==null&&!tn?(yg(e,t,s),Bs(e,t,s)):($t&&o&&Id(t),t.flags|=1,nn(e,t,i,s),t.child)}function u_(e,t,n,i,s){if(e===null){var a=n.type;return typeof a=="function"&&!cg(a)&&a.defaultProps===void 0&&n.compare===null?(t.tag=15,t.type=a,Gb(e,t,a,i,s)):(e=Bu(n.type,null,i,t,t.mode,s),e.ref=t.ref,e.return=t,t.child=e)}if(a=e.child,!Dg(e,s)){var r=a.memoizedProps;if(n=n.compare,n=n!==null?n:Zl,n(r,i)&&e.ref===t.ref)return Bs(e,t,s)}return t.flags|=1,e=Ls(a,i),e.ref=t.ref,e.return=t,t.child=e}function Gb(e,t,n,i,s){if(e!==null){var a=e.memoizedProps;if(Zl(a,i)&&e.ref===t.ref)if(tn=!1,t.pendingProps=i=a,Dg(e,s))(e.flags&131072)!==0&&(tn=!0);else return t.lanes=e.lanes,Bs(e,t,s)}return vm(e,t,n,i,s)}function kb(e,t,n,i){var s=i.children,a=e!==null?e.memoizedState:null;if(e===null&&t.stateNode===null&&(t.stateNode={_visibility:1,_pendingMarkers:null,_retryCache:null,_transitions:null}),i.mode==="hidden"){if((t.flags&128)!==0){if(a=a!==null?a.baseLanes|n:n,e!==null){for(i=t.child=e.child,s=0;i!==null;)s=s|i.lanes|i.childLanes,i=i.sibling;i=s&~a}else i=0,t.child=null;return d_(e,t,a,n,i)}if((n&536870912)!==0)t.memoizedState={baseLanes:0,cachePool:null},e!==null&&Hu(t,a!==null?a.cachePool:null),a!==null?$x(t,a):um(),ib(t);else return i=t.lanes=536870912,d_(e,t,a!==null?a.baseLanes|n:n,n,i)}else a!==null?(Hu(t,a.cachePool),$x(t,a),wa(),t.memoizedState=null):(e!==null&&Hu(t,null),um(),wa());return nn(e,t,s,n),t.child}function Hl(e,t){return e!==null&&e.tag===22||t.stateNode!==null||(t.stateNode={_visibility:1,_pendingMarkers:null,_retryCache:null,_transitions:null}),t.sibling}function d_(e,t,n,i,s){var a=fg();return a=a===null?null:{parent:$e._currentValue,pool:a},t.memoizedState={baseLanes:n,cachePool:a},e!==null&&Hu(t,null),um(),ib(t),e!==null&&pr(e,t,i,!0),t.childLanes=s,null}function Vu(e,t){return t=Gd({mode:t.mode,children:t.children},e.mode),t.ref=e.ref,e.child=t,t.return=e,t}function f_(e,t,n){return vr(t,e.child,null,n),e=Vu(t,t.pendingProps),e.flags|=2,ai(t),t.memoizedState=null,e}function GT(e,t,n){var i=t.pendingProps,s=(t.flags&128)!==0;if(t.flags&=-129,e===null){if($t){if(i.mode==="hidden")return e=Vu(t,i),t.lanes=536870912,e.memoizedState={baseLanes:0,cachePool:null},Hl(null,e);if(dm(t),(e=Ie)?(e=kS(e,Ci),e=e!==null&&e.data==="&"?e:null,e!==null&&(t.memoizedState={dehydrated:e,treeContext:Na!==null?{id:rs,overflow:os}:null,retryLane:536870912,hydrationErrors:null},n=Yy(e),n.return=t,t.child=n,mn=t,Ie=null)):e=null,e===null)throw Da(t);return t.lanes=536870912,null}return Vu(t,i)}var a=e.memoizedState;if(a!==null){var r=a.dehydrated;if(dm(t),s)if(t.flags&256)t.flags&=-257,t=f_(e,t,n);else if(t.memoizedState!==null)t.child=e.child,t.flags|=128,t=null;else throw Error(tt(558));else if(tn||pr(e,t,n,!1),s=(n&e.childLanes)!==0,tn||s){if(La.current===null){if(i=Ae,i!==null&&(r=xy(i,n),r!==0&&r!==a.retryLane))throw a.retryLane=r,Er(e,r),jn(i,e,r),Rg;Md()}t=f_(e,t,n)}else e=a.treeContext,Ie=Ri(r.nextSibling),mn=t,$t=!0,ba=null,Ci=!1,e!==null&&Ky(t,e),t=Vu(t,i),t.flags|=134221824;return t}return e=Ls(e.child,{mode:i.mode,children:i.children}),e.ref=t.ref,t.child=e,e.return=t,e}function Wr(e,t){var n=t.ref;if(n===null)e!==null&&e.ref!==null&&(t.flags|=4194816);else{if(typeof n!="function"&&typeof n!="object")throw Error(tt(284));(e===null||e.ref!==n)&&(t.flags|=4194816)}}function vm(e,t,n,i,s){return mr(t),n=xg(e,t,n,i,void 0,s),i=_g(),e!==null&&!tn?(yg(e,t,s),Bs(e,t,s)):($t&&i&&Id(t),t.flags|=1,nn(e,t,n,s),t.child)}function h_(e,t,n,i,s,a){return mr(t),t.updateQueue=null,n=ab(t,i,n,s),sb(e),i=_g(),e!==null&&!tn?(yg(e,t,a),Bs(e,t,a)):($t&&i&&Id(t),t.flags|=1,nn(e,t,n,a),t.child)}function p_(e,t,n,i,s){if(mr(t),t.stateNode===null){var a=no,r=n.contextType;typeof r=="object"&&r!==null&&(a=Sn(r)),a=new n(i,a),t.memoizedState=a.state!==null&&a.state!==void 0?a.state:null,a.updater=mm,t.stateNode=a,a._reactInternals=t,a=t.stateNode,a.props=i,a.state=t.memoizedState,a.refs={},pg(t),r=n.contextType,a.context=typeof r=="object"&&r!==null?Sn(r):no,a.state=t.memoizedState,r=n.getDerivedStateFromProps,typeof r=="function"&&(wp(t,n,r,i),a.state=t.memoizedState),typeof n.getDerivedStateFromProps=="function"||typeof a.getSnapshotBeforeUpdate=="function"||typeof a.UNSAFE_componentWillMount!="function"&&typeof a.componentWillMount!="function"||(r=a.state,typeof a.componentWillMount=="function"&&a.componentWillMount(),typeof a.UNSAFE_componentWillMount=="function"&&a.UNSAFE_componentWillMount(),r!==a.state&&mm.enqueueReplaceState(a,a.state,null),Bl(t,i,a,s),Fl(),a.state=t.memoizedState),typeof a.componentDidMount=="function"&&(t.flags|=4194308),i=!0}else if(e===null){a=t.stateNode;var o=t.memoizedProps,l=_r(n,o);a.props=l;var c=a.context,f=n.contextType;r=no,typeof f=="object"&&f!==null&&(r=Sn(f));var p=n.getDerivedStateFromProps;f=typeof p=="function"||typeof a.getSnapshotBeforeUpdate=="function",o=t.pendingProps!==o,f||typeof a.UNSAFE_componentWillReceiveProps!="function"&&typeof a.componentWillReceiveProps!="function"||(o||c!==r)&&o_(t,a,i,r),fa=!1;var d=t.memoizedState;a.state=d,Bl(t,i,a,s),Fl(),c=t.memoizedState,o||d!==c||fa?(typeof p=="function"&&(wp(t,n,p,i),c=t.memoizedState),(l=fa||r_(t,n,l,i,d,c,r))?(f||typeof a.UNSAFE_componentWillMount!="function"&&typeof a.componentWillMount!="function"||(typeof a.componentWillMount=="function"&&a.componentWillMount(),typeof a.UNSAFE_componentWillMount=="function"&&a.UNSAFE_componentWillMount()),typeof a.componentDidMount=="function"&&(t.flags|=4194308)):(typeof a.componentDidMount=="function"&&(t.flags|=4194308),t.memoizedProps=i,t.memoizedState=c),a.props=i,a.state=c,a.context=r,i=l):(typeof a.componentDidMount=="function"&&(t.flags|=4194308),i=!1)}else{a=t.stateNode,lm(e,t),r=t.memoizedProps,f=_r(n,r),a.props=f,p=t.pendingProps,d=a.context,c=n.contextType,l=no,typeof c=="object"&&c!==null&&(l=Sn(c)),o=n.getDerivedStateFromProps,(c=typeof o=="function"||typeof a.getSnapshotBeforeUpdate=="function")||typeof a.UNSAFE_componentWillReceiveProps!="function"&&typeof a.componentWillReceiveProps!="function"||(r!==p||d!==l)&&o_(t,a,i,l),fa=!1,d=t.memoizedState,a.state=d,Bl(t,i,a,s),Fl();var h=t.memoizedState;r!==p||d!==h||fa||e!==null&&e.dependencies!==null&&ld(e.dependencies)?(typeof o=="function"&&(wp(t,n,o,i),h=t.memoizedState),(f=fa||r_(t,n,f,i,d,h,l)||e!==null&&e.dependencies!==null&&ld(e.dependencies))?(c||typeof a.UNSAFE_componentWillUpdate!="function"&&typeof a.componentWillUpdate!="function"||(typeof a.componentWillUpdate=="function"&&a.componentWillUpdate(i,h,l),typeof a.UNSAFE_componentWillUpdate=="function"&&a.UNSAFE_componentWillUpdate(i,h,l)),typeof a.componentDidUpdate=="function"&&(t.flags|=4),typeof a.getSnapshotBeforeUpdate=="function"&&(t.flags|=1024)):(typeof a.componentDidUpdate!="function"||r===e.memoizedProps&&d===e.memoizedState||(t.flags|=4),typeof a.getSnapshotBeforeUpdate!="function"||r===e.memoizedProps&&d===e.memoizedState||(t.flags|=1024),t.memoizedProps=i,t.memoizedState=h),a.props=i,a.state=h,a.context=l,i=f):(typeof a.componentDidUpdate!="function"||r===e.memoizedProps&&d===e.memoizedState||(t.flags|=4),typeof a.getSnapshotBeforeUpdate!="function"||r===e.memoizedProps&&d===e.memoizedState||(t.flags|=1024),i=!1)}return a=i,Wr(e,t),i=(t.flags&128)!==0,a||i?(a=t.stateNode,n=i&&typeof n.getDerivedStateFromError!="function"?null:a.render(),t.flags|=1,e!==null&&i?(t.child=vr(t,e.child,null,s),t.child=vr(t,null,n,s)):nn(e,t,n,s),t.memoizedState=a.state,e=t.child):e=Bs(e,t,s),e}function m_(e,t,n,i){return hr(),t.flags|=256,nn(e,t,n,i),t.child}var xm={dehydrated:null,treeContext:null,retryLane:0,hydrationErrors:null};function _m(e){return{baseLanes:e,cachePool:Qy()}}function ym(e,t,n){return e=e!==null?e.childLanes&~n:0,t&&(e|=oi),e}function Vb(e,t,n){var i=t.pendingProps,s=!1,a=(t.flags&128)!==0,r;if((r=a)||(r=e!==null&&e.memoizedState===null?!1:(En.current&2)!==0),r&&(s=!0,t.flags&=-129),r=(t.flags&32)!==0,t.flags&=-33,e===null){if($t){if(s?Ea(t):wa(),(e=Ie)?(e=kS(e,Ci),e=e!==null&&e.data!=="&"?e:null,e!==null&&(t.memoizedState={dehydrated:e,treeContext:Na!==null?{id:rs,overflow:os}:null,retryLane:536870912,hydrationErrors:null},n=Yy(e),n.return=t,t.child=n,mn=t,Ie=null)):e=null,e===null)throw Da(t);return Vg(e)?t.lanes=32:t.lanes=536870912,null}return a=i.children,i=i.fallback,s?(wa(),s=t.mode,a=Gd({mode:"hidden",children:a},s),i=cr(i,s,n,null),a.return=t,i.return=t,a.sibling=i,t.child=a,i=t.child,i.memoizedState=_m(n),i.childLanes=ym(e,r,n),t.memoizedState=xm,Hl(null,i)):(Ea(t),Ng(t,a))}var o=e.memoizedState;if(o!==null){var l=o.dehydrated;if(l!==null)return kT(e,t,a,r,i,l,o,n)}return s?(wa(),s=i.fallback,a=t.mode,o=e.child,l=o.sibling,i=Ls(o,{mode:"hidden",children:i.children}),i.subtreeFlags=o.subtreeFlags&1206910976,l!==null?s=Ls(l,s):(s=cr(s,a,n,null),s.flags|=2),s.return=t,i.return=t,i.sibling=s,t.child=i,Hl(null,i),i=t.child,s=e.child.memoizedState,s===null?s=_m(n):(a=s.cachePool,a!==null?(o=$e._currentValue,a=a.parent!==o?{parent:o,pool:o}:a):a=Qy(),s={baseLanes:s.baseLanes|n,cachePool:a}),i.memoizedState=s,i.childLanes=ym(e,r,n),t.memoizedState=xm,Hl(e.child,i)):(Ea(t),n=e.child,e=n.sibling,n=Ls(n,{mode:"visible",children:i.children}),n.return=t,n.sibling=null,e!==null&&(r=t.deletions,r===null?(t.deletions=[e],t.flags|=16):r.push(e)),t.child=n,t.memoizedState=null,n)}function Ng(e,t){return t=Gd({mode:"visible",children:t},e.mode),t.return=e,e.child=t}function Gd(e,t){return e=Qn(22,e,null,t),e.lanes=0,e}function Eu(e,t,n){return vr(t,e.child,null,n),e=Ng(t,t.pendingProps.children),e.flags|=2,t.memoizedState=null,e}function kT(e,t,n,i,s,a,r,o){if(n)return t.flags&256?(Ea(t),t.flags&=-257,Eu(e,t,o)):t.memoizedState!==null?(wa(),t.child=e.child,t.flags|=128,null):(wa(),a=s.fallback,r=t.mode,s=Gd({mode:"visible",children:s.children},r),a=cr(a,r,o,null),a.flags|=2,s.return=t,a.return=t,s.sibling=a,t.child=s,vr(t,e.child,null,o),s=t.child,s.memoizedState=_m(o),s.childLanes=ym(e,i,o),t.memoizedState=xm,Hl(null,s));if(Ea(t),Vg(a)){if(i=a.nextSibling&&a.nextSibling.dataset,i)var l=i.dgst;return i=l,i!==""&&(s=Error(tt(419)),s.stack="",s.digest=i,Jl({value:s,source:null,stack:null})),Eu(e,t,o)}if(tn||pr(e,t,o,!1),i=(o&e.childLanes)!==0,tn||i){if(La.current!==null)return Eu(e,t,o);if(i=Ae,i!==null&&(s=xy(i,o),s!==0&&s!==r.retryLane))throw r.retryLane=s,Er(e,s),jn(i,e,s),Rg;return Wm(a)||Md(),Eu(e,t,o)}return Wm(a)?(t.flags|=192,t.child=e.child,null):(e=r.treeContext,Ie=Ri(a.nextSibling),mn=t,$t=!0,ba=null,Ci=!1,e!==null&&Ky(t,e),t=Ng(t,s.children),t.flags|=134221824,t)}function g_(e,t,n){e.lanes|=t;var i=e.alternate;i!==null&&(i.lanes|=t),zu(e.return,t,n)}function v_(e){for(var t=null;e!==null;){var n=e.alternate;n!==null&&dd(n)===null&&(t=e),e=e.sibling}return t}function wu(e,t,n,i,s,a){var r=e.memoizedState;r===null?e.memoizedState={isBackwards:t,rendering:null,renderingStartTime:0,last:i,tail:n,tailMode:s,treeForkCount:a}:(r.isBackwards=t,r.rendering=null,r.renderingStartTime=0,r.last=i,r.tail=n,r.tailMode=s,r.treeForkCount=a)}function Tp(e){var t=e.child;for(e.child=null;t!==null;){var n=t.sibling;t.sibling=e.child,e.child=t,t=n}}function bm(e,t,n){var i=t.pendingProps,s=i.revealOrder,a=i.tail;i=i.children;var r=En.current;if(t.flags&128)return jl(t,r),null;var o=(r&2)!==0;if(o?(r=r&1|2,t.flags|=128):r&=1,jl(t,r),s==="backwards"&&e!==null?(Tp(e),nn(e,t,i,n),Tp(e)):nn(e,t,i,n),i=$t?Kl:0,!o&&e!==null&&(e.flags&128)!==0)t:for(e=t.child;e!==null;){if(e.tag===13)e.memoizedState!==null&&g_(e,n,t);else if(e.tag===19)g_(e,n,t);else if(e.child!==null){e.child.return=e,e=e.child;continue}if(e===t)break t;for(;e.sibling===null;){if(e.return===null||e.return===t)break t;e=e.return}e.sibling.return=e.return,e=e.sibling}switch(s){case"backwards":n=v_(t.child),n===null?(s=t.child,t.child=null):(s=n.sibling,n.sibling=null,Tp(t)),wu(t,!0,s,null,a,i);break;case"unstable_legacy-backwards":for(n=null,s=t.child,t.child=null;s!==null;){if(e=s.alternate,e!==null&&dd(e)===null){t.child=s;break}e=s.sibling,s.sibling=n,n=s,s=e}wu(t,!0,n,null,a,i);break;case"together":wu(t,!1,null,null,void 0,i);break;case"independent":t.memoizedState=null;break;default:n=v_(t.child),n===null?(s=t.child,t.child=null):(s=n.sibling,n.sibling=null),wu(t,!1,s,n,a,i)}return t.child}function x_(e,t,n){var i=t.pendingProps;return ga(t,t.type,i.value),nn(e,t,i.children,n),t.child}function Bs(e,t,n){if(e!==null&&(t.dependencies=e.dependencies),Ua|=t.lanes,(n&t.childLanes)===0)if(e!==null){if(pr(e,t,n,!1),(n&t.childLanes)===0)return null}else return null;if(e!==null&&t.child!==e.child)throw Error(tt(153));if(t.child!==null){for(e=t.child,n=Ls(e,e.pendingProps),t.child=n,n.return=t;e.sibling!==null;)e=e.sibling,n=n.sibling=Ls(e,e.pendingProps),n.return=t;n.sibling=null}return t.child}function Dg(e,t){return(e.lanes&t)!==0?!0:(e=e.dependencies,!!(e!==null&&ld(e)))}function VT(e,t,n){switch(t.tag){case 3:td(t,t.stateNode.containerInfo),ga(t,$e,e.memoizedState.cache),hr();break;case 27:case 5:Zp(t);break;case 4:td(t,t.stateNode.containerInfo);break;case 10:ga(t,t.type,t.memoizedProps.value);break;case 31:if(t.memoizedState!==null)return t.flags|=128,dm(t),null;break;case 13:var i=t.memoizedState;if(i!==null){if(i.dehydrated!==null)return Ea(t),t.flags|=128,null;i=pr(e,t,n,!1);var s=t.child.childLanes;return i||(n&s)!==0?Vb(e,t,n):(Ea(t),e=Bs(e,t,n),e!==null?e.sibling:null)}Ea(t);break;case 19:if(t.flags&128)return bm(e,t,n);if(s=(e.flags&128)!==0,i=(n&t.childLanes)!==0,i||(pr(e,t,n,!1),i=(n&t.childLanes)!==0),s){if(i)return bm(e,t,n);t.flags|=128}if(s=t.memoizedState,s!==null&&(s.rendering=null,s.tail=null,s.lastEffect=null),jl(t,En.current),i)break;return null;case 22:return t.lanes=0,kb(e,t,n,t.pendingProps);case 24:ga(t,$e,e.memoizedState.cache)}return Bs(e,t,n)}function Xb(e,t,n){if(e!==null)if(e.memoizedProps!==t.pendingProps)tn=!0;else{if(!Dg(e,n)&&(t.flags&128)===0)return tn=!1,VT(e,t,n);tn=(e.flags&131072)!==0}else tn=!1,$t&&(t.flags&1048576)!==0&&Zy(t,Kl,t.index);switch(t.lanes=0,t.tag){case 16:t:{var i=t.pendingProps;if(e=sr(t.elementType),t.type=e,typeof e=="function")cg(e)?(i=_r(e,i),t.tag=1,t=p_(null,t,e,i,n)):(t.tag=0,t=vm(null,t,e,i,n));else{if(e!=null){var s=e.$$typeof;if(s===Jm){t.tag=11,t=c_(null,t,e,i,n);break t}else if(s===Qm){t.tag=14,t=u_(null,t,e,i,n);break t}else if(s===ss){t.tag=10,t.type=e,t=x_(null,t,n);break t}}throw t=qp(e)||e,Error(tt(306,t,""))}}return t;case 0:return vm(e,t,t.type,t.pendingProps,n);case 1:return i=t.type,s=_r(i,t.pendingProps),p_(e,t,i,s,n);case 3:t:{if(td(t,t.stateNode.containerInfo),e===null)throw Error(tt(387));i=t.pendingProps;var a=t.memoizedState;s=a.element,lm(e,t),Bl(t,i,null,n);var r=t.memoizedState;if(i=r.cache,ga(t,$e,i),i!==a.cache&&rm(t,[$e],n,!0),Fl(),i=r.element,a.isDehydrated)if(a={element:i,isDehydrated:!1,cache:r.cache},t.updateQueue.baseState=a,t.memoizedState=a,t.flags&256){t=m_(e,t,i,n);break t}else if(i!==s){s=Ai(Error(tt(424)),t),Jl(s),t=m_(e,t,i,n);break t}else for(e=t.stateNode.containerInfo,e.nodeType===9?e=e.body:e=e.nodeName==="HTML"?e.ownerDocument.body:e,Ie=Ri(e.firstChild),mn=t,$t=!0,ba=null,Ci=!0,n=tb(t,null,i,n),t.child=n;n;)n.flags=n.flags&-3|134221824,n=n.sibling;else{if(hr(),i===s){t=Bs(e,t,n);break t}nn(e,t,i,n)}t=t.child}return t;case 26:return Wr(e,t),e===null?(n=W_(t.type,null,t.pendingProps,null))?t.memoizedState=n:$t||(t.stateNode=OS(t.type,t.pendingProps,ya.current,t)):t.memoizedState=W_(t.type,e.memoizedProps,t.pendingProps,e.memoizedState),null;case 27:return Zp(t),e===null&&$t&&(i=t.stateNode=VS(t.type,t.pendingProps,ya.current),mn=t,Ci=!0,s=Ie,Pa(t.type)?(qm=s,Ie=Ri(i.firstChild)):Ie=s),nn(e,t,t.pendingProps.children,n),Wr(e,t),e===null&&(t.flags|=4194304),t.child;case 5:return e===null&&$t&&((s=i=Ie)&&(i=IA(i,t.type,t.pendingProps,Ci),i!==null?(t.stateNode=i,mn=t,Ie=Ri(i.firstChild),Ci=!1,s=!0):s=!1),s||Da(t)),Zp(t),s=t.type,a=t.pendingProps,r=e!==null?e.memoizedProps:null,i=a.children,km(s,a)?i=null:r!==null&&km(s,r)&&(t.flags|=32),t.memoizedState!==null&&(s=xg(e,t,LT,null,null,n),Ao._currentValue=s),Wr(e,t),nn(e,t,i,n),t.child;case 6:return e===null&&$t&&((e=n=Ie)&&(n=PA(n,t.pendingProps,Ci),n!==null?(t.stateNode=n,mn=t,Ie=null,e=!0):e=!1),e||Da(t)),null;case 13:return Vb(e,t,n);case 4:return td(t,t.stateNode.containerInfo),i=t.pendingProps,e===null?t.child=vr(t,null,i,n):nn(e,t,i,n),t.child;case 11:return c_(e,t,t.type,t.pendingProps,n);case 7:return i=t.pendingProps,Wr(e,t),nn(e,t,i,n),t.child;case 8:return nn(e,t,t.pendingProps.children,n),t.child;case 12:return nn(e,t,t.pendingProps.children,n),t.child;case 10:return x_(e,t,n);case 9:return s=t.type._context,i=t.pendingProps.children,mr(t),s=Sn(s),i=i(s),t.flags|=1,nn(e,t,i,n),t.child;case 14:return u_(e,t,t.type,t.pendingProps,n);case 15:return Gb(e,t,t.type,t.pendingProps,n);case 19:return bm(e,t,n);case 31:return GT(e,t,n);case 22:return kb(e,t,n,t.pendingProps);case 24:return mr(t),i=Sn($e),e===null?(s=fg(),s===null&&(s=Ae,a=dg(),s.pooledCache=a,a.refCount++,a!==null&&(s.pooledCacheLanes|=n),s=a),t.memoizedState={parent:i,cache:s},pg(t),ga(t,$e,s)):((e.lanes&n)!==0&&(lm(e,t),Bl(t,null,null,n),Fl()),s=e.memoizedState,a=t.memoizedState,s.parent!==i?(s={parent:i,cache:i},t.memoizedState=s,t.lanes===0&&(t.memoizedState=t.updateQueue.baseState=s),ga(t,$e,i)):(i=a.cache,ga(t,$e,i),i!==s.cache&&rm(t,[$e],n,!0))),nn(e,t,t.pendingProps.children,n),t.child;case 30:return t.stateNode===null&&(t.stateNode={autoName:null,paired:null,clones:null,ref:null}),i=t.pendingProps,i.name!=null&&i.name!=="auto"?t.flags|=e===null?18882560:18874368:$t&&Id(t),e!==null&&e.memoizedProps.name!==i.name?t.flags|=4194816:Wr(e,t),nn(e,t,i.children,n),t.child;case 29:throw t.pendingProps}throw Error(tt(156,t.tag))}function Rs(e){e.flags|=4}function Ap(e,t,n,i,s){var a;if((a=(e.mode&32)!==0)&&(a=n===null?Z_(t,i):Z_(t,i)&&(i.src!==n.src||i.srcSet!==n.srcSet)),a){if(e.flags|=16777216,(s&335544128)===s)if(e.stateNode.complete)e.flags|=8192;else if(_S())e.flags|=8192;else throw dr=cd,hg}else e.flags&=-16777217}function __(e,t){if(t.type!=="stylesheet"||(t.state.loading&4)!==0)e.flags&=-16777217;else if(e.flags|=16777216,!YS(t))if(_S())e.flags|=8192;else throw dr=cd,hg}function Tu(e,t){t!==null&&(e.flags|=4),e.flags&16384&&(t=e.tag!==22?my():536870912,e.lanes|=t,bo|=t)}function Ml(e,t){if(!$t)switch(e.tailMode){case"visible":break;case"collapsed":for(var n=e.tail,i=null;n!==null;)n.alternate!==null&&(i=n),n=n.sibling;i===null?t||e.tail===null?e.tail=null:e.tail.sibling=null:i.sibling=null;break;default:for(t=e.tail,n=null;t!==null;)t.alternate!==null&&(n=t),t=t.sibling;n===null?e.tail=null:n.sibling=null}}function Ue(e){var t=e.alternate!==null&&e.alternate.child===e.child,n=0,i=0;if(t)for(var s=e.child;s!==null;)n|=s.lanes|s.childLanes,i|=s.subtreeFlags&1206910976,i|=s.flags&1206910976,s.return=e,s=s.sibling;else for(s=e.child;s!==null;)n|=s.lanes|s.childLanes,i|=s.subtreeFlags,i|=s.flags,s.return=e,s=s.sibling;return e.subtreeFlags|=i,e.childLanes=n,t}function XT(e,t,n){var i=t.pendingProps;switch(ug(t),t.tag){case 16:case 15:case 0:case 11:case 7:case 8:case 12:case 9:case 14:return Ue(t),null;case 1:return Ue(t),null;case 3:return n=t.stateNode,i=null,e!==null&&(i=e.memoizedState.cache),t.memoizedState.cache!==i&&(t.flags|=2048),Os($e),vo(),n.pendingContext&&(n.context=n.pendingContext,n.pendingContext=null),(e===null||e.child===null)&&(Vr(t)?Rs(t):e===null||e.memoizedState.isDehydrated&&(t.flags&256)===0||(t.flags|=1024,Sp())),Ue(t),null;case 26:var s=t.type,a=t.memoizedState;return e===null?(Rs(t),a!==null?(Ue(t),__(t,a)):(Ue(t),Ap(t,s,null,i,n))):a?a!==e.memoizedState?(Rs(t),Ue(t),__(t,a)):(Ue(t),t.flags&=-16777217):(e=e.memoizedProps,e!==i&&Rs(t),Ue(t),Ap(t,s,e,i,n)),null;case 27:if(ed(t),n=ya.current,s=t.type,e!==null&&t.stateNode!=null)e.memoizedProps!==i&&Rs(t);else{if(!i){if(t.stateNode===null)throw Error(tt(166));return Ue(t),t.subtreeFlags&=-33554433,null}e=ls.current,Vr(t)?qx(t,e):(e=VS(s,i,n),t.stateNode=e,Rs(t))}return Ue(t),t.subtreeFlags&=-33554433,null;case 5:if(ed(t),s=t.type,e!==null&&t.stateNode!=null)e.memoizedProps!==i&&Rs(t);else{if(!i){if(t.stateNode===null)throw Error(tt(166));return Ue(t),t.subtreeFlags&=-33554433,null}if(a=ls.current,Vr(t))qx(t,a);else{var r=nc(ya.current);switch(a){case 1:a=r.createElementNS("http://www.w3.org/2000/svg",s);break;case 2:a=r.createElementNS("http://www.w3.org/1998/Math/MathML",s);break;default:switch(s){case"svg":a=r.createElementNS("http://www.w3.org/2000/svg",s);break;case"math":a=r.createElementNS("http://www.w3.org/1998/Math/MathML",s);break;case"script":a=r.createElement("div"),a.innerHTML="<script><\/script>",a=a.removeChild(a.firstChild);break;case"select":a=typeof i.is=="string"?r.createElement("select",{is:i.is}):r.createElement("select"),i.multiple?a.multiple=!0:i.size&&(a.size=i.size);break;default:a=typeof i.is=="string"?r.createElement(s,{is:i.is}):r.createElement(s)}}a[bn]=t,a[ti]=i;t:for(r=t.child;r!==null;){if(r.tag===5||r.tag===6)a.appendChild(r.stateNode);else if(r.tag!==4&&r.tag!==27&&r.child!==null){r.child.return=r,r=r.child;continue}if(r===t)break t;for(;r.sibling===null;){if(r.return===null||r.return===t)break t;r=r.return}r.sibling.return=r.return,r=r.sibling}t.stateNode=a;t:switch(wn(a,s,i),s){case"button":case"input":case"select":case"textarea":i=!!i.autoFocus;break t;case"img":i=!0;break t;default:i=!1}i&&Rs(t)}}return Ue(t),t.subtreeFlags&=-33554433,Ap(t,t.type,e===null?null:e.memoizedProps,t.pendingProps,n),null;case 6:if(e&&t.stateNode!=null)e.memoizedProps!==i&&Rs(t);else{if(typeof i!="string"&&t.stateNode===null)throw Error(tt(166));if(e=ya.current,Vr(t)){if(e=t.stateNode,n=t.memoizedProps,i=null,s=mn,s!==null)switch(s.tag){case 27:case 5:i=s.memoizedProps}e[bn]=t,e=!!(e.nodeValue===n||i!==null&&i.suppressHydrationWarning===!0||DS(e.nodeValue,n)),e||Da(t,!0)}else e=nc(e).createTextNode(i),e[bn]=t,t.stateNode=e}return Ue(t),null;case 31:if(n=t.memoizedState,e===null||e.memoizedState!==null){if(i=Vr(t),n!==null){if(e===null){if(!i)throw Error(tt(318));if(e=t.memoizedState,e=e!==null?e.dehydrated:null,!e)throw Error(tt(557));e[bn]=t}else hr(),(t.flags&128)===0&&(t.memoizedState=null),t.flags|=4;Ue(t),e=!1}else n=Sp(),e!==null&&e.memoizedState!==null&&(e.memoizedState.hydrationErrors=n),e=!0;if(!e)return t.flags&256?(ai(t),t):(ai(t),null);if((t.flags&128)!==0)throw Error(tt(558))}return Ue(t),null;case 13:if(i=t.memoizedState,e===null||e.memoizedState!==null&&e.memoizedState.dehydrated!==null){if(s=Vr(t),i!==null&&i.dehydrated!==null){if(e===null){if(!s)throw Error(tt(318));if(s=t.memoizedState,s=s!==null?s.dehydrated:null,!s)throw Error(tt(317));s[bn]=t}else hr(),(t.flags&128)===0&&(t.memoizedState=null),t.flags|=4;Ue(t),s=!1}else s=Sp(),e!==null&&e.memoizedState!==null&&(e.memoizedState.hydrationErrors=s),s=!0;if(!s)return t.flags&256?(ai(t),t):(ai(t),null)}return ai(t),(t.flags&128)!==0?(t.lanes=n,t):(n=i!==null,e=e!==null&&e.memoizedState!==null,n&&(i=t.child,s=null,i.alternate!==null&&i.alternate.memoizedState!==null&&i.alternate.memoizedState.cachePool!==null&&(s=i.alternate.memoizedState.cachePool.pool),a=null,i.memoizedState!==null&&i.memoizedState.cachePool!==null&&(a=i.memoizedState.cachePool.pool),a!==s&&(i.flags|=2048)),n!==e&&n&&(t.child.flags|=8192),Tu(t,t.updateQueue),Ue(t),null);case 4:return vo(),e===null&&Hg(t.stateNode.containerInfo),t.flags|=67108864,Ue(t),null;case 10:return Os(t.type),Ue(t),null;case 19:if(gg(t),i=t.memoizedState,i===null)return Ue(t),null;if(s=(t.flags&128)!==0,a=i.rendering,a===null)if(s)Ml(i,!1);else{if(Ke!==0||e!==null&&(e.flags&128)!==0)for(e=t.child;e!==null;){if(a=dd(e),a!==null){for(t.flags|=128,Ml(i,!1),e=a.updateQueue,t.updateQueue=e,Tu(t,e),t.subtreeFlags=0,e=n,n=t.child;n!==null;)qy(n,e),n=n.sibling;return jl(t,En.current&1|2),$t&&Ns(t,i.treeForkCount),t.child}e=e.sibling}i.tail!==null&&li()>bd&&(t.flags|=128,s=!0,Ml(i,!1),t.lanes=4194304)}else{if(!s)if(e=dd(a),e!==null){if(t.flags|=128,s=!0,e=e.updateQueue,t.updateQueue=e,Tu(t,e),Ml(i,!0),i.tail===null&&i.tailMode!=="collapsed"&&i.tailMode!=="visible"&&!a.alternate&&!$t)return Ue(t),null}else 2*li()-i.renderingStartTime>bd&&n!==536870912&&(t.flags|=128,s=!0,Ml(i,!1),t.lanes=4194304);i.isBackwards?(a.sibling=t.child,t.child=a):(e=i.last,e!==null?e.sibling=a:t.child=a,i.last=a)}if(i.tail!==null){e=i.tail;t:{for(n=e;n!==null;){if(n.alternate!==null){n=!1;break t}n=n.sibling}n=!0}return i.rendering=e,i.tail=e.sibling,i.renderingStartTime=li(),e.sibling=null,a=En.current,a=s?a&1|2:a&1,i.tailMode==="visible"||i.tailMode==="collapsed"||!n||$t?jl(t,a):(n=a,Pe(Tn,t),Pe(En,n),Ln===null&&(Ln=t)),$t&&Ns(t,i.treeForkCount),e}return Ue(t),null;case 22:case 23:return ai(t),mg(),i=t.memoizedState!==null,e!==null?e.memoizedState!==null!==i&&(t.flags|=8192):i&&(t.flags|=8192),i?(n&536870912)!==0&&(t.flags&128)===0&&(Ue(t),t.subtreeFlags&6&&(t.flags|=8192)):Ue(t),n=t.updateQueue,n!==null&&Tu(t,n.retryQueue),n=null,e!==null&&e.memoizedState!==null&&e.memoizedState.cachePool!==null&&(n=e.memoizedState.cachePool.pool),i=null,t.memoizedState!==null&&t.memoizedState.cachePool!==null&&(i=t.memoizedState.cachePool.pool),i!==n&&(t.flags|=2048),e!==null&&Mn(ur),null;case 24:return n=null,e!==null&&(n=e.memoizedState.cache),t.memoizedState.cache!==n&&(t.flags|=2048),Os($e),Ue(t),null;case 25:return null;case 30:return t.flags|=33554432,Ue(t),null}throw Error(tt(156,t.tag))}function WT(e,t){switch(ug(t),t.tag){case 1:return e=t.flags,e&65536?(t.flags=e&-65537|128,t):null;case 3:return Os($e),vo(),e=t.flags,(e&65536)!==0&&(e&128)===0?(t.flags=e&-65537|128,t):null;case 26:case 27:case 5:return ed(t),null;case 31:if(t.memoizedState!==null){if(ai(t),t.alternate===null)throw Error(tt(340));hr()}return e=t.flags,e&65536?(t.flags=e&-65537|128,t):null;case 13:if(ai(t),e=t.memoizedState,e!==null&&e.dehydrated!==null){if(t.alternate===null)throw Error(tt(340));hr()}return e=t.flags,e&65536?(t.flags=e&-65537|128,t):null;case 19:return gg(t),e=t.flags,e&65536?(t.flags=e&-65537|128,e=t.memoizedState,e!==null&&(e.rendering=null,e.tail=null),t.flags|=4,t):null;case 4:return vo(),null;case 10:return Os(t.type),null;case 22:case 23:return ai(t),mg(),e!==null&&Mn(ur),e=t.flags,e&65536?(t.flags=e&-65537|128,t):null;case 24:return Os($e),null;case 25:return null;default:return null}}function Wb(e,t){switch(ug(t),t.tag){case 3:Os($e),vo();break;case 26:case 27:case 5:ed(t);break;case 4:vo();break;case 31:t.memoizedState!==null&&ai(t);break;case 13:ai(t);break;case 19:gg(t);break;case 10:Os(t.type);break;case 22:case 23:ai(t),mg(),e!==null&&Mn(ur);break;case 24:Os($e)}}function mc(e,t){try{var n=t.updateQueue,i=n!==null?n.lastEffect:null;if(i!==null){var s=i.next;n=s;do{if((n.tag&e)===e){i=void 0;var a=n.create,r=n.inst;i=a(),r.destroy=i}n=n.next}while(n!==s)}}catch(o){Se(t,t.return,o)}}function Oa(e,t,n){try{var i=t.updateQueue,s=i!==null?i.lastEffect:null;if(s!==null){var a=s.next;i=a;do{if((i.tag&e)===e){var r=i.inst,o=r.destroy;if(o!==void 0){r.destroy=void 0,s=t;var l=n,c=o;try{c()}catch(f){Se(s,l,f)}}}i=i.next}while(i!==a)}}catch(f){Se(t,t.return,f)}}function qb(e){var t=e.updateQueue;if(t!==null){var n=e.stateNode;try{nb(t,n)}catch(i){Se(e,e.return,i)}}}function Yb(e,t,n){n.props=_r(e.type,e.memoizedProps),n.state=e.memoizedState;try{n.componentWillUnmount()}catch(i){Se(e,t,i)}}function ns(e,t){try{var n=e.ref;if(n!==null){switch(e.tag){case 26:case 27:case 5:var i=e.stateNode;break;case 30:var s=e.stateNode,a=Is(e.memoizedProps,s);(s.ref===null||s.ref.name!==a)&&(s.ref=FS(a)),i=s.ref;break;case 7:if(e.stateNode===null){var r=new hi(e);$n(e.child,!1,OA,r,void 0,void 0),e.stateNode=r}i=e.stateNode;break;default:i=e.stateNode}typeof n=="function"?e.refCleanup=n(i):n.current=i}}catch(o){Se(e,t,o)}}function yn(e,t){var n=e.ref,i=e.refCleanup;if(n!==null)if(typeof i=="function")try{i()}catch(s){Se(e,t,s)}finally{e.refCleanup=null,e=e.alternate,e!=null&&(e.refCleanup=null)}else if(typeof n=="function")try{n(null)}catch(s){Se(e,t,s)}else n.current=null}function gd(e,t){if((e.tag===5||e.tag===27||e.tag===6)&&e.alternate===null&&t!==null)for(var n=0;n<t.length;n++)GS(e.stateNode,t[n])}function y_(e){for(var t=e.return;t!==null&&(Og(t)&&GS(e.stateNode,t.stateNode),!Lg(t));)t=t.return}function Gl(e){for(var t=e.return;t!==null&&(Og(t)&&UA(e.stateNode,t.stateNode),!Lg(t));)t=t.return}function Lg(e){return e.tag===5||e.tag===3||e.tag===27}function Og(e){return e&&e.tag===7&&e.stateNode!==null}function Sm(e){var t=e.type,n=e.memoizedProps,i=e.stateNode;try{t:switch(t){case"button":case"input":case"select":case"textarea":n.autoFocus&&i.focus();break t;case"img":n.src?i.src=n.src:n.srcSet&&(i.srcset=n.srcSet)}}catch(s){Se(e,e.return,s)}}function Cp(e,t,n){try{var i=e.stateNode;mA(i,e.type,n,t),i[ti]=t}catch(s){Se(e,e.return,s)}}function Zb(e){return e.tag===5||e.tag===3||e.tag===26||e.tag===27&&Pa(e.type)||e.tag===4}function Rp(e){t:for(;;){for(;e.sibling===null;){if(e.return===null||Zb(e.return))return null;e=e.return}for(e.sibling.return=e.return,e=e.sibling;e.tag!==5&&e.tag!==6&&e.tag!==18;){if(e.tag===27&&Pa(e.type)||e.flags&2||e.child===null||e.tag===4)continue t;e.child.return=e,e=e.child}if(!(e.flags&2))return e.stateNode}}function Mm(e,t,n,i){var s=e.tag;if(s===5||s===6)s=e.stateNode,t?(n.nodeType===9?n.body:n.nodeName==="HTML"?n.ownerDocument.body:n).insertBefore(s,t):(t=n.nodeType===9?n.body:n.nodeName==="HTML"?n.ownerDocument.body:n,t.appendChild(s),n=n._reactRootContainer,n!=null||t.onclick!==null||(t.onclick=as)),gd(e,i),de=!0;else if(s!==4&&(s===27&&(gd(e,i),i=null,Pa(e.type)&&(n=e.stateNode,t=null)),e=e.child,e!==null))for(Mm(e,t,n,i),e=e.sibling;e!==null;)Mm(e,t,n,i),e=e.sibling}function vd(e,t,n,i){var s=e.tag;if(s===5||s===6)s=e.stateNode,t?n.insertBefore(s,t):n.appendChild(s),gd(e,i),de=!0;else if(s!==4&&(s===27&&(gd(e,i),i=null,Pa(e.type)&&(n=e.stateNode)),e=e.child,e!==null))for(vd(e,t,n,i),e=e.sibling;e!==null;)vd(e,t,n,i),e=e.sibling}function Kb(e){var t=e.stateNode,n=e.memoizedProps;try{for(var i=e.type,s=t.attributes;s.length;)t.removeAttributeNode(s[0]);wn(t,i,n),t[bn]=e,t[ti]=n}catch(a){Se(e,e.return,a)}}var xd=!1,ri=null;function b_(e){(e.tag===30||(e.subtreeFlags&33554432)!==0)&&(xd=!0)}var is=null;function S_(){var e=is;return is=null,e}var Jn=0;function Oo(e,t,n,i,s){return Jn=0,Jb(e.child,t,n,i,s)}function Jb(e,t,n,i,s){for(var a=!1;e!==null;){if(e.tag===5){var r=e.stateNode;if(i!==null){var o=Vm(r);i.push(o),o.view&&(a=!0)}else a||Vm(r).view&&(a=!0);xd=!0,US(r,Jn===0?t:t+"_"+Jn,n),Jn++}else(e.tag!==22||e.memoizedState===null)&&(e.tag===30&&s||Jb(e.child,t,n,i,s)&&(a=!0));e=e.sibling}return a}function us(e,t){for(;e!==null;)e.tag===5?IS(e.stateNode,e.memoizedProps):(e.tag!==22||e.memoizedState===null)&&(e.tag===30&&t||us(e.child,t)),e=e.sibling}function Xu(e){if((e.subtreeFlags&18874368)!==0)for(e=e.child;e!==null;){if((e.tag!==22||e.memoizedState===null)&&(Xu(e),e.tag===30&&(e.flags&18874368)!==0&&e.stateNode.paired)){var t=e.memoizedProps;if(t.name==null||t.name==="auto")throw Error(tt(544));var n=t.name;t=Gs(t.default,t.share),t!=="none"&&(Oo(e,n,t,null,!1)||us(e.child,!1))}e=e.sibling}}function Em(e,t){if(e.tag===30){var n=e.stateNode,i=e.memoizedProps,s=Is(i,n),a=Gs(i.default,n.paired?i.share:i.enter);a!=="none"?Oo(e,s,a,null,!1)?(Xu(e),n.paired||t||So(e,i.onEnter)):us(e.child,!1):Xu(e)}else if((e.subtreeFlags&33554432)!==0)for(e=e.child;e!==null;)Em(e,t),e=e.sibling;else Xu(e)}function wm(e){if(ri!==null&&ri.size!==0){var t=ri;if((e.subtreeFlags&18874368)!==0)for(e=e.child;e!==null;){if(e.tag!==22||e.memoizedState===null){if(e.tag===30&&(e.flags&18874368)!==0){var n=e.memoizedProps,i=n.name;if(i!=null&&i!=="auto"){var s=t.get(i);if(s!==void 0){var a=Gs(n.default,n.share);if(a!=="none"&&(Oo(e,i,a,null,!1)?(a=e.stateNode,s.paired=a,a.paired=s,So(e,n.onShare)):us(e.child,!1)),t.delete(i),t.size===0)break}}}wm(e)}e=e.sibling}}}function Tm(e){if(e.tag===30){var t=e.memoizedProps,n=Is(t,e.stateNode),i=ri!==null?ri.get(n):void 0,s=Gs(t.default,i!==void 0?t.share:t.exit);s!=="none"&&(Oo(e,n,s,null,!1)?i!==void 0?(s=e.stateNode,i.paired=s,s.paired=i,ri.delete(n),So(e,t.onShare)):So(e,t.onExit):us(e.child,!1)),ri!==null&&wm(e)}else if((e.subtreeFlags&33554432)!==0)for(e=e.child;e!==null;)Tm(e),e=e.sibling;else ri!==null&&wm(e)}function Qb(e){for(e=e.child;e!==null;){if(e.tag===30){var t=e.memoizedProps,n=Is(t,e.stateNode);t=Gs(t.default,t.update),e.flags&=-5,t!=="none"&&Oo(e,n,t,e.memoizedState=[],!1)}else(e.subtreeFlags&33554432)!==0&&Qb(e);e=e.sibling}}function Am(e){if((e.subtreeFlags&18874368)!==0)for(e=e.child;e!==null;){if(e.tag!==22||e.memoizedState===null){if(e.tag===30&&(e.flags&18874368)!==0){var t=e.stateNode;t.paired!==null&&(t.paired=null,us(e.child,!1))}Am(e)}e=e.sibling}}function Wu(e){if(e.tag===30)e.stateNode.paired=null,us(e.child,!1),Am(e);else if((e.subtreeFlags&33554432)!==0)for(e=e.child;e!==null;)Wu(e),e=e.sibling;else Am(e)}function jb(e){for(e=e.child;e!==null;)e.tag===30?us(e.child,!1):(e.subtreeFlags&33554432)!==0&&jb(e),e=e.sibling}function Ug(e,t,n,i,s,a,r){for(var o=!1;t!==null;){if(t.tag===5){var l=t.stateNode;if(a!==null&&Jn<a.length){var c=a[Jn],f=Vm(l);(c.view||f.view)&&(o=!0);var p;if(p=(e.flags&4)===0)if(f.clip)p=!0;else{p=c.rect;var d=f.rect;p=p.y!==d.y||p.x!==d.x||p.height!==d.height||p.width!==d.width}p&&(e.flags|=4),f.abs?f=!c.abs:(c=c.rect,f=f.rect,f=c.height!==f.height||c.width!==f.width),f&&(e.flags|=32)}else e.flags|=32;(e.flags&4)!==0&&US(l,Jn===0?n:n+"_"+Jn,s),o&&(e.flags&4)!==0||(is===null&&(is=[]),is.push(l,Jn===0?i:i+"_"+Jn,t.memoizedProps)),Jn++}else(t.tag!==22||t.memoizedState===null)&&(t.tag===30&&r?e.flags|=t.flags&32:Ug(e,t.child,n,i,s,a,r)&&(o=!0));t=t.sibling}return o}function $b(e,t){for(e=e.child;e!==null;){if(e.tag===30){var n=e.memoizedProps,i=e.stateNode,s=Is(n,i),a=Gs(n.default,n.update);if(t){i=i.clones;var r=i===null?null:i.map(bA)}else r=e.memoizedState,e.memoizedState=null;i=e;var o=e.child;Jn=0,s=Ug(i,o,s,s,a,r,!1),(e.flags&4)!==0&&s&&(t||So(e,n.onUpdate))}else(e.subtreeFlags&33554432)!==0&&$b(e,t);e=e.sibling}}var fn=!1,me=!1,$i=!1,Np=!1,M_=typeof WeakSet=="function"?WeakSet:Set,hn=null,ts=!1,Dl=!1,_d=!1,Cm=!1;function qT(e,t,n){if(e=e.containerInfo,Hm=Co,e=By(e),rg(e)){if("selectionStart"in e)var i={start:e.selectionStart,end:e.selectionEnd};else t:{i=(i=e.ownerDocument)&&i.defaultView||window;var s=i.getSelection&&i.getSelection();if(s&&s.rangeCount!==0){i=s.anchorNode;var a=s.anchorOffset,r=s.focusNode;s=s.focusOffset;try{i.nodeType,r.nodeType}catch{i=null;break t}var o=0,l=-1,c=-1,f=0,p=0,d=e,h=null;e:for(;;){for(var x;d!==i||a!==0&&d.nodeType!==3||(l=o+a),d!==r||s!==0&&d.nodeType!==3||(c=o+s),d.nodeType===3&&(o+=d.nodeValue.length),(x=d.firstChild)!==null;)h=d,d=x;for(;;){if(d===e)break e;if(h===i&&++f===a&&(l=o),h===r&&++p===s&&(c=o),(x=d.nextSibling)!==null)break;d=h,h=d.parentNode}d=x}i=l===-1||c===-1?null:{start:l,end:c}}else i=null}i=i||{start:0,end:0}}else i=null;for(Gm={focusedElem:e,selectionRange:i},Co=!1,n=(n&335544064)===n,hn=t,t=n?9270:1024;hn!==null;){if(e=hn,n&&(i=e.deletions,i!==null))for(a=0;a<i.length;a++)n&&Tm(i[a]);if(e.alternate===null&&(e.flags&2)!==0)n&&b_(e),Au(n);else{if(e.tag===22){if(i=e.alternate,e.memoizedState!==null){i!==null&&i.memoizedState===null&&n&&Tm(i),Au(n);continue}else if(i!==null&&i.memoizedState!==null){n&&b_(e),Au(n);continue}}i=e.child,(e.subtreeFlags&t)!==0&&i!==null?(i.return=e,hn=i):(n&&Qb(e),Au(n))}}ri=null}function Au(e){for(;hn!==null;){var t=hn,n=e,i=t.alternate,s=t.flags;switch(t.tag){case 0:case 11:case 15:break;case 1:if((s&1024)!==0&&i!==null){n=void 0,s=i.memoizedProps,i=i.memoizedState;var a=t.stateNode;try{var r=_r(t.type,s);n=a.getSnapshotBeforeUpdate(r,i),a.__reactInternalSnapshotBeforeUpdate=n}catch(o){Se(t,t.return,o)}}break;case 3:if((s&1024)!==0){if(i=t.stateNode.containerInfo,n=i.nodeType,n===9)Xm(i);else if(n===1)switch(i.nodeName){case"HEAD":case"HTML":case"BODY":Xm(i);break;default:i.textContent=""}}break;case 5:case 26:case 27:case 6:case 4:case 17:break;case 30:n&&i!==null&&(n=Is(i.memoizedProps,i.stateNode),s=t.memoizedProps,s=Gs(s.default,s.update),s!=="none"&&Oo(i,n,s,i.memoizedState=[],!0));break;default:if((s&1024)!==0)throw Error(tt(163))}if(i=t.sibling,i!==null){i.return=t.return,hn=i;break}hn=t.return}}function tS(e,t,n){var i=n.flags;switch(n.tag){case 0:case 11:case 15:es(e,n),i&4&&mc(5,n);break;case 1:if(es(e,n),i&4)if(e=n.stateNode,t===null)try{e.componentDidMount()}catch(r){Se(n,n.return,r)}else{var s=_r(n.type,t.memoizedProps);t=t.memoizedState;try{e.componentDidUpdate(s,t,e.__reactInternalSnapshotBeforeUpdate)}catch(r){Se(n,n.return,r)}}i&64&&qb(n),i&512&&ns(n,n.return);break;case 3:if(es(e,n),i&64&&(e=n.updateQueue,e!==null)){if(t=null,n.child!==null)switch(n.child.tag){case 27:case 5:t=n.child.stateNode;break;case 1:t=n.child.stateNode}try{nb(e,t)}catch(r){Se(n,n.return,r)}}break;case 27:t===null&&i&4&&Kb(n);case 26:case 5:es(e,n),t===null&&i&4&&Sm(n),i&512&&ns(n,n.return);break;case 12:es(e,n);break;case 31:es(e,n),i&4&&sS(e,n);break;case 13:es(e,n),i&4&&aS(e,n),i&64&&(e=n.memoizedState,e!==null&&(e=e.dehydrated,e!==null&&(n=sA.bind(null,n),FA(e,n))));break;case 22:if(i=n.memoizedState!==null||fn,!i){var a=t!==null&&t.memoizedState!==null||me;t=fn,s=me,fn=i,(me=a)&&!s?(i=2,(n.subtreeFlags&8772)!==0&&(i|=1),zi(e,n,i)):es(e,n),fn=t,me=s}break;case 30:es(e,n),i&512&&ns(n,n.return);break;case 7:i&512&&ns(n,n.return);default:es(e,n)}}function Rm(e,t){for(e=e.child;e!==null;)eS(e,t),e=e.sibling}function eS(e,t){switch(e.tag){case 5:case 26:try{var n=e.stateNode;if(t){var i=n.style;typeof i.setProperty=="function"?i.setProperty("display","none","important"):i.display="none"}else{var s=e.stateNode,a=e.memoizedProps.style,r=a!=null&&a.hasOwnProperty("display")?a.display:null;s.style.display=r==null||typeof r=="boolean"?"":(""+r).trim()}}catch(l){Se(e,e.return,l)}Nm(e,t);break;case 6:try{e.stateNode.nodeValue=t?"":e.memoizedProps,de=!0}catch(l){Se(e,e.return,l)}break;case 18:try{var o=e.stateNode;t?z_(o,!0):z_(e.stateNode,!1)}catch(l){Se(e,e.return,l)}break;case 22:case 23:e.memoizedState===null&&Rm(e,t);break;default:Rm(e,t)}}function Nm(e,t){if(e.subtreeFlags&67108864)for(e=e.child;e!==null;){t:{var n=e,i=t;switch(n.tag){case 4:eS(n,i);break t;case 22:n.memoizedState===null&&Nm(n,i);break t;default:Nm(n,i)}}e=e.sibling}}function nS(e){var t=e.alternate;t!==null&&(e.alternate=null,nS(t)),e.child=null,e.deletions=null,e.sibling=null,e.tag===5&&(t=e.stateNode,t!==null&&Rd(t)),e.stateNode=null,e.return=null,e.dependencies=null,e.memoizedProps=null,e.memoizedState=null,e.pendingProps=null,e.stateNode=null,e.updateQueue=null}var Ge=null,Zn=!1;function Bi(e,t,n){for(n=n.child;n!==null;)iS(e,t,n),n=n.sibling}function iS(e,t,n){if(ci&&typeof ci.onCommitFiberUnmount=="function")try{ci.onCommitFiberUnmount(lc,n)}catch{}switch(n.tag){case 26:me||yn(n,t),Bi(e,t,n),n.memoizedState?n.memoizedState.count--:n.stateNode&&!me&&(n=n.stateNode,n.parentNode.removeChild(n));break;case 27:me||yn(n,t),Gl(n);var i=Ge,s=Zn;Pa(n.type)&&(Ge=n.stateNode,Zn=!1),Bi(e,t,n),XS(n.stateNode,n.type,n.memoizedProps),Ge=i,Zn=s;break;case 5:me||yn(n,t),Gl(n);case 6:if(n.tag===6&&Gl(n),i=Ge,s=Zn,Ge=null,Bi(e,t,n),Ge=i,Zn=s,Ge!==null)if(Zn)try{(Ge.nodeType===9?Ge.body:Ge.nodeName==="HTML"?Ge.ownerDocument.body:Ge).removeChild(n.stateNode),de=!0}catch(a){Se(n,t,a)}else try{Ge.removeChild(n.stateNode),de=!0}catch(a){Se(n,t,a)}break;case 18:Ge!==null&&(Zn?(e=Ge,B_(e.nodeType===9?e.body:e.nodeName==="HTML"?e.ownerDocument.body:e,n.stateNode),Ro(e)):B_(Ge,n.stateNode));break;case 4:i=Ge,s=Zn,Ge=n.stateNode.containerInfo,Zn=!0,Bi(e,t,n),Ge=i,Zn=s;break;case 0:case 11:case 14:case 15:Oa(2,n,t),me||Oa(4,n,t),Bi(e,t,n);break;case 1:me||(yn(n,t),i=n.stateNode,typeof i.componentWillUnmount=="function"&&Yb(n,t,i)),Bi(e,t,n);break;case 21:Bi(e,t,n);break;case 22:me=(i=me)||n.memoizedState!==null,Bi(e,t,n),me=i;break;case 30:yn(n,t),Bi(e,t,n);break;case 7:me||yn(n,t),Bi(e,t,n);break;default:Bi(e,t,n)}}function sS(e,t){if(t.memoizedState===null&&(e=t.alternate,e!==null&&(e=e.memoizedState,e!==null))){e=e.dehydrated;try{Ro(e)}catch(n){Se(t,t.return,n)}}}function aS(e,t){if(t.memoizedState===null&&(e=t.alternate,e!==null&&(e=e.memoizedState,e!==null&&(e=e.dehydrated,e!==null))))try{Ro(e)}catch(n){Se(t,t.return,n)}}function YT(e){switch(e.tag){case 31:case 13:case 19:var t=e.stateNode;return t===null&&(t=e.stateNode=new M_),t;case 22:return e=e.stateNode,t=e._retryCache,t===null&&(t=e._retryCache=new M_),t;default:throw Error(tt(435,e.tag))}}function Cu(e,t){var n=YT(e);t.forEach(function(i){if(!n.has(i)){n.add(i);var s=aA.bind(null,e,i);i.then(s,s)}})}function zn(e,t,n){var i=t.deletions;if(i!==null)for(var s=0;s<i.length;s++){var a=i[s],r=e,o=t,l=o;t:for(;l!==null;){switch(l.tag){case 27:if(Pa(l.type)){Ge=l.stateNode,Zn=!1;break t}break;case 5:Ge=l.stateNode,Zn=!1;break t;case 3:case 4:Ge=l.stateNode.containerInfo,Zn=!0;break t}l=l.return}if(Ge===null)throw Error(tt(160));iS(r,o,a),Ge=null,Zn=!1,r=a.alternate,r!==null&&(r.return=null),a.return=null}if(t.subtreeFlags&13886)for(t=t.child;t!==null;)rS(t,e,n),t=t.sibling}var Hi=null;function rS(e,t,n){var i=e.alternate,s=e.flags;switch(e.tag){case 0:case 11:case 14:case 15:if(s&4&&(i=e.updateQueue,i=i!==null?i.events:null,i!==null))for(var a=0;a<i.length;a++){var r=i[a];r.ref.impl=r.nextImpl}zn(t,e,n),Hn(e),s&4&&(Oa(3,e,e.return),mc(3,e),Oa(5,e,e.return));break;case 1:zn(t,e,n),Hn(e),s&512&&(me||i===null||yn(i,i.return)),s&64&&fn&&(e=e.updateQueue,e!==null&&(t=e.callbacks,t!==null&&(n=e.shared.hiddenCallbacks,e.shared.hiddenCallbacks=n===null?t:n.concat(t))));break;case 26:if(a=Hi,zn(t,e,n),Hn(e),s&512&&(me||i===null||yn(i,i.return)),s&4)if(s=i!==null?i.memoizedState:null,n=e.memoizedState,i===null)if(n===null)if(e.stateNode===null)if(fn)e.stateNode=OS(e.type,e.memoizedProps,t.containerInfo,e);else{t:{t=e.type,n=e.memoizedProps,s=a.ownerDocument||a;e:switch(t){case"title":i=s.getElementsByTagName("title")[0],(!i||i[dc]||i[bn]||i.namespaceURI==="http://www.w3.org/2000/svg"||i.hasAttribute("itemprop"))&&(i=s.createElement(t),s.head.insertBefore(i,s.querySelector("head > title"))),wn(i,t,n),i[bn]=e,pn(i),t=i;break t;case"link":if(a=Y_("link","href",s).get(t+(n.href||""))){for(r=0;r<a.length;r++)if(i=a[r],i.getAttribute("href")===(n.href==null||n.href===""?null:n.href)&&i.getAttribute("rel")===(n.rel==null?null:n.rel)&&i.getAttribute("title")===(n.title==null?null:n.title)&&i.getAttribute("crossorigin")===(n.crossOrigin==null?null:n.crossOrigin)){a.splice(r,1);break e}}i=s.createElement(t),wn(i,t,n),s.head.appendChild(i);break;case"meta":if(a=Y_("meta","content",s).get(t+(n.content||""))){for(r=0;r<a.length;r++)if(i=a[r],i.getAttribute("content")===(n.content==null?null:""+n.content)&&i.getAttribute("name")===(n.name==null?null:n.name)&&i.getAttribute("property")===(n.property==null?null:n.property)&&i.getAttribute("http-equiv")===(n.httpEquiv==null?null:n.httpEquiv)&&i.getAttribute("charset")===(n.charSet==null?null:n.charSet)){a.splice(r,1);break e}}i=s.createElement(t),wn(i,t,n),s.head.appendChild(i);break;default:throw Error(tt(468,t))}i[bn]=e,pn(i),t=i}e.stateNode=t}else fn||Ym(a,e.type,e.stateNode);else e.stateNode=q_(a,n,e.memoizedProps);else s!==n?(s===null?(t=i.stateNode,t===null||me||t.parentNode.removeChild(t)):s.count--,n===null?fn||Ym(a,e.type,e.stateNode):q_(a,n,e.memoizedProps)):n===null&&e.stateNode!==null&&Cp(e,e.memoizedProps,i.memoizedProps);break;case 27:zn(t,e,n),Hn(e),s&512&&(me||i===null||yn(i,i.return)),i!==null&&s&4&&Cp(e,e.memoizedProps,i.memoizedProps);break;case 5:if(a=$i,$i=!1,zn(t,e,n),$i=a,Hn(e),s&512&&(me||i===null||yn(i,i.return)),e.flags&32){t=e.stateNode;try{_o(t,""),de=!0}catch(f){Se(e,e.return,f)}}s&4&&e.stateNode!=null&&(t=e.memoizedProps,Cp(e,t,i!==null?i.memoizedProps:t)),s&1024&&(Np=!0);break;case 6:if(zn(t,e,n),Hn(e),s&4){if(e.stateNode===null)throw Error(tt(162));t=e.memoizedProps,n=e.stateNode;try{n.nodeValue=t,de=!0}catch(f){Se(e,e.return,f)}}break;case 3:if(de=!1,Ku=null,a=Hi,Hi=ic(t.containerInfo),zn(t,e,n),Hi=a,Hn(e),s&4&&i!==null&&i.memoizedState.isDehydrated)try{Ro(t.containerInfo)}catch(f){Se(e,e.return,f)}Np&&(Np=!1,oS(e)),de=!1;break;case 4:s=$i,$i=fn,i=Rx(),a=Hi,Hi=ic(e.stateNode.containerInfo),zn(t,e,n),Hn(e),Hi=a,de&&Dl&&(_d=!0),de=i,$i=s;break;case 12:zn(t,e,n),Hn(e);break;case 31:zn(t,e,n),Hn(e),s&4&&(t=e.updateQueue,t!==null&&(e.updateQueue=null,Cu(e,t)));break;case 13:zn(t,e,n),Hn(e),e.child.flags&8192&&e.memoizedState!==null!=(i!==null&&i.memoizedState!==null)&&(kd=li()),s&4&&(t=e.updateQueue,t!==null&&(e.updateQueue=null,Cu(e,t)));break;case 22:a=e.memoizedState!==null,r=i!==null&&i.memoizedState!==null;var o=fn,l=me,c=$i;fn=o||a,$i=c||a,me=l||r,zn(t,e,n),me=l,$i=c,fn=o,Hn(e),s&8192&&(t=e.stateNode,t._visibility=a?t._visibility&-2:t._visibility|1,!a||i===null||r||fn||me||(t=r||me,n=fn,i=me,fn=a||fn,me=t,ua(e,2),fn=n,me=i),!a&&$i||Rm(e,a)),s&4&&(t=e.updateQueue,t!==null&&(n=t.retryQueue,n!==null&&(t.retryQueue=null,Cu(e,n))));break;case 19:zn(t,e,n),Hn(e),s&4&&(t=e.updateQueue,t!==null&&(e.updateQueue=null,Cu(e,t)));break;case 30:s&512&&(me||i===null||yn(i,i.return)),s=Rx(),a=Dl,r=(n&335544064)===n,o=e.memoizedProps,Dl=r&&Gs(o.default,o.update)!=="none",zn(t,e,n),Hn(e),r&&i!==null&&de&&(e.flags|=4),Dl=a,de=s;break;case 21:break;case 7:s&512&&(me||i===null||yn(i,i.return)),i&&i.stateNode!==null&&(i.stateNode._fragmentFiber=e);default:zn(t,e,n),Hn(e)}}function Hn(e){var t=e.flags;if(t&2){try{for(var n,i=e.return;i!==null;){if(Zb(i)){n=i;break}i=i.return}i=null;for(var s=e.return;s!==null;){if(Og(s)){var a=s.stateNode;i===null?i=[a]:i.push(a)}if(Lg(s))break;s=s.return}var r=i;if(n==null)throw Error(tt(160));switch(n.tag){case 27:var o=n.stateNode,l=Rp(e);vd(e,l,o,r);break;case 5:var c=n.stateNode;n.flags&32&&(_o(c,""),n.flags&=-33);var f=Rp(e);vd(e,f,c,r);break;case 3:case 4:var p=n.stateNode.containerInfo,d=Rp(e);Mm(e,d,p,r);break;default:throw Error(tt(161))}}catch(h){Se(e,e.return,h)}e.flags&=-3}t&4096&&(e.flags&=-4097)}function oS(e){if(e.subtreeFlags&1024)for(e=e.child;e!==null;){var t=e;oS(t),t.tag===5&&t.flags&1024&&(t=t.stateNode,Co=!0,t.reset(),Co=!1),e=e.sibling}}function Xr(e,t){if(t.subtreeFlags&9270)for(t=t.child;t!==null;)lS(t,e),t=t.sibling;else $b(t,!1)}function lS(e,t){var n=e.alternate;if(n===null)Em(e,!1);else switch(e.tag){case 3:if(Cm=ts=!1,S_(),Xr(t,e),!ts&&!_d){if(e=is,e!==null)for(var i=0;i<e.length;i+=3){n=e[i];var s=e[i+1];IS(n,e[i+2]),n=n.ownerDocument.documentElement,n!==null&&n.animate({opacity:[0,0],pointerEvents:["none","none"]},{duration:0,fill:"forwards",pseudoElement:"::view-transition-group("+s+")"})}e=t.containerInfo,e=e.nodeType===9?e.documentElement:e.ownerDocument.documentElement,e!==null&&e.style.viewTransitionName===""&&(e.style.viewTransitionName="none",e.animate({opacity:[0,0],pointerEvents:["none","none"]},{duration:0,fill:"forwards",pseudoElement:"::view-transition-group(root)"}),e.animate({width:[0,0],height:[0,0]},{duration:0,fill:"forwards",pseudoElement:"::view-transition"})),Cm=!0}is=null;break;case 5:Xr(t,e);break;case 4:i=ts,ts=!1,Xr(t,e),ts&&(_d=!0),ts=i;break;case 22:e.memoizedState===null&&(n.memoizedState!==null?Em(e,!1):Xr(t,e));break;case 30:i=ts,s=S_(),ts=!1,Xr(t,e),ts&&(e.flags|=4);var a=e.memoizedProps,r=e.stateNode;t=Is(a,r),r=Is(n.memoizedProps,r);var o=Gs(a.default,a.update);o==="none"?t=!1:(a=n.memoizedState,n.memoizedState=null,n=e.child,Jn=0,t=Ug(e,n,t,r,o,a,!0),Jn!==(a===null?0:a.length)&&(e.flags|=32)),(e.flags&4)!==0&&t?(So(e,e.memoizedProps.onUpdate),is=s):s!==null&&(s.push.apply(s,is),is=s),ts=(e.flags&32)!==0?!0:i;break;default:Xr(t,e)}}function es(e,t){if(t.subtreeFlags&8772)for(t=t.child;t!==null;)tS(e,t.alternate,t),t=t.sibling}function ua(e,t){for(e=e.child;e!==null;){var n=e,i=t;switch(n.tag){case 0:case 11:case 14:case 15:Oa(4,n,n.return),ua(n,i);break;case 1:yn(n,n.return);var s=n.stateNode;typeof s.componentWillUnmount=="function"&&Yb(n,n.return,s),ua(n,i);break;case 27:(i&2)!==0&&XS(n.stateNode,n.type,n.memoizedProps);case 5:yn(n,n.return),n.tag!==5&&n.tag!==27||Gl(n),ua(n,i);break;case 6:Gl(n);break;case 26:yn(n,n.return),s=n.stateNode,n.memoizedState!==null||s===null||me||s.parentNode.removeChild(s),ua(n,i);break;case 22:n.memoizedState===null&&ua(n,i);break;case 30:yn(n,n.return),ua(n,i);break;case 7:yn(n,n.return);default:ua(n,i)}e=e.sibling}}function zi(e,t,n){for(n=(t.subtreeFlags&8772)!==0?n:n&-2,t=t.child;t!==null;){var i=t.alternate,s=e,a=t,r=a.flags,o=(n&1)!==0;switch(a.tag){case 0:case 11:case 15:zi(s,a,n),mc(4,a);break;case 1:if(zi(s,a,n),i=a,s=i.stateNode,typeof s.componentDidMount=="function")try{s.componentDidMount()}catch(f){Se(i,i.return,f)}if(i=a,s=i.updateQueue,s!==null){var l=i.stateNode;try{var c=s.shared.hiddenCallbacks;if(c!==null)for(s.shared.hiddenCallbacks=null,s=0;s<c.length;s++)eb(c[s],l)}catch(f){Se(i,i.return,f)}}o&&r&64&&qb(a),ns(a,a.return);break;case 27:(n&2)!==0&&Kb(a);case 5:a.tag!==5&&a.tag!==27||y_(a),zi(s,a,n),o&&i===null&&r&4&&Sm(a),ns(a,a.return);break;case 6:y_(a);break;case 26:l=a.stateNode,a.memoizedState!==null||l===null||fn||Ym(ic(l.ownerDocument),a.type,l),zi(s,a,n),o&&i===null&&r&4&&Sm(a),ns(a,a.return);break;case 12:zi(s,a,n);break;case 31:zi(s,a,n),o&&r&4&&sS(s,a);break;case 13:zi(s,a,n),o&&r&4&&aS(s,a);break;case 22:a.memoizedState===null&&zi(s,a,n),ns(a,a.return);break;case 30:zi(s,a,n),ns(a,a.return);break;case 7:ns(a,a.return);default:zi(s,a,n)}t=t.sibling}}function Ig(e,t){var n=null;e!==null&&e.memoizedState!==null&&e.memoizedState.cachePool!==null&&(n=e.memoizedState.cachePool.pool),e=null,t.memoizedState!==null&&t.memoizedState.cachePool!==null&&(e=t.memoizedState.cachePool.pool),e!==n&&(e!=null&&e.refCount++,n!=null&&hc(n))}function Pg(e,t){e=null,t.alternate!==null&&(e=t.alternate.memoizedState.cache),t=t.memoizedState.cache,t!==e&&(t.refCount++,e!=null&&hc(e))}function Si(e,t,n,i){var s=(n&335544064)===n;if(t.subtreeFlags&(s?10262:10256))for(t=t.child;t!==null;)cS(e,t,n,i),t=t.sibling;else s&&jb(t)}function cS(e,t,n,i){var s=(n&335544064)===n;s&&t.alternate===null&&t.return!==null&&t.return.alternate!==null&&Wu(t);var a=t.flags;switch(t.tag){case 0:case 11:case 15:Si(e,t,n,i),a&2048&&mc(9,t);break;case 1:Si(e,t,n,i);break;case 3:Si(e,t,n,i),s&&Cm&&(e=e.containerInfo,e=e.nodeType===9?e.body:e.nodeName==="HTML"?e.ownerDocument.body:e,e.style.viewTransitionName==="root"&&(e.style.viewTransitionName=""),e=e.ownerDocument.documentElement,e!==null&&e.style.viewTransitionName==="none"&&(e.style.viewTransitionName="")),a&2048&&(a=null,t.alternate!==null&&(a=t.alternate.memoizedState.cache),t=t.memoizedState.cache,t!==a&&(t.refCount++,a!=null&&hc(a)));break;case 12:if(a&2048){Si(e,t,n,i),a=t.stateNode;try{var r=t.memoizedProps,o=r.id,l=r.onPostCommit;typeof l=="function"&&l(o,t.alternate===null?"mount":"update",a.passiveEffectDuration,-0)}catch(c){Se(t,t.return,c)}}else Si(e,t,n,i);break;case 31:Si(e,t,n,i);break;case 13:Si(e,t,n,i);break;case 23:break;case 22:r=t.stateNode,o=t.alternate,t.memoizedState!==null?(s&&o!==null&&o.memoizedState===null&&Wu(o),r._visibility&2?Si(e,t,n,i):kl(e,t)):(s&&o!==null&&o.memoizedState!==null&&Wu(t),r._visibility&2?Si(e,t,n,i):(r._visibility|=2,qr(e,t,n,i,(t.subtreeFlags&10256)!==0||!1))),a&2048&&Ig(o,t);break;case 24:Si(e,t,n,i),a&2048&&Pg(t.alternate,t);break;case 30:s&&(a=t.alternate,a!==null&&(us(a.child,!0),us(t.child,!0))),Si(e,t,n,i);break;default:Si(e,t,n,i)}}function qr(e,t,n,i,s){for(s=s&&((t.subtreeFlags&10256)!==0||!1),t=t.child;t!==null;){var a=e,r=t,o=n,l=i,c=r.flags;switch(r.tag){case 0:case 11:case 15:qr(a,r,o,l,s),mc(8,r);break;case 23:break;case 22:var f=r.stateNode;r.memoizedState!==null?f._visibility&2?qr(a,r,o,l,s):kl(a,r):(f._visibility|=2,qr(a,r,o,l,s)),s&&c&2048&&Ig(r.alternate,r);break;case 24:qr(a,r,o,l,s),s&&c&2048&&Pg(r.alternate,r);break;default:qr(a,r,o,l,s)}t=t.sibling}}function kl(e,t){if(t.subtreeFlags&10256)for(t=t.child;t!==null;){var n=e,i=t,s=i.flags;switch(i.tag){case 22:kl(n,i),s&2048&&Ig(i.alternate,i);break;case 24:kl(n,i),s&2048&&Pg(i.alternate,i);break;default:kl(n,i)}t=t.sibling}}var ar=8192;function nr(e,t,n){if(e.subtreeFlags&ar)for(e=e.child;e!==null;)uS(e,t,n),e=e.sibling}function uS(e,t,n){switch(e.tag){case 26:nr(e,t,n),e.flags&ar&&(e.memoizedState!==null?QA(n,Hi,e.memoizedState,e.memoizedProps):(e=e.stateNode,(t&335544128)===t&&K_(n,e)));break;case 5:nr(e,t,n),e.flags&ar&&(e=e.stateNode,(t&335544128)===t&&K_(n,e));break;case 3:case 4:var i=Hi;Hi=ic(e.stateNode.containerInfo),nr(e,t,n),Hi=i;break;case 22:e.memoizedState===null&&(i=e.alternate,i!==null&&i.memoizedState!==null?(i=ar,ar=16777216,nr(e,t,n),ar=i):nr(e,t,n));break;case 30:if((e.flags&ar)!==0&&(i=e.memoizedProps.name,i!=null&&i!=="auto")){var s=e.stateNode;s.paired=null,ri===null&&(ri=new Map),ri.set(i,s)}nr(e,t,n);break;default:nr(e,t,n)}}function dS(e){var t=e.alternate;if(t!==null&&(e=t.child,e!==null)){t.child=null;do t=e.sibling,e.sibling=null,e=t;while(e!==null)}}function El(e){var t=e.deletions;if((e.flags&16)!==0){if(t!==null)for(var n=0;n<t.length;n++){var i=t[n];hn=i,hS(i,e)}dS(e)}if(e.subtreeFlags&10256)for(e=e.child;e!==null;)fS(e),e=e.sibling}function fS(e){switch(e.tag){case 0:case 11:case 15:El(e),e.flags&2048&&Oa(9,e,e.return);break;case 3:El(e);break;case 12:El(e);break;case 22:var t=e.stateNode;e.memoizedState!==null&&t._visibility&2&&(e.return===null||e.return.tag!==13)?(t._visibility&=-3,qu(e)):El(e);break;default:El(e)}}function qu(e){var t=e.deletions;if((e.flags&16)!==0){if(t!==null)for(var n=0;n<t.length;n++){var i=t[n];hn=i,hS(i,e)}dS(e)}for(e=e.child;e!==null;){switch(t=e,t.tag){case 0:case 11:case 15:Oa(8,t,t.return),qu(t);break;case 22:n=t.stateNode,n._visibility&2&&(n._visibility&=-3,qu(t));break;default:qu(t)}e=e.sibling}}function hS(e,t){for(;hn!==null;){var n=hn;switch(n.tag){case 0:case 11:case 15:Oa(8,n,t);break;case 23:case 22:if(n.memoizedState!==null&&n.memoizedState.cachePool!==null){var i=n.memoizedState.cachePool.pool;i!=null&&i.refCount++}break;case 24:hc(n.memoizedState.cache)}if(i=n.child,i!==null)i.return=n,hn=i;else t:for(n=e;hn!==null;){i=hn;var s=i.sibling,a=i.return;if(nS(i),i===n){hn=null;break t}if(s!==null){s.return=a,hn=s;break t}hn=a}}}var ZT={getCacheForType:function(e){var t=Sn($e),n=t.data.get(e);return n===void 0&&(n=e(),t.data.set(e,n)),n},cacheSignal:function(){return Sn($e).controller.signal}},KT=typeof WeakMap=="function"?WeakMap:Map,he=0,Ae=null,se=null,oe=0,ye=0,ii=null,va=!1,Uo=!1,Fg=!1,zs=0,Ke=0,Ua=0,fr=0,yd=0,oi=0,bo=0,Vl=null,Kn=null,Dm=!1,kd=0,pS=0,bd=1/0,Sd=null,Ta=null,Ye=0,ki=null,yr=null,cs=0,Lm=0,Om=null,mS=null,po=null,mo=null,go=null,Xl=0,Yu=null;function di(){return(he&2)!==0&&oe!==0?oe&-oe:Ht.T!==null?zg():_y()}function gS(){if(oi===0)if((oe&536870912)===0||$t){var e=mu;mu<<=1,(mu&3932160)===0&&(mu=262144),oi=e}else oi=536870912;return e=Tn.current,e!==null&&(e.flags|=32),oi}function So(e,t){if(t!=null){var n=e.stateNode,i=n.ref;i===null&&(i=n.ref=FS(Is(e.memoizedProps,n))),mo===null&&(mo=[]),mo.push(t.bind(null,i))}}function jn(e,t,n){(e===Ae&&(ye===2||ye===9)||e.cancelPendingCommit!==null)&&(Mo(e,0),xa(e,oe,oi,!1)),uc(e,n),((he&2)===0||e!==Ae)&&(e===Ae&&((he&2)===0&&(fr|=n),Ke===4&&xa(e,oe,oi,!1)),fs(e))}function vS(e,t,n){if((he&6)!==0)throw Error(tt(327));var i=!n&&(t&127)===0&&(t&e.expiredLanes)===0||cc(e,t),s=i?jT(e,t):Dp(e,t,!0),a=i;do{if(s===0){Uo&&!i&&xa(e,t,0,!1);break}else{if(n=e.current.alternate,a&&!JT(n)){s=Dp(e,t,!1),a=!1;continue}if(s===2){if(a=t,e.errorRecoveryDisabledLanes&a)var r=0;else r=e.pendingLanes&-536870913,r=r!==0?r:r&536870912?536870912:0;if(r!==0){t=r;t:{var o=e;s=Vl;var l=o.current.memoizedState.isDehydrated;if(l&&(Mo(o,r).flags|=256),r=Dp(o,r,!1),r!==2&&r!==6){if(Fg&&!l){o.errorRecoveryDisabledLanes|=a,fr|=a,s=4;break t}a=Kn,Kn=s,a!==null&&(Kn===null?Kn=a:Kn.push.apply(Kn,a))}s=r}if(a=!1,s!==2)continue}}if(s===1){Mo(e,0),xa(e,t,0,!0);break}t:{switch(i=e,a=s,a){case 0:case 1:throw Error(tt(345));case 4:if((t&4194048)!==t&&(t&62914560)!==t)break;case 6:xa(i,t,oi,!va);break t;case 2:Kn=null;break;case 3:case 5:break;default:throw Error(tt(329))}if((t&62914560)===t&&(s=kd+300-li(),10<s)){if(xa(i,t,oi,!va),Cd(i,0,!0)!==0)break t;cs=t,i.timeoutHandle=Gg(E_.bind(null,i,n,Kn,Sd,Dm,t,oi,fr,bo,va,a,"Throttled",-0,0),s);break t}E_(i,n,Kn,Sd,Dm,t,oi,fr,bo,va,a,null,-0,0)}}break}while(!0);fs(e)}function E_(e,t,n,i,s,a,r,o,l,c,f,p,d,h){e.timeoutHandle=-1;var x=t.subtreeFlags,b=(a&335544064)===a;if(p=null,(b||x&8192||(x&16785408)===16785408)&&(p={stylesheets:null,count:0,imgCount:0,imgBytes:0,suspenseyImages:[],waitingForImages:!0,waitingForViewTransition:!1,unsuspend:as},ri=null,uS(t,a,p),b&&(x=p,b=e.containerInfo,b=(b.nodeType===9?b:b.ownerDocument).__reactViewTransition,b!=null&&(x.count++,x.waitingForViewTransition=!0,x=sc.bind(x),b.finished.then(x,x))),x=(a&62914560)===a?kd-li():(a&4194048)===a?pS-li():0,x=jA(p,x),x!==null)){cs=a,e.cancelPendingCommit=x(T_.bind(null,e,t,a,n,i,s,r,o,l,c,f,p,null,d,h)),xa(e,a,r,!c);return}T_(e,t,a,n,i,s,r,o,l,c,f,p)}function JT(e){for(var t=e;;){var n=t.tag;if((n===0||n===11||n===15)&&t.flags&16384&&(n=t.updateQueue,n!==null&&(n=n.stores,n!==null)))for(var i=0;i<n.length;i++){var s=n[i],a=s.getSnapshot;s=s.value;try{if(!fi(a(),s))return!1}catch{return!1}}if(n=t.child,t.subtreeFlags&16384&&n!==null)n.return=t,t=n;else{if(t===e)break;for(;t.sibling===null;){if(t.return===null||t.return===e)return!0;t=t.return}t.sibling.return=t.return,t=t.sibling}}return!0}function xa(e,t,n,i){t=py(e,t),t&=~yd,t&=~fr,e.suspendedLanes|=t,e.pingedLanes&=~t,i&&(e.warmLanes|=t),i=e.expirationTimes;for(var s=t;0<s;){var a=31-ui(s),r=1<<a;i[a]=-1,s&=~r}n!==0&&gy(e,n,t)}function Vd(){return(he&6)===0?(gc(0,!1),!1):!0}function Bg(){if(se!==null){if(ye===0)var e=se.return;else e=se,Ds=wr=null,bg(e),uo=null,Ql=0,e=se;for(;e!==null;)Wb(e.alternate,e),e=e.return;se=null}}function Mo(e,t){var n=e.timeoutHandle;return n!==-1&&(e.timeoutHandle=-1,xA(n)),n=e.cancelPendingCommit,n!==null&&(e.cancelPendingCommit=null,n()),cs=0,Bg(),Ae=e,se=n=Ls(e.current,null),oe=t,ye=0,ii=null,va=!1,Uo=cc(e,t),Fg=!1,bo=oi=yd=fr=Ua=Ke=0,Kn=Vl=null,Dm=!1,zs=py(e,t),Od(),n}function xS(e,t){Yt=null,Ht.H=pd,t===Lo||t===Pd?(t=Qx(),ye=3):t===hg?(t=Qx(),ye=4):ye=t===Rg?8:t!==null&&typeof t=="object"&&typeof t.then=="function"?6:1,ii=t,se===null&&(Ke=1,md(e,Ai(t,e.current)))}function _S(){var e=Tn.current;return e===null?!0:(oe&4194048)===oe?Ln===null:(oe&62914560)===oe||(oe&536870912)!==0?e===Ln:!1}function yS(){var e=Ht.H;return Ht.H=pd,e===null?pd:e}function bS(){var e=Ht.A;return Ht.A=ZT,e}function Md(){Ke=4,va||(oe&4194048)!==oe&&Tn.current!==null||(Uo=!0),(Ua&134217727)===0&&(fr&134217727)===0||Ae===null||xa(Ae,oe,oi,!1)}function Dp(e,t,n){var i=he;he|=2;var s=yS(),a=bS();(Ae!==e||oe!==t)&&(Sd=null,Mo(e,t)),t=!1;var r=Ke;t:do try{if(ye!==0&&se!==null){var o=se,l=ii;switch(ye){case 8:Bg(),r=6;break t;case 3:case 2:case 9:case 6:Tn.current===null&&(t=!0);var c=ye;if(ye=0,ii=null,ao(e,o,l,c),n&&Uo){r=0;break t}break;default:c=ye,ye=0,ii=null,ao(e,o,l,c)}}QT(),r=Ke;break}catch(f){xS(e,f)}while(!0);return t&&e.shellSuspendCounter++,Ds=wr=null,he=i,Ht.H=s,Ht.A=a,se===null&&(Ae=null,oe=0,Od()),r}function QT(){for(;se!==null;)SS(se)}function jT(e,t){var n=he;he|=2;var i=yS(),s=bS();Ae!==e||oe!==t?(Sd=null,bd=li()+500,Mo(e,t)):Uo=cc(e,t);t:do try{if(ye!==0&&se!==null){t=se;var a=ii;e:switch(ye){case 1:ye=0,ii=null,ao(e,t,a,1);break;case 2:case 9:if(Jx(a)){ye=0,ii=null,w_(t);break}t=function(){ye!==2&&ye!==9||Ae!==e||(ye=7),fs(e)},a.then(t,t);break t;case 3:ye=7;break t;case 4:ye=5;break t;case 7:Jx(a)?(ye=0,ii=null,w_(t)):(ye=0,ii=null,ao(e,t,a,7));break;case 5:var r=null;switch(se.tag){case 26:r=se.memoizedState;case 5:case 27:var o=se;if(r?YS(r):o.stateNode.complete){ye=0,ii=null;var l=o.sibling;if(l!==null)se=l;else{var c=o.return;c!==null?(se=c,Xd(c)):se=null}break e}}ye=0,ii=null,ao(e,t,a,5);break;case 6:ye=0,ii=null,ao(e,t,a,6);break;case 8:Bg(),Ke=6;break t;default:throw Error(tt(462))}}$T();break}catch(f){xS(e,f)}while(!0);return Ds=wr=null,Ht.H=i,Ht.A=s,he=n,se!==null?0:(Ae=null,oe=0,Od(),Ke)}function $T(){for(;se!==null&&!gw();)SS(se)}function SS(e){var t=Xb(e.alternate,e,zs);e.memoizedProps=e.pendingProps,t===null?Xd(e):se=t}function w_(e){var t=e,n=t.alternate;switch(t.tag){case 15:case 0:t=h_(n,t,t.pendingProps,t.type,void 0,oe);break;case 11:t=h_(n,t,t.pendingProps,t.type.render,t.ref,oe);break;case 5:bg(t);var i=t;i===mn&&($t?(od(i),i.tag===5&&i.stateNode!=null&&(Ie=i.stateNode)):(od(i),$t=!0));default:Wb(n,t),t=se=qy(t,zs),t=Xb(n,t,zs)}e.memoizedProps=e.pendingProps,t===null?Xd(e):se=t}function ao(e,t,n,i){Ds=wr=null,bg(t),uo=null,Ql=0;var s=t.return;try{if(HT(e,s,t,n,oe)){Ke=1,md(e,Ai(n,e.current)),se=null;return}}catch(a){if(s!==null)throw se=s,a;Ke=1,md(e,Ai(n,e.current)),se=null;return}t.flags&32768?($t||i===1?e=!0:Uo||(oe&536870912)!==0?e=!1:(va=e=!0,(i===2||i===9||i===3||i===6)&&(i=Tn.current,i!==null&&i.tag===13&&(i.flags|=16384))),MS(t,e)):Xd(t)}function Xd(e){var t=e;do{if((t.flags&32768)!==0){MS(t,va);return}e=t.return;var n=XT(t.alternate,t,zs);if(n!==null){se=n;return}if(t=t.sibling,t!==null){se=t;return}se=t=e}while(t!==null);Ke===0&&(Ke=5)}function MS(e,t){do{var n=WT(e.alternate,e);if(n!==null){n.flags&=32767,se=n;return}if(n=e.return,n!==null&&(n.flags|=32768,n.subtreeFlags=0,n.deletions=null),!t&&(e=e.sibling,e!==null)){se=e;return}se=e=n}while(e!==null);Ke=6,se=null}function T_(e,t,n,i,s,a,r,o,l,c,f,p){e.cancelPendingCommit=null;do Wd();while(Ye!==0);if((he&6)!==0)throw Error(tt(327));if(t!==null){if(t===e.current)throw Error(tt(177));e===Ae&&(se=Ae=null,oe=0),yr=t,ki=e,cs=n,Om=s,mS=i,tA(e,t,n,r,o,l,p)}}function tA(e,t,n,i,s,a,r){var o=t.lanes|t.childLanes;if(Lm=o,o|=og,Tw(e,n,o,i,s,a),mo=null,(n&335544064)===n?(go=CT(e),i=10262):(go=null,i=10256),(t.subtreeFlags&i)!==0||(t.flags&i)!==0?(e.callbackNode=null,e.callbackPriority=0,rA(nd,function(){return Fm(),null})):(e.callbackNode=null,e.callbackPriority=0),xd=!1,i=(t.flags&13878)!==0,(t.subtreeFlags&13878)!==0||i){i=Ht.T,Ht.T=null,s=pe.p,pe.p=2,a=he,he|=4;try{qT(e,t,n)}finally{he=a,pe.p=s,Ht.T=i}}Ye=1,xd?po=EA(r,e.containerInfo,go,Um,Im,nA,Pm,Fm,eA,null,null):(Um(),Im(),Pm())}function eA(e){if(Ye!==0){var t=ki.onRecoverableError;t(e,{componentStack:null})}}function nA(){Ye===3&&(Ye=0,lS(yr,ki),Ye=4)}function Um(){if(Ye===1){Ye=0;var e=ki,t=yr,n=cs,i=(t.flags&13878)!==0;if((t.subtreeFlags&13878)!==0||i){i=Ht.T,Ht.T=null;var s=pe.p;pe.p=2;var a=he;he|=4;try{Dl=_d=!1,rS(t,e,n),n=Gm;var r=By(e.containerInfo),o=n.focusedElem,l=n.selectionRange;if(r!==o&&o&&o.ownerDocument&&Fy(o.ownerDocument.documentElement,o)){if(l!==null&&rg(o)){var c=l.start,f=l.end;if(f===void 0&&(f=c),"selectionStart"in o)o.selectionStart=c,o.selectionEnd=Math.min(f,o.value.length);else{var p=o.ownerDocument||document,d=p&&p.defaultView||window;if(d.getSelection){var h=d.getSelection(),x=o.textContent.length,b=Math.min(l.start,x),g=l.end===void 0?b:Math.min(l.end,x);!h.extend&&b>g&&(r=g,g=b,b=r);var u=kx(o,b),m=kx(o,g);if(u&&m&&(h.rangeCount!==1||h.anchorNode!==u.node||h.anchorOffset!==u.offset||h.focusNode!==m.node||h.focusOffset!==m.offset)){var _=p.createRange();_.setStart(u.node,u.offset),h.removeAllRanges(),b>g?(h.addRange(_),h.extend(m.node,m.offset)):(_.setEnd(m.node,m.offset),h.addRange(_))}}}}for(p=[],h=o;h=h.parentNode;)h.nodeType===1&&p.push({element:h,left:h.scrollLeft,top:h.scrollTop});for(typeof o.focus=="function"&&o.focus(),o=0;o<p.length;o++){var y=p[o];y.element.scrollLeft=y.left,y.element.scrollTop=y.top}}Co=!!Hm,Gm=Hm=null}finally{he=a,pe.p=s,Ht.T=i}}e.current=t,Ye=2}}function Im(){if(Ye===2){Ye=0;var e=ki,t=yr,n=(t.flags&8772)!==0;if((t.subtreeFlags&8772)!==0||n){n=Ht.T,Ht.T=null;var i=pe.p;pe.p=2;var s=he;he|=4;try{tS(e,t.alternate,t)}finally{he=s,pe.p=i,Ht.T=n}}Ye=3}}function Pm(){if(Ye===4||Ye===3){Ye=0;var e=po;po=null,vw();var t=ki,n=yr,i=cs,s=mS,a=(i&335544064)===i?10262:10256;if((n.subtreeFlags&a)!==0||(n.flags&a)!==0?Ye=5:(Ye=0,yr=ki=null,ES(t,t.pendingLanes)),a=t.pendingLanes,a===0&&(Ta=null),tg(i),n=n.stateNode,ci&&typeof ci.onCommitFiberRoot=="function")try{ci.onCommitFiberRoot(lc,n,void 0,(n.current.flags&128)===128)}catch{}if(s!==null){n=Ht.T,a=pe.p,pe.p=2,Ht.T=null;try{for(var r=t.onRecoverableError,o=0;o<s.length;o++){var l=s[o];r(l.value,{componentStack:l.stack})}}finally{Ht.T=n,pe.p=a}}if(s=mo,r=go,go=null,s!==null&&(mo=null,r===null&&(r=[]),e!==null))for(l=0;l<s.length;l++)n=(0,s[l])(r),n!==void 0&&e.finished.finally(n);(cs&3)!==0&&Wd(),fs(t),a=t.pendingLanes,(i&261930)!==0&&(a&42)!==0?t===Yu?Xl++:(Xl=0,Yu=t):(Xl=0,Yu=null),gc(0,!1)}}function ES(e,t){(e.pooledCacheLanes&=t)===0&&(t=e.pooledCache,t!=null&&(e.pooledCache=null,hc(t)))}function Wd(){return po!==null&&(po.skipTransition(),po=null),Um(),Im(),Pm(),Fm()}function Fm(){if(Ye!==5)return!1;var e=ki,t=Lm;Lm=0;var n=tg(cs),i=Ht.T,s=pe.p;try{pe.p=32>n?32:n,Ht.T=null,n=Om,Om=null;var a=ki,r=cs;if(Ye=0,yr=ki=null,cs=0,(he&6)!==0)throw Error(tt(331));var o=he;if(he|=4,fS(a.current),cS(a,a.current,r,n),he=o,gc(0,!1),ci&&typeof ci.onPostCommitFiberRoot=="function")try{ci.onPostCommitFiberRoot(lc,a)}catch{}return!0}finally{pe.p=s,Ht.T=i,ES(e,t)}}function A_(e,t,n){t=Ai(n,t),t=gm(e.stateNode,t,2),e=Ma(e,t,2),e!==null&&(uc(e,2),fs(e))}function Se(e,t,n){if(e.tag===3)A_(e,e,n);else for(;t!==null;){if(t.tag===3){A_(t,e,n);break}else if(t.tag===1){var i=t.stateNode;if(typeof t.type.getDerivedStateFromError=="function"||typeof i.componentDidCatch=="function"&&(Ta===null||!Ta.has(i))){e=Ai(n,e),n=zb(2),i=Ma(t,n,2),i!==null&&(Hb(n,i,t,e),uc(i,2),fs(i));break}}t=t.return}}function Lp(e,t,n){var i=e.pingCache;if(i===null){i=e.pingCache=new KT;var s=new Set;i.set(t,s)}else s=i.get(t),s===void 0&&(s=new Set,i.set(t,s));s.has(n)||(Fg=!0,s.add(n),e=iA.bind(null,e,t,n),t.then(e,e))}function iA(e,t,n){var i=e.pingCache;i!==null&&i.delete(t),e.pingedLanes|=e.suspendedLanes&n,e.warmLanes&=~n,Ae===e&&(oe&n)===n&&((Ke===4||Ke===3&&(oe&62914560)===oe&&300>li()-kd)&&(he&2)===0?Mo(e,0):yd|=n,bo===oe&&(bo=0)),fs(e)}function wS(e,t){t===0&&(t=my()),e=Er(e,t),e!==null&&(uc(e,t),fs(e))}function sA(e){var t=e.memoizedState,n=0;t!==null&&(n=t.retryLane),wS(e,n)}function aA(e,t){var n=0;switch(e.tag){case 31:case 13:var i=e.stateNode,s=e.memoizedState;s!==null&&(n=s.retryLane);break;case 19:i=e.stateNode;break;case 22:i=e.stateNode._retryCache;break;default:throw Error(tt(314))}i!==null&&i.delete(t),wS(e,n)}function rA(e,t){return jm(e,t)}var Eo=null,Yr=null,Bm=!1,Ed=!1,Op=!1,_a=0;function fs(e){e!==Yr&&e.next===null&&(Yr===null?Eo=Yr=e:Yr=Yr.next=e),Ed=!0,Bm||(Bm=!0,lA())}function gc(e,t){if(!Op&&Ed){Op=!0;do for(var n=!1,i=Eo;i!==null;){if(!t)if(e!==0){var s=i.pendingLanes;if(s===0)var a=0;else{var r=i.suspendedLanes,o=i.pingedLanes;a=(1<<31-ui(42|e)+1)-1,a&=s&~(r&~o),a=a&201326741?a&201326741|1:a?a|2:0}a!==0&&(n=!0,C_(i,a))}else a=oe,a=Cd(i,i===Ae?a:0,i.cancelPendingCommit!==null||i.timeoutHandle!==-1),(a&3)===0||cc(i,a)||(n=!0,C_(i,a));i=i.next}while(n);Op=!1}}function oA(){TS()}function TS(){Ed=Bm=!1;var e=0;_a!==0&&vA()&&(e=_a);for(var t=li(),n=null,i=Eo;i!==null;){var s=i.next,a=AS(i,t);a===0?(i.next=null,n===null?Eo=s:n.next=s,s===null&&(Yr=n)):(n=i,(e!==0||(a&3)!==0)&&(Ed=!0)),i=s}Ye!==0&&Ye!==5||gc(e,!1),_a!==0&&(_a=0)}function AS(e,t){for(var n=e.suspendedLanes,i=e.pingedLanes,s=e.expirationTimes,a=e.pendingLanes&-62914561;0<a;){var r=31-ui(a),o=1<<r,l=s[r];l===-1?((o&n)===0||(o&i)!==0)&&(s[r]=ww(o,t)):l<=t&&(e.expiredLanes|=o),a&=~o}if(t=Ae,n=oe,n=Cd(e,e===t?n:0,e.cancelPendingCommit!==null||e.timeoutHandle!==-1),i=e.callbackNode,n===0||e===t&&(ye===2||ye===9)||e.cancelPendingCommit!==null)return i!==null&&i!==null&&dp(i),e.callbackNode=null,e.callbackPriority=0;if((n&3)===0||cc(e,n)){if(t=n&-n,t===e.callbackPriority)return t;switch(i!==null&&dp(i),tg(n)){case 2:case 8:n=fy;break;case 32:n=nd;break;case 268435456:n=hy;break;default:n=nd}return i=CS.bind(null,e),n=jm(n,i),e.callbackPriority=t,e.callbackNode=n,t}return i!==null&&i!==null&&dp(i),e.callbackPriority=2,e.callbackNode=null,2}function CS(e,t){if(Ye!==0&&Ye!==5)return e.callbackNode=null,e.callbackPriority=0,null;var n=e.callbackNode;if(Wd()&&e.callbackNode!==n)return null;var i=oe;return i=Cd(e,e===Ae?i:0,e.cancelPendingCommit!==null||e.timeoutHandle!==-1),i===0?null:(vS(e,i,t),AS(e,li()),e.callbackNode!=null&&e.callbackNode===n?CS.bind(null,e):null)}function C_(e,t){if(Wd())return null;vS(e,t,!0)}function lA(){_A(function(){(he&6)!==0?jm(dy,oA):TS()})}function zg(){if(_a===0){var e=gr;e===0&&(e=pu,pu<<=1,(pu&261888)===0&&(pu=256)),_a=e}return _a}function R_(e){return e==null||typeof e=="symbol"||typeof e=="boolean"?null:typeof e=="function"?e:Iu(e)}function cA(e,t,n,i,s){if(t==="submit"&&n&&n.stateNode===s){var a=R_((s[ti]||null).action),r=i.submitter;r&&(t=(t=r[ti]||null)?R_(t.formAction):r.getAttribute("formAction"),t!==null&&(a=t,r=null));var o=new Nd("action","action",null,i,s);e.push({event:o,listeners:[{instance:null,listener:function(){if(i.defaultPrevented){if(_a!==0){var l=new FormData(s,r);pm(n,{pending:!0,data:l,method:s.method,action:a},null,l)}}else typeof a=="function"&&(o.preventDefault(),l=new FormData(s,r),pm(n,{pending:!0,data:l,method:s.method,action:a},a,l))},currentTarget:s}]})}}for(Ru=0;Ru<im.length;Ru++)Nu=im[Ru],N_=Nu.toLowerCase(),D_=Nu[0].toUpperCase()+Nu.slice(1),Vi(N_,"on"+D_);var Nu,N_,D_,Ru;Vi(Hy,"onAnimationEnd");Vi(Gy,"onAnimationIteration");Vi(ky,"onAnimationStart");Vi("dblclick","onDoubleClick");Vi("focusin","onFocus");Vi("focusout","onBlur");Vi(yT,"onTransitionRun");Vi(bT,"onTransitionStart");Vi(ST,"onTransitionCancel");Vi(Vy,"onTransitionEnd");xo("onMouseEnter",["mouseout","mouseover"]);xo("onMouseLeave",["mouseout","mouseover"]);xo("onPointerEnter",["pointerout","pointerover"]);xo("onPointerLeave",["pointerout","pointerover"]);Sr("onChange","change click focusin focusout input keydown keyup selectionchange".split(" "));Sr("onSelect","focusout contextmenu dragend focusin keydown keyup mousedown mouseup selectionchange".split(" "));Sr("onBeforeInput",["compositionend","keypress","textInput","paste"]);Sr("onCompositionEnd","compositionend focusout keydown keypress keyup mousedown".split(" "));Sr("onCompositionStart","compositionstart focusout keydown keypress keyup mousedown".split(" "));Sr("onCompositionUpdate","compositionupdate focusout keydown keypress keyup mousedown".split(" "));var tc="abort canplay canplaythrough durationchange emptied encrypted ended error loadeddata loadedmetadata loadstart pause play playing progress ratechange resize seeked seeking stalled suspend timeupdate volumechange waiting".split(" "),uA=new Set("beforetoggle cancel close invalid load scroll scrollend toggle".split(" ").concat(tc));function RS(e,t){t=(t&4)!==0;for(var n=0;n<e.length;n++){var i=e[n],s=i.event;i=i.listeners;t:{var a=void 0;if(t)for(var r=i.length-1;0<=r;r--){var o=i[r],l=o.instance,c=o.currentTarget;if(o=o.listener,l!==a&&s.isPropagationStopped())break t;a=o,s.currentTarget=c;try{a(s)}catch(f){sd(f)}s.currentTarget=null,a=l}else for(r=0;r<i.length;r++){if(o=i[r],l=o.instance,c=o.currentTarget,o=o.listener,l!==a&&s.isPropagationStopped())break t;a=o,s.currentTarget=c;try{a(s)}catch(f){sd(f)}s.currentTarget=null,a=l}}}}function ie(e,t){var n=t[wx];n===void 0&&(n=t[wx]=new Set);var i=e+"__bubble";n.has(i)||(NS(t,e,2,!1),n.add(i))}function Up(e,t,n){var i=0;t&&(i|=4),NS(n,e,i,t)}var Du="_reactListening"+Math.random().toString(36).slice(2);function Hg(e){if(!e[Du]){e[Du]=!0,by.forEach(function(n){n!=="selectionchange"&&(uA.has(n)||Up(n,!1,e),Up(n,!0,e))});var t=e.nodeType===9?e:e.ownerDocument;t===null||t[Du]||(t[Du]=!0,Up("selectionchange",!1,t))}}function NS(e,t,n,i){switch(t1(t)){case 2:var s=nC;break;case 8:s=iC;break;default:s=Yg}n=s.bind(null,t,n,e),s=void 0,!$p||t!=="touchstart"&&t!=="touchmove"&&t!=="wheel"||(s=!0),i?s!==void 0?e.addEventListener(t,n,{capture:!0,passive:s}):e.addEventListener(t,n,!0):s!==void 0?e.addEventListener(t,n,{passive:s}):e.addEventListener(t,n,!1)}function Ip(e,t,n,i,s){var a=i;if((t&1)===0&&(t&2)===0&&i!==null)t:for(;;){if(i===null)return;var r=i.tag;if(r===3||r===4){var o=i.stateNode.containerInfo;if(o===s)break;if(r===4)for(r=i.return;r!==null;){var l=r.tag;if((l===3||l===4)&&r.stateNode.containerInfo===s)return;r=r.return}for(;o!==null;){if(r=rr(o),r===null)return;if(l=r.tag,l===5||l===6||l===26||l===27){i=a=r;continue t}o=o.parentNode}}i=i.return}Ry(function(){var c=a,f=ng(n),p=[];t:{var d=Xy.get(e);if(d!==void 0){var h=Nd,x=e;switch(e){case"keypress":if(Fu(n)===0)break t;case"keydown":case"keyup":h=Jw;break;case"focusin":x="focus",h=vp;break;case"focusout":x="blur",h=vp;break;case"beforeblur":case"afterblur":h=vp;break;case"click":if(n.button===2)break t;case"auxclick":case"dblclick":case"mousedown":case"mousemove":case"mouseup":case"mouseout":case"mouseover":case"contextmenu":h=Ox;break;case"drag":case"dragend":case"dragenter":case"dragexit":case"dragleave":case"dragover":case"dragstart":case"drop":h=Bw;break;case"touchcancel":case"touchend":case"touchmove":case"touchstart":h=eT;break;case Hy:case Gy:case ky:h=Gw;break;case Vy:h=iT;break;case"scroll":case"scrollend":h=Pw;break;case"wheel":h=aT;break;case"copy":case"cut":case"paste":h=Vw;break;case"gotpointercapture":case"lostpointercapture":case"pointercancel":case"pointerdown":case"pointermove":case"pointerout":case"pointerover":case"pointerup":h=Ix;break;case"submit":h=$w;break;case"toggle":case"beforetoggle":h=oT}var b=(t&4)!==0,g=!b&&(e==="scroll"||e==="scrollend"),u=b?d!==null?d+"Capture":null:d;b=[];for(var m=c,_;m!==null;){var y=m;if(_=y.stateNode,y=y.tag,y!==5&&y!==26&&y!==27||_===null||u===null||(y=ql(m,u),y!=null&&b.push(ec(m,y,_))),g)break;m=m.return}0<b.length&&(d=new h(d,x,null,n,f),p.push({event:d,listeners:b}))}}if((t&7)===0){t:{if(h=e==="mouseover"||e==="pointerover",d=e==="mouseout"||e==="pointerout",h&&n!==jp&&(x=n.relatedTarget||n.fromElement)&&(rr(x)||x[No]))break t;(d||h)&&(x=f.window===f?f:(h=f.ownerDocument)?h.defaultView||h.parentWindow:window,d?(h=n.relatedTarget||n.toElement,d=c,h=h?rr(h):null,h!==null&&(g=oc(h),b=h.tag,h!==g||b!==5&&b!==27&&b!==6)&&(h=null)):(d=null,h=c),d!==h&&(b=Ox,y="onMouseLeave",u="onMouseEnter",m="mouse",(e==="pointerout"||e==="pointerover")&&(b=Ix,y="onPointerLeave",u="onPointerEnter",m="pointer"),g=d==null?x:Rl(d),_=h==null?x:Rl(h),x=new b(y,m+"leave",d,n,f),x.target=g,x.relatedTarget=_,y=null,rr(f)===c&&(b=new b(u,m+"enter",h,n,f),b.target=_,b.relatedTarget=g,y=b),g=y,b=d&&h?Hp(d,h,dA):null,d!==null&&L_(p,x,d,b,!1),h!==null&&g!==null&&L_(p,g,h,b,!0)))}t:{if(d=c?Rl(c):window,h=d.nodeName&&d.nodeName.toLowerCase(),h==="select"||h==="input"&&d.type==="file")var T=zx;else if(Bx(d))if(Iy)T=vT;else{T=mT;var A=pT}else h=d.nodeName,!h||h.toLowerCase()!=="input"||d.type!=="checkbox"&&d.type!=="radio"?c&&eg(c.elementType)&&(T=zx):T=gT;if(T&&(T=T(e,c))){Uy(p,T,n,f);break t}A&&A(e,d,c)}switch(A=c?Rl(c):window,e){case"focusin":(Bx(A)||A.contentEditable==="true")&&($r=A,em=c,Ul=null);break;case"focusout":Ul=em=$r=null;break;case"mousedown":nm=!0;break;case"contextmenu":case"mouseup":case"dragend":nm=!1,Vx(p,n,f);break;case"selectionchange":if(_T)break;case"keydown":case"keyup":Vx(p,n,f)}var v;if(ag)t:{switch(e){case"compositionstart":var S="onCompositionStart";break t;case"compositionend":S="onCompositionEnd";break t;case"compositionupdate":S="onCompositionUpdate";break t}S=void 0}else jr?Ly(e,n)&&(S="onCompositionEnd"):e==="keydown"&&n.keyCode===229&&(S="onCompositionStart");S&&(Dy&&n.locale!=="ko"&&(jr||S!=="onCompositionStart"?S==="onCompositionEnd"&&jr&&(v=Ny()):(ma=f,ig="value"in ma?ma.value:ma.textContent,jr=!0)),A=wd(c,S),0<A.length&&(S=new Ux(S,e,null,n,f),p.push({event:S,listeners:A}),v?S.data=v:(v=Oy(n),v!==null&&(S.data=v)))),(v=cT?uT(e,n):dT(e,n))&&(S=wd(c,"onBeforeInput"),0<S.length&&(A=new Ux("onBeforeInput","beforeinput",null,n,f),p.push({event:A,listeners:S}),A.data=v)),cA(p,e,c,n,f)}RS(p,t)})}function ec(e,t,n){return{instance:e,listener:t,currentTarget:n}}function wd(e,t){for(var n=t+"Capture",i=[];e!==null;){var s=e,a=s.stateNode;if(s=s.tag,s!==5&&s!==26&&s!==27||a===null||(s=ql(e,n),s!=null&&i.unshift(ec(e,s,a)),s=ql(e,t),s!=null&&i.push(ec(e,s,a))),e.tag===3)return i;e=e.return}return[]}function dA(e){if(e===null)return null;do e=e.return;while(e&&e.tag!==5&&e.tag!==27);return e||null}function L_(e,t,n,i,s){for(var a=t._reactName,r=[];n!==null&&n!==i;){var o=n,l=o.alternate,c=o.stateNode;if(o=o.tag,l!==null&&l===i)break;o!==5&&o!==26&&o!==27||c===null||(l=c,s?(c=ql(n,a),c!=null&&r.unshift(ec(n,c,l))):s||(c=ql(n,a),c!=null&&r.push(ec(n,c,l)))),n=n.return}r.length!==0&&e.push({event:t,listeners:r})}var fA=/\r\n?/g,hA=/\u0000|\uFFFD/g;function O_(e){return(typeof e=="string"?e:""+e).replace(fA,`
`).replace(hA,"")}function DS(e,t){return t=O_(t),O_(e)===t}function be(e,t,n,i,s,a){switch(n){case"children":if(typeof i=="string")t==="body"||t==="textarea"&&i===""||_o(e,i);else if(typeof i=="number"||typeof i=="bigint")t!=="body"&&_o(e,""+i);else return;break;case"className":vu(e,"class",i);break;case"tabIndex":vu(e,"tabindex",i);break;case"dir":case"role":case"viewBox":case"width":case"height":vu(e,n,i);break;case"style":Cy(e,i,a);return;case"data":if(t!=="object"){vu(e,"data",i);break}case"src":case"href":if(i===""&&(t!=="a"||n!=="href")){e.removeAttribute(n);break}if(i==null||typeof i=="function"||typeof i=="symbol"||typeof i=="boolean"){e.removeAttribute(n);break}i=Iu(i),e.setAttribute(n,i);break;case"action":case"formAction":if(typeof i=="function"){e.setAttribute(n,"javascript:throw new Error('A React form was unexpectedly submitted. If you called form.submit() manually, consider using form.requestSubmit() instead. If you\\'re trying to use event.stopPropagation() in a submit event handler, consider also calling event.preventDefault().')");break}else typeof a=="function"&&(n==="formAction"?(t!=="input"&&be(e,t,"name",s.name,s,null),be(e,t,"formEncType",s.formEncType,s,null),be(e,t,"formMethod",s.formMethod,s,null),be(e,t,"formTarget",s.formTarget,s,null)):(be(e,t,"encType",s.encType,s,null),be(e,t,"method",s.method,s,null),be(e,t,"target",s.target,s,null)));if(i==null||typeof i=="symbol"||typeof i=="boolean"){e.removeAttribute(n);break}i=Iu(i),e.setAttribute(n,i);break;case"onClick":i!=null&&(e.onclick=as);return;case"onScroll":i!=null&&ie("scroll",e);return;case"onScrollEnd":i!=null&&ie("scrollend",e);return;case"dangerouslySetInnerHTML":if(i!=null){if(typeof i!="object"||!("__html"in i))throw Error(tt(61));if(n=i.__html,n!=null){if(s.children!=null)throw Error(tt(60));(a!=null?a.__html:void 0)!==n&&(e.innerHTML=n)}}break;case"multiple":e.multiple=i&&typeof i!="function"&&typeof i!="symbol";break;case"muted":e.muted=i&&typeof i!="function"&&typeof i!="symbol";break;case"suppressContentEditableWarning":case"suppressHydrationWarning":case"defaultValue":case"defaultChecked":case"innerHTML":case"ref":break;case"autoFocus":break;case"xlinkHref":if(i==null||typeof i=="function"||typeof i=="boolean"||typeof i=="symbol"){e.removeAttribute("xlink:href");break}n=Iu(i),e.setAttributeNS("http://www.w3.org/1999/xlink","xlink:href",n);break;case"contentEditable":case"spellCheck":case"draggable":case"value":case"autoReverse":case"externalResourcesRequired":case"focusable":case"preserveAlpha":i!=null&&typeof i!="function"&&typeof i!="symbol"?e.setAttribute(n,i):e.removeAttribute(n);break;case"inert":case"allowFullScreen":case"async":case"autoPlay":case"controls":case"credentialless":case"default":case"defer":case"disabled":case"disablePictureInPicture":case"disableRemotePlayback":case"formNoValidate":case"hidden":case"loop":case"noModule":case"noValidate":case"open":case"playsInline":case"readOnly":case"required":case"reversed":case"scoped":case"seamless":case"itemScope":i&&typeof i!="function"&&typeof i!="symbol"?e.setAttribute(n,""):e.removeAttribute(n);break;case"capture":case"download":i===!0?e.setAttribute(n,""):i!==!1&&i!=null&&typeof i!="function"&&typeof i!="symbol"?e.setAttribute(n,i):e.removeAttribute(n);break;case"cols":case"rows":case"size":case"span":i!=null&&typeof i!="function"&&typeof i!="symbol"&&!isNaN(i)&&1<=i?e.setAttribute(n,i):e.removeAttribute(n);break;case"rowSpan":case"start":i==null||typeof i=="function"||typeof i=="symbol"||isNaN(i)?e.removeAttribute(n):e.setAttribute(n,i);break;case"popover":ie("beforetoggle",e),ie("toggle",e),Uu(e,"popover",i);break;case"xlinkActuate":Cs(e,"http://www.w3.org/1999/xlink","xlink:actuate",i);break;case"xlinkArcrole":Cs(e,"http://www.w3.org/1999/xlink","xlink:arcrole",i);break;case"xlinkRole":Cs(e,"http://www.w3.org/1999/xlink","xlink:role",i);break;case"xlinkShow":Cs(e,"http://www.w3.org/1999/xlink","xlink:show",i);break;case"xlinkTitle":Cs(e,"http://www.w3.org/1999/xlink","xlink:title",i);break;case"xlinkType":Cs(e,"http://www.w3.org/1999/xlink","xlink:type",i);break;case"xmlBase":Cs(e,"http://www.w3.org/XML/1998/namespace","xml:base",i);break;case"xmlLang":Cs(e,"http://www.w3.org/XML/1998/namespace","xml:lang",i);break;case"xmlSpace":Cs(e,"http://www.w3.org/XML/1998/namespace","xml:space",i);break;case"is":Uu(e,"is",i);break;case"innerText":case"textContent":return;default:if(!(2<n.length)||n[0]!=="o"&&n[0]!=="O"||n[1]!=="n"&&n[1]!=="N")n=Uw.get(n)||n,Uu(e,n,i);else return}de=!0}function zm(e,t,n,i,s,a){switch(n){case"style":Cy(e,i,a);return;case"dangerouslySetInnerHTML":if(i!=null){if(typeof i!="object"||!("__html"in i))throw Error(tt(61));if(n=i.__html,n!=null){if(s.children!=null)throw Error(tt(60));(a!=null?a.__html:void 0)!==n&&(e.innerHTML=n)}}break;case"children":if(typeof i=="string")_o(e,i);else if(typeof i=="number"||typeof i=="bigint")_o(e,""+i);else return;break;case"onScroll":i!=null&&ie("scroll",e);return;case"onScrollEnd":i!=null&&ie("scrollend",e);return;case"onClick":i!=null&&(e.onclick=as);return;case"suppressContentEditableWarning":case"suppressHydrationWarning":case"innerHTML":case"ref":return;case"innerText":case"textContent":return;default:if(!Sy.hasOwnProperty(n))t:{if(n[0]==="o"&&n[1]==="n"&&(s=n.endsWith("Capture"),a=n.slice(2,s?n.length-7:void 0),t=e[ti]||null,t=t!=null?t[n]:null,typeof t=="function"&&e.removeEventListener(a,t,s),typeof i=="function")){typeof t!="function"&&t!==null&&(n in e?e[n]=null:e.hasAttribute(n)&&e.removeAttribute(n)),e.addEventListener(a,i,s);break t}de=!0,n in e?e[n]=i:i===!0?e.setAttribute(n,""):Uu(e,n,i)}return}de=!0}function wn(e,t,n){switch(t){case"div":case"span":case"svg":case"path":case"a":case"g":case"p":case"li":break;case"img":ie("error",e),ie("load",e);var i=!1,s=!1,a;for(a in n)if(n.hasOwnProperty(a)){var r=n[a];if(r!=null)switch(a){case"src":i=!0;break;case"srcSet":s=!0;break;case"children":case"dangerouslySetInnerHTML":throw Error(tt(137,t));default:be(e,t,a,r,n,null)}}s&&be(e,t,"srcSet",n.srcSet,n,null),i&&be(e,t,"src",n.src,n,null);return;case"input":ie("invalid",e);var o=a=r=s=null,l=null,c=null;for(i in n)if(n.hasOwnProperty(i)){var f=n[i];if(f!=null)switch(i){case"name":s=f;break;case"type":r=f;break;case"checked":l=f;break;case"defaultChecked":c=f;break;case"value":a=f;break;case"defaultValue":o=f;break;case"children":case"dangerouslySetInnerHTML":if(f!=null)throw Error(tt(137,t));break;default:be(e,t,i,f,n,null)}}wy(e,a,o,l,c,r,s,!1);return;case"select":ie("invalid",e),i=r=a=null;for(s in n)if(n.hasOwnProperty(s)&&(o=n[s],o!=null))switch(s){case"value":a=o;break;case"defaultValue":r=o;break;case"multiple":i=o;default:be(e,t,s,o,n,null)}t=a,n=r,e.multiple=!!i,t!=null?oo(e,!!i,t,!1):n!=null&&oo(e,!!i,n,!0);return;case"textarea":ie("invalid",e),a=s=i=null;for(r in n)if(n.hasOwnProperty(r)&&(o=n[r],o!=null))switch(r){case"value":i=o;break;case"defaultValue":s=o;break;case"children":a=o;break;case"dangerouslySetInnerHTML":if(o!=null)throw Error(tt(91));break;default:be(e,t,r,o,n,null)}Ay(e,i,s,a);return;case"option":for(l in n)n.hasOwnProperty(l)&&(i=n[l],i!=null)&&(l==="selected"?e.selected=i&&typeof i!="function"&&typeof i!="symbol":be(e,t,l,i,n,null));return;case"dialog":ie("beforetoggle",e),ie("toggle",e),ie("cancel",e),ie("close",e);break;case"iframe":case"object":ie("load",e);break;case"video":case"audio":for(i=0;i<tc.length;i++)ie(tc[i],e);break;case"image":ie("error",e),ie("load",e);break;case"details":ie("toggle",e);break;case"embed":case"source":case"link":ie("error",e),ie("load",e);case"area":case"base":case"br":case"col":case"hr":case"keygen":case"meta":case"param":case"track":case"wbr":case"menuitem":for(c in n)if(n.hasOwnProperty(c)&&(i=n[c],i!=null))switch(c){case"children":case"dangerouslySetInnerHTML":throw Error(tt(137,t));default:be(e,t,c,i,n,null)}return;default:if(eg(t)){for(f in n)n.hasOwnProperty(f)&&(i=n[f],i!==void 0&&zm(e,t,f,i,n,void 0));return}}for(o in n)n.hasOwnProperty(o)&&(i=n[o],i!=null&&be(e,t,o,i,n,null))}var pA={};function mA(e,t,n,i){switch(t){case"div":case"span":case"svg":case"path":case"a":case"g":case"p":case"li":break;case"input":var s=null,a=null,r=null,o=null,l=null,c=null,f=null;for(h in n){var p=n[h];if(n.hasOwnProperty(h)&&p!=null)switch(h){case"checked":break;case"value":break;case"defaultValue":l=p;default:i.hasOwnProperty(h)||be(e,t,h,null,i,p)}}for(var d in i){var h=i[d];if(p=n[d],i.hasOwnProperty(d)&&(h!=null||p!=null))switch(d){case"type":h!==p&&(de=!0),a=h;break;case"name":h!==p&&(de=!0),s=h;break;case"checked":h!==p&&(de=!0),c=h;break;case"defaultChecked":h!==p&&(de=!0),f=h;break;case"value":h!==p&&(de=!0),r=h;break;case"defaultValue":h!==p&&(de=!0),o=h;break;case"children":case"dangerouslySetInnerHTML":if(h!=null)throw Error(tt(137,t));break;default:h!==p&&be(e,t,d,h,i,p)}}Qp(e,r,o,l,c,f,a,s);return;case"select":h=r=o=d=null;for(a in n)if(l=n[a],n.hasOwnProperty(a)&&l!=null)switch(a){case"value":break;case"multiple":h=l;default:i.hasOwnProperty(a)||be(e,t,a,null,i,l)}for(s in i)if(a=i[s],l=n[s],i.hasOwnProperty(s)&&(a!=null||l!=null))switch(s){case"value":a!==l&&(de=!0),d=a;break;case"defaultValue":a!==l&&(de=!0),o=a;break;case"multiple":a!==l&&(de=!0),r=a;default:a!==l&&be(e,t,s,a,i,l)}t=o,n=r,i=h,d!=null?oo(e,!!n,d,!1):!!i!=!!n&&(t!=null?oo(e,!!n,t,!0):oo(e,!!n,n?[]:"",!1));return;case"textarea":h=d=null;for(o in n)if(s=n[o],n.hasOwnProperty(o)&&s!=null&&!i.hasOwnProperty(o))switch(o){case"value":break;case"children":break;default:be(e,t,o,null,i,s)}for(r in i)if(s=i[r],a=n[r],i.hasOwnProperty(r)&&(s!=null||a!=null))switch(r){case"value":s!==a&&(de=!0),d=s;break;case"defaultValue":s!==a&&(de=!0),h=s;break;case"children":break;case"dangerouslySetInnerHTML":if(s!=null)throw Error(tt(91));break;default:s!==a&&be(e,t,r,s,i,a)}Ty(e,d,h);return;case"option":for(var x in n)d=n[x],n.hasOwnProperty(x)&&d!=null&&!i.hasOwnProperty(x)&&(x==="selected"?e.selected=!1:be(e,t,x,null,i,d));for(l in i)d=i[l],h=n[l],i.hasOwnProperty(l)&&d!==h&&(d!=null||h!=null)&&(l==="selected"?(d!==h&&(de=!0),e.selected=d&&typeof d!="function"&&typeof d!="symbol"):be(e,t,l,d,i,h));return;case"img":case"link":case"area":case"base":case"br":case"col":case"embed":case"hr":case"keygen":case"meta":case"param":case"source":case"track":case"wbr":case"menuitem":for(var b in n)d=n[b],n.hasOwnProperty(b)&&d!=null&&!i.hasOwnProperty(b)&&be(e,t,b,null,i,d);for(c in i)if(d=i[c],h=n[c],i.hasOwnProperty(c)&&d!==h&&(d!=null||h!=null))switch(c){case"children":case"dangerouslySetInnerHTML":if(d!=null)throw Error(tt(137,t));break;default:be(e,t,c,d,i,h)}return;default:if(eg(t)){for(var g in n)d=n[g],n.hasOwnProperty(g)&&d!==void 0&&!i.hasOwnProperty(g)&&zm(e,t,g,void 0,i,d);for(f in i)d=i[f],h=n[f],!i.hasOwnProperty(f)||d===h||d===void 0&&h===void 0||zm(e,t,f,d,i,h);return}}for(var u in n)d=n[u],n.hasOwnProperty(u)&&d!=null&&!i.hasOwnProperty(u)&&be(e,t,u,null,i,d);for(p in i)d=i[p],h=n[p],!i.hasOwnProperty(p)||d===h||d==null&&h==null||be(e,t,p,d,i,h)}function U_(e){switch(e){case"css":case"script":case"font":case"img":case"image":case"input":case"link":return!0;default:return!1}}function gA(){if(typeof performance.getEntriesByType=="function"){for(var e=0,t=0,n=performance.getEntriesByType("resource"),i=0;i<n.length;i++){var s=n[i],a=s.transferSize,r=s.initiatorType,o=s.duration;if(a&&o&&U_(r)){for(r=0,o=s.responseEnd,i+=1;i<n.length;i++){var l=n[i],c=l.startTime;if(c>o)break;var f=l.transferSize,p=l.initiatorType;f&&U_(p)&&(l=l.responseEnd,r+=f*(l<o?1:(o-c)/(l-c)))}if(--i,t+=8*(a+r)/(s.duration/1e3),e++,10<e)break}}if(0<e)return t/e/1e6}return navigator.connection&&(e=navigator.connection.downlink,typeof e=="number")?e:5}var Hm=null,Gm=null;function nc(e){return e.nodeType===9?e:e.ownerDocument}function I_(e){switch(e){case"http://www.w3.org/2000/svg":return 1;case"http://www.w3.org/1998/Math/MathML":return 2;default:return 0}}function LS(e,t){if(e===0)switch(t){case"svg":return 1;case"math":return 2;default:return 0}return e===1&&t==="foreignObject"?0:e}function OS(e,t,n,i){return n=nc(n).createElement(e),n[bn]=i,n[ti]=t,wn(n,e,t),pn(n),n}function km(e,t){return e==="textarea"||e==="noscript"||typeof t.children=="string"||typeof t.children=="number"||typeof t.children=="bigint"||typeof t.dangerouslySetInnerHTML=="object"&&t.dangerouslySetInnerHTML!==null&&t.dangerouslySetInnerHTML.__html!=null}var Pp=null;function vA(){var e=window.event;return e&&e.type==="popstate"?e===Pp?!1:(Pp=e,!0):(Pp=null,!1)}var Gg=typeof setTimeout=="function"?setTimeout:void 0,xA=typeof clearTimeout=="function"?clearTimeout:void 0,P_=typeof Promise=="function"?Promise:void 0,F_=typeof requestAnimationFrame=="function"?requestAnimationFrame:Gg,_A=typeof queueMicrotask=="function"?queueMicrotask:typeof P_!="undefined"?function(e){return P_.resolve(null).then(e).catch(yA)}:Gg;function yA(e){setTimeout(function(){throw e})}function Pa(e){return e==="head"}function B_(e,t){var n=t,i=0;do{var s=n.nextSibling;if(e.removeChild(n),s&&s.nodeType===8)if(n=s.data,n==="/$"||n==="/&"){if(i===0){e.removeChild(s),Ro(t);return}i--}else if(n==="$"||n==="$?"||n==="$~"||n==="$!"||n==="&")i++;else if(n==="html")Bp(e.ownerDocument.documentElement);else if(n==="head"){n=e.ownerDocument.head,Bp(n);for(var a=n.firstChild;a;){var r=a.nextSibling,o=a.nodeName;a[dc]||o==="SCRIPT"||o==="STYLE"||o==="LINK"&&a.rel.toLowerCase()==="stylesheet"||n.removeChild(a),a=r}}else n==="body"&&Bp(e.ownerDocument.body);n=s}while(n);Ro(t)}function z_(e,t){var n=e;e=0;do{var i=n.nextSibling;if(n.nodeType===1?t?(n._stashedDisplay=n.style.display,n.style.display="none"):(n.style.display=n._stashedDisplay||"",n.getAttribute("style")===""&&n.removeAttribute("style")):n.nodeType===3&&(t?(n._stashedText=n.nodeValue,n.nodeValue=""):n.nodeValue=n._stashedText||""),i&&i.nodeType===8)if(n=i.data,n==="/$"){if(e===0)break;e--}else n!=="$"&&n!=="$?"&&n!=="$~"&&n!=="$!"||e++;n=i}while(n)}function US(e,t,n){if(t=CSS.escape(t)!==t?"r-"+btoa(t).replace(/=/g,""):t,e.style.viewTransitionName=t,n!=null&&(e.style.viewTransitionClass=n),n=getComputedStyle(e),n.display==="inline"){if(t=e.getClientRects(),t.length===1)var i=1;else for(var s=i=0;s<t.length;s++){var a=t[s];0<a.width&&0<a.height&&i++}i===1&&(e=e.style,e.display=t.length===1?"inline-block":"block",e.marginTop="-"+n.paddingTop,e.marginBottom="-"+n.paddingBottom)}}function IS(e,t){e=e.style,t=t.style;var n=t!=null?t.hasOwnProperty("viewTransitionName")?t.viewTransitionName:t.hasOwnProperty("view-transition-name")?t["view-transition-name"]:null:null;e.viewTransitionName=n==null||typeof n=="boolean"?"":(""+n).trim(),n=t!=null?t.hasOwnProperty("viewTransitionClass")?t.viewTransitionClass:t.hasOwnProperty("view-transition-class")?t["view-transition-class"]:null:null,e.viewTransitionClass=n==null||typeof n=="boolean"?"":(""+n).trim(),e.display==="inline-block"&&(t==null?e.display=e.margin="":(n=t.display,e.display=n==null||typeof n=="boolean"?"":n,n=t.margin,n!=null?e.margin=n:(n=t.hasOwnProperty("marginTop")?t.marginTop:t["margin-top"],e.marginTop=n==null||typeof n=="boolean"?"":n,t=t.hasOwnProperty("marginBottom")?t.marginBottom:t["margin-bottom"],e.marginBottom=t==null||typeof t=="boolean"?"":t)))}function PS(e,t,n){return n=n.ownerDocument.defaultView,{rect:e,abs:t.position==="absolute"||t.position==="fixed",clip:t.clipPath!=="none"||t.overflow!=="visible"||t.filter!=="none"||t.mask!=="none"||t.mask!=="none"||t.borderRadius!=="0px",view:0<=e.bottom&&0<=e.right&&e.top<=n.innerHeight&&e.left<=n.innerWidth}}function Vm(e){var t=e.getBoundingClientRect(),n=getComputedStyle(e);return PS(t,n,e)}function bA(e){var t=e.getBoundingClientRect();t=new DOMRect(t.x+2e4,t.y+2e4,t.width,t.height);var n=getComputedStyle(e);return PS(t,n,e)}function SA(e){return e.documentElement.clientHeight}function MA(e){this.addEventListener("load",e),this.addEventListener("error",e)}function EA(e,t,n,i,s,a,r,o,l){var c=t.nodeType===9?t:t.ownerDocument;try{var f=c.startViewTransition({update:function(){var d=c.defaultView,h=d.navigation&&d.navigation.transition,x=c.fonts.status;i();var b=[];if(x==="loaded"&&(SA(c),c.fonts.status==="loading"&&b.push(c.fonts.ready)),x=b.length,e!==null)for(var g=e.suspenseyImages,u=0,m=0;m<g.length;m++){var _=g[m];if(!_.complete){var y=_.getBoundingClientRect();if(0<y.bottom&&0<y.right&&y.top<d.innerHeight&&y.left<d.innerWidth){if(u+=ZS(_),u>Ju){b.length=x;break}_=new Promise(MA.bind(_)),b.push(_)}}}if(0<b.length)return d=Promise.race([Promise.all(b),new Promise(function(T){return setTimeout(T,500)})]).then(s,s),(h?Promise.allSettled([h.finished,d]):d).then(a,a);if(s(),h)return h.finished.then(a,a);a()},types:n});c.__reactViewTransition=f;var p=[];return f.ready.then(function(){for(var d=c.documentElement.getAnimations({subtree:!0}),h=0;h<d.length;h++){var x=d[h],b=x.effect,g=b.pseudoElement;if(g!=null&&g.startsWith("::view-transition")){p.push(x),x=b.getKeyframes();for(var u=g=void 0,m=!0,_=0;_<x.length;_++){var y=x[_],T=y.width;if(g===void 0)g=T;else if(g!==T){m=!1;break}if(T=y.height,u===void 0)u=T;else if(u!==T){m=!1;break}delete y.width,delete y.height,y.transform==="none"&&delete y.transform}m&&g!==void 0&&u!==void 0&&(b.setKeyframes(x),m=getComputedStyle(b.target,b.pseudoElement),m.width!==g||m.height!==u)&&(m=x[0],m.width=g,m.height=u,m=x[x.length-1],m.width=g,m.height=u,b.setKeyframes(x))}}r()},function(d){c.__reactViewTransition===f&&(c.__reactViewTransition=null);try{typeof d=="object"&&d!==null&&d.name==="InvalidStateError"&&(d.message==="View transition was skipped because document visibility state is hidden."||d.message==="Skipping view transition because document visibility state has become hidden."||d.message==="Skipping view transition because viewport size changed."||d.message==="Transition was aborted because of invalid state")&&(d=null),d!==null&&l(d)}finally{i(),s(),r()}}),f.finished.finally(function(){for(var d=0;d<p.length;d++)p[d].cancel();c.__reactViewTransition===f&&(c.__reactViewTransition=null),o()}),f}catch{return i(),s(),r(),null}}function or(e,t){this._scope=document.documentElement,this._selector="::view-transition-"+e+"("+t+")"}or.prototype.animate=function(e,t){return t=typeof t=="number"?{duration:t}:Ce({},t),t.pseudoElement=this._selector,this._scope.animate(e,t)};or.prototype.getAnimations=function(){for(var e=this._scope,t=this._selector,n=e.getAnimations({subtree:!0}),i=[],s=0;s<n.length;s++){var a=n[s].effect;a!==null&&a.target===e&&a.pseudoElement===t&&i.push(n[s])}return i};or.prototype.getComputedStyle=function(){return getComputedStyle(this._scope,this._selector)};function FS(e){return{name:e,group:new or("group",e),imagePair:new or("image-pair",e),old:new or("old",e),new:new or("new",e)}}function hi(e){this._fragmentFiber=e,this._observers=this._eventListeners=null}hi.prototype.addEventListener=function(e,t,n){var i=null,s=null;if(!(n!=null&&typeof n!="boolean"&&(i=n.signal||null,i!==null&&i.aborted))){this._eventListeners===null&&(this._eventListeners=[]);var a=this._eventListeners;if(BS(a,e,t,n)===-1){var r=this,o=t;n!=null&&typeof n!="boolean"&&n.once===!0&&(o=function(l){r.removeEventListener(e,t,n),typeof t=="function"?t.call(this,l):t.handleEvent(l)}),i!==null&&(s=r.removeEventListener.bind(r,e,t,n),i.addEventListener("abort",s,{once:!0}),s=i.removeEventListener.bind(i,"abort",s)),i=wo(n),a.push({type:e,listener:t,optionsOrUseCapture:n,attachedListener:o,cleanup:s}),$n(this._fragmentFiber.child,!1,wA,e,o,i)}this._eventListeners=a}};function wA(e,t,n,i){return sn(e).addEventListener(t,n,i),!1}hi.prototype.removeEventListener=function(e,t,n){var i=this._eventListeners;if(i!==null&&(t=BS(i,e,t,n),t!==-1)){var s=i[t];n=s.attachedListener;var a=s.cleanup;s=wo(s.optionsOrUseCapture),$n(this._fragmentFiber.child,!1,TA,e,n,s),i.splice(t,1),a!==null&&a()}};function TA(e,t,n,i){return sn(e).removeEventListener(t,n,i),!1}function wo(e){return e!=null&&typeof e!="boolean"&&(e.once===!0||e.signal instanceof AbortSignal)?{capture:e.capture,passive:e.passive}:e}function H_(e){return e==null?"c=0":typeof e=="boolean"?"c="+(e?"1":"0"):"c="+(e.capture?"1":"0")}function BS(e,t,n,i){if(e.length===0)return-1;i=H_(i);for(var s=0;s<e.length;s++){var a=e[s];if(a.type===t&&a.listener===n&&H_(a.optionsOrUseCapture)===i)return s}return-1}hi.prototype.dispatchEvent=function(e){var t=br(this._fragmentFiber);if(t===null)return!0;t=sn(t);var n=this._eventListeners;if(n!==null&&0<n.length||!e.bubbles){var i=t.nodeType===9?t.createComment(""):document.createTextNode("");if(n)for(var s=0;s<n.length;s++){var a=n[s];i.addEventListener(a.type,a.attachedListener,wo(a.optionsOrUseCapture))}if(t.appendChild(i),e=i.dispatchEvent(e),n)for(s=0;s<n.length;s++)a=n[s],i.removeEventListener(a.type,a.attachedListener,wo(a.optionsOrUseCapture));return t.removeChild(i),e}return t.dispatchEvent(e)};hi.prototype.focus=function(e){$n(this._fragmentFiber.child,!0,zS,e,void 0,void 0)};function zS(e,t){return e.tag===6?!1:(e=sn(e),BA(e,t))}hi.prototype.focusLast=function(e){var t=[];$n(this._fragmentFiber.child,!0,kg,t,void 0,void 0);for(var n=t.length-1;0<=n&&!zS(t[n],e);n--);};function kg(e,t){return t.push(e),!1}hi.prototype.blur=function(){var e=br(this._fragmentFiber);e!==null&&(e=sn(e),e=nc(e).activeElement,e!==null&&$n(this._fragmentFiber.child,!1,AA,e,void 0,void 0))};function AA(e,t){return e.tag===6?!1:(e=sn(e),e===t||e.contains(t)?(t.blur(),!0):!1)}hi.prototype.observeUsing=function(e){this._observers===null&&(this._observers=new Set),this._observers.add(e),$n(this._fragmentFiber.child,!1,CA,e,void 0,void 0)};function CA(e,t){return e.tag===6||(e=sn(e),t.observe(e)),!1}hi.prototype.unobserveUsing=function(e){var t=this._observers;if(t!==null&&t.has(e)){t.delete(e),$n(this._fragmentFiber.child,!1,RA,e,void 0,void 0);for(var n=t=0;n<Gi.length;n++){var i=Gi[n];i.fragmentInstance===this&&i.observer===e?e.unobserve(i.instance):Gi[t++]=i}Gi.length=t}};function RA(e,t){return e.tag===6||(e=sn(e),t.unobserve(e)),!1}var Gi=[],Fp=!1;function NA(e,t,n){Gi.push({fragmentInstance:e,observer:t,instance:n}),Fp||(Fp=!0,zA(function(){Fp=!1;var i=Gi;Gi=[];for(var s=0;s<i.length;s++){var a=i[s];a.observer.unobserve(a.instance)}}))}hi.prototype.getClientRects=function(){var e=[];return $n(this._fragmentFiber.child,!1,DA,e,void 0,void 0),e};function DA(e,t){if(e.tag===6){e=e.stateNode;var n=e.ownerDocument.createRange();n.selectNodeContents(e),t.push.apply(t,n.getClientRects())}else e=sn(e),t.push.apply(t,e.getClientRects());return!1}hi.prototype.getRootNode=function(e){var t=br(this._fragmentFiber);return t===null?this:sn(t).getRootNode(e)};hi.prototype.compareDocumentPosition=function(e){var t=br(this._fragmentFiber);if(t===null)return Node.DOCUMENT_POSITION_DISCONNECTED;var n=[];$n(this._fragmentFiber.child,!1,kg,n,void 0,void 0);var i=sn(t);if(n.length===0){if(n=i,_x(this._fragmentFiber)){t:{for(t=this._fragmentFiber.return;t!==null;){if(t.tag===4){t=t.stateNode.containerInfo;break t}if(t.tag===3||t.tag===5||t.tag===27)break;t=t.return}t=null}t!=null&&(n=t)}t=this._fragmentFiber;var s=i=n.compareDocumentPosition(e);return n===e?s=Node.DOCUMENT_POSITION_CONTAINS:i&Node.DOCUMENT_POSITION_CONTAINED_BY&&(n=oy(t)[1],n===null?s=Node.DOCUMENT_POSITION_PRECEDING:(e=sn(n).compareDocumentPosition(e),s=e===0||e&Node.DOCUMENT_POSITION_FOLLOWING?Node.DOCUMENT_POSITION_FOLLOWING:Node.DOCUMENT_POSITION_PRECEDING)),s|=Node.DOCUMENT_POSITION_IMPLEMENTATION_SPECIFIC}t=sn(n[0]),s=sn(n[n.length-1]);var a=_x(this._fragmentFiber)?t.parentElement:i;if(a==null)return Node.DOCUMENT_POSITION_DISCONNECTED;i=a.compareDocumentPosition(t)&Node.DOCUMENT_POSITION_CONTAINED_BY,a=a.compareDocumentPosition(s)&Node.DOCUMENT_POSITION_CONTAINED_BY;var r=t.compareDocumentPosition(e),o=s.compareDocumentPosition(e),l=r&Node.DOCUMENT_POSITION_CONTAINED_BY||o&Node.DOCUMENT_POSITION_CONTAINED_BY;return o=i&&a&&r&Node.DOCUMENT_POSITION_FOLLOWING&&o&Node.DOCUMENT_POSITION_PRECEDING,t=i&&t===e||a&&s===e||l||o?Node.DOCUMENT_POSITION_CONTAINED_BY:!i&&t===e||!a&&s===e?Node.DOCUMENT_POSITION_IMPLEMENTATION_SPECIFIC:r,t&Node.DOCUMENT_POSITION_DISCONNECTED||t&Node.DOCUMENT_POSITION_IMPLEMENTATION_SPECIFIC||LA(t,this._fragmentFiber,n[0],n[n.length-1],e)?t:Node.DOCUMENT_POSITION_IMPLEMENTATION_SPECIFIC};function LA(e,t,n,i,s){var a=rr(s);if(e&Node.DOCUMENT_POSITION_CONTAINED_BY){if(n=!!a)t:{for(;a!==null;){if(a.tag===7&&(a===t||a.alternate===t)){n=!0;break t}a=a.return}n=!1}return n}if(e&Node.DOCUMENT_POSITION_CONTAINS){if(a===null)return a=s.ownerDocument,s===a||s===a.documentElement||s===a.body;t:{for(a=t,t=br(t);a!==null;){if(!(a.tag!==5&&a.tag!==3&&a.tag!==27||a!==t&&a.alternate!==t)){a=!0;break t}a=a.return}a=!1}return a}return e&Node.DOCUMENT_POSITION_PRECEDING?((t=!!a)&&!(t=a===n)&&(t=Hp(n,a,yx),t===null?t=!1:($n(t,!0,lw,a,n),a=Zr,Zr=null,t=a!==null)),t):e&Node.DOCUMENT_POSITION_FOLLOWING?((t=!!a)&&!(t=a===i)&&(t=Hp(i,a,yx),t===null?t=!1:($n(t,!0,cw,a,i),a=Zr,zp=Zr=null,t=a!==null)),t):!1}function G_(e,t){var n=e.ownerDocument.createRange();n.selectNodeContents(e),e=n.getBoundingClientRect(),window.scrollTo(window.scrollX+e.left,t?window.scrollY+e.top:window.scrollY+e.bottom-window.innerHeight)}hi.prototype.scrollIntoView=function(e){if(typeof e=="object")throw Error(tt(566));var t=[];$n(this._fragmentFiber.child,!1,kg,t,void 0,void 0);var n=e!==!1;if(t.length===0){var i=oy(this._fragmentFiber);if(i=n?i[1]||i[0]||br(this._fragmentFiber):i[0]||i[1],i===null)return;if(i.tag===6){e=sn(i),G_(e,n);return}if(i=sn(i),i.nodeType!==9){if(i.nodeType===11){n="host"in i?i.host:null,n!==null&&n.scrollIntoView(e);return}i.scrollIntoView(e)}}for(i=n?t.length-1:0;i!==(n?-1:t.length);){var s=t[i];s.tag===6?(s=sn(s),G_(s,n)):sn(s).scrollIntoView(e),i+=n?-1:1}};function OA(e,t){return e=sn(e),HS(e,t),!1}function HS(e,t){e.reactFragments==null&&(e.reactFragments=new Set),e.reactFragments.add(t)}function GS(e,t){var n=t._eventListeners;if(n!==null)for(var i=0;i<n.length;i++){var s=n[i];e.addEventListener(s.type,s.attachedListener,wo(s.optionsOrUseCapture))}e.nodeType!==3&&(n=t._observers,n!==null&&n.forEach(function(a){for(var r=0,o=0;o<Gi.length;o++){var l=Gi[o];(l.fragmentInstance!==t||l.observer!==a||l.instance!==e)&&(Gi[r++]=l)}Gi.length=r,a.observe(e)}),HS(e,t))}function UA(e,t){var n=t._eventListeners;if(n!==null)for(var i=0;i<n.length;i++){var s=n[i];e.removeEventListener(s.type,s.attachedListener,wo(s.optionsOrUseCapture))}e.nodeType!==3&&(n=t._observers,n!==null&&n.forEach(function(a){typeof a.rootMargin=="string"?NA(t,a,e):a.unobserve(e)}),e.reactFragments!=null&&e.reactFragments.delete(t))}function Xm(e){var t=e.firstChild;for(t&&t.nodeType===10&&(t=t.nextSibling);t;){var n=t;switch(t=t.nextSibling,n.nodeName){case"HTML":case"HEAD":case"BODY":Xm(n),Rd(n);continue;case"SCRIPT":case"STYLE":continue;case"LINK":if(n.rel.toLowerCase()==="stylesheet")continue}e.removeChild(n)}}function IA(e,t,n,i){for(;e.nodeType===1;){var s=n;if(e.nodeName.toLowerCase()!==t.toLowerCase()){if(!i&&(e.nodeName!=="INPUT"||e.type!=="hidden"))break}else if(i){if(!e[dc])switch(t){case"meta":if(!e.hasAttribute("itemprop"))break;return e;case"link":if(a=e.getAttribute("rel"),a==="stylesheet"&&e.hasAttribute("data-precedence"))break;if(a!==s.rel||e.getAttribute("href")!==(s.href==null||s.href===""?null:s.href)||e.getAttribute("crossorigin")!==(s.crossOrigin==null?null:s.crossOrigin)||e.getAttribute("title")!==(s.title==null?null:s.title))break;return e;case"style":if(e.hasAttribute("data-precedence"))break;return e;case"script":if(a=e.getAttribute("src"),(a!==(s.src==null?null:s.src)||e.getAttribute("type")!==(s.type==null?null:s.type)||e.getAttribute("crossorigin")!==(s.crossOrigin==null?null:s.crossOrigin))&&a&&e.hasAttribute("async")&&!e.hasAttribute("itemprop"))break;return e;default:return e}}else if(t==="input"&&e.type==="hidden"){var a=s.name==null?null:""+s.name;if(s.type==="hidden"&&e.getAttribute("name")===a)return e}else return e;if(e=Ri(e.nextSibling),e===null)break}return null}function PA(e,t,n){if(t==="")return null;for(;e.nodeType!==3;)if((e.nodeType!==1||e.nodeName!=="INPUT"||e.type!=="hidden")&&!n||(e=Ri(e.nextSibling),e===null))return null;return e}function kS(e,t){for(;e.nodeType!==8;)if((e.nodeType!==1||e.nodeName!=="INPUT"||e.type!=="hidden")&&!t||(e=Ri(e.nextSibling),e===null))return null;return e}function Wm(e){return e.data==="$?"||e.data==="$~"}function Vg(e){return e.data==="$!"||e.data==="$?"&&e.ownerDocument.readyState!=="loading"}function FA(e,t){var n=e.ownerDocument;if(e.data==="$~")e._reactRetry=t;else if(e.data!=="$?"||n.readyState!=="loading")t();else{var i=function(){t(),n.removeEventListener("DOMContentLoaded",i)};n.addEventListener("DOMContentLoaded",i),e._reactRetry=i}}function Ri(e){for(;e!=null;e=e.nextSibling){var t=e.nodeType;if(t===1||t===3)break;if(t===8){if(t=e.data,t==="$"||t==="$!"||t==="$?"||t==="$~"||t==="&"||t==="F!"||t==="F")break;if(t==="/$"||t==="/&")return null}}return e}var qm=null;function k_(e){e=e.nextSibling;for(var t=0;e;){if(e.nodeType===8){var n=e.data;if(n==="/$"||n==="/&"){if(t===0)return Ri(e.nextSibling);t--}else n!=="$"&&n!=="$!"&&n!=="$?"&&n!=="$~"&&n!=="&"||t++}e=e.nextSibling}return null}function V_(e){e=e.previousSibling;for(var t=0;e;){if(e.nodeType===8){var n=e.data;if(n==="$"||n==="$!"||n==="$?"||n==="$~"||n==="&"){if(t===0)return e;t--}else n!=="/$"&&n!=="/&"||t++}e=e.previousSibling}return null}function BA(e,t){function n(){i=!0}if(e.ownerDocument.activeElement===e)return!0;var i=!1;try{e.ownerDocument.addEventListener("focus",n,!0),(e.focus||HTMLElement.prototype.focus).call(e,t)}finally{e.ownerDocument.removeEventListener("focus",n,!0)}return i}function zA(e){F_(function(){F_(function(t){return e(t)})})}function VS(e,t,n){switch(t=nc(n),e){case"html":if(e=t.documentElement,!e)throw Error(tt(452));return e;case"head":if(e=t.head,!e)throw Error(tt(453));return e;case"body":if(e=t.body,!e)throw Error(tt(454));return e;default:throw Error(tt(451))}}function XS(e,t,n){for(var i in n){var s=n[i];n.hasOwnProperty(i)&&s!=null&&be(e,t,i,null,pA,s)}n.dangerouslySetInnerHTML!=null&&(e.textContent=""),e.onclick===as&&(e.onclick=null),Rd(e)}function Bp(e){for(var t=e.attributes;t.length;)e.removeAttributeNode(t[0]);Rd(e)}var Ni=new Map,X_=new Set;function ic(e){if(typeof e.getRootNode=="function"){var t=e.getRootNode();if(t.nodeType===9||t.nodeType===11)return t}return e.nodeType===9?e:e.ownerDocument}var ks=pe.d;pe.d={f:HA,r:GA,D:kA,C:VA,L:XA,m:WA,X:YA,S:qA,M:ZA};function HA(){var e=ks.f(),t=Vd();return e||t}function GA(e){var t=Do(e);t!==null&&t.tag===5&&t.type==="form"?Cb(t):ks.r(e)}var Io=typeof document=="undefined"?null:document;function WS(e,t,n){var i=Io;if(i&&typeof t=="string"&&t){var s=Ti(t);s='link[rel="'+e+'"][href="'+s+'"]',typeof n=="string"&&(s+='[crossorigin="'+n+'"]'),X_.has(s)||(X_.add(s),e={rel:e,crossOrigin:n,href:t},i.querySelector(s)===null&&(t=i.createElement("link"),wn(t,"link",e),pn(t),i.head.appendChild(t)))}}function kA(e){ks.D(e),WS("dns-prefetch",e,null)}function VA(e,t){ks.C(e,t),WS("preconnect",e,t)}function XA(e,t,n){ks.L(e,t,n);var i=Io;if(i&&e&&t){var s='link[rel="preload"][as="'+Ti(t)+'"]';t==="image"&&n&&n.imageSrcSet?(s+='[imagesrcset="'+Ti(n.imageSrcSet)+'"]',typeof n.imageSizes=="string"&&(s+='[imagesizes="'+Ti(n.imageSizes)+'"]')):s+='[href="'+Ti(e)+'"]';var a=s;switch(t){case"style":a=To(e);break;case"script":a=Po(e)}if(!(Ni.has(a)||(e=Ce({rel:"preload",href:t==="image"&&n&&n.imageSrcSet?void 0:e,as:t},n),Ni.set(a,e),i.querySelector(s)!==null||t==="style"&&i.querySelector(vc(a))||t==="script"&&i.querySelector(xc(a))))){var r=i.createElement("link");wn(r,"link",e),t==="style"&&(r[id]=!0,r.onload=r.onerror=function(){yy(r)}),pn(r),i.head.appendChild(r)}}}function WA(e,t){ks.m(e,t);var n=Io;if(n&&e){var i=t&&typeof t.as=="string"?t.as:"script",s='link[rel="modulepreload"][as="'+Ti(i)+'"][href="'+Ti(e)+'"]',a=s;switch(i){case"audioworklet":case"paintworklet":case"serviceworker":case"sharedworker":case"worker":case"script":a=Po(e)}if(!Ni.has(a)&&(e=Ce({rel:"modulepreload",href:e},t),Ni.set(a,e),n.querySelector(s)===null)){switch(i){case"audioworklet":case"paintworklet":case"serviceworker":case"sharedworker":case"worker":case"script":if(n.querySelector(xc(a)))return}i=n.createElement("link"),wn(i,"link",e),pn(i),n.head.appendChild(i)}}}function qA(e,t,n){ks.S(e,t,n);var i=Io;if(i&&e){var s=ro(i).hoistableStyles,a=To(e);t=t||"default";var r=s.get(a);if(!r){var o={loading:0,preload:null};if(r=i.querySelector(vc(a)))o.loading=5;else{e=Ce({rel:"stylesheet",href:e,"data-precedence":t},n),(n=Ni.get(a))&&Xg(e,n);var l=r=i.createElement("link");pn(l),wn(l,"link",e),l._p=new Promise(function(c,f){l.onload=c,l.onerror=f}),l.addEventListener("load",function(){o.loading|=1}),l.addEventListener("error",function(){o.loading|=2}),o.loading|=4,Zu(r,t,i)}r={type:"stylesheet",instance:r,count:1,state:o},s.set(a,r)}}}function YA(e,t){ks.X(e,t);var n=Io;if(n&&e){var i=ro(n).hoistableScripts,s=Po(e),a=i.get(s);a||(a=n.querySelector(xc(s)),a||(e=Ce({src:e,async:!0},t),(t=Ni.get(s))&&Wg(e,t),a=n.createElement("script"),pn(a),wn(a,"link",e),n.head.appendChild(a)),a={type:"script",instance:a,count:1,state:null},i.set(s,a))}}function ZA(e,t){ks.M(e,t);var n=Io;if(n&&e){var i=ro(n).hoistableScripts,s=Po(e),a=i.get(s);a||(a=n.querySelector(xc(s)),a||(e=Ce({src:e,async:!0,type:"module"},t),(t=Ni.get(s))&&Wg(e,t),a=n.createElement("script"),pn(a),wn(a,"link",e),n.head.appendChild(a)),a={type:"script",instance:a,count:1,state:null},i.set(s,a))}}function W_(e,t,n,i){var s=(s=ya.current)?ic(s):null;if(!s)throw Error(tt(446));switch(e){case"meta":case"title":return null;case"style":return typeof n.precedence=="string"&&typeof n.href=="string"?(n=To(n.href),t=ro(s).hoistableStyles,i=t.get(n),i||(i={type:"style",instance:null,count:0,state:null},t.set(n,i)),i):{type:"void",instance:null,count:0,state:null};case"link":if(n.rel==="stylesheet"&&typeof n.href=="string"&&typeof n.precedence=="string"){e=To(n.href);var a=ro(s).hoistableStyles,r=a.get(e);if(r||(s=s.ownerDocument||s,r={type:"stylesheet",instance:null,count:0,state:{loading:0,preload:null}},a.set(e,r),(a=s.querySelector(vc(e)))?a._p||(r.instance=a,r.state.loading=5):(a=Ni.get(e),a||(a={rel:"preload",as:"style",href:n.href,crossOrigin:n.crossOrigin,integrity:n.integrity,media:n.media,hrefLang:n.hrefLang,referrerPolicy:n.referrerPolicy},Ni.set(e,a)),KA(s,e,a,r.state))),t&&i===null)throw Error(tt(528,""));return r}if(t&&i!==null)throw Error(tt(529,""));return null;case"script":return t=n.async,n=n.src,typeof n=="string"&&t&&typeof t!="function"&&typeof t!="symbol"?(n=Po(n),t=ro(s).hoistableScripts,i=t.get(n),i||(i={type:"script",instance:null,count:0,state:null},t.set(n,i)),i):{type:"void",instance:null,count:0,state:null};default:throw Error(tt(444,e))}}function To(e){return'href="'+Ti(e)+'"'}function vc(e){return'link[rel="stylesheet"]['+e+"]"}function qS(e){return Ce({},e,{"data-precedence":e.precedence,precedence:null})}function KA(e,t,n,i){if(t=e.querySelector('link[rel="preload"][as="style"]['+t+"]")){if(t[id]!==!0){i.loading=1;return}}else t=e.createElement("link"),t[id]=!0,t.onload=t.onerror=yy.bind(null,t),wn(t,"link",n),pn(t),e.head.appendChild(t);i.preload=t,t.addEventListener("load",function(){return i.loading|=1}),t.addEventListener("error",function(){return i.loading|=2})}function Po(e){return'[src="'+Ti(e)+'"]'}function xc(e){return"script[async]"+e}function q_(e,t,n){if(t.count++,t.instance===null)switch(t.type){case"style":var i=e.querySelector('style[data-href~="'+Ti(n.href)+'"]');if(i)return t.instance=i,pn(i),i;var s=Ce({},n,{"data-href":n.href,"data-precedence":n.precedence,href:null,precedence:null});return i=(e.ownerDocument||e).createElement("style"),pn(i),wn(i,"style",s),Zu(i,n.precedence,e),t.instance=i;case"stylesheet":s=To(n.href);var a=e.querySelector(vc(s));if(a)return t.state.loading|=4,t.instance=a,pn(a),a;i=qS(n),(s=Ni.get(s))&&Xg(i,s),a=(e.ownerDocument||e).createElement("link"),pn(a);var r=a;return r._p=new Promise(function(o,l){r.onload=o,r.onerror=l}),wn(a,"link",i),t.state.loading|=4,Zu(a,n.precedence,e),t.instance=a;case"script":return a=Po(n.src),(s=e.querySelector(xc(a)))?(t.instance=s,pn(s),s):(i=n,(s=Ni.get(a))&&(i=Ce({},n),Wg(i,s)),e=e.ownerDocument||e,s=e.createElement("script"),pn(s),wn(s,"link",i),e.head.appendChild(s),t.instance=s);case"void":return null;default:throw Error(tt(443,t.type))}else t.type==="stylesheet"&&(t.state.loading&4)===0&&(i=t.instance,t.state.loading|=4,Zu(i,n.precedence,e));return t.instance}function Zu(e,t,n){for(var i=n.querySelectorAll('link[rel="stylesheet"][data-precedence],style[data-precedence]'),s=i.length?i[i.length-1]:null,a=s,r=0;r<i.length;r++){var o=i[r];if(o.dataset.precedence===t)a=o;else if(a!==s)break}a?a.parentNode.insertBefore(e,a.nextSibling):(t=n.nodeType===9?n.head:n,t.insertBefore(e,t.firstChild))}function Xg(e,t){e.crossOrigin==null&&(e.crossOrigin=t.crossOrigin),e.referrerPolicy==null&&(e.referrerPolicy=t.referrerPolicy),e.title==null&&(e.title=t.title)}function Wg(e,t){e.crossOrigin==null&&(e.crossOrigin=t.crossOrigin),e.referrerPolicy==null&&(e.referrerPolicy=t.referrerPolicy),e.integrity==null&&(e.integrity=t.integrity)}var Ku=null;function Y_(e,t,n){if(Ku===null){var i=new Map,s=Ku=new Map;s.set(n,i)}else s=Ku,i=s.get(n),i||(i=new Map,s.set(n,i));if(i.has(e))return i;for(i.set(e,null),n=n.getElementsByTagName(e),s=0;s<n.length;s++){var a=n[s];if(!(a[dc]||a[bn]||e==="link"&&a.getAttribute("rel")==="stylesheet")&&a.namespaceURI!=="http://www.w3.org/2000/svg"){var r=a.getAttribute(t)||"";r=e+r;var o=i.get(r);o?o.push(a):i.set(r,[a])}}return i}function Ym(e,t,n){e=e.ownerDocument||e,e.head.insertBefore(n,t==="title"?e.querySelector("head > title"):null)}function JA(e,t,n){if(n===1||t.itemProp!=null)return!1;switch(e){case"meta":case"title":return!0;case"style":if(typeof t.precedence!="string"||typeof t.href!="string"||t.href==="")break;return!0;case"link":if(typeof t.rel!="string"||typeof t.href!="string"||t.href===""||t.onLoad||t.onError)break;return t.rel==="stylesheet"?(e=t.disabled,typeof t.precedence=="string"&&e==null):!0;case"script":if(t.async&&typeof t.async!="function"&&typeof t.async!="symbol"&&!t.onLoad&&!t.onError&&t.src&&typeof t.src=="string")return!0}return!1}function Z_(e,t){return e==="img"&&t.src!=null&&t.src!==""&&t.onLoad==null&&t.loading!=="lazy"}function YS(e){return!(e.type==="stylesheet"&&(e.state.loading&3)===0)}function ZS(e){return(e.width||100)*(e.height||100)*(typeof devicePixelRatio=="number"?devicePixelRatio:1)*.25}function K_(e,t){typeof t.decode=="function"&&(e.imgCount++,t.complete||(e.imgBytes+=ZS(t),e.suspenseyImages.push(t)),e=$A.bind(e),t.decode().then(e,e))}function QA(e,t,n,i){if(n.type==="stylesheet"&&(typeof i.media!="string"||matchMedia(i.media).matches!==!1)&&(n.state.loading&4)===0){if(n.instance===null){var s=To(i.href),a=t.querySelector(vc(s));if(a){t=a._p,t!==null&&typeof t=="object"&&typeof t.then=="function"&&(e.count++,e=sc.bind(e),t.then(e,e)),n.state.loading|=4,n.instance=a,pn(a);return}a=t.ownerDocument||t,i=qS(i),(s=Ni.get(s))&&Xg(i,s),a=a.createElement("link"),pn(a);var r=a;r._p=new Promise(function(o,l){r.onload=o,r.onerror=l}),wn(a,"link",i),n.instance=a}e.stylesheets===null&&(e.stylesheets=new Map),e.stylesheets.set(n,t),(t=n.state.preload)&&(n.state.loading&3)===0&&(e.count++,n=sc.bind(e),t.addEventListener("load",n),t.addEventListener("error",n))}}var Ju=0;function jA(e,t){return e.stylesheets&&e.count===0&&Qu(e,e.stylesheets),0<e.count||0<e.imgCount?function(n){var i=setTimeout(function(){if(e.stylesheets&&Qu(e,e.stylesheets),e.unsuspend){var a=e.unsuspend;e.unsuspend=null,a()}},6e4+t);0<e.imgBytes&&Ju===0&&(Ju=62500*gA());var s=setTimeout(function(){if(e.waitingForImages=!1,e.count===0&&(e.stylesheets&&Qu(e,e.stylesheets),e.unsuspend)){var a=e.unsuspend;e.unsuspend=null,a()}},(e.imgBytes>Ju?50:800)+t);return e.unsuspend=n,function(){e.unsuspend=null,clearTimeout(i),clearTimeout(s)}}:null}function KS(e){if(e.count===0&&(e.imgCount===0||!e.waitingForImages)){if(e.stylesheets)Qu(e,e.stylesheets);else if(e.unsuspend){var t=e.unsuspend;e.unsuspend=null,t()}}}function sc(){this.count--,KS(this)}function $A(){this.imgCount--,KS(this)}var Td=null;function Qu(e,t){e.stylesheets=null,e.unsuspend!==null&&(e.count++,Td=new Map,t.forEach(tC,e),Td=null,sc.call(e))}function tC(e,t){if(!(t.state.loading&4)){var n=Td.get(e);if(n)var i=n.get(null);else{n=new Map,Td.set(e,n);for(var s=e.querySelectorAll("link[data-precedence],style[data-precedence]"),a=0;a<s.length;a++){var r=s[a];(r.nodeName==="LINK"||r.getAttribute("media")!=="not all")&&(n.set(r.dataset.precedence,r),i=r)}i&&n.set(null,i)}s=t.instance,r=s.getAttribute("data-precedence"),a=n.get(r)||i,a===i&&n.set(null,s),n.set(r,s),this.count++,i=sc.bind(this),s.addEventListener("load",i),s.addEventListener("error",i),a?a.parentNode.insertBefore(s,a.nextSibling):(e=e.nodeType===9?e.head:e,e.insertBefore(s,e.firstChild)),t.state.loading|=4}}var Ao={$$typeof:ss,Provider:null,Consumer:null,_currentValue:lr,_currentValue2:lr,_threadCount:0};function eC(e,t,n,i,s,a,r,o,l){this.tag=1,this.containerInfo=e,this.pingCache=this.current=this.pendingChildren=null,this.timeoutHandle=-1,this.callbackNode=this.next=this.pendingContext=this.context=this.cancelPendingCommit=null,this.callbackPriority=0,this.expirationTimes=fp(-1),this.entangledLanes=this.shellSuspendCounter=this.errorRecoveryDisabledLanes=this.expiredLanes=this.warmLanes=this.pingedLanes=this.suspendedLanes=this.pendingLanes=0,this.entanglements=fp(0),this.hiddenUpdates=fp(null),this.identifierPrefix=i,this.onUncaughtError=s,this.onCaughtError=a,this.onRecoverableError=r,this.pooledCache=null,this.pooledCacheLanes=0,this.formState=l,this.transitionTypes=null,this.incompleteTransitions=new Map}function JS(e,t,n,i,s,a,r,o,l,c,f,p){return e=new eC(e,t,n,r,l,c,f,p,o),t=1,a===!0&&(t|=24),a=Qn(3,null,null,t),e.current=a,a.stateNode=e,t=dg(),t.refCount++,e.pooledCache=t,t.refCount++,a.memoizedState={element:i,isDehydrated:n,cache:t},pg(a),e}function QS(e){return e?(e=no,e):no}function jS(e,t,n,i,s,a){s=QS(s),i.context===null?i.context=s:i.pendingContext=s,i=Sa(t),i.payload={element:n},a=a===void 0?null:a,a!==null&&(i.callback=a),n=Ma(e,i,t),n!==null&&(jn(n,e,t),Pl(n,e,t))}function J_(e,t){if(e=e.memoizedState,e!==null&&e.dehydrated!==null){var n=e.retryLane;e.retryLane=n!==0&&n<t?n:t}}function qg(e,t){J_(e,t),(e=e.alternate)&&J_(e,t)}function $S(e){if(e.tag===13||e.tag===31){var t=Er(e,67108864);t!==null&&jn(t,e,67108864),qg(e,67108864)}}function Q_(e){if(e.tag===13||e.tag===31){var t=di();t=$m(t);var n=Er(e,t);n!==null&&jn(n,e,t),qg(e,t)}}var Co=!0;function nC(e,t,n,i){var s=Ht.T;Ht.T=null;var a=pe.p;try{pe.p=2,Yg(e,t,n,i)}finally{pe.p=a,Ht.T=s}}function iC(e,t,n,i){var s=Ht.T;Ht.T=null;var a=pe.p;try{pe.p=8,Yg(e,t,n,i)}finally{pe.p=a,Ht.T=s}}function Yg(e,t,n,i){if(Co){var s=Zm(i);if(s===null)Ip(e,t,i,Ad,n),j_(e,i);else if(aC(s,e,t,n,i))i.stopPropagation();else if(j_(e,i),t&4&&-1<sC.indexOf(e)){for(;s!==null;){var a=Do(s);if(a!==null)switch(a.tag){case 3:if(a=a.stateNode,a.current.memoizedState.isDehydrated){var r=ir(a.pendingLanes);if(r!==0){var o=a;for(o.pendingLanes|=2,o.entangledLanes|=2;r;){var l=1<<31-ui(r);o.entanglements[1]|=l,r&=~l}fs(a),(he&6)===0&&(bd=li()+500,gc(0,!1))}}break;case 31:case 13:o=Er(a,2),o!==null&&jn(o,a,2),Vd(),qg(a,2)}if(a=Zm(i),a===null&&Ip(e,t,i,Ad,n),a===s)break;s=a}s!==null&&i.stopPropagation()}else Ip(e,t,i,null,n)}}function Zm(e){return e=ng(e),Zg(e)}var Ad=null;function Zg(e){if(Ad=null,e=rr(e),e!==null){var t=oc(e);if(t===null)e=null;else{var n=t.tag;if(n===13){if(e=sy(t),e!==null)return e;e=null}else if(n===31){if(e=ay(t),e!==null)return e;e=null}else if(n===3){if(t.stateNode.current.memoizedState.isDehydrated)return t.tag===3?t.stateNode.containerInfo:null;e=null}else t!==e&&(e=null)}}return Ad=e,null}function t1(e){switch(e){case"beforetoggle":case"cancel":case"click":case"close":case"contextmenu":case"copy":case"cut":case"auxclick":case"dblclick":case"dragend":case"dragstart":case"drop":case"focusin":case"focusout":case"input":case"invalid":case"keydown":case"keypress":case"keyup":case"mousedown":case"mouseup":case"paste":case"pause":case"play":case"pointercancel":case"pointerdown":case"pointerup":case"ratechange":case"reset":case"seeked":case"submit":case"toggle":case"touchcancel":case"touchend":case"touchstart":case"volumechange":case"change":case"selectionchange":case"textInput":case"compositionstart":case"compositionend":case"compositionupdate":case"beforeblur":case"afterblur":case"beforeinput":case"blur":case"fullscreenchange":case"fullscreenerror":case"focus":case"hashchange":case"popstate":case"select":case"selectstart":return 2;case"drag":case"dragenter":case"dragexit":case"dragleave":case"dragover":case"mousemove":case"mouseout":case"mouseover":case"pointermove":case"pointerout":case"pointerover":case"resize":case"scroll":case"touchmove":case"wheel":case"mouseenter":case"mouseleave":case"pointerenter":case"pointerleave":return 8;case"message":switch(xw()){case dy:return 2;case fy:return 8;case nd:case _w:return 32;case hy:return 268435456;default:return 32}default:return 32}}var Km=!1,Aa=null,Ca=null,Ra=null,ac=new Map,rc=new Map,ha=[],sC="mousedown mouseup touchcancel touchend touchstart auxclick dblclick pointercancel pointerdown pointerup dragend dragstart drop compositionend compositionstart keydown keypress keyup input textInput copy cut paste click change contextmenu reset".split(" ");function j_(e,t){switch(e){case"focusin":case"focusout":Aa=null;break;case"dragenter":case"dragleave":Ca=null;break;case"mouseover":case"mouseout":Ra=null;break;case"pointerover":case"pointerout":ac.delete(t.pointerId);break;case"gotpointercapture":case"lostpointercapture":rc.delete(t.pointerId)}}function wl(e,t,n,i,s,a){return e===null||e.nativeEvent!==a?(e={blockedOn:t,domEventName:n,eventSystemFlags:i,nativeEvent:a,targetContainers:[s]},t!==null&&(t=Do(t),t!==null&&$S(t)),e):(e.eventSystemFlags|=i,t=e.targetContainers,s!==null&&t.indexOf(s)===-1&&t.push(s),e)}function aC(e,t,n,i,s){switch(t){case"focusin":return Aa=wl(Aa,e,t,n,i,s),!0;case"dragenter":return Ca=wl(Ca,e,t,n,i,s),!0;case"mouseover":return Ra=wl(Ra,e,t,n,i,s),!0;case"pointerover":var a=s.pointerId;return ac.set(a,wl(ac.get(a)||null,e,t,n,i,s)),!0;case"gotpointercapture":return a=s.pointerId,rc.set(a,wl(rc.get(a)||null,e,t,n,i,s)),!0}return!1}function e1(e){var t=rr(e.target);if(t!==null){var n=oc(t);if(n!==null){if(t=n.tag,t===13){if(t=sy(n),t!==null){e.blockedOn=t,Ex(e.priority,function(){Q_(n)});return}}else if(t===31){if(t=ay(n),t!==null){e.blockedOn=t,Ex(e.priority,function(){Q_(n)});return}}else if(t===3&&n.stateNode.current.memoizedState.isDehydrated){e.blockedOn=n.tag===3?n.stateNode.containerInfo:null;return}}}e.blockedOn=null}function ju(e){if(e.blockedOn!==null)return!1;for(var t=e.targetContainers;0<t.length;){var n=Zm(e.nativeEvent);if(n===null){n=e.nativeEvent;var i=new n.constructor(n.type,n);jp=i,n.target.dispatchEvent(i),jp=null}else return t=Do(n),t!==null&&$S(t),e.blockedOn=n,!1;t.shift()}return!0}function $_(e,t,n){ju(e)&&n.delete(t)}function rC(){Km=!1,Aa!==null&&ju(Aa)&&(Aa=null),Ca!==null&&ju(Ca)&&(Ca=null),Ra!==null&&ju(Ra)&&(Ra=null),ac.forEach($_),rc.forEach($_)}function Lu(e,t){e.blockedOn===t&&(e.blockedOn=null,Km||(Km=!0,an.unstable_scheduleCallback(an.unstable_NormalPriority,rC)))}var Ou=null;function ty(e){Ou!==e&&(Ou=e,an.unstable_scheduleCallback(an.unstable_NormalPriority,function(){Ou===e&&(Ou=null);for(var t=0;t<e.length;t+=3){var n=e[t],i=e[t+1],s=e[t+2];if(typeof i!="function"){if(Zg(i||n)===null)continue;break}var a=Do(n);a!==null&&(e.splice(t,3),t-=3,pm(a,{pending:!0,data:s,method:n.method,action:i},i,s))}}))}function Ro(e){function t(l){return Lu(l,e)}Aa!==null&&Lu(Aa,e),Ca!==null&&Lu(Ca,e),Ra!==null&&Lu(Ra,e),ac.forEach(t),rc.forEach(t);for(var n=0;n<ha.length;n++){var i=ha[n];i.blockedOn===e&&(i.blockedOn=null)}for(;0<ha.length&&(n=ha[0],n.blockedOn===null);)e1(n),n.blockedOn===null&&ha.shift();if(n=(e.ownerDocument||e).$$reactFormReplay,n!=null)for(i=0;i<n.length;i+=3){var s=n[i],a=n[i+1],r=s[ti]||null;if(typeof a=="function")r||ty(n);else if(r){var o=null;if(a&&a.hasAttribute("formAction")){if(s=a,r=a[ti]||null)o=r.formAction;else if(Zg(s)!==null)continue}else o=r.action;typeof o=="function"?n[i+1]=o:(n.splice(i,3),i-=3),ty(n)}}}function n1(){function e(a){a.canIntercept&&a.info==="react-transition"&&a.intercept({handler:function(){return new Promise(function(r){return s=r})},focusReset:"manual",scroll:"manual"})}function t(){s!==null&&(s(),s=null),i||setTimeout(n,20)}function n(){if(!i&&!navigation.transition){var a=navigation.currentEntry;a&&a.url!=null&&navigation.navigate(a.url,{state:a.getState(),info:"react-transition",history:"replace"})}}if(typeof navigation=="object"){var i=!1,s=null;return navigation.addEventListener("navigate",e),navigation.addEventListener("navigatesuccess",t),navigation.addEventListener("navigateerror",t),setTimeout(n,100),function(){i=!0,navigation.removeEventListener("navigate",e),navigation.removeEventListener("navigatesuccess",t),navigation.removeEventListener("navigateerror",t),s!==null&&(s(),s=null)}}}function Kg(e){this._internalRoot=e}qd.prototype.render=Kg.prototype.render=function(e){var t=this._internalRoot;if(t===null)throw Error(tt(409));var n=t.current,i=di();jS(n,i,e,t,null,null)};qd.prototype.unmount=Kg.prototype.unmount=function(){var e=this._internalRoot;if(e!==null){this._internalRoot=null;var t=e.containerInfo;jS(e.current,2,null,e,null,null),Vd(),t[No]=null}};function qd(e){this._internalRoot=e}qd.prototype.unstable_scheduleHydration=function(e){if(e){var t=_y();e={blockedOn:null,target:e,priority:t};for(var n=0;n<ha.length&&t!==0&&t<ha[n].priority;n++);ha.splice(n,0,e),n===0&&e1(e)}};var ey=ny.version;if(ey!=="19.3.1")throw Error(tt(527,ey,"19.3.1"));pe.findDOMNode=function(e){var t=e._reactInternals;if(t===void 0)throw typeof e.render=="function"?Error(tt(188)):(e=Object.keys(e).join(","),Error(tt(268,e)));return e=ow(t),e=e!==null?ry(e):null,e=e===null?null:e.stateNode,e};var oC={bundleType:0,version:"19.3.1",rendererPackageName:"react-dom",currentDispatcherRef:Ht,reconcilerVersion:"19.3.1"};if(typeof __REACT_DEVTOOLS_GLOBAL_HOOK__!="undefined"&&(Tl=__REACT_DEVTOOLS_GLOBAL_HOOK__,!Tl.isDisabled&&Tl.supportsFiber))try{lc=Tl.inject(oC),ci=Tl}catch{}var Tl;Yd.createRoot=function(e,t){if(!iy(e))throw Error(tt(299));var n=!1,i="",s=Pb,a=Fb,r=Bb;return t!=null&&(t.unstable_strictMode===!0&&(n=!0),t.identifierPrefix!==void 0&&(i=t.identifierPrefix),t.onUncaughtError!==void 0&&(s=t.onUncaughtError),t.onCaughtError!==void 0&&(a=t.onCaughtError),t.onRecoverableError!==void 0&&(r=t.onRecoverableError)),t=JS(e,1,!1,null,null,n,i,null,s,a,r,n1),e[No]=t.current,Hg(e),new Kg(t)};Yd.hydrateRoot=function(e,t,n){if(!iy(e))throw Error(tt(299));var i=!1,s="",a=Pb,r=Fb,o=Bb,l=null;return n!=null&&(n.unstable_strictMode===!0&&(i=!0),n.identifierPrefix!==void 0&&(s=n.identifierPrefix),n.onUncaughtError!==void 0&&(a=n.onUncaughtError),n.onCaughtError!==void 0&&(r=n.onCaughtError),n.onRecoverableError!==void 0&&(o=n.onRecoverableError),n.formState!==void 0&&(l=n.formState)),t=JS(e,1,!0,t,n!=null?n:null,i,s,l,a,r,o,n1),t.context=QS(null),n=t.current,i=di(),i=$m(i),s=Sa(i),s.callback=null,Ma(n,s,i),n=i,t.current.lanes=n,uc(t,n),fs(t),e[No]=t.current,Hg(e),new qd(t)};Yd.version="19.3.1"});var r1=ws((iL,a1)=>{"use strict";function s1(){if(!(typeof __REACT_DEVTOOLS_GLOBAL_HOOK__=="undefined"||typeof __REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE!="function"))try{__REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE(s1)}catch(e){console.error(e)}}s1(),a1.exports=i1()});function l1(){try{let e=window.localStorage.getItem(o1);if(!e)return{};let t=JSON.parse(e);return t&&typeof t=="object"?t:{}}catch{return{}}}function lC(e){if(!e)return;let t=Jg.get(e);if(t)return t;let n=l1()[e];if(typeof n=="string"&&n)return Jg.set(e,n),n}function hs(e){if(!(!(e!=null&&e.id)||!e.state_token)){Jg.set(e.id,e.state_token);try{let t=l1();delete t[e.id],t[e.id]=e.state_token;let n=Object.keys(t);if(n.length>20)for(let i of n.slice(0,n.length-20))delete t[i];window.localStorage.setItem(o1,JSON.stringify(t))}catch{}}}function c1(e,t=!1){let n={};t&&(n["Content-Type"]="application/json");let i=lC(e);return i&&i.length<=28e3&&(n["X-WorkPilot-State"]=i),n}async function ei(e,t,n="POST",i){let s=t!==void 0,a=c1(i,s),r=await fetch(e,{method:n,...Object.keys(a).length?{headers:a}:{},...s?{body:JSON.stringify(t)}:{}});if(!r.ok){let o=`Request failed (${r.status})`;try{o=(await r.json()).detail||o}catch{}throw new Error(o)}return r.json()}async function cC(e,t){var r,o;let n=await fetch("/api/sessions/stream",{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify(e)});if(!n.ok||!n.body)throw new Error(`Could not start simulation (${n.status}). Please retry.`);let i=n.body.getReader(),s=new TextDecoder,a="";for(;;){let{value:l,done:c}=await i.read();a+=s.decode(l,{stream:!c});let f;for(;(f=a.indexOf(`

`))>=0;){let p=a.slice(0,f);a=a.slice(f+2);let d=(r=p.split(`
`).find(b=>b.startsWith("event:")))==null?void 0:r.slice(6).trim(),h=(o=p.split(`
`).find(b=>b.startsWith("data:")))==null?void 0:o.slice(5).trim();if(!h)continue;let x=JSON.parse(h);if(d==="progress"&&t(x),d==="error")throw new Error(x.detail||"Scenario preparation failed. Please retry.");if(d==="done"){let b=x;return hs(b),await i.cancel(),b}}if(c)break}throw new Error("Scenario preparation connection closed. Please retry.")}var o1,Jg,An,Qg=Fi(()=>{"use strict";o1="workpilot_session_tokens_v1",Jg=new Map;An={startStream:cC,start:async e=>{let t=await ei("/api/sessions",e);return hs(t),t},get:async e=>{let t=await ei(`/api/sessions/${e}`,void 0,"GET",e);return hs(t),t},respond:async(e,t,n)=>{let i=await ei(`/api/sessions/${e}/respond`,{event_id:t,text:n},"POST",e);return hs(i.session),i},respondStream:async(e,t,n,i)=>{var c,f,p;let s=await fetch(`/api/sessions/${e}/respond/stream`,{method:"POST",headers:c1(e,!0),body:JSON.stringify({event_id:t,text:n})});if(!s.ok){let d=`Request failed (${s.status})`;try{d=(await s.json()).detail||d}catch{}i.onError(d);return}if(!s.body){let d=await ei(`/api/sessions/${e}/respond`,{event_id:t,text:n},"POST",e);hs(d.session),i.onDone(d);return}let a=s.body.getReader(),r=new TextDecoder,o="",l=!1;for(;;){let{value:d,done:h}=await a.read();d&&(o+=r.decode(d,{stream:!h}));let x=o.indexOf(`

`);for(;x!==-1;){let b=o.slice(0,x);o=o.slice(x+2);let g="message",u="";for(let m of b.split(/\r?\n/))m.startsWith("event:")?g=m.slice(6).trim():m.startsWith("data:")&&(u+=m.slice(5).trim());if(u){let m=JSON.parse(u);if(g==="start")(c=i.onStart)==null||c.call(i,m);else if(g==="delta")(f=i.onDelta)==null||f.call(i,String(m.text||""));else if(g==="reset")(p=i.onReset)==null||p.call(i);else if(g==="done"){l=!0;let _=m;hs(_.session),i.onDone(_)}else g==="error"&&(l=!0,hs(m.session),i.onError(String(m.detail||"Generation failed"),m.session))}x=o.indexOf(`

`)}if(h)break}l||i.onError("Stream ended unexpectedly before completion.")},submitPlan:async(e,t)=>{let n=await ei(`/api/sessions/${e}/plan`,t,"POST",e);return hs(n.session),n},evaluate:async e=>{let t=await ei(`/api/sessions/${e}/evaluate`,void 0,"POST",e);return hs(t.session),t},llmStatus:()=>ei("/api/llm-status",void 0,"GET"),agentsStatus:()=>ei("/api/agents/status",void 0,"GET"),agentTraces:e=>ei(`/api/sessions/${e}/agent-traces`,void 0,"GET",e),smokeTest:()=>ei("/api/agents/smoke-test",void 0,"POST"),history:()=>ei("/api/history",void 0,"GET"),sessionsList:()=>ei("/api/sessions",void 0,"GET"),sessionAgentsStatus:e=>ei(`/api/sessions/${e}/agents-status`,void 0,"GET",e),retry:async e=>{let t=await ei(`/api/sessions/${e}/retry`,void 0,"POST",e);return hs(t.session),t}}});var Fo,jg,$g,t0,e0,u1=Fi(()=>{"use strict";Fo=e=>"generated_by"in e,jg=["Operations Associate","Project Coordinator","Customer Success Associate","Product Operations Associate","Business Analyst"],$g=["Software/SaaS","Retail","Healthcare administration","Logistics","Finance operations","E-commerce"],t0=["beginner","intermediate","high pressure"],e0=["customer escalation","missed deadline","budget reduction","team conflict","unexpected technical blocker","vendor failure","scope change","operational incident"]});var Di,Zd,Kd=Fi(()=>{"use strict";Di={scenario_director:{name:"Scenario Director",role:"Scenario designer",when:"When a simulation starts",contribution:"Creates the incident, constraints, timeline and conversation plan."},manager_agent:{name:"Manager Agent",role:"Your manager",when:"At the opening and during priority changes",contribution:"Sets business expectations and challenges your decisions."},teammate_agent:{name:"Teammate Agent",role:"Your colleague",when:"During operational discussions",contribution:"Raises dependencies, shares blockers and negotiates responsibilities."},client_agent:{name:"Client Agent",role:"Customer representative",when:"When customer impact or commitments arise",contribution:"Explains external concerns and asks for credible updates."},evaluator_agent:{name:"Evaluator Agent",role:"Independent reviewer",when:"After the conversation and plan",contribution:"Reviews your actual responses against the five workplace skills."}},Zd=["scenario_director","manager_agent","teammate_agent","client_agent","evaluator_agent"]});function n0({onStart:e,loading:t,error:n,onHistory:i,onDemo:s,onSimulation:a,onBack:r,setupOnly:o=!1,progress:l}){let[c,f]=(0,E.useState)(null),[p,d]=(0,E.useState)("fast"),[h,x]=(0,E.useState)(jg[0]),[b,g]=(0,E.useState)($g[0]),[u,m]=(0,E.useState)(t0[1]),[_,y]=(0,E.useState)(e0[7]),[T,A]=(0,E.useState)(null);(0,E.useEffect)(()=>{An.llmStatus().then(A).catch(()=>A(null))},[]);let v=T!=null&&T.models?T.models[p]:null,S=()=>{f("ai"),e({mode:"ai",speed_mode:p,role:h,industry:b,difficulty:u,scenario_type:_})},D={beginner:"Guided challenge with clear objectives and space to ask questions.",intermediate:"A realistic workday with competing priorities and stakeholder needs.","high pressure":"Time-sensitive decisions, ambiguity, and escalation risk."},C={"customer escalation":"Address a customer concern while aligning an internal response.","missed deadline":"Reset expectations and recover a delivery plan after a slip.","budget reduction":"Reprioritise work as available budget or capacity changes.","team conflict":"Bring different viewpoints together around a workable decision.","unexpected technical blocker":"Protect delivery when a critical technical issue emerges.","vendor failure":"Manage delivery risk when an external partner misses a commitment.","scope change":"Assess a new request against impact, time, and current commitments.","operational incident":"Coordinate a calm, structured response to a live issue."};return E.default.createElement("div",{className:o?"card simulation-setup":"card center landing-card"},!o&&E.default.createElement(E.default.Fragment,null,E.default.createElement("div",{className:"landing-hero"},E.default.createElement("span",{className:"eyebrow"},E.default.createElement("i",{className:"status-spark"})," WORKPILOT V3 \xB7 WORKPLACE SIMULATOR"),E.default.createElement("h1",{className:"logo"},"Practice real decisions",E.default.createElement("br",null),E.default.createElement("span",null,"before they count.")),E.default.createElement("p",{className:"tagline"},"WorkPilot places you in a realistic workplace challenge. Respond to AI stakeholders, adapt as the situation changes, and review your decisions."),E.default.createElement("div",{className:"hero-actions"},E.default.createElement("button",{className:"btn primary",disabled:t,onClick:a},"Open simulation"),E.default.createElement("button",{className:"btn hero-secondary",disabled:t,onClick:s},"Try interactive demo")),E.default.createElement("p",{className:"hero-note"},"Fast Mode uses five concise turns. Full Mode adds more detail and can include extra turns."),t&&c==="ai"&&E.default.createElement(d1,{progress:l}),n&&E.default.createElement("div",{className:"alert error",role:"alert"},n),T&&!T.connected&&E.default.createElement("p",{className:"hero-note"},"Live AI is unavailable. Explore the interactive demo or open settings for connection details."),E.default.createElement("div",{className:"landing-proof"},E.default.createElement("span",null,"01 ",E.default.createElement("b",null,"Understand the challenge")),E.default.createElement("span",null,"02 ",E.default.createElement("b",null,"Decide with stakeholders")),E.default.createElement("span",null,"03 ",E.default.createElement("b",null,"Review your skills")))),E.default.createElement("details",{className:"landing-guide"},E.default.createElement("summary",null,"Meet the five agents ",E.default.createElement("span",null,"Roles and contributions")),E.default.createElement("div",{className:"guide-list"},Zd.map(L=>E.default.createElement("div",{key:L},E.default.createElement("strong",null,Di[L].name),E.default.createElement("small",null,Di[L].role," \xB7 ",Di[L].when),E.default.createElement("p",null,Di[L].contribution)))))),o&&E.default.createElement(E.default.Fragment,null,E.default.createElement("div",{className:"setup-intro"},E.default.createElement("span",{className:"eyebrow"},"WORKPLACE SIMULATION"),E.default.createElement("h1",null,"Prepare your simulation"),E.default.createElement("p",null,"Choose your workplace challenge and start when you are ready.")),E.default.createElement("div",{className:"simulation-settings"},E.default.createElement("div",{className:"panel setup-panel"},E.default.createElement("div",{className:"setup-heading"},E.default.createElement("div",null,E.default.createElement("span",{className:"eyebrow"},"YOUR NEXT CHALLENGE"),E.default.createElement("h2",null,"Simulation settings")),E.default.createElement("span",{className:"live-tag"},"LIVE AI")),T&&E.default.createElement("p",{className:"meta"},T.connected?`LLM configured (${v?`${v.scenario} / ${v.stakeholder}`:`model: ${T.model}`}). Every scenario and stakeholder message is generated live.`:`AI mode unavailable: ${T.note}`),E.default.createElement("div",{className:"wo-speed-row",role:"group","aria-label":"Simulation speed mode"},E.default.createElement("button",{type:"button",className:"wo-speed-btn"+(p==="fast"?" active":""),onClick:()=>d("fast"),disabled:t},E.default.createElement("strong",null,E.default.createElement("span",{className:"mode-index"},"01")," Fast Mode"),E.default.createElement("span",null,"Low-latency streaming \xB7 5 concise turns \xB7 full evaluation")),E.default.createElement("button",{type:"button",className:"wo-speed-btn"+(p==="full"?" active":""),onClick:()=>d("full"),disabled:t},E.default.createElement("strong",null,E.default.createElement("span",{className:"mode-index"},"02")," Full Mode"),E.default.createElement("span",null,"Richer scenario \xB7 detailed dialogue \xB7 deeper evaluation"))),E.default.createElement("div",{className:"grid2"},E.default.createElement("div",null,E.default.createElement("label",null,"Job role"),E.default.createElement("select",{value:h,onChange:L=>x(L.target.value)},jg.map(L=>E.default.createElement("option",{key:L},L)))),E.default.createElement("div",null,E.default.createElement("label",null,"Industry"),E.default.createElement("select",{value:b,onChange:L=>g(L.target.value)},$g.map(L=>E.default.createElement("option",{key:L},L)))),E.default.createElement("div",null,E.default.createElement("label",null,"Difficulty"),E.default.createElement("select",{value:u,onChange:L=>m(L.target.value)},t0.map(L=>E.default.createElement("option",{key:L},L)))),E.default.createElement("div",null,E.default.createElement("label",null,"Scenario type"),E.default.createElement("select",{value:_,onChange:L=>y(L.target.value)},e0.map(L=>E.default.createElement("option",{key:L},L))))),E.default.createElement("div",{className:"choice-context","aria-live":"polite"},E.default.createElement("div",null,E.default.createElement("span",{className:"choice-symbol"},u==="beginner"?"01":u==="intermediate"?"02":"03"),E.default.createElement("span",null,E.default.createElement("strong",null,u.replace(/\b\w/g,L=>L.toUpperCase())," level"),E.default.createElement("small",null,D[u]))),E.default.createElement("div",null,E.default.createElement("span",{className:"choice-symbol"},"\u2197"),E.default.createElement("span",null,E.default.createElement("strong",null,_.replace(/\b\w/g,L=>L.toUpperCase())),E.default.createElement("small",null,C[_])))),E.default.createElement("div",{className:"selection-note"},p==="fast"?"Fast Mode optimizes prompts, token budgets, and streaming for immediate stakeholder replies.":"Full Mode generates extended scenarios (5\u20137 turns), richer stakeholder replies, and higher-reasoning evaluation."),E.default.createElement("button",{className:"btn primary start-button",disabled:t||(T?!T.connected:!1),onClick:S},t&&c==="ai"?"Preparing simulation\u2026":"Start with these settings"),T&&!T.connected&&E.default.createElement("p",{className:"note"},"Start the Demo Mode below, or configure LLM_API_KEY on the server."))),t&&E.default.createElement("div",{className:"setup-progress"},E.default.createElement(d1,{progress:l})),n&&E.default.createElement("div",{className:"alert error",role:"alert"},n),E.default.createElement("button",{className:"btn ghost",onClick:r,disabled:t},"Back to home")),!o&&E.default.createElement("button",{className:"btn ghost",onClick:i},"View simulation history"))}function d1({progress:e}){var s,a;let[t]=(0,E.useState)(()=>Date.now()),[n,i]=(0,E.useState)(0);return(0,E.useEffect)(()=>{let r=window.setInterval(()=>i(Math.floor((Date.now()-t)/1e3)),1e3);return()=>window.clearInterval(r)},[t]),E.default.createElement("div",{className:"generation-progress",role:"status","aria-live":"polite"},E.default.createElement("span",{className:"progress-spinner","aria-hidden":"true"}),E.default.createElement("div",null,E.default.createElement("strong",null,(s=e==null?void 0:e.title)!=null?s:"Connecting to scenario preparation"),E.default.createElement("small",null,(a=e==null?void 0:e.detail)!=null?a:"Waiting for the server to accept your request.")),E.default.createElement("span",{className:"elapsed"},n,"s elapsed"))}function f1({briefing:e,onBegin:t,mode:n,speedMode:i,context:s}){return E.default.createElement("div",{className:"card briefing-card"},E.default.createElement("span",{className:"eyebrow"},"SIMULATION BRIEFING \xB7 STEP 01"),E.default.createElement("h1",null,"Here\u2019s the situation."),E.default.createElement("p",{className:"meta"},E.default.createElement("span",{className:"badge "+(n==="ai"?"ok":"warn")},n==="ai"?"AI SIMULATION \u2014 generated live by the Scenario Director":"DEMO MODE \u2014 fixed deterministic scenario"),n==="ai"&&E.default.createElement(E.default.Fragment,null," ",E.default.createElement("span",{className:"badge"},i==="fast"?"FAST MODE":"FULL MODE"))),E.default.createElement("div",{className:"panel"},E.default.createElement("div",{className:"meta"},e.company," \xB7 ",e.product),E.default.createElement("strong",null,e.role," \u2014 ",e.scenario),E.default.createElement("pre",{className:"briefing-text"},e.text),E.default.createElement("div",{className:"meta"},"\u2014 ",e.manager)),s&&E.default.createElement(h1,{context:s}),E.default.createElement("button",{className:"btn primary",onClick:t},"Begin conversation"))}function h1({context:e}){let t=e.timeline,n=(t==null?void 0:t.deadline_relation)==="same"?"Recovery and SLA deadlines coincide.":(t==null?void 0:t.deadline_relation)==="recovery_before_sla"?"Recovery target is before the SLA breach.":"Recovery target is after the SLA breach.",i=s=>s.replace("T"," ");return E.default.createElement("div",{className:"panel small scenario-context"},E.default.createElement("strong",null,"Scenario context"),E.default.createElement("p",{className:"meta"},e.company," (",e.industry,") \xB7 ",e.job_role," \xB7 difficulty: ",e.difficulty," \xB7 type: ",e.scenario_type),E.default.createElement("p",null,e.central_problem),E.default.createElement("ul",null,e.constraints.map((s,a)=>E.default.createElement("li",{key:a},s))),E.default.createElement("p",{className:"meta"},"Deadline: ",e.key_deadline),t&&E.default.createElement("div",{className:"timeline-facts"},E.default.createElement("strong",null,"Scenario timeline \xB7 ",t.timezone),E.default.createElement("dl",null,E.default.createElement("dt",null,"Incident began"),E.default.createElement("dd",null,i(t.incident_started_at)),E.default.createElement("dt",null,"Current scenario time"),E.default.createElement("dd",null,i(t.current_time)),E.default.createElement("dt",null,"SLA breach"),E.default.createElement("dd",null,i(t.sla_deadline)," \xB7 ",t.sla_minutes_remaining," min left"),E.default.createElement("dt",null,"Recovery target"),E.default.createElement("dd",null,i(t.recovery_deadline)," \xB7 ",t.recovery_minutes_remaining," min left")),E.default.createElement("p",null,n," ",t.deadline_relationship),E.default.createElement("p",null,E.default.createElement("strong",null,"Business impact")," \xB7 ",t.business_impact)),E.default.createElement("p",{className:"meta"},"Stakeholders: ",e.manager," (manager) \xB7 ",e.teammate," (teammate) \xB7 ",e.client," (client)"),E.default.createElement("p",{className:"meta"},"Final deliverable: ",e.final_deliverable))}function p1({session:e,currentEvent:t,onReplied:n,onFinish:i,onRetry:s,onBusy:a,onStreamingAgent:r,onStreamingResponse:o,onSessionPatch:l,retrying:c,retryError:f}){var L,F,P;let p=(L=e.total)!=null?L:e.events.length,[d,h]=(0,E.useState)(""),[x,b]=(0,E.useState)(!1),[g,u]=(0,E.useState)(null),[m,_]=(0,E.useState)(null),[y,T]=(0,E.useState)(null),[A,v]=(0,E.useState)("");if(e.mode==="ai"&&e.answered<p&&(!t||((F=e.responses)!=null?F:[]).some(N=>N.event_id===t.id)))return E.default.createElement("div",{className:"card"},E.default.createElement("h2",null,"Your reply was saved"),E.default.createElement("p",null,"The next stakeholder response still needs to be generated. Retry to continue from your saved reply."),f&&E.default.createElement("div",{className:"alert error",role:"alert"},f),E.default.createElement("button",{className:"btn primary",onClick:s,disabled:c},c?"Generating response\u2026":"Retry stakeholder response"));if(!t)return E.default.createElement("div",{className:"card center"},E.default.createElement("h2",null,"Conversations complete"),E.default.createElement("p",null,"You answered all ",p," messages. Next: your recovery plan."),E.default.createElement("button",{className:"btn primary",onClick:i},"Continue to recovery plan"));let D=async()=>{let N=d.trim();if(!N){u("Write a reply before sending.");return}b(!0),u(null),_(N),T(null),v(""),a==null||a(!0);try{await An.respondStream(e.id,t.id,N,{onStart:z=>{T(z),r==null||r(z.agent)},onDelta:z=>{o==null||o(!0),v(W=>W+z)},onReset:()=>{o==null||o(!1),v("")},onDone:z=>{h(""),_(null),T(null),v(""),r==null||r(null),n(z.session,z.next_event)},onError:(z,W)=>{_(null),T(null),v(""),r==null||r(null),W&&(l==null||l(W)),u(z)}})}catch(z){_(null),T(null),v(""),r==null||r(null),u(z.message)}finally{b(!1),a==null||a(!1)}},C={};for(let N of(P=e.responses)!=null?P:[])C[N.event_id]=N.text;return E.default.createElement("div",{className:"chat-layout single"},E.default.createElement("div",{className:"card chat-main"},E.default.createElement("div",{className:"progress",role:"progressbar"},"Message ",e.answered+1," of ",p,e.mode==="ai"&&E.default.createElement("span",{className:"meta"}," \xB7 ",e.speed_mode==="fast"?"Fast Mode":"Full Mode"),E.default.createElement("span",{className:"meter"},E.default.createElement("span",{style:{width:`${e.answered/Math.max(p,1)*100}%`}}))),E.default.createElement("div",{className:"current-objective"},E.default.createElement("span",{className:"eyebrow"},"CURRENT OBJECTIVE"),E.default.createElement("strong",null,t.prompt)),e.events.slice(0,e.answered).map(N=>E.default.createElement(E.default.Fragment,{key:N.id},E.default.createElement("div",{className:"message other"},E.default.createElement("div",{className:"who"},N.speaker," ",E.default.createElement("span",{className:"meta"},"\xB7 ",N.channel)),E.default.createElement("p",null,N.text)),C[N.id]&&E.default.createElement("div",{className:"message self"},E.default.createElement("div",{className:"who"},"You ",E.default.createElement("span",{className:"meta"},"\xB7 reply")),E.default.createElement("p",null,C[N.id])))),E.default.createElement("div",{className:"message other"+(x?"":" active-msg")},E.default.createElement("div",{className:"who"},t.speaker," ",E.default.createElement("span",{className:"meta"},"\xB7 ",t.channel)),E.default.createElement("p",null,t.text)),m&&E.default.createElement("div",{className:"message self"},E.default.createElement("div",{className:"who"},"You ",E.default.createElement("span",{className:"meta"},"\xB7 reply")),E.default.createElement("p",null,m)),x&&E.default.createElement("div",{className:"message other streaming active-msg","aria-live":"polite"},E.default.createElement("div",{className:"who"},y?y.speaker:e.mode==="ai"?"Next stakeholder":t.speaker,E.default.createElement("span",{className:"meta"}," \xB7 typing"),E.default.createElement("span",{className:"wo-typing-dots","aria-hidden":"true"},E.default.createElement("span",null),E.default.createElement("span",null),E.default.createElement("span",null))),A?E.default.createElement("p",{className:"wo-stream-text"},A,E.default.createElement("span",{className:"wo-stream-cursor","aria-hidden":"true"})):E.default.createElement("p",{className:"meta"},e.mode==="ai"?"Preparing response\u2026":"\u2026")),g&&E.default.createElement("div",{className:"alert error",role:"alert"},g),g&&e.mode==="ai"&&s&&E.default.createElement("button",{className:"btn",onClick:s,disabled:x},"Retry agent generation (your answer is kept)"),E.default.createElement("div",{className:"wo-composer"},E.default.createElement("div",{className:"wo-composer-head"},E.default.createElement("span",{className:"wo-mention-pill"},"@",t.speaker.split(" (")[0]),E.default.createElement("label",{className:"prompt",htmlFor:"reply"},"Your reply")),E.default.createElement("textarea",{id:"reply",value:d,onChange:N=>h(N.target.value),rows:3,placeholder:`Reply to ${t.speaker.split(" (")[0]}\u2026`,disabled:x}),E.default.createElement("div",{className:"wo-composer-foot"},E.default.createElement("span",{className:"meta"},"Be concrete about owners, timelines, and trade-offs."),E.default.createElement("button",{className:"btn primary",onClick:D,disabled:x},x?e.mode==="ai"?"Stakeholder responding\u2026":"Sending\u2026":"Send reply"))),e.blueprint&&E.default.createElement("details",{className:"context-disclosure"},E.default.createElement("summary",null,"Scenario constraints and timeline"),E.default.createElement(h1,{context:e.blueprint}))))}function m1({session:e,onSubmitted:t,onEvaluate:n,report:i,externalError:s}){var b,g;let[a,r]=(0,E.useState)((b=e.plan)!=null?b:hC(e)),[o,l]=(0,E.useState)(null),[c,f]=(0,E.useState)(null),p=e.luxor_result,d=(u,m)=>{var A;let _=(A=a.tasks[u])==null?void 0:A.title,y=m.title,T=a.tasks.map((v,S)=>S===u?{...v,...m}:y!==void 0&&_&&y!==_&&v.depends_on.includes(_)?{...v,depends_on:v.depends_on.map(D=>D===_?y:D)}:v);r({...a,tasks:T})},h=async()=>{l("submit"),f(null);try{let u=await An.submitPlan(e.id,a);t(u.session,u.luxor_result)}catch(u){f(u.message)}finally{l(null)}},x=async()=>{l("eval"),f(null);try{await n()}catch(u){f(u.message)}finally{l(null)}};return E.default.createElement("div",{className:"card"},E.default.createElement("h2",null,e.mode==="ai"?"Action & Recovery Plan":"Launch Recovery Plan"),E.default.createElement("p",{className:"meta"},e.mode==="ai"&&e.blueprint?`Deliverable: ${e.blueprint.final_deliverable} \u2014 validated in the sandbox.`:"Structured plan \u2014 the sandbox will check owners, deadlines, priorities, dependencies and schedule consistency."),E.default.createElement("label",null,e.mode==="ai"?"Target completion / launch date":"Launch date"),((g=e.blueprint)==null?void 0:g.timeline)&&E.default.createElement("p",{className:"meta"},"Scenario recovery target: ",e.blueprint.timeline.recovery_deadline," (",e.blueprint.timeline.timezone,"). Set task dates to fit your plan."),E.default.createElement("input",{type:"date",value:a.launch_date,onChange:u=>r({...a,launch_date:u.target.value})}),a.tasks.map((u,m)=>E.default.createElement("fieldset",{className:"task",key:m},E.default.createElement("legend",null,"Task ",m+1),E.default.createElement("label",null,"What needs doing?"),E.default.createElement("input",{value:u.title,onChange:_=>d(m,{title:_.target.value}),placeholder:"e.g. Fix migration script (blocker)"}),E.default.createElement("div",{className:"grid2"},E.default.createElement("div",null,E.default.createElement("label",null,"Owner"),E.default.createElement("input",{value:u.owner,onChange:_=>d(m,{owner:_.target.value}),placeholder:"Who owns it?"})),E.default.createElement("div",null,E.default.createElement("label",null,"Deadline"),E.default.createElement("input",{type:"date",value:u.deadline,onChange:_=>d(m,{deadline:_.target.value})}))),E.default.createElement("label",null,"Priority"),E.default.createElement("select",{value:u.priority,onChange:_=>d(m,{priority:_.target.value})},E.default.createElement("option",{value:"high"},"high"),E.default.createElement("option",{value:"medium"},"medium"),E.default.createElement("option",{value:"low"},"low")),E.default.createElement("label",null,"Depends on (must finish before this task)"),a.tasks.filter(_=>_.title!==u.title).length===0&&E.default.createElement("p",{className:"meta"},"No other tasks to depend on yet."),a.tasks.map((_,y)=>{if(!_.title||y===m)return null;let T=u.depends_on.includes(_.title),A=!T&&pC(a.tasks,m,_.title),v=T&&_.deadline&&u.deadline&&_.deadline>=u.deadline;return E.default.createElement("label",{className:"check",key:y},E.default.createElement("input",{type:"checkbox",checked:T,disabled:A,onChange:S=>{let D=S.target.checked?[...u.depends_on,_.title]:u.depends_on.filter(C=>C!==_.title);d(m,{depends_on:D})}})," ",_.title,A&&E.default.createElement("span",{className:"meta"}," (blocked: circular dependency)"),v&&E.default.createElement("span",{className:"bad-text"}," (due ",_.deadline," \u2014 must be before ",u.deadline,")"))}))),E.default.createElement("button",{className:"btn ghost",onClick:()=>r({...a,tasks:[...a.tasks,uC()]})},"+ Add task"),a.tasks.length>1&&E.default.createElement("button",{className:"btn ghost",onClick:()=>r({...a,tasks:a.tasks.slice(0,-1)})},"\u2212 Remove last task"),E.default.createElement("label",{className:"check"},E.default.createElement("input",{type:"checkbox",checked:a.stakeholder_communication,onChange:u=>r({...a,stakeholder_communication:u.target.checked})}),"Plan includes briefing stakeholders (client, leadership)"),E.default.createElement("label",null,"Risk / contingency note"),E.default.createElement("textarea",{rows:2,value:a.risk_note,onChange:u=>r({...a,risk_note:u.target.value}),placeholder:"What's the fallback if the fix slips?"}),c&&E.default.createElement("div",{className:"alert error",role:"alert"},c),s&&E.default.createElement("div",{className:"alert error",role:"alert"},s," You can retry the assessment."),p?E.default.createElement(E.default.Fragment,null,E.default.createElement(mC,{lux:p}),!i&&E.default.createElement("div",{style:{display:"flex",gap:"0.75rem",flexWrap:"wrap",alignItems:"center"}},E.default.createElement("button",{className:p.validation.passed?"btn ghost":"btn primary",onClick:h,disabled:o!==null},o==="submit"?"Validating in sandbox\u2026":"Re-run sandbox validation"),E.default.createElement("button",{className:p.validation.passed?"btn primary":"btn ghost",onClick:x,disabled:o!==null},o==="eval"?e.mode==="ai"?"Evaluator Agent assessing\u2026":"Evaluating\u2026":"Get my performance report"))):E.default.createElement("button",{className:"btn primary",onClick:h,disabled:o==="submit"},o==="submit"?"Validating in sandbox\u2026":"Submit plan \u2192 run sandbox validation"))}function mC({lux:e}){let t=e.validation;return E.default.createElement("div",{className:"panel luxor","aria-live":"polite"},E.default.createElement("strong",null,"\u{1F9EA} Sandbox execution \u2014 ",e.status)," ",E.default.createElement("span",{className:"badge "+(e.execution.verified?"ok":"warn")},e.execution.verified?"Luxor Sandbox (live)":"LOCAL FALLBACK RUNNER \u2014 not the real Luxor service (no API key configured)"),E.default.createElement("p",{className:"mono"},"session: ",e.execution.session_id),E.default.createElement("p",{className:t.passed?"ok-text":"bad-text"},t.summary),t.findings.length>0?E.default.createElement("ul",{className:"findings"},t.findings.map((n,i)=>E.default.createElement("li",{key:i,className:n.severity},E.default.createElement("span",{className:"badge"},n.severity)," ",n.message))):E.default.createElement("p",{className:"meta"},"No findings \u2014 the plan passed all checks."))}function g1({report:e,onRestart:t,onHistory:n}){var i,s;return E.default.createElement("div",{className:"card report-card"},E.default.createElement("div",{className:"report-hero"},E.default.createElement("div",null,E.default.createElement("span",{className:"eyebrow"},"WORKPILOT \xB7 PERFORMANCE REVIEW"),E.default.createElement("h1",null,"Performance report"),E.default.createElement("p",{className:"meta"},Fo(e)?e.overall!=null?`Overall ${e.overall.toFixed(1)} / 5`:"Overall: not enough assessed dimensions":`Overall ${e.overall.toFixed(1)} / 5`," \u2014 simulation exercise only"),Fo(e)&&e.overall_summary&&E.default.createElement("p",null,e.overall_summary)),E.default.createElement("div",{className:"overall-score"},E.default.createElement("strong",null,e.overall==null?"\u2014":e.overall.toFixed(1)),E.default.createElement("span",null,e.overall==null?"NOT ASSESSED":"OUT OF 5"),E.default.createElement("div",{className:"score-track"},E.default.createElement("i",{style:{width:`${Math.max(0,Math.min(100,((i=e.overall)!=null?i:0)*20))}%`}})))),E.default.createElement("section",{className:"report-section"},E.default.createElement("span",{className:"eyebrow"},"CORE COMPETENCIES"),E.default.createElement("h2",null,"How you showed up"),E.default.createElement("div",{className:"competency-grid"},Fo(e)?e.dimensions.map(a=>E.default.createElement(vC,{key:a.dimension,d:a})):e.dimensions.map(a=>E.default.createElement(gC,{key:a.dimension,d:a})))),E.default.createElement("div",{className:"report-insights"},E.default.createElement("section",{className:"insight-panel"},E.default.createElement("h3",null,"Strengths"),E.default.createElement("ul",null,e.strengths.map(a=>E.default.createElement("li",{key:a},a))),!Fo(e)&&((s=e.stretch_opportunities)!=null&&s.length)?E.default.createElement(E.default.Fragment,null,E.default.createElement("h3",null,"Stretch opportunities"),E.default.createElement("ul",null,e.stretch_opportunities.map(a=>E.default.createElement("li",{key:a},a)))):null,E.default.createElement("h3",null,"Areas for improvement"),E.default.createElement("ul",null,e.areas_for_improvement.map(a=>E.default.createElement("li",{key:a},a))),!Fo(e)&&e.improvement_note?E.default.createElement("p",{className:"note"},e.improvement_note):null),E.default.createElement("section",{className:"insight-panel next-challenge"},E.default.createElement("h3",null,"Recommended next challenge"),E.default.createElement("p",null,e.recommended_next_challenge))),E.default.createElement("div",{className:"panel small"},E.default.createElement("strong",null,"Plan validation (separate from skill scores):")," ",e.plan_validation.passed?"passed":"failed"," \u2014 ",e.plan_validation.summary,!e.plan_validation.verified&&E.default.createElement("span",{className:"meta"}," (local fallback sandbox, not the real Luxor service)")),E.default.createElement("div",{className:"alert disclaimer"},e.disclaimer),E.default.createElement("button",{className:"btn primary",onClick:t},"Start a new simulation")," ",E.default.createElement("button",{className:"btn ghost",onClick:n},"Compare with history"))}function v1({score:e}){let t=e!=null?e:0;return E.default.createElement("span",{className:"score","aria-label":e==null?"not assessed":`score ${e} out of 5`},[1,2,3,4,5].map(n=>E.default.createElement("span",{key:n,className:n<=t?"star on":"star"},"\u2605")))}function gC({d:e}){return E.default.createElement("div",{className:"dim competency-card"},E.default.createElement("div",{className:"dim-head"},E.default.createElement("strong",null,e.dimension[0].toUpperCase()+e.dimension.slice(1)),E.default.createElement(v1,{score:e.score})),e.evidence.map((t,n)=>E.default.createElement("blockquote",{key:n},"\u201C",t.quote,"\u201D",E.default.createElement("footer",null,"\u2014 from ",t.source))),e.notes&&E.default.createElement("p",{className:"note"},e.notes))}function vC({d:e}){return E.default.createElement("div",{className:"dim competency-card"},E.default.createElement("div",{className:"dim-head"},E.default.createElement("strong",null,e.dimension[0].toUpperCase()+e.dimension.slice(1)),e.assessed?E.default.createElement(v1,{score:e.score}):E.default.createElement("span",{className:"badge warn"},"Not assessed")),E.default.createElement("p",null,e.explanation),e.what_went_well&&E.default.createElement("p",{className:"note"},E.default.createElement("strong",null,"What went well")," \xB7 ",e.what_went_well),e.what_to_improve&&E.default.createElement("p",{className:"note"},E.default.createElement("strong",null,"To improve")," \xB7 ",e.what_to_improve),e.recommendation&&E.default.createElement("p",{className:"note"},E.default.createElement("strong",null,"Recommendation")," \xB7 ",e.recommendation))}function x1({onBack:e,onOpen:t}){let[n,i]=(0,E.useState)(null),[s,a]=(0,E.useState)(null);return(0,E.useEffect)(()=>{An.history().then(r=>i(r.sessions)).catch(r=>a(r.message))},[]),E.default.createElement("div",{className:"card"},E.default.createElement("h2",null,"Simulation History"),E.default.createElement("p",{className:"meta"},"Compare your previous attempts. Scores are simulation feedback only and do not predict real hiring success."),s&&E.default.createElement("div",{className:"alert error",role:"alert"},s),n?n.length===0?E.default.createElement("p",{className:"meta"},"No simulations yet."):E.default.createElement("table",{className:"history-table"},E.default.createElement("thead",null,E.default.createElement("tr",null,E.default.createElement("th",null,"When"),E.default.createElement("th",null,"Mode"),E.default.createElement("th",null,"Session"),E.default.createElement("th",null,"Overall"),E.default.createElement("th",null,"Ownership"),E.default.createElement("th",null,"Priorit."),E.default.createElement("th",null,"Comm."),E.default.createElement("th",null,"Collab."),E.default.createElement("th",null,"Adapt."),E.default.createElement("th",null))),E.default.createElement("tbody",null,n.map(r=>E.default.createElement("tr",{key:r.id},E.default.createElement("td",null,new Date(r.created_at*1e3).toLocaleString()),E.default.createElement("td",null,E.default.createElement("span",{className:"badge "+(r.mode==="ai"?"ok":"warn")},r.mode==="ai"?"AI":"DEMO")),E.default.createElement("td",{className:"mono"},r.id),E.default.createElement("td",null,r.overall!=null?r.overall.toFixed(1):"\u2014"),["ownership","prioritisation","communication","collaboration","adaptability"].map(o=>{var l;return E.default.createElement("td",{key:o},r.dimensions&&(l=r.dimensions[o])!=null?l:"\u2014")}),E.default.createElement("td",null,r.stage==="report"&&E.default.createElement("button",{className:"btn ghost",onClick:()=>t(r.id)},"Open report")))))):E.default.createElement("p",{className:"meta"},"Loading\u2026"),E.default.createElement("button",{className:"btn ghost",onClick:e},"Back"))}var E,uC,dC,fC,hC,pC,_1=Fi(()=>{"use strict";E=tr(Ts());u1();Qg();Kd();uC=()=>({title:"",owner:"",deadline:"",priority:"high",depends_on:[]}),dC=()=>({launch_date:"2026-12-23",tasks:[{title:"Fix migration script (blocker)",owner:"Dev",deadline:"2026-12-18",priority:"high",depends_on:[]},{title:"Re-run QA on migration",owner:"Dev",deadline:"2026-12-20",priority:"high",depends_on:["Fix migration script (blocker)"]},{title:"Brief Halvorsen on status",owner:"Me",deadline:"2026-12-16",priority:"medium",depends_on:[]}],stakeholder_communication:!0,risk_note:""}),fC=(e,t=72)=>{let n=(e||"").trim().replace(/\s+/g," ");if(!n)return"Resolve critical action item";if(n.length<=t)return n.replace(/[.,;:\s]+$/,"");let i=n.slice(0,t),s=i.lastIndexOf(" "),a=s>24?i.slice(0,s):i;return a.replace(/(?:,|\band\b|\bor\b|\bwith\b|\bto\b|\bfor\b|[.,;:\s])+$/i,"").trim()||a.trim()},hC=e=>{var t,n;if(e.mode==="ai"&&e.blueprint){let i=`Align stakeholders (${e.blueprint.manager} & ${e.blueprint.client})`,s=fC(e.blueprint.final_deliverable);return{launch_date:(n=(t=e.blueprint.timeline)==null?void 0:t.recovery_deadline.slice(0,10))!=null?n:"",tasks:[{title:i,owner:"Me",deadline:"",priority:"high",depends_on:[]},{title:s===i?`${s} (final deliverable)`:s,owner:e.blueprint.teammate||"Me",deadline:"",priority:"high",depends_on:[i]}],stakeholder_communication:!0,risk_note:""}}return dC()},pC=(e,t,n)=>{var o;let i=(o=e[t])==null?void 0:o.title;if(!i||!n)return!1;if(n===i)return!0;let s=new Map;for(let l of e)l.title&&s.set(l.title,l.depends_on||[]);let a=new Set,r=[n];for(;r.length>0;){let l=r.pop();if(l===i)return!0;if(!a.has(l)){a.add(l);for(let c of s.get(l)||[])a.has(c)||r.push(c)}}return!1}});function y1({onExit:e,onStart:t,onFixedDemo:n,loading:i,error:s}){let[a,r]=(0,Ct.useState)(0);return Ct.default.createElement("section",{className:"card tour-card","aria-label":"Interactive guided demo"},Ct.default.createElement("div",{className:"tour-top"},Ct.default.createElement("span",{className:"live-tag"},"DEMO MODE \xB7 EXAMPLE"),Ct.default.createElement("button",{className:"btn ghost",onClick:e},"Skip demo")),Ct.default.createElement("div",{className:"tour-progress","aria-label":`Step ${a+1} of ${_c.length}`},_c.map((o,l)=>Ct.default.createElement("span",{key:o,className:l<=a?"filled":""}))),Ct.default.createElement("span",{className:"eyebrow"},"GUIDED WALKTHROUGH \xB7 ",a+1," OF ",_c.length),Ct.default.createElement("h1",null,_c[a]),a===0&&Ct.default.createElement(Ct.default.Fragment,null,Ct.default.createElement("p",null,"You are the operations coordinator for a data centre. A service outage is affecting customers. Your job is to coordinate recovery and communicate the plan."),Ct.default.createElement("div",{className:"tour-example"},Ct.default.createElement("strong",null,"Example incident"),Ct.default.createElement("p",null,"Current time: 09:00 UTC. The internal recovery target is 15:00 UTC; the customer SLA expires at 17:00 UTC. The earlier target leaves time for verification."))),a===1&&Ct.default.createElement(Ct.default.Fragment,null,Ct.default.createElement("p",null,"Three stakeholders speak with you. The Director prepares the scenario; the Evaluator reviews your decisions at the end."),Ct.default.createElement("div",{className:"guide-list"},Zd.map(o=>Ct.default.createElement("div",{key:o},Ct.default.createElement("strong",null,Di[o].name),Ct.default.createElement("small",null,Di[o].role," \xB7 ",Di[o].when),Ct.default.createElement("p",null,Di[o].contribution))))),a===2&&Ct.default.createElement(Ct.default.Fragment,null,Ct.default.createElement("p",null,"Consider who owns each action and how customers will be kept informed. This is an example response; you can continue when ready."),Ct.default.createElement("div",{className:"tour-example"},Ct.default.createElement("span",{className:"eyebrow"},"EXAMPLE \xB7 YOUR RESPONSE"),Ct.default.createElement("p",null,xC))),a===3&&Ct.default.createElement(Ct.default.Fragment,null,Ct.default.createElement("p",null,"A stakeholder can introduce new information that changes your plan."),Ct.default.createElement("div",{className:"tour-example"},Ct.default.createElement("span",{className:"eyebrow"},"EXAMPLE \xB7 TEAMMATE"),Ct.default.createElement("p",null,"\u201CThe DNS race condition is worse than expected. Your current recovery plan may not restore all affected services.\u201D")),Ct.default.createElement("p",null,"In a real simulation, the stakeholder responds to your actual reply and the shared scenario context.")),a===4&&Ct.default.createElement(Ct.default.Fragment,null,Ct.default.createElement("p",null,"This illustrative report shows how a decision can support an assessment. Your real report uses your own responses and submitted plan."),Ct.default.createElement("div",{className:"guide-list"},_C.map(([o,l,c,f])=>Ct.default.createElement("div",{key:o},Ct.default.createElement("strong",null,o," \xB7 ",f===null?"Not assessed":`${f}/5 example`),Ct.default.createElement("p",null,l),Ct.default.createElement("small",null,c))))),Ct.default.createElement("div",{className:"tour-actions"},a>0&&Ct.default.createElement("button",{className:"btn ghost",onClick:()=>r(a-1)},"Back"),a<_c.length-1?Ct.default.createElement("button",{className:"btn primary",onClick:()=>r(a+1)},"Next step"):Ct.default.createElement(Ct.default.Fragment,null,Ct.default.createElement("button",{className:"btn ghost",onClick:()=>r(0)},"Replay demo"),Ct.default.createElement("button",{className:"btn primary",onClick:t},"Start a real simulation"))),Ct.default.createElement("p",{className:"meta"},"Scripted example \xB7 no AI calls or saved performance scores."),a===0&&Ct.default.createElement("details",{className:"legacy-demo"},Ct.default.createElement("summary",null,"Original Launch Rescue exercise"),Ct.default.createElement("p",null,"This separate fixed exercise includes a saved plan and report."),Ct.default.createElement("button",{className:"btn ghost",onClick:n,disabled:i},i?"Opening exercise\u2026":"Open fixed exercise")),s&&Ct.default.createElement("div",{className:"alert error",role:"alert"},s))}var Ct,_c,xC,_C,b1=Fi(()=>{"use strict";Ct=tr(Ts());Kd();_c=["Understand the situation","Meet the stakeholders","Make a decision","Handle a challenge","Read the assessment"],xC="I\u2019ll assign infrastructure to investigate the root cause, ask networking to validate connectivity, and have customer operations prepare an update.",_C=[["Ownership","The example assigns clear owners.","\u201CI\u2019ll assign infrastructure\u2026\u201D",4],["Prioritisation","The response could identify the first dependency more clearly.","\u201Cinvestigate the root cause\u201D",3],["Communication","The response plans a customer update.","\u201Ccustomer operations prepare an update\u201D",4],["Collaboration","The response brings several teams into recovery.","\u201Cask networking to validate connectivity\u201D",4],["Adaptability","The example needs a revised plan after the DNS challenge.","No revised decision shown in this example.",null]]});function yC(e){for(let t=e.length-1;t>=0;--t)if(e[t]>=65535)return!0;return!1}function bC(e){return ArrayBuffer.isView(e)&&!(e instanceof DataView)}function Ac(e){return document.createElementNS("http://www.w3.org/1999/xhtml",e)}function wM(){let e=Ac("canvas");return e.style.display="block",e}function sv(...e){let t="THREE."+e.shift();tl?tl("log",t,...e):console.log(t,...e)}function TM(e){let t=e[0];if(typeof t=="string"&&t.startsWith("TSL:")){let n=e[1];n&&n.isStackTrace?e[0]+=" "+n.getLocation():e[1]='Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.'}return e}function Ft(...e){e=TM(e);let t="THREE."+e.shift();if(tl)tl("warn",t,...e);else{let n=e[0];n&&n.isStackTrace?console.warn(n.getError(t)):console.warn(t,...e)}}function Gt(...e){e=TM(e);let t="THREE."+e.shift();if(tl)tl("error",t,...e);else{let n=e[0];n&&n.isStackTrace?console.error(n.getError(t)):console.error(t,...e)}}function Nr(...e){let t=e.join(" ");t in S1||(S1[t]=!0,Ft(...e))}function AM(e,t,n){return new Promise(function(i,s){function a(){switch(e.clientWaitSync(t,e.SYNC_FLUSH_COMMANDS_BIT,0)){case e.WAIT_FAILED:s();break;case e.TIMEOUT_EXPIRED:setTimeout(a,n);break;default:i()}}setTimeout(a,n)})}function jc(){let e=Math.random()*4294967295|0,t=Math.random()*4294967295|0,n=Math.random()*4294967295|0,i=Math.random()*4294967295|0;return(On[e&255]+On[e>>8&255]+On[e>>16&255]+On[e>>24&255]+"-"+On[t&255]+On[t>>8&255]+"-"+On[t>>16&15|64]+On[t>>24&255]+"-"+On[n&63|128]+On[n>>8&255]+"-"+On[n>>16&255]+On[n>>24&255]+On[i&255]+On[i>>8&255]+On[i>>16&255]+On[i>>24&255]).toLowerCase()}function ce(e,t,n){return Math.max(t,Math.min(n,e))}function SC(e,t){return(e%t+t)%t}function s0(e,t,n){return(1-n)*e+n*t}function RM(e){return Math.pow(2,Math.floor(Math.log(e)/Math.LN2))}function av(e){switch(e.constructor){case Uint32Array:return 4294967295;case Uint16Array:return 65535;case Uint8Array:case Uint8ClampedArray:return 255;case Int32Array:return 2147483647;case Int16Array:return 32767;case Int8Array:return 127;default:return}}function MC(e,t){if(t.constructor===Float32Array)return e;let n=av(t);if(n===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.max(e/n,-1)}function EC(e,t){if(t.constructor===Float32Array)return e;let n=av(t);if(n===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.round(e*n)}function wC(){let e={enabled:!0,workingColorSpace:wc,spaces:{},convert:function(s,a,r){return this.enabled===!1||a===r||!a||!r||(this.spaces[a].transfer===ge&&(s.r=Zs(s.r),s.g=Zs(s.g),s.b=Zs(s.b)),this.spaces[a].primaries!==this.spaces[r].primaries&&(s.applyMatrix3(this.spaces[a].toXYZ),s.applyMatrix3(this.spaces[r].fromXYZ)),this.spaces[r].transfer===ge&&(s.r=Qo(s.r),s.g=Qo(s.g),s.b=Qo(s.b))),s},workingToColorSpace:function(s,a){return this.convert(s,this.workingColorSpace,a)},colorSpaceToWorking:function(s,a){return this.convert(s,a,this.workingColorSpace)},getPrimaries:function(s){return this.spaces[s].primaries},getTransfer:function(s){return s===na?Tc:this.spaces[s].transfer},getToneMappingMode:function(s){return this.spaces[s].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(s,a=this.workingColorSpace){return s.fromArray(this.spaces[a].luminanceCoefficients)},define:function(s){Object.assign(this.spaces,s)},_getMatrix:function(s,a,r){return s.copy(this.spaces[r].fromXYZ).multiply(this.spaces[a].toXYZ)},_getDrawingBufferColorSpace:function(s){return this.spaces[s].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(s=this.workingColorSpace){return this.spaces[s].workingColorSpaceConfig.unpackColorSpace}},t=[.64,.33,.3,.6,.15,.06],n=[.2126,.7152,.0722],i=[.3127,.329];return e.define({[wc]:{primaries:t,whitePoint:i,transfer:Tc,toXYZ:E1,fromXYZ:w1,luminanceCoefficients:n,workingColorSpaceConfig:{unpackColorSpace:gi},outputColorSpaceConfig:{drawingBufferColorSpace:gi}},[gi]:{primaries:t,whitePoint:i,transfer:ge,toXYZ:E1,fromXYZ:w1,luminanceCoefficients:n,outputColorSpaceConfig:{drawingBufferColorSpace:gi}}}),e}function Zs(e){return e<.04045?e*.0773993808:Math.pow(e*.9478672986+.0521327014,2.4)}function Qo(e){return e<.0031308?e*12.92:1.055*Math.pow(e,.41666)-.055}function o0(e){return typeof HTMLImageElement!="undefined"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement!="undefined"&&e instanceof HTMLCanvasElement||typeof ImageBitmap!="undefined"&&e instanceof ImageBitmap?Rf.getDataURL(e):e.data?{data:Array.from(e.data),width:e.width,height:e.height,type:e.data.constructor.name}:(Ft("Texture: Unable to serialize Texture."),{})}function u0(e,t,n){return n<0&&(n+=1),n>1&&(n-=1),n<1/6?e+(t-e)*6*n:n<1/2?t:n<2/3?e+(t-e)*6*(2/3-n):e}function x0(e,t,n,i,s){for(let a=0,r=e.length-3;a<=r;a+=3){Ar.fromArray(e,a);let o=s.x*Math.abs(Ar.x)+s.y*Math.abs(Ar.y)+s.z*Math.abs(Ar.z),l=t.dot(Ar),c=n.dot(Ar),f=i.dot(Ar);if(Math.max(-Math.max(l,c,f),Math.min(l,c,f))>o)return!1}return!0}function GC(e,t,n,i,s,a,r,o){let l;if(t.side===Yn?l=i.intersectTriangle(r,a,s,!0,o):l=i.intersectTriangle(s,a,r,t.side===Ka,o),l===null)return null;df.copy(o),df.applyMatrix4(e.matrixWorld);let c=n.ray.origin.distanceTo(df);return c<n.near||c>n.far?null:{distance:c,point:df.clone(),object:e}}function ff(e,t,n,i,s,a,r,o,l,c){e.getVertexPosition(o,of),e.getVertexPosition(l,lf),e.getVertexPosition(c,cf);let f=GC(e,t,n,i,of,lf,cf,P1);if(f){let p=new V;ka.getBarycoord(P1,of,lf,cf,p),s&&(f.uv=ka.getInterpolatedAttribute(s,o,l,c,p,new te)),a&&(f.uv1=ka.getInterpolatedAttribute(a,o,l,c,p,new te)),r&&(f.normal=ka.getInterpolatedAttribute(r,o,l,c,p,new V),f.normal.dot(i.direction)>0&&f.normal.multiplyScalar(-1));let d={a:o,b:l,c,normal:new V,materialIndex:0};ka.getNormal(of,lf,cf,d.normal),f.face=d,f.barycoord=p}return f}function Fr(e){let t={};for(let n in e){t[n]={};for(let i in e[n]){let s=e[n][i];if(B1(s))s.isRenderTargetTexture?(Ft("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),t[n][i]=null):t[n][i]=s.clone();else if(Array.isArray(s))if(B1(s[0])){let a=[];for(let r=0,o=s.length;r<o;r++)a[r]=s[r].clone();t[n][i]=a}else t[n][i]=s.slice();else t[n][i]=s}}return t}function Pn(e){let t={};for(let n=0;n<e.length;n++){let i=Fr(e[n]);for(let s in i)t[s]=i[s]}return t}function B1(e){return e&&(e.isColor||e.isMatrix3||e.isMatrix4||e.isVector2||e.isVector3||e.isVector4||e.isTexture||e.isQuaternion)}function VC(e){let t=[];for(let n=0;n<e.length;n++)t.push(e[n].clone());return t}function rv(e){let t=e.getRenderTarget();return t===null?e.outputColorSpace:t.isXRRenderTarget===!0?t.texture.colorSpace:le.workingColorSpace}function Zo(e,t){return!e||e.constructor===t?e:typeof t.BYTES_PER_ELEMENT=="number"?new t(e):Array.prototype.slice.call(e)}function pf(e){return e!==void 0&&e.inTangents!==void 0&&e.outTangents!==void 0}function LM(e,t,n,i,s){let a=1-e;return a*a*a*t+3*a*a*e*n+3*a*e*e*i+e*e*e*s}function qC(e,t,n,i,s){let a=1-e;return 3*a*a*(n-t)+6*a*e*(i-n)+3*e*e*(s-i)}function YC(e,t,n,i,s){let a=(e-t)/(s-t);for(let r=0;r<8;r++){let o=LM(a,t,n,i,s)-e;if(Math.abs(o)<1e-10)break;let l=qC(a,t,n,i,s);if(Math.abs(l)<1e-10)break;a=Math.max(0,Math.min(1,a-o/l))}return a}function z1(e,t){for(let n=0,i=e.length;n!==i;n+=2)e[n]+=t}function H1(e,t){for(let n=0,i=e.length;n!==i;n+=2)e[n]*=t}function q1(e,t){return e.distance-t.distance}function D0(e,t,n,i){let s=!0;if(e.layers.test(t.layers)&&e.raycast(t,n)===!1&&(s=!1),s===!0&&i===!0){let a=e.children;for(let r=0,o=a.length;r<o;r++)D0(a[r],t,n,!0)}}function cv(e,t,n,i){let s=n2(i);switch(n){case Q0:return e*t;case $0:return e*t/s.components*s.byteLength;case ih:return e*t/s.components*s.byteLength;case Ja:return e*t*2/s.components*s.byteLength;case sh:return e*t*2/s.components*s.byteLength;case j0:return e*t*3/s.components*s.byteLength;case Qi:return e*t*4/s.components*s.byteLength;case ah:return e*t*4/s.components*s.byteLength;case qc:case Yc:return Math.floor((e+3)/4)*Math.floor((t+3)/4)*8;case Zc:case Kc:return Math.floor((e+3)/4)*Math.floor((t+3)/4)*16;case oh:case ch:return Math.max(e,16)*Math.max(t,8)/4;case rh:case lh:return Math.max(e,8)*Math.max(t,8)/2;case uh:case dh:case hh:case ph:return Math.floor((e+3)/4)*Math.floor((t+3)/4)*8;case fh:case Jc:case mh:return Math.floor((e+3)/4)*Math.floor((t+3)/4)*16;case gh:return Math.floor((e+3)/4)*Math.floor((t+3)/4)*16;case vh:return Math.floor((e+4)/5)*Math.floor((t+3)/4)*16;case xh:return Math.floor((e+4)/5)*Math.floor((t+4)/5)*16;case _h:return Math.floor((e+5)/6)*Math.floor((t+4)/5)*16;case yh:return Math.floor((e+5)/6)*Math.floor((t+5)/6)*16;case bh:return Math.floor((e+7)/8)*Math.floor((t+4)/5)*16;case Sh:return Math.floor((e+7)/8)*Math.floor((t+5)/6)*16;case Mh:return Math.floor((e+7)/8)*Math.floor((t+7)/8)*16;case Eh:return Math.floor((e+9)/10)*Math.floor((t+4)/5)*16;case wh:return Math.floor((e+9)/10)*Math.floor((t+5)/6)*16;case Th:return Math.floor((e+9)/10)*Math.floor((t+7)/8)*16;case Ah:return Math.floor((e+9)/10)*Math.floor((t+9)/10)*16;case Ch:return Math.floor((e+11)/12)*Math.floor((t+9)/10)*16;case Rh:return Math.floor((e+11)/12)*Math.floor((t+11)/12)*16;case Nh:case Dh:case Lh:return Math.ceil(e/4)*Math.ceil(t/4)*16;case Oh:case Uh:return Math.ceil(e/4)*Math.ceil(t/4)*8;case Qc:case Ih:return Math.ceil(e/4)*Math.ceil(t/4)*16}throw new Error(`Unable to determine texture byte length for ${n} format.`)}function n2(e){switch(e){case ni:case Y0:return{byteLength:1,components:1};case hl:case Z0:case Ji:return{byteLength:2,components:1};case eh:case nh:return{byteLength:2,components:4};case Zi:case th:case Ki:return{byteLength:4,components:1};case K0:case J0:return{byteLength:4,components:3}}throw new Error(`THREE.TextureUtils: Unknown texture type ${e}.`)}var Y1,O0,Z1,Vc,Jf,ul,Ka,Yn,Ii,Or,dl,U0,I0,P0,K1,Ur,J1,Q1,j1,$1,tM,eM,nM,iM,F0,B0,sM,aM,rM,oM,lM,cM,uM,dM,fM,_f,yf,bf,jo,Sf,Mf,Ef,wf,z0,hM,pM,ys,H0,G0,k0,Xc,V0,X0,W0,q0,Ir,fl,Qf,jf,Dr,ms,Tf,vn,mM,Wc,Xn,$f,ta,ni,Y0,Z0,hl,th,Zi,Ki,Ji,eh,nh,Pr,K0,J0,Q0,j0,Qi,Ks,ea,$0,ih,Ja,sh,ah,qc,Yc,Zc,Kc,rh,oh,lh,ch,uh,dh,fh,hh,ph,Jc,mh,gh,vh,xh,_h,yh,bh,Sh,Mh,Eh,wh,Th,Ah,Ch,Rh,Nh,Dh,Lh,Oh,Uh,Qc,Ih,Ec,Af,vf,w0,T0,A0,C0,gM,Ph,vM,na,gi,wc,Tc,ge,xf,xM,_M,yM,bM,tv,SM,MM,ev,nv,EM,iv,Oi,$o,S1,tl,CM,vs,On,i0,Cf,uv,te,xs,dv,V,a0,M1,fv,kt,r0,E1,w1,le,Bo,Rf,TC,el,AC,l0,Wn,hv,Ve,Nf,xi,Cc,Df,Kf,Be,zo,Xi,CC,RC,Fa,Jd,pi,T1,A1,Js,nl,NC,C1,Ho,Vs,Qd,yc,DC,LC,R1,N1,D1,L1,OC,Go,c0,In,Vn,UC,il,NM,Ba,jd,Zt,Un,Rc,Wi,Xs,d0,Ws,ko,Vo,O1,f0,h0,p0,m0,g0,v0,ka,Va,qs,qi,$d,Xo,Wo,qo,za,Ha,Tr,bc,tf,ef,Ar,en,nf,IC,gs,Nc,Dc,ke,PC,Sc,_0,sl,FC,Li,y0,Yo,mi,Mc,gn,Ui,b0,BC,zC,Yi,HC,Xa,Ys,S0,sf,af,Lc,al,U1,Cr,rf,I1,of,lf,cf,M0,uf,P1,df,Rt,Lf,Rr,kC,hf,Wa,F1,Of,Oc,rl,Qs,Uc,Ic,Me,Pc,qn,js,_i,ol,DM,XC,WC,_s,Uf,$s,Fc,If,Pf,qa,Ff,Bf,zf,Hf,yi,Ya,Gf,kf,Vf,Bc,Za,Xf,Wf,OM,qf,zc,Hc,E0,G1,k1,Yf,mf,gf,ps,Gc,Ga,V1,X1,vi,Lr,R0,ll,Ko,Jo,cl,Zf,ov,ZC,lv,KC,JC,QC,jC,$C,t2,e2,N0,Fe,hL,W1,kc,pv,L0,mv=Fi(()=>{Y1=0,O0=1,Z1=2,Vc=1,Jf=2,ul=3,Ka=0,Yn=1,Ii=2,Or=0,dl=1,U0=2,I0=3,P0=4,K1=5,Ur=100,J1=101,Q1=102,j1=103,$1=104,tM=200,eM=201,nM=202,iM=203,F0=204,B0=205,sM=206,aM=207,rM=208,oM=209,lM=210,cM=211,uM=212,dM=213,fM=214,_f=0,yf=1,bf=2,jo=3,Sf=4,Mf=5,Ef=6,wf=7,z0=0,hM=1,pM=2,ys=0,H0=1,G0=2,k0=3,Xc=4,V0=5,X0=6,W0=7,q0=300,Ir=301,fl=302,Qf=303,jf=304,Dr=1e3,ms=1001,Tf=1002,vn=1003,mM=1004,Wc=1005,Xn=1006,$f=1007,ta=1008,ni=1009,Y0=1010,Z0=1011,hl=1012,th=1013,Zi=1014,Ki=1015,Ji=1016,eh=1017,nh=1018,Pr=1020,K0=35902,J0=35899,Q0=1021,j0=1022,Qi=1023,Ks=1026,ea=1027,$0=1028,ih=1029,Ja=1030,sh=1031,ah=1033,qc=33776,Yc=33777,Zc=33778,Kc=33779,rh=35840,oh=35841,lh=35842,ch=35843,uh=36196,dh=37492,fh=37496,hh=37488,ph=37489,Jc=37490,mh=37491,gh=37808,vh=37809,xh=37810,_h=37811,yh=37812,bh=37813,Sh=37814,Mh=37815,Eh=37816,wh=37817,Th=37818,Ah=37819,Ch=37820,Rh=37821,Nh=36492,Dh=36494,Lh=36495,Oh=36283,Uh=36284,Qc=36285,Ih=36286,Ec=2300,Af=2301,vf=2302,w0=2303,T0=2400,A0=2401,C0=2402,gM=3200,Ph=0,vM=1,na="",gi="srgb",wc="srgb-linear",Tc="linear",ge="srgb",xf=7680,xM=519,_M=512,yM=513,bM=514,tv=515,SM=516,MM=517,ev=518,nv=519,EM=35044,iv="300 es",Oi=2e3,$o=2001;S1={},tl=null;CM={[_f]:_f,[bf]:Ef,[Sf]:Sf,[jo]:Mf,[yf]:yf,[Ef]:bf,[wf]:wf,[Mf]:jo},vs=class{addEventListener(t,n){this._listeners===void 0&&(this._listeners={});let i=this._listeners;i[t]===void 0&&(i[t]=[]),i[t].indexOf(n)===-1&&i[t].push(n)}hasEventListener(t,n){let i=this._listeners;return i===void 0?!1:i[t]!==void 0&&i[t].indexOf(n)!==-1}removeEventListener(t,n){let i=this._listeners;if(i===void 0)return;let s=i[t];if(s!==void 0){let a=s.indexOf(n);a!==-1&&s.splice(a,1)}}dispatchEvent(t){let n=this._listeners;if(n===void 0)return;let i=n[t.type];if(i!==void 0){t.target=this;let s=i.slice(0);for(let a=0,r=s.length;a<r;a++)s[a].call(this,t);t.target=null}}},On=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],i0=Math.PI/180,Cf=180/Math.PI;uv=class uv{constructor(t=0,n=0){this.x=t,this.y=n}get width(){return this.x}set width(t){this.x=t}get height(){return this.y}set height(t){this.y=t}set(t,n){return this.x=t,this.y=n,this}setScalar(t){return this.x=t,this.y=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setComponent(t,n){switch(t){case 0:this.x=n;break;case 1:this.y=n;break;default:throw new Error("THREE.Vector2: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;default:throw new Error("THREE.Vector2: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y)}copy(t){return this.x=t.x,this.y=t.y,this}add(t){return this.x+=t.x,this.y+=t.y,this}addScalar(t){return this.x+=t,this.y+=t,this}addVectors(t,n){return this.x=t.x+n.x,this.y=t.y+n.y,this}addScaledVector(t,n){return this.x+=t.x*n,this.y+=t.y*n,this}sub(t){return this.x-=t.x,this.y-=t.y,this}subScalar(t){return this.x-=t,this.y-=t,this}subVectors(t,n){return this.x=t.x-n.x,this.y=t.y-n.y,this}multiply(t){return this.x*=t.x,this.y*=t.y,this}multiplyScalar(t){return this.x*=t,this.y*=t,this}divide(t){return this.x/=t.x,this.y/=t.y,this}divideScalar(t){return this.multiplyScalar(1/t)}applyMatrix3(t){let n=this.x,i=this.y,s=t.elements;return this.x=s[0]*n+s[3]*i+s[6],this.y=s[1]*n+s[4]*i+s[7],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this}clamp(t,n){return this.x=ce(this.x,t.x,n.x),this.y=ce(this.y,t.y,n.y),this}clampScalar(t,n){return this.x=ce(this.x,t,n),this.y=ce(this.y,t,n),this}clampLength(t,n){let i=this.length();return this.divideScalar(i||1).multiplyScalar(ce(i,t,n))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(t){return this.x*t.x+this.y*t.y}cross(t){return this.x*t.y-this.y*t.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(t){let n=Math.sqrt(this.lengthSq()*t.lengthSq());if(n===0)return Math.PI/2;let i=this.dot(t)/n;return Math.acos(ce(i,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let n=this.x-t.x,i=this.y-t.y;return n*n+i*i}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,n){return this.x+=(t.x-this.x)*n,this.y+=(t.y-this.y)*n,this}lerpVectors(t,n,i){return this.x=t.x+(n.x-t.x)*i,this.y=t.y+(n.y-t.y)*i,this}equals(t){return t.x===this.x&&t.y===this.y}fromArray(t,n=0){return this.x=t[n],this.y=t[n+1],this}toArray(t=[],n=0){return t[n]=this.x,t[n+1]=this.y,t}fromBufferAttribute(t,n){return this.x=t.getX(n),this.y=t.getY(n),this}rotateAround(t,n){let i=Math.cos(n),s=Math.sin(n),a=this.x-t.x,r=this.y-t.y;return this.x=a*i-r*s+t.x,this.y=a*s+r*i+t.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}};uv.prototype.isVector2=!0;te=uv,xs=class{constructor(t=0,n=0,i=0,s=1){this.isQuaternion=!0,this._x=t,this._y=n,this._z=i,this._w=s}static slerpFlat(t,n,i,s,a,r,o){let l=i[s+0],c=i[s+1],f=i[s+2],p=i[s+3],d=a[r+0],h=a[r+1],x=a[r+2],b=a[r+3];if(p!==b||l!==d||c!==h||f!==x){let g=l*d+c*h+f*x+p*b;g<0&&(d=-d,h=-h,x=-x,b=-b,g=-g);let u=1-o;if(g<.9995){let m=Math.acos(g),_=Math.sin(m);u=Math.sin(u*m)/_,o=Math.sin(o*m)/_,l=l*u+d*o,c=c*u+h*o,f=f*u+x*o,p=p*u+b*o}else{l=l*u+d*o,c=c*u+h*o,f=f*u+x*o,p=p*u+b*o;let m=1/Math.sqrt(l*l+c*c+f*f+p*p);l*=m,c*=m,f*=m,p*=m}}t[n]=l,t[n+1]=c,t[n+2]=f,t[n+3]=p}static multiplyQuaternionsFlat(t,n,i,s,a,r){let o=i[s],l=i[s+1],c=i[s+2],f=i[s+3],p=a[r],d=a[r+1],h=a[r+2],x=a[r+3];return t[n]=o*x+f*p+l*h-c*d,t[n+1]=l*x+f*d+c*p-o*h,t[n+2]=c*x+f*h+o*d-l*p,t[n+3]=f*x-o*p-l*d-c*h,t}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get w(){return this._w}set w(t){this._w=t,this._onChangeCallback()}set(t,n,i,s){return this._x=t,this._y=n,this._z=i,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(t){return this._x=t.x,this._y=t.y,this._z=t.z,this._w=t.w,this._onChangeCallback(),this}setFromEuler(t,n=!0){let i=t._x,s=t._y,a=t._z,r=t._order,o=Math.cos,l=Math.sin,c=o(i/2),f=o(s/2),p=o(a/2),d=l(i/2),h=l(s/2),x=l(a/2);switch(r){case"XYZ":this._x=d*f*p+c*h*x,this._y=c*h*p-d*f*x,this._z=c*f*x+d*h*p,this._w=c*f*p-d*h*x;break;case"YXZ":this._x=d*f*p+c*h*x,this._y=c*h*p-d*f*x,this._z=c*f*x-d*h*p,this._w=c*f*p+d*h*x;break;case"ZXY":this._x=d*f*p-c*h*x,this._y=c*h*p+d*f*x,this._z=c*f*x+d*h*p,this._w=c*f*p-d*h*x;break;case"ZYX":this._x=d*f*p-c*h*x,this._y=c*h*p+d*f*x,this._z=c*f*x-d*h*p,this._w=c*f*p+d*h*x;break;case"YZX":this._x=d*f*p+c*h*x,this._y=c*h*p+d*f*x,this._z=c*f*x-d*h*p,this._w=c*f*p-d*h*x;break;case"XZY":this._x=d*f*p-c*h*x,this._y=c*h*p-d*f*x,this._z=c*f*x+d*h*p,this._w=c*f*p+d*h*x;break;default:Ft("Quaternion: .setFromEuler() encountered an unknown order: "+r)}return n===!0&&this._onChangeCallback(),this}setFromAxisAngle(t,n){let i=n/2,s=Math.sin(i);return this._x=t.x*s,this._y=t.y*s,this._z=t.z*s,this._w=Math.cos(i),this._onChangeCallback(),this}setFromRotationMatrix(t){let n=t.elements,i=n[0],s=n[4],a=n[8],r=n[1],o=n[5],l=n[9],c=n[2],f=n[6],p=n[10],d=i+o+p;if(d>0){let h=.5/Math.sqrt(d+1);this._w=.25/h,this._x=(f-l)*h,this._y=(a-c)*h,this._z=(r-s)*h}else if(i>o&&i>p){let h=2*Math.sqrt(1+i-o-p);this._w=(f-l)/h,this._x=.25*h,this._y=(s+r)/h,this._z=(a+c)/h}else if(o>p){let h=2*Math.sqrt(1+o-i-p);this._w=(a-c)/h,this._x=(s+r)/h,this._y=.25*h,this._z=(l+f)/h}else{let h=2*Math.sqrt(1+p-i-o);this._w=(r-s)/h,this._x=(a+c)/h,this._y=(l+f)/h,this._z=.25*h}return this._onChangeCallback(),this}setFromUnitVectors(t,n){let i=t.dot(n)+1;return i<1e-8?(i=0,Math.abs(t.x)>Math.abs(t.z)?(this._x=-t.y,this._y=t.x,this._z=0,this._w=i):(this._x=0,this._y=-t.z,this._z=t.y,this._w=i)):(this._x=t.y*n.z-t.z*n.y,this._y=t.z*n.x-t.x*n.z,this._z=t.x*n.y-t.y*n.x,this._w=i),this.normalize()}angleTo(t){return 2*Math.acos(Math.abs(ce(this.dot(t),-1,1)))}rotateTowards(t,n){let i=this.angleTo(t);if(i===0)return this;let s=Math.min(1,n/i);return this.slerp(t,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(t){return this._x*t._x+this._y*t._y+this._z*t._z+this._w*t._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let t=this.length();return t===0?(this._x=0,this._y=0,this._z=0,this._w=1):(t=1/t,this._x=this._x*t,this._y=this._y*t,this._z=this._z*t,this._w=this._w*t),this._onChangeCallback(),this}multiply(t){return this.multiplyQuaternions(this,t)}premultiply(t){return this.multiplyQuaternions(t,this)}multiplyQuaternions(t,n){let i=t._x,s=t._y,a=t._z,r=t._w,o=n._x,l=n._y,c=n._z,f=n._w;return this._x=i*f+r*o+s*c-a*l,this._y=s*f+r*l+a*o-i*c,this._z=a*f+r*c+i*l-s*o,this._w=r*f-i*o-s*l-a*c,this._onChangeCallback(),this}slerp(t,n){let i=t._x,s=t._y,a=t._z,r=t._w,o=this.dot(t);o<0&&(i=-i,s=-s,a=-a,r=-r,o=-o);let l=1-n;if(o<.9995){let c=Math.acos(o),f=Math.sin(c);l=Math.sin(l*c)/f,n=Math.sin(n*c)/f,this._x=this._x*l+i*n,this._y=this._y*l+s*n,this._z=this._z*l+a*n,this._w=this._w*l+r*n,this._onChangeCallback()}else this._x=this._x*l+i*n,this._y=this._y*l+s*n,this._z=this._z*l+a*n,this._w=this._w*l+r*n,this.normalize();return this}slerpQuaternions(t,n,i){return this.copy(t).slerp(n,i)}random(){let t=2*Math.PI*Math.random(),n=2*Math.PI*Math.random(),i=Math.random(),s=Math.sqrt(1-i),a=Math.sqrt(i);return this.set(s*Math.sin(t),s*Math.cos(t),a*Math.sin(n),a*Math.cos(n))}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._w===this._w}fromArray(t,n=0){return this._x=t[n],this._y=t[n+1],this._z=t[n+2],this._w=t[n+3],this._onChangeCallback(),this}toArray(t=[],n=0){return t[n]=this._x,t[n+1]=this._y,t[n+2]=this._z,t[n+3]=this._w,t}fromBufferAttribute(t,n){return this._x=t.getX(n),this._y=t.getY(n),this._z=t.getZ(n),this._w=t.getW(n),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},dv=class dv{constructor(t=0,n=0,i=0){this.x=t,this.y=n,this.z=i}set(t,n,i){return i===void 0&&(i=this.z),this.x=t,this.y=n,this.z=i,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setComponent(t,n){switch(t){case 0:this.x=n;break;case 1:this.y=n;break;case 2:this.z=n;break;default:throw new Error("THREE.Vector3: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("THREE.Vector3: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this}addVectors(t,n){return this.x=t.x+n.x,this.y=t.y+n.y,this.z=t.z+n.z,this}addScaledVector(t,n){return this.x+=t.x*n,this.y+=t.y*n,this.z+=t.z*n,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this}subVectors(t,n){return this.x=t.x-n.x,this.y=t.y-n.y,this.z=t.z-n.z,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this}multiplyVectors(t,n){return this.x=t.x*n.x,this.y=t.y*n.y,this.z=t.z*n.z,this}applyEuler(t){return this.applyQuaternion(M1.setFromEuler(t))}applyAxisAngle(t,n){return this.applyQuaternion(M1.setFromAxisAngle(t,n))}applyMatrix3(t){let n=this.x,i=this.y,s=this.z,a=t.elements;return this.x=a[0]*n+a[3]*i+a[6]*s,this.y=a[1]*n+a[4]*i+a[7]*s,this.z=a[2]*n+a[5]*i+a[8]*s,this}applyNormalMatrix(t){return this.applyMatrix3(t).normalize()}applyMatrix4(t){let n=this.x,i=this.y,s=this.z,a=t.elements,r=1/(a[3]*n+a[7]*i+a[11]*s+a[15]);return this.x=(a[0]*n+a[4]*i+a[8]*s+a[12])*r,this.y=(a[1]*n+a[5]*i+a[9]*s+a[13])*r,this.z=(a[2]*n+a[6]*i+a[10]*s+a[14])*r,this}applyQuaternion(t){let n=this.x,i=this.y,s=this.z,a=t.x,r=t.y,o=t.z,l=t.w,c=2*(r*s-o*i),f=2*(o*n-a*s),p=2*(a*i-r*n);return this.x=n+l*c+r*p-o*f,this.y=i+l*f+o*c-a*p,this.z=s+l*p+a*f-r*c,this}project(t){return this.applyMatrix4(t.matrixWorldInverse).applyMatrix4(t.projectionMatrix)}unproject(t){return this.applyMatrix4(t.projectionMatrixInverse).applyMatrix4(t.matrixWorld)}transformDirection(t){let n=this.x,i=this.y,s=this.z,a=t.elements;return this.x=a[0]*n+a[4]*i+a[8]*s,this.y=a[1]*n+a[5]*i+a[9]*s,this.z=a[2]*n+a[6]*i+a[10]*s,this.normalize()}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this}divideScalar(t){return this.multiplyScalar(1/t)}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this}clamp(t,n){return this.x=ce(this.x,t.x,n.x),this.y=ce(this.y,t.y,n.y),this.z=ce(this.z,t.z,n.z),this}clampScalar(t,n){return this.x=ce(this.x,t,n),this.y=ce(this.y,t,n),this.z=ce(this.z,t,n),this}clampLength(t,n){let i=this.length();return this.divideScalar(i||1).multiplyScalar(ce(i,t,n))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,n){return this.x+=(t.x-this.x)*n,this.y+=(t.y-this.y)*n,this.z+=(t.z-this.z)*n,this}lerpVectors(t,n,i){return this.x=t.x+(n.x-t.x)*i,this.y=t.y+(n.y-t.y)*i,this.z=t.z+(n.z-t.z)*i,this}cross(t){return this.crossVectors(this,t)}crossVectors(t,n){let i=t.x,s=t.y,a=t.z,r=n.x,o=n.y,l=n.z;return this.x=s*l-a*o,this.y=a*r-i*l,this.z=i*o-s*r,this}projectOnVector(t){let n=t.lengthSq();if(n===0)return this.set(0,0,0);let i=t.dot(this)/n;return this.copy(t).multiplyScalar(i)}projectOnPlane(t){return a0.copy(this).projectOnVector(t),this.sub(a0)}reflect(t){return this.sub(a0.copy(t).multiplyScalar(2*this.dot(t)))}angleTo(t){let n=Math.sqrt(this.lengthSq()*t.lengthSq());if(n===0)return Math.PI/2;let i=this.dot(t)/n;return Math.acos(ce(i,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let n=this.x-t.x,i=this.y-t.y,s=this.z-t.z;return n*n+i*i+s*s}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)+Math.abs(this.z-t.z)}setFromSpherical(t){return this.setFromSphericalCoords(t.radius,t.phi,t.theta)}setFromSphericalCoords(t,n,i){let s=Math.sin(n)*t;return this.x=s*Math.sin(i),this.y=Math.cos(n)*t,this.z=s*Math.cos(i),this}setFromCylindrical(t){return this.setFromCylindricalCoords(t.radius,t.theta,t.y)}setFromCylindricalCoords(t,n,i){return this.x=t*Math.sin(n),this.y=i,this.z=t*Math.cos(n),this}setFromMatrixPosition(t){let n=t.elements;return this.x=n[12],this.y=n[13],this.z=n[14],this}setFromMatrixScale(t){let n=this.setFromMatrixColumn(t,0).length(),i=this.setFromMatrixColumn(t,1).length(),s=this.setFromMatrixColumn(t,2).length();return this.x=n,this.y=i,this.z=s,this}setFromMatrixColumn(t,n){return this.fromArray(t.elements,n*4)}setFromMatrix3Column(t,n){return this.fromArray(t.elements,n*3)}setFromEuler(t){return this.x=t._x,this.y=t._y,this.z=t._z,this}setFromColor(t){return this.x=t.r,this.y=t.g,this.z=t.b,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z}fromArray(t,n=0){return this.x=t[n],this.y=t[n+1],this.z=t[n+2],this}toArray(t=[],n=0){return t[n]=this.x,t[n+1]=this.y,t[n+2]=this.z,t}fromBufferAttribute(t,n){return this.x=t.getX(n),this.y=t.getY(n),this.z=t.getZ(n),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let t=Math.random()*Math.PI*2,n=Math.random()*2-1,i=Math.sqrt(1-n*n);return this.x=i*Math.cos(t),this.y=n,this.z=i*Math.sin(t),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}};dv.prototype.isVector3=!0;V=dv,a0=new V,M1=new xs,fv=class fv{constructor(t,n,i,s,a,r,o,l,c){this.elements=[1,0,0,0,1,0,0,0,1],t!==void 0&&this.set(t,n,i,s,a,r,o,l,c)}set(t,n,i,s,a,r,o,l,c){let f=this.elements;return f[0]=t,f[1]=s,f[2]=o,f[3]=n,f[4]=a,f[5]=l,f[6]=i,f[7]=r,f[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(t){let n=this.elements,i=t.elements;return n[0]=i[0],n[1]=i[1],n[2]=i[2],n[3]=i[3],n[4]=i[4],n[5]=i[5],n[6]=i[6],n[7]=i[7],n[8]=i[8],this}extractBasis(t,n,i){return t.setFromMatrix3Column(this,0),n.setFromMatrix3Column(this,1),i.setFromMatrix3Column(this,2),this}setFromMatrix4(t){let n=t.elements;return this.set(n[0],n[4],n[8],n[1],n[5],n[9],n[2],n[6],n[10]),this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,n){let i=t.elements,s=n.elements,a=this.elements,r=i[0],o=i[3],l=i[6],c=i[1],f=i[4],p=i[7],d=i[2],h=i[5],x=i[8],b=s[0],g=s[3],u=s[6],m=s[1],_=s[4],y=s[7],T=s[2],A=s[5],v=s[8];return a[0]=r*b+o*m+l*T,a[3]=r*g+o*_+l*A,a[6]=r*u+o*y+l*v,a[1]=c*b+f*m+p*T,a[4]=c*g+f*_+p*A,a[7]=c*u+f*y+p*v,a[2]=d*b+h*m+x*T,a[5]=d*g+h*_+x*A,a[8]=d*u+h*y+x*v,this}multiplyScalar(t){let n=this.elements;return n[0]*=t,n[3]*=t,n[6]*=t,n[1]*=t,n[4]*=t,n[7]*=t,n[2]*=t,n[5]*=t,n[8]*=t,this}determinant(){let t=this.elements,n=t[0],i=t[1],s=t[2],a=t[3],r=t[4],o=t[5],l=t[6],c=t[7],f=t[8];return n*r*f-n*o*c-i*a*f+i*o*l+s*a*c-s*r*l}invert(){let t=this.elements,n=t[0],i=t[1],s=t[2],a=t[3],r=t[4],o=t[5],l=t[6],c=t[7],f=t[8],p=f*r-o*c,d=o*l-f*a,h=c*a-r*l,x=n*p+i*d+s*h;if(x===0)return this.set(0,0,0,0,0,0,0,0,0);let b=1/x;return t[0]=p*b,t[1]=(s*c-f*i)*b,t[2]=(o*i-s*r)*b,t[3]=d*b,t[4]=(f*n-s*l)*b,t[5]=(s*a-o*n)*b,t[6]=h*b,t[7]=(i*l-c*n)*b,t[8]=(r*n-i*a)*b,this}transpose(){let t,n=this.elements;return t=n[1],n[1]=n[3],n[3]=t,t=n[2],n[2]=n[6],n[6]=t,t=n[5],n[5]=n[7],n[7]=t,this}getNormalMatrix(t){return this.setFromMatrix4(t).invert().transpose()}transposeIntoArray(t){let n=this.elements;return t[0]=n[0],t[1]=n[3],t[2]=n[6],t[3]=n[1],t[4]=n[4],t[5]=n[7],t[6]=n[2],t[7]=n[5],t[8]=n[8],this}setUvTransform(t,n,i,s,a,r,o){let l=Math.cos(a),c=Math.sin(a);return this.set(i*l,i*c,-i*(l*r+c*o)+r+t,-s*c,s*l,-s*(-c*r+l*o)+o+n,0,0,1),this}scale(t,n){return Nr("Matrix3: .scale() is deprecated. Use .makeScale() instead."),this.premultiply(r0.makeScale(t,n)),this}rotate(t){return Nr("Matrix3: .rotate() is deprecated. Use .makeRotation() instead."),this.premultiply(r0.makeRotation(-t)),this}translate(t,n){return Nr("Matrix3: .translate() is deprecated. Use .makeTranslation() instead."),this.premultiply(r0.makeTranslation(t,n)),this}makeTranslation(t,n){return t.isVector2?this.set(1,0,t.x,0,1,t.y,0,0,1):this.set(1,0,t,0,1,n,0,0,1),this}makeRotation(t){let n=Math.cos(t),i=Math.sin(t);return this.set(n,-i,0,i,n,0,0,0,1),this}makeScale(t,n){return this.set(t,0,0,0,n,0,0,0,1),this}equals(t){let n=this.elements,i=t.elements;for(let s=0;s<9;s++)if(n[s]!==i[s])return!1;return!0}fromArray(t,n=0){for(let i=0;i<9;i++)this.elements[i]=t[i+n];return this}toArray(t=[],n=0){let i=this.elements;return t[n]=i[0],t[n+1]=i[1],t[n+2]=i[2],t[n+3]=i[3],t[n+4]=i[4],t[n+5]=i[5],t[n+6]=i[6],t[n+7]=i[7],t[n+8]=i[8],t}clone(){return new this.constructor().fromArray(this.elements)}};fv.prototype.isMatrix3=!0;kt=fv,r0=new kt,E1=new kt().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),w1=new kt().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);le=wC();Rf=class{static getDataURL(t,n="image/png"){if(/^data:/i.test(t.src)||typeof HTMLCanvasElement=="undefined")return t.src;let i;if(t instanceof HTMLCanvasElement)i=t;else{Bo===void 0&&(Bo=Ac("canvas")),Bo.width=t.width,Bo.height=t.height;let s=Bo.getContext("2d");t instanceof ImageData?s.putImageData(t,0,0):s.drawImage(t,0,0,t.width,t.height),i=Bo}return i.toDataURL(n)}static sRGBToLinear(t){if(typeof HTMLImageElement!="undefined"&&t instanceof HTMLImageElement||typeof HTMLCanvasElement!="undefined"&&t instanceof HTMLCanvasElement||typeof ImageBitmap!="undefined"&&t instanceof ImageBitmap){let n=Ac("canvas");n.width=t.width,n.height=t.height;let i=n.getContext("2d");i.drawImage(t,0,0,t.width,t.height);let s=i.getImageData(0,0,t.width,t.height),a=s.data;for(let r=0;r<a.length;r++)a[r]=Zs(a[r]/255)*255;return i.putImageData(s,0,0),n}else if(t.data){let n=t.data.slice(0);for(let i=0;i<n.length;i++)n instanceof Uint8Array||n instanceof Uint8ClampedArray?n[i]=Math.floor(Zs(n[i]/255)*255):n[i]=Zs(n[i]);return{data:n,width:t.width,height:t.height}}else return Ft("ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),t}},TC=0,el=class{constructor(t=null){this.isTextureSource=!0,Object.defineProperty(this,"id",{value:TC++}),this.uuid=jc(),this.data=t,this.dataReady=!0,this.version=0}getSize(t){let n=this.data;return typeof HTMLVideoElement!="undefined"&&n instanceof HTMLVideoElement?t.set(n.videoWidth,n.videoHeight,0):typeof VideoFrame!="undefined"&&n instanceof VideoFrame?t.set(n.displayWidth,n.displayHeight,0):n!==null?t.set(n.width||0,n.height||0,n.depth||0):t.set(0,0,0),t}set needsUpdate(t){t===!0&&this.version++}toJSON(t){let n=t===void 0||typeof t=="string";if(!n&&t.images[this.uuid]!==void 0)return t.images[this.uuid];let i={uuid:this.uuid,url:""},s=this.data;if(s!==null){let a;if(Array.isArray(s)){a=[];for(let r=0,o=s.length;r<o;r++)s[r].isDataTexture?a.push(o0(s[r].image)):a.push(o0(s[r]))}else a=o0(s);i.url=a}return n||(t.images[this.uuid]=i),i}};AC=0,l0=new V,Wn=class e extends vs{constructor(t=e.DEFAULT_IMAGE,n=e.DEFAULT_MAPPING,i=ms,s=ms,a=Xn,r=ta,o=Qi,l=ni,c=e.DEFAULT_ANISOTROPY,f=na){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:AC++}),this.uuid=jc(),this.name="",this.source=new el(t),this.mipmaps=[],this.mapping=n,this.channel=0,this.wrapS=i,this.wrapT=s,this.magFilter=a,this.minFilter=r,this.anisotropy=c,this.format=o,this.internalFormat=null,this.type=l,this.offset=new te(0,0),this.repeat=new te(1,1),this.center=new te(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new kt,this.generateMipmaps=!0,this.mipmapsAutoUpdate=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=f,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(t&&t.depth&&t.depth>1),this.pmremVersion=0,this.isPMREMTexture=!1,this.normalized=!1}get width(){return this.source.getSize(l0).x}get height(){return this.source.getSize(l0).y}get depth(){return this.source.getSize(l0).z}get image(){return this.source.data}set image(t){this.source.data=t}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(t,n){this.updateRanges.push({start:t,count:n})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(t){return this.name=t.name,this.source=t.source,this.mipmaps=t.mipmaps.slice(0),this.mapping=t.mapping,this.channel=t.channel,this.wrapS=t.wrapS,this.wrapT=t.wrapT,this.magFilter=t.magFilter,this.minFilter=t.minFilter,this.anisotropy=t.anisotropy,this.format=t.format,this.internalFormat=t.internalFormat,this.type=t.type,this.normalized=t.normalized,this.offset.copy(t.offset),this.repeat.copy(t.repeat),this.center.copy(t.center),this.rotation=t.rotation,this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrix.copy(t.matrix),this.generateMipmaps=t.generateMipmaps,this.mipmapsAutoUpdate=t.mipmapsAutoUpdate,this.premultiplyAlpha=t.premultiplyAlpha,this.flipY=t.flipY,this.unpackAlignment=t.unpackAlignment,this.colorSpace=t.colorSpace,this.renderTarget=t.renderTarget,this.isRenderTargetTexture=t.isRenderTargetTexture,this.isPMREMTexture=t.isPMREMTexture,this.isArrayTexture=t.isArrayTexture,this.userData=JSON.parse(JSON.stringify(t.userData)),this.needsUpdate=!0,this}setValues(t){for(let n in t){let i=t[n];if(i===void 0){Ft(`Texture.setValues(): parameter '${n}' has value of undefined.`);continue}let s=this[n];if(s===void 0){Ft(`Texture.setValues(): property '${n}' does not exist.`);continue}s&&i&&s.isVector2&&i.isVector2||s&&i&&s.isVector3&&i.isVector3||s&&i&&s.isMatrix3&&i.isMatrix3?s.copy(i):this[n]=i}}toJSON(t){let n=t===void 0||typeof t=="string";if(!n&&t.textures[this.uuid]!==void 0)return t.textures[this.uuid];let i={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(t).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,mipmapsAutoUpdate:this.mipmapsAutoUpdate,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(i.userData=this.userData),n||(t.textures[this.uuid]=i),i}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(t){if(this.mapping!==q0)return t;if(t.applyMatrix3(this.matrix),t.x<0||t.x>1)switch(this.wrapS){case Dr:t.x=t.x-Math.floor(t.x);break;case ms:t.x=t.x<0?0:1;break;case Tf:Math.abs(Math.floor(t.x)%2)===1?t.x=Math.ceil(t.x)-t.x:t.x=t.x-Math.floor(t.x);break}if(t.y<0||t.y>1)switch(this.wrapT){case Dr:t.y=t.y-Math.floor(t.y);break;case ms:t.y=t.y<0?0:1;break;case Tf:Math.abs(Math.floor(t.y)%2)===1?t.y=Math.ceil(t.y)-t.y:t.y=t.y-Math.floor(t.y);break}return this.flipY&&(t.y=1-t.y),t}set needsUpdate(t){t===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(t){t===!0&&this.pmremVersion++}};Wn.DEFAULT_IMAGE=null;Wn.DEFAULT_MAPPING=q0;Wn.DEFAULT_ANISOTROPY=1;hv=class hv{constructor(t=0,n=0,i=0,s=1){this.x=t,this.y=n,this.z=i,this.w=s}get width(){return this.z}set width(t){this.z=t}get height(){return this.w}set height(t){this.w=t}set(t,n,i,s){return this.x=t,this.y=n,this.z=i,this.w=s,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this.w=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setW(t){return this.w=t,this}setComponent(t,n){switch(t){case 0:this.x=n;break;case 1:this.y=n;break;case 2:this.z=n;break;case 3:this.w=n;break;default:throw new Error("THREE.Vector4: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("THREE.Vector4: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this.w=t.w!==void 0?t.w:1,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this.w+=t.w,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this.w+=t,this}addVectors(t,n){return this.x=t.x+n.x,this.y=t.y+n.y,this.z=t.z+n.z,this.w=t.w+n.w,this}addScaledVector(t,n){return this.x+=t.x*n,this.y+=t.y*n,this.z+=t.z*n,this.w+=t.w*n,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this.w-=t.w,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this.w-=t,this}subVectors(t,n){return this.x=t.x-n.x,this.y=t.y-n.y,this.z=t.z-n.z,this.w=t.w-n.w,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this.w*=t.w,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this.w*=t,this}applyMatrix4(t){let n=this.x,i=this.y,s=this.z,a=this.w,r=t.elements;return this.x=r[0]*n+r[4]*i+r[8]*s+r[12]*a,this.y=r[1]*n+r[5]*i+r[9]*s+r[13]*a,this.z=r[2]*n+r[6]*i+r[10]*s+r[14]*a,this.w=r[3]*n+r[7]*i+r[11]*s+r[15]*a,this}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this.w/=t.w,this}divideScalar(t){return this.multiplyScalar(1/t)}setAxisAngleFromQuaternion(t){this.w=2*Math.acos(t.w);let n=Math.sqrt(1-t.w*t.w);return n<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=t.x/n,this.y=t.y/n,this.z=t.z/n),this}setAxisAngleFromRotationMatrix(t){let n,i,s,a,l=t.elements,c=l[0],f=l[4],p=l[8],d=l[1],h=l[5],x=l[9],b=l[2],g=l[6],u=l[10];if(Math.abs(f-d)<.01&&Math.abs(p-b)<.01&&Math.abs(x-g)<.01){if(Math.abs(f+d)<.1&&Math.abs(p+b)<.1&&Math.abs(x+g)<.1&&Math.abs(c+h+u-3)<.1)return this.set(1,0,0,0),this;n=Math.PI;let _=(c+1)/2,y=(h+1)/2,T=(u+1)/2,A=(f+d)/4,v=(p+b)/4,S=(x+g)/4;return _>y&&_>T?_<.01?(i=0,s=.707106781,a=.707106781):(i=Math.sqrt(_),s=A/i,a=v/i):y>T?y<.01?(i=.707106781,s=0,a=.707106781):(s=Math.sqrt(y),i=A/s,a=S/s):T<.01?(i=.707106781,s=.707106781,a=0):(a=Math.sqrt(T),i=v/a,s=S/a),this.set(i,s,a,n),this}let m=Math.sqrt((g-x)*(g-x)+(p-b)*(p-b)+(d-f)*(d-f));return Math.abs(m)<.001&&(m=1),this.x=(g-x)/m,this.y=(p-b)/m,this.z=(d-f)/m,this.w=Math.acos((c+h+u-1)/2),this}setFromMatrixPosition(t){let n=t.elements;return this.x=n[12],this.y=n[13],this.z=n[14],this.w=n[15],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this.w=Math.min(this.w,t.w),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this.w=Math.max(this.w,t.w),this}clamp(t,n){return this.x=ce(this.x,t.x,n.x),this.y=ce(this.y,t.y,n.y),this.z=ce(this.z,t.z,n.z),this.w=ce(this.w,t.w,n.w),this}clampScalar(t,n){return this.x=ce(this.x,t,n),this.y=ce(this.y,t,n),this.z=ce(this.z,t,n),this.w=ce(this.w,t,n),this}clampLength(t,n){let i=this.length();return this.divideScalar(i||1).multiplyScalar(ce(i,t,n))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z+this.w*t.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,n){return this.x+=(t.x-this.x)*n,this.y+=(t.y-this.y)*n,this.z+=(t.z-this.z)*n,this.w+=(t.w-this.w)*n,this}lerpVectors(t,n,i){return this.x=t.x+(n.x-t.x)*i,this.y=t.y+(n.y-t.y)*i,this.z=t.z+(n.z-t.z)*i,this.w=t.w+(n.w-t.w)*i,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z&&t.w===this.w}fromArray(t,n=0){return this.x=t[n],this.y=t[n+1],this.z=t[n+2],this.w=t[n+3],this}toArray(t=[],n=0){return t[n]=this.x,t[n+1]=this.y,t[n+2]=this.z,t[n+3]=this.w,t}fromBufferAttribute(t,n){return this.x=t.getX(n),this.y=t.getY(n),this.z=t.getZ(n),this.w=t.getW(n),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}};hv.prototype.isVector4=!0;Ve=hv,Nf=class extends vs{constructor(t=1,n=1,i={}){super(),i=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:Xn,depthBuffer:!0,stencilBuffer:!1,resolveColorBuffer:!0,resolveDepthBuffer:!0,resolveStencilBuffer:!0,storeMultisampledColorBuffer:!0,storeMultisampledDepthBuffer:!0,storeMultisampledStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1,useArrayDepthTexture:!1},i),this.isRenderTarget=!0,this.width=t,this.height=n,this.depth=i.depth,this.scissor=new Ve(0,0,t,n),this.scissorTest=!1,this.viewport=new Ve(0,0,t,n),this.textures=[];let s=i.count;for(let a=0;a<s;a++)this.textures[a]=new Wn({width:t,height:n,depth:i.depth}),this.textures[a].isRenderTargetTexture=!0,this.textures[a].renderTarget=this;this._setTextureOptions(i),this.depthBuffer=i.depthBuffer,this.stencilBuffer=i.stencilBuffer,this.resolveColorBuffer=i.resolveColorBuffer,this.resolveDepthBuffer=i.resolveDepthBuffer,this.resolveStencilBuffer=i.resolveStencilBuffer,this.storeMultisampledColorBuffer=i.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=i.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=i.storeMultisampledStencilBuffer,this._depthTexture=null,this.depthTexture=i.depthTexture,this.samples=i.samples,this.multiview=i.multiview,this.useArrayDepthTexture=i.useArrayDepthTexture}_setTextureOptions(t={}){let n={minFilter:Xn,generateMipmaps:!1,flipY:!1,internalFormat:null};t.mapping!==void 0&&(n.mapping=t.mapping),t.wrapS!==void 0&&(n.wrapS=t.wrapS),t.wrapT!==void 0&&(n.wrapT=t.wrapT),t.wrapR!==void 0&&(n.wrapR=t.wrapR),t.magFilter!==void 0&&(n.magFilter=t.magFilter),t.minFilter!==void 0&&(n.minFilter=t.minFilter),t.format!==void 0&&(n.format=t.format),t.type!==void 0&&(n.type=t.type),t.anisotropy!==void 0&&(n.anisotropy=t.anisotropy),t.colorSpace!==void 0&&(n.colorSpace=t.colorSpace),t.flipY!==void 0&&(n.flipY=t.flipY),t.generateMipmaps!==void 0&&(n.generateMipmaps=t.generateMipmaps),t.mipmapsAutoUpdate!==void 0&&(n.mipmapsAutoUpdate=t.mipmapsAutoUpdate),t.internalFormat!==void 0&&(n.internalFormat=t.internalFormat);for(let i=0;i<this.textures.length;i++)this.textures[i].setValues(n)}get texture(){return this.textures[0]}set texture(t){this.textures[0]=t}set depthTexture(t){this._depthTexture!==null&&this._depthTexture.renderTarget===this&&(this._depthTexture.renderTarget=null),t!==null&&t.renderTarget===null&&(t.renderTarget=this),this._depthTexture=t}get depthTexture(){return this._depthTexture}setSize(t,n,i=1){if(this.width!==t||this.height!==n||this.depth!==i){this.width=t,this.height=n,this.depth=i;for(let s=0,a=this.textures.length;s<a;s++)this.textures[s].image.width=t,this.textures[s].image.height=n,this.textures[s].image.depth=i,this.textures[s].isData3DTexture!==!0&&(this.textures[s].isArrayTexture=this.textures[s].image.depth>1);this.dispose()}this.viewport.set(0,0,t,n),this.scissor.set(0,0,t,n)}clone(){return new this.constructor().copy(this)}copy(t){this.width=t.width,this.height=t.height,this.depth=t.depth,this.scissor.copy(t.scissor),this.scissorTest=t.scissorTest,this.viewport.copy(t.viewport),this.textures.length=0;for(let n=0,i=t.textures.length;n<i;n++){this.textures[n]=t.textures[n].clone(),this.textures[n].isRenderTargetTexture=!0,this.textures[n].renderTarget=this;let s=Object.assign({},t.textures[n].image);this.textures[n].source=new el(s)}if(this.depthBuffer=t.depthBuffer,this.stencilBuffer=t.stencilBuffer,this.resolveColorBuffer=t.resolveColorBuffer,this.resolveDepthBuffer=t.resolveDepthBuffer,this.resolveStencilBuffer=t.resolveStencilBuffer,this.storeMultisampledColorBuffer=t.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=t.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=t.storeMultisampledStencilBuffer,t.depthTexture!==null)if(t.depthTexture.renderTarget===t){let n=t.depthTexture.clone();n.renderTarget=null,this.depthTexture=n}else this.depthTexture=t.depthTexture;else this.depthTexture=null;return this.samples=t.samples,this.multiview=t.multiview,this.useArrayDepthTexture=t.useArrayDepthTexture,this}dispose(){this.dispatchEvent({type:"dispose"})}},xi=class extends Nf{constructor(t=1,n=1,i={}){super(t,n,i),this.isWebGLRenderTarget=!0}},Cc=class extends Wn{constructor(t=null,n=1,i=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:t,width:n,height:i,depth:s},this.magFilter=vn,this.minFilter=vn,this.wrapR=ms,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}copy(t){return super.copy(t),this.wrapR=t.wrapR,this}addLayerUpdate(t){this.layerUpdates.add(t)}clearLayerUpdates(){this.layerUpdates.clear()}},Df=class extends Wn{constructor(t=null,n=1,i=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:t,width:n,height:i,depth:s},this.magFilter=vn,this.minFilter=vn,this.wrapR=ms,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}copy(t){return super.copy(t),this.wrapR=t.wrapR,this}},Kf=class Kf{constructor(t,n,i,s,a,r,o,l,c,f,p,d,h,x,b,g){this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],t!==void 0&&this.set(t,n,i,s,a,r,o,l,c,f,p,d,h,x,b,g)}set(t,n,i,s,a,r,o,l,c,f,p,d,h,x,b,g){let u=this.elements;return u[0]=t,u[4]=n,u[8]=i,u[12]=s,u[1]=a,u[5]=r,u[9]=o,u[13]=l,u[2]=c,u[6]=f,u[10]=p,u[14]=d,u[3]=h,u[7]=x,u[11]=b,u[15]=g,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new Kf().fromArray(this.elements)}copy(t){let n=this.elements,i=t.elements;return n[0]=i[0],n[1]=i[1],n[2]=i[2],n[3]=i[3],n[4]=i[4],n[5]=i[5],n[6]=i[6],n[7]=i[7],n[8]=i[8],n[9]=i[9],n[10]=i[10],n[11]=i[11],n[12]=i[12],n[13]=i[13],n[14]=i[14],n[15]=i[15],this}copyPosition(t){let n=this.elements,i=t.elements;return n[12]=i[12],n[13]=i[13],n[14]=i[14],this}setFromMatrix3(t){let n=t.elements;return this.set(n[0],n[3],n[6],0,n[1],n[4],n[7],0,n[2],n[5],n[8],0,0,0,0,1),this}extractBasis(t,n,i){return this.determinantAffine()===0?(t.set(1,0,0),n.set(0,1,0),i.set(0,0,1),this):(t.setFromMatrixColumn(this,0),n.setFromMatrixColumn(this,1),i.setFromMatrixColumn(this,2),this)}makeBasis(t,n,i){return this.set(t.x,n.x,i.x,0,t.y,n.y,i.y,0,t.z,n.z,i.z,0,0,0,0,1),this}extractRotation(t){if(t.determinantAffine()===0)return this.identity();let n=this.elements,i=t.elements,s=1/zo.setFromMatrixColumn(t,0).length(),a=1/zo.setFromMatrixColumn(t,1).length(),r=1/zo.setFromMatrixColumn(t,2).length();return n[0]=i[0]*s,n[1]=i[1]*s,n[2]=i[2]*s,n[3]=0,n[4]=i[4]*a,n[5]=i[5]*a,n[6]=i[6]*a,n[7]=0,n[8]=i[8]*r,n[9]=i[9]*r,n[10]=i[10]*r,n[11]=0,n[12]=0,n[13]=0,n[14]=0,n[15]=1,this}makeRotationFromEuler(t){let n=this.elements,i=t.x,s=t.y,a=t.z,r=Math.cos(i),o=Math.sin(i),l=Math.cos(s),c=Math.sin(s),f=Math.cos(a),p=Math.sin(a);if(t.order==="XYZ"){let d=r*f,h=r*p,x=o*f,b=o*p;n[0]=l*f,n[4]=-l*p,n[8]=c,n[1]=h+x*c,n[5]=d-b*c,n[9]=-o*l,n[2]=b-d*c,n[6]=x+h*c,n[10]=r*l}else if(t.order==="YXZ"){let d=l*f,h=l*p,x=c*f,b=c*p;n[0]=d+b*o,n[4]=x*o-h,n[8]=r*c,n[1]=r*p,n[5]=r*f,n[9]=-o,n[2]=h*o-x,n[6]=b+d*o,n[10]=r*l}else if(t.order==="ZXY"){let d=l*f,h=l*p,x=c*f,b=c*p;n[0]=d-b*o,n[4]=-r*p,n[8]=x+h*o,n[1]=h+x*o,n[5]=r*f,n[9]=b-d*o,n[2]=-r*c,n[6]=o,n[10]=r*l}else if(t.order==="ZYX"){let d=r*f,h=r*p,x=o*f,b=o*p;n[0]=l*f,n[4]=x*c-h,n[8]=d*c+b,n[1]=l*p,n[5]=b*c+d,n[9]=h*c-x,n[2]=-c,n[6]=o*l,n[10]=r*l}else if(t.order==="YZX"){let d=r*l,h=r*c,x=o*l,b=o*c;n[0]=l*f,n[4]=b-d*p,n[8]=x*p+h,n[1]=p,n[5]=r*f,n[9]=-o*f,n[2]=-c*f,n[6]=h*p+x,n[10]=d-b*p}else if(t.order==="XZY"){let d=r*l,h=r*c,x=o*l,b=o*c;n[0]=l*f,n[4]=-p,n[8]=c*f,n[1]=d*p+b,n[5]=r*f,n[9]=h*p-x,n[2]=x*p-h,n[6]=o*f,n[10]=b*p+d}return n[3]=0,n[7]=0,n[11]=0,n[12]=0,n[13]=0,n[14]=0,n[15]=1,this}makeRotationFromQuaternion(t){return this.compose(CC,t,RC)}lookAt(t,n,i){let s=this.elements;return pi.subVectors(t,n),pi.lengthSq()===0&&(pi.z=1),pi.normalize(),Fa.crossVectors(i,pi),Fa.lengthSq()===0&&(Math.abs(i.z)===1?pi.x+=1e-4:pi.z+=1e-4,pi.normalize(),Fa.crossVectors(i,pi)),Fa.normalize(),Jd.crossVectors(pi,Fa),s[0]=Fa.x,s[4]=Jd.x,s[8]=pi.x,s[1]=Fa.y,s[5]=Jd.y,s[9]=pi.y,s[2]=Fa.z,s[6]=Jd.z,s[10]=pi.z,this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,n){let i=t.elements,s=n.elements,a=this.elements,r=i[0],o=i[4],l=i[8],c=i[12],f=i[1],p=i[5],d=i[9],h=i[13],x=i[2],b=i[6],g=i[10],u=i[14],m=i[3],_=i[7],y=i[11],T=i[15],A=s[0],v=s[4],S=s[8],D=s[12],C=s[1],L=s[5],F=s[9],P=s[13],N=s[2],z=s[6],W=s[10],X=s[14],it=s[3],Y=s[7],et=s[11],st=s[15];return a[0]=r*A+o*C+l*N+c*it,a[4]=r*v+o*L+l*z+c*Y,a[8]=r*S+o*F+l*W+c*et,a[12]=r*D+o*P+l*X+c*st,a[1]=f*A+p*C+d*N+h*it,a[5]=f*v+p*L+d*z+h*Y,a[9]=f*S+p*F+d*W+h*et,a[13]=f*D+p*P+d*X+h*st,a[2]=x*A+b*C+g*N+u*it,a[6]=x*v+b*L+g*z+u*Y,a[10]=x*S+b*F+g*W+u*et,a[14]=x*D+b*P+g*X+u*st,a[3]=m*A+_*C+y*N+T*it,a[7]=m*v+_*L+y*z+T*Y,a[11]=m*S+_*F+y*W+T*et,a[15]=m*D+_*P+y*X+T*st,this}multiplyScalar(t){let n=this.elements;return n[0]*=t,n[4]*=t,n[8]*=t,n[12]*=t,n[1]*=t,n[5]*=t,n[9]*=t,n[13]*=t,n[2]*=t,n[6]*=t,n[10]*=t,n[14]*=t,n[3]*=t,n[7]*=t,n[11]*=t,n[15]*=t,this}determinant(){let t=this.elements,n=t[0],i=t[4],s=t[8],a=t[12],r=t[1],o=t[5],l=t[9],c=t[13],f=t[2],p=t[6],d=t[10],h=t[14],x=t[3],b=t[7],g=t[11],u=t[15],m=l*h-c*d,_=o*h-c*p,y=o*d-l*p,T=r*h-c*f,A=r*d-l*f,v=r*p-o*f;return n*(b*m-g*_+u*y)-i*(x*m-g*T+u*A)+s*(x*_-b*T+u*v)-a*(x*y-b*A+g*v)}determinantAffine(){let t=this.elements,n=t[0],i=t[4],s=t[8],a=t[1],r=t[5],o=t[9],l=t[2],c=t[6],f=t[10];return n*(r*f-o*c)-i*(a*f-o*l)+s*(a*c-r*l)}transpose(){let t=this.elements,n;return n=t[1],t[1]=t[4],t[4]=n,n=t[2],t[2]=t[8],t[8]=n,n=t[6],t[6]=t[9],t[9]=n,n=t[3],t[3]=t[12],t[12]=n,n=t[7],t[7]=t[13],t[13]=n,n=t[11],t[11]=t[14],t[14]=n,this}setPosition(t,n,i){let s=this.elements;return t.isVector3?(s[12]=t.x,s[13]=t.y,s[14]=t.z):(s[12]=t,s[13]=n,s[14]=i),this}invert(){let t=this.elements,n=t[0],i=t[1],s=t[2],a=t[3],r=t[4],o=t[5],l=t[6],c=t[7],f=t[8],p=t[9],d=t[10],h=t[11],x=t[12],b=t[13],g=t[14],u=t[15],m=n*o-i*r,_=n*l-s*r,y=n*c-a*r,T=i*l-s*o,A=i*c-a*o,v=s*c-a*l,S=f*b-p*x,D=f*g-d*x,C=f*u-h*x,L=p*g-d*b,F=p*u-h*b,P=d*u-h*g,N=m*P-_*F+y*L+T*C-A*D+v*S;if(N===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let z=1/N;return t[0]=(o*P-l*F+c*L)*z,t[1]=(s*F-i*P-a*L)*z,t[2]=(b*v-g*A+u*T)*z,t[3]=(d*A-p*v-h*T)*z,t[4]=(l*C-r*P-c*D)*z,t[5]=(n*P-s*C+a*D)*z,t[6]=(g*y-x*v-u*_)*z,t[7]=(f*v-d*y+h*_)*z,t[8]=(r*F-o*C+c*S)*z,t[9]=(i*C-n*F-a*S)*z,t[10]=(x*A-b*y+u*m)*z,t[11]=(p*y-f*A-h*m)*z,t[12]=(o*D-r*L-l*S)*z,t[13]=(n*L-i*D+s*S)*z,t[14]=(b*_-x*T-g*m)*z,t[15]=(f*T-p*_+d*m)*z,this}scale(t){let n=this.elements,i=t.x,s=t.y,a=t.z;return n[0]*=i,n[4]*=s,n[8]*=a,n[1]*=i,n[5]*=s,n[9]*=a,n[2]*=i,n[6]*=s,n[10]*=a,n[3]*=i,n[7]*=s,n[11]*=a,this}getMaxScaleOnAxis(){let t=this.elements,n=t[0]*t[0]+t[1]*t[1]+t[2]*t[2],i=t[4]*t[4]+t[5]*t[5]+t[6]*t[6],s=t[8]*t[8]+t[9]*t[9]+t[10]*t[10];return Math.sqrt(Math.max(n,i,s))}makeTranslation(t,n,i){return t.isVector3?this.set(1,0,0,t.x,0,1,0,t.y,0,0,1,t.z,0,0,0,1):this.set(1,0,0,t,0,1,0,n,0,0,1,i,0,0,0,1),this}makeRotationX(t){let n=Math.cos(t),i=Math.sin(t);return this.set(1,0,0,0,0,n,-i,0,0,i,n,0,0,0,0,1),this}makeRotationY(t){let n=Math.cos(t),i=Math.sin(t);return this.set(n,0,i,0,0,1,0,0,-i,0,n,0,0,0,0,1),this}makeRotationZ(t){let n=Math.cos(t),i=Math.sin(t);return this.set(n,-i,0,0,i,n,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(t,n){let i=Math.cos(n),s=Math.sin(n),a=1-i,r=t.x,o=t.y,l=t.z,c=a*r,f=a*o;return this.set(c*r+i,c*o-s*l,c*l+s*o,0,c*o+s*l,f*o+i,f*l-s*r,0,c*l-s*o,f*l+s*r,a*l*l+i,0,0,0,0,1),this}makeScale(t,n,i){return this.set(t,0,0,0,0,n,0,0,0,0,i,0,0,0,0,1),this}makeShear(t,n,i,s,a,r){return this.set(1,i,a,0,t,1,r,0,n,s,1,0,0,0,0,1),this}compose(t,n,i){let s=this.elements,a=n._x,r=n._y,o=n._z,l=n._w,c=a+a,f=r+r,p=o+o,d=a*c,h=a*f,x=a*p,b=r*f,g=r*p,u=o*p,m=l*c,_=l*f,y=l*p,T=i.x,A=i.y,v=i.z;return s[0]=(1-(b+u))*T,s[1]=(h+y)*T,s[2]=(x-_)*T,s[3]=0,s[4]=(h-y)*A,s[5]=(1-(d+u))*A,s[6]=(g+m)*A,s[7]=0,s[8]=(x+_)*v,s[9]=(g-m)*v,s[10]=(1-(d+b))*v,s[11]=0,s[12]=t.x,s[13]=t.y,s[14]=t.z,s[15]=1,this}decompose(t,n,i){let s=this.elements;t.x=s[12],t.y=s[13],t.z=s[14];let a=this.determinantAffine();if(a===0)return i.set(1,1,1),n.identity(),this;let r=zo.set(s[0],s[1],s[2]).length(),o=zo.set(s[4],s[5],s[6]).length(),l=zo.set(s[8],s[9],s[10]).length();a<0&&(r=-r),Xi.copy(this);let c=1/r,f=1/o,p=1/l;return Xi.elements[0]*=c,Xi.elements[1]*=c,Xi.elements[2]*=c,Xi.elements[4]*=f,Xi.elements[5]*=f,Xi.elements[6]*=f,Xi.elements[8]*=p,Xi.elements[9]*=p,Xi.elements[10]*=p,n.setFromRotationMatrix(Xi),i.x=r,i.y=o,i.z=l,this}makePerspective(t,n,i,s,a,r,o=Oi,l=!1){let c=this.elements,f=2*a/(n-t),p=2*a/(i-s),d=(n+t)/(n-t),h=(i+s)/(i-s),x,b;if(l)x=a/(r-a),b=r*a/(r-a);else if(o===Oi)x=-(r+a)/(r-a),b=-2*r*a/(r-a);else if(o===$o)x=-r/(r-a),b=-r*a/(r-a);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+o);return c[0]=f,c[4]=0,c[8]=d,c[12]=0,c[1]=0,c[5]=p,c[9]=h,c[13]=0,c[2]=0,c[6]=0,c[10]=x,c[14]=b,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(t,n,i,s,a,r,o=Oi,l=!1){let c=this.elements,f=2/(n-t),p=2/(i-s),d=-(n+t)/(n-t),h=-(i+s)/(i-s),x,b;if(l)x=1/(r-a),b=r/(r-a);else if(o===Oi)x=-2/(r-a),b=-(r+a)/(r-a);else if(o===$o)x=-1/(r-a),b=-a/(r-a);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+o);return c[0]=f,c[4]=0,c[8]=0,c[12]=d,c[1]=0,c[5]=p,c[9]=0,c[13]=h,c[2]=0,c[6]=0,c[10]=x,c[14]=b,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(t){let n=this.elements,i=t.elements;for(let s=0;s<16;s++)if(n[s]!==i[s])return!1;return!0}fromArray(t,n=0){for(let i=0;i<16;i++)this.elements[i]=t[i+n];return this}toArray(t=[],n=0){let i=this.elements;return t[n]=i[0],t[n+1]=i[1],t[n+2]=i[2],t[n+3]=i[3],t[n+4]=i[4],t[n+5]=i[5],t[n+6]=i[6],t[n+7]=i[7],t[n+8]=i[8],t[n+9]=i[9],t[n+10]=i[10],t[n+11]=i[11],t[n+12]=i[12],t[n+13]=i[13],t[n+14]=i[14],t[n+15]=i[15],t}};Kf.prototype.isMatrix4=!0;Be=Kf,zo=new V,Xi=new Be,CC=new V(0,0,0),RC=new V(1,1,1),Fa=new V,Jd=new V,pi=new V,T1=new Be,A1=new xs,Js=class e{constructor(t=0,n=0,i=0,s=e.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=n,this._z=i,this._order=s}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get order(){return this._order}set order(t){this._order=t,this._onChangeCallback()}set(t,n,i,s=this._order){return this._x=t,this._y=n,this._z=i,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(t){return this._x=t._x,this._y=t._y,this._z=t._z,this._order=t._order,this._onChangeCallback(),this}setFromRotationMatrix(t,n=this._order,i=!0){let s=t.elements,a=s[0],r=s[4],o=s[8],l=s[1],c=s[5],f=s[9],p=s[2],d=s[6],h=s[10];switch(n){case"XYZ":this._y=Math.asin(ce(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(-f,h),this._z=Math.atan2(-r,a)):(this._x=Math.atan2(d,c),this._z=0);break;case"YXZ":this._x=Math.asin(-ce(f,-1,1)),Math.abs(f)<.9999999?(this._y=Math.atan2(o,h),this._z=Math.atan2(l,c)):(this._y=Math.atan2(-p,a),this._z=0);break;case"ZXY":this._x=Math.asin(ce(d,-1,1)),Math.abs(d)<.9999999?(this._y=Math.atan2(-p,h),this._z=Math.atan2(-r,c)):(this._y=0,this._z=Math.atan2(l,a));break;case"ZYX":this._y=Math.asin(-ce(p,-1,1)),Math.abs(p)<.9999999?(this._x=Math.atan2(d,h),this._z=Math.atan2(l,a)):(this._x=0,this._z=Math.atan2(-r,c));break;case"YZX":this._z=Math.asin(ce(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-f,c),this._y=Math.atan2(-p,a)):(this._x=0,this._y=Math.atan2(o,h));break;case"XZY":this._z=Math.asin(-ce(r,-1,1)),Math.abs(r)<.9999999?(this._x=Math.atan2(d,c),this._y=Math.atan2(o,a)):(this._x=Math.atan2(-f,h),this._y=0);break;default:Ft("Euler: .setFromRotationMatrix() encountered an unknown order: "+n)}return this._order=n,i===!0&&this._onChangeCallback(),this}setFromQuaternion(t,n,i){return T1.makeRotationFromQuaternion(t),this.setFromRotationMatrix(T1,n,i)}setFromVector3(t,n=this._order){return this.set(t.x,t.y,t.z,n)}reorder(t){return A1.setFromEuler(this),this.setFromQuaternion(A1,t)}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._order===this._order}fromArray(t){return this._x=t[0],this._y=t[1],this._z=t[2],t[3]!==void 0&&(this._order=t[3]),this._onChangeCallback(),this}toArray(t=[],n=0){return t[n]=this._x,t[n+1]=this._y,t[n+2]=this._z,t[n+3]=this._order,t}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};Js.DEFAULT_ORDER="XYZ";nl=class{constructor(){this.mask=1}set(t){this.mask=(1<<t|0)>>>0}enable(t){this.mask|=1<<t|0}enableAll(){this.mask=-1}toggle(t){this.mask^=1<<t|0}disable(t){this.mask&=~(1<<t|0)}disableAll(){this.mask=0}test(t){return(this.mask&t.mask)!==0}isEnabled(t){return(this.mask&(1<<t|0))!==0}},NC=0,C1=new V,Ho=new xs,Vs=new Be,Qd=new V,yc=new V,DC=new V,LC=new xs,R1=new V(1,0,0),N1=new V(0,1,0),D1=new V(0,0,1),L1={type:"added"},OC={type:"removed"},Go={type:"childadded",child:null},c0={type:"childremoved",child:null},In=class e extends vs{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:NC++}),this.uuid=jc(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=e.DEFAULT_UP.clone();let t=new V,n=new Js,i=new xs,s=new V(1,1,1);function a(){i.setFromEuler(n,!1)}function r(){n.setFromQuaternion(i,void 0,!1)}n._onChange(a),i._onChange(r),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:n},quaternion:{configurable:!0,enumerable:!0,value:i},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new Be},normalMatrix:{value:new kt}}),this.matrix=new Be,this.matrixWorld=new Be,this.matrixAutoUpdate=e.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=e.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new nl,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(t){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(t),this.matrix.decompose(this.position,this.quaternion,this.scale),this.pivot!==null&&this.position.copy(this.pivot).applyMatrix4(this.matrix).sub(this.pivot)}applyQuaternion(t){return this.quaternion.premultiply(t),this}setRotationFromAxisAngle(t,n){this.quaternion.setFromAxisAngle(t,n)}setRotationFromEuler(t){this.quaternion.setFromEuler(t,!0)}setRotationFromMatrix(t){this.quaternion.setFromRotationMatrix(t)}setRotationFromQuaternion(t){this.quaternion.copy(t)}rotateOnAxis(t,n){return Ho.setFromAxisAngle(t,n),this.quaternion.multiply(Ho),this}rotateOnWorldAxis(t,n){return Ho.setFromAxisAngle(t,n),this.quaternion.premultiply(Ho),this}rotateX(t){return this.rotateOnAxis(R1,t)}rotateY(t){return this.rotateOnAxis(N1,t)}rotateZ(t){return this.rotateOnAxis(D1,t)}translateOnAxis(t,n){return C1.copy(t).applyQuaternion(this.quaternion),this.position.add(C1.multiplyScalar(n)),this}translateX(t){return this.translateOnAxis(R1,t)}translateY(t){return this.translateOnAxis(N1,t)}translateZ(t){return this.translateOnAxis(D1,t)}localToWorld(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(this.matrixWorld)}worldToLocal(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(Vs.copy(this.matrixWorld).invert())}lookAt(t,n,i){t.isVector3?Qd.copy(t):Qd.set(t,n,i);let s=this.parent;this.updateWorldMatrix(!0,!1),yc.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?Vs.lookAt(yc,Qd,this.up):Vs.lookAt(Qd,yc,this.up),this.quaternion.setFromRotationMatrix(Vs),s&&(Vs.extractRotation(s.matrixWorld),Ho.setFromRotationMatrix(Vs),this.quaternion.premultiply(Ho.invert()))}add(t){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.add(arguments[n]);return this}return t===this?(Gt("Object3D.add: object can't be added as a child of itself.",t),this):(t&&t.isObject3D?(t.removeFromParent(),t.parent=this,this.children.push(t),t.dispatchEvent(L1),Go.child=t,this.dispatchEvent(Go),Go.child=null):Gt("Object3D.add: object not an instance of THREE.Object3D.",t),this)}remove(t){if(arguments.length>1){for(let i=0;i<arguments.length;i++)this.remove(arguments[i]);return this}let n=this.children.indexOf(t);return n!==-1&&(t.parent=null,this.children.splice(n,1),t.dispatchEvent(OC),c0.child=t,this.dispatchEvent(c0),c0.child=null),this}removeFromParent(){let t=this.parent;return t!==null&&t.remove(this),this}clear(){return this.remove(...this.children)}attach(t){return this.updateWorldMatrix(!0,!1),Vs.copy(this.matrixWorld).invert(),t.parent!==null&&(t.parent.updateWorldMatrix(!0,!1),Vs.multiply(t.parent.matrixWorld)),t.applyMatrix4(Vs),t.removeFromParent(),t.parent=this,this.children.push(t),t.updateWorldMatrix(!1,!0),t.dispatchEvent(L1),Go.child=t,this.dispatchEvent(Go),Go.child=null,this}getObjectById(t){return this.getObjectByProperty("id",t)}getObjectByName(t){return this.getObjectByProperty("name",t)}getObjectByProperty(t,n){if(this[t]===n)return this;for(let i=0,s=this.children.length;i<s;i++){let r=this.children[i].getObjectByProperty(t,n);if(r!==void 0)return r}}getObjectsByProperty(t,n,i=[]){this[t]===n&&i.push(this);let s=this.children;for(let a=0,r=s.length;a<r;a++)s[a].getObjectsByProperty(t,n,i);return i}getWorldPosition(t){return this.updateWorldMatrix(!0,!1),t.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(yc,t,DC),t}getWorldScale(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(yc,LC,t),t}getWorldDirection(t){this.updateWorldMatrix(!0,!1);let n=this.matrixWorld.elements;return t.set(n[8],n[9],n[10]).normalize()}raycast(){}intersectsFrustum(){return!0}traverse(t){t(this);let n=this.children;for(let i=0,s=n.length;i<s;i++)n[i].traverse(t)}traverseVisible(t){if(this.visible===!1)return;t(this);let n=this.children;for(let i=0,s=n.length;i<s;i++)n[i].traverseVisible(t)}traverseAncestors(t){let n=this.parent;n!==null&&(t(n),n.traverseAncestors(t))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);let t=this.pivot;if(t!==null){let n=t.x,i=t.y,s=t.z,a=this.matrix.elements;a[12]+=n-a[0]*n-a[4]*i-a[8]*s,a[13]+=i-a[1]*n-a[5]*i-a[9]*s,a[14]+=s-a[2]*n-a[6]*i-a[10]*s}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(t){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||t)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,t=!0);let n=this.children;for(let i=0,s=n.length;i<s;i++)n[i].updateMatrixWorld(t)}updateWorldMatrix(t,n,i=!1){let s=this.parent;if(t===!0&&s!==null&&s.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||i)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,i=!0),n===!0){let a=this.children;for(let r=0,o=a.length;r<o;r++)a[r].updateWorldMatrix(!1,!0,i)}}toJSON(t){let n=t===void 0||typeof t=="string",i={};n&&(t={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},i.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});let s={};s.uuid=this.uuid,s.type=this.type,s.name=this.name,s.castShadow=this.castShadow,s.receiveShadow=this.receiveShadow,s.visible=this.visible,s.frustumCulled=this.frustumCulled,s.renderOrder=this.renderOrder,s.static=this.static,s.matrixAutoUpdate=this.matrixAutoUpdate,Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.pivot!==null&&(s.pivot=this.pivot.toArray()),this.morphTargetDictionary!==void 0&&(s.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(s.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isInstancedMesh&&(s.type="InstancedMesh",s.count=this.count,s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.geometryInfo=this._geometryInfo.map(o=>({...o,boundingBox:o.boundingBox?o.boundingBox.toJSON():void 0,boundingSphere:o.boundingSphere?o.boundingSphere.toJSON():void 0})),s.instanceInfo=this._instanceInfo.map(o=>({...o})),s.availableInstanceIds=this._availableInstanceIds.slice(),s.availableGeometryIds=this._availableGeometryIds.slice(),s.nextIndexStart=this._nextIndexStart,s.nextVertexStart=this._nextVertexStart,s.geometryCount=this._geometryCount,s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.matricesTexture=this._matricesTexture.toJSON(t),s.indirectTexture=this._indirectTexture.toJSON(t),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(t)),this.boundingSphere!==null&&(s.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(s.boundingBox=this.boundingBox.toJSON()));function a(o,l){return o[l.uuid]===void 0&&(o[l.uuid]=l.toJSON(t)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(t).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(t).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=a(t.geometries,this.geometry);let o=this.geometry.parameters;if(o!==void 0&&o.shapes!==void 0){let l=o.shapes;if(Array.isArray(l))for(let c=0,f=l.length;c<f;c++){let p=l[c];a(t.shapes,p)}else a(t.shapes,l)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(a(t.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let o=[];for(let l=0,c=this.material.length;l<c;l++)o.push(a(t.materials,this.material[l]));s.material=o}else s.material=a(t.materials,this.material);if(this.children.length>0){s.children=[];for(let o=0;o<this.children.length;o++)s.children.push(this.children[o].toJSON(t).object)}if(this.animations.length>0){s.animations=[];for(let o=0;o<this.animations.length;o++){let l=this.animations[o];s.animations.push(a(t.animations,l))}}if(n){let o=r(t.geometries),l=r(t.materials),c=r(t.textures),f=r(t.images),p=r(t.shapes),d=r(t.skeletons),h=r(t.animations),x=r(t.nodes);o.length>0&&(i.geometries=o),l.length>0&&(i.materials=l),c.length>0&&(i.textures=c),f.length>0&&(i.images=f),p.length>0&&(i.shapes=p),d.length>0&&(i.skeletons=d),h.length>0&&(i.animations=h),x.length>0&&(i.nodes=x)}return i.object=s,i;function r(o){let l=[];for(let c in o){let f=o[c];delete f.metadata,l.push(f)}return l}}clone(t){return new this.constructor().copy(this,t)}copy(t,n=!0){if(this.name=t.name,this.up.copy(t.up),this.position.copy(t.position),this.rotation.order=t.rotation.order,this.quaternion.copy(t.quaternion),this.scale.copy(t.scale),this.pivot=t.pivot!==null?t.pivot.clone():null,this.matrix.copy(t.matrix),this.matrixWorld.copy(t.matrixWorld),this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrixWorldAutoUpdate=t.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=t.matrixWorldNeedsUpdate,this.layers.mask=t.layers.mask,this.visible=t.visible,this.castShadow=t.castShadow,this.receiveShadow=t.receiveShadow,this.frustumCulled=t.frustumCulled,this.renderOrder=t.renderOrder,this.static=t.static,this.animations=t.animations.slice(),this.userData=JSON.parse(JSON.stringify(t.userData)),n===!0)for(let i=0;i<t.children.length;i++){let s=t.children[i];this.add(s.clone())}return this}dispose(){this.dispatchEvent({type:"dispose"})}};In.DEFAULT_UP=new V(0,1,0);In.DEFAULT_MATRIX_AUTO_UPDATE=!0;In.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;Vn=class extends In{constructor(){super(),this.isGroup=!0,this.type="Group"}},UC={type:"move"},il=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new Vn,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new Vn,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new V,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new V),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new Vn,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new V,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new V,this._grip.eventsEnabled=!1),this._grip}dispatchEvent(t){return this._targetRay!==null&&this._targetRay.dispatchEvent(t),this._grip!==null&&this._grip.dispatchEvent(t),this._hand!==null&&this._hand.dispatchEvent(t),this}connect(t){if(t&&t.hand){let n=this._hand;if(n)for(let i of t.hand.values())this._getHandJoint(n,i)}return this.dispatchEvent({type:"connected",data:t}),this}disconnect(t){return this.dispatchEvent({type:"disconnected",data:t}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(t,n,i){let s=null,a=null,r=null,o=this._targetRay,l=this._grip,c=this._hand;if(t&&n.session.visibilityState!=="visible-blurred"){if(c&&t.hand){r=!0;for(let b of t.hand.values()){let g=n.getJointPose(b,i),u=this._getHandJoint(c,b);g!==null&&(u.matrix.fromArray(g.transform.matrix),u.matrix.decompose(u.position,u.quaternion,u.scale),u.matrixWorldNeedsUpdate=!0,u.jointRadius=g.radius),u.visible=g!==null}let f=c.joints["index-finger-tip"],p=c.joints["thumb-tip"],d=f.position.distanceTo(p.position),h=.02,x=.005;c.inputState.pinching&&d>h+x?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:t.handedness,target:this})):!c.inputState.pinching&&d<=h-x&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:t.handedness,target:this}))}else l!==null&&t.gripSpace&&(a=n.getPose(t.gripSpace,i),a!==null&&(l.matrix.fromArray(a.transform.matrix),l.matrix.decompose(l.position,l.quaternion,l.scale),l.matrixWorldNeedsUpdate=!0,a.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(a.linearVelocity)):l.hasLinearVelocity=!1,a.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(a.angularVelocity)):l.hasAngularVelocity=!1,l.eventsEnabled&&l.dispatchEvent({type:"gripUpdated",data:t,target:this})));o!==null&&(s=n.getPose(t.targetRaySpace,i),s===null&&a!==null&&(s=a),s!==null&&(o.matrix.fromArray(s.transform.matrix),o.matrix.decompose(o.position,o.quaternion,o.scale),o.matrixWorldNeedsUpdate=!0,s.linearVelocity?(o.hasLinearVelocity=!0,o.linearVelocity.copy(s.linearVelocity)):o.hasLinearVelocity=!1,s.angularVelocity?(o.hasAngularVelocity=!0,o.angularVelocity.copy(s.angularVelocity)):o.hasAngularVelocity=!1,this.dispatchEvent(UC)))}return o!==null&&(o.visible=s!==null),l!==null&&(l.visible=a!==null),c!==null&&(c.visible=r!==null),this}_getHandJoint(t,n){if(t.joints[n.jointName]===void 0){let i=new Vn;i.matrixAutoUpdate=!1,i.visible=!1,t.joints[n.jointName]=i,t.add(i)}return t.joints[n.jointName]}},NM={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},Ba={h:0,s:0,l:0},jd={h:0,s:0,l:0};Zt=class{constructor(t,n,i){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(t,n,i)}set(t,n,i){if(n===void 0&&i===void 0){let s=t;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(t,n,i);return this}setScalar(t){return this.r=t,this.g=t,this.b=t,this}setHex(t,n=gi){return t=Math.floor(t),this.r=(t>>16&255)/255,this.g=(t>>8&255)/255,this.b=(t&255)/255,le.colorSpaceToWorking(this,n),this}setRGB(t,n,i,s=le.workingColorSpace){return this.r=t,this.g=n,this.b=i,le.colorSpaceToWorking(this,s),this}setHSL(t,n,i,s=le.workingColorSpace){if(t=SC(t,1),n=ce(n,0,1),i=ce(i,0,1),n===0)this.r=this.g=this.b=i;else{let a=i<=.5?i*(1+n):i+n-i*n,r=2*i-a;this.r=u0(r,a,t+1/3),this.g=u0(r,a,t),this.b=u0(r,a,t-1/3)}return le.colorSpaceToWorking(this,s),this}setStyle(t,n=gi){function i(a){a!==void 0&&parseFloat(a)<1&&Ft("Color: Alpha component of "+t+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(t)){let a,r=s[1],o=s[2];switch(r){case"rgb":case"rgba":if(a=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return i(a[4]),this.setRGB(Math.min(255,parseInt(a[1],10))/255,Math.min(255,parseInt(a[2],10))/255,Math.min(255,parseInt(a[3],10))/255,n);if(a=/^\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return i(a[4]),this.setRGB(Math.min(100,parseFloat(a[1]))/100,Math.min(100,parseFloat(a[2]))/100,Math.min(100,parseFloat(a[3]))/100,n);break;case"hsl":case"hsla":if(a=/^\s*([+-]?(?:\d+(?:\.\d+)?|\.\d+))\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return i(a[4]),this.setHSL(parseFloat(a[1])/360,parseFloat(a[2])/100,parseFloat(a[3])/100,n);break;default:Ft("Color: Unknown color model "+t)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(t)){let a=s[1],r=a.length;if(r===3)return this.setRGB(parseInt(a.charAt(0),16)/15,parseInt(a.charAt(1),16)/15,parseInt(a.charAt(2),16)/15,n);if(r===6)return this.setHex(parseInt(a,16),n);Ft("Color: Invalid hex color "+t)}else if(t&&t.length>0)return this.setColorName(t,n);return this}setColorName(t,n=gi){let i=NM[t.toLowerCase()];return i!==void 0?this.setHex(i,n):Ft("Color: Unknown color "+t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(t){return this.r=t.r,this.g=t.g,this.b=t.b,this}copySRGBToLinear(t){return this.r=Zs(t.r),this.g=Zs(t.g),this.b=Zs(t.b),this}copyLinearToSRGB(t){return this.r=Qo(t.r),this.g=Qo(t.g),this.b=Qo(t.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(t=gi){return le.workingToColorSpace(Un.copy(this),t),Math.round(ce(Un.r*255,0,255))*65536+Math.round(ce(Un.g*255,0,255))*256+Math.round(ce(Un.b*255,0,255))}getHexString(t=gi){return("000000"+this.getHex(t).toString(16)).slice(-6)}getHSL(t,n=le.workingColorSpace){le.workingToColorSpace(Un.copy(this),n);let i=Un.r,s=Un.g,a=Un.b,r=Math.max(i,s,a),o=Math.min(i,s,a),l,c,f=(o+r)/2;if(o===r)l=0,c=0;else{let p=r-o;switch(c=f<=.5?p/(r+o):p/(2-r-o),r){case i:l=(s-a)/p+(s<a?6:0);break;case s:l=(a-i)/p+2;break;case a:l=(i-s)/p+4;break}l/=6}return t.h=l,t.s=c,t.l=f,t}getRGB(t,n=le.workingColorSpace){return le.workingToColorSpace(Un.copy(this),n),t.r=Un.r,t.g=Un.g,t.b=Un.b,t}getStyle(t=gi){le.workingToColorSpace(Un.copy(this),t);let n=Un.r,i=Un.g,s=Un.b;return t!==gi?`color(${t} ${n.toFixed(3)} ${i.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(n*255)},${Math.round(i*255)},${Math.round(s*255)})`}offsetHSL(t,n,i){return this.getHSL(Ba),this.setHSL(Ba.h+t,Ba.s+n,Ba.l+i)}add(t){return this.r+=t.r,this.g+=t.g,this.b+=t.b,this}addColors(t,n){return this.r=t.r+n.r,this.g=t.g+n.g,this.b=t.b+n.b,this}addScalar(t){return this.r+=t,this.g+=t,this.b+=t,this}sub(t){return this.r=Math.max(0,this.r-t.r),this.g=Math.max(0,this.g-t.g),this.b=Math.max(0,this.b-t.b),this}multiply(t){return this.r*=t.r,this.g*=t.g,this.b*=t.b,this}multiplyScalar(t){return this.r*=t,this.g*=t,this.b*=t,this}lerp(t,n){return this.r+=(t.r-this.r)*n,this.g+=(t.g-this.g)*n,this.b+=(t.b-this.b)*n,this}lerpColors(t,n,i){return this.r=t.r+(n.r-t.r)*i,this.g=t.g+(n.g-t.g)*i,this.b=t.b+(n.b-t.b)*i,this}lerpHSL(t,n){this.getHSL(Ba),t.getHSL(jd);let i=s0(Ba.h,jd.h,n),s=s0(Ba.s,jd.s,n),a=s0(Ba.l,jd.l,n);return this.setHSL(i,s,a),this}setFromVector3(t){return this.r=t.x,this.g=t.y,this.b=t.z,this}applyMatrix3(t){let n=this.r,i=this.g,s=this.b,a=t.elements;return this.r=a[0]*n+a[3]*i+a[6]*s,this.g=a[1]*n+a[4]*i+a[7]*s,this.b=a[2]*n+a[5]*i+a[8]*s,this}equals(t){return t.r===this.r&&t.g===this.g&&t.b===this.b}fromArray(t,n=0){return this.r=t[n],this.g=t[n+1],this.b=t[n+2],this}toArray(t=[],n=0){return t[n]=this.r,t[n+1]=this.g,t[n+2]=this.b,t}fromBufferAttribute(t,n){return this.r=t.getX(n),this.g=t.getY(n),this.b=t.getZ(n),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},Un=new Zt;Zt.NAMES=NM;Rc=class extends In{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new Js,this.environmentIntensity=1,this.environmentRotation=new Js,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__!="undefined"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(t,n){return super.copy(t,n),this.background=t.background!==null?t.background.clone():null,this.environment=t.environment!==null?t.environment.clone():null,this.fog=t.fog!==null?t.fog.clone():null,this.backgroundBlurriness=t.backgroundBlurriness,this.backgroundIntensity=t.backgroundIntensity,this.backgroundRotation.copy(t.backgroundRotation),this.environmentIntensity=t.environmentIntensity,this.environmentRotation.copy(t.environmentRotation),this.overrideMaterial=t.overrideMaterial!==null?t.overrideMaterial.clone():null,this.matrixAutoUpdate=t.matrixAutoUpdate,this}toJSON(t){let n=super.toJSON(t);return this.fog!==null&&(n.object.fog=this.fog.toJSON()),n.object.backgroundBlurriness=this.backgroundBlurriness,n.object.backgroundIntensity=this.backgroundIntensity,n.object.backgroundRotation=this.backgroundRotation.toArray(),n.object.environmentIntensity=this.environmentIntensity,n.object.environmentRotation=this.environmentRotation.toArray(),n}},Wi=new V,Xs=new V,d0=new V,Ws=new V,ko=new V,Vo=new V,O1=new V,f0=new V,h0=new V,p0=new V,m0=new Ve,g0=new Ve,v0=new Ve,ka=class e{constructor(t=new V,n=new V,i=new V){this.a=t,this.b=n,this.c=i}static getNormal(t,n,i,s){s.subVectors(i,n),Wi.subVectors(t,n),s.cross(Wi);let a=s.lengthSq();return a>0?s.multiplyScalar(1/Math.sqrt(a)):s.set(0,0,0)}static getBarycoord(t,n,i,s,a){Wi.subVectors(s,n),Xs.subVectors(i,n),d0.subVectors(t,n);let r=Wi.dot(Wi),o=Wi.dot(Xs),l=Wi.dot(d0),c=Xs.dot(Xs),f=Xs.dot(d0),p=r*c-o*o;if(p===0)return a.set(0,0,0),null;let d=1/p,h=(c*l-o*f)*d,x=(r*f-o*l)*d;return a.set(1-h-x,x,h)}static containsPoint(t,n,i,s){return this.getBarycoord(t,n,i,s,Ws)===null?!1:Ws.x>=0&&Ws.y>=0&&Ws.x+Ws.y<=1}static getInterpolation(t,n,i,s,a,r,o,l){return this.getBarycoord(t,n,i,s,Ws)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(a,Ws.x),l.addScaledVector(r,Ws.y),l.addScaledVector(o,Ws.z),l)}static getInterpolatedAttribute(t,n,i,s,a,r){return m0.setScalar(0),g0.setScalar(0),v0.setScalar(0),m0.fromBufferAttribute(t,n),g0.fromBufferAttribute(t,i),v0.fromBufferAttribute(t,s),r.setScalar(0),r.addScaledVector(m0,a.x),r.addScaledVector(g0,a.y),r.addScaledVector(v0,a.z),r}static isFrontFacing(t,n,i,s){return Wi.subVectors(i,n),Xs.subVectors(t,n),Wi.cross(Xs).dot(s)<0}set(t,n,i){return this.a.copy(t),this.b.copy(n),this.c.copy(i),this}setFromPointsAndIndices(t,n,i,s){return this.a.copy(t[n]),this.b.copy(t[i]),this.c.copy(t[s]),this}setFromAttributeAndIndices(t,n,i,s){return this.a.fromBufferAttribute(t,n),this.b.fromBufferAttribute(t,i),this.c.fromBufferAttribute(t,s),this}clone(){return new this.constructor().copy(this)}copy(t){return this.a.copy(t.a),this.b.copy(t.b),this.c.copy(t.c),this}getArea(){return Wi.subVectors(this.c,this.b),Xs.subVectors(this.a,this.b),Wi.cross(Xs).length()*.5}getMidpoint(t){return t.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return e.getNormal(this.a,this.b,this.c,t)}getPlane(t){return t.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,n){return e.getBarycoord(t,this.a,this.b,this.c,n)}getInterpolation(t,n,i,s,a){return e.getInterpolation(t,this.a,this.b,this.c,n,i,s,a)}containsPoint(t){return e.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return e.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(t){return t.intersectsTriangle(this)}closestPointToPoint(t,n){let i=this.a,s=this.b,a=this.c,r,o;ko.subVectors(s,i),Vo.subVectors(a,i),f0.subVectors(t,i);let l=ko.dot(f0),c=Vo.dot(f0);if(l<=0&&c<=0)return n.copy(i);h0.subVectors(t,s);let f=ko.dot(h0),p=Vo.dot(h0);if(f>=0&&p<=f)return n.copy(s);let d=l*p-f*c;if(d<=0&&l>=0&&f<=0&&l-f>0)return r=l/(l-f),n.copy(i).addScaledVector(ko,r);p0.subVectors(t,a);let h=ko.dot(p0),x=Vo.dot(p0);if(x>=0&&h<=x)return n.copy(a);let b=h*c-l*x;if(b<=0&&c>=0&&x<=0)return o=c/(c-x),n.copy(i).addScaledVector(Vo,o);let g=f*x-h*p;if(g<=0&&p-f>=0&&h-x>=0)return O1.subVectors(a,s),o=(p-f)/(p-f+(h-x)),n.copy(s).addScaledVector(O1,o);let u=1/(g+b+d);return r=b*u,o=d*u,n.copy(i).addScaledVector(ko,r).addScaledVector(Vo,o)}equals(t){return t.a.equals(this.a)&&t.b.equals(this.b)&&t.c.equals(this.c)}},Va=class{constructor(t=new V(1/0,1/0,1/0),n=new V(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=t,this.max=n}set(t,n){return this.min.copy(t),this.max.copy(n),this}setFromArray(t){this.makeEmpty();for(let n=0,i=t.length;n<i;n+=3)this.expandByPoint(qi.fromArray(t,n));return this}setFromBufferAttribute(t){this.makeEmpty();for(let n=0,i=t.count;n<i;n++)this.expandByPoint(qi.fromBufferAttribute(t,n));return this}setFromPoints(t){this.makeEmpty();for(let n=0,i=t.length;n<i;n++)this.expandByPoint(t[n]);return this}setFromCenterAndSize(t,n){let i=qi.copy(n).multiplyScalar(.5);return this.min.copy(t).sub(i),this.max.copy(t).add(i),this}setFromObject(t,n=!1){return this.makeEmpty(),this.expandByObject(t,n)}clone(){return new this.constructor().copy(this)}copy(t){return this.min.copy(t.min),this.max.copy(t.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(t){return this.isEmpty()?t.set(0,0,0):t.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(t){return this.isEmpty()?t.set(0,0,0):t.subVectors(this.max,this.min)}expandByPoint(t){return this.min.min(t),this.max.max(t),this}expandByVector(t){return this.min.sub(t),this.max.add(t),this}expandByScalar(t){return this.min.addScalar(-t),this.max.addScalar(t),this}expandByObject(t,n=!1){t.updateWorldMatrix(!1,!1);let i=t.geometry;if(i!==void 0){let a=i.getAttribute("position");if(n===!0&&a!==void 0&&t.isInstancedMesh!==!0&&t.isBatchedMesh!==!0)for(let r=0,o=a.count;r<o;r++)t.isMesh===!0?t.getVertexPosition(r,qi):qi.fromBufferAttribute(a,r),qi.applyMatrix4(t.matrixWorld),this.expandByPoint(qi);else t.boundingBox!==void 0?(t.boundingBox===null&&t.computeBoundingBox(),$d.copy(t.boundingBox)):(i.boundingBox===null&&i.computeBoundingBox(),$d.copy(i.boundingBox)),$d.applyMatrix4(t.matrixWorld),this.union($d)}let s=t.children;for(let a=0,r=s.length;a<r;a++)this.expandByObject(s[a],n);return this}containsPoint(t){return t.x>=this.min.x&&t.x<=this.max.x&&t.y>=this.min.y&&t.y<=this.max.y&&t.z>=this.min.z&&t.z<=this.max.z}containsBox(t){return this.min.x<=t.min.x&&t.max.x<=this.max.x&&this.min.y<=t.min.y&&t.max.y<=this.max.y&&this.min.z<=t.min.z&&t.max.z<=this.max.z}getParameter(t,n){return n.set((t.x-this.min.x)/(this.max.x-this.min.x),(t.y-this.min.y)/(this.max.y-this.min.y),(t.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(t){return t.max.x>=this.min.x&&t.min.x<=this.max.x&&t.max.y>=this.min.y&&t.min.y<=this.max.y&&t.max.z>=this.min.z&&t.min.z<=this.max.z}intersectsSphere(t){return this.clampPoint(t.center,qi),qi.distanceToSquared(t.center)<=t.radius*t.radius}intersectsPlane(t){let n,i;return t.normal.x>0?(n=t.normal.x*this.min.x,i=t.normal.x*this.max.x):(n=t.normal.x*this.max.x,i=t.normal.x*this.min.x),t.normal.y>0?(n+=t.normal.y*this.min.y,i+=t.normal.y*this.max.y):(n+=t.normal.y*this.max.y,i+=t.normal.y*this.min.y),t.normal.z>0?(n+=t.normal.z*this.min.z,i+=t.normal.z*this.max.z):(n+=t.normal.z*this.max.z,i+=t.normal.z*this.min.z),n<=-t.constant&&i>=-t.constant}intersectsTriangle(t){if(this.isEmpty())return!1;this.getCenter(bc),tf.subVectors(this.max,bc),Xo.subVectors(t.a,bc),Wo.subVectors(t.b,bc),qo.subVectors(t.c,bc),za.subVectors(Wo,Xo),Ha.subVectors(qo,Wo),Tr.subVectors(Xo,qo);let n=[0,-za.z,za.y,0,-Ha.z,Ha.y,0,-Tr.z,Tr.y,za.z,0,-za.x,Ha.z,0,-Ha.x,Tr.z,0,-Tr.x,-za.y,za.x,0,-Ha.y,Ha.x,0,-Tr.y,Tr.x,0];return!x0(n,Xo,Wo,qo,tf)||(n=[1,0,0,0,1,0,0,0,1],!x0(n,Xo,Wo,qo,tf))?!1:(ef.crossVectors(za,Ha),n=[ef.x,ef.y,ef.z],x0(n,Xo,Wo,qo,tf))}clampPoint(t,n){return n.copy(t).clamp(this.min,this.max)}distanceToPoint(t){return this.clampPoint(t,qi).distanceTo(t)}getBoundingSphere(t){return this.isEmpty()?t.makeEmpty():(this.getCenter(t.center),t.radius=this.getSize(qi).length()*.5),t}intersect(t){return this.min.max(t.min),this.max.min(t.max),this.isEmpty()&&this.makeEmpty(),this}union(t){return this.min.min(t.min),this.max.max(t.max),this}applyMatrix4(t){return this.isEmpty()?this:(qs[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(t),qs[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(t),qs[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(t),qs[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(t),qs[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(t),qs[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(t),qs[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(t),qs[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(t),this.setFromPoints(qs),this)}translate(t){return this.min.add(t),this.max.add(t),this}equals(t){return t.min.equals(this.min)&&t.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(t){return this.min.fromArray(t.min),this.max.fromArray(t.max),this}},qs=[new V,new V,new V,new V,new V,new V,new V,new V],qi=new V,$d=new Va,Xo=new V,Wo=new V,qo=new V,za=new V,Ha=new V,Tr=new V,bc=new V,tf=new V,ef=new V,Ar=new V;en=new V,nf=new te,IC=0,gs=class extends vs{constructor(t,n,i=!1){if(super(),Array.isArray(t))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:IC++}),this.name="",this.array=t,this.itemSize=n,this.count=t!==void 0?t.length/n:0,this.normalized=i,this.usage=EM,this.updateRanges=[],this.gpuType=Ki,this.version=0,this._normalizationScale=t!==void 0?av(t):void 0}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,n){this.updateRanges.push({start:t,count:n})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.name=t.name,this.array=new t.array.constructor(t.array),this.itemSize=t.itemSize,this.count=t.count,this.normalized=t.normalized,this.usage=t.usage,this.gpuType=t.gpuType,this._normalizationScale=t._normalizationScale,this}copyAt(t,n,i){t*=this.itemSize,i*=n.itemSize;for(let s=0,a=this.itemSize;s<a;s++)this.array[t+s]=n.array[i+s];return this}copyArray(t){return this.array.set(t),this}applyMatrix3(t){if(this.itemSize===2)for(let n=0,i=this.count;n<i;n++)nf.fromBufferAttribute(this,n),nf.applyMatrix3(t),this.setXY(n,nf.x,nf.y);else if(this.itemSize===3)for(let n=0,i=this.count;n<i;n++)en.fromBufferAttribute(this,n),en.applyMatrix3(t),this.setXYZ(n,en.x,en.y,en.z);return this}applyMatrix4(t){for(let n=0,i=this.count;n<i;n++)en.fromBufferAttribute(this,n),en.applyMatrix4(t),this.setXYZ(n,en.x,en.y,en.z);return this}applyNormalMatrix(t){for(let n=0,i=this.count;n<i;n++)en.fromBufferAttribute(this,n),en.applyNormalMatrix(t),this.setXYZ(n,en.x,en.y,en.z);return this}transformDirection(t){for(let n=0,i=this.count;n<i;n++)en.fromBufferAttribute(this,n),en.transformDirection(t),this.setXYZ(n,en.x,en.y,en.z);return this}set(t,n=0){return this.array.set(t,n),this}getComponent(t,n){let i=this.array[t*this.itemSize+n];return this.normalized&&(i=this._denormalize(i)),i}setComponent(t,n,i){return this.normalized&&(i=this._normalize(i)),this.array[t*this.itemSize+n]=i,this}getX(t){let n=this.array[t*this.itemSize];return this.normalized&&(n=this._denormalize(n)),n}setX(t,n){return this.normalized&&(n=this._normalize(n)),this.array[t*this.itemSize]=n,this}getY(t){let n=this.array[t*this.itemSize+1];return this.normalized&&(n=this._denormalize(n)),n}setY(t,n){return this.normalized&&(n=this._normalize(n)),this.array[t*this.itemSize+1]=n,this}getZ(t){let n=this.array[t*this.itemSize+2];return this.normalized&&(n=this._denormalize(n)),n}setZ(t,n){return this.normalized&&(n=this._normalize(n)),this.array[t*this.itemSize+2]=n,this}getW(t){let n=this.array[t*this.itemSize+3];return this.normalized&&(n=this._denormalize(n)),n}setW(t,n){return this.normalized&&(n=this._normalize(n)),this.array[t*this.itemSize+3]=n,this}setXY(t,n,i){return t*=this.itemSize,this.normalized&&(n=this._normalize(n),i=this._normalize(i)),this.array[t+0]=n,this.array[t+1]=i,this}setXYZ(t,n,i,s){return t*=this.itemSize,this.normalized&&(n=this._normalize(n),i=this._normalize(i),s=this._normalize(s)),this.array[t+0]=n,this.array[t+1]=i,this.array[t+2]=s,this}setXYZW(t,n,i,s,a){return t*=this.itemSize,this.normalized&&(n=this._normalize(n),i=this._normalize(i),s=this._normalize(s),a=this._normalize(a)),this.array[t+0]=n,this.array[t+1]=i,this.array[t+2]=s,this.array[t+3]=a,this}onUpload(t){return this.onUploadCallback=t,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let t={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return t.name=this.name,t.usage=this.usage,t.gpuType=this.gpuType,t}dispose(){this.dispatchEvent({type:"dispose"})}_denormalize(t){let n=this._normalizationScale;return n!==void 0?Math.max(t/n,-1):MC(t,this.array)}_normalize(t){let n=this._normalizationScale;return n!==void 0?Math.round(t*n):EC(t,this.array)}},Nc=class extends gs{constructor(t,n,i){super(new Uint16Array(t),n,i)}},Dc=class extends gs{constructor(t,n,i){super(new Uint32Array(t),n,i)}},ke=class extends gs{constructor(t,n,i){super(new Float32Array(t),n,i)}},PC=new Va,Sc=new V,_0=new V,sl=class{constructor(t=new V,n=-1){this.isSphere=!0,this.center=t,this.radius=n}set(t,n){return this.center.copy(t),this.radius=n,this}setFromPoints(t,n){let i=this.center;n!==void 0?i.copy(n):PC.setFromPoints(t).getCenter(i);let s=0;for(let a=0,r=t.length;a<r;a++)s=Math.max(s,i.distanceToSquared(t[a]));return this.radius=Math.sqrt(s),this}copy(t){return this.center.copy(t.center),this.radius=t.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(t){return t.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(t){return t.distanceTo(this.center)-this.radius}intersectsSphere(t){let n=this.radius+t.radius;return t.center.distanceToSquared(this.center)<=n*n}intersectsBox(t){return t.intersectsSphere(this)}intersectsPlane(t){return Math.abs(t.distanceToPoint(this.center))<=this.radius}clampPoint(t,n){let i=this.center.distanceToSquared(t);return n.copy(t),i>this.radius*this.radius&&(n.sub(this.center).normalize(),n.multiplyScalar(this.radius).add(this.center)),n}getBoundingBox(t){return this.isEmpty()?(t.makeEmpty(),t):(t.set(this.center,this.center),t.expandByScalar(this.radius),t)}applyMatrix4(t){return this.center.applyMatrix4(t),this.radius=this.radius*t.getMaxScaleOnAxis(),this}translate(t){return this.center.add(t),this}expandByPoint(t){if(this.isEmpty())return this.center.copy(t),this.radius=0,this;Sc.subVectors(t,this.center);let n=Sc.lengthSq();if(n>this.radius*this.radius){let i=Math.sqrt(n),s=(i-this.radius)*.5;this.center.addScaledVector(Sc,s/i),this.radius+=s}return this}union(t){return t.isEmpty()?this:this.isEmpty()?(this.copy(t),this):(this.center.equals(t.center)===!0?this.radius=Math.max(this.radius,t.radius):(_0.subVectors(t.center,this.center).setLength(t.radius),this.expandByPoint(Sc.copy(t.center).add(_0)),this.expandByPoint(Sc.copy(t.center).sub(_0))),this)}equals(t){return t.center.equals(this.center)&&t.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(t){return this.radius=t.radius,this.center.fromArray(t.center),this}},FC=0,Li=new Be,y0=new In,Yo=new V,mi=new Va,Mc=new Va,gn=new V,Ui=class e extends vs{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:FC++}),this.uuid=jc(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={},this._transformed=!1}getIndex(){return this.index}setIndex(t){return Array.isArray(t)?this.index=new(yC(t)?Dc:Nc)(t,1):this.index=t,this}setIndirect(t,n=0){return this.indirect=t,this.indirectOffset=n,this}getIndirect(){return this.indirect}getAttribute(t){return this.attributes[t]}setAttribute(t,n){return this.attributes[t]=n,this}deleteAttribute(t){return delete this.attributes[t],this}hasAttribute(t){return this.attributes[t]!==void 0}addGroup(t,n,i=0){this.groups.push({start:t,count:n,materialIndex:i})}clearGroups(){this.groups=[]}setDrawRange(t,n){this.drawRange.start=t,this.drawRange.count=n}applyMatrix4(t){let n=this.attributes.position;n!==void 0&&(n.applyMatrix4(t),n.needsUpdate=!0);let i=this.attributes.normal;if(i!==void 0){let a=new kt().getNormalMatrix(t);i.applyNormalMatrix(a),i.needsUpdate=!0}let s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(t),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this._transformed=!0,this}applyQuaternion(t){return Li.makeRotationFromQuaternion(t),this.applyMatrix4(Li),this}rotateX(t){return Li.makeRotationX(t),this.applyMatrix4(Li),this}rotateY(t){return Li.makeRotationY(t),this.applyMatrix4(Li),this}rotateZ(t){return Li.makeRotationZ(t),this.applyMatrix4(Li),this}translate(t,n,i){return Li.makeTranslation(t,n,i),this.applyMatrix4(Li),this}scale(t,n,i){return Li.makeScale(t,n,i),this.applyMatrix4(Li),this}lookAt(t){return y0.lookAt(t),y0.updateMatrix(),this.applyMatrix4(y0.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(Yo).negate(),this.translate(Yo.x,Yo.y,Yo.z),this}setFromPoints(t){let n=this.getAttribute("position");if(n===void 0){let i=[];for(let s=0,a=t.length;s<a;s++){let r=t[s];i.push(r.x,r.y,r.z||0)}this.setAttribute("position",new ke(i,3))}else{let i=Math.min(t.length,n.count);for(let s=0;s<i;s++){let a=t[s];n.setXYZ(s,a.x,a.y,a.z||0)}t.length>n.count&&Ft("BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),n.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new Va);let t=this.attributes.position,n=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){Gt("BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new V(-1/0,-1/0,-1/0),new V(1/0,1/0,1/0));return}if(t!==void 0){if(this.boundingBox.setFromBufferAttribute(t),n)for(let i=0,s=n.length;i<s;i++){let a=n[i];mi.setFromBufferAttribute(a),this.morphTargetsRelative?(gn.addVectors(this.boundingBox.min,mi.min),this.boundingBox.expandByPoint(gn),gn.addVectors(this.boundingBox.max,mi.max),this.boundingBox.expandByPoint(gn)):(this.boundingBox.expandByPoint(mi.min),this.boundingBox.expandByPoint(mi.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&Gt('BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new sl);let t=this.attributes.position,n=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){Gt("BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new V,1/0);return}if(t){let i=this.boundingSphere.center;if(mi.setFromBufferAttribute(t),n)for(let a=0,r=n.length;a<r;a++){let o=n[a];Mc.setFromBufferAttribute(o),this.morphTargetsRelative?(gn.addVectors(mi.min,Mc.min),mi.expandByPoint(gn),gn.addVectors(mi.max,Mc.max),mi.expandByPoint(gn)):(mi.expandByPoint(Mc.min),mi.expandByPoint(Mc.max))}mi.getCenter(i);let s=0;for(let a=0,r=t.count;a<r;a++)gn.fromBufferAttribute(t,a),s=Math.max(s,i.distanceToSquared(gn));if(n)for(let a=0,r=n.length;a<r;a++){let o=n[a],l=this.morphTargetsRelative;for(let c=0,f=o.count;c<f;c++)gn.fromBufferAttribute(o,c),l&&(Yo.fromBufferAttribute(t,c),gn.add(Yo)),s=Math.max(s,i.distanceToSquared(gn))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&Gt('BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let t=this.index,n=this.attributes;if(t===null||n.position===void 0||n.normal===void 0||n.uv===void 0){Gt("BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let i=n.position,s=n.normal,a=n.uv,r=this.getAttribute("tangent");(r===void 0||r.count!==i.count)&&(r=new gs(new Float32Array(4*i.count),4),this.setAttribute("tangent",r));let o=[],l=[],c=new Uint8Array(i.count);for(let D=0;D<i.count;D++)o[D]=new V,l[D]=new V;let f=new V,p=new V,d=new V,h=new te,x=new te,b=new te,g=new V,u=new V;function m(D,C,L){c[D]=c[C]=c[L]=1,f.fromBufferAttribute(i,D),p.fromBufferAttribute(i,C),d.fromBufferAttribute(i,L),h.fromBufferAttribute(a,D),x.fromBufferAttribute(a,C),b.fromBufferAttribute(a,L),p.sub(f),d.sub(f),x.sub(h),b.sub(h);let F=1/(x.x*b.y-b.x*x.y);isFinite(F)&&(g.copy(p).multiplyScalar(b.y).addScaledVector(d,-x.y).multiplyScalar(F),u.copy(d).multiplyScalar(x.x).addScaledVector(p,-b.x).multiplyScalar(F),o[D].add(g),o[C].add(g),o[L].add(g),l[D].add(u),l[C].add(u),l[L].add(u))}let _=this.groups;_.length===0&&(_=[{start:0,count:t.count}]);for(let D=0,C=_.length;D<C;++D){let L=_[D],F=L.start,P=L.count;for(let N=F,z=F+P;N<z;N+=3)m(t.getX(N+0),t.getX(N+1),t.getX(N+2))}let y=new V,T=new V,A=new V,v=new V;function S(D){A.fromBufferAttribute(s,D),v.copy(A);let C=o[D];y.copy(C),y.sub(A.multiplyScalar(A.dot(C))).normalize(),T.crossVectors(v,C);let F=T.dot(l[D])<0?-1:1;r.setXYZW(D,y.x,y.y,y.z,F)}for(let D=0,C=i.count;D<C;++D)c[D]&&S(D);this._transformed=!0}computeVertexNormals(){let t=this.index,n=this.getAttribute("position");if(n!==void 0){let i=this.getAttribute("normal");if(i===void 0||i.count!==n.count)i=new gs(new Float32Array(n.count*3),3),this.setAttribute("normal",i);else for(let d=0,h=i.count;d<h;d++)i.setXYZ(d,0,0,0);let s=new V,a=new V,r=new V,o=new V,l=new V,c=new V,f=new V,p=new V;if(t)for(let d=0,h=t.count;d<h;d+=3){let x=t.getX(d+0),b=t.getX(d+1),g=t.getX(d+2);s.fromBufferAttribute(n,x),a.fromBufferAttribute(n,b),r.fromBufferAttribute(n,g),f.subVectors(r,a),p.subVectors(s,a),f.cross(p),o.fromBufferAttribute(i,x),l.fromBufferAttribute(i,b),c.fromBufferAttribute(i,g),o.add(f),l.add(f),c.add(f),i.setXYZ(x,o.x,o.y,o.z),i.setXYZ(b,l.x,l.y,l.z),i.setXYZ(g,c.x,c.y,c.z)}else for(let d=0,h=n.count;d<h;d+=3)s.fromBufferAttribute(n,d+0),a.fromBufferAttribute(n,d+1),r.fromBufferAttribute(n,d+2),f.subVectors(r,a),p.subVectors(s,a),f.cross(p),i.setXYZ(d+0,f.x,f.y,f.z),i.setXYZ(d+1,f.x,f.y,f.z),i.setXYZ(d+2,f.x,f.y,f.z);this.normalizeNormals(),i.needsUpdate=!0}}normalizeNormals(){let t=this.attributes.normal;for(let n=0,i=t.count;n<i;n++)gn.fromBufferAttribute(t,n),gn.normalize(),t.setXYZ(n,gn.x,gn.y,gn.z)}toNonIndexed(){function t(o,l){let c=o.array,f=o.itemSize,p=o.normalized,d=new c.constructor(l.length*f),h=0,x=0;for(let b=0,g=l.length;b<g;b++){o.isInterleavedBufferAttribute?h=l[b]*o.data.stride+o.offset:h=l[b]*f;for(let u=0;u<f;u++)d[x++]=c[h++]}return new gs(d,f,p)}if(this.index===null)return Ft("BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let n=new e,i=this.index.array,s=this.attributes;for(let o in s){let l=s[o],c=t(l,i);n.setAttribute(o,c)}let a=this.morphAttributes;for(let o in a){let l=[],c=a[o];for(let f=0,p=c.length;f<p;f++){let d=c[f],h=t(d,i);l.push(h)}n.morphAttributes[o]=l}n.morphTargetsRelative=this.morphTargetsRelative;let r=this.groups;for(let o=0,l=r.length;o<l;o++){let c=r[o];n.addGroup(c.start,c.count,c.materialIndex)}return n}toJSON(){let t={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(t.uuid=this.uuid,t.type=this.parameters!==void 0&&this._transformed===!0?"BufferGeometry":this.type,t.name=this.name,Object.keys(this.userData).length>0&&(t.userData=this.userData),this.parameters!==void 0&&this._transformed!==!0){let l=this.parameters;for(let c in l)l[c]!==void 0&&(t[c]=l[c]);return t}t.data={attributes:{}};let n=this.index;n!==null&&(t.data.index={type:n.array.constructor.name,array:Array.prototype.slice.call(n.array)});let i=this.attributes;for(let l in i){let c=i[l];t.data.attributes[l]=c.toJSON(t.data)}let s={},a=!1;for(let l in this.morphAttributes){let c=this.morphAttributes[l],f=[];for(let p=0,d=c.length;p<d;p++){let h=c[p];f.push(h.toJSON(t.data))}f.length>0&&(s[l]=f,a=!0)}a&&(t.data.morphAttributes=s,t.data.morphTargetsRelative=this.morphTargetsRelative);let r=this.groups;r.length>0&&(t.data.groups=JSON.parse(JSON.stringify(r)));let o=this.boundingSphere;return o!==null&&(t.data.boundingSphere=o.toJSON()),t}clone(){return new this.constructor().copy(this)}copy(t){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let n={};this.name=t.name;let i=t.index;i!==null&&this.setIndex(i.clone());let s=t.attributes;for(let c in s){let f=s[c];this.setAttribute(c,f.clone(n))}let a=t.morphAttributes;for(let c in a){let f=[],p=a[c];for(let d=0,h=p.length;d<h;d++)f.push(p[d].clone(n));this.morphAttributes[c]=f}this.morphTargetsRelative=t.morphTargetsRelative;let r=t.groups;for(let c=0,f=r.length;c<f;c++){let p=r[c];this.addGroup(p.start,p.count,p.materialIndex)}let o=t.boundingBox;o!==null&&(this.boundingBox=o.clone());let l=t.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=t.drawRange.start,this.drawRange.count=t.drawRange.count,this.userData=t.userData,this._transformed=t._transformed,this}dispose(){this.dispatchEvent({type:"dispose"})}},b0=new V,BC=new V,zC=new kt,Yi=class{constructor(t=new V(1,0,0),n=0){this.isPlane=!0,this.normal=t,this.constant=n}set(t,n){return this.normal.copy(t),this.constant=n,this}setComponents(t,n,i,s){return this.normal.set(t,n,i),this.constant=s,this}setFromNormalAndCoplanarPoint(t,n){return this.normal.copy(t),this.constant=-n.dot(this.normal),this}setFromCoplanarPoints(t,n,i){let s=b0.subVectors(i,n).cross(BC.subVectors(t,n)).normalize();return this.setFromNormalAndCoplanarPoint(s,t),this}copy(t){return this.normal.copy(t.normal),this.constant=t.constant,this}normalize(){let t=1/this.normal.length();return this.normal.multiplyScalar(t),this.constant*=t,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(t){return this.normal.dot(t)+this.constant}distanceToSphere(t){return this.distanceToPoint(t.center)-t.radius}projectPoint(t,n){return n.copy(t).addScaledVector(this.normal,-this.distanceToPoint(t))}intersectLine(t,n,i=!0){let s=t.delta(b0),a=this.normal.dot(s);if(a===0)return this.distanceToPoint(t.start)===0?n.copy(t.start):null;let r=-(t.start.dot(this.normal)+this.constant)/a;return i===!0&&(r<0||r>1)?null:n.copy(t.start).addScaledVector(s,r)}intersectsLine(t){let n=this.distanceToPoint(t.start),i=this.distanceToPoint(t.end);return n<0&&i>0||i<0&&n>0}intersectsBox(t){return t.intersectsPlane(this)}intersectsSphere(t){return t.intersectsPlane(this)}coplanarPoint(t){return t.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(t,n){let i=n||zC.getNormalMatrix(t),s=this.coplanarPoint(b0).applyMatrix4(t),a=this.normal.applyMatrix3(i).normalize();return this.constant=-s.dot(a),this}translate(t){return this.constant-=t.dot(this.normal),this}equals(t){return t.normal.equals(this.normal)&&t.constant===this.constant}clone(){return new this.constructor().copy(this)}toJSON(){return{normal:this.normal.toArray(),constant:this.constant}}fromJSON(t){return this.normal.fromArray(t.normal),this.constant=t.constant,this}},HC=0,Xa=class extends vs{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:HC++}),this.uuid=jc(),this.name="",this.type="Material",this.blending=dl,this.side=Ka,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=F0,this.blendDst=B0,this.blendEquation=Ur,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new Zt(0,0,0),this.blendAlpha=0,this.depthFunc=jo,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=xM,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=xf,this.stencilZFail=xf,this.stencilZPass=xf,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(t){this._alphaTest>0!=t>0&&this.version++,this._alphaTest=t}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(t){if(t!==void 0)for(let n in t){let i=t[n];if(i===void 0){Ft(`Material: parameter '${n}' has value of undefined.`);continue}let s=this[n];if(s===void 0){Ft(`Material: '${n}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(i):s&&s.isVector2&&i&&i.isVector2||s&&s.isEuler&&i&&i.isEuler||s&&s.isVector3&&i&&i.isVector3?s.copy(i):this[n]=i}}toJSON(t){let n=t===void 0||typeof t=="string";n&&(t={textures:{},images:{}});let i={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};i.uuid=this.uuid,i.type=this.type,i.blending=this.blending,i.side=this.side,i.shadowSide=this.shadowSide,i.vertexColors=this.vertexColors,i.opacity=this.opacity,i.transparent=this.transparent,i.blendSrc=this.blendSrc,i.blendDst=this.blendDst,i.blendEquation=this.blendEquation,i.blendSrcAlpha=this.blendSrcAlpha,i.blendDstAlpha=this.blendDstAlpha,i.blendEquationAlpha=this.blendEquationAlpha,i.blendColor=this.blendColor.getHex(),i.blendAlpha=this.blendAlpha,i.depthFunc=this.depthFunc,i.depthTest=this.depthTest,i.depthWrite=this.depthWrite,i.colorWrite=this.colorWrite,i.clipIntersection=this.clipIntersection,i.clipShadows=this.clipShadows,i.stencilWriteMask=this.stencilWriteMask,i.stencilFunc=this.stencilFunc,i.stencilRef=this.stencilRef,i.stencilFuncMask=this.stencilFuncMask,i.stencilFail=this.stencilFail,i.stencilZFail=this.stencilZFail,i.stencilZPass=this.stencilZPass,i.stencilWrite=this.stencilWrite,i.polygonOffset=this.polygonOffset,i.polygonOffsetFactor=this.polygonOffsetFactor,i.polygonOffsetUnits=this.polygonOffsetUnits,i.dithering=this.dithering,i.alphaTest=this.alphaTest,i.alphaHash=this.alphaHash,i.alphaToCoverage=this.alphaToCoverage,i.premultipliedAlpha=this.premultipliedAlpha,i.forceSinglePass=this.forceSinglePass,i.allowOverride=this.allowOverride,i.visible=this.visible,i.toneMapped=this.toneMapped,i.name=this.name,this.color&&this.color.isColor&&(i.color=this.color.getHex()),this.roughness!==void 0&&(i.roughness=this.roughness),this.metalness!==void 0&&(i.metalness=this.metalness),this.sheen!==void 0&&(i.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(i.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(i.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(i.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&(i.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(i.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(i.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(i.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(i.shininess=this.shininess),this.clearcoat!==void 0&&(i.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(i.clearcoatRoughness=this.clearcoatRoughness),this.diffuseRoughness!==void 0&&(i.diffuseRoughness=this.diffuseRoughness),this.diffuseRoughnessMap&&this.diffuseRoughnessMap.isTexture&&(i.diffuseRoughnessMap=this.diffuseRoughnessMap.toJSON(t).uuid),this.clearcoatMap&&this.clearcoatMap.isTexture&&(i.clearcoatMap=this.clearcoatMap.toJSON(t).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(i.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(t).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(i.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(t).uuid,i.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(i.sheenColorMap=this.sheenColorMap.toJSON(t).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(i.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(t).uuid),this.dispersion!==void 0&&(i.dispersion=this.dispersion),this.retroreflectivity!==void 0&&(i.retroreflectivity=this.retroreflectivity),this.iridescence!==void 0&&(i.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(i.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessMinimum!==void 0&&(i.iridescenceThicknessMinimum=this.iridescenceThicknessMinimum),this.iridescenceThicknessMaximum!==void 0&&(i.iridescenceThicknessMaximum=this.iridescenceThicknessMaximum),this.iridescenceMap&&this.iridescenceMap.isTexture&&(i.iridescenceMap=this.iridescenceMap.toJSON(t).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(i.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(t).uuid),this.anisotropy!==void 0&&(i.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(i.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(i.anisotropyMap=this.anisotropyMap.toJSON(t).uuid),this.map&&this.map.isTexture&&(i.map=this.map.toJSON(t).uuid),this.matcap&&this.matcap.isTexture&&(i.matcap=this.matcap.toJSON(t).uuid),this.alphaMap&&this.alphaMap.isTexture&&(i.alphaMap=this.alphaMap.toJSON(t).uuid),this.lightMap&&this.lightMap.isTexture&&(i.lightMap=this.lightMap.toJSON(t).uuid,i.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(i.aoMap=this.aoMap.toJSON(t).uuid,i.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(i.bumpMap=this.bumpMap.toJSON(t).uuid,i.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(i.normalMap=this.normalMap.toJSON(t).uuid,i.normalMapType=this.normalMapType,i.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(i.displacementMap=this.displacementMap.toJSON(t).uuid,i.displacementScale=this.displacementScale,i.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(i.roughnessMap=this.roughnessMap.toJSON(t).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(i.metalnessMap=this.metalnessMap.toJSON(t).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(i.emissiveMap=this.emissiveMap.toJSON(t).uuid),this.specularMap&&this.specularMap.isTexture&&(i.specularMap=this.specularMap.toJSON(t).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(i.specularIntensityMap=this.specularIntensityMap.toJSON(t).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(i.specularColorMap=this.specularColorMap.toJSON(t).uuid),this.envMap&&this.envMap.isTexture&&(i.envMap=this.envMap.toJSON(t).uuid,this.combine!==void 0&&(i.combine=this.combine)),this.envMapRotation!==void 0&&(i.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(i.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(i.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(i.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(i.gradientMap=this.gradientMap.toJSON(t).uuid),this.transmission!==void 0&&(i.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(i.transmissionMap=this.transmissionMap.toJSON(t).uuid),this.thickness!==void 0&&(i.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(i.thicknessMap=this.thicknessMap.toJSON(t).uuid),this.attenuationDistance!==void 0&&(i.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(i.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(i.size=this.size),this.sizeAttenuation!==void 0&&(i.sizeAttenuation=this.sizeAttenuation),Array.isArray(this.clippingPlanes)&&this.clippingPlanes.length>0&&(i.clippingPlanes=this.clippingPlanes.map(a=>a.toJSON())),this.rotation!==void 0&&(i.rotation=this.rotation),this.depthPacking!==void 0&&(i.depthPacking=this.depthPacking),this.linewidth!==void 0&&(i.linewidth=this.linewidth),this.linecap!==void 0&&(i.linecap=this.linecap),this.linejoin!==void 0&&(i.linejoin=this.linejoin),this.dashSize!==void 0&&(i.dashSize=this.dashSize),this.gapSize!==void 0&&(i.gapSize=this.gapSize),this.scale!==void 0&&(i.scale=this.scale),this.wireframe!==void 0&&(i.wireframe=this.wireframe),this.wireframeLinewidth!==void 0&&(i.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!==void 0&&(i.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!==void 0&&(i.wireframeLinejoin=this.wireframeLinejoin),this.flatShading!==void 0&&(i.flatShading=this.flatShading),this.fog!==void 0&&(i.fog=this.fog),Object.keys(this.userData).length>0&&(i.userData=this.userData);function s(a){let r=[];for(let o in a){let l=a[o];delete l.metadata,r.push(l)}return r}if(n){let a=s(t.textures),r=s(t.images);a.length>0&&(i.textures=a),r.length>0&&(i.images=r)}return i}fromJSON(t,n){if(t.uuid!==void 0&&(this.uuid=t.uuid),t.name!==void 0&&(this.name=t.name),t.color!==void 0&&this.color!==void 0&&this.color.setHex(t.color),t.roughness!==void 0&&(this.roughness=t.roughness),t.metalness!==void 0&&(this.metalness=t.metalness),t.sheen!==void 0&&(this.sheen=t.sheen),t.sheenColor!==void 0&&(this.sheenColor=new Zt().setHex(t.sheenColor)),t.sheenRoughness!==void 0&&(this.sheenRoughness=t.sheenRoughness),t.emissive!==void 0&&this.emissive!==void 0&&this.emissive.setHex(t.emissive),t.specular!==void 0&&this.specular!==void 0&&this.specular.setHex(t.specular),t.specularIntensity!==void 0&&(this.specularIntensity=t.specularIntensity),t.specularColor!==void 0&&this.specularColor!==void 0&&this.specularColor.setHex(t.specularColor),t.shininess!==void 0&&(this.shininess=t.shininess),t.clearcoat!==void 0&&(this.clearcoat=t.clearcoat),t.clearcoatRoughness!==void 0&&(this.clearcoatRoughness=t.clearcoatRoughness),t.diffuseRoughness!==void 0&&(this.diffuseRoughness=t.diffuseRoughness),t.dispersion!==void 0&&(this.dispersion=t.dispersion),t.retroreflectivity!==void 0&&(this.retroreflectivity=t.retroreflectivity),t.iridescence!==void 0&&(this.iridescence=t.iridescence),t.iridescenceIOR!==void 0&&(this.iridescenceIOR=t.iridescenceIOR),t.iridescenceThicknessMinimum!==void 0&&(this.iridescenceThicknessMinimum=t.iridescenceThicknessMinimum),t.iridescenceThicknessMaximum!==void 0&&(this.iridescenceThicknessMaximum=t.iridescenceThicknessMaximum),t.iridescenceThicknessRange!==void 0&&(this.iridescenceThicknessMinimum=t.iridescenceThicknessRange[0],this.iridescenceThicknessMaximum=t.iridescenceThicknessRange[1]),t.transmission!==void 0&&(this.transmission=t.transmission),t.thickness!==void 0&&(this.thickness=t.thickness),t.attenuationDistance!==void 0&&(this.attenuationDistance=t.attenuationDistance),t.attenuationColor!==void 0&&this.attenuationColor!==void 0&&this.attenuationColor.setHex(t.attenuationColor),t.anisotropy!==void 0&&(this.anisotropy=t.anisotropy),t.anisotropyRotation!==void 0&&(this.anisotropyRotation=t.anisotropyRotation),t.fog!==void 0&&(this.fog=t.fog),t.flatShading!==void 0&&(this.flatShading=t.flatShading),t.blending!==void 0&&(this.blending=t.blending),t.combine!==void 0&&(this.combine=t.combine),t.side!==void 0&&(this.side=t.side),t.shadowSide!==void 0&&(this.shadowSide=t.shadowSide),t.opacity!==void 0&&(this.opacity=t.opacity),t.transparent!==void 0&&(this.transparent=t.transparent),t.alphaTest!==void 0&&(this.alphaTest=t.alphaTest),t.alphaHash!==void 0&&(this.alphaHash=t.alphaHash),t.depthFunc!==void 0&&(this.depthFunc=t.depthFunc),t.depthTest!==void 0&&(this.depthTest=t.depthTest),t.depthWrite!==void 0&&(this.depthWrite=t.depthWrite),t.colorWrite!==void 0&&(this.colorWrite=t.colorWrite),t.clippingPlanes!==void 0&&(this.clippingPlanes=t.clippingPlanes.map(i=>new Yi().fromJSON(i))),t.clipIntersection!==void 0&&(this.clipIntersection=t.clipIntersection),t.clipShadows!==void 0&&(this.clipShadows=t.clipShadows),t.depthPacking!==void 0&&(this.depthPacking=t.depthPacking),t.blendSrc!==void 0&&(this.blendSrc=t.blendSrc),t.blendDst!==void 0&&(this.blendDst=t.blendDst),t.blendEquation!==void 0&&(this.blendEquation=t.blendEquation),t.blendSrcAlpha!==void 0&&(this.blendSrcAlpha=t.blendSrcAlpha),t.blendDstAlpha!==void 0&&(this.blendDstAlpha=t.blendDstAlpha),t.blendEquationAlpha!==void 0&&(this.blendEquationAlpha=t.blendEquationAlpha),t.blendColor!==void 0&&this.blendColor!==void 0&&this.blendColor.setHex(t.blendColor),t.blendAlpha!==void 0&&(this.blendAlpha=t.blendAlpha),t.stencilWriteMask!==void 0&&(this.stencilWriteMask=t.stencilWriteMask),t.stencilFunc!==void 0&&(this.stencilFunc=t.stencilFunc),t.stencilRef!==void 0&&(this.stencilRef=t.stencilRef),t.stencilFuncMask!==void 0&&(this.stencilFuncMask=t.stencilFuncMask),t.stencilFail!==void 0&&(this.stencilFail=t.stencilFail),t.stencilZFail!==void 0&&(this.stencilZFail=t.stencilZFail),t.stencilZPass!==void 0&&(this.stencilZPass=t.stencilZPass),t.stencilWrite!==void 0&&(this.stencilWrite=t.stencilWrite),t.wireframe!==void 0&&(this.wireframe=t.wireframe),t.wireframeLinewidth!==void 0&&(this.wireframeLinewidth=t.wireframeLinewidth),t.wireframeLinecap!==void 0&&(this.wireframeLinecap=t.wireframeLinecap),t.wireframeLinejoin!==void 0&&(this.wireframeLinejoin=t.wireframeLinejoin),t.rotation!==void 0&&(this.rotation=t.rotation),t.linewidth!==void 0&&(this.linewidth=t.linewidth),t.linecap!==void 0&&(this.linecap=t.linecap),t.linejoin!==void 0&&(this.linejoin=t.linejoin),t.dashSize!==void 0&&(this.dashSize=t.dashSize),t.gapSize!==void 0&&(this.gapSize=t.gapSize),t.scale!==void 0&&(this.scale=t.scale),t.polygonOffset!==void 0&&(this.polygonOffset=t.polygonOffset),t.polygonOffsetFactor!==void 0&&(this.polygonOffsetFactor=t.polygonOffsetFactor),t.polygonOffsetUnits!==void 0&&(this.polygonOffsetUnits=t.polygonOffsetUnits),t.dithering!==void 0&&(this.dithering=t.dithering),t.alphaToCoverage!==void 0&&(this.alphaToCoverage=t.alphaToCoverage),t.premultipliedAlpha!==void 0&&(this.premultipliedAlpha=t.premultipliedAlpha),t.forceSinglePass!==void 0&&(this.forceSinglePass=t.forceSinglePass),t.allowOverride!==void 0&&(this.allowOverride=t.allowOverride),t.visible!==void 0&&(this.visible=t.visible),t.toneMapped!==void 0&&(this.toneMapped=t.toneMapped),t.userData!==void 0&&(this.userData=t.userData),t.vertexColors!==void 0&&(typeof t.vertexColors=="number"?this.vertexColors=t.vertexColors>0:this.vertexColors=t.vertexColors),t.size!==void 0&&(this.size=t.size),t.sizeAttenuation!==void 0&&(this.sizeAttenuation=t.sizeAttenuation),t.map!==void 0&&(this.map=n[t.map]||null),t.matcap!==void 0&&(this.matcap=n[t.matcap]||null),t.alphaMap!==void 0&&(this.alphaMap=n[t.alphaMap]||null),t.bumpMap!==void 0&&(this.bumpMap=n[t.bumpMap]||null),t.bumpScale!==void 0&&(this.bumpScale=t.bumpScale),t.normalMap!==void 0&&(this.normalMap=n[t.normalMap]||null),t.normalMapType!==void 0&&(this.normalMapType=t.normalMapType),t.normalScale!==void 0){let i=t.normalScale;Array.isArray(i)===!1&&(i=[i,i]),this.normalScale=new te().fromArray(i)}return t.displacementMap!==void 0&&(this.displacementMap=n[t.displacementMap]||null),t.displacementScale!==void 0&&(this.displacementScale=t.displacementScale),t.displacementBias!==void 0&&(this.displacementBias=t.displacementBias),t.roughnessMap!==void 0&&(this.roughnessMap=n[t.roughnessMap]||null),t.metalnessMap!==void 0&&(this.metalnessMap=n[t.metalnessMap]||null),t.emissiveMap!==void 0&&(this.emissiveMap=n[t.emissiveMap]||null),t.emissiveIntensity!==void 0&&(this.emissiveIntensity=t.emissiveIntensity),t.specularMap!==void 0&&(this.specularMap=n[t.specularMap]||null),t.specularIntensityMap!==void 0&&(this.specularIntensityMap=n[t.specularIntensityMap]||null),t.specularColorMap!==void 0&&(this.specularColorMap=n[t.specularColorMap]||null),t.envMap!==void 0&&(this.envMap=n[t.envMap]||null),t.envMapRotation!==void 0&&this.envMapRotation.fromArray(t.envMapRotation),t.envMapIntensity!==void 0&&(this.envMapIntensity=t.envMapIntensity),t.reflectivity!==void 0&&(this.reflectivity=t.reflectivity),t.refractionRatio!==void 0&&(this.refractionRatio=t.refractionRatio),t.lightMap!==void 0&&(this.lightMap=n[t.lightMap]||null),t.lightMapIntensity!==void 0&&(this.lightMapIntensity=t.lightMapIntensity),t.aoMap!==void 0&&(this.aoMap=n[t.aoMap]||null),t.aoMapIntensity!==void 0&&(this.aoMapIntensity=t.aoMapIntensity),t.gradientMap!==void 0&&(this.gradientMap=n[t.gradientMap]||null),t.clearcoatMap!==void 0&&(this.clearcoatMap=n[t.clearcoatMap]||null),t.clearcoatRoughnessMap!==void 0&&(this.clearcoatRoughnessMap=n[t.clearcoatRoughnessMap]||null),t.clearcoatNormalMap!==void 0&&(this.clearcoatNormalMap=n[t.clearcoatNormalMap]||null),t.clearcoatNormalScale!==void 0&&(this.clearcoatNormalScale=new te().fromArray(t.clearcoatNormalScale)),t.diffuseRoughnessMap!==void 0&&(this.diffuseRoughnessMap=n[t.diffuseRoughnessMap]||null),t.iridescenceMap!==void 0&&(this.iridescenceMap=n[t.iridescenceMap]||null),t.iridescenceThicknessMap!==void 0&&(this.iridescenceThicknessMap=n[t.iridescenceThicknessMap]||null),t.transmissionMap!==void 0&&(this.transmissionMap=n[t.transmissionMap]||null),t.thicknessMap!==void 0&&(this.thicknessMap=n[t.thicknessMap]||null),t.anisotropyMap!==void 0&&(this.anisotropyMap=n[t.anisotropyMap]||null),t.sheenColorMap!==void 0&&(this.sheenColorMap=n[t.sheenColorMap]||null),t.sheenRoughnessMap!==void 0&&(this.sheenRoughnessMap=n[t.sheenRoughnessMap]||null),this}clone(){return new this.constructor().copy(this)}copy(t){this.name=t.name,this.blending=t.blending,this.side=t.side,this.vertexColors=t.vertexColors,this.opacity=t.opacity,this.transparent=t.transparent,this.blendSrc=t.blendSrc,this.blendDst=t.blendDst,this.blendEquation=t.blendEquation,this.blendSrcAlpha=t.blendSrcAlpha,this.blendDstAlpha=t.blendDstAlpha,this.blendEquationAlpha=t.blendEquationAlpha,this.blendColor.copy(t.blendColor),this.blendAlpha=t.blendAlpha,this.depthFunc=t.depthFunc,this.depthTest=t.depthTest,this.depthWrite=t.depthWrite,this.stencilWriteMask=t.stencilWriteMask,this.stencilFunc=t.stencilFunc,this.stencilRef=t.stencilRef,this.stencilFuncMask=t.stencilFuncMask,this.stencilFail=t.stencilFail,this.stencilZFail=t.stencilZFail,this.stencilZPass=t.stencilZPass,this.stencilWrite=t.stencilWrite;let n=t.clippingPlanes,i=null;if(n!==null){let s=n.length;i=new Array(s);for(let a=0;a!==s;++a)i[a]=n[a].clone()}return this.clippingPlanes=i,this.clipIntersection=t.clipIntersection,this.clipShadows=t.clipShadows,this.shadowSide=t.shadowSide,this.colorWrite=t.colorWrite,this.precision=t.precision,this.polygonOffset=t.polygonOffset,this.polygonOffsetFactor=t.polygonOffsetFactor,this.polygonOffsetUnits=t.polygonOffsetUnits,this.dithering=t.dithering,this.alphaTest=t.alphaTest,this.alphaHash=t.alphaHash,this.alphaToCoverage=t.alphaToCoverage,this.premultipliedAlpha=t.premultipliedAlpha,this.forceSinglePass=t.forceSinglePass,this.allowOverride=t.allowOverride,this.visible=t.visible,this.toneMapped=t.toneMapped,this.userData=JSON.parse(JSON.stringify(t.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(t){t===!0&&this.version++}},Ys=new V,S0=new V,sf=new V,af=new V,Lc=class{constructor(t=new V,n=new V(0,0,-1)){this.origin=t,this.direction=n}set(t,n){return this.origin.copy(t),this.direction.copy(n),this}copy(t){return this.origin.copy(t.origin),this.direction.copy(t.direction),this}at(t,n){return n.copy(this.origin).addScaledVector(this.direction,t)}lookAt(t){return this.direction.copy(t).sub(this.origin).normalize(),this}recast(t){return this.origin.copy(this.at(t,Ys)),this}closestPointToPoint(t,n){n.subVectors(t,this.origin);let i=n.dot(this.direction);return i<0?n.copy(this.origin):n.copy(this.origin).addScaledVector(this.direction,i)}distanceToPoint(t){return Math.sqrt(this.distanceSqToPoint(t))}distanceSqToPoint(t){let n=Ys.subVectors(t,this.origin).dot(this.direction);return n<0?this.origin.distanceToSquared(t):(Ys.copy(this.origin).addScaledVector(this.direction,n),Ys.distanceToSquared(t))}distanceSqToSegment(t,n,i,s){S0.copy(t).add(n).multiplyScalar(.5),sf.copy(n).sub(t).normalize(),af.copy(this.origin).sub(S0);let a=t.distanceTo(n)*.5,r=-this.direction.dot(sf),o=af.dot(this.direction),l=-af.dot(sf),c=af.lengthSq(),f=Math.abs(1-r*r),p,d,h,x;if(f>0)if(p=r*l-o,d=r*o-l,x=a*f,p>=0)if(d>=-x)if(d<=x){let b=1/f;p*=b,d*=b,h=p*(p+r*d+2*o)+d*(r*p+d+2*l)+c}else d=a,p=Math.max(0,-(r*d+o)),h=-p*p+d*(d+2*l)+c;else d=-a,p=Math.max(0,-(r*d+o)),h=-p*p+d*(d+2*l)+c;else d<=-x?(p=Math.max(0,-(-r*a+o)),d=p>0?-a:Math.min(Math.max(-a,-l),a),h=-p*p+d*(d+2*l)+c):d<=x?(p=0,d=Math.min(Math.max(-a,-l),a),h=d*(d+2*l)+c):(p=Math.max(0,-(r*a+o)),d=p>0?a:Math.min(Math.max(-a,-l),a),h=-p*p+d*(d+2*l)+c);else d=r>0?-a:a,p=Math.max(0,-(r*d+o)),h=-p*p+d*(d+2*l)+c;return i&&i.copy(this.origin).addScaledVector(this.direction,p),s&&s.copy(S0).addScaledVector(sf,d),h}intersectSphere(t,n){if(t.radius<0)return null;Ys.subVectors(t.center,this.origin);let i=Ys.dot(this.direction),s=Ys.dot(Ys)-i*i,a=t.radius*t.radius;if(s>a)return null;let r=Math.sqrt(a-s),o=i-r,l=i+r;return l<0?null:o<0?this.at(l,n):this.at(o,n)}intersectsSphere(t){return t.radius<0?!1:this.distanceSqToPoint(t.center)<=t.radius*t.radius}distanceToPlane(t){let n=t.normal.dot(this.direction);if(n===0)return t.distanceToPoint(this.origin)===0?0:null;let i=-(this.origin.dot(t.normal)+t.constant)/n;return i>=0?i:null}intersectPlane(t,n){let i=this.distanceToPlane(t);return i===null?null:this.at(i,n)}intersectsPlane(t){let n=t.distanceToPoint(this.origin);return n===0||t.normal.dot(this.direction)*n<0}intersectBox(t,n){let i,s,a,r,o,l,c=1/this.direction.x,f=1/this.direction.y,p=1/this.direction.z,d=this.origin;return c>=0?(i=(t.min.x-d.x)*c,s=(t.max.x-d.x)*c):(i=(t.max.x-d.x)*c,s=(t.min.x-d.x)*c),f>=0?(a=(t.min.y-d.y)*f,r=(t.max.y-d.y)*f):(a=(t.max.y-d.y)*f,r=(t.min.y-d.y)*f),i>r||a>s||((a>i||isNaN(i))&&(i=a),(r<s||isNaN(s))&&(s=r),p>=0?(o=(t.min.z-d.z)*p,l=(t.max.z-d.z)*p):(o=(t.max.z-d.z)*p,l=(t.min.z-d.z)*p),i>l||o>s)||((o>i||i!==i)&&(i=o),(l<s||s!==s)&&(s=l),s<0)?null:this.at(i>=0?i:s,n)}intersectsBox(t){return this.intersectBox(t,Ys)!==null}intersectTriangle(t,n,i,s,a){let r=this.origin,o=this.direction,l=o.x,c=o.y,f=o.z,p=t.x-r.x,d=t.y-r.y,h=t.z-r.z,x=n.x-r.x,b=n.y-r.y,g=n.z-r.z,u=i.x-r.x,m=i.y-r.y,_=i.z-r.z,y=Math.abs(l),T=Math.abs(c),A=Math.abs(f),v,S,D,C,L,F,P,N,z,W,X,it;if(y>=T&&y>=A?(D=l,F=p,z=x,it=u,l>=0?(v=c,S=f,C=d,L=h,P=b,N=g,W=m,X=_):(v=f,S=c,C=h,L=d,P=g,N=b,W=_,X=m)):T>=A?(D=c,F=d,z=b,it=m,c>=0?(v=f,S=l,C=h,L=p,P=g,N=x,W=_,X=u):(v=l,S=f,C=p,L=h,P=x,N=g,W=u,X=_)):(D=f,F=h,z=g,it=_,f>=0?(v=l,S=c,C=p,L=d,P=x,N=b,W=u,X=m):(v=c,S=l,C=d,L=p,P=b,N=x,W=m,X=u)),D===0)return null;let Y=v/D,et=S/D,st=1/D,St=C-Y*F,Pt=L-et*F,Q=P-Y*z,ht=N-et*z,_t=W-Y*it,Nt=X-et*it,pt=_t*ht-Nt*Q,Bt=St*Nt-Pt*_t,Re=Q*Pt-ht*St;if(s){if(pt<0||Bt<0||Re<0)return null}else if((pt<0||Bt<0||Re<0)&&(pt>0||Bt>0||Re>0))return null;let Ut=pt+Bt+Re;if(Ut===0)return null;let Wt=st*(pt*F+Bt*z+Re*it);return(Ut>0?Wt<0:Wt>0)?null:this.at(Wt/Ut,a)}applyMatrix4(t){return this.origin.applyMatrix4(t),this.direction.transformDirection(t),this}equals(t){return t.origin.equals(this.origin)&&t.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},al=class extends Xa{constructor(t){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new Zt(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Js,this.combine=z0,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.fog=t.fog,this}},U1=new Be,Cr=new Lc,rf=new sl,I1=new V,of=new V,lf=new V,cf=new V,M0=new V,uf=new V,P1=new V,df=new V,Rt=class extends In{constructor(t=new Ui,n=new al){super(),this.isMesh=!0,this.type="Mesh",this.geometry=t,this.material=n,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(t,n){return super.copy(t,n),t.morphTargetInfluences!==void 0?this.morphTargetInfluences=t.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,t.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}updateMorphTargets(){let n=this.geometry.morphAttributes,i=Object.keys(n);if(i.length>0){let s=n[i[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let a=0,r=s.length;a<r;a++){let o=s[a].name||String(a);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=a}}}}getVertexPosition(t,n){let i=this.geometry,s=i.attributes.position,a=i.morphAttributes.position,r=i.morphTargetsRelative;n.fromBufferAttribute(s,t);let o=this.morphTargetInfluences;if(a&&o){uf.set(0,0,0);for(let l=0,c=a.length;l<c;l++){let f=o[l],p=a[l];f!==0&&(M0.fromBufferAttribute(p,t),r?uf.addScaledVector(M0,f):uf.addScaledVector(M0.sub(n),f))}n.add(uf)}return n}intersectsFrustum(t){return t.intersectsObject(this)}raycast(t,n){let i=this.geometry,s=this.material,a=this.matrixWorld;s!==void 0&&(i.boundingSphere===null&&i.computeBoundingSphere(),rf.copy(i.boundingSphere),rf.applyMatrix4(a),Cr.copy(t.ray).recast(t.near),!(rf.containsPoint(Cr.origin)===!1&&(Cr.intersectSphere(rf,I1)===null||Cr.origin.distanceToSquared(I1)>(t.far-t.near)**2))&&(U1.copy(a).invert(),Cr.copy(t.ray).applyMatrix4(U1),!(i.boundingBox!==null&&Cr.intersectsBox(i.boundingBox)===!1)&&this._computeIntersections(t,n,Cr)))}_computeIntersections(t,n,i){let s,a=this.geometry,r=this.material,o=a.index,l=a.attributes.position,c=a.attributes.uv,f=a.attributes.uv1,p=a.attributes.normal,d=a.groups,h=a.drawRange;if(o!==null)if(Array.isArray(r))for(let x=0,b=d.length;x<b;x++){let g=d[x],u=r[g.materialIndex],m=Math.max(g.start,h.start),_=Math.min(o.count,Math.min(g.start+g.count,h.start+h.count));for(let y=m,T=_;y<T;y+=3){let A=o.getX(y),v=o.getX(y+1),S=o.getX(y+2);s=ff(this,u,t,i,c,f,p,A,v,S),s&&(s.faceIndex=Math.floor(y/3),s.face.materialIndex=g.materialIndex,n.push(s))}}else{let x=Math.max(0,h.start),b=Math.min(o.count,h.start+h.count);for(let g=x,u=b;g<u;g+=3){let m=o.getX(g),_=o.getX(g+1),y=o.getX(g+2);s=ff(this,r,t,i,c,f,p,m,_,y),s&&(s.faceIndex=Math.floor(g/3),n.push(s))}}else if(l!==void 0)if(Array.isArray(r))for(let x=0,b=d.length;x<b;x++){let g=d[x],u=r[g.materialIndex],m=Math.max(g.start,h.start),_=Math.min(l.count,Math.min(g.start+g.count,h.start+h.count));for(let y=m,T=_;y<T;y+=3){let A=y,v=y+1,S=y+2;s=ff(this,u,t,i,c,f,p,A,v,S),s&&(s.faceIndex=Math.floor(y/3),s.face.materialIndex=g.materialIndex,n.push(s))}}else{let x=Math.max(0,h.start),b=Math.min(l.count,h.start+h.count);for(let g=x,u=b;g<u;g+=3){let m=g,_=g+1,y=g+2;s=ff(this,r,t,i,c,f,p,m,_,y),s&&(s.faceIndex=Math.floor(g/3),n.push(s))}}}};Lf=class extends Wn{constructor(t=null,n=1,i=1,s,a,r,o,l,c=vn,f=vn,p,d){super(null,r,o,l,c,f,s,a,p,d),this.isDataTexture=!0,this.image={data:t,width:n,height:i},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}},Rr=new sl,kC=new te(.5,.5),hf=new V,Wa=class{constructor(t=new Yi,n=new Yi,i=new Yi,s=new Yi,a=new Yi,r=new Yi){this.planes=[t,n,i,s,a,r]}set(t,n,i,s,a,r){let o=this.planes;return o[0].copy(t),o[1].copy(n),o[2].copy(i),o[3].copy(s),o[4].copy(a),o[5].copy(r),this}copy(t){let n=this.planes;for(let i=0;i<6;i++)n[i].copy(t.planes[i]);return this}setFromProjectionMatrix(t,n=Oi,i=!1){let s=this.planes,a=t.elements,r=a[0],o=a[1],l=a[2],c=a[3],f=a[4],p=a[5],d=a[6],h=a[7],x=a[8],b=a[9],g=a[10],u=a[11],m=a[12],_=a[13],y=a[14],T=a[15];if(s[0].setComponents(c-r,h-f,u-x,T-m).normalize(),s[1].setComponents(c+r,h+f,u+x,T+m).normalize(),s[2].setComponents(c+o,h+p,u+b,T+_).normalize(),s[3].setComponents(c-o,h-p,u-b,T-_).normalize(),i)s[4].setComponents(l,d,g,y).normalize(),s[5].setComponents(c-l,h-d,u-g,T-y).normalize();else if(s[4].setComponents(c-l,h-d,u-g,T-y).normalize(),n===Oi)s[5].setComponents(c+l,h+d,u+g,T+y).normalize();else if(n===$o)s[5].setComponents(l,d,g,y).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+n);return this}intersectsObject(t){if(t.boundingSphere!==void 0)t.boundingSphere===null&&t.computeBoundingSphere(),Rr.copy(t.boundingSphere).applyMatrix4(t.matrixWorld);else{let n=t.geometry;n.boundingSphere===null&&n.computeBoundingSphere(),Rr.copy(n.boundingSphere).applyMatrix4(t.matrixWorld)}return this.intersectsSphere(Rr)}intersectsSprite(t){Rr.center.set(0,0,0);let n=kC.distanceTo(t.center);return Rr.radius=.7071067811865476+n,Rr.applyMatrix4(t.matrixWorld),this.intersectsSphere(Rr)}intersectsSphere(t){let n=this.planes,i=t.center,s=-t.radius;for(let a=0;a<6;a++)if(n[a].distanceToPoint(i)<s)return!1;return!0}intersectsBox(t){let n=this.planes;for(let i=0;i<6;i++){let s=n[i];if(hf.x=s.normal.x>0?t.max.x:t.min.x,hf.y=s.normal.y>0?t.max.y:t.min.y,hf.z=s.normal.z>0?t.max.z:t.min.z,s.distanceToPoint(hf)<0)return!1}return!0}containsPoint(t){let n=this.planes;for(let i=0;i<6;i++)if(n[i].distanceToPoint(t)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}},F1=new Be,Of=class e{constructor(){this.coordinateSystem=Oi,this._frustums=[],this._count=0}setFromArrayCamera(t){let n=t.cameras,i=this._frustums;for(let s=0;s<n.length;s++){let a=n[s];F1.multiplyMatrices(a.projectionMatrix,a.matrixWorldInverse),i[s]===void 0&&(i[s]=new Wa),i[s].setFromProjectionMatrix(F1,a.coordinateSystem,a.reversedDepth)}return this._count=n.length,this}getFrustum(t){return this._frustums[t]}intersectsObject(t){let n=this._frustums;for(let i=0;i<this._count;i++)if(n[i].intersectsObject(t))return!0;return!1}intersectsSprite(t){let n=this._frustums;for(let i=0;i<this._count;i++)if(n[i].intersectsSprite(t))return!0;return!1}intersectsSphere(t){let n=this._frustums;for(let i=0;i<this._count;i++)if(n[i].intersectsSphere(t))return!0;return!1}intersectsBox(t){let n=this._frustums;for(let i=0;i<this._count;i++)if(n[i].intersectsBox(t))return!0;return!1}containsPoint(t){let n=this._frustums;for(let i=0;i<this._count;i++)if(n[i].containsPoint(t))return!0;return!1}copy(t){this.coordinateSystem=t.coordinateSystem;let n=this._frustums,i=t._frustums;for(let s=0;s<t._count;s++)n[s]===void 0&&(n[s]=new Wa),n[s].copy(i[s]);return this._count=t._count,this}clone(){return new e().copy(this)}},Oc=class extends Wn{constructor(t=[],n=Ir,i,s,a,r,o,l,c,f){super(t,n,i,s,a,r,o,l,c,f),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(t){this.image=t}},rl=class extends Wn{constructor(t,n,i,s,a,r,o,l,c){super(t,n,i,s,a,r,o,l,c),this.isCanvasTexture=!0,this.needsUpdate=!0}},Qs=class extends Wn{constructor(t,n,i=Zi,s,a,r,o=vn,l=vn,c,f=Ks,p=1){if(f!==Ks&&f!==ea)throw new Error("THREE.DepthTexture: format must be either THREE.DepthFormat or THREE.DepthStencilFormat");let d={width:t,height:n,depth:p};super(d,s,a,r,o,l,f,i,c),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(t){return super.copy(t),this.source=new el(Object.assign({},t.image)),this.compareFunction=t.compareFunction,this}toJSON(t){let n=super.toJSON(t);return n.compareFunction=this.compareFunction,n}},Uc=class extends Qs{constructor(t,n=Zi,i=Ir,s,a,r=vn,o=vn,l,c=Ks){let f={width:t,height:t,depth:1},p=[f,f,f,f,f,f];super(t,t,n,i,s,a,r,o,l,c),this.image=p,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(t){this.image=t}},Ic=class extends Wn{constructor(t=null){super(),this.sourceTexture=t,this.isExternalTexture=!0}copy(t){return super.copy(t),this.sourceTexture=t.sourceTexture,this}},Me=class e extends Ui{constructor(t=1,n=1,i=1,s=1,a=1,r=1){super(),this.type="BoxGeometry",this.parameters={width:t,height:n,depth:i,widthSegments:s,heightSegments:a,depthSegments:r};let o=this;s=Math.floor(s),a=Math.floor(a),r=Math.floor(r);let l=[],c=[],f=[],p=[],d=0,h=0;x("z","y","x",-1,-1,i,n,t,r,a,0),x("z","y","x",1,-1,i,n,-t,r,a,1),x("x","z","y",1,1,t,i,n,s,r,2),x("x","z","y",1,-1,t,i,-n,s,r,3),x("x","y","z",1,-1,t,n,i,s,a,4),x("x","y","z",-1,-1,t,n,-i,s,a,5),this.setIndex(l),this.setAttribute("position",new ke(c,3)),this.setAttribute("normal",new ke(f,3)),this.setAttribute("uv",new ke(p,2));function x(b,g,u,m,_,y,T,A,v,S,D){let C=y/v,L=T/S,F=y/2,P=T/2,N=A/2,z=v+1,W=S+1,X=0,it=0,Y=new V;for(let et=0;et<W;et++){let st=et*L-P;for(let St=0;St<z;St++){let Pt=St*C-F;Y[b]=Pt*m,Y[g]=st*_,Y[u]=N,c.push(Y.x,Y.y,Y.z),Y[b]=0,Y[g]=0,Y[u]=A>0?1:-1,f.push(Y.x,Y.y,Y.z),p.push(St/v),p.push(1-et/S),X+=1}}for(let et=0;et<S;et++)for(let st=0;st<v;st++){let St=d+st+z*et,Pt=d+st+z*(et+1),Q=d+(st+1)+z*(et+1),ht=d+(st+1)+z*et;l.push(St,Pt,ht),l.push(Pt,Q,ht),it+=6}o.addGroup(h,it,D),h+=it,d+=X}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new e(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}},Pc=class e extends Ui{constructor(t=1,n=1,i=4,s=8,a=1){super(),this.type="CapsuleGeometry",this.parameters={radius:t,height:n,capSegments:i,radialSegments:s,heightSegments:a},n=Math.max(0,n),i=Math.max(1,Math.floor(i)),s=Math.max(3,Math.floor(s)),a=Math.max(1,Math.floor(a));let r=[],o=[],l=[],c=[],f=n/2,p=Math.PI/2*t,d=n,h=2*p+d,x=i*2+a,b=s+1,g=new V,u=new V;for(let m=0;m<=x;m++){let _=0,y=0,T=0,A=0;if(m<=i){let D=m/i,C=D*Math.PI/2;y=-f-t*Math.cos(C),T=t*Math.sin(C),A=-t*Math.cos(C),_=D*p}else if(m<=i+a){let D=(m-i)/a;y=-f+D*n,T=t,A=0,_=p+D*d}else{let D=(m-i-a)/i,C=D*Math.PI/2;y=f+t*Math.sin(C),T=t*Math.cos(C),A=t*Math.sin(C),_=p+d+D*p}let v=Math.max(0,Math.min(1,_/h)),S=0;m===0?S=.5/s:m===x&&(S=-.5/s);for(let D=0;D<=s;D++){let C=D/s,L=C*Math.PI*2,F=Math.sin(L),P=Math.cos(L);u.x=-T*P,u.y=y,u.z=T*F,o.push(u.x,u.y,u.z),g.set(-T*P,A,T*F),g.normalize(),l.push(g.x,g.y,g.z),c.push(C+S,v)}if(m>0){let D=(m-1)*b;for(let C=0;C<s;C++){let L=D+C,F=D+C+1,P=m*b+C,N=m*b+C+1;r.push(L,F,P),r.push(F,N,P)}}}this.setIndex(r),this.setAttribute("position",new ke(o,3)),this.setAttribute("normal",new ke(l,3)),this.setAttribute("uv",new ke(c,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new e(t.radius,t.height,t.capSegments,t.radialSegments,t.heightSegments)}},qn=class e extends Ui{constructor(t=1,n=1,i=1,s=32,a=1,r=!1,o=0,l=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:t,radiusBottom:n,height:i,radialSegments:s,heightSegments:a,openEnded:r,thetaStart:o,thetaLength:l};let c=this;s=Math.floor(s),a=Math.floor(a);let f=[],p=[],d=[],h=[],x=0,b=[],g=i/2,u=0;m(),r===!1&&(t>0&&_(!0),n>0&&_(!1)),this.setIndex(f),this.setAttribute("position",new ke(p,3)),this.setAttribute("normal",new ke(d,3)),this.setAttribute("uv",new ke(h,2));function m(){let y=new V,T=new V,A=0,v=(n-t)/i;for(let S=0;S<=a;S++){let D=[],C=S/a,L=C*(n-t)+t;for(let F=0;F<=s;F++){let P=F/s,N=P*l+o,z=Math.sin(N),W=Math.cos(N);T.x=L*z,T.y=-C*i+g,T.z=L*W,p.push(T.x,T.y,T.z),y.set(z,v,W).normalize(),d.push(y.x,y.y,y.z),h.push(P,1-C),D.push(x++)}b.push(D)}for(let S=0;S<s;S++)for(let D=0;D<a;D++){let C=b[D][S],L=b[D+1][S],F=b[D+1][S+1],P=b[D][S+1];(t>0||D!==0)&&(f.push(C,L,P),A+=3),(n>0||D!==a-1)&&(f.push(L,F,P),A+=3)}c.addGroup(u,A,0),u+=A}function _(y){let T=x,A=new te,v=new V,S=0,D=y===!0?t:n,C=y===!0?1:-1;for(let F=1;F<=s;F++)p.push(0,g*C,0),d.push(0,C,0),h.push(.5,.5),x++;let L=x;for(let F=0;F<=s;F++){let N=F/s*l+o,z=Math.cos(N),W=Math.sin(N);v.x=D*W,v.y=g*C,v.z=D*z,p.push(v.x,v.y,v.z),d.push(0,C,0),A.x=z*.5+.5,A.y=W*.5*C+.5,h.push(A.x,A.y),x++}for(let F=0;F<s;F++){let P=T+F,N=L+F;y===!0?f.push(N,N+1,P):f.push(N+1,N,P),S+=3}c.addGroup(u,S,y===!0?1:2),u+=S}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new e(t.radiusTop,t.radiusBottom,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}},js=class e extends Ui{constructor(t=1,n=1,i=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:t,height:n,widthSegments:i,heightSegments:s};let a=t/2,r=n/2,o=Math.floor(i),l=Math.floor(s),c=o+1,f=l+1,p=t/o,d=n/l,h=[],x=[],b=[],g=[];for(let u=0;u<f;u++){let m=u*d-r;for(let _=0;_<c;_++){let y=_*p-a;x.push(y,-m,0),b.push(0,0,1),g.push(_/o),g.push(1-u/l)}}for(let u=0;u<l;u++)for(let m=0;m<o;m++){let _=m+c*u,y=m+c*(u+1),T=m+1+c*(u+1),A=m+1+c*u;h.push(_,y,A),h.push(y,T,A)}this.setIndex(h),this.setAttribute("position",new ke(x,3)),this.setAttribute("normal",new ke(b,3)),this.setAttribute("uv",new ke(g,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new e(t.width,t.height,t.widthSegments,t.heightSegments)}},_i=class e extends Ui{constructor(t=1,n=32,i=16,s=0,a=Math.PI*2,r=0,o=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:t,widthSegments:n,heightSegments:i,phiStart:s,phiLength:a,thetaStart:r,thetaLength:o},n=Math.max(3,Math.floor(n)),i=Math.max(2,Math.floor(i));let l=Math.min(r+o,Math.PI),c=0,f=[],p=new V,d=new V,h=[],x=[],b=[],g=[];for(let u=0;u<=i;u++){let m=[],_=u/i,y=r+_*o,T=t*Math.cos(y),A=Math.sqrt(t*t-T*T),v=0;u===0&&r===0?v=.5/n:u===i&&l===Math.PI&&(v=-.5/n);for(let S=0;S<=n;S++){let D=S/n,C=s+D*a;p.x=-A*Math.cos(C),p.y=T,p.z=A*Math.sin(C),x.push(p.x,p.y,p.z),d.copy(p).normalize(),b.push(d.x,d.y,d.z),g.push(D+v,1-_),m.push(c++)}f.push(m)}for(let u=0;u<i;u++)for(let m=0;m<n;m++){let _=f[u][m+1],y=f[u][m],T=f[u+1][m],A=f[u+1][m+1];(u!==0||r>0)&&h.push(_,y,A),(u!==i-1||l<Math.PI)&&h.push(y,T,A)}this.setIndex(h),this.setAttribute("position",new ke(x,3)),this.setAttribute("normal",new ke(b,3)),this.setAttribute("uv",new ke(g,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new e(t.radius,t.widthSegments,t.heightSegments,t.phiStart,t.phiLength,t.thetaStart,t.thetaLength)}},ol=class e extends Ui{constructor(t=1,n=.4,i=12,s=48,a=Math.PI*2,r=0,o=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:t,tube:n,radialSegments:i,tubularSegments:s,arc:a,thetaStart:r,thetaLength:o},i=Math.floor(i),s=Math.floor(s);let l=[],c=[],f=[],p=[],d=new V,h=new V,x=new V;for(let b=0;b<=i;b++){let g=r+b/i*o;for(let u=0;u<=s;u++){let m=u/s*a;h.x=(t+n*Math.cos(g))*Math.cos(m),h.y=(t+n*Math.cos(g))*Math.sin(m),h.z=n*Math.sin(g),c.push(h.x,h.y,h.z),d.x=t*Math.cos(m),d.y=t*Math.sin(m),x.subVectors(h,d).normalize(),f.push(x.x,x.y,x.z),p.push(u/s),p.push(b/i)}}for(let b=1;b<=i;b++)for(let g=1;g<=s;g++){let u=(s+1)*b+g-1,m=(s+1)*(b-1)+g-1,_=(s+1)*(b-1)+g,y=(s+1)*b+g;l.push(u,m,y),l.push(m,_,y)}this.setIndex(l),this.setAttribute("position",new ke(c,3)),this.setAttribute("normal",new ke(f,3)),this.setAttribute("uv",new ke(p,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new e(t.radius,t.tube,t.radialSegments,t.tubularSegments,t.arc,t.thetaStart,t.thetaLength)}};DM={clone:Fr,merge:Pn},XC=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,WC=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,_s=class extends Xa{constructor(t){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=XC,this.fragmentShader=WC,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,t!==void 0&&this.setValues(t)}copy(t){return super.copy(t),this.fragmentShader=t.fragmentShader,this.vertexShader=t.vertexShader,this.uniforms=Fr(t.uniforms),this.uniformsGroups=VC(t.uniformsGroups),this.defines=Object.assign({},t.defines),this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.fog=t.fog,this.lights=t.lights,this.clipping=t.clipping,this.extensions=Object.assign({},t.extensions),this.glslVersion=t.glslVersion,this.defaultAttributeValues=Object.assign({},t.defaultAttributeValues),this.index0AttributeName=t.index0AttributeName,this.uniformsNeedUpdate=t.uniformsNeedUpdate,this}toJSON(t){let n=super.toJSON(t);n.glslVersion=this.glslVersion,n.uniforms={};for(let s in this.uniforms){let r=this.uniforms[s].value;r&&r.isTexture?n.uniforms[s]={type:"t",value:r.toJSON(t).uuid}:r&&r.isColor?n.uniforms[s]={type:"c",value:r.getHex()}:r&&r.isVector2?n.uniforms[s]={type:"v2",value:r.toArray()}:r&&r.isVector3?n.uniforms[s]={type:"v3",value:r.toArray()}:r&&r.isVector4?n.uniforms[s]={type:"v4",value:r.toArray()}:r&&r.isMatrix3?n.uniforms[s]={type:"m3",value:r.toArray()}:r&&r.isMatrix4?n.uniforms[s]={type:"m4",value:r.toArray()}:n.uniforms[s]={value:r}}Object.keys(this.defines).length>0&&(n.defines=this.defines),n.vertexShader=this.vertexShader,n.fragmentShader=this.fragmentShader,n.lights=this.lights,n.clipping=this.clipping;let i={};for(let s in this.extensions)this.extensions[s]===!0&&(i[s]=!0);return Object.keys(i).length>0&&(n.extensions=i),n}fromJSON(t,n){if(super.fromJSON(t,n),t.uniforms!==void 0)for(let i in t.uniforms){let s=t.uniforms[i];switch(this.uniforms[i]={},s.type){case"t":this.uniforms[i].value=n[s.value]||null;break;case"c":this.uniforms[i].value=new Zt().setHex(s.value);break;case"v2":this.uniforms[i].value=new te().fromArray(s.value);break;case"v3":this.uniforms[i].value=new V().fromArray(s.value);break;case"v4":this.uniforms[i].value=new Ve().fromArray(s.value);break;case"m3":this.uniforms[i].value=new kt().fromArray(s.value);break;case"m4":this.uniforms[i].value=new Be().fromArray(s.value);break;default:this.uniforms[i].value=s.value}}if(t.defines!==void 0&&(this.defines=t.defines),t.vertexShader!==void 0&&(this.vertexShader=t.vertexShader),t.fragmentShader!==void 0&&(this.fragmentShader=t.fragmentShader),t.glslVersion!==void 0&&(this.glslVersion=t.glslVersion),t.extensions!==void 0)for(let i in t.extensions)this.extensions[i]=t.extensions[i];return t.lights!==void 0&&(this.lights=t.lights),t.clipping!==void 0&&(this.clipping=t.clipping),this}},Uf=class extends _s{constructor(t){super(t),this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}},$s=class extends Xa{constructor(t){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new Zt(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Zt(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Ph,this.normalScale=new te(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Js,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.defines={STANDARD:""},this.color.copy(t.color),this.roughness=t.roughness,this.metalness=t.metalness,this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.roughnessMap=t.roughnessMap,this.metalnessMap=t.metalnessMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.envMapIntensity=t.envMapIntensity,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}},Fc=class extends $s{constructor(t){super(),this.isMeshPhysicalMaterial=!0,this.defines={STANDARD:"",PHYSICAL:""},this.type="MeshPhysicalMaterial",this.anisotropyRotation=0,this.anisotropyMap=null,this.clearcoatMap=null,this.clearcoatRoughness=0,this.clearcoatRoughnessMap=null,this.clearcoatNormalScale=new te(1,1),this.clearcoatNormalMap=null,this.diffuseRoughnessMap=null,this.ior=1.5,Object.defineProperty(this,"reflectivity",{get:function(){return ce(2.5*(this.ior-1)/(this.ior+1),0,1)},set:function(n){this.ior=(1+.4*n)/(1-.4*n)}}),this.iridescenceMap=null,this.iridescenceIOR=1.3,this.iridescenceThicknessMinimum=100,this.iridescenceThicknessMaximum=400,this.iridescenceThicknessMap=null,this.sheenColor=new Zt(0),this.sheenColorMap=null,this.sheenRoughness=1,this.sheenRoughnessMap=null,this.transmissionMap=null,this.thickness=0,this.thicknessMap=null,this.attenuationDistance=1/0,this.attenuationColor=new Zt(1,1,1),this.specularIntensity=1,this.specularIntensityMap=null,this.specularColor=new Zt(1,1,1),this.specularColorMap=null,this._anisotropy=0,this._clearcoat=0,this._diffuseRoughness=0,this._dispersion=0,this._iridescence=0,this._retroreflectivity=0,this._sheen=0,this._transmission=0,this.setValues(t)}get anisotropy(){return this._anisotropy}set anisotropy(t){this._anisotropy>0!=t>0&&this.version++,this._anisotropy=t}get clearcoat(){return this._clearcoat}set clearcoat(t){this._clearcoat>0!=t>0&&this.version++,this._clearcoat=t}get diffuseRoughness(){return this._diffuseRoughness}set diffuseRoughness(t){this._diffuseRoughness>0!=t>0&&this.version++,this._diffuseRoughness=t}get iridescence(){return this._iridescence}set iridescence(t){this._iridescence>0!=t>0&&this.version++,this._iridescence=t}get dispersion(){return this._dispersion}set dispersion(t){this._dispersion>0!=t>0&&this.version++,this._dispersion=t}get retroreflectivity(){return this._retroreflectivity}set retroreflectivity(t){this._retroreflectivity>0!=t>0&&this.version++,this._retroreflectivity=t}get sheen(){return this._sheen}set sheen(t){this._sheen>0!=t>0&&this.version++,this._sheen=t}get transmission(){return this._transmission}set transmission(t){this._transmission>0!=t>0&&this.version++,this._transmission=t}get iridescenceThicknessRange(){return Nr('MeshPhysicalMaterial: The "iridescenceThicknessRange" property has been replaced by "iridescenceThicknessMinimum" and "iridescenceThicknessMaximum".'),[this.iridescenceThicknessMinimum,this.iridescenceThicknessMaximum]}set iridescenceThicknessRange(t){Nr('MeshPhysicalMaterial: The "iridescenceThicknessRange" property has been replaced by "iridescenceThicknessMinimum" and "iridescenceThicknessMaximum".'),this.iridescenceThicknessMinimum=t[0],this.iridescenceThicknessMaximum=t[1]}copy(t){return super.copy(t),this.defines={STANDARD:"",PHYSICAL:""},this.anisotropy=t.anisotropy,this.anisotropyRotation=t.anisotropyRotation,this.anisotropyMap=t.anisotropyMap,this.clearcoat=t.clearcoat,this.clearcoatMap=t.clearcoatMap,this.clearcoatRoughness=t.clearcoatRoughness,this.clearcoatRoughnessMap=t.clearcoatRoughnessMap,this.clearcoatNormalMap=t.clearcoatNormalMap,this.clearcoatNormalScale.copy(t.clearcoatNormalScale),this.diffuseRoughness=t.diffuseRoughness,this.diffuseRoughnessMap=t.diffuseRoughnessMap,this.dispersion=t.dispersion,this.ior=t.ior,this.iridescence=t.iridescence,this.iridescenceMap=t.iridescenceMap,this.iridescenceIOR=t.iridescenceIOR,this.iridescenceThicknessMinimum=t.iridescenceThicknessMinimum,this.iridescenceThicknessMaximum=t.iridescenceThicknessMaximum,this.iridescenceThicknessMap=t.iridescenceThicknessMap,this.retroreflectivity=t.retroreflectivity,this.sheen=t.sheen,this.sheenColor.copy(t.sheenColor),this.sheenColorMap=t.sheenColorMap,this.sheenRoughness=t.sheenRoughness,this.sheenRoughnessMap=t.sheenRoughnessMap,this.transmission=t.transmission,this.transmissionMap=t.transmissionMap,this.thickness=t.thickness,this.thicknessMap=t.thicknessMap,this.attenuationDistance=t.attenuationDistance,this.attenuationColor.copy(t.attenuationColor),this.specularIntensity=t.specularIntensity,this.specularIntensityMap=t.specularIntensityMap,this.specularColor.copy(t.specularColor),this.specularColorMap=t.specularColorMap,this}},If=class extends Xa{constructor(t){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=gM,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(t)}copy(t){return super.copy(t),this.depthPacking=t.depthPacking,this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this}},Pf=class extends Xa{constructor(t){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(t)}copy(t){return super.copy(t),this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this}};qa=class{constructor(t,n,i,s){this.parameterPositions=t,this._cachedIndex=0,this.resultBuffer=s!==void 0?s:new n.constructor(i),this.sampleValues=n,this.valueSize=i,this.settings=null,this.DefaultSettings_={}}evaluate(t){let n=this.parameterPositions,i=this._cachedIndex,s=n[i],a=n[i-1];t:{e:{let r;n:{i:if(!(t<s)){for(let o=i+2;;){if(s===void 0){if(t<a)break i;return i=n.length,this._cachedIndex=i,this.copySampleValue_(i-1)}if(i===o)break;if(a=s,s=n[++i],t<s)break e}r=n.length;break n}if(!(t>=a)){let o=n[1];t<o&&(i=2,a=o);for(let l=i-2;;){if(a===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(i===l)break;if(s=a,a=n[--i-1],t>=a)break e}r=i,i=0;break n}break t}for(;i<r;){let o=i+r>>>1;t<n[o]?r=o:i=o+1}if(s=n[i],a=n[i-1],a===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(s===void 0)return i=n.length,this._cachedIndex=i,this.copySampleValue_(i-1)}this._cachedIndex=i,this.intervalChanged_(i,a,s)}return this.interpolate_(i,a,t,s)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(t){let n=this.resultBuffer,i=this.sampleValues,s=this.valueSize,a=t*s;for(let r=0;r!==s;++r)n[r]=i[a+r];return n}interpolate_(){throw new Error("THREE.Interpolant: Call to abstract method.")}intervalChanged_(){}},Ff=class extends qa{constructor(t,n,i,s){super(t,n,i,s),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:T0,endingEnd:T0}}intervalChanged_(t,n,i){let s=this.parameterPositions,a=t-2,r=t+1,o=s[a],l=s[r];if(o===void 0)switch(this.getSettings_().endingStart){case A0:a=t,o=2*n-i;break;case C0:a=s.length-2,o=n+s[a]-s[a+1];break;default:a=t,o=i}if(l===void 0)switch(this.getSettings_().endingEnd){case A0:r=t,l=2*i-n;break;case C0:r=1,l=i+s[1]-s[0];break;default:r=t-1,l=n}let c=(i-n)*.5,f=this.valueSize;this._weightPrev=c/(n-o),this._weightNext=c/(l-i),this._offsetPrev=a*f,this._offsetNext=r*f}interpolate_(t,n,i,s){let a=this.resultBuffer,r=this.sampleValues,o=this.valueSize,l=t*o,c=l-o,f=this._offsetPrev,p=this._offsetNext,d=this._weightPrev,h=this._weightNext,x=(i-n)/(s-n),b=x*x,g=b*x,u=-d*g+2*d*b-d*x,m=(1+d)*g+(-1.5-2*d)*b+(-.5+d)*x+1,_=(-1-h)*g+(1.5+h)*b+.5*x,y=h*g-h*b;for(let T=0;T!==o;++T)a[T]=u*r[f+T]+m*r[c+T]+_*r[l+T]+y*r[p+T];return a}},Bf=class extends qa{constructor(t,n,i,s){super(t,n,i,s)}interpolate_(t,n,i,s){let a=this.resultBuffer,r=this.sampleValues,o=this.valueSize,l=t*o,c=l-o,f=(i-n)/(s-n),p=1-f;for(let d=0;d!==o;++d)a[d]=r[c+d]*p+r[l+d]*f;return a}},zf=class extends qa{constructor(t,n,i,s){super(t,n,i,s)}interpolate_(t){return this.copySampleValue_(t-1)}},Hf=class extends qa{interpolate_(t,n,i,s){let a=this.resultBuffer,r=this.sampleValues,o=this.valueSize,l=t*o,c=l-o,f=this.inTangents,p=this.outTangents;if(!f||!p){let x=(i-n)/(s-n),b=1-x;for(let g=0;g!==o;++g)a[g]=r[c+g]*b+r[l+g]*x;return a}let d=o*2,h=t-1;for(let x=0;x!==o;++x){let b=r[c+x],g=r[l+x],u=h*d+x*2,m=p[u],_=p[u+1],y=t*d+x*2,T=f[y],A=f[y+1],v=YC(i,n,m,T,s);a[x]=LM(v,b,_,A,g)}return a}};yi=class{constructor(t,n,i,s){if(t===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(n===void 0||n.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+t);this.name=t,this.times=Zo(n,this.TimeBufferType),this.values=Zo(i,this.ValueBufferType),this.setInterpolation(s||this.DefaultInterpolation)}static toJSON(t){let n=t.constructor,i;if(n.toJSON!==this.toJSON)i=n.toJSON(t);else{i={name:t.name,times:Zo(t.times,Array),values:Zo(t.values,Array)};let s=t.getInterpolation();s!==t.DefaultInterpolation&&(i.interpolation=s),pf(t.settings)&&(i.settings={inTangents:Zo(t.settings.inTangents,Array),outTangents:Zo(t.settings.outTangents,Array)})}return i.type=t.ValueTypeName,i}InterpolantFactoryMethodDiscrete(t){return new zf(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodLinear(t){return new Bf(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodSmooth(t){return new Ff(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodBezier(t){let n=new Hf(this.times,this.values,this.getValueSize(),t);return this.settings&&(n.inTangents=this.settings.inTangents,n.outTangents=this.settings.outTangents),n}setInterpolation(t){let n;switch(t){case Ec:n=this.InterpolantFactoryMethodDiscrete;break;case Af:n=this.InterpolantFactoryMethodLinear;break;case vf:n=this.InterpolantFactoryMethodSmooth;break;case w0:n=this.InterpolantFactoryMethodBezier;break}if(n===void 0){let i="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(t!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(i);return Ft("KeyframeTrack:",i),this}return this.createInterpolant=n,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return Ec;case this.InterpolantFactoryMethodLinear:return Af;case this.InterpolantFactoryMethodSmooth:return vf;case this.InterpolantFactoryMethodBezier:return w0}}getValueSize(){return this.values.length/this.times.length}shift(t){if(t!==0){let n=this.times;for(let i=0,s=n.length;i!==s;++i)n[i]+=t;pf(this.settings)&&(z1(this.settings.inTangents,t),z1(this.settings.outTangents,t))}return this}scale(t){if(t!==1){let n=this.times;for(let i=0,s=n.length;i!==s;++i)n[i]*=t;pf(this.settings)&&(H1(this.settings.inTangents,t),H1(this.settings.outTangents,t))}return this}trim(t,n){let i=this.times,s=i.length,a=0,r=s-1;for(;a!==s&&i[a]<t;)++a;for(;r!==-1&&i[r]>n;)--r;if(++r,a!==0||r!==s){a>=r&&(r=Math.max(r,1),a=r-1);let o=this.getValueSize();this.times=i.slice(a,r),this.values=this.values.slice(a*o,r*o)}return this}validate(){let t=!0,n=this.getValueSize();n-Math.floor(n)!==0&&(Gt("KeyframeTrack: Invalid value size in track.",this),t=!1);let i=this.times,s=this.values,a=i.length;a===0&&(Gt("KeyframeTrack: Track is empty.",this),t=!1);let r=null;for(let o=0;o!==a;o++){let l=i[o];if(typeof l=="number"&&isNaN(l)){Gt("KeyframeTrack: Time is not a valid number.",this,o,l),t=!1;break}if(r!==null&&r>l){Gt("KeyframeTrack: Out of order keys.",this,o,l,r),t=!1;break}r=l}if(s!==void 0&&bC(s))for(let o=0,l=s.length;o!==l;++o){let c=s[o];if(isNaN(c)){Gt("KeyframeTrack: Value is not a valid number.",this,o,c),t=!1;break}}return t}optimize(){let t=this.times.slice(),n=this.values.slice(),i=this.getValueSize(),s=this.getInterpolation()===vf,a=t.length-1,r=1;for(let o=1;o<a;++o){let l=!1,c=t[o],f=t[o+1];if(c!==f&&(o!==1||c!==t[0]))if(s)l=!0;else{let p=o*i,d=p-i,h=p+i;for(let x=0;x!==i;++x){let b=n[p+x];if(b!==n[d+x]||b!==n[h+x]){l=!0;break}}}if(l){if(o!==r){t[r]=t[o];let p=o*i,d=r*i;for(let h=0;h!==i;++h)n[d+h]=n[p+h]}++r}}if(a>0){t[r]=t[a];for(let o=a*i,l=r*i,c=0;c!==i;++c)n[l+c]=n[o+c];++r}return r!==t.length?(this.times=t.slice(0,r),this.values=n.slice(0,r*i)):(this.times=t,this.values=n),this}clone(){let t=this.times.slice(),n=this.values.slice(),i=this.constructor,s=new i(this.name,t,n);return s.createInterpolant=this.createInterpolant,pf(this.settings)&&(s.settings={inTangents:this.settings.inTangents.slice(),outTangents:this.settings.outTangents.slice()}),s}};yi.prototype.ValueTypeName="";yi.prototype.TimeBufferType=Float32Array;yi.prototype.ValueBufferType=Float32Array;yi.prototype.DefaultInterpolation=Af;Ya=class extends yi{constructor(t,n,i){super(t,n,i)}};Ya.prototype.ValueTypeName="bool";Ya.prototype.ValueBufferType=Array;Ya.prototype.DefaultInterpolation=Ec;Ya.prototype.InterpolantFactoryMethodLinear=void 0;Ya.prototype.InterpolantFactoryMethodSmooth=void 0;Gf=class extends yi{constructor(t,n,i,s){super(t,n,i,s)}};Gf.prototype.ValueTypeName="color";kf=class extends yi{constructor(t,n,i,s){super(t,n,i,s)}};kf.prototype.ValueTypeName="number";Vf=class extends qa{constructor(t,n,i,s){super(t,n,i,s)}interpolate_(t,n,i,s){let a=this.resultBuffer,r=this.sampleValues,o=this.valueSize,l=(i-n)/(s-n),c=t*o;for(let f=c+o;c!==f;c+=4)xs.slerpFlat(a,0,r,c-o,r,c,l);return a}},Bc=class extends yi{constructor(t,n,i,s){super(t,n,i,s)}InterpolantFactoryMethodLinear(t){return new Vf(this.times,this.values,this.getValueSize(),t)}};Bc.prototype.ValueTypeName="quaternion";Bc.prototype.InterpolantFactoryMethodSmooth=void 0;Za=class extends yi{constructor(t,n,i){super(t,n,i)}};Za.prototype.ValueTypeName="string";Za.prototype.ValueBufferType=Array;Za.prototype.DefaultInterpolation=Ec;Za.prototype.InterpolantFactoryMethodLinear=void 0;Za.prototype.InterpolantFactoryMethodSmooth=void 0;Xf=class extends yi{constructor(t,n,i,s){super(t,n,i,s)}};Xf.prototype.ValueTypeName="vector";Wf=class{constructor(t,n,i){let s=this,a=!1,r=0,o=0,l,c=[];this.onStart=void 0,this.onLoad=t,this.onProgress=n,this.onError=i,this._abortController=null,this.itemStart=function(f){o++,a===!1&&s.onStart!==void 0&&s.onStart(f,r,o),a=!0},this.itemEnd=function(f){r++,s.onProgress!==void 0&&s.onProgress(f,r,o),r===o&&(a=!1,s.onLoad!==void 0&&s.onLoad())},this.itemError=function(f){s.onError!==void 0&&s.onError(f)},this.resolveURL=function(f){return f=f.normalize("NFC"),l?l(f):f},this.setURLModifier=function(f){return l=f,this},this.addHandler=function(f,p){return c.push(f,p),this},this.removeHandler=function(f){let p=c.indexOf(f);return p!==-1&&c.splice(p,2),this},this.getHandler=function(f){for(let p=0,d=c.length;p<d;p+=2){let h=c[p],x=c[p+1];if(h.global&&(h.lastIndex=0),h.test(f))return x}return null},this.abort=function(){return this.abortController.abort(),this._abortController=null,this}}get abortController(){return this._abortController||(this._abortController=new AbortController),this._abortController}},OM=new Wf,qf=class{constructor(t){this.manager=t!==void 0?t:OM,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={},this.priority="auto",this.cache="default",typeof __THREE_DEVTOOLS__!="undefined"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}load(){}loadAsync(t,n){let i=this;return new Promise(function(s,a){i.load(t,s,n,a)})}parse(){}setCrossOrigin(t){return this.crossOrigin=t,this}setWithCredentials(t){return this.withCredentials=t,this}setPath(t){return this.path=t,this}setResourcePath(t){return this.resourcePath=t,this}setRequestHeader(t){return this.requestHeader=t,this}setPriority(t){return this.priority=t,this}setCache(t){return this.cache=t,this}abort(){return this}};qf.DEFAULT_MATERIAL_NAME="__DEFAULT";zc=class extends In{static registerNode(t){this.prototype._lightNode=t}constructor(t,n=1){super(),this.isLight=!0,this.type="Light",this.color=new Zt(t),this.intensity=n}copy(t,n){return super.copy(t,n),this.color.copy(t.color),this.intensity=t.intensity,this}toJSON(t){let n=super.toJSON(t);return n.object.color=this.color.getHex(),n.object.intensity=this.intensity,n}},Hc=class extends zc{constructor(t,n,i){super(t,i),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(In.DEFAULT_UP),this.updateMatrix(),this.groundColor=new Zt(n)}copy(t,n){return super.copy(t,n),this.groundColor.copy(t.groundColor),this}toJSON(t){let n=super.toJSON(t);return n.object.groundColor=this.groundColor.getHex(),n}},E0=new Be,G1=new V,k1=new V,Yf=class{constructor(t){this.camera=t,this.intensity=1,this.bias=0,this.biasNode=null,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new te(512,512),this.mapType=ni,this.map=null,this.mapPass=null,this.matrix=new Be,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new Wa,this._frameExtents=new te(1,1),this._viewportCount=1,this._viewports=[new Ve(0,0,1,1)]}getViewportCount(){return this._viewportCount}getCamera(){return this.camera}getFrustum(){return this._frustum}updateMatrices(t){let n=this.camera;G1.setFromMatrixPosition(t.matrixWorld),n.position.copy(G1),k1.setFromMatrixPosition(t.target.matrixWorld),n.lookAt(k1),n.updateMatrixWorld(),this._updateMatrix(n,this.matrix,this._frustum)}_updateMatrix(t,n,i,s){E0.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse),i.setFromProjectionMatrix(E0,t.coordinateSystem,t.reversedDepth);let a=this._frameExtents,r=s?s.z/a.x:1,o=s?s.w/a.y:1,l=s?s.x/a.x:0,c=s?s.y/a.y:0;t.coordinateSystem===$o||t.reversedDepth?n.set(.5*r,0,0,.5*r+l,0,.5*o,0,.5*o+c,0,0,1,0,0,0,0,1):n.set(.5*r,0,0,.5*r+l,0,.5*o,0,.5*o+c,0,0,.5,.5,0,0,0,1),n.multiply(E0)}getViewport(t){return this._viewports[t]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(t){return this.camera=t.camera.clone(),this.intensity=t.intensity,this.bias=t.bias,this.radius=t.radius,this.autoUpdate=t.autoUpdate,this.needsUpdate=t.needsUpdate,this.normalBias=t.normalBias,this.blurSamples=t.blurSamples,this.mapSize.copy(t.mapSize),this.mapType=t.mapType,this.biasNode=t.biasNode,this}clone(){return new this.constructor().copy(this)}toJSON(){let t={};return t.intensity=this.intensity,t.bias=this.bias,t.normalBias=this.normalBias,t.radius=this.radius,t.blurSamples=this.blurSamples,t.mapSize=this.mapSize.toArray(),t.mapType=this.mapType,t.camera=this.camera.toJSON(!1).object,delete t.camera.matrix,t}},mf=new V,gf=new xs,ps=new V,Gc=class extends In{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new Be,this.projectionMatrix=new Be,this.projectionMatrixInverse=new Be,this.coordinateSystem=Oi,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(t,n){return super.copy(t,n),this.matrixWorldInverse.copy(t.matrixWorldInverse),this.projectionMatrix.copy(t.projectionMatrix),this.projectionMatrixInverse.copy(t.projectionMatrixInverse),this.coordinateSystem=t.coordinateSystem,this}getWorldDirection(t){return super.getWorldDirection(t).negate()}updateMatrixWorld(t){super.updateMatrixWorld(t),this.matrixWorld.decompose(mf,gf,ps),ps.x===1&&ps.y===1&&ps.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(mf,gf,ps.set(1,1,1)).invert()}updateWorldMatrix(t,n,i=!1){super.updateWorldMatrix(t,n,i),this.matrixWorld.decompose(mf,gf,ps),ps.x===1&&ps.y===1&&ps.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(mf,gf,ps.set(1,1,1)).invert()}clone(){return new this.constructor().copy(this)}},Ga=new V,V1=new te,X1=new te,vi=class extends Gc{constructor(t=50,n=1,i=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=t,this.zoom=1,this.near=i,this.far=s,this.focus=10,this.aspect=n,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(t,n){return super.copy(t,n),this.fov=t.fov,this.zoom=t.zoom,this.near=t.near,this.far=t.far,this.focus=t.focus,this.aspect=t.aspect,this.view=t.view===null?null:Object.assign({},t.view),this.filmGauge=t.filmGauge,this.filmOffset=t.filmOffset,this}setFocalLength(t){let n=.5*this.getFilmHeight()/t;this.fov=Cf*2*Math.atan(n),this.updateProjectionMatrix()}getFocalLength(){let t=Math.tan(i0*.5*this.fov);return .5*this.getFilmHeight()/t}getEffectiveFOV(){return Cf*2*Math.atan(Math.tan(i0*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(t,n,i){Ga.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(Ga.x,Ga.y).multiplyScalar(-t/Ga.z),Ga.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),i.set(Ga.x,Ga.y).multiplyScalar(-t/Ga.z)}getViewSize(t,n){return this.getViewBounds(t,V1,X1),n.subVectors(X1,V1)}setViewOffset(t,n,i,s,a,r){this.aspect=t/n,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=n,this.view.offsetX=i,this.view.offsetY=s,this.view.width=a,this.view.height=r,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=this.near,n=t*Math.tan(i0*.5*this.fov)/this.zoom,i=2*n,s=this.aspect*i,a=-.5*s,r=this.view;if(this.view!==null&&this.view.enabled){let l=r.fullWidth,c=r.fullHeight;a+=r.offsetX*s/l,n-=r.offsetY*i/c,s*=r.width/l,i*=r.height/c}let o=this.filmOffset;o!==0&&(a+=t*o/this.getFilmWidth()),this.projectionMatrix.makePerspective(a,a+s,n,n-i,t,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let n=super.toJSON(t);return n.object.fov=this.fov,n.object.zoom=this.zoom,n.object.near=this.near,n.object.far=this.far,n.object.focus=this.focus,n.object.aspect=this.aspect,this.view!==null&&(n.object.view=Object.assign({},this.view)),n.object.filmGauge=this.filmGauge,n.object.filmOffset=this.filmOffset,n}},Lr=class extends Gc{constructor(t=-1,n=1,i=1,s=-1,a=.1,r=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=t,this.right=n,this.top=i,this.bottom=s,this.near=a,this.far=r,this.updateProjectionMatrix()}copy(t,n){return super.copy(t,n),this.left=t.left,this.right=t.right,this.top=t.top,this.bottom=t.bottom,this.near=t.near,this.far=t.far,this.zoom=t.zoom,this.view=t.view===null?null:Object.assign({},t.view),this}setViewOffset(t,n,i,s,a,r){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=n,this.view.offsetX=i,this.view.offsetY=s,this.view.width=a,this.view.height=r,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=(this.right-this.left)/(2*this.zoom),n=(this.top-this.bottom)/(2*this.zoom),i=(this.right+this.left)/2,s=(this.top+this.bottom)/2,a=i-t,r=i+t,o=s+n,l=s-n;if(this.view!==null&&this.view.enabled){let c=(this.right-this.left)/this.view.fullWidth/this.zoom,f=(this.top-this.bottom)/this.view.fullHeight/this.zoom;a+=c*this.view.offsetX,r=a+c*this.view.width,o-=f*this.view.offsetY,l=o-f*this.view.height}this.projectionMatrix.makeOrthographic(a,r,o,l,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let n=super.toJSON(t);return n.object.zoom=this.zoom,n.object.left=this.left,n.object.right=this.right,n.object.top=this.top,n.object.bottom=this.bottom,n.object.near=this.near,n.object.far=this.far,this.view!==null&&(n.object.view=Object.assign({},this.view)),n}},R0=class extends Yf{constructor(){super(new Lr(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},ll=class extends zc{constructor(t,n){super(t,n),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(In.DEFAULT_UP),this.updateMatrix(),this.target=new In,this.shadow=new R0}dispose(){super.dispose(),this.shadow.dispose()}copy(t){return super.copy(t),this.target=t.target.clone(),this.shadow=t.shadow.clone(),this}toJSON(t){let n=super.toJSON(t);return n.object.shadow=this.shadow.toJSON(),n.object.target=this.target.uuid,n}},Ko=-90,Jo=1,cl=class extends In{constructor(t,n,i){super(),this.type="CubeCamera",this.renderTarget=i,this.coordinateSystem=null,this.activeMipmapLevel=0;let s=new vi(Ko,Jo,t,n);s.layers=this.layers,this.add(s);let a=new vi(Ko,Jo,t,n);a.layers=this.layers,this.add(a);let r=new vi(Ko,Jo,t,n);r.layers=this.layers,this.add(r);let o=new vi(Ko,Jo,t,n);o.layers=this.layers,this.add(o);let l=new vi(Ko,Jo,t,n);l.layers=this.layers,this.add(l);let c=new vi(Ko,Jo,t,n);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){let t=this.coordinateSystem,n=this.children.concat(),[i,s,a,r,o,l]=n;for(let c of n)this.remove(c);if(t===Oi)i.up.set(0,1,0),i.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),a.up.set(0,0,-1),a.lookAt(0,1,0),r.up.set(0,0,1),r.lookAt(0,-1,0),o.up.set(0,1,0),o.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(t===$o)i.up.set(0,-1,0),i.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),a.up.set(0,0,1),a.lookAt(0,1,0),r.up.set(0,0,-1),r.lookAt(0,-1,0),o.up.set(0,-1,0),o.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+t);for(let c of n)this.add(c),c.updateMatrixWorld()}update(t,n){this.parent===null&&this.updateMatrixWorld();let{renderTarget:i,activeMipmapLevel:s}=this;this.coordinateSystem!==t.coordinateSystem&&(this.coordinateSystem=t.coordinateSystem,this.updateCoordinateSystem());let[a,r,o,l,c,f]=this.children,p=t.getRenderTarget(),d=t.getActiveCubeFace(),h=t.getActiveMipmapLevel(),x=t.xr.enabled;t.xr.enabled=!1;let b=i.texture.mipmapsAutoUpdate;i.texture.mipmapsAutoUpdate=!1;let g=!1;t.isWebGLRenderer===!0?g=t.state.buffers.depth.getReversed():g=t.reversedDepthBuffer,t.setRenderTarget(i,0,s),g&&t.autoClear===!1&&t.clearDepth(),t.render(n,a),t.setRenderTarget(i,1,s),g&&t.autoClear===!1&&t.clearDepth(),t.render(n,r),t.setRenderTarget(i,2,s),g&&t.autoClear===!1&&t.clearDepth(),t.render(n,o),t.setRenderTarget(i,3,s),g&&t.autoClear===!1&&t.clearDepth(),t.render(n,l),t.setRenderTarget(i,4,s),g&&t.autoClear===!1&&t.clearDepth(),t.render(n,c),i.texture.mipmapsAutoUpdate=b,t.setRenderTarget(i,5,s),g&&t.autoClear===!1&&t.clearDepth(),t.render(n,f),t.setRenderTarget(p,d,h),t.xr.enabled=x,i.texture.needsPMREMUpdate=!0}},Zf=class extends vi{constructor(t=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=t,this.perCameraFrustumCulled=!1}},ov="\\[\\]\\.:\\/",ZC=new RegExp("["+ov+"]","g"),lv="[^"+ov+"]",KC="[^"+ov.replace("\\.","")+"]",JC=/((?:WC+[\/:])*)/.source.replace("WC",lv),QC=/(WCOD+)?/.source.replace("WCOD",KC),jC=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",lv),$C=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",lv),t2=new RegExp("^"+JC+QC+jC+$C+"$"),e2=["material","materials","bones","map"],N0=class{constructor(t,n,i){let s=i||Fe.parseTrackName(n);this._targetGroup=t,this._bindings=t.subscribe_(n,s)}getValue(t,n){this.bind();let i=this._targetGroup.nCachedObjects_,s=this._bindings[i];s!==void 0&&s.getValue(t,n)}setValue(t,n){let i=this._bindings;for(let s=this._targetGroup.nCachedObjects_,a=i.length;s!==a;++s)i[s].setValue(t,n)}bind(){let t=this._bindings;for(let n=this._targetGroup.nCachedObjects_,i=t.length;n!==i;++n)t[n].bind()}unbind(){let t=this._bindings;for(let n=this._targetGroup.nCachedObjects_,i=t.length;n!==i;++n)t[n].unbind()}},Fe=class e{constructor(t,n,i){this.path=n,this.parsedPath=i||e.parseTrackName(n),this.node=e.findNode(t,this.parsedPath.nodeName),this.rootNode=t,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(t,n,i){return t&&t.isAnimationObjectGroup?new e.Composite(t,n,i):new e(t,n,i)}static sanitizeNodeName(t){return t.replace(/\s/g,"_").replace(ZC,"")}static parseTrackName(t){let n=t2.exec(t);if(n===null)throw new Error("THREE.PropertyBinding: Cannot parse trackName: "+t);let i={nodeName:n[2],objectName:n[3],objectIndex:n[4],propertyName:n[5],propertyIndex:n[6]},s=i.nodeName&&i.nodeName.lastIndexOf(".");if(s!==void 0&&s!==-1){let a=i.nodeName.substring(s+1);e2.indexOf(a)!==-1&&(i.nodeName=i.nodeName.substring(0,s),i.objectName=a)}if(i.propertyName===null||i.propertyName.length===0)throw new Error("THREE.PropertyBinding: can not parse propertyName from trackName: "+t);return i}static findNode(t,n){if(n===void 0||n===""||n==="."||n===-1||n===t.name||n===t.uuid)return t;if(t.skeleton){let i=t.skeleton.getBoneByName(n);if(i!==void 0)return i}if(t.children){let i=function(a){for(let r=0;r<a.length;r++){let o=a[r];if(o.name===n||o.uuid===n)return o;let l=i(o.children);if(l)return l}return null},s=i(t.children);if(s)return s}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(t,n){t[n]=this.targetObject[this.propertyName]}_getValue_array(t,n){let i=this.resolvedProperty;for(let s=0,a=i.length;s!==a;++s)t[n++]=i[s]}_getValue_arrayElement(t,n){t[n]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(t,n){this.resolvedProperty.toArray(t,n)}_setValue_direct(t,n){this.targetObject[this.propertyName]=t[n]}_setValue_direct_setNeedsUpdate(t,n){this.targetObject[this.propertyName]=t[n],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(t,n){this.targetObject[this.propertyName]=t[n],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(t,n){let i=this.resolvedProperty;for(let s=0,a=i.length;s!==a;++s)i[s]=t[n++]}_setValue_array_setNeedsUpdate(t,n){let i=this.resolvedProperty;for(let s=0,a=i.length;s!==a;++s)i[s]=t[n++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(t,n){let i=this.resolvedProperty;for(let s=0,a=i.length;s!==a;++s)i[s]=t[n++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(t,n){this.resolvedProperty[this.propertyIndex]=t[n]}_setValue_arrayElement_setNeedsUpdate(t,n){this.resolvedProperty[this.propertyIndex]=t[n],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(t,n){this.resolvedProperty[this.propertyIndex]=t[n],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(t,n){this.resolvedProperty.fromArray(t,n)}_setValue_fromArray_setNeedsUpdate(t,n){this.resolvedProperty.fromArray(t,n),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(t,n){this.resolvedProperty.fromArray(t,n),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(t,n){this.bind(),this.getValue(t,n)}_setValue_unbound(t,n){this.bind(),this.setValue(t,n)}bind(){let t=this.node,n=this.parsedPath,i=n.objectName,s=n.propertyName,a=n.propertyIndex;if(t||(t=e.findNode(this.rootNode,n.nodeName),this.node=t),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!t){Ft("PropertyBinding: No target node found for track: "+this.path+".");return}if(i){let c=n.objectIndex;switch(i){case"materials":if(!t.material){Gt("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.materials){Gt("PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}t=t.material.materials;break;case"bones":if(!t.skeleton){Gt("PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}t=t.skeleton.bones;for(let f=0;f<t.length;f++)if(t[f].name===c){c=f;break}break;case"map":if("map"in t){t=t.map;break}if(!t.material){Gt("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.map){Gt("PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}t=t.material.map;break;default:if(t[i]===void 0){Gt("PropertyBinding: Can not bind to objectName of node undefined.",this);return}t=t[i]}if(c!==void 0){if(t[c]===void 0){Gt("PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,t);return}t=t[c]}}let r=t[s];if(r===void 0){let c=n.nodeName;Gt("PropertyBinding: Trying to update property for track: "+c+"."+s+" but it wasn't found.",t);return}let o=this.Versioning.None;this.targetObject=t,t.isMaterial===!0?o=this.Versioning.NeedsUpdate:t.isObject3D===!0&&(o=this.Versioning.MatrixWorldNeedsUpdate);let l=this.BindingType.Direct;if(a!==void 0){if(s==="morphTargetInfluences"){if(!t.geometry){Gt("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!t.geometry.morphAttributes){Gt("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}t.morphTargetDictionary[a]!==void 0&&(a=t.morphTargetDictionary[a])}l=this.BindingType.ArrayElement,this.resolvedProperty=r,this.propertyIndex=a}else r.fromArray!==void 0&&r.toArray!==void 0?(l=this.BindingType.HasFromToArray,this.resolvedProperty=r):Array.isArray(r)?(l=this.BindingType.EntireArray,this.resolvedProperty=r):this.propertyName=s;this.getValue=this.GetterByBindingType[l],this.setValue=this.SetterByBindingTypeAndVersioning[l][o]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};Fe.Composite=N0;Fe.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};Fe.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};Fe.prototype.GetterByBindingType=[Fe.prototype._getValue_direct,Fe.prototype._getValue_array,Fe.prototype._getValue_arrayElement,Fe.prototype._getValue_toArray];Fe.prototype.SetterByBindingTypeAndVersioning=[[Fe.prototype._setValue_direct,Fe.prototype._setValue_direct_setNeedsUpdate,Fe.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[Fe.prototype._setValue_array,Fe.prototype._setValue_array_setNeedsUpdate,Fe.prototype._setValue_array_setMatrixWorldNeedsUpdate],[Fe.prototype._setValue_arrayElement,Fe.prototype._setValue_arrayElement_setNeedsUpdate,Fe.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[Fe.prototype._setValue_fromArray,Fe.prototype._setValue_fromArray_setNeedsUpdate,Fe.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];hL=new Float32Array(1),W1=new Be,kc=class{constructor(t,n,i=0,s=1/0){this.ray=new Lc(t,n),this.near=i,this.far=s,this.camera=null,this.layers=new nl,this.params={Mesh:{},Line:{threshold:1},LOD:{},Points:{threshold:1},Sprite:{}}}set(t,n){this.ray.set(t,n)}setFromCamera(t,n){n.isPerspectiveCamera?(this.ray.origin.setFromMatrixPosition(n.matrixWorld),this.ray.direction.set(t.x,t.y,.5).unproject(n).sub(this.ray.origin).normalize(),this.camera=n):n.isOrthographicCamera?(this.ray.origin.set(t.x,t.y,n.projectionMatrix.elements[14]).unproject(n),this.ray.direction.set(0,0,-1).transformDirection(n.matrixWorld),this.camera=n):Gt("Raycaster: Unsupported camera type: "+n.type)}setFromXRController(t){return W1.identity().extractRotation(t.matrixWorld),this.ray.origin.setFromMatrixPosition(t.matrixWorld),this.ray.direction.set(0,0,-1).applyMatrix4(W1),this}intersectObject(t,n=!0,i=[]){return D0(t,this,i,n),i.sort(q1),i}intersectObjects(t,n=!0,i=[]){for(let s=0,a=t.length;s<a;s++)D0(t[s],this,i,n);return i.sort(q1),i}};pv=class pv{constructor(t,n,i,s){this.elements=[1,0,0,1],t!==void 0&&this.set(t,n,i,s)}identity(){return this.set(1,0,0,1),this}fromArray(t,n=0){for(let i=0;i<4;i++)this.elements[i]=t[i+n];return this}set(t,n,i,s){let a=this.elements;return a[0]=t,a[2]=n,a[1]=i,a[3]=s,this}};pv.prototype.isMatrix2=!0;L0=pv;typeof __THREE_DEVTOOLS__!="undefined"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"187"}}));typeof window!="undefined"&&(window.__THREE__?Ft("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="187")});function eE(){let e=null,t=!1,n=null,i=null;function s(a,r){i=e.requestAnimationFrame(s),n(a,r)}return{start:function(){t!==!0&&n!==null&&e!==null&&(i=e.requestAnimationFrame(s),t=!0)},stop:function(){e!==null&&e.cancelAnimationFrame(i),t=!1},setAnimationLoop:function(a){n=a},setContext:function(a){e=a}}}function s2(e){let t=new WeakMap;function n(o,l){let c=o.array,f=o.usage,p=c.byteLength,d=e.createBuffer();e.bindBuffer(l,d),e.bufferData(l,c,f),o.onUploadCallback();let h;if(c instanceof Float32Array)h=e.FLOAT;else if(typeof Float16Array!="undefined"&&c instanceof Float16Array)h=e.HALF_FLOAT;else if(c instanceof Uint16Array)o.isFloat16BufferAttribute?h=e.HALF_FLOAT:h=e.UNSIGNED_SHORT;else if(c instanceof Int16Array)h=e.SHORT;else if(c instanceof Uint32Array)h=e.UNSIGNED_INT;else if(c instanceof Int32Array)h=e.INT;else if(c instanceof Int8Array)h=e.BYTE;else if(c instanceof Uint8Array)h=e.UNSIGNED_BYTE;else if(c instanceof Uint8ClampedArray)h=e.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+c);return{buffer:d,type:h,bytesPerElement:c.BYTES_PER_ELEMENT,version:o.version,size:p}}function i(o,l,c){let f=l.array,p=l.updateRanges;if(e.bindBuffer(c,o),p.length===0)e.bufferSubData(c,0,f);else{p.sort((h,x)=>h.start-x.start);let d=0;for(let h=1;h<p.length;h++){let x=p[d],b=p[h];b.start<=x.start+x.count+1?x.count=Math.max(x.count,b.start+b.count-x.start):(++d,p[d]=b)}p.length=d+1;for(let h=0,x=p.length;h<x;h++){let b=p[h];e.bufferSubData(c,b.start*f.BYTES_PER_ELEMENT,f,b.start,b.count)}l.clearUpdateRanges()}l.onUploadCallback()}function s(o){return o.isInterleavedBufferAttribute&&(o=o.data),t.get(o)}function a(o){o.isInterleavedBufferAttribute&&(o=o.data);let l=t.get(o);l&&(e.deleteBuffer(l.buffer),t.delete(o))}function r(o,l){if(o.isInterleavedBufferAttribute&&(o=o.data),o.isGLBufferAttribute){let f=t.get(o);(!f||f.version<o.version)&&t.set(o,{buffer:o.buffer,type:o.type,bytesPerElement:o.elementSize,version:o.version});return}let c=t.get(o);if(c===void 0)t.set(o,n(o,l));else if(c.version<o.version){if(c.size!==o.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");i(c.buffer,o,l),c.version=o.version}}return{get:s,remove:a,update:r}}function zR(e,t,n,i,s,a){let r=new Zt(0),o=s===!0?0:1,l,c,f=null,p=0,d=null;function h(m){let _=m.isScene===!0?m.background:null;if(_&&_.isTexture){let y=m.backgroundBlurriness>0;_=t.get(_,y)}return _}function x(m){let _=!1,y=h(m);y===null?g(r,o):y&&y.isColor&&(g(y,1),_=!0);let T=e.xr.getEnvironmentBlendMode();T==="additive"?n.buffers.color.setClear(0,0,0,1,a):T==="alpha-blend"&&n.buffers.color.setClear(0,0,0,0,a),(e.autoClear||_)&&(n.buffers.depth.setTest(!0),n.buffers.depth.setMask(!0),n.buffers.color.setMask(!0),e.clear(e.autoClearColor,e.autoClearDepth,e.autoClearStencil))}function b(m,_){let y=h(_);y&&y.isCubeTexture?(c===void 0&&(c=new Rt(new Me(1,1,1),new _s({name:"BackgroundCubeMaterial",uniforms:Fr(Ss.backgroundCube.uniforms),vertexShader:Ss.backgroundCube.vertexShader,fragmentShader:Ss.backgroundCube.fragmentShader,side:Yn,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute("normal"),c.geometry.deleteAttribute("uv"),c.onBeforeRender=function(T,A,v){this.matrixWorld.copyPosition(v.matrixWorld)},Object.defineProperty(c.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),i.update(c)),c.material.uniforms.envMap.value=y,c.material.uniforms.backgroundBlurriness.value=_.backgroundBlurriness,c.material.uniforms.backgroundIntensity.value=_.backgroundIntensity,c.material.uniforms.backgroundRotation.value.setFromMatrix4(BR.makeRotationFromEuler(_.backgroundRotation)).transpose(),y.isRenderTargetTexture===!1&&c.material.uniforms.backgroundRotation.value.premultiply(nE),c.material.toneMapped=le.getTransfer(y.colorSpace)!==ge,(f!==y||p!==y.version||d!==e.toneMapping)&&(c.material.needsUpdate=!0,f=y,p=y.version,d=e.toneMapping),c.layers.enableAll(),m.unshift(c,c.geometry,c.material,0,0,null)):y&&y.isTexture&&(l===void 0&&(l=new Rt(new js(2,2),new _s({name:"BackgroundMaterial",uniforms:Fr(Ss.background.uniforms),vertexShader:Ss.background.vertexShader,fragmentShader:Ss.background.fragmentShader,side:Ka,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute("normal"),Object.defineProperty(l.material,"map",{get:function(){return this.uniforms.t2D.value}}),i.update(l)),l.material.uniforms.t2D.value=y,l.material.uniforms.backgroundIntensity.value=_.backgroundIntensity,l.material.toneMapped=le.getTransfer(y.colorSpace)!==ge,y.matrixAutoUpdate===!0&&y.updateMatrix(),l.material.uniforms.uvTransform.value.copy(y.matrix),(f!==y||p!==y.version||d!==e.toneMapping)&&(l.material.needsUpdate=!0,f=y,p=y.version,d=e.toneMapping),l.layers.enableAll(),m.unshift(l,l.geometry,l.material,0,0,null))}function g(m,_){m.getRGB(Fh,rv(e)),n.buffers.color.setClear(Fh.r,Fh.g,Fh.b,_,a)}function u(){c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0),l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0)}return{getClearColor:function(){return r},setClearColor:function(m,_=1){r.set(m),o=_,g(r,o)},getClearAlpha:function(){return o},setClearAlpha:function(m){o=m,g(r,o)},render:x,addToRenderList:b,dispose:u}}function HR(e,t){let n=e.getParameter(e.MAX_VERTEX_ATTRIBS),i={},s=d(null),a=s,r=!1;function o(L,F,P,N,z){let W=!1,X=p(L,N,P,F);a!==X&&(a=X,c(a.object)),W=h(L,N,P,z),W&&x(L,N,P,z),z!==null&&t.update(z,e.ELEMENT_ARRAY_BUFFER),(W||r)&&(r=!1,y(L,F,P,N),z!==null&&e.bindBuffer(e.ELEMENT_ARRAY_BUFFER,t.get(z).buffer))}function l(){return e.createVertexArray()}function c(L){return e.bindVertexArray(L)}function f(L){return e.deleteVertexArray(L)}function p(L,F,P,N){let z=N.wireframe===!0,W=i[F.id];W===void 0&&(W={},i[F.id]=W);let X=L.isInstancedMesh===!0?L.id:0,it=W[X];it===void 0&&(it={},W[X]=it);let Y=it[P.id];Y===void 0&&(Y={},it[P.id]=Y);let et=Y[z];return et===void 0&&(et=d(l()),Y[z]=et),et}function d(L){let F=[],P=[],N=[];for(let z=0;z<n;z++)F[z]=0,P[z]=0,N[z]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:F,enabledAttributes:P,attributeDivisors:N,object:L,attributes:{},index:null}}function h(L,F,P,N){let z=a.attributes,W=F.attributes,X=0,it=P.getAttributes();for(let Y in it)if(it[Y].location>=0){let st=z[Y],St=W[Y];if(St===void 0&&(Y==="instanceMatrix"&&L.instanceMatrix&&(St=L.instanceMatrix),Y==="instanceColor"&&L.instanceColor&&(St=L.instanceColor)),st===void 0||st.attribute!==St||St&&st.data!==St.data)return!0;X++}return a.attributesNum!==X||a.index!==N}function x(L,F,P,N){let z={},W=F.attributes,X=0,it=P.getAttributes();for(let Y in it)if(it[Y].location>=0){let st=W[Y];st===void 0&&(Y==="instanceMatrix"&&L.instanceMatrix&&(st=L.instanceMatrix),Y==="instanceColor"&&L.instanceColor&&(st=L.instanceColor));let St={};St.attribute=st,st&&st.data&&(St.data=st.data),z[Y]=St,X++}a.attributes=z,a.attributesNum=X,a.index=N}function b(){let L=a.newAttributes;for(let F=0,P=L.length;F<P;F++)L[F]=0}function g(L){u(L,0)}function u(L,F){let P=a.newAttributes,N=a.enabledAttributes,z=a.attributeDivisors;P[L]=1,N[L]===0&&(e.enableVertexAttribArray(L),N[L]=1),z[L]!==F&&(e.vertexAttribDivisor(L,F),z[L]=F)}function m(){let L=a.newAttributes,F=a.enabledAttributes;for(let P=0,N=F.length;P<N;P++)F[P]!==L[P]&&(e.disableVertexAttribArray(P),F[P]=0)}function _(L,F,P,N,z,W,X){X===!0?e.vertexAttribIPointer(L,F,P,z,W):e.vertexAttribPointer(L,F,P,N,z,W)}function y(L,F,P,N){b();let z=N.attributes,W=P.getAttributes(),X=F.defaultAttributeValues;for(let it in W){let Y=W[it];if(Y.location>=0){let et=z[it];if(et===void 0&&(it==="instanceMatrix"&&L.instanceMatrix&&(et=L.instanceMatrix),it==="instanceColor"&&L.instanceColor&&(et=L.instanceColor)),et!==void 0){let st=et.normalized,St=et.itemSize,Pt=t.get(et);if(Pt===void 0)continue;let Q=Pt.buffer,ht=Pt.type,_t=Pt.bytesPerElement,Nt=ht===e.INT||ht===e.UNSIGNED_INT||et.gpuType===th;if(et.isInterleavedBufferAttribute){let pt=et.data,Bt=pt.isInterleavedBuffer===!0?pt.stride:pt.itemSize,Re=et.offset;if(pt.isInstancedInterleavedBuffer||pt.isInstancedBufferAttribute){for(let Ut=0;Ut<Y.locationSize;Ut++)u(Y.location+Ut,pt.meshPerAttribute);L.isInstancedMesh!==!0&&N._maxInstanceCount===void 0&&(N._maxInstanceCount=pt.meshPerAttribute*pt.count)}else for(let Ut=0;Ut<Y.locationSize;Ut++)g(Y.location+Ut);e.bindBuffer(e.ARRAY_BUFFER,Q);for(let Ut=0;Ut<Y.locationSize;Ut++)_(Y.location+Ut,St/Y.locationSize,ht,st,Bt*_t,(Re+St/Y.locationSize*Ut)*_t,Nt)}else{if(et.isInstancedBufferAttribute){for(let pt=0;pt<Y.locationSize;pt++)u(Y.location+pt,et.meshPerAttribute);L.isInstancedMesh!==!0&&N._maxInstanceCount===void 0&&(N._maxInstanceCount=et.meshPerAttribute*et.count)}else for(let pt=0;pt<Y.locationSize;pt++)g(Y.location+pt);e.bindBuffer(e.ARRAY_BUFFER,Q);for(let pt=0;pt<Y.locationSize;pt++)_(Y.location+pt,St/Y.locationSize,ht,st,St*_t,St/Y.locationSize*pt*_t,Nt)}}else if(X!==void 0){let st=X[it];if(st!==void 0)switch(st.length){case 2:e.vertexAttrib2fv(Y.location,st);break;case 3:e.vertexAttrib3fv(Y.location,st);break;case 4:e.vertexAttrib4fv(Y.location,st);break;default:e.vertexAttrib1fv(Y.location,st)}}}}m()}function T(){D();for(let L in i){let F=i[L];for(let P in F){let N=F[P];for(let z in N){let W=N[z];for(let X in W)f(W[X].object),delete W[X];delete N[z]}}delete i[L]}}function A(L){if(i[L.id]===void 0)return;let F=i[L.id];for(let P in F){let N=F[P];for(let z in N){let W=N[z];for(let X in W)f(W[X].object),delete W[X];delete N[z]}}delete i[L.id]}function v(L){for(let F in i){let P=i[F];for(let N in P){let z=P[N];if(z[L.id]===void 0)continue;let W=z[L.id];for(let X in W)f(W[X].object),delete W[X];delete z[L.id]}}}function S(L){for(let F in i){let P=i[F],N=L.isInstancedMesh===!0?L.id:0,z=P[N];if(z!==void 0){for(let W in z){let X=z[W];for(let it in X)f(X[it].object),delete X[it];delete z[W]}delete P[N],Object.keys(P).length===0&&delete i[F]}}}function D(){C(),r=!0,a!==s&&(a=s,c(a.object))}function C(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:o,reset:D,resetDefaultState:C,dispose:T,releaseStatesOfGeometry:A,releaseStatesOfObject:S,releaseStatesOfProgram:v,initAttributes:b,enableAttribute:g,disableUnusedAttributes:m}}function GR(e,t,n){let i;function s(l){i=l}function a(l,c){e.drawArrays(i,l,c),n.update(c,i,1)}function r(l,c,f){f!==0&&(e.drawArraysInstanced(i,l,c,f),n.update(c,i,f))}function o(l,c,f){if(f===0)return;t.get("WEBGL_multi_draw").multiDrawArraysWEBGL(i,l,0,c,0,f);let d=0;for(let h=0;h<f;h++)d+=c[h];n.update(d,i,1)}this.setMode=s,this.render=a,this.renderInstances=r,this.renderMultiDraw=o}function kR(e,t,n,i){let s;function a(){if(s!==void 0)return s;if(t.has("EXT_texture_filter_anisotropic")===!0){let v=t.get("EXT_texture_filter_anisotropic");s=e.getParameter(v.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function r(v){return!(v!==Qi&&i.convert(v)!==e.getParameter(e.IMPLEMENTATION_COLOR_READ_FORMAT))}function o(v){let S=v===Ji&&(t.has("EXT_color_buffer_half_float")||t.has("EXT_color_buffer_float"));return!(v!==ni&&v!==Ki&&!S&&i.convert(v)!==e.getParameter(e.IMPLEMENTATION_COLOR_READ_TYPE))}function l(v){if(v==="highp"){if(e.getShaderPrecisionFormat(e.VERTEX_SHADER,e.HIGH_FLOAT).precision>0&&e.getShaderPrecisionFormat(e.FRAGMENT_SHADER,e.HIGH_FLOAT).precision>0)return"highp";v="mediump"}return v==="mediump"&&e.getShaderPrecisionFormat(e.VERTEX_SHADER,e.MEDIUM_FLOAT).precision>0&&e.getShaderPrecisionFormat(e.FRAGMENT_SHADER,e.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let c=n.precision!==void 0?n.precision:"highp",f=l(c);f!==c&&(Ft("WebGLRenderer:",c,"not supported, using",f,"instead."),c=f);let p=n.reversedDepthBuffer===!0&&t.has("EXT_clip_control"),d=n.logarithmicDepthBuffer===!0&&p===!1;n.reversedDepthBuffer===!0&&p===!1&&Ft("WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer."),n.logarithmicDepthBuffer===!0&&p===!0&&Ft("WebGLRenderer: Logarithmic depth buffer is ignored when reversed depth buffer is enabled.");let h=e.getParameter(e.MAX_TEXTURE_IMAGE_UNITS),x=e.getParameter(e.MAX_VERTEX_TEXTURE_IMAGE_UNITS),b=e.getParameter(e.MAX_TEXTURE_SIZE),g=e.getParameter(e.MAX_CUBE_MAP_TEXTURE_SIZE),u=e.getParameter(e.MAX_VERTEX_ATTRIBS),m=e.getParameter(e.MAX_VERTEX_UNIFORM_VECTORS),_=e.getParameter(e.MAX_VARYING_VECTORS),y=e.getParameter(e.MAX_FRAGMENT_UNIFORM_VECTORS),T=e.getParameter(e.MAX_SAMPLES),A=e.getParameter(e.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:a,getMaxPrecision:l,textureFormatReadable:r,textureTypeReadable:o,precision:c,logarithmicDepthBuffer:d,reversedDepthBuffer:p,maxTextures:h,maxVertexTextures:x,maxTextureSize:b,maxCubemapSize:g,maxAttributes:u,maxVertexUniforms:m,maxVaryings:_,maxFragmentUniforms:y,maxSamples:T,samples:A}}function VR(e){let t=this,n=null,i=0,s=!1,a=!1,r=new Yi,o=new kt,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(p,d){let h=p.length!==0||d||i!==0||s;return s=d,i=p.length,h},this.beginShadows=function(){a=!0,f(null)},this.endShadows=function(){a=!1},this.setGlobalState=function(p,d){n=f(p,d,0)},this.setState=function(p,d,h){let x=p.clippingPlanes,b=p.clipIntersection,g=p.clipShadows,u=e.get(p);if(!s||x===null||x.length===0||a&&!g)a?f(null):c();else{let m=a?0:i,_=m*4,y=u.clippingState||null;l.value=y,y=f(x,d,_,h);for(let T=0;T!==_;++T)y[T]=n[T];u.clippingState=y,this.numIntersection=b?this.numPlanes:0,this.numPlanes+=m}};function c(){l.value!==n&&(l.value=n,l.needsUpdate=i>0),t.numPlanes=i,t.numIntersection=0}function f(p,d,h,x){let b=p!==null?p.length:0,g=null;if(b!==0){if(g=l.value,x!==!0||g===null){let u=h+b*4,m=d.matrixWorldInverse;o.getNormalMatrix(m),(g===null||g.length<u)&&(g=new Float32Array(u));for(let _=0,y=h;_!==b;++_,y+=4)r.copy(p[_]).applyMatrix4(m,o),r.normal.toArray(g,y),g[y+3]=r.constant}l.value=g,l.needsUpdate=!0}return t.numPlanes=b,t.numIntersection=0,g}}function IM(e,t,n){return new eu(e,{minFilter:ta,generateMipmaps:t,type:Ji,colorSpace:wc,depthBuffer:n})}function nu(e,t,n){return new _s({name:e,uniforms:t,vertexShader:Qt.cube_vert,fragmentShader:n,side:Yn,blending:Or,depthTest:!1,depthWrite:!1})}function KR(){return nu("PMREMGGXConvolution",{envMap:{value:null},roughness:{value:0},lodBias:{value:0}},`

		#define GGX_SAMPLES ${iE}u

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
	`)}function JR(){return nu("PMREMGGXIntegration",{envMap:{value:null},roughness:{value:0},sourceLod:{value:0},sourceSize:{value:sE}},`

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
	`)}function QR(){return nu("PMREMSphericalGaussianBlur",{envMap:{value:null},sigma:{value:0}},`

		#define SAMPLES ${WR}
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
	`)}function PM(){return nu("PMREMEquirectangularToCubemap",{envMap:{value:null}},`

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
	`)}function FM(){return nu("PMREMCubemapToCubemap",{envMap:{value:null},flipEnvMap:{value:-1}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float flipEnvMap;

		void main() {

			gl_FragColor = vec4( textureCube( envMap, vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ) ).rgb, 1.0 );

		}
	`)}function jR(e){let t=new WeakMap,n=new WeakMap,i=null;function s(d,h=!1){return d==null?null:h?r(d):a(d)}function a(d){if(d&&d.isTexture){let h=d.mapping;if(h===Qf||h===jf)if(t.has(d)){let x=t.get(d).texture;return o(x,d.mapping)}else{let x=d.image;if(x&&x.height>0){let b=new eu(x.height);return b.fromEquirectangularTexture(e,d),t.set(d,b),d.addEventListener("dispose",c),o(b.texture,d.mapping)}else return null}}return d}function r(d){if(d&&d.isTexture&&d.isPMREMTexture!==!0){let h=d.mapping,x=h===Qf||h===jf,b=h===Ir||h===fl;if(x||b){let g=n.get(d),u=g!==void 0?g.texture.pmremVersion:0;if(d.isRenderTargetTexture&&d.pmremVersion!==u)return i===null&&(i=new zh(e)),g=x?i.fromEquirectangular(d,g):i.fromCubemap(d,g),g.texture.pmremVersion=d.pmremVersion,n.set(d,g),g.texture;if(g!==void 0)return g.texture;{let m=d.image;return x&&m&&m.height>0||b&&m&&l(m)?(i===null&&(i=new zh(e)),g=x?i.fromEquirectangular(d):i.fromCubemap(d),g.texture.pmremVersion=d.pmremVersion,n.set(d,g),d.addEventListener("dispose",f),g.texture):null}}}return d}function o(d,h){return h===Qf?d.mapping=Ir:h===jf&&(d.mapping=fl),d}function l(d){let h=0,x=6;for(let b=0;b<x;b++)d[b]!==void 0&&h++;return h===x}function c(d){let h=d.target;h.removeEventListener("dispose",c);let x=t.get(h);x!==void 0&&(t.delete(h),x.dispose())}function f(d){let h=d.target;h.removeEventListener("dispose",f);let x=n.get(h);x!==void 0&&(n.delete(h),x.dispose())}function p(){t=new WeakMap,n=new WeakMap,i!==null&&(i.dispose(),i=null)}return{get:s,dispose:p}}function $R(e){let t={};function n(i){if(t[i]!==void 0)return t[i];let s=e.getExtension(i);return t[i]=s,s}return{has:function(i){return n(i)!==null},init:function(){n("EXT_color_buffer_float"),n("WEBGL_clip_cull_distance"),n("OES_texture_float_linear"),n("EXT_color_buffer_half_float"),n("WEBGL_multisampled_render_to_texture"),n("WEBGL_render_shared_exponent")},get:function(i){let s=n(i);return s===null&&Nr("WebGLRenderer: "+i+" extension not supported."),s}}}function tN(e,t,n,i){let s={},a=new WeakMap,r=new FinalizationRegistry(x=>delete s[x]);function o(x){l(x.target)}function l(x){x.index!==null&&t.remove(x.index);for(let g in x.attributes)t.remove(x.attributes[g]);x.removeEventListener("dispose",o),delete s[x.id],r.unregister(x);let b=a.get(x);b&&(t.remove(b),a.delete(x)),i.releaseStatesOfGeometry(x),x.isInstancedBufferGeometry===!0&&delete x._maxInstanceCount,n.memory.geometries--}function c(x,b){return s[b.id]!==void 0||(b.addEventListener("dispose",o),s[b.id]=new WeakRef(b),r.register(b,b.id,b),n.memory.geometries++),b}function f(x){let b=x.attributes;for(let g in b)t.update(b[g],e.ARRAY_BUFFER)}function p(x){let b=x.index,g=x.attributes.position,u=0;if(g===void 0)return;let m=b!==null?b.array.length:g.array.length/3-1,_=g.count>=65535?Dc:Nc,y=new _(Math.ceil(m/3)*6,1),T=y.array;if(b!==null){let v=b.array;u=b.version;for(let S=0,D=0;S<m;S+=3){let C=v[S+0],L=v[S+1],F=v[S+2];T[D++]=C,T[D++]=L,T[D++]=L,T[D++]=F,T[D++]=F,T[D++]=C}}else{u=g.version;for(let v=0,S=0;v<m;v+=3){let D=v+0,C=v+1,L=v+2;T[S++]=D,T[S++]=C,T[S++]=C,T[S++]=L,T[S++]=L,T[S++]=D}}y.version=u;let A=a.get(x);A&&t.remove(A),a.set(x,y)}function d(x){let b=a.get(x);if(b){let g=x.index;g!==null&&b.version<g.version&&p(x)}else p(x);return a.get(x)}function h(){for(let x in s){let b=s[x].deref();b!==void 0&&l(b)}}return{get:c,update:f,getWireframeAttribute:d,dispose:h}}function eN(e,t,n){let i;function s(p){i=p}let a,r;function o(p){a=p.type,r=p.bytesPerElement}function l(p,d){e.drawElements(i,d,a,p*r),n.update(d,i,1)}function c(p,d,h){h!==0&&(e.drawElementsInstanced(i,d,a,p*r,h),n.update(d,i,h))}function f(p,d,h){if(h===0)return;t.get("WEBGL_multi_draw").multiDrawElementsWEBGL(i,d,0,a,p,0,h);let b=0;for(let g=0;g<h;g++)b+=d[g];n.update(b,i,1)}this.setMode=s,this.setIndex=o,this.render=l,this.renderInstances=c,this.renderMultiDraw=f}function nN(e){let t={geometries:0,textures:0},n={frame:0,calls:0,triangles:0,points:0,lines:0};function i(a,r,o){switch(n.calls++,r){case e.TRIANGLES:n.triangles+=o*(a/3);break;case e.LINES:n.lines+=o*(a/2);break;case e.LINE_STRIP:n.lines+=o*(a-1);break;case e.LINE_LOOP:n.lines+=o*a;break;case e.POINTS:n.points+=o*a;break;default:Gt("WebGLInfo: Unknown draw mode:",r);break}}function s(){n.calls=0,n.triangles=0,n.points=0,n.lines=0}return{memory:t,render:n,programs:null,autoReset:!0,reset:s,update:i}}function iN(e,t,n){let i=new WeakMap,s=new Ve;function a(r,o,l){let c=r.morphTargetInfluences,f=o.morphAttributes.position||o.morphAttributes.normal||o.morphAttributes.color,p=f!==void 0?f.length:0,d=i.get(o);if(d===void 0||d.count!==p){let D=function(){v.dispose(),i.delete(o),o.removeEventListener("dispose",D)};d!==void 0&&d.texture.dispose();let h=o.morphAttributes.position!==void 0,x=o.morphAttributes.normal!==void 0,b=o.morphAttributes.color!==void 0,g=o.morphAttributes.position||[],u=o.morphAttributes.normal||[],m=o.morphAttributes.color||[],_=0;h===!0&&(_=1),x===!0&&(_=2),b===!0&&(_=3);let y=o.attributes.position.count*_,T=1;y>t.maxTextureSize&&(T=Math.ceil(y/t.maxTextureSize),y=t.maxTextureSize);let A=new Float32Array(y*T*4*p),v=new Cc(A,y,T,p);v.type=Ki,v.needsUpdate=!0;let S=_*4;for(let C=0;C<p;C++){let L=g[C],F=u[C],P=m[C],N=y*T*4*C;for(let z=0;z<L.count;z++){let W=z*S;h===!0&&(s.fromBufferAttribute(L,z),A[N+W+0]=s.x,A[N+W+1]=s.y,A[N+W+2]=s.z,A[N+W+3]=0),x===!0&&(s.fromBufferAttribute(F,z),A[N+W+4]=s.x,A[N+W+5]=s.y,A[N+W+6]=s.z,A[N+W+7]=0),b===!0&&(s.fromBufferAttribute(P,z),A[N+W+8]=s.x,A[N+W+9]=s.y,A[N+W+10]=s.z,A[N+W+11]=P.itemSize===4?s.w:1)}}d={count:p,texture:v,size:new te(y,T)},i.set(o,d),o.addEventListener("dispose",D)}if(r.isInstancedMesh===!0&&r.morphTexture!==null)l.getUniforms().setValue(e,"morphTexture",r.morphTexture,n);else{let h=0;for(let b=0;b<c.length;b++)h+=c[b];let x=o.morphTargetsRelative?1:1-h;l.getUniforms().setValue(e,"morphTargetBaseInfluence",x),l.getUniforms().setValue(e,"morphTargetInfluences",c)}l.getUniforms().setValue(e,"morphTargetsTexture",d.texture,n),l.getUniforms().setValue(e,"morphTargetsTextureSize",d.size)}return{update:a}}function sN(e,t,n,i,s){let a=new WeakMap;function r(c){let f=s.render.frame,p=c.geometry,d=t.get(c,p);if(a.get(d)!==f&&(t.update(d),a.set(d,f)),c.isInstancedMesh&&(c.hasEventListener("dispose",l)===!1&&c.addEventListener("dispose",l),a.get(c)!==f&&(n.update(c.instanceMatrix,e.ARRAY_BUFFER),c.instanceColor!==null&&n.update(c.instanceColor,e.ARRAY_BUFFER),a.set(c,f))),c.isSkinnedMesh){let h=c.skeleton;a.get(h)!==f&&(h.update(),a.set(h,f))}return d}function o(){a=new WeakMap}function l(c){let f=c.target;f.removeEventListener("dispose",l),i.releaseStatesOfObject(f),n.remove(f.instanceMatrix),f.instanceColor!==null&&n.remove(f.instanceColor)}return{update:r,dispose:o}}function rN(e,t,n,i,s,a){let r=new xi(t,n,{type:e,depthBuffer:s,stencilBuffer:a,samples:i?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1}),o=null,l=null,c=null,f=new Ui;f.setAttribute("position",new ke([-1,3,0,-1,-1,0,3,-1,0],3)),f.setAttribute("uv",new ke([0,2,0,0,2,0],2));let p=new Uf({uniforms:{tDiffuse:{value:null}},vertexShader:`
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
			}`,depthTest:!1,depthWrite:!1}),d=new Rt(f,p),h=new Lr(-1,1,1,-1,0,1),x=null,b=null,g=!1,u,m=null,_=[],y=!1;this.setSize=function(T,A){r.setSize(T,A),o!==null&&o.setSize(T,A),l!==null&&l.setSize(T,A);for(let v=0;v<_.length;v++){let S=_[v];S.setSize&&S.setSize(T,A)}},this.setEffects=function(T){_=T,y=_.length>0&&_[0].isRenderPass===!0;let A=r.width,v=r.height;_.length>0&&o===null&&(o=new xi(A,v,{type:Ji,depthBuffer:!1,stencilBuffer:!1}),l=new xi(A,v,{type:Ji,depthBuffer:!1,stencilBuffer:!1}));let S=s===!0&&_.some(D=>D.needsDepthTexture===!0);S!==(r.depthTexture!==null)&&(S===!0&&c===null&&(c=new Qs(A,v),a===!0&&(c.format=ea,c.type=Pr)),r.dispose(),r.depthTexture=S?c:null,r.resolveDepthBuffer=S,r.storeMultisampledDepthBuffer=S);for(let D=0;D<_.length;D++){let C=_[D];C.setSize&&C.setSize(A,v),S&&C.needsDepthTexture===!0&&C.setDepthTexture&&C.setDepthTexture(c)}},this.begin=function(T,A){if(g||T.toneMapping===ys&&_.length===0)return!1;if(m=A,A!==null){let v=A.width,S=A.height;(r.width!==v||r.height!==S)&&this.setSize(v,S)}return y===!1&&T.setRenderTarget(r),u=T.toneMapping,T.toneMapping=ys,!0},this.hasRenderPass=function(){return y},this.end=function(T,A){T.toneMapping=u,g=!0;let v=r,S=o;for(let D=0;D<_.length;D++){let C=_[D];C.enabled!==!1&&(C.render(T,S,v,A),C.needsSwap!==!1&&(v=S,S=S===o?l:o))}if(x!==T.outputColorSpace||b!==T.toneMapping){x=T.outputColorSpace,b=T.toneMapping,p.defines={},le.getTransfer(x)===ge&&(p.defines.SRGB_TRANSFER="");let D=aN[b];D&&(p.defines[D]=""),p.needsUpdate=!0}p.uniforms.tDiffuse.value=v.texture,T.setRenderTarget(m),T.render(d,h),m=null,g=!1},this.isCompositing=function(){return g},this.dispose=function(){r.dispose(),o!==null&&o.dispose(),l!==null&&l.dispose(),f.dispose(),p.dispose()}}function ml(e,t,n){let i=e[0];if(i<=0||i>0)return e;let s=t*n,a=BM[s];if(a===void 0&&(a=new Float32Array(s),BM[s]=a),t!==0){i.toArray(a,0);for(let r=1,o=0;r!==t;++r)o+=n,e[r].toArray(a,o)}return a}function rn(e,t){if(e.length!==t.length)return!1;for(let n=0,i=e.length;n<i;n++)if(e[n]!==t[n])return!1;return!0}function on(e,t){for(let n=0,i=t.length;n<i;n++)e[n]=t[n]}function Gh(e,t){let n=zM[t];n===void 0&&(n=new Int32Array(t),zM[t]=n);for(let i=0;i!==t;++i)n[i]=e.allocateTextureUnit();return n}function oN(e,t){let n=this.cache;n[0]!==t&&(e.uniform1f(this.addr,t),n[0]=t)}function lN(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y)&&(e.uniform2f(this.addr,t.x,t.y),n[0]=t.x,n[1]=t.y);else{if(rn(n,t))return;e.uniform2fv(this.addr,t),on(n,t)}}function cN(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z)&&(e.uniform3f(this.addr,t.x,t.y,t.z),n[0]=t.x,n[1]=t.y,n[2]=t.z);else if(t.r!==void 0)(n[0]!==t.r||n[1]!==t.g||n[2]!==t.b)&&(e.uniform3f(this.addr,t.r,t.g,t.b),n[0]=t.r,n[1]=t.g,n[2]=t.b);else{if(rn(n,t))return;e.uniform3fv(this.addr,t),on(n,t)}}function uN(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z||n[3]!==t.w)&&(e.uniform4f(this.addr,t.x,t.y,t.z,t.w),n[0]=t.x,n[1]=t.y,n[2]=t.z,n[3]=t.w);else{if(rn(n,t))return;e.uniform4fv(this.addr,t),on(n,t)}}function dN(e,t){let n=this.cache,i=t.elements;if(i===void 0){if(rn(n,t))return;e.uniformMatrix2fv(this.addr,!1,t),on(n,t)}else{if(rn(n,i))return;kM.set(i),e.uniformMatrix2fv(this.addr,!1,kM),on(n,i)}}function fN(e,t){let n=this.cache,i=t.elements;if(i===void 0){if(rn(n,t))return;e.uniformMatrix3fv(this.addr,!1,t),on(n,t)}else{if(rn(n,i))return;GM.set(i),e.uniformMatrix3fv(this.addr,!1,GM),on(n,i)}}function hN(e,t){let n=this.cache,i=t.elements;if(i===void 0){if(rn(n,t))return;e.uniformMatrix4fv(this.addr,!1,t),on(n,t)}else{if(rn(n,i))return;HM.set(i),e.uniformMatrix4fv(this.addr,!1,HM),on(n,i)}}function pN(e,t){let n=this.cache;n[0]!==t&&(e.uniform1i(this.addr,t),n[0]=t)}function mN(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y)&&(e.uniform2i(this.addr,t.x,t.y),n[0]=t.x,n[1]=t.y);else{if(rn(n,t))return;e.uniform2iv(this.addr,t),on(n,t)}}function gN(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z)&&(e.uniform3i(this.addr,t.x,t.y,t.z),n[0]=t.x,n[1]=t.y,n[2]=t.z);else{if(rn(n,t))return;e.uniform3iv(this.addr,t),on(n,t)}}function vN(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z||n[3]!==t.w)&&(e.uniform4i(this.addr,t.x,t.y,t.z,t.w),n[0]=t.x,n[1]=t.y,n[2]=t.z,n[3]=t.w);else{if(rn(n,t))return;e.uniform4iv(this.addr,t),on(n,t)}}function xN(e,t){let n=this.cache;n[0]!==t&&(e.uniform1ui(this.addr,t),n[0]=t)}function _N(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y)&&(e.uniform2ui(this.addr,t.x,t.y),n[0]=t.x,n[1]=t.y);else{if(rn(n,t))return;e.uniform2uiv(this.addr,t),on(n,t)}}function yN(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z)&&(e.uniform3ui(this.addr,t.x,t.y,t.z),n[0]=t.x,n[1]=t.y,n[2]=t.z);else{if(rn(n,t))return;e.uniform3uiv(this.addr,t),on(n,t)}}function bN(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z||n[3]!==t.w)&&(e.uniform4ui(this.addr,t.x,t.y,t.z,t.w),n[0]=t.x,n[1]=t.y,n[2]=t.z,n[3]=t.w);else{if(rn(n,t))return;e.uniform4uiv(this.addr,t),on(n,t)}}function kh(e){return e.version===0&&(e.compareFunction=nv,e.needsUpdate=!0),e}function SN(e,t,n){let i=this.cache,s=n.allocateTextureUnit();i[0]!==s&&(e.uniform1i(this.addr,s),i[0]=s);let a;this.type===e.SAMPLER_2D_SHADOW?a=kh(rE):a=aE,n.setTexture2D(t||a,s)}function MN(e,t,n){let i=this.cache,s=n.allocateTextureUnit();i[0]!==s&&(e.uniform1i(this.addr,s),i[0]=s),n.setTexture3D(t||cE,s)}function EN(e,t,n){let i=this.cache,s=n.allocateTextureUnit();i[0]!==s&&(e.uniform1i(this.addr,s),i[0]=s);let a;this.type===e.SAMPLER_CUBE_SHADOW?a=kh(oE):a=uE,n.setTextureCube(t||a,s)}function wN(e,t,n){let i=this.cache,s=n.allocateTextureUnit();i[0]!==s&&(e.uniform1i(this.addr,s),i[0]=s),n.setTexture2DArray(t||lE,s)}function TN(e){switch(e){case 5126:return oN;case 35664:return lN;case 35665:return cN;case 35666:return uN;case 35674:return dN;case 35675:return fN;case 35676:return hN;case 5124:case 35670:return pN;case 35667:case 35671:return mN;case 35668:case 35672:return gN;case 35669:case 35673:return vN;case 5125:return xN;case 36294:return _N;case 36295:return yN;case 36296:return bN;case 35678:case 36198:case 36298:case 36306:case 35682:return SN;case 35679:case 36299:case 36307:return MN;case 35680:case 36300:case 36308:case 36293:return EN;case 36289:case 36303:case 36311:case 36292:return wN}}function AN(e,t){e.uniform1fv(this.addr,t)}function CN(e,t){let n=ml(t,this.size,2);e.uniform2fv(this.addr,n)}function RN(e,t){let n=ml(t,this.size,3);e.uniform3fv(this.addr,n)}function NN(e,t){let n=ml(t,this.size,4);e.uniform4fv(this.addr,n)}function DN(e,t){let n=ml(t,this.size,4);e.uniformMatrix2fv(this.addr,!1,n)}function LN(e,t){let n=ml(t,this.size,9);e.uniformMatrix3fv(this.addr,!1,n)}function ON(e,t){let n=ml(t,this.size,16);e.uniformMatrix4fv(this.addr,!1,n)}function UN(e,t){e.uniform1iv(this.addr,t)}function IN(e,t){e.uniform2iv(this.addr,t)}function PN(e,t){e.uniform3iv(this.addr,t)}function FN(e,t){e.uniform4iv(this.addr,t)}function BN(e,t){e.uniform1uiv(this.addr,t)}function zN(e,t){e.uniform2uiv(this.addr,t)}function HN(e,t){e.uniform3uiv(this.addr,t)}function GN(e,t){e.uniform4uiv(this.addr,t)}function kN(e,t,n){let i=this.cache,s=t.length,a=Gh(n,s);rn(i,a)||(e.uniform1iv(this.addr,a),on(i,a));let r;this.type===e.SAMPLER_2D_SHADOW?r=kh(rE):r=aE;for(let o=0;o!==s;++o)n.setTexture2D(t[o]||r,a[o])}function VN(e,t,n){let i=this.cache,s=t.length,a=Gh(n,s);rn(i,a)||(e.uniform1iv(this.addr,a),on(i,a));for(let r=0;r!==s;++r)n.setTexture3D(t[r]||cE,a[r])}function XN(e,t,n){let i=this.cache,s=t.length,a=Gh(n,s);rn(i,a)||(e.uniform1iv(this.addr,a),on(i,a));let r;this.type===e.SAMPLER_CUBE_SHADOW?r=kh(oE):r=uE;for(let o=0;o!==s;++o)n.setTextureCube(t[o]||r,a[o])}function WN(e,t,n){let i=this.cache,s=t.length,a=Gh(n,s);rn(i,a)||(e.uniform1iv(this.addr,a),on(i,a));for(let r=0;r!==s;++r)n.setTexture2DArray(t[r]||lE,a[r])}function qN(e){switch(e){case 5126:return AN;case 35664:return CN;case 35665:return RN;case 35666:return NN;case 35674:return DN;case 35675:return LN;case 35676:return ON;case 5124:case 35670:return UN;case 35667:case 35671:return IN;case 35668:case 35672:return PN;case 35669:case 35673:return FN;case 5125:return BN;case 36294:return zN;case 36295:return HN;case 36296:return GN;case 35678:case 36198:case 36298:case 36306:case 35682:return kN;case 35679:case 36299:case 36307:return VN;case 35680:case 36300:case 36308:case 36293:return XN;case 36289:case 36303:case 36311:case 36292:return WN}}function VM(e,t){e.seq.push(t),e.map[t.id]=t}function YN(e,t,n){let i=e.name,s=i.length;for(gv.lastIndex=0;;){let a=gv.exec(i),r=gv.lastIndex,o=a[1],l=a[2]==="]",c=a[3];if(l&&(o=o|0),c===void 0||c==="["&&r+2===s){VM(n,c===void 0?new xv(o,e,t):new _v(o,e,t));break}else{let p=n.map[o];p===void 0&&(p=new yv(o),VM(n,p)),n=p}}}function XM(e,t,n){let i=e.createShader(t);return e.shaderSource(i,n),e.compileShader(i),i}function JN(e,t){let n=e.split(`
`),i=[],s=Math.max(t-6,0),a=Math.min(t+6,n.length);for(let r=s;r<a;r++){let o=r+1;i.push(`${o===t?">":" "} ${o}: ${n[r]}`)}return i.join(`
`)}function QN(e){le._getMatrix(WM,le.workingColorSpace,e);let t=`mat3( ${WM.elements.map(n=>n.toFixed(4))} )`;switch(le.getTransfer(e)){case Tc:return[t,"LinearTransferOETF"];case ge:return[t,"sRGBTransferOETF"];default:return Ft("WebGLProgram: Unsupported color space: ",e),[t,"LinearTransferOETF"]}}function qM(e,t,n){let i=e.getShaderParameter(t,e.COMPILE_STATUS),a=(e.getShaderInfoLog(t)||"").trim();if(i&&a==="")return"";let r=/ERROR: 0:(\d+)/.exec(a);if(r){let o=parseInt(r[1]);return n.toUpperCase()+`

`+a+`

`+JN(e.getShaderSource(t),o)}else return a}function jN(e,t){let n=QN(t);return[`vec4 ${e}( vec4 value ) {`,`	return ${n[1]}( vec4( ${n[0]} * value.rgb, value.a ) );`,"}"].join(`
`)}function tD(e,t){let n=$N[t];return n===void 0?(Ft("WebGLProgram: Unsupported toneMapping:",t),"vec3 "+e+"( vec3 color ) { return LinearToneMapping( color ); }"):"vec3 "+e+"( vec3 color ) { return "+n+"ToneMapping( color ); }"}function eD(){le.getLuminanceCoefficients(Bh);let e=Bh.x.toFixed(4),t=Bh.y.toFixed(4),n=Bh.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${e}, ${t}, ${n} );`,"	return dot( weights, rgb );","}"].join(`
`)}function nD(e){return[e.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",e.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(tu).join(`
`)}function iD(e){let t=[];for(let n in e){let i=e[n];i!==!1&&t.push("#define "+n+" "+i)}return t.join(`
`)}function sD(e,t){let n={},i=e.getProgramParameter(t,e.ACTIVE_ATTRIBUTES);for(let s=0;s<i;s++){let a=e.getActiveAttrib(t,s),r=a.name,o=1;a.type===e.FLOAT_MAT2&&(o=2),a.type===e.FLOAT_MAT3&&(o=3),a.type===e.FLOAT_MAT4&&(o=4),n[r]={type:a.type,location:e.getAttribLocation(t,r),locationSize:o}}return n}function tu(e){return e!==""}function YM(e,t){let n=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return e.replace(/NUM_SUN_LIGHTS/g,t.numSunLights).replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,n).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,t.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows).replace(/NUM_LIGHT_PROBE_GRIDS/g,t.numLightProbeGrids)}function ZM(e,t){return e.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}function bv(e){return e.replace(aD,rD)}function rD(e,t){let n=Qt[t];if(n===void 0)throw new Error("THREE.WebGLProgram: Can not resolve #include <"+t+">");return bv(n)}function KM(e){return e.replace(oD,lD)}function lD(e,t,n,i){let s="";for(let a=parseInt(t);a<parseInt(n);a++)s+=i.replace(/\[\s*i\s*\]/g,"[ "+a+" ]").replace(/UNROLLED_LOOP_INDEX/g,a);return s}function JM(e){let t=`precision ${e.precision} float;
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
#define LOW_PRECISION`),t}function uD(e){return cD[e.shadowMapType]||"SHADOWMAP_TYPE_BASIC"}function fD(e){return e.envMap===!1?"ENVMAP_MODE_REFLECTION":dD[e.envMapMode]||"ENVMAP_MODE_REFLECTION"}function pD(e){return e.envMap===!1?"ENVMAP_BLENDING_NONE":hD[e.combine]||"ENVMAP_BLENDING_NONE"}function mD(e,t,n,i){let s=e.getContext(),a=n.defines,r=n.vertexShader,o=n.fragmentShader,l=uD(n),c=n.envMapPMREM===!0?"ENVMAP_TYPE_PMREM":"ENVMAP_TYPE_CUBE",f=fD(n),p=pD(n),d=nD(n),h=iD(a),x=s.createProgram(),b,g,u=n.glslVersion?"#version "+n.glslVersion+`
`:"";n.isRawShaderMaterial?(b=["#define SHADER_TYPE "+n.shaderType,"#define SHADER_NAME "+n.shaderName,h].filter(tu).join(`
`),b.length>0&&(b+=`
`),g=["#define SHADER_TYPE "+n.shaderType,"#define SHADER_NAME "+n.shaderName,h].filter(tu).join(`
`),g.length>0&&(g+=`
`)):(b=[JM(n),"#define SHADER_TYPE "+n.shaderType,"#define SHADER_NAME "+n.shaderName,h,n.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",n.batching?"#define USE_BATCHING":"",n.batchingColor?"#define USE_BATCHING_COLOR":"",n.instancing?"#define USE_INSTANCING":"",n.instancingColor?"#define USE_INSTANCING_COLOR":"",n.instancingMorph?"#define USE_INSTANCING_MORPH":"",n.useFog&&n.fog?"#define USE_FOG":"",n.useFog&&n.fogExp2?"#define FOG_EXP2":"",n.map?"#define USE_MAP":"",n.envMap?"#define USE_ENVMAP":"",n.envMap?"#define "+f:"",n.lightMap?"#define USE_LIGHTMAP":"",n.aoMap?"#define USE_AOMAP":"",n.bumpMap?"#define USE_BUMPMAP":"",n.normalMap?"#define USE_NORMALMAP":"",n.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",n.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",n.displacementMap?"#define USE_DISPLACEMENTMAP":"",n.emissiveMap?"#define USE_EMISSIVEMAP":"",n.anisotropy?"#define USE_ANISOTROPY":"",n.anisotropyMap?"#define USE_ANISOTROPYMAP":"",n.clearcoatMap?"#define USE_CLEARCOATMAP":"",n.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",n.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",n.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",n.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",n.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",n.specularMap?"#define USE_SPECULARMAP":"",n.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",n.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",n.roughnessMap?"#define USE_ROUGHNESSMAP":"",n.metalnessMap?"#define USE_METALNESSMAP":"",n.alphaMap?"#define USE_ALPHAMAP":"",n.alphaHash?"#define USE_ALPHAHASH":"",n.transmission?"#define USE_TRANSMISSION":"",n.transmissionMap?"#define USE_TRANSMISSIONMAP":"",n.thicknessMap?"#define USE_THICKNESSMAP":"",n.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",n.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",n.mapUv?"#define MAP_UV "+n.mapUv:"",n.alphaMapUv?"#define ALPHAMAP_UV "+n.alphaMapUv:"",n.lightMapUv?"#define LIGHTMAP_UV "+n.lightMapUv:"",n.aoMapUv?"#define AOMAP_UV "+n.aoMapUv:"",n.emissiveMapUv?"#define EMISSIVEMAP_UV "+n.emissiveMapUv:"",n.bumpMapUv?"#define BUMPMAP_UV "+n.bumpMapUv:"",n.normalMapUv?"#define NORMALMAP_UV "+n.normalMapUv:"",n.displacementMapUv?"#define DISPLACEMENTMAP_UV "+n.displacementMapUv:"",n.metalnessMapUv?"#define METALNESSMAP_UV "+n.metalnessMapUv:"",n.roughnessMapUv?"#define ROUGHNESSMAP_UV "+n.roughnessMapUv:"",n.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+n.anisotropyMapUv:"",n.clearcoatMapUv?"#define CLEARCOATMAP_UV "+n.clearcoatMapUv:"",n.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+n.clearcoatNormalMapUv:"",n.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+n.clearcoatRoughnessMapUv:"",n.diffuseRoughnessMapUv?"#define DIFFUSE_ROUGHNESSMAP_UV "+n.diffuseRoughnessMapUv:"",n.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+n.iridescenceMapUv:"",n.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+n.iridescenceThicknessMapUv:"",n.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+n.sheenColorMapUv:"",n.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+n.sheenRoughnessMapUv:"",n.specularMapUv?"#define SPECULARMAP_UV "+n.specularMapUv:"",n.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+n.specularColorMapUv:"",n.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+n.specularIntensityMapUv:"",n.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+n.transmissionMapUv:"",n.thicknessMapUv?"#define THICKNESSMAP_UV "+n.thicknessMapUv:"",n.vertexTangents&&n.flatShading===!1?"#define USE_TANGENT":"",n.vertexNormals?"#define HAS_NORMAL":"",n.vertexColors?"#define USE_COLOR":"",n.vertexAlphas?"#define USE_COLOR_ALPHA":"",n.vertexUv1s?"#define USE_UV1":"",n.vertexUv2s?"#define USE_UV2":"",n.vertexUv3s?"#define USE_UV3":"",n.pointsUvs?"#define USE_POINTS_UV":"",n.flatShading?"#define FLAT_SHADED":"",n.skinning?"#define USE_SKINNING":"",n.morphTargets?"#define USE_MORPHTARGETS":"",n.morphNormals&&n.flatShading===!1?"#define USE_MORPHNORMALS":"",n.morphColors?"#define USE_MORPHCOLORS":"",n.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+n.morphTextureStride:"",n.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+n.morphTargetsCount:"",n.doubleSided?"#define DOUBLE_SIDED":"",n.flipSided?"#define FLIP_SIDED":"",n.shadowMapEnabled?"#define USE_SHADOWMAP":"",n.shadowMapEnabled?"#define "+l:"",n.sizeAttenuation?"#define USE_SIZEATTENUATION":"",n.numLightProbes>0?"#define USE_LIGHT_PROBES":"",n.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",n.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(tu).join(`
`),g=[JM(n),"#define SHADER_TYPE "+n.shaderType,"#define SHADER_NAME "+n.shaderName,h,n.useFog&&n.fog?"#define USE_FOG":"",n.useFog&&n.fogExp2?"#define FOG_EXP2":"",n.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",n.map?"#define USE_MAP":"",n.matcap?"#define USE_MATCAP":"",n.envMap?"#define USE_ENVMAP":"",n.envMap?"#define "+c:"",n.envMap?"#define "+f:"",n.envMap?"#define "+p:"",n.envMapPMREM?"#define ENVMAP_MAX_LOD "+n.envMapMaxLod+".0":"",n.envMapPMREM?"#define ENVMAP_SIZE "+n.envMapSize+".0":"",n.lightMap?"#define USE_LIGHTMAP":"",n.aoMap?"#define USE_AOMAP":"",n.bumpMap?"#define USE_BUMPMAP":"",n.normalMap?"#define USE_NORMALMAP":"",n.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",n.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",n.packedNormalMap?"#define USE_PACKED_NORMALMAP":"",n.emissiveMap?"#define USE_EMISSIVEMAP":"",n.anisotropy?"#define USE_ANISOTROPY":"",n.anisotropyMap?"#define USE_ANISOTROPYMAP":"",n.clearcoat?"#define USE_CLEARCOAT":"",n.clearcoatMap?"#define USE_CLEARCOATMAP":"",n.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",n.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",n.diffuseRoughness?"#define USE_DIFFUSE_ROUGHNESS":"",n.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",n.dispersion?"#define USE_DISPERSION":"",n.retroreflection?"#define USE_RETROREFLECTION":"",n.iridescence?"#define USE_IRIDESCENCE":"",n.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",n.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",n.specularMap?"#define USE_SPECULARMAP":"",n.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",n.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",n.roughnessMap?"#define USE_ROUGHNESSMAP":"",n.metalnessMap?"#define USE_METALNESSMAP":"",n.alphaMap?"#define USE_ALPHAMAP":"",n.alphaTest?"#define USE_ALPHATEST":"",n.alphaHash?"#define USE_ALPHAHASH":"",n.sheen?"#define USE_SHEEN":"",n.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",n.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",n.transmission?"#define USE_TRANSMISSION":"",n.transmissionMap?"#define USE_TRANSMISSIONMAP":"",n.thicknessMap?"#define USE_THICKNESSMAP":"",n.vertexTangents&&n.flatShading===!1?"#define USE_TANGENT":"",n.vertexColors||n.instancingColor?"#define USE_COLOR":"",n.vertexAlphas||n.batchingColor?"#define USE_COLOR_ALPHA":"",n.vertexUv1s?"#define USE_UV1":"",n.vertexUv2s?"#define USE_UV2":"",n.vertexUv3s?"#define USE_UV3":"",n.pointsUvs?"#define USE_POINTS_UV":"",n.gradientMap?"#define USE_GRADIENTMAP":"",n.flatShading?"#define FLAT_SHADED":"",n.doubleSided?"#define DOUBLE_SIDED":"",n.flipSided?"#define FLIP_SIDED":"",n.shadowMapEnabled?"#define USE_SHADOWMAP":"",n.shadowMapEnabled?"#define "+l:"",n.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",n.numLightProbes>0?"#define USE_LIGHT_PROBES":"",n.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",n.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",n.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",n.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",n.toneMapping!==ys?"#define TONE_MAPPING":"",n.toneMapping!==ys?Qt.tonemapping_pars_fragment:"",n.toneMapping!==ys?tD("toneMapping",n.toneMapping):"",n.dithering?"#define DITHERING":"",n.opaque?"#define OPAQUE":"",Qt.colorspace_pars_fragment,jN("linearToOutputTexel",n.outputColorSpace),eD(),n.useDepthPacking?"#define DEPTH_PACKING "+n.depthPacking:"",`
`].filter(tu).join(`
`)),r=bv(r),r=YM(r,n),r=ZM(r,n),o=bv(o),o=YM(o,n),o=ZM(o,n),r=KM(r),o=KM(o),n.isRawShaderMaterial!==!0&&(u=`#version 300 es
`,b=[d,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+b,g=["#define varying in",n.glslVersion===iv?"":"layout(location = 0) out highp vec4 pc_fragColor;",n.glslVersion===iv?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+g);let m=u+b+r,_=u+g+o,y=XM(s,s.VERTEX_SHADER,m),T=XM(s,s.FRAGMENT_SHADER,_);s.attachShader(x,y),s.attachShader(x,T),n.index0AttributeName!==void 0?s.bindAttribLocation(x,0,n.index0AttributeName):n.hasPositionAttribute===!0&&s.bindAttribLocation(x,0,"position"),s.linkProgram(x);function A(C){if(e.debug.checkShaderErrors){let L=s.getProgramInfoLog(x)||"",F=s.getShaderInfoLog(y)||"",P=s.getShaderInfoLog(T)||"",N=L.trim(),z=F.trim(),W=P.trim(),X=!0,it=!0;if(s.getProgramParameter(x,s.LINK_STATUS)===!1)if(X=!1,typeof e.debug.onShaderError=="function")e.debug.onShaderError(s,x,y,T);else{let Y=qM(s,y,"vertex"),et=qM(s,T,"fragment");Gt("WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(x,s.VALIDATE_STATUS)+`

Material Name: `+C.name+`
Material Type: `+C.type+`

Program Info Log: `+N+`
`+Y+`
`+et)}else N!==""?Ft("WebGLProgram: Program Info Log:",N):(z===""||W==="")&&(it=!1);it&&(C.diagnostics={runnable:X,programLog:N,vertexShader:{log:z,prefix:b},fragmentShader:{log:W,prefix:g}})}s.deleteShader(y),s.deleteShader(T),v=new pl(s,x),S=sD(s,x)}let v;this.getUniforms=function(){return v===void 0&&A(this),v};let S;this.getAttributes=function(){return S===void 0&&A(this),S};let D=n.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return D===!1&&(D=s.getProgramParameter(x,ZN)),D},this.destroy=function(){i.releaseStatesOfProgram(this),s.deleteProgram(x),this.program=void 0},this.type=n.shaderType,this.name=n.shaderName,this.id=KN++,this.cacheKey=t,this.usedTimes=1,this.program=x,this.vertexShader=y,this.fragmentShader=T,this}function vD(e){return e===Ja||e===Jc||e===Qc}function xD(e,t,n,i,s,a){let r=new nl,o=new Sv,l=new Set,c=[],f=new Map,p=i.logarithmicDepthBuffer,d={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distance",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function h(v){return l.add(v),v===0?"uv":`uv${v}`}function x(v,S,D,C,L,F){let P=C.fog,N=L.geometry,z=v.isMeshStandardMaterial||v.isMeshLambertMaterial||v.isMeshPhongMaterial?C.environment:null,W=v.isMeshStandardMaterial||v.isMeshLambertMaterial&&!v.envMap||v.isMeshPhongMaterial&&!v.envMap,X=t.get(v.envMap||z,W),it=d[v.type],Y=i.precision;v.precision!==null&&(Y=i.getMaxPrecision(v.precision),Y!==v.precision&&Ft("WebGLProgram.getParameters:",v.precision,"not supported, using",Y,"instead."));let et=N.morphAttributes.position||N.morphAttributes.normal||N.morphAttributes.color,st=et!==void 0?et.length:0,St=0;N.morphAttributes.position!==void 0&&(St=1),N.morphAttributes.normal!==void 0&&(St=2),N.morphAttributes.color!==void 0&&(St=3);let Pt,Q,ht,_t;if(it){let vt=Ss[it];Pt=vt.vertexShader,Q=vt.fragmentShader}else{Pt=v.vertexShader,Q=v.fragmentShader;let vt=o.getVertexShaderStage(v),_e=o.getFragmentShaderStage(v);o.update(v,vt,_e),ht=vt.id,_t=_e.id}let Nt=e.getRenderTarget(),pt=e.state.buffers.depth.getReversed(),Bt=L.isInstancedMesh===!0,Re=L.isBatchedMesh===!0,Ut=!!v.map,Wt=!!v.matcap,ne=!!X,qt=ne&&X.isPMREMTexture===!0,Xe=!!v.aoMap,Ne=!!v.lightMap,We=!!v.bumpMap&&v.wireframe===!1,ve=!!v.normalMap,xn=!!v.displacementMap,De=!!v.emissiveMap,ln=!!v.metalnessMap,cn=!!v.roughnessMap,bt=v.anisotropy>0,U=v.clearcoat>0,zt=v.diffuseRoughness>0,xe=v.dispersion>0,we=v.retroreflectivity>0,nt=v.iridescence>0,jt=v.sheen>0,Mt=v.transmission>0,Dt=bt&&!!v.anisotropyMap,R=U&&!!v.clearcoatMap,M=U&&!!v.clearcoatNormalMap,B=U&&!!v.clearcoatRoughnessMap,at=zt&&!!v.diffuseRoughnessMap,j=nt&&!!v.iridescenceMap,ot=nt&&!!v.iridescenceThicknessMap,ut=jt&&!!v.sheenColorMap,K=jt&&!!v.sheenRoughnessMap,J=!!v.specularMap,ct=!!v.specularColorMap,O=!!v.specularIntensityMap,$=Mt&&!!v.transmissionMap,Z=Mt&&!!v.thicknessMap,ft=!!v.gradientMap,lt=!!v.alphaMap,dt=v.alphaTest>0,Lt=!!v.alphaHash,Jt=!!v.extensions,rt=ys;v.toneMapped&&(Nt===null||Nt.isXRRenderTarget===!0)&&(rt=e.toneMapping);let It=qt?X.isCompressedCubeTexture?X.image[0].mipmaps:X.mipmaps:null,Kt={shaderID:it,shaderType:v.type,shaderName:v.name,vertexShader:Pt,fragmentShader:Q,defines:v.defines,customVertexShaderID:ht,customFragmentShaderID:_t,isRawShaderMaterial:v.isRawShaderMaterial===!0,glslVersion:v.glslVersion,precision:Y,batching:Re,batchingColor:Re&&L._colorsTexture!==null,instancing:Bt,instancingColor:Bt&&L.instanceColor!==null,instancingMorph:Bt&&L.morphTexture!==null,outputColorSpace:Nt===null?e.outputColorSpace:Nt.isXRRenderTarget===!0?Nt.texture.colorSpace:le.workingColorSpace,alphaToCoverage:!!v.alphaToCoverage,map:Ut,matcap:Wt,envMap:ne,envMapMode:ne&&X.mapping,envMapPMREM:qt,envMapMaxLod:qt?It.length-1:null,envMapSize:qt?It[0].width:null,aoMap:Xe,lightMap:Ne,bumpMap:We,normalMap:ve,displacementMap:xn,emissiveMap:De,normalMapObjectSpace:ve&&v.normalMapType===vM,normalMapTangentSpace:ve&&v.normalMapType===Ph,packedNormalMap:ve&&v.normalMapType===Ph&&vD(v.normalMap.format),metalnessMap:ln,roughnessMap:cn,anisotropy:bt,anisotropyMap:Dt,clearcoat:U,clearcoatMap:R,clearcoatNormalMap:M,clearcoatRoughnessMap:B,diffuseRoughness:zt,diffuseRoughnessMap:at,dispersion:xe,retroreflection:we,iridescence:nt,iridescenceMap:j,iridescenceThicknessMap:ot,sheen:jt,sheenColorMap:ut,sheenRoughnessMap:K,specularMap:J,specularColorMap:ct,specularIntensityMap:O,transmission:Mt,transmissionMap:$,thicknessMap:Z,gradientMap:ft,opaque:v.transparent===!1&&v.blending===dl&&v.alphaToCoverage===!1,alphaMap:lt,alphaTest:dt,alphaHash:Lt,combine:v.combine,mapUv:Ut&&h(v.map.channel),aoMapUv:Xe&&h(v.aoMap.channel),lightMapUv:Ne&&h(v.lightMap.channel),bumpMapUv:We&&h(v.bumpMap.channel),normalMapUv:ve&&h(v.normalMap.channel),displacementMapUv:xn&&h(v.displacementMap.channel),emissiveMapUv:De&&h(v.emissiveMap.channel),metalnessMapUv:ln&&h(v.metalnessMap.channel),roughnessMapUv:cn&&h(v.roughnessMap.channel),anisotropyMapUv:Dt&&h(v.anisotropyMap.channel),clearcoatMapUv:R&&h(v.clearcoatMap.channel),clearcoatNormalMapUv:M&&h(v.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:B&&h(v.clearcoatRoughnessMap.channel),diffuseRoughnessMapUv:at&&h(v.diffuseRoughnessMap.channel),iridescenceMapUv:j&&h(v.iridescenceMap.channel),iridescenceThicknessMapUv:ot&&h(v.iridescenceThicknessMap.channel),sheenColorMapUv:ut&&h(v.sheenColorMap.channel),sheenRoughnessMapUv:K&&h(v.sheenRoughnessMap.channel),specularMapUv:J&&h(v.specularMap.channel),specularColorMapUv:ct&&h(v.specularColorMap.channel),specularIntensityMapUv:O&&h(v.specularIntensityMap.channel),transmissionMapUv:$&&h(v.transmissionMap.channel),thicknessMapUv:Z&&h(v.thicknessMap.channel),alphaMapUv:lt&&h(v.alphaMap.channel),vertexTangents:!!N.attributes.tangent&&(ve||bt),vertexNormals:!!N.attributes.normal,vertexColors:v.vertexColors,vertexAlphas:v.vertexColors===!0&&!!N.attributes.color&&N.attributes.color.itemSize===4,pointsUvs:L.isPoints===!0&&!!N.attributes.uv&&(Ut||lt),fog:!!P,useFog:v.fog===!0,fogExp2:!!P&&P.isFogExp2,flatShading:v.wireframe===!1&&(v.flatShading===!0||N.attributes.normal===void 0&&ve===!1&&(v.isMeshLambertMaterial||v.isMeshPhongMaterial||v.isMeshStandardMaterial||v.isMeshPhysicalMaterial)),sizeAttenuation:v.sizeAttenuation===!0,logarithmicDepthBuffer:p,reversedDepthBuffer:pt,skinning:L.isSkinnedMesh===!0,hasPositionAttribute:N.attributes.position!==void 0,morphTargets:N.morphAttributes.position!==void 0,morphNormals:N.morphAttributes.normal!==void 0,morphColors:N.morphAttributes.color!==void 0,morphTargetsCount:st,morphTextureStride:St,numSunLights:S.sun.length,numDirLights:S.directional.length,numPointLights:S.point.length,numSpotLights:S.spot.length,numSpotLightMaps:S.spotLightMap.length,numRectAreaLights:S.rectArea.length,numHemiLights:S.hemi.length,numSunLightShadows:S.sunShadowMap.length,numDirLightShadows:S.directionalShadowMap.length,numPointLightShadows:S.pointShadowMap.length,numSpotLightShadows:S.spotShadowMap.length,numSpotLightShadowsWithMaps:S.numSpotLightShadowsWithMaps,numLightProbes:S.numLightProbes,numLightProbeGrids:F.filter(vt=>vt.texture!==null).length,numClippingPlanes:a.numPlanes,numClipIntersection:a.numIntersection,dithering:v.dithering,shadowMapEnabled:e.shadowMap.enabled&&D.length>0,shadowMapType:e.shadowMap.type,toneMapping:rt,decodeVideoTexture:Ut&&v.map.isVideoTexture===!0&&le.getTransfer(v.map.colorSpace)===ge,decodeVideoTextureEmissive:De&&v.emissiveMap.isVideoTexture===!0&&le.getTransfer(v.emissiveMap.colorSpace)===ge,premultipliedAlpha:v.premultipliedAlpha,doubleSided:v.side===Ii,flipSided:v.side===Yn,useDepthPacking:v.depthPacking>=0,depthPacking:v.depthPacking||0,index0AttributeName:v.index0AttributeName,extensionClipCullDistance:Jt&&v.extensions.clipCullDistance===!0&&n.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(Jt&&v.extensions.multiDraw===!0||Re)&&n.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:n.has("KHR_parallel_shader_compile"),customProgramCacheKey:v.customProgramCacheKey()};return Kt.vertexUv1s=l.has(1),Kt.vertexUv2s=l.has(2),Kt.vertexUv3s=l.has(3),l.clear(),Kt}function b(v){let S=[];if(v.shaderID?S.push(v.shaderID):(S.push(v.customVertexShaderID),S.push(v.customFragmentShaderID)),v.defines!==void 0)for(let D in v.defines)S.push(D),S.push(v.defines[D]);return v.isRawShaderMaterial===!1&&(g(S,v),u(S,v),S.push(e.outputColorSpace)),S.push(v.customProgramCacheKey),S.join()}function g(v,S){v.push(S.precision),v.push(S.outputColorSpace),v.push(S.envMapMode),v.push(S.envMapPMREM),v.push(S.envMapMaxLod),v.push(S.envMapSize),v.push(S.mapUv),v.push(S.alphaMapUv),v.push(S.lightMapUv),v.push(S.aoMapUv),v.push(S.bumpMapUv),v.push(S.normalMapUv),v.push(S.displacementMapUv),v.push(S.emissiveMapUv),v.push(S.metalnessMapUv),v.push(S.roughnessMapUv),v.push(S.anisotropyMapUv),v.push(S.clearcoatMapUv),v.push(S.clearcoatNormalMapUv),v.push(S.clearcoatRoughnessMapUv),v.push(S.diffuseRoughnessMapUv),v.push(S.iridescenceMapUv),v.push(S.iridescenceThicknessMapUv),v.push(S.sheenColorMapUv),v.push(S.sheenRoughnessMapUv),v.push(S.specularMapUv),v.push(S.specularColorMapUv),v.push(S.specularIntensityMapUv),v.push(S.transmissionMapUv),v.push(S.thicknessMapUv),v.push(S.combine),v.push(S.fogExp2),v.push(S.sizeAttenuation),v.push(S.morphTargetsCount),v.push(S.numSunLights),v.push(S.numDirLights),v.push(S.numPointLights),v.push(S.numSpotLights),v.push(S.numSpotLightMaps),v.push(S.numHemiLights),v.push(S.numRectAreaLights),v.push(S.numSunLightShadows),v.push(S.numDirLightShadows),v.push(S.numPointLightShadows),v.push(S.numSpotLightShadows),v.push(S.numSpotLightShadowsWithMaps),v.push(S.numLightProbes),v.push(S.numLightProbeGrids),v.push(S.shadowMapType),v.push(S.toneMapping),v.push(S.numClippingPlanes),v.push(S.numClipIntersection),v.push(S.depthPacking)}function u(v,S){r.disableAll(),S.instancing&&r.enable(0),S.instancingColor&&r.enable(1),S.instancingMorph&&r.enable(2),S.matcap&&r.enable(3),S.envMap&&r.enable(4),S.normalMapObjectSpace&&r.enable(5),S.normalMapTangentSpace&&r.enable(6),S.clearcoat&&r.enable(7),S.iridescence&&r.enable(8),S.alphaTest&&r.enable(9),S.vertexColors&&r.enable(10),S.vertexAlphas&&r.enable(11),S.vertexUv1s&&r.enable(12),S.vertexUv2s&&r.enable(13),S.vertexUv3s&&r.enable(14),S.vertexTangents&&r.enable(15),S.anisotropy&&r.enable(16),S.alphaHash&&r.enable(17),S.batching&&r.enable(18),S.dispersion&&r.enable(19),S.retroreflection&&r.enable(24),S.diffuseRoughness&&r.enable(25),S.batchingColor&&r.enable(20),S.gradientMap&&r.enable(21),S.packedNormalMap&&r.enable(22),S.vertexNormals&&r.enable(23),v.push(r.mask),r.disableAll(),S.fog&&r.enable(0),S.useFog&&r.enable(1),S.flatShading&&r.enable(2),S.logarithmicDepthBuffer&&r.enable(3),S.reversedDepthBuffer&&r.enable(4),S.skinning&&r.enable(5),S.morphTargets&&r.enable(6),S.morphNormals&&r.enable(7),S.morphColors&&r.enable(8),S.premultipliedAlpha&&r.enable(9),S.shadowMapEnabled&&r.enable(10),S.doubleSided&&r.enable(11),S.flipSided&&r.enable(12),S.useDepthPacking&&r.enable(13),S.dithering&&r.enable(14),S.transmission&&r.enable(15),S.sheen&&r.enable(16),S.opaque&&r.enable(17),S.pointsUvs&&r.enable(18),S.decodeVideoTexture&&r.enable(19),S.decodeVideoTextureEmissive&&r.enable(20),S.alphaToCoverage&&r.enable(21),S.numLightProbeGrids>0&&r.enable(22),S.hasPositionAttribute&&r.enable(23),v.push(r.mask)}function m(v){let S=d[v.type],D;if(S){let C=Ss[S];D=DM.clone(C.uniforms)}else D=v.uniforms;return D}function _(v,S){let D=f.get(S);return D!==void 0?++D.usedTimes:(D=new mD(e,S,v,s),c.push(D),f.set(S,D)),D}function y(v){if(--v.usedTimes===0){let S=c.indexOf(v);c[S]=c[c.length-1],c.pop(),f.delete(v.cacheKey),v.destroy()}}function T(v){o.remove(v)}function A(){o.dispose()}return{getParameters:x,getProgramCacheKey:b,getUniforms:m,acquireProgram:_,releaseProgram:y,releaseShaderCache:T,programs:c,dispose:A}}function _D(){let e=new WeakMap;function t(r){return e.has(r)}function n(r){let o=e.get(r);return o===void 0&&(o={},e.set(r,o)),o}function i(r){e.delete(r)}function s(r,o,l){e.get(r)[o]=l}function a(){e=new WeakMap}return{has:t,get:n,remove:i,update:s,dispose:a}}function yD(e,t){return e.groupOrder!==t.groupOrder?e.groupOrder-t.groupOrder:e.renderOrder!==t.renderOrder?e.renderOrder-t.renderOrder:e.material.id!==t.material.id?e.material.id-t.material.id:e.materialVariant!==t.materialVariant?e.materialVariant-t.materialVariant:e.z!==t.z?e.z-t.z:e.id-t.id}function QM(e,t){return e.groupOrder!==t.groupOrder?e.groupOrder-t.groupOrder:e.renderOrder!==t.renderOrder?e.renderOrder-t.renderOrder:e.z!==t.z?t.z-e.z:e.id-t.id}function jM(){let e=[],t=0,n=[],i=[],s=[];function a(){t=0,n.length=0,i.length=0,s.length=0}function r(d){let h=0;return d.isInstancedMesh&&(h+=2),d.isSkinnedMesh&&(h+=1),h}function o(d,h,x,b,g,u){let m=e[t];return m===void 0?(m={id:d.id,object:d,geometry:h,material:x,materialVariant:r(d),groupOrder:b,renderOrder:d.renderOrder,z:g,group:u},e[t]=m):(m.id=d.id,m.object=d,m.geometry=h,m.material=x,m.materialVariant=r(d),m.groupOrder=b,m.renderOrder=d.renderOrder,m.z=g,m.group=u),t++,m}function l(d,h,x,b,g,u,m){m.reversedDepth===!0&&(g=-g);let _=o(d,h,x,b,g,u);x.transmission>0?i.push(_):x.transparent===!0?s.push(_):n.push(_)}function c(d,h,x,b,g,u){let m=o(d,h,x,b,g,u);x.transmission>0?i.unshift(m):x.transparent===!0?s.unshift(m):n.unshift(m)}function f(d,h){n.length>1&&n.sort(d||yD),i.length>1&&i.sort(h||QM),s.length>1&&s.sort(h||QM)}function p(){for(let d=t,h=e.length;d<h;d++){let x=e[d];if(x.id===null)break;x.id=null,x.object=null,x.geometry=null,x.material=null,x.group=null}}return{opaque:n,transmissive:i,transparent:s,init:a,push:l,unshift:c,finish:p,sort:f}}function bD(){let e=new WeakMap;function t(i,s){let a=e.get(i),r;return a===void 0?(r=new jM,e.set(i,[r])):s>=a.length?(r=new jM,a.push(r)):r=a[s],r}function n(){e=new WeakMap}return{get:t,dispose:n}}function SD(){let e={};return{get:function(t){if(e[t.id]!==void 0)return e[t.id];let n;switch(t.type){case"SunLight":case"DirectionalLight":n={direction:new V,color:new Zt};break;case"SpotLight":n={position:new V,direction:new V,color:new Zt,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":n={position:new V,color:new Zt,distance:0,decay:0};break;case"HemisphereLight":n={direction:new V,skyColor:new Zt,groundColor:new Zt};break;case"RectAreaLight":n={color:new Zt,position:new V,halfWidth:new V,halfHeight:new V};break}return e[t.id]=n,n}}}function MD(){let e={};return{get:function(t){if(e[t.id]!==void 0)return e[t.id];let n;switch(t.type){case"SunLight":case"DirectionalLight":n={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new te};break;case"SpotLight":n={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new te};break;case"PointLight":n={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new te,shadowCameraNear:1,shadowCameraFar:1e3};break}return e[t.id]=n,n}}}function wD(e,t){return(t.castShadow?2:0)-(e.castShadow?2:0)+(t.map?1:0)-(e.map?1:0)}function TD(e){let t=new SD,n=MD(),i={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let c=0;c<9;c++)i.probe.push(new V);let s=new V,a=new Be,r=new Be;function o(c){let f=0,p=0,d=0;for(let F=0;F<9;F++)i.probe[F].set(0,0,0);let h=0,x=0,b=0,g=0,u=0,m=0,_=0,y=0,T=0,A=0,v=0,S=0,D=0,C=0;c.sort(wD);for(let F=0,P=c.length;F<P;F++){let N=c[F],z=N.color,W=N.intensity,X=N.distance,it=null;if(N.shadow&&N.shadow.map&&(N.shadow.map.texture.format===Ja?it=N.shadow.map.texture:it=N.shadow.map.depthTexture||N.shadow.map.texture),N.isAmbientLight)f+=z.r*W,p+=z.g*W,d+=z.b*W;else if(N.isLightProbe){for(let Y=0;Y<9;Y++)i.probe[Y].addScaledVector(N.sh.coefficients[Y],W);C++}else if(N.isSunLight){let Y=t.get(N);if(Y.color.copy(N.color).multiplyScalar(N.intensity),N.castShadow){let et=N.shadow,st=n.get(N);st.shadowIntensity=et.intensity,st.shadowBias=et.bias,st.shadowNormalBias=et.normalBias,st.shadowRadius=et.radius,st.shadowMapSize.copy(et.mapSize).multiply(et.getFrameExtents()),i.sunShadow[x]=st,i.sunShadowMap[x]=it;let St=et.getViewportCount();for(let Pt=0;Pt<St;Pt++)i.sunShadowMatrix[b+Pt]=et.getMatrix(Pt),i.sunShadowCascade[b+Pt]=et._cascadeData[Pt];b+=St,x++}i.sun[h]=Y,h++}else if(N.isDirectionalLight){let Y=t.get(N);if(Y.color.copy(N.color).multiplyScalar(N.intensity),N.castShadow){let et=N.shadow,st=n.get(N);st.shadowIntensity=et.intensity,st.shadowBias=et.bias,st.shadowNormalBias=et.normalBias,st.shadowRadius=et.radius,st.shadowMapSize=et.mapSize,i.directionalShadow[g]=st,i.directionalShadowMap[g]=it,i.directionalShadowMatrix[g]=N.shadow.matrix,T++}i.directional[g]=Y,g++}else if(N.isSpotLight){let Y=t.get(N);Y.position.setFromMatrixPosition(N.matrixWorld),Y.color.copy(z).multiplyScalar(W),Y.distance=X,Y.coneCos=Math.cos(N.angle),Y.penumbraCos=Math.cos(N.angle*(1-N.penumbra)),Y.decay=N.decay,i.spot[m]=Y;let et=N.shadow;if(N.map&&(i.spotLightMap[S]=N.map,S++,et.updateMatrices(N),N.castShadow&&D++),i.spotLightMatrix[m]=et.matrix,N.castShadow){let st=n.get(N);st.shadowIntensity=et.intensity,st.shadowBias=et.bias,st.shadowNormalBias=et.normalBias,st.shadowRadius=et.radius,st.shadowMapSize=et.mapSize,i.spotShadow[m]=st,i.spotShadowMap[m]=it,v++}m++}else if(N.isRectAreaLight){let Y=t.get(N);Y.color.copy(z).multiplyScalar(W),Y.halfWidth.set(N.width*.5,0,0),Y.halfHeight.set(0,N.height*.5,0),i.rectArea[_]=Y,_++}else if(N.isPointLight){let Y=t.get(N);if(Y.color.copy(N.color).multiplyScalar(N.intensity),Y.distance=N.distance,Y.decay=N.decay,N.castShadow){let et=N.shadow,st=n.get(N);st.shadowIntensity=et.intensity,st.shadowBias=et.bias,st.shadowNormalBias=et.normalBias,st.shadowRadius=et.radius,st.shadowMapSize=et.mapSize,st.shadowCameraNear=et.camera.near,st.shadowCameraFar=et.camera.far,i.pointShadow[u]=st,i.pointShadowMap[u]=it,i.pointShadowMatrix[u]=N.shadow.matrix,A++}i.point[u]=Y,u++}else if(N.isHemisphereLight){let Y=t.get(N);Y.skyColor.copy(N.color).multiplyScalar(W),Y.groundColor.copy(N.groundColor).multiplyScalar(W),i.hemi[y]=Y,y++}}_>0&&(e.has("OES_texture_float_linear")===!0?(i.rectAreaLTC1=xt.LTC_FLOAT_1,i.rectAreaLTC2=xt.LTC_FLOAT_2):(i.rectAreaLTC1=xt.LTC_HALF_1,i.rectAreaLTC2=xt.LTC_HALF_2)),i.ambient[0]=f,i.ambient[1]=p,i.ambient[2]=d;let L=i.hash;(L.sunLength!==h||L.directionalLength!==g||L.pointLength!==u||L.spotLength!==m||L.rectAreaLength!==_||L.hemiLength!==y||L.numSunShadows!==x||L.numDirectionalShadows!==T||L.numPointShadows!==A||L.numSpotShadows!==v||L.numSpotMaps!==S||L.numLightProbes!==C)&&(i.sun.length=h,i.directional.length=g,i.spot.length=m,i.rectArea.length=_,i.point.length=u,i.hemi.length=y,i.sunShadow.length=x,i.sunShadowMap.length=x,i.sunShadowMatrix.length=b,i.sunShadowCascade.length=b,i.directionalShadow.length=T,i.directionalShadowMap.length=T,i.directionalShadowMatrix.length=T,i.pointShadow.length=A,i.pointShadowMap.length=A,i.pointShadowMatrix.length=A,i.spotShadow.length=v,i.spotShadowMap.length=v,i.spotLightMatrix.length=v+S-D,i.spotLightMap.length=S,i.numSpotLightShadowsWithMaps=D,i.numLightProbes=C,L.sunLength=h,L.directionalLength=g,L.pointLength=u,L.spotLength=m,L.rectAreaLength=_,L.hemiLength=y,L.numSunShadows=x,L.numDirectionalShadows=T,L.numPointShadows=A,L.numSpotShadows=v,L.numSpotMaps=S,L.numLightProbes=C,i.version=ED++)}function l(c,f){let p=0,d=0,h=0,x=0,b=0,g=0,u=f.matrixWorldInverse;for(let m=0,_=c.length;m<_;m++){let y=c[m];if(y.isSunLight){let T=i.sun[p];T.direction.setFromMatrixPosition(y.matrixWorld),T.direction.transformDirection(u),p++}else if(y.isDirectionalLight){let T=i.directional[d];T.direction.setFromMatrixPosition(y.matrixWorld),s.setFromMatrixPosition(y.target.matrixWorld),T.direction.sub(s),T.direction.transformDirection(u),d++}else if(y.isSpotLight){let T=i.spot[x];T.position.setFromMatrixPosition(y.matrixWorld),T.position.applyMatrix4(u),T.direction.setFromMatrixPosition(y.matrixWorld),s.setFromMatrixPosition(y.target.matrixWorld),T.direction.sub(s),T.direction.transformDirection(u),x++}else if(y.isRectAreaLight){let T=i.rectArea[b];T.position.setFromMatrixPosition(y.matrixWorld),T.position.applyMatrix4(u),r.identity(),a.copy(y.matrixWorld),a.premultiply(u),r.extractRotation(a),T.halfWidth.set(y.width*.5,0,0),T.halfHeight.set(0,y.height*.5,0),T.halfWidth.applyMatrix4(r),T.halfHeight.applyMatrix4(r),b++}else if(y.isPointLight){let T=i.point[h];T.position.setFromMatrixPosition(y.matrixWorld),T.position.applyMatrix4(u),h++}else if(y.isHemisphereLight){let T=i.hemi[g];T.direction.setFromMatrixPosition(y.matrixWorld),T.direction.transformDirection(u),g++}}}return{setup:o,setupView:l,state:i}}function $M(e){let t=new TD(e),n=[],i=[],s=[];function a(p){f.camera=p,n.length=0,i.length=0,s.length=0}function r(p){p.isLightProbeGrid?s.push(p):n.push(p)}function o(p){i.push(p)}function l(){t.setup(n),s.sort((p,d)=>p.priority-d.priority||p.id-d.id)}function c(p){t.setupView(n,p)}let f={lightsArray:n,shadowsArray:i,lightProbeGridArray:s,camera:null,lights:t,transmissionRenderTarget:{},textureUnits:0};return{init:a,state:f,setupLights:l,setupLightsView:c,pushLight:r,pushShadow:o}}function AD(e){let t=new WeakMap;function n(s,a=0){let r=t.get(s),o;return r===void 0?(o=new $M(e),t.set(s,[o])):a>=r.length?(o=new $M(e),r.push(o)):o=r[a],o}function i(){t=new WeakMap}return{get:n,dispose:i}}function LD(e,t,n){let i=new Wa,s=new te,a=new te,r=new Ve,o=new If,l=new Pf,c={},f=n.maxTextureSize,p={[Ka]:Yn,[Yn]:Ka,[Ii]:Ii},d=new _s({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new te},radius:{value:4}},vertexShader:CD,fragmentShader:RD}),h=d.clone();h.defines.HORIZONTAL_PASS=1;let x=new Ui;x.setAttribute("position",new gs(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let b=new Rt(x,d),g=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=Vc;let u=this.type;this.render=function(A,v,S){if(g.enabled===!1||g.autoUpdate===!1&&g.needsUpdate===!1||A.length===0)return;this.type===Jf&&(Ft("WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead."),this.type=Vc);let D=e.getRenderTarget(),C=e.getActiveCubeFace(),L=e.getActiveMipmapLevel(),F=e.state;F.setBlending(Or),F.buffers.depth.getReversed()===!0?F.buffers.color.setClear(0,0,0,0):F.buffers.color.setClear(1,1,1,1),F.buffers.depth.setTest(!0),F.setScissorTest(!1);let P=u!==this.type;P&&v.traverse(function(N){N.material&&(Array.isArray(N.material)?N.material.forEach(z=>z.needsUpdate=!0):N.material.needsUpdate=!0)});for(let N=0,z=A.length;N<z;N++){let W=A[N],X=W.shadow;if(X===void 0){Ft("WebGLShadowMap:",W,"has no shadow.");continue}if(X.autoUpdate===!1&&X.needsUpdate===!1)continue;s.copy(X.mapSize);let it=X.getFrameExtents();s.multiply(it),a.copy(X.mapSize),(s.x>f||s.y>f)&&(s.x>f&&(a.x=Math.floor(f/it.x),s.x=a.x*it.x,X.mapSize.x=a.x),s.y>f&&(a.y=Math.floor(f/it.y),s.y=a.y*it.y,X.mapSize.y=a.y));let Y=e.state.buffers.depth.getReversed();if(X.camera._reversedDepth=Y,X.map===null||P===!0){if(X.map!==null&&(X.map.depthTexture!==null&&(X.map.depthTexture.dispose(),X.map.depthTexture=null),X.map.dispose()),this.type===ul){if(W.isPointLight){Ft("WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.");continue}X.map=new xi(s.x,s.y,{format:Ja,type:Ji,minFilter:Xn,magFilter:Xn,generateMipmaps:!1}),X.map.texture.name=W.name+".shadowMap",X.map.depthTexture=new Qs(s.x,s.y,Ki),X.map.depthTexture.name=W.name+".shadowMapDepth",X.map.depthTexture.format=Ks,X.map.depthTexture.compareFunction=null,X.map.depthTexture.minFilter=vn,X.map.depthTexture.magFilter=vn}else W.isPointLight?(X.map=new eu(s.x),X.map.depthTexture=new Uc(s.x,Zi)):(X.map=new xi(s.x,s.y),X.map.depthTexture=new Qs(s.x,s.y,Zi)),X.map.depthTexture.name=W.name+".shadowMap",X.map.depthTexture.format=Ks,this.type===Vc?(X.map.depthTexture.compareFunction=Y?ev:tv,X.map.depthTexture.minFilter=Xn,X.map.depthTexture.magFilter=Xn):(X.map.depthTexture.compareFunction=null,X.map.depthTexture.minFilter=vn,X.map.depthTexture.magFilter=vn);X.camera.updateProjectionMatrix()}X.map.isWebGLCubeRenderTarget!==!0&&(X.map.width!==s.x||X.map.height!==s.y)&&X.map.setSize(s.x,s.y);let et=X.map.isWebGLCubeRenderTarget?6:X.getViewportCount();W.isPointLight!==!0&&X.updateMatrices(W,S);let st=(X.camera.layers.mask&4294967294)!==0?X.camera.layers:S.layers;for(let St=0;St<et;St++){let Pt=X.getCamera(St);if(W.isPointLight){let Q=X.camera,ht=X.matrix,_t=W.distance||Q.far;_t!==Q.far&&(Q.far=_t,Q.updateProjectionMatrix()),$c.setFromMatrixPosition(W.matrixWorld),Q.position.copy($c),vv.copy(Q.position),vv.add(ND[St]),Q.up.copy(DD[St]),Q.lookAt(vv),Q.updateMatrixWorld(),ht.makeTranslation(-$c.x,-$c.y,-$c.z),tE.multiplyMatrices(Q.projectionMatrix,Q.matrixWorldInverse),X._frustum.setFromProjectionMatrix(tE,Q.coordinateSystem,Q.reversedDepth)}if(X.map.isWebGLCubeRenderTarget)e.setRenderTarget(X.map,St),e.clear();else{St===0&&(e.setRenderTarget(X.map),e.clear());let Q=X.getViewport(St);r.set(a.x*Q.x,a.y*Q.y,a.x*Q.z,a.y*Q.w),F.viewport(r)}i=X.getFrustum(St),y(v,S,Pt,W,st,this.type)}X.isPointLightShadow!==!0&&this.type===ul&&m(X,S),X.needsUpdate=!1}u=this.type,g.needsUpdate=!1,e.setRenderTarget(D,C,L)};function m(A,v){let S=t.update(b);d.defines.VSM_SAMPLES!==A.blurSamples&&(d.defines.VSM_SAMPLES=A.blurSamples,h.defines.VSM_SAMPLES=A.blurSamples,d.needsUpdate=!0,h.needsUpdate=!0),A.mapPass===null?A.mapPass=new xi(s.x,s.y,{format:Ja,type:Ji}):(A.mapPass.width!==A.map.width||A.mapPass.height!==A.map.height)&&A.mapPass.setSize(A.map.width,A.map.height),d.uniforms.shadow_pass.value=A.map.depthTexture,d.uniforms.resolution.value.set(A.map.width,A.map.height),d.uniforms.radius.value=A.radius,e.setRenderTarget(A.mapPass),e.clear(),e.renderBufferDirect(v,null,S,d,b,null),h.uniforms.shadow_pass.value=A.mapPass.texture,h.uniforms.resolution.value.set(A.map.width,A.map.height),h.uniforms.radius.value=A.radius,e.setRenderTarget(A.map),e.clear(),e.renderBufferDirect(v,null,S,h,b,null)}function _(A,v,S,D){let C=null,L=S.isPointLight===!0?A.customDistanceMaterial:A.customDepthMaterial;if(L!==void 0)C=L;else if(C=S.isPointLight===!0?l:o,e.localClippingEnabled&&v.clipShadows===!0&&Array.isArray(v.clippingPlanes)&&v.clippingPlanes.length!==0||v.displacementMap&&v.displacementScale!==0||v.alphaMap&&v.alphaTest>0||v.map&&v.alphaTest>0||v.alphaToCoverage===!0){let F=C.uuid,P=v.uuid,N=c[F];N===void 0&&(N={},c[F]=N);let z=N[P];z===void 0&&(z=C.clone(),N[P]=z,v.addEventListener("dispose",T)),C=z}if(C.visible=v.visible,C.wireframe=v.wireframe,D===ul?C.side=v.shadowSide!==null?v.shadowSide:v.side:C.side=v.shadowSide!==null?v.shadowSide:p[v.side],C.alphaMap=v.alphaMap,C.alphaTest=v.alphaToCoverage===!0?.5:v.alphaTest,C.map=v.map,C.clipShadows=v.clipShadows,C.clippingPlanes=v.clippingPlanes,C.clipIntersection=v.clipIntersection,C.displacementMap=v.displacementMap,C.displacementScale=v.displacementScale,C.displacementBias=v.displacementBias,C.wireframeLinewidth=v.wireframeLinewidth,C.linewidth=v.linewidth,S.isPointLight===!0&&C.isMeshDistanceMaterial===!0){let F=e.properties.get(C);F.light=S}return C}function y(A,v,S,D,C,L){if(A.visible===!1)return;if(A.layers.test(C)&&(A.isMesh||A.isLine||A.isPoints)&&(A.castShadow||A.receiveShadow&&L===ul)&&(!A.frustumCulled||A.intersectsFrustum(i))){A.modelViewMatrix.multiplyMatrices(S.matrixWorldInverse,A.matrixWorld);let N=t.update(A),z=A.material;if(Array.isArray(z)){let W=N.groups;for(let X=0,it=W.length;X<it;X++){let Y=W[X],et=z[Y.materialIndex];if(et&&et.visible){let st=_(A,et,D,L);A.onBeforeShadow(e,A,v,S,N,st,Y),e.renderBufferDirect(S,null,N,st,A,Y),A.onAfterShadow(e,A,v,S,N,st,Y)}}}else if(z.visible){let W=_(A,z,D,L);A.onBeforeShadow(e,A,v,S,N,W,null),e.renderBufferDirect(S,null,N,W,A,null),A.onAfterShadow(e,A,v,S,N,W,null)}}let P=A.children;for(let N=0,z=P.length;N<z;N++)y(P[N],v,S,D,C,L)}function T(A){A.target.removeEventListener("dispose",T);for(let S in c){let D=c[S],C=A.target.uuid;C in D&&(D[C].dispose(),delete D[C])}}}function OD(e,t){function n(){let O=!1,$=new Ve,Z=null,ft=new Ve(0,0,0,0);return{setMask:function(lt){Z!==lt&&!O&&(e.colorMask(lt,lt,lt,lt),Z=lt)},setLocked:function(lt){O=lt},setClear:function(lt,dt,Lt,Jt,rt){rt===!0&&(lt*=Jt,dt*=Jt,Lt*=Jt),$.set(lt,dt,Lt,Jt),ft.equals($)===!1&&(e.clearColor(lt,dt,Lt,Jt),ft.copy($))},reset:function(){O=!1,Z=null,ft.set(-1,0,0,0)}}}function i(){let O=!1,$=!1,Z=null,ft=null,lt=null;return{setReversed:function(dt){if($!==dt){let Lt=t.get("EXT_clip_control");dt?Lt.clipControlEXT(Lt.LOWER_LEFT_EXT,Lt.ZERO_TO_ONE_EXT):Lt.clipControlEXT(Lt.LOWER_LEFT_EXT,Lt.NEGATIVE_ONE_TO_ONE_EXT),$=dt;let Jt=lt;lt=null,this.setClear(Jt)}},getReversed:function(){return $},setTest:function(dt){dt?pt(e.DEPTH_TEST):Bt(e.DEPTH_TEST)},setMask:function(dt){Z!==dt&&!O&&(e.depthMask(dt),Z=dt)},setFunc:function(dt){if($&&(dt=CM[dt]),ft!==dt){switch(dt){case _f:e.depthFunc(e.NEVER);break;case yf:e.depthFunc(e.ALWAYS);break;case bf:e.depthFunc(e.LESS);break;case jo:e.depthFunc(e.LEQUAL);break;case Sf:e.depthFunc(e.EQUAL);break;case Mf:e.depthFunc(e.GEQUAL);break;case Ef:e.depthFunc(e.GREATER);break;case wf:e.depthFunc(e.NOTEQUAL);break;default:e.depthFunc(e.LEQUAL)}ft=dt}},setLocked:function(dt){O=dt},setClear:function(dt){lt!==dt&&(lt=dt,$&&(dt=1-dt),e.clearDepth(dt))},reset:function(){O=!1,Z=null,ft=null,lt=null,$=!1}}}function s(){let O=!1,$=null,Z=null,ft=null,lt=null,dt=null,Lt=null,Jt=null,rt=null;return{setTest:function(It){O||(It?pt(e.STENCIL_TEST):Bt(e.STENCIL_TEST))},setMask:function(It){$!==It&&!O&&(e.stencilMask(It),$=It)},setFunc:function(It,Kt,vt){(Z!==It||ft!==Kt||lt!==vt)&&(e.stencilFunc(It,Kt,vt),Z=It,ft=Kt,lt=vt)},setOp:function(It,Kt,vt){(dt!==It||Lt!==Kt||Jt!==vt)&&(e.stencilOp(It,Kt,vt),dt=It,Lt=Kt,Jt=vt)},setLocked:function(It){O=It},setClear:function(It){rt!==It&&(e.clearStencil(It),rt=It)},reset:function(){O=!1,$=null,Z=null,ft=null,lt=null,dt=null,Lt=null,Jt=null,rt=null}}}let a=new n,r=new i,o=new s,l={},c=new WeakMap,f={},p={},d={},h=new WeakMap,x=[],b=null,g=!1,u=null,m=null,_=null,y=null,T=null,A=null,v=null,S=new Zt(0,0,0),D=0,C=!1,L=null,F=null,P=null,N=null,z=null,W=e.getParameter(e.MAX_COMBINED_TEXTURE_IMAGE_UNITS),X=!1,it=0,Y=e.getParameter(e.VERSION);Y.indexOf("WebGL")!==-1?(it=parseFloat(/^WebGL (\d)/.exec(Y)[1]),X=it>=1):Y.indexOf("OpenGL ES")!==-1&&(it=parseFloat(/^OpenGL ES (\d)/.exec(Y)[1]),X=it>=2);let et=null,st={},St=e.getParameter(e.SCISSOR_BOX),Pt=e.getParameter(e.VIEWPORT),Q=new Ve().fromArray(St),ht=new Ve().fromArray(Pt);function _t(O,$,Z,ft){let lt=new Uint8Array(4),dt=e.createTexture();e.bindTexture(O,dt),e.texParameteri(O,e.TEXTURE_MIN_FILTER,e.NEAREST),e.texParameteri(O,e.TEXTURE_MAG_FILTER,e.NEAREST);for(let Lt=0;Lt<Z;Lt++)O===e.TEXTURE_3D||O===e.TEXTURE_2D_ARRAY?e.texImage3D($,0,e.RGBA,1,1,ft,0,e.RGBA,e.UNSIGNED_BYTE,lt):e.texImage2D($+Lt,0,e.RGBA,1,1,0,e.RGBA,e.UNSIGNED_BYTE,lt);return dt}let Nt={};Nt[e.TEXTURE_2D]=_t(e.TEXTURE_2D,e.TEXTURE_2D,1),Nt[e.TEXTURE_CUBE_MAP]=_t(e.TEXTURE_CUBE_MAP,e.TEXTURE_CUBE_MAP_POSITIVE_X,6),Nt[e.TEXTURE_2D_ARRAY]=_t(e.TEXTURE_2D_ARRAY,e.TEXTURE_2D_ARRAY,1,1),Nt[e.TEXTURE_3D]=_t(e.TEXTURE_3D,e.TEXTURE_3D,1,1),a.setClear(0,0,0,1),r.setClear(1),o.setClear(0),pt(e.DEPTH_TEST),r.setFunc(jo),We(!1),ve(O0),pt(e.CULL_FACE),Xe(Or);function pt(O){f[O]!==!0&&(e.enable(O),f[O]=!0)}function Bt(O){f[O]!==!1&&(e.disable(O),f[O]=!1)}function Re(O,$){return d[O]!==$?(e.bindFramebuffer(O,$),d[O]=$,O===e.DRAW_FRAMEBUFFER&&(d[e.FRAMEBUFFER]=$),O===e.FRAMEBUFFER&&(d[e.DRAW_FRAMEBUFFER]=$),!0):!1}function Ut(O,$){let Z=x,ft=!1;if(O){Z=h.get($),Z===void 0&&(Z=[],h.set($,Z));let lt=O.textures;if(Z.length!==lt.length||Z[0]!==e.COLOR_ATTACHMENT0){for(let dt=0,Lt=lt.length;dt<Lt;dt++)Z[dt]=e.COLOR_ATTACHMENT0+dt;Z.length=lt.length,ft=!0}}else Z[0]!==e.BACK&&(Z[0]=e.BACK,ft=!0);ft&&e.drawBuffers(Z)}function Wt(O){return b!==O?(e.useProgram(O),b=O,!0):!1}let ne={[Ur]:e.FUNC_ADD,[J1]:e.FUNC_SUBTRACT,[Q1]:e.FUNC_REVERSE_SUBTRACT};ne[j1]=e.MIN,ne[$1]=e.MAX;let qt={[tM]:e.ZERO,[eM]:e.ONE,[nM]:e.SRC_COLOR,[F0]:e.SRC_ALPHA,[lM]:e.SRC_ALPHA_SATURATE,[rM]:e.DST_COLOR,[sM]:e.DST_ALPHA,[iM]:e.ONE_MINUS_SRC_COLOR,[B0]:e.ONE_MINUS_SRC_ALPHA,[oM]:e.ONE_MINUS_DST_COLOR,[aM]:e.ONE_MINUS_DST_ALPHA,[cM]:e.CONSTANT_COLOR,[uM]:e.ONE_MINUS_CONSTANT_COLOR,[dM]:e.CONSTANT_ALPHA,[fM]:e.ONE_MINUS_CONSTANT_ALPHA};function Xe(O,$,Z,ft,lt,dt,Lt,Jt,rt,It){if(O===Or){g===!0&&(Bt(e.BLEND),g=!1);return}if(g===!1&&(pt(e.BLEND),g=!0),O!==K1){if(O!==u||It!==C){if((m!==Ur||T!==Ur)&&(e.blendEquation(e.FUNC_ADD),m=Ur,T=Ur),It)switch(O){case dl:e.blendFuncSeparate(e.ONE,e.ONE_MINUS_SRC_ALPHA,e.ONE,e.ONE_MINUS_SRC_ALPHA);break;case U0:e.blendFunc(e.ONE,e.ONE);break;case I0:e.blendFuncSeparate(e.ZERO,e.ONE_MINUS_SRC_COLOR,e.ZERO,e.ONE);break;case P0:e.blendFuncSeparate(e.DST_COLOR,e.ONE_MINUS_SRC_ALPHA,e.ZERO,e.ONE);break;default:Gt("WebGLState: Invalid blending: ",O);break}else switch(O){case dl:e.blendFuncSeparate(e.SRC_ALPHA,e.ONE_MINUS_SRC_ALPHA,e.ONE,e.ONE_MINUS_SRC_ALPHA);break;case U0:e.blendFuncSeparate(e.SRC_ALPHA,e.ONE,e.ONE,e.ONE);break;case I0:Gt("WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case P0:Gt("WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:Gt("WebGLState: Invalid blending: ",O);break}_=null,y=null,A=null,v=null,S.set(0,0,0),D=0,u=O,C=It}return}lt=lt||$,dt=dt||Z,Lt=Lt||ft,($!==m||lt!==T)&&(e.blendEquationSeparate(ne[$],ne[lt]),m=$,T=lt),(Z!==_||ft!==y||dt!==A||Lt!==v)&&(e.blendFuncSeparate(qt[Z],qt[ft],qt[dt],qt[Lt]),_=Z,y=ft,A=dt,v=Lt),(Jt.equals(S)===!1||rt!==D)&&(e.blendColor(Jt.r,Jt.g,Jt.b,rt),S.copy(Jt),D=rt),u=O,C=!1}function Ne(O,$){O.side===Ii?Bt(e.CULL_FACE):pt(e.CULL_FACE);let Z=O.side===Yn;$&&(Z=!Z),We(Z),O.blending===dl&&O.transparent===!1?Xe(Or):Xe(O.blending,O.blendEquation,O.blendSrc,O.blendDst,O.blendEquationAlpha,O.blendSrcAlpha,O.blendDstAlpha,O.blendColor,O.blendAlpha,O.premultipliedAlpha),r.setFunc(O.depthFunc),r.setTest(O.depthTest),r.setMask(O.depthWrite),a.setMask(O.colorWrite);let ft=O.stencilWrite;o.setTest(ft),ft&&(o.setMask(O.stencilWriteMask),o.setFunc(O.stencilFunc,O.stencilRef,O.stencilFuncMask),o.setOp(O.stencilFail,O.stencilZFail,O.stencilZPass)),De(O.polygonOffset,O.polygonOffsetFactor,O.polygonOffsetUnits),O.alphaToCoverage===!0?pt(e.SAMPLE_ALPHA_TO_COVERAGE):Bt(e.SAMPLE_ALPHA_TO_COVERAGE)}function We(O){L!==O&&(O?e.frontFace(e.CW):e.frontFace(e.CCW),L=O)}function ve(O){O!==Y1?(pt(e.CULL_FACE),O!==F&&(O===O0?e.cullFace(e.BACK):O===Z1?e.cullFace(e.FRONT):e.cullFace(e.FRONT_AND_BACK))):Bt(e.CULL_FACE),F=O}function xn(O){O!==P&&(X&&e.lineWidth(O),P=O)}function De(O,$,Z){O?(pt(e.POLYGON_OFFSET_FILL),(N!==$||z!==Z)&&(N=$,z=Z,r.getReversed()&&($=-$,Z=-Z),e.polygonOffset($,Z))):Bt(e.POLYGON_OFFSET_FILL)}function ln(O){O?pt(e.SCISSOR_TEST):Bt(e.SCISSOR_TEST)}function cn(O){O===void 0&&(O=e.TEXTURE0+W-1),et!==O&&(e.activeTexture(O),et=O)}function bt(O,$,Z){Z===void 0&&(et===null?Z=e.TEXTURE0+W-1:Z=et);let ft=st[Z];ft===void 0&&(ft={type:void 0,texture:void 0},st[Z]=ft),(ft.type!==O||ft.texture!==$)&&(et!==Z&&(e.activeTexture(Z),et=Z),e.bindTexture(O,$||Nt[O]),ft.type=O,ft.texture=$)}function U(){let O=st[et];O!==void 0&&O.type!==void 0&&(e.bindTexture(O.type,null),O.type=void 0,O.texture=void 0)}function zt(){try{e.compressedTexImage2D(...arguments)}catch(O){Gt("WebGLState:",O)}}function xe(){try{e.compressedTexImage3D(...arguments)}catch(O){Gt("WebGLState:",O)}}function we(){try{e.texSubImage2D(...arguments)}catch(O){Gt("WebGLState:",O)}}function nt(){try{e.texSubImage3D(...arguments)}catch(O){Gt("WebGLState:",O)}}function jt(){try{e.compressedTexSubImage2D(...arguments)}catch(O){Gt("WebGLState:",O)}}function Mt(){try{e.compressedTexSubImage3D(...arguments)}catch(O){Gt("WebGLState:",O)}}function Dt(){try{e.texStorage2D(...arguments)}catch(O){Gt("WebGLState:",O)}}function R(){try{e.texStorage3D(...arguments)}catch(O){Gt("WebGLState:",O)}}function M(){try{e.texImage2D(...arguments)}catch(O){Gt("WebGLState:",O)}}function B(){try{e.texImage3D(...arguments)}catch(O){Gt("WebGLState:",O)}}function at(O){return p[O]!==void 0?p[O]:e.getParameter(O)}function j(O,$){p[O]!==$&&(e.pixelStorei(O,$),p[O]=$)}function ot(O){Q.equals(O)===!1&&(e.scissor(O.x,O.y,O.z,O.w),Q.copy(O))}function ut(O){ht.equals(O)===!1&&(e.viewport(O.x,O.y,O.z,O.w),ht.copy(O))}function K(O,$){let Z=c.get($);Z===void 0&&(Z=new WeakMap,c.set($,Z));let ft=Z.get(O);ft===void 0&&(ft=e.getUniformBlockIndex($,O.name),e.uniformBlockBinding($,ft,ft),Z.set(O,ft))}function J(O,$,Z){let lt=c.get($).get(O);l[lt]!==Z&&(e.bindBufferBase(e.UNIFORM_BUFFER,lt,Z),l[lt]=Z)}function ct(){e.disable(e.BLEND),e.disable(e.CULL_FACE),e.disable(e.DEPTH_TEST),e.disable(e.POLYGON_OFFSET_FILL),e.disable(e.SCISSOR_TEST),e.disable(e.STENCIL_TEST),e.disable(e.SAMPLE_ALPHA_TO_COVERAGE),e.blendEquation(e.FUNC_ADD),e.blendFunc(e.ONE,e.ZERO),e.blendFuncSeparate(e.ONE,e.ZERO,e.ONE,e.ZERO),e.blendColor(0,0,0,0),e.colorMask(!0,!0,!0,!0),e.clearColor(0,0,0,0),e.depthMask(!0),e.depthFunc(e.LESS),r.setReversed(!1),e.clearDepth(1),e.stencilMask(4294967295),e.stencilFunc(e.ALWAYS,0,4294967295),e.stencilOp(e.KEEP,e.KEEP,e.KEEP),e.clearStencil(0),e.cullFace(e.BACK),e.frontFace(e.CCW),e.polygonOffset(0,0),e.activeTexture(e.TEXTURE0),e.bindFramebuffer(e.FRAMEBUFFER,null),e.bindFramebuffer(e.DRAW_FRAMEBUFFER,null),e.bindFramebuffer(e.READ_FRAMEBUFFER,null),e.useProgram(null),e.lineWidth(1),e.scissor(0,0,e.canvas.width,e.canvas.height),e.viewport(0,0,e.canvas.width,e.canvas.height),e.pixelStorei(e.PACK_ALIGNMENT,4),e.pixelStorei(e.UNPACK_ALIGNMENT,4),e.pixelStorei(e.UNPACK_FLIP_Y_WEBGL,!1),e.pixelStorei(e.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),e.pixelStorei(e.UNPACK_COLORSPACE_CONVERSION_WEBGL,e.BROWSER_DEFAULT_WEBGL),e.pixelStorei(e.PACK_ROW_LENGTH,0),e.pixelStorei(e.PACK_SKIP_PIXELS,0),e.pixelStorei(e.PACK_SKIP_ROWS,0),e.pixelStorei(e.UNPACK_ROW_LENGTH,0),e.pixelStorei(e.UNPACK_IMAGE_HEIGHT,0),e.pixelStorei(e.UNPACK_SKIP_PIXELS,0),e.pixelStorei(e.UNPACK_SKIP_ROWS,0),e.pixelStorei(e.UNPACK_SKIP_IMAGES,0),f={},p={},et=null,st={},d={},l={},h=new WeakMap,x=[],b=null,g=!1,u=null,m=null,_=null,y=null,T=null,A=null,v=null,S=new Zt(0,0,0),D=0,C=!1,L=null,F=null,P=null,N=null,z=null,Q.set(0,0,e.canvas.width,e.canvas.height),ht.set(0,0,e.canvas.width,e.canvas.height),a.reset(),r.reset(),o.reset()}return{buffers:{color:a,depth:r,stencil:o},enable:pt,disable:Bt,bindFramebuffer:Re,drawBuffers:Ut,useProgram:Wt,setBlending:Xe,setMaterial:Ne,setFlipSided:We,setCullFace:ve,setLineWidth:xn,setPolygonOffset:De,setScissorTest:ln,activeTexture:cn,bindTexture:bt,unbindTexture:U,compressedTexImage2D:zt,compressedTexImage3D:xe,texImage2D:M,texImage3D:B,pixelStorei:j,getParameter:at,updateUBOMapping:K,uniformBlockBinding:J,texStorage2D:Dt,texStorage3D:R,texSubImage2D:we,texSubImage3D:nt,compressedTexSubImage2D:jt,compressedTexSubImage3D:Mt,scissor:ot,viewport:ut,reset:ct}}function UD(e,t,n,i,s,a,r){let o=t.has("WEBGL_multisampled_render_to_texture")?t.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator=="undefined"?!1:/OculusBrowser/g.test(navigator.userAgent),c=new te,f=new WeakMap,p=new Set,d,h=new WeakMap,x=new Set,b=new FinalizationRegistry(R=>x.delete(R)),g=!1;try{g=typeof OffscreenCanvas!="undefined"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function u(R,M){return g?new OffscreenCanvas(R,M):Ac("canvas")}function m(R,M,B){let at=1,j=Dt(R);if((j.width>B||j.height>B)&&(at=B/Math.max(j.width,j.height)),at<1)if(typeof HTMLImageElement!="undefined"&&R instanceof HTMLImageElement||typeof HTMLCanvasElement!="undefined"&&R instanceof HTMLCanvasElement||typeof ImageBitmap!="undefined"&&R instanceof ImageBitmap||typeof VideoFrame!="undefined"&&R instanceof VideoFrame){let ot=Math.floor(at*j.width),ut=Math.floor(at*j.height);d===void 0&&(d=u(ot,ut));let K=M?u(ot,ut):d;return K.width=ot,K.height=ut,K.getContext("2d").drawImage(R,0,0,ot,ut),Ft("WebGLRenderer: Texture has been resized from ("+j.width+"x"+j.height+") to ("+ot+"x"+ut+")."),K}else return"data"in R&&Ft("WebGLRenderer: Image in DataTexture is too big ("+j.width+"x"+j.height+")."),R;return R}function _(R){return R.generateMipmaps}function y(R){e.generateMipmap(R)}function T(R){return R.isWebGLCubeRenderTarget?e.TEXTURE_CUBE_MAP:R.isWebGL3DRenderTarget?e.TEXTURE_3D:R.isWebGLArrayRenderTarget||R.isCompressedArrayTexture?e.TEXTURE_2D_ARRAY:e.TEXTURE_2D}function A(R,M,B,at,j,ot=!1){if(R!==null){if(e[R]!==void 0)return e[R];Ft("WebGLRenderer: Attempt to use non-existing WebGL internal format '"+R+"'")}let ut;at&&(ut=t.get("EXT_texture_norm16"),ut||Ft("WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension"));let K=M;if(M===e.RED&&(B===e.FLOAT&&(K=e.R32F),B===e.HALF_FLOAT&&(K=e.R16F),B===e.UNSIGNED_BYTE&&(K=e.R8),B===e.UNSIGNED_SHORT&&ut&&(K=ut.R16_EXT),B===e.SHORT&&ut&&(K=ut.R16_SNORM_EXT)),M===e.RED_INTEGER&&(B===e.UNSIGNED_BYTE&&(K=e.R8UI),B===e.UNSIGNED_SHORT&&(K=e.R16UI),B===e.UNSIGNED_INT&&(K=e.R32UI),B===e.BYTE&&(K=e.R8I),B===e.SHORT&&(K=e.R16I),B===e.INT&&(K=e.R32I)),M===e.RG&&(B===e.FLOAT&&(K=e.RG32F),B===e.HALF_FLOAT&&(K=e.RG16F),B===e.UNSIGNED_BYTE&&(K=e.RG8),B===e.UNSIGNED_SHORT&&ut&&(K=ut.RG16_EXT),B===e.SHORT&&ut&&(K=ut.RG16_SNORM_EXT)),M===e.RG_INTEGER&&(B===e.UNSIGNED_BYTE&&(K=e.RG8UI),B===e.UNSIGNED_SHORT&&(K=e.RG16UI),B===e.UNSIGNED_INT&&(K=e.RG32UI),B===e.BYTE&&(K=e.RG8I),B===e.SHORT&&(K=e.RG16I),B===e.INT&&(K=e.RG32I)),M===e.RGB_INTEGER&&(B===e.UNSIGNED_BYTE&&(K=e.RGB8UI),B===e.UNSIGNED_SHORT&&(K=e.RGB16UI),B===e.UNSIGNED_INT&&(K=e.RGB32UI),B===e.BYTE&&(K=e.RGB8I),B===e.SHORT&&(K=e.RGB16I),B===e.INT&&(K=e.RGB32I)),M===e.RGBA_INTEGER&&(B===e.UNSIGNED_BYTE&&(K=e.RGBA8UI),B===e.UNSIGNED_SHORT&&(K=e.RGBA16UI),B===e.UNSIGNED_INT&&(K=e.RGBA32UI),B===e.BYTE&&(K=e.RGBA8I),B===e.SHORT&&(K=e.RGBA16I),B===e.INT&&(K=e.RGBA32I)),M===e.RGB&&(B===e.UNSIGNED_SHORT&&ut&&(K=ut.RGB16_EXT),B===e.SHORT&&ut&&(K=ut.RGB16_SNORM_EXT),B===e.UNSIGNED_INT_5_9_9_9_REV&&(K=e.RGB9_E5),B===e.UNSIGNED_INT_10F_11F_11F_REV&&(K=e.R11F_G11F_B10F)),M===e.RGBA){let J=ot?Tc:le.getTransfer(j);B===e.FLOAT&&(K=e.RGBA32F),B===e.HALF_FLOAT&&(K=e.RGBA16F),B===e.UNSIGNED_BYTE&&(K=J===ge?e.SRGB8_ALPHA8:e.RGBA8),B===e.UNSIGNED_SHORT&&ut&&(K=ut.RGBA16_EXT),B===e.SHORT&&ut&&(K=ut.RGBA16_SNORM_EXT),B===e.UNSIGNED_SHORT_4_4_4_4&&(K=e.RGBA4),B===e.UNSIGNED_SHORT_5_5_5_1&&(K=e.RGB5_A1)}return(K===e.R16F||K===e.R32F||K===e.RG16F||K===e.RG32F||K===e.RGBA16F||K===e.RGBA32F)&&t.get("EXT_color_buffer_float"),K}function v(R,M){let B;return R?M===null||M===Zi||M===Pr?B=e.DEPTH24_STENCIL8:M===Ki?B=e.DEPTH32F_STENCIL8:M===hl&&(B=e.DEPTH24_STENCIL8,Ft("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):M===null||M===Zi||M===Pr?B=e.DEPTH_COMPONENT24:M===Ki?B=e.DEPTH_COMPONENT32F:M===hl&&(B=e.DEPTH_COMPONENT16),B}function S(R,M){return _(R)===!0||R.isFramebufferTexture&&R.minFilter!==vn&&R.minFilter!==Xn?Math.log2(Math.max(M.width,M.height))+1:R.mipmaps.length>0?R.mipmaps.length:R.isCompressedTexture&&Array.isArray(R.image)?M.mipmaps.length:1}function D(R){let M=new WeakRef(R);i.get(R).__ref=M,x.add(M),b.register(R,M,M)}function C(R){let M=i.get(R).__ref;M!==void 0&&(x.delete(M),b.unregister(M))}function L(R){P(R.target)}function F(R){N(R.target)}function P(R){R.removeEventListener("dispose",L),C(R),W(R),R.isVideoTexture&&f.delete(R),R.isHTMLTexture&&p.delete(R)}function N(R){R.removeEventListener("dispose",F),C(R),it(R)}function z(){for(let R of x){let M=R.deref();M!==void 0&&(M.isRenderTarget===!0?N(M):P(M))}x.clear(),p.clear()}function W(R){let M=i.get(R);if(M.__webglInit===void 0)return;let B=R.source,at=h.get(B);if(at){let j=at[M.__cacheKey];j.usedTimes--,j.usedTimes===0&&X(R),Object.keys(at).length===0&&h.delete(B)}i.remove(R)}function X(R){let M=i.get(R);e.deleteTexture(M.__webglTexture);let B=R.source,at=h.get(B);delete at[M.__cacheKey],r.memory.textures--}function it(R){let M=i.get(R);M.__depthDisposeCallback&&M.__depthDisposeCallback();let B=R.depthTexture;if(B&&B.renderTarget===R&&P(B),R.isWebGLCubeRenderTarget)for(let j=0;j<6;j++){if(Array.isArray(M.__webglFramebuffer[j]))for(let ot=0;ot<M.__webglFramebuffer[j].length;ot++)e.deleteFramebuffer(M.__webglFramebuffer[j][ot]);else e.deleteFramebuffer(M.__webglFramebuffer[j]);M.__webglDepthbuffer&&e.deleteRenderbuffer(M.__webglDepthbuffer[j])}else{if(Array.isArray(M.__webglFramebuffer))for(let j=0;j<M.__webglFramebuffer.length;j++)e.deleteFramebuffer(M.__webglFramebuffer[j]);else e.deleteFramebuffer(M.__webglFramebuffer);if(M.__webglDepthbuffer&&e.deleteRenderbuffer(M.__webglDepthbuffer),M.__webglMultisampledFramebuffer&&e.deleteFramebuffer(M.__webglMultisampledFramebuffer),M.__webglColorRenderbuffer)for(let j=0;j<M.__webglColorRenderbuffer.length;j++)M.__webglColorRenderbuffer[j]&&e.deleteRenderbuffer(M.__webglColorRenderbuffer[j]);M.__webglDepthRenderbuffer&&e.deleteRenderbuffer(M.__webglDepthRenderbuffer)}let at=R.textures;for(let j=0,ot=at.length;j<ot;j++){let ut=i.get(at[j]);ut.__webglTexture&&(e.deleteTexture(ut.__webglTexture),r.memory.textures--),i.remove(at[j])}i.remove(R)}let Y=0;function et(){Y=0}function st(){return Y}function St(R){Y=R}function Pt(){let R=Y;return R>=s.maxTextures&&Ft("WebGLTextures: Trying to use "+(R+1)+" texture units while this GPU supports only "+s.maxTextures),Y+=1,R}function Q(R){let M=[];return M.push(R.wrapS),M.push(R.wrapT),M.push(R.wrapR||0),M.push(R.magFilter),M.push(R.minFilter),M.push(R.anisotropy),M.push(R.internalFormat),M.push(R.format),M.push(R.type),M.push(R.generateMipmaps),M.push(R.mipmapsAutoUpdate),M.push(R.premultiplyAlpha),M.push(R.flipY),M.push(R.unpackAlignment),M.push(R.colorSpace),M.join()}function ht(R,M){let B=i.get(R);if(R.isVideoTexture&&jt(R),R.isRenderTargetTexture===!1&&R.isExternalTexture!==!0&&R.version>0&&B.__version!==R.version){let at=R.image;if(at===null)Ft("WebGLRenderer: Texture marked for update but no image data found.");else if(at.complete===!1)Ft("WebGLRenderer: Texture marked for update but image is incomplete");else{Ne(B,R,M);return}}else R.isExternalTexture&&(B.__webglTexture=R.sourceTexture?R.sourceTexture:null);n.bindTexture(e.TEXTURE_2D,B.__webglTexture,e.TEXTURE0+M)}function _t(R,M){let B=i.get(R);if(R.isRenderTargetTexture===!1&&R.version>0&&B.__version!==R.version){Ne(B,R,M);return}else R.isExternalTexture&&(B.__webglTexture=R.sourceTexture?R.sourceTexture:null);n.bindTexture(e.TEXTURE_2D_ARRAY,B.__webglTexture,e.TEXTURE0+M)}function Nt(R,M){let B=i.get(R);if(R.isRenderTargetTexture===!1&&R.version>0&&B.__version!==R.version){Ne(B,R,M);return}n.bindTexture(e.TEXTURE_3D,B.__webglTexture,e.TEXTURE0+M)}function pt(R,M){let B=i.get(R);if(R.version>0&&B.__version!==R.version){We(B,R,M);return}n.bindTexture(e.TEXTURE_CUBE_MAP,B.__webglTexture,e.TEXTURE0+M)}let Bt={[Dr]:e.REPEAT,[ms]:e.CLAMP_TO_EDGE,[Tf]:e.MIRRORED_REPEAT},Re={[vn]:e.NEAREST,[mM]:e.NEAREST_MIPMAP_NEAREST,[Wc]:e.NEAREST_MIPMAP_LINEAR,[Xn]:e.LINEAR,[$f]:e.LINEAR_MIPMAP_NEAREST,[ta]:e.LINEAR_MIPMAP_LINEAR},Ut={[_M]:e.NEVER,[nv]:e.ALWAYS,[yM]:e.LESS,[tv]:e.LEQUAL,[bM]:e.EQUAL,[ev]:e.GEQUAL,[SM]:e.GREATER,[MM]:e.NOTEQUAL};function Wt(R,M){if(M.type===Ki&&t.has("OES_texture_float_linear")===!1&&(M.magFilter===Xn||M.magFilter===$f||M.magFilter===Wc||M.magFilter===ta||M.minFilter===Xn||M.minFilter===$f||M.minFilter===Wc||M.minFilter===ta)&&Ft("WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),e.texParameteri(R,e.TEXTURE_WRAP_S,Bt[M.wrapS]),e.texParameteri(R,e.TEXTURE_WRAP_T,Bt[M.wrapT]),(R===e.TEXTURE_3D||R===e.TEXTURE_2D_ARRAY)&&e.texParameteri(R,e.TEXTURE_WRAP_R,Bt[M.wrapR]),e.texParameteri(R,e.TEXTURE_MAG_FILTER,Re[M.magFilter]),e.texParameteri(R,e.TEXTURE_MIN_FILTER,Re[M.minFilter]),M.compareFunction&&(e.texParameteri(R,e.TEXTURE_COMPARE_MODE,e.COMPARE_REF_TO_TEXTURE),e.texParameteri(R,e.TEXTURE_COMPARE_FUNC,Ut[M.compareFunction])),t.has("EXT_texture_filter_anisotropic")===!0){if(M.magFilter===vn||M.minFilter!==Wc&&M.minFilter!==ta||M.type===Ki&&t.has("OES_texture_float_linear")===!1)return;if(M.anisotropy>1||i.get(M).__currentAnisotropy){let B=t.get("EXT_texture_filter_anisotropic");e.texParameterf(R,B.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(M.anisotropy,s.getMaxAnisotropy())),i.get(M).__currentAnisotropy=M.anisotropy}}}function ne(R,M){let B=!1;R.__webglInit===void 0&&(R.__webglInit=!0,M.addEventListener("dispose",L),D(M));let at=M.source,j=h.get(at);j===void 0&&(j={},h.set(at,j));let ot=Q(M);if(ot!==R.__cacheKey){j[ot]===void 0&&(j[ot]={texture:e.createTexture(),usedTimes:0},r.memory.textures++,B=!0),j[ot].usedTimes++;let ut=j[R.__cacheKey];ut!==void 0&&(j[R.__cacheKey].usedTimes--,ut.usedTimes===0&&X(M)),R.__cacheKey=ot,R.__webglTexture=j[ot].texture}return B}function qt(R,M,B){return Math.floor(Math.floor(R/B)/M)}function Xe(R,M,B,at){let ot=R.updateRanges;if(ot.length===0)n.texSubImage2D(e.TEXTURE_2D,0,0,0,M.width,M.height,B,at,M.data);else{ot.sort((O,$)=>O.start-$.start);let ut=0;for(let O=1;O<ot.length;O++){let $=ot[ut],Z=ot[O],ft=$.start+$.count,lt=qt(Z.start,M.width,4),dt=qt($.start,M.width,4);Z.start<=ft+1&&lt===dt&&qt(Z.start+Z.count-1,M.width,4)===lt?$.count=Math.max($.count,Z.start+Z.count-$.start):(++ut,ot[ut]=Z)}ot.length=ut+1;let K=n.getParameter(e.UNPACK_ROW_LENGTH),J=n.getParameter(e.UNPACK_SKIP_PIXELS),ct=n.getParameter(e.UNPACK_SKIP_ROWS);n.pixelStorei(e.UNPACK_ROW_LENGTH,M.width);for(let O=0,$=ot.length;O<$;O++){let Z=ot[O],ft=Math.floor(Z.start/4),lt=Math.ceil(Z.count/4),dt=ft%M.width,Lt=Math.floor(ft/M.width),Jt=lt,rt=1;n.pixelStorei(e.UNPACK_SKIP_PIXELS,dt),n.pixelStorei(e.UNPACK_SKIP_ROWS,Lt),n.texSubImage2D(e.TEXTURE_2D,0,dt,Lt,Jt,rt,B,at,M.data)}R.clearUpdateRanges(),n.pixelStorei(e.UNPACK_ROW_LENGTH,K),n.pixelStorei(e.UNPACK_SKIP_PIXELS,J),n.pixelStorei(e.UNPACK_SKIP_ROWS,ct)}}function Ne(R,M,B){let at=e.TEXTURE_2D;(M.isDataArrayTexture||M.isCompressedArrayTexture)&&(at=e.TEXTURE_2D_ARRAY),M.isData3DTexture&&(at=e.TEXTURE_3D);let j=ne(R,M),ot=M.source;n.bindTexture(at,R.__webglTexture,e.TEXTURE0+B);let ut=i.get(ot);if(ot.version!==ut.__version||j===!0){if(n.activeTexture(e.TEXTURE0+B),(typeof ImageBitmap!="undefined"&&M.image instanceof ImageBitmap)===!1){let rt=le.getPrimaries(le.workingColorSpace),It=M.colorSpace===na?null:le.getPrimaries(M.colorSpace),Kt=M.colorSpace===na||rt===It?e.NONE:e.BROWSER_DEFAULT_WEBGL;n.pixelStorei(e.UNPACK_FLIP_Y_WEBGL,M.flipY),n.pixelStorei(e.UNPACK_PREMULTIPLY_ALPHA_WEBGL,M.premultiplyAlpha),n.pixelStorei(e.UNPACK_COLORSPACE_CONVERSION_WEBGL,Kt)}n.pixelStorei(e.UNPACK_ALIGNMENT,M.unpackAlignment);let J=m(M.image,!1,s.maxTextureSize);J=Mt(M,J);let ct=a.convert(M.format,M.colorSpace),O=a.convert(M.type),$=A(M.internalFormat,ct,O,M.normalized,M.colorSpace,M.isVideoTexture);Wt(at,M);let Z,ft=M.mipmaps,lt=M.isVideoTexture!==!0,dt=ut.__version===void 0||j===!0,Lt=ot.dataReady,Jt=S(M,J);if(M.isDepthTexture)$=v(M.format===ea,M.type),dt&&(lt?n.texStorage2D(e.TEXTURE_2D,1,$,J.width,J.height):n.texImage2D(e.TEXTURE_2D,0,$,J.width,J.height,0,ct,O,null));else if(M.isDataTexture)if(ft.length>0){lt&&dt&&n.texStorage2D(e.TEXTURE_2D,Jt,$,ft[0].width,ft[0].height);for(let rt=0,It=ft.length;rt<It;rt++)Z=ft[rt],lt?Lt&&n.texSubImage2D(e.TEXTURE_2D,rt,0,0,Z.width,Z.height,ct,O,Z.data):n.texImage2D(e.TEXTURE_2D,rt,$,Z.width,Z.height,0,ct,O,Z.data);M.generateMipmaps=!1}else lt?(dt&&n.texStorage2D(e.TEXTURE_2D,Jt,$,J.width,J.height),Lt&&Xe(M,J,ct,O)):n.texImage2D(e.TEXTURE_2D,0,$,J.width,J.height,0,ct,O,J.data);else if(M.isCompressedTexture)if(M.isCompressedArrayTexture){lt&&dt&&n.texStorage3D(e.TEXTURE_2D_ARRAY,Jt,$,ft[0].width,ft[0].height,J.depth);for(let rt=0,It=ft.length;rt<It;rt++)if(Z=ft[rt],M.format!==Qi)if(ct!==null)if(lt){if(Lt)if(M.layerUpdates.size>0){let Kt=cv(Z.width,Z.height,M.format,M.type);for(let vt of M.layerUpdates){let _e=Z.data.subarray(vt*Kt/Z.data.BYTES_PER_ELEMENT,(vt+1)*Kt/Z.data.BYTES_PER_ELEMENT);n.compressedTexSubImage3D(e.TEXTURE_2D_ARRAY,rt,0,0,vt,Z.width,Z.height,1,ct,_e)}}else n.compressedTexSubImage3D(e.TEXTURE_2D_ARRAY,rt,0,0,0,Z.width,Z.height,J.depth,ct,Z.data)}else n.compressedTexImage3D(e.TEXTURE_2D_ARRAY,rt,$,Z.width,Z.height,J.depth,0,Z.data,0,0);else Ft("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else lt?Lt&&n.texSubImage3D(e.TEXTURE_2D_ARRAY,rt,0,0,0,Z.width,Z.height,J.depth,ct,O,Z.data):n.texImage3D(e.TEXTURE_2D_ARRAY,rt,$,Z.width,Z.height,J.depth,0,ct,O,Z.data);M.layerUpdates.size>0&&M.clearLayerUpdates()}else{lt&&dt&&n.texStorage2D(e.TEXTURE_2D,Jt,$,ft[0].width,ft[0].height);for(let rt=0,It=ft.length;rt<It;rt++)Z=ft[rt],M.format!==Qi?ct!==null?lt?Lt&&n.compressedTexSubImage2D(e.TEXTURE_2D,rt,0,0,Z.width,Z.height,ct,Z.data):n.compressedTexImage2D(e.TEXTURE_2D,rt,$,Z.width,Z.height,0,Z.data):Ft("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):lt?Lt&&n.texSubImage2D(e.TEXTURE_2D,rt,0,0,Z.width,Z.height,ct,O,Z.data):n.texImage2D(e.TEXTURE_2D,rt,$,Z.width,Z.height,0,ct,O,Z.data)}else if(M.isDataArrayTexture)if(lt){if(dt&&n.texStorage3D(e.TEXTURE_2D_ARRAY,Jt,$,J.width,J.height,J.depth),Lt)if(M.layerUpdates.size>0){let rt=cv(J.width,J.height,M.format,M.type);for(let It of M.layerUpdates){let Kt=J.data.subarray(It*rt/J.data.BYTES_PER_ELEMENT,(It+1)*rt/J.data.BYTES_PER_ELEMENT);n.texSubImage3D(e.TEXTURE_2D_ARRAY,0,0,0,It,J.width,J.height,1,ct,O,Kt)}M.clearLayerUpdates()}else n.texSubImage3D(e.TEXTURE_2D_ARRAY,0,0,0,0,J.width,J.height,J.depth,ct,O,J.data)}else n.texImage3D(e.TEXTURE_2D_ARRAY,0,$,J.width,J.height,J.depth,0,ct,O,J.data);else if(M.isData3DTexture)lt?(dt&&n.texStorage3D(e.TEXTURE_3D,Jt,$,J.width,J.height,J.depth),Lt&&n.texSubImage3D(e.TEXTURE_3D,0,0,0,0,J.width,J.height,J.depth,ct,O,J.data)):n.texImage3D(e.TEXTURE_3D,0,$,J.width,J.height,J.depth,0,ct,O,J.data);else if(M.isFramebufferTexture){if(dt)if(lt)n.texStorage2D(e.TEXTURE_2D,Jt,$,J.width,J.height);else{let rt=J.width,It=J.height;for(let Kt=0;Kt<Jt;Kt++)n.texImage2D(e.TEXTURE_2D,Kt,$,rt,It,0,ct,O,null),rt>>=1,It>>=1}}else if(M.isHTMLTexture){if("texElementImage2D"in e){let rt=e.canvas;if(rt.hasAttribute("layoutsubtree")||rt.setAttribute("layoutsubtree","true"),J.parentNode!==rt){rt.appendChild(J),p.add(M),rt.onpaint=It=>{let Kt=It.changedElements;for(let vt of p)Kt.includes(vt.image)&&(vt.needsUpdate=!0)},rt.requestPaint();return}if(e.texElementImage2D.length===3)e.texElementImage2D(e.TEXTURE_2D,e.RGBA8,J);else{let Kt=e.RGBA,vt=e.RGBA,_e=e.UNSIGNED_BYTE;e.texElementImage2D(e.TEXTURE_2D,0,Kt,vt,_e,J)}e.texParameteri(e.TEXTURE_2D,e.TEXTURE_MIN_FILTER,e.LINEAR),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_WRAP_S,e.CLAMP_TO_EDGE),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_WRAP_T,e.CLAMP_TO_EDGE)}}else if(ft.length>0){if(lt&&dt){let rt=Dt(ft[0]);n.texStorage2D(e.TEXTURE_2D,Jt,$,rt.width,rt.height)}for(let rt=0,It=ft.length;rt<It;rt++)Z=ft[rt],lt?Lt&&n.texSubImage2D(e.TEXTURE_2D,rt,0,0,ct,O,Z):n.texImage2D(e.TEXTURE_2D,rt,$,ct,O,Z);M.generateMipmaps=!1}else if(lt){if(dt){let rt=Dt(J);n.texStorage2D(e.TEXTURE_2D,Jt,$,rt.width,rt.height)}Lt&&n.texSubImage2D(e.TEXTURE_2D,0,0,0,ct,O,J)}else n.texImage2D(e.TEXTURE_2D,0,$,ct,O,J);_(M)&&M.mipmapsAutoUpdate===!0&&y(at),ut.__version=ot.version,M.onUpdate&&M.onUpdate(M)}R.__version=M.version}function We(R,M,B){if(M.image.length!==6)return;let at=ne(R,M),j=M.source;n.bindTexture(e.TEXTURE_CUBE_MAP,R.__webglTexture,e.TEXTURE0+B);let ot=i.get(j);if(j.version!==ot.__version||at===!0){n.activeTexture(e.TEXTURE0+B);let ut=le.getPrimaries(le.workingColorSpace),K=M.colorSpace===na?null:le.getPrimaries(M.colorSpace),J=M.colorSpace===na||ut===K?e.NONE:e.BROWSER_DEFAULT_WEBGL;n.pixelStorei(e.UNPACK_FLIP_Y_WEBGL,M.flipY),n.pixelStorei(e.UNPACK_PREMULTIPLY_ALPHA_WEBGL,M.premultiplyAlpha),n.pixelStorei(e.UNPACK_ALIGNMENT,M.unpackAlignment),n.pixelStorei(e.UNPACK_COLORSPACE_CONVERSION_WEBGL,J);let ct=M.isCompressedTexture||M.image[0].isCompressedTexture,O=M.image[0]&&M.image[0].isDataTexture,$=[];for(let vt=0;vt<6;vt++)!ct&&!O?$[vt]=m(M.image[vt],!0,s.maxCubemapSize):$[vt]=O?M.image[vt].image:M.image[vt],$[vt]=Mt(M,$[vt]);let Z=$[0],ft=a.convert(M.format,M.colorSpace),lt=a.convert(M.type),dt=A(M.internalFormat,ft,lt,M.normalized,M.colorSpace),Lt=M.isVideoTexture!==!0,Jt=ot.__version===void 0||at===!0,rt=j.dataReady,It=S(M,Z);Wt(e.TEXTURE_CUBE_MAP,M);let Kt;if(M.isDepthTexture){if(dt=v(M.format===ea,M.type),Jt)if(Lt)n.texStorage2D(e.TEXTURE_CUBE_MAP,1,dt,Z.width,Z.height);else for(let vt=0;vt<6;vt++)n.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+vt,0,dt,Z.width,Z.height,0,ft,lt,null)}else if(ct){Lt&&Jt&&n.texStorage2D(e.TEXTURE_CUBE_MAP,It,dt,Z.width,Z.height);for(let vt=0;vt<6;vt++){Kt=$[vt].mipmaps;for(let _e=0;_e<Kt.length;_e++){let un=Kt[_e];M.format!==Qi?ft!==null?Lt?rt&&n.compressedTexSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+vt,_e,0,0,un.width,un.height,ft,un.data):n.compressedTexImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+vt,_e,dt,un.width,un.height,0,un.data):Ft("WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):Lt?rt&&n.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+vt,_e,0,0,un.width,un.height,ft,lt,un.data):n.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+vt,_e,dt,un.width,un.height,0,ft,lt,un.data)}}}else{if(Kt=M.mipmaps,Lt&&Jt){Kt.length>0&&It++;let vt=Dt($[0]);n.texStorage2D(e.TEXTURE_CUBE_MAP,It,dt,vt.width,vt.height)}for(let vt=0;vt<6;vt++)if(O){Lt?rt&&n.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+vt,0,0,0,$[vt].width,$[vt].height,ft,lt,$[vt].data):n.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+vt,0,dt,$[vt].width,$[vt].height,0,ft,lt,$[vt].data);for(let _e=0;_e<Kt.length;_e++){let sa=Kt[_e].image[vt].image;Lt?rt&&n.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+vt,_e+1,0,0,sa.width,sa.height,ft,lt,sa.data):n.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+vt,_e+1,dt,sa.width,sa.height,0,ft,lt,sa.data)}}else{Lt?rt&&n.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+vt,0,0,0,ft,lt,$[vt]):n.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+vt,0,dt,ft,lt,$[vt]);for(let _e=0;_e<Kt.length;_e++){let un=Kt[_e];Lt?rt&&n.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+vt,_e+1,0,0,ft,lt,un.image[vt]):n.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+vt,_e+1,dt,ft,lt,un.image[vt])}}}_(M)&&M.mipmapsAutoUpdate===!0&&y(e.TEXTURE_CUBE_MAP),ot.__version=j.version,M.onUpdate&&M.onUpdate(M)}R.__version=M.version}function ve(R,M,B,at,j,ot){let ut=a.convert(B.format,B.colorSpace),K=a.convert(B.type),J=A(B.internalFormat,ut,K,B.normalized,B.colorSpace),ct=i.get(M),O=i.get(B);if(O.__renderTarget=M,!ct.__hasExternalTextures){let $=Math.max(1,M.width>>ot),Z=Math.max(1,M.height>>ot);j===e.TEXTURE_3D||j===e.TEXTURE_2D_ARRAY?n.texImage3D(j,ot,J,$,Z,M.depth,0,ut,K,null):n.texImage2D(j,ot,J,$,Z,0,ut,K,null)}n.bindFramebuffer(e.FRAMEBUFFER,R),nt(M)?o.framebufferTexture2DMultisampleEXT(e.FRAMEBUFFER,at,j,O.__webglTexture,0,we(M)):(j===e.TEXTURE_2D||j>=e.TEXTURE_CUBE_MAP_POSITIVE_X&&j<=e.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&e.framebufferTexture2D(e.FRAMEBUFFER,at,j,O.__webglTexture,ot),n.bindFramebuffer(e.FRAMEBUFFER,null)}function xn(R,M,B){if(e.bindRenderbuffer(e.RENDERBUFFER,R),M.depthBuffer){let at=M.depthTexture,j=at&&at.isDepthTexture?at.type:null,ot=v(M.stencilBuffer,j),ut=M.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT;nt(M)?o.renderbufferStorageMultisampleEXT(e.RENDERBUFFER,we(M),ot,M.width,M.height):B?e.renderbufferStorageMultisample(e.RENDERBUFFER,we(M),ot,M.width,M.height):e.renderbufferStorage(e.RENDERBUFFER,ot,M.width,M.height),e.framebufferRenderbuffer(e.FRAMEBUFFER,ut,e.RENDERBUFFER,R)}else{let at=M.textures;for(let j=0;j<at.length;j++){let ot=at[j],ut=a.convert(ot.format,ot.colorSpace),K=a.convert(ot.type),J=A(ot.internalFormat,ut,K,ot.normalized,ot.colorSpace);nt(M)?o.renderbufferStorageMultisampleEXT(e.RENDERBUFFER,we(M),J,M.width,M.height):B?e.renderbufferStorageMultisample(e.RENDERBUFFER,we(M),J,M.width,M.height):e.renderbufferStorage(e.RENDERBUFFER,J,M.width,M.height)}}e.bindRenderbuffer(e.RENDERBUFFER,null)}function De(R,M,B){let at=M.isWebGLCubeRenderTarget===!0;if(n.bindFramebuffer(e.FRAMEBUFFER,R),!(M.depthTexture&&M.depthTexture.isDepthTexture))throw new Error("THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.");let j=i.get(M.depthTexture);j.__renderTarget=M;let ot=at?M.depthTexture.image[0]:M.depthTexture.image;(!j.__webglTexture||ot.width!==M.width||ot.height!==M.height)&&(ot.width=M.width,ot.height=M.height,M.depthTexture.needsUpdate=!0),at?pt(M.depthTexture,0):ht(M.depthTexture,0);let ut=j.__webglTexture,K=we(M),J=at?e.TEXTURE_CUBE_MAP_POSITIVE_X+B:e.TEXTURE_2D,ct=M.depthTexture.format===ea?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT;if(M.depthTexture.format===Ks)nt(M)?o.framebufferTexture2DMultisampleEXT(e.FRAMEBUFFER,ct,J,ut,0,K):e.framebufferTexture2D(e.FRAMEBUFFER,ct,J,ut,0);else if(M.depthTexture.format===ea)nt(M)?o.framebufferTexture2DMultisampleEXT(e.FRAMEBUFFER,ct,J,ut,0,K):e.framebufferTexture2D(e.FRAMEBUFFER,ct,J,ut,0);else throw new Error("THREE.WebGLTextures: Unknown depthTexture format.")}function ln(R){let M=i.get(R),B=R.isWebGLCubeRenderTarget===!0;if(M.__boundDepthTexture!==R.depthTexture){let at=R.depthTexture;if(M.__depthDisposeCallback&&M.__depthDisposeCallback(),at){let j=()=>{delete M.__boundDepthTexture,delete M.__depthDisposeCallback,at.removeEventListener("dispose",j)};at.addEventListener("dispose",j),M.__depthDisposeCallback=j}M.__boundDepthTexture=at}if(R.depthTexture&&!M.__autoAllocateDepthBuffer)if(B)for(let at=0;at<6;at++)De(M.__webglFramebuffer[at],R,at);else R.texture.mipmaps.length>0?De(M.__webglFramebuffer[0],R,0):De(M.__webglFramebuffer,R,0);else if(B){M.__webglDepthbuffer=[];for(let at=0;at<6;at++)if(n.bindFramebuffer(e.FRAMEBUFFER,M.__webglFramebuffer[at]),M.__webglDepthbuffer[at]===void 0)M.__webglDepthbuffer[at]=e.createRenderbuffer(),xn(M.__webglDepthbuffer[at],R,!1);else{let j=R.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT,ot=M.__webglDepthbuffer[at];e.bindRenderbuffer(e.RENDERBUFFER,ot),e.framebufferRenderbuffer(e.FRAMEBUFFER,j,e.RENDERBUFFER,ot)}}else if(R.texture.mipmaps.length>0?n.bindFramebuffer(e.FRAMEBUFFER,M.__webglFramebuffer[0]):n.bindFramebuffer(e.FRAMEBUFFER,M.__webglFramebuffer),M.__webglDepthbuffer===void 0)M.__webglDepthbuffer=e.createRenderbuffer(),xn(M.__webglDepthbuffer,R,!1);else{let j=R.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT,ot=M.__webglDepthbuffer;e.bindRenderbuffer(e.RENDERBUFFER,ot),e.framebufferRenderbuffer(e.FRAMEBUFFER,j,e.RENDERBUFFER,ot)}n.bindFramebuffer(e.FRAMEBUFFER,null)}function cn(R,M,B){let at=i.get(R);M!==void 0&&ve(at.__webglFramebuffer,R,R.texture,e.COLOR_ATTACHMENT0,e.TEXTURE_2D,0),B!==void 0&&ln(R)}function bt(R){let M=R.texture,B=i.get(R),at=i.get(M);R.addEventListener("dispose",F),D(R);let j=R.textures,ot=R.isWebGLCubeRenderTarget===!0,ut=j.length>1;if(ut||(at.__webglTexture===void 0&&(at.__webglTexture=e.createTexture()),at.__version=M.version,r.memory.textures++),ot){B.__webglFramebuffer=[];for(let K=0;K<6;K++)if(M.mipmaps.length>0){B.__webglFramebuffer[K]=[];for(let J=0;J<M.mipmaps.length;J++)B.__webglFramebuffer[K][J]=e.createFramebuffer()}else B.__webglFramebuffer[K]=e.createFramebuffer()}else{if(M.mipmaps.length>0){B.__webglFramebuffer=[];for(let K=0;K<M.mipmaps.length;K++)B.__webglFramebuffer[K]=e.createFramebuffer()}else B.__webglFramebuffer=e.createFramebuffer();if(ut)for(let K=0,J=j.length;K<J;K++){let ct=i.get(j[K]);ct.__webglTexture===void 0&&(ct.__webglTexture=e.createTexture(),r.memory.textures++)}if(R.samples>0&&nt(R)===!1){B.__webglMultisampledFramebuffer=e.createFramebuffer(),B.__webglColorRenderbuffer=[],n.bindFramebuffer(e.FRAMEBUFFER,B.__webglMultisampledFramebuffer);for(let K=0;K<j.length;K++){let J=j[K];B.__webglColorRenderbuffer[K]=e.createRenderbuffer(),e.bindRenderbuffer(e.RENDERBUFFER,B.__webglColorRenderbuffer[K]);let ct=a.convert(J.format,J.colorSpace),O=a.convert(J.type),$=A(J.internalFormat,ct,O,J.normalized,J.colorSpace,R.isXRRenderTarget===!0),Z=we(R);e.renderbufferStorageMultisample(e.RENDERBUFFER,Z,$,R.width,R.height),e.framebufferRenderbuffer(e.FRAMEBUFFER,e.COLOR_ATTACHMENT0+K,e.RENDERBUFFER,B.__webglColorRenderbuffer[K])}e.bindRenderbuffer(e.RENDERBUFFER,null),R.depthBuffer&&(B.__webglDepthRenderbuffer=e.createRenderbuffer(),xn(B.__webglDepthRenderbuffer,R,!0)),n.bindFramebuffer(e.FRAMEBUFFER,null)}}if(ot){n.bindTexture(e.TEXTURE_CUBE_MAP,at.__webglTexture),Wt(e.TEXTURE_CUBE_MAP,M);for(let K=0;K<6;K++)if(M.mipmaps.length>0)for(let J=0;J<M.mipmaps.length;J++)ve(B.__webglFramebuffer[K][J],R,M,e.COLOR_ATTACHMENT0,e.TEXTURE_CUBE_MAP_POSITIVE_X+K,J);else ve(B.__webglFramebuffer[K],R,M,e.COLOR_ATTACHMENT0,e.TEXTURE_CUBE_MAP_POSITIVE_X+K,0);_(M)?y(e.TEXTURE_CUBE_MAP):M.mipmaps.length>0&&e.texParameteri(e.TEXTURE_CUBE_MAP,e.TEXTURE_MAX_LEVEL,M.mipmaps.length-1),n.unbindTexture()}else if(ut){for(let K=0,J=j.length;K<J;K++){let ct=j[K],O=i.get(ct),$=e.TEXTURE_2D;(R.isWebGL3DRenderTarget||R.isWebGLArrayRenderTarget)&&($=R.isWebGL3DRenderTarget?e.TEXTURE_3D:e.TEXTURE_2D_ARRAY),n.bindTexture($,O.__webglTexture),Wt($,ct),ve(B.__webglFramebuffer,R,ct,e.COLOR_ATTACHMENT0+K,$,0),_(ct)&&y($)}n.unbindTexture()}else{let K=e.TEXTURE_2D;if((R.isWebGL3DRenderTarget||R.isWebGLArrayRenderTarget)&&(K=R.isWebGL3DRenderTarget?e.TEXTURE_3D:e.TEXTURE_2D_ARRAY),n.bindTexture(K,at.__webglTexture),Wt(K,M),M.mipmaps.length>0)for(let J=0;J<M.mipmaps.length;J++)ve(B.__webglFramebuffer[J],R,M,e.COLOR_ATTACHMENT0,K,J);else ve(B.__webglFramebuffer,R,M,e.COLOR_ATTACHMENT0,K,0);_(M)?y(K):M.mipmaps.length>0&&e.texParameteri(K,e.TEXTURE_MAX_LEVEL,M.mipmaps.length-1),n.unbindTexture()}R.depthBuffer&&ln(R)}function U(R){let M=R.textures;for(let B=0,at=M.length;B<at;B++){let j=M[B];if(_(j)&&j.mipmapsAutoUpdate===!0){let ot=T(R),ut=i.get(j).__webglTexture;n.bindTexture(ot,ut),y(ot),n.unbindTexture()}}}let zt=[];function xe(R){if(R.samples>0){if(nt(R)===!1){let M=R.textures,B=R.width,at=R.height,j=e.COLOR_BUFFER_BIT,ot=R.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT,ut=i.get(R),K=M.length>1;if(K)for(let ct=0;ct<M.length;ct++)n.bindFramebuffer(e.FRAMEBUFFER,ut.__webglMultisampledFramebuffer),e.framebufferRenderbuffer(e.FRAMEBUFFER,e.COLOR_ATTACHMENT0+ct,e.RENDERBUFFER,null),n.bindFramebuffer(e.FRAMEBUFFER,ut.__webglFramebuffer),e.framebufferTexture2D(e.DRAW_FRAMEBUFFER,e.COLOR_ATTACHMENT0+ct,e.TEXTURE_2D,null,0);n.bindFramebuffer(e.READ_FRAMEBUFFER,ut.__webglMultisampledFramebuffer),R.texture.mipmaps.length>0?n.bindFramebuffer(e.DRAW_FRAMEBUFFER,ut.__webglFramebuffer[0]):n.bindFramebuffer(e.DRAW_FRAMEBUFFER,ut.__webglFramebuffer);for(let ct=0;ct<M.length;ct++){if(R.resolveDepthBuffer&&(R.depthBuffer&&(j|=e.DEPTH_BUFFER_BIT),R.stencilBuffer&&R.resolveStencilBuffer&&(j|=e.STENCIL_BUFFER_BIT)),K){e.framebufferRenderbuffer(e.READ_FRAMEBUFFER,e.COLOR_ATTACHMENT0,e.RENDERBUFFER,ut.__webglColorRenderbuffer[ct]);let O=i.get(M[ct]).__webglTexture;e.framebufferTexture2D(e.DRAW_FRAMEBUFFER,e.COLOR_ATTACHMENT0,e.TEXTURE_2D,O,0)}e.blitFramebuffer(0,0,B,at,0,0,B,at,j,e.NEAREST),l===!0&&(zt.length=0,zt.push(e.COLOR_ATTACHMENT0+ct),R.depthBuffer&&R.storeMultisampledDepthBuffer===!1&&zt.push(ot),e.invalidateFramebuffer(e.READ_FRAMEBUFFER,zt))}if(n.bindFramebuffer(e.READ_FRAMEBUFFER,null),n.bindFramebuffer(e.DRAW_FRAMEBUFFER,null),K)for(let ct=0;ct<M.length;ct++){n.bindFramebuffer(e.FRAMEBUFFER,ut.__webglMultisampledFramebuffer),e.framebufferRenderbuffer(e.FRAMEBUFFER,e.COLOR_ATTACHMENT0+ct,e.RENDERBUFFER,ut.__webglColorRenderbuffer[ct]);let O=i.get(M[ct]).__webglTexture;n.bindFramebuffer(e.FRAMEBUFFER,ut.__webglFramebuffer),e.framebufferTexture2D(e.DRAW_FRAMEBUFFER,e.COLOR_ATTACHMENT0+ct,e.TEXTURE_2D,O,0)}n.bindFramebuffer(e.DRAW_FRAMEBUFFER,ut.__webglMultisampledFramebuffer)}else if(R.depthBuffer&&R.storeMultisampledDepthBuffer===!1&&l){let M=R.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT;e.invalidateFramebuffer(e.DRAW_FRAMEBUFFER,[M])}}}function we(R){return Math.min(s.maxSamples,R.samples)}function nt(R){let M=i.get(R);return R.samples>0&&t.has("WEBGL_multisampled_render_to_texture")===!0&&M.__useRenderToTexture!==!1}function jt(R){let M=r.render.frame;f.get(R)!==M&&(f.set(R,M),R.update())}function Mt(R,M){let B=R.colorSpace,at=R.format,j=R.type;return R.isCompressedTexture===!0||R.isVideoTexture===!0||B!==wc&&B!==na&&(le.getTransfer(B)===ge?(at!==Qi||j!==ni)&&Ft("WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):Gt("WebGLTextures: Unsupported texture color space:",B)),M}function Dt(R){return typeof HTMLImageElement!="undefined"&&R instanceof HTMLImageElement?(c.width=R.naturalWidth||R.width,c.height=R.naturalHeight||R.height):typeof VideoFrame!="undefined"&&R instanceof VideoFrame?(c.width=R.displayWidth,c.height=R.displayHeight):(c.width=R.width,c.height=R.height),c}this.allocateTextureUnit=Pt,this.resetTextureUnits=et,this.getTextureUnits=st,this.setTextureUnits=St,this.setTexture2D=ht,this.setTexture2DArray=_t,this.setTexture3D=Nt,this.setTextureCube=pt,this.rebindTextures=cn,this.setupRenderTarget=bt,this.updateRenderTargetMipmap=U,this.updateMultisampleRenderTarget=xe,this.setupDepthRenderbuffer=ln,this.setupFrameBufferTexture=ve,this.useMultisampledRTT=nt,this.dispose=z}function ID(e,t){function n(i,s=na){let a,r=le.getTransfer(s);if(i===ni)return e.UNSIGNED_BYTE;if(i===eh)return e.UNSIGNED_SHORT_4_4_4_4;if(i===nh)return e.UNSIGNED_SHORT_5_5_5_1;if(i===K0)return e.UNSIGNED_INT_5_9_9_9_REV;if(i===J0)return e.UNSIGNED_INT_10F_11F_11F_REV;if(i===Y0)return e.BYTE;if(i===Z0)return e.SHORT;if(i===hl)return e.UNSIGNED_SHORT;if(i===th)return e.INT;if(i===Zi)return e.UNSIGNED_INT;if(i===Ki)return e.FLOAT;if(i===Ji)return e.HALF_FLOAT;if(i===Q0)return e.ALPHA;if(i===j0)return e.RGB;if(i===Qi)return e.RGBA;if(i===Ks)return e.DEPTH_COMPONENT;if(i===ea)return e.DEPTH_STENCIL;if(i===$0)return e.RED;if(i===ih)return e.RED_INTEGER;if(i===Ja)return e.RG;if(i===sh)return e.RG_INTEGER;if(i===ah)return e.RGBA_INTEGER;if(i===qc||i===Yc||i===Zc||i===Kc)if(r===ge)if(a=t.get("WEBGL_compressed_texture_s3tc_srgb"),a!==null){if(i===qc)return a.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(i===Yc)return a.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(i===Zc)return a.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(i===Kc)return a.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(a=t.get("WEBGL_compressed_texture_s3tc"),a!==null){if(i===qc)return a.COMPRESSED_RGB_S3TC_DXT1_EXT;if(i===Yc)return a.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(i===Zc)return a.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(i===Kc)return a.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(i===rh||i===oh||i===lh||i===ch)if(a=t.get("WEBGL_compressed_texture_pvrtc"),a!==null){if(i===rh)return a.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(i===oh)return a.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(i===lh)return a.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(i===ch)return a.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(i===uh||i===dh||i===fh||i===hh||i===ph||i===Jc||i===mh)if(a=t.get("WEBGL_compressed_texture_etc"),a!==null){if(i===uh||i===dh)return r===ge?a.COMPRESSED_SRGB8_ETC2:a.COMPRESSED_RGB8_ETC2;if(i===fh)return r===ge?a.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:a.COMPRESSED_RGBA8_ETC2_EAC;if(i===hh)return a.COMPRESSED_R11_EAC;if(i===ph)return a.COMPRESSED_SIGNED_R11_EAC;if(i===Jc)return a.COMPRESSED_RG11_EAC;if(i===mh)return a.COMPRESSED_SIGNED_RG11_EAC}else return null;if(i===gh||i===vh||i===xh||i===_h||i===yh||i===bh||i===Sh||i===Mh||i===Eh||i===wh||i===Th||i===Ah||i===Ch||i===Rh)if(a=t.get("WEBGL_compressed_texture_astc"),a!==null){if(i===gh)return r===ge?a.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:a.COMPRESSED_RGBA_ASTC_4x4_KHR;if(i===vh)return r===ge?a.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:a.COMPRESSED_RGBA_ASTC_5x4_KHR;if(i===xh)return r===ge?a.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:a.COMPRESSED_RGBA_ASTC_5x5_KHR;if(i===_h)return r===ge?a.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:a.COMPRESSED_RGBA_ASTC_6x5_KHR;if(i===yh)return r===ge?a.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:a.COMPRESSED_RGBA_ASTC_6x6_KHR;if(i===bh)return r===ge?a.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:a.COMPRESSED_RGBA_ASTC_8x5_KHR;if(i===Sh)return r===ge?a.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:a.COMPRESSED_RGBA_ASTC_8x6_KHR;if(i===Mh)return r===ge?a.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:a.COMPRESSED_RGBA_ASTC_8x8_KHR;if(i===Eh)return r===ge?a.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:a.COMPRESSED_RGBA_ASTC_10x5_KHR;if(i===wh)return r===ge?a.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:a.COMPRESSED_RGBA_ASTC_10x6_KHR;if(i===Th)return r===ge?a.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:a.COMPRESSED_RGBA_ASTC_10x8_KHR;if(i===Ah)return r===ge?a.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:a.COMPRESSED_RGBA_ASTC_10x10_KHR;if(i===Ch)return r===ge?a.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:a.COMPRESSED_RGBA_ASTC_12x10_KHR;if(i===Rh)return r===ge?a.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:a.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(i===Nh||i===Dh||i===Lh)if(a=t.get("EXT_texture_compression_bptc"),a!==null){if(i===Nh)return r===ge?a.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:a.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(i===Dh)return a.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(i===Lh)return a.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(i===Oh||i===Uh||i===Qc||i===Ih)if(a=t.get("EXT_texture_compression_rgtc"),a!==null){if(i===Oh)return a.COMPRESSED_RED_RGTC1_EXT;if(i===Uh)return a.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(i===Qc)return a.COMPRESSED_RED_GREEN_RGTC2_EXT;if(i===Ih)return a.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return i===Pr?e.UNSIGNED_INT_24_8:e[i]!==void 0?e[i]:null}return{convert:n}}function zD(e,t){function n(g,u){g.matrixAutoUpdate===!0&&g.updateMatrix(),u.value.copy(g.matrix)}function i(g,u){u.color.getRGB(g.fogColor.value,rv(e)),u.isFog?(g.fogNear.value=u.near,g.fogFar.value=u.far):u.isFogExp2&&(g.fogDensity.value=u.density)}function s(g,u,m,_,y){u.isNodeMaterial?u.uniformsNeedUpdate=!1:u.isMeshBasicMaterial?a(g,u):u.isMeshLambertMaterial?(a(g,u),u.envMap&&(g.envMapIntensity.value=u.envMapIntensity)):u.isMeshToonMaterial?(a(g,u),p(g,u)):u.isMeshPhongMaterial?(a(g,u),f(g,u),u.envMap&&(g.envMapIntensity.value=u.envMapIntensity)):u.isMeshStandardMaterial?(a(g,u),d(g,u),u.isMeshPhysicalMaterial&&h(g,u,y)):u.isMeshMatcapMaterial?(a(g,u),x(g,u)):u.isMeshDepthMaterial?a(g,u):u.isMeshDistanceMaterial?(a(g,u),b(g,u)):u.isMeshNormalMaterial?a(g,u):u.isLineBasicMaterial?(r(g,u),u.isLineDashedMaterial&&o(g,u)):u.isPointsMaterial?l(g,u,m,_):u.isSpriteMaterial?c(g,u):u.isShadowMaterial?(g.color.value.copy(u.color),g.opacity.value=u.opacity):u.isShaderMaterial&&(u.uniformsNeedUpdate=!1)}function a(g,u){g.opacity.value=u.opacity,u.color&&g.diffuse.value.copy(u.color),u.emissive&&g.emissive.value.copy(u.emissive).multiplyScalar(u.emissiveIntensity),u.map&&(g.map.value=u.map,n(u.map,g.mapTransform)),u.alphaMap&&(g.alphaMap.value=u.alphaMap,n(u.alphaMap,g.alphaMapTransform)),u.bumpMap&&(g.bumpMap.value=u.bumpMap,n(u.bumpMap,g.bumpMapTransform),g.bumpScale.value=u.bumpScale,u.side===Yn&&(g.bumpScale.value*=-1)),u.normalMap&&(g.normalMap.value=u.normalMap,n(u.normalMap,g.normalMapTransform),g.normalScale.value.copy(u.normalScale),u.side===Yn&&g.normalScale.value.negate()),u.displacementMap&&(g.displacementMap.value=u.displacementMap,n(u.displacementMap,g.displacementMapTransform),g.displacementScale.value=u.displacementScale,g.displacementBias.value=u.displacementBias),u.emissiveMap&&(g.emissiveMap.value=u.emissiveMap,n(u.emissiveMap,g.emissiveMapTransform)),u.specularMap&&(g.specularMap.value=u.specularMap,n(u.specularMap,g.specularMapTransform)),u.alphaTest>0&&(g.alphaTest.value=u.alphaTest);let m=t.get(u),_=m.envMap,y=m.envMapRotation;_&&(g.envMap.value=_,g.envMapRotation.value.setFromMatrix4(BD.makeRotationFromEuler(y)).transpose(),_.isCubeTexture&&_.isRenderTargetTexture===!1&&g.envMapRotation.value.premultiply(dE),g.reflectivity.value=u.reflectivity,g.ior.value=u.ior,g.refractionRatio.value=u.refractionRatio),u.lightMap&&(g.lightMap.value=u.lightMap,g.lightMapIntensity.value=u.lightMapIntensity,n(u.lightMap,g.lightMapTransform)),u.aoMap&&(g.aoMap.value=u.aoMap,g.aoMapIntensity.value=u.aoMapIntensity,n(u.aoMap,g.aoMapTransform))}function r(g,u){g.diffuse.value.copy(u.color),g.opacity.value=u.opacity,u.map&&(g.map.value=u.map,n(u.map,g.mapTransform))}function o(g,u){g.dashSize.value=u.dashSize,g.totalSize.value=u.dashSize+u.gapSize,g.scale.value=u.scale}function l(g,u,m,_){g.diffuse.value.copy(u.color),g.opacity.value=u.opacity,g.size.value=u.size*m,g.scale.value=_*.5,u.map&&(g.map.value=u.map,n(u.map,g.uvTransform)),u.alphaMap&&(g.alphaMap.value=u.alphaMap,n(u.alphaMap,g.alphaMapTransform)),u.alphaTest>0&&(g.alphaTest.value=u.alphaTest)}function c(g,u){g.diffuse.value.copy(u.color),g.opacity.value=u.opacity,g.rotation.value=u.rotation,u.map&&(g.map.value=u.map,n(u.map,g.mapTransform)),u.alphaMap&&(g.alphaMap.value=u.alphaMap,n(u.alphaMap,g.alphaMapTransform)),u.alphaTest>0&&(g.alphaTest.value=u.alphaTest)}function f(g,u){g.specular.value.copy(u.specular),g.shininess.value=Math.max(u.shininess,1e-4)}function p(g,u){u.gradientMap&&(g.gradientMap.value=u.gradientMap)}function d(g,u){g.metalness.value=u.metalness,u.metalnessMap&&(g.metalnessMap.value=u.metalnessMap,n(u.metalnessMap,g.metalnessMapTransform)),g.roughness.value=u.roughness,u.roughnessMap&&(g.roughnessMap.value=u.roughnessMap,n(u.roughnessMap,g.roughnessMapTransform)),u.envMap&&(g.envMapIntensity.value=u.envMapIntensity)}function h(g,u,m){g.ior.value=u.ior,u.diffuseRoughness>0&&(g.diffuseRoughness.value=u.diffuseRoughness,u.diffuseRoughnessMap&&(g.diffuseRoughnessMap.value=u.diffuseRoughnessMap,n(u.diffuseRoughnessMap,g.diffuseRoughnessMapTransform))),u.sheen>0&&(g.sheenColor.value.copy(u.sheenColor).multiplyScalar(u.sheen),g.sheenRoughness.value=u.sheenRoughness,u.sheenColorMap&&(g.sheenColorMap.value=u.sheenColorMap,n(u.sheenColorMap,g.sheenColorMapTransform)),u.sheenRoughnessMap&&(g.sheenRoughnessMap.value=u.sheenRoughnessMap,n(u.sheenRoughnessMap,g.sheenRoughnessMapTransform))),u.clearcoat>0&&(g.clearcoat.value=u.clearcoat,g.clearcoatRoughness.value=u.clearcoatRoughness,u.clearcoatMap&&(g.clearcoatMap.value=u.clearcoatMap,n(u.clearcoatMap,g.clearcoatMapTransform)),u.clearcoatRoughnessMap&&(g.clearcoatRoughnessMap.value=u.clearcoatRoughnessMap,n(u.clearcoatRoughnessMap,g.clearcoatRoughnessMapTransform)),u.clearcoatNormalMap&&(g.clearcoatNormalMap.value=u.clearcoatNormalMap,n(u.clearcoatNormalMap,g.clearcoatNormalMapTransform),g.clearcoatNormalScale.value.copy(u.clearcoatNormalScale),u.side===Yn&&g.clearcoatNormalScale.value.negate())),u.dispersion>0&&(g.dispersion.value=u.dispersion),u.retroreflectivity>0&&(g.retroreflectivity.value=u.retroreflectivity),u.iridescence>0&&(g.iridescence.value=u.iridescence,g.iridescenceIOR.value=u.iridescenceIOR,g.iridescenceThicknessMinimum.value=u.iridescenceThicknessMinimum,g.iridescenceThicknessMaximum.value=u.iridescenceThicknessMaximum,u.iridescenceMap&&(g.iridescenceMap.value=u.iridescenceMap,n(u.iridescenceMap,g.iridescenceMapTransform)),u.iridescenceThicknessMap&&(g.iridescenceThicknessMap.value=u.iridescenceThicknessMap,n(u.iridescenceThicknessMap,g.iridescenceThicknessMapTransform))),u.transmission>0&&(g.transmission.value=u.transmission,g.transmissionSamplerMap.value=m.texture,g.transmissionSamplerSize.value.set(m.width,m.height),u.transmissionMap&&(g.transmissionMap.value=u.transmissionMap,n(u.transmissionMap,g.transmissionMapTransform)),g.thickness.value=u.thickness,u.thicknessMap&&(g.thicknessMap.value=u.thicknessMap,n(u.thicknessMap,g.thicknessMapTransform)),g.attenuationDistance.value=u.attenuationDistance,g.attenuationColor.value.copy(u.attenuationColor)),u.anisotropy>0&&(g.anisotropyVector.value.set(u.anisotropy*Math.cos(u.anisotropyRotation),u.anisotropy*Math.sin(u.anisotropyRotation)),u.anisotropyMap&&(g.anisotropyMap.value=u.anisotropyMap,n(u.anisotropyMap,g.anisotropyMapTransform))),g.specularIntensity.value=u.specularIntensity,g.specularColor.value.copy(u.specularColor),u.specularColorMap&&(g.specularColorMap.value=u.specularColorMap,n(u.specularColorMap,g.specularColorMapTransform)),u.specularIntensityMap&&(g.specularIntensityMap.value=u.specularIntensityMap,n(u.specularIntensityMap,g.specularIntensityMapTransform))}function x(g,u){u.matcap&&(g.matcap.value=u.matcap)}function b(g,u){let m=t.get(u).light;g.referencePosition.value.setFromMatrixPosition(m.matrixWorld),g.nearDistance.value=m.shadow.camera.near,g.farDistance.value=m.shadow.camera.far}return{refreshFogUniforms:i,refreshMaterialUniforms:s}}function HD(e,t,n,i){let s={},a={};function r(m,_){let y=_.program;i.uniformBlockBinding(m,y,s[m.id])}function o(m,_){let y=s[m.id];y===void 0&&(x(m),y=l(m),s[m.id]=y,m.addEventListener("dispose",g));let T=_.program;i.updateUBOMapping(m,T);let A=t.render.frame;a[m.id]!==A&&(c(m),a[m.id]=A)}function l(m){let _=e.createBuffer(),y=m.__size,T=m.usage;return e.bindBuffer(e.UNIFORM_BUFFER,_),e.bufferData(e.UNIFORM_BUFFER,y,T),e.bindBuffer(e.UNIFORM_BUFFER,null),_}function c(m){let _=s[m.id],y=m.uniforms,T=m.__cache;e.bindBuffer(e.UNIFORM_BUFFER,_);for(let A=0,v=y.length;A<v;A++){let S=y[A];if(Array.isArray(S))for(let D=0,C=S.length;D<C;D++)f(S[D],A,D,T);else f(S,A,0,T)}e.bindBuffer(e.UNIFORM_BUFFER,null)}function f(m,_,y,T){if(d(m,_,y,T)===!0){let A=m.__offset,v=m.value;if(Array.isArray(v)){let S=0;for(let D=0;D<v.length;D++){let C=v[D],L=b(C,!0);p(C,m.__data,S),S+=L.storage/Float32Array.BYTES_PER_ELEMENT}}else p(v,m.__data,0);e.bufferSubData(e.UNIFORM_BUFFER,A,m.__data)}}function p(m,_,y){typeof m=="number"||typeof m=="boolean"?_[y]=m:m.isMatrix3?(_[y]=m.elements[0],_[y+1]=m.elements[1],_[y+2]=m.elements[2],_[y+3]=0,_[y+4]=m.elements[3],_[y+5]=m.elements[4],_[y+6]=m.elements[5],_[y+7]=0,_[y+8]=m.elements[6],_[y+9]=m.elements[7],_[y+10]=m.elements[8],_[y+11]=0):ArrayBuffer.isView(m)?_.set(m.subarray(0,_.length-y),y):m.toArray(_,y)}function d(m,_,y,T){let A=m.value,v=_+"_"+y;if(Array.isArray(A)){T[v]===void 0&&(T[v]=[]);let S=T[v],D=!1;for(let C=0;C<A.length;C++)h(A[C],S,C)===!0&&(D=!0);return D}return h(A,T,v)}function h(m,_,y){if(_[y]===void 0)return typeof m=="number"||typeof m=="boolean"?_[y]=m:ArrayBuffer.isView(m)?_[y]=m.slice():_[y]=m.clone(),!0;{let T=_[y];if(typeof m=="number"||typeof m=="boolean"){if(T!==m)return _[y]=m,!0}else{if(ArrayBuffer.isView(m))return!0;if(T.equals(m)===!1)return T.copy(m),!0}}return!1}function x(m){let _=m.uniforms,y=0,T=16;for(let v=0,S=_.length;v<S;v++){let D=Array.isArray(_[v])?_[v]:[_[v]];for(let C=0,L=D.length;C<L;C++){let F=D[C],P=Array.isArray(F.value)?F.value:[F.value],N=Array.isArray(_[v])||Array.isArray(F.value),z=y;for(let X=0,it=P.length;X<it;X++){let Y=P[X],et=b(Y,N),st=y%T,St=st%et.boundary,Pt=st+St;y+=St,Pt!==0&&T-Pt<et.storage&&(y+=T-Pt),X===0&&(z=y),y+=et.storage}let W=F.type==="int"?Int32Array:F.type==="uint"?Uint32Array:Float32Array;F.__data=new W((y-z)/Float32Array.BYTES_PER_ELEMENT),F.__offset=z}}let A=y%T;return A>0&&(y+=T-A),m.__size=y,m.__cache={},this}function b(m,_){let y={boundary:0,storage:0};return typeof m=="number"||typeof m=="boolean"?(y.boundary=4,y.storage=4):m.isVector2?(y.boundary=8,y.storage=8):m.isVector3||m.isColor?(y.boundary=16,y.storage=12):m.isVector4?(y.boundary=16,y.storage=16):m.isMatrix3?(y.boundary=16,y.storage=48):m.isMatrix4?(y.boundary=16,y.storage=64):m.isTexture?Ft("WebGLRenderer: Texture samplers can not be part of an uniforms group."):ArrayBuffer.isView(m)?(y.boundary=16,y.storage=m.byteLength):Ft("WebGLRenderer: Unsupported uniform value type.",m),_===!0&&(y.boundary=16,y.storage=Math.ceil(y.storage/16)*16),y}function g(m){let _=m.target;_.removeEventListener("dispose",g),e.deleteBuffer(s[_.id]),delete s[_.id],delete a[_.id]}function u(){for(let m in s)e.deleteBuffer(s[m]);s={},a={}}return{bind:r,update:o,dispose:u}}function kD(){return bs===null&&(bs=new Lf(GD,16,16,Ja,Ji),bs.name="DFG_LUT",bs.minFilter=Xn,bs.magFilter=Xn,bs.wrapS=ms,bs.wrapT=ms,bs.generateMipmaps=!1,bs.needsUpdate=!0),bs}var a2,r2,o2,l2,c2,u2,d2,f2,h2,p2,m2,g2,v2,x2,_2,y2,b2,S2,M2,E2,w2,T2,A2,C2,R2,N2,D2,L2,O2,U2,I2,P2,F2,B2,z2,H2,G2,k2,V2,X2,W2,q2,Y2,Z2,K2,J2,Q2,j2,$2,t3,e3,n3,i3,s3,a3,r3,o3,l3,c3,u3,d3,f3,h3,p3,m3,g3,v3,x3,_3,y3,b3,S3,M3,E3,w3,T3,A3,C3,R3,N3,D3,L3,O3,U3,I3,P3,F3,B3,z3,H3,G3,k3,V3,X3,W3,q3,Y3,Z3,K3,J3,Q3,j3,$3,tR,eR,nR,iR,sR,aR,rR,oR,lR,cR,uR,dR,fR,hR,pR,mR,gR,vR,xR,_R,yR,bR,SR,MR,ER,wR,TR,AR,CR,RR,NR,DR,LR,OR,UR,IR,PR,FR,Qt,xt,Ss,Fh,BR,nE,eu,UM,XR,WR,iE,sE,qR,YR,ZR,zh,aN,aE,rE,oE,lE,cE,uE,BM,zM,HM,GM,kM,xv,_v,yv,gv,pl,ZN,KN,WM,$N,Bh,aD,oD,cD,dD,hD,gD,Sv,Mv,ED,CD,RD,ND,DD,tE,$c,vv,PD,FD,Ev,wv,BD,dE,GD,bs,Hh,fE=Fi(()=>{mv();mv();a2=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,r2=`#ifdef USE_ALPHAHASH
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
#endif`,o2=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,l2=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,c2=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,u2=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,d2=`#ifdef USE_AOMAP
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
#endif`,f2=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,h2=`#ifdef USE_BATCHING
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
#endif`,p2=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,m2=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,g2=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,v2=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,x2=`#ifdef USE_IRIDESCENCE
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
#endif`,_2=`#ifdef USE_BUMPMAP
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
#endif`,y2=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,b2=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,S2=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,M2=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,E2=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,w2=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,T2=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,A2=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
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
#endif`,C2=`#define PI 3.141592653589793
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
} // validated`,R2=`vec3 transformedNormal = objectNormal;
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
#endif`,N2=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,D2=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,L2=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,O2=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,U2="gl_FragColor = linearToOutputTexel( gl_FragColor );",I2=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,P2=`#ifdef USE_ENVMAP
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
#endif`,F2=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform mat3 envMapRotation;
	uniform samplerCube envMap;
	#ifdef ENVMAP_TYPE_PMREM
		float roughnessToMip( const in float roughness ) {
			float r = clamp( roughness, 0.0, 1.0 );
			return ENVMAP_MAX_LOD * r * ( 2.0 - r );
		}
	#endif
#endif`,B2=`#ifdef USE_ENVMAP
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
#endif`,z2=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,H2=`#ifdef USE_ENVMAP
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
#endif`,G2=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,k2=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,V2=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,X2=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,W2=`#ifdef USE_GRADIENTMAP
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
}`,q2=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,Y2=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,Z2=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,K2=`uniform bool receiveShadow;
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
#include <lightprobes_pars_fragment>`,J2=`#ifdef USE_ENVMAP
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
#endif`,Q2=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,j2=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,$2=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,t3=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,e3=`PhysicalMaterial material;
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
#endif`,n3=`uniform sampler2D dfgLUT;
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
}`,i3=`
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
#endif`,s3=`#if defined( RE_IndirectDiffuse )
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
#endif`,a3=`#if defined( RE_IndirectDiffuse )
	#if defined( LAMBERT ) || defined( PHONG )
		irradiance += iblIrradiance;
	#endif
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,r3=`#if NUM_LIGHT_PROBE_GRIDS > 0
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
#endif`,o3=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,l3=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,c3=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,u3=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,d3=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,f3=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,h3=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,p3=`#if defined( USE_POINTS_UV )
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
#endif`,m3=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,g3=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,v3=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,x3=`#if defined( USE_MORPHCOLORS )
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
#endif`,_3=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,y3=`#ifdef USE_MORPHTARGETS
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
#endif`,b3=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,S3=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,M3=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,E3=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,w3=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,T3=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
		#ifdef FLIP_SIDED
			vBitangent = - vBitangent;
		#endif
	#endif
#endif`,A3=`#ifdef USE_NORMALMAP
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
#endif`,C3=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,R3=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,N3=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,D3=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,L3=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,O3=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,U3=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,I3=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,P3=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,F3=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,B3=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,z3=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,H3=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,G3=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,k3=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_SUN_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,V3=`float getShadowMask() {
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
}`,X3=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,W3=`#ifdef USE_SKINNING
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
#endif`,q3=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,Y3=`#ifdef USE_SKINNING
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
#endif`,Z3=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,K3=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,J3=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,Q3=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,j3=`#ifdef USE_TRANSMISSION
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
#endif`,$3=`#ifdef USE_TRANSMISSION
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
#endif`,tR=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,eR=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,nR=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,iR=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,sR=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,aR=`uniform sampler2D t2D;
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
}`,rR=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,oR=`uniform float backgroundBlurriness;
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
}`,lR=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,cR=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,uR=`#include <common>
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
}`,dR=`#if DEPTH_PACKING == 3200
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
}`,fR=`#define DISTANCE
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
}`,hR=`#define DISTANCE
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
}`,pR=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,mR=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,gR=`uniform float scale;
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
}`,vR=`uniform vec3 diffuse;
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
}`,xR=`#include <common>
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
}`,_R=`uniform vec3 diffuse;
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
}`,yR=`#define LAMBERT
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
}`,bR=`#define LAMBERT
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
}`,SR=`#define MATCAP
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
}`,MR=`#define MATCAP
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
}`,ER=`#define NORMAL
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
}`,wR=`#define NORMAL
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
}`,TR=`#define PHONG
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
}`,AR=`#define PHONG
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
}`,CR=`#define STANDARD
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
}`,RR=`#define STANDARD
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
}`,NR=`#define TOON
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
}`,DR=`#define TOON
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
}`,LR=`uniform float size;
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
}`,OR=`uniform vec3 diffuse;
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
}`,UR=`#include <common>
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
}`,IR=`uniform vec3 color;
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
}`,PR=`uniform float rotation;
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
}`,FR=`uniform vec3 diffuse;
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
}`,Qt={alphahash_fragment:a2,alphahash_pars_fragment:r2,alphamap_fragment:o2,alphamap_pars_fragment:l2,alphatest_fragment:c2,alphatest_pars_fragment:u2,aomap_fragment:d2,aomap_pars_fragment:f2,batching_pars_vertex:h2,batching_vertex:p2,begin_vertex:m2,beginnormal_vertex:g2,bsdfs:v2,iridescence_fragment:x2,bumpmap_pars_fragment:_2,clipping_planes_fragment:y2,clipping_planes_pars_fragment:b2,clipping_planes_pars_vertex:S2,clipping_planes_vertex:M2,color_fragment:E2,color_pars_fragment:w2,color_pars_vertex:T2,color_vertex:A2,common:C2,defaultnormal_vertex:R2,displacementmap_pars_vertex:N2,displacementmap_vertex:D2,emissivemap_fragment:L2,emissivemap_pars_fragment:O2,colorspace_fragment:U2,colorspace_pars_fragment:I2,envmap_fragment:P2,envmap_common_pars_fragment:F2,envmap_pars_fragment:B2,envmap_pars_vertex:z2,envmap_physical_pars_fragment:J2,envmap_vertex:H2,fog_vertex:G2,fog_pars_vertex:k2,fog_fragment:V2,fog_pars_fragment:X2,gradientmap_pars_fragment:W2,lightmap_pars_fragment:q2,lights_lambert_fragment:Y2,lights_lambert_pars_fragment:Z2,lights_pars_begin:K2,lights_toon_fragment:Q2,lights_toon_pars_fragment:j2,lights_phong_fragment:$2,lights_phong_pars_fragment:t3,lights_physical_fragment:e3,lights_physical_pars_fragment:n3,lights_fragment_begin:i3,lights_fragment_maps:s3,lights_fragment_end:a3,lightprobes_pars_fragment:r3,logdepthbuf_fragment:o3,logdepthbuf_pars_fragment:l3,logdepthbuf_pars_vertex:c3,logdepthbuf_vertex:u3,map_fragment:d3,map_pars_fragment:f3,map_particle_fragment:h3,map_particle_pars_fragment:p3,metalnessmap_fragment:m3,metalnessmap_pars_fragment:g3,morphinstance_vertex:v3,morphcolor_vertex:x3,morphnormal_vertex:_3,morphtarget_pars_vertex:y3,morphtarget_vertex:b3,normal_fragment_begin:S3,normal_fragment_maps:M3,normal_pars_fragment:E3,normal_pars_vertex:w3,normal_vertex:T3,normalmap_pars_fragment:A3,clearcoat_normal_fragment_begin:C3,clearcoat_normal_fragment_maps:R3,clearcoat_pars_fragment:N3,iridescence_pars_fragment:D3,opaque_fragment:L3,packing:O3,premultiplied_alpha_fragment:U3,project_vertex:I3,dithering_fragment:P3,dithering_pars_fragment:F3,roughnessmap_fragment:B3,roughnessmap_pars_fragment:z3,shadowmap_pars_fragment:H3,shadowmap_pars_vertex:G3,shadowmap_vertex:k3,shadowmask_pars_fragment:V3,skinbase_vertex:X3,skinning_pars_vertex:W3,skinning_vertex:q3,skinnormal_vertex:Y3,specularmap_fragment:Z3,specularmap_pars_fragment:K3,tonemapping_fragment:J3,tonemapping_pars_fragment:Q3,transmission_fragment:j3,transmission_pars_fragment:$3,uv_pars_fragment:tR,uv_pars_vertex:eR,uv_vertex:nR,worldpos_vertex:iR,background_vert:sR,background_frag:aR,backgroundCube_vert:rR,backgroundCube_frag:oR,cube_vert:lR,cube_frag:cR,depth_vert:uR,depth_frag:dR,distance_vert:fR,distance_frag:hR,equirect_vert:pR,equirect_frag:mR,linedashed_vert:gR,linedashed_frag:vR,meshbasic_vert:xR,meshbasic_frag:_R,meshlambert_vert:yR,meshlambert_frag:bR,meshmatcap_vert:SR,meshmatcap_frag:MR,meshnormal_vert:ER,meshnormal_frag:wR,meshphong_vert:TR,meshphong_frag:AR,meshphysical_vert:CR,meshphysical_frag:RR,meshtoon_vert:NR,meshtoon_frag:DR,points_vert:LR,points_frag:OR,shadow_vert:UR,shadow_frag:IR,sprite_vert:PR,sprite_frag:FR},xt={common:{diffuse:{value:new Zt(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new kt},alphaMap:{value:null},alphaMapTransform:{value:new kt},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new kt}},envmap:{envMap:{value:null},envMapRotation:{value:new kt},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new kt}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new kt}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new kt},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new kt},normalScale:{value:new te(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new kt},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new kt}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new kt}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new kt}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new Zt(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:[]},probesMin:{value:[]},probesMax:{value:[]},probesResolution:{value:[]}},points:{diffuse:{value:new Zt(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new kt},alphaTest:{value:0},uvTransform:{value:new kt}},sprite:{diffuse:{value:new Zt(16777215)},opacity:{value:1},center:{value:new te(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new kt},alphaMap:{value:null},alphaMapTransform:{value:new kt},alphaTest:{value:0}}},Ss={basic:{uniforms:Pn([xt.common,xt.specularmap,xt.envmap,xt.aomap,xt.lightmap,xt.fog]),vertexShader:Qt.meshbasic_vert,fragmentShader:Qt.meshbasic_frag},lambert:{uniforms:Pn([xt.common,xt.specularmap,xt.envmap,xt.aomap,xt.lightmap,xt.emissivemap,xt.bumpmap,xt.normalmap,xt.displacementmap,xt.fog,xt.lights,{emissive:{value:new Zt(0)},envMapIntensity:{value:1}}]),vertexShader:Qt.meshlambert_vert,fragmentShader:Qt.meshlambert_frag},phong:{uniforms:Pn([xt.common,xt.specularmap,xt.envmap,xt.aomap,xt.lightmap,xt.emissivemap,xt.bumpmap,xt.normalmap,xt.displacementmap,xt.fog,xt.lights,{emissive:{value:new Zt(0)},specular:{value:new Zt(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:Qt.meshphong_vert,fragmentShader:Qt.meshphong_frag},standard:{uniforms:Pn([xt.common,xt.envmap,xt.aomap,xt.lightmap,xt.emissivemap,xt.bumpmap,xt.normalmap,xt.displacementmap,xt.roughnessmap,xt.metalnessmap,xt.fog,xt.lights,{emissive:{value:new Zt(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:Qt.meshphysical_vert,fragmentShader:Qt.meshphysical_frag},toon:{uniforms:Pn([xt.common,xt.aomap,xt.lightmap,xt.emissivemap,xt.bumpmap,xt.normalmap,xt.displacementmap,xt.gradientmap,xt.fog,xt.lights,{emissive:{value:new Zt(0)}}]),vertexShader:Qt.meshtoon_vert,fragmentShader:Qt.meshtoon_frag},matcap:{uniforms:Pn([xt.common,xt.bumpmap,xt.normalmap,xt.displacementmap,xt.fog,{matcap:{value:null}}]),vertexShader:Qt.meshmatcap_vert,fragmentShader:Qt.meshmatcap_frag},points:{uniforms:Pn([xt.points,xt.fog]),vertexShader:Qt.points_vert,fragmentShader:Qt.points_frag},dashed:{uniforms:Pn([xt.common,xt.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:Qt.linedashed_vert,fragmentShader:Qt.linedashed_frag},depth:{uniforms:Pn([xt.common,xt.displacementmap]),vertexShader:Qt.depth_vert,fragmentShader:Qt.depth_frag},normal:{uniforms:Pn([xt.common,xt.bumpmap,xt.normalmap,xt.displacementmap,{opacity:{value:1}}]),vertexShader:Qt.meshnormal_vert,fragmentShader:Qt.meshnormal_frag},sprite:{uniforms:Pn([xt.sprite,xt.fog]),vertexShader:Qt.sprite_vert,fragmentShader:Qt.sprite_frag},background:{uniforms:{uvTransform:{value:new kt},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:Qt.background_vert,fragmentShader:Qt.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new kt}},vertexShader:Qt.backgroundCube_vert,fragmentShader:Qt.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:Qt.cube_vert,fragmentShader:Qt.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:Qt.equirect_vert,fragmentShader:Qt.equirect_frag},distance:{uniforms:Pn([xt.common,xt.displacementmap,{referencePosition:{value:new V},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:Qt.distance_vert,fragmentShader:Qt.distance_frag},shadow:{uniforms:Pn([xt.lights,xt.fog,{color:{value:new Zt(0)},opacity:{value:1}}]),vertexShader:Qt.shadow_vert,fragmentShader:Qt.shadow_frag}};Ss.physical={uniforms:Pn([Ss.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new kt},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new kt},clearcoatNormalScale:{value:new te(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new kt},diffuseRoughness:{value:0},diffuseRoughnessMap:{value:null},diffuseRoughnessMapTransform:{value:new kt},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new kt},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new kt},sheen:{value:0},sheenColor:{value:new Zt(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new kt},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new kt},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new kt},transmissionSamplerSize:{value:new te},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new kt},attenuationDistance:{value:0},attenuationColor:{value:new Zt(0)},specularColor:{value:new Zt(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new kt},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new kt},anisotropyVector:{value:new te},anisotropyMap:{value:null},anisotropyMapTransform:{value:new kt}}]),vertexShader:Qt.meshphysical_vert,fragmentShader:Qt.meshphysical_frag};Fh={r:0,b:0,g:0},BR=new Be,nE=new kt;nE.set(-1,0,0,0,1,0,0,0,1);eu=class extends xi{constructor(t=1,n={}){super(t,t,n),this.isWebGLCubeRenderTarget=!0;let i={width:t,height:t,depth:1},s=[i,i,i,i,i,i];this.texture=new Oc(s),this._setTextureOptions(n),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(t,n){this.texture.type=n.type,this.texture.colorSpace=n.colorSpace,this.texture.generateMipmaps=n.generateMipmaps,this.texture.minFilter=n.minFilter,this.texture.magFilter=n.magFilter;let i={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},s=new Me(5,5,5),a=new _s({name:"CubemapFromEquirect",uniforms:Fr(i.uniforms),vertexShader:i.vertexShader,fragmentShader:i.fragmentShader,side:Yn,blending:Or});a.uniforms.tEquirect.value=n;let r=new Rt(s,a),o=n.minFilter;return n.minFilter===ta&&(n.minFilter=Xn),new cl(1,10,this).update(t,r),n.minFilter=o,r.geometry.dispose(),r.material.dispose(),this}clear(t,n=!0,i=!0,s=!0){let a=t.getRenderTarget();for(let r=0;r<6;r++)t.setRenderTarget(this,r),t.clear(n,i,s);t.setRenderTarget(a)}},UM=256,XR=3,WR=20,iE=256,sE=16,qR=3,YR=new V,ZR=new Zt,zh=class e{constructor(t){this._renderer=t,this._cubeSize=0,this._sourceTarget=null,this._cubeCamera=new cl(1,10,null),this._boxMesh=new Rt(new Me(5,5,5),null),this._cubemapMaterial=null,this._equirectMaterial=null,this._blurMaterial=null,this._ggxMaterial=null,this._integrationMaterial=null}fromScene(t,n=0,i=.1,s=100,a={}){let{size:r=256,position:o=YR}=a,l=this._renderer;this._setSize(r);let c=this._allocateTarget(),f=this._getSourceTarget(!0);n>0&&(f.texture.mipmapsAutoUpdate=!1);let p=l.autoClear,d=l.autoClearColor,h=l.autoClearDepth,x=l.autoClearStencil,b=t.background;l.autoClear=!0,l.autoClearColor=!0,l.autoClearDepth=!0,l.autoClearStencil=!0,b===null&&(t.background=l.getClearColor(ZR));let g=new cl(i,s,f);return g.position.copy(o),g.update(l,t),l.autoClear=p,l.autoClearColor=d,l.autoClearDepth=h,l.autoClearStencil=x,t.background=b,n>0&&(f.texture.mipmapsAutoUpdate=!0,this._blur(c,n)),this._applyPMREM(c),c}fromEquirectangular(t,n=null){return this._fromTexture(t,n)}fromCubemap(t,n=null){return this._fromTexture(t,n)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=FM(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=PM(),this._compileMaterial(this._equirectMaterial))}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._integrationMaterial!==null&&this._integrationMaterial.dispose(),this._boxMesh.geometry.dispose()}static lodToRoughness(t,n){return n>0?1-Math.sqrt(1-t/n):0}_setSize(t){this._cubeSize=Math.max(UM,RM(t))}_fromTexture(t,n){t.mapping===Ir||t.mapping===fl?this._setSize(t.image.length===0?UM:t.image[0].width||t.image[0].image.width):this._setSize(t.image.width/4);let i=n||this._allocateTarget();return this._textureToCubemap(t),this._applyPMREM(i),i}_allocateTarget(){let t=this._cubeSize,n=IM(t,!1,!1),i=Math.log2(t)-XR;for(let s=0;s<=i;s++)n.texture.mipmaps.push({width:t>>s,height:t>>s});return n.texture.name="PMREM",n.texture.isPMREMTexture=!0,n}_getSourceTarget(t=!1){let n=this._cubeSize,i=this._sourceTarget;return(i===null||i.width!==n||t&&i.depthBuffer===!1)&&(i!==null&&i.dispose(),this._sourceTarget=IM(n,!0,t)),this._sourceTarget}_compileMaterial(t){this._boxMesh.material=t,this._renderer.compile(this._boxMesh,this._cubeCamera.children[0])}_renderCube(t,n,i){let s=this._boxMesh,a=this._cubeCamera;s.material=i,a.renderTarget=t,a.activeMipmapLevel=n;let r=t.width>>n;t.viewport.set(0,0,r,r),a.update(this._renderer,s),t.viewport.set(0,0,t.width,t.height)}_textureToCubemap(t){let n;t.mapping===Ir||t.mapping===fl?(this._cubemapMaterial===null&&(this._cubemapMaterial=FM()),n=this._cubemapMaterial,n.uniforms.flipEnvMap.value=t.isRenderTargetTexture===!1?-1:1):(this._equirectMaterial===null&&(this._equirectMaterial=PM()),n=this._equirectMaterial),n.uniforms.envMap.value=t,this._renderCube(this._getSourceTarget(),0,n)}_applyPMREM(t){this._ggxMaterial===null&&(this._ggxMaterial=KR(),this._integrationMaterial=JR());let n=this._cubeSize,i=t.texture.mipmaps.length-1,s=this._ggxMaterial.uniforms;s.envMap.value=this._sourceTarget.texture;let a=this._integrationMaterial.uniforms;a.envMap.value=this._sourceTarget.texture,a.sourceLod.value=Math.log2(n/sE);for(let r=0;r<=i;r++){let o=e.lodToRoughness(r,i);if(r>i-qR)a.roughness.value=o,this._renderCube(t,r,this._integrationMaterial);else{let l=o>0?Math.log2(n)+.5*Math.log2(6/(iE*Math.pow(o,4)))+.5:0;s.roughness.value=o,s.lodBias.value=l,this._renderCube(t,r,this._ggxMaterial)}}}_blur(t,n){this._blurMaterial===null&&(this._blurMaterial=QR());let i=this._blurMaterial,s=i.uniforms,a=this._sourceTarget;s.sigma.value=Math.min(n,Math.PI)/Math.SQRT2,s.envMap.value=a.texture,this._renderCube(t,0,i),s.envMap.value=t.texture,this._renderCube(a,0,i)}};aN={[H0]:"LINEAR_TONE_MAPPING",[G0]:"REINHARD_TONE_MAPPING",[k0]:"CINEON_TONE_MAPPING",[Xc]:"ACES_FILMIC_TONE_MAPPING",[X0]:"AGX_TONE_MAPPING",[W0]:"NEUTRAL_TONE_MAPPING",[V0]:"CUSTOM_TONE_MAPPING"};aE=new Wn,rE=new Qs(1,1),oE=new Uc(1),lE=new Cc,cE=new Df,uE=new Oc,BM=[],zM=[],HM=new Float32Array(16),GM=new Float32Array(9),kM=new Float32Array(4);xv=class{constructor(t,n,i){this.id=t,this.addr=i,this.cache=[],this.type=n.type,this.setValue=TN(n.type)}},_v=class{constructor(t,n,i){this.id=t,this.addr=i,this.cache=[],this.type=n.type,this.size=n.size,this.setValue=qN(n.type)}},yv=class{constructor(t){this.id=t,this.seq=[],this.map={}}setValue(t,n,i){let s=this.seq;for(let a=0,r=s.length;a!==r;++a){let o=s[a];o.setValue(t,n[o.id],i)}}},gv=/(\w+)(\])?(\[|\.)?/g;pl=class{constructor(t,n){this.seq=[],this.map={};let i=t.getProgramParameter(n,t.ACTIVE_UNIFORMS);for(let r=0;r<i;++r){let o=t.getActiveUniform(n,r),l=t.getUniformLocation(n,o.name);YN(o,l,this)}let s=[],a=[];for(let r of this.seq)r.type===t.SAMPLER_2D_SHADOW||r.type===t.SAMPLER_CUBE_SHADOW||r.type===t.SAMPLER_2D_ARRAY_SHADOW?s.push(r):a.push(r);s.length>0&&(this.seq=s.concat(a))}setValue(t,n,i,s){let a=this.map[n];a!==void 0&&a.setValue(t,i,s)}setOptional(t,n,i){let s=n[i];s!==void 0&&this.setValue(t,i,s)}static upload(t,n,i,s){for(let a=0,r=n.length;a!==r;++a){let o=n[a],l=i[o.id];l.needsUpdate!==!1&&o.setValue(t,l.value,s)}}static seqWithValue(t,n){let i=[];for(let s=0,a=t.length;s!==a;++s){let r=t[s];r.id in n&&i.push(r)}return i}};ZN=37297,KN=0;WM=new kt;$N={[H0]:"Linear",[G0]:"Reinhard",[k0]:"Cineon",[Xc]:"ACESFilmic",[X0]:"AgX",[W0]:"Neutral",[V0]:"Custom"};Bh=new V;aD=/^[ \t]*#include +<([\w\d./]+)>/gm;oD=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;cD={[Vc]:"SHADOWMAP_TYPE_PCF",[ul]:"SHADOWMAP_TYPE_VSM"};dD={[fl]:"ENVMAP_MODE_REFRACTION"};hD={[z0]:"ENVMAP_BLENDING_MULTIPLY",[hM]:"ENVMAP_BLENDING_MIX",[pM]:"ENVMAP_BLENDING_ADD"};gD=0,Sv=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(t,n,i){let s=this._getShaderCacheForMaterial(t);return s.has(n)===!1&&(s.add(n),n.usedTimes++),s.has(i)===!1&&(s.add(i),i.usedTimes++),this}remove(t){let n=this.materialCache.get(t);for(let i of n)i.usedTimes--,i.usedTimes===0&&this.shaderCache.delete(i.code);return this.materialCache.delete(t),this}getVertexShaderStage(t){return this._getShaderStage(t.vertexShader)}getFragmentShaderStage(t){return this._getShaderStage(t.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(t){let n=this.materialCache,i=n.get(t);return i===void 0&&(i=new Set,n.set(t,i)),i}_getShaderStage(t){let n=this.shaderCache,i=n.get(t);return i===void 0&&(i=new Mv(t),n.set(t,i)),i}},Mv=class{constructor(t){this.id=gD++,this.code=t,this.usedTimes=0}};ED=0;CD=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,RD=`uniform sampler2D shadow_pass;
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
}`,ND=[new V(1,0,0),new V(-1,0,0),new V(0,1,0),new V(0,-1,0),new V(0,0,1),new V(0,0,-1)],DD=[new V(0,-1,0),new V(0,-1,0),new V(0,0,1),new V(0,0,-1),new V(0,-1,0),new V(0,-1,0)],tE=new Be,$c=new V,vv=new V;PD=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,FD=`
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

}`,Ev=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(t,n){if(this.texture===null){let i=new Ic(t.texture);(t.depthNear!==n.depthNear||t.depthFar!==n.depthFar)&&(this.depthNear=t.depthNear,this.depthFar=t.depthFar),this.texture=i}}getMesh(t){if(this.texture!==null&&this.mesh===null){let n=t.cameras[0].viewport,i=new _s({vertexShader:PD,fragmentShader:FD,uniforms:{depthColor:{value:this.texture},depthWidth:{value:n.z},depthHeight:{value:n.w}}});this.mesh=new Rt(new js(20,20),i)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},wv=class extends vs{constructor(t,n){super();let i=this,s=null,a=1,r=null,o="local-floor",l=1,c=null,f=null,p=null,d=null,h=null,x=null,b=typeof XRWebGLBinding!="undefined",g=new Ev,u={},m=n.getContextAttributes(),_=null,y=null,T=[],A=[],v=new te,S=null,D=null,C=new vi;C.viewport=new Ve;let L=new vi;L.viewport=new Ve;let F=[C,L],P=new Zf,N=null,z=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(Q){let ht=T[Q];return ht===void 0&&(ht=new il,T[Q]=ht),ht.getTargetRaySpace()},this.getControllerGrip=function(Q){let ht=T[Q];return ht===void 0&&(ht=new il,T[Q]=ht),ht.getGripSpace()},this.getHand=function(Q){let ht=T[Q];return ht===void 0&&(ht=new il,T[Q]=ht),ht.getHandSpace()};function W(Q){let ht=A.indexOf(Q.inputSource);if(ht===-1)return;let _t=T[ht];_t!==void 0&&(_t.update(Q.inputSource,Q.frame,c||r),_t.dispatchEvent({type:Q.type,data:Q.inputSource}))}function X(){s.removeEventListener("select",W),s.removeEventListener("selectstart",W),s.removeEventListener("selectend",W),s.removeEventListener("squeeze",W),s.removeEventListener("squeezestart",W),s.removeEventListener("squeezeend",W),s.removeEventListener("end",X),s.removeEventListener("inputsourceschange",it);for(let Q=0;Q<T.length;Q++){let ht=A[Q];ht!==null&&(A[Q]=null,T[Q].disconnect(ht))}N=null,z=null,g.reset();for(let Q in u)delete u[Q];if(t.setRenderTarget(_),h=null,d=null,p=null,s=null,y=null,Pt.stop(),i.isPresenting=!1,t.setPixelRatio(S),t.setSize(v.width,v.height,!1),D!==null){let Q=D.camera;Q.fov=D.fov,Q.zoom=D.zoom,Q.updateProjectionMatrix(),D=null}i.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(Q){a=Q,i.isPresenting===!0&&Ft("WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(Q){o=Q,i.isPresenting===!0&&Ft("WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||r},this.setReferenceSpace=function(Q){c=Q},this.getBaseLayer=function(){return d!==null?d:h},this.getBinding=function(){return p===null&&b&&(p=new XRWebGLBinding(s,n)),p},this.getFrame=function(){return x},this.getSession=function(){return s},this.setSession=async function(Q){if(s=Q,s!==null){if(_=t.getRenderTarget(),s.addEventListener("select",W),s.addEventListener("selectstart",W),s.addEventListener("selectend",W),s.addEventListener("squeeze",W),s.addEventListener("squeezestart",W),s.addEventListener("squeezeend",W),s.addEventListener("end",X),s.addEventListener("inputsourceschange",it),m.xrCompatible!==!0&&await n.makeXRCompatible(),S=t.getPixelRatio(),t.getSize(v),b&&"createProjectionLayer"in XRWebGLBinding.prototype){let _t=null,Nt=null,pt=null;m.depth&&(pt=m.stencil?n.DEPTH24_STENCIL8:n.DEPTH_COMPONENT24,_t=m.stencil?ea:Ks,Nt=m.stencil?Pr:Zi);let Bt={colorFormat:n.RGBA8,depthFormat:pt,scaleFactor:a};p=this.getBinding(),d=p.createProjectionLayer(Bt),s.updateRenderState({layers:[d]}),t.setPixelRatio(1),t.setSize(d.textureWidth,d.textureHeight,!1),y=new xi(d.textureWidth,d.textureHeight,{format:Qi,type:ni,depthTexture:new Qs(d.textureWidth,d.textureHeight,Nt,void 0,void 0,void 0,void 0,void 0,void 0,_t),stencilBuffer:m.stencil,colorSpace:t.outputColorSpace,samples:m.antialias?4:0,resolveDepthBuffer:d.ignoreDepthValues===!1,resolveStencilBuffer:d.ignoreDepthValues===!1,storeMultisampledDepthBuffer:d.ignoreDepthValues===!1,storeMultisampledStencilBuffer:d.ignoreDepthValues===!1})}else{let _t={antialias:m.antialias,alpha:!0,depth:m.depth,stencil:m.stencil,framebufferScaleFactor:a};h=new XRWebGLLayer(s,n,_t),s.updateRenderState({baseLayer:h}),t.setPixelRatio(1),t.setSize(h.framebufferWidth,h.framebufferHeight,!1),y=new xi(h.framebufferWidth,h.framebufferHeight,{format:Qi,type:ni,colorSpace:t.outputColorSpace,stencilBuffer:m.stencil,resolveDepthBuffer:h.ignoreDepthValues===!1,resolveStencilBuffer:h.ignoreDepthValues===!1,storeMultisampledDepthBuffer:h.ignoreDepthValues===!1,storeMultisampledStencilBuffer:h.ignoreDepthValues===!1})}y.isXRRenderTarget=!0,this.setFoveation(l),c=null,r=await s.requestReferenceSpace(o),Pt.setContext(s),Pt.start(),i.isPresenting=!0,i.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return g.getDepthTexture()};function it(Q){for(let ht=0;ht<Q.removed.length;ht++){let _t=Q.removed[ht],Nt=A.indexOf(_t);Nt>=0&&(A[Nt]=null,T[Nt].disconnect(_t))}for(let ht=0;ht<Q.added.length;ht++){let _t=Q.added[ht],Nt=A.indexOf(_t);if(Nt===-1){for(let Bt=0;Bt<T.length;Bt++)if(Bt>=A.length){A.push(_t),Nt=Bt;break}else if(A[Bt]===null){A[Bt]=_t,Nt=Bt;break}if(Nt===-1)break}let pt=T[Nt];pt&&pt.connect(_t)}}function Y(Q,ht){ht===null?Q.matrixWorld.copy(Q.matrix):Q.matrixWorld.multiplyMatrices(ht.matrixWorld,Q.matrix),Q.matrixWorldInverse.copy(Q.matrixWorld).invert()}this.updateCamera=function(Q){if(s===null)return;let ht=Q.near,_t=Q.far;g.texture!==null&&(g.depthNear>0&&(ht=g.depthNear),g.depthFar>0&&(_t=g.depthFar)),P.near=L.near=C.near=ht,P.far=L.far=C.far=_t,(N!==P.near||z!==P.far)&&(s.updateRenderState({depthNear:P.near,depthFar:P.far}),N=P.near,z=P.far),P.layers.mask=Q.layers.mask|6,C.layers.mask=P.layers.mask&-5,L.layers.mask=P.layers.mask&-3;let Nt=Q.parent,pt=P.cameras;Y(P,Nt);for(let Bt=0;Bt<pt.length;Bt++)Y(pt[Bt],Nt);P.projectionMatrix.copy(C.projectionMatrix),P.projectionMatrixInverse.copy(C.projectionMatrixInverse),D===null&&Q.isPerspectiveCamera&&(D={camera:Q,fov:Q.fov,zoom:Q.zoom}),et(Q,P,Nt)};function et(Q,ht,_t){_t===null?Q.matrix.copy(ht.matrixWorld):(Q.matrix.copy(_t.matrixWorld),Q.matrix.invert(),Q.matrix.multiply(ht.matrixWorld)),Q.matrix.decompose(Q.position,Q.quaternion,Q.scale),Q.updateMatrixWorld(!0),Q.projectionMatrix.copy(ht.projectionMatrix),Q.projectionMatrixInverse.copy(ht.projectionMatrixInverse),Q.isPerspectiveCamera&&(Q.fov=Cf*2*Math.atan(1/Q.projectionMatrix.elements[5]),Q.zoom=1)}this.getCamera=function(){return P},this.getFoveation=function(){if(!(d===null&&h===null))return l},this.setFoveation=function(Q){l=Q,d!==null&&(d.fixedFoveation=Q),h!==null&&h.fixedFoveation!==void 0&&(h.fixedFoveation=Q)},this.hasDepthSensing=function(){return g.texture!==null},this.getDepthSensingMesh=function(){return g.getMesh(P)},this.getCameraTexture=function(Q){return u[Q]};let st=null;function St(Q,ht){if(f=ht.getViewerPose(c||r),x=ht,f!==null){let _t=f.views;h!==null&&(t.setRenderTargetFramebuffer(y,h.framebuffer),t.setRenderTarget(y));let Nt=!1;_t.length!==P.cameras.length&&(P.cameras.length=0,Nt=!0);for(let Ut=0;Ut<_t.length;Ut++){let Wt=_t[Ut],ne=null;if(h!==null)ne=h.getViewport(Wt);else{let Xe=p.getViewSubImage(d,Wt);ne=Xe.viewport,Ut===0&&(t.setRenderTargetTextures(y,Xe.colorTexture,Xe.depthStencilTexture),t.setRenderTarget(y))}let qt=F[Ut];qt===void 0&&(qt=new vi,qt.layers.enable(Ut),qt.viewport=new Ve,F[Ut]=qt),qt.matrix.fromArray(Wt.transform.matrix),qt.matrix.decompose(qt.position,qt.quaternion,qt.scale),qt.projectionMatrix.fromArray(Wt.projectionMatrix),qt.projectionMatrixInverse.copy(qt.projectionMatrix).invert(),qt.viewport.set(ne.x,ne.y,ne.width,ne.height),Ut===0&&(P.matrix.copy(qt.matrix),P.matrix.decompose(P.position,P.quaternion,P.scale)),Nt===!0&&P.cameras.push(qt)}let pt=s.enabledFeatures;if(pt&&pt.includes("depth-sensing")&&s.depthUsage=="gpu-optimized"&&b){p=i.getBinding();let Ut=p.getDepthInformation(_t[0]);Ut&&Ut.isValid&&Ut.texture&&g.init(Ut,s.renderState)}if(pt&&pt.includes("camera-access")&&b){t.state.unbindTexture(),p=i.getBinding();for(let Ut=0;Ut<_t.length;Ut++){let Wt=_t[Ut].camera;if(Wt){let ne=u[Wt];ne||(ne=new Ic,u[Wt]=ne);let qt=p.getCameraImage(Wt);ne.sourceTexture=qt}}}}for(let _t=0;_t<T.length;_t++){let Nt=A[_t],pt=T[_t];Nt!==null&&pt!==void 0&&pt.update(Nt,ht,c||r)}st&&st(Q,ht),ht.detectedPlanes&&i.dispatchEvent({type:"planesdetected",data:ht}),x=null}let Pt=new eE;Pt.setAnimationLoop(St),this.setAnimationLoop=function(Q){st=Q},this.dispose=function(){}}},BD=new Be,dE=new kt;dE.set(-1,0,0,0,1,0,0,0,1);GD=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]),bs=null;Hh=class{constructor(t={}){let{canvas:n=wM(),context:i=null,depth:s=!0,stencil:a=!1,alpha:r=!1,antialias:o=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:c=!1,powerPreference:f="default",failIfMajorPerformanceCaveat:p=!1,reversedDepthBuffer:d=!1,outputBufferType:h=ni}=t;this.isWebGLRenderer=!0;let x;if(i!==null){if(typeof WebGLRenderingContext!="undefined"&&i instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");x=i.getContextAttributes().alpha}else x=r;let b=h,g=new Set([ah,sh,ih]),u=new Set([ni,Zi,hl,Pr,eh,nh]),m=new Uint32Array(4),_=new Int32Array(4),y={textures:[],min:[],max:[],resolution:[]},T=null,A=null,v=[],S=[],D=null;this.domElement=n,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=ys,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let C=this,L=!1,F=null,P=null,N=null,z=null;this._outputColorSpace=gi;let W=0,X=0,it=null,Y=-1,et=null,st=new Ve,St=new Ve,Pt=null,Q=new Zt(0),ht=0,_t=n.width,Nt=n.height,pt=1,Bt=null,Re=null,Ut=new Ve(0,0,_t,Nt),Wt=new Ve(0,0,_t,Nt),ne=!1,qt=new Wa,Xe=new Of,Ne=!1,We=!1,ve=new Be,xn=new V,De=new Ve,ln={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},cn=!1;function bt(){return it===null?pt:1}let U=i;function zt(w,I){return n.getContext(w,I)}let xe,we,nt,jt,Mt,Dt,R,M,B,at,j,ot,ut,K,J,ct,O,$,Z,ft,lt,dt,Lt;try{let w={alpha:!0,depth:s,stencil:a,antialias:o,premultipliedAlpha:l,preserveDrawingBuffer:c,powerPreference:f,failIfMajorPerformanceCaveat:p};if("setAttribute"in n&&n.setAttribute("data-engine",`three.js r${"187"}`),n.addEventListener("webglcontextlost",It,!1),n.addEventListener("webglcontextrestored",Kt,!1),n.addEventListener("webglcontextcreationerror",vt,!1),U===null){let I="webgl2";if(U=zt(I,w),U===null)throw zt(I)?new Error("THREE.WebGLRenderer: Error creating WebGL context with your selected attributes."):new Error("THREE.WebGLRenderer: Error creating WebGL context.")}Jt()}catch(w){throw n.removeEventListener("webglcontextlost",It,!1),n.removeEventListener("webglcontextrestored",Kt,!1),n.removeEventListener("webglcontextcreationerror",vt,!1),Gt("WebGLRenderer: "+w.message),w}function Jt(){xe=new $R(U),xe.init(),lt=new ID(U,xe),we=new kR(U,xe,t,lt),nt=new OD(U,xe),we.reversedDepthBuffer&&d&&nt.buffers.depth.setReversed(!0),P=U.createFramebuffer(),N=U.createFramebuffer(),z=U.createFramebuffer(),jt=new nN(U),Mt=new _D,Dt=new UD(U,xe,nt,Mt,we,lt,jt),R=new jR(C),M=new s2(U),dt=new HR(U,M),B=new tN(U,M,jt,dt),at=new sN(U,B,M,dt,jt),$=new iN(U,we,Dt),J=new VR(Mt),j=new xD(C,R,xe,we,dt,J),ot=new zD(C,Mt),ut=new bD,K=new AD(xe),O=new zR(C,R,nt,at,x,l),ct=new LD(C,at,we),Lt=new HD(U,jt,we,nt),Z=new GR(U,xe,jt),ft=new eN(U,xe,jt),jt.programs=j.programs,C.capabilities=we,C.extensions=xe,C.properties=Mt,C.renderLists=ut,C.shadowMap=ct,C.state=nt,C.info=jt}b!==ni&&(D=new rN(b,n.width,n.height,o,s,a));let rt=new wv(C,U);this.xr=rt,this.getContext=function(){return U},this.getContextAttributes=function(){return U.getContextAttributes()},this.forceContextLoss=function(){let w=xe.get("WEBGL_lose_context");w&&w.loseContext()},this.forceContextRestore=function(){let w=xe.get("WEBGL_lose_context");w&&w.restoreContext()},this.getPixelRatio=function(){return pt},this.setPixelRatio=function(w){w!==void 0&&(pt=w,this.setSize(_t,Nt,!1))},this.getSize=function(w){return w.set(_t,Nt)},this.setSize=function(w,I,q=!0){if(rt.isPresenting){Ft("WebGLRenderer: Can't change size while VR device is presenting.");return}_t=w,Nt=I,n.width=Math.floor(w*pt),n.height=Math.floor(I*pt),q===!0&&(n.style.width=w+"px",n.style.height=I+"px"),D!==null&&D.setSize(n.width,n.height),this.setViewport(0,0,w,I)},this.getDrawingBufferSize=function(w){return w.set(_t*pt,Nt*pt).floor()},this.setDrawingBufferSize=function(w,I,q){_t=w,Nt=I,pt=q,n.width=Math.floor(w*q),n.height=Math.floor(I*q),this.setViewport(0,0,w,I)},this.setEffects=function(w){if(b===ni){Gt("WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.");return}if(w){for(let I=0;I<w.length;I++)if(w[I].isOutputPass===!0){Ft("WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.");break}}D.setEffects(w||[])},this.getCurrentViewport=function(w){return w.copy(st)},this.getViewport=function(w){return w.copy(Ut)},this.setViewport=function(w,I,q,H){w.isVector4?Ut.set(w.x,w.y,w.z,w.w):Ut.set(w,I,q,H),nt.viewport(st.copy(Ut).multiplyScalar(bt()).round())},this.getScissor=function(w){return w.copy(Wt)},this.setScissor=function(w,I,q,H){w.isVector4?Wt.set(w.x,w.y,w.z,w.w):Wt.set(w,I,q,H),nt.scissor(St.copy(Wt).multiplyScalar(bt()).round())},this.getScissorTest=function(){return ne},this.setScissorTest=function(w){nt.setScissorTest(ne=w)},this.setOpaqueSort=function(w){Bt=w},this.setTransparentSort=function(w){Re=w},this.getClearColor=function(w){return w.copy(O.getClearColor())},this.setClearColor=function(){O.setClearColor(...arguments)},this.getClearAlpha=function(){return O.getClearAlpha()},this.setClearAlpha=function(){O.setClearAlpha(...arguments)},this.clear=function(w=!0,I=!0,q=!0){let H=0;if(w){let k=!1;if(it!==null){let gt=it.texture.format;k=g.has(gt)}if(k){let gt=it.texture.type,Et=u.has(gt),mt=O.getClearColor(),yt=O.getClearAlpha(),At=mt.r,Xt=mt.g,ae=mt.b;Et?(m[0]=At,m[1]=Xt,m[2]=ae,m[3]=yt,U.clearBufferuiv(U.COLOR,0,m)):(_[0]=At,_[1]=Xt,_[2]=ae,_[3]=yt,U.clearBufferiv(U.COLOR,0,_))}else H|=U.COLOR_BUFFER_BIT}I&&(H|=U.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),q&&(H|=U.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),H!==0&&U.clear(H)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(w){w.setRenderer(this),F=w},this.dispose=function(){n.removeEventListener("webglcontextlost",It,!1),n.removeEventListener("webglcontextrestored",Kt,!1),n.removeEventListener("webglcontextcreationerror",vt,!1),O.dispose(),ut.dispose(),K.dispose(),Dt.dispose(),Mt.dispose(),R.dispose(),at.dispose(),B.dispose(),dt.dispose(),Lt.dispose(),j.dispose(),rt.dispose(),rt.removeEventListener("sessionstart",Rv),rt.removeEventListener("sessionend",Nv),Qa.stop()};function It(w){w.preventDefault(),sv("WebGLRenderer: Context Lost."),L=!0}function Kt(){sv("WebGLRenderer: Context Restored."),L=!1;let w=jt.autoReset,I=ct.enabled,q=ct.autoUpdate,H=ct.needsUpdate,k=ct.type;Jt(),jt.autoReset=w,ct.enabled=I,ct.autoUpdate=q,ct.needsUpdate=H,ct.type=k}function vt(w){Gt("WebGLRenderer: A WebGL context could not be created. Reason: ",w.statusMessage)}function _e(w){let I=w.target;I.removeEventListener("dispose",_e),un(I)}function un(w){sa(w),Mt.remove(w)}function sa(w){let I=Mt.get(w).programs;I!==void 0&&(I.forEach(function(q){j.releaseProgram(q)}),w.isShaderMaterial&&j.releaseShaderCache(w))}this.renderBufferDirect=function(w,I,q,H,k,gt){I===null&&(I=ln);let Et=k.isMesh&&k.matrixWorld.determinantAffine()<0,mt=RE(w,I,q,H,k);nt.setMaterial(H,Et);let yt=q.index,At=1;if(H.wireframe===!0){if(yt=B.getWireframeAttribute(q),yt===void 0)return;At=2}let Xt=q.drawRange,ae=q.attributes.position,wt=Xt.start*At,re=(Xt.start+Xt.count)*At;gt!==null&&(wt=Math.max(wt,gt.start*At),re=Math.min(re,(gt.start+gt.count)*At)),yt!==null?(wt=Math.max(wt,0),re=Math.min(re,yt.count)):ae!=null&&(wt=Math.max(wt,0),re=Math.min(re,ae.count));let Qe=re-wt;if(Qe<0||Qe===1/0)return;dt.setup(k,H,mt,q,yt);let Le,Te=Z;if(yt!==null&&(Le=M.get(yt),Te=ft,Te.setIndex(Le)),k.isMesh)H.wireframe===!0?(nt.setLineWidth(H.wireframeLinewidth*bt()),Te.setMode(U.LINES)):Te.setMode(U.TRIANGLES);else if(k.isLine){let Cn=H.linewidth;Cn===void 0&&(Cn=1),nt.setLineWidth(Cn*bt()),k.isLineSegments?Te.setMode(U.LINES):k.isLineLoop?Te.setMode(U.LINE_LOOP):Te.setMode(U.LINE_STRIP)}else k.isPoints?Te.setMode(U.POINTS):k.isSprite&&Te.setMode(U.TRIANGLES);if(k.isBatchedMesh)if(xe.get("WEBGL_multi_draw"))Te.renderMultiDraw(k._multiDrawStarts,k._multiDrawCounts,k._multiDrawCount);else{let Cn=k._multiDrawStarts,Tt=k._multiDrawCounts,Fn=k._multiDrawCount,fe=yt?M.get(yt).bytesPerElement:1,ja=Mt.get(H).currentProgram.getUniforms();for(let Rn=0;Rn<Fn;Rn++)ja.setValue(U,"_gl_DrawID",Rn),Te.render(Cn[Rn]/fe,Tt[Rn])}else if(k.isInstancedMesh)Te.renderInstances(wt,Qe,k.count);else if(q.isInstancedBufferGeometry){let Cn=q._maxInstanceCount!==void 0?q._maxInstanceCount:1/0,Tt=Math.min(q.instanceCount,Cn);Te.renderInstances(wt,Qe,Tt)}else Te.render(wt,Qe)};function Cv(w,I,q,H){F!==null&&w.isNodeMaterial&&F.setObject(H,w),Ne===!0&&J.setState(w,q,!1),w.transparent===!0&&w.side===Ii&&w.forceSinglePass===!1?(w.side=Yn,w.needsUpdate=!0,gl(w,I,H),w.side=Ka,w.needsUpdate=!0,gl(w,I,H),w.side=Ii):gl(w,I,H)}this.compile=function(w,I,q=null){q===null&&(q=w),F!==null&&F.renderStart(w,I,q),A=K.get(q),A.init(I),S.push(A),q.traverseVisible(function(k){k.isLight&&k.layers.test(I.layers)&&(A.pushLight(k),k.castShadow&&A.pushShadow(k))}),w!==q&&w.traverseVisible(function(k){k.isLight&&k.layers.test(I.layers)&&(A.pushLight(k),k.castShadow&&A.pushShadow(k))}),A.setupLights(),F!==null&&F.updateLights(A.state.lightsArray),We=this.localClippingEnabled,Ne=J.init(this.clippingPlanes,We),Ne===!0&&J.setGlobalState(this.clippingPlanes,I),F!==null&&ct.render(A.state.shadowsArray,q,I);let H=new Set;return w.traverse(function(k){if(!(k.isMesh||k.isPoints||k.isLine||k.isSprite))return;let gt=k.material;if(gt)if(Array.isArray(gt))for(let Et=0;Et<gt.length;Et++){let mt=gt[Et];Cv(mt,q,I,k),H.add(mt)}else Cv(gt,q,I,k),H.add(gt)}),A=S.pop(),F!==null&&F.renderEnd(),H},this.compileAsync=function(w,I,q=null){let H=this.compile(w,I,q);return new Promise(k=>{function gt(){if(H.forEach(function(Et){let yt=Mt.get(Et).currentProgram;(yt===void 0||yt.isReady())&&H.delete(Et)}),H.size===0){k(w);return}setTimeout(gt,10)}xe.get("KHR_parallel_shader_compile")!==null?gt():setTimeout(gt,10)})};let Wh=null;function AE(w){Wh&&Wh(w)}function Rv(){Qa.stop()}function Nv(){Qa.start()}let Qa=new eE;Qa.setAnimationLoop(AE),typeof self!="undefined"&&Qa.setContext(self),this.setAnimationLoop=function(w){Wh=w,rt.setAnimationLoop(w),w===null?Qa.stop():Qa.start()},rt.addEventListener("sessionstart",Rv),rt.addEventListener("sessionend",Nv),this.render=function(w,I){if(I!==void 0&&I.isCamera!==!0){Gt("WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(L===!0)return;F!==null&&F.renderStart(w,I);let q=rt.enabled===!0&&rt.isPresenting===!0,H=D!==null&&(it===null||q)&&D.begin(C,it);if(w.matrixWorldAutoUpdate===!0&&w.updateMatrixWorld(),I.parent===null&&I.matrixWorldAutoUpdate===!0&&I.updateMatrixWorld(),rt.enabled===!0&&rt.isPresenting===!0&&(D===null||D.isCompositing()===!1)&&(rt.cameraAutoUpdate===!0&&rt.updateCamera(I),I=rt.getCamera()),w.isScene===!0&&w.onBeforeRender(C,w,I,it),A=K.get(w,S.length),A.init(I),A.state.textureUnits=Dt.getTextureUnits(),S.push(A),ve.multiplyMatrices(I.projectionMatrix,I.matrixWorldInverse),I.isArrayCamera?Xe.setFromArrayCamera(I):qt.setFromProjectionMatrix(ve,Oi,I.reversedDepth),We=this.localClippingEnabled,Ne=J.init(this.clippingPlanes,We),T=ut.get(w,v.length),T.init(),v.push(T),this.info.render.frame++,rt.enabled===!0&&rt.isPresenting===!0){let Et=C.xr.getDepthSensingMesh();Et!==null&&qh(Et,I,-1/0,C.sortObjects)}qh(w,I,0,C.sortObjects),T.finish(),F!==null&&F.updateLights(A.state.lightsArray),C.sortObjects===!0&&T.sort(Bt,Re),cn=rt.enabled===!1||rt.isPresenting===!1||rt.hasDepthSensing()===!1,cn&&O.addToRenderList(T,w),this.info.autoReset===!0&&this.info.reset(),Ne===!0&&J.beginShadows();let k=A.state.shadowsArray;if(ct.render(k,w,I),Ne===!0&&J.endShadows(),(H&&D.hasRenderPass())===!1){let Et=T.opaque,mt=T.transmissive;if(A.setupLights(),I.isArrayCamera){let yt=I.cameras;if(mt.length>0)for(let At=0,Xt=yt.length;At<Xt;At++){let ae=yt[At];Lv(Et,mt,w,ae)}cn&&O.render(w);for(let At=0,Xt=yt.length;At<Xt;At++){let ae=yt[At];Dv(T,w,ae,ae.viewport)}}else mt.length>0&&Lv(Et,mt,w,I),cn&&O.render(w),Dv(T,w,I)}it!==null&&X===0&&(Dt.updateMultisampleRenderTarget(it),Dt.updateRenderTargetMipmap(it)),H&&D.end(C),w.isScene===!0&&w.onAfterRender(C,w,I),dt.resetDefaultState(),Y=-1,et=null,S.pop(),S.length>0?(A=S[S.length-1],Dt.setTextureUnits(A.state.textureUnits),Ne===!0&&J.setGlobalState(C.clippingPlanes,A.state.camera)):A=null,v.pop(),v.length>0?T=v[v.length-1]:T=null,F!==null&&F.renderEnd()};function qh(w,I,q,H){if(w.visible===!1)return;if(w.layers.test(I.layers)){if(w.isGroup)q=w.renderOrder;else if(w.isLOD)w.autoUpdate===!0&&w.update(I);else if(w.isLight)A.pushLight(w),w.castShadow&&A.pushShadow(w);else if(w.isSprite){let Et=I.isArrayCamera?Xe:qt;if(!w.frustumCulled||w.intersectsFrustum(Et)){H&&De.setFromMatrixPosition(w.matrixWorld).applyMatrix4(ve);let mt=at.update(w),yt=w.material;yt.visible&&T.push(w,mt,yt,q,De.z,null,I)}}else if(w.isMesh||w.isLine||w.isPoints){let Et=I.isArrayCamera?Xe:qt;if(!w.frustumCulled||w.intersectsFrustum(Et)){let mt=at.update(w),yt=w.material;if(H&&(w.boundingSphere!==void 0?(w.boundingSphere===null&&w.computeBoundingSphere(),De.copy(w.boundingSphere.center)):(mt.boundingSphere===null&&mt.computeBoundingSphere(),De.copy(mt.boundingSphere.center)),De.applyMatrix4(w.matrixWorld).applyMatrix4(ve)),Array.isArray(yt)){let At=mt.groups;for(let Xt=0,ae=At.length;Xt<ae;Xt++){let wt=At[Xt],re=yt[wt.materialIndex];re&&re.visible&&T.push(w,mt,re,q,De.z,wt,I)}}else yt.visible&&T.push(w,mt,yt,q,De.z,null,I)}}}let gt=w.children;for(let Et=0,mt=gt.length;Et<mt;Et++)qh(gt[Et],I,q,H)}function Dv(w,I,q,H){let{opaque:k,transmissive:gt,transparent:Et}=w;A.setupLightsView(q),Ne===!0&&J.setGlobalState(C.clippingPlanes,q),H&&nt.viewport(st.copy(H)),k.length>0&&ru(k,I,q),gt.length>0&&ru(gt,I,q),Et.length>0&&ru(Et,I,q),nt.buffers.depth.setTest(!0),nt.buffers.depth.setMask(!0),nt.buffers.color.setMask(!0),nt.setPolygonOffset(!1)}function Lv(w,I,q,H){if((q.isScene===!0?q.overrideMaterial:null)!==null)return;if(A.state.transmissionRenderTarget[H.id]===void 0){let wt=xe.has("EXT_color_buffer_half_float")||xe.has("EXT_color_buffer_float");A.state.transmissionRenderTarget[H.id]=new xi(1,1,{generateMipmaps:!0,type:wt?Ji:ni,minFilter:ta,samples:Math.max(4,we.samples),stencilBuffer:a,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:le.workingColorSpace})}let gt=A.state.transmissionRenderTarget[H.id],Et=H.viewport||st;gt.setSize(Et.z*C.transmissionResolutionScale,Et.w*C.transmissionResolutionScale);let mt=C.getRenderTarget(),yt=C.getActiveCubeFace(),At=C.getActiveMipmapLevel();C.setRenderTarget(gt),C.getClearColor(Q),ht=C.getClearAlpha(),ht<1&&C.setClearColor(16777215,.5),C.clear(),cn&&O.render(q);let Xt=C.toneMapping;C.toneMapping=ys;let ae=H.viewport;if(H.viewport!==void 0&&(H.viewport=void 0),A.setupLightsView(H),Ne===!0&&J.setGlobalState(C.clippingPlanes,H),ru(w,q,H),Dt.updateMultisampleRenderTarget(gt),Dt.updateRenderTargetMipmap(gt),xe.has("WEBGL_multisampled_render_to_texture")===!1){let wt=!1;for(let re=0,Qe=I.length;re<Qe;re++){let Le=I[re],{object:Te,geometry:Cn,material:Tt,group:Fn}=Le;if(Tt.side===Ii&&Te.layers.test(H.layers)){let fe=Tt.side;Tt.side=Yn,Tt.needsUpdate=!0,Ov(Te,q,H,Cn,Tt,Fn),Tt.side=fe,Tt.needsUpdate=!0,wt=!0}}wt===!0&&(Dt.updateMultisampleRenderTarget(gt),Dt.updateRenderTargetMipmap(gt))}C.setRenderTarget(mt,yt,At),C.setClearColor(Q,ht),ae!==void 0&&(H.viewport=ae),C.toneMapping=Xt}function ru(w,I,q){let H=I.isScene===!0?I.overrideMaterial:null;for(let k=0,gt=w.length;k<gt;k++){let Et=w[k],{object:mt,geometry:yt,group:At}=Et,Xt=Et.material;Xt.allowOverride===!0&&H!==null&&(Xt=H),mt.layers.test(q.layers)&&Ov(mt,I,q,yt,Xt,At)}}function Ov(w,I,q,H,k,gt){F!==null&&k.isNodeMaterial&&F.setObject(w,k),w.onBeforeRender(C,I,q,H,k,gt),w.modelViewMatrix.multiplyMatrices(q.matrixWorldInverse,w.matrixWorld),w.normalMatrix.getNormalMatrix(w.modelViewMatrix),k.onBeforeRender(C,I,q,H,w,gt),k.transparent===!0&&k.side===Ii&&k.forceSinglePass===!1?(k.side=Yn,k.needsUpdate=!0,C.renderBufferDirect(q,I,H,k,w,gt),k.side=Ka,k.needsUpdate=!0,C.renderBufferDirect(q,I,H,k,w,gt),k.side=Ii):C.renderBufferDirect(q,I,H,k,w,gt),w.onAfterRender(C,I,q,H,k,gt)}function Uv(w){let I=0;for(let q of w)q.texture!==null&&I++;return I}function gl(w,I,q){I.isScene!==!0&&(I=ln);let H=Mt.get(w),k=A.state.lights,gt=A.state.shadowsArray,Et=k.state.version,mt=j.getParameters(w,k.state,gt,I,q,A.state.lightProbeGridArray),yt=j.getProgramCacheKey(mt),At=H.programs;H.environment=w.isMeshStandardMaterial||w.isMeshLambertMaterial||w.isMeshPhongMaterial?I.environment:null,H.fog=I.fog;let Xt=w.isMeshStandardMaterial||w.isMeshLambertMaterial&&!w.envMap||w.isMeshPhongMaterial&&!w.envMap;H.envMap=R.get(w.envMap||H.environment,Xt),H.envMapRotation=H.environment!==null&&w.envMap===null?I.environmentRotation:w.envMapRotation,At===void 0&&(w.addEventListener("dispose",_e),At=new Map,H.programs=At,H.programVariants=new Map);let ae=At.get(yt);if(ae!==void 0){if(H.currentProgram===ae&&H.lightsStateVersion===Et)return Pv(w,mt),ae}else mt.uniforms=j.getUniforms(w),F!==null&&w.isNodeMaterial&&F.build(w,q,mt),w.onBeforeCompile(mt,C),ae=j.acquireProgram(mt,yt),At.set(yt,ae),H.uniforms=mt.uniforms;let wt=H.uniforms;return(!w.isShaderMaterial&&!w.isRawShaderMaterial||w.clipping===!0)&&(wt.clippingPlanes=J.uniform),Pv(w,mt),H.needsLights=DE(w),H.lightsStateVersion=Et,H.needsLights&&(wt.ambientLightColor.value=k.state.ambient,wt.lightProbe.value=k.state.probe,wt.sunLights.value=k.state.sun,wt.sunLightShadows.value=k.state.sunShadow,wt.directionalLights.value=k.state.directional,wt.directionalLightShadows.value=k.state.directionalShadow,wt.spotLights.value=k.state.spot,wt.spotLightShadows.value=k.state.spotShadow,wt.rectAreaLights.value=k.state.rectArea,wt.ltc_1.value=k.state.rectAreaLTC1,wt.ltc_2.value=k.state.rectAreaLTC2,wt.pointLights.value=k.state.point,wt.pointLightShadows.value=k.state.pointShadow,wt.hemisphereLights.value=k.state.hemi,wt.sunShadowMatrix.value=k.state.sunShadowMatrix,wt.sunShadowCascade.value=k.state.sunShadowCascade,wt.directionalShadowMatrix.value=k.state.directionalShadowMatrix,wt.spotLightMatrix.value=k.state.spotLightMatrix,wt.spotLightMap.value=k.state.spotLightMap,wt.pointShadowMatrix.value=k.state.pointShadowMatrix),H.numLightProbeGrids=Uv(A.state.lightProbeGridArray),H.currentProgram=ae,H.uniformsList=null,ae}function CE(w,I,q,H,k){let gt=Mt.get(w),Et=gt.currentProgram.id+","+H+","+k,mt=gt.programVariants.get(Et);return mt===void 0?(mt=gl(w,I,q),gt.programVariants.set(Et,mt)):(gt.currentProgram=mt,gt.uniformsList=null,gt.outputColorSpace=H,gt.toneMapping=k),mt}function Iv(w){if(w.uniformsList===null){let I=w.currentProgram.getUniforms();w.uniformsList=pl.seqWithValue(I.seq,w.uniforms)}return w.uniformsList}function Pv(w,I){let q=Mt.get(w);q.outputColorSpace=I.outputColorSpace,q.batching=I.batching,q.batchingColor=I.batchingColor,q.instancing=I.instancing,q.instancingColor=I.instancingColor,q.instancingMorph=I.instancingMorph,q.skinning=I.skinning,q.morphTargets=I.morphTargets,q.morphNormals=I.morphNormals,q.morphColors=I.morphColors,q.morphTargetsCount=I.morphTargetsCount,q.numClippingPlanes=I.numClippingPlanes,q.numIntersection=I.numClipIntersection,q.vertexAlphas=I.vertexAlphas,q.vertexTangents=I.vertexTangents,q.toneMapping=I.toneMapping}function RE(w,I,q,H,k){I.isScene!==!0&&(I=ln),Dt.resetTextureUnits();let gt=I.fog,Et=H.isMeshStandardMaterial||H.isMeshLambertMaterial||H.isMeshPhongMaterial?I.environment:null,mt=it===null?C.outputColorSpace:it.isXRRenderTarget===!0?it.texture.colorSpace:le.workingColorSpace,yt=H.isMeshStandardMaterial||H.isMeshLambertMaterial&&!H.envMap||H.isMeshPhongMaterial&&!H.envMap,At=R.get(H.envMap||Et,yt),Xt=H.vertexColors===!0&&!!q.attributes.color&&q.attributes.color.itemSize===4,ae=!!q.attributes.tangent&&(!!H.normalMap||H.anisotropy>0),wt=!!q.morphAttributes.position,re=!!q.morphAttributes.normal,Qe=!!q.morphAttributes.color,Le=ys;H.toneMapped&&(it===null||it.isXRRenderTarget===!0)&&(Le=C.toneMapping);let Te=q.morphAttributes.position||q.morphAttributes.normal||q.morphAttributes.color,Cn=Te!==void 0?Te.length:0,Tt=Mt.get(H),Fn=A.state.lights;if(Ne===!0&&(We===!0||w!==et)){let qe=w===et&&H.id===Y;J.setState(H,w,qe)}let fe=!1,ja=!1;H.version===Tt.__version?Tt.needsLights&&Tt.lightsStateVersion!==Fn.state.version||k.isBatchedMesh&&Tt.batching===!1||!k.isBatchedMesh&&Tt.batching===!0||k.isBatchedMesh&&Tt.batchingColor===!0&&k._colorsTexture===null||k.isBatchedMesh&&Tt.batchingColor===!1&&k._colorsTexture!==null||k.isInstancedMesh&&Tt.instancing===!1||!k.isInstancedMesh&&Tt.instancing===!0||k.isSkinnedMesh&&Tt.skinning===!1||!k.isSkinnedMesh&&Tt.skinning===!0||k.isInstancedMesh&&Tt.instancingColor===!0&&k.instanceColor===null||k.isInstancedMesh&&Tt.instancingColor===!1&&k.instanceColor!==null||k.isInstancedMesh&&Tt.instancingMorph===!0&&k.morphTexture===null||k.isInstancedMesh&&Tt.instancingMorph===!1&&k.morphTexture!==null||Tt.envMap!==At||H.fog===!0&&Tt.fog!==gt||Tt.numClippingPlanes!==void 0&&(Tt.numClippingPlanes!==J.numPlanes||Tt.numIntersection!==J.numIntersection)||Tt.vertexAlphas!==Xt||Tt.vertexTangents!==ae||Tt.morphTargets!==wt||Tt.morphNormals!==re||Tt.morphColors!==Qe||Tt.morphTargetsCount!==Cn||Tt.numLightProbeGrids!==Uv(A.state.lightProbeGridArray)?fe=!0:(Tt.outputColorSpace!==mt||Tt.toneMapping!==Le)&&(ja=!0):(fe=!0,Tt.__version=H.version);let Rn=Tt.currentProgram;(fe===!0||ja===!0)&&(Rn=ja===!0?CE(H,I,k,mt,Le):gl(H,I,k),F&&H.isNodeMaterial&&F.onUpdateProgram(H,Rn,Tt));let ou=!1,aa=!1,$a=!1,ue=Rn.getUniforms(),_n=Tt.uniforms;if(nt.useProgram(Rn.program)&&(ou=!0,aa=!0,$a=!0),H.id!==Y&&(Y=H.id,aa=!0),ou||et!==w){nt.buffers.depth.getReversed()&&w.reversedDepth!==!0&&(w._reversedDepth=!0,w.updateProjectionMatrix()),ue.setValue(U,"projectionMatrix",w.projectionMatrix),ue.setValue(U,"viewMatrix",w.matrixWorldInverse);let dn=ue.map.cameraPosition;dn!==void 0&&dn.setValue(U,xn.setFromMatrixPosition(w.matrixWorld)),we.logarithmicDepthBuffer&&ue.setValue(U,"logDepthBufFC",2/(Math.log(w.far+1)/Math.LN2)),(H.isMeshPhongMaterial||H.isMeshToonMaterial||H.isMeshLambertMaterial||H.isMeshBasicMaterial||H.isMeshStandardMaterial||H.isShaderMaterial)&&ue.setValue(U,"isOrthographic",w.isOrthographicCamera===!0),et!==w&&(et=w,aa=!0,$a=!0)}if(Tt.needsLights&&(Fn.state.sunShadowMap.length>0&&ue.setValue(U,"sunShadowMap",Fn.state.sunShadowMap,Dt),Fn.state.directionalShadowMap.length>0&&ue.setValue(U,"directionalShadowMap",Fn.state.directionalShadowMap,Dt),Fn.state.spotShadowMap.length>0&&ue.setValue(U,"spotShadowMap",Fn.state.spotShadowMap,Dt),Fn.state.pointShadowMap.length>0&&ue.setValue(U,"pointShadowMap",Fn.state.pointShadowMap,Dt)),k.isSkinnedMesh){ue.setOptional(U,k,"bindMatrix"),ue.setOptional(U,k,"bindMatrixInverse");let qe=k.skeleton;qe&&(qe.boneTexture===null&&qe.computeBoneTexture(),ue.setValue(U,"boneTexture",qe.boneTexture,Dt))}k.isBatchedMesh&&(ue.setOptional(U,k,"batchingTexture"),ue.setValue(U,"batchingTexture",k._matricesTexture,Dt),ue.setOptional(U,k,"batchingIdTexture"),ue.setValue(U,"batchingIdTexture",k._indirectTexture,Dt),ue.setOptional(U,k,"batchingColorTexture"),k._colorsTexture!==null&&ue.setValue(U,"batchingColorTexture",k._colorsTexture,Dt));let Pi=q.morphAttributes;if((Pi.position!==void 0||Pi.normal!==void 0||Pi.color!==void 0)&&$.update(k,q,Rn),(aa||Tt.receiveShadow!==k.receiveShadow)&&(Tt.receiveShadow=k.receiveShadow,ue.setValue(U,"receiveShadow",k.receiveShadow)),(H.isMeshStandardMaterial||H.isMeshLambertMaterial||H.isMeshPhongMaterial)&&H.envMap===null&&I.environment!==null&&(_n.envMapIntensity.value=I.environmentIntensity),_n.dfgLUT!==void 0&&(_n.dfgLUT.value=kD()),aa){if(ue.setValue(U,"toneMappingExposure",C.toneMappingExposure),Tt.needsLights&&NE(_n,$a),gt&&H.fog===!0&&ot.refreshFogUniforms(_n,gt),ot.refreshMaterialUniforms(_n,H,pt,Nt,A.state.transmissionRenderTarget[w.id]),Tt.needsLights&&Tt.numLightProbeGrids>0){let qe=y,dn=0;for(let Es of A.state.lightProbeGridArray)Es.texture!==null&&(qe.textures[dn]=Es.texture,qe.min[dn]=Es.boundingBox.min,qe.max[dn]=Es.boundingBox.max,qe.resolution[dn]=Es.resolution,dn++);for(let Es in qe)qe[Es].length=dn;_n.probesSH.value=qe.textures,_n.probesMin.value=qe.min,_n.probesMax.value=qe.max,_n.probesResolution.value=qe.resolution}pl.upload(U,Iv(Tt),_n,Dt)}if(H.isShaderMaterial&&H.uniformsNeedUpdate===!0&&(pl.upload(U,Iv(Tt),_n,Dt),H.uniformsNeedUpdate=!1),H.isSpriteMaterial&&ue.setValue(U,"center",k.center),ue.setValue(U,"modelViewMatrix",k.modelViewMatrix),ue.setValue(U,"normalMatrix",k.normalMatrix),ue.setValue(U,"modelMatrix",k.matrixWorld),H.uniformsGroups!==void 0){let qe=H.uniformsGroups;for(let dn=0,Es=qe.length;dn<Es;dn++){let Bv=qe[dn];Lt.update(Bv,Rn),Lt.bind(Bv,Rn)}}return Rn}function NE(w,I){w.ambientLightColor.needsUpdate=I,w.lightProbe.needsUpdate=I,w.sunLights.needsUpdate=I,w.sunLightShadows.needsUpdate=I,w.directionalLights.needsUpdate=I,w.directionalLightShadows.needsUpdate=I,w.pointLights.needsUpdate=I,w.pointLightShadows.needsUpdate=I,w.spotLights.needsUpdate=I,w.spotLightShadows.needsUpdate=I,w.rectAreaLights.needsUpdate=I,w.hemisphereLights.needsUpdate=I}function DE(w){return w.isMeshLambertMaterial||w.isMeshToonMaterial||w.isMeshPhongMaterial||w.isMeshStandardMaterial||w.isShadowMaterial||w.isShaderMaterial&&w.lights===!0}this.getActiveCubeFace=function(){return W},this.getActiveMipmapLevel=function(){return X},this.getRenderTarget=function(){return it},this.setRenderTargetTextures=function(w,I,q){let H=Mt.get(w);H.__autoAllocateDepthBuffer=w.resolveDepthBuffer===!1,H.__autoAllocateDepthBuffer===!1&&(H.__useRenderToTexture=!1),Mt.get(w.texture).__webglTexture=I,Mt.get(w.depthTexture).__webglTexture=H.__autoAllocateDepthBuffer?void 0:q,H.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(w,I){let q=Mt.get(w);q.__webglFramebuffer=I,q.__useDefaultFramebuffer=I===void 0},this.setRenderTarget=function(w,I=0,q=0){it=w,W=I,X=q;let H=null,k=!1,gt=!1;if(w){let mt=Mt.get(w);if(mt.__useDefaultFramebuffer!==void 0){nt.bindFramebuffer(U.FRAMEBUFFER,mt.__webglFramebuffer),st.copy(w.viewport),St.copy(w.scissor),Pt=w.scissorTest,nt.viewport(st),nt.scissor(St),nt.setScissorTest(Pt),Y=-1;return}else if(mt.__webglFramebuffer===void 0)Dt.setupRenderTarget(w);else if(mt.__hasExternalTextures)Dt.rebindTextures(w,Mt.get(w.texture).__webglTexture,Mt.get(w.depthTexture).__webglTexture);else if(w.depthBuffer){let Xt=w.depthTexture;if(mt.__boundDepthTexture!==Xt){if(Xt!==null&&Mt.has(Xt)&&(w.width!==Xt.image.width||w.height!==Xt.image.height))throw new Error("THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.");Dt.setupDepthRenderbuffer(w)}}let yt=w.texture;(yt.isData3DTexture||yt.isDataArrayTexture||yt.isCompressedArrayTexture)&&(gt=!0);let At=Mt.get(w).__webglFramebuffer;w.isWebGLCubeRenderTarget?(Array.isArray(At[I])?H=At[I][q]:H=At[I],k=!0):w.samples>0&&Dt.useMultisampledRTT(w)===!1?H=Mt.get(w).__webglMultisampledFramebuffer:Array.isArray(At)?H=At[q]:H=At,st.copy(w.viewport),St.copy(w.scissor),Pt=w.scissorTest}else st.copy(Ut).multiplyScalar(pt).floor(),St.copy(Wt).multiplyScalar(pt).floor(),Pt=ne;if(q!==0&&(H=P),nt.bindFramebuffer(U.FRAMEBUFFER,H)&&nt.drawBuffers(w,H),nt.viewport(st),nt.scissor(St),nt.setScissorTest(Pt),k){let mt=Mt.get(w.texture);U.framebufferTexture2D(U.FRAMEBUFFER,U.COLOR_ATTACHMENT0,U.TEXTURE_CUBE_MAP_POSITIVE_X+I,mt.__webglTexture,q)}else if(gt){let mt=I;for(let yt=0;yt<w.textures.length;yt++){let At=Mt.get(w.textures[yt]);U.framebufferTextureLayer(U.FRAMEBUFFER,U.COLOR_ATTACHMENT0+yt,At.__webglTexture,q,mt)}}else if(w!==null&&q!==0){let mt=Mt.get(w.texture);U.framebufferTexture2D(U.FRAMEBUFFER,U.COLOR_ATTACHMENT0,U.TEXTURE_2D,mt.__webglTexture,q)}Y=-1};function Fv(w){let I=Mt.get(w);return(I.__readFormat!==w.format||I.__readType!==w.type)&&(I.__readFormat=w.format,I.__readType=w.type,I.__formatReadable=we.textureFormatReadable(w.format),I.__typeReadable=we.textureTypeReadable(w.type)),I}this.readRenderTargetPixels=function(w,I,q,H,k,gt,Et,mt=0){if(!(w&&w.isWebGLRenderTarget)){Gt("WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let yt=Mt.get(w).__webglFramebuffer;if(w.isWebGLCubeRenderTarget&&Et!==void 0&&(yt=yt[Et],Array.isArray(yt)&&(yt=yt[0])),yt){nt.bindFramebuffer(U.FRAMEBUFFER,yt);try{let At=w.textures[mt],Xt=At.format,ae=At.type;w.textures.length>1&&U.readBuffer(U.COLOR_ATTACHMENT0+mt);let wt=Fv(At);if(wt.__formatReadable===!1){Gt("WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(wt.__typeReadable===!1){Gt("WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}I>=0&&I<=w.width-H&&q>=0&&q<=w.height-k&&U.readPixels(I,q,H,k,lt.convert(Xt),lt.convert(ae),gt)}finally{let At=it!==null?Mt.get(it).__webglFramebuffer:null;nt.bindFramebuffer(U.FRAMEBUFFER,At)}}},this.readRenderTargetPixelsAsync=async function(w,I,q,H,k,gt,Et,mt=0){if(!(w&&w.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let yt=Mt.get(w).__webglFramebuffer;if(w.isWebGLCubeRenderTarget&&Et!==void 0&&(yt=yt[Et],Array.isArray(yt)&&(yt=yt[0])),yt)if(I>=0&&I<=w.width-H&&q>=0&&q<=w.height-k){nt.bindFramebuffer(U.FRAMEBUFFER,yt);let At=w.textures[mt],Xt=At.format,ae=At.type;w.textures.length>1&&U.readBuffer(U.COLOR_ATTACHMENT0+mt);let wt=Fv(At);if(wt.__formatReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(wt.__typeReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");let re=U.createBuffer();U.bindBuffer(U.PIXEL_PACK_BUFFER,re),U.bufferData(U.PIXEL_PACK_BUFFER,gt.byteLength,U.STREAM_READ),U.readPixels(I,q,H,k,lt.convert(Xt),lt.convert(ae),0),U.bindBuffer(U.PIXEL_PACK_BUFFER,null);let Qe=it!==null?Mt.get(it).__webglFramebuffer:null;nt.bindFramebuffer(U.FRAMEBUFFER,Qe);let Le=U.fenceSync(U.SYNC_GPU_COMMANDS_COMPLETE,0);return U.flush(),await AM(U,Le,4),U.bindBuffer(U.PIXEL_PACK_BUFFER,re),U.getBufferSubData(U.PIXEL_PACK_BUFFER,0,gt),U.bindBuffer(U.PIXEL_PACK_BUFFER,null),U.deleteBuffer(re),U.deleteSync(Le),gt}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(w,I=null,q=0){let H=Math.pow(2,-q),k=Math.floor(w.image.width*H),gt=Math.floor(w.image.height*H),Et=I!==null?I.x:0,mt=I!==null?I.y:0;Dt.setTexture2D(w,0),U.copyTexSubImage2D(U.TEXTURE_2D,q,0,0,Et,mt,k,gt),nt.unbindTexture()},this.copyTextureToTexture=function(w,I,q=null,H=null,k=0,gt=0){let Et,mt,yt,At,Xt,ae,wt,re,Qe,Le=w.isCompressedTexture?w.mipmaps[gt]:w.image;if(q!==null)Et=q.max.x-q.min.x,mt=q.max.y-q.min.y,yt=q.isBox3?q.max.z-q.min.z:1,At=q.min.x,Xt=q.min.y,ae=q.isBox3?q.min.z:0;else{let ue=Math.pow(2,-k);Et=Math.floor(Le.width*ue),mt=Math.floor(Le.height*ue),w.isDataArrayTexture?yt=Le.depth:w.isData3DTexture?yt=Math.floor(Le.depth*ue):yt=1,At=0,Xt=0,ae=0}H!==null?(wt=H.x,re=H.y,Qe=H.z):(wt=0,re=0,Qe=0);let Te=lt.convert(I.format),Cn=lt.convert(I.type),Tt;I.isData3DTexture?(Dt.setTexture3D(I,0),Tt=U.TEXTURE_3D):I.isDataArrayTexture||I.isCompressedArrayTexture?(Dt.setTexture2DArray(I,0),Tt=U.TEXTURE_2D_ARRAY):(Dt.setTexture2D(I,0),Tt=U.TEXTURE_2D),nt.activeTexture(U.TEXTURE0),nt.pixelStorei(U.UNPACK_FLIP_Y_WEBGL,I.flipY),nt.pixelStorei(U.UNPACK_PREMULTIPLY_ALPHA_WEBGL,I.premultiplyAlpha),nt.pixelStorei(U.UNPACK_ALIGNMENT,I.unpackAlignment);let Fn=nt.getParameter(U.UNPACK_ROW_LENGTH),fe=nt.getParameter(U.UNPACK_IMAGE_HEIGHT),ja=nt.getParameter(U.UNPACK_SKIP_PIXELS),Rn=nt.getParameter(U.UNPACK_SKIP_ROWS),ou=nt.getParameter(U.UNPACK_SKIP_IMAGES);nt.pixelStorei(U.UNPACK_ROW_LENGTH,Le.width),nt.pixelStorei(U.UNPACK_IMAGE_HEIGHT,Le.height),nt.pixelStorei(U.UNPACK_SKIP_PIXELS,At),nt.pixelStorei(U.UNPACK_SKIP_ROWS,Xt),nt.pixelStorei(U.UNPACK_SKIP_IMAGES,ae);let aa=w.isDataArrayTexture||w.isData3DTexture,$a=I.isDataArrayTexture||I.isData3DTexture;if(w.isDepthTexture){let ue=Mt.get(w),_n=Mt.get(I),Pi=Mt.get(ue.__renderTarget),qe=Mt.get(_n.__renderTarget);nt.bindFramebuffer(U.READ_FRAMEBUFFER,Pi.__webglFramebuffer),nt.bindFramebuffer(U.DRAW_FRAMEBUFFER,qe.__webglFramebuffer);for(let dn=0;dn<yt;dn++)aa&&(U.framebufferTextureLayer(U.READ_FRAMEBUFFER,U.COLOR_ATTACHMENT0,Mt.get(w).__webglTexture,k,ae+dn),U.framebufferTextureLayer(U.DRAW_FRAMEBUFFER,U.COLOR_ATTACHMENT0,Mt.get(I).__webglTexture,gt,Qe+dn)),U.blitFramebuffer(At,Xt,At+Et,Xt+mt,wt,re,wt+Et,re+mt,U.DEPTH_BUFFER_BIT,U.NEAREST);nt.bindFramebuffer(U.READ_FRAMEBUFFER,null),nt.bindFramebuffer(U.DRAW_FRAMEBUFFER,null)}else if(k!==0||w.isRenderTargetTexture||Mt.has(w)){let ue=Mt.get(w),_n=Mt.get(I);nt.bindFramebuffer(U.READ_FRAMEBUFFER,N),nt.bindFramebuffer(U.DRAW_FRAMEBUFFER,z);for(let Pi=0;Pi<yt;Pi++)aa?U.framebufferTextureLayer(U.READ_FRAMEBUFFER,U.COLOR_ATTACHMENT0,ue.__webglTexture,k,ae+Pi):U.framebufferTexture2D(U.READ_FRAMEBUFFER,U.COLOR_ATTACHMENT0,U.TEXTURE_2D,ue.__webglTexture,k),$a?U.framebufferTextureLayer(U.DRAW_FRAMEBUFFER,U.COLOR_ATTACHMENT0,_n.__webglTexture,gt,Qe+Pi):U.framebufferTexture2D(U.DRAW_FRAMEBUFFER,U.COLOR_ATTACHMENT0,U.TEXTURE_2D,_n.__webglTexture,gt),k!==0?U.blitFramebuffer(At,Xt,At+Et,Xt+mt,wt,re,wt+Et,re+mt,U.COLOR_BUFFER_BIT,U.NEAREST):$a?U.copyTexSubImage3D(Tt,gt,wt,re,Qe+Pi,At,Xt,Et,mt):U.copyTexSubImage2D(Tt,gt,wt,re,At,Xt,Et,mt);nt.bindFramebuffer(U.READ_FRAMEBUFFER,null),nt.bindFramebuffer(U.DRAW_FRAMEBUFFER,null)}else $a?w.isDataTexture||w.isData3DTexture?U.texSubImage3D(Tt,gt,wt,re,Qe,Et,mt,yt,Te,Cn,Le.data):I.isCompressedArrayTexture?U.compressedTexSubImage3D(Tt,gt,wt,re,Qe,Et,mt,yt,Te,Le.data):U.texSubImage3D(Tt,gt,wt,re,Qe,Et,mt,yt,Te,Cn,Le):w.isDataTexture?U.texSubImage2D(U.TEXTURE_2D,gt,wt,re,Et,mt,Te,Cn,Le.data):w.isCompressedTexture?U.compressedTexSubImage2D(U.TEXTURE_2D,gt,wt,re,Le.width,Le.height,Te,Le.data):U.texSubImage2D(U.TEXTURE_2D,gt,wt,re,Et,mt,Te,Cn,Le);nt.pixelStorei(U.UNPACK_ROW_LENGTH,Fn),nt.pixelStorei(U.UNPACK_IMAGE_HEIGHT,fe),nt.pixelStorei(U.UNPACK_SKIP_PIXELS,ja),nt.pixelStorei(U.UNPACK_SKIP_ROWS,Rn),nt.pixelStorei(U.UNPACK_SKIP_IMAGES,ou),gt===0&&I.generateMipmaps===!0&&I.mipmapsAutoUpdate===!0&&U.generateMipmap(Tt),nt.unbindTexture()},this.initRenderTarget=function(w){Mt.get(w).__webglFramebuffer===void 0&&Dt.setupRenderTarget(w)},this.initTexture=function(w){w.isCubeTexture?Dt.setTextureCube(w,0):w.isData3DTexture?Dt.setTexture3D(w,0):w.isDataArrayTexture||w.isCompressedArrayTexture?Dt.setTexture2DArray(w,0):Dt.setTexture2D(w,0),nt.unbindTexture()},this.resetState=function(){W=0,X=0,it=null,nt.reset(),dt.reset()},typeof __THREE_DEVTOOLS__!="undefined"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return Oi}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(t){this._outputColorSpace=t;let n=this.getContext();n.drawingBufferColorSpace=le._getDrawingBufferColorSpace(t),n.unpackColorSpace=le._getUnpackColorSpace()}}});function XD(){let e=document.createElement("canvas");e.width=512,e.height=280;let t=e.getContext("2d");t&&(t.fillStyle="#FFFFFF",t.fillRect(0,0,512,280),t.fillStyle="#F1F5F9",t.fillRect(16,16,480,248),t.fillStyle="#1E293B",t.font="bold 20px sans-serif",t.fillText("LIVE WORKPLACE SIMULATION",34,52),[{h:110,col:"#6366F1"},{h:150,col:"#3B82F6"},{h:85,col:"#F59E0B"},{h:135,col:"#10B981"},{h:165,col:"#EC4899"}].forEach((s,a)=>{t.fillStyle=s.col,t.fillRect(46+a*54,224-s.h,34,s.h)}),t.strokeStyle="#E2E8F0",t.lineWidth=18,t.beginPath(),t.arc(405,148,52,0,Math.PI*2),t.stroke(),t.strokeStyle="#6366F1",t.beginPath(),t.arc(405,148,52,-Math.PI/2,Math.PI*.9),t.stroke());let n=new rl(e);return n.needsUpdate=!0,n}function WD(){let e=document.createElement("canvas");e.width=512,e.height=512;let t=e.getContext("2d");if(t){t.fillStyle="#F6F8FC",t.fillRect(0,0,512,512),t.strokeStyle="#E6ECF5",t.lineWidth=2;for(let i=0;i<=512;i+=64)t.beginPath(),t.moveTo(i,0),t.lineTo(i,512),t.stroke(),t.beginPath(),t.moveTo(0,i),t.lineTo(512,i),t.stroke()}let n=new rl(e);return n.wrapS=Dr,n.wrapT=Dr,n.repeat.set(3,3),n}function ee(e,t=.55){return new $s({color:e,roughness:t,metalness:.05})}function Vh(e,t,n){return new Rt(new Pc(e,t,5,12),n)}function hE(e,t,n,i,s=0){let a=new Vn,r=new Rt(new Me(e,.1,t),ee("#FFFFFF",.4));r.position.y=.85,r.castShadow=!0,r.receiveShadow=!0,a.add(r);let o=ee("#CBD5E1",.5),l=e/2-.12,c=t/2-.12;for(let[f,p]of[[-l,-c],[l,-c],[-l,c],[l,c]]){let d=new Rt(new qn(.045,.04,.82,12),o);d.position.set(f,.41,p),d.castShadow=!0,a.add(d)}return a.position.set(n,.25,i),a.rotation.y=s,a}function pE(e,t,n,i=0,s="#6366F1"){let a=new Vn,r=new Rt(new Me(.95,.56,.05),ee("#E2E8F0",.35));r.position.y=.38,r.castShadow=!0,a.add(r);let o=new Rt(new js(.86,.47),new $s({color:s,emissive:s,emissiveIntensity:.25,roughness:.25}));o.position.set(0,.38,.028),a.add(o);let l=new Rt(new Me(.12,.18,.08),ee("#CBD5E1",.4));l.position.set(0,.09,-.02),a.add(l);let c=new Rt(new Me(.32,.03,.2),ee("#CBD5E1",.4));return c.position.set(0,.015,0),a.add(c),a.position.set(e,t,n),a.rotation.y=i,a}function Xh(e,t,n=1){let i=new Vn,s=new Rt(new qn(.24,.18,.38,16),ee("#FFFFFF",.45));s.position.y=.19,s.castShadow=!0,i.add(s);let a=new Rt(new qn(.21,.21,.04,16),ee("#78350F",.9));a.position.y=.37,i.add(a);let r=ee("#22C55E",.55),o=ee("#16A34A",.55),l=[[0,.62,0,.26,!1],[-.16,.54,.1,.18,!0],[.18,.56,-.08,.19,!1],[.04,.78,.06,.17,!0]];for(let[c,f,p,d,h]of l){let x=new Rt(new _i(d,16,16),h?o:r);x.position.set(c,f,p),x.castShadow=!0,i.add(x)}return i.position.set(e,.25,t),i.scale.setScalar(n),i}function Tv(e,t,n=0){let i=new Vn,s=new Rt(new Me(.54,.1,.5),ee("#E2E8F0",.6));s.position.y=.5,s.castShadow=!0,i.add(s);let a=new Rt(new Me(.52,.52,.1),ee("#CBD5E1",.6));a.position.set(0,.78,-.22),a.castShadow=!0,i.add(a);let r=new Rt(new qn(.05,.05,.45,10),ee("#94A3B8",.4));r.position.y=.24,i.add(r);let o=new Rt(new qn(.28,.28,.05,16),ee("#94A3B8",.4));return o.position.y=.025,i.add(o),i.position.set(e,.25,t),i.rotation.y=n,i}function su(e,t){let n=ia[e],i=new Vn;i.userData={agentKey:e};let s=new $s({color:"#94A3B8",emissive:"#94A3B8",emissiveIntensity:.35,roughness:.35}),a=new Rt(new ol(.55,.04,12,32),s);a.rotation.x=Math.PI/2,a.position.y=.03,i.add(a);let r=new Vn,o=t.seated?.46:0;r.position.y=o;let c=ee({scenario_director:"#C98762",manager_agent:"#8F5D48",teammate_agent:"#E2B394",client_agent:"#A86F54",evaluator_agent:"#D49A76"}[e],.62),f=ee(n.color,.52),p=ee(n.hair,.55),d=ee(e==="client_agent"?"#253347":"#303a4a",.72);if(t.seated)for(let S of[-.12,.12]){let D=Vh(.075,.2,d);D.rotation.x=Math.PI/2,D.position.set(S,.02,.18),D.castShadow=!0,r.add(D);let C=Vh(.065,.17,d);C.position.set(S,-.2,.35),C.castShadow=!0,r.add(C);let L=new Rt(new Me(.13,.08,.22),ee("#222b39",.8));L.position.set(S,-.33,.4),L.castShadow=!0,r.add(L)}else for(let S of[-.11,.11]){let D=Vh(.075,.28,d);D.position.set(S,.24,0),D.castShadow=!0,r.add(D);let C=new Rt(new Me(.14,.09,.24),ee("#222b39",.8));C.position.set(S,.045,.055),C.castShadow=!0,r.add(C)}let h=t.seated?.32:.68,x=Vh(.22,.18,f);x.position.y=h,x.castShadow=!0,r.add(x);let b=h+.48,g=new Rt(new _i(.25,24,24),c);g.position.y=b,g.castShadow=!0,r.add(g);let u=new Rt(new qn(.075,.085,.13,14),c);u.position.y=h+.31,u.castShadow=!0,r.add(u);let m=new Rt(new _i(.265,20,16,0,Math.PI*2,0,Math.PI*.55),p);if(m.position.set(0,b+.03,-.02),m.rotation.x=-.25,m.castShadow=!0,r.add(m),e==="manager_agent"||e==="evaluator_agent"){let S=new Rt(new _i(.14,16,12),p);S.scale.set(1.2,.58,1),S.position.set(.12,b+.08,-.04),S.castShadow=!0,r.add(S)}else{let S=new Rt(new _i(e==="client_agent"?.16:.11,14,14),p);S.position.set(e==="client_agent"?-.08:0,b+.25,-.08),S.castShadow=!0,r.add(S)}let _=ee("#0F172A",.2);for(let S of[-.085,.085]){let D=new Rt(new _i(.028,10,10),_);D.position.set(S,b+.01,.23),r.add(D)}let y=new Rt(new _i(.035,10,10),c);y.position.set(0,b-.035,.245),r.add(y);let T=new Rt(new Me(.085,.012,.012),ee("#75483B",.8));if(T.position.set(0,b-.12,.236),r.add(T),t.glasses){let S=ee("#1E293B",.3);for(let D of[-.085,.085]){let C=new Rt(new ol(.055,.01,8,16),S);C.position.set(D,b+.01,.245),r.add(C)}}let A=new Rt(new qn(.065,.055,.36,12),f);A.position.set(-.27,h+.04,.12),A.rotation.set(-.7,0,.2),A.castShadow=!0,r.add(A);let v=new Rt(new qn(.065,.055,.36,12),f);v.position.set(.27,h+.04,.12),v.rotation.set(-.7,0,-.2),v.castShadow=!0,r.add(v);for(let[S,D]of[[-.34,.25],[.34,.25]]){let C=new Rt(new _i(.075,12,12),c);C.position.set(S,h-.08,D),C.castShadow=!0,r.add(C)}return r.traverse(S=>{S.userData.agentKey=e}),i.add(r),i.position.set(t.x,t.y,t.z),i.rotation.y=t.rotY,{root:i,body:r,ring:a,ringMat:s,leftArm:A,rightArm:v,baseY:o}}function mE({selected:e,onSelect:t,states:n,activeSpeakerKey:i,displayOnly:s=!1}){let a=(0,ze.useRef)(null),r=(0,ze.useRef)(null),o=(0,ze.useRef)(n),l=(0,ze.useRef)(e),c=(0,ze.useRef)(i),f=(0,ze.useRef)(t);o.current=n,l.current=e,c.current=i,f.current=t;let[p,d]=(0,ze.useState)(!0),[h,x]=(0,ze.useState)(null),[b,g]=(0,ze.useState)(0),u=(0,ze.useRef)(0);return u.current=b,(0,ze.useEffect)(()=>{let m=a.current,_=r.current;if(!m||!_)return;let y;try{y=new Hh({canvas:_,antialias:!0,alpha:!0,powerPreference:"high-performance"})}catch{d(!1);return}if(!y.getContext()){d(!1);return}y.setPixelRatio(Math.min(window.devicePixelRatio||1,2)),y.shadowMap.enabled=!0,y.shadowMap.type=Jf,y.toneMapping=Xc,y.toneMappingExposure=1.08;let T=new Rc;T.background=new Zt("#e9eef4");let A=new Hc(16777215,12898011,1.35);T.add(A);let v=new ll(16776171,1.3);v.position.set(10,16,11),v.castShadow=!0,v.shadow.mapSize.set(1024,1024),v.shadow.camera.near=1,v.shadow.camera.far=40;let S=9;v.shadow.camera.left=-S,v.shadow.camera.right=S,v.shadow.camera.top=S,v.shadow.camera.bottom=-S,v.shadow.bias=-5e-4,T.add(v);let D=new ll(14739455,.5);D.position.set(-10,9,-8),T.add(D);let C=new Lr(-6,6,4,-4,-30,60),L=16,F=(nt,jt,Mt)=>{let Dt=Math.max(nt/Math.max(jt,1),.5),R=Math.max(6.3,9.2/Dt);C.left=-R*Dt,C.right=R*Dt,C.top=R,C.bottom=-R,C.updateProjectionMatrix();let M=Math.PI/4+Mt;C.position.set(Math.cos(M)*L,12,Math.sin(M)*L),C.lookAt(0,1.15,0)},P=new Vn;T.add(P);let N=WD(),z=new Rt(new Me(10.6,.28,8.6),[ee("#E2E8F0",.6),ee("#E2E8F0",.6),new $s({map:N,roughness:.78,metalness:.02}),ee("#CBD5E1",.7),ee("#E2E8F0",.6),ee("#E2E8F0",.6)]);z.position.y=.11,z.receiveShadow=!0,z.castShadow=!0,P.add(z);let W=new Rt(new Me(10.85,.12,8.85),ee("#b7c1ce",.72));W.position.y=-.01,W.receiveShadow=!0,P.add(W);let X=ee("#536173",.42),it=new Fc({color:"#c5e0ed",roughness:.18,metalness:.08,transparent:!0,opacity:.24,transmission:.24,side:Ii,depthWrite:!1}),Y=new Rt(new Me(10.55,1.05,.16),ee("#e5e8ee",.72));Y.position.set(0,.77,-4.25),Y.castShadow=!0,Y.receiveShadow=!0,P.add(Y);let et=new Rt(new js(10.5,2.62),it);et.position.set(0,2.6,-4.16),P.add(et);for(let nt of[-1,1]){let jt=new Rt(new Me(.14,.92,8.45),ee("#e7eaf0",.72));jt.position.set(nt*5.22,.72,0),jt.castShadow=!0,jt.receiveShadow=!0,P.add(jt);let Mt=new Rt(new Me(.045,2.75,8.42),it);Mt.position.set(nt*5.22,2.55,0),P.add(Mt);for(let R of[-4.12,-1.35,1.4,4.12]){let M=new Rt(new Me(.105,3.95,.105),X);M.position.set(nt*5.22,2.14,R),M.castShadow=!0,P.add(M)}let Dt=new Rt(new Me(.13,.1,8.5),X);Dt.position.set(nt*5.22,4.12,0),P.add(Dt)}for(let nt of[-5.18,.45,5.18]){let jt=new Rt(new Me(.11,3.95,.11),X);jt.position.set(nt,2.14,-4.18),jt.castShadow=!0,P.add(jt)}let st=new Rt(new Me(10.55,.1,.13),X);st.position.set(0,4.12,-4.18),P.add(st);let St=new Rt(new Me(3.4,2.35,.18),ee("#FFFFFF",.5));St.position.set(-2.3,1.62,-4.02),St.castShadow=!0,St.receiveShadow=!0,P.add(St);let Pt=new Rt(new Me(2.75,1.5,.1),ee("#1E293B",.35));Pt.position.set(-2.3,1.62,-3.91),P.add(Pt);let Q=new Rt(new js(2.55,1.32),new al({map:XD()}));Q.position.set(-2.3,1.62,-3.85),P.add(Q),P.add(hE(2.5,1.25,-.3,-1.9,.1)),P.add(pE(-.4,1.15,-1.95,.08,"#6366F1")),P.add(Tv(-.3,-1.1,Math.PI)),P.add(hE(2.5,1.25,1.9,-.5,-.35)),P.add(pE(1.95,1.15,-.58,-.35,"#3B82F6")),P.add(Tv(1.7,.25,Math.PI-.35));let ht=new Rt(new Me(2.1,.42,.95),ee("#E2E8F0",.72));ht.position.set(3.4,.46,1.65),ht.rotation.y=-.8,ht.castShadow=!0,ht.receiveShadow=!0,P.add(ht);let _t=new Rt(new Me(2.1,.65,.24),ee("#CBD5E1",.72));_t.position.set(3.68,.75,1.92),_t.rotation.y=-.8,_t.castShadow=!0,P.add(_t);let Nt=new Rt(new qn(.5,.5,.35,24),ee("#FFFFFF",.45));Nt.position.set(2.2,.42,2.35),Nt.castShadow=!0,P.add(Nt);let pt=new Rt(new qn(.95,.95,.1,32),ee("#FFFFFF",.42));pt.position.set(-2.55,.96,.7),pt.castShadow=!0,pt.receiveShadow=!0,P.add(pt);let Bt=new Rt(new qn(.12,.22,.72,16),ee("#CBD5E1",.5));Bt.position.set(-2.55,.6,.7),P.add(Bt);let Re=new Rt(new _i(.11,14,14),ee("#1E293B",.3));Re.position.set(-2.55,1.09,.7),P.add(Re),P.add(Tv(-2.6,1.75,Math.PI)),P.add(Xh(-4.35,-3.15,1.15)),P.add(Xh(4.2,-2.9,1)),P.add(Xh(-4.2,3.25,.95)),P.add(Xh(.4,3.3,.9));let Ut={scenario_director:su("scenario_director",iu.scenario_director),manager_agent:su("manager_agent",iu.manager_agent),teammate_agent:su("teammate_agent",iu.teammate_agent),client_agent:su("client_agent",iu.client_agent),evaluator_agent:su("evaluator_agent",iu.evaluator_agent)};for(let nt of Ms)P.add(Ut[nt].root);let Wt=m.clientWidth||720,ne=m.clientHeight||400;y.setSize(Wt,ne,!1),F(Wt,ne,u.current);let qt=new ResizeObserver(()=>{m&&(Wt=m.clientWidth||720,ne=m.clientHeight||400,y.setSize(Wt,ne,!1),F(Wt,ne,De))});qt.observe(m);let Xe=new kc,Ne=new te,We=null,ve=0,xn=!1,De=0,ln=(nt,jt)=>{var M;let Mt=_.getBoundingClientRect();Ne.x=(nt-Mt.left)/Mt.width*2-1,Ne.y=-((jt-Mt.top)/Mt.height)*2+1,Xe.setFromCamera(Ne,C);let Dt=Ms.map(B=>Ut[B].root),R=Xe.intersectObjects(Dt,!0);if(R.length>0){let B=(M=R[0].object.userData)==null?void 0:M.agentKey;return B!=null?B:null}return null},cn=nt=>{We=nt.clientX,ve=u.current,xn=!1},bt=nt=>{if(We!==null){let Mt=nt.clientX-We;Math.abs(Mt)>4&&(xn=!0);let Dt=Math.max(-.55,Math.min(.55,ve+Mt*.004));g(Dt);return}let jt=ln(nt.clientX,nt.clientY);x(jt)},U=nt=>{if(We!==null&&!xn){let jt=ln(nt.clientX,nt.clientY);jt&&f.current(jt)}We=null};_.addEventListener("pointerdown",cn),window.addEventListener("pointermove",bt),window.addEventListener("pointerup",U);let zt=0,xe=performance.now(),we=()=>{var R,M;zt=requestAnimationFrame(we);let nt=(performance.now()-xe)*.001;De+=(u.current-De)*.12,F(Wt,ne,De);let jt=o.current,Mt=l.current,Dt=c.current;for(let B=0;B<Ms.length;B++){let at=Ms[B],j=Ut[at],ot=(M=(R=jt[at])==null?void 0:R.state)!=null?M:"not in use",ut=Mt===at,K=Dt===at||ot==="waiting for the candidate",J=ot==="generating"||ot==="thinking",ct=au[ot];j.ringMat.color.set(ct),j.ringMat.emissive.set(ct),j.ringMat.emissiveIntensity=ut||K?.85:J?.45+.35*Math.sin(nt*4):.25;let O=ut?1.18:K?1.06+.06*Math.sin(nt*3.5):1;j.ring.scale.setScalar(O);let $=J?Math.sin(nt*6+B)*.06:K?Math.sin(nt*3.2+B)*.045:Math.sin(nt*1.5+B*1.2)*.015;j.body.position.y=j.baseY+$,j.leftArm.rotation.x=J?-.7+Math.sin(nt*10+B)*.2:-.7,j.rightArm.rotation.x=J?-.7-Math.sin(nt*10+B)*.2:-.7,j.body.rotation.y=K?Math.sin(nt*1.8)*.14:0}y.render(T,C)};return we(),()=>{cancelAnimationFrame(zt),qt.disconnect(),_.removeEventListener("pointerdown",cn),window.removeEventListener("pointermove",bt),window.removeEventListener("pointerup",U),y.dispose()}},[]),ze.default.createElement("div",{className:"wo-office-visual",role:"region","aria-label":"3D virtual office"},ze.default.createElement("div",{ref:a,className:`wo-office-3d ${s?"display-only":h?"hovering":""}`},ze.default.createElement("canvas",{ref:r,className:"wo-3d-canvas","aria-label":"Open glass office with five AI colleagues"}),!p&&ze.default.createElement("div",{className:"wo-3d-fallback","aria-hidden":"true"},"3D view unavailable")),!s&&ze.default.createElement("div",{className:"wo-agent-rail",role:"group","aria-label":"Select a workplace agent"},Ms.map(m=>{var T,A;let _=ia[m],y=(A=(T=n[m])==null?void 0:T.state)!=null?A:"not in use";return ze.default.createElement("button",{key:m,type:"button",className:`wo-agent-stop${e===m?" active":""}${i===m?" speaking":""}`,onClick:()=>t(m),"aria-pressed":e===m},ze.default.createElement("i",{className:"wo-dot",style:{background:au[y]}}),ze.default.createElement("span",null,_.short))}),ze.default.createElement("span",{className:"wo-3d-hint"},"Drag to look around"),Math.abs(b)>.02&&ze.default.createElement("button",{type:"button",className:"wo-3d-reset",onClick:()=>g(0)},"Reset view")))}var ze,Ms,ia,au,iu,gE=Fi(()=>{"use strict";ze=tr(Ts());fE();Ms=["scenario_director","manager_agent","teammate_agent","client_agent","evaluator_agent"],ia={scenario_director:{label:"Scenario Director",short:"Director",room:"Simulation Lounge",role:"Designs the scenario & conversation plan",color:"#EC4899",hair:"#F472B6",icon:"SD"},manager_agent:{label:"Manager Agent",short:"Manager",room:"Manager Office",role:"Assigns tasks, challenges decisions",color:"#F59E0B",hair:"#D97706",icon:"MA"},teammate_agent:{label:"Teammate Agent",short:"Teammate",room:"Team Workspace",role:"Raises dependencies, negotiates deadlines",color:"#3B82F6",hair:"#2563EB",icon:"TA"},client_agent:{label:"Client Agent",short:"Client",room:"Client Room",role:"Demands commitments, escalates concerns",color:"#FB7185",hair:"#E11D48",icon:"CA"},evaluator_agent:{label:"Evaluator Agent",short:"Evaluator",room:"Evaluator Room",role:"Independent scoring of your work",color:"#10B981",hair:"#059669",icon:"EA"}},au={"not in use":"#94A3B8",thinking:"#64748B",generating:"#6366F1","waiting for the candidate":"#F59E0B",completed:"#10B981",failed:"#EF4444"},iu={scenario_director:{x:-2.4,y:.25,z:-2.3,rotY:Math.PI,seated:!1},manager_agent:{x:-.3,y:.25,z:-1.1,rotY:Math.PI+.2,seated:!0,glasses:!0},teammate_agent:{x:1.7,y:.25,z:.25,rotY:Math.PI-.35,seated:!0},client_agent:{x:3.45,y:.25,z:1.55,rotY:-.8,seated:!0},evaluator_agent:{x:-2.6,y:.25,z:1.75,rotY:Math.PI+.7,seated:!0,glasses:!0}}});function qD(e,t,n,i,s,a,r=!1){if(!t)return{state:"not in use",note:"Ready in lounge \u2014 start a simulation to begin."};if(t.mode==="demo")return s&&e===`${s}_agent`?{state:"waiting for the candidate",note:"Demo script message awaiting your reply."}:t.report&&e==="evaluator_agent"?{state:"completed",note:"Rule-based evaluation report generated (Demo Mode)."}:{state:"not in use",note:"Demo Mode uses fixed script & rule-based scoring (no LLM calls)."};if(i&&a===e)return{state:r?"generating":"thinking",note:e==="evaluator_agent"?"Reviewing your decisions\u2026":r?"Sending a response\u2026":"Preparing a response\u2026"};if(!n)return{state:"not in use",note:"No AI session status loaded yet."};let o=n.agents[e];return o?o.status==="FAILED"?{state:"failed",note:o.last_error||"Last call failed."}:s&&e===`${s}_agent`?{state:"waiting for the candidate",note:"Message sent \u2014 waiting for your reply."}:o.calls>0?{state:o.last_call_status==="ok"?"completed":"failed",note:o.last_call_status==="ok"?`Last call ok (${o.last_latency_ms} ms, ${o.last_model}).`:o.last_error||"Last call failed."}:{state:"not in use",note:"No calls in this session yet."}:{state:"not in use",note:"No calls recorded in this session."}}function vE({sessions:e,currentSid:t,onOpenSession:n,onNew:i,onHistory:s,status:a,selectedAgent:r,onSelectAgent:o}){let l=a?Object.values(a.agents).filter(c=>c.calls>0&&c.status!=="FAILED").length:0;return G.default.createElement("aside",{className:"wo-sidebar","aria-label":"WorkPilot navigation"},G.default.createElement("div",{className:"wo-logo"},G.default.createElement("span",{className:"wo-logo-mark"},"W")," WORKSPACE"),G.default.createElement("div",{className:"wo-lounge-card",onClick:()=>o==null?void 0:o("scenario_director"),role:"button",tabIndex:0,onKeyUp:c=>{(c.key==="Enter"||c.key===" ")&&(o==null||o("scenario_director"))}},G.default.createElement("span",{className:"wo-lounge-ico","aria-hidden":"true"},"L"),G.default.createElement("div",null,G.default.createElement("strong",null,"Lounge"),G.default.createElement("div",{className:"wo-lounge-sub"},"5 agents \xB7 ",l," used in session"))),G.default.createElement("nav",{className:"wo-nav"},G.default.createElement("button",{className:"wo-nav-primary",onClick:i},"\uFF0B New simulation"),G.default.createElement("button",{onClick:s},G.default.createElement("span",{className:"nav-glyph","aria-hidden":"true"},"\u2197")," Performance history")),G.default.createElement("div",{className:"wo-section-label"},"ROOM LIST ",G.default.createElement("span",{className:"wo-count"},Ms.length)),G.default.createElement("ul",{className:"wo-rooms"},Ms.map(c=>{let f=a==null?void 0:a.agents[c],p=ia[c],d=f?f.status==="FAILED"?"#EF4444":f.calls>0?"#10B981":"#94A3B8":"#94A3B8";return G.default.createElement("li",{key:c,className:r===c?"active":""},G.default.createElement("button",{type:"button",className:"wo-room-btn",onClick:()=>o==null?void 0:o(c)},G.default.createElement("span",{className:"wo-room-left"},G.default.createElement("span",{className:"wo-room-ico",style:{background:`${p.color}18`,color:p.color}},p.icon),G.default.createElement("span",{className:"wo-room-name"},p.room)),G.default.createElement("span",{className:"wo-room-meta"},G.default.createElement("i",{className:"wo-dot",style:{background:d}}),f?f.calls>0?`${f.calls} call${f.calls>1?"s":""}`:"idle":"ready")))})),G.default.createElement("div",{className:"wo-agents-count"},l," agent",l===1?"":"s"," used in this session"),G.default.createElement("div",{className:"wo-section-label"},"CURRENT SIMULATIONS"),G.default.createElement("ul",{className:"wo-simlist"},e.length===0&&G.default.createElement("li",{className:"wo-empty"},"No sessions yet"),e.slice(0,8).map(c=>G.default.createElement("li",{key:c.id,className:c.id===t?"current":""},G.default.createElement("button",{onClick:()=>n(c.id)},G.default.createElement("span",{className:"wo-sim-mode"},c.mode==="ai"?"AI":"DEMO"),G.default.createElement("span",{className:"wo-sim-stage"},c.stage),c.overall!=null&&G.default.createElement("span",{className:"wo-sim-score"},c.overall,"/5"))))))}function xE({selected:e,onSelect:t,states:n,activeSpeakerKey:i,session:s,displayOnly:a=!1}){var l,c,f;let r=e?ia[e]:ia.scenario_director,o=e!=null?e:"scenario_director";return G.default.createElement("div",{className:"wo-office"},G.default.createElement("div",{className:"wo-office-header"},G.default.createElement("div",null,G.default.createElement("strong",null,s!=null&&s.blueprint?s.blueprint.scenario_title:r.room),G.default.createElement("div",{className:"wo-office-sub"},"5 agents \xB7 ",s?`${s.answered}/${(l=s.total)!=null?l:5} turns`:"Virtual workplace")),G.default.createElement("div",{className:"wo-live-pill"},G.default.createElement("i",{className:"wo-dot",style:{background:(s==null?void 0:s.mode)==="ai"?"#10B981":s?"#F59E0B":"#94A3B8"}}),s?s.mode==="ai"?"AI live":"Demo Mode":"Lounge")),G.default.createElement(mE,{selected:e,onSelect:t,states:n,activeSpeakerKey:i!=null?i:null,displayOnly:a}),!a&&G.default.createElement("div",{className:"wo-office-caption"},G.default.createElement("strong",null,ia[o].label)," \u2014 ",(c=n[o])==null?void 0:c.state," \xB7 ",(f=n[o])==null?void 0:f.note))}function _E({session:e,status:t,traces:n,states:i,selected:s,onSelect:a,generating:r,events:o,currentEvent:l,onRetry:c,onFocusReply:f}){var v,S,D,C,L,F,P;let[p,d]=(0,G.useState)("inspector"),h=s!=null?s:"scenario_director",x=ia[h],b=t==null?void 0:t.agents[h],g=(S=(v=i[h])==null?void 0:v.state)!=null?S:"not in use",u=Di[h],m=[...o].reverse().find(N=>N.agent===h),_=[...n].reverse().find(N=>N.agent===h),y=g==="not in use"?"Idle":g==="generating"?"Responding":g==="thinking"?"Preparing":g==="waiting for the candidate"?"Active":g==="failed"?"Error":"Completed",T=(0,G.useMemo)(()=>{var z;let N={};for(let W of(z=e==null?void 0:e.responses)!=null?z:[])N[W.event_id]=W.text;return N},[e==null?void 0:e.responses]),A=(0,G.useMemo)(()=>{var X,it;let N=[];if(!e)return N.push({title:"Simulation not started",detail:"Choose AI Simulation or Demo Mode in the center panel.",done:!1,active:!0}),N;N.push({title:e.mode==="ai"?"Scenario Director generated scenario":"Demo scenario loaded",detail:((X=e.briefing)==null?void 0:X.scenario)||"Workplace challenge",done:!0,active:!1});let z=e.answered||0,W=(it=e.total)!=null?it:o.length;return N.push({title:"Stakeholder conversations",detail:`${z} of ${W} messages answered`,done:z>=W&&W>0,active:z<W}),N.push({title:"Recovery plan & sandbox check",detail:e.luxor_result?`${e.luxor_result.validation.passed?"Passed":"Findings found"} (${e.luxor_result.execution.verified?"Luxor Sandbox live":"local fallback"})`:"Waiting for plan submission",done:!!e.luxor_result,active:z>=W&&!e.luxor_result}),N.push({title:e.mode==="ai"?"Evaluator Agent assessment":"Rule-based performance report",detail:e.report?"Final performance report generated":"Runs after sandbox validation",done:!!e.report,active:!!e.luxor_result&&!e.report}),N},[e,o.length]);return G.default.createElement("aside",{className:"wo-inspector","aria-label":"Agent inspector"},G.default.createElement("div",{className:"wo-tabs",role:"tablist"},["inspector","output","thread"].map(N=>G.default.createElement("button",{key:N,role:"tab","aria-selected":p===N,className:p===N?"active":"",onClick:()=>d(N)},N==="inspector"?"Inspector":N==="output"?"Output":"Thread"))),p==="inspector"&&G.default.createElement("div",{className:"wo-tab-body"},G.default.createElement("div",{className:"wo-agent-picker"},Ms.map(N=>G.default.createElement("button",{key:N,className:h===N?"active":"",onClick:()=>a(N)},ia[N].short))),G.default.createElement("div",{className:"wo-agent-card"},G.default.createElement("div",{className:"wo-agent-card-head"},G.default.createElement("span",{className:"wo-avatar-chip",style:{background:`${x.color}20`,color:x.color}},x.icon),G.default.createElement("div",{className:"wo-agent-card-titles"},G.default.createElement("h3",null,x.label),G.default.createElement("p",{className:"wo-agent-role"},x.role)),G.default.createElement("span",{className:"wo-status-pill",style:{borderColor:au[g],color:au[g]}},y)),G.default.createElement("p",{className:"wo-note"},(D=i[h])==null?void 0:D.note),G.default.createElement("div",{className:"agent-contribution"},G.default.createElement("strong",null,"Contribution"),G.default.createElement("p",null,u.contribution),G.default.createElement("small",null,"Participates: ",u.when),G.default.createElement("p",null,G.default.createElement("strong",null,"Latest activity"),G.default.createElement("br",null),m?`${m.speaker} \xB7 ${m.prompt}`:_?`${_.status==="ok"?"Call completed":"Call failed"} \xB7 ${_.latency_ms} ms`:"No activity recorded in this session.")),b?G.default.createElement("table",{className:"wo-kv"},G.default.createElement("tbody",null,G.default.createElement("tr",null,G.default.createElement("td",null,"Status"),G.default.createElement("td",null,b.status)),G.default.createElement("tr",null,G.default.createElement("td",null,"Calls (session)"),G.default.createElement("td",null,b.calls)),G.default.createElement("tr",null,G.default.createElement("td",null,"Model"),G.default.createElement("td",null,(L=b.last_model)!=null?L:(C=t==null?void 0:t.model)!=null?C:"\u2014")),G.default.createElement("tr",null,G.default.createElement("td",null,"Last latency"),G.default.createElement("td",null,b.last_latency_ms!=null?`${b.last_latency_ms} ms`:"\u2014")),G.default.createElement("tr",null,G.default.createElement("td",null,"Retries"),G.default.createElement("td",null,(F=b.last_retries)!=null?F:"\u2014")),G.default.createElement("tr",null,G.default.createElement("td",null,"Last success"),G.default.createElement("td",null,b.last_success_ts?new Date(b.last_success_ts*1e3).toLocaleTimeString():"none in this session")),b.last_error&&G.default.createElement("tr",null,G.default.createElement("td",null,"Error"),G.default.createElement("td",{className:"wo-err"},b.last_error)))):G.default.createElement("p",{className:"wo-note subtle"},"No live AI calls in this session \u2014 Demo Mode or not started."),g==="failed"&&(e==null?void 0:e.mode)==="ai"&&e.answered===e.events.length&&e.answered<((P=e.total)!=null?P:0)&&G.default.createElement("button",{className:"wo-retry",onClick:c,disabled:r},"Retry agent generation (answers are kept)")),l&&G.default.createElement("div",{className:"wo-needs-you"},G.default.createElement("div",{className:"wo-needs-head"},G.default.createElement("span",{className:"wo-needs-tag"},"NEEDS YOU"),G.default.createElement("span",null,l.speaker)),G.default.createElement("p",null,l.text.slice(0,140),l.text.length>140?"\u2026":""),G.default.createElement("div",{className:"wo-needs-actions"},G.default.createElement("button",{type:"button",className:"btn ghost small-btn",onClick:()=>d("thread")},"View thread"),f&&G.default.createElement("button",{type:"button",className:"btn primary small-btn",onClick:f},"Reply now"))),G.default.createElement("div",{className:"wo-timeline-card"},G.default.createElement("div",{className:"wo-section-label"},"WHAT IT IS ACTUALLY DOING"),G.default.createElement("ul",{className:"wo-timeline"},A.map((N,z)=>G.default.createElement("li",{key:z,className:N.done?"done":N.active?"active":""},G.default.createElement("span",{className:"wo-tl-dot"},N.done?"\u2713":N.active?"\u2022":""),G.default.createElement("div",null,G.default.createElement("strong",null,N.title),G.default.createElement("div",{className:"wo-tl-detail"},N.detail))))))),p==="output"&&G.default.createElement("div",{className:"wo-tab-body"},G.default.createElement("h4",null,"Scenario generation summary"),e!=null&&e.blueprint?G.default.createElement(YD,{bp:e.blueprint}):G.default.createElement("p",{className:"wo-note"},"No AI-generated blueprint (Demo Mode or not started)."),G.default.createElement("h4",null,"Structured conversation plan"),e!=null&&e.conv_plan?G.default.createElement("ol",{className:"wo-plan"},e.conv_plan.turns.map(N=>G.default.createElement("li",{key:N.turn},G.default.createElement("strong",null,N.stakeholder),": ",N.intent))):G.default.createElement("p",{className:"wo-note"},"Plan is generated per AI session (hidden in Demo Mode)."),G.default.createElement("h4",null,"Task results (Luxor validation)"),e!=null&&e.luxor_result?G.default.createElement("div",{className:"wo-note"},G.default.createElement("span",{className:"badge "+(e.luxor_result.execution.verified?"ok":"warn")},e.luxor_result.execution.verified?"Luxor Sandbox (live)":"Local fallback")," ",e.luxor_result.validation.passed?"Validation passed":"Validation found issues"," \u2014 ",e.luxor_result.validation.summary):G.default.createElement("p",{className:"wo-note"},"No plan submitted yet."),G.default.createElement("h4",null,"Recent agent calls"),G.default.createElement("ul",{className:"wo-traces"},n.slice(-8).reverse().map((N,z)=>G.default.createElement("li",{key:z},G.default.createElement("span",{className:N.status==="ok"?"ok":"bad"},N.status==="ok"?"OK":"FAIL")," ",N.agent," \xB7 ",N.latency_ms," ms")),n.length===0&&G.default.createElement("li",{className:"wo-note"},"No agent calls in this session yet."))),p==="thread"&&G.default.createElement("div",{className:"wo-tab-body"},G.default.createElement("h4",null,"Candidate \u2194 stakeholder thread"),G.default.createElement("ul",{className:"wo-thread"},o.slice(0,e?e.answered+1:o.length).map(N=>G.default.createElement(G.default.Fragment,{key:N.id},G.default.createElement("li",{className:"wo-thread-msg other"},G.default.createElement("strong",null,N.speaker," \xB7 ",N.channel),G.default.createElement("p",null,N.text)),T[N.id]&&G.default.createElement("li",{className:"wo-thread-msg you"},G.default.createElement("strong",null,"You (Candidate)"),G.default.createElement("p",null,T[N.id])))),o.length===0&&G.default.createElement("li",{className:"wo-note"},"The conversation has not started."))))}function YD({bp:e}){return G.default.createElement("table",{className:"wo-kv"},G.default.createElement("tbody",null,G.default.createElement("tr",null,G.default.createElement("td",null,"Scenario"),G.default.createElement("td",null,e.scenario_title)),G.default.createElement("tr",null,G.default.createElement("td",null,"Company"),G.default.createElement("td",null,e.company," (",e.industry,")")),G.default.createElement("tr",null,G.default.createElement("td",null,"Role"),G.default.createElement("td",null,e.job_role)),G.default.createElement("tr",null,G.default.createElement("td",null,"Central problem"),G.default.createElement("td",null,e.central_problem)),G.default.createElement("tr",null,G.default.createElement("td",null,"Deadline"),G.default.createElement("td",null,e.key_deadline)),G.default.createElement("tr",null,G.default.createElement("td",null,"Deliverable"),G.default.createElement("td",null,e.final_deliverable))))}function yE(e,t,n,i,s,a=!1){return(0,G.useMemo)(()=>{let r={};for(let o of Ms)r[o]=qD(o,e,t,n,i,s,a);return r},[e,t,n,i,s,a])}var G,bE=Fi(()=>{"use strict";G=tr(Ts());Kd();gE()});function SE(){return window.location.hash==="#demo"?"tour":window.location.hash==="#simulation"?"setup":"landing"}function Av(){var qt,Xe,Ne,We,ve,xn,De,ln,cn;let[e,t]=(0,Ot.useState)(SE),[n,i]=(0,Ot.useState)("landing"),[s,a]=(0,Ot.useState)(null),[r,o]=(0,Ot.useState)(null),[l,c]=(0,Ot.useState)(!1),[f,p]=(0,Ot.useState)(null),[d,h]=(0,Ot.useState)(null),[x,b]=(0,Ot.useState)(null),[g,u]=(0,Ot.useState)(null),[m,_]=(0,Ot.useState)([]),[y,T]=(0,Ot.useState)([]),[A,v]=(0,Ot.useState)(null),[S,D]=(0,Ot.useState)(!1),[C,L]=(0,Ot.useState)(null),[F,P]=(0,Ot.useState)(!1),[N,z]=(0,Ot.useState)(!1),[W,X]=(0,Ot.useState)(!1);(0,Ot.useEffect)(()=>{document.title="WorkPilot \u2014 AI Workplace Simulator"},[]);let it=bt=>{let U=bt==="tour"?"#demo":bt==="setup"?"#simulation":"";window.history.pushState(null,"",window.location.pathname+window.location.search+U),h(null),t(bt),window.scrollTo(0,0)};(0,Ot.useEffect)(()=>{let bt=()=>{let U=window.location.hash.match(/^#session=([a-zA-Z0-9_-]+)$/);U?An.get(U[1]).then(zt=>{var xe;a(zt),o((xe=zt.events[zt.answered])!=null?xe:null),t(zt.report?"report":zt.stage==="plan"?"plan":zt.answered>0?"events":"briefing")}).catch(()=>{a(null),t("landing")}):(a(null),o(null),u(null),v(null),t(SE()),h(null))};return window.addEventListener("popstate",bt),()=>window.removeEventListener("popstate",bt)},[]),(0,Ot.useEffect)(()=>{let bt=window.location.hash.match(/^#session=([a-zA-Z0-9_-]+)$/);bt&&An.get(bt[1]).then(U=>{var zt;a(U),o((zt=U.events[U.answered])!=null?zt:null),t(U.report?"report":U.stage==="plan"?"plan":U.answered>0?"events":"briefing")}).catch(()=>{window.history.replaceState(null,"",window.location.pathname+window.location.search)})},[]),(0,Ot.useEffect)(()=>{if(s!=null&&s.id){let bt=`#session=${s.id}`;window.location.hash!==bt&&window.history.replaceState(null,"",bt)}else window.location.hash.startsWith("#session=")&&window.history.replaceState(null,"",window.location.pathname+window.location.search)},[s==null?void 0:s.id]);let Y=()=>{An.sessionsList().then(bt=>T(bt.sessions)).catch(()=>{})};(0,Ot.useEffect)(()=>{Y()},[e,s==null?void 0:s.stage]),(0,Ot.useEffect)(()=>{if(!s||s.mode!=="ai"||!s.id){u(null),_([]);return}if(S)return;let bt=!1;return Promise.all([An.sessionAgentsStatus(s.id).catch(()=>null),An.agentTraces(s.id).then(U=>U.traces).catch(()=>[])]).then(([U,zt])=>{bt||(U&&u(U),_(zt))}),()=>{bt=!0}},[s==null?void 0:s.id,s==null?void 0:s.mode,s==null?void 0:s.stage,s==null?void 0:s.answered,e,S]),(0,Ot.useEffect)(()=>{s||e!=="landing"||An.agentsStatus().then(b).catch(()=>{})},[e,s]);let et=async bt=>{var U;c(!0),h(null),p(null);try{let zt=bt.mode==="ai"?await An.startStream(bt,p):await An.start(bt);a(zt),o((U=zt.events[0])!=null?U:null),t("briefing"),z(!1)}catch(zt){h(zt.message)}finally{c(!1),p(null)}},st=()=>{var bt;s&&(o((bt=s.events[0])!=null?bt:null),t("events"))},St=async()=>{var U;if(!s)return;D(!0),h(null);let bt=(U=s.conv_plan)==null?void 0:U.turns.find(zt=>zt.turn===s.events.length+1);L(bt?bt.stakeholder+"_agent":null);try{let zt=await An.retry(s.id);a(zt.session),o(zt.next_event)}catch(zt){h(zt.message)}finally{D(!1),L(null),P(!1)}},Pt=async()=>{if(s){D(!0),h(null),L("evaluator_agent");try{let bt=await An.evaluate(s.id);a(bt.session),t("report")}catch(bt){h(bt.message)}finally{D(!1),L(null)}}},Q=()=>{h(null),a(null),o(null),u(null),_([]),v(null),L(null),it("landing")},ht=()=>{a(null),o(null),u(null),_([]),v(null),L(null),z(!1),X(!1),it("setup")},_t=()=>{i(e),t("history"),z(!1)},Nt=async bt=>{var U;h(null);try{let zt=await An.get(bt);a(zt),o((U=zt.events[zt.answered])!=null?U:null),t(zt.report?"report":zt.stage==="plan"?"plan":zt.answered>0?"events":"briefing"),z(!1)}catch(zt){h(zt.message)}},pt=(ve=(qt=r==null?void 0:r.agent)==null?void 0:qt.replace("_agent",""))!=null?ve:(Xe=r==null?void 0:r.speaker)!=null&&Xe.toLowerCase().includes("manager")?"manager":(Ne=r==null?void 0:r.speaker)!=null&&Ne.toLowerCase().includes("teammate")?"teammate":(We=r==null?void 0:r.speaker)!=null&&We.toLowerCase().includes("client")?"client":null,Bt=S&&C?C:e==="events"&&pt?`${pt}_agent`:e==="briefing"?"scenario_director":e==="report"?"evaluator_agent":null,Re=yE(s,g,S,pt,C,F),Ut=()=>{if(e==="briefing"){st(),window.setTimeout(()=>{var U;return(U=document.getElementById("reply"))==null?void 0:U.focus()},80);return}let bt=document.getElementById("reply");bt&&(bt.scrollIntoView({behavior:"smooth",block:"center"}),bt.focus())},Wt=e==="landing"||e==="tour",ne=["setup","briefing","events","plan"].includes(e);return Ot.default.createElement("div",{className:"wo-app"},Ot.default.createElement("header",{className:"wo-topbar"},!Wt&&Ot.default.createElement("button",{className:"wo-burger","aria-label":"Open navigation",onClick:()=>z(bt=>!bt)},Ot.default.createElement("span",{"aria-hidden":"true"},"\u2630")),Ot.default.createElement("span",{className:"wo-brand"},Ot.default.createElement("span",{className:"brand-mark","aria-hidden":"true"},"W")," WorkPilot ",Ot.default.createElement("span",{className:"brand-version"},"V3")),Ot.default.createElement("span",{className:"wo-top-meta"},s?`${s.mode==="ai"?`AI Simulation (${s.speed_mode==="fast"?"Fast":"Full"})`:"DEMO MODE (fixed scenario)"} \xB7 ${s.blueprint?s.blueprint.scenario_title:"Launch Rescue"} \xB7 ${s.id}`:"AI workplace simulator"),!Wt&&Ot.default.createElement("button",{className:"wo-burger inspector-toggle","aria-label":"Open inspector",onClick:()=>X(bt=>!bt)},Ot.default.createElement("span",{"aria-hidden":"true"},"\u25CE")," Agents")),Ot.default.createElement("div",{className:`wo-layout ${Wt?"welcome-layout":""} ${ne?"simulation-layout":""} ${N?"nav-open":""} ${W?"insp-open":""}`},Ot.default.createElement("div",{className:"wo-scrim",onClick:()=>{z(!1),X(!1)}}),ne&&Ot.default.createElement(xE,{selected:A,onSelect:v,states:Re,activeSpeakerKey:Bt,session:s}),!Wt&&Ot.default.createElement(vE,{sessions:y,currentSid:(xn=s==null?void 0:s.id)!=null?xn:null,onOpenSession:Nt,onNew:ht,onHistory:_t,status:g,selectedAgent:A,onSelectAgent:bt=>{v(bt),z(!1)}}),Ot.default.createElement("main",{className:"wo-center"},s&&e!=="landing"&&Ot.default.createElement("div",{className:"wo-progress"},Ot.default.createElement("div",{className:"wo-progress-bar"},Ot.default.createElement("div",{className:"wo-progress-fill",style:{width:`${Math.round(s.answered/Math.max((De=s.total)!=null?De:5,1)*100)}%`}}),Ot.default.createElement("span",null,s.answered,"/",(ln=s.total)!=null?ln:5," turns answered"))),e==="landing"&&Ot.default.createElement(n0,{onStart:et,loading:l,error:d,onHistory:_t,onDemo:()=>it("tour"),onSimulation:()=>it("setup"),progress:f}),e==="setup"&&Ot.default.createElement(n0,{setupOnly:!0,onStart:et,loading:l,error:d,onHistory:_t,onDemo:()=>it("tour"),onSimulation:()=>{},onBack:Q,progress:f}),e==="tour"&&Ot.default.createElement(y1,{onExit:()=>it("landing"),onStart:()=>it("setup"),loading:l,error:d,onFixedDemo:()=>{et({mode:"demo"})}}),e==="briefing"&&s&&Ot.default.createElement(f1,{briefing:s.briefing,onBegin:st,mode:s.mode,speedMode:s.speed_mode,context:s.blueprint}),e==="events"&&s&&Ot.default.createElement(p1,{key:s.id,session:s,currentEvent:r,onReplied:(bt,U)=>{a(bt),o(U)},onSessionPatch:bt=>a(bt),onStreamingAgent:bt=>L(bt),onStreamingResponse:P,onRetry:St,onBusy:bt=>{D(bt),bt||P(!1)},retrying:S,retryError:d,onFinish:()=>t("plan")}),e==="plan"&&s&&Ot.default.createElement(m1,{key:s.id,session:s,onSubmitted:bt=>a(bt),onEvaluate:Pt,externalError:d,report:s.report}),e==="report"&&(s==null?void 0:s.report)&&Ot.default.createElement(g1,{report:s.report,onRestart:Q,onHistory:_t}),e==="history"&&Ot.default.createElement(x1,{onBack:()=>t(n),onOpen:Nt})),!Wt&&Ot.default.createElement(_E,{session:s,status:g,traces:m,states:Re,selected:A,onSelect:v,generating:S,events:(cn=s==null?void 0:s.events)!=null?cn:[],currentEvent:e==="events"?r:null,onRetry:St,onFocusReply:Ut})),Ot.default.createElement("footer",{className:"wo-foot"},"WorkPilot is a fictional training simulation. Feedback is generated from this exercise only and does not predict real hiring success."))}var Ot,ME=Fi(()=>{"use strict";Ot=tr(Ts());Qg();_1();b1();bE()});var EE=Fi(()=>{});var ZD=ws(()=>{var wE=tr(Ts()),TE=tr(r1());ME();EE();(0,TE.createRoot)(document.getElementById("root")).render(wE.default.createElement(Av,null))});ZD();})();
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
