"use strict";(()=>{var ME=Object.create;var Ov=Object.defineProperty;var EE=Object.getOwnPropertyDescriptor;var TE=Object.getOwnPropertyNames;var wE=Object.getPrototypeOf,AE=Object.prototype.hasOwnProperty;var bs=(e,t,n)=>()=>{if(n)throw n[0];try{return e&&(t=e(e=0)),t}catch(i){throw n=[i],i}};var Ss=(e,t)=>()=>{try{return t||e((t={exports:{}}).exports,t),t.exports}catch(n){throw t=0,n}};var CE=(e,t,n,i)=>{if(t&&typeof t=="object"||typeof t=="function")for(let s of TE(t))!AE.call(e,s)&&s!==n&&Ov(e,s,{get:()=>t[s],enumerable:!(i=EE(t,s))||i.enumerable});return e};var Ir=(e,t,n)=>(n=e!=null?ME(wE(e)):{},CE(t||!e||!e.__esModule?Ov(n,"default",{value:e,enumerable:!0}):n,e));var Yv=Ss(kt=>{"use strict";var Xd=Symbol.for("react.transitional.element"),RE=Symbol.for("react.portal"),NE=Symbol.for("react.fragment"),DE=Symbol.for("react.strict_mode"),LE=Symbol.for("react.profiler"),UE=Symbol.for("react.consumer"),OE=Symbol.for("react.context"),IE=Symbol.for("react.forward_ref"),PE=Symbol.for("react.suspense"),FE=Symbol.for("react.memo"),zv=Symbol.for("react.lazy"),BE=Symbol.for("react.activity"),zE=Symbol.for("react.view_transition"),Iv=Symbol.iterator;function HE(e){return e===null||typeof e!="object"?null:(e=Iv&&e[Iv]||e["@@iterator"],typeof e=="function"?e:null)}var Hv={isMounted:function(){return!1},enqueueForceUpdate:function(){},enqueueReplaceState:function(){},enqueueSetState:function(){}},Gv=Object.assign,Vv={};function Fr(e,t,n){this.props=e,this.context=t,this.refs=Vv,this.updater=n||Hv}Fr.prototype.isReactComponent={};Fr.prototype.setState=function(e,t){if(typeof e!="object"&&typeof e!="function"&&e!=null)throw Error("takes an object of state variables to update or a function which returns an object of state variables.");this.updater.enqueueSetState(this,e,t,"setState")};Fr.prototype.forceUpdate=function(e){this.updater.enqueueForceUpdate(this,e,"forceUpdate")};function kv(){}kv.prototype=Fr.prototype;function Wd(e,t,n){this.props=e,this.context=t,this.refs=Vv,this.updater=n||Hv}var qd=Wd.prototype=new kv;qd.constructor=Wd;Gv(qd,Fr.prototype);qd.isPureReactComponent=!0;var Pv=Array.isArray;function kd(){}var Re={H:null,A:null,T:null,S:null},Xv=Object.prototype.hasOwnProperty;function Yd(e,t,n){var i=n.ref;return{$$typeof:Xd,type:e,key:t,ref:i!==void 0?i:null,props:n}}function GE(e,t){return Yd(e.type,t,e.props)}function Zd(e){return typeof e=="object"&&e!==null&&e.$$typeof===Xd}function VE(e){var t={"=":"=0",":":"=2"};return"$"+e.replace(/[=:]/g,function(n){return t[n]})}var Fv=/\/+/g;function Vd(e,t){return typeof e=="object"&&e!==null&&e.key!=null?VE(""+e.key):t.toString(36)}function kE(e){switch(e.status){case"fulfilled":return e.value;case"rejected":throw e.reason;default:switch(typeof e.status=="string"?e.then(kd,kd):(e.status="pending",e.then(function(t){e.status==="pending"&&(e.status="fulfilled",e.value=t)},function(t){e.status==="pending"&&(e.status="rejected",e.reason=t)})),e.status){case"fulfilled":return e.value;case"rejected":throw e.reason}}throw e}function Pr(e,t,n,i,s){var a=typeof e;(a==="undefined"||a==="boolean")&&(e=null);var r=!1;if(e===null)r=!0;else switch(a){case"bigint":case"string":case"number":r=!0;break;case"object":switch(e.$$typeof){case Xd:case RE:r=!0;break;case zv:return r=e._init,Pr(r(e._payload),t,n,i,s)}}if(r)return s=s(e),r=i===""?"."+Vd(e,0):i,Pv(s)?(n="",r!=null&&(n=r.replace(Fv,"$&/")+"/"),Pr(s,t,n,"",function(c){return c})):s!=null&&(Zd(s)&&(s=GE(s,n+(s.key==null||e&&e.key===s.key?"":(""+s.key).replace(Fv,"$&/")+"/")+r)),t.push(s)),1;r=0;var o=i===""?".":i+":";if(Pv(e))for(var l=0;l<e.length;l++)i=e[l],a=o+Vd(i,l),r+=Pr(i,t,n,a,s);else if(l=HE(e),typeof l=="function")for(e=l.call(e),l=0;!(i=e.next()).done;)i=i.value,a=o+Vd(i,l++),r+=Pr(i,t,n,a,s);else if(a==="object"){if(typeof e.then=="function")return Pr(kE(e),t,n,i,s);throw t=String(e),Error("Objects are not valid as a React child (found: "+(t==="[object Object]"?"object with keys {"+Object.keys(e).join(", ")+"}":t)+"). If you meant to render a collection of children, use an array instead.")}return r}function au(e,t,n){if(e==null)return e;var i=[],s=0;return Pr(e,i,"","",function(a){return t.call(n,a,s++)}),i}function XE(e){if(e._status===-1){var t=e._result,n=t();n.then(function(i){(e._status===0||e._status===-1)&&(e._status=1,e._result=i,n.status===void 0&&(n.status="fulfilled",n.value=i))},function(i){(e._status===0||e._status===-1)&&(e._status=2,e._result=i,n.status===void 0&&(n.status="rejected",n.reason=i))}),e._status===-1&&(e._status=0,e._result=n)}if(e._status===1)return e._result.default;throw e._result}var Bv=typeof reportError=="function"?reportError:function(e){if(typeof window=="object"&&typeof window.ErrorEvent=="function"){var t=new window.ErrorEvent("error",{bubbles:!0,cancelable:!0,message:typeof e=="object"&&e!==null&&typeof e.message=="string"?String(e.message):String(e),error:e});if(!window.dispatchEvent(t))return}else if(typeof process=="object"&&typeof process.emit=="function"){process.emit("uncaughtException",e);return}console.error(e)};function Wv(e){var t=Re.T,n={};n.types=t!==null?t.types:null,Re.T=n;try{var i=e(),s=Re.S;s!==null&&s(n,i),typeof i=="object"&&i!==null&&typeof i.then=="function"&&i.then(kd,Bv)}catch(a){Bv(a)}finally{t!==null&&n.types!==null&&(t.types=n.types),Re.T=t}}function qv(e){var t=Re.T;if(t!==null){var n=t.types;n===null?t.types=[e]:n.indexOf(e)===-1&&n.push(e)}else Wv(qv.bind(null,e))}var WE={map:au,forEach:function(e,t,n){au(e,function(){t.apply(this,arguments)},n)},count:function(e){var t=0;return au(e,function(){t++}),t},toArray:function(e){return au(e,function(t){return t})||[]},only:function(e){if(!Zd(e))throw Error("React.Children.only expected to receive a single React element child.");return e}};kt.Activity=BE;kt.Children=WE;kt.Component=Fr;kt.Fragment=NE;kt.Profiler=LE;kt.PureComponent=Wd;kt.StrictMode=DE;kt.Suspense=PE;kt.ViewTransition=zE;kt.__CLIENT_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE=Re;kt.__COMPILER_RUNTIME={__proto__:null,c:function(e){return Re.H.useMemoCache(e)}};kt.addTransitionType=qv;kt.cache=function(e){return function(){return e.apply(null,arguments)}};kt.cacheSignal=function(){return null};kt.cloneElement=function(e,t,n){if(e==null)throw Error("The argument must be a React element, but you passed "+e+".");var i=Gv({},e.props),s=e.key;if(t!=null)for(a in t.key!==void 0&&(s=""+t.key),t)!Xv.call(t,a)||a==="key"||a==="__self"||a==="__source"||a==="ref"&&t.ref===void 0||(i[a]=t[a]);var a=arguments.length-2;if(a===1)i.children=n;else if(1<a){for(var r=Array(a),o=0;o<a;o++)r[o]=arguments[o+2];i.children=r}return Yd(e.type,s,i)};kt.createContext=function(e){return e={$$typeof:OE,_currentValue:e,_currentValue2:e,_threadCount:0,Provider:null,Consumer:null},e.Provider=e,e.Consumer={$$typeof:UE,_context:e},e};kt.createElement=function(e,t,n){var i,s={},a=null;if(t!=null)for(i in t.key!==void 0&&(a=""+t.key),t)Xv.call(t,i)&&i!=="key"&&i!=="__self"&&i!=="__source"&&(s[i]=t[i]);var r=arguments.length-2;if(r===1)s.children=n;else if(1<r){for(var o=Array(r),l=0;l<r;l++)o[l]=arguments[l+2];s.children=o}if(e&&e.defaultProps)for(i in r=e.defaultProps,r)s[i]===void 0&&(s[i]=r[i]);return Yd(e,a,s)};kt.createRef=function(){return{current:null}};kt.forwardRef=function(e){return{$$typeof:IE,render:e}};kt.isValidElement=Zd;kt.lazy=function(e){return{$$typeof:zv,_payload:{_status:-1,_result:e},_init:XE}};kt.memo=function(e,t){return{$$typeof:FE,type:e,compare:t===void 0?null:t}};kt.startTransition=Wv;kt.unstable_useCacheRefresh=function(){return Re.H.useCacheRefresh()};kt.use=function(e){return Re.H.use(e)};kt.useActionState=function(e,t,n){return Re.H.useActionState(e,t,n)};kt.useCallback=function(e,t){return Re.H.useCallback(e,t)};kt.useContext=function(e){return Re.H.useContext(e)};kt.useDebugValue=function(){};kt.useDeferredValue=function(e,t){return Re.H.useDeferredValue(e,t)};kt.useEffect=function(e,t){return Re.H.useEffect(e,t)};kt.useEffectEvent=function(e){return Re.H.useEffectEvent(e)};kt.useId=function(){return Re.H.useId()};kt.useImperativeHandle=function(e,t,n){return Re.H.useImperativeHandle(e,t,n)};kt.useInsertionEffect=function(e,t){return Re.H.useInsertionEffect(e,t)};kt.useLayoutEffect=function(e,t){return Re.H.useLayoutEffect(e,t)};kt.useMemo=function(e,t){return Re.H.useMemo(e,t)};kt.useOptimistic=function(e,t){return Re.H.useOptimistic(e,t)};kt.useReducer=function(e,t,n){return Re.H.useReducer(e,t,n)};kt.useRef=function(e){return Re.H.useRef(e)};kt.useState=function(e){return Re.H.useState(e)};kt.useSyncExternalStore=function(e,t,n){return Re.H.useSyncExternalStore(e,t,n)};kt.useTransition=function(){return Re.H.useTransition()};kt.version="19.3.1"});var ia=Ss((HD,Zv)=>{"use strict";Zv.exports=Yv()});var s_=Ss(Fe=>{"use strict";function jd(e,t){var n=e.length;e.push(t);t:for(;0<n;){var i=n-1>>>1,s=e[i];if(0<ru(s,t))e[i]=t,e[n]=s,n=i;else break t}}function Ki(e){return e.length===0?null:e[0]}function lu(e){if(e.length===0)return null;var t=e[0],n=e.pop();if(n!==t){e[0]=n;t:for(var i=0,s=e.length,a=s>>>1;i<a;){var r=2*(i+1)-1,o=e[r],l=r+1,c=e[l];if(0>ru(o,n))l<s&&0>ru(c,o)?(e[i]=c,e[l]=n,i=l):(e[i]=o,e[r]=n,i=r);else if(l<s&&0>ru(c,n))e[i]=c,e[l]=n,i=l;else break t}}return t}function ru(e,t){var n=e.sortIndex-t.sortIndex;return n!==0?n:e.id-t.id}Fe.unstable_now=void 0;typeof performance=="object"&&typeof performance.now=="function"?(Kv=performance,Fe.unstable_now=function(){return Kv.now()}):(Kd=Date,Jv=Kd.now(),Fe.unstable_now=function(){return Kd.now()-Jv});var Kv,Kd,Jv,Ms=[],sa=[],qE=1,yi=null,Mn=3,$d=!1,ml=!1,gl=!1,tp=!1,$v=typeof setTimeout=="function"?setTimeout:null,t_=typeof clearTimeout=="function"?clearTimeout:null,Qv=typeof setImmediate!="undefined"?setImmediate:null;function ou(e){for(var t=Ki(sa);t!==null;){if(t.callback===null)lu(sa);else if(t.startTime<=e)lu(sa),t.sortIndex=t.expirationTime,jd(Ms,t);else break;t=Ki(sa)}}function ep(e){if(gl=!1,ou(e),!ml)if(Ki(Ms)!==null)ml=!0,zr||(zr=!0,Br());else{var t=Ki(sa);t!==null&&np(ep,t.startTime-e)}}var zr=!1,vl=-1,e_=5,n_=-1;function i_(){return tp?!0:!(Fe.unstable_now()-n_<e_)}function Jd(){if(tp=!1,zr){var e=Fe.unstable_now();n_=e;var t=!0;try{t:{ml=!1,gl&&(gl=!1,t_(vl),vl=-1),$d=!0;var n=Mn;try{e:{for(ou(e),yi=Ki(Ms);yi!==null&&!(yi.expirationTime>e&&i_());){var i=yi.callback;if(typeof i=="function"){yi.callback=null,Mn=yi.priorityLevel;var s=i(yi.expirationTime<=e);if(e=Fe.unstable_now(),typeof s=="function"){yi.callback=s,ou(e),t=!0;break e}yi===Ki(Ms)&&lu(Ms),ou(e)}else lu(Ms);yi=Ki(Ms)}if(yi!==null)t=!0;else{var a=Ki(sa);a!==null&&np(ep,a.startTime-e),t=!1}}break t}finally{yi=null,Mn=n,$d=!1}t=void 0}}finally{t?Br():zr=!1}}}var Br;typeof Qv=="function"?Br=function(){Qv(Jd)}:typeof MessageChannel!="undefined"?(Qd=new MessageChannel,jv=Qd.port2,Qd.port1.onmessage=Jd,Br=function(){jv.postMessage(null)}):Br=function(){$v(Jd,0)};var Qd,jv;function np(e,t){vl=$v(function(){e(Fe.unstable_now())},t)}Fe.unstable_IdlePriority=5;Fe.unstable_ImmediatePriority=1;Fe.unstable_LowPriority=4;Fe.unstable_NormalPriority=3;Fe.unstable_Profiling=null;Fe.unstable_UserBlockingPriority=2;Fe.unstable_cancelCallback=function(e){e.callback=null};Fe.unstable_forceFrameRate=function(e){0>e||125<e?console.error("forceFrameRate takes a positive int between 0 and 125, forcing frame rates higher than 125 fps is not supported"):e_=0<e?Math.floor(1e3/e):5};Fe.unstable_getCurrentPriorityLevel=function(){return Mn};Fe.unstable_next=function(e){switch(Mn){case 1:case 2:case 3:var t=3;break;default:t=Mn}var n=Mn;Mn=t;try{return e()}finally{Mn=n}};Fe.unstable_requestPaint=function(){tp=!0};Fe.unstable_runWithPriority=function(e,t){switch(e){case 1:case 2:case 3:case 4:case 5:break;default:e=3}var n=Mn;Mn=e;try{return t()}finally{Mn=n}};Fe.unstable_scheduleCallback=function(e,t,n){var i=Fe.unstable_now();switch(typeof n=="object"&&n!==null?(n=n.delay,n=typeof n=="number"&&0<n?i+n:i):n=i,e){case 1:var s=-1;break;case 2:s=250;break;case 5:s=1073741823;break;case 4:s=1e4;break;default:s=5e3}return s=n+s,e={id:qE++,callback:t,priorityLevel:e,startTime:n,expirationTime:s,sortIndex:-1},n>i?(e.sortIndex=n,jd(sa,e),Ki(Ms)===null&&e===Ki(sa)&&(gl?(t_(vl),vl=-1):gl=!0,np(ep,n-i))):(e.sortIndex=s,jd(Ms,e),ml||$d||(ml=!0,zr||(zr=!0,Br()))),e};Fe.unstable_shouldYield=i_;Fe.unstable_wrapCallback=function(e){var t=Mn;return function(){var n=Mn;Mn=t;try{return e.apply(this,arguments)}finally{Mn=n}}}});var r_=Ss((VD,a_)=>{"use strict";a_.exports=s_()});var c_=Ss(En=>{"use strict";var YE=ia();function l_(e){var t="https://react.dev/errors/"+e;if(1<arguments.length){t+="?args[]="+encodeURIComponent(arguments[1]);for(var n=2;n<arguments.length;n++)t+="&args[]="+encodeURIComponent(arguments[n])}return"Minified React error #"+e+"; visit "+t+" for the full message or use the non-minified dev environment for full errors and additional helpful warnings."}function aa(){}var In={d:{f:aa,r:function(){throw Error(l_(522))},D:aa,C:aa,L:aa,m:aa,X:aa,S:aa,M:aa},p:0,findDOMNode:null},ZE=Symbol.for("react.portal"),KE=Symbol.for("react.recoverable"),o_=Symbol.for("react.optimistic_key");function JE(e,t,n){var i=3<arguments.length&&arguments[3]!==void 0?arguments[3]:null;return{$$typeof:ZE,key:i==null?null:i===o_?o_:""+i,children:e,containerInfo:t,implementation:n}}var _l=YE.__CLIENT_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE;function cu(e,t){if(e==="font")return"";if(typeof t=="string")return t==="use-credentials"?t:""}En.__DOM_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE=In;En.browser=function(e){return{$$typeof:KE,_reason:e}};En.createPortal=function(e,t){var n=2<arguments.length&&arguments[2]!==void 0?arguments[2]:null;if(!t||t.nodeType!==1&&t.nodeType!==9&&t.nodeType!==11)throw Error(l_(299));return JE(e,t,null,n)};En.flushSync=function(e){var t=_l.T,n=In.p;try{if(_l.T=null,In.p=2,e)return e()}finally{_l.T=t,In.p=n,In.d.f()}};En.preconnect=function(e,t){typeof e=="string"&&(t?(t=t.crossOrigin,t=typeof t=="string"?t==="use-credentials"?t:"":void 0):t=null,In.d.C(e,t))};En.prefetchDNS=function(e){typeof e=="string"&&In.d.D(e)};En.preinit=function(e,t){if(typeof e=="string"&&t&&typeof t.as=="string"){var n=t.as,i=cu(n,t.crossOrigin),s=typeof t.integrity=="string"?t.integrity:void 0,a=typeof t.fetchPriority=="string"?t.fetchPriority:void 0;n==="style"?In.d.S(e,typeof t.precedence=="string"?t.precedence:void 0,{crossOrigin:i,integrity:s,fetchPriority:a}):n==="script"&&In.d.X(e,{crossOrigin:i,integrity:s,fetchPriority:a,nonce:typeof t.nonce=="string"?t.nonce:void 0})}};En.preinitModule=function(e,t){if(typeof e=="string")if(typeof t=="object"&&t!==null){if(t.as==null||t.as==="script"){var n=cu(t.as,t.crossOrigin);In.d.M(e,{crossOrigin:n,integrity:typeof t.integrity=="string"?t.integrity:void 0,nonce:typeof t.nonce=="string"?t.nonce:void 0,fetchPriority:typeof t.fetchPriority=="string"?t.fetchPriority:void 0})}}else t==null&&In.d.M(e)};En.preload=function(e,t){if(typeof e=="string"&&typeof t=="object"&&t!==null&&typeof t.as=="string"){var n=t.as,i=cu(n,t.crossOrigin);In.d.L(e,n,{crossOrigin:i,integrity:typeof t.integrity=="string"?t.integrity:void 0,nonce:typeof t.nonce=="string"?t.nonce:void 0,type:typeof t.type=="string"?t.type:void 0,fetchPriority:typeof t.fetchPriority=="string"?t.fetchPriority:void 0,referrerPolicy:typeof t.referrerPolicy=="string"?t.referrerPolicy:void 0,imageSrcSet:typeof t.imageSrcSet=="string"?t.imageSrcSet:void 0,imageSizes:typeof t.imageSizes=="string"?t.imageSizes:void 0,media:typeof t.media=="string"?t.media:void 0})}};En.preloadModule=function(e,t){if(typeof e=="string")if(t){var n=cu(t.as,t.crossOrigin);In.d.m(e,{as:typeof t.as=="string"&&t.as!=="script"?t.as:void 0,crossOrigin:n,integrity:typeof t.integrity=="string"?t.integrity:void 0,nonce:typeof t.nonce=="string"?t.nonce:void 0,fetchPriority:typeof t.fetchPriority=="string"?t.fetchPriority:void 0})}else In.d.m(e)};En.requestFormReset=function(e){In.d.r(e)};En.unstable_batchedUpdates=function(e,t){return e(t)};En.useFormState=function(e,t,n){return _l.H.useFormState(e,t,n)};En.useFormStatus=function(){return _l.H.useHostTransitionStatus()};En.version="19.3.1"});var f_=Ss((XD,h_)=>{"use strict";function u_(){if(!(typeof __REACT_DEVTOOLS_GLOBAL_HOOK__=="undefined"||typeof __REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE!="function"))try{__REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE(u_)}catch(e){console.error(e)}}u_(),h_.exports=c_()});var jS=Ss(Xh=>{"use strict";var tn=r_(),Qx=ia(),QE=f_();function tt(e){var t="https://react.dev/errors/"+e;if(1<arguments.length){t+="?args[]="+encodeURIComponent(arguments[1]);for(var n=2;n<arguments.length;n++)t+="&args[]="+encodeURIComponent(arguments[n])}return"Minified React error #"+e+"; visit "+t+" for the full message or use the non-minified dev environment for full errors and additional helpful warnings."}function jx(e){return!(!e||e.nodeType!==1&&e.nodeType!==9&&e.nodeType!==11)}function ac(e){for(var t=e,n=t;n&&!n.alternate;)t=n,(t.flags&4098)!==0&&(e=t.return),n=t.return;for(;t.return;)t=t.return;return t.tag===3?e:null}function $x(e){if(e.tag===13){var t=e.memoizedState;if(t===null&&(e=e.alternate,e!==null&&(t=e.memoizedState)),t!==null)return t.dehydrated}return null}function ty(e){if(e.tag===31){var t=e.memoizedState;if(t===null&&(e=e.alternate,e!==null&&(t=e.memoizedState)),t!==null)return t.dehydrated}return null}function d_(e){if(ac(e)!==e)throw Error(tt(188))}function jE(e){var t=e.alternate;if(!t){if(t=ac(e),t===null)throw Error(tt(188));return t!==e?null:e}for(var n=e,i=t;;){var s=n.return;if(s===null)break;var a=s.alternate;if(a===null){if(i=s.return,i!==null){n=i;continue}break}if(s.child===a.child){for(a=s.child;a;){if(a===n)return d_(s),e;if(a===i)return d_(s),t;a=a.sibling}throw Error(tt(188))}if(n.return!==i.return)n=s,i=a;else{for(var r=!1,o=s.child;o;){if(o===n){r=!0,n=s,i=a;break}if(o===i){r=!0,i=s,n=a;break}o=o.sibling}if(!r){for(o=a.child;o;){if(o===n){r=!0,n=a,i=s;break}if(o===i){r=!0,i=a,n=s;break}o=o.sibling}if(!r)throw Error(tt(189))}}if(n.alternate!==i)throw Error(tt(190))}if(n.tag!==3)throw Error(tt(188));return n.stateNode.current===n?e:t}function ey(e){var t=e.tag;if(t===5||t===26||t===27||t===6)return e;for(e=e.child;e!==null;){if(t=ey(e),t!==null)return t;e=e.sibling}return null}function jn(e,t,n,i,s,a){for(;e!==null;){if((e.tag===5||e.tag===27||e.tag===6)&&n(e,i,s,a)||(e.tag!==22||e.memoizedState===null)&&(t||e.tag!==5&&e.tag!==27)&&jn(e.child,t,n,i,s,a))return!0;e=e.sibling}return!1}function _r(e){for(e=e.return;e!==null;){if(e.tag===3||e.tag===5||e.tag===27)return e;e=e.return}return null}function p_(e){var t=!1;for(e=e.return;e!==null&&(e.tag===4&&(t=!0),!(e.tag===3||e.tag===5||e.tag===27));)e=e.return;return t}function ny(e){var t=[null,null],n=_r(e);return n===null||iy(t,e,n.child,{foundSelf:!1}),t}function iy(e,t,n,i){for(;n!==null;){if(n===t)i.foundSelf=!0;else if(n.tag===5||n.tag===27||n.tag===6){if(i.foundSelf)return e[1]=n,!0;e[0]=n}else if((n.tag!==22||n.memoizedState===null)&&iy(e,t,n.child,i))return!0;n=n.sibling}return!1}function $e(e){switch(e.tag){case 5:case 27:case 6:return e.stateNode;case 3:return e.stateNode.containerInfo;default:throw Error(tt(559))}}var qr=null,Op=null;function $E(e,t,n){return e===n?!0:e===t?(qr=e,!0):!1}function tT(e,t,n){return e===n?(Op=e,!1):e===t?(Op!==null&&(qr=e),!0):!1}function m_(e){if(e===null)return null;do e=e===null?null:e.return;while(e&&e.tag!==5&&e.tag!==27&&e.tag!==3);return e||null}function Ip(e,t,n){for(var i=0,s=e;s;s=n(s))i++;s=0;for(var a=t;a;a=n(a))s++;for(;0<i-s;)e=n(e),i--;for(;0<s-i;)t=n(t),s--;for(;i--;){if(e===t||t!==null&&e===t.alternate)return e;e=n(e),t=n(t)}return null}var Ae=Object.assign,eT=Symbol.for("react.element"),uu=Symbol.for("react.transitional.element"),Tl=Symbol.for("react.portal"),Yr=Symbol.for("react.fragment"),sy=Symbol.for("react.strict_mode"),Pp=Symbol.for("react.profiler"),ay=Symbol.for("react.consumer"),es=Symbol.for("react.context"),Wm=Symbol.for("react.forward_ref"),Fp=Symbol.for("react.suspense"),Bp=Symbol.for("react.suspense_list"),qm=Symbol.for("react.memo"),ca=Symbol.for("react.lazy"),zp=Symbol.for("react.activity"),nT=Symbol.for("react.legacy_hidden"),iT=Symbol.for("react.memo_cache_sentinel"),Hp=Symbol.for("react.view_transition"),sT=Symbol.for("react.recoverable"),g_=Symbol.iterator;function xl(e){return e===null||typeof e!="object"?null:(e=g_&&e[g_]||e["@@iterator"],typeof e=="function"?e:null)}var aT=Symbol.for("react.client.reference");function Gp(e){if(e==null)return null;if(typeof e=="function")return e.$$typeof===aT?null:e.displayName||e.name||null;if(typeof e=="string")return e;switch(e){case Yr:return"Fragment";case Pp:return"Profiler";case sy:return"StrictMode";case Fp:return"Suspense";case Bp:return"SuspenseList";case zp:return"Activity";case Hp:return"ViewTransition"}if(typeof e=="object")switch(e.$$typeof){case Tl:return"Portal";case es:return e.displayName||"Context";case ay:return(e._context.displayName||"Context")+".Consumer";case Wm:var t=e.render;return e=e.displayName,e||(e=t.displayName||t.name||"",e=e!==""?"ForwardRef("+e+")":"ForwardRef"),e;case qm:return t=e.displayName||null,t!==null?t:Gp(e.type)||"Memo";case ca:t=e._payload,e=e._init;try{return Gp(e(t))}catch{}}return null}var wl=Array.isArray,Ht=Qx.__CLIENT_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE,de=QE.__DOM_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE,ar={pending:!1,data:null,method:null,action:null},Vp=[],Zr=-1;function ls(e){return{current:e}}function vn(e){0>Zr||(e.current=Vp[Zr],Vp[Zr]=null,Zr--)}function Le(e,t){Zr++,Vp[Zr]=e.current,e.current=t}var as=ls(null),kl=ls(null),_a=ls(null),Ju=ls(null);function Qu(e,t){switch(Le(_a,t),Le(kl,e),Le(as,null),t.nodeType){case 9:case 11:e=(e=t.documentElement)&&(e=e.namespaceURI)?Nx(e):0;break;default:if(e=t.tagName,t=t.namespaceURI)t=Nx(t),e=AS(t,e);else switch(e){case"svg":e=1;break;case"math":e=2;break;default:e=0}}vn(as),Le(as,e)}function mo(){vn(as),vn(kl),vn(_a)}function kp(e){var t=e.memoizedState;t!==null&&(To._currentValue=t.memoizedState,Le(Ju,e)),t=as.current;var n=AS(t,e.type);t!==n&&(Le(kl,e),Le(as,n))}function ju(e){kl.current===e&&(vn(as),vn(kl)),Ju.current===e&&(vn(Ju),To._currentValue=ar)}var ip,v_;function oa(e){if(ip===void 0)try{throw Error()}catch(n){var t=n.stack.trim().match(/\n( *(at )?)/);ip=t&&t[1]||"",v_=-1<n.stack.indexOf(`
    at`)?" (<anonymous>)":-1<n.stack.indexOf("@")?"@unknown:0:0":""}return`
`+ip+e+v_}var sp=!1;function ap(e,t){if(!e||sp)return"";sp=!0;var n=Error.prepareStackTrace;Error.prepareStackTrace=void 0;try{var i={DetermineComponentFrameRoot:function(){try{if(t){var p=function(){throw Error()};if(Object.defineProperty(p.prototype,"props",{set:function(){throw Error()}}),typeof Reflect=="object"&&Reflect.construct){try{Reflect.construct(p,[])}catch(_){var h=_}Reflect.construct(e,[],p)}else{try{p.call()}catch(_){h=_}p=!1;try{var d=Object.getOwnPropertyDescriptor(e.prototype,"props");Object.defineProperty(e.prototype,"props",{configurable:!0,set:function(){throw Error()}}),p=!0,new e}finally{p&&(d!==void 0?Object.defineProperty(e.prototype,"props",d):delete e.prototype.props)}}}else{try{throw Error()}catch(_){h=_}(p=e())&&typeof p.catch=="function"&&p.catch(function(){})}}catch(_){if(_&&h&&typeof _.stack=="string")return[_.stack,h.stack]}return[null,null]}};i.DetermineComponentFrameRoot.displayName="DetermineComponentFrameRoot";var s=Object.getOwnPropertyDescriptor(i.DetermineComponentFrameRoot,"name");s&&s.configurable&&Object.defineProperty(i.DetermineComponentFrameRoot,"name",{value:"DetermineComponentFrameRoot"});var a=i.DetermineComponentFrameRoot(),r=a[0],o=a[1];if(r&&o){var l=r.split(`
`),c=o.split(`
`);for(s=i=0;i<l.length&&!l[i].includes("DetermineComponentFrameRoot");)i++;for(;s<c.length&&!c[s].includes("DetermineComponentFrameRoot");)s++;if(i===l.length||s===c.length)for(i=l.length-1,s=c.length-1;1<=i&&0<=s&&l[i]!==c[s];)s--;for(;1<=i&&0<=s;i--,s--)if(l[i]!==c[s]){if(i!==1||s!==1)do if(i--,s--,0>s||l[i]!==c[s]){var f=`
`+l[i].replace(" at new "," at ");return e.displayName&&f.includes("<anonymous>")&&(f=f.replace("<anonymous>",e.displayName)),f}while(1<=i&&0<=s);break}}}finally{sp=!1,Error.prepareStackTrace=n}return(n=e?e.displayName||e.name:"")?oa(n):""}function rT(e,t){switch(e.tag){case 26:case 27:case 5:return oa(e.type);case 16:return oa("Lazy");case 13:return e.child!==t&&t!==null?oa("Suspense Fallback"):oa("Suspense");case 19:return oa("SuspenseList");case 0:case 15:return ap(e.type,!1);case 11:return ap(e.type.render,!1);case 1:return ap(e.type,!0);case 31:return oa("Activity");case 30:return oa("ViewTransition");default:return""}}function __(e){try{var t="",n=null;do t+=rT(e,n),n=e,e=e.return;while(e);return t}catch(i){return`
Error generating stack: `+i.message+`
`+i.stack}}var Xp=Object.prototype.hasOwnProperty,Ym=tn.unstable_scheduleCallback,rp=tn.unstable_cancelCallback,oT=tn.unstable_shouldYield,lT=tn.unstable_requestPaint,oi=tn.unstable_now,cT=tn.unstable_getCurrentPriorityLevel,ry=tn.unstable_ImmediatePriority,oy=tn.unstable_UserBlockingPriority,$u=tn.unstable_NormalPriority,uT=tn.unstable_LowPriority,ly=tn.unstable_IdlePriority,hT=tn.log,fT=tn.unstable_setDisableYieldValue,rc=null,li=null;function fa(e){if(typeof hT=="function"&&fT(e),li&&typeof li.setStrictMode=="function")try{li.setStrictMode(rc,e)}catch{}}var ci=Math.clz32?Math.clz32:mT,dT=Math.log,pT=Math.LN2;function mT(e){return e>>>=0,e===0?32:31-(dT(e)/pT|0)|0}var hu=256,fu=262144,du=4194304;function tr(e){var t=e&42;if(t!==0)return t;switch(e&-e){case 1:return 1;case 2:return 2;case 4:return 4;case 8:return 8;case 16:return 16;case 32:return 32;case 64:return 64;case 128:return 128;case 256:case 512:case 1024:case 2048:case 4096:case 8192:case 16384:case 32768:case 65536:case 131072:return e&-e;case 262144:case 524288:case 1048576:case 2097152:return e&3932160;case 4194304:case 8388608:case 16777216:case 33554432:return e&62914560;case 67108864:return 67108864;case 134217728:return 134217728;case 268435456:return 268435456;case 536870912:return 536870912;case 1073741824:return 0;default:return e}}function Th(e,t,n){var i=e.pendingLanes;if(i===0)return 0;var s=0,a=e.suspendedLanes,r=e.pingedLanes;e=e.warmLanes;var o=i&134217727;return o!==0?(i=o&~a,i!==0?s=tr(i):(r&=o,r!==0?s=tr(r):n||(n=o&~e,n!==0&&(s=tr(n))))):(o=i&~a,o!==0?s=tr(o):r!==0?s=tr(r):n||(n=i&~e,n!==0&&(s=tr(n)))),s===0?0:t!==0&&t!==s&&(t&a)===0&&(a=s&-s,n=t&-t,a>=n||a===32&&(n&4194048)!==0)?t:s}function oc(e,t){return(e.pendingLanes&~(e.suspendedLanes&~e.pingedLanes)&t)===0}function cy(e,t){(t&8)!==0&&(t|=t&32);var n=e.entangledLanes;if(n!==0)for(e=e.entanglements,n&=t;0<n;){var i=31-ci(n),s=1<<i;t|=e[i],n&=~s}return t}function gT(e,t){switch(e){case 1:case 2:case 4:case 8:case 64:return t+250;case 16:case 32:case 128:case 256:case 512:case 1024:case 2048:case 4096:case 8192:case 16384:case 32768:case 65536:case 131072:case 262144:case 524288:case 1048576:case 2097152:return t+5e3;case 4194304:case 8388608:case 16777216:case 33554432:return-1;case 67108864:case 134217728:case 268435456:case 536870912:case 1073741824:return-1;default:return-1}}function uy(){var e=du;return du<<=1,(du&62914560)===0&&(du=4194304),e}function op(e){for(var t=[],n=0;31>n;n++)t.push(e);return t}function lc(e,t){e.pendingLanes|=t,t!==268435456&&(e.suspendedLanes=0,e.pingedLanes=0,e.warmLanes=0)}function vT(e,t,n,i,s,a){var r=e.pendingLanes;e.pendingLanes=n,e.suspendedLanes=0,e.pingedLanes=0,e.warmLanes=0,e.expiredLanes&=n,e.entangledLanes&=n,e.errorRecoveryDisabledLanes&=n,e.shellSuspendCounter=0;var o=e.entanglements,l=e.expirationTimes,c=e.hiddenUpdates;for(n=r&~n;0<n;){var f=31-ci(n),p=1<<f;o[f]=0,l[f]=-1;var h=c[f];if(h!==null)for(c[f]=null,f=0;f<h.length;f++){var d=h[f];d!==null&&(d.lane&=-536870913)}n&=~p}i!==0&&hy(e,i,0),a!==0&&s===0&&e.tag!==0&&(e.suspendedLanes|=a&~(r&~t))}function hy(e,t,n){e.pendingLanes|=t,e.suspendedLanes&=~t;var i=31-ci(t);e.entangledLanes|=t,e.entanglements[i]=e.entanglements[i]|1073741824|n&261930}function fy(e,t){var n=e.entangledLanes|=t;for(e=e.entanglements;n;){var i=31-ci(n),s=1<<i;s&t|e[i]&t&&(e[i]|=t),n&=~s}}function dy(e,t){var n=t&-t;return n=(n&42)!==0?1:Zm(n),(n&(e.suspendedLanes|t))!==0?0:n}function Zm(e){switch(e){case 2:e=1;break;case 8:e=4;break;case 32:e=16;break;case 256:case 512:case 1024:case 2048:case 4096:case 8192:case 16384:case 32768:case 65536:case 131072:case 262144:case 524288:case 1048576:case 2097152:case 4194304:case 8388608:case 16777216:case 33554432:e=128;break;case 268435456:e=134217728;break;default:e=0}return e}function Km(e){return e&=-e,2<e?8<e?(e&134217727)!==0?32:268435456:8:2}function py(){var e=de.p;return e!==0?e:(e=window.event,e===void 0?32:KS(e.type))}function x_(e,t){var n=de.p;try{return de.p=e,t()}finally{de.p=n}}var Ps=Math.random().toString(36).slice(2),mn="__reactFiber$"+Ps,$n="__reactProps$"+Ps,Co="__reactContainer$"+Ps,y_="__reactEvents$"+Ps,_T="__reactListeners$"+Ps,xT="__reactHandles$"+Ps,b_="__reactResources$"+Ps,cc="__reactMarker$"+Ps,th="__reactLoad$"+Ps;function wh(e){delete e[mn],delete e[$n],delete e[_T],delete e[xT]}function ir(e){var t;if(t=e[mn])return t;for(var n=e.parentNode;n;){if(t=n[Co]||n[mn]){if(n=t.alternate,t.child!==null||n!==null&&n.child!==null)for(e=Bx(e);e!==null;){if(n=e[mn])return n;e=Bx(e)}return t}e=n,n=e.parentNode}return null}function Ro(e){if(e=e[mn]||e[Co]){var t=e.tag;if(t===5||t===6||t===13||t===31||t===26||t===27||t===3)return e}return null}function Al(e){var t=e.tag;if(t===5||t===26||t===27||t===6)return e.stateNode;throw Error(tt(33))}function so(e){var t=e[b_];return t||(t=e[b_]={hoistableStyles:new Map,hoistableScripts:new Map}),t}function ln(e){e[cc]=!0}function my(e){e[th]=void 0}var gy=new Set,vy={};function xr(e,t){go(e,t),go(e+"Capture",t)}function go(e,t){for(vy[e]=t,e=0;e<t.length;e++)gy.add(t[e])}var yT=RegExp("^[:A-Z_a-z\\u00C0-\\u00D6\\u00D8-\\u00F6\\u00F8-\\u02FF\\u0370-\\u037D\\u037F-\\u1FFF\\u200C-\\u200D\\u2070-\\u218F\\u2C00-\\u2FEF\\u3001-\\uD7FF\\uF900-\\uFDCF\\uFDF0-\\uFFFD][:A-Z_a-z\\u00C0-\\u00D6\\u00D8-\\u00F6\\u00F8-\\u02FF\\u0370-\\u037D\\u037F-\\u1FFF\\u200C-\\u200D\\u2070-\\u218F\\u2C00-\\u2FEF\\u3001-\\uD7FF\\uF900-\\uFDCF\\uFDF0-\\uFFFD\\-.0-9\\u00B7\\u0300-\\u036F\\u203F-\\u2040]*$"),S_={},M_={};function bT(e){return Xp.call(M_,e)?!0:Xp.call(S_,e)?!1:yT.test(e)?M_[e]=!0:(S_[e]=!0,!1)}var ue=!1;function E_(){var e=ue;return ue=!1,e}function Du(e,t,n){if(bT(t))if(n===null)e.removeAttribute(t);else{switch(typeof n){case"undefined":case"function":case"symbol":e.removeAttribute(t);return;case"boolean":var i=t.toLowerCase().slice(0,5);if(i!=="data-"&&i!=="aria-"){e.removeAttribute(t);return}}e.setAttribute(t,n)}}function pu(e,t,n){if(n===null)e.removeAttribute(t);else{switch(typeof n){case"undefined":case"function":case"symbol":case"boolean":e.removeAttribute(t);return}e.setAttribute(t,n)}}function Es(e,t,n,i){if(i===null)e.removeAttribute(n);else{switch(typeof i){case"undefined":case"function":case"symbol":case"boolean":e.removeAttribute(n);return}e.setAttributeNS(t,n,i)}}function ii(e){switch(typeof e){case"bigint":case"boolean":case"number":case"string":case"undefined":return e;case"object":return e;default:return""}}function _y(e){var t=e.type;return(e=e.nodeName)&&e.toLowerCase()==="input"&&(t==="checkbox"||t==="radio")}function ST(e,t,n){var i=Object.getOwnPropertyDescriptor(e.constructor.prototype,t);if(!e.hasOwnProperty(t)&&typeof i!="undefined"&&typeof i.get=="function"&&typeof i.set=="function"){var s=i.get,a=i.set;return Object.defineProperty(e,t,{configurable:!0,get:function(){return s.call(this)},set:function(r){n=""+r,a.call(this,r)}}),Object.defineProperty(e,t,{enumerable:i.enumerable}),{getValue:function(){return n},setValue:function(r){n=""+r},stopTracking:function(){e._valueTracker=null,delete e[t]}}}}function Wp(e){if(!e._valueTracker){var t=_y(e)?"checked":"value";e._valueTracker=ST(e,t,""+e[t])}}function xy(e){if(!e)return!1;var t=e._valueTracker;if(!t)return!0;var n=t.getValue(),i="";return e&&(i=_y(e)?e.checked?"true":"false":e.value),e=i,e!==n?(t.setValue(e),!0):!1}var MT=/[\n"\\]/g;function Ti(e){return e.replace(MT,function(t){return"\\"+t.charCodeAt(0).toString(16)+" "})}function qp(e,t,n,i,s,a,r,o){e.name="",r!=null&&typeof r!="function"&&typeof r!="symbol"&&typeof r!="boolean"?e.type=r:e.removeAttribute("type"),t!=null?r==="number"?(t===0&&e.value===""||e.value!=t)&&(e.value=""+ii(t)):e.value!==""+ii(t)&&(e.value=""+ii(t)):r!=="submit"&&r!=="reset"||e.removeAttribute("value"),t!=null?r==="number"&&e.value==t?lp(e,ii(e.value)):lp(e,ii(t)):n!=null?lp(e,ii(n)):i!=null&&e.removeAttribute("value"),s==null&&a!=null&&(e.defaultChecked=!!a),s!=null&&(e.checked=s&&typeof s!="function"&&typeof s!="symbol"),o!=null&&typeof o!="function"&&typeof o!="symbol"&&typeof o!="boolean"?e.name=""+ii(o):e.removeAttribute("name")}function yy(e,t,n,i,s,a,r,o){if(a!=null&&typeof a!="function"&&typeof a!="symbol"&&typeof a!="boolean"&&(e.type=a),t!=null||n!=null){if(!(a!=="submit"&&a!=="reset"||t!=null)){Wp(e);return}n=n!=null?""+ii(n):"",t=t!=null?""+ii(t):n,o||t===e.value||(e.value=t),e.defaultValue=t}i=i!=null?i:s,i=typeof i!="function"&&typeof i!="symbol"&&!!i,e.checked=o?e.checked:!!i,e.defaultChecked=!!i,r!=null&&typeof r!="function"&&typeof r!="symbol"&&typeof r!="boolean"&&(e.name=r),Wp(e)}function lp(e,t){e.defaultValue!==""+t&&(e.defaultValue=""+t)}function ao(e,t,n,i){if(e=e.options,t){t={};for(var s=0;s<n.length;s++)t["$"+n[s]]=!0;for(n=0;n<e.length;n++)s=t.hasOwnProperty("$"+e[n].value),e[n].selected!==s&&(e[n].selected=s),s&&i&&(e[n].defaultSelected=!0)}else{for(n=""+ii(n),t=null,s=0;s<e.length;s++){if(e[s].value===n){e[s].selected=!0,i&&(e[s].defaultSelected=!0);return}t!==null||e[s].disabled||(t=e[s])}t!==null&&(t.selected=!0)}}function by(e,t,n){if(t!=null&&(t=""+ii(t),t!==e.value&&(e.value=t),n==null)){e.defaultValue!==t&&(e.defaultValue=t);return}e.defaultValue=n!=null?""+ii(n):""}function Sy(e,t,n,i){if(t==null){if(i!=null){if(n!=null)throw Error(tt(92));if(wl(i)){if(1<i.length)throw Error(tt(93));i=i[0]}n=i}n==null&&(n=""),t=n}n=ii(t),e.defaultValue=n,i=e.textContent,i===n&&i!==""&&i!==null&&(e.value=i),Wp(e)}function vo(e,t){if(t){var n=e.firstChild;if(n&&n===e.lastChild&&n.nodeType===3){n.nodeValue=t;return}}e.textContent=t}var ET=new Set("animationIterationCount aspectRatio borderImageOutset borderImageSlice borderImageWidth boxFlex boxFlexGroup boxOrdinalGroup columnCount columns flex flexGrow flexPositive flexShrink flexNegative flexOrder gridArea gridRow gridRowEnd gridRowSpan gridRowStart gridColumn gridColumnEnd gridColumnSpan gridColumnStart fontWeight lineClamp lineHeight opacity order orphans scale tabSize widows zIndex zoom fillOpacity floodOpacity stopOpacity strokeDasharray strokeDashoffset strokeMiterlimit strokeOpacity strokeWidth MozAnimationIterationCount MozBoxFlex MozBoxFlexGroup MozLineClamp msAnimationIterationCount msFlex msZoom msFlexGrow msFlexNegative msFlexOrder msFlexPositive msFlexShrink msGridColumn msGridColumnSpan msGridRow msGridRowSpan WebkitAnimationIterationCount WebkitBoxFlex WebKitBoxFlexGroup WebkitBoxOrdinalGroup WebkitColumnCount WebkitColumns WebkitFlex WebkitFlexGrow WebkitFlexPositive WebkitFlexShrink WebkitLineClamp".split(" "));function T_(e,t,n){var i=t.indexOf("--")===0;n==null||typeof n=="boolean"||n===""?i?e.setProperty(t,""):t==="float"?e.cssFloat="":e[t]="":i?e.setProperty(t,n):typeof n!="number"||n===0||ET.has(t)?t==="float"?e.cssFloat=n:e[t]=(""+n).trim():e[t]=n+"px"}function My(e,t,n){if(t!=null&&typeof t!="object")throw Error(tt(62));if(e=e.style,n!=null){for(var i in n)!n.hasOwnProperty(i)||t!=null&&t.hasOwnProperty(i)||(i.indexOf("--")===0?e.setProperty(i,""):i==="float"?e.cssFloat="":e[i]="",ue=!0);for(var s in t)i=t[s],t.hasOwnProperty(s)&&n[s]!==i&&(T_(e,s,i),ue=!0)}else for(var a in t)t.hasOwnProperty(a)&&T_(e,a,t[a])}function Jm(e){if(e.indexOf("-")===-1)return!1;switch(e){case"annotation-xml":case"color-profile":case"font-face":case"font-face-src":case"font-face-uri":case"font-face-format":case"font-face-name":case"missing-glyph":return!1;default:return!0}}var TT=new Map([["acceptCharset","accept-charset"],["htmlFor","for"],["httpEquiv","http-equiv"],["crossOrigin","crossorigin"],["accentHeight","accent-height"],["alignmentBaseline","alignment-baseline"],["arabicForm","arabic-form"],["baselineShift","baseline-shift"],["capHeight","cap-height"],["clipPath","clip-path"],["clipRule","clip-rule"],["colorInterpolation","color-interpolation"],["colorInterpolationFilters","color-interpolation-filters"],["colorProfile","color-profile"],["colorRendering","color-rendering"],["dominantBaseline","dominant-baseline"],["enableBackground","enable-background"],["fillOpacity","fill-opacity"],["fillRule","fill-rule"],["floodColor","flood-color"],["floodOpacity","flood-opacity"],["fontFamily","font-family"],["fontSize","font-size"],["fontSizeAdjust","font-size-adjust"],["fontStretch","font-stretch"],["fontStyle","font-style"],["fontVariant","font-variant"],["fontWeight","font-weight"],["glyphName","glyph-name"],["glyphOrientationHorizontal","glyph-orientation-horizontal"],["glyphOrientationVertical","glyph-orientation-vertical"],["horizAdvX","horiz-adv-x"],["horizOriginX","horiz-origin-x"],["imageRendering","image-rendering"],["letterSpacing","letter-spacing"],["lightingColor","lighting-color"],["markerEnd","marker-end"],["markerMid","marker-mid"],["markerStart","marker-start"],["maskType","mask-type"],["overlinePosition","overline-position"],["overlineThickness","overline-thickness"],["paintOrder","paint-order"],["panose-1","panose-1"],["pointerEvents","pointer-events"],["renderingIntent","rendering-intent"],["shapeRendering","shape-rendering"],["stopColor","stop-color"],["stopOpacity","stop-opacity"],["strikethroughPosition","strikethrough-position"],["strikethroughThickness","strikethrough-thickness"],["strokeDasharray","stroke-dasharray"],["strokeDashoffset","stroke-dashoffset"],["strokeLinecap","stroke-linecap"],["strokeLinejoin","stroke-linejoin"],["strokeMiterlimit","stroke-miterlimit"],["strokeOpacity","stroke-opacity"],["strokeWidth","stroke-width"],["textAnchor","text-anchor"],["textDecoration","text-decoration"],["textRendering","text-rendering"],["transformOrigin","transform-origin"],["underlinePosition","underline-position"],["underlineThickness","underline-thickness"],["unicodeBidi","unicode-bidi"],["unicodeRange","unicode-range"],["unitsPerEm","units-per-em"],["vAlphabetic","v-alphabetic"],["vHanging","v-hanging"],["vIdeographic","v-ideographic"],["vMathematical","v-mathematical"],["vectorEffect","vector-effect"],["vertAdvY","vert-adv-y"],["vertOriginX","vert-origin-x"],["vertOriginY","vert-origin-y"],["wordSpacing","word-spacing"],["writingMode","writing-mode"],["xmlnsXlink","xmlns:xlink"],["xHeight","x-height"]]),wT=/^[\u0000-\u001F ]*j[\r\n\t]*a[\r\n\t]*v[\r\n\t]*a[\r\n\t]*s[\r\n\t]*c[\r\n\t]*r[\r\n\t]*i[\r\n\t]*p[\r\n\t]*t[\r\n\t]*:/i;function Lu(e){return wT.test(""+e)?"javascript:throw new Error('React has blocked a javascript: URL as a security precaution.')":e}function ns(){}var Yp=null;function Qm(e){return e=e.target||e.srcElement||window,e.correspondingUseElement&&(e=e.correspondingUseElement),e.nodeType===3?e.parentNode:e}var Kr=null,ro=null;function w_(e){var t=Ro(e);if(t&&(e=t.stateNode)){var n=e[$n]||null;t:switch(e=t.stateNode,t.type){case"input":if(qp(e,n.value,n.defaultValue,n.defaultValue,n.checked,n.defaultChecked,n.type,n.name),t=n.name,n.type==="radio"&&t!=null){for(n=e;n.parentNode;)n=n.parentNode;for(n=n.querySelectorAll('input[name="'+Ti(""+t)+'"][type="radio"]'),t=0;t<n.length;t++){var i=n[t];if(i!==e&&i.form===e.form){var s=i[$n]||null;if(!s)throw Error(tt(90));qp(i,s.value,s.defaultValue,s.defaultValue,s.checked,s.defaultChecked,s.type,s.name)}}for(t=0;t<n.length;t++)i=n[t],i.form===e.form&&xy(i)}break t;case"textarea":by(e,n.value,n.defaultValue);break t;case"select":t=n.value,t!=null&&ao(e,!!n.multiple,t,!1)}}}var cp=!1;function Ey(e,t,n){if(cp)return e(t,n);cp=!0;try{var i=e(t);return i}finally{if(cp=!1,(Kr!==null||ro!==null)&&(Hh(),Kr&&(t=Kr,e=ro,ro=Kr=null,w_(t),e)))for(t=0;t<e.length;t++)w_(e[t])}}function Xl(e,t){var n=e.stateNode;if(n===null)return null;var i=n[$n]||null;if(i===null)return null;n=i[t];t:switch(t){case"onClick":case"onClickCapture":case"onDoubleClick":case"onDoubleClickCapture":case"onMouseDown":case"onMouseDownCapture":case"onMouseMove":case"onMouseMoveCapture":case"onMouseUp":case"onMouseUpCapture":case"onMouseEnter":(i=!i.disabled)||(e=e.type,i=!(e==="button"||e==="input"||e==="select"||e==="textarea")),e=!i;break t;default:e=!1}if(e)return null;if(n&&typeof n!="function")throw Error(tt(231,t,typeof n));return n}var Ns=!(typeof window=="undefined"||typeof window.document=="undefined"||typeof window.document.createElement=="undefined"),Zp=!1;if(Ns)try{Hr={},Object.defineProperty(Hr,"passive",{get:function(){Zp=!0}}),window.addEventListener("test",Hr,Hr),window.removeEventListener("test",Hr,Hr)}catch{Zp=!1}var Hr,da=null,jm=null,Uu=null;function Ty(){if(Uu)return Uu;var e,t=jm,n=t.length,i,s="value"in da?da.value:da.textContent,a=s.length;for(e=0;e<n&&t[e]===s[e];e++);var r=n-e;for(i=1;i<=r&&t[n-i]===s[a-i];i++);return Uu=s.slice(e,1<i?1-i:void 0)}function Ou(e){var t=e.keyCode;return"charCode"in e?(e=e.charCode,e===0&&t===13&&(e=13)):e=t,e===10&&(e=13),32<=e||e===13?e:0}function mu(){return!0}function A_(){return!1}function zn(e){function t(n,i,s,a,r){this._reactName=n,this._targetInst=s,this.type=i,this.nativeEvent=a,this.target=r,this.currentTarget=null;for(var o in e)e.hasOwnProperty(o)&&(n=e[o],this[o]=n?n(a):a[o]);return this.isDefaultPrevented=(a.defaultPrevented!=null?a.defaultPrevented:a.returnValue===!1)?mu:A_,this.isPropagationStopped=A_,this}return Ae(t.prototype,{preventDefault:function(){this.defaultPrevented=!0;var n=this.nativeEvent;n&&(n.preventDefault?n.preventDefault():typeof n.returnValue!="unknown"&&(n.returnValue=!1),this.isDefaultPrevented=mu)},stopPropagation:function(){var n=this.nativeEvent;n&&(n.stopPropagation?n.stopPropagation():typeof n.cancelBubble!="unknown"&&(n.cancelBubble=!0),this.isPropagationStopped=mu)},persist:function(){},isPersistent:mu}),t}var Ua={eventPhase:0,bubbles:0,cancelable:0,timeStamp:function(e){return e.timeStamp||Date.now()},defaultPrevented:0,isTrusted:0},Ah=zn(Ua),uc=Ae({},Ua,{view:0,detail:0}),AT=zn(uc),up,hp,yl,Ch=Ae({},uc,{screenX:0,screenY:0,clientX:0,clientY:0,pageX:0,pageY:0,ctrlKey:0,shiftKey:0,altKey:0,metaKey:0,getModifierState:$m,button:0,buttons:0,relatedTarget:function(e){return e.relatedTarget===void 0?e.fromElement===e.srcElement?e.toElement:e.fromElement:e.relatedTarget},movementX:function(e){return"movementX"in e?e.movementX:(e!==yl&&(yl&&e.type==="mousemove"?(up=e.screenX-yl.screenX,hp=e.screenY-yl.screenY):hp=up=0,yl=e),up)},movementY:function(e){return"movementY"in e?e.movementY:hp}}),C_=zn(Ch),CT=Ae({},Ch,{dataTransfer:0}),RT=zn(CT),NT=Ae({},uc,{relatedTarget:0}),fp=zn(NT),DT=Ae({},Ua,{animationName:0,elapsedTime:0,pseudoElement:0}),LT=zn(DT),UT=Ae({},Ua,{clipboardData:function(e){return"clipboardData"in e?e.clipboardData:window.clipboardData}}),OT=zn(UT),IT=Ae({},Ua,{data:0}),R_=zn(IT),PT={Esc:"Escape",Spacebar:" ",Left:"ArrowLeft",Up:"ArrowUp",Right:"ArrowRight",Down:"ArrowDown",Del:"Delete",Win:"OS",Menu:"ContextMenu",Apps:"ContextMenu",Scroll:"ScrollLock",MozPrintableKey:"Unidentified"},FT={8:"Backspace",9:"Tab",12:"Clear",13:"Enter",16:"Shift",17:"Control",18:"Alt",19:"Pause",20:"CapsLock",27:"Escape",32:" ",33:"PageUp",34:"PageDown",35:"End",36:"Home",37:"ArrowLeft",38:"ArrowUp",39:"ArrowRight",40:"ArrowDown",45:"Insert",46:"Delete",112:"F1",113:"F2",114:"F3",115:"F4",116:"F5",117:"F6",118:"F7",119:"F8",120:"F9",121:"F10",122:"F11",123:"F12",144:"NumLock",145:"ScrollLock",224:"Meta"},BT={Alt:"altKey",Control:"ctrlKey",Meta:"metaKey",Shift:"shiftKey"};function zT(e){var t=this.nativeEvent;return t.getModifierState?t.getModifierState(e):(e=BT[e])?!!t[e]:!1}function $m(){return zT}var HT=Ae({},uc,{key:function(e){if(e.key){var t=PT[e.key]||e.key;if(t!=="Unidentified")return t}return e.type==="keypress"?(e=Ou(e),e===13?"Enter":String.fromCharCode(e)):e.type==="keydown"||e.type==="keyup"?FT[e.keyCode]||"Unidentified":""},code:0,location:0,ctrlKey:0,shiftKey:0,altKey:0,metaKey:0,repeat:0,locale:0,getModifierState:$m,charCode:function(e){return e.type==="keypress"?Ou(e):0},keyCode:function(e){return e.type==="keydown"||e.type==="keyup"?e.keyCode:0},which:function(e){return e.type==="keypress"?Ou(e):e.type==="keydown"||e.type==="keyup"?e.keyCode:0}}),GT=zn(HT),VT=Ae({},Ch,{pointerId:0,width:0,height:0,pressure:0,tangentialPressure:0,tiltX:0,tiltY:0,twist:0,pointerType:0,isPrimary:0}),N_=zn(VT),kT=Ae({},Ua,{submitter:0}),XT=zn(kT),WT=Ae({},uc,{touches:0,targetTouches:0,changedTouches:0,altKey:0,metaKey:0,ctrlKey:0,shiftKey:0,getModifierState:$m}),qT=zn(WT),YT=Ae({},Ua,{propertyName:0,elapsedTime:0,pseudoElement:0}),ZT=zn(YT),KT=Ae({},Ch,{deltaX:function(e){return"deltaX"in e?e.deltaX:"wheelDeltaX"in e?-e.wheelDeltaX:0},deltaY:function(e){return"deltaY"in e?e.deltaY:"wheelDeltaY"in e?-e.wheelDeltaY:"wheelDelta"in e?-e.wheelDelta:0},deltaZ:0,deltaMode:0}),JT=zn(KT),QT=Ae({},Ua,{newState:0,oldState:0,source:0}),jT=zn(QT),$T=[9,13,27,32],tg=Ns&&"CompositionEvent"in window,Nl=null;Ns&&"documentMode"in document&&(Nl=document.documentMode);var tw=Ns&&"TextEvent"in window&&!Nl,wy=Ns&&(!tg||Nl&&8<Nl&&11>=Nl),D_=" ",L_=!1;function Ay(e,t){switch(e){case"keyup":return $T.indexOf(t.keyCode)!==-1;case"keydown":return t.keyCode!==229;case"keypress":case"mousedown":case"focusout":return!0;default:return!1}}function Cy(e){return e=e.detail,typeof e=="object"&&"data"in e?e.data:null}var Jr=!1;function ew(e,t){switch(e){case"compositionend":return Cy(t);case"keypress":return t.which!==32?null:(L_=!0,D_);case"textInput":return e=t.data,e===D_&&L_?null:e;default:return null}}function nw(e,t){if(Jr)return e==="compositionend"||!tg&&Ay(e,t)?(e=Ty(),Uu=jm=da=null,Jr=!1,e):null;switch(e){case"paste":return null;case"keypress":if(!(t.ctrlKey||t.altKey||t.metaKey)||t.ctrlKey&&t.altKey){if(t.char&&1<t.char.length)return t.char;if(t.which)return String.fromCharCode(t.which)}return null;case"compositionend":return wy&&t.locale!=="ko"?null:t.data;default:return null}}var iw={color:!0,date:!0,datetime:!0,"datetime-local":!0,email:!0,month:!0,number:!0,password:!0,range:!0,search:!0,tel:!0,text:!0,time:!0,url:!0,week:!0};function U_(e){var t=e&&e.nodeName&&e.nodeName.toLowerCase();return t==="input"?!!iw[e.type]:t==="textarea"}function Ry(e,t,n,i){Kr?ro?ro.push(i):ro=[i]:Kr=i,t=Sh(t,"onChange"),0<t.length&&(n=new Ah("onChange","change",null,n,i),e.push({event:n,listeners:t}))}var Dl=null,Wl=null;function sw(e){ES(e,0)}function Rh(e){var t=Al(e);if(xy(t))return e}function O_(e,t){if(e==="change")return t}var Ny=!1;Ns&&(Ns?(vu="oninput"in document,vu||(dp=document.createElement("div"),dp.setAttribute("oninput","return;"),vu=typeof dp.oninput=="function"),gu=vu):gu=!1,Ny=gu&&(!document.documentMode||9<document.documentMode));var gu,vu,dp;function I_(){Dl&&(Dl.detachEvent("onpropertychange",Dy),Wl=Dl=null)}function Dy(e){if(e.propertyName==="value"&&Rh(Wl)){var t=[];Ry(t,Wl,e,Qm(e)),Ey(sw,t)}}function aw(e,t,n){e==="focusin"?(I_(),Dl=t,Wl=n,Dl.attachEvent("onpropertychange",Dy)):e==="focusout"&&I_()}function rw(e){if(e==="selectionchange"||e==="keyup"||e==="keydown")return Rh(Wl)}function ow(e,t){if(e==="click")return Rh(t)}function lw(e,t){if(e==="input"||e==="change")return Rh(t)}function cw(e,t){return e===t&&(e!==0||1/e===1/t)||e!==e&&t!==t}var hi=typeof Object.is=="function"?Object.is:cw;function ql(e,t){if(hi(e,t))return!0;if(typeof e!="object"||e===null||typeof t!="object"||t===null)return!1;var n=Object.keys(e),i=Object.keys(t);if(n.length!==i.length)return!1;for(i=0;i<n.length;i++){var s=n[i];if(!Xp.call(t,s)||!hi(e[s],t[s]))return!1}return!0}function Kp(e){if(e=e||(typeof document!="undefined"?document:void 0),typeof e=="undefined")return null;try{return e.activeElement||e.body}catch{return e.body}}function P_(e){for(;e&&e.firstChild;)e=e.firstChild;return e}function F_(e,t){var n=P_(e);e=0;for(var i;n;){if(n.nodeType===3){if(i=e+n.textContent.length,e<=t&&i>=t)return{node:n,offset:t-e};e=i}t:{for(;n;){if(n.nextSibling){n=n.nextSibling;break t}n=n.parentNode}n=void 0}n=P_(n)}}function Ly(e,t){return e&&t?e===t?!0:e&&e.nodeType===3?!1:t&&t.nodeType===3?Ly(e,t.parentNode):"contains"in e?e.contains(t):e.compareDocumentPosition?!!(e.compareDocumentPosition(t)&16):!1:!1}function Uy(e){e=e!=null&&e.ownerDocument!=null&&e.ownerDocument.defaultView!=null?e.ownerDocument.defaultView:window;for(var t=Kp(e.document);t instanceof e.HTMLIFrameElement;){try{var n=typeof t.contentWindow.location.href=="string"}catch{n=!1}if(n)e=t.contentWindow;else break;t=Kp(e.document)}return t}function eg(e){var t=e&&e.nodeName&&e.nodeName.toLowerCase();return t&&(t==="input"&&(e.type==="text"||e.type==="search"||e.type==="tel"||e.type==="url"||e.type==="password")||t==="textarea"||e.contentEditable==="true")}var uw=Ns&&"documentMode"in document&&11>=document.documentMode,Qr=null,Jp=null,Ll=null,Qp=!1;function B_(e,t,n){var i=n.window===n?n.document:n.nodeType===9?n:n.ownerDocument;Qp||Qr==null||Qr!==Kp(i)||(i=Qr,"selectionStart"in i&&eg(i)?i={start:i.selectionStart,end:i.selectionEnd}:(i=(i.ownerDocument&&i.ownerDocument.defaultView||window).getSelection(),i={anchorNode:i.anchorNode,anchorOffset:i.anchorOffset,focusNode:i.focusNode,focusOffset:i.focusOffset}),Ll&&ql(Ll,i)||(Ll=i,i=Sh(Jp,"onSelect"),0<i.length&&(t=new Ah("onSelect","select",null,t,n),e.push({event:t,listeners:i}),t.target=Qr)))}function ja(e,t){var n={};return n[e.toLowerCase()]=t.toLowerCase(),n["Webkit"+e]="webkit"+t,n["Moz"+e]="moz"+t,n}var jr={animationend:ja("Animation","AnimationEnd"),animationiteration:ja("Animation","AnimationIteration"),animationstart:ja("Animation","AnimationStart"),transitionrun:ja("Transition","TransitionRun"),transitionstart:ja("Transition","TransitionStart"),transitioncancel:ja("Transition","TransitionCancel"),transitionend:ja("Transition","TransitionEnd")},pp={},Oy={};Ns&&(Oy=document.createElement("div").style,"AnimationEvent"in window||(delete jr.animationend.animation,delete jr.animationiteration.animation,delete jr.animationstart.animation),"TransitionEvent"in window||delete jr.transitionend.transition);function yr(e){if(pp[e])return pp[e];if(!jr[e])return e;var t=jr[e],n;for(n in t)if(t.hasOwnProperty(n)&&n in Oy)return pp[e]=t[n];return e}var Iy=yr("animationend"),Py=yr("animationiteration"),Fy=yr("animationstart"),hw=yr("transitionrun"),fw=yr("transitionstart"),dw=yr("transitioncancel"),By=yr("transitionend"),zy=new Map,jp="abort auxClick beforeToggle cancel canPlay canPlayThrough click close contextMenu copy cut drag dragEnd dragEnter dragExit dragLeave dragOver dragStart drop durationChange emptied encrypted ended error fullscreenChange fullscreenError gotPointerCapture input invalid keyDown keyPress keyUp load loadedData loadedMetadata loadStart lostPointerCapture mouseDown mouseMove mouseOut mouseOver mouseUp paste pause play playing pointerCancel pointerDown pointerMove pointerOut pointerOver pointerUp progress rateChange reset resize seeked seeking stalled submit suspend timeUpdate touchCancel touchEnd touchStart volumeChange scroll toggle touchMove waiting wheel".split(" ");jp.push("scrollEnd");function Hi(e,t){zy.set(e,t),xr(t,[e])}var pw=0;function Ds(e,t){if(e.name!=null&&e.name!=="auto")return e.name;if(t.autoName!==null)return t.autoName;e=zi.identifierPrefix;var n=pw++;return e="_"+e+"t_"+n.toString(32)+"_",t.autoName=e}function z_(e){if(e==null||typeof e=="string")return e;var t=null,n=po;if(n!==null)for(var i=0;i<n.length;i++){var s=e[n[i]];if(s!=null){if(s==="none")return"none";t=t==null?s:t+(" "+s)}}return t==null?e.default:t}function Fs(e,t){return e=z_(e),t=z_(t),t==null?e==="auto"?null:e:t==="auto"?null:t}var eh=typeof reportError=="function"?reportError:function(e){if(typeof window=="object"&&typeof window.ErrorEvent=="function"){var t=new window.ErrorEvent("error",{bubbles:!0,cancelable:!0,message:typeof e=="object"&&e!==null&&typeof e.message=="string"?String(e.message):String(e),error:e});if(!window.dispatchEvent(t))return}else if(typeof process=="object"&&typeof process.emit=="function"){process.emit("uncaughtException",e);return}console.error(e)},Si=[],$r=0,ng=0;function Nh(){for(var e=$r,t=ng=$r=0;t<e;){var n=Si[t];Si[t++]=null;var i=Si[t];Si[t++]=null;var s=Si[t];Si[t++]=null;var a=Si[t];if(Si[t++]=null,i!==null&&s!==null){var r=i.pending;r===null?s.next=s:(s.next=r.next,r.next=s),i.pending=s}a!==0&&Hy(n,s,a)}}function Dh(e,t,n,i){Si[$r++]=e,Si[$r++]=t,Si[$r++]=n,Si[$r++]=i,ng|=i,e.lanes|=i,e=e.alternate,e!==null&&(e.lanes|=i)}function ig(e,t,n,i){return Dh(e,t,n,i),nh(e)}function br(e,t){return Dh(e,null,null,t),nh(e)}function Hy(e,t,n){e.lanes|=n;var i=e.alternate;i!==null&&(i.lanes|=n);for(var s=!1,a=e.return;a!==null;)a.childLanes|=n,i=a.alternate,i!==null&&(i.childLanes|=n),a.tag===22&&(e=a.stateNode,e===null||e._visibility&1||(s=!0)),e=a,a=a.return;return e.tag===3?(a=e.stateNode,s&&t!==null&&(s=31-ci(n),e=a.hiddenUpdates,i=e[s],i===null?e[s]=[t]:i.push(t),t.lane=n|536870912),a):null}function nh(e){if(50<Vl)throw Vl=0,Xu=null,Error(tt(185));for(var t=e.return;t!==null;)e=t,t=e.return;return e.tag===3?e.stateNode:null}var to={};function mw(e,t,n,i){this.tag=e,this.key=n,this.sibling=this.child=this.return=this.stateNode=this.type=this.elementType=null,this.index=0,this.refCleanup=this.ref=null,this.pendingProps=t,this.dependencies=this.memoizedState=this.updateQueue=this.memoizedProps=null,this.mode=i,this.subtreeFlags=this.flags=0,this.deletions=null,this.childLanes=this.lanes=0,this.alternate=null}function Jn(e,t,n,i){return new mw(e,t,n,i)}function sg(e){return e=e.prototype,!(!e||!e.isReactComponent)}function Cs(e,t){var n=e.alternate;return n===null?(n=Jn(e.tag,t,e.key,e.mode),n.elementType=e.elementType,n.type=e.type,n.stateNode=e.stateNode,n.alternate=e,e.alternate=n):(n.pendingProps=t,n.type=e.type,n.flags=0,n.subtreeFlags=0,n.deletions=null),n.flags=e.flags&1206910976,n.childLanes=e.childLanes,n.lanes=e.lanes,n.child=e.child,n.memoizedProps=e.memoizedProps,n.memoizedState=e.memoizedState,n.updateQueue=e.updateQueue,t=e.dependencies,n.dependencies=t===null?null:{lanes:t.lanes,firstContext:t.firstContext},n.sibling=e.sibling,n.index=e.index,n.ref=e.ref,n.refCleanup=e.refCleanup,n}function Gy(e,t){e.flags&=1206910978;var n=e.alternate;return n===null?(e.childLanes=0,e.lanes=t,e.child=null,e.subtreeFlags=0,e.memoizedProps=null,e.memoizedState=null,e.updateQueue=null,e.dependencies=null,e.stateNode=null):(e.childLanes=n.childLanes,e.lanes=n.lanes,e.child=n.child,e.subtreeFlags=0,e.deletions=null,e.memoizedProps=n.memoizedProps,e.memoizedState=n.memoizedState,e.updateQueue=n.updateQueue,e.type=n.type,t=n.dependencies,e.dependencies=t===null?null:{lanes:t.lanes,firstContext:t.firstContext}),e}function Iu(e,t,n,i,s,a){var r=0;if(i=e,typeof i=="function")sg(i)&&(r=1);else if(typeof i=="string")r=GA(e,n,as.current)?26:e==="html"||e==="head"||e==="body"?27:5;else t:switch(i){case zp:return e=Jn(31,n,t,s),e.elementType=zp,e.lanes=a,e;case Yr:return rr(n.children,s,a,t);case sy:r=8,s|=24;break;case Pp:return e=Jn(12,n,t,s|2),e.elementType=Pp,e.lanes=a,e;case Fp:return e=Jn(13,n,t,s),e.elementType=Fp,e.lanes=a,e;case Bp:return e=Jn(19,n,t,s),e.elementType=Bp,e.lanes=a,e;case nT:case Hp:return e=s|32,e=Jn(30,n,t,e),e.elementType=Hp,e.lanes=a,e.stateNode={autoName:null,paired:null,clones:null,ref:null},e;default:if(typeof i=="object"&&i!==null)switch(i.$$typeof){case es:r=10;break t;case ay:r=9;break t;case Wm:r=11;break t;case qm:r=14;break t;case ca:r=16,i=null;break t}r=29,n=Error(tt(130,e===null?"null":typeof e,"")),i=null}return t=Jn(r,n,t,s),t.elementType=e,t.type=i,t.lanes=a,t}function rr(e,t,n,i){return e=Jn(7,e,i,t),e.lanes=n,e}function mp(e,t,n){return e=Jn(6,e,null,t),e.lanes=n,e}function Vy(e){var t=Jn(18,null,null,0);return t.stateNode=e,t}function gp(e,t,n){return t=Jn(4,e.children!==null?e.children:[],e.key,t),t.lanes=n,t.stateNode={containerInfo:e.containerInfo,pendingChildren:null,implementation:e.implementation},t}var H_=new WeakMap;function wi(e,t){if(typeof e=="object"&&e!==null){var n=H_.get(e);return n!==void 0?n:(t={value:e,source:t,stack:__(t)},H_.set(e,t),t)}return{value:e,source:t,stack:__(t)}}var eo=[],no=0,ih=null,Yl=0,Mi=[],Ei=0,Ca=null,is=1,ss="";function ws(e,t){eo[no++]=Yl,eo[no++]=ih,ih=e,Yl=t}function ky(e,t,n){Mi[Ei++]=is,Mi[Ei++]=ss,Mi[Ei++]=Ca,Ca=e;var i=is;e=ss;var s=32-ci(i)-1;i&=~(1<<s),n+=1;var a=32-ci(t)+s;if(30<a){var r=s-s%5;a=(i&(1<<r)-1).toString(32),i>>=r,s-=r,is=1<<32-ci(t)+s|n<<s|i,ss=a+e}else is=1<<a|n<<s|i,ss=e}function Lh(e){e.return!==null&&(ws(e,1),ky(e,1,0))}function ag(e){for(;e===ih;)ih=eo[--no],eo[no]=null,Yl=eo[--no],eo[no]=null;for(;e===Ca;)Ca=Mi[--Ei],Mi[Ei]=null,ss=Mi[--Ei],Mi[Ei]=null,is=Mi[--Ei],Mi[Ei]=null}function Xy(e,t){Mi[Ei++]=is,Mi[Ei++]=ss,Mi[Ei++]=Ca,is=t.id,ss=t.overflow,Ca=e}var cn=null,De=null,jt=!1,xa=null,Ai=!1,$p=Error(tt(519));function Ra(e){var t=Error(tt(418,1<arguments.length&&arguments[1]!==void 0&&arguments[1]?"text":"HTML",""));throw Zl(wi(t,e)),$p}function G_(e){var t=e.stateNode,n=e.type,i=e.memoizedProps;switch(t[mn]=e,t[$n]=i,n){case"dialog":ee("cancel",t),ee("close",t);break;case"iframe":case"object":case"embed":ee("load",t);break;case"video":case"audio":for(n=0;n<jl.length;n++)ee(jl[n],t);break;case"source":ee("error",t);break;case"img":case"image":case"link":ee("error",t),ee("load",t);break;case"details":ee("toggle",t);break;case"input":ee("invalid",t),yy(t,i.value,i.defaultValue,i.checked,i.defaultChecked,i.type,i.name,!0);break;case"select":ee("invalid",t);break;case"textarea":ee("invalid",t),Sy(t,i.value,i.defaultValue,i.children)}n=i.children,typeof n!="string"&&typeof n!="number"&&typeof n!="bigint"||t.textContent===""+n||i.suppressHydrationWarning===!0||wS(t.textContent,n)?(i.popover!=null&&(ee("beforetoggle",t),ee("toggle",t)),i.onScroll!=null&&ee("scroll",t),i.onScrollEnd!=null&&ee("scrollend",t),i.onClick!=null&&(t.onclick=ns),t=!0):t=!1,t||Ra(e,!0)}function sh(e){for(cn=e.return;cn;)switch(cn.tag){case 5:case 31:case 13:Ai=!1;return;case 27:case 3:Ai=!0;return;default:cn=cn.return}}function Gr(e){if(e!==cn)return!1;if(!jt)return sh(e),jt=!0,!1;var t=e.tag,n;if((n=t!==3&&t!==27)&&((n=t===5)&&(n=e.type,n=!(n!=="form"&&n!=="button")||Fm(e.type,e.memoizedProps)),n=!n),n&&De&&Ra(e),sh(e),t===13){if(e=e.memoizedState,e=e!==null?e.dehydrated:null,!e)throw Error(tt(317));De=Fx(e)}else if(t===31){if(e=e.memoizedState,e=e!==null?e.dehydrated:null,!e)throw Error(tt(317));De=Fx(e)}else t===27?(t=De,Oa(e.type)?(e=Gm,Gm=null,De=e):De=t):De=cn?Ci(e.stateNode.nextSibling):null;return!0}function ur(){De=cn=null,jt=!1}function vp(){var e=xa;return e!==null&&(Zn===null?Zn=e:Zn.push.apply(Zn,e),xa=null),e}function Zl(e){xa===null?xa=[e]:xa.push(e)}var tm=ls(null),Sr=null,As=null;function pa(e,t,n){Le(tm,t._currentValue),t._currentValue=n}function Rs(e){e._currentValue=tm.current,vn(tm)}function Pu(e,t,n){for(;e!==null;){var i=e.alternate;if((e.childLanes&t)!==t?(e.childLanes|=t,i!==null&&(i.childLanes|=t)):i!==null&&(i.childLanes&t)!==t&&(i.childLanes|=t),e===n)break;e=e.return}}function em(e,t,n,i){var s=e.child;for(s!==null&&(s.return=e);s!==null;){var a=s.dependencies;if(a!==null){var r=s.child;a=a.firstContext;t:for(;a!==null;){var o=a;a=s;for(var l=0;l<t.length;l++)if(o.context===t[l]){a.lanes|=n,o=a.alternate,o!==null&&(o.lanes|=n),Pu(a.return,n,e),i||(r=null);break t}a=o.next}}else if(s.tag===18){if(r=s.return,r===null)throw Error(tt(341));r.lanes|=n,a=r.alternate,a!==null&&(a.lanes|=n),Pu(r,n,e),r=null}else s.tag===13&&s.memoizedState!==null&&s.memoizedState.dehydrated===null?(s.lanes|=n,r=s.alternate,r!==null&&(r.lanes|=n),Pu(s.return,n,e),r=s.child,r=r!==null?r.sibling:null):r=s.child;if(r!==null)r.return=s;else for(r=s;r!==null;){if(r===e){r=null;break}if(s=r.sibling,s!==null){s.return=r.return,r=s;break}r=r.return}s=r}}function hr(e,t,n,i){e=null;for(var s=t,a=!1;s!==null;){if(!a){if((s.flags&524288)!==0)a=!0;else if((s.flags&262144)!==0)break}if(s.tag===10){var r=s.alternate;if(r===null)throw Error(tt(387));if(r=r.memoizedProps,r!==null){var o=s.type;hi(s.pendingProps.value,r.value)||(e!==null?e.push(o):e=[o])}}else if(s===Ju.current){if(r=s.alternate,r===null)throw Error(tt(387));r.memoizedState.memoizedState!==s.memoizedState.memoizedState&&(e!==null?e.push(To):e=[To])}s=s.return}return e!==null&&em(t,e,n,i),t.flags|=262144,e!==null}function ah(e){for(e=e.firstContext;e!==null;){if(!hi(e.context._currentValue,e.memoizedValue))return!0;e=e.next}return!1}function fr(e){Sr=e,As=null,e=e.dependencies,e!==null&&(e.firstContext=null)}function gn(e){return Wy(Sr,e)}function _u(e,t){return Sr===null&&fr(e),Wy(e,t)}function Wy(e,t){var n=t._currentValue;if(t={context:t,memoizedValue:n,next:null},As===null){if(e===null)throw Error(tt(308));As=t,e.dependencies={lanes:0,firstContext:t},e.flags|=524288}else As=As.next=t;return n}var gw=typeof AbortController!="undefined"?AbortController:function(){var e=[],t=this.signal={aborted:!1,addEventListener:function(n,i){e.push(i)}};this.abort=function(){t.aborted=!0,e.forEach(function(n){return n()})}},vw=tn.unstable_scheduleCallback,_w=tn.unstable_NormalPriority,Ke={$$typeof:es,Consumer:null,Provider:null,_currentValue:null,_currentValue2:null,_threadCount:0};function rg(){return{controller:new gw,data:new Map,refCount:0}}function hc(e){e.refCount--,e.refCount===0&&vw(_w,function(){e.controller.abort()})}function V_(e,t){if((e.pendingLanes&4194048)!==0){var n=e.transitionTypes;for(n===null&&(n=e.transitionTypes=[]),e=0;e<t.length;e++){var i=t[e];n.indexOf(i)===-1&&n.push(i)}}}var Cl=null;function xw(e){var t=e.transitionTypes;return e.transitionTypes=null,t}var Ul=null,nm=0,dr=0,oo=null;function yw(e,t){if(Ul===null){var n=Ul=[];nm=0,dr=Og(),oo={status:"pending",value:void 0,then:function(i){n.push(i)}}}return nm++,t.then(k_,k_),t}function k_(){if(--nm===0&&(Cl=null,Ul!==null)){oo!==null&&(oo.status="fulfilled");var e=Ul;Ul=null,dr=0,oo=null;for(var t=0;t<e.length;t++)(0,e[t])()}}function bw(e,t){var n=[],i={status:"pending",value:null,reason:null,then:function(s){n.push(s)}};return e.then(function(){i.status="fulfilled",i.value=t;for(var s=0;s<n.length;s++)(0,n[s])(t)},function(s){for(i.status="rejected",i.reason=s,s=0;s<n.length;s++)(0,n[s])(void 0)}),i}var X_=Ht.S;Ht.S=function(e,t){if(cS=oi(),typeof t=="object"&&t!==null&&typeof t.then=="function"&&yw(e,t),Cl!==null)for(var n=So;n!==null;)V_(n,Cl),n=n.next;if(n=e.types,n!==null){for(var i=So;i!==null;)V_(i,n),i=i.next;if(dr!==0){i=Cl,i===null&&(i=Cl=[]);for(var s=0;s<n.length;s++){var a=n[s];i.indexOf(a)===-1&&i.push(a)}}}X_!==null&&X_(e,t)};var or=ls(null);function og(){var e=or.current;return e!==null?e:we.pooledCache}function Fu(e,t){t===null?Le(or,or.current):Le(or,t.pool)}function qy(){var e=og();return e===null?null:{parent:Ke._currentValue,pool:e}}var No=Error(tt(460)),lg=Error(tt(474)),Uh=Error(tt(542)),rh={then:function(){}};function W_(e){return e=e.status,e==="fulfilled"||e==="rejected"}function Yy(e,t,n){switch(n=e[n],n===void 0?e.push(t):n!==t&&(t.then(ns,ns),t=n),t.status){case"fulfilled":return t.value;case"rejected":throw e=t.reason,Y_(e),e===void 0&&!("reason"in t)?Error(tt(600)):e;default:if(typeof t.status=="string")t.then(ns,ns);else{if(e=we,e!==null&&100<e.shellSuspendCounter)throw Error(tt(482));e=t,e.status="pending",e.then(function(i){if(t.status==="pending"){var s=t;s.status="fulfilled",s.value=i}},function(i){if(t.status==="pending"){var s=t;s.status="rejected",s.reason=i}})}switch(t.status){case"fulfilled":return t.value;case"rejected":throw e=t.reason,Y_(e),e}throw lr=t,No}}function er(e){try{var t=e._init;return t(e._payload)}catch(n){throw n!==null&&typeof n=="object"&&typeof n.then=="function"?(lr=n,No):n}}var lr=null;function q_(){if(lr===null)throw Error(tt(459));var e=lr;return lr=null,e}function Y_(e){if(e===No||e===Uh)throw Error(tt(483))}var lo=null,Kl=0;function xu(e){var t=Kl;return Kl+=1,lo===null&&(lo=[]),Yy(lo,e,t)}function ra(e,t){t=t.props.ref,e.ref=t!==void 0?t:null}function yu(e,t){throw t.$$typeof===eT?Error(tt(525)):(e=Object.prototype.toString.call(t),Error(tt(31,e==="[object Object]"?"object with keys {"+Object.keys(t).join(", ")+"}":e)))}function Zy(e){function t(u,m){if(e){var y=u.deletions;y===null?(u.deletions=[m],u.flags|=16):y.push(m)}}function n(u,m){if(!e)return null;for(;m!==null;)t(u,m),m=m.sibling;return null}function i(u){for(var m=new Map;u!==null;)u.key===null?m.set(u.index,u):m.set(u.key,u),u=u.sibling;return m}function s(u,m){return u=Cs(u,m),u.index=0,u.sibling=null,u}function a(u,m,y){return u.index=y,e?(y=u.alternate,y!==null?(y=y.index,y<m?(u.flags|=2,m):y):(u.flags|=134217730,m)):(u.flags|=1048576,m)}function r(u){return e&&u.alternate===null&&(u.flags|=134217730),u}function o(u,m,y,x){return m===null||m.tag!==6?(m=mp(y,u.mode,x),m.return=u,m):(m=s(m,y),m.return=u,m)}function l(u,m,y,x){var E=y.type;return E===Yr?(u=f(u,m,y.props.children,x,y.key),ra(u,y),u):m!==null&&(m.elementType===E||typeof E=="object"&&E!==null&&E.$$typeof===ca&&er(E)===m.type)?(m=s(m,y.props),ra(m,y),m.return=u,m):(m=Iu(y.type,y.key,y.props,null,u.mode,x),ra(m,y),m.return=u,m)}function c(u,m,y,x){return m===null||m.tag!==4||m.stateNode.containerInfo!==y.containerInfo||m.stateNode.implementation!==y.implementation?(m=gp(y,u.mode,x),m.return=u,m):(m=s(m,y.children||[]),m.return=u,m)}function f(u,m,y,x,E){return m===null||m.tag!==7?(m=rr(y,u.mode,x,E),m.return=u,m):(m=s(m,y),m.return=u,m)}function p(u,m,y){if(typeof m=="string"&&m!==""||typeof m=="number"||typeof m=="bigint")return m=mp(""+m,u.mode,y),m.return=u,m;if(typeof m=="object"&&m!==null){switch(m.$$typeof){case uu:return y=Iu(m.type,m.key,m.props,null,u.mode,y),ra(y,m),y.return=u,y;case Tl:return m=gp(m,u.mode,y),m.return=u,m;case ca:return m=er(m),p(u,m,y)}if(wl(m)||xl(m))return m=rr(m,u.mode,y,null),m.return=u,m;if(typeof m.then=="function")return p(u,xu(m),y);if(m.$$typeof===es)return p(u,_u(u,m),y);yu(u,m)}return null}function h(u,m,y,x){var E=m!==null?m.key:null;if(typeof y=="string"&&y!==""||typeof y=="number"||typeof y=="bigint")return E!==null?null:o(u,m,""+y,x);if(typeof y=="object"&&y!==null){switch(y.$$typeof){case uu:return y.key===E?l(u,m,y,x):null;case Tl:return y.key===E?c(u,m,y,x):null;case ca:return y=er(y),h(u,m,y,x)}if(wl(y)||xl(y))return E!==null?null:f(u,m,y,x,null);if(typeof y.then=="function")return h(u,m,xu(y),x);if(y.$$typeof===es)return h(u,m,_u(u,y),x);yu(u,y)}return null}function d(u,m,y,x,E){if(typeof x=="string"&&x!==""||typeof x=="number"||typeof x=="bigint")return u=u.get(y)||null,o(m,u,""+x,E);if(typeof x=="object"&&x!==null){switch(x.$$typeof){case uu:return u=u.get(x.key===null?y:x.key)||null,l(m,u,x,E);case Tl:return u=u.get(x.key===null?y:x.key)||null,c(m,u,x,E);case ca:return x=er(x),d(u,m,y,x,E)}if(wl(x)||xl(x))return u=u.get(y)||null,f(m,u,x,E,null);if(typeof x.then=="function")return d(u,m,y,xu(x),E);if(x.$$typeof===es)return d(u,m,y,_u(m,x),E);yu(m,x)}return null}function _(u,m,y,x){for(var E=null,w=null,v=m,M=m=0,N=null;v!==null&&M<y.length;M++){v.index>M?(N=v,v=null):N=v.sibling;var R=h(u,v,y[M],x);if(R===null){v===null&&(v=N);break}e&&v&&R.alternate===null&&t(u,v),m=a(R,m,M),w===null?E=R:w.sibling=R,w=R,v=N}if(M===y.length)return n(u,v),jt&&ws(u,M),E;if(v===null){for(;M<y.length;M++)v=p(u,y[M],x),v!==null&&(m=a(v,m,M),w===null?E=v:w.sibling=v,w=v);return jt&&ws(u,M),E}for(v=i(v);M<y.length;M++)N=d(v,u,M,y[M],x),N!==null&&(e&&(R=N.alternate,R!==null&&v.delete(R.key===null?M:R.key)),m=a(N,m,M),w===null?E=N:w.sibling=N,w=N);return e&&v.forEach(function(D){return t(u,D)}),jt&&ws(u,M),E}function b(u,m,y,x){if(y==null)throw Error(tt(151));for(var E=null,w=null,v=m,M=m=0,N=null,R=y.next();v!==null&&!R.done;M++,R=y.next()){v.index>M?(N=v,v=null):N=v.sibling;var D=h(u,v,R.value,x);if(D===null){v===null&&(v=N);break}e&&v&&D.alternate===null&&t(u,v),m=a(D,m,M),w===null?E=D:w.sibling=D,w=D,v=N}if(R.done)return n(u,v),jt&&ws(u,M),E;if(v===null){for(;!R.done;M++,R=y.next())R=p(u,R.value,x),R!==null&&(m=a(R,m,M),w===null?E=R:w.sibling=R,w=R);return jt&&ws(u,M),E}for(v=i(v);!R.done;M++,R=y.next())R=d(v,u,M,R.value,x),R!==null&&(e&&(N=R.alternate,N!==null&&v.delete(N.key===null?M:N.key)),m=a(R,m,M),w===null?E=R:w.sibling=R,w=R);return e&&v.forEach(function(O){return t(u,O)}),jt&&ws(u,M),E}function g(u,m,y,x){if(typeof y=="object"&&y!==null&&y.type===Yr&&y.key===null&&y.props.ref===void 0&&(y=y.props.children),typeof y=="object"&&y!==null){switch(y.$$typeof){case uu:t:{for(var E=y.key;m!==null;){if(m.key===E){if(E=y.type,E===Yr){if(m.tag===7){n(u,m.sibling),x=s(m,y.props.children),ra(x,y),x.return=u,u=x;break t}}else if(m.elementType===E||typeof E=="object"&&E!==null&&E.$$typeof===ca&&er(E)===m.type){n(u,m.sibling),x=s(m,y.props),ra(x,y),x.return=u,u=x;break t}n(u,m);break}else t(u,m);m=m.sibling}y.type===Yr?(x=rr(y.props.children,u.mode,x,y.key),ra(x,y),x.return=u,u=x):(x=Iu(y.type,y.key,y.props,null,u.mode,x),ra(x,y),x.return=u,u=x)}return r(u);case Tl:t:{for(E=y.key;m!==null;){if(m.key===E)if(m.tag===4&&m.stateNode.containerInfo===y.containerInfo&&m.stateNode.implementation===y.implementation){n(u,m.sibling),x=s(m,y.children||[]),x.return=u,u=x;break t}else{n(u,m);break}else t(u,m);m=m.sibling}x=gp(y,u.mode,x),x.return=u,u=x}return r(u);case ca:return y=er(y),g(u,m,y,x)}if(wl(y))return _(u,m,y,x);if(xl(y)){if(E=xl(y),typeof E!="function")throw Error(tt(150));return y=E.call(y),b(u,m,y,x)}if(typeof y.then=="function")return g(u,m,xu(y),x);if(y.$$typeof===es)return g(u,m,_u(u,y),x);yu(u,y)}return typeof y=="string"&&y!==""||typeof y=="number"||typeof y=="bigint"?(y=""+y,m!==null&&m.tag===6?(n(u,m.sibling),x=s(m,y),x.return=u,u=x):(n(u,m),x=mp(y,u.mode,x),x.return=u,u=x),r(u)):n(u,m)}return function(u,m,y,x){try{Kl=0;var E=g(u,m,y,x);return lo=null,E}catch(v){if(v===No||v===Uh)throw v;var w=Jn(29,v,null,u.mode);return w.lanes=x,w.return=u,w}}}var pr=Zy(!0),Ky=Zy(!1),ua=!1;function cg(e){e.updateQueue={baseState:e.memoizedState,firstBaseUpdate:null,lastBaseUpdate:null,shared:{pending:null,lanes:0,hiddenCallbacks:null},callbacks:null}}function im(e,t){e=e.updateQueue,t.updateQueue===e&&(t.updateQueue={baseState:e.baseState,firstBaseUpdate:e.firstBaseUpdate,lastBaseUpdate:e.lastBaseUpdate,shared:e.shared,callbacks:null})}function ya(e){return{lane:e,tag:0,payload:null,callback:null,next:null}}function ba(e,t,n){var i=e.updateQueue;if(i===null)return null;if(i=i.shared,(fe&2)!==0){var s=i.pending;return s===null?t.next=t:(t.next=s.next,s.next=t),i.pending=t,t=nh(e),Hy(e,null,n),t}return Dh(e,i,t,n),nh(e)}function Ol(e,t,n){if(t=t.updateQueue,t!==null&&(t=t.shared,(n&4194048)!==0)){var i=t.lanes;i&=e.pendingLanes,n|=i,t.lanes=n,fy(e,n)}}function _p(e,t){var n=e.updateQueue,i=e.alternate;if(i!==null&&(i=i.updateQueue,n===i)){var s=null,a=null;if(n=n.firstBaseUpdate,n!==null){do{var r={lane:n.lane,tag:n.tag,payload:n.payload,callback:null,next:null};a===null?s=a=r:a=a.next=r,n=n.next}while(n!==null);a===null?s=a=t:a=a.next=t}else s=a=t;n={baseState:i.baseState,firstBaseUpdate:s,lastBaseUpdate:a,shared:i.shared,callbacks:i.callbacks},e.updateQueue=n;return}e=n.lastBaseUpdate,e===null?n.firstBaseUpdate=t:e.next=t,n.lastBaseUpdate=t}var sm=!1;function Il(){if(sm){var e=oo;if(e!==null)throw e}}function Pl(e,t,n,i){sm=!1;var s=e.updateQueue;ua=!1;var a=s.firstBaseUpdate,r=s.lastBaseUpdate,o=s.shared.pending;if(o!==null){s.shared.pending=null;var l=o,c=l.next;l.next=null,r===null?a=c:r.next=c,r=l;var f=e.alternate;f!==null&&(f=f.updateQueue,o=f.lastBaseUpdate,o!==r&&(o===null?f.firstBaseUpdate=c:o.next=c,f.lastBaseUpdate=l))}if(a!==null){var p=s.baseState;r=0,f=c=l=null,o=a;do{var h=o.lane&-536870913,d=h!==o.lane;if(d?(ae&h)===h:(i&h)===h){h!==0&&h===dr&&(sm=!0),f!==null&&(f=f.next={lane:0,tag:o.tag,payload:o.payload,callback:null,next:null});t:{var _=e,b=o;h=t;var g=n;switch(b.tag){case 1:if(_=b.payload,typeof _=="function"){p=_.call(g,p,h);break t}p=_;break t;case 3:_.flags=_.flags&-65537|128;case 0:if(_=b.payload,h=typeof _=="function"?_.call(g,p,h):_,h==null)break t;p=Ae({},p,h);break t;case 2:ua=!0}}h=o.callback,h!==null&&(e.flags|=64,d&&(e.flags|=8192),d=s.callbacks,d===null?s.callbacks=[h]:d.push(h))}else d={lane:h,tag:o.tag,payload:o.payload,callback:o.callback,next:null},f===null?(c=f=d,l=p):f=f.next=d,r|=h;if(o=o.next,o===null){if(o=s.shared.pending,o===null)break;d=o,o=d.next,d.next=null,s.lastBaseUpdate=d,s.shared.pending=null}}while(!0);f===null&&(l=p),s.baseState=l,s.firstBaseUpdate=c,s.lastBaseUpdate=f,a===null&&(s.shared.lanes=0),La|=r,e.lanes=r,e.memoizedState=p}}function Jy(e,t){if(typeof e!="function")throw Error(tt(191,e));e.call(t)}function Qy(e,t){var n=e.callbacks;if(n!==null)for(e.callbacks=null,e=0;e<n.length;e++)Jy(n[e],t)}var Na=ls(null),oh=ls(0);function Z_(e,t){e=Is,Le(oh,e),Le(Na,t),Is=e|t.baseLanes}function am(){Le(oh,Is),Le(Na,Na.current)}function ug(){Is=oh.current,vn(Na),vn(oh)}var yn=ls(null),Tn=null;function Sa(e){var t=e.alternate;Le(_n,_n.current&1),Le(yn,e),Tn===null&&(t===null||Na.current!==null||t.memoizedState!==null)&&(Tn=e)}function rm(e){Le(_n,_n.current),Le(yn,e),Tn===null&&(Tn=e)}function jy(e){e.tag===22?(Le(_n,_n.current),Le(yn,e),Tn===null&&(Tn=e)):Ma()}function Ma(){Le(_n,_n.current),Le(yn,yn.current)}function si(e){vn(yn),Tn===e&&(Tn=null),vn(_n)}var _n=ls(0);function Jl(e,t){Le(yn,yn.current),Le(_n,t)}function hg(e){vn(_n),vn(yn),Tn===e&&(Tn=null)}function lh(e){for(var t=e;t!==null;){if(t.tag===13){var n=t.memoizedState;if(n!==null&&(n=n.dehydrated,n===null||Hm(n)||Bg(n)))return t}else if(t.tag===19&&t.memoizedProps.revealOrder!=="independent"){if((t.flags&128)!==0)return t}else if(t.child!==null){t.child.return=t,t=t.child;continue}if(t===e)break;for(;t.sibling===null;){if(t.return===null||t.return===e)return null;t=t.return}t.sibling.return=t.return,t=t.sibling}return null}var Ls=0,Wt=null,be=null,Ze=null,ch=!1,co=!1,mr=!1,uh=0,Ql=0,uo=null,Sw=0;function ke(){throw Error(tt(321))}function fg(e,t){if(t===null)return!1;for(var n=0;n<t.length&&n<e.length;n++)if(!hi(e[n],t[n]))return!1;return!0}function dg(e,t,n,i,s,a){return Ls=a,Wt=t,t.memoizedState=null,t.updateQueue=null,t.lanes=0,Ht.H=e===null||e.memoizedState===null?Rb:Nb,mr=!1,a=n(i,s),mr=!1,co&&(a=tb(t,n,i,s)),$y(e),a}function $y(e){Ht.H=hh;var t=be!==null&&be.next!==null;if(Ls=0,Ze=be=Wt=null,ch=!1,Ql=0,uo=null,t)throw Error(tt(300));e===null||Je||(e=e.dependencies,e!==null&&ah(e)&&(Je=!0))}function tb(e,t,n,i){Wt=e;var s=0;do{if(co&&(uo=null),Ql=0,co=!1,25<=s)throw Error(tt(301));if(s+=1,Ze=be=null,e.updateQueue!=null){var a=e.updateQueue;a.lastEffect=null,a.events=null,a.stores=null,a.memoCache!=null&&(a.memoCache.index=0)}Ht.H=Nw,a=t(n,i)}while(co);return a}function Mw(){var e=Ht.H,t=e.useState()[0];return t=typeof t.then=="function"?fc(t):t,e=e.useState()[0],(be!==null?be.memoizedState:null)!==e&&(Wt.flags|=1024),t}function pg(){var e=uh!==0;return uh=0,e}function mg(e,t,n){t.updateQueue=e.updateQueue,t.flags&=-2053,e.lanes&=~n}function gg(e){if(ch){for(e=e.memoizedState;e!==null;){var t=e.queue;t!==null&&(t.pending=null),e=e.next}ch=!1}Ls=0,Ze=be=Wt=null,co=!1,Ql=uh=0,uo=null}function Bn(){var e={memoizedState:null,baseState:null,baseQueue:null,queue:null,next:null};return Ze===null?Wt.memoizedState=Ze=e:Ze=Ze.next=e,Ze}function qe(){if(be===null){var e=Wt.alternate;e=e!==null?e.memoizedState:null}else e=be.next;var t=Ze===null?Wt.memoizedState:Ze.next;if(t!==null)Ze=t,be=e;else{if(e===null)throw Wt.alternate===null?Error(tt(467)):Error(tt(310));be=e,e={memoizedState:be.memoizedState,baseState:be.baseState,baseQueue:be.baseQueue,queue:be.queue,next:null},Ze===null?Wt.memoizedState=Ze=e:Ze=Ze.next=e}return Ze}function Oh(){return{lastEffect:null,events:null,stores:null,memoCache:null}}function fc(e){var t=Ql;return Ql+=1,uo===null&&(uo=[]),e=Yy(uo,e,t),t=Wt,(Ze===null?t.memoizedState:Ze.next)===null&&(t=t.alternate,Ht.H=t===null||t.memoizedState===null?Rb:Nb),e}function Ih(e){if(e!==null&&typeof e=="object"){if(typeof e.then=="function")return fc(e);if(e.$$typeof===sT)return;if(e.$$typeof===es)return gn(e)}throw Error(tt(438,String(e)))}function vg(e){var t=null,n=Wt.updateQueue;if(n!==null&&(t=n.memoCache),t==null){var i=Wt.alternate;i!==null&&(i=i.updateQueue,i!==null&&(i=i.memoCache,i!=null&&(t={data:i.data.map(function(s){return s.slice()}),index:0})))}if(t==null&&(t={data:[],index:0}),n===null&&(n=Oh(),Wt.updateQueue=n),n.memoCache=t,n=t.data[t.index],n===void 0)for(n=t.data[t.index]=Array(e),i=0;i<e;i++)n[i]=iT;return t.index++,n}function Us(e,t){return typeof t=="function"?t(e):t}function Bu(e){var t=qe();return _g(t,be,e)}function _g(e,t,n){var i=e.queue;if(i===null)throw Error(tt(311));i.lastRenderedReducer=n;var s=e.baseQueue,a=i.pending;if(a!==null){if(s!==null){var r=s.next;s.next=a.next,a.next=r}t.baseQueue=s=a,i.pending=null}if(a=e.baseState,s===null)e.memoizedState=a;else{t=s.next;var o=r=null,l=null,c=t,f=!1;do{var p=c.lane&-536870913;if(p!==c.lane?(ae&p)===p:(Ls&p)===p){var h=c.revertLane;if(h===0)l!==null&&(l=l.next={lane:0,revertLane:0,gesture:null,action:c.action,hasEagerState:c.hasEagerState,eagerState:c.eagerState,next:null}),p===dr&&(f=!0);else if((Ls&h)===h){c=c.next,h===dr&&(f=!0);continue}else p={lane:0,revertLane:c.revertLane,gesture:null,action:c.action,hasEagerState:c.hasEagerState,eagerState:c.eagerState,next:null},l===null?(o=l=p,r=a):l=l.next=p,Wt.lanes|=h,La|=h;p=c.action,mr&&n(a,p),a=c.hasEagerState?c.eagerState:n(a,p)}else h={lane:p,revertLane:c.revertLane,gesture:c.gesture,action:c.action,hasEagerState:c.hasEagerState,eagerState:c.eagerState,next:null},l===null?(o=l=h,r=a):l=l.next=h,Wt.lanes|=p,La|=p;c=c.next}while(c!==null&&c!==t);if(l===null?r=a:l.next=o,!hi(a,e.memoizedState)&&(Je=!0,f&&(n=oo,n!==null)))throw n;e.memoizedState=a,e.baseState=r,e.baseQueue=l,i.lastRenderedState=a}return s===null&&(i.lanes=0),[e.memoizedState,i.dispatch]}function xp(e){var t=qe(),n=t.queue;if(n===null)throw Error(tt(311));n.lastRenderedReducer=e;var i=n.dispatch,s=n.pending,a=t.memoizedState;if(s!==null){n.pending=null;var r=s=s.next;do a=e(a,r.action),r=r.next;while(r!==s);hi(a,t.memoizedState)||(Je=!0),t.memoizedState=a,t.baseQueue===null&&(t.baseState=a),n.lastRenderedState=a}return[a,i]}function eb(e,t,n){var i=Wt,s=qe(),a=jt;if(a){if(n===void 0)throw Error(tt(407));n=n()}else n=t();var r=!hi((be||s).memoizedState,n);if(r&&(s.memoizedState=n,Je=!0),s=s.queue,xg(sb.bind(null,i,s,e),[e]),e=s.getSnapshot!==t||r||Ze!==null&&(Ze.memoizedState.tag&1)!==0,_o(e?9:8,{destroy:void 0},ib.bind(null,i,s,n,t),null),e){if(i.flags|=2048,we===null)throw Error(tt(349));a||(Ls&127)!==0||nb(i,t,n)}return n}function nb(e,t,n){e.flags|=16384,e={getSnapshot:t,value:n},t=Wt.updateQueue,t===null?(t=Oh(),Wt.updateQueue=t,t.stores=[e]):(n=t.stores,n===null?t.stores=[e]:n.push(e))}function ib(e,t,n,i){t.value=n,t.getSnapshot=i,ab(t)&&rb(e)}function sb(e,t,n){return n(function(){ab(t)&&rb(e)})}function ab(e){var t=e.getSnapshot;e=e.value;try{var n=t();return!hi(e,n)}catch{return!0}}function rb(e){var t=br(e,2);t!==null&&Qn(t,e,2)}function om(e){var t=Bn();if(typeof e=="function"){var n=e;if(e=n(),mr){fa(!0);try{n()}finally{fa(!1)}}}return t.memoizedState=t.baseState=e,t.queue={pending:null,lanes:0,dispatch:null,lastRenderedReducer:Us,lastRenderedState:e},t}function ob(e,t,n,i){return e.baseState=n,_g(e,be,typeof i=="function"?i:Us)}function Ew(e,t,n,i,s){if(Fh(e))throw Error(tt(485));if(e=t.action,e!==null){var a={payload:s,action:e,next:null,isTransition:!0,status:"pending",value:null,reason:null,listeners:[],then:function(r){a.listeners.push(r)}};Ht.T!==null?n(!0):a.isTransition=!1,i(a),n=t.pending,n===null?(a.next=t.pending=a,lb(t,a)):(a.next=n.next,t.pending=n.next=a)}}function lb(e,t){var n=t.action,i=t.payload,s=e.state;if(t.isTransition){var a=Ht.T,r={};r.types=a!==null?a.types:null,Ht.T=r;try{var o=n(s,i),l=Ht.S;l!==null&&l(r,o),K_(e,t,o)}catch(c){lm(e,t,c)}finally{a!==null&&r.types!==null&&(a.types=r.types),Ht.T=a}}else try{a=n(s,i),K_(e,t,a)}catch(c){lm(e,t,c)}}function K_(e,t,n){n!==null&&typeof n=="object"&&typeof n.then=="function"?n.then(function(i){J_(e,t,i)},function(i){return lm(e,t,i)}):J_(e,t,n)}function J_(e,t,n){t.status="fulfilled",t.value=n,cb(t),e.state=n,t=e.pending,t!==null&&(n=t.next,n===t?e.pending=null:(n=n.next,t.next=n,lb(e,n)))}function lm(e,t,n){var i=e.pending;if(e.pending=null,i!==null){i=i.next;do t.status="rejected",t.reason=n,cb(t),t=t.next;while(t!==i)}e.action=null}function cb(e){e=e.listeners;for(var t=0;t<e.length;t++)(0,e[t])()}function ub(e,t){return t}function Q_(e,t){if(jt){var n=we.formState;if(n!==null){t:{var i=Wt;if(jt){if(De){e:{for(var s=De,a=Ai;s.nodeType!==8;){if(!a){s=null;break e}if(s=Ci(s.nextSibling),s===null){s=null;break e}}a=s.data,s=a==="F!"||a==="F"?s:null}if(s){De=Ci(s.nextSibling),i=s.data==="F!";break t}}Ra(i)}i=!1}i&&(t=n[0])}}return n=Bn(),n.memoizedState=n.baseState=t,i={pending:null,lanes:0,dispatch:null,lastRenderedReducer:ub,lastRenderedState:t},n.queue=i,n=wb.bind(null,Wt,i),i.dispatch=n,i=om(!1),a=Mg.bind(null,Wt,!1,i.queue),i=Bn(),s={state:t,dispatch:null,action:e,pending:null},i.queue=s,n=Ew.bind(null,Wt,s,a,n),s.dispatch=n,i.memoizedState=e,[t,n,!1]}function j_(e){var t=qe();return hb(t,be,e)}function hb(e,t,n){if(t=_g(e,t,ub)[0],e=Bu(Us)[0],typeof t=="object"&&t!==null&&typeof t.then=="function")try{var i=fc(t)}catch(r){throw r===No?Uh:r}else i=t;t=qe();var s=t.queue,a=s.dispatch;return n!==t.memoizedState&&(Wt.flags|=2048,_o(9,{destroy:void 0},Tw.bind(null,s,n),null)),[i,a,e]}function Tw(e,t){e.action=t}function $_(e){var t=qe(),n=be;if(n!==null)return hb(t,n,e);qe(),t=t.memoizedState,n=qe();var i=n.queue.dispatch;return n.memoizedState=e,[t,i,!1]}function _o(e,t,n,i){return e={tag:e,create:n,deps:i,inst:t,next:null},t=Wt.updateQueue,t===null&&(t=Oh(),Wt.updateQueue=t),n=t.lastEffect,n===null?t.lastEffect=e.next=e:(i=n.next,n.next=e,e.next=i,t.lastEffect=e),e}function fb(){return qe().memoizedState}function zu(e,t,n,i){var s=Bn();Wt.flags|=e,s.memoizedState=_o(1|t,{destroy:void 0},n,i===void 0?null:i)}function Ph(e,t,n,i){var s=qe();i=i===void 0?null:i;var a=s.memoizedState.inst;be!==null&&i!==null&&fg(i,be.memoizedState.deps)?s.memoizedState=_o(t,a,n,i):(Wt.flags|=e,s.memoizedState=_o(1|t,a,n,i))}function tx(e,t){zu(8390656,8,e,t)}function xg(e,t){Ph(2048,8,e,t)}function ww(e){Wt.flags|=4;var t=Wt.updateQueue;if(t===null)t=Oh(),Wt.updateQueue=t,t.events=[e];else{var n=t.events;n===null?t.events=[e]:n.push(e)}}function db(e){var t=qe().memoizedState;return ww({ref:t,nextImpl:e}),function(){if((fe&2)!==0)throw Error(tt(440));return t.impl.apply(void 0,arguments)}}function pb(e,t){return Ph(4,2,e,t)}function mb(e,t){return Ph(4,4,e,t)}function gb(e,t){if(typeof t=="function"){e=e();var n=t(e);return function(){typeof n=="function"?n():t(null)}}if(t!=null)return e=e(),t.current=e,function(){t.current=null}}function vb(e,t,n){n=n!=null?n.concat([e]):null,Ph(4,4,gb.bind(null,t,e),n)}function yg(){}function _b(e,t){var n=qe();t=t===void 0?null:t;var i=n.memoizedState;return t!==null&&fg(t,i[1])?i[0]:(n.memoizedState=[e,t],e)}function xb(e,t){var n=qe();t=t===void 0?null:t;var i=n.memoizedState;if(t!==null&&fg(t,i[1]))return i[0];if(i=e(),mr){fa(!0);try{e()}finally{fa(!1)}}return n.memoizedState=[i,t],i}function bg(e,t,n){return n===void 0||(Ls&1073741824)!==0&&(ae&261930)===0?e.memoizedState=t:(e.memoizedState=n,e=hS(),Wt.lanes|=e,La|=e,n)}function yb(e,t,n,i){return hi(n,t)?n:Na.current!==null?(e=bg(e,n,i),hi(e,t)||(Je=!0),e):(Ls&106)===0||(Ls&1073741824)!==0&&(ae&261930)===0?(Je=!0,e.memoizedState=n):(e=hS(),Wt.lanes|=e,La|=e,t)}function bb(e,t,n,i,s){var a=de.p;de.p=a!==0&&8>a?a:8;var r=Ht.T,o={};o.types=r!==null?r.types:null,Ht.T=o,Mg(e,!1,t,n);try{var l=s(),c=Ht.S;if(c!==null&&c(o,l),l!==null&&typeof l=="object"&&typeof l.then=="function"){var f=bw(l,i);Fl(e,t,f,ui(e))}else Fl(e,t,i,ui(e))}catch(p){Fl(e,t,{then:function(){},status:"rejected",reason:p},ui())}finally{de.p=a,r!==null&&o.types!==null&&(r.types=o.types),Ht.T=r}}function Aw(){}function cm(e,t,n,i){if(e.tag!==5)throw Error(tt(476));var s=Sb(e).queue;bb(e,s,t,ar,n===null?Aw:function(){return Mb(e),n(i)})}function Sb(e){var t=e.memoizedState;if(t!==null)return t;t={memoizedState:ar,baseState:ar,baseQueue:null,queue:{pending:null,lanes:0,dispatch:null,lastRenderedReducer:Us,lastRenderedState:ar},next:null};var n={};return t.next={memoizedState:n,baseState:n,baseQueue:null,queue:{pending:null,lanes:0,dispatch:null,lastRenderedReducer:Us,lastRenderedState:n},next:null},e.memoizedState=t,e=e.alternate,e!==null&&(e.memoizedState=t),t}function Mb(e){var t=Sb(e);t.next===null&&(t=e.alternate.memoizedState),Fl(e,t.next.queue,{},ui())}function Sg(){return gn(To)}function Eb(){return qe().memoizedState}function Tb(){return qe().memoizedState}function Cw(e){for(var t=e.return;t!==null;){switch(t.tag){case 24:case 3:var n=ui();e=ya(n);var i=ba(t,e,n);i!==null&&(Qn(i,t,n),Ol(i,t,n)),t={cache:rg()},e.payload=t;return}t=t.return}}function Rw(e,t,n){var i=ui();n={lane:i,revertLane:0,gesture:null,action:n,hasEagerState:!1,eagerState:null,next:null},Fh(e)?Ab(t,n):(n=ig(e,t,n,i),n!==null&&(Qn(n,e,i),Cb(n,t,i)))}function wb(e,t,n){var i=ui();Fl(e,t,n,i)}function Fl(e,t,n,i){var s={lane:i,revertLane:0,gesture:null,action:n,hasEagerState:!1,eagerState:null,next:null};if(Fh(e))Ab(t,s);else{var a=e.alternate;if(e.lanes===0&&(a===null||a.lanes===0)&&(a=t.lastRenderedReducer,a!==null))try{var r=t.lastRenderedState,o=a(r,n);if(s.hasEagerState=!0,s.eagerState=o,hi(o,r))return Dh(e,t,s,0),we===null&&Nh(),!1}catch{}if(n=ig(e,t,s,i),n!==null)return Qn(n,e,i),Cb(n,t,i),!0}return!1}function Mg(e,t,n,i){if(i={lane:2,revertLane:Og(),gesture:null,action:i,hasEagerState:!1,eagerState:null,next:null},Fh(e)){if(t)throw Error(tt(479))}else t=ig(e,n,i,2),t!==null&&Qn(t,e,2)}function Fh(e){var t=e.alternate;return e===Wt||t!==null&&t===Wt}function Ab(e,t){co=ch=!0;var n=e.pending;n===null?t.next=t:(t.next=n.next,n.next=t),e.pending=t}function Cb(e,t,n){if((n&4194048)!==0){var i=t.lanes;i&=e.pendingLanes,n|=i,t.lanes=n,fy(e,n)}}var hh={readContext:gn,use:Ih,useCallback:ke,useContext:ke,useEffect:ke,useImperativeHandle:ke,useLayoutEffect:ke,useInsertionEffect:ke,useMemo:ke,useReducer:ke,useRef:ke,useState:ke,useDebugValue:ke,useDeferredValue:ke,useTransition:ke,useSyncExternalStore:ke,useId:ke,useHostTransitionStatus:ke,useFormState:ke,useActionState:ke,useOptimistic:ke,useMemoCache:ke,useCacheRefresh:ke,useEffectEvent:ke},Rb={readContext:gn,use:Ih,useCallback:function(e,t){return Bn().memoizedState=[e,t===void 0?null:t],e},useContext:gn,useEffect:tx,useImperativeHandle:function(e,t,n){n=n!=null?n.concat([e]):null,zu(4194308,4,gb.bind(null,t,e),n)},useLayoutEffect:function(e,t){return zu(4194308,4,e,t)},useInsertionEffect:function(e,t){zu(4,2,e,t)},useMemo:function(e,t){var n=Bn();t=t===void 0?null:t;var i=e();if(mr){fa(!0);try{e()}finally{fa(!1)}}return n.memoizedState=[i,t],i},useReducer:function(e,t,n){var i=Bn();if(n!==void 0){var s=n(t);if(mr){fa(!0);try{n(t)}finally{fa(!1)}}}else s=t;return i.memoizedState=i.baseState=s,e={pending:null,lanes:0,dispatch:null,lastRenderedReducer:e,lastRenderedState:s},i.queue=e,e=e.dispatch=Rw.bind(null,Wt,e),[i.memoizedState,e]},useRef:function(e){var t=Bn();return e={current:e},t.memoizedState=e},useState:function(e){e=om(e);var t=e.queue,n=wb.bind(null,Wt,t);return t.dispatch=n,[e.memoizedState,n]},useDebugValue:yg,useDeferredValue:function(e,t){var n=Bn();return bg(n,e,t)},useTransition:function(){var e=om(!1);return e=bb.bind(null,Wt,e.queue,!0,!1),Bn().memoizedState=e,[!1,e]},useSyncExternalStore:function(e,t,n){var i=Wt,s=Bn();if(jt){if(n===void 0)throw Error(tt(407));n=n()}else{if(n=t(),we===null)throw Error(tt(349));(ae&127)!==0||nb(i,t,n)}s.memoizedState=n;var a={value:n,getSnapshot:t};return s.queue=a,tx(sb.bind(null,i,a,e),[e]),i.flags|=2048,_o(9,{destroy:void 0},ib.bind(null,i,a,n,t),null),n},useId:function(){var e=Bn(),t=we.identifierPrefix;if(jt){var n=ss,i=is;n=(i&~(1<<32-ci(i)-1)).toString(32)+n,t="_"+t+"R_"+n,n=uh++,0<n&&(t+="H"+n.toString(32)),t+="_"}else n=Sw++,t="_"+t+"r_"+n.toString(32)+"_";return e.memoizedState=t},useHostTransitionStatus:Sg,useFormState:Q_,useActionState:Q_,useOptimistic:function(e){var t=Bn();t.memoizedState=t.baseState=e;var n={pending:null,lanes:0,dispatch:null,lastRenderedReducer:null,lastRenderedState:null};return t.queue=n,t=Mg.bind(null,Wt,!0,n),n.dispatch=t,[e,t]},useMemoCache:vg,useCacheRefresh:function(){return Bn().memoizedState=Cw.bind(null,Wt)},useEffectEvent:function(e){var t=Bn(),n={impl:e};return t.memoizedState=n,function(){if((fe&2)!==0)throw Error(tt(440));return n.impl.apply(void 0,arguments)}}},Nb={readContext:gn,use:Ih,useCallback:_b,useContext:gn,useEffect:xg,useImperativeHandle:vb,useInsertionEffect:pb,useLayoutEffect:mb,useMemo:xb,useReducer:Bu,useRef:fb,useState:function(){return Bu(Us)},useDebugValue:yg,useDeferredValue:function(e,t){var n=qe();return yb(n,be.memoizedState,e,t)},useTransition:function(){var e=Bu(Us)[0],t=qe().memoizedState;return[typeof e=="boolean"?e:fc(e),t]},useSyncExternalStore:eb,useId:Eb,useHostTransitionStatus:Sg,useFormState:j_,useActionState:j_,useOptimistic:function(e,t){var n=qe();return ob(n,be,e,t)},useMemoCache:vg,useCacheRefresh:Tb,useEffectEvent:db},Nw={readContext:gn,use:Ih,useCallback:_b,useContext:gn,useEffect:xg,useImperativeHandle:vb,useInsertionEffect:pb,useLayoutEffect:mb,useMemo:xb,useReducer:xp,useRef:fb,useState:function(){return xp(Us)},useDebugValue:yg,useDeferredValue:function(e,t){var n=qe();return be===null?bg(n,e,t):yb(n,be.memoizedState,e,t)},useTransition:function(){var e=xp(Us)[0],t=qe().memoizedState;return[typeof e=="boolean"?e:fc(e),t]},useSyncExternalStore:eb,useId:Eb,useHostTransitionStatus:Sg,useFormState:$_,useActionState:$_,useOptimistic:function(e,t){var n=qe();return be!==null?ob(n,be,e,t):(n.baseState=e,[e,n.queue.dispatch])},useMemoCache:vg,useCacheRefresh:Tb,useEffectEvent:db};function yp(e,t,n,i){t=e.memoizedState,n=n(i,t),n=n==null?t:Ae({},t,n),e.memoizedState=n,e.lanes===0&&(e.updateQueue.baseState=n)}var um={enqueueSetState:function(e,t,n){e=e._reactInternals;var i=ui(),s=ya(i);s.payload=t,n!=null&&(s.callback=n),t=ba(e,s,i),t!==null&&(Qn(t,e,i),Ol(t,e,i))},enqueueReplaceState:function(e,t,n){e=e._reactInternals;var i=ui(),s=ya(i);s.tag=1,s.payload=t,n!=null&&(s.callback=n),t=ba(e,s,i),t!==null&&(Qn(t,e,i),Ol(t,e,i))},enqueueForceUpdate:function(e,t){e=e._reactInternals;var n=ui(),i=ya(n);i.tag=2,t!=null&&(i.callback=t),t=ba(e,i,n),t!==null&&(Qn(t,e,n),Ol(t,e,n))}};function ex(e,t,n,i,s,a,r){return e=e.stateNode,typeof e.shouldComponentUpdate=="function"?e.shouldComponentUpdate(i,a,r):t.prototype&&t.prototype.isPureReactComponent?!ql(n,i)||!ql(s,a):!0}function nx(e,t,n,i){e=t.state,typeof t.componentWillReceiveProps=="function"&&t.componentWillReceiveProps(n,i),typeof t.UNSAFE_componentWillReceiveProps=="function"&&t.UNSAFE_componentWillReceiveProps(n,i),t.state!==e&&um.enqueueReplaceState(t,t.state,null)}function gr(e,t){var n=t;if("ref"in t){n={};for(var i in t)i!=="ref"&&(n[i]=t[i])}if(e=e.defaultProps){n===t&&(n=Ae({},n));for(var s in e)n[s]===void 0&&(n[s]=e[s])}return n}function Db(e){eh(e)}function Lb(e){console.error(e)}function Ub(e){eh(e)}function fh(e,t){try{var n=e.onUncaughtError;n(t.value,{componentStack:t.stack})}catch(i){setTimeout(function(){throw i})}}function ix(e,t,n){try{var i=e.onCaughtError;i(n.value,{componentStack:n.stack,errorBoundary:t.tag===1?t.stateNode:null})}catch(s){setTimeout(function(){throw s})}}function hm(e,t,n){return n=ya(n),n.tag=3,n.payload={element:null},n.callback=function(){fh(e,t)},n}function Ob(e){return e=ya(e),e.tag=3,e}function Ib(e,t,n,i){var s=n.type.getDerivedStateFromError;if(typeof s=="function"){var a=i.value;e.payload=function(){return s(a)},e.callback=function(){ix(t,n,i)}}var r=n.stateNode;r!==null&&typeof r.componentDidCatch=="function"&&(e.callback=function(){ix(t,n,i),typeof s!="function"&&(Ea===null?Ea=new Set([this]):Ea.add(this));var o=i.stack;this.componentDidCatch(i.value,{componentStack:o!==null?o:""})})}function Dw(e,t,n,i,s){if(n.flags|=32768,i!==null&&typeof i=="object"&&typeof i.then=="function"){if(t=n.alternate,t!==null&&hr(t,n,s,!0),n=yn.current,n!==null){switch(n.tag){case 31:case 13:case 19:return Tn===null?yh():n.alternate===null&&Xe===0&&(Xe=3),n.flags&=-257,n.flags|=65536,n.lanes=s,i===rh?n.flags|=16384:(t=n.updateQueue,t===null?n.updateQueue=new Set([i]):t.add(i),Ap(e,i,s)),!1;case 22:return n.flags|=65536,i===rh?n.flags|=16384:(t=n.updateQueue,t===null?(t={transitions:null,markerInstances:null,retryQueue:new Set([i])},n.updateQueue=t):(n=t.retryQueue,n===null?t.retryQueue=new Set([i]):n.add(i)),Ap(e,i,s)),!1}throw Error(tt(435,n.tag))}return Ap(e,i,s),yh(),!1}if(jt)return t=yn.current,t!==null?((t.flags&65536)===0&&(t.flags|=256),t.flags|=65536,t.lanes=s,i!==$p&&(e=Error(tt(422),{cause:i}),Zl(wi(e,n)))):(i!==$p&&(t=Error(tt(423),{cause:i}),Zl(wi(t,n))),e=e.current.alternate,e.flags|=65536,s&=-s,e.lanes|=s,i=wi(i,n),s=hm(e.stateNode,i,s),_p(e,s),Xe!==4&&(Xe=2)),!1;var a=Error(tt(520),{cause:i});if(a=wi(a,n),Gl===null?Gl=[a]:Gl.push(a),Xe!==4&&(Xe=2),t===null)return!0;i=wi(i,n),n=t;do{switch(n.tag){case 3:return n.flags|=65536,e=s&-s,n.lanes|=e,e=hm(n.stateNode,i,e),_p(n,e),!1;case 1:if(t=n.type,a=n.stateNode,(n.flags&128)===0&&(typeof t.getDerivedStateFromError=="function"||a!==null&&typeof a.componentDidCatch=="function"&&(Ea===null||!Ea.has(a))))return n.flags|=65536,s&=-s,n.lanes|=s,s=Ob(s),Ib(s,e,n,i),_p(n,s),!1;break;case 22:if(n.memoizedState!==null)return n.flags|=65536,!1}n=n.return}while(n!==null);return!1}var Eg=Error(tt(461)),Je=!1;function je(e,t,n,i){t.child=e===null?Ky(t,null,n,i):pr(t,e.child,n,i)}function sx(e,t,n,i,s){n=n.render;var a=t.ref;if("ref"in i){var r={};for(var o in i)o!=="ref"&&(r[o]=i[o])}else r=i;return fr(t),i=dg(e,t,n,r,a,s),o=pg(),e!==null&&!Je?(mg(e,t,s),Os(e,t,s)):(jt&&o&&Lh(t),t.flags|=1,je(e,t,i,s),t.child)}function ax(e,t,n,i,s){if(e===null){var a=n.type;return typeof a=="function"&&!sg(a)&&a.defaultProps===void 0&&n.compare===null?(t.tag=15,t.type=a,Pb(e,t,a,i,s)):(e=Iu(n.type,null,i,t,t.mode,s),e.ref=t.ref,e.return=t,t.child=e)}if(a=e.child,!wg(e,s)){var r=a.memoizedProps;if(n=n.compare,n=n!==null?n:ql,n(r,i)&&e.ref===t.ref)return Os(e,t,s)}return t.flags|=1,e=Cs(a,i),e.ref=t.ref,e.return=t,t.child=e}function Pb(e,t,n,i,s){if(e!==null){var a=e.memoizedProps;if(ql(a,i)&&e.ref===t.ref)if(Je=!1,t.pendingProps=i=a,wg(e,s))(e.flags&131072)!==0&&(Je=!0);else return t.lanes=e.lanes,Os(e,t,s)}return fm(e,t,n,i,s)}function Fb(e,t,n,i){var s=i.children,a=e!==null?e.memoizedState:null;if(e===null&&t.stateNode===null&&(t.stateNode={_visibility:1,_pendingMarkers:null,_retryCache:null,_transitions:null}),i.mode==="hidden"){if((t.flags&128)!==0){if(a=a!==null?a.baseLanes|n:n,e!==null){for(i=t.child=e.child,s=0;i!==null;)s=s|i.lanes|i.childLanes,i=i.sibling;i=s&~a}else i=0,t.child=null;return rx(e,t,a,n,i)}if((n&536870912)!==0)t.memoizedState={baseLanes:0,cachePool:null},e!==null&&Fu(t,a!==null?a.cachePool:null),a!==null?Z_(t,a):am(),jy(t);else return i=t.lanes=536870912,rx(e,t,a!==null?a.baseLanes|n:n,n,i)}else a!==null?(Fu(t,a.cachePool),Z_(t,a),Ma(),t.memoizedState=null):(e!==null&&Fu(t,null),am(),Ma());return je(e,t,s,n),t.child}function Bl(e,t){return e!==null&&e.tag===22||t.stateNode!==null||(t.stateNode={_visibility:1,_pendingMarkers:null,_retryCache:null,_transitions:null}),t.sibling}function rx(e,t,n,i,s){var a=og();return a=a===null?null:{parent:Ke._currentValue,pool:a},t.memoizedState={baseLanes:n,cachePool:a},e!==null&&Fu(t,null),am(),jy(t),e!==null&&hr(e,t,i,!0),t.childLanes=s,null}function Hu(e,t){return t=Bh({mode:t.mode,children:t.children},e.mode),t.ref=e.ref,e.child=t,t.return=e,t}function ox(e,t,n){return pr(t,e.child,null,n),e=Hu(t,t.pendingProps),e.flags|=2,si(t),t.memoizedState=null,e}function Lw(e,t,n){var i=t.pendingProps,s=(t.flags&128)!==0;if(t.flags&=-129,e===null){if(jt){if(i.mode==="hidden")return e=Hu(t,i),t.lanes=536870912,e.memoizedState={baseLanes:0,cachePool:null},Bl(null,e);if(rm(t),(e=De)?(e=FS(e,Ai),e=e!==null&&e.data==="&"?e:null,e!==null&&(t.memoizedState={dehydrated:e,treeContext:Ca!==null?{id:is,overflow:ss}:null,retryLane:536870912,hydrationErrors:null},n=Vy(e),n.return=t,t.child=n,cn=t,De=null)):e=null,e===null)throw Ra(t);return t.lanes=536870912,null}return Hu(t,i)}var a=e.memoizedState;if(a!==null){var r=a.dehydrated;if(rm(t),s)if(t.flags&256)t.flags&=-257,t=ox(e,t,n);else if(t.memoizedState!==null)t.child=e.child,t.flags|=128,t=null;else throw Error(tt(558));else if(Je||hr(e,t,n,!1),s=(n&e.childLanes)!==0,Je||s){if(Na.current===null){if(i=we,i!==null&&(r=dy(i,n),r!==0&&r!==a.retryLane))throw a.retryLane=r,br(e,r),Qn(i,e,r),Eg;yh()}t=ox(e,t,n)}else e=a.treeContext,De=Ci(r.nextSibling),cn=t,jt=!0,xa=null,Ai=!1,e!==null&&Xy(t,e),t=Hu(t,i),t.flags|=134221824;return t}return e=Cs(e.child,{mode:i.mode,children:i.children}),e.ref=t.ref,t.child=e,e.return=t,e}function kr(e,t){var n=t.ref;if(n===null)e!==null&&e.ref!==null&&(t.flags|=4194816);else{if(typeof n!="function"&&typeof n!="object")throw Error(tt(284));(e===null||e.ref!==n)&&(t.flags|=4194816)}}function fm(e,t,n,i,s){return fr(t),n=dg(e,t,n,i,void 0,s),i=pg(),e!==null&&!Je?(mg(e,t,s),Os(e,t,s)):(jt&&i&&Lh(t),t.flags|=1,je(e,t,n,s),t.child)}function lx(e,t,n,i,s,a){return fr(t),t.updateQueue=null,n=tb(t,i,n,s),$y(e),i=pg(),e!==null&&!Je?(mg(e,t,a),Os(e,t,a)):(jt&&i&&Lh(t),t.flags|=1,je(e,t,n,a),t.child)}function cx(e,t,n,i,s){if(fr(t),t.stateNode===null){var a=to,r=n.contextType;typeof r=="object"&&r!==null&&(a=gn(r)),a=new n(i,a),t.memoizedState=a.state!==null&&a.state!==void 0?a.state:null,a.updater=um,t.stateNode=a,a._reactInternals=t,a=t.stateNode,a.props=i,a.state=t.memoizedState,a.refs={},cg(t),r=n.contextType,a.context=typeof r=="object"&&r!==null?gn(r):to,a.state=t.memoizedState,r=n.getDerivedStateFromProps,typeof r=="function"&&(yp(t,n,r,i),a.state=t.memoizedState),typeof n.getDerivedStateFromProps=="function"||typeof a.getSnapshotBeforeUpdate=="function"||typeof a.UNSAFE_componentWillMount!="function"&&typeof a.componentWillMount!="function"||(r=a.state,typeof a.componentWillMount=="function"&&a.componentWillMount(),typeof a.UNSAFE_componentWillMount=="function"&&a.UNSAFE_componentWillMount(),r!==a.state&&um.enqueueReplaceState(a,a.state,null),Pl(t,i,a,s),Il(),a.state=t.memoizedState),typeof a.componentDidMount=="function"&&(t.flags|=4194308),i=!0}else if(e===null){a=t.stateNode;var o=t.memoizedProps,l=gr(n,o);a.props=l;var c=a.context,f=n.contextType;r=to,typeof f=="object"&&f!==null&&(r=gn(f));var p=n.getDerivedStateFromProps;f=typeof p=="function"||typeof a.getSnapshotBeforeUpdate=="function",o=t.pendingProps!==o,f||typeof a.UNSAFE_componentWillReceiveProps!="function"&&typeof a.componentWillReceiveProps!="function"||(o||c!==r)&&nx(t,a,i,r),ua=!1;var h=t.memoizedState;a.state=h,Pl(t,i,a,s),Il(),c=t.memoizedState,o||h!==c||ua?(typeof p=="function"&&(yp(t,n,p,i),c=t.memoizedState),(l=ua||ex(t,n,l,i,h,c,r))?(f||typeof a.UNSAFE_componentWillMount!="function"&&typeof a.componentWillMount!="function"||(typeof a.componentWillMount=="function"&&a.componentWillMount(),typeof a.UNSAFE_componentWillMount=="function"&&a.UNSAFE_componentWillMount()),typeof a.componentDidMount=="function"&&(t.flags|=4194308)):(typeof a.componentDidMount=="function"&&(t.flags|=4194308),t.memoizedProps=i,t.memoizedState=c),a.props=i,a.state=c,a.context=r,i=l):(typeof a.componentDidMount=="function"&&(t.flags|=4194308),i=!1)}else{a=t.stateNode,im(e,t),r=t.memoizedProps,f=gr(n,r),a.props=f,p=t.pendingProps,h=a.context,c=n.contextType,l=to,typeof c=="object"&&c!==null&&(l=gn(c)),o=n.getDerivedStateFromProps,(c=typeof o=="function"||typeof a.getSnapshotBeforeUpdate=="function")||typeof a.UNSAFE_componentWillReceiveProps!="function"&&typeof a.componentWillReceiveProps!="function"||(r!==p||h!==l)&&nx(t,a,i,l),ua=!1,h=t.memoizedState,a.state=h,Pl(t,i,a,s),Il();var d=t.memoizedState;r!==p||h!==d||ua||e!==null&&e.dependencies!==null&&ah(e.dependencies)?(typeof o=="function"&&(yp(t,n,o,i),d=t.memoizedState),(f=ua||ex(t,n,f,i,h,d,l)||e!==null&&e.dependencies!==null&&ah(e.dependencies))?(c||typeof a.UNSAFE_componentWillUpdate!="function"&&typeof a.componentWillUpdate!="function"||(typeof a.componentWillUpdate=="function"&&a.componentWillUpdate(i,d,l),typeof a.UNSAFE_componentWillUpdate=="function"&&a.UNSAFE_componentWillUpdate(i,d,l)),typeof a.componentDidUpdate=="function"&&(t.flags|=4),typeof a.getSnapshotBeforeUpdate=="function"&&(t.flags|=1024)):(typeof a.componentDidUpdate!="function"||r===e.memoizedProps&&h===e.memoizedState||(t.flags|=4),typeof a.getSnapshotBeforeUpdate!="function"||r===e.memoizedProps&&h===e.memoizedState||(t.flags|=1024),t.memoizedProps=i,t.memoizedState=d),a.props=i,a.state=d,a.context=l,i=f):(typeof a.componentDidUpdate!="function"||r===e.memoizedProps&&h===e.memoizedState||(t.flags|=4),typeof a.getSnapshotBeforeUpdate!="function"||r===e.memoizedProps&&h===e.memoizedState||(t.flags|=1024),i=!1)}return a=i,kr(e,t),i=(t.flags&128)!==0,a||i?(a=t.stateNode,n=i&&typeof n.getDerivedStateFromError!="function"?null:a.render(),t.flags|=1,e!==null&&i?(t.child=pr(t,e.child,null,s),t.child=pr(t,null,n,s)):je(e,t,n,s),t.memoizedState=a.state,e=t.child):e=Os(e,t,s),e}function ux(e,t,n,i){return ur(),t.flags|=256,je(e,t,n,i),t.child}var dm={dehydrated:null,treeContext:null,retryLane:0,hydrationErrors:null};function pm(e){return{baseLanes:e,cachePool:qy()}}function mm(e,t,n){return e=e!==null?e.childLanes&~n:0,t&&(e|=ri),e}function Bb(e,t,n){var i=t.pendingProps,s=!1,a=(t.flags&128)!==0,r;if((r=a)||(r=e!==null&&e.memoizedState===null?!1:(_n.current&2)!==0),r&&(s=!0,t.flags&=-129),r=(t.flags&32)!==0,t.flags&=-33,e===null){if(jt){if(s?Sa(t):Ma(),(e=De)?(e=FS(e,Ai),e=e!==null&&e.data!=="&"?e:null,e!==null&&(t.memoizedState={dehydrated:e,treeContext:Ca!==null?{id:is,overflow:ss}:null,retryLane:536870912,hydrationErrors:null},n=Vy(e),n.return=t,t.child=n,cn=t,De=null)):e=null,e===null)throw Ra(t);return Bg(e)?t.lanes=32:t.lanes=536870912,null}return a=i.children,i=i.fallback,s?(Ma(),s=t.mode,a=Bh({mode:"hidden",children:a},s),i=rr(i,s,n,null),a.return=t,i.return=t,a.sibling=i,t.child=a,i=t.child,i.memoizedState=pm(n),i.childLanes=mm(e,r,n),t.memoizedState=dm,Bl(null,i)):(Sa(t),Tg(t,a))}var o=e.memoizedState;if(o!==null){var l=o.dehydrated;if(l!==null)return Uw(e,t,a,r,i,l,o,n)}return s?(Ma(),s=i.fallback,a=t.mode,o=e.child,l=o.sibling,i=Cs(o,{mode:"hidden",children:i.children}),i.subtreeFlags=o.subtreeFlags&1206910976,l!==null?s=Cs(l,s):(s=rr(s,a,n,null),s.flags|=2),s.return=t,i.return=t,i.sibling=s,t.child=i,Bl(null,i),i=t.child,s=e.child.memoizedState,s===null?s=pm(n):(a=s.cachePool,a!==null?(o=Ke._currentValue,a=a.parent!==o?{parent:o,pool:o}:a):a=qy(),s={baseLanes:s.baseLanes|n,cachePool:a}),i.memoizedState=s,i.childLanes=mm(e,r,n),t.memoizedState=dm,Bl(e.child,i)):(Sa(t),n=e.child,e=n.sibling,n=Cs(n,{mode:"visible",children:i.children}),n.return=t,n.sibling=null,e!==null&&(r=t.deletions,r===null?(t.deletions=[e],t.flags|=16):r.push(e)),t.child=n,t.memoizedState=null,n)}function Tg(e,t){return t=Bh({mode:"visible",children:t},e.mode),t.return=e,e.child=t}function Bh(e,t){return e=Jn(22,e,null,t),e.lanes=0,e}function bu(e,t,n){return pr(t,e.child,null,n),e=Tg(t,t.pendingProps.children),e.flags|=2,t.memoizedState=null,e}function Uw(e,t,n,i,s,a,r,o){if(n)return t.flags&256?(Sa(t),t.flags&=-257,bu(e,t,o)):t.memoizedState!==null?(Ma(),t.child=e.child,t.flags|=128,null):(Ma(),a=s.fallback,r=t.mode,s=Bh({mode:"visible",children:s.children},r),a=rr(a,r,o,null),a.flags|=2,s.return=t,a.return=t,s.sibling=a,t.child=s,pr(t,e.child,null,o),s=t.child,s.memoizedState=pm(o),s.childLanes=mm(e,i,o),t.memoizedState=dm,Bl(null,s));if(Sa(t),Bg(a)){if(i=a.nextSibling&&a.nextSibling.dataset,i)var l=i.dgst;return i=l,i!==""&&(s=Error(tt(419)),s.stack="",s.digest=i,Zl({value:s,source:null,stack:null})),bu(e,t,o)}if(Je||hr(e,t,o,!1),i=(o&e.childLanes)!==0,Je||i){if(Na.current!==null)return bu(e,t,o);if(i=we,i!==null&&(s=dy(i,o),s!==0&&s!==r.retryLane))throw r.retryLane=s,br(e,s),Qn(i,e,s),Eg;return Hm(a)||yh(),bu(e,t,o)}return Hm(a)?(t.flags|=192,t.child=e.child,null):(e=r.treeContext,De=Ci(a.nextSibling),cn=t,jt=!0,xa=null,Ai=!1,e!==null&&Xy(t,e),t=Tg(t,s.children),t.flags|=134221824,t)}function hx(e,t,n){e.lanes|=t;var i=e.alternate;i!==null&&(i.lanes|=t),Pu(e.return,t,n)}function fx(e){for(var t=null;e!==null;){var n=e.alternate;n!==null&&lh(n)===null&&(t=e),e=e.sibling}return t}function Su(e,t,n,i,s,a){var r=e.memoizedState;r===null?e.memoizedState={isBackwards:t,rendering:null,renderingStartTime:0,last:i,tail:n,tailMode:s,treeForkCount:a}:(r.isBackwards=t,r.rendering=null,r.renderingStartTime=0,r.last=i,r.tail=n,r.tailMode=s,r.treeForkCount=a)}function bp(e){var t=e.child;for(e.child=null;t!==null;){var n=t.sibling;t.sibling=e.child,e.child=t,t=n}}function gm(e,t,n){var i=t.pendingProps,s=i.revealOrder,a=i.tail;i=i.children;var r=_n.current;if(t.flags&128)return Jl(t,r),null;var o=(r&2)!==0;if(o?(r=r&1|2,t.flags|=128):r&=1,Jl(t,r),s==="backwards"&&e!==null?(bp(e),je(e,t,i,n),bp(e)):je(e,t,i,n),i=jt?Yl:0,!o&&e!==null&&(e.flags&128)!==0)t:for(e=t.child;e!==null;){if(e.tag===13)e.memoizedState!==null&&hx(e,n,t);else if(e.tag===19)hx(e,n,t);else if(e.child!==null){e.child.return=e,e=e.child;continue}if(e===t)break t;for(;e.sibling===null;){if(e.return===null||e.return===t)break t;e=e.return}e.sibling.return=e.return,e=e.sibling}switch(s){case"backwards":n=fx(t.child),n===null?(s=t.child,t.child=null):(s=n.sibling,n.sibling=null,bp(t)),Su(t,!0,s,null,a,i);break;case"unstable_legacy-backwards":for(n=null,s=t.child,t.child=null;s!==null;){if(e=s.alternate,e!==null&&lh(e)===null){t.child=s;break}e=s.sibling,s.sibling=n,n=s,s=e}Su(t,!0,n,null,a,i);break;case"together":Su(t,!1,null,null,void 0,i);break;case"independent":t.memoizedState=null;break;default:n=fx(t.child),n===null?(s=t.child,t.child=null):(s=n.sibling,n.sibling=null),Su(t,!1,s,n,a,i)}return t.child}function dx(e,t,n){var i=t.pendingProps;return pa(t,t.type,i.value),je(e,t,i.children,n),t.child}function Os(e,t,n){if(e!==null&&(t.dependencies=e.dependencies),La|=t.lanes,(n&t.childLanes)===0)if(e!==null){if(hr(e,t,n,!1),(n&t.childLanes)===0)return null}else return null;if(e!==null&&t.child!==e.child)throw Error(tt(153));if(t.child!==null){for(e=t.child,n=Cs(e,e.pendingProps),t.child=n,n.return=t;e.sibling!==null;)e=e.sibling,n=n.sibling=Cs(e,e.pendingProps),n.return=t;n.sibling=null}return t.child}function wg(e,t){return(e.lanes&t)!==0?!0:(e=e.dependencies,!!(e!==null&&ah(e)))}function Ow(e,t,n){switch(t.tag){case 3:Qu(t,t.stateNode.containerInfo),pa(t,Ke,e.memoizedState.cache),ur();break;case 27:case 5:kp(t);break;case 4:Qu(t,t.stateNode.containerInfo);break;case 10:pa(t,t.type,t.memoizedProps.value);break;case 31:if(t.memoizedState!==null)return t.flags|=128,rm(t),null;break;case 13:var i=t.memoizedState;if(i!==null){if(i.dehydrated!==null)return Sa(t),t.flags|=128,null;i=hr(e,t,n,!1);var s=t.child.childLanes;return i||(n&s)!==0?Bb(e,t,n):(Sa(t),e=Os(e,t,n),e!==null?e.sibling:null)}Sa(t);break;case 19:if(t.flags&128)return gm(e,t,n);if(s=(e.flags&128)!==0,i=(n&t.childLanes)!==0,i||(hr(e,t,n,!1),i=(n&t.childLanes)!==0),s){if(i)return gm(e,t,n);t.flags|=128}if(s=t.memoizedState,s!==null&&(s.rendering=null,s.tail=null,s.lastEffect=null),Jl(t,_n.current),i)break;return null;case 22:return t.lanes=0,Fb(e,t,n,t.pendingProps);case 24:pa(t,Ke,e.memoizedState.cache)}return Os(e,t,n)}function zb(e,t,n){if(e!==null)if(e.memoizedProps!==t.pendingProps)Je=!0;else{if(!wg(e,n)&&(t.flags&128)===0)return Je=!1,Ow(e,t,n);Je=(e.flags&131072)!==0}else Je=!1,jt&&(t.flags&1048576)!==0&&ky(t,Yl,t.index);switch(t.lanes=0,t.tag){case 16:t:{var i=t.pendingProps;if(e=er(t.elementType),t.type=e,typeof e=="function")sg(e)?(i=gr(e,i),t.tag=1,t=cx(null,t,e,i,n)):(t.tag=0,t=fm(null,t,e,i,n));else{if(e!=null){var s=e.$$typeof;if(s===Wm){t.tag=11,t=sx(null,t,e,i,n);break t}else if(s===qm){t.tag=14,t=ax(null,t,e,i,n);break t}else if(s===es){t.tag=10,t.type=e,t=dx(null,t,n);break t}}throw t=Gp(e)||e,Error(tt(306,t,""))}}return t;case 0:return fm(e,t,t.type,t.pendingProps,n);case 1:return i=t.type,s=gr(i,t.pendingProps),cx(e,t,i,s,n);case 3:t:{if(Qu(t,t.stateNode.containerInfo),e===null)throw Error(tt(387));i=t.pendingProps;var a=t.memoizedState;s=a.element,im(e,t),Pl(t,i,null,n);var r=t.memoizedState;if(i=r.cache,pa(t,Ke,i),i!==a.cache&&em(t,[Ke],n,!0),Il(),i=r.element,a.isDehydrated)if(a={element:i,isDehydrated:!1,cache:r.cache},t.updateQueue.baseState=a,t.memoizedState=a,t.flags&256){t=ux(e,t,i,n);break t}else if(i!==s){s=wi(Error(tt(424)),t),Zl(s),t=ux(e,t,i,n);break t}else for(e=t.stateNode.containerInfo,e.nodeType===9?e=e.body:e=e.nodeName==="HTML"?e.ownerDocument.body:e,De=Ci(e.firstChild),cn=t,jt=!0,xa=null,Ai=!0,n=Ky(t,null,i,n),t.child=n;n;)n.flags=n.flags&-3|134221824,n=n.sibling;else{if(ur(),i===s){t=Os(e,t,n);break t}je(e,t,i,n)}t=t.child}return t;case 26:return kr(e,t),e===null?(n=Hx(t.type,null,t.pendingProps,null))?t.memoizedState=n:jt||(t.stateNode=CS(t.type,t.pendingProps,_a.current,t)):t.memoizedState=Hx(t.type,e.memoizedProps,t.pendingProps,e.memoizedState),null;case 27:return kp(t),e===null&&jt&&(i=t.stateNode=BS(t.type,t.pendingProps,_a.current),cn=t,Ai=!0,s=De,Oa(t.type)?(Gm=s,De=Ci(i.firstChild)):De=s),je(e,t,t.pendingProps.children,n),kr(e,t),e===null&&(t.flags|=4194304),t.child;case 5:return e===null&&jt&&((s=i=De)&&(i=wA(i,t.type,t.pendingProps,Ai),i!==null?(t.stateNode=i,cn=t,De=Ci(i.firstChild),Ai=!1,s=!0):s=!1),s||Ra(t)),kp(t),s=t.type,a=t.pendingProps,r=e!==null?e.memoizedProps:null,i=a.children,Fm(s,a)?i=null:r!==null&&Fm(s,r)&&(t.flags|=32),t.memoizedState!==null&&(s=dg(e,t,Mw,null,null,n),To._currentValue=s),kr(e,t),je(e,t,i,n),t.child;case 6:return e===null&&jt&&((e=n=De)&&(n=AA(n,t.pendingProps,Ai),n!==null?(t.stateNode=n,cn=t,De=null,e=!0):e=!1),e||Ra(t)),null;case 13:return Bb(e,t,n);case 4:return Qu(t,t.stateNode.containerInfo),i=t.pendingProps,e===null?t.child=pr(t,null,i,n):je(e,t,i,n),t.child;case 11:return sx(e,t,t.type,t.pendingProps,n);case 7:return i=t.pendingProps,kr(e,t),je(e,t,i,n),t.child;case 8:return je(e,t,t.pendingProps.children,n),t.child;case 12:return je(e,t,t.pendingProps.children,n),t.child;case 10:return dx(e,t,n);case 9:return s=t.type._context,i=t.pendingProps.children,fr(t),s=gn(s),i=i(s),t.flags|=1,je(e,t,i,n),t.child;case 14:return ax(e,t,t.type,t.pendingProps,n);case 15:return Pb(e,t,t.type,t.pendingProps,n);case 19:return gm(e,t,n);case 31:return Lw(e,t,n);case 22:return Fb(e,t,n,t.pendingProps);case 24:return fr(t),i=gn(Ke),e===null?(s=og(),s===null&&(s=we,a=rg(),s.pooledCache=a,a.refCount++,a!==null&&(s.pooledCacheLanes|=n),s=a),t.memoizedState={parent:i,cache:s},cg(t),pa(t,Ke,s)):((e.lanes&n)!==0&&(im(e,t),Pl(t,null,null,n),Il()),s=e.memoizedState,a=t.memoizedState,s.parent!==i?(s={parent:i,cache:i},t.memoizedState=s,t.lanes===0&&(t.memoizedState=t.updateQueue.baseState=s),pa(t,Ke,i)):(i=a.cache,pa(t,Ke,i),i!==s.cache&&em(t,[Ke],n,!0))),je(e,t,t.pendingProps.children,n),t.child;case 30:return t.stateNode===null&&(t.stateNode={autoName:null,paired:null,clones:null,ref:null}),i=t.pendingProps,i.name!=null&&i.name!=="auto"?t.flags|=e===null?18882560:18874368:jt&&Lh(t),e!==null&&e.memoizedProps.name!==i.name?t.flags|=4194816:kr(e,t),je(e,t,i.children,n),t.child;case 29:throw t.pendingProps}throw Error(tt(156,t.tag))}function Ts(e){e.flags|=4}function Sp(e,t,n,i,s){var a;if((a=(e.mode&32)!==0)&&(a=n===null?kx(t,i):kx(t,i)&&(i.src!==n.src||i.srcSet!==n.srcSet)),a){if(e.flags|=16777216,(s&335544128)===s)if(e.stateNode.complete)e.flags|=8192;else if(pS())e.flags|=8192;else throw lr=rh,lg}else e.flags&=-16777217}function px(e,t){if(t.type!=="stylesheet"||(t.state.loading&4)!==0)e.flags&=-16777217;else if(e.flags|=16777216,!VS(t))if(pS())e.flags|=8192;else throw lr=rh,lg}function Mu(e,t){t!==null&&(e.flags|=4),e.flags&16384&&(t=e.tag!==22?uy():536870912,e.lanes|=t,xo|=t)}function bl(e,t){if(!jt)switch(e.tailMode){case"visible":break;case"collapsed":for(var n=e.tail,i=null;n!==null;)n.alternate!==null&&(i=n),n=n.sibling;i===null?t||e.tail===null?e.tail=null:e.tail.sibling=null:i.sibling=null;break;default:for(t=e.tail,n=null;t!==null;)t.alternate!==null&&(n=t),t=t.sibling;n===null?e.tail=null:n.sibling=null}}function Ne(e){var t=e.alternate!==null&&e.alternate.child===e.child,n=0,i=0;if(t)for(var s=e.child;s!==null;)n|=s.lanes|s.childLanes,i|=s.subtreeFlags&1206910976,i|=s.flags&1206910976,s.return=e,s=s.sibling;else for(s=e.child;s!==null;)n|=s.lanes|s.childLanes,i|=s.subtreeFlags,i|=s.flags,s.return=e,s=s.sibling;return e.subtreeFlags|=i,e.childLanes=n,t}function Iw(e,t,n){var i=t.pendingProps;switch(ag(t),t.tag){case 16:case 15:case 0:case 11:case 7:case 8:case 12:case 9:case 14:return Ne(t),null;case 1:return Ne(t),null;case 3:return n=t.stateNode,i=null,e!==null&&(i=e.memoizedState.cache),t.memoizedState.cache!==i&&(t.flags|=2048),Rs(Ke),mo(),n.pendingContext&&(n.context=n.pendingContext,n.pendingContext=null),(e===null||e.child===null)&&(Gr(t)?Ts(t):e===null||e.memoizedState.isDehydrated&&(t.flags&256)===0||(t.flags|=1024,vp())),Ne(t),null;case 26:var s=t.type,a=t.memoizedState;return e===null?(Ts(t),a!==null?(Ne(t),px(t,a)):(Ne(t),Sp(t,s,null,i,n))):a?a!==e.memoizedState?(Ts(t),Ne(t),px(t,a)):(Ne(t),t.flags&=-16777217):(e=e.memoizedProps,e!==i&&Ts(t),Ne(t),Sp(t,s,e,i,n)),null;case 27:if(ju(t),n=_a.current,s=t.type,e!==null&&t.stateNode!=null)e.memoizedProps!==i&&Ts(t);else{if(!i){if(t.stateNode===null)throw Error(tt(166));return Ne(t),t.subtreeFlags&=-33554433,null}e=as.current,Gr(t)?G_(t,e):(e=BS(s,i,n),t.stateNode=e,Ts(t))}return Ne(t),t.subtreeFlags&=-33554433,null;case 5:if(ju(t),s=t.type,e!==null&&t.stateNode!=null)e.memoizedProps!==i&&Ts(t);else{if(!i){if(t.stateNode===null)throw Error(tt(166));return Ne(t),t.subtreeFlags&=-33554433,null}if(a=as.current,Gr(t))G_(t,a);else{var r=tc(_a.current);switch(a){case 1:a=r.createElementNS("http://www.w3.org/2000/svg",s);break;case 2:a=r.createElementNS("http://www.w3.org/1998/Math/MathML",s);break;default:switch(s){case"svg":a=r.createElementNS("http://www.w3.org/2000/svg",s);break;case"math":a=r.createElementNS("http://www.w3.org/1998/Math/MathML",s);break;case"script":a=r.createElement("div"),a.innerHTML="<script><\/script>",a=a.removeChild(a.firstChild);break;case"select":a=typeof i.is=="string"?r.createElement("select",{is:i.is}):r.createElement("select"),i.multiple?a.multiple=!0:i.size&&(a.size=i.size);break;default:a=typeof i.is=="string"?r.createElement(s,{is:i.is}):r.createElement(s)}}a[mn]=t,a[$n]=i;t:for(r=t.child;r!==null;){if(r.tag===5||r.tag===6)a.appendChild(r.stateNode);else if(r.tag!==4&&r.tag!==27&&r.child!==null){r.child.return=r,r=r.child;continue}if(r===t)break t;for(;r.sibling===null;){if(r.return===null||r.return===t)break t;r=r.return}r.sibling.return=r.return,r=r.sibling}t.stateNode=a;t:switch(xn(a,s,i),s){case"button":case"input":case"select":case"textarea":i=!!i.autoFocus;break t;case"img":i=!0;break t;default:i=!1}i&&Ts(t)}}return Ne(t),t.subtreeFlags&=-33554433,Sp(t,t.type,e===null?null:e.memoizedProps,t.pendingProps,n),null;case 6:if(e&&t.stateNode!=null)e.memoizedProps!==i&&Ts(t);else{if(typeof i!="string"&&t.stateNode===null)throw Error(tt(166));if(e=_a.current,Gr(t)){if(e=t.stateNode,n=t.memoizedProps,i=null,s=cn,s!==null)switch(s.tag){case 27:case 5:i=s.memoizedProps}e[mn]=t,e=!!(e.nodeValue===n||i!==null&&i.suppressHydrationWarning===!0||wS(e.nodeValue,n)),e||Ra(t,!0)}else e=tc(e).createTextNode(i),e[mn]=t,t.stateNode=e}return Ne(t),null;case 31:if(n=t.memoizedState,e===null||e.memoizedState!==null){if(i=Gr(t),n!==null){if(e===null){if(!i)throw Error(tt(318));if(e=t.memoizedState,e=e!==null?e.dehydrated:null,!e)throw Error(tt(557));e[mn]=t}else ur(),(t.flags&128)===0&&(t.memoizedState=null),t.flags|=4;Ne(t),e=!1}else n=vp(),e!==null&&e.memoizedState!==null&&(e.memoizedState.hydrationErrors=n),e=!0;if(!e)return t.flags&256?(si(t),t):(si(t),null);if((t.flags&128)!==0)throw Error(tt(558))}return Ne(t),null;case 13:if(i=t.memoizedState,e===null||e.memoizedState!==null&&e.memoizedState.dehydrated!==null){if(s=Gr(t),i!==null&&i.dehydrated!==null){if(e===null){if(!s)throw Error(tt(318));if(s=t.memoizedState,s=s!==null?s.dehydrated:null,!s)throw Error(tt(317));s[mn]=t}else ur(),(t.flags&128)===0&&(t.memoizedState=null),t.flags|=4;Ne(t),s=!1}else s=vp(),e!==null&&e.memoizedState!==null&&(e.memoizedState.hydrationErrors=s),s=!0;if(!s)return t.flags&256?(si(t),t):(si(t),null)}return si(t),(t.flags&128)!==0?(t.lanes=n,t):(n=i!==null,e=e!==null&&e.memoizedState!==null,n&&(i=t.child,s=null,i.alternate!==null&&i.alternate.memoizedState!==null&&i.alternate.memoizedState.cachePool!==null&&(s=i.alternate.memoizedState.cachePool.pool),a=null,i.memoizedState!==null&&i.memoizedState.cachePool!==null&&(a=i.memoizedState.cachePool.pool),a!==s&&(i.flags|=2048)),n!==e&&n&&(t.child.flags|=8192),Mu(t,t.updateQueue),Ne(t),null);case 4:return mo(),e===null&&Ig(t.stateNode.containerInfo),t.flags|=67108864,Ne(t),null;case 10:return Rs(t.type),Ne(t),null;case 19:if(hg(t),i=t.memoizedState,i===null)return Ne(t),null;if(s=(t.flags&128)!==0,a=i.rendering,a===null)if(s)bl(i,!1);else{if(Xe!==0||e!==null&&(e.flags&128)!==0)for(e=t.child;e!==null;){if(a=lh(e),a!==null){for(t.flags|=128,bl(i,!1),e=a.updateQueue,t.updateQueue=e,Mu(t,e),t.subtreeFlags=0,e=n,n=t.child;n!==null;)Gy(n,e),n=n.sibling;return Jl(t,_n.current&1|2),jt&&ws(t,i.treeForkCount),t.child}e=e.sibling}i.tail!==null&&oi()>_h&&(t.flags|=128,s=!0,bl(i,!1),t.lanes=4194304)}else{if(!s)if(e=lh(a),e!==null){if(t.flags|=128,s=!0,e=e.updateQueue,t.updateQueue=e,Mu(t,e),bl(i,!0),i.tail===null&&i.tailMode!=="collapsed"&&i.tailMode!=="visible"&&!a.alternate&&!jt)return Ne(t),null}else 2*oi()-i.renderingStartTime>_h&&n!==536870912&&(t.flags|=128,s=!0,bl(i,!1),t.lanes=4194304);i.isBackwards?(a.sibling=t.child,t.child=a):(e=i.last,e!==null?e.sibling=a:t.child=a,i.last=a)}if(i.tail!==null){e=i.tail;t:{for(n=e;n!==null;){if(n.alternate!==null){n=!1;break t}n=n.sibling}n=!0}return i.rendering=e,i.tail=e.sibling,i.renderingStartTime=oi(),e.sibling=null,a=_n.current,a=s?a&1|2:a&1,i.tailMode==="visible"||i.tailMode==="collapsed"||!n||jt?Jl(t,a):(n=a,Le(yn,t),Le(_n,n),Tn===null&&(Tn=t)),jt&&ws(t,i.treeForkCount),e}return Ne(t),null;case 22:case 23:return si(t),ug(),i=t.memoizedState!==null,e!==null?e.memoizedState!==null!==i&&(t.flags|=8192):i&&(t.flags|=8192),i?(n&536870912)!==0&&(t.flags&128)===0&&(Ne(t),t.subtreeFlags&6&&(t.flags|=8192)):Ne(t),n=t.updateQueue,n!==null&&Mu(t,n.retryQueue),n=null,e!==null&&e.memoizedState!==null&&e.memoizedState.cachePool!==null&&(n=e.memoizedState.cachePool.pool),i=null,t.memoizedState!==null&&t.memoizedState.cachePool!==null&&(i=t.memoizedState.cachePool.pool),i!==n&&(t.flags|=2048),e!==null&&vn(or),null;case 24:return n=null,e!==null&&(n=e.memoizedState.cache),t.memoizedState.cache!==n&&(t.flags|=2048),Rs(Ke),Ne(t),null;case 25:return null;case 30:return t.flags|=33554432,Ne(t),null}throw Error(tt(156,t.tag))}function Pw(e,t){switch(ag(t),t.tag){case 1:return e=t.flags,e&65536?(t.flags=e&-65537|128,t):null;case 3:return Rs(Ke),mo(),e=t.flags,(e&65536)!==0&&(e&128)===0?(t.flags=e&-65537|128,t):null;case 26:case 27:case 5:return ju(t),null;case 31:if(t.memoizedState!==null){if(si(t),t.alternate===null)throw Error(tt(340));ur()}return e=t.flags,e&65536?(t.flags=e&-65537|128,t):null;case 13:if(si(t),e=t.memoizedState,e!==null&&e.dehydrated!==null){if(t.alternate===null)throw Error(tt(340));ur()}return e=t.flags,e&65536?(t.flags=e&-65537|128,t):null;case 19:return hg(t),e=t.flags,e&65536?(t.flags=e&-65537|128,e=t.memoizedState,e!==null&&(e.rendering=null,e.tail=null),t.flags|=4,t):null;case 4:return mo(),null;case 10:return Rs(t.type),null;case 22:case 23:return si(t),ug(),e!==null&&vn(or),e=t.flags,e&65536?(t.flags=e&-65537|128,t):null;case 24:return Rs(Ke),null;case 25:return null;default:return null}}function Hb(e,t){switch(ag(t),t.tag){case 3:Rs(Ke),mo();break;case 26:case 27:case 5:ju(t);break;case 4:mo();break;case 31:t.memoizedState!==null&&si(t);break;case 13:si(t);break;case 19:hg(t);break;case 10:Rs(t.type);break;case 22:case 23:si(t),ug(),e!==null&&vn(or);break;case 24:Rs(Ke)}}function dc(e,t){try{var n=t.updateQueue,i=n!==null?n.lastEffect:null;if(i!==null){var s=i.next;n=s;do{if((n.tag&e)===e){i=void 0;var a=n.create,r=n.inst;i=a(),r.destroy=i}n=n.next}while(n!==s)}}catch(o){xe(t,t.return,o)}}function Da(e,t,n){try{var i=t.updateQueue,s=i!==null?i.lastEffect:null;if(s!==null){var a=s.next;i=a;do{if((i.tag&e)===e){var r=i.inst,o=r.destroy;if(o!==void 0){r.destroy=void 0,s=t;var l=n,c=o;try{c()}catch(f){xe(s,l,f)}}}i=i.next}while(i!==a)}}catch(f){xe(t,t.return,f)}}function Gb(e){var t=e.updateQueue;if(t!==null){var n=e.stateNode;try{Qy(t,n)}catch(i){xe(e,e.return,i)}}}function Vb(e,t,n){n.props=gr(e.type,e.memoizedProps),n.state=e.memoizedState;try{n.componentWillUnmount()}catch(i){xe(e,t,i)}}function $i(e,t){try{var n=e.ref;if(n!==null){switch(e.tag){case 26:case 27:case 5:var i=e.stateNode;break;case 30:var s=e.stateNode,a=Ds(e.memoizedProps,s);(s.ref===null||s.ref.name!==a)&&(s.ref=LS(a)),i=s.ref;break;case 7:if(e.stateNode===null){var r=new fi(e);jn(e.child,!1,EA,r,void 0,void 0),e.stateNode=r}i=e.stateNode;break;default:i=e.stateNode}typeof n=="function"?e.refCleanup=n(i):n.current=i}}catch(o){xe(e,t,o)}}function pn(e,t){var n=e.ref,i=e.refCleanup;if(n!==null)if(typeof i=="function")try{i()}catch(s){xe(e,t,s)}finally{e.refCleanup=null,e=e.alternate,e!=null&&(e.refCleanup=null)}else if(typeof n=="function")try{n(null)}catch(s){xe(e,t,s)}else n.current=null}function dh(e,t){if((e.tag===5||e.tag===27||e.tag===6)&&e.alternate===null&&t!==null)for(var n=0;n<t.length;n++)PS(e.stateNode,t[n])}function mx(e){for(var t=e.return;t!==null&&(Cg(t)&&PS(e.stateNode,t.stateNode),!Ag(t));)t=t.return}function zl(e){for(var t=e.return;t!==null&&(Cg(t)&&TA(e.stateNode,t.stateNode),!Ag(t));)t=t.return}function Ag(e){return e.tag===5||e.tag===3||e.tag===27}function Cg(e){return e&&e.tag===7&&e.stateNode!==null}function vm(e){var t=e.type,n=e.memoizedProps,i=e.stateNode;try{t:switch(t){case"button":case"input":case"select":case"textarea":n.autoFocus&&i.focus();break t;case"img":n.src?i.src=n.src:n.srcSet&&(i.srcset=n.srcSet)}}catch(s){xe(e,e.return,s)}}function Mp(e,t,n){try{var i=e.stateNode;rA(i,e.type,n,t),i[$n]=t}catch(s){xe(e,e.return,s)}}function kb(e){return e.tag===5||e.tag===3||e.tag===26||e.tag===27&&Oa(e.type)||e.tag===4}function Ep(e){t:for(;;){for(;e.sibling===null;){if(e.return===null||kb(e.return))return null;e=e.return}for(e.sibling.return=e.return,e=e.sibling;e.tag!==5&&e.tag!==6&&e.tag!==18;){if(e.tag===27&&Oa(e.type)||e.flags&2||e.child===null||e.tag===4)continue t;e.child.return=e,e=e.child}if(!(e.flags&2))return e.stateNode}}function _m(e,t,n,i){var s=e.tag;if(s===5||s===6)s=e.stateNode,t?(n.nodeType===9?n.body:n.nodeName==="HTML"?n.ownerDocument.body:n).insertBefore(s,t):(t=n.nodeType===9?n.body:n.nodeName==="HTML"?n.ownerDocument.body:n,t.appendChild(s),n=n._reactRootContainer,n!=null||t.onclick!==null||(t.onclick=ns)),dh(e,i),ue=!0;else if(s!==4&&(s===27&&(dh(e,i),i=null,Oa(e.type)&&(n=e.stateNode,t=null)),e=e.child,e!==null))for(_m(e,t,n,i),e=e.sibling;e!==null;)_m(e,t,n,i),e=e.sibling}function ph(e,t,n,i){var s=e.tag;if(s===5||s===6)s=e.stateNode,t?n.insertBefore(s,t):n.appendChild(s),dh(e,i),ue=!0;else if(s!==4&&(s===27&&(dh(e,i),i=null,Oa(e.type)&&(n=e.stateNode)),e=e.child,e!==null))for(ph(e,t,n,i),e=e.sibling;e!==null;)ph(e,t,n,i),e=e.sibling}function Xb(e){var t=e.stateNode,n=e.memoizedProps;try{for(var i=e.type,s=t.attributes;s.length;)t.removeAttributeNode(s[0]);xn(t,i,n),t[mn]=e,t[$n]=n}catch(a){xe(e,e.return,a)}}var mh=!1,ai=null;function gx(e){(e.tag===30||(e.subtreeFlags&33554432)!==0)&&(mh=!0)}var ts=null;function vx(){var e=ts;return ts=null,e}var Kn=0;function Do(e,t,n,i,s){return Kn=0,Wb(e.child,t,n,i,s)}function Wb(e,t,n,i,s){for(var a=!1;e!==null;){if(e.tag===5){var r=e.stateNode;if(i!==null){var o=Bm(r);i.push(o),o.view&&(a=!0)}else a||Bm(r).view&&(a=!0);mh=!0,RS(r,Kn===0?t:t+"_"+Kn,n),Kn++}else(e.tag!==22||e.memoizedState===null)&&(e.tag===30&&s||Wb(e.child,t,n,i,s)&&(a=!0));e=e.sibling}return a}function os(e,t){for(;e!==null;)e.tag===5?NS(e.stateNode,e.memoizedProps):(e.tag!==22||e.memoizedState===null)&&(e.tag===30&&t||os(e.child,t)),e=e.sibling}function Gu(e){if((e.subtreeFlags&18874368)!==0)for(e=e.child;e!==null;){if((e.tag!==22||e.memoizedState===null)&&(Gu(e),e.tag===30&&(e.flags&18874368)!==0&&e.stateNode.paired)){var t=e.memoizedProps;if(t.name==null||t.name==="auto")throw Error(tt(544));var n=t.name;t=Fs(t.default,t.share),t!=="none"&&(Do(e,n,t,null,!1)||os(e.child,!1))}e=e.sibling}}function xm(e,t){if(e.tag===30){var n=e.stateNode,i=e.memoizedProps,s=Ds(i,n),a=Fs(i.default,n.paired?i.share:i.enter);a!=="none"?Do(e,s,a,null,!1)?(Gu(e),n.paired||t||yo(e,i.onEnter)):os(e.child,!1):Gu(e)}else if((e.subtreeFlags&33554432)!==0)for(e=e.child;e!==null;)xm(e,t),e=e.sibling;else Gu(e)}function ym(e){if(ai!==null&&ai.size!==0){var t=ai;if((e.subtreeFlags&18874368)!==0)for(e=e.child;e!==null;){if(e.tag!==22||e.memoizedState===null){if(e.tag===30&&(e.flags&18874368)!==0){var n=e.memoizedProps,i=n.name;if(i!=null&&i!=="auto"){var s=t.get(i);if(s!==void 0){var a=Fs(n.default,n.share);if(a!=="none"&&(Do(e,i,a,null,!1)?(a=e.stateNode,s.paired=a,a.paired=s,yo(e,n.onShare)):os(e.child,!1)),t.delete(i),t.size===0)break}}}ym(e)}e=e.sibling}}}function bm(e){if(e.tag===30){var t=e.memoizedProps,n=Ds(t,e.stateNode),i=ai!==null?ai.get(n):void 0,s=Fs(t.default,i!==void 0?t.share:t.exit);s!=="none"&&(Do(e,n,s,null,!1)?i!==void 0?(s=e.stateNode,i.paired=s,s.paired=i,ai.delete(n),yo(e,t.onShare)):yo(e,t.onExit):os(e.child,!1)),ai!==null&&ym(e)}else if((e.subtreeFlags&33554432)!==0)for(e=e.child;e!==null;)bm(e),e=e.sibling;else ai!==null&&ym(e)}function qb(e){for(e=e.child;e!==null;){if(e.tag===30){var t=e.memoizedProps,n=Ds(t,e.stateNode);t=Fs(t.default,t.update),e.flags&=-5,t!=="none"&&Do(e,n,t,e.memoizedState=[],!1)}else(e.subtreeFlags&33554432)!==0&&qb(e);e=e.sibling}}function Sm(e){if((e.subtreeFlags&18874368)!==0)for(e=e.child;e!==null;){if(e.tag!==22||e.memoizedState===null){if(e.tag===30&&(e.flags&18874368)!==0){var t=e.stateNode;t.paired!==null&&(t.paired=null,os(e.child,!1))}Sm(e)}e=e.sibling}}function Vu(e){if(e.tag===30)e.stateNode.paired=null,os(e.child,!1),Sm(e);else if((e.subtreeFlags&33554432)!==0)for(e=e.child;e!==null;)Vu(e),e=e.sibling;else Sm(e)}function Yb(e){for(e=e.child;e!==null;)e.tag===30?os(e.child,!1):(e.subtreeFlags&33554432)!==0&&Yb(e),e=e.sibling}function Rg(e,t,n,i,s,a,r){for(var o=!1;t!==null;){if(t.tag===5){var l=t.stateNode;if(a!==null&&Kn<a.length){var c=a[Kn],f=Bm(l);(c.view||f.view)&&(o=!0);var p;if(p=(e.flags&4)===0)if(f.clip)p=!0;else{p=c.rect;var h=f.rect;p=p.y!==h.y||p.x!==h.x||p.height!==h.height||p.width!==h.width}p&&(e.flags|=4),f.abs?f=!c.abs:(c=c.rect,f=f.rect,f=c.height!==f.height||c.width!==f.width),f&&(e.flags|=32)}else e.flags|=32;(e.flags&4)!==0&&RS(l,Kn===0?n:n+"_"+Kn,s),o&&(e.flags&4)!==0||(ts===null&&(ts=[]),ts.push(l,Kn===0?i:i+"_"+Kn,t.memoizedProps)),Kn++}else(t.tag!==22||t.memoizedState===null)&&(t.tag===30&&r?e.flags|=t.flags&32:Rg(e,t.child,n,i,s,a,r)&&(o=!0));t=t.sibling}return o}function Zb(e,t){for(e=e.child;e!==null;){if(e.tag===30){var n=e.memoizedProps,i=e.stateNode,s=Ds(n,i),a=Fs(n.default,n.update);if(t){i=i.clones;var r=i===null?null:i.map(fA)}else r=e.memoizedState,e.memoizedState=null;i=e;var o=e.child;Kn=0,s=Rg(i,o,s,s,a,r,!1),(e.flags&4)!==0&&s&&(t||yo(e,n.onUpdate))}else(e.subtreeFlags&33554432)!==0&&Zb(e,t);e=e.sibling}}var rn=!1,pe=!1,Ji=!1,Tp=!1,_x=typeof WeakSet=="function"?WeakSet:Set,on=null,Qi=!1,Rl=!1,gh=!1,Mm=!1;function Fw(e,t,n){if(e=e.containerInfo,Im=wo,e=Uy(e),eg(e)){if("selectionStart"in e)var i={start:e.selectionStart,end:e.selectionEnd};else t:{i=(i=e.ownerDocument)&&i.defaultView||window;var s=i.getSelection&&i.getSelection();if(s&&s.rangeCount!==0){i=s.anchorNode;var a=s.anchorOffset,r=s.focusNode;s=s.focusOffset;try{i.nodeType,r.nodeType}catch{i=null;break t}var o=0,l=-1,c=-1,f=0,p=0,h=e,d=null;e:for(;;){for(var _;h!==i||a!==0&&h.nodeType!==3||(l=o+a),h!==r||s!==0&&h.nodeType!==3||(c=o+s),h.nodeType===3&&(o+=h.nodeValue.length),(_=h.firstChild)!==null;)d=h,h=_;for(;;){if(h===e)break e;if(d===i&&++f===a&&(l=o),d===r&&++p===s&&(c=o),(_=h.nextSibling)!==null)break;h=d,d=h.parentNode}h=_}i=l===-1||c===-1?null:{start:l,end:c}}else i=null}i=i||{start:0,end:0}}else i=null;for(Pm={focusedElem:e,selectionRange:i},wo=!1,n=(n&335544064)===n,on=t,t=n?9270:1024;on!==null;){if(e=on,n&&(i=e.deletions,i!==null))for(a=0;a<i.length;a++)n&&bm(i[a]);if(e.alternate===null&&(e.flags&2)!==0)n&&gx(e),Eu(n);else{if(e.tag===22){if(i=e.alternate,e.memoizedState!==null){i!==null&&i.memoizedState===null&&n&&bm(i),Eu(n);continue}else if(i!==null&&i.memoizedState!==null){n&&gx(e),Eu(n);continue}}i=e.child,(e.subtreeFlags&t)!==0&&i!==null?(i.return=e,on=i):(n&&qb(e),Eu(n))}}ai=null}function Eu(e){for(;on!==null;){var t=on,n=e,i=t.alternate,s=t.flags;switch(t.tag){case 0:case 11:case 15:break;case 1:if((s&1024)!==0&&i!==null){n=void 0,s=i.memoizedProps,i=i.memoizedState;var a=t.stateNode;try{var r=gr(t.type,s);n=a.getSnapshotBeforeUpdate(r,i),a.__reactInternalSnapshotBeforeUpdate=n}catch(o){xe(t,t.return,o)}}break;case 3:if((s&1024)!==0){if(i=t.stateNode.containerInfo,n=i.nodeType,n===9)zm(i);else if(n===1)switch(i.nodeName){case"HEAD":case"HTML":case"BODY":zm(i);break;default:i.textContent=""}}break;case 5:case 26:case 27:case 6:case 4:case 17:break;case 30:n&&i!==null&&(n=Ds(i.memoizedProps,i.stateNode),s=t.memoizedProps,s=Fs(s.default,s.update),s!=="none"&&Do(i,n,s,i.memoizedState=[],!0));break;default:if((s&1024)!==0)throw Error(tt(163))}if(i=t.sibling,i!==null){i.return=t.return,on=i;break}on=t.return}}function Kb(e,t,n){var i=n.flags;switch(n.tag){case 0:case 11:case 15:ji(e,n),i&4&&dc(5,n);break;case 1:if(ji(e,n),i&4)if(e=n.stateNode,t===null)try{e.componentDidMount()}catch(r){xe(n,n.return,r)}else{var s=gr(n.type,t.memoizedProps);t=t.memoizedState;try{e.componentDidUpdate(s,t,e.__reactInternalSnapshotBeforeUpdate)}catch(r){xe(n,n.return,r)}}i&64&&Gb(n),i&512&&$i(n,n.return);break;case 3:if(ji(e,n),i&64&&(e=n.updateQueue,e!==null)){if(t=null,n.child!==null)switch(n.child.tag){case 27:case 5:t=n.child.stateNode;break;case 1:t=n.child.stateNode}try{Qy(e,t)}catch(r){xe(n,n.return,r)}}break;case 27:t===null&&i&4&&Xb(n);case 26:case 5:ji(e,n),t===null&&i&4&&vm(n),i&512&&$i(n,n.return);break;case 12:ji(e,n);break;case 31:ji(e,n),i&4&&$b(e,n);break;case 13:ji(e,n),i&4&&tS(e,n),i&64&&(e=n.memoizedState,e!==null&&(e=e.dehydrated,e!==null&&(n=Kw.bind(null,n),CA(e,n))));break;case 22:if(i=n.memoizedState!==null||rn,!i){var a=t!==null&&t.memoizedState!==null||pe;t=rn,s=pe,rn=i,(pe=a)&&!s?(i=2,(n.subtreeFlags&8772)!==0&&(i|=1),Pi(e,n,i)):ji(e,n),rn=t,pe=s}break;case 30:ji(e,n),i&512&&$i(n,n.return);break;case 7:i&512&&$i(n,n.return);default:ji(e,n)}}function Em(e,t){for(e=e.child;e!==null;)Jb(e,t),e=e.sibling}function Jb(e,t){switch(e.tag){case 5:case 26:try{var n=e.stateNode;if(t){var i=n.style;typeof i.setProperty=="function"?i.setProperty("display","none","important"):i.display="none"}else{var s=e.stateNode,a=e.memoizedProps.style,r=a!=null&&a.hasOwnProperty("display")?a.display:null;s.style.display=r==null||typeof r=="boolean"?"":(""+r).trim()}}catch(l){xe(e,e.return,l)}Tm(e,t);break;case 6:try{e.stateNode.nodeValue=t?"":e.memoizedProps,ue=!0}catch(l){xe(e,e.return,l)}break;case 18:try{var o=e.stateNode;t?Ox(o,!0):Ox(e.stateNode,!1)}catch(l){xe(e,e.return,l)}break;case 22:case 23:e.memoizedState===null&&Em(e,t);break;default:Em(e,t)}}function Tm(e,t){if(e.subtreeFlags&67108864)for(e=e.child;e!==null;){t:{var n=e,i=t;switch(n.tag){case 4:Jb(n,i);break t;case 22:n.memoizedState===null&&Tm(n,i);break t;default:Tm(n,i)}}e=e.sibling}}function Qb(e){var t=e.alternate;t!==null&&(e.alternate=null,Qb(t)),e.child=null,e.deletions=null,e.sibling=null,e.tag===5&&(t=e.stateNode,t!==null&&wh(t)),e.stateNode=null,e.return=null,e.dependencies=null,e.memoizedProps=null,e.memoizedState=null,e.pendingProps=null,e.stateNode=null,e.updateQueue=null}var Be=null,Yn=!1;function Ii(e,t,n){for(n=n.child;n!==null;)jb(e,t,n),n=n.sibling}function jb(e,t,n){if(li&&typeof li.onCommitFiberUnmount=="function")try{li.onCommitFiberUnmount(rc,n)}catch{}switch(n.tag){case 26:pe||pn(n,t),Ii(e,t,n),n.memoizedState?n.memoizedState.count--:n.stateNode&&!pe&&(n=n.stateNode,n.parentNode.removeChild(n));break;case 27:pe||pn(n,t),zl(n);var i=Be,s=Yn;Oa(n.type)&&(Be=n.stateNode,Yn=!1),Ii(e,t,n),zS(n.stateNode,n.type,n.memoizedProps),Be=i,Yn=s;break;case 5:pe||pn(n,t),zl(n);case 6:if(n.tag===6&&zl(n),i=Be,s=Yn,Be=null,Ii(e,t,n),Be=i,Yn=s,Be!==null)if(Yn)try{(Be.nodeType===9?Be.body:Be.nodeName==="HTML"?Be.ownerDocument.body:Be).removeChild(n.stateNode),ue=!0}catch(a){xe(n,t,a)}else try{Be.removeChild(n.stateNode),ue=!0}catch(a){xe(n,t,a)}break;case 18:Be!==null&&(Yn?(e=Be,Ux(e.nodeType===9?e.body:e.nodeName==="HTML"?e.ownerDocument.body:e,n.stateNode),Ao(e)):Ux(Be,n.stateNode));break;case 4:i=Be,s=Yn,Be=n.stateNode.containerInfo,Yn=!0,Ii(e,t,n),Be=i,Yn=s;break;case 0:case 11:case 14:case 15:Da(2,n,t),pe||Da(4,n,t),Ii(e,t,n);break;case 1:pe||(pn(n,t),i=n.stateNode,typeof i.componentWillUnmount=="function"&&Vb(n,t,i)),Ii(e,t,n);break;case 21:Ii(e,t,n);break;case 22:pe=(i=pe)||n.memoizedState!==null,Ii(e,t,n),pe=i;break;case 30:pn(n,t),Ii(e,t,n);break;case 7:pe||pn(n,t),Ii(e,t,n);break;default:Ii(e,t,n)}}function $b(e,t){if(t.memoizedState===null&&(e=t.alternate,e!==null&&(e=e.memoizedState,e!==null))){e=e.dehydrated;try{Ao(e)}catch(n){xe(t,t.return,n)}}}function tS(e,t){if(t.memoizedState===null&&(e=t.alternate,e!==null&&(e=e.memoizedState,e!==null&&(e=e.dehydrated,e!==null))))try{Ao(e)}catch(n){xe(t,t.return,n)}}function Bw(e){switch(e.tag){case 31:case 13:case 19:var t=e.stateNode;return t===null&&(t=e.stateNode=new _x),t;case 22:return e=e.stateNode,t=e._retryCache,t===null&&(t=e._retryCache=new _x),t;default:throw Error(tt(435,e.tag))}}function Tu(e,t){var n=Bw(e);t.forEach(function(i){if(!n.has(i)){n.add(i);var s=Jw.bind(null,e,i);i.then(s,s)}})}function Pn(e,t,n){var i=t.deletions;if(i!==null)for(var s=0;s<i.length;s++){var a=i[s],r=e,o=t,l=o;t:for(;l!==null;){switch(l.tag){case 27:if(Oa(l.type)){Be=l.stateNode,Yn=!1;break t}break;case 5:Be=l.stateNode,Yn=!1;break t;case 3:case 4:Be=l.stateNode.containerInfo,Yn=!0;break t}l=l.return}if(Be===null)throw Error(tt(160));jb(r,o,a),Be=null,Yn=!1,r=a.alternate,r!==null&&(r.return=null),a.return=null}if(t.subtreeFlags&13886)for(t=t.child;t!==null;)eS(t,e,n),t=t.sibling}var Fi=null;function eS(e,t,n){var i=e.alternate,s=e.flags;switch(e.tag){case 0:case 11:case 14:case 15:if(s&4&&(i=e.updateQueue,i=i!==null?i.events:null,i!==null))for(var a=0;a<i.length;a++){var r=i[a];r.ref.impl=r.nextImpl}Pn(t,e,n),Fn(e),s&4&&(Da(3,e,e.return),dc(3,e),Da(5,e,e.return));break;case 1:Pn(t,e,n),Fn(e),s&512&&(pe||i===null||pn(i,i.return)),s&64&&rn&&(e=e.updateQueue,e!==null&&(t=e.callbacks,t!==null&&(n=e.shared.hiddenCallbacks,e.shared.hiddenCallbacks=n===null?t:n.concat(t))));break;case 26:if(a=Fi,Pn(t,e,n),Fn(e),s&512&&(pe||i===null||pn(i,i.return)),s&4)if(s=i!==null?i.memoizedState:null,n=e.memoizedState,i===null)if(n===null)if(e.stateNode===null)if(rn)e.stateNode=CS(e.type,e.memoizedProps,t.containerInfo,e);else{t:{t=e.type,n=e.memoizedProps,s=a.ownerDocument||a;e:switch(t){case"title":i=s.getElementsByTagName("title")[0],(!i||i[cc]||i[mn]||i.namespaceURI==="http://www.w3.org/2000/svg"||i.hasAttribute("itemprop"))&&(i=s.createElement(t),s.head.insertBefore(i,s.querySelector("head > title"))),xn(i,t,n),i[mn]=e,ln(i),t=i;break t;case"link":if(a=Vx("link","href",s).get(t+(n.href||""))){for(r=0;r<a.length;r++)if(i=a[r],i.getAttribute("href")===(n.href==null||n.href===""?null:n.href)&&i.getAttribute("rel")===(n.rel==null?null:n.rel)&&i.getAttribute("title")===(n.title==null?null:n.title)&&i.getAttribute("crossorigin")===(n.crossOrigin==null?null:n.crossOrigin)){a.splice(r,1);break e}}i=s.createElement(t),xn(i,t,n),s.head.appendChild(i);break;case"meta":if(a=Vx("meta","content",s).get(t+(n.content||""))){for(r=0;r<a.length;r++)if(i=a[r],i.getAttribute("content")===(n.content==null?null:""+n.content)&&i.getAttribute("name")===(n.name==null?null:n.name)&&i.getAttribute("property")===(n.property==null?null:n.property)&&i.getAttribute("http-equiv")===(n.httpEquiv==null?null:n.httpEquiv)&&i.getAttribute("charset")===(n.charSet==null?null:n.charSet)){a.splice(r,1);break e}}i=s.createElement(t),xn(i,t,n),s.head.appendChild(i);break;default:throw Error(tt(468,t))}i[mn]=e,ln(i),t=i}e.stateNode=t}else rn||Vm(a,e.type,e.stateNode);else e.stateNode=Gx(a,n,e.memoizedProps);else s!==n?(s===null?(t=i.stateNode,t===null||pe||t.parentNode.removeChild(t)):s.count--,n===null?rn||Vm(a,e.type,e.stateNode):Gx(a,n,e.memoizedProps)):n===null&&e.stateNode!==null&&Mp(e,e.memoizedProps,i.memoizedProps);break;case 27:Pn(t,e,n),Fn(e),s&512&&(pe||i===null||pn(i,i.return)),i!==null&&s&4&&Mp(e,e.memoizedProps,i.memoizedProps);break;case 5:if(a=Ji,Ji=!1,Pn(t,e,n),Ji=a,Fn(e),s&512&&(pe||i===null||pn(i,i.return)),e.flags&32){t=e.stateNode;try{vo(t,""),ue=!0}catch(f){xe(e,e.return,f)}}s&4&&e.stateNode!=null&&(t=e.memoizedProps,Mp(e,t,i!==null?i.memoizedProps:t)),s&1024&&(Tp=!0);break;case 6:if(Pn(t,e,n),Fn(e),s&4){if(e.stateNode===null)throw Error(tt(162));t=e.memoizedProps,n=e.stateNode;try{n.nodeValue=t,ue=!0}catch(f){xe(e,e.return,f)}}break;case 3:if(ue=!1,qu=null,a=Fi,Fi=ec(t.containerInfo),Pn(t,e,n),Fi=a,Fn(e),s&4&&i!==null&&i.memoizedState.isDehydrated)try{Ao(t.containerInfo)}catch(f){xe(e,e.return,f)}Tp&&(Tp=!1,nS(e)),ue=!1;break;case 4:s=Ji,Ji=rn,i=E_(),a=Fi,Fi=ec(e.stateNode.containerInfo),Pn(t,e,n),Fn(e),Fi=a,ue&&Rl&&(gh=!0),ue=i,Ji=s;break;case 12:Pn(t,e,n),Fn(e);break;case 31:Pn(t,e,n),Fn(e),s&4&&(t=e.updateQueue,t!==null&&(e.updateQueue=null,Tu(e,t)));break;case 13:Pn(t,e,n),Fn(e),e.child.flags&8192&&e.memoizedState!==null!=(i!==null&&i.memoizedState!==null)&&(zh=oi()),s&4&&(t=e.updateQueue,t!==null&&(e.updateQueue=null,Tu(e,t)));break;case 22:a=e.memoizedState!==null,r=i!==null&&i.memoizedState!==null;var o=rn,l=pe,c=Ji;rn=o||a,Ji=c||a,pe=l||r,Pn(t,e,n),pe=l,Ji=c,rn=o,Fn(e),s&8192&&(t=e.stateNode,t._visibility=a?t._visibility&-2:t._visibility|1,!a||i===null||r||rn||pe||(t=r||pe,n=rn,i=pe,rn=a||rn,pe=t,la(e,2),rn=n,pe=i),!a&&Ji||Em(e,a)),s&4&&(t=e.updateQueue,t!==null&&(n=t.retryQueue,n!==null&&(t.retryQueue=null,Tu(e,n))));break;case 19:Pn(t,e,n),Fn(e),s&4&&(t=e.updateQueue,t!==null&&(e.updateQueue=null,Tu(e,t)));break;case 30:s&512&&(pe||i===null||pn(i,i.return)),s=E_(),a=Rl,r=(n&335544064)===n,o=e.memoizedProps,Rl=r&&Fs(o.default,o.update)!=="none",Pn(t,e,n),Fn(e),r&&i!==null&&ue&&(e.flags|=4),Rl=a,ue=s;break;case 21:break;case 7:s&512&&(pe||i===null||pn(i,i.return)),i&&i.stateNode!==null&&(i.stateNode._fragmentFiber=e);default:Pn(t,e,n),Fn(e)}}function Fn(e){var t=e.flags;if(t&2){try{for(var n,i=e.return;i!==null;){if(kb(i)){n=i;break}i=i.return}i=null;for(var s=e.return;s!==null;){if(Cg(s)){var a=s.stateNode;i===null?i=[a]:i.push(a)}if(Ag(s))break;s=s.return}var r=i;if(n==null)throw Error(tt(160));switch(n.tag){case 27:var o=n.stateNode,l=Ep(e);ph(e,l,o,r);break;case 5:var c=n.stateNode;n.flags&32&&(vo(c,""),n.flags&=-33);var f=Ep(e);ph(e,f,c,r);break;case 3:case 4:var p=n.stateNode.containerInfo,h=Ep(e);_m(e,h,p,r);break;default:throw Error(tt(161))}}catch(d){xe(e,e.return,d)}e.flags&=-3}t&4096&&(e.flags&=-4097)}function nS(e){if(e.subtreeFlags&1024)for(e=e.child;e!==null;){var t=e;nS(t),t.tag===5&&t.flags&1024&&(t=t.stateNode,wo=!0,t.reset(),wo=!1),e=e.sibling}}function Vr(e,t){if(t.subtreeFlags&9270)for(t=t.child;t!==null;)iS(t,e),t=t.sibling;else Zb(t,!1)}function iS(e,t){var n=e.alternate;if(n===null)xm(e,!1);else switch(e.tag){case 3:if(Mm=Qi=!1,vx(),Vr(t,e),!Qi&&!gh){if(e=ts,e!==null)for(var i=0;i<e.length;i+=3){n=e[i];var s=e[i+1];NS(n,e[i+2]),n=n.ownerDocument.documentElement,n!==null&&n.animate({opacity:[0,0],pointerEvents:["none","none"]},{duration:0,fill:"forwards",pseudoElement:"::view-transition-group("+s+")"})}e=t.containerInfo,e=e.nodeType===9?e.documentElement:e.ownerDocument.documentElement,e!==null&&e.style.viewTransitionName===""&&(e.style.viewTransitionName="none",e.animate({opacity:[0,0],pointerEvents:["none","none"]},{duration:0,fill:"forwards",pseudoElement:"::view-transition-group(root)"}),e.animate({width:[0,0],height:[0,0]},{duration:0,fill:"forwards",pseudoElement:"::view-transition"})),Mm=!0}ts=null;break;case 5:Vr(t,e);break;case 4:i=Qi,Qi=!1,Vr(t,e),Qi&&(gh=!0),Qi=i;break;case 22:e.memoizedState===null&&(n.memoizedState!==null?xm(e,!1):Vr(t,e));break;case 30:i=Qi,s=vx(),Qi=!1,Vr(t,e),Qi&&(e.flags|=4);var a=e.memoizedProps,r=e.stateNode;t=Ds(a,r),r=Ds(n.memoizedProps,r);var o=Fs(a.default,a.update);o==="none"?t=!1:(a=n.memoizedState,n.memoizedState=null,n=e.child,Kn=0,t=Rg(e,n,t,r,o,a,!0),Kn!==(a===null?0:a.length)&&(e.flags|=32)),(e.flags&4)!==0&&t?(yo(e,e.memoizedProps.onUpdate),ts=s):s!==null&&(s.push.apply(s,ts),ts=s),Qi=(e.flags&32)!==0?!0:i;break;default:Vr(t,e)}}function ji(e,t){if(t.subtreeFlags&8772)for(t=t.child;t!==null;)Kb(e,t.alternate,t),t=t.sibling}function la(e,t){for(e=e.child;e!==null;){var n=e,i=t;switch(n.tag){case 0:case 11:case 14:case 15:Da(4,n,n.return),la(n,i);break;case 1:pn(n,n.return);var s=n.stateNode;typeof s.componentWillUnmount=="function"&&Vb(n,n.return,s),la(n,i);break;case 27:(i&2)!==0&&zS(n.stateNode,n.type,n.memoizedProps);case 5:pn(n,n.return),n.tag!==5&&n.tag!==27||zl(n),la(n,i);break;case 6:zl(n);break;case 26:pn(n,n.return),s=n.stateNode,n.memoizedState!==null||s===null||pe||s.parentNode.removeChild(s),la(n,i);break;case 22:n.memoizedState===null&&la(n,i);break;case 30:pn(n,n.return),la(n,i);break;case 7:pn(n,n.return);default:la(n,i)}e=e.sibling}}function Pi(e,t,n){for(n=(t.subtreeFlags&8772)!==0?n:n&-2,t=t.child;t!==null;){var i=t.alternate,s=e,a=t,r=a.flags,o=(n&1)!==0;switch(a.tag){case 0:case 11:case 15:Pi(s,a,n),dc(4,a);break;case 1:if(Pi(s,a,n),i=a,s=i.stateNode,typeof s.componentDidMount=="function")try{s.componentDidMount()}catch(f){xe(i,i.return,f)}if(i=a,s=i.updateQueue,s!==null){var l=i.stateNode;try{var c=s.shared.hiddenCallbacks;if(c!==null)for(s.shared.hiddenCallbacks=null,s=0;s<c.length;s++)Jy(c[s],l)}catch(f){xe(i,i.return,f)}}o&&r&64&&Gb(a),$i(a,a.return);break;case 27:(n&2)!==0&&Xb(a);case 5:a.tag!==5&&a.tag!==27||mx(a),Pi(s,a,n),o&&i===null&&r&4&&vm(a),$i(a,a.return);break;case 6:mx(a);break;case 26:l=a.stateNode,a.memoizedState!==null||l===null||rn||Vm(ec(l.ownerDocument),a.type,l),Pi(s,a,n),o&&i===null&&r&4&&vm(a),$i(a,a.return);break;case 12:Pi(s,a,n);break;case 31:Pi(s,a,n),o&&r&4&&$b(s,a);break;case 13:Pi(s,a,n),o&&r&4&&tS(s,a);break;case 22:a.memoizedState===null&&Pi(s,a,n),$i(a,a.return);break;case 30:Pi(s,a,n),$i(a,a.return);break;case 7:$i(a,a.return);default:Pi(s,a,n)}t=t.sibling}}function Ng(e,t){var n=null;e!==null&&e.memoizedState!==null&&e.memoizedState.cachePool!==null&&(n=e.memoizedState.cachePool.pool),e=null,t.memoizedState!==null&&t.memoizedState.cachePool!==null&&(e=t.memoizedState.cachePool.pool),e!==n&&(e!=null&&e.refCount++,n!=null&&hc(n))}function Dg(e,t){e=null,t.alternate!==null&&(e=t.alternate.memoizedState.cache),t=t.memoizedState.cache,t!==e&&(t.refCount++,e!=null&&hc(e))}function bi(e,t,n,i){var s=(n&335544064)===n;if(t.subtreeFlags&(s?10262:10256))for(t=t.child;t!==null;)sS(e,t,n,i),t=t.sibling;else s&&Yb(t)}function sS(e,t,n,i){var s=(n&335544064)===n;s&&t.alternate===null&&t.return!==null&&t.return.alternate!==null&&Vu(t);var a=t.flags;switch(t.tag){case 0:case 11:case 15:bi(e,t,n,i),a&2048&&dc(9,t);break;case 1:bi(e,t,n,i);break;case 3:bi(e,t,n,i),s&&Mm&&(e=e.containerInfo,e=e.nodeType===9?e.body:e.nodeName==="HTML"?e.ownerDocument.body:e,e.style.viewTransitionName==="root"&&(e.style.viewTransitionName=""),e=e.ownerDocument.documentElement,e!==null&&e.style.viewTransitionName==="none"&&(e.style.viewTransitionName="")),a&2048&&(a=null,t.alternate!==null&&(a=t.alternate.memoizedState.cache),t=t.memoizedState.cache,t!==a&&(t.refCount++,a!=null&&hc(a)));break;case 12:if(a&2048){bi(e,t,n,i),a=t.stateNode;try{var r=t.memoizedProps,o=r.id,l=r.onPostCommit;typeof l=="function"&&l(o,t.alternate===null?"mount":"update",a.passiveEffectDuration,-0)}catch(c){xe(t,t.return,c)}}else bi(e,t,n,i);break;case 31:bi(e,t,n,i);break;case 13:bi(e,t,n,i);break;case 23:break;case 22:r=t.stateNode,o=t.alternate,t.memoizedState!==null?(s&&o!==null&&o.memoizedState===null&&Vu(o),r._visibility&2?bi(e,t,n,i):Hl(e,t)):(s&&o!==null&&o.memoizedState!==null&&Vu(t),r._visibility&2?bi(e,t,n,i):(r._visibility|=2,Xr(e,t,n,i,(t.subtreeFlags&10256)!==0||!1))),a&2048&&Ng(o,t);break;case 24:bi(e,t,n,i),a&2048&&Dg(t.alternate,t);break;case 30:s&&(a=t.alternate,a!==null&&(os(a.child,!0),os(t.child,!0))),bi(e,t,n,i);break;default:bi(e,t,n,i)}}function Xr(e,t,n,i,s){for(s=s&&((t.subtreeFlags&10256)!==0||!1),t=t.child;t!==null;){var a=e,r=t,o=n,l=i,c=r.flags;switch(r.tag){case 0:case 11:case 15:Xr(a,r,o,l,s),dc(8,r);break;case 23:break;case 22:var f=r.stateNode;r.memoizedState!==null?f._visibility&2?Xr(a,r,o,l,s):Hl(a,r):(f._visibility|=2,Xr(a,r,o,l,s)),s&&c&2048&&Ng(r.alternate,r);break;case 24:Xr(a,r,o,l,s),s&&c&2048&&Dg(r.alternate,r);break;default:Xr(a,r,o,l,s)}t=t.sibling}}function Hl(e,t){if(t.subtreeFlags&10256)for(t=t.child;t!==null;){var n=e,i=t,s=i.flags;switch(i.tag){case 22:Hl(n,i),s&2048&&Ng(i.alternate,i);break;case 24:Hl(n,i),s&2048&&Dg(i.alternate,i);break;default:Hl(n,i)}t=t.sibling}}var nr=8192;function $a(e,t,n){if(e.subtreeFlags&nr)for(e=e.child;e!==null;)aS(e,t,n),e=e.sibling}function aS(e,t,n){switch(e.tag){case 26:$a(e,t,n),e.flags&nr&&(e.memoizedState!==null?VA(n,Fi,e.memoizedState,e.memoizedProps):(e=e.stateNode,(t&335544128)===t&&Xx(n,e)));break;case 5:$a(e,t,n),e.flags&nr&&(e=e.stateNode,(t&335544128)===t&&Xx(n,e));break;case 3:case 4:var i=Fi;Fi=ec(e.stateNode.containerInfo),$a(e,t,n),Fi=i;break;case 22:e.memoizedState===null&&(i=e.alternate,i!==null&&i.memoizedState!==null?(i=nr,nr=16777216,$a(e,t,n),nr=i):$a(e,t,n));break;case 30:if((e.flags&nr)!==0&&(i=e.memoizedProps.name,i!=null&&i!=="auto")){var s=e.stateNode;s.paired=null,ai===null&&(ai=new Map),ai.set(i,s)}$a(e,t,n);break;default:$a(e,t,n)}}function rS(e){var t=e.alternate;if(t!==null&&(e=t.child,e!==null)){t.child=null;do t=e.sibling,e.sibling=null,e=t;while(e!==null)}}function Sl(e){var t=e.deletions;if((e.flags&16)!==0){if(t!==null)for(var n=0;n<t.length;n++){var i=t[n];on=i,lS(i,e)}rS(e)}if(e.subtreeFlags&10256)for(e=e.child;e!==null;)oS(e),e=e.sibling}function oS(e){switch(e.tag){case 0:case 11:case 15:Sl(e),e.flags&2048&&Da(9,e,e.return);break;case 3:Sl(e);break;case 12:Sl(e);break;case 22:var t=e.stateNode;e.memoizedState!==null&&t._visibility&2&&(e.return===null||e.return.tag!==13)?(t._visibility&=-3,ku(e)):Sl(e);break;default:Sl(e)}}function ku(e){var t=e.deletions;if((e.flags&16)!==0){if(t!==null)for(var n=0;n<t.length;n++){var i=t[n];on=i,lS(i,e)}rS(e)}for(e=e.child;e!==null;){switch(t=e,t.tag){case 0:case 11:case 15:Da(8,t,t.return),ku(t);break;case 22:n=t.stateNode,n._visibility&2&&(n._visibility&=-3,ku(t));break;default:ku(t)}e=e.sibling}}function lS(e,t){for(;on!==null;){var n=on;switch(n.tag){case 0:case 11:case 15:Da(8,n,t);break;case 23:case 22:if(n.memoizedState!==null&&n.memoizedState.cachePool!==null){var i=n.memoizedState.cachePool.pool;i!=null&&i.refCount++}break;case 24:hc(n.memoizedState.cache)}if(i=n.child,i!==null)i.return=n,on=i;else t:for(n=e;on!==null;){i=on;var s=i.sibling,a=i.return;if(Qb(i),i===n){on=null;break t}if(s!==null){s.return=a,on=s;break t}on=a}}}var zw={getCacheForType:function(e){var t=gn(Ke),n=t.data.get(e);return n===void 0&&(n=e(),t.data.set(e,n)),n},cacheSignal:function(){return gn(Ke).controller.signal}},Hw=typeof WeakMap=="function"?WeakMap:Map,fe=0,we=null,ne=null,ae=0,ve=0,ni=null,ma=!1,Lo=!1,Lg=!1,Is=0,Xe=0,La=0,cr=0,vh=0,ri=0,xo=0,Gl=null,Zn=null,wm=!1,zh=0,cS=0,_h=1/0,xh=null,Ea=null,Ve=0,zi=null,vr=null,rs=0,Am=0,Cm=null,uS=null,ho=null,fo=null,po=null,Vl=0,Xu=null;function ui(){return(fe&2)!==0&&ae!==0?ae&-ae:Ht.T!==null?Og():py()}function hS(){if(ri===0)if((ae&536870912)===0||jt){var e=fu;fu<<=1,(fu&3932160)===0&&(fu=262144),ri=e}else ri=536870912;return e=yn.current,e!==null&&(e.flags|=32),ri}function yo(e,t){if(t!=null){var n=e.stateNode,i=n.ref;i===null&&(i=n.ref=LS(Ds(e.memoizedProps,n))),fo===null&&(fo=[]),fo.push(t.bind(null,i))}}function Qn(e,t,n){(e===we&&(ve===2||ve===9)||e.cancelPendingCommit!==null)&&(bo(e,0),ga(e,ae,ri,!1)),lc(e,n),((fe&2)===0||e!==we)&&(e===we&&((fe&2)===0&&(cr|=n),Xe===4&&ga(e,ae,ri,!1)),cs(e))}function fS(e,t,n){if((fe&6)!==0)throw Error(tt(327));var i=!n&&(t&127)===0&&(t&e.expiredLanes)===0||oc(e,t),s=i?kw(e,t):wp(e,t,!0),a=i;do{if(s===0){Lo&&!i&&ga(e,t,0,!1);break}else{if(n=e.current.alternate,a&&!Gw(n)){s=wp(e,t,!1),a=!1;continue}if(s===2){if(a=t,e.errorRecoveryDisabledLanes&a)var r=0;else r=e.pendingLanes&-536870913,r=r!==0?r:r&536870912?536870912:0;if(r!==0){t=r;t:{var o=e;s=Gl;var l=o.current.memoizedState.isDehydrated;if(l&&(bo(o,r).flags|=256),r=wp(o,r,!1),r!==2&&r!==6){if(Lg&&!l){o.errorRecoveryDisabledLanes|=a,cr|=a,s=4;break t}a=Zn,Zn=s,a!==null&&(Zn===null?Zn=a:Zn.push.apply(Zn,a))}s=r}if(a=!1,s!==2)continue}}if(s===1){bo(e,0),ga(e,t,0,!0);break}t:{switch(i=e,a=s,a){case 0:case 1:throw Error(tt(345));case 4:if((t&4194048)!==t&&(t&62914560)!==t)break;case 6:ga(i,t,ri,!ma);break t;case 2:Zn=null;break;case 3:case 5:break;default:throw Error(tt(329))}if((t&62914560)===t&&(s=zh+300-oi(),10<s)){if(ga(i,t,ri,!ma),Th(i,0,!0)!==0)break t;rs=t,i.timeoutHandle=Pg(xx.bind(null,i,n,Zn,xh,wm,t,ri,cr,xo,ma,a,"Throttled",-0,0),s);break t}xx(i,n,Zn,xh,wm,t,ri,cr,xo,ma,a,null,-0,0)}}break}while(!0);cs(e)}function xx(e,t,n,i,s,a,r,o,l,c,f,p,h,d){e.timeoutHandle=-1;var _=t.subtreeFlags,b=(a&335544064)===a;if(p=null,(b||_&8192||(_&16785408)===16785408)&&(p={stylesheets:null,count:0,imgCount:0,imgBytes:0,suspenseyImages:[],waitingForImages:!0,waitingForViewTransition:!1,unsuspend:ns},ai=null,aS(t,a,p),b&&(_=p,b=e.containerInfo,b=(b.nodeType===9?b:b.ownerDocument).__reactViewTransition,b!=null&&(_.count++,_.waitingForViewTransition=!0,_=nc.bind(_),b.finished.then(_,_))),_=(a&62914560)===a?zh-oi():(a&4194048)===a?cS-oi():0,_=kA(p,_),_!==null)){rs=a,e.cancelPendingCommit=_(bx.bind(null,e,t,a,n,i,s,r,o,l,c,f,p,null,h,d)),ga(e,a,r,!c);return}bx(e,t,a,n,i,s,r,o,l,c,f,p)}function Gw(e){for(var t=e;;){var n=t.tag;if((n===0||n===11||n===15)&&t.flags&16384&&(n=t.updateQueue,n!==null&&(n=n.stores,n!==null)))for(var i=0;i<n.length;i++){var s=n[i],a=s.getSnapshot;s=s.value;try{if(!hi(a(),s))return!1}catch{return!1}}if(n=t.child,t.subtreeFlags&16384&&n!==null)n.return=t,t=n;else{if(t===e)break;for(;t.sibling===null;){if(t.return===null||t.return===e)return!0;t=t.return}t.sibling.return=t.return,t=t.sibling}}return!0}function ga(e,t,n,i){t=cy(e,t),t&=~vh,t&=~cr,e.suspendedLanes|=t,e.pingedLanes&=~t,i&&(e.warmLanes|=t),i=e.expirationTimes;for(var s=t;0<s;){var a=31-ci(s),r=1<<a;i[a]=-1,s&=~r}n!==0&&hy(e,n,t)}function Hh(){return(fe&6)===0?(pc(0,!1),!1):!0}function Ug(){if(ne!==null){if(ve===0)var e=ne.return;else e=ne,As=Sr=null,gg(e),lo=null,Kl=0,e=ne;for(;e!==null;)Hb(e.alternate,e),e=e.return;ne=null}}function bo(e,t){var n=e.timeoutHandle;return n!==-1&&(e.timeoutHandle=-1,cA(n)),n=e.cancelPendingCommit,n!==null&&(e.cancelPendingCommit=null,n()),rs=0,Ug(),we=e,ne=n=Cs(e.current,null),ae=t,ve=0,ni=null,ma=!1,Lo=oc(e,t),Lg=!1,xo=ri=vh=cr=La=Xe=0,Zn=Gl=null,wm=!1,Is=cy(e,t),Nh(),n}function dS(e,t){Wt=null,Ht.H=hh,t===No||t===Uh?(t=q_(),ve=3):t===lg?(t=q_(),ve=4):ve=t===Eg?8:t!==null&&typeof t=="object"&&typeof t.then=="function"?6:1,ni=t,ne===null&&(Xe=1,fh(e,wi(t,e.current)))}function pS(){var e=yn.current;return e===null?!0:(ae&4194048)===ae?Tn===null:(ae&62914560)===ae||(ae&536870912)!==0?e===Tn:!1}function mS(){var e=Ht.H;return Ht.H=hh,e===null?hh:e}function gS(){var e=Ht.A;return Ht.A=zw,e}function yh(){Xe=4,ma||(ae&4194048)!==ae&&yn.current!==null||(Lo=!0),(La&134217727)===0&&(cr&134217727)===0||we===null||ga(we,ae,ri,!1)}function wp(e,t,n){var i=fe;fe|=2;var s=mS(),a=gS();(we!==e||ae!==t)&&(xh=null,bo(e,t)),t=!1;var r=Xe;t:do try{if(ve!==0&&ne!==null){var o=ne,l=ni;switch(ve){case 8:Ug(),r=6;break t;case 3:case 2:case 9:case 6:yn.current===null&&(t=!0);var c=ve;if(ve=0,ni=null,io(e,o,l,c),n&&Lo){r=0;break t}break;default:c=ve,ve=0,ni=null,io(e,o,l,c)}}Vw(),r=Xe;break}catch(f){dS(e,f)}while(!0);return t&&e.shellSuspendCounter++,As=Sr=null,fe=i,Ht.H=s,Ht.A=a,ne===null&&(we=null,ae=0,Nh()),r}function Vw(){for(;ne!==null;)vS(ne)}function kw(e,t){var n=fe;fe|=2;var i=mS(),s=gS();we!==e||ae!==t?(xh=null,_h=oi()+500,bo(e,t)):Lo=oc(e,t);t:do try{if(ve!==0&&ne!==null){t=ne;var a=ni;e:switch(ve){case 1:ve=0,ni=null,io(e,t,a,1);break;case 2:case 9:if(W_(a)){ve=0,ni=null,yx(t);break}t=function(){ve!==2&&ve!==9||we!==e||(ve=7),cs(e)},a.then(t,t);break t;case 3:ve=7;break t;case 4:ve=5;break t;case 7:W_(a)?(ve=0,ni=null,yx(t)):(ve=0,ni=null,io(e,t,a,7));break;case 5:var r=null;switch(ne.tag){case 26:r=ne.memoizedState;case 5:case 27:var o=ne;if(r?VS(r):o.stateNode.complete){ve=0,ni=null;var l=o.sibling;if(l!==null)ne=l;else{var c=o.return;c!==null?(ne=c,Gh(c)):ne=null}break e}}ve=0,ni=null,io(e,t,a,5);break;case 6:ve=0,ni=null,io(e,t,a,6);break;case 8:Ug(),Xe=6;break t;default:throw Error(tt(462))}}Xw();break}catch(f){dS(e,f)}while(!0);return As=Sr=null,Ht.H=i,Ht.A=s,fe=n,ne!==null?0:(we=null,ae=0,Nh(),Xe)}function Xw(){for(;ne!==null&&!oT();)vS(ne)}function vS(e){var t=zb(e.alternate,e,Is);e.memoizedProps=e.pendingProps,t===null?Gh(e):ne=t}function yx(e){var t=e,n=t.alternate;switch(t.tag){case 15:case 0:t=lx(n,t,t.pendingProps,t.type,void 0,ae);break;case 11:t=lx(n,t,t.pendingProps,t.type.render,t.ref,ae);break;case 5:gg(t);var i=t;i===cn&&(jt?(sh(i),i.tag===5&&i.stateNode!=null&&(De=i.stateNode)):(sh(i),jt=!0));default:Hb(n,t),t=ne=Gy(t,Is),t=zb(n,t,Is)}e.memoizedProps=e.pendingProps,t===null?Gh(e):ne=t}function io(e,t,n,i){As=Sr=null,gg(t),lo=null,Kl=0;var s=t.return;try{if(Dw(e,s,t,n,ae)){Xe=1,fh(e,wi(n,e.current)),ne=null;return}}catch(a){if(s!==null)throw ne=s,a;Xe=1,fh(e,wi(n,e.current)),ne=null;return}t.flags&32768?(jt||i===1?e=!0:Lo||(ae&536870912)!==0?e=!1:(ma=e=!0,(i===2||i===9||i===3||i===6)&&(i=yn.current,i!==null&&i.tag===13&&(i.flags|=16384))),_S(t,e)):Gh(t)}function Gh(e){var t=e;do{if((t.flags&32768)!==0){_S(t,ma);return}e=t.return;var n=Iw(t.alternate,t,Is);if(n!==null){ne=n;return}if(t=t.sibling,t!==null){ne=t;return}ne=t=e}while(t!==null);Xe===0&&(Xe=5)}function _S(e,t){do{var n=Pw(e.alternate,e);if(n!==null){n.flags&=32767,ne=n;return}if(n=e.return,n!==null&&(n.flags|=32768,n.subtreeFlags=0,n.deletions=null),!t&&(e=e.sibling,e!==null)){ne=e;return}ne=e=n}while(e!==null);Xe=6,ne=null}function bx(e,t,n,i,s,a,r,o,l,c,f,p){e.cancelPendingCommit=null;do Vh();while(Ve!==0);if((fe&6)!==0)throw Error(tt(327));if(t!==null){if(t===e.current)throw Error(tt(177));e===we&&(ne=we=null,ae=0),vr=t,zi=e,rs=n,Cm=s,uS=i,Ww(e,t,n,r,o,l,p)}}function Ww(e,t,n,i,s,a,r){var o=t.lanes|t.childLanes;if(Am=o,o|=ng,vT(e,n,o,i,s,a),fo=null,(n&335544064)===n?(po=xw(e),i=10262):(po=null,i=10256),(t.subtreeFlags&i)!==0||(t.flags&i)!==0?(e.callbackNode=null,e.callbackPriority=0,Qw($u,function(){return Lm(),null})):(e.callbackNode=null,e.callbackPriority=0),mh=!1,i=(t.flags&13878)!==0,(t.subtreeFlags&13878)!==0||i){i=Ht.T,Ht.T=null,s=de.p,de.p=2,a=fe,fe|=4;try{Fw(e,t,n)}finally{fe=a,de.p=s,Ht.T=i}}Ve=1,mh?ho=mA(r,e.containerInfo,po,Rm,Nm,Yw,Dm,Lm,qw,null,null):(Rm(),Nm(),Dm())}function qw(e){if(Ve!==0){var t=zi.onRecoverableError;t(e,{componentStack:null})}}function Yw(){Ve===3&&(Ve=0,iS(vr,zi),Ve=4)}function Rm(){if(Ve===1){Ve=0;var e=zi,t=vr,n=rs,i=(t.flags&13878)!==0;if((t.subtreeFlags&13878)!==0||i){i=Ht.T,Ht.T=null;var s=de.p;de.p=2;var a=fe;fe|=4;try{Rl=gh=!1,eS(t,e,n),n=Pm;var r=Uy(e.containerInfo),o=n.focusedElem,l=n.selectionRange;if(r!==o&&o&&o.ownerDocument&&Ly(o.ownerDocument.documentElement,o)){if(l!==null&&eg(o)){var c=l.start,f=l.end;if(f===void 0&&(f=c),"selectionStart"in o)o.selectionStart=c,o.selectionEnd=Math.min(f,o.value.length);else{var p=o.ownerDocument||document,h=p&&p.defaultView||window;if(h.getSelection){var d=h.getSelection(),_=o.textContent.length,b=Math.min(l.start,_),g=l.end===void 0?b:Math.min(l.end,_);!d.extend&&b>g&&(r=g,g=b,b=r);var u=F_(o,b),m=F_(o,g);if(u&&m&&(d.rangeCount!==1||d.anchorNode!==u.node||d.anchorOffset!==u.offset||d.focusNode!==m.node||d.focusOffset!==m.offset)){var y=p.createRange();y.setStart(u.node,u.offset),d.removeAllRanges(),b>g?(d.addRange(y),d.extend(m.node,m.offset)):(y.setEnd(m.node,m.offset),d.addRange(y))}}}}for(p=[],d=o;d=d.parentNode;)d.nodeType===1&&p.push({element:d,left:d.scrollLeft,top:d.scrollTop});for(typeof o.focus=="function"&&o.focus(),o=0;o<p.length;o++){var x=p[o];x.element.scrollLeft=x.left,x.element.scrollTop=x.top}}wo=!!Im,Pm=Im=null}finally{fe=a,de.p=s,Ht.T=i}}e.current=t,Ve=2}}function Nm(){if(Ve===2){Ve=0;var e=zi,t=vr,n=(t.flags&8772)!==0;if((t.subtreeFlags&8772)!==0||n){n=Ht.T,Ht.T=null;var i=de.p;de.p=2;var s=fe;fe|=4;try{Kb(e,t.alternate,t)}finally{fe=s,de.p=i,Ht.T=n}}Ve=3}}function Dm(){if(Ve===4||Ve===3){Ve=0;var e=ho;ho=null,lT();var t=zi,n=vr,i=rs,s=uS,a=(i&335544064)===i?10262:10256;if((n.subtreeFlags&a)!==0||(n.flags&a)!==0?Ve=5:(Ve=0,vr=zi=null,xS(t,t.pendingLanes)),a=t.pendingLanes,a===0&&(Ea=null),Km(i),n=n.stateNode,li&&typeof li.onCommitFiberRoot=="function")try{li.onCommitFiberRoot(rc,n,void 0,(n.current.flags&128)===128)}catch{}if(s!==null){n=Ht.T,a=de.p,de.p=2,Ht.T=null;try{for(var r=t.onRecoverableError,o=0;o<s.length;o++){var l=s[o];r(l.value,{componentStack:l.stack})}}finally{Ht.T=n,de.p=a}}if(s=fo,r=po,po=null,s!==null&&(fo=null,r===null&&(r=[]),e!==null))for(l=0;l<s.length;l++)n=(0,s[l])(r),n!==void 0&&e.finished.finally(n);(rs&3)!==0&&Vh(),cs(t),a=t.pendingLanes,(i&261930)!==0&&(a&42)!==0?t===Xu?Vl++:(Vl=0,Xu=t):(Vl=0,Xu=null),pc(0,!1)}}function xS(e,t){(e.pooledCacheLanes&=t)===0&&(t=e.pooledCache,t!=null&&(e.pooledCache=null,hc(t)))}function Vh(){return ho!==null&&(ho.skipTransition(),ho=null),Rm(),Nm(),Dm(),Lm()}function Lm(){if(Ve!==5)return!1;var e=zi,t=Am;Am=0;var n=Km(rs),i=Ht.T,s=de.p;try{de.p=32>n?32:n,Ht.T=null,n=Cm,Cm=null;var a=zi,r=rs;if(Ve=0,vr=zi=null,rs=0,(fe&6)!==0)throw Error(tt(331));var o=fe;if(fe|=4,oS(a.current),sS(a,a.current,r,n),fe=o,pc(0,!1),li&&typeof li.onPostCommitFiberRoot=="function")try{li.onPostCommitFiberRoot(rc,a)}catch{}return!0}finally{de.p=s,Ht.T=i,xS(e,t)}}function Sx(e,t,n){t=wi(n,t),t=hm(e.stateNode,t,2),e=ba(e,t,2),e!==null&&(lc(e,2),cs(e))}function xe(e,t,n){if(e.tag===3)Sx(e,e,n);else for(;t!==null;){if(t.tag===3){Sx(t,e,n);break}else if(t.tag===1){var i=t.stateNode;if(typeof t.type.getDerivedStateFromError=="function"||typeof i.componentDidCatch=="function"&&(Ea===null||!Ea.has(i))){e=wi(n,e),n=Ob(2),i=ba(t,n,2),i!==null&&(Ib(n,i,t,e),lc(i,2),cs(i));break}}t=t.return}}function Ap(e,t,n){var i=e.pingCache;if(i===null){i=e.pingCache=new Hw;var s=new Set;i.set(t,s)}else s=i.get(t),s===void 0&&(s=new Set,i.set(t,s));s.has(n)||(Lg=!0,s.add(n),e=Zw.bind(null,e,t,n),t.then(e,e))}function Zw(e,t,n){var i=e.pingCache;i!==null&&i.delete(t),e.pingedLanes|=e.suspendedLanes&n,e.warmLanes&=~n,we===e&&(ae&n)===n&&((Xe===4||Xe===3&&(ae&62914560)===ae&&300>oi()-zh)&&(fe&2)===0?bo(e,0):vh|=n,xo===ae&&(xo=0)),cs(e)}function yS(e,t){t===0&&(t=uy()),e=br(e,t),e!==null&&(lc(e,t),cs(e))}function Kw(e){var t=e.memoizedState,n=0;t!==null&&(n=t.retryLane),yS(e,n)}function Jw(e,t){var n=0;switch(e.tag){case 31:case 13:var i=e.stateNode,s=e.memoizedState;s!==null&&(n=s.retryLane);break;case 19:i=e.stateNode;break;case 22:i=e.stateNode._retryCache;break;default:throw Error(tt(314))}i!==null&&i.delete(t),yS(e,n)}function Qw(e,t){return Ym(e,t)}var So=null,Wr=null,Um=!1,bh=!1,Cp=!1,va=0;function cs(e){e!==Wr&&e.next===null&&(Wr===null?So=Wr=e:Wr=Wr.next=e),bh=!0,Um||(Um=!0,$w())}function pc(e,t){if(!Cp&&bh){Cp=!0;do for(var n=!1,i=So;i!==null;){if(!t)if(e!==0){var s=i.pendingLanes;if(s===0)var a=0;else{var r=i.suspendedLanes,o=i.pingedLanes;a=(1<<31-ci(42|e)+1)-1,a&=s&~(r&~o),a=a&201326741?a&201326741|1:a?a|2:0}a!==0&&(n=!0,Mx(i,a))}else a=ae,a=Th(i,i===we?a:0,i.cancelPendingCommit!==null||i.timeoutHandle!==-1),(a&3)===0||oc(i,a)||(n=!0,Mx(i,a));i=i.next}while(n);Cp=!1}}function jw(){bS()}function bS(){bh=Um=!1;var e=0;va!==0&&lA()&&(e=va);for(var t=oi(),n=null,i=So;i!==null;){var s=i.next,a=SS(i,t);a===0?(i.next=null,n===null?So=s:n.next=s,s===null&&(Wr=n)):(n=i,(e!==0||(a&3)!==0)&&(bh=!0)),i=s}Ve!==0&&Ve!==5||pc(e,!1),va!==0&&(va=0)}function SS(e,t){for(var n=e.suspendedLanes,i=e.pingedLanes,s=e.expirationTimes,a=e.pendingLanes&-62914561;0<a;){var r=31-ci(a),o=1<<r,l=s[r];l===-1?((o&n)===0||(o&i)!==0)&&(s[r]=gT(o,t)):l<=t&&(e.expiredLanes|=o),a&=~o}if(t=we,n=ae,n=Th(e,e===t?n:0,e.cancelPendingCommit!==null||e.timeoutHandle!==-1),i=e.callbackNode,n===0||e===t&&(ve===2||ve===9)||e.cancelPendingCommit!==null)return i!==null&&i!==null&&rp(i),e.callbackNode=null,e.callbackPriority=0;if((n&3)===0||oc(e,n)){if(t=n&-n,t===e.callbackPriority)return t;switch(i!==null&&rp(i),Km(n)){case 2:case 8:n=oy;break;case 32:n=$u;break;case 268435456:n=ly;break;default:n=$u}return i=MS.bind(null,e),n=Ym(n,i),e.callbackPriority=t,e.callbackNode=n,t}return i!==null&&i!==null&&rp(i),e.callbackPriority=2,e.callbackNode=null,2}function MS(e,t){if(Ve!==0&&Ve!==5)return e.callbackNode=null,e.callbackPriority=0,null;var n=e.callbackNode;if(Vh()&&e.callbackNode!==n)return null;var i=ae;return i=Th(e,e===we?i:0,e.cancelPendingCommit!==null||e.timeoutHandle!==-1),i===0?null:(fS(e,i,t),SS(e,oi()),e.callbackNode!=null&&e.callbackNode===n?MS.bind(null,e):null)}function Mx(e,t){if(Vh())return null;fS(e,t,!0)}function $w(){uA(function(){(fe&6)!==0?Ym(ry,jw):bS()})}function Og(){if(va===0){var e=dr;e===0&&(e=hu,hu<<=1,(hu&261888)===0&&(hu=256)),va=e}return va}function Ex(e){return e==null||typeof e=="symbol"||typeof e=="boolean"?null:typeof e=="function"?e:Lu(e)}function tA(e,t,n,i,s){if(t==="submit"&&n&&n.stateNode===s){var a=Ex((s[$n]||null).action),r=i.submitter;r&&(t=(t=r[$n]||null)?Ex(t.formAction):r.getAttribute("formAction"),t!==null&&(a=t,r=null));var o=new Ah("action","action",null,i,s);e.push({event:o,listeners:[{instance:null,listener:function(){if(i.defaultPrevented){if(va!==0){var l=new FormData(s,r);cm(n,{pending:!0,data:l,method:s.method,action:a},null,l)}}else typeof a=="function"&&(o.preventDefault(),l=new FormData(s,r),cm(n,{pending:!0,data:l,method:s.method,action:a},a,l))},currentTarget:s}]})}}for(wu=0;wu<jp.length;wu++)Au=jp[wu],Tx=Au.toLowerCase(),wx=Au[0].toUpperCase()+Au.slice(1),Hi(Tx,"on"+wx);var Au,Tx,wx,wu;Hi(Iy,"onAnimationEnd");Hi(Py,"onAnimationIteration");Hi(Fy,"onAnimationStart");Hi("dblclick","onDoubleClick");Hi("focusin","onFocus");Hi("focusout","onBlur");Hi(hw,"onTransitionRun");Hi(fw,"onTransitionStart");Hi(dw,"onTransitionCancel");Hi(By,"onTransitionEnd");go("onMouseEnter",["mouseout","mouseover"]);go("onMouseLeave",["mouseout","mouseover"]);go("onPointerEnter",["pointerout","pointerover"]);go("onPointerLeave",["pointerout","pointerover"]);xr("onChange","change click focusin focusout input keydown keyup selectionchange".split(" "));xr("onSelect","focusout contextmenu dragend focusin keydown keyup mousedown mouseup selectionchange".split(" "));xr("onBeforeInput",["compositionend","keypress","textInput","paste"]);xr("onCompositionEnd","compositionend focusout keydown keypress keyup mousedown".split(" "));xr("onCompositionStart","compositionstart focusout keydown keypress keyup mousedown".split(" "));xr("onCompositionUpdate","compositionupdate focusout keydown keypress keyup mousedown".split(" "));var jl="abort canplay canplaythrough durationchange emptied encrypted ended error loadeddata loadedmetadata loadstart pause play playing progress ratechange resize seeked seeking stalled suspend timeupdate volumechange waiting".split(" "),eA=new Set("beforetoggle cancel close invalid load scroll scrollend toggle".split(" ").concat(jl));function ES(e,t){t=(t&4)!==0;for(var n=0;n<e.length;n++){var i=e[n],s=i.event;i=i.listeners;t:{var a=void 0;if(t)for(var r=i.length-1;0<=r;r--){var o=i[r],l=o.instance,c=o.currentTarget;if(o=o.listener,l!==a&&s.isPropagationStopped())break t;a=o,s.currentTarget=c;try{a(s)}catch(f){eh(f)}s.currentTarget=null,a=l}else for(r=0;r<i.length;r++){if(o=i[r],l=o.instance,c=o.currentTarget,o=o.listener,l!==a&&s.isPropagationStopped())break t;a=o,s.currentTarget=c;try{a(s)}catch(f){eh(f)}s.currentTarget=null,a=l}}}}function ee(e,t){var n=t[y_];n===void 0&&(n=t[y_]=new Set);var i=e+"__bubble";n.has(i)||(TS(t,e,2,!1),n.add(i))}function Rp(e,t,n){var i=0;t&&(i|=4),TS(n,e,i,t)}var Cu="_reactListening"+Math.random().toString(36).slice(2);function Ig(e){if(!e[Cu]){e[Cu]=!0,gy.forEach(function(n){n!=="selectionchange"&&(eA.has(n)||Rp(n,!1,e),Rp(n,!0,e))});var t=e.nodeType===9?e:e.ownerDocument;t===null||t[Cu]||(t[Cu]=!0,Rp("selectionchange",!1,t))}}function TS(e,t,n,i){switch(KS(t)){case 2:var s=YA;break;case 8:s=ZA;break;default:s=Vg}n=s.bind(null,t,n,e),s=void 0,!Zp||t!=="touchstart"&&t!=="touchmove"&&t!=="wheel"||(s=!0),i?s!==void 0?e.addEventListener(t,n,{capture:!0,passive:s}):e.addEventListener(t,n,!0):s!==void 0?e.addEventListener(t,n,{passive:s}):e.addEventListener(t,n,!1)}function Np(e,t,n,i,s){var a=i;if((t&1)===0&&(t&2)===0&&i!==null)t:for(;;){if(i===null)return;var r=i.tag;if(r===3||r===4){var o=i.stateNode.containerInfo;if(o===s)break;if(r===4)for(r=i.return;r!==null;){var l=r.tag;if((l===3||l===4)&&r.stateNode.containerInfo===s)return;r=r.return}for(;o!==null;){if(r=ir(o),r===null)return;if(l=r.tag,l===5||l===6||l===26||l===27){i=a=r;continue t}o=o.parentNode}}i=i.return}Ey(function(){var c=a,f=Qm(n),p=[];t:{var h=zy.get(e);if(h!==void 0){var d=Ah,_=e;switch(e){case"keypress":if(Ou(n)===0)break t;case"keydown":case"keyup":d=GT;break;case"focusin":_="focus",d=fp;break;case"focusout":_="blur",d=fp;break;case"beforeblur":case"afterblur":d=fp;break;case"click":if(n.button===2)break t;case"auxclick":case"dblclick":case"mousedown":case"mousemove":case"mouseup":case"mouseout":case"mouseover":case"contextmenu":d=C_;break;case"drag":case"dragend":case"dragenter":case"dragexit":case"dragleave":case"dragover":case"dragstart":case"drop":d=RT;break;case"touchcancel":case"touchend":case"touchmove":case"touchstart":d=qT;break;case Iy:case Py:case Fy:d=LT;break;case By:d=ZT;break;case"scroll":case"scrollend":d=AT;break;case"wheel":d=JT;break;case"copy":case"cut":case"paste":d=OT;break;case"gotpointercapture":case"lostpointercapture":case"pointercancel":case"pointerdown":case"pointermove":case"pointerout":case"pointerover":case"pointerup":d=N_;break;case"submit":d=XT;break;case"toggle":case"beforetoggle":d=jT}var b=(t&4)!==0,g=!b&&(e==="scroll"||e==="scrollend"),u=b?h!==null?h+"Capture":null:h;b=[];for(var m=c,y;m!==null;){var x=m;if(y=x.stateNode,x=x.tag,x!==5&&x!==26&&x!==27||y===null||u===null||(x=Xl(m,u),x!=null&&b.push($l(m,x,y))),g)break;m=m.return}0<b.length&&(h=new d(h,_,null,n,f),p.push({event:h,listeners:b}))}}if((t&7)===0){t:{if(d=e==="mouseover"||e==="pointerover",h=e==="mouseout"||e==="pointerout",d&&n!==Yp&&(_=n.relatedTarget||n.fromElement)&&(ir(_)||_[Co]))break t;(h||d)&&(_=f.window===f?f:(d=f.ownerDocument)?d.defaultView||d.parentWindow:window,h?(d=n.relatedTarget||n.toElement,h=c,d=d?ir(d):null,d!==null&&(g=ac(d),b=d.tag,d!==g||b!==5&&b!==27&&b!==6)&&(d=null)):(h=null,d=c),h!==d&&(b=C_,x="onMouseLeave",u="onMouseEnter",m="mouse",(e==="pointerout"||e==="pointerover")&&(b=N_,x="onPointerLeave",u="onPointerEnter",m="pointer"),g=h==null?_:Al(h),y=d==null?_:Al(d),_=new b(x,m+"leave",h,n,f),_.target=g,_.relatedTarget=y,x=null,ir(f)===c&&(b=new b(u,m+"enter",d,n,f),b.target=y,b.relatedTarget=g,x=b),g=x,b=h&&d?Ip(h,d,nA):null,h!==null&&Ax(p,_,h,b,!1),d!==null&&g!==null&&Ax(p,g,d,b,!0)))}t:{if(h=c?Al(c):window,d=h.nodeName&&h.nodeName.toLowerCase(),d==="select"||d==="input"&&h.type==="file")var E=O_;else if(U_(h))if(Ny)E=lw;else{E=rw;var w=aw}else d=h.nodeName,!d||d.toLowerCase()!=="input"||h.type!=="checkbox"&&h.type!=="radio"?c&&Jm(c.elementType)&&(E=O_):E=ow;if(E&&(E=E(e,c))){Ry(p,E,n,f);break t}w&&w(e,h,c)}switch(w=c?Al(c):window,e){case"focusin":(U_(w)||w.contentEditable==="true")&&(Qr=w,Jp=c,Ll=null);break;case"focusout":Ll=Jp=Qr=null;break;case"mousedown":Qp=!0;break;case"contextmenu":case"mouseup":case"dragend":Qp=!1,B_(p,n,f);break;case"selectionchange":if(uw)break;case"keydown":case"keyup":B_(p,n,f)}var v;if(tg)t:{switch(e){case"compositionstart":var M="onCompositionStart";break t;case"compositionend":M="onCompositionEnd";break t;case"compositionupdate":M="onCompositionUpdate";break t}M=void 0}else Jr?Ay(e,n)&&(M="onCompositionEnd"):e==="keydown"&&n.keyCode===229&&(M="onCompositionStart");M&&(wy&&n.locale!=="ko"&&(Jr||M!=="onCompositionStart"?M==="onCompositionEnd"&&Jr&&(v=Ty()):(da=f,jm="value"in da?da.value:da.textContent,Jr=!0)),w=Sh(c,M),0<w.length&&(M=new R_(M,e,null,n,f),p.push({event:M,listeners:w}),v?M.data=v:(v=Cy(n),v!==null&&(M.data=v)))),(v=tw?ew(e,n):nw(e,n))&&(M=Sh(c,"onBeforeInput"),0<M.length&&(w=new R_("onBeforeInput","beforeinput",null,n,f),p.push({event:w,listeners:M}),w.data=v)),tA(p,e,c,n,f)}ES(p,t)})}function $l(e,t,n){return{instance:e,listener:t,currentTarget:n}}function Sh(e,t){for(var n=t+"Capture",i=[];e!==null;){var s=e,a=s.stateNode;if(s=s.tag,s!==5&&s!==26&&s!==27||a===null||(s=Xl(e,n),s!=null&&i.unshift($l(e,s,a)),s=Xl(e,t),s!=null&&i.push($l(e,s,a))),e.tag===3)return i;e=e.return}return[]}function nA(e){if(e===null)return null;do e=e.return;while(e&&e.tag!==5&&e.tag!==27);return e||null}function Ax(e,t,n,i,s){for(var a=t._reactName,r=[];n!==null&&n!==i;){var o=n,l=o.alternate,c=o.stateNode;if(o=o.tag,l!==null&&l===i)break;o!==5&&o!==26&&o!==27||c===null||(l=c,s?(c=Xl(n,a),c!=null&&r.unshift($l(n,c,l))):s||(c=Xl(n,a),c!=null&&r.push($l(n,c,l)))),n=n.return}r.length!==0&&e.push({event:t,listeners:r})}var iA=/\r\n?/g,sA=/\u0000|\uFFFD/g;function Cx(e){return(typeof e=="string"?e:""+e).replace(iA,`
`).replace(sA,"")}function wS(e,t){return t=Cx(t),Cx(e)===t}function _e(e,t,n,i,s,a){switch(n){case"children":if(typeof i=="string")t==="body"||t==="textarea"&&i===""||vo(e,i);else if(typeof i=="number"||typeof i=="bigint")t!=="body"&&vo(e,""+i);else return;break;case"className":pu(e,"class",i);break;case"tabIndex":pu(e,"tabindex",i);break;case"dir":case"role":case"viewBox":case"width":case"height":pu(e,n,i);break;case"style":My(e,i,a);return;case"data":if(t!=="object"){pu(e,"data",i);break}case"src":case"href":if(i===""&&(t!=="a"||n!=="href")){e.removeAttribute(n);break}if(i==null||typeof i=="function"||typeof i=="symbol"||typeof i=="boolean"){e.removeAttribute(n);break}i=Lu(i),e.setAttribute(n,i);break;case"action":case"formAction":if(typeof i=="function"){e.setAttribute(n,"javascript:throw new Error('A React form was unexpectedly submitted. If you called form.submit() manually, consider using form.requestSubmit() instead. If you\\'re trying to use event.stopPropagation() in a submit event handler, consider also calling event.preventDefault().')");break}else typeof a=="function"&&(n==="formAction"?(t!=="input"&&_e(e,t,"name",s.name,s,null),_e(e,t,"formEncType",s.formEncType,s,null),_e(e,t,"formMethod",s.formMethod,s,null),_e(e,t,"formTarget",s.formTarget,s,null)):(_e(e,t,"encType",s.encType,s,null),_e(e,t,"method",s.method,s,null),_e(e,t,"target",s.target,s,null)));if(i==null||typeof i=="symbol"||typeof i=="boolean"){e.removeAttribute(n);break}i=Lu(i),e.setAttribute(n,i);break;case"onClick":i!=null&&(e.onclick=ns);return;case"onScroll":i!=null&&ee("scroll",e);return;case"onScrollEnd":i!=null&&ee("scrollend",e);return;case"dangerouslySetInnerHTML":if(i!=null){if(typeof i!="object"||!("__html"in i))throw Error(tt(61));if(n=i.__html,n!=null){if(s.children!=null)throw Error(tt(60));(a!=null?a.__html:void 0)!==n&&(e.innerHTML=n)}}break;case"multiple":e.multiple=i&&typeof i!="function"&&typeof i!="symbol";break;case"muted":e.muted=i&&typeof i!="function"&&typeof i!="symbol";break;case"suppressContentEditableWarning":case"suppressHydrationWarning":case"defaultValue":case"defaultChecked":case"innerHTML":case"ref":break;case"autoFocus":break;case"xlinkHref":if(i==null||typeof i=="function"||typeof i=="boolean"||typeof i=="symbol"){e.removeAttribute("xlink:href");break}n=Lu(i),e.setAttributeNS("http://www.w3.org/1999/xlink","xlink:href",n);break;case"contentEditable":case"spellCheck":case"draggable":case"value":case"autoReverse":case"externalResourcesRequired":case"focusable":case"preserveAlpha":i!=null&&typeof i!="function"&&typeof i!="symbol"?e.setAttribute(n,i):e.removeAttribute(n);break;case"inert":case"allowFullScreen":case"async":case"autoPlay":case"controls":case"credentialless":case"default":case"defer":case"disabled":case"disablePictureInPicture":case"disableRemotePlayback":case"formNoValidate":case"hidden":case"loop":case"noModule":case"noValidate":case"open":case"playsInline":case"readOnly":case"required":case"reversed":case"scoped":case"seamless":case"itemScope":i&&typeof i!="function"&&typeof i!="symbol"?e.setAttribute(n,""):e.removeAttribute(n);break;case"capture":case"download":i===!0?e.setAttribute(n,""):i!==!1&&i!=null&&typeof i!="function"&&typeof i!="symbol"?e.setAttribute(n,i):e.removeAttribute(n);break;case"cols":case"rows":case"size":case"span":i!=null&&typeof i!="function"&&typeof i!="symbol"&&!isNaN(i)&&1<=i?e.setAttribute(n,i):e.removeAttribute(n);break;case"rowSpan":case"start":i==null||typeof i=="function"||typeof i=="symbol"||isNaN(i)?e.removeAttribute(n):e.setAttribute(n,i);break;case"popover":ee("beforetoggle",e),ee("toggle",e),Du(e,"popover",i);break;case"xlinkActuate":Es(e,"http://www.w3.org/1999/xlink","xlink:actuate",i);break;case"xlinkArcrole":Es(e,"http://www.w3.org/1999/xlink","xlink:arcrole",i);break;case"xlinkRole":Es(e,"http://www.w3.org/1999/xlink","xlink:role",i);break;case"xlinkShow":Es(e,"http://www.w3.org/1999/xlink","xlink:show",i);break;case"xlinkTitle":Es(e,"http://www.w3.org/1999/xlink","xlink:title",i);break;case"xlinkType":Es(e,"http://www.w3.org/1999/xlink","xlink:type",i);break;case"xmlBase":Es(e,"http://www.w3.org/XML/1998/namespace","xml:base",i);break;case"xmlLang":Es(e,"http://www.w3.org/XML/1998/namespace","xml:lang",i);break;case"xmlSpace":Es(e,"http://www.w3.org/XML/1998/namespace","xml:space",i);break;case"is":Du(e,"is",i);break;case"innerText":case"textContent":return;default:if(!(2<n.length)||n[0]!=="o"&&n[0]!=="O"||n[1]!=="n"&&n[1]!=="N")n=TT.get(n)||n,Du(e,n,i);else return}ue=!0}function Om(e,t,n,i,s,a){switch(n){case"style":My(e,i,a);return;case"dangerouslySetInnerHTML":if(i!=null){if(typeof i!="object"||!("__html"in i))throw Error(tt(61));if(n=i.__html,n!=null){if(s.children!=null)throw Error(tt(60));(a!=null?a.__html:void 0)!==n&&(e.innerHTML=n)}}break;case"children":if(typeof i=="string")vo(e,i);else if(typeof i=="number"||typeof i=="bigint")vo(e,""+i);else return;break;case"onScroll":i!=null&&ee("scroll",e);return;case"onScrollEnd":i!=null&&ee("scrollend",e);return;case"onClick":i!=null&&(e.onclick=ns);return;case"suppressContentEditableWarning":case"suppressHydrationWarning":case"innerHTML":case"ref":return;case"innerText":case"textContent":return;default:if(!vy.hasOwnProperty(n))t:{if(n[0]==="o"&&n[1]==="n"&&(s=n.endsWith("Capture"),a=n.slice(2,s?n.length-7:void 0),t=e[$n]||null,t=t!=null?t[n]:null,typeof t=="function"&&e.removeEventListener(a,t,s),typeof i=="function")){typeof t!="function"&&t!==null&&(n in e?e[n]=null:e.hasAttribute(n)&&e.removeAttribute(n)),e.addEventListener(a,i,s);break t}ue=!0,n in e?e[n]=i:i===!0?e.setAttribute(n,""):Du(e,n,i)}return}ue=!0}function xn(e,t,n){switch(t){case"div":case"span":case"svg":case"path":case"a":case"g":case"p":case"li":break;case"img":ee("error",e),ee("load",e);var i=!1,s=!1,a;for(a in n)if(n.hasOwnProperty(a)){var r=n[a];if(r!=null)switch(a){case"src":i=!0;break;case"srcSet":s=!0;break;case"children":case"dangerouslySetInnerHTML":throw Error(tt(137,t));default:_e(e,t,a,r,n,null)}}s&&_e(e,t,"srcSet",n.srcSet,n,null),i&&_e(e,t,"src",n.src,n,null);return;case"input":ee("invalid",e);var o=a=r=s=null,l=null,c=null;for(i in n)if(n.hasOwnProperty(i)){var f=n[i];if(f!=null)switch(i){case"name":s=f;break;case"type":r=f;break;case"checked":l=f;break;case"defaultChecked":c=f;break;case"value":a=f;break;case"defaultValue":o=f;break;case"children":case"dangerouslySetInnerHTML":if(f!=null)throw Error(tt(137,t));break;default:_e(e,t,i,f,n,null)}}yy(e,a,o,l,c,r,s,!1);return;case"select":ee("invalid",e),i=r=a=null;for(s in n)if(n.hasOwnProperty(s)&&(o=n[s],o!=null))switch(s){case"value":a=o;break;case"defaultValue":r=o;break;case"multiple":i=o;default:_e(e,t,s,o,n,null)}t=a,n=r,e.multiple=!!i,t!=null?ao(e,!!i,t,!1):n!=null&&ao(e,!!i,n,!0);return;case"textarea":ee("invalid",e),a=s=i=null;for(r in n)if(n.hasOwnProperty(r)&&(o=n[r],o!=null))switch(r){case"value":i=o;break;case"defaultValue":s=o;break;case"children":a=o;break;case"dangerouslySetInnerHTML":if(o!=null)throw Error(tt(91));break;default:_e(e,t,r,o,n,null)}Sy(e,i,s,a);return;case"option":for(l in n)n.hasOwnProperty(l)&&(i=n[l],i!=null)&&(l==="selected"?e.selected=i&&typeof i!="function"&&typeof i!="symbol":_e(e,t,l,i,n,null));return;case"dialog":ee("beforetoggle",e),ee("toggle",e),ee("cancel",e),ee("close",e);break;case"iframe":case"object":ee("load",e);break;case"video":case"audio":for(i=0;i<jl.length;i++)ee(jl[i],e);break;case"image":ee("error",e),ee("load",e);break;case"details":ee("toggle",e);break;case"embed":case"source":case"link":ee("error",e),ee("load",e);case"area":case"base":case"br":case"col":case"hr":case"keygen":case"meta":case"param":case"track":case"wbr":case"menuitem":for(c in n)if(n.hasOwnProperty(c)&&(i=n[c],i!=null))switch(c){case"children":case"dangerouslySetInnerHTML":throw Error(tt(137,t));default:_e(e,t,c,i,n,null)}return;default:if(Jm(t)){for(f in n)n.hasOwnProperty(f)&&(i=n[f],i!==void 0&&Om(e,t,f,i,n,void 0));return}}for(o in n)n.hasOwnProperty(o)&&(i=n[o],i!=null&&_e(e,t,o,i,n,null))}var aA={};function rA(e,t,n,i){switch(t){case"div":case"span":case"svg":case"path":case"a":case"g":case"p":case"li":break;case"input":var s=null,a=null,r=null,o=null,l=null,c=null,f=null;for(d in n){var p=n[d];if(n.hasOwnProperty(d)&&p!=null)switch(d){case"checked":break;case"value":break;case"defaultValue":l=p;default:i.hasOwnProperty(d)||_e(e,t,d,null,i,p)}}for(var h in i){var d=i[h];if(p=n[h],i.hasOwnProperty(h)&&(d!=null||p!=null))switch(h){case"type":d!==p&&(ue=!0),a=d;break;case"name":d!==p&&(ue=!0),s=d;break;case"checked":d!==p&&(ue=!0),c=d;break;case"defaultChecked":d!==p&&(ue=!0),f=d;break;case"value":d!==p&&(ue=!0),r=d;break;case"defaultValue":d!==p&&(ue=!0),o=d;break;case"children":case"dangerouslySetInnerHTML":if(d!=null)throw Error(tt(137,t));break;default:d!==p&&_e(e,t,h,d,i,p)}}qp(e,r,o,l,c,f,a,s);return;case"select":d=r=o=h=null;for(a in n)if(l=n[a],n.hasOwnProperty(a)&&l!=null)switch(a){case"value":break;case"multiple":d=l;default:i.hasOwnProperty(a)||_e(e,t,a,null,i,l)}for(s in i)if(a=i[s],l=n[s],i.hasOwnProperty(s)&&(a!=null||l!=null))switch(s){case"value":a!==l&&(ue=!0),h=a;break;case"defaultValue":a!==l&&(ue=!0),o=a;break;case"multiple":a!==l&&(ue=!0),r=a;default:a!==l&&_e(e,t,s,a,i,l)}t=o,n=r,i=d,h!=null?ao(e,!!n,h,!1):!!i!=!!n&&(t!=null?ao(e,!!n,t,!0):ao(e,!!n,n?[]:"",!1));return;case"textarea":d=h=null;for(o in n)if(s=n[o],n.hasOwnProperty(o)&&s!=null&&!i.hasOwnProperty(o))switch(o){case"value":break;case"children":break;default:_e(e,t,o,null,i,s)}for(r in i)if(s=i[r],a=n[r],i.hasOwnProperty(r)&&(s!=null||a!=null))switch(r){case"value":s!==a&&(ue=!0),h=s;break;case"defaultValue":s!==a&&(ue=!0),d=s;break;case"children":break;case"dangerouslySetInnerHTML":if(s!=null)throw Error(tt(91));break;default:s!==a&&_e(e,t,r,s,i,a)}by(e,h,d);return;case"option":for(var _ in n)h=n[_],n.hasOwnProperty(_)&&h!=null&&!i.hasOwnProperty(_)&&(_==="selected"?e.selected=!1:_e(e,t,_,null,i,h));for(l in i)h=i[l],d=n[l],i.hasOwnProperty(l)&&h!==d&&(h!=null||d!=null)&&(l==="selected"?(h!==d&&(ue=!0),e.selected=h&&typeof h!="function"&&typeof h!="symbol"):_e(e,t,l,h,i,d));return;case"img":case"link":case"area":case"base":case"br":case"col":case"embed":case"hr":case"keygen":case"meta":case"param":case"source":case"track":case"wbr":case"menuitem":for(var b in n)h=n[b],n.hasOwnProperty(b)&&h!=null&&!i.hasOwnProperty(b)&&_e(e,t,b,null,i,h);for(c in i)if(h=i[c],d=n[c],i.hasOwnProperty(c)&&h!==d&&(h!=null||d!=null))switch(c){case"children":case"dangerouslySetInnerHTML":if(h!=null)throw Error(tt(137,t));break;default:_e(e,t,c,h,i,d)}return;default:if(Jm(t)){for(var g in n)h=n[g],n.hasOwnProperty(g)&&h!==void 0&&!i.hasOwnProperty(g)&&Om(e,t,g,void 0,i,h);for(f in i)h=i[f],d=n[f],!i.hasOwnProperty(f)||h===d||h===void 0&&d===void 0||Om(e,t,f,h,i,d);return}}for(var u in n)h=n[u],n.hasOwnProperty(u)&&h!=null&&!i.hasOwnProperty(u)&&_e(e,t,u,null,i,h);for(p in i)h=i[p],d=n[p],!i.hasOwnProperty(p)||h===d||h==null&&d==null||_e(e,t,p,h,i,d)}function Rx(e){switch(e){case"css":case"script":case"font":case"img":case"image":case"input":case"link":return!0;default:return!1}}function oA(){if(typeof performance.getEntriesByType=="function"){for(var e=0,t=0,n=performance.getEntriesByType("resource"),i=0;i<n.length;i++){var s=n[i],a=s.transferSize,r=s.initiatorType,o=s.duration;if(a&&o&&Rx(r)){for(r=0,o=s.responseEnd,i+=1;i<n.length;i++){var l=n[i],c=l.startTime;if(c>o)break;var f=l.transferSize,p=l.initiatorType;f&&Rx(p)&&(l=l.responseEnd,r+=f*(l<o?1:(o-c)/(l-c)))}if(--i,t+=8*(a+r)/(s.duration/1e3),e++,10<e)break}}if(0<e)return t/e/1e6}return navigator.connection&&(e=navigator.connection.downlink,typeof e=="number")?e:5}var Im=null,Pm=null;function tc(e){return e.nodeType===9?e:e.ownerDocument}function Nx(e){switch(e){case"http://www.w3.org/2000/svg":return 1;case"http://www.w3.org/1998/Math/MathML":return 2;default:return 0}}function AS(e,t){if(e===0)switch(t){case"svg":return 1;case"math":return 2;default:return 0}return e===1&&t==="foreignObject"?0:e}function CS(e,t,n,i){return n=tc(n).createElement(e),n[mn]=i,n[$n]=t,xn(n,e,t),ln(n),n}function Fm(e,t){return e==="textarea"||e==="noscript"||typeof t.children=="string"||typeof t.children=="number"||typeof t.children=="bigint"||typeof t.dangerouslySetInnerHTML=="object"&&t.dangerouslySetInnerHTML!==null&&t.dangerouslySetInnerHTML.__html!=null}var Dp=null;function lA(){var e=window.event;return e&&e.type==="popstate"?e===Dp?!1:(Dp=e,!0):(Dp=null,!1)}var Pg=typeof setTimeout=="function"?setTimeout:void 0,cA=typeof clearTimeout=="function"?clearTimeout:void 0,Dx=typeof Promise=="function"?Promise:void 0,Lx=typeof requestAnimationFrame=="function"?requestAnimationFrame:Pg,uA=typeof queueMicrotask=="function"?queueMicrotask:typeof Dx!="undefined"?function(e){return Dx.resolve(null).then(e).catch(hA)}:Pg;function hA(e){setTimeout(function(){throw e})}function Oa(e){return e==="head"}function Ux(e,t){var n=t,i=0;do{var s=n.nextSibling;if(e.removeChild(n),s&&s.nodeType===8)if(n=s.data,n==="/$"||n==="/&"){if(i===0){e.removeChild(s),Ao(t);return}i--}else if(n==="$"||n==="$?"||n==="$~"||n==="$!"||n==="&")i++;else if(n==="html")Up(e.ownerDocument.documentElement);else if(n==="head"){n=e.ownerDocument.head,Up(n);for(var a=n.firstChild;a;){var r=a.nextSibling,o=a.nodeName;a[cc]||o==="SCRIPT"||o==="STYLE"||o==="LINK"&&a.rel.toLowerCase()==="stylesheet"||n.removeChild(a),a=r}}else n==="body"&&Up(e.ownerDocument.body);n=s}while(n);Ao(t)}function Ox(e,t){var n=e;e=0;do{var i=n.nextSibling;if(n.nodeType===1?t?(n._stashedDisplay=n.style.display,n.style.display="none"):(n.style.display=n._stashedDisplay||"",n.getAttribute("style")===""&&n.removeAttribute("style")):n.nodeType===3&&(t?(n._stashedText=n.nodeValue,n.nodeValue=""):n.nodeValue=n._stashedText||""),i&&i.nodeType===8)if(n=i.data,n==="/$"){if(e===0)break;e--}else n!=="$"&&n!=="$?"&&n!=="$~"&&n!=="$!"||e++;n=i}while(n)}function RS(e,t,n){if(t=CSS.escape(t)!==t?"r-"+btoa(t).replace(/=/g,""):t,e.style.viewTransitionName=t,n!=null&&(e.style.viewTransitionClass=n),n=getComputedStyle(e),n.display==="inline"){if(t=e.getClientRects(),t.length===1)var i=1;else for(var s=i=0;s<t.length;s++){var a=t[s];0<a.width&&0<a.height&&i++}i===1&&(e=e.style,e.display=t.length===1?"inline-block":"block",e.marginTop="-"+n.paddingTop,e.marginBottom="-"+n.paddingBottom)}}function NS(e,t){e=e.style,t=t.style;var n=t!=null?t.hasOwnProperty("viewTransitionName")?t.viewTransitionName:t.hasOwnProperty("view-transition-name")?t["view-transition-name"]:null:null;e.viewTransitionName=n==null||typeof n=="boolean"?"":(""+n).trim(),n=t!=null?t.hasOwnProperty("viewTransitionClass")?t.viewTransitionClass:t.hasOwnProperty("view-transition-class")?t["view-transition-class"]:null:null,e.viewTransitionClass=n==null||typeof n=="boolean"?"":(""+n).trim(),e.display==="inline-block"&&(t==null?e.display=e.margin="":(n=t.display,e.display=n==null||typeof n=="boolean"?"":n,n=t.margin,n!=null?e.margin=n:(n=t.hasOwnProperty("marginTop")?t.marginTop:t["margin-top"],e.marginTop=n==null||typeof n=="boolean"?"":n,t=t.hasOwnProperty("marginBottom")?t.marginBottom:t["margin-bottom"],e.marginBottom=t==null||typeof t=="boolean"?"":t)))}function DS(e,t,n){return n=n.ownerDocument.defaultView,{rect:e,abs:t.position==="absolute"||t.position==="fixed",clip:t.clipPath!=="none"||t.overflow!=="visible"||t.filter!=="none"||t.mask!=="none"||t.mask!=="none"||t.borderRadius!=="0px",view:0<=e.bottom&&0<=e.right&&e.top<=n.innerHeight&&e.left<=n.innerWidth}}function Bm(e){var t=e.getBoundingClientRect(),n=getComputedStyle(e);return DS(t,n,e)}function fA(e){var t=e.getBoundingClientRect();t=new DOMRect(t.x+2e4,t.y+2e4,t.width,t.height);var n=getComputedStyle(e);return DS(t,n,e)}function dA(e){return e.documentElement.clientHeight}function pA(e){this.addEventListener("load",e),this.addEventListener("error",e)}function mA(e,t,n,i,s,a,r,o,l){var c=t.nodeType===9?t:t.ownerDocument;try{var f=c.startViewTransition({update:function(){var h=c.defaultView,d=h.navigation&&h.navigation.transition,_=c.fonts.status;i();var b=[];if(_==="loaded"&&(dA(c),c.fonts.status==="loading"&&b.push(c.fonts.ready)),_=b.length,e!==null)for(var g=e.suspenseyImages,u=0,m=0;m<g.length;m++){var y=g[m];if(!y.complete){var x=y.getBoundingClientRect();if(0<x.bottom&&0<x.right&&x.top<h.innerHeight&&x.left<h.innerWidth){if(u+=kS(y),u>Yu){b.length=_;break}y=new Promise(pA.bind(y)),b.push(y)}}}if(0<b.length)return h=Promise.race([Promise.all(b),new Promise(function(E){return setTimeout(E,500)})]).then(s,s),(d?Promise.allSettled([d.finished,h]):h).then(a,a);if(s(),d)return d.finished.then(a,a);a()},types:n});c.__reactViewTransition=f;var p=[];return f.ready.then(function(){for(var h=c.documentElement.getAnimations({subtree:!0}),d=0;d<h.length;d++){var _=h[d],b=_.effect,g=b.pseudoElement;if(g!=null&&g.startsWith("::view-transition")){p.push(_),_=b.getKeyframes();for(var u=g=void 0,m=!0,y=0;y<_.length;y++){var x=_[y],E=x.width;if(g===void 0)g=E;else if(g!==E){m=!1;break}if(E=x.height,u===void 0)u=E;else if(u!==E){m=!1;break}delete x.width,delete x.height,x.transform==="none"&&delete x.transform}m&&g!==void 0&&u!==void 0&&(b.setKeyframes(_),m=getComputedStyle(b.target,b.pseudoElement),m.width!==g||m.height!==u)&&(m=_[0],m.width=g,m.height=u,m=_[_.length-1],m.width=g,m.height=u,b.setKeyframes(_))}}r()},function(h){c.__reactViewTransition===f&&(c.__reactViewTransition=null);try{typeof h=="object"&&h!==null&&h.name==="InvalidStateError"&&(h.message==="View transition was skipped because document visibility state is hidden."||h.message==="Skipping view transition because document visibility state has become hidden."||h.message==="Skipping view transition because viewport size changed."||h.message==="Transition was aborted because of invalid state")&&(h=null),h!==null&&l(h)}finally{i(),s(),r()}}),f.finished.finally(function(){for(var h=0;h<p.length;h++)p[h].cancel();c.__reactViewTransition===f&&(c.__reactViewTransition=null),o()}),f}catch{return i(),s(),r(),null}}function sr(e,t){this._scope=document.documentElement,this._selector="::view-transition-"+e+"("+t+")"}sr.prototype.animate=function(e,t){return t=typeof t=="number"?{duration:t}:Ae({},t),t.pseudoElement=this._selector,this._scope.animate(e,t)};sr.prototype.getAnimations=function(){for(var e=this._scope,t=this._selector,n=e.getAnimations({subtree:!0}),i=[],s=0;s<n.length;s++){var a=n[s].effect;a!==null&&a.target===e&&a.pseudoElement===t&&i.push(n[s])}return i};sr.prototype.getComputedStyle=function(){return getComputedStyle(this._scope,this._selector)};function LS(e){return{name:e,group:new sr("group",e),imagePair:new sr("image-pair",e),old:new sr("old",e),new:new sr("new",e)}}function fi(e){this._fragmentFiber=e,this._observers=this._eventListeners=null}fi.prototype.addEventListener=function(e,t,n){var i=null,s=null;if(!(n!=null&&typeof n!="boolean"&&(i=n.signal||null,i!==null&&i.aborted))){this._eventListeners===null&&(this._eventListeners=[]);var a=this._eventListeners;if(US(a,e,t,n)===-1){var r=this,o=t;n!=null&&typeof n!="boolean"&&n.once===!0&&(o=function(l){r.removeEventListener(e,t,n),typeof t=="function"?t.call(this,l):t.handleEvent(l)}),i!==null&&(s=r.removeEventListener.bind(r,e,t,n),i.addEventListener("abort",s,{once:!0}),s=i.removeEventListener.bind(i,"abort",s)),i=Mo(n),a.push({type:e,listener:t,optionsOrUseCapture:n,attachedListener:o,cleanup:s}),jn(this._fragmentFiber.child,!1,gA,e,o,i)}this._eventListeners=a}};function gA(e,t,n,i){return $e(e).addEventListener(t,n,i),!1}fi.prototype.removeEventListener=function(e,t,n){var i=this._eventListeners;if(i!==null&&(t=US(i,e,t,n),t!==-1)){var s=i[t];n=s.attachedListener;var a=s.cleanup;s=Mo(s.optionsOrUseCapture),jn(this._fragmentFiber.child,!1,vA,e,n,s),i.splice(t,1),a!==null&&a()}};function vA(e,t,n,i){return $e(e).removeEventListener(t,n,i),!1}function Mo(e){return e!=null&&typeof e!="boolean"&&(e.once===!0||e.signal instanceof AbortSignal)?{capture:e.capture,passive:e.passive}:e}function Ix(e){return e==null?"c=0":typeof e=="boolean"?"c="+(e?"1":"0"):"c="+(e.capture?"1":"0")}function US(e,t,n,i){if(e.length===0)return-1;i=Ix(i);for(var s=0;s<e.length;s++){var a=e[s];if(a.type===t&&a.listener===n&&Ix(a.optionsOrUseCapture)===i)return s}return-1}fi.prototype.dispatchEvent=function(e){var t=_r(this._fragmentFiber);if(t===null)return!0;t=$e(t);var n=this._eventListeners;if(n!==null&&0<n.length||!e.bubbles){var i=t.nodeType===9?t.createComment(""):document.createTextNode("");if(n)for(var s=0;s<n.length;s++){var a=n[s];i.addEventListener(a.type,a.attachedListener,Mo(a.optionsOrUseCapture))}if(t.appendChild(i),e=i.dispatchEvent(e),n)for(s=0;s<n.length;s++)a=n[s],i.removeEventListener(a.type,a.attachedListener,Mo(a.optionsOrUseCapture));return t.removeChild(i),e}return t.dispatchEvent(e)};fi.prototype.focus=function(e){jn(this._fragmentFiber.child,!0,OS,e,void 0,void 0)};function OS(e,t){return e.tag===6?!1:(e=$e(e),RA(e,t))}fi.prototype.focusLast=function(e){var t=[];jn(this._fragmentFiber.child,!0,Fg,t,void 0,void 0);for(var n=t.length-1;0<=n&&!OS(t[n],e);n--);};function Fg(e,t){return t.push(e),!1}fi.prototype.blur=function(){var e=_r(this._fragmentFiber);e!==null&&(e=$e(e),e=tc(e).activeElement,e!==null&&jn(this._fragmentFiber.child,!1,_A,e,void 0,void 0))};function _A(e,t){return e.tag===6?!1:(e=$e(e),e===t||e.contains(t)?(t.blur(),!0):!1)}fi.prototype.observeUsing=function(e){this._observers===null&&(this._observers=new Set),this._observers.add(e),jn(this._fragmentFiber.child,!1,xA,e,void 0,void 0)};function xA(e,t){return e.tag===6||(e=$e(e),t.observe(e)),!1}fi.prototype.unobserveUsing=function(e){var t=this._observers;if(t!==null&&t.has(e)){t.delete(e),jn(this._fragmentFiber.child,!1,yA,e,void 0,void 0);for(var n=t=0;n<Bi.length;n++){var i=Bi[n];i.fragmentInstance===this&&i.observer===e?e.unobserve(i.instance):Bi[t++]=i}Bi.length=t}};function yA(e,t){return e.tag===6||(e=$e(e),t.unobserve(e)),!1}var Bi=[],Lp=!1;function bA(e,t,n){Bi.push({fragmentInstance:e,observer:t,instance:n}),Lp||(Lp=!0,NA(function(){Lp=!1;var i=Bi;Bi=[];for(var s=0;s<i.length;s++){var a=i[s];a.observer.unobserve(a.instance)}}))}fi.prototype.getClientRects=function(){var e=[];return jn(this._fragmentFiber.child,!1,SA,e,void 0,void 0),e};function SA(e,t){if(e.tag===6){e=e.stateNode;var n=e.ownerDocument.createRange();n.selectNodeContents(e),t.push.apply(t,n.getClientRects())}else e=$e(e),t.push.apply(t,e.getClientRects());return!1}fi.prototype.getRootNode=function(e){var t=_r(this._fragmentFiber);return t===null?this:$e(t).getRootNode(e)};fi.prototype.compareDocumentPosition=function(e){var t=_r(this._fragmentFiber);if(t===null)return Node.DOCUMENT_POSITION_DISCONNECTED;var n=[];jn(this._fragmentFiber.child,!1,Fg,n,void 0,void 0);var i=$e(t);if(n.length===0){if(n=i,p_(this._fragmentFiber)){t:{for(t=this._fragmentFiber.return;t!==null;){if(t.tag===4){t=t.stateNode.containerInfo;break t}if(t.tag===3||t.tag===5||t.tag===27)break;t=t.return}t=null}t!=null&&(n=t)}t=this._fragmentFiber;var s=i=n.compareDocumentPosition(e);return n===e?s=Node.DOCUMENT_POSITION_CONTAINS:i&Node.DOCUMENT_POSITION_CONTAINED_BY&&(n=ny(t)[1],n===null?s=Node.DOCUMENT_POSITION_PRECEDING:(e=$e(n).compareDocumentPosition(e),s=e===0||e&Node.DOCUMENT_POSITION_FOLLOWING?Node.DOCUMENT_POSITION_FOLLOWING:Node.DOCUMENT_POSITION_PRECEDING)),s|=Node.DOCUMENT_POSITION_IMPLEMENTATION_SPECIFIC}t=$e(n[0]),s=$e(n[n.length-1]);var a=p_(this._fragmentFiber)?t.parentElement:i;if(a==null)return Node.DOCUMENT_POSITION_DISCONNECTED;i=a.compareDocumentPosition(t)&Node.DOCUMENT_POSITION_CONTAINED_BY,a=a.compareDocumentPosition(s)&Node.DOCUMENT_POSITION_CONTAINED_BY;var r=t.compareDocumentPosition(e),o=s.compareDocumentPosition(e),l=r&Node.DOCUMENT_POSITION_CONTAINED_BY||o&Node.DOCUMENT_POSITION_CONTAINED_BY;return o=i&&a&&r&Node.DOCUMENT_POSITION_FOLLOWING&&o&Node.DOCUMENT_POSITION_PRECEDING,t=i&&t===e||a&&s===e||l||o?Node.DOCUMENT_POSITION_CONTAINED_BY:!i&&t===e||!a&&s===e?Node.DOCUMENT_POSITION_IMPLEMENTATION_SPECIFIC:r,t&Node.DOCUMENT_POSITION_DISCONNECTED||t&Node.DOCUMENT_POSITION_IMPLEMENTATION_SPECIFIC||MA(t,this._fragmentFiber,n[0],n[n.length-1],e)?t:Node.DOCUMENT_POSITION_IMPLEMENTATION_SPECIFIC};function MA(e,t,n,i,s){var a=ir(s);if(e&Node.DOCUMENT_POSITION_CONTAINED_BY){if(n=!!a)t:{for(;a!==null;){if(a.tag===7&&(a===t||a.alternate===t)){n=!0;break t}a=a.return}n=!1}return n}if(e&Node.DOCUMENT_POSITION_CONTAINS){if(a===null)return a=s.ownerDocument,s===a||s===a.documentElement||s===a.body;t:{for(a=t,t=_r(t);a!==null;){if(!(a.tag!==5&&a.tag!==3&&a.tag!==27||a!==t&&a.alternate!==t)){a=!0;break t}a=a.return}a=!1}return a}return e&Node.DOCUMENT_POSITION_PRECEDING?((t=!!a)&&!(t=a===n)&&(t=Ip(n,a,m_),t===null?t=!1:(jn(t,!0,$E,a,n),a=qr,qr=null,t=a!==null)),t):e&Node.DOCUMENT_POSITION_FOLLOWING?((t=!!a)&&!(t=a===i)&&(t=Ip(i,a,m_),t===null?t=!1:(jn(t,!0,tT,a,i),a=qr,Op=qr=null,t=a!==null)),t):!1}function Px(e,t){var n=e.ownerDocument.createRange();n.selectNodeContents(e),e=n.getBoundingClientRect(),window.scrollTo(window.scrollX+e.left,t?window.scrollY+e.top:window.scrollY+e.bottom-window.innerHeight)}fi.prototype.scrollIntoView=function(e){if(typeof e=="object")throw Error(tt(566));var t=[];jn(this._fragmentFiber.child,!1,Fg,t,void 0,void 0);var n=e!==!1;if(t.length===0){var i=ny(this._fragmentFiber);if(i=n?i[1]||i[0]||_r(this._fragmentFiber):i[0]||i[1],i===null)return;if(i.tag===6){e=$e(i),Px(e,n);return}if(i=$e(i),i.nodeType!==9){if(i.nodeType===11){n="host"in i?i.host:null,n!==null&&n.scrollIntoView(e);return}i.scrollIntoView(e)}}for(i=n?t.length-1:0;i!==(n?-1:t.length);){var s=t[i];s.tag===6?(s=$e(s),Px(s,n)):$e(s).scrollIntoView(e),i+=n?-1:1}};function EA(e,t){return e=$e(e),IS(e,t),!1}function IS(e,t){e.reactFragments==null&&(e.reactFragments=new Set),e.reactFragments.add(t)}function PS(e,t){var n=t._eventListeners;if(n!==null)for(var i=0;i<n.length;i++){var s=n[i];e.addEventListener(s.type,s.attachedListener,Mo(s.optionsOrUseCapture))}e.nodeType!==3&&(n=t._observers,n!==null&&n.forEach(function(a){for(var r=0,o=0;o<Bi.length;o++){var l=Bi[o];(l.fragmentInstance!==t||l.observer!==a||l.instance!==e)&&(Bi[r++]=l)}Bi.length=r,a.observe(e)}),IS(e,t))}function TA(e,t){var n=t._eventListeners;if(n!==null)for(var i=0;i<n.length;i++){var s=n[i];e.removeEventListener(s.type,s.attachedListener,Mo(s.optionsOrUseCapture))}e.nodeType!==3&&(n=t._observers,n!==null&&n.forEach(function(a){typeof a.rootMargin=="string"?bA(t,a,e):a.unobserve(e)}),e.reactFragments!=null&&e.reactFragments.delete(t))}function zm(e){var t=e.firstChild;for(t&&t.nodeType===10&&(t=t.nextSibling);t;){var n=t;switch(t=t.nextSibling,n.nodeName){case"HTML":case"HEAD":case"BODY":zm(n),wh(n);continue;case"SCRIPT":case"STYLE":continue;case"LINK":if(n.rel.toLowerCase()==="stylesheet")continue}e.removeChild(n)}}function wA(e,t,n,i){for(;e.nodeType===1;){var s=n;if(e.nodeName.toLowerCase()!==t.toLowerCase()){if(!i&&(e.nodeName!=="INPUT"||e.type!=="hidden"))break}else if(i){if(!e[cc])switch(t){case"meta":if(!e.hasAttribute("itemprop"))break;return e;case"link":if(a=e.getAttribute("rel"),a==="stylesheet"&&e.hasAttribute("data-precedence"))break;if(a!==s.rel||e.getAttribute("href")!==(s.href==null||s.href===""?null:s.href)||e.getAttribute("crossorigin")!==(s.crossOrigin==null?null:s.crossOrigin)||e.getAttribute("title")!==(s.title==null?null:s.title))break;return e;case"style":if(e.hasAttribute("data-precedence"))break;return e;case"script":if(a=e.getAttribute("src"),(a!==(s.src==null?null:s.src)||e.getAttribute("type")!==(s.type==null?null:s.type)||e.getAttribute("crossorigin")!==(s.crossOrigin==null?null:s.crossOrigin))&&a&&e.hasAttribute("async")&&!e.hasAttribute("itemprop"))break;return e;default:return e}}else if(t==="input"&&e.type==="hidden"){var a=s.name==null?null:""+s.name;if(s.type==="hidden"&&e.getAttribute("name")===a)return e}else return e;if(e=Ci(e.nextSibling),e===null)break}return null}function AA(e,t,n){if(t==="")return null;for(;e.nodeType!==3;)if((e.nodeType!==1||e.nodeName!=="INPUT"||e.type!=="hidden")&&!n||(e=Ci(e.nextSibling),e===null))return null;return e}function FS(e,t){for(;e.nodeType!==8;)if((e.nodeType!==1||e.nodeName!=="INPUT"||e.type!=="hidden")&&!t||(e=Ci(e.nextSibling),e===null))return null;return e}function Hm(e){return e.data==="$?"||e.data==="$~"}function Bg(e){return e.data==="$!"||e.data==="$?"&&e.ownerDocument.readyState!=="loading"}function CA(e,t){var n=e.ownerDocument;if(e.data==="$~")e._reactRetry=t;else if(e.data!=="$?"||n.readyState!=="loading")t();else{var i=function(){t(),n.removeEventListener("DOMContentLoaded",i)};n.addEventListener("DOMContentLoaded",i),e._reactRetry=i}}function Ci(e){for(;e!=null;e=e.nextSibling){var t=e.nodeType;if(t===1||t===3)break;if(t===8){if(t=e.data,t==="$"||t==="$!"||t==="$?"||t==="$~"||t==="&"||t==="F!"||t==="F")break;if(t==="/$"||t==="/&")return null}}return e}var Gm=null;function Fx(e){e=e.nextSibling;for(var t=0;e;){if(e.nodeType===8){var n=e.data;if(n==="/$"||n==="/&"){if(t===0)return Ci(e.nextSibling);t--}else n!=="$"&&n!=="$!"&&n!=="$?"&&n!=="$~"&&n!=="&"||t++}e=e.nextSibling}return null}function Bx(e){e=e.previousSibling;for(var t=0;e;){if(e.nodeType===8){var n=e.data;if(n==="$"||n==="$!"||n==="$?"||n==="$~"||n==="&"){if(t===0)return e;t--}else n!=="/$"&&n!=="/&"||t++}e=e.previousSibling}return null}function RA(e,t){function n(){i=!0}if(e.ownerDocument.activeElement===e)return!0;var i=!1;try{e.ownerDocument.addEventListener("focus",n,!0),(e.focus||HTMLElement.prototype.focus).call(e,t)}finally{e.ownerDocument.removeEventListener("focus",n,!0)}return i}function NA(e){Lx(function(){Lx(function(t){return e(t)})})}function BS(e,t,n){switch(t=tc(n),e){case"html":if(e=t.documentElement,!e)throw Error(tt(452));return e;case"head":if(e=t.head,!e)throw Error(tt(453));return e;case"body":if(e=t.body,!e)throw Error(tt(454));return e;default:throw Error(tt(451))}}function zS(e,t,n){for(var i in n){var s=n[i];n.hasOwnProperty(i)&&s!=null&&_e(e,t,i,null,aA,s)}n.dangerouslySetInnerHTML!=null&&(e.textContent=""),e.onclick===ns&&(e.onclick=null),wh(e)}function Up(e){for(var t=e.attributes;t.length;)e.removeAttributeNode(t[0]);wh(e)}var Ri=new Map,zx=new Set;function ec(e){if(typeof e.getRootNode=="function"){var t=e.getRootNode();if(t.nodeType===9||t.nodeType===11)return t}return e.nodeType===9?e:e.ownerDocument}var Bs=de.d;de.d={f:DA,r:LA,D:UA,C:OA,L:IA,m:PA,X:BA,S:FA,M:zA};function DA(){var e=Bs.f(),t=Hh();return e||t}function LA(e){var t=Ro(e);t!==null&&t.tag===5&&t.type==="form"?Mb(t):Bs.r(e)}var Uo=typeof document=="undefined"?null:document;function HS(e,t,n){var i=Uo;if(i&&typeof t=="string"&&t){var s=Ti(t);s='link[rel="'+e+'"][href="'+s+'"]',typeof n=="string"&&(s+='[crossorigin="'+n+'"]'),zx.has(s)||(zx.add(s),e={rel:e,crossOrigin:n,href:t},i.querySelector(s)===null&&(t=i.createElement("link"),xn(t,"link",e),ln(t),i.head.appendChild(t)))}}function UA(e){Bs.D(e),HS("dns-prefetch",e,null)}function OA(e,t){Bs.C(e,t),HS("preconnect",e,t)}function IA(e,t,n){Bs.L(e,t,n);var i=Uo;if(i&&e&&t){var s='link[rel="preload"][as="'+Ti(t)+'"]';t==="image"&&n&&n.imageSrcSet?(s+='[imagesrcset="'+Ti(n.imageSrcSet)+'"]',typeof n.imageSizes=="string"&&(s+='[imagesizes="'+Ti(n.imageSizes)+'"]')):s+='[href="'+Ti(e)+'"]';var a=s;switch(t){case"style":a=Eo(e);break;case"script":a=Oo(e)}if(!(Ri.has(a)||(e=Ae({rel:"preload",href:t==="image"&&n&&n.imageSrcSet?void 0:e,as:t},n),Ri.set(a,e),i.querySelector(s)!==null||t==="style"&&i.querySelector(mc(a))||t==="script"&&i.querySelector(gc(a))))){var r=i.createElement("link");xn(r,"link",e),t==="style"&&(r[th]=!0,r.onload=r.onerror=function(){my(r)}),ln(r),i.head.appendChild(r)}}}function PA(e,t){Bs.m(e,t);var n=Uo;if(n&&e){var i=t&&typeof t.as=="string"?t.as:"script",s='link[rel="modulepreload"][as="'+Ti(i)+'"][href="'+Ti(e)+'"]',a=s;switch(i){case"audioworklet":case"paintworklet":case"serviceworker":case"sharedworker":case"worker":case"script":a=Oo(e)}if(!Ri.has(a)&&(e=Ae({rel:"modulepreload",href:e},t),Ri.set(a,e),n.querySelector(s)===null)){switch(i){case"audioworklet":case"paintworklet":case"serviceworker":case"sharedworker":case"worker":case"script":if(n.querySelector(gc(a)))return}i=n.createElement("link"),xn(i,"link",e),ln(i),n.head.appendChild(i)}}}function FA(e,t,n){Bs.S(e,t,n);var i=Uo;if(i&&e){var s=so(i).hoistableStyles,a=Eo(e);t=t||"default";var r=s.get(a);if(!r){var o={loading:0,preload:null};if(r=i.querySelector(mc(a)))o.loading=5;else{e=Ae({rel:"stylesheet",href:e,"data-precedence":t},n),(n=Ri.get(a))&&zg(e,n);var l=r=i.createElement("link");ln(l),xn(l,"link",e),l._p=new Promise(function(c,f){l.onload=c,l.onerror=f}),l.addEventListener("load",function(){o.loading|=1}),l.addEventListener("error",function(){o.loading|=2}),o.loading|=4,Wu(r,t,i)}r={type:"stylesheet",instance:r,count:1,state:o},s.set(a,r)}}}function BA(e,t){Bs.X(e,t);var n=Uo;if(n&&e){var i=so(n).hoistableScripts,s=Oo(e),a=i.get(s);a||(a=n.querySelector(gc(s)),a||(e=Ae({src:e,async:!0},t),(t=Ri.get(s))&&Hg(e,t),a=n.createElement("script"),ln(a),xn(a,"link",e),n.head.appendChild(a)),a={type:"script",instance:a,count:1,state:null},i.set(s,a))}}function zA(e,t){Bs.M(e,t);var n=Uo;if(n&&e){var i=so(n).hoistableScripts,s=Oo(e),a=i.get(s);a||(a=n.querySelector(gc(s)),a||(e=Ae({src:e,async:!0,type:"module"},t),(t=Ri.get(s))&&Hg(e,t),a=n.createElement("script"),ln(a),xn(a,"link",e),n.head.appendChild(a)),a={type:"script",instance:a,count:1,state:null},i.set(s,a))}}function Hx(e,t,n,i){var s=(s=_a.current)?ec(s):null;if(!s)throw Error(tt(446));switch(e){case"meta":case"title":return null;case"style":return typeof n.precedence=="string"&&typeof n.href=="string"?(n=Eo(n.href),t=so(s).hoistableStyles,i=t.get(n),i||(i={type:"style",instance:null,count:0,state:null},t.set(n,i)),i):{type:"void",instance:null,count:0,state:null};case"link":if(n.rel==="stylesheet"&&typeof n.href=="string"&&typeof n.precedence=="string"){e=Eo(n.href);var a=so(s).hoistableStyles,r=a.get(e);if(r||(s=s.ownerDocument||s,r={type:"stylesheet",instance:null,count:0,state:{loading:0,preload:null}},a.set(e,r),(a=s.querySelector(mc(e)))?a._p||(r.instance=a,r.state.loading=5):(a=Ri.get(e),a||(a={rel:"preload",as:"style",href:n.href,crossOrigin:n.crossOrigin,integrity:n.integrity,media:n.media,hrefLang:n.hrefLang,referrerPolicy:n.referrerPolicy},Ri.set(e,a)),HA(s,e,a,r.state))),t&&i===null)throw Error(tt(528,""));return r}if(t&&i!==null)throw Error(tt(529,""));return null;case"script":return t=n.async,n=n.src,typeof n=="string"&&t&&typeof t!="function"&&typeof t!="symbol"?(n=Oo(n),t=so(s).hoistableScripts,i=t.get(n),i||(i={type:"script",instance:null,count:0,state:null},t.set(n,i)),i):{type:"void",instance:null,count:0,state:null};default:throw Error(tt(444,e))}}function Eo(e){return'href="'+Ti(e)+'"'}function mc(e){return'link[rel="stylesheet"]['+e+"]"}function GS(e){return Ae({},e,{"data-precedence":e.precedence,precedence:null})}function HA(e,t,n,i){if(t=e.querySelector('link[rel="preload"][as="style"]['+t+"]")){if(t[th]!==!0){i.loading=1;return}}else t=e.createElement("link"),t[th]=!0,t.onload=t.onerror=my.bind(null,t),xn(t,"link",n),ln(t),e.head.appendChild(t);i.preload=t,t.addEventListener("load",function(){return i.loading|=1}),t.addEventListener("error",function(){return i.loading|=2})}function Oo(e){return'[src="'+Ti(e)+'"]'}function gc(e){return"script[async]"+e}function Gx(e,t,n){if(t.count++,t.instance===null)switch(t.type){case"style":var i=e.querySelector('style[data-href~="'+Ti(n.href)+'"]');if(i)return t.instance=i,ln(i),i;var s=Ae({},n,{"data-href":n.href,"data-precedence":n.precedence,href:null,precedence:null});return i=(e.ownerDocument||e).createElement("style"),ln(i),xn(i,"style",s),Wu(i,n.precedence,e),t.instance=i;case"stylesheet":s=Eo(n.href);var a=e.querySelector(mc(s));if(a)return t.state.loading|=4,t.instance=a,ln(a),a;i=GS(n),(s=Ri.get(s))&&zg(i,s),a=(e.ownerDocument||e).createElement("link"),ln(a);var r=a;return r._p=new Promise(function(o,l){r.onload=o,r.onerror=l}),xn(a,"link",i),t.state.loading|=4,Wu(a,n.precedence,e),t.instance=a;case"script":return a=Oo(n.src),(s=e.querySelector(gc(a)))?(t.instance=s,ln(s),s):(i=n,(s=Ri.get(a))&&(i=Ae({},n),Hg(i,s)),e=e.ownerDocument||e,s=e.createElement("script"),ln(s),xn(s,"link",i),e.head.appendChild(s),t.instance=s);case"void":return null;default:throw Error(tt(443,t.type))}else t.type==="stylesheet"&&(t.state.loading&4)===0&&(i=t.instance,t.state.loading|=4,Wu(i,n.precedence,e));return t.instance}function Wu(e,t,n){for(var i=n.querySelectorAll('link[rel="stylesheet"][data-precedence],style[data-precedence]'),s=i.length?i[i.length-1]:null,a=s,r=0;r<i.length;r++){var o=i[r];if(o.dataset.precedence===t)a=o;else if(a!==s)break}a?a.parentNode.insertBefore(e,a.nextSibling):(t=n.nodeType===9?n.head:n,t.insertBefore(e,t.firstChild))}function zg(e,t){e.crossOrigin==null&&(e.crossOrigin=t.crossOrigin),e.referrerPolicy==null&&(e.referrerPolicy=t.referrerPolicy),e.title==null&&(e.title=t.title)}function Hg(e,t){e.crossOrigin==null&&(e.crossOrigin=t.crossOrigin),e.referrerPolicy==null&&(e.referrerPolicy=t.referrerPolicy),e.integrity==null&&(e.integrity=t.integrity)}var qu=null;function Vx(e,t,n){if(qu===null){var i=new Map,s=qu=new Map;s.set(n,i)}else s=qu,i=s.get(n),i||(i=new Map,s.set(n,i));if(i.has(e))return i;for(i.set(e,null),n=n.getElementsByTagName(e),s=0;s<n.length;s++){var a=n[s];if(!(a[cc]||a[mn]||e==="link"&&a.getAttribute("rel")==="stylesheet")&&a.namespaceURI!=="http://www.w3.org/2000/svg"){var r=a.getAttribute(t)||"";r=e+r;var o=i.get(r);o?o.push(a):i.set(r,[a])}}return i}function Vm(e,t,n){e=e.ownerDocument||e,e.head.insertBefore(n,t==="title"?e.querySelector("head > title"):null)}function GA(e,t,n){if(n===1||t.itemProp!=null)return!1;switch(e){case"meta":case"title":return!0;case"style":if(typeof t.precedence!="string"||typeof t.href!="string"||t.href==="")break;return!0;case"link":if(typeof t.rel!="string"||typeof t.href!="string"||t.href===""||t.onLoad||t.onError)break;return t.rel==="stylesheet"?(e=t.disabled,typeof t.precedence=="string"&&e==null):!0;case"script":if(t.async&&typeof t.async!="function"&&typeof t.async!="symbol"&&!t.onLoad&&!t.onError&&t.src&&typeof t.src=="string")return!0}return!1}function kx(e,t){return e==="img"&&t.src!=null&&t.src!==""&&t.onLoad==null&&t.loading!=="lazy"}function VS(e){return!(e.type==="stylesheet"&&(e.state.loading&3)===0)}function kS(e){return(e.width||100)*(e.height||100)*(typeof devicePixelRatio=="number"?devicePixelRatio:1)*.25}function Xx(e,t){typeof t.decode=="function"&&(e.imgCount++,t.complete||(e.imgBytes+=kS(t),e.suspenseyImages.push(t)),e=XA.bind(e),t.decode().then(e,e))}function VA(e,t,n,i){if(n.type==="stylesheet"&&(typeof i.media!="string"||matchMedia(i.media).matches!==!1)&&(n.state.loading&4)===0){if(n.instance===null){var s=Eo(i.href),a=t.querySelector(mc(s));if(a){t=a._p,t!==null&&typeof t=="object"&&typeof t.then=="function"&&(e.count++,e=nc.bind(e),t.then(e,e)),n.state.loading|=4,n.instance=a,ln(a);return}a=t.ownerDocument||t,i=GS(i),(s=Ri.get(s))&&zg(i,s),a=a.createElement("link"),ln(a);var r=a;r._p=new Promise(function(o,l){r.onload=o,r.onerror=l}),xn(a,"link",i),n.instance=a}e.stylesheets===null&&(e.stylesheets=new Map),e.stylesheets.set(n,t),(t=n.state.preload)&&(n.state.loading&3)===0&&(e.count++,n=nc.bind(e),t.addEventListener("load",n),t.addEventListener("error",n))}}var Yu=0;function kA(e,t){return e.stylesheets&&e.count===0&&Zu(e,e.stylesheets),0<e.count||0<e.imgCount?function(n){var i=setTimeout(function(){if(e.stylesheets&&Zu(e,e.stylesheets),e.unsuspend){var a=e.unsuspend;e.unsuspend=null,a()}},6e4+t);0<e.imgBytes&&Yu===0&&(Yu=62500*oA());var s=setTimeout(function(){if(e.waitingForImages=!1,e.count===0&&(e.stylesheets&&Zu(e,e.stylesheets),e.unsuspend)){var a=e.unsuspend;e.unsuspend=null,a()}},(e.imgBytes>Yu?50:800)+t);return e.unsuspend=n,function(){e.unsuspend=null,clearTimeout(i),clearTimeout(s)}}:null}function XS(e){if(e.count===0&&(e.imgCount===0||!e.waitingForImages)){if(e.stylesheets)Zu(e,e.stylesheets);else if(e.unsuspend){var t=e.unsuspend;e.unsuspend=null,t()}}}function nc(){this.count--,XS(this)}function XA(){this.imgCount--,XS(this)}var Mh=null;function Zu(e,t){e.stylesheets=null,e.unsuspend!==null&&(e.count++,Mh=new Map,t.forEach(WA,e),Mh=null,nc.call(e))}function WA(e,t){if(!(t.state.loading&4)){var n=Mh.get(e);if(n)var i=n.get(null);else{n=new Map,Mh.set(e,n);for(var s=e.querySelectorAll("link[data-precedence],style[data-precedence]"),a=0;a<s.length;a++){var r=s[a];(r.nodeName==="LINK"||r.getAttribute("media")!=="not all")&&(n.set(r.dataset.precedence,r),i=r)}i&&n.set(null,i)}s=t.instance,r=s.getAttribute("data-precedence"),a=n.get(r)||i,a===i&&n.set(null,s),n.set(r,s),this.count++,i=nc.bind(this),s.addEventListener("load",i),s.addEventListener("error",i),a?a.parentNode.insertBefore(s,a.nextSibling):(e=e.nodeType===9?e.head:e,e.insertBefore(s,e.firstChild)),t.state.loading|=4}}var To={$$typeof:es,Provider:null,Consumer:null,_currentValue:ar,_currentValue2:ar,_threadCount:0};function qA(e,t,n,i,s,a,r,o,l){this.tag=1,this.containerInfo=e,this.pingCache=this.current=this.pendingChildren=null,this.timeoutHandle=-1,this.callbackNode=this.next=this.pendingContext=this.context=this.cancelPendingCommit=null,this.callbackPriority=0,this.expirationTimes=op(-1),this.entangledLanes=this.shellSuspendCounter=this.errorRecoveryDisabledLanes=this.expiredLanes=this.warmLanes=this.pingedLanes=this.suspendedLanes=this.pendingLanes=0,this.entanglements=op(0),this.hiddenUpdates=op(null),this.identifierPrefix=i,this.onUncaughtError=s,this.onCaughtError=a,this.onRecoverableError=r,this.pooledCache=null,this.pooledCacheLanes=0,this.formState=l,this.transitionTypes=null,this.incompleteTransitions=new Map}function WS(e,t,n,i,s,a,r,o,l,c,f,p){return e=new qA(e,t,n,r,l,c,f,p,o),t=1,a===!0&&(t|=24),a=Jn(3,null,null,t),e.current=a,a.stateNode=e,t=rg(),t.refCount++,e.pooledCache=t,t.refCount++,a.memoizedState={element:i,isDehydrated:n,cache:t},cg(a),e}function qS(e){return e?(e=to,e):to}function YS(e,t,n,i,s,a){s=qS(s),i.context===null?i.context=s:i.pendingContext=s,i=ya(t),i.payload={element:n},a=a===void 0?null:a,a!==null&&(i.callback=a),n=ba(e,i,t),n!==null&&(Qn(n,e,t),Ol(n,e,t))}function Wx(e,t){if(e=e.memoizedState,e!==null&&e.dehydrated!==null){var n=e.retryLane;e.retryLane=n!==0&&n<t?n:t}}function Gg(e,t){Wx(e,t),(e=e.alternate)&&Wx(e,t)}function ZS(e){if(e.tag===13||e.tag===31){var t=br(e,67108864);t!==null&&Qn(t,e,67108864),Gg(e,67108864)}}function qx(e){if(e.tag===13||e.tag===31){var t=ui();t=Zm(t);var n=br(e,t);n!==null&&Qn(n,e,t),Gg(e,t)}}var wo=!0;function YA(e,t,n,i){var s=Ht.T;Ht.T=null;var a=de.p;try{de.p=2,Vg(e,t,n,i)}finally{de.p=a,Ht.T=s}}function ZA(e,t,n,i){var s=Ht.T;Ht.T=null;var a=de.p;try{de.p=8,Vg(e,t,n,i)}finally{de.p=a,Ht.T=s}}function Vg(e,t,n,i){if(wo){var s=km(i);if(s===null)Np(e,t,i,Eh,n),Yx(e,i);else if(JA(s,e,t,n,i))i.stopPropagation();else if(Yx(e,i),t&4&&-1<KA.indexOf(e)){for(;s!==null;){var a=Ro(s);if(a!==null)switch(a.tag){case 3:if(a=a.stateNode,a.current.memoizedState.isDehydrated){var r=tr(a.pendingLanes);if(r!==0){var o=a;for(o.pendingLanes|=2,o.entangledLanes|=2;r;){var l=1<<31-ci(r);o.entanglements[1]|=l,r&=~l}cs(a),(fe&6)===0&&(_h=oi()+500,pc(0,!1))}}break;case 31:case 13:o=br(a,2),o!==null&&Qn(o,a,2),Hh(),Gg(a,2)}if(a=km(i),a===null&&Np(e,t,i,Eh,n),a===s)break;s=a}s!==null&&i.stopPropagation()}else Np(e,t,i,null,n)}}function km(e){return e=Qm(e),kg(e)}var Eh=null;function kg(e){if(Eh=null,e=ir(e),e!==null){var t=ac(e);if(t===null)e=null;else{var n=t.tag;if(n===13){if(e=$x(t),e!==null)return e;e=null}else if(n===31){if(e=ty(t),e!==null)return e;e=null}else if(n===3){if(t.stateNode.current.memoizedState.isDehydrated)return t.tag===3?t.stateNode.containerInfo:null;e=null}else t!==e&&(e=null)}}return Eh=e,null}function KS(e){switch(e){case"beforetoggle":case"cancel":case"click":case"close":case"contextmenu":case"copy":case"cut":case"auxclick":case"dblclick":case"dragend":case"dragstart":case"drop":case"focusin":case"focusout":case"input":case"invalid":case"keydown":case"keypress":case"keyup":case"mousedown":case"mouseup":case"paste":case"pause":case"play":case"pointercancel":case"pointerdown":case"pointerup":case"ratechange":case"reset":case"seeked":case"submit":case"toggle":case"touchcancel":case"touchend":case"touchstart":case"volumechange":case"change":case"selectionchange":case"textInput":case"compositionstart":case"compositionend":case"compositionupdate":case"beforeblur":case"afterblur":case"beforeinput":case"blur":case"fullscreenchange":case"fullscreenerror":case"focus":case"hashchange":case"popstate":case"select":case"selectstart":return 2;case"drag":case"dragenter":case"dragexit":case"dragleave":case"dragover":case"mousemove":case"mouseout":case"mouseover":case"pointermove":case"pointerout":case"pointerover":case"resize":case"scroll":case"touchmove":case"wheel":case"mouseenter":case"mouseleave":case"pointerenter":case"pointerleave":return 8;case"message":switch(cT()){case ry:return 2;case oy:return 8;case $u:case uT:return 32;case ly:return 268435456;default:return 32}default:return 32}}var Xm=!1,Ta=null,wa=null,Aa=null,ic=new Map,sc=new Map,ha=[],KA="mousedown mouseup touchcancel touchend touchstart auxclick dblclick pointercancel pointerdown pointerup dragend dragstart drop compositionend compositionstart keydown keypress keyup input textInput copy cut paste click change contextmenu reset".split(" ");function Yx(e,t){switch(e){case"focusin":case"focusout":Ta=null;break;case"dragenter":case"dragleave":wa=null;break;case"mouseover":case"mouseout":Aa=null;break;case"pointerover":case"pointerout":ic.delete(t.pointerId);break;case"gotpointercapture":case"lostpointercapture":sc.delete(t.pointerId)}}function Ml(e,t,n,i,s,a){return e===null||e.nativeEvent!==a?(e={blockedOn:t,domEventName:n,eventSystemFlags:i,nativeEvent:a,targetContainers:[s]},t!==null&&(t=Ro(t),t!==null&&ZS(t)),e):(e.eventSystemFlags|=i,t=e.targetContainers,s!==null&&t.indexOf(s)===-1&&t.push(s),e)}function JA(e,t,n,i,s){switch(t){case"focusin":return Ta=Ml(Ta,e,t,n,i,s),!0;case"dragenter":return wa=Ml(wa,e,t,n,i,s),!0;case"mouseover":return Aa=Ml(Aa,e,t,n,i,s),!0;case"pointerover":var a=s.pointerId;return ic.set(a,Ml(ic.get(a)||null,e,t,n,i,s)),!0;case"gotpointercapture":return a=s.pointerId,sc.set(a,Ml(sc.get(a)||null,e,t,n,i,s)),!0}return!1}function JS(e){var t=ir(e.target);if(t!==null){var n=ac(t);if(n!==null){if(t=n.tag,t===13){if(t=$x(n),t!==null){e.blockedOn=t,x_(e.priority,function(){qx(n)});return}}else if(t===31){if(t=ty(n),t!==null){e.blockedOn=t,x_(e.priority,function(){qx(n)});return}}else if(t===3&&n.stateNode.current.memoizedState.isDehydrated){e.blockedOn=n.tag===3?n.stateNode.containerInfo:null;return}}}e.blockedOn=null}function Ku(e){if(e.blockedOn!==null)return!1;for(var t=e.targetContainers;0<t.length;){var n=km(e.nativeEvent);if(n===null){n=e.nativeEvent;var i=new n.constructor(n.type,n);Yp=i,n.target.dispatchEvent(i),Yp=null}else return t=Ro(n),t!==null&&ZS(t),e.blockedOn=n,!1;t.shift()}return!0}function Zx(e,t,n){Ku(e)&&n.delete(t)}function QA(){Xm=!1,Ta!==null&&Ku(Ta)&&(Ta=null),wa!==null&&Ku(wa)&&(wa=null),Aa!==null&&Ku(Aa)&&(Aa=null),ic.forEach(Zx),sc.forEach(Zx)}function Ru(e,t){e.blockedOn===t&&(e.blockedOn=null,Xm||(Xm=!0,tn.unstable_scheduleCallback(tn.unstable_NormalPriority,QA)))}var Nu=null;function Kx(e){Nu!==e&&(Nu=e,tn.unstable_scheduleCallback(tn.unstable_NormalPriority,function(){Nu===e&&(Nu=null);for(var t=0;t<e.length;t+=3){var n=e[t],i=e[t+1],s=e[t+2];if(typeof i!="function"){if(kg(i||n)===null)continue;break}var a=Ro(n);a!==null&&(e.splice(t,3),t-=3,cm(a,{pending:!0,data:s,method:n.method,action:i},i,s))}}))}function Ao(e){function t(l){return Ru(l,e)}Ta!==null&&Ru(Ta,e),wa!==null&&Ru(wa,e),Aa!==null&&Ru(Aa,e),ic.forEach(t),sc.forEach(t);for(var n=0;n<ha.length;n++){var i=ha[n];i.blockedOn===e&&(i.blockedOn=null)}for(;0<ha.length&&(n=ha[0],n.blockedOn===null);)JS(n),n.blockedOn===null&&ha.shift();if(n=(e.ownerDocument||e).$$reactFormReplay,n!=null)for(i=0;i<n.length;i+=3){var s=n[i],a=n[i+1],r=s[$n]||null;if(typeof a=="function")r||Kx(n);else if(r){var o=null;if(a&&a.hasAttribute("formAction")){if(s=a,r=a[$n]||null)o=r.formAction;else if(kg(s)!==null)continue}else o=r.action;typeof o=="function"?n[i+1]=o:(n.splice(i,3),i-=3),Kx(n)}}}function QS(){function e(a){a.canIntercept&&a.info==="react-transition"&&a.intercept({handler:function(){return new Promise(function(r){return s=r})},focusReset:"manual",scroll:"manual"})}function t(){s!==null&&(s(),s=null),i||setTimeout(n,20)}function n(){if(!i&&!navigation.transition){var a=navigation.currentEntry;a&&a.url!=null&&navigation.navigate(a.url,{state:a.getState(),info:"react-transition",history:"replace"})}}if(typeof navigation=="object"){var i=!1,s=null;return navigation.addEventListener("navigate",e),navigation.addEventListener("navigatesuccess",t),navigation.addEventListener("navigateerror",t),setTimeout(n,100),function(){i=!0,navigation.removeEventListener("navigate",e),navigation.removeEventListener("navigatesuccess",t),navigation.removeEventListener("navigateerror",t),s!==null&&(s(),s=null)}}}function Xg(e){this._internalRoot=e}kh.prototype.render=Xg.prototype.render=function(e){var t=this._internalRoot;if(t===null)throw Error(tt(409));var n=t.current,i=ui();YS(n,i,e,t,null,null)};kh.prototype.unmount=Xg.prototype.unmount=function(){var e=this._internalRoot;if(e!==null){this._internalRoot=null;var t=e.containerInfo;YS(e.current,2,null,e,null,null),Hh(),t[Co]=null}};function kh(e){this._internalRoot=e}kh.prototype.unstable_scheduleHydration=function(e){if(e){var t=py();e={blockedOn:null,target:e,priority:t};for(var n=0;n<ha.length&&t!==0&&t<ha[n].priority;n++);ha.splice(n,0,e),n===0&&JS(e)}};var Jx=Qx.version;if(Jx!=="19.3.1")throw Error(tt(527,Jx,"19.3.1"));de.findDOMNode=function(e){var t=e._reactInternals;if(t===void 0)throw typeof e.render=="function"?Error(tt(188)):(e=Object.keys(e).join(","),Error(tt(268,e)));return e=jE(t),e=e!==null?ey(e):null,e=e===null?null:e.stateNode,e};var jA={bundleType:0,version:"19.3.1",rendererPackageName:"react-dom",currentDispatcherRef:Ht,reconcilerVersion:"19.3.1"};if(typeof __REACT_DEVTOOLS_GLOBAL_HOOK__!="undefined"&&(El=__REACT_DEVTOOLS_GLOBAL_HOOK__,!El.isDisabled&&El.supportsFiber))try{rc=El.inject(jA),li=El}catch{}var El;Xh.createRoot=function(e,t){if(!jx(e))throw Error(tt(299));var n=!1,i="",s=Db,a=Lb,r=Ub;return t!=null&&(t.unstable_strictMode===!0&&(n=!0),t.identifierPrefix!==void 0&&(i=t.identifierPrefix),t.onUncaughtError!==void 0&&(s=t.onUncaughtError),t.onCaughtError!==void 0&&(a=t.onCaughtError),t.onRecoverableError!==void 0&&(r=t.onRecoverableError)),t=WS(e,1,!1,null,null,n,i,null,s,a,r,QS),e[Co]=t.current,Ig(e),new Xg(t)};Xh.hydrateRoot=function(e,t,n){if(!jx(e))throw Error(tt(299));var i=!1,s="",a=Db,r=Lb,o=Ub,l=null;return n!=null&&(n.unstable_strictMode===!0&&(i=!0),n.identifierPrefix!==void 0&&(s=n.identifierPrefix),n.onUncaughtError!==void 0&&(a=n.onUncaughtError),n.onCaughtError!==void 0&&(r=n.onCaughtError),n.onRecoverableError!==void 0&&(o=n.onRecoverableError),n.formState!==void 0&&(l=n.formState)),t=WS(e,1,!0,t,n!=null?n:null,i,s,l,a,r,o,QS),t.context=qS(null),n=t.current,i=ui(),i=Zm(i),s=ya(i),s.callback=null,ba(n,s,i),n=i,t.current.lanes=n,lc(t,n),cs(t),e[Co]=t.current,Ig(e),new kh(t)};Xh.version="19.3.1"});var eM=Ss((qD,tM)=>{"use strict";function $S(){if(!(typeof __REACT_DEVTOOLS_GLOBAL_HOOK__=="undefined"||typeof __REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE!="function"))try{__REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE($S)}catch(e){console.error(e)}}$S(),tM.exports=jS()});function iM(){try{let e=window.localStorage.getItem(nM);if(!e)return{};let t=JSON.parse(e);return t&&typeof t=="object"?t:{}}catch{return{}}}function $A(e){if(!e)return;let t=Wg.get(e);if(t)return t;let n=iM()[e];if(typeof n=="string"&&n)return Wg.set(e,n),n}function zs(e){if(!(!(e!=null&&e.id)||!e.state_token)){Wg.set(e.id,e.state_token);try{let t=iM();delete t[e.id],t[e.id]=e.state_token;let n=Object.keys(t);if(n.length>20)for(let i of n.slice(0,n.length-20))delete t[i];window.localStorage.setItem(nM,JSON.stringify(t))}catch{}}}function sM(e,t=!1){let n={};t&&(n["Content-Type"]="application/json");let i=$A(e);return i&&i.length<=28e3&&(n["X-WorkPilot-State"]=i),n}async function ti(e,t,n="POST",i){let s=t!==void 0,a=sM(i,s),r=await fetch(e,{method:n,...Object.keys(a).length?{headers:a}:{},...s?{body:JSON.stringify(t)}:{}});if(!r.ok){let o=`Request failed (${r.status})`;try{o=(await r.json()).detail||o}catch{}throw new Error(o)}return r.json()}var nM,Wg,Hn,qg=bs(()=>{"use strict";nM="workpilot_session_tokens_v1",Wg=new Map;Hn={start:async e=>{let t=await ti("/api/sessions",e);return zs(t),t},get:async e=>{let t=await ti(`/api/sessions/${e}`,void 0,"GET",e);return zs(t),t},respond:async(e,t,n)=>{let i=await ti(`/api/sessions/${e}/respond`,{event_id:t,text:n},"POST",e);return zs(i.session),i},respondStream:async(e,t,n,i)=>{var c,f,p;let s=await fetch(`/api/sessions/${e}/respond/stream`,{method:"POST",headers:sM(e,!0),body:JSON.stringify({event_id:t,text:n})});if(!s.ok){let h=`Request failed (${s.status})`;try{h=(await s.json()).detail||h}catch{}i.onError(h);return}if(!s.body){let h=await ti(`/api/sessions/${e}/respond`,{event_id:t,text:n},"POST",e);zs(h.session),i.onDone(h);return}let a=s.body.getReader(),r=new TextDecoder,o="",l=!1;for(;;){let{value:h,done:d}=await a.read();h&&(o+=r.decode(h,{stream:!d}));let _=o.indexOf(`

`);for(;_!==-1;){let b=o.slice(0,_);o=o.slice(_+2);let g="message",u="";for(let m of b.split(/\r?\n/))m.startsWith("event:")?g=m.slice(6).trim():m.startsWith("data:")&&(u+=m.slice(5).trim());if(u){let m=JSON.parse(u);if(g==="start")(c=i.onStart)==null||c.call(i,m);else if(g==="delta")(f=i.onDelta)==null||f.call(i,String(m.text||""));else if(g==="reset")(p=i.onReset)==null||p.call(i);else if(g==="done"){l=!0;let y=m;zs(y.session),i.onDone(y)}else g==="error"&&(l=!0,zs(m.session),i.onError(String(m.detail||"Generation failed"),m.session))}_=o.indexOf(`

`)}if(d)break}l||i.onError("Stream ended unexpectedly before completion.")},submitPlan:async(e,t)=>{let n=await ti(`/api/sessions/${e}/plan`,t,"POST",e);return zs(n.session),n},evaluate:async e=>{let t=await ti(`/api/sessions/${e}/evaluate`,void 0,"POST",e);return zs(t.session),t},llmStatus:()=>ti("/api/llm-status",void 0,"GET"),agentsStatus:()=>ti("/api/agents/status",void 0,"GET"),agentTraces:e=>ti(`/api/sessions/${e}/agent-traces`,void 0,"GET",e),smokeTest:()=>ti("/api/agents/smoke-test",void 0,"POST"),history:()=>ti("/api/history",void 0,"GET"),sessionsList:()=>ti("/api/sessions",void 0,"GET"),sessionAgentsStatus:e=>ti(`/api/sessions/${e}/agents-status`,void 0,"GET",e),retry:async e=>{let t=await ti(`/api/sessions/${e}/retry`,void 0,"POST",e);return zs(t.session),t}}});var Io,Yg,Zg,Kg,Jg,aM=bs(()=>{"use strict";Io=e=>"generated_by"in e,Yg=["Operations Associate","Project Coordinator","Customer Success Associate","Product Operations Associate","Business Analyst"],Zg=["Software/SaaS","Retail","Healthcare administration","Logistics","Finance operations","E-commerce"],Kg=["beginner","intermediate","high pressure"],Jg=["customer escalation","missed deadline","budget reduction","team conflict","unexpected technical blocker","vendor failure","scope change","operational incident"]});function rM({onStart:e,loading:t,error:n,onHistory:i}){let[s,a]=(0,A.useState)(null),[r,o]=(0,A.useState)("fast"),[l,c]=(0,A.useState)(Yg[0]),[f,p]=(0,A.useState)(Zg[0]),[h,d]=(0,A.useState)(Kg[1]),[_,b]=(0,A.useState)(Jg[7]),[g,u]=(0,A.useState)(null);(0,A.useEffect)(()=>{Hn.llmStatus().then(u).catch(()=>u(null))},[]);let m=g!=null&&g.models?g.models[r]:null,y={beginner:"Guided challenge with clear objectives and space to ask questions.",intermediate:"A realistic workday with competing priorities and stakeholder needs.","high pressure":"Time-sensitive decisions, ambiguity, and escalation risk."},x={"customer escalation":"Address a customer concern while aligning an internal response.","missed deadline":"Reset expectations and recover a delivery plan after a slip.","budget reduction":"Reprioritise work as available budget or capacity changes.","team conflict":"Bring different viewpoints together around a workable decision.","unexpected technical blocker":"Protect delivery when a critical technical issue emerges.","vendor failure":"Manage delivery risk when an external partner misses a commitment.","scope change":"Assess a new request against impact, time, and current commitments.","operational incident":"Coordinate a calm, structured response to a live issue."};return A.default.createElement("div",{className:"card center landing-card"},A.default.createElement("div",{className:"landing-hero"},A.default.createElement("span",{className:"eyebrow"},A.default.createElement("i",{className:"status-spark"})," AI WORKPLACE SIMULATOR \xB7 V1"),A.default.createElement("h1",{className:"logo"},"Build confidence",A.default.createElement("br",null),A.default.createElement("span",null,"before the room.")),A.default.createElement("p",{className:"tagline"},"Practice the conversations, decisions, and trade-offs that shape real work."),A.default.createElement("div",{className:"landing-proof"},A.default.createElement("span",null,"01 ",A.default.createElement("b",null,"Meet the challenge")),A.default.createElement("span",null,"02 ",A.default.createElement("b",null,"Work with stakeholders")),A.default.createElement("span",null,"03 ",A.default.createElement("b",null,"Review your performance")))),A.default.createElement("div",{className:"panel setup-panel"},A.default.createElement("div",{className:"setup-heading"},A.default.createElement("div",null,A.default.createElement("span",{className:"eyebrow"},"YOUR NEXT CHALLENGE"),A.default.createElement("h2",null,"Prepare your simulation")),A.default.createElement("span",{className:"live-tag"},"LIVE AI")),g&&A.default.createElement("p",{className:"meta"},g.connected?`LLM configured (${m?`${m.scenario} / ${m.stakeholder}`:`model: ${g.model}`}). Every scenario and stakeholder message is generated live.`:`AI mode unavailable: ${g.note}`),A.default.createElement("div",{className:"wo-speed-row",role:"group","aria-label":"Simulation speed mode"},A.default.createElement("button",{type:"button",className:"wo-speed-btn"+(r==="fast"?" active":""),onClick:()=>o("fast"),disabled:t},A.default.createElement("strong",null,A.default.createElement("span",{className:"mode-index"},"01")," Fast Mode"),A.default.createElement("span",null,"Low-latency streaming \xB7 5 concise turns \xB7 full evaluation")),A.default.createElement("button",{type:"button",className:"wo-speed-btn"+(r==="full"?" active":""),onClick:()=>o("full"),disabled:t},A.default.createElement("strong",null,A.default.createElement("span",{className:"mode-index"},"02")," Full Mode"),A.default.createElement("span",null,"Richer scenario \xB7 detailed dialogue \xB7 deeper evaluation"))),A.default.createElement("div",{className:"grid2"},A.default.createElement("div",null,A.default.createElement("label",null,"Job role"),A.default.createElement("select",{value:l,onChange:E=>c(E.target.value)},Yg.map(E=>A.default.createElement("option",{key:E},E)))),A.default.createElement("div",null,A.default.createElement("label",null,"Industry"),A.default.createElement("select",{value:f,onChange:E=>p(E.target.value)},Zg.map(E=>A.default.createElement("option",{key:E},E)))),A.default.createElement("div",null,A.default.createElement("label",null,"Difficulty"),A.default.createElement("select",{value:h,onChange:E=>d(E.target.value)},Kg.map(E=>A.default.createElement("option",{key:E},E)))),A.default.createElement("div",null,A.default.createElement("label",null,"Scenario type"),A.default.createElement("select",{value:_,onChange:E=>b(E.target.value)},Jg.map(E=>A.default.createElement("option",{key:E},E))))),A.default.createElement("div",{className:"choice-context","aria-live":"polite"},A.default.createElement("div",null,A.default.createElement("span",{className:"choice-symbol"},h==="beginner"?"01":h==="intermediate"?"02":"03"),A.default.createElement("span",null,A.default.createElement("strong",null,h.replace(/\b\w/g,E=>E.toUpperCase())," level"),A.default.createElement("small",null,y[h]))),A.default.createElement("div",null,A.default.createElement("span",{className:"choice-symbol"},"\u2197"),A.default.createElement("span",null,A.default.createElement("strong",null,_.replace(/\b\w/g,E=>E.toUpperCase())),A.default.createElement("small",null,x[_])))),A.default.createElement("div",{className:"selection-note"},r==="fast"?"Fast Mode optimizes prompts, token budgets, and streaming for immediate stakeholder replies.":"Full Mode generates extended scenarios (5\u20137 turns), richer stakeholder replies, and higher-reasoning evaluation."),A.default.createElement("button",{className:"btn primary start-button",disabled:t||(g?!g.connected:!1),onClick:()=>{a("ai"),e({mode:"ai",speed_mode:r,role:l,industry:f,difficulty:h,scenario_type:_})}},t&&s==="ai"?`Directing ${r==="fast"?"fast":"full"} scenario\u2026`:"Start AI Simulation"),g&&!g.connected&&A.default.createElement("p",{className:"note"},"Start the Demo Mode below, or configure LLM_API_KEY on the server.")),A.default.createElement("div",{className:"panel demo-panel"},A.default.createElement("div",null,A.default.createElement("strong",null,"Try the original Launch Rescue scenario"),A.default.createElement("p",{className:"meta"},"The original fixed scenario \u201CJunior Operations Associate \u2014 Launch Rescue\u201D. A guided, deterministic exercise with no AI responses.")),A.default.createElement("button",{className:"btn ghost",disabled:t,onClick:()=>{a("demo"),e({mode:"demo"})}},"Open demo")),n&&A.default.createElement("div",{className:"alert error",role:"alert"},n),A.default.createElement("button",{className:"btn ghost",onClick:i},"View simulation history"))}function oM({briefing:e,onBegin:t,mode:n,speedMode:i,context:s}){return A.default.createElement("div",{className:"card briefing-card"},A.default.createElement("span",{className:"eyebrow"},"SIMULATION BRIEFING \xB7 STEP 01"),A.default.createElement("h1",null,"Here\u2019s the situation."),A.default.createElement("p",{className:"meta"},A.default.createElement("span",{className:"badge "+(n==="ai"?"ok":"warn")},n==="ai"?"AI SIMULATION \u2014 generated live by the Scenario Director":"DEMO MODE \u2014 fixed deterministic scenario"),n==="ai"&&A.default.createElement(A.default.Fragment,null," ",A.default.createElement("span",{className:"badge"},i==="fast"?"FAST MODE":"FULL MODE"))),A.default.createElement("div",{className:"panel"},A.default.createElement("div",{className:"meta"},e.company," \xB7 ",e.product),A.default.createElement("strong",null,e.role," \u2014 ",e.scenario),A.default.createElement("pre",{className:"briefing-text"},e.text),A.default.createElement("div",{className:"meta"},"\u2014 ",e.manager)),s&&A.default.createElement(lM,{context:s}),A.default.createElement("button",{className:"btn primary",onClick:t},"Begin conversation"))}function lM({context:e}){return A.default.createElement("div",{className:"panel small scenario-context"},A.default.createElement("strong",null,"Scenario context"),A.default.createElement("p",{className:"meta"},e.company," (",e.industry,") \xB7 ",e.job_role," \xB7 difficulty: ",e.difficulty," \xB7 type: ",e.scenario_type),A.default.createElement("p",null,e.central_problem),A.default.createElement("ul",null,e.constraints.map((t,n)=>A.default.createElement("li",{key:n},t))),A.default.createElement("p",{className:"meta"},"Deadline: ",e.key_deadline),A.default.createElement("p",{className:"meta"},"Stakeholders: ",e.manager," (manager) \xB7 ",e.teammate," (teammate) \xB7 ",e.client," (client)"),A.default.createElement("p",{className:"meta"},"Final deliverable: ",e.final_deliverable))}function tC({status:e,compact:t}){var i,s;if(!e)return A.default.createElement("div",{className:"panel small"},A.default.createElement("p",{className:"meta"},"Agent status unavailable."));let n=a=>a==="HEALTHY"?"ok":a==="FAILED"?"error":a==="CONFIGURED"?"warn":"";return A.default.createElement("div",{className:"panel small agent-activity","aria-live":"polite"},A.default.createElement("strong",null,"Agent activity"),A.default.createElement("p",{className:"meta"},"Model: ",(i=e.model)!=null?i:"none configured"," \xB7 evaluator: ",(s=e.evaluator_model)!=null?s:"\u2014"," \xB7 LLM ",e.llm_configured?"configured":"NOT CONFIGURED"),!t&&A.default.createElement("p",{className:"meta"},"Status legend: HEALTHY (last call ok) \xB7 CONFIGURED (no successful call yet) \xB7 FAILED \xB7 NOT CONFIGURED"),A.default.createElement("ul",{className:"agent-list"},Object.entries(e.agents).map(([a,r])=>A.default.createElement("li",{key:a},A.default.createElement("span",{className:"badge "+n(r.status)},r.status)," ",a,r.last_latency_ms!=null&&A.default.createElement("span",{className:"meta"}," \xB7 ",r.last_latency_ms," ms \xB7 retries ",r.last_retries),r.last_error&&A.default.createElement("div",{className:"meta bad-text"},r.last_error)))))}function cM({session:e,currentEvent:t,onReplied:n,onFinish:i,agents:s,onRetry:a,onBusy:r,onStreamingAgent:o,onSessionPatch:l}){var N,R;let c=(N=e.total)!=null?N:e.events.length,[f,p]=(0,A.useState)(""),[h,d]=(0,A.useState)(!1),[_,b]=(0,A.useState)(null),[g,u]=(0,A.useState)(null),[m,y]=(0,A.useState)(null),[x,E]=(0,A.useState)("");if(!t)return A.default.createElement("div",{className:"card center"},A.default.createElement("h2",null,"Conversations complete"),A.default.createElement("p",null,"You answered all ",c," messages. Next: your recovery plan."),A.default.createElement("button",{className:"btn primary",onClick:i},"Continue to recovery plan"));let w=async()=>{let D=f.trim();if(!D){b("Write a reply before sending.");return}d(!0),b(null),u(D),y(null),E(""),r==null||r(!0);try{await Hn.respondStream(e.id,t.id,D,{onStart:O=>{y(O),o==null||o(O.agent)},onDelta:O=>{E(H=>H+O)},onReset:()=>{E("")},onDone:O=>{p(""),u(null),y(null),E(""),o==null||o(null),n(O.session,O.next_event)},onError:(O,H)=>{u(null),y(null),E(""),o==null||o(null),H&&(l==null||l(H)),b(O)}})}catch(O){u(null),y(null),E(""),o==null||o(null),b(O.message)}finally{d(!1),r==null||r(!1)}},v=!!(e.blueprint||e.mode==="ai"),M={};for(let D of(R=e.responses)!=null?R:[])M[D.event_id]=D.text;return A.default.createElement("div",{className:v?"chat-layout":"chat-layout single"},A.default.createElement("div",{className:"card chat-main"},A.default.createElement("div",{className:"progress",role:"progressbar"},"Message ",e.answered+1," of ",c,e.mode==="ai"&&A.default.createElement("span",{className:"meta"}," \xB7 ",e.speed_mode==="fast"?"Fast Mode":"Full Mode"),A.default.createElement("span",{className:"meter"},A.default.createElement("span",{style:{width:`${e.answered/Math.max(c,1)*100}%`}}))),e.events.slice(0,e.answered).map(D=>A.default.createElement(A.default.Fragment,{key:D.id},A.default.createElement("div",{className:"message other"},A.default.createElement("div",{className:"who"},D.speaker," ",A.default.createElement("span",{className:"meta"},"\xB7 ",D.channel)),A.default.createElement("p",null,D.text)),M[D.id]&&A.default.createElement("div",{className:"message self"},A.default.createElement("div",{className:"who"},"You ",A.default.createElement("span",{className:"meta"},"\xB7 reply")),A.default.createElement("p",null,M[D.id])))),A.default.createElement("div",{className:"message other"+(h?"":" active-msg")},A.default.createElement("div",{className:"who"},t.speaker," ",A.default.createElement("span",{className:"meta"},"\xB7 ",t.channel)),A.default.createElement("p",null,t.text)),g&&A.default.createElement("div",{className:"message self"},A.default.createElement("div",{className:"who"},"You ",A.default.createElement("span",{className:"meta"},"\xB7 reply")),A.default.createElement("p",null,g)),h&&A.default.createElement("div",{className:"message other streaming active-msg","aria-live":"polite"},A.default.createElement("div",{className:"who"},m?m.speaker:e.mode==="ai"?"Next stakeholder":t.speaker,A.default.createElement("span",{className:"meta"}," \xB7 typing"),A.default.createElement("span",{className:"wo-typing-dots","aria-hidden":"true"},A.default.createElement("span",null),A.default.createElement("span",null),A.default.createElement("span",null))),x?A.default.createElement("p",{className:"wo-stream-text"},x,A.default.createElement("span",{className:"wo-stream-cursor","aria-hidden":"true"})):A.default.createElement("p",{className:"meta"},e.mode==="ai"?"Preparing response\u2026":"\u2026")),_&&A.default.createElement("div",{className:"alert error",role:"alert"},_),_&&e.mode==="ai"&&a&&A.default.createElement("button",{className:"btn",onClick:a,disabled:h},"Retry agent generation (your answer is kept)"),A.default.createElement("div",{className:"wo-composer"},A.default.createElement("div",{className:"wo-composer-head"},A.default.createElement("span",{className:"wo-mention-pill"},"@",t.speaker.split(" (")[0]),A.default.createElement("label",{className:"prompt",htmlFor:"reply"},t.prompt)),A.default.createElement("textarea",{id:"reply",value:f,onChange:D=>p(D.target.value),rows:3,placeholder:`Reply to ${t.speaker.split(" (")[0]}\u2026`,disabled:h}),A.default.createElement("div",{className:"wo-composer-foot"},A.default.createElement("span",{className:"meta"},"Be concrete about owners, timelines, and trade-offs."),A.default.createElement("button",{className:"btn primary",onClick:w,disabled:h},h?e.mode==="ai"?"Stakeholder responding\u2026":"Sending\u2026":"Send reply")))),v&&A.default.createElement("aside",{className:"chat-side"},e.blueprint&&A.default.createElement(lM,{context:e.blueprint}),e.mode==="ai"&&A.default.createElement(tC,{status:s,compact:!0})))}function uM({session:e,onSubmitted:t,onEvaluate:n,report:i}){var _;let[s,a]=(0,A.useState)((_=e.plan)!=null?_:sC(e)),[r,o]=(0,A.useState)(null),[l,c]=(0,A.useState)(null),f=e.luxor_result,p=(b,g)=>{var x;let u=(x=s.tasks[b])==null?void 0:x.title,m=g.title,y=s.tasks.map((E,w)=>w===b?{...E,...g}:m!==void 0&&u&&m!==u&&E.depends_on.includes(u)?{...E,depends_on:E.depends_on.map(v=>v===u?m:v)}:E);a({...s,tasks:y})},h=async()=>{o("submit"),c(null);try{let b=await Hn.submitPlan(e.id,s);t(b.session,b.luxor_result)}catch(b){c(b.message)}finally{o(null)}},d=async()=>{o("eval"),c(null);try{await n()}catch(b){c(b.message)}finally{o(null)}};return A.default.createElement("div",{className:"card"},A.default.createElement("h2",null,e.mode==="ai"?"Action & Recovery Plan":"Launch Recovery Plan"),A.default.createElement("p",{className:"meta"},e.mode==="ai"&&e.blueprint?`Deliverable: ${e.blueprint.final_deliverable} \u2014 validated in the sandbox.`:"Structured plan \u2014 the sandbox will check owners, deadlines, priorities, dependencies and schedule consistency."),A.default.createElement("label",null,e.mode==="ai"?"Target completion / launch date":"Launch date"),A.default.createElement("input",{type:"date",value:s.launch_date,onChange:b=>a({...s,launch_date:b.target.value})}),s.tasks.map((b,g)=>A.default.createElement("fieldset",{className:"task",key:g},A.default.createElement("legend",null,"Task ",g+1),A.default.createElement("label",null,"What needs doing?"),A.default.createElement("input",{value:b.title,onChange:u=>p(g,{title:u.target.value}),placeholder:"e.g. Fix migration script (blocker)"}),A.default.createElement("div",{className:"grid2"},A.default.createElement("div",null,A.default.createElement("label",null,"Owner"),A.default.createElement("input",{value:b.owner,onChange:u=>p(g,{owner:u.target.value}),placeholder:"Who owns it?"})),A.default.createElement("div",null,A.default.createElement("label",null,"Deadline"),A.default.createElement("input",{type:"date",value:b.deadline,onChange:u=>p(g,{deadline:u.target.value})}))),A.default.createElement("label",null,"Priority"),A.default.createElement("select",{value:b.priority,onChange:u=>p(g,{priority:u.target.value})},A.default.createElement("option",{value:"high"},"high"),A.default.createElement("option",{value:"medium"},"medium"),A.default.createElement("option",{value:"low"},"low")),A.default.createElement("label",null,"Depends on (must finish before this task)"),s.tasks.filter(u=>u.title!==b.title).length===0&&A.default.createElement("p",{className:"meta"},"No other tasks to depend on yet."),s.tasks.map((u,m)=>{if(!u.title||m===g)return null;let y=b.depends_on.includes(u.title),x=!y&&aC(s.tasks,g,u.title),E=y&&u.deadline&&b.deadline&&u.deadline>=b.deadline;return A.default.createElement("label",{className:"check",key:m},A.default.createElement("input",{type:"checkbox",checked:y,disabled:x,onChange:w=>{let v=w.target.checked?[...b.depends_on,u.title]:b.depends_on.filter(M=>M!==u.title);p(g,{depends_on:v})}})," ",u.title,x&&A.default.createElement("span",{className:"meta"}," (blocked: circular dependency)"),E&&A.default.createElement("span",{className:"bad-text"}," (due ",u.deadline," \u2014 must be before ",b.deadline,")"))}))),A.default.createElement("button",{className:"btn ghost",onClick:()=>a({...s,tasks:[...s.tasks,eC()]})},"+ Add task"),s.tasks.length>1&&A.default.createElement("button",{className:"btn ghost",onClick:()=>a({...s,tasks:s.tasks.slice(0,-1)})},"\u2212 Remove last task"),A.default.createElement("label",{className:"check"},A.default.createElement("input",{type:"checkbox",checked:s.stakeholder_communication,onChange:b=>a({...s,stakeholder_communication:b.target.checked})}),"Plan includes briefing stakeholders (client, leadership)"),A.default.createElement("label",null,"Risk / contingency note"),A.default.createElement("textarea",{rows:2,value:s.risk_note,onChange:b=>a({...s,risk_note:b.target.value}),placeholder:"What's the fallback if the fix slips?"}),l&&A.default.createElement("div",{className:"alert error",role:"alert"},l),f?A.default.createElement(A.default.Fragment,null,A.default.createElement(rC,{lux:f}),!i&&A.default.createElement("div",{style:{display:"flex",gap:"0.75rem",flexWrap:"wrap",alignItems:"center"}},A.default.createElement("button",{className:f.validation.passed?"btn ghost":"btn primary",onClick:h,disabled:r!==null},r==="submit"?"Validating in sandbox\u2026":"Re-run sandbox validation"),A.default.createElement("button",{className:f.validation.passed?"btn primary":"btn ghost",onClick:d,disabled:r!==null},r==="eval"?e.mode==="ai"?"Evaluator Agent assessing\u2026":"Evaluating\u2026":"Get my performance report"))):A.default.createElement("button",{className:"btn primary",onClick:h,disabled:r==="submit"},r==="submit"?"Validating in sandbox\u2026":"Submit plan \u2192 run sandbox validation"))}function rC({lux:e}){let t=e.validation;return A.default.createElement("div",{className:"panel luxor","aria-live":"polite"},A.default.createElement("strong",null,"\u{1F9EA} Sandbox execution \u2014 ",e.status)," ",A.default.createElement("span",{className:"badge "+(e.execution.verified?"ok":"warn")},e.execution.verified?"Luxor Sandbox (live)":"LOCAL FALLBACK RUNNER \u2014 not the real Luxor service (no API key configured)"),A.default.createElement("p",{className:"mono"},"session: ",e.execution.session_id),A.default.createElement("p",{className:t.passed?"ok-text":"bad-text"},t.summary),t.findings.length>0?A.default.createElement("ul",{className:"findings"},t.findings.map((n,i)=>A.default.createElement("li",{key:i,className:n.severity},A.default.createElement("span",{className:"badge"},n.severity)," ",n.message))):A.default.createElement("p",{className:"meta"},"No findings \u2014 the plan passed all checks."))}function hM({report:e,onRestart:t,onHistory:n}){var i,s;return A.default.createElement("div",{className:"card report-card"},A.default.createElement("div",{className:"report-hero"},A.default.createElement("div",null,A.default.createElement("span",{className:"eyebrow"},"WORKPILOT \xB7 PERFORMANCE REVIEW"),A.default.createElement("h1",null,"Performance report"),A.default.createElement("p",{className:"meta"},Io(e)?e.overall!=null?`Overall ${e.overall.toFixed(1)} / 5`:"Overall: not enough assessed dimensions":`Overall ${e.overall.toFixed(1)} / 5`," \u2014 simulation exercise only"),Io(e)&&e.overall_summary&&A.default.createElement("p",null,e.overall_summary)),A.default.createElement("div",{className:"overall-score"},A.default.createElement("strong",null,e.overall==null?"\u2014":e.overall.toFixed(1)),A.default.createElement("span",null,e.overall==null?"NOT ASSESSED":"OUT OF 5"),A.default.createElement("div",{className:"score-track"},A.default.createElement("i",{style:{width:`${Math.max(0,Math.min(100,((i=e.overall)!=null?i:0)*20))}%`}})))),A.default.createElement("section",{className:"report-section"},A.default.createElement("span",{className:"eyebrow"},"CORE COMPETENCIES"),A.default.createElement("h2",null,"How you showed up"),A.default.createElement("div",{className:"competency-grid"},Io(e)?e.dimensions.map(a=>A.default.createElement(lC,{key:a.dimension,d:a})):e.dimensions.map(a=>A.default.createElement(oC,{key:a.dimension,d:a})))),A.default.createElement("div",{className:"report-insights"},A.default.createElement("section",{className:"insight-panel"},A.default.createElement("h3",null,"Strengths"),A.default.createElement("ul",null,e.strengths.map(a=>A.default.createElement("li",{key:a},a))),!Io(e)&&((s=e.stretch_opportunities)!=null&&s.length)?A.default.createElement(A.default.Fragment,null,A.default.createElement("h3",null,"Stretch opportunities"),A.default.createElement("ul",null,e.stretch_opportunities.map(a=>A.default.createElement("li",{key:a},a)))):null,A.default.createElement("h3",null,"Areas for improvement"),A.default.createElement("ul",null,e.areas_for_improvement.map(a=>A.default.createElement("li",{key:a},a))),!Io(e)&&e.improvement_note?A.default.createElement("p",{className:"note"},e.improvement_note):null),A.default.createElement("section",{className:"insight-panel next-challenge"},A.default.createElement("h3",null,"Recommended next challenge"),A.default.createElement("p",null,e.recommended_next_challenge))),A.default.createElement("div",{className:"panel small"},A.default.createElement("strong",null,"Plan validation (separate from skill scores):")," ",e.plan_validation.passed?"passed":"failed"," \u2014 ",e.plan_validation.summary,!e.plan_validation.verified&&A.default.createElement("span",{className:"meta"}," (local fallback sandbox, not the real Luxor service)")),A.default.createElement("div",{className:"alert disclaimer"},e.disclaimer),A.default.createElement("button",{className:"btn primary",onClick:t},"Start a new simulation")," ",A.default.createElement("button",{className:"btn ghost",onClick:n},"Compare with history"))}function fM({score:e}){let t=e!=null?e:0;return A.default.createElement("span",{className:"score","aria-label":e==null?"not assessed":`score ${e} out of 5`},[1,2,3,4,5].map(n=>A.default.createElement("span",{key:n,className:n<=t?"star on":"star"},"\u2605")))}function oC({d:e}){return A.default.createElement("div",{className:"dim competency-card"},A.default.createElement("div",{className:"dim-head"},A.default.createElement("strong",null,e.dimension[0].toUpperCase()+e.dimension.slice(1)),A.default.createElement(fM,{score:e.score})),e.evidence.map((t,n)=>A.default.createElement("blockquote",{key:n},"\u201C",t.quote,"\u201D",A.default.createElement("footer",null,"\u2014 from ",t.source))),e.notes&&A.default.createElement("p",{className:"note"},e.notes))}function lC({d:e}){return A.default.createElement("div",{className:"dim competency-card"},A.default.createElement("div",{className:"dim-head"},A.default.createElement("strong",null,e.dimension[0].toUpperCase()+e.dimension.slice(1)),e.assessed?A.default.createElement(fM,{score:e.score}):A.default.createElement("span",{className:"badge warn"},"Not assessed")),A.default.createElement("p",null,e.explanation),e.what_went_well&&A.default.createElement("p",{className:"note"},A.default.createElement("strong",null,"What went well")," \xB7 ",e.what_went_well),e.what_to_improve&&A.default.createElement("p",{className:"note"},A.default.createElement("strong",null,"To improve")," \xB7 ",e.what_to_improve),e.recommendation&&A.default.createElement("p",{className:"note"},A.default.createElement("strong",null,"Recommendation")," \xB7 ",e.recommendation))}function dM({onBack:e,onOpen:t}){let[n,i]=(0,A.useState)(null),[s,a]=(0,A.useState)(null);return(0,A.useEffect)(()=>{Hn.history().then(r=>i(r.sessions)).catch(r=>a(r.message))},[]),A.default.createElement("div",{className:"card"},A.default.createElement("h2",null,"Simulation History"),A.default.createElement("p",{className:"meta"},"Compare your previous attempts. Scores are simulation feedback only and do not predict real hiring success."),s&&A.default.createElement("div",{className:"alert error",role:"alert"},s),n?n.length===0?A.default.createElement("p",{className:"meta"},"No simulations yet."):A.default.createElement("table",{className:"history-table"},A.default.createElement("thead",null,A.default.createElement("tr",null,A.default.createElement("th",null,"When"),A.default.createElement("th",null,"Mode"),A.default.createElement("th",null,"Session"),A.default.createElement("th",null,"Overall"),A.default.createElement("th",null,"Ownership"),A.default.createElement("th",null,"Priorit."),A.default.createElement("th",null,"Comm."),A.default.createElement("th",null,"Collab."),A.default.createElement("th",null,"Adapt."),A.default.createElement("th",null))),A.default.createElement("tbody",null,n.map(r=>A.default.createElement("tr",{key:r.id},A.default.createElement("td",null,new Date(r.created_at*1e3).toLocaleString()),A.default.createElement("td",null,A.default.createElement("span",{className:"badge "+(r.mode==="ai"?"ok":"warn")},r.mode==="ai"?"AI":"DEMO")),A.default.createElement("td",{className:"mono"},r.id),A.default.createElement("td",null,r.overall!=null?r.overall.toFixed(1):"\u2014"),["ownership","prioritisation","communication","collaboration","adaptability"].map(o=>{var l;return A.default.createElement("td",{key:o},r.dimensions&&(l=r.dimensions[o])!=null?l:"\u2014")}),A.default.createElement("td",null,r.stage==="report"&&A.default.createElement("button",{className:"btn ghost",onClick:()=>t(r.id)},"Open report")))))):A.default.createElement("p",{className:"meta"},"Loading\u2026"),A.default.createElement("button",{className:"btn ghost",onClick:e},"Back"))}var A,eC,nC,iC,sC,aC,pM=bs(()=>{"use strict";A=Ir(ia());aM();qg();eC=()=>({title:"",owner:"",deadline:"",priority:"high",depends_on:[]}),nC=()=>({launch_date:"2026-12-23",tasks:[{title:"Fix migration script (blocker)",owner:"Dev",deadline:"2026-12-18",priority:"high",depends_on:[]},{title:"Re-run QA on migration",owner:"Dev",deadline:"2026-12-20",priority:"high",depends_on:["Fix migration script (blocker)"]},{title:"Brief Halvorsen on status",owner:"Me",deadline:"2026-12-16",priority:"medium",depends_on:[]}],stakeholder_communication:!0,risk_note:""}),iC=(e,t=72)=>{let n=(e||"").trim().replace(/\s+/g," ");if(!n)return"Resolve critical action item";if(n.length<=t)return n.replace(/[.,;:\s]+$/,"");let i=n.slice(0,t),s=i.lastIndexOf(" "),a=s>24?i.slice(0,s):i;return a.replace(/(?:,|\band\b|\bor\b|\bwith\b|\bto\b|\bfor\b|[.,;:\s])+$/i,"").trim()||a.trim()},sC=e=>{if(e.mode==="ai"&&e.blueprint){let t=`Align stakeholders (${e.blueprint.manager} & ${e.blueprint.client})`,n=iC(e.blueprint.final_deliverable);return{launch_date:"2026-12-23",tasks:[{title:t,owner:"Me",deadline:"2026-12-18",priority:"high",depends_on:[]},{title:n===t?`${n} (final deliverable)`:n,owner:e.blueprint.teammate||"Me",deadline:"2026-12-21",priority:"high",depends_on:[t]}],stakeholder_communication:!0,risk_note:""}}return nC()},aC=(e,t,n)=>{var o;let i=(o=e[t])==null?void 0:o.title;if(!i||!n)return!1;if(n===i)return!0;let s=new Map;for(let l of e)l.title&&s.set(l.title,l.depends_on||[]);let a=new Set,r=[n];for(;r.length>0;){let l=r.pop();if(l===i)return!0;if(!a.has(l)){a.add(l);for(let c of s.get(l)||[])a.has(c)||r.push(c)}}return!1}});function cC(e){for(let t=e.length-1;t>=0;--t)if(e[t]>=65535)return!0;return!1}function uC(e){return ArrayBuffer.isView(e)&&!(e instanceof DataView)}function Ec(e){return document.createElementNS("http://www.w3.org/1999/xhtml",e)}function _1(){let e=Ec("canvas");return e.style.display="block",e}function j0(...e){let t="THREE."+e.shift();jo?jo("log",t,...e):console.log(t,...e)}function x1(e){let t=e[0];if(typeof t=="string"&&t.startsWith("TSL:")){let n=e[1];n&&n.isStackTrace?e[0]+=" "+n.getLocation():e[1]='Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.'}return e}function zt(...e){e=x1(e);let t="THREE."+e.shift();if(jo)jo("warn",t,...e);else{let n=e[0];n&&n.isStackTrace?console.warn(n.getError(t)):console.warn(t,...e)}}function Gt(...e){e=x1(e);let t="THREE."+e.shift();if(jo)jo("error",t,...e);else{let n=e[0];n&&n.isStackTrace?console.error(n.getError(t)):console.error(t,...e)}}function Ar(...e){let t=e.join(" ");t in mM||(mM[t]=!0,zt(...e))}function y1(e,t,n){return new Promise(function(i,s){function a(){switch(e.clientWaitSync(t,e.SYNC_FLUSH_COMMANDS_BIT,0)){case e.WAIT_FAILED:s();break;case e.TIMEOUT_EXPIRED:setTimeout(a,n);break;default:i()}}setTimeout(a,n)})}function Kc(){let e=Math.random()*4294967295|0,t=Math.random()*4294967295|0,n=Math.random()*4294967295|0,i=Math.random()*4294967295|0;return(wn[e&255]+wn[e>>8&255]+wn[e>>16&255]+wn[e>>24&255]+"-"+wn[t&255]+wn[t>>8&255]+"-"+wn[t>>16&15|64]+wn[t>>24&255]+"-"+wn[n&63|128]+wn[n>>8&255]+"-"+wn[n>>16&255]+wn[n>>24&255]+wn[i&255]+wn[i>>8&255]+wn[i>>16&255]+wn[i>>24&255]).toLowerCase()}function oe(e,t,n){return Math.max(t,Math.min(n,e))}function hC(e,t){return(e%t+t)%t}function jg(e,t,n){return(1-n)*e+n*t}function S1(e){return Math.pow(2,Math.floor(Math.log(e)/Math.LN2))}function $0(e){switch(e.constructor){case Uint32Array:return 4294967295;case Uint16Array:return 65535;case Uint8Array:case Uint8ClampedArray:return 255;case Int32Array:return 2147483647;case Int16Array:return 32767;case Int8Array:return 127;default:return}}function fC(e,t){if(t.constructor===Float32Array)return e;let n=$0(t);if(n===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.max(e/n,-1)}function dC(e,t){if(t.constructor===Float32Array)return e;let n=$0(t);if(n===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.round(e*n)}function pC(){let e={enabled:!0,workingColorSpace:Sc,spaces:{},convert:function(s,a,r){return this.enabled===!1||a===r||!a||!r||(this.spaces[a].transfer===me&&(s.r=Ws(s.r),s.g=Ws(s.g),s.b=Ws(s.b)),this.spaces[a].primaries!==this.spaces[r].primaries&&(s.applyMatrix3(this.spaces[a].toXYZ),s.applyMatrix3(this.spaces[r].fromXYZ)),this.spaces[r].transfer===me&&(s.r=Ko(s.r),s.g=Ko(s.g),s.b=Ko(s.b))),s},workingToColorSpace:function(s,a){return this.convert(s,this.workingColorSpace,a)},colorSpaceToWorking:function(s,a){return this.convert(s,a,this.workingColorSpace)},getPrimaries:function(s){return this.spaces[s].primaries},getTransfer:function(s){return s===$s?Mc:this.spaces[s].transfer},getToneMappingMode:function(s){return this.spaces[s].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(s,a=this.workingColorSpace){return s.fromArray(this.spaces[a].luminanceCoefficients)},define:function(s){Object.assign(this.spaces,s)},_getMatrix:function(s,a,r){return s.copy(this.spaces[r].fromXYZ).multiply(this.spaces[a].toXYZ)},_getDrawingBufferColorSpace:function(s){return this.spaces[s].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(s=this.workingColorSpace){return this.spaces[s].workingColorSpaceConfig.unpackColorSpace}},t=[.64,.33,.3,.6,.15,.06],n=[.2126,.7152,.0722],i=[.3127,.329];return e.define({[Sc]:{primaries:t,whitePoint:i,transfer:Mc,toXYZ:vM,fromXYZ:_M,luminanceCoefficients:n,workingColorSpaceConfig:{unpackColorSpace:mi},outputColorSpaceConfig:{drawingBufferColorSpace:mi}},[mi]:{primaries:t,whitePoint:i,transfer:me,toXYZ:vM,fromXYZ:_M,luminanceCoefficients:n,outputColorSpaceConfig:{drawingBufferColorSpace:mi}}}),e}function Ws(e){return e<.04045?e*.0773993808:Math.pow(e*.9478672986+.0521327014,2.4)}function Ko(e){return e<.0031308?e*12.92:1.055*Math.pow(e,.41666)-.055}function e0(e){return typeof HTMLImageElement!="undefined"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement!="undefined"&&e instanceof HTMLCanvasElement||typeof ImageBitmap!="undefined"&&e instanceof ImageBitmap?Ef.getDataURL(e):e.data?{data:Array.from(e.data),width:e.width,height:e.height,type:e.data.constructor.name}:(zt("Texture: Unable to serialize Texture."),{})}function s0(e,t,n){return n<0&&(n+=1),n>1&&(n-=1),n<1/6?e+(t-e)*6*n:n<1/2?t:n<2/3?e+(t-e)*6*(2/3-n):e}function f0(e,t,n,i,s){for(let a=0,r=e.length-3;a<=r;a+=3){Er.fromArray(e,a);let o=s.x*Math.abs(Er.x)+s.y*Math.abs(Er.y)+s.z*Math.abs(Er.z),l=t.dot(Er),c=n.dot(Er),f=i.dot(Er);if(Math.max(-Math.max(l,c,f),Math.min(l,c,f))>o)return!1}return!0}function NC(e,t,n,i,s,a,r,o){let l;if(t.side===Wn?l=i.intersectTriangle(r,a,s,!0,o):l=i.intersectTriangle(s,a,r,t.side===Ya,o),l===null)return null;rf.copy(o),rf.applyMatrix4(e.matrixWorld);let c=n.ray.origin.distanceTo(rf);return c<n.near||c>n.far?null:{distance:c,point:rf.clone(),object:e}}function of(e,t,n,i,s,a,r,o,l,c){e.getVertexPosition(o,ef),e.getVertexPosition(l,nf),e.getVertexPosition(c,sf);let f=NC(e,t,n,i,ef,nf,sf,RM);if(f){let p=new G;Ha.getBarycoord(RM,ef,nf,sf,p),s&&(f.uv=Ha.getInterpolatedAttribute(s,o,l,c,p,new $t)),a&&(f.uv1=Ha.getInterpolatedAttribute(a,o,l,c,p,new $t)),r&&(f.normal=Ha.getInterpolatedAttribute(r,o,l,c,p,new G),f.normal.dot(i.direction)>0&&f.normal.multiplyScalar(-1));let h={a:o,b:l,c,normal:new G,materialIndex:0};Ha.getNormal(ef,nf,sf,h.normal),f.face=h,f.barycoord=p}return f}function Or(e){let t={};for(let n in e){t[n]={};for(let i in e[n]){let s=e[n][i];if(DM(s))s.isRenderTargetTexture?(zt("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),t[n][i]=null):t[n][i]=s.clone();else if(Array.isArray(s))if(DM(s[0])){let a=[];for(let r=0,o=s.length;r<o;r++)a[r]=s[r].clone();t[n][i]=a}else t[n][i]=s.slice();else t[n][i]=s}}return t}function Rn(e){let t={};for(let n=0;n<e.length;n++){let i=Or(e[n]);for(let s in i)t[s]=i[s]}return t}function DM(e){return e&&(e.isColor||e.isMatrix3||e.isMatrix4||e.isVector2||e.isVector3||e.isVector4||e.isTexture||e.isQuaternion)}function LC(e){let t=[];for(let n=0;n<e.length;n++)t.push(e[n].clone());return t}function tv(e){let t=e.getRenderTarget();return t===null?e.outputColorSpace:t.isXRRenderTarget===!0?t.texture.colorSpace:re.workingColorSpace}function qo(e,t){return!e||e.constructor===t?e:typeof t.BYTES_PER_ELEMENT=="number"?new t(e):Array.prototype.slice.call(e)}function cf(e){return e!==void 0&&e.inTangents!==void 0&&e.outTangents!==void 0}function T1(e,t,n,i,s){let a=1-e;return a*a*a*t+3*a*a*e*n+3*a*e*e*i+e*e*e*s}function IC(e,t,n,i,s){let a=1-e;return 3*a*a*(n-t)+6*a*e*(i-n)+3*e*e*(s-i)}function PC(e,t,n,i,s){let a=(e-t)/(s-t);for(let r=0;r<8;r++){let o=T1(a,t,n,i,s)-e;if(Math.abs(o)<1e-10)break;let l=IC(a,t,n,i,s);if(Math.abs(l)<1e-10)break;a=Math.max(0,Math.min(1,a-o/l))}return a}function LM(e,t){for(let n=0,i=e.length;n!==i;n+=2)e[n]+=t}function UM(e,t){for(let n=0,i=e.length;n!==i;n+=2)e[n]*=t}function zM(e,t){return e.distance-t.distance}function T0(e,t,n,i){let s=!0;if(e.layers.test(t.layers)&&e.raycast(t,n)===!1&&(s=!1),s===!0&&i===!0){let a=e.children;for(let r=0,o=a.length;r<o;r++)T0(a[r],t,n,!0)}}function iv(e,t,n,i){let s=WC(i);switch(n){case W0:return e*t;case Y0:return e*t/s.components*s.byteLength;case jf:return e*t/s.components*s.byteLength;case Za:return e*t*2/s.components*s.byteLength;case $f:return e*t*2/s.components*s.byteLength;case q0:return e*t*3/s.components*s.byteLength;case Zi:return e*t*4/s.components*s.byteLength;case td:return e*t*4/s.components*s.byteLength;case kc:case Xc:return Math.floor((e+3)/4)*Math.floor((t+3)/4)*8;case Wc:case qc:return Math.floor((e+3)/4)*Math.floor((t+3)/4)*16;case nd:case sd:return Math.max(e,16)*Math.max(t,8)/4;case ed:case id:return Math.max(e,8)*Math.max(t,8)/2;case ad:case rd:case ld:case cd:return Math.floor((e+3)/4)*Math.floor((t+3)/4)*8;case od:case Yc:case ud:return Math.floor((e+3)/4)*Math.floor((t+3)/4)*16;case hd:return Math.floor((e+3)/4)*Math.floor((t+3)/4)*16;case fd:return Math.floor((e+4)/5)*Math.floor((t+3)/4)*16;case dd:return Math.floor((e+4)/5)*Math.floor((t+4)/5)*16;case pd:return Math.floor((e+5)/6)*Math.floor((t+4)/5)*16;case md:return Math.floor((e+5)/6)*Math.floor((t+5)/6)*16;case gd:return Math.floor((e+7)/8)*Math.floor((t+4)/5)*16;case vd:return Math.floor((e+7)/8)*Math.floor((t+5)/6)*16;case _d:return Math.floor((e+7)/8)*Math.floor((t+7)/8)*16;case xd:return Math.floor((e+9)/10)*Math.floor((t+4)/5)*16;case yd:return Math.floor((e+9)/10)*Math.floor((t+5)/6)*16;case bd:return Math.floor((e+9)/10)*Math.floor((t+7)/8)*16;case Sd:return Math.floor((e+9)/10)*Math.floor((t+9)/10)*16;case Md:return Math.floor((e+11)/12)*Math.floor((t+9)/10)*16;case Ed:return Math.floor((e+11)/12)*Math.floor((t+11)/12)*16;case Td:case wd:case Ad:return Math.ceil(e/4)*Math.ceil(t/4)*16;case Cd:case Rd:return Math.ceil(e/4)*Math.ceil(t/4)*8;case Zc:case Nd:return Math.ceil(e/4)*Math.ceil(t/4)*16}throw new Error(`Unable to determine texture byte length for ${n} format.`)}function WC(e){switch(e){case ei:case G0:return{byteLength:1,components:1};case hl:case V0:case Yi:return{byteLength:2,components:1};case Jf:case Qf:return{byteLength:2,components:4};case Wi:case Kf:case qi:return{byteLength:4,components:1};case k0:case X0:return{byteLength:4,components:3}}throw new Error(`THREE.TextureUtils: Unknown texture type ${e}.`)}var HM,A0,GM,Hc,Wf,ll,Ya,Wn,Ui,Nr,cl,C0,R0,N0,VM,Dr,kM,XM,WM,qM,YM,ZM,KM,JM,D0,L0,QM,jM,$M,t1,e1,n1,i1,s1,a1,pf,mf,gf,Jo,vf,_f,xf,yf,U0,r1,o1,gs,O0,I0,P0,Gc,F0,B0,z0,H0,Lr,ul,qf,Yf,Cr,hs,bf,hn,l1,Vc,Vn,Zf,Qs,ei,G0,V0,hl,Kf,Wi,qi,Yi,Jf,Qf,Ur,k0,X0,W0,q0,Zi,qs,js,Y0,jf,Za,$f,td,kc,Xc,Wc,qc,ed,nd,id,sd,ad,rd,od,ld,cd,Yc,ud,hd,fd,dd,pd,md,gd,vd,_d,xd,yd,bd,Sd,Md,Ed,Td,wd,Ad,Cd,Rd,Zc,Nd,bc,Sf,ff,x0,y0,b0,S0,c1,Dd,u1,$s,mi,Sc,Mc,me,df,h1,f1,d1,p1,Z0,m1,g1,K0,J0,v1,Q0,Di,Qo,mM,jo,b1,ds,wn,Qg,Mf,sv,$t,ps,av,G,$g,gM,rv,Vt,t0,vM,_M,re,Po,Ef,mC,$o,gC,n0,kn,ov,He,Tf,vi,Tc,wf,Xf,Ie,Fo,Gi,vC,_C,Ia,Wh,di,xM,yM,Ys,tl,xC,bM,Bo,Hs,qh,vc,yC,bC,SM,MM,EM,TM,SC,zo,i0,Cn,Gn,MC,el,M1,Pa,Yh,qt,An,wc,Vi,Gs,a0,Vs,Ho,Go,wM,r0,o0,l0,c0,u0,h0,Ha,Ga,ks,ki,Zh,Vo,ko,Xo,Fa,Ba,Mr,_c,Kh,Jh,Er,Qe,Qh,EC,fs,Ac,Cc,ze,TC,xc,d0,nl,wC,Ni,p0,Wo,pi,yc,un,Li,m0,AC,CC,Xi,RC,Va,Xs,g0,jh,$h,Rc,il,AM,Tr,tf,CM,ef,nf,sf,v0,af,RM,rf,Dt,Af,wr,DC,lf,ka,NM,Cf,Nc,sl,Zs,Dc,Lc,ye,Uc,Xn,Ks,_i,al,E1,UC,OC,ms,Rf,Js,Oc,Nf,Df,Xa,Lf,Uf,Of,If,xi,Wa,Pf,Ff,Bf,Ic,qa,zf,Hf,w1,Gf,Pc,Fc,_0,OM,IM,Vf,uf,hf,us,Bc,za,PM,FM,gi,Rr,M0,rl,Yo,Zo,ol,kf,ev,FC,nv,BC,zC,HC,GC,VC,kC,XC,E0,Oe,jD,BM,zc,lv,w0,cv=bs(()=>{HM=0,A0=1,GM=2,Hc=1,Wf=2,ll=3,Ya=0,Wn=1,Ui=2,Nr=0,cl=1,C0=2,R0=3,N0=4,VM=5,Dr=100,kM=101,XM=102,WM=103,qM=104,YM=200,ZM=201,KM=202,JM=203,D0=204,L0=205,QM=206,jM=207,$M=208,t1=209,e1=210,n1=211,i1=212,s1=213,a1=214,pf=0,mf=1,gf=2,Jo=3,vf=4,_f=5,xf=6,yf=7,U0=0,r1=1,o1=2,gs=0,O0=1,I0=2,P0=3,Gc=4,F0=5,B0=6,z0=7,H0=300,Lr=301,ul=302,qf=303,Yf=304,Cr=1e3,hs=1001,bf=1002,hn=1003,l1=1004,Vc=1005,Vn=1006,Zf=1007,Qs=1008,ei=1009,G0=1010,V0=1011,hl=1012,Kf=1013,Wi=1014,qi=1015,Yi=1016,Jf=1017,Qf=1018,Ur=1020,k0=35902,X0=35899,W0=1021,q0=1022,Zi=1023,qs=1026,js=1027,Y0=1028,jf=1029,Za=1030,$f=1031,td=1033,kc=33776,Xc=33777,Wc=33778,qc=33779,ed=35840,nd=35841,id=35842,sd=35843,ad=36196,rd=37492,od=37496,ld=37488,cd=37489,Yc=37490,ud=37491,hd=37808,fd=37809,dd=37810,pd=37811,md=37812,gd=37813,vd=37814,_d=37815,xd=37816,yd=37817,bd=37818,Sd=37819,Md=37820,Ed=37821,Td=36492,wd=36494,Ad=36495,Cd=36283,Rd=36284,Zc=36285,Nd=36286,bc=2300,Sf=2301,ff=2302,x0=2303,y0=2400,b0=2401,S0=2402,c1=3200,Dd=0,u1=1,$s="",mi="srgb",Sc="srgb-linear",Mc="linear",me="srgb",df=7680,h1=519,f1=512,d1=513,p1=514,Z0=515,m1=516,g1=517,K0=518,J0=519,v1=35044,Q0="300 es",Di=2e3,Qo=2001;mM={},jo=null;b1={[pf]:pf,[gf]:xf,[vf]:vf,[Jo]:_f,[mf]:mf,[xf]:gf,[yf]:yf,[_f]:Jo},ds=class{addEventListener(t,n){this._listeners===void 0&&(this._listeners={});let i=this._listeners;i[t]===void 0&&(i[t]=[]),i[t].indexOf(n)===-1&&i[t].push(n)}hasEventListener(t,n){let i=this._listeners;return i===void 0?!1:i[t]!==void 0&&i[t].indexOf(n)!==-1}removeEventListener(t,n){let i=this._listeners;if(i===void 0)return;let s=i[t];if(s!==void 0){let a=s.indexOf(n);a!==-1&&s.splice(a,1)}}dispatchEvent(t){let n=this._listeners;if(n===void 0)return;let i=n[t.type];if(i!==void 0){t.target=this;let s=i.slice(0);for(let a=0,r=s.length;a<r;a++)s[a].call(this,t);t.target=null}}},wn=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],Qg=Math.PI/180,Mf=180/Math.PI;sv=class sv{constructor(t=0,n=0){this.x=t,this.y=n}get width(){return this.x}set width(t){this.x=t}get height(){return this.y}set height(t){this.y=t}set(t,n){return this.x=t,this.y=n,this}setScalar(t){return this.x=t,this.y=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setComponent(t,n){switch(t){case 0:this.x=n;break;case 1:this.y=n;break;default:throw new Error("THREE.Vector2: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;default:throw new Error("THREE.Vector2: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y)}copy(t){return this.x=t.x,this.y=t.y,this}add(t){return this.x+=t.x,this.y+=t.y,this}addScalar(t){return this.x+=t,this.y+=t,this}addVectors(t,n){return this.x=t.x+n.x,this.y=t.y+n.y,this}addScaledVector(t,n){return this.x+=t.x*n,this.y+=t.y*n,this}sub(t){return this.x-=t.x,this.y-=t.y,this}subScalar(t){return this.x-=t,this.y-=t,this}subVectors(t,n){return this.x=t.x-n.x,this.y=t.y-n.y,this}multiply(t){return this.x*=t.x,this.y*=t.y,this}multiplyScalar(t){return this.x*=t,this.y*=t,this}divide(t){return this.x/=t.x,this.y/=t.y,this}divideScalar(t){return this.multiplyScalar(1/t)}applyMatrix3(t){let n=this.x,i=this.y,s=t.elements;return this.x=s[0]*n+s[3]*i+s[6],this.y=s[1]*n+s[4]*i+s[7],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this}clamp(t,n){return this.x=oe(this.x,t.x,n.x),this.y=oe(this.y,t.y,n.y),this}clampScalar(t,n){return this.x=oe(this.x,t,n),this.y=oe(this.y,t,n),this}clampLength(t,n){let i=this.length();return this.divideScalar(i||1).multiplyScalar(oe(i,t,n))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(t){return this.x*t.x+this.y*t.y}cross(t){return this.x*t.y-this.y*t.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(t){let n=Math.sqrt(this.lengthSq()*t.lengthSq());if(n===0)return Math.PI/2;let i=this.dot(t)/n;return Math.acos(oe(i,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let n=this.x-t.x,i=this.y-t.y;return n*n+i*i}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,n){return this.x+=(t.x-this.x)*n,this.y+=(t.y-this.y)*n,this}lerpVectors(t,n,i){return this.x=t.x+(n.x-t.x)*i,this.y=t.y+(n.y-t.y)*i,this}equals(t){return t.x===this.x&&t.y===this.y}fromArray(t,n=0){return this.x=t[n],this.y=t[n+1],this}toArray(t=[],n=0){return t[n]=this.x,t[n+1]=this.y,t}fromBufferAttribute(t,n){return this.x=t.getX(n),this.y=t.getY(n),this}rotateAround(t,n){let i=Math.cos(n),s=Math.sin(n),a=this.x-t.x,r=this.y-t.y;return this.x=a*i-r*s+t.x,this.y=a*s+r*i+t.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}};sv.prototype.isVector2=!0;$t=sv,ps=class{constructor(t=0,n=0,i=0,s=1){this.isQuaternion=!0,this._x=t,this._y=n,this._z=i,this._w=s}static slerpFlat(t,n,i,s,a,r,o){let l=i[s+0],c=i[s+1],f=i[s+2],p=i[s+3],h=a[r+0],d=a[r+1],_=a[r+2],b=a[r+3];if(p!==b||l!==h||c!==d||f!==_){let g=l*h+c*d+f*_+p*b;g<0&&(h=-h,d=-d,_=-_,b=-b,g=-g);let u=1-o;if(g<.9995){let m=Math.acos(g),y=Math.sin(m);u=Math.sin(u*m)/y,o=Math.sin(o*m)/y,l=l*u+h*o,c=c*u+d*o,f=f*u+_*o,p=p*u+b*o}else{l=l*u+h*o,c=c*u+d*o,f=f*u+_*o,p=p*u+b*o;let m=1/Math.sqrt(l*l+c*c+f*f+p*p);l*=m,c*=m,f*=m,p*=m}}t[n]=l,t[n+1]=c,t[n+2]=f,t[n+3]=p}static multiplyQuaternionsFlat(t,n,i,s,a,r){let o=i[s],l=i[s+1],c=i[s+2],f=i[s+3],p=a[r],h=a[r+1],d=a[r+2],_=a[r+3];return t[n]=o*_+f*p+l*d-c*h,t[n+1]=l*_+f*h+c*p-o*d,t[n+2]=c*_+f*d+o*h-l*p,t[n+3]=f*_-o*p-l*h-c*d,t}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get w(){return this._w}set w(t){this._w=t,this._onChangeCallback()}set(t,n,i,s){return this._x=t,this._y=n,this._z=i,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(t){return this._x=t.x,this._y=t.y,this._z=t.z,this._w=t.w,this._onChangeCallback(),this}setFromEuler(t,n=!0){let i=t._x,s=t._y,a=t._z,r=t._order,o=Math.cos,l=Math.sin,c=o(i/2),f=o(s/2),p=o(a/2),h=l(i/2),d=l(s/2),_=l(a/2);switch(r){case"XYZ":this._x=h*f*p+c*d*_,this._y=c*d*p-h*f*_,this._z=c*f*_+h*d*p,this._w=c*f*p-h*d*_;break;case"YXZ":this._x=h*f*p+c*d*_,this._y=c*d*p-h*f*_,this._z=c*f*_-h*d*p,this._w=c*f*p+h*d*_;break;case"ZXY":this._x=h*f*p-c*d*_,this._y=c*d*p+h*f*_,this._z=c*f*_+h*d*p,this._w=c*f*p-h*d*_;break;case"ZYX":this._x=h*f*p-c*d*_,this._y=c*d*p+h*f*_,this._z=c*f*_-h*d*p,this._w=c*f*p+h*d*_;break;case"YZX":this._x=h*f*p+c*d*_,this._y=c*d*p+h*f*_,this._z=c*f*_-h*d*p,this._w=c*f*p-h*d*_;break;case"XZY":this._x=h*f*p-c*d*_,this._y=c*d*p-h*f*_,this._z=c*f*_+h*d*p,this._w=c*f*p+h*d*_;break;default:zt("Quaternion: .setFromEuler() encountered an unknown order: "+r)}return n===!0&&this._onChangeCallback(),this}setFromAxisAngle(t,n){let i=n/2,s=Math.sin(i);return this._x=t.x*s,this._y=t.y*s,this._z=t.z*s,this._w=Math.cos(i),this._onChangeCallback(),this}setFromRotationMatrix(t){let n=t.elements,i=n[0],s=n[4],a=n[8],r=n[1],o=n[5],l=n[9],c=n[2],f=n[6],p=n[10],h=i+o+p;if(h>0){let d=.5/Math.sqrt(h+1);this._w=.25/d,this._x=(f-l)*d,this._y=(a-c)*d,this._z=(r-s)*d}else if(i>o&&i>p){let d=2*Math.sqrt(1+i-o-p);this._w=(f-l)/d,this._x=.25*d,this._y=(s+r)/d,this._z=(a+c)/d}else if(o>p){let d=2*Math.sqrt(1+o-i-p);this._w=(a-c)/d,this._x=(s+r)/d,this._y=.25*d,this._z=(l+f)/d}else{let d=2*Math.sqrt(1+p-i-o);this._w=(r-s)/d,this._x=(a+c)/d,this._y=(l+f)/d,this._z=.25*d}return this._onChangeCallback(),this}setFromUnitVectors(t,n){let i=t.dot(n)+1;return i<1e-8?(i=0,Math.abs(t.x)>Math.abs(t.z)?(this._x=-t.y,this._y=t.x,this._z=0,this._w=i):(this._x=0,this._y=-t.z,this._z=t.y,this._w=i)):(this._x=t.y*n.z-t.z*n.y,this._y=t.z*n.x-t.x*n.z,this._z=t.x*n.y-t.y*n.x,this._w=i),this.normalize()}angleTo(t){return 2*Math.acos(Math.abs(oe(this.dot(t),-1,1)))}rotateTowards(t,n){let i=this.angleTo(t);if(i===0)return this;let s=Math.min(1,n/i);return this.slerp(t,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(t){return this._x*t._x+this._y*t._y+this._z*t._z+this._w*t._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let t=this.length();return t===0?(this._x=0,this._y=0,this._z=0,this._w=1):(t=1/t,this._x=this._x*t,this._y=this._y*t,this._z=this._z*t,this._w=this._w*t),this._onChangeCallback(),this}multiply(t){return this.multiplyQuaternions(this,t)}premultiply(t){return this.multiplyQuaternions(t,this)}multiplyQuaternions(t,n){let i=t._x,s=t._y,a=t._z,r=t._w,o=n._x,l=n._y,c=n._z,f=n._w;return this._x=i*f+r*o+s*c-a*l,this._y=s*f+r*l+a*o-i*c,this._z=a*f+r*c+i*l-s*o,this._w=r*f-i*o-s*l-a*c,this._onChangeCallback(),this}slerp(t,n){let i=t._x,s=t._y,a=t._z,r=t._w,o=this.dot(t);o<0&&(i=-i,s=-s,a=-a,r=-r,o=-o);let l=1-n;if(o<.9995){let c=Math.acos(o),f=Math.sin(c);l=Math.sin(l*c)/f,n=Math.sin(n*c)/f,this._x=this._x*l+i*n,this._y=this._y*l+s*n,this._z=this._z*l+a*n,this._w=this._w*l+r*n,this._onChangeCallback()}else this._x=this._x*l+i*n,this._y=this._y*l+s*n,this._z=this._z*l+a*n,this._w=this._w*l+r*n,this.normalize();return this}slerpQuaternions(t,n,i){return this.copy(t).slerp(n,i)}random(){let t=2*Math.PI*Math.random(),n=2*Math.PI*Math.random(),i=Math.random(),s=Math.sqrt(1-i),a=Math.sqrt(i);return this.set(s*Math.sin(t),s*Math.cos(t),a*Math.sin(n),a*Math.cos(n))}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._w===this._w}fromArray(t,n=0){return this._x=t[n],this._y=t[n+1],this._z=t[n+2],this._w=t[n+3],this._onChangeCallback(),this}toArray(t=[],n=0){return t[n]=this._x,t[n+1]=this._y,t[n+2]=this._z,t[n+3]=this._w,t}fromBufferAttribute(t,n){return this._x=t.getX(n),this._y=t.getY(n),this._z=t.getZ(n),this._w=t.getW(n),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},av=class av{constructor(t=0,n=0,i=0){this.x=t,this.y=n,this.z=i}set(t,n,i){return i===void 0&&(i=this.z),this.x=t,this.y=n,this.z=i,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setComponent(t,n){switch(t){case 0:this.x=n;break;case 1:this.y=n;break;case 2:this.z=n;break;default:throw new Error("THREE.Vector3: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("THREE.Vector3: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this}addVectors(t,n){return this.x=t.x+n.x,this.y=t.y+n.y,this.z=t.z+n.z,this}addScaledVector(t,n){return this.x+=t.x*n,this.y+=t.y*n,this.z+=t.z*n,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this}subVectors(t,n){return this.x=t.x-n.x,this.y=t.y-n.y,this.z=t.z-n.z,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this}multiplyVectors(t,n){return this.x=t.x*n.x,this.y=t.y*n.y,this.z=t.z*n.z,this}applyEuler(t){return this.applyQuaternion(gM.setFromEuler(t))}applyAxisAngle(t,n){return this.applyQuaternion(gM.setFromAxisAngle(t,n))}applyMatrix3(t){let n=this.x,i=this.y,s=this.z,a=t.elements;return this.x=a[0]*n+a[3]*i+a[6]*s,this.y=a[1]*n+a[4]*i+a[7]*s,this.z=a[2]*n+a[5]*i+a[8]*s,this}applyNormalMatrix(t){return this.applyMatrix3(t).normalize()}applyMatrix4(t){let n=this.x,i=this.y,s=this.z,a=t.elements,r=1/(a[3]*n+a[7]*i+a[11]*s+a[15]);return this.x=(a[0]*n+a[4]*i+a[8]*s+a[12])*r,this.y=(a[1]*n+a[5]*i+a[9]*s+a[13])*r,this.z=(a[2]*n+a[6]*i+a[10]*s+a[14])*r,this}applyQuaternion(t){let n=this.x,i=this.y,s=this.z,a=t.x,r=t.y,o=t.z,l=t.w,c=2*(r*s-o*i),f=2*(o*n-a*s),p=2*(a*i-r*n);return this.x=n+l*c+r*p-o*f,this.y=i+l*f+o*c-a*p,this.z=s+l*p+a*f-r*c,this}project(t){return this.applyMatrix4(t.matrixWorldInverse).applyMatrix4(t.projectionMatrix)}unproject(t){return this.applyMatrix4(t.projectionMatrixInverse).applyMatrix4(t.matrixWorld)}transformDirection(t){let n=this.x,i=this.y,s=this.z,a=t.elements;return this.x=a[0]*n+a[4]*i+a[8]*s,this.y=a[1]*n+a[5]*i+a[9]*s,this.z=a[2]*n+a[6]*i+a[10]*s,this.normalize()}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this}divideScalar(t){return this.multiplyScalar(1/t)}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this}clamp(t,n){return this.x=oe(this.x,t.x,n.x),this.y=oe(this.y,t.y,n.y),this.z=oe(this.z,t.z,n.z),this}clampScalar(t,n){return this.x=oe(this.x,t,n),this.y=oe(this.y,t,n),this.z=oe(this.z,t,n),this}clampLength(t,n){let i=this.length();return this.divideScalar(i||1).multiplyScalar(oe(i,t,n))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,n){return this.x+=(t.x-this.x)*n,this.y+=(t.y-this.y)*n,this.z+=(t.z-this.z)*n,this}lerpVectors(t,n,i){return this.x=t.x+(n.x-t.x)*i,this.y=t.y+(n.y-t.y)*i,this.z=t.z+(n.z-t.z)*i,this}cross(t){return this.crossVectors(this,t)}crossVectors(t,n){let i=t.x,s=t.y,a=t.z,r=n.x,o=n.y,l=n.z;return this.x=s*l-a*o,this.y=a*r-i*l,this.z=i*o-s*r,this}projectOnVector(t){let n=t.lengthSq();if(n===0)return this.set(0,0,0);let i=t.dot(this)/n;return this.copy(t).multiplyScalar(i)}projectOnPlane(t){return $g.copy(this).projectOnVector(t),this.sub($g)}reflect(t){return this.sub($g.copy(t).multiplyScalar(2*this.dot(t)))}angleTo(t){let n=Math.sqrt(this.lengthSq()*t.lengthSq());if(n===0)return Math.PI/2;let i=this.dot(t)/n;return Math.acos(oe(i,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let n=this.x-t.x,i=this.y-t.y,s=this.z-t.z;return n*n+i*i+s*s}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)+Math.abs(this.z-t.z)}setFromSpherical(t){return this.setFromSphericalCoords(t.radius,t.phi,t.theta)}setFromSphericalCoords(t,n,i){let s=Math.sin(n)*t;return this.x=s*Math.sin(i),this.y=Math.cos(n)*t,this.z=s*Math.cos(i),this}setFromCylindrical(t){return this.setFromCylindricalCoords(t.radius,t.theta,t.y)}setFromCylindricalCoords(t,n,i){return this.x=t*Math.sin(n),this.y=i,this.z=t*Math.cos(n),this}setFromMatrixPosition(t){let n=t.elements;return this.x=n[12],this.y=n[13],this.z=n[14],this}setFromMatrixScale(t){let n=this.setFromMatrixColumn(t,0).length(),i=this.setFromMatrixColumn(t,1).length(),s=this.setFromMatrixColumn(t,2).length();return this.x=n,this.y=i,this.z=s,this}setFromMatrixColumn(t,n){return this.fromArray(t.elements,n*4)}setFromMatrix3Column(t,n){return this.fromArray(t.elements,n*3)}setFromEuler(t){return this.x=t._x,this.y=t._y,this.z=t._z,this}setFromColor(t){return this.x=t.r,this.y=t.g,this.z=t.b,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z}fromArray(t,n=0){return this.x=t[n],this.y=t[n+1],this.z=t[n+2],this}toArray(t=[],n=0){return t[n]=this.x,t[n+1]=this.y,t[n+2]=this.z,t}fromBufferAttribute(t,n){return this.x=t.getX(n),this.y=t.getY(n),this.z=t.getZ(n),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let t=Math.random()*Math.PI*2,n=Math.random()*2-1,i=Math.sqrt(1-n*n);return this.x=i*Math.cos(t),this.y=n,this.z=i*Math.sin(t),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}};av.prototype.isVector3=!0;G=av,$g=new G,gM=new ps,rv=class rv{constructor(t,n,i,s,a,r,o,l,c){this.elements=[1,0,0,0,1,0,0,0,1],t!==void 0&&this.set(t,n,i,s,a,r,o,l,c)}set(t,n,i,s,a,r,o,l,c){let f=this.elements;return f[0]=t,f[1]=s,f[2]=o,f[3]=n,f[4]=a,f[5]=l,f[6]=i,f[7]=r,f[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(t){let n=this.elements,i=t.elements;return n[0]=i[0],n[1]=i[1],n[2]=i[2],n[3]=i[3],n[4]=i[4],n[5]=i[5],n[6]=i[6],n[7]=i[7],n[8]=i[8],this}extractBasis(t,n,i){return t.setFromMatrix3Column(this,0),n.setFromMatrix3Column(this,1),i.setFromMatrix3Column(this,2),this}setFromMatrix4(t){let n=t.elements;return this.set(n[0],n[4],n[8],n[1],n[5],n[9],n[2],n[6],n[10]),this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,n){let i=t.elements,s=n.elements,a=this.elements,r=i[0],o=i[3],l=i[6],c=i[1],f=i[4],p=i[7],h=i[2],d=i[5],_=i[8],b=s[0],g=s[3],u=s[6],m=s[1],y=s[4],x=s[7],E=s[2],w=s[5],v=s[8];return a[0]=r*b+o*m+l*E,a[3]=r*g+o*y+l*w,a[6]=r*u+o*x+l*v,a[1]=c*b+f*m+p*E,a[4]=c*g+f*y+p*w,a[7]=c*u+f*x+p*v,a[2]=h*b+d*m+_*E,a[5]=h*g+d*y+_*w,a[8]=h*u+d*x+_*v,this}multiplyScalar(t){let n=this.elements;return n[0]*=t,n[3]*=t,n[6]*=t,n[1]*=t,n[4]*=t,n[7]*=t,n[2]*=t,n[5]*=t,n[8]*=t,this}determinant(){let t=this.elements,n=t[0],i=t[1],s=t[2],a=t[3],r=t[4],o=t[5],l=t[6],c=t[7],f=t[8];return n*r*f-n*o*c-i*a*f+i*o*l+s*a*c-s*r*l}invert(){let t=this.elements,n=t[0],i=t[1],s=t[2],a=t[3],r=t[4],o=t[5],l=t[6],c=t[7],f=t[8],p=f*r-o*c,h=o*l-f*a,d=c*a-r*l,_=n*p+i*h+s*d;if(_===0)return this.set(0,0,0,0,0,0,0,0,0);let b=1/_;return t[0]=p*b,t[1]=(s*c-f*i)*b,t[2]=(o*i-s*r)*b,t[3]=h*b,t[4]=(f*n-s*l)*b,t[5]=(s*a-o*n)*b,t[6]=d*b,t[7]=(i*l-c*n)*b,t[8]=(r*n-i*a)*b,this}transpose(){let t,n=this.elements;return t=n[1],n[1]=n[3],n[3]=t,t=n[2],n[2]=n[6],n[6]=t,t=n[5],n[5]=n[7],n[7]=t,this}getNormalMatrix(t){return this.setFromMatrix4(t).invert().transpose()}transposeIntoArray(t){let n=this.elements;return t[0]=n[0],t[1]=n[3],t[2]=n[6],t[3]=n[1],t[4]=n[4],t[5]=n[7],t[6]=n[2],t[7]=n[5],t[8]=n[8],this}setUvTransform(t,n,i,s,a,r,o){let l=Math.cos(a),c=Math.sin(a);return this.set(i*l,i*c,-i*(l*r+c*o)+r+t,-s*c,s*l,-s*(-c*r+l*o)+o+n,0,0,1),this}scale(t,n){return Ar("Matrix3: .scale() is deprecated. Use .makeScale() instead."),this.premultiply(t0.makeScale(t,n)),this}rotate(t){return Ar("Matrix3: .rotate() is deprecated. Use .makeRotation() instead."),this.premultiply(t0.makeRotation(-t)),this}translate(t,n){return Ar("Matrix3: .translate() is deprecated. Use .makeTranslation() instead."),this.premultiply(t0.makeTranslation(t,n)),this}makeTranslation(t,n){return t.isVector2?this.set(1,0,t.x,0,1,t.y,0,0,1):this.set(1,0,t,0,1,n,0,0,1),this}makeRotation(t){let n=Math.cos(t),i=Math.sin(t);return this.set(n,-i,0,i,n,0,0,0,1),this}makeScale(t,n){return this.set(t,0,0,0,n,0,0,0,1),this}equals(t){let n=this.elements,i=t.elements;for(let s=0;s<9;s++)if(n[s]!==i[s])return!1;return!0}fromArray(t,n=0){for(let i=0;i<9;i++)this.elements[i]=t[i+n];return this}toArray(t=[],n=0){let i=this.elements;return t[n]=i[0],t[n+1]=i[1],t[n+2]=i[2],t[n+3]=i[3],t[n+4]=i[4],t[n+5]=i[5],t[n+6]=i[6],t[n+7]=i[7],t[n+8]=i[8],t}clone(){return new this.constructor().fromArray(this.elements)}};rv.prototype.isMatrix3=!0;Vt=rv,t0=new Vt,vM=new Vt().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),_M=new Vt().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);re=pC();Ef=class{static getDataURL(t,n="image/png"){if(/^data:/i.test(t.src)||typeof HTMLCanvasElement=="undefined")return t.src;let i;if(t instanceof HTMLCanvasElement)i=t;else{Po===void 0&&(Po=Ec("canvas")),Po.width=t.width,Po.height=t.height;let s=Po.getContext("2d");t instanceof ImageData?s.putImageData(t,0,0):s.drawImage(t,0,0,t.width,t.height),i=Po}return i.toDataURL(n)}static sRGBToLinear(t){if(typeof HTMLImageElement!="undefined"&&t instanceof HTMLImageElement||typeof HTMLCanvasElement!="undefined"&&t instanceof HTMLCanvasElement||typeof ImageBitmap!="undefined"&&t instanceof ImageBitmap){let n=Ec("canvas");n.width=t.width,n.height=t.height;let i=n.getContext("2d");i.drawImage(t,0,0,t.width,t.height);let s=i.getImageData(0,0,t.width,t.height),a=s.data;for(let r=0;r<a.length;r++)a[r]=Ws(a[r]/255)*255;return i.putImageData(s,0,0),n}else if(t.data){let n=t.data.slice(0);for(let i=0;i<n.length;i++)n instanceof Uint8Array||n instanceof Uint8ClampedArray?n[i]=Math.floor(Ws(n[i]/255)*255):n[i]=Ws(n[i]);return{data:n,width:t.width,height:t.height}}else return zt("ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),t}},mC=0,$o=class{constructor(t=null){this.isTextureSource=!0,Object.defineProperty(this,"id",{value:mC++}),this.uuid=Kc(),this.data=t,this.dataReady=!0,this.version=0}getSize(t){let n=this.data;return typeof HTMLVideoElement!="undefined"&&n instanceof HTMLVideoElement?t.set(n.videoWidth,n.videoHeight,0):typeof VideoFrame!="undefined"&&n instanceof VideoFrame?t.set(n.displayWidth,n.displayHeight,0):n!==null?t.set(n.width||0,n.height||0,n.depth||0):t.set(0,0,0),t}set needsUpdate(t){t===!0&&this.version++}toJSON(t){let n=t===void 0||typeof t=="string";if(!n&&t.images[this.uuid]!==void 0)return t.images[this.uuid];let i={uuid:this.uuid,url:""},s=this.data;if(s!==null){let a;if(Array.isArray(s)){a=[];for(let r=0,o=s.length;r<o;r++)s[r].isDataTexture?a.push(e0(s[r].image)):a.push(e0(s[r]))}else a=e0(s);i.url=a}return n||(t.images[this.uuid]=i),i}};gC=0,n0=new G,kn=class e extends ds{constructor(t=e.DEFAULT_IMAGE,n=e.DEFAULT_MAPPING,i=hs,s=hs,a=Vn,r=Qs,o=Zi,l=ei,c=e.DEFAULT_ANISOTROPY,f=$s){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:gC++}),this.uuid=Kc(),this.name="",this.source=new $o(t),this.mipmaps=[],this.mapping=n,this.channel=0,this.wrapS=i,this.wrapT=s,this.magFilter=a,this.minFilter=r,this.anisotropy=c,this.format=o,this.internalFormat=null,this.type=l,this.offset=new $t(0,0),this.repeat=new $t(1,1),this.center=new $t(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new Vt,this.generateMipmaps=!0,this.mipmapsAutoUpdate=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=f,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(t&&t.depth&&t.depth>1),this.pmremVersion=0,this.isPMREMTexture=!1,this.normalized=!1}get width(){return this.source.getSize(n0).x}get height(){return this.source.getSize(n0).y}get depth(){return this.source.getSize(n0).z}get image(){return this.source.data}set image(t){this.source.data=t}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(t,n){this.updateRanges.push({start:t,count:n})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(t){return this.name=t.name,this.source=t.source,this.mipmaps=t.mipmaps.slice(0),this.mapping=t.mapping,this.channel=t.channel,this.wrapS=t.wrapS,this.wrapT=t.wrapT,this.magFilter=t.magFilter,this.minFilter=t.minFilter,this.anisotropy=t.anisotropy,this.format=t.format,this.internalFormat=t.internalFormat,this.type=t.type,this.normalized=t.normalized,this.offset.copy(t.offset),this.repeat.copy(t.repeat),this.center.copy(t.center),this.rotation=t.rotation,this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrix.copy(t.matrix),this.generateMipmaps=t.generateMipmaps,this.mipmapsAutoUpdate=t.mipmapsAutoUpdate,this.premultiplyAlpha=t.premultiplyAlpha,this.flipY=t.flipY,this.unpackAlignment=t.unpackAlignment,this.colorSpace=t.colorSpace,this.renderTarget=t.renderTarget,this.isRenderTargetTexture=t.isRenderTargetTexture,this.isPMREMTexture=t.isPMREMTexture,this.isArrayTexture=t.isArrayTexture,this.userData=JSON.parse(JSON.stringify(t.userData)),this.needsUpdate=!0,this}setValues(t){for(let n in t){let i=t[n];if(i===void 0){zt(`Texture.setValues(): parameter '${n}' has value of undefined.`);continue}let s=this[n];if(s===void 0){zt(`Texture.setValues(): property '${n}' does not exist.`);continue}s&&i&&s.isVector2&&i.isVector2||s&&i&&s.isVector3&&i.isVector3||s&&i&&s.isMatrix3&&i.isMatrix3?s.copy(i):this[n]=i}}toJSON(t){let n=t===void 0||typeof t=="string";if(!n&&t.textures[this.uuid]!==void 0)return t.textures[this.uuid];let i={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(t).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,mipmapsAutoUpdate:this.mipmapsAutoUpdate,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(i.userData=this.userData),n||(t.textures[this.uuid]=i),i}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(t){if(this.mapping!==H0)return t;if(t.applyMatrix3(this.matrix),t.x<0||t.x>1)switch(this.wrapS){case Cr:t.x=t.x-Math.floor(t.x);break;case hs:t.x=t.x<0?0:1;break;case bf:Math.abs(Math.floor(t.x)%2)===1?t.x=Math.ceil(t.x)-t.x:t.x=t.x-Math.floor(t.x);break}if(t.y<0||t.y>1)switch(this.wrapT){case Cr:t.y=t.y-Math.floor(t.y);break;case hs:t.y=t.y<0?0:1;break;case bf:Math.abs(Math.floor(t.y)%2)===1?t.y=Math.ceil(t.y)-t.y:t.y=t.y-Math.floor(t.y);break}return this.flipY&&(t.y=1-t.y),t}set needsUpdate(t){t===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(t){t===!0&&this.pmremVersion++}};kn.DEFAULT_IMAGE=null;kn.DEFAULT_MAPPING=H0;kn.DEFAULT_ANISOTROPY=1;ov=class ov{constructor(t=0,n=0,i=0,s=1){this.x=t,this.y=n,this.z=i,this.w=s}get width(){return this.z}set width(t){this.z=t}get height(){return this.w}set height(t){this.w=t}set(t,n,i,s){return this.x=t,this.y=n,this.z=i,this.w=s,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this.w=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setW(t){return this.w=t,this}setComponent(t,n){switch(t){case 0:this.x=n;break;case 1:this.y=n;break;case 2:this.z=n;break;case 3:this.w=n;break;default:throw new Error("THREE.Vector4: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("THREE.Vector4: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this.w=t.w!==void 0?t.w:1,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this.w+=t.w,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this.w+=t,this}addVectors(t,n){return this.x=t.x+n.x,this.y=t.y+n.y,this.z=t.z+n.z,this.w=t.w+n.w,this}addScaledVector(t,n){return this.x+=t.x*n,this.y+=t.y*n,this.z+=t.z*n,this.w+=t.w*n,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this.w-=t.w,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this.w-=t,this}subVectors(t,n){return this.x=t.x-n.x,this.y=t.y-n.y,this.z=t.z-n.z,this.w=t.w-n.w,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this.w*=t.w,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this.w*=t,this}applyMatrix4(t){let n=this.x,i=this.y,s=this.z,a=this.w,r=t.elements;return this.x=r[0]*n+r[4]*i+r[8]*s+r[12]*a,this.y=r[1]*n+r[5]*i+r[9]*s+r[13]*a,this.z=r[2]*n+r[6]*i+r[10]*s+r[14]*a,this.w=r[3]*n+r[7]*i+r[11]*s+r[15]*a,this}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this.w/=t.w,this}divideScalar(t){return this.multiplyScalar(1/t)}setAxisAngleFromQuaternion(t){this.w=2*Math.acos(t.w);let n=Math.sqrt(1-t.w*t.w);return n<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=t.x/n,this.y=t.y/n,this.z=t.z/n),this}setAxisAngleFromRotationMatrix(t){let n,i,s,a,l=t.elements,c=l[0],f=l[4],p=l[8],h=l[1],d=l[5],_=l[9],b=l[2],g=l[6],u=l[10];if(Math.abs(f-h)<.01&&Math.abs(p-b)<.01&&Math.abs(_-g)<.01){if(Math.abs(f+h)<.1&&Math.abs(p+b)<.1&&Math.abs(_+g)<.1&&Math.abs(c+d+u-3)<.1)return this.set(1,0,0,0),this;n=Math.PI;let y=(c+1)/2,x=(d+1)/2,E=(u+1)/2,w=(f+h)/4,v=(p+b)/4,M=(_+g)/4;return y>x&&y>E?y<.01?(i=0,s=.707106781,a=.707106781):(i=Math.sqrt(y),s=w/i,a=v/i):x>E?x<.01?(i=.707106781,s=0,a=.707106781):(s=Math.sqrt(x),i=w/s,a=M/s):E<.01?(i=.707106781,s=.707106781,a=0):(a=Math.sqrt(E),i=v/a,s=M/a),this.set(i,s,a,n),this}let m=Math.sqrt((g-_)*(g-_)+(p-b)*(p-b)+(h-f)*(h-f));return Math.abs(m)<.001&&(m=1),this.x=(g-_)/m,this.y=(p-b)/m,this.z=(h-f)/m,this.w=Math.acos((c+d+u-1)/2),this}setFromMatrixPosition(t){let n=t.elements;return this.x=n[12],this.y=n[13],this.z=n[14],this.w=n[15],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this.w=Math.min(this.w,t.w),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this.w=Math.max(this.w,t.w),this}clamp(t,n){return this.x=oe(this.x,t.x,n.x),this.y=oe(this.y,t.y,n.y),this.z=oe(this.z,t.z,n.z),this.w=oe(this.w,t.w,n.w),this}clampScalar(t,n){return this.x=oe(this.x,t,n),this.y=oe(this.y,t,n),this.z=oe(this.z,t,n),this.w=oe(this.w,t,n),this}clampLength(t,n){let i=this.length();return this.divideScalar(i||1).multiplyScalar(oe(i,t,n))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z+this.w*t.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,n){return this.x+=(t.x-this.x)*n,this.y+=(t.y-this.y)*n,this.z+=(t.z-this.z)*n,this.w+=(t.w-this.w)*n,this}lerpVectors(t,n,i){return this.x=t.x+(n.x-t.x)*i,this.y=t.y+(n.y-t.y)*i,this.z=t.z+(n.z-t.z)*i,this.w=t.w+(n.w-t.w)*i,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z&&t.w===this.w}fromArray(t,n=0){return this.x=t[n],this.y=t[n+1],this.z=t[n+2],this.w=t[n+3],this}toArray(t=[],n=0){return t[n]=this.x,t[n+1]=this.y,t[n+2]=this.z,t[n+3]=this.w,t}fromBufferAttribute(t,n){return this.x=t.getX(n),this.y=t.getY(n),this.z=t.getZ(n),this.w=t.getW(n),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}};ov.prototype.isVector4=!0;He=ov,Tf=class extends ds{constructor(t=1,n=1,i={}){super(),i=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:Vn,depthBuffer:!0,stencilBuffer:!1,resolveColorBuffer:!0,resolveDepthBuffer:!0,resolveStencilBuffer:!0,storeMultisampledColorBuffer:!0,storeMultisampledDepthBuffer:!0,storeMultisampledStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1,useArrayDepthTexture:!1},i),this.isRenderTarget=!0,this.width=t,this.height=n,this.depth=i.depth,this.scissor=new He(0,0,t,n),this.scissorTest=!1,this.viewport=new He(0,0,t,n),this.textures=[];let s=i.count;for(let a=0;a<s;a++)this.textures[a]=new kn({width:t,height:n,depth:i.depth}),this.textures[a].isRenderTargetTexture=!0,this.textures[a].renderTarget=this;this._setTextureOptions(i),this.depthBuffer=i.depthBuffer,this.stencilBuffer=i.stencilBuffer,this.resolveColorBuffer=i.resolveColorBuffer,this.resolveDepthBuffer=i.resolveDepthBuffer,this.resolveStencilBuffer=i.resolveStencilBuffer,this.storeMultisampledColorBuffer=i.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=i.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=i.storeMultisampledStencilBuffer,this._depthTexture=null,this.depthTexture=i.depthTexture,this.samples=i.samples,this.multiview=i.multiview,this.useArrayDepthTexture=i.useArrayDepthTexture}_setTextureOptions(t={}){let n={minFilter:Vn,generateMipmaps:!1,flipY:!1,internalFormat:null};t.mapping!==void 0&&(n.mapping=t.mapping),t.wrapS!==void 0&&(n.wrapS=t.wrapS),t.wrapT!==void 0&&(n.wrapT=t.wrapT),t.wrapR!==void 0&&(n.wrapR=t.wrapR),t.magFilter!==void 0&&(n.magFilter=t.magFilter),t.minFilter!==void 0&&(n.minFilter=t.minFilter),t.format!==void 0&&(n.format=t.format),t.type!==void 0&&(n.type=t.type),t.anisotropy!==void 0&&(n.anisotropy=t.anisotropy),t.colorSpace!==void 0&&(n.colorSpace=t.colorSpace),t.flipY!==void 0&&(n.flipY=t.flipY),t.generateMipmaps!==void 0&&(n.generateMipmaps=t.generateMipmaps),t.mipmapsAutoUpdate!==void 0&&(n.mipmapsAutoUpdate=t.mipmapsAutoUpdate),t.internalFormat!==void 0&&(n.internalFormat=t.internalFormat);for(let i=0;i<this.textures.length;i++)this.textures[i].setValues(n)}get texture(){return this.textures[0]}set texture(t){this.textures[0]=t}set depthTexture(t){this._depthTexture!==null&&this._depthTexture.renderTarget===this&&(this._depthTexture.renderTarget=null),t!==null&&t.renderTarget===null&&(t.renderTarget=this),this._depthTexture=t}get depthTexture(){return this._depthTexture}setSize(t,n,i=1){if(this.width!==t||this.height!==n||this.depth!==i){this.width=t,this.height=n,this.depth=i;for(let s=0,a=this.textures.length;s<a;s++)this.textures[s].image.width=t,this.textures[s].image.height=n,this.textures[s].image.depth=i,this.textures[s].isData3DTexture!==!0&&(this.textures[s].isArrayTexture=this.textures[s].image.depth>1);this.dispose()}this.viewport.set(0,0,t,n),this.scissor.set(0,0,t,n)}clone(){return new this.constructor().copy(this)}copy(t){this.width=t.width,this.height=t.height,this.depth=t.depth,this.scissor.copy(t.scissor),this.scissorTest=t.scissorTest,this.viewport.copy(t.viewport),this.textures.length=0;for(let n=0,i=t.textures.length;n<i;n++){this.textures[n]=t.textures[n].clone(),this.textures[n].isRenderTargetTexture=!0,this.textures[n].renderTarget=this;let s=Object.assign({},t.textures[n].image);this.textures[n].source=new $o(s)}if(this.depthBuffer=t.depthBuffer,this.stencilBuffer=t.stencilBuffer,this.resolveColorBuffer=t.resolveColorBuffer,this.resolveDepthBuffer=t.resolveDepthBuffer,this.resolveStencilBuffer=t.resolveStencilBuffer,this.storeMultisampledColorBuffer=t.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=t.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=t.storeMultisampledStencilBuffer,t.depthTexture!==null)if(t.depthTexture.renderTarget===t){let n=t.depthTexture.clone();n.renderTarget=null,this.depthTexture=n}else this.depthTexture=t.depthTexture;else this.depthTexture=null;return this.samples=t.samples,this.multiview=t.multiview,this.useArrayDepthTexture=t.useArrayDepthTexture,this}dispose(){this.dispatchEvent({type:"dispose"})}},vi=class extends Tf{constructor(t=1,n=1,i={}){super(t,n,i),this.isWebGLRenderTarget=!0}},Tc=class extends kn{constructor(t=null,n=1,i=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:t,width:n,height:i,depth:s},this.magFilter=hn,this.minFilter=hn,this.wrapR=hs,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}copy(t){return super.copy(t),this.wrapR=t.wrapR,this}addLayerUpdate(t){this.layerUpdates.add(t)}clearLayerUpdates(){this.layerUpdates.clear()}},wf=class extends kn{constructor(t=null,n=1,i=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:t,width:n,height:i,depth:s},this.magFilter=hn,this.minFilter=hn,this.wrapR=hs,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}copy(t){return super.copy(t),this.wrapR=t.wrapR,this}},Xf=class Xf{constructor(t,n,i,s,a,r,o,l,c,f,p,h,d,_,b,g){this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],t!==void 0&&this.set(t,n,i,s,a,r,o,l,c,f,p,h,d,_,b,g)}set(t,n,i,s,a,r,o,l,c,f,p,h,d,_,b,g){let u=this.elements;return u[0]=t,u[4]=n,u[8]=i,u[12]=s,u[1]=a,u[5]=r,u[9]=o,u[13]=l,u[2]=c,u[6]=f,u[10]=p,u[14]=h,u[3]=d,u[7]=_,u[11]=b,u[15]=g,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new Xf().fromArray(this.elements)}copy(t){let n=this.elements,i=t.elements;return n[0]=i[0],n[1]=i[1],n[2]=i[2],n[3]=i[3],n[4]=i[4],n[5]=i[5],n[6]=i[6],n[7]=i[7],n[8]=i[8],n[9]=i[9],n[10]=i[10],n[11]=i[11],n[12]=i[12],n[13]=i[13],n[14]=i[14],n[15]=i[15],this}copyPosition(t){let n=this.elements,i=t.elements;return n[12]=i[12],n[13]=i[13],n[14]=i[14],this}setFromMatrix3(t){let n=t.elements;return this.set(n[0],n[3],n[6],0,n[1],n[4],n[7],0,n[2],n[5],n[8],0,0,0,0,1),this}extractBasis(t,n,i){return this.determinantAffine()===0?(t.set(1,0,0),n.set(0,1,0),i.set(0,0,1),this):(t.setFromMatrixColumn(this,0),n.setFromMatrixColumn(this,1),i.setFromMatrixColumn(this,2),this)}makeBasis(t,n,i){return this.set(t.x,n.x,i.x,0,t.y,n.y,i.y,0,t.z,n.z,i.z,0,0,0,0,1),this}extractRotation(t){if(t.determinantAffine()===0)return this.identity();let n=this.elements,i=t.elements,s=1/Fo.setFromMatrixColumn(t,0).length(),a=1/Fo.setFromMatrixColumn(t,1).length(),r=1/Fo.setFromMatrixColumn(t,2).length();return n[0]=i[0]*s,n[1]=i[1]*s,n[2]=i[2]*s,n[3]=0,n[4]=i[4]*a,n[5]=i[5]*a,n[6]=i[6]*a,n[7]=0,n[8]=i[8]*r,n[9]=i[9]*r,n[10]=i[10]*r,n[11]=0,n[12]=0,n[13]=0,n[14]=0,n[15]=1,this}makeRotationFromEuler(t){let n=this.elements,i=t.x,s=t.y,a=t.z,r=Math.cos(i),o=Math.sin(i),l=Math.cos(s),c=Math.sin(s),f=Math.cos(a),p=Math.sin(a);if(t.order==="XYZ"){let h=r*f,d=r*p,_=o*f,b=o*p;n[0]=l*f,n[4]=-l*p,n[8]=c,n[1]=d+_*c,n[5]=h-b*c,n[9]=-o*l,n[2]=b-h*c,n[6]=_+d*c,n[10]=r*l}else if(t.order==="YXZ"){let h=l*f,d=l*p,_=c*f,b=c*p;n[0]=h+b*o,n[4]=_*o-d,n[8]=r*c,n[1]=r*p,n[5]=r*f,n[9]=-o,n[2]=d*o-_,n[6]=b+h*o,n[10]=r*l}else if(t.order==="ZXY"){let h=l*f,d=l*p,_=c*f,b=c*p;n[0]=h-b*o,n[4]=-r*p,n[8]=_+d*o,n[1]=d+_*o,n[5]=r*f,n[9]=b-h*o,n[2]=-r*c,n[6]=o,n[10]=r*l}else if(t.order==="ZYX"){let h=r*f,d=r*p,_=o*f,b=o*p;n[0]=l*f,n[4]=_*c-d,n[8]=h*c+b,n[1]=l*p,n[5]=b*c+h,n[9]=d*c-_,n[2]=-c,n[6]=o*l,n[10]=r*l}else if(t.order==="YZX"){let h=r*l,d=r*c,_=o*l,b=o*c;n[0]=l*f,n[4]=b-h*p,n[8]=_*p+d,n[1]=p,n[5]=r*f,n[9]=-o*f,n[2]=-c*f,n[6]=d*p+_,n[10]=h-b*p}else if(t.order==="XZY"){let h=r*l,d=r*c,_=o*l,b=o*c;n[0]=l*f,n[4]=-p,n[8]=c*f,n[1]=h*p+b,n[5]=r*f,n[9]=d*p-_,n[2]=_*p-d,n[6]=o*f,n[10]=b*p+h}return n[3]=0,n[7]=0,n[11]=0,n[12]=0,n[13]=0,n[14]=0,n[15]=1,this}makeRotationFromQuaternion(t){return this.compose(vC,t,_C)}lookAt(t,n,i){let s=this.elements;return di.subVectors(t,n),di.lengthSq()===0&&(di.z=1),di.normalize(),Ia.crossVectors(i,di),Ia.lengthSq()===0&&(Math.abs(i.z)===1?di.x+=1e-4:di.z+=1e-4,di.normalize(),Ia.crossVectors(i,di)),Ia.normalize(),Wh.crossVectors(di,Ia),s[0]=Ia.x,s[4]=Wh.x,s[8]=di.x,s[1]=Ia.y,s[5]=Wh.y,s[9]=di.y,s[2]=Ia.z,s[6]=Wh.z,s[10]=di.z,this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,n){let i=t.elements,s=n.elements,a=this.elements,r=i[0],o=i[4],l=i[8],c=i[12],f=i[1],p=i[5],h=i[9],d=i[13],_=i[2],b=i[6],g=i[10],u=i[14],m=i[3],y=i[7],x=i[11],E=i[15],w=s[0],v=s[4],M=s[8],N=s[12],R=s[1],D=s[5],O=s[9],H=s[13],U=s[2],W=s[6],Y=s[10],k=s[14],st=s[3],q=s[7],et=s[11],nt=s[15];return a[0]=r*w+o*R+l*U+c*st,a[4]=r*v+o*D+l*W+c*q,a[8]=r*M+o*O+l*Y+c*et,a[12]=r*N+o*H+l*k+c*nt,a[1]=f*w+p*R+h*U+d*st,a[5]=f*v+p*D+h*W+d*q,a[9]=f*M+p*O+h*Y+d*et,a[13]=f*N+p*H+h*k+d*nt,a[2]=_*w+b*R+g*U+u*st,a[6]=_*v+b*D+g*W+u*q,a[10]=_*M+b*O+g*Y+u*et,a[14]=_*N+b*H+g*k+u*nt,a[3]=m*w+y*R+x*U+E*st,a[7]=m*v+y*D+x*W+E*q,a[11]=m*M+y*O+x*Y+E*et,a[15]=m*N+y*H+x*k+E*nt,this}multiplyScalar(t){let n=this.elements;return n[0]*=t,n[4]*=t,n[8]*=t,n[12]*=t,n[1]*=t,n[5]*=t,n[9]*=t,n[13]*=t,n[2]*=t,n[6]*=t,n[10]*=t,n[14]*=t,n[3]*=t,n[7]*=t,n[11]*=t,n[15]*=t,this}determinant(){let t=this.elements,n=t[0],i=t[4],s=t[8],a=t[12],r=t[1],o=t[5],l=t[9],c=t[13],f=t[2],p=t[6],h=t[10],d=t[14],_=t[3],b=t[7],g=t[11],u=t[15],m=l*d-c*h,y=o*d-c*p,x=o*h-l*p,E=r*d-c*f,w=r*h-l*f,v=r*p-o*f;return n*(b*m-g*y+u*x)-i*(_*m-g*E+u*w)+s*(_*y-b*E+u*v)-a*(_*x-b*w+g*v)}determinantAffine(){let t=this.elements,n=t[0],i=t[4],s=t[8],a=t[1],r=t[5],o=t[9],l=t[2],c=t[6],f=t[10];return n*(r*f-o*c)-i*(a*f-o*l)+s*(a*c-r*l)}transpose(){let t=this.elements,n;return n=t[1],t[1]=t[4],t[4]=n,n=t[2],t[2]=t[8],t[8]=n,n=t[6],t[6]=t[9],t[9]=n,n=t[3],t[3]=t[12],t[12]=n,n=t[7],t[7]=t[13],t[13]=n,n=t[11],t[11]=t[14],t[14]=n,this}setPosition(t,n,i){let s=this.elements;return t.isVector3?(s[12]=t.x,s[13]=t.y,s[14]=t.z):(s[12]=t,s[13]=n,s[14]=i),this}invert(){let t=this.elements,n=t[0],i=t[1],s=t[2],a=t[3],r=t[4],o=t[5],l=t[6],c=t[7],f=t[8],p=t[9],h=t[10],d=t[11],_=t[12],b=t[13],g=t[14],u=t[15],m=n*o-i*r,y=n*l-s*r,x=n*c-a*r,E=i*l-s*o,w=i*c-a*o,v=s*c-a*l,M=f*b-p*_,N=f*g-h*_,R=f*u-d*_,D=p*g-h*b,O=p*u-d*b,H=h*u-d*g,U=m*H-y*O+x*D+E*R-w*N+v*M;if(U===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let W=1/U;return t[0]=(o*H-l*O+c*D)*W,t[1]=(s*O-i*H-a*D)*W,t[2]=(b*v-g*w+u*E)*W,t[3]=(h*w-p*v-d*E)*W,t[4]=(l*R-r*H-c*N)*W,t[5]=(n*H-s*R+a*N)*W,t[6]=(g*x-_*v-u*y)*W,t[7]=(f*v-h*x+d*y)*W,t[8]=(r*O-o*R+c*M)*W,t[9]=(i*R-n*O-a*M)*W,t[10]=(_*w-b*x+u*m)*W,t[11]=(p*x-f*w-d*m)*W,t[12]=(o*N-r*D-l*M)*W,t[13]=(n*D-i*N+s*M)*W,t[14]=(b*y-_*E-g*m)*W,t[15]=(f*E-p*y+h*m)*W,this}scale(t){let n=this.elements,i=t.x,s=t.y,a=t.z;return n[0]*=i,n[4]*=s,n[8]*=a,n[1]*=i,n[5]*=s,n[9]*=a,n[2]*=i,n[6]*=s,n[10]*=a,n[3]*=i,n[7]*=s,n[11]*=a,this}getMaxScaleOnAxis(){let t=this.elements,n=t[0]*t[0]+t[1]*t[1]+t[2]*t[2],i=t[4]*t[4]+t[5]*t[5]+t[6]*t[6],s=t[8]*t[8]+t[9]*t[9]+t[10]*t[10];return Math.sqrt(Math.max(n,i,s))}makeTranslation(t,n,i){return t.isVector3?this.set(1,0,0,t.x,0,1,0,t.y,0,0,1,t.z,0,0,0,1):this.set(1,0,0,t,0,1,0,n,0,0,1,i,0,0,0,1),this}makeRotationX(t){let n=Math.cos(t),i=Math.sin(t);return this.set(1,0,0,0,0,n,-i,0,0,i,n,0,0,0,0,1),this}makeRotationY(t){let n=Math.cos(t),i=Math.sin(t);return this.set(n,0,i,0,0,1,0,0,-i,0,n,0,0,0,0,1),this}makeRotationZ(t){let n=Math.cos(t),i=Math.sin(t);return this.set(n,-i,0,0,i,n,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(t,n){let i=Math.cos(n),s=Math.sin(n),a=1-i,r=t.x,o=t.y,l=t.z,c=a*r,f=a*o;return this.set(c*r+i,c*o-s*l,c*l+s*o,0,c*o+s*l,f*o+i,f*l-s*r,0,c*l-s*o,f*l+s*r,a*l*l+i,0,0,0,0,1),this}makeScale(t,n,i){return this.set(t,0,0,0,0,n,0,0,0,0,i,0,0,0,0,1),this}makeShear(t,n,i,s,a,r){return this.set(1,i,a,0,t,1,r,0,n,s,1,0,0,0,0,1),this}compose(t,n,i){let s=this.elements,a=n._x,r=n._y,o=n._z,l=n._w,c=a+a,f=r+r,p=o+o,h=a*c,d=a*f,_=a*p,b=r*f,g=r*p,u=o*p,m=l*c,y=l*f,x=l*p,E=i.x,w=i.y,v=i.z;return s[0]=(1-(b+u))*E,s[1]=(d+x)*E,s[2]=(_-y)*E,s[3]=0,s[4]=(d-x)*w,s[5]=(1-(h+u))*w,s[6]=(g+m)*w,s[7]=0,s[8]=(_+y)*v,s[9]=(g-m)*v,s[10]=(1-(h+b))*v,s[11]=0,s[12]=t.x,s[13]=t.y,s[14]=t.z,s[15]=1,this}decompose(t,n,i){let s=this.elements;t.x=s[12],t.y=s[13],t.z=s[14];let a=this.determinantAffine();if(a===0)return i.set(1,1,1),n.identity(),this;let r=Fo.set(s[0],s[1],s[2]).length(),o=Fo.set(s[4],s[5],s[6]).length(),l=Fo.set(s[8],s[9],s[10]).length();a<0&&(r=-r),Gi.copy(this);let c=1/r,f=1/o,p=1/l;return Gi.elements[0]*=c,Gi.elements[1]*=c,Gi.elements[2]*=c,Gi.elements[4]*=f,Gi.elements[5]*=f,Gi.elements[6]*=f,Gi.elements[8]*=p,Gi.elements[9]*=p,Gi.elements[10]*=p,n.setFromRotationMatrix(Gi),i.x=r,i.y=o,i.z=l,this}makePerspective(t,n,i,s,a,r,o=Di,l=!1){let c=this.elements,f=2*a/(n-t),p=2*a/(i-s),h=(n+t)/(n-t),d=(i+s)/(i-s),_,b;if(l)_=a/(r-a),b=r*a/(r-a);else if(o===Di)_=-(r+a)/(r-a),b=-2*r*a/(r-a);else if(o===Qo)_=-r/(r-a),b=-r*a/(r-a);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+o);return c[0]=f,c[4]=0,c[8]=h,c[12]=0,c[1]=0,c[5]=p,c[9]=d,c[13]=0,c[2]=0,c[6]=0,c[10]=_,c[14]=b,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(t,n,i,s,a,r,o=Di,l=!1){let c=this.elements,f=2/(n-t),p=2/(i-s),h=-(n+t)/(n-t),d=-(i+s)/(i-s),_,b;if(l)_=1/(r-a),b=r/(r-a);else if(o===Di)_=-2/(r-a),b=-(r+a)/(r-a);else if(o===Qo)_=-1/(r-a),b=-a/(r-a);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+o);return c[0]=f,c[4]=0,c[8]=0,c[12]=h,c[1]=0,c[5]=p,c[9]=0,c[13]=d,c[2]=0,c[6]=0,c[10]=_,c[14]=b,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(t){let n=this.elements,i=t.elements;for(let s=0;s<16;s++)if(n[s]!==i[s])return!1;return!0}fromArray(t,n=0){for(let i=0;i<16;i++)this.elements[i]=t[i+n];return this}toArray(t=[],n=0){let i=this.elements;return t[n]=i[0],t[n+1]=i[1],t[n+2]=i[2],t[n+3]=i[3],t[n+4]=i[4],t[n+5]=i[5],t[n+6]=i[6],t[n+7]=i[7],t[n+8]=i[8],t[n+9]=i[9],t[n+10]=i[10],t[n+11]=i[11],t[n+12]=i[12],t[n+13]=i[13],t[n+14]=i[14],t[n+15]=i[15],t}};Xf.prototype.isMatrix4=!0;Ie=Xf,Fo=new G,Gi=new Ie,vC=new G(0,0,0),_C=new G(1,1,1),Ia=new G,Wh=new G,di=new G,xM=new Ie,yM=new ps,Ys=class e{constructor(t=0,n=0,i=0,s=e.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=n,this._z=i,this._order=s}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get order(){return this._order}set order(t){this._order=t,this._onChangeCallback()}set(t,n,i,s=this._order){return this._x=t,this._y=n,this._z=i,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(t){return this._x=t._x,this._y=t._y,this._z=t._z,this._order=t._order,this._onChangeCallback(),this}setFromRotationMatrix(t,n=this._order,i=!0){let s=t.elements,a=s[0],r=s[4],o=s[8],l=s[1],c=s[5],f=s[9],p=s[2],h=s[6],d=s[10];switch(n){case"XYZ":this._y=Math.asin(oe(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(-f,d),this._z=Math.atan2(-r,a)):(this._x=Math.atan2(h,c),this._z=0);break;case"YXZ":this._x=Math.asin(-oe(f,-1,1)),Math.abs(f)<.9999999?(this._y=Math.atan2(o,d),this._z=Math.atan2(l,c)):(this._y=Math.atan2(-p,a),this._z=0);break;case"ZXY":this._x=Math.asin(oe(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(-p,d),this._z=Math.atan2(-r,c)):(this._y=0,this._z=Math.atan2(l,a));break;case"ZYX":this._y=Math.asin(-oe(p,-1,1)),Math.abs(p)<.9999999?(this._x=Math.atan2(h,d),this._z=Math.atan2(l,a)):(this._x=0,this._z=Math.atan2(-r,c));break;case"YZX":this._z=Math.asin(oe(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-f,c),this._y=Math.atan2(-p,a)):(this._x=0,this._y=Math.atan2(o,d));break;case"XZY":this._z=Math.asin(-oe(r,-1,1)),Math.abs(r)<.9999999?(this._x=Math.atan2(h,c),this._y=Math.atan2(o,a)):(this._x=Math.atan2(-f,d),this._y=0);break;default:zt("Euler: .setFromRotationMatrix() encountered an unknown order: "+n)}return this._order=n,i===!0&&this._onChangeCallback(),this}setFromQuaternion(t,n,i){return xM.makeRotationFromQuaternion(t),this.setFromRotationMatrix(xM,n,i)}setFromVector3(t,n=this._order){return this.set(t.x,t.y,t.z,n)}reorder(t){return yM.setFromEuler(this),this.setFromQuaternion(yM,t)}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._order===this._order}fromArray(t){return this._x=t[0],this._y=t[1],this._z=t[2],t[3]!==void 0&&(this._order=t[3]),this._onChangeCallback(),this}toArray(t=[],n=0){return t[n]=this._x,t[n+1]=this._y,t[n+2]=this._z,t[n+3]=this._order,t}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};Ys.DEFAULT_ORDER="XYZ";tl=class{constructor(){this.mask=1}set(t){this.mask=(1<<t|0)>>>0}enable(t){this.mask|=1<<t|0}enableAll(){this.mask=-1}toggle(t){this.mask^=1<<t|0}disable(t){this.mask&=~(1<<t|0)}disableAll(){this.mask=0}test(t){return(this.mask&t.mask)!==0}isEnabled(t){return(this.mask&(1<<t|0))!==0}},xC=0,bM=new G,Bo=new ps,Hs=new Ie,qh=new G,vc=new G,yC=new G,bC=new ps,SM=new G(1,0,0),MM=new G(0,1,0),EM=new G(0,0,1),TM={type:"added"},SC={type:"removed"},zo={type:"childadded",child:null},i0={type:"childremoved",child:null},Cn=class e extends ds{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:xC++}),this.uuid=Kc(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=e.DEFAULT_UP.clone();let t=new G,n=new Ys,i=new ps,s=new G(1,1,1);function a(){i.setFromEuler(n,!1)}function r(){n.setFromQuaternion(i,void 0,!1)}n._onChange(a),i._onChange(r),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:n},quaternion:{configurable:!0,enumerable:!0,value:i},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new Ie},normalMatrix:{value:new Vt}}),this.matrix=new Ie,this.matrixWorld=new Ie,this.matrixAutoUpdate=e.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=e.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new tl,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(t){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(t),this.matrix.decompose(this.position,this.quaternion,this.scale),this.pivot!==null&&this.position.copy(this.pivot).applyMatrix4(this.matrix).sub(this.pivot)}applyQuaternion(t){return this.quaternion.premultiply(t),this}setRotationFromAxisAngle(t,n){this.quaternion.setFromAxisAngle(t,n)}setRotationFromEuler(t){this.quaternion.setFromEuler(t,!0)}setRotationFromMatrix(t){this.quaternion.setFromRotationMatrix(t)}setRotationFromQuaternion(t){this.quaternion.copy(t)}rotateOnAxis(t,n){return Bo.setFromAxisAngle(t,n),this.quaternion.multiply(Bo),this}rotateOnWorldAxis(t,n){return Bo.setFromAxisAngle(t,n),this.quaternion.premultiply(Bo),this}rotateX(t){return this.rotateOnAxis(SM,t)}rotateY(t){return this.rotateOnAxis(MM,t)}rotateZ(t){return this.rotateOnAxis(EM,t)}translateOnAxis(t,n){return bM.copy(t).applyQuaternion(this.quaternion),this.position.add(bM.multiplyScalar(n)),this}translateX(t){return this.translateOnAxis(SM,t)}translateY(t){return this.translateOnAxis(MM,t)}translateZ(t){return this.translateOnAxis(EM,t)}localToWorld(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(this.matrixWorld)}worldToLocal(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(Hs.copy(this.matrixWorld).invert())}lookAt(t,n,i){t.isVector3?qh.copy(t):qh.set(t,n,i);let s=this.parent;this.updateWorldMatrix(!0,!1),vc.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?Hs.lookAt(vc,qh,this.up):Hs.lookAt(qh,vc,this.up),this.quaternion.setFromRotationMatrix(Hs),s&&(Hs.extractRotation(s.matrixWorld),Bo.setFromRotationMatrix(Hs),this.quaternion.premultiply(Bo.invert()))}add(t){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.add(arguments[n]);return this}return t===this?(Gt("Object3D.add: object can't be added as a child of itself.",t),this):(t&&t.isObject3D?(t.removeFromParent(),t.parent=this,this.children.push(t),t.dispatchEvent(TM),zo.child=t,this.dispatchEvent(zo),zo.child=null):Gt("Object3D.add: object not an instance of THREE.Object3D.",t),this)}remove(t){if(arguments.length>1){for(let i=0;i<arguments.length;i++)this.remove(arguments[i]);return this}let n=this.children.indexOf(t);return n!==-1&&(t.parent=null,this.children.splice(n,1),t.dispatchEvent(SC),i0.child=t,this.dispatchEvent(i0),i0.child=null),this}removeFromParent(){let t=this.parent;return t!==null&&t.remove(this),this}clear(){return this.remove(...this.children)}attach(t){return this.updateWorldMatrix(!0,!1),Hs.copy(this.matrixWorld).invert(),t.parent!==null&&(t.parent.updateWorldMatrix(!0,!1),Hs.multiply(t.parent.matrixWorld)),t.applyMatrix4(Hs),t.removeFromParent(),t.parent=this,this.children.push(t),t.updateWorldMatrix(!1,!0),t.dispatchEvent(TM),zo.child=t,this.dispatchEvent(zo),zo.child=null,this}getObjectById(t){return this.getObjectByProperty("id",t)}getObjectByName(t){return this.getObjectByProperty("name",t)}getObjectByProperty(t,n){if(this[t]===n)return this;for(let i=0,s=this.children.length;i<s;i++){let r=this.children[i].getObjectByProperty(t,n);if(r!==void 0)return r}}getObjectsByProperty(t,n,i=[]){this[t]===n&&i.push(this);let s=this.children;for(let a=0,r=s.length;a<r;a++)s[a].getObjectsByProperty(t,n,i);return i}getWorldPosition(t){return this.updateWorldMatrix(!0,!1),t.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(vc,t,yC),t}getWorldScale(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(vc,bC,t),t}getWorldDirection(t){this.updateWorldMatrix(!0,!1);let n=this.matrixWorld.elements;return t.set(n[8],n[9],n[10]).normalize()}raycast(){}intersectsFrustum(){return!0}traverse(t){t(this);let n=this.children;for(let i=0,s=n.length;i<s;i++)n[i].traverse(t)}traverseVisible(t){if(this.visible===!1)return;t(this);let n=this.children;for(let i=0,s=n.length;i<s;i++)n[i].traverseVisible(t)}traverseAncestors(t){let n=this.parent;n!==null&&(t(n),n.traverseAncestors(t))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);let t=this.pivot;if(t!==null){let n=t.x,i=t.y,s=t.z,a=this.matrix.elements;a[12]+=n-a[0]*n-a[4]*i-a[8]*s,a[13]+=i-a[1]*n-a[5]*i-a[9]*s,a[14]+=s-a[2]*n-a[6]*i-a[10]*s}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(t){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||t)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,t=!0);let n=this.children;for(let i=0,s=n.length;i<s;i++)n[i].updateMatrixWorld(t)}updateWorldMatrix(t,n,i=!1){let s=this.parent;if(t===!0&&s!==null&&s.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||i)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,i=!0),n===!0){let a=this.children;for(let r=0,o=a.length;r<o;r++)a[r].updateWorldMatrix(!1,!0,i)}}toJSON(t){let n=t===void 0||typeof t=="string",i={};n&&(t={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},i.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});let s={};s.uuid=this.uuid,s.type=this.type,s.name=this.name,s.castShadow=this.castShadow,s.receiveShadow=this.receiveShadow,s.visible=this.visible,s.frustumCulled=this.frustumCulled,s.renderOrder=this.renderOrder,s.static=this.static,s.matrixAutoUpdate=this.matrixAutoUpdate,Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.pivot!==null&&(s.pivot=this.pivot.toArray()),this.morphTargetDictionary!==void 0&&(s.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(s.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isInstancedMesh&&(s.type="InstancedMesh",s.count=this.count,s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.geometryInfo=this._geometryInfo.map(o=>({...o,boundingBox:o.boundingBox?o.boundingBox.toJSON():void 0,boundingSphere:o.boundingSphere?o.boundingSphere.toJSON():void 0})),s.instanceInfo=this._instanceInfo.map(o=>({...o})),s.availableInstanceIds=this._availableInstanceIds.slice(),s.availableGeometryIds=this._availableGeometryIds.slice(),s.nextIndexStart=this._nextIndexStart,s.nextVertexStart=this._nextVertexStart,s.geometryCount=this._geometryCount,s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.matricesTexture=this._matricesTexture.toJSON(t),s.indirectTexture=this._indirectTexture.toJSON(t),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(t)),this.boundingSphere!==null&&(s.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(s.boundingBox=this.boundingBox.toJSON()));function a(o,l){return o[l.uuid]===void 0&&(o[l.uuid]=l.toJSON(t)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(t).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(t).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=a(t.geometries,this.geometry);let o=this.geometry.parameters;if(o!==void 0&&o.shapes!==void 0){let l=o.shapes;if(Array.isArray(l))for(let c=0,f=l.length;c<f;c++){let p=l[c];a(t.shapes,p)}else a(t.shapes,l)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(a(t.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let o=[];for(let l=0,c=this.material.length;l<c;l++)o.push(a(t.materials,this.material[l]));s.material=o}else s.material=a(t.materials,this.material);if(this.children.length>0){s.children=[];for(let o=0;o<this.children.length;o++)s.children.push(this.children[o].toJSON(t).object)}if(this.animations.length>0){s.animations=[];for(let o=0;o<this.animations.length;o++){let l=this.animations[o];s.animations.push(a(t.animations,l))}}if(n){let o=r(t.geometries),l=r(t.materials),c=r(t.textures),f=r(t.images),p=r(t.shapes),h=r(t.skeletons),d=r(t.animations),_=r(t.nodes);o.length>0&&(i.geometries=o),l.length>0&&(i.materials=l),c.length>0&&(i.textures=c),f.length>0&&(i.images=f),p.length>0&&(i.shapes=p),h.length>0&&(i.skeletons=h),d.length>0&&(i.animations=d),_.length>0&&(i.nodes=_)}return i.object=s,i;function r(o){let l=[];for(let c in o){let f=o[c];delete f.metadata,l.push(f)}return l}}clone(t){return new this.constructor().copy(this,t)}copy(t,n=!0){if(this.name=t.name,this.up.copy(t.up),this.position.copy(t.position),this.rotation.order=t.rotation.order,this.quaternion.copy(t.quaternion),this.scale.copy(t.scale),this.pivot=t.pivot!==null?t.pivot.clone():null,this.matrix.copy(t.matrix),this.matrixWorld.copy(t.matrixWorld),this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrixWorldAutoUpdate=t.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=t.matrixWorldNeedsUpdate,this.layers.mask=t.layers.mask,this.visible=t.visible,this.castShadow=t.castShadow,this.receiveShadow=t.receiveShadow,this.frustumCulled=t.frustumCulled,this.renderOrder=t.renderOrder,this.static=t.static,this.animations=t.animations.slice(),this.userData=JSON.parse(JSON.stringify(t.userData)),n===!0)for(let i=0;i<t.children.length;i++){let s=t.children[i];this.add(s.clone())}return this}dispose(){this.dispatchEvent({type:"dispose"})}};Cn.DEFAULT_UP=new G(0,1,0);Cn.DEFAULT_MATRIX_AUTO_UPDATE=!0;Cn.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;Gn=class extends Cn{constructor(){super(),this.isGroup=!0,this.type="Group"}},MC={type:"move"},el=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new Gn,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new Gn,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new G,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new G),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new Gn,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new G,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new G,this._grip.eventsEnabled=!1),this._grip}dispatchEvent(t){return this._targetRay!==null&&this._targetRay.dispatchEvent(t),this._grip!==null&&this._grip.dispatchEvent(t),this._hand!==null&&this._hand.dispatchEvent(t),this}connect(t){if(t&&t.hand){let n=this._hand;if(n)for(let i of t.hand.values())this._getHandJoint(n,i)}return this.dispatchEvent({type:"connected",data:t}),this}disconnect(t){return this.dispatchEvent({type:"disconnected",data:t}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(t,n,i){let s=null,a=null,r=null,o=this._targetRay,l=this._grip,c=this._hand;if(t&&n.session.visibilityState!=="visible-blurred"){if(c&&t.hand){r=!0;for(let b of t.hand.values()){let g=n.getJointPose(b,i),u=this._getHandJoint(c,b);g!==null&&(u.matrix.fromArray(g.transform.matrix),u.matrix.decompose(u.position,u.quaternion,u.scale),u.matrixWorldNeedsUpdate=!0,u.jointRadius=g.radius),u.visible=g!==null}let f=c.joints["index-finger-tip"],p=c.joints["thumb-tip"],h=f.position.distanceTo(p.position),d=.02,_=.005;c.inputState.pinching&&h>d+_?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:t.handedness,target:this})):!c.inputState.pinching&&h<=d-_&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:t.handedness,target:this}))}else l!==null&&t.gripSpace&&(a=n.getPose(t.gripSpace,i),a!==null&&(l.matrix.fromArray(a.transform.matrix),l.matrix.decompose(l.position,l.quaternion,l.scale),l.matrixWorldNeedsUpdate=!0,a.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(a.linearVelocity)):l.hasLinearVelocity=!1,a.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(a.angularVelocity)):l.hasAngularVelocity=!1,l.eventsEnabled&&l.dispatchEvent({type:"gripUpdated",data:t,target:this})));o!==null&&(s=n.getPose(t.targetRaySpace,i),s===null&&a!==null&&(s=a),s!==null&&(o.matrix.fromArray(s.transform.matrix),o.matrix.decompose(o.position,o.quaternion,o.scale),o.matrixWorldNeedsUpdate=!0,s.linearVelocity?(o.hasLinearVelocity=!0,o.linearVelocity.copy(s.linearVelocity)):o.hasLinearVelocity=!1,s.angularVelocity?(o.hasAngularVelocity=!0,o.angularVelocity.copy(s.angularVelocity)):o.hasAngularVelocity=!1,this.dispatchEvent(MC)))}return o!==null&&(o.visible=s!==null),l!==null&&(l.visible=a!==null),c!==null&&(c.visible=r!==null),this}_getHandJoint(t,n){if(t.joints[n.jointName]===void 0){let i=new Gn;i.matrixAutoUpdate=!1,i.visible=!1,t.joints[n.jointName]=i,t.add(i)}return t.joints[n.jointName]}},M1={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},Pa={h:0,s:0,l:0},Yh={h:0,s:0,l:0};qt=class{constructor(t,n,i){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(t,n,i)}set(t,n,i){if(n===void 0&&i===void 0){let s=t;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(t,n,i);return this}setScalar(t){return this.r=t,this.g=t,this.b=t,this}setHex(t,n=mi){return t=Math.floor(t),this.r=(t>>16&255)/255,this.g=(t>>8&255)/255,this.b=(t&255)/255,re.colorSpaceToWorking(this,n),this}setRGB(t,n,i,s=re.workingColorSpace){return this.r=t,this.g=n,this.b=i,re.colorSpaceToWorking(this,s),this}setHSL(t,n,i,s=re.workingColorSpace){if(t=hC(t,1),n=oe(n,0,1),i=oe(i,0,1),n===0)this.r=this.g=this.b=i;else{let a=i<=.5?i*(1+n):i+n-i*n,r=2*i-a;this.r=s0(r,a,t+1/3),this.g=s0(r,a,t),this.b=s0(r,a,t-1/3)}return re.colorSpaceToWorking(this,s),this}setStyle(t,n=mi){function i(a){a!==void 0&&parseFloat(a)<1&&zt("Color: Alpha component of "+t+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(t)){let a,r=s[1],o=s[2];switch(r){case"rgb":case"rgba":if(a=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return i(a[4]),this.setRGB(Math.min(255,parseInt(a[1],10))/255,Math.min(255,parseInt(a[2],10))/255,Math.min(255,parseInt(a[3],10))/255,n);if(a=/^\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return i(a[4]),this.setRGB(Math.min(100,parseFloat(a[1]))/100,Math.min(100,parseFloat(a[2]))/100,Math.min(100,parseFloat(a[3]))/100,n);break;case"hsl":case"hsla":if(a=/^\s*([+-]?(?:\d+(?:\.\d+)?|\.\d+))\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return i(a[4]),this.setHSL(parseFloat(a[1])/360,parseFloat(a[2])/100,parseFloat(a[3])/100,n);break;default:zt("Color: Unknown color model "+t)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(t)){let a=s[1],r=a.length;if(r===3)return this.setRGB(parseInt(a.charAt(0),16)/15,parseInt(a.charAt(1),16)/15,parseInt(a.charAt(2),16)/15,n);if(r===6)return this.setHex(parseInt(a,16),n);zt("Color: Invalid hex color "+t)}else if(t&&t.length>0)return this.setColorName(t,n);return this}setColorName(t,n=mi){let i=M1[t.toLowerCase()];return i!==void 0?this.setHex(i,n):zt("Color: Unknown color "+t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(t){return this.r=t.r,this.g=t.g,this.b=t.b,this}copySRGBToLinear(t){return this.r=Ws(t.r),this.g=Ws(t.g),this.b=Ws(t.b),this}copyLinearToSRGB(t){return this.r=Ko(t.r),this.g=Ko(t.g),this.b=Ko(t.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(t=mi){return re.workingToColorSpace(An.copy(this),t),Math.round(oe(An.r*255,0,255))*65536+Math.round(oe(An.g*255,0,255))*256+Math.round(oe(An.b*255,0,255))}getHexString(t=mi){return("000000"+this.getHex(t).toString(16)).slice(-6)}getHSL(t,n=re.workingColorSpace){re.workingToColorSpace(An.copy(this),n);let i=An.r,s=An.g,a=An.b,r=Math.max(i,s,a),o=Math.min(i,s,a),l,c,f=(o+r)/2;if(o===r)l=0,c=0;else{let p=r-o;switch(c=f<=.5?p/(r+o):p/(2-r-o),r){case i:l=(s-a)/p+(s<a?6:0);break;case s:l=(a-i)/p+2;break;case a:l=(i-s)/p+4;break}l/=6}return t.h=l,t.s=c,t.l=f,t}getRGB(t,n=re.workingColorSpace){return re.workingToColorSpace(An.copy(this),n),t.r=An.r,t.g=An.g,t.b=An.b,t}getStyle(t=mi){re.workingToColorSpace(An.copy(this),t);let n=An.r,i=An.g,s=An.b;return t!==mi?`color(${t} ${n.toFixed(3)} ${i.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(n*255)},${Math.round(i*255)},${Math.round(s*255)})`}offsetHSL(t,n,i){return this.getHSL(Pa),this.setHSL(Pa.h+t,Pa.s+n,Pa.l+i)}add(t){return this.r+=t.r,this.g+=t.g,this.b+=t.b,this}addColors(t,n){return this.r=t.r+n.r,this.g=t.g+n.g,this.b=t.b+n.b,this}addScalar(t){return this.r+=t,this.g+=t,this.b+=t,this}sub(t){return this.r=Math.max(0,this.r-t.r),this.g=Math.max(0,this.g-t.g),this.b=Math.max(0,this.b-t.b),this}multiply(t){return this.r*=t.r,this.g*=t.g,this.b*=t.b,this}multiplyScalar(t){return this.r*=t,this.g*=t,this.b*=t,this}lerp(t,n){return this.r+=(t.r-this.r)*n,this.g+=(t.g-this.g)*n,this.b+=(t.b-this.b)*n,this}lerpColors(t,n,i){return this.r=t.r+(n.r-t.r)*i,this.g=t.g+(n.g-t.g)*i,this.b=t.b+(n.b-t.b)*i,this}lerpHSL(t,n){this.getHSL(Pa),t.getHSL(Yh);let i=jg(Pa.h,Yh.h,n),s=jg(Pa.s,Yh.s,n),a=jg(Pa.l,Yh.l,n);return this.setHSL(i,s,a),this}setFromVector3(t){return this.r=t.x,this.g=t.y,this.b=t.z,this}applyMatrix3(t){let n=this.r,i=this.g,s=this.b,a=t.elements;return this.r=a[0]*n+a[3]*i+a[6]*s,this.g=a[1]*n+a[4]*i+a[7]*s,this.b=a[2]*n+a[5]*i+a[8]*s,this}equals(t){return t.r===this.r&&t.g===this.g&&t.b===this.b}fromArray(t,n=0){return this.r=t[n],this.g=t[n+1],this.b=t[n+2],this}toArray(t=[],n=0){return t[n]=this.r,t[n+1]=this.g,t[n+2]=this.b,t}fromBufferAttribute(t,n){return this.r=t.getX(n),this.g=t.getY(n),this.b=t.getZ(n),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},An=new qt;qt.NAMES=M1;wc=class extends Cn{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new Ys,this.environmentIntensity=1,this.environmentRotation=new Ys,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__!="undefined"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(t,n){return super.copy(t,n),this.background=t.background!==null?t.background.clone():null,this.environment=t.environment!==null?t.environment.clone():null,this.fog=t.fog!==null?t.fog.clone():null,this.backgroundBlurriness=t.backgroundBlurriness,this.backgroundIntensity=t.backgroundIntensity,this.backgroundRotation.copy(t.backgroundRotation),this.environmentIntensity=t.environmentIntensity,this.environmentRotation.copy(t.environmentRotation),this.overrideMaterial=t.overrideMaterial!==null?t.overrideMaterial.clone():null,this.matrixAutoUpdate=t.matrixAutoUpdate,this}toJSON(t){let n=super.toJSON(t);return this.fog!==null&&(n.object.fog=this.fog.toJSON()),n.object.backgroundBlurriness=this.backgroundBlurriness,n.object.backgroundIntensity=this.backgroundIntensity,n.object.backgroundRotation=this.backgroundRotation.toArray(),n.object.environmentIntensity=this.environmentIntensity,n.object.environmentRotation=this.environmentRotation.toArray(),n}},Vi=new G,Gs=new G,a0=new G,Vs=new G,Ho=new G,Go=new G,wM=new G,r0=new G,o0=new G,l0=new G,c0=new He,u0=new He,h0=new He,Ha=class e{constructor(t=new G,n=new G,i=new G){this.a=t,this.b=n,this.c=i}static getNormal(t,n,i,s){s.subVectors(i,n),Vi.subVectors(t,n),s.cross(Vi);let a=s.lengthSq();return a>0?s.multiplyScalar(1/Math.sqrt(a)):s.set(0,0,0)}static getBarycoord(t,n,i,s,a){Vi.subVectors(s,n),Gs.subVectors(i,n),a0.subVectors(t,n);let r=Vi.dot(Vi),o=Vi.dot(Gs),l=Vi.dot(a0),c=Gs.dot(Gs),f=Gs.dot(a0),p=r*c-o*o;if(p===0)return a.set(0,0,0),null;let h=1/p,d=(c*l-o*f)*h,_=(r*f-o*l)*h;return a.set(1-d-_,_,d)}static containsPoint(t,n,i,s){return this.getBarycoord(t,n,i,s,Vs)===null?!1:Vs.x>=0&&Vs.y>=0&&Vs.x+Vs.y<=1}static getInterpolation(t,n,i,s,a,r,o,l){return this.getBarycoord(t,n,i,s,Vs)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(a,Vs.x),l.addScaledVector(r,Vs.y),l.addScaledVector(o,Vs.z),l)}static getInterpolatedAttribute(t,n,i,s,a,r){return c0.setScalar(0),u0.setScalar(0),h0.setScalar(0),c0.fromBufferAttribute(t,n),u0.fromBufferAttribute(t,i),h0.fromBufferAttribute(t,s),r.setScalar(0),r.addScaledVector(c0,a.x),r.addScaledVector(u0,a.y),r.addScaledVector(h0,a.z),r}static isFrontFacing(t,n,i,s){return Vi.subVectors(i,n),Gs.subVectors(t,n),Vi.cross(Gs).dot(s)<0}set(t,n,i){return this.a.copy(t),this.b.copy(n),this.c.copy(i),this}setFromPointsAndIndices(t,n,i,s){return this.a.copy(t[n]),this.b.copy(t[i]),this.c.copy(t[s]),this}setFromAttributeAndIndices(t,n,i,s){return this.a.fromBufferAttribute(t,n),this.b.fromBufferAttribute(t,i),this.c.fromBufferAttribute(t,s),this}clone(){return new this.constructor().copy(this)}copy(t){return this.a.copy(t.a),this.b.copy(t.b),this.c.copy(t.c),this}getArea(){return Vi.subVectors(this.c,this.b),Gs.subVectors(this.a,this.b),Vi.cross(Gs).length()*.5}getMidpoint(t){return t.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return e.getNormal(this.a,this.b,this.c,t)}getPlane(t){return t.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,n){return e.getBarycoord(t,this.a,this.b,this.c,n)}getInterpolation(t,n,i,s,a){return e.getInterpolation(t,this.a,this.b,this.c,n,i,s,a)}containsPoint(t){return e.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return e.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(t){return t.intersectsTriangle(this)}closestPointToPoint(t,n){let i=this.a,s=this.b,a=this.c,r,o;Ho.subVectors(s,i),Go.subVectors(a,i),r0.subVectors(t,i);let l=Ho.dot(r0),c=Go.dot(r0);if(l<=0&&c<=0)return n.copy(i);o0.subVectors(t,s);let f=Ho.dot(o0),p=Go.dot(o0);if(f>=0&&p<=f)return n.copy(s);let h=l*p-f*c;if(h<=0&&l>=0&&f<=0&&l-f>0)return r=l/(l-f),n.copy(i).addScaledVector(Ho,r);l0.subVectors(t,a);let d=Ho.dot(l0),_=Go.dot(l0);if(_>=0&&d<=_)return n.copy(a);let b=d*c-l*_;if(b<=0&&c>=0&&_<=0)return o=c/(c-_),n.copy(i).addScaledVector(Go,o);let g=f*_-d*p;if(g<=0&&p-f>=0&&d-_>=0)return wM.subVectors(a,s),o=(p-f)/(p-f+(d-_)),n.copy(s).addScaledVector(wM,o);let u=1/(g+b+h);return r=b*u,o=h*u,n.copy(i).addScaledVector(Ho,r).addScaledVector(Go,o)}equals(t){return t.a.equals(this.a)&&t.b.equals(this.b)&&t.c.equals(this.c)}},Ga=class{constructor(t=new G(1/0,1/0,1/0),n=new G(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=t,this.max=n}set(t,n){return this.min.copy(t),this.max.copy(n),this}setFromArray(t){this.makeEmpty();for(let n=0,i=t.length;n<i;n+=3)this.expandByPoint(ki.fromArray(t,n));return this}setFromBufferAttribute(t){this.makeEmpty();for(let n=0,i=t.count;n<i;n++)this.expandByPoint(ki.fromBufferAttribute(t,n));return this}setFromPoints(t){this.makeEmpty();for(let n=0,i=t.length;n<i;n++)this.expandByPoint(t[n]);return this}setFromCenterAndSize(t,n){let i=ki.copy(n).multiplyScalar(.5);return this.min.copy(t).sub(i),this.max.copy(t).add(i),this}setFromObject(t,n=!1){return this.makeEmpty(),this.expandByObject(t,n)}clone(){return new this.constructor().copy(this)}copy(t){return this.min.copy(t.min),this.max.copy(t.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(t){return this.isEmpty()?t.set(0,0,0):t.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(t){return this.isEmpty()?t.set(0,0,0):t.subVectors(this.max,this.min)}expandByPoint(t){return this.min.min(t),this.max.max(t),this}expandByVector(t){return this.min.sub(t),this.max.add(t),this}expandByScalar(t){return this.min.addScalar(-t),this.max.addScalar(t),this}expandByObject(t,n=!1){t.updateWorldMatrix(!1,!1);let i=t.geometry;if(i!==void 0){let a=i.getAttribute("position");if(n===!0&&a!==void 0&&t.isInstancedMesh!==!0&&t.isBatchedMesh!==!0)for(let r=0,o=a.count;r<o;r++)t.isMesh===!0?t.getVertexPosition(r,ki):ki.fromBufferAttribute(a,r),ki.applyMatrix4(t.matrixWorld),this.expandByPoint(ki);else t.boundingBox!==void 0?(t.boundingBox===null&&t.computeBoundingBox(),Zh.copy(t.boundingBox)):(i.boundingBox===null&&i.computeBoundingBox(),Zh.copy(i.boundingBox)),Zh.applyMatrix4(t.matrixWorld),this.union(Zh)}let s=t.children;for(let a=0,r=s.length;a<r;a++)this.expandByObject(s[a],n);return this}containsPoint(t){return t.x>=this.min.x&&t.x<=this.max.x&&t.y>=this.min.y&&t.y<=this.max.y&&t.z>=this.min.z&&t.z<=this.max.z}containsBox(t){return this.min.x<=t.min.x&&t.max.x<=this.max.x&&this.min.y<=t.min.y&&t.max.y<=this.max.y&&this.min.z<=t.min.z&&t.max.z<=this.max.z}getParameter(t,n){return n.set((t.x-this.min.x)/(this.max.x-this.min.x),(t.y-this.min.y)/(this.max.y-this.min.y),(t.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(t){return t.max.x>=this.min.x&&t.min.x<=this.max.x&&t.max.y>=this.min.y&&t.min.y<=this.max.y&&t.max.z>=this.min.z&&t.min.z<=this.max.z}intersectsSphere(t){return this.clampPoint(t.center,ki),ki.distanceToSquared(t.center)<=t.radius*t.radius}intersectsPlane(t){let n,i;return t.normal.x>0?(n=t.normal.x*this.min.x,i=t.normal.x*this.max.x):(n=t.normal.x*this.max.x,i=t.normal.x*this.min.x),t.normal.y>0?(n+=t.normal.y*this.min.y,i+=t.normal.y*this.max.y):(n+=t.normal.y*this.max.y,i+=t.normal.y*this.min.y),t.normal.z>0?(n+=t.normal.z*this.min.z,i+=t.normal.z*this.max.z):(n+=t.normal.z*this.max.z,i+=t.normal.z*this.min.z),n<=-t.constant&&i>=-t.constant}intersectsTriangle(t){if(this.isEmpty())return!1;this.getCenter(_c),Kh.subVectors(this.max,_c),Vo.subVectors(t.a,_c),ko.subVectors(t.b,_c),Xo.subVectors(t.c,_c),Fa.subVectors(ko,Vo),Ba.subVectors(Xo,ko),Mr.subVectors(Vo,Xo);let n=[0,-Fa.z,Fa.y,0,-Ba.z,Ba.y,0,-Mr.z,Mr.y,Fa.z,0,-Fa.x,Ba.z,0,-Ba.x,Mr.z,0,-Mr.x,-Fa.y,Fa.x,0,-Ba.y,Ba.x,0,-Mr.y,Mr.x,0];return!f0(n,Vo,ko,Xo,Kh)||(n=[1,0,0,0,1,0,0,0,1],!f0(n,Vo,ko,Xo,Kh))?!1:(Jh.crossVectors(Fa,Ba),n=[Jh.x,Jh.y,Jh.z],f0(n,Vo,ko,Xo,Kh))}clampPoint(t,n){return n.copy(t).clamp(this.min,this.max)}distanceToPoint(t){return this.clampPoint(t,ki).distanceTo(t)}getBoundingSphere(t){return this.isEmpty()?t.makeEmpty():(this.getCenter(t.center),t.radius=this.getSize(ki).length()*.5),t}intersect(t){return this.min.max(t.min),this.max.min(t.max),this.isEmpty()&&this.makeEmpty(),this}union(t){return this.min.min(t.min),this.max.max(t.max),this}applyMatrix4(t){return this.isEmpty()?this:(ks[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(t),ks[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(t),ks[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(t),ks[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(t),ks[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(t),ks[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(t),ks[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(t),ks[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(t),this.setFromPoints(ks),this)}translate(t){return this.min.add(t),this.max.add(t),this}equals(t){return t.min.equals(this.min)&&t.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(t){return this.min.fromArray(t.min),this.max.fromArray(t.max),this}},ks=[new G,new G,new G,new G,new G,new G,new G,new G],ki=new G,Zh=new Ga,Vo=new G,ko=new G,Xo=new G,Fa=new G,Ba=new G,Mr=new G,_c=new G,Kh=new G,Jh=new G,Er=new G;Qe=new G,Qh=new $t,EC=0,fs=class extends ds{constructor(t,n,i=!1){if(super(),Array.isArray(t))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:EC++}),this.name="",this.array=t,this.itemSize=n,this.count=t!==void 0?t.length/n:0,this.normalized=i,this.usage=v1,this.updateRanges=[],this.gpuType=qi,this.version=0,this._normalizationScale=t!==void 0?$0(t):void 0}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,n){this.updateRanges.push({start:t,count:n})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.name=t.name,this.array=new t.array.constructor(t.array),this.itemSize=t.itemSize,this.count=t.count,this.normalized=t.normalized,this.usage=t.usage,this.gpuType=t.gpuType,this._normalizationScale=t._normalizationScale,this}copyAt(t,n,i){t*=this.itemSize,i*=n.itemSize;for(let s=0,a=this.itemSize;s<a;s++)this.array[t+s]=n.array[i+s];return this}copyArray(t){return this.array.set(t),this}applyMatrix3(t){if(this.itemSize===2)for(let n=0,i=this.count;n<i;n++)Qh.fromBufferAttribute(this,n),Qh.applyMatrix3(t),this.setXY(n,Qh.x,Qh.y);else if(this.itemSize===3)for(let n=0,i=this.count;n<i;n++)Qe.fromBufferAttribute(this,n),Qe.applyMatrix3(t),this.setXYZ(n,Qe.x,Qe.y,Qe.z);return this}applyMatrix4(t){for(let n=0,i=this.count;n<i;n++)Qe.fromBufferAttribute(this,n),Qe.applyMatrix4(t),this.setXYZ(n,Qe.x,Qe.y,Qe.z);return this}applyNormalMatrix(t){for(let n=0,i=this.count;n<i;n++)Qe.fromBufferAttribute(this,n),Qe.applyNormalMatrix(t),this.setXYZ(n,Qe.x,Qe.y,Qe.z);return this}transformDirection(t){for(let n=0,i=this.count;n<i;n++)Qe.fromBufferAttribute(this,n),Qe.transformDirection(t),this.setXYZ(n,Qe.x,Qe.y,Qe.z);return this}set(t,n=0){return this.array.set(t,n),this}getComponent(t,n){let i=this.array[t*this.itemSize+n];return this.normalized&&(i=this._denormalize(i)),i}setComponent(t,n,i){return this.normalized&&(i=this._normalize(i)),this.array[t*this.itemSize+n]=i,this}getX(t){let n=this.array[t*this.itemSize];return this.normalized&&(n=this._denormalize(n)),n}setX(t,n){return this.normalized&&(n=this._normalize(n)),this.array[t*this.itemSize]=n,this}getY(t){let n=this.array[t*this.itemSize+1];return this.normalized&&(n=this._denormalize(n)),n}setY(t,n){return this.normalized&&(n=this._normalize(n)),this.array[t*this.itemSize+1]=n,this}getZ(t){let n=this.array[t*this.itemSize+2];return this.normalized&&(n=this._denormalize(n)),n}setZ(t,n){return this.normalized&&(n=this._normalize(n)),this.array[t*this.itemSize+2]=n,this}getW(t){let n=this.array[t*this.itemSize+3];return this.normalized&&(n=this._denormalize(n)),n}setW(t,n){return this.normalized&&(n=this._normalize(n)),this.array[t*this.itemSize+3]=n,this}setXY(t,n,i){return t*=this.itemSize,this.normalized&&(n=this._normalize(n),i=this._normalize(i)),this.array[t+0]=n,this.array[t+1]=i,this}setXYZ(t,n,i,s){return t*=this.itemSize,this.normalized&&(n=this._normalize(n),i=this._normalize(i),s=this._normalize(s)),this.array[t+0]=n,this.array[t+1]=i,this.array[t+2]=s,this}setXYZW(t,n,i,s,a){return t*=this.itemSize,this.normalized&&(n=this._normalize(n),i=this._normalize(i),s=this._normalize(s),a=this._normalize(a)),this.array[t+0]=n,this.array[t+1]=i,this.array[t+2]=s,this.array[t+3]=a,this}onUpload(t){return this.onUploadCallback=t,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let t={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return t.name=this.name,t.usage=this.usage,t.gpuType=this.gpuType,t}dispose(){this.dispatchEvent({type:"dispose"})}_denormalize(t){let n=this._normalizationScale;return n!==void 0?Math.max(t/n,-1):fC(t,this.array)}_normalize(t){let n=this._normalizationScale;return n!==void 0?Math.round(t*n):dC(t,this.array)}},Ac=class extends fs{constructor(t,n,i){super(new Uint16Array(t),n,i)}},Cc=class extends fs{constructor(t,n,i){super(new Uint32Array(t),n,i)}},ze=class extends fs{constructor(t,n,i){super(new Float32Array(t),n,i)}},TC=new Ga,xc=new G,d0=new G,nl=class{constructor(t=new G,n=-1){this.isSphere=!0,this.center=t,this.radius=n}set(t,n){return this.center.copy(t),this.radius=n,this}setFromPoints(t,n){let i=this.center;n!==void 0?i.copy(n):TC.setFromPoints(t).getCenter(i);let s=0;for(let a=0,r=t.length;a<r;a++)s=Math.max(s,i.distanceToSquared(t[a]));return this.radius=Math.sqrt(s),this}copy(t){return this.center.copy(t.center),this.radius=t.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(t){return t.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(t){return t.distanceTo(this.center)-this.radius}intersectsSphere(t){let n=this.radius+t.radius;return t.center.distanceToSquared(this.center)<=n*n}intersectsBox(t){return t.intersectsSphere(this)}intersectsPlane(t){return Math.abs(t.distanceToPoint(this.center))<=this.radius}clampPoint(t,n){let i=this.center.distanceToSquared(t);return n.copy(t),i>this.radius*this.radius&&(n.sub(this.center).normalize(),n.multiplyScalar(this.radius).add(this.center)),n}getBoundingBox(t){return this.isEmpty()?(t.makeEmpty(),t):(t.set(this.center,this.center),t.expandByScalar(this.radius),t)}applyMatrix4(t){return this.center.applyMatrix4(t),this.radius=this.radius*t.getMaxScaleOnAxis(),this}translate(t){return this.center.add(t),this}expandByPoint(t){if(this.isEmpty())return this.center.copy(t),this.radius=0,this;xc.subVectors(t,this.center);let n=xc.lengthSq();if(n>this.radius*this.radius){let i=Math.sqrt(n),s=(i-this.radius)*.5;this.center.addScaledVector(xc,s/i),this.radius+=s}return this}union(t){return t.isEmpty()?this:this.isEmpty()?(this.copy(t),this):(this.center.equals(t.center)===!0?this.radius=Math.max(this.radius,t.radius):(d0.subVectors(t.center,this.center).setLength(t.radius),this.expandByPoint(xc.copy(t.center).add(d0)),this.expandByPoint(xc.copy(t.center).sub(d0))),this)}equals(t){return t.center.equals(this.center)&&t.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(t){return this.radius=t.radius,this.center.fromArray(t.center),this}},wC=0,Ni=new Ie,p0=new Cn,Wo=new G,pi=new Ga,yc=new Ga,un=new G,Li=class e extends ds{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:wC++}),this.uuid=Kc(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={},this._transformed=!1}getIndex(){return this.index}setIndex(t){return Array.isArray(t)?this.index=new(cC(t)?Cc:Ac)(t,1):this.index=t,this}setIndirect(t,n=0){return this.indirect=t,this.indirectOffset=n,this}getIndirect(){return this.indirect}getAttribute(t){return this.attributes[t]}setAttribute(t,n){return this.attributes[t]=n,this}deleteAttribute(t){return delete this.attributes[t],this}hasAttribute(t){return this.attributes[t]!==void 0}addGroup(t,n,i=0){this.groups.push({start:t,count:n,materialIndex:i})}clearGroups(){this.groups=[]}setDrawRange(t,n){this.drawRange.start=t,this.drawRange.count=n}applyMatrix4(t){let n=this.attributes.position;n!==void 0&&(n.applyMatrix4(t),n.needsUpdate=!0);let i=this.attributes.normal;if(i!==void 0){let a=new Vt().getNormalMatrix(t);i.applyNormalMatrix(a),i.needsUpdate=!0}let s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(t),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this._transformed=!0,this}applyQuaternion(t){return Ni.makeRotationFromQuaternion(t),this.applyMatrix4(Ni),this}rotateX(t){return Ni.makeRotationX(t),this.applyMatrix4(Ni),this}rotateY(t){return Ni.makeRotationY(t),this.applyMatrix4(Ni),this}rotateZ(t){return Ni.makeRotationZ(t),this.applyMatrix4(Ni),this}translate(t,n,i){return Ni.makeTranslation(t,n,i),this.applyMatrix4(Ni),this}scale(t,n,i){return Ni.makeScale(t,n,i),this.applyMatrix4(Ni),this}lookAt(t){return p0.lookAt(t),p0.updateMatrix(),this.applyMatrix4(p0.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(Wo).negate(),this.translate(Wo.x,Wo.y,Wo.z),this}setFromPoints(t){let n=this.getAttribute("position");if(n===void 0){let i=[];for(let s=0,a=t.length;s<a;s++){let r=t[s];i.push(r.x,r.y,r.z||0)}this.setAttribute("position",new ze(i,3))}else{let i=Math.min(t.length,n.count);for(let s=0;s<i;s++){let a=t[s];n.setXYZ(s,a.x,a.y,a.z||0)}t.length>n.count&&zt("BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),n.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new Ga);let t=this.attributes.position,n=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){Gt("BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new G(-1/0,-1/0,-1/0),new G(1/0,1/0,1/0));return}if(t!==void 0){if(this.boundingBox.setFromBufferAttribute(t),n)for(let i=0,s=n.length;i<s;i++){let a=n[i];pi.setFromBufferAttribute(a),this.morphTargetsRelative?(un.addVectors(this.boundingBox.min,pi.min),this.boundingBox.expandByPoint(un),un.addVectors(this.boundingBox.max,pi.max),this.boundingBox.expandByPoint(un)):(this.boundingBox.expandByPoint(pi.min),this.boundingBox.expandByPoint(pi.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&Gt('BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new nl);let t=this.attributes.position,n=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){Gt("BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new G,1/0);return}if(t){let i=this.boundingSphere.center;if(pi.setFromBufferAttribute(t),n)for(let a=0,r=n.length;a<r;a++){let o=n[a];yc.setFromBufferAttribute(o),this.morphTargetsRelative?(un.addVectors(pi.min,yc.min),pi.expandByPoint(un),un.addVectors(pi.max,yc.max),pi.expandByPoint(un)):(pi.expandByPoint(yc.min),pi.expandByPoint(yc.max))}pi.getCenter(i);let s=0;for(let a=0,r=t.count;a<r;a++)un.fromBufferAttribute(t,a),s=Math.max(s,i.distanceToSquared(un));if(n)for(let a=0,r=n.length;a<r;a++){let o=n[a],l=this.morphTargetsRelative;for(let c=0,f=o.count;c<f;c++)un.fromBufferAttribute(o,c),l&&(Wo.fromBufferAttribute(t,c),un.add(Wo)),s=Math.max(s,i.distanceToSquared(un))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&Gt('BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let t=this.index,n=this.attributes;if(t===null||n.position===void 0||n.normal===void 0||n.uv===void 0){Gt("BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let i=n.position,s=n.normal,a=n.uv,r=this.getAttribute("tangent");(r===void 0||r.count!==i.count)&&(r=new fs(new Float32Array(4*i.count),4),this.setAttribute("tangent",r));let o=[],l=[],c=new Uint8Array(i.count);for(let N=0;N<i.count;N++)o[N]=new G,l[N]=new G;let f=new G,p=new G,h=new G,d=new $t,_=new $t,b=new $t,g=new G,u=new G;function m(N,R,D){c[N]=c[R]=c[D]=1,f.fromBufferAttribute(i,N),p.fromBufferAttribute(i,R),h.fromBufferAttribute(i,D),d.fromBufferAttribute(a,N),_.fromBufferAttribute(a,R),b.fromBufferAttribute(a,D),p.sub(f),h.sub(f),_.sub(d),b.sub(d);let O=1/(_.x*b.y-b.x*_.y);isFinite(O)&&(g.copy(p).multiplyScalar(b.y).addScaledVector(h,-_.y).multiplyScalar(O),u.copy(h).multiplyScalar(_.x).addScaledVector(p,-b.x).multiplyScalar(O),o[N].add(g),o[R].add(g),o[D].add(g),l[N].add(u),l[R].add(u),l[D].add(u))}let y=this.groups;y.length===0&&(y=[{start:0,count:t.count}]);for(let N=0,R=y.length;N<R;++N){let D=y[N],O=D.start,H=D.count;for(let U=O,W=O+H;U<W;U+=3)m(t.getX(U+0),t.getX(U+1),t.getX(U+2))}let x=new G,E=new G,w=new G,v=new G;function M(N){w.fromBufferAttribute(s,N),v.copy(w);let R=o[N];x.copy(R),x.sub(w.multiplyScalar(w.dot(R))).normalize(),E.crossVectors(v,R);let O=E.dot(l[N])<0?-1:1;r.setXYZW(N,x.x,x.y,x.z,O)}for(let N=0,R=i.count;N<R;++N)c[N]&&M(N);this._transformed=!0}computeVertexNormals(){let t=this.index,n=this.getAttribute("position");if(n!==void 0){let i=this.getAttribute("normal");if(i===void 0||i.count!==n.count)i=new fs(new Float32Array(n.count*3),3),this.setAttribute("normal",i);else for(let h=0,d=i.count;h<d;h++)i.setXYZ(h,0,0,0);let s=new G,a=new G,r=new G,o=new G,l=new G,c=new G,f=new G,p=new G;if(t)for(let h=0,d=t.count;h<d;h+=3){let _=t.getX(h+0),b=t.getX(h+1),g=t.getX(h+2);s.fromBufferAttribute(n,_),a.fromBufferAttribute(n,b),r.fromBufferAttribute(n,g),f.subVectors(r,a),p.subVectors(s,a),f.cross(p),o.fromBufferAttribute(i,_),l.fromBufferAttribute(i,b),c.fromBufferAttribute(i,g),o.add(f),l.add(f),c.add(f),i.setXYZ(_,o.x,o.y,o.z),i.setXYZ(b,l.x,l.y,l.z),i.setXYZ(g,c.x,c.y,c.z)}else for(let h=0,d=n.count;h<d;h+=3)s.fromBufferAttribute(n,h+0),a.fromBufferAttribute(n,h+1),r.fromBufferAttribute(n,h+2),f.subVectors(r,a),p.subVectors(s,a),f.cross(p),i.setXYZ(h+0,f.x,f.y,f.z),i.setXYZ(h+1,f.x,f.y,f.z),i.setXYZ(h+2,f.x,f.y,f.z);this.normalizeNormals(),i.needsUpdate=!0}}normalizeNormals(){let t=this.attributes.normal;for(let n=0,i=t.count;n<i;n++)un.fromBufferAttribute(t,n),un.normalize(),t.setXYZ(n,un.x,un.y,un.z)}toNonIndexed(){function t(o,l){let c=o.array,f=o.itemSize,p=o.normalized,h=new c.constructor(l.length*f),d=0,_=0;for(let b=0,g=l.length;b<g;b++){o.isInterleavedBufferAttribute?d=l[b]*o.data.stride+o.offset:d=l[b]*f;for(let u=0;u<f;u++)h[_++]=c[d++]}return new fs(h,f,p)}if(this.index===null)return zt("BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let n=new e,i=this.index.array,s=this.attributes;for(let o in s){let l=s[o],c=t(l,i);n.setAttribute(o,c)}let a=this.morphAttributes;for(let o in a){let l=[],c=a[o];for(let f=0,p=c.length;f<p;f++){let h=c[f],d=t(h,i);l.push(d)}n.morphAttributes[o]=l}n.morphTargetsRelative=this.morphTargetsRelative;let r=this.groups;for(let o=0,l=r.length;o<l;o++){let c=r[o];n.addGroup(c.start,c.count,c.materialIndex)}return n}toJSON(){let t={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(t.uuid=this.uuid,t.type=this.parameters!==void 0&&this._transformed===!0?"BufferGeometry":this.type,t.name=this.name,Object.keys(this.userData).length>0&&(t.userData=this.userData),this.parameters!==void 0&&this._transformed!==!0){let l=this.parameters;for(let c in l)l[c]!==void 0&&(t[c]=l[c]);return t}t.data={attributes:{}};let n=this.index;n!==null&&(t.data.index={type:n.array.constructor.name,array:Array.prototype.slice.call(n.array)});let i=this.attributes;for(let l in i){let c=i[l];t.data.attributes[l]=c.toJSON(t.data)}let s={},a=!1;for(let l in this.morphAttributes){let c=this.morphAttributes[l],f=[];for(let p=0,h=c.length;p<h;p++){let d=c[p];f.push(d.toJSON(t.data))}f.length>0&&(s[l]=f,a=!0)}a&&(t.data.morphAttributes=s,t.data.morphTargetsRelative=this.morphTargetsRelative);let r=this.groups;r.length>0&&(t.data.groups=JSON.parse(JSON.stringify(r)));let o=this.boundingSphere;return o!==null&&(t.data.boundingSphere=o.toJSON()),t}clone(){return new this.constructor().copy(this)}copy(t){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let n={};this.name=t.name;let i=t.index;i!==null&&this.setIndex(i.clone());let s=t.attributes;for(let c in s){let f=s[c];this.setAttribute(c,f.clone(n))}let a=t.morphAttributes;for(let c in a){let f=[],p=a[c];for(let h=0,d=p.length;h<d;h++)f.push(p[h].clone(n));this.morphAttributes[c]=f}this.morphTargetsRelative=t.morphTargetsRelative;let r=t.groups;for(let c=0,f=r.length;c<f;c++){let p=r[c];this.addGroup(p.start,p.count,p.materialIndex)}let o=t.boundingBox;o!==null&&(this.boundingBox=o.clone());let l=t.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=t.drawRange.start,this.drawRange.count=t.drawRange.count,this.userData=t.userData,this._transformed=t._transformed,this}dispose(){this.dispatchEvent({type:"dispose"})}},m0=new G,AC=new G,CC=new Vt,Xi=class{constructor(t=new G(1,0,0),n=0){this.isPlane=!0,this.normal=t,this.constant=n}set(t,n){return this.normal.copy(t),this.constant=n,this}setComponents(t,n,i,s){return this.normal.set(t,n,i),this.constant=s,this}setFromNormalAndCoplanarPoint(t,n){return this.normal.copy(t),this.constant=-n.dot(this.normal),this}setFromCoplanarPoints(t,n,i){let s=m0.subVectors(i,n).cross(AC.subVectors(t,n)).normalize();return this.setFromNormalAndCoplanarPoint(s,t),this}copy(t){return this.normal.copy(t.normal),this.constant=t.constant,this}normalize(){let t=1/this.normal.length();return this.normal.multiplyScalar(t),this.constant*=t,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(t){return this.normal.dot(t)+this.constant}distanceToSphere(t){return this.distanceToPoint(t.center)-t.radius}projectPoint(t,n){return n.copy(t).addScaledVector(this.normal,-this.distanceToPoint(t))}intersectLine(t,n,i=!0){let s=t.delta(m0),a=this.normal.dot(s);if(a===0)return this.distanceToPoint(t.start)===0?n.copy(t.start):null;let r=-(t.start.dot(this.normal)+this.constant)/a;return i===!0&&(r<0||r>1)?null:n.copy(t.start).addScaledVector(s,r)}intersectsLine(t){let n=this.distanceToPoint(t.start),i=this.distanceToPoint(t.end);return n<0&&i>0||i<0&&n>0}intersectsBox(t){return t.intersectsPlane(this)}intersectsSphere(t){return t.intersectsPlane(this)}coplanarPoint(t){return t.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(t,n){let i=n||CC.getNormalMatrix(t),s=this.coplanarPoint(m0).applyMatrix4(t),a=this.normal.applyMatrix3(i).normalize();return this.constant=-s.dot(a),this}translate(t){return this.constant-=t.dot(this.normal),this}equals(t){return t.normal.equals(this.normal)&&t.constant===this.constant}clone(){return new this.constructor().copy(this)}toJSON(){return{normal:this.normal.toArray(),constant:this.constant}}fromJSON(t){return this.normal.fromArray(t.normal),this.constant=t.constant,this}},RC=0,Va=class extends ds{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:RC++}),this.uuid=Kc(),this.name="",this.type="Material",this.blending=cl,this.side=Ya,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=D0,this.blendDst=L0,this.blendEquation=Dr,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new qt(0,0,0),this.blendAlpha=0,this.depthFunc=Jo,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=h1,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=df,this.stencilZFail=df,this.stencilZPass=df,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(t){this._alphaTest>0!=t>0&&this.version++,this._alphaTest=t}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(t){if(t!==void 0)for(let n in t){let i=t[n];if(i===void 0){zt(`Material: parameter '${n}' has value of undefined.`);continue}let s=this[n];if(s===void 0){zt(`Material: '${n}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(i):s&&s.isVector2&&i&&i.isVector2||s&&s.isEuler&&i&&i.isEuler||s&&s.isVector3&&i&&i.isVector3?s.copy(i):this[n]=i}}toJSON(t){let n=t===void 0||typeof t=="string";n&&(t={textures:{},images:{}});let i={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};i.uuid=this.uuid,i.type=this.type,i.blending=this.blending,i.side=this.side,i.shadowSide=this.shadowSide,i.vertexColors=this.vertexColors,i.opacity=this.opacity,i.transparent=this.transparent,i.blendSrc=this.blendSrc,i.blendDst=this.blendDst,i.blendEquation=this.blendEquation,i.blendSrcAlpha=this.blendSrcAlpha,i.blendDstAlpha=this.blendDstAlpha,i.blendEquationAlpha=this.blendEquationAlpha,i.blendColor=this.blendColor.getHex(),i.blendAlpha=this.blendAlpha,i.depthFunc=this.depthFunc,i.depthTest=this.depthTest,i.depthWrite=this.depthWrite,i.colorWrite=this.colorWrite,i.clipIntersection=this.clipIntersection,i.clipShadows=this.clipShadows,i.stencilWriteMask=this.stencilWriteMask,i.stencilFunc=this.stencilFunc,i.stencilRef=this.stencilRef,i.stencilFuncMask=this.stencilFuncMask,i.stencilFail=this.stencilFail,i.stencilZFail=this.stencilZFail,i.stencilZPass=this.stencilZPass,i.stencilWrite=this.stencilWrite,i.polygonOffset=this.polygonOffset,i.polygonOffsetFactor=this.polygonOffsetFactor,i.polygonOffsetUnits=this.polygonOffsetUnits,i.dithering=this.dithering,i.alphaTest=this.alphaTest,i.alphaHash=this.alphaHash,i.alphaToCoverage=this.alphaToCoverage,i.premultipliedAlpha=this.premultipliedAlpha,i.forceSinglePass=this.forceSinglePass,i.allowOverride=this.allowOverride,i.visible=this.visible,i.toneMapped=this.toneMapped,i.name=this.name,this.color&&this.color.isColor&&(i.color=this.color.getHex()),this.roughness!==void 0&&(i.roughness=this.roughness),this.metalness!==void 0&&(i.metalness=this.metalness),this.sheen!==void 0&&(i.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(i.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(i.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(i.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&(i.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(i.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(i.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(i.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(i.shininess=this.shininess),this.clearcoat!==void 0&&(i.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(i.clearcoatRoughness=this.clearcoatRoughness),this.diffuseRoughness!==void 0&&(i.diffuseRoughness=this.diffuseRoughness),this.diffuseRoughnessMap&&this.diffuseRoughnessMap.isTexture&&(i.diffuseRoughnessMap=this.diffuseRoughnessMap.toJSON(t).uuid),this.clearcoatMap&&this.clearcoatMap.isTexture&&(i.clearcoatMap=this.clearcoatMap.toJSON(t).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(i.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(t).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(i.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(t).uuid,i.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(i.sheenColorMap=this.sheenColorMap.toJSON(t).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(i.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(t).uuid),this.dispersion!==void 0&&(i.dispersion=this.dispersion),this.retroreflectivity!==void 0&&(i.retroreflectivity=this.retroreflectivity),this.iridescence!==void 0&&(i.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(i.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessMinimum!==void 0&&(i.iridescenceThicknessMinimum=this.iridescenceThicknessMinimum),this.iridescenceThicknessMaximum!==void 0&&(i.iridescenceThicknessMaximum=this.iridescenceThicknessMaximum),this.iridescenceMap&&this.iridescenceMap.isTexture&&(i.iridescenceMap=this.iridescenceMap.toJSON(t).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(i.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(t).uuid),this.anisotropy!==void 0&&(i.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(i.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(i.anisotropyMap=this.anisotropyMap.toJSON(t).uuid),this.map&&this.map.isTexture&&(i.map=this.map.toJSON(t).uuid),this.matcap&&this.matcap.isTexture&&(i.matcap=this.matcap.toJSON(t).uuid),this.alphaMap&&this.alphaMap.isTexture&&(i.alphaMap=this.alphaMap.toJSON(t).uuid),this.lightMap&&this.lightMap.isTexture&&(i.lightMap=this.lightMap.toJSON(t).uuid,i.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(i.aoMap=this.aoMap.toJSON(t).uuid,i.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(i.bumpMap=this.bumpMap.toJSON(t).uuid,i.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(i.normalMap=this.normalMap.toJSON(t).uuid,i.normalMapType=this.normalMapType,i.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(i.displacementMap=this.displacementMap.toJSON(t).uuid,i.displacementScale=this.displacementScale,i.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(i.roughnessMap=this.roughnessMap.toJSON(t).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(i.metalnessMap=this.metalnessMap.toJSON(t).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(i.emissiveMap=this.emissiveMap.toJSON(t).uuid),this.specularMap&&this.specularMap.isTexture&&(i.specularMap=this.specularMap.toJSON(t).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(i.specularIntensityMap=this.specularIntensityMap.toJSON(t).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(i.specularColorMap=this.specularColorMap.toJSON(t).uuid),this.envMap&&this.envMap.isTexture&&(i.envMap=this.envMap.toJSON(t).uuid,this.combine!==void 0&&(i.combine=this.combine)),this.envMapRotation!==void 0&&(i.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(i.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(i.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(i.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(i.gradientMap=this.gradientMap.toJSON(t).uuid),this.transmission!==void 0&&(i.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(i.transmissionMap=this.transmissionMap.toJSON(t).uuid),this.thickness!==void 0&&(i.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(i.thicknessMap=this.thicknessMap.toJSON(t).uuid),this.attenuationDistance!==void 0&&(i.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(i.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(i.size=this.size),this.sizeAttenuation!==void 0&&(i.sizeAttenuation=this.sizeAttenuation),Array.isArray(this.clippingPlanes)&&this.clippingPlanes.length>0&&(i.clippingPlanes=this.clippingPlanes.map(a=>a.toJSON())),this.rotation!==void 0&&(i.rotation=this.rotation),this.depthPacking!==void 0&&(i.depthPacking=this.depthPacking),this.linewidth!==void 0&&(i.linewidth=this.linewidth),this.linecap!==void 0&&(i.linecap=this.linecap),this.linejoin!==void 0&&(i.linejoin=this.linejoin),this.dashSize!==void 0&&(i.dashSize=this.dashSize),this.gapSize!==void 0&&(i.gapSize=this.gapSize),this.scale!==void 0&&(i.scale=this.scale),this.wireframe!==void 0&&(i.wireframe=this.wireframe),this.wireframeLinewidth!==void 0&&(i.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!==void 0&&(i.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!==void 0&&(i.wireframeLinejoin=this.wireframeLinejoin),this.flatShading!==void 0&&(i.flatShading=this.flatShading),this.fog!==void 0&&(i.fog=this.fog),Object.keys(this.userData).length>0&&(i.userData=this.userData);function s(a){let r=[];for(let o in a){let l=a[o];delete l.metadata,r.push(l)}return r}if(n){let a=s(t.textures),r=s(t.images);a.length>0&&(i.textures=a),r.length>0&&(i.images=r)}return i}fromJSON(t,n){if(t.uuid!==void 0&&(this.uuid=t.uuid),t.name!==void 0&&(this.name=t.name),t.color!==void 0&&this.color!==void 0&&this.color.setHex(t.color),t.roughness!==void 0&&(this.roughness=t.roughness),t.metalness!==void 0&&(this.metalness=t.metalness),t.sheen!==void 0&&(this.sheen=t.sheen),t.sheenColor!==void 0&&(this.sheenColor=new qt().setHex(t.sheenColor)),t.sheenRoughness!==void 0&&(this.sheenRoughness=t.sheenRoughness),t.emissive!==void 0&&this.emissive!==void 0&&this.emissive.setHex(t.emissive),t.specular!==void 0&&this.specular!==void 0&&this.specular.setHex(t.specular),t.specularIntensity!==void 0&&(this.specularIntensity=t.specularIntensity),t.specularColor!==void 0&&this.specularColor!==void 0&&this.specularColor.setHex(t.specularColor),t.shininess!==void 0&&(this.shininess=t.shininess),t.clearcoat!==void 0&&(this.clearcoat=t.clearcoat),t.clearcoatRoughness!==void 0&&(this.clearcoatRoughness=t.clearcoatRoughness),t.diffuseRoughness!==void 0&&(this.diffuseRoughness=t.diffuseRoughness),t.dispersion!==void 0&&(this.dispersion=t.dispersion),t.retroreflectivity!==void 0&&(this.retroreflectivity=t.retroreflectivity),t.iridescence!==void 0&&(this.iridescence=t.iridescence),t.iridescenceIOR!==void 0&&(this.iridescenceIOR=t.iridescenceIOR),t.iridescenceThicknessMinimum!==void 0&&(this.iridescenceThicknessMinimum=t.iridescenceThicknessMinimum),t.iridescenceThicknessMaximum!==void 0&&(this.iridescenceThicknessMaximum=t.iridescenceThicknessMaximum),t.iridescenceThicknessRange!==void 0&&(this.iridescenceThicknessMinimum=t.iridescenceThicknessRange[0],this.iridescenceThicknessMaximum=t.iridescenceThicknessRange[1]),t.transmission!==void 0&&(this.transmission=t.transmission),t.thickness!==void 0&&(this.thickness=t.thickness),t.attenuationDistance!==void 0&&(this.attenuationDistance=t.attenuationDistance),t.attenuationColor!==void 0&&this.attenuationColor!==void 0&&this.attenuationColor.setHex(t.attenuationColor),t.anisotropy!==void 0&&(this.anisotropy=t.anisotropy),t.anisotropyRotation!==void 0&&(this.anisotropyRotation=t.anisotropyRotation),t.fog!==void 0&&(this.fog=t.fog),t.flatShading!==void 0&&(this.flatShading=t.flatShading),t.blending!==void 0&&(this.blending=t.blending),t.combine!==void 0&&(this.combine=t.combine),t.side!==void 0&&(this.side=t.side),t.shadowSide!==void 0&&(this.shadowSide=t.shadowSide),t.opacity!==void 0&&(this.opacity=t.opacity),t.transparent!==void 0&&(this.transparent=t.transparent),t.alphaTest!==void 0&&(this.alphaTest=t.alphaTest),t.alphaHash!==void 0&&(this.alphaHash=t.alphaHash),t.depthFunc!==void 0&&(this.depthFunc=t.depthFunc),t.depthTest!==void 0&&(this.depthTest=t.depthTest),t.depthWrite!==void 0&&(this.depthWrite=t.depthWrite),t.colorWrite!==void 0&&(this.colorWrite=t.colorWrite),t.clippingPlanes!==void 0&&(this.clippingPlanes=t.clippingPlanes.map(i=>new Xi().fromJSON(i))),t.clipIntersection!==void 0&&(this.clipIntersection=t.clipIntersection),t.clipShadows!==void 0&&(this.clipShadows=t.clipShadows),t.depthPacking!==void 0&&(this.depthPacking=t.depthPacking),t.blendSrc!==void 0&&(this.blendSrc=t.blendSrc),t.blendDst!==void 0&&(this.blendDst=t.blendDst),t.blendEquation!==void 0&&(this.blendEquation=t.blendEquation),t.blendSrcAlpha!==void 0&&(this.blendSrcAlpha=t.blendSrcAlpha),t.blendDstAlpha!==void 0&&(this.blendDstAlpha=t.blendDstAlpha),t.blendEquationAlpha!==void 0&&(this.blendEquationAlpha=t.blendEquationAlpha),t.blendColor!==void 0&&this.blendColor!==void 0&&this.blendColor.setHex(t.blendColor),t.blendAlpha!==void 0&&(this.blendAlpha=t.blendAlpha),t.stencilWriteMask!==void 0&&(this.stencilWriteMask=t.stencilWriteMask),t.stencilFunc!==void 0&&(this.stencilFunc=t.stencilFunc),t.stencilRef!==void 0&&(this.stencilRef=t.stencilRef),t.stencilFuncMask!==void 0&&(this.stencilFuncMask=t.stencilFuncMask),t.stencilFail!==void 0&&(this.stencilFail=t.stencilFail),t.stencilZFail!==void 0&&(this.stencilZFail=t.stencilZFail),t.stencilZPass!==void 0&&(this.stencilZPass=t.stencilZPass),t.stencilWrite!==void 0&&(this.stencilWrite=t.stencilWrite),t.wireframe!==void 0&&(this.wireframe=t.wireframe),t.wireframeLinewidth!==void 0&&(this.wireframeLinewidth=t.wireframeLinewidth),t.wireframeLinecap!==void 0&&(this.wireframeLinecap=t.wireframeLinecap),t.wireframeLinejoin!==void 0&&(this.wireframeLinejoin=t.wireframeLinejoin),t.rotation!==void 0&&(this.rotation=t.rotation),t.linewidth!==void 0&&(this.linewidth=t.linewidth),t.linecap!==void 0&&(this.linecap=t.linecap),t.linejoin!==void 0&&(this.linejoin=t.linejoin),t.dashSize!==void 0&&(this.dashSize=t.dashSize),t.gapSize!==void 0&&(this.gapSize=t.gapSize),t.scale!==void 0&&(this.scale=t.scale),t.polygonOffset!==void 0&&(this.polygonOffset=t.polygonOffset),t.polygonOffsetFactor!==void 0&&(this.polygonOffsetFactor=t.polygonOffsetFactor),t.polygonOffsetUnits!==void 0&&(this.polygonOffsetUnits=t.polygonOffsetUnits),t.dithering!==void 0&&(this.dithering=t.dithering),t.alphaToCoverage!==void 0&&(this.alphaToCoverage=t.alphaToCoverage),t.premultipliedAlpha!==void 0&&(this.premultipliedAlpha=t.premultipliedAlpha),t.forceSinglePass!==void 0&&(this.forceSinglePass=t.forceSinglePass),t.allowOverride!==void 0&&(this.allowOverride=t.allowOverride),t.visible!==void 0&&(this.visible=t.visible),t.toneMapped!==void 0&&(this.toneMapped=t.toneMapped),t.userData!==void 0&&(this.userData=t.userData),t.vertexColors!==void 0&&(typeof t.vertexColors=="number"?this.vertexColors=t.vertexColors>0:this.vertexColors=t.vertexColors),t.size!==void 0&&(this.size=t.size),t.sizeAttenuation!==void 0&&(this.sizeAttenuation=t.sizeAttenuation),t.map!==void 0&&(this.map=n[t.map]||null),t.matcap!==void 0&&(this.matcap=n[t.matcap]||null),t.alphaMap!==void 0&&(this.alphaMap=n[t.alphaMap]||null),t.bumpMap!==void 0&&(this.bumpMap=n[t.bumpMap]||null),t.bumpScale!==void 0&&(this.bumpScale=t.bumpScale),t.normalMap!==void 0&&(this.normalMap=n[t.normalMap]||null),t.normalMapType!==void 0&&(this.normalMapType=t.normalMapType),t.normalScale!==void 0){let i=t.normalScale;Array.isArray(i)===!1&&(i=[i,i]),this.normalScale=new $t().fromArray(i)}return t.displacementMap!==void 0&&(this.displacementMap=n[t.displacementMap]||null),t.displacementScale!==void 0&&(this.displacementScale=t.displacementScale),t.displacementBias!==void 0&&(this.displacementBias=t.displacementBias),t.roughnessMap!==void 0&&(this.roughnessMap=n[t.roughnessMap]||null),t.metalnessMap!==void 0&&(this.metalnessMap=n[t.metalnessMap]||null),t.emissiveMap!==void 0&&(this.emissiveMap=n[t.emissiveMap]||null),t.emissiveIntensity!==void 0&&(this.emissiveIntensity=t.emissiveIntensity),t.specularMap!==void 0&&(this.specularMap=n[t.specularMap]||null),t.specularIntensityMap!==void 0&&(this.specularIntensityMap=n[t.specularIntensityMap]||null),t.specularColorMap!==void 0&&(this.specularColorMap=n[t.specularColorMap]||null),t.envMap!==void 0&&(this.envMap=n[t.envMap]||null),t.envMapRotation!==void 0&&this.envMapRotation.fromArray(t.envMapRotation),t.envMapIntensity!==void 0&&(this.envMapIntensity=t.envMapIntensity),t.reflectivity!==void 0&&(this.reflectivity=t.reflectivity),t.refractionRatio!==void 0&&(this.refractionRatio=t.refractionRatio),t.lightMap!==void 0&&(this.lightMap=n[t.lightMap]||null),t.lightMapIntensity!==void 0&&(this.lightMapIntensity=t.lightMapIntensity),t.aoMap!==void 0&&(this.aoMap=n[t.aoMap]||null),t.aoMapIntensity!==void 0&&(this.aoMapIntensity=t.aoMapIntensity),t.gradientMap!==void 0&&(this.gradientMap=n[t.gradientMap]||null),t.clearcoatMap!==void 0&&(this.clearcoatMap=n[t.clearcoatMap]||null),t.clearcoatRoughnessMap!==void 0&&(this.clearcoatRoughnessMap=n[t.clearcoatRoughnessMap]||null),t.clearcoatNormalMap!==void 0&&(this.clearcoatNormalMap=n[t.clearcoatNormalMap]||null),t.clearcoatNormalScale!==void 0&&(this.clearcoatNormalScale=new $t().fromArray(t.clearcoatNormalScale)),t.diffuseRoughnessMap!==void 0&&(this.diffuseRoughnessMap=n[t.diffuseRoughnessMap]||null),t.iridescenceMap!==void 0&&(this.iridescenceMap=n[t.iridescenceMap]||null),t.iridescenceThicknessMap!==void 0&&(this.iridescenceThicknessMap=n[t.iridescenceThicknessMap]||null),t.transmissionMap!==void 0&&(this.transmissionMap=n[t.transmissionMap]||null),t.thicknessMap!==void 0&&(this.thicknessMap=n[t.thicknessMap]||null),t.anisotropyMap!==void 0&&(this.anisotropyMap=n[t.anisotropyMap]||null),t.sheenColorMap!==void 0&&(this.sheenColorMap=n[t.sheenColorMap]||null),t.sheenRoughnessMap!==void 0&&(this.sheenRoughnessMap=n[t.sheenRoughnessMap]||null),this}clone(){return new this.constructor().copy(this)}copy(t){this.name=t.name,this.blending=t.blending,this.side=t.side,this.vertexColors=t.vertexColors,this.opacity=t.opacity,this.transparent=t.transparent,this.blendSrc=t.blendSrc,this.blendDst=t.blendDst,this.blendEquation=t.blendEquation,this.blendSrcAlpha=t.blendSrcAlpha,this.blendDstAlpha=t.blendDstAlpha,this.blendEquationAlpha=t.blendEquationAlpha,this.blendColor.copy(t.blendColor),this.blendAlpha=t.blendAlpha,this.depthFunc=t.depthFunc,this.depthTest=t.depthTest,this.depthWrite=t.depthWrite,this.stencilWriteMask=t.stencilWriteMask,this.stencilFunc=t.stencilFunc,this.stencilRef=t.stencilRef,this.stencilFuncMask=t.stencilFuncMask,this.stencilFail=t.stencilFail,this.stencilZFail=t.stencilZFail,this.stencilZPass=t.stencilZPass,this.stencilWrite=t.stencilWrite;let n=t.clippingPlanes,i=null;if(n!==null){let s=n.length;i=new Array(s);for(let a=0;a!==s;++a)i[a]=n[a].clone()}return this.clippingPlanes=i,this.clipIntersection=t.clipIntersection,this.clipShadows=t.clipShadows,this.shadowSide=t.shadowSide,this.colorWrite=t.colorWrite,this.precision=t.precision,this.polygonOffset=t.polygonOffset,this.polygonOffsetFactor=t.polygonOffsetFactor,this.polygonOffsetUnits=t.polygonOffsetUnits,this.dithering=t.dithering,this.alphaTest=t.alphaTest,this.alphaHash=t.alphaHash,this.alphaToCoverage=t.alphaToCoverage,this.premultipliedAlpha=t.premultipliedAlpha,this.forceSinglePass=t.forceSinglePass,this.allowOverride=t.allowOverride,this.visible=t.visible,this.toneMapped=t.toneMapped,this.userData=JSON.parse(JSON.stringify(t.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(t){t===!0&&this.version++}},Xs=new G,g0=new G,jh=new G,$h=new G,Rc=class{constructor(t=new G,n=new G(0,0,-1)){this.origin=t,this.direction=n}set(t,n){return this.origin.copy(t),this.direction.copy(n),this}copy(t){return this.origin.copy(t.origin),this.direction.copy(t.direction),this}at(t,n){return n.copy(this.origin).addScaledVector(this.direction,t)}lookAt(t){return this.direction.copy(t).sub(this.origin).normalize(),this}recast(t){return this.origin.copy(this.at(t,Xs)),this}closestPointToPoint(t,n){n.subVectors(t,this.origin);let i=n.dot(this.direction);return i<0?n.copy(this.origin):n.copy(this.origin).addScaledVector(this.direction,i)}distanceToPoint(t){return Math.sqrt(this.distanceSqToPoint(t))}distanceSqToPoint(t){let n=Xs.subVectors(t,this.origin).dot(this.direction);return n<0?this.origin.distanceToSquared(t):(Xs.copy(this.origin).addScaledVector(this.direction,n),Xs.distanceToSquared(t))}distanceSqToSegment(t,n,i,s){g0.copy(t).add(n).multiplyScalar(.5),jh.copy(n).sub(t).normalize(),$h.copy(this.origin).sub(g0);let a=t.distanceTo(n)*.5,r=-this.direction.dot(jh),o=$h.dot(this.direction),l=-$h.dot(jh),c=$h.lengthSq(),f=Math.abs(1-r*r),p,h,d,_;if(f>0)if(p=r*l-o,h=r*o-l,_=a*f,p>=0)if(h>=-_)if(h<=_){let b=1/f;p*=b,h*=b,d=p*(p+r*h+2*o)+h*(r*p+h+2*l)+c}else h=a,p=Math.max(0,-(r*h+o)),d=-p*p+h*(h+2*l)+c;else h=-a,p=Math.max(0,-(r*h+o)),d=-p*p+h*(h+2*l)+c;else h<=-_?(p=Math.max(0,-(-r*a+o)),h=p>0?-a:Math.min(Math.max(-a,-l),a),d=-p*p+h*(h+2*l)+c):h<=_?(p=0,h=Math.min(Math.max(-a,-l),a),d=h*(h+2*l)+c):(p=Math.max(0,-(r*a+o)),h=p>0?a:Math.min(Math.max(-a,-l),a),d=-p*p+h*(h+2*l)+c);else h=r>0?-a:a,p=Math.max(0,-(r*h+o)),d=-p*p+h*(h+2*l)+c;return i&&i.copy(this.origin).addScaledVector(this.direction,p),s&&s.copy(g0).addScaledVector(jh,h),d}intersectSphere(t,n){if(t.radius<0)return null;Xs.subVectors(t.center,this.origin);let i=Xs.dot(this.direction),s=Xs.dot(Xs)-i*i,a=t.radius*t.radius;if(s>a)return null;let r=Math.sqrt(a-s),o=i-r,l=i+r;return l<0?null:o<0?this.at(l,n):this.at(o,n)}intersectsSphere(t){return t.radius<0?!1:this.distanceSqToPoint(t.center)<=t.radius*t.radius}distanceToPlane(t){let n=t.normal.dot(this.direction);if(n===0)return t.distanceToPoint(this.origin)===0?0:null;let i=-(this.origin.dot(t.normal)+t.constant)/n;return i>=0?i:null}intersectPlane(t,n){let i=this.distanceToPlane(t);return i===null?null:this.at(i,n)}intersectsPlane(t){let n=t.distanceToPoint(this.origin);return n===0||t.normal.dot(this.direction)*n<0}intersectBox(t,n){let i,s,a,r,o,l,c=1/this.direction.x,f=1/this.direction.y,p=1/this.direction.z,h=this.origin;return c>=0?(i=(t.min.x-h.x)*c,s=(t.max.x-h.x)*c):(i=(t.max.x-h.x)*c,s=(t.min.x-h.x)*c),f>=0?(a=(t.min.y-h.y)*f,r=(t.max.y-h.y)*f):(a=(t.max.y-h.y)*f,r=(t.min.y-h.y)*f),i>r||a>s||((a>i||isNaN(i))&&(i=a),(r<s||isNaN(s))&&(s=r),p>=0?(o=(t.min.z-h.z)*p,l=(t.max.z-h.z)*p):(o=(t.max.z-h.z)*p,l=(t.min.z-h.z)*p),i>l||o>s)||((o>i||i!==i)&&(i=o),(l<s||s!==s)&&(s=l),s<0)?null:this.at(i>=0?i:s,n)}intersectsBox(t){return this.intersectBox(t,Xs)!==null}intersectTriangle(t,n,i,s,a){let r=this.origin,o=this.direction,l=o.x,c=o.y,f=o.z,p=t.x-r.x,h=t.y-r.y,d=t.z-r.z,_=n.x-r.x,b=n.y-r.y,g=n.z-r.z,u=i.x-r.x,m=i.y-r.y,y=i.z-r.z,x=Math.abs(l),E=Math.abs(c),w=Math.abs(f),v,M,N,R,D,O,H,U,W,Y,k,st;if(x>=E&&x>=w?(N=l,O=p,W=_,st=u,l>=0?(v=c,M=f,R=h,D=d,H=b,U=g,Y=m,k=y):(v=f,M=c,R=d,D=h,H=g,U=b,Y=y,k=m)):E>=w?(N=c,O=h,W=b,st=m,c>=0?(v=f,M=l,R=d,D=p,H=g,U=_,Y=y,k=u):(v=l,M=f,R=p,D=d,H=_,U=g,Y=u,k=y)):(N=f,O=d,W=g,st=y,f>=0?(v=l,M=c,R=p,D=h,H=_,U=b,Y=u,k=m):(v=c,M=l,R=h,D=p,H=b,U=_,Y=m,k=u)),N===0)return null;let q=v/N,et=M/N,nt=1/N,St=R-q*O,Ft=D-et*O,K=H-q*W,pt=U-et*W,bt=Y-q*st,Rt=k-et*st,gt=bt*pt-Rt*K,Bt=St*Rt-Ft*bt,Se=K*Ft-pt*St;if(s){if(gt<0||Bt<0||Se<0)return null}else if((gt<0||Bt<0||Se<0)&&(gt>0||Bt>0||Se>0))return null;let Nt=gt+Bt+Se;if(Nt===0)return null;let Qt=nt*(gt*O+Bt*W+Se*st);return(Nt>0?Qt<0:Qt>0)?null:this.at(Qt/Nt,a)}applyMatrix4(t){return this.origin.applyMatrix4(t),this.direction.transformDirection(t),this}equals(t){return t.origin.equals(this.origin)&&t.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},il=class extends Va{constructor(t){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new qt(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Ys,this.combine=U0,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.fog=t.fog,this}},AM=new Ie,Tr=new Rc,tf=new nl,CM=new G,ef=new G,nf=new G,sf=new G,v0=new G,af=new G,RM=new G,rf=new G,Dt=class extends Cn{constructor(t=new Li,n=new il){super(),this.isMesh=!0,this.type="Mesh",this.geometry=t,this.material=n,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(t,n){return super.copy(t,n),t.morphTargetInfluences!==void 0?this.morphTargetInfluences=t.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,t.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}updateMorphTargets(){let n=this.geometry.morphAttributes,i=Object.keys(n);if(i.length>0){let s=n[i[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let a=0,r=s.length;a<r;a++){let o=s[a].name||String(a);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=a}}}}getVertexPosition(t,n){let i=this.geometry,s=i.attributes.position,a=i.morphAttributes.position,r=i.morphTargetsRelative;n.fromBufferAttribute(s,t);let o=this.morphTargetInfluences;if(a&&o){af.set(0,0,0);for(let l=0,c=a.length;l<c;l++){let f=o[l],p=a[l];f!==0&&(v0.fromBufferAttribute(p,t),r?af.addScaledVector(v0,f):af.addScaledVector(v0.sub(n),f))}n.add(af)}return n}intersectsFrustum(t){return t.intersectsObject(this)}raycast(t,n){let i=this.geometry,s=this.material,a=this.matrixWorld;s!==void 0&&(i.boundingSphere===null&&i.computeBoundingSphere(),tf.copy(i.boundingSphere),tf.applyMatrix4(a),Tr.copy(t.ray).recast(t.near),!(tf.containsPoint(Tr.origin)===!1&&(Tr.intersectSphere(tf,CM)===null||Tr.origin.distanceToSquared(CM)>(t.far-t.near)**2))&&(AM.copy(a).invert(),Tr.copy(t.ray).applyMatrix4(AM),!(i.boundingBox!==null&&Tr.intersectsBox(i.boundingBox)===!1)&&this._computeIntersections(t,n,Tr)))}_computeIntersections(t,n,i){let s,a=this.geometry,r=this.material,o=a.index,l=a.attributes.position,c=a.attributes.uv,f=a.attributes.uv1,p=a.attributes.normal,h=a.groups,d=a.drawRange;if(o!==null)if(Array.isArray(r))for(let _=0,b=h.length;_<b;_++){let g=h[_],u=r[g.materialIndex],m=Math.max(g.start,d.start),y=Math.min(o.count,Math.min(g.start+g.count,d.start+d.count));for(let x=m,E=y;x<E;x+=3){let w=o.getX(x),v=o.getX(x+1),M=o.getX(x+2);s=of(this,u,t,i,c,f,p,w,v,M),s&&(s.faceIndex=Math.floor(x/3),s.face.materialIndex=g.materialIndex,n.push(s))}}else{let _=Math.max(0,d.start),b=Math.min(o.count,d.start+d.count);for(let g=_,u=b;g<u;g+=3){let m=o.getX(g),y=o.getX(g+1),x=o.getX(g+2);s=of(this,r,t,i,c,f,p,m,y,x),s&&(s.faceIndex=Math.floor(g/3),n.push(s))}}else if(l!==void 0)if(Array.isArray(r))for(let _=0,b=h.length;_<b;_++){let g=h[_],u=r[g.materialIndex],m=Math.max(g.start,d.start),y=Math.min(l.count,Math.min(g.start+g.count,d.start+d.count));for(let x=m,E=y;x<E;x+=3){let w=x,v=x+1,M=x+2;s=of(this,u,t,i,c,f,p,w,v,M),s&&(s.faceIndex=Math.floor(x/3),s.face.materialIndex=g.materialIndex,n.push(s))}}else{let _=Math.max(0,d.start),b=Math.min(l.count,d.start+d.count);for(let g=_,u=b;g<u;g+=3){let m=g,y=g+1,x=g+2;s=of(this,r,t,i,c,f,p,m,y,x),s&&(s.faceIndex=Math.floor(g/3),n.push(s))}}}};Af=class extends kn{constructor(t=null,n=1,i=1,s,a,r,o,l,c=hn,f=hn,p,h){super(null,r,o,l,c,f,s,a,p,h),this.isDataTexture=!0,this.image={data:t,width:n,height:i},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}},wr=new nl,DC=new $t(.5,.5),lf=new G,ka=class{constructor(t=new Xi,n=new Xi,i=new Xi,s=new Xi,a=new Xi,r=new Xi){this.planes=[t,n,i,s,a,r]}set(t,n,i,s,a,r){let o=this.planes;return o[0].copy(t),o[1].copy(n),o[2].copy(i),o[3].copy(s),o[4].copy(a),o[5].copy(r),this}copy(t){let n=this.planes;for(let i=0;i<6;i++)n[i].copy(t.planes[i]);return this}setFromProjectionMatrix(t,n=Di,i=!1){let s=this.planes,a=t.elements,r=a[0],o=a[1],l=a[2],c=a[3],f=a[4],p=a[5],h=a[6],d=a[7],_=a[8],b=a[9],g=a[10],u=a[11],m=a[12],y=a[13],x=a[14],E=a[15];if(s[0].setComponents(c-r,d-f,u-_,E-m).normalize(),s[1].setComponents(c+r,d+f,u+_,E+m).normalize(),s[2].setComponents(c+o,d+p,u+b,E+y).normalize(),s[3].setComponents(c-o,d-p,u-b,E-y).normalize(),i)s[4].setComponents(l,h,g,x).normalize(),s[5].setComponents(c-l,d-h,u-g,E-x).normalize();else if(s[4].setComponents(c-l,d-h,u-g,E-x).normalize(),n===Di)s[5].setComponents(c+l,d+h,u+g,E+x).normalize();else if(n===Qo)s[5].setComponents(l,h,g,x).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+n);return this}intersectsObject(t){if(t.boundingSphere!==void 0)t.boundingSphere===null&&t.computeBoundingSphere(),wr.copy(t.boundingSphere).applyMatrix4(t.matrixWorld);else{let n=t.geometry;n.boundingSphere===null&&n.computeBoundingSphere(),wr.copy(n.boundingSphere).applyMatrix4(t.matrixWorld)}return this.intersectsSphere(wr)}intersectsSprite(t){wr.center.set(0,0,0);let n=DC.distanceTo(t.center);return wr.radius=.7071067811865476+n,wr.applyMatrix4(t.matrixWorld),this.intersectsSphere(wr)}intersectsSphere(t){let n=this.planes,i=t.center,s=-t.radius;for(let a=0;a<6;a++)if(n[a].distanceToPoint(i)<s)return!1;return!0}intersectsBox(t){let n=this.planes;for(let i=0;i<6;i++){let s=n[i];if(lf.x=s.normal.x>0?t.max.x:t.min.x,lf.y=s.normal.y>0?t.max.y:t.min.y,lf.z=s.normal.z>0?t.max.z:t.min.z,s.distanceToPoint(lf)<0)return!1}return!0}containsPoint(t){let n=this.planes;for(let i=0;i<6;i++)if(n[i].distanceToPoint(t)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}},NM=new Ie,Cf=class e{constructor(){this.coordinateSystem=Di,this._frustums=[],this._count=0}setFromArrayCamera(t){let n=t.cameras,i=this._frustums;for(let s=0;s<n.length;s++){let a=n[s];NM.multiplyMatrices(a.projectionMatrix,a.matrixWorldInverse),i[s]===void 0&&(i[s]=new ka),i[s].setFromProjectionMatrix(NM,a.coordinateSystem,a.reversedDepth)}return this._count=n.length,this}getFrustum(t){return this._frustums[t]}intersectsObject(t){let n=this._frustums;for(let i=0;i<this._count;i++)if(n[i].intersectsObject(t))return!0;return!1}intersectsSprite(t){let n=this._frustums;for(let i=0;i<this._count;i++)if(n[i].intersectsSprite(t))return!0;return!1}intersectsSphere(t){let n=this._frustums;for(let i=0;i<this._count;i++)if(n[i].intersectsSphere(t))return!0;return!1}intersectsBox(t){let n=this._frustums;for(let i=0;i<this._count;i++)if(n[i].intersectsBox(t))return!0;return!1}containsPoint(t){let n=this._frustums;for(let i=0;i<this._count;i++)if(n[i].containsPoint(t))return!0;return!1}copy(t){this.coordinateSystem=t.coordinateSystem;let n=this._frustums,i=t._frustums;for(let s=0;s<t._count;s++)n[s]===void 0&&(n[s]=new ka),n[s].copy(i[s]);return this._count=t._count,this}clone(){return new e().copy(this)}},Nc=class extends kn{constructor(t=[],n=Lr,i,s,a,r,o,l,c,f){super(t,n,i,s,a,r,o,l,c,f),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(t){this.image=t}},sl=class extends kn{constructor(t,n,i,s,a,r,o,l,c){super(t,n,i,s,a,r,o,l,c),this.isCanvasTexture=!0,this.needsUpdate=!0}},Zs=class extends kn{constructor(t,n,i=Wi,s,a,r,o=hn,l=hn,c,f=qs,p=1){if(f!==qs&&f!==js)throw new Error("THREE.DepthTexture: format must be either THREE.DepthFormat or THREE.DepthStencilFormat");let h={width:t,height:n,depth:p};super(h,s,a,r,o,l,f,i,c),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(t){return super.copy(t),this.source=new $o(Object.assign({},t.image)),this.compareFunction=t.compareFunction,this}toJSON(t){let n=super.toJSON(t);return n.compareFunction=this.compareFunction,n}},Dc=class extends Zs{constructor(t,n=Wi,i=Lr,s,a,r=hn,o=hn,l,c=qs){let f={width:t,height:t,depth:1},p=[f,f,f,f,f,f];super(t,t,n,i,s,a,r,o,l,c),this.image=p,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(t){this.image=t}},Lc=class extends kn{constructor(t=null){super(),this.sourceTexture=t,this.isExternalTexture=!0}copy(t){return super.copy(t),this.sourceTexture=t.sourceTexture,this}},ye=class e extends Li{constructor(t=1,n=1,i=1,s=1,a=1,r=1){super(),this.type="BoxGeometry",this.parameters={width:t,height:n,depth:i,widthSegments:s,heightSegments:a,depthSegments:r};let o=this;s=Math.floor(s),a=Math.floor(a),r=Math.floor(r);let l=[],c=[],f=[],p=[],h=0,d=0;_("z","y","x",-1,-1,i,n,t,r,a,0),_("z","y","x",1,-1,i,n,-t,r,a,1),_("x","z","y",1,1,t,i,n,s,r,2),_("x","z","y",1,-1,t,i,-n,s,r,3),_("x","y","z",1,-1,t,n,i,s,a,4),_("x","y","z",-1,-1,t,n,-i,s,a,5),this.setIndex(l),this.setAttribute("position",new ze(c,3)),this.setAttribute("normal",new ze(f,3)),this.setAttribute("uv",new ze(p,2));function _(b,g,u,m,y,x,E,w,v,M,N){let R=x/v,D=E/M,O=x/2,H=E/2,U=w/2,W=v+1,Y=M+1,k=0,st=0,q=new G;for(let et=0;et<Y;et++){let nt=et*D-H;for(let St=0;St<W;St++){let Ft=St*R-O;q[b]=Ft*m,q[g]=nt*y,q[u]=U,c.push(q.x,q.y,q.z),q[b]=0,q[g]=0,q[u]=w>0?1:-1,f.push(q.x,q.y,q.z),p.push(St/v),p.push(1-et/M),k+=1}}for(let et=0;et<M;et++)for(let nt=0;nt<v;nt++){let St=h+nt+W*et,Ft=h+nt+W*(et+1),K=h+(nt+1)+W*(et+1),pt=h+(nt+1)+W*et;l.push(St,Ft,pt),l.push(Ft,K,pt),st+=6}o.addGroup(d,st,N),d+=st,h+=k}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new e(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}},Uc=class e extends Li{constructor(t=1,n=1,i=4,s=8,a=1){super(),this.type="CapsuleGeometry",this.parameters={radius:t,height:n,capSegments:i,radialSegments:s,heightSegments:a},n=Math.max(0,n),i=Math.max(1,Math.floor(i)),s=Math.max(3,Math.floor(s)),a=Math.max(1,Math.floor(a));let r=[],o=[],l=[],c=[],f=n/2,p=Math.PI/2*t,h=n,d=2*p+h,_=i*2+a,b=s+1,g=new G,u=new G;for(let m=0;m<=_;m++){let y=0,x=0,E=0,w=0;if(m<=i){let N=m/i,R=N*Math.PI/2;x=-f-t*Math.cos(R),E=t*Math.sin(R),w=-t*Math.cos(R),y=N*p}else if(m<=i+a){let N=(m-i)/a;x=-f+N*n,E=t,w=0,y=p+N*h}else{let N=(m-i-a)/i,R=N*Math.PI/2;x=f+t*Math.sin(R),E=t*Math.cos(R),w=t*Math.sin(R),y=p+h+N*p}let v=Math.max(0,Math.min(1,y/d)),M=0;m===0?M=.5/s:m===_&&(M=-.5/s);for(let N=0;N<=s;N++){let R=N/s,D=R*Math.PI*2,O=Math.sin(D),H=Math.cos(D);u.x=-E*H,u.y=x,u.z=E*O,o.push(u.x,u.y,u.z),g.set(-E*H,w,E*O),g.normalize(),l.push(g.x,g.y,g.z),c.push(R+M,v)}if(m>0){let N=(m-1)*b;for(let R=0;R<s;R++){let D=N+R,O=N+R+1,H=m*b+R,U=m*b+R+1;r.push(D,O,H),r.push(O,U,H)}}}this.setIndex(r),this.setAttribute("position",new ze(o,3)),this.setAttribute("normal",new ze(l,3)),this.setAttribute("uv",new ze(c,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new e(t.radius,t.height,t.capSegments,t.radialSegments,t.heightSegments)}},Xn=class e extends Li{constructor(t=1,n=1,i=1,s=32,a=1,r=!1,o=0,l=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:t,radiusBottom:n,height:i,radialSegments:s,heightSegments:a,openEnded:r,thetaStart:o,thetaLength:l};let c=this;s=Math.floor(s),a=Math.floor(a);let f=[],p=[],h=[],d=[],_=0,b=[],g=i/2,u=0;m(),r===!1&&(t>0&&y(!0),n>0&&y(!1)),this.setIndex(f),this.setAttribute("position",new ze(p,3)),this.setAttribute("normal",new ze(h,3)),this.setAttribute("uv",new ze(d,2));function m(){let x=new G,E=new G,w=0,v=(n-t)/i;for(let M=0;M<=a;M++){let N=[],R=M/a,D=R*(n-t)+t;for(let O=0;O<=s;O++){let H=O/s,U=H*l+o,W=Math.sin(U),Y=Math.cos(U);E.x=D*W,E.y=-R*i+g,E.z=D*Y,p.push(E.x,E.y,E.z),x.set(W,v,Y).normalize(),h.push(x.x,x.y,x.z),d.push(H,1-R),N.push(_++)}b.push(N)}for(let M=0;M<s;M++)for(let N=0;N<a;N++){let R=b[N][M],D=b[N+1][M],O=b[N+1][M+1],H=b[N][M+1];(t>0||N!==0)&&(f.push(R,D,H),w+=3),(n>0||N!==a-1)&&(f.push(D,O,H),w+=3)}c.addGroup(u,w,0),u+=w}function y(x){let E=_,w=new $t,v=new G,M=0,N=x===!0?t:n,R=x===!0?1:-1;for(let O=1;O<=s;O++)p.push(0,g*R,0),h.push(0,R,0),d.push(.5,.5),_++;let D=_;for(let O=0;O<=s;O++){let U=O/s*l+o,W=Math.cos(U),Y=Math.sin(U);v.x=N*Y,v.y=g*R,v.z=N*W,p.push(v.x,v.y,v.z),h.push(0,R,0),w.x=W*.5+.5,w.y=Y*.5*R+.5,d.push(w.x,w.y),_++}for(let O=0;O<s;O++){let H=E+O,U=D+O;x===!0?f.push(U,U+1,H):f.push(U+1,U,H),M+=3}c.addGroup(u,M,x===!0?1:2),u+=M}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new e(t.radiusTop,t.radiusBottom,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}},Ks=class e extends Li{constructor(t=1,n=1,i=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:t,height:n,widthSegments:i,heightSegments:s};let a=t/2,r=n/2,o=Math.floor(i),l=Math.floor(s),c=o+1,f=l+1,p=t/o,h=n/l,d=[],_=[],b=[],g=[];for(let u=0;u<f;u++){let m=u*h-r;for(let y=0;y<c;y++){let x=y*p-a;_.push(x,-m,0),b.push(0,0,1),g.push(y/o),g.push(1-u/l)}}for(let u=0;u<l;u++)for(let m=0;m<o;m++){let y=m+c*u,x=m+c*(u+1),E=m+1+c*(u+1),w=m+1+c*u;d.push(y,x,w),d.push(x,E,w)}this.setIndex(d),this.setAttribute("position",new ze(_,3)),this.setAttribute("normal",new ze(b,3)),this.setAttribute("uv",new ze(g,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new e(t.width,t.height,t.widthSegments,t.heightSegments)}},_i=class e extends Li{constructor(t=1,n=32,i=16,s=0,a=Math.PI*2,r=0,o=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:t,widthSegments:n,heightSegments:i,phiStart:s,phiLength:a,thetaStart:r,thetaLength:o},n=Math.max(3,Math.floor(n)),i=Math.max(2,Math.floor(i));let l=Math.min(r+o,Math.PI),c=0,f=[],p=new G,h=new G,d=[],_=[],b=[],g=[];for(let u=0;u<=i;u++){let m=[],y=u/i,x=r+y*o,E=t*Math.cos(x),w=Math.sqrt(t*t-E*E),v=0;u===0&&r===0?v=.5/n:u===i&&l===Math.PI&&(v=-.5/n);for(let M=0;M<=n;M++){let N=M/n,R=s+N*a;p.x=-w*Math.cos(R),p.y=E,p.z=w*Math.sin(R),_.push(p.x,p.y,p.z),h.copy(p).normalize(),b.push(h.x,h.y,h.z),g.push(N+v,1-y),m.push(c++)}f.push(m)}for(let u=0;u<i;u++)for(let m=0;m<n;m++){let y=f[u][m+1],x=f[u][m],E=f[u+1][m],w=f[u+1][m+1];(u!==0||r>0)&&d.push(y,x,w),(u!==i-1||l<Math.PI)&&d.push(x,E,w)}this.setIndex(d),this.setAttribute("position",new ze(_,3)),this.setAttribute("normal",new ze(b,3)),this.setAttribute("uv",new ze(g,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new e(t.radius,t.widthSegments,t.heightSegments,t.phiStart,t.phiLength,t.thetaStart,t.thetaLength)}},al=class e extends Li{constructor(t=1,n=.4,i=12,s=48,a=Math.PI*2,r=0,o=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:t,tube:n,radialSegments:i,tubularSegments:s,arc:a,thetaStart:r,thetaLength:o},i=Math.floor(i),s=Math.floor(s);let l=[],c=[],f=[],p=[],h=new G,d=new G,_=new G;for(let b=0;b<=i;b++){let g=r+b/i*o;for(let u=0;u<=s;u++){let m=u/s*a;d.x=(t+n*Math.cos(g))*Math.cos(m),d.y=(t+n*Math.cos(g))*Math.sin(m),d.z=n*Math.sin(g),c.push(d.x,d.y,d.z),h.x=t*Math.cos(m),h.y=t*Math.sin(m),_.subVectors(d,h).normalize(),f.push(_.x,_.y,_.z),p.push(u/s),p.push(b/i)}}for(let b=1;b<=i;b++)for(let g=1;g<=s;g++){let u=(s+1)*b+g-1,m=(s+1)*(b-1)+g-1,y=(s+1)*(b-1)+g,x=(s+1)*b+g;l.push(u,m,x),l.push(m,y,x)}this.setIndex(l),this.setAttribute("position",new ze(c,3)),this.setAttribute("normal",new ze(f,3)),this.setAttribute("uv",new ze(p,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new e(t.radius,t.tube,t.radialSegments,t.tubularSegments,t.arc,t.thetaStart,t.thetaLength)}};E1={clone:Or,merge:Rn},UC=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,OC=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,ms=class extends Va{constructor(t){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=UC,this.fragmentShader=OC,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,t!==void 0&&this.setValues(t)}copy(t){return super.copy(t),this.fragmentShader=t.fragmentShader,this.vertexShader=t.vertexShader,this.uniforms=Or(t.uniforms),this.uniformsGroups=LC(t.uniformsGroups),this.defines=Object.assign({},t.defines),this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.fog=t.fog,this.lights=t.lights,this.clipping=t.clipping,this.extensions=Object.assign({},t.extensions),this.glslVersion=t.glslVersion,this.defaultAttributeValues=Object.assign({},t.defaultAttributeValues),this.index0AttributeName=t.index0AttributeName,this.uniformsNeedUpdate=t.uniformsNeedUpdate,this}toJSON(t){let n=super.toJSON(t);n.glslVersion=this.glslVersion,n.uniforms={};for(let s in this.uniforms){let r=this.uniforms[s].value;r&&r.isTexture?n.uniforms[s]={type:"t",value:r.toJSON(t).uuid}:r&&r.isColor?n.uniforms[s]={type:"c",value:r.getHex()}:r&&r.isVector2?n.uniforms[s]={type:"v2",value:r.toArray()}:r&&r.isVector3?n.uniforms[s]={type:"v3",value:r.toArray()}:r&&r.isVector4?n.uniforms[s]={type:"v4",value:r.toArray()}:r&&r.isMatrix3?n.uniforms[s]={type:"m3",value:r.toArray()}:r&&r.isMatrix4?n.uniforms[s]={type:"m4",value:r.toArray()}:n.uniforms[s]={value:r}}Object.keys(this.defines).length>0&&(n.defines=this.defines),n.vertexShader=this.vertexShader,n.fragmentShader=this.fragmentShader,n.lights=this.lights,n.clipping=this.clipping;let i={};for(let s in this.extensions)this.extensions[s]===!0&&(i[s]=!0);return Object.keys(i).length>0&&(n.extensions=i),n}fromJSON(t,n){if(super.fromJSON(t,n),t.uniforms!==void 0)for(let i in t.uniforms){let s=t.uniforms[i];switch(this.uniforms[i]={},s.type){case"t":this.uniforms[i].value=n[s.value]||null;break;case"c":this.uniforms[i].value=new qt().setHex(s.value);break;case"v2":this.uniforms[i].value=new $t().fromArray(s.value);break;case"v3":this.uniforms[i].value=new G().fromArray(s.value);break;case"v4":this.uniforms[i].value=new He().fromArray(s.value);break;case"m3":this.uniforms[i].value=new Vt().fromArray(s.value);break;case"m4":this.uniforms[i].value=new Ie().fromArray(s.value);break;default:this.uniforms[i].value=s.value}}if(t.defines!==void 0&&(this.defines=t.defines),t.vertexShader!==void 0&&(this.vertexShader=t.vertexShader),t.fragmentShader!==void 0&&(this.fragmentShader=t.fragmentShader),t.glslVersion!==void 0&&(this.glslVersion=t.glslVersion),t.extensions!==void 0)for(let i in t.extensions)this.extensions[i]=t.extensions[i];return t.lights!==void 0&&(this.lights=t.lights),t.clipping!==void 0&&(this.clipping=t.clipping),this}},Rf=class extends ms{constructor(t){super(t),this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}},Js=class extends Va{constructor(t){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new qt(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new qt(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Dd,this.normalScale=new $t(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Ys,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.defines={STANDARD:""},this.color.copy(t.color),this.roughness=t.roughness,this.metalness=t.metalness,this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.roughnessMap=t.roughnessMap,this.metalnessMap=t.metalnessMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.envMapIntensity=t.envMapIntensity,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}},Oc=class extends Js{constructor(t){super(),this.isMeshPhysicalMaterial=!0,this.defines={STANDARD:"",PHYSICAL:""},this.type="MeshPhysicalMaterial",this.anisotropyRotation=0,this.anisotropyMap=null,this.clearcoatMap=null,this.clearcoatRoughness=0,this.clearcoatRoughnessMap=null,this.clearcoatNormalScale=new $t(1,1),this.clearcoatNormalMap=null,this.diffuseRoughnessMap=null,this.ior=1.5,Object.defineProperty(this,"reflectivity",{get:function(){return oe(2.5*(this.ior-1)/(this.ior+1),0,1)},set:function(n){this.ior=(1+.4*n)/(1-.4*n)}}),this.iridescenceMap=null,this.iridescenceIOR=1.3,this.iridescenceThicknessMinimum=100,this.iridescenceThicknessMaximum=400,this.iridescenceThicknessMap=null,this.sheenColor=new qt(0),this.sheenColorMap=null,this.sheenRoughness=1,this.sheenRoughnessMap=null,this.transmissionMap=null,this.thickness=0,this.thicknessMap=null,this.attenuationDistance=1/0,this.attenuationColor=new qt(1,1,1),this.specularIntensity=1,this.specularIntensityMap=null,this.specularColor=new qt(1,1,1),this.specularColorMap=null,this._anisotropy=0,this._clearcoat=0,this._diffuseRoughness=0,this._dispersion=0,this._iridescence=0,this._retroreflectivity=0,this._sheen=0,this._transmission=0,this.setValues(t)}get anisotropy(){return this._anisotropy}set anisotropy(t){this._anisotropy>0!=t>0&&this.version++,this._anisotropy=t}get clearcoat(){return this._clearcoat}set clearcoat(t){this._clearcoat>0!=t>0&&this.version++,this._clearcoat=t}get diffuseRoughness(){return this._diffuseRoughness}set diffuseRoughness(t){this._diffuseRoughness>0!=t>0&&this.version++,this._diffuseRoughness=t}get iridescence(){return this._iridescence}set iridescence(t){this._iridescence>0!=t>0&&this.version++,this._iridescence=t}get dispersion(){return this._dispersion}set dispersion(t){this._dispersion>0!=t>0&&this.version++,this._dispersion=t}get retroreflectivity(){return this._retroreflectivity}set retroreflectivity(t){this._retroreflectivity>0!=t>0&&this.version++,this._retroreflectivity=t}get sheen(){return this._sheen}set sheen(t){this._sheen>0!=t>0&&this.version++,this._sheen=t}get transmission(){return this._transmission}set transmission(t){this._transmission>0!=t>0&&this.version++,this._transmission=t}get iridescenceThicknessRange(){return Ar('MeshPhysicalMaterial: The "iridescenceThicknessRange" property has been replaced by "iridescenceThicknessMinimum" and "iridescenceThicknessMaximum".'),[this.iridescenceThicknessMinimum,this.iridescenceThicknessMaximum]}set iridescenceThicknessRange(t){Ar('MeshPhysicalMaterial: The "iridescenceThicknessRange" property has been replaced by "iridescenceThicknessMinimum" and "iridescenceThicknessMaximum".'),this.iridescenceThicknessMinimum=t[0],this.iridescenceThicknessMaximum=t[1]}copy(t){return super.copy(t),this.defines={STANDARD:"",PHYSICAL:""},this.anisotropy=t.anisotropy,this.anisotropyRotation=t.anisotropyRotation,this.anisotropyMap=t.anisotropyMap,this.clearcoat=t.clearcoat,this.clearcoatMap=t.clearcoatMap,this.clearcoatRoughness=t.clearcoatRoughness,this.clearcoatRoughnessMap=t.clearcoatRoughnessMap,this.clearcoatNormalMap=t.clearcoatNormalMap,this.clearcoatNormalScale.copy(t.clearcoatNormalScale),this.diffuseRoughness=t.diffuseRoughness,this.diffuseRoughnessMap=t.diffuseRoughnessMap,this.dispersion=t.dispersion,this.ior=t.ior,this.iridescence=t.iridescence,this.iridescenceMap=t.iridescenceMap,this.iridescenceIOR=t.iridescenceIOR,this.iridescenceThicknessMinimum=t.iridescenceThicknessMinimum,this.iridescenceThicknessMaximum=t.iridescenceThicknessMaximum,this.iridescenceThicknessMap=t.iridescenceThicknessMap,this.retroreflectivity=t.retroreflectivity,this.sheen=t.sheen,this.sheenColor.copy(t.sheenColor),this.sheenColorMap=t.sheenColorMap,this.sheenRoughness=t.sheenRoughness,this.sheenRoughnessMap=t.sheenRoughnessMap,this.transmission=t.transmission,this.transmissionMap=t.transmissionMap,this.thickness=t.thickness,this.thicknessMap=t.thicknessMap,this.attenuationDistance=t.attenuationDistance,this.attenuationColor.copy(t.attenuationColor),this.specularIntensity=t.specularIntensity,this.specularIntensityMap=t.specularIntensityMap,this.specularColor.copy(t.specularColor),this.specularColorMap=t.specularColorMap,this}},Nf=class extends Va{constructor(t){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=c1,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(t)}copy(t){return super.copy(t),this.depthPacking=t.depthPacking,this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this}},Df=class extends Va{constructor(t){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(t)}copy(t){return super.copy(t),this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this}};Xa=class{constructor(t,n,i,s){this.parameterPositions=t,this._cachedIndex=0,this.resultBuffer=s!==void 0?s:new n.constructor(i),this.sampleValues=n,this.valueSize=i,this.settings=null,this.DefaultSettings_={}}evaluate(t){let n=this.parameterPositions,i=this._cachedIndex,s=n[i],a=n[i-1];t:{e:{let r;n:{i:if(!(t<s)){for(let o=i+2;;){if(s===void 0){if(t<a)break i;return i=n.length,this._cachedIndex=i,this.copySampleValue_(i-1)}if(i===o)break;if(a=s,s=n[++i],t<s)break e}r=n.length;break n}if(!(t>=a)){let o=n[1];t<o&&(i=2,a=o);for(let l=i-2;;){if(a===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(i===l)break;if(s=a,a=n[--i-1],t>=a)break e}r=i,i=0;break n}break t}for(;i<r;){let o=i+r>>>1;t<n[o]?r=o:i=o+1}if(s=n[i],a=n[i-1],a===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(s===void 0)return i=n.length,this._cachedIndex=i,this.copySampleValue_(i-1)}this._cachedIndex=i,this.intervalChanged_(i,a,s)}return this.interpolate_(i,a,t,s)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(t){let n=this.resultBuffer,i=this.sampleValues,s=this.valueSize,a=t*s;for(let r=0;r!==s;++r)n[r]=i[a+r];return n}interpolate_(){throw new Error("THREE.Interpolant: Call to abstract method.")}intervalChanged_(){}},Lf=class extends Xa{constructor(t,n,i,s){super(t,n,i,s),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:y0,endingEnd:y0}}intervalChanged_(t,n,i){let s=this.parameterPositions,a=t-2,r=t+1,o=s[a],l=s[r];if(o===void 0)switch(this.getSettings_().endingStart){case b0:a=t,o=2*n-i;break;case S0:a=s.length-2,o=n+s[a]-s[a+1];break;default:a=t,o=i}if(l===void 0)switch(this.getSettings_().endingEnd){case b0:r=t,l=2*i-n;break;case S0:r=1,l=i+s[1]-s[0];break;default:r=t-1,l=n}let c=(i-n)*.5,f=this.valueSize;this._weightPrev=c/(n-o),this._weightNext=c/(l-i),this._offsetPrev=a*f,this._offsetNext=r*f}interpolate_(t,n,i,s){let a=this.resultBuffer,r=this.sampleValues,o=this.valueSize,l=t*o,c=l-o,f=this._offsetPrev,p=this._offsetNext,h=this._weightPrev,d=this._weightNext,_=(i-n)/(s-n),b=_*_,g=b*_,u=-h*g+2*h*b-h*_,m=(1+h)*g+(-1.5-2*h)*b+(-.5+h)*_+1,y=(-1-d)*g+(1.5+d)*b+.5*_,x=d*g-d*b;for(let E=0;E!==o;++E)a[E]=u*r[f+E]+m*r[c+E]+y*r[l+E]+x*r[p+E];return a}},Uf=class extends Xa{constructor(t,n,i,s){super(t,n,i,s)}interpolate_(t,n,i,s){let a=this.resultBuffer,r=this.sampleValues,o=this.valueSize,l=t*o,c=l-o,f=(i-n)/(s-n),p=1-f;for(let h=0;h!==o;++h)a[h]=r[c+h]*p+r[l+h]*f;return a}},Of=class extends Xa{constructor(t,n,i,s){super(t,n,i,s)}interpolate_(t){return this.copySampleValue_(t-1)}},If=class extends Xa{interpolate_(t,n,i,s){let a=this.resultBuffer,r=this.sampleValues,o=this.valueSize,l=t*o,c=l-o,f=this.inTangents,p=this.outTangents;if(!f||!p){let _=(i-n)/(s-n),b=1-_;for(let g=0;g!==o;++g)a[g]=r[c+g]*b+r[l+g]*_;return a}let h=o*2,d=t-1;for(let _=0;_!==o;++_){let b=r[c+_],g=r[l+_],u=d*h+_*2,m=p[u],y=p[u+1],x=t*h+_*2,E=f[x],w=f[x+1],v=PC(i,n,m,E,s);a[_]=T1(v,b,y,w,g)}return a}};xi=class{constructor(t,n,i,s){if(t===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(n===void 0||n.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+t);this.name=t,this.times=qo(n,this.TimeBufferType),this.values=qo(i,this.ValueBufferType),this.setInterpolation(s||this.DefaultInterpolation)}static toJSON(t){let n=t.constructor,i;if(n.toJSON!==this.toJSON)i=n.toJSON(t);else{i={name:t.name,times:qo(t.times,Array),values:qo(t.values,Array)};let s=t.getInterpolation();s!==t.DefaultInterpolation&&(i.interpolation=s),cf(t.settings)&&(i.settings={inTangents:qo(t.settings.inTangents,Array),outTangents:qo(t.settings.outTangents,Array)})}return i.type=t.ValueTypeName,i}InterpolantFactoryMethodDiscrete(t){return new Of(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodLinear(t){return new Uf(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodSmooth(t){return new Lf(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodBezier(t){let n=new If(this.times,this.values,this.getValueSize(),t);return this.settings&&(n.inTangents=this.settings.inTangents,n.outTangents=this.settings.outTangents),n}setInterpolation(t){let n;switch(t){case bc:n=this.InterpolantFactoryMethodDiscrete;break;case Sf:n=this.InterpolantFactoryMethodLinear;break;case ff:n=this.InterpolantFactoryMethodSmooth;break;case x0:n=this.InterpolantFactoryMethodBezier;break}if(n===void 0){let i="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(t!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(i);return zt("KeyframeTrack:",i),this}return this.createInterpolant=n,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return bc;case this.InterpolantFactoryMethodLinear:return Sf;case this.InterpolantFactoryMethodSmooth:return ff;case this.InterpolantFactoryMethodBezier:return x0}}getValueSize(){return this.values.length/this.times.length}shift(t){if(t!==0){let n=this.times;for(let i=0,s=n.length;i!==s;++i)n[i]+=t;cf(this.settings)&&(LM(this.settings.inTangents,t),LM(this.settings.outTangents,t))}return this}scale(t){if(t!==1){let n=this.times;for(let i=0,s=n.length;i!==s;++i)n[i]*=t;cf(this.settings)&&(UM(this.settings.inTangents,t),UM(this.settings.outTangents,t))}return this}trim(t,n){let i=this.times,s=i.length,a=0,r=s-1;for(;a!==s&&i[a]<t;)++a;for(;r!==-1&&i[r]>n;)--r;if(++r,a!==0||r!==s){a>=r&&(r=Math.max(r,1),a=r-1);let o=this.getValueSize();this.times=i.slice(a,r),this.values=this.values.slice(a*o,r*o)}return this}validate(){let t=!0,n=this.getValueSize();n-Math.floor(n)!==0&&(Gt("KeyframeTrack: Invalid value size in track.",this),t=!1);let i=this.times,s=this.values,a=i.length;a===0&&(Gt("KeyframeTrack: Track is empty.",this),t=!1);let r=null;for(let o=0;o!==a;o++){let l=i[o];if(typeof l=="number"&&isNaN(l)){Gt("KeyframeTrack: Time is not a valid number.",this,o,l),t=!1;break}if(r!==null&&r>l){Gt("KeyframeTrack: Out of order keys.",this,o,l,r),t=!1;break}r=l}if(s!==void 0&&uC(s))for(let o=0,l=s.length;o!==l;++o){let c=s[o];if(isNaN(c)){Gt("KeyframeTrack: Value is not a valid number.",this,o,c),t=!1;break}}return t}optimize(){let t=this.times.slice(),n=this.values.slice(),i=this.getValueSize(),s=this.getInterpolation()===ff,a=t.length-1,r=1;for(let o=1;o<a;++o){let l=!1,c=t[o],f=t[o+1];if(c!==f&&(o!==1||c!==t[0]))if(s)l=!0;else{let p=o*i,h=p-i,d=p+i;for(let _=0;_!==i;++_){let b=n[p+_];if(b!==n[h+_]||b!==n[d+_]){l=!0;break}}}if(l){if(o!==r){t[r]=t[o];let p=o*i,h=r*i;for(let d=0;d!==i;++d)n[h+d]=n[p+d]}++r}}if(a>0){t[r]=t[a];for(let o=a*i,l=r*i,c=0;c!==i;++c)n[l+c]=n[o+c];++r}return r!==t.length?(this.times=t.slice(0,r),this.values=n.slice(0,r*i)):(this.times=t,this.values=n),this}clone(){let t=this.times.slice(),n=this.values.slice(),i=this.constructor,s=new i(this.name,t,n);return s.createInterpolant=this.createInterpolant,cf(this.settings)&&(s.settings={inTangents:this.settings.inTangents.slice(),outTangents:this.settings.outTangents.slice()}),s}};xi.prototype.ValueTypeName="";xi.prototype.TimeBufferType=Float32Array;xi.prototype.ValueBufferType=Float32Array;xi.prototype.DefaultInterpolation=Sf;Wa=class extends xi{constructor(t,n,i){super(t,n,i)}};Wa.prototype.ValueTypeName="bool";Wa.prototype.ValueBufferType=Array;Wa.prototype.DefaultInterpolation=bc;Wa.prototype.InterpolantFactoryMethodLinear=void 0;Wa.prototype.InterpolantFactoryMethodSmooth=void 0;Pf=class extends xi{constructor(t,n,i,s){super(t,n,i,s)}};Pf.prototype.ValueTypeName="color";Ff=class extends xi{constructor(t,n,i,s){super(t,n,i,s)}};Ff.prototype.ValueTypeName="number";Bf=class extends Xa{constructor(t,n,i,s){super(t,n,i,s)}interpolate_(t,n,i,s){let a=this.resultBuffer,r=this.sampleValues,o=this.valueSize,l=(i-n)/(s-n),c=t*o;for(let f=c+o;c!==f;c+=4)ps.slerpFlat(a,0,r,c-o,r,c,l);return a}},Ic=class extends xi{constructor(t,n,i,s){super(t,n,i,s)}InterpolantFactoryMethodLinear(t){return new Bf(this.times,this.values,this.getValueSize(),t)}};Ic.prototype.ValueTypeName="quaternion";Ic.prototype.InterpolantFactoryMethodSmooth=void 0;qa=class extends xi{constructor(t,n,i){super(t,n,i)}};qa.prototype.ValueTypeName="string";qa.prototype.ValueBufferType=Array;qa.prototype.DefaultInterpolation=bc;qa.prototype.InterpolantFactoryMethodLinear=void 0;qa.prototype.InterpolantFactoryMethodSmooth=void 0;zf=class extends xi{constructor(t,n,i,s){super(t,n,i,s)}};zf.prototype.ValueTypeName="vector";Hf=class{constructor(t,n,i){let s=this,a=!1,r=0,o=0,l,c=[];this.onStart=void 0,this.onLoad=t,this.onProgress=n,this.onError=i,this._abortController=null,this.itemStart=function(f){o++,a===!1&&s.onStart!==void 0&&s.onStart(f,r,o),a=!0},this.itemEnd=function(f){r++,s.onProgress!==void 0&&s.onProgress(f,r,o),r===o&&(a=!1,s.onLoad!==void 0&&s.onLoad())},this.itemError=function(f){s.onError!==void 0&&s.onError(f)},this.resolveURL=function(f){return f=f.normalize("NFC"),l?l(f):f},this.setURLModifier=function(f){return l=f,this},this.addHandler=function(f,p){return c.push(f,p),this},this.removeHandler=function(f){let p=c.indexOf(f);return p!==-1&&c.splice(p,2),this},this.getHandler=function(f){for(let p=0,h=c.length;p<h;p+=2){let d=c[p],_=c[p+1];if(d.global&&(d.lastIndex=0),d.test(f))return _}return null},this.abort=function(){return this.abortController.abort(),this._abortController=null,this}}get abortController(){return this._abortController||(this._abortController=new AbortController),this._abortController}},w1=new Hf,Gf=class{constructor(t){this.manager=t!==void 0?t:w1,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={},this.priority="auto",this.cache="default",typeof __THREE_DEVTOOLS__!="undefined"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}load(){}loadAsync(t,n){let i=this;return new Promise(function(s,a){i.load(t,s,n,a)})}parse(){}setCrossOrigin(t){return this.crossOrigin=t,this}setWithCredentials(t){return this.withCredentials=t,this}setPath(t){return this.path=t,this}setResourcePath(t){return this.resourcePath=t,this}setRequestHeader(t){return this.requestHeader=t,this}setPriority(t){return this.priority=t,this}setCache(t){return this.cache=t,this}abort(){return this}};Gf.DEFAULT_MATERIAL_NAME="__DEFAULT";Pc=class extends Cn{static registerNode(t){this.prototype._lightNode=t}constructor(t,n=1){super(),this.isLight=!0,this.type="Light",this.color=new qt(t),this.intensity=n}copy(t,n){return super.copy(t,n),this.color.copy(t.color),this.intensity=t.intensity,this}toJSON(t){let n=super.toJSON(t);return n.object.color=this.color.getHex(),n.object.intensity=this.intensity,n}},Fc=class extends Pc{constructor(t,n,i){super(t,i),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(Cn.DEFAULT_UP),this.updateMatrix(),this.groundColor=new qt(n)}copy(t,n){return super.copy(t,n),this.groundColor.copy(t.groundColor),this}toJSON(t){let n=super.toJSON(t);return n.object.groundColor=this.groundColor.getHex(),n}},_0=new Ie,OM=new G,IM=new G,Vf=class{constructor(t){this.camera=t,this.intensity=1,this.bias=0,this.biasNode=null,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new $t(512,512),this.mapType=ei,this.map=null,this.mapPass=null,this.matrix=new Ie,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new ka,this._frameExtents=new $t(1,1),this._viewportCount=1,this._viewports=[new He(0,0,1,1)]}getViewportCount(){return this._viewportCount}getCamera(){return this.camera}getFrustum(){return this._frustum}updateMatrices(t){let n=this.camera;OM.setFromMatrixPosition(t.matrixWorld),n.position.copy(OM),IM.setFromMatrixPosition(t.target.matrixWorld),n.lookAt(IM),n.updateMatrixWorld(),this._updateMatrix(n,this.matrix,this._frustum)}_updateMatrix(t,n,i,s){_0.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse),i.setFromProjectionMatrix(_0,t.coordinateSystem,t.reversedDepth);let a=this._frameExtents,r=s?s.z/a.x:1,o=s?s.w/a.y:1,l=s?s.x/a.x:0,c=s?s.y/a.y:0;t.coordinateSystem===Qo||t.reversedDepth?n.set(.5*r,0,0,.5*r+l,0,.5*o,0,.5*o+c,0,0,1,0,0,0,0,1):n.set(.5*r,0,0,.5*r+l,0,.5*o,0,.5*o+c,0,0,.5,.5,0,0,0,1),n.multiply(_0)}getViewport(t){return this._viewports[t]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(t){return this.camera=t.camera.clone(),this.intensity=t.intensity,this.bias=t.bias,this.radius=t.radius,this.autoUpdate=t.autoUpdate,this.needsUpdate=t.needsUpdate,this.normalBias=t.normalBias,this.blurSamples=t.blurSamples,this.mapSize.copy(t.mapSize),this.mapType=t.mapType,this.biasNode=t.biasNode,this}clone(){return new this.constructor().copy(this)}toJSON(){let t={};return t.intensity=this.intensity,t.bias=this.bias,t.normalBias=this.normalBias,t.radius=this.radius,t.blurSamples=this.blurSamples,t.mapSize=this.mapSize.toArray(),t.mapType=this.mapType,t.camera=this.camera.toJSON(!1).object,delete t.camera.matrix,t}},uf=new G,hf=new ps,us=new G,Bc=class extends Cn{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new Ie,this.projectionMatrix=new Ie,this.projectionMatrixInverse=new Ie,this.coordinateSystem=Di,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(t,n){return super.copy(t,n),this.matrixWorldInverse.copy(t.matrixWorldInverse),this.projectionMatrix.copy(t.projectionMatrix),this.projectionMatrixInverse.copy(t.projectionMatrixInverse),this.coordinateSystem=t.coordinateSystem,this}getWorldDirection(t){return super.getWorldDirection(t).negate()}updateMatrixWorld(t){super.updateMatrixWorld(t),this.matrixWorld.decompose(uf,hf,us),us.x===1&&us.y===1&&us.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(uf,hf,us.set(1,1,1)).invert()}updateWorldMatrix(t,n,i=!1){super.updateWorldMatrix(t,n,i),this.matrixWorld.decompose(uf,hf,us),us.x===1&&us.y===1&&us.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(uf,hf,us.set(1,1,1)).invert()}clone(){return new this.constructor().copy(this)}},za=new G,PM=new $t,FM=new $t,gi=class extends Bc{constructor(t=50,n=1,i=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=t,this.zoom=1,this.near=i,this.far=s,this.focus=10,this.aspect=n,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(t,n){return super.copy(t,n),this.fov=t.fov,this.zoom=t.zoom,this.near=t.near,this.far=t.far,this.focus=t.focus,this.aspect=t.aspect,this.view=t.view===null?null:Object.assign({},t.view),this.filmGauge=t.filmGauge,this.filmOffset=t.filmOffset,this}setFocalLength(t){let n=.5*this.getFilmHeight()/t;this.fov=Mf*2*Math.atan(n),this.updateProjectionMatrix()}getFocalLength(){let t=Math.tan(Qg*.5*this.fov);return .5*this.getFilmHeight()/t}getEffectiveFOV(){return Mf*2*Math.atan(Math.tan(Qg*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(t,n,i){za.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(za.x,za.y).multiplyScalar(-t/za.z),za.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),i.set(za.x,za.y).multiplyScalar(-t/za.z)}getViewSize(t,n){return this.getViewBounds(t,PM,FM),n.subVectors(FM,PM)}setViewOffset(t,n,i,s,a,r){this.aspect=t/n,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=n,this.view.offsetX=i,this.view.offsetY=s,this.view.width=a,this.view.height=r,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=this.near,n=t*Math.tan(Qg*.5*this.fov)/this.zoom,i=2*n,s=this.aspect*i,a=-.5*s,r=this.view;if(this.view!==null&&this.view.enabled){let l=r.fullWidth,c=r.fullHeight;a+=r.offsetX*s/l,n-=r.offsetY*i/c,s*=r.width/l,i*=r.height/c}let o=this.filmOffset;o!==0&&(a+=t*o/this.getFilmWidth()),this.projectionMatrix.makePerspective(a,a+s,n,n-i,t,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let n=super.toJSON(t);return n.object.fov=this.fov,n.object.zoom=this.zoom,n.object.near=this.near,n.object.far=this.far,n.object.focus=this.focus,n.object.aspect=this.aspect,this.view!==null&&(n.object.view=Object.assign({},this.view)),n.object.filmGauge=this.filmGauge,n.object.filmOffset=this.filmOffset,n}},Rr=class extends Bc{constructor(t=-1,n=1,i=1,s=-1,a=.1,r=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=t,this.right=n,this.top=i,this.bottom=s,this.near=a,this.far=r,this.updateProjectionMatrix()}copy(t,n){return super.copy(t,n),this.left=t.left,this.right=t.right,this.top=t.top,this.bottom=t.bottom,this.near=t.near,this.far=t.far,this.zoom=t.zoom,this.view=t.view===null?null:Object.assign({},t.view),this}setViewOffset(t,n,i,s,a,r){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=n,this.view.offsetX=i,this.view.offsetY=s,this.view.width=a,this.view.height=r,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=(this.right-this.left)/(2*this.zoom),n=(this.top-this.bottom)/(2*this.zoom),i=(this.right+this.left)/2,s=(this.top+this.bottom)/2,a=i-t,r=i+t,o=s+n,l=s-n;if(this.view!==null&&this.view.enabled){let c=(this.right-this.left)/this.view.fullWidth/this.zoom,f=(this.top-this.bottom)/this.view.fullHeight/this.zoom;a+=c*this.view.offsetX,r=a+c*this.view.width,o-=f*this.view.offsetY,l=o-f*this.view.height}this.projectionMatrix.makeOrthographic(a,r,o,l,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let n=super.toJSON(t);return n.object.zoom=this.zoom,n.object.left=this.left,n.object.right=this.right,n.object.top=this.top,n.object.bottom=this.bottom,n.object.near=this.near,n.object.far=this.far,this.view!==null&&(n.object.view=Object.assign({},this.view)),n}},M0=class extends Vf{constructor(){super(new Rr(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},rl=class extends Pc{constructor(t,n){super(t,n),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(Cn.DEFAULT_UP),this.updateMatrix(),this.target=new Cn,this.shadow=new M0}dispose(){super.dispose(),this.shadow.dispose()}copy(t){return super.copy(t),this.target=t.target.clone(),this.shadow=t.shadow.clone(),this}toJSON(t){let n=super.toJSON(t);return n.object.shadow=this.shadow.toJSON(),n.object.target=this.target.uuid,n}},Yo=-90,Zo=1,ol=class extends Cn{constructor(t,n,i){super(),this.type="CubeCamera",this.renderTarget=i,this.coordinateSystem=null,this.activeMipmapLevel=0;let s=new gi(Yo,Zo,t,n);s.layers=this.layers,this.add(s);let a=new gi(Yo,Zo,t,n);a.layers=this.layers,this.add(a);let r=new gi(Yo,Zo,t,n);r.layers=this.layers,this.add(r);let o=new gi(Yo,Zo,t,n);o.layers=this.layers,this.add(o);let l=new gi(Yo,Zo,t,n);l.layers=this.layers,this.add(l);let c=new gi(Yo,Zo,t,n);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){let t=this.coordinateSystem,n=this.children.concat(),[i,s,a,r,o,l]=n;for(let c of n)this.remove(c);if(t===Di)i.up.set(0,1,0),i.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),a.up.set(0,0,-1),a.lookAt(0,1,0),r.up.set(0,0,1),r.lookAt(0,-1,0),o.up.set(0,1,0),o.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(t===Qo)i.up.set(0,-1,0),i.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),a.up.set(0,0,1),a.lookAt(0,1,0),r.up.set(0,0,-1),r.lookAt(0,-1,0),o.up.set(0,-1,0),o.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+t);for(let c of n)this.add(c),c.updateMatrixWorld()}update(t,n){this.parent===null&&this.updateMatrixWorld();let{renderTarget:i,activeMipmapLevel:s}=this;this.coordinateSystem!==t.coordinateSystem&&(this.coordinateSystem=t.coordinateSystem,this.updateCoordinateSystem());let[a,r,o,l,c,f]=this.children,p=t.getRenderTarget(),h=t.getActiveCubeFace(),d=t.getActiveMipmapLevel(),_=t.xr.enabled;t.xr.enabled=!1;let b=i.texture.mipmapsAutoUpdate;i.texture.mipmapsAutoUpdate=!1;let g=!1;t.isWebGLRenderer===!0?g=t.state.buffers.depth.getReversed():g=t.reversedDepthBuffer,t.setRenderTarget(i,0,s),g&&t.autoClear===!1&&t.clearDepth(),t.render(n,a),t.setRenderTarget(i,1,s),g&&t.autoClear===!1&&t.clearDepth(),t.render(n,r),t.setRenderTarget(i,2,s),g&&t.autoClear===!1&&t.clearDepth(),t.render(n,o),t.setRenderTarget(i,3,s),g&&t.autoClear===!1&&t.clearDepth(),t.render(n,l),t.setRenderTarget(i,4,s),g&&t.autoClear===!1&&t.clearDepth(),t.render(n,c),i.texture.mipmapsAutoUpdate=b,t.setRenderTarget(i,5,s),g&&t.autoClear===!1&&t.clearDepth(),t.render(n,f),t.setRenderTarget(p,h,d),t.xr.enabled=_,i.texture.needsPMREMUpdate=!0}},kf=class extends gi{constructor(t=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=t,this.perCameraFrustumCulled=!1}},ev="\\[\\]\\.:\\/",FC=new RegExp("["+ev+"]","g"),nv="[^"+ev+"]",BC="[^"+ev.replace("\\.","")+"]",zC=/((?:WC+[\/:])*)/.source.replace("WC",nv),HC=/(WCOD+)?/.source.replace("WCOD",BC),GC=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",nv),VC=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",nv),kC=new RegExp("^"+zC+HC+GC+VC+"$"),XC=["material","materials","bones","map"],E0=class{constructor(t,n,i){let s=i||Oe.parseTrackName(n);this._targetGroup=t,this._bindings=t.subscribe_(n,s)}getValue(t,n){this.bind();let i=this._targetGroup.nCachedObjects_,s=this._bindings[i];s!==void 0&&s.getValue(t,n)}setValue(t,n){let i=this._bindings;for(let s=this._targetGroup.nCachedObjects_,a=i.length;s!==a;++s)i[s].setValue(t,n)}bind(){let t=this._bindings;for(let n=this._targetGroup.nCachedObjects_,i=t.length;n!==i;++n)t[n].bind()}unbind(){let t=this._bindings;for(let n=this._targetGroup.nCachedObjects_,i=t.length;n!==i;++n)t[n].unbind()}},Oe=class e{constructor(t,n,i){this.path=n,this.parsedPath=i||e.parseTrackName(n),this.node=e.findNode(t,this.parsedPath.nodeName),this.rootNode=t,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(t,n,i){return t&&t.isAnimationObjectGroup?new e.Composite(t,n,i):new e(t,n,i)}static sanitizeNodeName(t){return t.replace(/\s/g,"_").replace(FC,"")}static parseTrackName(t){let n=kC.exec(t);if(n===null)throw new Error("THREE.PropertyBinding: Cannot parse trackName: "+t);let i={nodeName:n[2],objectName:n[3],objectIndex:n[4],propertyName:n[5],propertyIndex:n[6]},s=i.nodeName&&i.nodeName.lastIndexOf(".");if(s!==void 0&&s!==-1){let a=i.nodeName.substring(s+1);XC.indexOf(a)!==-1&&(i.nodeName=i.nodeName.substring(0,s),i.objectName=a)}if(i.propertyName===null||i.propertyName.length===0)throw new Error("THREE.PropertyBinding: can not parse propertyName from trackName: "+t);return i}static findNode(t,n){if(n===void 0||n===""||n==="."||n===-1||n===t.name||n===t.uuid)return t;if(t.skeleton){let i=t.skeleton.getBoneByName(n);if(i!==void 0)return i}if(t.children){let i=function(a){for(let r=0;r<a.length;r++){let o=a[r];if(o.name===n||o.uuid===n)return o;let l=i(o.children);if(l)return l}return null},s=i(t.children);if(s)return s}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(t,n){t[n]=this.targetObject[this.propertyName]}_getValue_array(t,n){let i=this.resolvedProperty;for(let s=0,a=i.length;s!==a;++s)t[n++]=i[s]}_getValue_arrayElement(t,n){t[n]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(t,n){this.resolvedProperty.toArray(t,n)}_setValue_direct(t,n){this.targetObject[this.propertyName]=t[n]}_setValue_direct_setNeedsUpdate(t,n){this.targetObject[this.propertyName]=t[n],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(t,n){this.targetObject[this.propertyName]=t[n],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(t,n){let i=this.resolvedProperty;for(let s=0,a=i.length;s!==a;++s)i[s]=t[n++]}_setValue_array_setNeedsUpdate(t,n){let i=this.resolvedProperty;for(let s=0,a=i.length;s!==a;++s)i[s]=t[n++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(t,n){let i=this.resolvedProperty;for(let s=0,a=i.length;s!==a;++s)i[s]=t[n++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(t,n){this.resolvedProperty[this.propertyIndex]=t[n]}_setValue_arrayElement_setNeedsUpdate(t,n){this.resolvedProperty[this.propertyIndex]=t[n],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(t,n){this.resolvedProperty[this.propertyIndex]=t[n],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(t,n){this.resolvedProperty.fromArray(t,n)}_setValue_fromArray_setNeedsUpdate(t,n){this.resolvedProperty.fromArray(t,n),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(t,n){this.resolvedProperty.fromArray(t,n),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(t,n){this.bind(),this.getValue(t,n)}_setValue_unbound(t,n){this.bind(),this.setValue(t,n)}bind(){let t=this.node,n=this.parsedPath,i=n.objectName,s=n.propertyName,a=n.propertyIndex;if(t||(t=e.findNode(this.rootNode,n.nodeName),this.node=t),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!t){zt("PropertyBinding: No target node found for track: "+this.path+".");return}if(i){let c=n.objectIndex;switch(i){case"materials":if(!t.material){Gt("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.materials){Gt("PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}t=t.material.materials;break;case"bones":if(!t.skeleton){Gt("PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}t=t.skeleton.bones;for(let f=0;f<t.length;f++)if(t[f].name===c){c=f;break}break;case"map":if("map"in t){t=t.map;break}if(!t.material){Gt("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.map){Gt("PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}t=t.material.map;break;default:if(t[i]===void 0){Gt("PropertyBinding: Can not bind to objectName of node undefined.",this);return}t=t[i]}if(c!==void 0){if(t[c]===void 0){Gt("PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,t);return}t=t[c]}}let r=t[s];if(r===void 0){let c=n.nodeName;Gt("PropertyBinding: Trying to update property for track: "+c+"."+s+" but it wasn't found.",t);return}let o=this.Versioning.None;this.targetObject=t,t.isMaterial===!0?o=this.Versioning.NeedsUpdate:t.isObject3D===!0&&(o=this.Versioning.MatrixWorldNeedsUpdate);let l=this.BindingType.Direct;if(a!==void 0){if(s==="morphTargetInfluences"){if(!t.geometry){Gt("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!t.geometry.morphAttributes){Gt("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}t.morphTargetDictionary[a]!==void 0&&(a=t.morphTargetDictionary[a])}l=this.BindingType.ArrayElement,this.resolvedProperty=r,this.propertyIndex=a}else r.fromArray!==void 0&&r.toArray!==void 0?(l=this.BindingType.HasFromToArray,this.resolvedProperty=r):Array.isArray(r)?(l=this.BindingType.EntireArray,this.resolvedProperty=r):this.propertyName=s;this.getValue=this.GetterByBindingType[l],this.setValue=this.SetterByBindingTypeAndVersioning[l][o]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};Oe.Composite=E0;Oe.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};Oe.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};Oe.prototype.GetterByBindingType=[Oe.prototype._getValue_direct,Oe.prototype._getValue_array,Oe.prototype._getValue_arrayElement,Oe.prototype._getValue_toArray];Oe.prototype.SetterByBindingTypeAndVersioning=[[Oe.prototype._setValue_direct,Oe.prototype._setValue_direct_setNeedsUpdate,Oe.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[Oe.prototype._setValue_array,Oe.prototype._setValue_array_setNeedsUpdate,Oe.prototype._setValue_array_setMatrixWorldNeedsUpdate],[Oe.prototype._setValue_arrayElement,Oe.prototype._setValue_arrayElement_setNeedsUpdate,Oe.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[Oe.prototype._setValue_fromArray,Oe.prototype._setValue_fromArray_setNeedsUpdate,Oe.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];jD=new Float32Array(1),BM=new Ie,zc=class{constructor(t,n,i=0,s=1/0){this.ray=new Rc(t,n),this.near=i,this.far=s,this.camera=null,this.layers=new tl,this.params={Mesh:{},Line:{threshold:1},LOD:{},Points:{threshold:1},Sprite:{}}}set(t,n){this.ray.set(t,n)}setFromCamera(t,n){n.isPerspectiveCamera?(this.ray.origin.setFromMatrixPosition(n.matrixWorld),this.ray.direction.set(t.x,t.y,.5).unproject(n).sub(this.ray.origin).normalize(),this.camera=n):n.isOrthographicCamera?(this.ray.origin.set(t.x,t.y,n.projectionMatrix.elements[14]).unproject(n),this.ray.direction.set(0,0,-1).transformDirection(n.matrixWorld),this.camera=n):Gt("Raycaster: Unsupported camera type: "+n.type)}setFromXRController(t){return BM.identity().extractRotation(t.matrixWorld),this.ray.origin.setFromMatrixPosition(t.matrixWorld),this.ray.direction.set(0,0,-1).applyMatrix4(BM),this}intersectObject(t,n=!0,i=[]){return T0(t,this,i,n),i.sort(zM),i}intersectObjects(t,n=!0,i=[]){for(let s=0,a=t.length;s<a;s++)T0(t[s],this,i,n);return i.sort(zM),i}};lv=class lv{constructor(t,n,i,s){this.elements=[1,0,0,1],t!==void 0&&this.set(t,n,i,s)}identity(){return this.set(1,0,0,1),this}fromArray(t,n=0){for(let i=0;i<4;i++)this.elements[i]=t[i+n];return this}set(t,n,i,s){let a=this.elements;return a[0]=t,a[2]=n,a[1]=i,a[3]=s,this}};lv.prototype.isMatrix2=!0;w0=lv;typeof __THREE_DEVTOOLS__!="undefined"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"187"}}));typeof window!="undefined"&&(window.__THREE__?zt("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="187")});function Z1(){let e=null,t=!1,n=null,i=null;function s(a,r){i=e.requestAnimationFrame(s),n(a,r)}return{start:function(){t!==!0&&n!==null&&e!==null&&(i=e.requestAnimationFrame(s),t=!0)},stop:function(){e!==null&&e.cancelAnimationFrame(i),t=!1},setAnimationLoop:function(a){n=a},setContext:function(a){e=a}}}function YC(e){let t=new WeakMap;function n(o,l){let c=o.array,f=o.usage,p=c.byteLength,h=e.createBuffer();e.bindBuffer(l,h),e.bufferData(l,c,f),o.onUploadCallback();let d;if(c instanceof Float32Array)d=e.FLOAT;else if(typeof Float16Array!="undefined"&&c instanceof Float16Array)d=e.HALF_FLOAT;else if(c instanceof Uint16Array)o.isFloat16BufferAttribute?d=e.HALF_FLOAT:d=e.UNSIGNED_SHORT;else if(c instanceof Int16Array)d=e.SHORT;else if(c instanceof Uint32Array)d=e.UNSIGNED_INT;else if(c instanceof Int32Array)d=e.INT;else if(c instanceof Int8Array)d=e.BYTE;else if(c instanceof Uint8Array)d=e.UNSIGNED_BYTE;else if(c instanceof Uint8ClampedArray)d=e.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+c);return{buffer:h,type:d,bytesPerElement:c.BYTES_PER_ELEMENT,version:o.version,size:p}}function i(o,l,c){let f=l.array,p=l.updateRanges;if(e.bindBuffer(c,o),p.length===0)e.bufferSubData(c,0,f);else{p.sort((d,_)=>d.start-_.start);let h=0;for(let d=1;d<p.length;d++){let _=p[h],b=p[d];b.start<=_.start+_.count+1?_.count=Math.max(_.count,b.start+b.count-_.start):(++h,p[h]=b)}p.length=h+1;for(let d=0,_=p.length;d<_;d++){let b=p[d];e.bufferSubData(c,b.start*f.BYTES_PER_ELEMENT,f,b.start,b.count)}l.clearUpdateRanges()}l.onUploadCallback()}function s(o){return o.isInterleavedBufferAttribute&&(o=o.data),t.get(o)}function a(o){o.isInterleavedBufferAttribute&&(o=o.data);let l=t.get(o);l&&(e.deleteBuffer(l.buffer),t.delete(o))}function r(o,l){if(o.isInterleavedBufferAttribute&&(o=o.data),o.isGLBufferAttribute){let f=t.get(o);(!f||f.version<o.version)&&t.set(o,{buffer:o.buffer,type:o.type,bytesPerElement:o.elementSize,version:o.version});return}let c=t.get(o);if(c===void 0)t.set(o,n(o,l));else if(c.version<o.version){if(c.size!==o.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");i(c.buffer,o,l),c.version=o.version}}return{get:s,remove:a,update:r}}function CR(e,t,n,i,s,a){let r=new qt(0),o=s===!0?0:1,l,c,f=null,p=0,h=null;function d(m){let y=m.isScene===!0?m.background:null;if(y&&y.isTexture){let x=m.backgroundBlurriness>0;y=t.get(y,x)}return y}function _(m){let y=!1,x=d(m);x===null?g(r,o):x&&x.isColor&&(g(x,1),y=!0);let E=e.xr.getEnvironmentBlendMode();E==="additive"?n.buffers.color.setClear(0,0,0,1,a):E==="alpha-blend"&&n.buffers.color.setClear(0,0,0,0,a),(e.autoClear||y)&&(n.buffers.depth.setTest(!0),n.buffers.depth.setMask(!0),n.buffers.color.setMask(!0),e.clear(e.autoClearColor,e.autoClearDepth,e.autoClearStencil))}function b(m,y){let x=d(y);x&&x.isCubeTexture?(c===void 0&&(c=new Dt(new ye(1,1,1),new ms({name:"BackgroundCubeMaterial",uniforms:Or(_s.backgroundCube.uniforms),vertexShader:_s.backgroundCube.vertexShader,fragmentShader:_s.backgroundCube.fragmentShader,side:Wn,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute("normal"),c.geometry.deleteAttribute("uv"),c.onBeforeRender=function(E,w,v){this.matrixWorld.copyPosition(v.matrixWorld)},Object.defineProperty(c.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),i.update(c)),c.material.uniforms.envMap.value=x,c.material.uniforms.backgroundBlurriness.value=y.backgroundBlurriness,c.material.uniforms.backgroundIntensity.value=y.backgroundIntensity,c.material.uniforms.backgroundRotation.value.setFromMatrix4(AR.makeRotationFromEuler(y.backgroundRotation)).transpose(),x.isRenderTargetTexture===!1&&c.material.uniforms.backgroundRotation.value.premultiply(K1),c.material.toneMapped=re.getTransfer(x.colorSpace)!==me,(f!==x||p!==x.version||h!==e.toneMapping)&&(c.material.needsUpdate=!0,f=x,p=x.version,h=e.toneMapping),c.layers.enableAll(),m.unshift(c,c.geometry,c.material,0,0,null)):x&&x.isTexture&&(l===void 0&&(l=new Dt(new Ks(2,2),new ms({name:"BackgroundMaterial",uniforms:Or(_s.background.uniforms),vertexShader:_s.background.vertexShader,fragmentShader:_s.background.fragmentShader,side:Ya,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute("normal"),Object.defineProperty(l.material,"map",{get:function(){return this.uniforms.t2D.value}}),i.update(l)),l.material.uniforms.t2D.value=x,l.material.uniforms.backgroundIntensity.value=y.backgroundIntensity,l.material.toneMapped=re.getTransfer(x.colorSpace)!==me,x.matrixAutoUpdate===!0&&x.updateMatrix(),l.material.uniforms.uvTransform.value.copy(x.matrix),(f!==x||p!==x.version||h!==e.toneMapping)&&(l.material.needsUpdate=!0,f=x,p=x.version,h=e.toneMapping),l.layers.enableAll(),m.unshift(l,l.geometry,l.material,0,0,null))}function g(m,y){m.getRGB(Ld,tv(e)),n.buffers.color.setClear(Ld.r,Ld.g,Ld.b,y,a)}function u(){c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0),l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0)}return{getClearColor:function(){return r},setClearColor:function(m,y=1){r.set(m),o=y,g(r,o)},getClearAlpha:function(){return o},setClearAlpha:function(m){o=m,g(r,o)},render:_,addToRenderList:b,dispose:u}}function RR(e,t){let n=e.getParameter(e.MAX_VERTEX_ATTRIBS),i={},s=h(null),a=s,r=!1;function o(D,O,H,U,W){let Y=!1,k=p(D,U,H,O);a!==k&&(a=k,c(a.object)),Y=d(D,U,H,W),Y&&_(D,U,H,W),W!==null&&t.update(W,e.ELEMENT_ARRAY_BUFFER),(Y||r)&&(r=!1,x(D,O,H,U),W!==null&&e.bindBuffer(e.ELEMENT_ARRAY_BUFFER,t.get(W).buffer))}function l(){return e.createVertexArray()}function c(D){return e.bindVertexArray(D)}function f(D){return e.deleteVertexArray(D)}function p(D,O,H,U){let W=U.wireframe===!0,Y=i[O.id];Y===void 0&&(Y={},i[O.id]=Y);let k=D.isInstancedMesh===!0?D.id:0,st=Y[k];st===void 0&&(st={},Y[k]=st);let q=st[H.id];q===void 0&&(q={},st[H.id]=q);let et=q[W];return et===void 0&&(et=h(l()),q[W]=et),et}function h(D){let O=[],H=[],U=[];for(let W=0;W<n;W++)O[W]=0,H[W]=0,U[W]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:O,enabledAttributes:H,attributeDivisors:U,object:D,attributes:{},index:null}}function d(D,O,H,U){let W=a.attributes,Y=O.attributes,k=0,st=H.getAttributes();for(let q in st)if(st[q].location>=0){let nt=W[q],St=Y[q];if(St===void 0&&(q==="instanceMatrix"&&D.instanceMatrix&&(St=D.instanceMatrix),q==="instanceColor"&&D.instanceColor&&(St=D.instanceColor)),nt===void 0||nt.attribute!==St||St&&nt.data!==St.data)return!0;k++}return a.attributesNum!==k||a.index!==U}function _(D,O,H,U){let W={},Y=O.attributes,k=0,st=H.getAttributes();for(let q in st)if(st[q].location>=0){let nt=Y[q];nt===void 0&&(q==="instanceMatrix"&&D.instanceMatrix&&(nt=D.instanceMatrix),q==="instanceColor"&&D.instanceColor&&(nt=D.instanceColor));let St={};St.attribute=nt,nt&&nt.data&&(St.data=nt.data),W[q]=St,k++}a.attributes=W,a.attributesNum=k,a.index=U}function b(){let D=a.newAttributes;for(let O=0,H=D.length;O<H;O++)D[O]=0}function g(D){u(D,0)}function u(D,O){let H=a.newAttributes,U=a.enabledAttributes,W=a.attributeDivisors;H[D]=1,U[D]===0&&(e.enableVertexAttribArray(D),U[D]=1),W[D]!==O&&(e.vertexAttribDivisor(D,O),W[D]=O)}function m(){let D=a.newAttributes,O=a.enabledAttributes;for(let H=0,U=O.length;H<U;H++)O[H]!==D[H]&&(e.disableVertexAttribArray(H),O[H]=0)}function y(D,O,H,U,W,Y,k){k===!0?e.vertexAttribIPointer(D,O,H,W,Y):e.vertexAttribPointer(D,O,H,U,W,Y)}function x(D,O,H,U){b();let W=U.attributes,Y=H.getAttributes(),k=O.defaultAttributeValues;for(let st in Y){let q=Y[st];if(q.location>=0){let et=W[st];if(et===void 0&&(st==="instanceMatrix"&&D.instanceMatrix&&(et=D.instanceMatrix),st==="instanceColor"&&D.instanceColor&&(et=D.instanceColor)),et!==void 0){let nt=et.normalized,St=et.itemSize,Ft=t.get(et);if(Ft===void 0)continue;let K=Ft.buffer,pt=Ft.type,bt=Ft.bytesPerElement,Rt=pt===e.INT||pt===e.UNSIGNED_INT||et.gpuType===Kf;if(et.isInterleavedBufferAttribute){let gt=et.data,Bt=gt.isInterleavedBuffer===!0?gt.stride:gt.itemSize,Se=et.offset;if(gt.isInstancedInterleavedBuffer||gt.isInstancedBufferAttribute){for(let Nt=0;Nt<q.locationSize;Nt++)u(q.location+Nt,gt.meshPerAttribute);D.isInstancedMesh!==!0&&U._maxInstanceCount===void 0&&(U._maxInstanceCount=gt.meshPerAttribute*gt.count)}else for(let Nt=0;Nt<q.locationSize;Nt++)g(q.location+Nt);e.bindBuffer(e.ARRAY_BUFFER,K);for(let Nt=0;Nt<q.locationSize;Nt++)y(q.location+Nt,St/q.locationSize,pt,nt,Bt*bt,(Se+St/q.locationSize*Nt)*bt,Rt)}else{if(et.isInstancedBufferAttribute){for(let gt=0;gt<q.locationSize;gt++)u(q.location+gt,et.meshPerAttribute);D.isInstancedMesh!==!0&&U._maxInstanceCount===void 0&&(U._maxInstanceCount=et.meshPerAttribute*et.count)}else for(let gt=0;gt<q.locationSize;gt++)g(q.location+gt);e.bindBuffer(e.ARRAY_BUFFER,K);for(let gt=0;gt<q.locationSize;gt++)y(q.location+gt,St/q.locationSize,pt,nt,St*bt,St/q.locationSize*gt*bt,Rt)}}else if(k!==void 0){let nt=k[st];if(nt!==void 0)switch(nt.length){case 2:e.vertexAttrib2fv(q.location,nt);break;case 3:e.vertexAttrib3fv(q.location,nt);break;case 4:e.vertexAttrib4fv(q.location,nt);break;default:e.vertexAttrib1fv(q.location,nt)}}}}m()}function E(){N();for(let D in i){let O=i[D];for(let H in O){let U=O[H];for(let W in U){let Y=U[W];for(let k in Y)f(Y[k].object),delete Y[k];delete U[W]}}delete i[D]}}function w(D){if(i[D.id]===void 0)return;let O=i[D.id];for(let H in O){let U=O[H];for(let W in U){let Y=U[W];for(let k in Y)f(Y[k].object),delete Y[k];delete U[W]}}delete i[D.id]}function v(D){for(let O in i){let H=i[O];for(let U in H){let W=H[U];if(W[D.id]===void 0)continue;let Y=W[D.id];for(let k in Y)f(Y[k].object),delete Y[k];delete W[D.id]}}}function M(D){for(let O in i){let H=i[O],U=D.isInstancedMesh===!0?D.id:0,W=H[U];if(W!==void 0){for(let Y in W){let k=W[Y];for(let st in k)f(k[st].object),delete k[st];delete W[Y]}delete H[U],Object.keys(H).length===0&&delete i[O]}}}function N(){R(),r=!0,a!==s&&(a=s,c(a.object))}function R(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:o,reset:N,resetDefaultState:R,dispose:E,releaseStatesOfGeometry:w,releaseStatesOfObject:M,releaseStatesOfProgram:v,initAttributes:b,enableAttribute:g,disableUnusedAttributes:m}}function NR(e,t,n){let i;function s(l){i=l}function a(l,c){e.drawArrays(i,l,c),n.update(c,i,1)}function r(l,c,f){f!==0&&(e.drawArraysInstanced(i,l,c,f),n.update(c,i,f))}function o(l,c,f){if(f===0)return;t.get("WEBGL_multi_draw").multiDrawArraysWEBGL(i,l,0,c,0,f);let h=0;for(let d=0;d<f;d++)h+=c[d];n.update(h,i,1)}this.setMode=s,this.render=a,this.renderInstances=r,this.renderMultiDraw=o}function DR(e,t,n,i){let s;function a(){if(s!==void 0)return s;if(t.has("EXT_texture_filter_anisotropic")===!0){let v=t.get("EXT_texture_filter_anisotropic");s=e.getParameter(v.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function r(v){return!(v!==Zi&&i.convert(v)!==e.getParameter(e.IMPLEMENTATION_COLOR_READ_FORMAT))}function o(v){let M=v===Yi&&(t.has("EXT_color_buffer_half_float")||t.has("EXT_color_buffer_float"));return!(v!==ei&&v!==qi&&!M&&i.convert(v)!==e.getParameter(e.IMPLEMENTATION_COLOR_READ_TYPE))}function l(v){if(v==="highp"){if(e.getShaderPrecisionFormat(e.VERTEX_SHADER,e.HIGH_FLOAT).precision>0&&e.getShaderPrecisionFormat(e.FRAGMENT_SHADER,e.HIGH_FLOAT).precision>0)return"highp";v="mediump"}return v==="mediump"&&e.getShaderPrecisionFormat(e.VERTEX_SHADER,e.MEDIUM_FLOAT).precision>0&&e.getShaderPrecisionFormat(e.FRAGMENT_SHADER,e.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let c=n.precision!==void 0?n.precision:"highp",f=l(c);f!==c&&(zt("WebGLRenderer:",c,"not supported, using",f,"instead."),c=f);let p=n.reversedDepthBuffer===!0&&t.has("EXT_clip_control"),h=n.logarithmicDepthBuffer===!0&&p===!1;n.reversedDepthBuffer===!0&&p===!1&&zt("WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer."),n.logarithmicDepthBuffer===!0&&p===!0&&zt("WebGLRenderer: Logarithmic depth buffer is ignored when reversed depth buffer is enabled.");let d=e.getParameter(e.MAX_TEXTURE_IMAGE_UNITS),_=e.getParameter(e.MAX_VERTEX_TEXTURE_IMAGE_UNITS),b=e.getParameter(e.MAX_TEXTURE_SIZE),g=e.getParameter(e.MAX_CUBE_MAP_TEXTURE_SIZE),u=e.getParameter(e.MAX_VERTEX_ATTRIBS),m=e.getParameter(e.MAX_VERTEX_UNIFORM_VECTORS),y=e.getParameter(e.MAX_VARYING_VECTORS),x=e.getParameter(e.MAX_FRAGMENT_UNIFORM_VECTORS),E=e.getParameter(e.MAX_SAMPLES),w=e.getParameter(e.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:a,getMaxPrecision:l,textureFormatReadable:r,textureTypeReadable:o,precision:c,logarithmicDepthBuffer:h,reversedDepthBuffer:p,maxTextures:d,maxVertexTextures:_,maxTextureSize:b,maxCubemapSize:g,maxAttributes:u,maxVertexUniforms:m,maxVaryings:y,maxFragmentUniforms:x,maxSamples:E,samples:w}}function LR(e){let t=this,n=null,i=0,s=!1,a=!1,r=new Xi,o=new Vt,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(p,h){let d=p.length!==0||h||i!==0||s;return s=h,i=p.length,d},this.beginShadows=function(){a=!0,f(null)},this.endShadows=function(){a=!1},this.setGlobalState=function(p,h){n=f(p,h,0)},this.setState=function(p,h,d){let _=p.clippingPlanes,b=p.clipIntersection,g=p.clipShadows,u=e.get(p);if(!s||_===null||_.length===0||a&&!g)a?f(null):c();else{let m=a?0:i,y=m*4,x=u.clippingState||null;l.value=x,x=f(_,h,y,d);for(let E=0;E!==y;++E)x[E]=n[E];u.clippingState=x,this.numIntersection=b?this.numPlanes:0,this.numPlanes+=m}};function c(){l.value!==n&&(l.value=n,l.needsUpdate=i>0),t.numPlanes=i,t.numIntersection=0}function f(p,h,d,_){let b=p!==null?p.length:0,g=null;if(b!==0){if(g=l.value,_!==!0||g===null){let u=d+b*4,m=h.matrixWorldInverse;o.getNormalMatrix(m),(g===null||g.length<u)&&(g=new Float32Array(u));for(let y=0,x=d;y!==b;++y,x+=4)r.copy(p[y]).applyMatrix4(m,o),r.normal.toArray(g,x),g[x+3]=r.constant}l.value=g,l.needsUpdate=!0}return t.numPlanes=b,t.numIntersection=0,g}}function C1(e,t,n){return new jc(e,{minFilter:Qs,generateMipmaps:t,type:Yi,colorSpace:Sc,depthBuffer:n})}function $c(e,t,n){return new ms({name:e,uniforms:t,vertexShader:Jt.cube_vert,fragmentShader:n,side:Wn,blending:Nr,depthTest:!1,depthWrite:!1})}function BR(){return $c("PMREMGGXConvolution",{envMap:{value:null},roughness:{value:0},lodBias:{value:0}},`

		#define GGX_SAMPLES ${J1}u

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
	`)}function zR(){return $c("PMREMGGXIntegration",{envMap:{value:null},roughness:{value:0},sourceLod:{value:0},sourceSize:{value:Q1}},`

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
	`)}function HR(){return $c("PMREMSphericalGaussianBlur",{envMap:{value:null},sigma:{value:0}},`

		#define SAMPLES ${OR}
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
	`)}function R1(){return $c("PMREMEquirectangularToCubemap",{envMap:{value:null}},`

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
	`)}function N1(){return $c("PMREMCubemapToCubemap",{envMap:{value:null},flipEnvMap:{value:-1}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float flipEnvMap;

		void main() {

			gl_FragColor = vec4( textureCube( envMap, vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ) ).rgb, 1.0 );

		}
	`)}function GR(e){let t=new WeakMap,n=new WeakMap,i=null;function s(h,d=!1){return h==null?null:d?r(h):a(h)}function a(h){if(h&&h.isTexture){let d=h.mapping;if(d===qf||d===Yf)if(t.has(h)){let _=t.get(h).texture;return o(_,h.mapping)}else{let _=h.image;if(_&&_.height>0){let b=new jc(_.height);return b.fromEquirectangularTexture(e,h),t.set(h,b),h.addEventListener("dispose",c),o(b.texture,h.mapping)}else return null}}return h}function r(h){if(h&&h.isTexture&&h.isPMREMTexture!==!0){let d=h.mapping,_=d===qf||d===Yf,b=d===Lr||d===ul;if(_||b){let g=n.get(h),u=g!==void 0?g.texture.pmremVersion:0;if(h.isRenderTargetTexture&&h.pmremVersion!==u)return i===null&&(i=new Od(e)),g=_?i.fromEquirectangular(h,g):i.fromCubemap(h,g),g.texture.pmremVersion=h.pmremVersion,n.set(h,g),g.texture;if(g!==void 0)return g.texture;{let m=h.image;return _&&m&&m.height>0||b&&m&&l(m)?(i===null&&(i=new Od(e)),g=_?i.fromEquirectangular(h):i.fromCubemap(h),g.texture.pmremVersion=h.pmremVersion,n.set(h,g),h.addEventListener("dispose",f),g.texture):null}}}return h}function o(h,d){return d===qf?h.mapping=Lr:d===Yf&&(h.mapping=ul),h}function l(h){let d=0,_=6;for(let b=0;b<_;b++)h[b]!==void 0&&d++;return d===_}function c(h){let d=h.target;d.removeEventListener("dispose",c);let _=t.get(d);_!==void 0&&(t.delete(d),_.dispose())}function f(h){let d=h.target;d.removeEventListener("dispose",f);let _=n.get(d);_!==void 0&&(n.delete(d),_.dispose())}function p(){t=new WeakMap,n=new WeakMap,i!==null&&(i.dispose(),i=null)}return{get:s,dispose:p}}function VR(e){let t={};function n(i){if(t[i]!==void 0)return t[i];let s=e.getExtension(i);return t[i]=s,s}return{has:function(i){return n(i)!==null},init:function(){n("EXT_color_buffer_float"),n("WEBGL_clip_cull_distance"),n("OES_texture_float_linear"),n("EXT_color_buffer_half_float"),n("WEBGL_multisampled_render_to_texture"),n("WEBGL_render_shared_exponent")},get:function(i){let s=n(i);return s===null&&Ar("WebGLRenderer: "+i+" extension not supported."),s}}}function kR(e,t,n,i){let s={},a=new WeakMap,r=new FinalizationRegistry(_=>delete s[_]);function o(_){l(_.target)}function l(_){_.index!==null&&t.remove(_.index);for(let g in _.attributes)t.remove(_.attributes[g]);_.removeEventListener("dispose",o),delete s[_.id],r.unregister(_);let b=a.get(_);b&&(t.remove(b),a.delete(_)),i.releaseStatesOfGeometry(_),_.isInstancedBufferGeometry===!0&&delete _._maxInstanceCount,n.memory.geometries--}function c(_,b){return s[b.id]!==void 0||(b.addEventListener("dispose",o),s[b.id]=new WeakRef(b),r.register(b,b.id,b),n.memory.geometries++),b}function f(_){let b=_.attributes;for(let g in b)t.update(b[g],e.ARRAY_BUFFER)}function p(_){let b=_.index,g=_.attributes.position,u=0;if(g===void 0)return;let m=b!==null?b.array.length:g.array.length/3-1,y=g.count>=65535?Cc:Ac,x=new y(Math.ceil(m/3)*6,1),E=x.array;if(b!==null){let v=b.array;u=b.version;for(let M=0,N=0;M<m;M+=3){let R=v[M+0],D=v[M+1],O=v[M+2];E[N++]=R,E[N++]=D,E[N++]=D,E[N++]=O,E[N++]=O,E[N++]=R}}else{u=g.version;for(let v=0,M=0;v<m;v+=3){let N=v+0,R=v+1,D=v+2;E[M++]=N,E[M++]=R,E[M++]=R,E[M++]=D,E[M++]=D,E[M++]=N}}x.version=u;let w=a.get(_);w&&t.remove(w),a.set(_,x)}function h(_){let b=a.get(_);if(b){let g=_.index;g!==null&&b.version<g.version&&p(_)}else p(_);return a.get(_)}function d(){for(let _ in s){let b=s[_].deref();b!==void 0&&l(b)}}return{get:c,update:f,getWireframeAttribute:h,dispose:d}}function XR(e,t,n){let i;function s(p){i=p}let a,r;function o(p){a=p.type,r=p.bytesPerElement}function l(p,h){e.drawElements(i,h,a,p*r),n.update(h,i,1)}function c(p,h,d){d!==0&&(e.drawElementsInstanced(i,h,a,p*r,d),n.update(h,i,d))}function f(p,h,d){if(d===0)return;t.get("WEBGL_multi_draw").multiDrawElementsWEBGL(i,h,0,a,p,0,d);let b=0;for(let g=0;g<d;g++)b+=h[g];n.update(b,i,1)}this.setMode=s,this.setIndex=o,this.render=l,this.renderInstances=c,this.renderMultiDraw=f}function WR(e){let t={geometries:0,textures:0},n={frame:0,calls:0,triangles:0,points:0,lines:0};function i(a,r,o){switch(n.calls++,r){case e.TRIANGLES:n.triangles+=o*(a/3);break;case e.LINES:n.lines+=o*(a/2);break;case e.LINE_STRIP:n.lines+=o*(a-1);break;case e.LINE_LOOP:n.lines+=o*a;break;case e.POINTS:n.points+=o*a;break;default:Gt("WebGLInfo: Unknown draw mode:",r);break}}function s(){n.calls=0,n.triangles=0,n.points=0,n.lines=0}return{memory:t,render:n,programs:null,autoReset:!0,reset:s,update:i}}function qR(e,t,n){let i=new WeakMap,s=new He;function a(r,o,l){let c=r.morphTargetInfluences,f=o.morphAttributes.position||o.morphAttributes.normal||o.morphAttributes.color,p=f!==void 0?f.length:0,h=i.get(o);if(h===void 0||h.count!==p){let N=function(){v.dispose(),i.delete(o),o.removeEventListener("dispose",N)};h!==void 0&&h.texture.dispose();let d=o.morphAttributes.position!==void 0,_=o.morphAttributes.normal!==void 0,b=o.morphAttributes.color!==void 0,g=o.morphAttributes.position||[],u=o.morphAttributes.normal||[],m=o.morphAttributes.color||[],y=0;d===!0&&(y=1),_===!0&&(y=2),b===!0&&(y=3);let x=o.attributes.position.count*y,E=1;x>t.maxTextureSize&&(E=Math.ceil(x/t.maxTextureSize),x=t.maxTextureSize);let w=new Float32Array(x*E*4*p),v=new Tc(w,x,E,p);v.type=qi,v.needsUpdate=!0;let M=y*4;for(let R=0;R<p;R++){let D=g[R],O=u[R],H=m[R],U=x*E*4*R;for(let W=0;W<D.count;W++){let Y=W*M;d===!0&&(s.fromBufferAttribute(D,W),w[U+Y+0]=s.x,w[U+Y+1]=s.y,w[U+Y+2]=s.z,w[U+Y+3]=0),_===!0&&(s.fromBufferAttribute(O,W),w[U+Y+4]=s.x,w[U+Y+5]=s.y,w[U+Y+6]=s.z,w[U+Y+7]=0),b===!0&&(s.fromBufferAttribute(H,W),w[U+Y+8]=s.x,w[U+Y+9]=s.y,w[U+Y+10]=s.z,w[U+Y+11]=H.itemSize===4?s.w:1)}}h={count:p,texture:v,size:new $t(x,E)},i.set(o,h),o.addEventListener("dispose",N)}if(r.isInstancedMesh===!0&&r.morphTexture!==null)l.getUniforms().setValue(e,"morphTexture",r.morphTexture,n);else{let d=0;for(let b=0;b<c.length;b++)d+=c[b];let _=o.morphTargetsRelative?1:1-d;l.getUniforms().setValue(e,"morphTargetBaseInfluence",_),l.getUniforms().setValue(e,"morphTargetInfluences",c)}l.getUniforms().setValue(e,"morphTargetsTexture",h.texture,n),l.getUniforms().setValue(e,"morphTargetsTextureSize",h.size)}return{update:a}}function YR(e,t,n,i,s){let a=new WeakMap;function r(c){let f=s.render.frame,p=c.geometry,h=t.get(c,p);if(a.get(h)!==f&&(t.update(h),a.set(h,f)),c.isInstancedMesh&&(c.hasEventListener("dispose",l)===!1&&c.addEventListener("dispose",l),a.get(c)!==f&&(n.update(c.instanceMatrix,e.ARRAY_BUFFER),c.instanceColor!==null&&n.update(c.instanceColor,e.ARRAY_BUFFER),a.set(c,f))),c.isSkinnedMesh){let d=c.skeleton;a.get(d)!==f&&(d.update(),a.set(d,f))}return h}function o(){a=new WeakMap}function l(c){let f=c.target;f.removeEventListener("dispose",l),i.releaseStatesOfObject(f),n.remove(f.instanceMatrix),f.instanceColor!==null&&n.remove(f.instanceColor)}return{update:r,dispose:o}}function KR(e,t,n,i,s,a){let r=new vi(t,n,{type:e,depthBuffer:s,stencilBuffer:a,samples:i?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1}),o=null,l=null,c=null,f=new Li;f.setAttribute("position",new ze([-1,3,0,-1,-1,0,3,-1,0],3)),f.setAttribute("uv",new ze([0,2,0,0,2,0],2));let p=new Rf({uniforms:{tDiffuse:{value:null}},vertexShader:`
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
			}`,depthTest:!1,depthWrite:!1}),h=new Dt(f,p),d=new Rr(-1,1,1,-1,0,1),_=null,b=null,g=!1,u,m=null,y=[],x=!1;this.setSize=function(E,w){r.setSize(E,w),o!==null&&o.setSize(E,w),l!==null&&l.setSize(E,w);for(let v=0;v<y.length;v++){let M=y[v];M.setSize&&M.setSize(E,w)}},this.setEffects=function(E){y=E,x=y.length>0&&y[0].isRenderPass===!0;let w=r.width,v=r.height;y.length>0&&o===null&&(o=new vi(w,v,{type:Yi,depthBuffer:!1,stencilBuffer:!1}),l=new vi(w,v,{type:Yi,depthBuffer:!1,stencilBuffer:!1}));let M=s===!0&&y.some(N=>N.needsDepthTexture===!0);M!==(r.depthTexture!==null)&&(M===!0&&c===null&&(c=new Zs(w,v),a===!0&&(c.format=js,c.type=Ur)),r.dispose(),r.depthTexture=M?c:null,r.resolveDepthBuffer=M,r.storeMultisampledDepthBuffer=M);for(let N=0;N<y.length;N++){let R=y[N];R.setSize&&R.setSize(w,v),M&&R.needsDepthTexture===!0&&R.setDepthTexture&&R.setDepthTexture(c)}},this.begin=function(E,w){if(g||E.toneMapping===gs&&y.length===0)return!1;if(m=w,w!==null){let v=w.width,M=w.height;(r.width!==v||r.height!==M)&&this.setSize(v,M)}return x===!1&&E.setRenderTarget(r),u=E.toneMapping,E.toneMapping=gs,!0},this.hasRenderPass=function(){return x},this.end=function(E,w){E.toneMapping=u,g=!0;let v=r,M=o;for(let N=0;N<y.length;N++){let R=y[N];R.enabled!==!1&&(R.render(E,M,v,w),R.needsSwap!==!1&&(v=M,M=M===o?l:o))}if(_!==E.outputColorSpace||b!==E.toneMapping){_=E.outputColorSpace,b=E.toneMapping,p.defines={},re.getTransfer(_)===me&&(p.defines.SRGB_TRANSFER="");let N=ZR[b];N&&(p.defines[N]=""),p.needsUpdate=!0}p.uniforms.tDiffuse.value=v.texture,E.setRenderTarget(m),E.render(h,d),m=null,g=!1},this.isCompositing=function(){return g},this.dispose=function(){r.dispose(),o!==null&&o.dispose(),l!==null&&l.dispose(),f.dispose(),p.dispose()}}function dl(e,t,n){let i=e[0];if(i<=0||i>0)return e;let s=t*n,a=D1[s];if(a===void 0&&(a=new Float32Array(s),D1[s]=a),t!==0){i.toArray(a,0);for(let r=1,o=0;r!==t;++r)o+=n,e[r].toArray(a,o)}return a}function en(e,t){if(e.length!==t.length)return!1;for(let n=0,i=e.length;n<i;n++)if(e[n]!==t[n])return!1;return!0}function nn(e,t){for(let n=0,i=t.length;n<i;n++)e[n]=t[n]}function Pd(e,t){let n=L1[t];n===void 0&&(n=new Int32Array(t),L1[t]=n);for(let i=0;i!==t;++i)n[i]=e.allocateTextureUnit();return n}function JR(e,t){let n=this.cache;n[0]!==t&&(e.uniform1f(this.addr,t),n[0]=t)}function QR(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y)&&(e.uniform2f(this.addr,t.x,t.y),n[0]=t.x,n[1]=t.y);else{if(en(n,t))return;e.uniform2fv(this.addr,t),nn(n,t)}}function jR(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z)&&(e.uniform3f(this.addr,t.x,t.y,t.z),n[0]=t.x,n[1]=t.y,n[2]=t.z);else if(t.r!==void 0)(n[0]!==t.r||n[1]!==t.g||n[2]!==t.b)&&(e.uniform3f(this.addr,t.r,t.g,t.b),n[0]=t.r,n[1]=t.g,n[2]=t.b);else{if(en(n,t))return;e.uniform3fv(this.addr,t),nn(n,t)}}function $R(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z||n[3]!==t.w)&&(e.uniform4f(this.addr,t.x,t.y,t.z,t.w),n[0]=t.x,n[1]=t.y,n[2]=t.z,n[3]=t.w);else{if(en(n,t))return;e.uniform4fv(this.addr,t),nn(n,t)}}function tN(e,t){let n=this.cache,i=t.elements;if(i===void 0){if(en(n,t))return;e.uniformMatrix2fv(this.addr,!1,t),nn(n,t)}else{if(en(n,i))return;I1.set(i),e.uniformMatrix2fv(this.addr,!1,I1),nn(n,i)}}function eN(e,t){let n=this.cache,i=t.elements;if(i===void 0){if(en(n,t))return;e.uniformMatrix3fv(this.addr,!1,t),nn(n,t)}else{if(en(n,i))return;O1.set(i),e.uniformMatrix3fv(this.addr,!1,O1),nn(n,i)}}function nN(e,t){let n=this.cache,i=t.elements;if(i===void 0){if(en(n,t))return;e.uniformMatrix4fv(this.addr,!1,t),nn(n,t)}else{if(en(n,i))return;U1.set(i),e.uniformMatrix4fv(this.addr,!1,U1),nn(n,i)}}function iN(e,t){let n=this.cache;n[0]!==t&&(e.uniform1i(this.addr,t),n[0]=t)}function sN(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y)&&(e.uniform2i(this.addr,t.x,t.y),n[0]=t.x,n[1]=t.y);else{if(en(n,t))return;e.uniform2iv(this.addr,t),nn(n,t)}}function aN(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z)&&(e.uniform3i(this.addr,t.x,t.y,t.z),n[0]=t.x,n[1]=t.y,n[2]=t.z);else{if(en(n,t))return;e.uniform3iv(this.addr,t),nn(n,t)}}function rN(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z||n[3]!==t.w)&&(e.uniform4i(this.addr,t.x,t.y,t.z,t.w),n[0]=t.x,n[1]=t.y,n[2]=t.z,n[3]=t.w);else{if(en(n,t))return;e.uniform4iv(this.addr,t),nn(n,t)}}function oN(e,t){let n=this.cache;n[0]!==t&&(e.uniform1ui(this.addr,t),n[0]=t)}function lN(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y)&&(e.uniform2ui(this.addr,t.x,t.y),n[0]=t.x,n[1]=t.y);else{if(en(n,t))return;e.uniform2uiv(this.addr,t),nn(n,t)}}function cN(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z)&&(e.uniform3ui(this.addr,t.x,t.y,t.z),n[0]=t.x,n[1]=t.y,n[2]=t.z);else{if(en(n,t))return;e.uniform3uiv(this.addr,t),nn(n,t)}}function uN(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z||n[3]!==t.w)&&(e.uniform4ui(this.addr,t.x,t.y,t.z,t.w),n[0]=t.x,n[1]=t.y,n[2]=t.z,n[3]=t.w);else{if(en(n,t))return;e.uniform4uiv(this.addr,t),nn(n,t)}}function Fd(e){return e.version===0&&(e.compareFunction=J0,e.needsUpdate=!0),e}function hN(e,t,n){let i=this.cache,s=n.allocateTextureUnit();i[0]!==s&&(e.uniform1i(this.addr,s),i[0]=s);let a;this.type===e.SAMPLER_2D_SHADOW?a=Fd($1):a=j1,n.setTexture2D(t||a,s)}function fN(e,t,n){let i=this.cache,s=n.allocateTextureUnit();i[0]!==s&&(e.uniform1i(this.addr,s),i[0]=s),n.setTexture3D(t||nE,s)}function dN(e,t,n){let i=this.cache,s=n.allocateTextureUnit();i[0]!==s&&(e.uniform1i(this.addr,s),i[0]=s);let a;this.type===e.SAMPLER_CUBE_SHADOW?a=Fd(tE):a=iE,n.setTextureCube(t||a,s)}function pN(e,t,n){let i=this.cache,s=n.allocateTextureUnit();i[0]!==s&&(e.uniform1i(this.addr,s),i[0]=s),n.setTexture2DArray(t||eE,s)}function mN(e){switch(e){case 5126:return JR;case 35664:return QR;case 35665:return jR;case 35666:return $R;case 35674:return tN;case 35675:return eN;case 35676:return nN;case 5124:case 35670:return iN;case 35667:case 35671:return sN;case 35668:case 35672:return aN;case 35669:case 35673:return rN;case 5125:return oN;case 36294:return lN;case 36295:return cN;case 36296:return uN;case 35678:case 36198:case 36298:case 36306:case 35682:return hN;case 35679:case 36299:case 36307:return fN;case 35680:case 36300:case 36308:case 36293:return dN;case 36289:case 36303:case 36311:case 36292:return pN}}function gN(e,t){e.uniform1fv(this.addr,t)}function vN(e,t){let n=dl(t,this.size,2);e.uniform2fv(this.addr,n)}function _N(e,t){let n=dl(t,this.size,3);e.uniform3fv(this.addr,n)}function xN(e,t){let n=dl(t,this.size,4);e.uniform4fv(this.addr,n)}function yN(e,t){let n=dl(t,this.size,4);e.uniformMatrix2fv(this.addr,!1,n)}function bN(e,t){let n=dl(t,this.size,9);e.uniformMatrix3fv(this.addr,!1,n)}function SN(e,t){let n=dl(t,this.size,16);e.uniformMatrix4fv(this.addr,!1,n)}function MN(e,t){e.uniform1iv(this.addr,t)}function EN(e,t){e.uniform2iv(this.addr,t)}function TN(e,t){e.uniform3iv(this.addr,t)}function wN(e,t){e.uniform4iv(this.addr,t)}function AN(e,t){e.uniform1uiv(this.addr,t)}function CN(e,t){e.uniform2uiv(this.addr,t)}function RN(e,t){e.uniform3uiv(this.addr,t)}function NN(e,t){e.uniform4uiv(this.addr,t)}function DN(e,t,n){let i=this.cache,s=t.length,a=Pd(n,s);en(i,a)||(e.uniform1iv(this.addr,a),nn(i,a));let r;this.type===e.SAMPLER_2D_SHADOW?r=Fd($1):r=j1;for(let o=0;o!==s;++o)n.setTexture2D(t[o]||r,a[o])}function LN(e,t,n){let i=this.cache,s=t.length,a=Pd(n,s);en(i,a)||(e.uniform1iv(this.addr,a),nn(i,a));for(let r=0;r!==s;++r)n.setTexture3D(t[r]||nE,a[r])}function UN(e,t,n){let i=this.cache,s=t.length,a=Pd(n,s);en(i,a)||(e.uniform1iv(this.addr,a),nn(i,a));let r;this.type===e.SAMPLER_CUBE_SHADOW?r=Fd(tE):r=iE;for(let o=0;o!==s;++o)n.setTextureCube(t[o]||r,a[o])}function ON(e,t,n){let i=this.cache,s=t.length,a=Pd(n,s);en(i,a)||(e.uniform1iv(this.addr,a),nn(i,a));for(let r=0;r!==s;++r)n.setTexture2DArray(t[r]||eE,a[r])}function IN(e){switch(e){case 5126:return gN;case 35664:return vN;case 35665:return _N;case 35666:return xN;case 35674:return yN;case 35675:return bN;case 35676:return SN;case 5124:case 35670:return MN;case 35667:case 35671:return EN;case 35668:case 35672:return TN;case 35669:case 35673:return wN;case 5125:return AN;case 36294:return CN;case 36295:return RN;case 36296:return NN;case 35678:case 36198:case 36298:case 36306:case 35682:return DN;case 35679:case 36299:case 36307:return LN;case 35680:case 36300:case 36308:case 36293:return UN;case 36289:case 36303:case 36311:case 36292:return ON}}function P1(e,t){e.seq.push(t),e.map[t.id]=t}function PN(e,t,n){let i=e.name,s=i.length;for(uv.lastIndex=0;;){let a=uv.exec(i),r=uv.lastIndex,o=a[1],l=a[2]==="]",c=a[3];if(l&&(o=o|0),c===void 0||c==="["&&r+2===s){P1(n,c===void 0?new fv(o,e,t):new dv(o,e,t));break}else{let p=n.map[o];p===void 0&&(p=new pv(o),P1(n,p)),n=p}}}function F1(e,t,n){let i=e.createShader(t);return e.shaderSource(i,n),e.compileShader(i),i}function zN(e,t){let n=e.split(`
`),i=[],s=Math.max(t-6,0),a=Math.min(t+6,n.length);for(let r=s;r<a;r++){let o=r+1;i.push(`${o===t?">":" "} ${o}: ${n[r]}`)}return i.join(`
`)}function HN(e){re._getMatrix(B1,re.workingColorSpace,e);let t=`mat3( ${B1.elements.map(n=>n.toFixed(4))} )`;switch(re.getTransfer(e)){case Mc:return[t,"LinearTransferOETF"];case me:return[t,"sRGBTransferOETF"];default:return zt("WebGLProgram: Unsupported color space: ",e),[t,"LinearTransferOETF"]}}function z1(e,t,n){let i=e.getShaderParameter(t,e.COMPILE_STATUS),a=(e.getShaderInfoLog(t)||"").trim();if(i&&a==="")return"";let r=/ERROR: 0:(\d+)/.exec(a);if(r){let o=parseInt(r[1]);return n.toUpperCase()+`

`+a+`

`+zN(e.getShaderSource(t),o)}else return a}function GN(e,t){let n=HN(t);return[`vec4 ${e}( vec4 value ) {`,`	return ${n[1]}( vec4( ${n[0]} * value.rgb, value.a ) );`,"}"].join(`
`)}function kN(e,t){let n=VN[t];return n===void 0?(zt("WebGLProgram: Unsupported toneMapping:",t),"vec3 "+e+"( vec3 color ) { return LinearToneMapping( color ); }"):"vec3 "+e+"( vec3 color ) { return "+n+"ToneMapping( color ); }"}function XN(){re.getLuminanceCoefficients(Ud);let e=Ud.x.toFixed(4),t=Ud.y.toFixed(4),n=Ud.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${e}, ${t}, ${n} );`,"	return dot( weights, rgb );","}"].join(`
`)}function WN(e){return[e.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",e.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(Qc).join(`
`)}function qN(e){let t=[];for(let n in e){let i=e[n];i!==!1&&t.push("#define "+n+" "+i)}return t.join(`
`)}function YN(e,t){let n={},i=e.getProgramParameter(t,e.ACTIVE_ATTRIBUTES);for(let s=0;s<i;s++){let a=e.getActiveAttrib(t,s),r=a.name,o=1;a.type===e.FLOAT_MAT2&&(o=2),a.type===e.FLOAT_MAT3&&(o=3),a.type===e.FLOAT_MAT4&&(o=4),n[r]={type:a.type,location:e.getAttribLocation(t,r),locationSize:o}}return n}function Qc(e){return e!==""}function H1(e,t){let n=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return e.replace(/NUM_SUN_LIGHTS/g,t.numSunLights).replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,n).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,t.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows).replace(/NUM_LIGHT_PROBE_GRIDS/g,t.numLightProbeGrids)}function G1(e,t){return e.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}function mv(e){return e.replace(ZN,KN)}function KN(e,t){let n=Jt[t];if(n===void 0)throw new Error("THREE.WebGLProgram: Can not resolve #include <"+t+">");return mv(n)}function V1(e){return e.replace(JN,QN)}function QN(e,t,n,i){let s="";for(let a=parseInt(t);a<parseInt(n);a++)s+=i.replace(/\[\s*i\s*\]/g,"[ "+a+" ]").replace(/UNROLLED_LOOP_INDEX/g,a);return s}function k1(e){let t=`precision ${e.precision} float;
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
#define LOW_PRECISION`),t}function $N(e){return jN[e.shadowMapType]||"SHADOWMAP_TYPE_BASIC"}function eD(e){return e.envMap===!1?"ENVMAP_MODE_REFLECTION":tD[e.envMapMode]||"ENVMAP_MODE_REFLECTION"}function iD(e){return e.envMap===!1?"ENVMAP_BLENDING_NONE":nD[e.combine]||"ENVMAP_BLENDING_NONE"}function sD(e,t,n,i){let s=e.getContext(),a=n.defines,r=n.vertexShader,o=n.fragmentShader,l=$N(n),c=n.envMapPMREM===!0?"ENVMAP_TYPE_PMREM":"ENVMAP_TYPE_CUBE",f=eD(n),p=iD(n),h=WN(n),d=qN(a),_=s.createProgram(),b,g,u=n.glslVersion?"#version "+n.glslVersion+`
`:"";n.isRawShaderMaterial?(b=["#define SHADER_TYPE "+n.shaderType,"#define SHADER_NAME "+n.shaderName,d].filter(Qc).join(`
`),b.length>0&&(b+=`
`),g=["#define SHADER_TYPE "+n.shaderType,"#define SHADER_NAME "+n.shaderName,d].filter(Qc).join(`
`),g.length>0&&(g+=`
`)):(b=[k1(n),"#define SHADER_TYPE "+n.shaderType,"#define SHADER_NAME "+n.shaderName,d,n.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",n.batching?"#define USE_BATCHING":"",n.batchingColor?"#define USE_BATCHING_COLOR":"",n.instancing?"#define USE_INSTANCING":"",n.instancingColor?"#define USE_INSTANCING_COLOR":"",n.instancingMorph?"#define USE_INSTANCING_MORPH":"",n.useFog&&n.fog?"#define USE_FOG":"",n.useFog&&n.fogExp2?"#define FOG_EXP2":"",n.map?"#define USE_MAP":"",n.envMap?"#define USE_ENVMAP":"",n.envMap?"#define "+f:"",n.lightMap?"#define USE_LIGHTMAP":"",n.aoMap?"#define USE_AOMAP":"",n.bumpMap?"#define USE_BUMPMAP":"",n.normalMap?"#define USE_NORMALMAP":"",n.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",n.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",n.displacementMap?"#define USE_DISPLACEMENTMAP":"",n.emissiveMap?"#define USE_EMISSIVEMAP":"",n.anisotropy?"#define USE_ANISOTROPY":"",n.anisotropyMap?"#define USE_ANISOTROPYMAP":"",n.clearcoatMap?"#define USE_CLEARCOATMAP":"",n.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",n.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",n.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",n.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",n.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",n.specularMap?"#define USE_SPECULARMAP":"",n.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",n.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",n.roughnessMap?"#define USE_ROUGHNESSMAP":"",n.metalnessMap?"#define USE_METALNESSMAP":"",n.alphaMap?"#define USE_ALPHAMAP":"",n.alphaHash?"#define USE_ALPHAHASH":"",n.transmission?"#define USE_TRANSMISSION":"",n.transmissionMap?"#define USE_TRANSMISSIONMAP":"",n.thicknessMap?"#define USE_THICKNESSMAP":"",n.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",n.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",n.mapUv?"#define MAP_UV "+n.mapUv:"",n.alphaMapUv?"#define ALPHAMAP_UV "+n.alphaMapUv:"",n.lightMapUv?"#define LIGHTMAP_UV "+n.lightMapUv:"",n.aoMapUv?"#define AOMAP_UV "+n.aoMapUv:"",n.emissiveMapUv?"#define EMISSIVEMAP_UV "+n.emissiveMapUv:"",n.bumpMapUv?"#define BUMPMAP_UV "+n.bumpMapUv:"",n.normalMapUv?"#define NORMALMAP_UV "+n.normalMapUv:"",n.displacementMapUv?"#define DISPLACEMENTMAP_UV "+n.displacementMapUv:"",n.metalnessMapUv?"#define METALNESSMAP_UV "+n.metalnessMapUv:"",n.roughnessMapUv?"#define ROUGHNESSMAP_UV "+n.roughnessMapUv:"",n.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+n.anisotropyMapUv:"",n.clearcoatMapUv?"#define CLEARCOATMAP_UV "+n.clearcoatMapUv:"",n.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+n.clearcoatNormalMapUv:"",n.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+n.clearcoatRoughnessMapUv:"",n.diffuseRoughnessMapUv?"#define DIFFUSE_ROUGHNESSMAP_UV "+n.diffuseRoughnessMapUv:"",n.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+n.iridescenceMapUv:"",n.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+n.iridescenceThicknessMapUv:"",n.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+n.sheenColorMapUv:"",n.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+n.sheenRoughnessMapUv:"",n.specularMapUv?"#define SPECULARMAP_UV "+n.specularMapUv:"",n.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+n.specularColorMapUv:"",n.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+n.specularIntensityMapUv:"",n.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+n.transmissionMapUv:"",n.thicknessMapUv?"#define THICKNESSMAP_UV "+n.thicknessMapUv:"",n.vertexTangents&&n.flatShading===!1?"#define USE_TANGENT":"",n.vertexNormals?"#define HAS_NORMAL":"",n.vertexColors?"#define USE_COLOR":"",n.vertexAlphas?"#define USE_COLOR_ALPHA":"",n.vertexUv1s?"#define USE_UV1":"",n.vertexUv2s?"#define USE_UV2":"",n.vertexUv3s?"#define USE_UV3":"",n.pointsUvs?"#define USE_POINTS_UV":"",n.flatShading?"#define FLAT_SHADED":"",n.skinning?"#define USE_SKINNING":"",n.morphTargets?"#define USE_MORPHTARGETS":"",n.morphNormals&&n.flatShading===!1?"#define USE_MORPHNORMALS":"",n.morphColors?"#define USE_MORPHCOLORS":"",n.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+n.morphTextureStride:"",n.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+n.morphTargetsCount:"",n.doubleSided?"#define DOUBLE_SIDED":"",n.flipSided?"#define FLIP_SIDED":"",n.shadowMapEnabled?"#define USE_SHADOWMAP":"",n.shadowMapEnabled?"#define "+l:"",n.sizeAttenuation?"#define USE_SIZEATTENUATION":"",n.numLightProbes>0?"#define USE_LIGHT_PROBES":"",n.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",n.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(Qc).join(`
`),g=[k1(n),"#define SHADER_TYPE "+n.shaderType,"#define SHADER_NAME "+n.shaderName,d,n.useFog&&n.fog?"#define USE_FOG":"",n.useFog&&n.fogExp2?"#define FOG_EXP2":"",n.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",n.map?"#define USE_MAP":"",n.matcap?"#define USE_MATCAP":"",n.envMap?"#define USE_ENVMAP":"",n.envMap?"#define "+c:"",n.envMap?"#define "+f:"",n.envMap?"#define "+p:"",n.envMapPMREM?"#define ENVMAP_MAX_LOD "+n.envMapMaxLod+".0":"",n.envMapPMREM?"#define ENVMAP_SIZE "+n.envMapSize+".0":"",n.lightMap?"#define USE_LIGHTMAP":"",n.aoMap?"#define USE_AOMAP":"",n.bumpMap?"#define USE_BUMPMAP":"",n.normalMap?"#define USE_NORMALMAP":"",n.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",n.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",n.packedNormalMap?"#define USE_PACKED_NORMALMAP":"",n.emissiveMap?"#define USE_EMISSIVEMAP":"",n.anisotropy?"#define USE_ANISOTROPY":"",n.anisotropyMap?"#define USE_ANISOTROPYMAP":"",n.clearcoat?"#define USE_CLEARCOAT":"",n.clearcoatMap?"#define USE_CLEARCOATMAP":"",n.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",n.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",n.diffuseRoughness?"#define USE_DIFFUSE_ROUGHNESS":"",n.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",n.dispersion?"#define USE_DISPERSION":"",n.retroreflection?"#define USE_RETROREFLECTION":"",n.iridescence?"#define USE_IRIDESCENCE":"",n.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",n.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",n.specularMap?"#define USE_SPECULARMAP":"",n.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",n.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",n.roughnessMap?"#define USE_ROUGHNESSMAP":"",n.metalnessMap?"#define USE_METALNESSMAP":"",n.alphaMap?"#define USE_ALPHAMAP":"",n.alphaTest?"#define USE_ALPHATEST":"",n.alphaHash?"#define USE_ALPHAHASH":"",n.sheen?"#define USE_SHEEN":"",n.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",n.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",n.transmission?"#define USE_TRANSMISSION":"",n.transmissionMap?"#define USE_TRANSMISSIONMAP":"",n.thicknessMap?"#define USE_THICKNESSMAP":"",n.vertexTangents&&n.flatShading===!1?"#define USE_TANGENT":"",n.vertexColors||n.instancingColor?"#define USE_COLOR":"",n.vertexAlphas||n.batchingColor?"#define USE_COLOR_ALPHA":"",n.vertexUv1s?"#define USE_UV1":"",n.vertexUv2s?"#define USE_UV2":"",n.vertexUv3s?"#define USE_UV3":"",n.pointsUvs?"#define USE_POINTS_UV":"",n.gradientMap?"#define USE_GRADIENTMAP":"",n.flatShading?"#define FLAT_SHADED":"",n.doubleSided?"#define DOUBLE_SIDED":"",n.flipSided?"#define FLIP_SIDED":"",n.shadowMapEnabled?"#define USE_SHADOWMAP":"",n.shadowMapEnabled?"#define "+l:"",n.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",n.numLightProbes>0?"#define USE_LIGHT_PROBES":"",n.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",n.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",n.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",n.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",n.toneMapping!==gs?"#define TONE_MAPPING":"",n.toneMapping!==gs?Jt.tonemapping_pars_fragment:"",n.toneMapping!==gs?kN("toneMapping",n.toneMapping):"",n.dithering?"#define DITHERING":"",n.opaque?"#define OPAQUE":"",Jt.colorspace_pars_fragment,GN("linearToOutputTexel",n.outputColorSpace),XN(),n.useDepthPacking?"#define DEPTH_PACKING "+n.depthPacking:"",`
`].filter(Qc).join(`
`)),r=mv(r),r=H1(r,n),r=G1(r,n),o=mv(o),o=H1(o,n),o=G1(o,n),r=V1(r),o=V1(o),n.isRawShaderMaterial!==!0&&(u=`#version 300 es
`,b=[h,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+b,g=["#define varying in",n.glslVersion===Q0?"":"layout(location = 0) out highp vec4 pc_fragColor;",n.glslVersion===Q0?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+g);let m=u+b+r,y=u+g+o,x=F1(s,s.VERTEX_SHADER,m),E=F1(s,s.FRAGMENT_SHADER,y);s.attachShader(_,x),s.attachShader(_,E),n.index0AttributeName!==void 0?s.bindAttribLocation(_,0,n.index0AttributeName):n.hasPositionAttribute===!0&&s.bindAttribLocation(_,0,"position"),s.linkProgram(_);function w(R){if(e.debug.checkShaderErrors){let D=s.getProgramInfoLog(_)||"",O=s.getShaderInfoLog(x)||"",H=s.getShaderInfoLog(E)||"",U=D.trim(),W=O.trim(),Y=H.trim(),k=!0,st=!0;if(s.getProgramParameter(_,s.LINK_STATUS)===!1)if(k=!1,typeof e.debug.onShaderError=="function")e.debug.onShaderError(s,_,x,E);else{let q=z1(s,x,"vertex"),et=z1(s,E,"fragment");Gt("WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(_,s.VALIDATE_STATUS)+`

Material Name: `+R.name+`
Material Type: `+R.type+`

Program Info Log: `+U+`
`+q+`
`+et)}else U!==""?zt("WebGLProgram: Program Info Log:",U):(W===""||Y==="")&&(st=!1);st&&(R.diagnostics={runnable:k,programLog:U,vertexShader:{log:W,prefix:b},fragmentShader:{log:Y,prefix:g}})}s.deleteShader(x),s.deleteShader(E),v=new fl(s,_),M=YN(s,_)}let v;this.getUniforms=function(){return v===void 0&&w(this),v};let M;this.getAttributes=function(){return M===void 0&&w(this),M};let N=n.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return N===!1&&(N=s.getProgramParameter(_,FN)),N},this.destroy=function(){i.releaseStatesOfProgram(this),s.deleteProgram(_),this.program=void 0},this.type=n.shaderType,this.name=n.shaderName,this.id=BN++,this.cacheKey=t,this.usedTimes=1,this.program=_,this.vertexShader=x,this.fragmentShader=E,this}function rD(e){return e===Za||e===Yc||e===Zc}function oD(e,t,n,i,s,a){let r=new tl,o=new gv,l=new Set,c=[],f=new Map,p=i.logarithmicDepthBuffer,h={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distance",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function d(v){return l.add(v),v===0?"uv":`uv${v}`}function _(v,M,N,R,D,O){let H=R.fog,U=D.geometry,W=v.isMeshStandardMaterial||v.isMeshLambertMaterial||v.isMeshPhongMaterial?R.environment:null,Y=v.isMeshStandardMaterial||v.isMeshLambertMaterial&&!v.envMap||v.isMeshPhongMaterial&&!v.envMap,k=t.get(v.envMap||W,Y),st=h[v.type],q=i.precision;v.precision!==null&&(q=i.getMaxPrecision(v.precision),q!==v.precision&&zt("WebGLProgram.getParameters:",v.precision,"not supported, using",q,"instead."));let et=U.morphAttributes.position||U.morphAttributes.normal||U.morphAttributes.color,nt=et!==void 0?et.length:0,St=0;U.morphAttributes.position!==void 0&&(St=1),U.morphAttributes.normal!==void 0&&(St=2),U.morphAttributes.color!==void 0&&(St=3);let Ft,K,pt,bt;if(st){let _t=_s[st];Ft=_t.vertexShader,K=_t.fragmentShader}else{Ft=v.vertexShader,K=v.fragmentShader;let _t=o.getVertexShaderStage(v),ge=o.getFragmentShaderStage(v);o.update(v,_t,ge),pt=_t.id,bt=ge.id}let Rt=e.getRenderTarget(),gt=e.state.buffers.depth.getReversed(),Bt=D.isInstancedMesh===!0,Se=D.isBatchedMesh===!0,Nt=!!v.map,Qt=!!v.matcap,vt=!!k,At=vt&&k.isPMREMTexture===!0,Zt=!!v.aoMap,Ue=!!v.lightMap,fn=!!v.bumpMap&&v.wireframe===!1,Me=!!v.normalMap,Nn=!!v.displacementMap,We=!!v.emissiveMap,Dn=!!v.metalnessMap,Ln=!!v.roughnessMap,Un=v.anisotropy>0,P=v.clearcoat>0,qn=v.diffuseRoughness>0,Ee=v.dispersion>0,Ot=v.retroreflectivity>0,at=v.iridescence>0,le=v.sheen>0,Mt=v.transmission>0,Lt=Un&&!!v.anisotropyMap,C=P&&!!v.clearcoatMap,S=P&&!!v.clearcoatNormalMap,F=P&&!!v.clearcoatRoughnessMap,it=qn&&!!v.diffuseRoughnessMap,j=at&&!!v.iridescenceMap,lt=at&&!!v.iridescenceThicknessMap,ct=le&&!!v.sheenColorMap,J=le&&!!v.sheenRoughnessMap,Q=!!v.specularMap,ut=!!v.specularColorMap,L=!!v.specularIntensityMap,$=Mt&&!!v.transmissionMap,Z=Mt&&!!v.thicknessMap,ft=!!v.gradientMap,ot=!!v.alphaMap,ht=v.alphaTest>0,Ut=!!v.alphaHash,Kt=!!v.extensions,rt=gs;v.toneMapped&&(Rt===null||Rt.isXRRenderTarget===!0)&&(rt=e.toneMapping);let It=At?k.isCompressedCubeTexture?k.image[0].mipmaps:k.mipmaps:null,Yt={shaderID:st,shaderType:v.type,shaderName:v.name,vertexShader:Ft,fragmentShader:K,defines:v.defines,customVertexShaderID:pt,customFragmentShaderID:bt,isRawShaderMaterial:v.isRawShaderMaterial===!0,glslVersion:v.glslVersion,precision:q,batching:Se,batchingColor:Se&&D._colorsTexture!==null,instancing:Bt,instancingColor:Bt&&D.instanceColor!==null,instancingMorph:Bt&&D.morphTexture!==null,outputColorSpace:Rt===null?e.outputColorSpace:Rt.isXRRenderTarget===!0?Rt.texture.colorSpace:re.workingColorSpace,alphaToCoverage:!!v.alphaToCoverage,map:Nt,matcap:Qt,envMap:vt,envMapMode:vt&&k.mapping,envMapPMREM:At,envMapMaxLod:At?It.length-1:null,envMapSize:At?It[0].width:null,aoMap:Zt,lightMap:Ue,bumpMap:fn,normalMap:Me,displacementMap:Nn,emissiveMap:We,normalMapObjectSpace:Me&&v.normalMapType===u1,normalMapTangentSpace:Me&&v.normalMapType===Dd,packedNormalMap:Me&&v.normalMapType===Dd&&rD(v.normalMap.format),metalnessMap:Dn,roughnessMap:Ln,anisotropy:Un,anisotropyMap:Lt,clearcoat:P,clearcoatMap:C,clearcoatNormalMap:S,clearcoatRoughnessMap:F,diffuseRoughness:qn,diffuseRoughnessMap:it,dispersion:Ee,retroreflection:Ot,iridescence:at,iridescenceMap:j,iridescenceThicknessMap:lt,sheen:le,sheenColorMap:ct,sheenRoughnessMap:J,specularMap:Q,specularColorMap:ut,specularIntensityMap:L,transmission:Mt,transmissionMap:$,thicknessMap:Z,gradientMap:ft,opaque:v.transparent===!1&&v.blending===cl&&v.alphaToCoverage===!1,alphaMap:ot,alphaTest:ht,alphaHash:Ut,combine:v.combine,mapUv:Nt&&d(v.map.channel),aoMapUv:Zt&&d(v.aoMap.channel),lightMapUv:Ue&&d(v.lightMap.channel),bumpMapUv:fn&&d(v.bumpMap.channel),normalMapUv:Me&&d(v.normalMap.channel),displacementMapUv:Nn&&d(v.displacementMap.channel),emissiveMapUv:We&&d(v.emissiveMap.channel),metalnessMapUv:Dn&&d(v.metalnessMap.channel),roughnessMapUv:Ln&&d(v.roughnessMap.channel),anisotropyMapUv:Lt&&d(v.anisotropyMap.channel),clearcoatMapUv:C&&d(v.clearcoatMap.channel),clearcoatNormalMapUv:S&&d(v.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:F&&d(v.clearcoatRoughnessMap.channel),diffuseRoughnessMapUv:it&&d(v.diffuseRoughnessMap.channel),iridescenceMapUv:j&&d(v.iridescenceMap.channel),iridescenceThicknessMapUv:lt&&d(v.iridescenceThicknessMap.channel),sheenColorMapUv:ct&&d(v.sheenColorMap.channel),sheenRoughnessMapUv:J&&d(v.sheenRoughnessMap.channel),specularMapUv:Q&&d(v.specularMap.channel),specularColorMapUv:ut&&d(v.specularColorMap.channel),specularIntensityMapUv:L&&d(v.specularIntensityMap.channel),transmissionMapUv:$&&d(v.transmissionMap.channel),thicknessMapUv:Z&&d(v.thicknessMap.channel),alphaMapUv:ot&&d(v.alphaMap.channel),vertexTangents:!!U.attributes.tangent&&(Me||Un),vertexNormals:!!U.attributes.normal,vertexColors:v.vertexColors,vertexAlphas:v.vertexColors===!0&&!!U.attributes.color&&U.attributes.color.itemSize===4,pointsUvs:D.isPoints===!0&&!!U.attributes.uv&&(Nt||ot),fog:!!H,useFog:v.fog===!0,fogExp2:!!H&&H.isFogExp2,flatShading:v.wireframe===!1&&(v.flatShading===!0||U.attributes.normal===void 0&&Me===!1&&(v.isMeshLambertMaterial||v.isMeshPhongMaterial||v.isMeshStandardMaterial||v.isMeshPhysicalMaterial)),sizeAttenuation:v.sizeAttenuation===!0,logarithmicDepthBuffer:p,reversedDepthBuffer:gt,skinning:D.isSkinnedMesh===!0,hasPositionAttribute:U.attributes.position!==void 0,morphTargets:U.morphAttributes.position!==void 0,morphNormals:U.morphAttributes.normal!==void 0,morphColors:U.morphAttributes.color!==void 0,morphTargetsCount:nt,morphTextureStride:St,numSunLights:M.sun.length,numDirLights:M.directional.length,numPointLights:M.point.length,numSpotLights:M.spot.length,numSpotLightMaps:M.spotLightMap.length,numRectAreaLights:M.rectArea.length,numHemiLights:M.hemi.length,numSunLightShadows:M.sunShadowMap.length,numDirLightShadows:M.directionalShadowMap.length,numPointLightShadows:M.pointShadowMap.length,numSpotLightShadows:M.spotShadowMap.length,numSpotLightShadowsWithMaps:M.numSpotLightShadowsWithMaps,numLightProbes:M.numLightProbes,numLightProbeGrids:O.filter(_t=>_t.texture!==null).length,numClippingPlanes:a.numPlanes,numClipIntersection:a.numIntersection,dithering:v.dithering,shadowMapEnabled:e.shadowMap.enabled&&N.length>0,shadowMapType:e.shadowMap.type,toneMapping:rt,decodeVideoTexture:Nt&&v.map.isVideoTexture===!0&&re.getTransfer(v.map.colorSpace)===me,decodeVideoTextureEmissive:We&&v.emissiveMap.isVideoTexture===!0&&re.getTransfer(v.emissiveMap.colorSpace)===me,premultipliedAlpha:v.premultipliedAlpha,doubleSided:v.side===Ui,flipSided:v.side===Wn,useDepthPacking:v.depthPacking>=0,depthPacking:v.depthPacking||0,index0AttributeName:v.index0AttributeName,extensionClipCullDistance:Kt&&v.extensions.clipCullDistance===!0&&n.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(Kt&&v.extensions.multiDraw===!0||Se)&&n.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:n.has("KHR_parallel_shader_compile"),customProgramCacheKey:v.customProgramCacheKey()};return Yt.vertexUv1s=l.has(1),Yt.vertexUv2s=l.has(2),Yt.vertexUv3s=l.has(3),l.clear(),Yt}function b(v){let M=[];if(v.shaderID?M.push(v.shaderID):(M.push(v.customVertexShaderID),M.push(v.customFragmentShaderID)),v.defines!==void 0)for(let N in v.defines)M.push(N),M.push(v.defines[N]);return v.isRawShaderMaterial===!1&&(g(M,v),u(M,v),M.push(e.outputColorSpace)),M.push(v.customProgramCacheKey),M.join()}function g(v,M){v.push(M.precision),v.push(M.outputColorSpace),v.push(M.envMapMode),v.push(M.envMapPMREM),v.push(M.envMapMaxLod),v.push(M.envMapSize),v.push(M.mapUv),v.push(M.alphaMapUv),v.push(M.lightMapUv),v.push(M.aoMapUv),v.push(M.bumpMapUv),v.push(M.normalMapUv),v.push(M.displacementMapUv),v.push(M.emissiveMapUv),v.push(M.metalnessMapUv),v.push(M.roughnessMapUv),v.push(M.anisotropyMapUv),v.push(M.clearcoatMapUv),v.push(M.clearcoatNormalMapUv),v.push(M.clearcoatRoughnessMapUv),v.push(M.diffuseRoughnessMapUv),v.push(M.iridescenceMapUv),v.push(M.iridescenceThicknessMapUv),v.push(M.sheenColorMapUv),v.push(M.sheenRoughnessMapUv),v.push(M.specularMapUv),v.push(M.specularColorMapUv),v.push(M.specularIntensityMapUv),v.push(M.transmissionMapUv),v.push(M.thicknessMapUv),v.push(M.combine),v.push(M.fogExp2),v.push(M.sizeAttenuation),v.push(M.morphTargetsCount),v.push(M.numSunLights),v.push(M.numDirLights),v.push(M.numPointLights),v.push(M.numSpotLights),v.push(M.numSpotLightMaps),v.push(M.numHemiLights),v.push(M.numRectAreaLights),v.push(M.numSunLightShadows),v.push(M.numDirLightShadows),v.push(M.numPointLightShadows),v.push(M.numSpotLightShadows),v.push(M.numSpotLightShadowsWithMaps),v.push(M.numLightProbes),v.push(M.numLightProbeGrids),v.push(M.shadowMapType),v.push(M.toneMapping),v.push(M.numClippingPlanes),v.push(M.numClipIntersection),v.push(M.depthPacking)}function u(v,M){r.disableAll(),M.instancing&&r.enable(0),M.instancingColor&&r.enable(1),M.instancingMorph&&r.enable(2),M.matcap&&r.enable(3),M.envMap&&r.enable(4),M.normalMapObjectSpace&&r.enable(5),M.normalMapTangentSpace&&r.enable(6),M.clearcoat&&r.enable(7),M.iridescence&&r.enable(8),M.alphaTest&&r.enable(9),M.vertexColors&&r.enable(10),M.vertexAlphas&&r.enable(11),M.vertexUv1s&&r.enable(12),M.vertexUv2s&&r.enable(13),M.vertexUv3s&&r.enable(14),M.vertexTangents&&r.enable(15),M.anisotropy&&r.enable(16),M.alphaHash&&r.enable(17),M.batching&&r.enable(18),M.dispersion&&r.enable(19),M.retroreflection&&r.enable(24),M.diffuseRoughness&&r.enable(25),M.batchingColor&&r.enable(20),M.gradientMap&&r.enable(21),M.packedNormalMap&&r.enable(22),M.vertexNormals&&r.enable(23),v.push(r.mask),r.disableAll(),M.fog&&r.enable(0),M.useFog&&r.enable(1),M.flatShading&&r.enable(2),M.logarithmicDepthBuffer&&r.enable(3),M.reversedDepthBuffer&&r.enable(4),M.skinning&&r.enable(5),M.morphTargets&&r.enable(6),M.morphNormals&&r.enable(7),M.morphColors&&r.enable(8),M.premultipliedAlpha&&r.enable(9),M.shadowMapEnabled&&r.enable(10),M.doubleSided&&r.enable(11),M.flipSided&&r.enable(12),M.useDepthPacking&&r.enable(13),M.dithering&&r.enable(14),M.transmission&&r.enable(15),M.sheen&&r.enable(16),M.opaque&&r.enable(17),M.pointsUvs&&r.enable(18),M.decodeVideoTexture&&r.enable(19),M.decodeVideoTextureEmissive&&r.enable(20),M.alphaToCoverage&&r.enable(21),M.numLightProbeGrids>0&&r.enable(22),M.hasPositionAttribute&&r.enable(23),v.push(r.mask)}function m(v){let M=h[v.type],N;if(M){let R=_s[M];N=E1.clone(R.uniforms)}else N=v.uniforms;return N}function y(v,M){let N=f.get(M);return N!==void 0?++N.usedTimes:(N=new sD(e,M,v,s),c.push(N),f.set(M,N)),N}function x(v){if(--v.usedTimes===0){let M=c.indexOf(v);c[M]=c[c.length-1],c.pop(),f.delete(v.cacheKey),v.destroy()}}function E(v){o.remove(v)}function w(){o.dispose()}return{getParameters:_,getProgramCacheKey:b,getUniforms:m,acquireProgram:y,releaseProgram:x,releaseShaderCache:E,programs:c,dispose:w}}function lD(){let e=new WeakMap;function t(r){return e.has(r)}function n(r){let o=e.get(r);return o===void 0&&(o={},e.set(r,o)),o}function i(r){e.delete(r)}function s(r,o,l){e.get(r)[o]=l}function a(){e=new WeakMap}return{has:t,get:n,remove:i,update:s,dispose:a}}function cD(e,t){return e.groupOrder!==t.groupOrder?e.groupOrder-t.groupOrder:e.renderOrder!==t.renderOrder?e.renderOrder-t.renderOrder:e.material.id!==t.material.id?e.material.id-t.material.id:e.materialVariant!==t.materialVariant?e.materialVariant-t.materialVariant:e.z!==t.z?e.z-t.z:e.id-t.id}function X1(e,t){return e.groupOrder!==t.groupOrder?e.groupOrder-t.groupOrder:e.renderOrder!==t.renderOrder?e.renderOrder-t.renderOrder:e.z!==t.z?t.z-e.z:e.id-t.id}function W1(){let e=[],t=0,n=[],i=[],s=[];function a(){t=0,n.length=0,i.length=0,s.length=0}function r(h){let d=0;return h.isInstancedMesh&&(d+=2),h.isSkinnedMesh&&(d+=1),d}function o(h,d,_,b,g,u){let m=e[t];return m===void 0?(m={id:h.id,object:h,geometry:d,material:_,materialVariant:r(h),groupOrder:b,renderOrder:h.renderOrder,z:g,group:u},e[t]=m):(m.id=h.id,m.object=h,m.geometry=d,m.material=_,m.materialVariant=r(h),m.groupOrder=b,m.renderOrder=h.renderOrder,m.z=g,m.group=u),t++,m}function l(h,d,_,b,g,u,m){m.reversedDepth===!0&&(g=-g);let y=o(h,d,_,b,g,u);_.transmission>0?i.push(y):_.transparent===!0?s.push(y):n.push(y)}function c(h,d,_,b,g,u){let m=o(h,d,_,b,g,u);_.transmission>0?i.unshift(m):_.transparent===!0?s.unshift(m):n.unshift(m)}function f(h,d){n.length>1&&n.sort(h||cD),i.length>1&&i.sort(d||X1),s.length>1&&s.sort(d||X1)}function p(){for(let h=t,d=e.length;h<d;h++){let _=e[h];if(_.id===null)break;_.id=null,_.object=null,_.geometry=null,_.material=null,_.group=null}}return{opaque:n,transmissive:i,transparent:s,init:a,push:l,unshift:c,finish:p,sort:f}}function uD(){let e=new WeakMap;function t(i,s){let a=e.get(i),r;return a===void 0?(r=new W1,e.set(i,[r])):s>=a.length?(r=new W1,a.push(r)):r=a[s],r}function n(){e=new WeakMap}return{get:t,dispose:n}}function hD(){let e={};return{get:function(t){if(e[t.id]!==void 0)return e[t.id];let n;switch(t.type){case"SunLight":case"DirectionalLight":n={direction:new G,color:new qt};break;case"SpotLight":n={position:new G,direction:new G,color:new qt,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":n={position:new G,color:new qt,distance:0,decay:0};break;case"HemisphereLight":n={direction:new G,skyColor:new qt,groundColor:new qt};break;case"RectAreaLight":n={color:new qt,position:new G,halfWidth:new G,halfHeight:new G};break}return e[t.id]=n,n}}}function fD(){let e={};return{get:function(t){if(e[t.id]!==void 0)return e[t.id];let n;switch(t.type){case"SunLight":case"DirectionalLight":n={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new $t};break;case"SpotLight":n={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new $t};break;case"PointLight":n={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new $t,shadowCameraNear:1,shadowCameraFar:1e3};break}return e[t.id]=n,n}}}function pD(e,t){return(t.castShadow?2:0)-(e.castShadow?2:0)+(t.map?1:0)-(e.map?1:0)}function mD(e){let t=new hD,n=fD(),i={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let c=0;c<9;c++)i.probe.push(new G);let s=new G,a=new Ie,r=new Ie;function o(c){let f=0,p=0,h=0;for(let O=0;O<9;O++)i.probe[O].set(0,0,0);let d=0,_=0,b=0,g=0,u=0,m=0,y=0,x=0,E=0,w=0,v=0,M=0,N=0,R=0;c.sort(pD);for(let O=0,H=c.length;O<H;O++){let U=c[O],W=U.color,Y=U.intensity,k=U.distance,st=null;if(U.shadow&&U.shadow.map&&(U.shadow.map.texture.format===Za?st=U.shadow.map.texture:st=U.shadow.map.depthTexture||U.shadow.map.texture),U.isAmbientLight)f+=W.r*Y,p+=W.g*Y,h+=W.b*Y;else if(U.isLightProbe){for(let q=0;q<9;q++)i.probe[q].addScaledVector(U.sh.coefficients[q],Y);R++}else if(U.isSunLight){let q=t.get(U);if(q.color.copy(U.color).multiplyScalar(U.intensity),U.castShadow){let et=U.shadow,nt=n.get(U);nt.shadowIntensity=et.intensity,nt.shadowBias=et.bias,nt.shadowNormalBias=et.normalBias,nt.shadowRadius=et.radius,nt.shadowMapSize.copy(et.mapSize).multiply(et.getFrameExtents()),i.sunShadow[_]=nt,i.sunShadowMap[_]=st;let St=et.getViewportCount();for(let Ft=0;Ft<St;Ft++)i.sunShadowMatrix[b+Ft]=et.getMatrix(Ft),i.sunShadowCascade[b+Ft]=et._cascadeData[Ft];b+=St,_++}i.sun[d]=q,d++}else if(U.isDirectionalLight){let q=t.get(U);if(q.color.copy(U.color).multiplyScalar(U.intensity),U.castShadow){let et=U.shadow,nt=n.get(U);nt.shadowIntensity=et.intensity,nt.shadowBias=et.bias,nt.shadowNormalBias=et.normalBias,nt.shadowRadius=et.radius,nt.shadowMapSize=et.mapSize,i.directionalShadow[g]=nt,i.directionalShadowMap[g]=st,i.directionalShadowMatrix[g]=U.shadow.matrix,E++}i.directional[g]=q,g++}else if(U.isSpotLight){let q=t.get(U);q.position.setFromMatrixPosition(U.matrixWorld),q.color.copy(W).multiplyScalar(Y),q.distance=k,q.coneCos=Math.cos(U.angle),q.penumbraCos=Math.cos(U.angle*(1-U.penumbra)),q.decay=U.decay,i.spot[m]=q;let et=U.shadow;if(U.map&&(i.spotLightMap[M]=U.map,M++,et.updateMatrices(U),U.castShadow&&N++),i.spotLightMatrix[m]=et.matrix,U.castShadow){let nt=n.get(U);nt.shadowIntensity=et.intensity,nt.shadowBias=et.bias,nt.shadowNormalBias=et.normalBias,nt.shadowRadius=et.radius,nt.shadowMapSize=et.mapSize,i.spotShadow[m]=nt,i.spotShadowMap[m]=st,v++}m++}else if(U.isRectAreaLight){let q=t.get(U);q.color.copy(W).multiplyScalar(Y),q.halfWidth.set(U.width*.5,0,0),q.halfHeight.set(0,U.height*.5,0),i.rectArea[y]=q,y++}else if(U.isPointLight){let q=t.get(U);if(q.color.copy(U.color).multiplyScalar(U.intensity),q.distance=U.distance,q.decay=U.decay,U.castShadow){let et=U.shadow,nt=n.get(U);nt.shadowIntensity=et.intensity,nt.shadowBias=et.bias,nt.shadowNormalBias=et.normalBias,nt.shadowRadius=et.radius,nt.shadowMapSize=et.mapSize,nt.shadowCameraNear=et.camera.near,nt.shadowCameraFar=et.camera.far,i.pointShadow[u]=nt,i.pointShadowMap[u]=st,i.pointShadowMatrix[u]=U.shadow.matrix,w++}i.point[u]=q,u++}else if(U.isHemisphereLight){let q=t.get(U);q.skyColor.copy(U.color).multiplyScalar(Y),q.groundColor.copy(U.groundColor).multiplyScalar(Y),i.hemi[x]=q,x++}}y>0&&(e.has("OES_texture_float_linear")===!0?(i.rectAreaLTC1=xt.LTC_FLOAT_1,i.rectAreaLTC2=xt.LTC_FLOAT_2):(i.rectAreaLTC1=xt.LTC_HALF_1,i.rectAreaLTC2=xt.LTC_HALF_2)),i.ambient[0]=f,i.ambient[1]=p,i.ambient[2]=h;let D=i.hash;(D.sunLength!==d||D.directionalLength!==g||D.pointLength!==u||D.spotLength!==m||D.rectAreaLength!==y||D.hemiLength!==x||D.numSunShadows!==_||D.numDirectionalShadows!==E||D.numPointShadows!==w||D.numSpotShadows!==v||D.numSpotMaps!==M||D.numLightProbes!==R)&&(i.sun.length=d,i.directional.length=g,i.spot.length=m,i.rectArea.length=y,i.point.length=u,i.hemi.length=x,i.sunShadow.length=_,i.sunShadowMap.length=_,i.sunShadowMatrix.length=b,i.sunShadowCascade.length=b,i.directionalShadow.length=E,i.directionalShadowMap.length=E,i.directionalShadowMatrix.length=E,i.pointShadow.length=w,i.pointShadowMap.length=w,i.pointShadowMatrix.length=w,i.spotShadow.length=v,i.spotShadowMap.length=v,i.spotLightMatrix.length=v+M-N,i.spotLightMap.length=M,i.numSpotLightShadowsWithMaps=N,i.numLightProbes=R,D.sunLength=d,D.directionalLength=g,D.pointLength=u,D.spotLength=m,D.rectAreaLength=y,D.hemiLength=x,D.numSunShadows=_,D.numDirectionalShadows=E,D.numPointShadows=w,D.numSpotShadows=v,D.numSpotMaps=M,D.numLightProbes=R,i.version=dD++)}function l(c,f){let p=0,h=0,d=0,_=0,b=0,g=0,u=f.matrixWorldInverse;for(let m=0,y=c.length;m<y;m++){let x=c[m];if(x.isSunLight){let E=i.sun[p];E.direction.setFromMatrixPosition(x.matrixWorld),E.direction.transformDirection(u),p++}else if(x.isDirectionalLight){let E=i.directional[h];E.direction.setFromMatrixPosition(x.matrixWorld),s.setFromMatrixPosition(x.target.matrixWorld),E.direction.sub(s),E.direction.transformDirection(u),h++}else if(x.isSpotLight){let E=i.spot[_];E.position.setFromMatrixPosition(x.matrixWorld),E.position.applyMatrix4(u),E.direction.setFromMatrixPosition(x.matrixWorld),s.setFromMatrixPosition(x.target.matrixWorld),E.direction.sub(s),E.direction.transformDirection(u),_++}else if(x.isRectAreaLight){let E=i.rectArea[b];E.position.setFromMatrixPosition(x.matrixWorld),E.position.applyMatrix4(u),r.identity(),a.copy(x.matrixWorld),a.premultiply(u),r.extractRotation(a),E.halfWidth.set(x.width*.5,0,0),E.halfHeight.set(0,x.height*.5,0),E.halfWidth.applyMatrix4(r),E.halfHeight.applyMatrix4(r),b++}else if(x.isPointLight){let E=i.point[d];E.position.setFromMatrixPosition(x.matrixWorld),E.position.applyMatrix4(u),d++}else if(x.isHemisphereLight){let E=i.hemi[g];E.direction.setFromMatrixPosition(x.matrixWorld),E.direction.transformDirection(u),g++}}}return{setup:o,setupView:l,state:i}}function q1(e){let t=new mD(e),n=[],i=[],s=[];function a(p){f.camera=p,n.length=0,i.length=0,s.length=0}function r(p){p.isLightProbeGrid?s.push(p):n.push(p)}function o(p){i.push(p)}function l(){t.setup(n),s.sort((p,h)=>p.priority-h.priority||p.id-h.id)}function c(p){t.setupView(n,p)}let f={lightsArray:n,shadowsArray:i,lightProbeGridArray:s,camera:null,lights:t,transmissionRenderTarget:{},textureUnits:0};return{init:a,state:f,setupLights:l,setupLightsView:c,pushLight:r,pushShadow:o}}function gD(e){let t=new WeakMap;function n(s,a=0){let r=t.get(s),o;return r===void 0?(o=new q1(e),t.set(s,[o])):a>=r.length?(o=new q1(e),r.push(o)):o=r[a],o}function i(){t=new WeakMap}return{get:n,dispose:i}}function bD(e,t,n){let i=new ka,s=new $t,a=new $t,r=new He,o=new Nf,l=new Df,c={},f=n.maxTextureSize,p={[Ya]:Wn,[Wn]:Ya,[Ui]:Ui},h=new ms({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new $t},radius:{value:4}},vertexShader:vD,fragmentShader:_D}),d=h.clone();d.defines.HORIZONTAL_PASS=1;let _=new Li;_.setAttribute("position",new fs(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let b=new Dt(_,h),g=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=Hc;let u=this.type;this.render=function(w,v,M){if(g.enabled===!1||g.autoUpdate===!1&&g.needsUpdate===!1||w.length===0)return;this.type===Wf&&(zt("WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead."),this.type=Hc);let N=e.getRenderTarget(),R=e.getActiveCubeFace(),D=e.getActiveMipmapLevel(),O=e.state;O.setBlending(Nr),O.buffers.depth.getReversed()===!0?O.buffers.color.setClear(0,0,0,0):O.buffers.color.setClear(1,1,1,1),O.buffers.depth.setTest(!0),O.setScissorTest(!1);let H=u!==this.type;H&&v.traverse(function(U){U.material&&(Array.isArray(U.material)?U.material.forEach(W=>W.needsUpdate=!0):U.material.needsUpdate=!0)});for(let U=0,W=w.length;U<W;U++){let Y=w[U],k=Y.shadow;if(k===void 0){zt("WebGLShadowMap:",Y,"has no shadow.");continue}if(k.autoUpdate===!1&&k.needsUpdate===!1)continue;s.copy(k.mapSize);let st=k.getFrameExtents();s.multiply(st),a.copy(k.mapSize),(s.x>f||s.y>f)&&(s.x>f&&(a.x=Math.floor(f/st.x),s.x=a.x*st.x,k.mapSize.x=a.x),s.y>f&&(a.y=Math.floor(f/st.y),s.y=a.y*st.y,k.mapSize.y=a.y));let q=e.state.buffers.depth.getReversed();if(k.camera._reversedDepth=q,k.map===null||H===!0){if(k.map!==null&&(k.map.depthTexture!==null&&(k.map.depthTexture.dispose(),k.map.depthTexture=null),k.map.dispose()),this.type===ll){if(Y.isPointLight){zt("WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.");continue}k.map=new vi(s.x,s.y,{format:Za,type:Yi,minFilter:Vn,magFilter:Vn,generateMipmaps:!1}),k.map.texture.name=Y.name+".shadowMap",k.map.depthTexture=new Zs(s.x,s.y,qi),k.map.depthTexture.name=Y.name+".shadowMapDepth",k.map.depthTexture.format=qs,k.map.depthTexture.compareFunction=null,k.map.depthTexture.minFilter=hn,k.map.depthTexture.magFilter=hn}else Y.isPointLight?(k.map=new jc(s.x),k.map.depthTexture=new Dc(s.x,Wi)):(k.map=new vi(s.x,s.y),k.map.depthTexture=new Zs(s.x,s.y,Wi)),k.map.depthTexture.name=Y.name+".shadowMap",k.map.depthTexture.format=qs,this.type===Hc?(k.map.depthTexture.compareFunction=q?K0:Z0,k.map.depthTexture.minFilter=Vn,k.map.depthTexture.magFilter=Vn):(k.map.depthTexture.compareFunction=null,k.map.depthTexture.minFilter=hn,k.map.depthTexture.magFilter=hn);k.camera.updateProjectionMatrix()}k.map.isWebGLCubeRenderTarget!==!0&&(k.map.width!==s.x||k.map.height!==s.y)&&k.map.setSize(s.x,s.y);let et=k.map.isWebGLCubeRenderTarget?6:k.getViewportCount();Y.isPointLight!==!0&&k.updateMatrices(Y,M);let nt=(k.camera.layers.mask&4294967294)!==0?k.camera.layers:M.layers;for(let St=0;St<et;St++){let Ft=k.getCamera(St);if(Y.isPointLight){let K=k.camera,pt=k.matrix,bt=Y.distance||K.far;bt!==K.far&&(K.far=bt,K.updateProjectionMatrix()),Jc.setFromMatrixPosition(Y.matrixWorld),K.position.copy(Jc),hv.copy(K.position),hv.add(xD[St]),K.up.copy(yD[St]),K.lookAt(hv),K.updateMatrixWorld(),pt.makeTranslation(-Jc.x,-Jc.y,-Jc.z),Y1.multiplyMatrices(K.projectionMatrix,K.matrixWorldInverse),k._frustum.setFromProjectionMatrix(Y1,K.coordinateSystem,K.reversedDepth)}if(k.map.isWebGLCubeRenderTarget)e.setRenderTarget(k.map,St),e.clear();else{St===0&&(e.setRenderTarget(k.map),e.clear());let K=k.getViewport(St);r.set(a.x*K.x,a.y*K.y,a.x*K.z,a.y*K.w),O.viewport(r)}i=k.getFrustum(St),x(v,M,Ft,Y,nt,this.type)}k.isPointLightShadow!==!0&&this.type===ll&&m(k,M),k.needsUpdate=!1}u=this.type,g.needsUpdate=!1,e.setRenderTarget(N,R,D)};function m(w,v){let M=t.update(b);h.defines.VSM_SAMPLES!==w.blurSamples&&(h.defines.VSM_SAMPLES=w.blurSamples,d.defines.VSM_SAMPLES=w.blurSamples,h.needsUpdate=!0,d.needsUpdate=!0),w.mapPass===null?w.mapPass=new vi(s.x,s.y,{format:Za,type:Yi}):(w.mapPass.width!==w.map.width||w.mapPass.height!==w.map.height)&&w.mapPass.setSize(w.map.width,w.map.height),h.uniforms.shadow_pass.value=w.map.depthTexture,h.uniforms.resolution.value.set(w.map.width,w.map.height),h.uniforms.radius.value=w.radius,e.setRenderTarget(w.mapPass),e.clear(),e.renderBufferDirect(v,null,M,h,b,null),d.uniforms.shadow_pass.value=w.mapPass.texture,d.uniforms.resolution.value.set(w.map.width,w.map.height),d.uniforms.radius.value=w.radius,e.setRenderTarget(w.map),e.clear(),e.renderBufferDirect(v,null,M,d,b,null)}function y(w,v,M,N){let R=null,D=M.isPointLight===!0?w.customDistanceMaterial:w.customDepthMaterial;if(D!==void 0)R=D;else if(R=M.isPointLight===!0?l:o,e.localClippingEnabled&&v.clipShadows===!0&&Array.isArray(v.clippingPlanes)&&v.clippingPlanes.length!==0||v.displacementMap&&v.displacementScale!==0||v.alphaMap&&v.alphaTest>0||v.map&&v.alphaTest>0||v.alphaToCoverage===!0){let O=R.uuid,H=v.uuid,U=c[O];U===void 0&&(U={},c[O]=U);let W=U[H];W===void 0&&(W=R.clone(),U[H]=W,v.addEventListener("dispose",E)),R=W}if(R.visible=v.visible,R.wireframe=v.wireframe,N===ll?R.side=v.shadowSide!==null?v.shadowSide:v.side:R.side=v.shadowSide!==null?v.shadowSide:p[v.side],R.alphaMap=v.alphaMap,R.alphaTest=v.alphaToCoverage===!0?.5:v.alphaTest,R.map=v.map,R.clipShadows=v.clipShadows,R.clippingPlanes=v.clippingPlanes,R.clipIntersection=v.clipIntersection,R.displacementMap=v.displacementMap,R.displacementScale=v.displacementScale,R.displacementBias=v.displacementBias,R.wireframeLinewidth=v.wireframeLinewidth,R.linewidth=v.linewidth,M.isPointLight===!0&&R.isMeshDistanceMaterial===!0){let O=e.properties.get(R);O.light=M}return R}function x(w,v,M,N,R,D){if(w.visible===!1)return;if(w.layers.test(R)&&(w.isMesh||w.isLine||w.isPoints)&&(w.castShadow||w.receiveShadow&&D===ll)&&(!w.frustumCulled||w.intersectsFrustum(i))){w.modelViewMatrix.multiplyMatrices(M.matrixWorldInverse,w.matrixWorld);let U=t.update(w),W=w.material;if(Array.isArray(W)){let Y=U.groups;for(let k=0,st=Y.length;k<st;k++){let q=Y[k],et=W[q.materialIndex];if(et&&et.visible){let nt=y(w,et,N,D);w.onBeforeShadow(e,w,v,M,U,nt,q),e.renderBufferDirect(M,null,U,nt,w,q),w.onAfterShadow(e,w,v,M,U,nt,q)}}}else if(W.visible){let Y=y(w,W,N,D);w.onBeforeShadow(e,w,v,M,U,Y,null),e.renderBufferDirect(M,null,U,Y,w,null),w.onAfterShadow(e,w,v,M,U,Y,null)}}let H=w.children;for(let U=0,W=H.length;U<W;U++)x(H[U],v,M,N,R,D)}function E(w){w.target.removeEventListener("dispose",E);for(let M in c){let N=c[M],R=w.target.uuid;R in N&&(N[R].dispose(),delete N[R])}}}function SD(e,t){function n(){let L=!1,$=new He,Z=null,ft=new He(0,0,0,0);return{setMask:function(ot){Z!==ot&&!L&&(e.colorMask(ot,ot,ot,ot),Z=ot)},setLocked:function(ot){L=ot},setClear:function(ot,ht,Ut,Kt,rt){rt===!0&&(ot*=Kt,ht*=Kt,Ut*=Kt),$.set(ot,ht,Ut,Kt),ft.equals($)===!1&&(e.clearColor(ot,ht,Ut,Kt),ft.copy($))},reset:function(){L=!1,Z=null,ft.set(-1,0,0,0)}}}function i(){let L=!1,$=!1,Z=null,ft=null,ot=null;return{setReversed:function(ht){if($!==ht){let Ut=t.get("EXT_clip_control");ht?Ut.clipControlEXT(Ut.LOWER_LEFT_EXT,Ut.ZERO_TO_ONE_EXT):Ut.clipControlEXT(Ut.LOWER_LEFT_EXT,Ut.NEGATIVE_ONE_TO_ONE_EXT),$=ht;let Kt=ot;ot=null,this.setClear(Kt)}},getReversed:function(){return $},setTest:function(ht){ht?gt(e.DEPTH_TEST):Bt(e.DEPTH_TEST)},setMask:function(ht){Z!==ht&&!L&&(e.depthMask(ht),Z=ht)},setFunc:function(ht){if($&&(ht=b1[ht]),ft!==ht){switch(ht){case pf:e.depthFunc(e.NEVER);break;case mf:e.depthFunc(e.ALWAYS);break;case gf:e.depthFunc(e.LESS);break;case Jo:e.depthFunc(e.LEQUAL);break;case vf:e.depthFunc(e.EQUAL);break;case _f:e.depthFunc(e.GEQUAL);break;case xf:e.depthFunc(e.GREATER);break;case yf:e.depthFunc(e.NOTEQUAL);break;default:e.depthFunc(e.LEQUAL)}ft=ht}},setLocked:function(ht){L=ht},setClear:function(ht){ot!==ht&&(ot=ht,$&&(ht=1-ht),e.clearDepth(ht))},reset:function(){L=!1,Z=null,ft=null,ot=null,$=!1}}}function s(){let L=!1,$=null,Z=null,ft=null,ot=null,ht=null,Ut=null,Kt=null,rt=null;return{setTest:function(It){L||(It?gt(e.STENCIL_TEST):Bt(e.STENCIL_TEST))},setMask:function(It){$!==It&&!L&&(e.stencilMask(It),$=It)},setFunc:function(It,Yt,_t){(Z!==It||ft!==Yt||ot!==_t)&&(e.stencilFunc(It,Yt,_t),Z=It,ft=Yt,ot=_t)},setOp:function(It,Yt,_t){(ht!==It||Ut!==Yt||Kt!==_t)&&(e.stencilOp(It,Yt,_t),ht=It,Ut=Yt,Kt=_t)},setLocked:function(It){L=It},setClear:function(It){rt!==It&&(e.clearStencil(It),rt=It)},reset:function(){L=!1,$=null,Z=null,ft=null,ot=null,ht=null,Ut=null,Kt=null,rt=null}}}let a=new n,r=new i,o=new s,l={},c=new WeakMap,f={},p={},h={},d=new WeakMap,_=[],b=null,g=!1,u=null,m=null,y=null,x=null,E=null,w=null,v=null,M=new qt(0,0,0),N=0,R=!1,D=null,O=null,H=null,U=null,W=null,Y=e.getParameter(e.MAX_COMBINED_TEXTURE_IMAGE_UNITS),k=!1,st=0,q=e.getParameter(e.VERSION);q.indexOf("WebGL")!==-1?(st=parseFloat(/^WebGL (\d)/.exec(q)[1]),k=st>=1):q.indexOf("OpenGL ES")!==-1&&(st=parseFloat(/^OpenGL ES (\d)/.exec(q)[1]),k=st>=2);let et=null,nt={},St=e.getParameter(e.SCISSOR_BOX),Ft=e.getParameter(e.VIEWPORT),K=new He().fromArray(St),pt=new He().fromArray(Ft);function bt(L,$,Z,ft){let ot=new Uint8Array(4),ht=e.createTexture();e.bindTexture(L,ht),e.texParameteri(L,e.TEXTURE_MIN_FILTER,e.NEAREST),e.texParameteri(L,e.TEXTURE_MAG_FILTER,e.NEAREST);for(let Ut=0;Ut<Z;Ut++)L===e.TEXTURE_3D||L===e.TEXTURE_2D_ARRAY?e.texImage3D($,0,e.RGBA,1,1,ft,0,e.RGBA,e.UNSIGNED_BYTE,ot):e.texImage2D($+Ut,0,e.RGBA,1,1,0,e.RGBA,e.UNSIGNED_BYTE,ot);return ht}let Rt={};Rt[e.TEXTURE_2D]=bt(e.TEXTURE_2D,e.TEXTURE_2D,1),Rt[e.TEXTURE_CUBE_MAP]=bt(e.TEXTURE_CUBE_MAP,e.TEXTURE_CUBE_MAP_POSITIVE_X,6),Rt[e.TEXTURE_2D_ARRAY]=bt(e.TEXTURE_2D_ARRAY,e.TEXTURE_2D_ARRAY,1,1),Rt[e.TEXTURE_3D]=bt(e.TEXTURE_3D,e.TEXTURE_3D,1,1),a.setClear(0,0,0,1),r.setClear(1),o.setClear(0),gt(e.DEPTH_TEST),r.setFunc(Jo),fn(!1),Me(A0),gt(e.CULL_FACE),Zt(Nr);function gt(L){f[L]!==!0&&(e.enable(L),f[L]=!0)}function Bt(L){f[L]!==!1&&(e.disable(L),f[L]=!1)}function Se(L,$){return h[L]!==$?(e.bindFramebuffer(L,$),h[L]=$,L===e.DRAW_FRAMEBUFFER&&(h[e.FRAMEBUFFER]=$),L===e.FRAMEBUFFER&&(h[e.DRAW_FRAMEBUFFER]=$),!0):!1}function Nt(L,$){let Z=_,ft=!1;if(L){Z=d.get($),Z===void 0&&(Z=[],d.set($,Z));let ot=L.textures;if(Z.length!==ot.length||Z[0]!==e.COLOR_ATTACHMENT0){for(let ht=0,Ut=ot.length;ht<Ut;ht++)Z[ht]=e.COLOR_ATTACHMENT0+ht;Z.length=ot.length,ft=!0}}else Z[0]!==e.BACK&&(Z[0]=e.BACK,ft=!0);ft&&e.drawBuffers(Z)}function Qt(L){return b!==L?(e.useProgram(L),b=L,!0):!1}let vt={[Dr]:e.FUNC_ADD,[kM]:e.FUNC_SUBTRACT,[XM]:e.FUNC_REVERSE_SUBTRACT};vt[WM]=e.MIN,vt[qM]=e.MAX;let At={[YM]:e.ZERO,[ZM]:e.ONE,[KM]:e.SRC_COLOR,[D0]:e.SRC_ALPHA,[e1]:e.SRC_ALPHA_SATURATE,[$M]:e.DST_COLOR,[QM]:e.DST_ALPHA,[JM]:e.ONE_MINUS_SRC_COLOR,[L0]:e.ONE_MINUS_SRC_ALPHA,[t1]:e.ONE_MINUS_DST_COLOR,[jM]:e.ONE_MINUS_DST_ALPHA,[n1]:e.CONSTANT_COLOR,[i1]:e.ONE_MINUS_CONSTANT_COLOR,[s1]:e.CONSTANT_ALPHA,[a1]:e.ONE_MINUS_CONSTANT_ALPHA};function Zt(L,$,Z,ft,ot,ht,Ut,Kt,rt,It){if(L===Nr){g===!0&&(Bt(e.BLEND),g=!1);return}if(g===!1&&(gt(e.BLEND),g=!0),L!==VM){if(L!==u||It!==R){if((m!==Dr||E!==Dr)&&(e.blendEquation(e.FUNC_ADD),m=Dr,E=Dr),It)switch(L){case cl:e.blendFuncSeparate(e.ONE,e.ONE_MINUS_SRC_ALPHA,e.ONE,e.ONE_MINUS_SRC_ALPHA);break;case C0:e.blendFunc(e.ONE,e.ONE);break;case R0:e.blendFuncSeparate(e.ZERO,e.ONE_MINUS_SRC_COLOR,e.ZERO,e.ONE);break;case N0:e.blendFuncSeparate(e.DST_COLOR,e.ONE_MINUS_SRC_ALPHA,e.ZERO,e.ONE);break;default:Gt("WebGLState: Invalid blending: ",L);break}else switch(L){case cl:e.blendFuncSeparate(e.SRC_ALPHA,e.ONE_MINUS_SRC_ALPHA,e.ONE,e.ONE_MINUS_SRC_ALPHA);break;case C0:e.blendFuncSeparate(e.SRC_ALPHA,e.ONE,e.ONE,e.ONE);break;case R0:Gt("WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case N0:Gt("WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:Gt("WebGLState: Invalid blending: ",L);break}y=null,x=null,w=null,v=null,M.set(0,0,0),N=0,u=L,R=It}return}ot=ot||$,ht=ht||Z,Ut=Ut||ft,($!==m||ot!==E)&&(e.blendEquationSeparate(vt[$],vt[ot]),m=$,E=ot),(Z!==y||ft!==x||ht!==w||Ut!==v)&&(e.blendFuncSeparate(At[Z],At[ft],At[ht],At[Ut]),y=Z,x=ft,w=ht,v=Ut),(Kt.equals(M)===!1||rt!==N)&&(e.blendColor(Kt.r,Kt.g,Kt.b,rt),M.copy(Kt),N=rt),u=L,R=!1}function Ue(L,$){L.side===Ui?Bt(e.CULL_FACE):gt(e.CULL_FACE);let Z=L.side===Wn;$&&(Z=!Z),fn(Z),L.blending===cl&&L.transparent===!1?Zt(Nr):Zt(L.blending,L.blendEquation,L.blendSrc,L.blendDst,L.blendEquationAlpha,L.blendSrcAlpha,L.blendDstAlpha,L.blendColor,L.blendAlpha,L.premultipliedAlpha),r.setFunc(L.depthFunc),r.setTest(L.depthTest),r.setMask(L.depthWrite),a.setMask(L.colorWrite);let ft=L.stencilWrite;o.setTest(ft),ft&&(o.setMask(L.stencilWriteMask),o.setFunc(L.stencilFunc,L.stencilRef,L.stencilFuncMask),o.setOp(L.stencilFail,L.stencilZFail,L.stencilZPass)),We(L.polygonOffset,L.polygonOffsetFactor,L.polygonOffsetUnits),L.alphaToCoverage===!0?gt(e.SAMPLE_ALPHA_TO_COVERAGE):Bt(e.SAMPLE_ALPHA_TO_COVERAGE)}function fn(L){D!==L&&(L?e.frontFace(e.CW):e.frontFace(e.CCW),D=L)}function Me(L){L!==HM?(gt(e.CULL_FACE),L!==O&&(L===A0?e.cullFace(e.BACK):L===GM?e.cullFace(e.FRONT):e.cullFace(e.FRONT_AND_BACK))):Bt(e.CULL_FACE),O=L}function Nn(L){L!==H&&(k&&e.lineWidth(L),H=L)}function We(L,$,Z){L?(gt(e.POLYGON_OFFSET_FILL),(U!==$||W!==Z)&&(U=$,W=Z,r.getReversed()&&($=-$,Z=-Z),e.polygonOffset($,Z))):Bt(e.POLYGON_OFFSET_FILL)}function Dn(L){L?gt(e.SCISSOR_TEST):Bt(e.SCISSOR_TEST)}function Ln(L){L===void 0&&(L=e.TEXTURE0+Y-1),et!==L&&(e.activeTexture(L),et=L)}function Un(L,$,Z){Z===void 0&&(et===null?Z=e.TEXTURE0+Y-1:Z=et);let ft=nt[Z];ft===void 0&&(ft={type:void 0,texture:void 0},nt[Z]=ft),(ft.type!==L||ft.texture!==$)&&(et!==Z&&(e.activeTexture(Z),et=Z),e.bindTexture(L,$||Rt[L]),ft.type=L,ft.texture=$)}function P(){let L=nt[et];L!==void 0&&L.type!==void 0&&(e.bindTexture(L.type,null),L.type=void 0,L.texture=void 0)}function qn(){try{e.compressedTexImage2D(...arguments)}catch(L){Gt("WebGLState:",L)}}function Ee(){try{e.compressedTexImage3D(...arguments)}catch(L){Gt("WebGLState:",L)}}function Ot(){try{e.texSubImage2D(...arguments)}catch(L){Gt("WebGLState:",L)}}function at(){try{e.texSubImage3D(...arguments)}catch(L){Gt("WebGLState:",L)}}function le(){try{e.compressedTexSubImage2D(...arguments)}catch(L){Gt("WebGLState:",L)}}function Mt(){try{e.compressedTexSubImage3D(...arguments)}catch(L){Gt("WebGLState:",L)}}function Lt(){try{e.texStorage2D(...arguments)}catch(L){Gt("WebGLState:",L)}}function C(){try{e.texStorage3D(...arguments)}catch(L){Gt("WebGLState:",L)}}function S(){try{e.texImage2D(...arguments)}catch(L){Gt("WebGLState:",L)}}function F(){try{e.texImage3D(...arguments)}catch(L){Gt("WebGLState:",L)}}function it(L){return p[L]!==void 0?p[L]:e.getParameter(L)}function j(L,$){p[L]!==$&&(e.pixelStorei(L,$),p[L]=$)}function lt(L){K.equals(L)===!1&&(e.scissor(L.x,L.y,L.z,L.w),K.copy(L))}function ct(L){pt.equals(L)===!1&&(e.viewport(L.x,L.y,L.z,L.w),pt.copy(L))}function J(L,$){let Z=c.get($);Z===void 0&&(Z=new WeakMap,c.set($,Z));let ft=Z.get(L);ft===void 0&&(ft=e.getUniformBlockIndex($,L.name),e.uniformBlockBinding($,ft,ft),Z.set(L,ft))}function Q(L,$,Z){let ot=c.get($).get(L);l[ot]!==Z&&(e.bindBufferBase(e.UNIFORM_BUFFER,ot,Z),l[ot]=Z)}function ut(){e.disable(e.BLEND),e.disable(e.CULL_FACE),e.disable(e.DEPTH_TEST),e.disable(e.POLYGON_OFFSET_FILL),e.disable(e.SCISSOR_TEST),e.disable(e.STENCIL_TEST),e.disable(e.SAMPLE_ALPHA_TO_COVERAGE),e.blendEquation(e.FUNC_ADD),e.blendFunc(e.ONE,e.ZERO),e.blendFuncSeparate(e.ONE,e.ZERO,e.ONE,e.ZERO),e.blendColor(0,0,0,0),e.colorMask(!0,!0,!0,!0),e.clearColor(0,0,0,0),e.depthMask(!0),e.depthFunc(e.LESS),r.setReversed(!1),e.clearDepth(1),e.stencilMask(4294967295),e.stencilFunc(e.ALWAYS,0,4294967295),e.stencilOp(e.KEEP,e.KEEP,e.KEEP),e.clearStencil(0),e.cullFace(e.BACK),e.frontFace(e.CCW),e.polygonOffset(0,0),e.activeTexture(e.TEXTURE0),e.bindFramebuffer(e.FRAMEBUFFER,null),e.bindFramebuffer(e.DRAW_FRAMEBUFFER,null),e.bindFramebuffer(e.READ_FRAMEBUFFER,null),e.useProgram(null),e.lineWidth(1),e.scissor(0,0,e.canvas.width,e.canvas.height),e.viewport(0,0,e.canvas.width,e.canvas.height),e.pixelStorei(e.PACK_ALIGNMENT,4),e.pixelStorei(e.UNPACK_ALIGNMENT,4),e.pixelStorei(e.UNPACK_FLIP_Y_WEBGL,!1),e.pixelStorei(e.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),e.pixelStorei(e.UNPACK_COLORSPACE_CONVERSION_WEBGL,e.BROWSER_DEFAULT_WEBGL),e.pixelStorei(e.PACK_ROW_LENGTH,0),e.pixelStorei(e.PACK_SKIP_PIXELS,0),e.pixelStorei(e.PACK_SKIP_ROWS,0),e.pixelStorei(e.UNPACK_ROW_LENGTH,0),e.pixelStorei(e.UNPACK_IMAGE_HEIGHT,0),e.pixelStorei(e.UNPACK_SKIP_PIXELS,0),e.pixelStorei(e.UNPACK_SKIP_ROWS,0),e.pixelStorei(e.UNPACK_SKIP_IMAGES,0),f={},p={},et=null,nt={},h={},l={},d=new WeakMap,_=[],b=null,g=!1,u=null,m=null,y=null,x=null,E=null,w=null,v=null,M=new qt(0,0,0),N=0,R=!1,D=null,O=null,H=null,U=null,W=null,K.set(0,0,e.canvas.width,e.canvas.height),pt.set(0,0,e.canvas.width,e.canvas.height),a.reset(),r.reset(),o.reset()}return{buffers:{color:a,depth:r,stencil:o},enable:gt,disable:Bt,bindFramebuffer:Se,drawBuffers:Nt,useProgram:Qt,setBlending:Zt,setMaterial:Ue,setFlipSided:fn,setCullFace:Me,setLineWidth:Nn,setPolygonOffset:We,setScissorTest:Dn,activeTexture:Ln,bindTexture:Un,unbindTexture:P,compressedTexImage2D:qn,compressedTexImage3D:Ee,texImage2D:S,texImage3D:F,pixelStorei:j,getParameter:it,updateUBOMapping:J,uniformBlockBinding:Q,texStorage2D:Lt,texStorage3D:C,texSubImage2D:Ot,texSubImage3D:at,compressedTexSubImage2D:le,compressedTexSubImage3D:Mt,scissor:lt,viewport:ct,reset:ut}}function MD(e,t,n,i,s,a,r){let o=t.has("WEBGL_multisampled_render_to_texture")?t.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator=="undefined"?!1:/OculusBrowser/g.test(navigator.userAgent),c=new $t,f=new WeakMap,p=new Set,h,d=new WeakMap,_=new Set,b=new FinalizationRegistry(C=>_.delete(C)),g=!1;try{g=typeof OffscreenCanvas!="undefined"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function u(C,S){return g?new OffscreenCanvas(C,S):Ec("canvas")}function m(C,S,F){let it=1,j=Lt(C);if((j.width>F||j.height>F)&&(it=F/Math.max(j.width,j.height)),it<1)if(typeof HTMLImageElement!="undefined"&&C instanceof HTMLImageElement||typeof HTMLCanvasElement!="undefined"&&C instanceof HTMLCanvasElement||typeof ImageBitmap!="undefined"&&C instanceof ImageBitmap||typeof VideoFrame!="undefined"&&C instanceof VideoFrame){let lt=Math.floor(it*j.width),ct=Math.floor(it*j.height);h===void 0&&(h=u(lt,ct));let J=S?u(lt,ct):h;return J.width=lt,J.height=ct,J.getContext("2d").drawImage(C,0,0,lt,ct),zt("WebGLRenderer: Texture has been resized from ("+j.width+"x"+j.height+") to ("+lt+"x"+ct+")."),J}else return"data"in C&&zt("WebGLRenderer: Image in DataTexture is too big ("+j.width+"x"+j.height+")."),C;return C}function y(C){return C.generateMipmaps}function x(C){e.generateMipmap(C)}function E(C){return C.isWebGLCubeRenderTarget?e.TEXTURE_CUBE_MAP:C.isWebGL3DRenderTarget?e.TEXTURE_3D:C.isWebGLArrayRenderTarget||C.isCompressedArrayTexture?e.TEXTURE_2D_ARRAY:e.TEXTURE_2D}function w(C,S,F,it,j,lt=!1){if(C!==null){if(e[C]!==void 0)return e[C];zt("WebGLRenderer: Attempt to use non-existing WebGL internal format '"+C+"'")}let ct;it&&(ct=t.get("EXT_texture_norm16"),ct||zt("WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension"));let J=S;if(S===e.RED&&(F===e.FLOAT&&(J=e.R32F),F===e.HALF_FLOAT&&(J=e.R16F),F===e.UNSIGNED_BYTE&&(J=e.R8),F===e.UNSIGNED_SHORT&&ct&&(J=ct.R16_EXT),F===e.SHORT&&ct&&(J=ct.R16_SNORM_EXT)),S===e.RED_INTEGER&&(F===e.UNSIGNED_BYTE&&(J=e.R8UI),F===e.UNSIGNED_SHORT&&(J=e.R16UI),F===e.UNSIGNED_INT&&(J=e.R32UI),F===e.BYTE&&(J=e.R8I),F===e.SHORT&&(J=e.R16I),F===e.INT&&(J=e.R32I)),S===e.RG&&(F===e.FLOAT&&(J=e.RG32F),F===e.HALF_FLOAT&&(J=e.RG16F),F===e.UNSIGNED_BYTE&&(J=e.RG8),F===e.UNSIGNED_SHORT&&ct&&(J=ct.RG16_EXT),F===e.SHORT&&ct&&(J=ct.RG16_SNORM_EXT)),S===e.RG_INTEGER&&(F===e.UNSIGNED_BYTE&&(J=e.RG8UI),F===e.UNSIGNED_SHORT&&(J=e.RG16UI),F===e.UNSIGNED_INT&&(J=e.RG32UI),F===e.BYTE&&(J=e.RG8I),F===e.SHORT&&(J=e.RG16I),F===e.INT&&(J=e.RG32I)),S===e.RGB_INTEGER&&(F===e.UNSIGNED_BYTE&&(J=e.RGB8UI),F===e.UNSIGNED_SHORT&&(J=e.RGB16UI),F===e.UNSIGNED_INT&&(J=e.RGB32UI),F===e.BYTE&&(J=e.RGB8I),F===e.SHORT&&(J=e.RGB16I),F===e.INT&&(J=e.RGB32I)),S===e.RGBA_INTEGER&&(F===e.UNSIGNED_BYTE&&(J=e.RGBA8UI),F===e.UNSIGNED_SHORT&&(J=e.RGBA16UI),F===e.UNSIGNED_INT&&(J=e.RGBA32UI),F===e.BYTE&&(J=e.RGBA8I),F===e.SHORT&&(J=e.RGBA16I),F===e.INT&&(J=e.RGBA32I)),S===e.RGB&&(F===e.UNSIGNED_SHORT&&ct&&(J=ct.RGB16_EXT),F===e.SHORT&&ct&&(J=ct.RGB16_SNORM_EXT),F===e.UNSIGNED_INT_5_9_9_9_REV&&(J=e.RGB9_E5),F===e.UNSIGNED_INT_10F_11F_11F_REV&&(J=e.R11F_G11F_B10F)),S===e.RGBA){let Q=lt?Mc:re.getTransfer(j);F===e.FLOAT&&(J=e.RGBA32F),F===e.HALF_FLOAT&&(J=e.RGBA16F),F===e.UNSIGNED_BYTE&&(J=Q===me?e.SRGB8_ALPHA8:e.RGBA8),F===e.UNSIGNED_SHORT&&ct&&(J=ct.RGBA16_EXT),F===e.SHORT&&ct&&(J=ct.RGBA16_SNORM_EXT),F===e.UNSIGNED_SHORT_4_4_4_4&&(J=e.RGBA4),F===e.UNSIGNED_SHORT_5_5_5_1&&(J=e.RGB5_A1)}return(J===e.R16F||J===e.R32F||J===e.RG16F||J===e.RG32F||J===e.RGBA16F||J===e.RGBA32F)&&t.get("EXT_color_buffer_float"),J}function v(C,S){let F;return C?S===null||S===Wi||S===Ur?F=e.DEPTH24_STENCIL8:S===qi?F=e.DEPTH32F_STENCIL8:S===hl&&(F=e.DEPTH24_STENCIL8,zt("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):S===null||S===Wi||S===Ur?F=e.DEPTH_COMPONENT24:S===qi?F=e.DEPTH_COMPONENT32F:S===hl&&(F=e.DEPTH_COMPONENT16),F}function M(C,S){return y(C)===!0||C.isFramebufferTexture&&C.minFilter!==hn&&C.minFilter!==Vn?Math.log2(Math.max(S.width,S.height))+1:C.mipmaps.length>0?C.mipmaps.length:C.isCompressedTexture&&Array.isArray(C.image)?S.mipmaps.length:1}function N(C){let S=new WeakRef(C);i.get(C).__ref=S,_.add(S),b.register(C,S,S)}function R(C){let S=i.get(C).__ref;S!==void 0&&(_.delete(S),b.unregister(S))}function D(C){H(C.target)}function O(C){U(C.target)}function H(C){C.removeEventListener("dispose",D),R(C),Y(C),C.isVideoTexture&&f.delete(C),C.isHTMLTexture&&p.delete(C)}function U(C){C.removeEventListener("dispose",O),R(C),st(C)}function W(){for(let C of _){let S=C.deref();S!==void 0&&(S.isRenderTarget===!0?U(S):H(S))}_.clear(),p.clear()}function Y(C){let S=i.get(C);if(S.__webglInit===void 0)return;let F=C.source,it=d.get(F);if(it){let j=it[S.__cacheKey];j.usedTimes--,j.usedTimes===0&&k(C),Object.keys(it).length===0&&d.delete(F)}i.remove(C)}function k(C){let S=i.get(C);e.deleteTexture(S.__webglTexture);let F=C.source,it=d.get(F);delete it[S.__cacheKey],r.memory.textures--}function st(C){let S=i.get(C);S.__depthDisposeCallback&&S.__depthDisposeCallback();let F=C.depthTexture;if(F&&F.renderTarget===C&&H(F),C.isWebGLCubeRenderTarget)for(let j=0;j<6;j++){if(Array.isArray(S.__webglFramebuffer[j]))for(let lt=0;lt<S.__webglFramebuffer[j].length;lt++)e.deleteFramebuffer(S.__webglFramebuffer[j][lt]);else e.deleteFramebuffer(S.__webglFramebuffer[j]);S.__webglDepthbuffer&&e.deleteRenderbuffer(S.__webglDepthbuffer[j])}else{if(Array.isArray(S.__webglFramebuffer))for(let j=0;j<S.__webglFramebuffer.length;j++)e.deleteFramebuffer(S.__webglFramebuffer[j]);else e.deleteFramebuffer(S.__webglFramebuffer);if(S.__webglDepthbuffer&&e.deleteRenderbuffer(S.__webglDepthbuffer),S.__webglMultisampledFramebuffer&&e.deleteFramebuffer(S.__webglMultisampledFramebuffer),S.__webglColorRenderbuffer)for(let j=0;j<S.__webglColorRenderbuffer.length;j++)S.__webglColorRenderbuffer[j]&&e.deleteRenderbuffer(S.__webglColorRenderbuffer[j]);S.__webglDepthRenderbuffer&&e.deleteRenderbuffer(S.__webglDepthRenderbuffer)}let it=C.textures;for(let j=0,lt=it.length;j<lt;j++){let ct=i.get(it[j]);ct.__webglTexture&&(e.deleteTexture(ct.__webglTexture),r.memory.textures--),i.remove(it[j])}i.remove(C)}let q=0;function et(){q=0}function nt(){return q}function St(C){q=C}function Ft(){let C=q;return C>=s.maxTextures&&zt("WebGLTextures: Trying to use "+(C+1)+" texture units while this GPU supports only "+s.maxTextures),q+=1,C}function K(C){let S=[];return S.push(C.wrapS),S.push(C.wrapT),S.push(C.wrapR||0),S.push(C.magFilter),S.push(C.minFilter),S.push(C.anisotropy),S.push(C.internalFormat),S.push(C.format),S.push(C.type),S.push(C.generateMipmaps),S.push(C.mipmapsAutoUpdate),S.push(C.premultiplyAlpha),S.push(C.flipY),S.push(C.unpackAlignment),S.push(C.colorSpace),S.join()}function pt(C,S){let F=i.get(C);if(C.isVideoTexture&&le(C),C.isRenderTargetTexture===!1&&C.isExternalTexture!==!0&&C.version>0&&F.__version!==C.version){let it=C.image;if(it===null)zt("WebGLRenderer: Texture marked for update but no image data found.");else if(it.complete===!1)zt("WebGLRenderer: Texture marked for update but image is incomplete");else{Ue(F,C,S);return}}else C.isExternalTexture&&(F.__webglTexture=C.sourceTexture?C.sourceTexture:null);n.bindTexture(e.TEXTURE_2D,F.__webglTexture,e.TEXTURE0+S)}function bt(C,S){let F=i.get(C);if(C.isRenderTargetTexture===!1&&C.version>0&&F.__version!==C.version){Ue(F,C,S);return}else C.isExternalTexture&&(F.__webglTexture=C.sourceTexture?C.sourceTexture:null);n.bindTexture(e.TEXTURE_2D_ARRAY,F.__webglTexture,e.TEXTURE0+S)}function Rt(C,S){let F=i.get(C);if(C.isRenderTargetTexture===!1&&C.version>0&&F.__version!==C.version){Ue(F,C,S);return}n.bindTexture(e.TEXTURE_3D,F.__webglTexture,e.TEXTURE0+S)}function gt(C,S){let F=i.get(C);if(C.version>0&&F.__version!==C.version){fn(F,C,S);return}n.bindTexture(e.TEXTURE_CUBE_MAP,F.__webglTexture,e.TEXTURE0+S)}let Bt={[Cr]:e.REPEAT,[hs]:e.CLAMP_TO_EDGE,[bf]:e.MIRRORED_REPEAT},Se={[hn]:e.NEAREST,[l1]:e.NEAREST_MIPMAP_NEAREST,[Vc]:e.NEAREST_MIPMAP_LINEAR,[Vn]:e.LINEAR,[Zf]:e.LINEAR_MIPMAP_NEAREST,[Qs]:e.LINEAR_MIPMAP_LINEAR},Nt={[f1]:e.NEVER,[J0]:e.ALWAYS,[d1]:e.LESS,[Z0]:e.LEQUAL,[p1]:e.EQUAL,[K0]:e.GEQUAL,[m1]:e.GREATER,[g1]:e.NOTEQUAL};function Qt(C,S){if(S.type===qi&&t.has("OES_texture_float_linear")===!1&&(S.magFilter===Vn||S.magFilter===Zf||S.magFilter===Vc||S.magFilter===Qs||S.minFilter===Vn||S.minFilter===Zf||S.minFilter===Vc||S.minFilter===Qs)&&zt("WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),e.texParameteri(C,e.TEXTURE_WRAP_S,Bt[S.wrapS]),e.texParameteri(C,e.TEXTURE_WRAP_T,Bt[S.wrapT]),(C===e.TEXTURE_3D||C===e.TEXTURE_2D_ARRAY)&&e.texParameteri(C,e.TEXTURE_WRAP_R,Bt[S.wrapR]),e.texParameteri(C,e.TEXTURE_MAG_FILTER,Se[S.magFilter]),e.texParameteri(C,e.TEXTURE_MIN_FILTER,Se[S.minFilter]),S.compareFunction&&(e.texParameteri(C,e.TEXTURE_COMPARE_MODE,e.COMPARE_REF_TO_TEXTURE),e.texParameteri(C,e.TEXTURE_COMPARE_FUNC,Nt[S.compareFunction])),t.has("EXT_texture_filter_anisotropic")===!0){if(S.magFilter===hn||S.minFilter!==Vc&&S.minFilter!==Qs||S.type===qi&&t.has("OES_texture_float_linear")===!1)return;if(S.anisotropy>1||i.get(S).__currentAnisotropy){let F=t.get("EXT_texture_filter_anisotropic");e.texParameterf(C,F.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(S.anisotropy,s.getMaxAnisotropy())),i.get(S).__currentAnisotropy=S.anisotropy}}}function vt(C,S){let F=!1;C.__webglInit===void 0&&(C.__webglInit=!0,S.addEventListener("dispose",D),N(S));let it=S.source,j=d.get(it);j===void 0&&(j={},d.set(it,j));let lt=K(S);if(lt!==C.__cacheKey){j[lt]===void 0&&(j[lt]={texture:e.createTexture(),usedTimes:0},r.memory.textures++,F=!0),j[lt].usedTimes++;let ct=j[C.__cacheKey];ct!==void 0&&(j[C.__cacheKey].usedTimes--,ct.usedTimes===0&&k(S)),C.__cacheKey=lt,C.__webglTexture=j[lt].texture}return F}function At(C,S,F){return Math.floor(Math.floor(C/F)/S)}function Zt(C,S,F,it){let lt=C.updateRanges;if(lt.length===0)n.texSubImage2D(e.TEXTURE_2D,0,0,0,S.width,S.height,F,it,S.data);else{lt.sort((L,$)=>L.start-$.start);let ct=0;for(let L=1;L<lt.length;L++){let $=lt[ct],Z=lt[L],ft=$.start+$.count,ot=At(Z.start,S.width,4),ht=At($.start,S.width,4);Z.start<=ft+1&&ot===ht&&At(Z.start+Z.count-1,S.width,4)===ot?$.count=Math.max($.count,Z.start+Z.count-$.start):(++ct,lt[ct]=Z)}lt.length=ct+1;let J=n.getParameter(e.UNPACK_ROW_LENGTH),Q=n.getParameter(e.UNPACK_SKIP_PIXELS),ut=n.getParameter(e.UNPACK_SKIP_ROWS);n.pixelStorei(e.UNPACK_ROW_LENGTH,S.width);for(let L=0,$=lt.length;L<$;L++){let Z=lt[L],ft=Math.floor(Z.start/4),ot=Math.ceil(Z.count/4),ht=ft%S.width,Ut=Math.floor(ft/S.width),Kt=ot,rt=1;n.pixelStorei(e.UNPACK_SKIP_PIXELS,ht),n.pixelStorei(e.UNPACK_SKIP_ROWS,Ut),n.texSubImage2D(e.TEXTURE_2D,0,ht,Ut,Kt,rt,F,it,S.data)}C.clearUpdateRanges(),n.pixelStorei(e.UNPACK_ROW_LENGTH,J),n.pixelStorei(e.UNPACK_SKIP_PIXELS,Q),n.pixelStorei(e.UNPACK_SKIP_ROWS,ut)}}function Ue(C,S,F){let it=e.TEXTURE_2D;(S.isDataArrayTexture||S.isCompressedArrayTexture)&&(it=e.TEXTURE_2D_ARRAY),S.isData3DTexture&&(it=e.TEXTURE_3D);let j=vt(C,S),lt=S.source;n.bindTexture(it,C.__webglTexture,e.TEXTURE0+F);let ct=i.get(lt);if(lt.version!==ct.__version||j===!0){if(n.activeTexture(e.TEXTURE0+F),(typeof ImageBitmap!="undefined"&&S.image instanceof ImageBitmap)===!1){let rt=re.getPrimaries(re.workingColorSpace),It=S.colorSpace===$s?null:re.getPrimaries(S.colorSpace),Yt=S.colorSpace===$s||rt===It?e.NONE:e.BROWSER_DEFAULT_WEBGL;n.pixelStorei(e.UNPACK_FLIP_Y_WEBGL,S.flipY),n.pixelStorei(e.UNPACK_PREMULTIPLY_ALPHA_WEBGL,S.premultiplyAlpha),n.pixelStorei(e.UNPACK_COLORSPACE_CONVERSION_WEBGL,Yt)}n.pixelStorei(e.UNPACK_ALIGNMENT,S.unpackAlignment);let Q=m(S.image,!1,s.maxTextureSize);Q=Mt(S,Q);let ut=a.convert(S.format,S.colorSpace),L=a.convert(S.type),$=w(S.internalFormat,ut,L,S.normalized,S.colorSpace,S.isVideoTexture);Qt(it,S);let Z,ft=S.mipmaps,ot=S.isVideoTexture!==!0,ht=ct.__version===void 0||j===!0,Ut=lt.dataReady,Kt=M(S,Q);if(S.isDepthTexture)$=v(S.format===js,S.type),ht&&(ot?n.texStorage2D(e.TEXTURE_2D,1,$,Q.width,Q.height):n.texImage2D(e.TEXTURE_2D,0,$,Q.width,Q.height,0,ut,L,null));else if(S.isDataTexture)if(ft.length>0){ot&&ht&&n.texStorage2D(e.TEXTURE_2D,Kt,$,ft[0].width,ft[0].height);for(let rt=0,It=ft.length;rt<It;rt++)Z=ft[rt],ot?Ut&&n.texSubImage2D(e.TEXTURE_2D,rt,0,0,Z.width,Z.height,ut,L,Z.data):n.texImage2D(e.TEXTURE_2D,rt,$,Z.width,Z.height,0,ut,L,Z.data);S.generateMipmaps=!1}else ot?(ht&&n.texStorage2D(e.TEXTURE_2D,Kt,$,Q.width,Q.height),Ut&&Zt(S,Q,ut,L)):n.texImage2D(e.TEXTURE_2D,0,$,Q.width,Q.height,0,ut,L,Q.data);else if(S.isCompressedTexture)if(S.isCompressedArrayTexture){ot&&ht&&n.texStorage3D(e.TEXTURE_2D_ARRAY,Kt,$,ft[0].width,ft[0].height,Q.depth);for(let rt=0,It=ft.length;rt<It;rt++)if(Z=ft[rt],S.format!==Zi)if(ut!==null)if(ot){if(Ut)if(S.layerUpdates.size>0){let Yt=iv(Z.width,Z.height,S.format,S.type);for(let _t of S.layerUpdates){let ge=Z.data.subarray(_t*Yt/Z.data.BYTES_PER_ELEMENT,(_t+1)*Yt/Z.data.BYTES_PER_ELEMENT);n.compressedTexSubImage3D(e.TEXTURE_2D_ARRAY,rt,0,0,_t,Z.width,Z.height,1,ut,ge)}}else n.compressedTexSubImage3D(e.TEXTURE_2D_ARRAY,rt,0,0,0,Z.width,Z.height,Q.depth,ut,Z.data)}else n.compressedTexImage3D(e.TEXTURE_2D_ARRAY,rt,$,Z.width,Z.height,Q.depth,0,Z.data,0,0);else zt("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else ot?Ut&&n.texSubImage3D(e.TEXTURE_2D_ARRAY,rt,0,0,0,Z.width,Z.height,Q.depth,ut,L,Z.data):n.texImage3D(e.TEXTURE_2D_ARRAY,rt,$,Z.width,Z.height,Q.depth,0,ut,L,Z.data);S.layerUpdates.size>0&&S.clearLayerUpdates()}else{ot&&ht&&n.texStorage2D(e.TEXTURE_2D,Kt,$,ft[0].width,ft[0].height);for(let rt=0,It=ft.length;rt<It;rt++)Z=ft[rt],S.format!==Zi?ut!==null?ot?Ut&&n.compressedTexSubImage2D(e.TEXTURE_2D,rt,0,0,Z.width,Z.height,ut,Z.data):n.compressedTexImage2D(e.TEXTURE_2D,rt,$,Z.width,Z.height,0,Z.data):zt("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):ot?Ut&&n.texSubImage2D(e.TEXTURE_2D,rt,0,0,Z.width,Z.height,ut,L,Z.data):n.texImage2D(e.TEXTURE_2D,rt,$,Z.width,Z.height,0,ut,L,Z.data)}else if(S.isDataArrayTexture)if(ot){if(ht&&n.texStorage3D(e.TEXTURE_2D_ARRAY,Kt,$,Q.width,Q.height,Q.depth),Ut)if(S.layerUpdates.size>0){let rt=iv(Q.width,Q.height,S.format,S.type);for(let It of S.layerUpdates){let Yt=Q.data.subarray(It*rt/Q.data.BYTES_PER_ELEMENT,(It+1)*rt/Q.data.BYTES_PER_ELEMENT);n.texSubImage3D(e.TEXTURE_2D_ARRAY,0,0,0,It,Q.width,Q.height,1,ut,L,Yt)}S.clearLayerUpdates()}else n.texSubImage3D(e.TEXTURE_2D_ARRAY,0,0,0,0,Q.width,Q.height,Q.depth,ut,L,Q.data)}else n.texImage3D(e.TEXTURE_2D_ARRAY,0,$,Q.width,Q.height,Q.depth,0,ut,L,Q.data);else if(S.isData3DTexture)ot?(ht&&n.texStorage3D(e.TEXTURE_3D,Kt,$,Q.width,Q.height,Q.depth),Ut&&n.texSubImage3D(e.TEXTURE_3D,0,0,0,0,Q.width,Q.height,Q.depth,ut,L,Q.data)):n.texImage3D(e.TEXTURE_3D,0,$,Q.width,Q.height,Q.depth,0,ut,L,Q.data);else if(S.isFramebufferTexture){if(ht)if(ot)n.texStorage2D(e.TEXTURE_2D,Kt,$,Q.width,Q.height);else{let rt=Q.width,It=Q.height;for(let Yt=0;Yt<Kt;Yt++)n.texImage2D(e.TEXTURE_2D,Yt,$,rt,It,0,ut,L,null),rt>>=1,It>>=1}}else if(S.isHTMLTexture){if("texElementImage2D"in e){let rt=e.canvas;if(rt.hasAttribute("layoutsubtree")||rt.setAttribute("layoutsubtree","true"),Q.parentNode!==rt){rt.appendChild(Q),p.add(S),rt.onpaint=It=>{let Yt=It.changedElements;for(let _t of p)Yt.includes(_t.image)&&(_t.needsUpdate=!0)},rt.requestPaint();return}if(e.texElementImage2D.length===3)e.texElementImage2D(e.TEXTURE_2D,e.RGBA8,Q);else{let Yt=e.RGBA,_t=e.RGBA,ge=e.UNSIGNED_BYTE;e.texElementImage2D(e.TEXTURE_2D,0,Yt,_t,ge,Q)}e.texParameteri(e.TEXTURE_2D,e.TEXTURE_MIN_FILTER,e.LINEAR),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_WRAP_S,e.CLAMP_TO_EDGE),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_WRAP_T,e.CLAMP_TO_EDGE)}}else if(ft.length>0){if(ot&&ht){let rt=Lt(ft[0]);n.texStorage2D(e.TEXTURE_2D,Kt,$,rt.width,rt.height)}for(let rt=0,It=ft.length;rt<It;rt++)Z=ft[rt],ot?Ut&&n.texSubImage2D(e.TEXTURE_2D,rt,0,0,ut,L,Z):n.texImage2D(e.TEXTURE_2D,rt,$,ut,L,Z);S.generateMipmaps=!1}else if(ot){if(ht){let rt=Lt(Q);n.texStorage2D(e.TEXTURE_2D,Kt,$,rt.width,rt.height)}Ut&&n.texSubImage2D(e.TEXTURE_2D,0,0,0,ut,L,Q)}else n.texImage2D(e.TEXTURE_2D,0,$,ut,L,Q);y(S)&&S.mipmapsAutoUpdate===!0&&x(it),ct.__version=lt.version,S.onUpdate&&S.onUpdate(S)}C.__version=S.version}function fn(C,S,F){if(S.image.length!==6)return;let it=vt(C,S),j=S.source;n.bindTexture(e.TEXTURE_CUBE_MAP,C.__webglTexture,e.TEXTURE0+F);let lt=i.get(j);if(j.version!==lt.__version||it===!0){n.activeTexture(e.TEXTURE0+F);let ct=re.getPrimaries(re.workingColorSpace),J=S.colorSpace===$s?null:re.getPrimaries(S.colorSpace),Q=S.colorSpace===$s||ct===J?e.NONE:e.BROWSER_DEFAULT_WEBGL;n.pixelStorei(e.UNPACK_FLIP_Y_WEBGL,S.flipY),n.pixelStorei(e.UNPACK_PREMULTIPLY_ALPHA_WEBGL,S.premultiplyAlpha),n.pixelStorei(e.UNPACK_ALIGNMENT,S.unpackAlignment),n.pixelStorei(e.UNPACK_COLORSPACE_CONVERSION_WEBGL,Q);let ut=S.isCompressedTexture||S.image[0].isCompressedTexture,L=S.image[0]&&S.image[0].isDataTexture,$=[];for(let _t=0;_t<6;_t++)!ut&&!L?$[_t]=m(S.image[_t],!0,s.maxCubemapSize):$[_t]=L?S.image[_t].image:S.image[_t],$[_t]=Mt(S,$[_t]);let Z=$[0],ft=a.convert(S.format,S.colorSpace),ot=a.convert(S.type),ht=w(S.internalFormat,ft,ot,S.normalized,S.colorSpace),Ut=S.isVideoTexture!==!0,Kt=lt.__version===void 0||it===!0,rt=j.dataReady,It=M(S,Z);Qt(e.TEXTURE_CUBE_MAP,S);let Yt;if(S.isDepthTexture){if(ht=v(S.format===js,S.type),Kt)if(Ut)n.texStorage2D(e.TEXTURE_CUBE_MAP,1,ht,Z.width,Z.height);else for(let _t=0;_t<6;_t++)n.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+_t,0,ht,Z.width,Z.height,0,ft,ot,null)}else if(ut){Ut&&Kt&&n.texStorage2D(e.TEXTURE_CUBE_MAP,It,ht,Z.width,Z.height);for(let _t=0;_t<6;_t++){Yt=$[_t].mipmaps;for(let ge=0;ge<Yt.length;ge++){let sn=Yt[ge];S.format!==Zi?ft!==null?Ut?rt&&n.compressedTexSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+_t,ge,0,0,sn.width,sn.height,ft,sn.data):n.compressedTexImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+_t,ge,ht,sn.width,sn.height,0,sn.data):zt("WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):Ut?rt&&n.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+_t,ge,0,0,sn.width,sn.height,ft,ot,sn.data):n.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+_t,ge,ht,sn.width,sn.height,0,ft,ot,sn.data)}}}else{if(Yt=S.mipmaps,Ut&&Kt){Yt.length>0&&It++;let _t=Lt($[0]);n.texStorage2D(e.TEXTURE_CUBE_MAP,It,ht,_t.width,_t.height)}for(let _t=0;_t<6;_t++)if(L){Ut?rt&&n.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+_t,0,0,0,$[_t].width,$[_t].height,ft,ot,$[_t].data):n.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+_t,0,ht,$[_t].width,$[_t].height,0,ft,ot,$[_t].data);for(let ge=0;ge<Yt.length;ge++){let ea=Yt[ge].image[_t].image;Ut?rt&&n.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+_t,ge+1,0,0,ea.width,ea.height,ft,ot,ea.data):n.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+_t,ge+1,ht,ea.width,ea.height,0,ft,ot,ea.data)}}else{Ut?rt&&n.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+_t,0,0,0,ft,ot,$[_t]):n.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+_t,0,ht,ft,ot,$[_t]);for(let ge=0;ge<Yt.length;ge++){let sn=Yt[ge];Ut?rt&&n.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+_t,ge+1,0,0,ft,ot,sn.image[_t]):n.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+_t,ge+1,ht,ft,ot,sn.image[_t])}}}y(S)&&S.mipmapsAutoUpdate===!0&&x(e.TEXTURE_CUBE_MAP),lt.__version=j.version,S.onUpdate&&S.onUpdate(S)}C.__version=S.version}function Me(C,S,F,it,j,lt){let ct=a.convert(F.format,F.colorSpace),J=a.convert(F.type),Q=w(F.internalFormat,ct,J,F.normalized,F.colorSpace),ut=i.get(S),L=i.get(F);if(L.__renderTarget=S,!ut.__hasExternalTextures){let $=Math.max(1,S.width>>lt),Z=Math.max(1,S.height>>lt);j===e.TEXTURE_3D||j===e.TEXTURE_2D_ARRAY?n.texImage3D(j,lt,Q,$,Z,S.depth,0,ct,J,null):n.texImage2D(j,lt,Q,$,Z,0,ct,J,null)}n.bindFramebuffer(e.FRAMEBUFFER,C),at(S)?o.framebufferTexture2DMultisampleEXT(e.FRAMEBUFFER,it,j,L.__webglTexture,0,Ot(S)):(j===e.TEXTURE_2D||j>=e.TEXTURE_CUBE_MAP_POSITIVE_X&&j<=e.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&e.framebufferTexture2D(e.FRAMEBUFFER,it,j,L.__webglTexture,lt),n.bindFramebuffer(e.FRAMEBUFFER,null)}function Nn(C,S,F){if(e.bindRenderbuffer(e.RENDERBUFFER,C),S.depthBuffer){let it=S.depthTexture,j=it&&it.isDepthTexture?it.type:null,lt=v(S.stencilBuffer,j),ct=S.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT;at(S)?o.renderbufferStorageMultisampleEXT(e.RENDERBUFFER,Ot(S),lt,S.width,S.height):F?e.renderbufferStorageMultisample(e.RENDERBUFFER,Ot(S),lt,S.width,S.height):e.renderbufferStorage(e.RENDERBUFFER,lt,S.width,S.height),e.framebufferRenderbuffer(e.FRAMEBUFFER,ct,e.RENDERBUFFER,C)}else{let it=S.textures;for(let j=0;j<it.length;j++){let lt=it[j],ct=a.convert(lt.format,lt.colorSpace),J=a.convert(lt.type),Q=w(lt.internalFormat,ct,J,lt.normalized,lt.colorSpace);at(S)?o.renderbufferStorageMultisampleEXT(e.RENDERBUFFER,Ot(S),Q,S.width,S.height):F?e.renderbufferStorageMultisample(e.RENDERBUFFER,Ot(S),Q,S.width,S.height):e.renderbufferStorage(e.RENDERBUFFER,Q,S.width,S.height)}}e.bindRenderbuffer(e.RENDERBUFFER,null)}function We(C,S,F){let it=S.isWebGLCubeRenderTarget===!0;if(n.bindFramebuffer(e.FRAMEBUFFER,C),!(S.depthTexture&&S.depthTexture.isDepthTexture))throw new Error("THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.");let j=i.get(S.depthTexture);j.__renderTarget=S;let lt=it?S.depthTexture.image[0]:S.depthTexture.image;(!j.__webglTexture||lt.width!==S.width||lt.height!==S.height)&&(lt.width=S.width,lt.height=S.height,S.depthTexture.needsUpdate=!0),it?gt(S.depthTexture,0):pt(S.depthTexture,0);let ct=j.__webglTexture,J=Ot(S),Q=it?e.TEXTURE_CUBE_MAP_POSITIVE_X+F:e.TEXTURE_2D,ut=S.depthTexture.format===js?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT;if(S.depthTexture.format===qs)at(S)?o.framebufferTexture2DMultisampleEXT(e.FRAMEBUFFER,ut,Q,ct,0,J):e.framebufferTexture2D(e.FRAMEBUFFER,ut,Q,ct,0);else if(S.depthTexture.format===js)at(S)?o.framebufferTexture2DMultisampleEXT(e.FRAMEBUFFER,ut,Q,ct,0,J):e.framebufferTexture2D(e.FRAMEBUFFER,ut,Q,ct,0);else throw new Error("THREE.WebGLTextures: Unknown depthTexture format.")}function Dn(C){let S=i.get(C),F=C.isWebGLCubeRenderTarget===!0;if(S.__boundDepthTexture!==C.depthTexture){let it=C.depthTexture;if(S.__depthDisposeCallback&&S.__depthDisposeCallback(),it){let j=()=>{delete S.__boundDepthTexture,delete S.__depthDisposeCallback,it.removeEventListener("dispose",j)};it.addEventListener("dispose",j),S.__depthDisposeCallback=j}S.__boundDepthTexture=it}if(C.depthTexture&&!S.__autoAllocateDepthBuffer)if(F)for(let it=0;it<6;it++)We(S.__webglFramebuffer[it],C,it);else C.texture.mipmaps.length>0?We(S.__webglFramebuffer[0],C,0):We(S.__webglFramebuffer,C,0);else if(F){S.__webglDepthbuffer=[];for(let it=0;it<6;it++)if(n.bindFramebuffer(e.FRAMEBUFFER,S.__webglFramebuffer[it]),S.__webglDepthbuffer[it]===void 0)S.__webglDepthbuffer[it]=e.createRenderbuffer(),Nn(S.__webglDepthbuffer[it],C,!1);else{let j=C.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT,lt=S.__webglDepthbuffer[it];e.bindRenderbuffer(e.RENDERBUFFER,lt),e.framebufferRenderbuffer(e.FRAMEBUFFER,j,e.RENDERBUFFER,lt)}}else if(C.texture.mipmaps.length>0?n.bindFramebuffer(e.FRAMEBUFFER,S.__webglFramebuffer[0]):n.bindFramebuffer(e.FRAMEBUFFER,S.__webglFramebuffer),S.__webglDepthbuffer===void 0)S.__webglDepthbuffer=e.createRenderbuffer(),Nn(S.__webglDepthbuffer,C,!1);else{let j=C.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT,lt=S.__webglDepthbuffer;e.bindRenderbuffer(e.RENDERBUFFER,lt),e.framebufferRenderbuffer(e.FRAMEBUFFER,j,e.RENDERBUFFER,lt)}n.bindFramebuffer(e.FRAMEBUFFER,null)}function Ln(C,S,F){let it=i.get(C);S!==void 0&&Me(it.__webglFramebuffer,C,C.texture,e.COLOR_ATTACHMENT0,e.TEXTURE_2D,0),F!==void 0&&Dn(C)}function Un(C){let S=C.texture,F=i.get(C),it=i.get(S);C.addEventListener("dispose",O),N(C);let j=C.textures,lt=C.isWebGLCubeRenderTarget===!0,ct=j.length>1;if(ct||(it.__webglTexture===void 0&&(it.__webglTexture=e.createTexture()),it.__version=S.version,r.memory.textures++),lt){F.__webglFramebuffer=[];for(let J=0;J<6;J++)if(S.mipmaps.length>0){F.__webglFramebuffer[J]=[];for(let Q=0;Q<S.mipmaps.length;Q++)F.__webglFramebuffer[J][Q]=e.createFramebuffer()}else F.__webglFramebuffer[J]=e.createFramebuffer()}else{if(S.mipmaps.length>0){F.__webglFramebuffer=[];for(let J=0;J<S.mipmaps.length;J++)F.__webglFramebuffer[J]=e.createFramebuffer()}else F.__webglFramebuffer=e.createFramebuffer();if(ct)for(let J=0,Q=j.length;J<Q;J++){let ut=i.get(j[J]);ut.__webglTexture===void 0&&(ut.__webglTexture=e.createTexture(),r.memory.textures++)}if(C.samples>0&&at(C)===!1){F.__webglMultisampledFramebuffer=e.createFramebuffer(),F.__webglColorRenderbuffer=[],n.bindFramebuffer(e.FRAMEBUFFER,F.__webglMultisampledFramebuffer);for(let J=0;J<j.length;J++){let Q=j[J];F.__webglColorRenderbuffer[J]=e.createRenderbuffer(),e.bindRenderbuffer(e.RENDERBUFFER,F.__webglColorRenderbuffer[J]);let ut=a.convert(Q.format,Q.colorSpace),L=a.convert(Q.type),$=w(Q.internalFormat,ut,L,Q.normalized,Q.colorSpace,C.isXRRenderTarget===!0),Z=Ot(C);e.renderbufferStorageMultisample(e.RENDERBUFFER,Z,$,C.width,C.height),e.framebufferRenderbuffer(e.FRAMEBUFFER,e.COLOR_ATTACHMENT0+J,e.RENDERBUFFER,F.__webglColorRenderbuffer[J])}e.bindRenderbuffer(e.RENDERBUFFER,null),C.depthBuffer&&(F.__webglDepthRenderbuffer=e.createRenderbuffer(),Nn(F.__webglDepthRenderbuffer,C,!0)),n.bindFramebuffer(e.FRAMEBUFFER,null)}}if(lt){n.bindTexture(e.TEXTURE_CUBE_MAP,it.__webglTexture),Qt(e.TEXTURE_CUBE_MAP,S);for(let J=0;J<6;J++)if(S.mipmaps.length>0)for(let Q=0;Q<S.mipmaps.length;Q++)Me(F.__webglFramebuffer[J][Q],C,S,e.COLOR_ATTACHMENT0,e.TEXTURE_CUBE_MAP_POSITIVE_X+J,Q);else Me(F.__webglFramebuffer[J],C,S,e.COLOR_ATTACHMENT0,e.TEXTURE_CUBE_MAP_POSITIVE_X+J,0);y(S)?x(e.TEXTURE_CUBE_MAP):S.mipmaps.length>0&&e.texParameteri(e.TEXTURE_CUBE_MAP,e.TEXTURE_MAX_LEVEL,S.mipmaps.length-1),n.unbindTexture()}else if(ct){for(let J=0,Q=j.length;J<Q;J++){let ut=j[J],L=i.get(ut),$=e.TEXTURE_2D;(C.isWebGL3DRenderTarget||C.isWebGLArrayRenderTarget)&&($=C.isWebGL3DRenderTarget?e.TEXTURE_3D:e.TEXTURE_2D_ARRAY),n.bindTexture($,L.__webglTexture),Qt($,ut),Me(F.__webglFramebuffer,C,ut,e.COLOR_ATTACHMENT0+J,$,0),y(ut)&&x($)}n.unbindTexture()}else{let J=e.TEXTURE_2D;if((C.isWebGL3DRenderTarget||C.isWebGLArrayRenderTarget)&&(J=C.isWebGL3DRenderTarget?e.TEXTURE_3D:e.TEXTURE_2D_ARRAY),n.bindTexture(J,it.__webglTexture),Qt(J,S),S.mipmaps.length>0)for(let Q=0;Q<S.mipmaps.length;Q++)Me(F.__webglFramebuffer[Q],C,S,e.COLOR_ATTACHMENT0,J,Q);else Me(F.__webglFramebuffer,C,S,e.COLOR_ATTACHMENT0,J,0);y(S)?x(J):S.mipmaps.length>0&&e.texParameteri(J,e.TEXTURE_MAX_LEVEL,S.mipmaps.length-1),n.unbindTexture()}C.depthBuffer&&Dn(C)}function P(C){let S=C.textures;for(let F=0,it=S.length;F<it;F++){let j=S[F];if(y(j)&&j.mipmapsAutoUpdate===!0){let lt=E(C),ct=i.get(j).__webglTexture;n.bindTexture(lt,ct),x(lt),n.unbindTexture()}}}let qn=[];function Ee(C){if(C.samples>0){if(at(C)===!1){let S=C.textures,F=C.width,it=C.height,j=e.COLOR_BUFFER_BIT,lt=C.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT,ct=i.get(C),J=S.length>1;if(J)for(let ut=0;ut<S.length;ut++)n.bindFramebuffer(e.FRAMEBUFFER,ct.__webglMultisampledFramebuffer),e.framebufferRenderbuffer(e.FRAMEBUFFER,e.COLOR_ATTACHMENT0+ut,e.RENDERBUFFER,null),n.bindFramebuffer(e.FRAMEBUFFER,ct.__webglFramebuffer),e.framebufferTexture2D(e.DRAW_FRAMEBUFFER,e.COLOR_ATTACHMENT0+ut,e.TEXTURE_2D,null,0);n.bindFramebuffer(e.READ_FRAMEBUFFER,ct.__webglMultisampledFramebuffer),C.texture.mipmaps.length>0?n.bindFramebuffer(e.DRAW_FRAMEBUFFER,ct.__webglFramebuffer[0]):n.bindFramebuffer(e.DRAW_FRAMEBUFFER,ct.__webglFramebuffer);for(let ut=0;ut<S.length;ut++){if(C.resolveDepthBuffer&&(C.depthBuffer&&(j|=e.DEPTH_BUFFER_BIT),C.stencilBuffer&&C.resolveStencilBuffer&&(j|=e.STENCIL_BUFFER_BIT)),J){e.framebufferRenderbuffer(e.READ_FRAMEBUFFER,e.COLOR_ATTACHMENT0,e.RENDERBUFFER,ct.__webglColorRenderbuffer[ut]);let L=i.get(S[ut]).__webglTexture;e.framebufferTexture2D(e.DRAW_FRAMEBUFFER,e.COLOR_ATTACHMENT0,e.TEXTURE_2D,L,0)}e.blitFramebuffer(0,0,F,it,0,0,F,it,j,e.NEAREST),l===!0&&(qn.length=0,qn.push(e.COLOR_ATTACHMENT0+ut),C.depthBuffer&&C.storeMultisampledDepthBuffer===!1&&qn.push(lt),e.invalidateFramebuffer(e.READ_FRAMEBUFFER,qn))}if(n.bindFramebuffer(e.READ_FRAMEBUFFER,null),n.bindFramebuffer(e.DRAW_FRAMEBUFFER,null),J)for(let ut=0;ut<S.length;ut++){n.bindFramebuffer(e.FRAMEBUFFER,ct.__webglMultisampledFramebuffer),e.framebufferRenderbuffer(e.FRAMEBUFFER,e.COLOR_ATTACHMENT0+ut,e.RENDERBUFFER,ct.__webglColorRenderbuffer[ut]);let L=i.get(S[ut]).__webglTexture;n.bindFramebuffer(e.FRAMEBUFFER,ct.__webglFramebuffer),e.framebufferTexture2D(e.DRAW_FRAMEBUFFER,e.COLOR_ATTACHMENT0+ut,e.TEXTURE_2D,L,0)}n.bindFramebuffer(e.DRAW_FRAMEBUFFER,ct.__webglMultisampledFramebuffer)}else if(C.depthBuffer&&C.storeMultisampledDepthBuffer===!1&&l){let S=C.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT;e.invalidateFramebuffer(e.DRAW_FRAMEBUFFER,[S])}}}function Ot(C){return Math.min(s.maxSamples,C.samples)}function at(C){let S=i.get(C);return C.samples>0&&t.has("WEBGL_multisampled_render_to_texture")===!0&&S.__useRenderToTexture!==!1}function le(C){let S=r.render.frame;f.get(C)!==S&&(f.set(C,S),C.update())}function Mt(C,S){let F=C.colorSpace,it=C.format,j=C.type;return C.isCompressedTexture===!0||C.isVideoTexture===!0||F!==Sc&&F!==$s&&(re.getTransfer(F)===me?(it!==Zi||j!==ei)&&zt("WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):Gt("WebGLTextures: Unsupported texture color space:",F)),S}function Lt(C){return typeof HTMLImageElement!="undefined"&&C instanceof HTMLImageElement?(c.width=C.naturalWidth||C.width,c.height=C.naturalHeight||C.height):typeof VideoFrame!="undefined"&&C instanceof VideoFrame?(c.width=C.displayWidth,c.height=C.displayHeight):(c.width=C.width,c.height=C.height),c}this.allocateTextureUnit=Ft,this.resetTextureUnits=et,this.getTextureUnits=nt,this.setTextureUnits=St,this.setTexture2D=pt,this.setTexture2DArray=bt,this.setTexture3D=Rt,this.setTextureCube=gt,this.rebindTextures=Ln,this.setupRenderTarget=Un,this.updateRenderTargetMipmap=P,this.updateMultisampleRenderTarget=Ee,this.setupDepthRenderbuffer=Dn,this.setupFrameBufferTexture=Me,this.useMultisampledRTT=at,this.dispose=W}function ED(e,t){function n(i,s=$s){let a,r=re.getTransfer(s);if(i===ei)return e.UNSIGNED_BYTE;if(i===Jf)return e.UNSIGNED_SHORT_4_4_4_4;if(i===Qf)return e.UNSIGNED_SHORT_5_5_5_1;if(i===k0)return e.UNSIGNED_INT_5_9_9_9_REV;if(i===X0)return e.UNSIGNED_INT_10F_11F_11F_REV;if(i===G0)return e.BYTE;if(i===V0)return e.SHORT;if(i===hl)return e.UNSIGNED_SHORT;if(i===Kf)return e.INT;if(i===Wi)return e.UNSIGNED_INT;if(i===qi)return e.FLOAT;if(i===Yi)return e.HALF_FLOAT;if(i===W0)return e.ALPHA;if(i===q0)return e.RGB;if(i===Zi)return e.RGBA;if(i===qs)return e.DEPTH_COMPONENT;if(i===js)return e.DEPTH_STENCIL;if(i===Y0)return e.RED;if(i===jf)return e.RED_INTEGER;if(i===Za)return e.RG;if(i===$f)return e.RG_INTEGER;if(i===td)return e.RGBA_INTEGER;if(i===kc||i===Xc||i===Wc||i===qc)if(r===me)if(a=t.get("WEBGL_compressed_texture_s3tc_srgb"),a!==null){if(i===kc)return a.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(i===Xc)return a.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(i===Wc)return a.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(i===qc)return a.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(a=t.get("WEBGL_compressed_texture_s3tc"),a!==null){if(i===kc)return a.COMPRESSED_RGB_S3TC_DXT1_EXT;if(i===Xc)return a.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(i===Wc)return a.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(i===qc)return a.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(i===ed||i===nd||i===id||i===sd)if(a=t.get("WEBGL_compressed_texture_pvrtc"),a!==null){if(i===ed)return a.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(i===nd)return a.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(i===id)return a.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(i===sd)return a.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(i===ad||i===rd||i===od||i===ld||i===cd||i===Yc||i===ud)if(a=t.get("WEBGL_compressed_texture_etc"),a!==null){if(i===ad||i===rd)return r===me?a.COMPRESSED_SRGB8_ETC2:a.COMPRESSED_RGB8_ETC2;if(i===od)return r===me?a.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:a.COMPRESSED_RGBA8_ETC2_EAC;if(i===ld)return a.COMPRESSED_R11_EAC;if(i===cd)return a.COMPRESSED_SIGNED_R11_EAC;if(i===Yc)return a.COMPRESSED_RG11_EAC;if(i===ud)return a.COMPRESSED_SIGNED_RG11_EAC}else return null;if(i===hd||i===fd||i===dd||i===pd||i===md||i===gd||i===vd||i===_d||i===xd||i===yd||i===bd||i===Sd||i===Md||i===Ed)if(a=t.get("WEBGL_compressed_texture_astc"),a!==null){if(i===hd)return r===me?a.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:a.COMPRESSED_RGBA_ASTC_4x4_KHR;if(i===fd)return r===me?a.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:a.COMPRESSED_RGBA_ASTC_5x4_KHR;if(i===dd)return r===me?a.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:a.COMPRESSED_RGBA_ASTC_5x5_KHR;if(i===pd)return r===me?a.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:a.COMPRESSED_RGBA_ASTC_6x5_KHR;if(i===md)return r===me?a.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:a.COMPRESSED_RGBA_ASTC_6x6_KHR;if(i===gd)return r===me?a.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:a.COMPRESSED_RGBA_ASTC_8x5_KHR;if(i===vd)return r===me?a.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:a.COMPRESSED_RGBA_ASTC_8x6_KHR;if(i===_d)return r===me?a.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:a.COMPRESSED_RGBA_ASTC_8x8_KHR;if(i===xd)return r===me?a.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:a.COMPRESSED_RGBA_ASTC_10x5_KHR;if(i===yd)return r===me?a.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:a.COMPRESSED_RGBA_ASTC_10x6_KHR;if(i===bd)return r===me?a.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:a.COMPRESSED_RGBA_ASTC_10x8_KHR;if(i===Sd)return r===me?a.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:a.COMPRESSED_RGBA_ASTC_10x10_KHR;if(i===Md)return r===me?a.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:a.COMPRESSED_RGBA_ASTC_12x10_KHR;if(i===Ed)return r===me?a.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:a.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(i===Td||i===wd||i===Ad)if(a=t.get("EXT_texture_compression_bptc"),a!==null){if(i===Td)return r===me?a.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:a.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(i===wd)return a.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(i===Ad)return a.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(i===Cd||i===Rd||i===Zc||i===Nd)if(a=t.get("EXT_texture_compression_rgtc"),a!==null){if(i===Cd)return a.COMPRESSED_RED_RGTC1_EXT;if(i===Rd)return a.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(i===Zc)return a.COMPRESSED_RED_GREEN_RGTC2_EXT;if(i===Nd)return a.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return i===Ur?e.UNSIGNED_INT_24_8:e[i]!==void 0?e[i]:null}return{convert:n}}function CD(e,t){function n(g,u){g.matrixAutoUpdate===!0&&g.updateMatrix(),u.value.copy(g.matrix)}function i(g,u){u.color.getRGB(g.fogColor.value,tv(e)),u.isFog?(g.fogNear.value=u.near,g.fogFar.value=u.far):u.isFogExp2&&(g.fogDensity.value=u.density)}function s(g,u,m,y,x){u.isNodeMaterial?u.uniformsNeedUpdate=!1:u.isMeshBasicMaterial?a(g,u):u.isMeshLambertMaterial?(a(g,u),u.envMap&&(g.envMapIntensity.value=u.envMapIntensity)):u.isMeshToonMaterial?(a(g,u),p(g,u)):u.isMeshPhongMaterial?(a(g,u),f(g,u),u.envMap&&(g.envMapIntensity.value=u.envMapIntensity)):u.isMeshStandardMaterial?(a(g,u),h(g,u),u.isMeshPhysicalMaterial&&d(g,u,x)):u.isMeshMatcapMaterial?(a(g,u),_(g,u)):u.isMeshDepthMaterial?a(g,u):u.isMeshDistanceMaterial?(a(g,u),b(g,u)):u.isMeshNormalMaterial?a(g,u):u.isLineBasicMaterial?(r(g,u),u.isLineDashedMaterial&&o(g,u)):u.isPointsMaterial?l(g,u,m,y):u.isSpriteMaterial?c(g,u):u.isShadowMaterial?(g.color.value.copy(u.color),g.opacity.value=u.opacity):u.isShaderMaterial&&(u.uniformsNeedUpdate=!1)}function a(g,u){g.opacity.value=u.opacity,u.color&&g.diffuse.value.copy(u.color),u.emissive&&g.emissive.value.copy(u.emissive).multiplyScalar(u.emissiveIntensity),u.map&&(g.map.value=u.map,n(u.map,g.mapTransform)),u.alphaMap&&(g.alphaMap.value=u.alphaMap,n(u.alphaMap,g.alphaMapTransform)),u.bumpMap&&(g.bumpMap.value=u.bumpMap,n(u.bumpMap,g.bumpMapTransform),g.bumpScale.value=u.bumpScale,u.side===Wn&&(g.bumpScale.value*=-1)),u.normalMap&&(g.normalMap.value=u.normalMap,n(u.normalMap,g.normalMapTransform),g.normalScale.value.copy(u.normalScale),u.side===Wn&&g.normalScale.value.negate()),u.displacementMap&&(g.displacementMap.value=u.displacementMap,n(u.displacementMap,g.displacementMapTransform),g.displacementScale.value=u.displacementScale,g.displacementBias.value=u.displacementBias),u.emissiveMap&&(g.emissiveMap.value=u.emissiveMap,n(u.emissiveMap,g.emissiveMapTransform)),u.specularMap&&(g.specularMap.value=u.specularMap,n(u.specularMap,g.specularMapTransform)),u.alphaTest>0&&(g.alphaTest.value=u.alphaTest);let m=t.get(u),y=m.envMap,x=m.envMapRotation;y&&(g.envMap.value=y,g.envMapRotation.value.setFromMatrix4(AD.makeRotationFromEuler(x)).transpose(),y.isCubeTexture&&y.isRenderTargetTexture===!1&&g.envMapRotation.value.premultiply(sE),g.reflectivity.value=u.reflectivity,g.ior.value=u.ior,g.refractionRatio.value=u.refractionRatio),u.lightMap&&(g.lightMap.value=u.lightMap,g.lightMapIntensity.value=u.lightMapIntensity,n(u.lightMap,g.lightMapTransform)),u.aoMap&&(g.aoMap.value=u.aoMap,g.aoMapIntensity.value=u.aoMapIntensity,n(u.aoMap,g.aoMapTransform))}function r(g,u){g.diffuse.value.copy(u.color),g.opacity.value=u.opacity,u.map&&(g.map.value=u.map,n(u.map,g.mapTransform))}function o(g,u){g.dashSize.value=u.dashSize,g.totalSize.value=u.dashSize+u.gapSize,g.scale.value=u.scale}function l(g,u,m,y){g.diffuse.value.copy(u.color),g.opacity.value=u.opacity,g.size.value=u.size*m,g.scale.value=y*.5,u.map&&(g.map.value=u.map,n(u.map,g.uvTransform)),u.alphaMap&&(g.alphaMap.value=u.alphaMap,n(u.alphaMap,g.alphaMapTransform)),u.alphaTest>0&&(g.alphaTest.value=u.alphaTest)}function c(g,u){g.diffuse.value.copy(u.color),g.opacity.value=u.opacity,g.rotation.value=u.rotation,u.map&&(g.map.value=u.map,n(u.map,g.mapTransform)),u.alphaMap&&(g.alphaMap.value=u.alphaMap,n(u.alphaMap,g.alphaMapTransform)),u.alphaTest>0&&(g.alphaTest.value=u.alphaTest)}function f(g,u){g.specular.value.copy(u.specular),g.shininess.value=Math.max(u.shininess,1e-4)}function p(g,u){u.gradientMap&&(g.gradientMap.value=u.gradientMap)}function h(g,u){g.metalness.value=u.metalness,u.metalnessMap&&(g.metalnessMap.value=u.metalnessMap,n(u.metalnessMap,g.metalnessMapTransform)),g.roughness.value=u.roughness,u.roughnessMap&&(g.roughnessMap.value=u.roughnessMap,n(u.roughnessMap,g.roughnessMapTransform)),u.envMap&&(g.envMapIntensity.value=u.envMapIntensity)}function d(g,u,m){g.ior.value=u.ior,u.diffuseRoughness>0&&(g.diffuseRoughness.value=u.diffuseRoughness,u.diffuseRoughnessMap&&(g.diffuseRoughnessMap.value=u.diffuseRoughnessMap,n(u.diffuseRoughnessMap,g.diffuseRoughnessMapTransform))),u.sheen>0&&(g.sheenColor.value.copy(u.sheenColor).multiplyScalar(u.sheen),g.sheenRoughness.value=u.sheenRoughness,u.sheenColorMap&&(g.sheenColorMap.value=u.sheenColorMap,n(u.sheenColorMap,g.sheenColorMapTransform)),u.sheenRoughnessMap&&(g.sheenRoughnessMap.value=u.sheenRoughnessMap,n(u.sheenRoughnessMap,g.sheenRoughnessMapTransform))),u.clearcoat>0&&(g.clearcoat.value=u.clearcoat,g.clearcoatRoughness.value=u.clearcoatRoughness,u.clearcoatMap&&(g.clearcoatMap.value=u.clearcoatMap,n(u.clearcoatMap,g.clearcoatMapTransform)),u.clearcoatRoughnessMap&&(g.clearcoatRoughnessMap.value=u.clearcoatRoughnessMap,n(u.clearcoatRoughnessMap,g.clearcoatRoughnessMapTransform)),u.clearcoatNormalMap&&(g.clearcoatNormalMap.value=u.clearcoatNormalMap,n(u.clearcoatNormalMap,g.clearcoatNormalMapTransform),g.clearcoatNormalScale.value.copy(u.clearcoatNormalScale),u.side===Wn&&g.clearcoatNormalScale.value.negate())),u.dispersion>0&&(g.dispersion.value=u.dispersion),u.retroreflectivity>0&&(g.retroreflectivity.value=u.retroreflectivity),u.iridescence>0&&(g.iridescence.value=u.iridescence,g.iridescenceIOR.value=u.iridescenceIOR,g.iridescenceThicknessMinimum.value=u.iridescenceThicknessMinimum,g.iridescenceThicknessMaximum.value=u.iridescenceThicknessMaximum,u.iridescenceMap&&(g.iridescenceMap.value=u.iridescenceMap,n(u.iridescenceMap,g.iridescenceMapTransform)),u.iridescenceThicknessMap&&(g.iridescenceThicknessMap.value=u.iridescenceThicknessMap,n(u.iridescenceThicknessMap,g.iridescenceThicknessMapTransform))),u.transmission>0&&(g.transmission.value=u.transmission,g.transmissionSamplerMap.value=m.texture,g.transmissionSamplerSize.value.set(m.width,m.height),u.transmissionMap&&(g.transmissionMap.value=u.transmissionMap,n(u.transmissionMap,g.transmissionMapTransform)),g.thickness.value=u.thickness,u.thicknessMap&&(g.thicknessMap.value=u.thicknessMap,n(u.thicknessMap,g.thicknessMapTransform)),g.attenuationDistance.value=u.attenuationDistance,g.attenuationColor.value.copy(u.attenuationColor)),u.anisotropy>0&&(g.anisotropyVector.value.set(u.anisotropy*Math.cos(u.anisotropyRotation),u.anisotropy*Math.sin(u.anisotropyRotation)),u.anisotropyMap&&(g.anisotropyMap.value=u.anisotropyMap,n(u.anisotropyMap,g.anisotropyMapTransform))),g.specularIntensity.value=u.specularIntensity,g.specularColor.value.copy(u.specularColor),u.specularColorMap&&(g.specularColorMap.value=u.specularColorMap,n(u.specularColorMap,g.specularColorMapTransform)),u.specularIntensityMap&&(g.specularIntensityMap.value=u.specularIntensityMap,n(u.specularIntensityMap,g.specularIntensityMapTransform))}function _(g,u){u.matcap&&(g.matcap.value=u.matcap)}function b(g,u){let m=t.get(u).light;g.referencePosition.value.setFromMatrixPosition(m.matrixWorld),g.nearDistance.value=m.shadow.camera.near,g.farDistance.value=m.shadow.camera.far}return{refreshFogUniforms:i,refreshMaterialUniforms:s}}function RD(e,t,n,i){let s={},a={};function r(m,y){let x=y.program;i.uniformBlockBinding(m,x,s[m.id])}function o(m,y){let x=s[m.id];x===void 0&&(_(m),x=l(m),s[m.id]=x,m.addEventListener("dispose",g));let E=y.program;i.updateUBOMapping(m,E);let w=t.render.frame;a[m.id]!==w&&(c(m),a[m.id]=w)}function l(m){let y=e.createBuffer(),x=m.__size,E=m.usage;return e.bindBuffer(e.UNIFORM_BUFFER,y),e.bufferData(e.UNIFORM_BUFFER,x,E),e.bindBuffer(e.UNIFORM_BUFFER,null),y}function c(m){let y=s[m.id],x=m.uniforms,E=m.__cache;e.bindBuffer(e.UNIFORM_BUFFER,y);for(let w=0,v=x.length;w<v;w++){let M=x[w];if(Array.isArray(M))for(let N=0,R=M.length;N<R;N++)f(M[N],w,N,E);else f(M,w,0,E)}e.bindBuffer(e.UNIFORM_BUFFER,null)}function f(m,y,x,E){if(h(m,y,x,E)===!0){let w=m.__offset,v=m.value;if(Array.isArray(v)){let M=0;for(let N=0;N<v.length;N++){let R=v[N],D=b(R,!0);p(R,m.__data,M),M+=D.storage/Float32Array.BYTES_PER_ELEMENT}}else p(v,m.__data,0);e.bufferSubData(e.UNIFORM_BUFFER,w,m.__data)}}function p(m,y,x){typeof m=="number"||typeof m=="boolean"?y[x]=m:m.isMatrix3?(y[x]=m.elements[0],y[x+1]=m.elements[1],y[x+2]=m.elements[2],y[x+3]=0,y[x+4]=m.elements[3],y[x+5]=m.elements[4],y[x+6]=m.elements[5],y[x+7]=0,y[x+8]=m.elements[6],y[x+9]=m.elements[7],y[x+10]=m.elements[8],y[x+11]=0):ArrayBuffer.isView(m)?y.set(m.subarray(0,y.length-x),x):m.toArray(y,x)}function h(m,y,x,E){let w=m.value,v=y+"_"+x;if(Array.isArray(w)){E[v]===void 0&&(E[v]=[]);let M=E[v],N=!1;for(let R=0;R<w.length;R++)d(w[R],M,R)===!0&&(N=!0);return N}return d(w,E,v)}function d(m,y,x){if(y[x]===void 0)return typeof m=="number"||typeof m=="boolean"?y[x]=m:ArrayBuffer.isView(m)?y[x]=m.slice():y[x]=m.clone(),!0;{let E=y[x];if(typeof m=="number"||typeof m=="boolean"){if(E!==m)return y[x]=m,!0}else{if(ArrayBuffer.isView(m))return!0;if(E.equals(m)===!1)return E.copy(m),!0}}return!1}function _(m){let y=m.uniforms,x=0,E=16;for(let v=0,M=y.length;v<M;v++){let N=Array.isArray(y[v])?y[v]:[y[v]];for(let R=0,D=N.length;R<D;R++){let O=N[R],H=Array.isArray(O.value)?O.value:[O.value],U=Array.isArray(y[v])||Array.isArray(O.value),W=x;for(let k=0,st=H.length;k<st;k++){let q=H[k],et=b(q,U),nt=x%E,St=nt%et.boundary,Ft=nt+St;x+=St,Ft!==0&&E-Ft<et.storage&&(x+=E-Ft),k===0&&(W=x),x+=et.storage}let Y=O.type==="int"?Int32Array:O.type==="uint"?Uint32Array:Float32Array;O.__data=new Y((x-W)/Float32Array.BYTES_PER_ELEMENT),O.__offset=W}}let w=x%E;return w>0&&(x+=E-w),m.__size=x,m.__cache={},this}function b(m,y){let x={boundary:0,storage:0};return typeof m=="number"||typeof m=="boolean"?(x.boundary=4,x.storage=4):m.isVector2?(x.boundary=8,x.storage=8):m.isVector3||m.isColor?(x.boundary=16,x.storage=12):m.isVector4?(x.boundary=16,x.storage=16):m.isMatrix3?(x.boundary=16,x.storage=48):m.isMatrix4?(x.boundary=16,x.storage=64):m.isTexture?zt("WebGLRenderer: Texture samplers can not be part of an uniforms group."):ArrayBuffer.isView(m)?(x.boundary=16,x.storage=m.byteLength):zt("WebGLRenderer: Unsupported uniform value type.",m),y===!0&&(x.boundary=16,x.storage=Math.ceil(x.storage/16)*16),x}function g(m){let y=m.target;y.removeEventListener("dispose",g),e.deleteBuffer(s[y.id]),delete s[y.id],delete a[y.id]}function u(){for(let m in s)e.deleteBuffer(s[m]);s={},a={}}return{bind:r,update:o,dispose:u}}function DD(){return vs===null&&(vs=new Af(ND,16,16,Za,Yi),vs.name="DFG_LUT",vs.minFilter=Vn,vs.magFilter=Vn,vs.wrapS=hs,vs.wrapT=hs,vs.generateMipmaps=!1,vs.needsUpdate=!0),vs}var ZC,KC,JC,QC,jC,$C,t2,e2,n2,i2,s2,a2,r2,o2,l2,c2,u2,h2,f2,d2,p2,m2,g2,v2,_2,x2,y2,b2,S2,M2,E2,T2,w2,A2,C2,R2,N2,D2,L2,U2,O2,I2,P2,F2,B2,z2,H2,G2,V2,k2,X2,W2,q2,Y2,Z2,K2,J2,Q2,j2,$2,t3,e3,n3,i3,s3,a3,r3,o3,l3,c3,u3,h3,f3,d3,p3,m3,g3,v3,_3,x3,y3,b3,S3,M3,E3,T3,w3,A3,C3,R3,N3,D3,L3,U3,O3,I3,P3,F3,B3,z3,H3,G3,V3,k3,X3,W3,q3,Y3,Z3,K3,J3,Q3,j3,$3,tR,eR,nR,iR,sR,aR,rR,oR,lR,cR,uR,hR,fR,dR,pR,mR,gR,vR,_R,xR,yR,bR,SR,MR,ER,TR,wR,Jt,xt,_s,Ld,AR,K1,jc,A1,UR,OR,J1,Q1,IR,PR,FR,Od,ZR,j1,$1,tE,eE,nE,iE,D1,L1,U1,O1,I1,fv,dv,pv,uv,fl,FN,BN,B1,VN,Ud,ZN,JN,jN,tD,nD,aD,gv,vv,dD,vD,_D,xD,yD,Y1,Jc,hv,TD,wD,_v,xv,AD,sE,ND,vs,Id,aE=bs(()=>{cv();cv();ZC=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,KC=`#ifdef USE_ALPHAHASH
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
#endif`,JC=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,QC=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,jC=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,$C=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,t2=`#ifdef USE_AOMAP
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
#endif`,e2=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,n2=`#ifdef USE_BATCHING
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
#endif`,i2=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,s2=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,a2=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,r2=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,o2=`#ifdef USE_IRIDESCENCE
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
#endif`,l2=`#ifdef USE_BUMPMAP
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
#endif`,c2=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,u2=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,h2=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,f2=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,d2=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,p2=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,m2=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,g2=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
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
#endif`,v2=`#define PI 3.141592653589793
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
} // validated`,_2=`vec3 transformedNormal = objectNormal;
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
#endif`,x2=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,y2=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,b2=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,S2=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,M2="gl_FragColor = linearToOutputTexel( gl_FragColor );",E2=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,T2=`#ifdef USE_ENVMAP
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
#endif`,w2=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform mat3 envMapRotation;
	uniform samplerCube envMap;
	#ifdef ENVMAP_TYPE_PMREM
		float roughnessToMip( const in float roughness ) {
			float r = clamp( roughness, 0.0, 1.0 );
			return ENVMAP_MAX_LOD * r * ( 2.0 - r );
		}
	#endif
#endif`,A2=`#ifdef USE_ENVMAP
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
#endif`,C2=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,R2=`#ifdef USE_ENVMAP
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
#endif`,N2=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,D2=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,L2=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,U2=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,O2=`#ifdef USE_GRADIENTMAP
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
}`,I2=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,P2=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,F2=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,B2=`uniform bool receiveShadow;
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
#include <lightprobes_pars_fragment>`,z2=`#ifdef USE_ENVMAP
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
#endif`,H2=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,G2=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,V2=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,k2=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,X2=`PhysicalMaterial material;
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
#endif`,W2=`uniform sampler2D dfgLUT;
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
}`,q2=`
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
#endif`,Y2=`#if defined( RE_IndirectDiffuse )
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
#endif`,Z2=`#if defined( RE_IndirectDiffuse )
	#if defined( LAMBERT ) || defined( PHONG )
		irradiance += iblIrradiance;
	#endif
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,K2=`#if NUM_LIGHT_PROBE_GRIDS > 0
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
#endif`,J2=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,Q2=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,j2=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,$2=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,t3=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,e3=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,n3=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,i3=`#if defined( USE_POINTS_UV )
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
#endif`,s3=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,a3=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,r3=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,o3=`#if defined( USE_MORPHCOLORS )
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
#endif`,l3=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,c3=`#ifdef USE_MORPHTARGETS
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
#endif`,u3=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,h3=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,f3=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,d3=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,p3=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,m3=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
		#ifdef FLIP_SIDED
			vBitangent = - vBitangent;
		#endif
	#endif
#endif`,g3=`#ifdef USE_NORMALMAP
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
#endif`,v3=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,_3=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,x3=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,y3=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,b3=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,S3=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,M3=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,E3=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,T3=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,w3=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,A3=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,C3=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,R3=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,N3=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,D3=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_SUN_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,L3=`float getShadowMask() {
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
}`,U3=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,O3=`#ifdef USE_SKINNING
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
#endif`,I3=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,P3=`#ifdef USE_SKINNING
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
#endif`,F3=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,B3=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,z3=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,H3=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,G3=`#ifdef USE_TRANSMISSION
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
#endif`,V3=`#ifdef USE_TRANSMISSION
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
#endif`,k3=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,X3=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,W3=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,q3=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,Y3=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,Z3=`uniform sampler2D t2D;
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
}`,K3=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,J3=`uniform float backgroundBlurriness;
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
}`,Q3=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,j3=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,$3=`#include <common>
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
}`,tR=`#if DEPTH_PACKING == 3200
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
}`,eR=`#define DISTANCE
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
}`,nR=`#define DISTANCE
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
}`,iR=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,sR=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,aR=`uniform float scale;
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
}`,rR=`uniform vec3 diffuse;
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
}`,oR=`#include <common>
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
}`,lR=`uniform vec3 diffuse;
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
}`,cR=`#define LAMBERT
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
}`,uR=`#define LAMBERT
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
}`,hR=`#define MATCAP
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
}`,fR=`#define MATCAP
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
}`,dR=`#define NORMAL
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
}`,pR=`#define NORMAL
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
}`,mR=`#define PHONG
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
}`,gR=`#define PHONG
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
}`,vR=`#define STANDARD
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
}`,_R=`#define STANDARD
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
}`,xR=`#define TOON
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
}`,yR=`#define TOON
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
}`,bR=`uniform float size;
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
}`,SR=`uniform vec3 diffuse;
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
}`,MR=`#include <common>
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
}`,ER=`uniform vec3 color;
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
}`,TR=`uniform float rotation;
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
}`,wR=`uniform vec3 diffuse;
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
}`,Jt={alphahash_fragment:ZC,alphahash_pars_fragment:KC,alphamap_fragment:JC,alphamap_pars_fragment:QC,alphatest_fragment:jC,alphatest_pars_fragment:$C,aomap_fragment:t2,aomap_pars_fragment:e2,batching_pars_vertex:n2,batching_vertex:i2,begin_vertex:s2,beginnormal_vertex:a2,bsdfs:r2,iridescence_fragment:o2,bumpmap_pars_fragment:l2,clipping_planes_fragment:c2,clipping_planes_pars_fragment:u2,clipping_planes_pars_vertex:h2,clipping_planes_vertex:f2,color_fragment:d2,color_pars_fragment:p2,color_pars_vertex:m2,color_vertex:g2,common:v2,defaultnormal_vertex:_2,displacementmap_pars_vertex:x2,displacementmap_vertex:y2,emissivemap_fragment:b2,emissivemap_pars_fragment:S2,colorspace_fragment:M2,colorspace_pars_fragment:E2,envmap_fragment:T2,envmap_common_pars_fragment:w2,envmap_pars_fragment:A2,envmap_pars_vertex:C2,envmap_physical_pars_fragment:z2,envmap_vertex:R2,fog_vertex:N2,fog_pars_vertex:D2,fog_fragment:L2,fog_pars_fragment:U2,gradientmap_pars_fragment:O2,lightmap_pars_fragment:I2,lights_lambert_fragment:P2,lights_lambert_pars_fragment:F2,lights_pars_begin:B2,lights_toon_fragment:H2,lights_toon_pars_fragment:G2,lights_phong_fragment:V2,lights_phong_pars_fragment:k2,lights_physical_fragment:X2,lights_physical_pars_fragment:W2,lights_fragment_begin:q2,lights_fragment_maps:Y2,lights_fragment_end:Z2,lightprobes_pars_fragment:K2,logdepthbuf_fragment:J2,logdepthbuf_pars_fragment:Q2,logdepthbuf_pars_vertex:j2,logdepthbuf_vertex:$2,map_fragment:t3,map_pars_fragment:e3,map_particle_fragment:n3,map_particle_pars_fragment:i3,metalnessmap_fragment:s3,metalnessmap_pars_fragment:a3,morphinstance_vertex:r3,morphcolor_vertex:o3,morphnormal_vertex:l3,morphtarget_pars_vertex:c3,morphtarget_vertex:u3,normal_fragment_begin:h3,normal_fragment_maps:f3,normal_pars_fragment:d3,normal_pars_vertex:p3,normal_vertex:m3,normalmap_pars_fragment:g3,clearcoat_normal_fragment_begin:v3,clearcoat_normal_fragment_maps:_3,clearcoat_pars_fragment:x3,iridescence_pars_fragment:y3,opaque_fragment:b3,packing:S3,premultiplied_alpha_fragment:M3,project_vertex:E3,dithering_fragment:T3,dithering_pars_fragment:w3,roughnessmap_fragment:A3,roughnessmap_pars_fragment:C3,shadowmap_pars_fragment:R3,shadowmap_pars_vertex:N3,shadowmap_vertex:D3,shadowmask_pars_fragment:L3,skinbase_vertex:U3,skinning_pars_vertex:O3,skinning_vertex:I3,skinnormal_vertex:P3,specularmap_fragment:F3,specularmap_pars_fragment:B3,tonemapping_fragment:z3,tonemapping_pars_fragment:H3,transmission_fragment:G3,transmission_pars_fragment:V3,uv_pars_fragment:k3,uv_pars_vertex:X3,uv_vertex:W3,worldpos_vertex:q3,background_vert:Y3,background_frag:Z3,backgroundCube_vert:K3,backgroundCube_frag:J3,cube_vert:Q3,cube_frag:j3,depth_vert:$3,depth_frag:tR,distance_vert:eR,distance_frag:nR,equirect_vert:iR,equirect_frag:sR,linedashed_vert:aR,linedashed_frag:rR,meshbasic_vert:oR,meshbasic_frag:lR,meshlambert_vert:cR,meshlambert_frag:uR,meshmatcap_vert:hR,meshmatcap_frag:fR,meshnormal_vert:dR,meshnormal_frag:pR,meshphong_vert:mR,meshphong_frag:gR,meshphysical_vert:vR,meshphysical_frag:_R,meshtoon_vert:xR,meshtoon_frag:yR,points_vert:bR,points_frag:SR,shadow_vert:MR,shadow_frag:ER,sprite_vert:TR,sprite_frag:wR},xt={common:{diffuse:{value:new qt(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new Vt},alphaMap:{value:null},alphaMapTransform:{value:new Vt},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new Vt}},envmap:{envMap:{value:null},envMapRotation:{value:new Vt},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new Vt}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new Vt}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new Vt},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new Vt},normalScale:{value:new $t(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new Vt},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new Vt}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new Vt}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new Vt}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new qt(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:[]},probesMin:{value:[]},probesMax:{value:[]},probesResolution:{value:[]}},points:{diffuse:{value:new qt(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new Vt},alphaTest:{value:0},uvTransform:{value:new Vt}},sprite:{diffuse:{value:new qt(16777215)},opacity:{value:1},center:{value:new $t(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new Vt},alphaMap:{value:null},alphaMapTransform:{value:new Vt},alphaTest:{value:0}}},_s={basic:{uniforms:Rn([xt.common,xt.specularmap,xt.envmap,xt.aomap,xt.lightmap,xt.fog]),vertexShader:Jt.meshbasic_vert,fragmentShader:Jt.meshbasic_frag},lambert:{uniforms:Rn([xt.common,xt.specularmap,xt.envmap,xt.aomap,xt.lightmap,xt.emissivemap,xt.bumpmap,xt.normalmap,xt.displacementmap,xt.fog,xt.lights,{emissive:{value:new qt(0)},envMapIntensity:{value:1}}]),vertexShader:Jt.meshlambert_vert,fragmentShader:Jt.meshlambert_frag},phong:{uniforms:Rn([xt.common,xt.specularmap,xt.envmap,xt.aomap,xt.lightmap,xt.emissivemap,xt.bumpmap,xt.normalmap,xt.displacementmap,xt.fog,xt.lights,{emissive:{value:new qt(0)},specular:{value:new qt(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:Jt.meshphong_vert,fragmentShader:Jt.meshphong_frag},standard:{uniforms:Rn([xt.common,xt.envmap,xt.aomap,xt.lightmap,xt.emissivemap,xt.bumpmap,xt.normalmap,xt.displacementmap,xt.roughnessmap,xt.metalnessmap,xt.fog,xt.lights,{emissive:{value:new qt(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:Jt.meshphysical_vert,fragmentShader:Jt.meshphysical_frag},toon:{uniforms:Rn([xt.common,xt.aomap,xt.lightmap,xt.emissivemap,xt.bumpmap,xt.normalmap,xt.displacementmap,xt.gradientmap,xt.fog,xt.lights,{emissive:{value:new qt(0)}}]),vertexShader:Jt.meshtoon_vert,fragmentShader:Jt.meshtoon_frag},matcap:{uniforms:Rn([xt.common,xt.bumpmap,xt.normalmap,xt.displacementmap,xt.fog,{matcap:{value:null}}]),vertexShader:Jt.meshmatcap_vert,fragmentShader:Jt.meshmatcap_frag},points:{uniforms:Rn([xt.points,xt.fog]),vertexShader:Jt.points_vert,fragmentShader:Jt.points_frag},dashed:{uniforms:Rn([xt.common,xt.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:Jt.linedashed_vert,fragmentShader:Jt.linedashed_frag},depth:{uniforms:Rn([xt.common,xt.displacementmap]),vertexShader:Jt.depth_vert,fragmentShader:Jt.depth_frag},normal:{uniforms:Rn([xt.common,xt.bumpmap,xt.normalmap,xt.displacementmap,{opacity:{value:1}}]),vertexShader:Jt.meshnormal_vert,fragmentShader:Jt.meshnormal_frag},sprite:{uniforms:Rn([xt.sprite,xt.fog]),vertexShader:Jt.sprite_vert,fragmentShader:Jt.sprite_frag},background:{uniforms:{uvTransform:{value:new Vt},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:Jt.background_vert,fragmentShader:Jt.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new Vt}},vertexShader:Jt.backgroundCube_vert,fragmentShader:Jt.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:Jt.cube_vert,fragmentShader:Jt.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:Jt.equirect_vert,fragmentShader:Jt.equirect_frag},distance:{uniforms:Rn([xt.common,xt.displacementmap,{referencePosition:{value:new G},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:Jt.distance_vert,fragmentShader:Jt.distance_frag},shadow:{uniforms:Rn([xt.lights,xt.fog,{color:{value:new qt(0)},opacity:{value:1}}]),vertexShader:Jt.shadow_vert,fragmentShader:Jt.shadow_frag}};_s.physical={uniforms:Rn([_s.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new Vt},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new Vt},clearcoatNormalScale:{value:new $t(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new Vt},diffuseRoughness:{value:0},diffuseRoughnessMap:{value:null},diffuseRoughnessMapTransform:{value:new Vt},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new Vt},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new Vt},sheen:{value:0},sheenColor:{value:new qt(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new Vt},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new Vt},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new Vt},transmissionSamplerSize:{value:new $t},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new Vt},attenuationDistance:{value:0},attenuationColor:{value:new qt(0)},specularColor:{value:new qt(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new Vt},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new Vt},anisotropyVector:{value:new $t},anisotropyMap:{value:null},anisotropyMapTransform:{value:new Vt}}]),vertexShader:Jt.meshphysical_vert,fragmentShader:Jt.meshphysical_frag};Ld={r:0,b:0,g:0},AR=new Ie,K1=new Vt;K1.set(-1,0,0,0,1,0,0,0,1);jc=class extends vi{constructor(t=1,n={}){super(t,t,n),this.isWebGLCubeRenderTarget=!0;let i={width:t,height:t,depth:1},s=[i,i,i,i,i,i];this.texture=new Nc(s),this._setTextureOptions(n),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(t,n){this.texture.type=n.type,this.texture.colorSpace=n.colorSpace,this.texture.generateMipmaps=n.generateMipmaps,this.texture.minFilter=n.minFilter,this.texture.magFilter=n.magFilter;let i={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},s=new ye(5,5,5),a=new ms({name:"CubemapFromEquirect",uniforms:Or(i.uniforms),vertexShader:i.vertexShader,fragmentShader:i.fragmentShader,side:Wn,blending:Nr});a.uniforms.tEquirect.value=n;let r=new Dt(s,a),o=n.minFilter;return n.minFilter===Qs&&(n.minFilter=Vn),new ol(1,10,this).update(t,r),n.minFilter=o,r.geometry.dispose(),r.material.dispose(),this}clear(t,n=!0,i=!0,s=!0){let a=t.getRenderTarget();for(let r=0;r<6;r++)t.setRenderTarget(this,r),t.clear(n,i,s);t.setRenderTarget(a)}},A1=256,UR=3,OR=20,J1=256,Q1=16,IR=3,PR=new G,FR=new qt,Od=class e{constructor(t){this._renderer=t,this._cubeSize=0,this._sourceTarget=null,this._cubeCamera=new ol(1,10,null),this._boxMesh=new Dt(new ye(5,5,5),null),this._cubemapMaterial=null,this._equirectMaterial=null,this._blurMaterial=null,this._ggxMaterial=null,this._integrationMaterial=null}fromScene(t,n=0,i=.1,s=100,a={}){let{size:r=256,position:o=PR}=a,l=this._renderer;this._setSize(r);let c=this._allocateTarget(),f=this._getSourceTarget(!0);n>0&&(f.texture.mipmapsAutoUpdate=!1);let p=l.autoClear,h=l.autoClearColor,d=l.autoClearDepth,_=l.autoClearStencil,b=t.background;l.autoClear=!0,l.autoClearColor=!0,l.autoClearDepth=!0,l.autoClearStencil=!0,b===null&&(t.background=l.getClearColor(FR));let g=new ol(i,s,f);return g.position.copy(o),g.update(l,t),l.autoClear=p,l.autoClearColor=h,l.autoClearDepth=d,l.autoClearStencil=_,t.background=b,n>0&&(f.texture.mipmapsAutoUpdate=!0,this._blur(c,n)),this._applyPMREM(c),c}fromEquirectangular(t,n=null){return this._fromTexture(t,n)}fromCubemap(t,n=null){return this._fromTexture(t,n)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=N1(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=R1(),this._compileMaterial(this._equirectMaterial))}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._integrationMaterial!==null&&this._integrationMaterial.dispose(),this._boxMesh.geometry.dispose()}static lodToRoughness(t,n){return n>0?1-Math.sqrt(1-t/n):0}_setSize(t){this._cubeSize=Math.max(A1,S1(t))}_fromTexture(t,n){t.mapping===Lr||t.mapping===ul?this._setSize(t.image.length===0?A1:t.image[0].width||t.image[0].image.width):this._setSize(t.image.width/4);let i=n||this._allocateTarget();return this._textureToCubemap(t),this._applyPMREM(i),i}_allocateTarget(){let t=this._cubeSize,n=C1(t,!1,!1),i=Math.log2(t)-UR;for(let s=0;s<=i;s++)n.texture.mipmaps.push({width:t>>s,height:t>>s});return n.texture.name="PMREM",n.texture.isPMREMTexture=!0,n}_getSourceTarget(t=!1){let n=this._cubeSize,i=this._sourceTarget;return(i===null||i.width!==n||t&&i.depthBuffer===!1)&&(i!==null&&i.dispose(),this._sourceTarget=C1(n,!0,t)),this._sourceTarget}_compileMaterial(t){this._boxMesh.material=t,this._renderer.compile(this._boxMesh,this._cubeCamera.children[0])}_renderCube(t,n,i){let s=this._boxMesh,a=this._cubeCamera;s.material=i,a.renderTarget=t,a.activeMipmapLevel=n;let r=t.width>>n;t.viewport.set(0,0,r,r),a.update(this._renderer,s),t.viewport.set(0,0,t.width,t.height)}_textureToCubemap(t){let n;t.mapping===Lr||t.mapping===ul?(this._cubemapMaterial===null&&(this._cubemapMaterial=N1()),n=this._cubemapMaterial,n.uniforms.flipEnvMap.value=t.isRenderTargetTexture===!1?-1:1):(this._equirectMaterial===null&&(this._equirectMaterial=R1()),n=this._equirectMaterial),n.uniforms.envMap.value=t,this._renderCube(this._getSourceTarget(),0,n)}_applyPMREM(t){this._ggxMaterial===null&&(this._ggxMaterial=BR(),this._integrationMaterial=zR());let n=this._cubeSize,i=t.texture.mipmaps.length-1,s=this._ggxMaterial.uniforms;s.envMap.value=this._sourceTarget.texture;let a=this._integrationMaterial.uniforms;a.envMap.value=this._sourceTarget.texture,a.sourceLod.value=Math.log2(n/Q1);for(let r=0;r<=i;r++){let o=e.lodToRoughness(r,i);if(r>i-IR)a.roughness.value=o,this._renderCube(t,r,this._integrationMaterial);else{let l=o>0?Math.log2(n)+.5*Math.log2(6/(J1*Math.pow(o,4)))+.5:0;s.roughness.value=o,s.lodBias.value=l,this._renderCube(t,r,this._ggxMaterial)}}}_blur(t,n){this._blurMaterial===null&&(this._blurMaterial=HR());let i=this._blurMaterial,s=i.uniforms,a=this._sourceTarget;s.sigma.value=Math.min(n,Math.PI)/Math.SQRT2,s.envMap.value=a.texture,this._renderCube(t,0,i),s.envMap.value=t.texture,this._renderCube(a,0,i)}};ZR={[O0]:"LINEAR_TONE_MAPPING",[I0]:"REINHARD_TONE_MAPPING",[P0]:"CINEON_TONE_MAPPING",[Gc]:"ACES_FILMIC_TONE_MAPPING",[B0]:"AGX_TONE_MAPPING",[z0]:"NEUTRAL_TONE_MAPPING",[F0]:"CUSTOM_TONE_MAPPING"};j1=new kn,$1=new Zs(1,1),tE=new Dc(1),eE=new Tc,nE=new wf,iE=new Nc,D1=[],L1=[],U1=new Float32Array(16),O1=new Float32Array(9),I1=new Float32Array(4);fv=class{constructor(t,n,i){this.id=t,this.addr=i,this.cache=[],this.type=n.type,this.setValue=mN(n.type)}},dv=class{constructor(t,n,i){this.id=t,this.addr=i,this.cache=[],this.type=n.type,this.size=n.size,this.setValue=IN(n.type)}},pv=class{constructor(t){this.id=t,this.seq=[],this.map={}}setValue(t,n,i){let s=this.seq;for(let a=0,r=s.length;a!==r;++a){let o=s[a];o.setValue(t,n[o.id],i)}}},uv=/(\w+)(\])?(\[|\.)?/g;fl=class{constructor(t,n){this.seq=[],this.map={};let i=t.getProgramParameter(n,t.ACTIVE_UNIFORMS);for(let r=0;r<i;++r){let o=t.getActiveUniform(n,r),l=t.getUniformLocation(n,o.name);PN(o,l,this)}let s=[],a=[];for(let r of this.seq)r.type===t.SAMPLER_2D_SHADOW||r.type===t.SAMPLER_CUBE_SHADOW||r.type===t.SAMPLER_2D_ARRAY_SHADOW?s.push(r):a.push(r);s.length>0&&(this.seq=s.concat(a))}setValue(t,n,i,s){let a=this.map[n];a!==void 0&&a.setValue(t,i,s)}setOptional(t,n,i){let s=n[i];s!==void 0&&this.setValue(t,i,s)}static upload(t,n,i,s){for(let a=0,r=n.length;a!==r;++a){let o=n[a],l=i[o.id];l.needsUpdate!==!1&&o.setValue(t,l.value,s)}}static seqWithValue(t,n){let i=[];for(let s=0,a=t.length;s!==a;++s){let r=t[s];r.id in n&&i.push(r)}return i}};FN=37297,BN=0;B1=new Vt;VN={[O0]:"Linear",[I0]:"Reinhard",[P0]:"Cineon",[Gc]:"ACESFilmic",[B0]:"AgX",[z0]:"Neutral",[F0]:"Custom"};Ud=new G;ZN=/^[ \t]*#include +<([\w\d./]+)>/gm;JN=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;jN={[Hc]:"SHADOWMAP_TYPE_PCF",[ll]:"SHADOWMAP_TYPE_VSM"};tD={[ul]:"ENVMAP_MODE_REFRACTION"};nD={[U0]:"ENVMAP_BLENDING_MULTIPLY",[r1]:"ENVMAP_BLENDING_MIX",[o1]:"ENVMAP_BLENDING_ADD"};aD=0,gv=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(t,n,i){let s=this._getShaderCacheForMaterial(t);return s.has(n)===!1&&(s.add(n),n.usedTimes++),s.has(i)===!1&&(s.add(i),i.usedTimes++),this}remove(t){let n=this.materialCache.get(t);for(let i of n)i.usedTimes--,i.usedTimes===0&&this.shaderCache.delete(i.code);return this.materialCache.delete(t),this}getVertexShaderStage(t){return this._getShaderStage(t.vertexShader)}getFragmentShaderStage(t){return this._getShaderStage(t.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(t){let n=this.materialCache,i=n.get(t);return i===void 0&&(i=new Set,n.set(t,i)),i}_getShaderStage(t){let n=this.shaderCache,i=n.get(t);return i===void 0&&(i=new vv(t),n.set(t,i)),i}},vv=class{constructor(t){this.id=aD++,this.code=t,this.usedTimes=0}};dD=0;vD=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,_D=`uniform sampler2D shadow_pass;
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
}`,xD=[new G(1,0,0),new G(-1,0,0),new G(0,1,0),new G(0,-1,0),new G(0,0,1),new G(0,0,-1)],yD=[new G(0,-1,0),new G(0,-1,0),new G(0,0,1),new G(0,0,-1),new G(0,-1,0),new G(0,-1,0)],Y1=new Ie,Jc=new G,hv=new G;TD=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,wD=`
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

}`,_v=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(t,n){if(this.texture===null){let i=new Lc(t.texture);(t.depthNear!==n.depthNear||t.depthFar!==n.depthFar)&&(this.depthNear=t.depthNear,this.depthFar=t.depthFar),this.texture=i}}getMesh(t){if(this.texture!==null&&this.mesh===null){let n=t.cameras[0].viewport,i=new ms({vertexShader:TD,fragmentShader:wD,uniforms:{depthColor:{value:this.texture},depthWidth:{value:n.z},depthHeight:{value:n.w}}});this.mesh=new Dt(new Ks(20,20),i)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},xv=class extends ds{constructor(t,n){super();let i=this,s=null,a=1,r=null,o="local-floor",l=1,c=null,f=null,p=null,h=null,d=null,_=null,b=typeof XRWebGLBinding!="undefined",g=new _v,u={},m=n.getContextAttributes(),y=null,x=null,E=[],w=[],v=new $t,M=null,N=null,R=new gi;R.viewport=new He;let D=new gi;D.viewport=new He;let O=[R,D],H=new kf,U=null,W=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(K){let pt=E[K];return pt===void 0&&(pt=new el,E[K]=pt),pt.getTargetRaySpace()},this.getControllerGrip=function(K){let pt=E[K];return pt===void 0&&(pt=new el,E[K]=pt),pt.getGripSpace()},this.getHand=function(K){let pt=E[K];return pt===void 0&&(pt=new el,E[K]=pt),pt.getHandSpace()};function Y(K){let pt=w.indexOf(K.inputSource);if(pt===-1)return;let bt=E[pt];bt!==void 0&&(bt.update(K.inputSource,K.frame,c||r),bt.dispatchEvent({type:K.type,data:K.inputSource}))}function k(){s.removeEventListener("select",Y),s.removeEventListener("selectstart",Y),s.removeEventListener("selectend",Y),s.removeEventListener("squeeze",Y),s.removeEventListener("squeezestart",Y),s.removeEventListener("squeezeend",Y),s.removeEventListener("end",k),s.removeEventListener("inputsourceschange",st);for(let K=0;K<E.length;K++){let pt=w[K];pt!==null&&(w[K]=null,E[K].disconnect(pt))}U=null,W=null,g.reset();for(let K in u)delete u[K];if(t.setRenderTarget(y),d=null,h=null,p=null,s=null,x=null,Ft.stop(),i.isPresenting=!1,t.setPixelRatio(M),t.setSize(v.width,v.height,!1),N!==null){let K=N.camera;K.fov=N.fov,K.zoom=N.zoom,K.updateProjectionMatrix(),N=null}i.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(K){a=K,i.isPresenting===!0&&zt("WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(K){o=K,i.isPresenting===!0&&zt("WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||r},this.setReferenceSpace=function(K){c=K},this.getBaseLayer=function(){return h!==null?h:d},this.getBinding=function(){return p===null&&b&&(p=new XRWebGLBinding(s,n)),p},this.getFrame=function(){return _},this.getSession=function(){return s},this.setSession=async function(K){if(s=K,s!==null){if(y=t.getRenderTarget(),s.addEventListener("select",Y),s.addEventListener("selectstart",Y),s.addEventListener("selectend",Y),s.addEventListener("squeeze",Y),s.addEventListener("squeezestart",Y),s.addEventListener("squeezeend",Y),s.addEventListener("end",k),s.addEventListener("inputsourceschange",st),m.xrCompatible!==!0&&await n.makeXRCompatible(),M=t.getPixelRatio(),t.getSize(v),b&&"createProjectionLayer"in XRWebGLBinding.prototype){let bt=null,Rt=null,gt=null;m.depth&&(gt=m.stencil?n.DEPTH24_STENCIL8:n.DEPTH_COMPONENT24,bt=m.stencil?js:qs,Rt=m.stencil?Ur:Wi);let Bt={colorFormat:n.RGBA8,depthFormat:gt,scaleFactor:a};p=this.getBinding(),h=p.createProjectionLayer(Bt),s.updateRenderState({layers:[h]}),t.setPixelRatio(1),t.setSize(h.textureWidth,h.textureHeight,!1),x=new vi(h.textureWidth,h.textureHeight,{format:Zi,type:ei,depthTexture:new Zs(h.textureWidth,h.textureHeight,Rt,void 0,void 0,void 0,void 0,void 0,void 0,bt),stencilBuffer:m.stencil,colorSpace:t.outputColorSpace,samples:m.antialias?4:0,resolveDepthBuffer:h.ignoreDepthValues===!1,resolveStencilBuffer:h.ignoreDepthValues===!1,storeMultisampledDepthBuffer:h.ignoreDepthValues===!1,storeMultisampledStencilBuffer:h.ignoreDepthValues===!1})}else{let bt={antialias:m.antialias,alpha:!0,depth:m.depth,stencil:m.stencil,framebufferScaleFactor:a};d=new XRWebGLLayer(s,n,bt),s.updateRenderState({baseLayer:d}),t.setPixelRatio(1),t.setSize(d.framebufferWidth,d.framebufferHeight,!1),x=new vi(d.framebufferWidth,d.framebufferHeight,{format:Zi,type:ei,colorSpace:t.outputColorSpace,stencilBuffer:m.stencil,resolveDepthBuffer:d.ignoreDepthValues===!1,resolveStencilBuffer:d.ignoreDepthValues===!1,storeMultisampledDepthBuffer:d.ignoreDepthValues===!1,storeMultisampledStencilBuffer:d.ignoreDepthValues===!1})}x.isXRRenderTarget=!0,this.setFoveation(l),c=null,r=await s.requestReferenceSpace(o),Ft.setContext(s),Ft.start(),i.isPresenting=!0,i.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return g.getDepthTexture()};function st(K){for(let pt=0;pt<K.removed.length;pt++){let bt=K.removed[pt],Rt=w.indexOf(bt);Rt>=0&&(w[Rt]=null,E[Rt].disconnect(bt))}for(let pt=0;pt<K.added.length;pt++){let bt=K.added[pt],Rt=w.indexOf(bt);if(Rt===-1){for(let Bt=0;Bt<E.length;Bt++)if(Bt>=w.length){w.push(bt),Rt=Bt;break}else if(w[Bt]===null){w[Bt]=bt,Rt=Bt;break}if(Rt===-1)break}let gt=E[Rt];gt&&gt.connect(bt)}}function q(K,pt){pt===null?K.matrixWorld.copy(K.matrix):K.matrixWorld.multiplyMatrices(pt.matrixWorld,K.matrix),K.matrixWorldInverse.copy(K.matrixWorld).invert()}this.updateCamera=function(K){if(s===null)return;let pt=K.near,bt=K.far;g.texture!==null&&(g.depthNear>0&&(pt=g.depthNear),g.depthFar>0&&(bt=g.depthFar)),H.near=D.near=R.near=pt,H.far=D.far=R.far=bt,(U!==H.near||W!==H.far)&&(s.updateRenderState({depthNear:H.near,depthFar:H.far}),U=H.near,W=H.far),H.layers.mask=K.layers.mask|6,R.layers.mask=H.layers.mask&-5,D.layers.mask=H.layers.mask&-3;let Rt=K.parent,gt=H.cameras;q(H,Rt);for(let Bt=0;Bt<gt.length;Bt++)q(gt[Bt],Rt);H.projectionMatrix.copy(R.projectionMatrix),H.projectionMatrixInverse.copy(R.projectionMatrixInverse),N===null&&K.isPerspectiveCamera&&(N={camera:K,fov:K.fov,zoom:K.zoom}),et(K,H,Rt)};function et(K,pt,bt){bt===null?K.matrix.copy(pt.matrixWorld):(K.matrix.copy(bt.matrixWorld),K.matrix.invert(),K.matrix.multiply(pt.matrixWorld)),K.matrix.decompose(K.position,K.quaternion,K.scale),K.updateMatrixWorld(!0),K.projectionMatrix.copy(pt.projectionMatrix),K.projectionMatrixInverse.copy(pt.projectionMatrixInverse),K.isPerspectiveCamera&&(K.fov=Mf*2*Math.atan(1/K.projectionMatrix.elements[5]),K.zoom=1)}this.getCamera=function(){return H},this.getFoveation=function(){if(!(h===null&&d===null))return l},this.setFoveation=function(K){l=K,h!==null&&(h.fixedFoveation=K),d!==null&&d.fixedFoveation!==void 0&&(d.fixedFoveation=K)},this.hasDepthSensing=function(){return g.texture!==null},this.getDepthSensingMesh=function(){return g.getMesh(H)},this.getCameraTexture=function(K){return u[K]};let nt=null;function St(K,pt){if(f=pt.getViewerPose(c||r),_=pt,f!==null){let bt=f.views;d!==null&&(t.setRenderTargetFramebuffer(x,d.framebuffer),t.setRenderTarget(x));let Rt=!1;bt.length!==H.cameras.length&&(H.cameras.length=0,Rt=!0);for(let Nt=0;Nt<bt.length;Nt++){let Qt=bt[Nt],vt=null;if(d!==null)vt=d.getViewport(Qt);else{let Zt=p.getViewSubImage(h,Qt);vt=Zt.viewport,Nt===0&&(t.setRenderTargetTextures(x,Zt.colorTexture,Zt.depthStencilTexture),t.setRenderTarget(x))}let At=O[Nt];At===void 0&&(At=new gi,At.layers.enable(Nt),At.viewport=new He,O[Nt]=At),At.matrix.fromArray(Qt.transform.matrix),At.matrix.decompose(At.position,At.quaternion,At.scale),At.projectionMatrix.fromArray(Qt.projectionMatrix),At.projectionMatrixInverse.copy(At.projectionMatrix).invert(),At.viewport.set(vt.x,vt.y,vt.width,vt.height),Nt===0&&(H.matrix.copy(At.matrix),H.matrix.decompose(H.position,H.quaternion,H.scale)),Rt===!0&&H.cameras.push(At)}let gt=s.enabledFeatures;if(gt&&gt.includes("depth-sensing")&&s.depthUsage=="gpu-optimized"&&b){p=i.getBinding();let Nt=p.getDepthInformation(bt[0]);Nt&&Nt.isValid&&Nt.texture&&g.init(Nt,s.renderState)}if(gt&&gt.includes("camera-access")&&b){t.state.unbindTexture(),p=i.getBinding();for(let Nt=0;Nt<bt.length;Nt++){let Qt=bt[Nt].camera;if(Qt){let vt=u[Qt];vt||(vt=new Lc,u[Qt]=vt);let At=p.getCameraImage(Qt);vt.sourceTexture=At}}}}for(let bt=0;bt<E.length;bt++){let Rt=w[bt],gt=E[bt];Rt!==null&&gt!==void 0&&gt.update(Rt,pt,c||r)}nt&&nt(K,pt),pt.detectedPlanes&&i.dispatchEvent({type:"planesdetected",data:pt}),_=null}let Ft=new Z1;Ft.setAnimationLoop(St),this.setAnimationLoop=function(K){nt=K},this.dispose=function(){}}},AD=new Ie,sE=new Vt;sE.set(-1,0,0,0,1,0,0,0,1);ND=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]),vs=null;Id=class{constructor(t={}){let{canvas:n=_1(),context:i=null,depth:s=!0,stencil:a=!1,alpha:r=!1,antialias:o=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:c=!1,powerPreference:f="default",failIfMajorPerformanceCaveat:p=!1,reversedDepthBuffer:h=!1,outputBufferType:d=ei}=t;this.isWebGLRenderer=!0;let _;if(i!==null){if(typeof WebGLRenderingContext!="undefined"&&i instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");_=i.getContextAttributes().alpha}else _=r;let b=d,g=new Set([td,$f,jf]),u=new Set([ei,Wi,hl,Ur,Jf,Qf]),m=new Uint32Array(4),y=new Int32Array(4),x={textures:[],min:[],max:[],resolution:[]},E=null,w=null,v=[],M=[],N=null;this.domElement=n,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=gs,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let R=this,D=!1,O=null,H=null,U=null,W=null;this._outputColorSpace=mi;let Y=0,k=0,st=null,q=-1,et=null,nt=new He,St=new He,Ft=null,K=new qt(0),pt=0,bt=n.width,Rt=n.height,gt=1,Bt=null,Se=null,Nt=new He(0,0,bt,Rt),Qt=new He(0,0,bt,Rt),vt=!1,At=new ka,Zt=new Cf,Ue=!1,fn=!1,Me=new Ie,Nn=new G,We=new He,Dn={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},Ln=!1;function Un(){return st===null?gt:1}let P=i;function qn(T,I){return n.getContext(T,I)}let Ee,Ot,at,le,Mt,Lt,C,S,F,it,j,lt,ct,J,Q,ut,L,$,Z,ft,ot,ht,Ut;try{let T={alpha:!0,depth:s,stencil:a,antialias:o,premultipliedAlpha:l,preserveDrawingBuffer:c,powerPreference:f,failIfMajorPerformanceCaveat:p};if("setAttribute"in n&&n.setAttribute("data-engine",`three.js r${"187"}`),n.addEventListener("webglcontextlost",It,!1),n.addEventListener("webglcontextrestored",Yt,!1),n.addEventListener("webglcontextcreationerror",_t,!1),P===null){let I="webgl2";if(P=qn(I,T),P===null)throw qn(I)?new Error("THREE.WebGLRenderer: Error creating WebGL context with your selected attributes."):new Error("THREE.WebGLRenderer: Error creating WebGL context.")}Kt()}catch(T){throw n.removeEventListener("webglcontextlost",It,!1),n.removeEventListener("webglcontextrestored",Yt,!1),n.removeEventListener("webglcontextcreationerror",_t,!1),Gt("WebGLRenderer: "+T.message),T}function Kt(){Ee=new VR(P),Ee.init(),ot=new ED(P,Ee),Ot=new DR(P,Ee,t,ot),at=new SD(P,Ee),Ot.reversedDepthBuffer&&h&&at.buffers.depth.setReversed(!0),H=P.createFramebuffer(),U=P.createFramebuffer(),W=P.createFramebuffer(),le=new WR(P),Mt=new lD,Lt=new MD(P,Ee,at,Mt,Ot,ot,le),C=new GR(R),S=new YC(P),ht=new RR(P,S),F=new kR(P,S,le,ht),it=new YR(P,F,S,ht,le),$=new qR(P,Ot,Lt),Q=new LR(Mt),j=new oD(R,C,Ee,Ot,ht,Q),lt=new CD(R,Mt),ct=new uD,J=new gD(Ee),L=new CR(R,C,at,it,_,l),ut=new bD(R,it,Ot),Ut=new RD(P,le,Ot,at),Z=new NR(P,Ee,le),ft=new XR(P,Ee,le),le.programs=j.programs,R.capabilities=Ot,R.extensions=Ee,R.properties=Mt,R.renderLists=ct,R.shadowMap=ut,R.state=at,R.info=le}b!==ei&&(N=new KR(b,n.width,n.height,o,s,a));let rt=new xv(R,P);this.xr=rt,this.getContext=function(){return P},this.getContextAttributes=function(){return P.getContextAttributes()},this.forceContextLoss=function(){let T=Ee.get("WEBGL_lose_context");T&&T.loseContext()},this.forceContextRestore=function(){let T=Ee.get("WEBGL_lose_context");T&&T.restoreContext()},this.getPixelRatio=function(){return gt},this.setPixelRatio=function(T){T!==void 0&&(gt=T,this.setSize(bt,Rt,!1))},this.getSize=function(T){return T.set(bt,Rt)},this.setSize=function(T,I,X=!0){if(rt.isPresenting){zt("WebGLRenderer: Can't change size while VR device is presenting.");return}bt=T,Rt=I,n.width=Math.floor(T*gt),n.height=Math.floor(I*gt),X===!0&&(n.style.width=T+"px",n.style.height=I+"px"),N!==null&&N.setSize(n.width,n.height),this.setViewport(0,0,T,I)},this.getDrawingBufferSize=function(T){return T.set(bt*gt,Rt*gt).floor()},this.setDrawingBufferSize=function(T,I,X){bt=T,Rt=I,gt=X,n.width=Math.floor(T*X),n.height=Math.floor(I*X),this.setViewport(0,0,T,I)},this.setEffects=function(T){if(b===ei){Gt("WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.");return}if(T){for(let I=0;I<T.length;I++)if(T[I].isOutputPass===!0){zt("WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.");break}}N.setEffects(T||[])},this.getCurrentViewport=function(T){return T.copy(nt)},this.getViewport=function(T){return T.copy(Nt)},this.setViewport=function(T,I,X,B){T.isVector4?Nt.set(T.x,T.y,T.z,T.w):Nt.set(T,I,X,B),at.viewport(nt.copy(Nt).multiplyScalar(Un()).round())},this.getScissor=function(T){return T.copy(Qt)},this.setScissor=function(T,I,X,B){T.isVector4?Qt.set(T.x,T.y,T.z,T.w):Qt.set(T,I,X,B),at.scissor(St.copy(Qt).multiplyScalar(Un()).round())},this.getScissorTest=function(){return vt},this.setScissorTest=function(T){at.setScissorTest(vt=T)},this.setOpaqueSort=function(T){Bt=T},this.setTransparentSort=function(T){Se=T},this.getClearColor=function(T){return T.copy(L.getClearColor())},this.setClearColor=function(){L.setClearColor(...arguments)},this.getClearAlpha=function(){return L.getClearAlpha()},this.setClearAlpha=function(){L.setClearAlpha(...arguments)},this.clear=function(T=!0,I=!0,X=!0){let B=0;if(T){let z=!1;if(st!==null){let mt=st.texture.format;z=g.has(mt)}if(z){let mt=st.texture.type,Et=u.has(mt),dt=L.getClearColor(),yt=L.getClearAlpha(),Ct=dt.r,Xt=dt.g,ie=dt.b;Et?(m[0]=Ct,m[1]=Xt,m[2]=ie,m[3]=yt,P.clearBufferuiv(P.COLOR,0,m)):(y[0]=Ct,y[1]=Xt,y[2]=ie,y[3]=yt,P.clearBufferiv(P.COLOR,0,y))}else B|=P.COLOR_BUFFER_BIT}I&&(B|=P.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),X&&(B|=P.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),B!==0&&P.clear(B)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(T){T.setRenderer(this),O=T},this.dispose=function(){n.removeEventListener("webglcontextlost",It,!1),n.removeEventListener("webglcontextrestored",Yt,!1),n.removeEventListener("webglcontextcreationerror",_t,!1),L.dispose(),ct.dispose(),J.dispose(),Lt.dispose(),Mt.dispose(),C.dispose(),it.dispose(),F.dispose(),ht.dispose(),Ut.dispose(),j.dispose(),rt.dispose(),rt.removeEventListener("sessionstart",Ev),rt.removeEventListener("sessionend",Tv),Ka.stop()};function It(T){T.preventDefault(),j0("WebGLRenderer: Context Lost."),D=!0}function Yt(){j0("WebGLRenderer: Context Restored."),D=!1;let T=le.autoReset,I=ut.enabled,X=ut.autoUpdate,B=ut.needsUpdate,z=ut.type;Kt(),le.autoReset=T,ut.enabled=I,ut.autoUpdate=X,ut.needsUpdate=B,ut.type=z}function _t(T){Gt("WebGLRenderer: A WebGL context could not be created. Reason: ",T.statusMessage)}function ge(T){let I=T.target;I.removeEventListener("dispose",ge),sn(I)}function sn(T){ea(T),Mt.remove(T)}function ea(T){let I=Mt.get(T).programs;I!==void 0&&(I.forEach(function(X){j.releaseProgram(X)}),T.isShaderMaterial&&j.releaseShaderCache(T))}this.renderBufferDirect=function(T,I,X,B,z,mt){I===null&&(I=Dn);let Et=z.isMesh&&z.matrixWorld.determinantAffine()<0,dt=yE(T,I,X,B,z);at.setMaterial(B,Et);let yt=X.index,Ct=1;if(B.wireframe===!0){if(yt=F.getWireframeAttribute(X),yt===void 0)return;Ct=2}let Xt=X.drawRange,ie=X.attributes.position,Tt=Xt.start*Ct,se=(Xt.start+Xt.count)*Ct;mt!==null&&(Tt=Math.max(Tt,mt.start*Ct),se=Math.min(se,(mt.start+mt.count)*Ct)),yt!==null?(Tt=Math.max(Tt,0),se=Math.min(se,yt.count)):ie!=null&&(Tt=Math.max(Tt,0),se=Math.min(se,ie.count));let Ye=se-Tt;if(Ye<0||Ye===1/0)return;ht.setup(z,B,dt,X,yt);let Ce,Te=Z;if(yt!==null&&(Ce=S.get(yt),Te=ft,Te.setIndex(Ce)),z.isMesh)B.wireframe===!0?(at.setLineWidth(B.wireframeLinewidth*Un()),Te.setMode(P.LINES)):Te.setMode(P.TRIANGLES);else if(z.isLine){let bn=B.linewidth;bn===void 0&&(bn=1),at.setLineWidth(bn*Un()),z.isLineSegments?Te.setMode(P.LINES):z.isLineLoop?Te.setMode(P.LINE_LOOP):Te.setMode(P.LINE_STRIP)}else z.isPoints?Te.setMode(P.POINTS):z.isSprite&&Te.setMode(P.TRIANGLES);if(z.isBatchedMesh)if(Ee.get("WEBGL_multi_draw"))Te.renderMultiDraw(z._multiDrawStarts,z._multiDrawCounts,z._multiDrawCount);else{let bn=z._multiDrawStarts,wt=z._multiDrawCounts,On=z._multiDrawCount,he=yt?S.get(yt).bytesPerElement:1,Ja=Mt.get(B).currentProgram.getUniforms();for(let Sn=0;Sn<On;Sn++)Ja.setValue(P,"_gl_DrawID",Sn),Te.render(bn[Sn]/he,wt[Sn])}else if(z.isInstancedMesh)Te.renderInstances(Tt,Ye,z.count);else if(X.isInstancedBufferGeometry){let bn=X._maxInstanceCount!==void 0?X._maxInstanceCount:1/0,wt=Math.min(X.instanceCount,bn);Te.renderInstances(Tt,Ye,wt)}else Te.render(Tt,Ye)};function Mv(T,I,X,B){O!==null&&T.isNodeMaterial&&O.setObject(B,T),Ue===!0&&Q.setState(T,X,!1),T.transparent===!0&&T.side===Ui&&T.forceSinglePass===!1?(T.side=Wn,T.needsUpdate=!0,pl(T,I,B),T.side=Ya,T.needsUpdate=!0,pl(T,I,B),T.side=Ui):pl(T,I,B)}this.compile=function(T,I,X=null){X===null&&(X=T),O!==null&&O.renderStart(T,I,X),w=J.get(X),w.init(I),M.push(w),X.traverseVisible(function(z){z.isLight&&z.layers.test(I.layers)&&(w.pushLight(z),z.castShadow&&w.pushShadow(z))}),T!==X&&T.traverseVisible(function(z){z.isLight&&z.layers.test(I.layers)&&(w.pushLight(z),z.castShadow&&w.pushShadow(z))}),w.setupLights(),O!==null&&O.updateLights(w.state.lightsArray),fn=this.localClippingEnabled,Ue=Q.init(this.clippingPlanes,fn),Ue===!0&&Q.setGlobalState(this.clippingPlanes,I),O!==null&&ut.render(w.state.shadowsArray,X,I);let B=new Set;return T.traverse(function(z){if(!(z.isMesh||z.isPoints||z.isLine||z.isSprite))return;let mt=z.material;if(mt)if(Array.isArray(mt))for(let Et=0;Et<mt.length;Et++){let dt=mt[Et];Mv(dt,X,I,z),B.add(dt)}else Mv(mt,X,I,z),B.add(mt)}),w=M.pop(),O!==null&&O.renderEnd(),B},this.compileAsync=function(T,I,X=null){let B=this.compile(T,I,X);return new Promise(z=>{function mt(){if(B.forEach(function(Et){let yt=Mt.get(Et).currentProgram;(yt===void 0||yt.isReady())&&B.delete(Et)}),B.size===0){z(T);return}setTimeout(mt,10)}Ee.get("KHR_parallel_shader_compile")!==null?mt():setTimeout(mt,10)})};let Hd=null;function _E(T){Hd&&Hd(T)}function Ev(){Ka.stop()}function Tv(){Ka.start()}let Ka=new Z1;Ka.setAnimationLoop(_E),typeof self!="undefined"&&Ka.setContext(self),this.setAnimationLoop=function(T){Hd=T,rt.setAnimationLoop(T),T===null?Ka.stop():Ka.start()},rt.addEventListener("sessionstart",Ev),rt.addEventListener("sessionend",Tv),this.render=function(T,I){if(I!==void 0&&I.isCamera!==!0){Gt("WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(D===!0)return;O!==null&&O.renderStart(T,I);let X=rt.enabled===!0&&rt.isPresenting===!0,B=N!==null&&(st===null||X)&&N.begin(R,st);if(T.matrixWorldAutoUpdate===!0&&T.updateMatrixWorld(),I.parent===null&&I.matrixWorldAutoUpdate===!0&&I.updateMatrixWorld(),rt.enabled===!0&&rt.isPresenting===!0&&(N===null||N.isCompositing()===!1)&&(rt.cameraAutoUpdate===!0&&rt.updateCamera(I),I=rt.getCamera()),T.isScene===!0&&T.onBeforeRender(R,T,I,st),w=J.get(T,M.length),w.init(I),w.state.textureUnits=Lt.getTextureUnits(),M.push(w),Me.multiplyMatrices(I.projectionMatrix,I.matrixWorldInverse),I.isArrayCamera?Zt.setFromArrayCamera(I):At.setFromProjectionMatrix(Me,Di,I.reversedDepth),fn=this.localClippingEnabled,Ue=Q.init(this.clippingPlanes,fn),E=ct.get(T,v.length),E.init(),v.push(E),this.info.render.frame++,rt.enabled===!0&&rt.isPresenting===!0){let Et=R.xr.getDepthSensingMesh();Et!==null&&Gd(Et,I,-1/0,R.sortObjects)}Gd(T,I,0,R.sortObjects),E.finish(),O!==null&&O.updateLights(w.state.lightsArray),R.sortObjects===!0&&E.sort(Bt,Se),Ln=rt.enabled===!1||rt.isPresenting===!1||rt.hasDepthSensing()===!1,Ln&&L.addToRenderList(E,T),this.info.autoReset===!0&&this.info.reset(),Ue===!0&&Q.beginShadows();let z=w.state.shadowsArray;if(ut.render(z,T,I),Ue===!0&&Q.endShadows(),(B&&N.hasRenderPass())===!1){let Et=E.opaque,dt=E.transmissive;if(w.setupLights(),I.isArrayCamera){let yt=I.cameras;if(dt.length>0)for(let Ct=0,Xt=yt.length;Ct<Xt;Ct++){let ie=yt[Ct];Av(Et,dt,T,ie)}Ln&&L.render(T);for(let Ct=0,Xt=yt.length;Ct<Xt;Ct++){let ie=yt[Ct];wv(E,T,ie,ie.viewport)}}else dt.length>0&&Av(Et,dt,T,I),Ln&&L.render(T),wv(E,T,I)}st!==null&&k===0&&(Lt.updateMultisampleRenderTarget(st),Lt.updateRenderTargetMipmap(st)),B&&N.end(R),T.isScene===!0&&T.onAfterRender(R,T,I),ht.resetDefaultState(),q=-1,et=null,M.pop(),M.length>0?(w=M[M.length-1],Lt.setTextureUnits(w.state.textureUnits),Ue===!0&&Q.setGlobalState(R.clippingPlanes,w.state.camera)):w=null,v.pop(),v.length>0?E=v[v.length-1]:E=null,O!==null&&O.renderEnd()};function Gd(T,I,X,B){if(T.visible===!1)return;if(T.layers.test(I.layers)){if(T.isGroup)X=T.renderOrder;else if(T.isLOD)T.autoUpdate===!0&&T.update(I);else if(T.isLight)w.pushLight(T),T.castShadow&&w.pushShadow(T);else if(T.isSprite){let Et=I.isArrayCamera?Zt:At;if(!T.frustumCulled||T.intersectsFrustum(Et)){B&&We.setFromMatrixPosition(T.matrixWorld).applyMatrix4(Me);let dt=it.update(T),yt=T.material;yt.visible&&E.push(T,dt,yt,X,We.z,null,I)}}else if(T.isMesh||T.isLine||T.isPoints){let Et=I.isArrayCamera?Zt:At;if(!T.frustumCulled||T.intersectsFrustum(Et)){let dt=it.update(T),yt=T.material;if(B&&(T.boundingSphere!==void 0?(T.boundingSphere===null&&T.computeBoundingSphere(),We.copy(T.boundingSphere.center)):(dt.boundingSphere===null&&dt.computeBoundingSphere(),We.copy(dt.boundingSphere.center)),We.applyMatrix4(T.matrixWorld).applyMatrix4(Me)),Array.isArray(yt)){let Ct=dt.groups;for(let Xt=0,ie=Ct.length;Xt<ie;Xt++){let Tt=Ct[Xt],se=yt[Tt.materialIndex];se&&se.visible&&E.push(T,dt,se,X,We.z,Tt,I)}}else yt.visible&&E.push(T,dt,yt,X,We.z,null,I)}}}let mt=T.children;for(let Et=0,dt=mt.length;Et<dt;Et++)Gd(mt[Et],I,X,B)}function wv(T,I,X,B){let{opaque:z,transmissive:mt,transparent:Et}=T;w.setupLightsView(X),Ue===!0&&Q.setGlobalState(R.clippingPlanes,X),B&&at.viewport(nt.copy(B)),z.length>0&&iu(z,I,X),mt.length>0&&iu(mt,I,X),Et.length>0&&iu(Et,I,X),at.buffers.depth.setTest(!0),at.buffers.depth.setMask(!0),at.buffers.color.setMask(!0),at.setPolygonOffset(!1)}function Av(T,I,X,B){if((X.isScene===!0?X.overrideMaterial:null)!==null)return;if(w.state.transmissionRenderTarget[B.id]===void 0){let Tt=Ee.has("EXT_color_buffer_half_float")||Ee.has("EXT_color_buffer_float");w.state.transmissionRenderTarget[B.id]=new vi(1,1,{generateMipmaps:!0,type:Tt?Yi:ei,minFilter:Qs,samples:Math.max(4,Ot.samples),stencilBuffer:a,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:re.workingColorSpace})}let mt=w.state.transmissionRenderTarget[B.id],Et=B.viewport||nt;mt.setSize(Et.z*R.transmissionResolutionScale,Et.w*R.transmissionResolutionScale);let dt=R.getRenderTarget(),yt=R.getActiveCubeFace(),Ct=R.getActiveMipmapLevel();R.setRenderTarget(mt),R.getClearColor(K),pt=R.getClearAlpha(),pt<1&&R.setClearColor(16777215,.5),R.clear(),Ln&&L.render(X);let Xt=R.toneMapping;R.toneMapping=gs;let ie=B.viewport;if(B.viewport!==void 0&&(B.viewport=void 0),w.setupLightsView(B),Ue===!0&&Q.setGlobalState(R.clippingPlanes,B),iu(T,X,B),Lt.updateMultisampleRenderTarget(mt),Lt.updateRenderTargetMipmap(mt),Ee.has("WEBGL_multisampled_render_to_texture")===!1){let Tt=!1;for(let se=0,Ye=I.length;se<Ye;se++){let Ce=I[se],{object:Te,geometry:bn,material:wt,group:On}=Ce;if(wt.side===Ui&&Te.layers.test(B.layers)){let he=wt.side;wt.side=Wn,wt.needsUpdate=!0,Cv(Te,X,B,bn,wt,On),wt.side=he,wt.needsUpdate=!0,Tt=!0}}Tt===!0&&(Lt.updateMultisampleRenderTarget(mt),Lt.updateRenderTargetMipmap(mt))}R.setRenderTarget(dt,yt,Ct),R.setClearColor(K,pt),ie!==void 0&&(B.viewport=ie),R.toneMapping=Xt}function iu(T,I,X){let B=I.isScene===!0?I.overrideMaterial:null;for(let z=0,mt=T.length;z<mt;z++){let Et=T[z],{object:dt,geometry:yt,group:Ct}=Et,Xt=Et.material;Xt.allowOverride===!0&&B!==null&&(Xt=B),dt.layers.test(X.layers)&&Cv(dt,I,X,yt,Xt,Ct)}}function Cv(T,I,X,B,z,mt){O!==null&&z.isNodeMaterial&&O.setObject(T,z),T.onBeforeRender(R,I,X,B,z,mt),T.modelViewMatrix.multiplyMatrices(X.matrixWorldInverse,T.matrixWorld),T.normalMatrix.getNormalMatrix(T.modelViewMatrix),z.onBeforeRender(R,I,X,B,T,mt),z.transparent===!0&&z.side===Ui&&z.forceSinglePass===!1?(z.side=Wn,z.needsUpdate=!0,R.renderBufferDirect(X,I,B,z,T,mt),z.side=Ya,z.needsUpdate=!0,R.renderBufferDirect(X,I,B,z,T,mt),z.side=Ui):R.renderBufferDirect(X,I,B,z,T,mt),T.onAfterRender(R,I,X,B,z,mt)}function Rv(T){let I=0;for(let X of T)X.texture!==null&&I++;return I}function pl(T,I,X){I.isScene!==!0&&(I=Dn);let B=Mt.get(T),z=w.state.lights,mt=w.state.shadowsArray,Et=z.state.version,dt=j.getParameters(T,z.state,mt,I,X,w.state.lightProbeGridArray),yt=j.getProgramCacheKey(dt),Ct=B.programs;B.environment=T.isMeshStandardMaterial||T.isMeshLambertMaterial||T.isMeshPhongMaterial?I.environment:null,B.fog=I.fog;let Xt=T.isMeshStandardMaterial||T.isMeshLambertMaterial&&!T.envMap||T.isMeshPhongMaterial&&!T.envMap;B.envMap=C.get(T.envMap||B.environment,Xt),B.envMapRotation=B.environment!==null&&T.envMap===null?I.environmentRotation:T.envMapRotation,Ct===void 0&&(T.addEventListener("dispose",ge),Ct=new Map,B.programs=Ct,B.programVariants=new Map);let ie=Ct.get(yt);if(ie!==void 0){if(B.currentProgram===ie&&B.lightsStateVersion===Et)return Dv(T,dt),ie}else dt.uniforms=j.getUniforms(T),O!==null&&T.isNodeMaterial&&O.build(T,X,dt),T.onBeforeCompile(dt,R),ie=j.acquireProgram(dt,yt),Ct.set(yt,ie),B.uniforms=dt.uniforms;let Tt=B.uniforms;return(!T.isShaderMaterial&&!T.isRawShaderMaterial||T.clipping===!0)&&(Tt.clippingPlanes=Q.uniform),Dv(T,dt),B.needsLights=SE(T),B.lightsStateVersion=Et,B.needsLights&&(Tt.ambientLightColor.value=z.state.ambient,Tt.lightProbe.value=z.state.probe,Tt.sunLights.value=z.state.sun,Tt.sunLightShadows.value=z.state.sunShadow,Tt.directionalLights.value=z.state.directional,Tt.directionalLightShadows.value=z.state.directionalShadow,Tt.spotLights.value=z.state.spot,Tt.spotLightShadows.value=z.state.spotShadow,Tt.rectAreaLights.value=z.state.rectArea,Tt.ltc_1.value=z.state.rectAreaLTC1,Tt.ltc_2.value=z.state.rectAreaLTC2,Tt.pointLights.value=z.state.point,Tt.pointLightShadows.value=z.state.pointShadow,Tt.hemisphereLights.value=z.state.hemi,Tt.sunShadowMatrix.value=z.state.sunShadowMatrix,Tt.sunShadowCascade.value=z.state.sunShadowCascade,Tt.directionalShadowMatrix.value=z.state.directionalShadowMatrix,Tt.spotLightMatrix.value=z.state.spotLightMatrix,Tt.spotLightMap.value=z.state.spotLightMap,Tt.pointShadowMatrix.value=z.state.pointShadowMatrix),B.numLightProbeGrids=Rv(w.state.lightProbeGridArray),B.currentProgram=ie,B.uniformsList=null,ie}function xE(T,I,X,B,z){let mt=Mt.get(T),Et=mt.currentProgram.id+","+B+","+z,dt=mt.programVariants.get(Et);return dt===void 0?(dt=pl(T,I,X),mt.programVariants.set(Et,dt)):(mt.currentProgram=dt,mt.uniformsList=null,mt.outputColorSpace=B,mt.toneMapping=z),dt}function Nv(T){if(T.uniformsList===null){let I=T.currentProgram.getUniforms();T.uniformsList=fl.seqWithValue(I.seq,T.uniforms)}return T.uniformsList}function Dv(T,I){let X=Mt.get(T);X.outputColorSpace=I.outputColorSpace,X.batching=I.batching,X.batchingColor=I.batchingColor,X.instancing=I.instancing,X.instancingColor=I.instancingColor,X.instancingMorph=I.instancingMorph,X.skinning=I.skinning,X.morphTargets=I.morphTargets,X.morphNormals=I.morphNormals,X.morphColors=I.morphColors,X.morphTargetsCount=I.morphTargetsCount,X.numClippingPlanes=I.numClippingPlanes,X.numIntersection=I.numClipIntersection,X.vertexAlphas=I.vertexAlphas,X.vertexTangents=I.vertexTangents,X.toneMapping=I.toneMapping}function yE(T,I,X,B,z){I.isScene!==!0&&(I=Dn),Lt.resetTextureUnits();let mt=I.fog,Et=B.isMeshStandardMaterial||B.isMeshLambertMaterial||B.isMeshPhongMaterial?I.environment:null,dt=st===null?R.outputColorSpace:st.isXRRenderTarget===!0?st.texture.colorSpace:re.workingColorSpace,yt=B.isMeshStandardMaterial||B.isMeshLambertMaterial&&!B.envMap||B.isMeshPhongMaterial&&!B.envMap,Ct=C.get(B.envMap||Et,yt),Xt=B.vertexColors===!0&&!!X.attributes.color&&X.attributes.color.itemSize===4,ie=!!X.attributes.tangent&&(!!B.normalMap||B.anisotropy>0),Tt=!!X.morphAttributes.position,se=!!X.morphAttributes.normal,Ye=!!X.morphAttributes.color,Ce=gs;B.toneMapped&&(st===null||st.isXRRenderTarget===!0)&&(Ce=R.toneMapping);let Te=X.morphAttributes.position||X.morphAttributes.normal||X.morphAttributes.color,bn=Te!==void 0?Te.length:0,wt=Mt.get(B),On=w.state.lights;if(Ue===!0&&(fn===!0||T!==et)){let Ge=T===et&&B.id===q;Q.setState(B,T,Ge)}let he=!1,Ja=!1;B.version===wt.__version?wt.needsLights&&wt.lightsStateVersion!==On.state.version||z.isBatchedMesh&&wt.batching===!1||!z.isBatchedMesh&&wt.batching===!0||z.isBatchedMesh&&wt.batchingColor===!0&&z._colorsTexture===null||z.isBatchedMesh&&wt.batchingColor===!1&&z._colorsTexture!==null||z.isInstancedMesh&&wt.instancing===!1||!z.isInstancedMesh&&wt.instancing===!0||z.isSkinnedMesh&&wt.skinning===!1||!z.isSkinnedMesh&&wt.skinning===!0||z.isInstancedMesh&&wt.instancingColor===!0&&z.instanceColor===null||z.isInstancedMesh&&wt.instancingColor===!1&&z.instanceColor!==null||z.isInstancedMesh&&wt.instancingMorph===!0&&z.morphTexture===null||z.isInstancedMesh&&wt.instancingMorph===!1&&z.morphTexture!==null||wt.envMap!==Ct||B.fog===!0&&wt.fog!==mt||wt.numClippingPlanes!==void 0&&(wt.numClippingPlanes!==Q.numPlanes||wt.numIntersection!==Q.numIntersection)||wt.vertexAlphas!==Xt||wt.vertexTangents!==ie||wt.morphTargets!==Tt||wt.morphNormals!==se||wt.morphColors!==Ye||wt.morphTargetsCount!==bn||wt.numLightProbeGrids!==Rv(w.state.lightProbeGridArray)?he=!0:(wt.outputColorSpace!==dt||wt.toneMapping!==Ce)&&(Ja=!0):(he=!0,wt.__version=B.version);let Sn=wt.currentProgram;(he===!0||Ja===!0)&&(Sn=Ja===!0?xE(B,I,z,dt,Ce):pl(B,I,z),O&&B.isNodeMaterial&&O.onUpdateProgram(B,Sn,wt));let su=!1,na=!1,Qa=!1,ce=Sn.getUniforms(),dn=wt.uniforms;if(at.useProgram(Sn.program)&&(su=!0,na=!0,Qa=!0),B.id!==q&&(q=B.id,na=!0),su||et!==T){at.buffers.depth.getReversed()&&T.reversedDepth!==!0&&(T._reversedDepth=!0,T.updateProjectionMatrix()),ce.setValue(P,"projectionMatrix",T.projectionMatrix),ce.setValue(P,"viewMatrix",T.matrixWorldInverse);let an=ce.map.cameraPosition;an!==void 0&&an.setValue(P,Nn.setFromMatrixPosition(T.matrixWorld)),Ot.logarithmicDepthBuffer&&ce.setValue(P,"logDepthBufFC",2/(Math.log(T.far+1)/Math.LN2)),(B.isMeshPhongMaterial||B.isMeshToonMaterial||B.isMeshLambertMaterial||B.isMeshBasicMaterial||B.isMeshStandardMaterial||B.isShaderMaterial)&&ce.setValue(P,"isOrthographic",T.isOrthographicCamera===!0),et!==T&&(et=T,na=!0,Qa=!0)}if(wt.needsLights&&(On.state.sunShadowMap.length>0&&ce.setValue(P,"sunShadowMap",On.state.sunShadowMap,Lt),On.state.directionalShadowMap.length>0&&ce.setValue(P,"directionalShadowMap",On.state.directionalShadowMap,Lt),On.state.spotShadowMap.length>0&&ce.setValue(P,"spotShadowMap",On.state.spotShadowMap,Lt),On.state.pointShadowMap.length>0&&ce.setValue(P,"pointShadowMap",On.state.pointShadowMap,Lt)),z.isSkinnedMesh){ce.setOptional(P,z,"bindMatrix"),ce.setOptional(P,z,"bindMatrixInverse");let Ge=z.skeleton;Ge&&(Ge.boneTexture===null&&Ge.computeBoneTexture(),ce.setValue(P,"boneTexture",Ge.boneTexture,Lt))}z.isBatchedMesh&&(ce.setOptional(P,z,"batchingTexture"),ce.setValue(P,"batchingTexture",z._matricesTexture,Lt),ce.setOptional(P,z,"batchingIdTexture"),ce.setValue(P,"batchingIdTexture",z._indirectTexture,Lt),ce.setOptional(P,z,"batchingColorTexture"),z._colorsTexture!==null&&ce.setValue(P,"batchingColorTexture",z._colorsTexture,Lt));let Oi=X.morphAttributes;if((Oi.position!==void 0||Oi.normal!==void 0||Oi.color!==void 0)&&$.update(z,X,Sn),(na||wt.receiveShadow!==z.receiveShadow)&&(wt.receiveShadow=z.receiveShadow,ce.setValue(P,"receiveShadow",z.receiveShadow)),(B.isMeshStandardMaterial||B.isMeshLambertMaterial||B.isMeshPhongMaterial)&&B.envMap===null&&I.environment!==null&&(dn.envMapIntensity.value=I.environmentIntensity),dn.dfgLUT!==void 0&&(dn.dfgLUT.value=DD()),na){if(ce.setValue(P,"toneMappingExposure",R.toneMappingExposure),wt.needsLights&&bE(dn,Qa),mt&&B.fog===!0&&lt.refreshFogUniforms(dn,mt),lt.refreshMaterialUniforms(dn,B,gt,Rt,w.state.transmissionRenderTarget[T.id]),wt.needsLights&&wt.numLightProbeGrids>0){let Ge=x,an=0;for(let ys of w.state.lightProbeGridArray)ys.texture!==null&&(Ge.textures[an]=ys.texture,Ge.min[an]=ys.boundingBox.min,Ge.max[an]=ys.boundingBox.max,Ge.resolution[an]=ys.resolution,an++);for(let ys in Ge)Ge[ys].length=an;dn.probesSH.value=Ge.textures,dn.probesMin.value=Ge.min,dn.probesMax.value=Ge.max,dn.probesResolution.value=Ge.resolution}fl.upload(P,Nv(wt),dn,Lt)}if(B.isShaderMaterial&&B.uniformsNeedUpdate===!0&&(fl.upload(P,Nv(wt),dn,Lt),B.uniformsNeedUpdate=!1),B.isSpriteMaterial&&ce.setValue(P,"center",z.center),ce.setValue(P,"modelViewMatrix",z.modelViewMatrix),ce.setValue(P,"normalMatrix",z.normalMatrix),ce.setValue(P,"modelMatrix",z.matrixWorld),B.uniformsGroups!==void 0){let Ge=B.uniformsGroups;for(let an=0,ys=Ge.length;an<ys;an++){let Uv=Ge[an];Ut.update(Uv,Sn),Ut.bind(Uv,Sn)}}return Sn}function bE(T,I){T.ambientLightColor.needsUpdate=I,T.lightProbe.needsUpdate=I,T.sunLights.needsUpdate=I,T.sunLightShadows.needsUpdate=I,T.directionalLights.needsUpdate=I,T.directionalLightShadows.needsUpdate=I,T.pointLights.needsUpdate=I,T.pointLightShadows.needsUpdate=I,T.spotLights.needsUpdate=I,T.spotLightShadows.needsUpdate=I,T.rectAreaLights.needsUpdate=I,T.hemisphereLights.needsUpdate=I}function SE(T){return T.isMeshLambertMaterial||T.isMeshToonMaterial||T.isMeshPhongMaterial||T.isMeshStandardMaterial||T.isShadowMaterial||T.isShaderMaterial&&T.lights===!0}this.getActiveCubeFace=function(){return Y},this.getActiveMipmapLevel=function(){return k},this.getRenderTarget=function(){return st},this.setRenderTargetTextures=function(T,I,X){let B=Mt.get(T);B.__autoAllocateDepthBuffer=T.resolveDepthBuffer===!1,B.__autoAllocateDepthBuffer===!1&&(B.__useRenderToTexture=!1),Mt.get(T.texture).__webglTexture=I,Mt.get(T.depthTexture).__webglTexture=B.__autoAllocateDepthBuffer?void 0:X,B.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(T,I){let X=Mt.get(T);X.__webglFramebuffer=I,X.__useDefaultFramebuffer=I===void 0},this.setRenderTarget=function(T,I=0,X=0){st=T,Y=I,k=X;let B=null,z=!1,mt=!1;if(T){let dt=Mt.get(T);if(dt.__useDefaultFramebuffer!==void 0){at.bindFramebuffer(P.FRAMEBUFFER,dt.__webglFramebuffer),nt.copy(T.viewport),St.copy(T.scissor),Ft=T.scissorTest,at.viewport(nt),at.scissor(St),at.setScissorTest(Ft),q=-1;return}else if(dt.__webglFramebuffer===void 0)Lt.setupRenderTarget(T);else if(dt.__hasExternalTextures)Lt.rebindTextures(T,Mt.get(T.texture).__webglTexture,Mt.get(T.depthTexture).__webglTexture);else if(T.depthBuffer){let Xt=T.depthTexture;if(dt.__boundDepthTexture!==Xt){if(Xt!==null&&Mt.has(Xt)&&(T.width!==Xt.image.width||T.height!==Xt.image.height))throw new Error("THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.");Lt.setupDepthRenderbuffer(T)}}let yt=T.texture;(yt.isData3DTexture||yt.isDataArrayTexture||yt.isCompressedArrayTexture)&&(mt=!0);let Ct=Mt.get(T).__webglFramebuffer;T.isWebGLCubeRenderTarget?(Array.isArray(Ct[I])?B=Ct[I][X]:B=Ct[I],z=!0):T.samples>0&&Lt.useMultisampledRTT(T)===!1?B=Mt.get(T).__webglMultisampledFramebuffer:Array.isArray(Ct)?B=Ct[X]:B=Ct,nt.copy(T.viewport),St.copy(T.scissor),Ft=T.scissorTest}else nt.copy(Nt).multiplyScalar(gt).floor(),St.copy(Qt).multiplyScalar(gt).floor(),Ft=vt;if(X!==0&&(B=H),at.bindFramebuffer(P.FRAMEBUFFER,B)&&at.drawBuffers(T,B),at.viewport(nt),at.scissor(St),at.setScissorTest(Ft),z){let dt=Mt.get(T.texture);P.framebufferTexture2D(P.FRAMEBUFFER,P.COLOR_ATTACHMENT0,P.TEXTURE_CUBE_MAP_POSITIVE_X+I,dt.__webglTexture,X)}else if(mt){let dt=I;for(let yt=0;yt<T.textures.length;yt++){let Ct=Mt.get(T.textures[yt]);P.framebufferTextureLayer(P.FRAMEBUFFER,P.COLOR_ATTACHMENT0+yt,Ct.__webglTexture,X,dt)}}else if(T!==null&&X!==0){let dt=Mt.get(T.texture);P.framebufferTexture2D(P.FRAMEBUFFER,P.COLOR_ATTACHMENT0,P.TEXTURE_2D,dt.__webglTexture,X)}q=-1};function Lv(T){let I=Mt.get(T);return(I.__readFormat!==T.format||I.__readType!==T.type)&&(I.__readFormat=T.format,I.__readType=T.type,I.__formatReadable=Ot.textureFormatReadable(T.format),I.__typeReadable=Ot.textureTypeReadable(T.type)),I}this.readRenderTargetPixels=function(T,I,X,B,z,mt,Et,dt=0){if(!(T&&T.isWebGLRenderTarget)){Gt("WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let yt=Mt.get(T).__webglFramebuffer;if(T.isWebGLCubeRenderTarget&&Et!==void 0&&(yt=yt[Et],Array.isArray(yt)&&(yt=yt[0])),yt){at.bindFramebuffer(P.FRAMEBUFFER,yt);try{let Ct=T.textures[dt],Xt=Ct.format,ie=Ct.type;T.textures.length>1&&P.readBuffer(P.COLOR_ATTACHMENT0+dt);let Tt=Lv(Ct);if(Tt.__formatReadable===!1){Gt("WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(Tt.__typeReadable===!1){Gt("WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}I>=0&&I<=T.width-B&&X>=0&&X<=T.height-z&&P.readPixels(I,X,B,z,ot.convert(Xt),ot.convert(ie),mt)}finally{let Ct=st!==null?Mt.get(st).__webglFramebuffer:null;at.bindFramebuffer(P.FRAMEBUFFER,Ct)}}},this.readRenderTargetPixelsAsync=async function(T,I,X,B,z,mt,Et,dt=0){if(!(T&&T.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let yt=Mt.get(T).__webglFramebuffer;if(T.isWebGLCubeRenderTarget&&Et!==void 0&&(yt=yt[Et],Array.isArray(yt)&&(yt=yt[0])),yt)if(I>=0&&I<=T.width-B&&X>=0&&X<=T.height-z){at.bindFramebuffer(P.FRAMEBUFFER,yt);let Ct=T.textures[dt],Xt=Ct.format,ie=Ct.type;T.textures.length>1&&P.readBuffer(P.COLOR_ATTACHMENT0+dt);let Tt=Lv(Ct);if(Tt.__formatReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(Tt.__typeReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");let se=P.createBuffer();P.bindBuffer(P.PIXEL_PACK_BUFFER,se),P.bufferData(P.PIXEL_PACK_BUFFER,mt.byteLength,P.STREAM_READ),P.readPixels(I,X,B,z,ot.convert(Xt),ot.convert(ie),0),P.bindBuffer(P.PIXEL_PACK_BUFFER,null);let Ye=st!==null?Mt.get(st).__webglFramebuffer:null;at.bindFramebuffer(P.FRAMEBUFFER,Ye);let Ce=P.fenceSync(P.SYNC_GPU_COMMANDS_COMPLETE,0);return P.flush(),await y1(P,Ce,4),P.bindBuffer(P.PIXEL_PACK_BUFFER,se),P.getBufferSubData(P.PIXEL_PACK_BUFFER,0,mt),P.bindBuffer(P.PIXEL_PACK_BUFFER,null),P.deleteBuffer(se),P.deleteSync(Ce),mt}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(T,I=null,X=0){let B=Math.pow(2,-X),z=Math.floor(T.image.width*B),mt=Math.floor(T.image.height*B),Et=I!==null?I.x:0,dt=I!==null?I.y:0;Lt.setTexture2D(T,0),P.copyTexSubImage2D(P.TEXTURE_2D,X,0,0,Et,dt,z,mt),at.unbindTexture()},this.copyTextureToTexture=function(T,I,X=null,B=null,z=0,mt=0){let Et,dt,yt,Ct,Xt,ie,Tt,se,Ye,Ce=T.isCompressedTexture?T.mipmaps[mt]:T.image;if(X!==null)Et=X.max.x-X.min.x,dt=X.max.y-X.min.y,yt=X.isBox3?X.max.z-X.min.z:1,Ct=X.min.x,Xt=X.min.y,ie=X.isBox3?X.min.z:0;else{let ce=Math.pow(2,-z);Et=Math.floor(Ce.width*ce),dt=Math.floor(Ce.height*ce),T.isDataArrayTexture?yt=Ce.depth:T.isData3DTexture?yt=Math.floor(Ce.depth*ce):yt=1,Ct=0,Xt=0,ie=0}B!==null?(Tt=B.x,se=B.y,Ye=B.z):(Tt=0,se=0,Ye=0);let Te=ot.convert(I.format),bn=ot.convert(I.type),wt;I.isData3DTexture?(Lt.setTexture3D(I,0),wt=P.TEXTURE_3D):I.isDataArrayTexture||I.isCompressedArrayTexture?(Lt.setTexture2DArray(I,0),wt=P.TEXTURE_2D_ARRAY):(Lt.setTexture2D(I,0),wt=P.TEXTURE_2D),at.activeTexture(P.TEXTURE0),at.pixelStorei(P.UNPACK_FLIP_Y_WEBGL,I.flipY),at.pixelStorei(P.UNPACK_PREMULTIPLY_ALPHA_WEBGL,I.premultiplyAlpha),at.pixelStorei(P.UNPACK_ALIGNMENT,I.unpackAlignment);let On=at.getParameter(P.UNPACK_ROW_LENGTH),he=at.getParameter(P.UNPACK_IMAGE_HEIGHT),Ja=at.getParameter(P.UNPACK_SKIP_PIXELS),Sn=at.getParameter(P.UNPACK_SKIP_ROWS),su=at.getParameter(P.UNPACK_SKIP_IMAGES);at.pixelStorei(P.UNPACK_ROW_LENGTH,Ce.width),at.pixelStorei(P.UNPACK_IMAGE_HEIGHT,Ce.height),at.pixelStorei(P.UNPACK_SKIP_PIXELS,Ct),at.pixelStorei(P.UNPACK_SKIP_ROWS,Xt),at.pixelStorei(P.UNPACK_SKIP_IMAGES,ie);let na=T.isDataArrayTexture||T.isData3DTexture,Qa=I.isDataArrayTexture||I.isData3DTexture;if(T.isDepthTexture){let ce=Mt.get(T),dn=Mt.get(I),Oi=Mt.get(ce.__renderTarget),Ge=Mt.get(dn.__renderTarget);at.bindFramebuffer(P.READ_FRAMEBUFFER,Oi.__webglFramebuffer),at.bindFramebuffer(P.DRAW_FRAMEBUFFER,Ge.__webglFramebuffer);for(let an=0;an<yt;an++)na&&(P.framebufferTextureLayer(P.READ_FRAMEBUFFER,P.COLOR_ATTACHMENT0,Mt.get(T).__webglTexture,z,ie+an),P.framebufferTextureLayer(P.DRAW_FRAMEBUFFER,P.COLOR_ATTACHMENT0,Mt.get(I).__webglTexture,mt,Ye+an)),P.blitFramebuffer(Ct,Xt,Ct+Et,Xt+dt,Tt,se,Tt+Et,se+dt,P.DEPTH_BUFFER_BIT,P.NEAREST);at.bindFramebuffer(P.READ_FRAMEBUFFER,null),at.bindFramebuffer(P.DRAW_FRAMEBUFFER,null)}else if(z!==0||T.isRenderTargetTexture||Mt.has(T)){let ce=Mt.get(T),dn=Mt.get(I);at.bindFramebuffer(P.READ_FRAMEBUFFER,U),at.bindFramebuffer(P.DRAW_FRAMEBUFFER,W);for(let Oi=0;Oi<yt;Oi++)na?P.framebufferTextureLayer(P.READ_FRAMEBUFFER,P.COLOR_ATTACHMENT0,ce.__webglTexture,z,ie+Oi):P.framebufferTexture2D(P.READ_FRAMEBUFFER,P.COLOR_ATTACHMENT0,P.TEXTURE_2D,ce.__webglTexture,z),Qa?P.framebufferTextureLayer(P.DRAW_FRAMEBUFFER,P.COLOR_ATTACHMENT0,dn.__webglTexture,mt,Ye+Oi):P.framebufferTexture2D(P.DRAW_FRAMEBUFFER,P.COLOR_ATTACHMENT0,P.TEXTURE_2D,dn.__webglTexture,mt),z!==0?P.blitFramebuffer(Ct,Xt,Ct+Et,Xt+dt,Tt,se,Tt+Et,se+dt,P.COLOR_BUFFER_BIT,P.NEAREST):Qa?P.copyTexSubImage3D(wt,mt,Tt,se,Ye+Oi,Ct,Xt,Et,dt):P.copyTexSubImage2D(wt,mt,Tt,se,Ct,Xt,Et,dt);at.bindFramebuffer(P.READ_FRAMEBUFFER,null),at.bindFramebuffer(P.DRAW_FRAMEBUFFER,null)}else Qa?T.isDataTexture||T.isData3DTexture?P.texSubImage3D(wt,mt,Tt,se,Ye,Et,dt,yt,Te,bn,Ce.data):I.isCompressedArrayTexture?P.compressedTexSubImage3D(wt,mt,Tt,se,Ye,Et,dt,yt,Te,Ce.data):P.texSubImage3D(wt,mt,Tt,se,Ye,Et,dt,yt,Te,bn,Ce):T.isDataTexture?P.texSubImage2D(P.TEXTURE_2D,mt,Tt,se,Et,dt,Te,bn,Ce.data):T.isCompressedTexture?P.compressedTexSubImage2D(P.TEXTURE_2D,mt,Tt,se,Ce.width,Ce.height,Te,Ce.data):P.texSubImage2D(P.TEXTURE_2D,mt,Tt,se,Et,dt,Te,bn,Ce);at.pixelStorei(P.UNPACK_ROW_LENGTH,On),at.pixelStorei(P.UNPACK_IMAGE_HEIGHT,he),at.pixelStorei(P.UNPACK_SKIP_PIXELS,Ja),at.pixelStorei(P.UNPACK_SKIP_ROWS,Sn),at.pixelStorei(P.UNPACK_SKIP_IMAGES,su),mt===0&&I.generateMipmaps===!0&&I.mipmapsAutoUpdate===!0&&P.generateMipmap(wt),at.unbindTexture()},this.initRenderTarget=function(T){Mt.get(T).__webglFramebuffer===void 0&&Lt.setupRenderTarget(T)},this.initTexture=function(T){T.isCubeTexture?Lt.setTextureCube(T,0):T.isData3DTexture?Lt.setTexture3D(T,0):T.isDataArrayTexture||T.isCompressedArrayTexture?Lt.setTexture2DArray(T,0):Lt.setTexture2D(T,0),at.unbindTexture()},this.resetState=function(){Y=0,k=0,st=null,at.reset(),ht.reset()},typeof __THREE_DEVTOOLS__!="undefined"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return Di}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(t){this._outputColorSpace=t;let n=this.getContext();n.drawingBufferColorSpace=re._getDrawingBufferColorSpace(t),n.unpackColorSpace=re._getUnpackColorSpace()}}});function UD(){let e=document.createElement("canvas");e.width=512,e.height=280;let t=e.getContext("2d");t&&(t.fillStyle="#FFFFFF",t.fillRect(0,0,512,280),t.fillStyle="#F1F5F9",t.fillRect(16,16,480,248),t.fillStyle="#1E293B",t.font="bold 20px sans-serif",t.fillText("LIVE WORKPLACE SIMULATION",34,52),[{h:110,col:"#6366F1"},{h:150,col:"#3B82F6"},{h:85,col:"#F59E0B"},{h:135,col:"#10B981"},{h:165,col:"#EC4899"}].forEach((s,a)=>{t.fillStyle=s.col,t.fillRect(46+a*54,224-s.h,34,s.h)}),t.strokeStyle="#E2E8F0",t.lineWidth=18,t.beginPath(),t.arc(405,148,52,0,Math.PI*2),t.stroke(),t.strokeStyle="#6366F1",t.beginPath(),t.arc(405,148,52,-Math.PI/2,Math.PI*.9),t.stroke());let n=new sl(e);return n.needsUpdate=!0,n}function OD(){let e=document.createElement("canvas");e.width=512,e.height=512;let t=e.getContext("2d");if(t){t.fillStyle="#F6F8FC",t.fillRect(0,0,512,512),t.strokeStyle="#E6ECF5",t.lineWidth=2;for(let i=0;i<=512;i+=64)t.beginPath(),t.moveTo(i,0),t.lineTo(i,512),t.stroke(),t.beginPath(),t.moveTo(0,i),t.lineTo(512,i),t.stroke()}let n=new sl(e);return n.wrapS=Cr,n.wrapT=Cr,n.repeat.set(3,3),n}function te(e,t=.55){return new Js({color:e,roughness:t,metalness:.05})}function Bd(e,t,n){return new Dt(new Uc(e,t,5,12),n)}function rE(e,t,n,i,s=0){let a=new Gn,r=new Dt(new ye(e,.1,t),te("#FFFFFF",.4));r.position.y=.85,r.castShadow=!0,r.receiveShadow=!0,a.add(r);let o=te("#CBD5E1",.5),l=e/2-.12,c=t/2-.12;for(let[f,p]of[[-l,-c],[l,-c],[-l,c],[l,c]]){let h=new Dt(new Xn(.045,.04,.82,12),o);h.position.set(f,.41,p),h.castShadow=!0,a.add(h)}return a.position.set(n,.25,i),a.rotation.y=s,a}function oE(e,t,n,i=0,s="#6366F1"){let a=new Gn,r=new Dt(new ye(.95,.56,.05),te("#E2E8F0",.35));r.position.y=.38,r.castShadow=!0,a.add(r);let o=new Dt(new Ks(.86,.47),new Js({color:s,emissive:s,emissiveIntensity:.25,roughness:.25}));o.position.set(0,.38,.028),a.add(o);let l=new Dt(new ye(.12,.18,.08),te("#CBD5E1",.4));l.position.set(0,.09,-.02),a.add(l);let c=new Dt(new ye(.32,.03,.2),te("#CBD5E1",.4));return c.position.set(0,.015,0),a.add(c),a.position.set(e,t,n),a.rotation.y=i,a}function zd(e,t,n=1){let i=new Gn,s=new Dt(new Xn(.24,.18,.38,16),te("#FFFFFF",.45));s.position.y=.19,s.castShadow=!0,i.add(s);let a=new Dt(new Xn(.21,.21,.04,16),te("#78350F",.9));a.position.y=.37,i.add(a);let r=te("#22C55E",.55),o=te("#16A34A",.55),l=[[0,.62,0,.26,!1],[-.16,.54,.1,.18,!0],[.18,.56,-.08,.19,!1],[.04,.78,.06,.17,!0]];for(let[c,f,p,h,d]of l){let _=new Dt(new _i(h,16,16),d?o:r);_.position.set(c,f,p),_.castShadow=!0,i.add(_)}return i.position.set(e,.25,t),i.scale.setScalar(n),i}function yv(e,t,n=0){let i=new Gn,s=new Dt(new ye(.54,.1,.5),te("#E2E8F0",.6));s.position.y=.5,s.castShadow=!0,i.add(s);let a=new Dt(new ye(.52,.52,.1),te("#CBD5E1",.6));a.position.set(0,.78,-.22),a.castShadow=!0,i.add(a);let r=new Dt(new Xn(.05,.05,.45,10),te("#94A3B8",.4));r.position.y=.24,i.add(r);let o=new Dt(new Xn(.28,.28,.05,16),te("#94A3B8",.4));return o.position.y=.025,i.add(o),i.position.set(e,.25,t),i.rotation.y=n,i}function eu(e,t){let n=ta[e],i=new Gn;i.userData={agentKey:e};let s=new Js({color:"#94A3B8",emissive:"#94A3B8",emissiveIntensity:.35,roughness:.35}),a=new Dt(new al(.55,.04,12,32),s);a.rotation.x=Math.PI/2,a.position.y=.03,i.add(a);let r=new Gn,o=t.seated?.46:0;r.position.y=o;let c=te({scenario_director:"#C98762",manager_agent:"#8F5D48",teammate_agent:"#E2B394",client_agent:"#A86F54",evaluator_agent:"#D49A76"}[e],.62),f=te(n.color,.52),p=te(n.hair,.55),h=te(e==="client_agent"?"#253347":"#303a4a",.72);if(t.seated)for(let M of[-.12,.12]){let N=Bd(.075,.2,h);N.rotation.x=Math.PI/2,N.position.set(M,.02,.18),N.castShadow=!0,r.add(N);let R=Bd(.065,.17,h);R.position.set(M,-.2,.35),R.castShadow=!0,r.add(R);let D=new Dt(new ye(.13,.08,.22),te("#222b39",.8));D.position.set(M,-.33,.4),D.castShadow=!0,r.add(D)}else for(let M of[-.11,.11]){let N=Bd(.075,.28,h);N.position.set(M,.24,0),N.castShadow=!0,r.add(N);let R=new Dt(new ye(.14,.09,.24),te("#222b39",.8));R.position.set(M,.045,.055),R.castShadow=!0,r.add(R)}let d=t.seated?.32:.68,_=Bd(.22,.18,f);_.position.y=d,_.castShadow=!0,r.add(_);let b=d+.48,g=new Dt(new _i(.25,24,24),c);g.position.y=b,g.castShadow=!0,r.add(g);let u=new Dt(new Xn(.075,.085,.13,14),c);u.position.y=d+.31,u.castShadow=!0,r.add(u);let m=new Dt(new _i(.265,20,16,0,Math.PI*2,0,Math.PI*.55),p);if(m.position.set(0,b+.03,-.02),m.rotation.x=-.25,m.castShadow=!0,r.add(m),e==="manager_agent"||e==="evaluator_agent"){let M=new Dt(new _i(.14,16,12),p);M.scale.set(1.2,.58,1),M.position.set(.12,b+.08,-.04),M.castShadow=!0,r.add(M)}else{let M=new Dt(new _i(e==="client_agent"?.16:.11,14,14),p);M.position.set(e==="client_agent"?-.08:0,b+.25,-.08),M.castShadow=!0,r.add(M)}let y=te("#0F172A",.2);for(let M of[-.085,.085]){let N=new Dt(new _i(.028,10,10),y);N.position.set(M,b+.01,.23),r.add(N)}let x=new Dt(new _i(.035,10,10),c);x.position.set(0,b-.035,.245),r.add(x);let E=new Dt(new ye(.085,.012,.012),te("#75483B",.8));if(E.position.set(0,b-.12,.236),r.add(E),t.glasses){let M=te("#1E293B",.3);for(let N of[-.085,.085]){let R=new Dt(new al(.055,.01,8,16),M);R.position.set(N,b+.01,.245),r.add(R)}}let w=new Dt(new Xn(.065,.055,.36,12),f);w.position.set(-.27,d+.04,.12),w.rotation.set(-.7,0,.2),w.castShadow=!0,r.add(w);let v=new Dt(new Xn(.065,.055,.36,12),f);v.position.set(.27,d+.04,.12),v.rotation.set(-.7,0,-.2),v.castShadow=!0,r.add(v);for(let[M,N]of[[-.34,.25],[.34,.25]]){let R=new Dt(new _i(.075,12,12),c);R.position.set(M,d-.08,N),R.castShadow=!0,r.add(R)}return r.traverse(M=>{M.userData.agentKey=e}),i.add(r),i.position.set(t.x,t.y,t.z),i.rotation.y=t.rotY,{root:i,body:r,ring:a,ringMat:s,leftArm:w,rightArm:v,baseY:o}}function lE({selected:e,onSelect:t,states:n,activeSpeakerKey:i}){let s=(0,Pe.useRef)(null),a=(0,Pe.useRef)(null),r=(0,Pe.useRef)(n),o=(0,Pe.useRef)(e),l=(0,Pe.useRef)(i),c=(0,Pe.useRef)(t);r.current=n,o.current=e,l.current=i,c.current=t;let[f,p]=(0,Pe.useState)(!0),[h,d]=(0,Pe.useState)(null),[_,b]=(0,Pe.useState)(0),g=(0,Pe.useRef)(0);return g.current=_,(0,Pe.useEffect)(()=>{let u=s.current,m=a.current;if(!u||!m)return;let y;try{y=new Id({canvas:m,antialias:!0,alpha:!0,powerPreference:"high-performance"})}catch{p(!1);return}if(!y.getContext()){p(!1);return}y.setPixelRatio(Math.min(window.devicePixelRatio||1,2)),y.shadowMap.enabled=!0,y.shadowMap.type=Wf,y.toneMapping=Gc,y.toneMappingExposure=1.08;let x=new wc;x.background=new qt("#e9eef4");let E=new Fc(16777215,12898011,1.35);x.add(E);let w=new rl(16776171,1.3);w.position.set(10,16,11),w.castShadow=!0,w.shadow.mapSize.set(1024,1024),w.shadow.camera.near=1,w.shadow.camera.far=40;let v=9;w.shadow.camera.left=-v,w.shadow.camera.right=v,w.shadow.camera.top=v,w.shadow.camera.bottom=-v,w.shadow.bias=-5e-4,x.add(w);let M=new rl(14739455,.5);M.position.set(-10,9,-8),x.add(M);let N=new Rr(-6,6,4,-4,-30,60),R=16,D=(Ot,at,le)=>{let Mt=Math.max(Ot/Math.max(at,1),.5),Lt=Math.min(5.8,Math.max(3.5,7.4/Mt));N.left=-Lt*Mt,N.right=Lt*Mt,N.top=Lt,N.bottom=-Lt,N.updateProjectionMatrix();let C=Math.PI/4+le;N.position.set(Math.cos(C)*R,12,Math.sin(C)*R),N.lookAt(0,1.15,0)},O=new Gn;x.add(O);let H=OD(),U=new Dt(new ye(10.6,.28,8.6),[te("#E2E8F0",.6),te("#E2E8F0",.6),new Js({map:H,roughness:.78,metalness:.02}),te("#CBD5E1",.7),te("#E2E8F0",.6),te("#E2E8F0",.6)]);U.position.y=.11,U.receiveShadow=!0,U.castShadow=!0,O.add(U);let W=new Dt(new ye(10.85,.12,8.85),te("#b7c1ce",.72));W.position.y=-.01,W.receiveShadow=!0,O.add(W);let Y=te("#536173",.42),k=new Oc({color:"#c5e0ed",roughness:.18,metalness:.08,transparent:!0,opacity:.24,transmission:.24,side:Ui,depthWrite:!1}),st=new Dt(new ye(10.55,1.05,.16),te("#e5e8ee",.72));st.position.set(0,.77,-4.25),st.castShadow=!0,st.receiveShadow=!0,O.add(st);let q=new Dt(new Ks(10.5,2.62),k);q.position.set(0,2.6,-4.16),O.add(q);for(let Ot of[-1,1]){let at=new Dt(new ye(.14,.92,8.45),te("#e7eaf0",.72));at.position.set(Ot*5.22,.72,0),at.castShadow=!0,at.receiveShadow=!0,O.add(at);let le=new Dt(new ye(.045,2.75,8.42),k);le.position.set(Ot*5.22,2.55,0),O.add(le);for(let Lt of[-4.12,-1.35,1.4,4.12]){let C=new Dt(new ye(.105,3.95,.105),Y);C.position.set(Ot*5.22,2.14,Lt),C.castShadow=!0,O.add(C)}let Mt=new Dt(new ye(.13,.1,8.5),Y);Mt.position.set(Ot*5.22,4.12,0),O.add(Mt)}for(let Ot of[-5.18,.45,5.18]){let at=new Dt(new ye(.11,3.95,.11),Y);at.position.set(Ot,2.14,-4.18),at.castShadow=!0,O.add(at)}let et=new Dt(new ye(10.55,.1,.13),Y);et.position.set(0,4.12,-4.18),O.add(et);let nt=new Dt(new ye(3.4,2.35,.18),te("#FFFFFF",.5));nt.position.set(-2.3,1.62,-4.02),nt.castShadow=!0,nt.receiveShadow=!0,O.add(nt);let St=new Dt(new ye(2.75,1.5,.1),te("#1E293B",.35));St.position.set(-2.3,1.62,-3.91),O.add(St);let Ft=new Dt(new Ks(2.55,1.32),new il({map:UD()}));Ft.position.set(-2.3,1.62,-3.85),O.add(Ft),O.add(rE(2.5,1.25,-.3,-1.9,.1)),O.add(oE(-.4,1.15,-1.95,.08,"#6366F1")),O.add(yv(-.3,-1.1,Math.PI)),O.add(rE(2.5,1.25,1.9,-.5,-.35)),O.add(oE(1.95,1.15,-.58,-.35,"#3B82F6")),O.add(yv(1.7,.25,Math.PI-.35));let K=new Dt(new ye(2.1,.42,.95),te("#E2E8F0",.72));K.position.set(3.4,.46,1.65),K.rotation.y=-.8,K.castShadow=!0,K.receiveShadow=!0,O.add(K);let pt=new Dt(new ye(2.1,.65,.24),te("#CBD5E1",.72));pt.position.set(3.68,.75,1.92),pt.rotation.y=-.8,pt.castShadow=!0,O.add(pt);let bt=new Dt(new Xn(.5,.5,.35,24),te("#FFFFFF",.45));bt.position.set(2.2,.42,2.35),bt.castShadow=!0,O.add(bt);let Rt=new Dt(new Xn(.95,.95,.1,32),te("#FFFFFF",.42));Rt.position.set(-2.55,.96,.7),Rt.castShadow=!0,Rt.receiveShadow=!0,O.add(Rt);let gt=new Dt(new Xn(.12,.22,.72,16),te("#CBD5E1",.5));gt.position.set(-2.55,.6,.7),O.add(gt);let Bt=new Dt(new _i(.11,14,14),te("#1E293B",.3));Bt.position.set(-2.55,1.09,.7),O.add(Bt),O.add(yv(-2.6,1.75,Math.PI)),O.add(zd(-4.35,-3.15,1.15)),O.add(zd(4.2,-2.9,1)),O.add(zd(-4.2,3.25,.95)),O.add(zd(.4,3.3,.9));let Se={scenario_director:eu("scenario_director",tu.scenario_director),manager_agent:eu("manager_agent",tu.manager_agent),teammate_agent:eu("teammate_agent",tu.teammate_agent),client_agent:eu("client_agent",tu.client_agent),evaluator_agent:eu("evaluator_agent",tu.evaluator_agent)};for(let Ot of xs)O.add(Se[Ot].root);let Nt=u.clientWidth||720,Qt=u.clientHeight||400;y.setSize(Nt,Qt,!1),D(Nt,Qt,g.current);let vt=new ResizeObserver(()=>{u&&(Nt=u.clientWidth||720,Qt=u.clientHeight||400,y.setSize(Nt,Qt,!1),D(Nt,Qt,Nn))});vt.observe(u);let At=new zc,Zt=new $t,Ue=null,fn=0,Me=!1,Nn=0,We=(Ot,at)=>{var C;let le=m.getBoundingClientRect();Zt.x=(Ot-le.left)/le.width*2-1,Zt.y=-((at-le.top)/le.height)*2+1,At.setFromCamera(Zt,N);let Mt=xs.map(S=>Se[S].root),Lt=At.intersectObjects(Mt,!0);if(Lt.length>0){let S=(C=Lt[0].object.userData)==null?void 0:C.agentKey;return S!=null?S:null}return null},Dn=Ot=>{Ue=Ot.clientX,fn=g.current,Me=!1},Ln=Ot=>{if(Ue!==null){let le=Ot.clientX-Ue;Math.abs(le)>4&&(Me=!0);let Mt=Math.max(-.55,Math.min(.55,fn+le*.004));b(Mt);return}let at=We(Ot.clientX,Ot.clientY);d(at)},Un=Ot=>{if(Ue!==null&&!Me){let at=We(Ot.clientX,Ot.clientY);at&&c.current(at)}Ue=null};m.addEventListener("pointerdown",Dn),window.addEventListener("pointermove",Ln),window.addEventListener("pointerup",Un);let P=0,qn=performance.now(),Ee=()=>{var Lt,C;P=requestAnimationFrame(Ee);let Ot=(performance.now()-qn)*.001;Nn+=(g.current-Nn)*.12,D(Nt,Qt,Nn);let at=r.current,le=o.current,Mt=l.current;for(let S=0;S<xs.length;S++){let F=xs[S],it=Se[F],j=(C=(Lt=at[F])==null?void 0:Lt.state)!=null?C:"not in use",lt=le===F,ct=Mt===F||j==="waiting for the candidate",J=j==="generating"||j==="thinking",Q=nu[j];it.ringMat.color.set(Q),it.ringMat.emissive.set(Q),it.ringMat.emissiveIntensity=lt||ct?.85:J?.45+.35*Math.sin(Ot*4):.25;let ut=lt?1.18:ct?1.06+.06*Math.sin(Ot*3.5):1;it.ring.scale.setScalar(ut);let L=J?Math.sin(Ot*6+S)*.06:ct?Math.sin(Ot*3.2+S)*.045:Math.sin(Ot*1.5+S*1.2)*.015;it.body.position.y=it.baseY+L,it.leftArm.rotation.x=J?-.7+Math.sin(Ot*10+S)*.2:-.7,it.rightArm.rotation.x=J?-.7-Math.sin(Ot*10+S)*.2:-.7,it.body.rotation.y=ct?Math.sin(Ot*1.8)*.14:0}y.render(x,N)};return Ee(),()=>{cancelAnimationFrame(P),vt.disconnect(),m.removeEventListener("pointerdown",Dn),window.removeEventListener("pointermove",Ln),window.removeEventListener("pointerup",Un),y.dispose()}},[]),Pe.default.createElement("div",{className:"wo-office-visual",role:"region","aria-label":"Interactive 3D virtual office"},Pe.default.createElement("div",{ref:s,className:`wo-office-3d ${h?"hovering":""}`},Pe.default.createElement("canvas",{ref:a,className:"wo-3d-canvas","aria-label":"Open glass office with five AI colleagues"}),!f&&Pe.default.createElement("div",{className:"wo-3d-fallback","aria-hidden":"true"},"3D view unavailable")),Pe.default.createElement("div",{className:"wo-agent-rail",role:"group","aria-label":"Select a workplace agent"},xs.map(u=>{var x,E;let m=ta[u],y=(E=(x=n[u])==null?void 0:x.state)!=null?E:"not in use";return Pe.default.createElement("button",{key:u,type:"button",className:`wo-agent-stop${e===u?" active":""}${i===u?" speaking":""}`,onClick:()=>t(u),"aria-pressed":e===u},Pe.default.createElement("i",{className:"wo-dot",style:{background:nu[y]}}),Pe.default.createElement("span",null,m.short))}),Pe.default.createElement("span",{className:"wo-3d-hint"},"Drag to look around"),Math.abs(_)>.02&&Pe.default.createElement("button",{type:"button",className:"wo-3d-reset",onClick:()=>b(0)},"Reset view")))}var Pe,xs,ta,nu,tu,cE=bs(()=>{"use strict";Pe=Ir(ia());aE();xs=["scenario_director","manager_agent","teammate_agent","client_agent","evaluator_agent"],ta={scenario_director:{label:"Scenario Director",short:"Director",room:"Simulation Lounge",role:"Designs the scenario & conversation plan",color:"#EC4899",hair:"#F472B6",icon:"SD"},manager_agent:{label:"Manager Agent",short:"Manager",room:"Manager Office",role:"Assigns tasks, challenges decisions",color:"#F59E0B",hair:"#D97706",icon:"MA"},teammate_agent:{label:"Teammate Agent",short:"Teammate",room:"Team Workspace",role:"Raises dependencies, negotiates deadlines",color:"#3B82F6",hair:"#2563EB",icon:"TA"},client_agent:{label:"Client Agent",short:"Client",room:"Client Room",role:"Demands commitments, escalates concerns",color:"#FB7185",hair:"#E11D48",icon:"CA"},evaluator_agent:{label:"Evaluator Agent",short:"Evaluator",room:"Evaluator Room",role:"Independent scoring of your work",color:"#10B981",hair:"#059669",icon:"EA"}},nu={"not in use":"#94A3B8",thinking:"#64748B",generating:"#6366F1","waiting for the candidate":"#F59E0B",completed:"#10B981",failed:"#EF4444"},tu={scenario_director:{x:-2.4,y:.25,z:-2.3,rotY:Math.PI,seated:!1},manager_agent:{x:-.3,y:.25,z:-1.1,rotY:Math.PI+.2,seated:!0,glasses:!0},teammate_agent:{x:1.7,y:.25,z:.25,rotY:Math.PI-.35,seated:!0},client_agent:{x:3.45,y:.25,z:1.55,rotY:-.8,seated:!0},evaluator_agent:{x:-2.6,y:.25,z:1.75,rotY:Math.PI+.7,seated:!0,glasses:!0}}});function ID(e,t,n,i,s,a){if(!t)return{state:"not in use",note:"Ready in lounge \u2014 start a simulation to begin."};if(t.mode==="demo")return s&&e===`${s}_agent`?{state:"waiting for the candidate",note:"Demo script message awaiting your reply."}:t.report&&e==="evaluator_agent"?{state:"completed",note:"Rule-based evaluation report generated (Demo Mode)."}:{state:"not in use",note:"Demo Mode uses fixed script & rule-based scoring (no LLM calls)."};if(!n)return{state:"not in use",note:"No AI session status loaded yet."};let r=n.agents[e];if(!r)return{state:"not in use",note:"No calls recorded in this session."};if(i&&a){if(e===a)return{state:"generating",note:e==="evaluator_agent"?"Evaluating responses\u2026":"Generating a response\u2026"}}else if(i&&e!=="scenario_director")return{state:"generating",note:"Generating a response\u2026"};return r.status==="FAILED"?{state:"failed",note:r.last_error||"Last call failed."}:s&&e===`${s}_agent`?{state:"waiting for the candidate",note:"Message sent \u2014 waiting for your reply."}:r.calls>0?{state:r.last_call_status==="ok"?"completed":"failed",note:r.last_call_status==="ok"?`Last call ok (${r.last_latency_ms} ms, ${r.last_model}).`:r.last_error||"Last call failed."}:{state:"thinking",note:"No calls in this session yet."}}function uE({sessions:e,currentSid:t,onOpenSession:n,onNew:i,onHistory:s,status:a,selectedAgent:r,onSelectAgent:o}){let l=a?Object.values(a.agents).filter(c=>c.calls>0&&c.status!=="FAILED").length:0;return V.default.createElement("aside",{className:"wo-sidebar","aria-label":"WorkPilot navigation"},V.default.createElement("div",{className:"wo-logo"},V.default.createElement("span",{className:"wo-logo-mark"},"W")," WORKSPACE"),V.default.createElement("div",{className:"wo-lounge-card",onClick:()=>o==null?void 0:o("scenario_director"),role:"button",tabIndex:0,onKeyUp:c=>{(c.key==="Enter"||c.key===" ")&&(o==null||o("scenario_director"))}},V.default.createElement("span",{className:"wo-lounge-ico","aria-hidden":"true"},"L"),V.default.createElement("div",null,V.default.createElement("strong",null,"Lounge"),V.default.createElement("div",{className:"wo-lounge-sub"},"5 agents \xB7 ",l," active in session"))),V.default.createElement("nav",{className:"wo-nav"},V.default.createElement("button",{className:"wo-nav-primary",onClick:i},"\uFF0B New simulation"),V.default.createElement("button",{onClick:s},V.default.createElement("span",{className:"nav-glyph","aria-hidden":"true"},"\u2197")," Performance history")),V.default.createElement("div",{className:"wo-section-label"},"ROOM LIST ",V.default.createElement("span",{className:"wo-count"},xs.length)),V.default.createElement("ul",{className:"wo-rooms"},xs.map(c=>{let f=a==null?void 0:a.agents[c],p=ta[c],h=f?f.status==="FAILED"?"#EF4444":f.calls>0?"#10B981":"#94A3B8":"#94A3B8",d=f&&f.calls>0&&f.status!=="FAILED"||r===c;return V.default.createElement("li",{key:c,className:d?"active":""},V.default.createElement("button",{type:"button",className:"wo-room-btn",onClick:()=>o==null?void 0:o(c)},V.default.createElement("span",{className:"wo-room-left"},V.default.createElement("span",{className:"wo-room-ico",style:{background:`${p.color}18`,color:p.color}},p.icon),V.default.createElement("span",{className:"wo-room-name"},p.room)),V.default.createElement("span",{className:"wo-room-meta"},V.default.createElement("i",{className:"wo-dot",style:{background:h}}),f?f.calls>0?`${f.calls} call${f.calls>1?"s":""}`:"idle":"ready")))})),V.default.createElement("div",{className:"wo-agents-count"},l," agent",l===1?"":"s"," active in this session"),V.default.createElement("div",{className:"wo-section-label"},"CURRENT SIMULATIONS"),V.default.createElement("ul",{className:"wo-simlist"},e.length===0&&V.default.createElement("li",{className:"wo-empty"},"No sessions yet"),e.slice(0,8).map(c=>V.default.createElement("li",{key:c.id,className:c.id===t?"current":""},V.default.createElement("button",{onClick:()=>n(c.id)},V.default.createElement("span",{className:"wo-sim-mode"},c.mode==="ai"?"AI":"DEMO"),V.default.createElement("span",{className:"wo-sim-stage"},c.stage),c.overall!=null&&V.default.createElement("span",{className:"wo-sim-score"},c.overall,"/5"))))))}function bv({selected:e,onSelect:t,states:n,activeSpeakerKey:i,session:s}){var o,l,c;let a=e?ta[e]:ta.scenario_director,r=e!=null?e:"scenario_director";return V.default.createElement("div",{className:"wo-office"},V.default.createElement("div",{className:"wo-office-header"},V.default.createElement("div",null,V.default.createElement("strong",null,s!=null&&s.blueprint?s.blueprint.scenario_title:a.room),V.default.createElement("div",{className:"wo-office-sub"},"5 agents \xB7 ",s?`${s.answered}/${(o=s.total)!=null?o:5} turns`:"Select any agent or start a simulation")),V.default.createElement("div",{className:"wo-live-pill"},V.default.createElement("i",{className:"wo-dot",style:{background:(s==null?void 0:s.mode)==="ai"?"#10B981":s?"#F59E0B":"#94A3B8"}}),s?s.mode==="ai"?"AI live":"Demo Mode":"Lounge")),V.default.createElement(lE,{selected:e,onSelect:t,states:n,activeSpeakerKey:i!=null?i:null}),V.default.createElement("div",{className:"wo-office-caption"},V.default.createElement("strong",null,ta[r].label)," \u2014 ",(l=n[r])==null?void 0:l.state," \xB7 ",(c=n[r])==null?void 0:c.note))}function hE({session:e,status:t,traces:n,states:i,selected:s,onSelect:a,generating:r,events:o,currentEvent:l,onRetry:c,onFocusReply:f}){var y,x,E,w,v,M;let[p,h]=(0,V.useState)("inspector"),d=s!=null?s:"scenario_director",_=ta[d],b=t==null?void 0:t.agents[d],g=(x=(y=i[d])==null?void 0:y.state)!=null?x:"not in use",u=(0,V.useMemo)(()=>{var R;let N={};for(let D of(R=e==null?void 0:e.responses)!=null?R:[])N[D.event_id]=D.text;return N},[e==null?void 0:e.responses]),m=(0,V.useMemo)(()=>{var O,H;let N=[];if(!e)return N.push({title:"Simulation not started",detail:"Choose AI Simulation or Demo Mode in the center panel.",done:!1,active:!0}),N;N.push({title:e.mode==="ai"?"Scenario Director generated scenario":"Demo scenario loaded",detail:((O=e.briefing)==null?void 0:O.scenario)||"Workplace challenge",done:!0,active:!1});let R=e.answered||0,D=(H=e.total)!=null?H:o.length;return N.push({title:"Stakeholder conversations",detail:`${R} of ${D} messages answered`,done:R>=D&&D>0,active:R<D}),N.push({title:"Recovery plan & sandbox check",detail:e.luxor_result?`${e.luxor_result.validation.passed?"Passed":"Findings found"} (${e.luxor_result.execution.verified?"Luxor Sandbox live":"local fallback"})`:"Waiting for plan submission",done:!!e.luxor_result,active:R>=D&&!e.luxor_result}),N.push({title:e.mode==="ai"?"Evaluator Agent assessment":"Rule-based performance report",detail:e.report?"Final performance report generated":"Runs after sandbox validation",done:!!e.report,active:!!e.luxor_result&&!e.report}),N},[e,o.length]);return V.default.createElement("aside",{className:"wo-inspector","aria-label":"Agent inspector"},V.default.createElement("div",{className:"wo-tabs",role:"tablist"},["inspector","output","thread"].map(N=>V.default.createElement("button",{key:N,role:"tab","aria-selected":p===N,className:p===N?"active":"",onClick:()=>h(N)},N==="inspector"?"Inspector":N==="output"?"Output":"Thread"))),p==="inspector"&&V.default.createElement("div",{className:"wo-tab-body"},V.default.createElement("div",{className:"wo-agent-picker"},xs.map(N=>V.default.createElement("button",{key:N,className:d===N?"active":"",onClick:()=>a(N)},ta[N].short))),V.default.createElement("div",{className:"wo-agent-card"},V.default.createElement("div",{className:"wo-agent-card-head"},V.default.createElement("span",{className:"wo-avatar-chip",style:{background:`${_.color}20`,color:_.color}},_.icon),V.default.createElement("div",{className:"wo-agent-card-titles"},V.default.createElement("h3",null,_.label),V.default.createElement("p",{className:"wo-agent-role"},_.role)),V.default.createElement("span",{className:"wo-status-pill",style:{borderColor:nu[g],color:nu[g]}},g==="not in use"?"READY":g.toUpperCase())),V.default.createElement("p",{className:"wo-note"},(E=i[d])==null?void 0:E.note),b?V.default.createElement("table",{className:"wo-kv"},V.default.createElement("tbody",null,V.default.createElement("tr",null,V.default.createElement("td",null,"Status"),V.default.createElement("td",null,b.status)),V.default.createElement("tr",null,V.default.createElement("td",null,"Calls (session)"),V.default.createElement("td",null,b.calls)),V.default.createElement("tr",null,V.default.createElement("td",null,"Model"),V.default.createElement("td",null,(v=b.last_model)!=null?v:(w=t==null?void 0:t.model)!=null?w:"\u2014")),V.default.createElement("tr",null,V.default.createElement("td",null,"Last latency"),V.default.createElement("td",null,b.last_latency_ms!=null?`${b.last_latency_ms} ms`:"\u2014")),V.default.createElement("tr",null,V.default.createElement("td",null,"Retries"),V.default.createElement("td",null,(M=b.last_retries)!=null?M:"\u2014")),V.default.createElement("tr",null,V.default.createElement("td",null,"Last success"),V.default.createElement("td",null,b.last_success_ts?new Date(b.last_success_ts*1e3).toLocaleTimeString():"none in this session")),b.last_error&&V.default.createElement("tr",null,V.default.createElement("td",null,"Error"),V.default.createElement("td",{className:"wo-err"},b.last_error)))):V.default.createElement("p",{className:"wo-note subtle"},"No live AI calls in this session \u2014 Demo Mode or not started."),g==="failed"&&e&&V.default.createElement("button",{className:"wo-retry",onClick:c,disabled:r},"Retry agent generation (answers are kept)")),l&&V.default.createElement("div",{className:"wo-needs-you"},V.default.createElement("div",{className:"wo-needs-head"},V.default.createElement("span",{className:"wo-needs-tag"},"NEEDS YOU"),V.default.createElement("span",null,l.speaker)),V.default.createElement("p",null,l.text.slice(0,140),l.text.length>140?"\u2026":""),V.default.createElement("div",{className:"wo-needs-actions"},V.default.createElement("button",{type:"button",className:"btn ghost small-btn",onClick:()=>h("thread")},"View thread"),f&&V.default.createElement("button",{type:"button",className:"btn primary small-btn",onClick:f},"Reply now"))),V.default.createElement("div",{className:"wo-timeline-card"},V.default.createElement("div",{className:"wo-section-label"},"WHAT IT IS ACTUALLY DOING"),V.default.createElement("ul",{className:"wo-timeline"},m.map((N,R)=>V.default.createElement("li",{key:R,className:N.done?"done":N.active?"active":""},V.default.createElement("span",{className:"wo-tl-dot"},N.done?"\u2713":N.active?"\u2022":""),V.default.createElement("div",null,V.default.createElement("strong",null,N.title),V.default.createElement("div",{className:"wo-tl-detail"},N.detail))))))),p==="output"&&V.default.createElement("div",{className:"wo-tab-body"},V.default.createElement("h4",null,"Scenario generation summary"),e!=null&&e.blueprint?V.default.createElement(PD,{bp:e.blueprint}):V.default.createElement("p",{className:"wo-note"},"No AI-generated blueprint (Demo Mode or not started)."),V.default.createElement("h4",null,"Structured conversation plan"),e!=null&&e.conv_plan?V.default.createElement("ol",{className:"wo-plan"},e.conv_plan.turns.map(N=>V.default.createElement("li",{key:N.turn},V.default.createElement("strong",null,N.stakeholder),": ",N.intent))):V.default.createElement("p",{className:"wo-note"},"Plan is generated per AI session (hidden in Demo Mode)."),V.default.createElement("h4",null,"Task results (Luxor validation)"),e!=null&&e.luxor_result?V.default.createElement("div",{className:"wo-note"},V.default.createElement("span",{className:"badge "+(e.luxor_result.execution.verified?"ok":"warn")},e.luxor_result.execution.verified?"Luxor Sandbox (live)":"Local fallback")," ",e.luxor_result.validation.passed?"Validation passed":"Validation found issues"," \u2014 ",e.luxor_result.validation.summary):V.default.createElement("p",{className:"wo-note"},"No plan submitted yet."),V.default.createElement("h4",null,"Recent agent calls"),V.default.createElement("ul",{className:"wo-traces"},n.slice(-8).reverse().map((N,R)=>V.default.createElement("li",{key:R},V.default.createElement("span",{className:N.status==="ok"?"ok":"bad"},N.status==="ok"?"OK":"FAIL")," ",N.agent," \xB7 ",N.latency_ms," ms")),n.length===0&&V.default.createElement("li",{className:"wo-note"},"No agent calls in this session yet."))),p==="thread"&&V.default.createElement("div",{className:"wo-tab-body"},V.default.createElement("h4",null,"Candidate \u2194 stakeholder thread"),V.default.createElement("ul",{className:"wo-thread"},o.slice(0,e?e.answered+1:o.length).map(N=>V.default.createElement(V.default.Fragment,{key:N.id},V.default.createElement("li",{className:"wo-thread-msg other"},V.default.createElement("strong",null,N.speaker," \xB7 ",N.channel),V.default.createElement("p",null,N.text)),u[N.id]&&V.default.createElement("li",{className:"wo-thread-msg you"},V.default.createElement("strong",null,"You (Candidate)"),V.default.createElement("p",null,u[N.id])))),o.length===0&&V.default.createElement("li",{className:"wo-note"},"The conversation has not started."))))}function PD({bp:e}){return V.default.createElement("table",{className:"wo-kv"},V.default.createElement("tbody",null,V.default.createElement("tr",null,V.default.createElement("td",null,"Scenario"),V.default.createElement("td",null,e.scenario_title)),V.default.createElement("tr",null,V.default.createElement("td",null,"Company"),V.default.createElement("td",null,e.company," (",e.industry,")")),V.default.createElement("tr",null,V.default.createElement("td",null,"Role"),V.default.createElement("td",null,e.job_role)),V.default.createElement("tr",null,V.default.createElement("td",null,"Central problem"),V.default.createElement("td",null,e.central_problem)),V.default.createElement("tr",null,V.default.createElement("td",null,"Deadline"),V.default.createElement("td",null,e.key_deadline)),V.default.createElement("tr",null,V.default.createElement("td",null,"Deliverable"),V.default.createElement("td",null,e.final_deliverable))))}function fE(e,t,n,i,s){return(0,V.useMemo)(()=>{let a={};for(let r of xs)a[r]=ID(r,e,t,n,i,s);return a},[e,t,n,i,s])}var V,dE=bs(()=>{"use strict";V=Ir(ia());cE()});function Sv(){var bt,Rt,gt,Bt,Se,Nt,Qt;let[e,t]=(0,Pt.useState)("landing"),[n,i]=(0,Pt.useState)("landing"),[s,a]=(0,Pt.useState)(null),[r,o]=(0,Pt.useState)(null),[l,c]=(0,Pt.useState)(!1),[f,p]=(0,Pt.useState)(null),[h,d]=(0,Pt.useState)(null),[_,b]=(0,Pt.useState)(null),[g,u]=(0,Pt.useState)([]),[m,y]=(0,Pt.useState)([]),[x,E]=(0,Pt.useState)(null),[w,v]=(0,Pt.useState)(!1),[M,N]=(0,Pt.useState)(null),[R,D]=(0,Pt.useState)(!1),[O,H]=(0,Pt.useState)(!1);(0,Pt.useEffect)(()=>{document.title="WorkPilot \u2014 AI Workplace Simulator"},[]),(0,Pt.useEffect)(()=>{let vt=window.location.hash.match(/^#session=([a-zA-Z0-9_-]+)$/);vt&&Hn.get(vt[1]).then(At=>{var Zt;a(At),o((Zt=At.events[At.answered])!=null?Zt:null),t(At.report?"report":At.stage==="plan"?"plan":At.answered>0?"events":"briefing")}).catch(()=>{window.history.replaceState(null,"",window.location.pathname+window.location.search)})},[]),(0,Pt.useEffect)(()=>{if(s!=null&&s.id){let vt=`#session=${s.id}`;window.location.hash!==vt&&window.history.replaceState(null,"",vt)}else window.location.hash.startsWith("#session=")&&window.history.replaceState(null,"",window.location.pathname+window.location.search)},[s==null?void 0:s.id]);let U=()=>{Hn.sessionsList().then(vt=>y(vt.sessions)).catch(()=>{})};(0,Pt.useEffect)(()=>{U()},[e,s==null?void 0:s.stage]),(0,Pt.useEffect)(()=>{if(!s||s.mode!=="ai"||!s.id){b(null),u([]);return}if(w)return;let vt=!1;return Promise.all([Hn.sessionAgentsStatus(s.id).catch(()=>null),Hn.agentTraces(s.id).then(At=>At.traces).catch(()=>[])]).then(([At,Zt])=>{vt||(At&&b(At),u(Zt))}),()=>{vt=!0}},[s==null?void 0:s.id,s==null?void 0:s.mode,s==null?void 0:s.stage,s==null?void 0:s.answered,e,w]),(0,Pt.useEffect)(()=>{s||e!=="landing"||Hn.agentsStatus().then(d).catch(()=>{})},[e,s]);let W=async vt=>{var At;c(!0),p(null);try{let Zt=await Hn.start(vt);a(Zt),o((At=Zt.events[0])!=null?At:null),t("briefing"),D(!1)}catch(Zt){p(Zt.message)}finally{c(!1)}},Y=()=>{var vt;s&&(o((vt=s.events[0])!=null?vt:null),t("events"))},k=async()=>{if(s){v(!0),p(null);try{let vt=await Hn.retry(s.id);a(vt.session),o(vt.next_event)}catch(vt){p(vt.message)}finally{v(!1)}}},st=async()=>{if(s){v(!0),N("evaluator_agent");try{let vt=await Hn.evaluate(s.id);a(vt.session),t("report")}catch(vt){p(vt.message)}finally{v(!1),N(null)}}},q=()=>{a(null),o(null),b(null),u([]),E(null),N(null),t("landing")},et=()=>{i(e),t("history"),D(!1)},nt=async vt=>{var At;try{let Zt=await Hn.get(vt);a(Zt),o((At=Zt.events[Zt.answered])!=null?At:null),t(Zt.report?"report":Zt.stage==="plan"?"plan":Zt.answered>0?"events":"briefing"),D(!1)}catch(Zt){p(Zt.message)}},St=(bt=r==null?void 0:r.speaker)!=null&&bt.toLowerCase().includes("manager")?"manager":(Rt=r==null?void 0:r.speaker)!=null&&Rt.toLowerCase().includes("teammate")?"teammate":(gt=r==null?void 0:r.speaker)!=null&&gt.toLowerCase().includes("client")?"client":null,Ft=w&&M?M:e==="events"&&St?`${St}_agent`:e==="briefing"?"scenario_director":e==="report"?"evaluator_agent":null,K=fE(s,_,w,St,M),pt=()=>{if(e==="briefing"){Y(),window.setTimeout(()=>{var At;return(At=document.getElementById("reply"))==null?void 0:At.focus()},80);return}let vt=document.getElementById("reply");vt&&(vt.scrollIntoView({behavior:"smooth",block:"center"}),vt.focus())};return Pt.default.createElement("div",{className:"wo-app"},Pt.default.createElement("header",{className:"wo-topbar"},Pt.default.createElement("button",{className:"wo-burger","aria-label":"Open navigation",onClick:()=>D(vt=>!vt)},Pt.default.createElement("span",{"aria-hidden":"true"},"\u2630")),Pt.default.createElement("span",{className:"wo-brand"},Pt.default.createElement("span",{className:"brand-mark","aria-hidden":"true"},"W")," WorkPilot ",Pt.default.createElement("span",{className:"brand-version"},"V1")),Pt.default.createElement("span",{className:"wo-top-meta"},s?`${s.mode==="ai"?`AI Simulation (${s.speed_mode==="fast"?"Fast":"Full"})`:"DEMO MODE (fixed scenario)"} \xB7 ${s.blueprint?s.blueprint.scenario_title:"Launch Rescue"} \xB7 ${s.id}`:"AI-native 3D virtual office simulator"),Pt.default.createElement("button",{className:"wo-burger inspector-toggle","aria-label":"Open inspector",onClick:()=>H(vt=>!vt)},Pt.default.createElement("span",{"aria-hidden":"true"},"\u25CE")," Agents")),Pt.default.createElement("div",{className:`wo-layout ${R?"nav-open":""} ${O?"insp-open":""}`},Pt.default.createElement("div",{className:"wo-scrim",onClick:()=>{D(!1),H(!1)}}),Pt.default.createElement(uE,{sessions:m,currentSid:(Bt=s==null?void 0:s.id)!=null?Bt:null,onOpenSession:nt,onNew:q,onHistory:et,status:_,selectedAgent:x,onSelectAgent:vt=>{E(vt),D(!1)}}),Pt.default.createElement("main",{className:"wo-center"},s&&e!=="landing"&&Pt.default.createElement("div",{className:"wo-progress"},Pt.default.createElement("div",{className:"wo-progress-bar"},Pt.default.createElement("div",{className:"wo-progress-fill",style:{width:`${Math.round(s.answered/Math.max((Se=s.total)!=null?Se:5,1)*100)}%`}}),Pt.default.createElement("span",null,s.answered,"/",(Nt=s.total)!=null?Nt:5," turns answered"))),e!=="history"&&e!=="report"&&e!=="landing"&&Pt.default.createElement(bv,{selected:x,onSelect:E,states:K,activeSpeakerKey:Ft,session:s}),e==="landing"&&Pt.default.createElement(rM,{onStart:W,loading:l,error:f,onHistory:et}),e==="landing"&&Pt.default.createElement(bv,{selected:x,onSelect:E,states:K,activeSpeakerKey:Ft,session:s}),e==="briefing"&&s&&Pt.default.createElement(oM,{briefing:s.briefing,onBegin:Y,mode:s.mode,speedMode:s.speed_mode,context:s.blueprint}),e==="events"&&s&&Pt.default.createElement(cM,{key:s.id,session:s,currentEvent:r,onReplied:(vt,At)=>{a(vt),o(At)},onSessionPatch:vt=>a(vt),onStreamingAgent:vt=>N(vt),onRetry:k,onBusy:v,onFinish:()=>t("plan"),agents:h}),e==="plan"&&s&&Pt.default.createElement(uM,{key:s.id,session:s,onSubmitted:vt=>a(vt),onEvaluate:st,report:s.report}),e==="report"&&(s==null?void 0:s.report)&&Pt.default.createElement(hM,{report:s.report,onRestart:q,onHistory:et}),e==="history"&&Pt.default.createElement(dM,{onBack:()=>t(n),onOpen:nt})),Pt.default.createElement(hE,{session:s,status:_,traces:g,states:K,selected:x,onSelect:E,generating:w,events:(Qt=s==null?void 0:s.events)!=null?Qt:[],currentEvent:e==="events"?r:null,onRetry:k,onFocusReply:pt})),Pt.default.createElement("footer",{className:"wo-foot"},"WorkPilot is a fictional training simulation. Feedback is generated from this exercise only and does not predict real hiring success."))}var Pt,pE=bs(()=>{"use strict";Pt=Ir(ia());qg();pM();dE()});var mE=bs(()=>{});var FD=Ss(()=>{var gE=Ir(ia()),vE=Ir(eM());pE();mE();(0,vE.createRoot)(document.getElementById("root")).render(gE.default.createElement(Sv,null))});FD();})();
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
