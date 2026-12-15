"use strict";(()=>{var mE=Object.create;var C_=Object.defineProperty;var gE=Object.getOwnPropertyDescriptor;var _E=Object.getOwnPropertyNames;var vE=Object.getPrototypeOf,yE=Object.prototype.hasOwnProperty;var bs=(e,t,n)=>()=>{if(n)throw n[0];try{return e&&(t=e(e=0)),t}catch(i){throw n=[i],i}};var Ms=(e,t)=>()=>{try{return t||e((t={exports:{}}).exports,t),t.exports}catch(n){throw t=0,n}};var xE=(e,t,n,i)=>{if(t&&typeof t=="object"||typeof t=="function")for(let s of _E(t))!yE.call(e,s)&&s!==n&&C_(e,s,{get:()=>t[s],enumerable:!(i=gE(t,s))||i.enumerable});return e};var Ur=(e,t,n)=>(n=e!=null?mE(vE(e)):{},xE(t||!e||!e.__esModule?C_(n,"default",{value:e,enumerable:!0}):n,e));var G_=Ms(Vt=>{"use strict";var Hd=Symbol.for("react.transitional.element"),SE=Symbol.for("react.portal"),bE=Symbol.for("react.fragment"),ME=Symbol.for("react.strict_mode"),EE=Symbol.for("react.profiler"),TE=Symbol.for("react.consumer"),AE=Symbol.for("react.context"),wE=Symbol.for("react.forward_ref"),CE=Symbol.for("react.suspense"),RE=Symbol.for("react.memo"),U_=Symbol.for("react.lazy"),NE=Symbol.for("react.activity"),DE=Symbol.for("react.view_transition"),R_=Symbol.iterator;function LE(e){return e===null||typeof e!="object"?null:(e=R_&&e[R_]||e["@@iterator"],typeof e=="function"?e:null)}var O_={isMounted:function(){return!1},enqueueForceUpdate:function(){},enqueueReplaceState:function(){},enqueueSetState:function(){}},I_=Object.assign,P_={};function Ir(e,t,n){this.props=e,this.context=t,this.refs=P_,this.updater=n||O_}Ir.prototype.isReactComponent={};Ir.prototype.setState=function(e,t){if(typeof e!="object"&&typeof e!="function"&&e!=null)throw Error("takes an object of state variables to update or a function which returns an object of state variables.");this.updater.enqueueSetState(this,e,t,"setState")};Ir.prototype.forceUpdate=function(e){this.updater.enqueueForceUpdate(this,e,"forceUpdate")};function F_(){}F_.prototype=Ir.prototype;function Gd(e,t,n){this.props=e,this.context=t,this.refs=P_,this.updater=n||O_}var Vd=Gd.prototype=new F_;Vd.constructor=Gd;I_(Vd,Ir.prototype);Vd.isPureReactComponent=!0;var N_=Array.isArray;function zd(){}var Re={H:null,A:null,T:null,S:null},B_=Object.prototype.hasOwnProperty;function kd(e,t,n){var i=n.ref;return{$$typeof:Hd,type:e,key:t,ref:i!==void 0?i:null,props:n}}function UE(e,t){return kd(e.type,t,e.props)}function Xd(e){return typeof e=="object"&&e!==null&&e.$$typeof===Hd}function OE(e){var t={"=":"=0",":":"=2"};return"$"+e.replace(/[=:]/g,function(n){return t[n]})}var D_=/\/+/g;function Bd(e,t){return typeof e=="object"&&e!==null&&e.key!=null?OE(""+e.key):t.toString(36)}function IE(e){switch(e.status){case"fulfilled":return e.value;case"rejected":throw e.reason;default:switch(typeof e.status=="string"?e.then(zd,zd):(e.status="pending",e.then(function(t){e.status==="pending"&&(e.status="fulfilled",e.value=t)},function(t){e.status==="pending"&&(e.status="rejected",e.reason=t)})),e.status){case"fulfilled":return e.value;case"rejected":throw e.reason}}throw e}function Or(e,t,n,i,s){var a=typeof e;(a==="undefined"||a==="boolean")&&(e=null);var r=!1;if(e===null)r=!0;else switch(a){case"bigint":case"string":case"number":r=!0;break;case"object":switch(e.$$typeof){case Hd:case SE:r=!0;break;case U_:return r=e._init,Or(r(e._payload),t,n,i,s)}}if(r)return s=s(e),r=i===""?"."+Bd(e,0):i,N_(s)?(n="",r!=null&&(n=r.replace(D_,"$&/")+"/"),Or(s,t,n,"",function(c){return c})):s!=null&&(Xd(s)&&(s=UE(s,n+(s.key==null||e&&e.key===s.key?"":(""+s.key).replace(D_,"$&/")+"/")+r)),t.push(s)),1;r=0;var o=i===""?".":i+":";if(N_(e))for(var l=0;l<e.length;l++)i=e[l],a=o+Bd(i,l),r+=Or(i,t,n,a,s);else if(l=LE(e),typeof l=="function")for(e=l.call(e),l=0;!(i=e.next()).done;)i=i.value,a=o+Bd(i,l++),r+=Or(i,t,n,a,s);else if(a==="object"){if(typeof e.then=="function")return Or(IE(e),t,n,i,s);throw t=String(e),Error("Objects are not valid as a React child (found: "+(t==="[object Object]"?"object with keys {"+Object.keys(e).join(", ")+"}":t)+"). If you meant to render a collection of children, use an array instead.")}return r}function nu(e,t,n){if(e==null)return e;var i=[],s=0;return Or(e,i,"","",function(a){return t.call(n,a,s++)}),i}function PE(e){if(e._status===-1){var t=e._result,n=t();n.then(function(i){(e._status===0||e._status===-1)&&(e._status=1,e._result=i,n.status===void 0&&(n.status="fulfilled",n.value=i))},function(i){(e._status===0||e._status===-1)&&(e._status=2,e._result=i,n.status===void 0&&(n.status="rejected",n.reason=i))}),e._status===-1&&(e._status=0,e._result=n)}if(e._status===1)return e._result.default;throw e._result}var L_=typeof reportError=="function"?reportError:function(e){if(typeof window=="object"&&typeof window.ErrorEvent=="function"){var t=new window.ErrorEvent("error",{bubbles:!0,cancelable:!0,message:typeof e=="object"&&e!==null&&typeof e.message=="string"?String(e.message):String(e),error:e});if(!window.dispatchEvent(t))return}else if(typeof process=="object"&&typeof process.emit=="function"){process.emit("uncaughtException",e);return}console.error(e)};function z_(e){var t=Re.T,n={};n.types=t!==null?t.types:null,Re.T=n;try{var i=e(),s=Re.S;s!==null&&s(n,i),typeof i=="object"&&i!==null&&typeof i.then=="function"&&i.then(zd,L_)}catch(a){L_(a)}finally{t!==null&&n.types!==null&&(t.types=n.types),Re.T=t}}function H_(e){var t=Re.T;if(t!==null){var n=t.types;n===null?t.types=[e]:n.indexOf(e)===-1&&n.push(e)}else z_(H_.bind(null,e))}var FE={map:nu,forEach:function(e,t,n){nu(e,function(){t.apply(this,arguments)},n)},count:function(e){var t=0;return nu(e,function(){t++}),t},toArray:function(e){return nu(e,function(t){return t})||[]},only:function(e){if(!Xd(e))throw Error("React.Children.only expected to receive a single React element child.");return e}};Vt.Activity=NE;Vt.Children=FE;Vt.Component=Ir;Vt.Fragment=bE;Vt.Profiler=EE;Vt.PureComponent=Gd;Vt.StrictMode=ME;Vt.Suspense=CE;Vt.ViewTransition=DE;Vt.__CLIENT_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE=Re;Vt.__COMPILER_RUNTIME={__proto__:null,c:function(e){return Re.H.useMemoCache(e)}};Vt.addTransitionType=H_;Vt.cache=function(e){return function(){return e.apply(null,arguments)}};Vt.cacheSignal=function(){return null};Vt.cloneElement=function(e,t,n){if(e==null)throw Error("The argument must be a React element, but you passed "+e+".");var i=I_({},e.props),s=e.key;if(t!=null)for(a in t.key!==void 0&&(s=""+t.key),t)!B_.call(t,a)||a==="key"||a==="__self"||a==="__source"||a==="ref"&&t.ref===void 0||(i[a]=t[a]);var a=arguments.length-2;if(a===1)i.children=n;else if(1<a){for(var r=Array(a),o=0;o<a;o++)r[o]=arguments[o+2];i.children=r}return kd(e.type,s,i)};Vt.createContext=function(e){return e={$$typeof:AE,_currentValue:e,_currentValue2:e,_threadCount:0,Provider:null,Consumer:null},e.Provider=e,e.Consumer={$$typeof:TE,_context:e},e};Vt.createElement=function(e,t,n){var i,s={},a=null;if(t!=null)for(i in t.key!==void 0&&(a=""+t.key),t)B_.call(t,i)&&i!=="key"&&i!=="__self"&&i!=="__source"&&(s[i]=t[i]);var r=arguments.length-2;if(r===1)s.children=n;else if(1<r){for(var o=Array(r),l=0;l<r;l++)o[l]=arguments[l+2];s.children=o}if(e&&e.defaultProps)for(i in r=e.defaultProps,r)s[i]===void 0&&(s[i]=r[i]);return kd(e,a,s)};Vt.createRef=function(){return{current:null}};Vt.forwardRef=function(e){return{$$typeof:wE,render:e}};Vt.isValidElement=Xd;Vt.lazy=function(e){return{$$typeof:U_,_payload:{_status:-1,_result:e},_init:PE}};Vt.memo=function(e,t){return{$$typeof:RE,type:e,compare:t===void 0?null:t}};Vt.startTransition=z_;Vt.unstable_useCacheRefresh=function(){return Re.H.useCacheRefresh()};Vt.use=function(e){return Re.H.use(e)};Vt.useActionState=function(e,t,n){return Re.H.useActionState(e,t,n)};Vt.useCallback=function(e,t){return Re.H.useCallback(e,t)};Vt.useContext=function(e){return Re.H.useContext(e)};Vt.useDebugValue=function(){};Vt.useDeferredValue=function(e,t){return Re.H.useDeferredValue(e,t)};Vt.useEffect=function(e,t){return Re.H.useEffect(e,t)};Vt.useEffectEvent=function(e){return Re.H.useEffectEvent(e)};Vt.useId=function(){return Re.H.useId()};Vt.useImperativeHandle=function(e,t,n){return Re.H.useImperativeHandle(e,t,n)};Vt.useInsertionEffect=function(e,t){return Re.H.useInsertionEffect(e,t)};Vt.useLayoutEffect=function(e,t){return Re.H.useLayoutEffect(e,t)};Vt.useMemo=function(e,t){return Re.H.useMemo(e,t)};Vt.useOptimistic=function(e,t){return Re.H.useOptimistic(e,t)};Vt.useReducer=function(e,t,n){return Re.H.useReducer(e,t,n)};Vt.useRef=function(e){return Re.H.useRef(e)};Vt.useState=function(e){return Re.H.useState(e)};Vt.useSyncExternalStore=function(e,t,n){return Re.H.useSyncExternalStore(e,t,n)};Vt.useTransition=function(){return Re.H.useTransition()};Vt.version="19.3.1"});var ta=Ms((RD,V_)=>{"use strict";V_.exports=G_()});var j_=Ms(Pe=>{"use strict";function Zd(e,t){var n=e.length;e.push(t);t:for(;0<n;){var i=n-1>>>1,s=e[i];if(0<iu(s,t))e[i]=t,e[n]=s,n=i;else break t}}function Ki(e){return e.length===0?null:e[0]}function au(e){if(e.length===0)return null;var t=e[0],n=e.pop();if(n!==t){e[0]=n;t:for(var i=0,s=e.length,a=s>>>1;i<a;){var r=2*(i+1)-1,o=e[r],l=r+1,c=e[l];if(0>iu(o,n))l<s&&0>iu(c,o)?(e[i]=c,e[l]=n,i=l):(e[i]=o,e[r]=n,i=r);else if(l<s&&0>iu(c,n))e[i]=c,e[l]=n,i=l;else break t}}return t}function iu(e,t){var n=e.sortIndex-t.sortIndex;return n!==0?n:e.id-t.id}Pe.unstable_now=void 0;typeof performance=="object"&&typeof performance.now=="function"?(k_=performance,Pe.unstable_now=function(){return k_.now()}):(Wd=Date,X_=Wd.now(),Pe.unstable_now=function(){return Wd.now()-X_});var k_,Wd,X_,Es=[],ea=[],BE=1,vi=null,Tn=3,Kd=!1,pl=!1,ml=!1,Jd=!1,Y_=typeof setTimeout=="function"?setTimeout:null,Z_=typeof clearTimeout=="function"?clearTimeout:null,W_=typeof setImmediate!="undefined"?setImmediate:null;function su(e){for(var t=Ki(ea);t!==null;){if(t.callback===null)au(ea);else if(t.startTime<=e)au(ea),t.sortIndex=t.expirationTime,Zd(Es,t);else break;t=Ki(ea)}}function Qd(e){if(ml=!1,su(e),!pl)if(Ki(Es)!==null)pl=!0,Fr||(Fr=!0,Pr());else{var t=Ki(ea);t!==null&&jd(Qd,t.startTime-e)}}var Fr=!1,gl=-1,K_=5,J_=-1;function Q_(){return Jd?!0:!(Pe.unstable_now()-J_<K_)}function qd(){if(Jd=!1,Fr){var e=Pe.unstable_now();J_=e;var t=!0;try{t:{pl=!1,ml&&(ml=!1,Z_(gl),gl=-1),Kd=!0;var n=Tn;try{e:{for(su(e),vi=Ki(Es);vi!==null&&!(vi.expirationTime>e&&Q_());){var i=vi.callback;if(typeof i=="function"){vi.callback=null,Tn=vi.priorityLevel;var s=i(vi.expirationTime<=e);if(e=Pe.unstable_now(),typeof s=="function"){vi.callback=s,su(e),t=!0;break e}vi===Ki(Es)&&au(Es),su(e)}else au(Es);vi=Ki(Es)}if(vi!==null)t=!0;else{var a=Ki(ea);a!==null&&jd(Qd,a.startTime-e),t=!1}}break t}finally{vi=null,Tn=n,Kd=!1}t=void 0}}finally{t?Pr():Fr=!1}}}var Pr;typeof W_=="function"?Pr=function(){W_(qd)}:typeof MessageChannel!="undefined"?(Yd=new MessageChannel,q_=Yd.port2,Yd.port1.onmessage=qd,Pr=function(){q_.postMessage(null)}):Pr=function(){Y_(qd,0)};var Yd,q_;function jd(e,t){gl=Y_(function(){e(Pe.unstable_now())},t)}Pe.unstable_IdlePriority=5;Pe.unstable_ImmediatePriority=1;Pe.unstable_LowPriority=4;Pe.unstable_NormalPriority=3;Pe.unstable_Profiling=null;Pe.unstable_UserBlockingPriority=2;Pe.unstable_cancelCallback=function(e){e.callback=null};Pe.unstable_forceFrameRate=function(e){0>e||125<e?console.error("forceFrameRate takes a positive int between 0 and 125, forcing frame rates higher than 125 fps is not supported"):K_=0<e?Math.floor(1e3/e):5};Pe.unstable_getCurrentPriorityLevel=function(){return Tn};Pe.unstable_next=function(e){switch(Tn){case 1:case 2:case 3:var t=3;break;default:t=Tn}var n=Tn;Tn=t;try{return e()}finally{Tn=n}};Pe.unstable_requestPaint=function(){Jd=!0};Pe.unstable_runWithPriority=function(e,t){switch(e){case 1:case 2:case 3:case 4:case 5:break;default:e=3}var n=Tn;Tn=e;try{return t()}finally{Tn=n}};Pe.unstable_scheduleCallback=function(e,t,n){var i=Pe.unstable_now();switch(typeof n=="object"&&n!==null?(n=n.delay,n=typeof n=="number"&&0<n?i+n:i):n=i,e){case 1:var s=-1;break;case 2:s=250;break;case 5:s=1073741823;break;case 4:s=1e4;break;default:s=5e3}return s=n+s,e={id:BE++,callback:t,priorityLevel:e,startTime:n,expirationTime:s,sortIndex:-1},n>i?(e.sortIndex=n,Zd(ea,e),Ki(Es)===null&&e===Ki(ea)&&(ml?(Z_(gl),gl=-1):ml=!0,jd(Qd,n-i))):(e.sortIndex=s,Zd(Es,e),pl||Kd||(pl=!0,Fr||(Fr=!0,Pr()))),e};Pe.unstable_shouldYield=Q_;Pe.unstable_wrapCallback=function(e){var t=Tn;return function(){var n=Tn;Tn=t;try{return e.apply(this,arguments)}finally{Tn=n}}}});var tv=Ms((DD,$_)=>{"use strict";$_.exports=j_()});var iv=Ms(An=>{"use strict";var zE=ta();function nv(e){var t="https://react.dev/errors/"+e;if(1<arguments.length){t+="?args[]="+encodeURIComponent(arguments[1]);for(var n=2;n<arguments.length;n++)t+="&args[]="+encodeURIComponent(arguments[n])}return"Minified React error #"+e+"; visit "+t+" for the full message or use the non-minified dev environment for full errors and additional helpful warnings."}function na(){}var Pn={d:{f:na,r:function(){throw Error(nv(522))},D:na,C:na,L:na,m:na,X:na,S:na,M:na},p:0,findDOMNode:null},HE=Symbol.for("react.portal"),GE=Symbol.for("react.recoverable"),ev=Symbol.for("react.optimistic_key");function VE(e,t,n){var i=3<arguments.length&&arguments[3]!==void 0?arguments[3]:null;return{$$typeof:HE,key:i==null?null:i===ev?ev:""+i,children:e,containerInfo:t,implementation:n}}var _l=zE.__CLIENT_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE;function ru(e,t){if(e==="font")return"";if(typeof t=="string")return t==="use-credentials"?t:""}An.__DOM_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE=Pn;An.browser=function(e){return{$$typeof:GE,_reason:e}};An.createPortal=function(e,t){var n=2<arguments.length&&arguments[2]!==void 0?arguments[2]:null;if(!t||t.nodeType!==1&&t.nodeType!==9&&t.nodeType!==11)throw Error(nv(299));return VE(e,t,null,n)};An.flushSync=function(e){var t=_l.T,n=Pn.p;try{if(_l.T=null,Pn.p=2,e)return e()}finally{_l.T=t,Pn.p=n,Pn.d.f()}};An.preconnect=function(e,t){typeof e=="string"&&(t?(t=t.crossOrigin,t=typeof t=="string"?t==="use-credentials"?t:"":void 0):t=null,Pn.d.C(e,t))};An.prefetchDNS=function(e){typeof e=="string"&&Pn.d.D(e)};An.preinit=function(e,t){if(typeof e=="string"&&t&&typeof t.as=="string"){var n=t.as,i=ru(n,t.crossOrigin),s=typeof t.integrity=="string"?t.integrity:void 0,a=typeof t.fetchPriority=="string"?t.fetchPriority:void 0;n==="style"?Pn.d.S(e,typeof t.precedence=="string"?t.precedence:void 0,{crossOrigin:i,integrity:s,fetchPriority:a}):n==="script"&&Pn.d.X(e,{crossOrigin:i,integrity:s,fetchPriority:a,nonce:typeof t.nonce=="string"?t.nonce:void 0})}};An.preinitModule=function(e,t){if(typeof e=="string")if(typeof t=="object"&&t!==null){if(t.as==null||t.as==="script"){var n=ru(t.as,t.crossOrigin);Pn.d.M(e,{crossOrigin:n,integrity:typeof t.integrity=="string"?t.integrity:void 0,nonce:typeof t.nonce=="string"?t.nonce:void 0,fetchPriority:typeof t.fetchPriority=="string"?t.fetchPriority:void 0})}}else t==null&&Pn.d.M(e)};An.preload=function(e,t){if(typeof e=="string"&&typeof t=="object"&&t!==null&&typeof t.as=="string"){var n=t.as,i=ru(n,t.crossOrigin);Pn.d.L(e,n,{crossOrigin:i,integrity:typeof t.integrity=="string"?t.integrity:void 0,nonce:typeof t.nonce=="string"?t.nonce:void 0,type:typeof t.type=="string"?t.type:void 0,fetchPriority:typeof t.fetchPriority=="string"?t.fetchPriority:void 0,referrerPolicy:typeof t.referrerPolicy=="string"?t.referrerPolicy:void 0,imageSrcSet:typeof t.imageSrcSet=="string"?t.imageSrcSet:void 0,imageSizes:typeof t.imageSizes=="string"?t.imageSizes:void 0,media:typeof t.media=="string"?t.media:void 0})}};An.preloadModule=function(e,t){if(typeof e=="string")if(t){var n=ru(t.as,t.crossOrigin);Pn.d.m(e,{as:typeof t.as=="string"&&t.as!=="script"?t.as:void 0,crossOrigin:n,integrity:typeof t.integrity=="string"?t.integrity:void 0,nonce:typeof t.nonce=="string"?t.nonce:void 0,fetchPriority:typeof t.fetchPriority=="string"?t.fetchPriority:void 0})}else Pn.d.m(e)};An.requestFormReset=function(e){Pn.d.r(e)};An.unstable_batchedUpdates=function(e,t){return e(t)};An.useFormState=function(e,t,n){return _l.H.useFormState(e,t,n)};An.useFormStatus=function(){return _l.H.useHostTransitionStatus()};An.version="19.3.1"});var rv=Ms((UD,av)=>{"use strict";function sv(){if(!(typeof __REACT_DEVTOOLS_GLOBAL_HOOK__=="undefined"||typeof __REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE!="function"))try{__REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE(sv)}catch(e){console.error(e)}}sv(),av.exports=iv()});var qb=Ms(Gh=>{"use strict";var $e=tv(),Wy=ta(),kE=rv();function et(e){var t="https://react.dev/errors/"+e;if(1<arguments.length){t+="?args[]="+encodeURIComponent(arguments[1]);for(var n=2;n<arguments.length;n++)t+="&args[]="+encodeURIComponent(arguments[n])}return"Minified React error #"+e+"; visit "+t+" for the full message or use the non-minified dev environment for full errors and additional helpful warnings."}function qy(e){return!(!e||e.nodeType!==1&&e.nodeType!==9&&e.nodeType!==11)}function sc(e){for(var t=e,n=t;n&&!n.alternate;)t=n,(t.flags&4098)!==0&&(e=t.return),n=t.return;for(;t.return;)t=t.return;return t.tag===3?e:null}function Yy(e){if(e.tag===13){var t=e.memoizedState;if(t===null&&(e=e.alternate,e!==null&&(t=e.memoizedState)),t!==null)return t.dehydrated}return null}function Zy(e){if(e.tag===31){var t=e.memoizedState;if(t===null&&(e=e.alternate,e!==null&&(t=e.memoizedState)),t!==null)return t.dehydrated}return null}function ov(e){if(sc(e)!==e)throw Error(et(188))}function XE(e){var t=e.alternate;if(!t){if(t=sc(e),t===null)throw Error(et(188));return t!==e?null:e}for(var n=e,i=t;;){var s=n.return;if(s===null)break;var a=s.alternate;if(a===null){if(i=s.return,i!==null){n=i;continue}break}if(s.child===a.child){for(a=s.child;a;){if(a===n)return ov(s),e;if(a===i)return ov(s),t;a=a.sibling}throw Error(et(188))}if(n.return!==i.return)n=s,i=a;else{for(var r=!1,o=s.child;o;){if(o===n){r=!0,n=s,i=a;break}if(o===i){r=!0,i=s,n=a;break}o=o.sibling}if(!r){for(o=a.child;o;){if(o===n){r=!0,n=a,i=s;break}if(o===i){r=!0,i=a,n=s;break}o=o.sibling}if(!r)throw Error(et(189))}}if(n.alternate!==i)throw Error(et(190))}if(n.tag!==3)throw Error(et(188));return n.stateNode.current===n?e:t}function Ky(e){var t=e.tag;if(t===5||t===26||t===27||t===6)return e;for(e=e.child;e!==null;){if(t=Ky(e),t!==null)return t;e=e.sibling}return null}function jn(e,t,n,i,s,a){for(;e!==null;){if((e.tag===5||e.tag===27||e.tag===6)&&n(e,i,s,a)||(e.tag!==22||e.memoizedState===null)&&(t||e.tag!==5&&e.tag!==27)&&jn(e.child,t,n,i,s,a))return!0;e=e.sibling}return!1}function _r(e){for(e=e.return;e!==null;){if(e.tag===3||e.tag===5||e.tag===27)return e;e=e.return}return null}function lv(e){var t=!1;for(e=e.return;e!==null&&(e.tag===4&&(t=!0),!(e.tag===3||e.tag===5||e.tag===27));)e=e.return;return t}function Jy(e){var t=[null,null],n=_r(e);return n===null||Qy(t,e,n.child,{foundSelf:!1}),t}function Qy(e,t,n,i){for(;n!==null;){if(n===t)i.foundSelf=!0;else if(n.tag===5||n.tag===27||n.tag===6){if(i.foundSelf)return e[1]=n,!0;e[0]=n}else if((n.tag!==22||n.memoizedState===null)&&Qy(e,t,n.child,i))return!0;n=n.sibling}return!1}function je(e){switch(e.tag){case 5:case 27:case 6:return e.stateNode;case 3:return e.stateNode.containerInfo;default:throw Error(et(559))}}var Xr=null,Np=null;function WE(e,t,n){return e===n?!0:e===t?(Xr=e,!0):!1}function qE(e,t,n){return e===n?(Np=e,!1):e===t?(Np!==null&&(Xr=e),!0):!1}function cv(e){if(e===null)return null;do e=e===null?null:e.return;while(e&&e.tag!==5&&e.tag!==27&&e.tag!==3);return e||null}function Dp(e,t,n){for(var i=0,s=e;s;s=n(s))i++;s=0;for(var a=t;a;a=n(a))s++;for(;0<i-s;)e=n(e),i--;for(;0<s-i;)t=n(t),s--;for(;i--;){if(e===t||t!==null&&e===t.alternate)return e;e=n(e),t=n(t)}return null}var Ee=Object.assign,YE=Symbol.for("react.element"),ou=Symbol.for("react.transitional.element"),El=Symbol.for("react.portal"),Wr=Symbol.for("react.fragment"),jy=Symbol.for("react.strict_mode"),Lp=Symbol.for("react.profiler"),$y=Symbol.for("react.consumer"),es=Symbol.for("react.context"),Gm=Symbol.for("react.forward_ref"),Up=Symbol.for("react.suspense"),Op=Symbol.for("react.suspense_list"),Vm=Symbol.for("react.memo"),ra=Symbol.for("react.lazy"),Ip=Symbol.for("react.activity"),ZE=Symbol.for("react.legacy_hidden"),KE=Symbol.for("react.memo_cache_sentinel"),Pp=Symbol.for("react.view_transition"),JE=Symbol.for("react.recoverable"),uv=Symbol.iterator;function vl(e){return e===null||typeof e!="object"?null:(e=uv&&e[uv]||e["@@iterator"],typeof e=="function"?e:null)}var QE=Symbol.for("react.client.reference");function Fp(e){if(e==null)return null;if(typeof e=="function")return e.$$typeof===QE?null:e.displayName||e.name||null;if(typeof e=="string")return e;switch(e){case Wr:return"Fragment";case Lp:return"Profiler";case jy:return"StrictMode";case Up:return"Suspense";case Op:return"SuspenseList";case Ip:return"Activity";case Pp:return"ViewTransition"}if(typeof e=="object")switch(e.$$typeof){case El:return"Portal";case es:return e.displayName||"Context";case $y:return(e._context.displayName||"Context")+".Consumer";case Gm:var t=e.render;return e=e.displayName,e||(e=t.displayName||t.name||"",e=e!==""?"ForwardRef("+e+")":"ForwardRef"),e;case Vm:return t=e.displayName||null,t!==null?t:Fp(e.type)||"Memo";case ra:t=e._payload,e=e._init;try{return Fp(e(t))}catch{}}return null}var Tl=Array.isArray,Ft=Wy.__CLIENT_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE,he=kE.__DOM_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE,sr={pending:!1,data:null,method:null,action:null},Bp=[],qr=-1;function ls(e){return{current:e}}function vn(e){0>qr||(e.current=Bp[qr],Bp[qr]=null,qr--)}function Le(e,t){qr++,Bp[qr]=e.current,e.current=t}var as=ls(null),Vl=ls(null),ma=ls(null),Yu=ls(null);function Zu(e,t){switch(Le(ma,t),Le(Vl,e),Le(as,null),t.nodeType){case 9:case 11:e=(e=t.documentElement)&&(e=e.namespaceURI)?Ey(e):0;break;default:if(e=t.tagName,t=t.namespaceURI)t=Ey(t),e=Sb(t,e);else switch(e){case"svg":e=1;break;case"math":e=2;break;default:e=0}}vn(as),Le(as,e)}function fo(){vn(as),vn(Vl),vn(ma)}function zp(e){var t=e.memoizedState;t!==null&&(Mo._currentValue=t.memoizedState,Le(Yu,e)),t=as.current;var n=Sb(t,e.type);t!==n&&(Le(Vl,e),Le(as,n))}function Ku(e){Vl.current===e&&(vn(as),vn(Vl)),Yu.current===e&&(vn(Yu),Mo._currentValue=sr)}var $d,hv;function sa(e){if($d===void 0)try{throw Error()}catch(n){var t=n.stack.trim().match(/\n( *(at )?)/);$d=t&&t[1]||"",hv=-1<n.stack.indexOf(`
    at`)?" (<anonymous>)":-1<n.stack.indexOf("@")?"@unknown:0:0":""}return`
`+$d+e+hv}var tp=!1;function ep(e,t){if(!e||tp)return"";tp=!0;var n=Error.prepareStackTrace;Error.prepareStackTrace=void 0;try{var i={DetermineComponentFrameRoot:function(){try{if(t){var p=function(){throw Error()};if(Object.defineProperty(p.prototype,"props",{set:function(){throw Error()}}),typeof Reflect=="object"&&Reflect.construct){try{Reflect.construct(p,[])}catch(v){var u=v}Reflect.construct(e,[],p)}else{try{p.call()}catch(v){u=v}p=!1;try{var d=Object.getOwnPropertyDescriptor(e.prototype,"props");Object.defineProperty(e.prototype,"props",{configurable:!0,set:function(){throw Error()}}),p=!0,new e}finally{p&&(d!==void 0?Object.defineProperty(e.prototype,"props",d):delete e.prototype.props)}}}else{try{throw Error()}catch(v){u=v}(p=e())&&typeof p.catch=="function"&&p.catch(function(){})}}catch(v){if(v&&u&&typeof v.stack=="string")return[v.stack,u.stack]}return[null,null]}};i.DetermineComponentFrameRoot.displayName="DetermineComponentFrameRoot";var s=Object.getOwnPropertyDescriptor(i.DetermineComponentFrameRoot,"name");s&&s.configurable&&Object.defineProperty(i.DetermineComponentFrameRoot,"name",{value:"DetermineComponentFrameRoot"});var a=i.DetermineComponentFrameRoot(),r=a[0],o=a[1];if(r&&o){var l=r.split(`
`),c=o.split(`
`);for(s=i=0;i<l.length&&!l[i].includes("DetermineComponentFrameRoot");)i++;for(;s<c.length&&!c[s].includes("DetermineComponentFrameRoot");)s++;if(i===l.length||s===c.length)for(i=l.length-1,s=c.length-1;1<=i&&0<=s&&l[i]!==c[s];)s--;for(;1<=i&&0<=s;i--,s--)if(l[i]!==c[s]){if(i!==1||s!==1)do if(i--,s--,0>s||l[i]!==c[s]){var f=`
`+l[i].replace(" at new "," at ");return e.displayName&&f.includes("<anonymous>")&&(f=f.replace("<anonymous>",e.displayName)),f}while(1<=i&&0<=s);break}}}finally{tp=!1,Error.prepareStackTrace=n}return(n=e?e.displayName||e.name:"")?sa(n):""}function jE(e,t){switch(e.tag){case 26:case 27:case 5:return sa(e.type);case 16:return sa("Lazy");case 13:return e.child!==t&&t!==null?sa("Suspense Fallback"):sa("Suspense");case 19:return sa("SuspenseList");case 0:case 15:return ep(e.type,!1);case 11:return ep(e.type.render,!1);case 1:return ep(e.type,!0);case 31:return sa("Activity");case 30:return sa("ViewTransition");default:return""}}function fv(e){try{var t="",n=null;do t+=jE(e,n),n=e,e=e.return;while(e);return t}catch(i){return`
Error generating stack: `+i.message+`
`+i.stack}}var Hp=Object.prototype.hasOwnProperty,km=$e.unstable_scheduleCallback,np=$e.unstable_cancelCallback,$E=$e.unstable_shouldYield,tT=$e.unstable_requestPaint,ri=$e.unstable_now,eT=$e.unstable_getCurrentPriorityLevel,tx=$e.unstable_ImmediatePriority,ex=$e.unstable_UserBlockingPriority,Ju=$e.unstable_NormalPriority,nT=$e.unstable_LowPriority,nx=$e.unstable_IdlePriority,iT=$e.log,sT=$e.unstable_setDisableYieldValue,ac=null,oi=null;function ca(e){if(typeof iT=="function"&&sT(e),oi&&typeof oi.setStrictMode=="function")try{oi.setStrictMode(ac,e)}catch{}}var li=Math.clz32?Math.clz32:oT,aT=Math.log,rT=Math.LN2;function oT(e){return e>>>=0,e===0?32:31-(aT(e)/rT|0)|0}var lu=256,cu=262144,uu=4194304;function $a(e){var t=e&42;if(t!==0)return t;switch(e&-e){case 1:return 1;case 2:return 2;case 4:return 4;case 8:return 8;case 16:return 16;case 32:return 32;case 64:return 64;case 128:return 128;case 256:case 512:case 1024:case 2048:case 4096:case 8192:case 16384:case 32768:case 65536:case 131072:return e&-e;case 262144:case 524288:case 1048576:case 2097152:return e&3932160;case 4194304:case 8388608:case 16777216:case 33554432:return e&62914560;case 67108864:return 67108864;case 134217728:return 134217728;case 268435456:return 268435456;case 536870912:return 536870912;case 1073741824:return 0;default:return e}}function bh(e,t,n){var i=e.pendingLanes;if(i===0)return 0;var s=0,a=e.suspendedLanes,r=e.pingedLanes;e=e.warmLanes;var o=i&134217727;return o!==0?(i=o&~a,i!==0?s=$a(i):(r&=o,r!==0?s=$a(r):n||(n=o&~e,n!==0&&(s=$a(n))))):(o=i&~a,o!==0?s=$a(o):r!==0?s=$a(r):n||(n=i&~e,n!==0&&(s=$a(n)))),s===0?0:t!==0&&t!==s&&(t&a)===0&&(a=s&-s,n=t&-t,a>=n||a===32&&(n&4194048)!==0)?t:s}function rc(e,t){return(e.pendingLanes&~(e.suspendedLanes&~e.pingedLanes)&t)===0}function ix(e,t){(t&8)!==0&&(t|=t&32);var n=e.entangledLanes;if(n!==0)for(e=e.entanglements,n&=t;0<n;){var i=31-li(n),s=1<<i;t|=e[i],n&=~s}return t}function lT(e,t){switch(e){case 1:case 2:case 4:case 8:case 64:return t+250;case 16:case 32:case 128:case 256:case 512:case 1024:case 2048:case 4096:case 8192:case 16384:case 32768:case 65536:case 131072:case 262144:case 524288:case 1048576:case 2097152:return t+5e3;case 4194304:case 8388608:case 16777216:case 33554432:return-1;case 67108864:case 134217728:case 268435456:case 536870912:case 1073741824:return-1;default:return-1}}function sx(){var e=uu;return uu<<=1,(uu&62914560)===0&&(uu=4194304),e}function ip(e){for(var t=[],n=0;31>n;n++)t.push(e);return t}function oc(e,t){e.pendingLanes|=t,t!==268435456&&(e.suspendedLanes=0,e.pingedLanes=0,e.warmLanes=0)}function cT(e,t,n,i,s,a){var r=e.pendingLanes;e.pendingLanes=n,e.suspendedLanes=0,e.pingedLanes=0,e.warmLanes=0,e.expiredLanes&=n,e.entangledLanes&=n,e.errorRecoveryDisabledLanes&=n,e.shellSuspendCounter=0;var o=e.entanglements,l=e.expirationTimes,c=e.hiddenUpdates;for(n=r&~n;0<n;){var f=31-li(n),p=1<<f;o[f]=0,l[f]=-1;var u=c[f];if(u!==null)for(c[f]=null,f=0;f<u.length;f++){var d=u[f];d!==null&&(d.lane&=-536870913)}n&=~p}i!==0&&ax(e,i,0),a!==0&&s===0&&e.tag!==0&&(e.suspendedLanes|=a&~(r&~t))}function ax(e,t,n){e.pendingLanes|=t,e.suspendedLanes&=~t;var i=31-li(t);e.entangledLanes|=t,e.entanglements[i]=e.entanglements[i]|1073741824|n&261930}function rx(e,t){var n=e.entangledLanes|=t;for(e=e.entanglements;n;){var i=31-li(n),s=1<<i;s&t|e[i]&t&&(e[i]|=t),n&=~s}}function ox(e,t){var n=t&-t;return n=(n&42)!==0?1:Xm(n),(n&(e.suspendedLanes|t))!==0?0:n}function Xm(e){switch(e){case 2:e=1;break;case 8:e=4;break;case 32:e=16;break;case 256:case 512:case 1024:case 2048:case 4096:case 8192:case 16384:case 32768:case 65536:case 131072:case 262144:case 524288:case 1048576:case 2097152:case 4194304:case 8388608:case 16777216:case 33554432:e=128;break;case 268435456:e=134217728;break;default:e=0}return e}function Wm(e){return e&=-e,2<e?8<e?(e&134217727)!==0?32:268435456:8:2}function lx(){var e=he.p;return e!==0?e:(e=window.event,e===void 0?32:kb(e.type))}function dv(e,t){var n=he.p;try{return he.p=e,t()}finally{he.p=n}}var Fs=Math.random().toString(36).slice(2),gn="__reactFiber$"+Fs,$n="__reactProps$"+Fs,Ao="__reactContainer$"+Fs,pv="__reactEvents$"+Fs,uT="__reactListeners$"+Fs,hT="__reactHandles$"+Fs,mv="__reactResources$"+Fs,lc="__reactMarker$"+Fs,Qu="__reactLoad$"+Fs;function Mh(e){delete e[gn],delete e[$n],delete e[uT],delete e[hT]}function nr(e){var t;if(t=e[gn])return t;for(var n=e.parentNode;n;){if(t=n[Ao]||n[gn]){if(n=t.alternate,t.child!==null||n!==null&&n.child!==null)for(e=Ly(e);e!==null;){if(n=e[gn])return n;e=Ly(e)}return t}e=n,n=e.parentNode}return null}function wo(e){if(e=e[gn]||e[Ao]){var t=e.tag;if(t===5||t===6||t===13||t===31||t===26||t===27||t===3)return e}return null}function Al(e){var t=e.tag;if(t===5||t===26||t===27||t===6)return e.stateNode;throw Error(et(33))}function no(e){var t=e[mv];return t||(t=e[mv]={hoistableStyles:new Map,hoistableScripts:new Map}),t}function ln(e){e[lc]=!0}function cx(e){e[Qu]=void 0}var ux=new Set,hx={};function vr(e,t){po(e,t),po(e+"Capture",t)}function po(e,t){for(hx[e]=t,e=0;e<t.length;e++)ux.add(t[e])}var fT=RegExp("^[:A-Z_a-z\\u00C0-\\u00D6\\u00D8-\\u00F6\\u00F8-\\u02FF\\u0370-\\u037D\\u037F-\\u1FFF\\u200C-\\u200D\\u2070-\\u218F\\u2C00-\\u2FEF\\u3001-\\uD7FF\\uF900-\\uFDCF\\uFDF0-\\uFFFD][:A-Z_a-z\\u00C0-\\u00D6\\u00D8-\\u00F6\\u00F8-\\u02FF\\u0370-\\u037D\\u037F-\\u1FFF\\u200C-\\u200D\\u2070-\\u218F\\u2C00-\\u2FEF\\u3001-\\uD7FF\\uF900-\\uFDCF\\uFDF0-\\uFFFD\\-.0-9\\u00B7\\u0300-\\u036F\\u203F-\\u2040]*$"),gv={},_v={};function dT(e){return Hp.call(_v,e)?!0:Hp.call(gv,e)?!1:fT.test(e)?_v[e]=!0:(gv[e]=!0,!1)}var le=!1;function vv(){var e=le;return le=!1,e}function Cu(e,t,n){if(dT(t))if(n===null)e.removeAttribute(t);else{switch(typeof n){case"undefined":case"function":case"symbol":e.removeAttribute(t);return;case"boolean":var i=t.toLowerCase().slice(0,5);if(i!=="data-"&&i!=="aria-"){e.removeAttribute(t);return}}e.setAttribute(t,n)}}function hu(e,t,n){if(n===null)e.removeAttribute(t);else{switch(typeof n){case"undefined":case"function":case"symbol":case"boolean":e.removeAttribute(t);return}e.setAttribute(t,n)}}function Ts(e,t,n,i){if(i===null)e.removeAttribute(n);else{switch(typeof i){case"undefined":case"function":case"symbol":case"boolean":e.removeAttribute(n);return}e.setAttributeNS(t,n,i)}}function ni(e){switch(typeof e){case"bigint":case"boolean":case"number":case"string":case"undefined":return e;case"object":return e;default:return""}}function fx(e){var t=e.type;return(e=e.nodeName)&&e.toLowerCase()==="input"&&(t==="checkbox"||t==="radio")}function pT(e,t,n){var i=Object.getOwnPropertyDescriptor(e.constructor.prototype,t);if(!e.hasOwnProperty(t)&&typeof i!="undefined"&&typeof i.get=="function"&&typeof i.set=="function"){var s=i.get,a=i.set;return Object.defineProperty(e,t,{configurable:!0,get:function(){return s.call(this)},set:function(r){n=""+r,a.call(this,r)}}),Object.defineProperty(e,t,{enumerable:i.enumerable}),{getValue:function(){return n},setValue:function(r){n=""+r},stopTracking:function(){e._valueTracker=null,delete e[t]}}}}function Gp(e){if(!e._valueTracker){var t=fx(e)?"checked":"value";e._valueTracker=pT(e,t,""+e[t])}}function dx(e){if(!e)return!1;var t=e._valueTracker;if(!t)return!0;var n=t.getValue(),i="";return e&&(i=fx(e)?e.checked?"true":"false":e.value),e=i,e!==n?(t.setValue(e),!0):!1}var mT=/[\n"\\]/g;function Mi(e){return e.replace(mT,function(t){return"\\"+t.charCodeAt(0).toString(16)+" "})}function Vp(e,t,n,i,s,a,r,o){e.name="",r!=null&&typeof r!="function"&&typeof r!="symbol"&&typeof r!="boolean"?e.type=r:e.removeAttribute("type"),t!=null?r==="number"?(t===0&&e.value===""||e.value!=t)&&(e.value=""+ni(t)):e.value!==""+ni(t)&&(e.value=""+ni(t)):r!=="submit"&&r!=="reset"||e.removeAttribute("value"),t!=null?r==="number"&&e.value==t?sp(e,ni(e.value)):sp(e,ni(t)):n!=null?sp(e,ni(n)):i!=null&&e.removeAttribute("value"),s==null&&a!=null&&(e.defaultChecked=!!a),s!=null&&(e.checked=s&&typeof s!="function"&&typeof s!="symbol"),o!=null&&typeof o!="function"&&typeof o!="symbol"&&typeof o!="boolean"?e.name=""+ni(o):e.removeAttribute("name")}function px(e,t,n,i,s,a,r,o){if(a!=null&&typeof a!="function"&&typeof a!="symbol"&&typeof a!="boolean"&&(e.type=a),t!=null||n!=null){if(!(a!=="submit"&&a!=="reset"||t!=null)){Gp(e);return}n=n!=null?""+ni(n):"",t=t!=null?""+ni(t):n,o||t===e.value||(e.value=t),e.defaultValue=t}i=i!=null?i:s,i=typeof i!="function"&&typeof i!="symbol"&&!!i,e.checked=o?e.checked:!!i,e.defaultChecked=!!i,r!=null&&typeof r!="function"&&typeof r!="symbol"&&typeof r!="boolean"&&(e.name=r),Gp(e)}function sp(e,t){e.defaultValue!==""+t&&(e.defaultValue=""+t)}function io(e,t,n,i){if(e=e.options,t){t={};for(var s=0;s<n.length;s++)t["$"+n[s]]=!0;for(n=0;n<e.length;n++)s=t.hasOwnProperty("$"+e[n].value),e[n].selected!==s&&(e[n].selected=s),s&&i&&(e[n].defaultSelected=!0)}else{for(n=""+ni(n),t=null,s=0;s<e.length;s++){if(e[s].value===n){e[s].selected=!0,i&&(e[s].defaultSelected=!0);return}t!==null||e[s].disabled||(t=e[s])}t!==null&&(t.selected=!0)}}function mx(e,t,n){if(t!=null&&(t=""+ni(t),t!==e.value&&(e.value=t),n==null)){e.defaultValue!==t&&(e.defaultValue=t);return}e.defaultValue=n!=null?""+ni(n):""}function gx(e,t,n,i){if(t==null){if(i!=null){if(n!=null)throw Error(et(92));if(Tl(i)){if(1<i.length)throw Error(et(93));i=i[0]}n=i}n==null&&(n=""),t=n}n=ni(t),e.defaultValue=n,i=e.textContent,i===n&&i!==""&&i!==null&&(e.value=i),Gp(e)}function mo(e,t){if(t){var n=e.firstChild;if(n&&n===e.lastChild&&n.nodeType===3){n.nodeValue=t;return}}e.textContent=t}var gT=new Set("animationIterationCount aspectRatio borderImageOutset borderImageSlice borderImageWidth boxFlex boxFlexGroup boxOrdinalGroup columnCount columns flex flexGrow flexPositive flexShrink flexNegative flexOrder gridArea gridRow gridRowEnd gridRowSpan gridRowStart gridColumn gridColumnEnd gridColumnSpan gridColumnStart fontWeight lineClamp lineHeight opacity order orphans scale tabSize widows zIndex zoom fillOpacity floodOpacity stopOpacity strokeDasharray strokeDashoffset strokeMiterlimit strokeOpacity strokeWidth MozAnimationIterationCount MozBoxFlex MozBoxFlexGroup MozLineClamp msAnimationIterationCount msFlex msZoom msFlexGrow msFlexNegative msFlexOrder msFlexPositive msFlexShrink msGridColumn msGridColumnSpan msGridRow msGridRowSpan WebkitAnimationIterationCount WebkitBoxFlex WebKitBoxFlexGroup WebkitBoxOrdinalGroup WebkitColumnCount WebkitColumns WebkitFlex WebkitFlexGrow WebkitFlexPositive WebkitFlexShrink WebkitLineClamp".split(" "));function yv(e,t,n){var i=t.indexOf("--")===0;n==null||typeof n=="boolean"||n===""?i?e.setProperty(t,""):t==="float"?e.cssFloat="":e[t]="":i?e.setProperty(t,n):typeof n!="number"||n===0||gT.has(t)?t==="float"?e.cssFloat=n:e[t]=(""+n).trim():e[t]=n+"px"}function _x(e,t,n){if(t!=null&&typeof t!="object")throw Error(et(62));if(e=e.style,n!=null){for(var i in n)!n.hasOwnProperty(i)||t!=null&&t.hasOwnProperty(i)||(i.indexOf("--")===0?e.setProperty(i,""):i==="float"?e.cssFloat="":e[i]="",le=!0);for(var s in t)i=t[s],t.hasOwnProperty(s)&&n[s]!==i&&(yv(e,s,i),le=!0)}else for(var a in t)t.hasOwnProperty(a)&&yv(e,a,t[a])}function qm(e){if(e.indexOf("-")===-1)return!1;switch(e){case"annotation-xml":case"color-profile":case"font-face":case"font-face-src":case"font-face-uri":case"font-face-format":case"font-face-name":case"missing-glyph":return!1;default:return!0}}var _T=new Map([["acceptCharset","accept-charset"],["htmlFor","for"],["httpEquiv","http-equiv"],["crossOrigin","crossorigin"],["accentHeight","accent-height"],["alignmentBaseline","alignment-baseline"],["arabicForm","arabic-form"],["baselineShift","baseline-shift"],["capHeight","cap-height"],["clipPath","clip-path"],["clipRule","clip-rule"],["colorInterpolation","color-interpolation"],["colorInterpolationFilters","color-interpolation-filters"],["colorProfile","color-profile"],["colorRendering","color-rendering"],["dominantBaseline","dominant-baseline"],["enableBackground","enable-background"],["fillOpacity","fill-opacity"],["fillRule","fill-rule"],["floodColor","flood-color"],["floodOpacity","flood-opacity"],["fontFamily","font-family"],["fontSize","font-size"],["fontSizeAdjust","font-size-adjust"],["fontStretch","font-stretch"],["fontStyle","font-style"],["fontVariant","font-variant"],["fontWeight","font-weight"],["glyphName","glyph-name"],["glyphOrientationHorizontal","glyph-orientation-horizontal"],["glyphOrientationVertical","glyph-orientation-vertical"],["horizAdvX","horiz-adv-x"],["horizOriginX","horiz-origin-x"],["imageRendering","image-rendering"],["letterSpacing","letter-spacing"],["lightingColor","lighting-color"],["markerEnd","marker-end"],["markerMid","marker-mid"],["markerStart","marker-start"],["maskType","mask-type"],["overlinePosition","overline-position"],["overlineThickness","overline-thickness"],["paintOrder","paint-order"],["panose-1","panose-1"],["pointerEvents","pointer-events"],["renderingIntent","rendering-intent"],["shapeRendering","shape-rendering"],["stopColor","stop-color"],["stopOpacity","stop-opacity"],["strikethroughPosition","strikethrough-position"],["strikethroughThickness","strikethrough-thickness"],["strokeDasharray","stroke-dasharray"],["strokeDashoffset","stroke-dashoffset"],["strokeLinecap","stroke-linecap"],["strokeLinejoin","stroke-linejoin"],["strokeMiterlimit","stroke-miterlimit"],["strokeOpacity","stroke-opacity"],["strokeWidth","stroke-width"],["textAnchor","text-anchor"],["textDecoration","text-decoration"],["textRendering","text-rendering"],["transformOrigin","transform-origin"],["underlinePosition","underline-position"],["underlineThickness","underline-thickness"],["unicodeBidi","unicode-bidi"],["unicodeRange","unicode-range"],["unitsPerEm","units-per-em"],["vAlphabetic","v-alphabetic"],["vHanging","v-hanging"],["vIdeographic","v-ideographic"],["vMathematical","v-mathematical"],["vectorEffect","vector-effect"],["vertAdvY","vert-adv-y"],["vertOriginX","vert-origin-x"],["vertOriginY","vert-origin-y"],["wordSpacing","word-spacing"],["writingMode","writing-mode"],["xmlnsXlink","xmlns:xlink"],["xHeight","x-height"]]),vT=/^[\u0000-\u001F ]*j[\r\n\t]*a[\r\n\t]*v[\r\n\t]*a[\r\n\t]*s[\r\n\t]*c[\r\n\t]*r[\r\n\t]*i[\r\n\t]*p[\r\n\t]*t[\r\n\t]*:/i;function Ru(e){return vT.test(""+e)?"javascript:throw new Error('React has blocked a javascript: URL as a security precaution.')":e}function ns(){}var kp=null;function Ym(e){return e=e.target||e.srcElement||window,e.correspondingUseElement&&(e=e.correspondingUseElement),e.nodeType===3?e.parentNode:e}var Yr=null,so=null;function xv(e){var t=wo(e);if(t&&(e=t.stateNode)){var n=e[$n]||null;t:switch(e=t.stateNode,t.type){case"input":if(Vp(e,n.value,n.defaultValue,n.defaultValue,n.checked,n.defaultChecked,n.type,n.name),t=n.name,n.type==="radio"&&t!=null){for(n=e;n.parentNode;)n=n.parentNode;for(n=n.querySelectorAll('input[name="'+Mi(""+t)+'"][type="radio"]'),t=0;t<n.length;t++){var i=n[t];if(i!==e&&i.form===e.form){var s=i[$n]||null;if(!s)throw Error(et(90));Vp(i,s.value,s.defaultValue,s.defaultValue,s.checked,s.defaultChecked,s.type,s.name)}}for(t=0;t<n.length;t++)i=n[t],i.form===e.form&&dx(i)}break t;case"textarea":mx(e,n.value,n.defaultValue);break t;case"select":t=n.value,t!=null&&io(e,!!n.multiple,t,!1)}}}var ap=!1;function vx(e,t,n){if(ap)return e(t,n);ap=!0;try{var i=e(t);return i}finally{if(ap=!1,(Yr!==null||so!==null)&&(Fh(),Yr&&(t=Yr,e=so,so=Yr=null,xv(t),e)))for(t=0;t<e.length;t++)xv(e[t])}}function kl(e,t){var n=e.stateNode;if(n===null)return null;var i=n[$n]||null;if(i===null)return null;n=i[t];t:switch(t){case"onClick":case"onClickCapture":case"onDoubleClick":case"onDoubleClickCapture":case"onMouseDown":case"onMouseDownCapture":case"onMouseMove":case"onMouseMoveCapture":case"onMouseUp":case"onMouseUpCapture":case"onMouseEnter":(i=!i.disabled)||(e=e.type,i=!(e==="button"||e==="input"||e==="select"||e==="textarea")),e=!i;break t;default:e=!1}if(e)return null;if(n&&typeof n!="function")throw Error(et(231,t,typeof n));return n}var Ds=!(typeof window=="undefined"||typeof window.document=="undefined"||typeof window.document.createElement=="undefined"),Xp=!1;if(Ds)try{Br={},Object.defineProperty(Br,"passive",{get:function(){Xp=!0}}),window.addEventListener("test",Br,Br),window.removeEventListener("test",Br,Br)}catch{Xp=!1}var Br,ua=null,Zm=null,Nu=null;function yx(){if(Nu)return Nu;var e,t=Zm,n=t.length,i,s="value"in ua?ua.value:ua.textContent,a=s.length;for(e=0;e<n&&t[e]===s[e];e++);var r=n-e;for(i=1;i<=r&&t[n-i]===s[a-i];i++);return Nu=s.slice(e,1<i?1-i:void 0)}function Du(e){var t=e.keyCode;return"charCode"in e?(e=e.charCode,e===0&&t===13&&(e=13)):e=t,e===10&&(e=13),32<=e||e===13?e:0}function fu(){return!0}function Sv(){return!1}function Hn(e){function t(n,i,s,a,r){this._reactName=n,this._targetInst=s,this.type=i,this.nativeEvent=a,this.target=r,this.currentTarget=null;for(var o in e)e.hasOwnProperty(o)&&(n=e[o],this[o]=n?n(a):a[o]);return this.isDefaultPrevented=(a.defaultPrevented!=null?a.defaultPrevented:a.returnValue===!1)?fu:Sv,this.isPropagationStopped=Sv,this}return Ee(t.prototype,{preventDefault:function(){this.defaultPrevented=!0;var n=this.nativeEvent;n&&(n.preventDefault?n.preventDefault():typeof n.returnValue!="unknown"&&(n.returnValue=!1),this.isDefaultPrevented=fu)},stopPropagation:function(){var n=this.nativeEvent;n&&(n.stopPropagation?n.stopPropagation():typeof n.cancelBubble!="unknown"&&(n.cancelBubble=!0),this.isPropagationStopped=fu)},persist:function(){},isPersistent:fu}),t}var Na={eventPhase:0,bubbles:0,cancelable:0,timeStamp:function(e){return e.timeStamp||Date.now()},defaultPrevented:0,isTrusted:0},Eh=Hn(Na),cc=Ee({},Na,{view:0,detail:0}),yT=Hn(cc),rp,op,yl,Th=Ee({},cc,{screenX:0,screenY:0,clientX:0,clientY:0,pageX:0,pageY:0,ctrlKey:0,shiftKey:0,altKey:0,metaKey:0,getModifierState:Km,button:0,buttons:0,relatedTarget:function(e){return e.relatedTarget===void 0?e.fromElement===e.srcElement?e.toElement:e.fromElement:e.relatedTarget},movementX:function(e){return"movementX"in e?e.movementX:(e!==yl&&(yl&&e.type==="mousemove"?(rp=e.screenX-yl.screenX,op=e.screenY-yl.screenY):op=rp=0,yl=e),rp)},movementY:function(e){return"movementY"in e?e.movementY:op}}),bv=Hn(Th),xT=Ee({},Th,{dataTransfer:0}),ST=Hn(xT),bT=Ee({},cc,{relatedTarget:0}),lp=Hn(bT),MT=Ee({},Na,{animationName:0,elapsedTime:0,pseudoElement:0}),ET=Hn(MT),TT=Ee({},Na,{clipboardData:function(e){return"clipboardData"in e?e.clipboardData:window.clipboardData}}),AT=Hn(TT),wT=Ee({},Na,{data:0}),Mv=Hn(wT),CT={Esc:"Escape",Spacebar:" ",Left:"ArrowLeft",Up:"ArrowUp",Right:"ArrowRight",Down:"ArrowDown",Del:"Delete",Win:"OS",Menu:"ContextMenu",Apps:"ContextMenu",Scroll:"ScrollLock",MozPrintableKey:"Unidentified"},RT={8:"Backspace",9:"Tab",12:"Clear",13:"Enter",16:"Shift",17:"Control",18:"Alt",19:"Pause",20:"CapsLock",27:"Escape",32:" ",33:"PageUp",34:"PageDown",35:"End",36:"Home",37:"ArrowLeft",38:"ArrowUp",39:"ArrowRight",40:"ArrowDown",45:"Insert",46:"Delete",112:"F1",113:"F2",114:"F3",115:"F4",116:"F5",117:"F6",118:"F7",119:"F8",120:"F9",121:"F10",122:"F11",123:"F12",144:"NumLock",145:"ScrollLock",224:"Meta"},NT={Alt:"altKey",Control:"ctrlKey",Meta:"metaKey",Shift:"shiftKey"};function DT(e){var t=this.nativeEvent;return t.getModifierState?t.getModifierState(e):(e=NT[e])?!!t[e]:!1}function Km(){return DT}var LT=Ee({},cc,{key:function(e){if(e.key){var t=CT[e.key]||e.key;if(t!=="Unidentified")return t}return e.type==="keypress"?(e=Du(e),e===13?"Enter":String.fromCharCode(e)):e.type==="keydown"||e.type==="keyup"?RT[e.keyCode]||"Unidentified":""},code:0,location:0,ctrlKey:0,shiftKey:0,altKey:0,metaKey:0,repeat:0,locale:0,getModifierState:Km,charCode:function(e){return e.type==="keypress"?Du(e):0},keyCode:function(e){return e.type==="keydown"||e.type==="keyup"?e.keyCode:0},which:function(e){return e.type==="keypress"?Du(e):e.type==="keydown"||e.type==="keyup"?e.keyCode:0}}),UT=Hn(LT),OT=Ee({},Th,{pointerId:0,width:0,height:0,pressure:0,tangentialPressure:0,tiltX:0,tiltY:0,twist:0,pointerType:0,isPrimary:0}),Ev=Hn(OT),IT=Ee({},Na,{submitter:0}),PT=Hn(IT),FT=Ee({},cc,{touches:0,targetTouches:0,changedTouches:0,altKey:0,metaKey:0,ctrlKey:0,shiftKey:0,getModifierState:Km}),BT=Hn(FT),zT=Ee({},Na,{propertyName:0,elapsedTime:0,pseudoElement:0}),HT=Hn(zT),GT=Ee({},Th,{deltaX:function(e){return"deltaX"in e?e.deltaX:"wheelDeltaX"in e?-e.wheelDeltaX:0},deltaY:function(e){return"deltaY"in e?e.deltaY:"wheelDeltaY"in e?-e.wheelDeltaY:"wheelDelta"in e?-e.wheelDelta:0},deltaZ:0,deltaMode:0}),VT=Hn(GT),kT=Ee({},Na,{newState:0,oldState:0,source:0}),XT=Hn(kT),WT=[9,13,27,32],Jm=Ds&&"CompositionEvent"in window,Rl=null;Ds&&"documentMode"in document&&(Rl=document.documentMode);var qT=Ds&&"TextEvent"in window&&!Rl,xx=Ds&&(!Jm||Rl&&8<Rl&&11>=Rl),Tv=" ",Av=!1;function Sx(e,t){switch(e){case"keyup":return WT.indexOf(t.keyCode)!==-1;case"keydown":return t.keyCode!==229;case"keypress":case"mousedown":case"focusout":return!0;default:return!1}}function bx(e){return e=e.detail,typeof e=="object"&&"data"in e?e.data:null}var Zr=!1;function YT(e,t){switch(e){case"compositionend":return bx(t);case"keypress":return t.which!==32?null:(Av=!0,Tv);case"textInput":return e=t.data,e===Tv&&Av?null:e;default:return null}}function ZT(e,t){if(Zr)return e==="compositionend"||!Jm&&Sx(e,t)?(e=yx(),Nu=Zm=ua=null,Zr=!1,e):null;switch(e){case"paste":return null;case"keypress":if(!(t.ctrlKey||t.altKey||t.metaKey)||t.ctrlKey&&t.altKey){if(t.char&&1<t.char.length)return t.char;if(t.which)return String.fromCharCode(t.which)}return null;case"compositionend":return xx&&t.locale!=="ko"?null:t.data;default:return null}}var KT={color:!0,date:!0,datetime:!0,"datetime-local":!0,email:!0,month:!0,number:!0,password:!0,range:!0,search:!0,tel:!0,text:!0,time:!0,url:!0,week:!0};function wv(e){var t=e&&e.nodeName&&e.nodeName.toLowerCase();return t==="input"?!!KT[e.type]:t==="textarea"}function Mx(e,t,n,i){Yr?so?so.push(i):so=[i]:Yr=i,t=yh(t,"onChange"),0<t.length&&(n=new Eh("onChange","change",null,n,i),e.push({event:n,listeners:t}))}var Nl=null,Xl=null;function JT(e){vb(e,0)}function Ah(e){var t=Al(e);if(dx(t))return e}function Cv(e,t){if(e==="change")return t}var Ex=!1;Ds&&(Ds?(pu="oninput"in document,pu||(cp=document.createElement("div"),cp.setAttribute("oninput","return;"),pu=typeof cp.oninput=="function"),du=pu):du=!1,Ex=du&&(!document.documentMode||9<document.documentMode));var du,pu,cp;function Rv(){Nl&&(Nl.detachEvent("onpropertychange",Tx),Xl=Nl=null)}function Tx(e){if(e.propertyName==="value"&&Ah(Xl)){var t=[];Mx(t,Xl,e,Ym(e)),vx(JT,t)}}function QT(e,t,n){e==="focusin"?(Rv(),Nl=t,Xl=n,Nl.attachEvent("onpropertychange",Tx)):e==="focusout"&&Rv()}function jT(e){if(e==="selectionchange"||e==="keyup"||e==="keydown")return Ah(Xl)}function $T(e,t){if(e==="click")return Ah(t)}function tA(e,t){if(e==="input"||e==="change")return Ah(t)}function eA(e,t){return e===t&&(e!==0||1/e===1/t)||e!==e&&t!==t}var ui=typeof Object.is=="function"?Object.is:eA;function Wl(e,t){if(ui(e,t))return!0;if(typeof e!="object"||e===null||typeof t!="object"||t===null)return!1;var n=Object.keys(e),i=Object.keys(t);if(n.length!==i.length)return!1;for(i=0;i<n.length;i++){var s=n[i];if(!Hp.call(t,s)||!ui(e[s],t[s]))return!1}return!0}function Wp(e){if(e=e||(typeof document!="undefined"?document:void 0),typeof e=="undefined")return null;try{return e.activeElement||e.body}catch{return e.body}}function Nv(e){for(;e&&e.firstChild;)e=e.firstChild;return e}function Dv(e,t){var n=Nv(e);e=0;for(var i;n;){if(n.nodeType===3){if(i=e+n.textContent.length,e<=t&&i>=t)return{node:n,offset:t-e};e=i}t:{for(;n;){if(n.nextSibling){n=n.nextSibling;break t}n=n.parentNode}n=void 0}n=Nv(n)}}function Ax(e,t){return e&&t?e===t?!0:e&&e.nodeType===3?!1:t&&t.nodeType===3?Ax(e,t.parentNode):"contains"in e?e.contains(t):e.compareDocumentPosition?!!(e.compareDocumentPosition(t)&16):!1:!1}function wx(e){e=e!=null&&e.ownerDocument!=null&&e.ownerDocument.defaultView!=null?e.ownerDocument.defaultView:window;for(var t=Wp(e.document);t instanceof e.HTMLIFrameElement;){try{var n=typeof t.contentWindow.location.href=="string"}catch{n=!1}if(n)e=t.contentWindow;else break;t=Wp(e.document)}return t}function Qm(e){var t=e&&e.nodeName&&e.nodeName.toLowerCase();return t&&(t==="input"&&(e.type==="text"||e.type==="search"||e.type==="tel"||e.type==="url"||e.type==="password")||t==="textarea"||e.contentEditable==="true")}var nA=Ds&&"documentMode"in document&&11>=document.documentMode,Kr=null,qp=null,Dl=null,Yp=!1;function Lv(e,t,n){var i=n.window===n?n.document:n.nodeType===9?n:n.ownerDocument;Yp||Kr==null||Kr!==Wp(i)||(i=Kr,"selectionStart"in i&&Qm(i)?i={start:i.selectionStart,end:i.selectionEnd}:(i=(i.ownerDocument&&i.ownerDocument.defaultView||window).getSelection(),i={anchorNode:i.anchorNode,anchorOffset:i.anchorOffset,focusNode:i.focusNode,focusOffset:i.focusOffset}),Dl&&Wl(Dl,i)||(Dl=i,i=yh(qp,"onSelect"),0<i.length&&(t=new Eh("onSelect","select",null,t,n),e.push({event:t,listeners:i}),t.target=Kr)))}function Qa(e,t){var n={};return n[e.toLowerCase()]=t.toLowerCase(),n["Webkit"+e]="webkit"+t,n["Moz"+e]="moz"+t,n}var Jr={animationend:Qa("Animation","AnimationEnd"),animationiteration:Qa("Animation","AnimationIteration"),animationstart:Qa("Animation","AnimationStart"),transitionrun:Qa("Transition","TransitionRun"),transitionstart:Qa("Transition","TransitionStart"),transitioncancel:Qa("Transition","TransitionCancel"),transitionend:Qa("Transition","TransitionEnd")},up={},Cx={};Ds&&(Cx=document.createElement("div").style,"AnimationEvent"in window||(delete Jr.animationend.animation,delete Jr.animationiteration.animation,delete Jr.animationstart.animation),"TransitionEvent"in window||delete Jr.transitionend.transition);function yr(e){if(up[e])return up[e];if(!Jr[e])return e;var t=Jr[e],n;for(n in t)if(t.hasOwnProperty(n)&&n in Cx)return up[e]=t[n];return e}var Rx=yr("animationend"),Nx=yr("animationiteration"),Dx=yr("animationstart"),iA=yr("transitionrun"),sA=yr("transitionstart"),aA=yr("transitioncancel"),Lx=yr("transitionend"),Ux=new Map,Zp="abort auxClick beforeToggle cancel canPlay canPlayThrough click close contextMenu copy cut drag dragEnd dragEnter dragExit dragLeave dragOver dragStart drop durationChange emptied encrypted ended error fullscreenChange fullscreenError gotPointerCapture input invalid keyDown keyPress keyUp load loadedData loadedMetadata loadStart lostPointerCapture mouseDown mouseMove mouseOut mouseOver mouseUp paste pause play playing pointerCancel pointerDown pointerMove pointerOut pointerOver pointerUp progress rateChange reset resize seeked seeking stalled submit suspend timeUpdate touchCancel touchEnd touchStart volumeChange scroll toggle touchMove waiting wheel".split(" ");Zp.push("scrollEnd");function Bi(e,t){Ux.set(e,t),vr(t,[e])}var rA=0;function Ls(e,t){if(e.name!=null&&e.name!=="auto")return e.name;if(t.autoName!==null)return t.autoName;e=Fi.identifierPrefix;var n=rA++;return e="_"+e+"t_"+n.toString(32)+"_",t.autoName=e}function Uv(e){if(e==null||typeof e=="string")return e;var t=null,n=ho;if(n!==null)for(var i=0;i<n.length;i++){var s=e[n[i]];if(s!=null){if(s==="none")return"none";t=t==null?s:t+(" "+s)}}return t==null?e.default:t}function Bs(e,t){return e=Uv(e),t=Uv(t),t==null?e==="auto"?null:e:t==="auto"?null:t}var ju=typeof reportError=="function"?reportError:function(e){if(typeof window=="object"&&typeof window.ErrorEvent=="function"){var t=new window.ErrorEvent("error",{bubbles:!0,cancelable:!0,message:typeof e=="object"&&e!==null&&typeof e.message=="string"?String(e.message):String(e),error:e});if(!window.dispatchEvent(t))return}else if(typeof process=="object"&&typeof process.emit=="function"){process.emit("uncaughtException",e);return}console.error(e)},xi=[],Qr=0,jm=0;function wh(){for(var e=Qr,t=jm=Qr=0;t<e;){var n=xi[t];xi[t++]=null;var i=xi[t];xi[t++]=null;var s=xi[t];xi[t++]=null;var a=xi[t];if(xi[t++]=null,i!==null&&s!==null){var r=i.pending;r===null?s.next=s:(s.next=r.next,r.next=s),i.pending=s}a!==0&&Ox(n,s,a)}}function Ch(e,t,n,i){xi[Qr++]=e,xi[Qr++]=t,xi[Qr++]=n,xi[Qr++]=i,jm|=i,e.lanes|=i,e=e.alternate,e!==null&&(e.lanes|=i)}function $m(e,t,n,i){return Ch(e,t,n,i),$u(e)}function xr(e,t){return Ch(e,null,null,t),$u(e)}function Ox(e,t,n){e.lanes|=n;var i=e.alternate;i!==null&&(i.lanes|=n);for(var s=!1,a=e.return;a!==null;)a.childLanes|=n,i=a.alternate,i!==null&&(i.childLanes|=n),a.tag===22&&(e=a.stateNode,e===null||e._visibility&1||(s=!0)),e=a,a=a.return;return e.tag===3?(a=e.stateNode,s&&t!==null&&(s=31-li(n),e=a.hiddenUpdates,i=e[s],i===null?e[s]=[t]:i.push(t),t.lane=n|536870912),a):null}function $u(e){if(50<Gl)throw Gl=0,Gu=null,Error(et(185));for(var t=e.return;t!==null;)e=t,t=e.return;return e.tag===3?e.stateNode:null}var jr={};function oA(e,t,n,i){this.tag=e,this.key=n,this.sibling=this.child=this.return=this.stateNode=this.type=this.elementType=null,this.index=0,this.refCleanup=this.ref=null,this.pendingProps=t,this.dependencies=this.memoizedState=this.updateQueue=this.memoizedProps=null,this.mode=i,this.subtreeFlags=this.flags=0,this.deletions=null,this.childLanes=this.lanes=0,this.alternate=null}function Jn(e,t,n,i){return new oA(e,t,n,i)}function tg(e){return e=e.prototype,!(!e||!e.isReactComponent)}function Rs(e,t){var n=e.alternate;return n===null?(n=Jn(e.tag,t,e.key,e.mode),n.elementType=e.elementType,n.type=e.type,n.stateNode=e.stateNode,n.alternate=e,e.alternate=n):(n.pendingProps=t,n.type=e.type,n.flags=0,n.subtreeFlags=0,n.deletions=null),n.flags=e.flags&1206910976,n.childLanes=e.childLanes,n.lanes=e.lanes,n.child=e.child,n.memoizedProps=e.memoizedProps,n.memoizedState=e.memoizedState,n.updateQueue=e.updateQueue,t=e.dependencies,n.dependencies=t===null?null:{lanes:t.lanes,firstContext:t.firstContext},n.sibling=e.sibling,n.index=e.index,n.ref=e.ref,n.refCleanup=e.refCleanup,n}function Ix(e,t){e.flags&=1206910978;var n=e.alternate;return n===null?(e.childLanes=0,e.lanes=t,e.child=null,e.subtreeFlags=0,e.memoizedProps=null,e.memoizedState=null,e.updateQueue=null,e.dependencies=null,e.stateNode=null):(e.childLanes=n.childLanes,e.lanes=n.lanes,e.child=n.child,e.subtreeFlags=0,e.deletions=null,e.memoizedProps=n.memoizedProps,e.memoizedState=n.memoizedState,e.updateQueue=n.updateQueue,e.type=n.type,t=n.dependencies,e.dependencies=t===null?null:{lanes:t.lanes,firstContext:t.firstContext}),e}function Lu(e,t,n,i,s,a){var r=0;if(i=e,typeof i=="function")tg(i)&&(r=1);else if(typeof i=="string")r=Uw(e,n,as.current)?26:e==="html"||e==="head"||e==="body"?27:5;else t:switch(i){case Ip:return e=Jn(31,n,t,s),e.elementType=Ip,e.lanes=a,e;case Wr:return ar(n.children,s,a,t);case jy:r=8,s|=24;break;case Lp:return e=Jn(12,n,t,s|2),e.elementType=Lp,e.lanes=a,e;case Up:return e=Jn(13,n,t,s),e.elementType=Up,e.lanes=a,e;case Op:return e=Jn(19,n,t,s),e.elementType=Op,e.lanes=a,e;case ZE:case Pp:return e=s|32,e=Jn(30,n,t,e),e.elementType=Pp,e.lanes=a,e.stateNode={autoName:null,paired:null,clones:null,ref:null},e;default:if(typeof i=="object"&&i!==null)switch(i.$$typeof){case es:r=10;break t;case $y:r=9;break t;case Gm:r=11;break t;case Vm:r=14;break t;case ra:r=16,i=null;break t}r=29,n=Error(et(130,e===null?"null":typeof e,"")),i=null}return t=Jn(r,n,t,s),t.elementType=e,t.type=i,t.lanes=a,t}function ar(e,t,n,i){return e=Jn(7,e,i,t),e.lanes=n,e}function hp(e,t,n){return e=Jn(6,e,null,t),e.lanes=n,e}function Px(e){var t=Jn(18,null,null,0);return t.stateNode=e,t}function fp(e,t,n){return t=Jn(4,e.children!==null?e.children:[],e.key,t),t.lanes=n,t.stateNode={containerInfo:e.containerInfo,pendingChildren:null,implementation:e.implementation},t}var Ov=new WeakMap;function Ei(e,t){if(typeof e=="object"&&e!==null){var n=Ov.get(e);return n!==void 0?n:(t={value:e,source:t,stack:fv(t)},Ov.set(e,t),t)}return{value:e,source:t,stack:fv(t)}}var $r=[],to=0,th=null,ql=0,Si=[],bi=0,Ta=null,is=1,ss="";function ws(e,t){$r[to++]=ql,$r[to++]=th,th=e,ql=t}function Fx(e,t,n){Si[bi++]=is,Si[bi++]=ss,Si[bi++]=Ta,Ta=e;var i=is;e=ss;var s=32-li(i)-1;i&=~(1<<s),n+=1;var a=32-li(t)+s;if(30<a){var r=s-s%5;a=(i&(1<<r)-1).toString(32),i>>=r,s-=r,is=1<<32-li(t)+s|n<<s|i,ss=a+e}else is=1<<a|n<<s|i,ss=e}function Rh(e){e.return!==null&&(ws(e,1),Fx(e,1,0))}function eg(e){for(;e===th;)th=$r[--to],$r[to]=null,ql=$r[--to],$r[to]=null;for(;e===Ta;)Ta=Si[--bi],Si[bi]=null,ss=Si[--bi],Si[bi]=null,is=Si[--bi],Si[bi]=null}function Bx(e,t){Si[bi++]=is,Si[bi++]=ss,Si[bi++]=Ta,is=t.id,ss=t.overflow,Ta=e}var cn=null,De=null,Jt=!1,ga=null,Ti=!1,Kp=Error(et(519));function Aa(e){var t=Error(et(418,1<arguments.length&&arguments[1]!==void 0&&arguments[1]?"text":"HTML",""));throw Yl(Ei(t,e)),Kp}function Iv(e){var t=e.stateNode,n=e.type,i=e.memoizedProps;switch(t[gn]=e,t[$n]=i,n){case"dialog":jt("cancel",t),jt("close",t);break;case"iframe":case"object":case"embed":jt("load",t);break;case"video":case"audio":for(n=0;n<Ql.length;n++)jt(Ql[n],t);break;case"source":jt("error",t);break;case"img":case"image":case"link":jt("error",t),jt("load",t);break;case"details":jt("toggle",t);break;case"input":jt("invalid",t),px(t,i.value,i.defaultValue,i.checked,i.defaultChecked,i.type,i.name,!0);break;case"select":jt("invalid",t);break;case"textarea":jt("invalid",t),gx(t,i.value,i.defaultValue,i.children)}n=i.children,typeof n!="string"&&typeof n!="number"&&typeof n!="bigint"||t.textContent===""+n||i.suppressHydrationWarning===!0||xb(t.textContent,n)?(i.popover!=null&&(jt("beforetoggle",t),jt("toggle",t)),i.onScroll!=null&&jt("scroll",t),i.onScrollEnd!=null&&jt("scrollend",t),i.onClick!=null&&(t.onclick=ns),t=!0):t=!1,t||Aa(e,!0)}function eh(e){for(cn=e.return;cn;)switch(cn.tag){case 5:case 31:case 13:Ti=!1;return;case 27:case 3:Ti=!0;return;default:cn=cn.return}}function zr(e){if(e!==cn)return!1;if(!Jt)return eh(e),Jt=!0,!1;var t=e.tag,n;if((n=t!==3&&t!==27)&&((n=t===5)&&(n=e.type,n=!(n!=="form"&&n!=="button")||Um(e.type,e.memoizedProps)),n=!n),n&&De&&Aa(e),eh(e),t===13){if(e=e.memoizedState,e=e!==null?e.dehydrated:null,!e)throw Error(et(317));De=Dy(e)}else if(t===31){if(e=e.memoizedState,e=e!==null?e.dehydrated:null,!e)throw Error(et(317));De=Dy(e)}else t===27?(t=De,Da(e.type)?(e=Fm,Fm=null,De=e):De=t):De=cn?Ai(e.stateNode.nextSibling):null;return!0}function cr(){De=cn=null,Jt=!1}function dp(){var e=ga;return e!==null&&(Zn===null?Zn=e:Zn.push.apply(Zn,e),ga=null),e}function Yl(e){ga===null?ga=[e]:ga.push(e)}var Jp=ls(null),Sr=null,Cs=null;function ha(e,t,n){Le(Jp,t._currentValue),t._currentValue=n}function Ns(e){e._currentValue=Jp.current,vn(Jp)}function Uu(e,t,n){for(;e!==null;){var i=e.alternate;if((e.childLanes&t)!==t?(e.childLanes|=t,i!==null&&(i.childLanes|=t)):i!==null&&(i.childLanes&t)!==t&&(i.childLanes|=t),e===n)break;e=e.return}}function Qp(e,t,n,i){var s=e.child;for(s!==null&&(s.return=e);s!==null;){var a=s.dependencies;if(a!==null){var r=s.child;a=a.firstContext;t:for(;a!==null;){var o=a;a=s;for(var l=0;l<t.length;l++)if(o.context===t[l]){a.lanes|=n,o=a.alternate,o!==null&&(o.lanes|=n),Uu(a.return,n,e),i||(r=null);break t}a=o.next}}else if(s.tag===18){if(r=s.return,r===null)throw Error(et(341));r.lanes|=n,a=r.alternate,a!==null&&(a.lanes|=n),Uu(r,n,e),r=null}else s.tag===13&&s.memoizedState!==null&&s.memoizedState.dehydrated===null?(s.lanes|=n,r=s.alternate,r!==null&&(r.lanes|=n),Uu(s.return,n,e),r=s.child,r=r!==null?r.sibling:null):r=s.child;if(r!==null)r.return=s;else for(r=s;r!==null;){if(r===e){r=null;break}if(s=r.sibling,s!==null){s.return=r.return,r=s;break}r=r.return}s=r}}function ur(e,t,n,i){e=null;for(var s=t,a=!1;s!==null;){if(!a){if((s.flags&524288)!==0)a=!0;else if((s.flags&262144)!==0)break}if(s.tag===10){var r=s.alternate;if(r===null)throw Error(et(387));if(r=r.memoizedProps,r!==null){var o=s.type;ui(s.pendingProps.value,r.value)||(e!==null?e.push(o):e=[o])}}else if(s===Yu.current){if(r=s.alternate,r===null)throw Error(et(387));r.memoizedState.memoizedState!==s.memoizedState.memoizedState&&(e!==null?e.push(Mo):e=[Mo])}s=s.return}return e!==null&&Qp(t,e,n,i),t.flags|=262144,e!==null}function nh(e){for(e=e.firstContext;e!==null;){if(!ui(e.context._currentValue,e.memoizedValue))return!0;e=e.next}return!1}function hr(e){Sr=e,Cs=null,e=e.dependencies,e!==null&&(e.firstContext=null)}function _n(e){return zx(Sr,e)}function mu(e,t){return Sr===null&&hr(e),zx(e,t)}function zx(e,t){var n=t._currentValue;if(t={context:t,memoizedValue:n,next:null},Cs===null){if(e===null)throw Error(et(308));Cs=t,e.dependencies={lanes:0,firstContext:t},e.flags|=524288}else Cs=Cs.next=t;return n}var lA=typeof AbortController!="undefined"?AbortController:function(){var e=[],t=this.signal={aborted:!1,addEventListener:function(n,i){e.push(i)}};this.abort=function(){t.aborted=!0,e.forEach(function(n){return n()})}},cA=$e.unstable_scheduleCallback,uA=$e.unstable_NormalPriority,Ze={$$typeof:es,Consumer:null,Provider:null,_currentValue:null,_currentValue2:null,_threadCount:0};function ng(){return{controller:new lA,data:new Map,refCount:0}}function uc(e){e.refCount--,e.refCount===0&&cA(uA,function(){e.controller.abort()})}function Pv(e,t){if((e.pendingLanes&4194048)!==0){var n=e.transitionTypes;for(n===null&&(n=e.transitionTypes=[]),e=0;e<t.length;e++){var i=t[e];n.indexOf(i)===-1&&n.push(i)}}}var wl=null;function hA(e){var t=e.transitionTypes;return e.transitionTypes=null,t}var Ll=null,jp=0,fr=0,ao=null;function fA(e,t){if(Ll===null){var n=Ll=[];jp=0,fr=Ng(),ao={status:"pending",value:void 0,then:function(i){n.push(i)}}}return jp++,t.then(Fv,Fv),t}function Fv(){if(--jp===0&&(wl=null,Ll!==null)){ao!==null&&(ao.status="fulfilled");var e=Ll;Ll=null,fr=0,ao=null;for(var t=0;t<e.length;t++)(0,e[t])()}}function dA(e,t){var n=[],i={status:"pending",value:null,reason:null,then:function(s){n.push(s)}};return e.then(function(){i.status="fulfilled",i.value=t;for(var s=0;s<n.length;s++)(0,n[s])(t)},function(s){for(i.status="rejected",i.reason=s,s=0;s<n.length;s++)(0,n[s])(void 0)}),i}var Bv=Ft.S;Ft.S=function(e,t){if(ib=ri(),typeof t=="object"&&t!==null&&typeof t.then=="function"&&fA(e,t),wl!==null)for(var n=xo;n!==null;)Pv(n,wl),n=n.next;if(n=e.types,n!==null){for(var i=xo;i!==null;)Pv(i,n),i=i.next;if(fr!==0){i=wl,i===null&&(i=wl=[]);for(var s=0;s<n.length;s++){var a=n[s];i.indexOf(a)===-1&&i.push(a)}}}Bv!==null&&Bv(e,t)};var rr=ls(null);function ig(){var e=rr.current;return e!==null?e:Me.pooledCache}function Ou(e,t){t===null?Le(rr,rr.current):Le(rr,t.pool)}function Hx(){var e=ig();return e===null?null:{parent:Ze._currentValue,pool:e}}var Co=Error(et(460)),sg=Error(et(474)),Nh=Error(et(542)),ih={then:function(){}};function zv(e){return e=e.status,e==="fulfilled"||e==="rejected"}function Gx(e,t,n){switch(n=e[n],n===void 0?e.push(t):n!==t&&(t.then(ns,ns),t=n),t.status){case"fulfilled":return t.value;case"rejected":throw e=t.reason,Gv(e),e===void 0&&!("reason"in t)?Error(et(600)):e;default:if(typeof t.status=="string")t.then(ns,ns);else{if(e=Me,e!==null&&100<e.shellSuspendCounter)throw Error(et(482));e=t,e.status="pending",e.then(function(i){if(t.status==="pending"){var s=t;s.status="fulfilled",s.value=i}},function(i){if(t.status==="pending"){var s=t;s.status="rejected",s.reason=i}})}switch(t.status){case"fulfilled":return t.value;case"rejected":throw e=t.reason,Gv(e),e}throw or=t,Co}}function tr(e){try{var t=e._init;return t(e._payload)}catch(n){throw n!==null&&typeof n=="object"&&typeof n.then=="function"?(or=n,Co):n}}var or=null;function Hv(){if(or===null)throw Error(et(459));var e=or;return or=null,e}function Gv(e){if(e===Co||e===Nh)throw Error(et(483))}var ro=null,Zl=0;function gu(e){var t=Zl;return Zl+=1,ro===null&&(ro=[]),Gx(ro,e,t)}function ia(e,t){t=t.props.ref,e.ref=t!==void 0?t:null}function _u(e,t){throw t.$$typeof===YE?Error(et(525)):(e=Object.prototype.toString.call(t),Error(et(31,e==="[object Object]"?"object with keys {"+Object.keys(t).join(", ")+"}":e)))}function Vx(e){function t(h,g){if(e){var y=h.deletions;y===null?(h.deletions=[g],h.flags|=16):y.push(g)}}function n(h,g){if(!e)return null;for(;g!==null;)t(h,g),g=g.sibling;return null}function i(h){for(var g=new Map;h!==null;)h.key===null?g.set(h.index,h):g.set(h.key,h),h=h.sibling;return g}function s(h,g){return h=Rs(h,g),h.index=0,h.sibling=null,h}function a(h,g,y){return h.index=y,e?(y=h.alternate,y!==null?(y=y.index,y<g?(h.flags|=2,g):y):(h.flags|=134217730,g)):(h.flags|=1048576,g)}function r(h){return e&&h.alternate===null&&(h.flags|=134217730),h}function o(h,g,y,x){return g===null||g.tag!==6?(g=hp(y,h.mode,x),g.return=h,g):(g=s(g,y),g.return=h,g)}function l(h,g,y,x){var T=y.type;return T===Wr?(h=f(h,g,y.props.children,x,y.key),ia(h,y),h):g!==null&&(g.elementType===T||typeof T=="object"&&T!==null&&T.$$typeof===ra&&tr(T)===g.type)?(g=s(g,y.props),ia(g,y),g.return=h,g):(g=Lu(y.type,y.key,y.props,null,h.mode,x),ia(g,y),g.return=h,g)}function c(h,g,y,x){return g===null||g.tag!==4||g.stateNode.containerInfo!==y.containerInfo||g.stateNode.implementation!==y.implementation?(g=fp(y,h.mode,x),g.return=h,g):(g=s(g,y.children||[]),g.return=h,g)}function f(h,g,y,x,T){return g===null||g.tag!==7?(g=ar(y,h.mode,x,T),g.return=h,g):(g=s(g,y),g.return=h,g)}function p(h,g,y){if(typeof g=="string"&&g!==""||typeof g=="number"||typeof g=="bigint")return g=hp(""+g,h.mode,y),g.return=h,g;if(typeof g=="object"&&g!==null){switch(g.$$typeof){case ou:return y=Lu(g.type,g.key,g.props,null,h.mode,y),ia(y,g),y.return=h,y;case El:return g=fp(g,h.mode,y),g.return=h,g;case ra:return g=tr(g),p(h,g,y)}if(Tl(g)||vl(g))return g=ar(g,h.mode,y,null),g.return=h,g;if(typeof g.then=="function")return p(h,gu(g),y);if(g.$$typeof===es)return p(h,mu(h,g),y);_u(h,g)}return null}function u(h,g,y,x){var T=g!==null?g.key:null;if(typeof y=="string"&&y!==""||typeof y=="number"||typeof y=="bigint")return T!==null?null:o(h,g,""+y,x);if(typeof y=="object"&&y!==null){switch(y.$$typeof){case ou:return y.key===T?l(h,g,y,x):null;case El:return y.key===T?c(h,g,y,x):null;case ra:return y=tr(y),u(h,g,y,x)}if(Tl(y)||vl(y))return T!==null?null:f(h,g,y,x,null);if(typeof y.then=="function")return u(h,g,gu(y),x);if(y.$$typeof===es)return u(h,g,mu(h,y),x);_u(h,y)}return null}function d(h,g,y,x,T){if(typeof x=="string"&&x!==""||typeof x=="number"||typeof x=="bigint")return h=h.get(y)||null,o(g,h,""+x,T);if(typeof x=="object"&&x!==null){switch(x.$$typeof){case ou:return h=h.get(x.key===null?y:x.key)||null,l(g,h,x,T);case El:return h=h.get(x.key===null?y:x.key)||null,c(g,h,x,T);case ra:return x=tr(x),d(h,g,y,x,T)}if(Tl(x)||vl(x))return h=h.get(y)||null,f(g,h,x,T,null);if(typeof x.then=="function")return d(h,g,y,gu(x),T);if(x.$$typeof===es)return d(h,g,y,mu(g,x),T);_u(g,x)}return null}function v(h,g,y,x){for(var T=null,A=null,_=g,E=g=0,R=null;_!==null&&E<y.length;E++){_.index>E?(R=_,_=null):R=_.sibling;var C=u(h,_,y[E],x);if(C===null){_===null&&(_=R);break}e&&_&&C.alternate===null&&t(h,_),g=a(C,g,E),A===null?T=C:A.sibling=C,A=C,_=R}if(E===y.length)return n(h,_),Jt&&ws(h,E),T;if(_===null){for(;E<y.length;E++)_=p(h,y[E],x),_!==null&&(g=a(_,g,E),A===null?T=_:A.sibling=_,A=_);return Jt&&ws(h,E),T}for(_=i(_);E<y.length;E++)R=d(_,h,E,y[E],x),R!==null&&(e&&(C=R.alternate,C!==null&&_.delete(C.key===null?E:C.key)),g=a(R,g,E),A===null?T=R:A.sibling=R,A=R);return e&&_.forEach(function(U){return t(h,U)}),Jt&&ws(h,E),T}function S(h,g,y,x){if(y==null)throw Error(et(151));for(var T=null,A=null,_=g,E=g=0,R=null,C=y.next();_!==null&&!C.done;E++,C=y.next()){_.index>E?(R=_,_=null):R=_.sibling;var U=u(h,_,C.value,x);if(U===null){_===null&&(_=R);break}e&&_&&U.alternate===null&&t(h,_),g=a(U,g,E),A===null?T=U:A.sibling=U,A=U,_=R}if(C.done)return n(h,_),Jt&&ws(h,E),T;if(_===null){for(;!C.done;E++,C=y.next())C=p(h,C.value,x),C!==null&&(g=a(C,g,E),A===null?T=C:A.sibling=C,A=C);return Jt&&ws(h,E),T}for(_=i(_);!C.done;E++,C=y.next())C=d(_,h,E,C.value,x),C!==null&&(e&&(R=C.alternate,R!==null&&_.delete(R.key===null?E:R.key)),g=a(C,g,E),A===null?T=C:A.sibling=C,A=C);return e&&_.forEach(function(P){return t(h,P)}),Jt&&ws(h,E),T}function m(h,g,y,x){if(typeof y=="object"&&y!==null&&y.type===Wr&&y.key===null&&y.props.ref===void 0&&(y=y.props.children),typeof y=="object"&&y!==null){switch(y.$$typeof){case ou:t:{for(var T=y.key;g!==null;){if(g.key===T){if(T=y.type,T===Wr){if(g.tag===7){n(h,g.sibling),x=s(g,y.props.children),ia(x,y),x.return=h,h=x;break t}}else if(g.elementType===T||typeof T=="object"&&T!==null&&T.$$typeof===ra&&tr(T)===g.type){n(h,g.sibling),x=s(g,y.props),ia(x,y),x.return=h,h=x;break t}n(h,g);break}else t(h,g);g=g.sibling}y.type===Wr?(x=ar(y.props.children,h.mode,x,y.key),ia(x,y),x.return=h,h=x):(x=Lu(y.type,y.key,y.props,null,h.mode,x),ia(x,y),x.return=h,h=x)}return r(h);case El:t:{for(T=y.key;g!==null;){if(g.key===T)if(g.tag===4&&g.stateNode.containerInfo===y.containerInfo&&g.stateNode.implementation===y.implementation){n(h,g.sibling),x=s(g,y.children||[]),x.return=h,h=x;break t}else{n(h,g);break}else t(h,g);g=g.sibling}x=fp(y,h.mode,x),x.return=h,h=x}return r(h);case ra:return y=tr(y),m(h,g,y,x)}if(Tl(y))return v(h,g,y,x);if(vl(y)){if(T=vl(y),typeof T!="function")throw Error(et(150));return y=T.call(y),S(h,g,y,x)}if(typeof y.then=="function")return m(h,g,gu(y),x);if(y.$$typeof===es)return m(h,g,mu(h,y),x);_u(h,y)}return typeof y=="string"&&y!==""||typeof y=="number"||typeof y=="bigint"?(y=""+y,g!==null&&g.tag===6?(n(h,g.sibling),x=s(g,y),x.return=h,h=x):(n(h,g),x=hp(y,h.mode,x),x.return=h,h=x),r(h)):n(h,g)}return function(h,g,y,x){try{Zl=0;var T=m(h,g,y,x);return ro=null,T}catch(_){if(_===Co||_===Nh)throw _;var A=Jn(29,_,null,h.mode);return A.lanes=x,A.return=h,A}}}var dr=Vx(!0),kx=Vx(!1),oa=!1;function ag(e){e.updateQueue={baseState:e.memoizedState,firstBaseUpdate:null,lastBaseUpdate:null,shared:{pending:null,lanes:0,hiddenCallbacks:null},callbacks:null}}function $p(e,t){e=e.updateQueue,t.updateQueue===e&&(t.updateQueue={baseState:e.baseState,firstBaseUpdate:e.firstBaseUpdate,lastBaseUpdate:e.lastBaseUpdate,shared:e.shared,callbacks:null})}function _a(e){return{lane:e,tag:0,payload:null,callback:null,next:null}}function va(e,t,n){var i=e.updateQueue;if(i===null)return null;if(i=i.shared,(ue&2)!==0){var s=i.pending;return s===null?t.next=t:(t.next=s.next,s.next=t),i.pending=t,t=$u(e),Ox(e,null,n),t}return Ch(e,i,t,n),$u(e)}function Ul(e,t,n){if(t=t.updateQueue,t!==null&&(t=t.shared,(n&4194048)!==0)){var i=t.lanes;i&=e.pendingLanes,n|=i,t.lanes=n,rx(e,n)}}function pp(e,t){var n=e.updateQueue,i=e.alternate;if(i!==null&&(i=i.updateQueue,n===i)){var s=null,a=null;if(n=n.firstBaseUpdate,n!==null){do{var r={lane:n.lane,tag:n.tag,payload:n.payload,callback:null,next:null};a===null?s=a=r:a=a.next=r,n=n.next}while(n!==null);a===null?s=a=t:a=a.next=t}else s=a=t;n={baseState:i.baseState,firstBaseUpdate:s,lastBaseUpdate:a,shared:i.shared,callbacks:i.callbacks},e.updateQueue=n;return}e=n.lastBaseUpdate,e===null?n.firstBaseUpdate=t:e.next=t,n.lastBaseUpdate=t}var tm=!1;function Ol(){if(tm){var e=ao;if(e!==null)throw e}}function Il(e,t,n,i){tm=!1;var s=e.updateQueue;oa=!1;var a=s.firstBaseUpdate,r=s.lastBaseUpdate,o=s.shared.pending;if(o!==null){s.shared.pending=null;var l=o,c=l.next;l.next=null,r===null?a=c:r.next=c,r=l;var f=e.alternate;f!==null&&(f=f.updateQueue,o=f.lastBaseUpdate,o!==r&&(o===null?f.firstBaseUpdate=c:o.next=c,f.lastBaseUpdate=l))}if(a!==null){var p=s.baseState;r=0,f=c=l=null,o=a;do{var u=o.lane&-536870913,d=u!==o.lane;if(d?(ie&u)===u:(i&u)===u){u!==0&&u===fr&&(tm=!0),f!==null&&(f=f.next={lane:0,tag:o.tag,payload:o.payload,callback:null,next:null});t:{var v=e,S=o;u=t;var m=n;switch(S.tag){case 1:if(v=S.payload,typeof v=="function"){p=v.call(m,p,u);break t}p=v;break t;case 3:v.flags=v.flags&-65537|128;case 0:if(v=S.payload,u=typeof v=="function"?v.call(m,p,u):v,u==null)break t;p=Ee({},p,u);break t;case 2:oa=!0}}u=o.callback,u!==null&&(e.flags|=64,d&&(e.flags|=8192),d=s.callbacks,d===null?s.callbacks=[u]:d.push(u))}else d={lane:u,tag:o.tag,payload:o.payload,callback:o.callback,next:null},f===null?(c=f=d,l=p):f=f.next=d,r|=u;if(o=o.next,o===null){if(o=s.shared.pending,o===null)break;d=o,o=d.next,d.next=null,s.lastBaseUpdate=d,s.shared.pending=null}}while(!0);f===null&&(l=p),s.baseState=l,s.firstBaseUpdate=c,s.lastBaseUpdate=f,a===null&&(s.shared.lanes=0),Ra|=r,e.lanes=r,e.memoizedState=p}}function Xx(e,t){if(typeof e!="function")throw Error(et(191,e));e.call(t)}function Wx(e,t){var n=e.callbacks;if(n!==null)for(e.callbacks=null,e=0;e<n.length;e++)Xx(n[e],t)}var wa=ls(null),sh=ls(0);function Vv(e,t){e=Ps,Le(sh,e),Le(wa,t),Ps=e|t.baseLanes}function em(){Le(sh,Ps),Le(wa,wa.current)}function rg(){Ps=sh.current,vn(wa),vn(sh)}var Sn=ls(null),wn=null;function ya(e){var t=e.alternate;Le(yn,yn.current&1),Le(Sn,e),wn===null&&(t===null||wa.current!==null||t.memoizedState!==null)&&(wn=e)}function nm(e){Le(yn,yn.current),Le(Sn,e),wn===null&&(wn=e)}function qx(e){e.tag===22?(Le(yn,yn.current),Le(Sn,e),wn===null&&(wn=e)):xa()}function xa(){Le(yn,yn.current),Le(Sn,Sn.current)}function ii(e){vn(Sn),wn===e&&(wn=null),vn(yn)}var yn=ls(0);function Kl(e,t){Le(Sn,Sn.current),Le(yn,t)}function og(e){vn(yn),vn(Sn),wn===e&&(wn=null)}function ah(e){for(var t=e;t!==null;){if(t.tag===13){var n=t.memoizedState;if(n!==null&&(n=n.dehydrated,n===null||Pm(n)||Og(n)))return t}else if(t.tag===19&&t.memoizedProps.revealOrder!=="independent"){if((t.flags&128)!==0)return t}else if(t.child!==null){t.child.return=t,t=t.child;continue}if(t===e)break;for(;t.sibling===null;){if(t.return===null||t.return===e)return null;t=t.return}t.sibling.return=t.return,t=t.sibling}return null}var Us=0,Wt=null,ve=null,Ye=null,rh=!1,oo=!1,pr=!1,oh=0,Jl=0,lo=null,pA=0;function Ve(){throw Error(et(321))}function lg(e,t){if(t===null)return!1;for(var n=0;n<t.length&&n<e.length;n++)if(!ui(e[n],t[n]))return!1;return!0}function cg(e,t,n,i,s,a){return Us=a,Wt=t,t.memoizedState=null,t.updateQueue=null,t.lanes=0,Ft.H=e===null||e.memoizedState===null?MS:ES,pr=!1,a=n(i,s),pr=!1,oo&&(a=Zx(t,n,i,s)),Yx(e),a}function Yx(e){Ft.H=lh;var t=ve!==null&&ve.next!==null;if(Us=0,Ye=ve=Wt=null,rh=!1,Jl=0,lo=null,t)throw Error(et(300));e===null||Ke||(e=e.dependencies,e!==null&&nh(e)&&(Ke=!0))}function Zx(e,t,n,i){Wt=e;var s=0;do{if(oo&&(lo=null),Jl=0,oo=!1,25<=s)throw Error(et(301));if(s+=1,Ye=ve=null,e.updateQueue!=null){var a=e.updateQueue;a.lastEffect=null,a.events=null,a.stores=null,a.memoCache!=null&&(a.memoCache.index=0)}Ft.H=bA,a=t(n,i)}while(oo);return a}function mA(){var e=Ft.H,t=e.useState()[0];return t=typeof t.then=="function"?hc(t):t,e=e.useState()[0],(ve!==null?ve.memoizedState:null)!==e&&(Wt.flags|=1024),t}function ug(){var e=oh!==0;return oh=0,e}function hg(e,t,n){t.updateQueue=e.updateQueue,t.flags&=-2053,e.lanes&=~n}function fg(e){if(rh){for(e=e.memoizedState;e!==null;){var t=e.queue;t!==null&&(t.pending=null),e=e.next}rh=!1}Us=0,Ye=ve=Wt=null,oo=!1,Jl=oh=0,lo=null}function zn(){var e={memoizedState:null,baseState:null,baseQueue:null,queue:null,next:null};return Ye===null?Wt.memoizedState=Ye=e:Ye=Ye.next=e,Ye}function Xe(){if(ve===null){var e=Wt.alternate;e=e!==null?e.memoizedState:null}else e=ve.next;var t=Ye===null?Wt.memoizedState:Ye.next;if(t!==null)Ye=t,ve=e;else{if(e===null)throw Wt.alternate===null?Error(et(467)):Error(et(310));ve=e,e={memoizedState:ve.memoizedState,baseState:ve.baseState,baseQueue:ve.baseQueue,queue:ve.queue,next:null},Ye===null?Wt.memoizedState=Ye=e:Ye=Ye.next=e}return Ye}function Dh(){return{lastEffect:null,events:null,stores:null,memoCache:null}}function hc(e){var t=Jl;return Jl+=1,lo===null&&(lo=[]),e=Gx(lo,e,t),t=Wt,(Ye===null?t.memoizedState:Ye.next)===null&&(t=t.alternate,Ft.H=t===null||t.memoizedState===null?MS:ES),e}function Lh(e){if(e!==null&&typeof e=="object"){if(typeof e.then=="function")return hc(e);if(e.$$typeof===JE)return;if(e.$$typeof===es)return _n(e)}throw Error(et(438,String(e)))}function dg(e){var t=null,n=Wt.updateQueue;if(n!==null&&(t=n.memoCache),t==null){var i=Wt.alternate;i!==null&&(i=i.updateQueue,i!==null&&(i=i.memoCache,i!=null&&(t={data:i.data.map(function(s){return s.slice()}),index:0})))}if(t==null&&(t={data:[],index:0}),n===null&&(n=Dh(),Wt.updateQueue=n),n.memoCache=t,n=t.data[t.index],n===void 0)for(n=t.data[t.index]=Array(e),i=0;i<e;i++)n[i]=KE;return t.index++,n}function Os(e,t){return typeof t=="function"?t(e):t}function Iu(e){var t=Xe();return pg(t,ve,e)}function pg(e,t,n){var i=e.queue;if(i===null)throw Error(et(311));i.lastRenderedReducer=n;var s=e.baseQueue,a=i.pending;if(a!==null){if(s!==null){var r=s.next;s.next=a.next,a.next=r}t.baseQueue=s=a,i.pending=null}if(a=e.baseState,s===null)e.memoizedState=a;else{t=s.next;var o=r=null,l=null,c=t,f=!1;do{var p=c.lane&-536870913;if(p!==c.lane?(ie&p)===p:(Us&p)===p){var u=c.revertLane;if(u===0)l!==null&&(l=l.next={lane:0,revertLane:0,gesture:null,action:c.action,hasEagerState:c.hasEagerState,eagerState:c.eagerState,next:null}),p===fr&&(f=!0);else if((Us&u)===u){c=c.next,u===fr&&(f=!0);continue}else p={lane:0,revertLane:c.revertLane,gesture:null,action:c.action,hasEagerState:c.hasEagerState,eagerState:c.eagerState,next:null},l===null?(o=l=p,r=a):l=l.next=p,Wt.lanes|=u,Ra|=u;p=c.action,pr&&n(a,p),a=c.hasEagerState?c.eagerState:n(a,p)}else u={lane:p,revertLane:c.revertLane,gesture:c.gesture,action:c.action,hasEagerState:c.hasEagerState,eagerState:c.eagerState,next:null},l===null?(o=l=u,r=a):l=l.next=u,Wt.lanes|=p,Ra|=p;c=c.next}while(c!==null&&c!==t);if(l===null?r=a:l.next=o,!ui(a,e.memoizedState)&&(Ke=!0,f&&(n=ao,n!==null)))throw n;e.memoizedState=a,e.baseState=r,e.baseQueue=l,i.lastRenderedState=a}return s===null&&(i.lanes=0),[e.memoizedState,i.dispatch]}function mp(e){var t=Xe(),n=t.queue;if(n===null)throw Error(et(311));n.lastRenderedReducer=e;var i=n.dispatch,s=n.pending,a=t.memoizedState;if(s!==null){n.pending=null;var r=s=s.next;do a=e(a,r.action),r=r.next;while(r!==s);ui(a,t.memoizedState)||(Ke=!0),t.memoizedState=a,t.baseQueue===null&&(t.baseState=a),n.lastRenderedState=a}return[a,i]}function Kx(e,t,n){var i=Wt,s=Xe(),a=Jt;if(a){if(n===void 0)throw Error(et(407));n=n()}else n=t();var r=!ui((ve||s).memoizedState,n);if(r&&(s.memoizedState=n,Ke=!0),s=s.queue,mg(jx.bind(null,i,s,e),[e]),e=s.getSnapshot!==t||r||Ye!==null&&(Ye.memoizedState.tag&1)!==0,go(e?9:8,{destroy:void 0},Qx.bind(null,i,s,n,t),null),e){if(i.flags|=2048,Me===null)throw Error(et(349));a||(Us&127)!==0||Jx(i,t,n)}return n}function Jx(e,t,n){e.flags|=16384,e={getSnapshot:t,value:n},t=Wt.updateQueue,t===null?(t=Dh(),Wt.updateQueue=t,t.stores=[e]):(n=t.stores,n===null?t.stores=[e]:n.push(e))}function Qx(e,t,n,i){t.value=n,t.getSnapshot=i,$x(t)&&tS(e)}function jx(e,t,n){return n(function(){$x(t)&&tS(e)})}function $x(e){var t=e.getSnapshot;e=e.value;try{var n=t();return!ui(e,n)}catch{return!0}}function tS(e){var t=xr(e,2);t!==null&&Qn(t,e,2)}function im(e){var t=zn();if(typeof e=="function"){var n=e;if(e=n(),pr){ca(!0);try{n()}finally{ca(!1)}}}return t.memoizedState=t.baseState=e,t.queue={pending:null,lanes:0,dispatch:null,lastRenderedReducer:Os,lastRenderedState:e},t}function eS(e,t,n,i){return e.baseState=n,pg(e,ve,typeof i=="function"?i:Os)}function gA(e,t,n,i,s){if(Oh(e))throw Error(et(485));if(e=t.action,e!==null){var a={payload:s,action:e,next:null,isTransition:!0,status:"pending",value:null,reason:null,listeners:[],then:function(r){a.listeners.push(r)}};Ft.T!==null?n(!0):a.isTransition=!1,i(a),n=t.pending,n===null?(a.next=t.pending=a,nS(t,a)):(a.next=n.next,t.pending=n.next=a)}}function nS(e,t){var n=t.action,i=t.payload,s=e.state;if(t.isTransition){var a=Ft.T,r={};r.types=a!==null?a.types:null,Ft.T=r;try{var o=n(s,i),l=Ft.S;l!==null&&l(r,o),kv(e,t,o)}catch(c){sm(e,t,c)}finally{a!==null&&r.types!==null&&(a.types=r.types),Ft.T=a}}else try{a=n(s,i),kv(e,t,a)}catch(c){sm(e,t,c)}}function kv(e,t,n){n!==null&&typeof n=="object"&&typeof n.then=="function"?n.then(function(i){Xv(e,t,i)},function(i){return sm(e,t,i)}):Xv(e,t,n)}function Xv(e,t,n){t.status="fulfilled",t.value=n,iS(t),e.state=n,t=e.pending,t!==null&&(n=t.next,n===t?e.pending=null:(n=n.next,t.next=n,nS(e,n)))}function sm(e,t,n){var i=e.pending;if(e.pending=null,i!==null){i=i.next;do t.status="rejected",t.reason=n,iS(t),t=t.next;while(t!==i)}e.action=null}function iS(e){e=e.listeners;for(var t=0;t<e.length;t++)(0,e[t])()}function sS(e,t){return t}function Wv(e,t){if(Jt){var n=Me.formState;if(n!==null){t:{var i=Wt;if(Jt){if(De){e:{for(var s=De,a=Ti;s.nodeType!==8;){if(!a){s=null;break e}if(s=Ai(s.nextSibling),s===null){s=null;break e}}a=s.data,s=a==="F!"||a==="F"?s:null}if(s){De=Ai(s.nextSibling),i=s.data==="F!";break t}}Aa(i)}i=!1}i&&(t=n[0])}}return n=zn(),n.memoizedState=n.baseState=t,i={pending:null,lanes:0,dispatch:null,lastRenderedReducer:sS,lastRenderedState:t},n.queue=i,n=xS.bind(null,Wt,i),i.dispatch=n,i=im(!1),a=yg.bind(null,Wt,!1,i.queue),i=zn(),s={state:t,dispatch:null,action:e,pending:null},i.queue=s,n=gA.bind(null,Wt,s,a,n),s.dispatch=n,i.memoizedState=e,[t,n,!1]}function qv(e){var t=Xe();return aS(t,ve,e)}function aS(e,t,n){if(t=pg(e,t,sS)[0],e=Iu(Os)[0],typeof t=="object"&&t!==null&&typeof t.then=="function")try{var i=hc(t)}catch(r){throw r===Co?Nh:r}else i=t;t=Xe();var s=t.queue,a=s.dispatch;return n!==t.memoizedState&&(Wt.flags|=2048,go(9,{destroy:void 0},_A.bind(null,s,n),null)),[i,a,e]}function _A(e,t){e.action=t}function Yv(e){var t=Xe(),n=ve;if(n!==null)return aS(t,n,e);Xe(),t=t.memoizedState,n=Xe();var i=n.queue.dispatch;return n.memoizedState=e,[t,i,!1]}function go(e,t,n,i){return e={tag:e,create:n,deps:i,inst:t,next:null},t=Wt.updateQueue,t===null&&(t=Dh(),Wt.updateQueue=t),n=t.lastEffect,n===null?t.lastEffect=e.next=e:(i=n.next,n.next=e,e.next=i,t.lastEffect=e),e}function rS(){return Xe().memoizedState}function Pu(e,t,n,i){var s=zn();Wt.flags|=e,s.memoizedState=go(1|t,{destroy:void 0},n,i===void 0?null:i)}function Uh(e,t,n,i){var s=Xe();i=i===void 0?null:i;var a=s.memoizedState.inst;ve!==null&&i!==null&&lg(i,ve.memoizedState.deps)?s.memoizedState=go(t,a,n,i):(Wt.flags|=e,s.memoizedState=go(1|t,a,n,i))}function Zv(e,t){Pu(8390656,8,e,t)}function mg(e,t){Uh(2048,8,e,t)}function vA(e){Wt.flags|=4;var t=Wt.updateQueue;if(t===null)t=Dh(),Wt.updateQueue=t,t.events=[e];else{var n=t.events;n===null?t.events=[e]:n.push(e)}}function oS(e){var t=Xe().memoizedState;return vA({ref:t,nextImpl:e}),function(){if((ue&2)!==0)throw Error(et(440));return t.impl.apply(void 0,arguments)}}function lS(e,t){return Uh(4,2,e,t)}function cS(e,t){return Uh(4,4,e,t)}function uS(e,t){if(typeof t=="function"){e=e();var n=t(e);return function(){typeof n=="function"?n():t(null)}}if(t!=null)return e=e(),t.current=e,function(){t.current=null}}function hS(e,t,n){n=n!=null?n.concat([e]):null,Uh(4,4,uS.bind(null,t,e),n)}function gg(){}function fS(e,t){var n=Xe();t=t===void 0?null:t;var i=n.memoizedState;return t!==null&&lg(t,i[1])?i[0]:(n.memoizedState=[e,t],e)}function dS(e,t){var n=Xe();t=t===void 0?null:t;var i=n.memoizedState;if(t!==null&&lg(t,i[1]))return i[0];if(i=e(),pr){ca(!0);try{e()}finally{ca(!1)}}return n.memoizedState=[i,t],i}function _g(e,t,n){return n===void 0||(Us&1073741824)!==0&&(ie&261930)===0?e.memoizedState=t:(e.memoizedState=n,e=ab(),Wt.lanes|=e,Ra|=e,n)}function pS(e,t,n,i){return ui(n,t)?n:wa.current!==null?(e=_g(e,n,i),ui(e,t)||(Ke=!0),e):(Us&106)===0||(Us&1073741824)!==0&&(ie&261930)===0?(Ke=!0,e.memoizedState=n):(e=ab(),Wt.lanes|=e,Ra|=e,t)}function mS(e,t,n,i,s){var a=he.p;he.p=a!==0&&8>a?a:8;var r=Ft.T,o={};o.types=r!==null?r.types:null,Ft.T=o,yg(e,!1,t,n);try{var l=s(),c=Ft.S;if(c!==null&&c(o,l),l!==null&&typeof l=="object"&&typeof l.then=="function"){var f=dA(l,i);Pl(e,t,f,ci(e))}else Pl(e,t,i,ci(e))}catch(p){Pl(e,t,{then:function(){},status:"rejected",reason:p},ci())}finally{he.p=a,r!==null&&o.types!==null&&(r.types=o.types),Ft.T=r}}function yA(){}function am(e,t,n,i){if(e.tag!==5)throw Error(et(476));var s=gS(e).queue;mS(e,s,t,sr,n===null?yA:function(){return _S(e),n(i)})}function gS(e){var t=e.memoizedState;if(t!==null)return t;t={memoizedState:sr,baseState:sr,baseQueue:null,queue:{pending:null,lanes:0,dispatch:null,lastRenderedReducer:Os,lastRenderedState:sr},next:null};var n={};return t.next={memoizedState:n,baseState:n,baseQueue:null,queue:{pending:null,lanes:0,dispatch:null,lastRenderedReducer:Os,lastRenderedState:n},next:null},e.memoizedState=t,e=e.alternate,e!==null&&(e.memoizedState=t),t}function _S(e){var t=gS(e);t.next===null&&(t=e.alternate.memoizedState),Pl(e,t.next.queue,{},ci())}function vg(){return _n(Mo)}function vS(){return Xe().memoizedState}function yS(){return Xe().memoizedState}function xA(e){for(var t=e.return;t!==null;){switch(t.tag){case 24:case 3:var n=ci();e=_a(n);var i=va(t,e,n);i!==null&&(Qn(i,t,n),Ul(i,t,n)),t={cache:ng()},e.payload=t;return}t=t.return}}function SA(e,t,n){var i=ci();n={lane:i,revertLane:0,gesture:null,action:n,hasEagerState:!1,eagerState:null,next:null},Oh(e)?SS(t,n):(n=$m(e,t,n,i),n!==null&&(Qn(n,e,i),bS(n,t,i)))}function xS(e,t,n){var i=ci();Pl(e,t,n,i)}function Pl(e,t,n,i){var s={lane:i,revertLane:0,gesture:null,action:n,hasEagerState:!1,eagerState:null,next:null};if(Oh(e))SS(t,s);else{var a=e.alternate;if(e.lanes===0&&(a===null||a.lanes===0)&&(a=t.lastRenderedReducer,a!==null))try{var r=t.lastRenderedState,o=a(r,n);if(s.hasEagerState=!0,s.eagerState=o,ui(o,r))return Ch(e,t,s,0),Me===null&&wh(),!1}catch{}if(n=$m(e,t,s,i),n!==null)return Qn(n,e,i),bS(n,t,i),!0}return!1}function yg(e,t,n,i){if(i={lane:2,revertLane:Ng(),gesture:null,action:i,hasEagerState:!1,eagerState:null,next:null},Oh(e)){if(t)throw Error(et(479))}else t=$m(e,n,i,2),t!==null&&Qn(t,e,2)}function Oh(e){var t=e.alternate;return e===Wt||t!==null&&t===Wt}function SS(e,t){oo=rh=!0;var n=e.pending;n===null?t.next=t:(t.next=n.next,n.next=t),e.pending=t}function bS(e,t,n){if((n&4194048)!==0){var i=t.lanes;i&=e.pendingLanes,n|=i,t.lanes=n,rx(e,n)}}var lh={readContext:_n,use:Lh,useCallback:Ve,useContext:Ve,useEffect:Ve,useImperativeHandle:Ve,useLayoutEffect:Ve,useInsertionEffect:Ve,useMemo:Ve,useReducer:Ve,useRef:Ve,useState:Ve,useDebugValue:Ve,useDeferredValue:Ve,useTransition:Ve,useSyncExternalStore:Ve,useId:Ve,useHostTransitionStatus:Ve,useFormState:Ve,useActionState:Ve,useOptimistic:Ve,useMemoCache:Ve,useCacheRefresh:Ve,useEffectEvent:Ve},MS={readContext:_n,use:Lh,useCallback:function(e,t){return zn().memoizedState=[e,t===void 0?null:t],e},useContext:_n,useEffect:Zv,useImperativeHandle:function(e,t,n){n=n!=null?n.concat([e]):null,Pu(4194308,4,uS.bind(null,t,e),n)},useLayoutEffect:function(e,t){return Pu(4194308,4,e,t)},useInsertionEffect:function(e,t){Pu(4,2,e,t)},useMemo:function(e,t){var n=zn();t=t===void 0?null:t;var i=e();if(pr){ca(!0);try{e()}finally{ca(!1)}}return n.memoizedState=[i,t],i},useReducer:function(e,t,n){var i=zn();if(n!==void 0){var s=n(t);if(pr){ca(!0);try{n(t)}finally{ca(!1)}}}else s=t;return i.memoizedState=i.baseState=s,e={pending:null,lanes:0,dispatch:null,lastRenderedReducer:e,lastRenderedState:s},i.queue=e,e=e.dispatch=SA.bind(null,Wt,e),[i.memoizedState,e]},useRef:function(e){var t=zn();return e={current:e},t.memoizedState=e},useState:function(e){e=im(e);var t=e.queue,n=xS.bind(null,Wt,t);return t.dispatch=n,[e.memoizedState,n]},useDebugValue:gg,useDeferredValue:function(e,t){var n=zn();return _g(n,e,t)},useTransition:function(){var e=im(!1);return e=mS.bind(null,Wt,e.queue,!0,!1),zn().memoizedState=e,[!1,e]},useSyncExternalStore:function(e,t,n){var i=Wt,s=zn();if(Jt){if(n===void 0)throw Error(et(407));n=n()}else{if(n=t(),Me===null)throw Error(et(349));(ie&127)!==0||Jx(i,t,n)}s.memoizedState=n;var a={value:n,getSnapshot:t};return s.queue=a,Zv(jx.bind(null,i,a,e),[e]),i.flags|=2048,go(9,{destroy:void 0},Qx.bind(null,i,a,n,t),null),n},useId:function(){var e=zn(),t=Me.identifierPrefix;if(Jt){var n=ss,i=is;n=(i&~(1<<32-li(i)-1)).toString(32)+n,t="_"+t+"R_"+n,n=oh++,0<n&&(t+="H"+n.toString(32)),t+="_"}else n=pA++,t="_"+t+"r_"+n.toString(32)+"_";return e.memoizedState=t},useHostTransitionStatus:vg,useFormState:Wv,useActionState:Wv,useOptimistic:function(e){var t=zn();t.memoizedState=t.baseState=e;var n={pending:null,lanes:0,dispatch:null,lastRenderedReducer:null,lastRenderedState:null};return t.queue=n,t=yg.bind(null,Wt,!0,n),n.dispatch=t,[e,t]},useMemoCache:dg,useCacheRefresh:function(){return zn().memoizedState=xA.bind(null,Wt)},useEffectEvent:function(e){var t=zn(),n={impl:e};return t.memoizedState=n,function(){if((ue&2)!==0)throw Error(et(440));return n.impl.apply(void 0,arguments)}}},ES={readContext:_n,use:Lh,useCallback:fS,useContext:_n,useEffect:mg,useImperativeHandle:hS,useInsertionEffect:lS,useLayoutEffect:cS,useMemo:dS,useReducer:Iu,useRef:rS,useState:function(){return Iu(Os)},useDebugValue:gg,useDeferredValue:function(e,t){var n=Xe();return pS(n,ve.memoizedState,e,t)},useTransition:function(){var e=Iu(Os)[0],t=Xe().memoizedState;return[typeof e=="boolean"?e:hc(e),t]},useSyncExternalStore:Kx,useId:vS,useHostTransitionStatus:vg,useFormState:qv,useActionState:qv,useOptimistic:function(e,t){var n=Xe();return eS(n,ve,e,t)},useMemoCache:dg,useCacheRefresh:yS,useEffectEvent:oS},bA={readContext:_n,use:Lh,useCallback:fS,useContext:_n,useEffect:mg,useImperativeHandle:hS,useInsertionEffect:lS,useLayoutEffect:cS,useMemo:dS,useReducer:mp,useRef:rS,useState:function(){return mp(Os)},useDebugValue:gg,useDeferredValue:function(e,t){var n=Xe();return ve===null?_g(n,e,t):pS(n,ve.memoizedState,e,t)},useTransition:function(){var e=mp(Os)[0],t=Xe().memoizedState;return[typeof e=="boolean"?e:hc(e),t]},useSyncExternalStore:Kx,useId:vS,useHostTransitionStatus:vg,useFormState:Yv,useActionState:Yv,useOptimistic:function(e,t){var n=Xe();return ve!==null?eS(n,ve,e,t):(n.baseState=e,[e,n.queue.dispatch])},useMemoCache:dg,useCacheRefresh:yS,useEffectEvent:oS};function gp(e,t,n,i){t=e.memoizedState,n=n(i,t),n=n==null?t:Ee({},t,n),e.memoizedState=n,e.lanes===0&&(e.updateQueue.baseState=n)}var rm={enqueueSetState:function(e,t,n){e=e._reactInternals;var i=ci(),s=_a(i);s.payload=t,n!=null&&(s.callback=n),t=va(e,s,i),t!==null&&(Qn(t,e,i),Ul(t,e,i))},enqueueReplaceState:function(e,t,n){e=e._reactInternals;var i=ci(),s=_a(i);s.tag=1,s.payload=t,n!=null&&(s.callback=n),t=va(e,s,i),t!==null&&(Qn(t,e,i),Ul(t,e,i))},enqueueForceUpdate:function(e,t){e=e._reactInternals;var n=ci(),i=_a(n);i.tag=2,t!=null&&(i.callback=t),t=va(e,i,n),t!==null&&(Qn(t,e,n),Ul(t,e,n))}};function Kv(e,t,n,i,s,a,r){return e=e.stateNode,typeof e.shouldComponentUpdate=="function"?e.shouldComponentUpdate(i,a,r):t.prototype&&t.prototype.isPureReactComponent?!Wl(n,i)||!Wl(s,a):!0}function Jv(e,t,n,i){e=t.state,typeof t.componentWillReceiveProps=="function"&&t.componentWillReceiveProps(n,i),typeof t.UNSAFE_componentWillReceiveProps=="function"&&t.UNSAFE_componentWillReceiveProps(n,i),t.state!==e&&rm.enqueueReplaceState(t,t.state,null)}function mr(e,t){var n=t;if("ref"in t){n={};for(var i in t)i!=="ref"&&(n[i]=t[i])}if(e=e.defaultProps){n===t&&(n=Ee({},n));for(var s in e)n[s]===void 0&&(n[s]=e[s])}return n}function TS(e){ju(e)}function AS(e){console.error(e)}function wS(e){ju(e)}function ch(e,t){try{var n=e.onUncaughtError;n(t.value,{componentStack:t.stack})}catch(i){setTimeout(function(){throw i})}}function Qv(e,t,n){try{var i=e.onCaughtError;i(n.value,{componentStack:n.stack,errorBoundary:t.tag===1?t.stateNode:null})}catch(s){setTimeout(function(){throw s})}}function om(e,t,n){return n=_a(n),n.tag=3,n.payload={element:null},n.callback=function(){ch(e,t)},n}function CS(e){return e=_a(e),e.tag=3,e}function RS(e,t,n,i){var s=n.type.getDerivedStateFromError;if(typeof s=="function"){var a=i.value;e.payload=function(){return s(a)},e.callback=function(){Qv(t,n,i)}}var r=n.stateNode;r!==null&&typeof r.componentDidCatch=="function"&&(e.callback=function(){Qv(t,n,i),typeof s!="function"&&(Sa===null?Sa=new Set([this]):Sa.add(this));var o=i.stack;this.componentDidCatch(i.value,{componentStack:o!==null?o:""})})}function MA(e,t,n,i,s){if(n.flags|=32768,i!==null&&typeof i=="object"&&typeof i.then=="function"){if(t=n.alternate,t!==null&&ur(t,n,s,!0),n=Sn.current,n!==null){switch(n.tag){case 31:case 13:case 19:return wn===null?_h():n.alternate===null&&ke===0&&(ke=3),n.flags&=-257,n.flags|=65536,n.lanes=s,i===ih?n.flags|=16384:(t=n.updateQueue,t===null?n.updateQueue=new Set([i]):t.add(i),Mp(e,i,s)),!1;case 22:return n.flags|=65536,i===ih?n.flags|=16384:(t=n.updateQueue,t===null?(t={transitions:null,markerInstances:null,retryQueue:new Set([i])},n.updateQueue=t):(n=t.retryQueue,n===null?t.retryQueue=new Set([i]):n.add(i)),Mp(e,i,s)),!1}throw Error(et(435,n.tag))}return Mp(e,i,s),_h(),!1}if(Jt)return t=Sn.current,t!==null?((t.flags&65536)===0&&(t.flags|=256),t.flags|=65536,t.lanes=s,i!==Kp&&(e=Error(et(422),{cause:i}),Yl(Ei(e,n)))):(i!==Kp&&(t=Error(et(423),{cause:i}),Yl(Ei(t,n))),e=e.current.alternate,e.flags|=65536,s&=-s,e.lanes|=s,i=Ei(i,n),s=om(e.stateNode,i,s),pp(e,s),ke!==4&&(ke=2)),!1;var a=Error(et(520),{cause:i});if(a=Ei(a,n),Hl===null?Hl=[a]:Hl.push(a),ke!==4&&(ke=2),t===null)return!0;i=Ei(i,n),n=t;do{switch(n.tag){case 3:return n.flags|=65536,e=s&-s,n.lanes|=e,e=om(n.stateNode,i,e),pp(n,e),!1;case 1:if(t=n.type,a=n.stateNode,(n.flags&128)===0&&(typeof t.getDerivedStateFromError=="function"||a!==null&&typeof a.componentDidCatch=="function"&&(Sa===null||!Sa.has(a))))return n.flags|=65536,s&=-s,n.lanes|=s,s=CS(s),RS(s,e,n,i),pp(n,s),!1;break;case 22:if(n.memoizedState!==null)return n.flags|=65536,!1}n=n.return}while(n!==null);return!1}var xg=Error(et(461)),Ke=!1;function Qe(e,t,n,i){t.child=e===null?kx(t,null,n,i):dr(t,e.child,n,i)}function jv(e,t,n,i,s){n=n.render;var a=t.ref;if("ref"in i){var r={};for(var o in i)o!=="ref"&&(r[o]=i[o])}else r=i;return hr(t),i=cg(e,t,n,r,a,s),o=ug(),e!==null&&!Ke?(hg(e,t,s),Is(e,t,s)):(Jt&&o&&Rh(t),t.flags|=1,Qe(e,t,i,s),t.child)}function $v(e,t,n,i,s){if(e===null){var a=n.type;return typeof a=="function"&&!tg(a)&&a.defaultProps===void 0&&n.compare===null?(t.tag=15,t.type=a,NS(e,t,a,i,s)):(e=Lu(n.type,null,i,t,t.mode,s),e.ref=t.ref,e.return=t,t.child=e)}if(a=e.child,!bg(e,s)){var r=a.memoizedProps;if(n=n.compare,n=n!==null?n:Wl,n(r,i)&&e.ref===t.ref)return Is(e,t,s)}return t.flags|=1,e=Rs(a,i),e.ref=t.ref,e.return=t,t.child=e}function NS(e,t,n,i,s){if(e!==null){var a=e.memoizedProps;if(Wl(a,i)&&e.ref===t.ref)if(Ke=!1,t.pendingProps=i=a,bg(e,s))(e.flags&131072)!==0&&(Ke=!0);else return t.lanes=e.lanes,Is(e,t,s)}return lm(e,t,n,i,s)}function DS(e,t,n,i){var s=i.children,a=e!==null?e.memoizedState:null;if(e===null&&t.stateNode===null&&(t.stateNode={_visibility:1,_pendingMarkers:null,_retryCache:null,_transitions:null}),i.mode==="hidden"){if((t.flags&128)!==0){if(a=a!==null?a.baseLanes|n:n,e!==null){for(i=t.child=e.child,s=0;i!==null;)s=s|i.lanes|i.childLanes,i=i.sibling;i=s&~a}else i=0,t.child=null;return ty(e,t,a,n,i)}if((n&536870912)!==0)t.memoizedState={baseLanes:0,cachePool:null},e!==null&&Ou(t,a!==null?a.cachePool:null),a!==null?Vv(t,a):em(),qx(t);else return i=t.lanes=536870912,ty(e,t,a!==null?a.baseLanes|n:n,n,i)}else a!==null?(Ou(t,a.cachePool),Vv(t,a),xa(),t.memoizedState=null):(e!==null&&Ou(t,null),em(),xa());return Qe(e,t,s,n),t.child}function Fl(e,t){return e!==null&&e.tag===22||t.stateNode!==null||(t.stateNode={_visibility:1,_pendingMarkers:null,_retryCache:null,_transitions:null}),t.sibling}function ty(e,t,n,i,s){var a=ig();return a=a===null?null:{parent:Ze._currentValue,pool:a},t.memoizedState={baseLanes:n,cachePool:a},e!==null&&Ou(t,null),em(),qx(t),e!==null&&ur(e,t,i,!0),t.childLanes=s,null}function Fu(e,t){return t=Ih({mode:t.mode,children:t.children},e.mode),t.ref=e.ref,e.child=t,t.return=e,t}function ey(e,t,n){return dr(t,e.child,null,n),e=Fu(t,t.pendingProps),e.flags|=2,ii(t),t.memoizedState=null,e}function EA(e,t,n){var i=t.pendingProps,s=(t.flags&128)!==0;if(t.flags&=-129,e===null){if(Jt){if(i.mode==="hidden")return e=Fu(t,i),t.lanes=536870912,e.memoizedState={baseLanes:0,cachePool:null},Fl(null,e);if(nm(t),(e=De)?(e=Db(e,Ti),e=e!==null&&e.data==="&"?e:null,e!==null&&(t.memoizedState={dehydrated:e,treeContext:Ta!==null?{id:is,overflow:ss}:null,retryLane:536870912,hydrationErrors:null},n=Px(e),n.return=t,t.child=n,cn=t,De=null)):e=null,e===null)throw Aa(t);return t.lanes=536870912,null}return Fu(t,i)}var a=e.memoizedState;if(a!==null){var r=a.dehydrated;if(nm(t),s)if(t.flags&256)t.flags&=-257,t=ey(e,t,n);else if(t.memoizedState!==null)t.child=e.child,t.flags|=128,t=null;else throw Error(et(558));else if(Ke||ur(e,t,n,!1),s=(n&e.childLanes)!==0,Ke||s){if(wa.current===null){if(i=Me,i!==null&&(r=ox(i,n),r!==0&&r!==a.retryLane))throw a.retryLane=r,xr(e,r),Qn(i,e,r),xg;_h()}t=ey(e,t,n)}else e=a.treeContext,De=Ai(r.nextSibling),cn=t,Jt=!0,ga=null,Ti=!1,e!==null&&Bx(t,e),t=Fu(t,i),t.flags|=134221824;return t}return e=Rs(e.child,{mode:i.mode,children:i.children}),e.ref=t.ref,t.child=e,e.return=t,e}function Gr(e,t){var n=t.ref;if(n===null)e!==null&&e.ref!==null&&(t.flags|=4194816);else{if(typeof n!="function"&&typeof n!="object")throw Error(et(284));(e===null||e.ref!==n)&&(t.flags|=4194816)}}function lm(e,t,n,i,s){return hr(t),n=cg(e,t,n,i,void 0,s),i=ug(),e!==null&&!Ke?(hg(e,t,s),Is(e,t,s)):(Jt&&i&&Rh(t),t.flags|=1,Qe(e,t,n,s),t.child)}function ny(e,t,n,i,s,a){return hr(t),t.updateQueue=null,n=Zx(t,i,n,s),Yx(e),i=ug(),e!==null&&!Ke?(hg(e,t,a),Is(e,t,a)):(Jt&&i&&Rh(t),t.flags|=1,Qe(e,t,n,a),t.child)}function iy(e,t,n,i,s){if(hr(t),t.stateNode===null){var a=jr,r=n.contextType;typeof r=="object"&&r!==null&&(a=_n(r)),a=new n(i,a),t.memoizedState=a.state!==null&&a.state!==void 0?a.state:null,a.updater=rm,t.stateNode=a,a._reactInternals=t,a=t.stateNode,a.props=i,a.state=t.memoizedState,a.refs={},ag(t),r=n.contextType,a.context=typeof r=="object"&&r!==null?_n(r):jr,a.state=t.memoizedState,r=n.getDerivedStateFromProps,typeof r=="function"&&(gp(t,n,r,i),a.state=t.memoizedState),typeof n.getDerivedStateFromProps=="function"||typeof a.getSnapshotBeforeUpdate=="function"||typeof a.UNSAFE_componentWillMount!="function"&&typeof a.componentWillMount!="function"||(r=a.state,typeof a.componentWillMount=="function"&&a.componentWillMount(),typeof a.UNSAFE_componentWillMount=="function"&&a.UNSAFE_componentWillMount(),r!==a.state&&rm.enqueueReplaceState(a,a.state,null),Il(t,i,a,s),Ol(),a.state=t.memoizedState),typeof a.componentDidMount=="function"&&(t.flags|=4194308),i=!0}else if(e===null){a=t.stateNode;var o=t.memoizedProps,l=mr(n,o);a.props=l;var c=a.context,f=n.contextType;r=jr,typeof f=="object"&&f!==null&&(r=_n(f));var p=n.getDerivedStateFromProps;f=typeof p=="function"||typeof a.getSnapshotBeforeUpdate=="function",o=t.pendingProps!==o,f||typeof a.UNSAFE_componentWillReceiveProps!="function"&&typeof a.componentWillReceiveProps!="function"||(o||c!==r)&&Jv(t,a,i,r),oa=!1;var u=t.memoizedState;a.state=u,Il(t,i,a,s),Ol(),c=t.memoizedState,o||u!==c||oa?(typeof p=="function"&&(gp(t,n,p,i),c=t.memoizedState),(l=oa||Kv(t,n,l,i,u,c,r))?(f||typeof a.UNSAFE_componentWillMount!="function"&&typeof a.componentWillMount!="function"||(typeof a.componentWillMount=="function"&&a.componentWillMount(),typeof a.UNSAFE_componentWillMount=="function"&&a.UNSAFE_componentWillMount()),typeof a.componentDidMount=="function"&&(t.flags|=4194308)):(typeof a.componentDidMount=="function"&&(t.flags|=4194308),t.memoizedProps=i,t.memoizedState=c),a.props=i,a.state=c,a.context=r,i=l):(typeof a.componentDidMount=="function"&&(t.flags|=4194308),i=!1)}else{a=t.stateNode,$p(e,t),r=t.memoizedProps,f=mr(n,r),a.props=f,p=t.pendingProps,u=a.context,c=n.contextType,l=jr,typeof c=="object"&&c!==null&&(l=_n(c)),o=n.getDerivedStateFromProps,(c=typeof o=="function"||typeof a.getSnapshotBeforeUpdate=="function")||typeof a.UNSAFE_componentWillReceiveProps!="function"&&typeof a.componentWillReceiveProps!="function"||(r!==p||u!==l)&&Jv(t,a,i,l),oa=!1,u=t.memoizedState,a.state=u,Il(t,i,a,s),Ol();var d=t.memoizedState;r!==p||u!==d||oa||e!==null&&e.dependencies!==null&&nh(e.dependencies)?(typeof o=="function"&&(gp(t,n,o,i),d=t.memoizedState),(f=oa||Kv(t,n,f,i,u,d,l)||e!==null&&e.dependencies!==null&&nh(e.dependencies))?(c||typeof a.UNSAFE_componentWillUpdate!="function"&&typeof a.componentWillUpdate!="function"||(typeof a.componentWillUpdate=="function"&&a.componentWillUpdate(i,d,l),typeof a.UNSAFE_componentWillUpdate=="function"&&a.UNSAFE_componentWillUpdate(i,d,l)),typeof a.componentDidUpdate=="function"&&(t.flags|=4),typeof a.getSnapshotBeforeUpdate=="function"&&(t.flags|=1024)):(typeof a.componentDidUpdate!="function"||r===e.memoizedProps&&u===e.memoizedState||(t.flags|=4),typeof a.getSnapshotBeforeUpdate!="function"||r===e.memoizedProps&&u===e.memoizedState||(t.flags|=1024),t.memoizedProps=i,t.memoizedState=d),a.props=i,a.state=d,a.context=l,i=f):(typeof a.componentDidUpdate!="function"||r===e.memoizedProps&&u===e.memoizedState||(t.flags|=4),typeof a.getSnapshotBeforeUpdate!="function"||r===e.memoizedProps&&u===e.memoizedState||(t.flags|=1024),i=!1)}return a=i,Gr(e,t),i=(t.flags&128)!==0,a||i?(a=t.stateNode,n=i&&typeof n.getDerivedStateFromError!="function"?null:a.render(),t.flags|=1,e!==null&&i?(t.child=dr(t,e.child,null,s),t.child=dr(t,null,n,s)):Qe(e,t,n,s),t.memoizedState=a.state,e=t.child):e=Is(e,t,s),e}function sy(e,t,n,i){return cr(),t.flags|=256,Qe(e,t,n,i),t.child}var cm={dehydrated:null,treeContext:null,retryLane:0,hydrationErrors:null};function um(e){return{baseLanes:e,cachePool:Hx()}}function hm(e,t,n){return e=e!==null?e.childLanes&~n:0,t&&(e|=ai),e}function LS(e,t,n){var i=t.pendingProps,s=!1,a=(t.flags&128)!==0,r;if((r=a)||(r=e!==null&&e.memoizedState===null?!1:(yn.current&2)!==0),r&&(s=!0,t.flags&=-129),r=(t.flags&32)!==0,t.flags&=-33,e===null){if(Jt){if(s?ya(t):xa(),(e=De)?(e=Db(e,Ti),e=e!==null&&e.data!=="&"?e:null,e!==null&&(t.memoizedState={dehydrated:e,treeContext:Ta!==null?{id:is,overflow:ss}:null,retryLane:536870912,hydrationErrors:null},n=Px(e),n.return=t,t.child=n,cn=t,De=null)):e=null,e===null)throw Aa(t);return Og(e)?t.lanes=32:t.lanes=536870912,null}return a=i.children,i=i.fallback,s?(xa(),s=t.mode,a=Ih({mode:"hidden",children:a},s),i=ar(i,s,n,null),a.return=t,i.return=t,a.sibling=i,t.child=a,i=t.child,i.memoizedState=um(n),i.childLanes=hm(e,r,n),t.memoizedState=cm,Fl(null,i)):(ya(t),Sg(t,a))}var o=e.memoizedState;if(o!==null){var l=o.dehydrated;if(l!==null)return TA(e,t,a,r,i,l,o,n)}return s?(xa(),s=i.fallback,a=t.mode,o=e.child,l=o.sibling,i=Rs(o,{mode:"hidden",children:i.children}),i.subtreeFlags=o.subtreeFlags&1206910976,l!==null?s=Rs(l,s):(s=ar(s,a,n,null),s.flags|=2),s.return=t,i.return=t,i.sibling=s,t.child=i,Fl(null,i),i=t.child,s=e.child.memoizedState,s===null?s=um(n):(a=s.cachePool,a!==null?(o=Ze._currentValue,a=a.parent!==o?{parent:o,pool:o}:a):a=Hx(),s={baseLanes:s.baseLanes|n,cachePool:a}),i.memoizedState=s,i.childLanes=hm(e,r,n),t.memoizedState=cm,Fl(e.child,i)):(ya(t),n=e.child,e=n.sibling,n=Rs(n,{mode:"visible",children:i.children}),n.return=t,n.sibling=null,e!==null&&(r=t.deletions,r===null?(t.deletions=[e],t.flags|=16):r.push(e)),t.child=n,t.memoizedState=null,n)}function Sg(e,t){return t=Ih({mode:"visible",children:t},e.mode),t.return=e,e.child=t}function Ih(e,t){return e=Jn(22,e,null,t),e.lanes=0,e}function vu(e,t,n){return dr(t,e.child,null,n),e=Sg(t,t.pendingProps.children),e.flags|=2,t.memoizedState=null,e}function TA(e,t,n,i,s,a,r,o){if(n)return t.flags&256?(ya(t),t.flags&=-257,vu(e,t,o)):t.memoizedState!==null?(xa(),t.child=e.child,t.flags|=128,null):(xa(),a=s.fallback,r=t.mode,s=Ih({mode:"visible",children:s.children},r),a=ar(a,r,o,null),a.flags|=2,s.return=t,a.return=t,s.sibling=a,t.child=s,dr(t,e.child,null,o),s=t.child,s.memoizedState=um(o),s.childLanes=hm(e,i,o),t.memoizedState=cm,Fl(null,s));if(ya(t),Og(a)){if(i=a.nextSibling&&a.nextSibling.dataset,i)var l=i.dgst;return i=l,i!==""&&(s=Error(et(419)),s.stack="",s.digest=i,Yl({value:s,source:null,stack:null})),vu(e,t,o)}if(Ke||ur(e,t,o,!1),i=(o&e.childLanes)!==0,Ke||i){if(wa.current!==null)return vu(e,t,o);if(i=Me,i!==null&&(s=ox(i,o),s!==0&&s!==r.retryLane))throw r.retryLane=s,xr(e,s),Qn(i,e,s),xg;return Pm(a)||_h(),vu(e,t,o)}return Pm(a)?(t.flags|=192,t.child=e.child,null):(e=r.treeContext,De=Ai(a.nextSibling),cn=t,Jt=!0,ga=null,Ti=!1,e!==null&&Bx(t,e),t=Sg(t,s.children),t.flags|=134221824,t)}function ay(e,t,n){e.lanes|=t;var i=e.alternate;i!==null&&(i.lanes|=t),Uu(e.return,t,n)}function ry(e){for(var t=null;e!==null;){var n=e.alternate;n!==null&&ah(n)===null&&(t=e),e=e.sibling}return t}function yu(e,t,n,i,s,a){var r=e.memoizedState;r===null?e.memoizedState={isBackwards:t,rendering:null,renderingStartTime:0,last:i,tail:n,tailMode:s,treeForkCount:a}:(r.isBackwards=t,r.rendering=null,r.renderingStartTime=0,r.last=i,r.tail=n,r.tailMode=s,r.treeForkCount=a)}function _p(e){var t=e.child;for(e.child=null;t!==null;){var n=t.sibling;t.sibling=e.child,e.child=t,t=n}}function fm(e,t,n){var i=t.pendingProps,s=i.revealOrder,a=i.tail;i=i.children;var r=yn.current;if(t.flags&128)return Kl(t,r),null;var o=(r&2)!==0;if(o?(r=r&1|2,t.flags|=128):r&=1,Kl(t,r),s==="backwards"&&e!==null?(_p(e),Qe(e,t,i,n),_p(e)):Qe(e,t,i,n),i=Jt?ql:0,!o&&e!==null&&(e.flags&128)!==0)t:for(e=t.child;e!==null;){if(e.tag===13)e.memoizedState!==null&&ay(e,n,t);else if(e.tag===19)ay(e,n,t);else if(e.child!==null){e.child.return=e,e=e.child;continue}if(e===t)break t;for(;e.sibling===null;){if(e.return===null||e.return===t)break t;e=e.return}e.sibling.return=e.return,e=e.sibling}switch(s){case"backwards":n=ry(t.child),n===null?(s=t.child,t.child=null):(s=n.sibling,n.sibling=null,_p(t)),yu(t,!0,s,null,a,i);break;case"unstable_legacy-backwards":for(n=null,s=t.child,t.child=null;s!==null;){if(e=s.alternate,e!==null&&ah(e)===null){t.child=s;break}e=s.sibling,s.sibling=n,n=s,s=e}yu(t,!0,n,null,a,i);break;case"together":yu(t,!1,null,null,void 0,i);break;case"independent":t.memoizedState=null;break;default:n=ry(t.child),n===null?(s=t.child,t.child=null):(s=n.sibling,n.sibling=null),yu(t,!1,s,n,a,i)}return t.child}function oy(e,t,n){var i=t.pendingProps;return ha(t,t.type,i.value),Qe(e,t,i.children,n),t.child}function Is(e,t,n){if(e!==null&&(t.dependencies=e.dependencies),Ra|=t.lanes,(n&t.childLanes)===0)if(e!==null){if(ur(e,t,n,!1),(n&t.childLanes)===0)return null}else return null;if(e!==null&&t.child!==e.child)throw Error(et(153));if(t.child!==null){for(e=t.child,n=Rs(e,e.pendingProps),t.child=n,n.return=t;e.sibling!==null;)e=e.sibling,n=n.sibling=Rs(e,e.pendingProps),n.return=t;n.sibling=null}return t.child}function bg(e,t){return(e.lanes&t)!==0?!0:(e=e.dependencies,!!(e!==null&&nh(e)))}function AA(e,t,n){switch(t.tag){case 3:Zu(t,t.stateNode.containerInfo),ha(t,Ze,e.memoizedState.cache),cr();break;case 27:case 5:zp(t);break;case 4:Zu(t,t.stateNode.containerInfo);break;case 10:ha(t,t.type,t.memoizedProps.value);break;case 31:if(t.memoizedState!==null)return t.flags|=128,nm(t),null;break;case 13:var i=t.memoizedState;if(i!==null){if(i.dehydrated!==null)return ya(t),t.flags|=128,null;i=ur(e,t,n,!1);var s=t.child.childLanes;return i||(n&s)!==0?LS(e,t,n):(ya(t),e=Is(e,t,n),e!==null?e.sibling:null)}ya(t);break;case 19:if(t.flags&128)return fm(e,t,n);if(s=(e.flags&128)!==0,i=(n&t.childLanes)!==0,i||(ur(e,t,n,!1),i=(n&t.childLanes)!==0),s){if(i)return fm(e,t,n);t.flags|=128}if(s=t.memoizedState,s!==null&&(s.rendering=null,s.tail=null,s.lastEffect=null),Kl(t,yn.current),i)break;return null;case 22:return t.lanes=0,DS(e,t,n,t.pendingProps);case 24:ha(t,Ze,e.memoizedState.cache)}return Is(e,t,n)}function US(e,t,n){if(e!==null)if(e.memoizedProps!==t.pendingProps)Ke=!0;else{if(!bg(e,n)&&(t.flags&128)===0)return Ke=!1,AA(e,t,n);Ke=(e.flags&131072)!==0}else Ke=!1,Jt&&(t.flags&1048576)!==0&&Fx(t,ql,t.index);switch(t.lanes=0,t.tag){case 16:t:{var i=t.pendingProps;if(e=tr(t.elementType),t.type=e,typeof e=="function")tg(e)?(i=mr(e,i),t.tag=1,t=iy(null,t,e,i,n)):(t.tag=0,t=lm(null,t,e,i,n));else{if(e!=null){var s=e.$$typeof;if(s===Gm){t.tag=11,t=jv(null,t,e,i,n);break t}else if(s===Vm){t.tag=14,t=$v(null,t,e,i,n);break t}else if(s===es){t.tag=10,t.type=e,t=oy(null,t,n);break t}}throw t=Fp(e)||e,Error(et(306,t,""))}}return t;case 0:return lm(e,t,t.type,t.pendingProps,n);case 1:return i=t.type,s=mr(i,t.pendingProps),iy(e,t,i,s,n);case 3:t:{if(Zu(t,t.stateNode.containerInfo),e===null)throw Error(et(387));i=t.pendingProps;var a=t.memoizedState;s=a.element,$p(e,t),Il(t,i,null,n);var r=t.memoizedState;if(i=r.cache,ha(t,Ze,i),i!==a.cache&&Qp(t,[Ze],n,!0),Ol(),i=r.element,a.isDehydrated)if(a={element:i,isDehydrated:!1,cache:r.cache},t.updateQueue.baseState=a,t.memoizedState=a,t.flags&256){t=sy(e,t,i,n);break t}else if(i!==s){s=Ei(Error(et(424)),t),Yl(s),t=sy(e,t,i,n);break t}else for(e=t.stateNode.containerInfo,e.nodeType===9?e=e.body:e=e.nodeName==="HTML"?e.ownerDocument.body:e,De=Ai(e.firstChild),cn=t,Jt=!0,ga=null,Ti=!0,n=kx(t,null,i,n),t.child=n;n;)n.flags=n.flags&-3|134221824,n=n.sibling;else{if(cr(),i===s){t=Is(e,t,n);break t}Qe(e,t,i,n)}t=t.child}return t;case 26:return Gr(e,t),e===null?(n=Oy(t.type,null,t.pendingProps,null))?t.memoizedState=n:Jt||(t.stateNode=bb(t.type,t.pendingProps,ma.current,t)):t.memoizedState=Oy(t.type,e.memoizedProps,t.pendingProps,e.memoizedState),null;case 27:return zp(t),e===null&&Jt&&(i=t.stateNode=Lb(t.type,t.pendingProps,ma.current),cn=t,Ti=!0,s=De,Da(t.type)?(Fm=s,De=Ai(i.firstChild)):De=s),Qe(e,t,t.pendingProps.children,n),Gr(e,t),e===null&&(t.flags|=4194304),t.child;case 5:return e===null&&Jt&&((s=i=De)&&(i=vw(i,t.type,t.pendingProps,Ti),i!==null?(t.stateNode=i,cn=t,De=Ai(i.firstChild),Ti=!1,s=!0):s=!1),s||Aa(t)),zp(t),s=t.type,a=t.pendingProps,r=e!==null?e.memoizedProps:null,i=a.children,Um(s,a)?i=null:r!==null&&Um(s,r)&&(t.flags|=32),t.memoizedState!==null&&(s=cg(e,t,mA,null,null,n),Mo._currentValue=s),Gr(e,t),Qe(e,t,i,n),t.child;case 6:return e===null&&Jt&&((e=n=De)&&(n=yw(n,t.pendingProps,Ti),n!==null?(t.stateNode=n,cn=t,De=null,e=!0):e=!1),e||Aa(t)),null;case 13:return LS(e,t,n);case 4:return Zu(t,t.stateNode.containerInfo),i=t.pendingProps,e===null?t.child=dr(t,null,i,n):Qe(e,t,i,n),t.child;case 11:return jv(e,t,t.type,t.pendingProps,n);case 7:return i=t.pendingProps,Gr(e,t),Qe(e,t,i,n),t.child;case 8:return Qe(e,t,t.pendingProps.children,n),t.child;case 12:return Qe(e,t,t.pendingProps.children,n),t.child;case 10:return oy(e,t,n);case 9:return s=t.type._context,i=t.pendingProps.children,hr(t),s=_n(s),i=i(s),t.flags|=1,Qe(e,t,i,n),t.child;case 14:return $v(e,t,t.type,t.pendingProps,n);case 15:return NS(e,t,t.type,t.pendingProps,n);case 19:return fm(e,t,n);case 31:return EA(e,t,n);case 22:return DS(e,t,n,t.pendingProps);case 24:return hr(t),i=_n(Ze),e===null?(s=ig(),s===null&&(s=Me,a=ng(),s.pooledCache=a,a.refCount++,a!==null&&(s.pooledCacheLanes|=n),s=a),t.memoizedState={parent:i,cache:s},ag(t),ha(t,Ze,s)):((e.lanes&n)!==0&&($p(e,t),Il(t,null,null,n),Ol()),s=e.memoizedState,a=t.memoizedState,s.parent!==i?(s={parent:i,cache:i},t.memoizedState=s,t.lanes===0&&(t.memoizedState=t.updateQueue.baseState=s),ha(t,Ze,i)):(i=a.cache,ha(t,Ze,i),i!==s.cache&&Qp(t,[Ze],n,!0))),Qe(e,t,t.pendingProps.children,n),t.child;case 30:return t.stateNode===null&&(t.stateNode={autoName:null,paired:null,clones:null,ref:null}),i=t.pendingProps,i.name!=null&&i.name!=="auto"?t.flags|=e===null?18882560:18874368:Jt&&Rh(t),e!==null&&e.memoizedProps.name!==i.name?t.flags|=4194816:Gr(e,t),Qe(e,t,i.children,n),t.child;case 29:throw t.pendingProps}throw Error(et(156,t.tag))}function As(e){e.flags|=4}function vp(e,t,n,i,s){var a;if((a=(e.mode&32)!==0)&&(a=n===null?Fy(t,i):Fy(t,i)&&(i.src!==n.src||i.srcSet!==n.srcSet)),a){if(e.flags|=16777216,(s&335544128)===s)if(e.stateNode.complete)e.flags|=8192;else if(lb())e.flags|=8192;else throw or=ih,sg}else e.flags&=-16777217}function ly(e,t){if(t.type!=="stylesheet"||(t.state.loading&4)!==0)e.flags&=-16777217;else if(e.flags|=16777216,!Pb(t))if(lb())e.flags|=8192;else throw or=ih,sg}function xu(e,t){t!==null&&(e.flags|=4),e.flags&16384&&(t=e.tag!==22?sx():536870912,e.lanes|=t,_o|=t)}function xl(e,t){if(!Jt)switch(e.tailMode){case"visible":break;case"collapsed":for(var n=e.tail,i=null;n!==null;)n.alternate!==null&&(i=n),n=n.sibling;i===null?t||e.tail===null?e.tail=null:e.tail.sibling=null:i.sibling=null;break;default:for(t=e.tail,n=null;t!==null;)t.alternate!==null&&(n=t),t=t.sibling;n===null?e.tail=null:n.sibling=null}}function Ne(e){var t=e.alternate!==null&&e.alternate.child===e.child,n=0,i=0;if(t)for(var s=e.child;s!==null;)n|=s.lanes|s.childLanes,i|=s.subtreeFlags&1206910976,i|=s.flags&1206910976,s.return=e,s=s.sibling;else for(s=e.child;s!==null;)n|=s.lanes|s.childLanes,i|=s.subtreeFlags,i|=s.flags,s.return=e,s=s.sibling;return e.subtreeFlags|=i,e.childLanes=n,t}function wA(e,t,n){var i=t.pendingProps;switch(eg(t),t.tag){case 16:case 15:case 0:case 11:case 7:case 8:case 12:case 9:case 14:return Ne(t),null;case 1:return Ne(t),null;case 3:return n=t.stateNode,i=null,e!==null&&(i=e.memoizedState.cache),t.memoizedState.cache!==i&&(t.flags|=2048),Ns(Ze),fo(),n.pendingContext&&(n.context=n.pendingContext,n.pendingContext=null),(e===null||e.child===null)&&(zr(t)?As(t):e===null||e.memoizedState.isDehydrated&&(t.flags&256)===0||(t.flags|=1024,dp())),Ne(t),null;case 26:var s=t.type,a=t.memoizedState;return e===null?(As(t),a!==null?(Ne(t),ly(t,a)):(Ne(t),vp(t,s,null,i,n))):a?a!==e.memoizedState?(As(t),Ne(t),ly(t,a)):(Ne(t),t.flags&=-16777217):(e=e.memoizedProps,e!==i&&As(t),Ne(t),vp(t,s,e,i,n)),null;case 27:if(Ku(t),n=ma.current,s=t.type,e!==null&&t.stateNode!=null)e.memoizedProps!==i&&As(t);else{if(!i){if(t.stateNode===null)throw Error(et(166));return Ne(t),t.subtreeFlags&=-33554433,null}e=as.current,zr(t)?Iv(t,e):(e=Lb(s,i,n),t.stateNode=e,As(t))}return Ne(t),t.subtreeFlags&=-33554433,null;case 5:if(Ku(t),s=t.type,e!==null&&t.stateNode!=null)e.memoizedProps!==i&&As(t);else{if(!i){if(t.stateNode===null)throw Error(et(166));return Ne(t),t.subtreeFlags&=-33554433,null}if(a=as.current,zr(t))Iv(t,a);else{var r=$l(ma.current);switch(a){case 1:a=r.createElementNS("http://www.w3.org/2000/svg",s);break;case 2:a=r.createElementNS("http://www.w3.org/1998/Math/MathML",s);break;default:switch(s){case"svg":a=r.createElementNS("http://www.w3.org/2000/svg",s);break;case"math":a=r.createElementNS("http://www.w3.org/1998/Math/MathML",s);break;case"script":a=r.createElement("div"),a.innerHTML="<script><\/script>",a=a.removeChild(a.firstChild);break;case"select":a=typeof i.is=="string"?r.createElement("select",{is:i.is}):r.createElement("select"),i.multiple?a.multiple=!0:i.size&&(a.size=i.size);break;default:a=typeof i.is=="string"?r.createElement(s,{is:i.is}):r.createElement(s)}}a[gn]=t,a[$n]=i;t:for(r=t.child;r!==null;){if(r.tag===5||r.tag===6)a.appendChild(r.stateNode);else if(r.tag!==4&&r.tag!==27&&r.child!==null){r.child.return=r,r=r.child;continue}if(r===t)break t;for(;r.sibling===null;){if(r.return===null||r.return===t)break t;r=r.return}r.sibling.return=r.return,r=r.sibling}t.stateNode=a;t:switch(xn(a,s,i),s){case"button":case"input":case"select":case"textarea":i=!!i.autoFocus;break t;case"img":i=!0;break t;default:i=!1}i&&As(t)}}return Ne(t),t.subtreeFlags&=-33554433,vp(t,t.type,e===null?null:e.memoizedProps,t.pendingProps,n),null;case 6:if(e&&t.stateNode!=null)e.memoizedProps!==i&&As(t);else{if(typeof i!="string"&&t.stateNode===null)throw Error(et(166));if(e=ma.current,zr(t)){if(e=t.stateNode,n=t.memoizedProps,i=null,s=cn,s!==null)switch(s.tag){case 27:case 5:i=s.memoizedProps}e[gn]=t,e=!!(e.nodeValue===n||i!==null&&i.suppressHydrationWarning===!0||xb(e.nodeValue,n)),e||Aa(t,!0)}else e=$l(e).createTextNode(i),e[gn]=t,t.stateNode=e}return Ne(t),null;case 31:if(n=t.memoizedState,e===null||e.memoizedState!==null){if(i=zr(t),n!==null){if(e===null){if(!i)throw Error(et(318));if(e=t.memoizedState,e=e!==null?e.dehydrated:null,!e)throw Error(et(557));e[gn]=t}else cr(),(t.flags&128)===0&&(t.memoizedState=null),t.flags|=4;Ne(t),e=!1}else n=dp(),e!==null&&e.memoizedState!==null&&(e.memoizedState.hydrationErrors=n),e=!0;if(!e)return t.flags&256?(ii(t),t):(ii(t),null);if((t.flags&128)!==0)throw Error(et(558))}return Ne(t),null;case 13:if(i=t.memoizedState,e===null||e.memoizedState!==null&&e.memoizedState.dehydrated!==null){if(s=zr(t),i!==null&&i.dehydrated!==null){if(e===null){if(!s)throw Error(et(318));if(s=t.memoizedState,s=s!==null?s.dehydrated:null,!s)throw Error(et(317));s[gn]=t}else cr(),(t.flags&128)===0&&(t.memoizedState=null),t.flags|=4;Ne(t),s=!1}else s=dp(),e!==null&&e.memoizedState!==null&&(e.memoizedState.hydrationErrors=s),s=!0;if(!s)return t.flags&256?(ii(t),t):(ii(t),null)}return ii(t),(t.flags&128)!==0?(t.lanes=n,t):(n=i!==null,e=e!==null&&e.memoizedState!==null,n&&(i=t.child,s=null,i.alternate!==null&&i.alternate.memoizedState!==null&&i.alternate.memoizedState.cachePool!==null&&(s=i.alternate.memoizedState.cachePool.pool),a=null,i.memoizedState!==null&&i.memoizedState.cachePool!==null&&(a=i.memoizedState.cachePool.pool),a!==s&&(i.flags|=2048)),n!==e&&n&&(t.child.flags|=8192),xu(t,t.updateQueue),Ne(t),null);case 4:return fo(),e===null&&Dg(t.stateNode.containerInfo),t.flags|=67108864,Ne(t),null;case 10:return Ns(t.type),Ne(t),null;case 19:if(og(t),i=t.memoizedState,i===null)return Ne(t),null;if(s=(t.flags&128)!==0,a=i.rendering,a===null)if(s)xl(i,!1);else{if(ke!==0||e!==null&&(e.flags&128)!==0)for(e=t.child;e!==null;){if(a=ah(e),a!==null){for(t.flags|=128,xl(i,!1),e=a.updateQueue,t.updateQueue=e,xu(t,e),t.subtreeFlags=0,e=n,n=t.child;n!==null;)Ix(n,e),n=n.sibling;return Kl(t,yn.current&1|2),Jt&&ws(t,i.treeForkCount),t.child}e=e.sibling}i.tail!==null&&ri()>mh&&(t.flags|=128,s=!0,xl(i,!1),t.lanes=4194304)}else{if(!s)if(e=ah(a),e!==null){if(t.flags|=128,s=!0,e=e.updateQueue,t.updateQueue=e,xu(t,e),xl(i,!0),i.tail===null&&i.tailMode!=="collapsed"&&i.tailMode!=="visible"&&!a.alternate&&!Jt)return Ne(t),null}else 2*ri()-i.renderingStartTime>mh&&n!==536870912&&(t.flags|=128,s=!0,xl(i,!1),t.lanes=4194304);i.isBackwards?(a.sibling=t.child,t.child=a):(e=i.last,e!==null?e.sibling=a:t.child=a,i.last=a)}if(i.tail!==null){e=i.tail;t:{for(n=e;n!==null;){if(n.alternate!==null){n=!1;break t}n=n.sibling}n=!0}return i.rendering=e,i.tail=e.sibling,i.renderingStartTime=ri(),e.sibling=null,a=yn.current,a=s?a&1|2:a&1,i.tailMode==="visible"||i.tailMode==="collapsed"||!n||Jt?Kl(t,a):(n=a,Le(Sn,t),Le(yn,n),wn===null&&(wn=t)),Jt&&ws(t,i.treeForkCount),e}return Ne(t),null;case 22:case 23:return ii(t),rg(),i=t.memoizedState!==null,e!==null?e.memoizedState!==null!==i&&(t.flags|=8192):i&&(t.flags|=8192),i?(n&536870912)!==0&&(t.flags&128)===0&&(Ne(t),t.subtreeFlags&6&&(t.flags|=8192)):Ne(t),n=t.updateQueue,n!==null&&xu(t,n.retryQueue),n=null,e!==null&&e.memoizedState!==null&&e.memoizedState.cachePool!==null&&(n=e.memoizedState.cachePool.pool),i=null,t.memoizedState!==null&&t.memoizedState.cachePool!==null&&(i=t.memoizedState.cachePool.pool),i!==n&&(t.flags|=2048),e!==null&&vn(rr),null;case 24:return n=null,e!==null&&(n=e.memoizedState.cache),t.memoizedState.cache!==n&&(t.flags|=2048),Ns(Ze),Ne(t),null;case 25:return null;case 30:return t.flags|=33554432,Ne(t),null}throw Error(et(156,t.tag))}function CA(e,t){switch(eg(t),t.tag){case 1:return e=t.flags,e&65536?(t.flags=e&-65537|128,t):null;case 3:return Ns(Ze),fo(),e=t.flags,(e&65536)!==0&&(e&128)===0?(t.flags=e&-65537|128,t):null;case 26:case 27:case 5:return Ku(t),null;case 31:if(t.memoizedState!==null){if(ii(t),t.alternate===null)throw Error(et(340));cr()}return e=t.flags,e&65536?(t.flags=e&-65537|128,t):null;case 13:if(ii(t),e=t.memoizedState,e!==null&&e.dehydrated!==null){if(t.alternate===null)throw Error(et(340));cr()}return e=t.flags,e&65536?(t.flags=e&-65537|128,t):null;case 19:return og(t),e=t.flags,e&65536?(t.flags=e&-65537|128,e=t.memoizedState,e!==null&&(e.rendering=null,e.tail=null),t.flags|=4,t):null;case 4:return fo(),null;case 10:return Ns(t.type),null;case 22:case 23:return ii(t),rg(),e!==null&&vn(rr),e=t.flags,e&65536?(t.flags=e&-65537|128,t):null;case 24:return Ns(Ze),null;case 25:return null;default:return null}}function OS(e,t){switch(eg(t),t.tag){case 3:Ns(Ze),fo();break;case 26:case 27:case 5:Ku(t);break;case 4:fo();break;case 31:t.memoizedState!==null&&ii(t);break;case 13:ii(t);break;case 19:og(t);break;case 10:Ns(t.type);break;case 22:case 23:ii(t),rg(),e!==null&&vn(rr);break;case 24:Ns(Ze)}}function fc(e,t){try{var n=t.updateQueue,i=n!==null?n.lastEffect:null;if(i!==null){var s=i.next;n=s;do{if((n.tag&e)===e){i=void 0;var a=n.create,r=n.inst;i=a(),r.destroy=i}n=n.next}while(n!==s)}}catch(o){_e(t,t.return,o)}}function Ca(e,t,n){try{var i=t.updateQueue,s=i!==null?i.lastEffect:null;if(s!==null){var a=s.next;i=a;do{if((i.tag&e)===e){var r=i.inst,o=r.destroy;if(o!==void 0){r.destroy=void 0,s=t;var l=n,c=o;try{c()}catch(f){_e(s,l,f)}}}i=i.next}while(i!==a)}}catch(f){_e(t,t.return,f)}}function IS(e){var t=e.updateQueue;if(t!==null){var n=e.stateNode;try{Wx(t,n)}catch(i){_e(e,e.return,i)}}}function PS(e,t,n){n.props=mr(e.type,e.memoizedProps),n.state=e.memoizedState;try{n.componentWillUnmount()}catch(i){_e(e,t,i)}}function $i(e,t){try{var n=e.ref;if(n!==null){switch(e.tag){case 26:case 27:case 5:var i=e.stateNode;break;case 30:var s=e.stateNode,a=Ls(e.memoizedProps,s);(s.ref===null||s.ref.name!==a)&&(s.ref=Ab(a)),i=s.ref;break;case 7:if(e.stateNode===null){var r=new hi(e);jn(e.child,!1,gw,r,void 0,void 0),e.stateNode=r}i=e.stateNode;break;default:i=e.stateNode}typeof n=="function"?e.refCleanup=n(i):n.current=i}}catch(o){_e(e,t,o)}}function mn(e,t){var n=e.ref,i=e.refCleanup;if(n!==null)if(typeof i=="function")try{i()}catch(s){_e(e,t,s)}finally{e.refCleanup=null,e=e.alternate,e!=null&&(e.refCleanup=null)}else if(typeof n=="function")try{n(null)}catch(s){_e(e,t,s)}else n.current=null}function uh(e,t){if((e.tag===5||e.tag===27||e.tag===6)&&e.alternate===null&&t!==null)for(var n=0;n<t.length;n++)Nb(e.stateNode,t[n])}function cy(e){for(var t=e.return;t!==null&&(Eg(t)&&Nb(e.stateNode,t.stateNode),!Mg(t));)t=t.return}function Bl(e){for(var t=e.return;t!==null&&(Eg(t)&&_w(e.stateNode,t.stateNode),!Mg(t));)t=t.return}function Mg(e){return e.tag===5||e.tag===3||e.tag===27}function Eg(e){return e&&e.tag===7&&e.stateNode!==null}function dm(e){var t=e.type,n=e.memoizedProps,i=e.stateNode;try{t:switch(t){case"button":case"input":case"select":case"textarea":n.autoFocus&&i.focus();break t;case"img":n.src?i.src=n.src:n.srcSet&&(i.srcset=n.srcSet)}}catch(s){_e(e,e.return,s)}}function yp(e,t,n){try{var i=e.stateNode;jA(i,e.type,n,t),i[$n]=t}catch(s){_e(e,e.return,s)}}function FS(e){return e.tag===5||e.tag===3||e.tag===26||e.tag===27&&Da(e.type)||e.tag===4}function xp(e){t:for(;;){for(;e.sibling===null;){if(e.return===null||FS(e.return))return null;e=e.return}for(e.sibling.return=e.return,e=e.sibling;e.tag!==5&&e.tag!==6&&e.tag!==18;){if(e.tag===27&&Da(e.type)||e.flags&2||e.child===null||e.tag===4)continue t;e.child.return=e,e=e.child}if(!(e.flags&2))return e.stateNode}}function pm(e,t,n,i){var s=e.tag;if(s===5||s===6)s=e.stateNode,t?(n.nodeType===9?n.body:n.nodeName==="HTML"?n.ownerDocument.body:n).insertBefore(s,t):(t=n.nodeType===9?n.body:n.nodeName==="HTML"?n.ownerDocument.body:n,t.appendChild(s),n=n._reactRootContainer,n!=null||t.onclick!==null||(t.onclick=ns)),uh(e,i),le=!0;else if(s!==4&&(s===27&&(uh(e,i),i=null,Da(e.type)&&(n=e.stateNode,t=null)),e=e.child,e!==null))for(pm(e,t,n,i),e=e.sibling;e!==null;)pm(e,t,n,i),e=e.sibling}function hh(e,t,n,i){var s=e.tag;if(s===5||s===6)s=e.stateNode,t?n.insertBefore(s,t):n.appendChild(s),uh(e,i),le=!0;else if(s!==4&&(s===27&&(uh(e,i),i=null,Da(e.type)&&(n=e.stateNode)),e=e.child,e!==null))for(hh(e,t,n,i),e=e.sibling;e!==null;)hh(e,t,n,i),e=e.sibling}function BS(e){var t=e.stateNode,n=e.memoizedProps;try{for(var i=e.type,s=t.attributes;s.length;)t.removeAttributeNode(s[0]);xn(t,i,n),t[gn]=e,t[$n]=n}catch(a){_e(e,e.return,a)}}var fh=!1,si=null;function uy(e){(e.tag===30||(e.subtreeFlags&33554432)!==0)&&(fh=!0)}var ts=null;function hy(){var e=ts;return ts=null,e}var Kn=0;function Ro(e,t,n,i,s){return Kn=0,zS(e.child,t,n,i,s)}function zS(e,t,n,i,s){for(var a=!1;e!==null;){if(e.tag===5){var r=e.stateNode;if(i!==null){var o=Om(r);i.push(o),o.view&&(a=!0)}else a||Om(r).view&&(a=!0);fh=!0,Mb(r,Kn===0?t:t+"_"+Kn,n),Kn++}else(e.tag!==22||e.memoizedState===null)&&(e.tag===30&&s||zS(e.child,t,n,i,s)&&(a=!0));e=e.sibling}return a}function os(e,t){for(;e!==null;)e.tag===5?Eb(e.stateNode,e.memoizedProps):(e.tag!==22||e.memoizedState===null)&&(e.tag===30&&t||os(e.child,t)),e=e.sibling}function Bu(e){if((e.subtreeFlags&18874368)!==0)for(e=e.child;e!==null;){if((e.tag!==22||e.memoizedState===null)&&(Bu(e),e.tag===30&&(e.flags&18874368)!==0&&e.stateNode.paired)){var t=e.memoizedProps;if(t.name==null||t.name==="auto")throw Error(et(544));var n=t.name;t=Bs(t.default,t.share),t!=="none"&&(Ro(e,n,t,null,!1)||os(e.child,!1))}e=e.sibling}}function mm(e,t){if(e.tag===30){var n=e.stateNode,i=e.memoizedProps,s=Ls(i,n),a=Bs(i.default,n.paired?i.share:i.enter);a!=="none"?Ro(e,s,a,null,!1)?(Bu(e),n.paired||t||vo(e,i.onEnter)):os(e.child,!1):Bu(e)}else if((e.subtreeFlags&33554432)!==0)for(e=e.child;e!==null;)mm(e,t),e=e.sibling;else Bu(e)}function gm(e){if(si!==null&&si.size!==0){var t=si;if((e.subtreeFlags&18874368)!==0)for(e=e.child;e!==null;){if(e.tag!==22||e.memoizedState===null){if(e.tag===30&&(e.flags&18874368)!==0){var n=e.memoizedProps,i=n.name;if(i!=null&&i!=="auto"){var s=t.get(i);if(s!==void 0){var a=Bs(n.default,n.share);if(a!=="none"&&(Ro(e,i,a,null,!1)?(a=e.stateNode,s.paired=a,a.paired=s,vo(e,n.onShare)):os(e.child,!1)),t.delete(i),t.size===0)break}}}gm(e)}e=e.sibling}}}function _m(e){if(e.tag===30){var t=e.memoizedProps,n=Ls(t,e.stateNode),i=si!==null?si.get(n):void 0,s=Bs(t.default,i!==void 0?t.share:t.exit);s!=="none"&&(Ro(e,n,s,null,!1)?i!==void 0?(s=e.stateNode,i.paired=s,s.paired=i,si.delete(n),vo(e,t.onShare)):vo(e,t.onExit):os(e.child,!1)),si!==null&&gm(e)}else if((e.subtreeFlags&33554432)!==0)for(e=e.child;e!==null;)_m(e),e=e.sibling;else si!==null&&gm(e)}function HS(e){for(e=e.child;e!==null;){if(e.tag===30){var t=e.memoizedProps,n=Ls(t,e.stateNode);t=Bs(t.default,t.update),e.flags&=-5,t!=="none"&&Ro(e,n,t,e.memoizedState=[],!1)}else(e.subtreeFlags&33554432)!==0&&HS(e);e=e.sibling}}function vm(e){if((e.subtreeFlags&18874368)!==0)for(e=e.child;e!==null;){if(e.tag!==22||e.memoizedState===null){if(e.tag===30&&(e.flags&18874368)!==0){var t=e.stateNode;t.paired!==null&&(t.paired=null,os(e.child,!1))}vm(e)}e=e.sibling}}function zu(e){if(e.tag===30)e.stateNode.paired=null,os(e.child,!1),vm(e);else if((e.subtreeFlags&33554432)!==0)for(e=e.child;e!==null;)zu(e),e=e.sibling;else vm(e)}function GS(e){for(e=e.child;e!==null;)e.tag===30?os(e.child,!1):(e.subtreeFlags&33554432)!==0&&GS(e),e=e.sibling}function Tg(e,t,n,i,s,a,r){for(var o=!1;t!==null;){if(t.tag===5){var l=t.stateNode;if(a!==null&&Kn<a.length){var c=a[Kn],f=Om(l);(c.view||f.view)&&(o=!0);var p;if(p=(e.flags&4)===0)if(f.clip)p=!0;else{p=c.rect;var u=f.rect;p=p.y!==u.y||p.x!==u.x||p.height!==u.height||p.width!==u.width}p&&(e.flags|=4),f.abs?f=!c.abs:(c=c.rect,f=f.rect,f=c.height!==f.height||c.width!==f.width),f&&(e.flags|=32)}else e.flags|=32;(e.flags&4)!==0&&Mb(l,Kn===0?n:n+"_"+Kn,s),o&&(e.flags&4)!==0||(ts===null&&(ts=[]),ts.push(l,Kn===0?i:i+"_"+Kn,t.memoizedProps)),Kn++}else(t.tag!==22||t.memoizedState===null)&&(t.tag===30&&r?e.flags|=t.flags&32:Tg(e,t.child,n,i,s,a,r)&&(o=!0));t=t.sibling}return o}function VS(e,t){for(e=e.child;e!==null;){if(e.tag===30){var n=e.memoizedProps,i=e.stateNode,s=Ls(n,i),a=Bs(n.default,n.update);if(t){i=i.clones;var r=i===null?null:i.map(sw)}else r=e.memoizedState,e.memoizedState=null;i=e;var o=e.child;Kn=0,s=Tg(i,o,s,s,a,r,!1),(e.flags&4)!==0&&s&&(t||vo(e,n.onUpdate))}else(e.subtreeFlags&33554432)!==0&&VS(e,t);e=e.sibling}}var rn=!1,fe=!1,Ji=!1,Sp=!1,fy=typeof WeakSet=="function"?WeakSet:Set,on=null,Qi=!1,Cl=!1,dh=!1,ym=!1;function RA(e,t,n){if(e=e.containerInfo,Dm=Eo,e=wx(e),Qm(e)){if("selectionStart"in e)var i={start:e.selectionStart,end:e.selectionEnd};else t:{i=(i=e.ownerDocument)&&i.defaultView||window;var s=i.getSelection&&i.getSelection();if(s&&s.rangeCount!==0){i=s.anchorNode;var a=s.anchorOffset,r=s.focusNode;s=s.focusOffset;try{i.nodeType,r.nodeType}catch{i=null;break t}var o=0,l=-1,c=-1,f=0,p=0,u=e,d=null;e:for(;;){for(var v;u!==i||a!==0&&u.nodeType!==3||(l=o+a),u!==r||s!==0&&u.nodeType!==3||(c=o+s),u.nodeType===3&&(o+=u.nodeValue.length),(v=u.firstChild)!==null;)d=u,u=v;for(;;){if(u===e)break e;if(d===i&&++f===a&&(l=o),d===r&&++p===s&&(c=o),(v=u.nextSibling)!==null)break;u=d,d=u.parentNode}u=v}i=l===-1||c===-1?null:{start:l,end:c}}else i=null}i=i||{start:0,end:0}}else i=null;for(Lm={focusedElem:e,selectionRange:i},Eo=!1,n=(n&335544064)===n,on=t,t=n?9270:1024;on!==null;){if(e=on,n&&(i=e.deletions,i!==null))for(a=0;a<i.length;a++)n&&_m(i[a]);if(e.alternate===null&&(e.flags&2)!==0)n&&uy(e),Su(n);else{if(e.tag===22){if(i=e.alternate,e.memoizedState!==null){i!==null&&i.memoizedState===null&&n&&_m(i),Su(n);continue}else if(i!==null&&i.memoizedState!==null){n&&uy(e),Su(n);continue}}i=e.child,(e.subtreeFlags&t)!==0&&i!==null?(i.return=e,on=i):(n&&HS(e),Su(n))}}si=null}function Su(e){for(;on!==null;){var t=on,n=e,i=t.alternate,s=t.flags;switch(t.tag){case 0:case 11:case 15:break;case 1:if((s&1024)!==0&&i!==null){n=void 0,s=i.memoizedProps,i=i.memoizedState;var a=t.stateNode;try{var r=mr(t.type,s);n=a.getSnapshotBeforeUpdate(r,i),a.__reactInternalSnapshotBeforeUpdate=n}catch(o){_e(t,t.return,o)}}break;case 3:if((s&1024)!==0){if(i=t.stateNode.containerInfo,n=i.nodeType,n===9)Im(i);else if(n===1)switch(i.nodeName){case"HEAD":case"HTML":case"BODY":Im(i);break;default:i.textContent=""}}break;case 5:case 26:case 27:case 6:case 4:case 17:break;case 30:n&&i!==null&&(n=Ls(i.memoizedProps,i.stateNode),s=t.memoizedProps,s=Bs(s.default,s.update),s!=="none"&&Ro(i,n,s,i.memoizedState=[],!0));break;default:if((s&1024)!==0)throw Error(et(163))}if(i=t.sibling,i!==null){i.return=t.return,on=i;break}on=t.return}}function kS(e,t,n){var i=n.flags;switch(n.tag){case 0:case 11:case 15:ji(e,n),i&4&&fc(5,n);break;case 1:if(ji(e,n),i&4)if(e=n.stateNode,t===null)try{e.componentDidMount()}catch(r){_e(n,n.return,r)}else{var s=mr(n.type,t.memoizedProps);t=t.memoizedState;try{e.componentDidUpdate(s,t,e.__reactInternalSnapshotBeforeUpdate)}catch(r){_e(n,n.return,r)}}i&64&&IS(n),i&512&&$i(n,n.return);break;case 3:if(ji(e,n),i&64&&(e=n.updateQueue,e!==null)){if(t=null,n.child!==null)switch(n.child.tag){case 27:case 5:t=n.child.stateNode;break;case 1:t=n.child.stateNode}try{Wx(e,t)}catch(r){_e(n,n.return,r)}}break;case 27:t===null&&i&4&&BS(n);case 26:case 5:ji(e,n),t===null&&i&4&&dm(n),i&512&&$i(n,n.return);break;case 12:ji(e,n);break;case 31:ji(e,n),i&4&&YS(e,n);break;case 13:ji(e,n),i&4&&ZS(e,n),i&64&&(e=n.memoizedState,e!==null&&(e=e.dehydrated,e!==null&&(n=GA.bind(null,n),xw(e,n))));break;case 22:if(i=n.memoizedState!==null||rn,!i){var a=t!==null&&t.memoizedState!==null||fe;t=rn,s=fe,rn=i,(fe=a)&&!s?(i=2,(n.subtreeFlags&8772)!==0&&(i|=1),Oi(e,n,i)):ji(e,n),rn=t,fe=s}break;case 30:ji(e,n),i&512&&$i(n,n.return);break;case 7:i&512&&$i(n,n.return);default:ji(e,n)}}function xm(e,t){for(e=e.child;e!==null;)XS(e,t),e=e.sibling}function XS(e,t){switch(e.tag){case 5:case 26:try{var n=e.stateNode;if(t){var i=n.style;typeof i.setProperty=="function"?i.setProperty("display","none","important"):i.display="none"}else{var s=e.stateNode,a=e.memoizedProps.style,r=a!=null&&a.hasOwnProperty("display")?a.display:null;s.style.display=r==null||typeof r=="boolean"?"":(""+r).trim()}}catch(l){_e(e,e.return,l)}Sm(e,t);break;case 6:try{e.stateNode.nodeValue=t?"":e.memoizedProps,le=!0}catch(l){_e(e,e.return,l)}break;case 18:try{var o=e.stateNode;t?Cy(o,!0):Cy(e.stateNode,!1)}catch(l){_e(e,e.return,l)}break;case 22:case 23:e.memoizedState===null&&xm(e,t);break;default:xm(e,t)}}function Sm(e,t){if(e.subtreeFlags&67108864)for(e=e.child;e!==null;){t:{var n=e,i=t;switch(n.tag){case 4:XS(n,i);break t;case 22:n.memoizedState===null&&Sm(n,i);break t;default:Sm(n,i)}}e=e.sibling}}function WS(e){var t=e.alternate;t!==null&&(e.alternate=null,WS(t)),e.child=null,e.deletions=null,e.sibling=null,e.tag===5&&(t=e.stateNode,t!==null&&Mh(t)),e.stateNode=null,e.return=null,e.dependencies=null,e.memoizedProps=null,e.memoizedState=null,e.pendingProps=null,e.stateNode=null,e.updateQueue=null}var Fe=null,Yn=!1;function Ui(e,t,n){for(n=n.child;n!==null;)qS(e,t,n),n=n.sibling}function qS(e,t,n){if(oi&&typeof oi.onCommitFiberUnmount=="function")try{oi.onCommitFiberUnmount(ac,n)}catch{}switch(n.tag){case 26:fe||mn(n,t),Ui(e,t,n),n.memoizedState?n.memoizedState.count--:n.stateNode&&!fe&&(n=n.stateNode,n.parentNode.removeChild(n));break;case 27:fe||mn(n,t),Bl(n);var i=Fe,s=Yn;Da(n.type)&&(Fe=n.stateNode,Yn=!1),Ui(e,t,n),Ub(n.stateNode,n.type,n.memoizedProps),Fe=i,Yn=s;break;case 5:fe||mn(n,t),Bl(n);case 6:if(n.tag===6&&Bl(n),i=Fe,s=Yn,Fe=null,Ui(e,t,n),Fe=i,Yn=s,Fe!==null)if(Yn)try{(Fe.nodeType===9?Fe.body:Fe.nodeName==="HTML"?Fe.ownerDocument.body:Fe).removeChild(n.stateNode),le=!0}catch(a){_e(n,t,a)}else try{Fe.removeChild(n.stateNode),le=!0}catch(a){_e(n,t,a)}break;case 18:Fe!==null&&(Yn?(e=Fe,wy(e.nodeType===9?e.body:e.nodeName==="HTML"?e.ownerDocument.body:e,n.stateNode),To(e)):wy(Fe,n.stateNode));break;case 4:i=Fe,s=Yn,Fe=n.stateNode.containerInfo,Yn=!0,Ui(e,t,n),Fe=i,Yn=s;break;case 0:case 11:case 14:case 15:Ca(2,n,t),fe||Ca(4,n,t),Ui(e,t,n);break;case 1:fe||(mn(n,t),i=n.stateNode,typeof i.componentWillUnmount=="function"&&PS(n,t,i)),Ui(e,t,n);break;case 21:Ui(e,t,n);break;case 22:fe=(i=fe)||n.memoizedState!==null,Ui(e,t,n),fe=i;break;case 30:mn(n,t),Ui(e,t,n);break;case 7:fe||mn(n,t),Ui(e,t,n);break;default:Ui(e,t,n)}}function YS(e,t){if(t.memoizedState===null&&(e=t.alternate,e!==null&&(e=e.memoizedState,e!==null))){e=e.dehydrated;try{To(e)}catch(n){_e(t,t.return,n)}}}function ZS(e,t){if(t.memoizedState===null&&(e=t.alternate,e!==null&&(e=e.memoizedState,e!==null&&(e=e.dehydrated,e!==null))))try{To(e)}catch(n){_e(t,t.return,n)}}function NA(e){switch(e.tag){case 31:case 13:case 19:var t=e.stateNode;return t===null&&(t=e.stateNode=new fy),t;case 22:return e=e.stateNode,t=e._retryCache,t===null&&(t=e._retryCache=new fy),t;default:throw Error(et(435,e.tag))}}function bu(e,t){var n=NA(e);t.forEach(function(i){if(!n.has(i)){n.add(i);var s=VA.bind(null,e,i);i.then(s,s)}})}function Fn(e,t,n){var i=t.deletions;if(i!==null)for(var s=0;s<i.length;s++){var a=i[s],r=e,o=t,l=o;t:for(;l!==null;){switch(l.tag){case 27:if(Da(l.type)){Fe=l.stateNode,Yn=!1;break t}break;case 5:Fe=l.stateNode,Yn=!1;break t;case 3:case 4:Fe=l.stateNode.containerInfo,Yn=!0;break t}l=l.return}if(Fe===null)throw Error(et(160));qS(r,o,a),Fe=null,Yn=!1,r=a.alternate,r!==null&&(r.return=null),a.return=null}if(t.subtreeFlags&13886)for(t=t.child;t!==null;)KS(t,e,n),t=t.sibling}var Ii=null;function KS(e,t,n){var i=e.alternate,s=e.flags;switch(e.tag){case 0:case 11:case 14:case 15:if(s&4&&(i=e.updateQueue,i=i!==null?i.events:null,i!==null))for(var a=0;a<i.length;a++){var r=i[a];r.ref.impl=r.nextImpl}Fn(t,e,n),Bn(e),s&4&&(Ca(3,e,e.return),fc(3,e),Ca(5,e,e.return));break;case 1:Fn(t,e,n),Bn(e),s&512&&(fe||i===null||mn(i,i.return)),s&64&&rn&&(e=e.updateQueue,e!==null&&(t=e.callbacks,t!==null&&(n=e.shared.hiddenCallbacks,e.shared.hiddenCallbacks=n===null?t:n.concat(t))));break;case 26:if(a=Ii,Fn(t,e,n),Bn(e),s&512&&(fe||i===null||mn(i,i.return)),s&4)if(s=i!==null?i.memoizedState:null,n=e.memoizedState,i===null)if(n===null)if(e.stateNode===null)if(rn)e.stateNode=bb(e.type,e.memoizedProps,t.containerInfo,e);else{t:{t=e.type,n=e.memoizedProps,s=a.ownerDocument||a;e:switch(t){case"title":i=s.getElementsByTagName("title")[0],(!i||i[lc]||i[gn]||i.namespaceURI==="http://www.w3.org/2000/svg"||i.hasAttribute("itemprop"))&&(i=s.createElement(t),s.head.insertBefore(i,s.querySelector("head > title"))),xn(i,t,n),i[gn]=e,ln(i),t=i;break t;case"link":if(a=Py("link","href",s).get(t+(n.href||""))){for(r=0;r<a.length;r++)if(i=a[r],i.getAttribute("href")===(n.href==null||n.href===""?null:n.href)&&i.getAttribute("rel")===(n.rel==null?null:n.rel)&&i.getAttribute("title")===(n.title==null?null:n.title)&&i.getAttribute("crossorigin")===(n.crossOrigin==null?null:n.crossOrigin)){a.splice(r,1);break e}}i=s.createElement(t),xn(i,t,n),s.head.appendChild(i);break;case"meta":if(a=Py("meta","content",s).get(t+(n.content||""))){for(r=0;r<a.length;r++)if(i=a[r],i.getAttribute("content")===(n.content==null?null:""+n.content)&&i.getAttribute("name")===(n.name==null?null:n.name)&&i.getAttribute("property")===(n.property==null?null:n.property)&&i.getAttribute("http-equiv")===(n.httpEquiv==null?null:n.httpEquiv)&&i.getAttribute("charset")===(n.charSet==null?null:n.charSet)){a.splice(r,1);break e}}i=s.createElement(t),xn(i,t,n),s.head.appendChild(i);break;default:throw Error(et(468,t))}i[gn]=e,ln(i),t=i}e.stateNode=t}else rn||Bm(a,e.type,e.stateNode);else e.stateNode=Iy(a,n,e.memoizedProps);else s!==n?(s===null?(t=i.stateNode,t===null||fe||t.parentNode.removeChild(t)):s.count--,n===null?rn||Bm(a,e.type,e.stateNode):Iy(a,n,e.memoizedProps)):n===null&&e.stateNode!==null&&yp(e,e.memoizedProps,i.memoizedProps);break;case 27:Fn(t,e,n),Bn(e),s&512&&(fe||i===null||mn(i,i.return)),i!==null&&s&4&&yp(e,e.memoizedProps,i.memoizedProps);break;case 5:if(a=Ji,Ji=!1,Fn(t,e,n),Ji=a,Bn(e),s&512&&(fe||i===null||mn(i,i.return)),e.flags&32){t=e.stateNode;try{mo(t,""),le=!0}catch(f){_e(e,e.return,f)}}s&4&&e.stateNode!=null&&(t=e.memoizedProps,yp(e,t,i!==null?i.memoizedProps:t)),s&1024&&(Sp=!0);break;case 6:if(Fn(t,e,n),Bn(e),s&4){if(e.stateNode===null)throw Error(et(162));t=e.memoizedProps,n=e.stateNode;try{n.nodeValue=t,le=!0}catch(f){_e(e,e.return,f)}}break;case 3:if(le=!1,ku=null,a=Ii,Ii=tc(t.containerInfo),Fn(t,e,n),Ii=a,Bn(e),s&4&&i!==null&&i.memoizedState.isDehydrated)try{To(t.containerInfo)}catch(f){_e(e,e.return,f)}Sp&&(Sp=!1,JS(e)),le=!1;break;case 4:s=Ji,Ji=rn,i=vv(),a=Ii,Ii=tc(e.stateNode.containerInfo),Fn(t,e,n),Bn(e),Ii=a,le&&Cl&&(dh=!0),le=i,Ji=s;break;case 12:Fn(t,e,n),Bn(e);break;case 31:Fn(t,e,n),Bn(e),s&4&&(t=e.updateQueue,t!==null&&(e.updateQueue=null,bu(e,t)));break;case 13:Fn(t,e,n),Bn(e),e.child.flags&8192&&e.memoizedState!==null!=(i!==null&&i.memoizedState!==null)&&(Ph=ri()),s&4&&(t=e.updateQueue,t!==null&&(e.updateQueue=null,bu(e,t)));break;case 22:a=e.memoizedState!==null,r=i!==null&&i.memoizedState!==null;var o=rn,l=fe,c=Ji;rn=o||a,Ji=c||a,fe=l||r,Fn(t,e,n),fe=l,Ji=c,rn=o,Bn(e),s&8192&&(t=e.stateNode,t._visibility=a?t._visibility&-2:t._visibility|1,!a||i===null||r||rn||fe||(t=r||fe,n=rn,i=fe,rn=a||rn,fe=t,aa(e,2),rn=n,fe=i),!a&&Ji||xm(e,a)),s&4&&(t=e.updateQueue,t!==null&&(n=t.retryQueue,n!==null&&(t.retryQueue=null,bu(e,n))));break;case 19:Fn(t,e,n),Bn(e),s&4&&(t=e.updateQueue,t!==null&&(e.updateQueue=null,bu(e,t)));break;case 30:s&512&&(fe||i===null||mn(i,i.return)),s=vv(),a=Cl,r=(n&335544064)===n,o=e.memoizedProps,Cl=r&&Bs(o.default,o.update)!=="none",Fn(t,e,n),Bn(e),r&&i!==null&&le&&(e.flags|=4),Cl=a,le=s;break;case 21:break;case 7:s&512&&(fe||i===null||mn(i,i.return)),i&&i.stateNode!==null&&(i.stateNode._fragmentFiber=e);default:Fn(t,e,n),Bn(e)}}function Bn(e){var t=e.flags;if(t&2){try{for(var n,i=e.return;i!==null;){if(FS(i)){n=i;break}i=i.return}i=null;for(var s=e.return;s!==null;){if(Eg(s)){var a=s.stateNode;i===null?i=[a]:i.push(a)}if(Mg(s))break;s=s.return}var r=i;if(n==null)throw Error(et(160));switch(n.tag){case 27:var o=n.stateNode,l=xp(e);hh(e,l,o,r);break;case 5:var c=n.stateNode;n.flags&32&&(mo(c,""),n.flags&=-33);var f=xp(e);hh(e,f,c,r);break;case 3:case 4:var p=n.stateNode.containerInfo,u=xp(e);pm(e,u,p,r);break;default:throw Error(et(161))}}catch(d){_e(e,e.return,d)}e.flags&=-3}t&4096&&(e.flags&=-4097)}function JS(e){if(e.subtreeFlags&1024)for(e=e.child;e!==null;){var t=e;JS(t),t.tag===5&&t.flags&1024&&(t=t.stateNode,Eo=!0,t.reset(),Eo=!1),e=e.sibling}}function Hr(e,t){if(t.subtreeFlags&9270)for(t=t.child;t!==null;)QS(t,e),t=t.sibling;else VS(t,!1)}function QS(e,t){var n=e.alternate;if(n===null)mm(e,!1);else switch(e.tag){case 3:if(ym=Qi=!1,hy(),Hr(t,e),!Qi&&!dh){if(e=ts,e!==null)for(var i=0;i<e.length;i+=3){n=e[i];var s=e[i+1];Eb(n,e[i+2]),n=n.ownerDocument.documentElement,n!==null&&n.animate({opacity:[0,0],pointerEvents:["none","none"]},{duration:0,fill:"forwards",pseudoElement:"::view-transition-group("+s+")"})}e=t.containerInfo,e=e.nodeType===9?e.documentElement:e.ownerDocument.documentElement,e!==null&&e.style.viewTransitionName===""&&(e.style.viewTransitionName="none",e.animate({opacity:[0,0],pointerEvents:["none","none"]},{duration:0,fill:"forwards",pseudoElement:"::view-transition-group(root)"}),e.animate({width:[0,0],height:[0,0]},{duration:0,fill:"forwards",pseudoElement:"::view-transition"})),ym=!0}ts=null;break;case 5:Hr(t,e);break;case 4:i=Qi,Qi=!1,Hr(t,e),Qi&&(dh=!0),Qi=i;break;case 22:e.memoizedState===null&&(n.memoizedState!==null?mm(e,!1):Hr(t,e));break;case 30:i=Qi,s=hy(),Qi=!1,Hr(t,e),Qi&&(e.flags|=4);var a=e.memoizedProps,r=e.stateNode;t=Ls(a,r),r=Ls(n.memoizedProps,r);var o=Bs(a.default,a.update);o==="none"?t=!1:(a=n.memoizedState,n.memoizedState=null,n=e.child,Kn=0,t=Tg(e,n,t,r,o,a,!0),Kn!==(a===null?0:a.length)&&(e.flags|=32)),(e.flags&4)!==0&&t?(vo(e,e.memoizedProps.onUpdate),ts=s):s!==null&&(s.push.apply(s,ts),ts=s),Qi=(e.flags&32)!==0?!0:i;break;default:Hr(t,e)}}function ji(e,t){if(t.subtreeFlags&8772)for(t=t.child;t!==null;)kS(e,t.alternate,t),t=t.sibling}function aa(e,t){for(e=e.child;e!==null;){var n=e,i=t;switch(n.tag){case 0:case 11:case 14:case 15:Ca(4,n,n.return),aa(n,i);break;case 1:mn(n,n.return);var s=n.stateNode;typeof s.componentWillUnmount=="function"&&PS(n,n.return,s),aa(n,i);break;case 27:(i&2)!==0&&Ub(n.stateNode,n.type,n.memoizedProps);case 5:mn(n,n.return),n.tag!==5&&n.tag!==27||Bl(n),aa(n,i);break;case 6:Bl(n);break;case 26:mn(n,n.return),s=n.stateNode,n.memoizedState!==null||s===null||fe||s.parentNode.removeChild(s),aa(n,i);break;case 22:n.memoizedState===null&&aa(n,i);break;case 30:mn(n,n.return),aa(n,i);break;case 7:mn(n,n.return);default:aa(n,i)}e=e.sibling}}function Oi(e,t,n){for(n=(t.subtreeFlags&8772)!==0?n:n&-2,t=t.child;t!==null;){var i=t.alternate,s=e,a=t,r=a.flags,o=(n&1)!==0;switch(a.tag){case 0:case 11:case 15:Oi(s,a,n),fc(4,a);break;case 1:if(Oi(s,a,n),i=a,s=i.stateNode,typeof s.componentDidMount=="function")try{s.componentDidMount()}catch(f){_e(i,i.return,f)}if(i=a,s=i.updateQueue,s!==null){var l=i.stateNode;try{var c=s.shared.hiddenCallbacks;if(c!==null)for(s.shared.hiddenCallbacks=null,s=0;s<c.length;s++)Xx(c[s],l)}catch(f){_e(i,i.return,f)}}o&&r&64&&IS(a),$i(a,a.return);break;case 27:(n&2)!==0&&BS(a);case 5:a.tag!==5&&a.tag!==27||cy(a),Oi(s,a,n),o&&i===null&&r&4&&dm(a),$i(a,a.return);break;case 6:cy(a);break;case 26:l=a.stateNode,a.memoizedState!==null||l===null||rn||Bm(tc(l.ownerDocument),a.type,l),Oi(s,a,n),o&&i===null&&r&4&&dm(a),$i(a,a.return);break;case 12:Oi(s,a,n);break;case 31:Oi(s,a,n),o&&r&4&&YS(s,a);break;case 13:Oi(s,a,n),o&&r&4&&ZS(s,a);break;case 22:a.memoizedState===null&&Oi(s,a,n),$i(a,a.return);break;case 30:Oi(s,a,n),$i(a,a.return);break;case 7:$i(a,a.return);default:Oi(s,a,n)}t=t.sibling}}function Ag(e,t){var n=null;e!==null&&e.memoizedState!==null&&e.memoizedState.cachePool!==null&&(n=e.memoizedState.cachePool.pool),e=null,t.memoizedState!==null&&t.memoizedState.cachePool!==null&&(e=t.memoizedState.cachePool.pool),e!==n&&(e!=null&&e.refCount++,n!=null&&uc(n))}function wg(e,t){e=null,t.alternate!==null&&(e=t.alternate.memoizedState.cache),t=t.memoizedState.cache,t!==e&&(t.refCount++,e!=null&&uc(e))}function yi(e,t,n,i){var s=(n&335544064)===n;if(t.subtreeFlags&(s?10262:10256))for(t=t.child;t!==null;)jS(e,t,n,i),t=t.sibling;else s&&GS(t)}function jS(e,t,n,i){var s=(n&335544064)===n;s&&t.alternate===null&&t.return!==null&&t.return.alternate!==null&&zu(t);var a=t.flags;switch(t.tag){case 0:case 11:case 15:yi(e,t,n,i),a&2048&&fc(9,t);break;case 1:yi(e,t,n,i);break;case 3:yi(e,t,n,i),s&&ym&&(e=e.containerInfo,e=e.nodeType===9?e.body:e.nodeName==="HTML"?e.ownerDocument.body:e,e.style.viewTransitionName==="root"&&(e.style.viewTransitionName=""),e=e.ownerDocument.documentElement,e!==null&&e.style.viewTransitionName==="none"&&(e.style.viewTransitionName="")),a&2048&&(a=null,t.alternate!==null&&(a=t.alternate.memoizedState.cache),t=t.memoizedState.cache,t!==a&&(t.refCount++,a!=null&&uc(a)));break;case 12:if(a&2048){yi(e,t,n,i),a=t.stateNode;try{var r=t.memoizedProps,o=r.id,l=r.onPostCommit;typeof l=="function"&&l(o,t.alternate===null?"mount":"update",a.passiveEffectDuration,-0)}catch(c){_e(t,t.return,c)}}else yi(e,t,n,i);break;case 31:yi(e,t,n,i);break;case 13:yi(e,t,n,i);break;case 23:break;case 22:r=t.stateNode,o=t.alternate,t.memoizedState!==null?(s&&o!==null&&o.memoizedState===null&&zu(o),r._visibility&2?yi(e,t,n,i):zl(e,t)):(s&&o!==null&&o.memoizedState!==null&&zu(t),r._visibility&2?yi(e,t,n,i):(r._visibility|=2,Vr(e,t,n,i,(t.subtreeFlags&10256)!==0||!1))),a&2048&&Ag(o,t);break;case 24:yi(e,t,n,i),a&2048&&wg(t.alternate,t);break;case 30:s&&(a=t.alternate,a!==null&&(os(a.child,!0),os(t.child,!0))),yi(e,t,n,i);break;default:yi(e,t,n,i)}}function Vr(e,t,n,i,s){for(s=s&&((t.subtreeFlags&10256)!==0||!1),t=t.child;t!==null;){var a=e,r=t,o=n,l=i,c=r.flags;switch(r.tag){case 0:case 11:case 15:Vr(a,r,o,l,s),fc(8,r);break;case 23:break;case 22:var f=r.stateNode;r.memoizedState!==null?f._visibility&2?Vr(a,r,o,l,s):zl(a,r):(f._visibility|=2,Vr(a,r,o,l,s)),s&&c&2048&&Ag(r.alternate,r);break;case 24:Vr(a,r,o,l,s),s&&c&2048&&wg(r.alternate,r);break;default:Vr(a,r,o,l,s)}t=t.sibling}}function zl(e,t){if(t.subtreeFlags&10256)for(t=t.child;t!==null;){var n=e,i=t,s=i.flags;switch(i.tag){case 22:zl(n,i),s&2048&&Ag(i.alternate,i);break;case 24:zl(n,i),s&2048&&wg(i.alternate,i);break;default:zl(n,i)}t=t.sibling}}var er=8192;function ja(e,t,n){if(e.subtreeFlags&er)for(e=e.child;e!==null;)$S(e,t,n),e=e.sibling}function $S(e,t,n){switch(e.tag){case 26:ja(e,t,n),e.flags&er&&(e.memoizedState!==null?Ow(n,Ii,e.memoizedState,e.memoizedProps):(e=e.stateNode,(t&335544128)===t&&By(n,e)));break;case 5:ja(e,t,n),e.flags&er&&(e=e.stateNode,(t&335544128)===t&&By(n,e));break;case 3:case 4:var i=Ii;Ii=tc(e.stateNode.containerInfo),ja(e,t,n),Ii=i;break;case 22:e.memoizedState===null&&(i=e.alternate,i!==null&&i.memoizedState!==null?(i=er,er=16777216,ja(e,t,n),er=i):ja(e,t,n));break;case 30:if((e.flags&er)!==0&&(i=e.memoizedProps.name,i!=null&&i!=="auto")){var s=e.stateNode;s.paired=null,si===null&&(si=new Map),si.set(i,s)}ja(e,t,n);break;default:ja(e,t,n)}}function tb(e){var t=e.alternate;if(t!==null&&(e=t.child,e!==null)){t.child=null;do t=e.sibling,e.sibling=null,e=t;while(e!==null)}}function Sl(e){var t=e.deletions;if((e.flags&16)!==0){if(t!==null)for(var n=0;n<t.length;n++){var i=t[n];on=i,nb(i,e)}tb(e)}if(e.subtreeFlags&10256)for(e=e.child;e!==null;)eb(e),e=e.sibling}function eb(e){switch(e.tag){case 0:case 11:case 15:Sl(e),e.flags&2048&&Ca(9,e,e.return);break;case 3:Sl(e);break;case 12:Sl(e);break;case 22:var t=e.stateNode;e.memoizedState!==null&&t._visibility&2&&(e.return===null||e.return.tag!==13)?(t._visibility&=-3,Hu(e)):Sl(e);break;default:Sl(e)}}function Hu(e){var t=e.deletions;if((e.flags&16)!==0){if(t!==null)for(var n=0;n<t.length;n++){var i=t[n];on=i,nb(i,e)}tb(e)}for(e=e.child;e!==null;){switch(t=e,t.tag){case 0:case 11:case 15:Ca(8,t,t.return),Hu(t);break;case 22:n=t.stateNode,n._visibility&2&&(n._visibility&=-3,Hu(t));break;default:Hu(t)}e=e.sibling}}function nb(e,t){for(;on!==null;){var n=on;switch(n.tag){case 0:case 11:case 15:Ca(8,n,t);break;case 23:case 22:if(n.memoizedState!==null&&n.memoizedState.cachePool!==null){var i=n.memoizedState.cachePool.pool;i!=null&&i.refCount++}break;case 24:uc(n.memoizedState.cache)}if(i=n.child,i!==null)i.return=n,on=i;else t:for(n=e;on!==null;){i=on;var s=i.sibling,a=i.return;if(WS(i),i===n){on=null;break t}if(s!==null){s.return=a,on=s;break t}on=a}}}var DA={getCacheForType:function(e){var t=_n(Ze),n=t.data.get(e);return n===void 0&&(n=e(),t.data.set(e,n)),n},cacheSignal:function(){return _n(Ze).controller.signal}},LA=typeof WeakMap=="function"?WeakMap:Map,ue=0,Me=null,$t=null,ie=0,me=0,ei=null,fa=!1,No=!1,Cg=!1,Ps=0,ke=0,Ra=0,lr=0,ph=0,ai=0,_o=0,Hl=null,Zn=null,bm=!1,Ph=0,ib=0,mh=1/0,gh=null,Sa=null,Ge=0,Fi=null,gr=null,rs=0,Mm=0,Em=null,sb=null,co=null,uo=null,ho=null,Gl=0,Gu=null;function ci(){return(ue&2)!==0&&ie!==0?ie&-ie:Ft.T!==null?Ng():lx()}function ab(){if(ai===0)if((ie&536870912)===0||Jt){var e=cu;cu<<=1,(cu&3932160)===0&&(cu=262144),ai=e}else ai=536870912;return e=Sn.current,e!==null&&(e.flags|=32),ai}function vo(e,t){if(t!=null){var n=e.stateNode,i=n.ref;i===null&&(i=n.ref=Ab(Ls(e.memoizedProps,n))),uo===null&&(uo=[]),uo.push(t.bind(null,i))}}function Qn(e,t,n){(e===Me&&(me===2||me===9)||e.cancelPendingCommit!==null)&&(yo(e,0),da(e,ie,ai,!1)),oc(e,n),((ue&2)===0||e!==Me)&&(e===Me&&((ue&2)===0&&(lr|=n),ke===4&&da(e,ie,ai,!1)),cs(e))}function rb(e,t,n){if((ue&6)!==0)throw Error(et(327));var i=!n&&(t&127)===0&&(t&e.expiredLanes)===0||rc(e,t),s=i?IA(e,t):bp(e,t,!0),a=i;do{if(s===0){No&&!i&&da(e,t,0,!1);break}else{if(n=e.current.alternate,a&&!UA(n)){s=bp(e,t,!1),a=!1;continue}if(s===2){if(a=t,e.errorRecoveryDisabledLanes&a)var r=0;else r=e.pendingLanes&-536870913,r=r!==0?r:r&536870912?536870912:0;if(r!==0){t=r;t:{var o=e;s=Hl;var l=o.current.memoizedState.isDehydrated;if(l&&(yo(o,r).flags|=256),r=bp(o,r,!1),r!==2&&r!==6){if(Cg&&!l){o.errorRecoveryDisabledLanes|=a,lr|=a,s=4;break t}a=Zn,Zn=s,a!==null&&(Zn===null?Zn=a:Zn.push.apply(Zn,a))}s=r}if(a=!1,s!==2)continue}}if(s===1){yo(e,0),da(e,t,0,!0);break}t:{switch(i=e,a=s,a){case 0:case 1:throw Error(et(345));case 4:if((t&4194048)!==t&&(t&62914560)!==t)break;case 6:da(i,t,ai,!fa);break t;case 2:Zn=null;break;case 3:case 5:break;default:throw Error(et(329))}if((t&62914560)===t&&(s=Ph+300-ri(),10<s)){if(da(i,t,ai,!fa),bh(i,0,!0)!==0)break t;rs=t,i.timeoutHandle=Lg(dy.bind(null,i,n,Zn,gh,bm,t,ai,lr,_o,fa,a,"Throttled",-0,0),s);break t}dy(i,n,Zn,gh,bm,t,ai,lr,_o,fa,a,null,-0,0)}}break}while(!0);cs(e)}function dy(e,t,n,i,s,a,r,o,l,c,f,p,u,d){e.timeoutHandle=-1;var v=t.subtreeFlags,S=(a&335544064)===a;if(p=null,(S||v&8192||(v&16785408)===16785408)&&(p={stylesheets:null,count:0,imgCount:0,imgBytes:0,suspenseyImages:[],waitingForImages:!0,waitingForViewTransition:!1,unsuspend:ns},si=null,$S(t,a,p),S&&(v=p,S=e.containerInfo,S=(S.nodeType===9?S:S.ownerDocument).__reactViewTransition,S!=null&&(v.count++,v.waitingForViewTransition=!0,v=ec.bind(v),S.finished.then(v,v))),v=(a&62914560)===a?Ph-ri():(a&4194048)===a?ib-ri():0,v=Iw(p,v),v!==null)){rs=a,e.cancelPendingCommit=v(my.bind(null,e,t,a,n,i,s,r,o,l,c,f,p,null,u,d)),da(e,a,r,!c);return}my(e,t,a,n,i,s,r,o,l,c,f,p)}function UA(e){for(var t=e;;){var n=t.tag;if((n===0||n===11||n===15)&&t.flags&16384&&(n=t.updateQueue,n!==null&&(n=n.stores,n!==null)))for(var i=0;i<n.length;i++){var s=n[i],a=s.getSnapshot;s=s.value;try{if(!ui(a(),s))return!1}catch{return!1}}if(n=t.child,t.subtreeFlags&16384&&n!==null)n.return=t,t=n;else{if(t===e)break;for(;t.sibling===null;){if(t.return===null||t.return===e)return!0;t=t.return}t.sibling.return=t.return,t=t.sibling}}return!0}function da(e,t,n,i){t=ix(e,t),t&=~ph,t&=~lr,e.suspendedLanes|=t,e.pingedLanes&=~t,i&&(e.warmLanes|=t),i=e.expirationTimes;for(var s=t;0<s;){var a=31-li(s),r=1<<a;i[a]=-1,s&=~r}n!==0&&ax(e,n,t)}function Fh(){return(ue&6)===0?(dc(0,!1),!1):!0}function Rg(){if($t!==null){if(me===0)var e=$t.return;else e=$t,Cs=Sr=null,fg(e),ro=null,Zl=0,e=$t;for(;e!==null;)OS(e.alternate,e),e=e.return;$t=null}}function yo(e,t){var n=e.timeoutHandle;return n!==-1&&(e.timeoutHandle=-1,ew(n)),n=e.cancelPendingCommit,n!==null&&(e.cancelPendingCommit=null,n()),rs=0,Rg(),Me=e,$t=n=Rs(e.current,null),ie=t,me=0,ei=null,fa=!1,No=rc(e,t),Cg=!1,_o=ai=ph=lr=Ra=ke=0,Zn=Hl=null,bm=!1,Ps=ix(e,t),wh(),n}function ob(e,t){Wt=null,Ft.H=lh,t===Co||t===Nh?(t=Hv(),me=3):t===sg?(t=Hv(),me=4):me=t===xg?8:t!==null&&typeof t=="object"&&typeof t.then=="function"?6:1,ei=t,$t===null&&(ke=1,ch(e,Ei(t,e.current)))}function lb(){var e=Sn.current;return e===null?!0:(ie&4194048)===ie?wn===null:(ie&62914560)===ie||(ie&536870912)!==0?e===wn:!1}function cb(){var e=Ft.H;return Ft.H=lh,e===null?lh:e}function ub(){var e=Ft.A;return Ft.A=DA,e}function _h(){ke=4,fa||(ie&4194048)!==ie&&Sn.current!==null||(No=!0),(Ra&134217727)===0&&(lr&134217727)===0||Me===null||da(Me,ie,ai,!1)}function bp(e,t,n){var i=ue;ue|=2;var s=cb(),a=ub();(Me!==e||ie!==t)&&(gh=null,yo(e,t)),t=!1;var r=ke;t:do try{if(me!==0&&$t!==null){var o=$t,l=ei;switch(me){case 8:Rg(),r=6;break t;case 3:case 2:case 9:case 6:Sn.current===null&&(t=!0);var c=me;if(me=0,ei=null,eo(e,o,l,c),n&&No){r=0;break t}break;default:c=me,me=0,ei=null,eo(e,o,l,c)}}OA(),r=ke;break}catch(f){ob(e,f)}while(!0);return t&&e.shellSuspendCounter++,Cs=Sr=null,ue=i,Ft.H=s,Ft.A=a,$t===null&&(Me=null,ie=0,wh()),r}function OA(){for(;$t!==null;)hb($t)}function IA(e,t){var n=ue;ue|=2;var i=cb(),s=ub();Me!==e||ie!==t?(gh=null,mh=ri()+500,yo(e,t)):No=rc(e,t);t:do try{if(me!==0&&$t!==null){t=$t;var a=ei;e:switch(me){case 1:me=0,ei=null,eo(e,t,a,1);break;case 2:case 9:if(zv(a)){me=0,ei=null,py(t);break}t=function(){me!==2&&me!==9||Me!==e||(me=7),cs(e)},a.then(t,t);break t;case 3:me=7;break t;case 4:me=5;break t;case 7:zv(a)?(me=0,ei=null,py(t)):(me=0,ei=null,eo(e,t,a,7));break;case 5:var r=null;switch($t.tag){case 26:r=$t.memoizedState;case 5:case 27:var o=$t;if(r?Pb(r):o.stateNode.complete){me=0,ei=null;var l=o.sibling;if(l!==null)$t=l;else{var c=o.return;c!==null?($t=c,Bh(c)):$t=null}break e}}me=0,ei=null,eo(e,t,a,5);break;case 6:me=0,ei=null,eo(e,t,a,6);break;case 8:Rg(),ke=6;break t;default:throw Error(et(462))}}PA();break}catch(f){ob(e,f)}while(!0);return Cs=Sr=null,Ft.H=i,Ft.A=s,ue=n,$t!==null?0:(Me=null,ie=0,wh(),ke)}function PA(){for(;$t!==null&&!$E();)hb($t)}function hb(e){var t=US(e.alternate,e,Ps);e.memoizedProps=e.pendingProps,t===null?Bh(e):$t=t}function py(e){var t=e,n=t.alternate;switch(t.tag){case 15:case 0:t=ny(n,t,t.pendingProps,t.type,void 0,ie);break;case 11:t=ny(n,t,t.pendingProps,t.type.render,t.ref,ie);break;case 5:fg(t);var i=t;i===cn&&(Jt?(eh(i),i.tag===5&&i.stateNode!=null&&(De=i.stateNode)):(eh(i),Jt=!0));default:OS(n,t),t=$t=Ix(t,Ps),t=US(n,t,Ps)}e.memoizedProps=e.pendingProps,t===null?Bh(e):$t=t}function eo(e,t,n,i){Cs=Sr=null,fg(t),ro=null,Zl=0;var s=t.return;try{if(MA(e,s,t,n,ie)){ke=1,ch(e,Ei(n,e.current)),$t=null;return}}catch(a){if(s!==null)throw $t=s,a;ke=1,ch(e,Ei(n,e.current)),$t=null;return}t.flags&32768?(Jt||i===1?e=!0:No||(ie&536870912)!==0?e=!1:(fa=e=!0,(i===2||i===9||i===3||i===6)&&(i=Sn.current,i!==null&&i.tag===13&&(i.flags|=16384))),fb(t,e)):Bh(t)}function Bh(e){var t=e;do{if((t.flags&32768)!==0){fb(t,fa);return}e=t.return;var n=wA(t.alternate,t,Ps);if(n!==null){$t=n;return}if(t=t.sibling,t!==null){$t=t;return}$t=t=e}while(t!==null);ke===0&&(ke=5)}function fb(e,t){do{var n=CA(e.alternate,e);if(n!==null){n.flags&=32767,$t=n;return}if(n=e.return,n!==null&&(n.flags|=32768,n.subtreeFlags=0,n.deletions=null),!t&&(e=e.sibling,e!==null)){$t=e;return}$t=e=n}while(e!==null);ke=6,$t=null}function my(e,t,n,i,s,a,r,o,l,c,f,p){e.cancelPendingCommit=null;do zh();while(Ge!==0);if((ue&6)!==0)throw Error(et(327));if(t!==null){if(t===e.current)throw Error(et(177));e===Me&&($t=Me=null,ie=0),gr=t,Fi=e,rs=n,Em=s,sb=i,FA(e,t,n,r,o,l,p)}}function FA(e,t,n,i,s,a,r){var o=t.lanes|t.childLanes;if(Mm=o,o|=jm,cT(e,n,o,i,s,a),uo=null,(n&335544064)===n?(ho=hA(e),i=10262):(ho=null,i=10256),(t.subtreeFlags&i)!==0||(t.flags&i)!==0?(e.callbackNode=null,e.callbackPriority=0,kA(Ju,function(){return Cm(),null})):(e.callbackNode=null,e.callbackPriority=0),fh=!1,i=(t.flags&13878)!==0,(t.subtreeFlags&13878)!==0||i){i=Ft.T,Ft.T=null,s=he.p,he.p=2,a=ue,ue|=4;try{RA(e,t,n)}finally{ue=a,he.p=s,Ft.T=i}}Ge=1,fh?co=ow(r,e.containerInfo,ho,Tm,Am,zA,wm,Cm,BA,null,null):(Tm(),Am(),wm())}function BA(e){if(Ge!==0){var t=Fi.onRecoverableError;t(e,{componentStack:null})}}function zA(){Ge===3&&(Ge=0,QS(gr,Fi),Ge=4)}function Tm(){if(Ge===1){Ge=0;var e=Fi,t=gr,n=rs,i=(t.flags&13878)!==0;if((t.subtreeFlags&13878)!==0||i){i=Ft.T,Ft.T=null;var s=he.p;he.p=2;var a=ue;ue|=4;try{Cl=dh=!1,KS(t,e,n),n=Lm;var r=wx(e.containerInfo),o=n.focusedElem,l=n.selectionRange;if(r!==o&&o&&o.ownerDocument&&Ax(o.ownerDocument.documentElement,o)){if(l!==null&&Qm(o)){var c=l.start,f=l.end;if(f===void 0&&(f=c),"selectionStart"in o)o.selectionStart=c,o.selectionEnd=Math.min(f,o.value.length);else{var p=o.ownerDocument||document,u=p&&p.defaultView||window;if(u.getSelection){var d=u.getSelection(),v=o.textContent.length,S=Math.min(l.start,v),m=l.end===void 0?S:Math.min(l.end,v);!d.extend&&S>m&&(r=m,m=S,S=r);var h=Dv(o,S),g=Dv(o,m);if(h&&g&&(d.rangeCount!==1||d.anchorNode!==h.node||d.anchorOffset!==h.offset||d.focusNode!==g.node||d.focusOffset!==g.offset)){var y=p.createRange();y.setStart(h.node,h.offset),d.removeAllRanges(),S>m?(d.addRange(y),d.extend(g.node,g.offset)):(y.setEnd(g.node,g.offset),d.addRange(y))}}}}for(p=[],d=o;d=d.parentNode;)d.nodeType===1&&p.push({element:d,left:d.scrollLeft,top:d.scrollTop});for(typeof o.focus=="function"&&o.focus(),o=0;o<p.length;o++){var x=p[o];x.element.scrollLeft=x.left,x.element.scrollTop=x.top}}Eo=!!Dm,Lm=Dm=null}finally{ue=a,he.p=s,Ft.T=i}}e.current=t,Ge=2}}function Am(){if(Ge===2){Ge=0;var e=Fi,t=gr,n=(t.flags&8772)!==0;if((t.subtreeFlags&8772)!==0||n){n=Ft.T,Ft.T=null;var i=he.p;he.p=2;var s=ue;ue|=4;try{kS(e,t.alternate,t)}finally{ue=s,he.p=i,Ft.T=n}}Ge=3}}function wm(){if(Ge===4||Ge===3){Ge=0;var e=co;co=null,tT();var t=Fi,n=gr,i=rs,s=sb,a=(i&335544064)===i?10262:10256;if((n.subtreeFlags&a)!==0||(n.flags&a)!==0?Ge=5:(Ge=0,gr=Fi=null,db(t,t.pendingLanes)),a=t.pendingLanes,a===0&&(Sa=null),Wm(i),n=n.stateNode,oi&&typeof oi.onCommitFiberRoot=="function")try{oi.onCommitFiberRoot(ac,n,void 0,(n.current.flags&128)===128)}catch{}if(s!==null){n=Ft.T,a=he.p,he.p=2,Ft.T=null;try{for(var r=t.onRecoverableError,o=0;o<s.length;o++){var l=s[o];r(l.value,{componentStack:l.stack})}}finally{Ft.T=n,he.p=a}}if(s=uo,r=ho,ho=null,s!==null&&(uo=null,r===null&&(r=[]),e!==null))for(l=0;l<s.length;l++)n=(0,s[l])(r),n!==void 0&&e.finished.finally(n);(rs&3)!==0&&zh(),cs(t),a=t.pendingLanes,(i&261930)!==0&&(a&42)!==0?t===Gu?Gl++:(Gl=0,Gu=t):(Gl=0,Gu=null),dc(0,!1)}}function db(e,t){(e.pooledCacheLanes&=t)===0&&(t=e.pooledCache,t!=null&&(e.pooledCache=null,uc(t)))}function zh(){return co!==null&&(co.skipTransition(),co=null),Tm(),Am(),wm(),Cm()}function Cm(){if(Ge!==5)return!1;var e=Fi,t=Mm;Mm=0;var n=Wm(rs),i=Ft.T,s=he.p;try{he.p=32>n?32:n,Ft.T=null,n=Em,Em=null;var a=Fi,r=rs;if(Ge=0,gr=Fi=null,rs=0,(ue&6)!==0)throw Error(et(331));var o=ue;if(ue|=4,eb(a.current),jS(a,a.current,r,n),ue=o,dc(0,!1),oi&&typeof oi.onPostCommitFiberRoot=="function")try{oi.onPostCommitFiberRoot(ac,a)}catch{}return!0}finally{he.p=s,Ft.T=i,db(e,t)}}function gy(e,t,n){t=Ei(n,t),t=om(e.stateNode,t,2),e=va(e,t,2),e!==null&&(oc(e,2),cs(e))}function _e(e,t,n){if(e.tag===3)gy(e,e,n);else for(;t!==null;){if(t.tag===3){gy(t,e,n);break}else if(t.tag===1){var i=t.stateNode;if(typeof t.type.getDerivedStateFromError=="function"||typeof i.componentDidCatch=="function"&&(Sa===null||!Sa.has(i))){e=Ei(n,e),n=CS(2),i=va(t,n,2),i!==null&&(RS(n,i,t,e),oc(i,2),cs(i));break}}t=t.return}}function Mp(e,t,n){var i=e.pingCache;if(i===null){i=e.pingCache=new LA;var s=new Set;i.set(t,s)}else s=i.get(t),s===void 0&&(s=new Set,i.set(t,s));s.has(n)||(Cg=!0,s.add(n),e=HA.bind(null,e,t,n),t.then(e,e))}function HA(e,t,n){var i=e.pingCache;i!==null&&i.delete(t),e.pingedLanes|=e.suspendedLanes&n,e.warmLanes&=~n,Me===e&&(ie&n)===n&&((ke===4||ke===3&&(ie&62914560)===ie&&300>ri()-Ph)&&(ue&2)===0?yo(e,0):ph|=n,_o===ie&&(_o=0)),cs(e)}function pb(e,t){t===0&&(t=sx()),e=xr(e,t),e!==null&&(oc(e,t),cs(e))}function GA(e){var t=e.memoizedState,n=0;t!==null&&(n=t.retryLane),pb(e,n)}function VA(e,t){var n=0;switch(e.tag){case 31:case 13:var i=e.stateNode,s=e.memoizedState;s!==null&&(n=s.retryLane);break;case 19:i=e.stateNode;break;case 22:i=e.stateNode._retryCache;break;default:throw Error(et(314))}i!==null&&i.delete(t),pb(e,n)}function kA(e,t){return km(e,t)}var xo=null,kr=null,Rm=!1,vh=!1,Ep=!1,pa=0;function cs(e){e!==kr&&e.next===null&&(kr===null?xo=kr=e:kr=kr.next=e),vh=!0,Rm||(Rm=!0,WA())}function dc(e,t){if(!Ep&&vh){Ep=!0;do for(var n=!1,i=xo;i!==null;){if(!t)if(e!==0){var s=i.pendingLanes;if(s===0)var a=0;else{var r=i.suspendedLanes,o=i.pingedLanes;a=(1<<31-li(42|e)+1)-1,a&=s&~(r&~o),a=a&201326741?a&201326741|1:a?a|2:0}a!==0&&(n=!0,_y(i,a))}else a=ie,a=bh(i,i===Me?a:0,i.cancelPendingCommit!==null||i.timeoutHandle!==-1),(a&3)===0||rc(i,a)||(n=!0,_y(i,a));i=i.next}while(n);Ep=!1}}function XA(){mb()}function mb(){vh=Rm=!1;var e=0;pa!==0&&tw()&&(e=pa);for(var t=ri(),n=null,i=xo;i!==null;){var s=i.next,a=gb(i,t);a===0?(i.next=null,n===null?xo=s:n.next=s,s===null&&(kr=n)):(n=i,(e!==0||(a&3)!==0)&&(vh=!0)),i=s}Ge!==0&&Ge!==5||dc(e,!1),pa!==0&&(pa=0)}function gb(e,t){for(var n=e.suspendedLanes,i=e.pingedLanes,s=e.expirationTimes,a=e.pendingLanes&-62914561;0<a;){var r=31-li(a),o=1<<r,l=s[r];l===-1?((o&n)===0||(o&i)!==0)&&(s[r]=lT(o,t)):l<=t&&(e.expiredLanes|=o),a&=~o}if(t=Me,n=ie,n=bh(e,e===t?n:0,e.cancelPendingCommit!==null||e.timeoutHandle!==-1),i=e.callbackNode,n===0||e===t&&(me===2||me===9)||e.cancelPendingCommit!==null)return i!==null&&i!==null&&np(i),e.callbackNode=null,e.callbackPriority=0;if((n&3)===0||rc(e,n)){if(t=n&-n,t===e.callbackPriority)return t;switch(i!==null&&np(i),Wm(n)){case 2:case 8:n=ex;break;case 32:n=Ju;break;case 268435456:n=nx;break;default:n=Ju}return i=_b.bind(null,e),n=km(n,i),e.callbackPriority=t,e.callbackNode=n,t}return i!==null&&i!==null&&np(i),e.callbackPriority=2,e.callbackNode=null,2}function _b(e,t){if(Ge!==0&&Ge!==5)return e.callbackNode=null,e.callbackPriority=0,null;var n=e.callbackNode;if(zh()&&e.callbackNode!==n)return null;var i=ie;return i=bh(e,e===Me?i:0,e.cancelPendingCommit!==null||e.timeoutHandle!==-1),i===0?null:(rb(e,i,t),gb(e,ri()),e.callbackNode!=null&&e.callbackNode===n?_b.bind(null,e):null)}function _y(e,t){if(zh())return null;rb(e,t,!0)}function WA(){nw(function(){(ue&6)!==0?km(tx,XA):mb()})}function Ng(){if(pa===0){var e=fr;e===0&&(e=lu,lu<<=1,(lu&261888)===0&&(lu=256)),pa=e}return pa}function vy(e){return e==null||typeof e=="symbol"||typeof e=="boolean"?null:typeof e=="function"?e:Ru(e)}function qA(e,t,n,i,s){if(t==="submit"&&n&&n.stateNode===s){var a=vy((s[$n]||null).action),r=i.submitter;r&&(t=(t=r[$n]||null)?vy(t.formAction):r.getAttribute("formAction"),t!==null&&(a=t,r=null));var o=new Eh("action","action",null,i,s);e.push({event:o,listeners:[{instance:null,listener:function(){if(i.defaultPrevented){if(pa!==0){var l=new FormData(s,r);am(n,{pending:!0,data:l,method:s.method,action:a},null,l)}}else typeof a=="function"&&(o.preventDefault(),l=new FormData(s,r),am(n,{pending:!0,data:l,method:s.method,action:a},a,l))},currentTarget:s}]})}}for(Mu=0;Mu<Zp.length;Mu++)Eu=Zp[Mu],yy=Eu.toLowerCase(),xy=Eu[0].toUpperCase()+Eu.slice(1),Bi(yy,"on"+xy);var Eu,yy,xy,Mu;Bi(Rx,"onAnimationEnd");Bi(Nx,"onAnimationIteration");Bi(Dx,"onAnimationStart");Bi("dblclick","onDoubleClick");Bi("focusin","onFocus");Bi("focusout","onBlur");Bi(iA,"onTransitionRun");Bi(sA,"onTransitionStart");Bi(aA,"onTransitionCancel");Bi(Lx,"onTransitionEnd");po("onMouseEnter",["mouseout","mouseover"]);po("onMouseLeave",["mouseout","mouseover"]);po("onPointerEnter",["pointerout","pointerover"]);po("onPointerLeave",["pointerout","pointerover"]);vr("onChange","change click focusin focusout input keydown keyup selectionchange".split(" "));vr("onSelect","focusout contextmenu dragend focusin keydown keyup mousedown mouseup selectionchange".split(" "));vr("onBeforeInput",["compositionend","keypress","textInput","paste"]);vr("onCompositionEnd","compositionend focusout keydown keypress keyup mousedown".split(" "));vr("onCompositionStart","compositionstart focusout keydown keypress keyup mousedown".split(" "));vr("onCompositionUpdate","compositionupdate focusout keydown keypress keyup mousedown".split(" "));var Ql="abort canplay canplaythrough durationchange emptied encrypted ended error loadeddata loadedmetadata loadstart pause play playing progress ratechange resize seeked seeking stalled suspend timeupdate volumechange waiting".split(" "),YA=new Set("beforetoggle cancel close invalid load scroll scrollend toggle".split(" ").concat(Ql));function vb(e,t){t=(t&4)!==0;for(var n=0;n<e.length;n++){var i=e[n],s=i.event;i=i.listeners;t:{var a=void 0;if(t)for(var r=i.length-1;0<=r;r--){var o=i[r],l=o.instance,c=o.currentTarget;if(o=o.listener,l!==a&&s.isPropagationStopped())break t;a=o,s.currentTarget=c;try{a(s)}catch(f){ju(f)}s.currentTarget=null,a=l}else for(r=0;r<i.length;r++){if(o=i[r],l=o.instance,c=o.currentTarget,o=o.listener,l!==a&&s.isPropagationStopped())break t;a=o,s.currentTarget=c;try{a(s)}catch(f){ju(f)}s.currentTarget=null,a=l}}}}function jt(e,t){var n=t[pv];n===void 0&&(n=t[pv]=new Set);var i=e+"__bubble";n.has(i)||(yb(t,e,2,!1),n.add(i))}function Tp(e,t,n){var i=0;t&&(i|=4),yb(n,e,i,t)}var Tu="_reactListening"+Math.random().toString(36).slice(2);function Dg(e){if(!e[Tu]){e[Tu]=!0,ux.forEach(function(n){n!=="selectionchange"&&(YA.has(n)||Tp(n,!1,e),Tp(n,!0,e))});var t=e.nodeType===9?e:e.ownerDocument;t===null||t[Tu]||(t[Tu]=!0,Tp("selectionchange",!1,t))}}function yb(e,t,n,i){switch(kb(t)){case 2:var s=zw;break;case 8:s=Hw;break;default:s=Bg}n=s.bind(null,t,n,e),s=void 0,!Xp||t!=="touchstart"&&t!=="touchmove"&&t!=="wheel"||(s=!0),i?s!==void 0?e.addEventListener(t,n,{capture:!0,passive:s}):e.addEventListener(t,n,!0):s!==void 0?e.addEventListener(t,n,{passive:s}):e.addEventListener(t,n,!1)}function Ap(e,t,n,i,s){var a=i;if((t&1)===0&&(t&2)===0&&i!==null)t:for(;;){if(i===null)return;var r=i.tag;if(r===3||r===4){var o=i.stateNode.containerInfo;if(o===s)break;if(r===4)for(r=i.return;r!==null;){var l=r.tag;if((l===3||l===4)&&r.stateNode.containerInfo===s)return;r=r.return}for(;o!==null;){if(r=nr(o),r===null)return;if(l=r.tag,l===5||l===6||l===26||l===27){i=a=r;continue t}o=o.parentNode}}i=i.return}vx(function(){var c=a,f=Ym(n),p=[];t:{var u=Ux.get(e);if(u!==void 0){var d=Eh,v=e;switch(e){case"keypress":if(Du(n)===0)break t;case"keydown":case"keyup":d=UT;break;case"focusin":v="focus",d=lp;break;case"focusout":v="blur",d=lp;break;case"beforeblur":case"afterblur":d=lp;break;case"click":if(n.button===2)break t;case"auxclick":case"dblclick":case"mousedown":case"mousemove":case"mouseup":case"mouseout":case"mouseover":case"contextmenu":d=bv;break;case"drag":case"dragend":case"dragenter":case"dragexit":case"dragleave":case"dragover":case"dragstart":case"drop":d=ST;break;case"touchcancel":case"touchend":case"touchmove":case"touchstart":d=BT;break;case Rx:case Nx:case Dx:d=ET;break;case Lx:d=HT;break;case"scroll":case"scrollend":d=yT;break;case"wheel":d=VT;break;case"copy":case"cut":case"paste":d=AT;break;case"gotpointercapture":case"lostpointercapture":case"pointercancel":case"pointerdown":case"pointermove":case"pointerout":case"pointerover":case"pointerup":d=Ev;break;case"submit":d=PT;break;case"toggle":case"beforetoggle":d=XT}var S=(t&4)!==0,m=!S&&(e==="scroll"||e==="scrollend"),h=S?u!==null?u+"Capture":null:u;S=[];for(var g=c,y;g!==null;){var x=g;if(y=x.stateNode,x=x.tag,x!==5&&x!==26&&x!==27||y===null||h===null||(x=kl(g,h),x!=null&&S.push(jl(g,x,y))),m)break;g=g.return}0<S.length&&(u=new d(u,v,null,n,f),p.push({event:u,listeners:S}))}}if((t&7)===0){t:{if(d=e==="mouseover"||e==="pointerover",u=e==="mouseout"||e==="pointerout",d&&n!==kp&&(v=n.relatedTarget||n.fromElement)&&(nr(v)||v[Ao]))break t;(u||d)&&(v=f.window===f?f:(d=f.ownerDocument)?d.defaultView||d.parentWindow:window,u?(d=n.relatedTarget||n.toElement,u=c,d=d?nr(d):null,d!==null&&(m=sc(d),S=d.tag,d!==m||S!==5&&S!==27&&S!==6)&&(d=null)):(u=null,d=c),u!==d&&(S=bv,x="onMouseLeave",h="onMouseEnter",g="mouse",(e==="pointerout"||e==="pointerover")&&(S=Ev,x="onPointerLeave",h="onPointerEnter",g="pointer"),m=u==null?v:Al(u),y=d==null?v:Al(d),v=new S(x,g+"leave",u,n,f),v.target=m,v.relatedTarget=y,x=null,nr(f)===c&&(S=new S(h,g+"enter",d,n,f),S.target=y,S.relatedTarget=m,x=S),m=x,S=u&&d?Dp(u,d,ZA):null,u!==null&&Sy(p,v,u,S,!1),d!==null&&m!==null&&Sy(p,m,d,S,!0)))}t:{if(u=c?Al(c):window,d=u.nodeName&&u.nodeName.toLowerCase(),d==="select"||d==="input"&&u.type==="file")var T=Cv;else if(wv(u))if(Ex)T=tA;else{T=jT;var A=QT}else d=u.nodeName,!d||d.toLowerCase()!=="input"||u.type!=="checkbox"&&u.type!=="radio"?c&&qm(c.elementType)&&(T=Cv):T=$T;if(T&&(T=T(e,c))){Mx(p,T,n,f);break t}A&&A(e,u,c)}switch(A=c?Al(c):window,e){case"focusin":(wv(A)||A.contentEditable==="true")&&(Kr=A,qp=c,Dl=null);break;case"focusout":Dl=qp=Kr=null;break;case"mousedown":Yp=!0;break;case"contextmenu":case"mouseup":case"dragend":Yp=!1,Lv(p,n,f);break;case"selectionchange":if(nA)break;case"keydown":case"keyup":Lv(p,n,f)}var _;if(Jm)t:{switch(e){case"compositionstart":var E="onCompositionStart";break t;case"compositionend":E="onCompositionEnd";break t;case"compositionupdate":E="onCompositionUpdate";break t}E=void 0}else Zr?Sx(e,n)&&(E="onCompositionEnd"):e==="keydown"&&n.keyCode===229&&(E="onCompositionStart");E&&(xx&&n.locale!=="ko"&&(Zr||E!=="onCompositionStart"?E==="onCompositionEnd"&&Zr&&(_=yx()):(ua=f,Zm="value"in ua?ua.value:ua.textContent,Zr=!0)),A=yh(c,E),0<A.length&&(E=new Mv(E,e,null,n,f),p.push({event:E,listeners:A}),_?E.data=_:(_=bx(n),_!==null&&(E.data=_)))),(_=qT?YT(e,n):ZT(e,n))&&(E=yh(c,"onBeforeInput"),0<E.length&&(A=new Mv("onBeforeInput","beforeinput",null,n,f),p.push({event:A,listeners:E}),A.data=_)),qA(p,e,c,n,f)}vb(p,t)})}function jl(e,t,n){return{instance:e,listener:t,currentTarget:n}}function yh(e,t){for(var n=t+"Capture",i=[];e!==null;){var s=e,a=s.stateNode;if(s=s.tag,s!==5&&s!==26&&s!==27||a===null||(s=kl(e,n),s!=null&&i.unshift(jl(e,s,a)),s=kl(e,t),s!=null&&i.push(jl(e,s,a))),e.tag===3)return i;e=e.return}return[]}function ZA(e){if(e===null)return null;do e=e.return;while(e&&e.tag!==5&&e.tag!==27);return e||null}function Sy(e,t,n,i,s){for(var a=t._reactName,r=[];n!==null&&n!==i;){var o=n,l=o.alternate,c=o.stateNode;if(o=o.tag,l!==null&&l===i)break;o!==5&&o!==26&&o!==27||c===null||(l=c,s?(c=kl(n,a),c!=null&&r.unshift(jl(n,c,l))):s||(c=kl(n,a),c!=null&&r.push(jl(n,c,l)))),n=n.return}r.length!==0&&e.push({event:t,listeners:r})}var KA=/\r\n?/g,JA=/\u0000|\uFFFD/g;function by(e){return(typeof e=="string"?e:""+e).replace(KA,`
`).replace(JA,"")}function xb(e,t){return t=by(t),by(e)===t}function ge(e,t,n,i,s,a){switch(n){case"children":if(typeof i=="string")t==="body"||t==="textarea"&&i===""||mo(e,i);else if(typeof i=="number"||typeof i=="bigint")t!=="body"&&mo(e,""+i);else return;break;case"className":hu(e,"class",i);break;case"tabIndex":hu(e,"tabindex",i);break;case"dir":case"role":case"viewBox":case"width":case"height":hu(e,n,i);break;case"style":_x(e,i,a);return;case"data":if(t!=="object"){hu(e,"data",i);break}case"src":case"href":if(i===""&&(t!=="a"||n!=="href")){e.removeAttribute(n);break}if(i==null||typeof i=="function"||typeof i=="symbol"||typeof i=="boolean"){e.removeAttribute(n);break}i=Ru(i),e.setAttribute(n,i);break;case"action":case"formAction":if(typeof i=="function"){e.setAttribute(n,"javascript:throw new Error('A React form was unexpectedly submitted. If you called form.submit() manually, consider using form.requestSubmit() instead. If you\\'re trying to use event.stopPropagation() in a submit event handler, consider also calling event.preventDefault().')");break}else typeof a=="function"&&(n==="formAction"?(t!=="input"&&ge(e,t,"name",s.name,s,null),ge(e,t,"formEncType",s.formEncType,s,null),ge(e,t,"formMethod",s.formMethod,s,null),ge(e,t,"formTarget",s.formTarget,s,null)):(ge(e,t,"encType",s.encType,s,null),ge(e,t,"method",s.method,s,null),ge(e,t,"target",s.target,s,null)));if(i==null||typeof i=="symbol"||typeof i=="boolean"){e.removeAttribute(n);break}i=Ru(i),e.setAttribute(n,i);break;case"onClick":i!=null&&(e.onclick=ns);return;case"onScroll":i!=null&&jt("scroll",e);return;case"onScrollEnd":i!=null&&jt("scrollend",e);return;case"dangerouslySetInnerHTML":if(i!=null){if(typeof i!="object"||!("__html"in i))throw Error(et(61));if(n=i.__html,n!=null){if(s.children!=null)throw Error(et(60));(a!=null?a.__html:void 0)!==n&&(e.innerHTML=n)}}break;case"multiple":e.multiple=i&&typeof i!="function"&&typeof i!="symbol";break;case"muted":e.muted=i&&typeof i!="function"&&typeof i!="symbol";break;case"suppressContentEditableWarning":case"suppressHydrationWarning":case"defaultValue":case"defaultChecked":case"innerHTML":case"ref":break;case"autoFocus":break;case"xlinkHref":if(i==null||typeof i=="function"||typeof i=="boolean"||typeof i=="symbol"){e.removeAttribute("xlink:href");break}n=Ru(i),e.setAttributeNS("http://www.w3.org/1999/xlink","xlink:href",n);break;case"contentEditable":case"spellCheck":case"draggable":case"value":case"autoReverse":case"externalResourcesRequired":case"focusable":case"preserveAlpha":i!=null&&typeof i!="function"&&typeof i!="symbol"?e.setAttribute(n,i):e.removeAttribute(n);break;case"inert":case"allowFullScreen":case"async":case"autoPlay":case"controls":case"credentialless":case"default":case"defer":case"disabled":case"disablePictureInPicture":case"disableRemotePlayback":case"formNoValidate":case"hidden":case"loop":case"noModule":case"noValidate":case"open":case"playsInline":case"readOnly":case"required":case"reversed":case"scoped":case"seamless":case"itemScope":i&&typeof i!="function"&&typeof i!="symbol"?e.setAttribute(n,""):e.removeAttribute(n);break;case"capture":case"download":i===!0?e.setAttribute(n,""):i!==!1&&i!=null&&typeof i!="function"&&typeof i!="symbol"?e.setAttribute(n,i):e.removeAttribute(n);break;case"cols":case"rows":case"size":case"span":i!=null&&typeof i!="function"&&typeof i!="symbol"&&!isNaN(i)&&1<=i?e.setAttribute(n,i):e.removeAttribute(n);break;case"rowSpan":case"start":i==null||typeof i=="function"||typeof i=="symbol"||isNaN(i)?e.removeAttribute(n):e.setAttribute(n,i);break;case"popover":jt("beforetoggle",e),jt("toggle",e),Cu(e,"popover",i);break;case"xlinkActuate":Ts(e,"http://www.w3.org/1999/xlink","xlink:actuate",i);break;case"xlinkArcrole":Ts(e,"http://www.w3.org/1999/xlink","xlink:arcrole",i);break;case"xlinkRole":Ts(e,"http://www.w3.org/1999/xlink","xlink:role",i);break;case"xlinkShow":Ts(e,"http://www.w3.org/1999/xlink","xlink:show",i);break;case"xlinkTitle":Ts(e,"http://www.w3.org/1999/xlink","xlink:title",i);break;case"xlinkType":Ts(e,"http://www.w3.org/1999/xlink","xlink:type",i);break;case"xmlBase":Ts(e,"http://www.w3.org/XML/1998/namespace","xml:base",i);break;case"xmlLang":Ts(e,"http://www.w3.org/XML/1998/namespace","xml:lang",i);break;case"xmlSpace":Ts(e,"http://www.w3.org/XML/1998/namespace","xml:space",i);break;case"is":Cu(e,"is",i);break;case"innerText":case"textContent":return;default:if(!(2<n.length)||n[0]!=="o"&&n[0]!=="O"||n[1]!=="n"&&n[1]!=="N")n=_T.get(n)||n,Cu(e,n,i);else return}le=!0}function Nm(e,t,n,i,s,a){switch(n){case"style":_x(e,i,a);return;case"dangerouslySetInnerHTML":if(i!=null){if(typeof i!="object"||!("__html"in i))throw Error(et(61));if(n=i.__html,n!=null){if(s.children!=null)throw Error(et(60));(a!=null?a.__html:void 0)!==n&&(e.innerHTML=n)}}break;case"children":if(typeof i=="string")mo(e,i);else if(typeof i=="number"||typeof i=="bigint")mo(e,""+i);else return;break;case"onScroll":i!=null&&jt("scroll",e);return;case"onScrollEnd":i!=null&&jt("scrollend",e);return;case"onClick":i!=null&&(e.onclick=ns);return;case"suppressContentEditableWarning":case"suppressHydrationWarning":case"innerHTML":case"ref":return;case"innerText":case"textContent":return;default:if(!hx.hasOwnProperty(n))t:{if(n[0]==="o"&&n[1]==="n"&&(s=n.endsWith("Capture"),a=n.slice(2,s?n.length-7:void 0),t=e[$n]||null,t=t!=null?t[n]:null,typeof t=="function"&&e.removeEventListener(a,t,s),typeof i=="function")){typeof t!="function"&&t!==null&&(n in e?e[n]=null:e.hasAttribute(n)&&e.removeAttribute(n)),e.addEventListener(a,i,s);break t}le=!0,n in e?e[n]=i:i===!0?e.setAttribute(n,""):Cu(e,n,i)}return}le=!0}function xn(e,t,n){switch(t){case"div":case"span":case"svg":case"path":case"a":case"g":case"p":case"li":break;case"img":jt("error",e),jt("load",e);var i=!1,s=!1,a;for(a in n)if(n.hasOwnProperty(a)){var r=n[a];if(r!=null)switch(a){case"src":i=!0;break;case"srcSet":s=!0;break;case"children":case"dangerouslySetInnerHTML":throw Error(et(137,t));default:ge(e,t,a,r,n,null)}}s&&ge(e,t,"srcSet",n.srcSet,n,null),i&&ge(e,t,"src",n.src,n,null);return;case"input":jt("invalid",e);var o=a=r=s=null,l=null,c=null;for(i in n)if(n.hasOwnProperty(i)){var f=n[i];if(f!=null)switch(i){case"name":s=f;break;case"type":r=f;break;case"checked":l=f;break;case"defaultChecked":c=f;break;case"value":a=f;break;case"defaultValue":o=f;break;case"children":case"dangerouslySetInnerHTML":if(f!=null)throw Error(et(137,t));break;default:ge(e,t,i,f,n,null)}}px(e,a,o,l,c,r,s,!1);return;case"select":jt("invalid",e),i=r=a=null;for(s in n)if(n.hasOwnProperty(s)&&(o=n[s],o!=null))switch(s){case"value":a=o;break;case"defaultValue":r=o;break;case"multiple":i=o;default:ge(e,t,s,o,n,null)}t=a,n=r,e.multiple=!!i,t!=null?io(e,!!i,t,!1):n!=null&&io(e,!!i,n,!0);return;case"textarea":jt("invalid",e),a=s=i=null;for(r in n)if(n.hasOwnProperty(r)&&(o=n[r],o!=null))switch(r){case"value":i=o;break;case"defaultValue":s=o;break;case"children":a=o;break;case"dangerouslySetInnerHTML":if(o!=null)throw Error(et(91));break;default:ge(e,t,r,o,n,null)}gx(e,i,s,a);return;case"option":for(l in n)n.hasOwnProperty(l)&&(i=n[l],i!=null)&&(l==="selected"?e.selected=i&&typeof i!="function"&&typeof i!="symbol":ge(e,t,l,i,n,null));return;case"dialog":jt("beforetoggle",e),jt("toggle",e),jt("cancel",e),jt("close",e);break;case"iframe":case"object":jt("load",e);break;case"video":case"audio":for(i=0;i<Ql.length;i++)jt(Ql[i],e);break;case"image":jt("error",e),jt("load",e);break;case"details":jt("toggle",e);break;case"embed":case"source":case"link":jt("error",e),jt("load",e);case"area":case"base":case"br":case"col":case"hr":case"keygen":case"meta":case"param":case"track":case"wbr":case"menuitem":for(c in n)if(n.hasOwnProperty(c)&&(i=n[c],i!=null))switch(c){case"children":case"dangerouslySetInnerHTML":throw Error(et(137,t));default:ge(e,t,c,i,n,null)}return;default:if(qm(t)){for(f in n)n.hasOwnProperty(f)&&(i=n[f],i!==void 0&&Nm(e,t,f,i,n,void 0));return}}for(o in n)n.hasOwnProperty(o)&&(i=n[o],i!=null&&ge(e,t,o,i,n,null))}var QA={};function jA(e,t,n,i){switch(t){case"div":case"span":case"svg":case"path":case"a":case"g":case"p":case"li":break;case"input":var s=null,a=null,r=null,o=null,l=null,c=null,f=null;for(d in n){var p=n[d];if(n.hasOwnProperty(d)&&p!=null)switch(d){case"checked":break;case"value":break;case"defaultValue":l=p;default:i.hasOwnProperty(d)||ge(e,t,d,null,i,p)}}for(var u in i){var d=i[u];if(p=n[u],i.hasOwnProperty(u)&&(d!=null||p!=null))switch(u){case"type":d!==p&&(le=!0),a=d;break;case"name":d!==p&&(le=!0),s=d;break;case"checked":d!==p&&(le=!0),c=d;break;case"defaultChecked":d!==p&&(le=!0),f=d;break;case"value":d!==p&&(le=!0),r=d;break;case"defaultValue":d!==p&&(le=!0),o=d;break;case"children":case"dangerouslySetInnerHTML":if(d!=null)throw Error(et(137,t));break;default:d!==p&&ge(e,t,u,d,i,p)}}Vp(e,r,o,l,c,f,a,s);return;case"select":d=r=o=u=null;for(a in n)if(l=n[a],n.hasOwnProperty(a)&&l!=null)switch(a){case"value":break;case"multiple":d=l;default:i.hasOwnProperty(a)||ge(e,t,a,null,i,l)}for(s in i)if(a=i[s],l=n[s],i.hasOwnProperty(s)&&(a!=null||l!=null))switch(s){case"value":a!==l&&(le=!0),u=a;break;case"defaultValue":a!==l&&(le=!0),o=a;break;case"multiple":a!==l&&(le=!0),r=a;default:a!==l&&ge(e,t,s,a,i,l)}t=o,n=r,i=d,u!=null?io(e,!!n,u,!1):!!i!=!!n&&(t!=null?io(e,!!n,t,!0):io(e,!!n,n?[]:"",!1));return;case"textarea":d=u=null;for(o in n)if(s=n[o],n.hasOwnProperty(o)&&s!=null&&!i.hasOwnProperty(o))switch(o){case"value":break;case"children":break;default:ge(e,t,o,null,i,s)}for(r in i)if(s=i[r],a=n[r],i.hasOwnProperty(r)&&(s!=null||a!=null))switch(r){case"value":s!==a&&(le=!0),u=s;break;case"defaultValue":s!==a&&(le=!0),d=s;break;case"children":break;case"dangerouslySetInnerHTML":if(s!=null)throw Error(et(91));break;default:s!==a&&ge(e,t,r,s,i,a)}mx(e,u,d);return;case"option":for(var v in n)u=n[v],n.hasOwnProperty(v)&&u!=null&&!i.hasOwnProperty(v)&&(v==="selected"?e.selected=!1:ge(e,t,v,null,i,u));for(l in i)u=i[l],d=n[l],i.hasOwnProperty(l)&&u!==d&&(u!=null||d!=null)&&(l==="selected"?(u!==d&&(le=!0),e.selected=u&&typeof u!="function"&&typeof u!="symbol"):ge(e,t,l,u,i,d));return;case"img":case"link":case"area":case"base":case"br":case"col":case"embed":case"hr":case"keygen":case"meta":case"param":case"source":case"track":case"wbr":case"menuitem":for(var S in n)u=n[S],n.hasOwnProperty(S)&&u!=null&&!i.hasOwnProperty(S)&&ge(e,t,S,null,i,u);for(c in i)if(u=i[c],d=n[c],i.hasOwnProperty(c)&&u!==d&&(u!=null||d!=null))switch(c){case"children":case"dangerouslySetInnerHTML":if(u!=null)throw Error(et(137,t));break;default:ge(e,t,c,u,i,d)}return;default:if(qm(t)){for(var m in n)u=n[m],n.hasOwnProperty(m)&&u!==void 0&&!i.hasOwnProperty(m)&&Nm(e,t,m,void 0,i,u);for(f in i)u=i[f],d=n[f],!i.hasOwnProperty(f)||u===d||u===void 0&&d===void 0||Nm(e,t,f,u,i,d);return}}for(var h in n)u=n[h],n.hasOwnProperty(h)&&u!=null&&!i.hasOwnProperty(h)&&ge(e,t,h,null,i,u);for(p in i)u=i[p],d=n[p],!i.hasOwnProperty(p)||u===d||u==null&&d==null||ge(e,t,p,u,i,d)}function My(e){switch(e){case"css":case"script":case"font":case"img":case"image":case"input":case"link":return!0;default:return!1}}function $A(){if(typeof performance.getEntriesByType=="function"){for(var e=0,t=0,n=performance.getEntriesByType("resource"),i=0;i<n.length;i++){var s=n[i],a=s.transferSize,r=s.initiatorType,o=s.duration;if(a&&o&&My(r)){for(r=0,o=s.responseEnd,i+=1;i<n.length;i++){var l=n[i],c=l.startTime;if(c>o)break;var f=l.transferSize,p=l.initiatorType;f&&My(p)&&(l=l.responseEnd,r+=f*(l<o?1:(o-c)/(l-c)))}if(--i,t+=8*(a+r)/(s.duration/1e3),e++,10<e)break}}if(0<e)return t/e/1e6}return navigator.connection&&(e=navigator.connection.downlink,typeof e=="number")?e:5}var Dm=null,Lm=null;function $l(e){return e.nodeType===9?e:e.ownerDocument}function Ey(e){switch(e){case"http://www.w3.org/2000/svg":return 1;case"http://www.w3.org/1998/Math/MathML":return 2;default:return 0}}function Sb(e,t){if(e===0)switch(t){case"svg":return 1;case"math":return 2;default:return 0}return e===1&&t==="foreignObject"?0:e}function bb(e,t,n,i){return n=$l(n).createElement(e),n[gn]=i,n[$n]=t,xn(n,e,t),ln(n),n}function Um(e,t){return e==="textarea"||e==="noscript"||typeof t.children=="string"||typeof t.children=="number"||typeof t.children=="bigint"||typeof t.dangerouslySetInnerHTML=="object"&&t.dangerouslySetInnerHTML!==null&&t.dangerouslySetInnerHTML.__html!=null}var wp=null;function tw(){var e=window.event;return e&&e.type==="popstate"?e===wp?!1:(wp=e,!0):(wp=null,!1)}var Lg=typeof setTimeout=="function"?setTimeout:void 0,ew=typeof clearTimeout=="function"?clearTimeout:void 0,Ty=typeof Promise=="function"?Promise:void 0,Ay=typeof requestAnimationFrame=="function"?requestAnimationFrame:Lg,nw=typeof queueMicrotask=="function"?queueMicrotask:typeof Ty!="undefined"?function(e){return Ty.resolve(null).then(e).catch(iw)}:Lg;function iw(e){setTimeout(function(){throw e})}function Da(e){return e==="head"}function wy(e,t){var n=t,i=0;do{var s=n.nextSibling;if(e.removeChild(n),s&&s.nodeType===8)if(n=s.data,n==="/$"||n==="/&"){if(i===0){e.removeChild(s),To(t);return}i--}else if(n==="$"||n==="$?"||n==="$~"||n==="$!"||n==="&")i++;else if(n==="html")Rp(e.ownerDocument.documentElement);else if(n==="head"){n=e.ownerDocument.head,Rp(n);for(var a=n.firstChild;a;){var r=a.nextSibling,o=a.nodeName;a[lc]||o==="SCRIPT"||o==="STYLE"||o==="LINK"&&a.rel.toLowerCase()==="stylesheet"||n.removeChild(a),a=r}}else n==="body"&&Rp(e.ownerDocument.body);n=s}while(n);To(t)}function Cy(e,t){var n=e;e=0;do{var i=n.nextSibling;if(n.nodeType===1?t?(n._stashedDisplay=n.style.display,n.style.display="none"):(n.style.display=n._stashedDisplay||"",n.getAttribute("style")===""&&n.removeAttribute("style")):n.nodeType===3&&(t?(n._stashedText=n.nodeValue,n.nodeValue=""):n.nodeValue=n._stashedText||""),i&&i.nodeType===8)if(n=i.data,n==="/$"){if(e===0)break;e--}else n!=="$"&&n!=="$?"&&n!=="$~"&&n!=="$!"||e++;n=i}while(n)}function Mb(e,t,n){if(t=CSS.escape(t)!==t?"r-"+btoa(t).replace(/=/g,""):t,e.style.viewTransitionName=t,n!=null&&(e.style.viewTransitionClass=n),n=getComputedStyle(e),n.display==="inline"){if(t=e.getClientRects(),t.length===1)var i=1;else for(var s=i=0;s<t.length;s++){var a=t[s];0<a.width&&0<a.height&&i++}i===1&&(e=e.style,e.display=t.length===1?"inline-block":"block",e.marginTop="-"+n.paddingTop,e.marginBottom="-"+n.paddingBottom)}}function Eb(e,t){e=e.style,t=t.style;var n=t!=null?t.hasOwnProperty("viewTransitionName")?t.viewTransitionName:t.hasOwnProperty("view-transition-name")?t["view-transition-name"]:null:null;e.viewTransitionName=n==null||typeof n=="boolean"?"":(""+n).trim(),n=t!=null?t.hasOwnProperty("viewTransitionClass")?t.viewTransitionClass:t.hasOwnProperty("view-transition-class")?t["view-transition-class"]:null:null,e.viewTransitionClass=n==null||typeof n=="boolean"?"":(""+n).trim(),e.display==="inline-block"&&(t==null?e.display=e.margin="":(n=t.display,e.display=n==null||typeof n=="boolean"?"":n,n=t.margin,n!=null?e.margin=n:(n=t.hasOwnProperty("marginTop")?t.marginTop:t["margin-top"],e.marginTop=n==null||typeof n=="boolean"?"":n,t=t.hasOwnProperty("marginBottom")?t.marginBottom:t["margin-bottom"],e.marginBottom=t==null||typeof t=="boolean"?"":t)))}function Tb(e,t,n){return n=n.ownerDocument.defaultView,{rect:e,abs:t.position==="absolute"||t.position==="fixed",clip:t.clipPath!=="none"||t.overflow!=="visible"||t.filter!=="none"||t.mask!=="none"||t.mask!=="none"||t.borderRadius!=="0px",view:0<=e.bottom&&0<=e.right&&e.top<=n.innerHeight&&e.left<=n.innerWidth}}function Om(e){var t=e.getBoundingClientRect(),n=getComputedStyle(e);return Tb(t,n,e)}function sw(e){var t=e.getBoundingClientRect();t=new DOMRect(t.x+2e4,t.y+2e4,t.width,t.height);var n=getComputedStyle(e);return Tb(t,n,e)}function aw(e){return e.documentElement.clientHeight}function rw(e){this.addEventListener("load",e),this.addEventListener("error",e)}function ow(e,t,n,i,s,a,r,o,l){var c=t.nodeType===9?t:t.ownerDocument;try{var f=c.startViewTransition({update:function(){var u=c.defaultView,d=u.navigation&&u.navigation.transition,v=c.fonts.status;i();var S=[];if(v==="loaded"&&(aw(c),c.fonts.status==="loading"&&S.push(c.fonts.ready)),v=S.length,e!==null)for(var m=e.suspenseyImages,h=0,g=0;g<m.length;g++){var y=m[g];if(!y.complete){var x=y.getBoundingClientRect();if(0<x.bottom&&0<x.right&&x.top<u.innerHeight&&x.left<u.innerWidth){if(h+=Fb(y),h>Xu){S.length=v;break}y=new Promise(rw.bind(y)),S.push(y)}}}if(0<S.length)return u=Promise.race([Promise.all(S),new Promise(function(T){return setTimeout(T,500)})]).then(s,s),(d?Promise.allSettled([d.finished,u]):u).then(a,a);if(s(),d)return d.finished.then(a,a);a()},types:n});c.__reactViewTransition=f;var p=[];return f.ready.then(function(){for(var u=c.documentElement.getAnimations({subtree:!0}),d=0;d<u.length;d++){var v=u[d],S=v.effect,m=S.pseudoElement;if(m!=null&&m.startsWith("::view-transition")){p.push(v),v=S.getKeyframes();for(var h=m=void 0,g=!0,y=0;y<v.length;y++){var x=v[y],T=x.width;if(m===void 0)m=T;else if(m!==T){g=!1;break}if(T=x.height,h===void 0)h=T;else if(h!==T){g=!1;break}delete x.width,delete x.height,x.transform==="none"&&delete x.transform}g&&m!==void 0&&h!==void 0&&(S.setKeyframes(v),g=getComputedStyle(S.target,S.pseudoElement),g.width!==m||g.height!==h)&&(g=v[0],g.width=m,g.height=h,g=v[v.length-1],g.width=m,g.height=h,S.setKeyframes(v))}}r()},function(u){c.__reactViewTransition===f&&(c.__reactViewTransition=null);try{typeof u=="object"&&u!==null&&u.name==="InvalidStateError"&&(u.message==="View transition was skipped because document visibility state is hidden."||u.message==="Skipping view transition because document visibility state has become hidden."||u.message==="Skipping view transition because viewport size changed."||u.message==="Transition was aborted because of invalid state")&&(u=null),u!==null&&l(u)}finally{i(),s(),r()}}),f.finished.finally(function(){for(var u=0;u<p.length;u++)p[u].cancel();c.__reactViewTransition===f&&(c.__reactViewTransition=null),o()}),f}catch{return i(),s(),r(),null}}function ir(e,t){this._scope=document.documentElement,this._selector="::view-transition-"+e+"("+t+")"}ir.prototype.animate=function(e,t){return t=typeof t=="number"?{duration:t}:Ee({},t),t.pseudoElement=this._selector,this._scope.animate(e,t)};ir.prototype.getAnimations=function(){for(var e=this._scope,t=this._selector,n=e.getAnimations({subtree:!0}),i=[],s=0;s<n.length;s++){var a=n[s].effect;a!==null&&a.target===e&&a.pseudoElement===t&&i.push(n[s])}return i};ir.prototype.getComputedStyle=function(){return getComputedStyle(this._scope,this._selector)};function Ab(e){return{name:e,group:new ir("group",e),imagePair:new ir("image-pair",e),old:new ir("old",e),new:new ir("new",e)}}function hi(e){this._fragmentFiber=e,this._observers=this._eventListeners=null}hi.prototype.addEventListener=function(e,t,n){var i=null,s=null;if(!(n!=null&&typeof n!="boolean"&&(i=n.signal||null,i!==null&&i.aborted))){this._eventListeners===null&&(this._eventListeners=[]);var a=this._eventListeners;if(wb(a,e,t,n)===-1){var r=this,o=t;n!=null&&typeof n!="boolean"&&n.once===!0&&(o=function(l){r.removeEventListener(e,t,n),typeof t=="function"?t.call(this,l):t.handleEvent(l)}),i!==null&&(s=r.removeEventListener.bind(r,e,t,n),i.addEventListener("abort",s,{once:!0}),s=i.removeEventListener.bind(i,"abort",s)),i=So(n),a.push({type:e,listener:t,optionsOrUseCapture:n,attachedListener:o,cleanup:s}),jn(this._fragmentFiber.child,!1,lw,e,o,i)}this._eventListeners=a}};function lw(e,t,n,i){return je(e).addEventListener(t,n,i),!1}hi.prototype.removeEventListener=function(e,t,n){var i=this._eventListeners;if(i!==null&&(t=wb(i,e,t,n),t!==-1)){var s=i[t];n=s.attachedListener;var a=s.cleanup;s=So(s.optionsOrUseCapture),jn(this._fragmentFiber.child,!1,cw,e,n,s),i.splice(t,1),a!==null&&a()}};function cw(e,t,n,i){return je(e).removeEventListener(t,n,i),!1}function So(e){return e!=null&&typeof e!="boolean"&&(e.once===!0||e.signal instanceof AbortSignal)?{capture:e.capture,passive:e.passive}:e}function Ry(e){return e==null?"c=0":typeof e=="boolean"?"c="+(e?"1":"0"):"c="+(e.capture?"1":"0")}function wb(e,t,n,i){if(e.length===0)return-1;i=Ry(i);for(var s=0;s<e.length;s++){var a=e[s];if(a.type===t&&a.listener===n&&Ry(a.optionsOrUseCapture)===i)return s}return-1}hi.prototype.dispatchEvent=function(e){var t=_r(this._fragmentFiber);if(t===null)return!0;t=je(t);var n=this._eventListeners;if(n!==null&&0<n.length||!e.bubbles){var i=t.nodeType===9?t.createComment(""):document.createTextNode("");if(n)for(var s=0;s<n.length;s++){var a=n[s];i.addEventListener(a.type,a.attachedListener,So(a.optionsOrUseCapture))}if(t.appendChild(i),e=i.dispatchEvent(e),n)for(s=0;s<n.length;s++)a=n[s],i.removeEventListener(a.type,a.attachedListener,So(a.optionsOrUseCapture));return t.removeChild(i),e}return t.dispatchEvent(e)};hi.prototype.focus=function(e){jn(this._fragmentFiber.child,!0,Cb,e,void 0,void 0)};function Cb(e,t){return e.tag===6?!1:(e=je(e),Sw(e,t))}hi.prototype.focusLast=function(e){var t=[];jn(this._fragmentFiber.child,!0,Ug,t,void 0,void 0);for(var n=t.length-1;0<=n&&!Cb(t[n],e);n--);};function Ug(e,t){return t.push(e),!1}hi.prototype.blur=function(){var e=_r(this._fragmentFiber);e!==null&&(e=je(e),e=$l(e).activeElement,e!==null&&jn(this._fragmentFiber.child,!1,uw,e,void 0,void 0))};function uw(e,t){return e.tag===6?!1:(e=je(e),e===t||e.contains(t)?(t.blur(),!0):!1)}hi.prototype.observeUsing=function(e){this._observers===null&&(this._observers=new Set),this._observers.add(e),jn(this._fragmentFiber.child,!1,hw,e,void 0,void 0)};function hw(e,t){return e.tag===6||(e=je(e),t.observe(e)),!1}hi.prototype.unobserveUsing=function(e){var t=this._observers;if(t!==null&&t.has(e)){t.delete(e),jn(this._fragmentFiber.child,!1,fw,e,void 0,void 0);for(var n=t=0;n<Pi.length;n++){var i=Pi[n];i.fragmentInstance===this&&i.observer===e?e.unobserve(i.instance):Pi[t++]=i}Pi.length=t}};function fw(e,t){return e.tag===6||(e=je(e),t.unobserve(e)),!1}var Pi=[],Cp=!1;function dw(e,t,n){Pi.push({fragmentInstance:e,observer:t,instance:n}),Cp||(Cp=!0,bw(function(){Cp=!1;var i=Pi;Pi=[];for(var s=0;s<i.length;s++){var a=i[s];a.observer.unobserve(a.instance)}}))}hi.prototype.getClientRects=function(){var e=[];return jn(this._fragmentFiber.child,!1,pw,e,void 0,void 0),e};function pw(e,t){if(e.tag===6){e=e.stateNode;var n=e.ownerDocument.createRange();n.selectNodeContents(e),t.push.apply(t,n.getClientRects())}else e=je(e),t.push.apply(t,e.getClientRects());return!1}hi.prototype.getRootNode=function(e){var t=_r(this._fragmentFiber);return t===null?this:je(t).getRootNode(e)};hi.prototype.compareDocumentPosition=function(e){var t=_r(this._fragmentFiber);if(t===null)return Node.DOCUMENT_POSITION_DISCONNECTED;var n=[];jn(this._fragmentFiber.child,!1,Ug,n,void 0,void 0);var i=je(t);if(n.length===0){if(n=i,lv(this._fragmentFiber)){t:{for(t=this._fragmentFiber.return;t!==null;){if(t.tag===4){t=t.stateNode.containerInfo;break t}if(t.tag===3||t.tag===5||t.tag===27)break;t=t.return}t=null}t!=null&&(n=t)}t=this._fragmentFiber;var s=i=n.compareDocumentPosition(e);return n===e?s=Node.DOCUMENT_POSITION_CONTAINS:i&Node.DOCUMENT_POSITION_CONTAINED_BY&&(n=Jy(t)[1],n===null?s=Node.DOCUMENT_POSITION_PRECEDING:(e=je(n).compareDocumentPosition(e),s=e===0||e&Node.DOCUMENT_POSITION_FOLLOWING?Node.DOCUMENT_POSITION_FOLLOWING:Node.DOCUMENT_POSITION_PRECEDING)),s|=Node.DOCUMENT_POSITION_IMPLEMENTATION_SPECIFIC}t=je(n[0]),s=je(n[n.length-1]);var a=lv(this._fragmentFiber)?t.parentElement:i;if(a==null)return Node.DOCUMENT_POSITION_DISCONNECTED;i=a.compareDocumentPosition(t)&Node.DOCUMENT_POSITION_CONTAINED_BY,a=a.compareDocumentPosition(s)&Node.DOCUMENT_POSITION_CONTAINED_BY;var r=t.compareDocumentPosition(e),o=s.compareDocumentPosition(e),l=r&Node.DOCUMENT_POSITION_CONTAINED_BY||o&Node.DOCUMENT_POSITION_CONTAINED_BY;return o=i&&a&&r&Node.DOCUMENT_POSITION_FOLLOWING&&o&Node.DOCUMENT_POSITION_PRECEDING,t=i&&t===e||a&&s===e||l||o?Node.DOCUMENT_POSITION_CONTAINED_BY:!i&&t===e||!a&&s===e?Node.DOCUMENT_POSITION_IMPLEMENTATION_SPECIFIC:r,t&Node.DOCUMENT_POSITION_DISCONNECTED||t&Node.DOCUMENT_POSITION_IMPLEMENTATION_SPECIFIC||mw(t,this._fragmentFiber,n[0],n[n.length-1],e)?t:Node.DOCUMENT_POSITION_IMPLEMENTATION_SPECIFIC};function mw(e,t,n,i,s){var a=nr(s);if(e&Node.DOCUMENT_POSITION_CONTAINED_BY){if(n=!!a)t:{for(;a!==null;){if(a.tag===7&&(a===t||a.alternate===t)){n=!0;break t}a=a.return}n=!1}return n}if(e&Node.DOCUMENT_POSITION_CONTAINS){if(a===null)return a=s.ownerDocument,s===a||s===a.documentElement||s===a.body;t:{for(a=t,t=_r(t);a!==null;){if(!(a.tag!==5&&a.tag!==3&&a.tag!==27||a!==t&&a.alternate!==t)){a=!0;break t}a=a.return}a=!1}return a}return e&Node.DOCUMENT_POSITION_PRECEDING?((t=!!a)&&!(t=a===n)&&(t=Dp(n,a,cv),t===null?t=!1:(jn(t,!0,WE,a,n),a=Xr,Xr=null,t=a!==null)),t):e&Node.DOCUMENT_POSITION_FOLLOWING?((t=!!a)&&!(t=a===i)&&(t=Dp(i,a,cv),t===null?t=!1:(jn(t,!0,qE,a,i),a=Xr,Np=Xr=null,t=a!==null)),t):!1}function Ny(e,t){var n=e.ownerDocument.createRange();n.selectNodeContents(e),e=n.getBoundingClientRect(),window.scrollTo(window.scrollX+e.left,t?window.scrollY+e.top:window.scrollY+e.bottom-window.innerHeight)}hi.prototype.scrollIntoView=function(e){if(typeof e=="object")throw Error(et(566));var t=[];jn(this._fragmentFiber.child,!1,Ug,t,void 0,void 0);var n=e!==!1;if(t.length===0){var i=Jy(this._fragmentFiber);if(i=n?i[1]||i[0]||_r(this._fragmentFiber):i[0]||i[1],i===null)return;if(i.tag===6){e=je(i),Ny(e,n);return}if(i=je(i),i.nodeType!==9){if(i.nodeType===11){n="host"in i?i.host:null,n!==null&&n.scrollIntoView(e);return}i.scrollIntoView(e)}}for(i=n?t.length-1:0;i!==(n?-1:t.length);){var s=t[i];s.tag===6?(s=je(s),Ny(s,n)):je(s).scrollIntoView(e),i+=n?-1:1}};function gw(e,t){return e=je(e),Rb(e,t),!1}function Rb(e,t){e.reactFragments==null&&(e.reactFragments=new Set),e.reactFragments.add(t)}function Nb(e,t){var n=t._eventListeners;if(n!==null)for(var i=0;i<n.length;i++){var s=n[i];e.addEventListener(s.type,s.attachedListener,So(s.optionsOrUseCapture))}e.nodeType!==3&&(n=t._observers,n!==null&&n.forEach(function(a){for(var r=0,o=0;o<Pi.length;o++){var l=Pi[o];(l.fragmentInstance!==t||l.observer!==a||l.instance!==e)&&(Pi[r++]=l)}Pi.length=r,a.observe(e)}),Rb(e,t))}function _w(e,t){var n=t._eventListeners;if(n!==null)for(var i=0;i<n.length;i++){var s=n[i];e.removeEventListener(s.type,s.attachedListener,So(s.optionsOrUseCapture))}e.nodeType!==3&&(n=t._observers,n!==null&&n.forEach(function(a){typeof a.rootMargin=="string"?dw(t,a,e):a.unobserve(e)}),e.reactFragments!=null&&e.reactFragments.delete(t))}function Im(e){var t=e.firstChild;for(t&&t.nodeType===10&&(t=t.nextSibling);t;){var n=t;switch(t=t.nextSibling,n.nodeName){case"HTML":case"HEAD":case"BODY":Im(n),Mh(n);continue;case"SCRIPT":case"STYLE":continue;case"LINK":if(n.rel.toLowerCase()==="stylesheet")continue}e.removeChild(n)}}function vw(e,t,n,i){for(;e.nodeType===1;){var s=n;if(e.nodeName.toLowerCase()!==t.toLowerCase()){if(!i&&(e.nodeName!=="INPUT"||e.type!=="hidden"))break}else if(i){if(!e[lc])switch(t){case"meta":if(!e.hasAttribute("itemprop"))break;return e;case"link":if(a=e.getAttribute("rel"),a==="stylesheet"&&e.hasAttribute("data-precedence"))break;if(a!==s.rel||e.getAttribute("href")!==(s.href==null||s.href===""?null:s.href)||e.getAttribute("crossorigin")!==(s.crossOrigin==null?null:s.crossOrigin)||e.getAttribute("title")!==(s.title==null?null:s.title))break;return e;case"style":if(e.hasAttribute("data-precedence"))break;return e;case"script":if(a=e.getAttribute("src"),(a!==(s.src==null?null:s.src)||e.getAttribute("type")!==(s.type==null?null:s.type)||e.getAttribute("crossorigin")!==(s.crossOrigin==null?null:s.crossOrigin))&&a&&e.hasAttribute("async")&&!e.hasAttribute("itemprop"))break;return e;default:return e}}else if(t==="input"&&e.type==="hidden"){var a=s.name==null?null:""+s.name;if(s.type==="hidden"&&e.getAttribute("name")===a)return e}else return e;if(e=Ai(e.nextSibling),e===null)break}return null}function yw(e,t,n){if(t==="")return null;for(;e.nodeType!==3;)if((e.nodeType!==1||e.nodeName!=="INPUT"||e.type!=="hidden")&&!n||(e=Ai(e.nextSibling),e===null))return null;return e}function Db(e,t){for(;e.nodeType!==8;)if((e.nodeType!==1||e.nodeName!=="INPUT"||e.type!=="hidden")&&!t||(e=Ai(e.nextSibling),e===null))return null;return e}function Pm(e){return e.data==="$?"||e.data==="$~"}function Og(e){return e.data==="$!"||e.data==="$?"&&e.ownerDocument.readyState!=="loading"}function xw(e,t){var n=e.ownerDocument;if(e.data==="$~")e._reactRetry=t;else if(e.data!=="$?"||n.readyState!=="loading")t();else{var i=function(){t(),n.removeEventListener("DOMContentLoaded",i)};n.addEventListener("DOMContentLoaded",i),e._reactRetry=i}}function Ai(e){for(;e!=null;e=e.nextSibling){var t=e.nodeType;if(t===1||t===3)break;if(t===8){if(t=e.data,t==="$"||t==="$!"||t==="$?"||t==="$~"||t==="&"||t==="F!"||t==="F")break;if(t==="/$"||t==="/&")return null}}return e}var Fm=null;function Dy(e){e=e.nextSibling;for(var t=0;e;){if(e.nodeType===8){var n=e.data;if(n==="/$"||n==="/&"){if(t===0)return Ai(e.nextSibling);t--}else n!=="$"&&n!=="$!"&&n!=="$?"&&n!=="$~"&&n!=="&"||t++}e=e.nextSibling}return null}function Ly(e){e=e.previousSibling;for(var t=0;e;){if(e.nodeType===8){var n=e.data;if(n==="$"||n==="$!"||n==="$?"||n==="$~"||n==="&"){if(t===0)return e;t--}else n!=="/$"&&n!=="/&"||t++}e=e.previousSibling}return null}function Sw(e,t){function n(){i=!0}if(e.ownerDocument.activeElement===e)return!0;var i=!1;try{e.ownerDocument.addEventListener("focus",n,!0),(e.focus||HTMLElement.prototype.focus).call(e,t)}finally{e.ownerDocument.removeEventListener("focus",n,!0)}return i}function bw(e){Ay(function(){Ay(function(t){return e(t)})})}function Lb(e,t,n){switch(t=$l(n),e){case"html":if(e=t.documentElement,!e)throw Error(et(452));return e;case"head":if(e=t.head,!e)throw Error(et(453));return e;case"body":if(e=t.body,!e)throw Error(et(454));return e;default:throw Error(et(451))}}function Ub(e,t,n){for(var i in n){var s=n[i];n.hasOwnProperty(i)&&s!=null&&ge(e,t,i,null,QA,s)}n.dangerouslySetInnerHTML!=null&&(e.textContent=""),e.onclick===ns&&(e.onclick=null),Mh(e)}function Rp(e){for(var t=e.attributes;t.length;)e.removeAttributeNode(t[0]);Mh(e)}var wi=new Map,Uy=new Set;function tc(e){if(typeof e.getRootNode=="function"){var t=e.getRootNode();if(t.nodeType===9||t.nodeType===11)return t}return e.nodeType===9?e:e.ownerDocument}var zs=he.d;he.d={f:Mw,r:Ew,D:Tw,C:Aw,L:ww,m:Cw,X:Nw,S:Rw,M:Dw};function Mw(){var e=zs.f(),t=Fh();return e||t}function Ew(e){var t=wo(e);t!==null&&t.tag===5&&t.type==="form"?_S(t):zs.r(e)}var Do=typeof document=="undefined"?null:document;function Ob(e,t,n){var i=Do;if(i&&typeof t=="string"&&t){var s=Mi(t);s='link[rel="'+e+'"][href="'+s+'"]',typeof n=="string"&&(s+='[crossorigin="'+n+'"]'),Uy.has(s)||(Uy.add(s),e={rel:e,crossOrigin:n,href:t},i.querySelector(s)===null&&(t=i.createElement("link"),xn(t,"link",e),ln(t),i.head.appendChild(t)))}}function Tw(e){zs.D(e),Ob("dns-prefetch",e,null)}function Aw(e,t){zs.C(e,t),Ob("preconnect",e,t)}function ww(e,t,n){zs.L(e,t,n);var i=Do;if(i&&e&&t){var s='link[rel="preload"][as="'+Mi(t)+'"]';t==="image"&&n&&n.imageSrcSet?(s+='[imagesrcset="'+Mi(n.imageSrcSet)+'"]',typeof n.imageSizes=="string"&&(s+='[imagesizes="'+Mi(n.imageSizes)+'"]')):s+='[href="'+Mi(e)+'"]';var a=s;switch(t){case"style":a=bo(e);break;case"script":a=Lo(e)}if(!(wi.has(a)||(e=Ee({rel:"preload",href:t==="image"&&n&&n.imageSrcSet?void 0:e,as:t},n),wi.set(a,e),i.querySelector(s)!==null||t==="style"&&i.querySelector(pc(a))||t==="script"&&i.querySelector(mc(a))))){var r=i.createElement("link");xn(r,"link",e),t==="style"&&(r[Qu]=!0,r.onload=r.onerror=function(){cx(r)}),ln(r),i.head.appendChild(r)}}}function Cw(e,t){zs.m(e,t);var n=Do;if(n&&e){var i=t&&typeof t.as=="string"?t.as:"script",s='link[rel="modulepreload"][as="'+Mi(i)+'"][href="'+Mi(e)+'"]',a=s;switch(i){case"audioworklet":case"paintworklet":case"serviceworker":case"sharedworker":case"worker":case"script":a=Lo(e)}if(!wi.has(a)&&(e=Ee({rel:"modulepreload",href:e},t),wi.set(a,e),n.querySelector(s)===null)){switch(i){case"audioworklet":case"paintworklet":case"serviceworker":case"sharedworker":case"worker":case"script":if(n.querySelector(mc(a)))return}i=n.createElement("link"),xn(i,"link",e),ln(i),n.head.appendChild(i)}}}function Rw(e,t,n){zs.S(e,t,n);var i=Do;if(i&&e){var s=no(i).hoistableStyles,a=bo(e);t=t||"default";var r=s.get(a);if(!r){var o={loading:0,preload:null};if(r=i.querySelector(pc(a)))o.loading=5;else{e=Ee({rel:"stylesheet",href:e,"data-precedence":t},n),(n=wi.get(a))&&Ig(e,n);var l=r=i.createElement("link");ln(l),xn(l,"link",e),l._p=new Promise(function(c,f){l.onload=c,l.onerror=f}),l.addEventListener("load",function(){o.loading|=1}),l.addEventListener("error",function(){o.loading|=2}),o.loading|=4,Vu(r,t,i)}r={type:"stylesheet",instance:r,count:1,state:o},s.set(a,r)}}}function Nw(e,t){zs.X(e,t);var n=Do;if(n&&e){var i=no(n).hoistableScripts,s=Lo(e),a=i.get(s);a||(a=n.querySelector(mc(s)),a||(e=Ee({src:e,async:!0},t),(t=wi.get(s))&&Pg(e,t),a=n.createElement("script"),ln(a),xn(a,"link",e),n.head.appendChild(a)),a={type:"script",instance:a,count:1,state:null},i.set(s,a))}}function Dw(e,t){zs.M(e,t);var n=Do;if(n&&e){var i=no(n).hoistableScripts,s=Lo(e),a=i.get(s);a||(a=n.querySelector(mc(s)),a||(e=Ee({src:e,async:!0,type:"module"},t),(t=wi.get(s))&&Pg(e,t),a=n.createElement("script"),ln(a),xn(a,"link",e),n.head.appendChild(a)),a={type:"script",instance:a,count:1,state:null},i.set(s,a))}}function Oy(e,t,n,i){var s=(s=ma.current)?tc(s):null;if(!s)throw Error(et(446));switch(e){case"meta":case"title":return null;case"style":return typeof n.precedence=="string"&&typeof n.href=="string"?(n=bo(n.href),t=no(s).hoistableStyles,i=t.get(n),i||(i={type:"style",instance:null,count:0,state:null},t.set(n,i)),i):{type:"void",instance:null,count:0,state:null};case"link":if(n.rel==="stylesheet"&&typeof n.href=="string"&&typeof n.precedence=="string"){e=bo(n.href);var a=no(s).hoistableStyles,r=a.get(e);if(r||(s=s.ownerDocument||s,r={type:"stylesheet",instance:null,count:0,state:{loading:0,preload:null}},a.set(e,r),(a=s.querySelector(pc(e)))?a._p||(r.instance=a,r.state.loading=5):(a=wi.get(e),a||(a={rel:"preload",as:"style",href:n.href,crossOrigin:n.crossOrigin,integrity:n.integrity,media:n.media,hrefLang:n.hrefLang,referrerPolicy:n.referrerPolicy},wi.set(e,a)),Lw(s,e,a,r.state))),t&&i===null)throw Error(et(528,""));return r}if(t&&i!==null)throw Error(et(529,""));return null;case"script":return t=n.async,n=n.src,typeof n=="string"&&t&&typeof t!="function"&&typeof t!="symbol"?(n=Lo(n),t=no(s).hoistableScripts,i=t.get(n),i||(i={type:"script",instance:null,count:0,state:null},t.set(n,i)),i):{type:"void",instance:null,count:0,state:null};default:throw Error(et(444,e))}}function bo(e){return'href="'+Mi(e)+'"'}function pc(e){return'link[rel="stylesheet"]['+e+"]"}function Ib(e){return Ee({},e,{"data-precedence":e.precedence,precedence:null})}function Lw(e,t,n,i){if(t=e.querySelector('link[rel="preload"][as="style"]['+t+"]")){if(t[Qu]!==!0){i.loading=1;return}}else t=e.createElement("link"),t[Qu]=!0,t.onload=t.onerror=cx.bind(null,t),xn(t,"link",n),ln(t),e.head.appendChild(t);i.preload=t,t.addEventListener("load",function(){return i.loading|=1}),t.addEventListener("error",function(){return i.loading|=2})}function Lo(e){return'[src="'+Mi(e)+'"]'}function mc(e){return"script[async]"+e}function Iy(e,t,n){if(t.count++,t.instance===null)switch(t.type){case"style":var i=e.querySelector('style[data-href~="'+Mi(n.href)+'"]');if(i)return t.instance=i,ln(i),i;var s=Ee({},n,{"data-href":n.href,"data-precedence":n.precedence,href:null,precedence:null});return i=(e.ownerDocument||e).createElement("style"),ln(i),xn(i,"style",s),Vu(i,n.precedence,e),t.instance=i;case"stylesheet":s=bo(n.href);var a=e.querySelector(pc(s));if(a)return t.state.loading|=4,t.instance=a,ln(a),a;i=Ib(n),(s=wi.get(s))&&Ig(i,s),a=(e.ownerDocument||e).createElement("link"),ln(a);var r=a;return r._p=new Promise(function(o,l){r.onload=o,r.onerror=l}),xn(a,"link",i),t.state.loading|=4,Vu(a,n.precedence,e),t.instance=a;case"script":return a=Lo(n.src),(s=e.querySelector(mc(a)))?(t.instance=s,ln(s),s):(i=n,(s=wi.get(a))&&(i=Ee({},n),Pg(i,s)),e=e.ownerDocument||e,s=e.createElement("script"),ln(s),xn(s,"link",i),e.head.appendChild(s),t.instance=s);case"void":return null;default:throw Error(et(443,t.type))}else t.type==="stylesheet"&&(t.state.loading&4)===0&&(i=t.instance,t.state.loading|=4,Vu(i,n.precedence,e));return t.instance}function Vu(e,t,n){for(var i=n.querySelectorAll('link[rel="stylesheet"][data-precedence],style[data-precedence]'),s=i.length?i[i.length-1]:null,a=s,r=0;r<i.length;r++){var o=i[r];if(o.dataset.precedence===t)a=o;else if(a!==s)break}a?a.parentNode.insertBefore(e,a.nextSibling):(t=n.nodeType===9?n.head:n,t.insertBefore(e,t.firstChild))}function Ig(e,t){e.crossOrigin==null&&(e.crossOrigin=t.crossOrigin),e.referrerPolicy==null&&(e.referrerPolicy=t.referrerPolicy),e.title==null&&(e.title=t.title)}function Pg(e,t){e.crossOrigin==null&&(e.crossOrigin=t.crossOrigin),e.referrerPolicy==null&&(e.referrerPolicy=t.referrerPolicy),e.integrity==null&&(e.integrity=t.integrity)}var ku=null;function Py(e,t,n){if(ku===null){var i=new Map,s=ku=new Map;s.set(n,i)}else s=ku,i=s.get(n),i||(i=new Map,s.set(n,i));if(i.has(e))return i;for(i.set(e,null),n=n.getElementsByTagName(e),s=0;s<n.length;s++){var a=n[s];if(!(a[lc]||a[gn]||e==="link"&&a.getAttribute("rel")==="stylesheet")&&a.namespaceURI!=="http://www.w3.org/2000/svg"){var r=a.getAttribute(t)||"";r=e+r;var o=i.get(r);o?o.push(a):i.set(r,[a])}}return i}function Bm(e,t,n){e=e.ownerDocument||e,e.head.insertBefore(n,t==="title"?e.querySelector("head > title"):null)}function Uw(e,t,n){if(n===1||t.itemProp!=null)return!1;switch(e){case"meta":case"title":return!0;case"style":if(typeof t.precedence!="string"||typeof t.href!="string"||t.href==="")break;return!0;case"link":if(typeof t.rel!="string"||typeof t.href!="string"||t.href===""||t.onLoad||t.onError)break;return t.rel==="stylesheet"?(e=t.disabled,typeof t.precedence=="string"&&e==null):!0;case"script":if(t.async&&typeof t.async!="function"&&typeof t.async!="symbol"&&!t.onLoad&&!t.onError&&t.src&&typeof t.src=="string")return!0}return!1}function Fy(e,t){return e==="img"&&t.src!=null&&t.src!==""&&t.onLoad==null&&t.loading!=="lazy"}function Pb(e){return!(e.type==="stylesheet"&&(e.state.loading&3)===0)}function Fb(e){return(e.width||100)*(e.height||100)*(typeof devicePixelRatio=="number"?devicePixelRatio:1)*.25}function By(e,t){typeof t.decode=="function"&&(e.imgCount++,t.complete||(e.imgBytes+=Fb(t),e.suspenseyImages.push(t)),e=Pw.bind(e),t.decode().then(e,e))}function Ow(e,t,n,i){if(n.type==="stylesheet"&&(typeof i.media!="string"||matchMedia(i.media).matches!==!1)&&(n.state.loading&4)===0){if(n.instance===null){var s=bo(i.href),a=t.querySelector(pc(s));if(a){t=a._p,t!==null&&typeof t=="object"&&typeof t.then=="function"&&(e.count++,e=ec.bind(e),t.then(e,e)),n.state.loading|=4,n.instance=a,ln(a);return}a=t.ownerDocument||t,i=Ib(i),(s=wi.get(s))&&Ig(i,s),a=a.createElement("link"),ln(a);var r=a;r._p=new Promise(function(o,l){r.onload=o,r.onerror=l}),xn(a,"link",i),n.instance=a}e.stylesheets===null&&(e.stylesheets=new Map),e.stylesheets.set(n,t),(t=n.state.preload)&&(n.state.loading&3)===0&&(e.count++,n=ec.bind(e),t.addEventListener("load",n),t.addEventListener("error",n))}}var Xu=0;function Iw(e,t){return e.stylesheets&&e.count===0&&Wu(e,e.stylesheets),0<e.count||0<e.imgCount?function(n){var i=setTimeout(function(){if(e.stylesheets&&Wu(e,e.stylesheets),e.unsuspend){var a=e.unsuspend;e.unsuspend=null,a()}},6e4+t);0<e.imgBytes&&Xu===0&&(Xu=62500*$A());var s=setTimeout(function(){if(e.waitingForImages=!1,e.count===0&&(e.stylesheets&&Wu(e,e.stylesheets),e.unsuspend)){var a=e.unsuspend;e.unsuspend=null,a()}},(e.imgBytes>Xu?50:800)+t);return e.unsuspend=n,function(){e.unsuspend=null,clearTimeout(i),clearTimeout(s)}}:null}function Bb(e){if(e.count===0&&(e.imgCount===0||!e.waitingForImages)){if(e.stylesheets)Wu(e,e.stylesheets);else if(e.unsuspend){var t=e.unsuspend;e.unsuspend=null,t()}}}function ec(){this.count--,Bb(this)}function Pw(){this.imgCount--,Bb(this)}var xh=null;function Wu(e,t){e.stylesheets=null,e.unsuspend!==null&&(e.count++,xh=new Map,t.forEach(Fw,e),xh=null,ec.call(e))}function Fw(e,t){if(!(t.state.loading&4)){var n=xh.get(e);if(n)var i=n.get(null);else{n=new Map,xh.set(e,n);for(var s=e.querySelectorAll("link[data-precedence],style[data-precedence]"),a=0;a<s.length;a++){var r=s[a];(r.nodeName==="LINK"||r.getAttribute("media")!=="not all")&&(n.set(r.dataset.precedence,r),i=r)}i&&n.set(null,i)}s=t.instance,r=s.getAttribute("data-precedence"),a=n.get(r)||i,a===i&&n.set(null,s),n.set(r,s),this.count++,i=ec.bind(this),s.addEventListener("load",i),s.addEventListener("error",i),a?a.parentNode.insertBefore(s,a.nextSibling):(e=e.nodeType===9?e.head:e,e.insertBefore(s,e.firstChild)),t.state.loading|=4}}var Mo={$$typeof:es,Provider:null,Consumer:null,_currentValue:sr,_currentValue2:sr,_threadCount:0};function Bw(e,t,n,i,s,a,r,o,l){this.tag=1,this.containerInfo=e,this.pingCache=this.current=this.pendingChildren=null,this.timeoutHandle=-1,this.callbackNode=this.next=this.pendingContext=this.context=this.cancelPendingCommit=null,this.callbackPriority=0,this.expirationTimes=ip(-1),this.entangledLanes=this.shellSuspendCounter=this.errorRecoveryDisabledLanes=this.expiredLanes=this.warmLanes=this.pingedLanes=this.suspendedLanes=this.pendingLanes=0,this.entanglements=ip(0),this.hiddenUpdates=ip(null),this.identifierPrefix=i,this.onUncaughtError=s,this.onCaughtError=a,this.onRecoverableError=r,this.pooledCache=null,this.pooledCacheLanes=0,this.formState=l,this.transitionTypes=null,this.incompleteTransitions=new Map}function zb(e,t,n,i,s,a,r,o,l,c,f,p){return e=new Bw(e,t,n,r,l,c,f,p,o),t=1,a===!0&&(t|=24),a=Jn(3,null,null,t),e.current=a,a.stateNode=e,t=ng(),t.refCount++,e.pooledCache=t,t.refCount++,a.memoizedState={element:i,isDehydrated:n,cache:t},ag(a),e}function Hb(e){return e?(e=jr,e):jr}function Gb(e,t,n,i,s,a){s=Hb(s),i.context===null?i.context=s:i.pendingContext=s,i=_a(t),i.payload={element:n},a=a===void 0?null:a,a!==null&&(i.callback=a),n=va(e,i,t),n!==null&&(Qn(n,e,t),Ul(n,e,t))}function zy(e,t){if(e=e.memoizedState,e!==null&&e.dehydrated!==null){var n=e.retryLane;e.retryLane=n!==0&&n<t?n:t}}function Fg(e,t){zy(e,t),(e=e.alternate)&&zy(e,t)}function Vb(e){if(e.tag===13||e.tag===31){var t=xr(e,67108864);t!==null&&Qn(t,e,67108864),Fg(e,67108864)}}function Hy(e){if(e.tag===13||e.tag===31){var t=ci();t=Xm(t);var n=xr(e,t);n!==null&&Qn(n,e,t),Fg(e,t)}}var Eo=!0;function zw(e,t,n,i){var s=Ft.T;Ft.T=null;var a=he.p;try{he.p=2,Bg(e,t,n,i)}finally{he.p=a,Ft.T=s}}function Hw(e,t,n,i){var s=Ft.T;Ft.T=null;var a=he.p;try{he.p=8,Bg(e,t,n,i)}finally{he.p=a,Ft.T=s}}function Bg(e,t,n,i){if(Eo){var s=zm(i);if(s===null)Ap(e,t,i,Sh,n),Gy(e,i);else if(Vw(s,e,t,n,i))i.stopPropagation();else if(Gy(e,i),t&4&&-1<Gw.indexOf(e)){for(;s!==null;){var a=wo(s);if(a!==null)switch(a.tag){case 3:if(a=a.stateNode,a.current.memoizedState.isDehydrated){var r=$a(a.pendingLanes);if(r!==0){var o=a;for(o.pendingLanes|=2,o.entangledLanes|=2;r;){var l=1<<31-li(r);o.entanglements[1]|=l,r&=~l}cs(a),(ue&6)===0&&(mh=ri()+500,dc(0,!1))}}break;case 31:case 13:o=xr(a,2),o!==null&&Qn(o,a,2),Fh(),Fg(a,2)}if(a=zm(i),a===null&&Ap(e,t,i,Sh,n),a===s)break;s=a}s!==null&&i.stopPropagation()}else Ap(e,t,i,null,n)}}function zm(e){return e=Ym(e),zg(e)}var Sh=null;function zg(e){if(Sh=null,e=nr(e),e!==null){var t=sc(e);if(t===null)e=null;else{var n=t.tag;if(n===13){if(e=Yy(t),e!==null)return e;e=null}else if(n===31){if(e=Zy(t),e!==null)return e;e=null}else if(n===3){if(t.stateNode.current.memoizedState.isDehydrated)return t.tag===3?t.stateNode.containerInfo:null;e=null}else t!==e&&(e=null)}}return Sh=e,null}function kb(e){switch(e){case"beforetoggle":case"cancel":case"click":case"close":case"contextmenu":case"copy":case"cut":case"auxclick":case"dblclick":case"dragend":case"dragstart":case"drop":case"focusin":case"focusout":case"input":case"invalid":case"keydown":case"keypress":case"keyup":case"mousedown":case"mouseup":case"paste":case"pause":case"play":case"pointercancel":case"pointerdown":case"pointerup":case"ratechange":case"reset":case"seeked":case"submit":case"toggle":case"touchcancel":case"touchend":case"touchstart":case"volumechange":case"change":case"selectionchange":case"textInput":case"compositionstart":case"compositionend":case"compositionupdate":case"beforeblur":case"afterblur":case"beforeinput":case"blur":case"fullscreenchange":case"fullscreenerror":case"focus":case"hashchange":case"popstate":case"select":case"selectstart":return 2;case"drag":case"dragenter":case"dragexit":case"dragleave":case"dragover":case"mousemove":case"mouseout":case"mouseover":case"pointermove":case"pointerout":case"pointerover":case"resize":case"scroll":case"touchmove":case"wheel":case"mouseenter":case"mouseleave":case"pointerenter":case"pointerleave":return 8;case"message":switch(eT()){case tx:return 2;case ex:return 8;case Ju:case nT:return 32;case nx:return 268435456;default:return 32}default:return 32}}var Hm=!1,ba=null,Ma=null,Ea=null,nc=new Map,ic=new Map,la=[],Gw="mousedown mouseup touchcancel touchend touchstart auxclick dblclick pointercancel pointerdown pointerup dragend dragstart drop compositionend compositionstart keydown keypress keyup input textInput copy cut paste click change contextmenu reset".split(" ");function Gy(e,t){switch(e){case"focusin":case"focusout":ba=null;break;case"dragenter":case"dragleave":Ma=null;break;case"mouseover":case"mouseout":Ea=null;break;case"pointerover":case"pointerout":nc.delete(t.pointerId);break;case"gotpointercapture":case"lostpointercapture":ic.delete(t.pointerId)}}function bl(e,t,n,i,s,a){return e===null||e.nativeEvent!==a?(e={blockedOn:t,domEventName:n,eventSystemFlags:i,nativeEvent:a,targetContainers:[s]},t!==null&&(t=wo(t),t!==null&&Vb(t)),e):(e.eventSystemFlags|=i,t=e.targetContainers,s!==null&&t.indexOf(s)===-1&&t.push(s),e)}function Vw(e,t,n,i,s){switch(t){case"focusin":return ba=bl(ba,e,t,n,i,s),!0;case"dragenter":return Ma=bl(Ma,e,t,n,i,s),!0;case"mouseover":return Ea=bl(Ea,e,t,n,i,s),!0;case"pointerover":var a=s.pointerId;return nc.set(a,bl(nc.get(a)||null,e,t,n,i,s)),!0;case"gotpointercapture":return a=s.pointerId,ic.set(a,bl(ic.get(a)||null,e,t,n,i,s)),!0}return!1}function Xb(e){var t=nr(e.target);if(t!==null){var n=sc(t);if(n!==null){if(t=n.tag,t===13){if(t=Yy(n),t!==null){e.blockedOn=t,dv(e.priority,function(){Hy(n)});return}}else if(t===31){if(t=Zy(n),t!==null){e.blockedOn=t,dv(e.priority,function(){Hy(n)});return}}else if(t===3&&n.stateNode.current.memoizedState.isDehydrated){e.blockedOn=n.tag===3?n.stateNode.containerInfo:null;return}}}e.blockedOn=null}function qu(e){if(e.blockedOn!==null)return!1;for(var t=e.targetContainers;0<t.length;){var n=zm(e.nativeEvent);if(n===null){n=e.nativeEvent;var i=new n.constructor(n.type,n);kp=i,n.target.dispatchEvent(i),kp=null}else return t=wo(n),t!==null&&Vb(t),e.blockedOn=n,!1;t.shift()}return!0}function Vy(e,t,n){qu(e)&&n.delete(t)}function kw(){Hm=!1,ba!==null&&qu(ba)&&(ba=null),Ma!==null&&qu(Ma)&&(Ma=null),Ea!==null&&qu(Ea)&&(Ea=null),nc.forEach(Vy),ic.forEach(Vy)}function Au(e,t){e.blockedOn===t&&(e.blockedOn=null,Hm||(Hm=!0,$e.unstable_scheduleCallback($e.unstable_NormalPriority,kw)))}var wu=null;function ky(e){wu!==e&&(wu=e,$e.unstable_scheduleCallback($e.unstable_NormalPriority,function(){wu===e&&(wu=null);for(var t=0;t<e.length;t+=3){var n=e[t],i=e[t+1],s=e[t+2];if(typeof i!="function"){if(zg(i||n)===null)continue;break}var a=wo(n);a!==null&&(e.splice(t,3),t-=3,am(a,{pending:!0,data:s,method:n.method,action:i},i,s))}}))}function To(e){function t(l){return Au(l,e)}ba!==null&&Au(ba,e),Ma!==null&&Au(Ma,e),Ea!==null&&Au(Ea,e),nc.forEach(t),ic.forEach(t);for(var n=0;n<la.length;n++){var i=la[n];i.blockedOn===e&&(i.blockedOn=null)}for(;0<la.length&&(n=la[0],n.blockedOn===null);)Xb(n),n.blockedOn===null&&la.shift();if(n=(e.ownerDocument||e).$$reactFormReplay,n!=null)for(i=0;i<n.length;i+=3){var s=n[i],a=n[i+1],r=s[$n]||null;if(typeof a=="function")r||ky(n);else if(r){var o=null;if(a&&a.hasAttribute("formAction")){if(s=a,r=a[$n]||null)o=r.formAction;else if(zg(s)!==null)continue}else o=r.action;typeof o=="function"?n[i+1]=o:(n.splice(i,3),i-=3),ky(n)}}}function Wb(){function e(a){a.canIntercept&&a.info==="react-transition"&&a.intercept({handler:function(){return new Promise(function(r){return s=r})},focusReset:"manual",scroll:"manual"})}function t(){s!==null&&(s(),s=null),i||setTimeout(n,20)}function n(){if(!i&&!navigation.transition){var a=navigation.currentEntry;a&&a.url!=null&&navigation.navigate(a.url,{state:a.getState(),info:"react-transition",history:"replace"})}}if(typeof navigation=="object"){var i=!1,s=null;return navigation.addEventListener("navigate",e),navigation.addEventListener("navigatesuccess",t),navigation.addEventListener("navigateerror",t),setTimeout(n,100),function(){i=!0,navigation.removeEventListener("navigate",e),navigation.removeEventListener("navigatesuccess",t),navigation.removeEventListener("navigateerror",t),s!==null&&(s(),s=null)}}}function Hg(e){this._internalRoot=e}Hh.prototype.render=Hg.prototype.render=function(e){var t=this._internalRoot;if(t===null)throw Error(et(409));var n=t.current,i=ci();Gb(n,i,e,t,null,null)};Hh.prototype.unmount=Hg.prototype.unmount=function(){var e=this._internalRoot;if(e!==null){this._internalRoot=null;var t=e.containerInfo;Gb(e.current,2,null,e,null,null),Fh(),t[Ao]=null}};function Hh(e){this._internalRoot=e}Hh.prototype.unstable_scheduleHydration=function(e){if(e){var t=lx();e={blockedOn:null,target:e,priority:t};for(var n=0;n<la.length&&t!==0&&t<la[n].priority;n++);la.splice(n,0,e),n===0&&Xb(e)}};var Xy=Wy.version;if(Xy!=="19.3.1")throw Error(et(527,Xy,"19.3.1"));he.findDOMNode=function(e){var t=e._reactInternals;if(t===void 0)throw typeof e.render=="function"?Error(et(188)):(e=Object.keys(e).join(","),Error(et(268,e)));return e=XE(t),e=e!==null?Ky(e):null,e=e===null?null:e.stateNode,e};var Xw={bundleType:0,version:"19.3.1",rendererPackageName:"react-dom",currentDispatcherRef:Ft,reconcilerVersion:"19.3.1"};if(typeof __REACT_DEVTOOLS_GLOBAL_HOOK__!="undefined"&&(Ml=__REACT_DEVTOOLS_GLOBAL_HOOK__,!Ml.isDisabled&&Ml.supportsFiber))try{ac=Ml.inject(Xw),oi=Ml}catch{}var Ml;Gh.createRoot=function(e,t){if(!qy(e))throw Error(et(299));var n=!1,i="",s=TS,a=AS,r=wS;return t!=null&&(t.unstable_strictMode===!0&&(n=!0),t.identifierPrefix!==void 0&&(i=t.identifierPrefix),t.onUncaughtError!==void 0&&(s=t.onUncaughtError),t.onCaughtError!==void 0&&(a=t.onCaughtError),t.onRecoverableError!==void 0&&(r=t.onRecoverableError)),t=zb(e,1,!1,null,null,n,i,null,s,a,r,Wb),e[Ao]=t.current,Dg(e),new Hg(t)};Gh.hydrateRoot=function(e,t,n){if(!qy(e))throw Error(et(299));var i=!1,s="",a=TS,r=AS,o=wS,l=null;return n!=null&&(n.unstable_strictMode===!0&&(i=!0),n.identifierPrefix!==void 0&&(s=n.identifierPrefix),n.onUncaughtError!==void 0&&(a=n.onUncaughtError),n.onCaughtError!==void 0&&(r=n.onCaughtError),n.onRecoverableError!==void 0&&(o=n.onRecoverableError),n.formState!==void 0&&(l=n.formState)),t=zb(e,1,!0,t,n!=null?n:null,i,s,l,a,r,o,Wb),t.context=Hb(null),n=t.current,i=ci(),i=Xm(i),s=_a(i),s.callback=null,va(n,s,i),n=i,t.current.lanes=n,oc(t,n),cs(t),e[Ao]=t.current,Dg(e),new Hh(t)};Gh.version="19.3.1"});var Kb=Ms((ID,Zb)=>{"use strict";function Yb(){if(!(typeof __REACT_DEVTOOLS_GLOBAL_HOOK__=="undefined"||typeof __REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE!="function"))try{__REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE(Yb)}catch(e){console.error(e)}}Yb(),Zb.exports=qb()});async function Ci(e,t,n="POST"){let i=await fetch(e,t!==void 0?{method:n,headers:{"Content-Type":"application/json"},body:JSON.stringify(t)}:{method:n});if(!i.ok){let s=`Request failed (${i.status})`;try{s=(await i.json()).detail||s}catch{}throw new Error(s)}return i.json()}var Gn,Gg=bs(()=>{"use strict";Gn={start:e=>Ci("/api/sessions",e),get:async e=>{let t=await fetch(`/api/sessions/${e}`);if(!t.ok)throw new Error((await t.json()).detail||"session not found");return t.json()},respond:(e,t,n)=>Ci(`/api/sessions/${e}/respond`,{event_id:t,text:n}),submitPlan:(e,t)=>Ci(`/api/sessions/${e}/plan`,t),evaluate:e=>Ci(`/api/sessions/${e}/evaluate`),llmStatus:()=>Ci("/api/llm-status",void 0,"GET"),agentsStatus:()=>Ci("/api/agents/status",void 0,"GET"),agentTraces:e=>Ci(`/api/sessions/${e}/agent-traces`,void 0,"GET"),smokeTest:()=>Ci("/api/agents/smoke-test",void 0,"POST"),history:()=>Ci("/api/history",void 0,"GET"),sessionsList:()=>Ci("/api/sessions",void 0,"GET"),sessionAgentsStatus:e=>Ci(`/api/sessions/${e}/agents-status`,void 0,"GET"),retry:e=>Ci(`/api/sessions/${e}/retry`,void 0,"POST")}});var Uo,Vg,kg,Xg,Wg,Jb=bs(()=>{"use strict";Uo=e=>"generated_by"in e,Vg=["Operations Associate","Project Coordinator","Customer Success Associate","Product Operations Associate","Business Analyst"],kg=["Software/SaaS","Retail","Healthcare administration","Logistics","Finance operations","E-commerce"],Xg=["beginner","intermediate","high pressure"],Wg=["customer escalation","missed deadline","budget reduction","team conflict","unexpected technical blocker","vendor failure","scope change","operational incident"]});function Qb({onStart:e,loading:t,error:n,onHistory:i}){let[s,a]=(0,N.useState)("ai"),[r,o]=(0,N.useState)(Vg[0]),[l,c]=(0,N.useState)(kg[0]),[f,p]=(0,N.useState)(Xg[1]),[u,d]=(0,N.useState)(Wg[7]),[v,S]=(0,N.useState)(null);return(0,N.useEffect)(()=>{Gn.llmStatus().then(S).catch(()=>S(null))},[]),N.default.createElement("div",{className:"card center"},N.default.createElement("div",{className:"logo"},"\u{1F9ED} WorkPilot"),N.default.createElement("p",{className:"tagline"},"Practice real workplace challenges with AI stakeholders."),N.default.createElement("div",{className:"panel"},N.default.createElement("strong",null,"AI Simulation"),v&&N.default.createElement("p",{className:"meta"},v.connected?`LLM configured (model: ${v.model}). Every scenario and stakeholder message is generated live.`:`AI mode unavailable: ${v.note}`),N.default.createElement("div",{className:"grid2"},N.default.createElement("div",null,N.default.createElement("label",null,"Job role"),N.default.createElement("select",{value:r,onChange:m=>o(m.target.value)},Vg.map(m=>N.default.createElement("option",{key:m},m)))),N.default.createElement("div",null,N.default.createElement("label",null,"Industry"),N.default.createElement("select",{value:l,onChange:m=>c(m.target.value)},kg.map(m=>N.default.createElement("option",{key:m},m)))),N.default.createElement("div",null,N.default.createElement("label",null,"Difficulty"),N.default.createElement("select",{value:f,onChange:m=>p(m.target.value)},Xg.map(m=>N.default.createElement("option",{key:m},m)))),N.default.createElement("div",null,N.default.createElement("label",null,"Scenario type"),N.default.createElement("select",{value:u,onChange:m=>d(m.target.value)},Wg.map(m=>N.default.createElement("option",{key:m},m))))),N.default.createElement("button",{className:"btn primary",disabled:t||(v?!v.connected:!1),onClick:()=>e({mode:"ai",role:r,industry:l,difficulty:f,scenario_type:u})},t&&s==="ai"?"Directing scenario\u2026":"Start AI Simulation"),v&&!v.connected&&N.default.createElement("p",{className:"note"},"Start the Demo Mode below, or configure LLM_API_KEY on the server.")),N.default.createElement("div",{className:"panel"},N.default.createElement("strong",null,"Demo Mode"),N.default.createElement("p",{className:"meta"},"The original fixed scenario \u201CJunior Operations Associate \u2014 Launch Rescue\u201D. Deterministic, no AI involved \u2014 clearly labelled throughout."),N.default.createElement("button",{className:"btn ghost",disabled:t,onClick:()=>e({mode:"demo"})},"Start Demo Mode")),n&&N.default.createElement("div",{className:"alert error",role:"alert"},n),N.default.createElement("button",{className:"btn ghost",onClick:i},"View simulation history"))}function jb({briefing:e,onBegin:t,mode:n,context:i}){return N.default.createElement("div",{className:"card"},N.default.createElement("h2",null,"Scenario Briefing"),N.default.createElement("p",{className:"meta"},N.default.createElement("span",{className:"badge "+(n==="ai"?"ok":"warn")},n==="ai"?"AI SIMULATION \u2014 generated live by the Scenario Director":"DEMO MODE \u2014 fixed deterministic scenario")),N.default.createElement("div",{className:"panel"},N.default.createElement("div",{className:"meta"},e.company," \xB7 ",e.product),N.default.createElement("strong",null,e.role," \u2014 ",e.scenario),N.default.createElement("pre",{className:"briefing-text"},e.text),N.default.createElement("div",{className:"meta"},"\u2014 ",e.manager)),i&&N.default.createElement($b,{context:i}),N.default.createElement("button",{className:"btn primary",onClick:t},"Begin conversation"))}function $b({context:e}){return N.default.createElement("div",{className:"panel small scenario-context"},N.default.createElement("strong",null,"Scenario context"),N.default.createElement("p",{className:"meta"},e.company," (",e.industry,") \xB7 ",e.job_role," \xB7 difficulty: ",e.difficulty," \xB7 type: ",e.scenario_type),N.default.createElement("p",null,e.central_problem),N.default.createElement("ul",null,e.constraints.map((t,n)=>N.default.createElement("li",{key:n},t))),N.default.createElement("p",{className:"meta"},"Deadline: ",e.key_deadline),N.default.createElement("p",{className:"meta"},"Stakeholders: ",e.manager," (manager) \xB7 ",e.teammate," (teammate) \xB7 ",e.client," (client)"),N.default.createElement("p",{className:"meta"},"Final deliverable: ",e.final_deliverable))}function Ww({status:e,compact:t}){var i,s;if(!e)return N.default.createElement("div",{className:"panel small"},N.default.createElement("p",{className:"meta"},"Agent status unavailable."));let n=a=>a==="HEALTHY"?"ok":a==="FAILED"?"error":a==="CONFIGURED"?"warn":"";return N.default.createElement("div",{className:"panel small agent-activity","aria-live":"polite"},N.default.createElement("strong",null,"Agent activity"),N.default.createElement("p",{className:"meta"},"Model: ",(i=e.model)!=null?i:"none configured"," \xB7 evaluator: ",(s=e.evaluator_model)!=null?s:"\u2014"," \xB7 LLM ",e.llm_configured?"configured":"NOT CONFIGURED"),!t&&N.default.createElement("p",{className:"meta"},"Status legend: HEALTHY (last call ok) \xB7 CONFIGURED (no successful call yet) \xB7 FAILED \xB7 NOT CONFIGURED"),N.default.createElement("ul",{className:"agent-list"},Object.entries(e.agents).map(([a,r])=>N.default.createElement("li",{key:a},N.default.createElement("span",{className:"badge "+n(r.status)},r.status)," ",a,r.last_latency_ms!=null&&N.default.createElement("span",{className:"meta"}," \xB7 ",r.last_latency_ms," ms \xB7 retries ",r.last_retries),r.last_error&&N.default.createElement("div",{className:"meta bad-text"},r.last_error)))))}function tM({session:e,currentEvent:t,onReplied:n,onFinish:i,agents:s,onRetry:a,onBusy:r}){var h,g;let o=(h=e.total)!=null?h:e.events.length,[l,c]=(0,N.useState)(""),[f,p]=(0,N.useState)(!1),[u,d]=(0,N.useState)(null);if(!t)return N.default.createElement("div",{className:"card center"},N.default.createElement("h2",null,"Conversations complete"),N.default.createElement("p",null,"You answered all ",o," messages. Next: your recovery plan."),N.default.createElement("button",{className:"btn primary",onClick:i},"Continue to recovery plan"));let v=async()=>{if(!l.trim()){d("Write a reply before sending.");return}p(!0),d(null),r==null||r(!0);try{let y=await Gn.respond(e.id,t.id,l);c(""),n(y.session,y.next_event)}catch(y){d(y.message)}finally{p(!1),r==null||r(!1)}},S=!!(e.blueprint||e.mode==="ai"),m={};for(let y of(g=e.responses)!=null?g:[])m[y.event_id]=y.text;return N.default.createElement("div",{className:S?"chat-layout":"chat-layout single"},N.default.createElement("div",{className:"card chat-main"},N.default.createElement("div",{className:"progress",role:"progressbar"},"Message ",e.answered+1," of ",o,N.default.createElement("span",{className:"meter"},N.default.createElement("span",{style:{width:`${e.answered/Math.max(o,1)*100}%`}}))),e.events.slice(0,e.answered).map(y=>N.default.createElement(N.default.Fragment,{key:y.id},N.default.createElement("div",{className:"message other"},N.default.createElement("div",{className:"who"},y.speaker," ",N.default.createElement("span",{className:"meta"},"\xB7 ",y.channel)),N.default.createElement("p",null,y.text)),m[y.id]&&N.default.createElement("div",{className:"message self"},N.default.createElement("div",{className:"who"},"You ",N.default.createElement("span",{className:"meta"},"\xB7 reply")),N.default.createElement("p",null,m[y.id])))),N.default.createElement("div",{className:"message other active-msg"},N.default.createElement("div",{className:"who"},t.speaker," ",N.default.createElement("span",{className:"meta"},"\xB7 ",t.channel)),N.default.createElement("p",null,t.text)),f&&N.default.createElement("div",{className:"message other thinking","aria-live":"polite"},N.default.createElement("div",{className:"who"},t.speaker),N.default.createElement("p",{className:"meta"},e.mode==="ai"?"AI stakeholder is writing\u2026":"\u2026")),u&&N.default.createElement("div",{className:"alert error",role:"alert"},u),u&&e.mode==="ai"&&a&&N.default.createElement("button",{className:"btn",onClick:a,disabled:f},"Retry agent generation (your answer is kept)"),N.default.createElement("div",{className:"wo-composer"},N.default.createElement("div",{className:"wo-composer-head"},N.default.createElement("span",{className:"wo-mention-pill"},"@",t.speaker.split(" (")[0]),N.default.createElement("label",{className:"prompt",htmlFor:"reply"},t.prompt)),N.default.createElement("textarea",{id:"reply",value:l,onChange:y=>c(y.target.value),rows:3,placeholder:`Reply to ${t.speaker.split(" (")[0]}\u2026`,disabled:f}),N.default.createElement("div",{className:"wo-composer-foot"},N.default.createElement("span",{className:"meta"},"Be concrete about owners, timelines, and trade-offs."),N.default.createElement("button",{className:"btn primary",onClick:v,disabled:f},f?e.mode==="ai"?"Stakeholder responding\u2026":"Sending\u2026":"Send reply")))),S&&N.default.createElement("aside",{className:"chat-side"},e.blueprint&&N.default.createElement($b,{context:e.blueprint}),e.mode==="ai"&&N.default.createElement(Ww,{status:s,compact:!0})))}function eM({session:e,onSubmitted:t,onEvaluate:n,report:i}){var v;let[s,a]=(0,N.useState)((v=e.plan)!=null?v:Zw(e)),[r,o]=(0,N.useState)(null),[l,c]=(0,N.useState)(null),f=e.luxor_result,p=(S,m)=>{let h=s.tasks.map((g,y)=>y===S?{...g,...m}:g);a({...s,tasks:h})},u=async()=>{o("submit"),c(null);try{let S=await Gn.submitPlan(e.id,s);t(S.session,S.luxor_result)}catch(S){c(S.message)}finally{o(null)}},d=async()=>{o("eval"),c(null);try{await n()}catch(S){c(S.message)}finally{o(null)}};return N.default.createElement("div",{className:"card"},N.default.createElement("h2",null,e.mode==="ai"?"Action & Recovery Plan":"Launch Recovery Plan"),N.default.createElement("p",{className:"meta"},e.mode==="ai"&&e.blueprint?`Deliverable: ${e.blueprint.final_deliverable} \u2014 validated in the sandbox.`:"Structured plan \u2014 the sandbox will check owners, deadlines, priorities, dependencies and schedule consistency."),N.default.createElement("label",null,e.mode==="ai"?"Target completion / launch date":"Launch date"),N.default.createElement("input",{type:"date",value:s.launch_date,onChange:S=>a({...s,launch_date:S.target.value})}),s.tasks.map((S,m)=>N.default.createElement("fieldset",{className:"task",key:m},N.default.createElement("legend",null,"Task ",m+1),N.default.createElement("label",null,"What needs doing?"),N.default.createElement("input",{value:S.title,onChange:h=>p(m,{title:h.target.value}),placeholder:"e.g. Fix migration script (blocker)"}),N.default.createElement("div",{className:"grid2"},N.default.createElement("div",null,N.default.createElement("label",null,"Owner"),N.default.createElement("input",{value:S.owner,onChange:h=>p(m,{owner:h.target.value}),placeholder:"Who owns it?"})),N.default.createElement("div",null,N.default.createElement("label",null,"Deadline"),N.default.createElement("input",{type:"date",value:S.deadline,onChange:h=>p(m,{deadline:h.target.value})}))),N.default.createElement("label",null,"Priority"),N.default.createElement("select",{value:S.priority,onChange:h=>p(m,{priority:h.target.value})},N.default.createElement("option",{value:"high"},"high"),N.default.createElement("option",{value:"medium"},"medium"),N.default.createElement("option",{value:"low"},"low")),N.default.createElement("label",null,"Depends on (must finish before this task)"),s.tasks.filter(h=>h.title!==S.title).length===0&&N.default.createElement("p",{className:"meta"},"No other tasks to depend on yet."),s.tasks.map((h,g)=>h.title&&g!==m&&N.default.createElement("label",{className:"check",key:g},N.default.createElement("input",{type:"checkbox",checked:S.depends_on.includes(h.title),onChange:y=>{let x=y.target.checked?[...S.depends_on,h.title]:S.depends_on.filter(T=>T!==h.title);p(m,{depends_on:x})}})," ",h.title)))),N.default.createElement("button",{className:"btn ghost",onClick:()=>a({...s,tasks:[...s.tasks,qw()]})},"+ Add task"),s.tasks.length>1&&N.default.createElement("button",{className:"btn ghost",onClick:()=>a({...s,tasks:s.tasks.slice(0,-1)})},"\u2212 Remove last task"),N.default.createElement("label",{className:"check"},N.default.createElement("input",{type:"checkbox",checked:s.stakeholder_communication,onChange:S=>a({...s,stakeholder_communication:S.target.checked})}),"Plan includes briefing stakeholders (client, leadership)"),N.default.createElement("label",null,"Risk / contingency note"),N.default.createElement("textarea",{rows:2,value:s.risk_note,onChange:S=>a({...s,risk_note:S.target.value}),placeholder:"What's the fallback if the fix slips?"}),l&&N.default.createElement("div",{className:"alert error",role:"alert"},l),f?N.default.createElement(N.default.Fragment,null,N.default.createElement(Kw,{lux:f}),!i&&N.default.createElement("button",{className:"btn primary",onClick:d,disabled:r==="eval"},r==="eval"?e.mode==="ai"?"Evaluator Agent assessing\u2026":"Evaluating\u2026":"Get my performance report")):N.default.createElement("button",{className:"btn primary",onClick:u,disabled:r==="submit"},r==="submit"?"Validating in sandbox\u2026":"Submit plan \u2192 run sandbox validation"))}function Kw({lux:e}){let t=e.validation;return N.default.createElement("div",{className:"panel luxor","aria-live":"polite"},N.default.createElement("strong",null,"\u{1F9EA} Sandbox execution \u2014 ",e.status)," ",N.default.createElement("span",{className:"badge "+(e.execution.verified?"ok":"warn")},e.execution.verified?"Luxor Sandbox (live)":"LOCAL FALLBACK RUNNER \u2014 not the real Luxor service (no API key configured)"),N.default.createElement("p",{className:"mono"},"session: ",e.execution.session_id),N.default.createElement("p",{className:t.passed?"ok-text":"bad-text"},t.summary),t.findings.length>0?N.default.createElement("ul",{className:"findings"},t.findings.map((n,i)=>N.default.createElement("li",{key:i,className:n.severity},N.default.createElement("span",{className:"badge"},n.severity)," ",n.message))):N.default.createElement("p",{className:"meta"},"No findings \u2014 the plan passed all checks."))}function nM({report:e,onRestart:t,onHistory:n}){var i;return N.default.createElement("div",{className:"card"},N.default.createElement("h2",null,"Performance Report"),N.default.createElement("p",{className:"meta"},Uo(e)?e.overall!=null?`Overall ${e.overall.toFixed(1)} / 5`:"Overall: not enough assessed dimensions":`Overall ${e.overall.toFixed(1)} / 5`," \u2014 simulation exercise only"),Uo(e)&&e.overall_summary&&N.default.createElement("p",null,e.overall_summary),Uo(e)?e.dimensions.map(s=>N.default.createElement(Qw,{key:s.dimension,d:s})):e.dimensions.map(s=>N.default.createElement(Jw,{key:s.dimension,d:s})),N.default.createElement("h3",null,"Strengths"),N.default.createElement("ul",null,e.strengths.map(s=>N.default.createElement("li",{key:s},s))),!Uo(e)&&((i=e.stretch_opportunities)!=null&&i.length)?N.default.createElement(N.default.Fragment,null,N.default.createElement("h3",null,"Stretch opportunities"),N.default.createElement("ul",null,e.stretch_opportunities.map(s=>N.default.createElement("li",{key:s},s)))):null,N.default.createElement("h3",null,"Areas for improvement"),N.default.createElement("ul",null,e.areas_for_improvement.map(s=>N.default.createElement("li",{key:s},s))),!Uo(e)&&e.improvement_note?N.default.createElement("p",{className:"note"},e.improvement_note):null,N.default.createElement("h3",null,"Recommended next challenge"),N.default.createElement("p",null,e.recommended_next_challenge),N.default.createElement("div",{className:"panel small"},N.default.createElement("strong",null,"Plan validation (separate from skill scores):")," ",e.plan_validation.passed?"passed":"failed"," \u2014 ",e.plan_validation.summary,!e.plan_validation.verified&&N.default.createElement("span",{className:"meta"}," (local fallback sandbox, not the real Luxor service)")),N.default.createElement("div",{className:"alert disclaimer"},e.disclaimer),N.default.createElement("button",{className:"btn primary",onClick:t},"Start a new simulation")," ",N.default.createElement("button",{className:"btn ghost",onClick:n},"Compare with history"))}function iM({score:e}){let t=e!=null?e:0;return N.default.createElement("span",{className:"score","aria-label":e==null?"not assessed":`score ${e} out of 5`},[1,2,3,4,5].map(n=>N.default.createElement("span",{key:n,className:n<=t?"star on":"star"},"\u2605")))}function Jw({d:e}){return N.default.createElement("div",{className:"dim"},N.default.createElement("div",{className:"dim-head"},N.default.createElement("strong",null,e.dimension[0].toUpperCase()+e.dimension.slice(1)),N.default.createElement(iM,{score:e.score})),e.evidence.map((t,n)=>N.default.createElement("blockquote",{key:n},"\u201C",t.quote,"\u201D",N.default.createElement("footer",null,"\u2014 from ",t.source))),e.notes&&N.default.createElement("p",{className:"note"},e.notes))}function Qw({d:e}){return N.default.createElement("div",{className:"dim"},N.default.createElement("div",{className:"dim-head"},N.default.createElement("strong",null,e.dimension[0].toUpperCase()+e.dimension.slice(1)),e.assessed?N.default.createElement(iM,{score:e.score}):N.default.createElement("span",{className:"badge warn"},"Not assessed")),N.default.createElement("p",null,e.explanation),e.what_went_well&&N.default.createElement("p",{className:"note"},"\u2705 What went well: ",e.what_went_well),e.what_to_improve&&N.default.createElement("p",{className:"note"},"\u{1F4C8} To improve: ",e.what_to_improve),e.recommendation&&N.default.createElement("p",{className:"note"},"\u{1F3AF} Recommendation: ",e.recommendation))}function sM({onBack:e,onOpen:t}){let[n,i]=(0,N.useState)(null),[s,a]=(0,N.useState)(null);return(0,N.useEffect)(()=>{Gn.history().then(r=>i(r.sessions)).catch(r=>a(r.message))},[]),N.default.createElement("div",{className:"card"},N.default.createElement("h2",null,"Simulation History"),N.default.createElement("p",{className:"meta"},"Compare your previous attempts. Scores are simulation feedback only and do not predict real hiring success."),s&&N.default.createElement("div",{className:"alert error",role:"alert"},s),n?n.length===0?N.default.createElement("p",{className:"meta"},"No simulations yet."):N.default.createElement("table",{className:"history-table"},N.default.createElement("thead",null,N.default.createElement("tr",null,N.default.createElement("th",null,"When"),N.default.createElement("th",null,"Mode"),N.default.createElement("th",null,"Session"),N.default.createElement("th",null,"Overall"),N.default.createElement("th",null,"Ownership"),N.default.createElement("th",null,"Priorit."),N.default.createElement("th",null,"Comm."),N.default.createElement("th",null,"Collab."),N.default.createElement("th",null,"Adapt."),N.default.createElement("th",null))),N.default.createElement("tbody",null,n.map(r=>N.default.createElement("tr",{key:r.id},N.default.createElement("td",null,new Date(r.created_at*1e3).toLocaleString()),N.default.createElement("td",null,N.default.createElement("span",{className:"badge "+(r.mode==="ai"?"ok":"warn")},r.mode==="ai"?"AI":"DEMO")),N.default.createElement("td",{className:"mono"},r.id),N.default.createElement("td",null,r.overall!=null?r.overall.toFixed(1):"\u2014"),["ownership","prioritisation","communication","collaboration","adaptability"].map(o=>{var l;return N.default.createElement("td",{key:o},r.dimensions&&(l=r.dimensions[o])!=null?l:"\u2014")}),N.default.createElement("td",null,r.stage==="report"&&N.default.createElement("button",{className:"btn ghost",onClick:()=>t(r.id)},"Open report")))))):N.default.createElement("p",{className:"meta"},"Loading\u2026"),N.default.createElement("button",{className:"btn ghost",onClick:e},"Back"))}var N,qw,Yw,Zw,aM=bs(()=>{"use strict";N=Ur(ta());Jb();Gg();qw=()=>({title:"",owner:"",deadline:"",priority:"high",depends_on:[]}),Yw=()=>({launch_date:"2026-12-23",tasks:[{title:"Fix migration script (blocker)",owner:"Dev",deadline:"2026-12-18",priority:"high",depends_on:[]},{title:"Re-run QA on migration",owner:"Dev",deadline:"2026-12-20",priority:"high",depends_on:["Fix migration script (blocker)"]},{title:"Brief Halvorsen on status",owner:"Me",deadline:"2026-12-16",priority:"medium",depends_on:[]}],stakeholder_communication:!0,risk_note:""}),Zw=e=>e.mode==="ai"&&e.blueprint?{launch_date:"2026-12-23",tasks:[{title:e.blueprint.final_deliverable.slice(0,80)||"Resolve critical action item",owner:e.blueprint.teammate||"Me",deadline:"2026-12-20",priority:"high",depends_on:[]},{title:`Align stakeholders (${e.blueprint.manager} & ${e.blueprint.client})`,owner:"Me",deadline:"2026-12-21",priority:"medium",depends_on:[]}],stakeholder_communication:!0,risk_note:""}:Yw()});function jw(e){for(let t=e.length-1;t>=0;--t)if(e[t]>=65535)return!0;return!1}function $w(e){return ArrayBuffer.isView(e)&&!(e instanceof DataView)}function Ec(e){return document.createElementNS("http://www.w3.org/1999/xhtml",e)}function c1(){let e=Ec("canvas");return e.style.display="block",e}function Y0(...e){let t="THREE."+e.shift();Jo?Jo("log",t,...e):console.log(t,...e)}function u1(e){let t=e[0];if(typeof t=="string"&&t.startsWith("TSL:")){let n=e[1];n&&n.isStackTrace?e[0]+=" "+n.getLocation():e[1]='Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.'}return e}function Pt(...e){e=u1(e);let t="THREE."+e.shift();if(Jo)Jo("warn",t,...e);else{let n=e[0];n&&n.isStackTrace?console.warn(n.getError(t)):console.warn(t,...e)}}function Bt(...e){e=u1(e);let t="THREE."+e.shift();if(Jo)Jo("error",t,...e);else{let n=e[0];n&&n.isStackTrace?console.error(n.getError(t)):console.error(t,...e)}}function xc(...e){let t=e.join(" ");t in rM||(rM[t]=!0,Pt(...e))}function h1(e,t,n){return new Promise(function(i,s){function a(){switch(e.clientWaitSync(t,e.SYNC_FLUSH_COMMANDS_BIT,0)){case e.WAIT_FAILED:s();break;case e.TIMEOUT_EXPIRED:setTimeout(a,n);break;default:i()}}setTimeout(a,n)})}function Yc(){let e=Math.random()*4294967295|0,t=Math.random()*4294967295|0,n=Math.random()*4294967295|0,i=Math.random()*4294967295|0;return(Cn[e&255]+Cn[e>>8&255]+Cn[e>>16&255]+Cn[e>>24&255]+"-"+Cn[t&255]+Cn[t>>8&255]+"-"+Cn[t>>16&15|64]+Cn[t>>24&255]+"-"+Cn[n&63|128]+Cn[n>>8&255]+"-"+Cn[n>>16&255]+Cn[n>>24&255]+Cn[i&255]+Cn[i>>8&255]+Cn[i>>16&255]+Cn[i>>24&255]).toLowerCase()}function ae(e,t,n){return Math.max(t,Math.min(n,e))}function tC(e,t){return(e%t+t)%t}function Yg(e,t,n){return(1-n)*e+n*t}function d1(e){return Math.pow(2,Math.floor(Math.log(e)/Math.LN2))}function Z0(e){switch(e.constructor){case Uint32Array:return 4294967295;case Uint16Array:return 65535;case Uint8Array:case Uint8ClampedArray:return 255;case Int32Array:return 2147483647;case Int16Array:return 32767;case Int8Array:return 127;default:return}}function eC(e,t){if(t.constructor===Float32Array)return e;let n=Z0(t);if(n===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.max(e/n,-1)}function nC(e,t){if(t.constructor===Float32Array)return e;let n=Z0(t);if(n===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.round(e*n)}function iC(){let e={enabled:!0,workingColorSpace:bc,spaces:{},convert:function(s,a,r){return this.enabled===!1||a===r||!a||!r||(this.spaces[a].transfer===de&&(s.r=Ws(s.r),s.g=Ws(s.g),s.b=Ws(s.b)),this.spaces[a].primaries!==this.spaces[r].primaries&&(s.applyMatrix3(this.spaces[a].toXYZ),s.applyMatrix3(this.spaces[r].fromXYZ)),this.spaces[r].transfer===de&&(s.r=Yo(s.r),s.g=Yo(s.g),s.b=Yo(s.b))),s},workingToColorSpace:function(s,a){return this.convert(s,this.workingColorSpace,a)},colorSpaceToWorking:function(s,a){return this.convert(s,a,this.workingColorSpace)},getPrimaries:function(s){return this.spaces[s].primaries},getTransfer:function(s){return s===Qs?Mc:this.spaces[s].transfer},getToneMappingMode:function(s){return this.spaces[s].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(s,a=this.workingColorSpace){return s.fromArray(this.spaces[a].luminanceCoefficients)},define:function(s){Object.assign(this.spaces,s)},_getMatrix:function(s,a,r){return s.copy(this.spaces[r].fromXYZ).multiply(this.spaces[a].toXYZ)},_getDrawingBufferColorSpace:function(s){return this.spaces[s].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(s=this.workingColorSpace){return this.spaces[s].workingColorSpaceConfig.unpackColorSpace}},t=[.64,.33,.3,.6,.15,.06],n=[.2126,.7152,.0722],i=[.3127,.329];return e.define({[bc]:{primaries:t,whitePoint:i,transfer:Mc,toXYZ:lM,fromXYZ:cM,luminanceCoefficients:n,workingColorSpaceConfig:{unpackColorSpace:pi},outputColorSpaceConfig:{drawingBufferColorSpace:pi}},[pi]:{primaries:t,whitePoint:i,transfer:de,toXYZ:lM,fromXYZ:cM,luminanceCoefficients:n,outputColorSpaceConfig:{drawingBufferColorSpace:pi}}}),e}function Ws(e){return e<.04045?e*.0773993808:Math.pow(e*.9478672986+.0521327014,2.4)}function Yo(e){return e<.0031308?e*12.92:1.055*Math.pow(e,.41666)-.055}function Jg(e){return typeof HTMLImageElement!="undefined"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement!="undefined"&&e instanceof HTMLCanvasElement||typeof ImageBitmap!="undefined"&&e instanceof ImageBitmap?Sf.getDataURL(e):e.data?{data:Array.from(e.data),width:e.width,height:e.height,type:e.data.constructor.name}:(Pt("Texture: Unable to serialize Texture."),{})}function $g(e,t,n){return n<0&&(n+=1),n>1&&(n-=1),n<1/6?e+(t-e)*6*n:n<1/2?t:n<2/3?e+(t-e)*6*(2/3-n):e}function o0(e,t,n,i,s){for(let a=0,r=e.length-3;a<=r;a+=3){Mr.fromArray(e,a);let o=s.x*Math.abs(Mr.x)+s.y*Math.abs(Mr.y)+s.z*Math.abs(Mr.z),l=t.dot(Mr),c=n.dot(Mr),f=i.dot(Mr);if(Math.max(-Math.max(l,c,f),Math.min(l,c,f))>o)return!1}return!0}function yC(e,t,n,i,s,a,r,o){let l;if(t.side===Wn?l=i.intersectTriangle(r,a,s,!0,o):l=i.intersectTriangle(s,a,r,t.side===qa,o),l===null)return null;nf.copy(o),nf.applyMatrix4(e.matrixWorld);let c=n.ray.origin.distanceTo(nf);return c<n.near||c>n.far?null:{distance:c,point:nf.clone(),object:e}}function sf(e,t,n,i,s,a,r,o,l,c){e.getVertexPosition(o,jh),e.getVertexPosition(l,$h),e.getVertexPosition(c,tf);let f=yC(e,t,n,i,jh,$h,tf,xM);if(f){let p=new G;Fa.getBarycoord(xM,jh,$h,tf,p),s&&(f.uv=Fa.getInterpolatedAttribute(s,o,l,c,p,new Qt)),a&&(f.uv1=Fa.getInterpolatedAttribute(a,o,l,c,p,new Qt)),r&&(f.normal=Fa.getInterpolatedAttribute(r,o,l,c,p,new G),f.normal.dot(i.direction)>0&&f.normal.multiplyScalar(-1));let u={a:o,b:l,c,normal:new G,materialIndex:0};Fa.getNormal(jh,$h,tf,u.normal),f.face=u,f.barycoord=p}return f}function Lr(e){let t={};for(let n in e){t[n]={};for(let i in e[n]){let s=e[n][i];if(bM(s))s.isRenderTargetTexture?(Pt("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),t[n][i]=null):t[n][i]=s.clone();else if(Array.isArray(s))if(bM(s[0])){let a=[];for(let r=0,o=s.length;r<o;r++)a[r]=s[r].clone();t[n][i]=a}else t[n][i]=s.slice();else t[n][i]=s}}return t}function Ln(e){let t={};for(let n=0;n<e.length;n++){let i=Lr(e[n]);for(let s in i)t[s]=i[s]}return t}function bM(e){return e&&(e.isColor||e.isMatrix3||e.isMatrix4||e.isVector2||e.isVector3||e.isVector4||e.isTexture||e.isQuaternion)}function SC(e){let t=[];for(let n=0;n<e.length;n++)t.push(e[n].clone());return t}function K0(e){let t=e.getRenderTarget();return t===null?e.outputColorSpace:t.isXRRenderTarget===!0?t.texture.colorSpace:se.workingColorSpace}function Xo(e,t){return!e||e.constructor===t?e:typeof t.BYTES_PER_ELEMENT=="number"?new t(e):Array.prototype.slice.call(e)}function rf(e){return e!==void 0&&e.inTangents!==void 0&&e.outTangents!==void 0}function g1(e,t,n,i,s){let a=1-e;return a*a*a*t+3*a*a*e*n+3*a*e*e*i+e*e*e*s}function EC(e,t,n,i,s){let a=1-e;return 3*a*a*(n-t)+6*a*e*(i-n)+3*e*e*(s-i)}function TC(e,t,n,i,s){let a=(e-t)/(s-t);for(let r=0;r<8;r++){let o=g1(a,t,n,i,s)-e;if(Math.abs(o)<1e-10)break;let l=EC(a,t,n,i,s);if(Math.abs(l)<1e-10)break;a=Math.max(0,Math.min(1,a-o/l))}return a}function MM(e,t){for(let n=0,i=e.length;n!==i;n+=2)e[n]+=t}function EM(e,t){for(let n=0,i=e.length;n!==i;n+=2)e[n]*=t}function NM(e,t){return e.distance-t.distance}function x0(e,t,n,i){let s=!0;if(e.layers.test(t.layers)&&e.raycast(t,n)===!1&&(s=!1),s===!0&&i===!0){let a=e.children;for(let r=0,o=a.length;r<o;r++)x0(a[r],t,n,!0)}}function j0(e,t,n,i){let s=OC(i);switch(n){case H0:return e*t;case V0:return e*t/s.components*s.byteLength;case Kf:return e*t/s.components*s.byteLength;case Ya:return e*t*2/s.components*s.byteLength;case Jf:return e*t*2/s.components*s.byteLength;case G0:return e*t*3/s.components*s.byteLength;case Yi:return e*t*4/s.components*s.byteLength;case Qf:return e*t*4/s.components*s.byteLength;case Gc:case Vc:return Math.floor((e+3)/4)*Math.floor((t+3)/4)*8;case kc:case Xc:return Math.floor((e+3)/4)*Math.floor((t+3)/4)*16;case $f:case ed:return Math.max(e,16)*Math.max(t,8)/4;case jf:case td:return Math.max(e,8)*Math.max(t,8)/2;case nd:case id:case ad:case rd:return Math.floor((e+3)/4)*Math.floor((t+3)/4)*8;case sd:case Wc:case od:return Math.floor((e+3)/4)*Math.floor((t+3)/4)*16;case ld:return Math.floor((e+3)/4)*Math.floor((t+3)/4)*16;case cd:return Math.floor((e+4)/5)*Math.floor((t+3)/4)*16;case ud:return Math.floor((e+4)/5)*Math.floor((t+4)/5)*16;case hd:return Math.floor((e+5)/6)*Math.floor((t+4)/5)*16;case fd:return Math.floor((e+5)/6)*Math.floor((t+5)/6)*16;case dd:return Math.floor((e+7)/8)*Math.floor((t+4)/5)*16;case pd:return Math.floor((e+7)/8)*Math.floor((t+5)/6)*16;case md:return Math.floor((e+7)/8)*Math.floor((t+7)/8)*16;case gd:return Math.floor((e+9)/10)*Math.floor((t+4)/5)*16;case _d:return Math.floor((e+9)/10)*Math.floor((t+5)/6)*16;case vd:return Math.floor((e+9)/10)*Math.floor((t+7)/8)*16;case yd:return Math.floor((e+9)/10)*Math.floor((t+9)/10)*16;case xd:return Math.floor((e+11)/12)*Math.floor((t+9)/10)*16;case Sd:return Math.floor((e+11)/12)*Math.floor((t+11)/12)*16;case bd:case Md:case Ed:return Math.ceil(e/4)*Math.ceil(t/4)*16;case Td:case Ad:return Math.ceil(e/4)*Math.ceil(t/4)*8;case qc:case wd:return Math.ceil(e/4)*Math.ceil(t/4)*16}throw new Error(`Unable to determine texture byte length for ${n} format.`)}function OC(e){switch(e){case ti:case P0:return{byteLength:1,components:1};case cl:case F0:case qi:return{byteLength:2,components:1};case Yf:case Zf:return{byteLength:2,components:4};case Xi:case qf:case Wi:return{byteLength:4,components:1};case B0:case z0:return{byteLength:4,components:3}}throw new Error(`THREE.TextureUtils: Unknown texture type ${e}.`)}var DM,b0,LM,Bc,Vf,rl,qa,Wn,_s,Cr,ol,M0,E0,T0,UM,Rr,OM,IM,PM,FM,BM,zM,HM,GM,A0,w0,VM,kM,XM,WM,qM,YM,ZM,KM,JM,hf,ff,df,Zo,pf,mf,gf,_f,C0,QM,jM,vs,R0,N0,D0,zc,L0,U0,O0,I0,Nr,ll,kf,Xf,Ar,hs,vf,hn,$M,Hc,kn,Wf,Ks,ti,P0,F0,cl,qf,Xi,Wi,qi,Yf,Zf,Dr,B0,z0,H0,G0,Yi,qs,Js,V0,Kf,Ya,Jf,Qf,Gc,Vc,kc,Xc,jf,$f,td,ed,nd,id,sd,ad,rd,Wc,od,ld,cd,ud,hd,fd,dd,pd,md,gd,_d,vd,yd,xd,Sd,bd,Md,Ed,Td,Ad,qc,wd,Sc,yf,cf,p0,m0,g0,_0,t1,Cd,e1,Qs,pi,bc,Mc,de,uf,n1,i1,s1,a1,k0,r1,o1,X0,W0,l1,q0,Ni,Ko,rM,Jo,f1,ds,Cn,qg,xf,$0,Qt,ps,t_,G,Zg,oM,e_,zt,Kg,lM,cM,se,Oo,Sf,sC,Qo,aC,Qg,Xn,n_,Be,bf,gi,Tc,Mf,Gf,Oe,Io,zi,rC,oC,La,Vh,fi,uM,hM,Ys,jo,lC,fM,Po,Hs,kh,gc,cC,uC,dM,pM,mM,gM,hC,Fo,jg,Nn,Vn,fC,$o,p1,Ua,Xh,te,Rn,Ac,Hi,Gs,t0,Vs,Bo,zo,_M,e0,n0,i0,s0,a0,r0,Fa,Ba,ks,Gi,Wh,Ho,Go,Vo,Oa,Ia,br,_c,qh,Yh,Mr,Je,Zh,dC,fs,wc,Cc,We,pC,vc,l0,tl,mC,Ri,c0,ko,di,yc,un,ki,u0,gC,_C,Vi,vC,za,Xs,h0,Kh,Jh,Rc,el,vM,Er,Qh,yM,jh,$h,tf,f0,ef,xM,nf,kt,Ef,Tr,xC,af,Ha,SM,Tf,Nc,nl,Zs,Dc,Lc,tn,Dn,Ga,ms,il,m1,bC,MC,gs,Af,Va,wf,Cf,ka,Rf,Nf,Df,Lf,_i,Xa,Uf,Of,If,Uc,Wa,Pf,Ff,_1,Bf,Oc,Ic,d0,TM,AM,zf,of,lf,us,Pc,Pa,wM,CM,mi,wr,v0,sl,Wo,qo,al,Hf,J0,AC,Q0,wC,CC,RC,NC,DC,LC,UC,y0,Ue,GD,RM,Fc,i_,S0,s_=bs(()=>{DM=0,b0=1,LM=2,Bc=1,Vf=2,rl=3,qa=0,Wn=1,_s=2,Cr=0,ol=1,M0=2,E0=3,T0=4,UM=5,Rr=100,OM=101,IM=102,PM=103,FM=104,BM=200,zM=201,HM=202,GM=203,A0=204,w0=205,VM=206,kM=207,XM=208,WM=209,qM=210,YM=211,ZM=212,KM=213,JM=214,hf=0,ff=1,df=2,Zo=3,pf=4,mf=5,gf=6,_f=7,C0=0,QM=1,jM=2,vs=0,R0=1,N0=2,D0=3,zc=4,L0=5,U0=6,O0=7,I0=300,Nr=301,ll=302,kf=303,Xf=304,Ar=1e3,hs=1001,vf=1002,hn=1003,$M=1004,Hc=1005,kn=1006,Wf=1007,Ks=1008,ti=1009,P0=1010,F0=1011,cl=1012,qf=1013,Xi=1014,Wi=1015,qi=1016,Yf=1017,Zf=1018,Dr=1020,B0=35902,z0=35899,H0=1021,G0=1022,Yi=1023,qs=1026,Js=1027,V0=1028,Kf=1029,Ya=1030,Jf=1031,Qf=1033,Gc=33776,Vc=33777,kc=33778,Xc=33779,jf=35840,$f=35841,td=35842,ed=35843,nd=36196,id=37492,sd=37496,ad=37488,rd=37489,Wc=37490,od=37491,ld=37808,cd=37809,ud=37810,hd=37811,fd=37812,dd=37813,pd=37814,md=37815,gd=37816,_d=37817,vd=37818,yd=37819,xd=37820,Sd=37821,bd=36492,Md=36494,Ed=36495,Td=36283,Ad=36284,qc=36285,wd=36286,Sc=2300,yf=2301,cf=2302,p0=2303,m0=2400,g0=2401,_0=2402,t1=3200,Cd=0,e1=1,Qs="",pi="srgb",bc="srgb-linear",Mc="linear",de="srgb",uf=7680,n1=519,i1=512,s1=513,a1=514,k0=515,r1=516,o1=517,X0=518,W0=519,l1=35044,q0="300 es",Ni=2e3,Ko=2001;rM={},Jo=null;f1={[hf]:hf,[df]:gf,[pf]:pf,[Zo]:mf,[ff]:ff,[gf]:df,[_f]:_f,[mf]:Zo},ds=class{addEventListener(t,n){this._listeners===void 0&&(this._listeners={});let i=this._listeners;i[t]===void 0&&(i[t]=[]),i[t].indexOf(n)===-1&&i[t].push(n)}hasEventListener(t,n){let i=this._listeners;return i===void 0?!1:i[t]!==void 0&&i[t].indexOf(n)!==-1}removeEventListener(t,n){let i=this._listeners;if(i===void 0)return;let s=i[t];if(s!==void 0){let a=s.indexOf(n);a!==-1&&s.splice(a,1)}}dispatchEvent(t){let n=this._listeners;if(n===void 0)return;let i=n[t.type];if(i!==void 0){t.target=this;let s=i.slice(0);for(let a=0,r=s.length;a<r;a++)s[a].call(this,t);t.target=null}}},Cn=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],qg=Math.PI/180,xf=180/Math.PI;$0=class $0{constructor(t=0,n=0){this.x=t,this.y=n}get width(){return this.x}set width(t){this.x=t}get height(){return this.y}set height(t){this.y=t}set(t,n){return this.x=t,this.y=n,this}setScalar(t){return this.x=t,this.y=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setComponent(t,n){switch(t){case 0:this.x=n;break;case 1:this.y=n;break;default:throw new Error("THREE.Vector2: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;default:throw new Error("THREE.Vector2: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y)}copy(t){return this.x=t.x,this.y=t.y,this}add(t){return this.x+=t.x,this.y+=t.y,this}addScalar(t){return this.x+=t,this.y+=t,this}addVectors(t,n){return this.x=t.x+n.x,this.y=t.y+n.y,this}addScaledVector(t,n){return this.x+=t.x*n,this.y+=t.y*n,this}sub(t){return this.x-=t.x,this.y-=t.y,this}subScalar(t){return this.x-=t,this.y-=t,this}subVectors(t,n){return this.x=t.x-n.x,this.y=t.y-n.y,this}multiply(t){return this.x*=t.x,this.y*=t.y,this}multiplyScalar(t){return this.x*=t,this.y*=t,this}divide(t){return this.x/=t.x,this.y/=t.y,this}divideScalar(t){return this.multiplyScalar(1/t)}applyMatrix3(t){let n=this.x,i=this.y,s=t.elements;return this.x=s[0]*n+s[3]*i+s[6],this.y=s[1]*n+s[4]*i+s[7],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this}clamp(t,n){return this.x=ae(this.x,t.x,n.x),this.y=ae(this.y,t.y,n.y),this}clampScalar(t,n){return this.x=ae(this.x,t,n),this.y=ae(this.y,t,n),this}clampLength(t,n){let i=this.length();return this.divideScalar(i||1).multiplyScalar(ae(i,t,n))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(t){return this.x*t.x+this.y*t.y}cross(t){return this.x*t.y-this.y*t.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(t){let n=Math.sqrt(this.lengthSq()*t.lengthSq());if(n===0)return Math.PI/2;let i=this.dot(t)/n;return Math.acos(ae(i,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let n=this.x-t.x,i=this.y-t.y;return n*n+i*i}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,n){return this.x+=(t.x-this.x)*n,this.y+=(t.y-this.y)*n,this}lerpVectors(t,n,i){return this.x=t.x+(n.x-t.x)*i,this.y=t.y+(n.y-t.y)*i,this}equals(t){return t.x===this.x&&t.y===this.y}fromArray(t,n=0){return this.x=t[n],this.y=t[n+1],this}toArray(t=[],n=0){return t[n]=this.x,t[n+1]=this.y,t}fromBufferAttribute(t,n){return this.x=t.getX(n),this.y=t.getY(n),this}rotateAround(t,n){let i=Math.cos(n),s=Math.sin(n),a=this.x-t.x,r=this.y-t.y;return this.x=a*i-r*s+t.x,this.y=a*s+r*i+t.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}};$0.prototype.isVector2=!0;Qt=$0,ps=class{constructor(t=0,n=0,i=0,s=1){this.isQuaternion=!0,this._x=t,this._y=n,this._z=i,this._w=s}static slerpFlat(t,n,i,s,a,r,o){let l=i[s+0],c=i[s+1],f=i[s+2],p=i[s+3],u=a[r+0],d=a[r+1],v=a[r+2],S=a[r+3];if(p!==S||l!==u||c!==d||f!==v){let m=l*u+c*d+f*v+p*S;m<0&&(u=-u,d=-d,v=-v,S=-S,m=-m);let h=1-o;if(m<.9995){let g=Math.acos(m),y=Math.sin(g);h=Math.sin(h*g)/y,o=Math.sin(o*g)/y,l=l*h+u*o,c=c*h+d*o,f=f*h+v*o,p=p*h+S*o}else{l=l*h+u*o,c=c*h+d*o,f=f*h+v*o,p=p*h+S*o;let g=1/Math.sqrt(l*l+c*c+f*f+p*p);l*=g,c*=g,f*=g,p*=g}}t[n]=l,t[n+1]=c,t[n+2]=f,t[n+3]=p}static multiplyQuaternionsFlat(t,n,i,s,a,r){let o=i[s],l=i[s+1],c=i[s+2],f=i[s+3],p=a[r],u=a[r+1],d=a[r+2],v=a[r+3];return t[n]=o*v+f*p+l*d-c*u,t[n+1]=l*v+f*u+c*p-o*d,t[n+2]=c*v+f*d+o*u-l*p,t[n+3]=f*v-o*p-l*u-c*d,t}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get w(){return this._w}set w(t){this._w=t,this._onChangeCallback()}set(t,n,i,s){return this._x=t,this._y=n,this._z=i,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(t){return this._x=t.x,this._y=t.y,this._z=t.z,this._w=t.w,this._onChangeCallback(),this}setFromEuler(t,n=!0){let i=t._x,s=t._y,a=t._z,r=t._order,o=Math.cos,l=Math.sin,c=o(i/2),f=o(s/2),p=o(a/2),u=l(i/2),d=l(s/2),v=l(a/2);switch(r){case"XYZ":this._x=u*f*p+c*d*v,this._y=c*d*p-u*f*v,this._z=c*f*v+u*d*p,this._w=c*f*p-u*d*v;break;case"YXZ":this._x=u*f*p+c*d*v,this._y=c*d*p-u*f*v,this._z=c*f*v-u*d*p,this._w=c*f*p+u*d*v;break;case"ZXY":this._x=u*f*p-c*d*v,this._y=c*d*p+u*f*v,this._z=c*f*v+u*d*p,this._w=c*f*p-u*d*v;break;case"ZYX":this._x=u*f*p-c*d*v,this._y=c*d*p+u*f*v,this._z=c*f*v-u*d*p,this._w=c*f*p+u*d*v;break;case"YZX":this._x=u*f*p+c*d*v,this._y=c*d*p+u*f*v,this._z=c*f*v-u*d*p,this._w=c*f*p-u*d*v;break;case"XZY":this._x=u*f*p-c*d*v,this._y=c*d*p-u*f*v,this._z=c*f*v+u*d*p,this._w=c*f*p+u*d*v;break;default:Pt("Quaternion: .setFromEuler() encountered an unknown order: "+r)}return n===!0&&this._onChangeCallback(),this}setFromAxisAngle(t,n){let i=n/2,s=Math.sin(i);return this._x=t.x*s,this._y=t.y*s,this._z=t.z*s,this._w=Math.cos(i),this._onChangeCallback(),this}setFromRotationMatrix(t){let n=t.elements,i=n[0],s=n[4],a=n[8],r=n[1],o=n[5],l=n[9],c=n[2],f=n[6],p=n[10],u=i+o+p;if(u>0){let d=.5/Math.sqrt(u+1);this._w=.25/d,this._x=(f-l)*d,this._y=(a-c)*d,this._z=(r-s)*d}else if(i>o&&i>p){let d=2*Math.sqrt(1+i-o-p);this._w=(f-l)/d,this._x=.25*d,this._y=(s+r)/d,this._z=(a+c)/d}else if(o>p){let d=2*Math.sqrt(1+o-i-p);this._w=(a-c)/d,this._x=(s+r)/d,this._y=.25*d,this._z=(l+f)/d}else{let d=2*Math.sqrt(1+p-i-o);this._w=(r-s)/d,this._x=(a+c)/d,this._y=(l+f)/d,this._z=.25*d}return this._onChangeCallback(),this}setFromUnitVectors(t,n){let i=t.dot(n)+1;return i<1e-8?(i=0,Math.abs(t.x)>Math.abs(t.z)?(this._x=-t.y,this._y=t.x,this._z=0,this._w=i):(this._x=0,this._y=-t.z,this._z=t.y,this._w=i)):(this._x=t.y*n.z-t.z*n.y,this._y=t.z*n.x-t.x*n.z,this._z=t.x*n.y-t.y*n.x,this._w=i),this.normalize()}angleTo(t){return 2*Math.acos(Math.abs(ae(this.dot(t),-1,1)))}rotateTowards(t,n){let i=this.angleTo(t);if(i===0)return this;let s=Math.min(1,n/i);return this.slerp(t,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(t){return this._x*t._x+this._y*t._y+this._z*t._z+this._w*t._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let t=this.length();return t===0?(this._x=0,this._y=0,this._z=0,this._w=1):(t=1/t,this._x=this._x*t,this._y=this._y*t,this._z=this._z*t,this._w=this._w*t),this._onChangeCallback(),this}multiply(t){return this.multiplyQuaternions(this,t)}premultiply(t){return this.multiplyQuaternions(t,this)}multiplyQuaternions(t,n){let i=t._x,s=t._y,a=t._z,r=t._w,o=n._x,l=n._y,c=n._z,f=n._w;return this._x=i*f+r*o+s*c-a*l,this._y=s*f+r*l+a*o-i*c,this._z=a*f+r*c+i*l-s*o,this._w=r*f-i*o-s*l-a*c,this._onChangeCallback(),this}slerp(t,n){let i=t._x,s=t._y,a=t._z,r=t._w,o=this.dot(t);o<0&&(i=-i,s=-s,a=-a,r=-r,o=-o);let l=1-n;if(o<.9995){let c=Math.acos(o),f=Math.sin(c);l=Math.sin(l*c)/f,n=Math.sin(n*c)/f,this._x=this._x*l+i*n,this._y=this._y*l+s*n,this._z=this._z*l+a*n,this._w=this._w*l+r*n,this._onChangeCallback()}else this._x=this._x*l+i*n,this._y=this._y*l+s*n,this._z=this._z*l+a*n,this._w=this._w*l+r*n,this.normalize();return this}slerpQuaternions(t,n,i){return this.copy(t).slerp(n,i)}random(){let t=2*Math.PI*Math.random(),n=2*Math.PI*Math.random(),i=Math.random(),s=Math.sqrt(1-i),a=Math.sqrt(i);return this.set(s*Math.sin(t),s*Math.cos(t),a*Math.sin(n),a*Math.cos(n))}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._w===this._w}fromArray(t,n=0){return this._x=t[n],this._y=t[n+1],this._z=t[n+2],this._w=t[n+3],this._onChangeCallback(),this}toArray(t=[],n=0){return t[n]=this._x,t[n+1]=this._y,t[n+2]=this._z,t[n+3]=this._w,t}fromBufferAttribute(t,n){return this._x=t.getX(n),this._y=t.getY(n),this._z=t.getZ(n),this._w=t.getW(n),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},t_=class t_{constructor(t=0,n=0,i=0){this.x=t,this.y=n,this.z=i}set(t,n,i){return i===void 0&&(i=this.z),this.x=t,this.y=n,this.z=i,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setComponent(t,n){switch(t){case 0:this.x=n;break;case 1:this.y=n;break;case 2:this.z=n;break;default:throw new Error("THREE.Vector3: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("THREE.Vector3: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this}addVectors(t,n){return this.x=t.x+n.x,this.y=t.y+n.y,this.z=t.z+n.z,this}addScaledVector(t,n){return this.x+=t.x*n,this.y+=t.y*n,this.z+=t.z*n,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this}subVectors(t,n){return this.x=t.x-n.x,this.y=t.y-n.y,this.z=t.z-n.z,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this}multiplyVectors(t,n){return this.x=t.x*n.x,this.y=t.y*n.y,this.z=t.z*n.z,this}applyEuler(t){return this.applyQuaternion(oM.setFromEuler(t))}applyAxisAngle(t,n){return this.applyQuaternion(oM.setFromAxisAngle(t,n))}applyMatrix3(t){let n=this.x,i=this.y,s=this.z,a=t.elements;return this.x=a[0]*n+a[3]*i+a[6]*s,this.y=a[1]*n+a[4]*i+a[7]*s,this.z=a[2]*n+a[5]*i+a[8]*s,this}applyNormalMatrix(t){return this.applyMatrix3(t).normalize()}applyMatrix4(t){let n=this.x,i=this.y,s=this.z,a=t.elements,r=1/(a[3]*n+a[7]*i+a[11]*s+a[15]);return this.x=(a[0]*n+a[4]*i+a[8]*s+a[12])*r,this.y=(a[1]*n+a[5]*i+a[9]*s+a[13])*r,this.z=(a[2]*n+a[6]*i+a[10]*s+a[14])*r,this}applyQuaternion(t){let n=this.x,i=this.y,s=this.z,a=t.x,r=t.y,o=t.z,l=t.w,c=2*(r*s-o*i),f=2*(o*n-a*s),p=2*(a*i-r*n);return this.x=n+l*c+r*p-o*f,this.y=i+l*f+o*c-a*p,this.z=s+l*p+a*f-r*c,this}project(t){return this.applyMatrix4(t.matrixWorldInverse).applyMatrix4(t.projectionMatrix)}unproject(t){return this.applyMatrix4(t.projectionMatrixInverse).applyMatrix4(t.matrixWorld)}transformDirection(t){let n=this.x,i=this.y,s=this.z,a=t.elements;return this.x=a[0]*n+a[4]*i+a[8]*s,this.y=a[1]*n+a[5]*i+a[9]*s,this.z=a[2]*n+a[6]*i+a[10]*s,this.normalize()}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this}divideScalar(t){return this.multiplyScalar(1/t)}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this}clamp(t,n){return this.x=ae(this.x,t.x,n.x),this.y=ae(this.y,t.y,n.y),this.z=ae(this.z,t.z,n.z),this}clampScalar(t,n){return this.x=ae(this.x,t,n),this.y=ae(this.y,t,n),this.z=ae(this.z,t,n),this}clampLength(t,n){let i=this.length();return this.divideScalar(i||1).multiplyScalar(ae(i,t,n))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,n){return this.x+=(t.x-this.x)*n,this.y+=(t.y-this.y)*n,this.z+=(t.z-this.z)*n,this}lerpVectors(t,n,i){return this.x=t.x+(n.x-t.x)*i,this.y=t.y+(n.y-t.y)*i,this.z=t.z+(n.z-t.z)*i,this}cross(t){return this.crossVectors(this,t)}crossVectors(t,n){let i=t.x,s=t.y,a=t.z,r=n.x,o=n.y,l=n.z;return this.x=s*l-a*o,this.y=a*r-i*l,this.z=i*o-s*r,this}projectOnVector(t){let n=t.lengthSq();if(n===0)return this.set(0,0,0);let i=t.dot(this)/n;return this.copy(t).multiplyScalar(i)}projectOnPlane(t){return Zg.copy(this).projectOnVector(t),this.sub(Zg)}reflect(t){return this.sub(Zg.copy(t).multiplyScalar(2*this.dot(t)))}angleTo(t){let n=Math.sqrt(this.lengthSq()*t.lengthSq());if(n===0)return Math.PI/2;let i=this.dot(t)/n;return Math.acos(ae(i,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let n=this.x-t.x,i=this.y-t.y,s=this.z-t.z;return n*n+i*i+s*s}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)+Math.abs(this.z-t.z)}setFromSpherical(t){return this.setFromSphericalCoords(t.radius,t.phi,t.theta)}setFromSphericalCoords(t,n,i){let s=Math.sin(n)*t;return this.x=s*Math.sin(i),this.y=Math.cos(n)*t,this.z=s*Math.cos(i),this}setFromCylindrical(t){return this.setFromCylindricalCoords(t.radius,t.theta,t.y)}setFromCylindricalCoords(t,n,i){return this.x=t*Math.sin(n),this.y=i,this.z=t*Math.cos(n),this}setFromMatrixPosition(t){let n=t.elements;return this.x=n[12],this.y=n[13],this.z=n[14],this}setFromMatrixScale(t){let n=this.setFromMatrixColumn(t,0).length(),i=this.setFromMatrixColumn(t,1).length(),s=this.setFromMatrixColumn(t,2).length();return this.x=n,this.y=i,this.z=s,this}setFromMatrixColumn(t,n){return this.fromArray(t.elements,n*4)}setFromMatrix3Column(t,n){return this.fromArray(t.elements,n*3)}setFromEuler(t){return this.x=t._x,this.y=t._y,this.z=t._z,this}setFromColor(t){return this.x=t.r,this.y=t.g,this.z=t.b,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z}fromArray(t,n=0){return this.x=t[n],this.y=t[n+1],this.z=t[n+2],this}toArray(t=[],n=0){return t[n]=this.x,t[n+1]=this.y,t[n+2]=this.z,t}fromBufferAttribute(t,n){return this.x=t.getX(n),this.y=t.getY(n),this.z=t.getZ(n),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let t=Math.random()*Math.PI*2,n=Math.random()*2-1,i=Math.sqrt(1-n*n);return this.x=i*Math.cos(t),this.y=n,this.z=i*Math.sin(t),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}};t_.prototype.isVector3=!0;G=t_,Zg=new G,oM=new ps,e_=class e_{constructor(t,n,i,s,a,r,o,l,c){this.elements=[1,0,0,0,1,0,0,0,1],t!==void 0&&this.set(t,n,i,s,a,r,o,l,c)}set(t,n,i,s,a,r,o,l,c){let f=this.elements;return f[0]=t,f[1]=s,f[2]=o,f[3]=n,f[4]=a,f[5]=l,f[6]=i,f[7]=r,f[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(t){let n=this.elements,i=t.elements;return n[0]=i[0],n[1]=i[1],n[2]=i[2],n[3]=i[3],n[4]=i[4],n[5]=i[5],n[6]=i[6],n[7]=i[7],n[8]=i[8],this}extractBasis(t,n,i){return t.setFromMatrix3Column(this,0),n.setFromMatrix3Column(this,1),i.setFromMatrix3Column(this,2),this}setFromMatrix4(t){let n=t.elements;return this.set(n[0],n[4],n[8],n[1],n[5],n[9],n[2],n[6],n[10]),this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,n){let i=t.elements,s=n.elements,a=this.elements,r=i[0],o=i[3],l=i[6],c=i[1],f=i[4],p=i[7],u=i[2],d=i[5],v=i[8],S=s[0],m=s[3],h=s[6],g=s[1],y=s[4],x=s[7],T=s[2],A=s[5],_=s[8];return a[0]=r*S+o*g+l*T,a[3]=r*m+o*y+l*A,a[6]=r*h+o*x+l*_,a[1]=c*S+f*g+p*T,a[4]=c*m+f*y+p*A,a[7]=c*h+f*x+p*_,a[2]=u*S+d*g+v*T,a[5]=u*m+d*y+v*A,a[8]=u*h+d*x+v*_,this}multiplyScalar(t){let n=this.elements;return n[0]*=t,n[3]*=t,n[6]*=t,n[1]*=t,n[4]*=t,n[7]*=t,n[2]*=t,n[5]*=t,n[8]*=t,this}determinant(){let t=this.elements,n=t[0],i=t[1],s=t[2],a=t[3],r=t[4],o=t[5],l=t[6],c=t[7],f=t[8];return n*r*f-n*o*c-i*a*f+i*o*l+s*a*c-s*r*l}invert(){let t=this.elements,n=t[0],i=t[1],s=t[2],a=t[3],r=t[4],o=t[5],l=t[6],c=t[7],f=t[8],p=f*r-o*c,u=o*l-f*a,d=c*a-r*l,v=n*p+i*u+s*d;if(v===0)return this.set(0,0,0,0,0,0,0,0,0);let S=1/v;return t[0]=p*S,t[1]=(s*c-f*i)*S,t[2]=(o*i-s*r)*S,t[3]=u*S,t[4]=(f*n-s*l)*S,t[5]=(s*a-o*n)*S,t[6]=d*S,t[7]=(i*l-c*n)*S,t[8]=(r*n-i*a)*S,this}transpose(){let t,n=this.elements;return t=n[1],n[1]=n[3],n[3]=t,t=n[2],n[2]=n[6],n[6]=t,t=n[5],n[5]=n[7],n[7]=t,this}getNormalMatrix(t){return this.setFromMatrix4(t).invert().transpose()}transposeIntoArray(t){let n=this.elements;return t[0]=n[0],t[1]=n[3],t[2]=n[6],t[3]=n[1],t[4]=n[4],t[5]=n[7],t[6]=n[2],t[7]=n[5],t[8]=n[8],this}setUvTransform(t,n,i,s,a,r,o){let l=Math.cos(a),c=Math.sin(a);return this.set(i*l,i*c,-i*(l*r+c*o)+r+t,-s*c,s*l,-s*(-c*r+l*o)+o+n,0,0,1),this}scale(t,n){return xc("Matrix3: .scale() is deprecated. Use .makeScale() instead."),this.premultiply(Kg.makeScale(t,n)),this}rotate(t){return xc("Matrix3: .rotate() is deprecated. Use .makeRotation() instead."),this.premultiply(Kg.makeRotation(-t)),this}translate(t,n){return xc("Matrix3: .translate() is deprecated. Use .makeTranslation() instead."),this.premultiply(Kg.makeTranslation(t,n)),this}makeTranslation(t,n){return t.isVector2?this.set(1,0,t.x,0,1,t.y,0,0,1):this.set(1,0,t,0,1,n,0,0,1),this}makeRotation(t){let n=Math.cos(t),i=Math.sin(t);return this.set(n,-i,0,i,n,0,0,0,1),this}makeScale(t,n){return this.set(t,0,0,0,n,0,0,0,1),this}equals(t){let n=this.elements,i=t.elements;for(let s=0;s<9;s++)if(n[s]!==i[s])return!1;return!0}fromArray(t,n=0){for(let i=0;i<9;i++)this.elements[i]=t[i+n];return this}toArray(t=[],n=0){let i=this.elements;return t[n]=i[0],t[n+1]=i[1],t[n+2]=i[2],t[n+3]=i[3],t[n+4]=i[4],t[n+5]=i[5],t[n+6]=i[6],t[n+7]=i[7],t[n+8]=i[8],t}clone(){return new this.constructor().fromArray(this.elements)}};e_.prototype.isMatrix3=!0;zt=e_,Kg=new zt,lM=new zt().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),cM=new zt().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);se=iC();Sf=class{static getDataURL(t,n="image/png"){if(/^data:/i.test(t.src)||typeof HTMLCanvasElement=="undefined")return t.src;let i;if(t instanceof HTMLCanvasElement)i=t;else{Oo===void 0&&(Oo=Ec("canvas")),Oo.width=t.width,Oo.height=t.height;let s=Oo.getContext("2d");t instanceof ImageData?s.putImageData(t,0,0):s.drawImage(t,0,0,t.width,t.height),i=Oo}return i.toDataURL(n)}static sRGBToLinear(t){if(typeof HTMLImageElement!="undefined"&&t instanceof HTMLImageElement||typeof HTMLCanvasElement!="undefined"&&t instanceof HTMLCanvasElement||typeof ImageBitmap!="undefined"&&t instanceof ImageBitmap){let n=Ec("canvas");n.width=t.width,n.height=t.height;let i=n.getContext("2d");i.drawImage(t,0,0,t.width,t.height);let s=i.getImageData(0,0,t.width,t.height),a=s.data;for(let r=0;r<a.length;r++)a[r]=Ws(a[r]/255)*255;return i.putImageData(s,0,0),n}else if(t.data){let n=t.data.slice(0);for(let i=0;i<n.length;i++)n instanceof Uint8Array||n instanceof Uint8ClampedArray?n[i]=Math.floor(Ws(n[i]/255)*255):n[i]=Ws(n[i]);return{data:n,width:t.width,height:t.height}}else return Pt("ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),t}},sC=0,Qo=class{constructor(t=null){this.isTextureSource=!0,Object.defineProperty(this,"id",{value:sC++}),this.uuid=Yc(),this.data=t,this.dataReady=!0,this.version=0}getSize(t){let n=this.data;return typeof HTMLVideoElement!="undefined"&&n instanceof HTMLVideoElement?t.set(n.videoWidth,n.videoHeight,0):typeof VideoFrame!="undefined"&&n instanceof VideoFrame?t.set(n.displayWidth,n.displayHeight,0):n!==null?t.set(n.width||0,n.height||0,n.depth||0):t.set(0,0,0),t}set needsUpdate(t){t===!0&&this.version++}toJSON(t){let n=t===void 0||typeof t=="string";if(!n&&t.images[this.uuid]!==void 0)return t.images[this.uuid];let i={uuid:this.uuid,url:""},s=this.data;if(s!==null){let a;if(Array.isArray(s)){a=[];for(let r=0,o=s.length;r<o;r++)s[r].isDataTexture?a.push(Jg(s[r].image)):a.push(Jg(s[r]))}else a=Jg(s);i.url=a}return n||(t.images[this.uuid]=i),i}};aC=0,Qg=new G,Xn=class e extends ds{constructor(t=e.DEFAULT_IMAGE,n=e.DEFAULT_MAPPING,i=hs,s=hs,a=kn,r=Ks,o=Yi,l=ti,c=e.DEFAULT_ANISOTROPY,f=Qs){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:aC++}),this.uuid=Yc(),this.name="",this.source=new Qo(t),this.mipmaps=[],this.mapping=n,this.channel=0,this.wrapS=i,this.wrapT=s,this.magFilter=a,this.minFilter=r,this.anisotropy=c,this.format=o,this.internalFormat=null,this.type=l,this.offset=new Qt(0,0),this.repeat=new Qt(1,1),this.center=new Qt(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new zt,this.generateMipmaps=!0,this.mipmapsAutoUpdate=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=f,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(t&&t.depth&&t.depth>1),this.pmremVersion=0,this.isPMREMTexture=!1,this.normalized=!1}get width(){return this.source.getSize(Qg).x}get height(){return this.source.getSize(Qg).y}get depth(){return this.source.getSize(Qg).z}get image(){return this.source.data}set image(t){this.source.data=t}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(t,n){this.updateRanges.push({start:t,count:n})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(t){return this.name=t.name,this.source=t.source,this.mipmaps=t.mipmaps.slice(0),this.mapping=t.mapping,this.channel=t.channel,this.wrapS=t.wrapS,this.wrapT=t.wrapT,this.magFilter=t.magFilter,this.minFilter=t.minFilter,this.anisotropy=t.anisotropy,this.format=t.format,this.internalFormat=t.internalFormat,this.type=t.type,this.normalized=t.normalized,this.offset.copy(t.offset),this.repeat.copy(t.repeat),this.center.copy(t.center),this.rotation=t.rotation,this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrix.copy(t.matrix),this.generateMipmaps=t.generateMipmaps,this.mipmapsAutoUpdate=t.mipmapsAutoUpdate,this.premultiplyAlpha=t.premultiplyAlpha,this.flipY=t.flipY,this.unpackAlignment=t.unpackAlignment,this.colorSpace=t.colorSpace,this.renderTarget=t.renderTarget,this.isRenderTargetTexture=t.isRenderTargetTexture,this.isPMREMTexture=t.isPMREMTexture,this.isArrayTexture=t.isArrayTexture,this.userData=JSON.parse(JSON.stringify(t.userData)),this.needsUpdate=!0,this}setValues(t){for(let n in t){let i=t[n];if(i===void 0){Pt(`Texture.setValues(): parameter '${n}' has value of undefined.`);continue}let s=this[n];if(s===void 0){Pt(`Texture.setValues(): property '${n}' does not exist.`);continue}s&&i&&s.isVector2&&i.isVector2||s&&i&&s.isVector3&&i.isVector3||s&&i&&s.isMatrix3&&i.isMatrix3?s.copy(i):this[n]=i}}toJSON(t){let n=t===void 0||typeof t=="string";if(!n&&t.textures[this.uuid]!==void 0)return t.textures[this.uuid];let i={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(t).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,mipmapsAutoUpdate:this.mipmapsAutoUpdate,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(i.userData=this.userData),n||(t.textures[this.uuid]=i),i}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(t){if(this.mapping!==I0)return t;if(t.applyMatrix3(this.matrix),t.x<0||t.x>1)switch(this.wrapS){case Ar:t.x=t.x-Math.floor(t.x);break;case hs:t.x=t.x<0?0:1;break;case vf:Math.abs(Math.floor(t.x)%2)===1?t.x=Math.ceil(t.x)-t.x:t.x=t.x-Math.floor(t.x);break}if(t.y<0||t.y>1)switch(this.wrapT){case Ar:t.y=t.y-Math.floor(t.y);break;case hs:t.y=t.y<0?0:1;break;case vf:Math.abs(Math.floor(t.y)%2)===1?t.y=Math.ceil(t.y)-t.y:t.y=t.y-Math.floor(t.y);break}return this.flipY&&(t.y=1-t.y),t}set needsUpdate(t){t===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(t){t===!0&&this.pmremVersion++}};Xn.DEFAULT_IMAGE=null;Xn.DEFAULT_MAPPING=I0;Xn.DEFAULT_ANISOTROPY=1;n_=class n_{constructor(t=0,n=0,i=0,s=1){this.x=t,this.y=n,this.z=i,this.w=s}get width(){return this.z}set width(t){this.z=t}get height(){return this.w}set height(t){this.w=t}set(t,n,i,s){return this.x=t,this.y=n,this.z=i,this.w=s,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this.w=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setW(t){return this.w=t,this}setComponent(t,n){switch(t){case 0:this.x=n;break;case 1:this.y=n;break;case 2:this.z=n;break;case 3:this.w=n;break;default:throw new Error("THREE.Vector4: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("THREE.Vector4: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this.w=t.w!==void 0?t.w:1,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this.w+=t.w,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this.w+=t,this}addVectors(t,n){return this.x=t.x+n.x,this.y=t.y+n.y,this.z=t.z+n.z,this.w=t.w+n.w,this}addScaledVector(t,n){return this.x+=t.x*n,this.y+=t.y*n,this.z+=t.z*n,this.w+=t.w*n,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this.w-=t.w,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this.w-=t,this}subVectors(t,n){return this.x=t.x-n.x,this.y=t.y-n.y,this.z=t.z-n.z,this.w=t.w-n.w,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this.w*=t.w,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this.w*=t,this}applyMatrix4(t){let n=this.x,i=this.y,s=this.z,a=this.w,r=t.elements;return this.x=r[0]*n+r[4]*i+r[8]*s+r[12]*a,this.y=r[1]*n+r[5]*i+r[9]*s+r[13]*a,this.z=r[2]*n+r[6]*i+r[10]*s+r[14]*a,this.w=r[3]*n+r[7]*i+r[11]*s+r[15]*a,this}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this.w/=t.w,this}divideScalar(t){return this.multiplyScalar(1/t)}setAxisAngleFromQuaternion(t){this.w=2*Math.acos(t.w);let n=Math.sqrt(1-t.w*t.w);return n<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=t.x/n,this.y=t.y/n,this.z=t.z/n),this}setAxisAngleFromRotationMatrix(t){let n,i,s,a,l=t.elements,c=l[0],f=l[4],p=l[8],u=l[1],d=l[5],v=l[9],S=l[2],m=l[6],h=l[10];if(Math.abs(f-u)<.01&&Math.abs(p-S)<.01&&Math.abs(v-m)<.01){if(Math.abs(f+u)<.1&&Math.abs(p+S)<.1&&Math.abs(v+m)<.1&&Math.abs(c+d+h-3)<.1)return this.set(1,0,0,0),this;n=Math.PI;let y=(c+1)/2,x=(d+1)/2,T=(h+1)/2,A=(f+u)/4,_=(p+S)/4,E=(v+m)/4;return y>x&&y>T?y<.01?(i=0,s=.707106781,a=.707106781):(i=Math.sqrt(y),s=A/i,a=_/i):x>T?x<.01?(i=.707106781,s=0,a=.707106781):(s=Math.sqrt(x),i=A/s,a=E/s):T<.01?(i=.707106781,s=.707106781,a=0):(a=Math.sqrt(T),i=_/a,s=E/a),this.set(i,s,a,n),this}let g=Math.sqrt((m-v)*(m-v)+(p-S)*(p-S)+(u-f)*(u-f));return Math.abs(g)<.001&&(g=1),this.x=(m-v)/g,this.y=(p-S)/g,this.z=(u-f)/g,this.w=Math.acos((c+d+h-1)/2),this}setFromMatrixPosition(t){let n=t.elements;return this.x=n[12],this.y=n[13],this.z=n[14],this.w=n[15],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this.w=Math.min(this.w,t.w),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this.w=Math.max(this.w,t.w),this}clamp(t,n){return this.x=ae(this.x,t.x,n.x),this.y=ae(this.y,t.y,n.y),this.z=ae(this.z,t.z,n.z),this.w=ae(this.w,t.w,n.w),this}clampScalar(t,n){return this.x=ae(this.x,t,n),this.y=ae(this.y,t,n),this.z=ae(this.z,t,n),this.w=ae(this.w,t,n),this}clampLength(t,n){let i=this.length();return this.divideScalar(i||1).multiplyScalar(ae(i,t,n))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z+this.w*t.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,n){return this.x+=(t.x-this.x)*n,this.y+=(t.y-this.y)*n,this.z+=(t.z-this.z)*n,this.w+=(t.w-this.w)*n,this}lerpVectors(t,n,i){return this.x=t.x+(n.x-t.x)*i,this.y=t.y+(n.y-t.y)*i,this.z=t.z+(n.z-t.z)*i,this.w=t.w+(n.w-t.w)*i,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z&&t.w===this.w}fromArray(t,n=0){return this.x=t[n],this.y=t[n+1],this.z=t[n+2],this.w=t[n+3],this}toArray(t=[],n=0){return t[n]=this.x,t[n+1]=this.y,t[n+2]=this.z,t[n+3]=this.w,t}fromBufferAttribute(t,n){return this.x=t.getX(n),this.y=t.getY(n),this.z=t.getZ(n),this.w=t.getW(n),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}};n_.prototype.isVector4=!0;Be=n_,bf=class extends ds{constructor(t=1,n=1,i={}){super(),i=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:kn,depthBuffer:!0,stencilBuffer:!1,resolveColorBuffer:!0,resolveDepthBuffer:!0,resolveStencilBuffer:!0,storeMultisampledColorBuffer:!0,storeMultisampledDepthBuffer:!0,storeMultisampledStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1,useArrayDepthTexture:!1},i),this.isRenderTarget=!0,this.width=t,this.height=n,this.depth=i.depth,this.scissor=new Be(0,0,t,n),this.scissorTest=!1,this.viewport=new Be(0,0,t,n),this.textures=[];let s=i.count;for(let a=0;a<s;a++)this.textures[a]=new Xn({width:t,height:n,depth:i.depth}),this.textures[a].isRenderTargetTexture=!0,this.textures[a].renderTarget=this;this._setTextureOptions(i),this.depthBuffer=i.depthBuffer,this.stencilBuffer=i.stencilBuffer,this.resolveColorBuffer=i.resolveColorBuffer,this.resolveDepthBuffer=i.resolveDepthBuffer,this.resolveStencilBuffer=i.resolveStencilBuffer,this.storeMultisampledColorBuffer=i.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=i.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=i.storeMultisampledStencilBuffer,this._depthTexture=null,this.depthTexture=i.depthTexture,this.samples=i.samples,this.multiview=i.multiview,this.useArrayDepthTexture=i.useArrayDepthTexture}_setTextureOptions(t={}){let n={minFilter:kn,generateMipmaps:!1,flipY:!1,internalFormat:null};t.mapping!==void 0&&(n.mapping=t.mapping),t.wrapS!==void 0&&(n.wrapS=t.wrapS),t.wrapT!==void 0&&(n.wrapT=t.wrapT),t.wrapR!==void 0&&(n.wrapR=t.wrapR),t.magFilter!==void 0&&(n.magFilter=t.magFilter),t.minFilter!==void 0&&(n.minFilter=t.minFilter),t.format!==void 0&&(n.format=t.format),t.type!==void 0&&(n.type=t.type),t.anisotropy!==void 0&&(n.anisotropy=t.anisotropy),t.colorSpace!==void 0&&(n.colorSpace=t.colorSpace),t.flipY!==void 0&&(n.flipY=t.flipY),t.generateMipmaps!==void 0&&(n.generateMipmaps=t.generateMipmaps),t.mipmapsAutoUpdate!==void 0&&(n.mipmapsAutoUpdate=t.mipmapsAutoUpdate),t.internalFormat!==void 0&&(n.internalFormat=t.internalFormat);for(let i=0;i<this.textures.length;i++)this.textures[i].setValues(n)}get texture(){return this.textures[0]}set texture(t){this.textures[0]=t}set depthTexture(t){this._depthTexture!==null&&this._depthTexture.renderTarget===this&&(this._depthTexture.renderTarget=null),t!==null&&t.renderTarget===null&&(t.renderTarget=this),this._depthTexture=t}get depthTexture(){return this._depthTexture}setSize(t,n,i=1){if(this.width!==t||this.height!==n||this.depth!==i){this.width=t,this.height=n,this.depth=i;for(let s=0,a=this.textures.length;s<a;s++)this.textures[s].image.width=t,this.textures[s].image.height=n,this.textures[s].image.depth=i,this.textures[s].isData3DTexture!==!0&&(this.textures[s].isArrayTexture=this.textures[s].image.depth>1);this.dispose()}this.viewport.set(0,0,t,n),this.scissor.set(0,0,t,n)}clone(){return new this.constructor().copy(this)}copy(t){this.width=t.width,this.height=t.height,this.depth=t.depth,this.scissor.copy(t.scissor),this.scissorTest=t.scissorTest,this.viewport.copy(t.viewport),this.textures.length=0;for(let n=0,i=t.textures.length;n<i;n++){this.textures[n]=t.textures[n].clone(),this.textures[n].isRenderTargetTexture=!0,this.textures[n].renderTarget=this;let s=Object.assign({},t.textures[n].image);this.textures[n].source=new Qo(s)}if(this.depthBuffer=t.depthBuffer,this.stencilBuffer=t.stencilBuffer,this.resolveColorBuffer=t.resolveColorBuffer,this.resolveDepthBuffer=t.resolveDepthBuffer,this.resolveStencilBuffer=t.resolveStencilBuffer,this.storeMultisampledColorBuffer=t.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=t.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=t.storeMultisampledStencilBuffer,t.depthTexture!==null)if(t.depthTexture.renderTarget===t){let n=t.depthTexture.clone();n.renderTarget=null,this.depthTexture=n}else this.depthTexture=t.depthTexture;else this.depthTexture=null;return this.samples=t.samples,this.multiview=t.multiview,this.useArrayDepthTexture=t.useArrayDepthTexture,this}dispose(){this.dispatchEvent({type:"dispose"})}},gi=class extends bf{constructor(t=1,n=1,i={}){super(t,n,i),this.isWebGLRenderTarget=!0}},Tc=class extends Xn{constructor(t=null,n=1,i=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:t,width:n,height:i,depth:s},this.magFilter=hn,this.minFilter=hn,this.wrapR=hs,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}copy(t){return super.copy(t),this.wrapR=t.wrapR,this}addLayerUpdate(t){this.layerUpdates.add(t)}clearLayerUpdates(){this.layerUpdates.clear()}},Mf=class extends Xn{constructor(t=null,n=1,i=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:t,width:n,height:i,depth:s},this.magFilter=hn,this.minFilter=hn,this.wrapR=hs,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}copy(t){return super.copy(t),this.wrapR=t.wrapR,this}},Gf=class Gf{constructor(t,n,i,s,a,r,o,l,c,f,p,u,d,v,S,m){this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],t!==void 0&&this.set(t,n,i,s,a,r,o,l,c,f,p,u,d,v,S,m)}set(t,n,i,s,a,r,o,l,c,f,p,u,d,v,S,m){let h=this.elements;return h[0]=t,h[4]=n,h[8]=i,h[12]=s,h[1]=a,h[5]=r,h[9]=o,h[13]=l,h[2]=c,h[6]=f,h[10]=p,h[14]=u,h[3]=d,h[7]=v,h[11]=S,h[15]=m,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new Gf().fromArray(this.elements)}copy(t){let n=this.elements,i=t.elements;return n[0]=i[0],n[1]=i[1],n[2]=i[2],n[3]=i[3],n[4]=i[4],n[5]=i[5],n[6]=i[6],n[7]=i[7],n[8]=i[8],n[9]=i[9],n[10]=i[10],n[11]=i[11],n[12]=i[12],n[13]=i[13],n[14]=i[14],n[15]=i[15],this}copyPosition(t){let n=this.elements,i=t.elements;return n[12]=i[12],n[13]=i[13],n[14]=i[14],this}setFromMatrix3(t){let n=t.elements;return this.set(n[0],n[3],n[6],0,n[1],n[4],n[7],0,n[2],n[5],n[8],0,0,0,0,1),this}extractBasis(t,n,i){return this.determinantAffine()===0?(t.set(1,0,0),n.set(0,1,0),i.set(0,0,1),this):(t.setFromMatrixColumn(this,0),n.setFromMatrixColumn(this,1),i.setFromMatrixColumn(this,2),this)}makeBasis(t,n,i){return this.set(t.x,n.x,i.x,0,t.y,n.y,i.y,0,t.z,n.z,i.z,0,0,0,0,1),this}extractRotation(t){if(t.determinantAffine()===0)return this.identity();let n=this.elements,i=t.elements,s=1/Io.setFromMatrixColumn(t,0).length(),a=1/Io.setFromMatrixColumn(t,1).length(),r=1/Io.setFromMatrixColumn(t,2).length();return n[0]=i[0]*s,n[1]=i[1]*s,n[2]=i[2]*s,n[3]=0,n[4]=i[4]*a,n[5]=i[5]*a,n[6]=i[6]*a,n[7]=0,n[8]=i[8]*r,n[9]=i[9]*r,n[10]=i[10]*r,n[11]=0,n[12]=0,n[13]=0,n[14]=0,n[15]=1,this}makeRotationFromEuler(t){let n=this.elements,i=t.x,s=t.y,a=t.z,r=Math.cos(i),o=Math.sin(i),l=Math.cos(s),c=Math.sin(s),f=Math.cos(a),p=Math.sin(a);if(t.order==="XYZ"){let u=r*f,d=r*p,v=o*f,S=o*p;n[0]=l*f,n[4]=-l*p,n[8]=c,n[1]=d+v*c,n[5]=u-S*c,n[9]=-o*l,n[2]=S-u*c,n[6]=v+d*c,n[10]=r*l}else if(t.order==="YXZ"){let u=l*f,d=l*p,v=c*f,S=c*p;n[0]=u+S*o,n[4]=v*o-d,n[8]=r*c,n[1]=r*p,n[5]=r*f,n[9]=-o,n[2]=d*o-v,n[6]=S+u*o,n[10]=r*l}else if(t.order==="ZXY"){let u=l*f,d=l*p,v=c*f,S=c*p;n[0]=u-S*o,n[4]=-r*p,n[8]=v+d*o,n[1]=d+v*o,n[5]=r*f,n[9]=S-u*o,n[2]=-r*c,n[6]=o,n[10]=r*l}else if(t.order==="ZYX"){let u=r*f,d=r*p,v=o*f,S=o*p;n[0]=l*f,n[4]=v*c-d,n[8]=u*c+S,n[1]=l*p,n[5]=S*c+u,n[9]=d*c-v,n[2]=-c,n[6]=o*l,n[10]=r*l}else if(t.order==="YZX"){let u=r*l,d=r*c,v=o*l,S=o*c;n[0]=l*f,n[4]=S-u*p,n[8]=v*p+d,n[1]=p,n[5]=r*f,n[9]=-o*f,n[2]=-c*f,n[6]=d*p+v,n[10]=u-S*p}else if(t.order==="XZY"){let u=r*l,d=r*c,v=o*l,S=o*c;n[0]=l*f,n[4]=-p,n[8]=c*f,n[1]=u*p+S,n[5]=r*f,n[9]=d*p-v,n[2]=v*p-d,n[6]=o*f,n[10]=S*p+u}return n[3]=0,n[7]=0,n[11]=0,n[12]=0,n[13]=0,n[14]=0,n[15]=1,this}makeRotationFromQuaternion(t){return this.compose(rC,t,oC)}lookAt(t,n,i){let s=this.elements;return fi.subVectors(t,n),fi.lengthSq()===0&&(fi.z=1),fi.normalize(),La.crossVectors(i,fi),La.lengthSq()===0&&(Math.abs(i.z)===1?fi.x+=1e-4:fi.z+=1e-4,fi.normalize(),La.crossVectors(i,fi)),La.normalize(),Vh.crossVectors(fi,La),s[0]=La.x,s[4]=Vh.x,s[8]=fi.x,s[1]=La.y,s[5]=Vh.y,s[9]=fi.y,s[2]=La.z,s[6]=Vh.z,s[10]=fi.z,this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,n){let i=t.elements,s=n.elements,a=this.elements,r=i[0],o=i[4],l=i[8],c=i[12],f=i[1],p=i[5],u=i[9],d=i[13],v=i[2],S=i[6],m=i[10],h=i[14],g=i[3],y=i[7],x=i[11],T=i[15],A=s[0],_=s[4],E=s[8],R=s[12],C=s[1],U=s[5],P=s[9],k=s[13],L=s[2],H=s[6],Y=s[10],X=s[14],it=s[3],K=s[7],nt=s[11],$=s[15];return a[0]=r*A+o*C+l*L+c*it,a[4]=r*_+o*U+l*H+c*K,a[8]=r*E+o*P+l*Y+c*nt,a[12]=r*R+o*k+l*X+c*$,a[1]=f*A+p*C+u*L+d*it,a[5]=f*_+p*U+u*H+d*K,a[9]=f*E+p*P+u*Y+d*nt,a[13]=f*R+p*k+u*X+d*$,a[2]=v*A+S*C+m*L+h*it,a[6]=v*_+S*U+m*H+h*K,a[10]=v*E+S*P+m*Y+h*nt,a[14]=v*R+S*k+m*X+h*$,a[3]=g*A+y*C+x*L+T*it,a[7]=g*_+y*U+x*H+T*K,a[11]=g*E+y*P+x*Y+T*nt,a[15]=g*R+y*k+x*X+T*$,this}multiplyScalar(t){let n=this.elements;return n[0]*=t,n[4]*=t,n[8]*=t,n[12]*=t,n[1]*=t,n[5]*=t,n[9]*=t,n[13]*=t,n[2]*=t,n[6]*=t,n[10]*=t,n[14]*=t,n[3]*=t,n[7]*=t,n[11]*=t,n[15]*=t,this}determinant(){let t=this.elements,n=t[0],i=t[4],s=t[8],a=t[12],r=t[1],o=t[5],l=t[9],c=t[13],f=t[2],p=t[6],u=t[10],d=t[14],v=t[3],S=t[7],m=t[11],h=t[15],g=l*d-c*u,y=o*d-c*p,x=o*u-l*p,T=r*d-c*f,A=r*u-l*f,_=r*p-o*f;return n*(S*g-m*y+h*x)-i*(v*g-m*T+h*A)+s*(v*y-S*T+h*_)-a*(v*x-S*A+m*_)}determinantAffine(){let t=this.elements,n=t[0],i=t[4],s=t[8],a=t[1],r=t[5],o=t[9],l=t[2],c=t[6],f=t[10];return n*(r*f-o*c)-i*(a*f-o*l)+s*(a*c-r*l)}transpose(){let t=this.elements,n;return n=t[1],t[1]=t[4],t[4]=n,n=t[2],t[2]=t[8],t[8]=n,n=t[6],t[6]=t[9],t[9]=n,n=t[3],t[3]=t[12],t[12]=n,n=t[7],t[7]=t[13],t[13]=n,n=t[11],t[11]=t[14],t[14]=n,this}setPosition(t,n,i){let s=this.elements;return t.isVector3?(s[12]=t.x,s[13]=t.y,s[14]=t.z):(s[12]=t,s[13]=n,s[14]=i),this}invert(){let t=this.elements,n=t[0],i=t[1],s=t[2],a=t[3],r=t[4],o=t[5],l=t[6],c=t[7],f=t[8],p=t[9],u=t[10],d=t[11],v=t[12],S=t[13],m=t[14],h=t[15],g=n*o-i*r,y=n*l-s*r,x=n*c-a*r,T=i*l-s*o,A=i*c-a*o,_=s*c-a*l,E=f*S-p*v,R=f*m-u*v,C=f*h-d*v,U=p*m-u*S,P=p*h-d*S,k=u*h-d*m,L=g*k-y*P+x*U+T*C-A*R+_*E;if(L===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let H=1/L;return t[0]=(o*k-l*P+c*U)*H,t[1]=(s*P-i*k-a*U)*H,t[2]=(S*_-m*A+h*T)*H,t[3]=(u*A-p*_-d*T)*H,t[4]=(l*C-r*k-c*R)*H,t[5]=(n*k-s*C+a*R)*H,t[6]=(m*x-v*_-h*y)*H,t[7]=(f*_-u*x+d*y)*H,t[8]=(r*P-o*C+c*E)*H,t[9]=(i*C-n*P-a*E)*H,t[10]=(v*A-S*x+h*g)*H,t[11]=(p*x-f*A-d*g)*H,t[12]=(o*R-r*U-l*E)*H,t[13]=(n*U-i*R+s*E)*H,t[14]=(S*y-v*T-m*g)*H,t[15]=(f*T-p*y+u*g)*H,this}scale(t){let n=this.elements,i=t.x,s=t.y,a=t.z;return n[0]*=i,n[4]*=s,n[8]*=a,n[1]*=i,n[5]*=s,n[9]*=a,n[2]*=i,n[6]*=s,n[10]*=a,n[3]*=i,n[7]*=s,n[11]*=a,this}getMaxScaleOnAxis(){let t=this.elements,n=t[0]*t[0]+t[1]*t[1]+t[2]*t[2],i=t[4]*t[4]+t[5]*t[5]+t[6]*t[6],s=t[8]*t[8]+t[9]*t[9]+t[10]*t[10];return Math.sqrt(Math.max(n,i,s))}makeTranslation(t,n,i){return t.isVector3?this.set(1,0,0,t.x,0,1,0,t.y,0,0,1,t.z,0,0,0,1):this.set(1,0,0,t,0,1,0,n,0,0,1,i,0,0,0,1),this}makeRotationX(t){let n=Math.cos(t),i=Math.sin(t);return this.set(1,0,0,0,0,n,-i,0,0,i,n,0,0,0,0,1),this}makeRotationY(t){let n=Math.cos(t),i=Math.sin(t);return this.set(n,0,i,0,0,1,0,0,-i,0,n,0,0,0,0,1),this}makeRotationZ(t){let n=Math.cos(t),i=Math.sin(t);return this.set(n,-i,0,0,i,n,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(t,n){let i=Math.cos(n),s=Math.sin(n),a=1-i,r=t.x,o=t.y,l=t.z,c=a*r,f=a*o;return this.set(c*r+i,c*o-s*l,c*l+s*o,0,c*o+s*l,f*o+i,f*l-s*r,0,c*l-s*o,f*l+s*r,a*l*l+i,0,0,0,0,1),this}makeScale(t,n,i){return this.set(t,0,0,0,0,n,0,0,0,0,i,0,0,0,0,1),this}makeShear(t,n,i,s,a,r){return this.set(1,i,a,0,t,1,r,0,n,s,1,0,0,0,0,1),this}compose(t,n,i){let s=this.elements,a=n._x,r=n._y,o=n._z,l=n._w,c=a+a,f=r+r,p=o+o,u=a*c,d=a*f,v=a*p,S=r*f,m=r*p,h=o*p,g=l*c,y=l*f,x=l*p,T=i.x,A=i.y,_=i.z;return s[0]=(1-(S+h))*T,s[1]=(d+x)*T,s[2]=(v-y)*T,s[3]=0,s[4]=(d-x)*A,s[5]=(1-(u+h))*A,s[6]=(m+g)*A,s[7]=0,s[8]=(v+y)*_,s[9]=(m-g)*_,s[10]=(1-(u+S))*_,s[11]=0,s[12]=t.x,s[13]=t.y,s[14]=t.z,s[15]=1,this}decompose(t,n,i){let s=this.elements;t.x=s[12],t.y=s[13],t.z=s[14];let a=this.determinantAffine();if(a===0)return i.set(1,1,1),n.identity(),this;let r=Io.set(s[0],s[1],s[2]).length(),o=Io.set(s[4],s[5],s[6]).length(),l=Io.set(s[8],s[9],s[10]).length();a<0&&(r=-r),zi.copy(this);let c=1/r,f=1/o,p=1/l;return zi.elements[0]*=c,zi.elements[1]*=c,zi.elements[2]*=c,zi.elements[4]*=f,zi.elements[5]*=f,zi.elements[6]*=f,zi.elements[8]*=p,zi.elements[9]*=p,zi.elements[10]*=p,n.setFromRotationMatrix(zi),i.x=r,i.y=o,i.z=l,this}makePerspective(t,n,i,s,a,r,o=Ni,l=!1){let c=this.elements,f=2*a/(n-t),p=2*a/(i-s),u=(n+t)/(n-t),d=(i+s)/(i-s),v,S;if(l)v=a/(r-a),S=r*a/(r-a);else if(o===Ni)v=-(r+a)/(r-a),S=-2*r*a/(r-a);else if(o===Ko)v=-r/(r-a),S=-r*a/(r-a);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+o);return c[0]=f,c[4]=0,c[8]=u,c[12]=0,c[1]=0,c[5]=p,c[9]=d,c[13]=0,c[2]=0,c[6]=0,c[10]=v,c[14]=S,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(t,n,i,s,a,r,o=Ni,l=!1){let c=this.elements,f=2/(n-t),p=2/(i-s),u=-(n+t)/(n-t),d=-(i+s)/(i-s),v,S;if(l)v=1/(r-a),S=r/(r-a);else if(o===Ni)v=-2/(r-a),S=-(r+a)/(r-a);else if(o===Ko)v=-1/(r-a),S=-a/(r-a);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+o);return c[0]=f,c[4]=0,c[8]=0,c[12]=u,c[1]=0,c[5]=p,c[9]=0,c[13]=d,c[2]=0,c[6]=0,c[10]=v,c[14]=S,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(t){let n=this.elements,i=t.elements;for(let s=0;s<16;s++)if(n[s]!==i[s])return!1;return!0}fromArray(t,n=0){for(let i=0;i<16;i++)this.elements[i]=t[i+n];return this}toArray(t=[],n=0){let i=this.elements;return t[n]=i[0],t[n+1]=i[1],t[n+2]=i[2],t[n+3]=i[3],t[n+4]=i[4],t[n+5]=i[5],t[n+6]=i[6],t[n+7]=i[7],t[n+8]=i[8],t[n+9]=i[9],t[n+10]=i[10],t[n+11]=i[11],t[n+12]=i[12],t[n+13]=i[13],t[n+14]=i[14],t[n+15]=i[15],t}};Gf.prototype.isMatrix4=!0;Oe=Gf,Io=new G,zi=new Oe,rC=new G(0,0,0),oC=new G(1,1,1),La=new G,Vh=new G,fi=new G,uM=new Oe,hM=new ps,Ys=class e{constructor(t=0,n=0,i=0,s=e.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=n,this._z=i,this._order=s}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get order(){return this._order}set order(t){this._order=t,this._onChangeCallback()}set(t,n,i,s=this._order){return this._x=t,this._y=n,this._z=i,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(t){return this._x=t._x,this._y=t._y,this._z=t._z,this._order=t._order,this._onChangeCallback(),this}setFromRotationMatrix(t,n=this._order,i=!0){let s=t.elements,a=s[0],r=s[4],o=s[8],l=s[1],c=s[5],f=s[9],p=s[2],u=s[6],d=s[10];switch(n){case"XYZ":this._y=Math.asin(ae(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(-f,d),this._z=Math.atan2(-r,a)):(this._x=Math.atan2(u,c),this._z=0);break;case"YXZ":this._x=Math.asin(-ae(f,-1,1)),Math.abs(f)<.9999999?(this._y=Math.atan2(o,d),this._z=Math.atan2(l,c)):(this._y=Math.atan2(-p,a),this._z=0);break;case"ZXY":this._x=Math.asin(ae(u,-1,1)),Math.abs(u)<.9999999?(this._y=Math.atan2(-p,d),this._z=Math.atan2(-r,c)):(this._y=0,this._z=Math.atan2(l,a));break;case"ZYX":this._y=Math.asin(-ae(p,-1,1)),Math.abs(p)<.9999999?(this._x=Math.atan2(u,d),this._z=Math.atan2(l,a)):(this._x=0,this._z=Math.atan2(-r,c));break;case"YZX":this._z=Math.asin(ae(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-f,c),this._y=Math.atan2(-p,a)):(this._x=0,this._y=Math.atan2(o,d));break;case"XZY":this._z=Math.asin(-ae(r,-1,1)),Math.abs(r)<.9999999?(this._x=Math.atan2(u,c),this._y=Math.atan2(o,a)):(this._x=Math.atan2(-f,d),this._y=0);break;default:Pt("Euler: .setFromRotationMatrix() encountered an unknown order: "+n)}return this._order=n,i===!0&&this._onChangeCallback(),this}setFromQuaternion(t,n,i){return uM.makeRotationFromQuaternion(t),this.setFromRotationMatrix(uM,n,i)}setFromVector3(t,n=this._order){return this.set(t.x,t.y,t.z,n)}reorder(t){return hM.setFromEuler(this),this.setFromQuaternion(hM,t)}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._order===this._order}fromArray(t){return this._x=t[0],this._y=t[1],this._z=t[2],t[3]!==void 0&&(this._order=t[3]),this._onChangeCallback(),this}toArray(t=[],n=0){return t[n]=this._x,t[n+1]=this._y,t[n+2]=this._z,t[n+3]=this._order,t}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};Ys.DEFAULT_ORDER="XYZ";jo=class{constructor(){this.mask=1}set(t){this.mask=(1<<t|0)>>>0}enable(t){this.mask|=1<<t|0}enableAll(){this.mask=-1}toggle(t){this.mask^=1<<t|0}disable(t){this.mask&=~(1<<t|0)}disableAll(){this.mask=0}test(t){return(this.mask&t.mask)!==0}isEnabled(t){return(this.mask&(1<<t|0))!==0}},lC=0,fM=new G,Po=new ps,Hs=new Oe,kh=new G,gc=new G,cC=new G,uC=new ps,dM=new G(1,0,0),pM=new G(0,1,0),mM=new G(0,0,1),gM={type:"added"},hC={type:"removed"},Fo={type:"childadded",child:null},jg={type:"childremoved",child:null},Nn=class e extends ds{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:lC++}),this.uuid=Yc(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=e.DEFAULT_UP.clone();let t=new G,n=new Ys,i=new ps,s=new G(1,1,1);function a(){i.setFromEuler(n,!1)}function r(){n.setFromQuaternion(i,void 0,!1)}n._onChange(a),i._onChange(r),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:n},quaternion:{configurable:!0,enumerable:!0,value:i},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new Oe},normalMatrix:{value:new zt}}),this.matrix=new Oe,this.matrixWorld=new Oe,this.matrixAutoUpdate=e.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=e.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new jo,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(t){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(t),this.matrix.decompose(this.position,this.quaternion,this.scale),this.pivot!==null&&this.position.copy(this.pivot).applyMatrix4(this.matrix).sub(this.pivot)}applyQuaternion(t){return this.quaternion.premultiply(t),this}setRotationFromAxisAngle(t,n){this.quaternion.setFromAxisAngle(t,n)}setRotationFromEuler(t){this.quaternion.setFromEuler(t,!0)}setRotationFromMatrix(t){this.quaternion.setFromRotationMatrix(t)}setRotationFromQuaternion(t){this.quaternion.copy(t)}rotateOnAxis(t,n){return Po.setFromAxisAngle(t,n),this.quaternion.multiply(Po),this}rotateOnWorldAxis(t,n){return Po.setFromAxisAngle(t,n),this.quaternion.premultiply(Po),this}rotateX(t){return this.rotateOnAxis(dM,t)}rotateY(t){return this.rotateOnAxis(pM,t)}rotateZ(t){return this.rotateOnAxis(mM,t)}translateOnAxis(t,n){return fM.copy(t).applyQuaternion(this.quaternion),this.position.add(fM.multiplyScalar(n)),this}translateX(t){return this.translateOnAxis(dM,t)}translateY(t){return this.translateOnAxis(pM,t)}translateZ(t){return this.translateOnAxis(mM,t)}localToWorld(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(this.matrixWorld)}worldToLocal(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(Hs.copy(this.matrixWorld).invert())}lookAt(t,n,i){t.isVector3?kh.copy(t):kh.set(t,n,i);let s=this.parent;this.updateWorldMatrix(!0,!1),gc.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?Hs.lookAt(gc,kh,this.up):Hs.lookAt(kh,gc,this.up),this.quaternion.setFromRotationMatrix(Hs),s&&(Hs.extractRotation(s.matrixWorld),Po.setFromRotationMatrix(Hs),this.quaternion.premultiply(Po.invert()))}add(t){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.add(arguments[n]);return this}return t===this?(Bt("Object3D.add: object can't be added as a child of itself.",t),this):(t&&t.isObject3D?(t.removeFromParent(),t.parent=this,this.children.push(t),t.dispatchEvent(gM),Fo.child=t,this.dispatchEvent(Fo),Fo.child=null):Bt("Object3D.add: object not an instance of THREE.Object3D.",t),this)}remove(t){if(arguments.length>1){for(let i=0;i<arguments.length;i++)this.remove(arguments[i]);return this}let n=this.children.indexOf(t);return n!==-1&&(t.parent=null,this.children.splice(n,1),t.dispatchEvent(hC),jg.child=t,this.dispatchEvent(jg),jg.child=null),this}removeFromParent(){let t=this.parent;return t!==null&&t.remove(this),this}clear(){return this.remove(...this.children)}attach(t){return this.updateWorldMatrix(!0,!1),Hs.copy(this.matrixWorld).invert(),t.parent!==null&&(t.parent.updateWorldMatrix(!0,!1),Hs.multiply(t.parent.matrixWorld)),t.applyMatrix4(Hs),t.removeFromParent(),t.parent=this,this.children.push(t),t.updateWorldMatrix(!1,!0),t.dispatchEvent(gM),Fo.child=t,this.dispatchEvent(Fo),Fo.child=null,this}getObjectById(t){return this.getObjectByProperty("id",t)}getObjectByName(t){return this.getObjectByProperty("name",t)}getObjectByProperty(t,n){if(this[t]===n)return this;for(let i=0,s=this.children.length;i<s;i++){let r=this.children[i].getObjectByProperty(t,n);if(r!==void 0)return r}}getObjectsByProperty(t,n,i=[]){this[t]===n&&i.push(this);let s=this.children;for(let a=0,r=s.length;a<r;a++)s[a].getObjectsByProperty(t,n,i);return i}getWorldPosition(t){return this.updateWorldMatrix(!0,!1),t.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(gc,t,cC),t}getWorldScale(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(gc,uC,t),t}getWorldDirection(t){this.updateWorldMatrix(!0,!1);let n=this.matrixWorld.elements;return t.set(n[8],n[9],n[10]).normalize()}raycast(){}intersectsFrustum(){return!0}traverse(t){t(this);let n=this.children;for(let i=0,s=n.length;i<s;i++)n[i].traverse(t)}traverseVisible(t){if(this.visible===!1)return;t(this);let n=this.children;for(let i=0,s=n.length;i<s;i++)n[i].traverseVisible(t)}traverseAncestors(t){let n=this.parent;n!==null&&(t(n),n.traverseAncestors(t))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);let t=this.pivot;if(t!==null){let n=t.x,i=t.y,s=t.z,a=this.matrix.elements;a[12]+=n-a[0]*n-a[4]*i-a[8]*s,a[13]+=i-a[1]*n-a[5]*i-a[9]*s,a[14]+=s-a[2]*n-a[6]*i-a[10]*s}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(t){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||t)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,t=!0);let n=this.children;for(let i=0,s=n.length;i<s;i++)n[i].updateMatrixWorld(t)}updateWorldMatrix(t,n,i=!1){let s=this.parent;if(t===!0&&s!==null&&s.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||i)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,i=!0),n===!0){let a=this.children;for(let r=0,o=a.length;r<o;r++)a[r].updateWorldMatrix(!1,!0,i)}}toJSON(t){let n=t===void 0||typeof t=="string",i={};n&&(t={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},i.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});let s={};s.uuid=this.uuid,s.type=this.type,s.name=this.name,s.castShadow=this.castShadow,s.receiveShadow=this.receiveShadow,s.visible=this.visible,s.frustumCulled=this.frustumCulled,s.renderOrder=this.renderOrder,s.static=this.static,s.matrixAutoUpdate=this.matrixAutoUpdate,Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.pivot!==null&&(s.pivot=this.pivot.toArray()),this.morphTargetDictionary!==void 0&&(s.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(s.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isInstancedMesh&&(s.type="InstancedMesh",s.count=this.count,s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.geometryInfo=this._geometryInfo.map(o=>({...o,boundingBox:o.boundingBox?o.boundingBox.toJSON():void 0,boundingSphere:o.boundingSphere?o.boundingSphere.toJSON():void 0})),s.instanceInfo=this._instanceInfo.map(o=>({...o})),s.availableInstanceIds=this._availableInstanceIds.slice(),s.availableGeometryIds=this._availableGeometryIds.slice(),s.nextIndexStart=this._nextIndexStart,s.nextVertexStart=this._nextVertexStart,s.geometryCount=this._geometryCount,s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.matricesTexture=this._matricesTexture.toJSON(t),s.indirectTexture=this._indirectTexture.toJSON(t),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(t)),this.boundingSphere!==null&&(s.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(s.boundingBox=this.boundingBox.toJSON()));function a(o,l){return o[l.uuid]===void 0&&(o[l.uuid]=l.toJSON(t)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(t).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(t).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=a(t.geometries,this.geometry);let o=this.geometry.parameters;if(o!==void 0&&o.shapes!==void 0){let l=o.shapes;if(Array.isArray(l))for(let c=0,f=l.length;c<f;c++){let p=l[c];a(t.shapes,p)}else a(t.shapes,l)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(a(t.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let o=[];for(let l=0,c=this.material.length;l<c;l++)o.push(a(t.materials,this.material[l]));s.material=o}else s.material=a(t.materials,this.material);if(this.children.length>0){s.children=[];for(let o=0;o<this.children.length;o++)s.children.push(this.children[o].toJSON(t).object)}if(this.animations.length>0){s.animations=[];for(let o=0;o<this.animations.length;o++){let l=this.animations[o];s.animations.push(a(t.animations,l))}}if(n){let o=r(t.geometries),l=r(t.materials),c=r(t.textures),f=r(t.images),p=r(t.shapes),u=r(t.skeletons),d=r(t.animations),v=r(t.nodes);o.length>0&&(i.geometries=o),l.length>0&&(i.materials=l),c.length>0&&(i.textures=c),f.length>0&&(i.images=f),p.length>0&&(i.shapes=p),u.length>0&&(i.skeletons=u),d.length>0&&(i.animations=d),v.length>0&&(i.nodes=v)}return i.object=s,i;function r(o){let l=[];for(let c in o){let f=o[c];delete f.metadata,l.push(f)}return l}}clone(t){return new this.constructor().copy(this,t)}copy(t,n=!0){if(this.name=t.name,this.up.copy(t.up),this.position.copy(t.position),this.rotation.order=t.rotation.order,this.quaternion.copy(t.quaternion),this.scale.copy(t.scale),this.pivot=t.pivot!==null?t.pivot.clone():null,this.matrix.copy(t.matrix),this.matrixWorld.copy(t.matrixWorld),this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrixWorldAutoUpdate=t.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=t.matrixWorldNeedsUpdate,this.layers.mask=t.layers.mask,this.visible=t.visible,this.castShadow=t.castShadow,this.receiveShadow=t.receiveShadow,this.frustumCulled=t.frustumCulled,this.renderOrder=t.renderOrder,this.static=t.static,this.animations=t.animations.slice(),this.userData=JSON.parse(JSON.stringify(t.userData)),n===!0)for(let i=0;i<t.children.length;i++){let s=t.children[i];this.add(s.clone())}return this}dispose(){this.dispatchEvent({type:"dispose"})}};Nn.DEFAULT_UP=new G(0,1,0);Nn.DEFAULT_MATRIX_AUTO_UPDATE=!0;Nn.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;Vn=class extends Nn{constructor(){super(),this.isGroup=!0,this.type="Group"}},fC={type:"move"},$o=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new Vn,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new Vn,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new G,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new G),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new Vn,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new G,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new G,this._grip.eventsEnabled=!1),this._grip}dispatchEvent(t){return this._targetRay!==null&&this._targetRay.dispatchEvent(t),this._grip!==null&&this._grip.dispatchEvent(t),this._hand!==null&&this._hand.dispatchEvent(t),this}connect(t){if(t&&t.hand){let n=this._hand;if(n)for(let i of t.hand.values())this._getHandJoint(n,i)}return this.dispatchEvent({type:"connected",data:t}),this}disconnect(t){return this.dispatchEvent({type:"disconnected",data:t}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(t,n,i){let s=null,a=null,r=null,o=this._targetRay,l=this._grip,c=this._hand;if(t&&n.session.visibilityState!=="visible-blurred"){if(c&&t.hand){r=!0;for(let S of t.hand.values()){let m=n.getJointPose(S,i),h=this._getHandJoint(c,S);m!==null&&(h.matrix.fromArray(m.transform.matrix),h.matrix.decompose(h.position,h.quaternion,h.scale),h.matrixWorldNeedsUpdate=!0,h.jointRadius=m.radius),h.visible=m!==null}let f=c.joints["index-finger-tip"],p=c.joints["thumb-tip"],u=f.position.distanceTo(p.position),d=.02,v=.005;c.inputState.pinching&&u>d+v?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:t.handedness,target:this})):!c.inputState.pinching&&u<=d-v&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:t.handedness,target:this}))}else l!==null&&t.gripSpace&&(a=n.getPose(t.gripSpace,i),a!==null&&(l.matrix.fromArray(a.transform.matrix),l.matrix.decompose(l.position,l.quaternion,l.scale),l.matrixWorldNeedsUpdate=!0,a.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(a.linearVelocity)):l.hasLinearVelocity=!1,a.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(a.angularVelocity)):l.hasAngularVelocity=!1,l.eventsEnabled&&l.dispatchEvent({type:"gripUpdated",data:t,target:this})));o!==null&&(s=n.getPose(t.targetRaySpace,i),s===null&&a!==null&&(s=a),s!==null&&(o.matrix.fromArray(s.transform.matrix),o.matrix.decompose(o.position,o.quaternion,o.scale),o.matrixWorldNeedsUpdate=!0,s.linearVelocity?(o.hasLinearVelocity=!0,o.linearVelocity.copy(s.linearVelocity)):o.hasLinearVelocity=!1,s.angularVelocity?(o.hasAngularVelocity=!0,o.angularVelocity.copy(s.angularVelocity)):o.hasAngularVelocity=!1,this.dispatchEvent(fC)))}return o!==null&&(o.visible=s!==null),l!==null&&(l.visible=a!==null),c!==null&&(c.visible=r!==null),this}_getHandJoint(t,n){if(t.joints[n.jointName]===void 0){let i=new Vn;i.matrixAutoUpdate=!1,i.visible=!1,t.joints[n.jointName]=i,t.add(i)}return t.joints[n.jointName]}},p1={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},Ua={h:0,s:0,l:0},Xh={h:0,s:0,l:0};te=class{constructor(t,n,i){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(t,n,i)}set(t,n,i){if(n===void 0&&i===void 0){let s=t;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(t,n,i);return this}setScalar(t){return this.r=t,this.g=t,this.b=t,this}setHex(t,n=pi){return t=Math.floor(t),this.r=(t>>16&255)/255,this.g=(t>>8&255)/255,this.b=(t&255)/255,se.colorSpaceToWorking(this,n),this}setRGB(t,n,i,s=se.workingColorSpace){return this.r=t,this.g=n,this.b=i,se.colorSpaceToWorking(this,s),this}setHSL(t,n,i,s=se.workingColorSpace){if(t=tC(t,1),n=ae(n,0,1),i=ae(i,0,1),n===0)this.r=this.g=this.b=i;else{let a=i<=.5?i*(1+n):i+n-i*n,r=2*i-a;this.r=$g(r,a,t+1/3),this.g=$g(r,a,t),this.b=$g(r,a,t-1/3)}return se.colorSpaceToWorking(this,s),this}setStyle(t,n=pi){function i(a){a!==void 0&&parseFloat(a)<1&&Pt("Color: Alpha component of "+t+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(t)){let a,r=s[1],o=s[2];switch(r){case"rgb":case"rgba":if(a=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return i(a[4]),this.setRGB(Math.min(255,parseInt(a[1],10))/255,Math.min(255,parseInt(a[2],10))/255,Math.min(255,parseInt(a[3],10))/255,n);if(a=/^\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return i(a[4]),this.setRGB(Math.min(100,parseFloat(a[1]))/100,Math.min(100,parseFloat(a[2]))/100,Math.min(100,parseFloat(a[3]))/100,n);break;case"hsl":case"hsla":if(a=/^\s*([+-]?(?:\d+(?:\.\d+)?|\.\d+))\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return i(a[4]),this.setHSL(parseFloat(a[1])/360,parseFloat(a[2])/100,parseFloat(a[3])/100,n);break;default:Pt("Color: Unknown color model "+t)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(t)){let a=s[1],r=a.length;if(r===3)return this.setRGB(parseInt(a.charAt(0),16)/15,parseInt(a.charAt(1),16)/15,parseInt(a.charAt(2),16)/15,n);if(r===6)return this.setHex(parseInt(a,16),n);Pt("Color: Invalid hex color "+t)}else if(t&&t.length>0)return this.setColorName(t,n);return this}setColorName(t,n=pi){let i=p1[t.toLowerCase()];return i!==void 0?this.setHex(i,n):Pt("Color: Unknown color "+t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(t){return this.r=t.r,this.g=t.g,this.b=t.b,this}copySRGBToLinear(t){return this.r=Ws(t.r),this.g=Ws(t.g),this.b=Ws(t.b),this}copyLinearToSRGB(t){return this.r=Yo(t.r),this.g=Yo(t.g),this.b=Yo(t.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(t=pi){return se.workingToColorSpace(Rn.copy(this),t),Math.round(ae(Rn.r*255,0,255))*65536+Math.round(ae(Rn.g*255,0,255))*256+Math.round(ae(Rn.b*255,0,255))}getHexString(t=pi){return("000000"+this.getHex(t).toString(16)).slice(-6)}getHSL(t,n=se.workingColorSpace){se.workingToColorSpace(Rn.copy(this),n);let i=Rn.r,s=Rn.g,a=Rn.b,r=Math.max(i,s,a),o=Math.min(i,s,a),l,c,f=(o+r)/2;if(o===r)l=0,c=0;else{let p=r-o;switch(c=f<=.5?p/(r+o):p/(2-r-o),r){case i:l=(s-a)/p+(s<a?6:0);break;case s:l=(a-i)/p+2;break;case a:l=(i-s)/p+4;break}l/=6}return t.h=l,t.s=c,t.l=f,t}getRGB(t,n=se.workingColorSpace){return se.workingToColorSpace(Rn.copy(this),n),t.r=Rn.r,t.g=Rn.g,t.b=Rn.b,t}getStyle(t=pi){se.workingToColorSpace(Rn.copy(this),t);let n=Rn.r,i=Rn.g,s=Rn.b;return t!==pi?`color(${t} ${n.toFixed(3)} ${i.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(n*255)},${Math.round(i*255)},${Math.round(s*255)})`}offsetHSL(t,n,i){return this.getHSL(Ua),this.setHSL(Ua.h+t,Ua.s+n,Ua.l+i)}add(t){return this.r+=t.r,this.g+=t.g,this.b+=t.b,this}addColors(t,n){return this.r=t.r+n.r,this.g=t.g+n.g,this.b=t.b+n.b,this}addScalar(t){return this.r+=t,this.g+=t,this.b+=t,this}sub(t){return this.r=Math.max(0,this.r-t.r),this.g=Math.max(0,this.g-t.g),this.b=Math.max(0,this.b-t.b),this}multiply(t){return this.r*=t.r,this.g*=t.g,this.b*=t.b,this}multiplyScalar(t){return this.r*=t,this.g*=t,this.b*=t,this}lerp(t,n){return this.r+=(t.r-this.r)*n,this.g+=(t.g-this.g)*n,this.b+=(t.b-this.b)*n,this}lerpColors(t,n,i){return this.r=t.r+(n.r-t.r)*i,this.g=t.g+(n.g-t.g)*i,this.b=t.b+(n.b-t.b)*i,this}lerpHSL(t,n){this.getHSL(Ua),t.getHSL(Xh);let i=Yg(Ua.h,Xh.h,n),s=Yg(Ua.s,Xh.s,n),a=Yg(Ua.l,Xh.l,n);return this.setHSL(i,s,a),this}setFromVector3(t){return this.r=t.x,this.g=t.y,this.b=t.z,this}applyMatrix3(t){let n=this.r,i=this.g,s=this.b,a=t.elements;return this.r=a[0]*n+a[3]*i+a[6]*s,this.g=a[1]*n+a[4]*i+a[7]*s,this.b=a[2]*n+a[5]*i+a[8]*s,this}equals(t){return t.r===this.r&&t.g===this.g&&t.b===this.b}fromArray(t,n=0){return this.r=t[n],this.g=t[n+1],this.b=t[n+2],this}toArray(t=[],n=0){return t[n]=this.r,t[n+1]=this.g,t[n+2]=this.b,t}fromBufferAttribute(t,n){return this.r=t.getX(n),this.g=t.getY(n),this.b=t.getZ(n),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},Rn=new te;te.NAMES=p1;Ac=class extends Nn{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new Ys,this.environmentIntensity=1,this.environmentRotation=new Ys,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__!="undefined"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(t,n){return super.copy(t,n),this.background=t.background!==null?t.background.clone():null,this.environment=t.environment!==null?t.environment.clone():null,this.fog=t.fog!==null?t.fog.clone():null,this.backgroundBlurriness=t.backgroundBlurriness,this.backgroundIntensity=t.backgroundIntensity,this.backgroundRotation.copy(t.backgroundRotation),this.environmentIntensity=t.environmentIntensity,this.environmentRotation.copy(t.environmentRotation),this.overrideMaterial=t.overrideMaterial!==null?t.overrideMaterial.clone():null,this.matrixAutoUpdate=t.matrixAutoUpdate,this}toJSON(t){let n=super.toJSON(t);return this.fog!==null&&(n.object.fog=this.fog.toJSON()),n.object.backgroundBlurriness=this.backgroundBlurriness,n.object.backgroundIntensity=this.backgroundIntensity,n.object.backgroundRotation=this.backgroundRotation.toArray(),n.object.environmentIntensity=this.environmentIntensity,n.object.environmentRotation=this.environmentRotation.toArray(),n}},Hi=new G,Gs=new G,t0=new G,Vs=new G,Bo=new G,zo=new G,_M=new G,e0=new G,n0=new G,i0=new G,s0=new Be,a0=new Be,r0=new Be,Fa=class e{constructor(t=new G,n=new G,i=new G){this.a=t,this.b=n,this.c=i}static getNormal(t,n,i,s){s.subVectors(i,n),Hi.subVectors(t,n),s.cross(Hi);let a=s.lengthSq();return a>0?s.multiplyScalar(1/Math.sqrt(a)):s.set(0,0,0)}static getBarycoord(t,n,i,s,a){Hi.subVectors(s,n),Gs.subVectors(i,n),t0.subVectors(t,n);let r=Hi.dot(Hi),o=Hi.dot(Gs),l=Hi.dot(t0),c=Gs.dot(Gs),f=Gs.dot(t0),p=r*c-o*o;if(p===0)return a.set(0,0,0),null;let u=1/p,d=(c*l-o*f)*u,v=(r*f-o*l)*u;return a.set(1-d-v,v,d)}static containsPoint(t,n,i,s){return this.getBarycoord(t,n,i,s,Vs)===null?!1:Vs.x>=0&&Vs.y>=0&&Vs.x+Vs.y<=1}static getInterpolation(t,n,i,s,a,r,o,l){return this.getBarycoord(t,n,i,s,Vs)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(a,Vs.x),l.addScaledVector(r,Vs.y),l.addScaledVector(o,Vs.z),l)}static getInterpolatedAttribute(t,n,i,s,a,r){return s0.setScalar(0),a0.setScalar(0),r0.setScalar(0),s0.fromBufferAttribute(t,n),a0.fromBufferAttribute(t,i),r0.fromBufferAttribute(t,s),r.setScalar(0),r.addScaledVector(s0,a.x),r.addScaledVector(a0,a.y),r.addScaledVector(r0,a.z),r}static isFrontFacing(t,n,i,s){return Hi.subVectors(i,n),Gs.subVectors(t,n),Hi.cross(Gs).dot(s)<0}set(t,n,i){return this.a.copy(t),this.b.copy(n),this.c.copy(i),this}setFromPointsAndIndices(t,n,i,s){return this.a.copy(t[n]),this.b.copy(t[i]),this.c.copy(t[s]),this}setFromAttributeAndIndices(t,n,i,s){return this.a.fromBufferAttribute(t,n),this.b.fromBufferAttribute(t,i),this.c.fromBufferAttribute(t,s),this}clone(){return new this.constructor().copy(this)}copy(t){return this.a.copy(t.a),this.b.copy(t.b),this.c.copy(t.c),this}getArea(){return Hi.subVectors(this.c,this.b),Gs.subVectors(this.a,this.b),Hi.cross(Gs).length()*.5}getMidpoint(t){return t.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return e.getNormal(this.a,this.b,this.c,t)}getPlane(t){return t.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,n){return e.getBarycoord(t,this.a,this.b,this.c,n)}getInterpolation(t,n,i,s,a){return e.getInterpolation(t,this.a,this.b,this.c,n,i,s,a)}containsPoint(t){return e.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return e.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(t){return t.intersectsTriangle(this)}closestPointToPoint(t,n){let i=this.a,s=this.b,a=this.c,r,o;Bo.subVectors(s,i),zo.subVectors(a,i),e0.subVectors(t,i);let l=Bo.dot(e0),c=zo.dot(e0);if(l<=0&&c<=0)return n.copy(i);n0.subVectors(t,s);let f=Bo.dot(n0),p=zo.dot(n0);if(f>=0&&p<=f)return n.copy(s);let u=l*p-f*c;if(u<=0&&l>=0&&f<=0&&l-f>0)return r=l/(l-f),n.copy(i).addScaledVector(Bo,r);i0.subVectors(t,a);let d=Bo.dot(i0),v=zo.dot(i0);if(v>=0&&d<=v)return n.copy(a);let S=d*c-l*v;if(S<=0&&c>=0&&v<=0)return o=c/(c-v),n.copy(i).addScaledVector(zo,o);let m=f*v-d*p;if(m<=0&&p-f>=0&&d-v>=0)return _M.subVectors(a,s),o=(p-f)/(p-f+(d-v)),n.copy(s).addScaledVector(_M,o);let h=1/(m+S+u);return r=S*h,o=u*h,n.copy(i).addScaledVector(Bo,r).addScaledVector(zo,o)}equals(t){return t.a.equals(this.a)&&t.b.equals(this.b)&&t.c.equals(this.c)}},Ba=class{constructor(t=new G(1/0,1/0,1/0),n=new G(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=t,this.max=n}set(t,n){return this.min.copy(t),this.max.copy(n),this}setFromArray(t){this.makeEmpty();for(let n=0,i=t.length;n<i;n+=3)this.expandByPoint(Gi.fromArray(t,n));return this}setFromBufferAttribute(t){this.makeEmpty();for(let n=0,i=t.count;n<i;n++)this.expandByPoint(Gi.fromBufferAttribute(t,n));return this}setFromPoints(t){this.makeEmpty();for(let n=0,i=t.length;n<i;n++)this.expandByPoint(t[n]);return this}setFromCenterAndSize(t,n){let i=Gi.copy(n).multiplyScalar(.5);return this.min.copy(t).sub(i),this.max.copy(t).add(i),this}setFromObject(t,n=!1){return this.makeEmpty(),this.expandByObject(t,n)}clone(){return new this.constructor().copy(this)}copy(t){return this.min.copy(t.min),this.max.copy(t.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(t){return this.isEmpty()?t.set(0,0,0):t.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(t){return this.isEmpty()?t.set(0,0,0):t.subVectors(this.max,this.min)}expandByPoint(t){return this.min.min(t),this.max.max(t),this}expandByVector(t){return this.min.sub(t),this.max.add(t),this}expandByScalar(t){return this.min.addScalar(-t),this.max.addScalar(t),this}expandByObject(t,n=!1){t.updateWorldMatrix(!1,!1);let i=t.geometry;if(i!==void 0){let a=i.getAttribute("position");if(n===!0&&a!==void 0&&t.isInstancedMesh!==!0&&t.isBatchedMesh!==!0)for(let r=0,o=a.count;r<o;r++)t.isMesh===!0?t.getVertexPosition(r,Gi):Gi.fromBufferAttribute(a,r),Gi.applyMatrix4(t.matrixWorld),this.expandByPoint(Gi);else t.boundingBox!==void 0?(t.boundingBox===null&&t.computeBoundingBox(),Wh.copy(t.boundingBox)):(i.boundingBox===null&&i.computeBoundingBox(),Wh.copy(i.boundingBox)),Wh.applyMatrix4(t.matrixWorld),this.union(Wh)}let s=t.children;for(let a=0,r=s.length;a<r;a++)this.expandByObject(s[a],n);return this}containsPoint(t){return t.x>=this.min.x&&t.x<=this.max.x&&t.y>=this.min.y&&t.y<=this.max.y&&t.z>=this.min.z&&t.z<=this.max.z}containsBox(t){return this.min.x<=t.min.x&&t.max.x<=this.max.x&&this.min.y<=t.min.y&&t.max.y<=this.max.y&&this.min.z<=t.min.z&&t.max.z<=this.max.z}getParameter(t,n){return n.set((t.x-this.min.x)/(this.max.x-this.min.x),(t.y-this.min.y)/(this.max.y-this.min.y),(t.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(t){return t.max.x>=this.min.x&&t.min.x<=this.max.x&&t.max.y>=this.min.y&&t.min.y<=this.max.y&&t.max.z>=this.min.z&&t.min.z<=this.max.z}intersectsSphere(t){return this.clampPoint(t.center,Gi),Gi.distanceToSquared(t.center)<=t.radius*t.radius}intersectsPlane(t){let n,i;return t.normal.x>0?(n=t.normal.x*this.min.x,i=t.normal.x*this.max.x):(n=t.normal.x*this.max.x,i=t.normal.x*this.min.x),t.normal.y>0?(n+=t.normal.y*this.min.y,i+=t.normal.y*this.max.y):(n+=t.normal.y*this.max.y,i+=t.normal.y*this.min.y),t.normal.z>0?(n+=t.normal.z*this.min.z,i+=t.normal.z*this.max.z):(n+=t.normal.z*this.max.z,i+=t.normal.z*this.min.z),n<=-t.constant&&i>=-t.constant}intersectsTriangle(t){if(this.isEmpty())return!1;this.getCenter(_c),qh.subVectors(this.max,_c),Ho.subVectors(t.a,_c),Go.subVectors(t.b,_c),Vo.subVectors(t.c,_c),Oa.subVectors(Go,Ho),Ia.subVectors(Vo,Go),br.subVectors(Ho,Vo);let n=[0,-Oa.z,Oa.y,0,-Ia.z,Ia.y,0,-br.z,br.y,Oa.z,0,-Oa.x,Ia.z,0,-Ia.x,br.z,0,-br.x,-Oa.y,Oa.x,0,-Ia.y,Ia.x,0,-br.y,br.x,0];return!o0(n,Ho,Go,Vo,qh)||(n=[1,0,0,0,1,0,0,0,1],!o0(n,Ho,Go,Vo,qh))?!1:(Yh.crossVectors(Oa,Ia),n=[Yh.x,Yh.y,Yh.z],o0(n,Ho,Go,Vo,qh))}clampPoint(t,n){return n.copy(t).clamp(this.min,this.max)}distanceToPoint(t){return this.clampPoint(t,Gi).distanceTo(t)}getBoundingSphere(t){return this.isEmpty()?t.makeEmpty():(this.getCenter(t.center),t.radius=this.getSize(Gi).length()*.5),t}intersect(t){return this.min.max(t.min),this.max.min(t.max),this.isEmpty()&&this.makeEmpty(),this}union(t){return this.min.min(t.min),this.max.max(t.max),this}applyMatrix4(t){return this.isEmpty()?this:(ks[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(t),ks[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(t),ks[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(t),ks[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(t),ks[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(t),ks[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(t),ks[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(t),ks[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(t),this.setFromPoints(ks),this)}translate(t){return this.min.add(t),this.max.add(t),this}equals(t){return t.min.equals(this.min)&&t.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(t){return this.min.fromArray(t.min),this.max.fromArray(t.max),this}},ks=[new G,new G,new G,new G,new G,new G,new G,new G],Gi=new G,Wh=new Ba,Ho=new G,Go=new G,Vo=new G,Oa=new G,Ia=new G,br=new G,_c=new G,qh=new G,Yh=new G,Mr=new G;Je=new G,Zh=new Qt,dC=0,fs=class extends ds{constructor(t,n,i=!1){if(super(),Array.isArray(t))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:dC++}),this.name="",this.array=t,this.itemSize=n,this.count=t!==void 0?t.length/n:0,this.normalized=i,this.usage=l1,this.updateRanges=[],this.gpuType=Wi,this.version=0,this._normalizationScale=t!==void 0?Z0(t):void 0}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,n){this.updateRanges.push({start:t,count:n})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.name=t.name,this.array=new t.array.constructor(t.array),this.itemSize=t.itemSize,this.count=t.count,this.normalized=t.normalized,this.usage=t.usage,this.gpuType=t.gpuType,this._normalizationScale=t._normalizationScale,this}copyAt(t,n,i){t*=this.itemSize,i*=n.itemSize;for(let s=0,a=this.itemSize;s<a;s++)this.array[t+s]=n.array[i+s];return this}copyArray(t){return this.array.set(t),this}applyMatrix3(t){if(this.itemSize===2)for(let n=0,i=this.count;n<i;n++)Zh.fromBufferAttribute(this,n),Zh.applyMatrix3(t),this.setXY(n,Zh.x,Zh.y);else if(this.itemSize===3)for(let n=0,i=this.count;n<i;n++)Je.fromBufferAttribute(this,n),Je.applyMatrix3(t),this.setXYZ(n,Je.x,Je.y,Je.z);return this}applyMatrix4(t){for(let n=0,i=this.count;n<i;n++)Je.fromBufferAttribute(this,n),Je.applyMatrix4(t),this.setXYZ(n,Je.x,Je.y,Je.z);return this}applyNormalMatrix(t){for(let n=0,i=this.count;n<i;n++)Je.fromBufferAttribute(this,n),Je.applyNormalMatrix(t),this.setXYZ(n,Je.x,Je.y,Je.z);return this}transformDirection(t){for(let n=0,i=this.count;n<i;n++)Je.fromBufferAttribute(this,n),Je.transformDirection(t),this.setXYZ(n,Je.x,Je.y,Je.z);return this}set(t,n=0){return this.array.set(t,n),this}getComponent(t,n){let i=this.array[t*this.itemSize+n];return this.normalized&&(i=this._denormalize(i)),i}setComponent(t,n,i){return this.normalized&&(i=this._normalize(i)),this.array[t*this.itemSize+n]=i,this}getX(t){let n=this.array[t*this.itemSize];return this.normalized&&(n=this._denormalize(n)),n}setX(t,n){return this.normalized&&(n=this._normalize(n)),this.array[t*this.itemSize]=n,this}getY(t){let n=this.array[t*this.itemSize+1];return this.normalized&&(n=this._denormalize(n)),n}setY(t,n){return this.normalized&&(n=this._normalize(n)),this.array[t*this.itemSize+1]=n,this}getZ(t){let n=this.array[t*this.itemSize+2];return this.normalized&&(n=this._denormalize(n)),n}setZ(t,n){return this.normalized&&(n=this._normalize(n)),this.array[t*this.itemSize+2]=n,this}getW(t){let n=this.array[t*this.itemSize+3];return this.normalized&&(n=this._denormalize(n)),n}setW(t,n){return this.normalized&&(n=this._normalize(n)),this.array[t*this.itemSize+3]=n,this}setXY(t,n,i){return t*=this.itemSize,this.normalized&&(n=this._normalize(n),i=this._normalize(i)),this.array[t+0]=n,this.array[t+1]=i,this}setXYZ(t,n,i,s){return t*=this.itemSize,this.normalized&&(n=this._normalize(n),i=this._normalize(i),s=this._normalize(s)),this.array[t+0]=n,this.array[t+1]=i,this.array[t+2]=s,this}setXYZW(t,n,i,s,a){return t*=this.itemSize,this.normalized&&(n=this._normalize(n),i=this._normalize(i),s=this._normalize(s),a=this._normalize(a)),this.array[t+0]=n,this.array[t+1]=i,this.array[t+2]=s,this.array[t+3]=a,this}onUpload(t){return this.onUploadCallback=t,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let t={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return t.name=this.name,t.usage=this.usage,t.gpuType=this.gpuType,t}dispose(){this.dispatchEvent({type:"dispose"})}_denormalize(t){let n=this._normalizationScale;return n!==void 0?Math.max(t/n,-1):eC(t,this.array)}_normalize(t){let n=this._normalizationScale;return n!==void 0?Math.round(t*n):nC(t,this.array)}},wc=class extends fs{constructor(t,n,i){super(new Uint16Array(t),n,i)}},Cc=class extends fs{constructor(t,n,i){super(new Uint32Array(t),n,i)}},We=class extends fs{constructor(t,n,i){super(new Float32Array(t),n,i)}},pC=new Ba,vc=new G,l0=new G,tl=class{constructor(t=new G,n=-1){this.isSphere=!0,this.center=t,this.radius=n}set(t,n){return this.center.copy(t),this.radius=n,this}setFromPoints(t,n){let i=this.center;n!==void 0?i.copy(n):pC.setFromPoints(t).getCenter(i);let s=0;for(let a=0,r=t.length;a<r;a++)s=Math.max(s,i.distanceToSquared(t[a]));return this.radius=Math.sqrt(s),this}copy(t){return this.center.copy(t.center),this.radius=t.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(t){return t.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(t){return t.distanceTo(this.center)-this.radius}intersectsSphere(t){let n=this.radius+t.radius;return t.center.distanceToSquared(this.center)<=n*n}intersectsBox(t){return t.intersectsSphere(this)}intersectsPlane(t){return Math.abs(t.distanceToPoint(this.center))<=this.radius}clampPoint(t,n){let i=this.center.distanceToSquared(t);return n.copy(t),i>this.radius*this.radius&&(n.sub(this.center).normalize(),n.multiplyScalar(this.radius).add(this.center)),n}getBoundingBox(t){return this.isEmpty()?(t.makeEmpty(),t):(t.set(this.center,this.center),t.expandByScalar(this.radius),t)}applyMatrix4(t){return this.center.applyMatrix4(t),this.radius=this.radius*t.getMaxScaleOnAxis(),this}translate(t){return this.center.add(t),this}expandByPoint(t){if(this.isEmpty())return this.center.copy(t),this.radius=0,this;vc.subVectors(t,this.center);let n=vc.lengthSq();if(n>this.radius*this.radius){let i=Math.sqrt(n),s=(i-this.radius)*.5;this.center.addScaledVector(vc,s/i),this.radius+=s}return this}union(t){return t.isEmpty()?this:this.isEmpty()?(this.copy(t),this):(this.center.equals(t.center)===!0?this.radius=Math.max(this.radius,t.radius):(l0.subVectors(t.center,this.center).setLength(t.radius),this.expandByPoint(vc.copy(t.center).add(l0)),this.expandByPoint(vc.copy(t.center).sub(l0))),this)}equals(t){return t.center.equals(this.center)&&t.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(t){return this.radius=t.radius,this.center.fromArray(t.center),this}},mC=0,Ri=new Oe,c0=new Nn,ko=new G,di=new Ba,yc=new Ba,un=new G,ki=class e extends ds{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:mC++}),this.uuid=Yc(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={},this._transformed=!1}getIndex(){return this.index}setIndex(t){return Array.isArray(t)?this.index=new(jw(t)?Cc:wc)(t,1):this.index=t,this}setIndirect(t,n=0){return this.indirect=t,this.indirectOffset=n,this}getIndirect(){return this.indirect}getAttribute(t){return this.attributes[t]}setAttribute(t,n){return this.attributes[t]=n,this}deleteAttribute(t){return delete this.attributes[t],this}hasAttribute(t){return this.attributes[t]!==void 0}addGroup(t,n,i=0){this.groups.push({start:t,count:n,materialIndex:i})}clearGroups(){this.groups=[]}setDrawRange(t,n){this.drawRange.start=t,this.drawRange.count=n}applyMatrix4(t){let n=this.attributes.position;n!==void 0&&(n.applyMatrix4(t),n.needsUpdate=!0);let i=this.attributes.normal;if(i!==void 0){let a=new zt().getNormalMatrix(t);i.applyNormalMatrix(a),i.needsUpdate=!0}let s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(t),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this._transformed=!0,this}applyQuaternion(t){return Ri.makeRotationFromQuaternion(t),this.applyMatrix4(Ri),this}rotateX(t){return Ri.makeRotationX(t),this.applyMatrix4(Ri),this}rotateY(t){return Ri.makeRotationY(t),this.applyMatrix4(Ri),this}rotateZ(t){return Ri.makeRotationZ(t),this.applyMatrix4(Ri),this}translate(t,n,i){return Ri.makeTranslation(t,n,i),this.applyMatrix4(Ri),this}scale(t,n,i){return Ri.makeScale(t,n,i),this.applyMatrix4(Ri),this}lookAt(t){return c0.lookAt(t),c0.updateMatrix(),this.applyMatrix4(c0.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(ko).negate(),this.translate(ko.x,ko.y,ko.z),this}setFromPoints(t){let n=this.getAttribute("position");if(n===void 0){let i=[];for(let s=0,a=t.length;s<a;s++){let r=t[s];i.push(r.x,r.y,r.z||0)}this.setAttribute("position",new We(i,3))}else{let i=Math.min(t.length,n.count);for(let s=0;s<i;s++){let a=t[s];n.setXYZ(s,a.x,a.y,a.z||0)}t.length>n.count&&Pt("BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),n.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new Ba);let t=this.attributes.position,n=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){Bt("BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new G(-1/0,-1/0,-1/0),new G(1/0,1/0,1/0));return}if(t!==void 0){if(this.boundingBox.setFromBufferAttribute(t),n)for(let i=0,s=n.length;i<s;i++){let a=n[i];di.setFromBufferAttribute(a),this.morphTargetsRelative?(un.addVectors(this.boundingBox.min,di.min),this.boundingBox.expandByPoint(un),un.addVectors(this.boundingBox.max,di.max),this.boundingBox.expandByPoint(un)):(this.boundingBox.expandByPoint(di.min),this.boundingBox.expandByPoint(di.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&Bt('BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new tl);let t=this.attributes.position,n=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){Bt("BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new G,1/0);return}if(t){let i=this.boundingSphere.center;if(di.setFromBufferAttribute(t),n)for(let a=0,r=n.length;a<r;a++){let o=n[a];yc.setFromBufferAttribute(o),this.morphTargetsRelative?(un.addVectors(di.min,yc.min),di.expandByPoint(un),un.addVectors(di.max,yc.max),di.expandByPoint(un)):(di.expandByPoint(yc.min),di.expandByPoint(yc.max))}di.getCenter(i);let s=0;for(let a=0,r=t.count;a<r;a++)un.fromBufferAttribute(t,a),s=Math.max(s,i.distanceToSquared(un));if(n)for(let a=0,r=n.length;a<r;a++){let o=n[a],l=this.morphTargetsRelative;for(let c=0,f=o.count;c<f;c++)un.fromBufferAttribute(o,c),l&&(ko.fromBufferAttribute(t,c),un.add(ko)),s=Math.max(s,i.distanceToSquared(un))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&Bt('BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let t=this.index,n=this.attributes;if(t===null||n.position===void 0||n.normal===void 0||n.uv===void 0){Bt("BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let i=n.position,s=n.normal,a=n.uv,r=this.getAttribute("tangent");(r===void 0||r.count!==i.count)&&(r=new fs(new Float32Array(4*i.count),4),this.setAttribute("tangent",r));let o=[],l=[],c=new Uint8Array(i.count);for(let R=0;R<i.count;R++)o[R]=new G,l[R]=new G;let f=new G,p=new G,u=new G,d=new Qt,v=new Qt,S=new Qt,m=new G,h=new G;function g(R,C,U){c[R]=c[C]=c[U]=1,f.fromBufferAttribute(i,R),p.fromBufferAttribute(i,C),u.fromBufferAttribute(i,U),d.fromBufferAttribute(a,R),v.fromBufferAttribute(a,C),S.fromBufferAttribute(a,U),p.sub(f),u.sub(f),v.sub(d),S.sub(d);let P=1/(v.x*S.y-S.x*v.y);isFinite(P)&&(m.copy(p).multiplyScalar(S.y).addScaledVector(u,-v.y).multiplyScalar(P),h.copy(u).multiplyScalar(v.x).addScaledVector(p,-S.x).multiplyScalar(P),o[R].add(m),o[C].add(m),o[U].add(m),l[R].add(h),l[C].add(h),l[U].add(h))}let y=this.groups;y.length===0&&(y=[{start:0,count:t.count}]);for(let R=0,C=y.length;R<C;++R){let U=y[R],P=U.start,k=U.count;for(let L=P,H=P+k;L<H;L+=3)g(t.getX(L+0),t.getX(L+1),t.getX(L+2))}let x=new G,T=new G,A=new G,_=new G;function E(R){A.fromBufferAttribute(s,R),_.copy(A);let C=o[R];x.copy(C),x.sub(A.multiplyScalar(A.dot(C))).normalize(),T.crossVectors(_,C);let P=T.dot(l[R])<0?-1:1;r.setXYZW(R,x.x,x.y,x.z,P)}for(let R=0,C=i.count;R<C;++R)c[R]&&E(R);this._transformed=!0}computeVertexNormals(){let t=this.index,n=this.getAttribute("position");if(n!==void 0){let i=this.getAttribute("normal");if(i===void 0||i.count!==n.count)i=new fs(new Float32Array(n.count*3),3),this.setAttribute("normal",i);else for(let u=0,d=i.count;u<d;u++)i.setXYZ(u,0,0,0);let s=new G,a=new G,r=new G,o=new G,l=new G,c=new G,f=new G,p=new G;if(t)for(let u=0,d=t.count;u<d;u+=3){let v=t.getX(u+0),S=t.getX(u+1),m=t.getX(u+2);s.fromBufferAttribute(n,v),a.fromBufferAttribute(n,S),r.fromBufferAttribute(n,m),f.subVectors(r,a),p.subVectors(s,a),f.cross(p),o.fromBufferAttribute(i,v),l.fromBufferAttribute(i,S),c.fromBufferAttribute(i,m),o.add(f),l.add(f),c.add(f),i.setXYZ(v,o.x,o.y,o.z),i.setXYZ(S,l.x,l.y,l.z),i.setXYZ(m,c.x,c.y,c.z)}else for(let u=0,d=n.count;u<d;u+=3)s.fromBufferAttribute(n,u+0),a.fromBufferAttribute(n,u+1),r.fromBufferAttribute(n,u+2),f.subVectors(r,a),p.subVectors(s,a),f.cross(p),i.setXYZ(u+0,f.x,f.y,f.z),i.setXYZ(u+1,f.x,f.y,f.z),i.setXYZ(u+2,f.x,f.y,f.z);this.normalizeNormals(),i.needsUpdate=!0}}normalizeNormals(){let t=this.attributes.normal;for(let n=0,i=t.count;n<i;n++)un.fromBufferAttribute(t,n),un.normalize(),t.setXYZ(n,un.x,un.y,un.z)}toNonIndexed(){function t(o,l){let c=o.array,f=o.itemSize,p=o.normalized,u=new c.constructor(l.length*f),d=0,v=0;for(let S=0,m=l.length;S<m;S++){o.isInterleavedBufferAttribute?d=l[S]*o.data.stride+o.offset:d=l[S]*f;for(let h=0;h<f;h++)u[v++]=c[d++]}return new fs(u,f,p)}if(this.index===null)return Pt("BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let n=new e,i=this.index.array,s=this.attributes;for(let o in s){let l=s[o],c=t(l,i);n.setAttribute(o,c)}let a=this.morphAttributes;for(let o in a){let l=[],c=a[o];for(let f=0,p=c.length;f<p;f++){let u=c[f],d=t(u,i);l.push(d)}n.morphAttributes[o]=l}n.morphTargetsRelative=this.morphTargetsRelative;let r=this.groups;for(let o=0,l=r.length;o<l;o++){let c=r[o];n.addGroup(c.start,c.count,c.materialIndex)}return n}toJSON(){let t={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(t.uuid=this.uuid,t.type=this.parameters!==void 0&&this._transformed===!0?"BufferGeometry":this.type,t.name=this.name,Object.keys(this.userData).length>0&&(t.userData=this.userData),this.parameters!==void 0&&this._transformed!==!0){let l=this.parameters;for(let c in l)l[c]!==void 0&&(t[c]=l[c]);return t}t.data={attributes:{}};let n=this.index;n!==null&&(t.data.index={type:n.array.constructor.name,array:Array.prototype.slice.call(n.array)});let i=this.attributes;for(let l in i){let c=i[l];t.data.attributes[l]=c.toJSON(t.data)}let s={},a=!1;for(let l in this.morphAttributes){let c=this.morphAttributes[l],f=[];for(let p=0,u=c.length;p<u;p++){let d=c[p];f.push(d.toJSON(t.data))}f.length>0&&(s[l]=f,a=!0)}a&&(t.data.morphAttributes=s,t.data.morphTargetsRelative=this.morphTargetsRelative);let r=this.groups;r.length>0&&(t.data.groups=JSON.parse(JSON.stringify(r)));let o=this.boundingSphere;return o!==null&&(t.data.boundingSphere=o.toJSON()),t}clone(){return new this.constructor().copy(this)}copy(t){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let n={};this.name=t.name;let i=t.index;i!==null&&this.setIndex(i.clone());let s=t.attributes;for(let c in s){let f=s[c];this.setAttribute(c,f.clone(n))}let a=t.morphAttributes;for(let c in a){let f=[],p=a[c];for(let u=0,d=p.length;u<d;u++)f.push(p[u].clone(n));this.morphAttributes[c]=f}this.morphTargetsRelative=t.morphTargetsRelative;let r=t.groups;for(let c=0,f=r.length;c<f;c++){let p=r[c];this.addGroup(p.start,p.count,p.materialIndex)}let o=t.boundingBox;o!==null&&(this.boundingBox=o.clone());let l=t.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=t.drawRange.start,this.drawRange.count=t.drawRange.count,this.userData=t.userData,this._transformed=t._transformed,this}dispose(){this.dispatchEvent({type:"dispose"})}},u0=new G,gC=new G,_C=new zt,Vi=class{constructor(t=new G(1,0,0),n=0){this.isPlane=!0,this.normal=t,this.constant=n}set(t,n){return this.normal.copy(t),this.constant=n,this}setComponents(t,n,i,s){return this.normal.set(t,n,i),this.constant=s,this}setFromNormalAndCoplanarPoint(t,n){return this.normal.copy(t),this.constant=-n.dot(this.normal),this}setFromCoplanarPoints(t,n,i){let s=u0.subVectors(i,n).cross(gC.subVectors(t,n)).normalize();return this.setFromNormalAndCoplanarPoint(s,t),this}copy(t){return this.normal.copy(t.normal),this.constant=t.constant,this}normalize(){let t=1/this.normal.length();return this.normal.multiplyScalar(t),this.constant*=t,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(t){return this.normal.dot(t)+this.constant}distanceToSphere(t){return this.distanceToPoint(t.center)-t.radius}projectPoint(t,n){return n.copy(t).addScaledVector(this.normal,-this.distanceToPoint(t))}intersectLine(t,n,i=!0){let s=t.delta(u0),a=this.normal.dot(s);if(a===0)return this.distanceToPoint(t.start)===0?n.copy(t.start):null;let r=-(t.start.dot(this.normal)+this.constant)/a;return i===!0&&(r<0||r>1)?null:n.copy(t.start).addScaledVector(s,r)}intersectsLine(t){let n=this.distanceToPoint(t.start),i=this.distanceToPoint(t.end);return n<0&&i>0||i<0&&n>0}intersectsBox(t){return t.intersectsPlane(this)}intersectsSphere(t){return t.intersectsPlane(this)}coplanarPoint(t){return t.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(t,n){let i=n||_C.getNormalMatrix(t),s=this.coplanarPoint(u0).applyMatrix4(t),a=this.normal.applyMatrix3(i).normalize();return this.constant=-s.dot(a),this}translate(t){return this.constant-=t.dot(this.normal),this}equals(t){return t.normal.equals(this.normal)&&t.constant===this.constant}clone(){return new this.constructor().copy(this)}toJSON(){return{normal:this.normal.toArray(),constant:this.constant}}fromJSON(t){return this.normal.fromArray(t.normal),this.constant=t.constant,this}},vC=0,za=class extends ds{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:vC++}),this.uuid=Yc(),this.name="",this.type="Material",this.blending=ol,this.side=qa,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=A0,this.blendDst=w0,this.blendEquation=Rr,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new te(0,0,0),this.blendAlpha=0,this.depthFunc=Zo,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=n1,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=uf,this.stencilZFail=uf,this.stencilZPass=uf,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(t){this._alphaTest>0!=t>0&&this.version++,this._alphaTest=t}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(t){if(t!==void 0)for(let n in t){let i=t[n];if(i===void 0){Pt(`Material: parameter '${n}' has value of undefined.`);continue}let s=this[n];if(s===void 0){Pt(`Material: '${n}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(i):s&&s.isVector2&&i&&i.isVector2||s&&s.isEuler&&i&&i.isEuler||s&&s.isVector3&&i&&i.isVector3?s.copy(i):this[n]=i}}toJSON(t){let n=t===void 0||typeof t=="string";n&&(t={textures:{},images:{}});let i={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};i.uuid=this.uuid,i.type=this.type,i.blending=this.blending,i.side=this.side,i.shadowSide=this.shadowSide,i.vertexColors=this.vertexColors,i.opacity=this.opacity,i.transparent=this.transparent,i.blendSrc=this.blendSrc,i.blendDst=this.blendDst,i.blendEquation=this.blendEquation,i.blendSrcAlpha=this.blendSrcAlpha,i.blendDstAlpha=this.blendDstAlpha,i.blendEquationAlpha=this.blendEquationAlpha,i.blendColor=this.blendColor.getHex(),i.blendAlpha=this.blendAlpha,i.depthFunc=this.depthFunc,i.depthTest=this.depthTest,i.depthWrite=this.depthWrite,i.colorWrite=this.colorWrite,i.clipIntersection=this.clipIntersection,i.clipShadows=this.clipShadows,i.stencilWriteMask=this.stencilWriteMask,i.stencilFunc=this.stencilFunc,i.stencilRef=this.stencilRef,i.stencilFuncMask=this.stencilFuncMask,i.stencilFail=this.stencilFail,i.stencilZFail=this.stencilZFail,i.stencilZPass=this.stencilZPass,i.stencilWrite=this.stencilWrite,i.polygonOffset=this.polygonOffset,i.polygonOffsetFactor=this.polygonOffsetFactor,i.polygonOffsetUnits=this.polygonOffsetUnits,i.dithering=this.dithering,i.alphaTest=this.alphaTest,i.alphaHash=this.alphaHash,i.alphaToCoverage=this.alphaToCoverage,i.premultipliedAlpha=this.premultipliedAlpha,i.forceSinglePass=this.forceSinglePass,i.allowOverride=this.allowOverride,i.visible=this.visible,i.toneMapped=this.toneMapped,i.name=this.name,this.color&&this.color.isColor&&(i.color=this.color.getHex()),this.roughness!==void 0&&(i.roughness=this.roughness),this.metalness!==void 0&&(i.metalness=this.metalness),this.sheen!==void 0&&(i.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(i.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(i.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(i.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&(i.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(i.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(i.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(i.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(i.shininess=this.shininess),this.clearcoat!==void 0&&(i.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(i.clearcoatRoughness=this.clearcoatRoughness),this.diffuseRoughness!==void 0&&(i.diffuseRoughness=this.diffuseRoughness),this.diffuseRoughnessMap&&this.diffuseRoughnessMap.isTexture&&(i.diffuseRoughnessMap=this.diffuseRoughnessMap.toJSON(t).uuid),this.clearcoatMap&&this.clearcoatMap.isTexture&&(i.clearcoatMap=this.clearcoatMap.toJSON(t).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(i.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(t).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(i.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(t).uuid,i.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(i.sheenColorMap=this.sheenColorMap.toJSON(t).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(i.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(t).uuid),this.dispersion!==void 0&&(i.dispersion=this.dispersion),this.retroreflectivity!==void 0&&(i.retroreflectivity=this.retroreflectivity),this.iridescence!==void 0&&(i.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(i.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessMinimum!==void 0&&(i.iridescenceThicknessMinimum=this.iridescenceThicknessMinimum),this.iridescenceThicknessMaximum!==void 0&&(i.iridescenceThicknessMaximum=this.iridescenceThicknessMaximum),this.iridescenceMap&&this.iridescenceMap.isTexture&&(i.iridescenceMap=this.iridescenceMap.toJSON(t).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(i.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(t).uuid),this.anisotropy!==void 0&&(i.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(i.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(i.anisotropyMap=this.anisotropyMap.toJSON(t).uuid),this.map&&this.map.isTexture&&(i.map=this.map.toJSON(t).uuid),this.matcap&&this.matcap.isTexture&&(i.matcap=this.matcap.toJSON(t).uuid),this.alphaMap&&this.alphaMap.isTexture&&(i.alphaMap=this.alphaMap.toJSON(t).uuid),this.lightMap&&this.lightMap.isTexture&&(i.lightMap=this.lightMap.toJSON(t).uuid,i.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(i.aoMap=this.aoMap.toJSON(t).uuid,i.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(i.bumpMap=this.bumpMap.toJSON(t).uuid,i.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(i.normalMap=this.normalMap.toJSON(t).uuid,i.normalMapType=this.normalMapType,i.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(i.displacementMap=this.displacementMap.toJSON(t).uuid,i.displacementScale=this.displacementScale,i.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(i.roughnessMap=this.roughnessMap.toJSON(t).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(i.metalnessMap=this.metalnessMap.toJSON(t).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(i.emissiveMap=this.emissiveMap.toJSON(t).uuid),this.specularMap&&this.specularMap.isTexture&&(i.specularMap=this.specularMap.toJSON(t).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(i.specularIntensityMap=this.specularIntensityMap.toJSON(t).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(i.specularColorMap=this.specularColorMap.toJSON(t).uuid),this.envMap&&this.envMap.isTexture&&(i.envMap=this.envMap.toJSON(t).uuid,this.combine!==void 0&&(i.combine=this.combine)),this.envMapRotation!==void 0&&(i.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(i.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(i.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(i.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(i.gradientMap=this.gradientMap.toJSON(t).uuid),this.transmission!==void 0&&(i.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(i.transmissionMap=this.transmissionMap.toJSON(t).uuid),this.thickness!==void 0&&(i.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(i.thicknessMap=this.thicknessMap.toJSON(t).uuid),this.attenuationDistance!==void 0&&(i.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(i.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(i.size=this.size),this.sizeAttenuation!==void 0&&(i.sizeAttenuation=this.sizeAttenuation),Array.isArray(this.clippingPlanes)&&this.clippingPlanes.length>0&&(i.clippingPlanes=this.clippingPlanes.map(a=>a.toJSON())),this.rotation!==void 0&&(i.rotation=this.rotation),this.depthPacking!==void 0&&(i.depthPacking=this.depthPacking),this.linewidth!==void 0&&(i.linewidth=this.linewidth),this.linecap!==void 0&&(i.linecap=this.linecap),this.linejoin!==void 0&&(i.linejoin=this.linejoin),this.dashSize!==void 0&&(i.dashSize=this.dashSize),this.gapSize!==void 0&&(i.gapSize=this.gapSize),this.scale!==void 0&&(i.scale=this.scale),this.wireframe!==void 0&&(i.wireframe=this.wireframe),this.wireframeLinewidth!==void 0&&(i.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!==void 0&&(i.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!==void 0&&(i.wireframeLinejoin=this.wireframeLinejoin),this.flatShading!==void 0&&(i.flatShading=this.flatShading),this.fog!==void 0&&(i.fog=this.fog),Object.keys(this.userData).length>0&&(i.userData=this.userData);function s(a){let r=[];for(let o in a){let l=a[o];delete l.metadata,r.push(l)}return r}if(n){let a=s(t.textures),r=s(t.images);a.length>0&&(i.textures=a),r.length>0&&(i.images=r)}return i}fromJSON(t,n){if(t.uuid!==void 0&&(this.uuid=t.uuid),t.name!==void 0&&(this.name=t.name),t.color!==void 0&&this.color!==void 0&&this.color.setHex(t.color),t.roughness!==void 0&&(this.roughness=t.roughness),t.metalness!==void 0&&(this.metalness=t.metalness),t.sheen!==void 0&&(this.sheen=t.sheen),t.sheenColor!==void 0&&(this.sheenColor=new te().setHex(t.sheenColor)),t.sheenRoughness!==void 0&&(this.sheenRoughness=t.sheenRoughness),t.emissive!==void 0&&this.emissive!==void 0&&this.emissive.setHex(t.emissive),t.specular!==void 0&&this.specular!==void 0&&this.specular.setHex(t.specular),t.specularIntensity!==void 0&&(this.specularIntensity=t.specularIntensity),t.specularColor!==void 0&&this.specularColor!==void 0&&this.specularColor.setHex(t.specularColor),t.shininess!==void 0&&(this.shininess=t.shininess),t.clearcoat!==void 0&&(this.clearcoat=t.clearcoat),t.clearcoatRoughness!==void 0&&(this.clearcoatRoughness=t.clearcoatRoughness),t.diffuseRoughness!==void 0&&(this.diffuseRoughness=t.diffuseRoughness),t.dispersion!==void 0&&(this.dispersion=t.dispersion),t.retroreflectivity!==void 0&&(this.retroreflectivity=t.retroreflectivity),t.iridescence!==void 0&&(this.iridescence=t.iridescence),t.iridescenceIOR!==void 0&&(this.iridescenceIOR=t.iridescenceIOR),t.iridescenceThicknessMinimum!==void 0&&(this.iridescenceThicknessMinimum=t.iridescenceThicknessMinimum),t.iridescenceThicknessMaximum!==void 0&&(this.iridescenceThicknessMaximum=t.iridescenceThicknessMaximum),t.iridescenceThicknessRange!==void 0&&(this.iridescenceThicknessMinimum=t.iridescenceThicknessRange[0],this.iridescenceThicknessMaximum=t.iridescenceThicknessRange[1]),t.transmission!==void 0&&(this.transmission=t.transmission),t.thickness!==void 0&&(this.thickness=t.thickness),t.attenuationDistance!==void 0&&(this.attenuationDistance=t.attenuationDistance),t.attenuationColor!==void 0&&this.attenuationColor!==void 0&&this.attenuationColor.setHex(t.attenuationColor),t.anisotropy!==void 0&&(this.anisotropy=t.anisotropy),t.anisotropyRotation!==void 0&&(this.anisotropyRotation=t.anisotropyRotation),t.fog!==void 0&&(this.fog=t.fog),t.flatShading!==void 0&&(this.flatShading=t.flatShading),t.blending!==void 0&&(this.blending=t.blending),t.combine!==void 0&&(this.combine=t.combine),t.side!==void 0&&(this.side=t.side),t.shadowSide!==void 0&&(this.shadowSide=t.shadowSide),t.opacity!==void 0&&(this.opacity=t.opacity),t.transparent!==void 0&&(this.transparent=t.transparent),t.alphaTest!==void 0&&(this.alphaTest=t.alphaTest),t.alphaHash!==void 0&&(this.alphaHash=t.alphaHash),t.depthFunc!==void 0&&(this.depthFunc=t.depthFunc),t.depthTest!==void 0&&(this.depthTest=t.depthTest),t.depthWrite!==void 0&&(this.depthWrite=t.depthWrite),t.colorWrite!==void 0&&(this.colorWrite=t.colorWrite),t.clippingPlanes!==void 0&&(this.clippingPlanes=t.clippingPlanes.map(i=>new Vi().fromJSON(i))),t.clipIntersection!==void 0&&(this.clipIntersection=t.clipIntersection),t.clipShadows!==void 0&&(this.clipShadows=t.clipShadows),t.depthPacking!==void 0&&(this.depthPacking=t.depthPacking),t.blendSrc!==void 0&&(this.blendSrc=t.blendSrc),t.blendDst!==void 0&&(this.blendDst=t.blendDst),t.blendEquation!==void 0&&(this.blendEquation=t.blendEquation),t.blendSrcAlpha!==void 0&&(this.blendSrcAlpha=t.blendSrcAlpha),t.blendDstAlpha!==void 0&&(this.blendDstAlpha=t.blendDstAlpha),t.blendEquationAlpha!==void 0&&(this.blendEquationAlpha=t.blendEquationAlpha),t.blendColor!==void 0&&this.blendColor!==void 0&&this.blendColor.setHex(t.blendColor),t.blendAlpha!==void 0&&(this.blendAlpha=t.blendAlpha),t.stencilWriteMask!==void 0&&(this.stencilWriteMask=t.stencilWriteMask),t.stencilFunc!==void 0&&(this.stencilFunc=t.stencilFunc),t.stencilRef!==void 0&&(this.stencilRef=t.stencilRef),t.stencilFuncMask!==void 0&&(this.stencilFuncMask=t.stencilFuncMask),t.stencilFail!==void 0&&(this.stencilFail=t.stencilFail),t.stencilZFail!==void 0&&(this.stencilZFail=t.stencilZFail),t.stencilZPass!==void 0&&(this.stencilZPass=t.stencilZPass),t.stencilWrite!==void 0&&(this.stencilWrite=t.stencilWrite),t.wireframe!==void 0&&(this.wireframe=t.wireframe),t.wireframeLinewidth!==void 0&&(this.wireframeLinewidth=t.wireframeLinewidth),t.wireframeLinecap!==void 0&&(this.wireframeLinecap=t.wireframeLinecap),t.wireframeLinejoin!==void 0&&(this.wireframeLinejoin=t.wireframeLinejoin),t.rotation!==void 0&&(this.rotation=t.rotation),t.linewidth!==void 0&&(this.linewidth=t.linewidth),t.linecap!==void 0&&(this.linecap=t.linecap),t.linejoin!==void 0&&(this.linejoin=t.linejoin),t.dashSize!==void 0&&(this.dashSize=t.dashSize),t.gapSize!==void 0&&(this.gapSize=t.gapSize),t.scale!==void 0&&(this.scale=t.scale),t.polygonOffset!==void 0&&(this.polygonOffset=t.polygonOffset),t.polygonOffsetFactor!==void 0&&(this.polygonOffsetFactor=t.polygonOffsetFactor),t.polygonOffsetUnits!==void 0&&(this.polygonOffsetUnits=t.polygonOffsetUnits),t.dithering!==void 0&&(this.dithering=t.dithering),t.alphaToCoverage!==void 0&&(this.alphaToCoverage=t.alphaToCoverage),t.premultipliedAlpha!==void 0&&(this.premultipliedAlpha=t.premultipliedAlpha),t.forceSinglePass!==void 0&&(this.forceSinglePass=t.forceSinglePass),t.allowOverride!==void 0&&(this.allowOverride=t.allowOverride),t.visible!==void 0&&(this.visible=t.visible),t.toneMapped!==void 0&&(this.toneMapped=t.toneMapped),t.userData!==void 0&&(this.userData=t.userData),t.vertexColors!==void 0&&(typeof t.vertexColors=="number"?this.vertexColors=t.vertexColors>0:this.vertexColors=t.vertexColors),t.size!==void 0&&(this.size=t.size),t.sizeAttenuation!==void 0&&(this.sizeAttenuation=t.sizeAttenuation),t.map!==void 0&&(this.map=n[t.map]||null),t.matcap!==void 0&&(this.matcap=n[t.matcap]||null),t.alphaMap!==void 0&&(this.alphaMap=n[t.alphaMap]||null),t.bumpMap!==void 0&&(this.bumpMap=n[t.bumpMap]||null),t.bumpScale!==void 0&&(this.bumpScale=t.bumpScale),t.normalMap!==void 0&&(this.normalMap=n[t.normalMap]||null),t.normalMapType!==void 0&&(this.normalMapType=t.normalMapType),t.normalScale!==void 0){let i=t.normalScale;Array.isArray(i)===!1&&(i=[i,i]),this.normalScale=new Qt().fromArray(i)}return t.displacementMap!==void 0&&(this.displacementMap=n[t.displacementMap]||null),t.displacementScale!==void 0&&(this.displacementScale=t.displacementScale),t.displacementBias!==void 0&&(this.displacementBias=t.displacementBias),t.roughnessMap!==void 0&&(this.roughnessMap=n[t.roughnessMap]||null),t.metalnessMap!==void 0&&(this.metalnessMap=n[t.metalnessMap]||null),t.emissiveMap!==void 0&&(this.emissiveMap=n[t.emissiveMap]||null),t.emissiveIntensity!==void 0&&(this.emissiveIntensity=t.emissiveIntensity),t.specularMap!==void 0&&(this.specularMap=n[t.specularMap]||null),t.specularIntensityMap!==void 0&&(this.specularIntensityMap=n[t.specularIntensityMap]||null),t.specularColorMap!==void 0&&(this.specularColorMap=n[t.specularColorMap]||null),t.envMap!==void 0&&(this.envMap=n[t.envMap]||null),t.envMapRotation!==void 0&&this.envMapRotation.fromArray(t.envMapRotation),t.envMapIntensity!==void 0&&(this.envMapIntensity=t.envMapIntensity),t.reflectivity!==void 0&&(this.reflectivity=t.reflectivity),t.refractionRatio!==void 0&&(this.refractionRatio=t.refractionRatio),t.lightMap!==void 0&&(this.lightMap=n[t.lightMap]||null),t.lightMapIntensity!==void 0&&(this.lightMapIntensity=t.lightMapIntensity),t.aoMap!==void 0&&(this.aoMap=n[t.aoMap]||null),t.aoMapIntensity!==void 0&&(this.aoMapIntensity=t.aoMapIntensity),t.gradientMap!==void 0&&(this.gradientMap=n[t.gradientMap]||null),t.clearcoatMap!==void 0&&(this.clearcoatMap=n[t.clearcoatMap]||null),t.clearcoatRoughnessMap!==void 0&&(this.clearcoatRoughnessMap=n[t.clearcoatRoughnessMap]||null),t.clearcoatNormalMap!==void 0&&(this.clearcoatNormalMap=n[t.clearcoatNormalMap]||null),t.clearcoatNormalScale!==void 0&&(this.clearcoatNormalScale=new Qt().fromArray(t.clearcoatNormalScale)),t.diffuseRoughnessMap!==void 0&&(this.diffuseRoughnessMap=n[t.diffuseRoughnessMap]||null),t.iridescenceMap!==void 0&&(this.iridescenceMap=n[t.iridescenceMap]||null),t.iridescenceThicknessMap!==void 0&&(this.iridescenceThicknessMap=n[t.iridescenceThicknessMap]||null),t.transmissionMap!==void 0&&(this.transmissionMap=n[t.transmissionMap]||null),t.thicknessMap!==void 0&&(this.thicknessMap=n[t.thicknessMap]||null),t.anisotropyMap!==void 0&&(this.anisotropyMap=n[t.anisotropyMap]||null),t.sheenColorMap!==void 0&&(this.sheenColorMap=n[t.sheenColorMap]||null),t.sheenRoughnessMap!==void 0&&(this.sheenRoughnessMap=n[t.sheenRoughnessMap]||null),this}clone(){return new this.constructor().copy(this)}copy(t){this.name=t.name,this.blending=t.blending,this.side=t.side,this.vertexColors=t.vertexColors,this.opacity=t.opacity,this.transparent=t.transparent,this.blendSrc=t.blendSrc,this.blendDst=t.blendDst,this.blendEquation=t.blendEquation,this.blendSrcAlpha=t.blendSrcAlpha,this.blendDstAlpha=t.blendDstAlpha,this.blendEquationAlpha=t.blendEquationAlpha,this.blendColor.copy(t.blendColor),this.blendAlpha=t.blendAlpha,this.depthFunc=t.depthFunc,this.depthTest=t.depthTest,this.depthWrite=t.depthWrite,this.stencilWriteMask=t.stencilWriteMask,this.stencilFunc=t.stencilFunc,this.stencilRef=t.stencilRef,this.stencilFuncMask=t.stencilFuncMask,this.stencilFail=t.stencilFail,this.stencilZFail=t.stencilZFail,this.stencilZPass=t.stencilZPass,this.stencilWrite=t.stencilWrite;let n=t.clippingPlanes,i=null;if(n!==null){let s=n.length;i=new Array(s);for(let a=0;a!==s;++a)i[a]=n[a].clone()}return this.clippingPlanes=i,this.clipIntersection=t.clipIntersection,this.clipShadows=t.clipShadows,this.shadowSide=t.shadowSide,this.colorWrite=t.colorWrite,this.precision=t.precision,this.polygonOffset=t.polygonOffset,this.polygonOffsetFactor=t.polygonOffsetFactor,this.polygonOffsetUnits=t.polygonOffsetUnits,this.dithering=t.dithering,this.alphaTest=t.alphaTest,this.alphaHash=t.alphaHash,this.alphaToCoverage=t.alphaToCoverage,this.premultipliedAlpha=t.premultipliedAlpha,this.forceSinglePass=t.forceSinglePass,this.allowOverride=t.allowOverride,this.visible=t.visible,this.toneMapped=t.toneMapped,this.userData=JSON.parse(JSON.stringify(t.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(t){t===!0&&this.version++}},Xs=new G,h0=new G,Kh=new G,Jh=new G,Rc=class{constructor(t=new G,n=new G(0,0,-1)){this.origin=t,this.direction=n}set(t,n){return this.origin.copy(t),this.direction.copy(n),this}copy(t){return this.origin.copy(t.origin),this.direction.copy(t.direction),this}at(t,n){return n.copy(this.origin).addScaledVector(this.direction,t)}lookAt(t){return this.direction.copy(t).sub(this.origin).normalize(),this}recast(t){return this.origin.copy(this.at(t,Xs)),this}closestPointToPoint(t,n){n.subVectors(t,this.origin);let i=n.dot(this.direction);return i<0?n.copy(this.origin):n.copy(this.origin).addScaledVector(this.direction,i)}distanceToPoint(t){return Math.sqrt(this.distanceSqToPoint(t))}distanceSqToPoint(t){let n=Xs.subVectors(t,this.origin).dot(this.direction);return n<0?this.origin.distanceToSquared(t):(Xs.copy(this.origin).addScaledVector(this.direction,n),Xs.distanceToSquared(t))}distanceSqToSegment(t,n,i,s){h0.copy(t).add(n).multiplyScalar(.5),Kh.copy(n).sub(t).normalize(),Jh.copy(this.origin).sub(h0);let a=t.distanceTo(n)*.5,r=-this.direction.dot(Kh),o=Jh.dot(this.direction),l=-Jh.dot(Kh),c=Jh.lengthSq(),f=Math.abs(1-r*r),p,u,d,v;if(f>0)if(p=r*l-o,u=r*o-l,v=a*f,p>=0)if(u>=-v)if(u<=v){let S=1/f;p*=S,u*=S,d=p*(p+r*u+2*o)+u*(r*p+u+2*l)+c}else u=a,p=Math.max(0,-(r*u+o)),d=-p*p+u*(u+2*l)+c;else u=-a,p=Math.max(0,-(r*u+o)),d=-p*p+u*(u+2*l)+c;else u<=-v?(p=Math.max(0,-(-r*a+o)),u=p>0?-a:Math.min(Math.max(-a,-l),a),d=-p*p+u*(u+2*l)+c):u<=v?(p=0,u=Math.min(Math.max(-a,-l),a),d=u*(u+2*l)+c):(p=Math.max(0,-(r*a+o)),u=p>0?a:Math.min(Math.max(-a,-l),a),d=-p*p+u*(u+2*l)+c);else u=r>0?-a:a,p=Math.max(0,-(r*u+o)),d=-p*p+u*(u+2*l)+c;return i&&i.copy(this.origin).addScaledVector(this.direction,p),s&&s.copy(h0).addScaledVector(Kh,u),d}intersectSphere(t,n){if(t.radius<0)return null;Xs.subVectors(t.center,this.origin);let i=Xs.dot(this.direction),s=Xs.dot(Xs)-i*i,a=t.radius*t.radius;if(s>a)return null;let r=Math.sqrt(a-s),o=i-r,l=i+r;return l<0?null:o<0?this.at(l,n):this.at(o,n)}intersectsSphere(t){return t.radius<0?!1:this.distanceSqToPoint(t.center)<=t.radius*t.radius}distanceToPlane(t){let n=t.normal.dot(this.direction);if(n===0)return t.distanceToPoint(this.origin)===0?0:null;let i=-(this.origin.dot(t.normal)+t.constant)/n;return i>=0?i:null}intersectPlane(t,n){let i=this.distanceToPlane(t);return i===null?null:this.at(i,n)}intersectsPlane(t){let n=t.distanceToPoint(this.origin);return n===0||t.normal.dot(this.direction)*n<0}intersectBox(t,n){let i,s,a,r,o,l,c=1/this.direction.x,f=1/this.direction.y,p=1/this.direction.z,u=this.origin;return c>=0?(i=(t.min.x-u.x)*c,s=(t.max.x-u.x)*c):(i=(t.max.x-u.x)*c,s=(t.min.x-u.x)*c),f>=0?(a=(t.min.y-u.y)*f,r=(t.max.y-u.y)*f):(a=(t.max.y-u.y)*f,r=(t.min.y-u.y)*f),i>r||a>s||((a>i||isNaN(i))&&(i=a),(r<s||isNaN(s))&&(s=r),p>=0?(o=(t.min.z-u.z)*p,l=(t.max.z-u.z)*p):(o=(t.max.z-u.z)*p,l=(t.min.z-u.z)*p),i>l||o>s)||((o>i||i!==i)&&(i=o),(l<s||s!==s)&&(s=l),s<0)?null:this.at(i>=0?i:s,n)}intersectsBox(t){return this.intersectBox(t,Xs)!==null}intersectTriangle(t,n,i,s,a){let r=this.origin,o=this.direction,l=o.x,c=o.y,f=o.z,p=t.x-r.x,u=t.y-r.y,d=t.z-r.z,v=n.x-r.x,S=n.y-r.y,m=n.z-r.z,h=i.x-r.x,g=i.y-r.y,y=i.z-r.z,x=Math.abs(l),T=Math.abs(c),A=Math.abs(f),_,E,R,C,U,P,k,L,H,Y,X,it;if(x>=T&&x>=A?(R=l,P=p,H=v,it=h,l>=0?(_=c,E=f,C=u,U=d,k=S,L=m,Y=g,X=y):(_=f,E=c,C=d,U=u,k=m,L=S,Y=y,X=g)):T>=A?(R=c,P=u,H=S,it=g,c>=0?(_=f,E=l,C=d,U=p,k=m,L=v,Y=y,X=h):(_=l,E=f,C=p,U=d,k=v,L=m,Y=h,X=y)):(R=f,P=d,H=m,it=y,f>=0?(_=l,E=c,C=p,U=u,k=v,L=S,Y=h,X=g):(_=c,E=l,C=u,U=p,k=S,L=v,Y=g,X=h)),R===0)return null;let K=_/R,nt=E/R,$=1/R,bt=C-K*P,Lt=U-nt*P,Q=k-K*H,dt=L-nt*H,St=Y-K*it,Ct=X-nt*it,pt=St*dt-Ct*Q,Ut=bt*Ct-Lt*St,ye=Q*Lt-dt*bt;if(s){if(pt<0||Ut<0||ye<0)return null}else if((pt<0||Ut<0||ye<0)&&(pt>0||Ut>0||ye>0))return null;let rt=pt+Ut+ye;if(rt===0)return null;let Nt=$*(pt*P+Ut*H+ye*it);return(rt>0?Nt<0:Nt>0)?null:this.at(Nt/rt,a)}applyMatrix4(t){return this.origin.applyMatrix4(t),this.direction.transformDirection(t),this}equals(t){return t.origin.equals(this.origin)&&t.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},el=class extends za{constructor(t){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new te(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Ys,this.combine=C0,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.fog=t.fog,this}},vM=new Oe,Er=new Rc,Qh=new tl,yM=new G,jh=new G,$h=new G,tf=new G,f0=new G,ef=new G,xM=new G,nf=new G,kt=class extends Nn{constructor(t=new ki,n=new el){super(),this.isMesh=!0,this.type="Mesh",this.geometry=t,this.material=n,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(t,n){return super.copy(t,n),t.morphTargetInfluences!==void 0?this.morphTargetInfluences=t.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,t.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}updateMorphTargets(){let n=this.geometry.morphAttributes,i=Object.keys(n);if(i.length>0){let s=n[i[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let a=0,r=s.length;a<r;a++){let o=s[a].name||String(a);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=a}}}}getVertexPosition(t,n){let i=this.geometry,s=i.attributes.position,a=i.morphAttributes.position,r=i.morphTargetsRelative;n.fromBufferAttribute(s,t);let o=this.morphTargetInfluences;if(a&&o){ef.set(0,0,0);for(let l=0,c=a.length;l<c;l++){let f=o[l],p=a[l];f!==0&&(f0.fromBufferAttribute(p,t),r?ef.addScaledVector(f0,f):ef.addScaledVector(f0.sub(n),f))}n.add(ef)}return n}intersectsFrustum(t){return t.intersectsObject(this)}raycast(t,n){let i=this.geometry,s=this.material,a=this.matrixWorld;s!==void 0&&(i.boundingSphere===null&&i.computeBoundingSphere(),Qh.copy(i.boundingSphere),Qh.applyMatrix4(a),Er.copy(t.ray).recast(t.near),!(Qh.containsPoint(Er.origin)===!1&&(Er.intersectSphere(Qh,yM)===null||Er.origin.distanceToSquared(yM)>(t.far-t.near)**2))&&(vM.copy(a).invert(),Er.copy(t.ray).applyMatrix4(vM),!(i.boundingBox!==null&&Er.intersectsBox(i.boundingBox)===!1)&&this._computeIntersections(t,n,Er)))}_computeIntersections(t,n,i){let s,a=this.geometry,r=this.material,o=a.index,l=a.attributes.position,c=a.attributes.uv,f=a.attributes.uv1,p=a.attributes.normal,u=a.groups,d=a.drawRange;if(o!==null)if(Array.isArray(r))for(let v=0,S=u.length;v<S;v++){let m=u[v],h=r[m.materialIndex],g=Math.max(m.start,d.start),y=Math.min(o.count,Math.min(m.start+m.count,d.start+d.count));for(let x=g,T=y;x<T;x+=3){let A=o.getX(x),_=o.getX(x+1),E=o.getX(x+2);s=sf(this,h,t,i,c,f,p,A,_,E),s&&(s.faceIndex=Math.floor(x/3),s.face.materialIndex=m.materialIndex,n.push(s))}}else{let v=Math.max(0,d.start),S=Math.min(o.count,d.start+d.count);for(let m=v,h=S;m<h;m+=3){let g=o.getX(m),y=o.getX(m+1),x=o.getX(m+2);s=sf(this,r,t,i,c,f,p,g,y,x),s&&(s.faceIndex=Math.floor(m/3),n.push(s))}}else if(l!==void 0)if(Array.isArray(r))for(let v=0,S=u.length;v<S;v++){let m=u[v],h=r[m.materialIndex],g=Math.max(m.start,d.start),y=Math.min(l.count,Math.min(m.start+m.count,d.start+d.count));for(let x=g,T=y;x<T;x+=3){let A=x,_=x+1,E=x+2;s=sf(this,h,t,i,c,f,p,A,_,E),s&&(s.faceIndex=Math.floor(x/3),s.face.materialIndex=m.materialIndex,n.push(s))}}else{let v=Math.max(0,d.start),S=Math.min(l.count,d.start+d.count);for(let m=v,h=S;m<h;m+=3){let g=m,y=m+1,x=m+2;s=sf(this,r,t,i,c,f,p,g,y,x),s&&(s.faceIndex=Math.floor(m/3),n.push(s))}}}};Ef=class extends Xn{constructor(t=null,n=1,i=1,s,a,r,o,l,c=hn,f=hn,p,u){super(null,r,o,l,c,f,s,a,p,u),this.isDataTexture=!0,this.image={data:t,width:n,height:i},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}},Tr=new tl,xC=new Qt(.5,.5),af=new G,Ha=class{constructor(t=new Vi,n=new Vi,i=new Vi,s=new Vi,a=new Vi,r=new Vi){this.planes=[t,n,i,s,a,r]}set(t,n,i,s,a,r){let o=this.planes;return o[0].copy(t),o[1].copy(n),o[2].copy(i),o[3].copy(s),o[4].copy(a),o[5].copy(r),this}copy(t){let n=this.planes;for(let i=0;i<6;i++)n[i].copy(t.planes[i]);return this}setFromProjectionMatrix(t,n=Ni,i=!1){let s=this.planes,a=t.elements,r=a[0],o=a[1],l=a[2],c=a[3],f=a[4],p=a[5],u=a[6],d=a[7],v=a[8],S=a[9],m=a[10],h=a[11],g=a[12],y=a[13],x=a[14],T=a[15];if(s[0].setComponents(c-r,d-f,h-v,T-g).normalize(),s[1].setComponents(c+r,d+f,h+v,T+g).normalize(),s[2].setComponents(c+o,d+p,h+S,T+y).normalize(),s[3].setComponents(c-o,d-p,h-S,T-y).normalize(),i)s[4].setComponents(l,u,m,x).normalize(),s[5].setComponents(c-l,d-u,h-m,T-x).normalize();else if(s[4].setComponents(c-l,d-u,h-m,T-x).normalize(),n===Ni)s[5].setComponents(c+l,d+u,h+m,T+x).normalize();else if(n===Ko)s[5].setComponents(l,u,m,x).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+n);return this}intersectsObject(t){if(t.boundingSphere!==void 0)t.boundingSphere===null&&t.computeBoundingSphere(),Tr.copy(t.boundingSphere).applyMatrix4(t.matrixWorld);else{let n=t.geometry;n.boundingSphere===null&&n.computeBoundingSphere(),Tr.copy(n.boundingSphere).applyMatrix4(t.matrixWorld)}return this.intersectsSphere(Tr)}intersectsSprite(t){Tr.center.set(0,0,0);let n=xC.distanceTo(t.center);return Tr.radius=.7071067811865476+n,Tr.applyMatrix4(t.matrixWorld),this.intersectsSphere(Tr)}intersectsSphere(t){let n=this.planes,i=t.center,s=-t.radius;for(let a=0;a<6;a++)if(n[a].distanceToPoint(i)<s)return!1;return!0}intersectsBox(t){let n=this.planes;for(let i=0;i<6;i++){let s=n[i];if(af.x=s.normal.x>0?t.max.x:t.min.x,af.y=s.normal.y>0?t.max.y:t.min.y,af.z=s.normal.z>0?t.max.z:t.min.z,s.distanceToPoint(af)<0)return!1}return!0}containsPoint(t){let n=this.planes;for(let i=0;i<6;i++)if(n[i].distanceToPoint(t)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}},SM=new Oe,Tf=class e{constructor(){this.coordinateSystem=Ni,this._frustums=[],this._count=0}setFromArrayCamera(t){let n=t.cameras,i=this._frustums;for(let s=0;s<n.length;s++){let a=n[s];SM.multiplyMatrices(a.projectionMatrix,a.matrixWorldInverse),i[s]===void 0&&(i[s]=new Ha),i[s].setFromProjectionMatrix(SM,a.coordinateSystem,a.reversedDepth)}return this._count=n.length,this}getFrustum(t){return this._frustums[t]}intersectsObject(t){let n=this._frustums;for(let i=0;i<this._count;i++)if(n[i].intersectsObject(t))return!0;return!1}intersectsSprite(t){let n=this._frustums;for(let i=0;i<this._count;i++)if(n[i].intersectsSprite(t))return!0;return!1}intersectsSphere(t){let n=this._frustums;for(let i=0;i<this._count;i++)if(n[i].intersectsSphere(t))return!0;return!1}intersectsBox(t){let n=this._frustums;for(let i=0;i<this._count;i++)if(n[i].intersectsBox(t))return!0;return!1}containsPoint(t){let n=this._frustums;for(let i=0;i<this._count;i++)if(n[i].containsPoint(t))return!0;return!1}copy(t){this.coordinateSystem=t.coordinateSystem;let n=this._frustums,i=t._frustums;for(let s=0;s<t._count;s++)n[s]===void 0&&(n[s]=new Ha),n[s].copy(i[s]);return this._count=t._count,this}clone(){return new e().copy(this)}},Nc=class extends Xn{constructor(t=[],n=Nr,i,s,a,r,o,l,c,f){super(t,n,i,s,a,r,o,l,c,f),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(t){this.image=t}},nl=class extends Xn{constructor(t,n,i,s,a,r,o,l,c){super(t,n,i,s,a,r,o,l,c),this.isCanvasTexture=!0,this.needsUpdate=!0}},Zs=class extends Xn{constructor(t,n,i=Xi,s,a,r,o=hn,l=hn,c,f=qs,p=1){if(f!==qs&&f!==Js)throw new Error("THREE.DepthTexture: format must be either THREE.DepthFormat or THREE.DepthStencilFormat");let u={width:t,height:n,depth:p};super(u,s,a,r,o,l,f,i,c),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(t){return super.copy(t),this.source=new Qo(Object.assign({},t.image)),this.compareFunction=t.compareFunction,this}toJSON(t){let n=super.toJSON(t);return n.compareFunction=this.compareFunction,n}},Dc=class extends Zs{constructor(t,n=Xi,i=Nr,s,a,r=hn,o=hn,l,c=qs){let f={width:t,height:t,depth:1},p=[f,f,f,f,f,f];super(t,t,n,i,s,a,r,o,l,c),this.image=p,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(t){this.image=t}},Lc=class extends Xn{constructor(t=null){super(),this.sourceTexture=t,this.isExternalTexture=!0}copy(t){return super.copy(t),this.sourceTexture=t.sourceTexture,this}},tn=class e extends ki{constructor(t=1,n=1,i=1,s=1,a=1,r=1){super(),this.type="BoxGeometry",this.parameters={width:t,height:n,depth:i,widthSegments:s,heightSegments:a,depthSegments:r};let o=this;s=Math.floor(s),a=Math.floor(a),r=Math.floor(r);let l=[],c=[],f=[],p=[],u=0,d=0;v("z","y","x",-1,-1,i,n,t,r,a,0),v("z","y","x",1,-1,i,n,-t,r,a,1),v("x","z","y",1,1,t,i,n,s,r,2),v("x","z","y",1,-1,t,i,-n,s,r,3),v("x","y","z",1,-1,t,n,i,s,a,4),v("x","y","z",-1,-1,t,n,-i,s,a,5),this.setIndex(l),this.setAttribute("position",new We(c,3)),this.setAttribute("normal",new We(f,3)),this.setAttribute("uv",new We(p,2));function v(S,m,h,g,y,x,T,A,_,E,R){let C=x/_,U=T/E,P=x/2,k=T/2,L=A/2,H=_+1,Y=E+1,X=0,it=0,K=new G;for(let nt=0;nt<Y;nt++){let $=nt*U-k;for(let bt=0;bt<H;bt++){let Lt=bt*C-P;K[S]=Lt*g,K[m]=$*y,K[h]=L,c.push(K.x,K.y,K.z),K[S]=0,K[m]=0,K[h]=A>0?1:-1,f.push(K.x,K.y,K.z),p.push(bt/_),p.push(1-nt/E),X+=1}}for(let nt=0;nt<E;nt++)for(let $=0;$<_;$++){let bt=u+$+H*nt,Lt=u+$+H*(nt+1),Q=u+($+1)+H*(nt+1),dt=u+($+1)+H*nt;l.push(bt,Lt,dt),l.push(Lt,Q,dt),it+=6}o.addGroup(d,it,R),d+=it,u+=X}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new e(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}},Dn=class e extends ki{constructor(t=1,n=1,i=1,s=32,a=1,r=!1,o=0,l=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:t,radiusBottom:n,height:i,radialSegments:s,heightSegments:a,openEnded:r,thetaStart:o,thetaLength:l};let c=this;s=Math.floor(s),a=Math.floor(a);let f=[],p=[],u=[],d=[],v=0,S=[],m=i/2,h=0;g(),r===!1&&(t>0&&y(!0),n>0&&y(!1)),this.setIndex(f),this.setAttribute("position",new We(p,3)),this.setAttribute("normal",new We(u,3)),this.setAttribute("uv",new We(d,2));function g(){let x=new G,T=new G,A=0,_=(n-t)/i;for(let E=0;E<=a;E++){let R=[],C=E/a,U=C*(n-t)+t;for(let P=0;P<=s;P++){let k=P/s,L=k*l+o,H=Math.sin(L),Y=Math.cos(L);T.x=U*H,T.y=-C*i+m,T.z=U*Y,p.push(T.x,T.y,T.z),x.set(H,_,Y).normalize(),u.push(x.x,x.y,x.z),d.push(k,1-C),R.push(v++)}S.push(R)}for(let E=0;E<s;E++)for(let R=0;R<a;R++){let C=S[R][E],U=S[R+1][E],P=S[R+1][E+1],k=S[R][E+1];(t>0||R!==0)&&(f.push(C,U,k),A+=3),(n>0||R!==a-1)&&(f.push(U,P,k),A+=3)}c.addGroup(h,A,0),h+=A}function y(x){let T=v,A=new Qt,_=new G,E=0,R=x===!0?t:n,C=x===!0?1:-1;for(let P=1;P<=s;P++)p.push(0,m*C,0),u.push(0,C,0),d.push(.5,.5),v++;let U=v;for(let P=0;P<=s;P++){let L=P/s*l+o,H=Math.cos(L),Y=Math.sin(L);_.x=R*Y,_.y=m*C,_.z=R*H,p.push(_.x,_.y,_.z),u.push(0,C,0),A.x=H*.5+.5,A.y=Y*.5*C+.5,d.push(A.x,A.y),v++}for(let P=0;P<s;P++){let k=T+P,L=U+P;x===!0?f.push(L,L+1,k):f.push(L+1,L,k),E+=3}c.addGroup(h,E,x===!0?1:2),h+=E}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new e(t.radiusTop,t.radiusBottom,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}},Ga=class e extends ki{constructor(t=1,n=1,i=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:t,height:n,widthSegments:i,heightSegments:s};let a=t/2,r=n/2,o=Math.floor(i),l=Math.floor(s),c=o+1,f=l+1,p=t/o,u=n/l,d=[],v=[],S=[],m=[];for(let h=0;h<f;h++){let g=h*u-r;for(let y=0;y<c;y++){let x=y*p-a;v.push(x,-g,0),S.push(0,0,1),m.push(y/o),m.push(1-h/l)}}for(let h=0;h<l;h++)for(let g=0;g<o;g++){let y=g+c*h,x=g+c*(h+1),T=g+1+c*(h+1),A=g+1+c*h;d.push(y,x,A),d.push(x,T,A)}this.setIndex(d),this.setAttribute("position",new We(v,3)),this.setAttribute("normal",new We(S,3)),this.setAttribute("uv",new We(m,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new e(t.width,t.height,t.widthSegments,t.heightSegments)}},ms=class e extends ki{constructor(t=1,n=32,i=16,s=0,a=Math.PI*2,r=0,o=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:t,widthSegments:n,heightSegments:i,phiStart:s,phiLength:a,thetaStart:r,thetaLength:o},n=Math.max(3,Math.floor(n)),i=Math.max(2,Math.floor(i));let l=Math.min(r+o,Math.PI),c=0,f=[],p=new G,u=new G,d=[],v=[],S=[],m=[];for(let h=0;h<=i;h++){let g=[],y=h/i,x=r+y*o,T=t*Math.cos(x),A=Math.sqrt(t*t-T*T),_=0;h===0&&r===0?_=.5/n:h===i&&l===Math.PI&&(_=-.5/n);for(let E=0;E<=n;E++){let R=E/n,C=s+R*a;p.x=-A*Math.cos(C),p.y=T,p.z=A*Math.sin(C),v.push(p.x,p.y,p.z),u.copy(p).normalize(),S.push(u.x,u.y,u.z),m.push(R+_,1-y),g.push(c++)}f.push(g)}for(let h=0;h<i;h++)for(let g=0;g<n;g++){let y=f[h][g+1],x=f[h][g],T=f[h+1][g],A=f[h+1][g+1];(h!==0||r>0)&&d.push(y,x,A),(h!==i-1||l<Math.PI)&&d.push(x,T,A)}this.setIndex(d),this.setAttribute("position",new We(v,3)),this.setAttribute("normal",new We(S,3)),this.setAttribute("uv",new We(m,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new e(t.radius,t.widthSegments,t.heightSegments,t.phiStart,t.phiLength,t.thetaStart,t.thetaLength)}},il=class e extends ki{constructor(t=1,n=.4,i=12,s=48,a=Math.PI*2,r=0,o=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:t,tube:n,radialSegments:i,tubularSegments:s,arc:a,thetaStart:r,thetaLength:o},i=Math.floor(i),s=Math.floor(s);let l=[],c=[],f=[],p=[],u=new G,d=new G,v=new G;for(let S=0;S<=i;S++){let m=r+S/i*o;for(let h=0;h<=s;h++){let g=h/s*a;d.x=(t+n*Math.cos(m))*Math.cos(g),d.y=(t+n*Math.cos(m))*Math.sin(g),d.z=n*Math.sin(m),c.push(d.x,d.y,d.z),u.x=t*Math.cos(g),u.y=t*Math.sin(g),v.subVectors(d,u).normalize(),f.push(v.x,v.y,v.z),p.push(h/s),p.push(S/i)}}for(let S=1;S<=i;S++)for(let m=1;m<=s;m++){let h=(s+1)*S+m-1,g=(s+1)*(S-1)+m-1,y=(s+1)*(S-1)+m,x=(s+1)*S+m;l.push(h,g,x),l.push(g,y,x)}this.setIndex(l),this.setAttribute("position",new We(c,3)),this.setAttribute("normal",new We(f,3)),this.setAttribute("uv",new We(p,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new e(t.radius,t.tube,t.radialSegments,t.tubularSegments,t.arc,t.thetaStart,t.thetaLength)}};m1={clone:Lr,merge:Ln},bC=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,MC=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,gs=class extends za{constructor(t){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=bC,this.fragmentShader=MC,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,t!==void 0&&this.setValues(t)}copy(t){return super.copy(t),this.fragmentShader=t.fragmentShader,this.vertexShader=t.vertexShader,this.uniforms=Lr(t.uniforms),this.uniformsGroups=SC(t.uniformsGroups),this.defines=Object.assign({},t.defines),this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.fog=t.fog,this.lights=t.lights,this.clipping=t.clipping,this.extensions=Object.assign({},t.extensions),this.glslVersion=t.glslVersion,this.defaultAttributeValues=Object.assign({},t.defaultAttributeValues),this.index0AttributeName=t.index0AttributeName,this.uniformsNeedUpdate=t.uniformsNeedUpdate,this}toJSON(t){let n=super.toJSON(t);n.glslVersion=this.glslVersion,n.uniforms={};for(let s in this.uniforms){let r=this.uniforms[s].value;r&&r.isTexture?n.uniforms[s]={type:"t",value:r.toJSON(t).uuid}:r&&r.isColor?n.uniforms[s]={type:"c",value:r.getHex()}:r&&r.isVector2?n.uniforms[s]={type:"v2",value:r.toArray()}:r&&r.isVector3?n.uniforms[s]={type:"v3",value:r.toArray()}:r&&r.isVector4?n.uniforms[s]={type:"v4",value:r.toArray()}:r&&r.isMatrix3?n.uniforms[s]={type:"m3",value:r.toArray()}:r&&r.isMatrix4?n.uniforms[s]={type:"m4",value:r.toArray()}:n.uniforms[s]={value:r}}Object.keys(this.defines).length>0&&(n.defines=this.defines),n.vertexShader=this.vertexShader,n.fragmentShader=this.fragmentShader,n.lights=this.lights,n.clipping=this.clipping;let i={};for(let s in this.extensions)this.extensions[s]===!0&&(i[s]=!0);return Object.keys(i).length>0&&(n.extensions=i),n}fromJSON(t,n){if(super.fromJSON(t,n),t.uniforms!==void 0)for(let i in t.uniforms){let s=t.uniforms[i];switch(this.uniforms[i]={},s.type){case"t":this.uniforms[i].value=n[s.value]||null;break;case"c":this.uniforms[i].value=new te().setHex(s.value);break;case"v2":this.uniforms[i].value=new Qt().fromArray(s.value);break;case"v3":this.uniforms[i].value=new G().fromArray(s.value);break;case"v4":this.uniforms[i].value=new Be().fromArray(s.value);break;case"m3":this.uniforms[i].value=new zt().fromArray(s.value);break;case"m4":this.uniforms[i].value=new Oe().fromArray(s.value);break;default:this.uniforms[i].value=s.value}}if(t.defines!==void 0&&(this.defines=t.defines),t.vertexShader!==void 0&&(this.vertexShader=t.vertexShader),t.fragmentShader!==void 0&&(this.fragmentShader=t.fragmentShader),t.glslVersion!==void 0&&(this.glslVersion=t.glslVersion),t.extensions!==void 0)for(let i in t.extensions)this.extensions[i]=t.extensions[i];return t.lights!==void 0&&(this.lights=t.lights),t.clipping!==void 0&&(this.clipping=t.clipping),this}},Af=class extends gs{constructor(t){super(t),this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}},Va=class extends za{constructor(t){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new te(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new te(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Cd,this.normalScale=new Qt(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Ys,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.defines={STANDARD:""},this.color.copy(t.color),this.roughness=t.roughness,this.metalness=t.metalness,this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.roughnessMap=t.roughnessMap,this.metalnessMap=t.metalnessMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.envMapIntensity=t.envMapIntensity,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}},wf=class extends za{constructor(t){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=t1,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(t)}copy(t){return super.copy(t),this.depthPacking=t.depthPacking,this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this}},Cf=class extends za{constructor(t){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(t)}copy(t){return super.copy(t),this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this}};ka=class{constructor(t,n,i,s){this.parameterPositions=t,this._cachedIndex=0,this.resultBuffer=s!==void 0?s:new n.constructor(i),this.sampleValues=n,this.valueSize=i,this.settings=null,this.DefaultSettings_={}}evaluate(t){let n=this.parameterPositions,i=this._cachedIndex,s=n[i],a=n[i-1];t:{e:{let r;n:{i:if(!(t<s)){for(let o=i+2;;){if(s===void 0){if(t<a)break i;return i=n.length,this._cachedIndex=i,this.copySampleValue_(i-1)}if(i===o)break;if(a=s,s=n[++i],t<s)break e}r=n.length;break n}if(!(t>=a)){let o=n[1];t<o&&(i=2,a=o);for(let l=i-2;;){if(a===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(i===l)break;if(s=a,a=n[--i-1],t>=a)break e}r=i,i=0;break n}break t}for(;i<r;){let o=i+r>>>1;t<n[o]?r=o:i=o+1}if(s=n[i],a=n[i-1],a===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(s===void 0)return i=n.length,this._cachedIndex=i,this.copySampleValue_(i-1)}this._cachedIndex=i,this.intervalChanged_(i,a,s)}return this.interpolate_(i,a,t,s)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(t){let n=this.resultBuffer,i=this.sampleValues,s=this.valueSize,a=t*s;for(let r=0;r!==s;++r)n[r]=i[a+r];return n}interpolate_(){throw new Error("THREE.Interpolant: Call to abstract method.")}intervalChanged_(){}},Rf=class extends ka{constructor(t,n,i,s){super(t,n,i,s),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:m0,endingEnd:m0}}intervalChanged_(t,n,i){let s=this.parameterPositions,a=t-2,r=t+1,o=s[a],l=s[r];if(o===void 0)switch(this.getSettings_().endingStart){case g0:a=t,o=2*n-i;break;case _0:a=s.length-2,o=n+s[a]-s[a+1];break;default:a=t,o=i}if(l===void 0)switch(this.getSettings_().endingEnd){case g0:r=t,l=2*i-n;break;case _0:r=1,l=i+s[1]-s[0];break;default:r=t-1,l=n}let c=(i-n)*.5,f=this.valueSize;this._weightPrev=c/(n-o),this._weightNext=c/(l-i),this._offsetPrev=a*f,this._offsetNext=r*f}interpolate_(t,n,i,s){let a=this.resultBuffer,r=this.sampleValues,o=this.valueSize,l=t*o,c=l-o,f=this._offsetPrev,p=this._offsetNext,u=this._weightPrev,d=this._weightNext,v=(i-n)/(s-n),S=v*v,m=S*v,h=-u*m+2*u*S-u*v,g=(1+u)*m+(-1.5-2*u)*S+(-.5+u)*v+1,y=(-1-d)*m+(1.5+d)*S+.5*v,x=d*m-d*S;for(let T=0;T!==o;++T)a[T]=h*r[f+T]+g*r[c+T]+y*r[l+T]+x*r[p+T];return a}},Nf=class extends ka{constructor(t,n,i,s){super(t,n,i,s)}interpolate_(t,n,i,s){let a=this.resultBuffer,r=this.sampleValues,o=this.valueSize,l=t*o,c=l-o,f=(i-n)/(s-n),p=1-f;for(let u=0;u!==o;++u)a[u]=r[c+u]*p+r[l+u]*f;return a}},Df=class extends ka{constructor(t,n,i,s){super(t,n,i,s)}interpolate_(t){return this.copySampleValue_(t-1)}},Lf=class extends ka{interpolate_(t,n,i,s){let a=this.resultBuffer,r=this.sampleValues,o=this.valueSize,l=t*o,c=l-o,f=this.inTangents,p=this.outTangents;if(!f||!p){let v=(i-n)/(s-n),S=1-v;for(let m=0;m!==o;++m)a[m]=r[c+m]*S+r[l+m]*v;return a}let u=o*2,d=t-1;for(let v=0;v!==o;++v){let S=r[c+v],m=r[l+v],h=d*u+v*2,g=p[h],y=p[h+1],x=t*u+v*2,T=f[x],A=f[x+1],_=TC(i,n,g,T,s);a[v]=g1(_,S,y,A,m)}return a}};_i=class{constructor(t,n,i,s){if(t===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(n===void 0||n.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+t);this.name=t,this.times=Xo(n,this.TimeBufferType),this.values=Xo(i,this.ValueBufferType),this.setInterpolation(s||this.DefaultInterpolation)}static toJSON(t){let n=t.constructor,i;if(n.toJSON!==this.toJSON)i=n.toJSON(t);else{i={name:t.name,times:Xo(t.times,Array),values:Xo(t.values,Array)};let s=t.getInterpolation();s!==t.DefaultInterpolation&&(i.interpolation=s),rf(t.settings)&&(i.settings={inTangents:Xo(t.settings.inTangents,Array),outTangents:Xo(t.settings.outTangents,Array)})}return i.type=t.ValueTypeName,i}InterpolantFactoryMethodDiscrete(t){return new Df(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodLinear(t){return new Nf(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodSmooth(t){return new Rf(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodBezier(t){let n=new Lf(this.times,this.values,this.getValueSize(),t);return this.settings&&(n.inTangents=this.settings.inTangents,n.outTangents=this.settings.outTangents),n}setInterpolation(t){let n;switch(t){case Sc:n=this.InterpolantFactoryMethodDiscrete;break;case yf:n=this.InterpolantFactoryMethodLinear;break;case cf:n=this.InterpolantFactoryMethodSmooth;break;case p0:n=this.InterpolantFactoryMethodBezier;break}if(n===void 0){let i="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(t!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(i);return Pt("KeyframeTrack:",i),this}return this.createInterpolant=n,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return Sc;case this.InterpolantFactoryMethodLinear:return yf;case this.InterpolantFactoryMethodSmooth:return cf;case this.InterpolantFactoryMethodBezier:return p0}}getValueSize(){return this.values.length/this.times.length}shift(t){if(t!==0){let n=this.times;for(let i=0,s=n.length;i!==s;++i)n[i]+=t;rf(this.settings)&&(MM(this.settings.inTangents,t),MM(this.settings.outTangents,t))}return this}scale(t){if(t!==1){let n=this.times;for(let i=0,s=n.length;i!==s;++i)n[i]*=t;rf(this.settings)&&(EM(this.settings.inTangents,t),EM(this.settings.outTangents,t))}return this}trim(t,n){let i=this.times,s=i.length,a=0,r=s-1;for(;a!==s&&i[a]<t;)++a;for(;r!==-1&&i[r]>n;)--r;if(++r,a!==0||r!==s){a>=r&&(r=Math.max(r,1),a=r-1);let o=this.getValueSize();this.times=i.slice(a,r),this.values=this.values.slice(a*o,r*o)}return this}validate(){let t=!0,n=this.getValueSize();n-Math.floor(n)!==0&&(Bt("KeyframeTrack: Invalid value size in track.",this),t=!1);let i=this.times,s=this.values,a=i.length;a===0&&(Bt("KeyframeTrack: Track is empty.",this),t=!1);let r=null;for(let o=0;o!==a;o++){let l=i[o];if(typeof l=="number"&&isNaN(l)){Bt("KeyframeTrack: Time is not a valid number.",this,o,l),t=!1;break}if(r!==null&&r>l){Bt("KeyframeTrack: Out of order keys.",this,o,l,r),t=!1;break}r=l}if(s!==void 0&&$w(s))for(let o=0,l=s.length;o!==l;++o){let c=s[o];if(isNaN(c)){Bt("KeyframeTrack: Value is not a valid number.",this,o,c),t=!1;break}}return t}optimize(){let t=this.times.slice(),n=this.values.slice(),i=this.getValueSize(),s=this.getInterpolation()===cf,a=t.length-1,r=1;for(let o=1;o<a;++o){let l=!1,c=t[o],f=t[o+1];if(c!==f&&(o!==1||c!==t[0]))if(s)l=!0;else{let p=o*i,u=p-i,d=p+i;for(let v=0;v!==i;++v){let S=n[p+v];if(S!==n[u+v]||S!==n[d+v]){l=!0;break}}}if(l){if(o!==r){t[r]=t[o];let p=o*i,u=r*i;for(let d=0;d!==i;++d)n[u+d]=n[p+d]}++r}}if(a>0){t[r]=t[a];for(let o=a*i,l=r*i,c=0;c!==i;++c)n[l+c]=n[o+c];++r}return r!==t.length?(this.times=t.slice(0,r),this.values=n.slice(0,r*i)):(this.times=t,this.values=n),this}clone(){let t=this.times.slice(),n=this.values.slice(),i=this.constructor,s=new i(this.name,t,n);return s.createInterpolant=this.createInterpolant,rf(this.settings)&&(s.settings={inTangents:this.settings.inTangents.slice(),outTangents:this.settings.outTangents.slice()}),s}};_i.prototype.ValueTypeName="";_i.prototype.TimeBufferType=Float32Array;_i.prototype.ValueBufferType=Float32Array;_i.prototype.DefaultInterpolation=yf;Xa=class extends _i{constructor(t,n,i){super(t,n,i)}};Xa.prototype.ValueTypeName="bool";Xa.prototype.ValueBufferType=Array;Xa.prototype.DefaultInterpolation=Sc;Xa.prototype.InterpolantFactoryMethodLinear=void 0;Xa.prototype.InterpolantFactoryMethodSmooth=void 0;Uf=class extends _i{constructor(t,n,i,s){super(t,n,i,s)}};Uf.prototype.ValueTypeName="color";Of=class extends _i{constructor(t,n,i,s){super(t,n,i,s)}};Of.prototype.ValueTypeName="number";If=class extends ka{constructor(t,n,i,s){super(t,n,i,s)}interpolate_(t,n,i,s){let a=this.resultBuffer,r=this.sampleValues,o=this.valueSize,l=(i-n)/(s-n),c=t*o;for(let f=c+o;c!==f;c+=4)ps.slerpFlat(a,0,r,c-o,r,c,l);return a}},Uc=class extends _i{constructor(t,n,i,s){super(t,n,i,s)}InterpolantFactoryMethodLinear(t){return new If(this.times,this.values,this.getValueSize(),t)}};Uc.prototype.ValueTypeName="quaternion";Uc.prototype.InterpolantFactoryMethodSmooth=void 0;Wa=class extends _i{constructor(t,n,i){super(t,n,i)}};Wa.prototype.ValueTypeName="string";Wa.prototype.ValueBufferType=Array;Wa.prototype.DefaultInterpolation=Sc;Wa.prototype.InterpolantFactoryMethodLinear=void 0;Wa.prototype.InterpolantFactoryMethodSmooth=void 0;Pf=class extends _i{constructor(t,n,i,s){super(t,n,i,s)}};Pf.prototype.ValueTypeName="vector";Ff=class{constructor(t,n,i){let s=this,a=!1,r=0,o=0,l,c=[];this.onStart=void 0,this.onLoad=t,this.onProgress=n,this.onError=i,this._abortController=null,this.itemStart=function(f){o++,a===!1&&s.onStart!==void 0&&s.onStart(f,r,o),a=!0},this.itemEnd=function(f){r++,s.onProgress!==void 0&&s.onProgress(f,r,o),r===o&&(a=!1,s.onLoad!==void 0&&s.onLoad())},this.itemError=function(f){s.onError!==void 0&&s.onError(f)},this.resolveURL=function(f){return f=f.normalize("NFC"),l?l(f):f},this.setURLModifier=function(f){return l=f,this},this.addHandler=function(f,p){return c.push(f,p),this},this.removeHandler=function(f){let p=c.indexOf(f);return p!==-1&&c.splice(p,2),this},this.getHandler=function(f){for(let p=0,u=c.length;p<u;p+=2){let d=c[p],v=c[p+1];if(d.global&&(d.lastIndex=0),d.test(f))return v}return null},this.abort=function(){return this.abortController.abort(),this._abortController=null,this}}get abortController(){return this._abortController||(this._abortController=new AbortController),this._abortController}},_1=new Ff,Bf=class{constructor(t){this.manager=t!==void 0?t:_1,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={},this.priority="auto",this.cache="default",typeof __THREE_DEVTOOLS__!="undefined"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}load(){}loadAsync(t,n){let i=this;return new Promise(function(s,a){i.load(t,s,n,a)})}parse(){}setCrossOrigin(t){return this.crossOrigin=t,this}setWithCredentials(t){return this.withCredentials=t,this}setPath(t){return this.path=t,this}setResourcePath(t){return this.resourcePath=t,this}setRequestHeader(t){return this.requestHeader=t,this}setPriority(t){return this.priority=t,this}setCache(t){return this.cache=t,this}abort(){return this}};Bf.DEFAULT_MATERIAL_NAME="__DEFAULT";Oc=class extends Nn{static registerNode(t){this.prototype._lightNode=t}constructor(t,n=1){super(),this.isLight=!0,this.type="Light",this.color=new te(t),this.intensity=n}copy(t,n){return super.copy(t,n),this.color.copy(t.color),this.intensity=t.intensity,this}toJSON(t){let n=super.toJSON(t);return n.object.color=this.color.getHex(),n.object.intensity=this.intensity,n}},Ic=class extends Oc{constructor(t,n,i){super(t,i),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(Nn.DEFAULT_UP),this.updateMatrix(),this.groundColor=new te(n)}copy(t,n){return super.copy(t,n),this.groundColor.copy(t.groundColor),this}toJSON(t){let n=super.toJSON(t);return n.object.groundColor=this.groundColor.getHex(),n}},d0=new Oe,TM=new G,AM=new G,zf=class{constructor(t){this.camera=t,this.intensity=1,this.bias=0,this.biasNode=null,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new Qt(512,512),this.mapType=ti,this.map=null,this.mapPass=null,this.matrix=new Oe,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new Ha,this._frameExtents=new Qt(1,1),this._viewportCount=1,this._viewports=[new Be(0,0,1,1)]}getViewportCount(){return this._viewportCount}getCamera(){return this.camera}getFrustum(){return this._frustum}updateMatrices(t){let n=this.camera;TM.setFromMatrixPosition(t.matrixWorld),n.position.copy(TM),AM.setFromMatrixPosition(t.target.matrixWorld),n.lookAt(AM),n.updateMatrixWorld(),this._updateMatrix(n,this.matrix,this._frustum)}_updateMatrix(t,n,i,s){d0.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse),i.setFromProjectionMatrix(d0,t.coordinateSystem,t.reversedDepth);let a=this._frameExtents,r=s?s.z/a.x:1,o=s?s.w/a.y:1,l=s?s.x/a.x:0,c=s?s.y/a.y:0;t.coordinateSystem===Ko||t.reversedDepth?n.set(.5*r,0,0,.5*r+l,0,.5*o,0,.5*o+c,0,0,1,0,0,0,0,1):n.set(.5*r,0,0,.5*r+l,0,.5*o,0,.5*o+c,0,0,.5,.5,0,0,0,1),n.multiply(d0)}getViewport(t){return this._viewports[t]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(t){return this.camera=t.camera.clone(),this.intensity=t.intensity,this.bias=t.bias,this.radius=t.radius,this.autoUpdate=t.autoUpdate,this.needsUpdate=t.needsUpdate,this.normalBias=t.normalBias,this.blurSamples=t.blurSamples,this.mapSize.copy(t.mapSize),this.mapType=t.mapType,this.biasNode=t.biasNode,this}clone(){return new this.constructor().copy(this)}toJSON(){let t={};return t.intensity=this.intensity,t.bias=this.bias,t.normalBias=this.normalBias,t.radius=this.radius,t.blurSamples=this.blurSamples,t.mapSize=this.mapSize.toArray(),t.mapType=this.mapType,t.camera=this.camera.toJSON(!1).object,delete t.camera.matrix,t}},of=new G,lf=new ps,us=new G,Pc=class extends Nn{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new Oe,this.projectionMatrix=new Oe,this.projectionMatrixInverse=new Oe,this.coordinateSystem=Ni,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(t,n){return super.copy(t,n),this.matrixWorldInverse.copy(t.matrixWorldInverse),this.projectionMatrix.copy(t.projectionMatrix),this.projectionMatrixInverse.copy(t.projectionMatrixInverse),this.coordinateSystem=t.coordinateSystem,this}getWorldDirection(t){return super.getWorldDirection(t).negate()}updateMatrixWorld(t){super.updateMatrixWorld(t),this.matrixWorld.decompose(of,lf,us),us.x===1&&us.y===1&&us.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(of,lf,us.set(1,1,1)).invert()}updateWorldMatrix(t,n,i=!1){super.updateWorldMatrix(t,n,i),this.matrixWorld.decompose(of,lf,us),us.x===1&&us.y===1&&us.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(of,lf,us.set(1,1,1)).invert()}clone(){return new this.constructor().copy(this)}},Pa=new G,wM=new Qt,CM=new Qt,mi=class extends Pc{constructor(t=50,n=1,i=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=t,this.zoom=1,this.near=i,this.far=s,this.focus=10,this.aspect=n,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(t,n){return super.copy(t,n),this.fov=t.fov,this.zoom=t.zoom,this.near=t.near,this.far=t.far,this.focus=t.focus,this.aspect=t.aspect,this.view=t.view===null?null:Object.assign({},t.view),this.filmGauge=t.filmGauge,this.filmOffset=t.filmOffset,this}setFocalLength(t){let n=.5*this.getFilmHeight()/t;this.fov=xf*2*Math.atan(n),this.updateProjectionMatrix()}getFocalLength(){let t=Math.tan(qg*.5*this.fov);return .5*this.getFilmHeight()/t}getEffectiveFOV(){return xf*2*Math.atan(Math.tan(qg*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(t,n,i){Pa.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(Pa.x,Pa.y).multiplyScalar(-t/Pa.z),Pa.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),i.set(Pa.x,Pa.y).multiplyScalar(-t/Pa.z)}getViewSize(t,n){return this.getViewBounds(t,wM,CM),n.subVectors(CM,wM)}setViewOffset(t,n,i,s,a,r){this.aspect=t/n,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=n,this.view.offsetX=i,this.view.offsetY=s,this.view.width=a,this.view.height=r,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=this.near,n=t*Math.tan(qg*.5*this.fov)/this.zoom,i=2*n,s=this.aspect*i,a=-.5*s,r=this.view;if(this.view!==null&&this.view.enabled){let l=r.fullWidth,c=r.fullHeight;a+=r.offsetX*s/l,n-=r.offsetY*i/c,s*=r.width/l,i*=r.height/c}let o=this.filmOffset;o!==0&&(a+=t*o/this.getFilmWidth()),this.projectionMatrix.makePerspective(a,a+s,n,n-i,t,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let n=super.toJSON(t);return n.object.fov=this.fov,n.object.zoom=this.zoom,n.object.near=this.near,n.object.far=this.far,n.object.focus=this.focus,n.object.aspect=this.aspect,this.view!==null&&(n.object.view=Object.assign({},this.view)),n.object.filmGauge=this.filmGauge,n.object.filmOffset=this.filmOffset,n}},wr=class extends Pc{constructor(t=-1,n=1,i=1,s=-1,a=.1,r=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=t,this.right=n,this.top=i,this.bottom=s,this.near=a,this.far=r,this.updateProjectionMatrix()}copy(t,n){return super.copy(t,n),this.left=t.left,this.right=t.right,this.top=t.top,this.bottom=t.bottom,this.near=t.near,this.far=t.far,this.zoom=t.zoom,this.view=t.view===null?null:Object.assign({},t.view),this}setViewOffset(t,n,i,s,a,r){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=n,this.view.offsetX=i,this.view.offsetY=s,this.view.width=a,this.view.height=r,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=(this.right-this.left)/(2*this.zoom),n=(this.top-this.bottom)/(2*this.zoom),i=(this.right+this.left)/2,s=(this.top+this.bottom)/2,a=i-t,r=i+t,o=s+n,l=s-n;if(this.view!==null&&this.view.enabled){let c=(this.right-this.left)/this.view.fullWidth/this.zoom,f=(this.top-this.bottom)/this.view.fullHeight/this.zoom;a+=c*this.view.offsetX,r=a+c*this.view.width,o-=f*this.view.offsetY,l=o-f*this.view.height}this.projectionMatrix.makeOrthographic(a,r,o,l,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let n=super.toJSON(t);return n.object.zoom=this.zoom,n.object.left=this.left,n.object.right=this.right,n.object.top=this.top,n.object.bottom=this.bottom,n.object.near=this.near,n.object.far=this.far,this.view!==null&&(n.object.view=Object.assign({},this.view)),n}},v0=class extends zf{constructor(){super(new wr(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},sl=class extends Oc{constructor(t,n){super(t,n),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(Nn.DEFAULT_UP),this.updateMatrix(),this.target=new Nn,this.shadow=new v0}dispose(){super.dispose(),this.shadow.dispose()}copy(t){return super.copy(t),this.target=t.target.clone(),this.shadow=t.shadow.clone(),this}toJSON(t){let n=super.toJSON(t);return n.object.shadow=this.shadow.toJSON(),n.object.target=this.target.uuid,n}},Wo=-90,qo=1,al=class extends Nn{constructor(t,n,i){super(),this.type="CubeCamera",this.renderTarget=i,this.coordinateSystem=null,this.activeMipmapLevel=0;let s=new mi(Wo,qo,t,n);s.layers=this.layers,this.add(s);let a=new mi(Wo,qo,t,n);a.layers=this.layers,this.add(a);let r=new mi(Wo,qo,t,n);r.layers=this.layers,this.add(r);let o=new mi(Wo,qo,t,n);o.layers=this.layers,this.add(o);let l=new mi(Wo,qo,t,n);l.layers=this.layers,this.add(l);let c=new mi(Wo,qo,t,n);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){let t=this.coordinateSystem,n=this.children.concat(),[i,s,a,r,o,l]=n;for(let c of n)this.remove(c);if(t===Ni)i.up.set(0,1,0),i.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),a.up.set(0,0,-1),a.lookAt(0,1,0),r.up.set(0,0,1),r.lookAt(0,-1,0),o.up.set(0,1,0),o.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(t===Ko)i.up.set(0,-1,0),i.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),a.up.set(0,0,1),a.lookAt(0,1,0),r.up.set(0,0,-1),r.lookAt(0,-1,0),o.up.set(0,-1,0),o.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+t);for(let c of n)this.add(c),c.updateMatrixWorld()}update(t,n){this.parent===null&&this.updateMatrixWorld();let{renderTarget:i,activeMipmapLevel:s}=this;this.coordinateSystem!==t.coordinateSystem&&(this.coordinateSystem=t.coordinateSystem,this.updateCoordinateSystem());let[a,r,o,l,c,f]=this.children,p=t.getRenderTarget(),u=t.getActiveCubeFace(),d=t.getActiveMipmapLevel(),v=t.xr.enabled;t.xr.enabled=!1;let S=i.texture.mipmapsAutoUpdate;i.texture.mipmapsAutoUpdate=!1;let m=!1;t.isWebGLRenderer===!0?m=t.state.buffers.depth.getReversed():m=t.reversedDepthBuffer,t.setRenderTarget(i,0,s),m&&t.autoClear===!1&&t.clearDepth(),t.render(n,a),t.setRenderTarget(i,1,s),m&&t.autoClear===!1&&t.clearDepth(),t.render(n,r),t.setRenderTarget(i,2,s),m&&t.autoClear===!1&&t.clearDepth(),t.render(n,o),t.setRenderTarget(i,3,s),m&&t.autoClear===!1&&t.clearDepth(),t.render(n,l),t.setRenderTarget(i,4,s),m&&t.autoClear===!1&&t.clearDepth(),t.render(n,c),i.texture.mipmapsAutoUpdate=S,t.setRenderTarget(i,5,s),m&&t.autoClear===!1&&t.clearDepth(),t.render(n,f),t.setRenderTarget(p,u,d),t.xr.enabled=v,i.texture.needsPMREMUpdate=!0}},Hf=class extends mi{constructor(t=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=t,this.perCameraFrustumCulled=!1}},J0="\\[\\]\\.:\\/",AC=new RegExp("["+J0+"]","g"),Q0="[^"+J0+"]",wC="[^"+J0.replace("\\.","")+"]",CC=/((?:WC+[\/:])*)/.source.replace("WC",Q0),RC=/(WCOD+)?/.source.replace("WCOD",wC),NC=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",Q0),DC=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",Q0),LC=new RegExp("^"+CC+RC+NC+DC+"$"),UC=["material","materials","bones","map"],y0=class{constructor(t,n,i){let s=i||Ue.parseTrackName(n);this._targetGroup=t,this._bindings=t.subscribe_(n,s)}getValue(t,n){this.bind();let i=this._targetGroup.nCachedObjects_,s=this._bindings[i];s!==void 0&&s.getValue(t,n)}setValue(t,n){let i=this._bindings;for(let s=this._targetGroup.nCachedObjects_,a=i.length;s!==a;++s)i[s].setValue(t,n)}bind(){let t=this._bindings;for(let n=this._targetGroup.nCachedObjects_,i=t.length;n!==i;++n)t[n].bind()}unbind(){let t=this._bindings;for(let n=this._targetGroup.nCachedObjects_,i=t.length;n!==i;++n)t[n].unbind()}},Ue=class e{constructor(t,n,i){this.path=n,this.parsedPath=i||e.parseTrackName(n),this.node=e.findNode(t,this.parsedPath.nodeName),this.rootNode=t,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(t,n,i){return t&&t.isAnimationObjectGroup?new e.Composite(t,n,i):new e(t,n,i)}static sanitizeNodeName(t){return t.replace(/\s/g,"_").replace(AC,"")}static parseTrackName(t){let n=LC.exec(t);if(n===null)throw new Error("THREE.PropertyBinding: Cannot parse trackName: "+t);let i={nodeName:n[2],objectName:n[3],objectIndex:n[4],propertyName:n[5],propertyIndex:n[6]},s=i.nodeName&&i.nodeName.lastIndexOf(".");if(s!==void 0&&s!==-1){let a=i.nodeName.substring(s+1);UC.indexOf(a)!==-1&&(i.nodeName=i.nodeName.substring(0,s),i.objectName=a)}if(i.propertyName===null||i.propertyName.length===0)throw new Error("THREE.PropertyBinding: can not parse propertyName from trackName: "+t);return i}static findNode(t,n){if(n===void 0||n===""||n==="."||n===-1||n===t.name||n===t.uuid)return t;if(t.skeleton){let i=t.skeleton.getBoneByName(n);if(i!==void 0)return i}if(t.children){let i=function(a){for(let r=0;r<a.length;r++){let o=a[r];if(o.name===n||o.uuid===n)return o;let l=i(o.children);if(l)return l}return null},s=i(t.children);if(s)return s}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(t,n){t[n]=this.targetObject[this.propertyName]}_getValue_array(t,n){let i=this.resolvedProperty;for(let s=0,a=i.length;s!==a;++s)t[n++]=i[s]}_getValue_arrayElement(t,n){t[n]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(t,n){this.resolvedProperty.toArray(t,n)}_setValue_direct(t,n){this.targetObject[this.propertyName]=t[n]}_setValue_direct_setNeedsUpdate(t,n){this.targetObject[this.propertyName]=t[n],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(t,n){this.targetObject[this.propertyName]=t[n],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(t,n){let i=this.resolvedProperty;for(let s=0,a=i.length;s!==a;++s)i[s]=t[n++]}_setValue_array_setNeedsUpdate(t,n){let i=this.resolvedProperty;for(let s=0,a=i.length;s!==a;++s)i[s]=t[n++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(t,n){let i=this.resolvedProperty;for(let s=0,a=i.length;s!==a;++s)i[s]=t[n++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(t,n){this.resolvedProperty[this.propertyIndex]=t[n]}_setValue_arrayElement_setNeedsUpdate(t,n){this.resolvedProperty[this.propertyIndex]=t[n],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(t,n){this.resolvedProperty[this.propertyIndex]=t[n],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(t,n){this.resolvedProperty.fromArray(t,n)}_setValue_fromArray_setNeedsUpdate(t,n){this.resolvedProperty.fromArray(t,n),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(t,n){this.resolvedProperty.fromArray(t,n),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(t,n){this.bind(),this.getValue(t,n)}_setValue_unbound(t,n){this.bind(),this.setValue(t,n)}bind(){let t=this.node,n=this.parsedPath,i=n.objectName,s=n.propertyName,a=n.propertyIndex;if(t||(t=e.findNode(this.rootNode,n.nodeName),this.node=t),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!t){Pt("PropertyBinding: No target node found for track: "+this.path+".");return}if(i){let c=n.objectIndex;switch(i){case"materials":if(!t.material){Bt("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.materials){Bt("PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}t=t.material.materials;break;case"bones":if(!t.skeleton){Bt("PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}t=t.skeleton.bones;for(let f=0;f<t.length;f++)if(t[f].name===c){c=f;break}break;case"map":if("map"in t){t=t.map;break}if(!t.material){Bt("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.map){Bt("PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}t=t.material.map;break;default:if(t[i]===void 0){Bt("PropertyBinding: Can not bind to objectName of node undefined.",this);return}t=t[i]}if(c!==void 0){if(t[c]===void 0){Bt("PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,t);return}t=t[c]}}let r=t[s];if(r===void 0){let c=n.nodeName;Bt("PropertyBinding: Trying to update property for track: "+c+"."+s+" but it wasn't found.",t);return}let o=this.Versioning.None;this.targetObject=t,t.isMaterial===!0?o=this.Versioning.NeedsUpdate:t.isObject3D===!0&&(o=this.Versioning.MatrixWorldNeedsUpdate);let l=this.BindingType.Direct;if(a!==void 0){if(s==="morphTargetInfluences"){if(!t.geometry){Bt("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!t.geometry.morphAttributes){Bt("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}t.morphTargetDictionary[a]!==void 0&&(a=t.morphTargetDictionary[a])}l=this.BindingType.ArrayElement,this.resolvedProperty=r,this.propertyIndex=a}else r.fromArray!==void 0&&r.toArray!==void 0?(l=this.BindingType.HasFromToArray,this.resolvedProperty=r):Array.isArray(r)?(l=this.BindingType.EntireArray,this.resolvedProperty=r):this.propertyName=s;this.getValue=this.GetterByBindingType[l],this.setValue=this.SetterByBindingTypeAndVersioning[l][o]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};Ue.Composite=y0;Ue.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};Ue.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};Ue.prototype.GetterByBindingType=[Ue.prototype._getValue_direct,Ue.prototype._getValue_array,Ue.prototype._getValue_arrayElement,Ue.prototype._getValue_toArray];Ue.prototype.SetterByBindingTypeAndVersioning=[[Ue.prototype._setValue_direct,Ue.prototype._setValue_direct_setNeedsUpdate,Ue.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[Ue.prototype._setValue_array,Ue.prototype._setValue_array_setNeedsUpdate,Ue.prototype._setValue_array_setMatrixWorldNeedsUpdate],[Ue.prototype._setValue_arrayElement,Ue.prototype._setValue_arrayElement_setNeedsUpdate,Ue.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[Ue.prototype._setValue_fromArray,Ue.prototype._setValue_fromArray_setNeedsUpdate,Ue.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];GD=new Float32Array(1),RM=new Oe,Fc=class{constructor(t,n,i=0,s=1/0){this.ray=new Rc(t,n),this.near=i,this.far=s,this.camera=null,this.layers=new jo,this.params={Mesh:{},Line:{threshold:1},LOD:{},Points:{threshold:1},Sprite:{}}}set(t,n){this.ray.set(t,n)}setFromCamera(t,n){n.isPerspectiveCamera?(this.ray.origin.setFromMatrixPosition(n.matrixWorld),this.ray.direction.set(t.x,t.y,.5).unproject(n).sub(this.ray.origin).normalize(),this.camera=n):n.isOrthographicCamera?(this.ray.origin.set(t.x,t.y,n.projectionMatrix.elements[14]).unproject(n),this.ray.direction.set(0,0,-1).transformDirection(n.matrixWorld),this.camera=n):Bt("Raycaster: Unsupported camera type: "+n.type)}setFromXRController(t){return RM.identity().extractRotation(t.matrixWorld),this.ray.origin.setFromMatrixPosition(t.matrixWorld),this.ray.direction.set(0,0,-1).applyMatrix4(RM),this}intersectObject(t,n=!0,i=[]){return x0(t,this,i,n),i.sort(NM),i}intersectObjects(t,n=!0,i=[]){for(let s=0,a=t.length;s<a;s++)x0(t[s],this,i,n);return i.sort(NM),i}};i_=class i_{constructor(t,n,i,s){this.elements=[1,0,0,1],t!==void 0&&this.set(t,n,i,s)}identity(){return this.set(1,0,0,1),this}fromArray(t,n=0){for(let i=0;i<4;i++)this.elements[i]=t[i+n];return this}set(t,n,i,s){let a=this.elements;return a[0]=t,a[2]=n,a[1]=i,a[3]=s,this}};i_.prototype.isMatrix2=!0;S0=i_;typeof __THREE_DEVTOOLS__!="undefined"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"187"}}));typeof window!="undefined"&&(window.__THREE__?Pt("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="187")});function z1(){let e=null,t=!1,n=null,i=null;function s(a,r){i=e.requestAnimationFrame(s),n(a,r)}return{start:function(){t!==!0&&n!==null&&e!==null&&(i=e.requestAnimationFrame(s),t=!0)},stop:function(){e!==null&&e.cancelAnimationFrame(i),t=!1},setAnimationLoop:function(a){n=a},setContext:function(a){e=a}}}function PC(e){let t=new WeakMap;function n(o,l){let c=o.array,f=o.usage,p=c.byteLength,u=e.createBuffer();e.bindBuffer(l,u),e.bufferData(l,c,f),o.onUploadCallback();let d;if(c instanceof Float32Array)d=e.FLOAT;else if(typeof Float16Array!="undefined"&&c instanceof Float16Array)d=e.HALF_FLOAT;else if(c instanceof Uint16Array)o.isFloat16BufferAttribute?d=e.HALF_FLOAT:d=e.UNSIGNED_SHORT;else if(c instanceof Int16Array)d=e.SHORT;else if(c instanceof Uint32Array)d=e.UNSIGNED_INT;else if(c instanceof Int32Array)d=e.INT;else if(c instanceof Int8Array)d=e.BYTE;else if(c instanceof Uint8Array)d=e.UNSIGNED_BYTE;else if(c instanceof Uint8ClampedArray)d=e.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+c);return{buffer:u,type:d,bytesPerElement:c.BYTES_PER_ELEMENT,version:o.version,size:p}}function i(o,l,c){let f=l.array,p=l.updateRanges;if(e.bindBuffer(c,o),p.length===0)e.bufferSubData(c,0,f);else{p.sort((d,v)=>d.start-v.start);let u=0;for(let d=1;d<p.length;d++){let v=p[u],S=p[d];S.start<=v.start+v.count+1?v.count=Math.max(v.count,S.start+S.count-v.start):(++u,p[u]=S)}p.length=u+1;for(let d=0,v=p.length;d<v;d++){let S=p[d];e.bufferSubData(c,S.start*f.BYTES_PER_ELEMENT,f,S.start,S.count)}l.clearUpdateRanges()}l.onUploadCallback()}function s(o){return o.isInterleavedBufferAttribute&&(o=o.data),t.get(o)}function a(o){o.isInterleavedBufferAttribute&&(o=o.data);let l=t.get(o);l&&(e.deleteBuffer(l.buffer),t.delete(o))}function r(o,l){if(o.isInterleavedBufferAttribute&&(o=o.data),o.isGLBufferAttribute){let f=t.get(o);(!f||f.version<o.version)&&t.set(o,{buffer:o.buffer,type:o.type,bytesPerElement:o.elementSize,version:o.version});return}let c=t.get(o);if(c===void 0)t.set(o,n(o,l));else if(c.version<o.version){if(c.size!==o.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");i(c.buffer,o,l),c.version=o.version}}return{get:s,remove:a,update:r}}function _R(e,t,n,i,s,a){let r=new te(0),o=s===!0?0:1,l,c,f=null,p=0,u=null;function d(g){let y=g.isScene===!0?g.background:null;if(y&&y.isTexture){let x=g.backgroundBlurriness>0;y=t.get(y,x)}return y}function v(g){let y=!1,x=d(g);x===null?m(r,o):x&&x.isColor&&(m(x,1),y=!0);let T=e.xr.getEnvironmentBlendMode();T==="additive"?n.buffers.color.setClear(0,0,0,1,a):T==="alpha-blend"&&n.buffers.color.setClear(0,0,0,0,a),(e.autoClear||y)&&(n.buffers.depth.setTest(!0),n.buffers.depth.setMask(!0),n.buffers.color.setMask(!0),e.clear(e.autoClearColor,e.autoClearDepth,e.autoClearStencil))}function S(g,y){let x=d(y);x&&x.isCubeTexture?(c===void 0&&(c=new kt(new tn(1,1,1),new gs({name:"BackgroundCubeMaterial",uniforms:Lr(xs.backgroundCube.uniforms),vertexShader:xs.backgroundCube.vertexShader,fragmentShader:xs.backgroundCube.fragmentShader,side:Wn,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute("normal"),c.geometry.deleteAttribute("uv"),c.onBeforeRender=function(T,A,_){this.matrixWorld.copyPosition(_.matrixWorld)},Object.defineProperty(c.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),i.update(c)),c.material.uniforms.envMap.value=x,c.material.uniforms.backgroundBlurriness.value=y.backgroundBlurriness,c.material.uniforms.backgroundIntensity.value=y.backgroundIntensity,c.material.uniforms.backgroundRotation.value.setFromMatrix4(gR.makeRotationFromEuler(y.backgroundRotation)).transpose(),x.isRenderTargetTexture===!1&&c.material.uniforms.backgroundRotation.value.premultiply(H1),c.material.toneMapped=se.getTransfer(x.colorSpace)!==de,(f!==x||p!==x.version||u!==e.toneMapping)&&(c.material.needsUpdate=!0,f=x,p=x.version,u=e.toneMapping),c.layers.enableAll(),g.unshift(c,c.geometry,c.material,0,0,null)):x&&x.isTexture&&(l===void 0&&(l=new kt(new Ga(2,2),new gs({name:"BackgroundMaterial",uniforms:Lr(xs.background.uniforms),vertexShader:xs.background.vertexShader,fragmentShader:xs.background.fragmentShader,side:qa,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute("normal"),Object.defineProperty(l.material,"map",{get:function(){return this.uniforms.t2D.value}}),i.update(l)),l.material.uniforms.t2D.value=x,l.material.uniforms.backgroundIntensity.value=y.backgroundIntensity,l.material.toneMapped=se.getTransfer(x.colorSpace)!==de,x.matrixAutoUpdate===!0&&x.updateMatrix(),l.material.uniforms.uvTransform.value.copy(x.matrix),(f!==x||p!==x.version||u!==e.toneMapping)&&(l.material.needsUpdate=!0,f=x,p=x.version,u=e.toneMapping),l.layers.enableAll(),g.unshift(l,l.geometry,l.material,0,0,null))}function m(g,y){g.getRGB(Rd,K0(e)),n.buffers.color.setClear(Rd.r,Rd.g,Rd.b,y,a)}function h(){c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0),l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0)}return{getClearColor:function(){return r},setClearColor:function(g,y=1){r.set(g),o=y,m(r,o)},getClearAlpha:function(){return o},setClearAlpha:function(g){o=g,m(r,o)},render:v,addToRenderList:S,dispose:h}}function vR(e,t){let n=e.getParameter(e.MAX_VERTEX_ATTRIBS),i={},s=u(null),a=s,r=!1;function o(U,P,k,L,H){let Y=!1,X=p(U,L,k,P);a!==X&&(a=X,c(a.object)),Y=d(U,L,k,H),Y&&v(U,L,k,H),H!==null&&t.update(H,e.ELEMENT_ARRAY_BUFFER),(Y||r)&&(r=!1,x(U,P,k,L),H!==null&&e.bindBuffer(e.ELEMENT_ARRAY_BUFFER,t.get(H).buffer))}function l(){return e.createVertexArray()}function c(U){return e.bindVertexArray(U)}function f(U){return e.deleteVertexArray(U)}function p(U,P,k,L){let H=L.wireframe===!0,Y=i[P.id];Y===void 0&&(Y={},i[P.id]=Y);let X=U.isInstancedMesh===!0?U.id:0,it=Y[X];it===void 0&&(it={},Y[X]=it);let K=it[k.id];K===void 0&&(K={},it[k.id]=K);let nt=K[H];return nt===void 0&&(nt=u(l()),K[H]=nt),nt}function u(U){let P=[],k=[],L=[];for(let H=0;H<n;H++)P[H]=0,k[H]=0,L[H]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:P,enabledAttributes:k,attributeDivisors:L,object:U,attributes:{},index:null}}function d(U,P,k,L){let H=a.attributes,Y=P.attributes,X=0,it=k.getAttributes();for(let K in it)if(it[K].location>=0){let $=H[K],bt=Y[K];if(bt===void 0&&(K==="instanceMatrix"&&U.instanceMatrix&&(bt=U.instanceMatrix),K==="instanceColor"&&U.instanceColor&&(bt=U.instanceColor)),$===void 0||$.attribute!==bt||bt&&$.data!==bt.data)return!0;X++}return a.attributesNum!==X||a.index!==L}function v(U,P,k,L){let H={},Y=P.attributes,X=0,it=k.getAttributes();for(let K in it)if(it[K].location>=0){let $=Y[K];$===void 0&&(K==="instanceMatrix"&&U.instanceMatrix&&($=U.instanceMatrix),K==="instanceColor"&&U.instanceColor&&($=U.instanceColor));let bt={};bt.attribute=$,$&&$.data&&(bt.data=$.data),H[K]=bt,X++}a.attributes=H,a.attributesNum=X,a.index=L}function S(){let U=a.newAttributes;for(let P=0,k=U.length;P<k;P++)U[P]=0}function m(U){h(U,0)}function h(U,P){let k=a.newAttributes,L=a.enabledAttributes,H=a.attributeDivisors;k[U]=1,L[U]===0&&(e.enableVertexAttribArray(U),L[U]=1),H[U]!==P&&(e.vertexAttribDivisor(U,P),H[U]=P)}function g(){let U=a.newAttributes,P=a.enabledAttributes;for(let k=0,L=P.length;k<L;k++)P[k]!==U[k]&&(e.disableVertexAttribArray(k),P[k]=0)}function y(U,P,k,L,H,Y,X){X===!0?e.vertexAttribIPointer(U,P,k,H,Y):e.vertexAttribPointer(U,P,k,L,H,Y)}function x(U,P,k,L){S();let H=L.attributes,Y=k.getAttributes(),X=P.defaultAttributeValues;for(let it in Y){let K=Y[it];if(K.location>=0){let nt=H[it];if(nt===void 0&&(it==="instanceMatrix"&&U.instanceMatrix&&(nt=U.instanceMatrix),it==="instanceColor"&&U.instanceColor&&(nt=U.instanceColor)),nt!==void 0){let $=nt.normalized,bt=nt.itemSize,Lt=t.get(nt);if(Lt===void 0)continue;let Q=Lt.buffer,dt=Lt.type,St=Lt.bytesPerElement,Ct=dt===e.INT||dt===e.UNSIGNED_INT||nt.gpuType===qf;if(nt.isInterleavedBufferAttribute){let pt=nt.data,Ut=pt.isInterleavedBuffer===!0?pt.stride:pt.itemSize,ye=nt.offset;if(pt.isInstancedInterleavedBuffer||pt.isInstancedBufferAttribute){for(let rt=0;rt<K.locationSize;rt++)h(K.location+rt,pt.meshPerAttribute);U.isInstancedMesh!==!0&&L._maxInstanceCount===void 0&&(L._maxInstanceCount=pt.meshPerAttribute*pt.count)}else for(let rt=0;rt<K.locationSize;rt++)m(K.location+rt);e.bindBuffer(e.ARRAY_BUFFER,Q);for(let rt=0;rt<K.locationSize;rt++)y(K.location+rt,bt/K.locationSize,dt,$,Ut*St,(ye+bt/K.locationSize*rt)*St,Ct)}else{if(nt.isInstancedBufferAttribute){for(let pt=0;pt<K.locationSize;pt++)h(K.location+pt,nt.meshPerAttribute);U.isInstancedMesh!==!0&&L._maxInstanceCount===void 0&&(L._maxInstanceCount=nt.meshPerAttribute*nt.count)}else for(let pt=0;pt<K.locationSize;pt++)m(K.location+pt);e.bindBuffer(e.ARRAY_BUFFER,Q);for(let pt=0;pt<K.locationSize;pt++)y(K.location+pt,bt/K.locationSize,dt,$,bt*St,bt/K.locationSize*pt*St,Ct)}}else if(X!==void 0){let $=X[it];if($!==void 0)switch($.length){case 2:e.vertexAttrib2fv(K.location,$);break;case 3:e.vertexAttrib3fv(K.location,$);break;case 4:e.vertexAttrib4fv(K.location,$);break;default:e.vertexAttrib1fv(K.location,$)}}}}g()}function T(){R();for(let U in i){let P=i[U];for(let k in P){let L=P[k];for(let H in L){let Y=L[H];for(let X in Y)f(Y[X].object),delete Y[X];delete L[H]}}delete i[U]}}function A(U){if(i[U.id]===void 0)return;let P=i[U.id];for(let k in P){let L=P[k];for(let H in L){let Y=L[H];for(let X in Y)f(Y[X].object),delete Y[X];delete L[H]}}delete i[U.id]}function _(U){for(let P in i){let k=i[P];for(let L in k){let H=k[L];if(H[U.id]===void 0)continue;let Y=H[U.id];for(let X in Y)f(Y[X].object),delete Y[X];delete H[U.id]}}}function E(U){for(let P in i){let k=i[P],L=U.isInstancedMesh===!0?U.id:0,H=k[L];if(H!==void 0){for(let Y in H){let X=H[Y];for(let it in X)f(X[it].object),delete X[it];delete H[Y]}delete k[L],Object.keys(k).length===0&&delete i[P]}}}function R(){C(),r=!0,a!==s&&(a=s,c(a.object))}function C(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:o,reset:R,resetDefaultState:C,dispose:T,releaseStatesOfGeometry:A,releaseStatesOfObject:E,releaseStatesOfProgram:_,initAttributes:S,enableAttribute:m,disableUnusedAttributes:g}}function yR(e,t,n){let i;function s(l){i=l}function a(l,c){e.drawArrays(i,l,c),n.update(c,i,1)}function r(l,c,f){f!==0&&(e.drawArraysInstanced(i,l,c,f),n.update(c,i,f))}function o(l,c,f){if(f===0)return;t.get("WEBGL_multi_draw").multiDrawArraysWEBGL(i,l,0,c,0,f);let u=0;for(let d=0;d<f;d++)u+=c[d];n.update(u,i,1)}this.setMode=s,this.render=a,this.renderInstances=r,this.renderMultiDraw=o}function xR(e,t,n,i){let s;function a(){if(s!==void 0)return s;if(t.has("EXT_texture_filter_anisotropic")===!0){let _=t.get("EXT_texture_filter_anisotropic");s=e.getParameter(_.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function r(_){return!(_!==Yi&&i.convert(_)!==e.getParameter(e.IMPLEMENTATION_COLOR_READ_FORMAT))}function o(_){let E=_===qi&&(t.has("EXT_color_buffer_half_float")||t.has("EXT_color_buffer_float"));return!(_!==ti&&_!==Wi&&!E&&i.convert(_)!==e.getParameter(e.IMPLEMENTATION_COLOR_READ_TYPE))}function l(_){if(_==="highp"){if(e.getShaderPrecisionFormat(e.VERTEX_SHADER,e.HIGH_FLOAT).precision>0&&e.getShaderPrecisionFormat(e.FRAGMENT_SHADER,e.HIGH_FLOAT).precision>0)return"highp";_="mediump"}return _==="mediump"&&e.getShaderPrecisionFormat(e.VERTEX_SHADER,e.MEDIUM_FLOAT).precision>0&&e.getShaderPrecisionFormat(e.FRAGMENT_SHADER,e.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let c=n.precision!==void 0?n.precision:"highp",f=l(c);f!==c&&(Pt("WebGLRenderer:",c,"not supported, using",f,"instead."),c=f);let p=n.reversedDepthBuffer===!0&&t.has("EXT_clip_control"),u=n.logarithmicDepthBuffer===!0&&p===!1;n.reversedDepthBuffer===!0&&p===!1&&Pt("WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer."),n.logarithmicDepthBuffer===!0&&p===!0&&Pt("WebGLRenderer: Logarithmic depth buffer is ignored when reversed depth buffer is enabled.");let d=e.getParameter(e.MAX_TEXTURE_IMAGE_UNITS),v=e.getParameter(e.MAX_VERTEX_TEXTURE_IMAGE_UNITS),S=e.getParameter(e.MAX_TEXTURE_SIZE),m=e.getParameter(e.MAX_CUBE_MAP_TEXTURE_SIZE),h=e.getParameter(e.MAX_VERTEX_ATTRIBS),g=e.getParameter(e.MAX_VERTEX_UNIFORM_VECTORS),y=e.getParameter(e.MAX_VARYING_VECTORS),x=e.getParameter(e.MAX_FRAGMENT_UNIFORM_VECTORS),T=e.getParameter(e.MAX_SAMPLES),A=e.getParameter(e.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:a,getMaxPrecision:l,textureFormatReadable:r,textureTypeReadable:o,precision:c,logarithmicDepthBuffer:u,reversedDepthBuffer:p,maxTextures:d,maxVertexTextures:v,maxTextureSize:S,maxCubemapSize:m,maxAttributes:h,maxVertexUniforms:g,maxVaryings:y,maxFragmentUniforms:x,maxSamples:T,samples:A}}function SR(e){let t=this,n=null,i=0,s=!1,a=!1,r=new Vi,o=new zt,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(p,u){let d=p.length!==0||u||i!==0||s;return s=u,i=p.length,d},this.beginShadows=function(){a=!0,f(null)},this.endShadows=function(){a=!1},this.setGlobalState=function(p,u){n=f(p,u,0)},this.setState=function(p,u,d){let v=p.clippingPlanes,S=p.clipIntersection,m=p.clipShadows,h=e.get(p);if(!s||v===null||v.length===0||a&&!m)a?f(null):c();else{let g=a?0:i,y=g*4,x=h.clippingState||null;l.value=x,x=f(v,u,y,d);for(let T=0;T!==y;++T)x[T]=n[T];h.clippingState=x,this.numIntersection=S?this.numPlanes:0,this.numPlanes+=g}};function c(){l.value!==n&&(l.value=n,l.needsUpdate=i>0),t.numPlanes=i,t.numIntersection=0}function f(p,u,d,v){let S=p!==null?p.length:0,m=null;if(S!==0){if(m=l.value,v!==!0||m===null){let h=d+S*4,g=u.matrixWorldInverse;o.getNormalMatrix(g),(m===null||m.length<h)&&(m=new Float32Array(h));for(let y=0,x=d;y!==S;++y,x+=4)r.copy(p[y]).applyMatrix4(g,o),r.normal.toArray(m,x),m[x+3]=r.constant}l.value=m,l.needsUpdate=!0}return t.numPlanes=S,t.numIntersection=0,m}}function y1(e,t,n){return new Jc(e,{minFilter:Ks,generateMipmaps:t,type:qi,colorSpace:bc,depthBuffer:n})}function Qc(e,t,n){return new gs({name:e,uniforms:t,vertexShader:Zt.cube_vert,fragmentShader:n,side:Wn,blending:Cr,depthTest:!1,depthWrite:!1})}function wR(){return Qc("PMREMGGXConvolution",{envMap:{value:null},roughness:{value:0},lodBias:{value:0}},`

		#define GGX_SAMPLES ${G1}u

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
	`)}function CR(){return Qc("PMREMGGXIntegration",{envMap:{value:null},roughness:{value:0},sourceLod:{value:0},sourceSize:{value:V1}},`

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
	`)}function RR(){return Qc("PMREMSphericalGaussianBlur",{envMap:{value:null},sigma:{value:0}},`

		#define SAMPLES ${MR}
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
	`)}function x1(){return Qc("PMREMEquirectangularToCubemap",{envMap:{value:null}},`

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
	`)}function S1(){return Qc("PMREMCubemapToCubemap",{envMap:{value:null},flipEnvMap:{value:-1}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float flipEnvMap;

		void main() {

			gl_FragColor = vec4( textureCube( envMap, vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ) ).rgb, 1.0 );

		}
	`)}function NR(e){let t=new WeakMap,n=new WeakMap,i=null;function s(u,d=!1){return u==null?null:d?r(u):a(u)}function a(u){if(u&&u.isTexture){let d=u.mapping;if(d===kf||d===Xf)if(t.has(u)){let v=t.get(u).texture;return o(v,u.mapping)}else{let v=u.image;if(v&&v.height>0){let S=new Jc(v.height);return S.fromEquirectangularTexture(e,u),t.set(u,S),u.addEventListener("dispose",c),o(S.texture,u.mapping)}else return null}}return u}function r(u){if(u&&u.isTexture&&u.isPMREMTexture!==!0){let d=u.mapping,v=d===kf||d===Xf,S=d===Nr||d===ll;if(v||S){let m=n.get(u),h=m!==void 0?m.texture.pmremVersion:0;if(u.isRenderTargetTexture&&u.pmremVersion!==h)return i===null&&(i=new Dd(e)),m=v?i.fromEquirectangular(u,m):i.fromCubemap(u,m),m.texture.pmremVersion=u.pmremVersion,n.set(u,m),m.texture;if(m!==void 0)return m.texture;{let g=u.image;return v&&g&&g.height>0||S&&g&&l(g)?(i===null&&(i=new Dd(e)),m=v?i.fromEquirectangular(u):i.fromCubemap(u),m.texture.pmremVersion=u.pmremVersion,n.set(u,m),u.addEventListener("dispose",f),m.texture):null}}}return u}function o(u,d){return d===kf?u.mapping=Nr:d===Xf&&(u.mapping=ll),u}function l(u){let d=0,v=6;for(let S=0;S<v;S++)u[S]!==void 0&&d++;return d===v}function c(u){let d=u.target;d.removeEventListener("dispose",c);let v=t.get(d);v!==void 0&&(t.delete(d),v.dispose())}function f(u){let d=u.target;d.removeEventListener("dispose",f);let v=n.get(d);v!==void 0&&(n.delete(d),v.dispose())}function p(){t=new WeakMap,n=new WeakMap,i!==null&&(i.dispose(),i=null)}return{get:s,dispose:p}}function DR(e){let t={};function n(i){if(t[i]!==void 0)return t[i];let s=e.getExtension(i);return t[i]=s,s}return{has:function(i){return n(i)!==null},init:function(){n("EXT_color_buffer_float"),n("WEBGL_clip_cull_distance"),n("OES_texture_float_linear"),n("EXT_color_buffer_half_float"),n("WEBGL_multisampled_render_to_texture"),n("WEBGL_render_shared_exponent")},get:function(i){let s=n(i);return s===null&&xc("WebGLRenderer: "+i+" extension not supported."),s}}}function LR(e,t,n,i){let s={},a=new WeakMap,r=new FinalizationRegistry(v=>delete s[v]);function o(v){l(v.target)}function l(v){v.index!==null&&t.remove(v.index);for(let m in v.attributes)t.remove(v.attributes[m]);v.removeEventListener("dispose",o),delete s[v.id],r.unregister(v);let S=a.get(v);S&&(t.remove(S),a.delete(v)),i.releaseStatesOfGeometry(v),v.isInstancedBufferGeometry===!0&&delete v._maxInstanceCount,n.memory.geometries--}function c(v,S){return s[S.id]!==void 0||(S.addEventListener("dispose",o),s[S.id]=new WeakRef(S),r.register(S,S.id,S),n.memory.geometries++),S}function f(v){let S=v.attributes;for(let m in S)t.update(S[m],e.ARRAY_BUFFER)}function p(v){let S=v.index,m=v.attributes.position,h=0;if(m===void 0)return;let g=S!==null?S.array.length:m.array.length/3-1,y=m.count>=65535?Cc:wc,x=new y(Math.ceil(g/3)*6,1),T=x.array;if(S!==null){let _=S.array;h=S.version;for(let E=0,R=0;E<g;E+=3){let C=_[E+0],U=_[E+1],P=_[E+2];T[R++]=C,T[R++]=U,T[R++]=U,T[R++]=P,T[R++]=P,T[R++]=C}}else{h=m.version;for(let _=0,E=0;_<g;_+=3){let R=_+0,C=_+1,U=_+2;T[E++]=R,T[E++]=C,T[E++]=C,T[E++]=U,T[E++]=U,T[E++]=R}}x.version=h;let A=a.get(v);A&&t.remove(A),a.set(v,x)}function u(v){let S=a.get(v);if(S){let m=v.index;m!==null&&S.version<m.version&&p(v)}else p(v);return a.get(v)}function d(){for(let v in s){let S=s[v].deref();S!==void 0&&l(S)}}return{get:c,update:f,getWireframeAttribute:u,dispose:d}}function UR(e,t,n){let i;function s(p){i=p}let a,r;function o(p){a=p.type,r=p.bytesPerElement}function l(p,u){e.drawElements(i,u,a,p*r),n.update(u,i,1)}function c(p,u,d){d!==0&&(e.drawElementsInstanced(i,u,a,p*r,d),n.update(u,i,d))}function f(p,u,d){if(d===0)return;t.get("WEBGL_multi_draw").multiDrawElementsWEBGL(i,u,0,a,p,0,d);let S=0;for(let m=0;m<d;m++)S+=u[m];n.update(S,i,1)}this.setMode=s,this.setIndex=o,this.render=l,this.renderInstances=c,this.renderMultiDraw=f}function OR(e){let t={geometries:0,textures:0},n={frame:0,calls:0,triangles:0,points:0,lines:0};function i(a,r,o){switch(n.calls++,r){case e.TRIANGLES:n.triangles+=o*(a/3);break;case e.LINES:n.lines+=o*(a/2);break;case e.LINE_STRIP:n.lines+=o*(a-1);break;case e.LINE_LOOP:n.lines+=o*a;break;case e.POINTS:n.points+=o*a;break;default:Bt("WebGLInfo: Unknown draw mode:",r);break}}function s(){n.calls=0,n.triangles=0,n.points=0,n.lines=0}return{memory:t,render:n,programs:null,autoReset:!0,reset:s,update:i}}function IR(e,t,n){let i=new WeakMap,s=new Be;function a(r,o,l){let c=r.morphTargetInfluences,f=o.morphAttributes.position||o.morphAttributes.normal||o.morphAttributes.color,p=f!==void 0?f.length:0,u=i.get(o);if(u===void 0||u.count!==p){let R=function(){_.dispose(),i.delete(o),o.removeEventListener("dispose",R)};u!==void 0&&u.texture.dispose();let d=o.morphAttributes.position!==void 0,v=o.morphAttributes.normal!==void 0,S=o.morphAttributes.color!==void 0,m=o.morphAttributes.position||[],h=o.morphAttributes.normal||[],g=o.morphAttributes.color||[],y=0;d===!0&&(y=1),v===!0&&(y=2),S===!0&&(y=3);let x=o.attributes.position.count*y,T=1;x>t.maxTextureSize&&(T=Math.ceil(x/t.maxTextureSize),x=t.maxTextureSize);let A=new Float32Array(x*T*4*p),_=new Tc(A,x,T,p);_.type=Wi,_.needsUpdate=!0;let E=y*4;for(let C=0;C<p;C++){let U=m[C],P=h[C],k=g[C],L=x*T*4*C;for(let H=0;H<U.count;H++){let Y=H*E;d===!0&&(s.fromBufferAttribute(U,H),A[L+Y+0]=s.x,A[L+Y+1]=s.y,A[L+Y+2]=s.z,A[L+Y+3]=0),v===!0&&(s.fromBufferAttribute(P,H),A[L+Y+4]=s.x,A[L+Y+5]=s.y,A[L+Y+6]=s.z,A[L+Y+7]=0),S===!0&&(s.fromBufferAttribute(k,H),A[L+Y+8]=s.x,A[L+Y+9]=s.y,A[L+Y+10]=s.z,A[L+Y+11]=k.itemSize===4?s.w:1)}}u={count:p,texture:_,size:new Qt(x,T)},i.set(o,u),o.addEventListener("dispose",R)}if(r.isInstancedMesh===!0&&r.morphTexture!==null)l.getUniforms().setValue(e,"morphTexture",r.morphTexture,n);else{let d=0;for(let S=0;S<c.length;S++)d+=c[S];let v=o.morphTargetsRelative?1:1-d;l.getUniforms().setValue(e,"morphTargetBaseInfluence",v),l.getUniforms().setValue(e,"morphTargetInfluences",c)}l.getUniforms().setValue(e,"morphTargetsTexture",u.texture,n),l.getUniforms().setValue(e,"morphTargetsTextureSize",u.size)}return{update:a}}function PR(e,t,n,i,s){let a=new WeakMap;function r(c){let f=s.render.frame,p=c.geometry,u=t.get(c,p);if(a.get(u)!==f&&(t.update(u),a.set(u,f)),c.isInstancedMesh&&(c.hasEventListener("dispose",l)===!1&&c.addEventListener("dispose",l),a.get(c)!==f&&(n.update(c.instanceMatrix,e.ARRAY_BUFFER),c.instanceColor!==null&&n.update(c.instanceColor,e.ARRAY_BUFFER),a.set(c,f))),c.isSkinnedMesh){let d=c.skeleton;a.get(d)!==f&&(d.update(),a.set(d,f))}return u}function o(){a=new WeakMap}function l(c){let f=c.target;f.removeEventListener("dispose",l),i.releaseStatesOfObject(f),n.remove(f.instanceMatrix),f.instanceColor!==null&&n.remove(f.instanceColor)}return{update:r,dispose:o}}function BR(e,t,n,i,s,a){let r=new gi(t,n,{type:e,depthBuffer:s,stencilBuffer:a,samples:i?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1}),o=null,l=null,c=null,f=new ki;f.setAttribute("position",new We([-1,3,0,-1,-1,0,3,-1,0],3)),f.setAttribute("uv",new We([0,2,0,0,2,0],2));let p=new Af({uniforms:{tDiffuse:{value:null}},vertexShader:`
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
			}`,depthTest:!1,depthWrite:!1}),u=new kt(f,p),d=new wr(-1,1,1,-1,0,1),v=null,S=null,m=!1,h,g=null,y=[],x=!1;this.setSize=function(T,A){r.setSize(T,A),o!==null&&o.setSize(T,A),l!==null&&l.setSize(T,A);for(let _=0;_<y.length;_++){let E=y[_];E.setSize&&E.setSize(T,A)}},this.setEffects=function(T){y=T,x=y.length>0&&y[0].isRenderPass===!0;let A=r.width,_=r.height;y.length>0&&o===null&&(o=new gi(A,_,{type:qi,depthBuffer:!1,stencilBuffer:!1}),l=new gi(A,_,{type:qi,depthBuffer:!1,stencilBuffer:!1}));let E=s===!0&&y.some(R=>R.needsDepthTexture===!0);E!==(r.depthTexture!==null)&&(E===!0&&c===null&&(c=new Zs(A,_),a===!0&&(c.format=Js,c.type=Dr)),r.dispose(),r.depthTexture=E?c:null,r.resolveDepthBuffer=E,r.storeMultisampledDepthBuffer=E);for(let R=0;R<y.length;R++){let C=y[R];C.setSize&&C.setSize(A,_),E&&C.needsDepthTexture===!0&&C.setDepthTexture&&C.setDepthTexture(c)}},this.begin=function(T,A){if(m||T.toneMapping===vs&&y.length===0)return!1;if(g=A,A!==null){let _=A.width,E=A.height;(r.width!==_||r.height!==E)&&this.setSize(_,E)}return x===!1&&T.setRenderTarget(r),h=T.toneMapping,T.toneMapping=vs,!0},this.hasRenderPass=function(){return x},this.end=function(T,A){T.toneMapping=h,m=!0;let _=r,E=o;for(let R=0;R<y.length;R++){let C=y[R];C.enabled!==!1&&(C.render(T,E,_,A),C.needsSwap!==!1&&(_=E,E=E===o?l:o))}if(v!==T.outputColorSpace||S!==T.toneMapping){v=T.outputColorSpace,S=T.toneMapping,p.defines={},se.getTransfer(v)===de&&(p.defines.SRGB_TRANSFER="");let R=FR[S];R&&(p.defines[R]=""),p.needsUpdate=!0}p.uniforms.tDiffuse.value=_.texture,T.setRenderTarget(g),T.render(u,d),g=null,m=!1},this.isCompositing=function(){return m},this.dispose=function(){r.dispose(),o!==null&&o.dispose(),l!==null&&l.dispose(),f.dispose(),p.dispose()}}function hl(e,t,n){let i=e[0];if(i<=0||i>0)return e;let s=t*n,a=b1[s];if(a===void 0&&(a=new Float32Array(s),b1[s]=a),t!==0){i.toArray(a,0);for(let r=1,o=0;r!==t;++r)o+=n,e[r].toArray(a,o)}return a}function en(e,t){if(e.length!==t.length)return!1;for(let n=0,i=e.length;n<i;n++)if(e[n]!==t[n])return!1;return!0}function nn(e,t){for(let n=0,i=t.length;n<i;n++)e[n]=t[n]}function Ud(e,t){let n=M1[t];n===void 0&&(n=new Int32Array(t),M1[t]=n);for(let i=0;i!==t;++i)n[i]=e.allocateTextureUnit();return n}function zR(e,t){let n=this.cache;n[0]!==t&&(e.uniform1f(this.addr,t),n[0]=t)}function HR(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y)&&(e.uniform2f(this.addr,t.x,t.y),n[0]=t.x,n[1]=t.y);else{if(en(n,t))return;e.uniform2fv(this.addr,t),nn(n,t)}}function GR(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z)&&(e.uniform3f(this.addr,t.x,t.y,t.z),n[0]=t.x,n[1]=t.y,n[2]=t.z);else if(t.r!==void 0)(n[0]!==t.r||n[1]!==t.g||n[2]!==t.b)&&(e.uniform3f(this.addr,t.r,t.g,t.b),n[0]=t.r,n[1]=t.g,n[2]=t.b);else{if(en(n,t))return;e.uniform3fv(this.addr,t),nn(n,t)}}function VR(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z||n[3]!==t.w)&&(e.uniform4f(this.addr,t.x,t.y,t.z,t.w),n[0]=t.x,n[1]=t.y,n[2]=t.z,n[3]=t.w);else{if(en(n,t))return;e.uniform4fv(this.addr,t),nn(n,t)}}function kR(e,t){let n=this.cache,i=t.elements;if(i===void 0){if(en(n,t))return;e.uniformMatrix2fv(this.addr,!1,t),nn(n,t)}else{if(en(n,i))return;A1.set(i),e.uniformMatrix2fv(this.addr,!1,A1),nn(n,i)}}function XR(e,t){let n=this.cache,i=t.elements;if(i===void 0){if(en(n,t))return;e.uniformMatrix3fv(this.addr,!1,t),nn(n,t)}else{if(en(n,i))return;T1.set(i),e.uniformMatrix3fv(this.addr,!1,T1),nn(n,i)}}function WR(e,t){let n=this.cache,i=t.elements;if(i===void 0){if(en(n,t))return;e.uniformMatrix4fv(this.addr,!1,t),nn(n,t)}else{if(en(n,i))return;E1.set(i),e.uniformMatrix4fv(this.addr,!1,E1),nn(n,i)}}function qR(e,t){let n=this.cache;n[0]!==t&&(e.uniform1i(this.addr,t),n[0]=t)}function YR(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y)&&(e.uniform2i(this.addr,t.x,t.y),n[0]=t.x,n[1]=t.y);else{if(en(n,t))return;e.uniform2iv(this.addr,t),nn(n,t)}}function ZR(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z)&&(e.uniform3i(this.addr,t.x,t.y,t.z),n[0]=t.x,n[1]=t.y,n[2]=t.z);else{if(en(n,t))return;e.uniform3iv(this.addr,t),nn(n,t)}}function KR(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z||n[3]!==t.w)&&(e.uniform4i(this.addr,t.x,t.y,t.z,t.w),n[0]=t.x,n[1]=t.y,n[2]=t.z,n[3]=t.w);else{if(en(n,t))return;e.uniform4iv(this.addr,t),nn(n,t)}}function JR(e,t){let n=this.cache;n[0]!==t&&(e.uniform1ui(this.addr,t),n[0]=t)}function QR(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y)&&(e.uniform2ui(this.addr,t.x,t.y),n[0]=t.x,n[1]=t.y);else{if(en(n,t))return;e.uniform2uiv(this.addr,t),nn(n,t)}}function jR(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z)&&(e.uniform3ui(this.addr,t.x,t.y,t.z),n[0]=t.x,n[1]=t.y,n[2]=t.z);else{if(en(n,t))return;e.uniform3uiv(this.addr,t),nn(n,t)}}function $R(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z||n[3]!==t.w)&&(e.uniform4ui(this.addr,t.x,t.y,t.z,t.w),n[0]=t.x,n[1]=t.y,n[2]=t.z,n[3]=t.w);else{if(en(n,t))return;e.uniform4uiv(this.addr,t),nn(n,t)}}function Od(e){return e.version===0&&(e.compareFunction=W0,e.needsUpdate=!0),e}function tN(e,t,n){let i=this.cache,s=n.allocateTextureUnit();i[0]!==s&&(e.uniform1i(this.addr,s),i[0]=s);let a;this.type===e.SAMPLER_2D_SHADOW?a=Od(X1):a=k1,n.setTexture2D(t||a,s)}function eN(e,t,n){let i=this.cache,s=n.allocateTextureUnit();i[0]!==s&&(e.uniform1i(this.addr,s),i[0]=s),n.setTexture3D(t||Y1,s)}function nN(e,t,n){let i=this.cache,s=n.allocateTextureUnit();i[0]!==s&&(e.uniform1i(this.addr,s),i[0]=s);let a;this.type===e.SAMPLER_CUBE_SHADOW?a=Od(W1):a=Z1,n.setTextureCube(t||a,s)}function iN(e,t,n){let i=this.cache,s=n.allocateTextureUnit();i[0]!==s&&(e.uniform1i(this.addr,s),i[0]=s),n.setTexture2DArray(t||q1,s)}function sN(e){switch(e){case 5126:return zR;case 35664:return HR;case 35665:return GR;case 35666:return VR;case 35674:return kR;case 35675:return XR;case 35676:return WR;case 5124:case 35670:return qR;case 35667:case 35671:return YR;case 35668:case 35672:return ZR;case 35669:case 35673:return KR;case 5125:return JR;case 36294:return QR;case 36295:return jR;case 36296:return $R;case 35678:case 36198:case 36298:case 36306:case 35682:return tN;case 35679:case 36299:case 36307:return eN;case 35680:case 36300:case 36308:case 36293:return nN;case 36289:case 36303:case 36311:case 36292:return iN}}function aN(e,t){e.uniform1fv(this.addr,t)}function rN(e,t){let n=hl(t,this.size,2);e.uniform2fv(this.addr,n)}function oN(e,t){let n=hl(t,this.size,3);e.uniform3fv(this.addr,n)}function lN(e,t){let n=hl(t,this.size,4);e.uniform4fv(this.addr,n)}function cN(e,t){let n=hl(t,this.size,4);e.uniformMatrix2fv(this.addr,!1,n)}function uN(e,t){let n=hl(t,this.size,9);e.uniformMatrix3fv(this.addr,!1,n)}function hN(e,t){let n=hl(t,this.size,16);e.uniformMatrix4fv(this.addr,!1,n)}function fN(e,t){e.uniform1iv(this.addr,t)}function dN(e,t){e.uniform2iv(this.addr,t)}function pN(e,t){e.uniform3iv(this.addr,t)}function mN(e,t){e.uniform4iv(this.addr,t)}function gN(e,t){e.uniform1uiv(this.addr,t)}function _N(e,t){e.uniform2uiv(this.addr,t)}function vN(e,t){e.uniform3uiv(this.addr,t)}function yN(e,t){e.uniform4uiv(this.addr,t)}function xN(e,t,n){let i=this.cache,s=t.length,a=Ud(n,s);en(i,a)||(e.uniform1iv(this.addr,a),nn(i,a));let r;this.type===e.SAMPLER_2D_SHADOW?r=Od(X1):r=k1;for(let o=0;o!==s;++o)n.setTexture2D(t[o]||r,a[o])}function SN(e,t,n){let i=this.cache,s=t.length,a=Ud(n,s);en(i,a)||(e.uniform1iv(this.addr,a),nn(i,a));for(let r=0;r!==s;++r)n.setTexture3D(t[r]||Y1,a[r])}function bN(e,t,n){let i=this.cache,s=t.length,a=Ud(n,s);en(i,a)||(e.uniform1iv(this.addr,a),nn(i,a));let r;this.type===e.SAMPLER_CUBE_SHADOW?r=Od(W1):r=Z1;for(let o=0;o!==s;++o)n.setTextureCube(t[o]||r,a[o])}function MN(e,t,n){let i=this.cache,s=t.length,a=Ud(n,s);en(i,a)||(e.uniform1iv(this.addr,a),nn(i,a));for(let r=0;r!==s;++r)n.setTexture2DArray(t[r]||q1,a[r])}function EN(e){switch(e){case 5126:return aN;case 35664:return rN;case 35665:return oN;case 35666:return lN;case 35674:return cN;case 35675:return uN;case 35676:return hN;case 5124:case 35670:return fN;case 35667:case 35671:return dN;case 35668:case 35672:return pN;case 35669:case 35673:return mN;case 5125:return gN;case 36294:return _N;case 36295:return vN;case 36296:return yN;case 35678:case 36198:case 36298:case 36306:case 35682:return xN;case 35679:case 36299:case 36307:return SN;case 35680:case 36300:case 36308:case 36293:return bN;case 36289:case 36303:case 36311:case 36292:return MN}}function w1(e,t){e.seq.push(t),e.map[t.id]=t}function TN(e,t,n){let i=e.name,s=i.length;for(a_.lastIndex=0;;){let a=a_.exec(i),r=a_.lastIndex,o=a[1],l=a[2]==="]",c=a[3];if(l&&(o=o|0),c===void 0||c==="["&&r+2===s){w1(n,c===void 0?new o_(o,e,t):new l_(o,e,t));break}else{let p=n.map[o];p===void 0&&(p=new c_(o),w1(n,p)),n=p}}}function C1(e,t,n){let i=e.createShader(t);return e.shaderSource(i,n),e.compileShader(i),i}function CN(e,t){let n=e.split(`
`),i=[],s=Math.max(t-6,0),a=Math.min(t+6,n.length);for(let r=s;r<a;r++){let o=r+1;i.push(`${o===t?">":" "} ${o}: ${n[r]}`)}return i.join(`
`)}function RN(e){se._getMatrix(R1,se.workingColorSpace,e);let t=`mat3( ${R1.elements.map(n=>n.toFixed(4))} )`;switch(se.getTransfer(e)){case Mc:return[t,"LinearTransferOETF"];case de:return[t,"sRGBTransferOETF"];default:return Pt("WebGLProgram: Unsupported color space: ",e),[t,"LinearTransferOETF"]}}function N1(e,t,n){let i=e.getShaderParameter(t,e.COMPILE_STATUS),a=(e.getShaderInfoLog(t)||"").trim();if(i&&a==="")return"";let r=/ERROR: 0:(\d+)/.exec(a);if(r){let o=parseInt(r[1]);return n.toUpperCase()+`

`+a+`

`+CN(e.getShaderSource(t),o)}else return a}function NN(e,t){let n=RN(t);return[`vec4 ${e}( vec4 value ) {`,`	return ${n[1]}( vec4( ${n[0]} * value.rgb, value.a ) );`,"}"].join(`
`)}function LN(e,t){let n=DN[t];return n===void 0?(Pt("WebGLProgram: Unsupported toneMapping:",t),"vec3 "+e+"( vec3 color ) { return LinearToneMapping( color ); }"):"vec3 "+e+"( vec3 color ) { return "+n+"ToneMapping( color ); }"}function UN(){se.getLuminanceCoefficients(Nd);let e=Nd.x.toFixed(4),t=Nd.y.toFixed(4),n=Nd.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${e}, ${t}, ${n} );`,"	return dot( weights, rgb );","}"].join(`
`)}function ON(e){return[e.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",e.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(Kc).join(`
`)}function IN(e){let t=[];for(let n in e){let i=e[n];i!==!1&&t.push("#define "+n+" "+i)}return t.join(`
`)}function PN(e,t){let n={},i=e.getProgramParameter(t,e.ACTIVE_ATTRIBUTES);for(let s=0;s<i;s++){let a=e.getActiveAttrib(t,s),r=a.name,o=1;a.type===e.FLOAT_MAT2&&(o=2),a.type===e.FLOAT_MAT3&&(o=3),a.type===e.FLOAT_MAT4&&(o=4),n[r]={type:a.type,location:e.getAttribLocation(t,r),locationSize:o}}return n}function Kc(e){return e!==""}function D1(e,t){let n=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return e.replace(/NUM_SUN_LIGHTS/g,t.numSunLights).replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,n).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,t.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows).replace(/NUM_LIGHT_PROBE_GRIDS/g,t.numLightProbeGrids)}function L1(e,t){return e.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}function u_(e){return e.replace(FN,BN)}function BN(e,t){let n=Zt[t];if(n===void 0)throw new Error("THREE.WebGLProgram: Can not resolve #include <"+t+">");return u_(n)}function U1(e){return e.replace(zN,HN)}function HN(e,t,n,i){let s="";for(let a=parseInt(t);a<parseInt(n);a++)s+=i.replace(/\[\s*i\s*\]/g,"[ "+a+" ]").replace(/UNROLLED_LOOP_INDEX/g,a);return s}function O1(e){let t=`precision ${e.precision} float;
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
#define LOW_PRECISION`),t}function VN(e){return GN[e.shadowMapType]||"SHADOWMAP_TYPE_BASIC"}function XN(e){return e.envMap===!1?"ENVMAP_MODE_REFLECTION":kN[e.envMapMode]||"ENVMAP_MODE_REFLECTION"}function qN(e){return e.envMap===!1?"ENVMAP_BLENDING_NONE":WN[e.combine]||"ENVMAP_BLENDING_NONE"}function YN(e,t,n,i){let s=e.getContext(),a=n.defines,r=n.vertexShader,o=n.fragmentShader,l=VN(n),c=n.envMapPMREM===!0?"ENVMAP_TYPE_PMREM":"ENVMAP_TYPE_CUBE",f=XN(n),p=qN(n),u=ON(n),d=IN(a),v=s.createProgram(),S,m,h=n.glslVersion?"#version "+n.glslVersion+`
`:"";n.isRawShaderMaterial?(S=["#define SHADER_TYPE "+n.shaderType,"#define SHADER_NAME "+n.shaderName,d].filter(Kc).join(`
`),S.length>0&&(S+=`
`),m=["#define SHADER_TYPE "+n.shaderType,"#define SHADER_NAME "+n.shaderName,d].filter(Kc).join(`
`),m.length>0&&(m+=`
`)):(S=[O1(n),"#define SHADER_TYPE "+n.shaderType,"#define SHADER_NAME "+n.shaderName,d,n.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",n.batching?"#define USE_BATCHING":"",n.batchingColor?"#define USE_BATCHING_COLOR":"",n.instancing?"#define USE_INSTANCING":"",n.instancingColor?"#define USE_INSTANCING_COLOR":"",n.instancingMorph?"#define USE_INSTANCING_MORPH":"",n.useFog&&n.fog?"#define USE_FOG":"",n.useFog&&n.fogExp2?"#define FOG_EXP2":"",n.map?"#define USE_MAP":"",n.envMap?"#define USE_ENVMAP":"",n.envMap?"#define "+f:"",n.lightMap?"#define USE_LIGHTMAP":"",n.aoMap?"#define USE_AOMAP":"",n.bumpMap?"#define USE_BUMPMAP":"",n.normalMap?"#define USE_NORMALMAP":"",n.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",n.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",n.displacementMap?"#define USE_DISPLACEMENTMAP":"",n.emissiveMap?"#define USE_EMISSIVEMAP":"",n.anisotropy?"#define USE_ANISOTROPY":"",n.anisotropyMap?"#define USE_ANISOTROPYMAP":"",n.clearcoatMap?"#define USE_CLEARCOATMAP":"",n.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",n.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",n.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",n.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",n.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",n.specularMap?"#define USE_SPECULARMAP":"",n.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",n.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",n.roughnessMap?"#define USE_ROUGHNESSMAP":"",n.metalnessMap?"#define USE_METALNESSMAP":"",n.alphaMap?"#define USE_ALPHAMAP":"",n.alphaHash?"#define USE_ALPHAHASH":"",n.transmission?"#define USE_TRANSMISSION":"",n.transmissionMap?"#define USE_TRANSMISSIONMAP":"",n.thicknessMap?"#define USE_THICKNESSMAP":"",n.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",n.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",n.mapUv?"#define MAP_UV "+n.mapUv:"",n.alphaMapUv?"#define ALPHAMAP_UV "+n.alphaMapUv:"",n.lightMapUv?"#define LIGHTMAP_UV "+n.lightMapUv:"",n.aoMapUv?"#define AOMAP_UV "+n.aoMapUv:"",n.emissiveMapUv?"#define EMISSIVEMAP_UV "+n.emissiveMapUv:"",n.bumpMapUv?"#define BUMPMAP_UV "+n.bumpMapUv:"",n.normalMapUv?"#define NORMALMAP_UV "+n.normalMapUv:"",n.displacementMapUv?"#define DISPLACEMENTMAP_UV "+n.displacementMapUv:"",n.metalnessMapUv?"#define METALNESSMAP_UV "+n.metalnessMapUv:"",n.roughnessMapUv?"#define ROUGHNESSMAP_UV "+n.roughnessMapUv:"",n.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+n.anisotropyMapUv:"",n.clearcoatMapUv?"#define CLEARCOATMAP_UV "+n.clearcoatMapUv:"",n.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+n.clearcoatNormalMapUv:"",n.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+n.clearcoatRoughnessMapUv:"",n.diffuseRoughnessMapUv?"#define DIFFUSE_ROUGHNESSMAP_UV "+n.diffuseRoughnessMapUv:"",n.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+n.iridescenceMapUv:"",n.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+n.iridescenceThicknessMapUv:"",n.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+n.sheenColorMapUv:"",n.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+n.sheenRoughnessMapUv:"",n.specularMapUv?"#define SPECULARMAP_UV "+n.specularMapUv:"",n.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+n.specularColorMapUv:"",n.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+n.specularIntensityMapUv:"",n.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+n.transmissionMapUv:"",n.thicknessMapUv?"#define THICKNESSMAP_UV "+n.thicknessMapUv:"",n.vertexTangents&&n.flatShading===!1?"#define USE_TANGENT":"",n.vertexNormals?"#define HAS_NORMAL":"",n.vertexColors?"#define USE_COLOR":"",n.vertexAlphas?"#define USE_COLOR_ALPHA":"",n.vertexUv1s?"#define USE_UV1":"",n.vertexUv2s?"#define USE_UV2":"",n.vertexUv3s?"#define USE_UV3":"",n.pointsUvs?"#define USE_POINTS_UV":"",n.flatShading?"#define FLAT_SHADED":"",n.skinning?"#define USE_SKINNING":"",n.morphTargets?"#define USE_MORPHTARGETS":"",n.morphNormals&&n.flatShading===!1?"#define USE_MORPHNORMALS":"",n.morphColors?"#define USE_MORPHCOLORS":"",n.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+n.morphTextureStride:"",n.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+n.morphTargetsCount:"",n.doubleSided?"#define DOUBLE_SIDED":"",n.flipSided?"#define FLIP_SIDED":"",n.shadowMapEnabled?"#define USE_SHADOWMAP":"",n.shadowMapEnabled?"#define "+l:"",n.sizeAttenuation?"#define USE_SIZEATTENUATION":"",n.numLightProbes>0?"#define USE_LIGHT_PROBES":"",n.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",n.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(Kc).join(`
`),m=[O1(n),"#define SHADER_TYPE "+n.shaderType,"#define SHADER_NAME "+n.shaderName,d,n.useFog&&n.fog?"#define USE_FOG":"",n.useFog&&n.fogExp2?"#define FOG_EXP2":"",n.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",n.map?"#define USE_MAP":"",n.matcap?"#define USE_MATCAP":"",n.envMap?"#define USE_ENVMAP":"",n.envMap?"#define "+c:"",n.envMap?"#define "+f:"",n.envMap?"#define "+p:"",n.envMapPMREM?"#define ENVMAP_MAX_LOD "+n.envMapMaxLod+".0":"",n.envMapPMREM?"#define ENVMAP_SIZE "+n.envMapSize+".0":"",n.lightMap?"#define USE_LIGHTMAP":"",n.aoMap?"#define USE_AOMAP":"",n.bumpMap?"#define USE_BUMPMAP":"",n.normalMap?"#define USE_NORMALMAP":"",n.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",n.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",n.packedNormalMap?"#define USE_PACKED_NORMALMAP":"",n.emissiveMap?"#define USE_EMISSIVEMAP":"",n.anisotropy?"#define USE_ANISOTROPY":"",n.anisotropyMap?"#define USE_ANISOTROPYMAP":"",n.clearcoat?"#define USE_CLEARCOAT":"",n.clearcoatMap?"#define USE_CLEARCOATMAP":"",n.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",n.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",n.diffuseRoughness?"#define USE_DIFFUSE_ROUGHNESS":"",n.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",n.dispersion?"#define USE_DISPERSION":"",n.retroreflection?"#define USE_RETROREFLECTION":"",n.iridescence?"#define USE_IRIDESCENCE":"",n.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",n.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",n.specularMap?"#define USE_SPECULARMAP":"",n.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",n.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",n.roughnessMap?"#define USE_ROUGHNESSMAP":"",n.metalnessMap?"#define USE_METALNESSMAP":"",n.alphaMap?"#define USE_ALPHAMAP":"",n.alphaTest?"#define USE_ALPHATEST":"",n.alphaHash?"#define USE_ALPHAHASH":"",n.sheen?"#define USE_SHEEN":"",n.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",n.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",n.transmission?"#define USE_TRANSMISSION":"",n.transmissionMap?"#define USE_TRANSMISSIONMAP":"",n.thicknessMap?"#define USE_THICKNESSMAP":"",n.vertexTangents&&n.flatShading===!1?"#define USE_TANGENT":"",n.vertexColors||n.instancingColor?"#define USE_COLOR":"",n.vertexAlphas||n.batchingColor?"#define USE_COLOR_ALPHA":"",n.vertexUv1s?"#define USE_UV1":"",n.vertexUv2s?"#define USE_UV2":"",n.vertexUv3s?"#define USE_UV3":"",n.pointsUvs?"#define USE_POINTS_UV":"",n.gradientMap?"#define USE_GRADIENTMAP":"",n.flatShading?"#define FLAT_SHADED":"",n.doubleSided?"#define DOUBLE_SIDED":"",n.flipSided?"#define FLIP_SIDED":"",n.shadowMapEnabled?"#define USE_SHADOWMAP":"",n.shadowMapEnabled?"#define "+l:"",n.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",n.numLightProbes>0?"#define USE_LIGHT_PROBES":"",n.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",n.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",n.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",n.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",n.toneMapping!==vs?"#define TONE_MAPPING":"",n.toneMapping!==vs?Zt.tonemapping_pars_fragment:"",n.toneMapping!==vs?LN("toneMapping",n.toneMapping):"",n.dithering?"#define DITHERING":"",n.opaque?"#define OPAQUE":"",Zt.colorspace_pars_fragment,NN("linearToOutputTexel",n.outputColorSpace),UN(),n.useDepthPacking?"#define DEPTH_PACKING "+n.depthPacking:"",`
`].filter(Kc).join(`
`)),r=u_(r),r=D1(r,n),r=L1(r,n),o=u_(o),o=D1(o,n),o=L1(o,n),r=U1(r),o=U1(o),n.isRawShaderMaterial!==!0&&(h=`#version 300 es
`,S=[u,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+S,m=["#define varying in",n.glslVersion===q0?"":"layout(location = 0) out highp vec4 pc_fragColor;",n.glslVersion===q0?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+m);let g=h+S+r,y=h+m+o,x=C1(s,s.VERTEX_SHADER,g),T=C1(s,s.FRAGMENT_SHADER,y);s.attachShader(v,x),s.attachShader(v,T),n.index0AttributeName!==void 0?s.bindAttribLocation(v,0,n.index0AttributeName):n.hasPositionAttribute===!0&&s.bindAttribLocation(v,0,"position"),s.linkProgram(v);function A(C){if(e.debug.checkShaderErrors){let U=s.getProgramInfoLog(v)||"",P=s.getShaderInfoLog(x)||"",k=s.getShaderInfoLog(T)||"",L=U.trim(),H=P.trim(),Y=k.trim(),X=!0,it=!0;if(s.getProgramParameter(v,s.LINK_STATUS)===!1)if(X=!1,typeof e.debug.onShaderError=="function")e.debug.onShaderError(s,v,x,T);else{let K=N1(s,x,"vertex"),nt=N1(s,T,"fragment");Bt("WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(v,s.VALIDATE_STATUS)+`

Material Name: `+C.name+`
Material Type: `+C.type+`

Program Info Log: `+L+`
`+K+`
`+nt)}else L!==""?Pt("WebGLProgram: Program Info Log:",L):(H===""||Y==="")&&(it=!1);it&&(C.diagnostics={runnable:X,programLog:L,vertexShader:{log:H,prefix:S},fragmentShader:{log:Y,prefix:m}})}s.deleteShader(x),s.deleteShader(T),_=new ul(s,v),E=PN(s,v)}let _;this.getUniforms=function(){return _===void 0&&A(this),_};let E;this.getAttributes=function(){return E===void 0&&A(this),E};let R=n.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return R===!1&&(R=s.getProgramParameter(v,AN)),R},this.destroy=function(){i.releaseStatesOfProgram(this),s.deleteProgram(v),this.program=void 0},this.type=n.shaderType,this.name=n.shaderName,this.id=wN++,this.cacheKey=t,this.usedTimes=1,this.program=v,this.vertexShader=x,this.fragmentShader=T,this}function KN(e){return e===Ya||e===Wc||e===qc}function JN(e,t,n,i,s,a){let r=new jo,o=new h_,l=new Set,c=[],f=new Map,p=i.logarithmicDepthBuffer,u={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distance",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function d(_){return l.add(_),_===0?"uv":`uv${_}`}function v(_,E,R,C,U,P){let k=C.fog,L=U.geometry,H=_.isMeshStandardMaterial||_.isMeshLambertMaterial||_.isMeshPhongMaterial?C.environment:null,Y=_.isMeshStandardMaterial||_.isMeshLambertMaterial&&!_.envMap||_.isMeshPhongMaterial&&!_.envMap,X=t.get(_.envMap||H,Y),it=u[_.type],K=i.precision;_.precision!==null&&(K=i.getMaxPrecision(_.precision),K!==_.precision&&Pt("WebGLProgram.getParameters:",_.precision,"not supported, using",K,"instead."));let nt=L.morphAttributes.position||L.morphAttributes.normal||L.morphAttributes.color,$=nt!==void 0?nt.length:0,bt=0;L.morphAttributes.position!==void 0&&(bt=1),L.morphAttributes.normal!==void 0&&(bt=2),L.morphAttributes.color!==void 0&&(bt=3);let Lt,Q,dt,St;if(it){let vt=xs[it];Lt=vt.vertexShader,Q=vt.fragmentShader}else{Lt=_.vertexShader,Q=_.fragmentShader;let vt=o.getVertexShaderStage(_),pe=o.getFragmentShaderStage(_);o.update(_,vt,pe),dt=vt.id,St=pe.id}let Ct=e.getRenderTarget(),pt=e.state.buffers.depth.getReversed(),Ut=U.isInstancedMesh===!0,ye=U.isBatchedMesh===!0,rt=!!_.map,Nt=!!_.matcap,It=!!X,Gt=It&&X.isPMREMTexture===!0,Te=!!_.aoMap,Ae=!!_.lightMap,fn=!!_.bumpMap&&_.wireframe===!1,we=!!_.normalMap,qn=!!_.displacementMap,Ie=!!_.emissiveMap,Un=!!_.metalnessMap,bn=!!_.roughnessMap,dn=_.anisotropy>0,I=_.clearcoat>0,On=_.diffuseRoughness>0,xe=_.dispersion>0,Se=_.retroreflectivity>0,gt=_.iridescence>0,ze=_.sheen>0,Dt=_.transmission>0,Ot=dn&&!!_.anisotropyMap,w=I&&!!_.clearcoatMap,b=I&&!!_.clearcoatNormalMap,F=I&&!!_.clearcoatRoughnessMap,st=On&&!!_.diffuseRoughnessMap,tt=gt&&!!_.iridescenceMap,ot=gt&&!!_.iridescenceThicknessMap,ut=ze&&!!_.sheenColorMap,W=ze&&!!_.sheenRoughnessMap,J=!!_.specularMap,at=!!_.specularColorMap,D=!!_.specularIntensityMap,j=Dt&&!!_.transmissionMap,Z=Dt&&!!_.thicknessMap,ht=!!_.gradientMap,ct=!!_.alphaMap,ft=_.alphaTest>0,wt=!!_.alphaHash,Yt=!!_.extensions,lt=vs;_.toneMapped&&(Ct===null||Ct.isXRRenderTarget===!0)&&(lt=e.toneMapping);let Rt=Gt?X.isCompressedCubeTexture?X.image[0].mipmaps:X.mipmaps:null,qt={shaderID:it,shaderType:_.type,shaderName:_.name,vertexShader:Lt,fragmentShader:Q,defines:_.defines,customVertexShaderID:dt,customFragmentShaderID:St,isRawShaderMaterial:_.isRawShaderMaterial===!0,glslVersion:_.glslVersion,precision:K,batching:ye,batchingColor:ye&&U._colorsTexture!==null,instancing:Ut,instancingColor:Ut&&U.instanceColor!==null,instancingMorph:Ut&&U.morphTexture!==null,outputColorSpace:Ct===null?e.outputColorSpace:Ct.isXRRenderTarget===!0?Ct.texture.colorSpace:se.workingColorSpace,alphaToCoverage:!!_.alphaToCoverage,map:rt,matcap:Nt,envMap:It,envMapMode:It&&X.mapping,envMapPMREM:Gt,envMapMaxLod:Gt?Rt.length-1:null,envMapSize:Gt?Rt[0].width:null,aoMap:Te,lightMap:Ae,bumpMap:fn,normalMap:we,displacementMap:qn,emissiveMap:Ie,normalMapObjectSpace:we&&_.normalMapType===e1,normalMapTangentSpace:we&&_.normalMapType===Cd,packedNormalMap:we&&_.normalMapType===Cd&&KN(_.normalMap.format),metalnessMap:Un,roughnessMap:bn,anisotropy:dn,anisotropyMap:Ot,clearcoat:I,clearcoatMap:w,clearcoatNormalMap:b,clearcoatRoughnessMap:F,diffuseRoughness:On,diffuseRoughnessMap:st,dispersion:xe,retroreflection:Se,iridescence:gt,iridescenceMap:tt,iridescenceThicknessMap:ot,sheen:ze,sheenColorMap:ut,sheenRoughnessMap:W,specularMap:J,specularColorMap:at,specularIntensityMap:D,transmission:Dt,transmissionMap:j,thicknessMap:Z,gradientMap:ht,opaque:_.transparent===!1&&_.blending===ol&&_.alphaToCoverage===!1,alphaMap:ct,alphaTest:ft,alphaHash:wt,combine:_.combine,mapUv:rt&&d(_.map.channel),aoMapUv:Te&&d(_.aoMap.channel),lightMapUv:Ae&&d(_.lightMap.channel),bumpMapUv:fn&&d(_.bumpMap.channel),normalMapUv:we&&d(_.normalMap.channel),displacementMapUv:qn&&d(_.displacementMap.channel),emissiveMapUv:Ie&&d(_.emissiveMap.channel),metalnessMapUv:Un&&d(_.metalnessMap.channel),roughnessMapUv:bn&&d(_.roughnessMap.channel),anisotropyMapUv:Ot&&d(_.anisotropyMap.channel),clearcoatMapUv:w&&d(_.clearcoatMap.channel),clearcoatNormalMapUv:b&&d(_.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:F&&d(_.clearcoatRoughnessMap.channel),diffuseRoughnessMapUv:st&&d(_.diffuseRoughnessMap.channel),iridescenceMapUv:tt&&d(_.iridescenceMap.channel),iridescenceThicknessMapUv:ot&&d(_.iridescenceThicknessMap.channel),sheenColorMapUv:ut&&d(_.sheenColorMap.channel),sheenRoughnessMapUv:W&&d(_.sheenRoughnessMap.channel),specularMapUv:J&&d(_.specularMap.channel),specularColorMapUv:at&&d(_.specularColorMap.channel),specularIntensityMapUv:D&&d(_.specularIntensityMap.channel),transmissionMapUv:j&&d(_.transmissionMap.channel),thicknessMapUv:Z&&d(_.thicknessMap.channel),alphaMapUv:ct&&d(_.alphaMap.channel),vertexTangents:!!L.attributes.tangent&&(we||dn),vertexNormals:!!L.attributes.normal,vertexColors:_.vertexColors,vertexAlphas:_.vertexColors===!0&&!!L.attributes.color&&L.attributes.color.itemSize===4,pointsUvs:U.isPoints===!0&&!!L.attributes.uv&&(rt||ct),fog:!!k,useFog:_.fog===!0,fogExp2:!!k&&k.isFogExp2,flatShading:_.wireframe===!1&&(_.flatShading===!0||L.attributes.normal===void 0&&we===!1&&(_.isMeshLambertMaterial||_.isMeshPhongMaterial||_.isMeshStandardMaterial||_.isMeshPhysicalMaterial)),sizeAttenuation:_.sizeAttenuation===!0,logarithmicDepthBuffer:p,reversedDepthBuffer:pt,skinning:U.isSkinnedMesh===!0,hasPositionAttribute:L.attributes.position!==void 0,morphTargets:L.morphAttributes.position!==void 0,morphNormals:L.morphAttributes.normal!==void 0,morphColors:L.morphAttributes.color!==void 0,morphTargetsCount:$,morphTextureStride:bt,numSunLights:E.sun.length,numDirLights:E.directional.length,numPointLights:E.point.length,numSpotLights:E.spot.length,numSpotLightMaps:E.spotLightMap.length,numRectAreaLights:E.rectArea.length,numHemiLights:E.hemi.length,numSunLightShadows:E.sunShadowMap.length,numDirLightShadows:E.directionalShadowMap.length,numPointLightShadows:E.pointShadowMap.length,numSpotLightShadows:E.spotShadowMap.length,numSpotLightShadowsWithMaps:E.numSpotLightShadowsWithMaps,numLightProbes:E.numLightProbes,numLightProbeGrids:P.filter(vt=>vt.texture!==null).length,numClippingPlanes:a.numPlanes,numClipIntersection:a.numIntersection,dithering:_.dithering,shadowMapEnabled:e.shadowMap.enabled&&R.length>0,shadowMapType:e.shadowMap.type,toneMapping:lt,decodeVideoTexture:rt&&_.map.isVideoTexture===!0&&se.getTransfer(_.map.colorSpace)===de,decodeVideoTextureEmissive:Ie&&_.emissiveMap.isVideoTexture===!0&&se.getTransfer(_.emissiveMap.colorSpace)===de,premultipliedAlpha:_.premultipliedAlpha,doubleSided:_.side===_s,flipSided:_.side===Wn,useDepthPacking:_.depthPacking>=0,depthPacking:_.depthPacking||0,index0AttributeName:_.index0AttributeName,extensionClipCullDistance:Yt&&_.extensions.clipCullDistance===!0&&n.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(Yt&&_.extensions.multiDraw===!0||ye)&&n.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:n.has("KHR_parallel_shader_compile"),customProgramCacheKey:_.customProgramCacheKey()};return qt.vertexUv1s=l.has(1),qt.vertexUv2s=l.has(2),qt.vertexUv3s=l.has(3),l.clear(),qt}function S(_){let E=[];if(_.shaderID?E.push(_.shaderID):(E.push(_.customVertexShaderID),E.push(_.customFragmentShaderID)),_.defines!==void 0)for(let R in _.defines)E.push(R),E.push(_.defines[R]);return _.isRawShaderMaterial===!1&&(m(E,_),h(E,_),E.push(e.outputColorSpace)),E.push(_.customProgramCacheKey),E.join()}function m(_,E){_.push(E.precision),_.push(E.outputColorSpace),_.push(E.envMapMode),_.push(E.envMapPMREM),_.push(E.envMapMaxLod),_.push(E.envMapSize),_.push(E.mapUv),_.push(E.alphaMapUv),_.push(E.lightMapUv),_.push(E.aoMapUv),_.push(E.bumpMapUv),_.push(E.normalMapUv),_.push(E.displacementMapUv),_.push(E.emissiveMapUv),_.push(E.metalnessMapUv),_.push(E.roughnessMapUv),_.push(E.anisotropyMapUv),_.push(E.clearcoatMapUv),_.push(E.clearcoatNormalMapUv),_.push(E.clearcoatRoughnessMapUv),_.push(E.diffuseRoughnessMapUv),_.push(E.iridescenceMapUv),_.push(E.iridescenceThicknessMapUv),_.push(E.sheenColorMapUv),_.push(E.sheenRoughnessMapUv),_.push(E.specularMapUv),_.push(E.specularColorMapUv),_.push(E.specularIntensityMapUv),_.push(E.transmissionMapUv),_.push(E.thicknessMapUv),_.push(E.combine),_.push(E.fogExp2),_.push(E.sizeAttenuation),_.push(E.morphTargetsCount),_.push(E.numSunLights),_.push(E.numDirLights),_.push(E.numPointLights),_.push(E.numSpotLights),_.push(E.numSpotLightMaps),_.push(E.numHemiLights),_.push(E.numRectAreaLights),_.push(E.numSunLightShadows),_.push(E.numDirLightShadows),_.push(E.numPointLightShadows),_.push(E.numSpotLightShadows),_.push(E.numSpotLightShadowsWithMaps),_.push(E.numLightProbes),_.push(E.numLightProbeGrids),_.push(E.shadowMapType),_.push(E.toneMapping),_.push(E.numClippingPlanes),_.push(E.numClipIntersection),_.push(E.depthPacking)}function h(_,E){r.disableAll(),E.instancing&&r.enable(0),E.instancingColor&&r.enable(1),E.instancingMorph&&r.enable(2),E.matcap&&r.enable(3),E.envMap&&r.enable(4),E.normalMapObjectSpace&&r.enable(5),E.normalMapTangentSpace&&r.enable(6),E.clearcoat&&r.enable(7),E.iridescence&&r.enable(8),E.alphaTest&&r.enable(9),E.vertexColors&&r.enable(10),E.vertexAlphas&&r.enable(11),E.vertexUv1s&&r.enable(12),E.vertexUv2s&&r.enable(13),E.vertexUv3s&&r.enable(14),E.vertexTangents&&r.enable(15),E.anisotropy&&r.enable(16),E.alphaHash&&r.enable(17),E.batching&&r.enable(18),E.dispersion&&r.enable(19),E.retroreflection&&r.enable(24),E.diffuseRoughness&&r.enable(25),E.batchingColor&&r.enable(20),E.gradientMap&&r.enable(21),E.packedNormalMap&&r.enable(22),E.vertexNormals&&r.enable(23),_.push(r.mask),r.disableAll(),E.fog&&r.enable(0),E.useFog&&r.enable(1),E.flatShading&&r.enable(2),E.logarithmicDepthBuffer&&r.enable(3),E.reversedDepthBuffer&&r.enable(4),E.skinning&&r.enable(5),E.morphTargets&&r.enable(6),E.morphNormals&&r.enable(7),E.morphColors&&r.enable(8),E.premultipliedAlpha&&r.enable(9),E.shadowMapEnabled&&r.enable(10),E.doubleSided&&r.enable(11),E.flipSided&&r.enable(12),E.useDepthPacking&&r.enable(13),E.dithering&&r.enable(14),E.transmission&&r.enable(15),E.sheen&&r.enable(16),E.opaque&&r.enable(17),E.pointsUvs&&r.enable(18),E.decodeVideoTexture&&r.enable(19),E.decodeVideoTextureEmissive&&r.enable(20),E.alphaToCoverage&&r.enable(21),E.numLightProbeGrids>0&&r.enable(22),E.hasPositionAttribute&&r.enable(23),_.push(r.mask)}function g(_){let E=u[_.type],R;if(E){let C=xs[E];R=m1.clone(C.uniforms)}else R=_.uniforms;return R}function y(_,E){let R=f.get(E);return R!==void 0?++R.usedTimes:(R=new YN(e,E,_,s),c.push(R),f.set(E,R)),R}function x(_){if(--_.usedTimes===0){let E=c.indexOf(_);c[E]=c[c.length-1],c.pop(),f.delete(_.cacheKey),_.destroy()}}function T(_){o.remove(_)}function A(){o.dispose()}return{getParameters:v,getProgramCacheKey:S,getUniforms:g,acquireProgram:y,releaseProgram:x,releaseShaderCache:T,programs:c,dispose:A}}function QN(){let e=new WeakMap;function t(r){return e.has(r)}function n(r){let o=e.get(r);return o===void 0&&(o={},e.set(r,o)),o}function i(r){e.delete(r)}function s(r,o,l){e.get(r)[o]=l}function a(){e=new WeakMap}return{has:t,get:n,remove:i,update:s,dispose:a}}function jN(e,t){return e.groupOrder!==t.groupOrder?e.groupOrder-t.groupOrder:e.renderOrder!==t.renderOrder?e.renderOrder-t.renderOrder:e.material.id!==t.material.id?e.material.id-t.material.id:e.materialVariant!==t.materialVariant?e.materialVariant-t.materialVariant:e.z!==t.z?e.z-t.z:e.id-t.id}function I1(e,t){return e.groupOrder!==t.groupOrder?e.groupOrder-t.groupOrder:e.renderOrder!==t.renderOrder?e.renderOrder-t.renderOrder:e.z!==t.z?t.z-e.z:e.id-t.id}function P1(){let e=[],t=0,n=[],i=[],s=[];function a(){t=0,n.length=0,i.length=0,s.length=0}function r(u){let d=0;return u.isInstancedMesh&&(d+=2),u.isSkinnedMesh&&(d+=1),d}function o(u,d,v,S,m,h){let g=e[t];return g===void 0?(g={id:u.id,object:u,geometry:d,material:v,materialVariant:r(u),groupOrder:S,renderOrder:u.renderOrder,z:m,group:h},e[t]=g):(g.id=u.id,g.object=u,g.geometry=d,g.material=v,g.materialVariant=r(u),g.groupOrder=S,g.renderOrder=u.renderOrder,g.z=m,g.group=h),t++,g}function l(u,d,v,S,m,h,g){g.reversedDepth===!0&&(m=-m);let y=o(u,d,v,S,m,h);v.transmission>0?i.push(y):v.transparent===!0?s.push(y):n.push(y)}function c(u,d,v,S,m,h){let g=o(u,d,v,S,m,h);v.transmission>0?i.unshift(g):v.transparent===!0?s.unshift(g):n.unshift(g)}function f(u,d){n.length>1&&n.sort(u||jN),i.length>1&&i.sort(d||I1),s.length>1&&s.sort(d||I1)}function p(){for(let u=t,d=e.length;u<d;u++){let v=e[u];if(v.id===null)break;v.id=null,v.object=null,v.geometry=null,v.material=null,v.group=null}}return{opaque:n,transmissive:i,transparent:s,init:a,push:l,unshift:c,finish:p,sort:f}}function $N(){let e=new WeakMap;function t(i,s){let a=e.get(i),r;return a===void 0?(r=new P1,e.set(i,[r])):s>=a.length?(r=new P1,a.push(r)):r=a[s],r}function n(){e=new WeakMap}return{get:t,dispose:n}}function tD(){let e={};return{get:function(t){if(e[t.id]!==void 0)return e[t.id];let n;switch(t.type){case"SunLight":case"DirectionalLight":n={direction:new G,color:new te};break;case"SpotLight":n={position:new G,direction:new G,color:new te,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":n={position:new G,color:new te,distance:0,decay:0};break;case"HemisphereLight":n={direction:new G,skyColor:new te,groundColor:new te};break;case"RectAreaLight":n={color:new te,position:new G,halfWidth:new G,halfHeight:new G};break}return e[t.id]=n,n}}}function eD(){let e={};return{get:function(t){if(e[t.id]!==void 0)return e[t.id];let n;switch(t.type){case"SunLight":case"DirectionalLight":n={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Qt};break;case"SpotLight":n={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Qt};break;case"PointLight":n={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Qt,shadowCameraNear:1,shadowCameraFar:1e3};break}return e[t.id]=n,n}}}function iD(e,t){return(t.castShadow?2:0)-(e.castShadow?2:0)+(t.map?1:0)-(e.map?1:0)}function sD(e){let t=new tD,n=eD(),i={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let c=0;c<9;c++)i.probe.push(new G);let s=new G,a=new Oe,r=new Oe;function o(c){let f=0,p=0,u=0;for(let P=0;P<9;P++)i.probe[P].set(0,0,0);let d=0,v=0,S=0,m=0,h=0,g=0,y=0,x=0,T=0,A=0,_=0,E=0,R=0,C=0;c.sort(iD);for(let P=0,k=c.length;P<k;P++){let L=c[P],H=L.color,Y=L.intensity,X=L.distance,it=null;if(L.shadow&&L.shadow.map&&(L.shadow.map.texture.format===Ya?it=L.shadow.map.texture:it=L.shadow.map.depthTexture||L.shadow.map.texture),L.isAmbientLight)f+=H.r*Y,p+=H.g*Y,u+=H.b*Y;else if(L.isLightProbe){for(let K=0;K<9;K++)i.probe[K].addScaledVector(L.sh.coefficients[K],Y);C++}else if(L.isSunLight){let K=t.get(L);if(K.color.copy(L.color).multiplyScalar(L.intensity),L.castShadow){let nt=L.shadow,$=n.get(L);$.shadowIntensity=nt.intensity,$.shadowBias=nt.bias,$.shadowNormalBias=nt.normalBias,$.shadowRadius=nt.radius,$.shadowMapSize.copy(nt.mapSize).multiply(nt.getFrameExtents()),i.sunShadow[v]=$,i.sunShadowMap[v]=it;let bt=nt.getViewportCount();for(let Lt=0;Lt<bt;Lt++)i.sunShadowMatrix[S+Lt]=nt.getMatrix(Lt),i.sunShadowCascade[S+Lt]=nt._cascadeData[Lt];S+=bt,v++}i.sun[d]=K,d++}else if(L.isDirectionalLight){let K=t.get(L);if(K.color.copy(L.color).multiplyScalar(L.intensity),L.castShadow){let nt=L.shadow,$=n.get(L);$.shadowIntensity=nt.intensity,$.shadowBias=nt.bias,$.shadowNormalBias=nt.normalBias,$.shadowRadius=nt.radius,$.shadowMapSize=nt.mapSize,i.directionalShadow[m]=$,i.directionalShadowMap[m]=it,i.directionalShadowMatrix[m]=L.shadow.matrix,T++}i.directional[m]=K,m++}else if(L.isSpotLight){let K=t.get(L);K.position.setFromMatrixPosition(L.matrixWorld),K.color.copy(H).multiplyScalar(Y),K.distance=X,K.coneCos=Math.cos(L.angle),K.penumbraCos=Math.cos(L.angle*(1-L.penumbra)),K.decay=L.decay,i.spot[g]=K;let nt=L.shadow;if(L.map&&(i.spotLightMap[E]=L.map,E++,nt.updateMatrices(L),L.castShadow&&R++),i.spotLightMatrix[g]=nt.matrix,L.castShadow){let $=n.get(L);$.shadowIntensity=nt.intensity,$.shadowBias=nt.bias,$.shadowNormalBias=nt.normalBias,$.shadowRadius=nt.radius,$.shadowMapSize=nt.mapSize,i.spotShadow[g]=$,i.spotShadowMap[g]=it,_++}g++}else if(L.isRectAreaLight){let K=t.get(L);K.color.copy(H).multiplyScalar(Y),K.halfWidth.set(L.width*.5,0,0),K.halfHeight.set(0,L.height*.5,0),i.rectArea[y]=K,y++}else if(L.isPointLight){let K=t.get(L);if(K.color.copy(L.color).multiplyScalar(L.intensity),K.distance=L.distance,K.decay=L.decay,L.castShadow){let nt=L.shadow,$=n.get(L);$.shadowIntensity=nt.intensity,$.shadowBias=nt.bias,$.shadowNormalBias=nt.normalBias,$.shadowRadius=nt.radius,$.shadowMapSize=nt.mapSize,$.shadowCameraNear=nt.camera.near,$.shadowCameraFar=nt.camera.far,i.pointShadow[h]=$,i.pointShadowMap[h]=it,i.pointShadowMatrix[h]=L.shadow.matrix,A++}i.point[h]=K,h++}else if(L.isHemisphereLight){let K=t.get(L);K.skyColor.copy(L.color).multiplyScalar(Y),K.groundColor.copy(L.groundColor).multiplyScalar(Y),i.hemi[x]=K,x++}}y>0&&(e.has("OES_texture_float_linear")===!0?(i.rectAreaLTC1=yt.LTC_FLOAT_1,i.rectAreaLTC2=yt.LTC_FLOAT_2):(i.rectAreaLTC1=yt.LTC_HALF_1,i.rectAreaLTC2=yt.LTC_HALF_2)),i.ambient[0]=f,i.ambient[1]=p,i.ambient[2]=u;let U=i.hash;(U.sunLength!==d||U.directionalLength!==m||U.pointLength!==h||U.spotLength!==g||U.rectAreaLength!==y||U.hemiLength!==x||U.numSunShadows!==v||U.numDirectionalShadows!==T||U.numPointShadows!==A||U.numSpotShadows!==_||U.numSpotMaps!==E||U.numLightProbes!==C)&&(i.sun.length=d,i.directional.length=m,i.spot.length=g,i.rectArea.length=y,i.point.length=h,i.hemi.length=x,i.sunShadow.length=v,i.sunShadowMap.length=v,i.sunShadowMatrix.length=S,i.sunShadowCascade.length=S,i.directionalShadow.length=T,i.directionalShadowMap.length=T,i.directionalShadowMatrix.length=T,i.pointShadow.length=A,i.pointShadowMap.length=A,i.pointShadowMatrix.length=A,i.spotShadow.length=_,i.spotShadowMap.length=_,i.spotLightMatrix.length=_+E-R,i.spotLightMap.length=E,i.numSpotLightShadowsWithMaps=R,i.numLightProbes=C,U.sunLength=d,U.directionalLength=m,U.pointLength=h,U.spotLength=g,U.rectAreaLength=y,U.hemiLength=x,U.numSunShadows=v,U.numDirectionalShadows=T,U.numPointShadows=A,U.numSpotShadows=_,U.numSpotMaps=E,U.numLightProbes=C,i.version=nD++)}function l(c,f){let p=0,u=0,d=0,v=0,S=0,m=0,h=f.matrixWorldInverse;for(let g=0,y=c.length;g<y;g++){let x=c[g];if(x.isSunLight){let T=i.sun[p];T.direction.setFromMatrixPosition(x.matrixWorld),T.direction.transformDirection(h),p++}else if(x.isDirectionalLight){let T=i.directional[u];T.direction.setFromMatrixPosition(x.matrixWorld),s.setFromMatrixPosition(x.target.matrixWorld),T.direction.sub(s),T.direction.transformDirection(h),u++}else if(x.isSpotLight){let T=i.spot[v];T.position.setFromMatrixPosition(x.matrixWorld),T.position.applyMatrix4(h),T.direction.setFromMatrixPosition(x.matrixWorld),s.setFromMatrixPosition(x.target.matrixWorld),T.direction.sub(s),T.direction.transformDirection(h),v++}else if(x.isRectAreaLight){let T=i.rectArea[S];T.position.setFromMatrixPosition(x.matrixWorld),T.position.applyMatrix4(h),r.identity(),a.copy(x.matrixWorld),a.premultiply(h),r.extractRotation(a),T.halfWidth.set(x.width*.5,0,0),T.halfHeight.set(0,x.height*.5,0),T.halfWidth.applyMatrix4(r),T.halfHeight.applyMatrix4(r),S++}else if(x.isPointLight){let T=i.point[d];T.position.setFromMatrixPosition(x.matrixWorld),T.position.applyMatrix4(h),d++}else if(x.isHemisphereLight){let T=i.hemi[m];T.direction.setFromMatrixPosition(x.matrixWorld),T.direction.transformDirection(h),m++}}}return{setup:o,setupView:l,state:i}}function F1(e){let t=new sD(e),n=[],i=[],s=[];function a(p){f.camera=p,n.length=0,i.length=0,s.length=0}function r(p){p.isLightProbeGrid?s.push(p):n.push(p)}function o(p){i.push(p)}function l(){t.setup(n),s.sort((p,u)=>p.priority-u.priority||p.id-u.id)}function c(p){t.setupView(n,p)}let f={lightsArray:n,shadowsArray:i,lightProbeGridArray:s,camera:null,lights:t,transmissionRenderTarget:{},textureUnits:0};return{init:a,state:f,setupLights:l,setupLightsView:c,pushLight:r,pushShadow:o}}function aD(e){let t=new WeakMap;function n(s,a=0){let r=t.get(s),o;return r===void 0?(o=new F1(e),t.set(s,[o])):a>=r.length?(o=new F1(e),r.push(o)):o=r[a],o}function i(){t=new WeakMap}return{get:n,dispose:i}}function uD(e,t,n){let i=new Ha,s=new Qt,a=new Qt,r=new Be,o=new wf,l=new Cf,c={},f=n.maxTextureSize,p={[qa]:Wn,[Wn]:qa,[_s]:_s},u=new gs({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new Qt},radius:{value:4}},vertexShader:rD,fragmentShader:oD}),d=u.clone();d.defines.HORIZONTAL_PASS=1;let v=new ki;v.setAttribute("position",new fs(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let S=new kt(v,u),m=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=Bc;let h=this.type;this.render=function(A,_,E){if(m.enabled===!1||m.autoUpdate===!1&&m.needsUpdate===!1||A.length===0)return;this.type===Vf&&(Pt("WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead."),this.type=Bc);let R=e.getRenderTarget(),C=e.getActiveCubeFace(),U=e.getActiveMipmapLevel(),P=e.state;P.setBlending(Cr),P.buffers.depth.getReversed()===!0?P.buffers.color.setClear(0,0,0,0):P.buffers.color.setClear(1,1,1,1),P.buffers.depth.setTest(!0),P.setScissorTest(!1);let k=h!==this.type;k&&_.traverse(function(L){L.material&&(Array.isArray(L.material)?L.material.forEach(H=>H.needsUpdate=!0):L.material.needsUpdate=!0)});for(let L=0,H=A.length;L<H;L++){let Y=A[L],X=Y.shadow;if(X===void 0){Pt("WebGLShadowMap:",Y,"has no shadow.");continue}if(X.autoUpdate===!1&&X.needsUpdate===!1)continue;s.copy(X.mapSize);let it=X.getFrameExtents();s.multiply(it),a.copy(X.mapSize),(s.x>f||s.y>f)&&(s.x>f&&(a.x=Math.floor(f/it.x),s.x=a.x*it.x,X.mapSize.x=a.x),s.y>f&&(a.y=Math.floor(f/it.y),s.y=a.y*it.y,X.mapSize.y=a.y));let K=e.state.buffers.depth.getReversed();if(X.camera._reversedDepth=K,X.map===null||k===!0){if(X.map!==null&&(X.map.depthTexture!==null&&(X.map.depthTexture.dispose(),X.map.depthTexture=null),X.map.dispose()),this.type===rl){if(Y.isPointLight){Pt("WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.");continue}X.map=new gi(s.x,s.y,{format:Ya,type:qi,minFilter:kn,magFilter:kn,generateMipmaps:!1}),X.map.texture.name=Y.name+".shadowMap",X.map.depthTexture=new Zs(s.x,s.y,Wi),X.map.depthTexture.name=Y.name+".shadowMapDepth",X.map.depthTexture.format=qs,X.map.depthTexture.compareFunction=null,X.map.depthTexture.minFilter=hn,X.map.depthTexture.magFilter=hn}else Y.isPointLight?(X.map=new Jc(s.x),X.map.depthTexture=new Dc(s.x,Xi)):(X.map=new gi(s.x,s.y),X.map.depthTexture=new Zs(s.x,s.y,Xi)),X.map.depthTexture.name=Y.name+".shadowMap",X.map.depthTexture.format=qs,this.type===Bc?(X.map.depthTexture.compareFunction=K?X0:k0,X.map.depthTexture.minFilter=kn,X.map.depthTexture.magFilter=kn):(X.map.depthTexture.compareFunction=null,X.map.depthTexture.minFilter=hn,X.map.depthTexture.magFilter=hn);X.camera.updateProjectionMatrix()}X.map.isWebGLCubeRenderTarget!==!0&&(X.map.width!==s.x||X.map.height!==s.y)&&X.map.setSize(s.x,s.y);let nt=X.map.isWebGLCubeRenderTarget?6:X.getViewportCount();Y.isPointLight!==!0&&X.updateMatrices(Y,E);let $=(X.camera.layers.mask&4294967294)!==0?X.camera.layers:E.layers;for(let bt=0;bt<nt;bt++){let Lt=X.getCamera(bt);if(Y.isPointLight){let Q=X.camera,dt=X.matrix,St=Y.distance||Q.far;St!==Q.far&&(Q.far=St,Q.updateProjectionMatrix()),Zc.setFromMatrixPosition(Y.matrixWorld),Q.position.copy(Zc),r_.copy(Q.position),r_.add(lD[bt]),Q.up.copy(cD[bt]),Q.lookAt(r_),Q.updateMatrixWorld(),dt.makeTranslation(-Zc.x,-Zc.y,-Zc.z),B1.multiplyMatrices(Q.projectionMatrix,Q.matrixWorldInverse),X._frustum.setFromProjectionMatrix(B1,Q.coordinateSystem,Q.reversedDepth)}if(X.map.isWebGLCubeRenderTarget)e.setRenderTarget(X.map,bt),e.clear();else{bt===0&&(e.setRenderTarget(X.map),e.clear());let Q=X.getViewport(bt);r.set(a.x*Q.x,a.y*Q.y,a.x*Q.z,a.y*Q.w),P.viewport(r)}i=X.getFrustum(bt),x(_,E,Lt,Y,$,this.type)}X.isPointLightShadow!==!0&&this.type===rl&&g(X,E),X.needsUpdate=!1}h=this.type,m.needsUpdate=!1,e.setRenderTarget(R,C,U)};function g(A,_){let E=t.update(S);u.defines.VSM_SAMPLES!==A.blurSamples&&(u.defines.VSM_SAMPLES=A.blurSamples,d.defines.VSM_SAMPLES=A.blurSamples,u.needsUpdate=!0,d.needsUpdate=!0),A.mapPass===null?A.mapPass=new gi(s.x,s.y,{format:Ya,type:qi}):(A.mapPass.width!==A.map.width||A.mapPass.height!==A.map.height)&&A.mapPass.setSize(A.map.width,A.map.height),u.uniforms.shadow_pass.value=A.map.depthTexture,u.uniforms.resolution.value.set(A.map.width,A.map.height),u.uniforms.radius.value=A.radius,e.setRenderTarget(A.mapPass),e.clear(),e.renderBufferDirect(_,null,E,u,S,null),d.uniforms.shadow_pass.value=A.mapPass.texture,d.uniforms.resolution.value.set(A.map.width,A.map.height),d.uniforms.radius.value=A.radius,e.setRenderTarget(A.map),e.clear(),e.renderBufferDirect(_,null,E,d,S,null)}function y(A,_,E,R){let C=null,U=E.isPointLight===!0?A.customDistanceMaterial:A.customDepthMaterial;if(U!==void 0)C=U;else if(C=E.isPointLight===!0?l:o,e.localClippingEnabled&&_.clipShadows===!0&&Array.isArray(_.clippingPlanes)&&_.clippingPlanes.length!==0||_.displacementMap&&_.displacementScale!==0||_.alphaMap&&_.alphaTest>0||_.map&&_.alphaTest>0||_.alphaToCoverage===!0){let P=C.uuid,k=_.uuid,L=c[P];L===void 0&&(L={},c[P]=L);let H=L[k];H===void 0&&(H=C.clone(),L[k]=H,_.addEventListener("dispose",T)),C=H}if(C.visible=_.visible,C.wireframe=_.wireframe,R===rl?C.side=_.shadowSide!==null?_.shadowSide:_.side:C.side=_.shadowSide!==null?_.shadowSide:p[_.side],C.alphaMap=_.alphaMap,C.alphaTest=_.alphaToCoverage===!0?.5:_.alphaTest,C.map=_.map,C.clipShadows=_.clipShadows,C.clippingPlanes=_.clippingPlanes,C.clipIntersection=_.clipIntersection,C.displacementMap=_.displacementMap,C.displacementScale=_.displacementScale,C.displacementBias=_.displacementBias,C.wireframeLinewidth=_.wireframeLinewidth,C.linewidth=_.linewidth,E.isPointLight===!0&&C.isMeshDistanceMaterial===!0){let P=e.properties.get(C);P.light=E}return C}function x(A,_,E,R,C,U){if(A.visible===!1)return;if(A.layers.test(C)&&(A.isMesh||A.isLine||A.isPoints)&&(A.castShadow||A.receiveShadow&&U===rl)&&(!A.frustumCulled||A.intersectsFrustum(i))){A.modelViewMatrix.multiplyMatrices(E.matrixWorldInverse,A.matrixWorld);let L=t.update(A),H=A.material;if(Array.isArray(H)){let Y=L.groups;for(let X=0,it=Y.length;X<it;X++){let K=Y[X],nt=H[K.materialIndex];if(nt&&nt.visible){let $=y(A,nt,R,U);A.onBeforeShadow(e,A,_,E,L,$,K),e.renderBufferDirect(E,null,L,$,A,K),A.onAfterShadow(e,A,_,E,L,$,K)}}}else if(H.visible){let Y=y(A,H,R,U);A.onBeforeShadow(e,A,_,E,L,Y,null),e.renderBufferDirect(E,null,L,Y,A,null),A.onAfterShadow(e,A,_,E,L,Y,null)}}let k=A.children;for(let L=0,H=k.length;L<H;L++)x(k[L],_,E,R,C,U)}function T(A){A.target.removeEventListener("dispose",T);for(let E in c){let R=c[E],C=A.target.uuid;C in R&&(R[C].dispose(),delete R[C])}}}function hD(e,t){function n(){let D=!1,j=new Be,Z=null,ht=new Be(0,0,0,0);return{setMask:function(ct){Z!==ct&&!D&&(e.colorMask(ct,ct,ct,ct),Z=ct)},setLocked:function(ct){D=ct},setClear:function(ct,ft,wt,Yt,lt){lt===!0&&(ct*=Yt,ft*=Yt,wt*=Yt),j.set(ct,ft,wt,Yt),ht.equals(j)===!1&&(e.clearColor(ct,ft,wt,Yt),ht.copy(j))},reset:function(){D=!1,Z=null,ht.set(-1,0,0,0)}}}function i(){let D=!1,j=!1,Z=null,ht=null,ct=null;return{setReversed:function(ft){if(j!==ft){let wt=t.get("EXT_clip_control");ft?wt.clipControlEXT(wt.LOWER_LEFT_EXT,wt.ZERO_TO_ONE_EXT):wt.clipControlEXT(wt.LOWER_LEFT_EXT,wt.NEGATIVE_ONE_TO_ONE_EXT),j=ft;let Yt=ct;ct=null,this.setClear(Yt)}},getReversed:function(){return j},setTest:function(ft){ft?pt(e.DEPTH_TEST):Ut(e.DEPTH_TEST)},setMask:function(ft){Z!==ft&&!D&&(e.depthMask(ft),Z=ft)},setFunc:function(ft){if(j&&(ft=f1[ft]),ht!==ft){switch(ft){case hf:e.depthFunc(e.NEVER);break;case ff:e.depthFunc(e.ALWAYS);break;case df:e.depthFunc(e.LESS);break;case Zo:e.depthFunc(e.LEQUAL);break;case pf:e.depthFunc(e.EQUAL);break;case mf:e.depthFunc(e.GEQUAL);break;case gf:e.depthFunc(e.GREATER);break;case _f:e.depthFunc(e.NOTEQUAL);break;default:e.depthFunc(e.LEQUAL)}ht=ft}},setLocked:function(ft){D=ft},setClear:function(ft){ct!==ft&&(ct=ft,j&&(ft=1-ft),e.clearDepth(ft))},reset:function(){D=!1,Z=null,ht=null,ct=null,j=!1}}}function s(){let D=!1,j=null,Z=null,ht=null,ct=null,ft=null,wt=null,Yt=null,lt=null;return{setTest:function(Rt){D||(Rt?pt(e.STENCIL_TEST):Ut(e.STENCIL_TEST))},setMask:function(Rt){j!==Rt&&!D&&(e.stencilMask(Rt),j=Rt)},setFunc:function(Rt,qt,vt){(Z!==Rt||ht!==qt||ct!==vt)&&(e.stencilFunc(Rt,qt,vt),Z=Rt,ht=qt,ct=vt)},setOp:function(Rt,qt,vt){(ft!==Rt||wt!==qt||Yt!==vt)&&(e.stencilOp(Rt,qt,vt),ft=Rt,wt=qt,Yt=vt)},setLocked:function(Rt){D=Rt},setClear:function(Rt){lt!==Rt&&(e.clearStencil(Rt),lt=Rt)},reset:function(){D=!1,j=null,Z=null,ht=null,ct=null,ft=null,wt=null,Yt=null,lt=null}}}let a=new n,r=new i,o=new s,l={},c=new WeakMap,f={},p={},u={},d=new WeakMap,v=[],S=null,m=!1,h=null,g=null,y=null,x=null,T=null,A=null,_=null,E=new te(0,0,0),R=0,C=!1,U=null,P=null,k=null,L=null,H=null,Y=e.getParameter(e.MAX_COMBINED_TEXTURE_IMAGE_UNITS),X=!1,it=0,K=e.getParameter(e.VERSION);K.indexOf("WebGL")!==-1?(it=parseFloat(/^WebGL (\d)/.exec(K)[1]),X=it>=1):K.indexOf("OpenGL ES")!==-1&&(it=parseFloat(/^OpenGL ES (\d)/.exec(K)[1]),X=it>=2);let nt=null,$={},bt=e.getParameter(e.SCISSOR_BOX),Lt=e.getParameter(e.VIEWPORT),Q=new Be().fromArray(bt),dt=new Be().fromArray(Lt);function St(D,j,Z,ht){let ct=new Uint8Array(4),ft=e.createTexture();e.bindTexture(D,ft),e.texParameteri(D,e.TEXTURE_MIN_FILTER,e.NEAREST),e.texParameteri(D,e.TEXTURE_MAG_FILTER,e.NEAREST);for(let wt=0;wt<Z;wt++)D===e.TEXTURE_3D||D===e.TEXTURE_2D_ARRAY?e.texImage3D(j,0,e.RGBA,1,1,ht,0,e.RGBA,e.UNSIGNED_BYTE,ct):e.texImage2D(j+wt,0,e.RGBA,1,1,0,e.RGBA,e.UNSIGNED_BYTE,ct);return ft}let Ct={};Ct[e.TEXTURE_2D]=St(e.TEXTURE_2D,e.TEXTURE_2D,1),Ct[e.TEXTURE_CUBE_MAP]=St(e.TEXTURE_CUBE_MAP,e.TEXTURE_CUBE_MAP_POSITIVE_X,6),Ct[e.TEXTURE_2D_ARRAY]=St(e.TEXTURE_2D_ARRAY,e.TEXTURE_2D_ARRAY,1,1),Ct[e.TEXTURE_3D]=St(e.TEXTURE_3D,e.TEXTURE_3D,1,1),a.setClear(0,0,0,1),r.setClear(1),o.setClear(0),pt(e.DEPTH_TEST),r.setFunc(Zo),fn(!1),we(b0),pt(e.CULL_FACE),Te(Cr);function pt(D){f[D]!==!0&&(e.enable(D),f[D]=!0)}function Ut(D){f[D]!==!1&&(e.disable(D),f[D]=!1)}function ye(D,j){return u[D]!==j?(e.bindFramebuffer(D,j),u[D]=j,D===e.DRAW_FRAMEBUFFER&&(u[e.FRAMEBUFFER]=j),D===e.FRAMEBUFFER&&(u[e.DRAW_FRAMEBUFFER]=j),!0):!1}function rt(D,j){let Z=v,ht=!1;if(D){Z=d.get(j),Z===void 0&&(Z=[],d.set(j,Z));let ct=D.textures;if(Z.length!==ct.length||Z[0]!==e.COLOR_ATTACHMENT0){for(let ft=0,wt=ct.length;ft<wt;ft++)Z[ft]=e.COLOR_ATTACHMENT0+ft;Z.length=ct.length,ht=!0}}else Z[0]!==e.BACK&&(Z[0]=e.BACK,ht=!0);ht&&e.drawBuffers(Z)}function Nt(D){return S!==D?(e.useProgram(D),S=D,!0):!1}let It={[Rr]:e.FUNC_ADD,[OM]:e.FUNC_SUBTRACT,[IM]:e.FUNC_REVERSE_SUBTRACT};It[PM]=e.MIN,It[FM]=e.MAX;let Gt={[BM]:e.ZERO,[zM]:e.ONE,[HM]:e.SRC_COLOR,[A0]:e.SRC_ALPHA,[qM]:e.SRC_ALPHA_SATURATE,[XM]:e.DST_COLOR,[VM]:e.DST_ALPHA,[GM]:e.ONE_MINUS_SRC_COLOR,[w0]:e.ONE_MINUS_SRC_ALPHA,[WM]:e.ONE_MINUS_DST_COLOR,[kM]:e.ONE_MINUS_DST_ALPHA,[YM]:e.CONSTANT_COLOR,[ZM]:e.ONE_MINUS_CONSTANT_COLOR,[KM]:e.CONSTANT_ALPHA,[JM]:e.ONE_MINUS_CONSTANT_ALPHA};function Te(D,j,Z,ht,ct,ft,wt,Yt,lt,Rt){if(D===Cr){m===!0&&(Ut(e.BLEND),m=!1);return}if(m===!1&&(pt(e.BLEND),m=!0),D!==UM){if(D!==h||Rt!==C){if((g!==Rr||T!==Rr)&&(e.blendEquation(e.FUNC_ADD),g=Rr,T=Rr),Rt)switch(D){case ol:e.blendFuncSeparate(e.ONE,e.ONE_MINUS_SRC_ALPHA,e.ONE,e.ONE_MINUS_SRC_ALPHA);break;case M0:e.blendFunc(e.ONE,e.ONE);break;case E0:e.blendFuncSeparate(e.ZERO,e.ONE_MINUS_SRC_COLOR,e.ZERO,e.ONE);break;case T0:e.blendFuncSeparate(e.DST_COLOR,e.ONE_MINUS_SRC_ALPHA,e.ZERO,e.ONE);break;default:Bt("WebGLState: Invalid blending: ",D);break}else switch(D){case ol:e.blendFuncSeparate(e.SRC_ALPHA,e.ONE_MINUS_SRC_ALPHA,e.ONE,e.ONE_MINUS_SRC_ALPHA);break;case M0:e.blendFuncSeparate(e.SRC_ALPHA,e.ONE,e.ONE,e.ONE);break;case E0:Bt("WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case T0:Bt("WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:Bt("WebGLState: Invalid blending: ",D);break}y=null,x=null,A=null,_=null,E.set(0,0,0),R=0,h=D,C=Rt}return}ct=ct||j,ft=ft||Z,wt=wt||ht,(j!==g||ct!==T)&&(e.blendEquationSeparate(It[j],It[ct]),g=j,T=ct),(Z!==y||ht!==x||ft!==A||wt!==_)&&(e.blendFuncSeparate(Gt[Z],Gt[ht],Gt[ft],Gt[wt]),y=Z,x=ht,A=ft,_=wt),(Yt.equals(E)===!1||lt!==R)&&(e.blendColor(Yt.r,Yt.g,Yt.b,lt),E.copy(Yt),R=lt),h=D,C=!1}function Ae(D,j){D.side===_s?Ut(e.CULL_FACE):pt(e.CULL_FACE);let Z=D.side===Wn;j&&(Z=!Z),fn(Z),D.blending===ol&&D.transparent===!1?Te(Cr):Te(D.blending,D.blendEquation,D.blendSrc,D.blendDst,D.blendEquationAlpha,D.blendSrcAlpha,D.blendDstAlpha,D.blendColor,D.blendAlpha,D.premultipliedAlpha),r.setFunc(D.depthFunc),r.setTest(D.depthTest),r.setMask(D.depthWrite),a.setMask(D.colorWrite);let ht=D.stencilWrite;o.setTest(ht),ht&&(o.setMask(D.stencilWriteMask),o.setFunc(D.stencilFunc,D.stencilRef,D.stencilFuncMask),o.setOp(D.stencilFail,D.stencilZFail,D.stencilZPass)),Ie(D.polygonOffset,D.polygonOffsetFactor,D.polygonOffsetUnits),D.alphaToCoverage===!0?pt(e.SAMPLE_ALPHA_TO_COVERAGE):Ut(e.SAMPLE_ALPHA_TO_COVERAGE)}function fn(D){U!==D&&(D?e.frontFace(e.CW):e.frontFace(e.CCW),U=D)}function we(D){D!==DM?(pt(e.CULL_FACE),D!==P&&(D===b0?e.cullFace(e.BACK):D===LM?e.cullFace(e.FRONT):e.cullFace(e.FRONT_AND_BACK))):Ut(e.CULL_FACE),P=D}function qn(D){D!==k&&(X&&e.lineWidth(D),k=D)}function Ie(D,j,Z){D?(pt(e.POLYGON_OFFSET_FILL),(L!==j||H!==Z)&&(L=j,H=Z,r.getReversed()&&(j=-j,Z=-Z),e.polygonOffset(j,Z))):Ut(e.POLYGON_OFFSET_FILL)}function Un(D){D?pt(e.SCISSOR_TEST):Ut(e.SCISSOR_TEST)}function bn(D){D===void 0&&(D=e.TEXTURE0+Y-1),nt!==D&&(e.activeTexture(D),nt=D)}function dn(D,j,Z){Z===void 0&&(nt===null?Z=e.TEXTURE0+Y-1:Z=nt);let ht=$[Z];ht===void 0&&(ht={type:void 0,texture:void 0},$[Z]=ht),(ht.type!==D||ht.texture!==j)&&(nt!==Z&&(e.activeTexture(Z),nt=Z),e.bindTexture(D,j||Ct[D]),ht.type=D,ht.texture=j)}function I(){let D=$[nt];D!==void 0&&D.type!==void 0&&(e.bindTexture(D.type,null),D.type=void 0,D.texture=void 0)}function On(){try{e.compressedTexImage2D(...arguments)}catch(D){Bt("WebGLState:",D)}}function xe(){try{e.compressedTexImage3D(...arguments)}catch(D){Bt("WebGLState:",D)}}function Se(){try{e.texSubImage2D(...arguments)}catch(D){Bt("WebGLState:",D)}}function gt(){try{e.texSubImage3D(...arguments)}catch(D){Bt("WebGLState:",D)}}function ze(){try{e.compressedTexSubImage2D(...arguments)}catch(D){Bt("WebGLState:",D)}}function Dt(){try{e.compressedTexSubImage3D(...arguments)}catch(D){Bt("WebGLState:",D)}}function Ot(){try{e.texStorage2D(...arguments)}catch(D){Bt("WebGLState:",D)}}function w(){try{e.texStorage3D(...arguments)}catch(D){Bt("WebGLState:",D)}}function b(){try{e.texImage2D(...arguments)}catch(D){Bt("WebGLState:",D)}}function F(){try{e.texImage3D(...arguments)}catch(D){Bt("WebGLState:",D)}}function st(D){return p[D]!==void 0?p[D]:e.getParameter(D)}function tt(D,j){p[D]!==j&&(e.pixelStorei(D,j),p[D]=j)}function ot(D){Q.equals(D)===!1&&(e.scissor(D.x,D.y,D.z,D.w),Q.copy(D))}function ut(D){dt.equals(D)===!1&&(e.viewport(D.x,D.y,D.z,D.w),dt.copy(D))}function W(D,j){let Z=c.get(j);Z===void 0&&(Z=new WeakMap,c.set(j,Z));let ht=Z.get(D);ht===void 0&&(ht=e.getUniformBlockIndex(j,D.name),e.uniformBlockBinding(j,ht,ht),Z.set(D,ht))}function J(D,j,Z){let ct=c.get(j).get(D);l[ct]!==Z&&(e.bindBufferBase(e.UNIFORM_BUFFER,ct,Z),l[ct]=Z)}function at(){e.disable(e.BLEND),e.disable(e.CULL_FACE),e.disable(e.DEPTH_TEST),e.disable(e.POLYGON_OFFSET_FILL),e.disable(e.SCISSOR_TEST),e.disable(e.STENCIL_TEST),e.disable(e.SAMPLE_ALPHA_TO_COVERAGE),e.blendEquation(e.FUNC_ADD),e.blendFunc(e.ONE,e.ZERO),e.blendFuncSeparate(e.ONE,e.ZERO,e.ONE,e.ZERO),e.blendColor(0,0,0,0),e.colorMask(!0,!0,!0,!0),e.clearColor(0,0,0,0),e.depthMask(!0),e.depthFunc(e.LESS),r.setReversed(!1),e.clearDepth(1),e.stencilMask(4294967295),e.stencilFunc(e.ALWAYS,0,4294967295),e.stencilOp(e.KEEP,e.KEEP,e.KEEP),e.clearStencil(0),e.cullFace(e.BACK),e.frontFace(e.CCW),e.polygonOffset(0,0),e.activeTexture(e.TEXTURE0),e.bindFramebuffer(e.FRAMEBUFFER,null),e.bindFramebuffer(e.DRAW_FRAMEBUFFER,null),e.bindFramebuffer(e.READ_FRAMEBUFFER,null),e.useProgram(null),e.lineWidth(1),e.scissor(0,0,e.canvas.width,e.canvas.height),e.viewport(0,0,e.canvas.width,e.canvas.height),e.pixelStorei(e.PACK_ALIGNMENT,4),e.pixelStorei(e.UNPACK_ALIGNMENT,4),e.pixelStorei(e.UNPACK_FLIP_Y_WEBGL,!1),e.pixelStorei(e.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),e.pixelStorei(e.UNPACK_COLORSPACE_CONVERSION_WEBGL,e.BROWSER_DEFAULT_WEBGL),e.pixelStorei(e.PACK_ROW_LENGTH,0),e.pixelStorei(e.PACK_SKIP_PIXELS,0),e.pixelStorei(e.PACK_SKIP_ROWS,0),e.pixelStorei(e.UNPACK_ROW_LENGTH,0),e.pixelStorei(e.UNPACK_IMAGE_HEIGHT,0),e.pixelStorei(e.UNPACK_SKIP_PIXELS,0),e.pixelStorei(e.UNPACK_SKIP_ROWS,0),e.pixelStorei(e.UNPACK_SKIP_IMAGES,0),f={},p={},nt=null,$={},u={},l={},d=new WeakMap,v=[],S=null,m=!1,h=null,g=null,y=null,x=null,T=null,A=null,_=null,E=new te(0,0,0),R=0,C=!1,U=null,P=null,k=null,L=null,H=null,Q.set(0,0,e.canvas.width,e.canvas.height),dt.set(0,0,e.canvas.width,e.canvas.height),a.reset(),r.reset(),o.reset()}return{buffers:{color:a,depth:r,stencil:o},enable:pt,disable:Ut,bindFramebuffer:ye,drawBuffers:rt,useProgram:Nt,setBlending:Te,setMaterial:Ae,setFlipSided:fn,setCullFace:we,setLineWidth:qn,setPolygonOffset:Ie,setScissorTest:Un,activeTexture:bn,bindTexture:dn,unbindTexture:I,compressedTexImage2D:On,compressedTexImage3D:xe,texImage2D:b,texImage3D:F,pixelStorei:tt,getParameter:st,updateUBOMapping:W,uniformBlockBinding:J,texStorage2D:Ot,texStorage3D:w,texSubImage2D:Se,texSubImage3D:gt,compressedTexSubImage2D:ze,compressedTexSubImage3D:Dt,scissor:ot,viewport:ut,reset:at}}function fD(e,t,n,i,s,a,r){let o=t.has("WEBGL_multisampled_render_to_texture")?t.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator=="undefined"?!1:/OculusBrowser/g.test(navigator.userAgent),c=new Qt,f=new WeakMap,p=new Set,u,d=new WeakMap,v=new Set,S=new FinalizationRegistry(w=>v.delete(w)),m=!1;try{m=typeof OffscreenCanvas!="undefined"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function h(w,b){return m?new OffscreenCanvas(w,b):Ec("canvas")}function g(w,b,F){let st=1,tt=Ot(w);if((tt.width>F||tt.height>F)&&(st=F/Math.max(tt.width,tt.height)),st<1)if(typeof HTMLImageElement!="undefined"&&w instanceof HTMLImageElement||typeof HTMLCanvasElement!="undefined"&&w instanceof HTMLCanvasElement||typeof ImageBitmap!="undefined"&&w instanceof ImageBitmap||typeof VideoFrame!="undefined"&&w instanceof VideoFrame){let ot=Math.floor(st*tt.width),ut=Math.floor(st*tt.height);u===void 0&&(u=h(ot,ut));let W=b?h(ot,ut):u;return W.width=ot,W.height=ut,W.getContext("2d").drawImage(w,0,0,ot,ut),Pt("WebGLRenderer: Texture has been resized from ("+tt.width+"x"+tt.height+") to ("+ot+"x"+ut+")."),W}else return"data"in w&&Pt("WebGLRenderer: Image in DataTexture is too big ("+tt.width+"x"+tt.height+")."),w;return w}function y(w){return w.generateMipmaps}function x(w){e.generateMipmap(w)}function T(w){return w.isWebGLCubeRenderTarget?e.TEXTURE_CUBE_MAP:w.isWebGL3DRenderTarget?e.TEXTURE_3D:w.isWebGLArrayRenderTarget||w.isCompressedArrayTexture?e.TEXTURE_2D_ARRAY:e.TEXTURE_2D}function A(w,b,F,st,tt,ot=!1){if(w!==null){if(e[w]!==void 0)return e[w];Pt("WebGLRenderer: Attempt to use non-existing WebGL internal format '"+w+"'")}let ut;st&&(ut=t.get("EXT_texture_norm16"),ut||Pt("WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension"));let W=b;if(b===e.RED&&(F===e.FLOAT&&(W=e.R32F),F===e.HALF_FLOAT&&(W=e.R16F),F===e.UNSIGNED_BYTE&&(W=e.R8),F===e.UNSIGNED_SHORT&&ut&&(W=ut.R16_EXT),F===e.SHORT&&ut&&(W=ut.R16_SNORM_EXT)),b===e.RED_INTEGER&&(F===e.UNSIGNED_BYTE&&(W=e.R8UI),F===e.UNSIGNED_SHORT&&(W=e.R16UI),F===e.UNSIGNED_INT&&(W=e.R32UI),F===e.BYTE&&(W=e.R8I),F===e.SHORT&&(W=e.R16I),F===e.INT&&(W=e.R32I)),b===e.RG&&(F===e.FLOAT&&(W=e.RG32F),F===e.HALF_FLOAT&&(W=e.RG16F),F===e.UNSIGNED_BYTE&&(W=e.RG8),F===e.UNSIGNED_SHORT&&ut&&(W=ut.RG16_EXT),F===e.SHORT&&ut&&(W=ut.RG16_SNORM_EXT)),b===e.RG_INTEGER&&(F===e.UNSIGNED_BYTE&&(W=e.RG8UI),F===e.UNSIGNED_SHORT&&(W=e.RG16UI),F===e.UNSIGNED_INT&&(W=e.RG32UI),F===e.BYTE&&(W=e.RG8I),F===e.SHORT&&(W=e.RG16I),F===e.INT&&(W=e.RG32I)),b===e.RGB_INTEGER&&(F===e.UNSIGNED_BYTE&&(W=e.RGB8UI),F===e.UNSIGNED_SHORT&&(W=e.RGB16UI),F===e.UNSIGNED_INT&&(W=e.RGB32UI),F===e.BYTE&&(W=e.RGB8I),F===e.SHORT&&(W=e.RGB16I),F===e.INT&&(W=e.RGB32I)),b===e.RGBA_INTEGER&&(F===e.UNSIGNED_BYTE&&(W=e.RGBA8UI),F===e.UNSIGNED_SHORT&&(W=e.RGBA16UI),F===e.UNSIGNED_INT&&(W=e.RGBA32UI),F===e.BYTE&&(W=e.RGBA8I),F===e.SHORT&&(W=e.RGBA16I),F===e.INT&&(W=e.RGBA32I)),b===e.RGB&&(F===e.UNSIGNED_SHORT&&ut&&(W=ut.RGB16_EXT),F===e.SHORT&&ut&&(W=ut.RGB16_SNORM_EXT),F===e.UNSIGNED_INT_5_9_9_9_REV&&(W=e.RGB9_E5),F===e.UNSIGNED_INT_10F_11F_11F_REV&&(W=e.R11F_G11F_B10F)),b===e.RGBA){let J=ot?Mc:se.getTransfer(tt);F===e.FLOAT&&(W=e.RGBA32F),F===e.HALF_FLOAT&&(W=e.RGBA16F),F===e.UNSIGNED_BYTE&&(W=J===de?e.SRGB8_ALPHA8:e.RGBA8),F===e.UNSIGNED_SHORT&&ut&&(W=ut.RGBA16_EXT),F===e.SHORT&&ut&&(W=ut.RGBA16_SNORM_EXT),F===e.UNSIGNED_SHORT_4_4_4_4&&(W=e.RGBA4),F===e.UNSIGNED_SHORT_5_5_5_1&&(W=e.RGB5_A1)}return(W===e.R16F||W===e.R32F||W===e.RG16F||W===e.RG32F||W===e.RGBA16F||W===e.RGBA32F)&&t.get("EXT_color_buffer_float"),W}function _(w,b){let F;return w?b===null||b===Xi||b===Dr?F=e.DEPTH24_STENCIL8:b===Wi?F=e.DEPTH32F_STENCIL8:b===cl&&(F=e.DEPTH24_STENCIL8,Pt("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):b===null||b===Xi||b===Dr?F=e.DEPTH_COMPONENT24:b===Wi?F=e.DEPTH_COMPONENT32F:b===cl&&(F=e.DEPTH_COMPONENT16),F}function E(w,b){return y(w)===!0||w.isFramebufferTexture&&w.minFilter!==hn&&w.minFilter!==kn?Math.log2(Math.max(b.width,b.height))+1:w.mipmaps.length>0?w.mipmaps.length:w.isCompressedTexture&&Array.isArray(w.image)?b.mipmaps.length:1}function R(w){let b=new WeakRef(w);i.get(w).__ref=b,v.add(b),S.register(w,b,b)}function C(w){let b=i.get(w).__ref;b!==void 0&&(v.delete(b),S.unregister(b))}function U(w){k(w.target)}function P(w){L(w.target)}function k(w){w.removeEventListener("dispose",U),C(w),Y(w),w.isVideoTexture&&f.delete(w),w.isHTMLTexture&&p.delete(w)}function L(w){w.removeEventListener("dispose",P),C(w),it(w)}function H(){for(let w of v){let b=w.deref();b!==void 0&&(b.isRenderTarget===!0?L(b):k(b))}v.clear(),p.clear()}function Y(w){let b=i.get(w);if(b.__webglInit===void 0)return;let F=w.source,st=d.get(F);if(st){let tt=st[b.__cacheKey];tt.usedTimes--,tt.usedTimes===0&&X(w),Object.keys(st).length===0&&d.delete(F)}i.remove(w)}function X(w){let b=i.get(w);e.deleteTexture(b.__webglTexture);let F=w.source,st=d.get(F);delete st[b.__cacheKey],r.memory.textures--}function it(w){let b=i.get(w);b.__depthDisposeCallback&&b.__depthDisposeCallback();let F=w.depthTexture;if(F&&F.renderTarget===w&&k(F),w.isWebGLCubeRenderTarget)for(let tt=0;tt<6;tt++){if(Array.isArray(b.__webglFramebuffer[tt]))for(let ot=0;ot<b.__webglFramebuffer[tt].length;ot++)e.deleteFramebuffer(b.__webglFramebuffer[tt][ot]);else e.deleteFramebuffer(b.__webglFramebuffer[tt]);b.__webglDepthbuffer&&e.deleteRenderbuffer(b.__webglDepthbuffer[tt])}else{if(Array.isArray(b.__webglFramebuffer))for(let tt=0;tt<b.__webglFramebuffer.length;tt++)e.deleteFramebuffer(b.__webglFramebuffer[tt]);else e.deleteFramebuffer(b.__webglFramebuffer);if(b.__webglDepthbuffer&&e.deleteRenderbuffer(b.__webglDepthbuffer),b.__webglMultisampledFramebuffer&&e.deleteFramebuffer(b.__webglMultisampledFramebuffer),b.__webglColorRenderbuffer)for(let tt=0;tt<b.__webglColorRenderbuffer.length;tt++)b.__webglColorRenderbuffer[tt]&&e.deleteRenderbuffer(b.__webglColorRenderbuffer[tt]);b.__webglDepthRenderbuffer&&e.deleteRenderbuffer(b.__webglDepthRenderbuffer)}let st=w.textures;for(let tt=0,ot=st.length;tt<ot;tt++){let ut=i.get(st[tt]);ut.__webglTexture&&(e.deleteTexture(ut.__webglTexture),r.memory.textures--),i.remove(st[tt])}i.remove(w)}let K=0;function nt(){K=0}function $(){return K}function bt(w){K=w}function Lt(){let w=K;return w>=s.maxTextures&&Pt("WebGLTextures: Trying to use "+(w+1)+" texture units while this GPU supports only "+s.maxTextures),K+=1,w}function Q(w){let b=[];return b.push(w.wrapS),b.push(w.wrapT),b.push(w.wrapR||0),b.push(w.magFilter),b.push(w.minFilter),b.push(w.anisotropy),b.push(w.internalFormat),b.push(w.format),b.push(w.type),b.push(w.generateMipmaps),b.push(w.mipmapsAutoUpdate),b.push(w.premultiplyAlpha),b.push(w.flipY),b.push(w.unpackAlignment),b.push(w.colorSpace),b.join()}function dt(w,b){let F=i.get(w);if(w.isVideoTexture&&ze(w),w.isRenderTargetTexture===!1&&w.isExternalTexture!==!0&&w.version>0&&F.__version!==w.version){let st=w.image;if(st===null)Pt("WebGLRenderer: Texture marked for update but no image data found.");else if(st.complete===!1)Pt("WebGLRenderer: Texture marked for update but image is incomplete");else{Ae(F,w,b);return}}else w.isExternalTexture&&(F.__webglTexture=w.sourceTexture?w.sourceTexture:null);n.bindTexture(e.TEXTURE_2D,F.__webglTexture,e.TEXTURE0+b)}function St(w,b){let F=i.get(w);if(w.isRenderTargetTexture===!1&&w.version>0&&F.__version!==w.version){Ae(F,w,b);return}else w.isExternalTexture&&(F.__webglTexture=w.sourceTexture?w.sourceTexture:null);n.bindTexture(e.TEXTURE_2D_ARRAY,F.__webglTexture,e.TEXTURE0+b)}function Ct(w,b){let F=i.get(w);if(w.isRenderTargetTexture===!1&&w.version>0&&F.__version!==w.version){Ae(F,w,b);return}n.bindTexture(e.TEXTURE_3D,F.__webglTexture,e.TEXTURE0+b)}function pt(w,b){let F=i.get(w);if(w.version>0&&F.__version!==w.version){fn(F,w,b);return}n.bindTexture(e.TEXTURE_CUBE_MAP,F.__webglTexture,e.TEXTURE0+b)}let Ut={[Ar]:e.REPEAT,[hs]:e.CLAMP_TO_EDGE,[vf]:e.MIRRORED_REPEAT},ye={[hn]:e.NEAREST,[$M]:e.NEAREST_MIPMAP_NEAREST,[Hc]:e.NEAREST_MIPMAP_LINEAR,[kn]:e.LINEAR,[Wf]:e.LINEAR_MIPMAP_NEAREST,[Ks]:e.LINEAR_MIPMAP_LINEAR},rt={[i1]:e.NEVER,[W0]:e.ALWAYS,[s1]:e.LESS,[k0]:e.LEQUAL,[a1]:e.EQUAL,[X0]:e.GEQUAL,[r1]:e.GREATER,[o1]:e.NOTEQUAL};function Nt(w,b){if(b.type===Wi&&t.has("OES_texture_float_linear")===!1&&(b.magFilter===kn||b.magFilter===Wf||b.magFilter===Hc||b.magFilter===Ks||b.minFilter===kn||b.minFilter===Wf||b.minFilter===Hc||b.minFilter===Ks)&&Pt("WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),e.texParameteri(w,e.TEXTURE_WRAP_S,Ut[b.wrapS]),e.texParameteri(w,e.TEXTURE_WRAP_T,Ut[b.wrapT]),(w===e.TEXTURE_3D||w===e.TEXTURE_2D_ARRAY)&&e.texParameteri(w,e.TEXTURE_WRAP_R,Ut[b.wrapR]),e.texParameteri(w,e.TEXTURE_MAG_FILTER,ye[b.magFilter]),e.texParameteri(w,e.TEXTURE_MIN_FILTER,ye[b.minFilter]),b.compareFunction&&(e.texParameteri(w,e.TEXTURE_COMPARE_MODE,e.COMPARE_REF_TO_TEXTURE),e.texParameteri(w,e.TEXTURE_COMPARE_FUNC,rt[b.compareFunction])),t.has("EXT_texture_filter_anisotropic")===!0){if(b.magFilter===hn||b.minFilter!==Hc&&b.minFilter!==Ks||b.type===Wi&&t.has("OES_texture_float_linear")===!1)return;if(b.anisotropy>1||i.get(b).__currentAnisotropy){let F=t.get("EXT_texture_filter_anisotropic");e.texParameterf(w,F.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(b.anisotropy,s.getMaxAnisotropy())),i.get(b).__currentAnisotropy=b.anisotropy}}}function It(w,b){let F=!1;w.__webglInit===void 0&&(w.__webglInit=!0,b.addEventListener("dispose",U),R(b));let st=b.source,tt=d.get(st);tt===void 0&&(tt={},d.set(st,tt));let ot=Q(b);if(ot!==w.__cacheKey){tt[ot]===void 0&&(tt[ot]={texture:e.createTexture(),usedTimes:0},r.memory.textures++,F=!0),tt[ot].usedTimes++;let ut=tt[w.__cacheKey];ut!==void 0&&(tt[w.__cacheKey].usedTimes--,ut.usedTimes===0&&X(b)),w.__cacheKey=ot,w.__webglTexture=tt[ot].texture}return F}function Gt(w,b,F){return Math.floor(Math.floor(w/F)/b)}function Te(w,b,F,st){let ot=w.updateRanges;if(ot.length===0)n.texSubImage2D(e.TEXTURE_2D,0,0,0,b.width,b.height,F,st,b.data);else{ot.sort((D,j)=>D.start-j.start);let ut=0;for(let D=1;D<ot.length;D++){let j=ot[ut],Z=ot[D],ht=j.start+j.count,ct=Gt(Z.start,b.width,4),ft=Gt(j.start,b.width,4);Z.start<=ht+1&&ct===ft&&Gt(Z.start+Z.count-1,b.width,4)===ct?j.count=Math.max(j.count,Z.start+Z.count-j.start):(++ut,ot[ut]=Z)}ot.length=ut+1;let W=n.getParameter(e.UNPACK_ROW_LENGTH),J=n.getParameter(e.UNPACK_SKIP_PIXELS),at=n.getParameter(e.UNPACK_SKIP_ROWS);n.pixelStorei(e.UNPACK_ROW_LENGTH,b.width);for(let D=0,j=ot.length;D<j;D++){let Z=ot[D],ht=Math.floor(Z.start/4),ct=Math.ceil(Z.count/4),ft=ht%b.width,wt=Math.floor(ht/b.width),Yt=ct,lt=1;n.pixelStorei(e.UNPACK_SKIP_PIXELS,ft),n.pixelStorei(e.UNPACK_SKIP_ROWS,wt),n.texSubImage2D(e.TEXTURE_2D,0,ft,wt,Yt,lt,F,st,b.data)}w.clearUpdateRanges(),n.pixelStorei(e.UNPACK_ROW_LENGTH,W),n.pixelStorei(e.UNPACK_SKIP_PIXELS,J),n.pixelStorei(e.UNPACK_SKIP_ROWS,at)}}function Ae(w,b,F){let st=e.TEXTURE_2D;(b.isDataArrayTexture||b.isCompressedArrayTexture)&&(st=e.TEXTURE_2D_ARRAY),b.isData3DTexture&&(st=e.TEXTURE_3D);let tt=It(w,b),ot=b.source;n.bindTexture(st,w.__webglTexture,e.TEXTURE0+F);let ut=i.get(ot);if(ot.version!==ut.__version||tt===!0){if(n.activeTexture(e.TEXTURE0+F),(typeof ImageBitmap!="undefined"&&b.image instanceof ImageBitmap)===!1){let lt=se.getPrimaries(se.workingColorSpace),Rt=b.colorSpace===Qs?null:se.getPrimaries(b.colorSpace),qt=b.colorSpace===Qs||lt===Rt?e.NONE:e.BROWSER_DEFAULT_WEBGL;n.pixelStorei(e.UNPACK_FLIP_Y_WEBGL,b.flipY),n.pixelStorei(e.UNPACK_PREMULTIPLY_ALPHA_WEBGL,b.premultiplyAlpha),n.pixelStorei(e.UNPACK_COLORSPACE_CONVERSION_WEBGL,qt)}n.pixelStorei(e.UNPACK_ALIGNMENT,b.unpackAlignment);let J=g(b.image,!1,s.maxTextureSize);J=Dt(b,J);let at=a.convert(b.format,b.colorSpace),D=a.convert(b.type),j=A(b.internalFormat,at,D,b.normalized,b.colorSpace,b.isVideoTexture);Nt(st,b);let Z,ht=b.mipmaps,ct=b.isVideoTexture!==!0,ft=ut.__version===void 0||tt===!0,wt=ot.dataReady,Yt=E(b,J);if(b.isDepthTexture)j=_(b.format===Js,b.type),ft&&(ct?n.texStorage2D(e.TEXTURE_2D,1,j,J.width,J.height):n.texImage2D(e.TEXTURE_2D,0,j,J.width,J.height,0,at,D,null));else if(b.isDataTexture)if(ht.length>0){ct&&ft&&n.texStorage2D(e.TEXTURE_2D,Yt,j,ht[0].width,ht[0].height);for(let lt=0,Rt=ht.length;lt<Rt;lt++)Z=ht[lt],ct?wt&&n.texSubImage2D(e.TEXTURE_2D,lt,0,0,Z.width,Z.height,at,D,Z.data):n.texImage2D(e.TEXTURE_2D,lt,j,Z.width,Z.height,0,at,D,Z.data);b.generateMipmaps=!1}else ct?(ft&&n.texStorage2D(e.TEXTURE_2D,Yt,j,J.width,J.height),wt&&Te(b,J,at,D)):n.texImage2D(e.TEXTURE_2D,0,j,J.width,J.height,0,at,D,J.data);else if(b.isCompressedTexture)if(b.isCompressedArrayTexture){ct&&ft&&n.texStorage3D(e.TEXTURE_2D_ARRAY,Yt,j,ht[0].width,ht[0].height,J.depth);for(let lt=0,Rt=ht.length;lt<Rt;lt++)if(Z=ht[lt],b.format!==Yi)if(at!==null)if(ct){if(wt)if(b.layerUpdates.size>0){let qt=j0(Z.width,Z.height,b.format,b.type);for(let vt of b.layerUpdates){let pe=Z.data.subarray(vt*qt/Z.data.BYTES_PER_ELEMENT,(vt+1)*qt/Z.data.BYTES_PER_ELEMENT);n.compressedTexSubImage3D(e.TEXTURE_2D_ARRAY,lt,0,0,vt,Z.width,Z.height,1,at,pe)}}else n.compressedTexSubImage3D(e.TEXTURE_2D_ARRAY,lt,0,0,0,Z.width,Z.height,J.depth,at,Z.data)}else n.compressedTexImage3D(e.TEXTURE_2D_ARRAY,lt,j,Z.width,Z.height,J.depth,0,Z.data,0,0);else Pt("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else ct?wt&&n.texSubImage3D(e.TEXTURE_2D_ARRAY,lt,0,0,0,Z.width,Z.height,J.depth,at,D,Z.data):n.texImage3D(e.TEXTURE_2D_ARRAY,lt,j,Z.width,Z.height,J.depth,0,at,D,Z.data);b.layerUpdates.size>0&&b.clearLayerUpdates()}else{ct&&ft&&n.texStorage2D(e.TEXTURE_2D,Yt,j,ht[0].width,ht[0].height);for(let lt=0,Rt=ht.length;lt<Rt;lt++)Z=ht[lt],b.format!==Yi?at!==null?ct?wt&&n.compressedTexSubImage2D(e.TEXTURE_2D,lt,0,0,Z.width,Z.height,at,Z.data):n.compressedTexImage2D(e.TEXTURE_2D,lt,j,Z.width,Z.height,0,Z.data):Pt("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):ct?wt&&n.texSubImage2D(e.TEXTURE_2D,lt,0,0,Z.width,Z.height,at,D,Z.data):n.texImage2D(e.TEXTURE_2D,lt,j,Z.width,Z.height,0,at,D,Z.data)}else if(b.isDataArrayTexture)if(ct){if(ft&&n.texStorage3D(e.TEXTURE_2D_ARRAY,Yt,j,J.width,J.height,J.depth),wt)if(b.layerUpdates.size>0){let lt=j0(J.width,J.height,b.format,b.type);for(let Rt of b.layerUpdates){let qt=J.data.subarray(Rt*lt/J.data.BYTES_PER_ELEMENT,(Rt+1)*lt/J.data.BYTES_PER_ELEMENT);n.texSubImage3D(e.TEXTURE_2D_ARRAY,0,0,0,Rt,J.width,J.height,1,at,D,qt)}b.clearLayerUpdates()}else n.texSubImage3D(e.TEXTURE_2D_ARRAY,0,0,0,0,J.width,J.height,J.depth,at,D,J.data)}else n.texImage3D(e.TEXTURE_2D_ARRAY,0,j,J.width,J.height,J.depth,0,at,D,J.data);else if(b.isData3DTexture)ct?(ft&&n.texStorage3D(e.TEXTURE_3D,Yt,j,J.width,J.height,J.depth),wt&&n.texSubImage3D(e.TEXTURE_3D,0,0,0,0,J.width,J.height,J.depth,at,D,J.data)):n.texImage3D(e.TEXTURE_3D,0,j,J.width,J.height,J.depth,0,at,D,J.data);else if(b.isFramebufferTexture){if(ft)if(ct)n.texStorage2D(e.TEXTURE_2D,Yt,j,J.width,J.height);else{let lt=J.width,Rt=J.height;for(let qt=0;qt<Yt;qt++)n.texImage2D(e.TEXTURE_2D,qt,j,lt,Rt,0,at,D,null),lt>>=1,Rt>>=1}}else if(b.isHTMLTexture){if("texElementImage2D"in e){let lt=e.canvas;if(lt.hasAttribute("layoutsubtree")||lt.setAttribute("layoutsubtree","true"),J.parentNode!==lt){lt.appendChild(J),p.add(b),lt.onpaint=Rt=>{let qt=Rt.changedElements;for(let vt of p)qt.includes(vt.image)&&(vt.needsUpdate=!0)},lt.requestPaint();return}if(e.texElementImage2D.length===3)e.texElementImage2D(e.TEXTURE_2D,e.RGBA8,J);else{let qt=e.RGBA,vt=e.RGBA,pe=e.UNSIGNED_BYTE;e.texElementImage2D(e.TEXTURE_2D,0,qt,vt,pe,J)}e.texParameteri(e.TEXTURE_2D,e.TEXTURE_MIN_FILTER,e.LINEAR),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_WRAP_S,e.CLAMP_TO_EDGE),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_WRAP_T,e.CLAMP_TO_EDGE)}}else if(ht.length>0){if(ct&&ft){let lt=Ot(ht[0]);n.texStorage2D(e.TEXTURE_2D,Yt,j,lt.width,lt.height)}for(let lt=0,Rt=ht.length;lt<Rt;lt++)Z=ht[lt],ct?wt&&n.texSubImage2D(e.TEXTURE_2D,lt,0,0,at,D,Z):n.texImage2D(e.TEXTURE_2D,lt,j,at,D,Z);b.generateMipmaps=!1}else if(ct){if(ft){let lt=Ot(J);n.texStorage2D(e.TEXTURE_2D,Yt,j,lt.width,lt.height)}wt&&n.texSubImage2D(e.TEXTURE_2D,0,0,0,at,D,J)}else n.texImage2D(e.TEXTURE_2D,0,j,at,D,J);y(b)&&b.mipmapsAutoUpdate===!0&&x(st),ut.__version=ot.version,b.onUpdate&&b.onUpdate(b)}w.__version=b.version}function fn(w,b,F){if(b.image.length!==6)return;let st=It(w,b),tt=b.source;n.bindTexture(e.TEXTURE_CUBE_MAP,w.__webglTexture,e.TEXTURE0+F);let ot=i.get(tt);if(tt.version!==ot.__version||st===!0){n.activeTexture(e.TEXTURE0+F);let ut=se.getPrimaries(se.workingColorSpace),W=b.colorSpace===Qs?null:se.getPrimaries(b.colorSpace),J=b.colorSpace===Qs||ut===W?e.NONE:e.BROWSER_DEFAULT_WEBGL;n.pixelStorei(e.UNPACK_FLIP_Y_WEBGL,b.flipY),n.pixelStorei(e.UNPACK_PREMULTIPLY_ALPHA_WEBGL,b.premultiplyAlpha),n.pixelStorei(e.UNPACK_ALIGNMENT,b.unpackAlignment),n.pixelStorei(e.UNPACK_COLORSPACE_CONVERSION_WEBGL,J);let at=b.isCompressedTexture||b.image[0].isCompressedTexture,D=b.image[0]&&b.image[0].isDataTexture,j=[];for(let vt=0;vt<6;vt++)!at&&!D?j[vt]=g(b.image[vt],!0,s.maxCubemapSize):j[vt]=D?b.image[vt].image:b.image[vt],j[vt]=Dt(b,j[vt]);let Z=j[0],ht=a.convert(b.format,b.colorSpace),ct=a.convert(b.type),ft=A(b.internalFormat,ht,ct,b.normalized,b.colorSpace),wt=b.isVideoTexture!==!0,Yt=ot.__version===void 0||st===!0,lt=tt.dataReady,Rt=E(b,Z);Nt(e.TEXTURE_CUBE_MAP,b);let qt;if(b.isDepthTexture){if(ft=_(b.format===Js,b.type),Yt)if(wt)n.texStorage2D(e.TEXTURE_CUBE_MAP,1,ft,Z.width,Z.height);else for(let vt=0;vt<6;vt++)n.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+vt,0,ft,Z.width,Z.height,0,ht,ct,null)}else if(at){wt&&Yt&&n.texStorage2D(e.TEXTURE_CUBE_MAP,Rt,ft,Z.width,Z.height);for(let vt=0;vt<6;vt++){qt=j[vt].mipmaps;for(let pe=0;pe<qt.length;pe++){let sn=qt[pe];b.format!==Yi?ht!==null?wt?lt&&n.compressedTexSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+vt,pe,0,0,sn.width,sn.height,ht,sn.data):n.compressedTexImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+vt,pe,ft,sn.width,sn.height,0,sn.data):Pt("WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):wt?lt&&n.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+vt,pe,0,0,sn.width,sn.height,ht,ct,sn.data):n.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+vt,pe,ft,sn.width,sn.height,0,ht,ct,sn.data)}}}else{if(qt=b.mipmaps,wt&&Yt){qt.length>0&&Rt++;let vt=Ot(j[0]);n.texStorage2D(e.TEXTURE_CUBE_MAP,Rt,ft,vt.width,vt.height)}for(let vt=0;vt<6;vt++)if(D){wt?lt&&n.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+vt,0,0,0,j[vt].width,j[vt].height,ht,ct,j[vt].data):n.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+vt,0,ft,j[vt].width,j[vt].height,0,ht,ct,j[vt].data);for(let pe=0;pe<qt.length;pe++){let js=qt[pe].image[vt].image;wt?lt&&n.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+vt,pe+1,0,0,js.width,js.height,ht,ct,js.data):n.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+vt,pe+1,ft,js.width,js.height,0,ht,ct,js.data)}}else{wt?lt&&n.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+vt,0,0,0,ht,ct,j[vt]):n.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+vt,0,ft,ht,ct,j[vt]);for(let pe=0;pe<qt.length;pe++){let sn=qt[pe];wt?lt&&n.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+vt,pe+1,0,0,ht,ct,sn.image[vt]):n.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+vt,pe+1,ft,ht,ct,sn.image[vt])}}}y(b)&&b.mipmapsAutoUpdate===!0&&x(e.TEXTURE_CUBE_MAP),ot.__version=tt.version,b.onUpdate&&b.onUpdate(b)}w.__version=b.version}function we(w,b,F,st,tt,ot){let ut=a.convert(F.format,F.colorSpace),W=a.convert(F.type),J=A(F.internalFormat,ut,W,F.normalized,F.colorSpace),at=i.get(b),D=i.get(F);if(D.__renderTarget=b,!at.__hasExternalTextures){let j=Math.max(1,b.width>>ot),Z=Math.max(1,b.height>>ot);tt===e.TEXTURE_3D||tt===e.TEXTURE_2D_ARRAY?n.texImage3D(tt,ot,J,j,Z,b.depth,0,ut,W,null):n.texImage2D(tt,ot,J,j,Z,0,ut,W,null)}n.bindFramebuffer(e.FRAMEBUFFER,w),gt(b)?o.framebufferTexture2DMultisampleEXT(e.FRAMEBUFFER,st,tt,D.__webglTexture,0,Se(b)):(tt===e.TEXTURE_2D||tt>=e.TEXTURE_CUBE_MAP_POSITIVE_X&&tt<=e.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&e.framebufferTexture2D(e.FRAMEBUFFER,st,tt,D.__webglTexture,ot),n.bindFramebuffer(e.FRAMEBUFFER,null)}function qn(w,b,F){if(e.bindRenderbuffer(e.RENDERBUFFER,w),b.depthBuffer){let st=b.depthTexture,tt=st&&st.isDepthTexture?st.type:null,ot=_(b.stencilBuffer,tt),ut=b.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT;gt(b)?o.renderbufferStorageMultisampleEXT(e.RENDERBUFFER,Se(b),ot,b.width,b.height):F?e.renderbufferStorageMultisample(e.RENDERBUFFER,Se(b),ot,b.width,b.height):e.renderbufferStorage(e.RENDERBUFFER,ot,b.width,b.height),e.framebufferRenderbuffer(e.FRAMEBUFFER,ut,e.RENDERBUFFER,w)}else{let st=b.textures;for(let tt=0;tt<st.length;tt++){let ot=st[tt],ut=a.convert(ot.format,ot.colorSpace),W=a.convert(ot.type),J=A(ot.internalFormat,ut,W,ot.normalized,ot.colorSpace);gt(b)?o.renderbufferStorageMultisampleEXT(e.RENDERBUFFER,Se(b),J,b.width,b.height):F?e.renderbufferStorageMultisample(e.RENDERBUFFER,Se(b),J,b.width,b.height):e.renderbufferStorage(e.RENDERBUFFER,J,b.width,b.height)}}e.bindRenderbuffer(e.RENDERBUFFER,null)}function Ie(w,b,F){let st=b.isWebGLCubeRenderTarget===!0;if(n.bindFramebuffer(e.FRAMEBUFFER,w),!(b.depthTexture&&b.depthTexture.isDepthTexture))throw new Error("THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.");let tt=i.get(b.depthTexture);tt.__renderTarget=b;let ot=st?b.depthTexture.image[0]:b.depthTexture.image;(!tt.__webglTexture||ot.width!==b.width||ot.height!==b.height)&&(ot.width=b.width,ot.height=b.height,b.depthTexture.needsUpdate=!0),st?pt(b.depthTexture,0):dt(b.depthTexture,0);let ut=tt.__webglTexture,W=Se(b),J=st?e.TEXTURE_CUBE_MAP_POSITIVE_X+F:e.TEXTURE_2D,at=b.depthTexture.format===Js?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT;if(b.depthTexture.format===qs)gt(b)?o.framebufferTexture2DMultisampleEXT(e.FRAMEBUFFER,at,J,ut,0,W):e.framebufferTexture2D(e.FRAMEBUFFER,at,J,ut,0);else if(b.depthTexture.format===Js)gt(b)?o.framebufferTexture2DMultisampleEXT(e.FRAMEBUFFER,at,J,ut,0,W):e.framebufferTexture2D(e.FRAMEBUFFER,at,J,ut,0);else throw new Error("THREE.WebGLTextures: Unknown depthTexture format.")}function Un(w){let b=i.get(w),F=w.isWebGLCubeRenderTarget===!0;if(b.__boundDepthTexture!==w.depthTexture){let st=w.depthTexture;if(b.__depthDisposeCallback&&b.__depthDisposeCallback(),st){let tt=()=>{delete b.__boundDepthTexture,delete b.__depthDisposeCallback,st.removeEventListener("dispose",tt)};st.addEventListener("dispose",tt),b.__depthDisposeCallback=tt}b.__boundDepthTexture=st}if(w.depthTexture&&!b.__autoAllocateDepthBuffer)if(F)for(let st=0;st<6;st++)Ie(b.__webglFramebuffer[st],w,st);else w.texture.mipmaps.length>0?Ie(b.__webglFramebuffer[0],w,0):Ie(b.__webglFramebuffer,w,0);else if(F){b.__webglDepthbuffer=[];for(let st=0;st<6;st++)if(n.bindFramebuffer(e.FRAMEBUFFER,b.__webglFramebuffer[st]),b.__webglDepthbuffer[st]===void 0)b.__webglDepthbuffer[st]=e.createRenderbuffer(),qn(b.__webglDepthbuffer[st],w,!1);else{let tt=w.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT,ot=b.__webglDepthbuffer[st];e.bindRenderbuffer(e.RENDERBUFFER,ot),e.framebufferRenderbuffer(e.FRAMEBUFFER,tt,e.RENDERBUFFER,ot)}}else if(w.texture.mipmaps.length>0?n.bindFramebuffer(e.FRAMEBUFFER,b.__webglFramebuffer[0]):n.bindFramebuffer(e.FRAMEBUFFER,b.__webglFramebuffer),b.__webglDepthbuffer===void 0)b.__webglDepthbuffer=e.createRenderbuffer(),qn(b.__webglDepthbuffer,w,!1);else{let tt=w.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT,ot=b.__webglDepthbuffer;e.bindRenderbuffer(e.RENDERBUFFER,ot),e.framebufferRenderbuffer(e.FRAMEBUFFER,tt,e.RENDERBUFFER,ot)}n.bindFramebuffer(e.FRAMEBUFFER,null)}function bn(w,b,F){let st=i.get(w);b!==void 0&&we(st.__webglFramebuffer,w,w.texture,e.COLOR_ATTACHMENT0,e.TEXTURE_2D,0),F!==void 0&&Un(w)}function dn(w){let b=w.texture,F=i.get(w),st=i.get(b);w.addEventListener("dispose",P),R(w);let tt=w.textures,ot=w.isWebGLCubeRenderTarget===!0,ut=tt.length>1;if(ut||(st.__webglTexture===void 0&&(st.__webglTexture=e.createTexture()),st.__version=b.version,r.memory.textures++),ot){F.__webglFramebuffer=[];for(let W=0;W<6;W++)if(b.mipmaps.length>0){F.__webglFramebuffer[W]=[];for(let J=0;J<b.mipmaps.length;J++)F.__webglFramebuffer[W][J]=e.createFramebuffer()}else F.__webglFramebuffer[W]=e.createFramebuffer()}else{if(b.mipmaps.length>0){F.__webglFramebuffer=[];for(let W=0;W<b.mipmaps.length;W++)F.__webglFramebuffer[W]=e.createFramebuffer()}else F.__webglFramebuffer=e.createFramebuffer();if(ut)for(let W=0,J=tt.length;W<J;W++){let at=i.get(tt[W]);at.__webglTexture===void 0&&(at.__webglTexture=e.createTexture(),r.memory.textures++)}if(w.samples>0&&gt(w)===!1){F.__webglMultisampledFramebuffer=e.createFramebuffer(),F.__webglColorRenderbuffer=[],n.bindFramebuffer(e.FRAMEBUFFER,F.__webglMultisampledFramebuffer);for(let W=0;W<tt.length;W++){let J=tt[W];F.__webglColorRenderbuffer[W]=e.createRenderbuffer(),e.bindRenderbuffer(e.RENDERBUFFER,F.__webglColorRenderbuffer[W]);let at=a.convert(J.format,J.colorSpace),D=a.convert(J.type),j=A(J.internalFormat,at,D,J.normalized,J.colorSpace,w.isXRRenderTarget===!0),Z=Se(w);e.renderbufferStorageMultisample(e.RENDERBUFFER,Z,j,w.width,w.height),e.framebufferRenderbuffer(e.FRAMEBUFFER,e.COLOR_ATTACHMENT0+W,e.RENDERBUFFER,F.__webglColorRenderbuffer[W])}e.bindRenderbuffer(e.RENDERBUFFER,null),w.depthBuffer&&(F.__webglDepthRenderbuffer=e.createRenderbuffer(),qn(F.__webglDepthRenderbuffer,w,!0)),n.bindFramebuffer(e.FRAMEBUFFER,null)}}if(ot){n.bindTexture(e.TEXTURE_CUBE_MAP,st.__webglTexture),Nt(e.TEXTURE_CUBE_MAP,b);for(let W=0;W<6;W++)if(b.mipmaps.length>0)for(let J=0;J<b.mipmaps.length;J++)we(F.__webglFramebuffer[W][J],w,b,e.COLOR_ATTACHMENT0,e.TEXTURE_CUBE_MAP_POSITIVE_X+W,J);else we(F.__webglFramebuffer[W],w,b,e.COLOR_ATTACHMENT0,e.TEXTURE_CUBE_MAP_POSITIVE_X+W,0);y(b)?x(e.TEXTURE_CUBE_MAP):b.mipmaps.length>0&&e.texParameteri(e.TEXTURE_CUBE_MAP,e.TEXTURE_MAX_LEVEL,b.mipmaps.length-1),n.unbindTexture()}else if(ut){for(let W=0,J=tt.length;W<J;W++){let at=tt[W],D=i.get(at),j=e.TEXTURE_2D;(w.isWebGL3DRenderTarget||w.isWebGLArrayRenderTarget)&&(j=w.isWebGL3DRenderTarget?e.TEXTURE_3D:e.TEXTURE_2D_ARRAY),n.bindTexture(j,D.__webglTexture),Nt(j,at),we(F.__webglFramebuffer,w,at,e.COLOR_ATTACHMENT0+W,j,0),y(at)&&x(j)}n.unbindTexture()}else{let W=e.TEXTURE_2D;if((w.isWebGL3DRenderTarget||w.isWebGLArrayRenderTarget)&&(W=w.isWebGL3DRenderTarget?e.TEXTURE_3D:e.TEXTURE_2D_ARRAY),n.bindTexture(W,st.__webglTexture),Nt(W,b),b.mipmaps.length>0)for(let J=0;J<b.mipmaps.length;J++)we(F.__webglFramebuffer[J],w,b,e.COLOR_ATTACHMENT0,W,J);else we(F.__webglFramebuffer,w,b,e.COLOR_ATTACHMENT0,W,0);y(b)?x(W):b.mipmaps.length>0&&e.texParameteri(W,e.TEXTURE_MAX_LEVEL,b.mipmaps.length-1),n.unbindTexture()}w.depthBuffer&&Un(w)}function I(w){let b=w.textures;for(let F=0,st=b.length;F<st;F++){let tt=b[F];if(y(tt)&&tt.mipmapsAutoUpdate===!0){let ot=T(w),ut=i.get(tt).__webglTexture;n.bindTexture(ot,ut),x(ot),n.unbindTexture()}}}let On=[];function xe(w){if(w.samples>0){if(gt(w)===!1){let b=w.textures,F=w.width,st=w.height,tt=e.COLOR_BUFFER_BIT,ot=w.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT,ut=i.get(w),W=b.length>1;if(W)for(let at=0;at<b.length;at++)n.bindFramebuffer(e.FRAMEBUFFER,ut.__webglMultisampledFramebuffer),e.framebufferRenderbuffer(e.FRAMEBUFFER,e.COLOR_ATTACHMENT0+at,e.RENDERBUFFER,null),n.bindFramebuffer(e.FRAMEBUFFER,ut.__webglFramebuffer),e.framebufferTexture2D(e.DRAW_FRAMEBUFFER,e.COLOR_ATTACHMENT0+at,e.TEXTURE_2D,null,0);n.bindFramebuffer(e.READ_FRAMEBUFFER,ut.__webglMultisampledFramebuffer),w.texture.mipmaps.length>0?n.bindFramebuffer(e.DRAW_FRAMEBUFFER,ut.__webglFramebuffer[0]):n.bindFramebuffer(e.DRAW_FRAMEBUFFER,ut.__webglFramebuffer);for(let at=0;at<b.length;at++){if(w.resolveDepthBuffer&&(w.depthBuffer&&(tt|=e.DEPTH_BUFFER_BIT),w.stencilBuffer&&w.resolveStencilBuffer&&(tt|=e.STENCIL_BUFFER_BIT)),W){e.framebufferRenderbuffer(e.READ_FRAMEBUFFER,e.COLOR_ATTACHMENT0,e.RENDERBUFFER,ut.__webglColorRenderbuffer[at]);let D=i.get(b[at]).__webglTexture;e.framebufferTexture2D(e.DRAW_FRAMEBUFFER,e.COLOR_ATTACHMENT0,e.TEXTURE_2D,D,0)}e.blitFramebuffer(0,0,F,st,0,0,F,st,tt,e.NEAREST),l===!0&&(On.length=0,On.push(e.COLOR_ATTACHMENT0+at),w.depthBuffer&&w.storeMultisampledDepthBuffer===!1&&On.push(ot),e.invalidateFramebuffer(e.READ_FRAMEBUFFER,On))}if(n.bindFramebuffer(e.READ_FRAMEBUFFER,null),n.bindFramebuffer(e.DRAW_FRAMEBUFFER,null),W)for(let at=0;at<b.length;at++){n.bindFramebuffer(e.FRAMEBUFFER,ut.__webglMultisampledFramebuffer),e.framebufferRenderbuffer(e.FRAMEBUFFER,e.COLOR_ATTACHMENT0+at,e.RENDERBUFFER,ut.__webglColorRenderbuffer[at]);let D=i.get(b[at]).__webglTexture;n.bindFramebuffer(e.FRAMEBUFFER,ut.__webglFramebuffer),e.framebufferTexture2D(e.DRAW_FRAMEBUFFER,e.COLOR_ATTACHMENT0+at,e.TEXTURE_2D,D,0)}n.bindFramebuffer(e.DRAW_FRAMEBUFFER,ut.__webglMultisampledFramebuffer)}else if(w.depthBuffer&&w.storeMultisampledDepthBuffer===!1&&l){let b=w.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT;e.invalidateFramebuffer(e.DRAW_FRAMEBUFFER,[b])}}}function Se(w){return Math.min(s.maxSamples,w.samples)}function gt(w){let b=i.get(w);return w.samples>0&&t.has("WEBGL_multisampled_render_to_texture")===!0&&b.__useRenderToTexture!==!1}function ze(w){let b=r.render.frame;f.get(w)!==b&&(f.set(w,b),w.update())}function Dt(w,b){let F=w.colorSpace,st=w.format,tt=w.type;return w.isCompressedTexture===!0||w.isVideoTexture===!0||F!==bc&&F!==Qs&&(se.getTransfer(F)===de?(st!==Yi||tt!==ti)&&Pt("WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):Bt("WebGLTextures: Unsupported texture color space:",F)),b}function Ot(w){return typeof HTMLImageElement!="undefined"&&w instanceof HTMLImageElement?(c.width=w.naturalWidth||w.width,c.height=w.naturalHeight||w.height):typeof VideoFrame!="undefined"&&w instanceof VideoFrame?(c.width=w.displayWidth,c.height=w.displayHeight):(c.width=w.width,c.height=w.height),c}this.allocateTextureUnit=Lt,this.resetTextureUnits=nt,this.getTextureUnits=$,this.setTextureUnits=bt,this.setTexture2D=dt,this.setTexture2DArray=St,this.setTexture3D=Ct,this.setTextureCube=pt,this.rebindTextures=bn,this.setupRenderTarget=dn,this.updateRenderTargetMipmap=I,this.updateMultisampleRenderTarget=xe,this.setupDepthRenderbuffer=Un,this.setupFrameBufferTexture=we,this.useMultisampledRTT=gt,this.dispose=H}function dD(e,t){function n(i,s=Qs){let a,r=se.getTransfer(s);if(i===ti)return e.UNSIGNED_BYTE;if(i===Yf)return e.UNSIGNED_SHORT_4_4_4_4;if(i===Zf)return e.UNSIGNED_SHORT_5_5_5_1;if(i===B0)return e.UNSIGNED_INT_5_9_9_9_REV;if(i===z0)return e.UNSIGNED_INT_10F_11F_11F_REV;if(i===P0)return e.BYTE;if(i===F0)return e.SHORT;if(i===cl)return e.UNSIGNED_SHORT;if(i===qf)return e.INT;if(i===Xi)return e.UNSIGNED_INT;if(i===Wi)return e.FLOAT;if(i===qi)return e.HALF_FLOAT;if(i===H0)return e.ALPHA;if(i===G0)return e.RGB;if(i===Yi)return e.RGBA;if(i===qs)return e.DEPTH_COMPONENT;if(i===Js)return e.DEPTH_STENCIL;if(i===V0)return e.RED;if(i===Kf)return e.RED_INTEGER;if(i===Ya)return e.RG;if(i===Jf)return e.RG_INTEGER;if(i===Qf)return e.RGBA_INTEGER;if(i===Gc||i===Vc||i===kc||i===Xc)if(r===de)if(a=t.get("WEBGL_compressed_texture_s3tc_srgb"),a!==null){if(i===Gc)return a.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(i===Vc)return a.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(i===kc)return a.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(i===Xc)return a.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(a=t.get("WEBGL_compressed_texture_s3tc"),a!==null){if(i===Gc)return a.COMPRESSED_RGB_S3TC_DXT1_EXT;if(i===Vc)return a.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(i===kc)return a.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(i===Xc)return a.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(i===jf||i===$f||i===td||i===ed)if(a=t.get("WEBGL_compressed_texture_pvrtc"),a!==null){if(i===jf)return a.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(i===$f)return a.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(i===td)return a.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(i===ed)return a.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(i===nd||i===id||i===sd||i===ad||i===rd||i===Wc||i===od)if(a=t.get("WEBGL_compressed_texture_etc"),a!==null){if(i===nd||i===id)return r===de?a.COMPRESSED_SRGB8_ETC2:a.COMPRESSED_RGB8_ETC2;if(i===sd)return r===de?a.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:a.COMPRESSED_RGBA8_ETC2_EAC;if(i===ad)return a.COMPRESSED_R11_EAC;if(i===rd)return a.COMPRESSED_SIGNED_R11_EAC;if(i===Wc)return a.COMPRESSED_RG11_EAC;if(i===od)return a.COMPRESSED_SIGNED_RG11_EAC}else return null;if(i===ld||i===cd||i===ud||i===hd||i===fd||i===dd||i===pd||i===md||i===gd||i===_d||i===vd||i===yd||i===xd||i===Sd)if(a=t.get("WEBGL_compressed_texture_astc"),a!==null){if(i===ld)return r===de?a.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:a.COMPRESSED_RGBA_ASTC_4x4_KHR;if(i===cd)return r===de?a.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:a.COMPRESSED_RGBA_ASTC_5x4_KHR;if(i===ud)return r===de?a.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:a.COMPRESSED_RGBA_ASTC_5x5_KHR;if(i===hd)return r===de?a.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:a.COMPRESSED_RGBA_ASTC_6x5_KHR;if(i===fd)return r===de?a.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:a.COMPRESSED_RGBA_ASTC_6x6_KHR;if(i===dd)return r===de?a.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:a.COMPRESSED_RGBA_ASTC_8x5_KHR;if(i===pd)return r===de?a.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:a.COMPRESSED_RGBA_ASTC_8x6_KHR;if(i===md)return r===de?a.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:a.COMPRESSED_RGBA_ASTC_8x8_KHR;if(i===gd)return r===de?a.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:a.COMPRESSED_RGBA_ASTC_10x5_KHR;if(i===_d)return r===de?a.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:a.COMPRESSED_RGBA_ASTC_10x6_KHR;if(i===vd)return r===de?a.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:a.COMPRESSED_RGBA_ASTC_10x8_KHR;if(i===yd)return r===de?a.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:a.COMPRESSED_RGBA_ASTC_10x10_KHR;if(i===xd)return r===de?a.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:a.COMPRESSED_RGBA_ASTC_12x10_KHR;if(i===Sd)return r===de?a.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:a.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(i===bd||i===Md||i===Ed)if(a=t.get("EXT_texture_compression_bptc"),a!==null){if(i===bd)return r===de?a.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:a.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(i===Md)return a.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(i===Ed)return a.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(i===Td||i===Ad||i===qc||i===wd)if(a=t.get("EXT_texture_compression_rgtc"),a!==null){if(i===Td)return a.COMPRESSED_RED_RGTC1_EXT;if(i===Ad)return a.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(i===qc)return a.COMPRESSED_RED_GREEN_RGTC2_EXT;if(i===wd)return a.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return i===Dr?e.UNSIGNED_INT_24_8:e[i]!==void 0?e[i]:null}return{convert:n}}function _D(e,t){function n(m,h){m.matrixAutoUpdate===!0&&m.updateMatrix(),h.value.copy(m.matrix)}function i(m,h){h.color.getRGB(m.fogColor.value,K0(e)),h.isFog?(m.fogNear.value=h.near,m.fogFar.value=h.far):h.isFogExp2&&(m.fogDensity.value=h.density)}function s(m,h,g,y,x){h.isNodeMaterial?h.uniformsNeedUpdate=!1:h.isMeshBasicMaterial?a(m,h):h.isMeshLambertMaterial?(a(m,h),h.envMap&&(m.envMapIntensity.value=h.envMapIntensity)):h.isMeshToonMaterial?(a(m,h),p(m,h)):h.isMeshPhongMaterial?(a(m,h),f(m,h),h.envMap&&(m.envMapIntensity.value=h.envMapIntensity)):h.isMeshStandardMaterial?(a(m,h),u(m,h),h.isMeshPhysicalMaterial&&d(m,h,x)):h.isMeshMatcapMaterial?(a(m,h),v(m,h)):h.isMeshDepthMaterial?a(m,h):h.isMeshDistanceMaterial?(a(m,h),S(m,h)):h.isMeshNormalMaterial?a(m,h):h.isLineBasicMaterial?(r(m,h),h.isLineDashedMaterial&&o(m,h)):h.isPointsMaterial?l(m,h,g,y):h.isSpriteMaterial?c(m,h):h.isShadowMaterial?(m.color.value.copy(h.color),m.opacity.value=h.opacity):h.isShaderMaterial&&(h.uniformsNeedUpdate=!1)}function a(m,h){m.opacity.value=h.opacity,h.color&&m.diffuse.value.copy(h.color),h.emissive&&m.emissive.value.copy(h.emissive).multiplyScalar(h.emissiveIntensity),h.map&&(m.map.value=h.map,n(h.map,m.mapTransform)),h.alphaMap&&(m.alphaMap.value=h.alphaMap,n(h.alphaMap,m.alphaMapTransform)),h.bumpMap&&(m.bumpMap.value=h.bumpMap,n(h.bumpMap,m.bumpMapTransform),m.bumpScale.value=h.bumpScale,h.side===Wn&&(m.bumpScale.value*=-1)),h.normalMap&&(m.normalMap.value=h.normalMap,n(h.normalMap,m.normalMapTransform),m.normalScale.value.copy(h.normalScale),h.side===Wn&&m.normalScale.value.negate()),h.displacementMap&&(m.displacementMap.value=h.displacementMap,n(h.displacementMap,m.displacementMapTransform),m.displacementScale.value=h.displacementScale,m.displacementBias.value=h.displacementBias),h.emissiveMap&&(m.emissiveMap.value=h.emissiveMap,n(h.emissiveMap,m.emissiveMapTransform)),h.specularMap&&(m.specularMap.value=h.specularMap,n(h.specularMap,m.specularMapTransform)),h.alphaTest>0&&(m.alphaTest.value=h.alphaTest);let g=t.get(h),y=g.envMap,x=g.envMapRotation;y&&(m.envMap.value=y,m.envMapRotation.value.setFromMatrix4(gD.makeRotationFromEuler(x)).transpose(),y.isCubeTexture&&y.isRenderTargetTexture===!1&&m.envMapRotation.value.premultiply(K1),m.reflectivity.value=h.reflectivity,m.ior.value=h.ior,m.refractionRatio.value=h.refractionRatio),h.lightMap&&(m.lightMap.value=h.lightMap,m.lightMapIntensity.value=h.lightMapIntensity,n(h.lightMap,m.lightMapTransform)),h.aoMap&&(m.aoMap.value=h.aoMap,m.aoMapIntensity.value=h.aoMapIntensity,n(h.aoMap,m.aoMapTransform))}function r(m,h){m.diffuse.value.copy(h.color),m.opacity.value=h.opacity,h.map&&(m.map.value=h.map,n(h.map,m.mapTransform))}function o(m,h){m.dashSize.value=h.dashSize,m.totalSize.value=h.dashSize+h.gapSize,m.scale.value=h.scale}function l(m,h,g,y){m.diffuse.value.copy(h.color),m.opacity.value=h.opacity,m.size.value=h.size*g,m.scale.value=y*.5,h.map&&(m.map.value=h.map,n(h.map,m.uvTransform)),h.alphaMap&&(m.alphaMap.value=h.alphaMap,n(h.alphaMap,m.alphaMapTransform)),h.alphaTest>0&&(m.alphaTest.value=h.alphaTest)}function c(m,h){m.diffuse.value.copy(h.color),m.opacity.value=h.opacity,m.rotation.value=h.rotation,h.map&&(m.map.value=h.map,n(h.map,m.mapTransform)),h.alphaMap&&(m.alphaMap.value=h.alphaMap,n(h.alphaMap,m.alphaMapTransform)),h.alphaTest>0&&(m.alphaTest.value=h.alphaTest)}function f(m,h){m.specular.value.copy(h.specular),m.shininess.value=Math.max(h.shininess,1e-4)}function p(m,h){h.gradientMap&&(m.gradientMap.value=h.gradientMap)}function u(m,h){m.metalness.value=h.metalness,h.metalnessMap&&(m.metalnessMap.value=h.metalnessMap,n(h.metalnessMap,m.metalnessMapTransform)),m.roughness.value=h.roughness,h.roughnessMap&&(m.roughnessMap.value=h.roughnessMap,n(h.roughnessMap,m.roughnessMapTransform)),h.envMap&&(m.envMapIntensity.value=h.envMapIntensity)}function d(m,h,g){m.ior.value=h.ior,h.diffuseRoughness>0&&(m.diffuseRoughness.value=h.diffuseRoughness,h.diffuseRoughnessMap&&(m.diffuseRoughnessMap.value=h.diffuseRoughnessMap,n(h.diffuseRoughnessMap,m.diffuseRoughnessMapTransform))),h.sheen>0&&(m.sheenColor.value.copy(h.sheenColor).multiplyScalar(h.sheen),m.sheenRoughness.value=h.sheenRoughness,h.sheenColorMap&&(m.sheenColorMap.value=h.sheenColorMap,n(h.sheenColorMap,m.sheenColorMapTransform)),h.sheenRoughnessMap&&(m.sheenRoughnessMap.value=h.sheenRoughnessMap,n(h.sheenRoughnessMap,m.sheenRoughnessMapTransform))),h.clearcoat>0&&(m.clearcoat.value=h.clearcoat,m.clearcoatRoughness.value=h.clearcoatRoughness,h.clearcoatMap&&(m.clearcoatMap.value=h.clearcoatMap,n(h.clearcoatMap,m.clearcoatMapTransform)),h.clearcoatRoughnessMap&&(m.clearcoatRoughnessMap.value=h.clearcoatRoughnessMap,n(h.clearcoatRoughnessMap,m.clearcoatRoughnessMapTransform)),h.clearcoatNormalMap&&(m.clearcoatNormalMap.value=h.clearcoatNormalMap,n(h.clearcoatNormalMap,m.clearcoatNormalMapTransform),m.clearcoatNormalScale.value.copy(h.clearcoatNormalScale),h.side===Wn&&m.clearcoatNormalScale.value.negate())),h.dispersion>0&&(m.dispersion.value=h.dispersion),h.retroreflectivity>0&&(m.retroreflectivity.value=h.retroreflectivity),h.iridescence>0&&(m.iridescence.value=h.iridescence,m.iridescenceIOR.value=h.iridescenceIOR,m.iridescenceThicknessMinimum.value=h.iridescenceThicknessMinimum,m.iridescenceThicknessMaximum.value=h.iridescenceThicknessMaximum,h.iridescenceMap&&(m.iridescenceMap.value=h.iridescenceMap,n(h.iridescenceMap,m.iridescenceMapTransform)),h.iridescenceThicknessMap&&(m.iridescenceThicknessMap.value=h.iridescenceThicknessMap,n(h.iridescenceThicknessMap,m.iridescenceThicknessMapTransform))),h.transmission>0&&(m.transmission.value=h.transmission,m.transmissionSamplerMap.value=g.texture,m.transmissionSamplerSize.value.set(g.width,g.height),h.transmissionMap&&(m.transmissionMap.value=h.transmissionMap,n(h.transmissionMap,m.transmissionMapTransform)),m.thickness.value=h.thickness,h.thicknessMap&&(m.thicknessMap.value=h.thicknessMap,n(h.thicknessMap,m.thicknessMapTransform)),m.attenuationDistance.value=h.attenuationDistance,m.attenuationColor.value.copy(h.attenuationColor)),h.anisotropy>0&&(m.anisotropyVector.value.set(h.anisotropy*Math.cos(h.anisotropyRotation),h.anisotropy*Math.sin(h.anisotropyRotation)),h.anisotropyMap&&(m.anisotropyMap.value=h.anisotropyMap,n(h.anisotropyMap,m.anisotropyMapTransform))),m.specularIntensity.value=h.specularIntensity,m.specularColor.value.copy(h.specularColor),h.specularColorMap&&(m.specularColorMap.value=h.specularColorMap,n(h.specularColorMap,m.specularColorMapTransform)),h.specularIntensityMap&&(m.specularIntensityMap.value=h.specularIntensityMap,n(h.specularIntensityMap,m.specularIntensityMapTransform))}function v(m,h){h.matcap&&(m.matcap.value=h.matcap)}function S(m,h){let g=t.get(h).light;m.referencePosition.value.setFromMatrixPosition(g.matrixWorld),m.nearDistance.value=g.shadow.camera.near,m.farDistance.value=g.shadow.camera.far}return{refreshFogUniforms:i,refreshMaterialUniforms:s}}function vD(e,t,n,i){let s={},a={};function r(g,y){let x=y.program;i.uniformBlockBinding(g,x,s[g.id])}function o(g,y){let x=s[g.id];x===void 0&&(v(g),x=l(g),s[g.id]=x,g.addEventListener("dispose",m));let T=y.program;i.updateUBOMapping(g,T);let A=t.render.frame;a[g.id]!==A&&(c(g),a[g.id]=A)}function l(g){let y=e.createBuffer(),x=g.__size,T=g.usage;return e.bindBuffer(e.UNIFORM_BUFFER,y),e.bufferData(e.UNIFORM_BUFFER,x,T),e.bindBuffer(e.UNIFORM_BUFFER,null),y}function c(g){let y=s[g.id],x=g.uniforms,T=g.__cache;e.bindBuffer(e.UNIFORM_BUFFER,y);for(let A=0,_=x.length;A<_;A++){let E=x[A];if(Array.isArray(E))for(let R=0,C=E.length;R<C;R++)f(E[R],A,R,T);else f(E,A,0,T)}e.bindBuffer(e.UNIFORM_BUFFER,null)}function f(g,y,x,T){if(u(g,y,x,T)===!0){let A=g.__offset,_=g.value;if(Array.isArray(_)){let E=0;for(let R=0;R<_.length;R++){let C=_[R],U=S(C,!0);p(C,g.__data,E),E+=U.storage/Float32Array.BYTES_PER_ELEMENT}}else p(_,g.__data,0);e.bufferSubData(e.UNIFORM_BUFFER,A,g.__data)}}function p(g,y,x){typeof g=="number"||typeof g=="boolean"?y[x]=g:g.isMatrix3?(y[x]=g.elements[0],y[x+1]=g.elements[1],y[x+2]=g.elements[2],y[x+3]=0,y[x+4]=g.elements[3],y[x+5]=g.elements[4],y[x+6]=g.elements[5],y[x+7]=0,y[x+8]=g.elements[6],y[x+9]=g.elements[7],y[x+10]=g.elements[8],y[x+11]=0):ArrayBuffer.isView(g)?y.set(g.subarray(0,y.length-x),x):g.toArray(y,x)}function u(g,y,x,T){let A=g.value,_=y+"_"+x;if(Array.isArray(A)){T[_]===void 0&&(T[_]=[]);let E=T[_],R=!1;for(let C=0;C<A.length;C++)d(A[C],E,C)===!0&&(R=!0);return R}return d(A,T,_)}function d(g,y,x){if(y[x]===void 0)return typeof g=="number"||typeof g=="boolean"?y[x]=g:ArrayBuffer.isView(g)?y[x]=g.slice():y[x]=g.clone(),!0;{let T=y[x];if(typeof g=="number"||typeof g=="boolean"){if(T!==g)return y[x]=g,!0}else{if(ArrayBuffer.isView(g))return!0;if(T.equals(g)===!1)return T.copy(g),!0}}return!1}function v(g){let y=g.uniforms,x=0,T=16;for(let _=0,E=y.length;_<E;_++){let R=Array.isArray(y[_])?y[_]:[y[_]];for(let C=0,U=R.length;C<U;C++){let P=R[C],k=Array.isArray(P.value)?P.value:[P.value],L=Array.isArray(y[_])||Array.isArray(P.value),H=x;for(let X=0,it=k.length;X<it;X++){let K=k[X],nt=S(K,L),$=x%T,bt=$%nt.boundary,Lt=$+bt;x+=bt,Lt!==0&&T-Lt<nt.storage&&(x+=T-Lt),X===0&&(H=x),x+=nt.storage}let Y=P.type==="int"?Int32Array:P.type==="uint"?Uint32Array:Float32Array;P.__data=new Y((x-H)/Float32Array.BYTES_PER_ELEMENT),P.__offset=H}}let A=x%T;return A>0&&(x+=T-A),g.__size=x,g.__cache={},this}function S(g,y){let x={boundary:0,storage:0};return typeof g=="number"||typeof g=="boolean"?(x.boundary=4,x.storage=4):g.isVector2?(x.boundary=8,x.storage=8):g.isVector3||g.isColor?(x.boundary=16,x.storage=12):g.isVector4?(x.boundary=16,x.storage=16):g.isMatrix3?(x.boundary=16,x.storage=48):g.isMatrix4?(x.boundary=16,x.storage=64):g.isTexture?Pt("WebGLRenderer: Texture samplers can not be part of an uniforms group."):ArrayBuffer.isView(g)?(x.boundary=16,x.storage=g.byteLength):Pt("WebGLRenderer: Unsupported uniform value type.",g),y===!0&&(x.boundary=16,x.storage=Math.ceil(x.storage/16)*16),x}function m(g){let y=g.target;y.removeEventListener("dispose",m),e.deleteBuffer(s[y.id]),delete s[y.id],delete a[y.id]}function h(){for(let g in s)e.deleteBuffer(s[g]);s={},a={}}return{bind:r,update:o,dispose:h}}function xD(){return ys===null&&(ys=new Ef(yD,16,16,Ya,qi),ys.name="DFG_LUT",ys.minFilter=kn,ys.magFilter=kn,ys.wrapS=hs,ys.wrapT=hs,ys.generateMipmaps=!1,ys.needsUpdate=!0),ys}var FC,BC,zC,HC,GC,VC,kC,XC,WC,qC,YC,ZC,KC,JC,QC,jC,$C,t3,e3,n3,i3,s3,a3,r3,o3,l3,c3,u3,h3,f3,d3,p3,m3,g3,_3,v3,y3,x3,S3,b3,M3,E3,T3,A3,w3,C3,R3,N3,D3,L3,U3,O3,I3,P3,F3,B3,z3,H3,G3,V3,k3,X3,W3,q3,Y3,Z3,K3,J3,Q3,j3,$3,t2,e2,n2,i2,s2,a2,r2,o2,l2,c2,u2,h2,f2,d2,p2,m2,g2,_2,v2,y2,x2,S2,b2,M2,E2,T2,A2,w2,C2,R2,N2,D2,L2,U2,O2,I2,P2,F2,B2,z2,H2,G2,V2,k2,X2,W2,q2,Y2,Z2,K2,J2,Q2,j2,$2,tR,eR,nR,iR,sR,aR,rR,oR,lR,cR,uR,hR,fR,dR,pR,mR,Zt,yt,xs,Rd,gR,H1,Jc,v1,bR,MR,G1,V1,ER,TR,AR,Dd,FR,k1,X1,W1,q1,Y1,Z1,b1,M1,E1,T1,A1,o_,l_,c_,a_,ul,AN,wN,R1,DN,Nd,FN,zN,GN,kN,WN,ZN,h_,f_,nD,rD,oD,lD,cD,B1,Zc,r_,pD,mD,d_,p_,gD,K1,yD,ys,Ld,J1=bs(()=>{s_();s_();FC=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,BC=`#ifdef USE_ALPHAHASH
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
#endif`,zC=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,HC=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,GC=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,VC=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,kC=`#ifdef USE_AOMAP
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
#endif`,XC=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,WC=`#ifdef USE_BATCHING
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
#endif`,qC=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,YC=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,ZC=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,KC=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,JC=`#ifdef USE_IRIDESCENCE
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
#endif`,QC=`#ifdef USE_BUMPMAP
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
#endif`,jC=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,$C=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,t3=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,e3=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,n3=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,i3=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,s3=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,a3=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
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
#endif`,r3=`#define PI 3.141592653589793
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
} // validated`,o3=`vec3 transformedNormal = objectNormal;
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
#endif`,l3=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,c3=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,u3=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,h3=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,f3="gl_FragColor = linearToOutputTexel( gl_FragColor );",d3=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,p3=`#ifdef USE_ENVMAP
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
#endif`,m3=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform mat3 envMapRotation;
	uniform samplerCube envMap;
	#ifdef ENVMAP_TYPE_PMREM
		float roughnessToMip( const in float roughness ) {
			float r = clamp( roughness, 0.0, 1.0 );
			return ENVMAP_MAX_LOD * r * ( 2.0 - r );
		}
	#endif
#endif`,g3=`#ifdef USE_ENVMAP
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
#endif`,_3=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,v3=`#ifdef USE_ENVMAP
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
#endif`,y3=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,x3=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,S3=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,b3=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,M3=`#ifdef USE_GRADIENTMAP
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
}`,E3=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,T3=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,A3=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,w3=`uniform bool receiveShadow;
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
#include <lightprobes_pars_fragment>`,C3=`#ifdef USE_ENVMAP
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
#endif`,R3=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,N3=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,D3=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,L3=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,U3=`PhysicalMaterial material;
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
#endif`,O3=`uniform sampler2D dfgLUT;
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
}`,I3=`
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
#endif`,P3=`#if defined( RE_IndirectDiffuse )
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
#endif`,F3=`#if defined( RE_IndirectDiffuse )
	#if defined( LAMBERT ) || defined( PHONG )
		irradiance += iblIrradiance;
	#endif
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,B3=`#if NUM_LIGHT_PROBE_GRIDS > 0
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
#endif`,z3=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,H3=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,G3=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,V3=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,k3=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,X3=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,W3=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,q3=`#if defined( USE_POINTS_UV )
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
#endif`,Y3=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,Z3=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,K3=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,J3=`#if defined( USE_MORPHCOLORS )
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
#endif`,Q3=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,j3=`#ifdef USE_MORPHTARGETS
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
#endif`,$3=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,t2=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,e2=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,n2=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,i2=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,s2=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
		#ifdef FLIP_SIDED
			vBitangent = - vBitangent;
		#endif
	#endif
#endif`,a2=`#ifdef USE_NORMALMAP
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
#endif`,r2=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,o2=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,l2=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,c2=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,u2=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,h2=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,f2=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,d2=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,p2=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,m2=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,g2=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,_2=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,v2=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,y2=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,x2=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_SUN_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,S2=`float getShadowMask() {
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
}`,b2=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,M2=`#ifdef USE_SKINNING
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
#endif`,E2=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,T2=`#ifdef USE_SKINNING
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
#endif`,A2=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,w2=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,C2=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,R2=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,N2=`#ifdef USE_TRANSMISSION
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
#endif`,D2=`#ifdef USE_TRANSMISSION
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
#endif`,L2=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,U2=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,O2=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,I2=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,P2=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,F2=`uniform sampler2D t2D;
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
}`,B2=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,z2=`uniform float backgroundBlurriness;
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
}`,H2=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,G2=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,V2=`#include <common>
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
}`,k2=`#if DEPTH_PACKING == 3200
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
}`,X2=`#define DISTANCE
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
}`,W2=`#define DISTANCE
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
}`,q2=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,Y2=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Z2=`uniform float scale;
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
}`,K2=`uniform vec3 diffuse;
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
}`,J2=`#include <common>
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
}`,Q2=`uniform vec3 diffuse;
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
}`,j2=`#define LAMBERT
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
}`,$2=`#define LAMBERT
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
}`,tR=`#define MATCAP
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
}`,eR=`#define MATCAP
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
}`,nR=`#define NORMAL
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
}`,iR=`#define NORMAL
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
}`,sR=`#define PHONG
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
}`,aR=`#define PHONG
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
}`,rR=`#define STANDARD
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
}`,oR=`#define STANDARD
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
}`,lR=`#define TOON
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
}`,cR=`#define TOON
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
}`,uR=`uniform float size;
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
}`,hR=`uniform vec3 diffuse;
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
}`,fR=`#include <common>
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
}`,dR=`uniform vec3 color;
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
}`,pR=`uniform float rotation;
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
}`,mR=`uniform vec3 diffuse;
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
}`,Zt={alphahash_fragment:FC,alphahash_pars_fragment:BC,alphamap_fragment:zC,alphamap_pars_fragment:HC,alphatest_fragment:GC,alphatest_pars_fragment:VC,aomap_fragment:kC,aomap_pars_fragment:XC,batching_pars_vertex:WC,batching_vertex:qC,begin_vertex:YC,beginnormal_vertex:ZC,bsdfs:KC,iridescence_fragment:JC,bumpmap_pars_fragment:QC,clipping_planes_fragment:jC,clipping_planes_pars_fragment:$C,clipping_planes_pars_vertex:t3,clipping_planes_vertex:e3,color_fragment:n3,color_pars_fragment:i3,color_pars_vertex:s3,color_vertex:a3,common:r3,defaultnormal_vertex:o3,displacementmap_pars_vertex:l3,displacementmap_vertex:c3,emissivemap_fragment:u3,emissivemap_pars_fragment:h3,colorspace_fragment:f3,colorspace_pars_fragment:d3,envmap_fragment:p3,envmap_common_pars_fragment:m3,envmap_pars_fragment:g3,envmap_pars_vertex:_3,envmap_physical_pars_fragment:C3,envmap_vertex:v3,fog_vertex:y3,fog_pars_vertex:x3,fog_fragment:S3,fog_pars_fragment:b3,gradientmap_pars_fragment:M3,lightmap_pars_fragment:E3,lights_lambert_fragment:T3,lights_lambert_pars_fragment:A3,lights_pars_begin:w3,lights_toon_fragment:R3,lights_toon_pars_fragment:N3,lights_phong_fragment:D3,lights_phong_pars_fragment:L3,lights_physical_fragment:U3,lights_physical_pars_fragment:O3,lights_fragment_begin:I3,lights_fragment_maps:P3,lights_fragment_end:F3,lightprobes_pars_fragment:B3,logdepthbuf_fragment:z3,logdepthbuf_pars_fragment:H3,logdepthbuf_pars_vertex:G3,logdepthbuf_vertex:V3,map_fragment:k3,map_pars_fragment:X3,map_particle_fragment:W3,map_particle_pars_fragment:q3,metalnessmap_fragment:Y3,metalnessmap_pars_fragment:Z3,morphinstance_vertex:K3,morphcolor_vertex:J3,morphnormal_vertex:Q3,morphtarget_pars_vertex:j3,morphtarget_vertex:$3,normal_fragment_begin:t2,normal_fragment_maps:e2,normal_pars_fragment:n2,normal_pars_vertex:i2,normal_vertex:s2,normalmap_pars_fragment:a2,clearcoat_normal_fragment_begin:r2,clearcoat_normal_fragment_maps:o2,clearcoat_pars_fragment:l2,iridescence_pars_fragment:c2,opaque_fragment:u2,packing:h2,premultiplied_alpha_fragment:f2,project_vertex:d2,dithering_fragment:p2,dithering_pars_fragment:m2,roughnessmap_fragment:g2,roughnessmap_pars_fragment:_2,shadowmap_pars_fragment:v2,shadowmap_pars_vertex:y2,shadowmap_vertex:x2,shadowmask_pars_fragment:S2,skinbase_vertex:b2,skinning_pars_vertex:M2,skinning_vertex:E2,skinnormal_vertex:T2,specularmap_fragment:A2,specularmap_pars_fragment:w2,tonemapping_fragment:C2,tonemapping_pars_fragment:R2,transmission_fragment:N2,transmission_pars_fragment:D2,uv_pars_fragment:L2,uv_pars_vertex:U2,uv_vertex:O2,worldpos_vertex:I2,background_vert:P2,background_frag:F2,backgroundCube_vert:B2,backgroundCube_frag:z2,cube_vert:H2,cube_frag:G2,depth_vert:V2,depth_frag:k2,distance_vert:X2,distance_frag:W2,equirect_vert:q2,equirect_frag:Y2,linedashed_vert:Z2,linedashed_frag:K2,meshbasic_vert:J2,meshbasic_frag:Q2,meshlambert_vert:j2,meshlambert_frag:$2,meshmatcap_vert:tR,meshmatcap_frag:eR,meshnormal_vert:nR,meshnormal_frag:iR,meshphong_vert:sR,meshphong_frag:aR,meshphysical_vert:rR,meshphysical_frag:oR,meshtoon_vert:lR,meshtoon_frag:cR,points_vert:uR,points_frag:hR,shadow_vert:fR,shadow_frag:dR,sprite_vert:pR,sprite_frag:mR},yt={common:{diffuse:{value:new te(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new zt},alphaMap:{value:null},alphaMapTransform:{value:new zt},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new zt}},envmap:{envMap:{value:null},envMapRotation:{value:new zt},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new zt}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new zt}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new zt},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new zt},normalScale:{value:new Qt(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new zt},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new zt}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new zt}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new zt}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new te(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:[]},probesMin:{value:[]},probesMax:{value:[]},probesResolution:{value:[]}},points:{diffuse:{value:new te(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new zt},alphaTest:{value:0},uvTransform:{value:new zt}},sprite:{diffuse:{value:new te(16777215)},opacity:{value:1},center:{value:new Qt(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new zt},alphaMap:{value:null},alphaMapTransform:{value:new zt},alphaTest:{value:0}}},xs={basic:{uniforms:Ln([yt.common,yt.specularmap,yt.envmap,yt.aomap,yt.lightmap,yt.fog]),vertexShader:Zt.meshbasic_vert,fragmentShader:Zt.meshbasic_frag},lambert:{uniforms:Ln([yt.common,yt.specularmap,yt.envmap,yt.aomap,yt.lightmap,yt.emissivemap,yt.bumpmap,yt.normalmap,yt.displacementmap,yt.fog,yt.lights,{emissive:{value:new te(0)},envMapIntensity:{value:1}}]),vertexShader:Zt.meshlambert_vert,fragmentShader:Zt.meshlambert_frag},phong:{uniforms:Ln([yt.common,yt.specularmap,yt.envmap,yt.aomap,yt.lightmap,yt.emissivemap,yt.bumpmap,yt.normalmap,yt.displacementmap,yt.fog,yt.lights,{emissive:{value:new te(0)},specular:{value:new te(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:Zt.meshphong_vert,fragmentShader:Zt.meshphong_frag},standard:{uniforms:Ln([yt.common,yt.envmap,yt.aomap,yt.lightmap,yt.emissivemap,yt.bumpmap,yt.normalmap,yt.displacementmap,yt.roughnessmap,yt.metalnessmap,yt.fog,yt.lights,{emissive:{value:new te(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:Zt.meshphysical_vert,fragmentShader:Zt.meshphysical_frag},toon:{uniforms:Ln([yt.common,yt.aomap,yt.lightmap,yt.emissivemap,yt.bumpmap,yt.normalmap,yt.displacementmap,yt.gradientmap,yt.fog,yt.lights,{emissive:{value:new te(0)}}]),vertexShader:Zt.meshtoon_vert,fragmentShader:Zt.meshtoon_frag},matcap:{uniforms:Ln([yt.common,yt.bumpmap,yt.normalmap,yt.displacementmap,yt.fog,{matcap:{value:null}}]),vertexShader:Zt.meshmatcap_vert,fragmentShader:Zt.meshmatcap_frag},points:{uniforms:Ln([yt.points,yt.fog]),vertexShader:Zt.points_vert,fragmentShader:Zt.points_frag},dashed:{uniforms:Ln([yt.common,yt.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:Zt.linedashed_vert,fragmentShader:Zt.linedashed_frag},depth:{uniforms:Ln([yt.common,yt.displacementmap]),vertexShader:Zt.depth_vert,fragmentShader:Zt.depth_frag},normal:{uniforms:Ln([yt.common,yt.bumpmap,yt.normalmap,yt.displacementmap,{opacity:{value:1}}]),vertexShader:Zt.meshnormal_vert,fragmentShader:Zt.meshnormal_frag},sprite:{uniforms:Ln([yt.sprite,yt.fog]),vertexShader:Zt.sprite_vert,fragmentShader:Zt.sprite_frag},background:{uniforms:{uvTransform:{value:new zt},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:Zt.background_vert,fragmentShader:Zt.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new zt}},vertexShader:Zt.backgroundCube_vert,fragmentShader:Zt.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:Zt.cube_vert,fragmentShader:Zt.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:Zt.equirect_vert,fragmentShader:Zt.equirect_frag},distance:{uniforms:Ln([yt.common,yt.displacementmap,{referencePosition:{value:new G},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:Zt.distance_vert,fragmentShader:Zt.distance_frag},shadow:{uniforms:Ln([yt.lights,yt.fog,{color:{value:new te(0)},opacity:{value:1}}]),vertexShader:Zt.shadow_vert,fragmentShader:Zt.shadow_frag}};xs.physical={uniforms:Ln([xs.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new zt},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new zt},clearcoatNormalScale:{value:new Qt(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new zt},diffuseRoughness:{value:0},diffuseRoughnessMap:{value:null},diffuseRoughnessMapTransform:{value:new zt},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new zt},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new zt},sheen:{value:0},sheenColor:{value:new te(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new zt},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new zt},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new zt},transmissionSamplerSize:{value:new Qt},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new zt},attenuationDistance:{value:0},attenuationColor:{value:new te(0)},specularColor:{value:new te(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new zt},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new zt},anisotropyVector:{value:new Qt},anisotropyMap:{value:null},anisotropyMapTransform:{value:new zt}}]),vertexShader:Zt.meshphysical_vert,fragmentShader:Zt.meshphysical_frag};Rd={r:0,b:0,g:0},gR=new Oe,H1=new zt;H1.set(-1,0,0,0,1,0,0,0,1);Jc=class extends gi{constructor(t=1,n={}){super(t,t,n),this.isWebGLCubeRenderTarget=!0;let i={width:t,height:t,depth:1},s=[i,i,i,i,i,i];this.texture=new Nc(s),this._setTextureOptions(n),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(t,n){this.texture.type=n.type,this.texture.colorSpace=n.colorSpace,this.texture.generateMipmaps=n.generateMipmaps,this.texture.minFilter=n.minFilter,this.texture.magFilter=n.magFilter;let i={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},s=new tn(5,5,5),a=new gs({name:"CubemapFromEquirect",uniforms:Lr(i.uniforms),vertexShader:i.vertexShader,fragmentShader:i.fragmentShader,side:Wn,blending:Cr});a.uniforms.tEquirect.value=n;let r=new kt(s,a),o=n.minFilter;return n.minFilter===Ks&&(n.minFilter=kn),new al(1,10,this).update(t,r),n.minFilter=o,r.geometry.dispose(),r.material.dispose(),this}clear(t,n=!0,i=!0,s=!0){let a=t.getRenderTarget();for(let r=0;r<6;r++)t.setRenderTarget(this,r),t.clear(n,i,s);t.setRenderTarget(a)}},v1=256,bR=3,MR=20,G1=256,V1=16,ER=3,TR=new G,AR=new te,Dd=class e{constructor(t){this._renderer=t,this._cubeSize=0,this._sourceTarget=null,this._cubeCamera=new al(1,10,null),this._boxMesh=new kt(new tn(5,5,5),null),this._cubemapMaterial=null,this._equirectMaterial=null,this._blurMaterial=null,this._ggxMaterial=null,this._integrationMaterial=null}fromScene(t,n=0,i=.1,s=100,a={}){let{size:r=256,position:o=TR}=a,l=this._renderer;this._setSize(r);let c=this._allocateTarget(),f=this._getSourceTarget(!0);n>0&&(f.texture.mipmapsAutoUpdate=!1);let p=l.autoClear,u=l.autoClearColor,d=l.autoClearDepth,v=l.autoClearStencil,S=t.background;l.autoClear=!0,l.autoClearColor=!0,l.autoClearDepth=!0,l.autoClearStencil=!0,S===null&&(t.background=l.getClearColor(AR));let m=new al(i,s,f);return m.position.copy(o),m.update(l,t),l.autoClear=p,l.autoClearColor=u,l.autoClearDepth=d,l.autoClearStencil=v,t.background=S,n>0&&(f.texture.mipmapsAutoUpdate=!0,this._blur(c,n)),this._applyPMREM(c),c}fromEquirectangular(t,n=null){return this._fromTexture(t,n)}fromCubemap(t,n=null){return this._fromTexture(t,n)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=S1(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=x1(),this._compileMaterial(this._equirectMaterial))}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._integrationMaterial!==null&&this._integrationMaterial.dispose(),this._boxMesh.geometry.dispose()}static lodToRoughness(t,n){return n>0?1-Math.sqrt(1-t/n):0}_setSize(t){this._cubeSize=Math.max(v1,d1(t))}_fromTexture(t,n){t.mapping===Nr||t.mapping===ll?this._setSize(t.image.length===0?v1:t.image[0].width||t.image[0].image.width):this._setSize(t.image.width/4);let i=n||this._allocateTarget();return this._textureToCubemap(t),this._applyPMREM(i),i}_allocateTarget(){let t=this._cubeSize,n=y1(t,!1,!1),i=Math.log2(t)-bR;for(let s=0;s<=i;s++)n.texture.mipmaps.push({width:t>>s,height:t>>s});return n.texture.name="PMREM",n.texture.isPMREMTexture=!0,n}_getSourceTarget(t=!1){let n=this._cubeSize,i=this._sourceTarget;return(i===null||i.width!==n||t&&i.depthBuffer===!1)&&(i!==null&&i.dispose(),this._sourceTarget=y1(n,!0,t)),this._sourceTarget}_compileMaterial(t){this._boxMesh.material=t,this._renderer.compile(this._boxMesh,this._cubeCamera.children[0])}_renderCube(t,n,i){let s=this._boxMesh,a=this._cubeCamera;s.material=i,a.renderTarget=t,a.activeMipmapLevel=n;let r=t.width>>n;t.viewport.set(0,0,r,r),a.update(this._renderer,s),t.viewport.set(0,0,t.width,t.height)}_textureToCubemap(t){let n;t.mapping===Nr||t.mapping===ll?(this._cubemapMaterial===null&&(this._cubemapMaterial=S1()),n=this._cubemapMaterial,n.uniforms.flipEnvMap.value=t.isRenderTargetTexture===!1?-1:1):(this._equirectMaterial===null&&(this._equirectMaterial=x1()),n=this._equirectMaterial),n.uniforms.envMap.value=t,this._renderCube(this._getSourceTarget(),0,n)}_applyPMREM(t){this._ggxMaterial===null&&(this._ggxMaterial=wR(),this._integrationMaterial=CR());let n=this._cubeSize,i=t.texture.mipmaps.length-1,s=this._ggxMaterial.uniforms;s.envMap.value=this._sourceTarget.texture;let a=this._integrationMaterial.uniforms;a.envMap.value=this._sourceTarget.texture,a.sourceLod.value=Math.log2(n/V1);for(let r=0;r<=i;r++){let o=e.lodToRoughness(r,i);if(r>i-ER)a.roughness.value=o,this._renderCube(t,r,this._integrationMaterial);else{let l=o>0?Math.log2(n)+.5*Math.log2(6/(G1*Math.pow(o,4)))+.5:0;s.roughness.value=o,s.lodBias.value=l,this._renderCube(t,r,this._ggxMaterial)}}}_blur(t,n){this._blurMaterial===null&&(this._blurMaterial=RR());let i=this._blurMaterial,s=i.uniforms,a=this._sourceTarget;s.sigma.value=Math.min(n,Math.PI)/Math.SQRT2,s.envMap.value=a.texture,this._renderCube(t,0,i),s.envMap.value=t.texture,this._renderCube(a,0,i)}};FR={[R0]:"LINEAR_TONE_MAPPING",[N0]:"REINHARD_TONE_MAPPING",[D0]:"CINEON_TONE_MAPPING",[zc]:"ACES_FILMIC_TONE_MAPPING",[U0]:"AGX_TONE_MAPPING",[O0]:"NEUTRAL_TONE_MAPPING",[L0]:"CUSTOM_TONE_MAPPING"};k1=new Xn,X1=new Zs(1,1),W1=new Dc(1),q1=new Tc,Y1=new Mf,Z1=new Nc,b1=[],M1=[],E1=new Float32Array(16),T1=new Float32Array(9),A1=new Float32Array(4);o_=class{constructor(t,n,i){this.id=t,this.addr=i,this.cache=[],this.type=n.type,this.setValue=sN(n.type)}},l_=class{constructor(t,n,i){this.id=t,this.addr=i,this.cache=[],this.type=n.type,this.size=n.size,this.setValue=EN(n.type)}},c_=class{constructor(t){this.id=t,this.seq=[],this.map={}}setValue(t,n,i){let s=this.seq;for(let a=0,r=s.length;a!==r;++a){let o=s[a];o.setValue(t,n[o.id],i)}}},a_=/(\w+)(\])?(\[|\.)?/g;ul=class{constructor(t,n){this.seq=[],this.map={};let i=t.getProgramParameter(n,t.ACTIVE_UNIFORMS);for(let r=0;r<i;++r){let o=t.getActiveUniform(n,r),l=t.getUniformLocation(n,o.name);TN(o,l,this)}let s=[],a=[];for(let r of this.seq)r.type===t.SAMPLER_2D_SHADOW||r.type===t.SAMPLER_CUBE_SHADOW||r.type===t.SAMPLER_2D_ARRAY_SHADOW?s.push(r):a.push(r);s.length>0&&(this.seq=s.concat(a))}setValue(t,n,i,s){let a=this.map[n];a!==void 0&&a.setValue(t,i,s)}setOptional(t,n,i){let s=n[i];s!==void 0&&this.setValue(t,i,s)}static upload(t,n,i,s){for(let a=0,r=n.length;a!==r;++a){let o=n[a],l=i[o.id];l.needsUpdate!==!1&&o.setValue(t,l.value,s)}}static seqWithValue(t,n){let i=[];for(let s=0,a=t.length;s!==a;++s){let r=t[s];r.id in n&&i.push(r)}return i}};AN=37297,wN=0;R1=new zt;DN={[R0]:"Linear",[N0]:"Reinhard",[D0]:"Cineon",[zc]:"ACESFilmic",[U0]:"AgX",[O0]:"Neutral",[L0]:"Custom"};Nd=new G;FN=/^[ \t]*#include +<([\w\d./]+)>/gm;zN=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;GN={[Bc]:"SHADOWMAP_TYPE_PCF",[rl]:"SHADOWMAP_TYPE_VSM"};kN={[ll]:"ENVMAP_MODE_REFRACTION"};WN={[C0]:"ENVMAP_BLENDING_MULTIPLY",[QM]:"ENVMAP_BLENDING_MIX",[jM]:"ENVMAP_BLENDING_ADD"};ZN=0,h_=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(t,n,i){let s=this._getShaderCacheForMaterial(t);return s.has(n)===!1&&(s.add(n),n.usedTimes++),s.has(i)===!1&&(s.add(i),i.usedTimes++),this}remove(t){let n=this.materialCache.get(t);for(let i of n)i.usedTimes--,i.usedTimes===0&&this.shaderCache.delete(i.code);return this.materialCache.delete(t),this}getVertexShaderStage(t){return this._getShaderStage(t.vertexShader)}getFragmentShaderStage(t){return this._getShaderStage(t.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(t){let n=this.materialCache,i=n.get(t);return i===void 0&&(i=new Set,n.set(t,i)),i}_getShaderStage(t){let n=this.shaderCache,i=n.get(t);return i===void 0&&(i=new f_(t),n.set(t,i)),i}},f_=class{constructor(t){this.id=ZN++,this.code=t,this.usedTimes=0}};nD=0;rD=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,oD=`uniform sampler2D shadow_pass;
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
}`,lD=[new G(1,0,0),new G(-1,0,0),new G(0,1,0),new G(0,-1,0),new G(0,0,1),new G(0,0,-1)],cD=[new G(0,-1,0),new G(0,-1,0),new G(0,0,1),new G(0,0,-1),new G(0,-1,0),new G(0,-1,0)],B1=new Oe,Zc=new G,r_=new G;pD=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,mD=`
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

}`,d_=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(t,n){if(this.texture===null){let i=new Lc(t.texture);(t.depthNear!==n.depthNear||t.depthFar!==n.depthFar)&&(this.depthNear=t.depthNear,this.depthFar=t.depthFar),this.texture=i}}getMesh(t){if(this.texture!==null&&this.mesh===null){let n=t.cameras[0].viewport,i=new gs({vertexShader:pD,fragmentShader:mD,uniforms:{depthColor:{value:this.texture},depthWidth:{value:n.z},depthHeight:{value:n.w}}});this.mesh=new kt(new Ga(20,20),i)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},p_=class extends ds{constructor(t,n){super();let i=this,s=null,a=1,r=null,o="local-floor",l=1,c=null,f=null,p=null,u=null,d=null,v=null,S=typeof XRWebGLBinding!="undefined",m=new d_,h={},g=n.getContextAttributes(),y=null,x=null,T=[],A=[],_=new Qt,E=null,R=null,C=new mi;C.viewport=new Be;let U=new mi;U.viewport=new Be;let P=[C,U],k=new Hf,L=null,H=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(Q){let dt=T[Q];return dt===void 0&&(dt=new $o,T[Q]=dt),dt.getTargetRaySpace()},this.getControllerGrip=function(Q){let dt=T[Q];return dt===void 0&&(dt=new $o,T[Q]=dt),dt.getGripSpace()},this.getHand=function(Q){let dt=T[Q];return dt===void 0&&(dt=new $o,T[Q]=dt),dt.getHandSpace()};function Y(Q){let dt=A.indexOf(Q.inputSource);if(dt===-1)return;let St=T[dt];St!==void 0&&(St.update(Q.inputSource,Q.frame,c||r),St.dispatchEvent({type:Q.type,data:Q.inputSource}))}function X(){s.removeEventListener("select",Y),s.removeEventListener("selectstart",Y),s.removeEventListener("selectend",Y),s.removeEventListener("squeeze",Y),s.removeEventListener("squeezestart",Y),s.removeEventListener("squeezeend",Y),s.removeEventListener("end",X),s.removeEventListener("inputsourceschange",it);for(let Q=0;Q<T.length;Q++){let dt=A[Q];dt!==null&&(A[Q]=null,T[Q].disconnect(dt))}L=null,H=null,m.reset();for(let Q in h)delete h[Q];if(t.setRenderTarget(y),d=null,u=null,p=null,s=null,x=null,Lt.stop(),i.isPresenting=!1,t.setPixelRatio(E),t.setSize(_.width,_.height,!1),R!==null){let Q=R.camera;Q.fov=R.fov,Q.zoom=R.zoom,Q.updateProjectionMatrix(),R=null}i.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(Q){a=Q,i.isPresenting===!0&&Pt("WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(Q){o=Q,i.isPresenting===!0&&Pt("WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||r},this.setReferenceSpace=function(Q){c=Q},this.getBaseLayer=function(){return u!==null?u:d},this.getBinding=function(){return p===null&&S&&(p=new XRWebGLBinding(s,n)),p},this.getFrame=function(){return v},this.getSession=function(){return s},this.setSession=async function(Q){if(s=Q,s!==null){if(y=t.getRenderTarget(),s.addEventListener("select",Y),s.addEventListener("selectstart",Y),s.addEventListener("selectend",Y),s.addEventListener("squeeze",Y),s.addEventListener("squeezestart",Y),s.addEventListener("squeezeend",Y),s.addEventListener("end",X),s.addEventListener("inputsourceschange",it),g.xrCompatible!==!0&&await n.makeXRCompatible(),E=t.getPixelRatio(),t.getSize(_),S&&"createProjectionLayer"in XRWebGLBinding.prototype){let St=null,Ct=null,pt=null;g.depth&&(pt=g.stencil?n.DEPTH24_STENCIL8:n.DEPTH_COMPONENT24,St=g.stencil?Js:qs,Ct=g.stencil?Dr:Xi);let Ut={colorFormat:n.RGBA8,depthFormat:pt,scaleFactor:a};p=this.getBinding(),u=p.createProjectionLayer(Ut),s.updateRenderState({layers:[u]}),t.setPixelRatio(1),t.setSize(u.textureWidth,u.textureHeight,!1),x=new gi(u.textureWidth,u.textureHeight,{format:Yi,type:ti,depthTexture:new Zs(u.textureWidth,u.textureHeight,Ct,void 0,void 0,void 0,void 0,void 0,void 0,St),stencilBuffer:g.stencil,colorSpace:t.outputColorSpace,samples:g.antialias?4:0,resolveDepthBuffer:u.ignoreDepthValues===!1,resolveStencilBuffer:u.ignoreDepthValues===!1,storeMultisampledDepthBuffer:u.ignoreDepthValues===!1,storeMultisampledStencilBuffer:u.ignoreDepthValues===!1})}else{let St={antialias:g.antialias,alpha:!0,depth:g.depth,stencil:g.stencil,framebufferScaleFactor:a};d=new XRWebGLLayer(s,n,St),s.updateRenderState({baseLayer:d}),t.setPixelRatio(1),t.setSize(d.framebufferWidth,d.framebufferHeight,!1),x=new gi(d.framebufferWidth,d.framebufferHeight,{format:Yi,type:ti,colorSpace:t.outputColorSpace,stencilBuffer:g.stencil,resolveDepthBuffer:d.ignoreDepthValues===!1,resolveStencilBuffer:d.ignoreDepthValues===!1,storeMultisampledDepthBuffer:d.ignoreDepthValues===!1,storeMultisampledStencilBuffer:d.ignoreDepthValues===!1})}x.isXRRenderTarget=!0,this.setFoveation(l),c=null,r=await s.requestReferenceSpace(o),Lt.setContext(s),Lt.start(),i.isPresenting=!0,i.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return m.getDepthTexture()};function it(Q){for(let dt=0;dt<Q.removed.length;dt++){let St=Q.removed[dt],Ct=A.indexOf(St);Ct>=0&&(A[Ct]=null,T[Ct].disconnect(St))}for(let dt=0;dt<Q.added.length;dt++){let St=Q.added[dt],Ct=A.indexOf(St);if(Ct===-1){for(let Ut=0;Ut<T.length;Ut++)if(Ut>=A.length){A.push(St),Ct=Ut;break}else if(A[Ut]===null){A[Ut]=St,Ct=Ut;break}if(Ct===-1)break}let pt=T[Ct];pt&&pt.connect(St)}}function K(Q,dt){dt===null?Q.matrixWorld.copy(Q.matrix):Q.matrixWorld.multiplyMatrices(dt.matrixWorld,Q.matrix),Q.matrixWorldInverse.copy(Q.matrixWorld).invert()}this.updateCamera=function(Q){if(s===null)return;let dt=Q.near,St=Q.far;m.texture!==null&&(m.depthNear>0&&(dt=m.depthNear),m.depthFar>0&&(St=m.depthFar)),k.near=U.near=C.near=dt,k.far=U.far=C.far=St,(L!==k.near||H!==k.far)&&(s.updateRenderState({depthNear:k.near,depthFar:k.far}),L=k.near,H=k.far),k.layers.mask=Q.layers.mask|6,C.layers.mask=k.layers.mask&-5,U.layers.mask=k.layers.mask&-3;let Ct=Q.parent,pt=k.cameras;K(k,Ct);for(let Ut=0;Ut<pt.length;Ut++)K(pt[Ut],Ct);k.projectionMatrix.copy(C.projectionMatrix),k.projectionMatrixInverse.copy(C.projectionMatrixInverse),R===null&&Q.isPerspectiveCamera&&(R={camera:Q,fov:Q.fov,zoom:Q.zoom}),nt(Q,k,Ct)};function nt(Q,dt,St){St===null?Q.matrix.copy(dt.matrixWorld):(Q.matrix.copy(St.matrixWorld),Q.matrix.invert(),Q.matrix.multiply(dt.matrixWorld)),Q.matrix.decompose(Q.position,Q.quaternion,Q.scale),Q.updateMatrixWorld(!0),Q.projectionMatrix.copy(dt.projectionMatrix),Q.projectionMatrixInverse.copy(dt.projectionMatrixInverse),Q.isPerspectiveCamera&&(Q.fov=xf*2*Math.atan(1/Q.projectionMatrix.elements[5]),Q.zoom=1)}this.getCamera=function(){return k},this.getFoveation=function(){if(!(u===null&&d===null))return l},this.setFoveation=function(Q){l=Q,u!==null&&(u.fixedFoveation=Q),d!==null&&d.fixedFoveation!==void 0&&(d.fixedFoveation=Q)},this.hasDepthSensing=function(){return m.texture!==null},this.getDepthSensingMesh=function(){return m.getMesh(k)},this.getCameraTexture=function(Q){return h[Q]};let $=null;function bt(Q,dt){if(f=dt.getViewerPose(c||r),v=dt,f!==null){let St=f.views;d!==null&&(t.setRenderTargetFramebuffer(x,d.framebuffer),t.setRenderTarget(x));let Ct=!1;St.length!==k.cameras.length&&(k.cameras.length=0,Ct=!0);for(let rt=0;rt<St.length;rt++){let Nt=St[rt],It=null;if(d!==null)It=d.getViewport(Nt);else{let Te=p.getViewSubImage(u,Nt);It=Te.viewport,rt===0&&(t.setRenderTargetTextures(x,Te.colorTexture,Te.depthStencilTexture),t.setRenderTarget(x))}let Gt=P[rt];Gt===void 0&&(Gt=new mi,Gt.layers.enable(rt),Gt.viewport=new Be,P[rt]=Gt),Gt.matrix.fromArray(Nt.transform.matrix),Gt.matrix.decompose(Gt.position,Gt.quaternion,Gt.scale),Gt.projectionMatrix.fromArray(Nt.projectionMatrix),Gt.projectionMatrixInverse.copy(Gt.projectionMatrix).invert(),Gt.viewport.set(It.x,It.y,It.width,It.height),rt===0&&(k.matrix.copy(Gt.matrix),k.matrix.decompose(k.position,k.quaternion,k.scale)),Ct===!0&&k.cameras.push(Gt)}let pt=s.enabledFeatures;if(pt&&pt.includes("depth-sensing")&&s.depthUsage=="gpu-optimized"&&S){p=i.getBinding();let rt=p.getDepthInformation(St[0]);rt&&rt.isValid&&rt.texture&&m.init(rt,s.renderState)}if(pt&&pt.includes("camera-access")&&S){t.state.unbindTexture(),p=i.getBinding();for(let rt=0;rt<St.length;rt++){let Nt=St[rt].camera;if(Nt){let It=h[Nt];It||(It=new Lc,h[Nt]=It);let Gt=p.getCameraImage(Nt);It.sourceTexture=Gt}}}}for(let St=0;St<T.length;St++){let Ct=A[St],pt=T[St];Ct!==null&&pt!==void 0&&pt.update(Ct,dt,c||r)}$&&$(Q,dt),dt.detectedPlanes&&i.dispatchEvent({type:"planesdetected",data:dt}),v=null}let Lt=new z1;Lt.setAnimationLoop(bt),this.setAnimationLoop=function(Q){$=Q},this.dispose=function(){}}},gD=new Oe,K1=new zt;K1.set(-1,0,0,0,1,0,0,0,1);yD=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]),ys=null;Ld=class{constructor(t={}){let{canvas:n=c1(),context:i=null,depth:s=!0,stencil:a=!1,alpha:r=!1,antialias:o=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:c=!1,powerPreference:f="default",failIfMajorPerformanceCaveat:p=!1,reversedDepthBuffer:u=!1,outputBufferType:d=ti}=t;this.isWebGLRenderer=!0;let v;if(i!==null){if(typeof WebGLRenderingContext!="undefined"&&i instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");v=i.getContextAttributes().alpha}else v=r;let S=d,m=new Set([Qf,Jf,Kf]),h=new Set([ti,Xi,cl,Dr,Yf,Zf]),g=new Uint32Array(4),y=new Int32Array(4),x={textures:[],min:[],max:[],resolution:[]},T=null,A=null,_=[],E=[],R=null;this.domElement=n,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=vs,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let C=this,U=!1,P=null,k=null,L=null,H=null;this._outputColorSpace=pi;let Y=0,X=0,it=null,K=-1,nt=null,$=new Be,bt=new Be,Lt=null,Q=new te(0),dt=0,St=n.width,Ct=n.height,pt=1,Ut=null,ye=null,rt=new Be(0,0,St,Ct),Nt=new Be(0,0,St,Ct),It=!1,Gt=new Ha,Te=new Tf,Ae=!1,fn=!1,we=new Oe,qn=new G,Ie=new Be,Un={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},bn=!1;function dn(){return it===null?pt:1}let I=i;function On(M,O){return n.getContext(M,O)}let xe,Se,gt,ze,Dt,Ot,w,b,F,st,tt,ot,ut,W,J,at,D,j,Z,ht,ct,ft,wt;try{let M={alpha:!0,depth:s,stencil:a,antialias:o,premultipliedAlpha:l,preserveDrawingBuffer:c,powerPreference:f,failIfMajorPerformanceCaveat:p};if("setAttribute"in n&&n.setAttribute("data-engine",`three.js r${"187"}`),n.addEventListener("webglcontextlost",Rt,!1),n.addEventListener("webglcontextrestored",qt,!1),n.addEventListener("webglcontextcreationerror",vt,!1),I===null){let O="webgl2";if(I=On(O,M),I===null)throw On(O)?new Error("THREE.WebGLRenderer: Error creating WebGL context with your selected attributes."):new Error("THREE.WebGLRenderer: Error creating WebGL context.")}Yt()}catch(M){throw n.removeEventListener("webglcontextlost",Rt,!1),n.removeEventListener("webglcontextrestored",qt,!1),n.removeEventListener("webglcontextcreationerror",vt,!1),Bt("WebGLRenderer: "+M.message),M}function Yt(){xe=new DR(I),xe.init(),ct=new dD(I,xe),Se=new xR(I,xe,t,ct),gt=new hD(I,xe),Se.reversedDepthBuffer&&u&&gt.buffers.depth.setReversed(!0),k=I.createFramebuffer(),L=I.createFramebuffer(),H=I.createFramebuffer(),ze=new OR(I),Dt=new QN,Ot=new fD(I,xe,gt,Dt,Se,ct,ze),w=new NR(C),b=new PC(I),ft=new vR(I,b),F=new LR(I,b,ze,ft),st=new PR(I,F,b,ft,ze),j=new IR(I,Se,Ot),J=new SR(Dt),tt=new JN(C,w,xe,Se,ft,J),ot=new _D(C,Dt),ut=new $N,W=new aD(xe),D=new _R(C,w,gt,st,v,l),at=new uD(C,st,Se),wt=new vD(I,ze,Se,gt),Z=new yR(I,xe,ze),ht=new UR(I,xe,ze),ze.programs=tt.programs,C.capabilities=Se,C.extensions=xe,C.properties=Dt,C.renderLists=ut,C.shadowMap=at,C.state=gt,C.info=ze}S!==ti&&(R=new BR(S,n.width,n.height,o,s,a));let lt=new p_(C,I);this.xr=lt,this.getContext=function(){return I},this.getContextAttributes=function(){return I.getContextAttributes()},this.forceContextLoss=function(){let M=xe.get("WEBGL_lose_context");M&&M.loseContext()},this.forceContextRestore=function(){let M=xe.get("WEBGL_lose_context");M&&M.restoreContext()},this.getPixelRatio=function(){return pt},this.setPixelRatio=function(M){M!==void 0&&(pt=M,this.setSize(St,Ct,!1))},this.getSize=function(M){return M.set(St,Ct)},this.setSize=function(M,O,q=!0){if(lt.isPresenting){Pt("WebGLRenderer: Can't change size while VR device is presenting.");return}St=M,Ct=O,n.width=Math.floor(M*pt),n.height=Math.floor(O*pt),q===!0&&(n.style.width=M+"px",n.style.height=O+"px"),R!==null&&R.setSize(n.width,n.height),this.setViewport(0,0,M,O)},this.getDrawingBufferSize=function(M){return M.set(St*pt,Ct*pt).floor()},this.setDrawingBufferSize=function(M,O,q){St=M,Ct=O,pt=q,n.width=Math.floor(M*q),n.height=Math.floor(O*q),this.setViewport(0,0,M,O)},this.setEffects=function(M){if(S===ti){Bt("WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.");return}if(M){for(let O=0;O<M.length;O++)if(M[O].isOutputPass===!0){Pt("WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.");break}}R.setEffects(M||[])},this.getCurrentViewport=function(M){return M.copy($)},this.getViewport=function(M){return M.copy(rt)},this.setViewport=function(M,O,q,B){M.isVector4?rt.set(M.x,M.y,M.z,M.w):rt.set(M,O,q,B),gt.viewport($.copy(rt).multiplyScalar(dn()).round())},this.getScissor=function(M){return M.copy(Nt)},this.setScissor=function(M,O,q,B){M.isVector4?Nt.set(M.x,M.y,M.z,M.w):Nt.set(M,O,q,B),gt.scissor(bt.copy(Nt).multiplyScalar(dn()).round())},this.getScissorTest=function(){return It},this.setScissorTest=function(M){gt.setScissorTest(It=M)},this.setOpaqueSort=function(M){Ut=M},this.setTransparentSort=function(M){ye=M},this.getClearColor=function(M){return M.copy(D.getClearColor())},this.setClearColor=function(){D.setClearColor(...arguments)},this.getClearAlpha=function(){return D.getClearAlpha()},this.setClearAlpha=function(){D.setClearAlpha(...arguments)},this.clear=function(M=!0,O=!0,q=!0){let B=0;if(M){let z=!1;if(it!==null){let _t=it.texture.format;z=m.has(_t)}if(z){let _t=it.texture.type,Mt=h.has(_t),mt=D.getClearColor(),xt=D.getClearAlpha(),At=mt.r,Xt=mt.g,ee=mt.b;Mt?(g[0]=At,g[1]=Xt,g[2]=ee,g[3]=xt,I.clearBufferuiv(I.COLOR,0,g)):(y[0]=At,y[1]=Xt,y[2]=ee,y[3]=xt,I.clearBufferiv(I.COLOR,0,y))}else B|=I.COLOR_BUFFER_BIT}O&&(B|=I.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),q&&(B|=I.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),B!==0&&I.clear(B)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(M){M.setRenderer(this),P=M},this.dispose=function(){n.removeEventListener("webglcontextlost",Rt,!1),n.removeEventListener("webglcontextrestored",qt,!1),n.removeEventListener("webglcontextcreationerror",vt,!1),D.dispose(),ut.dispose(),W.dispose(),Ot.dispose(),Dt.dispose(),w.dispose(),st.dispose(),F.dispose(),ft.dispose(),wt.dispose(),tt.dispose(),lt.dispose(),lt.removeEventListener("sessionstart",v_),lt.removeEventListener("sessionend",y_),Za.stop()};function Rt(M){M.preventDefault(),Y0("WebGLRenderer: Context Lost."),U=!0}function qt(){Y0("WebGLRenderer: Context Restored."),U=!1;let M=ze.autoReset,O=at.enabled,q=at.autoUpdate,B=at.needsUpdate,z=at.type;Yt(),ze.autoReset=M,at.enabled=O,at.autoUpdate=q,at.needsUpdate=B,at.type=z}function vt(M){Bt("WebGLRenderer: A WebGL context could not be created. Reason: ",M.statusMessage)}function pe(M){let O=M.target;O.removeEventListener("dispose",pe),sn(O)}function sn(M){js(M),Dt.remove(M)}function js(M){let O=Dt.get(M).programs;O!==void 0&&(O.forEach(function(q){tt.releaseProgram(q)}),M.isShaderMaterial&&tt.releaseShaderCache(M))}this.renderBufferDirect=function(M,O,q,B,z,_t){O===null&&(O=Un);let Mt=z.isMesh&&z.matrixWorld.determinantAffine()<0,mt=fE(M,O,q,B,z);gt.setMaterial(B,Mt);let xt=q.index,At=1;if(B.wireframe===!0){if(xt=F.getWireframeAttribute(q),xt===void 0)return;At=2}let Xt=q.drawRange,ee=q.attributes.position,Et=Xt.start*At,ne=(Xt.start+Xt.count)*At;_t!==null&&(Et=Math.max(Et,_t.start*At),ne=Math.min(ne,(_t.start+_t.count)*At)),xt!==null?(Et=Math.max(Et,0),ne=Math.min(ne,xt.count)):ee!=null&&(Et=Math.max(Et,0),ne=Math.min(ne,ee.count));let qe=ne-Et;if(qe<0||qe===1/0)return;ft.setup(z,B,mt,q,xt);let Ce,be=Z;if(xt!==null&&(Ce=b.get(xt),be=ht,be.setIndex(Ce)),z.isMesh)B.wireframe===!0?(gt.setLineWidth(B.wireframeLinewidth*dn()),be.setMode(I.LINES)):be.setMode(I.TRIANGLES);else if(z.isLine){let Mn=B.linewidth;Mn===void 0&&(Mn=1),gt.setLineWidth(Mn*dn()),z.isLineSegments?be.setMode(I.LINES):z.isLineLoop?be.setMode(I.LINE_LOOP):be.setMode(I.LINE_STRIP)}else z.isPoints?be.setMode(I.POINTS):z.isSprite&&be.setMode(I.TRIANGLES);if(z.isBatchedMesh)if(xe.get("WEBGL_multi_draw"))be.renderMultiDraw(z._multiDrawStarts,z._multiDrawCounts,z._multiDrawCount);else{let Mn=z._multiDrawStarts,Tt=z._multiDrawCounts,In=z._multiDrawCount,ce=xt?b.get(xt).bytesPerElement:1,Ka=Dt.get(B).currentProgram.getUniforms();for(let En=0;En<In;En++)Ka.setValue(I,"_gl_DrawID",En),be.render(Mn[En]/ce,Tt[En])}else if(z.isInstancedMesh)be.renderInstances(Et,qe,z.count);else if(q.isInstancedBufferGeometry){let Mn=q._maxInstanceCount!==void 0?q._maxInstanceCount:1/0,Tt=Math.min(q.instanceCount,Mn);be.renderInstances(Et,qe,Tt)}else be.render(Et,qe)};function __(M,O,q,B){P!==null&&M.isNodeMaterial&&P.setObject(B,M),Ae===!0&&J.setState(M,q,!1),M.transparent===!0&&M.side===_s&&M.forceSinglePass===!1?(M.side=Wn,M.needsUpdate=!0,dl(M,O,B),M.side=qa,M.needsUpdate=!0,dl(M,O,B),M.side=_s):dl(M,O,B)}this.compile=function(M,O,q=null){q===null&&(q=M),P!==null&&P.renderStart(M,O,q),A=W.get(q),A.init(O),E.push(A),q.traverseVisible(function(z){z.isLight&&z.layers.test(O.layers)&&(A.pushLight(z),z.castShadow&&A.pushShadow(z))}),M!==q&&M.traverseVisible(function(z){z.isLight&&z.layers.test(O.layers)&&(A.pushLight(z),z.castShadow&&A.pushShadow(z))}),A.setupLights(),P!==null&&P.updateLights(A.state.lightsArray),fn=this.localClippingEnabled,Ae=J.init(this.clippingPlanes,fn),Ae===!0&&J.setGlobalState(this.clippingPlanes,O),P!==null&&at.render(A.state.shadowsArray,q,O);let B=new Set;return M.traverse(function(z){if(!(z.isMesh||z.isPoints||z.isLine||z.isSprite))return;let _t=z.material;if(_t)if(Array.isArray(_t))for(let Mt=0;Mt<_t.length;Mt++){let mt=_t[Mt];__(mt,q,O,z),B.add(mt)}else __(_t,q,O,z),B.add(_t)}),A=E.pop(),P!==null&&P.renderEnd(),B},this.compileAsync=function(M,O,q=null){let B=this.compile(M,O,q);return new Promise(z=>{function _t(){if(B.forEach(function(Mt){let xt=Dt.get(Mt).currentProgram;(xt===void 0||xt.isReady())&&B.delete(Mt)}),B.size===0){z(M);return}setTimeout(_t,10)}xe.get("KHR_parallel_shader_compile")!==null?_t():setTimeout(_t,10)})};let Pd=null;function uE(M){Pd&&Pd(M)}function v_(){Za.stop()}function y_(){Za.start()}let Za=new z1;Za.setAnimationLoop(uE),typeof self!="undefined"&&Za.setContext(self),this.setAnimationLoop=function(M){Pd=M,lt.setAnimationLoop(M),M===null?Za.stop():Za.start()},lt.addEventListener("sessionstart",v_),lt.addEventListener("sessionend",y_),this.render=function(M,O){if(O!==void 0&&O.isCamera!==!0){Bt("WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(U===!0)return;P!==null&&P.renderStart(M,O);let q=lt.enabled===!0&&lt.isPresenting===!0,B=R!==null&&(it===null||q)&&R.begin(C,it);if(M.matrixWorldAutoUpdate===!0&&M.updateMatrixWorld(),O.parent===null&&O.matrixWorldAutoUpdate===!0&&O.updateMatrixWorld(),lt.enabled===!0&&lt.isPresenting===!0&&(R===null||R.isCompositing()===!1)&&(lt.cameraAutoUpdate===!0&&lt.updateCamera(O),O=lt.getCamera()),M.isScene===!0&&M.onBeforeRender(C,M,O,it),A=W.get(M,E.length),A.init(O),A.state.textureUnits=Ot.getTextureUnits(),E.push(A),we.multiplyMatrices(O.projectionMatrix,O.matrixWorldInverse),O.isArrayCamera?Te.setFromArrayCamera(O):Gt.setFromProjectionMatrix(we,Ni,O.reversedDepth),fn=this.localClippingEnabled,Ae=J.init(this.clippingPlanes,fn),T=ut.get(M,_.length),T.init(),_.push(T),this.info.render.frame++,lt.enabled===!0&&lt.isPresenting===!0){let Mt=C.xr.getDepthSensingMesh();Mt!==null&&Fd(Mt,O,-1/0,C.sortObjects)}Fd(M,O,0,C.sortObjects),T.finish(),P!==null&&P.updateLights(A.state.lightsArray),C.sortObjects===!0&&T.sort(Ut,ye),bn=lt.enabled===!1||lt.isPresenting===!1||lt.hasDepthSensing()===!1,bn&&D.addToRenderList(T,M),this.info.autoReset===!0&&this.info.reset(),Ae===!0&&J.beginShadows();let z=A.state.shadowsArray;if(at.render(z,M,O),Ae===!0&&J.endShadows(),(B&&R.hasRenderPass())===!1){let Mt=T.opaque,mt=T.transmissive;if(A.setupLights(),O.isArrayCamera){let xt=O.cameras;if(mt.length>0)for(let At=0,Xt=xt.length;At<Xt;At++){let ee=xt[At];S_(Mt,mt,M,ee)}bn&&D.render(M);for(let At=0,Xt=xt.length;At<Xt;At++){let ee=xt[At];x_(T,M,ee,ee.viewport)}}else mt.length>0&&S_(Mt,mt,M,O),bn&&D.render(M),x_(T,M,O)}it!==null&&X===0&&(Ot.updateMultisampleRenderTarget(it),Ot.updateRenderTargetMipmap(it)),B&&R.end(C),M.isScene===!0&&M.onAfterRender(C,M,O),ft.resetDefaultState(),K=-1,nt=null,E.pop(),E.length>0?(A=E[E.length-1],Ot.setTextureUnits(A.state.textureUnits),Ae===!0&&J.setGlobalState(C.clippingPlanes,A.state.camera)):A=null,_.pop(),_.length>0?T=_[_.length-1]:T=null,P!==null&&P.renderEnd()};function Fd(M,O,q,B){if(M.visible===!1)return;if(M.layers.test(O.layers)){if(M.isGroup)q=M.renderOrder;else if(M.isLOD)M.autoUpdate===!0&&M.update(O);else if(M.isLight)A.pushLight(M),M.castShadow&&A.pushShadow(M);else if(M.isSprite){let Mt=O.isArrayCamera?Te:Gt;if(!M.frustumCulled||M.intersectsFrustum(Mt)){B&&Ie.setFromMatrixPosition(M.matrixWorld).applyMatrix4(we);let mt=st.update(M),xt=M.material;xt.visible&&T.push(M,mt,xt,q,Ie.z,null,O)}}else if(M.isMesh||M.isLine||M.isPoints){let Mt=O.isArrayCamera?Te:Gt;if(!M.frustumCulled||M.intersectsFrustum(Mt)){let mt=st.update(M),xt=M.material;if(B&&(M.boundingSphere!==void 0?(M.boundingSphere===null&&M.computeBoundingSphere(),Ie.copy(M.boundingSphere.center)):(mt.boundingSphere===null&&mt.computeBoundingSphere(),Ie.copy(mt.boundingSphere.center)),Ie.applyMatrix4(M.matrixWorld).applyMatrix4(we)),Array.isArray(xt)){let At=mt.groups;for(let Xt=0,ee=At.length;Xt<ee;Xt++){let Et=At[Xt],ne=xt[Et.materialIndex];ne&&ne.visible&&T.push(M,mt,ne,q,Ie.z,Et,O)}}else xt.visible&&T.push(M,mt,xt,q,Ie.z,null,O)}}}let _t=M.children;for(let Mt=0,mt=_t.length;Mt<mt;Mt++)Fd(_t[Mt],O,q,B)}function x_(M,O,q,B){let{opaque:z,transmissive:_t,transparent:Mt}=M;A.setupLightsView(q),Ae===!0&&J.setGlobalState(C.clippingPlanes,q),B&&gt.viewport($.copy(B)),z.length>0&&tu(z,O,q),_t.length>0&&tu(_t,O,q),Mt.length>0&&tu(Mt,O,q),gt.buffers.depth.setTest(!0),gt.buffers.depth.setMask(!0),gt.buffers.color.setMask(!0),gt.setPolygonOffset(!1)}function S_(M,O,q,B){if((q.isScene===!0?q.overrideMaterial:null)!==null)return;if(A.state.transmissionRenderTarget[B.id]===void 0){let Et=xe.has("EXT_color_buffer_half_float")||xe.has("EXT_color_buffer_float");A.state.transmissionRenderTarget[B.id]=new gi(1,1,{generateMipmaps:!0,type:Et?qi:ti,minFilter:Ks,samples:Math.max(4,Se.samples),stencilBuffer:a,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:se.workingColorSpace})}let _t=A.state.transmissionRenderTarget[B.id],Mt=B.viewport||$;_t.setSize(Mt.z*C.transmissionResolutionScale,Mt.w*C.transmissionResolutionScale);let mt=C.getRenderTarget(),xt=C.getActiveCubeFace(),At=C.getActiveMipmapLevel();C.setRenderTarget(_t),C.getClearColor(Q),dt=C.getClearAlpha(),dt<1&&C.setClearColor(16777215,.5),C.clear(),bn&&D.render(q);let Xt=C.toneMapping;C.toneMapping=vs;let ee=B.viewport;if(B.viewport!==void 0&&(B.viewport=void 0),A.setupLightsView(B),Ae===!0&&J.setGlobalState(C.clippingPlanes,B),tu(M,q,B),Ot.updateMultisampleRenderTarget(_t),Ot.updateRenderTargetMipmap(_t),xe.has("WEBGL_multisampled_render_to_texture")===!1){let Et=!1;for(let ne=0,qe=O.length;ne<qe;ne++){let Ce=O[ne],{object:be,geometry:Mn,material:Tt,group:In}=Ce;if(Tt.side===_s&&be.layers.test(B.layers)){let ce=Tt.side;Tt.side=Wn,Tt.needsUpdate=!0,b_(be,q,B,Mn,Tt,In),Tt.side=ce,Tt.needsUpdate=!0,Et=!0}}Et===!0&&(Ot.updateMultisampleRenderTarget(_t),Ot.updateRenderTargetMipmap(_t))}C.setRenderTarget(mt,xt,At),C.setClearColor(Q,dt),ee!==void 0&&(B.viewport=ee),C.toneMapping=Xt}function tu(M,O,q){let B=O.isScene===!0?O.overrideMaterial:null;for(let z=0,_t=M.length;z<_t;z++){let Mt=M[z],{object:mt,geometry:xt,group:At}=Mt,Xt=Mt.material;Xt.allowOverride===!0&&B!==null&&(Xt=B),mt.layers.test(q.layers)&&b_(mt,O,q,xt,Xt,At)}}function b_(M,O,q,B,z,_t){P!==null&&z.isNodeMaterial&&P.setObject(M,z),M.onBeforeRender(C,O,q,B,z,_t),M.modelViewMatrix.multiplyMatrices(q.matrixWorldInverse,M.matrixWorld),M.normalMatrix.getNormalMatrix(M.modelViewMatrix),z.onBeforeRender(C,O,q,B,M,_t),z.transparent===!0&&z.side===_s&&z.forceSinglePass===!1?(z.side=Wn,z.needsUpdate=!0,C.renderBufferDirect(q,O,B,z,M,_t),z.side=qa,z.needsUpdate=!0,C.renderBufferDirect(q,O,B,z,M,_t),z.side=_s):C.renderBufferDirect(q,O,B,z,M,_t),M.onAfterRender(C,O,q,B,z,_t)}function M_(M){let O=0;for(let q of M)q.texture!==null&&O++;return O}function dl(M,O,q){O.isScene!==!0&&(O=Un);let B=Dt.get(M),z=A.state.lights,_t=A.state.shadowsArray,Mt=z.state.version,mt=tt.getParameters(M,z.state,_t,O,q,A.state.lightProbeGridArray),xt=tt.getProgramCacheKey(mt),At=B.programs;B.environment=M.isMeshStandardMaterial||M.isMeshLambertMaterial||M.isMeshPhongMaterial?O.environment:null,B.fog=O.fog;let Xt=M.isMeshStandardMaterial||M.isMeshLambertMaterial&&!M.envMap||M.isMeshPhongMaterial&&!M.envMap;B.envMap=w.get(M.envMap||B.environment,Xt),B.envMapRotation=B.environment!==null&&M.envMap===null?O.environmentRotation:M.envMapRotation,At===void 0&&(M.addEventListener("dispose",pe),At=new Map,B.programs=At,B.programVariants=new Map);let ee=At.get(xt);if(ee!==void 0){if(B.currentProgram===ee&&B.lightsStateVersion===Mt)return T_(M,mt),ee}else mt.uniforms=tt.getUniforms(M),P!==null&&M.isNodeMaterial&&P.build(M,q,mt),M.onBeforeCompile(mt,C),ee=tt.acquireProgram(mt,xt),At.set(xt,ee),B.uniforms=mt.uniforms;let Et=B.uniforms;return(!M.isShaderMaterial&&!M.isRawShaderMaterial||M.clipping===!0)&&(Et.clippingPlanes=J.uniform),T_(M,mt),B.needsLights=pE(M),B.lightsStateVersion=Mt,B.needsLights&&(Et.ambientLightColor.value=z.state.ambient,Et.lightProbe.value=z.state.probe,Et.sunLights.value=z.state.sun,Et.sunLightShadows.value=z.state.sunShadow,Et.directionalLights.value=z.state.directional,Et.directionalLightShadows.value=z.state.directionalShadow,Et.spotLights.value=z.state.spot,Et.spotLightShadows.value=z.state.spotShadow,Et.rectAreaLights.value=z.state.rectArea,Et.ltc_1.value=z.state.rectAreaLTC1,Et.ltc_2.value=z.state.rectAreaLTC2,Et.pointLights.value=z.state.point,Et.pointLightShadows.value=z.state.pointShadow,Et.hemisphereLights.value=z.state.hemi,Et.sunShadowMatrix.value=z.state.sunShadowMatrix,Et.sunShadowCascade.value=z.state.sunShadowCascade,Et.directionalShadowMatrix.value=z.state.directionalShadowMatrix,Et.spotLightMatrix.value=z.state.spotLightMatrix,Et.spotLightMap.value=z.state.spotLightMap,Et.pointShadowMatrix.value=z.state.pointShadowMatrix),B.numLightProbeGrids=M_(A.state.lightProbeGridArray),B.currentProgram=ee,B.uniformsList=null,ee}function hE(M,O,q,B,z){let _t=Dt.get(M),Mt=_t.currentProgram.id+","+B+","+z,mt=_t.programVariants.get(Mt);return mt===void 0?(mt=dl(M,O,q),_t.programVariants.set(Mt,mt)):(_t.currentProgram=mt,_t.uniformsList=null,_t.outputColorSpace=B,_t.toneMapping=z),mt}function E_(M){if(M.uniformsList===null){let O=M.currentProgram.getUniforms();M.uniformsList=ul.seqWithValue(O.seq,M.uniforms)}return M.uniformsList}function T_(M,O){let q=Dt.get(M);q.outputColorSpace=O.outputColorSpace,q.batching=O.batching,q.batchingColor=O.batchingColor,q.instancing=O.instancing,q.instancingColor=O.instancingColor,q.instancingMorph=O.instancingMorph,q.skinning=O.skinning,q.morphTargets=O.morphTargets,q.morphNormals=O.morphNormals,q.morphColors=O.morphColors,q.morphTargetsCount=O.morphTargetsCount,q.numClippingPlanes=O.numClippingPlanes,q.numIntersection=O.numClipIntersection,q.vertexAlphas=O.vertexAlphas,q.vertexTangents=O.vertexTangents,q.toneMapping=O.toneMapping}function fE(M,O,q,B,z){O.isScene!==!0&&(O=Un),Ot.resetTextureUnits();let _t=O.fog,Mt=B.isMeshStandardMaterial||B.isMeshLambertMaterial||B.isMeshPhongMaterial?O.environment:null,mt=it===null?C.outputColorSpace:it.isXRRenderTarget===!0?it.texture.colorSpace:se.workingColorSpace,xt=B.isMeshStandardMaterial||B.isMeshLambertMaterial&&!B.envMap||B.isMeshPhongMaterial&&!B.envMap,At=w.get(B.envMap||Mt,xt),Xt=B.vertexColors===!0&&!!q.attributes.color&&q.attributes.color.itemSize===4,ee=!!q.attributes.tangent&&(!!B.normalMap||B.anisotropy>0),Et=!!q.morphAttributes.position,ne=!!q.morphAttributes.normal,qe=!!q.morphAttributes.color,Ce=vs;B.toneMapped&&(it===null||it.isXRRenderTarget===!0)&&(Ce=C.toneMapping);let be=q.morphAttributes.position||q.morphAttributes.normal||q.morphAttributes.color,Mn=be!==void 0?be.length:0,Tt=Dt.get(B),In=A.state.lights;if(Ae===!0&&(fn===!0||M!==nt)){let He=M===nt&&B.id===K;J.setState(B,M,He)}let ce=!1,Ka=!1;B.version===Tt.__version?Tt.needsLights&&Tt.lightsStateVersion!==In.state.version||z.isBatchedMesh&&Tt.batching===!1||!z.isBatchedMesh&&Tt.batching===!0||z.isBatchedMesh&&Tt.batchingColor===!0&&z._colorsTexture===null||z.isBatchedMesh&&Tt.batchingColor===!1&&z._colorsTexture!==null||z.isInstancedMesh&&Tt.instancing===!1||!z.isInstancedMesh&&Tt.instancing===!0||z.isSkinnedMesh&&Tt.skinning===!1||!z.isSkinnedMesh&&Tt.skinning===!0||z.isInstancedMesh&&Tt.instancingColor===!0&&z.instanceColor===null||z.isInstancedMesh&&Tt.instancingColor===!1&&z.instanceColor!==null||z.isInstancedMesh&&Tt.instancingMorph===!0&&z.morphTexture===null||z.isInstancedMesh&&Tt.instancingMorph===!1&&z.morphTexture!==null||Tt.envMap!==At||B.fog===!0&&Tt.fog!==_t||Tt.numClippingPlanes!==void 0&&(Tt.numClippingPlanes!==J.numPlanes||Tt.numIntersection!==J.numIntersection)||Tt.vertexAlphas!==Xt||Tt.vertexTangents!==ee||Tt.morphTargets!==Et||Tt.morphNormals!==ne||Tt.morphColors!==qe||Tt.morphTargetsCount!==Mn||Tt.numLightProbeGrids!==M_(A.state.lightProbeGridArray)?ce=!0:(Tt.outputColorSpace!==mt||Tt.toneMapping!==Ce)&&(Ka=!0):(ce=!0,Tt.__version=B.version);let En=Tt.currentProgram;(ce===!0||Ka===!0)&&(En=Ka===!0?hE(B,O,z,mt,Ce):dl(B,O,z),P&&B.isNodeMaterial&&P.onUpdateProgram(B,En,Tt));let eu=!1,$s=!1,Ja=!1,re=En.getUniforms(),pn=Tt.uniforms;if(gt.useProgram(En.program)&&(eu=!0,$s=!0,Ja=!0),B.id!==K&&(K=B.id,$s=!0),eu||nt!==M){gt.buffers.depth.getReversed()&&M.reversedDepth!==!0&&(M._reversedDepth=!0,M.updateProjectionMatrix()),re.setValue(I,"projectionMatrix",M.projectionMatrix),re.setValue(I,"viewMatrix",M.matrixWorldInverse);let an=re.map.cameraPosition;an!==void 0&&an.setValue(I,qn.setFromMatrixPosition(M.matrixWorld)),Se.logarithmicDepthBuffer&&re.setValue(I,"logDepthBufFC",2/(Math.log(M.far+1)/Math.LN2)),(B.isMeshPhongMaterial||B.isMeshToonMaterial||B.isMeshLambertMaterial||B.isMeshBasicMaterial||B.isMeshStandardMaterial||B.isShaderMaterial)&&re.setValue(I,"isOrthographic",M.isOrthographicCamera===!0),nt!==M&&(nt=M,$s=!0,Ja=!0)}if(Tt.needsLights&&(In.state.sunShadowMap.length>0&&re.setValue(I,"sunShadowMap",In.state.sunShadowMap,Ot),In.state.directionalShadowMap.length>0&&re.setValue(I,"directionalShadowMap",In.state.directionalShadowMap,Ot),In.state.spotShadowMap.length>0&&re.setValue(I,"spotShadowMap",In.state.spotShadowMap,Ot),In.state.pointShadowMap.length>0&&re.setValue(I,"pointShadowMap",In.state.pointShadowMap,Ot)),z.isSkinnedMesh){re.setOptional(I,z,"bindMatrix"),re.setOptional(I,z,"bindMatrixInverse");let He=z.skeleton;He&&(He.boneTexture===null&&He.computeBoneTexture(),re.setValue(I,"boneTexture",He.boneTexture,Ot))}z.isBatchedMesh&&(re.setOptional(I,z,"batchingTexture"),re.setValue(I,"batchingTexture",z._matricesTexture,Ot),re.setOptional(I,z,"batchingIdTexture"),re.setValue(I,"batchingIdTexture",z._indirectTexture,Ot),re.setOptional(I,z,"batchingColorTexture"),z._colorsTexture!==null&&re.setValue(I,"batchingColorTexture",z._colorsTexture,Ot));let Li=q.morphAttributes;if((Li.position!==void 0||Li.normal!==void 0||Li.color!==void 0)&&j.update(z,q,En),($s||Tt.receiveShadow!==z.receiveShadow)&&(Tt.receiveShadow=z.receiveShadow,re.setValue(I,"receiveShadow",z.receiveShadow)),(B.isMeshStandardMaterial||B.isMeshLambertMaterial||B.isMeshPhongMaterial)&&B.envMap===null&&O.environment!==null&&(pn.envMapIntensity.value=O.environmentIntensity),pn.dfgLUT!==void 0&&(pn.dfgLUT.value=xD()),$s){if(re.setValue(I,"toneMappingExposure",C.toneMappingExposure),Tt.needsLights&&dE(pn,Ja),_t&&B.fog===!0&&ot.refreshFogUniforms(pn,_t),ot.refreshMaterialUniforms(pn,B,pt,Ct,A.state.transmissionRenderTarget[M.id]),Tt.needsLights&&Tt.numLightProbeGrids>0){let He=x,an=0;for(let Ss of A.state.lightProbeGridArray)Ss.texture!==null&&(He.textures[an]=Ss.texture,He.min[an]=Ss.boundingBox.min,He.max[an]=Ss.boundingBox.max,He.resolution[an]=Ss.resolution,an++);for(let Ss in He)He[Ss].length=an;pn.probesSH.value=He.textures,pn.probesMin.value=He.min,pn.probesMax.value=He.max,pn.probesResolution.value=He.resolution}ul.upload(I,E_(Tt),pn,Ot)}if(B.isShaderMaterial&&B.uniformsNeedUpdate===!0&&(ul.upload(I,E_(Tt),pn,Ot),B.uniformsNeedUpdate=!1),B.isSpriteMaterial&&re.setValue(I,"center",z.center),re.setValue(I,"modelViewMatrix",z.modelViewMatrix),re.setValue(I,"normalMatrix",z.normalMatrix),re.setValue(I,"modelMatrix",z.matrixWorld),B.uniformsGroups!==void 0){let He=B.uniformsGroups;for(let an=0,Ss=He.length;an<Ss;an++){let w_=He[an];wt.update(w_,En),wt.bind(w_,En)}}return En}function dE(M,O){M.ambientLightColor.needsUpdate=O,M.lightProbe.needsUpdate=O,M.sunLights.needsUpdate=O,M.sunLightShadows.needsUpdate=O,M.directionalLights.needsUpdate=O,M.directionalLightShadows.needsUpdate=O,M.pointLights.needsUpdate=O,M.pointLightShadows.needsUpdate=O,M.spotLights.needsUpdate=O,M.spotLightShadows.needsUpdate=O,M.rectAreaLights.needsUpdate=O,M.hemisphereLights.needsUpdate=O}function pE(M){return M.isMeshLambertMaterial||M.isMeshToonMaterial||M.isMeshPhongMaterial||M.isMeshStandardMaterial||M.isShadowMaterial||M.isShaderMaterial&&M.lights===!0}this.getActiveCubeFace=function(){return Y},this.getActiveMipmapLevel=function(){return X},this.getRenderTarget=function(){return it},this.setRenderTargetTextures=function(M,O,q){let B=Dt.get(M);B.__autoAllocateDepthBuffer=M.resolveDepthBuffer===!1,B.__autoAllocateDepthBuffer===!1&&(B.__useRenderToTexture=!1),Dt.get(M.texture).__webglTexture=O,Dt.get(M.depthTexture).__webglTexture=B.__autoAllocateDepthBuffer?void 0:q,B.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(M,O){let q=Dt.get(M);q.__webglFramebuffer=O,q.__useDefaultFramebuffer=O===void 0},this.setRenderTarget=function(M,O=0,q=0){it=M,Y=O,X=q;let B=null,z=!1,_t=!1;if(M){let mt=Dt.get(M);if(mt.__useDefaultFramebuffer!==void 0){gt.bindFramebuffer(I.FRAMEBUFFER,mt.__webglFramebuffer),$.copy(M.viewport),bt.copy(M.scissor),Lt=M.scissorTest,gt.viewport($),gt.scissor(bt),gt.setScissorTest(Lt),K=-1;return}else if(mt.__webglFramebuffer===void 0)Ot.setupRenderTarget(M);else if(mt.__hasExternalTextures)Ot.rebindTextures(M,Dt.get(M.texture).__webglTexture,Dt.get(M.depthTexture).__webglTexture);else if(M.depthBuffer){let Xt=M.depthTexture;if(mt.__boundDepthTexture!==Xt){if(Xt!==null&&Dt.has(Xt)&&(M.width!==Xt.image.width||M.height!==Xt.image.height))throw new Error("THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.");Ot.setupDepthRenderbuffer(M)}}let xt=M.texture;(xt.isData3DTexture||xt.isDataArrayTexture||xt.isCompressedArrayTexture)&&(_t=!0);let At=Dt.get(M).__webglFramebuffer;M.isWebGLCubeRenderTarget?(Array.isArray(At[O])?B=At[O][q]:B=At[O],z=!0):M.samples>0&&Ot.useMultisampledRTT(M)===!1?B=Dt.get(M).__webglMultisampledFramebuffer:Array.isArray(At)?B=At[q]:B=At,$.copy(M.viewport),bt.copy(M.scissor),Lt=M.scissorTest}else $.copy(rt).multiplyScalar(pt).floor(),bt.copy(Nt).multiplyScalar(pt).floor(),Lt=It;if(q!==0&&(B=k),gt.bindFramebuffer(I.FRAMEBUFFER,B)&&gt.drawBuffers(M,B),gt.viewport($),gt.scissor(bt),gt.setScissorTest(Lt),z){let mt=Dt.get(M.texture);I.framebufferTexture2D(I.FRAMEBUFFER,I.COLOR_ATTACHMENT0,I.TEXTURE_CUBE_MAP_POSITIVE_X+O,mt.__webglTexture,q)}else if(_t){let mt=O;for(let xt=0;xt<M.textures.length;xt++){let At=Dt.get(M.textures[xt]);I.framebufferTextureLayer(I.FRAMEBUFFER,I.COLOR_ATTACHMENT0+xt,At.__webglTexture,q,mt)}}else if(M!==null&&q!==0){let mt=Dt.get(M.texture);I.framebufferTexture2D(I.FRAMEBUFFER,I.COLOR_ATTACHMENT0,I.TEXTURE_2D,mt.__webglTexture,q)}K=-1};function A_(M){let O=Dt.get(M);return(O.__readFormat!==M.format||O.__readType!==M.type)&&(O.__readFormat=M.format,O.__readType=M.type,O.__formatReadable=Se.textureFormatReadable(M.format),O.__typeReadable=Se.textureTypeReadable(M.type)),O}this.readRenderTargetPixels=function(M,O,q,B,z,_t,Mt,mt=0){if(!(M&&M.isWebGLRenderTarget)){Bt("WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let xt=Dt.get(M).__webglFramebuffer;if(M.isWebGLCubeRenderTarget&&Mt!==void 0&&(xt=xt[Mt],Array.isArray(xt)&&(xt=xt[0])),xt){gt.bindFramebuffer(I.FRAMEBUFFER,xt);try{let At=M.textures[mt],Xt=At.format,ee=At.type;M.textures.length>1&&I.readBuffer(I.COLOR_ATTACHMENT0+mt);let Et=A_(At);if(Et.__formatReadable===!1){Bt("WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(Et.__typeReadable===!1){Bt("WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}O>=0&&O<=M.width-B&&q>=0&&q<=M.height-z&&I.readPixels(O,q,B,z,ct.convert(Xt),ct.convert(ee),_t)}finally{let At=it!==null?Dt.get(it).__webglFramebuffer:null;gt.bindFramebuffer(I.FRAMEBUFFER,At)}}},this.readRenderTargetPixelsAsync=async function(M,O,q,B,z,_t,Mt,mt=0){if(!(M&&M.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let xt=Dt.get(M).__webglFramebuffer;if(M.isWebGLCubeRenderTarget&&Mt!==void 0&&(xt=xt[Mt],Array.isArray(xt)&&(xt=xt[0])),xt)if(O>=0&&O<=M.width-B&&q>=0&&q<=M.height-z){gt.bindFramebuffer(I.FRAMEBUFFER,xt);let At=M.textures[mt],Xt=At.format,ee=At.type;M.textures.length>1&&I.readBuffer(I.COLOR_ATTACHMENT0+mt);let Et=A_(At);if(Et.__formatReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(Et.__typeReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");let ne=I.createBuffer();I.bindBuffer(I.PIXEL_PACK_BUFFER,ne),I.bufferData(I.PIXEL_PACK_BUFFER,_t.byteLength,I.STREAM_READ),I.readPixels(O,q,B,z,ct.convert(Xt),ct.convert(ee),0),I.bindBuffer(I.PIXEL_PACK_BUFFER,null);let qe=it!==null?Dt.get(it).__webglFramebuffer:null;gt.bindFramebuffer(I.FRAMEBUFFER,qe);let Ce=I.fenceSync(I.SYNC_GPU_COMMANDS_COMPLETE,0);return I.flush(),await h1(I,Ce,4),I.bindBuffer(I.PIXEL_PACK_BUFFER,ne),I.getBufferSubData(I.PIXEL_PACK_BUFFER,0,_t),I.bindBuffer(I.PIXEL_PACK_BUFFER,null),I.deleteBuffer(ne),I.deleteSync(Ce),_t}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(M,O=null,q=0){let B=Math.pow(2,-q),z=Math.floor(M.image.width*B),_t=Math.floor(M.image.height*B),Mt=O!==null?O.x:0,mt=O!==null?O.y:0;Ot.setTexture2D(M,0),I.copyTexSubImage2D(I.TEXTURE_2D,q,0,0,Mt,mt,z,_t),gt.unbindTexture()},this.copyTextureToTexture=function(M,O,q=null,B=null,z=0,_t=0){let Mt,mt,xt,At,Xt,ee,Et,ne,qe,Ce=M.isCompressedTexture?M.mipmaps[_t]:M.image;if(q!==null)Mt=q.max.x-q.min.x,mt=q.max.y-q.min.y,xt=q.isBox3?q.max.z-q.min.z:1,At=q.min.x,Xt=q.min.y,ee=q.isBox3?q.min.z:0;else{let re=Math.pow(2,-z);Mt=Math.floor(Ce.width*re),mt=Math.floor(Ce.height*re),M.isDataArrayTexture?xt=Ce.depth:M.isData3DTexture?xt=Math.floor(Ce.depth*re):xt=1,At=0,Xt=0,ee=0}B!==null?(Et=B.x,ne=B.y,qe=B.z):(Et=0,ne=0,qe=0);let be=ct.convert(O.format),Mn=ct.convert(O.type),Tt;O.isData3DTexture?(Ot.setTexture3D(O,0),Tt=I.TEXTURE_3D):O.isDataArrayTexture||O.isCompressedArrayTexture?(Ot.setTexture2DArray(O,0),Tt=I.TEXTURE_2D_ARRAY):(Ot.setTexture2D(O,0),Tt=I.TEXTURE_2D),gt.activeTexture(I.TEXTURE0),gt.pixelStorei(I.UNPACK_FLIP_Y_WEBGL,O.flipY),gt.pixelStorei(I.UNPACK_PREMULTIPLY_ALPHA_WEBGL,O.premultiplyAlpha),gt.pixelStorei(I.UNPACK_ALIGNMENT,O.unpackAlignment);let In=gt.getParameter(I.UNPACK_ROW_LENGTH),ce=gt.getParameter(I.UNPACK_IMAGE_HEIGHT),Ka=gt.getParameter(I.UNPACK_SKIP_PIXELS),En=gt.getParameter(I.UNPACK_SKIP_ROWS),eu=gt.getParameter(I.UNPACK_SKIP_IMAGES);gt.pixelStorei(I.UNPACK_ROW_LENGTH,Ce.width),gt.pixelStorei(I.UNPACK_IMAGE_HEIGHT,Ce.height),gt.pixelStorei(I.UNPACK_SKIP_PIXELS,At),gt.pixelStorei(I.UNPACK_SKIP_ROWS,Xt),gt.pixelStorei(I.UNPACK_SKIP_IMAGES,ee);let $s=M.isDataArrayTexture||M.isData3DTexture,Ja=O.isDataArrayTexture||O.isData3DTexture;if(M.isDepthTexture){let re=Dt.get(M),pn=Dt.get(O),Li=Dt.get(re.__renderTarget),He=Dt.get(pn.__renderTarget);gt.bindFramebuffer(I.READ_FRAMEBUFFER,Li.__webglFramebuffer),gt.bindFramebuffer(I.DRAW_FRAMEBUFFER,He.__webglFramebuffer);for(let an=0;an<xt;an++)$s&&(I.framebufferTextureLayer(I.READ_FRAMEBUFFER,I.COLOR_ATTACHMENT0,Dt.get(M).__webglTexture,z,ee+an),I.framebufferTextureLayer(I.DRAW_FRAMEBUFFER,I.COLOR_ATTACHMENT0,Dt.get(O).__webglTexture,_t,qe+an)),I.blitFramebuffer(At,Xt,At+Mt,Xt+mt,Et,ne,Et+Mt,ne+mt,I.DEPTH_BUFFER_BIT,I.NEAREST);gt.bindFramebuffer(I.READ_FRAMEBUFFER,null),gt.bindFramebuffer(I.DRAW_FRAMEBUFFER,null)}else if(z!==0||M.isRenderTargetTexture||Dt.has(M)){let re=Dt.get(M),pn=Dt.get(O);gt.bindFramebuffer(I.READ_FRAMEBUFFER,L),gt.bindFramebuffer(I.DRAW_FRAMEBUFFER,H);for(let Li=0;Li<xt;Li++)$s?I.framebufferTextureLayer(I.READ_FRAMEBUFFER,I.COLOR_ATTACHMENT0,re.__webglTexture,z,ee+Li):I.framebufferTexture2D(I.READ_FRAMEBUFFER,I.COLOR_ATTACHMENT0,I.TEXTURE_2D,re.__webglTexture,z),Ja?I.framebufferTextureLayer(I.DRAW_FRAMEBUFFER,I.COLOR_ATTACHMENT0,pn.__webglTexture,_t,qe+Li):I.framebufferTexture2D(I.DRAW_FRAMEBUFFER,I.COLOR_ATTACHMENT0,I.TEXTURE_2D,pn.__webglTexture,_t),z!==0?I.blitFramebuffer(At,Xt,At+Mt,Xt+mt,Et,ne,Et+Mt,ne+mt,I.COLOR_BUFFER_BIT,I.NEAREST):Ja?I.copyTexSubImage3D(Tt,_t,Et,ne,qe+Li,At,Xt,Mt,mt):I.copyTexSubImage2D(Tt,_t,Et,ne,At,Xt,Mt,mt);gt.bindFramebuffer(I.READ_FRAMEBUFFER,null),gt.bindFramebuffer(I.DRAW_FRAMEBUFFER,null)}else Ja?M.isDataTexture||M.isData3DTexture?I.texSubImage3D(Tt,_t,Et,ne,qe,Mt,mt,xt,be,Mn,Ce.data):O.isCompressedArrayTexture?I.compressedTexSubImage3D(Tt,_t,Et,ne,qe,Mt,mt,xt,be,Ce.data):I.texSubImage3D(Tt,_t,Et,ne,qe,Mt,mt,xt,be,Mn,Ce):M.isDataTexture?I.texSubImage2D(I.TEXTURE_2D,_t,Et,ne,Mt,mt,be,Mn,Ce.data):M.isCompressedTexture?I.compressedTexSubImage2D(I.TEXTURE_2D,_t,Et,ne,Ce.width,Ce.height,be,Ce.data):I.texSubImage2D(I.TEXTURE_2D,_t,Et,ne,Mt,mt,be,Mn,Ce);gt.pixelStorei(I.UNPACK_ROW_LENGTH,In),gt.pixelStorei(I.UNPACK_IMAGE_HEIGHT,ce),gt.pixelStorei(I.UNPACK_SKIP_PIXELS,Ka),gt.pixelStorei(I.UNPACK_SKIP_ROWS,En),gt.pixelStorei(I.UNPACK_SKIP_IMAGES,eu),_t===0&&O.generateMipmaps===!0&&O.mipmapsAutoUpdate===!0&&I.generateMipmap(Tt),gt.unbindTexture()},this.initRenderTarget=function(M){Dt.get(M).__webglFramebuffer===void 0&&Ot.setupRenderTarget(M)},this.initTexture=function(M){M.isCubeTexture?Ot.setTextureCube(M,0):M.isData3DTexture?Ot.setTexture3D(M,0):M.isDataArrayTexture||M.isCompressedArrayTexture?Ot.setTexture2DArray(M,0):Ot.setTexture2D(M,0),gt.unbindTexture()},this.resetState=function(){Y=0,X=0,it=null,gt.reset(),ft.reset()},typeof __THREE_DEVTOOLS__!="undefined"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return Ni}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(t){this._outputColorSpace=t;let n=this.getContext();n.drawingBufferColorSpace=se._getDrawingBufferColorSpace(t),n.unpackColorSpace=se._getUnpackColorSpace()}}});function bD(){let e=document.createElement("canvas");e.width=512,e.height=280;let t=e.getContext("2d");t&&(t.fillStyle="#FFFFFF",t.fillRect(0,0,512,280),t.fillStyle="#F1F5F9",t.fillRect(16,16,480,248),t.fillStyle="#1E293B",t.font="bold 20px sans-serif",t.fillText("LIVE WORKPLACE SIMULATION",34,52),[{h:110,col:"#6366F1"},{h:150,col:"#3B82F6"},{h:85,col:"#F59E0B"},{h:135,col:"#10B981"},{h:165,col:"#EC4899"}].forEach((s,a)=>{t.fillStyle=s.col,t.fillRect(46+a*54,224-s.h,34,s.h)}),t.strokeStyle="#E2E8F0",t.lineWidth=18,t.beginPath(),t.arc(405,148,52,0,Math.PI*2),t.stroke(),t.strokeStyle="#6366F1",t.beginPath(),t.arc(405,148,52,-Math.PI/2,Math.PI*.9),t.stroke());let n=new nl(e);return n.needsUpdate=!0,n}function MD(){let e=document.createElement("canvas");e.width=512,e.height=512;let t=e.getContext("2d");if(t){t.fillStyle="#F6F8FC",t.fillRect(0,0,512,512),t.strokeStyle="#E6ECF5",t.lineWidth=2;for(let i=0;i<=512;i+=64)t.beginPath(),t.moveTo(i,0),t.lineTo(i,512),t.stroke(),t.beginPath(),t.moveTo(0,i),t.lineTo(512,i),t.stroke()}let n=new nl(e);return n.wrapS=Ar,n.wrapT=Ar,n.repeat.set(3,3),n}function oe(e,t=.55){return new Va({color:e,roughness:t,metalness:.05})}function Q1(e,t,n,i,s=0){let a=new Vn,r=new kt(new tn(e,.1,t),oe("#FFFFFF",.4));r.position.y=.85,r.castShadow=!0,r.receiveShadow=!0,a.add(r);let o=oe("#CBD5E1",.5),l=e/2-.12,c=t/2-.12;for(let[f,p]of[[-l,-c],[l,-c],[-l,c],[l,c]]){let u=new kt(new Dn(.045,.04,.82,12),o);u.position.set(f,.41,p),u.castShadow=!0,a.add(u)}return a.position.set(n,.25,i),a.rotation.y=s,a}function j1(e,t,n,i=0,s="#6366F1"){let a=new Vn,r=new kt(new tn(.95,.56,.05),oe("#E2E8F0",.35));r.position.y=.38,r.castShadow=!0,a.add(r);let o=new kt(new Ga(.86,.47),new Va({color:s,emissive:s,emissiveIntensity:.25,roughness:.25}));o.position.set(0,.38,.028),a.add(o);let l=new kt(new tn(.12,.18,.08),oe("#CBD5E1",.4));l.position.set(0,.09,-.02),a.add(l);let c=new kt(new tn(.32,.03,.2),oe("#CBD5E1",.4));return c.position.set(0,.015,0),a.add(c),a.position.set(e,t,n),a.rotation.y=i,a}function Id(e,t,n=1){let i=new Vn,s=new kt(new Dn(.24,.18,.38,16),oe("#FFFFFF",.45));s.position.y=.19,s.castShadow=!0,i.add(s);let a=new kt(new Dn(.21,.21,.04,16),oe("#78350F",.9));a.position.y=.37,i.add(a);let r=oe("#22C55E",.55),o=oe("#16A34A",.55),l=[[0,.62,0,.26,!1],[-.16,.54,.1,.18,!0],[.18,.56,-.08,.19,!1],[.04,.78,.06,.17,!0]];for(let[c,f,p,u,d]of l){let v=new kt(new ms(u,16,16),d?o:r);v.position.set(c,f,p),v.castShadow=!0,i.add(v)}return i.position.set(e,.25,t),i.scale.setScalar(n),i}function m_(e,t,n=0){let i=new Vn,s=new kt(new tn(.54,.1,.5),oe("#E2E8F0",.6));s.position.y=.5,s.castShadow=!0,i.add(s);let a=new kt(new tn(.52,.52,.1),oe("#CBD5E1",.6));a.position.set(0,.78,-.22),a.castShadow=!0,i.add(a);let r=new kt(new Dn(.05,.05,.45,10),oe("#94A3B8",.4));r.position.y=.24,i.add(r);let o=new kt(new Dn(.28,.28,.05,16),oe("#94A3B8",.4));return o.position.y=.025,i.add(o),i.position.set(e,.25,t),i.rotation.y=n,i}function jc(e,t){let n=Zi[e],i=new Vn;i.userData={agentKey:e};let s=new Va({color:"#94A3B8",emissive:"#94A3B8",emissiveIntensity:.35,roughness:.35}),a=new kt(new il(.55,.04,12,32),s);a.rotation.x=Math.PI/2,a.position.y=.03,i.add(a);let r=new Vn,o=t.seated?.46:0;r.position.y=o;let l=oe("#FDE68A",.55),c=oe(n.color,.52),f=oe(n.hair,.55),p=oe("#334155",.65);if(!t.seated)for(let T of[-.11,.11]){let A=new kt(new Dn(.08,.07,.48,12),p);A.position.set(T,.24,0),A.castShadow=!0,r.add(A)}let u=t.seated?.32:.68,d=new kt(new Dn(.21,.26,.52,18),c);d.position.y=u,d.castShadow=!0,r.add(d);let v=u+.48,S=new kt(new ms(.25,24,24),l);S.position.y=v,S.castShadow=!0,r.add(S);let m=new kt(new ms(.265,20,16,0,Math.PI*2,0,Math.PI*.55),f);m.position.set(0,v+.03,-.02),m.rotation.x=-.25,m.castShadow=!0,r.add(m);let h=new kt(new ms(.11,14,14),f);h.position.set(0,v+.27,-.08),h.castShadow=!0,r.add(h);let g=oe("#0F172A",.2);for(let T of[-.085,.085]){let A=new kt(new ms(.028,10,10),g);A.position.set(T,v+.01,.23),r.add(A)}if(t.glasses){let T=oe("#1E293B",.3);for(let A of[-.085,.085]){let _=new kt(new il(.055,.01,8,16),T);_.position.set(A,v+.01,.245),r.add(_)}}let y=new kt(new Dn(.065,.055,.36,12),c);y.position.set(-.27,u+.04,.12),y.rotation.set(-.7,0,.2),y.castShadow=!0,r.add(y);let x=new kt(new Dn(.065,.055,.36,12),c);return x.position.set(.27,u+.04,.12),x.rotation.set(-.7,0,-.2),x.castShadow=!0,r.add(x),r.traverse(T=>{T.userData.agentKey=e}),i.add(r),i.position.set(t.x,t.y,t.z),i.rotation.y=t.rotY,{root:i,body:r,ring:a,ringMat:s,leftArm:y,rightArm:x,baseY:o}}function $1({selected:e,onSelect:t,states:n,activeSpeakerKey:i,currentEvent:s,session:a,onFocusReply:r,onInspectAgent:o}){let l=(0,Kt.useRef)(null),c=(0,Kt.useRef)(null),f=(0,Kt.useRef)(n),p=(0,Kt.useRef)(e),u=(0,Kt.useRef)(i),d=(0,Kt.useRef)(t);f.current=n,p.current=e,u.current=i,d.current=t;let[v,S]=(0,Kt.useState)(!0),[m,h]=(0,Kt.useState)(null),[g,y]=(0,Kt.useState)(0),x=(0,Kt.useRef)(0);x.current=g;let[T,A]=(0,Kt.useState)({scenario_director:{x:26,y:34,topY:16},manager_agent:{x:46,y:40,topY:22},teammate_agent:{x:64,y:52,topY:34},client_agent:{x:78,y:66,topY:48},evaluator_agent:{x:28,y:70,topY:52}});(0,Kt.useEffect)(()=>{let C=l.current,U=c.current;if(!C||!U)return;let P;try{P=new Ld({canvas:U,antialias:!0,alpha:!0,powerPreference:"high-performance"})}catch{S(!1);return}if(!P.getContext()){S(!1);return}P.setPixelRatio(Math.min(window.devicePixelRatio||1,2)),P.shadowMap.enabled=!0,P.shadowMap.type=Vf,P.toneMapping=zc,P.toneMappingExposure=1.08;let k=new Ac,L=new Ic(16777215,14412542,1.15);k.add(L);let H=new sl(16776171,1.3);H.position.set(10,16,11),H.castShadow=!0,H.shadow.mapSize.set(2048,2048),H.shadow.camera.near=1,H.shadow.camera.far=40;let Y=9;H.shadow.camera.left=-Y,H.shadow.camera.right=Y,H.shadow.camera.top=Y,H.shadow.camera.bottom=-Y,H.shadow.bias=-5e-4,k.add(H);let X=new sl(14739455,.5);X.position.set(-10,9,-8),k.add(X);let it=new wr(-6,6,4,-4,-30,60),K=16,nt=(b,F,st)=>{let tt=Math.max(b/Math.max(F,1),.5),ot=5.25;it.left=-ot*tt,it.right=ot*tt,it.top=ot,it.bottom=-ot,it.updateProjectionMatrix();let ut=Math.PI/4+st;it.position.set(Math.cos(ut)*K,12,Math.sin(ut)*K),it.lookAt(0,1.15,0)},$=new Vn;k.add($);let bt=MD(),Lt=new kt(new tn(10.6,.28,8.6),[oe("#E2E8F0",.6),oe("#E2E8F0",.6),new Va({map:bt,roughness:.78,metalness:.02}),oe("#CBD5E1",.7),oe("#E2E8F0",.6),oe("#E2E8F0",.6)]);Lt.position.y=.11,Lt.receiveShadow=!0,Lt.castShadow=!0,$.add(Lt);let Q=new kt(new tn(10.85,.22,8.85),oe("#DCE3EE",.75));Q.position.y=-.11,Q.receiveShadow=!0,$.add(Q);let dt=new kt(new tn(3.4,2.35,.18),oe("#FFFFFF",.5));dt.position.set(-2.3,1.42,-3.55),dt.castShadow=!0,dt.receiveShadow=!0,$.add(dt);let St=new kt(new tn(2.75,1.5,.1),oe("#1E293B",.35));St.position.set(-2.3,1.55,-3.42),$.add(St);let Ct=new kt(new Ga(2.55,1.32),new el({map:bD()}));Ct.position.set(-2.3,1.55,-3.36),$.add(Ct),$.add(Q1(2.5,1.25,-.3,-1.9,.1)),$.add(j1(-.4,1.15,-1.95,.08,"#6366F1")),$.add(m_(-.3,-1.1,Math.PI)),$.add(Q1(2.5,1.25,1.9,-.5,-.35)),$.add(j1(1.95,1.15,-.58,-.35,"#3B82F6")),$.add(m_(1.7,.25,Math.PI-.35));let pt=new kt(new tn(2.1,.42,.95),oe("#E2E8F0",.72));pt.position.set(3.4,.46,1.65),pt.rotation.y=-.8,pt.castShadow=!0,pt.receiveShadow=!0,$.add(pt);let Ut=new kt(new tn(2.1,.65,.24),oe("#CBD5E1",.72));Ut.position.set(3.68,.75,1.92),Ut.rotation.y=-.8,Ut.castShadow=!0,$.add(Ut);let ye=new kt(new Dn(.5,.5,.35,24),oe("#FFFFFF",.45));ye.position.set(2.2,.42,2.35),ye.castShadow=!0,$.add(ye);let rt=new kt(new Dn(.95,.95,.1,32),oe("#FFFFFF",.42));rt.position.set(-2.55,.96,.7),rt.castShadow=!0,rt.receiveShadow=!0,$.add(rt);let Nt=new kt(new Dn(.12,.22,.72,16),oe("#CBD5E1",.5));Nt.position.set(-2.55,.6,.7),$.add(Nt);let It=new kt(new ms(.11,14,14),oe("#1E293B",.3));It.position.set(-2.55,1.09,.7),$.add(It),$.add(m_(-2.6,1.75,Math.PI)),$.add(Id(-4.35,-3.15,1.15)),$.add(Id(4.2,-2.9,1)),$.add(Id(-4.2,3.25,.95)),$.add(Id(.4,3.3,.9));let Gt={scenario_director:jc("scenario_director",fl.scenario_director),manager_agent:jc("manager_agent",fl.manager_agent),teammate_agent:jc("teammate_agent",fl.teammate_agent),client_agent:jc("client_agent",fl.client_agent),evaluator_agent:jc("evaluator_agent",fl.evaluator_agent)};for(let b of Di)$.add(Gt[b].root);let Te=C.clientWidth||720,Ae=C.clientHeight||400;P.setSize(Te,Ae,!1),nt(Te,Ae,x.current);let fn=new ResizeObserver(()=>{C&&(Te=C.clientWidth||720,Ae=C.clientHeight||400,P.setSize(Te,Ae,!1),nt(Te,Ae,dn))});fn.observe(C);let we=new Fc,qn=new Qt,Ie=null,Un=0,bn=!1,dn=0,I=(b,F)=>{var ut;let st=U.getBoundingClientRect();qn.x=(b-st.left)/st.width*2-1,qn.y=-((F-st.top)/st.height)*2+1,we.setFromCamera(qn,it);let tt=Di.map(W=>Gt[W].root),ot=we.intersectObjects(tt,!0);if(ot.length>0){let W=(ut=ot[0].object.userData)==null?void 0:ut.agentKey;return W!=null?W:null}return null},On=b=>{Ie=b.clientX,Un=x.current,bn=!1},xe=b=>{if(Ie!==null){let st=b.clientX-Ie;Math.abs(st)>4&&(bn=!0);let tt=Math.max(-.55,Math.min(.55,Un+st*.004));y(tt);return}let F=I(b.clientX,b.clientY);h(F)},Se=b=>{if(Ie!==null&&!bn){let F=I(b.clientX,b.clientY);F&&d.current(F)}Ie=null};U.addEventListener("pointerdown",On),window.addEventListener("pointermove",xe),window.addEventListener("pointerup",Se);let gt=0,ze=0,Dt=performance.now(),Ot=new G,w=()=>{var ot,ut;gt=requestAnimationFrame(w);let b=(performance.now()-Dt)*.001;dn+=(x.current-dn)*.12,nt(Te,Ae,dn);let F=f.current,st=p.current,tt=u.current;for(let W=0;W<Di.length;W++){let J=Di[W],at=Gt[J],D=(ut=(ot=F[J])==null?void 0:ot.state)!=null?ut:"not in use",j=st===J,Z=tt===J||D==="waiting for the candidate",ht=D==="generating"||D==="thinking",ct=$c[D];at.ringMat.color.set(ct),at.ringMat.emissive.set(ct),at.ringMat.emissiveIntensity=j||Z?.85:ht?.45+.35*Math.sin(b*4):.25;let ft=j?1.18:Z?1.06+.06*Math.sin(b*3.5):1;at.ring.scale.setScalar(ft);let wt=ht?Math.sin(b*6+W)*.06:Z?Math.sin(b*3.2+W)*.045:Math.sin(b*1.5+W*1.2)*.015;at.body.position.y=at.baseY+wt,at.leftArm.rotation.x=ht?-.7+Math.sin(b*10+W)*.2:-.7,at.rightArm.rotation.x=ht?-.7-Math.sin(b*10+W)*.2:-.7,at.body.rotation.y=Z?Math.sin(b*1.8)*.14:0}if(P.render(k,it),ze++,ze%2===0||ze===1){let W={scenario_director:{x:26,y:34,topY:16},manager_agent:{x:46,y:40,topY:22},teammate_agent:{x:64,y:52,topY:34},client_agent:{x:78,y:66,topY:48},evaluator_agent:{x:28,y:70,topY:52}};for(let J of Di){let at=fl[J];Ot.set(at.x,at.y+.1,at.z).project(it);let D=(Ot.x+1)/2*100,j=(1-Ot.y)/2*100;Ot.set(at.x,at.y+(at.seated?1.6:1.55),at.z).project(it);let Z=(1-Ot.y)/2*100;W[J]={x:Math.max(8,Math.min(92,D)),y:Math.max(12,Math.min(92,j)),topY:Math.max(6,Math.min(78,Z))}}A(W)}};return w(),()=>{cancelAnimationFrame(gt),fn.disconnect(),U.removeEventListener("pointerdown",On),window.removeEventListener("pointermove",xe),window.removeEventListener("pointerup",Se),P.dispose()}},[]);let _=i!=null?i:a?null:"scenario_director",E=_?T[_]:null,R=_?Zi[_]:null;return Kt.default.createElement("div",{ref:l,className:`wo-office-3d ${m?"hovering":""}`,role:"region","aria-label":"Interactive 3D virtual office"},Kt.default.createElement("canvas",{ref:c,className:"wo-3d-canvas"}),Kt.default.createElement("svg",{viewBox:"0 0 1000 560",className:"wo-office-svg","aria-label":"Virtual office agent stations"},!v&&Kt.default.createElement("g",null,Kt.default.createElement("polygon",{points:"180,95 850,95 760,480 90,480",fill:"#F1F5F9",stroke:"#CBD5E1",strokeWidth:"3"}),Kt.default.createElement("rect",{x:"240",y:"34",width:"290",height:"80",rx:"10",fill:"#FFFFFF",stroke:"#E2E8F0",strokeWidth:"2"}),Kt.default.createElement("rect",{x:"260",y:"46",width:"250",height:"56",rx:"6",fill:"#1E293B"})),Di.map(C=>{var Y,X;let U=T[C],P=Zi[C],k=(X=(Y=n[C])==null?void 0:Y.state)!=null?X:"not in use",L=U.x*10,H=(U.y-6)*5.6;return Kt.default.createElement("g",{key:C,className:`wo-avatar clickable${e===C?" sel":""}`,role:"button","aria-label":`${P.label}: ${k}`,tabIndex:0,onClick:()=>t(C),onKeyUp:it=>{(it.key==="Enter"||it.key===" ")&&t(C)}},Kt.default.createElement("circle",{cx:L,cy:H,r:32,fill:v?"transparent":P.color,opacity:v?.01:.85,stroke:e===C?P.color:"transparent",strokeWidth:2}))})),Di.map(C=>{var Y,X;let U=T[C],P=Zi[C],k=(X=(Y=n[C])==null?void 0:Y.state)!=null?X:"not in use";return Kt.default.createElement("button",{key:C,type:"button",className:`wo-3d-pill ${e===C?"sel":""} ${k==="waiting for the candidate"||i===C?"waiting":""}`,style:{left:`${U.x}%`,top:`${U.y}%`},onClick:()=>t(C)},Kt.default.createElement("i",{className:"wo-dot",style:{background:$c[k]}}),Kt.default.createElement("span",{className:"wo-3d-pill-name"},P.short),Kt.default.createElement("span",{className:"wo-3d-pill-tag"},C==="scenario_director"?"DIRECTOR":"AGENT"))}),_&&E&&R&&Kt.default.createElement("div",{className:"wo-speech-bubble",style:{left:`${Math.max(24,Math.min(76,E.x))}%`,top:`${Math.max(24,E.topY-2)}%`}},Kt.default.createElement("div",{className:"wo-sb-head"},Kt.default.createElement("span",{className:"wo-sb-badge"},s?"NEEDS YOU":"LOUNGE"),Kt.default.createElement("strong",null,s?s.speaker:R.label)),Kt.default.createElement("p",{className:"wo-sb-text"},s?s.text.slice(0,125)+(s.text.length>125?"\u2026":""):"All 5 workplace agents are stationed here. Start a simulation below to collaborate."),Kt.default.createElement("div",{className:"wo-sb-actions"},Kt.default.createElement("button",{type:"button",className:"wo-sb-btn ghost",onClick:()=>o?o(_):t(_)},"Inspect"),s&&r&&Kt.default.createElement("button",{type:"button",className:"wo-sb-btn primary",onClick:r},"Reply"))),Kt.default.createElement("div",{className:"wo-3d-controls"},Kt.default.createElement("span",{className:"wo-3d-hint"},"Drag to rotate 3D office \xB7 Click any agent"),Math.abs(g)>.02&&Kt.default.createElement("button",{type:"button",className:"wo-3d-reset",onClick:()=>y(0)},"Reset view")))}var Kt,Di,Zi,$c,fl,tE=bs(()=>{"use strict";Kt=Ur(ta());J1();Di=["scenario_director","manager_agent","teammate_agent","client_agent","evaluator_agent"],Zi={scenario_director:{label:"Scenario Director",short:"Director",room:"Simulation Lounge",role:"Designs the scenario & conversation plan",color:"#EC4899",hair:"#F472B6",icon:"\u{1F9ED}"},manager_agent:{label:"Manager Agent",short:"Manager",room:"Manager Office",role:"Assigns tasks, challenges decisions",color:"#F59E0B",hair:"#D97706",icon:"\u{1F4CB}"},teammate_agent:{label:"Teammate Agent",short:"Teammate",room:"Team Workspace",role:"Raises dependencies, negotiates deadlines",color:"#3B82F6",hair:"#2563EB",icon:"\u{1F6E0}\uFE0F"},client_agent:{label:"Client Agent",short:"Client",room:"Client Room",role:"Demands commitments, escalates concerns",color:"#FB7185",hair:"#E11D48",icon:"\u{1F91D}"},evaluator_agent:{label:"Evaluator Agent",short:"Evaluator",room:"Evaluator Room",role:"Independent scoring of your work",color:"#10B981",hair:"#059669",icon:"\u{1F4CA}"}},$c={"not in use":"#94A3B8",thinking:"#64748B",generating:"#6366F1","waiting for the candidate":"#F59E0B",completed:"#10B981",failed:"#EF4444"},fl={scenario_director:{x:-2.4,y:.25,z:-2.3,rotY:.5,seated:!1},manager_agent:{x:-.3,y:.25,z:-1.1,rotY:.2,seated:!0,glasses:!0},teammate_agent:{x:1.7,y:.25,z:.25,rotY:-.35,seated:!0},client_agent:{x:3.45,y:.25,z:1.55,rotY:-.8,seated:!0},evaluator_agent:{x:-2.6,y:.25,z:1.75,rotY:.7,seated:!0,glasses:!0}}});function ED(e,t,n,i,s){if(!t)return{state:"not in use",note:"Ready in lounge \u2014 start a simulation to begin."};if(t.mode==="demo")return s&&e===`${s}_agent`?{state:"waiting for the candidate",note:"Demo script message awaiting your reply."}:t.report&&e==="evaluator_agent"?{state:"completed",note:"Rule-based evaluation report generated (Demo Mode)."}:{state:"not in use",note:"Demo Mode uses fixed script & rule-based scoring (no LLM calls)."};if(!n)return{state:"not in use",note:"No AI session status loaded yet."};let a=n.agents[e];return a?a.status==="FAILED"?{state:"failed",note:a.last_error||"Last call failed."}:i&&e!=="scenario_director"?{state:"generating",note:"Generating a response\u2026"}:s&&e===`${s}_agent`?{state:"waiting for the candidate",note:"Message sent \u2014 waiting for your reply."}:a.calls>0?{state:a.last_call_status==="ok"?"completed":"failed",note:a.last_call_status==="ok"?`Last call ok (${a.last_latency_ms} ms, ${a.last_model}).`:a.last_error||"Last call failed."}:{state:"thinking",note:"No calls in this session yet."}:{state:"not in use",note:"No calls recorded in this session."}}function eE({sessions:e,currentSid:t,onOpenSession:n,onNew:i,onHistory:s,status:a,selectedAgent:r,onSelectAgent:o}){let l=a?Object.values(a.agents).filter(c=>c.calls>0&&c.status!=="FAILED").length:0;return V.default.createElement("aside",{className:"wo-sidebar","aria-label":"WorkPilot navigation"},V.default.createElement("div",{className:"wo-logo"},V.default.createElement("span",{className:"wo-logo-mark"},"\u{1F9ED}")," Chat Rooms"),V.default.createElement("div",{className:"wo-lounge-card",onClick:()=>o==null?void 0:o("scenario_director"),role:"button",tabIndex:0,onKeyUp:c=>{(c.key==="Enter"||c.key===" ")&&(o==null||o("scenario_director"))}},V.default.createElement("span",{className:"wo-lounge-ico"},"\u2615"),V.default.createElement("div",null,V.default.createElement("strong",null,"Lounge"),V.default.createElement("div",{className:"wo-lounge-sub"},"5 agents \xB7 ",l," active in session"))),V.default.createElement("nav",{className:"wo-nav"},V.default.createElement("button",{className:"wo-nav-primary",onClick:i},"\uFF0B New simulation"),V.default.createElement("button",{onClick:s},"\u{1F4C8} Performance history")),V.default.createElement("div",{className:"wo-section-label"},"ROOM LIST ",V.default.createElement("span",{className:"wo-count"},Di.length)),V.default.createElement("ul",{className:"wo-rooms"},Di.map(c=>{let f=a==null?void 0:a.agents[c],p=Zi[c],u=f?f.status==="FAILED"?"#EF4444":f.calls>0?"#10B981":"#94A3B8":"#94A3B8",d=f&&f.calls>0&&f.status!=="FAILED"||r===c;return V.default.createElement("li",{key:c,className:d?"active":""},V.default.createElement("button",{type:"button",className:"wo-room-btn",onClick:()=>o==null?void 0:o(c)},V.default.createElement("span",{className:"wo-room-left"},V.default.createElement("span",{className:"wo-room-ico",style:{background:`${p.color}18`,color:p.color}},p.icon),V.default.createElement("span",{className:"wo-room-name"},p.room)),V.default.createElement("span",{className:"wo-room-meta"},V.default.createElement("i",{className:"wo-dot",style:{background:u}}),f?f.calls>0?`${f.calls} call${f.calls>1?"s":""}`:"idle":"ready")))})),V.default.createElement("div",{className:"wo-agents-count"},l," agent",l===1?"":"s"," active in this session"),V.default.createElement("div",{className:"wo-section-label"},"CURRENT SIMULATIONS"),V.default.createElement("ul",{className:"wo-simlist"},e.length===0&&V.default.createElement("li",{className:"wo-empty"},"No sessions yet"),e.slice(0,8).map(c=>V.default.createElement("li",{key:c.id,className:c.id===t?"current":""},V.default.createElement("button",{onClick:()=>n(c.id)},V.default.createElement("span",{className:"wo-sim-mode"},c.mode==="ai"?"AI":"DEMO"),V.default.createElement("span",{className:"wo-sim-stage"},c.stage),c.overall!=null&&V.default.createElement("span",{className:"wo-sim-score"},c.overall,"/5"))))))}function nE({selected:e,onSelect:t,states:n,activeSpeakerKey:i,currentEvent:s,session:a,onFocusReply:r,onInspectAgent:o}){var f,p,u;let l=e?Zi[e]:Zi.scenario_director,c=e!=null?e:"scenario_director";return V.default.createElement("div",{className:"wo-office"},V.default.createElement("div",{className:"wo-office-header"},V.default.createElement("div",null,V.default.createElement("strong",null,a!=null&&a.blueprint?a.blueprint.scenario_title:l.room),V.default.createElement("div",{className:"wo-office-sub"},"5 agents \xB7 ",a?`${a.answered}/${(f=a.total)!=null?f:5} turns`:"Select any agent or start a simulation")),V.default.createElement("div",{className:"wo-live-pill"},V.default.createElement("i",{className:"wo-dot",style:{background:(a==null?void 0:a.mode)==="ai"?"#10B981":a?"#F59E0B":"#94A3B8"}}),a?a.mode==="ai"?"AI live":"Demo Mode":"Lounge")),V.default.createElement($1,{selected:e,onSelect:t,states:n,activeSpeakerKey:i!=null?i:null,currentEvent:s!=null?s:null,session:a!=null?a:null,onFocusReply:r,onInspectAgent:o}),V.default.createElement("div",{className:"wo-office-caption"},V.default.createElement("strong",null,Zi[c].label)," \u2014 ",(p=n[c])==null?void 0:p.state," \xB7 ",(u=n[c])==null?void 0:u.note))}function iE({session:e,status:t,traces:n,states:i,selected:s,onSelect:a,generating:r,events:o,currentEvent:l,onRetry:c,onFocusReply:f}){var y,x,T,A,_,E;let[p,u]=(0,V.useState)("inspector"),d=s!=null?s:"scenario_director",v=Zi[d],S=t==null?void 0:t.agents[d],m=(x=(y=i[d])==null?void 0:y.state)!=null?x:"not in use",h=(0,V.useMemo)(()=>{var C;let R={};for(let U of(C=e==null?void 0:e.responses)!=null?C:[])R[U.event_id]=U.text;return R},[e==null?void 0:e.responses]),g=(0,V.useMemo)(()=>{var P,k;let R=[];if(!e)return R.push({title:"Simulation not started",detail:"Choose AI Simulation or Demo Mode in the center panel.",done:!1,active:!0}),R;R.push({title:e.mode==="ai"?"Scenario Director generated scenario":"Demo scenario loaded",detail:((P=e.briefing)==null?void 0:P.scenario)||"Workplace challenge",done:!0,active:!1});let C=e.answered||0,U=(k=e.total)!=null?k:o.length;return R.push({title:"Stakeholder conversations",detail:`${C} of ${U} messages answered`,done:C>=U&&U>0,active:C<U}),R.push({title:"Recovery plan & sandbox check",detail:e.luxor_result?`${e.luxor_result.validation.passed?"Passed":"Findings found"} (${e.luxor_result.execution.verified?"Luxor Sandbox live":"local fallback"})`:"Waiting for plan submission",done:!!e.luxor_result,active:C>=U&&!e.luxor_result}),R.push({title:e.mode==="ai"?"Evaluator Agent assessment":"Rule-based performance report",detail:e.report?"Final performance report generated":"Runs after sandbox validation",done:!!e.report,active:!!e.luxor_result&&!e.report}),R},[e,o.length]);return V.default.createElement("aside",{className:"wo-inspector","aria-label":"Agent inspector"},V.default.createElement("div",{className:"wo-tabs",role:"tablist"},["inspector","output","thread"].map(R=>V.default.createElement("button",{key:R,role:"tab","aria-selected":p===R,className:p===R?"active":"",onClick:()=>u(R)},R==="inspector"?"Inspector":R==="output"?"Output":"Thread"))),p==="inspector"&&V.default.createElement("div",{className:"wo-tab-body"},V.default.createElement("div",{className:"wo-agent-picker"},Di.map(R=>V.default.createElement("button",{key:R,className:d===R?"active":"",onClick:()=>a(R)},Zi[R].short))),V.default.createElement("div",{className:"wo-agent-card"},V.default.createElement("div",{className:"wo-agent-card-head"},V.default.createElement("span",{className:"wo-avatar-chip",style:{background:`${v.color}20`,color:v.color}},v.icon),V.default.createElement("div",{className:"wo-agent-card-titles"},V.default.createElement("h3",null,v.label),V.default.createElement("p",{className:"wo-agent-role"},v.role)),V.default.createElement("span",{className:"wo-status-pill",style:{borderColor:$c[m],color:$c[m]}},m==="not in use"?"READY":m.toUpperCase())),V.default.createElement("p",{className:"wo-note"},(T=i[d])==null?void 0:T.note),S?V.default.createElement("table",{className:"wo-kv"},V.default.createElement("tbody",null,V.default.createElement("tr",null,V.default.createElement("td",null,"Status"),V.default.createElement("td",null,S.status)),V.default.createElement("tr",null,V.default.createElement("td",null,"Calls (session)"),V.default.createElement("td",null,S.calls)),V.default.createElement("tr",null,V.default.createElement("td",null,"Model"),V.default.createElement("td",null,(_=S.last_model)!=null?_:(A=t==null?void 0:t.model)!=null?A:"\u2014")),V.default.createElement("tr",null,V.default.createElement("td",null,"Last latency"),V.default.createElement("td",null,S.last_latency_ms!=null?`${S.last_latency_ms} ms`:"\u2014")),V.default.createElement("tr",null,V.default.createElement("td",null,"Retries"),V.default.createElement("td",null,(E=S.last_retries)!=null?E:"\u2014")),V.default.createElement("tr",null,V.default.createElement("td",null,"Last success"),V.default.createElement("td",null,S.last_success_ts?new Date(S.last_success_ts*1e3).toLocaleTimeString():"none in this session")),S.last_error&&V.default.createElement("tr",null,V.default.createElement("td",null,"Error"),V.default.createElement("td",{className:"wo-err"},S.last_error)))):V.default.createElement("p",{className:"wo-note subtle"},"No live AI calls in this session \u2014 Demo Mode or not started."),m==="failed"&&e&&V.default.createElement("button",{className:"wo-retry",onClick:c,disabled:r},"Retry agent generation (answers are kept)")),l&&V.default.createElement("div",{className:"wo-needs-you"},V.default.createElement("div",{className:"wo-needs-head"},V.default.createElement("span",{className:"wo-needs-tag"},"NEEDS YOU"),V.default.createElement("span",null,l.speaker)),V.default.createElement("p",null,l.text.slice(0,140),l.text.length>140?"\u2026":""),V.default.createElement("div",{className:"wo-needs-actions"},V.default.createElement("button",{type:"button",className:"btn ghost small-btn",onClick:()=>u("thread")},"View thread"),f&&V.default.createElement("button",{type:"button",className:"btn primary small-btn",onClick:f},"Reply now"))),V.default.createElement("div",{className:"wo-timeline-card"},V.default.createElement("div",{className:"wo-section-label"},"WHAT IT IS ACTUALLY DOING"),V.default.createElement("ul",{className:"wo-timeline"},g.map((R,C)=>V.default.createElement("li",{key:C,className:R.done?"done":R.active?"active":""},V.default.createElement("span",{className:"wo-tl-dot"},R.done?"\u2713":R.active?"\u2022":""),V.default.createElement("div",null,V.default.createElement("strong",null,R.title),V.default.createElement("div",{className:"wo-tl-detail"},R.detail))))))),p==="output"&&V.default.createElement("div",{className:"wo-tab-body"},V.default.createElement("h4",null,"Scenario generation summary"),e!=null&&e.blueprint?V.default.createElement(TD,{bp:e.blueprint}):V.default.createElement("p",{className:"wo-note"},"No AI-generated blueprint (Demo Mode or not started)."),V.default.createElement("h4",null,"Structured conversation plan"),e!=null&&e.conv_plan?V.default.createElement("ol",{className:"wo-plan"},e.conv_plan.turns.map(R=>V.default.createElement("li",{key:R.turn},V.default.createElement("strong",null,R.stakeholder),": ",R.intent))):V.default.createElement("p",{className:"wo-note"},"Plan is generated per AI session (hidden in Demo Mode)."),V.default.createElement("h4",null,"Task results (Luxor validation)"),e!=null&&e.luxor_result?V.default.createElement("div",{className:"wo-note"},V.default.createElement("span",{className:"badge "+(e.luxor_result.execution.verified?"ok":"warn")},e.luxor_result.execution.verified?"Luxor Sandbox (live)":"Local fallback")," ",e.luxor_result.validation.passed?"Validation passed":"Validation found issues"," \u2014 ",e.luxor_result.validation.summary):V.default.createElement("p",{className:"wo-note"},"No plan submitted yet."),V.default.createElement("h4",null,"Recent agent calls"),V.default.createElement("ul",{className:"wo-traces"},n.slice(-8).reverse().map((R,C)=>V.default.createElement("li",{key:C},V.default.createElement("span",{className:R.status==="ok"?"ok":"bad"},R.status==="ok"?"OK":"FAIL")," ",R.agent," \xB7 ",R.latency_ms," ms")),n.length===0&&V.default.createElement("li",{className:"wo-note"},"No agent calls in this session yet."))),p==="thread"&&V.default.createElement("div",{className:"wo-tab-body"},V.default.createElement("h4",null,"Candidate \u2194 stakeholder thread"),V.default.createElement("ul",{className:"wo-thread"},o.slice(0,e?e.answered+1:o.length).map(R=>V.default.createElement(V.default.Fragment,{key:R.id},V.default.createElement("li",{className:"wo-thread-msg other"},V.default.createElement("strong",null,R.speaker," \xB7 ",R.channel),V.default.createElement("p",null,R.text)),h[R.id]&&V.default.createElement("li",{className:"wo-thread-msg you"},V.default.createElement("strong",null,"You (Candidate)"),V.default.createElement("p",null,h[R.id])))),o.length===0&&V.default.createElement("li",{className:"wo-note"},"The conversation has not started."))))}function TD({bp:e}){return V.default.createElement("table",{className:"wo-kv"},V.default.createElement("tbody",null,V.default.createElement("tr",null,V.default.createElement("td",null,"Scenario"),V.default.createElement("td",null,e.scenario_title)),V.default.createElement("tr",null,V.default.createElement("td",null,"Company"),V.default.createElement("td",null,e.company," (",e.industry,")")),V.default.createElement("tr",null,V.default.createElement("td",null,"Role"),V.default.createElement("td",null,e.job_role)),V.default.createElement("tr",null,V.default.createElement("td",null,"Central problem"),V.default.createElement("td",null,e.central_problem)),V.default.createElement("tr",null,V.default.createElement("td",null,"Deadline"),V.default.createElement("td",null,e.key_deadline)),V.default.createElement("tr",null,V.default.createElement("td",null,"Deliverable"),V.default.createElement("td",null,e.final_deliverable))))}function sE(e,t,n,i){return(0,V.useMemo)(()=>{let s={};for(let a of Di)s[a]=ED(a,e,t,n,i);return s},[e,t,n,i])}var V,aE=bs(()=>{"use strict";V=Ur(ta());tE()});function g_(){var Q,dt,St,Ct,pt,Ut,ye;let[e,t]=(0,Ht.useState)("landing"),[n,i]=(0,Ht.useState)("landing"),[s,a]=(0,Ht.useState)(null),[r,o]=(0,Ht.useState)(null),[l,c]=(0,Ht.useState)(!1),[f,p]=(0,Ht.useState)(null),[u,d]=(0,Ht.useState)(null),[v,S]=(0,Ht.useState)(null),[m,h]=(0,Ht.useState)([]),[g,y]=(0,Ht.useState)([]),[x,T]=(0,Ht.useState)(null),[A,_]=(0,Ht.useState)(!1),[E,R]=(0,Ht.useState)(!1),[C,U]=(0,Ht.useState)(!1);(0,Ht.useEffect)(()=>{document.title="WorkPilot \u2014 AI Workplace Simulator"},[]),(0,Ht.useEffect)(()=>{let rt=window.location.hash.match(/^#session=([a-zA-Z0-9_-]+)$/);rt&&Gn.get(rt[1]).then(Nt=>{var It;a(Nt),o((It=Nt.events[Nt.answered])!=null?It:null),t(Nt.report?"report":Nt.stage==="plan"?"plan":Nt.answered>0?"events":"briefing")}).catch(()=>{window.history.replaceState(null,"",window.location.pathname+window.location.search)})},[]),(0,Ht.useEffect)(()=>{if(s!=null&&s.id){let rt=`#session=${s.id}`;window.location.hash!==rt&&window.history.replaceState(null,"",rt)}else window.location.hash.startsWith("#session=")&&window.history.replaceState(null,"",window.location.pathname+window.location.search)},[s==null?void 0:s.id]);let P=()=>{Gn.sessionsList().then(rt=>y(rt.sessions)).catch(()=>{})};(0,Ht.useEffect)(()=>{P()},[e,s==null?void 0:s.stage]),(0,Ht.useEffect)(()=>{if(!s||s.mode!=="ai"||!s.id){S(null),h([]);return}let rt=!1,Nt=()=>Promise.all([Gn.sessionAgentsStatus(s.id).catch(()=>null),Gn.agentTraces(s.id).then(Gt=>Gt.traces).catch(()=>[])]).then(([Gt,Te])=>{rt||(Gt&&S(Gt),h(Te))});Nt();let It=window.setInterval(Nt,5e3);return()=>{rt=!0,window.clearInterval(It)}},[s==null?void 0:s.id,s==null?void 0:s.mode,s==null?void 0:s.stage,e]),(0,Ht.useEffect)(()=>{s||e!=="landing"||Gn.agentsStatus().then(d).catch(()=>{})},[e,s]);let k=async rt=>{var Nt;c(!0),p(null);try{let It=await Gn.start(rt);a(It),o((Nt=It.events[0])!=null?Nt:null),t("briefing"),R(!1)}catch(It){p(It.message)}finally{c(!1)}},L=()=>{var rt;s&&(o((rt=s.events[0])!=null?rt:null),t("events"))},H=async()=>{if(s){_(!0),p(null);try{let rt=await Gn.retry(s.id);a(rt.session),o(rt.next_event)}catch(rt){p(rt.message)}finally{_(!1)}}},Y=async()=>{if(s){_(!0);try{let rt=await Gn.evaluate(s.id);a(rt.session),t("report")}catch(rt){p(rt.message)}finally{_(!1)}}},X=()=>{a(null),o(null),S(null),h([]),T(null),t("landing")},it=()=>{i(e),t("history"),R(!1)},K=async rt=>{var Nt;try{let It=await Gn.get(rt);a(It),o((Nt=It.events[It.answered])!=null?Nt:null),t(It.report?"report":It.stage==="plan"?"plan":It.answered>0?"events":"briefing"),R(!1)}catch(It){p(It.message)}},nt=(Q=r==null?void 0:r.speaker)!=null&&Q.toLowerCase().includes("manager")?"manager":(dt=r==null?void 0:r.speaker)!=null&&dt.toLowerCase().includes("teammate")?"teammate":(St=r==null?void 0:r.speaker)!=null&&St.toLowerCase().includes("client")?"client":null,$=e==="events"&&nt?`${nt}_agent`:e==="briefing"?"scenario_director":e==="report"?"evaluator_agent":null,bt=sE(s,v,A,nt),Lt=()=>{if(e==="briefing"){L(),window.setTimeout(()=>{var Nt;return(Nt=document.getElementById("reply"))==null?void 0:Nt.focus()},80);return}let rt=document.getElementById("reply");rt&&(rt.scrollIntoView({behavior:"smooth",block:"center"}),rt.focus())};return Ht.default.createElement("div",{className:"wo-app"},Ht.default.createElement("header",{className:"wo-topbar"},Ht.default.createElement("button",{className:"wo-burger","aria-label":"Open navigation",onClick:()=>R(rt=>!rt)},"\u2630"),Ht.default.createElement("span",{className:"wo-brand"},"\u{1F9ED} WorkPilot"),Ht.default.createElement("span",{className:"wo-top-meta"},s?`${s.mode==="ai"?"AI Simulation":"DEMO MODE (fixed scenario)"} \xB7 ${s.blueprint?s.blueprint.scenario_title:"Launch Rescue"} \xB7 ${s.id}`:"AI-native 3D virtual office simulator"),Ht.default.createElement("button",{className:"wo-burger","aria-label":"Open inspector",onClick:()=>U(rt=>!rt)},"\u2699 Agents")),Ht.default.createElement("div",{className:`wo-layout ${E?"nav-open":""} ${C?"insp-open":""}`},Ht.default.createElement("div",{className:"wo-scrim",onClick:()=>{R(!1),U(!1)}}),Ht.default.createElement(eE,{sessions:g,currentSid:(Ct=s==null?void 0:s.id)!=null?Ct:null,onOpenSession:K,onNew:X,onHistory:it,status:v,selectedAgent:x,onSelectAgent:rt=>{T(rt),R(!1)}}),Ht.default.createElement("main",{className:"wo-center"},Ht.default.createElement("div",{className:"wo-progress"},s&&e!=="landing"&&Ht.default.createElement("div",{className:"wo-progress-bar"},Ht.default.createElement("div",{className:"wo-progress-fill",style:{width:`${Math.round(s.answered/Math.max((pt=s.total)!=null?pt:5,1)*100)}%`}}),Ht.default.createElement("span",null,s.answered,"/",(Ut=s.total)!=null?Ut:5," turns answered"))),e!=="history"&&e!=="report"&&Ht.default.createElement(nE,{selected:x,onSelect:T,states:bt,disabled:!1,activeSpeakerKey:$,currentEvent:e==="events"?r:null,session:s,onFocusReply:Lt,onInspectAgent:rt=>{T(rt),U(!0)}}),e==="landing"&&Ht.default.createElement(Qb,{onStart:k,loading:l,error:f,onHistory:it}),e==="briefing"&&s&&Ht.default.createElement(jb,{briefing:s.briefing,onBegin:L,mode:s.mode,context:s.blueprint}),e==="events"&&s&&Ht.default.createElement(tM,{key:s.id,session:s,currentEvent:r,onReplied:(rt,Nt)=>{a(rt),o(Nt)},onRetry:H,onBusy:_,onFinish:()=>t("plan"),agents:u}),e==="plan"&&s&&Ht.default.createElement(eM,{key:s.id,session:s,onSubmitted:rt=>a(rt),onEvaluate:Y,report:s.report}),e==="report"&&(s==null?void 0:s.report)&&Ht.default.createElement(nM,{report:s.report,onRestart:X,onHistory:it}),e==="history"&&Ht.default.createElement(sM,{onBack:()=>t(n),onOpen:K})),Ht.default.createElement(iE,{session:s,status:v,traces:m,states:bt,selected:x,onSelect:T,generating:A,events:(ye=s==null?void 0:s.events)!=null?ye:[],currentEvent:e==="events"?r:null,onRetry:H,onFocusReply:Lt})),Ht.default.createElement("footer",{className:"wo-foot"},"WorkPilot is a fictional training simulation. Feedback is generated from this exercise only and does not predict real hiring success."))}var Ht,rE=bs(()=>{"use strict";Ht=Ur(ta());Gg();aM();aE()});var oE=bs(()=>{});var AD=Ms(()=>{var lE=Ur(ta()),cE=Ur(Kb());rE();oE();(0,cE.createRoot)(document.getElementById("root")).render(lE.default.createElement(g_,null))});AD();})();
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
