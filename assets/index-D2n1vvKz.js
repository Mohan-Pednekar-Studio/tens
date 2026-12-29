const __vite__mapDeps=(i,m=__vite__mapDeps,d=(m.f||(m.f=["assets/sentryAdapter-C_Z_ZXGB.js","assets/rolldown-runtime-BLXQ4ufn.js","assets/AchievementsPage-DB-Lb-Sz.js","assets/ChallengesPage-CltAw90_.js","assets/FactoryTab-DcBC6KyG.js","assets/PerksPage-Heuupx3H.js","assets/Switch-CiVMbA0d.js","assets/HyperscalePage-Bio-UdIQ.js","assets/ArenaPage-032fAyaH.js","assets/MinutePage-D4qF0pt4.js","assets/InfoPage-GeqG6YZg.js","assets/SettingsPage--aZKM8B5.js","assets/StatsPage-DSCD10NE.js"])))=>i.map(i=>d[i]);
import{r as e,t}from"./rolldown-runtime-BLXQ4ufn.js";(function(){let e=document.createElement(`link`).relList;if(e&&e.supports&&e.supports(`modulepreload`))return;for(let e of document.querySelectorAll(`link[rel="modulepreload"]`))n(e);new MutationObserver(e=>{for(let t of e)if(t.type===`childList`)for(let e of t.addedNodes)e.tagName===`LINK`&&e.rel===`modulepreload`&&n(e)}).observe(document,{childList:!0,subtree:!0});function t(e){let t={};return e.integrity&&(t.integrity=e.integrity),e.referrerPolicy&&(t.referrerPolicy=e.referrerPolicy),t.credentials=e.crossOrigin===`use-credentials`?`include`:e.crossOrigin===`anonymous`?`omit`:`same-origin`,t}function n(e){if(e.ep)return;e.ep=!0;let n=t(e);fetch(e.href,n)}})();var n=t((e=>{var t=Symbol.for(`react.transitional.element`),n=Symbol.for(`react.portal`),r=Symbol.for(`react.fragment`),i=Symbol.for(`react.strict_mode`),a=Symbol.for(`react.profiler`),o=Symbol.for(`react.consumer`),s=Symbol.for(`react.context`),c=Symbol.for(`react.forward_ref`),l=Symbol.for(`react.suspense`),u=Symbol.for(`react.memo`),d=Symbol.for(`react.lazy`),f=Symbol.for(`react.activity`),p=Symbol.for(`react.view_transition`),m=Symbol.iterator;function h(e){return typeof e!=`object`||!e?null:(e=m&&e[m]||e[`@@iterator`],typeof e==`function`?e:null)}var g={isMounted:function(){return!1},enqueueForceUpdate:function(){},enqueueReplaceState:function(){},enqueueSetState:function(){}},_=Object.assign,v={};function y(e,t,n){this.props=e,this.context=t,this.refs=v,this.updater=n||g}y.prototype.isReactComponent={},y.prototype.setState=function(e,t){if(typeof e!=`object`&&typeof e!=`function`&&e!=null)throw Error(`takes an object of state variables to update or a function which returns an object of state variables.`);this.updater.enqueueSetState(this,e,t,`setState`)},y.prototype.forceUpdate=function(e){this.updater.enqueueForceUpdate(this,e,`forceUpdate`)};function b(){}b.prototype=y.prototype;function x(e,t,n){this.props=e,this.context=t,this.refs=v,this.updater=n||g}var S=x.prototype=new b;S.constructor=x,_(S,y.prototype),S.isPureReactComponent=!0;var C=Array.isArray;function w(){}var T={H:null,A:null,T:null,S:null},E=Object.prototype.hasOwnProperty;function D(e,n,r){var i=r.ref;return{$$typeof:t,type:e,key:n,ref:i===void 0?null:i,props:r}}function O(e,t){return D(e.type,t,e.props)}function k(e){return typeof e==`object`&&!!e&&e.$$typeof===t}function A(e){var t={"=":`=0`,":":`=2`};return`$`+e.replace(/[=:]/g,function(e){return t[e]})}var j=/\/+/g;function M(e,t){return typeof e==`object`&&e&&e.key!=null?A(``+e.key):t.toString(36)}function N(e){switch(e.status){case`fulfilled`:return e.value;case`rejected`:throw e.reason;default:switch(typeof e.status==`string`?e.then(w,w):(e.status=`pending`,e.then(function(t){e.status===`pending`&&(e.status=`fulfilled`,e.value=t)},function(t){e.status===`pending`&&(e.status=`rejected`,e.reason=t)})),e.status){case`fulfilled`:return e.value;case`rejected`:throw e.reason}}throw e}function P(e,r,i,a,o){var s=typeof e;(s===`undefined`||s===`boolean`)&&(e=null);var c=!1;if(e===null)c=!0;else switch(s){case`bigint`:case`string`:case`number`:c=!0;break;case`object`:switch(e.$$typeof){case t:case n:c=!0;break;case d:return c=e._init,P(c(e._payload),r,i,a,o)}}if(c)return o=o(e),c=a===``?`.`+M(e,0):a,C(o)?(i=``,c!=null&&(i=c.replace(j,`$&/`)+`/`),P(o,r,i,``,function(e){return e})):o!=null&&(k(o)&&(o=O(o,i+(o.key==null||e&&e.key===o.key?``:(``+o.key).replace(j,`$&/`)+`/`)+c)),r.push(o)),1;c=0;var l=a===``?`.`:a+`:`;if(C(e))for(var u=0;u<e.length;u++)a=e[u],s=l+M(a,u),c+=P(a,r,i,s,o);else if(u=h(e),typeof u==`function`)for(e=u.call(e),u=0;!(a=e.next()).done;)a=a.value,s=l+M(a,u++),c+=P(a,r,i,s,o);else if(s===`object`){if(typeof e.then==`function`)return P(N(e),r,i,a,o);throw r=String(e),Error(`Objects are not valid as a React child (found: `+(r===`[object Object]`?`object with keys {`+Object.keys(e).join(`, `)+`}`:r)+`). If you meant to render a collection of children, use an array instead.`)}return c}function F(e,t,n){if(e==null)return e;var r=[],i=0;return P(e,r,``,``,function(e){return t.call(n,e,i++)}),r}function ee(e){if(e._status===-1){var t=(0,e._result)();t.then(function(n){(e._status===0||e._status===-1)&&(e._status=1,e._result=n,t.status===void 0&&(t.status=`fulfilled`,t.value=n))},function(n){(e._status===0||e._status===-1)&&(e._status=2,e._result=n,t.status===void 0&&(t.status=`rejected`,t.reason=n))}),e._status===-1&&(e._status=0,e._result=t)}if(e._status===1)return e._result.default;throw e._result}var I=typeof reportError==`function`?reportError:function(e){if(typeof window==`object`&&typeof window.ErrorEvent==`function`){var t=new window.ErrorEvent(`error`,{bubbles:!0,cancelable:!0,message:typeof e==`object`&&e&&typeof e.message==`string`?String(e.message):String(e),error:e});if(!window.dispatchEvent(t))return}else if(typeof process==`object`&&typeof process.emit==`function`){process.emit(`uncaughtException`,e);return}console.error(e)};function L(e){var t=T.T,n={};n.types=t===null?null:t.types,T.T=n;try{var r=e(),i=T.S;i!==null&&i(n,r),typeof r==`object`&&r&&typeof r.then==`function`&&r.then(w,I)}catch(e){I(e)}finally{t!==null&&n.types!==null&&(t.types=n.types),T.T=t}}function R(e){var t=T.T;if(t!==null){var n=t.types;n===null?t.types=[e]:n.indexOf(e)===-1&&n.push(e)}else L(R.bind(null,e))}var z={map:F,forEach:function(e,t,n){F(e,function(){t.apply(this,arguments)},n)},count:function(e){var t=0;return F(e,function(){t++}),t},toArray:function(e){return F(e,function(e){return e})||[]},only:function(e){if(!k(e))throw Error(`React.Children.only expected to receive a single React element child.`);return e}};e.Activity=f,e.Children=z,e.Component=y,e.Fragment=r,e.Profiler=a,e.PureComponent=x,e.StrictMode=i,e.Suspense=l,e.ViewTransition=p,e.__CLIENT_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE=T,e.__COMPILER_RUNTIME={__proto__:null,c:function(e){return T.H.useMemoCache(e)}},e.addTransitionType=R,e.cache=function(e){return function(){return e.apply(null,arguments)}},e.cacheSignal=function(){return null},e.cloneElement=function(e,t,n){if(e==null)throw Error(`The argument must be a React element, but you passed `+e+`.`);var r=_({},e.props),i=e.key;if(t!=null)for(a in t.key!==void 0&&(i=``+t.key),t)!E.call(t,a)||a===`key`||a===`__self`||a===`__source`||a===`ref`&&t.ref===void 0||(r[a]=t[a]);var a=arguments.length-2;if(a===1)r.children=n;else if(1<a){for(var o=Array(a),s=0;s<a;s++)o[s]=arguments[s+2];r.children=o}return D(e.type,i,r)},e.createContext=function(e){return e={$$typeof:s,_currentValue:e,_currentValue2:e,_threadCount:0,Provider:null,Consumer:null},e.Provider=e,e.Consumer={$$typeof:o,_context:e},e},e.createElement=function(e,t,n){var r,i={},a=null;if(t!=null)for(r in t.key!==void 0&&(a=``+t.key),t)E.call(t,r)&&r!==`key`&&r!==`__self`&&r!==`__source`&&(i[r]=t[r]);var o=arguments.length-2;if(o===1)i.children=n;else if(1<o){for(var s=Array(o),c=0;c<o;c++)s[c]=arguments[c+2];i.children=s}if(e&&e.defaultProps)for(r in o=e.defaultProps,o)i[r]===void 0&&(i[r]=o[r]);return D(e,a,i)},e.createRef=function(){return{current:null}},e.forwardRef=function(e){return{$$typeof:c,render:e}},e.isValidElement=k,e.lazy=function(e){return{$$typeof:d,_payload:{_status:-1,_result:e},_init:ee}},e.memo=function(e,t){return{$$typeof:u,type:e,compare:t===void 0?null:t}},e.startTransition=L,e.unstable_useCacheRefresh=function(){return T.H.useCacheRefresh()},e.use=function(e){return T.H.use(e)},e.useActionState=function(e,t,n){return T.H.useActionState(e,t,n)},e.useCallback=function(e,t){return T.H.useCallback(e,t)},e.useContext=function(e){return T.H.useContext(e)},e.useDebugValue=function(){},e.useDeferredValue=function(e,t){return T.H.useDeferredValue(e,t)},e.useEffect=function(e,t){return T.H.useEffect(e,t)},e.useEffectEvent=function(e){return T.H.useEffectEvent(e)},e.useId=function(){return T.H.useId()},e.useImperativeHandle=function(e,t,n){return T.H.useImperativeHandle(e,t,n)},e.useInsertionEffect=function(e,t){return T.H.useInsertionEffect(e,t)},e.useLayoutEffect=function(e,t){return T.H.useLayoutEffect(e,t)},e.useMemo=function(e,t){return T.H.useMemo(e,t)},e.useOptimistic=function(e,t){return T.H.useOptimistic(e,t)},e.useReducer=function(e,t,n){return T.H.useReducer(e,t,n)},e.useRef=function(e){return T.H.useRef(e)},e.useState=function(e){return T.H.useState(e)},e.useSyncExternalStore=function(e,t,n){return T.H.useSyncExternalStore(e,t,n)},e.useTransition=function(){return T.H.useTransition()},e.version=`19.3.1`})),r=t(((e,t)=>{t.exports=n()})),i=t((e=>{function t(e,t){var n=e.length;for(e.push(t);0<n;){var r=n-1>>>1,a=e[r];if(0<i(a,t))e[r]=t,e[n]=a,n=r;else break}}function n(e){return e.length===0?null:e[0]}function r(e){if(e.length===0)return null;var t=e[0],n=e.pop();if(n!==t){e[0]=n;for(var r=0,a=e.length,o=a>>>1;r<o;){var s=2*(r+1)-1,c=e[s],l=s+1,u=e[l];if(0>i(c,n))l<a&&0>i(u,c)?(e[r]=u,e[l]=n,r=l):(e[r]=c,e[s]=n,r=s);else if(l<a&&0>i(u,n))e[r]=u,e[l]=n,r=l;else break}}return t}function i(e,t){var n=e.sortIndex-t.sortIndex;return n===0?e.id-t.id:n}if(e.unstable_now=void 0,typeof performance==`object`&&typeof performance.now==`function`){var a=performance;e.unstable_now=function(){return a.now()}}else{var o=Date,s=o.now();e.unstable_now=function(){return o.now()-s}}var c=[],l=[],u=1,d=null,f=3,p=!1,m=!1,h=!1,g=!1,_=typeof setTimeout==`function`?setTimeout:null,v=typeof clearTimeout==`function`?clearTimeout:null,y=typeof setImmediate<`u`?setImmediate:null;function b(e){for(var i=n(l);i!==null;){if(i.callback===null)r(l);else if(i.startTime<=e)r(l),i.sortIndex=i.expirationTime,t(c,i);else break;i=n(l)}}function x(e){if(h=!1,b(e),!m){if(n(c)!==null)m=!0,S||(S=!0,O());else{var t=n(l);t!==null&&j(x,t.startTime-e)}}}var S=!1,C=-1,w=5,T=-1;function E(){return g?!0:!(e.unstable_now()-T<w)}function D(){if(g=!1,S){var t=e.unstable_now();T=t;var i=!0;try{e:{m=!1,h&&(h=!1,v(C),C=-1),p=!0;var a=f;try{t:{for(b(t),d=n(c);d!==null&&!(d.expirationTime>t&&E());){var o=d.callback;if(typeof o==`function`){d.callback=null,f=d.priorityLevel;var s=o(d.expirationTime<=t);if(t=e.unstable_now(),typeof s==`function`){d.callback=s,b(t),i=!0;break t}d===n(c)&&r(c),b(t)}else r(c);d=n(c)}if(d!==null)i=!0;else{var u=n(l);u!==null&&j(x,u.startTime-t),i=!1}}break e}finally{d=null,f=a,p=!1}i=void 0}}finally{i?O():S=!1}}}var O;if(typeof y==`function`)O=function(){y(D)};else if(typeof MessageChannel<`u`){var k=new MessageChannel,A=k.port2;k.port1.onmessage=D,O=function(){A.postMessage(null)}}else O=function(){_(D,0)};function j(t,n){C=_(function(){t(e.unstable_now())},n)}e.unstable_IdlePriority=5,e.unstable_ImmediatePriority=1,e.unstable_LowPriority=4,e.unstable_NormalPriority=3,e.unstable_Profiling=null,e.unstable_UserBlockingPriority=2,e.unstable_cancelCallback=function(e){e.callback=null},e.unstable_forceFrameRate=function(e){0>e||125<e?console.error(`forceFrameRate takes a positive int between 0 and 125, forcing frame rates higher than 125 fps is not supported`):w=0<e?Math.floor(1e3/e):5},e.unstable_getCurrentPriorityLevel=function(){return f},e.unstable_next=function(e){switch(f){case 1:case 2:case 3:var t=3;break;default:t=f}var n=f;f=t;try{return e()}finally{f=n}},e.unstable_requestPaint=function(){g=!0},e.unstable_runWithPriority=function(e,t){switch(e){case 1:case 2:case 3:case 4:case 5:break;default:e=3}var n=f;f=e;try{return t()}finally{f=n}},e.unstable_scheduleCallback=function(r,i,a){var o=e.unstable_now();switch(typeof a==`object`&&a?(a=a.delay,a=typeof a==`number`&&0<a?o+a:o):a=o,r){case 1:var s=-1;break;case 2:s=250;break;case 5:s=0x3fffffff;break;case 4:s=1e4;break;default:s=5e3}return s=a+s,r={id:u++,callback:i,priorityLevel:r,startTime:a,expirationTime:s,sortIndex:-1},a>o?(r.sortIndex=a,t(l,r),n(c)===null&&r===n(l)&&(h?(v(C),C=-1):h=!0,j(x,a-o))):(r.sortIndex=s,t(c,r),m||p||(m=!0,S||(S=!0,O()))),r},e.unstable_shouldYield=E,e.unstable_wrapCallback=function(e){var t=f;return function(){var n=f;f=t;try{return e.apply(this,arguments)}finally{f=n}}}})),a=t(((e,t)=>{t.exports=i()})),o=t((e=>{var t=r();function n(e){var t=`https://react.dev/errors/`+e;if(1<arguments.length){t+=`?args[]=`+encodeURIComponent(arguments[1]);for(var n=2;n<arguments.length;n++)t+=`&args[]=`+encodeURIComponent(arguments[n])}return`Minified React error #`+e+`; visit `+t+` for the full message or use the non-minified dev environment for full errors and additional helpful warnings.`}function i(){}var a={d:{f:i,r:function(){throw Error(n(522))},D:i,C:i,L:i,m:i,X:i,S:i,M:i},p:0,findDOMNode:null},o=Symbol.for(`react.portal`),s=Symbol.for(`react.recoverable`),c=Symbol.for(`react.optimistic_key`);function l(e,t,n){var r=3<arguments.length&&arguments[3]!==void 0?arguments[3]:null;return{$$typeof:o,key:r==null?null:r===c?c:``+r,children:e,containerInfo:t,implementation:n}}var u=t.__CLIENT_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE;function d(e,t){if(e===`font`)return``;if(typeof t==`string`)return t===`use-credentials`?t:``}e.__DOM_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE=a,e.browser=function(e){return{$$typeof:s,_reason:e}},e.createPortal=function(e,t){var r=2<arguments.length&&arguments[2]!==void 0?arguments[2]:null;if(!t||t.nodeType!==1&&t.nodeType!==9&&t.nodeType!==11)throw Error(n(299));return l(e,t,null,r)},e.flushSync=function(e){var t=u.T,n=a.p;try{if(u.T=null,a.p=2,e)return e()}finally{u.T=t,a.p=n,a.d.f()}},e.preconnect=function(e,t){typeof e==`string`&&(t?(t=t.crossOrigin,t=typeof t==`string`?t===`use-credentials`?t:``:void 0):t=null,a.d.C(e,t))},e.prefetchDNS=function(e){typeof e==`string`&&a.d.D(e)},e.preinit=function(e,t){if(typeof e==`string`&&t&&typeof t.as==`string`){var n=t.as,r=d(n,t.crossOrigin),i=typeof t.integrity==`string`?t.integrity:void 0,o=typeof t.fetchPriority==`string`?t.fetchPriority:void 0;n===`style`?a.d.S(e,typeof t.precedence==`string`?t.precedence:void 0,{crossOrigin:r,integrity:i,fetchPriority:o}):n===`script`&&a.d.X(e,{crossOrigin:r,integrity:i,fetchPriority:o,nonce:typeof t.nonce==`string`?t.nonce:void 0})}},e.preinitModule=function(e,t){if(typeof e==`string`){if(typeof t==`object`&&t){if(t.as==null||t.as===`script`){var n=d(t.as,t.crossOrigin);a.d.M(e,{crossOrigin:n,integrity:typeof t.integrity==`string`?t.integrity:void 0,nonce:typeof t.nonce==`string`?t.nonce:void 0,fetchPriority:typeof t.fetchPriority==`string`?t.fetchPriority:void 0})}}else t??a.d.M(e)}},e.preload=function(e,t){if(typeof e==`string`&&typeof t==`object`&&t&&typeof t.as==`string`){var n=t.as,r=d(n,t.crossOrigin);a.d.L(e,n,{crossOrigin:r,integrity:typeof t.integrity==`string`?t.integrity:void 0,nonce:typeof t.nonce==`string`?t.nonce:void 0,type:typeof t.type==`string`?t.type:void 0,fetchPriority:typeof t.fetchPriority==`string`?t.fetchPriority:void 0,referrerPolicy:typeof t.referrerPolicy==`string`?t.referrerPolicy:void 0,imageSrcSet:typeof t.imageSrcSet==`string`?t.imageSrcSet:void 0,imageSizes:typeof t.imageSizes==`string`?t.imageSizes:void 0,media:typeof t.media==`string`?t.media:void 0})}},e.preloadModule=function(e,t){if(typeof e==`string`){if(t){var n=d(t.as,t.crossOrigin);a.d.m(e,{as:typeof t.as==`string`&&t.as!==`script`?t.as:void 0,crossOrigin:n,integrity:typeof t.integrity==`string`?t.integrity:void 0,nonce:typeof t.nonce==`string`?t.nonce:void 0,fetchPriority:typeof t.fetchPriority==`string`?t.fetchPriority:void 0})}else a.d.m(e)}},e.requestFormReset=function(e){a.d.r(e)},e.unstable_batchedUpdates=function(e,t){return e(t)},e.useFormState=function(e,t,n){return u.H.useFormState(e,t,n)},e.useFormStatus=function(){return u.H.useHostTransitionStatus()},e.version=`19.3.1`})),s=t(((e,t)=>{function n(){if(typeof __REACT_DEVTOOLS_GLOBAL_HOOK__<`u`&&typeof __REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE==`function`)try{__REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE(n)}catch(e){console.error(e)}}n(),t.exports=o()})),c=t((e=>{var t=a(),n=r(),i=s();function o(e){var t=`https://react.dev/errors/`+e;if(1<arguments.length){t+=`?args[]=`+encodeURIComponent(arguments[1]);for(var n=2;n<arguments.length;n++)t+=`&args[]=`+encodeURIComponent(arguments[n])}return`Minified React error #`+e+`; visit `+t+` for the full message or use the non-minified dev environment for full errors and additional helpful warnings.`}function c(e){return!(!e||e.nodeType!==1&&e.nodeType!==9&&e.nodeType!==11)}function l(e){for(var t=e,n=t;n&&!n.alternate;)t=n,t.flags&4098&&(e=t.return),n=t.return;for(;t.return;)t=t.return;return t.tag===3?e:null}function u(e){if(e.tag===13){var t=e.memoizedState;if(t===null&&(e=e.alternate,e!==null&&(t=e.memoizedState)),t!==null)return t.dehydrated}return null}function d(e){if(e.tag===31){var t=e.memoizedState;if(t===null&&(e=e.alternate,e!==null&&(t=e.memoizedState)),t!==null)return t.dehydrated}return null}function f(e){if(l(e)!==e)throw Error(o(188))}function p(e){var t=e.alternate;if(!t){if(t=l(e),t===null)throw Error(o(188));return t===e?e:null}for(var n=e,r=t;;){var i=n.return;if(i===null)break;var a=i.alternate;if(a===null){if(r=i.return,r!==null){n=r;continue}break}if(i.child===a.child){for(a=i.child;a;){if(a===n)return f(i),e;if(a===r)return f(i),t;a=a.sibling}throw Error(o(188))}if(n.return!==r.return)n=i,r=a;else{for(var s=!1,c=i.child;c;){if(c===n){s=!0,n=i,r=a;break}if(c===r){s=!0,r=i,n=a;break}c=c.sibling}if(!s){for(c=a.child;c;){if(c===n){s=!0,n=a,r=i;break}if(c===r){s=!0,r=a,n=i;break}c=c.sibling}if(!s)throw Error(o(189))}}if(n.alternate!==r)throw Error(o(190))}if(n.tag!==3)throw Error(o(188));return n.stateNode.current===n?e:t}function m(e){var t=e.tag;if(t===5||t===26||t===27||t===6)return e;for(e=e.child;e!==null;){if(t=m(e),t!==null)return t;e=e.sibling}return null}function h(e,t,n,r,i,a){for(;e!==null;){if((e.tag===5||e.tag===27||e.tag===6)&&n(e,r,i,a)||(e.tag!==22||e.memoizedState===null)&&(t||e.tag!==5&&e.tag!==27)&&h(e.child,t,n,r,i,a))return!0;e=e.sibling}return!1}function g(e){for(e=e.return;e!==null;){if(e.tag===3||e.tag===5||e.tag===27)return e;e=e.return}return null}function _(e){var t=!1;for(e=e.return;e!==null&&(e.tag===4&&(t=!0),e.tag!==3&&e.tag!==5&&e.tag!==27);)e=e.return;return t}function v(e){var t=[null,null],n=g(e);return n===null||y(t,e,n.child,{foundSelf:!1}),t}function y(e,t,n,r){for(;n!==null;){if(n===t)r.foundSelf=!0;else if(n.tag===5||n.tag===27||n.tag===6){if(r.foundSelf)return e[1]=n,!0;e[0]=n}else if((n.tag!==22||n.memoizedState===null)&&y(e,t,n.child,r))return!0;n=n.sibling}return!1}function b(e){switch(e.tag){case 5:case 27:case 6:return e.stateNode;case 3:return e.stateNode.containerInfo;default:throw Error(o(559))}}var x=null,S=null;function C(e,t,n){return e===n||e===t&&(x=e,!0)}function w(e,t,n){return e===n?(S=e,!1):e===t&&(S!==null&&(x=e),!0)}function T(e){if(e===null)return null;do e=e===null?null:e.return;while(e&&e.tag!==5&&e.tag!==27&&e.tag!==3);return e||null}function E(e,t,n){for(var r=0,i=e;i;i=n(i))r++;i=0;for(var a=t;a;a=n(a))i++;for(;0<r-i;)e=n(e),r--;for(;0<i-r;)t=n(t),i--;for(;r--;){if(e===t||t!==null&&e===t.alternate)return e;e=n(e),t=n(t)}return null}var D=Object.assign,O=Symbol.for(`react.element`),k=Symbol.for(`react.transitional.element`),A=Symbol.for(`react.portal`),j=Symbol.for(`react.fragment`),M=Symbol.for(`react.strict_mode`),N=Symbol.for(`react.profiler`),P=Symbol.for(`react.consumer`),F=Symbol.for(`react.context`),ee=Symbol.for(`react.forward_ref`),I=Symbol.for(`react.suspense`),L=Symbol.for(`react.suspense_list`),R=Symbol.for(`react.memo`),z=Symbol.for(`react.lazy`),te=Symbol.for(`react.activity`),ne=Symbol.for(`react.legacy_hidden`),re=Symbol.for(`react.memo_cache_sentinel`),ie=Symbol.for(`react.view_transition`),ae=Symbol.for(`react.recoverable`),B=Symbol.iterator;function oe(e){return typeof e!=`object`||!e?null:(e=B&&e[B]||e[`@@iterator`],typeof e==`function`?e:null)}var se=Symbol.for(`react.client.reference`);function ce(e){if(e==null)return null;if(typeof e==`function`)return e.$$typeof===se?null:e.displayName||e.name||null;if(typeof e==`string`)return e;switch(e){case j:return`Fragment`;case N:return`Profiler`;case M:return`StrictMode`;case I:return`Suspense`;case L:return`SuspenseList`;case te:return`Activity`;case ie:return`ViewTransition`}if(typeof e==`object`)switch(e.$$typeof){case A:return`Portal`;case F:return e.displayName||`Context`;case P:return(e._context.displayName||`Context`)+`.Consumer`;case ee:var t=e.render;return e=e.displayName,e||=(e=t.displayName||t.name||``,e===``?`ForwardRef`:`ForwardRef(`+e+`)`);case R:return t=e.displayName||null,t===null?ce(e.type)||`Memo`:t;case z:t=e._payload,e=e._init;try{return ce(e(t))}catch{}}return null}var le=Array.isArray,V=n.__CLIENT_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE,H=i.__DOM_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE,ue={pending:!1,data:null,method:null,action:null},de=[],fe=-1;function pe(e){return{current:e}}function me(e){0>fe||(e.current=de[fe],de[fe]=null,fe--)}function he(e,t){fe++,de[fe]=e.current,e.current=t}var ge=pe(null),_e=pe(null),ve=pe(null),ye=pe(null);function be(e,t){switch(he(ve,t),he(_e,e),he(ge,null),t.nodeType){case 9:case 11:e=(e=t.documentElement)&&(e=e.namespaceURI)?dp(e):0;break;default:if(e=t.tagName,t=t.namespaceURI)t=dp(t),e=fp(t,e);else switch(e){case`svg`:e=1;break;case`math`:e=2;break;default:e=0}}me(ge),he(ge,e)}function U(){me(ge),me(_e),me(ve)}function xe(e){var t=e.memoizedState;t!==null&&(ch._currentValue=t.memoizedState,he(ye,e)),t=ge.current;var n=fp(t,e.type);t!==n&&(he(_e,e),he(ge,n))}function Se(e){_e.current===e&&(me(ge),me(_e)),ye.current===e&&(me(ye),ch._currentValue=ue)}var Ce,we;function Te(e){if(Ce===void 0)try{throw Error()}catch(e){var t=e.stack.trim().match(/\n( *(at )?)/);Ce=t&&t[1]||``,we=-1<e.stack.indexOf(`
    at`)?` (<anonymous>)`:-1<e.stack.indexOf(`@`)?`@unknown:0:0`:``}return`
`+Ce+e+we}var Ee=!1;function W(e,t){if(!e||Ee)return``;Ee=!0;var n=Error.prepareStackTrace;Error.prepareStackTrace=void 0;try{var r={DetermineComponentFrameRoot:function(){try{if(t){var n=function(){throw Error()};if(Object.defineProperty(n.prototype,"props",{set:function(){throw Error()}}),typeof Reflect==`object`&&Reflect.construct){try{Reflect.construct(n,[])}catch(e){var r=e}Reflect.construct(e,[],n)}else{try{n.call()}catch(e){r=e}n=!1;try{var i=Object.getOwnPropertyDescriptor(e.prototype,`props`);Object.defineProperty(e.prototype,"props",{configurable:!0,set:function(){throw Error()}}),n=!0,new e}finally{n&&(i===void 0?delete e.prototype.props:Object.defineProperty(e.prototype,"props",i))}}}else{try{throw Error()}catch(e){r=e}(n=e())&&typeof n.catch==`function`&&n.catch(function(){})}}catch(e){if(e&&r&&typeof e.stack==`string`)return[e.stack,r.stack]}return[null,null]}};r.DetermineComponentFrameRoot.displayName=`DetermineComponentFrameRoot`;var i=Object.getOwnPropertyDescriptor(r.DetermineComponentFrameRoot,`name`);i&&i.configurable&&Object.defineProperty(r.DetermineComponentFrameRoot,"name",{value:`DetermineComponentFrameRoot`});var a=r.DetermineComponentFrameRoot(),o=a[0],s=a[1];if(o&&s){var c=o.split(`
`),l=s.split(`
`);for(i=r=0;r<c.length&&!c[r].includes(`DetermineComponentFrameRoot`);)r++;for(;i<l.length&&!l[i].includes(`DetermineComponentFrameRoot`);)i++;if(r===c.length||i===l.length)for(r=c.length-1,i=l.length-1;1<=r&&0<=i&&c[r]!==l[i];)i--;for(;1<=r&&0<=i;r--,i--)if(c[r]!==l[i]){if(r!==1||i!==1)do if(r--,i--,0>i||c[r]!==l[i]){var u=`
`+c[r].replace(` at new `,` at `);return e.displayName&&u.includes(`<anonymous>`)&&(u=u.replace(`<anonymous>`,e.displayName)),u}while(1<=r&&0<=i);break}}}finally{Ee=!1,Error.prepareStackTrace=n}return(n=e?e.displayName||e.name:``)?Te(n):``}function De(e,t){switch(e.tag){case 26:case 27:case 5:return Te(e.type);case 16:return Te(`Lazy`);case 13:return e.child!==t&&t!==null?Te(`Suspense Fallback`):Te(`Suspense`);case 19:return Te(`SuspenseList`);case 0:case 15:return W(e.type,!1);case 11:return W(e.type.render,!1);case 1:return W(e.type,!0);case 31:return Te(`Activity`);case 30:return Te(`ViewTransition`);default:return``}}function Oe(e){try{var t=``,n=null;do t+=De(e,n),n=e,e=e.return;while(e);return t}catch(e){return`
Error generating stack: `+e.message+`
`+e.stack}}var ke=Object.prototype.hasOwnProperty,Ae=t.unstable_scheduleCallback,je=t.unstable_cancelCallback,Me=t.unstable_shouldYield,Ne=t.unstable_requestPaint,Pe=t.unstable_now,Fe=t.unstable_getCurrentPriorityLevel,Ie=t.unstable_ImmediatePriority,Le=t.unstable_UserBlockingPriority,Re=t.unstable_NormalPriority,ze=t.unstable_LowPriority,Be=t.unstable_IdlePriority,Ve=t.log,He=t.unstable_setDisableYieldValue,Ue=null,We=null;function Ge(e){if(typeof Ve==`function`&&He(e),We&&typeof We.setStrictMode==`function`)try{We.setStrictMode(Ue,e)}catch{}}var Ke=Math.clz32?Math.clz32:Ye,qe=Math.log,Je=Math.LN2;function Ye(e){return e>>>=0,e===0?32:31-(qe(e)/Je|0)|0}var Xe=256,Ze=262144,Qe=4194304;function $e(e){var t=e&42;if(t!==0)return t;switch(e&-e){case 1:return 1;case 2:return 2;case 4:return 4;case 8:return 8;case 16:return 16;case 32:return 32;case 64:return 64;case 128:return 128;case 256:case 512:case 1024:case 2048:case 4096:case 8192:case 16384:case 32768:case 65536:case 131072:return e&-e;case 262144:case 524288:case 1048576:case 2097152:return e&3932160;case 4194304:case 8388608:case 16777216:case 33554432:return e&62914560;case 67108864:return 67108864;case 0x8000000:return 0x8000000;case 268435456:return 268435456;case 536870912:return 536870912;case 0x40000000:return 0;default:return e}}function et(e,t,n){var r=e.pendingLanes;if(r===0)return 0;var i=0,a=e.suspendedLanes,o=e.pingedLanes;e=e.warmLanes;var s=r&0x7ffffff;return s===0?(s=r&~a,s===0?o===0?n||(n=r&~e,n!==0&&(i=$e(n))):i=$e(o):i=$e(s)):(r=s&~a,r===0?(o&=s,o===0?n||(n=s&~e,n!==0&&(i=$e(n))):i=$e(o)):i=$e(r)),i===0?0:t!==0&&t!==i&&(t&a)===0&&(a=i&-i,n=t&-t,a>=n||a===32&&n&4194048)?t:i}function tt(e,t){return(e.pendingLanes&~(e.suspendedLanes&~e.pingedLanes)&t)===0}function nt(e,t){t&8&&(t|=t&32);var n=e.entangledLanes;if(n!==0)for(e=e.entanglements,n&=t;0<n;){var r=31-Ke(n),i=1<<r;t|=e[r],n&=~i}return t}function rt(e,t){switch(e){case 1:case 2:case 4:case 8:case 64:return t+250;case 16:case 32:case 128:case 256:case 512:case 1024:case 2048:case 4096:case 8192:case 16384:case 32768:case 65536:case 131072:case 262144:case 524288:case 1048576:case 2097152:return t+5e3;default:return-1}}function it(){var e=Qe;return Qe<<=1,!(Qe&62914560)&&(Qe=4194304),e}function at(e){for(var t=[],n=0;31>n;n++)t.push(e);return t}function ot(e,t){e.pendingLanes|=t,t!==268435456&&(e.suspendedLanes=0,e.pingedLanes=0,e.warmLanes=0)}function st(e,t,n,r,i,a){var o=e.pendingLanes;e.pendingLanes=n,e.suspendedLanes=0,e.pingedLanes=0,e.warmLanes=0,e.expiredLanes&=n,e.entangledLanes&=n,e.errorRecoveryDisabledLanes&=n,e.shellSuspendCounter=0;var s=e.entanglements,c=e.expirationTimes,l=e.hiddenUpdates;for(n=o&~n;0<n;){var u=31-Ke(n),d=1<<u;s[u]=0,c[u]=-1;var f=l[u];if(f!==null)for(l[u]=null,u=0;u<f.length;u++){var p=f[u];p!==null&&(p.lane&=-536870913)}n&=~d}r!==0&&ct(e,r,0),a!==0&&i===0&&e.tag!==0&&(e.suspendedLanes|=a&~(o&~t))}function ct(e,t,n){e.pendingLanes|=t,e.suspendedLanes&=~t;var r=31-Ke(t);e.entangledLanes|=t,e.entanglements[r]=e.entanglements[r]|0x40000000|n&261930}function lt(e,t){var n=e.entangledLanes|=t;for(e=e.entanglements;n;){var r=31-Ke(n),i=1<<r;i&t|e[r]&t&&(e[r]|=t),n&=~i}}function ut(e,t){var n=t&-t;return n=n&42?1:dt(n),(n&(e.suspendedLanes|t))===0?n:0}function dt(e){switch(e){case 2:e=1;break;case 8:e=4;break;case 32:e=16;break;case 256:case 512:case 1024:case 2048:case 4096:case 8192:case 16384:case 32768:case 65536:case 131072:case 262144:case 524288:case 1048576:case 2097152:case 4194304:case 8388608:case 16777216:case 33554432:e=128;break;case 268435456:e=0x8000000;break;default:e=0}return e}function ft(e){return e&=-e,2<e?8<e?e&0x7ffffff?32:268435456:8:2}function pt(){var e=H.p;return e===0?(e=window.event,e===void 0?32:wh(e.type)):e}function mt(e,t){var n=H.p;try{return H.p=e,t()}finally{H.p=n}}var ht=Math.random().toString(36).slice(2),gt=`__reactFiber$`+ht,_t=`__reactProps$`+ht,vt=`__reactContainer$`+ht,yt=`__reactEvents$`+ht,bt=`__reactListeners$`+ht,xt=`__reactHandles$`+ht,St=`__reactResources$`+ht,Ct=`__reactMarker$`+ht,wt=`__reactLoad$`+ht;function Tt(e){delete e[gt],delete e[_t],delete e[bt],delete e[xt]}function Et(e){var t;if(t=e[gt])return t;for(var n=e.parentNode;n;){if(t=n[vt]||n[gt]){if(n=t.alternate,t.child!==null||n!==null&&n.child!==null)for(e=pm(e);e!==null;){if(n=e[gt])return n;e=pm(e)}return t}e=n,n=e.parentNode}return null}function Dt(e){if(e=e[gt]||e[vt]){var t=e.tag;if(t===5||t===6||t===13||t===31||t===26||t===27||t===3)return e}return null}function Ot(e){var t=e.tag;if(t===5||t===26||t===27||t===6)return e.stateNode;throw Error(o(33))}function kt(e){var t=e[St];return t||=e[St]={hoistableStyles:new Map,hoistableScripts:new Map}}function At(e){e[Ct]=!0}function jt(e){e[wt]=void 0}var Mt=new Set,Nt={};function Pt(e,t){Ft(e,t),Ft(e+`Capture`,t)}function Ft(e,t){for(Nt[e]=t,e=0;e<t.length;e++)Mt.add(t[e])}var It=RegExp(`^[:A-Z_a-z\\u00C0-\\u00D6\\u00D8-\\u00F6\\u00F8-\\u02FF\\u0370-\\u037D\\u037F-\\u1FFF\\u200C-\\u200D\\u2070-\\u218F\\u2C00-\\u2FEF\\u3001-\\uD7FF\\uF900-\\uFDCF\\uFDF0-\\uFFFD][:A-Z_a-z\\u00C0-\\u00D6\\u00D8-\\u00F6\\u00F8-\\u02FF\\u0370-\\u037D\\u037F-\\u1FFF\\u200C-\\u200D\\u2070-\\u218F\\u2C00-\\u2FEF\\u3001-\\uD7FF\\uF900-\\uFDCF\\uFDF0-\\uFFFD\\-.0-9\\u00B7\\u0300-\\u036F\\u203F-\\u2040]*$`),Lt={},Rt={};function zt(e){return ke.call(Rt,e)?!0:ke.call(Lt,e)?!1:It.test(e)?Rt[e]=!0:(Lt[e]=!0,!1)}var Bt=!1;function Vt(){var e=Bt;return Bt=!1,e}function Ht(e,t,n){if(zt(t)){if(n===null)e.removeAttribute(t);else{switch(typeof n){case`undefined`:case`function`:case`symbol`:e.removeAttribute(t);return;case`boolean`:var r=t.toLowerCase().slice(0,5);if(r!==`data-`&&r!==`aria-`){e.removeAttribute(t);return}}e.setAttribute(t,n)}}}function Ut(e,t,n){if(n===null)e.removeAttribute(t);else{switch(typeof n){case`undefined`:case`function`:case`symbol`:case`boolean`:e.removeAttribute(t);return}e.setAttribute(t,n)}}function Wt(e,t,n,r){if(r===null)e.removeAttribute(n);else{switch(typeof r){case`undefined`:case`function`:case`symbol`:case`boolean`:e.removeAttribute(n);return}e.setAttributeNS(t,n,r)}}function Gt(e){switch(typeof e){case`bigint`:case`boolean`:case`number`:case`string`:case`undefined`:case`object`:return e;default:return``}}function Kt(e){var t=e.type;return(e=e.nodeName)&&e.toLowerCase()===`input`&&(t===`checkbox`||t===`radio`)}function qt(e,t,n){var r=Object.getOwnPropertyDescriptor(e.constructor.prototype,t);if(!e.hasOwnProperty(t)&&r!==void 0&&typeof r.get==`function`&&typeof r.set==`function`){var i=r.get,a=r.set;return Object.defineProperty(e,t,{configurable:!0,get:function(){return i.call(this)},set:function(e){n=``+e,a.call(this,e)}}),Object.defineProperty(e,t,{enumerable:r.enumerable}),{getValue:function(){return n},setValue:function(e){n=``+e},stopTracking:function(){e._valueTracker=null,delete e[t]}}}}function Jt(e){if(!e._valueTracker){var t=Kt(e)?`checked`:`value`;e._valueTracker=qt(e,t,``+e[t])}}function Yt(e){if(!e)return!1;var t=e._valueTracker;if(!t)return!0;var n=t.getValue(),r=``;return e&&(r=Kt(e)?e.checked?`true`:`false`:e.value),e=r,e!==n&&(t.setValue(e),!0)}var Xt=/[\n"\\]/g;function Zt(e){return e.replace(Xt,function(e){return`\\`+e.charCodeAt(0).toString(16)+` `})}function Qt(e,t,n,r,i,a,o,s){e.name=``,o!=null&&typeof o!=`function`&&typeof o!=`symbol`&&typeof o!=`boolean`?e.type=o:e.removeAttribute(`type`),t==null?o!==`submit`&&o!==`reset`||e.removeAttribute(`value`):o===`number`?(t===0&&e.value===``||e.value!=t)&&(e.value=``+Gt(t)):e.value!==``+Gt(t)&&(e.value=``+Gt(t)),t==null?n==null?r!=null&&e.removeAttribute(`value`):en(e,Gt(n)):o===`number`&&e.value==t?en(e,Gt(e.value)):en(e,Gt(t)),i==null&&a!=null&&(e.defaultChecked=!!a),i!=null&&(e.checked=i&&typeof i!=`function`&&typeof i!=`symbol`),s!=null&&typeof s!=`function`&&typeof s!=`symbol`&&typeof s!=`boolean`?e.name=``+Gt(s):e.removeAttribute(`name`)}function $t(e,t,n,r,i,a,o,s){if(a!=null&&typeof a!=`function`&&typeof a!=`symbol`&&typeof a!=`boolean`&&(e.type=a),t!=null||n!=null){if(!(a!==`submit`&&a!==`reset`||t!=null)){Jt(e);return}n=n==null?``:``+Gt(n),t=t==null?n:``+Gt(t),s||t===e.value||(e.value=t),e.defaultValue=t}r??=i,r=typeof r!=`function`&&typeof r!=`symbol`&&!!r,e.checked=s?e.checked:!!r,e.defaultChecked=!!r,o!=null&&typeof o!=`function`&&typeof o!=`symbol`&&typeof o!=`boolean`&&(e.name=o),Jt(e)}function en(e,t){e.defaultValue!==``+t&&(e.defaultValue=``+t)}function tn(e,t,n,r){if(e=e.options,t){t={};for(var i=0;i<n.length;i++)t[`$`+n[i]]=!0;for(n=0;n<e.length;n++)i=t.hasOwnProperty(`$`+e[n].value),e[n].selected!==i&&(e[n].selected=i),i&&r&&(e[n].defaultSelected=!0)}else{for(n=``+Gt(n),t=null,i=0;i<e.length;i++){if(e[i].value===n){e[i].selected=!0,r&&(e[i].defaultSelected=!0);return}t!==null||e[i].disabled||(t=e[i])}t!==null&&(t.selected=!0)}}function nn(e,t,n){t!=null&&(t=``+Gt(t),t!==e.value&&(e.value=t),n==null)?e.defaultValue!==t&&(e.defaultValue=t):e.defaultValue=n==null?``:``+Gt(n)}function rn(e,t,n,r){if(t==null){if(r!=null){if(n!=null)throw Error(o(92));if(le(r)){if(1<r.length)throw Error(o(93));r=r[0]}n=r}n??=``,t=n}n=Gt(t),e.defaultValue=n,r=e.textContent,r===n&&r!==``&&r!==null&&(e.value=r),Jt(e)}function an(e,t){if(t){var n=e.firstChild;if(n&&n===e.lastChild&&n.nodeType===3){n.nodeValue=t;return}}e.textContent=t}var on=new Set(`animationIterationCount aspectRatio borderImageOutset borderImageSlice borderImageWidth boxFlex boxFlexGroup boxOrdinalGroup columnCount columns flex flexGrow flexPositive flexShrink flexNegative flexOrder gridArea gridRow gridRowEnd gridRowSpan gridRowStart gridColumn gridColumnEnd gridColumnSpan gridColumnStart fontWeight lineClamp lineHeight opacity order orphans scale tabSize widows zIndex zoom fillOpacity floodOpacity stopOpacity strokeDasharray strokeDashoffset strokeMiterlimit strokeOpacity strokeWidth MozAnimationIterationCount MozBoxFlex MozBoxFlexGroup MozLineClamp msAnimationIterationCount msFlex msZoom msFlexGrow msFlexNegative msFlexOrder msFlexPositive msFlexShrink msGridColumn msGridColumnSpan msGridRow msGridRowSpan WebkitAnimationIterationCount WebkitBoxFlex WebKitBoxFlexGroup WebkitBoxOrdinalGroup WebkitColumnCount WebkitColumns WebkitFlex WebkitFlexGrow WebkitFlexPositive WebkitFlexShrink WebkitLineClamp`.split(` `));function sn(e,t,n){var r=t.indexOf(`--`)===0;n==null||typeof n==`boolean`||n===``?r?e.setProperty(t,``):t===`float`?e.cssFloat=``:e[t]=``:r?e.setProperty(t,n):typeof n!=`number`||n===0||on.has(t)?t===`float`?e.cssFloat=n:e[t]=(``+n).trim():e[t]=n+`px`}function cn(e,t,n){if(t!=null&&typeof t!=`object`)throw Error(o(62));if(e=e.style,n!=null){for(var r in n)!n.hasOwnProperty(r)||t!=null&&t.hasOwnProperty(r)||(r.indexOf(`--`)===0?e.setProperty(r,``):r===`float`?e.cssFloat=``:e[r]=``,Bt=!0);for(var i in t)r=t[i],t.hasOwnProperty(i)&&n[i]!==r&&(sn(e,i,r),Bt=!0)}else for(var a in t)t.hasOwnProperty(a)&&sn(e,a,t[a])}function ln(e){if(e.indexOf(`-`)===-1)return!1;switch(e){case`annotation-xml`:case`color-profile`:case`font-face`:case`font-face-src`:case`font-face-uri`:case`font-face-format`:case`font-face-name`:case`missing-glyph`:return!1;default:return!0}}var un=new Map([[`acceptCharset`,`accept-charset`],[`htmlFor`,`for`],[`httpEquiv`,`http-equiv`],[`crossOrigin`,`crossorigin`],[`accentHeight`,`accent-height`],[`alignmentBaseline`,`alignment-baseline`],[`arabicForm`,`arabic-form`],[`baselineShift`,`baseline-shift`],[`capHeight`,`cap-height`],[`clipPath`,`clip-path`],[`clipRule`,`clip-rule`],[`colorInterpolation`,`color-interpolation`],[`colorInterpolationFilters`,`color-interpolation-filters`],[`colorProfile`,`color-profile`],[`colorRendering`,`color-rendering`],[`dominantBaseline`,`dominant-baseline`],[`enableBackground`,`enable-background`],[`fillOpacity`,`fill-opacity`],[`fillRule`,`fill-rule`],[`floodColor`,`flood-color`],[`floodOpacity`,`flood-opacity`],[`fontFamily`,`font-family`],[`fontSize`,`font-size`],[`fontSizeAdjust`,`font-size-adjust`],[`fontStretch`,`font-stretch`],[`fontStyle`,`font-style`],[`fontVariant`,`font-variant`],[`fontWeight`,`font-weight`],[`glyphName`,`glyph-name`],[`glyphOrientationHorizontal`,`glyph-orientation-horizontal`],[`glyphOrientationVertical`,`glyph-orientation-vertical`],[`horizAdvX`,`horiz-adv-x`],[`horizOriginX`,`horiz-origin-x`],[`imageRendering`,`image-rendering`],[`letterSpacing`,`letter-spacing`],[`lightingColor`,`lighting-color`],[`markerEnd`,`marker-end`],[`markerMid`,`marker-mid`],[`markerStart`,`marker-start`],[`maskType`,`mask-type`],[`overlinePosition`,`overline-position`],[`overlineThickness`,`overline-thickness`],[`paintOrder`,`paint-order`],[`panose-1`,`panose-1`],[`pointerEvents`,`pointer-events`],[`renderingIntent`,`rendering-intent`],[`shapeRendering`,`shape-rendering`],[`stopColor`,`stop-color`],[`stopOpacity`,`stop-opacity`],[`strikethroughPosition`,`strikethrough-position`],[`strikethroughThickness`,`strikethrough-thickness`],[`strokeDasharray`,`stroke-dasharray`],[`strokeDashoffset`,`stroke-dashoffset`],[`strokeLinecap`,`stroke-linecap`],[`strokeLinejoin`,`stroke-linejoin`],[`strokeMiterlimit`,`stroke-miterlimit`],[`strokeOpacity`,`stroke-opacity`],[`strokeWidth`,`stroke-width`],[`textAnchor`,`text-anchor`],[`textDecoration`,`text-decoration`],[`textRendering`,`text-rendering`],[`transformOrigin`,`transform-origin`],[`underlinePosition`,`underline-position`],[`underlineThickness`,`underline-thickness`],[`unicodeBidi`,`unicode-bidi`],[`unicodeRange`,`unicode-range`],[`unitsPerEm`,`units-per-em`],[`vAlphabetic`,`v-alphabetic`],[`vHanging`,`v-hanging`],[`vIdeographic`,`v-ideographic`],[`vMathematical`,`v-mathematical`],[`vectorEffect`,`vector-effect`],[`vertAdvY`,`vert-adv-y`],[`vertOriginX`,`vert-origin-x`],[`vertOriginY`,`vert-origin-y`],[`wordSpacing`,`word-spacing`],[`writingMode`,`writing-mode`],[`xmlnsXlink`,`xmlns:xlink`],[`xHeight`,`x-height`]]),dn=/^[\u0000-\u001F ]*j[\r\n\t]*a[\r\n\t]*v[\r\n\t]*a[\r\n\t]*s[\r\n\t]*c[\r\n\t]*r[\r\n\t]*i[\r\n\t]*p[\r\n\t]*t[\r\n\t]*:/i;function fn(e){return dn.test(``+e)?`javascript:throw new Error('React has blocked a javascript: URL as a security precaution.')`:e}function pn(){}var mn=null;function hn(e){return e=e.target||e.srcElement||window,e.correspondingUseElement&&(e=e.correspondingUseElement),e.nodeType===3?e.parentNode:e}var gn=null,_n=null;function vn(e){var t=Dt(e);if(t&&(e=t.stateNode)){var n=e[_t]||null;switch(e=t.stateNode,t.type){case`input`:if(Qt(e,n.value,n.defaultValue,n.defaultValue,n.checked,n.defaultChecked,n.type,n.name),t=n.name,n.type===`radio`&&t!=null){for(n=e;n.parentNode;)n=n.parentNode;for(n=n.querySelectorAll(`input[name="`+Zt(``+t)+`"][type="radio"]`),t=0;t<n.length;t++){var r=n[t];if(r!==e&&r.form===e.form){var i=r[_t]||null;if(!i)throw Error(o(90));Qt(r,i.value,i.defaultValue,i.defaultValue,i.checked,i.defaultChecked,i.type,i.name)}}for(t=0;t<n.length;t++)r=n[t],r.form===e.form&&Yt(r)}break;case`textarea`:nn(e,n.value,n.defaultValue);break;case`select`:t=n.value,t!=null&&tn(e,!!n.multiple,t,!1)}}}var yn=!1;function bn(e,t,n){if(yn)return e(t,n);yn=!0;try{return e(t)}finally{if(yn=!1,(gn!==null||_n!==null)&&(Ld(),gn&&(t=gn,e=_n,_n=gn=null,vn(t),e)))for(t=0;t<e.length;t++)vn(e[t])}}function xn(e,t){var n=e.stateNode;if(n===null)return null;var r=n[_t]||null;if(r===null)return null;switch(n=r[t],t){case`onClick`:case`onClickCapture`:case`onDoubleClick`:case`onDoubleClickCapture`:case`onMouseDown`:case`onMouseDownCapture`:case`onMouseMove`:case`onMouseMoveCapture`:case`onMouseUp`:case`onMouseUpCapture`:case`onMouseEnter`:(r=!r.disabled)||(e=e.type,r=e!==`button`&&e!==`input`&&e!==`select`&&e!==`textarea`),e=!r;break;default:e=!1}if(e)return null;if(n&&typeof n!=`function`)throw Error(o(231,t,typeof n));return n}var Sn=typeof window<`u`&&window.document!==void 0&&window.document.createElement!==void 0,Cn=!1;if(Sn)try{var wn={};Object.defineProperty(wn,"passive",{get:function(){Cn=!0}}),window.addEventListener(`test`,wn,wn),window.removeEventListener(`test`,wn,wn)}catch{Cn=!1}var G=null,Tn=null,En=null;function K(){if(En)return En;var e,t=Tn,n=t.length,r,i=`value`in G?G.value:G.textContent,a=i.length;for(e=0;e<n&&t[e]===i[e];e++);var o=n-e;for(r=1;r<=o&&t[n-r]===i[a-r];r++);return En=i.slice(e,1<r?1-r:void 0)}function Dn(e){var t=e.keyCode;return`charCode`in e?(e=e.charCode,e===0&&t===13&&(e=13)):e=t,e===10&&(e=13),32<=e||e===13?e:0}function On(){return!0}function kn(){return!1}function An(e){function t(t,n,r,i,a){for(var o in this._reactName=t,this._targetInst=r,this.type=n,this.nativeEvent=i,this.target=a,this.currentTarget=null,e)e.hasOwnProperty(o)&&(t=e[o],this[o]=t?t(i):i[o]);return this.isDefaultPrevented=(i.defaultPrevented==null?!1===i.returnValue:i.defaultPrevented)?On:kn,this.isPropagationStopped=kn,this}return D(t.prototype,{preventDefault:function(){this.defaultPrevented=!0;var e=this.nativeEvent;e&&(e.preventDefault?e.preventDefault():typeof e.returnValue!=`unknown`&&(e.returnValue=!1),this.isDefaultPrevented=On)},stopPropagation:function(){var e=this.nativeEvent;e&&(e.stopPropagation?e.stopPropagation():typeof e.cancelBubble!=`unknown`&&(e.cancelBubble=!0),this.isPropagationStopped=On)},persist:function(){},isPersistent:On}),t}var jn={eventPhase:0,bubbles:0,cancelable:0,timeStamp:function(e){return e.timeStamp||Date.now()},defaultPrevented:0,isTrusted:0},Mn=An(jn),q=D({},jn,{view:0,detail:0}),Nn=An(q),Pn,Fn,In,Ln=D({},q,{screenX:0,screenY:0,clientX:0,clientY:0,pageX:0,pageY:0,ctrlKey:0,shiftKey:0,altKey:0,metaKey:0,getModifierState:Jn,button:0,buttons:0,relatedTarget:function(e){return e.relatedTarget===void 0?e.fromElement===e.srcElement?e.toElement:e.fromElement:e.relatedTarget},movementX:function(e){return`movementX`in e?e.movementX:(e!==In&&(In&&e.type===`mousemove`?(Pn=e.screenX-In.screenX,Fn=e.screenY-In.screenY):Fn=Pn=0,In=e),Pn)},movementY:function(e){return`movementY`in e?e.movementY:Fn}}),Rn=An(Ln),zn=An(D({},Ln,{dataTransfer:0})),Bn=An(D({},q,{relatedTarget:0})),Vn=An(D({},jn,{animationName:0,elapsedTime:0,pseudoElement:0})),Hn=An(D({},jn,{clipboardData:function(e){return`clipboardData`in e?e.clipboardData:window.clipboardData}})),Un=An(D({},jn,{data:0})),Wn={Esc:`Escape`,Spacebar:` `,Left:`ArrowLeft`,Up:`ArrowUp`,Right:`ArrowRight`,Down:`ArrowDown`,Del:`Delete`,Win:`OS`,Menu:`ContextMenu`,Apps:`ContextMenu`,Scroll:`ScrollLock`,MozPrintableKey:`Unidentified`},Gn={8:`Backspace`,9:`Tab`,12:`Clear`,13:`Enter`,16:`Shift`,17:`Control`,18:`Alt`,19:`Pause`,20:`CapsLock`,27:`Escape`,32:` `,33:`PageUp`,34:`PageDown`,35:`End`,36:`Home`,37:`ArrowLeft`,38:`ArrowUp`,39:`ArrowRight`,40:`ArrowDown`,45:`Insert`,46:`Delete`,112:`F1`,113:`F2`,114:`F3`,115:`F4`,116:`F5`,117:`F6`,118:`F7`,119:`F8`,120:`F9`,121:`F10`,122:`F11`,123:`F12`,144:`NumLock`,145:`ScrollLock`,224:`Meta`},Kn={Alt:`altKey`,Control:`ctrlKey`,Meta:`metaKey`,Shift:`shiftKey`};function qn(e){var t=this.nativeEvent;return t.getModifierState?t.getModifierState(e):(e=Kn[e])?!!t[e]:!1}function Jn(){return qn}var Yn=An(D({},q,{key:function(e){if(e.key){var t=Wn[e.key]||e.key;if(t!==`Unidentified`)return t}return e.type===`keypress`?(e=Dn(e),e===13?`Enter`:String.fromCharCode(e)):e.type===`keydown`||e.type===`keyup`?Gn[e.keyCode]||`Unidentified`:``},code:0,location:0,ctrlKey:0,shiftKey:0,altKey:0,metaKey:0,repeat:0,locale:0,getModifierState:Jn,charCode:function(e){return e.type===`keypress`?Dn(e):0},keyCode:function(e){return e.type===`keydown`||e.type===`keyup`?e.keyCode:0},which:function(e){return e.type===`keypress`?Dn(e):e.type===`keydown`||e.type===`keyup`?e.keyCode:0}})),Xn=An(D({},Ln,{pointerId:0,width:0,height:0,pressure:0,tangentialPressure:0,tiltX:0,tiltY:0,twist:0,pointerType:0,isPrimary:0})),Zn=An(D({},jn,{submitter:0})),Qn=An(D({},q,{touches:0,targetTouches:0,changedTouches:0,altKey:0,metaKey:0,ctrlKey:0,shiftKey:0,getModifierState:Jn})),$n=An(D({},jn,{propertyName:0,elapsedTime:0,pseudoElement:0})),er=An(D({},Ln,{deltaX:function(e){return`deltaX`in e?e.deltaX:`wheelDeltaX`in e?-e.wheelDeltaX:0},deltaY:function(e){return`deltaY`in e?e.deltaY:`wheelDeltaY`in e?-e.wheelDeltaY:`wheelDelta`in e?-e.wheelDelta:0},deltaZ:0,deltaMode:0})),tr=An(D({},jn,{newState:0,oldState:0,source:0})),nr=[9,13,27,32],rr=Sn&&`CompositionEvent`in window,ir=null;Sn&&`documentMode`in document&&(ir=document.documentMode);var ar=Sn&&`TextEvent`in window&&!ir,or=Sn&&(!rr||ir&&8<ir&&11>=ir),sr=` `,cr=!1;function lr(e,t){switch(e){case`keyup`:return nr.indexOf(t.keyCode)!==-1;case`keydown`:return t.keyCode!==229;case`keypress`:case`mousedown`:case`focusout`:return!0;default:return!1}}function ur(e){return e=e.detail,typeof e==`object`&&`data`in e?e.data:null}var dr=!1;function fr(e,t){switch(e){case`compositionend`:return ur(t);case`keypress`:return t.which===32?(cr=!0,sr):null;case`textInput`:return e=t.data,e===sr&&cr?null:e;default:return null}}function pr(e,t){if(dr)return e===`compositionend`||!rr&&lr(e,t)?(e=K(),En=Tn=G=null,dr=!1,e):null;switch(e){case`paste`:return null;case`keypress`:if(!(t.ctrlKey||t.altKey||t.metaKey)||t.ctrlKey&&t.altKey){if(t.char&&1<t.char.length)return t.char;if(t.which)return String.fromCharCode(t.which)}return null;case`compositionend`:return or&&t.locale!==`ko`?null:t.data;default:return null}}var mr={color:!0,date:!0,datetime:!0,"datetime-local":!0,email:!0,month:!0,number:!0,password:!0,range:!0,search:!0,tel:!0,text:!0,time:!0,url:!0,week:!0};function hr(e){var t=e&&e.nodeName&&e.nodeName.toLowerCase();return t===`input`?!!mr[e.type]:t===`textarea`}function gr(e,t,n,r){gn?_n?_n.push(r):_n=[r]:gn=r,t=Jf(t,`onChange`),0<t.length&&(n=new Mn(`onChange`,`change`,null,n,r),e.push({event:n,listeners:t}))}var _r=null,vr=null;function yr(e){Bf(e,0)}function br(e){if(Yt(Ot(e)))return e}function xr(e,t){if(e===`change`)return t}var Sr=!1;if(Sn){var Cr;if(Sn){var wr=`oninput`in document;if(!wr){var Tr=document.createElement(`div`);Tr.setAttribute(`oninput`,`return;`),wr=typeof Tr.oninput==`function`}Cr=wr}else Cr=!1;Sr=Cr&&(!document.documentMode||9<document.documentMode)}function Er(){_r&&(_r.detachEvent(`onpropertychange`,Dr),vr=_r=null)}function Dr(e){if(e.propertyName===`value`&&br(vr)){var t=[];gr(t,vr,e,hn(e)),bn(yr,t)}}function Or(e,t,n){e===`focusin`?(Er(),_r=t,vr=n,_r.attachEvent(`onpropertychange`,Dr)):e===`focusout`&&Er()}function kr(e){if(e===`selectionchange`||e===`keyup`||e===`keydown`)return br(vr)}function Ar(e,t){if(e===`click`)return br(t)}function jr(e,t){if(e===`input`||e===`change`)return br(t)}function Mr(e,t){return e===t&&(e!==0||1/e==1/t)||e!==e&&t!==t}var Nr=typeof Object.is==`function`?Object.is:Mr;function Pr(e,t){if(Nr(e,t))return!0;if(typeof e!=`object`||!e||typeof t!=`object`||!t)return!1;var n=Object.keys(e),r=Object.keys(t);if(n.length!==r.length)return!1;for(r=0;r<n.length;r++){var i=n[r];if(!ke.call(t,i)||!Nr(e[i],t[i]))return!1}return!0}function Fr(e){if(e||=typeof document<`u`?document:void 0,e===void 0)return null;try{return e.activeElement||e.body}catch{return e.body}}function Ir(e){for(;e&&e.firstChild;)e=e.firstChild;return e}function Lr(e,t){var n=Ir(e);e=0;for(var r;n;){if(n.nodeType===3){if(r=e+n.textContent.length,e<=t&&r>=t)return{node:n,offset:t-e};e=r}e:{for(;n;){if(n.nextSibling){n=n.nextSibling;break e}n=n.parentNode}n=void 0}n=Ir(n)}}function Rr(e,t){return e&&t?e===t?!0:e&&e.nodeType===3?!1:t&&t.nodeType===3?Rr(e,t.parentNode):`contains`in e?e.contains(t):e.compareDocumentPosition?!!(e.compareDocumentPosition(t)&16):!1:!1}function zr(e){e=e!=null&&e.ownerDocument!=null&&e.ownerDocument.defaultView!=null?e.ownerDocument.defaultView:window;for(var t=Fr(e.document);t instanceof e.HTMLIFrameElement;){try{var n=typeof t.contentWindow.location.href==`string`}catch{n=!1}if(n)e=t.contentWindow;else break;t=Fr(e.document)}return t}function Br(e){var t=e&&e.nodeName&&e.nodeName.toLowerCase();return t&&(t===`input`&&(e.type===`text`||e.type===`search`||e.type===`tel`||e.type===`url`||e.type===`password`)||t===`textarea`||e.contentEditable===`true`)}var Vr=Sn&&`documentMode`in document&&11>=document.documentMode,Hr=null,Ur=null,Wr=null,Gr=!1;function Kr(e,t,n){var r=n.window===n?n.document:n.nodeType===9?n:n.ownerDocument;Gr||Hr==null||Hr!==Fr(r)||(r=Hr,`selectionStart`in r&&Br(r)?r={start:r.selectionStart,end:r.selectionEnd}:(r=(r.ownerDocument&&r.ownerDocument.defaultView||window).getSelection(),r={anchorNode:r.anchorNode,anchorOffset:r.anchorOffset,focusNode:r.focusNode,focusOffset:r.focusOffset}),Wr&&Pr(Wr,r)||(Wr=r,r=Jf(Ur,`onSelect`),0<r.length&&(t=new Mn(`onSelect`,`select`,null,t,n),e.push({event:t,listeners:r}),t.target=Hr)))}function qr(e,t){var n={};return n[e.toLowerCase()]=t.toLowerCase(),n[`Webkit`+e]=`webkit`+t,n[`Moz`+e]=`moz`+t,n}var Jr={animationend:qr(`Animation`,`AnimationEnd`),animationiteration:qr(`Animation`,`AnimationIteration`),animationstart:qr(`Animation`,`AnimationStart`),transitionrun:qr(`Transition`,`TransitionRun`),transitionstart:qr(`Transition`,`TransitionStart`),transitioncancel:qr(`Transition`,`TransitionCancel`),transitionend:qr(`Transition`,`TransitionEnd`)},Yr={},Xr={};Sn&&(Xr=document.createElement(`div`).style,`AnimationEvent`in window||(delete Jr.animationend.animation,delete Jr.animationiteration.animation,delete Jr.animationstart.animation),`TransitionEvent`in window||delete Jr.transitionend.transition);function Zr(e){if(Yr[e])return Yr[e];if(!Jr[e])return e;var t=Jr[e],n;for(n in t)if(t.hasOwnProperty(n)&&n in Xr)return Yr[e]=t[n];return e}var Qr=Zr(`animationend`),$r=Zr(`animationiteration`),ei=Zr(`animationstart`),ti=Zr(`transitionrun`),ni=Zr(`transitionstart`),ri=Zr(`transitioncancel`),ii=Zr(`transitionend`),ai=new Map,oi=`abort auxClick beforeToggle cancel canPlay canPlayThrough click close contextMenu copy cut drag dragEnd dragEnter dragExit dragLeave dragOver dragStart drop durationChange emptied encrypted ended error fullscreenChange fullscreenError gotPointerCapture input invalid keyDown keyPress keyUp load loadedData loadedMetadata loadStart lostPointerCapture mouseDown mouseMove mouseOut mouseOver mouseUp paste pause play playing pointerCancel pointerDown pointerMove pointerOut pointerOver pointerUp progress rateChange reset resize seeked seeking stalled submit suspend timeUpdate touchCancel touchEnd touchStart volumeChange scroll toggle touchMove waiting wheel`.split(` `);oi.push(`scrollEnd`);function si(e,t){ai.set(e,t),Pt(t,[e])}var ci=0;function li(e,t){if(e.name!=null&&e.name!==`auto`)return e.name;if(t.autoName!==null)return t.autoName;e=vd.identifierPrefix;var n=ci++;return e=`_`+e+`t_`+n.toString(32)+`_`,t.autoName=e}function ui(e){if(e==null||typeof e==`string`)return e;var t=null,n=Ed;if(n!==null)for(var r=0;r<n.length;r++){var i=e[n[r]];if(i!=null){if(i===`none`)return`none`;t=t==null?i:t+(` `+i)}}return t??e.default}function di(e,t){return e=ui(e),t=ui(t),t==null?e===`auto`?null:e:t===`auto`?null:t}var fi=typeof reportError==`function`?reportError:function(e){if(typeof window==`object`&&typeof window.ErrorEvent==`function`){var t=new window.ErrorEvent(`error`,{bubbles:!0,cancelable:!0,message:typeof e==`object`&&e&&typeof e.message==`string`?String(e.message):String(e),error:e});if(!window.dispatchEvent(t))return}else if(typeof process==`object`&&typeof process.emit==`function`){process.emit(`uncaughtException`,e);return}console.error(e)},pi=[],mi=0,hi=0;function gi(){for(var e=mi,t=hi=mi=0;t<e;){var n=pi[t];pi[t++]=null;var r=pi[t];pi[t++]=null;var i=pi[t];pi[t++]=null;var a=pi[t];if(pi[t++]=null,r!==null&&i!==null){var o=r.pending;o===null?i.next=i:(i.next=o.next,o.next=i),r.pending=i}a!==0&&bi(n,i,a)}}function _i(e,t,n,r){pi[mi++]=e,pi[mi++]=t,pi[mi++]=n,pi[mi++]=r,hi|=r,e.lanes|=r,e=e.alternate,e!==null&&(e.lanes|=r)}function vi(e,t,n,r){return _i(e,t,n,r),xi(e)}function yi(e,t){return _i(e,null,null,t),xi(e)}function bi(e,t,n){e.lanes|=n;var r=e.alternate;r!==null&&(r.lanes|=n);for(var i=!1,a=e.return;a!==null;)a.childLanes|=n,r=a.alternate,r!==null&&(r.childLanes|=n),a.tag===22&&(e=a.stateNode,e===null||e._visibility&1||(i=!0)),e=a,a=a.return;return e.tag===3?(a=e.stateNode,i&&t!==null&&(i=31-Ke(n),e=a.hiddenUpdates,r=e[i],r===null?e[i]=[t]:r.push(t),t.lane=n|536870912),a):null}function xi(e){if(50<Dd)throw Dd=0,Od=null,Error(o(185));for(var t=e.return;t!==null;)e=t,t=e.return;return e.tag===3?e.stateNode:null}var Si={};function Ci(e,t,n,r){this.tag=e,this.key=n,this.sibling=this.child=this.return=this.stateNode=this.type=this.elementType=null,this.index=0,this.refCleanup=this.ref=null,this.pendingProps=t,this.dependencies=this.memoizedState=this.updateQueue=this.memoizedProps=null,this.mode=r,this.subtreeFlags=this.flags=0,this.deletions=null,this.childLanes=this.lanes=0,this.alternate=null}function wi(e,t,n,r){return new Ci(e,t,n,r)}function Ti(e){return e=e.prototype,!(!e||!e.isReactComponent)}function Ei(e,t){var n=e.alternate;return n===null?(n=wi(e.tag,t,e.key,e.mode),n.elementType=e.elementType,n.type=e.type,n.stateNode=e.stateNode,n.alternate=e,e.alternate=n):(n.pendingProps=t,n.type=e.type,n.flags=0,n.subtreeFlags=0,n.deletions=null),n.flags=e.flags&0x47f00000,n.childLanes=e.childLanes,n.lanes=e.lanes,n.child=e.child,n.memoizedProps=e.memoizedProps,n.memoizedState=e.memoizedState,n.updateQueue=e.updateQueue,t=e.dependencies,n.dependencies=t===null?null:{lanes:t.lanes,firstContext:t.firstContext},n.sibling=e.sibling,n.index=e.index,n.ref=e.ref,n.refCleanup=e.refCleanup,n}function Di(e,t){e.flags&=0x47f00002;var n=e.alternate;return n===null?(e.childLanes=0,e.lanes=t,e.child=null,e.subtreeFlags=0,e.memoizedProps=null,e.memoizedState=null,e.updateQueue=null,e.dependencies=null,e.stateNode=null):(e.childLanes=n.childLanes,e.lanes=n.lanes,e.child=n.child,e.subtreeFlags=0,e.deletions=null,e.memoizedProps=n.memoizedProps,e.memoizedState=n.memoizedState,e.updateQueue=n.updateQueue,e.type=n.type,t=n.dependencies,e.dependencies=t===null?null:{lanes:t.lanes,firstContext:t.firstContext}),e}function Oi(e,t,n,r,i,a){var s=0;if(r=e,typeof r==`function`)Ti(r)&&(s=1);else if(typeof r==`string`)s=Jm(e,n,ge.current)?26:e===`html`||e===`head`||e===`body`?27:5;else e:switch(r){case te:return e=wi(31,n,t,i),e.elementType=te,e.lanes=a,e;case j:return ki(n.children,i,a,t);case M:s=8,i|=24;break;case N:return e=wi(12,n,t,i|2),e.elementType=N,e.lanes=a,e;case I:return e=wi(13,n,t,i),e.elementType=I,e.lanes=a,e;case L:return e=wi(19,n,t,i),e.elementType=L,e.lanes=a,e;case ne:case ie:return e=i|32,e=wi(30,n,t,e),e.elementType=ie,e.lanes=a,e.stateNode={autoName:null,paired:null,clones:null,ref:null},e;default:if(typeof r==`object`&&r)switch(r.$$typeof){case F:s=10;break e;case P:s=9;break e;case ee:s=11;break e;case R:s=14;break e;case z:s=16,r=null;break e}s=29,n=Error(o(130,e===null?`null`:typeof e,``)),r=null}return t=wi(s,n,t,i),t.elementType=e,t.type=r,t.lanes=a,t}function ki(e,t,n,r){return e=wi(7,e,r,t),e.lanes=n,e}function Ai(e,t,n){return e=wi(6,e,null,t),e.lanes=n,e}function ji(e){var t=wi(18,null,null,0);return t.stateNode=e,t}function Mi(e,t,n){return t=wi(4,e.children===null?[]:e.children,e.key,t),t.lanes=n,t.stateNode={containerInfo:e.containerInfo,pendingChildren:null,implementation:e.implementation},t}var Ni=new WeakMap;function Pi(e,t){if(typeof e==`object`&&e){var n=Ni.get(e);return n===void 0?(t={value:e,source:t,stack:Oe(t)},Ni.set(e,t),t):n}return{value:e,source:t,stack:Oe(t)}}var Fi=[],Ii=0,Li=null,Ri=0,zi=[],Bi=0,Vi=null,Hi=1,Ui=``;function Wi(e,t){Fi[Ii++]=Ri,Fi[Ii++]=Li,Li=e,Ri=t}function Gi(e,t,n){zi[Bi++]=Hi,zi[Bi++]=Ui,zi[Bi++]=Vi,Vi=e;var r=Hi;e=Ui;var i=32-Ke(r)-1;r&=~(1<<i),n+=1;var a=32-Ke(t)+i;if(30<a){var o=i-i%5;a=(r&(1<<o)-1).toString(32),r>>=o,i-=o,Hi=1<<32-Ke(t)+i|n<<i|r,Ui=a+e}else Hi=1<<a|n<<i|r,Ui=e}function Ki(e){e.return!==null&&(Wi(e,1),Gi(e,1,0))}function qi(e){for(;e===Li;)Li=Fi[--Ii],Fi[Ii]=null,Ri=Fi[--Ii],Fi[Ii]=null;for(;e===Vi;)Vi=zi[--Bi],zi[Bi]=null,Ui=zi[--Bi],zi[Bi]=null,Hi=zi[--Bi],zi[Bi]=null}function J(e,t){zi[Bi++]=Hi,zi[Bi++]=Ui,zi[Bi++]=Vi,Hi=t.id,Ui=t.overflow,Vi=e}var Ji=null,Yi=null,Xi=!1,Zi=null,Qi=!1,$i=Error(o(519));function ea(e){throw oa(Pi(Error(o(418,1<arguments.length&&arguments[1]!==void 0&&arguments[1]?`text`:`HTML`,``)),e)),$i}function ta(e){var t=e.stateNode,n=e.type,r=e.memoizedProps;switch(t[gt]=e,t[_t]=r,n){case`dialog`:Vf(`cancel`,t),Vf(`close`,t);break;case`iframe`:case`object`:case`embed`:Vf(`load`,t);break;case`video`:case`audio`:for(n=0;n<Rf.length;n++)Vf(Rf[n],t);break;case`source`:Vf(`error`,t);break;case`img`:case`image`:case`link`:Vf(`error`,t),Vf(`load`,t);break;case`details`:Vf(`toggle`,t);break;case`input`:Vf(`invalid`,t),$t(t,r.value,r.defaultValue,r.checked,r.defaultChecked,r.type,r.name,!0);break;case`select`:Vf(`invalid`,t);break;case`textarea`:Vf(`invalid`,t),rn(t,r.value,r.defaultValue,r.children)}n=r.children,typeof n!=`string`&&typeof n!=`number`&&typeof n!=`bigint`||t.textContent===``+n||!0===r.suppressHydrationWarning||ep(t.textContent,n)?(r.popover!=null&&(Vf(`beforetoggle`,t),Vf(`toggle`,t)),r.onScroll!=null&&Vf(`scroll`,t),r.onScrollEnd!=null&&Vf(`scrollend`,t),r.onClick!=null&&(t.onclick=pn),t=!0):t=!1,t||ea(e,!0)}function na(e){for(Ji=e.return;Ji;)switch(Ji.tag){case 5:case 31:case 13:Qi=!1;return;case 27:case 3:Qi=!0;return;default:Ji=Ji.return}}function ra(e){if(e!==Ji)return!1;if(!Xi)return na(e),Xi=!0,!1;var t=e.tag,n;if((n=t!==3&&t!==27)&&((n=t===5)&&(n=e.type,n=n===`form`||n===`button`||mp(e.type,e.memoizedProps)),n=!n),n&&Yi&&ea(e),na(e),t===13){if(e=e.memoizedState,e=e===null?null:e.dehydrated,!e)throw Error(o(317));Yi=fm(e)}else if(t===31){if(e=e.memoizedState,e=e===null?null:e.dehydrated,!e)throw Error(o(317));Yi=fm(e)}else t===27?(t=Yi,Cp(e.type)?(e=dm,dm=null,Yi=e):Yi=t):Yi=Ji?um(e.stateNode.nextSibling):null;return!0}function ia(){Yi=Ji=null,Xi=!1}function aa(){var e=Zi;return e!==null&&(dd===null?dd=e:dd.push.apply(dd,e),Zi=null),e}function oa(e){Zi===null?Zi=[e]:Zi.push(e)}var sa=pe(null),ca=null,la=null;function ua(e,t,n){he(sa,t._currentValue),t._currentValue=n}function da(e){e._currentValue=sa.current,me(sa)}function fa(e,t,n){for(;e!==null;){var r=e.alternate;if((e.childLanes&t)===t?r!==null&&(r.childLanes&t)!==t&&(r.childLanes|=t):(e.childLanes|=t,r!==null&&(r.childLanes|=t)),e===n)break;e=e.return}}function pa(e,t,n,r){var i=e.child;for(i!==null&&(i.return=e);i!==null;){var a=i.dependencies;if(a!==null){var s=i.child;a=a.firstContext;e:for(;a!==null;){var c=a;a=i;for(var l=0;l<t.length;l++)if(c.context===t[l]){a.lanes|=n,c=a.alternate,c!==null&&(c.lanes|=n),fa(a.return,n,e),r||(s=null);break e}a=c.next}}else if(i.tag===18){if(s=i.return,s===null)throw Error(o(341));s.lanes|=n,a=s.alternate,a!==null&&(a.lanes|=n),fa(s,n,e),s=null}else i.tag===13&&i.memoizedState!==null&&i.memoizedState.dehydrated===null?(i.lanes|=n,s=i.alternate,s!==null&&(s.lanes|=n),fa(i.return,n,e),s=i.child,s=s===null?null:s.sibling):s=i.child;if(s!==null)s.return=i;else for(s=i;s!==null;){if(s===e){s=null;break}if(i=s.sibling,i!==null){i.return=s.return,s=i;break}s=s.return}i=s}}function ma(e,t,n,r){e=null;for(var i=t,a=!1;i!==null;){if(!a){if(i.flags&524288)a=!0;else if(i.flags&262144)break}if(i.tag===10){var s=i.alternate;if(s===null)throw Error(o(387));if(s=s.memoizedProps,s!==null){var c=i.type;Nr(i.pendingProps.value,s.value)||(e===null?e=[c]:e.push(c))}}else if(i===ye.current){if(s=i.alternate,s===null)throw Error(o(387));s.memoizedState.memoizedState!==i.memoizedState.memoizedState&&(e===null?e=[ch]:e.push(ch))}i=i.return}return e!==null&&pa(t,e,n,r),t.flags|=262144,e!==null}function ha(e){for(e=e.firstContext;e!==null;){if(!Nr(e.context._currentValue,e.memoizedValue))return!0;e=e.next}return!1}function ga(e){ca=e,la=null,e=e.dependencies,e!==null&&(e.firstContext=null)}function _a(e){return ya(ca,e)}function va(e,t){return ca===null&&ga(e),ya(e,t)}function ya(e,t){var n=t._currentValue;if(t={context:t,memoizedValue:n,next:null},la===null){if(e===null)throw Error(o(308));la=t,e.dependencies={lanes:0,firstContext:t},e.flags|=524288}else la=la.next=t;return n}var ba=typeof AbortController<`u`?AbortController:function(){var e=[],t=this.signal={aborted:!1,addEventListener:function(t,n){e.push(n)}};this.abort=function(){t.aborted=!0,e.forEach(function(e){return e()})}},xa=t.unstable_scheduleCallback,Sa=t.unstable_NormalPriority,Ca={$$typeof:F,Consumer:null,Provider:null,_currentValue:null,_currentValue2:null,_threadCount:0};function wa(){return{controller:new ba,data:new Map,refCount:0}}function Ta(e){e.refCount--,e.refCount===0&&xa(Sa,function(){e.controller.abort()})}function Ea(e,t){if(e.pendingLanes&4194048){var n=e.transitionTypes;for(n===null&&(n=e.transitionTypes=[]),e=0;e<t.length;e++){var r=t[e];n.indexOf(r)===-1&&n.push(r)}}}var Da=null;function Oa(e){var t=e.transitionTypes;return e.transitionTypes=null,t}var ka=null,Aa=0,ja=0,Ma=null;function Na(e,t){if(ka===null){var n=ka=[];Aa=0,ja=Nf(),Ma={status:`pending`,value:void 0,then:function(e){n.push(e)}}}return Aa++,t.then(Pa,Pa),t}function Pa(){if(--Aa===0&&(Da=null,ka!==null)){Ma!==null&&(Ma.status=`fulfilled`);var e=ka;ka=null,ja=0,Ma=null;for(var t=0;t<e.length;t++)(0,e[t])()}}function Fa(e,t){var n=[],r={status:`pending`,value:null,reason:null,then:function(e){n.push(e)}};return e.then(function(){r.status=`fulfilled`,r.value=t;for(var e=0;e<n.length;e++)(0,n[e])(t)},function(e){for(r.status=`rejected`,r.reason=e,e=0;e<n.length;e++)(0,n[e])(void 0)}),r}var Ia=V.S;V.S=function(e,t){if(md=Pe(),typeof t==`object`&&t&&typeof t.then==`function`&&Na(e,t),Da!==null)for(var n=yf;n!==null;)Ea(n,Da),n=n.next;if(n=e.types,n!==null){for(var r=yf;r!==null;)Ea(r,n),r=r.next;if(ja!==0){r=Da,r===null&&(r=Da=[]);for(var i=0;i<n.length;i++){var a=n[i];r.indexOf(a)===-1&&r.push(a)}}}Ia!==null&&Ia(e,t)};var La=pe(null);function Ra(){var e=La.current;return e===null?Yu.pooledCache:e}function za(e,t){t===null?he(La,La.current):he(La,t.pool)}function Ba(){var e=Ra();return e===null?null:{parent:Ca._currentValue,pool:e}}var Va=Error(o(460)),Ha=Error(o(474)),Ua=Error(o(542)),Wa={then:function(){}};function Ga(e){return e=e.status,e===`fulfilled`||e===`rejected`}function Ka(e,t,n){switch(n=e[n],n===void 0?e.push(t):n!==t&&(t.then(pn,pn),t=n),t.status){case`fulfilled`:return t.value;case`rejected`:throw e=t.reason,Xa(e),e===void 0&&!(`reason`in t)?Error(o(600)):e;default:if(typeof t.status==`string`)t.then(pn,pn);else{if(e=Yu,e!==null&&100<e.shellSuspendCounter)throw Error(o(482));e=t,e.status=`pending`,e.then(function(e){if(t.status===`pending`){var n=t;n.status=`fulfilled`,n.value=e}},function(e){if(t.status===`pending`){var n=t;n.status=`rejected`,n.reason=e}})}switch(t.status){case`fulfilled`:return t.value;case`rejected`:throw e=t.reason,Xa(e),e}throw Ja=t,Va}}function qa(e){try{return(0,e._init)(e._payload)}catch(e){throw typeof e==`object`&&e&&typeof e.then==`function`?(Ja=e,Va):e}}var Ja=null;function Ya(){if(Ja===null)throw Error(o(459));var e=Ja;return Ja=null,e}function Xa(e){if(e===Va||e===Ua)throw Error(o(483))}var Za=null,Qa=0;function $a(e){var t=Qa;return Qa+=1,Za===null&&(Za=[]),Ka(Za,e,t)}function eo(e,t){t=t.props.ref,e.ref=t===void 0?null:t}function to(e,t){throw t.$$typeof===O?Error(o(525)):(e=Object.prototype.toString.call(t),Error(o(31,e===`[object Object]`?`object with keys {`+Object.keys(t).join(`, `)+`}`:e)))}function no(e){function t(t,n){if(e){var r=t.deletions;r===null?(t.deletions=[n],t.flags|=16):r.push(n)}}function n(n,r){if(!e)return null;for(;r!==null;)t(n,r),r=r.sibling;return null}function r(e){for(var t=new Map;e!==null;)e.key===null?t.set(e.index,e):t.set(e.key,e),e=e.sibling;return t}function i(e,t){return e=Ei(e,t),e.index=0,e.sibling=null,e}function a(t,n,r){return t.index=r,e?(r=t.alternate,r===null?(t.flags|=0x8000002,n):(r=r.index,r<n?(t.flags|=2,n):r)):(t.flags|=1048576,n)}function s(t){return e&&t.alternate===null&&(t.flags|=0x8000002),t}function c(e,t,n,r){return t===null||t.tag!==6?(t=Ai(n,e.mode,r),t.return=e,t):(t=i(t,n),t.return=e,t)}function l(e,t,n,r){var a=n.type;return a===j?(e=d(e,t,n.props.children,r,n.key),eo(e,n),e):t!==null&&(t.elementType===a||typeof a==`object`&&a&&a.$$typeof===z&&qa(a)===t.type)?(t=i(t,n.props),eo(t,n),t.return=e,t):(t=Oi(n.type,n.key,n.props,null,e.mode,r),eo(t,n),t.return=e,t)}function u(e,t,n,r){return t===null||t.tag!==4||t.stateNode.containerInfo!==n.containerInfo||t.stateNode.implementation!==n.implementation?(t=Mi(n,e.mode,r),t.return=e,t):(t=i(t,n.children||[]),t.return=e,t)}function d(e,t,n,r,a){return t===null||t.tag!==7?(t=ki(n,e.mode,r,a),t.return=e,t):(t=i(t,n),t.return=e,t)}function f(e,t,n){if(typeof t==`string`&&t!==``||typeof t==`number`||typeof t==`bigint`)return t=Ai(``+t,e.mode,n),t.return=e,t;if(typeof t==`object`&&t){switch(t.$$typeof){case k:return n=Oi(t.type,t.key,t.props,null,e.mode,n),eo(n,t),n.return=e,n;case A:return t=Mi(t,e.mode,n),t.return=e,t;case z:return t=qa(t),f(e,t,n)}if(le(t)||oe(t))return t=ki(t,e.mode,n,null),t.return=e,t;if(typeof t.then==`function`)return f(e,$a(t),n);if(t.$$typeof===F)return f(e,va(e,t),n);to(e,t)}return null}function p(e,t,n,r){var i=t===null?null:t.key;if(typeof n==`string`&&n!==``||typeof n==`number`||typeof n==`bigint`)return i===null?c(e,t,``+n,r):null;if(typeof n==`object`&&n){switch(n.$$typeof){case k:return n.key===i?l(e,t,n,r):null;case A:return n.key===i?u(e,t,n,r):null;case z:return n=qa(n),p(e,t,n,r)}if(le(n)||oe(n))return i===null?d(e,t,n,r,null):null;if(typeof n.then==`function`)return p(e,t,$a(n),r);if(n.$$typeof===F)return p(e,t,va(e,n),r);to(e,n)}return null}function m(e,t,n,r,i){if(typeof r==`string`&&r!==``||typeof r==`number`||typeof r==`bigint`)return e=e.get(n)||null,c(t,e,``+r,i);if(typeof r==`object`&&r){switch(r.$$typeof){case k:return e=e.get(r.key===null?n:r.key)||null,l(t,e,r,i);case A:return e=e.get(r.key===null?n:r.key)||null,u(t,e,r,i);case z:return r=qa(r),m(e,t,n,r,i)}if(le(r)||oe(r))return e=e.get(n)||null,d(t,e,r,i,null);if(typeof r.then==`function`)return m(e,t,n,$a(r),i);if(r.$$typeof===F)return m(e,t,n,va(t,r),i);to(t,r)}return null}function h(i,o,s,c){for(var l=null,u=null,d=o,h=o=0,g=null;d!==null&&h<s.length;h++){d.index>h?(g=d,d=null):g=d.sibling;var _=p(i,d,s[h],c);if(_===null){d===null&&(d=g);break}e&&d&&_.alternate===null&&t(i,d),o=a(_,o,h),u===null?l=_:u.sibling=_,u=_,d=g}if(h===s.length)return n(i,d),Xi&&Wi(i,h),l;if(d===null){for(;h<s.length;h++)d=f(i,s[h],c),d!==null&&(o=a(d,o,h),u===null?l=d:u.sibling=d,u=d);return Xi&&Wi(i,h),l}for(d=r(d);h<s.length;h++)g=m(d,i,h,s[h],c),g!==null&&(e&&(_=g.alternate,_!==null&&d.delete(_.key===null?h:_.key)),o=a(g,o,h),u===null?l=g:u.sibling=g,u=g);return e&&d.forEach(function(e){return t(i,e)}),Xi&&Wi(i,h),l}function g(i,s,c,l){if(c==null)throw Error(o(151));for(var u=null,d=null,h=s,g=s=0,_=null,v=c.next();h!==null&&!v.done;g++,v=c.next()){h.index>g?(_=h,h=null):_=h.sibling;var y=p(i,h,v.value,l);if(y===null){h===null&&(h=_);break}e&&h&&y.alternate===null&&t(i,h),s=a(y,s,g),d===null?u=y:d.sibling=y,d=y,h=_}if(v.done)return n(i,h),Xi&&Wi(i,g),u;if(h===null){for(;!v.done;g++,v=c.next())v=f(i,v.value,l),v!==null&&(s=a(v,s,g),d===null?u=v:d.sibling=v,d=v);return Xi&&Wi(i,g),u}for(h=r(h);!v.done;g++,v=c.next())v=m(h,i,g,v.value,l),v!==null&&(e&&(_=v.alternate,_!==null&&h.delete(_.key===null?g:_.key)),s=a(v,s,g),d===null?u=v:d.sibling=v,d=v);return e&&h.forEach(function(e){return t(i,e)}),Xi&&Wi(i,g),u}function _(e,r,a,c){if(typeof a==`object`&&a&&a.type===j&&a.key===null&&a.props.ref===void 0&&(a=a.props.children),typeof a==`object`&&a){switch(a.$$typeof){case k:e:{for(var l=a.key;r!==null;){if(r.key===l){if(l=a.type,l===j){if(r.tag===7){n(e,r.sibling),c=i(r,a.props.children),eo(c,a),c.return=e,e=c;break e}}else if(r.elementType===l||typeof l==`object`&&l&&l.$$typeof===z&&qa(l)===r.type){n(e,r.sibling),c=i(r,a.props),eo(c,a),c.return=e,e=c;break e}n(e,r);break}t(e,r),r=r.sibling}a.type===j?(c=ki(a.props.children,e.mode,c,a.key),eo(c,a),c.return=e,e=c):(c=Oi(a.type,a.key,a.props,null,e.mode,c),eo(c,a),c.return=e,e=c)}return s(e);case A:e:{for(l=a.key;r!==null;){if(r.key===l){if(r.tag===4&&r.stateNode.containerInfo===a.containerInfo&&r.stateNode.implementation===a.implementation){n(e,r.sibling),c=i(r,a.children||[]),c.return=e,e=c;break e}n(e,r);break}t(e,r),r=r.sibling}c=Mi(a,e.mode,c),c.return=e,e=c}return s(e);case z:return a=qa(a),_(e,r,a,c)}if(le(a))return h(e,r,a,c);if(oe(a)){if(l=oe(a),typeof l!=`function`)throw Error(o(150));return a=l.call(a),g(e,r,a,c)}if(typeof a.then==`function`)return _(e,r,$a(a),c);if(a.$$typeof===F)return _(e,r,va(e,a),c);to(e,a)}return typeof a==`string`&&a!==``||typeof a==`number`||typeof a==`bigint`?(a=``+a,r!==null&&r.tag===6?(n(e,r.sibling),c=i(r,a),c.return=e,e=c):(n(e,r),c=Ai(a,e.mode,c),c.return=e,e=c),s(e)):n(e,r)}return function(e,t,n,r){try{Qa=0;var i=_(e,t,n,r);return Za=null,i}catch(t){if(t===Va||t===Ua)throw t;var a=wi(29,t,null,e.mode);return a.lanes=r,a.return=e,a}}}var ro=no(!0),io=no(!1),ao=!1;function oo(e){e.updateQueue={baseState:e.memoizedState,firstBaseUpdate:null,lastBaseUpdate:null,shared:{pending:null,lanes:0,hiddenCallbacks:null},callbacks:null}}function so(e,t){e=e.updateQueue,t.updateQueue===e&&(t.updateQueue={baseState:e.baseState,firstBaseUpdate:e.firstBaseUpdate,lastBaseUpdate:e.lastBaseUpdate,shared:e.shared,callbacks:null})}function Y(e){return{lane:e,tag:0,payload:null,callback:null,next:null}}function co(e,t,n){var r=e.updateQueue;if(r===null)return null;if(r=r.shared,Ju&2){var i=r.pending;return i===null?t.next=t:(t.next=i.next,i.next=t),r.pending=t,t=xi(e),bi(e,null,n),t}return _i(e,r,t,n),xi(e)}function lo(e,t,n){if(t=t.updateQueue,t!==null&&(t=t.shared,n&4194048)){var r=t.lanes;r&=e.pendingLanes,n|=r,t.lanes=n,lt(e,n)}}function uo(e,t){var n=e.updateQueue,r=e.alternate;if(r!==null&&(r=r.updateQueue,n===r)){var i=null,a=null;if(n=n.firstBaseUpdate,n!==null){do{var o={lane:n.lane,tag:n.tag,payload:n.payload,callback:null,next:null};a===null?i=a=o:a=a.next=o,n=n.next}while(n!==null);a===null?i=a=t:a=a.next=t}else i=a=t;n={baseState:r.baseState,firstBaseUpdate:i,lastBaseUpdate:a,shared:r.shared,callbacks:r.callbacks},e.updateQueue=n}else e=n.lastBaseUpdate,e===null?n.firstBaseUpdate=t:e.next=t,n.lastBaseUpdate=t}var fo=!1;function po(){if(fo){var e=Ma;if(e!==null)throw e}}function mo(e,t,n,r){fo=!1;var i=e.updateQueue;ao=!1;var a=i.firstBaseUpdate,o=i.lastBaseUpdate,s=i.shared.pending;if(s!==null){i.shared.pending=null;var c=s,l=c.next;c.next=null,o===null?a=l:o.next=l,o=c;var u=e.alternate;u!==null&&(u=u.updateQueue,s=u.lastBaseUpdate,s!==o&&(s===null?u.firstBaseUpdate=l:s.next=l,u.lastBaseUpdate=c))}if(a!==null){var d=i.baseState;o=0,u=l=c=null,s=a;do{var f=s.lane&-536870913,p=f!==s.lane;if(p?(Zu&f)===f:(r&f)===f){f!==0&&f===ja&&(fo=!0),u!==null&&(u=u.next={lane:0,tag:s.tag,payload:s.payload,callback:null,next:null});e:{var m=e,h=s;f=t;var g=n;switch(h.tag){case 1:if(m=h.payload,typeof m==`function`){d=m.call(g,d,f);break e}d=m;break e;case 3:m.flags=m.flags&-65537|128;case 0:if(m=h.payload,f=typeof m==`function`?m.call(g,d,f):m,f==null)break e;d=D({},d,f);break e;case 2:ao=!0}}f=s.callback,f!==null&&(e.flags|=64,p&&(e.flags|=8192),p=i.callbacks,p===null?i.callbacks=[f]:p.push(f))}else p={lane:f,tag:s.tag,payload:s.payload,callback:s.callback,next:null},u===null?(l=u=p,c=d):u=u.next=p,o|=f;if(s=s.next,s===null){if(s=i.shared.pending,s===null)break;p=s,s=p.next,p.next=null,i.lastBaseUpdate=p,i.shared.pending=null}}while(1);u===null&&(c=d),i.baseState=c,i.firstBaseUpdate=l,i.lastBaseUpdate=u,a===null&&(i.shared.lanes=0),ad|=o,e.lanes=o,e.memoizedState=d}}function ho(e,t){if(typeof e!=`function`)throw Error(o(191,e));e.call(t)}function go(e,t){var n=e.callbacks;if(n!==null)for(e.callbacks=null,e=0;e<n.length;e++)ho(n[e],t)}var X=pe(null),_o=pe(0);function vo(e,t){e=rd,he(_o,e),he(X,t),rd=e|t.baseLanes}function yo(){he(_o,rd),he(X,X.current)}function bo(){rd=_o.current,me(X),me(_o)}var xo=pe(null),So=null;function Co(e){var t=e.alternate;he(Oo,Oo.current&1),he(xo,e),So===null&&(t===null||X.current!==null||t.memoizedState!==null)&&(So=e)}function wo(e){he(Oo,Oo.current),he(xo,e),So===null&&(So=e)}function To(e){e.tag===22?(he(Oo,Oo.current),he(xo,e),So===null&&(So=e)):Eo()}function Eo(){he(Oo,Oo.current),he(xo,xo.current)}function Do(e){me(xo),So===e&&(So=null),me(Oo)}var Oo=pe(0);function ko(e,t){he(xo,xo.current),he(Oo,t)}function Ao(e){me(Oo),me(xo),So===e&&(So=null)}function jo(e){for(var t=e;t!==null;){if(t.tag===13){var n=t.memoizedState;if(n!==null&&(n=n.dehydrated,n===null||sm(n)||cm(n)))return t}else if(t.tag===19&&t.memoizedProps.revealOrder!==`independent`){if(t.flags&128)return t}else if(t.child!==null){t.child.return=t,t=t.child;continue}if(t===e)break;for(;t.sibling===null;){if(t.return===null||t.return===e)return null;t=t.return}t.sibling.return=t.return,t=t.sibling}return null}var Mo=0,Z=null,No=null,Po=null,Fo=!1,Io=!1,Lo=!1,Ro=0,zo=0,Bo=null,Vo=0;function Ho(){throw Error(o(321))}function Uo(e,t){if(t===null)return!1;for(var n=0;n<t.length&&n<e.length;n++)if(!Nr(e[n],t[n]))return!1;return!0}function Wo(e,t,n,r,i,a){return Mo=a,Z=t,t.memoizedState=null,t.updateQueue=null,t.lanes=0,V.H=e===null||e.memoizedState===null?sc:cc,Lo=!1,a=n(r,i),Lo=!1,Io&&(a=Ko(t,n,r,i)),Go(e),a}function Go(e){V.H=oc;var t=No!==null&&No.next!==null;if(Mo=0,Po=No=Z=null,Fo=!1,zo=0,Bo=null,t)throw Error(o(300));e===null||Tc||(e=e.dependencies,e!==null&&ha(e)&&(Tc=!0))}function Ko(e,t,n,r){Z=e;var i=0;do{if(Io&&(Bo=null),zo=0,Io=!1,25<=i)throw Error(o(301));if(i+=1,Po=No=null,e.updateQueue!=null){var a=e.updateQueue;a.lastEffect=null,a.events=null,a.stores=null,a.memoCache!=null&&(a.memoCache.index=0)}V.H=lc,a=t(n,r)}while(Io);return a}function qo(){var e=V.H,t=e.useState()[0];return t=typeof t.then==`function`?es(t):t,e=e.useState()[0],(No===null?null:No.memoizedState)!==e&&(Z.flags|=1024),t}function Jo(){var e=Ro!==0;return Ro=0,e}function Yo(e,t,n){t.updateQueue=e.updateQueue,t.flags&=-2053,e.lanes&=~n}function Xo(e){if(Fo){for(e=e.memoizedState;e!==null;){var t=e.queue;t!==null&&(t.pending=null),e=e.next}Fo=!1}Mo=0,Po=No=Z=null,Io=!1,zo=Ro=0,Bo=null}function Zo(){var e={memoizedState:null,baseState:null,baseQueue:null,queue:null,next:null};return Po===null?Z.memoizedState=Po=e:Po=Po.next=e,Po}function Qo(){if(No===null){var e=Z.alternate;e=e===null?null:e.memoizedState}else e=No.next;var t=Po===null?Z.memoizedState:Po.next;if(t!==null)Po=t,No=e;else{if(e===null)throw Z.alternate===null?Error(o(467)):Error(o(310));No=e,e={memoizedState:No.memoizedState,baseState:No.baseState,baseQueue:No.baseQueue,queue:No.queue,next:null},Po===null?Z.memoizedState=Po=e:Po=Po.next=e}return Po}function $o(){return{lastEffect:null,events:null,stores:null,memoCache:null}}function es(e){var t=zo;return zo+=1,Bo===null&&(Bo=[]),e=Ka(Bo,e,t),t=Z,(Po===null?t.memoizedState:Po.next)===null&&(t=t.alternate,V.H=t===null||t.memoizedState===null?sc:cc),e}function ts(e){if(typeof e==`object`&&e){if(typeof e.then==`function`)return es(e);if(e.$$typeof===ae)return;if(e.$$typeof===F)return _a(e)}throw Error(o(438,String(e)))}function ns(e){var t=null,n=Z.updateQueue;if(n!==null&&(t=n.memoCache),t==null){var r=Z.alternate;r!==null&&(r=r.updateQueue,r!==null&&(r=r.memoCache,r!=null&&(t={data:r.data.map(function(e){return e.slice()}),index:0})))}if(t??={data:[],index:0},n===null&&(n=$o(),Z.updateQueue=n),n.memoCache=t,n=t.data[t.index],n===void 0)for(n=t.data[t.index]=Array(e),r=0;r<e;r++)n[r]=re;return t.index++,n}function rs(e,t){return typeof t==`function`?t(e):t}function is(e){return as(Qo(),No,e)}function as(e,t,n){var r=e.queue;if(r===null)throw Error(o(311));r.lastRenderedReducer=n;var i=e.baseQueue,a=r.pending;if(a!==null){if(i!==null){var s=i.next;i.next=a.next,a.next=s}t.baseQueue=i=a,r.pending=null}if(a=e.baseState,i===null)e.memoizedState=a;else{t=i.next;var c=s=null,l=null,u=t,d=!1;do{var f=u.lane&-536870913;if(f===u.lane?(Mo&f)===f:(Zu&f)===f){var p=u.revertLane;if(p===0)l!==null&&(l=l.next={lane:0,revertLane:0,gesture:null,action:u.action,hasEagerState:u.hasEagerState,eagerState:u.eagerState,next:null}),f===ja&&(d=!0);else if((Mo&p)===p){u=u.next,p===ja&&(d=!0);continue}else f={lane:0,revertLane:u.revertLane,gesture:null,action:u.action,hasEagerState:u.hasEagerState,eagerState:u.eagerState,next:null},l===null?(c=l=f,s=a):l=l.next=f,Z.lanes|=p,ad|=p;f=u.action,Lo&&n(a,f),a=u.hasEagerState?u.eagerState:n(a,f)}else p={lane:f,revertLane:u.revertLane,gesture:u.gesture,action:u.action,hasEagerState:u.hasEagerState,eagerState:u.eagerState,next:null},l===null?(c=l=p,s=a):l=l.next=p,Z.lanes|=f,ad|=f;u=u.next}while(u!==null&&u!==t);if(l===null?s=a:l.next=c,!Nr(a,e.memoizedState)&&(Tc=!0,d&&(n=Ma,n!==null)))throw n;e.memoizedState=a,e.baseState=s,e.baseQueue=l,r.lastRenderedState=a}return i===null&&(r.lanes=0),[e.memoizedState,r.dispatch]}function os(e){var t=Qo(),n=t.queue;if(n===null)throw Error(o(311));n.lastRenderedReducer=e;var r=n.dispatch,i=n.pending,a=t.memoizedState;if(i!==null){n.pending=null;var s=i=i.next;do a=e(a,s.action),s=s.next;while(s!==i);Nr(a,t.memoizedState)||(Tc=!0),t.memoizedState=a,t.baseQueue===null&&(t.baseState=a),n.lastRenderedState=a}return[a,r]}function ss(e,t,n){var r=Z,i=Qo(),a=Xi;if(a){if(n===void 0)throw Error(o(407));n=n()}else n=t();var s=!Nr((No||i).memoizedState,n);if(s&&(i.memoizedState=n,Tc=!0),i=i.queue,Ms(us.bind(null,r,i,e),[e]),e=i.getSnapshot!==t||s||Po!==null&&!!(Po.memoizedState.tag&1),Ds(e?9:8,{destroy:void 0},ls.bind(null,r,i,n,t),null),e){if(r.flags|=2048,Yu===null)throw Error(o(349));a||Mo&127||cs(r,t,n)}return n}function cs(e,t,n){e.flags|=16384,e={getSnapshot:t,value:n},t=Z.updateQueue,t===null?(t=$o(),Z.updateQueue=t,t.stores=[e]):(n=t.stores,n===null?t.stores=[e]:n.push(e))}function ls(e,t,n,r){t.value=n,t.getSnapshot=r,ds(t)&&fs(e)}function us(e,t,n){return n(function(){ds(t)&&fs(e)})}function ds(e){var t=e.getSnapshot;e=e.value;try{var n=t();return!Nr(e,n)}catch{return!0}}function fs(e){var t=yi(e,2);t!==null&&Md(t,e,2)}function ps(e){var t=Zo();if(typeof e==`function`){var n=e;if(e=n(),Lo){Ge(!0);try{n()}finally{Ge(!1)}}}return t.memoizedState=t.baseState=e,t.queue={pending:null,lanes:0,dispatch:null,lastRenderedReducer:rs,lastRenderedState:e},t}function ms(e,t,n,r){return e.baseState=n,as(e,No,typeof r==`function`?r:rs)}function hs(e,t,n,r,i){if(rc(e))throw Error(o(485));if(e=t.action,e!==null){var a={payload:i,action:e,next:null,isTransition:!0,status:`pending`,value:null,reason:null,listeners:[],then:function(e){a.listeners.push(e)}};V.T===null?a.isTransition=!1:n(!0),r(a),n=t.pending,n===null?(a.next=t.pending=a,gs(t,a)):(a.next=n.next,t.pending=n.next=a)}}function gs(e,t){var n=t.action,r=t.payload,i=e.state;if(t.isTransition){var a=V.T,o={};o.types=a===null?null:a.types,V.T=o;try{var s=n(i,r),c=V.S;c!==null&&c(o,s),_s(e,t,s)}catch(n){ys(e,t,n)}finally{a!==null&&o.types!==null&&(a.types=o.types),V.T=a}}else try{a=n(i,r),_s(e,t,a)}catch(n){ys(e,t,n)}}function _s(e,t,n){typeof n==`object`&&n&&typeof n.then==`function`?n.then(function(n){vs(e,t,n)},function(n){return ys(e,t,n)}):vs(e,t,n)}function vs(e,t,n){t.status=`fulfilled`,t.value=n,bs(t),e.state=n,t=e.pending,t!==null&&(n=t.next,n===t?e.pending=null:(n=n.next,t.next=n,gs(e,n)))}function ys(e,t,n){var r=e.pending;if(e.pending=null,r!==null){r=r.next;do t.status=`rejected`,t.reason=n,bs(t),t=t.next;while(t!==r)}e.action=null}function bs(e){e=e.listeners;for(var t=0;t<e.length;t++)(0,e[t])()}function xs(e,t){return t}function Ss(e,t){if(Xi){var n=Yu.formState;if(n!==null){e:{var r=Z;if(Xi){if(Yi){t:{for(var i=Yi,a=Qi;i.nodeType!==8;)if(!a||(i=um(i.nextSibling),i===null)){i=null;break t}a=i.data,i=a===`F!`||a===`F`?i:null}if(i){Yi=um(i.nextSibling),r=i.data===`F!`;break e}}ea(r)}r=!1}r&&(t=n[0])}}return n=Zo(),n.memoizedState=n.baseState=t,r={pending:null,lanes:0,dispatch:null,lastRenderedReducer:xs,lastRenderedState:t},n.queue=r,n=ec.bind(null,Z,r),r.dispatch=n,r=ps(!1),a=nc.bind(null,Z,!1,r.queue),r=Zo(),i={state:t,dispatch:null,action:e,pending:null},r.queue=i,n=hs.bind(null,Z,i,a,n),i.dispatch=n,r.memoizedState=e,[t,n,!1]}function Cs(e){return ws(Qo(),No,e)}function ws(e,t,n){if(t=as(e,t,xs)[0],e=is(rs)[0],typeof t==`object`&&t&&typeof t.then==`function`)try{var r=es(t)}catch(e){throw e===Va?Ua:e}else r=t;t=Qo();var i=t.queue,a=i.dispatch;return n!==t.memoizedState&&(Z.flags|=2048,Ds(9,{destroy:void 0},Ts.bind(null,i,n),null)),[r,a,e]}function Ts(e,t){e.action=t}function Es(e){var t=Qo(),n=No;if(n!==null)return ws(t,n,e);Qo(),t=t.memoizedState,n=Qo();var r=n.queue.dispatch;return n.memoizedState=e,[t,r,!1]}function Ds(e,t,n,r){return e={tag:e,create:n,deps:r,inst:t,next:null},t=Z.updateQueue,t===null&&(t=$o(),Z.updateQueue=t),n=t.lastEffect,n===null?t.lastEffect=e.next=e:(r=n.next,n.next=e,e.next=r,t.lastEffect=e),e}function Os(){return Qo().memoizedState}function ks(e,t,n,r){var i=Zo();Z.flags|=e,i.memoizedState=Ds(1|t,{destroy:void 0},n,r===void 0?null:r)}function As(e,t,n,r){var i=Qo();r=r===void 0?null:r;var a=i.memoizedState.inst;No!==null&&r!==null&&Uo(r,No.memoizedState.deps)?i.memoizedState=Ds(t,a,n,r):(Z.flags|=e,i.memoizedState=Ds(1|t,a,n,r))}function js(e,t){ks(8390656,8,e,t)}function Ms(e,t){As(2048,8,e,t)}function Ns(e){Z.flags|=4;var t=Z.updateQueue;if(t===null)t=$o(),Z.updateQueue=t,t.events=[e];else{var n=t.events;n===null?t.events=[e]:n.push(e)}}function Ps(e){var t=Qo().memoizedState;return Ns({ref:t,nextImpl:e}),function(){if(Ju&2)throw Error(o(440));return t.impl.apply(void 0,arguments)}}function Fs(e,t){return As(4,2,e,t)}function Is(e,t){return As(4,4,e,t)}function Ls(e,t){if(typeof t==`function`){e=e();var n=t(e);return function(){typeof n==`function`?n():t(null)}}if(t!=null)return e=e(),t.current=e,function(){t.current=null}}function Rs(e,t,n){n=n==null?null:n.concat([e]),As(4,4,Ls.bind(null,t,e),n)}function zs(){}function Bs(e,t){var n=Qo();t=t===void 0?null:t;var r=n.memoizedState;return t!==null&&Uo(t,r[1])?r[0]:(n.memoizedState=[e,t],e)}function Vs(e,t){var n=Qo();t=t===void 0?null:t;var r=n.memoizedState;if(t!==null&&Uo(t,r[1]))return r[0];if(r=e(),Lo){Ge(!0);try{e()}finally{Ge(!1)}}return n.memoizedState=[r,t],r}function Hs(e,t,n){return n===void 0||Mo&0x40000000&&!(Zu&261930)?e.memoizedState=t:(e.memoizedState=n,e=Ad(),Z.lanes|=e,ad|=e,n)}function Us(e,t,n,r){return Nr(n,t)?n:X.current===null?!(Mo&106)||Mo&0x40000000&&!(Zu&261930)?(Tc=!0,e.memoizedState=n):(e=Ad(),Z.lanes|=e,ad|=e,t):(e=Hs(e,n,r),Nr(e,t)||(Tc=!0),e)}function Ws(e,t,n,r,i){var a=H.p;H.p=a!==0&&8>a?a:8;var o=V.T,s={};s.types=o===null?null:o.types,V.T=s,nc(e,!1,t,n);try{var c=i(),l=V.S;l!==null&&l(s,c),typeof c==`object`&&c&&typeof c.then==`function`?tc(e,t,Fa(c,r),kd(e)):tc(e,t,r,kd(e))}catch(n){tc(e,t,{then:function(){},status:`rejected`,reason:n},kd())}finally{H.p=a,o!==null&&s.types!==null&&(o.types=s.types),V.T=o}}function Gs(){}function Ks(e,t,n,r){if(e.tag!==5)throw Error(o(476));Ws(e,qs(e).queue,t,ue,n===null?Gs:function(){return Js(e),n(r)})}function qs(e){var t=e.memoizedState;if(t!==null)return t;t={memoizedState:ue,baseState:ue,baseQueue:null,queue:{pending:null,lanes:0,dispatch:null,lastRenderedReducer:rs,lastRenderedState:ue},next:null};var n={};return t.next={memoizedState:n,baseState:n,baseQueue:null,queue:{pending:null,lanes:0,dispatch:null,lastRenderedReducer:rs,lastRenderedState:n},next:null},e.memoizedState=t,e=e.alternate,e!==null&&(e.memoizedState=t),t}function Js(e){var t=qs(e);t.next===null&&(t=e.alternate.memoizedState),tc(e,t.next.queue,{},kd())}function Ys(){return _a(ch)}function Xs(){return Qo().memoizedState}function Zs(){return Qo().memoizedState}function Qs(e){for(var t=e.return;t!==null;){switch(t.tag){case 24:case 3:var n=kd();e=Y(n);var r=co(t,e,n);r!==null&&(Md(r,t,n),lo(r,t,n)),t={cache:wa()},e.payload=t;return}t=t.return}}function $s(e,t,n){var r=kd();n={lane:r,revertLane:0,gesture:null,action:n,hasEagerState:!1,eagerState:null,next:null},rc(e)?ic(t,n):(n=vi(e,t,n,r),n!==null&&(Md(n,e,r),ac(n,t,r)))}function ec(e,t,n){tc(e,t,n,kd())}function tc(e,t,n,r){var i={lane:r,revertLane:0,gesture:null,action:n,hasEagerState:!1,eagerState:null,next:null};if(rc(e))ic(t,i);else{var a=e.alternate;if(e.lanes===0&&(a===null||a.lanes===0)&&(a=t.lastRenderedReducer,a!==null))try{var o=t.lastRenderedState,s=a(o,n);if(i.hasEagerState=!0,i.eagerState=s,Nr(s,o))return _i(e,t,i,0),Yu===null&&gi(),!1}catch{}if(n=vi(e,t,i,r),n!==null)return Md(n,e,r),ac(n,t,r),!0}return!1}function nc(e,t,n,r){if(r={lane:2,revertLane:Nf(),gesture:null,action:r,hasEagerState:!1,eagerState:null,next:null},rc(e)){if(t)throw Error(o(479))}else t=vi(e,n,r,2),t!==null&&Md(t,e,2)}function rc(e){var t=e.alternate;return e===Z||t!==null&&t===Z}function ic(e,t){Io=Fo=!0;var n=e.pending;n===null?t.next=t:(t.next=n.next,n.next=t),e.pending=t}function ac(e,t,n){if(n&4194048){var r=t.lanes;r&=e.pendingLanes,n|=r,t.lanes=n,lt(e,n)}}var oc={readContext:_a,use:ts,useCallback:Ho,useContext:Ho,useEffect:Ho,useImperativeHandle:Ho,useLayoutEffect:Ho,useInsertionEffect:Ho,useMemo:Ho,useReducer:Ho,useRef:Ho,useState:Ho,useDebugValue:Ho,useDeferredValue:Ho,useTransition:Ho,useSyncExternalStore:Ho,useId:Ho,useHostTransitionStatus:Ho,useFormState:Ho,useActionState:Ho,useOptimistic:Ho,useMemoCache:Ho,useCacheRefresh:Ho,useEffectEvent:Ho},sc={readContext:_a,use:ts,useCallback:function(e,t){return Zo().memoizedState=[e,t===void 0?null:t],e},useContext:_a,useEffect:js,useImperativeHandle:function(e,t,n){n=n==null?null:n.concat([e]),ks(4194308,4,Ls.bind(null,t,e),n)},useLayoutEffect:function(e,t){return ks(4194308,4,e,t)},useInsertionEffect:function(e,t){ks(4,2,e,t)},useMemo:function(e,t){var n=Zo();t=t===void 0?null:t;var r=e();if(Lo){Ge(!0);try{e()}finally{Ge(!1)}}return n.memoizedState=[r,t],r},useReducer:function(e,t,n){var r=Zo();if(n!==void 0){var i=n(t);if(Lo){Ge(!0);try{n(t)}finally{Ge(!1)}}}else i=t;return r.memoizedState=r.baseState=i,e={pending:null,lanes:0,dispatch:null,lastRenderedReducer:e,lastRenderedState:i},r.queue=e,e=e.dispatch=$s.bind(null,Z,e),[r.memoizedState,e]},useRef:function(e){var t=Zo();return e={current:e},t.memoizedState=e},useState:function(e){e=ps(e);var t=e.queue,n=ec.bind(null,Z,t);return t.dispatch=n,[e.memoizedState,n]},useDebugValue:zs,useDeferredValue:function(e,t){return Hs(Zo(),e,t)},useTransition:function(){var e=ps(!1);return e=Ws.bind(null,Z,e.queue,!0,!1),Zo().memoizedState=e,[!1,e]},useSyncExternalStore:function(e,t,n){var r=Z,i=Zo();if(Xi){if(n===void 0)throw Error(o(407));n=n()}else{if(n=t(),Yu===null)throw Error(o(349));Zu&127||cs(r,t,n)}i.memoizedState=n;var a={value:n,getSnapshot:t};return i.queue=a,js(us.bind(null,r,a,e),[e]),r.flags|=2048,Ds(9,{destroy:void 0},ls.bind(null,r,a,n,t),null),n},useId:function(){var e=Zo(),t=Yu.identifierPrefix;if(Xi){var n=Ui,r=Hi;n=(r&~(1<<32-Ke(r)-1)).toString(32)+n,t=`_`+t+`R_`+n,n=Ro++,0<n&&(t+=`H`+n.toString(32)),t+=`_`}else n=Vo++,t=`_`+t+`r_`+n.toString(32)+`_`;return e.memoizedState=t},useHostTransitionStatus:Ys,useFormState:Ss,useActionState:Ss,useOptimistic:function(e){var t=Zo();t.memoizedState=t.baseState=e;var n={pending:null,lanes:0,dispatch:null,lastRenderedReducer:null,lastRenderedState:null};return t.queue=n,t=nc.bind(null,Z,!0,n),n.dispatch=t,[e,t]},useMemoCache:ns,useCacheRefresh:function(){return Zo().memoizedState=Qs.bind(null,Z)},useEffectEvent:function(e){var t=Zo(),n={impl:e};return t.memoizedState=n,function(){if(Ju&2)throw Error(o(440));return n.impl.apply(void 0,arguments)}}},cc={readContext:_a,use:ts,useCallback:Bs,useContext:_a,useEffect:Ms,useImperativeHandle:Rs,useInsertionEffect:Fs,useLayoutEffect:Is,useMemo:Vs,useReducer:is,useRef:Os,useState:function(){return is(rs)},useDebugValue:zs,useDeferredValue:function(e,t){return Us(Qo(),No.memoizedState,e,t)},useTransition:function(){var e=is(rs)[0],t=Qo().memoizedState;return[typeof e==`boolean`?e:es(e),t]},useSyncExternalStore:ss,useId:Xs,useHostTransitionStatus:Ys,useFormState:Cs,useActionState:Cs,useOptimistic:function(e,t){return ms(Qo(),No,e,t)},useMemoCache:ns,useCacheRefresh:Zs,useEffectEvent:Ps},lc={readContext:_a,use:ts,useCallback:Bs,useContext:_a,useEffect:Ms,useImperativeHandle:Rs,useInsertionEffect:Fs,useLayoutEffect:Is,useMemo:Vs,useReducer:os,useRef:Os,useState:function(){return os(rs)},useDebugValue:zs,useDeferredValue:function(e,t){var n=Qo();return No===null?Hs(n,e,t):Us(n,No.memoizedState,e,t)},useTransition:function(){var e=os(rs)[0],t=Qo().memoizedState;return[typeof e==`boolean`?e:es(e),t]},useSyncExternalStore:ss,useId:Xs,useHostTransitionStatus:Ys,useFormState:Es,useActionState:Es,useOptimistic:function(e,t){var n=Qo();return No===null?(n.baseState=e,[e,n.queue.dispatch]):ms(n,No,e,t)},useMemoCache:ns,useCacheRefresh:Zs,useEffectEvent:Ps};function uc(e,t,n,r){t=e.memoizedState,n=n(r,t),n=n==null?t:D({},t,n),e.memoizedState=n,e.lanes===0&&(e.updateQueue.baseState=n)}var dc={enqueueSetState:function(e,t,n){e=e._reactInternals;var r=kd(),i=Y(r);i.payload=t,n!=null&&(i.callback=n),t=co(e,i,r),t!==null&&(Md(t,e,r),lo(t,e,r))},enqueueReplaceState:function(e,t,n){e=e._reactInternals;var r=kd(),i=Y(r);i.tag=1,i.payload=t,n!=null&&(i.callback=n),t=co(e,i,r),t!==null&&(Md(t,e,r),lo(t,e,r))},enqueueForceUpdate:function(e,t){e=e._reactInternals;var n=kd(),r=Y(n);r.tag=2,t!=null&&(r.callback=t),t=co(e,r,n),t!==null&&(Md(t,e,n),lo(t,e,n))}};function fc(e,t,n,r,i,a,o){return e=e.stateNode,typeof e.shouldComponentUpdate==`function`?e.shouldComponentUpdate(r,a,o):t.prototype&&t.prototype.isPureReactComponent?!Pr(n,r)||!Pr(i,a):!0}function pc(e,t,n,r){e=t.state,typeof t.componentWillReceiveProps==`function`&&t.componentWillReceiveProps(n,r),typeof t.UNSAFE_componentWillReceiveProps==`function`&&t.UNSAFE_componentWillReceiveProps(n,r),t.state!==e&&dc.enqueueReplaceState(t,t.state,null)}function mc(e,t){var n=t;if(`ref`in t)for(var r in n={},t)r!==`ref`&&(n[r]=t[r]);if(e=e.defaultProps)for(var i in n===t&&(n=D({},n)),e)n[i]===void 0&&(n[i]=e[i]);return n}function hc(e){fi(e)}function gc(e){console.error(e)}function _c(e){fi(e)}function vc(e,t){try{(0,e.onUncaughtError)(t.value,{componentStack:t.stack})}catch(e){setTimeout(function(){throw e})}}function yc(e,t,n){try{(0,e.onCaughtError)(n.value,{componentStack:n.stack,errorBoundary:t.tag===1?t.stateNode:null})}catch(e){setTimeout(function(){throw e})}}function bc(e,t,n){return n=Y(n),n.tag=3,n.payload={element:null},n.callback=function(){vc(e,t)},n}function xc(e){return e=Y(e),e.tag=3,e}function Sc(e,t,n,r){var i=n.type.getDerivedStateFromError;if(typeof i==`function`){var a=r.value;e.payload=function(){return i(a)},e.callback=function(){yc(t,n,r)}}var o=n.stateNode;o!==null&&typeof o.componentDidCatch==`function`&&(e.callback=function(){yc(t,n,r),typeof i!=`function`&&(_d===null?_d=new Set([this]):_d.add(this));var e=r.stack;this.componentDidCatch(r.value,{componentStack:e===null?``:e})})}function Cc(e,t,n,r,i){if(n.flags|=32768,typeof r==`object`&&r&&typeof r.then==`function`){if(t=n.alternate,t!==null&&ma(t,n,i,!0),n=xo.current,n!==null){switch(n.tag){case 31:case 13:case 19:return So===null?Wd():n.alternate===null&&id===0&&(id=3),n.flags&=-257,n.flags|=65536,n.lanes=i,r===Wa?n.flags|=16384:(t=n.updateQueue,t===null?n.updateQueue=new Set([r]):t.add(r),pf(e,r,i)),!1;case 22:return n.flags|=65536,r===Wa?n.flags|=16384:(t=n.updateQueue,t===null?(t={transitions:null,markerInstances:null,retryQueue:new Set([r])},n.updateQueue=t):(n=t.retryQueue,n===null?t.retryQueue=new Set([r]):n.add(r)),pf(e,r,i)),!1}throw Error(o(435,n.tag))}return pf(e,r,i),Wd(),!1}if(Xi)return t=xo.current,t===null?(r!==$i&&(t=Error(o(423),{cause:r}),oa(Pi(t,n))),e=e.current.alternate,e.flags|=65536,i&=-i,e.lanes|=i,r=Pi(r,n),i=bc(e.stateNode,r,i),uo(e,i),id!==4&&(id=2)):(!(t.flags&65536)&&(t.flags|=256),t.flags|=65536,t.lanes=i,r!==$i&&(e=Error(o(422),{cause:r}),oa(Pi(e,n)))),!1;var a=Error(o(520),{cause:r});if(a=Pi(a,n),ud===null?ud=[a]:ud.push(a),id!==4&&(id=2),t===null)return!0;r=Pi(r,n),n=t;do{switch(n.tag){case 3:return n.flags|=65536,e=i&-i,n.lanes|=e,e=bc(n.stateNode,r,e),uo(n,e),!1;case 1:if(t=n.type,a=n.stateNode,!(n.flags&128)&&(typeof t.getDerivedStateFromError==`function`||a!==null&&typeof a.componentDidCatch==`function`&&(_d===null||!_d.has(a))))return n.flags|=65536,i&=-i,n.lanes|=i,i=xc(i),Sc(i,e,n,r),uo(n,i),!1;break;case 22:if(n.memoizedState!==null)return n.flags|=65536,!1}n=n.return}while(n!==null);return!1}var wc=Error(o(461)),Tc=!1;function Ec(e,t,n,r){t.child=e===null?io(t,null,n,r):ro(t,e.child,n,r)}function Dc(e,t,n,r,i){n=n.render;var a=t.ref;if(`ref`in r){var o={};for(var s in r)s!==`ref`&&(o[s]=r[s])}else o=r;return ga(t),r=Wo(e,t,n,o,a,i),s=Jo(),e!==null&&!Tc?(Yo(e,t,i),tl(e,t,i)):(Xi&&s&&Ki(t),t.flags|=1,Ec(e,t,r,i),t.child)}function Oc(e,t,n,r,i){if(e===null){var a=n.type;return typeof a==`function`&&!Ti(a)&&a.defaultProps===void 0&&n.compare===null?(t.tag=15,t.type=a,kc(e,t,a,r,i)):(e=Oi(n.type,null,r,t,t.mode,i),e.ref=t.ref,e.return=t,t.child=e)}if(a=e.child,!nl(e,i)){var o=a.memoizedProps;if(n=n.compare,n=n===null?Pr:n,n(o,r)&&e.ref===t.ref)return tl(e,t,i)}return t.flags|=1,e=Ei(a,r),e.ref=t.ref,e.return=t,t.child=e}function kc(e,t,n,r,i){if(e!==null){var a=e.memoizedProps;if(Pr(a,r)&&e.ref===t.ref){if(Tc=!1,t.pendingProps=r=a,nl(e,i))e.flags&131072&&(Tc=!0);else return t.lanes=e.lanes,tl(e,t,i)}}return Lc(e,t,n,r,i)}function Ac(e,t,n,r){var i=r.children,a=e===null?null:e.memoizedState;if(e===null&&t.stateNode===null&&(t.stateNode={_visibility:1,_pendingMarkers:null,_retryCache:null,_transitions:null}),r.mode===`hidden`){if(t.flags&128){if(a=a===null?n:a.baseLanes|n,e!==null){for(r=t.child=e.child,i=0;r!==null;)i=i|r.lanes|r.childLanes,r=r.sibling;r=i&~a}else r=0,t.child=null;return Mc(e,t,a,n,r)}if(n&536870912)t.memoizedState={baseLanes:0,cachePool:null},e!==null&&za(t,a===null?null:a.cachePool),a===null?yo():vo(t,a),To(t);else return r=t.lanes=536870912,Mc(e,t,a===null?n:a.baseLanes|n,n,r)}else a===null?(e!==null&&za(t,null),yo(),Eo()):(za(t,a.cachePool),vo(t,a),Eo(),t.memoizedState=null);return Ec(e,t,i,n),t.child}function jc(e,t){return e!==null&&e.tag===22||t.stateNode!==null||(t.stateNode={_visibility:1,_pendingMarkers:null,_retryCache:null,_transitions:null}),t.sibling}function Mc(e,t,n,r,i){var a=Ra();return a=a===null?null:{parent:Ca._currentValue,pool:a},t.memoizedState={baseLanes:n,cachePool:a},e!==null&&za(t,null),yo(),To(t),e!==null&&ma(e,t,r,!0),t.childLanes=i,null}function Nc(e,t){return t=Kc({mode:t.mode,children:t.children},e.mode),t.ref=e.ref,e.child=t,t.return=e,t}function Pc(e,t,n){return ro(t,e.child,null,n),e=Nc(t,t.pendingProps),e.flags|=2,Do(t),t.memoizedState=null,e}function Fc(e,t,n){var r=t.pendingProps,i=!!(t.flags&128);if(t.flags&=-129,e===null){if(Xi){if(r.mode===`hidden`)return e=Nc(t,r),t.lanes=536870912,e.memoizedState={baseLanes:0,cachePool:null},jc(null,e);if(wo(t),(e=Yi)?(e=om(e,Qi),e=e!==null&&e.data===`&`?e:null,e!==null&&(t.memoizedState={dehydrated:e,treeContext:Vi===null?null:{id:Hi,overflow:Ui},retryLane:536870912,hydrationErrors:null},n=ji(e),n.return=t,t.child=n,Ji=t,Yi=null)):e=null,e===null)throw ea(t);return t.lanes=536870912,null}return Nc(t,r)}var a=e.memoizedState;if(a!==null){var s=a.dehydrated;if(wo(t),i){if(t.flags&256)t.flags&=-257,t=Pc(e,t,n);else if(t.memoizedState!==null)t.child=e.child,t.flags|=128,t=null;else throw Error(o(558))}else if(Tc||ma(e,t,n,!1),i=(n&e.childLanes)!==0,Tc||i){if(X.current===null){if(r=Yu,r!==null&&(s=ut(r,n),s!==0&&s!==a.retryLane))throw a.retryLane=s,yi(e,s),Md(r,e,s),wc;Wd()}t=Pc(e,t,n)}else e=a.treeContext,Yi=um(s.nextSibling),Ji=t,Xi=!0,Zi=null,Qi=!1,e!==null&&J(t,e),t=Nc(t,r),t.flags|=0x8001000;return t}return e=Ei(e.child,{mode:r.mode,children:r.children}),e.ref=t.ref,t.child=e,e.return=t,e}function Ic(e,t){var n=t.ref;if(n===null)e!==null&&e.ref!==null&&(t.flags|=4194816);else{if(typeof n!=`function`&&typeof n!=`object`)throw Error(o(284));(e===null||e.ref!==n)&&(t.flags|=4194816)}}function Lc(e,t,n,r,i){return ga(t),n=Wo(e,t,n,r,void 0,i),r=Jo(),e!==null&&!Tc?(Yo(e,t,i),tl(e,t,i)):(Xi&&r&&Ki(t),t.flags|=1,Ec(e,t,n,i),t.child)}function Rc(e,t,n,r,i,a){return ga(t),t.updateQueue=null,n=Ko(t,r,n,i),Go(e),r=Jo(),e!==null&&!Tc?(Yo(e,t,a),tl(e,t,a)):(Xi&&r&&Ki(t),t.flags|=1,Ec(e,t,n,a),t.child)}function zc(e,t,n,r,i){if(ga(t),t.stateNode===null){var a=Si,o=n.contextType;typeof o==`object`&&o&&(a=_a(o)),a=new n(r,a),t.memoizedState=a.state!==null&&a.state!==void 0?a.state:null,a.updater=dc,t.stateNode=a,a._reactInternals=t,a=t.stateNode,a.props=r,a.state=t.memoizedState,a.refs={},oo(t),o=n.contextType,a.context=typeof o==`object`&&o?_a(o):Si,a.state=t.memoizedState,o=n.getDerivedStateFromProps,typeof o==`function`&&(uc(t,n,o,r),a.state=t.memoizedState),typeof n.getDerivedStateFromProps==`function`||typeof a.getSnapshotBeforeUpdate==`function`||typeof a.UNSAFE_componentWillMount!=`function`&&typeof a.componentWillMount!=`function`||(o=a.state,typeof a.componentWillMount==`function`&&a.componentWillMount(),typeof a.UNSAFE_componentWillMount==`function`&&a.UNSAFE_componentWillMount(),o!==a.state&&dc.enqueueReplaceState(a,a.state,null),mo(t,r,a,i),po(),a.state=t.memoizedState),typeof a.componentDidMount==`function`&&(t.flags|=4194308),r=!0}else if(e===null){a=t.stateNode;var s=t.memoizedProps,c=mc(n,s);a.props=c;var l=a.context,u=n.contextType;o=Si,typeof u==`object`&&u&&(o=_a(u));var d=n.getDerivedStateFromProps;u=typeof d==`function`||typeof a.getSnapshotBeforeUpdate==`function`,s=t.pendingProps!==s,u||typeof a.UNSAFE_componentWillReceiveProps!=`function`&&typeof a.componentWillReceiveProps!=`function`||(s||l!==o)&&pc(t,a,r,o),ao=!1;var f=t.memoizedState;a.state=f,mo(t,r,a,i),po(),l=t.memoizedState,s||f!==l||ao?(typeof d==`function`&&(uc(t,n,d,r),l=t.memoizedState),(c=ao||fc(t,n,c,r,f,l,o))?(u||typeof a.UNSAFE_componentWillMount!=`function`&&typeof a.componentWillMount!=`function`||(typeof a.componentWillMount==`function`&&a.componentWillMount(),typeof a.UNSAFE_componentWillMount==`function`&&a.UNSAFE_componentWillMount()),typeof a.componentDidMount==`function`&&(t.flags|=4194308)):(typeof a.componentDidMount==`function`&&(t.flags|=4194308),t.memoizedProps=r,t.memoizedState=l),a.props=r,a.state=l,a.context=o,r=c):(typeof a.componentDidMount==`function`&&(t.flags|=4194308),r=!1)}else{a=t.stateNode,so(e,t),o=t.memoizedProps,u=mc(n,o),a.props=u,d=t.pendingProps,f=a.context,l=n.contextType,c=Si,typeof l==`object`&&l&&(c=_a(l)),s=n.getDerivedStateFromProps,(l=typeof s==`function`||typeof a.getSnapshotBeforeUpdate==`function`)||typeof a.UNSAFE_componentWillReceiveProps!=`function`&&typeof a.componentWillReceiveProps!=`function`||(o!==d||f!==c)&&pc(t,a,r,c),ao=!1,f=t.memoizedState,a.state=f,mo(t,r,a,i),po();var p=t.memoizedState;o!==d||f!==p||ao||e!==null&&e.dependencies!==null&&ha(e.dependencies)?(typeof s==`function`&&(uc(t,n,s,r),p=t.memoizedState),(u=ao||fc(t,n,u,r,f,p,c)||e!==null&&e.dependencies!==null&&ha(e.dependencies))?(l||typeof a.UNSAFE_componentWillUpdate!=`function`&&typeof a.componentWillUpdate!=`function`||(typeof a.componentWillUpdate==`function`&&a.componentWillUpdate(r,p,c),typeof a.UNSAFE_componentWillUpdate==`function`&&a.UNSAFE_componentWillUpdate(r,p,c)),typeof a.componentDidUpdate==`function`&&(t.flags|=4),typeof a.getSnapshotBeforeUpdate==`function`&&(t.flags|=1024)):(typeof a.componentDidUpdate!=`function`||o===e.memoizedProps&&f===e.memoizedState||(t.flags|=4),typeof a.getSnapshotBeforeUpdate!=`function`||o===e.memoizedProps&&f===e.memoizedState||(t.flags|=1024),t.memoizedProps=r,t.memoizedState=p),a.props=r,a.state=p,a.context=c,r=u):(typeof a.componentDidUpdate!=`function`||o===e.memoizedProps&&f===e.memoizedState||(t.flags|=4),typeof a.getSnapshotBeforeUpdate!=`function`||o===e.memoizedProps&&f===e.memoizedState||(t.flags|=1024),r=!1)}return a=r,Ic(e,t),r=!!(t.flags&128),a||r?(a=t.stateNode,n=r&&typeof n.getDerivedStateFromError!=`function`?null:a.render(),t.flags|=1,e!==null&&r?(t.child=ro(t,e.child,null,i),t.child=ro(t,null,n,i)):Ec(e,t,n,i),t.memoizedState=a.state,e=t.child):e=tl(e,t,i),e}function Bc(e,t,n,r){return ia(),t.flags|=256,Ec(e,t,n,r),t.child}var Vc={dehydrated:null,treeContext:null,retryLane:0,hydrationErrors:null};function Hc(e){return{baseLanes:e,cachePool:Ba()}}function Uc(e,t,n){return e=e===null?0:e.childLanes&~n,t&&(e|=cd),e}function Wc(e,t,n){var r=t.pendingProps,i=!1,a=!!(t.flags&128),o;if((o=a)||(o=e!==null&&e.memoizedState===null?!1:!!(Oo.current&2)),o&&(i=!0,t.flags&=-129),o=!!(t.flags&32),t.flags&=-33,e===null){if(Xi){if(i?Co(t):Eo(),(e=Yi)?(e=om(e,Qi),e=e!==null&&e.data!==`&`?e:null,e!==null&&(t.memoizedState={dehydrated:e,treeContext:Vi===null?null:{id:Hi,overflow:Ui},retryLane:536870912,hydrationErrors:null},n=ji(e),n.return=t,t.child=n,Ji=t,Yi=null)):e=null,e===null)throw ea(t);return t.lanes=cm(e)?32:536870912,null}return a=r.children,r=r.fallback,i?(Eo(),i=t.mode,a=Kc({mode:`hidden`,children:a},i),r=ki(r,i,n,null),a.return=t,r.return=t,a.sibling=r,t.child=a,r=t.child,r.memoizedState=Hc(n),r.childLanes=Uc(e,o,n),t.memoizedState=Vc,jc(null,r)):(Co(t),Gc(t,a))}var s=e.memoizedState;if(s!==null){var c=s.dehydrated;if(c!==null)return Jc(e,t,a,o,r,c,s,n)}return i?(Eo(),i=r.fallback,a=t.mode,s=e.child,c=s.sibling,r=Ei(s,{mode:`hidden`,children:r.children}),r.subtreeFlags=s.subtreeFlags&0x47f00000,c===null?(i=ki(i,a,n,null),i.flags|=2):i=Ei(c,i),i.return=t,r.return=t,r.sibling=i,t.child=r,jc(null,r),r=t.child,i=e.child.memoizedState,i===null?i=Hc(n):(a=i.cachePool,a===null?a=Ba():(s=Ca._currentValue,a=a.parent===s?a:{parent:s,pool:s}),i={baseLanes:i.baseLanes|n,cachePool:a}),r.memoizedState=i,r.childLanes=Uc(e,o,n),t.memoizedState=Vc,jc(e.child,r)):(Co(t),n=e.child,e=n.sibling,n=Ei(n,{mode:`visible`,children:r.children}),n.return=t,n.sibling=null,e!==null&&(o=t.deletions,o===null?(t.deletions=[e],t.flags|=16):o.push(e)),t.child=n,t.memoizedState=null,n)}function Gc(e,t){return t=Kc({mode:`visible`,children:t},e.mode),t.return=e,e.child=t}function Kc(e,t){return e=wi(22,e,null,t),e.lanes=0,e}function qc(e,t,n){return ro(t,e.child,null,n),e=Gc(t,t.pendingProps.children),e.flags|=2,t.memoizedState=null,e}function Jc(e,t,n,r,i,a,s,c){if(n)return t.flags&256?(Co(t),t.flags&=-257,qc(e,t,c)):t.memoizedState===null?(Eo(),a=i.fallback,s=t.mode,i=Kc({mode:`visible`,children:i.children},s),a=ki(a,s,c,null),a.flags|=2,i.return=t,a.return=t,i.sibling=a,t.child=i,ro(t,e.child,null,c),i=t.child,i.memoizedState=Hc(c),i.childLanes=Uc(e,r,c),t.memoizedState=Vc,jc(null,i)):(Eo(),t.child=e.child,t.flags|=128,null);if(Co(t),cm(a)){if(r=a.nextSibling&&a.nextSibling.dataset)var l=r.dgst;return r=l,r!==``&&(i=Error(o(419)),i.stack=``,i.digest=r,oa({value:i,source:null,stack:null})),qc(e,t,c)}if(Tc||ma(e,t,c,!1),r=(c&e.childLanes)!==0,Tc||r){if(X.current!==null)return qc(e,t,c);if(r=Yu,r!==null&&(i=ut(r,c),i!==0&&i!==s.retryLane))throw s.retryLane=i,yi(e,i),Md(r,e,i),wc;return sm(a)||Wd(),qc(e,t,c)}return sm(a)?(t.flags|=192,t.child=e.child,null):(e=s.treeContext,Yi=um(a.nextSibling),Ji=t,Xi=!0,Zi=null,Qi=!1,e!==null&&J(t,e),t=Gc(t,i.children),t.flags|=0x8001000,t)}function Yc(e,t,n){e.lanes|=t;var r=e.alternate;r!==null&&(r.lanes|=t),fa(e.return,t,n)}function Xc(e){for(var t=null;e!==null;){var n=e.alternate;n!==null&&jo(n)===null&&(t=e),e=e.sibling}return t}function Zc(e,t,n,r,i,a){var o=e.memoizedState;o===null?e.memoizedState={isBackwards:t,rendering:null,renderingStartTime:0,last:r,tail:n,tailMode:i,treeForkCount:a}:(o.isBackwards=t,o.rendering=null,o.renderingStartTime=0,o.last=r,o.tail=n,o.tailMode=i,o.treeForkCount=a)}function Qc(e){var t=e.child;for(e.child=null;t!==null;){var n=t.sibling;t.sibling=e.child,e.child=t,t=n}}function $c(e,t,n){var r=t.pendingProps,i=r.revealOrder,a=r.tail;r=r.children;var o=Oo.current;if(t.flags&128)return ko(t,o),null;var s=!!(o&2);if(s?(o=o&1|2,t.flags|=128):o&=1,ko(t,o),i===`backwards`&&e!==null?(Qc(e),Ec(e,t,r,n),Qc(e)):Ec(e,t,r,n),r=Xi?Ri:0,!s&&e!==null&&e.flags&128)e:for(e=t.child;e!==null;){if(e.tag===13)e.memoizedState!==null&&Yc(e,n,t);else if(e.tag===19)Yc(e,n,t);else if(e.child!==null){e.child.return=e,e=e.child;continue}if(e===t)break;for(;e.sibling===null;){if(e.return===null||e.return===t)break e;e=e.return}e.sibling.return=e.return,e=e.sibling}switch(i){case`backwards`:n=Xc(t.child),n===null?(i=t.child,t.child=null):(i=n.sibling,n.sibling=null,Qc(t)),Zc(t,!0,i,null,a,r);break;case`unstable_legacy-backwards`:for(n=null,i=t.child,t.child=null;i!==null;){if(e=i.alternate,e!==null&&jo(e)===null){t.child=i;break}e=i.sibling,i.sibling=n,n=i,i=e}Zc(t,!0,n,null,a,r);break;case`together`:Zc(t,!1,null,null,void 0,r);break;case`independent`:t.memoizedState=null;break;default:n=Xc(t.child),n===null?(i=t.child,t.child=null):(i=n.sibling,n.sibling=null),Zc(t,!1,i,n,a,r)}return t.child}function el(e,t,n){var r=t.pendingProps;return ua(t,t.type,r.value),Ec(e,t,r.children,n),t.child}function tl(e,t,n){if(e!==null&&(t.dependencies=e.dependencies),ad|=t.lanes,(n&t.childLanes)===0){if(e!==null){if(ma(e,t,n,!1),(n&t.childLanes)===0)return null}else return null}if(e!==null&&t.child!==e.child)throw Error(o(153));if(t.child!==null){for(e=t.child,n=Ei(e,e.pendingProps),t.child=n,n.return=t;e.sibling!==null;)e=e.sibling,n=n.sibling=Ei(e,e.pendingProps),n.return=t;n.sibling=null}return t.child}function nl(e,t){return(e.lanes&t)!==0||(e=e.dependencies,!!(e!==null&&ha(e)))}function rl(e,t,n){switch(t.tag){case 3:be(t,t.stateNode.containerInfo),ua(t,Ca,e.memoizedState.cache),ia();break;case 27:case 5:xe(t);break;case 4:be(t,t.stateNode.containerInfo);break;case 10:ua(t,t.type,t.memoizedProps.value);break;case 31:if(t.memoizedState!==null)return t.flags|=128,wo(t),null;break;case 13:var r=t.memoizedState;if(r!==null){if(r.dehydrated!==null)return Co(t),t.flags|=128,null;r=ma(e,t,n,!1);var i=t.child.childLanes;return r||(n&i)!==0?Wc(e,t,n):(Co(t),e=tl(e,t,n),e===null?null:e.sibling)}Co(t);break;case 19:if(t.flags&128)return $c(e,t,n);if(i=!!(e.flags&128),r=(n&t.childLanes)!==0,r||=(ma(e,t,n,!1),(n&t.childLanes)!==0),i){if(r)return $c(e,t,n);t.flags|=128}if(i=t.memoizedState,i!==null&&(i.rendering=null,i.tail=null,i.lastEffect=null),ko(t,Oo.current),r)break;return null;case 22:return t.lanes=0,Ac(e,t,n,t.pendingProps);case 24:ua(t,Ca,e.memoizedState.cache)}return tl(e,t,n)}function il(e,t,n){if(e!==null){if(e.memoizedProps!==t.pendingProps)Tc=!0;else{if(!nl(e,n)&&!(t.flags&128))return Tc=!1,rl(e,t,n);Tc=!!(e.flags&131072)}}else Tc=!1,Xi&&t.flags&1048576&&Gi(t,Ri,t.index);switch(t.lanes=0,t.tag){case 16:e:{var r=t.pendingProps;if(e=qa(t.elementType),t.type=e,typeof e==`function`)Ti(e)?(r=mc(e,r),t.tag=1,t=zc(null,t,e,r,n)):(t.tag=0,t=Lc(null,t,e,r,n));else{if(e!=null){var i=e.$$typeof;if(i===ee){t.tag=11,t=Dc(null,t,e,r,n);break e}if(i===R){t.tag=14,t=Oc(null,t,e,r,n);break e}if(i===F){t.tag=10,t.type=e,t=el(null,t,n);break e}}throw t=ce(e)||e,Error(o(306,t,``))}}return t;case 0:return Lc(e,t,t.type,t.pendingProps,n);case 1:return r=t.type,i=mc(r,t.pendingProps),zc(e,t,r,i,n);case 3:e:{if(be(t,t.stateNode.containerInfo),e===null)throw Error(o(387));r=t.pendingProps;var a=t.memoizedState;i=a.element,so(e,t),mo(t,r,null,n);var s=t.memoizedState;if(r=s.cache,ua(t,Ca,r),r!==a.cache&&pa(t,[Ca],n,!0),po(),r=s.element,a.isDehydrated){if(a={element:r,isDehydrated:!1,cache:s.cache},t.updateQueue.baseState=a,t.memoizedState=a,t.flags&256){t=Bc(e,t,r,n);break e}if(r!==i){i=Pi(Error(o(424)),t),oa(i),t=Bc(e,t,r,n);break e}for(e=t.stateNode.containerInfo,e=e.nodeType===9?e.body:e.nodeName===`HTML`?e.ownerDocument.body:e,Yi=um(e.firstChild),Ji=t,Xi=!0,Zi=null,Qi=!0,n=io(t,null,r,n),t.child=n;n;)n.flags=n.flags&-3|0x8001000,n=n.sibling}else{if(ia(),r===i){t=tl(e,t,n);break e}Ec(e,t,r,n)}t=t.child}return t;case 26:return Ic(e,t),e===null?(n=Pm(t.type,null,t.pendingProps,null))?t.memoizedState=n:Xi||(t.stateNode=pp(t.type,t.pendingProps,ve.current,t)):t.memoizedState=Pm(t.type,e.memoizedProps,t.pendingProps,e.memoizedState),null;case 27:return xe(t),e===null&&Xi&&(r=t.stateNode=gm(t.type,t.pendingProps,ve.current),Ji=t,Qi=!0,i=Yi,Cp(t.type)?(dm=i,Yi=um(r.firstChild)):Yi=i),Ec(e,t,t.pendingProps.children,n),Ic(e,t),e===null&&(t.flags|=4194304),t.child;case 5:return e===null&&Xi&&((i=r=Yi)&&(r=im(r,t.type,t.pendingProps,Qi),r===null?i=!1:(t.stateNode=r,Ji=t,Yi=um(r.firstChild),Qi=!1,i=!0)),i||ea(t)),xe(t),i=t.type,a=t.pendingProps,s=e===null?null:e.memoizedProps,r=a.children,mp(i,a)?r=null:s!==null&&mp(i,s)&&(t.flags|=32),t.memoizedState!==null&&(i=Wo(e,t,qo,null,null,n),ch._currentValue=i),Ic(e,t),Ec(e,t,r,n),t.child;case 6:return e===null&&Xi&&((e=n=Yi)&&(n=am(n,t.pendingProps,Qi),n===null?e=!1:(t.stateNode=n,Ji=t,Yi=null,e=!0)),e||ea(t)),null;case 13:return Wc(e,t,n);case 4:return be(t,t.stateNode.containerInfo),r=t.pendingProps,e===null?t.child=ro(t,null,r,n):Ec(e,t,r,n),t.child;case 11:return Dc(e,t,t.type,t.pendingProps,n);case 7:return r=t.pendingProps,Ic(e,t),Ec(e,t,r,n),t.child;case 8:case 12:return Ec(e,t,t.pendingProps.children,n),t.child;case 10:return el(e,t,n);case 9:return i=t.type._context,r=t.pendingProps.children,ga(t),i=_a(i),r=r(i),t.flags|=1,Ec(e,t,r,n),t.child;case 14:return Oc(e,t,t.type,t.pendingProps,n);case 15:return kc(e,t,t.type,t.pendingProps,n);case 19:return $c(e,t,n);case 31:return Fc(e,t,n);case 22:return Ac(e,t,n,t.pendingProps);case 24:return ga(t),r=_a(Ca),e===null?(i=Ra(),i===null&&(i=Yu,a=wa(),i.pooledCache=a,a.refCount++,a!==null&&(i.pooledCacheLanes|=n),i=a),t.memoizedState={parent:r,cache:i},oo(t),ua(t,Ca,i)):((e.lanes&n)!==0&&(so(e,t),mo(t,null,null,n),po()),i=e.memoizedState,a=t.memoizedState,i.parent===r?(r=a.cache,ua(t,Ca,r),r!==i.cache&&pa(t,[Ca],n,!0)):(i={parent:r,cache:r},t.memoizedState=i,t.lanes===0&&(t.memoizedState=t.updateQueue.baseState=i),ua(t,Ca,r))),Ec(e,t,t.pendingProps.children,n),t.child;case 30:return t.stateNode===null&&(t.stateNode={autoName:null,paired:null,clones:null,ref:null}),r=t.pendingProps,r.name!=null&&r.name!==`auto`?t.flags|=e===null?18882560:18874368:Xi&&Ki(t),e!==null&&e.memoizedProps.name!==r.name?t.flags|=4194816:Ic(e,t),Ec(e,t,r.children,n),t.child;case 29:throw t.pendingProps}throw Error(o(156,t.tag))}function al(e){e.flags|=4}function ol(e,t,n,r,i){var a;if((a=!!(e.mode&32))&&(a=n===null?Ym(t,r):Ym(t,r)&&(r.src!==n.src||r.srcSet!==n.srcSet)),a){if(e.flags|=16777216,(i&335544128)===i){if(e.stateNode.complete)e.flags|=8192;else if(Vd())e.flags|=8192;else throw Ja=Wa,Ha}}else e.flags&=-16777217}function sl(e,t){if(t.type!==`stylesheet`||t.state.loading&4)e.flags&=-16777217;else if(e.flags|=16777216,!Xm(t)){if(Vd())e.flags|=8192;else throw Ja=Wa,Ha}}function cl(e,t){t!==null&&(e.flags|=4),e.flags&16384&&(t=e.tag===22?536870912:it(),e.lanes|=t,ld|=t)}function ll(e,t){if(!Xi)switch(e.tailMode){case`visible`:break;case`collapsed`:for(var n=e.tail,r=null;n!==null;)n.alternate!==null&&(r=n),n=n.sibling;r===null?t||e.tail===null?e.tail=null:e.tail.sibling=null:r.sibling=null;break;default:for(t=e.tail,n=null;t!==null;)t.alternate!==null&&(n=t),t=t.sibling;n===null?e.tail=null:n.sibling=null}}function ul(e){var t=e.alternate!==null&&e.alternate.child===e.child,n=0,r=0;if(t)for(var i=e.child;i!==null;)n|=i.lanes|i.childLanes,r|=i.subtreeFlags&0x47f00000,r|=i.flags&0x47f00000,i.return=e,i=i.sibling;else for(i=e.child;i!==null;)n|=i.lanes|i.childLanes,r|=i.subtreeFlags,r|=i.flags,i.return=e,i=i.sibling;return e.subtreeFlags|=r,e.childLanes=n,t}function dl(e,t,n){var r=t.pendingProps;switch(qi(t),t.tag){case 16:case 15:case 0:case 11:case 7:case 8:case 12:case 9:case 14:case 1:return ul(t),null;case 3:return n=t.stateNode,r=null,e!==null&&(r=e.memoizedState.cache),t.memoizedState.cache!==r&&(t.flags|=2048),da(Ca),U(),n.pendingContext&&(n.context=n.pendingContext,n.pendingContext=null),(e===null||e.child===null)&&(ra(t)?al(t):e===null||e.memoizedState.isDehydrated&&!(t.flags&256)||(t.flags|=1024,aa())),ul(t),null;case 26:var i=t.type,a=t.memoizedState;return e===null?(al(t),a===null?(ul(t),ol(t,i,null,r,n)):(ul(t),sl(t,a))):a?a===e.memoizedState?(ul(t),t.flags&=-16777217):(al(t),ul(t),sl(t,a)):(e=e.memoizedProps,e!==r&&al(t),ul(t),ol(t,i,e,r,n)),null;case 27:if(Se(t),n=ve.current,i=t.type,e!==null&&t.stateNode!=null)e.memoizedProps!==r&&al(t);else{if(!r){if(t.stateNode===null)throw Error(o(166));return ul(t),t.subtreeFlags&=-33554433,null}e=ge.current,ra(t)?ta(t,e):(e=gm(i,r,n),t.stateNode=e,al(t))}return ul(t),t.subtreeFlags&=-33554433,null;case 5:if(Se(t),i=t.type,e!==null&&t.stateNode!=null)e.memoizedProps!==r&&al(t);else{if(!r){if(t.stateNode===null)throw Error(o(166));return ul(t),t.subtreeFlags&=-33554433,null}if(a=ge.current,ra(t))ta(t,a);else{var s=up(ve.current);switch(a){case 1:a=s.createElementNS(`http://www.w3.org/2000/svg`,i);break;case 2:a=s.createElementNS(`http://www.w3.org/1998/Math/MathML`,i);break;default:switch(i){case`svg`:a=s.createElementNS(`http://www.w3.org/2000/svg`,i);break;case`math`:a=s.createElementNS(`http://www.w3.org/1998/Math/MathML`,i);break;case`script`:a=s.createElement(`div`),a.innerHTML=`<script><\/script>`,a=a.removeChild(a.firstChild);break;case`select`:a=typeof r.is==`string`?s.createElement(`select`,{is:r.is}):s.createElement(`select`),r.multiple?a.multiple=!0:r.size&&(a.size=r.size);break;default:a=typeof r.is==`string`?s.createElement(i,{is:r.is}):s.createElement(i)}}a[gt]=t,a[_t]=r;e:for(s=t.child;s!==null;){if(s.tag===5||s.tag===6)a.appendChild(s.stateNode);else if(s.tag!==4&&s.tag!==27&&s.child!==null){s.child.return=s,s=s.child;continue}if(s===t)break;for(;s.sibling===null;){if(s.return===null||s.return===t)break e;s=s.return}s.sibling.return=s.return,s=s.sibling}switch(t.stateNode=a,rp(a,i,r),i){case`button`:case`input`:case`select`:case`textarea`:r=!!r.autoFocus;break;case`img`:r=!0;break;default:r=!1}r&&al(t)}}return ul(t),t.subtreeFlags&=-33554433,ol(t,t.type,e===null?null:e.memoizedProps,t.pendingProps,n),null;case 6:if(e&&t.stateNode!=null)e.memoizedProps!==r&&al(t);else{if(typeof r!=`string`&&t.stateNode===null)throw Error(o(166));if(e=ve.current,ra(t)){if(e=t.stateNode,n=t.memoizedProps,r=null,i=Ji,i!==null)switch(i.tag){case 27:case 5:r=i.memoizedProps}e[gt]=t,e=!!(e.nodeValue===n||r!==null&&!0===r.suppressHydrationWarning||ep(e.nodeValue,n)),e||ea(t,!0)}else e=up(e).createTextNode(r),e[gt]=t,t.stateNode=e}return ul(t),null;case 31:if(n=t.memoizedState,e===null||e.memoizedState!==null){if(r=ra(t),n!==null){if(e===null){if(!r)throw Error(o(318));if(e=t.memoizedState,e=e===null?null:e.dehydrated,!e)throw Error(o(557));e[gt]=t}else ia(),!(t.flags&128)&&(t.memoizedState=null),t.flags|=4;ul(t),e=!1}else n=aa(),e!==null&&e.memoizedState!==null&&(e.memoizedState.hydrationErrors=n),e=!0;if(!e)return t.flags&256?(Do(t),t):(Do(t),null);if(t.flags&128)throw Error(o(558))}return ul(t),null;case 13:if(r=t.memoizedState,e===null||e.memoizedState!==null&&e.memoizedState.dehydrated!==null){if(i=ra(t),r!==null&&r.dehydrated!==null){if(e===null){if(!i)throw Error(o(318));if(i=t.memoizedState,i=i===null?null:i.dehydrated,!i)throw Error(o(317));i[gt]=t}else ia(),!(t.flags&128)&&(t.memoizedState=null),t.flags|=4;ul(t),i=!1}else i=aa(),e!==null&&e.memoizedState!==null&&(e.memoizedState.hydrationErrors=i),i=!0;if(!i)return t.flags&256?(Do(t),t):(Do(t),null)}return Do(t),t.flags&128?(t.lanes=n,t):(n=r!==null,e=e!==null&&e.memoizedState!==null,n&&(r=t.child,i=null,r.alternate!==null&&r.alternate.memoizedState!==null&&r.alternate.memoizedState.cachePool!==null&&(i=r.alternate.memoizedState.cachePool.pool),a=null,r.memoizedState!==null&&r.memoizedState.cachePool!==null&&(a=r.memoizedState.cachePool.pool),a!==i&&(r.flags|=2048)),n!==e&&n&&(t.child.flags|=8192),cl(t,t.updateQueue),ul(t),null);case 4:return U(),e===null&&Wf(t.stateNode.containerInfo),t.flags|=67108864,ul(t),null;case 10:return da(t.type),ul(t),null;case 19:if(Ao(t),r=t.memoizedState,r===null)return ul(t),null;if(i=!!(t.flags&128),a=r.rendering,a===null){if(i)ll(r,!1);else{if(id!==0||e!==null&&e.flags&128)for(e=t.child;e!==null;){if(a=jo(e),a!==null){for(t.flags|=128,ll(r,!1),e=a.updateQueue,t.updateQueue=e,cl(t,e),t.subtreeFlags=0,e=n,n=t.child;n!==null;)Di(n,e),n=n.sibling;return ko(t,Oo.current&1|2),Xi&&Wi(t,r.treeForkCount),t.child}e=e.sibling}r.tail!==null&&Pe()>hd&&(t.flags|=128,i=!0,ll(r,!1),t.lanes=4194304)}}else{if(!i){if(e=jo(a),e!==null){if(t.flags|=128,i=!0,e=e.updateQueue,t.updateQueue=e,cl(t,e),ll(r,!0),r.tail===null&&r.tailMode!==`collapsed`&&r.tailMode!==`visible`&&!a.alternate&&!Xi)return ul(t),null}else 2*Pe()-r.renderingStartTime>hd&&n!==536870912&&(t.flags|=128,i=!0,ll(r,!1),t.lanes=4194304)}r.isBackwards?(a.sibling=t.child,t.child=a):(e=r.last,e===null?t.child=a:e.sibling=a,r.last=a)}if(r.tail!==null){e=r.tail;e:{for(n=e;n!==null;){if(n.alternate!==null){n=!1;break e}n=n.sibling}n=!0}return r.rendering=e,r.tail=e.sibling,r.renderingStartTime=Pe(),e.sibling=null,a=Oo.current,a=i?a&1|2:a&1,r.tailMode===`visible`||r.tailMode===`collapsed`||!n||Xi?ko(t,a):(n=a,he(xo,t),he(Oo,n),So===null&&(So=t)),Xi&&Wi(t,r.treeForkCount),e}return ul(t),null;case 22:case 23:return Do(t),bo(),r=t.memoizedState!==null,e===null?r&&(t.flags|=8192):e.memoizedState!==null!==r&&(t.flags|=8192),r?n&536870912&&!(t.flags&128)&&(ul(t),t.subtreeFlags&6&&(t.flags|=8192)):ul(t),n=t.updateQueue,n!==null&&cl(t,n.retryQueue),n=null,e!==null&&e.memoizedState!==null&&e.memoizedState.cachePool!==null&&(n=e.memoizedState.cachePool.pool),r=null,t.memoizedState!==null&&t.memoizedState.cachePool!==null&&(r=t.memoizedState.cachePool.pool),r!==n&&(t.flags|=2048),e!==null&&me(La),null;case 24:return n=null,e!==null&&(n=e.memoizedState.cache),t.memoizedState.cache!==n&&(t.flags|=2048),da(Ca),ul(t),null;case 25:return null;case 30:return t.flags|=33554432,ul(t),null}throw Error(o(156,t.tag))}function fl(e,t){switch(qi(t),t.tag){case 1:return e=t.flags,e&65536?(t.flags=e&-65537|128,t):null;case 3:return da(Ca),U(),e=t.flags,e&65536&&!(e&128)?(t.flags=e&-65537|128,t):null;case 26:case 27:case 5:return Se(t),null;case 31:if(t.memoizedState!==null){if(Do(t),t.alternate===null)throw Error(o(340));ia()}return e=t.flags,e&65536?(t.flags=e&-65537|128,t):null;case 13:if(Do(t),e=t.memoizedState,e!==null&&e.dehydrated!==null){if(t.alternate===null)throw Error(o(340));ia()}return e=t.flags,e&65536?(t.flags=e&-65537|128,t):null;case 19:return Ao(t),e=t.flags,e&65536?(t.flags=e&-65537|128,e=t.memoizedState,e!==null&&(e.rendering=null,e.tail=null),t.flags|=4,t):null;case 4:return U(),null;case 10:return da(t.type),null;case 22:case 23:return Do(t),bo(),e!==null&&me(La),e=t.flags,e&65536?(t.flags=e&-65537|128,t):null;case 24:return da(Ca),null;default:return null}}function pl(e,t){switch(qi(t),t.tag){case 3:da(Ca),U();break;case 26:case 27:case 5:Se(t);break;case 4:U();break;case 31:t.memoizedState!==null&&Do(t);break;case 13:Do(t);break;case 19:Ao(t);break;case 10:da(t.type);break;case 22:case 23:Do(t),bo(),e!==null&&me(La);break;case 24:da(Ca)}}function ml(e,t){try{var n=t.updateQueue,r=n===null?null:n.lastEffect;if(r!==null){var i=r.next;n=i;do{if((n.tag&e)===e){r=void 0;var a=n.create,o=n.inst;r=a(),o.destroy=r}n=n.next}while(n!==i)}}catch(e){ff(t,t.return,e)}}function hl(e,t,n){try{var r=t.updateQueue,i=r===null?null:r.lastEffect;if(i!==null){var a=i.next;r=a;do{if((r.tag&e)===e){var o=r.inst,s=o.destroy;if(s!==void 0){o.destroy=void 0,i=t;var c=n,l=s;try{l()}catch(e){ff(i,c,e)}}}r=r.next}while(r!==a)}}catch(e){ff(t,t.return,e)}}function gl(e){var t=e.updateQueue;if(t!==null){var n=e.stateNode;try{go(t,n)}catch(t){ff(e,e.return,t)}}}function _l(e,t,n){n.props=mc(e.type,e.memoizedProps),n.state=e.memoizedState;try{n.componentWillUnmount()}catch(n){ff(e,t,n)}}function vl(e,t){try{var n=e.ref;if(n!==null){switch(e.tag){case 26:case 27:case 5:var r=e.stateNode;break;case 30:var i=e.stateNode,a=li(e.memoizedProps,i);(i.ref===null||i.ref.name!==a)&&(i.ref=Fp(a)),r=i.ref;break;case 7:if(e.stateNode===null){var o=new Ip(e);h(e.child,!1,$p,o,void 0,void 0),e.stateNode=o}r=e.stateNode;break;default:r=e.stateNode}typeof n==`function`?e.refCleanup=n(r):n.current=r}}catch(n){ff(e,t,n)}}function yl(e,t){var n=e.ref,r=e.refCleanup;if(n!==null){if(typeof r==`function`)try{r()}catch(n){ff(e,t,n)}finally{e.refCleanup=null,e=e.alternate,e!=null&&(e.refCleanup=null)}else if(typeof n==`function`)try{n(null)}catch(n){ff(e,t,n)}else n.current=null}}function bl(e,t){if((e.tag===5||e.tag===27||e.tag===6)&&e.alternate===null&&t!==null)for(var n=0;n<t.length;n++)tm(e.stateNode,t[n])}function xl(e){for(var t=e.return;t!==null&&(wl(t)&&tm(e.stateNode,t.stateNode),!Cl(t));)t=t.return}function Sl(e){for(var t=e.return;t!==null&&(wl(t)&&nm(e.stateNode,t.stateNode),!Cl(t));)t=t.return}function Cl(e){return e.tag===5||e.tag===3||e.tag===27}function wl(e){return e&&e.tag===7&&e.stateNode!==null}function Tl(e){var t=e.type,n=e.memoizedProps,r=e.stateNode;try{switch(t){case`button`:case`input`:case`select`:case`textarea`:n.autoFocus&&r.focus();break;case`img`:n.src?r.src=n.src:n.srcSet&&(r.srcset=n.srcSet)}}catch(t){ff(e,e.return,t)}}function El(e,t,n){try{var r=e.stateNode;ap(r,e.type,n,t),r[_t]=t}catch(t){ff(e,e.return,t)}}function Dl(e){return e.tag===5||e.tag===3||e.tag===26||e.tag===27&&Cp(e.type)||e.tag===4}function Ol(e){e:for(;;){for(;e.sibling===null;){if(e.return===null||Dl(e.return))return null;e=e.return}for(e.sibling.return=e.return,e=e.sibling;e.tag!==5&&e.tag!==6&&e.tag!==18;){if(e.tag===27&&Cp(e.type)||e.flags&2||e.child===null||e.tag===4)continue e;e.child.return=e,e=e.child}if(!(e.flags&2))return e.stateNode}}function kl(e,t,n,r){var i=e.tag;if(i===5||i===6)i=e.stateNode,t?(n.nodeType===9?n.body:n.nodeName===`HTML`?n.ownerDocument.body:n).insertBefore(i,t):(t=n.nodeType===9?n.body:n.nodeName===`HTML`?n.ownerDocument.body:n,t.appendChild(i),n=n._reactRootContainer,n!=null||t.onclick!==null||(t.onclick=pn)),bl(e,r),Bt=!0;else if(i!==4&&(i===27&&(bl(e,r),r=null,Cp(e.type)&&(n=e.stateNode,t=null)),e=e.child,e!==null))for(kl(e,t,n,r),e=e.sibling;e!==null;)kl(e,t,n,r),e=e.sibling}function Al(e,t,n,r){var i=e.tag;if(i===5||i===6)i=e.stateNode,t?n.insertBefore(i,t):n.appendChild(i),bl(e,r),Bt=!0;else if(i!==4&&(i===27&&(bl(e,r),r=null,Cp(e.type)&&(n=e.stateNode)),e=e.child,e!==null))for(Al(e,t,n,r),e=e.sibling;e!==null;)Al(e,t,n,r),e=e.sibling}function jl(e){var t=e.stateNode,n=e.memoizedProps;try{for(var r=e.type,i=t.attributes;i.length;)t.removeAttributeNode(i[0]);rp(t,r,n),t[gt]=e,t[_t]=n}catch(t){ff(e,e.return,t)}}var Ml=!1,Nl=null;function Pl(e){(e.tag===30||e.subtreeFlags&33554432)&&(Ml=!0)}var Fl=null;function Il(){var e=Fl;return Fl=null,e}var Ll=0;function Rl(e,t,n,r,i){return Ll=0,zl(e.child,t,n,r,i)}function zl(e,t,n,r,i){for(var a=!1;e!==null;){if(e.tag===5){var o=e.stateNode;if(r!==null){var s=kp(o);r.push(s),s.view&&(a=!0)}else a||kp(o).view&&(a=!0);Ml=!0,Ep(o,Ll===0?t:t+`_`+Ll,n),Ll++}else e.tag===22&&e.memoizedState!==null||e.tag===30&&i||zl(e.child,t,n,r,i)&&(a=!0);e=e.sibling}return a}function Bl(e,t){for(;e!==null;)e.tag===5?Dp(e.stateNode,e.memoizedProps):e.tag===22&&e.memoizedState!==null||e.tag===30&&t||Bl(e.child,t),e=e.sibling}function Vl(e){if(e.subtreeFlags&18874368)for(e=e.child;e!==null;){if((e.tag!==22||e.memoizedState===null)&&(Vl(e),e.tag===30&&e.flags&18874368&&e.stateNode.paired)){var t=e.memoizedProps;if(t.name==null||t.name===`auto`)throw Error(o(544));var n=t.name;t=di(t.default,t.share),t!==`none`&&(Rl(e,n,t,null,!1)||Bl(e.child,!1))}e=e.sibling}}function Hl(e,t){if(e.tag===30){var n=e.stateNode,r=e.memoizedProps,i=li(r,n),a=di(r.default,n.paired?r.share:r.enter);a===`none`?Vl(e):Rl(e,i,a,null,!1)?(Vl(e),n.paired||t||jd(e,r.onEnter)):Bl(e.child,!1)}else if(e.subtreeFlags&33554432)for(e=e.child;e!==null;)Hl(e,t),e=e.sibling;else Vl(e)}function Ul(e){if(Nl!==null&&Nl.size!==0){var t=Nl;if(e.subtreeFlags&18874368)for(e=e.child;e!==null;){if(e.tag!==22||e.memoizedState===null){if(e.tag===30&&e.flags&18874368){var n=e.memoizedProps,r=n.name;if(r!=null&&r!==`auto`){var i=t.get(r);if(i!==void 0){var a=di(n.default,n.share);if(a!==`none`&&(Rl(e,r,a,null,!1)?(a=e.stateNode,i.paired=a,a.paired=i,jd(e,n.onShare)):Bl(e.child,!1)),t.delete(r),t.size===0)break}}}Ul(e)}e=e.sibling}}}function Wl(e){if(e.tag===30){var t=e.memoizedProps,n=li(t,e.stateNode),r=Nl===null?void 0:Nl.get(n),i=di(t.default,r===void 0?t.exit:t.share);i!==`none`&&(Rl(e,n,i,null,!1)?r===void 0?jd(e,t.onExit):(i=e.stateNode,r.paired=i,i.paired=r,Nl.delete(n),jd(e,t.onShare)):Bl(e.child,!1)),Nl!==null&&Ul(e)}else if(e.subtreeFlags&33554432)for(e=e.child;e!==null;)Wl(e),e=e.sibling;else Nl!==null&&Ul(e)}function Gl(e){for(e=e.child;e!==null;){if(e.tag===30){var t=e.memoizedProps,n=li(t,e.stateNode);t=di(t.default,t.update),e.flags&=-5,t!==`none`&&Rl(e,n,t,e.memoizedState=[],!1)}else e.subtreeFlags&33554432&&Gl(e);e=e.sibling}}function Kl(e){if(e.subtreeFlags&18874368)for(e=e.child;e!==null;){if(e.tag!==22||e.memoizedState===null){if(e.tag===30&&e.flags&18874368){var t=e.stateNode;t.paired!==null&&(t.paired=null,Bl(e.child,!1))}Kl(e)}e=e.sibling}}function ql(e){if(e.tag===30)e.stateNode.paired=null,Bl(e.child,!1),Kl(e);else if(e.subtreeFlags&33554432)for(e=e.child;e!==null;)ql(e),e=e.sibling;else Kl(e)}function Jl(e){for(e=e.child;e!==null;)e.tag===30?Bl(e.child,!1):e.subtreeFlags&33554432&&Jl(e),e=e.sibling}function Yl(e,t,n,r,i,a,o){for(var s=!1;t!==null;){if(t.tag===5){var c=t.stateNode;if(a!==null&&Ll<a.length){var l=a[Ll],u=kp(c);(l.view||u.view)&&(s=!0);var d;if(d=!(e.flags&4)){if(u.clip)d=!0;else{d=l.rect;var f=u.rect;d=d.y!==f.y||d.x!==f.x||d.height!==f.height||d.width!==f.width}}d&&(e.flags|=4),u.abs?u=!l.abs:(l=l.rect,u=u.rect,u=l.height!==u.height||l.width!==u.width),u&&(e.flags|=32)}else e.flags|=32;e.flags&4&&Ep(c,Ll===0?n:n+`_`+Ll,i),s&&e.flags&4||(Fl===null&&(Fl=[]),Fl.push(c,Ll===0?r:r+`_`+Ll,t.memoizedProps)),Ll++}else(t.tag!==22||t.memoizedState===null)&&(t.tag===30&&o?e.flags|=t.flags&32:Yl(e,t.child,n,r,i,a,o)&&(s=!0));t=t.sibling}return s}function Xl(e,t){for(e=e.child;e!==null;){if(e.tag===30){var n=e.memoizedProps,r=e.stateNode,i=li(n,r),a=di(n.default,n.update);if(t){r=r.clones;var o=r===null?null:r.map(Ap)}else o=e.memoizedState,e.memoizedState=null;r=e;var s=e.child;Ll=0,i=Yl(r,s,i,i,a,o,!1),e.flags&4&&i&&(t||jd(e,n.onUpdate))}else e.subtreeFlags&33554432&&Xl(e,t);e=e.sibling}}var Zl=!1,Ql=!1,$l=!1,eu=!1,tu=typeof WeakSet==`function`?WeakSet:Set,nu=null,ru=!1,iu=!1,au=!1,ou=!1;function su(e,t,n){if(e=e.containerInfo,cp=_h,e=zr(e),Br(e)){if(`selectionStart`in e)var r={start:e.selectionStart,end:e.selectionEnd};else e:{r=(r=e.ownerDocument)&&r.defaultView||window;var i=r.getSelection&&r.getSelection();if(i&&i.rangeCount!==0){r=i.anchorNode;var a=i.anchorOffset,o=i.focusNode;i=i.focusOffset;try{r.nodeType,o.nodeType}catch{r=null;break e}var s=0,c=-1,l=-1,u=0,d=0,f=e,p=null;t:for(;;){for(var m;f!==r||a!==0&&f.nodeType!==3||(c=s+a),f!==o||i!==0&&f.nodeType!==3||(l=s+i),f.nodeType===3&&(s+=f.nodeValue.length),(m=f.firstChild)!==null;)p=f,f=m;for(;;){if(f===e)break t;if(p===r&&++u===a&&(c=s),p===o&&++d===i&&(l=s),(m=f.nextSibling)!==null)break;f=p,p=f.parentNode}f=m}r=c===-1||l===-1?null:{start:c,end:l}}else r=null}r||={start:0,end:0}}else r=null;for(lp={focusedElem:e,selectionRange:r},_h=!1,n=(n&335544064)===n,nu=t,t=n?9270:1024;nu!==null;){if(e=nu,n&&(r=e.deletions,r!==null))for(a=0;a<r.length;a++)n&&Wl(r[a]);if(e.alternate===null&&e.flags&2)n&&Pl(e),cu(n);else{if(e.tag===22){if(r=e.alternate,e.memoizedState!==null){r!==null&&r.memoizedState===null&&n&&Wl(r),cu(n);continue}if(r!==null&&r.memoizedState!==null){n&&Pl(e),cu(n);continue}}r=e.child,(e.subtreeFlags&t)!==0&&r!==null?(r.return=e,nu=r):(n&&Gl(e),cu(n))}}Nl=null}function cu(e){for(;nu!==null;){var t=nu,n=e,r=t.alternate,i=t.flags;switch(t.tag){case 0:case 11:case 15:break;case 1:if(i&1024&&r!==null){n=void 0,i=r.memoizedProps,r=r.memoizedState;var a=t.stateNode;try{var s=mc(t.type,i);n=a.getSnapshotBeforeUpdate(s,r),a.__reactInternalSnapshotBeforeUpdate=n}catch(e){ff(t,t.return,e)}}break;case 3:if(i&1024){if(r=t.stateNode.containerInfo,n=r.nodeType,n===9)rm(r);else if(n===1)switch(r.nodeName){case`HEAD`:case`HTML`:case`BODY`:rm(r);break;default:r.textContent=``}}break;case 5:case 26:case 27:case 6:case 4:case 17:break;case 30:n&&r!==null&&(n=li(r.memoizedProps,r.stateNode),i=t.memoizedProps,i=di(i.default,i.update),i!==`none`&&Rl(r,n,i,r.memoizedState=[],!0));break;default:if(i&1024)throw Error(o(163))}if(r=t.sibling,r!==null){r.return=t.return,nu=r;break}nu=t.return}}function lu(e,t,n){var r=n.flags;switch(n.tag){case 0:case 11:case 15:ku(e,n),r&4&&ml(5,n);break;case 1:if(ku(e,n),r&4){if(e=n.stateNode,t===null)try{e.componentDidMount()}catch(e){ff(n,n.return,e)}else{var i=mc(n.type,t.memoizedProps);t=t.memoizedState;try{e.componentDidUpdate(i,t,e.__reactInternalSnapshotBeforeUpdate)}catch(e){ff(n,n.return,e)}}}r&64&&gl(n),r&512&&vl(n,n.return);break;case 3:if(ku(e,n),r&64&&(e=n.updateQueue,e!==null)){if(t=null,n.child!==null)switch(n.child.tag){case 27:case 5:case 1:t=n.child.stateNode}try{go(e,t)}catch(e){ff(n,n.return,e)}}break;case 27:t===null&&r&4&&jl(n);case 26:case 5:ku(e,n),t===null&&r&4&&Tl(n),r&512&&vl(n,n.return);break;case 12:ku(e,n);break;case 31:ku(e,n),r&4&&vu(e,n);break;case 13:ku(e,n),r&4&&yu(e,n),r&64&&(e=n.memoizedState,e!==null&&(e=e.dehydrated,e!==null&&(n=gf.bind(null,n),lm(e,n))));break;case 22:if(r=n.memoizedState!==null||Zl,!r){var a=t!==null&&t.memoizedState!==null||Ql;t=Zl,i=Ql,Zl=r,(Ql=a)&&!i?(r=2,n.subtreeFlags&8772&&(r|=1),ju(e,n,r)):ku(e,n),Zl=t,Ql=i}break;case 30:ku(e,n),r&512&&vl(n,n.return);break;case 7:r&512&&vl(n,n.return);default:ku(e,n)}}function uu(e,t){for(e=e.child;e!==null;)du(e,t),e=e.sibling}function du(e,t){switch(e.tag){case 5:case 26:try{var n=e.stateNode;if(t){var r=n.style;typeof r.setProperty==`function`?r.setProperty(`display`,`none`,`important`):r.display=`none`}else{var i=e.stateNode,a=e.memoizedProps.style,o=a!=null&&a.hasOwnProperty(`display`)?a.display:null;i.style.display=o==null||typeof o==`boolean`?``:(``+o).trim()}}catch(t){ff(e,e.return,t)}fu(e,t);break;case 6:try{e.stateNode.nodeValue=t?``:e.memoizedProps,Bt=!0}catch(t){ff(e,e.return,t)}break;case 18:try{var s=e.stateNode;t?Tp(s,!0):Tp(e.stateNode,!1)}catch(t){ff(e,e.return,t)}break;case 22:case 23:e.memoizedState===null&&uu(e,t);break;default:uu(e,t)}}function fu(e,t){if(e.subtreeFlags&67108864)for(e=e.child;e!==null;){e:{var n=e,r=t;switch(n.tag){case 4:du(n,r);break e;case 22:n.memoizedState===null&&fu(n,r);break e;default:fu(n,r)}}e=e.sibling}}function pu(e){var t=e.alternate;t!==null&&(e.alternate=null,pu(t)),e.child=null,e.deletions=null,e.sibling=null,e.tag===5&&(t=e.stateNode,t!==null&&Tt(t)),e.stateNode=null,e.return=null,e.dependencies=null,e.memoizedProps=null,e.memoizedState=null,e.pendingProps=null,e.stateNode=null,e.updateQueue=null}var mu=null,hu=!1;function gu(e,t,n){for(n=n.child;n!==null;)_u(e,t,n),n=n.sibling}function _u(e,t,n){if(We&&typeof We.onCommitFiberUnmount==`function`)try{We.onCommitFiberUnmount(Ue,n)}catch{}switch(n.tag){case 26:Ql||yl(n,t),gu(e,t,n),n.memoizedState?n.memoizedState.count--:n.stateNode&&!Ql&&(n=n.stateNode,n.parentNode.removeChild(n));break;case 27:Ql||yl(n,t),Sl(n);var r=mu,i=hu;Cp(n.type)&&(mu=n.stateNode,hu=!1),gu(e,t,n),_m(n.stateNode,n.type,n.memoizedProps),mu=r,hu=i;break;case 5:Ql||yl(n,t),Sl(n);case 6:if(n.tag===6&&Sl(n),r=mu,i=hu,mu=null,gu(e,t,n),mu=r,hu=i,mu!==null){if(hu)try{(mu.nodeType===9?mu.body:mu.nodeName===`HTML`?mu.ownerDocument.body:mu).removeChild(n.stateNode),Bt=!0}catch(e){ff(n,t,e)}else try{mu.removeChild(n.stateNode),Bt=!0}catch(e){ff(n,t,e)}}break;case 18:mu!==null&&(hu?(e=mu,wp(e.nodeType===9?e.body:e.nodeName===`HTML`?e.ownerDocument.body:e,n.stateNode),Uh(e)):wp(mu,n.stateNode));break;case 4:r=mu,i=hu,mu=n.stateNode.containerInfo,hu=!0,gu(e,t,n),mu=r,hu=i;break;case 0:case 11:case 14:case 15:hl(2,n,t),Ql||hl(4,n,t),gu(e,t,n);break;case 1:Ql||(yl(n,t),r=n.stateNode,typeof r.componentWillUnmount==`function`&&_l(n,t,r)),gu(e,t,n);break;case 21:gu(e,t,n);break;case 22:Ql=(r=Ql)||n.memoizedState!==null,gu(e,t,n),Ql=r;break;case 30:yl(n,t),gu(e,t,n);break;case 7:Ql||yl(n,t),gu(e,t,n);break;default:gu(e,t,n)}}function vu(e,t){if(t.memoizedState===null&&(e=t.alternate,e!==null&&(e=e.memoizedState,e!==null))){e=e.dehydrated;try{Uh(e)}catch(e){ff(t,t.return,e)}}}function yu(e,t){if(t.memoizedState===null&&(e=t.alternate,e!==null&&(e=e.memoizedState,e!==null&&(e=e.dehydrated,e!==null))))try{Uh(e)}catch(e){ff(t,t.return,e)}}function bu(e){switch(e.tag){case 31:case 13:case 19:var t=e.stateNode;return t===null&&(t=e.stateNode=new tu),t;case 22:return e=e.stateNode,t=e._retryCache,t===null&&(t=e._retryCache=new tu),t;default:throw Error(o(435,e.tag))}}function xu(e,t){var n=bu(e);t.forEach(function(t){if(!n.has(t)){n.add(t);var r=_f.bind(null,e,t);t.then(r,r)}})}function Su(e,t,n){var r=t.deletions;if(r!==null)for(var i=0;i<r.length;i++){var a=r[i],s=e,c=t,l=c;e:for(;l!==null;){switch(l.tag){case 27:if(Cp(l.type)){mu=l.stateNode,hu=!1;break e}break;case 5:mu=l.stateNode,hu=!1;break e;case 3:case 4:mu=l.stateNode.containerInfo,hu=!0;break e}l=l.return}if(mu===null)throw Error(o(160));_u(s,c,a),mu=null,hu=!1,s=a.alternate,s!==null&&(s.return=null),a.return=null}if(t.subtreeFlags&13886)for(t=t.child;t!==null;)wu(t,e,n),t=t.sibling}var Cu=null;function wu(e,t,n){var r=e.alternate,i=e.flags;switch(e.tag){case 0:case 11:case 14:case 15:if(i&4&&(r=e.updateQueue,r=r===null?null:r.events,r!==null))for(var a=0;a<r.length;a++){var s=r[a];s.ref.impl=s.nextImpl}Su(t,e,n),Tu(e),i&4&&(hl(3,e,e.return),ml(3,e),hl(5,e,e.return));break;case 1:Su(t,e,n),Tu(e),i&512&&(Ql||r===null||yl(r,r.return)),i&64&&Zl&&(e=e.updateQueue,e!==null&&(t=e.callbacks,t!==null&&(n=e.shared.hiddenCallbacks,e.shared.hiddenCallbacks=n===null?t:n.concat(t))));break;case 26:if(a=Cu,Su(t,e,n),Tu(e),i&512&&(Ql||r===null||yl(r,r.return)),i&4){if(i=r===null?null:r.memoizedState,n=e.memoizedState,r===null){if(n===null){if(e.stateNode===null){if(Zl)e.stateNode=pp(e.type,e.memoizedProps,t.containerInfo,e);else{e:{t=e.type,n=e.memoizedProps,i=a.ownerDocument||a;t:switch(t){case`title`:r=i.getElementsByTagName(`title`)[0],(!r||r[Ct]||r[gt]||r.namespaceURI===`http://www.w3.org/2000/svg`||r.hasAttribute(`itemprop`))&&(r=i.createElement(t),i.head.insertBefore(r,i.querySelector(`head > title`))),rp(r,t,n),r[gt]=e,At(r),t=r;break e;case`link`:if(a=Km(`link`,`href`,i).get(t+(n.href||``))){for(s=0;s<a.length;s++)if(r=a[s],r.getAttribute(`href`)===(n.href==null||n.href===``?null:n.href)&&r.getAttribute(`rel`)===(n.rel==null?null:n.rel)&&r.getAttribute(`title`)===(n.title==null?null:n.title)&&r.getAttribute(`crossorigin`)===(n.crossOrigin==null?null:n.crossOrigin)){a.splice(s,1);break t}}r=i.createElement(t),rp(r,t,n),i.head.appendChild(r);break;case`meta`:if(a=Km(`meta`,`content`,i).get(t+(n.content||``))){for(s=0;s<a.length;s++)if(r=a[s],r.getAttribute(`content`)===(n.content==null?null:``+n.content)&&r.getAttribute(`name`)===(n.name==null?null:n.name)&&r.getAttribute(`property`)===(n.property==null?null:n.property)&&r.getAttribute(`http-equiv`)===(n.httpEquiv==null?null:n.httpEquiv)&&r.getAttribute(`charset`)===(n.charSet==null?null:n.charSet)){a.splice(s,1);break t}}r=i.createElement(t),rp(r,t,n),i.head.appendChild(r);break;default:throw Error(o(468,t))}r[gt]=e,At(r),t=r}e.stateNode=t}}else Zl||qm(a,e.type,e.stateNode)}else e.stateNode=Vm(a,n,e.memoizedProps)}else i===n?n===null&&e.stateNode!==null&&El(e,e.memoizedProps,r.memoizedProps):(i===null?(t=r.stateNode,t===null||Ql||t.parentNode.removeChild(t)):i.count--,n===null?Zl||qm(a,e.type,e.stateNode):Vm(a,n,e.memoizedProps))}break;case 27:Su(t,e,n),Tu(e),i&512&&(Ql||r===null||yl(r,r.return)),r!==null&&i&4&&El(e,e.memoizedProps,r.memoizedProps);break;case 5:if(a=$l,$l=!1,Su(t,e,n),$l=a,Tu(e),i&512&&(Ql||r===null||yl(r,r.return)),e.flags&32){t=e.stateNode;try{an(t,``),Bt=!0}catch(t){ff(e,e.return,t)}}i&4&&e.stateNode!=null&&(t=e.memoizedProps,El(e,t,r===null?t:r.memoizedProps)),i&1024&&(eu=!0);break;case 6:if(Su(t,e,n),Tu(e),i&4){if(e.stateNode===null)throw Error(o(162));t=e.memoizedProps,n=e.stateNode;try{n.nodeValue=t,Bt=!0}catch(t){ff(e,e.return,t)}}break;case 3:if(Bt=!1,Gm=null,a=Cu,Cu=xm(t.containerInfo),Su(t,e,n),Cu=a,Tu(e),i&4&&r!==null&&r.memoizedState.isDehydrated)try{Uh(t.containerInfo)}catch(t){ff(e,e.return,t)}eu&&(eu=!1,Eu(e)),Bt=!1;break;case 4:i=$l,$l=Zl,r=Vt(),a=Cu,Cu=xm(e.stateNode.containerInfo),Su(t,e,n),Tu(e),Cu=a,Bt&&iu&&(au=!0),Bt=r,$l=i;break;case 12:Su(t,e,n),Tu(e);break;case 31:Su(t,e,n),Tu(e),i&4&&(t=e.updateQueue,t!==null&&(e.updateQueue=null,xu(e,t)));break;case 13:Su(t,e,n),Tu(e),e.child.flags&8192&&e.memoizedState!==null!=(r!==null&&r.memoizedState!==null)&&(pd=Pe()),i&4&&(t=e.updateQueue,t!==null&&(e.updateQueue=null,xu(e,t)));break;case 22:a=e.memoizedState!==null,s=r!==null&&r.memoizedState!==null;var c=Zl,l=Ql,u=$l;Zl=c||a,$l=u||a,Ql=l||s,Su(t,e,n),Ql=l,$l=u,Zl=c,Tu(e),i&8192&&(t=e.stateNode,t._visibility=a?t._visibility&-2:t._visibility|1,!a||r===null||s||Zl||Ql||(t=s||Ql,n=Zl,r=Ql,Zl=a||Zl,Ql=t,Au(e,2),Zl=n,Ql=r),!a&&$l||uu(e,a)),i&4&&(t=e.updateQueue,t!==null&&(n=t.retryQueue,n!==null&&(t.retryQueue=null,xu(e,n))));break;case 19:Su(t,e,n),Tu(e),i&4&&(t=e.updateQueue,t!==null&&(e.updateQueue=null,xu(e,t)));break;case 30:i&512&&(Ql||r===null||yl(r,r.return)),i=Vt(),a=iu,s=(n&335544064)===n,c=e.memoizedProps,iu=s&&di(c.default,c.update)!==`none`,Su(t,e,n),Tu(e),s&&r!==null&&Bt&&(e.flags|=4),iu=a,Bt=i;break;case 21:break;case 7:i&512&&(Ql||r===null||yl(r,r.return)),r&&r.stateNode!==null&&(r.stateNode._fragmentFiber=e);default:Su(t,e,n),Tu(e)}}function Tu(e){var t=e.flags;if(t&2){try{for(var n,r=e.return;r!==null;){if(Dl(r)){n=r;break}r=r.return}r=null;for(var i=e.return;i!==null;){if(wl(i)){var a=i.stateNode;r===null?r=[a]:r.push(a)}if(Cl(i))break;i=i.return}var s=r;if(n==null)throw Error(o(160));switch(n.tag){case 27:var c=n.stateNode;Al(e,Ol(e),c,s);break;case 5:var l=n.stateNode;n.flags&32&&(an(l,``),n.flags&=-33),Al(e,Ol(e),l,s);break;case 3:case 4:var u=n.stateNode.containerInfo;kl(e,Ol(e),u,s);break;default:throw Error(o(161))}}catch(t){ff(e,e.return,t)}e.flags&=-3}t&4096&&(e.flags&=-4097)}function Eu(e){if(e.subtreeFlags&1024)for(e=e.child;e!==null;){var t=e;Eu(t),t.tag===5&&t.flags&1024&&(t=t.stateNode,_h=!0,t.reset(),_h=!1),e=e.sibling}}function Du(e,t){if(t.subtreeFlags&9270)for(t=t.child;t!==null;)Ou(t,e),t=t.sibling;else Xl(t,!1)}function Ou(e,t){var n=e.alternate;if(n===null)Hl(e,!1);else switch(e.tag){case 3:if(ou=ru=!1,Il(),Du(t,e),!ru&&!au){if(e=Fl,e!==null)for(var r=0;r<e.length;r+=3){n=e[r];var i=e[r+1];Dp(n,e[r+2]),n=n.ownerDocument.documentElement,n!==null&&n.animate({opacity:[0,0],pointerEvents:[`none`,`none`]},{duration:0,fill:`forwards`,pseudoElement:`::view-transition-group(`+i+`)`})}e=t.containerInfo,e=e.nodeType===9?e.documentElement:e.ownerDocument.documentElement,e!==null&&e.style.viewTransitionName===``&&(e.style.viewTransitionName=`none`,e.animate({opacity:[0,0],pointerEvents:[`none`,`none`]},{duration:0,fill:`forwards`,pseudoElement:`::view-transition-group(root)`}),e.animate({width:[0,0],height:[0,0]},{duration:0,fill:`forwards`,pseudoElement:`::view-transition`})),ou=!0}Fl=null;break;case 5:Du(t,e);break;case 4:r=ru,ru=!1,Du(t,e),ru&&(au=!0),ru=r;break;case 22:e.memoizedState===null&&(n.memoizedState===null?Du(t,e):Hl(e,!1));break;case 30:r=ru,i=Il(),ru=!1,Du(t,e),ru&&(e.flags|=4);var a=e.memoizedProps,o=e.stateNode;t=li(a,o),o=li(n.memoizedProps,o);var s=di(a.default,a.update);s===`none`?t=!1:(a=n.memoizedState,n.memoizedState=null,n=e.child,Ll=0,t=Yl(e,n,t,o,s,a,!0),Ll!==(a===null?0:a.length)&&(e.flags|=32)),e.flags&4&&t?(jd(e,e.memoizedProps.onUpdate),Fl=i):i!==null&&(i.push.apply(i,Fl),Fl=i),ru=e.flags&32?!0:r;break;default:Du(t,e)}}function ku(e,t){if(t.subtreeFlags&8772)for(t=t.child;t!==null;)lu(e,t.alternate,t),t=t.sibling}function Au(e,t){for(e=e.child;e!==null;){var n=e,r=t;switch(n.tag){case 0:case 11:case 14:case 15:hl(4,n,n.return),Au(n,r);break;case 1:yl(n,n.return);var i=n.stateNode;typeof i.componentWillUnmount==`function`&&_l(n,n.return,i),Au(n,r);break;case 27:r&2&&_m(n.stateNode,n.type,n.memoizedProps);case 5:yl(n,n.return),n.tag!==5&&n.tag!==27||Sl(n),Au(n,r);break;case 6:Sl(n);break;case 26:yl(n,n.return),i=n.stateNode,n.memoizedState!==null||i===null||Ql||i.parentNode.removeChild(i),Au(n,r);break;case 22:n.memoizedState===null&&Au(n,r);break;case 30:yl(n,n.return),Au(n,r);break;case 7:yl(n,n.return);default:Au(n,r)}e=e.sibling}}function ju(e,t,n){for(n=t.subtreeFlags&8772?n:n&-2,t=t.child;t!==null;){var r=t.alternate,i=e,a=t,o=a.flags,s=!!(n&1);switch(a.tag){case 0:case 11:case 15:ju(i,a,n),ml(4,a);break;case 1:if(ju(i,a,n),r=a,i=r.stateNode,typeof i.componentDidMount==`function`)try{i.componentDidMount()}catch(e){ff(r,r.return,e)}if(r=a,i=r.updateQueue,i!==null){var c=r.stateNode;try{var l=i.shared.hiddenCallbacks;if(l!==null)for(i.shared.hiddenCallbacks=null,i=0;i<l.length;i++)ho(l[i],c)}catch(e){ff(r,r.return,e)}}s&&o&64&&gl(a),vl(a,a.return);break;case 27:n&2&&jl(a);case 5:a.tag!==5&&a.tag!==27||xl(a),ju(i,a,n),s&&r===null&&o&4&&Tl(a),vl(a,a.return);break;case 6:xl(a);break;case 26:c=a.stateNode,a.memoizedState!==null||c===null||Zl||qm(xm(c.ownerDocument),a.type,c),ju(i,a,n),s&&r===null&&o&4&&Tl(a),vl(a,a.return);break;case 12:ju(i,a,n);break;case 31:ju(i,a,n),s&&o&4&&vu(i,a);break;case 13:ju(i,a,n),s&&o&4&&yu(i,a);break;case 22:a.memoizedState===null&&ju(i,a,n),vl(a,a.return);break;case 30:ju(i,a,n),vl(a,a.return);break;case 7:vl(a,a.return);default:ju(i,a,n)}t=t.sibling}}function Mu(e,t){var n=null;e!==null&&e.memoizedState!==null&&e.memoizedState.cachePool!==null&&(n=e.memoizedState.cachePool.pool),e=null,t.memoizedState!==null&&t.memoizedState.cachePool!==null&&(e=t.memoizedState.cachePool.pool),e!==n&&(e!=null&&e.refCount++,n!=null&&Ta(n))}function Nu(e,t){e=null,t.alternate!==null&&(e=t.alternate.memoizedState.cache),t=t.memoizedState.cache,t!==e&&(t.refCount++,e!=null&&Ta(e))}function Pu(e,t,n,r){var i=(n&335544064)===n;if(t.subtreeFlags&(i?10262:10256))for(t=t.child;t!==null;)Fu(e,t,n,r),t=t.sibling;else i&&Jl(t)}function Fu(e,t,n,r){var i=(n&335544064)===n;i&&t.alternate===null&&t.return!==null&&t.return.alternate!==null&&ql(t);var a=t.flags;switch(t.tag){case 0:case 11:case 15:Pu(e,t,n,r),a&2048&&ml(9,t);break;case 1:Pu(e,t,n,r);break;case 3:Pu(e,t,n,r),i&&ou&&(e=e.containerInfo,e=e.nodeType===9?e.body:e.nodeName===`HTML`?e.ownerDocument.body:e,e.style.viewTransitionName===`root`&&(e.style.viewTransitionName=``),e=e.ownerDocument.documentElement,e!==null&&e.style.viewTransitionName===`none`&&(e.style.viewTransitionName=``)),a&2048&&(a=null,t.alternate!==null&&(a=t.alternate.memoizedState.cache),t=t.memoizedState.cache,t!==a&&(t.refCount++,a!=null&&Ta(a)));break;case 12:if(a&2048){Pu(e,t,n,r),a=t.stateNode;try{var o=t.memoizedProps,s=o.id,c=o.onPostCommit;typeof c==`function`&&c(s,t.alternate===null?`mount`:`update`,a.passiveEffectDuration,-0)}catch(e){ff(t,t.return,e)}}else Pu(e,t,n,r);break;case 31:case 13:Pu(e,t,n,r);break;case 23:break;case 22:o=t.stateNode,s=t.alternate,t.memoizedState===null?(i&&s!==null&&s.memoizedState!==null&&ql(t),o._visibility&2?Pu(e,t,n,r):(o._visibility|=2,Iu(e,t,n,r,!!(t.subtreeFlags&10256)||!1))):(i&&s!==null&&s.memoizedState===null&&ql(s),o._visibility&2?Pu(e,t,n,r):Lu(e,t)),a&2048&&Mu(s,t);break;case 24:Pu(e,t,n,r),a&2048&&Nu(t.alternate,t);break;case 30:i&&(a=t.alternate,a!==null&&(Bl(a.child,!0),Bl(t.child,!0))),Pu(e,t,n,r);break;default:Pu(e,t,n,r)}}function Iu(e,t,n,r,i){for(i&&=!!(t.subtreeFlags&10256)||!1,t=t.child;t!==null;){var a=e,o=t,s=n,c=r,l=o.flags;switch(o.tag){case 0:case 11:case 15:Iu(a,o,s,c,i),ml(8,o);break;case 23:break;case 22:var u=o.stateNode;o.memoizedState===null?(u._visibility|=2,Iu(a,o,s,c,i)):u._visibility&2?Iu(a,o,s,c,i):Lu(a,o),i&&l&2048&&Mu(o.alternate,o);break;case 24:Iu(a,o,s,c,i),i&&l&2048&&Nu(o.alternate,o);break;default:Iu(a,o,s,c,i)}t=t.sibling}}function Lu(e,t){if(t.subtreeFlags&10256)for(t=t.child;t!==null;){var n=e,r=t,i=r.flags;switch(r.tag){case 22:Lu(n,r),i&2048&&Mu(r.alternate,r);break;case 24:Lu(n,r),i&2048&&Nu(r.alternate,r);break;default:Lu(n,r)}t=t.sibling}}var Ru=8192;function zu(e,t,n){if(e.subtreeFlags&Ru)for(e=e.child;e!==null;)Bu(e,t,n),e=e.sibling}function Bu(e,t,n){switch(e.tag){case 26:zu(e,t,n),e.flags&Ru&&(e.memoizedState===null?(e=e.stateNode,(t&335544128)===t&&Qm(n,e)):$m(n,Cu,e.memoizedState,e.memoizedProps));break;case 5:zu(e,t,n),e.flags&Ru&&(e=e.stateNode,(t&335544128)===t&&Qm(n,e));break;case 3:case 4:var r=Cu;Cu=xm(e.stateNode.containerInfo),zu(e,t,n),Cu=r;break;case 22:e.memoizedState===null&&(r=e.alternate,r!==null&&r.memoizedState!==null?(r=Ru,Ru=16777216,zu(e,t,n),Ru=r):zu(e,t,n));break;case 30:if((e.flags&Ru)!==0&&(r=e.memoizedProps.name,r!=null&&r!==`auto`)){var i=e.stateNode;i.paired=null,Nl===null&&(Nl=new Map),Nl.set(r,i)}zu(e,t,n);break;default:zu(e,t,n)}}function Vu(e){var t=e.alternate;if(t!==null&&(e=t.child,e!==null)){t.child=null;do t=e.sibling,e.sibling=null,e=t;while(e!==null)}}function Hu(e){var t=e.deletions;if(e.flags&16){if(t!==null)for(var n=0;n<t.length;n++){var r=t[n];nu=r,Gu(r,e)}Vu(e)}if(e.subtreeFlags&10256)for(e=e.child;e!==null;)Uu(e),e=e.sibling}function Uu(e){switch(e.tag){case 0:case 11:case 15:Hu(e),e.flags&2048&&hl(9,e,e.return);break;case 3:case 12:Hu(e);break;case 22:var t=e.stateNode;e.memoizedState!==null&&t._visibility&2&&(e.return===null||e.return.tag!==13)?(t._visibility&=-3,Wu(e)):Hu(e);break;default:Hu(e)}}function Wu(e){var t=e.deletions;if(e.flags&16){if(t!==null)for(var n=0;n<t.length;n++){var r=t[n];nu=r,Gu(r,e)}Vu(e)}for(e=e.child;e!==null;){switch(t=e,t.tag){case 0:case 11:case 15:hl(8,t,t.return),Wu(t);break;case 22:n=t.stateNode,n._visibility&2&&(n._visibility&=-3,Wu(t));break;default:Wu(t)}e=e.sibling}}function Gu(e,t){for(;nu!==null;){var n=nu;switch(n.tag){case 0:case 11:case 15:hl(8,n,t);break;case 23:case 22:if(n.memoizedState!==null&&n.memoizedState.cachePool!==null){var r=n.memoizedState.cachePool.pool;r!=null&&r.refCount++}break;case 24:Ta(n.memoizedState.cache)}if(r=n.child,r!==null)r.return=n,nu=r;else for(n=e;nu!==null;){r=nu;var i=r.sibling,a=r.return;if(pu(r),r===n){nu=null;break}if(i!==null){i.return=a,nu=i;break}nu=a}}}var Ku={getCacheForType:function(e){var t=_a(Ca),n=t.data.get(e);return n===void 0&&(n=e(),t.data.set(e,n)),n},cacheSignal:function(){return _a(Ca).controller.signal}},qu=typeof WeakMap==`function`?WeakMap:Map,Ju=0,Yu=null,Xu=null,Zu=0,Qu=0,$u=null,ed=!1,td=!1,nd=!1,rd=0,id=0,ad=0,od=0,sd=0,cd=0,ld=0,ud=null,dd=null,fd=!1,pd=0,md=0,hd=1/0,gd=null,_d=null,Q=0,vd=null,yd=null,bd=0,xd=0,Sd=null,Cd=null,wd=null,Td=null,Ed=null,Dd=0,Od=null;function kd(){return Ju&2&&Zu!==0?Zu&-Zu:V.T===null?pt():Nf()}function Ad(){if(cd===0){if(!(Zu&536870912)||Xi){var e=Ze;Ze<<=1,!(Ze&3932160)&&(Ze=262144),cd=e}else cd=536870912}return e=xo.current,e!==null&&(e.flags|=32),cd}function jd(e,t){if(t!=null){var n=e.stateNode,r=n.ref;r===null&&(r=n.ref=Fp(li(e.memoizedProps,n))),Td===null&&(Td=[]),Td.push(t.bind(null,r))}}function Md(e,t,n){(e===Yu&&(Qu===2||Qu===9)||e.cancelPendingCommit!==null)&&(zd(e,0),Id(e,Zu,cd,!1)),ot(e,n),Ju&2&&e===Yu||(e===Yu&&(!(Ju&2)&&(od|=n),id===4&&Id(e,Zu,cd,!1)),Tf(e))}function Nd(e,t,n){if(Ju&6)throw Error(o(327));var r=!n&&!(t&127)&&(t&e.expiredLanes)===0||tt(e,t),i=r?qd(e,t):Gd(e,t,!0),a=r;do{if(i===0){td&&!r&&Id(e,t,0,!1);break}if(n=e.current.alternate,a&&!Fd(n))i=Gd(e,t,!1),a=!1;else{if(i===2){if(a=t,e.errorRecoveryDisabledLanes&a)var s=0;else s=e.pendingLanes&-536870913,s=s===0?s&536870912?536870912:0:s;if(s!==0){t=s;e:{var c=e;i=ud;var l=c.current.memoizedState.isDehydrated;if(l&&(zd(c,s).flags|=256),s=Gd(c,s,!1),s!==2&&s!==6){if(nd&&!l){c.errorRecoveryDisabledLanes|=a,od|=a,i=4;break e}a=dd,dd=i,a!==null&&(dd===null?dd=a:dd.push.apply(dd,a))}i=s}if(a=!1,i!==2)continue}}if(i===1){zd(e,0),Id(e,t,0,!0);break}e:{switch(r=e,a=i){case 0:case 1:throw Error(o(345));case 4:if((t&4194048)!==t&&(t&62914560)!==t)break;case 6:Id(r,t,cd,!ed);break e;case 2:dd=null;break;case 3:case 5:break;default:throw Error(o(329))}if((t&62914560)===t&&(i=pd+300-Pe(),10<i)){if(Id(r,t,cd,!ed),et(r,0,!0)!==0)break e;bd=t,r.timeoutHandle=_p(Pd.bind(null,r,n,dd,gd,fd,t,cd,od,ld,ed,a,`Throttled`,-0,0),i);break e}Pd(r,n,dd,gd,fd,t,cd,od,ld,ed,a,null,-0,0)}break}}while(1);Tf(e)}function Pd(e,t,n,r,i,a,o,s,c,l,u,d,f,p){e.timeoutHandle=-1;var m=t.subtreeFlags,h=(a&335544064)===a;d=null,(h||m&8192||(m&16785408)==16785408)&&(d={stylesheets:null,count:0,imgCount:0,imgBytes:0,suspenseyImages:[],waitingForImages:!0,waitingForViewTransition:!1,unsuspend:pn},Nl=null,Bu(t,a,d),h&&(m=d,h=e.containerInfo,h=(h.nodeType===9?h:h.ownerDocument).__reactViewTransition,h!=null&&(m.count++,m.waitingForViewTransition=!0,m=rh.bind(m),h.finished.then(m,m))),m=(a&62914560)===a?pd-Pe():(a&4194048)===a?md-Pe():0,m=th(d,m),m!==null)?(bd=a,e.cancelPendingCommit=m(ef.bind(null,e,t,a,n,r,i,o,s,c,l,u,d,null,f,p)),Id(e,a,o,!l)):ef(e,t,a,n,r,i,o,s,c,l,u,d)}function Fd(e){for(var t=e;;){var n=t.tag;if((n===0||n===11||n===15)&&t.flags&16384&&(n=t.updateQueue,n!==null&&(n=n.stores,n!==null)))for(var r=0;r<n.length;r++){var i=n[r],a=i.getSnapshot;i=i.value;try{if(!Nr(a(),i))return!1}catch{return!1}}if(n=t.child,t.subtreeFlags&16384&&n!==null)n.return=t,t=n;else{if(t===e)break;for(;t.sibling===null;){if(t.return===null||t.return===e)return!0;t=t.return}t.sibling.return=t.return,t=t.sibling}}return!0}function Id(e,t,n,r){t=nt(e,t),t&=~sd,t&=~od,e.suspendedLanes|=t,e.pingedLanes&=~t,r&&(e.warmLanes|=t),r=e.expirationTimes;for(var i=t;0<i;){var a=31-Ke(i),o=1<<a;r[a]=-1,i&=~o}n!==0&&ct(e,n,t)}function Ld(){return Ju&6?!0:(Ef(0,!1),!1)}function Rd(){if(Xu!==null){if(Qu===0)var e=Xu.return;else e=Xu,la=ca=null,Xo(e),Za=null,Qa=0,e=Xu;for(;e!==null;)pl(e.alternate,e),e=e.return;Xu=null}}function zd(e,t){var n=e.timeoutHandle;return n!==-1&&(e.timeoutHandle=-1,vp(n)),n=e.cancelPendingCommit,n!==null&&(e.cancelPendingCommit=null,n()),bd=0,Rd(),Yu=e,Xu=n=Ei(e.current,null),Zu=t,Qu=0,$u=null,ed=!1,td=tt(e,t),nd=!1,ld=cd=sd=od=ad=id=0,dd=ud=null,fd=!1,rd=nt(e,t),gi(),n}function Bd(e,t){Z=null,V.H=oc,t===Va||t===Ua?(t=Ya(),Qu=3):t===Ha?(t=Ya(),Qu=4):Qu=t===wc?8:typeof t==`object`&&t&&typeof t.then==`function`?6:1,$u=t,Xu===null&&(id=1,vc(e,Pi(t,e.current)))}function Vd(){var e=xo.current;return e===null?!0:(Zu&4194048)===Zu?So===null:(Zu&62914560)===Zu||Zu&536870912?e===So:!1}function Hd(){var e=V.H;return V.H=oc,e===null?oc:e}function Ud(){var e=V.A;return V.A=Ku,e}function Wd(){id=4,ed||(Zu&4194048)!==Zu&&xo.current!==null||(td=!0),!(ad&0x7ffffff)&&!(od&0x7ffffff)||Yu===null||Id(Yu,Zu,cd,!1)}function Gd(e,t,n){var r=Ju;Ju|=2;var i=Hd(),a=Ud();(Yu!==e||Zu!==t)&&(gd=null,zd(e,t)),t=!1;var o=id;e:do try{if(Qu!==0&&Xu!==null){var s=Xu,c=$u;switch(Qu){case 8:Rd(),o=6;break e;case 3:case 2:case 9:case 6:xo.current===null&&(t=!0);var l=Qu;if(Qu=0,$u=null,Zd(e,s,c,l),n&&td){o=0;break e}break;default:l=Qu,Qu=0,$u=null,Zd(e,s,c,l)}}Kd(),o=id;break}catch(t){Bd(e,t)}while(1);return t&&e.shellSuspendCounter++,la=ca=null,Ju=r,V.H=i,V.A=a,Xu===null&&(Yu=null,Zu=0,gi()),o}function Kd(){for(;Xu!==null;)Yd(Xu)}function qd(e,t){var n=Ju;Ju|=2;var r=Hd(),i=Ud();Yu!==e||Zu!==t?(gd=null,hd=Pe()+500,zd(e,t)):td=tt(e,t);e:do try{if(Qu!==0&&Xu!==null){t=Xu;var a=$u;t:switch(Qu){case 1:Qu=0,$u=null,Zd(e,t,a,1);break;case 2:case 9:if(Ga(a)){Qu=0,$u=null,Xd(t);break}t=function(){Qu!==2&&Qu!==9||Yu!==e||(Qu=7),Tf(e)},a.then(t,t);break e;case 3:Qu=7;break e;case 4:Qu=5;break e;case 7:Ga(a)?(Qu=0,$u=null,Xd(t)):(Qu=0,$u=null,Zd(e,t,a,7));break;case 5:var s=null;switch(Xu.tag){case 26:s=Xu.memoizedState;case 5:case 27:var c=Xu;if(s?Xm(s):c.stateNode.complete){Qu=0,$u=null;var l=c.sibling;if(l!==null)Xu=l;else{var u=c.return;u===null?Xu=null:(Xu=u,Qd(u))}break t}}Qu=0,$u=null,Zd(e,t,a,5);break;case 6:Qu=0,$u=null,Zd(e,t,a,6);break;case 8:Rd(),id=6;break e;default:throw Error(o(462))}}Jd();break}catch(t){Bd(e,t)}while(1);return la=ca=null,V.H=r,V.A=i,Ju=n,Xu===null?(Yu=null,Zu=0,gi(),id):0}function Jd(){for(;Xu!==null&&!Me();)Yd(Xu)}function Yd(e){var t=il(e.alternate,e,rd);e.memoizedProps=e.pendingProps,t===null?Qd(e):Xu=t}function Xd(e){var t=e,n=t.alternate;switch(t.tag){case 15:case 0:t=Rc(n,t,t.pendingProps,t.type,void 0,Zu);break;case 11:t=Rc(n,t,t.pendingProps,t.type.render,t.ref,Zu);break;case 5:Xo(t);var r=t;r===Ji&&(Xi?(na(r),r.tag===5&&r.stateNode!=null&&(Yi=r.stateNode)):(na(r),Xi=!0));default:pl(n,t),t=Xu=Di(t,rd),t=il(n,t,rd)}e.memoizedProps=e.pendingProps,t===null?Qd(e):Xu=t}function Zd(e,t,n,r){la=ca=null,Xo(t),Za=null,Qa=0;var i=t.return;try{if(Cc(e,i,t,n,Zu)){id=1,vc(e,Pi(n,e.current)),Xu=null;return}}catch(t){if(i!==null)throw Xu=i,t;id=1,vc(e,Pi(n,e.current)),Xu=null;return}t.flags&32768?(Xi||r===1?e=!0:td||Zu&536870912?e=!1:(ed=e=!0,(r===2||r===9||r===3||r===6)&&(r=xo.current,r!==null&&r.tag===13&&(r.flags|=16384))),$d(t,e)):Qd(t)}function Qd(e){var t=e;do{if(t.flags&32768){$d(t,ed);return}e=t.return;var n=dl(t.alternate,t,rd);if(n!==null){Xu=n;return}if(t=t.sibling,t!==null){Xu=t;return}Xu=t=e}while(t!==null);id===0&&(id=5)}function $d(e,t){do{var n=fl(e.alternate,e);if(n!==null){n.flags&=32767,Xu=n;return}if(n=e.return,n!==null&&(n.flags|=32768,n.subtreeFlags=0,n.deletions=null),!t&&(e=e.sibling,e!==null)){Xu=e;return}Xu=e=n}while(e!==null);id=6,Xu=null}function ef(e,t,n,r,i,a,s,c,l,u,d,f){e.cancelPendingCommit=null;do lf();while(Q!==0);if(Ju&6)throw Error(o(327));if(t!==null){if(t===e.current)throw Error(o(177));e===Yu&&(Xu=Yu=null,Zu=0),yd=t,vd=e,bd=n,Sd=i,Cd=r,tf(e,t,n,s,c,l,f)}}function tf(e,t,n,r,i,a,o){var s=t.lanes|t.childLanes;if(xd=s,s|=hi,st(e,n,s,r,i,a),Td=null,(n&335544064)===n?(Ed=Oa(e),r=10262):(Ed=null,r=10256),(t.subtreeFlags&r)!==0||(t.flags&r)!==0?(e.callbackNode=null,e.callbackPriority=0,vf(Re,function(){return uf(),null})):(e.callbackNode=null,e.callbackPriority=0),Ml=!1,r=!!(t.flags&13878),t.subtreeFlags&13878||r){r=V.T,V.T=null,i=H.p,H.p=2,a=Ju,Ju|=4;try{su(e,t,n)}finally{Ju=a,H.p=i,V.T=r}}Q=1,Ml?wd=Np(o,e.containerInfo,Ed,af,of,rf,sf,uf,nf,null,null):(af(),of(),sf())}function nf(e){Q!==0&&(0,vd.onRecoverableError)(e,{componentStack:null})}function rf(){Q===3&&(Q=0,Ou(yd,vd),Q=4)}function af(){if(Q===1){Q=0;var e=vd,t=yd,n=bd,r=!!(t.flags&13878);if(t.subtreeFlags&13878||r){r=V.T,V.T=null;var i=H.p;H.p=2;var a=Ju;Ju|=4;try{iu=au=!1,wu(t,e,n),n=lp;var o=zr(e.containerInfo),s=n.focusedElem,c=n.selectionRange;if(o!==s&&s&&s.ownerDocument&&Rr(s.ownerDocument.documentElement,s)){if(c!==null&&Br(s)){var l=c.start,u=c.end;if(u===void 0&&(u=l),`selectionStart`in s)s.selectionStart=l,s.selectionEnd=Math.min(u,s.value.length);else{var d=s.ownerDocument||document,f=d&&d.defaultView||window;if(f.getSelection){var p=f.getSelection(),m=s.textContent.length,h=Math.min(c.start,m),g=c.end===void 0?h:Math.min(c.end,m);!p.extend&&h>g&&(o=g,g=h,h=o);var _=Lr(s,h),v=Lr(s,g);if(_&&v&&(p.rangeCount!==1||p.anchorNode!==_.node||p.anchorOffset!==_.offset||p.focusNode!==v.node||p.focusOffset!==v.offset)){var y=d.createRange();y.setStart(_.node,_.offset),p.removeAllRanges(),h>g?(p.addRange(y),p.extend(v.node,v.offset)):(y.setEnd(v.node,v.offset),p.addRange(y))}}}}for(d=[],p=s;p=p.parentNode;)p.nodeType===1&&d.push({element:p,left:p.scrollLeft,top:p.scrollTop});for(typeof s.focus==`function`&&s.focus(),s=0;s<d.length;s++){var b=d[s];b.element.scrollLeft=b.left,b.element.scrollTop=b.top}}_h=!!cp,lp=cp=null}finally{Ju=a,H.p=i,V.T=r}}e.current=t,Q=2}}function of(){if(Q===2){Q=0;var e=vd,t=yd,n=!!(t.flags&8772);if(t.subtreeFlags&8772||n){n=V.T,V.T=null;var r=H.p;H.p=2;var i=Ju;Ju|=4;try{lu(e,t.alternate,t)}finally{Ju=i,H.p=r,V.T=n}}Q=3}}function sf(){if(Q===4||Q===3){Q=0;var e=wd;wd=null,Ne();var t=vd,n=yd,r=bd,i=Cd,a=(r&335544064)===r?10262:10256;if((n.subtreeFlags&a)!==0||(n.flags&a)!==0?Q=5:(Q=0,yd=vd=null,cf(t,t.pendingLanes)),a=t.pendingLanes,a===0&&(_d=null),ft(r),n=n.stateNode,We&&typeof We.onCommitFiberRoot==`function`)try{We.onCommitFiberRoot(Ue,n,void 0,(n.current.flags&128)==128)}catch{}if(i!==null){n=V.T,a=H.p,H.p=2,V.T=null;try{for(var o=t.onRecoverableError,s=0;s<i.length;s++){var c=i[s];o(c.value,{componentStack:c.stack})}}finally{V.T=n,H.p=a}}if(i=Td,o=Ed,Ed=null,i!==null&&(Td=null,o===null&&(o=[]),e!==null))for(c=0;c<i.length;c++)n=(0,i[c])(o),n!==void 0&&e.finished.finally(n);bd&3&&lf(),Tf(t),a=t.pendingLanes,r&261930&&a&42?t===Od?Dd++:(Dd=0,Od=t):(Dd=0,Od=null),Ef(0,!1)}}function cf(e,t){(e.pooledCacheLanes&=t)===0&&(t=e.pooledCache,t!=null&&(e.pooledCache=null,Ta(t)))}function lf(){return wd!==null&&(wd.skipTransition(),wd=null),af(),of(),sf(),uf()}function uf(){if(Q!==5)return!1;var e=vd,t=xd;xd=0;var n=ft(bd),r=V.T,i=H.p;try{H.p=32>n?32:n,V.T=null,n=Sd,Sd=null;var a=vd,s=bd;if(Q=0,yd=vd=null,bd=0,Ju&6)throw Error(o(331));var c=Ju;if(Ju|=4,Uu(a.current),Fu(a,a.current,s,n),Ju=c,Ef(0,!1),We&&typeof We.onPostCommitFiberRoot==`function`)try{We.onPostCommitFiberRoot(Ue,a)}catch{}return!0}finally{H.p=i,V.T=r,cf(e,t)}}function df(e,t,n){t=Pi(n,t),t=bc(e.stateNode,t,2),e=co(e,t,2),e!==null&&(ot(e,2),Tf(e))}function ff(e,t,n){if(e.tag===3)df(e,e,n);else for(;t!==null;){if(t.tag===3){df(t,e,n);break}if(t.tag===1){var r=t.stateNode;if(typeof t.type.getDerivedStateFromError==`function`||typeof r.componentDidCatch==`function`&&(_d===null||!_d.has(r))){e=Pi(n,e),n=xc(2),r=co(t,n,2),r!==null&&(Sc(n,r,t,e),ot(r,2),Tf(r));break}}t=t.return}}function pf(e,t,n){var r=e.pingCache;if(r===null){r=e.pingCache=new qu;var i=new Set;r.set(t,i)}else i=r.get(t),i===void 0&&(i=new Set,r.set(t,i));i.has(n)||(nd=!0,i.add(n),e=mf.bind(null,e,t,n),t.then(e,e))}function mf(e,t,n){var r=e.pingCache;r!==null&&r.delete(t),e.pingedLanes|=e.suspendedLanes&n,e.warmLanes&=~n,Yu===e&&(Zu&n)===n&&(id===4||id===3&&(Zu&62914560)===Zu&&300>Pe()-pd?Ju&2?sd|=n:zd(e,0):sd|=n,ld===Zu&&(ld=0)),Tf(e)}function hf(e,t){t===0&&(t=it()),e=yi(e,t),e!==null&&(ot(e,t),Tf(e))}function gf(e){var t=e.memoizedState,n=0;t!==null&&(n=t.retryLane),hf(e,n)}function _f(e,t){var n=0;switch(e.tag){case 31:case 13:var r=e.stateNode,i=e.memoizedState;i!==null&&(n=i.retryLane);break;case 19:r=e.stateNode;break;case 22:r=e.stateNode._retryCache;break;default:throw Error(o(314))}r!==null&&r.delete(t),hf(e,n)}function vf(e,t){return Ae(e,t)}var yf=null,bf=null,xf=!1,Sf=!1,Cf=!1,wf=0;function Tf(e){e!==bf&&e.next===null&&(bf===null?yf=bf=e:bf=bf.next=e),Sf=!0,xf||(xf=!0,Mf())}function Ef(e,t){if(!Cf&&Sf){Cf=!0;do for(var n=!1,r=yf;r!==null;){if(!t){if(e!==0){var i=r.pendingLanes;if(i===0)var a=0;else{var o=r.suspendedLanes,s=r.pingedLanes;a=(1<<31-Ke(42|e)+1)-1,a&=i&~(o&~s),a=a&0xc000095?a&0xc000095|1:a?a|2:0}a!==0&&(n=!0,jf(r,a))}else a=Zu,a=et(r,r===Yu?a:0,r.cancelPendingCommit!==null||r.timeoutHandle!==-1),!(a&3)||tt(r,a)||(n=!0,jf(r,a))}r=r.next}while(n);Cf=!1}}function Df(){Of()}function Of(){Sf=xf=!1;var e=0;wf!==0&&gp()&&(e=wf);for(var t=Pe(),n=null,r=yf;r!==null;){var i=r.next,a=kf(r,t);a===0?(r.next=null,n===null?yf=i:n.next=i,i===null&&(bf=n)):(n=r,(e!==0||a&3)&&(Sf=!0)),r=i}Q!==0&&Q!==5||Ef(e,!1),wf!==0&&(wf=0)}function kf(e,t){for(var n=e.suspendedLanes,r=e.pingedLanes,i=e.expirationTimes,a=e.pendingLanes&-62914561;0<a;){var o=31-Ke(a),s=1<<o,c=i[o];c===-1?((s&n)===0||(s&r)!==0)&&(i[o]=rt(s,t)):c<=t&&(e.expiredLanes|=s),a&=~s}if(t=Yu,n=Zu,n=et(e,e===t?n:0,e.cancelPendingCommit!==null||e.timeoutHandle!==-1),r=e.callbackNode,n===0||e===t&&(Qu===2||Qu===9)||e.cancelPendingCommit!==null)return r!==null&&r!==null&&je(r),e.callbackNode=null,e.callbackPriority=0;if(!(n&3)||tt(e,n)){if(t=n&-n,t===e.callbackPriority)return t;switch(r!==null&&je(r),ft(n)){case 2:case 8:n=Le;break;case 32:n=Re;break;case 268435456:n=Be;break;default:n=Re}return r=Af.bind(null,e),n=Ae(n,r),e.callbackPriority=t,e.callbackNode=n,t}return r!==null&&r!==null&&je(r),e.callbackPriority=2,e.callbackNode=null,2}function Af(e,t){if(Q!==0&&Q!==5)return e.callbackNode=null,e.callbackPriority=0,null;var n=e.callbackNode;if(lf()&&e.callbackNode!==n)return null;var r=Zu;return r=et(e,e===Yu?r:0,e.cancelPendingCommit!==null||e.timeoutHandle!==-1),r===0?null:(Nd(e,r,t),kf(e,Pe()),e.callbackNode!=null&&e.callbackNode===n?Af.bind(null,e):null)}function jf(e,t){if(lf())return null;Nd(e,t,!0)}function Mf(){xp(function(){Ju&6?Ae(Ie,Df):Of()})}function Nf(){if(wf===0){var e=ja;e===0&&(e=Xe,Xe<<=1,!(Xe&261888)&&(Xe=256)),wf=e}return wf}function Pf(e){return e==null||typeof e==`symbol`||typeof e==`boolean`?null:typeof e==`function`?e:fn(e)}function Ff(e,t,n,r,i){if(t===`submit`&&n&&n.stateNode===i){var a=Pf((i[_t]||null).action),o=r.submitter;o&&(t=(t=o[_t]||null)?Pf(t.formAction):o.getAttribute(`formAction`),t!==null&&(a=t,o=null));var s=new Mn(`action`,`action`,null,r,i);e.push({event:s,listeners:[{instance:null,listener:function(){if(r.defaultPrevented){if(wf!==0){var e=new FormData(i,o);Ks(n,{pending:!0,data:e,method:i.method,action:a},null,e)}}else typeof a==`function`&&(s.preventDefault(),e=new FormData(i,o),Ks(n,{pending:!0,data:e,method:i.method,action:a},a,e))},currentTarget:i}]})}}for(var If=0;If<oi.length;If++){var Lf=oi[If];si(Lf.toLowerCase(),`on`+(Lf[0].toUpperCase()+Lf.slice(1)))}si(Qr,`onAnimationEnd`),si($r,`onAnimationIteration`),si(ei,`onAnimationStart`),si(`dblclick`,`onDoubleClick`),si(`focusin`,`onFocus`),si(`focusout`,`onBlur`),si(ti,`onTransitionRun`),si(ni,`onTransitionStart`),si(ri,`onTransitionCancel`),si(ii,`onTransitionEnd`),Ft(`onMouseEnter`,[`mouseout`,`mouseover`]),Ft(`onMouseLeave`,[`mouseout`,`mouseover`]),Ft(`onPointerEnter`,[`pointerout`,`pointerover`]),Ft(`onPointerLeave`,[`pointerout`,`pointerover`]),Pt(`onChange`,`change click focusin focusout input keydown keyup selectionchange`.split(` `)),Pt(`onSelect`,`focusout contextmenu dragend focusin keydown keyup mousedown mouseup selectionchange`.split(` `)),Pt(`onBeforeInput`,[`compositionend`,`keypress`,`textInput`,`paste`]),Pt(`onCompositionEnd`,`compositionend focusout keydown keypress keyup mousedown`.split(` `)),Pt(`onCompositionStart`,`compositionstart focusout keydown keypress keyup mousedown`.split(` `)),Pt(`onCompositionUpdate`,`compositionupdate focusout keydown keypress keyup mousedown`.split(` `));var Rf=`abort canplay canplaythrough durationchange emptied encrypted ended error loadeddata loadedmetadata loadstart pause play playing progress ratechange resize seeked seeking stalled suspend timeupdate volumechange waiting`.split(` `),zf=new Set(`beforetoggle cancel close invalid load scroll scrollend toggle`.split(` `).concat(Rf));function Bf(e,t){t=!!(t&4);for(var n=0;n<e.length;n++){var r=e[n],i=r.event;r=r.listeners;e:{var a=void 0;if(t)for(var o=r.length-1;0<=o;o--){var s=r[o],c=s.instance,l=s.currentTarget;if(s=s.listener,c!==a&&i.isPropagationStopped())break e;a=s,i.currentTarget=l;try{a(i)}catch(e){fi(e)}i.currentTarget=null,a=c}else for(o=0;o<r.length;o++){if(s=r[o],c=s.instance,l=s.currentTarget,s=s.listener,c!==a&&i.isPropagationStopped())break e;a=s,i.currentTarget=l;try{a(i)}catch(e){fi(e)}i.currentTarget=null,a=c}}}}function Vf(e,t){var n=t[yt];n===void 0&&(n=t[yt]=new Set);var r=e+`__bubble`;n.has(r)||(Gf(t,e,2,!1),n.add(r))}function Hf(e,t,n){var r=0;t&&(r|=4),Gf(n,e,r,t)}var Uf=`_reactListening`+Math.random().toString(36).slice(2);function Wf(e){if(!e[Uf]){e[Uf]=!0,Mt.forEach(function(t){t!==`selectionchange`&&(zf.has(t)||Hf(t,!1,e),Hf(t,!0,e))});var t=e.nodeType===9?e:e.ownerDocument;t===null||t[Uf]||(t[Uf]=!0,Hf(`selectionchange`,!1,t))}}function Gf(e,t,n,r){switch(wh(t)){case 2:var i=vh;break;case 8:i=yh;break;default:i=bh}n=i.bind(null,t,n,e),i=void 0,!Cn||t!==`touchstart`&&t!==`touchmove`&&t!==`wheel`||(i=!0),r?i===void 0?e.addEventListener(t,n,!0):e.addEventListener(t,n,{capture:!0,passive:i}):i===void 0?e.addEventListener(t,n,!1):e.addEventListener(t,n,{passive:i})}function Kf(e,t,n,r,i){var a=r;if(!(t&1)&&!(t&2)&&r!==null)e:for(;;){if(r===null)return;var o=r.tag;if(o===3||o===4){var s=r.stateNode.containerInfo;if(s===i)break;if(o===4)for(o=r.return;o!==null;){var c=o.tag;if((c===3||c===4)&&o.stateNode.containerInfo===i)return;o=o.return}for(;s!==null;){if(o=Et(s),o===null)return;if(c=o.tag,c===5||c===6||c===26||c===27){r=a=o;continue e}s=s.parentNode}}r=r.return}bn(function(){var r=a,i=hn(n),o=[];e:{var s=ai.get(e);if(s!==void 0){var c=Mn,u=e;switch(e){case`keypress`:if(Dn(n)===0)break e;case`keydown`:case`keyup`:c=Yn;break;case`focusin`:u=`focus`,c=Bn;break;case`focusout`:u=`blur`,c=Bn;break;case`beforeblur`:case`afterblur`:c=Bn;break;case`click`:if(n.button===2)break e;case`auxclick`:case`dblclick`:case`mousedown`:case`mousemove`:case`mouseup`:case`mouseout`:case`mouseover`:case`contextmenu`:c=Rn;break;case`drag`:case`dragend`:case`dragenter`:case`dragexit`:case`dragleave`:case`dragover`:case`dragstart`:case`drop`:c=zn;break;case`touchcancel`:case`touchend`:case`touchmove`:case`touchstart`:c=Qn;break;case Qr:case $r:case ei:c=Vn;break;case ii:c=$n;break;case`scroll`:case`scrollend`:c=Nn;break;case`wheel`:c=er;break;case`copy`:case`cut`:case`paste`:c=Hn;break;case`gotpointercapture`:case`lostpointercapture`:case`pointercancel`:case`pointerdown`:case`pointermove`:case`pointerout`:case`pointerover`:case`pointerup`:c=Xn;break;case`submit`:c=Zn;break;case`toggle`:case`beforetoggle`:c=tr}var d=!!(t&4),f=!d&&(e===`scroll`||e===`scrollend`),p=d?s===null?null:s+`Capture`:s;d=[];for(var m=r,h;m!==null;){var g=m;if(h=g.stateNode,g=g.tag,g!==5&&g!==26&&g!==27||h===null||p===null||(g=xn(m,p),g!=null&&d.push(qf(m,g,h))),f)break;m=m.return}0<d.length&&(s=new c(s,u,null,n,i),o.push({event:s,listeners:d}))}}if(!(t&7)){e:{if(c=e===`mouseover`||e===`pointerover`,s=e===`mouseout`||e===`pointerout`,c&&n!==mn&&(u=n.relatedTarget||n.fromElement)&&(Et(u)||u[vt]))break e;(s||c)&&(u=i.window===i?i:(c=i.ownerDocument)?c.defaultView||c.parentWindow:window,s?(c=n.relatedTarget||n.toElement,s=r,c=c?Et(c):null,c!==null&&(f=l(c),d=c.tag,c!==f||d!==5&&d!==27&&d!==6)&&(c=null)):(s=null,c=r),s!==c&&(d=Rn,g=`onMouseLeave`,p=`onMouseEnter`,m=`mouse`,(e===`pointerout`||e===`pointerover`)&&(d=Xn,g=`onPointerLeave`,p=`onPointerEnter`,m=`pointer`),f=s==null?u:Ot(s),h=c==null?u:Ot(c),u=new d(g,m+`leave`,s,n,i),u.target=f,u.relatedTarget=h,g=null,Et(i)===r&&(d=new d(p,m+`enter`,c,n,i),d.target=h,d.relatedTarget=f,g=d),f=g,d=s&&c?E(s,c,Yf):null,s!==null&&Xf(o,u,s,d,!1),c!==null&&f!==null&&Xf(o,f,c,d,!0)))}e:{if(s=r?Ot(r):window,c=s.nodeName&&s.nodeName.toLowerCase(),c===`select`||c===`input`&&s.type===`file`)var _=xr;else if(hr(s)){if(Sr)_=jr;else{_=kr;var v=Or}}else c=s.nodeName,!c||c.toLowerCase()!==`input`||s.type!==`checkbox`&&s.type!==`radio`?r&&ln(r.elementType)&&(_=xr):_=Ar;if(_&&=_(e,r)){gr(o,_,n,i);break e}v&&v(e,s,r)}switch(v=r?Ot(r):window,e){case`focusin`:(hr(v)||v.contentEditable===`true`)&&(Hr=v,Ur=r,Wr=null);break;case`focusout`:Wr=Ur=Hr=null;break;case`mousedown`:Gr=!0;break;case`contextmenu`:case`mouseup`:case`dragend`:Gr=!1,Kr(o,n,i);break;case`selectionchange`:if(Vr)break;case`keydown`:case`keyup`:Kr(o,n,i)}var y;if(rr)e:{switch(e){case`compositionstart`:var b=`onCompositionStart`;break e;case`compositionend`:b=`onCompositionEnd`;break e;case`compositionupdate`:b=`onCompositionUpdate`;break e}b=void 0}else dr?lr(e,n)&&(b=`onCompositionEnd`):e===`keydown`&&n.keyCode===229&&(b=`onCompositionStart`);b&&(or&&n.locale!==`ko`&&(dr||b!==`onCompositionStart`?b===`onCompositionEnd`&&dr&&(y=K()):(G=i,Tn=`value`in G?G.value:G.textContent,dr=!0)),v=Jf(r,b),0<v.length&&(b=new Un(b,e,null,n,i),o.push({event:b,listeners:v}),y?b.data=y:(y=ur(n),y!==null&&(b.data=y)))),(y=ar?fr(e,n):pr(e,n))&&(b=Jf(r,`onBeforeInput`),0<b.length&&(v=new Un(`onBeforeInput`,`beforeinput`,null,n,i),o.push({event:v,listeners:b}),v.data=y)),Ff(o,e,r,n,i)}Bf(o,t)})}function qf(e,t,n){return{instance:e,listener:t,currentTarget:n}}function Jf(e,t){for(var n=t+`Capture`,r=[];e!==null;){var i=e,a=i.stateNode;if(i=i.tag,i!==5&&i!==26&&i!==27||a===null||(i=xn(e,n),i!=null&&r.unshift(qf(e,i,a)),i=xn(e,t),i!=null&&r.push(qf(e,i,a))),e.tag===3)return r;e=e.return}return[]}function Yf(e){if(e===null)return null;do e=e.return;while(e&&e.tag!==5&&e.tag!==27);return e||null}function Xf(e,t,n,r,i){for(var a=t._reactName,o=[];n!==null&&n!==r;){var s=n,c=s.alternate,l=s.stateNode;if(s=s.tag,c!==null&&c===r)break;s!==5&&s!==26&&s!==27||l===null||(c=l,i?(l=xn(n,a),l!=null&&o.unshift(qf(n,l,c))):i||(l=xn(n,a),l!=null&&o.push(qf(n,l,c)))),n=n.return}o.length!==0&&e.push({event:t,listeners:o})}var Zf=/\r\n?/g,Qf=/\u0000|\uFFFD/g;function $f(e){return(typeof e==`string`?e:``+e).replace(Zf,`
`).replace(Qf,``)}function ep(e,t){return t=$f(t),$f(e)===t}function tp(e,t,n,r,i,a){switch(n){case`children`:if(typeof r==`string`)t===`body`||t===`textarea`&&r===``||an(e,r);else if(typeof r==`number`||typeof r==`bigint`)t!==`body`&&an(e,``+r);else return;break;case`className`:Ut(e,`class`,r);break;case`tabIndex`:Ut(e,`tabindex`,r);break;case`dir`:case`role`:case`viewBox`:case`width`:case`height`:Ut(e,n,r);break;case`style`:cn(e,r,a);return;case`data`:if(t!==`object`){Ut(e,`data`,r);break}case`src`:case`href`:if(r===``&&(t!==`a`||n!==`href`)||r==null||typeof r==`function`||typeof r==`symbol`||typeof r==`boolean`){e.removeAttribute(n);break}r=fn(r),e.setAttribute(n,r);break;case`action`:case`formAction`:if(typeof r==`function`){e.setAttribute(n,`javascript:throw new Error('A React form was unexpectedly submitted. If you called form.submit() manually, consider using form.requestSubmit() instead. If you\\'re trying to use event.stopPropagation() in a submit event handler, consider also calling event.preventDefault().')`);break}if(typeof a==`function`&&(n===`formAction`?(t!==`input`&&tp(e,t,`name`,i.name,i,null),tp(e,t,`formEncType`,i.formEncType,i,null),tp(e,t,`formMethod`,i.formMethod,i,null),tp(e,t,`formTarget`,i.formTarget,i,null)):(tp(e,t,`encType`,i.encType,i,null),tp(e,t,`method`,i.method,i,null),tp(e,t,`target`,i.target,i,null))),r==null||typeof r==`symbol`||typeof r==`boolean`){e.removeAttribute(n);break}r=fn(r),e.setAttribute(n,r);break;case`onClick`:r!=null&&(e.onclick=pn);return;case`onScroll`:r!=null&&Vf(`scroll`,e);return;case`onScrollEnd`:r!=null&&Vf(`scrollend`,e);return;case`dangerouslySetInnerHTML`:if(r!=null){if(typeof r!=`object`||!(`__html`in r))throw Error(o(61));if(n=r.__html,n!=null){if(i.children!=null)throw Error(o(60));a?.__html!==n&&(e.innerHTML=n)}}break;case`multiple`:e.multiple=r&&typeof r!=`function`&&typeof r!=`symbol`;break;case`muted`:e.muted=r&&typeof r!=`function`&&typeof r!=`symbol`;break;case`suppressContentEditableWarning`:case`suppressHydrationWarning`:case`defaultValue`:case`defaultChecked`:case`innerHTML`:case`ref`:case`autoFocus`:break;case`xlinkHref`:if(r==null||typeof r==`function`||typeof r==`boolean`||typeof r==`symbol`){e.removeAttribute(`xlink:href`);break}n=fn(r),e.setAttributeNS(`http://www.w3.org/1999/xlink`,`xlink:href`,n);break;case`contentEditable`:case`spellCheck`:case`draggable`:case`value`:case`autoReverse`:case`externalResourcesRequired`:case`focusable`:case`preserveAlpha`:r!=null&&typeof r!=`function`&&typeof r!=`symbol`?e.setAttribute(n,r):e.removeAttribute(n);break;case`inert`:case`allowFullScreen`:case`async`:case`autoPlay`:case`controls`:case`credentialless`:case`default`:case`defer`:case`disabled`:case`disablePictureInPicture`:case`disableRemotePlayback`:case`formNoValidate`:case`hidden`:case`loop`:case`noModule`:case`noValidate`:case`open`:case`playsInline`:case`readOnly`:case`required`:case`reversed`:case`scoped`:case`seamless`:case`itemScope`:r&&typeof r!=`function`&&typeof r!=`symbol`?e.setAttribute(n,``):e.removeAttribute(n);break;case`capture`:case`download`:!0===r?e.setAttribute(n,``):!1!==r&&r!=null&&typeof r!=`function`&&typeof r!=`symbol`?e.setAttribute(n,r):e.removeAttribute(n);break;case`cols`:case`rows`:case`size`:case`span`:r!=null&&typeof r!=`function`&&typeof r!=`symbol`&&!isNaN(r)&&1<=r?e.setAttribute(n,r):e.removeAttribute(n);break;case`rowSpan`:case`start`:r==null||typeof r==`function`||typeof r==`symbol`||isNaN(r)?e.removeAttribute(n):e.setAttribute(n,r);break;case`popover`:Vf(`beforetoggle`,e),Vf(`toggle`,e),Ht(e,`popover`,r);break;case`xlinkActuate`:Wt(e,`http://www.w3.org/1999/xlink`,`xlink:actuate`,r);break;case`xlinkArcrole`:Wt(e,`http://www.w3.org/1999/xlink`,`xlink:arcrole`,r);break;case`xlinkRole`:Wt(e,`http://www.w3.org/1999/xlink`,`xlink:role`,r);break;case`xlinkShow`:Wt(e,`http://www.w3.org/1999/xlink`,`xlink:show`,r);break;case`xlinkTitle`:Wt(e,`http://www.w3.org/1999/xlink`,`xlink:title`,r);break;case`xlinkType`:Wt(e,`http://www.w3.org/1999/xlink`,`xlink:type`,r);break;case`xmlBase`:Wt(e,`http://www.w3.org/XML/1998/namespace`,`xml:base`,r);break;case`xmlLang`:Wt(e,`http://www.w3.org/XML/1998/namespace`,`xml:lang`,r);break;case`xmlSpace`:Wt(e,`http://www.w3.org/XML/1998/namespace`,`xml:space`,r);break;case`is`:Ht(e,`is`,r);break;case`innerText`:case`textContent`:return;default:if(!(2<n.length)||n[0]!==`o`&&n[0]!==`O`||n[1]!==`n`&&n[1]!==`N`)n=un.get(n)||n,Ht(e,n,r);else return}Bt=!0}function np(e,t,n,r,i,a){switch(n){case`style`:cn(e,r,a);return;case`dangerouslySetInnerHTML`:if(r!=null){if(typeof r!=`object`||!(`__html`in r))throw Error(o(61));if(n=r.__html,n!=null){if(i.children!=null)throw Error(o(60));a?.__html!==n&&(e.innerHTML=n)}}break;case`children`:if(typeof r==`string`)an(e,r);else if(typeof r==`number`||typeof r==`bigint`)an(e,``+r);else return;break;case`onScroll`:r!=null&&Vf(`scroll`,e);return;case`onScrollEnd`:r!=null&&Vf(`scrollend`,e);return;case`onClick`:r!=null&&(e.onclick=pn);return;case`suppressContentEditableWarning`:case`suppressHydrationWarning`:case`innerHTML`:case`ref`:case`innerText`:case`textContent`:return;default:if(!Nt.hasOwnProperty(n))e:{if(n[0]===`o`&&n[1]===`n`&&(i=n.endsWith(`Capture`),a=n.slice(2,i?n.length-7:void 0),t=e[_t]||null,t=t==null?null:t[n],typeof t==`function`&&e.removeEventListener(a,t,i),typeof r==`function`)){typeof t!=`function`&&t!==null&&(n in e?e[n]=null:e.hasAttribute(n)&&e.removeAttribute(n)),e.addEventListener(a,r,i);break e}Bt=!0,n in e?e[n]=r:!0===r?e.setAttribute(n,``):Ht(e,n,r)}return}Bt=!0}function rp(e,t,n){switch(t){case`div`:case`span`:case`svg`:case`path`:case`a`:case`g`:case`p`:case`li`:break;case`img`:Vf(`error`,e),Vf(`load`,e);var r=!1,i=!1,a;for(a in n)if(n.hasOwnProperty(a)){var s=n[a];if(s!=null)switch(a){case`src`:r=!0;break;case`srcSet`:i=!0;break;case`children`:case`dangerouslySetInnerHTML`:throw Error(o(137,t));default:tp(e,t,a,s,n,null)}}i&&tp(e,t,`srcSet`,n.srcSet,n,null),r&&tp(e,t,`src`,n.src,n,null);return;case`input`:Vf(`invalid`,e);var c=a=s=i=null,l=null,u=null;for(r in n)if(n.hasOwnProperty(r)){var d=n[r];if(d!=null)switch(r){case`name`:i=d;break;case`type`:s=d;break;case`checked`:l=d;break;case`defaultChecked`:u=d;break;case`value`:a=d;break;case`defaultValue`:c=d;break;case`children`:case`dangerouslySetInnerHTML`:if(d!=null)throw Error(o(137,t));break;default:tp(e,t,r,d,n,null)}}$t(e,a,c,l,u,s,i,!1);return;case`select`:for(i in Vf(`invalid`,e),r=s=a=null,n)if(n.hasOwnProperty(i)&&(c=n[i],c!=null))switch(i){case`value`:a=c;break;case`defaultValue`:s=c;break;case`multiple`:r=c;default:tp(e,t,i,c,n,null)}t=a,n=s,e.multiple=!!r,t==null?n!=null&&tn(e,!!r,n,!0):tn(e,!!r,t,!1);return;case`textarea`:for(s in Vf(`invalid`,e),a=i=r=null,n)if(n.hasOwnProperty(s)&&(c=n[s],c!=null))switch(s){case`value`:r=c;break;case`defaultValue`:i=c;break;case`children`:a=c;break;case`dangerouslySetInnerHTML`:if(c!=null)throw Error(o(91));break;default:tp(e,t,s,c,n,null)}rn(e,r,i,a);return;case`option`:for(l in n)n.hasOwnProperty(l)&&(r=n[l],r!=null)&&(l===`selected`?e.selected=r&&typeof r!=`function`&&typeof r!=`symbol`:tp(e,t,l,r,n,null));return;case`dialog`:Vf(`beforetoggle`,e),Vf(`toggle`,e),Vf(`cancel`,e),Vf(`close`,e);break;case`iframe`:case`object`:Vf(`load`,e);break;case`video`:case`audio`:for(r=0;r<Rf.length;r++)Vf(Rf[r],e);break;case`image`:Vf(`error`,e),Vf(`load`,e);break;case`details`:Vf(`toggle`,e);break;case`embed`:case`source`:case`link`:Vf(`error`,e),Vf(`load`,e);case`area`:case`base`:case`br`:case`col`:case`hr`:case`keygen`:case`meta`:case`param`:case`track`:case`wbr`:case`menuitem`:for(u in n)if(n.hasOwnProperty(u)&&(r=n[u],r!=null))switch(u){case`children`:case`dangerouslySetInnerHTML`:throw Error(o(137,t));default:tp(e,t,u,r,n,null)}return;default:if(ln(t)){for(d in n)n.hasOwnProperty(d)&&(r=n[d],r!==void 0&&np(e,t,d,r,n,void 0));return}}for(c in n)n.hasOwnProperty(c)&&(r=n[c],r!=null&&tp(e,t,c,r,n,null))}var ip={};function ap(e,t,n,r){switch(t){case`div`:case`span`:case`svg`:case`path`:case`a`:case`g`:case`p`:case`li`:break;case`input`:var i=null,a=null,s=null,c=null,l=null,u=null,d=null;for(m in n){var f=n[m];if(n.hasOwnProperty(m)&&f!=null)switch(m){case`checked`:case`value`:break;case`defaultValue`:l=f;default:r.hasOwnProperty(m)||tp(e,t,m,null,r,f)}}for(var p in r){var m=r[p];if(f=n[p],r.hasOwnProperty(p)&&(m!=null||f!=null))switch(p){case`type`:m!==f&&(Bt=!0),a=m;break;case`name`:m!==f&&(Bt=!0),i=m;break;case`checked`:m!==f&&(Bt=!0),u=m;break;case`defaultChecked`:m!==f&&(Bt=!0),d=m;break;case`value`:m!==f&&(Bt=!0),s=m;break;case`defaultValue`:m!==f&&(Bt=!0),c=m;break;case`children`:case`dangerouslySetInnerHTML`:if(m!=null)throw Error(o(137,t));break;default:m!==f&&tp(e,t,p,m,r,f)}}Qt(e,s,c,l,u,d,a,i);return;case`select`:for(a in m=s=c=p=null,n)if(l=n[a],n.hasOwnProperty(a)&&l!=null)switch(a){case`value`:break;case`multiple`:m=l;default:r.hasOwnProperty(a)||tp(e,t,a,null,r,l)}for(i in r)if(a=r[i],l=n[i],r.hasOwnProperty(i)&&(a!=null||l!=null))switch(i){case`value`:a!==l&&(Bt=!0),p=a;break;case`defaultValue`:a!==l&&(Bt=!0),c=a;break;case`multiple`:a!==l&&(Bt=!0),s=a;default:a!==l&&tp(e,t,i,a,r,l)}t=c,n=s,r=m,p==null?!!r!=!!n&&(t==null?tn(e,!!n,n?[]:``,!1):tn(e,!!n,t,!0)):tn(e,!!n,p,!1);return;case`textarea`:for(c in m=p=null,n)if(i=n[c],n.hasOwnProperty(c)&&i!=null&&!r.hasOwnProperty(c))switch(c){case`value`:case`children`:break;default:tp(e,t,c,null,r,i)}for(s in r)if(i=r[s],a=n[s],r.hasOwnProperty(s)&&(i!=null||a!=null))switch(s){case`value`:i!==a&&(Bt=!0),p=i;break;case`defaultValue`:i!==a&&(Bt=!0),m=i;break;case`children`:break;case`dangerouslySetInnerHTML`:if(i!=null)throw Error(o(91));break;default:i!==a&&tp(e,t,s,i,r,a)}nn(e,p,m);return;case`option`:for(var h in n)p=n[h],n.hasOwnProperty(h)&&p!=null&&!r.hasOwnProperty(h)&&(h===`selected`?e.selected=!1:tp(e,t,h,null,r,p));for(l in r)p=r[l],m=n[l],r.hasOwnProperty(l)&&p!==m&&(p!=null||m!=null)&&(l===`selected`?(p!==m&&(Bt=!0),e.selected=p&&typeof p!=`function`&&typeof p!=`symbol`):tp(e,t,l,p,r,m));return;case`img`:case`link`:case`area`:case`base`:case`br`:case`col`:case`embed`:case`hr`:case`keygen`:case`meta`:case`param`:case`source`:case`track`:case`wbr`:case`menuitem`:for(var g in n)p=n[g],n.hasOwnProperty(g)&&p!=null&&!r.hasOwnProperty(g)&&tp(e,t,g,null,r,p);for(u in r)if(p=r[u],m=n[u],r.hasOwnProperty(u)&&p!==m&&(p!=null||m!=null))switch(u){case`children`:case`dangerouslySetInnerHTML`:if(p!=null)throw Error(o(137,t));break;default:tp(e,t,u,p,r,m)}return;default:if(ln(t)){for(var _ in n)p=n[_],n.hasOwnProperty(_)&&p!==void 0&&!r.hasOwnProperty(_)&&np(e,t,_,void 0,r,p);for(d in r)p=r[d],m=n[d],!r.hasOwnProperty(d)||p===m||p===void 0&&m===void 0||np(e,t,d,p,r,m);return}}for(var v in n)p=n[v],n.hasOwnProperty(v)&&p!=null&&!r.hasOwnProperty(v)&&tp(e,t,v,null,r,p);for(f in r)p=r[f],m=n[f],!r.hasOwnProperty(f)||p===m||p==null&&m==null||tp(e,t,f,p,r,m)}function op(e){switch(e){case`css`:case`script`:case`font`:case`img`:case`image`:case`input`:case`link`:return!0;default:return!1}}function sp(){if(typeof performance.getEntriesByType==`function`){for(var e=0,t=0,n=performance.getEntriesByType(`resource`),r=0;r<n.length;r++){var i=n[r],a=i.transferSize,o=i.initiatorType,s=i.duration;if(a&&s&&op(o)){for(o=0,s=i.responseEnd,r+=1;r<n.length;r++){var c=n[r],l=c.startTime;if(l>s)break;var u=c.transferSize,d=c.initiatorType;u&&op(d)&&(c=c.responseEnd,o+=u*(c<s?1:(s-l)/(c-l)))}if(--r,t+=8*(a+o)/(i.duration/1e3),e++,10<e)break}}if(0<e)return t/e/1e6}return navigator.connection&&(e=navigator.connection.downlink,typeof e==`number`)?e:5}var cp=null,lp=null;function up(e){return e.nodeType===9?e:e.ownerDocument}function dp(e){switch(e){case`http://www.w3.org/2000/svg`:return 1;case`http://www.w3.org/1998/Math/MathML`:return 2;default:return 0}}function fp(e,t){if(e===0)switch(t){case`svg`:return 1;case`math`:return 2;default:return 0}return e===1&&t===`foreignObject`?0:e}function pp(e,t,n,r){return n=up(n).createElement(e),n[gt]=r,n[_t]=t,rp(n,e,t),At(n),n}function mp(e,t){return e===`textarea`||e===`noscript`||typeof t.children==`string`||typeof t.children==`number`||typeof t.children==`bigint`||typeof t.dangerouslySetInnerHTML==`object`&&t.dangerouslySetInnerHTML!==null&&t.dangerouslySetInnerHTML.__html!=null}var hp=null;function gp(){var e=window.event;return e&&e.type===`popstate`?e!==hp&&(hp=e,!0):(hp=null,!1)}var _p=typeof setTimeout==`function`?setTimeout:void 0,vp=typeof clearTimeout==`function`?clearTimeout:void 0,yp=typeof Promise==`function`?Promise:void 0,bp=typeof requestAnimationFrame==`function`?requestAnimationFrame:_p,xp=typeof queueMicrotask==`function`?queueMicrotask:yp===void 0?_p:function(e){return yp.resolve(null).then(e).catch(Sp)};function Sp(e){setTimeout(function(){throw e})}function Cp(e){return e===`head`}function wp(e,t){var n=t,r=0;do{var i=n.nextSibling;if(e.removeChild(n),i&&i.nodeType===8){if(n=i.data,n===`/$`||n===`/&`){if(r===0){e.removeChild(i),Uh(t);return}r--}else if(n===`$`||n===`$?`||n===`$~`||n===`$!`||n===`&`)r++;else if(n===`html`)vm(e.ownerDocument.documentElement);else if(n===`head`){n=e.ownerDocument.head,vm(n);for(var a=n.firstChild;a;){var o=a.nextSibling,s=a.nodeName;a[Ct]||s===`SCRIPT`||s===`STYLE`||s===`LINK`&&a.rel.toLowerCase()===`stylesheet`||n.removeChild(a),a=o}}else n===`body`&&vm(e.ownerDocument.body)}n=i}while(n);Uh(t)}function Tp(e,t){var n=e;e=0;do{var r=n.nextSibling;if(n.nodeType===1?t?(n._stashedDisplay=n.style.display,n.style.display=`none`):(n.style.display=n._stashedDisplay||``,n.getAttribute(`style`)===``&&n.removeAttribute(`style`)):n.nodeType===3&&(t?(n._stashedText=n.nodeValue,n.nodeValue=``):n.nodeValue=n._stashedText||``),r&&r.nodeType===8){if(n=r.data,n===`/$`){if(e===0)break;e--}else n!==`$`&&n!==`$?`&&n!==`$~`&&n!==`$!`||e++}n=r}while(n)}function Ep(e,t,n){if(t=CSS.escape(t)===t?t:`r-`+btoa(t).replace(/=/g,``),e.style.viewTransitionName=t,n!=null&&(e.style.viewTransitionClass=n),n=getComputedStyle(e),n.display===`inline`){if(t=e.getClientRects(),t.length===1)var r=1;else for(var i=r=0;i<t.length;i++){var a=t[i];0<a.width&&0<a.height&&r++}r===1&&(e=e.style,e.display=t.length===1?`inline-block`:`block`,e.marginTop=`-`+n.paddingTop,e.marginBottom=`-`+n.paddingBottom)}}function Dp(e,t){e=e.style,t=t.style;var n=t==null?null:t.hasOwnProperty(`viewTransitionName`)?t.viewTransitionName:t.hasOwnProperty(`view-transition-name`)?t[`view-transition-name`]:null;e.viewTransitionName=n==null||typeof n==`boolean`?``:(``+n).trim(),n=t==null?null:t.hasOwnProperty(`viewTransitionClass`)?t.viewTransitionClass:t.hasOwnProperty(`view-transition-class`)?t[`view-transition-class`]:null,e.viewTransitionClass=n==null||typeof n==`boolean`?``:(``+n).trim(),e.display===`inline-block`&&(t==null?e.display=e.margin=``:(n=t.display,e.display=n==null||typeof n==`boolean`?``:n,n=t.margin,n==null?(n=t.hasOwnProperty(`marginTop`)?t.marginTop:t[`margin-top`],e.marginTop=n==null||typeof n==`boolean`?``:n,t=t.hasOwnProperty(`marginBottom`)?t.marginBottom:t[`margin-bottom`],e.marginBottom=t==null||typeof t==`boolean`?``:t):e.margin=n))}function Op(e,t,n){return n=n.ownerDocument.defaultView,{rect:e,abs:t.position===`absolute`||t.position===`fixed`,clip:t.clipPath!==`none`||t.overflow!==`visible`||t.filter!==`none`||t.mask!==`none`||t.mask!==`none`||t.borderRadius!==`0px`,view:0<=e.bottom&&0<=e.right&&e.top<=n.innerHeight&&e.left<=n.innerWidth}}function kp(e){return Op(e.getBoundingClientRect(),getComputedStyle(e),e)}function Ap(e){var t=e.getBoundingClientRect();t=new DOMRect(t.x+2e4,t.y+2e4,t.width,t.height);var n=getComputedStyle(e);return Op(t,n,e)}function jp(e){return e.documentElement.clientHeight}function Mp(e){this.addEventListener(`load`,e),this.addEventListener(`error`,e)}function Np(e,t,n,r,i,a,o,s,c){var l=t.nodeType===9?t:t.ownerDocument;try{var u=l.startViewTransition({update:function(){var t=l.defaultView,n=t.navigation&&t.navigation.transition,o=l.fonts.status;r();var s=[];if(o===`loaded`&&(jp(l),l.fonts.status===`loading`&&s.push(l.fonts.ready)),o=s.length,e!==null)for(var c=e.suspenseyImages,u=0,d=0;d<c.length;d++){var f=c[d];if(!f.complete){var p=f.getBoundingClientRect();if(0<p.bottom&&0<p.right&&p.top<t.innerHeight&&p.left<t.innerWidth){if(u+=Zm(f),u>eh){s.length=o;break}f=new Promise(Mp.bind(f)),s.push(f)}}}if(0<s.length)return t=Promise.race([Promise.all(s),new Promise(function(e){return setTimeout(e,500)})]).then(i,i),(n?Promise.allSettled([n.finished,t]):t).then(a,a);if(i(),n)return n.finished.then(a,a);a()},types:n});l.__reactViewTransition=u;var d=[];return u.ready.then(function(){for(var e=l.documentElement.getAnimations({subtree:!0}),t=0;t<e.length;t++){var n=e[t],r=n.effect,i=r.pseudoElement;if(i!=null&&i.startsWith(`::view-transition`)){d.push(n),n=r.getKeyframes();for(var a=i=void 0,s=!0,c=0;c<n.length;c++){var u=n[c],f=u.width;if(i===void 0)i=f;else if(i!==f){s=!1;break}if(f=u.height,a===void 0)a=f;else if(a!==f){s=!1;break}delete u.width,delete u.height,u.transform===`none`&&delete u.transform}s&&i!==void 0&&a!==void 0&&(r.setKeyframes(n),s=getComputedStyle(r.target,r.pseudoElement),s.width!==i||s.height!==a)&&(s=n[0],s.width=i,s.height=a,s=n[n.length-1],s.width=i,s.height=a,r.setKeyframes(n))}}o()},function(e){l.__reactViewTransition===u&&(l.__reactViewTransition=null);try{if(typeof e==`object`&&e)switch(e.name){case`InvalidStateError`:(e.message===`View transition was skipped because document visibility state is hidden.`||e.message===`Skipping view transition because document visibility state has become hidden.`||e.message===`Skipping view transition because viewport size changed.`||e.message===`Transition was aborted because of invalid state`)&&(e=null)}e!==null&&c(e)}finally{r(),i(),o()}}),u.finished.finally(function(){for(var e=0;e<d.length;e++)d[e].cancel();l.__reactViewTransition===u&&(l.__reactViewTransition=null),s()}),u}catch{return r(),i(),o(),null}}function Pp(e,t){this._scope=document.documentElement,this._selector=`::view-transition-`+e+`(`+t+`)`}Pp.prototype.animate=function(e,t){return t=typeof t==`number`?{duration:t}:D({},t),t.pseudoElement=this._selector,this._scope.animate(e,t)},Pp.prototype.getAnimations=function(){for(var e=this._scope,t=this._selector,n=e.getAnimations({subtree:!0}),r=[],i=0;i<n.length;i++){var a=n[i].effect;a!==null&&a.target===e&&a.pseudoElement===t&&r.push(n[i])}return r},Pp.prototype.getComputedStyle=function(){return getComputedStyle(this._scope,this._selector)};function Fp(e){return{name:e,group:new Pp(`group`,e),imagePair:new Pp(`image-pair`,e),old:new Pp(`old`,e),new:new Pp(`new`,e)}}function Ip(e){this._fragmentFiber=e,this._observers=this._eventListeners=null}Ip.prototype.addEventListener=function(e,t,n){var r=null,i=null;if(!(n!=null&&typeof n!=`boolean`&&(r=n.signal||null,r!==null&&r.aborted))){this._eventListeners===null&&(this._eventListeners=[]);var a=this._eventListeners;if(Vp(a,e,t,n)===-1){var o=this,s=t;n!=null&&typeof n!=`boolean`&&!0===n.once&&(s=function(r){o.removeEventListener(e,t,n),typeof t==`function`?t.call(this,r):t.handleEvent(r)}),r!==null&&(i=o.removeEventListener.bind(o,e,t,n),r.addEventListener(`abort`,i,{once:!0}),i=r.removeEventListener.bind(r,`abort`,i)),r=zp(n),a.push({type:e,listener:t,optionsOrUseCapture:n,attachedListener:s,cleanup:i}),h(this._fragmentFiber.child,!1,Lp,e,s,r)}this._eventListeners=a}};function Lp(e,t,n,r){return b(e).addEventListener(t,n,r),!1}Ip.prototype.removeEventListener=function(e,t,n){var r=this._eventListeners;if(r!==null&&(t=Vp(r,e,t,n),t!==-1)){var i=r[t];n=i.attachedListener;var a=i.cleanup;i=zp(i.optionsOrUseCapture),h(this._fragmentFiber.child,!1,Rp,e,n,i),r.splice(t,1),a!==null&&a()}};function Rp(e,t,n,r){return b(e).removeEventListener(t,n,r),!1}function zp(e){return e!=null&&typeof e!=`boolean`&&(!0===e.once||e.signal instanceof AbortSignal)?{capture:e.capture,passive:e.passive}:e}function Bp(e){return e==null?`c=0`:typeof e==`boolean`?`c=`+(e?`1`:`0`):`c=`+(e.capture?`1`:`0`)}function Vp(e,t,n,r){if(e.length===0)return-1;r=Bp(r);for(var i=0;i<e.length;i++){var a=e[i];if(a.type===t&&a.listener===n&&Bp(a.optionsOrUseCapture)===r)return i}return-1}Ip.prototype.dispatchEvent=function(e){var t=g(this._fragmentFiber);if(t===null)return!0;t=b(t);var n=this._eventListeners;if(n!==null&&0<n.length||!e.bubbles){var r=t.nodeType===9?t.createComment(``):document.createTextNode(``);if(n)for(var i=0;i<n.length;i++){var a=n[i];r.addEventListener(a.type,a.attachedListener,zp(a.optionsOrUseCapture))}if(t.appendChild(r),e=r.dispatchEvent(e),n)for(i=0;i<n.length;i++)a=n[i],r.removeEventListener(a.type,a.attachedListener,zp(a.optionsOrUseCapture));return t.removeChild(r),e}return t.dispatchEvent(e)},Ip.prototype.focus=function(e){h(this._fragmentFiber.child,!0,Hp,e,void 0,void 0)};function Hp(e,t){return e.tag!==6&&(e=b(e),mm(e,t))}Ip.prototype.focusLast=function(e){var t=[];h(this._fragmentFiber.child,!0,Up,t,void 0,void 0);for(var n=t.length-1;0<=n&&!Hp(t[n],e);n--);};function Up(e,t){return t.push(e),!1}Ip.prototype.blur=function(){var e=g(this._fragmentFiber);e!==null&&(e=b(e),e=up(e).activeElement,e!==null&&h(this._fragmentFiber.child,!1,Wp,e,void 0,void 0))};function Wp(e,t){return e.tag!==6&&(e=b(e),e===t||e.contains(t)?(t.blur(),!0):!1)}Ip.prototype.observeUsing=function(e){this._observers===null&&(this._observers=new Set),this._observers.add(e),h(this._fragmentFiber.child,!1,Gp,e,void 0,void 0)};function Gp(e,t){return e.tag===6||(e=b(e),t.observe(e)),!1}Ip.prototype.unobserveUsing=function(e){var t=this._observers;if(t!==null&&t.has(e)){t.delete(e),h(this._fragmentFiber.child,!1,Kp,e,void 0,void 0);for(var n=t=0;n<qp.length;n++){var r=qp[n];r.fragmentInstance===this&&r.observer===e?e.unobserve(r.instance):qp[t++]=r}qp.length=t}};function Kp(e,t){return e.tag===6||(e=b(e),t.unobserve(e)),!1}var qp=[],Jp=!1;function Yp(e,t,n){qp.push({fragmentInstance:e,observer:t,instance:n}),Jp||(Jp=!0,hm(function(){Jp=!1;var e=qp;qp=[];for(var t=0;t<e.length;t++){var n=e[t];n.observer.unobserve(n.instance)}}))}Ip.prototype.getClientRects=function(){var e=[];return h(this._fragmentFiber.child,!1,Xp,e,void 0,void 0),e};function Xp(e,t){if(e.tag===6){e=e.stateNode;var n=e.ownerDocument.createRange();n.selectNodeContents(e),t.push.apply(t,n.getClientRects())}else e=b(e),t.push.apply(t,e.getClientRects());return!1}Ip.prototype.getRootNode=function(e){var t=g(this._fragmentFiber);return t===null?this:b(t).getRootNode(e)},Ip.prototype.compareDocumentPosition=function(e){var t=g(this._fragmentFiber);if(t===null)return Node.DOCUMENT_POSITION_DISCONNECTED;var n=[];h(this._fragmentFiber.child,!1,Up,n,void 0,void 0);var r=b(t);if(n.length===0){if(n=r,_(this._fragmentFiber)){e:{for(t=this._fragmentFiber.return;t!==null;){if(t.tag===4){t=t.stateNode.containerInfo;break e}if(t.tag===3||t.tag===5||t.tag===27)break;t=t.return}t=null}t!=null&&(n=t)}t=this._fragmentFiber;var i=r=n.compareDocumentPosition(e);return n===e?i=Node.DOCUMENT_POSITION_CONTAINS:r&Node.DOCUMENT_POSITION_CONTAINED_BY&&(n=v(t)[1],n===null?i=Node.DOCUMENT_POSITION_PRECEDING:(e=b(n).compareDocumentPosition(e),i=e===0||e&Node.DOCUMENT_POSITION_FOLLOWING?Node.DOCUMENT_POSITION_FOLLOWING:Node.DOCUMENT_POSITION_PRECEDING)),i|=Node.DOCUMENT_POSITION_IMPLEMENTATION_SPECIFIC}t=b(n[0]),i=b(n[n.length-1]);var a=_(this._fragmentFiber)?t.parentElement:r;if(a==null)return Node.DOCUMENT_POSITION_DISCONNECTED;r=a.compareDocumentPosition(t)&Node.DOCUMENT_POSITION_CONTAINED_BY,a=a.compareDocumentPosition(i)&Node.DOCUMENT_POSITION_CONTAINED_BY;var o=t.compareDocumentPosition(e),s=i.compareDocumentPosition(e),c=o&Node.DOCUMENT_POSITION_CONTAINED_BY||s&Node.DOCUMENT_POSITION_CONTAINED_BY;return s=r&&a&&o&Node.DOCUMENT_POSITION_FOLLOWING&&s&Node.DOCUMENT_POSITION_PRECEDING,t=r&&t===e||a&&i===e||c||s?Node.DOCUMENT_POSITION_CONTAINED_BY:!r&&t===e||!a&&i===e?Node.DOCUMENT_POSITION_IMPLEMENTATION_SPECIFIC:o,t&Node.DOCUMENT_POSITION_DISCONNECTED||t&Node.DOCUMENT_POSITION_IMPLEMENTATION_SPECIFIC||Zp(t,this._fragmentFiber,n[0],n[n.length-1],e)?t:Node.DOCUMENT_POSITION_IMPLEMENTATION_SPECIFIC};function Zp(e,t,n,r,i){var a=Et(i);if(e&Node.DOCUMENT_POSITION_CONTAINED_BY){if(n=!!a)e:{for(;a!==null;){if(a.tag===7&&(a===t||a.alternate===t)){n=!0;break e}a=a.return}n=!1}return n}if(e&Node.DOCUMENT_POSITION_CONTAINS){if(a===null)return a=i.ownerDocument,i===a||i===a.documentElement||i===a.body;e:{for(a=t,t=g(t);a!==null;){if(!(a.tag!==5&&a.tag!==3&&a.tag!==27||a!==t&&a.alternate!==t)){a=!0;break e}a=a.return}a=!1}return a}return e&Node.DOCUMENT_POSITION_PRECEDING?((t=!!a)&&!(t=a===n)&&(t=E(n,a,T),t===null?t=!1:(h(t,!0,C,a,n),a=x,x=null,t=a!==null)),t):e&Node.DOCUMENT_POSITION_FOLLOWING?((t=!!a)&&!(t=a===r)&&(t=E(r,a,T),t===null?t=!1:(h(t,!0,w,a,r),a=x,S=x=null,t=a!==null)),t):!1}function Qp(e,t){var n=e.ownerDocument.createRange();n.selectNodeContents(e),e=n.getBoundingClientRect(),window.scrollTo(window.scrollX+e.left,t?window.scrollY+e.top:window.scrollY+e.bottom-window.innerHeight)}Ip.prototype.scrollIntoView=function(e){if(typeof e==`object`)throw Error(o(566));var t=[];h(this._fragmentFiber.child,!1,Up,t,void 0,void 0);var n=!1!==e;if(t.length===0){var r=v(this._fragmentFiber);if(r=n?r[1]||r[0]||g(this._fragmentFiber):r[0]||r[1],r===null)return;if(r.tag===6){e=b(r),Qp(e,n);return}if(r=b(r),r.nodeType!==9){if(r.nodeType===11){n=`host`in r?r.host:null,n!==null&&n.scrollIntoView(e);return}r.scrollIntoView(e)}}for(r=n?t.length-1:0;r!==(n?-1:t.length);){var i=t[r];i.tag===6?(i=b(i),Qp(i,n)):b(i).scrollIntoView(e),r+=n?-1:1}};function $p(e,t){return e=b(e),em(e,t),!1}function em(e,t){e.reactFragments??=new Set,e.reactFragments.add(t)}function tm(e,t){var n=t._eventListeners;if(n!==null)for(var r=0;r<n.length;r++){var i=n[r];e.addEventListener(i.type,i.attachedListener,zp(i.optionsOrUseCapture))}e.nodeType!==3&&(n=t._observers,n!==null&&n.forEach(function(n){for(var r=0,i=0;i<qp.length;i++){var a=qp[i];(a.fragmentInstance!==t||a.observer!==n||a.instance!==e)&&(qp[r++]=a)}qp.length=r,n.observe(e)}),em(e,t))}function nm(e,t){var n=t._eventListeners;if(n!==null)for(var r=0;r<n.length;r++){var i=n[r];e.removeEventListener(i.type,i.attachedListener,zp(i.optionsOrUseCapture))}e.nodeType!==3&&(n=t._observers,n!==null&&n.forEach(function(n){typeof n.rootMargin==`string`?Yp(t,n,e):n.unobserve(e)}),e.reactFragments!=null&&e.reactFragments.delete(t))}function rm(e){var t=e.firstChild;for(t&&t.nodeType===10&&(t=t.nextSibling);t;){var n=t;switch(t=t.nextSibling,n.nodeName){case`HTML`:case`HEAD`:case`BODY`:rm(n),Tt(n);continue;case`SCRIPT`:case`STYLE`:continue;case`LINK`:if(n.rel.toLowerCase()===`stylesheet`)continue}e.removeChild(n)}}function im(e,t,n,r){for(;e.nodeType===1;){var i=n;if(e.nodeName.toLowerCase()!==t.toLowerCase()){if(!r&&(e.nodeName!==`INPUT`||e.type!==`hidden`))break}else if(!r){if(t===`input`&&e.type===`hidden`){var a=i.name==null?null:``+i.name;if(i.type===`hidden`&&e.getAttribute(`name`)===a)return e}else return e}else if(!e[Ct])switch(t){case`meta`:if(!e.hasAttribute(`itemprop`))break;return e;case`link`:if(a=e.getAttribute(`rel`),a===`stylesheet`&&e.hasAttribute(`data-precedence`)||a!==i.rel||e.getAttribute(`href`)!==(i.href==null||i.href===``?null:i.href)||e.getAttribute(`crossorigin`)!==(i.crossOrigin==null?null:i.crossOrigin)||e.getAttribute(`title`)!==(i.title==null?null:i.title))break;return e;case`style`:if(e.hasAttribute(`data-precedence`))break;return e;case`script`:if(a=e.getAttribute(`src`),(a!==(i.src==null?null:i.src)||e.getAttribute(`type`)!==(i.type==null?null:i.type)||e.getAttribute(`crossorigin`)!==(i.crossOrigin==null?null:i.crossOrigin))&&a&&e.hasAttribute(`async`)&&!e.hasAttribute(`itemprop`))break;return e;default:return e}if(e=um(e.nextSibling),e===null)break}return null}function am(e,t,n){if(t===``)return null;for(;e.nodeType!==3;)if((e.nodeType!==1||e.nodeName!==`INPUT`||e.type!==`hidden`)&&!n||(e=um(e.nextSibling),e===null))return null;return e}function om(e,t){for(;e.nodeType!==8;)if((e.nodeType!==1||e.nodeName!==`INPUT`||e.type!==`hidden`)&&!t||(e=um(e.nextSibling),e===null))return null;return e}function sm(e){return e.data===`$?`||e.data===`$~`}function cm(e){return e.data===`$!`||e.data===`$?`&&e.ownerDocument.readyState!==`loading`}function lm(e,t){var n=e.ownerDocument;if(e.data===`$~`)e._reactRetry=t;else if(e.data!==`$?`||n.readyState!==`loading`)t();else{var r=function(){t(),n.removeEventListener(`DOMContentLoaded`,r)};n.addEventListener(`DOMContentLoaded`,r),e._reactRetry=r}}function um(e){for(;e!=null;e=e.nextSibling){var t=e.nodeType;if(t===1||t===3)break;if(t===8){if(t=e.data,t===`$`||t===`$!`||t===`$?`||t===`$~`||t===`&`||t===`F!`||t===`F`)break;if(t===`/$`||t===`/&`)return null}}return e}var dm=null;function fm(e){e=e.nextSibling;for(var t=0;e;){if(e.nodeType===8){var n=e.data;if(n===`/$`||n===`/&`){if(t===0)return um(e.nextSibling);t--}else n!==`$`&&n!==`$!`&&n!==`$?`&&n!==`$~`&&n!==`&`||t++}e=e.nextSibling}return null}function pm(e){e=e.previousSibling;for(var t=0;e;){if(e.nodeType===8){var n=e.data;if(n===`$`||n===`$!`||n===`$?`||n===`$~`||n===`&`){if(t===0)return e;t--}else n!==`/$`&&n!==`/&`||t++}e=e.previousSibling}return null}function mm(e,t){function n(){r=!0}if(e.ownerDocument.activeElement===e)return!0;var r=!1;try{e.ownerDocument.addEventListener(`focus`,n,!0),(e.focus||HTMLElement.prototype.focus).call(e,t)}finally{e.ownerDocument.removeEventListener(`focus`,n,!0)}return r}function hm(e){bp(function(){bp(function(t){return e(t)})})}function gm(e,t,n){switch(t=up(n),e){case`html`:if(e=t.documentElement,!e)throw Error(o(452));return e;case`head`:if(e=t.head,!e)throw Error(o(453));return e;case`body`:if(e=t.body,!e)throw Error(o(454));return e;default:throw Error(o(451))}}function _m(e,t,n){for(var r in n){var i=n[r];n.hasOwnProperty(r)&&i!=null&&tp(e,t,r,null,ip,i)}n.dangerouslySetInnerHTML!=null&&(e.textContent=``),e.onclick===pn&&(e.onclick=null),Tt(e)}function vm(e){for(var t=e.attributes;t.length;)e.removeAttributeNode(t[0]);Tt(e)}var ym=new Map,bm=new Set;function xm(e){if(typeof e.getRootNode==`function`){var t=e.getRootNode();if(t.nodeType===9||t.nodeType===11)return t}return e.nodeType===9?e:e.ownerDocument}var Sm=H.d;H.d={f:Cm,r:wm,D:Dm,C:Om,L:km,m:Am,X:Mm,S:jm,M:Nm};function Cm(){var e=Sm.f(),t=Ld();return e||t}function wm(e){var t=Dt(e);t!==null&&t.tag===5&&t.type===`form`?Js(t):Sm.r(e)}var Tm=typeof document>`u`?null:document;function Em(e,t,n){var r=Tm;if(r&&typeof t==`string`&&t){var i=Zt(t);i=`link[rel="`+e+`"][href="`+i+`"]`,typeof n==`string`&&(i+=`[crossorigin="`+n+`"]`),bm.has(i)||(bm.add(i),e={rel:e,crossOrigin:n,href:t},r.querySelector(i)===null&&(t=r.createElement(`link`),rp(t,`link`,e),At(t),r.head.appendChild(t)))}}function Dm(e){Sm.D(e),Em(`dns-prefetch`,e,null)}function Om(e,t){Sm.C(e,t),Em(`preconnect`,e,t)}function km(e,t,n){Sm.L(e,t,n);var r=Tm;if(r&&e&&t){var i=`link[rel="preload"][as="`+Zt(t)+`"]`;t===`image`&&n&&n.imageSrcSet?(i+=`[imagesrcset="`+Zt(n.imageSrcSet)+`"]`,typeof n.imageSizes==`string`&&(i+=`[imagesizes="`+Zt(n.imageSizes)+`"]`)):i+=`[href="`+Zt(e)+`"]`;var a=i;switch(t){case`style`:a=Fm(e);break;case`script`:a=zm(e)}if(!(ym.has(a)||(e=D({rel:`preload`,href:t===`image`&&n&&n.imageSrcSet?void 0:e,as:t},n),ym.set(a,e),r.querySelector(i)!==null||t===`style`&&r.querySelector(Im(a))||t===`script`&&r.querySelector(Bm(a))))){var o=r.createElement(`link`);rp(o,`link`,e),t===`style`&&(o[wt]=!0,o.onload=o.onerror=function(){jt(o)}),At(o),r.head.appendChild(o)}}}function Am(e,t){Sm.m(e,t);var n=Tm;if(n&&e){var r=t&&typeof t.as==`string`?t.as:`script`,i=`link[rel="modulepreload"][as="`+Zt(r)+`"][href="`+Zt(e)+`"]`,a=i;switch(r){case`audioworklet`:case`paintworklet`:case`serviceworker`:case`sharedworker`:case`worker`:case`script`:a=zm(e)}if(!ym.has(a)&&(e=D({rel:`modulepreload`,href:e},t),ym.set(a,e),n.querySelector(i)===null)){switch(r){case`audioworklet`:case`paintworklet`:case`serviceworker`:case`sharedworker`:case`worker`:case`script`:if(n.querySelector(Bm(a)))return}r=n.createElement(`link`),rp(r,`link`,e),At(r),n.head.appendChild(r)}}}function jm(e,t,n){Sm.S(e,t,n);var r=Tm;if(r&&e){var i=kt(r).hoistableStyles,a=Fm(e);t||=`default`;var o=i.get(a);if(!o){var s={loading:0,preload:null};if(o=r.querySelector(Im(a)))s.loading=5;else{e=D({rel:`stylesheet`,href:e,"data-precedence":t},n),(n=ym.get(a))&&Um(e,n);var c=o=r.createElement(`link`);At(c),rp(c,`link`,e),c._p=new Promise(function(e,t){c.onload=e,c.onerror=t}),c.addEventListener(`load`,function(){s.loading|=1}),c.addEventListener(`error`,function(){s.loading|=2}),s.loading|=4,Hm(o,t,r)}o={type:`stylesheet`,instance:o,count:1,state:s},i.set(a,o)}}}function Mm(e,t){Sm.X(e,t);var n=Tm;if(n&&e){var r=kt(n).hoistableScripts,i=zm(e),a=r.get(i);a||(a=n.querySelector(Bm(i)),a||(e=D({src:e,async:!0},t),(t=ym.get(i))&&Wm(e,t),a=n.createElement(`script`),At(a),rp(a,`link`,e),n.head.appendChild(a)),a={type:`script`,instance:a,count:1,state:null},r.set(i,a))}}function Nm(e,t){Sm.M(e,t);var n=Tm;if(n&&e){var r=kt(n).hoistableScripts,i=zm(e),a=r.get(i);a||(a=n.querySelector(Bm(i)),a||(e=D({src:e,async:!0,type:`module`},t),(t=ym.get(i))&&Wm(e,t),a=n.createElement(`script`),At(a),rp(a,`link`,e),n.head.appendChild(a)),a={type:`script`,instance:a,count:1,state:null},r.set(i,a))}}function Pm(e,t,n,r){var i=(i=ve.current)?xm(i):null;if(!i)throw Error(o(446));switch(e){case`meta`:case`title`:return null;case`style`:return typeof n.precedence==`string`&&typeof n.href==`string`?(n=Fm(n.href),t=kt(i).hoistableStyles,r=t.get(n),r||(r={type:`style`,instance:null,count:0,state:null},t.set(n,r)),r):{type:`void`,instance:null,count:0,state:null};case`link`:if(n.rel===`stylesheet`&&typeof n.href==`string`&&typeof n.precedence==`string`){e=Fm(n.href);var a=kt(i).hoistableStyles,s=a.get(e);if(s||(i=i.ownerDocument||i,s={type:`stylesheet`,instance:null,count:0,state:{loading:0,preload:null}},a.set(e,s),(a=i.querySelector(Im(e)))?a._p||(s.instance=a,s.state.loading=5):(a=ym.get(e),a||(a={rel:`preload`,as:`style`,href:n.href,crossOrigin:n.crossOrigin,integrity:n.integrity,media:n.media,hrefLang:n.hrefLang,referrerPolicy:n.referrerPolicy},ym.set(e,a)),Rm(i,e,a,s.state))),t&&r===null)throw Error(o(528,``));return s}if(t&&r!==null)throw Error(o(529,``));return null;case`script`:return t=n.async,n=n.src,typeof n==`string`&&t&&typeof t!=`function`&&typeof t!=`symbol`?(n=zm(n),t=kt(i).hoistableScripts,r=t.get(n),r||(r={type:`script`,instance:null,count:0,state:null},t.set(n,r)),r):{type:`void`,instance:null,count:0,state:null};default:throw Error(o(444,e))}}function Fm(e){return`href="`+Zt(e)+`"`}function Im(e){return`link[rel="stylesheet"][`+e+`]`}function Lm(e){return D({},e,{"data-precedence":e.precedence,precedence:null})}function Rm(e,t,n,r){if(t=e.querySelector(`link[rel="preload"][as="style"][`+t+`]`)){if(!0!==t[wt]){r.loading=1;return}}else t=e.createElement(`link`),t[wt]=!0,t.onload=t.onerror=jt.bind(null,t),rp(t,`link`,n),At(t),e.head.appendChild(t);r.preload=t,t.addEventListener(`load`,function(){return r.loading|=1}),t.addEventListener(`error`,function(){return r.loading|=2})}function zm(e){return`[src="`+Zt(e)+`"]`}function Bm(e){return`script[async]`+e}function Vm(e,t,n){if(t.count++,t.instance===null)switch(t.type){case`style`:var r=e.querySelector(`style[data-href~="`+Zt(n.href)+`"]`);if(r)return t.instance=r,At(r),r;var i=D({},n,{"data-href":n.href,"data-precedence":n.precedence,href:null,precedence:null});return r=(e.ownerDocument||e).createElement(`style`),At(r),rp(r,`style`,i),Hm(r,n.precedence,e),t.instance=r;case`stylesheet`:i=Fm(n.href);var a=e.querySelector(Im(i));if(a)return t.state.loading|=4,t.instance=a,At(a),a;r=Lm(n),(i=ym.get(i))&&Um(r,i),a=(e.ownerDocument||e).createElement(`link`),At(a);var s=a;return s._p=new Promise(function(e,t){s.onload=e,s.onerror=t}),rp(a,`link`,r),t.state.loading|=4,Hm(a,n.precedence,e),t.instance=a;case`script`:return a=zm(n.src),(i=e.querySelector(Bm(a)))?(t.instance=i,At(i),i):(r=n,(i=ym.get(a))&&(r=D({},n),Wm(r,i)),e=e.ownerDocument||e,i=e.createElement(`script`),At(i),rp(i,`link`,r),e.head.appendChild(i),t.instance=i);case`void`:return null;default:throw Error(o(443,t.type))}else t.type===`stylesheet`&&!(t.state.loading&4)&&(r=t.instance,t.state.loading|=4,Hm(r,n.precedence,e));return t.instance}function Hm(e,t,n){for(var r=n.querySelectorAll(`link[rel="stylesheet"][data-precedence],style[data-precedence]`),i=r.length?r[r.length-1]:null,a=i,o=0;o<r.length;o++){var s=r[o];if(s.dataset.precedence===t)a=s;else if(a!==i)break}a?a.parentNode.insertBefore(e,a.nextSibling):(t=n.nodeType===9?n.head:n,t.insertBefore(e,t.firstChild))}function Um(e,t){e.crossOrigin??=t.crossOrigin,e.referrerPolicy??=t.referrerPolicy,e.title??=t.title}function Wm(e,t){e.crossOrigin??=t.crossOrigin,e.referrerPolicy??=t.referrerPolicy,e.integrity??=t.integrity}var Gm=null;function Km(e,t,n){if(Gm===null){var r=new Map,i=Gm=new Map;i.set(n,r)}else i=Gm,r=i.get(n),r||(r=new Map,i.set(n,r));if(r.has(e))return r;for(r.set(e,null),n=n.getElementsByTagName(e),i=0;i<n.length;i++){var a=n[i];if(!(a[Ct]||a[gt]||e===`link`&&a.getAttribute(`rel`)===`stylesheet`)&&a.namespaceURI!==`http://www.w3.org/2000/svg`){var o=a.getAttribute(t)||``;o=e+o;var s=r.get(o);s?s.push(a):r.set(o,[a])}}return r}function qm(e,t,n){e=e.ownerDocument||e,e.head.insertBefore(n,t===`title`?e.querySelector(`head > title`):null)}function Jm(e,t,n){if(n===1||t.itemProp!=null)return!1;switch(e){case`meta`:case`title`:return!0;case`style`:if(typeof t.precedence!=`string`||typeof t.href!=`string`||t.href===``)break;return!0;case`link`:if(typeof t.rel!=`string`||typeof t.href!=`string`||t.href===``||t.onLoad||t.onError)break;return t.rel!==`stylesheet`||(e=t.disabled,typeof t.precedence==`string`&&e==null);case`script`:if(t.async&&typeof t.async!=`function`&&typeof t.async!=`symbol`&&!t.onLoad&&!t.onError&&t.src&&typeof t.src==`string`)return!0}return!1}function Ym(e,t){return e===`img`&&t.src!=null&&t.src!==``&&t.onLoad==null&&t.loading!==`lazy`}function Xm(e){return!(e.type===`stylesheet`&&!(e.state.loading&3))}function Zm(e){return(e.width||100)*(e.height||100)*(typeof devicePixelRatio==`number`?devicePixelRatio:1)*.25}function Qm(e,t){typeof t.decode==`function`&&(e.imgCount++,t.complete||(e.imgBytes+=Zm(t),e.suspenseyImages.push(t)),e=ih.bind(e),t.decode().then(e,e))}function $m(e,t,n,r){if(n.type===`stylesheet`&&(typeof r.media!=`string`||!1!==matchMedia(r.media).matches)&&!(n.state.loading&4)){if(n.instance===null){var i=Fm(r.href),a=t.querySelector(Im(i));if(a){t=a._p,typeof t==`object`&&t&&typeof t.then==`function`&&(e.count++,e=rh.bind(e),t.then(e,e)),n.state.loading|=4,n.instance=a,At(a);return}a=t.ownerDocument||t,r=Lm(r),(i=ym.get(i))&&Um(r,i),a=a.createElement(`link`),At(a);var o=a;o._p=new Promise(function(e,t){o.onload=e,o.onerror=t}),rp(a,`link`,r),n.instance=a}e.stylesheets===null&&(e.stylesheets=new Map),e.stylesheets.set(n,t),(t=n.state.preload)&&!(n.state.loading&3)&&(e.count++,n=rh.bind(e),t.addEventListener(`load`,n),t.addEventListener(`error`,n))}}var eh=0;function th(e,t){return e.stylesheets&&e.count===0&&oh(e,e.stylesheets),0<e.count||0<e.imgCount?function(n){var r=setTimeout(function(){if(e.stylesheets&&oh(e,e.stylesheets),e.unsuspend){var t=e.unsuspend;e.unsuspend=null,t()}},6e4+t);0<e.imgBytes&&eh===0&&(eh=62500*sp());var i=setTimeout(function(){if(e.waitingForImages=!1,e.count===0&&(e.stylesheets&&oh(e,e.stylesheets),e.unsuspend)){var t=e.unsuspend;e.unsuspend=null,t()}},(e.imgBytes>eh?50:800)+t);return e.unsuspend=n,function(){e.unsuspend=null,clearTimeout(r),clearTimeout(i)}}:null}function nh(e){if(e.count===0&&(e.imgCount===0||!e.waitingForImages)){if(e.stylesheets)oh(e,e.stylesheets);else if(e.unsuspend){var t=e.unsuspend;e.unsuspend=null,t()}}}function rh(){this.count--,nh(this)}function ih(){this.imgCount--,nh(this)}var ah=null;function oh(e,t){e.stylesheets=null,e.unsuspend!==null&&(e.count++,ah=new Map,t.forEach(sh,e),ah=null,rh.call(e))}function sh(e,t){if(!(t.state.loading&4)){var n=ah.get(e);if(n)var r=n.get(null);else{n=new Map,ah.set(e,n);for(var i=e.querySelectorAll(`link[data-precedence],style[data-precedence]`),a=0;a<i.length;a++){var o=i[a];(o.nodeName===`LINK`||o.getAttribute(`media`)!==`not all`)&&(n.set(o.dataset.precedence,o),r=o)}r&&n.set(null,r)}i=t.instance,o=i.getAttribute(`data-precedence`),a=n.get(o)||r,a===r&&n.set(null,i),n.set(o,i),this.count++,r=rh.bind(this),i.addEventListener(`load`,r),i.addEventListener(`error`,r),a?a.parentNode.insertBefore(i,a.nextSibling):(e=e.nodeType===9?e.head:e,e.insertBefore(i,e.firstChild)),t.state.loading|=4}}var ch={$$typeof:F,Provider:null,Consumer:null,_currentValue:ue,_currentValue2:ue,_threadCount:0};function lh(e,t,n,r,i,a,o,s,c){this.tag=1,this.containerInfo=e,this.pingCache=this.current=this.pendingChildren=null,this.timeoutHandle=-1,this.callbackNode=this.next=this.pendingContext=this.context=this.cancelPendingCommit=null,this.callbackPriority=0,this.expirationTimes=at(-1),this.entangledLanes=this.shellSuspendCounter=this.errorRecoveryDisabledLanes=this.expiredLanes=this.warmLanes=this.pingedLanes=this.suspendedLanes=this.pendingLanes=0,this.entanglements=at(0),this.hiddenUpdates=at(null),this.identifierPrefix=r,this.onUncaughtError=i,this.onCaughtError=a,this.onRecoverableError=o,this.pooledCache=null,this.pooledCacheLanes=0,this.formState=c,this.transitionTypes=null,this.incompleteTransitions=new Map}function uh(e,t,n,r,i,a,o,s,c,l,u,d){return e=new lh(e,t,n,o,c,l,u,d,s),t=1,!0===a&&(t|=24),a=wi(3,null,null,t),e.current=a,a.stateNode=e,t=wa(),t.refCount++,e.pooledCache=t,t.refCount++,a.memoizedState={element:r,isDehydrated:n,cache:t},oo(a),e}function dh(e){return e?e=Si:Si}function fh(e,t,n,r,i,a){i=dh(i),r.context===null?r.context=i:r.pendingContext=i,r=Y(t),r.payload={element:n},a=a===void 0?null:a,a!==null&&(r.callback=a),n=co(e,r,t),n!==null&&(Md(n,e,t),lo(n,e,t))}function ph(e,t){if(e=e.memoizedState,e!==null&&e.dehydrated!==null){var n=e.retryLane;e.retryLane=n!==0&&n<t?n:t}}function mh(e,t){ph(e,t),(e=e.alternate)&&ph(e,t)}function hh(e){if(e.tag===13||e.tag===31){var t=yi(e,67108864);t!==null&&Md(t,e,67108864),mh(e,67108864)}}function gh(e){if(e.tag===13||e.tag===31){var t=kd();t=dt(t);var n=yi(e,t);n!==null&&Md(n,e,t),mh(e,t)}}var _h=!0;function vh(e,t,n,r){var i=V.T;V.T=null;var a=H.p;try{H.p=2,bh(e,t,n,r)}finally{H.p=a,V.T=i}}function yh(e,t,n,r){var i=V.T;V.T=null;var a=H.p;try{H.p=8,bh(e,t,n,r)}finally{H.p=a,V.T=i}}function bh(e,t,n,r){if(_h){var i=xh(r);if(i===null)Kf(e,t,r,Sh,n),Nh(e,r);else if(Fh(i,e,t,n,r))r.stopPropagation();else if(Nh(e,r),t&4&&-1<Mh.indexOf(e)){for(;i!==null;){var a=Dt(i);if(a!==null)switch(a.tag){case 3:if(a=a.stateNode,a.current.memoizedState.isDehydrated){var o=$e(a.pendingLanes);if(o!==0){var s=a;for(s.pendingLanes|=2,s.entangledLanes|=2;o;){var c=1<<31-Ke(o);s.entanglements[1]|=c,o&=~c}Tf(a),!(Ju&6)&&(hd=Pe()+500,Ef(0,!1))}}break;case 31:case 13:s=yi(a,2),s!==null&&Md(s,a,2),Ld(),mh(a,2)}if(a=xh(r),a===null&&Kf(e,t,r,Sh,n),a===i)break;i=a}i!==null&&r.stopPropagation()}else Kf(e,t,r,null,n)}}function xh(e){return e=hn(e),Ch(e)}var Sh=null;function Ch(e){if(Sh=null,e=Et(e),e!==null){var t=l(e);if(t===null)e=null;else{var n=t.tag;if(n===13){if(e=u(t),e!==null)return e;e=null}else if(n===31){if(e=d(t),e!==null)return e;e=null}else if(n===3){if(t.stateNode.current.memoizedState.isDehydrated)return t.tag===3?t.stateNode.containerInfo:null;e=null}else t!==e&&(e=null)}}return Sh=e,null}function wh(e){switch(e){case`beforetoggle`:case`cancel`:case`click`:case`close`:case`contextmenu`:case`copy`:case`cut`:case`auxclick`:case`dblclick`:case`dragend`:case`dragstart`:case`drop`:case`focusin`:case`focusout`:case`input`:case`invalid`:case`keydown`:case`keypress`:case`keyup`:case`mousedown`:case`mouseup`:case`paste`:case`pause`:case`play`:case`pointercancel`:case`pointerdown`:case`pointerup`:case`ratechange`:case`reset`:case`seeked`:case`submit`:case`toggle`:case`touchcancel`:case`touchend`:case`touchstart`:case`volumechange`:case`change`:case`selectionchange`:case`textInput`:case`compositionstart`:case`compositionend`:case`compositionupdate`:case`beforeblur`:case`afterblur`:case`beforeinput`:case`blur`:case`fullscreenchange`:case`fullscreenerror`:case`focus`:case`hashchange`:case`popstate`:case`select`:case`selectstart`:return 2;case`drag`:case`dragenter`:case`dragexit`:case`dragleave`:case`dragover`:case`mousemove`:case`mouseout`:case`mouseover`:case`pointermove`:case`pointerout`:case`pointerover`:case`resize`:case`scroll`:case`touchmove`:case`wheel`:case`mouseenter`:case`mouseleave`:case`pointerenter`:case`pointerleave`:return 8;case`message`:switch(Fe()){case Ie:return 2;case Le:return 8;case Re:case ze:return 32;case Be:return 268435456;default:return 32}default:return 32}}var Th=!1,Eh=null,Dh=null,Oh=null,kh=new Map,Ah=new Map,jh=[],Mh=`mousedown mouseup touchcancel touchend touchstart auxclick dblclick pointercancel pointerdown pointerup dragend dragstart drop compositionend compositionstart keydown keypress keyup input textInput copy cut paste click change contextmenu reset`.split(` `);function Nh(e,t){switch(e){case`focusin`:case`focusout`:Eh=null;break;case`dragenter`:case`dragleave`:Dh=null;break;case`mouseover`:case`mouseout`:Oh=null;break;case`pointerover`:case`pointerout`:kh.delete(t.pointerId);break;case`gotpointercapture`:case`lostpointercapture`:Ah.delete(t.pointerId)}}function Ph(e,t,n,r,i,a){return e===null||e.nativeEvent!==a?(e={blockedOn:t,domEventName:n,eventSystemFlags:r,nativeEvent:a,targetContainers:[i]},t!==null&&(t=Dt(t),t!==null&&hh(t)),e):(e.eventSystemFlags|=r,t=e.targetContainers,i!==null&&t.indexOf(i)===-1&&t.push(i),e)}function Fh(e,t,n,r,i){switch(t){case`focusin`:return Eh=Ph(Eh,e,t,n,r,i),!0;case`dragenter`:return Dh=Ph(Dh,e,t,n,r,i),!0;case`mouseover`:return Oh=Ph(Oh,e,t,n,r,i),!0;case`pointerover`:var a=i.pointerId;return kh.set(a,Ph(kh.get(a)||null,e,t,n,r,i)),!0;case`gotpointercapture`:return a=i.pointerId,Ah.set(a,Ph(Ah.get(a)||null,e,t,n,r,i)),!0}return!1}function Ih(e){var t=Et(e.target);if(t!==null){var n=l(t);if(n!==null){if(t=n.tag,t===13){if(t=u(n),t!==null){e.blockedOn=t,mt(e.priority,function(){gh(n)});return}}else if(t===31){if(t=d(n),t!==null){e.blockedOn=t,mt(e.priority,function(){gh(n)});return}}else if(t===3&&n.stateNode.current.memoizedState.isDehydrated){e.blockedOn=n.tag===3?n.stateNode.containerInfo:null;return}}}e.blockedOn=null}function Lh(e){if(e.blockedOn!==null)return!1;for(var t=e.targetContainers;0<t.length;){var n=xh(e.nativeEvent);if(n===null){n=e.nativeEvent;var r=new n.constructor(n.type,n);mn=r,n.target.dispatchEvent(r),mn=null}else return t=Dt(n),t!==null&&hh(t),e.blockedOn=n,!1;t.shift()}return!0}function Rh(e,t,n){Lh(e)&&n.delete(t)}function zh(){Th=!1,Eh!==null&&Lh(Eh)&&(Eh=null),Dh!==null&&Lh(Dh)&&(Dh=null),Oh!==null&&Lh(Oh)&&(Oh=null),kh.forEach(Rh),Ah.forEach(Rh)}function Bh(e,n){e.blockedOn===n&&(e.blockedOn=null,Th||(Th=!0,t.unstable_scheduleCallback(t.unstable_NormalPriority,zh)))}var Vh=null;function Hh(e){Vh!==e&&(Vh=e,t.unstable_scheduleCallback(t.unstable_NormalPriority,function(){Vh===e&&(Vh=null);for(var t=0;t<e.length;t+=3){var n=e[t],r=e[t+1],i=e[t+2];if(typeof r!=`function`){if(Ch(r||n)===null)continue;break}var a=Dt(n);a!==null&&(e.splice(t,3),t-=3,Ks(a,{pending:!0,data:i,method:n.method,action:r},r,i))}}))}function Uh(e){function t(t){return Bh(t,e)}Eh!==null&&Bh(Eh,e),Dh!==null&&Bh(Dh,e),Oh!==null&&Bh(Oh,e),kh.forEach(t),Ah.forEach(t);for(var n=0;n<jh.length;n++){var r=jh[n];r.blockedOn===e&&(r.blockedOn=null)}for(;0<jh.length&&(n=jh[0],n.blockedOn===null);)Ih(n),n.blockedOn===null&&jh.shift();if(n=(e.ownerDocument||e).$$reactFormReplay,n!=null)for(r=0;r<n.length;r+=3){var i=n[r],a=n[r+1],o=i[_t]||null;if(typeof a==`function`)o||Hh(n);else if(o){var s=null;if(a&&a.hasAttribute(`formAction`)){if(i=a,o=a[_t]||null)s=o.formAction;else if(Ch(i)!==null)continue}else s=o.action;typeof s==`function`?n[r+1]=s:(n.splice(r,3),r-=3),Hh(n)}}}function Wh(){function e(e){e.canIntercept&&e.info===`react-transition`&&e.intercept({handler:function(){return new Promise(function(e){return i=e})},focusReset:`manual`,scroll:`manual`})}function t(){i!==null&&(i(),i=null),r||setTimeout(n,20)}function n(){if(!r&&!navigation.transition){var e=navigation.currentEntry;e&&e.url!=null&&navigation.navigate(e.url,{state:e.getState(),info:`react-transition`,history:`replace`})}}if(typeof navigation==`object`){var r=!1,i=null;return navigation.addEventListener(`navigate`,e),navigation.addEventListener(`navigatesuccess`,t),navigation.addEventListener(`navigateerror`,t),setTimeout(n,100),function(){r=!0,navigation.removeEventListener(`navigate`,e),navigation.removeEventListener(`navigatesuccess`,t),navigation.removeEventListener(`navigateerror`,t),i!==null&&(i(),i=null)}}}function Gh(e){this._internalRoot=e}Kh.prototype.render=Gh.prototype.render=function(e){var t=this._internalRoot;if(t===null)throw Error(o(409));fh(t.current,kd(),e,t,null,null)},Kh.prototype.unmount=Gh.prototype.unmount=function(){var e=this._internalRoot;if(e!==null){this._internalRoot=null;var t=e.containerInfo;fh(e.current,2,null,e,null,null),Ld(),t[vt]=null}};function Kh(e){this._internalRoot=e}Kh.prototype.unstable_scheduleHydration=function(e){if(e){var t=pt();e={blockedOn:null,target:e,priority:t};for(var n=0;n<jh.length&&t!==0&&t<jh[n].priority;n++);jh.splice(n,0,e),n===0&&Ih(e)}};var qh=n.version;if(qh!==`19.3.1`)throw Error(o(527,qh,`19.3.1`));H.findDOMNode=function(e){var t=e._reactInternals;if(t===void 0)throw typeof e.render==`function`?Error(o(188)):(e=Object.keys(e).join(`,`),Error(o(268,e)));return e=p(t),e=e===null?null:m(e),e=e===null?null:e.stateNode};var Jh={bundleType:0,version:`19.3.1`,rendererPackageName:`react-dom`,currentDispatcherRef:V,reconcilerVersion:`19.3.1`};if(typeof __REACT_DEVTOOLS_GLOBAL_HOOK__<`u`){var Yh=__REACT_DEVTOOLS_GLOBAL_HOOK__;if(!Yh.isDisabled&&Yh.supportsFiber)try{Ue=Yh.inject(Jh),We=Yh}catch{}}e.createRoot=function(e,t){if(!c(e))throw Error(o(299));var n=!1,r=``,i=hc,a=gc,s=_c;return t!=null&&(!0===t.unstable_strictMode&&(n=!0),t.identifierPrefix!==void 0&&(r=t.identifierPrefix),t.onUncaughtError!==void 0&&(i=t.onUncaughtError),t.onCaughtError!==void 0&&(a=t.onCaughtError),t.onRecoverableError!==void 0&&(s=t.onRecoverableError)),t=uh(e,1,!1,null,null,n,r,null,i,a,s,Wh),e[vt]=t.current,Wf(e),new Gh(t)}})),l=t(((e,t)=>{function n(){if(typeof __REACT_DEVTOOLS_GLOBAL_HOOK__<`u`&&typeof __REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE==`function`)try{__REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE(n)}catch(e){console.error(e)}}n(),t.exports=c()})),u=`-ms-`,d=`-moz-`,f=`-webkit-`,p=`comm`,m=`rule`,h=`decl`,g=`@import`,_=`@namespace`,v=`@keyframes`,y=`@layer`,b=Math.abs,x=String.fromCharCode,S=Object.assign;function C(e,t){return O(e,0)^45?(((t<<2^O(e,0))<<2^O(e,1))<<2^O(e,2))<<2^O(e,3):0}function w(e){return e.trim()}function T(e,t){return(e=t.exec(e))?e[0]:e}function E(e,t,n){return e.replace(t,n)}function D(e,t,n){return e.indexOf(t,n)}function O(e,t){return e.charCodeAt(t)|0}function k(e,t,n){return e.slice(t,n)}function A(e){return e.length}function j(e){return e.length}function M(e,t){return t.push(e),e}function N(e,t){return e.map(t).join(``)}function P(e,t){return e.filter(function(e){return!T(e,t)})}var F=1,ee=1,I=0,L=0,R=0,z=``;function te(e,t,n,r,i,a,o,s){return{value:e,root:t,parent:n,type:r,props:i,children:a,line:F,column:ee,length:o,return:``,siblings:s}}function ne(e,t){return S(te(``,null,null,``,null,null,0,e.siblings),e,{length:-e.length},t)}function re(e){for(;e.root;)e=ne(e.root,{children:[e]});M(e,e.siblings)}function ie(){return R}function ae(){return R=L>0?O(z,--L):0,ee--,R===10&&(ee=1,F--),R}function B(){return R=L<I?O(z,L++):0,ee++,R===10&&(ee=1,F++),R}function oe(){return O(z,L)}function se(){return L}function ce(e,t){return k(z,e,t)}function le(e){switch(e){case 0:case 9:case 10:case 13:case 32:return 5;case 33:case 43:case 44:case 47:case 62:case 64:case 126:case 59:case 123:case 125:return 4;case 58:return 3;case 34:case 39:case 40:case 91:return 2;case 41:case 93:return 1}return 0}function V(e){return F=ee=1,I=A(z=e),L=0,[]}function H(e){return z=``,e}function ue(e){return w(ce(L-1,pe(e===91?e+2:e===40?e+1:e)))}function de(e){for(;(R=oe())&&R<33;)B();return le(e)>2||le(R)>3?``:` `}function fe(e,t){for(;--t&&B()&&!(R<48||R>102||R>57&&R<65||R>70&&R<97););return ce(e,se()+(t<6&&oe()==32&&B()==32))}function pe(e){for(;B();)switch(R){case e:return L;case 34:case 39:e!==34&&e!==39&&pe(R);break;case 40:e===41&&pe(e);break;case 92:B()}return L}function me(e,t){for(;B()&&e+R!==57&&(e+R!==84||oe()!==47););return`/*`+ce(t,L-1)+`*`+x(e===47?e:B())}function he(e){for(;!le(oe());)B();return ce(e,L)}function ge(e){return H(_e(``,null,null,null,[``],e=V(e),0,[0],e))}function _e(e,t,n,r,i,a,o,s,c){for(var l=0,u=0,d=o,f=0,p=0,m=0,h=1,g=1,_=1,v=0,y=``,S=i,C=a,w=r,T=y;g;)switch(m=v,v=B()){case 40:if(m!=108&&O(T,d-1)==58){D(T+=E(ue(v),`&`,`&\f`),`&\f`,b(l?s[l-1]:0))!=-1&&(_=-1);break}case 34:case 39:case 91:T+=ue(v);break;case 9:case 10:case 13:case 32:T+=de(m);break;case 92:T+=fe(se()-1,7);continue;case 47:switch(oe()){case 42:case 47:M(ye(me(B(),se()),t,n,c),c),(le(m||1)==5||le(oe()||1)==5)&&A(T)&&k(T,-1,void 0)!==` `&&(T+=` `);break;default:T+=`/`}break;case 123*h:s[l++]=A(T)*_;case 125*h:case 59:case 0:switch(v){case 0:case 125:g=0;case 59+u:_==-1&&(T=E(T,/\f/g,``)),p>0&&(A(T)-d||h===0&&m===47)&&M(p>32?be(T+`;`,r,n,d-1,c):be(E(T,` `,``)+`;`,r,n,d-2,c),c);break;case 59:T+=`;`;default:if(M(w=ve(T,t,n,l,u,i,s,y,S=[],C=[],d,a),a),v===123){if(u===0)_e(T,t,w,w,S,a,d,s,C);else{switch(f){case 99:if(O(T,3)===110)break;case 108:if(O(T,2)===97)break;default:u=0;case 100:case 109:case 115:}u?_e(e,w,w,r&&M(ve(e,w,w,0,0,i,s,y,i,S=[],d,C),C),i,C,d,s,r?S:C):_e(T,w,w,w,[``],C,0,s,C)}}}l=u=p=0,h=_=1,y=T=``,d=o;break;case 58:d=1+A(T),p=m;default:if(h<1){if(v==123)--h;else if(v==125&&h++==0&&ae()==125)continue}switch(T+=x(v),v*h){case 38:_=u>0?1:(T+=`\f`,-1);break;case 44:s[l++]=(A(T)-1)*_,_=1;break;case 64:oe()===45&&(T+=ue(B())),f=oe(),u=d=A(y=T+=he(se())),v++;break;case 45:m===45&&A(T)==2&&(h=0)}}return a}function ve(e,t,n,r,i,a,o,s,c,l,u,d){for(var f=i-1,p=i===0?a:[``],h=j(p),g=0,_=0,v=0;g<r;++g)for(var y=0,x=k(e,f+1,f=b(_=o[g])),S=e;y<h;++y)(S=w(_>0?p[y]+` `+x:E(x,/&\f/g,p[y])))&&(c[v++]=S);return te(e,t,n,i===0?m:s,c,l,u,d)}function ye(e,t,n,r){return te(e,t,n,p,x(ie()),k(e,2,-2),0,r)}function be(e,t,n,r,i){return te(e,t,n,h,k(e,0,r),k(e,r+1,-1),r,i)}function U(e,t,n){switch(C(e,t)){case 5103:return f+`print-`+e+e;case 5737:case 4201:case 3177:case 3433:case 1641:case 4457:case 2921:case 5572:case 6356:case 5844:case 3191:case 6645:case 3005:case 4215:case 6389:case 5109:case 5365:case 5621:case 3829:case 6391:case 5879:case 5623:case 6135:case 4599:return f+e+e;case 4855:return f+e.replace(`add`,`source-over`).replace(`substract`,`source-out`).replace(`intersect`,`source-in`).replace(`exclude`,`xor`)+e;case 4789:return d+e+e;case 5349:case 4246:case 4810:case 6968:case 2756:return f+e+d+e+u+e+e;case 5936:switch(O(e,t+11)){case 114:return f+e+u+E(e,/[svh]\w+-[tblr]{2}/,`tb`)+e;case 108:return f+e+u+E(e,/[svh]\w+-[tblr]{2}/,`tb-rl`)+e;case 45:return f+e+u+E(e,/[svh]\w+-[tblr]{2}/,`lr`)+e}case 6828:case 4268:case 2903:return f+e+u+e+e;case 6165:return f+e+u+`flex-`+e+e;case 5187:return f+e+E(e,/(\w+).+(:[^]+)/,f+`box-$1$2`+u+`flex-$1$2`)+e;case 5443:return f+e+u+`flex-item-`+E(e,/flex-|-self/g,``)+(T(e,/flex-|baseline/)?``:u+`grid-row-`+E(e,/flex-|-self/g,``))+e;case 4675:return f+e+u+`flex-line-pack`+E(e,/align-content|flex-|-self/g,``)+e;case 5548:return f+e+u+E(e,`shrink`,`negative`)+e;case 5292:return f+e+u+E(e,`basis`,`preferred-size`)+e;case 6060:return f+`box-`+E(e,`-grow`,``)+f+e+u+E(e,`grow`,`positive`)+e;case 4554:return f+E(e,/([^-])(transform)/g,`$1`+f+`$2`)+e;case 6187:return E(E(E(e,/(zoom-|grab)/,f+`$1`),/(image-set)/,f+`$1`),e,``)+e;case 5495:case 3959:return E(e,/(image-set\([^]*)/,f+"$1$`$1");case 4968:return E(E(e,/(.+:)(flex-)?(.*)/,f+`box-pack:$3`+u+`flex-pack:$3`),/space-between/,`justify`)+f+e+e;case 4200:if(!T(e,/flex-|baseline/))return u+`grid-column-align`+k(e,t)+e;break;case 2592:case 3360:return u+E(e,`template-`,``)+e;case 4384:case 3616:return n&&n.some(function(e,n){return t=n,T(e.props,/grid-\w+-end/)})?~D(e+(n=n[t].value),`span`,0)?e:u+E(e,`-start`,``)+e+u+`grid-row-span:`+(~D(n,`span`,0)?T(n,/\d+/):+T(n,/\d+/)-T(e,/\d+/))+`;`:u+E(e,`-start`,``)+e;case 4896:case 4128:return n&&n.some(function(e){return T(e.props,/grid-\w+-start/)})?e:u+E(E(e,`-end`,`-span`),`span `,``)+e;case 4095:case 3583:case 4068:case 2532:return E(e,/(.+)-inline(.+)/,f+`$1$2`)+e;case 8116:case 7059:case 5753:case 5535:case 5445:case 5701:case 4933:case 4677:case 5533:case 5789:case 5021:case 4765:if(A(e)-1-t>6)switch(O(e,t+1)){case 109:if(O(e,t+4)!==45)break;case 102:return E(e,/(.+:)(.+)-([^]+)/,`$1`+f+`$2-$3$1`+d+(O(e,t+3)==108?`$3`:`$2-$3`))+e;case 115:return~D(e,`stretch`,0)?U(E(e,`stretch`,`fill-available`),t,n)+e:e}break;case 5152:case 5920:return E(e,/(.+?):(\d+)(\s*\/\s*(span)?\s*(\d+))?(.*)/,function(t,n,r,i,a,o,s){return u+n+`:`+r+s+(i?u+n+`-span:`+(a?o:+o-r)+s:``)+e});case 4949:if(O(e,t+6)===121)return E(e,`:`,`:`+f)+e;break;case 6444:switch(O(e,O(e,14)===45?18:11)){case 120:return E(e,/(.+:)([^;\s!]+)(;|(\s+)?!.+)?/,`$1`+f+(O(e,14)===45?`inline-`:``)+`box$3$1`+f+`$2$3$1`+u+`$2box$3`)+e;case 100:return E(e,`:`,`:`+u)+e}break;case 5719:case 2647:case 2135:case 3927:case 2391:return E(e,`scroll-`,`scroll-snap-`)+e}return e}function xe(e,t){for(var n=``,r=0;r<e.length;r++)n+=t(e[r],r,e,t)||``;return n}function Se(e,t,n,r){switch(e.type){case y:if(e.children.length)break;case g:case _:case h:return e.return=e.return||e.value;case p:return``;case v:return e.return=e.value+`{`+xe(e.children,r)+`}`;case m:if(!A(e.value=e.props.join(`,`)))return``}return A(n=xe(e.children,r))?e.return=e.value+`{`+n+`}`:``}function Ce(e){var t=j(e);return function(n,r,i,a){for(var o=``,s=0;s<t;s++)o+=e[s](n,r,i,a)||``;return o}}function we(e){return function(t){t.root||(t=t.return)&&e(t)}}function Te(e,t,n,r){if(e.length>-1&&!e.return)switch(e.type){case h:e.return=U(e.value,e.length,n);return;case v:return xe([ne(e,{value:E(e.value,`@`,`@`+f)})],r);case m:if(e.length)return N(n=e.props,function(t){switch(T(t,r=/(::plac\w+|:read-\w+)/)){case`:read-only`:case`:read-write`:re(ne(e,{props:[E(t,/:(read-\w+)/,`:`+d+`$1`)]})),re(ne(e,{props:[t]})),S(e,{props:P(n,r)});break;case`::placeholder`:re(ne(e,{props:[E(t,/:(plac\w+)/,`:`+f+`input-$1`)]})),re(ne(e,{props:[E(t,/:(plac\w+)/,`:`+d+`$1`)]})),re(ne(e,{props:[E(t,/:(plac\w+)/,u+`input-$1`)]})),re(ne(e,{props:[t]})),S(e,{props:P(n,r)})}return``})}}var Ee=l(),W=e(r());function De(e,...t){return Error(`An error occurred. See https://github.com/styled-components/styled-components/blob/main/packages/styled-components/src/utils/errors.md#${e} for more information.${t.length>0?` Args: ${t.join(`, `)}`:``}`)}var Oe=typeof process<`u`&&({}.REACT_APP_SC_ATTR||{}.SC_ATTR)||`data-styled`,ke=`active`,Ae=`data-styled-version`,je=`6.7.0`,Me=`/*!sc*/
`,Ne=typeof window<`u`&&typeof document<`u`;if(!W.createContext)throw De(19);function Pe(e){if(typeof process<`u`){let t={}[e];if(t!==void 0&&t!==``)return t!==`false`}}var Fe=!!(typeof SC_DISABLE_SPEEDY==`boolean`?SC_DISABLE_SPEEDY:Pe(`REACT_APP_SC_DISABLE_SPEEDY`)??Pe(`SC_DISABLE_SPEEDY`)??(typeof process<`u`&&!1)),Ie=`sc-keyframes-`,Le={},Re=new Map,ze=new Map,Be=1,Ve=e=>{if(Re.has(e))return Re.get(e);for(;ze.has(Be);)Be++;let t=Be++;return Re.set(e,t),ze.set(t,e),t},He=e=>ze.get(e),Ue=(e,t)=>{Be=t+1,Re.set(e,t),ze.set(t,e)},We=Object.freeze([]),Ge=Object.freeze({});function Ke(e,t,n=Ge){return e.theme!==n.theme&&e.theme||t||n.theme}var qe=/[!"#$%&'()*+,./:;<=>?@[\\\]^`{|}~-]+/g,Je=/(^-|-$)/g;function Ye(e){return e.replace(qe,`-`).replace(Je,``)}var Xe=/(a)(d)/gi,Ze=e=>String.fromCharCode(e+(e>25?39:97));function Qe(e){let t,n=``;for(t=Math.abs(e);t>52;t=t/52|0)n=Ze(t%52)+n;return(Ze(t%52)+n).replace(Xe,`$1-$2`)}var $e=5381,et=(e,t)=>{let n=t.length;for(;n;)e=33*e^t.charCodeAt(--n);return e},tt=e=>et($e,e);function nt(e){return Qe(tt(e)>>>0)}function rt(e){return e.displayName||e.name||`Component`}function it(e){return typeof e==`string`&&!0}function at(e){return it(e)?`styled.${e}`:`Styled(${rt(e)})`}var ot=Symbol.for(`react.memo`),st=Symbol.for(`react.forward_ref`),ct={contextType:!0,defaultProps:!0,displayName:!0,getDerivedStateFromError:!0,getDerivedStateFromProps:!0,propTypes:!0,type:!0},lt={name:!0,length:!0,prototype:!0,caller:!0,callee:!0,arguments:!0,arity:!0},ut={$$typeof:!0,compare:!0,defaultProps:!0,displayName:!0,propTypes:!0,type:!0},dt={[st]:{$$typeof:!0,render:!0,defaultProps:!0,displayName:!0,propTypes:!0},[ot]:ut};function ft(e){return(`type`in(t=e)&&t.type.$$typeof)===ot?ut:`$$typeof`in e?dt[e.$$typeof]:ct;var t}var pt=Object.defineProperty,mt=Object.getOwnPropertyNames,ht=Object.getOwnPropertySymbols,gt=Object.getOwnPropertyDescriptor,_t=Object.getPrototypeOf,vt=Object.prototype;function yt(e,t,n){if(typeof t!=`string`){let r=_t(t);r&&r!==vt&&yt(e,r,n);let i=mt(t).concat(ht(t)),a=ft(e),o=ft(t);for(let r=0;r<i.length;++r){let s=i[r];if(!(s in lt||n&&n[s]||o&&s in o||a&&s in a)){let n=gt(t,s);try{pt(e,s,n)}catch{}}}}return e}function bt(e){return typeof e==`function`}var xt=Symbol.for(`react.forward_ref`);function St(e){return e!=null&&(typeof e==`object`||typeof e==`function`)&&e.$$typeof===xt&&(Ct(e)||!0===e.styledComponentId)}function Ct(e){let t=e.styledComponentId;return typeof t==`string`&&t.length>0}function wt(e,t){return e&&t?e+` `+t:e||t||``}function Tt(e,t){return e.join(t||``)}function Et(e){return typeof e==`object`&&!!e&&e.constructor.name===Object.name&&!(`props`in e&&e.$$typeof)}function Dt(e,t,n=!1){if(!n&&!Et(e)&&!Array.isArray(e))return t;if(Array.isArray(t))for(let n=0;n<t.length;n++)e[n]=Dt(e[n],t[n]);else if(Et(t))for(let n in t)e[n]=Dt(e[n],t[n]);return e}function Ot(e,t){Object.defineProperty(e,"toString",{value:t})}var kt=class{constructor(e){this.groupSizes=new Uint32Array(512),this.length=512,this.tag=e,this._cGroup=0,this._cIndex=0}indexOfGroup(e){if(e===this._cGroup)return this._cIndex;let t=this._cIndex;if(e>this._cGroup)for(let n=this._cGroup;n<e;n++)t+=this.groupSizes[n];else for(let n=this._cGroup-1;n>=e;n--)t-=this.groupSizes[n];return this._cGroup=e,this._cIndex=t,t}insertRules(e,t){if(e>=this.groupSizes.length){let t=this.groupSizes,n=t.length,r=n;for(;e>=r;)if(r<<=1,r<0)throw De(16,`${e}`);this.groupSizes=new Uint32Array(r),this.groupSizes.set(t),this.length=r;for(let e=n;e<r;e++)this.groupSizes[e]=0}let n=this.indexOfGroup(e+1),r=0;for(let i=0,a=t.length;i<a;i++)this.tag.insertRule(n,t[i])&&(this.groupSizes[e]++,n++,r++);r>0&&this._cGroup>e&&(this._cIndex+=r)}clearGroup(e){if(e<this.length){let t=this.groupSizes[e],n=this.indexOfGroup(e),r=n+t;this.groupSizes[e]=0;for(let e=n;e<r;e++)this.tag.deleteRule(n);t>0&&this._cGroup>e&&(this._cIndex-=t)}}getGroup(e){let t=``;if(e>=this.length||this.groupSizes[e]===0)return t;let n=this.groupSizes[e],r=this.indexOfGroup(e),i=r+n;for(let e=r;e<i;e++)t+=this.tag.getRule(e)+Me;return t}},At=`style[${Oe}][${Ae}="${je}"]`,jt=RegExp(`^${Oe}\\.g(\\d+)\\[id="([\\w\\d-]+)"\\].*?"([^"]*)`),Mt=e=>typeof ShadowRoot<`u`&&e instanceof ShadowRoot||`host`in e&&e.nodeType===11,Nt=e=>{if(!e)return document;if(Mt(e))return e;if(`getRootNode`in e){let t=e.getRootNode();if(Mt(t))return t}return document},Pt=(e,t,n)=>{let r=n.split(`,`),i;for(let n=0,a=r.length;n<a;n++)(i=r[n])&&e.registerName(t,i)},Ft=(e,t)=>{let n=(t.textContent??``).split(Me),r=[];for(let t=0,i=n.length;t<i;t++){let i=n[t].trim();if(!i)continue;let a=i.match(jt);if(a){let t=0|parseInt(a[1],10),n=a[2];t!==0&&(Ue(n,t),Pt(e,n,a[3]),e.getTag().insertRules(t,r)),r.length=0}else r.push(i)}},It=e=>{let t=Nt(e.options.target).querySelectorAll(At);for(let n=0,r=t.length;n<r;n++){let r=t[n];r&&r.getAttribute(Oe)!==ke&&(Ft(e,r),r.parentNode&&r.parentNode.removeChild(r))}},Lt=!1;function Rt(){if(!1!==Lt)return Lt;if(typeof document<`u`){let e=document.head.querySelector(`meta[property="csp-nonce"]`);if(e)return Lt=e.nonce||e.getAttribute(`content`)||void 0;let t=document.head.querySelector(`meta[name="sc-nonce"]`);if(t)return Lt=t.getAttribute(`content`)||void 0}return Lt=typeof __webpack_nonce__<`u`?__webpack_nonce__:void 0}var zt=(e,t)=>{if(typeof document>`u`)throw De(20);let n=document.head,r=e||n,i=document.createElement(`style`),a=(e=>{let t=Array.from(e.querySelectorAll(`style[${Oe}]`));return t[t.length-1]})(r),o=a===void 0?null:a.nextSibling;i.setAttribute(Oe,ke),i.setAttribute(Ae,je);let s=t||Rt();return s&&i.setAttribute(`nonce`,s),r.insertBefore(i,o),i},Bt=class{constructor(e,t){this.element=zt(e,t),this.element.appendChild(document.createTextNode(``)),this.sheet=(e=>{if(e.sheet)return e.sheet;let t=e.getRootNode().styleSheets??document.styleSheets;for(let n=0,r=t.length;n<r;n++){let r=t[n];if(r.ownerNode===e)return r}throw De(17)})(this.element),this.length=0}insertRule(e,t){try{return this.sheet.insertRule(t,e),this.length++,!0}catch{return!1}}deleteRule(e){this.sheet.deleteRule(e),this.length--}getRule(e){let t=this.sheet.cssRules[e];return t&&t.cssText?t.cssText:``}},Vt=class{constructor(e,t){this.element=zt(e,t),this.nodes=this.element.childNodes,this.length=0}insertRule(e,t){if(e<=this.length&&e>=0){let n=document.createTextNode(t);return this.element.insertBefore(n,this.nodes[e]||null),this.length++,!0}return!1}deleteRule(e){this.element.removeChild(this.nodes[e]),this.length--}getRule(e){return e<this.length?this.nodes[e].textContent:``}},Ht=Ne,Ut={isServer:!Ne,useCSSOMInjection:!Fe},Wt=class e{static registerId(e){return Ve(e)}constructor(e=Ge,t={},n){this.options=Object.assign(Object.assign({},Ut),e),this.gs=t,this.keyframeIds=new Set,this.names=new Map(n),this.server=!!e.isServer,!this.server&&Ne&&Ht&&(Ht=!1,It(this)),Ot(this,()=>(e=>{let t=e.getTag(),{length:n}=t,r=``;for(let i=0;i<n;i++){let n=He(i);if(n===void 0)continue;let a=e.names.get(n);if(a===void 0||!a.size)continue;let o=t.getGroup(i);if(o.length===0)continue;let s=Oe+`.g`+i+`[id="`+n+`"]`,c=``;for(let e of a)e.length>0&&(c+=e+`,`);r+=o+s+`{content:"`+c+`"}/*!sc*/
`}return r})(this))}rehydrate(){!this.server&&Ne&&It(this)}reconstructWithOptions(t,n=!0){let r=new e(Object.assign(Object.assign({},this.options),t),this.gs,n&&this.names||void 0);return r.keyframeIds=new Set(this.keyframeIds),!this.server&&Ne&&t.target!==this.options.target&&Nt(this.options.target)!==Nt(t.target)&&It(r),r}allocateGSInstance(e){return this.gs[e]=(this.gs[e]||0)+1}getTag(){return this.tag||=(e=(({useCSSOMInjection:e,target:t,nonce:n})=>e?new Bt(t,n):new Vt(t,n))(this.options),new kt(e));var e}hasNameForId(e,t){var n;return(n=this.names.get(e)?.has(t))!=null&&n}registerName(e,t){Ve(e),e.startsWith(Ie)&&this.keyframeIds.add(e);let n=this.names.get(e);n?n.add(t):this.names.set(e,new Set([t]))}insertRules(e,t,n){this.registerName(e,t),this.getTag().insertRules(Ve(e),n)}clearNames(e){this.names.has(e)&&this.names.get(e).clear()}clearRules(e){this.getTag().clearGroup(Ve(e)),this.clearNames(e)}clearTag(){this.tag=void 0}},Gt=new WeakSet,Kt=new Set(`WebkitLineClamp animationIterationCount aspectRatio borderImageOutset borderImageSlice borderImageWidth columnCount columns fillOpacity flex flexGrow flexShrink floodOpacity fontSizeAdjust fontWeight gridColumn gridColumnEnd gridColumnSpan gridColumnStart gridRow gridRowEnd gridRowSpan gridRowStart hyphenateLimitChars initialLetter lineHeight maskBorderOutset maskBorderSlice maskBorderWidth mathDepth opacity order orphans scale shapeImageThreshold stopOpacity strokeDasharray strokeDashoffset strokeMiterlimit strokeOpacity strokeWidth tabSize widows zIndex zoom`.split(` `));function qt(e,t){return t==null||typeof t==`boolean`||t===``?``:typeof t!=`number`||t===0||Kt.has(e)||e.startsWith(`--`)?String(t).trim():t+`px`}var Jt=47;function Yt(e){if(e.charCodeAt(0)===45&&e.charCodeAt(1)===45)return e;let t=``;for(let n=0;n<e.length;n++){let r=e.charCodeAt(n);t+=r>=65&&r<=90?`-`+String.fromCharCode(r+32):e[n]}return t.startsWith(`ms-`)?`-`+t:t}var Xt=Symbol.for(`sc-keyframes`);function Zt(e){return typeof e==`object`&&!!e&&Xt in e}function Qt(e){return bt(e)&&!(e.prototype&&e.prototype.isReactComponent)}var $t=e=>e==null||!1===e||e===``,en=Symbol.for(`react.client.reference`);function tn(e){return e.$$typeof===en}function nn(e,t){for(let n in e){let r=e[n];e.hasOwnProperty(n)&&!$t(r)&&(Array.isArray(r)&&Gt.has(r)||bt(r)?t.push(Yt(n)+`:`,r,`;`):Et(r)?(t.push(n+` {`),nn(r,t),t.push(`}`)):t.push(Yt(n)+`: `+qt(n,r)+`;`))}}function rn(e,t,n,r,i=[]){if($t(e))return i;if(typeof e==`string`)return i.push(e),i;if(typeof e==`function`)return tn(e)?i:Ct(e)?(i.push(`.${e.styledComponentId}`),i):Qt(e)&&t?rn(e(t),t,n,r,i):(i.push(e),i);if(Array.isArray(e)){for(let a=0;a<e.length;a++)rn(e[a],t,n,r,i);return i}if(typeof e==`object`){if(tn(e))return i;if(Ct(e))return i.push(`.${e.styledComponentId}`),i;if(Zt(e))return n?(e.inject(n,r),i.push(e.getName(r))):i.push(e),i;if(Et(e))return e.toString===Object.prototype.toString?(nn(e,i),i):(i.push(e.toString()),i)}return i.push(e.toString()),i}var an=tt(je),on=class{constructor(e,t,n){this.rules=e,this.componentId=t,this.baseHash=et(an,t),this.baseStyle=n,Wt.registerId(t)}generateAndInjectStyles(e,t,n){let r=this.baseStyle?this.baseStyle.generateAndInjectStyles(e,t,n):``;{let i=``;for(let r=0;r<this.rules.length;r++){let a=this.rules[r];if(typeof a==`string`)i+=a;else if(a){if(Qt(a)){let r=a(e);typeof r==`string`?i+=r:r!=null&&!1!==r&&(i+=Tt(rn(r,e,t,n)))}else i+=Tt(rn(a,e,t,n))}}if(i){this.dynamicNameCache||=new Map;let e=n.hash?n.hash+i:i,a=this.dynamicNameCache.get(e);if(!a){if(a=Qe(et(et(this.baseHash,n.hash),i)>>>0),this.dynamicNameCache.size>=200){let e=this.dynamicNameCache.keys().next().value;e!==void 0&&this.dynamicNameCache.delete(e)}this.dynamicNameCache.set(e,a)}if(!t.hasNameForId(this.componentId,a)){let e=n(i,`.`+a,void 0,this.componentId);t.insertRules(this.componentId,a,e)}r=wt(r,a)}}return r}},sn=/&/g;function cn(e,t){let n=0;for(;--t>=0&&e.charCodeAt(t)===92;)n++;return!(1&~n)}function ln(e){let t=e.length,n=``,r=0,i=0,a=0,o=!1,s=!1;for(let c=0;c<t;c++){let l=e.charCodeAt(c);if(a!==0||o||l!==Jt||e.charCodeAt(c+1)!==42){if(o)l===42&&e.charCodeAt(c+1)===Jt&&(o=!1,c++);else if(l!==34&&l!==39||cn(e,c)){if(a===0){if(l===123)i++;else if(l===125){if(i--,i<0){s=!0;let n=c+1;for(;n<t;){let t=e.charCodeAt(n);if(t===59||t===10)break;n++}n<t&&e.charCodeAt(n)===59&&n++,i=0,c=n-1,r=n;continue}i===0&&(n+=e.substring(r,c+1),r=c+1)}else l===59&&i===0&&(n+=e.substring(r,c+1),r=c+1)}}else a===0?a=l:a===l&&(a=0)}else o=!0,c++}return s||i!==0||a!==0?(r<t&&i===0&&a===0&&(n+=e.substring(r)),n):e}function un(e,t){let n=t+` `,r=`,`+n;for(let i=0;i<e.length;i++){let a=e[i];if(a.type===`rule`){a.value=(n+a.value).replaceAll(`,`,r);let e=a.props,t=[];for(let r=0;r<e.length;r++)t[r]=n+e[r];a.props=t}Array.isArray(a.children)&&a.type!==`@keyframes`&&un(a.children,t)}return e}function dn({options:e=Ge,plugins:t=We}=Ge){let n,r,i,a=(e,t,i)=>i.startsWith(r)&&i.endsWith(r)&&i.replaceAll(r,``).length>0?`.${n}`:e,o=t.slice();o.push(e=>{e.type===`rule`&&e.value.includes(`&`)&&(i||=RegExp(`\\${r}\\b`,`g`),e.props[0]=e.props[0].replace(sn,r).replace(i,a))}),e.prefix&&o.push(Te),o.push(Se);let s=[],c=Ce(o.concat(we(e=>s.push(e)))),l=(t,a=``,o=``,l=`&`)=>{n=l,r=a,i=void 0;let u=function(e){let t=e.indexOf(`//`)!==-1,n=e.indexOf(`}`)!==-1;if(!t&&!n)return e;if(!t)return ln(e);let r=e.length,i=``,a=0,o=0,s=0,c=0,l=0,u=!1;for(;o<r;){let t=e.charCodeAt(o);if(t!==34&&t!==39||cn(e,o)){if(s===0){if(t===Jt&&o+1<r&&e.charCodeAt(o+1)===42){for(o+=2;o+1<r&&(e.charCodeAt(o)!==42||e.charCodeAt(o+1)!==Jt);)o++;o+=2}else if(t!==40){if(t!==41){if(c>0)o++;else if(t===42&&o+1<r&&e.charCodeAt(o+1)===Jt)i+=e.substring(a,o),o+=2,a=o,u=!0;else if(t===Jt&&o+1<r&&e.charCodeAt(o+1)===Jt){for(i+=e.substring(a,o);o<r&&e.charCodeAt(o)!==10;)o++;a=o,u=!0}else t===123?l++:t===125&&l--,o++}else c>0&&c--,o++}else c++,o++}else o++}else s===0?s=t:s===t&&(s=0),o++}return u?(a<r&&(i+=e.substring(a)),l===0?i:ln(i)):l===0?e:ln(e)}(t),d=ge(o||a?o+` `+a+` { `+u+` }`:u);return e.namespace&&(d=un(d,e.namespace)),s=[],xe(d,c),s},u=e,d=$e;for(let e=0;e<t.length;e++){if(!t[e].name)throw De(15);d=et(d,t[e].name)}return u!=null&&u.namespace&&(d=et(d,u.namespace)),u!=null&&u.prefix&&(d=et(d,`p`)),l.hash=d===$e?``:d.toString(),l}var fn=new Wt,pn=dn(),mn=W.createContext({shouldForwardProp:void 0,styleSheet:fn,stylis:pn,stylisPlugins:void 0});mn.Consumer;function hn(){return W.useContext(mn)}var gn=W.createContext(void 0);gn.Consumer;function _n(){let e=W.useContext(gn);if(!e)throw De(18);return e}function vn(e){let t=W.useContext(gn),n=W.useMemo(()=>function(e,t){if(!e)throw De(14);if(bt(e))return e(t);if(Array.isArray(e)||typeof e!=`object`)throw De(8);return t?Object.assign(Object.assign({},t),e):e}(e.theme,t),[e.theme,t]);return e.children?W.createElement(gn.Provider,{value:n},e.children):null}var yn={};function bn(e,t){let n=typeof e==`string`?Ye(e):`sc`;yn[n]=(yn[n]||0)+1;let r=n+`-`+nt(je+n+yn[n]);return t?t+`-`+r:r}function xn(e,t,n){let r=St(e),i=e,a=!it(e),{attrs:o=We,componentId:s=bn(t.displayName,t.parentComponentId),displayName:c=at(e)}=t,l=t.displayName&&t.componentId?Ye(t.displayName)+`-`+t.componentId:t.componentId||s,u=r&&i.attrs?i.attrs.concat(o).filter(Boolean):o,{shouldForwardProp:d}=t;if(r&&i.shouldForwardProp){let e=i.shouldForwardProp;if(t.shouldForwardProp){let n=t.shouldForwardProp;d=(t,r)=>e(t,r)&&n(t,r)}else d=e}let f=new on(n,l,r?i.componentStyle:void 0);function p(e,t){return function(e,t,n){let{attrs:r,componentStyle:i,defaultProps:a,foldedComponentIds:o,styledComponentId:s,target:c}=e,l=W.useContext(gn),u=hn(),d=e.shouldForwardProp||u.shouldForwardProp,f=Ke(t,l,a)||Ge,[p,m]=function(e,t,n){let r=Object.assign(Object.assign({},t),{className:void 0,theme:n}),i=null,a=e.length>1;for(let t=0;t<e.length;t++){let n=e[t],o=bt(n)?n(a?Object.assign({},r):r):n;for(let e in o)e===`className`?r.className=wt(r.className,o[e]):e===`style`?r.style=Object.assign(Object.assign({},r.style),o[e]):o[e]===void 0?e in r&&(r[e]!==void 0&&(i||=[]).push(e),r[e]=void 0):r[e]=o[e]}return`className`in t&&typeof t.className==`string`&&(r.className=wt(r.className,t.className)),[r,i]}(r,t,f),h=i.generateAndInjectStyles(p,u.styleSheet,u.stylis),g=p.as||c,_=it(g),v=function(e,t,n,r,i,a){let o={};for(let s in e)s[0]===`$`||s===`as`||s===`theme`&&e.theme===n||(s===`forwardedAs`?e.forwardedAs!==void 0&&(o.as=e.forwardedAs):e[s]===void 0?s===`className`||i||a!==null&&a.indexOf(s)!==-1||r&&!r(s,t)||(o[s]=void 0):r&&!r(s,t)||(o[s]=e[s]));return o}(p,g,f,d,_,m),y=wt(o,s);return h&&(y+=` `+h),p.className&&(y+=` `+p.className),v[_&&g.includes(`-`)?`class`:`className`]=y,n&&(v.ref=n),(0,W.createElement)(g,v)}(m,e,t)}p.displayName=c;let m=W.forwardRef(p);return m.attrs=u,m.componentStyle=f,m.displayName=c,m.shouldForwardProp=d,m.foldedComponentIds=r?wt(i.foldedComponentIds,i.styledComponentId):``,m.styledComponentId=l,m.target=r?i.target:e,Object.defineProperty(m,"defaultProps",{get(){return this._foldedDefaultProps},set(e){this._foldedDefaultProps=r?function(e,...t){for(let n of t)Dt(e,n,!0);return e}({},i.defaultProps,e):e}}),Ot(m,()=>`.${m.styledComponentId}`),a&&yt(m,e,{attrs:!0,componentStyle:!0,displayName:!0,foldedComponentIds:!0,shouldForwardProp:!0,styledComponentId:!0,target:!0}),m}var Sn=new Set(`a.abbr.address.area.article.aside.audio.b.bdi.bdo.blockquote.body.button.br.canvas.caption.cite.code.col.colgroup.data.datalist.dd.del.details.dfn.dialog.div.dl.dt.em.embed.fieldset.figcaption.figure.footer.form.h1.h2.h3.h4.h5.h6.header.hgroup.hr.html.i.iframe.img.input.ins.kbd.label.legend.li.main.map.mark.menu.meter.nav.object.ol.optgroup.option.output.p.picture.pre.progress.q.rp.rt.ruby.s.samp.search.section.select.slot.small.span.strong.sub.summary.sup.table.tbody.td.template.textarea.tfoot.th.thead.time.tr.u.ul.var.video.wbr.circle.clipPath.defs.ellipse.feBlend.feColorMatrix.feComponentTransfer.feComposite.feConvolveMatrix.feDiffuseLighting.feDisplacementMap.feDistantLight.feDropShadow.feFlood.feFuncA.feFuncB.feFuncG.feFuncR.feGaussianBlur.feImage.feMerge.feMergeNode.feMorphology.feOffset.fePointLight.feSpecularLighting.feSpotLight.feTile.feTurbulence.filter.foreignObject.g.image.line.linearGradient.marker.mask.path.pattern.polygon.polyline.radialGradient.rect.stop.svg.switch.symbol.text.textPath.tspan.use`.split(`.`));function Cn(e,t){let n=[e[0]];for(let r=0,i=t.length;r<i;r+=1)n.push(t[r],e[r+1]);return n}var wn=e=>(Gt.add(e),e);function G(e,...t){if(bt(e)||Et(e))return wn(rn(Cn(We,[e,...t])));let n=e;return t.length===0&&n.length===1&&typeof n[0]==`string`?rn(n):wn(rn(Cn(n,t)))}function Tn(e,t,n=Ge){if(!t)throw De(1,t);let r=(r,...i)=>e(t,n,G(r,...i));return r.attrs=r=>Tn(e,t,Object.assign(Object.assign({},n),{attrs:Array.prototype.concat(n.attrs,r).filter(Boolean)})),r.withConfig=r=>Tn(e,t,Object.assign(Object.assign({},n),r)),r}var En=e=>Tn(xn,e),K=En;Sn.forEach(e=>{K[e]=En(e)});var Dn=new WeakMap,On=class{constructor(e,t){this.rules=e,this.componentId=t,this.isStatic=function(e){for(let t=0;t<e.length;t+=1)if(bt(e[t]))return!1;return!0}(e),Wt.registerId(this.componentId)}removeStyles(e,t){(function(e,t,n){let r=Dn.get(e),i=r?.get(t);r!==void 0&&i!==void 0&&(i.delete(n),i.size===0&&r.delete(t))})(t,this.componentId,e),this.rebuildGroup(t,Dn.get(t)?.get(this.componentId))}renderStyles(e,t,n,r){let i=this.componentId;if(this.isStatic){if(n.hasNameForId(i,i+e))(function(e,t,n){return(Dn.get(e)?.get(t))?.get(n)})(n,i,e)===void 0&&this.computeRules(e,t,n,r);else{let a=this.computeRules(e,t,n,r);n.insertRules(i,a.name,a.rules)}return}let a=this.buildEntry(e,t,n,r),o=this.entriesFor(n),s=o.get(e);if(o.set(e,a),n.server&&!s)n.insertRules(i,a.name,a.rules);else{if(!n.server&&s){let e=s.rules,t=a.rules;if(e.length===t.length){let n=!0;for(let r=0;r<e.length;r++)if(e[r]!==t[r]){n=!1;break}if(n)return}}this.rebuildGroup(n,o)}}buildEntry(e,t,n,r){let i=Tt(rn(this.rules,t,n,r));return{name:this.componentId+e,rules:r(i,``)}}computeRules(e,t,n,r){let i=this.buildEntry(e,t,n,r);return this.entriesFor(n).set(e,i),i}entriesFor(e){let t=Dn.get(e);t===void 0&&(t=new Map,Dn.set(e,t));let n=t.get(this.componentId);return n===void 0&&(n=new Map,t.set(this.componentId,n)),n}rebuildGroup(e,t){if(e.clearRules(this.componentId),t!==void 0)for(let n of t.values())e.insertRules(this.componentId,n.name,n.rules)}};function kn(e,...t){let n=G(e,...t),r=`sc-global-${nt(JSON.stringify(n))}`,i=new On(n,r),a=e=>{let t=hn(),n=W.useContext(gn),a;{let e=W.useRef(null);e.current!==null&&e.current.sheet===t.styleSheet||(e.current={instance:t.styleSheet.allocateGSInstance(r),sheet:t.styleSheet}),a=e.current.instance}return t.styleSheet.server&&o(a,e,t.styleSheet,n,t.stylis),W.useLayoutEffect(()=>{t.styleSheet.server||o(a,e,t.styleSheet,n,t.stylis)},i.isStatic?[a,t.styleSheet,i]:[a,e,t.styleSheet,n,t.stylis,i]),W.useLayoutEffect(()=>()=>{t.styleSheet.server||i.removeStyles(a,t.styleSheet)},[a,t.styleSheet,i]),null};function o(e,t,n,r,o){if(i.isStatic)i.renderStyles(e,Le,n,o);else{let s=Object.assign(Object.assign({},t),{theme:Ke(t,r,a.defaultProps)});i.renderStyles(e,s,n,o)}}return W.memo(a)}var An,jn=class{constructor(e,t){this[An]=!0,this.inject=(e,t=pn)=>{let n=this.getName(t);if(!e.hasNameForId(this.id,n)){let r=t(this.rules,n,`@keyframes`);e.insertRules(this.id,n,r)}},this.name=e,this.id=Ie+e,this.rules=t,Ve(this.id),Ot(this,()=>{throw De(12,String(this.name))})}getName(e=pn){return e.hash?this.name+Qe(e.hash>>>0):this.name}};function Mn(e,...t){let n=Tt(G(e,...t));return new jn(nt(n),n)}An=Xt,`${Oe}`,`${Oe}`,`${Oe}`;var q=[{id:`tier01`,name:`Kilobytes`,symbol:`KB`,baseCost:1e3,costResourceId:`base`,producesResourceId:`bytes`,baseTickSpeedSeconds:1},{id:`tier02`,name:`Megabytes`,symbol:`MB`,baseCost:1e6,costResourceId:`base`,producesResourceId:`tier01`,baseTickSpeedSeconds:2},{id:`tier03`,name:`Gigabytes`,symbol:`GB`,baseCost:1e9,costResourceId:`base`,producesResourceId:`tier02`,baseTickSpeedSeconds:3},{id:`tier04`,name:`Terabytes`,symbol:`TB`,baseCost:1e12,costResourceId:`base`,producesResourceId:`tier03`,baseTickSpeedSeconds:4},{id:`tier05`,name:`Petabytes`,symbol:`PB`,baseCost:1e15,costResourceId:`base`,producesResourceId:`tier04`,baseTickSpeedSeconds:5},{id:`tier06`,name:`Exabytes`,symbol:`EB`,baseCost:1e18,costResourceId:`base`,producesResourceId:`tier05`,baseTickSpeedSeconds:6},{id:`tier07`,name:`Zettabytes`,symbol:`ZB`,baseCost:1e21,costResourceId:`base`,producesResourceId:`tier06`,baseTickSpeedSeconds:7},{id:`tier08`,name:`Yottabytes`,symbol:`YB`,baseCost:1e24,costResourceId:`base`,producesResourceId:`tier07`,baseTickSpeedSeconds:8},{id:`tier09`,name:`Ronnabytes`,symbol:`RB`,baseCost:1e27,costResourceId:`base`,producesResourceId:`tier08`,baseTickSpeedSeconds:9},{id:`tier10`,name:`Quettabytes`,symbol:`QB`,baseCost:1e30,costResourceId:`base`,producesResourceId:`tier09`,baseTickSpeedSeconds:10}],Nn=Object.assign(Object.create(null),Object.fromEntries(q.map(e=>[e.id,e]))),Pn=Object.assign(Object.create(null),Object.fromEntries(q.map((e,t)=>[e.id,t]))),Fn=Object.fromEntries(q.map(e=>[e.id,e.symbol])),In=Object.fromEntries(q.map(e=>[e.id,e.baseTickSpeedSeconds])),Ln=`bytes`,Rn=e=>e===`bytes`?`B`:Fn[e]||`b`,zn=e=>In[e]??1,Bn=`base`,Vn=1e100,Hn=Vn*8,Un=10**120*8,Wn=(e,t,n,r,i,a,o={})=>({id:t,layer:`F`,target:`${n===`tierTickspeed`?`⚙ `:``}${q[e].name}`,codename:r,automation:{kind:n,key:q[e].id},effect:i,rule:a,goal:Hn,levers:o}),Gn=[Wn(0,`F1`,`tierAutobuyer`,`Half Duplex`,`halfDuplex`,`Kilobytes produce at half speed.`,{clockSpeedPower:.85}),Wn(1,`F2`,`tierAutobuyer`,`Write Lock`,`writeLock`,`Buying Megabytes pauses production briefly.`,{scaleUpPower:.9}),Wn(2,`F3`,`tierAutobuyer`,`Cascade Delete`,`cascadeDelete`,`Buying Gigabytes resets lower tiers' owned counts.`,{costMultiplier:3}),Wn(3,`F4`,`tierAutobuyer`,`Premium Tier`,`premiumTier`,`Terabytes cost ×1000.`,{clockSpeedPower:.85}),Wn(4,`F5`,`tierAutobuyer`,`Hard Refresh`,`hardRefresh`,`Petabytes owned resets every 10s.`),Wn(5,`F6`,`tierAutobuyer`,`Address Space`,`addressSpace`,`Exabytes is the top tier.`,{scaleUpPower:2,clockSpeedPower:1.5}),Wn(6,`F7`,`tierAutobuyer`,`Single Instance`,`singleInstance`,`Scale Up never doubles Zettabytes.`,{costMultiplier:3}),Wn(7,`F8`,`tierAutobuyer`,`Memory Leak`,`memoryLeak`,`Yottabytes lose 1% owned per second.`),Wn(8,`F9`,`tierAutobuyer`,`Bit Rot`,`bitRot`,`Corruption grows exponentially; if it passes your Bits, the cycle restarts.`,{scaleUpPower:.85}),Wn(9,`F10`,`tierAutobuyer`,`Flat Rate`,`flatRate`,`Quettabytes get no level multiplier.`),Wn(0,`F11`,`tierTickspeed`,`Clock Gated`,`clockGated`,`Kilobytes tickspeed disabled.`,{clockSpeedPower:.4}),Wn(1,`F12`,`tierTickspeed`,`Half Step`,`halfStep`,`Megabytes tickspeed gives 5% per level, not 10%.`,{scaleUpPower:.75}),Wn(2,`F13`,`tierTickspeed`,`Clock Skew`,`clockSkew`,`Gigabytes delivery period ×2.`,{costMultiplier:10}),Wn(3,`F14`,`tierTickspeed`,`Rate Limit`,`rateLimit`,`Terabytes tickspeed capped at +3 levels.`,{scaleUpPower:.65,costMultiplier:3}),Wn(4,`F15`,`tierTickspeed`,`Clock Drift`,`clockDrift`,`Petabytes tickspeed loses a level every 10 min.`,{clockSpeedPower:.75,costMultiplier:10}),Wn(5,`F16`,`tierTickspeed`,`Egress Fees`,`egressFees`,`Exabytes tickspeed levels cost one level more.`,{costMultiplier:20}),Wn(6,`F17`,`tierTickspeed`,`Noisy Neighbour`,`noisyNeighbour`,`Each Zettabytes tickspeed level slows other tiers 2%.`,{production:.5,clockSpeedPower:.75}),Wn(7,`F18`,`tierTickspeed`,`Daisy Chain`,`daisyChain`,`Yottabytes tickspeed capped at Zettabytes' level.`,{scaleUpPower:.6}),Wn(8,`F19`,`tierTickspeed`,`Duty Cycle`,`dutyCycle`,`Ronnabytes tickspeed alternates 30 s on, 30 s off.`,{clockSpeedPower:.25}),Wn(9,`F20`,`tierTickspeed`,`Burn Rate`,`burnRate`,`Quettabytes tickspeed spends its full requirement.`,{production:.5,scaleUpPower:.75,costMultiplier:3}),{id:`F21`,layer:`F`,target:`Accelerate`,codename:`Base Clock`,automation:{kind:`global`,key:`speedUp`},effect:`clockSpeedDisabled`,rule:`Accelerate is disabled.`,goal:Hn,levers:{costMultiplier:30}},{id:`F22`,layer:`F`,target:`Scale Up`,codename:`Scale Out`,automation:{kind:`global`,key:`scaleUp`},effect:`scaleUpNoDoubling`,rule:`Scale Up doubles nothing.`,goal:Hn},{id:`F23`,layer:`F`,target:`Restage`,codename:`Code Freeze`,automation:{kind:`global`,key:`restage`},effect:`restageDisabled`,rule:`Restage disabled.`,goal:Hn,levers:{costMultiplier:250}},{id:`F24`,layer:`F`,target:`Overclock`,codename:`Stock Cooling`,automation:{kind:`global`,key:`overclock`},effect:`overclockDisabled`,rule:`Overclock is disabled.`,goal:Hn,levers:{scaleUpPower:.5,clockSpeedPower:.5,costMultiplier:40}},{id:`F25`,layer:`F`,target:`Purge`,codename:`Scope Creep`,automation:{kind:`global`,key:`purge`},effect:`raisedGoal`,rule:`Higher Purge goal; no freeze at 1 Googol.`,goal:Un,levers:{clockSpeedPower:.5,costMultiplier:30}}],Kn=({production:e,clockSpeedPower:t,scaleUpPower:n,costMultiplier:r}={})=>[e!=null&&`Production ×${e}.`,t!=null&&`Accelerate ^${t}.`,n!=null&&`Scale Up ^${n}.`,r!=null&&`Costs ×${r}.`].filter(Boolean),qn=Gn.map(e=>{let t=[e.rule,...Kn(e.levers)];return{...e,rules:t,rule:t.join(` `)}}),Jn=.5,Yn=1e3,Xn=.01,Zn=1e3,Qn=1e6,$n=.05,er=.02,tr=Object.fromEntries(qn.map(e=>[e.id,e])),nr=new Set(qn.map(e=>e.id)),rr={enabled:!0},ir={enabled:!0},ar={enabled:!1},or={enabled:!1},sr=.4,cr=.02,lr=.1,ur=.05,dr=.01,fr=.01,pr=.02,mr=.1,hr=3600,gr=e=>Math.max(5,e),_r=[1,2,3,4,5,6,7,8,9,10],vr=Math.round((1.1+ur*_r.length)*1e6)/1e6,yr=`kibiNotKilo`,br=[{id:`firstSession`,name:`First session`,boostArea:`foundry`,reveal:null},{id:`foundry`,name:`Foundry`,boostArea:`foundry`,reveal:{kind:`storageUnlocked`}},{id:`foundrySpeed`,name:`Foundry speed`,boostArea:`foundry`,reveal:{kind:`foundrySpeedUnlocked`,min:2}},{id:`power`,name:`Power`,boostArea:`power`,reveal:{kind:`anyOf`,conditions:[{kind:`powerPageUnlocked`},{kind:`achievementEarned`,id:`powerUser`}]}},{id:`tierLadder`,name:`Tier ladder`,boostArea:`factory`,reveal:{kind:`storageUnlocked`}},{id:`earlyFactory`,name:`Early Factory`,boostArea:`factory`,reveal:{kind:`factoryUnlocked`}},{id:`levelPower`,name:`Level power`,boostArea:`factory`,reveal:{kind:`storageUnlocked`}},{id:`overclockStep`,name:`Overclock step`,boostArea:`factory`,reveal:{kind:`anyOf`,conditions:[{kind:`tierPurchased`,tierId:`tier10`},{kind:`achievementEarned`,id:`tier10Bought`}]}},{id:`firstPurge`,name:`First Purge and after`,boostArea:`purgePoints`,reveal:{kind:`googolReached`}},{id:`latePurge`,name:`Late Purge layer`,boostArea:`purgePoints`,reveal:{kind:`lifetimePurges`,min:1}},{id:`factoryChallenges`,name:`Factory Challenges`,boostArea:`factory`,completionBonusRate:0,reveal:{kind:`challengesPageUnlocked`}},{id:`reboot`,name:`Reboot`,boostArea:`kernels`,reveal:{kind:`rebootReached`}},{id:`secrets`,name:`Dark web`,boostArea:null,reveal:{kind:`secretsEarned`,min:1}}],xr=[`Kilo-what?`,`Mega bite`,`Giga-what now`,`Tera-fying`,`Peta-fied`,`Exa-ggerated`,`Zetta slow`,`Yotta be kidding me`,`Ronna-way process`,`Quetta while`],Sr=[1,3,6,8,q.length],Cr=[{arrayStepGain:.02},{arrayStepGain:.03},{lakeSpeed:.05},{lakeSpeed:.05},{syncedBitrate:!0}],wr=e=>`${Math.round(e*1e3)/10}%`,Tr=({arrayStepGain:e,lakeSpeed:t,syncedBitrate:n})=>{let r=[],i=[];return e&&(r.push(`Disk step ${wr(e)}`),i.push(`Disk steps close ${wr(e)} of the gap (was 1%)`)),t&&(r.push(`Lake speed +${wr(t)}`),i.push(`Every Data Lake +${wr(t)} of pool Bandwidth`)),n&&(r.push(`One Upgrade does both`),i.push(`Bitrate always matches Capacity`)),{shortBonus:r.join(`, `),bonus:i.join(`. `),rewardReplaces:e?`diskStep`:null,details:[e&&`Disk steps are the size steps inside a pool that have no Flush Pool upgrade yet; each closes part of its gap to 1.0.`,n&&`There is no separate Upgrade Bitrate; every Upgrade raises both.`].filter(Boolean).join(` `)||null}},Er=`buyMaxRush`,Dr=1e3,Or=[10,100,1e3].map(e=>e*8),kr=.5,Ar=1024,jr={pingDecay:{base:1,combine:`min`},pingTap:{base:5,combine:`max`},flopsRate:{base:1,combine:`add`},hyperscalerRate:{base:1,combine:`add`}},Mr=[2,4],Nr=[22,6],Pr=3e3,Fr=[{id:`helloWorld`,name:`Hello, World`,group:`firstSession`,trigger:`Ping for the first time`,short:`Ping`,shortBonus:`Byte Generator unlocked.`,condition:{kind:`counter`,key:`pings`,min:1}},{id:`itCompiles`,name:`It compiles, ship it`,group:`firstSession`,trigger:`Compile for the first time`,short:`Compile`,shortBonus:`Starts automatic bit production`,condition:{kind:`byteCreated`}},{id:`pingOfDeath`,details:`Counts every Ping you have ever made, across Purges and Reboots.`,name:`Ping of Death`,group:`firstSession`,trigger:`Ping 256 times`,short:`Ping ×256`,shortBonus:`Ping bonus lasts 2× as long`,bonus:`Ping bonus fades ${kr}%/s (was 1%/s)`,effect:{kind:`pingDecay`,value:kr},condition:{kind:`counter`,key:`pings`,min:256}},{id:`pressAnyKey`,name:`Press any key`,group:`firstSession`,trigger:`Ping ${Ar} times`,short:`Ping ×${Ar}`,shortBonus:`Each Ping +10%`,bonus:`Each Ping adds 10% bonus (was 5%)`,effect:{kind:`pingTap`,value:10},condition:{kind:`counter`,key:`pings`,min:Ar}},...Or.map((e,t)=>({id:`bitrateGain${t+1}`,name:[`Baud to the bone`,`Bit by bit`,`Full throttle`][t],group:`firstSession`,trigger:`Reach ${e/8} B Capacity`,short:`${e/8} B Capacity`,shortBonus:`Bitrate ×2`,bonus:t===2?`Bitrate ×2 (full pace)`:`Bitrate ×2`,...t===2?{details:`Full pace: Bitrate = √Capacity in B/s.`}:{},condition:{kind:`introCapacity`,minBits:e}})),{id:yr,name:`A round thousand`,group:`firstSession`,trigger:`Reach 1 KB Data Stream capacity`,short:`1 KB Capacity`,shortBonus:`Unlocks Storage Pools`,condition:{kind:`storagePoolMilestone`}},...[[`foundrySprint`,`Steady Does It`,`Apply 1× and let a Storage Pool fill`,`Fill Staging at 1×`,`1 hour`,`Apply 1× on a pool or the Data Stream and wait for an affected pool’s Staging to fill. No benchmark needed.`],[`foundrySlowWins`,`Quick Start`,`Apply a faster speed and reach 25% Staging`,`Reach 25% at a faster speed`,`10 minutes`,`After Steady Does It, apply a speed above 1× while Staging is below a quarter. Let an affected pool reach 25%.`],[`foundryHandoff`,`Local Control`,`Try a different speed in a TB+ pool`,`Use a different speed in a TB+ pool`,`1 minute`,`After Quick Start, apply a speed different from the Data Stream in a TB or larger pool. Let it reach full at 1× or 25% at a faster speed.`]].map(([e,t,n,r,i,a])=>({id:e,name:t,trigger:n,short:r,details:a,group:`foundrySpeed`,shortBonus:`Speed cooldown ${i}`,bonus:`Foundry speed cooldown: ${i}`,condition:{kind:`counter`,key:e,min:1},...e===`foundryHandoff`?{reveal:{kind:`foundrySpeedUnlocked`,min:4}}:{}})),...Sr.map((e,t)=>({id:`reclaim${t+1}`,name:[`Flush with success`,`Garbage, collected`,`Marie Kondo'd`,`Swamp drained`,`The Great Flushening`][t],group:`foundry`,trigger:e===1?`Flush a Storage pool for the first time`:t===Sr.length-1?`Flush every Storage pool at least once`:`Flush ${e} different Storage pools`,short:e===1?`Flush a pool`:t===Sr.length-1?`Flush every pool`:`Flush ${e} pools`,...Tr(Cr[t]),condition:{kind:`poolsCompacted`,min:e}})),...q.map((e,t)=>({id:`tier${String(t+1).padStart(2,`0`)}Bought`,name:xr[t],group:`tierLadder`,trigger:`Buy your first ${e.name}`,short:`Buy ${e.symbol}`,...t===0&&{shortBonus:`+0.1 per-level multiplier`,bonus:`Per-level multiplier ×${1 .toFixed(1)} → ×${1.1.toFixed(1)}`},condition:{kind:`tierPurchased`,tierId:e.id}})),{id:`quettaSpent`,details:`You must click Restage yourself; Auto Restage does not count. Afterwards Quettabytes arrive 1 every 10 s at 1 completed level, every 5 s at 10, every 3.33 s at 100.`,name:`Quetta broke`,group:`tierLadder`,trigger:`Restage while holding 0 Quettabytes`,short:`Restage at 0 QB`,reveal:{kind:`anyOf`,conditions:[{kind:`tierPurchased`,tierId:`tier10`},{kind:`achievementEarned`,id:`tier10Bought`}]},shortBonus:`QB credited without balance`,bonus:`Quettabytes credited regardless of balance`,condition:{kind:`counter`,key:`emptyRestages`,min:1}},{id:`mooresLaw`,name:`Moore's Law`,group:`earlyFactory`,trigger:`Scale Up twice within 18 seconds of play`,short:`Scale Up ×2 in 18 s`,reveal:{kind:`anyOf`,conditions:[{kind:`scaleUpRevealed`},{kind:`achievementEarned`,id:`mooresLaw`}]},condition:{kind:`counter`,key:`quickScaleUps`,min:1}},{id:`tickTock`,name:`Tick tock`,group:`earlyFactory`,trigger:`Buy your first Accelerate level`,short:`Accelerate 1`,condition:{kind:`clockSpeedLevel`,min:1}},{id:`megahertzMyth`,name:`Megahertz myth`,group:`earlyFactory`,trigger:`Reach Accelerate level 10`,short:`Accelerate 10`,shortBonus:`Accelerate starts at 10 B`,bonus:`Accelerate starts at 10 B instead of 1,000 B.`,condition:{kind:`clockSpeedLevel`,min:10}},{id:`warrantyVoid`,name:`Warranty void`,group:`earlyFactory`,trigger:`Overclock for the first time`,short:`Overclock`,reveal:{kind:`anyOf`,conditions:[{kind:`tierPurchased`,tierId:`tier10`},{kind:`achievementEarned`,id:`tier10Bought`}]},condition:{kind:`overclocked`}},{id:Er,details:`Any button on any screen works, as long as all ten clicks are on the same one. Automation does not count, and clicking a different button in between starts the count over. Buy max makes each purchase buy every affordable level.`,name:`Click fast, buy max`,group:`earlyFactory`,trigger:`Click one button 10× within 1 second`,short:`Click ×10 in 1 s`,shortBonus:`Unlocks Buy max`,bonus:`Unlocks Buy max (Firmware → Prestige)`,progressLabel:`Best`,condition:{kind:`anyOf`,conditions:[{kind:`counter`,key:`maxRapidClicks`,min:10},{kind:`legacyBuyMax`}]}},..._r.map((e,t)=>({id:`levelPower${t+1}`,name:[`High five`,`Five alive`,`Take five`,`The Fifth Element`,`Jackson 5`,`Six pack`,`Lucky seven`,`Eight is enough`,`Cloud nine`,`Perfect ten`][t],group:`levelPower`,trigger:`Complete ${gr(e)} levels on ${q[e-1].name}`,short:`${q[e-1].symbol} level ${gr(e)}`,shortBonus:`+${ur} per-level multiplier`,bonus:`Per-level multiplier +${ur} (×${vr} with all ten)`,condition:{kind:`tierLevel`,tierId:q[e-1].id,min:gr(e)+1}})),{id:`overclockStep1`,name:`Patient Overclock`,group:`overclockStep`,short:`First Overclock at 6+`,shortBonus:`Overclock step −1`,trigger:`First Overclock of a Purge at 6+ levels`,bonus:`Overclock step +4 → +3`,details:`Levels are completed last-tier levels. The Overclock step is how many more completed levels each later Overclock needs than the one before.`,condition:{kind:`counter`,key:`maxFirstOverclock`,min:6}},{id:`overclockStep2`,name:`Overclock fast`,group:`overclockStep`,short:`Purge with ≤10 Scale Ups per Overclock`,shortBonus:`Overclock step −1`,trigger:`Purge with ≤10 Scale Ups per Overclock`,bonus:`Overclock step +3 → +2`,details:`After earning Patient Overclock, reach Overclock readiness and Purge. The Scale Up counter must stay at 10 or less in each stretch, including the stretch before Purge. Each Overclock starts a new count. Scale Up Head Start counts; Accelerate is allowed.`,condition:{kind:`counter`,key:`acceleratelessOverclocks`,min:1}},{id:`overclockStep3`,name:`Beyond Googol`,group:`overclockStep`,short:`DeGoogol, Overclock at 12+`,shortBonus:`Overclock step −1`,trigger:`After DeGoogol, Overclock at 12+ levels`,bonus:`Overclock step +2 → +1`,details:`Counts only after Overclock fast. Levels are completed last-tier levels.`,condition:{kind:`counter`,key:`overflowDeepOverclock`,min:1}},{id:`powerUser`,name:`Power user`,group:`power`,trigger:`Unlock Power (find it under the Data tab)`,short:`Unlock Power`,condition:{kind:`powerPageUnlocked`}},{id:`batteriesIncluded`,name:`Batteries included`,group:`power`,trigger:`Build your first Battery`,short:`First Battery`,condition:{kind:`computeEntityBuilt`,fromIndex:1}},{id:`turboButton`,name:`Turbo button`,group:`power`,trigger:`Activate your first Turbo Boost`,short:`First Turbo`,condition:{kind:`counter`,key:`turboBoosts`,min:1}},{id:`stackOverflow`,name:`Stack Overflow`,group:`power`,trigger:`Stack a Boost to its maximum`,short:`Max Boost stack`,condition:{kind:`counter`,key:`maxBoostStack`,min:1}},{id:`coldFusion`,name:`Cold fusion`,group:`power`,trigger:`Build your first Fusion`,short:`First Fusion`,condition:{kind:`computeEntityBuilt`,fromIndex:9}},{id:`justGoogolIt`,name:`Just Googol it`,group:`firstPurge`,trigger:`Reach 1 Googol Bytes`,short:`1 Googol Bytes`,reveal:{kind:`storageUnlocked`},condition:{kind:`googolReached`}},{id:`remindMeLater`,name:`Remind me later`,group:`secrets`,secret:!0,trigger:`Leave a Purge pending for over 1 hour of play`,short:`Purge pending >1 h`,shortBonus:`A snooze button for your snooze button`,condition:{kind:`purgeWait`}},{id:`nap`,name:`Nap`,group:`firstPurge`,trigger:`Stay away for 4 hours in one go`,short:`4 h away`,progressLabel:`Best (h)`,condition:{kind:`counter`,key:`longestSleepHours`,min:4}},{id:`siesta`,name:`Siesta`,group:`firstPurge`,trigger:`Stay away for 8 hours in one go`,short:`8 h away`,progressLabel:`Best (h)`,condition:{kind:`counter`,key:`longestSleepHours`,min:8}},{id:`sweetDreams`,name:`Sweet Dreams`,group:`firstPurge`,trigger:`Stay away for 16 hours in one go`,short:`16 h away`,progressLabel:`Best (h)`,condition:{kind:`counter`,key:`longestSleepHours`,min:16}},{id:`hibernate`,name:`Hibernate`,group:`firstPurge`,trigger:`Stay away for 24 hours in one go`,short:`24 h away`,progressLabel:`Best (h)`,condition:{kind:`counter`,key:`longestSleepHours`,min:24}},{id:`startAllOver`,name:`Wait, do I start all over?`,group:`firstPurge`,trigger:`Purge for the first time`,short:`Purge`,condition:{kind:`lifetimePurges`,min:1}},{id:`tenTypes`,name:`There are 10 types of people`,group:`firstPurge`,trigger:`Purge at least 2 times`,short:`Purge ×2`,condition:{kind:`lifetimePurges`,min:2}},{id:`scriptKiddie`,name:`Script kiddie`,group:`firstPurge`,trigger:`Unlock your first autobuyer`,short:`First autobuyer`,condition:{kind:`autobuyers`,mode:`any`}},{id:`jumpTheQueue`,name:`Jump the Queue`,group:`firstPurge`,reveal:{kind:`autobuyers`,mode:`any`},short:`Start 3 tiers ahead of autobuyers`,trigger:`Start 3 tiers ahead of a lower autobuyer`,details:`Your chosen tier must have zero owned units and an unlocked autobuyer. A lower tier must own units and have an enabled autobuyer that can afford its next purchase from the same Bits balance before you buy. The current Buy mode decides whether it needs one unit or the rest of a level. Each tier counts once, across resets. Afterwards tier autobuyers prioritize tiers with zero owned units, in KB → QB order within each group.`,shortBonus:`Autobuyers start empty tiers first`,bonus:`Autobuyers fill empty tiers first`,condition:{kind:`queueJumpTiers`,min:3}},{id:`hex10`,name:`0x10`,group:`firstPurge`,trigger:`Purge at least 16 times`,short:`Purge ×16`,shortBonus:`Purge Dividend level 1, free`,bonus:`Unlocks a 10% Purge Dividend`,condition:{kind:`lifetimePurges`,min:16}},{id:`cronJob`,name:`Cron job`,group:`firstPurge`,trigger:`Unlock every tier autobuyer`,short:`All autobuyers`,condition:{kind:`autobuyers`,mode:`all`}},{id:`noHands`,name:`Look ma, no hands`,group:`secrets`,secret:!0,trigger:`Purge with no manual tier purchase`,short:`Hands-free Purge`,shortBonus:`A round of applause. No hands involved.`,condition:{kind:`counter`,key:`handsFreePurges`,min:1}},{id:`stillClicker`,name:`Oh, it's still a clicker game!`,group:`secrets`,secret:!0,trigger:`Ping while every tier autobuyer is unlocked`,short:`Ping, all automated`,shortBonus:`A mouse click, signed by the mouse`,condition:{kind:`counter`,key:`automatedPings`,min:1}},{id:`lossless`,name:`Lossless`,group:`latePurge`,trigger:`Buy your first Compression level`,short:`Compression 1`,condition:{kind:`doublePpLevel`,min:1}},{id:`middleOut`,name:`Middle-out`,group:`latePurge`,trigger:`Reach Compression level 5`,short:`Compression 5`,condition:{kind:`doublePpLevel`,min:5}},{id:`zipBomb`,name:`Zip bomb`,group:`latePurge`,trigger:`Compress until 1 power earns 1 PP`,short:`1 power per PP`,condition:{kind:`onePowerPerPp`}},{id:`howHardCanItBe`,name:`How hard can it be?`,group:`factoryChallenges`,trigger:`Enter your first challenge`,short:`Enter a challenge`,shortBonus:`No points. Still worth a star.`,condition:{kind:`challengeMilestone`,check:`entered`}},{id:`altF4`,name:`Alt+F4`,group:`factoryChallenges`,trigger:`Exit a challenge`,short:`Exit a challenge`,shortBonus:`No points. Still worth a star.`,condition:{kind:`challengeMilestone`,check:`exited`}},{id:`f1ForHelp`,name:`F1 for help`,group:`factoryChallenges`,trigger:`Complete F1`,short:`Complete F1`,condition:{kind:`challengeMilestone`,check:`completed`,id:`F1`}},{id:`f5f5f5`,name:`F5 F5 F5`,group:`factoryChallenges`,trigger:`Survive three refreshes in one F5 run`,short:`3 refreshes in F5`,condition:{kind:`challengeMilestone`,check:`runRefreshes`,min:3}},{id:`outOfMemory`,name:`Out of memory`,group:`factoryChallenges`,trigger:`Complete F8`,short:`Complete F8`,condition:{kind:`challengeMilestone`,check:`completed`,id:`F8`}},{id:`blueScreen`,name:`Blue Screen`,group:`factoryChallenges`,trigger:`Lose a cycle to Bit Rot in F9`,short:`Bit Rot restart`,shortBonus:`No points. Still worth a star.`,condition:{kind:`challengeMilestone`,check:`bitRotLoss`}},{id:`functionRow`,name:`Function row`,group:`factoryChallenges`,trigger:`Complete F1–F12`,short:`Complete F1–F12`,shortBonus:`No points. Still worth a star.`,condition:{kind:`challengeMilestone`,check:`completedRange`,from:1,to:12}},{id:`f13Exists`,name:`F13 exists, apparently`,group:`factoryChallenges`,trigger:`Complete any challenge past F12`,short:`Complete F13+`,shortBonus:`No points. Still worth a star.`,condition:{kind:`challengeMilestone`,check:`completedAbove`,number:12}},{id:`brokenPencil`,name:`Broken Pencil`,group:`factoryChallenges`,trigger:`Win a Factory challenge you have already beaten`,short:`Win a repeated Factory challenge`,shortBonus:`No points. Still worth a star.`,condition:{kind:`counter`,key:`factoryChallengeRepeatWin`,min:1}},{id:`whileTrue`,name:`while (true)`,group:`latePurge`,trigger:`Run Auto-Purge at a 1 second interval`,short:`Auto-Purge 1 s`,condition:{kind:`fastAutoPurge`}},{id:`notABug`,name:`It's not a bug, it's a feature`,group:`latePurge`,trigger:`Pass 1 Googol Bytes in Overflow mode`,short:`Googol in Overflow`,reveal:{kind:`fastAutoPurge`},condition:{kind:`overflowPastGoogol`}},{id:`bit64`,name:`64-bit upgrade`,group:`latePurge`,trigger:`Purge at least 64 times`,short:`Purge ×64`,condition:{kind:`lifetimePurges`,min:64}},{id:`devOps`,name:`DevOps`,group:`latePurge`,trigger:`Unlock every global automation`,short:`Unlock every automation`,condition:{kind:`allGlobalAutomations`}},{id:`someoneElsesComputer`,name:`The cloud is just someone else's computer`,group:`latePurge`,trigger:`Buy your first Supercloud`,short:`First Supercloud`,reveal:{kind:`computeFlopsPageUnlocked`},shortBonus:`Flops rate +10%`,bonus:`Owned Compute units accrue Flops 10% faster`,effect:{kind:`flopsRate`,value:.1},condition:{kind:`superCloudOwned`}},{id:`offAndOn`,name:`Have you tried turning it off and on again?`,group:`reboot`,trigger:`Reboot for the first time`,short:`Reboot`,shortBonus:`Hyperscaler rate +10%`,bonus:`Hyperscalers accrue Flops 10% faster`,effect:{kind:`hyperscalerRate`,value:.1},condition:{kind:`eraCount`,min:1}},{id:`rmRf`,name:`rm -rf`,group:`reboot`,trigger:`Reformat the Byte Foundry`,short:`Reformat Foundry`,condition:{kind:`counter`,key:`reformats`,min:1}},{id:`broadband`,name:`Broadband`,group:`reboot`,trigger:`Reformat the Byte Foundry 5 times`,short:`Reformat Foundry ×5`,condition:{kind:`counter`,key:`reformats`,min:5}},{id:`kernelPanic`,name:`Kernel panic`,group:`secrets`,secret:!0,trigger:`Reboot twice within an hour of play`,short:`Reboot ×2 in 1 h`,shortBonus:`A rubber duck in crisis counselling`,condition:{kind:`counter`,key:`quickReboots`,min:1}},{id:`blinkOfAnEye`,name:`Blink of an eye`,group:`secrets`,secret:!0,short:`Upgrade any autobuyer to 100 ms or less`,shortBonus:`A photo of your eyelids, from the inside`,condition:{kind:`counter`,key:`fastAutobuyerUpgrade`,min:1}},{id:`selfDestructMessage`,name:`This message will self-destruct in 5 seconds`,group:`secrets`,secret:!0,short:`Set achievement notifications to 5 seconds`,shortBonus:`A receipt that’s already ash`,condition:{kind:`counter`,key:`selfDestructMessage`,min:1}},{id:`titleDeed`,name:`Title Deed`,group:`secrets`,secret:!0,short:`Expand a title to read its description`,shortBonus:`A deed to one square pixel`,condition:{kind:`counter`,key:`titleDescriptionOpened`,min:1}},{id:`feelingWacky`,name:`Im feeling wacky`,group:`secrets`,secret:!0,short:`Jump to the first Manual search result`,shortBonus:`A search engine with no brakes`,condition:{kind:`counter`,key:`manualLuckySearch`,min:1}},{id:`bitsOrBytes`,name:`2B || ~2b?`,group:`secrets`,secret:!0,short:`Select both Buy modes`,shortBonus:`A bit part in Hamlet.`,unlockFlavor:`That’s the question.`,condition:{kind:`counter`,key:`buyModesTried`,min:3}},{id:`loremIpsum`,name:`Lorem Ipsum`,group:`secrets`,secret:!0,short:`Find the filler text in the Manual`,shortBonus:`Placeholder reward goes here`,condition:{kind:`counter`,key:`manualPlaceholderOpened`,min:1}},{id:`writeThatDown`,name:`Write that down!`,group:`secrets`,secret:!0,short:`Make a local backup of your progress`,shortBonus:`A pen with unlimited undo`,condition:{kind:`counter`,key:`manualBackupMade`,min:1}},{id:`rtfm`,name:`RTFM`,group:`secrets`,secret:!0,trigger:`Open the Manual from an achievement`,short:`Tap an achievement ⓘ`,shortBonus:`A bookmark for the page you won’t read`,condition:{kind:`counter`,key:`manualLinks`,min:1}},{id:`darkModeEnjoyer`,name:`Dark mode enjoyer`,group:`secrets`,secret:!0,trigger:`Switch the theme 10 times in one session`,short:`Switch theme 10× in a session`,shortBonus:`Sunglasses for your monitor`,condition:{kind:`counter`,key:`themeSwitches`,min:10}},{id:`notFound`,name:`404 Not Found`,group:`secrets`,secret:!0,short:`Open the onion address on the Dark Web`,shortBonus:`An onion with no forwarding address`,condition:{kind:`counter`,key:`darkWebAddressTapped`,min:1}},{id:`theCodeIsALie`,name:`The Code Is a Lie`,group:`secrets`,secret:!0,short:`Tap Cheat Codes in the Manual`,shortBonus:`A slice of cake that isn’t there`,condition:{kind:`counter`,key:`manualCheatCodesOpened`,min:1}},{id:`ctrlAltDel`,name:`Ctrl+Alt+Del`,group:`secrets`,secret:!0,short:`Open the Task Manager`,shortBonus:`One spare Ctrl key. Still no Esc.`,condition:{kind:`counter`,key:`taskManagerOpened`,min:1}},{id:`agreeToTerms`,name:`I have read and agree to the Terms`,group:`secrets`,secret:!0,trigger:`Open the Terms and return within ${Pr/1e3} s`,short:`Skim the Terms in ${Pr/1e3} s`,shortBonus:`A diploma in not reading the fine print`,condition:{kind:`counter`,key:`termsSkimmed`,min:1}},{id:`areYouSure`,name:`Are you sure? [y/N]`,group:`secrets`,secret:!0,short:`Cancel a confirmation`,shortBonus:`A trophy for almost doing something`,condition:{kind:`counter`,key:`confirmCancels`,min:1}},{id:`paymentRequired`,name:`402 Payment Required`,group:`secrets`,secret:!0,trigger:`Tap an unaffordable Buy 10 times in a session`,short:`Tap 10× on a Buy you can't afford`,shortBonus:`A coupon for one free declined payment`,condition:{kind:`counter`,key:`unaffordableTaps`,min:10}},{id:`nightOwl`,name:`Night owl`,group:`secrets`,secret:!0,trigger:`Play between ${Mr[0]} and ${Mr[1]} AM`,short:`Play at ${Mr[0]}–${Mr[1]} AM`,shortBonus:`A mug of imaginary coffee`,condition:{kind:`counter`,key:`nightOwl`,min:1}},{id:`flashbang`,name:`Flashbang`,group:`secrets`,secret:!0,trigger:`Switch to the light theme between ${Nr[0]}:00 and ${Nr[1]}:00`,short:`Go light theme at night`,shortBonus:`An apology from the colour white`,condition:{kind:`counter`,key:`flashbang`,min:1}},{id:`webCrawler`,name:`Web crawler`,group:`secrets`,secret:!0,trigger:`Visit every page in the menu in one session`,short:`Visit every page in a session`,shortBonus:`A tiny pair of shoes. You need four.`,condition:{kind:`counter`,key:`webCrawler`,min:1}},{id:`onionRouting`,name:`Onion routing`,group:`secrets`,secret:!0,trigger:`Earn 10 other secret achievements`,short:`Peel 10 secret layers`,shortBonus:`An onion that refuses to identify itself`,condition:{kind:`secretsEarned`,min:10}},{id:`upsideDownMonitor`,name:`Why is my monitor upside down?`,group:`secrets`,secret:!0,short:`Keep the Factory upside down for 10 seconds`,shortBonus:`A gravity-defying warranty.`,unlockFlavor:`Nothing wrong with the hardware. It’s the software that flipped.`,invertToast:!0,condition:{kind:`counter`,key:`factoryUpsideDown`,min:1}},{id:`pandorasBox`,name:`Pandora’s Box`,group:`secrets`,secret:!0,short:`Open your first Dark Web leak`,shortBonus:`A box with no undo button.`,unlockFlavor:`The FBI would like to know your location.`,condition:{kind:`counter`,key:`firstDarkWebLeakOpened`,min:1}},{id:`tearOne`,name:`Tear One`,group:`secrets`,secret:!0,trigger:`Open 3 different leak details in one visit`,short:`Read three discovered leaks in one visit`,shortBonus:`One tissue, end-to-end encrypted.`,unlockFlavor:`Peel back enough layers and even incognito can’t hide the tears.`,condition:{kind:`counter`,key:`darkWebLeaksRead`,min:3}},{id:`popcorn`,name:`Popcorn`,group:`reboot`,trigger:`Earn 100 Kernels in total`,short:`100 Kernels`,shortBonus:`Hyperscaler rate +10%`,bonus:`Hyperscalers accrue Flops 10% faster`,effect:{kind:`hyperscalerRate`,value:.1},condition:{kind:`kernelsEarned`,min:100}}].map(e=>({secret:!1,platformDependent:!1,progressLabel:null,details:null,trigger:null,bonus:null,rewardReplaces:null,effect:null,short:null,shortBonus:null,reveal:void 0,...e})),Ir=[{id:`ping`,name:`Ping`,members:[`helloWorld`,`pingOfDeath`,`pressAnyKey`]},{id:`bitrateGain`,name:`Bitrate gain`,members:Or.map((e,t)=>`bitrateGain${t+1}`)},{id:`poolReset`,name:`Reclamation`,members:Sr.map((e,t)=>`reclaim${t+1}`)},{id:`tierBought`,name:`First purchase`,members:q.map((e,t)=>`tier${String(t+1).padStart(2,`0`)}Bought`)},{id:`accelerate`,name:`Accelerate`,members:[`tickTock`,`megahertzMyth`]},{id:`levelPower`,name:`Level power`,members:_r.map((e,t)=>`levelPower${t+1}`)},{id:`overclockStep`,name:`Overclock step`,members:[`overclockStep1`,`overclockStep2`,`overclockStep3`]}],Lr=Object.fromEntries(Ir.flatMap(e=>e.members.map((t,n)=>[t,{...e,level:n+1}]))),Rr=Object.fromEntries(Fr.map(e=>[e.id,e])),zr=1024,Br=1e3,Vr=1e3,Hr=8*Vr**2/10,Ur=(e=1)=>({startBits:8,endBits:.8*Vr**(Math.max(1,Math.floor(Number(e)||1))+1)}),Wr=.5,Gr=.9,Kr=8*Br,qr=8e3,Jr=Hr,Yr=[{inputField:`computeCores`,outputField:`computeNodes`,autoFlagField:`autoMergeCoresIntoNode`,timerField:`computeCoresMergeRemainingSeconds`,label:`Cells→Batteries`},{inputField:`computeNodes`,outputField:`computeClusters`,autoFlagField:`autoMergeNodesIntoCluster`,timerField:`computeNodesMergeRemainingSeconds`,label:`Batteries→Packs`},{inputField:`computeClusters`,outputField:`computeNetworks`,autoFlagField:`autoMergeClustersIntoNetwork`,timerField:`computeClustersMergeRemainingSeconds`,label:`Packs→Banks`},{inputField:`computeNetworks`,outputField:`computeGrids`,autoFlagField:`autoMergeNetworksIntoGrid`,timerField:`computeNetworksMergeRemainingSeconds`,label:`Banks→Generators`},{inputField:`computeGrids`,outputField:`computeFabrics`,autoFlagField:`autoMergeGridsIntoFabric`,timerField:`computeGridsMergeRemainingSeconds`,label:`Generators→Turbines`},{inputField:`computeFabrics`,outputField:`computeClouds`,autoFlagField:`autoMergeFabricsIntoCloud`,timerField:`computeFabricsMergeRemainingSeconds`,label:`Turbines→Plants`},{inputField:`computeClouds`,outputField:`computeDatacenters`,autoFlagField:`autoMergeCloudsIntoDatacenter`,timerField:`computeCloudsMergeRemainingSeconds`,label:`Plants→Grids`},{inputField:`computeDatacenters`,outputField:`computeSupercomputers`,autoFlagField:`autoMergeDatacentersIntoSupercomputer`,timerField:`computeDatacentersMergeRemainingSeconds`,label:`Grids→Reactors`},{inputField:`computeSupercomputers`,outputField:`computeMegacomputers`,autoFlagField:`autoMergeSupercomputersIntoMegacomputer`,timerField:`computeSupercomputersMergeRemainingSeconds`,label:`Reactors→Fusions`}],Xr={burst:{multiplier:20,durationSeconds:600,poolBonusPercent:200},standard:{multiplier:5,durationSeconds:3600,poolBonusPercent:50},sustain:{multiplier:2,durationSeconds:36e3,poolBonusPercent:10}},Zr=`sustain`,Qr=[`Cell`,`Battery`,`Pack`,`Bank`,`Generator`,`Turbine`,`Plant`,`Grid`,`Reactor`,`Fusion`],$r=[`Cells`,`Batteries`,`Packs`,`Banks`,`Generators`,`Turbines`,`Plants`,`Grids`,`Reactors`,`Fusions`],ei=[`computeCores`,`computeNodes`,`computeClusters`,`computeNetworks`,`computeGrids`,`computeFabrics`,`computeClouds`,`computeDatacenters`,`computeSupercomputers`,`computeMegacomputers`],ti=[1,10,100],ni=[9,9,9],ri=1e3,ii=[ri,1e4,1e5],ai=[...ti,...ii],oi=[`KB`,`MB`,`GB`,`TB`,`PB`,`EB`,`ZB`,`YB`,`RB`,`QB`],si=10*ti.length,ci=[1,10,100,1e3],li=.5,ui=86400,di=14400,fi=14400,pi=[4,40,400,4e3,4e4],mi=2e3,hi=1024,gi=.1,_i=.01,vi=.1,yi=Math.floor(Math.log2(hi)),bi=.9,xi=.01,Si={speedUp:8,scaleUp:16,restage:32,overclock:64,purge:128},Ci={speedUp:{baseCost:8,baseSeconds:1},scaleUp:{baseCost:16,baseSeconds:64},restage:{baseCost:32,baseSeconds:128},overclock:{baseCost:32,baseSeconds:256},purge:{baseCost:64,baseSeconds:1024}},wi={baseCost:100,baseSeconds:16},Ti=.01,Ei=1e3,Di=.1,Oi=.01,ki=.01,Ai=.1,ji=1e3,Mi=1e30,Ni=1e-4,Pi=[{id:`flop01`,name:`Cores`,outputLabel:`KFlops`,symbol:`KF`,baseCostPP:1e3,boostsTierId:`tier01`},{id:`flop02`,name:`Chips`,outputLabel:`MFlops`,symbol:`MF`,baseCostPP:1e6,boostsTierId:`tier02`},{id:`flop03`,name:`Servers`,outputLabel:`GFlops`,symbol:`GF`,baseCostPP:1e9,boostsTierId:`tier03`},{id:`flop04`,name:`Racks`,outputLabel:`TFlops`,symbol:`TF`,baseCostPP:1e12,boostsTierId:`tier04`},{id:`flop05`,name:`Pods`,outputLabel:`PFlops`,symbol:`PF`,baseCostPP:1e15,boostsTierId:`tier05`},{id:`flop06`,name:`Clusters`,outputLabel:`EFlops`,symbol:`EF`,baseCostPP:1e18,boostsTierId:`tier06`},{id:`flop07`,name:`Datacenters`,outputLabel:`ZFlops`,symbol:`ZF`,baseCostPP:1e21,boostsTierId:`tier07`},{id:`flop08`,name:`Regions`,outputLabel:`YFlops`,symbol:`YF`,baseCostPP:1e24,boostsTierId:`tier08`},{id:`flop09`,name:`Clouds`,outputLabel:`RFlops`,symbol:`RF`,baseCostPP:1e27,boostsTierId:`tier09`},{id:`flop10`,name:`Superclouds`,outputLabel:`QFlops`,symbol:`QF`,baseCostPP:1e30,boostsTierId:`tier10`}],Fi=Object.assign(Object.create(null),Object.fromEntries(Pi.map(e=>[e.id,e]))),Ii=Object.assign(Object.create(null),Object.fromEntries(Pi.map((e,t)=>[e.id,t]))),Li=Vn,Ri=[0,10,60,600,3600,21600,86400],zi=[0,1.5,2,5,10,100],Bi=1e-5,Vi=[{id:`hyperscalerEfficiency`,levelField:`hyperscalerEfficiencyLevel`,costBase:1,costGrowth:10,maxLevel:10},{id:`eonAmplifier`,levelField:`eonAmplifierLevel`,costBase:10,costGrowth:10,maxLevel:9}],Hi=Object.assign(Object.create(null),Object.fromEntries(Vi.map(e=>[e.id,e]))),Ui=(...e)=>t=>t.theme.game?G(...e):null,Wi={light:{frame:14,white:20},dark:{frame:10,white:4}},Gi=Ui`
  border: ${e=>e.theme.game.frameWidth??`1.5px`} solid color-mix(in srgb, ${e=>e.theme.game.frame} 55%, ${e=>e.theme.color.border});
  border-radius: ${e=>e.theme.game.corner??e.theme.radius.lg};
  background-image: ${e=>e.theme.game.edge?`${e.theme.game.edge}, `:``}linear-gradient(
    to bottom,
    ${e=>e.theme.game.gloss?`color-mix(in srgb, ${e.theme.game.frame} ${Wi[e.theme.mode].frame}%, color-mix(in srgb, white ${Wi[e.theme.mode].white}%, transparent)), transparent 1.4rem`:`color-mix(in srgb, ${e.theme.game.frame} 9%, transparent), transparent 2.5rem`}
  );
  ${e=>e.theme.game.edge&&`background-size: 100% 2px, auto; background-repeat: no-repeat;`}
  box-shadow:
    inset 0 1px 0 ${e=>e.theme.game.bevelHigh},
    inset 0 -2px 0 ${e=>e.theme.game.bevelLow},
    0 4px 14px ${e=>e.theme.game.depth};
`,Ki=t((e=>{var t=Symbol.for(`react.transitional.element`),n=Symbol.for(`react.fragment`);function r(e,n,r){var i=null;if(r!==void 0&&(i=``+r),n.key!==void 0&&(i=``+n.key),`key`in n)for(var a in r={},n)a!==`key`&&(r[a]=n[a]);else r=n;return n=r.ref,{$$typeof:t,type:e,key:i,ref:n===void 0?null:n,props:r}}e.Fragment=n,e.jsx=r,e.jsxs=r})),qi=t(((e,t)=>{t.exports=Ki()})),J=qi(),Ji={primary:`accent`,success:`good`,prestige:`warn`,info:`info`,smart:`violet`,neutral:`textMuted`,ghost:`textMuted`,danger:`danger`,plain:`text`},Yi=({variant:e,color:t,theme:n,disabled:r})=>{let i=e&&Ji[e];return i?r?n.color.disabled:n.color[i]:t},Xi={white:`255, 255, 255`,darkgrey:`169, 169, 169`},Zi=e=>{let t=e.replace(`#`,``),n=t.length===3?t.split(``).map(e=>e+e).join(``):t,r=parseInt(n,16);return`${r>>16&255}, ${r>>8&255}, ${r&255}`},Qi=e=>e?e.startsWith(`#`)?Zi(e):Xi[e]??`255, 255, 255`:`255, 255, 255`,$i=Mn`
  0%, 100% { box-shadow: 0 0 0 0 rgba(var(--glow-rgb), 0); }
  50% { box-shadow: 0 0 8px 2px rgba(var(--glow-rgb), 0.55); }
`,ea=Mn`
  0%, 100% { box-shadow: var(--game-bevel), 0 3px 0 var(--game-ledge), 0 0 0 0 rgba(var(--glow-rgb), 0); }
  50% { box-shadow: var(--game-bevel), 0 3px 0 var(--game-ledge), 0 0 10px 2px rgba(var(--glow-rgb), 0.6); }
`,ta=Ui`
  --game-bevel: inset 0 1px 0 ${e=>e.theme.game.bevelHigh};
  --game-ledge: color-mix(in srgb, ${e=>Yi(e)??e.theme.color.borderStrong} 45%, ${e=>e.theme.game.depth});
  border-width: 2px;
  border-radius: ${e=>e.theme.game.corner??`9px`};
  background-image: ${e=>e.$progress==null&&e.$secondaryProgress==null?`linear-gradient(to bottom, ${e.theme.game.bevelHigh}, transparent 60%)`:null};
  box-shadow: var(--game-bevel), 0 3px 0 var(--game-ledge);
  animation: ${e=>e.$pulse&&!e.disabled?G`${ea} 1.8s ease-in-out infinite`:`none`};
  transition: filter 0.15s ease, transform 0.06s ease, box-shadow 0.06s ease;

  &:disabled {
    box-shadow: var(--game-bevel), 0 2px 0 var(--game-ledge);
  }

  &:active:not(:disabled) {
    transform: translateY(3px);
    box-shadow: var(--game-bevel), 0 0 0 var(--game-ledge);
  }

  @media (prefers-reduced-motion: reduce) {
    animation: none;
  }
`,na=e=>Math.min(100,Math.max(0,e??0)),ra=({disabled:e,$progress:t,$secondaryProgress:n,$progressColor:r,$secondaryProgressColor:i,theme:a})=>{if(t==null&&n==null)return null;let o=r??a.color.good,s=i??a.color.warn,c=e?`20`:`61`,l=e?`20`:`52`;return G`
    background: linear-gradient(
      to right,
      ${o}${c} 0%,
      ${o}${c} var(--fill-start, 0%),
      ${s}${l} var(--fill-start, 0%),
      ${s}${l} var(--fill-end, 0%),
      transparent var(--fill-end, 0%),
      transparent 100%
    ), ${a.color.surfaceSunken};
  `},ia=({style:e,$progress:t,$secondaryProgress:n})=>{if(t==null&&n==null)return{style:e};let r=na(t),i=na(r+(n??0));return{style:{...e,"--fill-start":`${r}%`,"--fill-end":`${i}%`}}},aa=K.button.withConfig({shouldForwardProp:e=>e!==`variant`}).attrs(ia)`
  position: relative;
  display: flex;
  align-items: center;
  justify-content: center;
  font-size: 0.95em;
  font-weight: 600;
  margin: 0;
  padding: 0.5em 0.9em;
  border-radius: 6px;
  color: ${Yi};
  border: 1.5px solid ${Yi};
  background: ${e=>e.theme.color.surfaceSunken};
  ${ra}
  cursor: ${e=>e.disabled?`not-allowed`:`pointer`};
  --glow-rgb: ${e=>Qi(Yi(e))};
  animation: ${e=>e.$pulse&&!e.disabled?G`${$i} 1.8s ease-in-out infinite`:`none`};
  transition: filter 0.15s ease, transform 0.05s ease;

  &:hover:not(:disabled) {
    filter: brightness(1.25);
  }

  &:active:not(:disabled) {
    transform: scale(0.97);
  }

  &:focus-visible {
    outline: 2px solid ${Yi};
    outline-offset: 2px;
  }

  @media (prefers-reduced-motion: reduce) {
    animation: none;
  }

  ${ta}
`,oa=K.span.attrs({"aria-hidden":!0})`
  flex: 0 0 auto;
`,sa=K.span`
  flex: 1 1 auto;
  min-width: 0;
  overflow: hidden;
  text-align: center;
  text-overflow: ellipsis;
  white-space: nowrap;
`,ca=/^[^\p{L}\p{N}$€£(\[{"'“‘…+\-−×]/u,la=({children:e})=>{let t=Array.isArray(e)?e:[e];if(!t.every(e=>typeof e==`string`||typeof e==`number`))return(0,J.jsx)(sa,{children:e});let n=t.join(``),r=n.indexOf(` `);return r===-1||!ca.test(n)?(0,J.jsx)(sa,{children:n}):(0,J.jsxs)(J.Fragment,{children:[(0,J.jsx)(oa,{children:n.slice(0,r+1)}),(0,J.jsx)(sa,{children:n.slice(r+1)})]})},ua=K.span`
  position: absolute;
  width: 1px;
  height: 1px;
  padding: 0;
  margin: -1px;
  overflow: hidden;
  clip: rect(0, 0, 0, 0);
  white-space: nowrap;
  border: 0;
`,da=`[aria-modal="true"]:not([data-guide-sheet]), [data-nav-overlay], [data-guide-blocker]`,fa=`[data-achievement-toast]`,pa=[`aria-modal`,`data-guide-sheet`,`data-nav-overlay`,`data-guide-blocker`,`data-achievement-toast`],ma=(e=!1)=>!!document.querySelector(e?da:`${da}, ${fa}`),ha=(e,{ignoreAchievementToasts:t=!1}={})=>{let[n,r]=(0,W.useState)(null);return(0,W.useLayoutEffect)(()=>{if(!e){r(null);return}let n=()=>{let e=ma(t);r(n=>n?.ignoreAchievementToasts===t&&n.blocked===e?n:{ignoreAchievementToasts:t,blocked:e})},i=new MutationObserver(n);return i.observe(document.body,{childList:!0,subtree:!0,attributeFilter:pa}),n(),()=>i.disconnect()},[e,t]),e&&(n?.ignoreAchievementToasts!==t||n.blocked)},ga=12e3,_a=K.aside`
  background: ${e=>e.theme.color.surfaceRaised};
  border: 1px solid ${e=>e.theme.color.borderStrong};
  border-radius: ${e=>e.theme.radius.lg};
  box-shadow: ${e=>e.theme.shadow.md};
  color: ${e=>e.theme.color.text};
  inline-size: min(22rem, calc(100% - 2rem));
  inset-block-end: calc(${e=>e.$bottomClearance} + ${e=>e.$reserveMeter?`3.15rem`:`0.65rem`});
  inset-inline-start: 50%;
  padding: 0.65rem 0.75rem 0.35rem;
  position: fixed;
  transform: translateX(-50%);
  z-index: 855;
  p { margin: 0; }
  small { display: block; margin-block-start: 0.15rem; color: ${e=>e.theme.color.textMuted}; }
  .actions { display: flex; flex-wrap: wrap; justify-content: space-between; column-gap: 0.5rem; }
  button {
    min-block-size: 44px; min-inline-size: 44px; padding-inline: 0.25rem; border: 0;
    background: none; color: inherit; cursor: pointer; font: inherit;
  }
  button:first-child { color: ${e=>e.theme.color.accent}; font-weight: 650; }
  button:focus-visible { outline: 2px solid ${e=>e.theme.color.accent}; outline-offset: 1px; }
`,va=e=>(document.addEventListener(`visibilitychange`,e),()=>document.removeEventListener(`visibilitychange`,e)),ya=()=>document.visibilityState!==`hidden`,ba=(e,t,n,r=!0)=>{let i=(0,W.useRef)(null),[a,o]=(0,W.useState)(null),s=n.join(`,`);return(0,W.useEffect)(()=>{if(i.current?.epoch!==e&&(i.current={epoch:e,ids:new Set(t)}),!r)return;let n=s?s.split(`,`).filter(e=>!i.current.ids.has(e)):[];if(n.length){for(let e of n)i.current.ids.add(e);o(t=>({epoch:e,ids:[...t?.epoch===e?t.ids:[],...n]}))}},[e,t,s,r]),{ids:r&&a?.epoch===e?a.ids.filter(e=>n.includes(e)):[],dismiss:()=>o(null)}},xa=({title:e,summary:t,bottomClearance:n,reserveMeter:r,onOpen:i,onDismiss:a})=>{let[o,s]=(0,W.useState)(!1),[c,l]=(0,W.useState)(!1),u=(0,W.useRef)(a);return(0,W.useEffect)(()=>{u.current=a},[a]),(0,W.useEffect)(()=>{if(o||c)return;let e=setTimeout(()=>u.current(),ga);return()=>clearTimeout(e)},[o,c]),(0,J.jsxs)(_a,{"data-notice-center":!0,"aria-label":`New Factory Challenges`,$bottomClearance:n,$reserveMeter:r,onPointerEnter:e=>{e.pointerType===`mouse`&&s(!0)},onPointerLeave:()=>s(!1),onFocus:()=>l(!0),onBlur:e=>{e.currentTarget.contains(e.relatedTarget)||l(!1)},children:[(0,J.jsxs)(`div`,{children:[(0,J.jsx)(`p`,{children:(0,J.jsx)(`strong`,{children:e})}),(0,J.jsx)(`small`,{children:t})]}),(0,J.jsxs)(`div`,{className:`actions`,children:[(0,J.jsx)(`button`,{type:`button`,onClick:i,children:`View Challenges`}),(0,J.jsx)(`button`,{type:`button`,onClick:a,children:`Dismiss`})]})]})},Sa=({ids:e,eligible:t,...n})=>{let r=(0,W.useSyncExternalStore)(va,ya,()=>!0),i=!!(t&&e.length&&r),a=ha(i),o=i&&!a,s=o?e.map(e=>tr[e]?.codename).filter(Boolean):[],c=e.length===1?`Factory Challenge unlocked`:`${e.length} Factory Challenges unlocked`,l=s.slice(0,2).join(` · `)+(s.length>2?` +${s.length-2} more`:``);return(0,J.jsxs)(J.Fragment,{children:[(0,J.jsx)(ua,{"aria-live":`polite`,"aria-atomic":`true`,role:`status`,children:o?`${c}. ${l}`:``}),o&&(0,J.jsx)(xa,{title:c,summary:l,...n},e.join(`,`))]})},Ca=Object.create(null);for(let e of Fr)e.effect&&(Ca[e.effect.kind]??=[]).push(e);var wa=(e,t)=>{let{base:n,combine:r}=jr[t];if(!rr.enabled||e?.runLevers)return n;let i=n;for(let n of Ca[t]??[])e?.achievements?.earned?.[n.id]&&(r===`add`?i+=n.effect.value:i=r===`min`?Math.min(i,n.effect.value):Math.max(i,n.effect.value));return i},Ta={scaleUp:{startCost:10,maxLevel:6},overclock:{startCost:50,maxLevel:10}},Ea=(e,t)=>{let n=Object.hasOwn(Ta,e)?Ta[e].maxLevel:0;return Number.isFinite(t)?Math.max(0,Math.min(n,Math.floor(t))):0},Da=(e,t)=>Ea(t,e?.factoryTuning?.[t]),Oa=(e,t)=>{if(!Object.hasOwn(Ta,t))return null;let n=Ta[t],r=Da(e,t);return r<n.maxLevel?n.startCost*10**r:null},ka=e=>({scaleUp:Da(e,`scaleUp`),overclock:Da(e,`overclock`)}),Aa=e=>Number.isFinite(e)&&e>=0,ja=e=>{if(Array.isArray(e.era?.recentPrestiges))return e.era.recentPrestiges.slice(0,10);let t=e.prestigeMuseum?.history;return Array.isArray(t)?t.slice(0,10).map(e=>({kind:`purge`,number:e?.purgeNumber,seconds:null})):[]},Ma=(e,t,n,r)=>[{kind:t,number:n,seconds:Aa(r)?r:null},...ja(e).slice(0,9)],Na=[`restage`,`scaleUp`,`overclock`],Pa=e=>Number.isSafeInteger(e)&&e>=0,Fa=e=>Number.isFinite(e)&&e>=0,Ia=(e,t)=>t(e)?e:null,La=e=>Math.round(e*100)/100,Ra=e=>Object.fromEntries(Na.map(t=>[t,e(t)])),za=e=>{let t=(Array.isArray(e?.runs)?e.runs:[]).filter(e=>Array.isArray(e)&&Pa(e[0])&&e[0]>0).slice(0,20).map(([e,t])=>[e,Ia(t,Fa)]);return{number:Ia(e?.number,Pa),within:Ia(e?.within,Pa),count:Math.max(t.length,Pa(e?.count)?e.count:0),runs:t,...e?.endedEarly===!0?{endedEarly:!0}:{}}},Ba=e=>({purge:Ia(e?.purge,Pa),overclocks:Ia(e?.overclocks,Pa),restages:Ia(e?.restages,Pa),since:Ra(t=>Ia(e?.since?.[t],Fa)),open:Ra(t=>e?.open?.[t]===!0&&za(e?.groups?.[t]?.[0]).runs.length>0),groups:Ra(t=>(Array.isArray(e?.groups?.[t])?e.groups[t]:[]).slice(0,10).map(za).filter(e=>e.runs.length>0))}),Va=(e,t,{clock:n,startedAt:r,run:i,number:a,within:o})=>{if(i===null)return e;let s=e.groups[t],c=Fa(r)&&n>=r?La(n-r):null,l=e.open[t]&&s.length>0?s[0]:{count:0,runs:[]},u={number:a,within:o,count:l.count+1,runs:l.runs.length<20?[...l.runs,[i,c]]:l.runs},d=e.open[t]?s.slice(1):s;return{...e,open:{...e.open,[t]:!0},groups:{...e.groups,[t]:[u,...d].slice(0,10)}}},Ha={restage:0,scaleUp:1,overclock:2,cycle:3,abandon:3},Ua={scaleUp:`within`,overclock:`number`},Wa=(e,t,{clock:n=0,purge:r=null,scaleUps:i=0,overclocked:a=!1,restaged:o=!1}={})=>{let s=e??Ba(null),c=s.purge??r,l=Ha[t]===Ha.cycle,u=a?s.overclocks:0,d=o?s.restages:0,f=!a&&i===0;t===`restage`?s=Va(s,`restage`,{clock:n,startedAt:s.since.restage,run:d===null?null:d+1,number:i+1,within:u===null?null:u+1}):t===`scaleUp`?s=Va(s,`scaleUp`,{clock:n,startedAt:s.since.scaleUp??(f?0:null),run:i+1,number:u===null?null:u+1,within:c}):t===`overclock`&&(s=Va(s,`overclock`,{clock:n,startedAt:s.since.overclock??(a?null:0),run:u===null?null:u+1,number:c,within:null}));let p=Ha[t],m=l?0:n,h=t!==`abandon`||c===null?s.groups:Ra(e=>s.groups[e].map(t=>Ua[e]&&t[Ua[e]]===c?{...t,endedEarly:!0}:t));return{...s,groups:h,purge:l?null:c,overclocks:l?0:t===`overclock`&&u!==null?u+1:u,restages:t===`restage`?d===null?null:d+1:0,since:Ra(e=>Ha[e]<=p?m:s.since[e]),open:Ra(e=>Ha[e]<p?!1:s.open[e])}},Ga=e=>(e?.runs??[]).filter(([,e])=>e!==null),Ka=e=>e.length>0?e.reduce((e,t)=>e+t,0)/e.length:null,qa=(e,t)=>e>0&&t>0?e/t:null,Ja=e=>Ka(Ga(e).map(([,e])=>e)),Ya=(e,t)=>{let n=new Map(Ga(t)),r=Ga(e).filter(([e])=>n.has(e)).map(([e,t])=>({number:e,seconds:t,earlierSeconds:n.get(e),ratio:qa(n.get(e),t)})),i=Ka(r.map(e=>e.seconds)),a=Ka(r.map(e=>e.earlierSeconds));return{runs:r,average:i,earlierAverage:a,ratio:qa(a,i)}},Xa=e=>Number.isFinite(e)&&e>0?e:0,Za=e=>Math.min(10,Math.floor(Xa(e))),Qa=(e=0)=>({level:Za(e),shortest:0,bestAward:0,bestSeconds:0,cycleSeconds:0,progress:0,pending:0}),$a=e=>{if(!e||typeof e!=`object`)return{...Qa(),cycleSeconds:null};let t=Xa(e.shortest),n=Xa(e.bestAward),r=Xa(e.bestSeconds);return{level:Za(e.level),cycleSeconds:Number.isFinite(e.cycleSeconds)&&e.cycleSeconds>=0?e.cycleSeconds:null,shortest:t&&n&&r?Math.max(.001,Math.min(t,r)):0,bestAward:t&&r?n:0,bestSeconds:t&&n?Math.max(.001,r):0,progress:Za(e.level)>0&&Number.isFinite(e.progress)&&e.progress>=0&&e.progress<1?e.progress:0,pending:Za(e.level)?Xa(e.pending):0}},eo=(e,t,n)=>{let r=$a(e);if(!Xa(t)||!Xa(n))return r;let i=Math.max(.001,n),a=t/i,o=r.bestSeconds?r.bestAward/r.bestSeconds:0,s=a>o||a===o&&t>r.bestAward;return{...r,shortest:r.shortest?Math.min(r.shortest,i):i,bestAward:s?t:r.bestAward,bestSeconds:s?i:r.bestSeconds}},to=e=>{let t=Za(e?.level);return t===0||t>=10?null:100**t},no=e=>{let t=Math.round(e),n=4*2**-52*Math.abs(e);return t-e>0&&t-e<=n?t:Math.floor(e)},ro=(e,t=e?.level)=>{let n=e?.shortest??0,r=e?.bestSeconds??0,i=Za(t)/10;return{amount:r>0?(e.bestAward??0)*(n/r)*i:0,interval:n}},io=(e,t)=>{if(!Xa(t))return e;let n=e.purge?.dividend??$a(null),r=n.cycleSeconds==null?null:n.cycleSeconds+t,{amount:i,interval:a}=ro(n);if(!n.level||!Xa(i)||!Xa(a))return r===n.cycleSeconds?e:{...e,purge:{...e.purge,dividend:{...n,cycleSeconds:r}}};let o=t/a,s=n.progress+o,c=Math.floor(s+1e-10),l=Math.max(0,s-c),u=n.pending??0,d=i*n.progress,f=Math.abs(u-d)<=2**-52*16*Math.max(d,u),p=u-d,m=c>0||f?i*l:p+i*s,h=f?i:p+i,g=c>0?no(h)+(c-1)*no(i):0;if(!Number.isFinite(g)||!Number.isFinite(m))return e;let _=Math.min(Number.MAX_VALUE,no(e.purge.points??0)+g);return{...e,purge:{...e.purge,points:_,dividend:{...n,cycleSeconds:r,progress:l,pending:m}}}},ao=(e,t=1)=>100*t**(1-2*Math.min(1,Math.max(0,e))),oo=(e,t,n,r,i=1)=>{if(!(n>0&&r>0))return null;let a=Math.max(0,e),o=Math.min(n,t);if(o<=a)return null;if(i===1)return(o-a)/r;let s=2*Math.log(i);return n/r*i**(2*a/n-1)*Math.expm1(s*((o-a)/n))/s},so=(e,t,n,r,i=1)=>{if(!(t>0&&n>0&&r>0))return 0;let a=Math.max(0,e),o=t-a;if(o<=0)return 0;if(i===1)return Math.min(o,n*r);if(r>=oo(a,t,t,n,i))return o;let s=2*Math.log(i);return Math.min(o,Math.log1p(n/t*s*i**(1-2*a/t)*r)/s*t)},Y=e=>Math.max(0,Number.isFinite(e)?e:0),co=()=>q[q.length-1].id,lo=1e-9,uo=new Intl.NumberFormat(`en-US`),fo=new Intl.NumberFormat(`en-US`,{maximumFractionDigits:0}),po=1e4,mo=1e3,ho=1+1e-12,go=e=>{let t=Math.floor(Math.log10(e)),n=e/10**t*ho;n>=10&&(n/=10,t+=1),n<1&&(n*=10,--t);let r=Math.floor(n*mo)/mo;return`${Number(r.toFixed(3))}e${t}`},X=e=>{let t=Y(e);return t<po?uo.format(t):go(t)},_o=1e-9,vo=e=>{let t=Math.floor(Math.log10(e)),n=e/10**t;return Math.abs(n-8)>_o?null:`${go(10**t)} ${Rn(Ln)}`},yo=e=>{let t=Math.floor(Y(e)),n=Rn(Bn);return t<po?`${fo.format(t)} ${n}`:vo(t)??`${go(t)} ${n}`},bo=e=>{let t=Math.floor(Y(e)),n=Rn(Ln);return t<po?`${fo.format(t)} ${n}`:`${go(t)} ${n}`},xo=8e3,So=e=>{let t=Math.floor(Y(e));if(t<xo)return yo(t);let n=Math.floor(t/8);return n<po?`${fo.format(n)} B`:`${go(n)} B`},Co=e=>!!tr[e]&&nr.has(e),wo=e=>{let t=e.challenges?.active;return t&&Co(t)?tr[t]:null},To=(e,t)=>!!e.challenges?.completed?.[t],Eo=(e,t)=>wo(e)?.effect===t,Do=(e,t)=>{let n=wo(e);return n?.effect===t?n.automation.key:null},Oo=(e,t)=>({balance:Math.max(e.balance??0,Y(t.resources?.[Bn])),clock:Math.max(e.clock??0,t.globalTickspeedMultiplier??0),owned:Object.fromEntries(q.map(n=>[n.id,Math.max(e.owned?.[n.id]??0,t.owned?.[n.id]??0)])),purchaseLevels:Object.fromEntries(q.map(n=>[n.id,Math.max(e.purchaseLevels?.[n.id]??1,t.purchaseLevels?.[n.id]??1)]))}),ko=(e,t,n)=>wo(e)?.levers?.[t]??e.runLevers?.[t]??n,Ao=(e,t)=>(Do(e,`halfDuplex`)===t?Jn:1)*ko(e,`production`,1),jo=(e,t)=>{let n=Nn[t];if(!n)return n;let r=(Do(e,`premiumTier`)===t?Yn:1)*ko(e,`costMultiplier`,1);return r===1?n:{...n,baseCost:n.baseCost*r}},Mo=e=>Eo(e,`addressSpace`)?6:q.length,Z=e=>q[Mo(e)-1],No=e=>Math.floor(Y(e.challenges?.activeSeconds)/30+1e-9)%2==0,Po=(e,t)=>{let n=e.tickspeedLevels?.[t]??1;if(!wo(e))return n;if(Do(e,`clockGated`)===t||Do(e,`dutyCycle`)===t&&!No(e))return 1;if(Do(e,`daisyChain`)===t){let r=q[(Pn[t]??1)-1];return Math.min(n,e.tickspeedLevels?.[r.id]??1)}return n},Fo=e=>wo(e)?.goal??8e100,Io=(e,t)=>qn.find(n=>n.automation.kind===e&&n.automation.key===t&&Co(n.id))??null,Lo=(e,t,n)=>{let r=Io(t,n);return!!r&&!To(e,r.id)},Ro=e=>{let t=Y(e);return t===0?1:2+(t-1)*t/2},zo=e=>{let t=e.purchaseLevels?.[co()]??1,n=Math.max(0,t-1);return 8+1*Math.floor(n/100)},Bo=(e,t)=>{let n=Pn[e?.id];if(n===void 0)return Ro(t);let r=Y(t);if(r<=2)return r+1;let i=r-2,a=Math.floor(i/10),o=i-a*10,s=10*(a*(a-1))/2+a*o;return 3+(n+1)*i+s},Vo=(e,t)=>{let n=Math.max(0,t-1);return e.baseCost*10**(Bo(e,n)-1)},Ho=(e,t,n)=>{let r=Math.max(0,Y(e)-Y(t));return Math.max(0,Math.min(Y(n),r))},Uo=e=>!!e.computeFlops?.pageUnlocked||Y(e.purge?.points??0)>=100,Wo=e=>e.computeFlops?.pageUnlocked||Y(e.purge?.points??0)<100?e:{...e,computeFlops:{...e.computeFlops,pageUnlocked:!0}},Go=(e,t,n)=>{let r=Fi[t];if(!r)return{affordable:0,totalCost:0};let i=Y(e.computeFlops?.owned?.[t]??0),a=Y(e.purge?.points??0);if(a===1/0)return{affordable:n,totalCost:0};let o=0,s=0,c=i;for(;o<n;){let e=qo(r,c);if(a<e)break;a-=e,s+=e,o++,c++}return{affordable:o,totalCost:s}},Ko=(e,t,n)=>r=>{if(t<=0)return r;let i=Wo(r),a=Y(i.computeFlops?.owned?.[e]??0);return{...i,purge:{...i.purge,points:(i.purge?.points??0)-n},computeFlops:{...i.computeFlops,owned:{...i.computeFlops.owned,[e]:a+t}}}},qo=(e,t=0)=>{let n=t+1;return Vo({baseCost:e.baseCostPP},n)},Jo=(e,t)=>{let n=Fi[t];if(!n)return!1;let r=qo(n,Y(e.computeFlops?.owned?.[t]??0));return Y(e.purge?.points??0)>=r},Yo=(e,t,n,r)=>{if(n===1/0)return{affordable:r,totalCost:0};let i=0,a=n,o=t;for(;i<r;){let t=qo(e,o);if(a>=t)a-=t,i++,o++;else break}return{affordable:i,totalCost:n-a}},Xo=(e,t=1)=>n=>{let r=Fi[e];if(!r)return n;let i=Wo(n),a=Y(i.computeFlops?.owned?.[e]??0),{affordable:o,totalCost:s}=Yo(r,a,Y(i.purge?.points??0),t);return o===0?n:{...i,purge:{...i.purge,points:i.purge.points-s},computeFlops:{...i.computeFlops,owned:{...i.computeFlops.owned,[e]:Y(a+o)}}}},Zo=e=>10**Y(e),Qo=e=>Pi.reduce((t,n,r)=>t+Y(e.computeFlops?.cumulativeBoost?.[n.boostsTierId]??0)*Zo(r),0),$o=e=>{let t=Y(e.hyperscalerCount??0);return t<=0?0:t*ts(e)},es=e=>Ni*wa(e,`flopsRate`),ts=(e,t=e.eonsUpgrades?.hyperscalerEfficiencyLevel??0)=>(Ni+Y(t)*Bi)*wa(e,`hyperscalerRate`),ns=(e,t)=>1+Y(e.computeFlops?.cumulativeBoost?.[t]??0),rs=e=>{let t=Y(e);return t===0?`0 Flops`:`${X(t)} Flops`},is=e=>t=>{if(e<=0)return Wo(t);let n=Wo(t),r=n.computeFlops?.owned??{},i=!1,a={...n.computeFlops.cumulativeBoost},o=es(n),s=$o(n)*e;return Pi.forEach(t=>{let n=Y(r[t.id]??0)*o*e+s;if(n<=0)return;let c=t.boostsTierId;a[c]=Y((a[c]??0)+n),i=!0}),i?{...n,computeFlops:{...n.computeFlops,cumulativeBoost:a}}:n},as=e=>Y(e.purge?.points??0)>=Li,os=e=>10**Y(e.eonsUpgrades?.eonAmplifierLevel??0),ss=e=>10**Y(e),cs=e=>Y(e.eons?.balance??0)>=ss(e.hyperscalerCount??0),ls=e=>{if(!cs(e))return e;let t=ss(e.hyperscalerCount??0);return{...e,eons:{...e.eons,balance:Y(e.eons.balance)-t},hyperscalerCount:Y(e.hyperscalerCount??0)+1}},us=(e,t)=>{let n=Hi[t];return n?Y(e.eonsUpgrades?.[n.levelField]??0):0},ds=(e,t)=>{let n=Hi[e];return n?n.costBase*n.costGrowth**Y(t):1/0},fs=(e,t)=>{let n=Hi[t];return!n||n.maxLevel!=null&&us(e,t)>=n.maxLevel},ps=(e,t)=>!fs(e,t)&&Y(e.eons?.balance??0)>=ds(t,us(e,t)),ms=e=>t=>{if(!ps(t,e))return t;let n=Hi[e],r=us(t,e);return{...t,eons:{...t.eons,balance:Y(t.eons.balance)-ds(e,r)},eonsUpgrades:{...t.eonsUpgrades,[n.levelField]:r+1}}},hs=e=>!e.eonsUpgrades?.autoHyperscalerUnlocked&&Y(e.eons?.balance??0)>=100,gs=e=>hs(e)?{...e,eons:{...e.eons,balance:Y(e.eons.balance)-100},eonsUpgrades:{...e.eonsUpgrades,autoHyperscalerUnlocked:!0}}:e,_s=e=>t=>{let n=!!e;return(t.eonsUpgrades?.autoHyperscalerEnabled??!0)===n?t:{...t,eonsUpgrades:{...t.eonsUpgrades,autoHyperscalerEnabled:n}}},vs=e=>{if(!e.eonsUpgrades?.autoHyperscalerUnlocked||!(e.eonsUpgrades.autoHyperscalerEnabled??!0))return e;let t=e;for(;cs(t);)t=ls(t);return t},ys=e=>1+Math.max(0,Ii[e]??-1)*1,bs=e=>{let t=Y(e.era?.count??0),n=!1,r={...e.computeFlopsAutobuyers};return Pi.forEach(e=>{(r[e.id]??null)===null&&t>=ys(e.id)&&(r[e.id]=1,n=!0)}),n?{...e,computeFlopsAutobuyers:r}:e},xs=(e,t)=>n=>!Pi.some(t=>t.id===e)||(n.computeFlopsAutobuyers?.[e]??null)===null?n:{...n,computeFlopsAutobuyersEnabled:{...n.computeFlopsAutobuyersEnabled,[e]:t}},Ss=e=>t=>{if(e<=0)return t;let n=t;return Pi.forEach(t=>{if((n.computeFlopsAutobuyers?.[t.id]??null)===null||!(n.computeFlopsAutobuyersEnabled?.[t.id]??!0))return;let r=(n.computeFlopsAutobuyerAttemptBudgets?.[t.id]??0)+e,i=Math.floor(r+lo);if(i>=1){let{affordable:e,totalCost:a}=Go(n,t.id,i);e>0&&(n=Ko(t.id,e,a)(n),r-=e)}n={...n,computeFlopsAutobuyerAttemptBudgets:{...n.computeFlopsAutobuyerAttemptBudgets,[t.id]:r}}}),n},Cs=()=>({cycleSeconds:0,refreshes:0,haltSeconds:0,leakRemainder:0}),ws=1e-9,Ts=()=>{let e=new Set([Bn]);return q.forEach(t=>{e.add(t.costResourceId),t.producesResourceId!==`bytes`&&e.add(t.producesResourceId)}),[...e]},Es=()=>({depositedUnits:0,fillBits:0,lakeTransfer:null,acquiring:!1,purchased:0,boostersUnlocked:!1,autoConvertActive:!1,capacityLevel:0,boosterAuto:!1,resetCount:0,rebuilding:!1,bandwidthSteps:0}),Ds=()=>{let e={};for(let t=1;t<=10;t+=1)e[t]=Es();return e},Os=()=>({resources:Ts().reduce((e,t)=>({...e,[t]:+(t===`base`)}),{}),owned:q.reduce((e,t)=>({...e,[t.id]:0}),{}),purchased:q.reduce((e,t)=>({...e,[t.id]:0}),{}),purchaseLevels:q.reduce((e,t)=>({...e,[t.id]:1}),{}),purchaseLevelProgress:q.reduce((e,t)=>({...e,[t.id]:0}),{}),autobuyers:q.reduce((e,t)=>({...e,[t.id]:null}),{}),autobuyersEnabled:q.reduce((e,t)=>({...e,[t.id]:!0}),{}),tickspeedLevels:q.reduce((e,t)=>({...e,[t.id]:1}),{}),autobuyerAttemptBudgets:q.reduce((e,t)=>({...e,[t.id]:0}),{}),autobuyerIntervalLevels:q.reduce((e,t)=>({...e,[t.id]:0}),{}),automationIntervalLevels:{speedUp:0,scaleUp:0,restage:0,overclock:0,purge:0},tierTickspeedIntervalLevels:q.reduce((e,t)=>({...e,[t.id]:0}),{}),automationAttemptBudgets:{speedUp:0,scaleUp:0,restage:0,overclock:0},tierTickspeedAttemptBudgets:q.reduce((e,t)=>({...e,[t.id]:0}),{}),autoOverclock:!1,autoOverclockEnabled:!0,computeAutoChargeEnabled:!0,tierTickspeedAutobuyer:q.reduce((e,t)=>({...e,[t.id]:!1}),{}),tierTickspeedAutobuyerEnabled:q.reduce((e,t)=>({...e,[t.id]:!0}),{}),tierProductionAccumulators:q.reduce((e,t)=>({...e,[t.id]:0}),{}),lastTierLevelCreditTimer:0,accelerateBoughtThisCycle:!1,overclockFastCapExceeded:!1,manualPurchaseThisCycle:!1,autoPurge:null,autoPurgeEnabled:!0,autoPurgeSettings:{targetPpExponent:0,minSeconds:0,bestMultiplier:0},globalTickspeedMultiplier:null,autoPurgeAttemptBudget:0,challenges:{active:null,activeSeconds:0,completed:{},bestSeconds:{},enteredCount:0,exitedCount:0,bitRotLosses:0,run:Cs(),pausedFactory:null},achievements:{earned:{},counters:{pings:0}},guides:{seen:{},catalog:2},daily:{runs:{},results:{},rewarded:{},rewardTiers:{},repairs:{},checkpointReceipts:{},monthlySpeedWins:0,streak:0,checkpoints:0,streakPaid:0,autoPause:{}},hackathon:{level:0,joinedWeek:null,joinedAt:null,settledAt:null,problems:{},practice:{weekId:null,used:0},results:{},run:null,lastRun:null,seenDay:null,clock:{offsetMs:0,syncedAt:null}},prestigeDoublePpLevel:0,playtimeBonusUnlocked:!1,buyMaxUnlocked:!1,sleepModeCapLevel:0,cacheWarmUnlocked:!1,autobuyerJumpStartUnlocked:!1,scaleUpHeadStartLevel:0,factoryTuning:{scaleUp:0,overclock:0},prestigeSpeedBonusUnlocked:!1,speedBonusGrandfathered:!0,activePlaySeconds:0,scaleUpCount:0,scaleUpTierCounts:Object.fromEntries(q.map(e=>[e.id,0])),scaleUpTargetTierIndex:0,overclockLastClaimCompletedLevels:null,autoScaleUp:!1,autoXpTickspeed:!1,autoXpTickspeedEnabled:!0,computeAutoBoostUnlocked:!1,autoScaleUpEnabled:!0,autoGlobalTickspeed:!1,autoGlobalTickspeedEnabled:!0,lastTierXpConsumed:0,everUnlockedTierIds:q.reduce((e,t,n)=>({...e,[t.id]:n===0}),{}),purge:{xp:0,points:0,count:0,highestMilestone:Yl(1),cycleSeconds:0,remindMeLaterWait:null,highestAward:0,dividend:Qa(),unboundedUnlocked:!1},era:{count:0},eons:{balance:0},hyperscalerCount:0,eonsUpgrades:{autoHyperscalerUnlocked:!1,autoHyperscalerEnabled:!0,eonAmplifierLevel:0,hyperscalerEfficiencyLevel:0},computeFlopsAutobuyers:Pi.reduce((e,t)=>({...e,[t.id]:null}),{}),computeFlopsAutobuyersEnabled:Pi.reduce((e,t)=>({...e,[t.id]:!0}),{}),computeFlopsAutobuyerAttemptBudgets:Pi.reduce((e,t)=>({...e,[t.id]:0}),{}),prestigeMuseum:{history:[],pinnedIds:[]},computeFlops:{pageUnlocked:!1,owned:Pi.reduce((e,t)=>({...e,[t.id]:0}),{}),cumulativeBoost:q.reduce((e,t)=>({...e,[t.id]:0}),{})},intro:{bits:0,capacity:8,foundrySpeedSelection:null,poolFoundrySpeedSelections:{},foundrySpeedSavedAtMs:null,foundrySpeedPracticeScope:null,byteCreated:!1,foundryResetCaps:null,lowerRebuild:null,mainGameUnlocked:!1,capacityUpgradeQueued:!1,capacityUpgradeProgress:0,speedUpgradeQueued:!1,speedUpgradeProgress:0,unlockedDiskSteps:1,poolExponentBonuses:{},bitrateGainLevel:0,bitsRemainder:0,byteCreditRemainder:0,disks:{},disksBuiltTotal:{},diskCache:{},diskReadCacheFlush:{},diskWriteCache:{},diskBuild:null,diskProvisionPasses:{},diskBuildQueued:!1,diskBuildQueuedByReplay:!1,poolBuffers:{},dataLakes:Ds(),poolResetRebuildingCount:0,poolFlushRecovery:null,poolResetCount:0,computeCores:0,computeCoresEverEarned:0,computeNodes:0,computeClusters:0,computeNetworks:0,computeGrids:0,computeFabrics:0,computeClouds:0,computeDatacenters:0,computeSupercomputers:0,computeMegacomputers:0,computeMergePageUnlocked:!1,chargerUnlockProgress:{},autoMergeCoresIntoNode:!1,autoMergeNodesIntoCluster:!1,autoMergeClustersIntoNetwork:!1,autoMergeNetworksIntoGrid:!1,autoMergeGridsIntoFabric:!1,autoMergeFabricsIntoCloud:!1,autoMergeCloudsIntoDatacenter:!1,autoMergeDatacentersIntoSupercomputer:!1,autoMergeSupercomputersIntoMegacomputer:!1,computeCoresMergeRemainingSeconds:0,computeNodesMergeRemainingSeconds:0,computeClustersMergeRemainingSeconds:0,computeNetworksMergeRemainingSeconds:0,computeGridsMergeRemainingSeconds:0,computeFabricsMergeRemainingSeconds:0,computeCloudsMergeRemainingSeconds:0,computeDatacentersMergeRemainingSeconds:0,computeSupercomputersMergeRemainingSeconds:0,computeChargeSeconds:{},computeDefaultBoostType:null,computeAutoBoostEnabled:!0,computeBoosts:{},dataStreamTapBonusPercent:0,poolTapBonusPercents:{}}}),ks=(e,t,n,r,i)=>Vo(e,t)*Ho(n,r,i),As=(e,t,n,r,i,a)=>{let o=Ho(n,r,a),s=Vo(e,t);return s<=0?o:Math.min(o,Math.floor(Y(i)/s))},js=e=>10**(10-Math.min(q.length-1,Math.max(0,e))),Ms=(e,t)=>js(Math.max(0,Pn[e]??-1))**Math.max(0,Y(t)-1),Ns=(e,t)=>Ms(e,t),Ps=e=>1+Math.max(0,Pn[e]??-1)*1,Fs=e=>11+Math.max(0,Pn[e]??-1)*1,Is=e=>{let t=Y(e.purge?.count??0),n=!1,r={...e.autobuyers},i={...e.tierTickspeedAutobuyer};q.forEach(e=>{(r[e.id]??null)===null&&t>=Ps(e.id)&&(r[e.id]=1,n=!0),!i[e.id]&&t>=Fs(e.id)&&(i[e.id]=!0,n=!0)});let a={};return!e.autoGlobalTickspeed&&t>=Si.speedUp&&(a.autoGlobalTickspeed=!0),!e.autoXpTickspeed&&t>=Si.restage&&(a.autoXpTickspeed=!0),!e.autoScaleUp&&t>=Si.scaleUp&&(a.autoScaleUp=!0),!e.autoOverclock&&t>=Si.overclock&&(a.autoOverclock=!0),(e.autoPurge??null)===null&&t>=Si.purge&&(a.autoPurge=1),!n&&Object.keys(a).length===0?e:{...e,...a,autobuyers:r,tierTickspeedAutobuyer:i}},Ls=(e,t=vi)=>(1+t)**Y((e??1)-1),Rs=e=>!!(e.runLevers||wo(e)),zs=e=>(Rs(e)||al(e,`megahertzMyth`)?10:Ei)*10**Y(e.globalTickspeedMultiplier),Bs=e=>zs(e)*8,Vs=e=>(e.resources?.base??0)>=Bs(e),Hs=e=>(e.resources?.base??0)>=Ei*8,Us=e=>(e.globalTickspeedMultiplier??null)===null?Rs(e)?(e.purchaseLevels?.tier01??1)>=2:Hs(e)||e.guides?.accelerateRevealed===!0||!!e.guides?.seen?.accelerate||al(e,`tickTock`)||al(e,`megahertzMyth`)||jc(e)>0||(e.era?.count??0)>0:!0,Ws=e=>e.guides?.accelerateRevealed===!0||Rs(e)||!Us(e)?e:{...e,guides:{...e.guides,accelerateRevealed:!0}},Gs=(e,t=0,n=0)=>{let r=Y(e??0);return(1+Ti*kl(t,n))**r},Ks=e=>(e.scaleUpTierCounts?.[Z(e).id]??0)>=1,qs=e=>Eu(e,Z(e).id)>0,Js=e=>(1+ki)**Y(e),Ys=e=>Math.max(1,Math.ceil(Ai*Y(e))),Xs=(e,t=!0)=>t?1+gi*Y(e):1,Zs=e=>!!e.prestigeSpeedBonusUnlocked,Qs=e=>{if(e.prestigeSpeedBonusUnlocked||Y(e.purge.points)<1)return e;let t=Wo(e);return{...t,purge:{...t.purge,points:t.purge.points-1},prestigeSpeedBonusUnlocked:!0}},$s=e=>e.playtimeBonusUnlocked?1+_i*(Y(e.activePlaySeconds??0)/3600):1,ec=e=>{if(e.playtimeBonusUnlocked||Y(e.purge.points)<100)return e;let t=Wo(e);return{...t,purge:{...t.purge,points:t.purge.points-100},playtimeBonusUnlocked:!0}},tc=e=>{if(e.cacheWarmUnlocked||Y(e.purge.points)<20)return e;let t=Wo(e);return xc({...t,purge:{...t.purge,points:t.purge.points-20},cacheWarmUnlocked:!0})},nc=e=>!!(wo(e)||e.runLevers||e.runPeaks),rc=e=>e.autobuyerJumpStartUnlocked!==!0&&!nc(e)&&Y(e.purge?.points)>=20,ic=e=>{if(!rc(e))return e;let t=Wo(e);return{...t,purge:{...t.purge,points:t.purge.points-20},autobuyerJumpStartUnlocked:!0}},ac=(e,t)=>nc(e)?0:Da(e,t),oc=(e,t)=>{let n=Oa(e,t);return n!==null&&!nc(e)&&(Y(e.purge?.count)>0||Y(e.era?.count)>0)&&Y(e.purge?.points)>=n},sc=e=>t=>{if(!oc(t,e))return t;let n=Wo(t);return{...n,purge:{...n.purge,points:n.purge.points-Oa(t,e)},factoryTuning:{...ka(t),[e]:Da(t,e)+1}}},cc=e=>2+.5*Ea(`scaleUp`,e),lc=e=>(Math.round((1+Di)*100)+Ea(`overclock`,e))/100,uc=e=>Math.min(10,Math.floor(Y(e?.scaleUpHeadStartLevel??0))),dc=e=>{let t=uc(e);return t<10?30*10**t:null},fc=e=>{let t=dc(e);return t!==null&&Y(e.purge?.points)>=t&&!nc(e)},pc=e=>{if(!fc(e))return e;let t=Wo(e);return{...t,purge:{...t.purge,points:t.purge.points-dc(e)},scaleUpHeadStartLevel:uc(e)+1}},mc=e=>{let t=uc(e);if(!t||nc(e))return e;let n=e;for(let e=0;e<t;e++)n={...n,...N1(n)};return{...n,guides:{...n.guides,scaleUpRevealed:!0}}},hc=(e,t)=>xc(t?.runLevers||t?.runPeaks?e:mc(e)),gc=e=>(e.purge?.dividend?.level??0)>=1||jc(e)>=16,_c=e=>e.runLevers||e.runPeaks||(e.purge?.dividend?.level??0)>=1||jc(e)<16?e:{...e,purge:{...e.purge,dividend:{...$a(e.purge?.dividend),level:1}}},vc=e=>{let t=to(e.purge?.dividend);return t!==null&&(e.purge?.points??0)>=t&&!nc(e)},yc=e=>{if(!vc(e))return e;let t=Wo(e),n=t.purge.dividend??$a(null);return{...t,purge:{...t.purge,points:t.purge.points-to(n),dividend:{...n,level:n.level+1}}}},bc=e=>q[Math.min(q.length,Math.max(1,Od(e)))-1],xc=e=>{if(!e.cacheWarmUnlocked||wo(e))return e;let t=bc(e).id;if((e.purchaseLevels?.[t]??1)>1)return e;let n=Math.max(0,zo(e)-(e.purchaseLevelProgress?.[t]??0));return Rc(e,{...e,resources:{...e.resources,[t]:(e.resources[t]??0)+n},owned:{...e.owned,[t]:(e.owned[t]??0)+n},purchased:{...e.purchased,[t]:Eu(e,t)+n},purchaseLevels:{...e.purchaseLevels,[t]:2},purchaseLevelProgress:{...e.purchaseLevelProgress,[t]:0}},t)},Sc=pi.length,Cc=e=>Math.min(Sc,Math.floor(Y(e?.sleepModeCapLevel??0))),wc=e=>Math.min(ui,di+fi*Cc(e)),Tc=e=>((e?.purge?.count??0)>=1||(e?.era?.count??0)>=1)&&Cc(e)<Sc,Ec=e=>pi[e]??null,Dc=e=>{let t=Cc(e),n=Ec(t);if(n===null||Y(e.purge.points)<n)return e;let r=Wo(e);return{...r,purge:{...r.purge,points:r.purge.points-n},sleepModeCapLevel:t+1}},Oc=e=>t=>({...t,activePlaySeconds:Y(t.activePlaySeconds??0)+Y(e)}),kc=(e,t)=>{let n=e.intro??{},r=!!n.byteCreated;return{...t.intro,byteCreated:r,foundrySpeedSelection:e.intro?.foundrySpeedSelection??null,poolFoundrySpeedSelections:e.intro?.poolFoundrySpeedSelections??{},foundrySpeedSavedAtMs:e.intro?.foundrySpeedSavedAtMs??null,foundrySpeedPracticeScope:e.intro?.foundrySpeedPracticeScope??null,bits:0,mainGameUnlocked:e.intro?.mainGameUnlocked??t.intro.mainGameUnlocked,poolExponentBonuses:{...e.intro?.poolExponentBonuses??{}},bitrateGainLevel:e.intro?.bitrateGainLevel,unlockedDiskSteps:Vu(n),foundryResetCaps:n1(n.foundryResetCaps,t1(n)),chargerUnlockProgress:{...e.intro?.chargerUnlockProgress??{}},autoMergeCoresIntoNode:e.intro?.autoMergeCoresIntoNode??t.intro.autoMergeCoresIntoNode,autoMergeNodesIntoCluster:e.intro?.autoMergeNodesIntoCluster??t.intro.autoMergeNodesIntoCluster,autoMergeClustersIntoNetwork:e.intro?.autoMergeClustersIntoNetwork??t.intro.autoMergeClustersIntoNetwork,autoMergeNetworksIntoGrid:e.intro?.autoMergeNetworksIntoGrid??t.intro.autoMergeNetworksIntoGrid,autoMergeGridsIntoFabric:e.intro?.autoMergeGridsIntoFabric??t.intro.autoMergeGridsIntoFabric,autoMergeFabricsIntoCloud:e.intro?.autoMergeFabricsIntoCloud??t.intro.autoMergeFabricsIntoCloud,autoMergeCloudsIntoDatacenter:e.intro?.autoMergeCloudsIntoDatacenter??t.intro.autoMergeCloudsIntoDatacenter,autoMergeDatacentersIntoSupercomputer:e.intro?.autoMergeDatacentersIntoSupercomputer??t.intro.autoMergeDatacentersIntoSupercomputer,autoMergeSupercomputersIntoMegacomputer:e.intro?.autoMergeSupercomputersIntoMegacomputer??t.intro.autoMergeSupercomputersIntoMegacomputer,computeMergePageUnlocked:e.intro?.computeMergePageUnlocked??t.intro.computeMergePageUnlocked,computeDefaultBoostType:e.intro?.computeDefaultBoostType??t.intro.computeDefaultBoostType,computeAutoBoostEnabled:e.intro?.computeAutoBoostEnabled??t.intro.computeAutoBoostEnabled}},Ac=[`computeCores`,`computeNodes`,`computeClusters`,`computeNetworks`,`computeGrids`,`computeFabrics`,`computeClouds`,`computeDatacenters`,`computeSupercomputers`,`computeMegacomputers`],jc=e=>Math.max(e.achievements?.counters?.purges??0,e.purge?.count??0),Mc=e=>!e.intro?.mainGameUnlocked||nc(e)||e.scaleUpCount>0||Ol(e)!==null||Fc(e,`scaleUp`)||Fc(e,`overclock`)||jc(e)||e.era?.count>0?!1:Vu(e.intro)>1||[e.intro.disksBuiltTotal,e.intro.foundryResetCaps?.disksBuiltTotal].some(e=>Object.values(e??{}).some(e=>e>0)),Nc=(e,t)=>t===q[0].id&&Mc(e)?10:1,Pc=e=>e===`scaleUp`||e===`overclock`||/^unlock:tier\d{2}$/.test(e)&&(Pn[e.slice(7)]??0)>0,Fc=(e,t)=>{let n=e.guides?.missionUses?.[t];return Number.isSafeInteger(n)?Math.min(10,Math.max(0,n)):0},Ic=(e,t)=>{if(!e.intro?.mainGameUnlocked||wo(e))return e;let n=Fc(e,t);return n>=10?e:{...e,guides:{...e.guides,missionUses:{...e.guides?.missionUses,[t]:n+1}}}},Lc=(e,t,n)=>{let r=Nn[n];return(Pn[n]??0)===0||Jl(e)(r)||!Jl(t)(r)?t:Ic(t,`unlock:${n}`)},Rc=(e,t,n)=>{let r=Pn[n];if(e===t||r===void 0)return t;let i=Lc(e,t,n),a=q[r+1];return a&&(e.purchaseLevels?.[n]??1)!==(t.purchaseLevels?.[n]??1)?Lc(e,i,a.id):i},zc=e=>e.guides?.scaleUpRevealed===!0||!!e.guides?.seen?.scaleUp||(e.scaleUpCount??0)>0||(e.scaleUpTargetTierIndex??0)>0||jc(e)>0||(e.era?.count??0)>0||(e.purchaseLevels?.tier01??1)>2||q.some((t,n)=>n>0&&e.everUnlockedTierIds?.[t.id]===!0),Bc=(e,t)=>t!==`tier01`||e.guides?.scaleUpRevealed===!0||(e.purchaseLevels?.tier01??1)<=2?e:{...e,guides:{...e.guides,scaleUpRevealed:!0}},Vc=(e,t,n=1,r=`add`)=>{if(!rr.enabled)return e;let i=e.achievements??Os().achievements,a=i.counters?.[t]??0,o=r===`max`?Math.max(a,n):r===`set`?n:a+n;return o===a&&i.counters?.[t]!==void 0?e:sl({...e,achievements:{...i,counters:{...i.counters,[t]:o}}})},Hc=e=>e.achievements?.counters?.queueJumpTierMask??0,Uc=e=>{let t=Hc(e);return q.filter((e,n)=>t&1<<n).length},Wc=e=>q.every(t=>(e.autobuyers?.[t.id]??null)!==null),Gc=e=>Kc(e.intro),Kc=e=>{let t=0;for(let n=1;n<=10;n+=1)Number(e?.poolExponentBonuses?.[n])>=1&&(t+=1);return t},qc=e=>{let t=Kc(e);return Sr.filter(e=>t>=e).length},Jc=(e,t)=>{let n=Cr.slice(0,qc(e)).filter(e=>e.arrayStepGain);return n.length?n.at(-1).arrayStepGain:t},Yc=e=>ir.enabled&&((e.purge?.count??0)>=1||(e.era?.count??0)>=1),Xc=e=>Number(String(e).slice(1)),Zc=(e,t)=>{let n=e.challenges??{},r=Object.keys(n.completed??{}).filter(e=>n.completed[e]);switch(t.check){case`entered`:return(n.enteredCount??0)>=1;case`exited`:return(n.exitedCount??0)>=1;case`completed`:return!!n.completed?.[t.id];case`completedRange`:return Array.from({length:t.to-t.from+1},(e,n)=>`F${t.from+n}`).every(e=>n.completed?.[e]);case`completedAbove`:return r.some(e=>e.startsWith(`F`)&&Xc(e)>t.number);case`runRefreshes`:return(n.run?.refreshes??0)>=t.min;case`bitRotLoss`:return(n.bitRotLosses??0)>=1;default:return!1}},Qc=(e,t)=>{switch(t.kind){case`purgeWait`:return(e.purge?.remindMeLaterWait?.seconds??0)>hr;case`counter`:return(e.achievements?.counters?.[t.key]??0)>=t.min;case`introCapacity`:return(e.intro?.capacity??0)>=t.minBits;case`always`:return!0;case`byteCreated`:return!!e.intro?.byteCreated;case`factoryUnlocked`:return!!e.intro?.mainGameUnlocked;case`accelerateUnlocked`:return Us(e);case`challengesPageUnlocked`:return Au(e);case`dailyChallengesUnlocked`:return Yc(e);case`buyMaxUnlocked`:return ku(e);case`foundrySpeedUnlocked`:return kd(e.intro)>=t.min;case`storagePoolMilestone`:return!!e.intro?.mainGameUnlocked||If(e);case`tapeDrivesUnlocked`:return Object.keys(e.intro?.dataLakes??{}).some(t=>(Vm(e,Number(t))[1e3]??0)>0);case`storageUnlocked`:return!!e.intro?.mainGameUnlocked||Lf(e);case`scaleUpRevealed`:return zc(e);case`tierPurchased`:return(e.purchased?.[t.tierId]??0)>0||(e.purchaseLevels?.[t.tierId]??1)>1;case`clockSpeedLevel`:return(e.globalTickspeedMultiplier??0)>=t.min;case`overclocked`:return e.overclockLastClaimCompletedLevels!=null;case`tierLevel`:return(e.purchaseLevels?.[t.tierId]??1)>=t.min;case`poolsCompacted`:return Gc(e)>=t.min;case`queueJumpTiers`:return Uc(e)>=t.min;case`lifetimePurges`:return jc(e)>=t.min;case`kernelsEarned`:return Math.max(e.achievements?.counters?.kernelsEarned??0,e.eons?.balance??0)>=t.min;case`eraCount`:return(e.era?.count??0)>=t.min;case`challengeMilestone`:return Zc(e,t);case`doublePpLevel`:return(e.prestigeDoublePpLevel??0)>=t.min;case`onePowerPerPp`:return au(e.prestigeDoublePpLevel??0)<=1;case`googolReached`:return(e.resources?.base??0)>=8e100||jc(e)>0||(e.era?.count??0)>0;case`fastAutoPurge`:return(e.autoPurge??null)!==null&&V_(e,`purge`)<=1;case`overflowPastGoogol`:return(e.achievements?.counters?.overflowPurges??0)>=1||Fl(e)&&(e.resources?.base??0)>=8e100;case`superCloudOwned`:return(e.computeFlops?.owned?.flop10??0)>=1;case`computeFlopsPageUnlocked`:return Uo(e);case`rebootReached`:return(e.era?.count??0)>0||as(e);case`achievementEarned`:return al(e,t.id);case`allGlobalAutomations`:return!!(e.autoGlobalTickspeed&&e.autoXpTickspeed&&e.autoScaleUp&&e.autoOverclock)&&(e.autoPurge??null)!==null;case`secretsEarned`:return Fr.filter(t=>t.secret&&al(e,t.id)).length>=t.min;case`legacyBuyMax`:return!!e.buyMaxUnlocked;case`anyOf`:return(t.conditions??[]).some(t=>Qc(e,t));case`powerPageUnlocked`:return $h(e)||!!e.intro?.computeMergePageUnlocked||(e.intro?.computeCoresEverEarned??0)>0||Ac.some(t=>(e.intro?.[t]??0)>0);case`computeEntityBuilt`:return Ac.slice(t.fromIndex).some(t=>(e.intro?.[t]??0)>0);case`autobuyers`:{let n=q.map(t=>(e.autobuyers?.[t.id]??null)!==null);return t.mode===`all`?n.every(Boolean):n.some(Boolean)}default:return!1}},$c=(e,t)=>{if(t.min<=1)return null;switch(t.kind){case`purgeWait`:return{current:e.purge?.remindMeLaterWait?.seconds??0,target:hr};case`counter`:return t.key===`maxFirstOverclock`?null:{current:e.achievements?.counters?.[t.key]??0,target:t.min};case`kernelsEarned`:return{current:Math.max(e.achievements?.counters?.kernelsEarned??0,e.eons?.balance??0),target:t.min};case`lifetimePurges`:return{current:jc(e),target:t.min};case`anyOf`:for(let n of t.conditions??[]){let t=$c(e,n);if(t)return t}return null;case`clockSpeedLevel`:return{current:e.globalTickspeedMultiplier??0,target:t.min};case`tierLevel`:return{current:Math.max(0,(e.purchaseLevels?.[t.tierId]??1)-1),target:t.min-1};case`poolsCompacted`:return{current:Gc(e),target:t.min};case`queueJumpTiers`:return{current:Uc(e),target:t.min};case`storageUnlocked`:case`storagePoolMilestone`:{let t=e=>od(Math.max(e,8));return{current:t(e.intro?.capacity??0),target:t(Kr)}}default:return null}},el=e=>e.bonus??e.shortBonus??null,tl=e=>e.short??e.trigger,nl=e=>e.trigger??e.short,rl=e=>e.shortBonus??e.bonus??null,il=e=>e>=1?Math.max(Oi,10/(1+Math.log10(e))):1/0,al=(e,t)=>!!e.achievements?.earned?.[t],ol=(e,t)=>{if(!t||al(e,t.id))return!0;let n=Lr[t.id];if(n&&n.level>1&&!al(e,n.members[n.level-2]))return!1;let r=t.reveal===void 0?br.find(e=>e.id===t.group)?.reveal:t.reveal;return!r||Qc(e,r)},sl=e=>{if(!rr.enabled)return e;let t=Fr.filter(t=>!al(e,t.id)&&Qc(e,t.condition)),n={...e.achievements?.earned};for(let e of t)n[e.id]=!0;let r=Math.max(Number(e.intro?.bitrateGainLevel)||0,Or.filter((e,t)=>n[`bitrateGain${t+1}`]).length),i=e.intro&&Number.isFinite(e.intro.bitrateGainLevel)&&e.intro.bitrateGainLevel!==r?{...e.intro,bitrateGainLevel:r}:e.intro;return t.length===0?i===e.intro?e:{...e,intro:i}:{...e,intro:i,achievements:{counters:{pings:0},...e.achievements,earned:n}}},cl=e=>br.filter(t=>{let n=Fr.filter(e=>e.group===t.id);return n.length>0&&n.every(t=>al(e,t.id))}).map(e=>e.id),ll=.1,ul=(e,t)=>{let n=Fr.filter(e=>e.group===t&&!e.platformDependent&&!e.secret),r=n.filter(t=>al(e,t.id)).length,i=n.length>0&&r===n.length,a=br.find(e=>e.id===t)?.completionBonusRate??ll,o=Math.ceil(n.length*a);return{earned:r,bonus:i?o:0,total:n.length+o,complete:i}},dl=e=>br.reduce((t,n)=>{let{earned:r,bonus:i}=ul(e,n.id);return t+r+i},0),fl=e=>rr.enabled?Math.round((1+dr*dl(e))*1e6)/1e6:1,pl=e=>Math.round((1+fr*Math.max(0,e.daily?.streak??0)+pr*Math.max(0,e.daily?.checkpoints??0)+mr*Math.max(0,e.daily?.monthlySpeedWins??0))*1e6)/1e6,ml=e=>{for(let t=ei.length;t>=1;t--)if(fh(e,t))return t;return 0},hl=e=>t=>{let n=ei[e-1];return!n||hh(t,e)<1?t:{...t,intro:{...t.intro,[n]:(t.intro?.[n]??0)+1}}},gl=e=>t=>{let n=ei[e-1];if(!n)return t;let r=__(t),i={...t,intro:{...t.intro,[n]:(t.intro?.[n]??0)+1}},a=K1(r,e)(i);return a===i?t:a},_l=e=>{if(!as(e))return e;let t=Os(),n=os(e),r=Y(e.era?.count??0)+1,i=Y(e.activePlaySeconds??0),a=e.era?.startedAtActiveSeconds??e.achievements?.counters?.lastRebootPlaySeconds,o=r===1?0:a,s=Aa(o)&&i>=o?i-o:null,c=Fl(e);return hc(bs({...t,prestigeMuseum:e.prestigeMuseum??t.prestigeMuseum,intro:kc(e,t),autobuyers:e.autobuyers??t.autobuyers,autobuyersEnabled:e.autobuyersEnabled??t.autobuyersEnabled,autobuyerIntervalLevels:e.autobuyerIntervalLevels??t.autobuyerIntervalLevels,automationIntervalLevels:e.automationIntervalLevels??t.automationIntervalLevels,tierTickspeedIntervalLevels:e.tierTickspeedIntervalLevels??t.tierTickspeedIntervalLevels,tierTickspeedAutobuyer:e.tierTickspeedAutobuyer??t.tierTickspeedAutobuyer,tierTickspeedAutobuyerEnabled:e.tierTickspeedAutobuyerEnabled??t.tierTickspeedAutobuyerEnabled,autoPurge:e.autoPurge??t.autoPurge,autoPurgeEnabled:e.autoPurgeEnabled??t.autoPurgeEnabled,autoPurgeSettings:e.autoPurgeSettings??t.autoPurgeSettings,autoScaleUp:e.autoScaleUp??t.autoScaleUp,autoScaleUpEnabled:e.autoScaleUpEnabled??t.autoScaleUpEnabled,autoXpTickspeed:e.autoXpTickspeed??t.autoXpTickspeed,autoXpTickspeedEnabled:e.autoXpTickspeedEnabled??t.autoXpTickspeedEnabled,autoOverclock:e.autoOverclock??t.autoOverclock,autoOverclockEnabled:e.autoOverclockEnabled??t.autoOverclockEnabled,computeAutoChargeEnabled:e.computeAutoChargeEnabled??t.computeAutoChargeEnabled,computeAutoBoostUnlocked:e.computeAutoBoostUnlocked??t.computeAutoBoostUnlocked,playtimeBonusUnlocked:e.playtimeBonusUnlocked??t.playtimeBonusUnlocked,buyMaxUnlocked:e.buyMaxUnlocked??t.buyMaxUnlocked,sleepModeCapLevel:e.sleepModeCapLevel??t.sleepModeCapLevel,cacheWarmUnlocked:e.cacheWarmUnlocked??t.cacheWarmUnlocked,autobuyerJumpStartUnlocked:e.autobuyerJumpStartUnlocked===!0,scaleUpHeadStartLevel:uc(e),factoryTuning:ka(e),prestigeSpeedBonusUnlocked:e.prestigeSpeedBonusUnlocked??t.prestigeSpeedBonusUnlocked,speedBonusGrandfathered:e.speedBonusGrandfathered??t.speedBonusGrandfathered,activePlaySeconds:e.activePlaySeconds??t.activePlaySeconds,autoGlobalTickspeed:e.autoGlobalTickspeed??t.autoGlobalTickspeed,autoGlobalTickspeedEnabled:e.autoGlobalTickspeedEnabled??t.autoGlobalTickspeedEnabled,computeFlops:{pageUnlocked:!!e.computeFlops?.pageUnlocked,owned:t.computeFlops.owned,cumulativeBoost:t.computeFlops.cumulativeBoost},computeFlopsAutobuyers:e.computeFlopsAutobuyers??t.computeFlopsAutobuyers,computeFlopsAutobuyersEnabled:e.computeFlopsAutobuyersEnabled??t.computeFlopsAutobuyersEnabled,computeFlopsAutobuyerAttemptBudgets:t.computeFlopsAutobuyerAttemptBudgets,challenges:{...t.challenges,...e.challenges,active:null,activeSeconds:0,run:Cs(),pausedFactory:null},achievements:e.achievements??t.achievements,guides:Ws(e).guides??t.guides,daily:e.daily??t.daily,hackathon:e.hackathon??t.hackathon,era:{count:r,startedAtActiveSeconds:i,recentPrestiges:Ma(e,`reboot`,r,s),...e.era?.resetTrends?{resetTrends:Wa(e.era.resetTrends,`abandon`,{purge:jc(e)+1})}:{}},eons:{balance:Y(e.eons?.balance??0)+n},hyperscalerCount:Y(e.hyperscalerCount??0),eonsUpgrades:e.eonsUpgrades??t.eonsUpgrades,purge:{...t.purge,unboundedUnlocked:c,points:0,count:0,dividend:Qa(e.purge?.dividend?.level)},prestigeDoublePpLevel:t.prestigeDoublePpLevel}),e)},vl=e=>{let t=e.prestigeDoublePpLevel??0,n=su(t);if(Y(e.purge.points)<n)return e;let r=Wo(e);return{...r,purge:{...r.purge,points:r.purge.points-n},prestigeDoublePpLevel:t+1}},yl=e=>{let t=Fr.filter(t=>t.group===`levelPower`&&al(e,t.id)).length,n=al(e,`tier01Bought`)?lr:0;return Math.round((1+n+ur*t)*1e6)/1e6},bl=(e,t=1)=>{let n=Math.max(0,Y(e)-1),r=Math.floor(n/10);return t**(n-r)*10**r},xl=(e,t=0)=>cc(t)**Y(e),Sl=(e,t)=>Eo(e,`scaleUpNoDoubling`)||Do(e,`singleInstance`)===t?1:xl(e.scaleUpTierCounts?.[t]??e.scaleUpCount??0,ac(e,`scaleUp`))**ko(e,`scaleUpPower`,1),Cl=e=>Math.min(Y(e.scaleUpTargetTierIndex??0),Mo(e)-1),wl=e=>q[Cl(e)],Tl=e=>3*(Math.max(0,Y(e.scaleUpCount??0)-(Mo(e)-1))+1),El=e=>{let t=Ol(e);return t===null?5:t+Dl(e)},Dl=e=>{let t=Fr.filter(t=>t.group===`overclockStep`&&al(e,t.id)).length;return Math.max(1,4-t)},Ol=e=>{let t=e.overclockLastClaimCompletedLevels??(Y(e.overclockCount??0)>0?e.overclockCount:null);return t==null?null:Y(t)},kl=(e,t=0)=>lc(t)**Y(e),Al=e=>Si[e],jl=e=>({...Os().autoPurgeSettings,...e.autoPurgeSettings??{}}),Ml=e=>{let t=jl(e);if(t.minSeconds>0&&Y(e.purge?.cycleSeconds??0)<t.minSeconds-1e-9)return!1;if(!Fl(e))return!0;let n=cu(e.resources[Bn],e.prestigeDoublePpLevel??0,!0);if(t.targetPpExponent>0&&n<10**t.targetPpExponent)return!1;let r=Y(e.purge?.highestAward??0);return!(t.bestMultiplier>0&&r>0&&n<t.bestMultiplier*r)},Nl=(e,t)=>n=>{if(!(e===`targetPpExponent`?Number.isInteger(t)&&t>=0&&t<=100:e===`minSeconds`?Ri.includes(t):e===`bestMultiplier`&&zi.includes(t)))return n;let r=jl(n);return r[e]===t?n:{...n,autoPurgeSettings:{...r,[e]:t}}},Pl=e=>1/V_(e,`purge`),Fl=e=>!!e.purge?.unboundedUnlocked||(e.autoPurge??null)!==null&&V_(e,`purge`)<=1,Il=e=>{if(!Eo(e,`bitRot`))return 0;let t=Y(e.challenges?.run?.cycleSeconds)-120;return t<=0?0:Math.min(Qn,Zn*2**(t/30))/10**(Vu(e.intro)-1)},Ll=(e,{kind:t,key:n})=>t===`tierAutobuyer`?e.autobuyerIntervalLevels?.[n]??0:t===`tierTickspeed`?e.tierTickspeedIntervalLevels?.[n]??0:e.automationIntervalLevels?.[n]??0,Rl=e=>{let{kind:t,key:n}=e.automation;return 5*(t===`tierAutobuyer`?Ps(n):t===`tierTickspeed`?Fs(n):Al(n))},zl=(e,t)=>{let n=tr[t];if(!n)return!1;if(e.challenges?.completed?.[t]||e.challenges?.active===t)return!0;let{kind:r,key:i}=n.automation;return(r===`tierAutobuyer`?e.autobuyers?.[i]!=null:r===`tierTickspeed`?!!e.tierTickspeedAutobuyer?.[i]:U_(e,i))&&Y(e.purge?.count??0)>=Rl(n)},Bl=e=>{let t=e.challenges?.completed??{},n=qn.filter(n=>Co(n.id)&&!t[n.id]&&Ll(e,n.automation)>0).map(e=>e.id);return n.length===0?e:{...e,challenges:{...Os().challenges,...e.challenges,completed:{...t,...Object.fromEntries(n.map(e=>[e,!0]))}}}},Vl=e=>t=>{if(!wo(t))return t;let n=t.challenges.run??Cs();return{...t,challenges:{...t.challenges,activeSeconds:Y(t.challenges.activeSeconds)+e,run:{...n,cycleSeconds:Y(n.cycleSeconds)+e}}}},Hl=(e,t)=>({...e,challenges:{...e.challenges,run:{...e.challenges.run??Cs(),...t}}}),Ul=(e,t,n)=>{if(n===t)return n;let r=n;if(Do(n,`cascadeDelete`)===e){let t=Pn[e],n={...r.owned},i={...r.resources};q.slice(0,t).forEach(e=>{n[e.id]=0,i[e.id]=0}),r={...r,owned:n,resources:i}}return Do(n,`writeLock`)===e&&(r=Hl(r,{haltSeconds:10})),r},Wl={hardRefresh:{interval:10,apply:(e,t)=>Hl({...e,owned:{...e.owned,[t]:0},resources:{...e.resources,[t]:0}},{refreshes:(e.challenges.run?.refreshes??0)+1})},clockDrift:{interval:600,apply:(e,t)=>({...e,tickspeedLevels:{...e.tickspeedLevels,[t]:Math.max(1,(e.tickspeedLevels?.[t]??1)-1)}})},dutyCycle:{interval:30,apply:e=>e}},Gl=(e,t)=>{let n=t,r=Do(n,`memoryLeak`);if(r){let t=n.owned[r]??0,i=t*(1-(1-Xn)**e)+(n.challenges.run?.leakRemainder??0),a=Math.min(t,Math.floor(i));n=Hl({...n,owned:{...n.owned,[r]:t-a},resources:{...n.resources,[r]:Math.max(0,(n.resources[r]??0)-a)}},{leakRemainder:i-Math.floor(i)})}if(Eo(n,`bitRot`)&&Il(n)>Y(n.resources.base)){let e=y1(n,!1);n={...e,challenges:{...e.challenges,run:{...Cs(),refreshes:0},bitRotLosses:(e.challenges.bitRotLosses??0)+1}}}return n},Kl=(e,t,n,r,i)=>{let a=n,o=e;for(let e=0;o>1e-12&&e<2e4;e++){let e=wo(a);if(!e&&n.challenges.pausedFactory)return a;if(!e)return mu(o,t,0,r,i)(a);let s=Wl[e.effect],c=Y(a.challenges.activeSeconds),l=e.effect===`bitRot`?Math.min(o,1):o,u=!1;if(s){let e=(Math.floor(c/s.interval+1e-9)+1)*s.interval-c;e<=l+1e-9&&(l=Math.max(e,1e-9),u=!0)}let d=Y(a.challenges.run?.haltSeconds),f=d>0?Hl(a,{haltSeconds:Math.max(0,d-l)}):a,p=(e=>wo(e)?Vl(l)(e):e)(mu(l,t,d,r,i)(f)),m=!wo(p)&&p.challenges.completed?.[e.id]?{...p,challenges:{...p.challenges,bestSeconds:{...p.challenges.bestSeconds,[e.id]:Math.min(a.challenges.bestSeconds?.[e.id]??1/0,c+l)}}}:p;a=wo(m)?Gl(l,m):m,u&&wo(a)&&(a=s.apply(a,e.automation.key)),o-=l}return a},ql=e=>!Fl(e)&&Y(e.resources.base)>=Fo(e),Jl=e=>t=>{let n=Pn[t.id]??-1;if(n>=Mo(e))return!1;if(n===0||(e.owned[t.id]??0)>0||(e.purchaseLevels?.[t.id]??1)>1)return!0;if(!e.everUnlockedTierIds?.[t.id])return!1;let r=q[n-1];return(e.purchaseLevels?.[r.id]??1)>=3},Yl=e=>Xl(Y(e)/8),Xl=e=>{let t=Y(e);return t<1?0:Math.floor(Math.log10(t))},Zl=(e,t=Hn)=>{let n=t===8e100?Math.floor(Math.log10(Vn)):Math.round(Math.log10(t/8)),r=Xl(e)/n*100;return Math.min(100,Math.max(0,Math.round(r)))},Ql=e=>{let t=zo(e),n=q.filter(Jl(e)).reduce((n,r)=>{let i=jo(e,r.id)??r;return Math.min(n,Vo(i,e.purchaseLevels?.[r.id]??1)*t)},1/0);return Number.isFinite(n)?n:0},$l=(e,t)=>{let n=Y(e)/8,r=Y(t)/8;if(n<=0||r<=0)return 0;let i=10**Math.ceil(Math.log10(r));return Math.min(1,n/i)},eu=e=>Eo(e,`clockSpeedDisabled`)?1:Gs(e.globalTickspeedMultiplier??null,Ol(e)??0,ac(e,`overclock`))**ko(e,`clockSpeedPower`,1),tu=e=>Eo(e,`clockSpeedDisabled`)?0:(1+Ti*kl(Ol(e)??0,ac(e,`overclock`)))**ko(e,`clockSpeedPower`,1)-1,nu=e=>Eo(e,`scaleUpNoDoubling`)?1:cc(ac(e,`scaleUp`))**ko(e,`scaleUpPower`,1),ru=(e,t)=>{let n=Ls(Po(e,t),Do(e,`halfStep`)===t?$n:vi)*(t===Z(e).id?Js(e.lastTierXpConsumed??0):1),r=eu(e),i=Do(e,`noisyNeighbour`),a=(Do(e,`clockSkew`)===t?2:1)*(i&&i!==t?(1+er)**Math.max(0,(e.tickspeedLevels?.[i]??1)-1):1),o=zn(t)*a/(n*r);return Number.isFinite(o)&&o>0?o:ws},iu=()=>Math.log2(64),au=(e=0)=>{let t=Y(e);return 64/2**Math.min(t,iu())},ou=(e=0)=>{let t=Y(e),n=iu();return t>n?2**(t-n):1},su=(e=0)=>10**(Y(e)+1),cu=(e,t=0,n=!1)=>{let r=Y(e);if(r<8e100)return 0;let i=Math.floor(Math.log10(Vn)),a=n?Math.max(i,Xl(r/8)):i,o=au(t),s=ou(t);return Math.floor(a/o)*s},lu=(e,t)=>{let n=Yl(Y(e[Bn]));return n<=0||n<=t.highestMilestone?t:{...t,xp:t.xp+(n-t.highestMilestone),highestMilestone:n}},uu=200,du=(e,t,n,r,i)=>{let a=e,o=r+t/n,s=0;for(;o>=1-1e-9&&s<uu;){let e=i(a);if(e===a){o=Math.min(o,1);break}a=e,--o,s+=1}return s>=uu&&(o=Math.min(o,1)),{state:a,budget:o}},fu=(e,t,n,r)=>{let{state:i,budget:a}=du(e,t,V_(e,n),e.automationAttemptBudgets?.[n]??0,r);return{...i,automationAttemptBudgets:{...i.automationAttemptBudgets,[n]:a}}},pu=`unit`,mu=(e,t,n,r,i,a)=>o=>{let s=up(o),c=cf(e)(s),l=a===`compile`?c:dp(e)(c),u=hf(qp(e)(kf(e)(Mf(e)(l)))),d=bm(e)(u),f=mm(e)(d),p=o1(bm(0)(f)),m=Gg.reduce((t,n)=>n(e)(t),p),h=xh(e)(m),g=h_(e)(h),_=!g.intro.mainGameUnlocked&&Lf(g)&&!nc(g),v=a===`factory`||_,y=v?g:fp(g),b=lf(e)(y),x=Ih(qh(e,y)(b)),S=Uh(e)(x),C=vs(Ss(e)(is(e)(S))),w=(C.autoPurge??null)!==null&&(C.autoPurgeEnabled??!0),T=t=>{let n=v?t:km(Dm(t)),r=Wp(e)(Kp(e)(n)),a=up(r===t?t:bm(0)(r));return i?jp(o,l,y,b,a):a};if(v)return T(C);if(ql(C)){if(!w)return T(C);let t=(C.autoPurgeAttemptBudget??0)+Pl(C)*e;if(t>=1-1e-9&&Ml(C)){let t=U1(C,e);return wo(C)&&C.challenges.pausedFactory?t:T(t)}return T({...C,autoPurgeAttemptBudget:t})}let E=C.prestigeSpeedBonusUnlocked?Y(C.purge.count):0,D=$s(C)*fl(C)*pl(C),O=(r||rr.enabled&&al(C,`jumpTheQueue`)?[...q].sort((e,t)=>Number((C.owned?.[e.id]??0)>0)-Number((C.owned?.[t.id]??0)>0)):q).reduce((n,r)=>{if((n.autobuyers[r.id]??null)===null||!Jl(n)(r)||!(n.autobuyersEnabled?.[r.id]??!0))return n;if(n.autobuyerJumpStartUnlocked===!0&&!nc(n)&&Eu(n,r.id)===0){let e=Ou(r.id,1)(n);if(e!==n)return{...e,autobuyerAttemptBudgets:{...e.autobuyerAttemptBudgets,[r.id]:0}}}let i=n,a=(n.autobuyerAttemptBudgets[r.id]??0)+e/A_(n,r.id);for(;a>=1-lo&&!(Math.floor(a+1e-9)<=0);){let e=i.purchaseLevelProgress?.[r.id]??0;if(t===`unit`){let e=Ou(r.id,1)(i);if(e===i)break;i=e,--a;continue}let n=M_(i,r.id);if(n>1&&e===0){let e=Ru(r.id,n)(i);if(e!==i){i=e,--a;continue}}if(!Nu(i,r))break;let o=Ou(r.id,2**53-1)(i);if(o===i)break;i=o,--a}return{...i,autobuyerAttemptBudgets:{...i.autobuyerAttemptBudgets,[r.id]:a}}},C),k={...O.resources},A={...O.owned},j,M={...O.tierProductionAccumulators},N=Math.max(n,Y(O.challenges?.run?.haltSeconds)),P=Math.max(0,e-N),F=N>0&&P<=0;q.forEach(e=>{if(!Jl(O)(e)||F)return;let t=ru(O,e.id),n=(M[e.id]??0)+P,r=Math.floor((n+lo)/t);if(M[e.id]=n-r*t,r<=0)return;let i=Do(O,`flatRate`)===e.id?1:bl(O.purchaseLevels?.[e.id]??1,yl(O)),a=Ao(O,e.id),o=t_(O.intro,Pn[e.id]+1),s=ns(O,e.id),c=Sl(O,e.id),l=Nc(O,e.id),u=(O.owned[e.id]??0)*r*D*c*l*i*a*o*s,d=u*E,f=E===0?0:Number.isFinite(d)?d/(1/gi):E*gi*u,p=Math.floor(u+f);e.producesResourceId===`bytes`?p>0&&(k[Bn]=Y((k.base??0)+p*8)):k[e.producesResourceId]=Y((k[e.producesResourceId]??0)+p);let m=e.producesResourceId;if(Nn[m]){let e=A[m]??0,t=Y(e+p);A[m]=t,e===0&&t>0&&Pn[m]>0&&(j??=[]).push(m)}});let ee=O.lastTierLevelCreditTimer??0,I=Nn[co()],L=Math.max(0,(O.purchaseLevels?.[I.id]??1)-1);if(L>0&&al(O,`quettaSpent`)&&Jl(O)(I)&&!F){let e=il(L);ee+=P;let t=Math.floor(ee/e+lo);t>0&&(ee=Math.max(0,ee-t*e),k[I.id]=Y((k[I.id]??0)+t),A[I.id]=Y((A[I.id]??0)+t))}let R=Ws({...O,lastTierLevelCreditTimer:ee,resources:k,owned:A,tierProductionAccumulators:M,purge:lu(k,O.purge),...w?{autoPurgeAttemptBudget:(O.autoPurgeAttemptBudget??0)+Pl(O)*e}:{}});if(j)for(let e of j)R=Lc(O,R,e);let z=R.runPeaks?Oo(R.runPeaks,R):null,te=Fl(R)&&Y(R.resources.base)>=8e100?Vc(R,`overflowPurges`,1,`max`):R;if(Fl(te)&&w&&Y(te.resources.base)>=Fo(te)&&(te.autoPurgeAttemptBudget??0)>=1-1e-9&&Ml(te)){let t=wo(te)&&te.challenges.pausedFactory;if(te=U1(te,e),t&&!wo(te))return te}let ne=te.autoOverclock&&(te.autoOverclockEnabled??!0)?fu(te,e,`overclock`,M1):te,re=ne.autoScaleUp&&(ne.autoScaleUpEnabled??!0)?fu(ne,e,`scaleUp`,A1):ne,ie=re.autoXpTickspeed&&(re.autoXpTickspeedEnabled??!0)?fu(re,e,`restage`,e=>B1(e.purge.xp)(e)):re,ae=z?{...ie,runPeaks:z}:ie,B=q.reduce((t,n)=>{if(!t.tierTickspeedAutobuyer?.[n.id]||!(t.tierTickspeedAutobuyerEnabled?.[n.id]??!0))return t;let{state:r,budget:i}=du(t,e,q_(t,n.id),t.tierTickspeedAttemptBudgets?.[n.id]??0,e=>E_(n.id)(e));return{...r,tierTickspeedAttemptBudgets:{...r.tierTickspeedAttemptBudgets,[n.id]:i}}},ae);return T(B.autoGlobalTickspeed&&(B.autoGlobalTickspeedEnabled??!0)?fu(B,e,`speedUp`,e1):B)},hu=e=>e.purge?.remindMeLaterWait?{...e,purge:{...e.purge,remindMeLaterWait:null}}:e,gu=(e,t,n)=>{if(!rr.enabled||e<=0||al(n,`remindMeLater`))return n;let r=Y(n.resources?.[Bn]);if(wo(n)||r<8e100)return hu(n);let i=Y(t.resources?.[Bn]),a=Fl(n),o=a?cu(r,n.prestigeDoublePpLevel,!0):null,s=n.purge.remindMeLaterWait,c=n.purge.count===t.purge.count&&i>=8e100&&!wo(t)&&Fl(t)===a&&(!t.purge.remindMeLaterWait||s),l=o,u=0;if(c){let n=s&&s.startingPp!==null===a?s.seconds:0;if(a){let e=cu(i,t.prestigeDoublePpLevel,!0);l=s?.startingPp??e,(e-l)/l>=.1&&(l=e,n=0)}a&&(o-l)/l>=.1?l=o:u=Math.round((n+e)*1e6)/1e6}return{...n,purge:{...n.purge,remindMeLaterWait:{startingPp:l,seconds:u}}}},_u=(e,t=1,{zeroOwnedAutobuyerPriority:n=!1,isActivePlay:r=!0,observeFoundryBuffers:i=!1,productionPause:a=null}={})=>o=>{let s=r?a:null,c=i?o:kp(o),l=s===`reboot`||nc(c)?c:io(c,e);if(s===`reboot`)return sl(l);let u=wo(l)&&e>0?Kl(e,t,l,n,i):mu(e,t,0,n,i,s)(l);if(l.challenges?.pausedFactory&&wo(l)&&!wo(u))return sl(u);let d=sl(r?gu(e,l,u):hu(u));return s===`factory`||u===l||e<=0||d.purge?.count!==l.purge?.count?d:{...d,purge:{...d.purge,cycleSeconds:Y(d.purge.cycleSeconds??0)+e}}},vu=(e,t=ui)=>{let n=Math.min(Y(e),t,ui);return Math.floor(n*(n>600?li:1))},yu=(e,t=1)=>n=>{let r=vu(e,wc(n)),i=n;for(let e=0;e<r;e++)i=_u(1,t,{isActivePlay:!1})(i);return bu(e)(i)},bu=e=>t=>{let n=Math.min(24,Math.floor(Y(e)/3600));return n>0?Vc(t,`longestSleepHours`,n,`max`):t},xu=(e,t=ui)=>Math.floor(Math.min(Y(e),t,ui))-vu(e,t),Su=(e,t=1,n)=>r=>{let i=xu(e,n??wc(r)),a=r;for(let e=0;e<i;e++)a=_u(1,t,{isActivePlay:!1})(a);return a},Cu=e=>{let t=Math.max(0,Math.floor(Y(e))),n=Math.floor(t/3600),r=Math.floor(t%3600/60),i=t%60;return n>0?`${n}h ${r}m`:r>0?`${r}m ${i}s`:`${i}s`},wu=e=>{let t=q[0],n=e.prestigeSpeedBonusUnlocked?Y(e.purge?.count??0):0,r=Do(e,`flatRate`)===t.id;return Math.floor((e.owned?.[t.id]??0)*$s(e)*fl(e)*pl(e)*(1+n*gi)*Sl(e,t.id)*Nc(e,t.id)*(r?1:bl(e.purchaseLevels?.[t.id]??1,yl(e)))*Ao(e,t.id)*t_(e.intro,Pn[t.id]+1)*ns(e,t.id))*8/ru(e,t.id)},Tu=(e,t)=>e.resources[t.costResourceId]??0,Eu=(e,t)=>e.purchased?.[t]??0,Du=(e,t)=>n=>{if(ql(n))return n;let r=jo(n,e);if(!r||!Jl(n)(r))return n;let i=n.purchaseLevels?.[e]??1,a=n.purchaseLevelProgress?.[e]??0,o=zo(n),s=As(r,i,o,a,Tu(n,r),t);if(s<=0)return n;let c=Vo(r,i)*s,l=Eu(n,e)+s,u=a+s,d=u>=o;return Rc(n,Bc({...Ws(n),resources:{...n.resources,[r.costResourceId]:Y((n.resources[r.costResourceId]??0)-c),[e]:(n.resources[e]??0)+s},owned:{...n.owned,[e]:(n.owned[e]??0)+s},purchased:{...n.purchased,[e]:l},purchaseLevels:{...n.purchaseLevels,[e]:d?i+1:i},purchaseLevelProgress:{...n.purchaseLevelProgress,[e]:d?0:u}},e),e)},Ou=(e,t)=>n=>Ul(e,n,Du(e,t)(n)),ku=e=>!!e.buyMaxUnlocked||al(e,`buyMaxRush`),Au=e=>Y(e.purge?.count??0)>=1||Y(e.era?.count??0)>=1||Yr.some(t=>!!e.intro?.[t.autoFlagField]),ju=e=>Au(e)||ku(e),Mu=e=>t=>{let n=t;for(let t=0;t<hi;t++){let t=e(n);if(t===n)break;n=t}return n},Nu=(e,t)=>{let n=jo(e,t.id)??t,r=e.purchaseLevels?.[n.id]??1,i=zo(e),a=e.purchaseLevelProgress?.[n.id]??0;return As(n,r,i,a,Tu(e,n),i)>=i-a},Pu=(e,t)=>{let n=jo(e,t.id)??t;if((e.purchaseLevelProgress?.[n.id]??0)>0)return!1;let r=e.purchaseLevels?.[n.id]??1,i=zo(e);return As(n,r,i,0,Tu(e,n),i)>=i},Fu=e=>t=>{if(ql(t))return t;let n=jo(t,e);if(!n||!Jl(t)(n))return t;if(!Pu(t,n))return Ou(e,2**53-1)(t);let r=t;for(let t=0;t<1024&&Pu(r,n);t++){let t=Ou(e,2**53-1)(r);if(t===r)break;r=t}return r},Iu=e=>t=>Ul(e,t,Fu(e)(t)),Lu=(e,t)=>n=>{if(ql(n))return n;let r=jo(n,e);if(!r||!Jl(n)(r))return n;let i=n;for(let n=0;n<Math.min(t,hi)&&Pu(i,r);n++){let t=Ou(e,2**53-1)(i);if(t===i)break;i=t}return i},Ru=(e,t)=>n=>Ul(e,n,Lu(e,t)(n)),zu=(e,t)=>{let n=jo(e,t);if(ql(e)||!n||!Jl(e)(n)||!Pu(e,n))return{levels:0,cost:0,lastLevelCost:0,partialQuantity:0,partialCost:0};let r=e,i=0,a=0;for(let e=0;e<1024&&Pu(r,n);e++){let e=Ou(t,2**53-1)(r);if(e===r)break;let o=r.purchaseLevels?.[t]??1,s=zo(r);a=ks(n,o,s,0,s),i+=a,r=e}let o=zo(r),s=r.purchaseLevels?.[t]??1,c=Math.min(o-1,As(n,s,o,0,Tu(r,n),o));return{levels:(r.purchaseLevels?.[t]??1)-(e.purchaseLevels?.[t]??1),cost:i,lastLevelCost:a,partialQuantity:c,partialCost:c>0?ks(n,s,o,0,c):0}},Bu=(e,t)=>n=>{if(!Nn[e]||t<=0)return n;let r=zo(n),i=n.purchaseLevels?.[e]??1,a=n.purchaseLevelProgress?.[e]??0,o=Eu(n,e),s=a+t,c=Math.floor(s/r),l=s%r,u=i+c,d=o+t;return Rc(n,Bc({...n,resources:{...n.resources,[e]:(n.resources[e]??0)+t},owned:{...n.owned,[e]:(n.owned[e]??0)+t},purchased:{...n.purchased,[e]:d},purchaseLevels:{...n.purchaseLevels,[e]:u},purchaseLevelProgress:{...n.purchaseLevelProgress,[e]:l}},e),e)},Vu=e=>{let t=Math.floor(Number(e?.unlockedDiskSteps));return Math.min(10*ti.length,Number.isFinite(t)&&t>=1?t:1)},Hu=e=>{let t=Vu(e),n=Math.floor((t-1)/ti.length),r=t-1-n,i=0;for(let n=1;n<=10;n+=1){let r=Math.min(ti.length-1,Math.max(0,t-1-(n-1)*ti.length)),a=Number(e?.poolExponentBonuses?.[n]);i+=Math.min(r,Number.isFinite(a)?Math.min(2,Math.max(0,Math.floor(a))):0)}let a=Gr,o=1-Jc(e,(1-a)**2);return 1-(1-Wr)*a**(n+i)*o**(r-i)},Uu=(e,t=Wr)=>{let n=e/8;return!Number.isFinite(n)||n<=0?0:n**t},Wu=e=>Cr.slice(0,qc(e)).some(e=>e.syncedBitrate),Gu=(e,t)=>{if(!(e>=8)||!Number.isFinite(e))return Math.max(0,e);let n=8;for(;Ud(n*t)<=e;)n*=t;return n},Ku=e=>Gu(e,2),qu=e=>Gu(e,4),Ju=e=>!(e>8)||!Number.isFinite(e)?e:8*4**Math.ceil(Math.log(e/8)/Math.log(4)-1e-9),Yu=e=>Wu(e)?Ku(e.capacity??0):e.speedCapacity??e.capacity??0,Xu=e=>{let t=Or,n=Math.floor(Number(e?.bitrateGainLevel));if(!Number.isFinite(n))return 2**t.length;let r=t.filter(t=>(e?.capacity??0)>=t).length;return 2**Math.min(t.length,Math.max(0,n,r))},Zu=e=>Uu(Yu(e),Hu(e))*Xu(e),Qu=e=>e.capacity>0?Math.min(1,e.bits/e.capacity):0,$u=e=>ao(Qu(e),Ad(e)),ed=e=>$u(e),td=e=>1+(e?.dataStreamTapBonusPercent??0)/100,nd=e=>ed(e)/100,rd=e=>Zu(e)*e_(e)*td(e),id=e=>rd(e)*nd(e),ad=e=>e?.byteCreated&&!e.mainGameUnlocked&&e.capacity<8e3,od=e=>Math.floor(Math.log10(e/8)+1e-9),sd=e=>8*10**(od(Math.max(e,8))+1),cd=e=>{if(!(e>8)||!Number.isFinite(e))return e;let t=od(Ur(_d()).endBits);if(od(e)>=t)return 8*10**t;let n=8*10**od(e);if(Math.abs(e-n)<=n*1e-9)return n;let r=Ud(e)/8;return 8*10**Math.ceil(Math.log10(r)-1e-9)},ld=e=>e.capacity,ud=e=>ad(e)?Math.max(8,Ud(Math.ceil(Zu(e)*6))):yf(e),dd=100,fd=e=>{let t=!!e?.speedUpgradeQueued;if(!t&&!e?.capacityUpgradeQueued)return null;let n=t?ud(e):ld(e),r=t?e.speedUpgradeProgress:e.capacityUpgradeProgress,i=Number.isFinite(r)&&r>0?r:0,a=td(e),o=dd*a,s=Zu(e)*a;return{kind:t?`speed`:`capacity`,cost:n,progress:i,multiplierPercent:o,rate:s}},pd=e=>{if(e.intro.byteCreated&&Lf(e)){let t=e.intro.dataStreamTapBonusPercent??0;return t>=100?e:{...e,intro:{...e.intro,dataStreamTapBonusPercent:Math.min(100,t+wa(e,`pingTap`))}}}if(e.intro.bits>=e.intro.capacity)return e;let t=e.intro.byteCreated?Math.max(1,Math.floor(Zu(e.intro))):1,n=Math.min(e.intro.capacity,e.intro.bits+t),r=n<e.intro.capacity?e.intro.bitsRemainder??0:0;return{...e,intro:{...e.intro,bits:n,bitsRemainder:r}}},md=e=>{if(!rr.enabled)return e;let t=e.achievements??Os().achievements,n=sl({...e,achievements:{...t,counters:{...t.counters,pings:(t.counters?.pings??0)+1}}});return Wc(n)?Vc(n,`automatedPings`,1,`max`):n},hd=e=>{let t=pd(e);return t===e?e:md(t)},gd=e=>e.intro.byteCreated||e.intro.bits<8?e:{...e,intro:{...e.intro,bits:e.intro.bits-8,byteCreated:!0,capacityUpgradeQueued:!1}},_d=()=>10,Q=e=>{let t=Am(e);return t?Math.ceil(t/ti.length):null},vd=(e,t)=>{if(!Number.isInteger(t)||t<1||t>_d())return!1;let n=(t-1)*ti.length+1;return ti.every((t,r)=>{let i=pp(n+r);return(e.intro?.disksBuiltTotal?.[i]??0)>=9})},yd=e=>{let t=(e-1)*ti.length+1;return ti.map((e,n)=>pp(t+n))},bd=(e,t)=>Object.fromEntries(t.map(t=>[t,Math.max(e.disks?.[t]??0,(e.disksBuiltTotal?.[t]??0)-1)])),xd=(e,t,n)=>{if(!e)return e;let r=Q(t),i=e[r];return!i||n<=(i[t]??0)?e:{...e,[r]:{...i,[t]:Math.min(n,9)}}},Sd=(e,t)=>{let n=e.intro,r=n.poolFlushRecovery?.[t];if(!r&&!wd(e,t))return null;let i=yd(t),a=r??bd(n,i),o=i.map(e=>Math.min(9,Math.max(0,Math.floor(Number(a[e])||0)))),s=i.length*9,c=o.reduce((e,t)=>e+t,0);return c===s?null:{total:s,restored:c,readSize:i[0],remainingSizes:i.filter((e,t)=>o[t]<9)}},Cd=(e,t)=>Object.keys(e.intro?.dataLakes??{}).some(n=>{let r=Number(n);return r<t&&!!Pm(e,r)?.rebuilding}),wd=(e,t)=>!!Pm(e,t)?.rebuilding,Td=(e,t)=>!Number.isInteger(t)||t<1||t>_d()?!1:t===1||vd(e,t-1),Ed=e=>{let t=0;for(let n=1;n<=_d()&&Td(e,n);n+=1)t=n;return t},Dd=e=>8*Br**e,Od=e=>kd(e.intro),kd=e=>{let t=1;for(let n=2;n<=_d()&&!((e?.capacity??0)<Dd(n));n+=1)t=n;return t},Ad=(e,t=kd(e))=>Number.isFinite(e?.foundrySpeedSelection)?Math.min(t,Math.max(1,e.foundrySpeedSelection)):t,jd=[[`foundryHandoff`,60],[`foundrySlowWins`,600],[`foundrySprint`,3600]],Md=e=>jd.find(([t])=>al(e,t))?.[1]??36e3,Nd=(e,t)=>{let n=e.intro?.foundrySpeedSavedAtMs;if(!Number.isFinite(n))return 0;let r=Md(e);return Math.min(r,Math.max(0,r-(t-n)/1e3))},Pd=(e,t)=>{let n=e?.poolFoundrySpeedSelections?.[t];return Number.isInteger(n)&&n>=1&&n<=_d()?n:null},Fd=(e,t,n=kd(e))=>{let r=Pd(e,t);return r===null?Ad(e,n):Math.min(n,r)},Id=(e,t,n)=>n>=2&&Number.isFinite(t)&&Nd(e,t)===0,Ld=(e,t)=>Number.isInteger(e)&&e>=1&&e<=t,Rd=(e,t,n,r=0)=>({...e,intro:{...t,foundrySpeedSavedAtMs:n,foundrySpeedPracticeScope:r}}),zd=(e,t)=>n=>{let r=kd(n.intro);return!Id(n,t,r)||!Ld(e,r)||e===Ad(n.intro,r)?n:Rd(n,{...n.intro,foundrySpeedSelection:e===r?null:e},t)},Bd=(e,t,n)=>r=>{let i=kd(r.intro);if(!Id(r,n,i)||!Number.isInteger(e)||e<1||e>i||t!==null&&!Ld(t,i)||t===Pd(r.intro,e)||t!==null&&t===Fd(r.intro,e,i))return r;let a={...r.intro.poolFoundrySpeedSelections};return t===null?delete a[e]:a[e]=t,Rd(r,{...r.intro,poolFoundrySpeedSelections:a},n,e)},Vd=(e,t,n,r,i,a,o)=>{if(!rr.enabled||o<2||al(e,`foundryHandoff`))return e;let s=Pd(e.intro,t),c=e.intro.foundrySpeedPracticeScope;if(c!==t&&(c!==0||s!==null))return e;let l=a===1?i:i/4;return l>0&&n<l&&r>=l?al(e,`foundrySprint`)?al(e,`foundrySlowWins`)?t>=4&&c===t&&s!==null&&a!==Ad(e.intro,o)?Vc(e,`foundryHandoff`,1,`max`):e:a>1?Vc(e,`foundrySlowWins`,1,`max`):e:a===1?Vc(e,`foundrySprint`,1,`max`):e:e},Hd=[1,2,4,8,16,32,64,125,250,500],Ud=e=>{if(!Number.isFinite(e))return 0;if(e<8)return Math.max(0,e);let t=Math.max(0,Math.round(Math.log2(e/8)));return Hd[t%10]*1e3**Math.floor(t/10)*8},Wd=e=>Number.isFinite(e)?e<8?Math.max(0,e):8*2**Math.round(Math.log2(e/8)):0,Gd=e=>Number.isFinite(e)?e<8?Math.max(0,e):10**od(e)*8:0,Kd=(e,t)=>{if(!Number.isInteger(t)||t<1||t>Od(e))return 0;let n=(Jd(e,t)/8)**Hu(e.intro),r=Zu(e.intro??{})/8,i=Wd(Math.min(r,n)*8),a=Math.max(0,Pm(e,t)?.bandwidthSteps??0);if(a===0)return i;let o=i;for(let e=0;e<a;e+=1)o=Wd(o*Math.SQRT2);if(t>=_d())return o;let s=Kd(e,t+1);return Math.max(i,Math.min(o,s/2))},qd=(e,t)=>{let n=Gd(e??0),r=t===1?Ur(1).startBits:Ur(t-1).endBits,i=Ur(t).endBits;return Math.min(Math.max(n,r),i)},Jd=(e,t)=>!Number.isInteger(t)||t<1||t>Od(e)?0:qd(e.intro?.capacity??0,t),Yd=(e,t)=>Jd(e,t),Xd=(e,t)=>t<=Od(e)?Yd(e,t):qd(Dd(t),t),Zd=(e,t)=>e.intro?.poolBuffers?.[t]??0,Qd=(e,t)=>{let n=Yd(e,t);return n>0?Math.min(1,Zd(e,t)/n):0},$d=(e,t)=>ao(Qd(e,t),Fd(e.intro,t)),ef=(e,t)=>e.intro?.poolTapBonusPercents?.[t]??0,tf=(e,t)=>$d(e,t),nf=(e,t)=>1+ef(e,t)/100,rf=(e,t)=>r_(e.intro,t)*nf(e,t),af=(e,t)=>tf(e,t)/100*rf(e,t),of=(e,t)=>{let n=Zu(e.intro??{});for(let r=1;r<t;r+=1)n=Math.max(0,n-Kd(e,r));return Math.min(Kd(e,t),n)},sf=e=>t=>{if(!Number.isInteger(e)||e<1||e>Od(t))return t;let n=ef(t,e);return n>=100?t:md({...t,intro:{...t.intro,poolTapBonusPercents:{...t.intro.poolTapBonusPercents??{},[e]:Math.min(100,n+wa(t,`pingTap`))}}})},cf=e=>t=>{let n=wa(t,`pingDecay`)*e,r=t.intro.dataStreamTapBonusPercent??0,i=n>0?Math.max(0,r-n):r,a=Math.min(i,100),o=t.intro.poolTapBonusPercents??{},s=!1,c={};return Object.keys(o).forEach(e=>{let t=o[e],r=n>0?Math.max(0,t-n):t,i=Math.min(r,100);i!==t&&(s=!0),c[e]=i}),a===r&&!s?t:{...t,intro:{...t.intro,dataStreamTapBonusPercent:a,poolTapBonusPercents:c}}},lf=e=>t=>{if(!Lf(t))return t;let n=Od(t);if(n<1)return t;let r=t.intro.bits,i={...t.intro.poolBuffers??{}},a={...t.intro.dataLakes},o=!1,s=t;for(let c=1;c<=n;c+=1){let l=of(t,c);if(l<=0||r<=0)continue;let u=Fd(t.intro,c,n),d=i[c]??0,f=Yd(t,c),p=Math.max(0,f-d),m=l*rf(t,c),h=e;if(p>0){let t=so(d,f,m,e,u),a=Math.min(t,p,r);if(a>0&&(r-=a,i[c]=d+a,o=!0),a>0&&(s=Vd(s,c,d,d+a,f,u,n)),a<p||r<=0)continue;let l=oo(d,f,f,m,u)??e;h=Math.max(0,e-l)}if(h<=0||!lh(t,c)||!vd(t,c)||Kh(t,c))continue;let{lake:g,remainingBits:_,changed:v}=Vh(t,c,l*nf(t,c)*ch(t,c),h,r);v&&(a[c]=g,r=_,o=!0)}return o?{...s,intro:{...s.intro,bits:r,poolBuffers:i,dataLakes:a}}:t},uf=e=>{if(!e?.intro)return e;let t=!!e.intro.capacityUpgradeQueued&&(!e.intro.byteCreated||gf(e)),n=!!e.intro.speedUpgradeQueued&&(!e.intro.byteCreated||e.intro.capacityUpgradeQueued),r=t||n,i={...e.intro};t&&Object.assign(i,{capacityUpgradeQueued:!1,capacityUpgradeProgress:0}),n&&Object.assign(i,{speedUpgradeQueued:!1,speedUpgradeProgress:0});let a=Math.max(0,i.capacity??8);a!==i.capacity&&(r=!0,i.capacity=a);let o=1;for(let[e,t]of Object.entries(i.disksBuiltTotal??{}))t>0&&(o=Math.max(o,Am(Number(e))??1));for(let[e,t]of Object.entries(i.diskProvisionPasses??{}))t>0&&(o=Math.max(o,Am(Number(e))??1));i.diskBuild?.size>0&&(o=Math.max(o,Am(i.diskBuild.size)??1)),o>Vu(i)&&(r=!0,i.unlockedDiskSteps=o);let s={...i.poolExponentBonuses??{}};for(let t=1;t<=10;t+=1){let n=Number(i.dataLakes?.[t]?.resetCount),a=e.achievements?.earned??{},o=`pool${String(t).padStart(2,`0`)}Reset`,c=a[`${o}II`]?2:+!!a[`${o}I`],l=Number(s[t]),u=Number.isFinite(l)?Math.min(2,Math.max(0,Math.floor(l))):0,d=Math.max(u,Number.isFinite(n)?Math.min(2,Math.max(0,Math.floor(n))):0,c);d>u&&(s[t]=d,r=!0)}r&&(i.poolExponentBonuses=s);let c={...e,intro:i};if(i.poolBuffers){let e={...i.poolBuffers},t=!1;for(let n of Object.keys(e)){let r=Number(n);if(!Number.isInteger(r)||r<1||r>_d())continue;let i=e[r]??0,a=Xd(c,r),o=Math.min(Math.max(i,0),a);o!==i&&(e[r]=o,t=!0)}t&&(r=!0,i.poolBuffers=e)}if(i.diskProvisionPasses){let t=i.disksBuiltTotal??{},n={...i.diskProvisionPasses},a={...i.poolBuffers??{}},o=!1,s=!1;for(let r of Object.keys(n)){let c=Number(r),l=n[r]??0;if(!(l>0)||(t[c]??0)<9)continue;let u=Q(c);if(u){let t=Xd({...e,intro:{...i,poolBuffers:a}},u),n=a[u]??0,r=Math.min(t,n+l*c);r!==n&&(a[u]=r,s=!0)}delete n[r],o=!0}o&&(r=!0,i.diskProvisionPasses=n),s&&(r=!0,i.poolBuffers=a)}if(i.dataLakes){let e={...i.dataLakes},t=!1;for(let n of Object.keys(e)){let r=e[n];if(!r)continue;let i=r.capacityLevel??0,a=Math.min(Math.max(Math.trunc(i)||0,0),3),o=Number(n);if(!(o>=1&&o<=10))continue;let s=zh(o),c=Math.max(0,Math.trunc(Number(r.resetCount))||0),l=ci[a]+c*ri,u=Math.max(zm(Rm(a,c),l),Math.min(Math.max(Math.trunc(Number(r.depositedUnits))||0,0),l-1)),d=Math.max(Math.trunc(Number(r.depositedUnits))||0,0),f=Math.max(Number(r.fillBits)||0,0);if(d>u&&(f+=(d-u)*s,d=u),f>s){let e=Math.min(Math.floor(f/s+1e-9),u-d);d+=e,f=Math.min(s,f-e*s)}let p=r.lakeTransfer??null;if(p){let e=Number(p.target),t=Number(p.movedBits);p=ai.includes(e)&&Number.isFinite(t)?{target:e,movedBits:Math.min(Math.max(t,0),e*s)}:null}let m=JSON.stringify(p)===JSON.stringify(r.lakeTransfer??null);a===i&&d===(r.depositedUnits??0)&&f===(r.fillBits??0)&&m||(e[n]={...r,capacityLevel:a,depositedUnits:d,fillBits:f,lakeTransfer:p},t=!0)}t&&(r=!0,i.dataLakes=e)}if(!i.diskBuild&&!i.diskBuildQueued){let t={...e,intro:i},n=xp(t),a=wp(t,n),o=Sp(t,n),s=a1(t,n);a>0&&a<o&&s>0&&(r=!0,i.diskBuildQueued=!0,i.diskBuildQueuedByReplay=Number.isFinite(s))}let l=Math.min(Math.max(i.dataStreamTapBonusPercent??0,0),100);if(l!==i.dataStreamTapBonusPercent&&(r=!0,i.dataStreamTapBonusPercent=l),i.poolTapBonusPercents){let e={...i.poolTapBonusPercents},t=!1;for(let n of Object.keys(e)){let r=e[n],i=Math.min(Math.max(r??0,0),100);i!==r&&(e[n]=i,t=!0)}t&&(r=!0,i.poolTapBonusPercents=e)}return r?{...e,intro:i}:e},df=(e,t)=>{if((e.intro?.disks?.[t]??0)<=0||e.intro?.diskBuild?.size===t)return!1;let n=Sm(e,t);return!n||Pn[n.id]>=Mo(e)?!1:(e.purchaseLevelProgress?.[n.id]??0)===0},ff=e=>Object.keys(e.intro?.disks??{}).map(Number).some(t=>df(e,t)),pf=(e,t)=>{if(!t||t>Od(e))return 0;let n=zh(t),r=e.intro?.diskCache?.[n]??0;return Math.max(0,n-r)},mf=e=>{if(!Lf(e)||e.intro.diskBuild||_p(e)||bp(e))return!1;let t=xp(e);if(wp(e,t)>=Sp(e,t))return!0;let n=Q(t);return wd(e,n)||Cd(e,n)?!1:Kd(e,n)>0&&Yd(e,n)>=t},hf=e=>{if(!(e.intro?.poolResetRebuildingCount>0))return e;let t=e;for(let e=1;e<=_d();e+=1){let n=Pm(t,e);if(!n?.rebuilding)continue;let r=yd(e);if(!t.intro.poolFlushRecovery?.[e]){let{intro:n}=t;t={...t,intro:{...n,poolFlushRecovery:{...n.poolFlushRecovery,[e]:bd(n,r)}}}}let i=r.find(e=>(t.intro.disksBuiltTotal?.[e]??0)<9);if(!i){t=kh(e,!1)({...t,intro:{...t.intro,poolResetRebuildingCount:Math.max(0,(t.intro.poolResetRebuildingCount??1)-1),dataLakes:{...t.intro.dataLakes,[e]:{...n,rebuilding:!1}}}});continue}if(Yd(t,e)<i)continue;let a=t.intro.disksBuiltTotal?.[i]??0,o=t.intro.disks?.[i]??0;a>0&&o<a||(t={...t,intro:{...t.intro,disksBuiltTotal:{...t.intro.disksBuiltTotal,[i]:a+1},poolFlushRecovery:xd(t.intro.poolFlushRecovery,i,a)}})}return t},gf=e=>{let t=_d(),{endBits:n}=Ur(t);return Jd(e,t)>=n},_f=e=>{let t=e.intro.capacity,n=t<(e.intro.foundryResetCaps?.capacity??0),r=t>=Jr&&!n?Ff(e):e,i=sd(r.intro.capacity),a=Wu(r.intro)?i:r.intro.speedCapacity??r.intro.capacity;return lp({...r,intro:{...r.intro,speedCapacity:a,capacity:i,...t<8e3&&i>=8e3?{bitsRemainder:0,byteCreditRemainder:0}:{},capacityUpgradeQueued:!1,capacityUpgradeProgress:0}})},vf=e=>{let t=e.intro??{};return t.capacityUpgradeQueued||t.speedUpgradeQueued||!t.byteCreated?!1:!gf(e)},yf=e=>Ud(Yu(e)*2),bf=e=>Yu(e)*4,xf=e=>{let t=e.intro??{};return t.capacityUpgradeQueued||t.speedUpgradeQueued||!t.byteCreated||Wu(t)?!1:Ud(bf(t))<=t.capacity},Sf=e=>{let t=e.intro??{};return(ad(t)||Mc(e))&&!t.capacityUpgradeQueued&&!Wu(t)&&Ud(bf(t))<=t.capacity},Cf=e=>xf(e)?Of({...e,intro:{...e.intro,speedUpgradeQueued:!0,speedUpgradeProgress:0}}):e,wf=e=>{if(!e.intro?.speedUpgradeQueued||!Wu(e.intro))return e;let t=Math.max(0,Number(e.intro.speedUpgradeProgress)||0);return{...e,intro:{...e.intro,bits:Math.min(e.intro.capacity,e.intro.bits+t),speedUpgradeQueued:!1,speedUpgradeProgress:0}}},Tf=(e,t,n,r)=>{let i=Math.min(t.cost,t.progress+n),a={...e.intro,bits:e.intro.bits-r},o=t.cost-i<=lo;if(t.kind===`speed`)return o?{...e,intro:{...a,speedCapacity:bf(a),speedUpgradeQueued:!1,speedUpgradeProgress:0}}:{...e,intro:{...a,speedUpgradeProgress:i}};let s={...e,intro:{...a,capacityUpgradeProgress:i}};return o?_f(s):s},Ef=(e,t,n)=>{let{intro:r}=e;if(!r.diskBuildQueued||r.diskBuildQueuedByReplay||Od(e)!==1||!Rp(e))return 0;let i=Math.max(0,Yd(e,1)-Zd(e,1)),a=of(e,1)*rf(e,1);return Math.min(i,Math.min(a,t.rate/2)*n)},Df=(e,t,n)=>{let r=e.intro.bits-Ef(e,t,n),i=Math.max(0,Math.min(r,t.rate*n,t.cost-t.progress));return Tf(e,t,i,i)},Of=e=>{if(!ad(e.intro))return e;let t=fd(e.intro),n=Math.max(0,Math.min(e.intro.bits,t.cost-t.progress));return n>0?Tf(e,t,n,n):e},kf=e=>t=>t.intro?.speedUpgradeQueued?Wu(t.intro)?wf(t):Df(t,fd(t.intro),e):t,Af=e=>jf(e),jf=e=>vf(e)?Of({...e,intro:{...e.intro,capacityUpgradeQueued:!0,capacityUpgradeProgress:0}}):e,Mf=e=>t=>t.intro?.capacityUpgradeQueued?gf(t)?Nf(t):Df(t,fd(t.intro),e):t,Nf=e=>e.intro?.capacityUpgradeQueued??!1?{...e,intro:{...e.intro,bits:Math.min(e.intro.capacity,e.intro.bits+(e.intro.capacityUpgradeProgress??0)),capacityUpgradeQueued:!1,capacityUpgradeProgress:0}}:e,Pf=[`computeCoresMergeRemainingSeconds`,`computeNodesMergeRemainingSeconds`,`computeClustersMergeRemainingSeconds`,`computeNetworksMergeRemainingSeconds`,`computeGridsMergeRemainingSeconds`,`computeFabricsMergeRemainingSeconds`,`computeCloudsMergeRemainingSeconds`,`computeDatacentersMergeRemainingSeconds`,`computeSupercomputersMergeRemainingSeconds`],Ff=e=>{let t=e.intro??{},n=!1,r={...t};for(let e of ei)(r[e]??0)!==0&&(r[e]=0,n=!0);for(let e of Pf)(r[e]??0)!==0&&(r[e]=0,n=!0);Object.keys(r.computeChargeSeconds??{}).length>0&&(r.computeChargeSeconds={},n=!0);let i=(r.computeBoostType??null)!==null||(r.computeBoostStacks??0)!==0||(r.computeBoostRemainingSeconds??0)!==0||r.computeBoostTierIndex!=null;return(Object.keys(r.computeBoosts??{}).length>0||i)&&(r.computeBoosts={},delete r.computeBoostType,delete r.computeBoostTierIndex,delete r.computeBoostStacks,delete r.computeBoostRemainingSeconds,n=!0),n?{...e,intro:r}:e},If=e=>(e.intro?.capacity??0)>=Kr,Lf=e=>If(e)&&(!rr.enabled||al(e,`kibiNotKilo`)||Qc(e,Rr.kibiNotKilo.condition)),Rf=[`B`,...q.map(e=>e.symbol)],zf=1e3,Bf=[`b`,...Rf.slice(1).map(e=>e.replace(/B$/,`b`))],Vf=e=>{let t=1,n=0;for(;e/t>=zf&&n<Bf.length-1;)t*=zf,n+=1;return{symbol:Bf[n],divisor:t}},Hf=e=>{let t=8,n=0;for(;e/t>=zf&&n<Rf.length-1;)t*=zf,n+=1;return{symbol:Rf[n],divisor:t}},Uf=[`B`,...q.map(e=>e.symbol)],Wf=(e,t)=>{if(!t)return null;let n=8,r=0;for(;e/n>=1e3&&r<Uf.length-1;)n*=Br,r+=1;return{symbol:Uf[r],divisor:n}},Gf=(e,t)=>Math.floor(e*10**t*(1+1e-12))/10**t,Kf=e=>{let t=Math.floor(e);return`${X(t)} bit${t===1?``:`s`}`},qf=3,Jf=5,Yf=e=>e>=4?Jf:4,Xf=e=>{let t=e>=1?Math.floor(Math.log10(e))+1:1;return Math.min(qf,Math.max(0,Yf(t)-t))},Zf=(e,t)=>{if(t){let n=e/t.divisor,r=Gf(n,Xf(n));return r>0&&r<1?Kf(e):`${X(r)} ${t.symbol}`}return Kf(e)},Qf=Array.from({length:4},(e,t)=>new Intl.NumberFormat(`en-US`,{minimumFractionDigits:t,maximumFractionDigits:t})),$f=(e,t)=>{if(!t)return Kf(e);let n=e/t.divisor,r=Xf(n),i=Gf(n,r);return i>0&&i<1?Kf(e):i===0?`${X(i)} ${t.symbol}`:`${Qf[r].format(i)} ${t.symbol}`},ep=e=>{if(!(e>0))return`0`;let t=Math.min(1,10**(Math.floor(Math.log10(e))-2));return Number((Math.floor(e/t+1e-9)*t).toPrecision(12)).toLocaleString(`en-US`,{maximumFractionDigits:2})},tp=e=>e.replace(/^[\d,]*\.?\d+/,e=>ep(Number(e.replace(/,/g,``)))),np=e=>Zf(e,Wf(e,!0)),rp=[`B`,...q.map(e=>e.symbol.replace(/B$/,`iB`))],ip=e=>{let t=8,n=0;for(;e/t>=1024&&n<rp.length-1;)t*=zr,n+=1;return{symbol:rp[n],divisor:t}},ap=e=>Zf(e,ip(e)),op=e=>Zf(e,Hf(e)),sp=e=>Vo(q[0],e.purchaseLevels?.[q[0].id]??1)*8,cp=e=>{let t=sp(e);return e.intro.bits<t?e:Bu(q[0].id,1)({...e,intro:{...e.intro,bits:e.intro.bits-t}})},lp=e=>{if(!If(e)||!rr.enabled||al(e,`kibiNotKilo`))return e;let t=e.achievements??{counters:{pings:0}};return{...e,achievements:{...t,earned:{...t.earned,[yr]:!0}}}},up=e=>{if(e.intro?.mainGameUnlocked||!Lf(e))return e;let{disksBuiltTotal:t,disks:n}=e.intro;return[t,n].some(e=>Object.values(e??{}).some(e=>e>0))?{...e,intro:{...e.intro,mainGameUnlocked:!0}}:e},dp=e=>t=>{let n=t.intro;if(!n.byteCreated||e<=0)return t;let{bits:r,capacity:i}=n,a=i>=8e3?8:1,o=a===1?`bitsRemainder`:`byteCreditRemainder`,s=n[o]??0;if(r>=i)return s===0?t:{...t,intro:{...n,[o]:0}};let c=rd(n);if(!(c>0))return t;let l=Ad(n),u=Math.min(i,r+s),d=i-u,f=so(u,i,c,e,l);if(f>=d&&(s+d)%a>1e-9){let t=d>0?oo(u,i,i,c,l):0;f+=Math.max(0,e-t)*c/l}let p=s+f,m=Math.floor((p+lo)/a)*a,h=Math.min(i,r+m),g=h<i?Math.max(0,p-m):0;return h===r&&g===s?t:{...t,intro:{...n,bits:h,[o]:g}}},fp=e=>{let t=q[0].id,n=e.purchaseLevelProgress?.[t]??0,r=Ho(zo(e),n,2**53-1),i=sp(e),a=i>0?Math.floor(e.intro.bits/i):r,o=Math.min(r,a);if(o>0){let n=o*i;return Bu(t,o)({...e,intro:{...e.intro,bits:e.intro.bits-n}})}return e},pp=e=>qr*10**(Math.max(1,Number.isFinite(e)?Math.floor(e):1)-1),mp=e=>Ed(e)*ti.length,hp=e=>Math.min(mp(e),Vu(e.intro)),gp=e=>pp(Vu(e.intro)),_p=e=>{let t=xp(e);return t<gp(e)&&!wd(e,Q(t))},vp=e=>e.intro?.diskBuild||!bp(e)?!1:Vu(e.intro)<mp(e),yp=e=>{if(!vp(e))return e;let t=Vu(e.intro)+1,n=G1(e);return{...n,intro:{...n.intro,unlockedDiskSteps:t}}},bp=e=>((e.intro?.disksBuiltTotal??{})[pp(hp(e))]??0)>=9,xp=e=>{let t=e.intro?.disksBuiltTotal??{},n=hp(e),r=1,i=pp(r);for(;r<n&&(t[i]??0)>=9;)r+=1,i=pp(r);return i},Sp=(e,t)=>Math.min(10,(e.intro?.disksBuiltTotal?.[t]??0)+1),Cp=(e,t)=>t*Sp(e,t),wp=(e,t)=>e.intro?.diskProvisionPasses?.[t]??0,Tp=op,Ep=e=>({symbol:Rf[e]??Rf[Rf.length-1],divisor:8*zf**e}),Dp=(e,t)=>Zf(e,Ep(t)),Op=Symbol(`foundry buffer observation`),kp=e=>{if(!(Op in e))return e;let{[Op]:t,...n}=e;return n},Ap=(e,t)=>t?{bits:Zd(e,t),capacity:Yd(e,t)}:{bits:e.intro.bits,capacity:e.intro.capacity},jp=(e,t,n,r,i)=>{let a={},o=Lf(i)?Od(i):0;for(let s=0;s<=o;s+=1){let o=Ap(e,s),c=Ap(i,s),{bits:l,capacity:u}=c,d=u-l;if(o.capacity!==u||!(d>0))continue;let f=s?Ap(r,s).bits-Ap(n,s).bits:t.intro.bits-o.bits,p=o.bits-l+f;if(!(f>0&&p>0)||!(Math.abs(l-o.bits)<=Math.max(1,u*2**-52))&&d>Math.min(f,p))continue;let m=s?Ep(s):Wf(u,i.intro.byteCreated);d<=(m?m.divisor/10**Xf(u/m.divisor*(1-2**-52)):1)&&(a[s]=c)}return Object.keys(a).length===0?kp(i):{...i,[Op]:a}},Mp=(e,t=0)=>{let n=e[Op]?.[t];if(!n)return!1;let{bits:r,capacity:i}=Ap(e,t);return r===n.bits&&i===n.capacity},Np=(e,t)=>{let n=Ep(t);return e>0&&e<n.divisor?Hf(e):n},Pp=(e,t)=>Zf(e,Np(e,t)),Fp=(e,t)=>$f(e,Np(e,t)),Ip=e=>Zf(e,Vf(e)),Lp=e=>{let t=e.intro?.disksBuiltTotal??{},n=e.intro?.disks??{},r=xp(e),i=[];for(let t=1;t<=Od(e);t+=1)i.push(zh(t));return[...new Set([...Object.keys(t).map(Number),...Object.keys(n).map(Number),r,...i])].filter(e=>(t[e]??0)>0||(n[e]??0)>0||e===r||i.includes(e)).sort((e,t)=>e-t)},Rp=e=>mf(e)&&!ff(e),zp=e=>{let t=e.intro??{};return!Lf(e)||t.mainGameUnlocked||t.diskBuild?!1:![t.disksBuiltTotal,t.disks,t.poolExponentBonuses].some(e=>Object.values(e??{}).some(e=>e>0))},Bp=e=>{if(!zp(e))return e;let t=xp(e);return up({...e,intro:{...e.intro,disksBuiltTotal:{...e.intro.disksBuiltTotal,[t]:1},diskProvisionPasses:{},diskBuildQueued:!1,diskBuildQueuedByReplay:!1}})},Vp=e=>!Rp(e)||e.intro.diskBuildQueued?e:{...e,intro:{...e.intro,diskBuildQueued:!0,diskBuildQueuedByReplay:!1}},Hp=e=>!Lf(e)||e.intro?.diskBuildQueued||_p(e)||e.intro.diskBuild||bp(e)?e:{...e,intro:{...e.intro,diskBuildQueued:!0,diskBuildQueuedByReplay:!1}},Up=e=>e.intro?.diskBuildQueued??!1?{...e,intro:{...e.intro,diskBuildQueued:!1,diskBuildQueuedByReplay:!1}}:e,Wp=(e=0)=>t=>{if(!(t.intro?.diskBuildQueued??!1)||!Rp(t))return t;let n=xp(t),r=Q(n),i=wp(t,n),a=Sp(t,n),o=!!t.intro?.diskBuildQueuedByReplay,s=o?a1(t,n):1/0;if(s<=0)return{...t,intro:{...t.intro,diskBuildQueued:!1,diskBuildQueuedByReplay:!1}};let c=i>=a,l=Zd(t,r),u=Math.max(0,l-pf(t,r)),d=Kd(t,r)*nf(t,r),f=Math.max(0,Math.min(a-i,s)),p=c?0:Math.min(Math.max(0,e)*d,u,f*n);if(!c&&!(p>0))return t;let m=i+p/n,h={...t.intro.poolBuffers,[r]:l-p};if(c||m>=a-1e-9){let{[n]:e,...r}=t.intro.diskProvisionPasses??{};return{...t,intro:{...t.intro,poolBuffers:c?t.intro.poolBuffers:h,diskProvisionPasses:r,disksBuiltTotal:{...t.intro.disksBuiltTotal,[n]:(t.intro.disksBuiltTotal?.[n]??0)+1},diskBuildQueued:!1,diskBuildQueuedByReplay:!1}}}let g=o&&Number.isFinite(s)&&m-i>=s-1e-9;return{...t,intro:{...t.intro,poolBuffers:h,diskProvisionPasses:{...t.intro.diskProvisionPasses,[n]:m},...g?{diskBuildQueued:!1,diskBuildQueuedByReplay:!1}:null}}},Gp=200,Kp=(e=0)=>t=>{if(!t.intro?.byteCreated)return t;if(!_p(t))return t.intro.lowerRebuild?{...t,intro:{...t.intro,lowerRebuild:null}}:t;let n=t.intro,r=Math.max(0,e),i=!1;for(let e=0;e<Gp;e+=1){let e={...t,intro:n};if(!_p(e))break;let a=xp(e),o=Q(a);if(wd(e,o)||Cd(e,o)||Yd(e,o)<a||n.diskBuild)break;let s=n.disksBuiltTotal?.[a]??0,c=n.disks?.[a]??0;if(s>=9&&c>=s)break;let l=Kd(e,o)*nf(e,o);if(!(l>0)||!Number.isFinite(l))break;let u=n.lowerRebuild?.size===a?n.lowerRebuild.progress:0,d=n.poolBuffers?.[o]??0,f=Math.max(0,d-pf(e,o)),p=Math.min(r*l,f,Math.max(0,1-u)*a);if(!(p>0))break;let m=u+p/a,h={...n.poolBuffers,[o]:d-p};if(r=Math.max(0,r-p/l),m<1-1e-9){n={...n,poolBuffers:h,lowerRebuild:{size:a,progress:m}},i=!0;break}n={...n,poolBuffers:h,disks:{...n.disks,[a]:c+1},disksBuiltTotal:{...n.disksBuiltTotal,[a]:Math.max(s,c+1)},lowerRebuild:null},i=!0}return i?{...t,intro:n}:t},qp=e=>t=>{let n=t.intro.diskBuild;if(!n)return t;let r=n.remainingSeconds-e;return r>1e-9?{...t,intro:{...t.intro,diskBuild:{...n,remainingSeconds:r}}}:{...t,intro:{...t.intro,diskBuild:null,disksBuiltTotal:{...t.intro.disksBuiltTotal,[n.size]:(t.intro.disksBuiltTotal?.[n.size]??0)+1}}}},Jp=e=>{let t=Am(e);return t?pp(t+1):e*10},Yp=e=>{let t=Q(e);return!!t&&Q(Jp(e))===t},Xp=(e,t)=>e.intro?.diskWriteCache?.[t]??null,Zp=e=>e?Number.isFinite(e.collectedBits)?Math.max(0,e.collectedBits):Math.max(0,e.segmentsCollected??0)*(e.sourceSize??0):0,Qp=e=>e?Array.isArray(e.transfers)?e.transfers:e.transferSize?[{size:e.transferSize,remainingSeconds:e.segmentRemainingSeconds??0,totalSeconds:e.segmentTotalSeconds??0}]:[]:[],$p=e=>e.totalSeconds>0?e.size*(1-e.remainingSeconds/e.totalSeconds):0,em=e=>{if(!e||e.segmentsCollected>=10)return 0;let t=e.sourceSize??0;if(!(t>0))return 0;let n=Math.max(0,Zp(e)-(e.segmentsCollected??0)*t),r=Qp(e).reduce((e,t)=>e+$p(t),0);return Math.min(1,Math.max(0,(n+r)/t))},tm=e=>!e||e.segmentsCollected<10||e.flushTotalSeconds<=0?0:1-e.flushRemainingSeconds/e.flushTotalSeconds,nm=(e,t)=>{let n=Xp(e,t);if(!n||n.segmentsCollected>=10)return!1;let r=Qp(n);return r.length>0&&r.every(t=>Cm(e,t.size))},rm=e=>{let t=Am(e);if(!t||t<=1)return null;let n=pp(t-1),r=Q(e);return r&&Q(n)===r?n:null},im=(e,t)=>!rm(t)||e.intro.diskBuild?.size===t||e.intro.diskWriteCache?.[t]?!1:(e.intro.disksBuiltTotal?.[t]??0)>(e.intro.disks?.[t]??0),am=(e,t,n=!1)=>({sourceSize:rm(t),segmentsCollected:0,collectedBits:0,transfers:[],flushRemainingSeconds:0,flushTotalSeconds:0,expedite:n}),om=(e,t)=>{if(!rm(t)||e.intro?.diskBuild?.size===t||(e.intro?.disksBuiltTotal?.[t]??0)<=(e.intro?.disks?.[t]??0))return!1;let n=Xp(e,t);return!n||!n.expedite&&n.segmentsCollected<10},sm=(e,t)=>!!Xp(e,t)?.expedite,cm=e=>t=>{if(!om(t,e))return t;let n=Xp(t,e);return{...t,intro:{...t.intro,diskWriteCache:{...t.intro.diskWriteCache??{},[e]:n?{...n,expedite:!0}:am(t,e,!0)}}}},lm=(e,t)=>{let n=e[t]??0;if(n<=1){let{[t]:n,...r}=e;return r}return{...e,[t]:n-1}},um=(e,t)=>{let n=Kd(e,Q(t))*5;return t/Math.max(n,Number.MIN_VALUE)},dm=(e,t,n,r)=>{let i=Q(t),a={};for(let[n,r]of Object.entries(e.intro.diskWriteCache??{}))if(Number(n)!==t)for(let e of Qp(r))a[e.size]=(a[e.size]??0)+1;for(let e of r)a[e.size]=(a[e.size]??0)+1;let o=[],s=n,c=yd(i).filter(e=>e<t).sort((e,t)=>t-e);for(let t of c){if(e.intro.diskBuild?.size===t||Cm(e,t))continue;let n=(e.intro.disks?.[t]??0)-(a[t]??0);for(;n>0&&t<=s*(1+1e-9);)o.push(t),s-=t,--n}return o},fm=1-1e-9,pm=(e,t)=>e.length===t.length&&e.every((e,n)=>e.size===t[n].size&&e.remainingSeconds===t[n].remainingSeconds),mm=e=>t=>{let n=t.intro,r=n.disks??{},i=n.poolFlushRecovery,a={...n.diskWriteCache??{}},o=!1,s=null;for(let e of Object.keys(a).map(Number)){let i=a[e];if(!i)continue;let c=Q(i.sourceSize);if(c===Q(e)||(i.segmentsCollected??0)>=10)continue;let l=Math.max(0,i.segmentsCollected??0),u=r[i.sourceSize]??0,d=Math.max(0,(n.disksBuiltTotal?.[i.sourceSize]??0)-u),f=Math.min(d,l);f>0&&(r={...r,[i.sourceSize]:u+f});let p=(l-f)*i.sourceSize;p>0&&c&&(s??={...n.poolBuffers??{}},s[c]=Math.min((s[c]??0)+p,Xd(t,c)));let{[e]:m,...h}=a;a=h,o=!0}let c={...t,intro:{...n}};Object.defineProperties(c.intro,{disks:{get:()=>r,enumerable:!0},diskWriteCache:{get:()=>a,enumerable:!0},poolBuffers:{get:()=>s??n.poolBuffers,enumerable:!0}});let l=Object.keys(n.disksBuiltTotal??{}).map(Number).sort((e,t)=>e-t);for(let e of l){let t=c;im(t,e)&&(a[e]=am(t,e),o=!0)}let u=Object.keys(a).map(Number).sort((e,t)=>+!!a[t]?.expedite-!!a[e]?.expedite||e-t);for(let l of u){let u=a[l];if(!u)continue;let d=Q(l),f=nf(t,d),p=(n.disksBuiltTotal?.[l]??0)>(r[l]??0);if((u.segmentsCollected??0)>=10){if(!p)continue;let t=u.flushRemainingSeconds-e*f;if(t>1e-9){t!==u.flushRemainingSeconds&&(a[l]={...u,flushRemainingSeconds:t},o=!0);continue}r={...r,[l]:(r[l]??0)+1},i=xd(i,l,r[l]);let{[l]:n,...s}=a;a=s,o=!0;continue}if(!p)continue;let m=u.sourceSize??rm(l);if(!(m>0))continue;let h=Qp(u),g=Zp(u),_=[];for(let t of h){if(Cm(c,t.size)){_.push(t);continue}let n=t.remainingSeconds-e*f;n>1e-9?_.push({...t,remainingSeconds:n}):(r[t.size]??0)>0&&(r=lm(r,t.size),g+=t.size)}if(d){let e=(s??n.poolBuffers??{})[d]??0,t=Math.max(0,e-pf(c,d)),r=Math.max(0,l-g);_.length>0&&t>=r&&(_=[]);let i=_.reduce((e,t)=>e+t.size,0),a=Math.min(t,Math.max(0,r-i));a>0&&(s??={...n.poolBuffers??{}},s[d]=e-a,g+=a)}if(u.expedite&&g<l*fm){let e=_.reduce((e,t)=>e+t.size,0);for(let n of dm(c,l,l-g-e,_)){let e=um(t,n);_.push({size:n,remainingSeconds:e,totalSeconds:e})}}let{transferSize:v,segmentRemainingSeconds:y,segmentTotalSeconds:b,...x}=u,S={...x,sourceSize:m,transfers:_};if(g>=l*fm){r={...r,[l]:(r[l]??0)+1},i=xd(i,l,r[l]);let{[l]:e,...t}=a;a=t,o=!0}else S.collectedBits=g,S.segmentsCollected=Math.min(9,Math.floor(g/m+1e-9)),S.collectedBits===u.collectedBits&&S.segmentsCollected===u.segmentsCollected&&Array.isArray(u.transfers)&&pm(S.transfers,u.transfers)&&S.flushRemainingSeconds===u.flushRemainingSeconds&&S.sourceSize===u.sourceSize||(a[l]=S,o=!0)}return o?{...t,intro:{...n,disks:r,diskWriteCache:a,poolFlushRecovery:i,...s?{poolBuffers:s}:null}}:t},hm=(e,t)=>e.intro?.diskReadCacheFlush?.[t]??null,gm=(e,t)=>{let n=t/8,r=Kd(e,Q(t))*2;return n/Math.max(r,Number.MIN_VALUE)},_m=e=>!e||e.totalSeconds<=0?0:1-e.remainingSeconds/e.totalSeconds,vm=(e,t)=>hm(e,t)?Cm(e,t):!1,ym=e=>Mm(e)===ti[0],bm=(e=0)=>t=>{let n=t.intro?.disksBuiltTotal??{},r=t.intro.diskBuild?.size,i={...t.intro.poolBuffers??{}},a=e=>i[e]??0,o={...t.intro.disks??{}},s={...t.intro.diskCache??{}},c={...t.intro.diskReadCacheFlush??{}},l=t.intro.poolFlushRecovery,u=!1,d=Od(t),f=e=>{if(!ym(e))return!1;let t=Q(e);return!!t&&t<=d};for(let e in s){let n=Number(e);if(f(n))continue;let r=Q(n);r&&(i[r]=Math.min(a(r)+s[n],Xd(t,r))),delete s[n],u=!0}for(let e in c){let t=Number(e);f(t)||(delete c[t],u=!0)}let p=[];for(let e=1;e<=d;e+=1)p.push(zh(e));let m=p.filter(e=>e!==r).sort((e,t)=>e-t);for(let e in c){let t=Number(e);(t===r||(n[t]??0)<=(o[t]??0))&&(delete c[t],u=!0)}for(let n of m){if(c[n])continue;let r=Q(n),o=s[n]??0,l=a(r);if(o<n&&l>0&&e>0){let a=e*Kd(t,r)*5*nf(t,r),c=Math.min(n-o,l,a);if(c>0){i[r]=l-c;let e=o+c;s[n]=n-e<=n*1e-9?n:e,u=!0}}}for(let e of m){if(c[e]||Xp(t,e))continue;let r=(n[e]??0)>(o[e]??0),i=s[e]??0;if(!r||i<e||Cm(t,e))continue;let a=gm(t,e);c[e]={remainingSeconds:a,totalSeconds:a},u=!0}let h=[];for(let e in c)h.push(Number(e));h.sort((e,t)=>e-t);let g={...t,intro:{...t.intro}};Object.defineProperties(g.intro,{poolBuffers:{get:()=>i,enumerable:!0},disks:{get:()=>o,enumerable:!0},diskCache:{get:()=>s,enumerable:!0},diskReadCacheFlush:{get:()=>c,enumerable:!0}});for(let r of h){let i=c[r];if(!i||Cm(g,r))continue;let a=i.remainingSeconds-e*nf(t,Q(r));if(a>1e-9){a!==i.remainingSeconds&&(c[r]={...i,remainingSeconds:a},u=!0);continue}let d=(n[r]??0)>(o[r]??0),f=s[r]??0;d&&f>=r&&(s[r]=f-r,o[r]=(o[r]??0)+1,l=xd(l,r,o[r])),delete c[r],u=!0}return u?{...t,intro:{...t.intro,poolBuffers:i,disks:o,diskCache:s,diskReadCacheFlush:c,poolFlushRecovery:l}}:t},xm=e=>{let t=Mm(e);return t?ti.indexOf(t)+1:null},Sm=(e,t)=>{let n=jm(t),r=xm(t);if(!n||!r)return;let i=q[n-1];if(i)return(e.purchaseLevels?.[i.id]??1)===r?i:void 0},Cm=(e,t)=>Sm(e,t)!==void 0,wm=(e,t)=>{let n=jm(t),r=xm(t);if(!n||!r)return!1;let i=q[n-1];return i?(e.purchaseLevels?.[i.id]??1)>r:!1},Tm=(e,t)=>Sm(e,t)?.name??null,Em=e=>t=>{if(!df(t,e))return t;let n=Sm(t,e),r=t.intro.disks[e],{[e]:i,...a}=t.intro.disks,o=r>1?{...t.intro.disks,[e]:r-1}:a;return Bu(n.id,zo(t))({...t,intro:{...t.intro,disks:o}})},Dm=e=>{let t=Object.keys(e.intro.disks??{}).map(Number).filter(t=>df(e,t)).sort((e,t)=>e-t)[0];return t===void 0?e:Em(t)(e)},Om=(e,t)=>{if(e<1||e>10)return null;let n=ti[t-1];return n===void 0?null:pp(Rh(e,n))},km=e=>{let t=e,n=!1;for(let e of q){if(Pn[e.id]>=Mo(t))continue;let r=t.purchaseLevels?.[e.id]??1;if(r!==1)continue;let i=Om(Pn[e.id]+1,1);if(i===null||df(t,i)||t.intro.diskBuild?.size===i)continue;let a=t.intro.diskCache?.[i]??0,o=Vo(e,r);if(!(o>0)||a<o)continue;let s=t.purchaseLevelProgress?.[e.id]??0,c=zo(t)-s,l=Math.min(c,Math.floor(a/o));if(l<=0)continue;let u=l*o,{[i]:d,...f}=t.intro.diskReadCacheFlush??{};t=Bu(e.id,l)({...t,intro:{...t.intro,diskCache:{...t.intro.diskCache,[i]:a-u},diskReadCacheFlush:f}}),n=!0}return n?t:e},Am=e=>{if(!(e>0)||!Number.isFinite(e))return null;let t=e/qr;if(t<1)return null;let n=Math.round(Math.log10(t))+1;return n<1||pp(n)!==e?null:n},jm=e=>{let t=Am(e);return!t||t>si?null:Math.floor((t-1)/ti.length)+1},Mm=e=>{let t=Am(e);return!t||t>si?null:ti[(t-1)%ti.length]},Nm=e=>oi[e-1]??null,Pm=(e,t)=>t<1||t>10?null:e.intro?.dataLakes?.[t]??Es(),Fm=(e,t)=>Pm(e,t)?.capacityLevel??0,Im=(e,t)=>Fm(e,t)>=3,Lm=(e,t)=>ci[Math.min(Fm(e,t),3)]+Math.max(0,Pm(e,t)?.resetCount??0)*ri,Rm=(e,t)=>{let n={};ti.forEach((t,r)=>{n[t]=r<e?ni[r]:0});let r=e>=3?Math.max(0,Math.trunc(Number(t))||0):0;return ii.forEach((e,t)=>{let i=Math.floor(r/(e/ri));n[e]=t===ii.length-1?i:Math.min(9,i)}),n},zm=(e,t)=>Math.min(t-1,ai.reduce((t,n)=>t+n*(e[n]??0),0)),Bm=e=>{let t=Math.max(0,Math.trunc(e)||0);return Object.fromEntries(ai.map((e,n)=>{let r=Math.floor(t/e);return[e,n===ai.length-1?r:r%10]}))},Vm=(e,t)=>Rm(Fm(e,t),Pm(e,t)?.resetCount??0),Hm=(e,t)=>zm(Vm(e,t),Lm(e,t)),Um=(e,t)=>Math.min(Lm(e,t),Hm(e,t)+1),Wm=(e,t)=>Bm(Pm(e,t)?.depositedUnits??0),Gm=(e,t)=>Pm(e,t)?.fillBits??0,Km=(e,t)=>{let n=zh(t);return n>0&&Gm(e,t)>=n},qm=(e,t)=>{let n=zh(t);return n>0?Math.min(1,Math.max(0,Gm(e,t)/n)):0},Jm=(e,t)=>Pm(e,t)?.lakeTransfer??null,Ym=(e,t)=>{let n=Jm(e,t);if(!n)return 0;let r=n.target*zh(t);return r>0?Math.min(1,Math.max(0,n.movedBits/r)):0},Xm=(e,t)=>(Pm(e,t)?.depositedUnits??0)+ +!!Km(e,t),Zm=(e,t)=>{let n=Pm(e,t),r=zh(t);return!n||!(r>0)?0:(n.depositedUnits??0)+(n.fillBits??0)/r+(n.lakeTransfer?.target??0)},Qm=(e,t)=>{let n=dh(t)(e);if(!(n>0)||!Number.isFinite(n))return 100;let r=Zm(e,t);return r>=n*(1-1e-9)&&Sh(e,t,n)!==null?100:Math.max(0,Math.min(99,Math.floor(r/n*100)))},$m=(e,t)=>dh(t)(e)<=Um(e,t),eh=(e,t)=>!Km(e,t),th=(e,t)=>{let n=Pm(e,t);if(!n||n.lakeTransfer||!Km(e,t))return null;let r=Vm(e,t),i=n.depositedUnits??0;if(i+1>=Lm(e,t))return null;let a=Bm(i);for(let e=ai.length-1;e>=0;--e){let t=ai[e];if(!((r[t]??0)<=(a[t]??0))&&i%t===t-1)return t}return null},nh=(e,t,n)=>Kd(e,t)*nf(e,t)*(n===1?2:5),rh=(e,t)=>{let n=Gm(e,t);return n>0&&n<zh(t)},ih=(e,t)=>{let n=Yd(e,t);return n>0&&Zd(e,t)>=n},ah=(e,t)=>!!Pm(e,t)?.acquiring,oh=(e,t)=>rh(e,t)?!0:ah(e,t)?Wh(e,t)&&!Gh(e,t,!0)&&Zd(e,t)>pf(e,t):ih(e,t),sh=e=>Cr.slice(0,qc(e.intro)).reduce((e,t)=>e+(t.lakeSpeed??0),0),ch=(e,t)=>Math.round((.1+.1*Math.max(0,Pm(e,t)?.resetCount??0)+sh(e))*1e6)/1e6,lh=(e,t)=>(e.intro?.disksBuiltTotal?.[zh(t)]??0)>0,uh=(e,t)=>(Pm(e,t)?.boostersUnlocked??!1)||lh(e,t),dh=e=>t=>{let n=Pm(t,e);return n?(n.purchased??0)+1:0},fh=(e,t)=>{let n=Yr[t-1];return!!n&&(e.intro?.[n.autoFlagField]??!1)},ph=(e,t)=>fh(e,t)?18:10,mh=(e,t)=>ph(e,ei.indexOf(t)+1),hh=(e,t)=>{let n=ei[t-1];return n?Math.max(0,ph(e,t)-(e.intro?.[n]??0)):0},gh=(e,t)=>{if(!fh(e,t))return 0;let n=Yr[t-1];if((e.intro?.[n.timerField]??0)>0)return 8;let r=ei[t-1],i=e.intro?.[r]??0;return Math.min(8,Math.max(0,i-10)+yh(e,t-1))},_h=(e,t)=>{let n=e.intro?.computeChargeSeconds?.[t];return Number.isFinite(n)&&n>=0?n:null},vh=(e,t)=>_h(e,t)!==null,yh=(e,t)=>{let n=_h(e,t);return n===null?0:Math.floor(+n+lo)},bh=()=>e=>e,xh=e=>t=>{let n=t.intro?.computeChargeSeconds,r=n?Object.keys(n):[];if(r.length===0)return t;let i={...n},a={...t.intro};for(let n of r){let r=Number(n),o=Yr[r],s=_h(t,r),c=o?a[o.inputField]??0:0;if(!o||s===null||c<8||(a[o.outputField]??0)>=mh({...t,intro:a},o.outputField)){delete i[n];continue}let l=s+e;if(Math.max(0,c-10)+Math.floor(+l+1e-9)<8){i[n]=l;continue}delete i[n];let u=a[o.outputField]??0,d=mh({...t,intro:a},o.outputField);u>=d||(a={...a,[o.inputField]:c-8,[o.outputField]:Math.max(u,Math.min(u+1,d))})}return{...t,intro:{...a,computeChargeSeconds:i}}},Sh=(e,t,n)=>{let r=Pm(e,t);if(!r||!(n>0))return null;let i=Wm(e,t),a=ai.map(e=>i[e]??0);Km(e,t)&&(a[0]+=1);let o=(e,t)=>{if(t===0)return!0;if(e===a.length-1)return t<=a[e];for(let n=t%10;n<=Math.min(a[e],t);n+=10)if(o(e+1,(t-n)/10))return!0;return!1};if((Vm(e,t)[1e3]??0)>0){let i=(r.depositedUnits??0)%ri,a=i+ +!!Km(e,t),s=n%ri,c=Math.min(a,n);for(let e=c-(c-s+ri)%ri;e>=s;e-=ri){let t=(n-e)/ri;if(o(ti.length,t)){let t=Math.max(0,e-i);return{depositedUnits:n-t,bufferUnits:t}}}return null}for(let e=n%10;e<=Math.min(a[0],n);e+=10)if(o(1,(n-e)/10)){let t=Math.max(0,e-(i[1]??0));return{depositedUnits:n-t,bufferUnits:t}}return null},Ch=(e,t)=>uh(e,t)&&hh(e,t)>0&&Sh(e,t,dh(t)(e))!==null,wh=(e,t)=>hh(e,t)<=0,Th=(e,t=1)=>n=>{let r=Pm(n,e);if(!r||!uh(n,e))return n;let i=ei[e-1];if(!i)return n;let a=hh(n,e);if(a<=0)return n;let o=r,s=0,c=n,l=Math.min(t,a);for(;s<l;){let t=(o.purchased??0)+1,n=Sh(c,e,t);if(n===null)break;o={...o,depositedUnits:(o.depositedUnits??0)-n.depositedUnits,fillBits:n.bufferUnits>0?0:o.fillBits??0,acquiring:!1,purchased:(o.purchased??0)+1},c={...c,intro:{...c.intro,dataLakes:{...c.intro.dataLakes,[e]:o}}},s+=1}if(s<=0)return n;let u=Lh(n.intro,e,i,s),d=o;return{...n,intro:{...n.intro,...u,dataLakes:{...n.intro.dataLakes,[e]:d}}}},Eh=(e,t)=>{let n=dh(t)(e);if(Sh(e,t,n)!==null)return 0;let r=zh(t);return Math.max(r,(n-Zm(e,t))*r)},Dh=(e,t)=>{if(vd(e,t)||!lh(e,t))return!1;let n=zh(t);return Eh(e,t)<=n*1e-9||dh(t)(e)>Um(e,t)||!eh(e,t)?!1:Zd(e,t)>0&&oh(e,t)},Oh=e=>t=>{if(!Dh(t,e))return t;let n=Eh(t,e),r=Zd(t,e),i=zh(e)-Gm(t,e),a=ah(t,e)&&!rh(t,e)?Math.max(0,r-pf(t,e)):r,o=Math.min(n,a,i);if(!(o>0))return t;let{unconsumedBits:s,...c}=Bh(t,t.intro.dataLakes,e,o),l=o-s;return{...t,intro:{...t.intro,poolBuffers:{...t.intro.poolBuffers,[e]:r-l},dataLakes:{...t.intro.dataLakes,[e]:c}}}},kh=(e,t)=>n=>{let r=Pm(n,e);return r?{...n,intro:{...n.intro,dataLakes:{...n.intro.dataLakes,[e]:{...r,autoConvertActive:t}}}}:n},Ah=(e,t)=>Pm(e,t)?.autoConvertActive??!1,jh=(e,t)=>!!Pm(e,t)?.boosterAuto||vd(e,t),Mh=(e,t)=>{let n=Pm(e,t);return!n||(n.autoConvertActive??!1)||n.boosterAuto||!uh(e,t)||!lh(e,t)?!1:hh(e,t)>0},Nh=(e,t)=>{let n=Pm(e,t);return!n||n.rebuilding||!vd(e,t)?!1:!n.lakeTransfer&&Xm(e,t)>=Lm(e,t)&&dh(t)(e)>Lm(e,t)},Ph=e=>t=>{if(!Nh(t,e))return t;let n=Pm(t,e),r=yd(e),i=e=>Object.fromEntries(Object.entries(e??{}).filter(([e])=>!r.includes(Number(e)))),a=(n.resetCount??0)+1,o=Math.min(2,Math.max(0,Number(t.intro.poolExponentBonuses?.[e])||0)),s=Math.min(2,Math.max(o+1,a)),c=Q(t.intro.diskBuild?.size)===e,l=Object.fromEntries(Object.entries(t.intro.diskWriteCache??{}).filter(([e,t])=>!r.includes(Number(e))&&!r.includes(Number(t?.sourceSize))));return sl({...t,intro:{...t.intro,poolExponentBonuses:{...t.intro.poolExponentBonuses,[e]:s},disks:i(t.intro.disks),disksBuiltTotal:i(t.intro.disksBuiltTotal),diskCache:i(t.intro.diskCache),diskReadCacheFlush:i(t.intro.diskReadCacheFlush),diskWriteCache:l,diskProvisionPasses:i(t.intro.diskProvisionPasses),diskBuild:c?null:t.intro.diskBuild,diskBuildQueued:!c&&t.intro.diskBuildQueued,diskBuildQueuedByReplay:!c&&t.intro.diskBuildQueuedByReplay,poolBuffers:{...t.intro.poolBuffers,[e]:0},dataLakes:{...t.intro.dataLakes,[e]:{...n,depositedUnits:0,fillBits:0,lakeTransfer:null,acquiring:!1,autoConvertActive:!1,resetCount:a,rebuilding:!0}},poolFlushRecovery:{...t.intro.poolFlushRecovery,[e]:{}},poolResetRebuildingCount:(t.intro.poolResetRebuildingCount??0)+1,poolResetCount:(t.intro.poolResetCount??0)+1}})},Fh=e=>t=>{let n=Pm(t,e);return n&&!n.autoConvertActive&&!n.boosterAuto&&Ch(t,e)?Th(e,1)(t):Mh(t,e)?kh(e,!0)(t):t},Ih=e=>{let t=e;for(let e=1;e<=10;e+=1){if(vd(t,e)&&!Pm(t,e)?.boosterAuto){let n=Pm(t,e);t={...t,intro:{...t.intro,dataLakes:{...t.intro.dataLakes,[e]:{...n,boosterAuto:!0}}}}}Pm(t,e)?.boosterAuto&&dh(e)(t)<=Lm(t,e)&&Ch(t,e)&&(t=Th(e,1)(t)),Ah(t,e)&&(hh(t,e)<=0?t=kh(e,!1)(t):lh(t,e)?Ch(t,e)?(t=Th(e,1)(t),t=kh(e,!1)(t)):t=Oh(e)(t):t=kh(e,!1)(t))}return t},Lh=(e,t,n,r=1)=>{let i=(e[n]??0)+r,a={[n]:i};return t===1&&(a.computeCoresEverEarned=(e.computeCoresEverEarned??0)+r,a.computeMergePageUnlocked=(e.computeMergePageUnlocked??!1)||a.computeCoresEverEarned>=8),a},Rh=(e,t)=>(e-1)*ti.length+ti.indexOf(t)+1,zh=e=>pp(Rh(e,ti[0])),Bh=(e,t,n,r)=>{let i=t[n]??Pm(e,n),a=zh(n),o=Math.min(a,Math.max(0,i.fillBits??0)),s=Math.max(0,a-o),c=Math.min(s,Math.max(0,r)),l=o+c,u=l>=a*(1-1e-12)?a:l;return{...i,fillBits:u,boostersUnlocked:(i.boostersUnlocked??!1)||u>=a,acquiring:(i.acquiring??!1)||c>0,unconsumedBits:Math.max(0,r-c)}},Vh=(e,t,n,r,i)=>{let a=Pm(e,t),o=Math.max(0,zh(t)-(a.fillBits??0)),s=Math.min(i,Math.max(0,n*r),o);if(!(s>0))return{lake:a,remainingBits:i,changed:!1};let{unconsumedBits:c,...l}=Bh(e,{[t]:a},t,s);return{lake:l,remainingBits:i-(s-c),changed:!0}},Hh=(e,t,n)=>{let r=Pm(e,t);if(!r||!lh(e,t))return r;let i=zh(t),a=r,o=Math.max(0,n);for(let n=0;n<8;n+=1){let n={...e,intro:{...e.intro,dataLakes:{...e.intro.dataLakes,[t]:a}}};if(!a.lakeTransfer){let e=th(n,t);if(e===null)break;a={...a,depositedUnits:(a.depositedUnits??0)-(e-1),fillBits:0,lakeTransfer:{target:e,movedBits:0}};continue}let{target:r,movedBits:s}=a.lakeTransfer,c=nh(n,t,r);if(!(c>0))break;let l=Math.max(0,r*i-s)/c;if(l<=o*(1+1e-9))o=Math.max(0,o-l),a={...a,depositedUnits:(a.depositedUnits??0)+r,lakeTransfer:null,boostersUnlocked:!0};else{a={...a,lakeTransfer:{target:r,movedBits:s+c*o}};break}}return a},Uh=e=>t=>{let n=null;for(let r=1;r<=10;r+=1){let i=Pm(t,r),a=Hh(t,r,e);a!==i&&t.intro?.dataLakes?.[r]&&(n??={...t.intro.dataLakes},n[r]=a)}return n?{...t,intro:{...t.intro,dataLakes:n}}:t},Wh=(e,t)=>yd(t).every(t=>(e.intro?.disks?.[t]??0)>=(e.intro?.disksBuiltTotal?.[t]??0)),Gh=(e,t,n=!1)=>{let r=e.intro??{};if(wd(e,t))return!0;if(_p(e)){let n=xp(e);if(Q(n)===t&&Yd(e,t)>=n)return!0}if(r.diskBuild&&Q(r.diskBuild.size)===t)return!0;let i=yd(t);return!n&&i.some(t=>wp(e,t)>0)?!0:!!r.diskBuildQueued&&i.includes(xp(e))},Kh=(e,t)=>!lh(e,t)||!eh(e,t)?!1:rh(e,t)?Zd(e,t)>0:(ah(e,t)||ih(e,t))&&Wh(e,t)&&!Gh(e,t,ah(e,t))&&Zd(e,t)>pf(e,t),qh=(e,t=null)=>n=>{if(!(e>0))return n;let r=Od(n),i=null,a=null;for(let o=1;o<=r;o+=1){if(t&&t.intro?.dataLakes?.[o]!==n.intro?.dataLakes?.[o]||!Kh(n,o))continue;let r=Zd(n,o),s=rh(n,o)?r:Math.max(0,r-pf(n,o));if(s<=0)continue;let c=Kd(n,o)*nf(n,o)*ch(n,o),{lake:l,remainingBits:u,changed:d}=Vh(n,o,c,e,s);d&&(i??={...n.intro.poolBuffers??{}},a??={...n.intro.dataLakes},i[o]=r-(s-u),a[o]=l)}return i?{...n,intro:{...n.intro,poolBuffers:i,dataLakes:a}}:n},Jh=(e,t)=>Zm(e,t)*zh(t),Yh=(e,t)=>pp(Rh(e,ti[t])),Xh=(e,t)=>{if(t<1||t>10||Im(e,t))return!1;let n=Yh(t,Fm(e,t));return(e.intro?.disksBuiltTotal?.[n]??0)>=9},Zh=(e,t)=>Xh(e,t),Qh=e=>t=>{if(!Zh(t,e))return t;let n=Pm(t,e);return{...t,intro:{...t.intro,dataLakes:{...t.intro.dataLakes,[e]:{...n,depositedUnits:0,fillBits:0,lakeTransfer:null,acquiring:!1,capacityLevel:Fm(t,e)+1}}}}},$h=e=>Math.max(e.intro?.capacity??0,e.intro?.foundryResetCaps?.capacity??0)>=Jr,eg=(e,t)=>{let n=Number(e.intro?.chargerUnlockProgress?.[t]??0);return Number.isFinite(n)?Math.max(0,Math.min(10,Math.floor(n))):0},tg=(e,t,n)=>r=>{if(r.intro?.[n])return r;let i=r.intro?.[e]??0,a=eg(r,n),o=Math.min(10-a,Math.floor(i/8));if(o>0){let t=a+o;return{...r,intro:{...r.intro,[e]:i-o*8,chargerUnlockProgress:{...r.intro?.chargerUnlockProgress??{},[n]:t},...t>=10?{[n]:!0}:{}}}}let s=r.intro?.[t]??0,c=Math.max(0,mh(r,t)-s),l=Math.min(c,Math.floor(i/8));return l<=0?r:{...r,intro:{...r.intro,[e]:i-l*8,[t]:s+l}}},ng=tg(`computeCores`,`computeNodes`,`autoMergeCoresIntoNode`),rg=tg(`computeNodes`,`computeClusters`,`autoMergeNodesIntoCluster`),ig=tg(`computeClusters`,`computeNetworks`,`autoMergeClustersIntoNetwork`),ag=tg(`computeNetworks`,`computeGrids`,`autoMergeNetworksIntoGrid`),og=tg(`computeGrids`,`computeFabrics`,`autoMergeGridsIntoFabric`),sg=tg(`computeFabrics`,`computeClouds`,`autoMergeFabricsIntoCloud`),cg=tg(`computeClouds`,`computeDatacenters`,`autoMergeCloudsIntoDatacenter`),lg=tg(`computeDatacenters`,`computeSupercomputers`,`autoMergeDatacentersIntoSupercomputer`),ug=tg(`computeSupercomputers`,`computeMegacomputers`,`autoMergeSupercomputersIntoMegacomputer`),dg=(e,t,n,r,i,a)=>o=>!(o.intro?.[n]??!1)||(o.intro?.[r]??0)>0||(o.intro?.[e]??0)<a||(o.intro?.[t]??0)>=mh(o,t)||!(i>0)?o:{...o,intro:{...o.intro,[e]:(o.intro?.[e]??0)-8,[r]:i}},fg=(e,t,n)=>r=>{let i=r.intro?.[t]??0;if(i<=0)return r;let a=i-e;return a>0?{...r,intro:{...r.intro,[t]:a}}:{...r,intro:{...r.intro,[t]:0,[n]:Math.max(r.intro?.[n]??0,Math.min(mh(r,n),(r.intro?.[n]??0)+1))}}},pg=(e,t,n,r,i,a)=>o=>{let s=o.intro?.[i]??0,c=!!o.intro?.[r]&&(o.computeAutoChargeEnabled??!0)&&!vh(o,a)&&(o.intro?.[t]??0)>=18;if(!(s>0)&&!c)return o;let l=mg(o,a),u=l>0&&s>l?{...o,intro:{...o.intro,[i]:l}}:o,d=c?dg(t,n,r,i,l,18)(u):u;return fg(e,i,n)(d)},mg=(e,t)=>{if(!Number.isInteger(t)||t<0||t>=Yr.length)return 0;let n=t+1,r=Kd(e,n);return!(r>0)||!Number.isFinite(r)?0:8*gm(e,pp((n-1)*ti.length+1))},hg=(e,t,n)=>!(e.intro?.[n]??!1)&&(e.intro?.[t]??0)>=10,gg=(e,t)=>n=>hg(n,e,t)?{...n,intro:{...n.intro,[e]:(n.intro?.[e]??0)-10,[t]:!0}}:n,_g=e=>e,vg=e=>pg(e,`computeCores`,`computeNodes`,`autoMergeCoresIntoNode`,`computeCoresMergeRemainingSeconds`,0),yg=gg(`computeNodes`,`autoMergeCoresIntoNode`),bg=_g,xg=e=>pg(e,`computeNodes`,`computeClusters`,`autoMergeNodesIntoCluster`,`computeNodesMergeRemainingSeconds`,1),Sg=gg(`computeClusters`,`autoMergeNodesIntoCluster`),Cg=_g,wg=e=>pg(e,`computeClusters`,`computeNetworks`,`autoMergeClustersIntoNetwork`,`computeClustersMergeRemainingSeconds`,2),Tg=gg(`computeNetworks`,`autoMergeClustersIntoNetwork`),Eg=_g,Dg=e=>pg(e,`computeNetworks`,`computeGrids`,`autoMergeNetworksIntoGrid`,`computeNetworksMergeRemainingSeconds`,3),Og=gg(`computeGrids`,`autoMergeNetworksIntoGrid`),kg=_g,Ag=e=>pg(e,`computeGrids`,`computeFabrics`,`autoMergeGridsIntoFabric`,`computeGridsMergeRemainingSeconds`,4),jg=gg(`computeFabrics`,`autoMergeGridsIntoFabric`),Mg=_g,Ng=e=>pg(e,`computeFabrics`,`computeClouds`,`autoMergeFabricsIntoCloud`,`computeFabricsMergeRemainingSeconds`,5),Pg=gg(`computeClouds`,`autoMergeFabricsIntoCloud`),Fg=_g,Ig=e=>pg(e,`computeClouds`,`computeDatacenters`,`autoMergeCloudsIntoDatacenter`,`computeCloudsMergeRemainingSeconds`,6),Lg=gg(`computeDatacenters`,`autoMergeCloudsIntoDatacenter`),Rg=_g,zg=e=>pg(e,`computeDatacenters`,`computeSupercomputers`,`autoMergeDatacentersIntoSupercomputer`,`computeDatacentersMergeRemainingSeconds`,7),Bg=gg(`computeSupercomputers`,`autoMergeDatacentersIntoSupercomputer`),Vg=_g,Hg=e=>pg(e,`computeSupercomputers`,`computeMegacomputers`,`autoMergeSupercomputersIntoMegacomputer`,`computeSupercomputersMergeRemainingSeconds`,8),Ug=gg(`computeMegacomputers`,`autoMergeSupercomputersIntoMegacomputer`),Wg=_g,Gg=[vg,xg,wg,Dg,Ag,Ng,Ig,zg,Hg],Kg=e=>Number.isInteger(e)&&e>=1&&e<=ei.length,qg=e=>Kg(e)?ei[e-1]:null,Jg=(e,t)=>{let n=Xr[e];return!n||!Kg(t)?0:n.multiplier},Yg=(e,t)=>{let n=Xr[e];return!n||!Kg(t)?0:n.durationSeconds},Xg=e=>{let t=e?.computeBoostType??null;if(!t||!Xr[t])return null;let n=e.computeBoostTierIndex??1,r=Kg(n)?n:1,i=Xr[t].durationSeconds,a=e.computeBoostRemainingSeconds??0,o=Math.max(1,Math.min(e.computeBoostStacks??1,Math.ceil(a/i)));return{type:t,queue:Array(o).fill(r),remainingSeconds:a-(o-1)*i}},Zg=e=>{let t=e?.computeBoosts??{},n=Xg(e),r=[];for(let e of Object.keys(Xr)){let i=t[e];Array.isArray(i?.queue)&&i.queue.length>0?r.push({type:e,queue:i.queue,remainingSeconds:i.remainingSeconds??0}):n?.type===e&&r.push(n)}return r},Qg=(e,t)=>Zg(e).find(e=>e.type===t)??null,$g=(e,t)=>{let n={};for(let e of t)e.queue.length>0&&(n[e.type]={queue:e.queue,remainingSeconds:e.remainingSeconds});let{computeBoostType:r,computeBoostTierIndex:i,computeBoostStacks:a,computeBoostRemainingSeconds:o,...s}=e.intro;return{...e,intro:{...s,computeBoosts:n}}},e_=e=>Zg(e).reduce((e,t)=>e+Xr[t.type].multiplier,0)||1,t_=(e,t)=>Zg(e).reduce((e,n)=>e+(n.queue[0]>=t?Xr[n.type].multiplier:0),0)||1,n_=e=>Zg(e).reduce((e,t)=>Math.max(e,t.queue[0]),0),r_=(e,t)=>1+Zg(e).reduce((e,n)=>e+(n.queue[0]>=t?Xr[n.type].poolBonusPercent??0:0),0)/100,i_=(e,t,n)=>{if(!Xr[t])return!1;let r=qg(n);return!r||(Qg(e.intro,t)?.queue.length??0)>=10?!1:(e.intro[r]??0)>=1},a_=(e,t,n)=>i_(e,t,n),o_=(e,t)=>{let n=Qg(e.intro,t);return!!n&&i_(e,t,n.queue[0])},s_=(e,t)=>o_(e,t),c_=(e,t)=>Math.max(0,(Qg(e.intro,t)?.queue.length??0)-1),l_=(e,t)=>c_(e,t)>0,u_=e=>t=>{if(!l_(t,e))return t;let n=Zg(t.intro),r=n.find(t=>t.type===e),i=qg(r.queue[r.queue.length-1]),a=$g(t,n.map(e=>e===r?{...e,queue:e.queue.slice(0,-1)}:e));return{...a,intro:{...a.intro,[i]:(t.intro[i]??0)+1}}},d_=(e,t)=>{let n=Qg(e.intro,t);return!!n&&n.queue.length===1},f_=e=>t=>d_(t,e)?$g(t,Zg(t.intro).filter(t=>t.type!==e)):t,p_=(e,t)=>n=>{if(!a_(n,e,t))return n;let r=qg(t),i=Zg(n.intro),a=i.find(t=>t.type===e),o;if(a){let e=a.queue.slice(),n=e.length;for(;n>1&&e[n-1]<t;)--n;e.splice(n,0,t),o={...a,queue:e}}else o={type:e,queue:[t],remainingSeconds:Yg(e,t)};let s=$g(n,[...i.filter(e=>e!==a),o]);return{...s,intro:{...s.intro,[r]:(n.intro[r]??0)-1}}},m_=e=>t=>s_(t,e)?K1(e,Qg(t.intro,e).queue[0])(t):t,h_=e=>t=>{let n=Zg(t.intro);if(n.length===0)return t;let r=[];for(let t of n){let n=t.queue,i=t.remainingSeconds-e;for(;i<=0&&n.length>0&&(n=n.slice(1),n.length!==0);)i+=Yg(t.type,n[0]);n.length>0&&r.push({type:t.type,queue:n,remainingSeconds:i})}return $g(t,r)},g_=e=>t=>(t.intro?.computeAutoBoostEnabled??!0)===!!e?t:{...t,intro:{...t.intro,computeAutoBoostEnabled:!!e}},__=e=>{let t=e.intro?.computeDefaultBoostType;return Object.hasOwn(Xr,t)?t:Zr},v_=e=>t=>!Object.hasOwn(Xr,e)||t.intro?.computeDefaultBoostType===e?t:{...t,intro:{...t.intro,computeDefaultBoostType:e}},y_=e=>{for(let t=ml(e);t>=1;t--)if(fh(e,t)&&a_(e,__(e),t))return t;return 0},b_=e=>{if(!(e.intro?.computeAutoBoostEnabled??!0)||Zg(e.intro).length>0)return e;let t=y_(e);return t?K1(__(e),t)(e):e},x_=(e,t)=>n=>(n.autobuyers[e]??null)===null?n:{...n,autobuyersEnabled:{...n.autobuyersEnabled,[e]:!!t}},S_=(e,t,n)=>n+ +(Do(e,`egressFees`)===t),C_=(e,t,n)=>{let r=S_(e,t,n);return Do(e,`burnRate`)===t?Ms(t,r):Ns(t,r)},w_=(e,t,n)=>Math.max(Ms(t,S_(e,t,n)),C_(e,t,n)+(t===co()?0:1)),T_=(e,t)=>{let n=e.tickspeedLevels?.[t]??1;if(Do(e,`clockGated`)===t||Do(e,`rateLimit`)===t&&n+1>4)return!0;if(Do(e,`daisyChain`)===t){let r=q[(Pn[t]??1)-1];if(n+1>(e.tickspeedLevels?.[r.id]??1))return!0}return!1},E_=e=>t=>{if(ql(t))return t;let n=Nn[e];if(!n||!Jl(t)(n))return t;let r=t.tickspeedLevels?.[e]??1;if(T_(t,e))return t;let i=C_(t,e,r+1),a=t.resources[n.id]??0;return a<w_(t,e,r+1)?t:sl({...t,resources:{...t.resources,[n.id]:Y(a-i)},owned:{...t.owned,[n.id]:Y(a-i)},tickspeedLevels:{...t.tickspeedLevels,[e]:r+1}})},D_=e=>1*((Pn[e]??0)+1),O_=e=>Math.max(0,Math.ceil(Math.log(xi/D_(e))/Math.log(bi))),k_=(e,t)=>Math.max(xi,D_(e)*bi**t),A_=(e,t)=>k_(t,e.autobuyerIntervalLevels?.[t]??0),j_=(e,t)=>Math.min(yi,Math.max(0,(e.autobuyerIntervalLevels?.[t]??0)-O_(t))),M_=(e,t)=>2**j_(e,t),N_=e=>O_(e)+yi,P_=e=>Hd[e%10]*1e3**Math.floor(e/10),F_=(e,t)=>{let n=1,r=Hd.indexOf(e);for(;r===-1&&n<e;)n*=10,r=Hd.indexOf(e/n);if(r===-1)throw Error(`siCleanSeriesCost: base ${e} is not a series rung × 10^k`);return n*P_(r+t)},I_=(e,t=q[0].id)=>((Pn[t]??0)+1)*F_(10,e),L_=(e,t,n)=>n<=.1&&n<t?Vc(e,`fastAutobuyerUpgrade`,1,`max`):e,R_=e=>t=>{if(ql(t)||Lo(t,`tierAutobuyer`,e)||!Nn[e]||t.autobuyers[e]==null)return t;let n=t.autobuyerIntervalLevels?.[e]??0;if(n>=N_(e))return t;let r=I_(n,e);if(Y(t.purge.points)<r)return t;let i=Wo(t),a={...i,purge:{...i.purge,points:i.purge.points-r},autobuyerIntervalLevels:{...i.autobuyerIntervalLevels,[e]:n+1}};return L_(a,A_(t,e),A_(a,e))},z_=e=>Math.max(0,Math.ceil(Math.log(xi/e)/Math.log(bi))),B_=e=>z_(Ci[e].baseSeconds),V_=(e,t)=>Math.max(xi,Ci[t].baseSeconds*bi**(e.automationIntervalLevels?.[t]??0)),H_=(e,t)=>F_(Ci[e].baseCost,t),U_=(e,t)=>t===`speedUp`?!!e.autoGlobalTickspeed:t===`scaleUp`?!!e.autoScaleUp:t===`restage`?!!e.autoXpTickspeed:t===`overclock`?!!e.autoOverclock:t===`purge`&&(e.autoPurge??null)!==null,W_=U_,G_=e=>t=>{if(!Ci[e]||ql(t)||Lo(t,`global`,e)||!U_(t,e))return t;let n=t.automationIntervalLevels?.[e]??0;if(n>=B_(e))return t;let r=H_(e,n);if(Y(t.purge.points)<r)return t;let i=Wo(t),a={...i,purge:{...i.purge,points:i.purge.points-r},automationIntervalLevels:{...i.automationIntervalLevels,[e]:n+1}};return e===`speedUp`?L_(a,V_(t,e),V_(a,e)):a},K_=()=>z_(wi.baseSeconds),q_=(e,t)=>Math.max(xi,wi.baseSeconds*bi**(e.tierTickspeedIntervalLevels?.[t]??0)),J_=(e,t=q[0].id)=>((Pn[t]??0)+1)*F_(wi.baseCost,e),Y_=e=>t=>{if(ql(t)||Lo(t,`tierTickspeed`,e)||!Nn[e]||!t.tierTickspeedAutobuyer?.[e])return t;let n=t.tierTickspeedIntervalLevels?.[e]??0;if(n>=K_())return t;let r=J_(n,e);if(Y(t.purge.points)<r)return t;let i=Wo(t),a={...i,purge:{...i.purge,points:i.purge.points-r},tierTickspeedIntervalLevels:{...i.tierTickspeedIntervalLevels,[e]:n+1}};return L_(a,q_(t,e),q_(a,e))},X_=e=>t=>({...t,computeAutoChargeEnabled:!!e}),Z_=e=>t=>t.autoOverclock?{...t,autoOverclockEnabled:!!e}:t,Q_=(e,t)=>n=>n.tierTickspeedAutobuyer?.[e]?{...n,tierTickspeedAutobuyerEnabled:{...n.tierTickspeedAutobuyerEnabled,[e]:!!t}}:n,$_=e=>t=>(t.autoPurge??null)===null?t:{...t,autoPurgeEnabled:!!e},e1=e=>{if(ql(e)||Eo(e,`clockSpeedDisabled`)||!Us(e))return e;let t=Bs(e),n=e.resources.base??0;if(n<t)return e;let r=(e.globalTickspeedMultiplier??0)+1,i={...Ws(e),resources:{...e.resources,[Bn]:n-t},globalTickspeedMultiplier:r,accelerateBoughtThisCycle:!0};return r===10&&!Rs(e)?sl(i):i},t1=e=>{let t=e?.disksBuiltTotal??{},n={};for(let[e,r]of Object.entries(t)){let t=Math.max(0,Math.floor(Y(r)));t>0&&(n[e]=t)}let r=e?.diskBuild?.size;if(r!=null){let e=String(r);n[e]=(n[e]??0)+1}let i=e?.diskProvisionPasses??{},a={};for(let[e,t]of Object.entries(i)){let n=Math.max(0,Math.floor(Y(t)));n>0&&(a[e]=n)}let o={};for(let[t,n]of Object.entries(e?.dataLakes??{})){let e=Math.max(0,Math.floor(Y(n?.capacityLevel??0))),r=Math.max(0,Math.floor(Y(n?.purchased??0)));(e>0||r>0)&&(o[t]={capacityLevel:e,purchased:r})}return{lakes:o,byteCreated:e?.byteCreated===!0,disksBuiltTotal:n,diskProvisionPasses:a,capacity:Math.max(8,Y(e?.capacity??8)),speedCapacity:Math.max(8,Y(e?.speedCapacity??e?.capacity??8))}},n1=(e,t)=>{let n=e??t1(null),r=t??t1(null),i={},a={},o=new Set([...Object.keys(n.disksBuiltTotal??{}),...Object.keys(r.disksBuiltTotal??{}),...Object.keys(n.diskProvisionPasses??{}),...Object.keys(r.diskProvisionPasses??{})]);for(let e of o){let t=n.disksBuiltTotal?.[e]??0,o=r.disksBuiltTotal?.[e]??0,s=n.diskProvisionPasses?.[e]??0,c=r.diskProvisionPasses?.[e]??0,l=t>o||t===o&&s>=c,u=l?t:o,d=l?s:c;u>0&&(i[e]=u),d>0&&(a[e]=d)}let s={};for(let e of new Set([...Object.keys(n.lakes??{}),...Object.keys(r.lakes??{})]))s[e]={capacityLevel:Math.max(n.lakes?.[e]?.capacityLevel??0,r.lakes?.[e]?.capacityLevel??0),purchased:Math.max(n.lakes?.[e]?.purchased??0,r.lakes?.[e]?.purchased??0)};let c=Math.max(n.capacity??8,r.capacity??8);return{lakes:s,byteCreated:n.byteCreated||r.byteCreated,disksBuiltTotal:i,diskProvisionPasses:a,capacity:c,speedCapacity:Math.min(qu(c),Math.max(n.speedCapacity??n.capacity??8,r.speedCapacity??r.capacity??8))}},r1=(e,t)=>{let n=xp(e),r=e.intro?.disksBuiltTotal?.[n]??0,i=t.disksBuiltTotal?.[String(n)]??t.disksBuiltTotal?.[n]??0;return r<i?!0:r>i?!1:wp(e,n)<(t.diskProvisionPasses?.[String(n)]??t.diskProvisionPasses?.[n]??0)},i1=e=>{let t=e.intro,n=t?.foundryResetCaps;return n?{compile:!(!n.byteCreated||t.byteCreated),capacity:(n.capacity??0)>(t.capacity??0),bitrate:!Wu(t)&&(n.speedCapacity??n.capacity??0)>(t.speedCapacity??t.capacity??0),provision:!_p(e)&&r1(e,n)}:{compile:!1,capacity:!1,bitrate:!1,provision:!1}},a1=(e,t)=>{let n=e.intro?.foundryResetCaps;if(!n||(e.intro?.disksBuiltTotal?.[t]??0)!==(n.disksBuiltTotal?.[String(t)]??n.disksBuiltTotal?.[t]??0))return 1/0;let r=wp(e,t),i=n.diskProvisionPasses?.[String(t)]??n.diskProvisionPasses?.[t]??0;return Math.max(0,i-r)},o1=e=>{let t=e.intro?.foundryResetCaps;if(!t)return e;let n=e,r=!1;if(t.byteCreated&&!n.intro.byteCreated){let e=gd(n);e!==n&&(n=e,r=!0)}if(!_p(n)&&r1(n,t)){let e=Vp(n);e!==n&&(n=e.intro?.diskBuildQueued?{...e,intro:{...e.intro,diskBuildQueuedByReplay:!0}}:e,r=!0)}if(!n.intro?.capacityUpgradeQueued&&!n.intro?.speedUpgradeQueued){let e=!Wu(n.intro)&&(t.speedCapacity??t.capacity??0)>(n.intro?.speedCapacity??n.intro?.capacity??0),i=(t.capacity??0)>(n.intro?.capacity??0),a=n;e&&(a=Cf(n)),a===n&&i&&(a=jf(n)),a!==n&&(n=a,r=!0)}for(let[e,i]of Object.entries(t.lakes??{})){let t=Number(e);if((Pm(n,t)?.purchased??0)<(i.purchased??0)&&Ch(n,t)){let e=Th(t,(i.purchased??0)-(Pm(n,t)?.purchased??0))(n);e!==n&&(n=e,r=!0)}if(((Pm(n,t)?.purchased??0)>=(i.purchased??0)||wh(n,t)||dh(t)(n)>Lm(n,t))&&Fm(n,t)<(i.capacityLevel??0)){let e=Qh(t)(n);e!==n&&(n=e,r=!0)}}return r?n:e},s1=e=>{let t=Os().intro,n=e.intro??{},r=n1(n.foundryResetCaps,t1(n)),i={...t.dataLakes},a=t=>fh(e,t);for(let[e,t]of Object.entries(i)){let o=n.dataLakes?.[e],s=a(Number(e)),c=s?0:o?.purchased??0;i[e]={...t,boosterAuto:o?.boosterAuto??!1,purchased:c},!s&&r.lakes[e]&&(r.lakes[e].purchased=c)}let o=[...ei.filter((e,t)=>!a(t+1)),...Yr.map(({autoFlagField:e})=>e),`computeCoresEverEarned`,`computeMergePageUnlocked`,`chargerUnlockProgress`,`computeDefaultBoostType`,`computeAutoBoostEnabled`],s=Object.fromEntries(o.map(e=>[e,n[e]??t[e]])),c=Object.fromEntries(Zg(n).map(({type:e,queue:t,remainingSeconds:n})=>[e,{queue:t,remainingSeconds:n}]));return{...e,intro:{...t,...s,computeBoosts:c,dataLakes:i,mainGameUnlocked:n.mainGameUnlocked===!0,foundryResetCaps:r,foundrySpeedSelection:n.foundrySpeedSelection??null,poolFoundrySpeedSelections:n.poolFoundrySpeedSelections??{},foundrySpeedSavedAtMs:n.foundrySpeedSavedAtMs??null,foundrySpeedPracticeScope:n.foundrySpeedPracticeScope??null,unlockedDiskSteps:Vu(n),poolExponentBonuses:{...n.poolExponentBonuses??{}},bitrateGainLevel:n.bitrateGainLevel}}},c1=[`resources`,`owned`,`purchased`,`purchaseLevels`,`purchaseLevelProgress`,`tickspeedLevels`,`tierProductionAccumulators`,`autobuyerAttemptBudgets`,`automationAttemptBudgets`,`tierTickspeedAttemptBudgets`,`autoPurgeAttemptBudget`,`computeFlopsAutobuyerAttemptBudgets`,`lastTierLevelCreditTimer`,`accelerateBoughtThisCycle`,`overclockFastCapExceeded`,`manualPurchaseThisCycle`,`globalTickspeedMultiplier`,`scaleUpCount`,`scaleUpTierCounts`,`scaleUpTargetTierIndex`,`overclockLastClaimCompletedLevels`,`lastTierXpConsumed`,`everUnlockedTierIds`],l1=[`xp`,`highestMilestone`,`cycleSeconds`,`remindMeLaterWait`],u1=(e,t)=>Object.fromEntries(t.filter(t=>Object.hasOwn(e??{},t)).map(t=>[t,e[t]])),d1=e=>Object.fromEntries(Zg(e).map(({type:e,queue:t,remainingSeconds:n})=>[e,{queue:t,remainingSeconds:n}])),f1=(e,t)=>({challengeId:t,factory:u1(e,c1),purge:u1(e.purge,l1),dividendCycleSeconds:e.purge.dividend?.cycleSeconds??null,cumulativeBoost:e.computeFlops?.cumulativeBoost??{},computeBoosts:d1(e.intro)}),p1=(e,t)=>{let n=e=>e&&typeof e==`object`&&!Array.isArray(e),r=e=>Number.isFinite(e)&&e>=0;if(!Co(t)||e?.challengeId!==t||!n(e.factory?.resources)||!r(e.factory.resources.base)||!n(e.factory.owned)||!n(e.purge))return null;let i=Os();i.overclockFastCapExceeded=T1(e.factory);let a=(e,t)=>typeof t==`boolean`?typeof e==`boolean`?e:t:t===null?r(e)?e:null:typeof t==`number`?r(e)?e:t:Object.fromEntries(Object.entries(t).map(([t,n])=>[t,a(e?.[t],n)]));return{challengeId:t,factory:Object.fromEntries(c1.map(t=>[t,a(e.factory[t],i[t])])),purge:{xp:a(e.purge.xp,i.purge.xp),highestMilestone:a(e.purge.highestMilestone,i.purge.highestMilestone),cycleSeconds:a(e.purge.cycleSeconds,i.purge.cycleSeconds),remindMeLaterWait:null},dividendCycleSeconds:a(e.dividendCycleSeconds,null),cumulativeBoost:a(e.cumulativeBoost,i.computeFlops.cumulativeBoost),computeBoosts:Object.fromEntries(Zg({computeBoosts:e.computeBoosts}).filter(({queue:e,remainingSeconds:t})=>e.length<=10&&e.every(Kg)&&r(t)).map(({type:e,queue:t,remainingSeconds:n})=>[e,{queue:t,remainingSeconds:n}]))}},m1=(e,t)=>{let n=e.challenges.pausedFactory;return n?{...t,...n.factory,purge:{...t.purge,...n.purge,dividend:{...t.purge.dividend,cycleSeconds:n.dividendCycleSeconds}},computeFlops:{...t.computeFlops,cumulativeBoost:n.cumulativeBoost},intro:{...t.intro,computeBoosts:n.computeBoosts}}:hc(t,e)},h1=e=>{if(Y(e.resources.base)<Fo(e))return e;let t=wo(e);if(!t)return hc(y1(e,!0),e);let n=To(e,t.id),r=Y(e.challenges.activeSeconds),i=e.challenges.bestSeconds?.[t.id];return m1(e,{...y1(e,!n),challenges:{...e.challenges,active:null,pausedFactory:null,activeSeconds:0,run:Cs(),completed:{...e.challenges.completed,[t.id]:!0},bestSeconds:{...e.challenges.bestSeconds,[t.id]:i===void 0?r:Math.min(i,r)}}})},g1=e=>t=>{if(!Co(e)||wo(t)||!zl(t,e))return t;let n={...Os().challenges,...t.challenges};return sl({...y1(t,!1),challenges:{...n,active:e,activeSeconds:0,enteredCount:n.enteredCount+1,run:Cs(),pausedFactory:f1(t,e)}})},_1=e=>wo(e)?sl(m1(e,{...y1(e,!1),challenges:{...e.challenges,active:null,activeSeconds:0,exitedCount:e.challenges.exitedCount+1,run:Cs(),pausedFactory:null}})):e,v1=e=>{if(!e.intro?.mainGameUnlocked||ql(e))return e;let t=D1(e,hu(hc(y1(e,!1),e)),`abandon`);return wo(e)?{...t,challenges:{...e.challenges,activeSeconds:0,run:Cs()}}:t},y1=(e,t)=>{let n=e.prestigeDoublePpLevel??0,r=Fl(e),i=t?cu(e.resources[Bn],n,r):0,a=Os(),o=e.purge.count+ +!!t,s={id:`p${o}-${Date.now()}`,at:Date.now(),purgeNumber:o,pointsAwarded:i,moneyBits:Y(e.resources[Bn])},c=e.prestigeMuseum??a.prestigeMuseum,l=(t?[s,...c.history??[]]:c.history??[]).slice(0,20),u=new Set(l.map(e=>e.id)),d=(c.pinnedIds??[]).filter(e=>u.has(e));return Is({...a,challenges:e.challenges??a.challenges,achievements:e.achievements??a.achievements,guides:zc(e)?{...Ws(e).guides??a.guides,scaleUpRevealed:!0}:Ws(e).guides??a.guides,daily:e.daily??a.daily,hackathon:e.hackathon??a.hackathon,prestigeMuseum:{history:l,pinnedIds:d},intro:{...a.intro,mainGameUnlocked:e.intro?.mainGameUnlocked??a.intro.mainGameUnlocked,capacity:e.intro?.capacity??a.intro.capacity,byteCreated:e.intro?.byteCreated??a.intro.byteCreated,foundrySpeedSelection:e.intro?.foundrySpeedSelection??null,poolFoundrySpeedSelections:e.intro?.poolFoundrySpeedSelections??{},foundrySpeedSavedAtMs:e.intro?.foundrySpeedSavedAtMs??null,foundrySpeedPracticeScope:e.intro?.foundrySpeedPracticeScope??null,bits:e.intro?.bits??a.intro.bits,bitsRemainder:e.intro?.bitsRemainder??0,byteCreditRemainder:e.intro?.byteCreditRemainder??0,foundryResetCaps:e.intro?.foundryResetCaps??a.intro.foundryResetCaps,poolExponentBonuses:{...e.intro?.poolExponentBonuses??{}},bitrateGainLevel:e.intro?e.intro.bitrateGainLevel:a.intro.bitrateGainLevel,disks:e.intro?.disks??a.intro.disks,disksBuiltTotal:e.intro?.disksBuiltTotal??a.intro.disksBuiltTotal,diskCache:e.intro?.diskCache??a.intro.diskCache,diskBuild:e.intro?.diskBuild??a.intro.diskBuild,diskProvisionPasses:e.intro?.diskProvisionPasses??a.intro.diskProvisionPasses,diskBuildQueued:e.intro?.diskBuildQueued??a.intro.diskBuildQueued,diskBuildQueuedByReplay:e.intro?.diskBuildQueuedByReplay??a.intro.diskBuildQueuedByReplay,capacityUpgradeQueued:e.intro?.capacityUpgradeQueued??a.intro.capacityUpgradeQueued,capacityUpgradeProgress:e.intro?.capacityUpgradeProgress??a.intro.capacityUpgradeProgress,speedCapacity:e.intro?.speedCapacity,unlockedDiskSteps:Vu(e.intro),speedUpgradeQueued:e.intro?.speedUpgradeQueued??a.intro.speedUpgradeQueued,speedUpgradeProgress:e.intro?.speedUpgradeProgress??a.intro.speedUpgradeProgress,poolBuffers:e.intro?.poolBuffers??a.intro.poolBuffers,lowerRebuild:e.intro?.lowerRebuild??a.intro.lowerRebuild,diskReadCacheFlush:e.intro?.diskReadCacheFlush??a.intro.diskReadCacheFlush,diskWriteCache:e.intro?.diskWriteCache??a.intro.diskWriteCache,dataLakes:e.intro?.dataLakes??a.intro.dataLakes,poolResetCount:e.intro?.poolResetCount??a.intro.poolResetCount,poolResetRebuildingCount:e.intro?.poolResetRebuildingCount??a.intro.poolResetRebuildingCount,poolFlushRecovery:e.intro?.poolFlushRecovery??a.intro.poolFlushRecovery,computeCores:e.intro?.computeCores??a.intro.computeCores,computeCoresEverEarned:e.intro?.computeCoresEverEarned??a.intro.computeCoresEverEarned,computeNodes:e.intro?.computeNodes??a.intro.computeNodes,computeClusters:e.intro?.computeClusters??a.intro.computeClusters,computeNetworks:e.intro?.computeNetworks??a.intro.computeNetworks,computeGrids:e.intro?.computeGrids??a.intro.computeGrids,computeFabrics:e.intro?.computeFabrics??a.intro.computeFabrics,computeClouds:e.intro?.computeClouds??a.intro.computeClouds,computeDatacenters:e.intro?.computeDatacenters??a.intro.computeDatacenters,computeSupercomputers:e.intro?.computeSupercomputers??a.intro.computeSupercomputers,computeMegacomputers:e.intro?.computeMegacomputers??a.intro.computeMegacomputers,computeMergePageUnlocked:e.intro?.computeMergePageUnlocked??a.intro.computeMergePageUnlocked,chargerUnlockProgress:{...e.intro?.chargerUnlockProgress??{}},autoMergeCoresIntoNode:e.intro?.autoMergeCoresIntoNode??a.intro.autoMergeCoresIntoNode,autoMergeNodesIntoCluster:e.intro?.autoMergeNodesIntoCluster??a.intro.autoMergeNodesIntoCluster,autoMergeClustersIntoNetwork:e.intro?.autoMergeClustersIntoNetwork??a.intro.autoMergeClustersIntoNetwork,autoMergeNetworksIntoGrid:e.intro?.autoMergeNetworksIntoGrid??a.intro.autoMergeNetworksIntoGrid,autoMergeGridsIntoFabric:e.intro?.autoMergeGridsIntoFabric??a.intro.autoMergeGridsIntoFabric,autoMergeFabricsIntoCloud:e.intro?.autoMergeFabricsIntoCloud??a.intro.autoMergeFabricsIntoCloud,autoMergeCloudsIntoDatacenter:e.intro?.autoMergeCloudsIntoDatacenter??a.intro.autoMergeCloudsIntoDatacenter,autoMergeDatacentersIntoSupercomputer:e.intro?.autoMergeDatacentersIntoSupercomputer??a.intro.autoMergeDatacentersIntoSupercomputer,autoMergeSupercomputersIntoMegacomputer:e.intro?.autoMergeSupercomputersIntoMegacomputer??a.intro.autoMergeSupercomputersIntoMegacomputer,computeDefaultBoostType:e.intro?.computeDefaultBoostType??a.intro.computeDefaultBoostType,computeAutoBoostEnabled:e.intro?.computeAutoBoostEnabled??a.intro.computeAutoBoostEnabled,computeCoresMergeRemainingSeconds:e.intro?.computeCoresMergeRemainingSeconds??a.intro.computeCoresMergeRemainingSeconds,computeNodesMergeRemainingSeconds:e.intro?.computeNodesMergeRemainingSeconds??a.intro.computeNodesMergeRemainingSeconds,computeClustersMergeRemainingSeconds:e.intro?.computeClustersMergeRemainingSeconds??a.intro.computeClustersMergeRemainingSeconds,computeNetworksMergeRemainingSeconds:e.intro?.computeNetworksMergeRemainingSeconds??a.intro.computeNetworksMergeRemainingSeconds,computeGridsMergeRemainingSeconds:e.intro?.computeGridsMergeRemainingSeconds??a.intro.computeGridsMergeRemainingSeconds,computeFabricsMergeRemainingSeconds:e.intro?.computeFabricsMergeRemainingSeconds??a.intro.computeFabricsMergeRemainingSeconds,computeCloudsMergeRemainingSeconds:e.intro?.computeCloudsMergeRemainingSeconds??a.intro.computeCloudsMergeRemainingSeconds,computeDatacentersMergeRemainingSeconds:e.intro?.computeDatacentersMergeRemainingSeconds??a.intro.computeDatacentersMergeRemainingSeconds,computeSupercomputersMergeRemainingSeconds:e.intro?.computeSupercomputersMergeRemainingSeconds??a.intro.computeSupercomputersMergeRemainingSeconds,computeBoosts:t&&!nc(e)?d1(e.intro):{}},autobuyers:e.autobuyers??a.autobuyers,autobuyersEnabled:e.autobuyersEnabled??a.autobuyersEnabled,autobuyerIntervalLevels:e.autobuyerIntervalLevels??a.autobuyerIntervalLevels,automationIntervalLevels:e.automationIntervalLevels??a.automationIntervalLevels,tierTickspeedIntervalLevels:e.tierTickspeedIntervalLevels??a.tierTickspeedIntervalLevels,tierTickspeedAutobuyer:e.tierTickspeedAutobuyer??a.tierTickspeedAutobuyer,tierTickspeedAutobuyerEnabled:e.tierTickspeedAutobuyerEnabled??a.tierTickspeedAutobuyerEnabled,autoPurge:e.autoPurge??a.autoPurge,autoPurgeEnabled:e.autoPurgeEnabled??a.autoPurgeEnabled,autoPurgeSettings:e.autoPurgeSettings??a.autoPurgeSettings,prestigeDoublePpLevel:e.prestigeDoublePpLevel??a.prestigeDoublePpLevel,autoScaleUp:e.autoScaleUp??a.autoScaleUp,autoScaleUpEnabled:e.autoScaleUpEnabled??a.autoScaleUpEnabled,autoXpTickspeed:e.autoXpTickspeed??a.autoXpTickspeed,autoXpTickspeedEnabled:e.autoXpTickspeedEnabled??a.autoXpTickspeedEnabled,autoOverclock:e.autoOverclock??a.autoOverclock,autoOverclockEnabled:e.autoOverclockEnabled??a.autoOverclockEnabled,computeAutoChargeEnabled:e.computeAutoChargeEnabled??a.computeAutoChargeEnabled,computeAutoBoostUnlocked:e.computeAutoBoostUnlocked??a.computeAutoBoostUnlocked,playtimeBonusUnlocked:e.playtimeBonusUnlocked??a.playtimeBonusUnlocked,buyMaxUnlocked:e.buyMaxUnlocked??a.buyMaxUnlocked,sleepModeCapLevel:e.sleepModeCapLevel??a.sleepModeCapLevel,cacheWarmUnlocked:e.cacheWarmUnlocked??a.cacheWarmUnlocked,autobuyerJumpStartUnlocked:e.autobuyerJumpStartUnlocked===!0,scaleUpHeadStartLevel:uc(e),factoryTuning:ka(e),prestigeSpeedBonusUnlocked:e.prestigeSpeedBonusUnlocked??a.prestigeSpeedBonusUnlocked,speedBonusGrandfathered:e.speedBonusGrandfathered??a.speedBonusGrandfathered,activePlaySeconds:e.activePlaySeconds??a.activePlaySeconds,autoGlobalTickspeed:e.autoGlobalTickspeed??a.autoGlobalTickspeed,autoGlobalTickspeedEnabled:e.autoGlobalTickspeedEnabled??a.autoGlobalTickspeedEnabled,era:e.era??a.era,eons:e.eons??a.eons,hyperscalerCount:e.hyperscalerCount??a.hyperscalerCount,eonsUpgrades:e.eonsUpgrades??a.eonsUpgrades,computeFlopsAutobuyers:e.computeFlopsAutobuyers??a.computeFlopsAutobuyers,computeFlopsAutobuyersEnabled:e.computeFlopsAutobuyersEnabled??a.computeFlopsAutobuyersEnabled,computeFlops:{pageUnlocked:!!e.computeFlops?.pageUnlocked||Y(e.purge.points)+i>=100,owned:e.computeFlops?.owned??a.computeFlops.owned,cumulativeBoost:a.computeFlops.cumulativeBoost},purge:{...a.purge,points:Y(e.purge.points)+i,count:o,unboundedUnlocked:r,highestAward:Math.max(Y(e.purge.highestAward??0),i),dividend:{...e.purge.dividend??a.purge.dividend,cycleSeconds:0}}})},b1=e=>t=>{let n=t.prestigeMuseum??{history:[],pinnedIds:[]};return!(n.history??[]).some(t=>t.id===e)||(n.pinnedIds??[]).includes(e)||(n.pinnedIds??[]).length>=10?t:{...t,prestigeMuseum:{history:n.history??[],pinnedIds:[...n.pinnedIds??[],e]}}},x1=e=>t=>{let n=t.prestigeMuseum??{history:[],pinnedIds:[]};return(n.pinnedIds??[]).includes(e)?{...t,prestigeMuseum:{history:n.history??[],pinnedIds:(n.pinnedIds??[]).filter(t=>t!==e)}}:t},S1=(e,t)=>t!==e&&Eo(t,`bitRot`)?Hl(t,{cycleSeconds:0}):t,C1=(e,t)=>t===e?t:xc(t),w1=e=>!Eo(e,`overclockDisabled`)&&(Ol(e)!==null||(e.purchaseLevels?.[Z(e).id]??1)-1>=El(e)),T1=e=>typeof e.overclockFastCapExceeded==`boolean`?e.overclockFastCapExceeded:Ol(e)!==null,E1=e=>!T1(e)&&(e.scaleUpCount??0)<=10,D1=(e,t,n)=>t===e||nc(e)?t:{...t,era:{...t.era,resetTrends:Wa(e.era?.resetTrends,n,{clock:Y(e.purge?.cycleSeconds??0),purge:jc(e)+1,scaleUps:Y(e.scaleUpCount??0),overclocked:Ol(e)!==null,restaged:Y(e.lastTierXpConsumed??0)>0})}},O1=(e,t)=>{let n=D1(e,S1(e,C1(e,P1(e))),`scaleUp`);if(n===e)return e;let r=Ic(n,`scaleUp`);return t?j1(e,r):r},k1=e=>O1(e,!0),A1=e=>O1(e,!1),j1=(e,t)=>{if(!rr.enabled)return t;let n=Y(t.activePlaySeconds??0),r=e.achievements?.counters?.lastScaleUpPlaySeconds;return Vc(r!=null&&n-r<=18?Vc(t,`quickScaleUps`,1,`max`):t,`lastScaleUpPlaySeconds`,n,`set`)},M1=e=>{let t=I1(e);return t===e?S1(e,C1(e,t)):sl(F1(e,Ic(D1(e,{...S1(e,hc(t,e)),overclockFastCapExceeded:!E1(e)},`overclock`),`overclock`)))},N1=e=>{let t=Cl(e),n=q[t],r=q[t+1];return{scaleUpCount:(e.scaleUpCount??0)+1,scaleUpTargetTierIndex:Y(e.scaleUpTargetTierIndex??0)+1,scaleUpTierCounts:Object.fromEntries(q.map((n,r)=>[n.id,(e.scaleUpTierCounts?.[n.id]??0)+ +(r<=t)])),everUnlockedTierIds:{[q[0].id]:!0,...e.everUnlockedTierIds,[n.id]:!0,...r&&t+1<Mo(e)?{[r.id]:!0}:{}}}},P1=e=>{if(ql(e))return e;let t=wl(e);if(Math.max(0,(e.purchaseLevels?.[t.id]??1)-1)<Tl(e))return e;let n=Os();return{...n,intro:e.intro??n.intro,autobuyers:e.autobuyers??n.autobuyers,autobuyersEnabled:e.autobuyersEnabled??n.autobuyersEnabled,autobuyerIntervalLevels:e.autobuyerIntervalLevels??n.autobuyerIntervalLevels,automationIntervalLevels:e.automationIntervalLevels??n.automationIntervalLevels,tierTickspeedIntervalLevels:e.tierTickspeedIntervalLevels??n.tierTickspeedIntervalLevels,tierTickspeedAutobuyer:e.tierTickspeedAutobuyer??n.tierTickspeedAutobuyer,tierTickspeedAutobuyerEnabled:e.tierTickspeedAutobuyerEnabled??n.tierTickspeedAutobuyerEnabled,autoPurge:e.autoPurge??n.autoPurge,autoPurgeEnabled:e.autoPurgeEnabled??n.autoPurgeEnabled,autoPurgeSettings:e.autoPurgeSettings??n.autoPurgeSettings,prestigeDoublePpLevel:e.prestigeDoublePpLevel??n.prestigeDoublePpLevel,autoScaleUp:e.autoScaleUp??n.autoScaleUp,autoScaleUpEnabled:e.autoScaleUpEnabled??n.autoScaleUpEnabled,autoXpTickspeed:e.autoXpTickspeed??n.autoXpTickspeed,autoXpTickspeedEnabled:e.autoXpTickspeedEnabled??n.autoXpTickspeedEnabled,autoOverclock:e.autoOverclock??n.autoOverclock,autoOverclockEnabled:e.autoOverclockEnabled??n.autoOverclockEnabled,computeAutoChargeEnabled:e.computeAutoChargeEnabled??n.computeAutoChargeEnabled,computeAutoBoostUnlocked:e.computeAutoBoostUnlocked??n.computeAutoBoostUnlocked,playtimeBonusUnlocked:e.playtimeBonusUnlocked??n.playtimeBonusUnlocked,buyMaxUnlocked:e.buyMaxUnlocked??n.buyMaxUnlocked,sleepModeCapLevel:e.sleepModeCapLevel??n.sleepModeCapLevel,cacheWarmUnlocked:e.cacheWarmUnlocked??n.cacheWarmUnlocked,autobuyerJumpStartUnlocked:e.autobuyerJumpStartUnlocked===!0,scaleUpHeadStartLevel:uc(e),factoryTuning:ka(e),prestigeSpeedBonusUnlocked:e.prestigeSpeedBonusUnlocked??n.prestigeSpeedBonusUnlocked,speedBonusGrandfathered:e.speedBonusGrandfathered??n.speedBonusGrandfathered,activePlaySeconds:e.activePlaySeconds??n.activePlaySeconds,autoGlobalTickspeed:e.autoGlobalTickspeed??n.autoGlobalTickspeed,autoGlobalTickspeedEnabled:e.autoGlobalTickspeedEnabled??n.autoGlobalTickspeedEnabled,...N1(e),overclockFastCapExceeded:T1(e),prestigeMuseum:e.prestigeMuseum??n.prestigeMuseum,era:e.era??n.era,eons:e.eons??n.eons,hyperscalerCount:e.hyperscalerCount??n.hyperscalerCount,eonsUpgrades:e.eonsUpgrades??n.eonsUpgrades,computeFlopsAutobuyers:e.computeFlopsAutobuyers??n.computeFlopsAutobuyers,computeFlopsAutobuyersEnabled:e.computeFlopsAutobuyersEnabled??n.computeFlopsAutobuyersEnabled,computeFlops:{pageUnlocked:!!e.computeFlops?.pageUnlocked,owned:e.computeFlops?.owned??n.computeFlops.owned,cumulativeBoost:n.computeFlops.cumulativeBoost},challenges:e.challenges??n.challenges,achievements:e.achievements??n.achievements,guides:Ws(e).guides??n.guides,accelerateBoughtThisCycle:!!e.accelerateBoughtThisCycle,manualPurchaseThisCycle:!!e.manualPurchaseThisCycle,daily:e.daily??n.daily,hackathon:e.hackathon??n.hackathon,purge:{...e.purge,xp:n.purge.xp,highestMilestone:n.purge.highestMilestone,remindMeLaterWait:null},overclockLastClaimCompletedLevels:Ol(e)??n.overclockLastClaimCompletedLevels}},F1=(e,t)=>{let n=Math.max(0,(e.purchaseLevels?.[Z(e).id]??1)-1),r={pings:0,...t.achievements?.counters},i=Ol(e)===null,a={...r};return i&&(a.maxFirstOverclock=Math.max(r.maxFirstOverclock??0,n)),Fl(e)&&n>=12&&al(e,`overclockStep2`)&&(a.overflowDeepOverclock=1),{...t,achievements:{earned:{},...t.achievements,counters:a}}},I1=e=>{if(ql(e)||Eo(e,`overclockDisabled`))return e;let t=Z(e),n=Math.max(0,(e.purchaseLevels?.[t.id]??1)-1);if(n<El(e))return e;let r=Os();return{...r,intro:e.intro??r.intro,autobuyers:e.autobuyers??r.autobuyers,autobuyersEnabled:e.autobuyersEnabled??r.autobuyersEnabled,autobuyerIntervalLevels:e.autobuyerIntervalLevels??r.autobuyerIntervalLevels,automationIntervalLevels:e.automationIntervalLevels??r.automationIntervalLevels,tierTickspeedIntervalLevels:e.tierTickspeedIntervalLevels??r.tierTickspeedIntervalLevels,tierTickspeedAutobuyer:e.tierTickspeedAutobuyer??r.tierTickspeedAutobuyer,tierTickspeedAutobuyerEnabled:e.tierTickspeedAutobuyerEnabled??r.tierTickspeedAutobuyerEnabled,autoPurge:e.autoPurge??r.autoPurge,autoPurgeEnabled:e.autoPurgeEnabled??r.autoPurgeEnabled,autoPurgeSettings:e.autoPurgeSettings??r.autoPurgeSettings,prestigeDoublePpLevel:e.prestigeDoublePpLevel??r.prestigeDoublePpLevel,autoScaleUp:e.autoScaleUp??r.autoScaleUp,autoScaleUpEnabled:e.autoScaleUpEnabled??r.autoScaleUpEnabled,autoXpTickspeed:e.autoXpTickspeed??r.autoXpTickspeed,autoXpTickspeedEnabled:e.autoXpTickspeedEnabled??r.autoXpTickspeedEnabled,autoOverclock:e.autoOverclock??r.autoOverclock,autoOverclockEnabled:e.autoOverclockEnabled??r.autoOverclockEnabled,computeAutoChargeEnabled:e.computeAutoChargeEnabled??r.computeAutoChargeEnabled,computeAutoBoostUnlocked:e.computeAutoBoostUnlocked??r.computeAutoBoostUnlocked,playtimeBonusUnlocked:e.playtimeBonusUnlocked??r.playtimeBonusUnlocked,buyMaxUnlocked:e.buyMaxUnlocked??r.buyMaxUnlocked,sleepModeCapLevel:e.sleepModeCapLevel??r.sleepModeCapLevel,cacheWarmUnlocked:e.cacheWarmUnlocked??r.cacheWarmUnlocked,autobuyerJumpStartUnlocked:e.autobuyerJumpStartUnlocked===!0,scaleUpHeadStartLevel:uc(e),factoryTuning:ka(e),prestigeSpeedBonusUnlocked:e.prestigeSpeedBonusUnlocked??r.prestigeSpeedBonusUnlocked,speedBonusGrandfathered:e.speedBonusGrandfathered??r.speedBonusGrandfathered,activePlaySeconds:e.activePlaySeconds??r.activePlaySeconds,autoGlobalTickspeed:e.autoGlobalTickspeed??r.autoGlobalTickspeed,autoGlobalTickspeedEnabled:e.autoGlobalTickspeedEnabled??r.autoGlobalTickspeedEnabled,prestigeMuseum:e.prestigeMuseum??r.prestigeMuseum,era:e.era??r.era,eons:e.eons??r.eons,hyperscalerCount:e.hyperscalerCount??r.hyperscalerCount,eonsUpgrades:e.eonsUpgrades??r.eonsUpgrades,computeFlopsAutobuyers:e.computeFlopsAutobuyers??r.computeFlopsAutobuyers,computeFlopsAutobuyersEnabled:e.computeFlopsAutobuyersEnabled??r.computeFlopsAutobuyersEnabled,computeFlops:{pageUnlocked:!!e.computeFlops?.pageUnlocked,owned:e.computeFlops?.owned??r.computeFlops.owned,cumulativeBoost:r.computeFlops.cumulativeBoost},challenges:e.challenges??r.challenges,achievements:e.achievements??r.achievements,guides:Ws(e).guides??r.guides,accelerateBoughtThisCycle:!!e.accelerateBoughtThisCycle,manualPurchaseThisCycle:!!e.manualPurchaseThisCycle,daily:e.daily??r.daily,hackathon:e.hackathon??r.hackathon,purge:{...e.purge,xp:r.purge.xp,highestMilestone:r.purge.highestMilestone,remindMeLaterWait:null},scaleUpCount:r.scaleUpCount,overclockLastClaimCompletedLevels:n}},L1=e=>t=>t.autoXpTickspeed?{...t,autoXpTickspeedEnabled:!!e}:t,R1=e=>t=>t.autoScaleUp?{...t,autoScaleUpEnabled:!!e}:t,z1=e=>t=>t.autoGlobalTickspeed?{...t,autoGlobalTickspeedEnabled:!!e}:t,B1=e=>t=>H1(e,!1)(t),V1=e=>t=>{if(!qs(t))return t;let n=Y(t.owned?.[Z(t).id])<=0,r=H1(e,!0)(t);if(!n||r===t||!rr.enabled)return r;let i=r.achievements??Os().achievements;return sl({...r,achievements:{...i,counters:{...i.counters,emptyRestages:(i.counters?.emptyRestages??0)+1}}})},H1=(e,t)=>n=>{if(ql(n)||Eo(n,`restageDisabled`)||!Ks(n))return n;let r=Z(n).id;if(!t&&Y(n.owned?.[r])<=0)return n;let i=Math.floor(Y(e));if(i<=0)return n;let a=n.lastTierXpConsumed??0;if(i<Ys(a))return n;let o=Y(n.purge.xp);if(i>o)return n;let s=q.filter(e=>e.id!==r).map(e=>e.id);return D1(n,{...n,purge:{...n.purge,xp:o-i,remindMeLaterWait:null},lastTierXpConsumed:a+i,owned:{...n.owned,...s.reduce((e,t)=>({...e,[t]:0}),{})},resources:{...n.resources,[Bn]:0,...s.reduce((e,t)=>({...e,[t]:0}),{})}},`restage`)},U1=(e,t=0)=>{let n=D1(e,h1(e),`cycle`);if(n!==e&&n.purge.count>e.purge.count){let r=wo(e)?e.challenges.activeSeconds:e.purge?.cycleSeconds;n={...n,era:{...n.era,recentPrestiges:Ma(e,`purge`,jc(e)+1,Aa(r)?r+t:null)}}}if(n!==e&&n.purge.count>e.purge.count&&!nc(e)){let t=e.purge.dividend?.cycleSeconds,r=cu(e.resources[Bn],e.prestigeDoublePpLevel,Fl(e));n={...n,purge:{...n.purge,dividend:eo(n.purge.dividend,r,t)}}}if(n===e||!rr.enabled)return n;let r=Fl(e)&&Y(e.resources?.base)>=8e100?Vc(n,`overflowPurges`,1,`max`):n;if(n.purge.count<=e.purge.count){let t=wo(e);return t?.layer===`F`&&Number.isFinite(e.challenges.bestSeconds?.[t.id])?Vc(r,`factoryChallengeRepeatWin`,1,`max`):r}let i=Vc(r,`purges`,jc(e)+1,`max`);al(e,`overclockStep1`)&&w1(e)&&E1(e)&&(i=Vc(i,`acceleratelessOverclocks`,1,`max`));let a=e.runLevers||e.runPeaks?i:_c(i);return e.manualPurchaseThisCycle?a:Vc(a,`handsFreePurges`,1,`max`)},W1=e=>{let t=_l(e);if(t===e||!rr.enabled)return t;let n=os(e),r=Y(t.activePlaySeconds??0),i=t.achievements?.counters?.lastRebootPlaySeconds,a=Vc(t,`purges`,jc(e),`max`);return a=Vc(a,`kernelsEarned`,Math.max(a.achievements.counters.kernelsEarned??0,Y(e.eons?.balance??0))+n,`max`),i!=null&&r-i<=3600&&(a=Vc(a,`quickReboots`,1,`max`)),_c(Vc(a,`lastRebootPlaySeconds`,r,`set`))},G1=e=>{let t=s1(e);return t===e?t:Vc(t,`reformats`,1)},K1=(e,t)=>n=>{let r=p_(e,t)(n);if(r===n||!rr.enabled)return r;let i=e===`burst`?Vc(r,`turboBoosts`,1,`max`):r;return(Qg(i.intro,e)?.queue.length??0)>=10?Vc(i,`maxBoostStack`,1,`max`):i},q1=(e,t,n)=>{let r=[...e?.key===t?e.times:[],n].filter(e=>n-e<=Dr),i=r.length>=10;return{rush:{key:t,times:i?[]:r},hit:i,count:r.length}},J1=()=>({key:null,times:[]}),Y1=e=>t=>Vc(t,`maxRapidClicks`,e,`max`),X1=e=>Vc(e,`manualLinks`,1,`max`),Z1=(e,t=1)=>n=>Vc(n,e,t,`max`),Q1=(e,t,n)=>r=>{let i=e(r);if(i===r)return r;let a=i.manualPurchaseThisCycle?i:{...i,manualPurchaseThisCycle:!0};if(!rr.enabled||al(r,`jumpTheQueue`))return a;let o=Pn[t];if(!(o>0)||(r.autobuyers?.[t]??null)===null||(r.owned[t]??0)!==0||(i.owned[t]??0)<=0)return a;let s=Hc(r),c=1<<o;return s&c?a:q.slice(0,o).some(e=>{if((r.owned[e.id]??0)<=0||(r.autobuyers?.[e.id]??null)===null||!(r.autobuyersEnabled?.[e.id]??!0)||!Jl(r)(e))return!1;if(n!==`unit`)return Nu(r,e);let t=jo(r,e.id);return Tu(r,t)>=Vo(t,r.purchaseLevels?.[e.id]??1)})?Vc(a,`queueJumpTierMask`,s|c,`set`):a},$1=e=>e?.intro?.mainGameUnlocked?qn.filter(t=>nr.has(t.id)&&zl(e,t.id)).map(e=>e.id):[],e0=e=>{let t=Math.max(0,Math.floor(Number.isFinite(e)?e:0)),n=Math.floor(t/86400),r=Math.floor(t%86400/3600),i=Math.floor(t%3600/60);return n>0?`${n}d ${r}h`:r>0?`${r}h ${i}m`:i>0?`${i}m ${t%60}s`:`${t}s`},t0=e=>e===8e100?`1 Googol Bytes`:`10^${Math.round(Math.log10(e/8))} Bytes`,n0=e=>`Unlocks at Purge ${Rl(e)}`,r0=e=>`${e.id} · ${e.codename}`,i0=e=>e.automation?.kind===`tierAutobuyer`?`${e.target} autobuyer`:e.automation?.kind===`tierTickspeed`?`${e.target.replace(/^⚙ /,``)} tickspeed`:e.target,a0=(e,t)=>t===`F1`&&!To(e,`F1`),o0=e=>{let t=wo(e);if(!a0(e,t?.id))return null;if((e.resources.base??0)>=t.goal)return{cue:`Purge`,detail:`Purge to finish Half Duplex.`};let[n,r]=q;return Ol(e)>0||(e.scaleUpCount??0)>1||(e.owned?.[r.id]??0)>0?null:Jl(e)(r)?{cue:`Buy Megabytes`,detail:`Move past the half-speed Kilobytes by buying Megabytes.`}:(e.scaleUpCount??0)>0?{cue:`Rebuild Kilobytes`,detail:`Build Kilobyte levels to reveal Megabytes again.`}:(e.owned?.[n.id]??0)>0?{cue:`Scale Up`,detail:`Build up Kilobytes, then Scale Up to open Megabytes.`}:{cue:`Get Kilobytes`,detail:`Let the Foundry supply your first Kilobytes.`}},s0=(e,t)=>t-e%t,c0=e=>{let t=wo(e);if(!t)return[];let n=e.challenges.activeSeconds??0,r=e.challenges.run??{};switch(t.effect){case`writeLock`:return[(r.haltSeconds??0)>0?`Production halted: ${e0(Math.ceil(r.haltSeconds))} left`:`Production running`];case`hardRefresh`:return[`Next refresh in ${e0(Math.ceil(s0(n,10)))} · ${r.refreshes??0} survived`];case`clockDrift`:return[`Next tickspeed loss in ${e0(s0(n,600))}`];case`dutyCycle`:return[`Tickspeed bonus ${Math.floor(n/30)%2==0?`ON`:`OFF`} for ${e0(Math.ceil(s0(n,30)))}`];case`bitRot`:return[`Corruption ${yo(Il(e))} vs ${yo(e.resources.base??0)} · ${e.challenges.bitRotLosses??0} cycles lost`];default:return[]}},l0;(function(e){e.Unimplemented=`UNIMPLEMENTED`,e.Unavailable=`UNAVAILABLE`})(l0||={});var u0=class extends Error{constructor(e,t,n){super(e),this.message=e,this.code=t,this.data=n}},d0=e=>e?.androidBridge?`android`:e?.webkit?.messageHandlers?.bridge?`ios`:`web`,f0=e=>{let t=e.CapacitorCustomPlatform||null,n=e.Capacitor||{},r=n.Plugins=n.Plugins||{},i=()=>t===null?d0(e):t.name,a=()=>i()!==`web`,o=e=>!!(l.get(e)?.platforms.has(i())||s(e)),s=e=>n.PluginHeaders?.find(t=>t.name===e),c=t=>e.console.error(t),l=new Map;return n.convertFileSrc||=e=>e,n.getPlatform=i,n.handleError=c,n.isNativePlatform=a,n.isPluginAvailable=o,n.registerPlugin=(e,a={})=>{let o=l.get(e);if(o)return console.warn(`Capacitor plugin "${e}" already registered. Cannot register plugins twice.`),o.proxy;let c=i(),u=s(e),d,f=async()=>(!d&&c in a?d=d=typeof a[c]==`function`?await a[c]():a[c]:t!==null&&!d&&`web`in a&&(d=d=typeof a.web==`function`?await a.web():a.web),d),p=(t,r)=>{if(u){let i=u?.methods.find(e=>r===e.name);if(i)return i.rtype===`promise`?t=>n.nativePromise(e,r.toString(),t):(t,i)=>n.nativeCallback(e,r.toString(),t,i);if(t)return t[r]?.bind(t)}else if(t)return t[r]?.bind(t);else throw new u0(`"${e}" plugin is not implemented on ${c}`,l0.Unimplemented)},m=t=>{let n,r=(...r)=>{let i=f().then(i=>{let a=p(i,t);if(a){let e=a(...r);return n=e?.remove,e}throw new u0(`"${e}.${t}()" is not implemented on ${c}`,l0.Unimplemented)});return t===`addListener`&&(i.remove=async()=>n()),i};return r.toString=()=>`${t.toString()}() { [capacitor code] }`,Object.defineProperty(r,"name",{value:t,writable:!1,configurable:!1}),r},h=m(`addListener`),g=m(`removeListener`),_=(e,t)=>{let n=h({eventName:e},t).then(e=>e),r=async()=>{let t=await n;await g({eventName:e,callbackId:t})},i=new Promise(e=>n.then(()=>e({remove:r})));return i.remove=async()=>{console.warn(`Using addListener() without 'await' is deprecated.`),await r()},i},v=new Proxy({},{get(e,t){switch(t){case`$$typeof`:return;case`toJSON`:return()=>({});case`addListener`:return u?_:h;case`removeListener`:return g;default:return m(t)}}});return r[e]=v,l.set(e,{name:e,proxy:v,platforms:new Set([...Object.keys(a),...u?[c]:[]])}),v},n.Exception=u0,n.DEBUG=!!n.DEBUG,n.isLoggingEnabled=!!n.isLoggingEnabled,n},p0=(e=>e.Capacitor=f0(e))(typeof globalThis<`u`?globalThis:typeof self<`u`?self:typeof window<`u`?window:typeof global<`u`?global:{}),m0=p0.registerPlugin,h0=class{constructor(){this.listeners={},this.retainedEventArguments={},this.windowListeners={}}addListener(e,t){let n=!1;this.listeners[e]||(this.listeners[e]=[],n=!0),this.listeners[e].push(t);let r=this.windowListeners[e];return r&&!r.registered&&this.addWindowListener(r),n&&this.sendRetainedArgumentsForEvent(e),Promise.resolve({remove:async()=>this.removeListener(e,t)})}async removeAllListeners(){this.listeners={};for(let e in this.windowListeners)this.removeWindowListener(this.windowListeners[e]);this.windowListeners={}}notifyListeners(e,t,n){let r=this.listeners[e];if(r)r.forEach(e=>e(t));else if(n){let n=this.retainedEventArguments[e];n||=[],n.push(t),this.retainedEventArguments[e]=n}}hasListeners(e){return!!this.listeners[e]?.length}registerWindowListener(e,t){this.windowListeners[t]={registered:!1,windowEventName:e,pluginEventName:t,handler:e=>{this.notifyListeners(t,e)}}}unimplemented(e=`not implemented`){return new p0.Exception(e,l0.Unimplemented)}unavailable(e=`not available`){return new p0.Exception(e,l0.Unavailable)}async removeListener(e,t){let n=this.listeners[e];if(!n)return;let r=n.indexOf(t);r!==-1&&this.listeners[e].splice(r,1),this.listeners[e].length||this.removeWindowListener(this.windowListeners[e])}addWindowListener(e){window.addEventListener(e.windowEventName,e.handler),e.registered=!0}removeWindowListener(e){e&&(window.removeEventListener(e.windowEventName,e.handler),e.registered=!1)}sendRetainedArgumentsForEvent(e){let t=this.retainedEventArguments[e];t&&(delete this.retainedEventArguments[e],t.forEach(t=>{this.notifyListeners(e,t)}))}},g0=e=>encodeURIComponent(e).replace(/%(2[346B]|5E|60|7C)/g,decodeURIComponent).replace(/[()]/g,escape),_0=e=>e.replace(/(%[\dA-F]{2})+/gi,decodeURIComponent),v0=class extends h0{async getCookies(){let e=document.cookie,t={};return e.split(`;`).forEach(e=>{if(e.length<=0)return;let[n,r]=e.replace(/=/,`CAP_COOKIE`).split(`CAP_COOKIE`);n=_0(n).trim(),r=_0(r).trim(),t[n]=r}),t}async setCookie(e){try{let t=g0(e.key),n=g0(e.value),r=e.expires?`; expires=${e.expires.replace(`expires=`,``)}`:``,i=(e.path||`/`).replace(`path=`,``),a=e.url!=null&&e.url.length>0?`domain=${e.url}`:``;document.cookie=`${t}=${n||``}${r}; path=${i}; ${a};`}catch(e){return Promise.reject(e)}}async deleteCookie(e){try{document.cookie=`${e.key}=; Max-Age=0`}catch(e){return Promise.reject(e)}}async clearCookies(){try{let e=document.cookie.split(`;`)||[];for(let t of e)document.cookie=t.replace(/^ +/,``).replace(/=.*/,`=;expires=${new Date().toUTCString()};path=/`)}catch(e){return Promise.reject(e)}}async clearAllCookies(){try{await this.clearCookies()}catch(e){return Promise.reject(e)}}};m0(`CapacitorCookies`,{web:()=>new v0});var y0=async e=>new Promise((t,n)=>{let r=new FileReader;r.onload=()=>{let e=r.result;t(e.indexOf(`,`)>=0?e.split(`,`)[1]:e)},r.onerror=e=>n(e),r.readAsDataURL(e)}),b0=(e={})=>{let t=Object.keys(e);return Object.keys(e).map(e=>e.toLocaleLowerCase()).reduce((n,r,i)=>(n[r]=e[t[i]],n),{})},x0=(e,t=!0)=>e?Object.entries(e).reduce((e,n)=>{let[r,i]=n,a,o;return Array.isArray(i)?(o=``,i.forEach(e=>{a=t?encodeURIComponent(e):e,o+=`${r}=${a}&`}),o.slice(0,-1)):(a=t?encodeURIComponent(i):i,o=`${r}=${a}`),`${e}&${o}`},``).substr(1):null,S0=(e,t={})=>{let n=Object.assign({method:e.method||`GET`,headers:e.headers},t),r=b0(e.headers)[`content-type`]||``;if(typeof e.data==`string`)n.body=e.data;else if(r.includes(`application/x-www-form-urlencoded`)){let t=new URLSearchParams;for(let[n,r]of Object.entries(e.data||{}))t.set(n,r);n.body=t.toString()}else if(r.includes(`multipart/form-data`)||e.data instanceof FormData){let t=new FormData;if(e.data instanceof FormData)e.data.forEach((e,n)=>{t.append(n,e)});else for(let n of Object.keys(e.data))t.append(n,e.data[n]);n.body=t;let r=new Headers(n.headers);r.delete(`content-type`),n.headers=r}else(r.includes(`application/json`)||typeof e.data==`object`)&&(n.body=JSON.stringify(e.data));return n},C0=class extends h0{async request(e){let t=S0(e,e.webFetchExtra),n=x0(e.params,e.shouldEncodeUrlParams),r=n?`${e.url}?${n}`:e.url,i=await fetch(r,t),a=i.headers.get(`content-type`)||``,{responseType:o=`text`}=i.ok?e:{};a.includes(`application/json`)&&(o=`json`);let s,c;switch(o){case`arraybuffer`:case`blob`:c=await i.blob(),s=await y0(c);break;case`json`:s=await i.json();break;default:s=await i.text()}let l={};return i.headers.forEach((e,t)=>{l[t]=e}),{data:s,headers:l,status:i.status,url:i.url}}async get(e){return this.request(Object.assign(Object.assign({},e),{method:`GET`}))}async post(e){return this.request(Object.assign(Object.assign({},e),{method:`POST`}))}async put(e){return this.request(Object.assign(Object.assign({},e),{method:`PUT`}))}async patch(e){return this.request(Object.assign(Object.assign({},e),{method:`PATCH`}))}async delete(e){return this.request(Object.assign(Object.assign({},e),{method:`DELETE`}))}};m0(`CapacitorHttp`,{web:()=>new C0});var w0;(function(e){e.Dark=`DARK`,e.Light=`LIGHT`,e.Default=`DEFAULT`})(w0||={});var T0;(function(e){e.StatusBar=`StatusBar`,e.NavigationBar=`NavigationBar`})(T0||={});var E0=class extends h0{async setStyle(){this.unavailable(`not available for web`)}async getStyle(){throw this.unavailable(`not available for web`)}async setAnimation(){this.unavailable(`not available for web`)}async show(){this.unavailable(`not available for web`)}async hide(){this.unavailable(`not available for web`)}};m0(`SystemBars`,{web:()=>new E0});var D0=s(),O0=(0,W.createContext)(null),k0=()=>(0,W.useContext)(O0)??(typeof document>`u`?null:document.body),A0=()=>(0,W.useContext)(O0)?.parentElement??(typeof document>`u`?null:document),j0=m0(`GameHaptics`),M0=`tens_game_haptics`,N0={taps:`tens_game_haptics_taps`,events:`tens_game_haptics_events`},P0=`button, a[href], summary, input[type="button"], input[type="submit"], input[type="reset"], input[type="checkbox"], input[type="radio"], [role="button"], [role="tab"], [role="switch"], [role="checkbox"], [role="radio"], [role="menuitem"]`,F0,I0=()=>p0.getPlatform()===`ios`&&p0.isPluginAvailable(`GameHaptics`),L0=e=>{try{let t=window.localStorage,n=t.getItem(N0[e]);return n===`on`||n===`off`?n===`on`:t.getItem(M0)!==`off`}catch{return!0}},R0=()=>{document.visibilityState===`visible`&&W0(`tap`)},z0=e=>{if(!e.isTrusted||e.button!==0)return null;let t=e.target?.closest?.(P0);return t&&!t.matches(`:disabled`)&&!t.closest(`[aria-disabled="true"], [inert]`)?t:null},B0=()=>!(!F0||F0.handled),V0=()=>{F0&&(F0.handled=!0)},H0=(e,t=R0)=>{if(!z0(e))return;let n={handled:!1};F0=n,window.setTimeout(()=>{F0===n&&(F0=void 0),!n.handled&&!e.defaultPrevented&&t()},0)},U0=e=>{let[t,n]=(0,W.useState)(!1),[r,i]=(0,W.useState)(()=>L0(`taps`)),[a,o]=(0,W.useState)(()=>L0(`events`));(0,W.useEffect)(()=>{if(!I0())return;let e=!0;return j0.supports().then(t=>{e&&n(t?.supported===!0)}).catch(()=>{}),()=>{e=!1}},[]),(0,W.useEffect)(()=>{if(!t||!r)return;let e=!0,n=t=>H0(t,()=>{e&&R0()});return window.addEventListener(`click`,n,!0),()=>{e=!1,window.removeEventListener(`click`,n,!0)}},[t,r]);let s=(0,W.useRef)(e);return(0,W.useEffect)(()=>{s.current!==e&&(s.current=e,e&&t&&a&&document.visibilityState===`visible`&&(performance.now()-e.at>150||e.sharesTap&&r||W0(`tap`)))},[e,t,a,r]),{supported:t,taps:r,events:a,change:(e,t)=>{e===`taps`?i(!!t):o(!!t);try{window.localStorage.setItem(N0[e],t?`on`:`off`)}catch{}}}},W0=e=>{e&&I0()&&j0.play({pulse:e}).catch(()=>{})},G0=e=>e===`compile`||e===`scaleUp`,K0=Mn`
  from { opacity: 0.6; transform: translateY(5px) scale(0.98); }
  to { opacity: 1; transform: translateY(0) scale(1); }
`,q0=Mn`
  from { transform: scaleX(0.12); opacity: 0.7; }
  to { transform: scaleX(1); opacity: 1; }
`,J0=K.div`
  bottom: calc(var(--app-main-nav-height, 4.4rem) + env(safe-area-inset-bottom) + 0.8rem);
  display: grid;
  inset-inline: 0;
  justify-items: center;
  padding-inline: 0.75rem;
  pointer-events: none;
  position: fixed;
  z-index: 55;

  ${({$first:e})=>e&&G`
    align-content: center;
    inset-block: 0;
  `}

  ${({$first:e,$kind:t,$phase:n})=>e&&t===`reboot`&&n===0&&G`
    &::before {
      background: rgb(10 9 24 / 24%);
      content: '';
      inset: 0;
      position: fixed;
      z-index: -1;
    }
  `}
`,Y0=K.div`
  align-items: center;
  animation: ${K0} ${({$first:e})=>e?`170ms`:`110ms`} ease-out;
  background: ${({theme:e})=>e.color.surfaceRaised};
  border: 1px solid ${({$kind:e,theme:t})=>G0(e)?t.color.good:t.color.accent};
  border-radius: ${({theme:e})=>e.radius.lg};
  box-shadow: 0 4px 18px #0003;
  color: ${({theme:e})=>e.color.text};
  display: flex;
  font-size: 0.84rem;
  font-weight: 700;
  gap: 0.45rem;
  line-height: 1.35;
  max-width: min(25rem, 100%);
  padding: 0.55rem 0.85rem;

  ${({$first:e,theme:t})=>e&&G`
    display: grid;
    font-family: ${t.font.display};
    font-size: clamp(1rem, 4.6vw, 1.25rem);
    gap: 0.45rem;
    justify-items: center;
    min-width: min(15rem, 100%);
    padding: 0.95rem 1.25rem;
    text-align: center;
  `}

  @media (prefers-reduced-motion: reduce) { animation: none; }
`,X0=K.span`
  color: ${({$kind:e,theme:t})=>G0(e)?t.color.good:t.color.accent};
  ${({$first:e})=>e&&G`font-size: 1.5rem; line-height: 1; margin-bottom: 0.2rem;`}
`,Z0=K.span`
  background: ${({theme:e})=>e.color.surfaceSunken};
  border-radius: 999px;
  display: block;
  height: 3px;
  margin-top: 0.4rem;
  overflow: hidden;
  width: 7.5rem;

  &::before {
    animation: ${q0} ${({$ms:e})=>e}ms ease-out both;
    background: ${({$kind:e,theme:t})=>G0(e)?t.color.good:t.color.accent};
    content: '';
    display: block;
    height: 100%;
    transform-origin: left;
  }
  @media (prefers-reduced-motion: reduce) { &::before { animation: none; } }
`,Q0={compile:`◈`,scaleUp:`↗`,overclock:`⚡`,purge:`▣`,reformat:`◫`,reboot:`⏻`},$0=e=>{let[t,n]=(0,W.useState)(null),r=A0();return(0,W.useLayoutEffect)(()=>{if(!e)return;let t=()=>{let e=Array.from(r.querySelectorAll(`dialog[open]`)).at(-1);if(!e){n(null);return}let t=e.getBoundingClientRect();if(!t.width||!t.height){n(null);return}let i=Math.max(0,t.left),a=Math.max(0,window.innerWidth-t.right),o=Math.max(0,t.top),s=Math.max(0,window.innerHeight-t.bottom);n(t=>t?.node===e&&t.left===i&&t.right===a&&t.top===o&&t.bottom===s?t:{node:e,left:i,right:a,top:o,bottom:s})},i=new MutationObserver(t);return i.observe(r===document?document.body:r,{subtree:!0,childList:!0,attributes:!0,attributeFilter:[`open`]}),window.addEventListener(`resize`,t),t(),()=>{i.disconnect(),window.removeEventListener(`resize`,t)}},[e,r]),t},ev=({event:e,haptics:t})=>{let[n,r]=(0,W.useState)(null),i=$0(e),a=(0,W.useRef)(null);(0,W.useLayoutEffect)(()=>{if(!e)return;let t,n=()=>{let i=performance.now();if(document.visibilityState!==`visible`||i>=e.until){r(null);return}let a=Math.max(0,e.beats.findLastIndex(t=>i>=e.at+t.at));r({event:e,phase:a});let o=e.beats[a+1]?.at;t=window.setTimeout(n,Math.max(1,Math.ceil((o==null?e.until:e.at+o)-i)))},i=()=>{window.clearTimeout(t),r(null)},a=()=>{document.visibilityState!==`visible`&&i()};return n(),window.addEventListener(`pagehide`,i),document.addEventListener(`visibilitychange`,a),()=>{window.clearTimeout(t),window.removeEventListener(`pagehide`,i),document.removeEventListener(`visibilitychange`,a)}},[e]);let o=e&&n?.event===e?n.phase:-1,s=o>=0?e.beats[o]:null;if((0,W.useEffect)(()=>{!s||document.visibilityState!==`visible`||performance.now()>=e.until||(a.current?.event!==e||a.current.phase!==o)&&(a.current={event:e,phase:o},t&&performance.now()-(e.at+s.at)<=130&&W0(s.pulse))},[s,e,o,t]),!s)return null;let c=o===e.beats.length-1&&e.delta>0?` · +${X(e.delta)} ${e.id===`purge`?`PP`:`Kernels`}`:``,l=i&&{left:i.left,right:i.right,top:e.scope?i.top:`auto`,bottom:i.bottom+(e.scope?0:12)},u=(0,J.jsx)(J0,{style:l??void 0,$first:!!e.scope,$kind:e.id,$phase:o,"data-manual-feedback":e.id,"data-first-manual-feedback":e.scope?`true`:void 0,children:(0,J.jsxs)(Y0,{$first:!!e.scope,$kind:e.id,role:`status`,children:[(0,J.jsx)(X0,{$kind:e.id,$first:!!e.scope,"aria-hidden":`true`,children:Q0[e.id]}),(0,J.jsxs)(`span`,{children:[s.text,c]}),e.scope&&(0,J.jsx)(Z0,{$kind:e.id,$ms:(e.beats[o+1]?.at??e.until-e.at)-s.at,"aria-hidden":`true`})]},o)});return i?(0,D0.createPortal)(u,i.node):u},tv=Symbol(`tier balance feedback`),nv=e=>{if(!e[tv])return e;let{[tv]:t,...n}=e;return n},rv=3e3,iv=(e,t,n,r=!1,i=e,a=t,o=`factory`)=>{if(!i||!a||i.resources===a.resources)return t;let s=q.filter(({id:e})=>(i.resources?.[e]??0)===0&&(a.resources?.[e]??0)>0);if(!s.length)return t;let c=e[tv]?.scope===o?e[tv]:void 0,l={...c?.lastRefill},u=!1;for(let{id:e}of s)n-(l[e]??-1/0)>=rv&&(u=!0),l[e]=n;return{...t,[tv]:{scope:o,lastRefill:l,cue:u?{at:n,sharesTap:r}:c?.cue}}},av=Symbol(`manual game feedback`),ov=e=>{if(!e[av])return e;let{[av]:t,...n}=e;return n},sv={compile:[{at:0,text:`Data Stream online`,pulse:`light`}],scaleUp:[{at:0,text:`Scale Up complete`,pulse:`medium`}],overclock:[{at:0,text:`Overclock engaged`,pulse:`medium`},{at:100,text:`Production resumed`,pulse:`light`}],purge:[{at:0,text:`Factory cleared`,pulse:`medium`},{at:170,text:`Purge Points awarded`,pulse:`light`}],reformat:[{at:0,text:`Foundry reformatted`,pulse:`heavy`}],reboot:[{at:0,text:`Restarting the system`,pulse:`heavy`},{at:200,text:`New era online`,pulse:`light`}]},cv={compile:{duration:780,scope:`compile`,beats:[{at:0,text:`Data Stream starting`,pulse:`light`},{at:285,text:`Data Stream online`}]},purge:{duration:900,scope:`factory`,beats:[{at:0,text:`Factory cleared`,pulse:`medium`},{at:410,text:`Purge Points awarded`,pulse:`light`}]},reboot:{duration:1450,scope:`reboot`,beats:[{at:0,text:`Restarting the system`,pulse:`heavy`},{at:750,text:`New era online`,pulse:`light`}]}},lv=e=>Math.max(e.purge?.count??0,e.achievements?.counters?.purges??0),uv=(e,t)=>{switch(e){case`compile`:return!t.intro?.mainGameUnlocked&&!t.achievements?.earned?.itCompiles&&!(t.achievements?.counters?.reformats>0);case`purge`:return lv(t)===0&&(t.era?.count??0)===0;case`reboot`:return(t.era?.count??0)===0;default:return!1}},dv=(e,t)=>{switch(e){case`purge`:return t.autoPurge!=null&&t.autoPurgeEnabled!==!1;case`overclock`:return!!t.autoOverclock&&t.autoOverclockEnabled!==!1;case`scaleUp`:return!!t.autoScaleUp&&t.autoScaleUpEnabled!==!1;default:return!1}},fv=(e,t,{at:n,visible:r,reducedMotion:i})=>a=>{let o=t(a);if(o===a||!r||!sv[e]||dv(e,a)||e===`purge`&&a.challenges?.active)return o;let s=a[av];if(s&&n<s.until&&s.scope)return{...o,[av]:s};let c=(!i&&uv(e,a)?cv[e]:void 0)??{duration:i?500:450,beats:i?[{...sv[e].at(-1),at:0,pulse:sv[e][0].pulse}]:sv[e]},l=n+c.duration;return{...o,[av]:{id:e,at:n,until:l,beats:c.beats,scope:c.scope,reducedMotion:i,delta:e===`purge`?Math.max(0,(o.purge?.points??0)-(a.purge?.points??0)):e===`reboot`?Math.max(0,(o.eons?.balance??0)-(a.eons?.balance??0)):null}}},pv=(e,t,n)=>{let r=e[av];return!n||!r||t>=r.until?null:r.scope??null},mv=5350,hv=800,gv={leave:1300,arrive:2030},_v=[{leave:gv.arrive+1020,arrive:gv.arrive+1450},{leave:gv.arrive+1590,arrive:gv.arrive+2020},{leave:gv.arrive+2160,arrive:gv.arrive+2590}],vv=e=>`${(e/mv*100).toFixed(6)}%`,yv=(e,t)=>`${vv(e)} { ${t} }`,bv=(e,t,n=!1)=>yv(e,`transform: scaleX(${t});${n?` animation-timing-function: linear;`:``}`),xv=e=>Mn`
  0%, 100% { inset-inline-start: 0; opacity: 0; }
  ${e.map(({leave:e,arrive:t})=>[yv(e-1,`inset-inline-start: 0; opacity: 0;`),yv(e,`inset-inline-start: 0; opacity: 1;`),yv(t,`inset-inline-start: calc(100% - 0.5625rem); opacity: 1;`),yv(t+1,`inset-inline-start: calc(100% - 0.5625rem); opacity: 0;`)].join(`
`)).join(`
`)}
`,Sv=xv([gv]),Cv=xv(_v),wv=Mn`
  ${bv(0,0,!0)}
  ${bv(hv,1)}
  ${bv(gv.leave,0)}
  ${bv(gv.arrive+250,0,!0)}
  ${bv(gv.arrive+800,1)}
  ${bv(mv,1)}
`,Tv=Mn`
  ${bv(0,0)}
  ${bv(gv.arrive,1)}
  ${bv(mv,1)}
`,Ev=Mn`
  0% { opacity: 0; }
  ${yv(gv.arrive,`opacity: 1;`)}
  100% { opacity: 1; }
`,Dv=[.75,.57,.4,.23],Ov=[0,.18,.35,.52],kv=(e,t)=>Mn`
  ${bv(0,t[0])}
  ${_v.map((n,r)=>bv(n[e],t[r+1])).join(`
`)}
  ${bv(mv,t.at(-1))}
`,Av=kv(`leave`,Dv),jv=kv(`arrive`,Ov),Mv=K.figure`
  background: ${e=>e.theme.color.surface};
  border: 1px solid ${e=>e.theme.color.border};
  border-radius: ${e=>e.theme.radius.lg};
  color: ${e=>e.theme.color.text};
  margin: 0;
  padding: 0.75rem;
`,Nv=K.figcaption`
  align-items: center;
  display: flex;
  flex-wrap: wrap;
  gap: 0.375rem;
  justify-content: space-between;
  margin-bottom: 0.1875rem;

  > span {
    font: 700 0.9375rem/1.15 ${e=>e.theme.font.display};
  }
`,Pv=K.button`
  background: ${e=>e.theme.color.surfaceSunken};
  border: 1px solid ${e=>e.theme.color.border};
  border-radius: ${e=>e.theme.radius.md};
  color: ${e=>e.theme.color.text};
  cursor: pointer;
  font: inherit;
  font-size: 0.75rem;
  min-height: 2.75rem;
  padding-inline: 0.625rem;
  &:focus-visible { outline: 2px solid ${e=>e.theme.color.accent}; outline-offset: 2px; }

  @media (prefers-reduced-motion: reduce) { display: none; }
`,Fv=K.div`
  --flow-delay: ${e=>e.$firstDisk?`-${hv}ms`:`0ms`};
  --flow-color: ${e=>e.$cache?e.theme.color.accent:e.theme.color.good};

  & + & {
    border-top: 1px solid ${e=>e.theme.color.border};
    margin-top: 0.625rem;
    padding-top: 0.625rem;
  }
`,Iv=K.div`
  align-items: center;
  display: grid;
  gap: 0.4375rem;
  grid-template-columns: minmax(0, 1fr) minmax(1.5rem, 0.45fr) minmax(0, 1fr);
`,Lv=K.div`
  background: ${e=>e.theme.color.surfaceSunken};
  border: 1px solid ${e=>e.theme.color.border};
  border-radius: ${e=>e.theme.radius.md};
  display: grid;
  gap: 0.375rem;
  min-width: 0;
  padding: 0.4375rem;

  strong {
    font-size: 0.75rem;
    line-height: 1.18;
  }
`,Rv=K.span`
  background: ${e=>e.theme.color.surface};
  border: 1px solid ${e=>e.theme.color.border};
  border-radius: ${e=>e.theme.radius.pill};
  display: block;
  height: 0.5rem;
  overflow: hidden;
  position: relative;

  &::before {
    background: var(--flow-color);
    border-radius: inherit;
    content: '';
    inset: 0;
    position: absolute;
    transform: scaleX(var(--level-fill));
    transform-origin: left;
    [dir='rtl'] & { transform-origin: right; }
  }

  @media (prefers-reduced-motion: no-preference) {
    &::before {
      animation: ${e=>e.$cache?e.$source?Av:jv:e.$source?wv:Tv}
        ${mv}ms steps(1, end) var(--flow-delay) both;
    }
  }
`,zv=K.span`
  align-items: center;
  color: var(--flow-color);
  display: flex;
  height: 1rem;
  margin-inline: -0.4375rem;
  position: relative;

  &::before { border-top: 1px dashed currentColor; content: ''; flex: 1; }
  &::after {
    background: currentColor;
    border-radius: 0.125rem;
    content: '';
    height: 0.4375rem;
    inset-inline-start: 0;
    opacity: 0;
    position: absolute;
    width: 0.5625rem;
  }

  @media (prefers-reduced-motion: no-preference) {
    &::after {
      animation: ${e=>e.$cache?Cv:Sv} ${mv}ms linear var(--flow-delay) both;
    }
  }
`,Bv=K.span`
  border-bottom: 1px solid currentColor;
  border-inline-end: 1px solid currentColor;
  height: 0.375rem;
  transform: rotate(-45deg);
  width: 0.375rem;

  [dir='rtl'] & { transform: rotate(45deg); }
`,Vv=K.span`
  @media (prefers-reduced-motion: no-preference) {
    animation: ${Ev} ${mv}ms steps(1, end) var(--flow-delay) both;
  }
`,Hv=K.p`
  color: ${e=>e.theme.color.textMuted};
  font-size: 0.75rem;
  line-height: 1.4;
  && { margin: 0.375rem 0 0; }
`,Uv=({from:e,to:t,rule:n,fromIcon:r,firstDisk:i=!1,cacheRoute:a=!1})=>(0,J.jsxs)(Fv,{$firstDisk:i,$cache:a,"data-funding-route":a?`cache`:`disk`,children:[(0,J.jsxs)(Iv,{children:[(0,J.jsxs)(Lv,{children:[(0,J.jsxs)(`strong`,{children:[(0,J.jsxs)(`span`,{"aria-hidden":`true`,children:[r,` `]}),e]}),(0,J.jsx)(Rv,{"aria-hidden":`true`,"data-funding-source":!0,$source:!0,$cache:a,style:{"--level-fill":a?Dv.at(-1):1}})]}),(0,J.jsx)(zv,{"aria-hidden":`true`,"data-funding-track":!0,$cache:a,children:(0,J.jsx)(Bv,{})}),(0,J.jsxs)(Lv,{children:[(0,J.jsxs)(`strong`,{children:[a?(0,J.jsx)(`span`,{"aria-hidden":`true`,children:`+ `}):(0,J.jsx)(Vv,{"aria-hidden":`true`,children:`✓ `}),t]}),(0,J.jsx)(Rv,{"aria-hidden":`true`,"data-funding-destination":!0,$cache:a,style:{"--level-fill":a?Ov.at(-1):1}})]})]}),(0,J.jsx)(Hv,{children:n})]});function Wv({firstDisk:e=!1}){let t=(0,W.useId)(),[n,r]=(0,W.useState)(0);return(0,J.jsxs)(Mv,{"aria-labelledby":t,children:[(0,J.jsxs)(Nv,{children:[(0,J.jsx)(`span`,{id:t,children:e?`First disk → Byte Factory`:`Storage → Factory`}),(0,J.jsxs)(Pv,{"aria-label":`Replay Factory funding animation`,onClick:()=>r(e=>e+1),type:`button`,children:[(0,J.jsx)(`span`,{"aria-hidden":`true`,children:`↻ `}),`Replay`]})]}),(0,J.jsxs)(`div`,{children:[(0,J.jsx)(Uv,{firstDisk:e,from:e?`Completed disk`:`Disk`,fromIcon:`💾`,to:e?`Byte Factory`:`Matching level`,rule:e?`Full disks can build Factory levels automatically.`:`Fills, completes the matching untouched level, then refills.`}),!e&&(0,J.jsx)(Uv,{cacheRoute:!0,from:`Read Cache`,fromIcon:`▤`,to:`Level 1 units`,rule:`No disk ready? Cache adds units to Level 1 as it can afford them.`})]},n)]})}var Gv=K.div`
  display: flex;
  flex-direction: column;
  font-variant-numeric: tabular-nums;
  margin-inline: auto;
  max-width: 29rem;
  min-height: 100%;
  padding: calc(1.5rem + env(safe-area-inset-top))
    calc(1.1875rem + env(safe-area-inset-right))
    calc(1.25rem + env(safe-area-inset-bottom))
    calc(1.1875rem + env(safe-area-inset-left));
  width: 100%;
`,Kv=K.span`
  align-items: center;
  align-self: flex-start;
  background: color-mix(in srgb, ${({theme:e})=>e.color.good} 10%, ${({theme:e})=>e.color.surface});
  border: 1px solid color-mix(in srgb, ${({theme:e})=>e.color.good} 30%, ${({theme:e})=>e.color.border});
  border-radius: ${({theme:e})=>e.radius.pill};
  color: ${({theme:e})=>e.color.good};
  display: inline-flex;
  font-size: 0.625rem;
  font-weight: 700;
  gap: 0.4375rem;
  letter-spacing: 0.12em;
  padding: 0.3125rem 0.6875rem;
  text-transform: uppercase;

  &::before {
    background: currentColor;
    border-radius: 50%;
    content: '';
    flex: 0 0 0.375rem;
    height: 0.375rem;
  }
`,qv=K.header`
  margin-block: 1.75rem 1.375rem;
`,Jv=K.h2`
  font: 700 clamp(1.875rem, 9.75vw, 2.375rem)/1.04 ${({theme:e})=>e.font.display};
  letter-spacing: -0.036em;
  margin: 0 0 0.75rem;
  outline: none;
`,Yv=K.p`
  color: ${({theme:e})=>e.color.textMuted};
  font-size: 0.875rem;
  line-height: 1.5;
  margin: 0;
`,Xv=K.article`
  background: ${({theme:e})=>e.color.surface};
  border: 1px solid ${({theme:e})=>e.color.border};
  border-radius: ${({theme:e})=>e.radius.lg};
  padding: 0.8125rem 0.75rem;
`,Zv=K.span`
  background: ${({theme:e})=>e.color.surfaceSunken};
  border-radius: ${({theme:e})=>e.radius.md};
  display: grid;
  font-size: 1.1875rem;
  height: 2.375rem;
  place-items: center;
  width: 2.375rem;
`,Qv=K.footer`
  margin-top: auto;
  padding-top: 1.1875rem;

  button { min-height: 2.9375rem; width: 100%; }
  small {
    color: ${({theme:e})=>e.color.textMuted};
    display: block;
    font-size: 0.625rem;
    margin-top: 0.4375rem;
    text-align: center;
  }
`,$v=K.div`
  display: grid;
  gap: 0.75rem;
`,ey=K(Kv)`
  justify-self: start;
`,ty=K(qv)`
  margin: 0;
`,ny=K(Jv)`
  font-size: clamp(1.375rem, 6.5vw, 1.875rem);
  margin-block-end: 0.375rem;
`,ry=K(Qv)`
  display: grid;
  gap: 0.5rem;
  margin: 0;
  padding: 0;
`,iy=({copyId:e,heading:t,onAcknowledge:n,purchase:r,title:i,titleId:a})=>(0,J.jsxs)($v,{children:[(0,J.jsx)(ey,{children:`First disk complete`}),(0,J.jsxs)(ty,{children:[(0,J.jsx)(ny,{id:a,ref:t,tabIndex:-1,children:i}),(0,J.jsx)(Yv,{id:e,children:`Your disk unlocked the Factory. KB units make Bytes for your next buy.`})]}),(0,J.jsx)(Wv,{firstDisk:!0}),(0,J.jsxs)(ry,{children:[r&&(0,J.jsxs)(aa,{disabled:!r.canBuy,onClick:r.onBuy,type:`button`,variant:`primary`,children:[`Buy 1 KB unit · `,r.cost]}),(0,J.jsxs)(aa,{onClick:n,type:`button`,variant:r?.canBuy?`ghost`:`primary`,children:[`Open Byte Factory `,(0,J.jsx)(`span`,{"aria-hidden":`true`,children:`→`})]})]})]}),ay=K(Kv)`
  background: color-mix(in srgb, ${({theme:e})=>e.color.accent} 8%, ${({theme:e})=>e.color.surface});
  border-color: color-mix(in srgb, ${({theme:e})=>e.color.accent} 25%, ${({theme:e})=>e.color.border});
  color: ${({theme:e})=>e.color.accent};
`,oy=K(Jv)`
  margin-top: 0.75rem;
  overflow-wrap: anywhere;
`,sy=K.div`
  display: grid;
  gap: 0.5625rem;
`,cy=K.p`
  background: ${({theme:e})=>e.color.surfaceSunken};
  border-inline-start: 2px solid ${({theme:e})=>e.color.accent};
  color: ${({theme:e})=>e.color.text};
  font: 0.8rem/1.5 ${({theme:e})=>e.font.mono};
  margin: 0;
  overflow-wrap: anywhere;
  white-space: pre-line;
`,ly=K(Xv)`
  background: ${({theme:e})=>e.color.surfaceSunken};

  p { padding-inline-start: 0.625rem; }
`,uy=({body:e,copyId:t,finishLabel:n,heading:r,icon:i,index:a,onAction:o,openingFinale:s,title:c,titleId:l,total:u})=>{let d=s?`Continue`:a===u-1?n:`Next`;return(0,J.jsxs)(Gv,{children:[(0,J.jsx)(ay,{children:`The Last Bit`}),(0,J.jsxs)(qv,{children:[(0,J.jsx)(Zv,{"aria-hidden":`true`,children:i}),(0,J.jsx)(oy,{id:l,ref:r,tabIndex:-1,children:c})]}),(0,J.jsx)(sy,{id:t,children:e.split(`

`).map((e,t)=>e.includes(`
`)?(0,J.jsx)(ly,{children:(0,J.jsx)(cy,{children:e})},t):(0,J.jsx)(Xv,{children:(0,J.jsx)(Yv,{children:e})},t))}),(0,J.jsxs)(Qv,{children:[(0,J.jsxs)(aa,{onClick:o,"aria-label":d,type:`button`,variant:`primary`,children:[d,` `,(0,J.jsx)(`span`,{"aria-hidden":`true`,children:`→`})]}),(s||u>1)&&(0,J.jsx)(`small`,{children:s?`Final scene`:`Scene ${a+1} of ${u}`})]})]})},dy=Mn`
  0% { inset-inline-start: 0; opacity: 0; }
  15%, 85% { opacity: 1; }
  100% { inset-inline-start: calc(100% - 0.375rem); opacity: 0; }
`,fy=Mn`
  0%, 100% { box-shadow: none; }
  25% { box-shadow: inset 0 0 0 1px var(--guide-signal); }
`,py=Mn`
  from { transform: scaleX(0); }
  to { transform: scaleX(var(--guide-fill)); }
`,my=K.div`
  background: ${e=>e.theme.color.surface};
  border: 1px solid ${e=>e.theme.color.border};
  border-radius: ${e=>e.theme.radius.lg};
  margin-top: 0.75rem;
  overflow: hidden;
  padding: 0.5rem;
  --guide-signal: ${e=>e.theme.color.accent};
`,hy=K.div`
  display: flex;
  justify-content: flex-end;
`,gy=K.button`
  background: none;
  border: 0;
  border-radius: ${e=>e.theme.radius.md};
  color: ${e=>e.theme.color.textMuted};
  cursor: pointer;
  font: inherit;
  font-size: 0.75rem;
  min-height: 2.75rem;
  padding-inline: 0.625rem;
  &:focus-visible { outline: 2px solid ${e=>e.theme.color.accent}; }
  @media (prefers-reduced-motion: reduce) { display: none; }
`,_y=K.div`
  display: grid;
  gap: 0.5rem;
`,vy=K.div`
  display: grid;
  gap: ${e=>e.$choices?`0.375rem`:0};
  grid-template-columns: ${e=>e.$choices?`repeat(${e.$count}, minmax(0, 1fr))`:Array.from({length:e.$count*2-1},(e,t)=>t%2?`clamp(0.75rem, 5vw, 2rem)`:`minmax(0, 1fr)`).join(` `)};
`,yy=K.div`
  align-content: start;
  background: ${e=>e.theme.color.surfaceSunken};
  border: 1px solid ${e=>e.theme.color.border};
  border-radius: ${e=>e.theme.radius.md};
  display: grid;
  gap: 0.25rem;
  min-width: 0;
  overflow-wrap: anywhere;
  padding: 0.4375rem 0.375rem;
  text-align: center;

  > span:first-child { font-size: 1.125rem; line-height: 1.2; }
  strong { font-size: 0.75rem; line-height: 1.15; }
  small { color: ${e=>e.theme.color.textMuted}; font-size: 0.6875rem; line-height: 1.25; }

  @media (prefers-reduced-motion: no-preference) {
    animation: ${fy} 0.55s ease-out var(--guide-beat) both;
  }
`,by=K.span`
  background: ${e=>e.theme.color.surface};
  border: 1px solid ${e=>e.theme.color.border};
  border-radius: ${e=>e.theme.radius.pill};
  display: block;
  height: 0.375rem;
  margin-top: 0.1875rem;
  overflow: hidden;

  &::before {
    background: var(--guide-signal);
    content: '';
    display: block;
    height: 100%;
    transform: scaleX(var(--guide-fill));
    transform-origin: left;
    [dir='rtl'] & { transform-origin: right; }
  }

  @media (prefers-reduced-motion: no-preference) {
    &::before { animation: ${py} 0.35s ease-out var(--guide-beat) both; }
  }
`,xy=K.span`
  align-self: center;
  color: var(--guide-signal);
  position: relative;
  text-align: center;

  &::after {
    background: currentColor;
    border-radius: 0.0625rem;
    content: '';
    height: 0.375rem;
    inset-block-start: 35%;
    opacity: 0;
    position: absolute;
    width: 0.375rem;
  }
  @media (prefers-reduced-motion: no-preference) {
    &::after { animation: ${dy} 0.5s linear var(--guide-beat) both; }
  }
`,Sy=630,Cy=500;function wy({rows:e}){let[t,n]=(0,W.useState)(0);return(0,J.jsxs)(my,{"data-mechanic-visual":!0,children:[(0,J.jsx)(hy,{children:(0,J.jsxs)(gy,{type:`button`,"aria-label":`Replay mechanic animation`,onClick:()=>n(e=>e+1),children:[(0,J.jsx)(`span`,{"aria-hidden":`true`,children:`↻ `}),`Replay`]})}),(0,J.jsx)(_y,{"aria-hidden":`true`,children:e.map(({nodes:e,choices:t},n)=>(0,J.jsx)(vy,{$choices:t,$count:e.length,children:e.flatMap(({icon:e,title:r,detail:i,fill:a},o)=>{let s=250+n*300+(t?0:o*Sy),c=(0,J.jsxs)(yy,{style:{"--guide-beat":`${s}ms`},children:[(0,J.jsx)(`span`,{children:e}),(0,J.jsx)(`strong`,{children:r}),i&&(0,J.jsx)(`small`,{children:i}),a!=null&&(0,J.jsx)(by,{style:{"--guide-fill":a}})]},r);return o&&!t?[(0,J.jsx)(xy,{style:{"--guide-beat":`${s-Cy}ms`},children:`→`},`link-${r}`),c]:[c]})},n))},t)]})}var Ty=`🏷️`,Ey=Object.freeze([`⬡`,`🔋`,`🧩`,`🕸️`,`▦`,`🧵`,`☁️`,`🏢`,`🖥️`,`👑`]),Dy={burst:{icon:`💥`,label:`Turbo`},standard:{icon:`⏱️`,label:`Balanced`},sustain:{icon:`🍃`,label:`Eco`}},Oy=e=>Cu(e).replace(/ 0[ms]$/,``),ky=(e,t=`symbol`)=>e<=1?q[0][t]:`${q[0][t]}–${q[Math.min(e,q.length)-1][t]}`,Ay=K(aa)`
  font-size: 0.78em;
  padding: 0.35em 0.6em;
  flex: 0 0 auto;
`,jy=K.div`
  display: flex;
  align-items: stretch;
  gap: ${e=>e.theme.space.xs};
  width: 100%;
`,My=`2.8em`,Ny=K(Ay)`
  flex: 0 0 ${My};
  width: ${My};
  min-width: 0;
  padding-left: 0;
  padding-right: 0;
`,Py=K.span`
  font-size: 0.78em; /* same em as CompactButton, so the widths match */
  flex: 0 0 ${My};
  width: ${My};
`,Fy=K.div`
  display: flex;
  flex-direction: column;
  gap: ${e=>e.theme.space.xs};
  width: 100%;
`,Iy=K.div`
  flex: 1 1 auto;
  min-width: 0;
  display: grid;
  grid-template-columns: minmax(max-content, 1fr) minmax(0, auto) minmax(max-content, 1fr);
  align-items: center;
  gap: ${e=>e.theme.space.sm};
  padding: 0.45em 0.75em;
  border-radius: ${e=>e.theme.radius.sm};
  border: 1px solid ${e=>e.theme.color.warn};
  background: linear-gradient(
    to right,
    color-mix(in srgb, ${e=>e.theme.color.warn} 28%, transparent) ${e=>e.$fill}%,
    ${e=>e.theme.color.surfaceRaised} ${e=>e.$fill}%
  );
  color: ${e=>e.theme.color.text};
  font-size: 0.85em;
  font-variant-numeric: tabular-nums;
  opacity: ${e=>e.$waiting?.7:1};
`,Ly=K.span`
  color: ${e=>e.theme.color.textMuted};
  text-align: left;
  white-space: nowrap;
`,Ry=K.span`
  font-weight: 700;
  min-width: 0;
  overflow: hidden;
  text-align: center;
  text-overflow: ellipsis;
  white-space: nowrap;
`,zy=K.span`
  color: ${e=>e.theme.color.textMuted};
  text-align: right;
  white-space: nowrap;
`,By=K.div`
  display: flex;
  flex-direction: column;
  gap: ${e=>e.theme.space.xs};
  width: 100%;
`,Vy=e=>{let t=[];for(let n of e){let e=t[t.length-1];e&&e.tierIndex===n?e.count+=1:t.push({tierIndex:n,count:1})}return t},Hy=({lane:e,state:t,actions:n})=>{let{type:r,queue:i,remainingSeconds:a}=e,o=Dy[r]??{icon:`⚡`,label:r},s=Yg(r,i[0]),c=Jg(r,i[0]),l=Vy(i),u=l.length-1;return(0,J.jsx)(Fy,{role:`group`,"aria-label":`${o.label} boost controls`,children:l.map((e,i)=>{let l=i>0,d=e.count*s,f=l?d:a+(e.count-1)*s,p=d>0?Math.min(100,f/d*100):0,m=ky(e.tierIndex);return(0,J.jsxs)(jy,{children:[i===u?l_(t,r)?(0,J.jsx)(Ny,{"aria-label":`pop one queued ${o.label} compute boost`,onClick:()=>n.reclaimComputeBoost(r),title:`Pop: refund the last queued boost`,type:`button`,variant:`neutral`,children:(0,J.jsx)(la,{children:`↩`})}):(0,J.jsx)(Ny,{"aria-label":`forfeit the ${o.label} compute boost with no refund`,disabled:!d_(t,r),onClick:()=>{window.confirm(`Forfeit the ${o.label} boost with no refund?`)&&n.forfeitComputeBoost(r)},title:`Forfeit: end the boost now with no refund — asks for confirmation`,type:`button`,variant:`danger`,children:(0,J.jsx)(la,{children:`✕`})}):(0,J.jsx)(Py,{"aria-hidden":`true`}),(0,J.jsxs)(Iy,{"aria-label":l?`queued ${o.label} compute boost ${m}`:`active ${o.label} compute boost`,$fill:p,$waiting:l,title:`${o.label} boost ${l?`queued`:`active`}: ×${c} production on ${ky(e.tierIndex,`name`)}, ${Cu(f)}${l?` once it starts`:` left`}`,children:[(0,J.jsx)(Ly,{children:`${e.count}x`}),(0,J.jsx)(Ry,{children:`${m} ${o.icon} ×${c}`}),(0,J.jsx)(zy,{children:Cu(f)})]}),i===0?(0,J.jsx)(Ny,{"aria-label":`stack the ${o.label} compute boost`,disabled:!s_(t,r),onClick:()=>n.stackComputeBoost(r),title:`Queue another ${Oy(s)} ${o.label} boost — up to 10x`,type:`button`,variant:`prestige`,children:(0,J.jsx)(la,{children:`+`})}):(0,J.jsx)(Py,{"aria-hidden":`true`})]},`${e.tierIndex}-${i}`)})})},Uy=({state:e,actions:t,tierIndex:n})=>{let r=Zg(e.intro??{}).filter(e=>n==null||e.queue[0]===n);return r.length===0?null:(0,J.jsx)(By,{role:`group`,"aria-label":`active boost controls`,children:r.map(n=>(0,J.jsx)(Hy,{lane:n,state:e,actions:t},n.type))})},$=(e,t,n,r)=>({icon:e,title:t,detail:n,fill:r}),Wy=(...e)=>({nodes:e}),Gy=(...e)=>({choices:!0,nodes:e}),Ky=(...e)=>e,qy=e=>{let{icon:t,label:n}=Dy[e],{multiplier:r,durationSeconds:i}=Xr[e];return $(t,n,`×${r} · ${Oy(i)}`)},Jy={byteFoundry:[Ky(Wy($(`01`,`8 bits`),$(`🔥`,`Compile`),$(`▤`,`Data Stream`,`Fills on its own`,.85))),Ky(Wy($(`▤`,`Data Stream`,`Bits drawn as it runs`,.65),$(`⚙`,`Upgrade`,`No up-front cost`,1)),Gy($(`▣`,`Capacity`,`Stores more`),$(`📶`,`Bitrate`,`Fills faster`)))],storage:[Ky(Wy($(`▤`,`Staging`,`Pool data`,.65),$(`⚙`,`Build Disk`,`Uses pool data`,1),$(`💾`,`First disk`,`Fills on its own`,1))),Ky(Gy($(`👆`,`Ping pool`,`Faster transfers`,.85),$(`💾`,`Tap empty disk`,`Fill this one first`,1)))],poolSpeed:[Ky(Gy($(`🔗`,`Follow Data Stream`),$(`🎚`,`Set pool speed`)),Wy($(`⚡`,`At higher speed`,`Fast start`,.72),$(`🐢`,`Near full`,`Slower finish`,1)))],accelerate:[Ky(Wy($(`01`,`Factory Bytes`),$(`⚡`,`Accelerate`),$(`▥`,`All Factory tiers`,`Produce faster`,.9)))],scaleUp:[Ky(Wy($(`✓`,`Required levels`,`See the Scale Up card`,1),$(`↻`,`Scale Up`,`Factory restarts`),$(`📈`,`×2 production`,`Next tier, if available`,.85)))],overclock:[Ky(Wy($(`✓`,`Final tier levels`,`Complete the target`,1),$(`↻`,`Overclock`,`Factory restarts`),$(`⚡`,`Accelerate`,`Stronger future buys`,.92)))],power:[Ky(Wy($(`💧`,`Data Lake`,`Stored data`,.8),$(Ey[0],`Cells`,`First Power unit`),$(`⚡`,`Boost or charge`,`Spend or tier up`))),Ky(Wy($(Ey[0],`8 matching units`),$(`🔌`,`Charge up`),$(Ey[1],`Next tier`)),Wy($(`⚙`,`Build Charger`),$(`🤖`,`Auto-charge`,`Firmware → Automation`)))],boosts:[Ky(Gy(qy(`burst`),qy(`standard`),qy(`sustain`)),Wy($(`🔋`,`Higher Power tiers`),$(`▥`,`Wider coverage`,`Factory and Foundry`)))],dataLakes:[Ky(Wy($(`💾`,`First pool disk`),$(`💧`,`Data Lake`,`Small disks combine`,.75),$(Ty,`Tap price`,`Stored data → Power`,1)))],tapeDrives:[Ky(Wy($(`▥`,`350 staged`,`1,000-unit bar`,.35),$(Ty,`Booster costs 345`),$(`▥`,`5 stays staged`)),Wy($(`📼`,`Tape Drives`),$(`✓`,`Still whole`,`Separate from staging`)))],googol:[Ky(Wy($(`10¹⁰⁰`,`Googol`,`Reach the target`,1),$(`💿`,`Purge opens`),$(`🏁`,`Milestones`,`See the next goal`)))],prestigeLadder:[Ky(Gy($(`📈`,`Scale Up`,`Production + tier`),$(`⚡`,`Overclock`,`Stronger Accelerate`),$(`💿`,`Purge`,`Points for upgrades`)))],purge:[Ky(Wy($(`▥`,`Factory`,`Restarts`),$(`💿`,`Purge`,`You choose when`),$(`✦`,`Purge Points`,`Lasting Firmware upgrades`)),Wy($(`🔥`,`Foundry`),$(`✓`,`Keeps producing`,void 0,.8)))],firmware:[Ky(Wy($(`✦`,`1 PP`),$(`🔧`,`Firmware → Prestige`),$(`⚡`,`Speed bonus`,`Grows with Purges`,.85)))],autobuyerJumpStart:[Ky(Wy($(`🤖`,`Autobuyer on`,`Tier not bought yet`),$(`⚡`,`First generator`,`As soon as you can afford it`),$(`◷`,`Next buy`,`Normal wait`)))],scaleUpHeadStart:[Ky(Wy($(`✦`,`30 PP`,`First upgrade`),$(`↻`,`Next Factory run`,`Current run unchanged`),$(`⏩`,`1 Scale Up done`,`Production bonus included`)))],purgeDividend:[Ky(Wy($(`💿`,`Best Purge rate`,`PP per second`),$(`🔧`,`Purge Dividend`,`16 Purges → free 10%`),$(`✦`,`Earn PP`,`Every shortest-Purge interval`)),Wy($(`◷`,`Shorter interval`),$(`✦`,`Whole PP only`,`Rounded down`)))],tierAutobuyers:[Ky(Wy($(`💿`,`Purge milestones`),$(`🤖`,`Autobuyers`,`Firmware → Automation`)),Wy($(`🏁`,`Factory challenges`),$(`⚡`,`Autobuyer upgrades`,`Faster buys`,.9)))],buyMax:[Ky(Wy($(`🔧`,`Firmware → Prestige`),$(`🛒`,`Purchasing → Buy max`,`All affordable levels`,1)),Wy($(`01`,`Bits mode`),$(`＋`,`One unit per Buy`)))],factoryChallenges:[Ky(Wy($(`↻`,`Restart Factory`,`A special rule`),$(`🏁`,`Beat the goal`,void 0,1),$(`⚡`,`Autobuyer speed upgrade`)))],trials:[Ky(Gy($(`◷`,`Daily`),$(`◴`,`Weekly`),$(`◉`,`Monthly`)),Wy($(`🏁`,`Play alongside main game`),$(`🏆`,`Win rewards`),$(`🔥`,`Daily streak`,`Speed bonus`)))],compute:[Ky(Wy($(`✦`,`100 PP opens Compute`),$(`▤`,`Compute tiers`,`Make Flops`,.8),$(`📈`,`Factory boost`)))],sleep:[Ky(Wy($(`💤`,`Away`),$(`◷`,`Catch up on return`,`${li*100}% for longer absences`,li),$(`🔧`,`Sleep mode cap`,`Firmware → More time`)))],achievements:[Ky(Wy($(`◎`,`Reach a goal`,void 0,.85),$(`⭐`,`Earn stars`),$(`🎁`,`Some give bonuses`,`More groups unlock`)))],reboot:[Ky(Wy($(`◈`,`Current era`),$(`⏻`,`Start a new era`,`Only when you confirm`),$(`✦`,`Kernels`,`Upgrades survive Reboots`)))],rewardedAds:[Ky(Gy($(`▶`,`Watch if offered`,`100% Sleep progress`,1),$(`☑`,`Ad-free: tap`,`100% Sleep progress`,1),$(`→`,`Leave as-is`,`${li*100}% Sleep progress`,li)))],store:[Ky(Gy($(`🧪`,`Sandbox`),$(`💤`,`Sleep mode`),$(`♡`,`About → Support TENS`)),Wy($(`☑`,`Already purchased?`),$(`↻`,`Settings → Restore purchases`)))],cloudSave:[Ky(Wy($(`☁`,`Cloud backup`,`Sign in & upload`),$(`📱`,`Another device`,`Sign in & restore`),$(`✓`,`Continue your progress`)))]},Yy=K.dialog`
  background: ${({theme:e})=>e.color.surfaceRaised};
  border: 1px solid ${({theme:e})=>e.color.border};
  border-radius: ${({theme:e})=>e.radius.lg};
  color: ${({theme:e})=>e.color.text};
  inset: auto 0 calc(${({theme:e})=>e.space.md} + env(safe-area-inset-bottom));
  margin: 0 auto;
  max-height: min(34rem, calc(100dvh - 2rem - env(safe-area-inset-bottom) - env(safe-area-inset-top)));
  max-width: calc(100% - 2rem - env(safe-area-inset-left) - env(safe-area-inset-right));
  overflow: auto;
  overscroll-behavior: contain;
  padding: ${({theme:e})=>e.space.lg};
  width: 27rem;

  ${({$full:e,$chapter:t,theme:n})=>e&&G`
    background: ${t?n.color.page:`radial-gradient(ellipse at 50% 0%, ${n.color.surfaceRaised}, ${n.color.page} 72%)`};
    border: 0;
    border-radius: 0;
    box-sizing: border-box;
    height: 100dvh;
    inset: 0;
    margin: 0;
    max-height: none;
    max-width: none;
    padding: 0;
    width: 100%;

    &[open] { display: flex; }
  `}

  ${({$factoryChain:e})=>e&&G`
    box-sizing: border-box;
    height: fit-content;
    inset: env(safe-area-inset-top) env(safe-area-inset-right) env(safe-area-inset-bottom) env(safe-area-inset-left);
    margin: auto;
  `}

  &::backdrop {
    background: color-mix(in srgb, ${({theme:e})=>e.color.page} 68%, transparent);
  }
`,Xy=K.div`
  margin: auto;
  max-width: 36rem;
  padding: calc(clamp(1.5rem, 6vh, 4rem) + env(safe-area-inset-top))
    calc(1.25rem + env(safe-area-inset-right))
    calc(1.5rem + env(safe-area-inset-bottom))
    calc(1.25rem + env(safe-area-inset-left));
  width: 100%;
`,Zy=K.div`
  color: ${({theme:e})=>e.color.textMuted};
  font-family: ${({theme:e})=>e.font.mono};
  font-size: 0.75rem;
  letter-spacing: 0.12em;
  margin-bottom: 1rem;
  text-transform: uppercase;
`,Qy=K.p`
  background: ${({theme:e})=>e.color.surfaceSunken};
  border-inline-start: 2px solid ${({theme:e})=>e.color.accent};
  color: ${({theme:e})=>e.color.text};
  font: 0.85rem/1.6 ${({theme:e})=>e.font.mono};
  margin: 0;
  overflow-wrap: anywhere;
  padding: 0.55rem 0.8rem;
  white-space: pre-line;
`,$y=K.div`
  display: grid;
  gap: 0.75rem;
`,e2=K.span`
  align-items: center;
  background: ${({theme:e})=>e.color.surfaceSunken};
  border-radius: ${({theme:e})=>e.radius.md};
  display: inline-flex;
  font-size: ${({theme:e})=>e.type.scale.lg.size};
  height: 2.5rem;
  justify-content: center;
  width: 2.5rem;
`,t2=K.h2`
  font-family: ${({theme:e})=>e.font.display};
  font-size: ${({$full:e,theme:t})=>e?`clamp(1.65rem, 6vw, 2.7rem)`:t.type.scale.lg.size};
  margin: ${({theme:e})=>e.space.md} 0 ${({theme:e})=>e.space.xs};
  outline: none;
`,n2=K.p`
  color: ${({theme:e})=>e.color.textMuted};
  line-height: 1.5;
  margin: 0;
`,r2=K.p`
  clip-path: inset(50%);
  height: 1px;
  margin: -1px;
  overflow: hidden;
  position: absolute;
  white-space: nowrap;
  width: 1px;
`,i2=K.div`
  display: flex;
  gap: ${({theme:e})=>e.space.xs};
  margin-top: ${({theme:e})=>e.space.md};
`,a2=K.span`
  background: ${({theme:e,$current:t})=>t?e.color.accent:e.color.border};
  border-radius: ${({theme:e})=>e.radius.pill};
  height: 0.375rem;
  width: ${({$current:e})=>e?`1rem`:`0.375rem`};
`,o2=K.div`
  display: flex;
  flex-wrap: wrap;
  gap: ${({theme:e})=>e.space.xs};
  margin-top: ${({theme:e})=>e.space.md};

  > button:last-child {
    margin-inline-start: auto;
  }
`,s2=({guide:e,factoryPurchase:t,initialIndex:n=0,onAcknowledge:r,onAdvance:i})=>{let a=(0,W.useRef)(null),o=(0,W.useRef)(null),s=(0,W.useId)(),c=(0,W.useId)(),[l,u]=(0,W.useState)(n),{title:d,body:f,icon:p,openingFinale:m}=e.steps[l],h=!!(e.firstRunOnly||m),g=e.layout===`factoryChain`,_=e.presentation===`full`&&!g,v=l===e.steps.length-1,y=Jy[e.id]?.[l];(0,W.useLayoutEffect)(()=>{let e=a.current,t=document.activeElement;return typeof e.showModal==`function`?e.showModal():e.setAttribute(`open`,``),()=>{typeof e.close==`function`?e.close():e.removeAttribute(`open`),t?.isConnected&&(e.contains(document.activeElement)||document.activeElement===document.body)&&t.focus()}},[]),(0,W.useLayoutEffect)(()=>{a.current.scrollTop=0,o.current.focus()},[l]);let b=e=>{if(e.key===`Escape`&&(e.preventDefault(),e.stopPropagation()),e.key!==`Tab`)return;let t=Array.from(a.current.querySelectorAll(`button:not(:disabled)`)).filter(e=>e.getClientRects().length>0),n=t[0],r=t.at(-1);e.shiftKey&&(document.activeElement===n||document.activeElement===o.current)?(e.preventDefault(),r.focus()):!e.shiftKey&&document.activeElement===r&&(e.preventDefault(),n.focus())},x=()=>{let e=l+1;u(e),i?.(e)},S=!g&&!h&&(0,J.jsxs)(J.Fragment,{children:[_&&(0,J.jsx)(Zy,{children:`TENS / Field guide`}),(0,J.jsx)(e2,{"aria-hidden":`true`,children:p}),(0,J.jsx)(t2,{$full:_,id:s,ref:o,tabIndex:-1,children:d}),y?(0,J.jsxs)(J.Fragment,{children:[(0,J.jsx)(r2,{id:c,children:f}),(0,J.jsx)(wy,{rows:y},l)]}):_?(0,J.jsx)($y,{id:c,children:f.split(`

`).map((e,t)=>e.includes(`
`)?(0,J.jsx)(Qy,{children:e},t):(0,J.jsx)(n2,{children:e},t))}):(0,J.jsx)(n2,{id:c,children:f}),e.steps.length>1&&(0,J.jsx)(i2,{"aria-label":`Step ${l+1} of ${e.steps.length}`,role:`img`,children:e.steps.map((e,t)=>(0,J.jsx)(a2,{$current:l===t},e.title))}),(0,J.jsx)(o2,{children:(0,J.jsx)(aa,{onClick:v?r:x,type:`button`,variant:`primary`,children:v?e.finishLabel??`Got it`:`Next`})})]});return(0,J.jsx)(Yy,{$chapter:h,$factoryChain:g,$full:_,"aria-describedby":c,"aria-labelledby":s,"aria-modal":`true`,"data-guide-sheet":!0,"data-guide-presentation":_?`full`:`sheet`,onCancel:e=>e.preventDefault(),onKeyDown:b,ref:a,role:`dialog`,children:g?(0,J.jsx)(iy,{copyId:c,heading:o,onAcknowledge:r,purchase:t,title:d,titleId:s}):h?(0,J.jsx)(uy,{body:f,copyId:c,heading:o,icon:p,index:l,openingFinale:m,title:d,titleId:s,finishLabel:e.finishLabel,onAction:v?r:x,total:e.steps.length}):_?(0,J.jsx)(Xy,{children:S}):S})},c2={"overview section":null,"byte foundry section":null,"sleep mode section":null,"milestones section":{kind:`googolReached`},"storage section":{kind:`storageUnlocked`},"scale up section":{kind:`scaleUpRevealed`},"accelerate section":{kind:`accelerateUnlocked`},"overclock section":{kind:`anyOf`,conditions:[{kind:`tierPurchased`,tierId:`tier10`},{kind:`achievementEarned`,id:`tier10Bought`}]},"power section":{kind:`anyOf`,conditions:[{kind:`powerPageUnlocked`},{kind:`achievementEarned`,id:`powerUser`}]},"prestige section":{kind:`googolReached`},"prestige ladder section":{kind:`googolReached`},"factory challenges section":{kind:`challengesPageUnlocked`},"tier autobuyers section":{kind:`lifetimePurges`,min:1},"compute flops section":{kind:`computeFlopsPageUnlocked`},"reboot section":{kind:`rebootReached`},"achievements section":{kind:`storageUnlocked`}},l2=`0.47.0`,u2={kind:`always`},d2={kind:`byteCreated`},f2={kind:`lifetimePurges`,min:1};c2[`power section`];var p2=(e,t,n)=>({title:e,body:t,icon:n}),m2={id:`lastBit`,introducedIn:`0.51.0`,updatedIn:`0.51.0`,page:`foundry`,manualSection:`overview section`,priority:1e3,trigger:u2,firstRunOnly:!0,previewOnly:!0,presentation:`full`,finishLabel:`Take the shift`,steps:[p2(`No response`,`The machine had been silent for so long that the night shift stopped logging it as a fault. Then, at 03:17, a light came on behind the glass.

ARCHIVE UNREADABLE
SURVIVORS: 1 BIT

The incident report called this “better than zero.” It was the only part of the report anyone agreed on.`,`📟`),p2(`The smallest possible reply`,`A bit couldn’t tell you who built the machine, what it had been counting, or why someone had left in such a hurry. But the bit was a 1.

Someone, somewhere, had answered yes. The machine had lost the question.`,`01`),p2(`A very small Foundry`,`Under the console sat a workbench labelled BYTE FOUNDRY. Its manual had been stripped for parts. Somebody had pencilled a note on the cover:

If the big machine won’t start, build a smaller machine that will.

Beside it was a single button. The label had worn down to four letters: PING.`,`🔥`),p2(`A note from the night shift`,`Beyond the workbench were ten dark inspection windows. You could just make out a production line behind the first. The others were too far away to see.

A note was stuck to the glass: If a machine further down the line starts up before you’ve built it, don’t panic. It did that to me too.

There was no signature. On the back, someone had written your shift number.`,`▤`),p2(`Awaiting operator`,`The console flickered again.

ESTIMATED REPAIR TIME: OUT OF RANGE
OPERATOR PRESENT. THAT HELPS.

For the first time all night, the machine was waiting for something it couldn’t do by itself.`,`⏻`)]},h2=2,g2={...m2,steps:[p2(`An answer`,`The night shift had stopped logging the silence. Now the console had answered, and nobody was here to hear it but you.

Then the screen went dark again. The workbench beside it stayed lit.`,`📟`),p2(`The workbench`,`Someone had left a note on the workbench: If the big machine won’t start, build a smaller one that will.

There was no signature. On the back, someone had written your shift number.`,`🔥`)]},_2={...p2(`Company at last`,`You took your hand off the button. The counter kept moving.

You turned over the note and wrote beneath your shift number: “It’s still running.”

For the first time all night, you weren’t the only one on shift.`,`◈`),openingFinale:!0},v2=e=>e===h2?g2:m2,y2=(e,t)=>Number.isInteger(e)&&e>=0&&e<v2(t).steps.length,b2=e=>!e?.seen?.lastBit&&(!y2(e?.openingScene,e?.openingVersion)||e.openingScene===0&&e.openingVersion===h2),x2=(e,t)=>{if(t?.id===`lastBit`&&y2(e.guides?.openingScene,e.guides?.openingVersion))return v2(e.guides.openingVersion);if(t?.id===`byteFoundry`&&A2(e,`lastBit`)){let e=p2(`Upgrade the Data Stream`,`Upgrade Capacity stores more bits. Upgrade Bitrate makes them arrive faster. Either upgrade takes your stored bits at once, then new ones until its bar fills.`,`📶`);return{...t,steps:[_2,e]}}return t},S2=`openingPrelude`,C2=[g2,{id:S2,introducedIn:`0.57.0`,updatedIn:`0.57.0`,page:`foundry`,manualSection:`overview section`,priority:1e3,trigger:u2,firstRunOnly:!0,previewOnly:!0,presentation:`full`,finishLabel:`Start`,steps:[p2(`One bit left`,`The Factory has gone quiet, but the Foundry console still responds.

Send a Ping. See what still answers.`,`📟`)]},{id:`byteFoundry`,milestone:`First Compile`,previewOnly:!0,presentation:`full`,introducedIn:`0.9.0`,updatedIn:`0.72.0`,whatsNew:{"0.72.0":`Every Capacity upgrade is now ×10 and costs the Capacity you had, and sizes read in KB and MB. In your first Factory run, Kilobytes make ×10 and Capacity waits for Bitrate.`},page:`foundry`,manualSection:`byte foundry section`,priority:100,trigger:d2,steps:[p2(`Byte Foundry`,`Compile turns your first 8 Bits into a generator. It fills the Data Stream on its own.`,`🔥`),p2(`Upgrade the Data Stream`,`Tap Upgrade Capacity to hold more bits, or Upgrade Bitrate to get them faster. The upgrade takes your stored bits at once, then new ones until its bar fills. After Compile, the generator fills the stream automatically.`,`📶`)]},{id:`storage`,introducedIn:`0.11.0`,updatedIn:`0.72.0`,whatsNew:{"0.72.0":`Your first disk now installs free with one tap.`},page:`foundry`,manualSection:`storage section`,priority:90,steps:[p2(`Storage & Disks`,`Your Data Stream can now feed a Storage Pool, which builds disks. Tap Install 1 KB disk: the first one is free.`,`💾`),p2(`Move data sooner`,`Ping a pool to boost its transfers. Tap an empty disk to prioritize filling it with available data.`,`⚡`)]},{id:`poolSpeed`,introducedIn:`0.49.0`,updatedIn:`0.49.0`,page:`foundry`,manualSection:`storage section`,priority:65,trigger:{kind:`foundrySpeedUnlocked`,min:2},steps:[p2(`Pool speed`,`Open a pool to set its own speed or let it follow the Data Stream. Higher speeds fill the first part faster and the last part slower.`,`⚡`)]},{id:`factory`,milestone:`Byte Factory unlocked`,presentation:`full`,layout:`factoryChain`,introducedIn:`0.1.0`,updatedIn:`0.41.0`,page:`game`,manualSection:`overview section`,priority:100,trigger:{kind:`factoryUnlocked`},steps:[p2(`Foundry feeds the Factory`,`Your first disk brought the Factory back online. The Foundry supplies data; the Factory puts it to work.`,`🏭`)]},{id:`accelerate`,introducedIn:`0.6.0`,updatedIn:`0.57.0`,whatsNew:{"0.57.0":`Accelerate opens at 1,000 B. Its first level costs 1,000 B until Megahertz myth lowers the starting price to 10 B.`},page:`game`,manualSection:`accelerate section`,priority:85,trigger:{kind:`anyOf`,conditions:[{kind:`accelerateUnlocked`},f2]},steps:[p2(`Accelerate`,`Spend Bytes on Accelerate to make every Factory tier deliver more often.`,`⚡`)]},{id:`scaleUp`,introducedIn:`0.5.1`,updatedIn:`0.41.0`,page:`game`,manualSection:`scale up section`,priority:80,steps:[p2(`Scale Up`,`Complete the levels shown on the card to Scale Up. It restarts Factory production, multiplies it by 2, and opens the next tier when one remains.`,`📈`)]},{id:`overclock`,introducedIn:`0.10.0`,updatedIn:`0.41.0`,page:`game`,manualSection:`overclock section`,priority:75,steps:[p2(`Overclock`,`Complete levels of the final tier to Overclock. It restarts the Factory and strengthens future Accelerate purchases.`,`🌐`)]},{id:`power`,milestone:`Power unlocked`,presentation:`full`,introducedIn:`0.10.0`,updatedIn:`0.51.0`,whatsNew:{"0.51.0":`Reformat only resets Power tiers that have unlocked Auto-charge.`},page:`boosters`,manualSection:`power section`,priority:100,steps:[p2(`Power`,`The console shows a new reading. Storage wasn’t only keeping a record; it was charging the machine. Data Lakes turn stored data into Power units, starting with Cells. Spend them on Boosts or charge them into the next tier.`,`⚡`),p2(`Charge up`,`Charge ups use 8 units of the same tier. Build its Charger to unlock Auto-charge, then manage it in Firmware → Automation.`,`🔌`)]},{id:`boosts`,introducedIn:`0.11.0`,updatedIn:`0.70.0`,whatsNew:{"0.59.0":`Auto Boost now runs when you log in: with no Boost running, it starts a 10-hour Eco Boost from your highest automated Power tier.`,"0.70.0":`Sprint rewards store first. Set Default Boost once in Firmware for both overflow rewards and login Auto Boost.`},page:`boosters`,manualSection:`power section`,priority:80,trigger:{kind:`anyOf`,conditions:[{kind:`computeEntityBuilt`,fromIndex:0},{kind:`achievementEarned`,id:`powerUser`}]},steps:[p2(`Boosts`,`Choose Turbo for a short, strong Boost, Eco for a longer one, or Balanced in between. Higher Power tiers can boost more of the Factory and Foundry. For automatic spending, set Default Boost in Firmware → Automation. It starts on Eco.`,`🌟`)]},{id:`dataLakes`,introducedIn:`0.15.1`,updatedIn:`0.36.0`,page:`foundry`,manualSection:`storage section`,priority:70,trigger:{kind:`factoryUnlocked`},steps:[p2(`Data Lakes`,`After building the pool’s first disk, use the lake’s price button to turn stored data into Power units. Smaller lake disks consolidate into larger ones.`,`💧`)]},{id:`tapeDrives`,introducedIn:`0.60.0`,updatedIn:`0.60.0`,page:`foundry`,manualSection:`storage section`,priority:71,trigger:{kind:`tapeDrivesUnlocked`},steps:[p2(`Tape Drives`,`After your first Flush, the smaller disks share a 1,000-unit staging bar. A Booster can spend from that bar before it’s full; a cost of 345 leaves 5 if you have 350. Tape Drives consolidate automatically and spend whole. Larger sizes unlock after 10 and 100 Flushes of the same pool.`,`📼`)]},{id:`googol`,introducedIn:`0.2.0`,updatedIn:`0.42.0`,page:`milestones`,manualSection:`milestones section`,priority:90,steps:[p2(`Go Googol`,`Reaching Googol opens the path to a Purge and permanent upgrades. Check Milestones for the next major goal.`,`🏁`)]},{id:`prestigeLadder`,introducedIn:`0.2.0`,updatedIn:`0.42.0`,page:`milestones`,manualSection:`prestige ladder section`,priority:80,steps:[p2(`Prestige ladder`,`Scale Up, Overclock, and Purge restart different parts of a run. Each trades progress for a lasting boost or new unlock.`,`📈`)]},{id:`purge`,milestone:`Go Googol`,presentation:`full`,introducedIn:`0.2.0`,updatedIn:`0.42.0`,page:`game`,manualSection:`prestige section`,priority:95,steps:[p2(`Purge`,`The console offers to clear the production floor. It doesn’t offer to make the decision for you. A Purge restarts the Factory in exchange for Purge Points, which buy lasting upgrades in Firmware. The Foundry keeps producing. Reading this doesn’t start a Purge.`,`💿`)]},{id:`firmware`,introducedIn:`0.2.0`,updatedIn:`0.43.0`,page:`perks`,manualSection:`prestige section`,priority:100,trigger:f2,steps:[p2(`Firmware & Purge Points`,`Spend Purge Points on lasting upgrades in Firmware → Prestige. The Speed bonus costs 1 PP and grows with your Purge count.`,`🔧`)]},{id:`autobuyerJumpStart`,introducedIn:`0.68.0`,updatedIn:`0.68.0`,page:`perks`,manualSection:`prestige section`,priority:96,trigger:f2,eligible:e=>e.autobuyerJumpStartUnlocked===!0&&!e.challenges?.active&&!e.runLevers&&!e.runPeaks,steps:[p2(`Autobuyer Jump Start`,`An enabled autobuyer buys your first generator in an untouched tier as soon as you can afford it. The next buy waits the full interval. Production ticks stay the same.`,`⚡`)]},{id:`scaleUpHeadStart`,introducedIn:`0.60.0`,updatedIn:`0.60.0`,page:`perks`,manualSection:`prestige section`,priority:96,trigger:f2,eligible:e=>!e.challenges?.active&&((e.purge?.points??0)>=30||(e.scaleUpHeadStartLevel??0)>0),steps:[p2(`Scale Up Head Start`,`Start your next normal Factory run with Scale Ups already done and their production bonuses active. The first costs 30 PP; each further level costs ten times as much. Challenges and Sprints start as usual.`,`⏩`)]},{id:`purgeDividend`,introducedIn:`0.59.0`,updatedIn:`0.70.0`,whatsNew:{"0.61.2":`Your 16th Purge now unlocks level 1 for free. Level 2 costs 100 PP, and later levels cost 100 times more each.`,"0.70.0":`Each payout now rounds down to whole PP. A payout under 1 PP pays nothing.`},page:`perks`,manualSection:`prestige section`,priority:95,trigger:f2,eligible:gc,steps:[p2(`Purge Dividend`,`Your 16th Purge unlocks 10% of your best Purge PP per second for free. Upgrade it in Firmware → Prestige. It pays a portion every time your shortest Purge duration elapses. Payouts round down to whole PP; fractions are discarded.`,`✦`)]},{id:`tierAutobuyers`,introducedIn:`0.3.0`,updatedIn:`0.45.0`,page:`perks`,manualSection:`tier autobuyers section`,priority:85,steps:[p2(`Tier Autobuyers`,`Purge milestones unlock tier autobuyers. Pause or resume them in Firmware → Automation and clear Factory challenges to unlock speed upgrades.`,`🤖`)]},{id:`buyMax`,introducedIn:`0.25.0`,updatedIn:`0.43.0`,page:`perks`,manualSection:`overview section`,priority:80,trigger:{kind:`buyMaxUnlocked`},steps:[p2(`Buy max`,`Turn on Buy max in Firmware → Prestige → Purchasing to buy all affordable levels at once. In Bits mode, Buy still buys one unit.`,`🛒`)]},{id:`factoryChallenges`,introducedIn:`0.35.0`,updatedIn:`0.70.0`,whatsNew:{"0.70.0":`Your first F1 clear has optional contextual help. Open How challenges work for an overview.`,"0.62.0":`Factory Challenges now pause your current Purge. Exit or finish to pick up where you left off.`},page:`challenges`,manualSection:`factory challenges section`,priority:85,steps:[p2(`Factory challenges`,`Factory Challenges run under special rules while your current Purge waits. Beat the goal to unlock speed upgrades for that automation, or exit any time to resume your Purge.`,`🏁`)]},{id:`trials`,introducedIn:`0.35.0`,updatedIn:`0.50.0`,whatsNew:{"0.49.0":`Trial wins now pay rewards and build a streak that speeds up your Factory.`,"0.50.0":`Trials are now Sprints, in the new Arena. Auto-pause is now set per Sprint, in its details.`},page:`arena`,manualSection:`milestones section`,priority:90,trigger:{kind:`dailyChallengesUnlocked`},steps:[p2(`Sprints`,`The Daily, Weekly, and Monthly Sprints run alongside your main game. Win them for rewards, and keep a Daily streak for a speed bonus.`,`🏆`)]},{id:`compute`,introducedIn:`0.14.0`,updatedIn:`0.41.0`,page:`compute`,manualSection:`compute flops section`,priority:90,steps:[p2(`Compute (Flops)`,`Compute opens at 100 PP. Spend PP on Compute tiers to generate Flops and boost Factory production.`,`🖥️`)]},{id:`sleep`,introducedIn:`0.9.1`,updatedIn:`0.68.0`,page:`perks`,manualSection:`sleep mode section`,priority:65,trigger:f2,steps:[p2(`Sleep mode`,`While you’re away, the game catches up at ${li*100}% speed for longer absences. Upgrade the cap in Firmware to catch up for longer. Sleep achievements count real time away, regardless of the cap.`,`💤`)]},{id:`achievements`,introducedIn:`0.36.0`,updatedIn:`0.59.0`,whatsNew:{"0.59.0":`Kilo-what? now raises every tier’s per-level multiplier from ×1 to ×1.1, and all ten Level power achievements take it to ×1.6.`,"0.49.0":`Each achievement shows ◎ what it takes until you earn it, then 🎁 what it gave. Tap ⓘ for the fine print in the Manual. Ping achievements now reward you: longer-lasting, stronger Pings. A few joke achievements moved to the secret Dark web.`},page:`achievements`,manualSection:`achievements section`,priority:90,availability:`achievements`,steps:[p2(`Achievements`,`Earn stars for reaching goals and pick up bonuses from some achievements. New groups appear as you progress.`,`⭐`)]},{id:`reboot`,milestone:`First Reboot`,milestoneTrigger:{kind:`eraCount`,min:1},presentation:`full`,introducedIn:`0.14.0`,updatedIn:`0.43.0`,page:`hyperscale`,manualSection:`reboot section`,priority:90,steps:[p2(`Reboot & Kernels`,`The machine is ready to start a new era. This time, it knows what to carry forward. A Reboot awards Kernels for upgrades that last across Reboots. You decide when to begin; the guide does not start a Reboot.`,`⏻`)]},{id:`rewardedAds`,introducedIn:`0.29.0`,updatedIn:`0.56.0`,whatsNew:{"0.56.0":`Ad-free players can claim full-speed Sleep mode with one tap and no video. If you don’t tap, you keep 50%.`},page:`settings`,manualSection:`sleep mode section`,priority:40,trigger:d2,legacyDeviceScoped:!0,availability:`rewardedAds`,steps:[p2(`Rewarded video`,`When offered on the Sleep mode notice, a video (or one tap, if you’re ad-free) raises that return’s offline progress to full speed. Leave it and you keep 50%.`,`▶`)]},{id:`store`,introducedIn:`0.29.0`,updatedIn:`0.46.0`,page:`settings`,manualSection:`overview section`,priority:45,trigger:u2,legacyDeviceScoped:!0,availability:`store`,steps:[p2(`Store`,`Find optional purchases where you use them, such as Sandbox, Sleep mode, and About. Use Restore purchases in Settings to recover supported purchases from your store account.`,`🛒`)]},{id:`cloudSave`,introducedIn:`0.29.0`,updatedIn:`0.29.0`,page:`settings`,manualSection:`overview section`,priority:50,trigger:u2,legacyDeviceScoped:!0,availability:`cloudSave`,steps:[p2(`Cloud backup`,`Sign in under Settings → Cloud backup to back up your progress. Sign in on another device to restore it.`,`☁`)]}].map(e=>({...e,trigger:e.trigger??c2[e.manualSection]??u2})),w2=Object.assign(Object.create(null),Object.fromEntries(C2.map(e=>[e.id,e]))),T2=()=>({seen:{},catalog:2}),E2=(e,t)=>{if(e===t)return 0;if(e===`next`)return 1;if(t===`next`)return-1;let n=String(e??``).split(`.`).map(e=>Number.parseInt(e,10)||0),r=String(t??``).split(`.`).map(e=>Number.parseInt(e,10)||0);for(let e=0;e<Math.max(n.length,r.length,3);e+=1){let t=(n[e]??0)-(r[e]??0);if(t!==0)return t<0?-1:1}return 0},D2=e=>{let t=JSON.stringify([e.steps,Object.values(e.whatsNew??{})]),n=0;for(let e=0;e<t.length;e+=1)n=Math.imul(n,31)+t.charCodeAt(e)|0;return`next:${n.toString(36)}`},O2=e=>e.updatedIn===`next`?D2(e):e.updatedIn,k2=e=>typeof e==`string`&&/^(?:\d+\.\d+\.\d+|next:-?[a-z0-9]+)$/.test(e),A2=(e,t)=>Object.hasOwn(w2,t)&&k2(e.guides?.seen?.[t]),j2=(e,t)=>e.availability===`achievements`?rr.enabled:!e.availability||!!t[e.availability],M2=(e,t={})=>C2.filter(n=>(!n.firstRunOnly||y2(e.guides?.openingScene,e.guides?.openingVersion)&&!e.intro?.byteCreated&&!e.intro?.mainGameUnlocked)&&j2(n,t)&&Qc(e,n.trigger)&&(!n.eligible||n.eligible(e))),N2=(e,{capabilities:t}={})=>M2(e,t).filter(t=>!t.previewOnly&&!A2(e,t.id)).sort((e,t)=>t.priority-e.priority),P2=e=>t=>{let n=w2[e];if(!n||A2(t,e))return t;let r={...t.guides??T2()};return e===`lastBit`&&(delete r.openingScene,delete r.openingVersion),{...t,guides:{...r,seen:{...r.seen,[e]:O2(n)}}}},F2=e=>{let t=Object.fromEntries(Object.entries(e?.done??{}).filter(([,e])=>e===!0)),n=typeof e?.active==`string`?e.active:void 0;return n||Object.keys(t).length?{...n?{active:n}:{},done:t}:void 0},I2=(e,t,n={})=>{let{seen:r,catalog:i}=t??{},a=Object.fromEntries(Object.entries(r??{}).filter(([e,t])=>Object.hasOwn(w2,e)&&k2(t)));if(!i)for(let t of M2(e))t.legacyDeviceScoped||a[t.id]||E2(t.introducedIn,l2)>0||(a[t.id]=l2);if(i!==2)for(let e of C2){let t=n[e.id];e.legacyDeviceScoped&&!a[e.id]&&k2(t)&&(a[e.id]=t)}let{openingScene:o,openingVersion:s}=t??{},c=y2(o,s)&&!a.lastBit?{openingScene:o,...s===h2?{openingVersion:s}:{}}:{},l=t?.scaleUpRevealed===!0?{scaleUpRevealed:!0}:{},u=F2(t?.missions),d=Object.fromEntries(Object.entries(t?.missionUses??{}).filter(([e,t])=>Pc(e)&&Number.isSafeInteger(t)&&t>0).map(([e,t])=>[e,Math.min(t,10)]));return Ws({...e,guides:{...T2(),seen:a,...c,...l,...t?.accelerateRevealed===!0?{accelerateRevealed:!0}:{},...u?{missions:u}:{},...Object.keys(d).length?{missionUses:d}:{}}})},L2=`modulepreload`,R2=function(e){return`/tens/`+e},z2={},B2={},V2=function(e){return e.pathname.endsWith(`.css`)},H2=function(e,t,n){if(t in e)return e[t];let r=n();if(!r){e[t]=void 0;return}let i=r.then(()=>{e[t]=void 0},n=>{throw delete e[t],n});return e[t]=i,i},U2=function(e,t,n){let r=Promise.resolve();if(t&&t.length>0){let e,i=document.querySelector(`meta[property=csp-nonce]`),a=i?.nonce||i?.getAttribute(`nonce`);function o(e){return Promise.all(e.map(e=>Promise.resolve(e).then(e=>({status:`fulfilled`,value:e}),e=>({status:`rejected`,reason:e}))))}function s(e){return import.meta.resolve?new URL(import.meta.resolve(e)):new URL(e,import.meta.url)}r=o(t.map(t=>{t=R2(t,n);let r=s(t),i=V2(r);return H2(z2,r.href,()=>{if(e===void 0){e={all:new Set,styles:new Set};let t=document.getElementsByTagName(`link`);for(let n=t.length-1;n>=0;n--){let r=t[n];e.all.add(r.href),r.rel===`stylesheet`&&e.styles.add(r.href)}}let t=i?e.styles:e.all,n=i?B2[r.href]:void 0;if(!n&&t.has(r.href))return;let o=document.createElement(`link`);if(o.rel=i?`stylesheet`:L2,i||(o.as=`script`),o.crossOrigin=``,o.href=r.href,a&&o.setAttribute(`nonce`,a),n&&delete B2[r.href],n?.isConnected?n.replaceWith(o):document.head.appendChild(o),i)return new Promise((e,t)=>{let n=i=>{o.removeEventListener(`load`,n),o.removeEventListener(`error`,n),i.type===`error`?(B2[r.href]=o,t(Error(`Unable to preload CSS for ${r}`))):e(i)};o.addEventListener(`load`,n),o.addEventListener(`error`,n)})})}).filter(e=>e!==void 0))}function i(e){let t=new Event(`vite:preloadError`,{cancelable:!0});if(t.payload=e,window.dispatchEvent(t),!t.defaultPrevented)throw e}return r.then(t=>{for(let e of t||[])e.status===`rejected`&&i(e.reason);return e().catch(i)})},W2=()=>U2(()=>import(`./sentryAdapter-C_Z_ZXGB.js`),__vite__mapDeps([0,1])),G2={dark:{page:`#0c0d11`,surface:`#16181f`,surfaceRaised:`#1e212a`,surfaceSunken:`#262a34`,border:`#2a2e39`,borderStrong:`#3a3f4d`,text:`#eef1f7`,textMuted:`#98a1b2`,textFaint:`#6b7280`,accent:`#7c9bff`,good:`#57d98a`,warn:`#f0c260`,info:`#56b6f0`,violet:`#b39bff`,danger:`#f87171`,disabled:`#7d8595`},light:{page:`#e8ecf2`,surface:`#ffffff`,surfaceRaised:`#ffffff`,surfaceSunken:`#dfe4ec`,border:`#d4dae4`,borderStrong:`#bec7d4`,text:`#171a21`,textMuted:`#5c6675`,textFaint:`#808a99`,accent:`#3b5bdb`,good:`#0a6b30`,warn:`#875600`,info:`#1f7ac0`,violet:`#7048c4`,danger:`#d64545`,disabled:`#9aa0ab`}},K2={dark:{sm:`0 1px 2px rgba(0, 0, 0, 0.45)`,md:`0 6px 18px rgba(0, 0, 0, 0.55)`},light:{sm:`0 1px 3px rgba(20, 30, 60, 0.08)`,md:`0 8px 24px rgba(20, 30, 60, 0.12)`}},q2={dark:[`#60a5fa`,`#f472b6`,`#a78bfa`,`#fb923c`,`#22d3ee`,`#38bdf8`,`#f87171`,`#818cf8`],light:[`#2563eb`,`#db2777`,`#7c3aed`,`#ea580c`,`#0891b2`,`#0284c7`,`#dc2626`,`#4f46e5`]},J2={xs:`0.25rem`,sm:`0.4rem`,md:`0.6rem`,lg:`0.85rem`,xl:`1.25rem`,"2xl":`2rem`},Y2={sm:`6px`,md:`10px`,lg:`12px`,pill:`999px`},X2={minHeight:500,medium:600,expanded:900,wide:1360},Z2={duration:{fast:`0.05s`,base:`0.15s`,slow:`0.4s`},easing:{standard:`ease`,out:`ease-out`,inOut:`ease-in-out`}},Q2={display:`"Space Grotesk", system-ui, -apple-system, "Segoe UI", Roboto, Helvetica, Arial, sans-serif`,body:`"Inter", system-ui, -apple-system, "Segoe UI", Roboto, Helvetica, Arial, sans-serif`,mono:`ui-monospace, "SF Mono", Menlo, Consolas, "Liberation Mono", monospace`},$2={scale:{xs:{size:`0.72rem`,lineHeight:`1rem`},sm:{size:`0.82rem`,lineHeight:`1.15rem`},md:{size:`0.95rem`,lineHeight:`1.35rem`},lg:{size:`1.1rem`,lineHeight:`1.5rem`},xl:{size:`1.75rem`,lineHeight:`2.1rem`},hero:{size:`2.4rem`,lineHeight:`2.7rem`}},numeric:`tabular-nums`},e4={dark:{bevelHigh:`rgba(255, 255, 255, 0.09)`,bevelLow:`rgba(0, 0, 0, 0.45)`,depth:`rgba(0, 0, 0, 0.55)`},light:{bevelHigh:`rgba(255, 255, 255, 0.85)`,bevelLow:`rgba(20, 20, 50, 0.10)`,depth:`rgba(20, 20, 60, 0.22)`}},t4={tens:{label:`Tens`,description:`Game chrome in the original colours`,palette:{dark:{},light:{accent:`#3451c7`}},game:{dark:{frame:`#5b74d6`,glow:`#7c9bff`,heading:`#ffffff`,backdrop:[`#1c2340`,`#0c0d11`]},light:{frame:`#7088e2`,glow:`#3b5bdb`,heading:`#1e2f7a`,backdrop:[`#ffffff`,`#e8ecf2`]}}},tenspop:{label:`Tens Pop`,description:`Tens colours with round, glossy candy panels`,palette:{dark:{},light:{accent:`#3451c7`}},game:{dark:{frame:`#6f88ff`,glow:`#8fb0ff`,heading:`#ffffff`,backdrop:[`#25306a`,`#0c0d11`],corner:`16px`,pattern:`dots`,gloss:!0},light:{frame:`#6f8bff`,glow:`#3b5bdb`,heading:`#1e2f7a`,backdrop:[`#ffffff`,`#e4eaff`],corner:`16px`,pattern:`dots`,gloss:!0}}},tensneon:{label:`Tens Neon`,description:`Tens colours with a neon edge and bright glow`,palette:{dark:{},light:{accent:`#3451c7`}},game:{dark:{frame:`#7c9bff`,glow:`#a9bdff`,heading:`#ffffff`,backdrop:[`#1a2260`,`#05060a`],corner:`10px`,frameWidth:`2px`,edge:`linear-gradient(90deg, #2ee6ff, #7c9bff, #b39bff)`},light:{frame:`#5b74d6`,glow:`#3b5bdb`,heading:`#1e2f7a`,backdrop:[`#ffffff`,`#e6eaff`],corner:`10px`,frameWidth:`2px`,edge:`linear-gradient(90deg, #1f7ac0, #3451c7, #7048c4)`}}},tensretro:{label:`Tens Retro`,description:`Tens colours on square, scanlined panels`,palette:{dark:{},light:{accent:`#3451c7`}},game:{dark:{frame:`#5b74d6`,glow:`#7c9bff`,heading:`#ffffff`,backdrop:[`#141a33`,`#0c0d11`],corner:`0`,frameWidth:`3px`,pattern:`scanlines`},light:{frame:`#5b74d6`,glow:`#3b5bdb`,heading:`#1e2f7a`,backdrop:[`#f4f6fb`,`#e8ecf2`],corner:`0`,frameWidth:`3px`,pattern:`scanlines`}}},highcontrast:{label:`High Contrast`,description:`Black and white with bold outlines, for easy reading`,palette:{dark:{page:`#000000`,surface:`#000000`,surfaceRaised:`#0a0a0a`,surfaceSunken:`#121212`,border:`#ffffff`,borderStrong:`#ffffff`,text:`#ffffff`,textMuted:`#a6a6a6`,textFaint:`#8f8f8f`,accent:`#ffe14d`,good:`#4dff88`,warn:`#ffc233`,info:`#66ccff`,violet:`#d4b8ff`,danger:`#ff8080`,disabled:`#8c8c8c`},light:{page:`#ffffff`,surface:`#ffffff`,surfaceRaised:`#ffffff`,surfaceSunken:`#ececec`,border:`#000000`,borderStrong:`#000000`,text:`#000000`,textMuted:`#4a4a4a`,textFaint:`#5c5c5c`,accent:`#0033b3`,good:`#005a1f`,warn:`#6b3d00`,info:`#00467f`,violet:`#4b1fa6`,danger:`#990000`,disabled:`#6e6e6e`}},game:{dark:{frame:`#ffffff`,glow:`#ffe14d`,heading:`#ffffff`,backdrop:[`#000000`,`#000000`],corner:`6px`,frameWidth:`2px`,pattern:`none`},light:{frame:`#000000`,glow:`#0033b3`,heading:`#000000`,backdrop:[`#ffffff`,`#ffffff`],corner:`6px`,frameWidth:`2px`,pattern:`none`}}},classic:{label:`Classic`,description:`The original clean look`,palette:{dark:{},light:{}},game:null},arcade:{label:`Arcade`,description:`Neon cabinet glow`,palette:{dark:{page:`#0a0820`,surface:`#141036`,surfaceRaised:`#1b1645`,surfaceSunken:`#241d55`,border:`#382d78`,borderStrong:`#5a4bb0`,accent:`#2ee6ff`,textMuted:`#a7a2cf`,textFaint:`#7d77a8`},light:{page:`#ebe8ff`,surface:`#ffffff`,surfaceRaised:`#ffffff`,surfaceSunken:`#e6e2fb`,border:`#cfc7f5`,borderStrong:`#a99ce8`,accent:`#5124d6`,textMuted:`#57527a`}},game:{dark:{frame:`#7b5cff`,glow:`#2ee6ff`,heading:`#ffffff`,backdrop:[`#2a1a6b`,`#0a0820`]},light:{frame:`#8c72ff`,glow:`#5124d6`,heading:`#2c1580`,backdrop:[`#ffffff`,`#ebe8ff`]}}},forge:{label:`Forge`,description:`Brass, embers and iron`,palette:{dark:{page:`#130c07`,surface:`#1f150d`,surfaceRaised:`#291c11`,surfaceSunken:`#332315`,border:`#4d341f`,borderStrong:`#77532f`,accent:`#ff9b42`,textMuted:`#b3a08c`,textFaint:`#86735f`},light:{page:`#f1e6d6`,surface:`#fffaf2`,surfaceRaised:`#fffaf2`,surfaceSunken:`#f3e8d8`,border:`#dcc6a6`,borderStrong:`#c2a37c`,accent:`#a8470a`,textMuted:`#655645`}},game:{dark:{frame:`#c98d42`,glow:`#ffb35c`,heading:`#ffe2b8`,backdrop:[`#3a220f`,`#130c07`]},light:{frame:`#b8843a`,glow:`#a8470a`,heading:`#5b2c08`,backdrop:[`#fffaf2`,`#f1e6d6`]}}},circuit:{label:`Circuit`,description:`Phosphor-green terminal`,palette:{dark:{page:`#05110b`,surface:`#0c1d15`,surfaceRaised:`#11271c`,surfaceSunken:`#163024`,border:`#214b37`,borderStrong:`#2e6e50`,accent:`#45e6c8`,textMuted:`#95b3a5`,textFaint:`#6c8c7d`},light:{page:`#e2f0e7`,surface:`#ffffff`,surfaceRaised:`#ffffff`,surfaceSunken:`#e1efe6`,border:`#bcdcc7`,borderStrong:`#8fc1a0`,accent:`#0a6e5a`,textMuted:`#4d6358`}},game:{dark:{frame:`#2fa36b`,glow:`#45e6c8`,heading:`#d8ffe9`,backdrop:[`#0f3322`,`#05110b`]},light:{frame:`#3a9a68`,glow:`#0a6e5a`,heading:`#0c3d2a`,backdrop:[`#ffffff`,`#e2f0e7`]}}},beige:{label:`Beige`,description:`A 90s desktop PC`,palette:{dark:{page:`#1d1b17`,surface:`#2a2722`,surfaceRaised:`#333029`,surfaceSunken:`#3b3730`,border:`#4f4a40`,borderStrong:`#6d6658`,accent:`#8fb0ff`,textMuted:`#bdb6a6`,textFaint:`#8f8877`},light:{page:`#d6d1c4`,surface:`#f0ece2`,surfaceRaised:`#f5f2ea`,surfaceSunken:`#e2ddd0`,border:`#b4ad9c`,borderStrong:`#8f8877`,accent:`#1f3a8a`,textMuted:`#4f4a40`,good:`#08632c`}},game:{dark:{frame:`#a39b88`,glow:`#5fc4bc`,heading:`#f1ead8`,backdrop:[`#1f4a47`,`#1d1b17`],corner:`3px`},light:{frame:`#8f8877`,glow:`#1f3a8a`,heading:`#1c2b5e`,backdrop:[`#7fb9b3`,`#d6d1c4`],corner:`3px`}}},bios:{label:`BIOS`,description:`A blue setup screen`,palette:{dark:{page:`#000a4f`,surface:`#00106b`,surfaceRaised:`#001478`,surfaceSunken:`#001a85`,border:`#2a3aa8`,borderStrong:`#5566cc`,accent:`#ffe14d`,textMuted:`#b8c4ff`,textFaint:`#8090dd`},light:{page:`#d9def5`,surface:`#ffffff`,surfaceRaised:`#ffffff`,surfaceSunken:`#e3e7f8`,border:`#aab3e0`,borderStrong:`#7d88c9`,accent:`#0018a8`,textMuted:`#3d4580`}},game:{dark:{frame:`#c0c8ff`,glow:`#ffe14d`,heading:`#ffffff`,backdrop:[`#001a99`,`#000a4f`],corner:`0`,pattern:`none`},light:{frame:`#3344b8`,glow:`#0018a8`,heading:`#000f73`,backdrop:[`#ffffff`,`#d9def5`],corner:`0`,pattern:`none`}}},amber:{label:`Amber`,description:`A monochrome amber monitor`,palette:{dark:{page:`#0d0800`,surface:`#1a1100`,surfaceRaised:`#221700`,surfaceSunken:`#2a1c02`,border:`#4a3208`,borderStrong:`#6e4b0e`,accent:`#ffb000`,textMuted:`#d1a35a`,textFaint:`#9a7638`},light:{page:`#f5ead2`,surface:`#fffaf0`,surfaceRaised:`#fffaf0`,surfaceSunken:`#f2e6cc`,border:`#e0c896`,borderStrong:`#c9a560`,accent:`#8a5200`,textMuted:`#6b5330`}},game:{dark:{frame:`#b87a00`,glow:`#ffb000`,heading:`#ffcc66`,backdrop:[`#2e1d00`,`#0d0800`],pattern:`scanlines`},light:{frame:`#c18a2a`,glow:`#8a5200`,heading:`#5c3600`,backdrop:[`#fffaf0`,`#f5ead2`],pattern:`scanlines`}}},blueprint:{label:`Blueprint`,description:`A chip schematic`,palette:{dark:{page:`#0b2a4a`,surface:`#0d3057`,surfaceRaised:`#10365f`,surfaceSunken:`#133c68`,border:`#3d6a9a`,borderStrong:`#6d97c4`,accent:`#7cc2ff`,textMuted:`#b9d0e8`,textFaint:`#86a6c8`},light:{page:`#e4eef8`,surface:`#ffffff`,surfaceRaised:`#ffffff`,surfaceSunken:`#dde9f5`,border:`#a9c4e0`,borderStrong:`#6f97c2`,accent:`#0b4f94`,textMuted:`#3b5675`}},game:{dark:{frame:`#d8ecff`,glow:`#9fd3ff`,heading:`#ffffff`,backdrop:[`#14457a`,`#0b2a4a`],corner:`4px`,pattern:`dots`},light:{frame:`#2f6db0`,glow:`#0b4f94`,heading:`#0b2a4a`,backdrop:[`#ffffff`,`#e4eef8`],corner:`4px`,pattern:`dots`}}},silicon:{label:`Silicon`,description:`A polished wafer`,palette:{dark:{page:`#101215`,surface:`#1a1d22`,surfaceRaised:`#22262c`,surfaceSunken:`#2a2f36`,border:`#3a4049`,borderStrong:`#59616d`,accent:`#9ad8ff`,textMuted:`#aab3c0`,textFaint:`#7a8391`},light:{page:`#e6e9ee`,surface:`#fbfcfd`,surfaceRaised:`#fbfcfd`,surfaceSunken:`#e2e6ec`,border:`#c4cad3`,borderStrong:`#9aa3b0`,accent:`#3a4fb8`,textMuted:`#4d5562`}},game:{dark:{frame:`#9aa4b2`,glow:`#d29bff`,heading:`#eef2f7`,backdrop:[`#2a2140`,`#101215`],edge:`linear-gradient(90deg, #ff7eb3, #ffd36e, #7dffb0, #6ec8ff, #c98bff)`},light:{frame:`#8d97a6`,glow:`#7a3fd6`,heading:`#262c36`,backdrop:[`#ffffff`,`#e6e9ee`],edge:`linear-gradient(90deg, #e0457f, #d99a00, #1fae63, #1f8fd6, #8a4fe0)`}}},rpg:{label:`RPG Menu`,description:`Classic adventure menu windows`,palette:{dark:{page:`#05082a`,surface:`#0e1a5c`,surfaceRaised:`#12206b`,surfaceSunken:`#16277a`,border:`#3a4fa8`,borderStrong:`#8091d6`,accent:`#f5d77a`,textMuted:`#c3ccf2`,textFaint:`#8f9ad0`},light:{page:`#dfe4fb`,surface:`#ffffff`,surfaceRaised:`#ffffff`,surfaceSunken:`#e6eafb`,border:`#a7b2e6`,borderStrong:`#6c7bcc`,accent:`#1a2a8c`,textMuted:`#3f4a85`}},game:{dark:{frame:`#f2f4ff`,glow:`#ffffff`,heading:`#ffffff`,backdrop:[`#1b2a8a`,`#05082a`],corner:`6px`,pattern:`none`,frameWidth:`2px`},light:{frame:`#2b3ba3`,glow:`#1a2a8c`,heading:`#0e1a5c`,backdrop:[`#ffffff`,`#dfe4fb`],corner:`6px`,pattern:`none`,frameWidth:`2px`}}},scifi:{label:`Sci-fi HUD`,description:`A starship cockpit display`,palette:{dark:{page:`#03090f`,surface:`#07141f`,surfaceRaised:`#0a1a28`,surfaceSunken:`#0d2131`,border:`#164a63`,borderStrong:`#2a7899`,accent:`#3ff0ff`,textMuted:`#8fb8c8`,textFaint:`#5f8a9a`},light:{page:`#e3f2f6`,surface:`#fafeff`,surfaceRaised:`#fafeff`,surfaceSunken:`#ddeef3`,border:`#a3d0dc`,borderStrong:`#5fa8bd`,accent:`#006b80`,textMuted:`#3c5a64`}},game:{dark:{frame:`#2bd4e6`,glow:`#3ff0ff`,heading:`#e6fdff`,backdrop:[`#06324a`,`#03090f`],corner:`2px`},light:{frame:`#1497ad`,glow:`#006b80`,heading:`#03323d`,backdrop:[`#ffffff`,`#e3f2f6`],corner:`2px`}}},fantasy:{label:`Fantasy`,description:`Parchment, wood and gold`,palette:{dark:{page:`#1a120a`,surface:`#2a1e12`,surfaceRaised:`#322416`,surfaceSunken:`#3a2a19`,border:`#5c4326`,borderStrong:`#8a6a3a`,accent:`#e8c36a`,textMuted:`#cbb796`,textFaint:`#957f5e`},light:{page:`#e9dcbc`,surface:`#f7eed6`,surfaceRaised:`#faf3e0`,surfaceSunken:`#efe2c2`,border:`#cdb486`,borderStrong:`#a88a55`,accent:`#7a4a10`,textMuted:`#5c4a2e`,good:`#08632c`}},game:{dark:{frame:`#c9a24a`,glow:`#f0cf73`,heading:`#f6e3b4`,backdrop:[`#3d2a14`,`#1a120a`],pattern:`none`,frameWidth:`2px`},light:{frame:`#9a7a3a`,glow:`#7a4a10`,heading:`#4a2c08`,backdrop:[`#fbf4e2`,`#e9dcbc`],pattern:`none`,frameWidth:`2px`}}},voxel:{label:`Voxel`,description:`Blocks of grass and dirt`,palette:{dark:{page:`#141a10`,surface:`#222b1a`,surfaceRaised:`#283320`,surfaceSunken:`#2f3b25`,border:`#4a5a38`,borderStrong:`#6f8552`,accent:`#8fdc5a`,textMuted:`#b5c2a2`,textFaint:`#7f8f6c`},light:{page:`#d9e4c8`,surface:`#f6f9ef`,surfaceRaised:`#f6f9ef`,surfaceSunken:`#e3ebd4`,border:`#b4c69a`,borderStrong:`#86a064`,accent:`#2f6b12`,textMuted:`#4a5a38`}},game:{dark:{frame:`#8a7450`,glow:`#8fdc5a`,heading:`#eef5e2`,backdrop:[`#2a3a1c`,`#141a10`],corner:`0`,frameWidth:`3px`},light:{frame:`#8a7048`,glow:`#2f6b12`,heading:`#24400c`,backdrop:[`#f6f9ef`,`#d9e4c8`],corner:`0`,frameWidth:`3px`}}},candy:{label:`Candy`,description:`Bright, glossy and sweet`,palette:{dark:{page:`#1d0f22`,surface:`#2b1533`,surfaceRaised:`#331a3d`,surfaceSunken:`#3b1f47`,border:`#5e3570`,borderStrong:`#8d55a6`,accent:`#ff8fd0`,textMuted:`#d6b5e0`,textFaint:`#a07cab`},light:{page:`#ffe6f3`,surface:`#ffffff`,surfaceRaised:`#ffffff`,surfaceSunken:`#ffeaf5`,border:`#f5bcdc`,borderStrong:`#e88bc0`,accent:`#b0186e`,textMuted:`#6e3a5c`}},game:{dark:{frame:`#ff7ac4`,glow:`#ffb3e1`,heading:`#fff0fa`,backdrop:[`#4a1a52`,`#1d0f22`],corner:`16px`,pattern:`dots`,gloss:!0},light:{frame:`#f06aae`,glow:`#b0186e`,heading:`#7a0c4a`,backdrop:[`#ffffff`,`#ffe6f3`],corner:`16px`,pattern:`dots`,gloss:!0}}},sherbet:{label:`Sherbet`,description:`Peach, orange and raspberry stripes`,palette:{dark:{page:`#22120d`,surface:`#311a13`,surfaceRaised:`#3a2018`,surfaceSunken:`#43251c`,border:`#69402f`,borderStrong:`#9a6048`,accent:`#ff9cb5`,textMuted:`#e0bfae`,textFaint:`#a8836f`},light:{page:`#ffe9dc`,surface:`#ffffff`,surfaceRaised:`#ffffff`,surfaceSunken:`#fff0e6`,border:`#f7c9ad`,borderStrong:`#eb9f78`,accent:`#b3264f`,textMuted:`#6e4232`}},game:{dark:{frame:`#ff9a6b`,glow:`#ffc09e`,heading:`#fff1e8`,backdrop:[`#5a2a1a`,`#22120d`],corner:`16px`,pattern:`stripes`,gloss:!0},light:{frame:`#f08a5d`,glow:`#b3264f`,heading:`#7a1834`,backdrop:[`#ffffff`,`#ffe9dc`],corner:`16px`,pattern:`stripes`,gloss:!0}}},mintchip:{label:`Mint Chip`,description:`Mint green, flecked with chips`,palette:{dark:{page:`#0f1a15`,surface:`#16261f`,surfaceRaised:`#1b2e25`,surfaceSunken:`#20362c`,border:`#2f5242`,borderStrong:`#4a7a63`,accent:`#5fc596`,textMuted:`#bcd6c8`,textFaint:`#86a597`},light:{page:`#e3f7ee`,surface:`#ffffff`,surfaceRaised:`#ffffff`,surfaceSunken:`#eafaf3`,border:`#b5e5d0`,borderStrong:`#7fc9aa`,accent:`#5a3418`,textMuted:`#4f4034`}},game:{dark:{frame:`#7fdcb2`,glow:`#a8f0cf`,heading:`#eafff5`,backdrop:[`#1d4a38`,`#0f1a15`],corner:`16px`,pattern:`chips`,gloss:!0},light:{frame:`#6cc79e`,glow:`#5a3418`,heading:`#3b200c`,backdrop:[`#ffffff`,`#e3f7ee`],corner:`16px`,pattern:`chips`,gloss:!0}}},jelly:{label:`Jelly`,description:`Shiny teal and lime gummies`,palette:{dark:{page:`#06191a`,surface:`#0c2426`,surfaceRaised:`#102c2e`,surfaceSunken:`#143437`,border:`#1f5458`,borderStrong:`#2f8a8a`,accent:`#94d140`,textMuted:`#a9d4cf`,textFaint:`#77a39e`},light:{page:`#e2faf6`,surface:`#ffffff`,surfaceRaised:`#ffffff`,surfaceSunken:`#e8fbf7`,border:`#a9e8dc`,borderStrong:`#5fcdb9`,accent:`#00706a`,textMuted:`#2f5752`}},game:{dark:{frame:`#3fe0c8`,glow:`#c4ff6b`,heading:`#effff9`,backdrop:[`#0d4a46`,`#06191a`],corner:`20px`,pattern:`dots`,frameWidth:`2px`,gloss:!0},light:{frame:`#2cc4ad`,glow:`#00706a`,heading:`#00403c`,backdrop:[`#ffffff`,`#e2faf6`],corner:`20px`,pattern:`dots`,frameWidth:`2px`,gloss:!0}}},lagoon:{label:`Lagoon`,description:`Aqua and coral with bubbles`,palette:{dark:{page:`#071722`,surface:`#0d2230`,surfaceRaised:`#112a3a`,surfaceSunken:`#153244`,border:`#225066`,borderStrong:`#36809e`,accent:`#ff9a85`,textMuted:`#a9cfdd`,textFaint:`#76a0b0`},light:{page:`#e0f6fb`,surface:`#ffffff`,surfaceRaised:`#ffffff`,surfaceSunken:`#e9f8fc`,border:`#a8dfec`,borderStrong:`#62bfd6`,accent:`#b33a26`,textMuted:`#2f5361`}},game:{dark:{frame:`#4fd2ee`,glow:`#ffb4a3`,heading:`#ecfbff`,backdrop:[`#0d4660`,`#071722`],corner:`16px`,pattern:`bubbles`,gloss:!0},light:{frame:`#35b9d8`,glow:`#b33a26`,heading:`#0b3f52`,backdrop:[`#ffffff`,`#e0f6fb`],corner:`16px`,pattern:`bubbles`,gloss:!0}}},lemonade:{label:`Lemonade`,description:`Lemon yellow and sky blue`,palette:{dark:{page:`#181606`,surface:`#24210c`,surfaceRaised:`#2b2810`,surfaceSunken:`#332f13`,border:`#58501f`,borderStrong:`#8a7d30`,accent:`#8fd0ff`,textMuted:`#ddd3a6`,textFaint:`#a69d70`},light:{page:`#fff8cf`,surface:`#ffffff`,surfaceRaised:`#ffffff`,surfaceSunken:`#fffbe3`,border:`#f2e08a`,borderStrong:`#e0c547`,accent:`#1d5fa8`,textMuted:`#5a5130`}},game:{dark:{frame:`#ffe04d`,glow:`#9fd8ff`,heading:`#fffbe6`,backdrop:[`#4a4210`,`#181606`],corner:`16px`,pattern:`dots`,gloss:!0},light:{frame:`#f5c900`,glow:`#1d5fa8`,heading:`#0f3d73`,backdrop:[`#ffffff`,`#fff8cf`],corner:`16px`,pattern:`dots`,gloss:!0}}}},n4=Object.keys(t4),r4=[{id:`tens`,label:`Tens`,styles:[`tens`,`classic`,`highcontrast`,`tenspop`,`tensneon`,`tensretro`]},{id:`computers`,label:`Computers`,styles:[`circuit`,`beige`,`bios`,`amber`,`blueprint`,`silicon`]},{id:`worlds`,label:`Game worlds`,styles:[`arcade`,`forge`,`rpg`,`scifi`,`fantasy`,`voxel`]},{id:`playful`,label:`Bright & playful`,styles:[`candy`,`sherbet`,`mintchip`,`jelly`,`lagoon`,`lemonade`]}],i4=`tens`,a4={dark:{danger:`#ff8f8f`},light:{danger:`#b42323`,info:`#165f99`}},o4=[`dark`,`light`],s4=`dark`,c4=(e,t=i4)=>{let n=o4.includes(e)?e:s4,r=t4[t]?t:i4,i=t4[r],a=i.game?{...e4[n],...i.game[n]}:null;return{mode:n,style:r,color:{...G2[n],...i.game?a4[n]:{},...i.palette[n]},shadow:K2[n],tierAccents:q2[n],game:a,space:J2,radius:Y2,motion:Z2,breakpoints:X2,font:Q2,type:$2}},l4={dark:c4(`dark`),light:c4(`light`)},u4=Object.fromEntries(n4.flatMap(e=>o4.map(t=>[`${e}:${t}`,c4(t,e)]))),d4=Object.freeze({ios:`game-center`,android:`play-games`}),f4=null,p4=f4!==null,m4=Object.freeze([`tens`,`classic`,`highcontrast`]),h4=Object.freeze(n4.filter(e=>!m4.includes(e))),g4=e=>`theme:${e}`;({...Object.fromEntries(h4.map(e=>[g4(e),{id:`tens_theme_${e}`,type:`non_consumable`}]))});var _4=`https://tens.mohanpednekar.com/`,v4=`${_4}ios/`,y4=`${_4}android/`,b4=`${_4}privacy`,x4=`${_4}terms`,S4={hackathonWeek:{ios:void 0,android:void 0},hackathonLevel:{ios:void 0,android:void 0}},C4={duel:void 0,group:void 0},w4=!!(f4===`ios`&&C4.duel&&C4.group&&null),T4=Promise.resolve(),E4=({canonical:e=!1}={})=>{let t=!1,n=[];return{connect:async({kind:e,partyCode:t,onRoster:n,onPacket:r,onFailure:i})=>{throw await T4,Error(`Min It is unavailable`)},send:e=>void 0,seal:()=>void 0,leave:()=>{if(t)return T4;t=!0;let e=n.splice(0);return T4=T4.catch(()=>{}).then(async()=>{await Promise.allSettled(e.map(e=>e.remove())),await void 0})}}},D4=()=>{let e={localPlayerId:`bot-match-local`,localName:`You`,players:[],expectedPlayerCount:0};return{connect:async()=>e,seal:async()=>e,send:async()=>{},leave:async()=>{}}},O4=`0.72.1`,k4=`tens@${O4}`,A4=({native:e=!1,devBuild:t=!1,dev:n=!1}={})=>t?`dev-build`:n?`development`:e?`native`:`production`,j4=`tens_error_reporting_player_id`,M4=/^[0-9a-f]{32}$/,N4=e=>{let t=new Uint8Array(16);return e.getRandomValues(t),Array.from(t,e=>e.toString(16).padStart(2,`0`)).join(``)},P4=()=>{try{return globalThis.localStorage}catch{return null}},F4=e=>{try{return e?.getItem(`tens_error_reporting_player_id`)??null}catch{return null}},I4=({storage:e=P4(),cryptoApi:t=globalThis.crypto}={})=>{let n=F4(e);if(typeof n==`string`&&M4.test(n))return n;let r;try{r=N4(t)}catch{return null}try{e?.setItem(j4,r)}catch{}return r},L4=10,R4=({load:e=W2,dsn:t=`https://b9b259a339c567daf3f47888934d5b6c@o4512532522336256.ingest.us.sentry.io/4512532900675584`,environment:n,getPlayerId:r=I4}={})=>{let i=typeof t==`string`?t.trim():``,a=!!(e&&i),o=null,s=[],c=new Map,l=(e,t,n)=>{if(a)try{o?o.captureReactError(e,t,{handled:n}):s&&s.length<L4&&s.push([e,t,n])}catch{}},u=()=>a?e().then(e=>{let t=null;try{t=r()}catch{}e.init({dsn:i,release:k4,environment:n??A4(),...t?{playerId:t}:{}}),o=e,c.forEach((e,t)=>o.setTag?.(t,e));let a=s;return s=null,a.forEach(([e,t,n])=>l(e,t,n)),!0}).catch(()=>(s=null,!1)):Promise.resolve(!1),d=e=>(t,n)=>{l(t,n,e),console.error(t)};return{enabled:a,init:u,rootOptions:a?{onUncaughtError:d(!1),onCaughtError:d(!0),onRecoverableError:d(!0)}:{},setTag:(e,t)=>{if(a){c.set(e,t);try{o?.setTag?.(e,t)}catch{}}}}},z4=null,B4=()=>z4??=R4(),V4=Object.freeze({removeAds:!1,sandbox:!1,fullStack:!1,adFree:!1,themeBundle:!1,themes:Object.freeze([])}),H4=()=>({adsAvailable:!1,iapAvailable:!1,removeAdsAvailable:!1,init:async()=>{},showRewarded:async()=>({shown:!1,rewarded:!1,reason:`ads_disabled`}),adPrivacyOptionsRequired:async()=>!1,adsBlockedByConsent:async()=>!1,showAdPrivacyOptions:async()=>({ok:!1,reason:`ads_disabled`}),purchase:async()=>({ok:!1,reason:`iap_disabled`}),restore:async()=>({ok:!1,reason:`iap_disabled`}),getSupportOffers:async()=>[],subscribeEntitlements:()=>()=>{},getRemoveAdsOffer:async()=>`unavailable`,getPrices:async()=>({}),getEntitlements:async()=>V4}),U4=[`supportTip`,`sponsorTip`],W4=({loadAds:e=null,loadIap:t=null,demoAds:n=!1,webMode:r=!1}={})=>{if(!e&&!t)return H4();let i=null,a=null,o=null,s=!1,c=V4,l=new Set,u=()=>i??=(async()=>{let[n,r]=await Promise.all([e?e().catch(()=>null):null,t?t().catch(()=>null):null]);if(r)try{await r.init(),o=r,d(await o.getEntitlements()),o.listen?.(d)}catch{o=null}if(n)try{await n.init(),a=n}catch{a=null}})(),d=e=>{c=e,l.forEach(e=>e(c))},f=e=>(e?.entitlements&&d(e.entitlements),e);return{adsAvailable:!!e,iapAvailable:!!t,removeAdsAvailable:!!e&&!n,init:u,showRewarded:e=>{let t=()=>c.adFree||c.removeAds?Promise.resolve({shown:!1,rewarded:!0,reason:`ad_free`}):a?a.showRewarded(e):Promise.resolve({shown:!1,rewarded:!1,reason:`ads_unavailable`});return r?a?t():Promise.resolve({shown:!1,rewarded:!1,reason:`load_failed`}):u().then(t)},adPrivacyOptionsRequired:async()=>(await u(),a?.privacyOptionsRequired?.()===!0),adsBlockedByConsent:async()=>(await u(),a?.consentBlocksAds?.()===!0),showAdPrivacyOptions:async()=>(await u(),a?.showPrivacyOptions?.()??{ok:!1,reason:`ads_unavailable`}),purchase:async t=>{if(t===`removeAds`&&(!e||n))return{ok:!1,reason:`ads_unavailable`};if(await u(),!o)return{ok:!1,reason:`iap_unavailable`};if(t===`removeAds`&&c.removeAds)return{ok:!0,entitlements:c};if(U4.includes(t)&&!c.fullStack)return{ok:!1,reason:`full_stack_required`};if(s)return{ok:!1,cancelled:!0,reason:`checkout_in_progress`};s=!0;try{return f(await o.purchase(t))}finally{s=!1}},restore:async()=>(await u(),o?f(await o.restore()):{ok:!1,reason:`iap_unavailable`}),subscribeEntitlements:e=>(l.add(e),()=>{l.delete(e)}),getSupportOffers:async()=>{if(await u(),!o||!c.fullStack)return[];let e=await Promise.all(U4.map(async e=>({key:e,price:await o.getProductPrice(e)})));return c.fullStack?e.filter(e=>e.price):[]},getRemoveAdsOffer:async()=>(await u(),c.removeAds||c.themeBundle||c.adFree?`owned`:!o||a?.isDemo!==!1?`unavailable`:await o.hasProduct(`removeAds`)?`available`:`unavailable`),getPrices:async e=>(await u(),o?.getPrices?o.getPrices(e):{}),getEntitlements:async()=>(await u(),c)}},G4=null,K4=()=>G4??=W4({demoAds:!1,webMode:!1,loadAds:null,loadIap:null}),q4=e=>`tens_icloud_sync_v1_${e}`,J4=e=>{try{let t=localStorage.getItem(q4(e));if(!t)return null;let n=JSON.parse(t);return typeof n?.accountToken!=`string`||!n.accountToken||typeof n?.version!=`string`||!n.version||!/^[0-9a-f]{64}$/.test(n?.localHash)?null:{raw:t,base:n}}catch{return null}},Y4=e=>{try{let t=q4(e);return localStorage.getItem(t)===null||(localStorage.removeItem(t),localStorage.getItem(t)===null)}catch{return!1}},X4=e=>`tens_icloud_device_backup_v2_${e}`;function Z4(e){try{let t=localStorage.getItem(X4(e));if(t!==null){let e=JSON.parse(t);return typeof e?.accountToken==`string`&&e.accountToken&&typeof e.enabled==`boolean`&&(e.version===null||typeof e.version==`string`)?e:null}}catch{return null}let t=J4(e)?.base;return t&&!t.paused?{enabled:!0,accountToken:t.accountToken,version:null}:null}function Q4(e,t){try{let n=JSON.stringify(t);return localStorage.setItem(X4(e),n),localStorage.getItem(X4(e))===n}catch{return!1}}function $4(e){return Y4(e)}var e3=`tens_guides_device_seen`,t3=()=>{try{let e=JSON.parse(localStorage.getItem(e3)??`{}`);return e&&typeof e==`object`&&!Array.isArray(e)?e:{}}catch{return{}}},n3=1e80,r3=30,i3=20,a3=2**53-1,o3=[{id:`10m`,cadence:`daily`,cadenceLabel:`Daily`,label:`10 minutes`,seconds:600,stepSeconds:1,botCeilingSeconds:540,style:`Hands-on: every second counts`,warmupSeconds:[14400,21600],startExponent:[3,9],modifierCount:[1,2],automations:`mix`,checkInSeconds:null},{id:`1h`,cadence:`weekly`,cadenceLabel:`Weekly`,label:`1 hour`,seconds:3600,stepSeconds:5,botCeilingSeconds:3e3,style:`Steady: check in now and then`,warmupSeconds:[7200,14400],startExponent:[3,9],modifierCount:[1,2],automations:`buying`,checkInSeconds:null},{id:`10h`,cadence:`monthly`,cadenceLabel:`Monthly`,label:`10 hours`,seconds:36e3,stepSeconds:120,botCeilingSeconds:28800,style:`Passive: a few well-timed decisions`,warmupSeconds:[0,3600],startExponent:[3,8],modifierCount:[1,2],automations:`all`,startPaused:[`scaleUp`,`restage`,`overclock`],checkInSeconds:12600}],s3=[1,2,5],c3=Object.fromEntries(o3.map(e=>[e.id,e])),l3=[{lever:`production`,values:[.25,.5,2,4],describe:e=>`Production ×${e}`},{lever:`clockSpeedPower`,values:[.5,.75,1.5,2],describe:e=>`Accelerate ^${e}`},{lever:`scaleUpPower`,values:[.5,.75,1.5,2],describe:e=>`Scale Up ^${e}`},{lever:`costMultiplier`,values:[.1,.5,5,25],describe:e=>`Costs ×${e}`}],u3=[...q.map(e=>({key:`buy:${e.id}`,group:`buy`,label:e.symbol,unlock:t=>({...t,autobuyers:{...t.autobuyers,[e.id]:1}}),set:t=>x_(e.id,t),isOn:t=>t.autobuyersEnabled?.[e.id]??!0})),...q.map(e=>({key:`tickspeed:${e.id}`,group:`tickspeed`,label:e.symbol,unlock:t=>({...t,tierTickspeedAutobuyer:{...t.tierTickspeedAutobuyer,[e.id]:!0}}),set:t=>Q_(e.id,t),isOn:t=>t.tierTickspeedAutobuyerEnabled?.[e.id]??!0})),{key:`speedUp`,group:`global`,label:`Accelerate`,unlock:e=>({...e,autoGlobalTickspeed:!0}),set:z1,isOn:e=>e.autoGlobalTickspeedEnabled??!0},{key:`scaleUp`,group:`global`,label:`Scale Up`,unlock:e=>({...e,autoScaleUp:!0}),set:R1,isOn:e=>e.autoScaleUpEnabled??!0},{key:`restage`,group:`global`,label:`Restage`,unlock:e=>({...e,autoXpTickspeed:!0}),set:L1,isOn:e=>e.autoXpTickspeedEnabled??!0},{key:`overclock`,group:`global`,label:`Overclock`,unlock:e=>({...e,autoOverclock:!0}),set:Z_,isOn:e=>e.autoOverclockEnabled??!0}],d3=Object.fromEntries(u3.map(e=>[e.key,e])),f3=(e,t)=>!!d3[t]?.isOn(e),p3=e=>new Date(e).toISOString().slice(0,10),m3=(e,t)=>{let n=c3[e]?.cadence??`daily`;if(n===`monthly`)return new Date(t).toISOString().slice(0,7);if(n===`weekly`){let e=new Date(t),n=new Date(Date.UTC(e.getUTCFullYear(),e.getUTCMonth(),e.getUTCDate()));n.setUTCDate(n.getUTCDate()+4-(n.getUTCDay()||7));let r=Math.ceil(((n-Date.UTC(n.getUTCFullYear(),0,1))/864e5+1)/7);return`${n.getUTCFullYear()}-W${String(r).padStart(2,`0`)}`}return p3(t)},h3=(e,t)=>{let n=c3[e]?.cadence??`daily`,r=new Date(t),i=r.getUTCFullYear(),a=r.getUTCMonth(),o=r.getUTCDate();return n===`monthly`?Date.UTC(i,a+1,1)-t:n===`weekly`?Date.UTC(i,a,o+(8-(r.getUTCDay()||7)))-t:Date.UTC(i,a,o+1)-t},g3=e=>{let t=0x811c9dc5;for(let n=0;n<e.length;n++)t^=e.charCodeAt(n),t=Math.imul(t,16777619);return t>>>0},_3=e=>{let t=e>>>0;return()=>{t=t+0x6d2b79f5>>>0;let e=Math.imul(t^t>>>15,1|t);return e=e+Math.imul(e^e>>>7,61|e)^e,((e^e>>>14)>>>0)/4294967296}},v3=(e,[t,n])=>t+Math.floor(e()*(n-t+1)),y3=(e,t)=>{let n=u3.map(e=>e.key);if(t===`all`)return n;if(t===`buying`)return n.filter(e=>e.startsWith(`buy:`)||e===`speedUp`);let r=e()<.5,i=n.filter(t=>t===`buy:${q[0].id}`?!0:t.startsWith(`buy:`)?e()<.65:t.startsWith(`tickspeed:`)?r:e()<.5);return i.length===n.length?i.filter(e=>e!==`scaleUp`):i},b3=(e,t)=>e.runLevers===t?e:{...e,runLevers:t},x3=e=>e.startBytes*8,S3=e=>`${e.scaleUpCount??0}|${e.overclockLastClaimCompletedLevels??``}|${e.lastTierXpConsumed??0}`,C3=(e,t,n)=>{let r=b3(t,n.levers);return S3(e)===S3(r)?r:{...r,resources:{...r.resources,[Bn]:x3(n)}}},w3={buyTier:{make:e=>Ou(e,a3)},tierTickspeed:{make:e=>E_(e)},clockSpeed:{make:()=>e1},scaleUp:{make:()=>k1},overclock:{make:()=>M1},restage:{make:e=>V1(e)},automation:{make:e=>Object.hasOwn(d3,e?.key??``)?d3[e.key].set(!!e.enabled):e=>e}},T3=q[q.length-1],E3=Object.entries({balance:{weight:2,amount:!0,describe:e=>`Reach a balance of ${X(e)} B`},own:{weight:1,amount:!0,wholeUnits:!0,perTier:!0,describe:(e,t)=>`Own ${X(e)} ${t.name}`},levels:{weight:1,perTier:!0,describe:(e,t)=>`Complete ${e} level${e===1?``:`s`} of ${t.name}`},clock:{weight:2,describe:e=>`Reach Accelerate level ${e}`},overclock:{weight:3,describe:e=>`Overclock at ${e} ${T3.symbol} levels`}}).flatMap(([e,t])=>t.perTier?q.map(n=>({key:`${e}:${n.id}`,kind:e,tier:n,...t})):[{key:e,kind:e,...t}]),D3=Object.fromEntries(E3.map(e=>[e.key,e])),O3=Object.fromEntries(E3.map(e=>[e.key,0])),k3={balance:0,clock:0,owned:{},purchaseLevels:{}},A3=(e,t=e)=>({...e,runPeaks:Oo(e.runPeaks??k3,t)}),j3=(e,t,n)=>{let r=t.runPeaks,i={...n,balance:Math.max(n.balance,r.balance/8),clock:Math.max(n.clock,r.clock)};for(let e of q)i[`own:${e.id}`]=Math.max(n[`own:${e.id}`],r.owned[e.id]??0),i[`levels:${e.id}`]=Math.max(n[`levels:${e.id}`],(r.purchaseLevels[e.id]??1)-1);let a=Ol(t)??0;return a!==(Ol(e)??0)&&(i.overclock=Math.max(n.overclock,a)),i},M3=(e,t,n,r)=>{let i=e.game,a=C3(i,A3(_u(n,a3,{zeroOwnedAutobuyerPriority:!0})(i)),t);return r&&S3(i)!==S3(a)&&r(a),{game:a,metrics:j3(i,a,e.metrics)}},N3=(e,t,n,r,i)=>{let a=e.game,o=w3[n].make(r)(a);if(o===a)return e;let s=C3(a,A3({...o,runPeaks:a.runPeaks},o),t);return i&&S3(a)!==S3(s)&&i(s),{game:s,metrics:j3(a,s,e.metrics)}},P3=[[`clockSpeed`],...q.map(e=>e.id).reverse().map(e=>[`buyTier`,e]),[`scaleUp`],[`overclock`]],F3=(e,t,n)=>{let r=e;for(let e=0;e<i3;e++){let e=r;for(let[r,i]of P3)e=N3(e,t,r,i,n);if(e===r)break;r=e}return r},I3=e=>({...e,runPeaks:Oo(k3,e)}),L3=e=>({game:e,metrics:j3(e,e,O3)}),R3=(e,t,n,r,i)=>{let a=F3(L3(e),t,i),o=[a.metrics];for(let e=0;e<r;e++)a=F3(M3(a,t,n,i),t,i),o.push(a.metrics);return o},z3=(e,t=0)=>e.map(e=>[t,e,!0]),B3=[z3([`scaleUp`,`restage`,`overclock`]),z3([`scaleUp`,`restage`]),[...z3([`scaleUp`,`restage`]),...z3([`overclock`],1)],[...z3([`scaleUp`,`restage`]),...z3([`overclock`],2)],[...z3([`scaleUp`,`restage`,`overclock`]),[1,`overclock`,!1]],[...z3([`scaleUp`,`restage`,`overclock`]),[2,`scaleUp`,!1],[2,`overclock`,!1]],z3([`overclock`,`restage`])],V3=(e,t)=>{let n=new Map;for(let[r,i,a]of e){let e=r*t;n.set(e,[...n.get(e)??[],[`automation`,{key:i,enabled:a}]])}return[...n].map(([e,t])=>({step:e,actions:t})).sort((e,t)=>e.step-t.step)},H3=(e,t,n,r,i)=>{let a=L3(e),o=[];for(let e=0;e<=r;e++){e>0&&(a=M3(a,t,n));let r=i.find(t=>t.step===e);if(r)for(let[e,n]of r.actions)a=N3(a,t,e,n);o.push(a.metrics)}return o},U3=(e,t)=>{if(!(e>0))return 0;let n=10**(Math.floor(Math.log10(e))-t+1),r=Math.floor(e/n)*n;for(;r>e;)r-=n;return r},W3=e=>({scaleUps:Math.max(0,...Object.values(e.scaleUpTierCounts??{})),overclock:Ol(e)??0}),G3=(e,t,n,r)=>{let i=Math.max(t,r);if(!e.amount)return n>i?n:null;for(let e=1;e<=4;e++){let t=U3(n,e);if(t>i)return t}return null},K3=(e,t)=>{let n=[...t],r=[];for(;n.length>0;){let t=e()*n.reduce((e,t)=>e+t.weight,0),i=n.findIndex(e=>(t-=e.weight)<0);i<0&&(i=n.length-1),r.push(...n.splice(i,1))}return r},q3=(e,t,n,r=``)=>{let i=c3[t],a=n===`fallback`,o=g3(`${r?`${r}|`:``}${e}|${t}|v12|${n}`),s=_3(o),c=a?1e6:s3[Math.floor(s()*s3.length)]*10**v3(s,i.startExponent),l=[];if(!a){let e=[...l3],t=v3(s,i.modifierCount);for(let n=0;n<t;n++){let[t]=e.splice(Math.floor(s()*e.length),1);l.push({lever:t.lever,value:t.values[Math.floor(s()*t.values.length)]})}}let u=Object.fromEntries(l.map(e=>[e.lever,e.value])),d=a?[]:y3(s,i.automations),f=!!i.checkInSeconds&&!a,p=a?0:v3(s,i.warmupSeconds.map(e=>e/r3))*r3,m=i.seconds/i.stepSeconds,h=m/2,g=i.botCeilingSeconds/i.stepSeconds,_=a?g:h+1+Math.floor(s()*(g-h)),v={dateId:e,formatId:t,seed:o,generatorVersion:12,limitSeconds:i.seconds,stepSeconds:i.stepSeconds,startBytes:c,levers:u,conditions:l.map(e=>l3.find(t=>t.lever===e.lever).describe(e.value)),automations:d},y=Os();y.resources={...y.resources,[Bn]:x3(v)};for(let e of d)y=d3[e].unlock(y);y=I3(b3(y,u));let b=y;R3(y,v,r3,p/r3,e=>{b=e});for(let e of a?[]:i.startPaused??[])b=C3(b,d3[e].set(!1)(b),v);b=I3(b);let x=[L3(b).metrics];for(let e=L3(b),t=0;t<m;t++)e=M3(e,v,i.stepSeconds),x.push(e.metrics);if(x[m].balance>1e80)return null;let S=x[m],C=a?E3:K3(s,E3),w=(e,t)=>{let n=G3(e,t[h][e.key],t[_][e.key],S[e.key]);if(n===null)return null;let r=t.findIndex(t=>t[e.key]>=n)*i.stepSeconds;return r>=i.seconds/2&&r<=i.botCeilingSeconds?{objective:e,target:n,botSeconds:r}:null},T=null;if(f){let e=B3.map(e=>V3(e,i.checkInSeconds/i.stepSeconds)).map(e=>({plan:e,series:H3(b,v,i.stepSeconds,_,e)})).filter(e=>e.series[_].balance<=n3);for(let t of C){let n=e.reduce((e,n)=>!e||n.series[_][t.key]>e.series[_][t.key]?n:e,null),r=n&&w(t,n.series);if(r){T={...r,plan:n.plan};break}}}else{let e=R3(b,v,i.stepSeconds,_);if(e[_].balance>1e80)return null;for(let t of C)if(T=w(t,e)){T={...T,plan:null};break}}if(!T)return null;let{objective:E,target:D,botSeconds:O,plan:k}=T;return{def:{...v,objective:{key:E.key,kind:E.kind,target:D,label:E.describe(D,E.tier)},headStart:W3(b)},startGame:b,validation:{attempt:n,warmupSeconds:p,botSeconds:O,plan:k}}},J3=new Map,Y3=(e,t,n=``)=>{let r=`${n}|${e}|${t}`,i=J3.get(r);if(!i){for(let r=0;r<8&&!i;r++)i=q3(e,t,r,n);i??=q3(e,t,`fallback`),J3.size>64&&J3.clear(),J3.set(r,i)}return i},X3=(e,t)=>Y3(e,t).def,Z3=(e,t)=>{let{def:n,startGame:r}=Y3(e,t);return Object.fromEntries(n.automations.map(e=>[e,f3(r,e)]))},Q3={balance:[`Byte Me`,`An eye on the balance. A finger off the Buy button.`],own:[`Tier Pressure`,`One tier takes the spotlight. How many can you put to work?`],levels:[`Going Up`,`The units are only the beginning. Take one tier to the next level.`],clock:[`Local Motion`,`Make the clock work for you.`],overclock:[`Second Wind`,`Starting over is the plan. The trick is when.`]},$3=e=>{let t=e?.objective?.kind,[n,r]=(e?.formatId===`1h`?{own:[`Unit Economics`,`The whole Factory can work toward one tier. Where will you invest?`]}:e?.formatId===`10h`?{own:[`Stock Option`,`Build up one tier without losing sight of the rest of the Factory.`],levels:[`Release Management`,`One tier has a long runway. How far can you level it up?`]}:{})[t]??Q3[t]??[`Factory Sprint`,`See what this run has in store.`];return{title:n,hook:r}};typeof DedicatedWorkerGlobalScope<`u`&&globalThis instanceof DedicatedWorkerGlobalScope&&globalThis.addEventListener(`message`,({data:e})=>{for(let{period:t,id:n}of e)globalThis.postMessage([t,n,$3(X3(t,n))])});var e6=(e,t,n)=>Y3(e,t,n),t6=e=>e.metrics?.[e.def.objective?.key]??0,n6=e=>t6(e)>=e.def.objective?.target,r6=(e,t=null)=>{let n=e.def.objective;if(!n)return 0;let r=t6(e);if(r>=n.target)return 1;let i=D3[n.key]?.amount?e=>Math.log10(Math.max(1,e)):e=>e,a=i(Number.isFinite(t)?t:0),o=i(n.target)-a;return o>0?Math.min(1,Math.max(0,(i(r)-a)/o)):0},i6=/^\d{4}-\d{2}-\d{2}$/,a6=(e,t,n)=>({...e,daily:{...e.daily,runs:{...e.daily.runs,[t]:n}}}),o6=(e,t,n)=>{let r=e.daily.runs[t];if(!r)return e;let i=n6(r),a=r.simSeconds>=r.def.limitSeconds;if(!i&&!a)return e;let o=i6.test(r.def.dateId)&&c3[t].cadence!==`daily`?m3(t,r.startedAt):r.def.dateId,s=e.daily.results[o]?.[t]??{won:!1,bestSeconds:null,attempts:0},c=i?s.bestSeconds===null?r.simSeconds:Math.min(s.bestSeconds,r.simSeconds):s.bestSeconds,l={won:s.won||i,bestSeconds:c,attempts:s.attempts+1,lastOutcome:i?`won`:`expired`,lastFinishedAt:n},u=a6(e,t,null);return{...u,daily:{...u.daily,results:{...u.daily.results,[o]:{...u.daily.results[o],[t]:l}}}}},s6=(e,t,n)=>({def:e,game:t,startedAt:n,lastTickAt:n,simSeconds:0,metrics:L3(t).metrics}),c6=(e,t)=>{let{stepSeconds:n,limitSeconds:r}=e.def,i=Math.max(0,Math.round((r-e.simSeconds)/n)),a=Math.min(i,Math.max(0,Math.floor((t-e.lastTickAt)/1e3/n))),o=t<e.lastTickAt?t:e.lastTickAt+a*n*1e3;if(a===0&&o===e.lastTickAt)return e;let s={game:e.game,metrics:e.metrics},c=0;for(;c<a&&(s=M3(s,e.def,n),c++,!(s.metrics[e.def.objective.key]>=e.def.objective.target)););return{...e,...s,lastTickAt:o,simSeconds:e.simSeconds+c*n}},l6=e=>n6(e)||e.simSeconds>=e.def.limitSeconds,u6=(e,t,n)=>{if(!Object.hasOwn(w3,t))return e;let r={game:e.game,metrics:e.metrics},i=N3(r,e.def,t,n);return i===r?e:{...e,...i}},d6=(e,t,n)=>r=>{if(!Yc(r)||!c3[e]||r.daily.runs[e])return r;let i=m3(e,t);if(n&&n.period!==i)return r;let{def:a,startGame:o}=Y3(i,e),s=o;for(let e of a.automations??[]){let t=n?.automations?.[e];typeof t==`boolean`&&(s=d3[e].set(t)(s))}return a6(r,e,s6(a,s,t))},f6=e=>t=>t.daily.runs[e]?a6(t,e,null):t,p6=(e,t)=>Number.isFinite(e.startedAt)?e.startedAt+h3(t,e.startedAt):1/0,m6=(e,t)=>e.daily?.autoPause?.[t]===!0,h6=e=>o3.some(({id:t})=>m6(e,t)),g6=(e,t,n)=>!!e&&Number.isFinite(e.pausedAt)&&!e.pauseLocked&&n<p6(e,t),_6=(e,t)=>({...e,lastTickAt:e.lastTickAt+Math.max(0,t-e.pausedAt),pausedAt:null}),v6=(e,t,n)=>{let r=e.daily.runs[t];return!!r&&!r.pauseLocked&&r.def.dateId===m3(t,n)},y6=(e,t)=>n=>{if(!v6(n,e,t))return n;let r=m6(n,e)&&g6(n.daily.runs[e],e,t),i=d6(e,t)(f6(e)(n)),a=i.daily.runs[e];return r&&a?a6(i,e,{...a,pausedAt:t}):i},b6=e=>t=>F6(e)(x6(e)(t)),x6=e=>t=>{let n=t;for(let t of o3){let r=n.daily?.runs?.[t.id];if(!r)continue;let i=r;if(i.def.generatorVersion!==12){n=a6(n,t.id,null);continue}let a=p6(i,t.id);if(Number.isFinite(i.pausedAt)){if(m6(n,t.id)&&g6(i,t.id,e))continue;i=_6(i,Math.min(e,a))}e>=a&&!i.pauseLocked&&(i={...i,pauseLocked:!0});let o=c6(i,e);o===i&&i.simSeconds<i.def.limitSeconds?i!==r&&(n=a6(n,t.id,i)):n=o6(a6(n,t.id,o),t.id,e)}return n},S6=(e,t,{fromLastTick:n=!1}={})=>r=>{if(!h6(r))return b6(t)(r);let i=n?r:b6(t)(r);for(let{id:r}of o3){let a=i.daily.runs[r];if(!a)continue;let o=p6(a,r);if(r===e&&Number.isFinite(a.pausedAt))i=a6(i,r,_6(a,Math.min(t,o)));else if(r!==e&&m6(i,r)&&!a.pauseLocked&&!Number.isFinite(a.pausedAt)){let e=n?Math.min(a.lastTickAt,t):t;e<o&&(i=a6(i,r,{...a,pausedAt:e}))}}return b6(t)(i)},C6=(e,t,n,r)=>i=>{if(!o3.some(({id:t})=>t===e)||m6(i,e)===t)return i;let a=b6(r)(i),o={...a.daily.autoPause??{}};return t?o[e]=!0:delete o[e],S6(n,r)({...a,daily:{...a.daily,autoPause:o}})},w6=(e,t,n,r)=>i=>{if(!Object.hasOwn(w3,t))return i;let a=b6(r)(i),o=a.daily.runs[e];if(!o)return a;if(g6(o,e,r)){let r=n?.key;if(t!==`automation`||!Object.hasOwn(d3,r)||!o.def.automations?.includes(r)||typeof n.enabled!=`boolean`)return a;let i=d3[r].set(n.enabled)(o.game);return i===o.game?a:a6(a,e,{...o,game:i})}let s=u6(o,t,n);return s===o?a:F6(r)(o6(a6(a,e,s),e,r))},T6={"10m":`booster`,"1h":`nextBooster`,"10h":`monthlySpeed`},E6=864e5,D6=e=>Date.parse(`${e}T00:00:00Z`),O6=e=>new Date(e).toISOString().slice(0,10),k6=(e,t)=>{let n=Math.max(1,ml(e));return t===`1h`?Math.min(ei.length,n+1):n},A6=(e,t)=>`${e}|${t}`,j6=(e,t)=>{let n=e.daily?.results??{},r=e.daily?.repairs??{},i=Object.keys(n).filter(e=>i6.test(e)&&n[e]?.[`10m`]?.won).sort();if(i.length===0)return{streak:0,repair:null,forfeited:!1,run:0,milestones:0,milestoneDates:[]};let a=m3(`10m`,t),o=e.daily?.runs?.[`10m`]?.def?.dateId,s=D6(i[0]),c=D6(a),l=0,u=0,d=[],f=[],p=!1;for(let e=s;e<=c;e+=E6){let t=O6(e);if(n[t]?.[`10m`]?.won)l+=1,u+=1,f=[],p=!1,u>=10&&(d.push(t),u=0);else if(t===a||t===o){t!==a&&(u=0);continue}else{if(u=0,r[t]){f=[];continue}if(p)continue;f.push(t),l=Math.max(0,l-10),f.length>=10&&(p=!0,l=0,f=[])}}let m=O6(c-10*E6),h=f.filter(e=>e>=m),g=h.length>0?{dates:h,cost:h.length*(h.length+1)/2}:null;return{streak:l,repair:g,forfeited:p,run:u,milestones:d.length,milestoneDates:d}},M6=(e,t,n=j6(e,t))=>{let r=p3(t),i=D6(r),a=e.daily??{},o=a.results??{},s=a.runs?.[`10m`]?.def?.dateId,c=new Set(n.repair?.dates??[]),l=a.checkpointReceipts??{},u=o[r]?.[`10m`]?.won?i:i-E6,d=O6(u-9*E6),f=Object.keys(o).some(e=>i6.test(e)&&e<d&&o[e]?.[`10m`]?.won);return Array.from({length:10},(e,t)=>{let n=O6(u-(10-t-1)*E6),r;return o[n]?.[`10m`]?.won?(r=`won`,f=!0):r=a.repairs?.[n]?`repaired`:n===s?`pending`:c.has(n)?`repairable`:f?`missed`:`empty`,{date:n,status:r,checkpoints:l[n]??0}})},N6=e=>{let t=Object.entries(e.daily?.rewarded??{}).filter(([e,t])=>e.endsWith(`|10h`)&&t===!0).length,n=Object.values(e.daily?.repairs??{}).reduce((e,t)=>e+(Number.isFinite(t)?t:1),0);return Math.max(0,t+(e.daily?.streakPaid??0)-n)},P6=e=>{let t=[];for(let[n,r]of Object.entries(e.daily?.results??{}))for(let i of o3){let a=A6(n,i.id);if(T6[i.id]===`monthlySpeed`||!r?.[i.id]?.won||e.daily?.rewarded?.[a])continue;let o=e.daily?.rewardTiers?.[a]??k6(e,i.id);t.push({key:a,periodId:n,formatId:i.id,tier:o,full:hh(e,o)<1})}return t},F6=e=>t=>{if(!t.daily)return t;let n=t,r=t.daily.rewarded??{},i=t.daily.rewardTiers??{},a=i,o=0;for(let[e,i]of Object.entries(t.daily.results??{}))for(let t of o3){let s=A6(e,t.id);if(i?.[t.id]?.won&&!r[s]){if(T6[t.id]===`monthlySpeed`)o+=1,r={...r,[s]:`monthlySpeed`};else{{let e=a[s]??k6(n,t.id);a[s]===void 0&&(a={...a,[s]:e});let r=(hh(n,e)<1?gl(e):hl(e))(n);if(r===n)continue;n=r}r={...r,[s]:!0}}}}let s=r===t.daily.rewarded&&a===i?n:{...n,daily:{...n.daily,rewarded:r,rewardTiers:a}},{streak:c,milestones:l,milestoneDates:u}=j6(s,e),d=s.daily.streakPaid??0,f=Math.max(d,l),p=N6({daily:{...s.daily,streakPaid:f}}),m=(s.daily.monthlySpeedWins??0)+o;if(s===t&&c===t.daily.streak&&p===t.daily.checkpoints&&f===d)return t;let h=s.daily.checkpointReceipts??{};if(f>d){let t=O6(D6(p3(e))-10*E6);h=Object.fromEntries(Object.entries(h).filter(([e])=>e>=t));for(let e of u.slice(d))e>=t&&(h[e]=(h[e]??0)+1)}return{...s,daily:{...s.daily,streak:c,checkpoints:p,streakPaid:f,checkpointReceipts:h,monthlySpeedWins:m}}},I6=e=>t=>{let{repair:n}=j6(t,e);if(!n||N6(t)<n.cost)return t;let r={...t.daily.repairs??{}};return n.dates.forEach((e,t)=>{r[e]=t+1}),F6(e)({...t,daily:{...t.daily,repairs:r}})},L6=(e,t)=>Yc(e)?o3.filter(({id:n})=>!e.daily?.runs?.[n]&&!e.daily?.results?.[m3(n,t)]?.[n]).length:0,R6=6048e5,z6=Date.UTC(2020,0,1),B6=Date.UTC(2100,0,1),V6=20,H6=/^\d{4}-W\d{2}$/,U6=/^\d{4}-\d{2}-\d{2}$/,W6=e=>ar.enabled&&Yc(e),G6=e=>Math.min(10,Math.max(0,Math.floor(Number.isFinite(e)?e:0))),K6=e=>Math.max(1,G6(e)),q6=e=>{let t=K6(e),n=t<10?(10-t)*10:0,r=(t-1)*10;return{up:n,stay:100-n-r,down:r}},J6=(e,t)=>{let n=K6(e),{up:r,stay:i}=q6(n);return t<=r?G6(n+1):t<=r+i?n:G6(n-1)},Y6=(e,t)=>{let n=1;for(let r=1;r<=t;r++)n=n*(e-t+r)/r;return n},X6=e=>Y6(9,K6(e)-1)/512,Z6=e=>{let t=K6(e),n=0;for(let e=1;e<t;e++)n+=X6(e);return[n,n+X6(t)]},Q6=e=>10**(sr*(.5-e)),$6=e=>{let t=0x811c9dc5;for(let n=0;n<e.length;n++)t^=e.charCodeAt(n),t=Math.imul(t,16777619);return t>>>0},eb=e=>{let t=e||1;return()=>{t=t+0x6d2b79f5>>>0;let e=t;return e=Math.imul(e^e>>>15,e|1),e^=e+Math.imul(e^e>>>7,e|61),((e^e>>>14)>>>0)/4294967296}},tb=e=>11-G6(e),nb=({won:e,seconds:t,limitSeconds:n,progress:r})=>e&&Number.isFinite(t)&&t>0?t:r>0&&Number.isFinite(n)&&n>0?n/Math.min(r,1):1/0,rb=(e,t)=>{if(!(Number.isFinite(e)&&e>0&&Number.isFinite(t)&&t>0))return 0;let n=100*t/e;return Number.isFinite(n)?n:0},ib=(e,t)=>{let n=K6(t),[r,i]=Z6(n),a=eb($6(`hackathon|${e}|L${n}`)),o=[];for(let e=0;e<99;e++){let t=Q6(r+(e+.5)/99*(i-r)),n=0;for(let e=0;e<7;e++)n+=100/(t*10**(cr*(2*a()-1)));o.push(n)}return o.sort((e,t)=>t-e)},ab=(e,t)=>1+t.filter(t=>t>e).length,ob=e=>{let t=new Date(e);return Date.UTC(t.getUTCFullYear(),t.getUTCMonth(),t.getUTCDate())-(t.getUTCDay()+6)%7*864e5},sb=e=>{let t=new Date(ob(e)),n=new Date(t.getTime()+2592e5),r=n.getUTCFullYear(),i=Math.ceil(((n-Date.UTC(r,0,1))/864e5+1)/7);return`${r}-W${String(i).padStart(2,`0`)}`},cb=()=>({level:0,joinedWeek:null,joinedAt:null,settledAt:null,problems:{},practice:{weekId:null,used:0},results:{},run:null,lastRun:null,seenDay:null,clock:{offsetMs:0,syncedAt:null}}),lb=e=>Number.isFinite(e)&&e>=z6&&e<B6?ob(e):null,ub=e=>typeof e==`object`&&!!e&&!Array.isArray(e),db=e=>Number.isFinite(e)&&e>0?e:0,fb=e=>{let t=cb();if(!ub(e))return t;let n=(e,t,n)=>Object.fromEntries(Object.entries(ub(e)?e:{}).filter(([e,n])=>t.test(e)&&ub(n)).map(([e,t])=>[e,n(t)]));return{level:lb(e.joinedAt)===null?0:G6(e.level),joinedWeek:typeof e.joinedWeek==`string`&&H6.test(e.joinedWeek)?e.joinedWeek:null,joinedAt:lb(e.joinedAt),settledAt:lb(e.joinedAt)===null?null:lb(e.settledAt)??lb(e.joinedAt),problems:n(e.problems,U6,e=>({attempts:Math.min(11,Math.floor(db(e.attempts))),bestPoints:db(e.bestPoints)})),practice:ub(e.practice)&&typeof e.practice.weekId==`string`&&H6.test(e.practice.weekId)?{weekId:e.practice.weekId,used:Math.min(5,Math.floor(db(e.practice.used)))}:t.practice,results:n(e.results,H6,e=>({level:G6(e.level),rank:e.rank===null?null:Math.min(100,Math.max(1,Math.floor(e.rank)||100)),outcome:[`up`,`stay`,`down`].includes(e.outcome)?e.outcome:`stay`,points:db(e.points)})),run:mb(e.run),lastRun:hb(e.lastRun),clock:{offsetMs:pb(e.clock?.offsetMs)&&Math.abs(e.clock.offsetMs)<316224e5?e.clock.offsetMs:0,syncedAt:null},seenDay:typeof e.seenDay==`string`&&U6.test(e.seenDay)&&lb(Date.parse(`${e.seenDay}T00:00:00Z`))!==null?e.seenDay:null}},pb=e=>Number.isFinite(e),mb=e=>ub(e)&&typeof e.problemId==`string`&&U6.test(e.problemId)&&ub(e.def)&&ub(e.def.objective)&&ub(e.game)&&ub(e.metrics)&&[e.startedAt,e.lastTickAt,e.simSeconds,e.referenceSeconds,e.def.objective.target].every(pb)&&e.def.stepSeconds>0&&e.def.limitSeconds>0?{...e,practice:e.practice===!0,startValue:db(e.startValue)}:null,hb=e=>ub(e)&&typeof e.problemId==`string`&&U6.test(e.problemId)?{problemId:e.problemId,practice:e.practice===!0,won:e.won===!0,seconds:pb(e.seconds)?e.seconds:null,points:db(e.points)}:null,gb=e=>e.hackathon??cb(),_b=e=>new Date(e).toISOString().slice(0,10),vb=e=>sb(Date.parse(`${e}T00:00:00Z`)),yb=e=>t=>{let n=gb(t);if(!W6(t)||n.joinedAt!==null)return t;let r=ob(e);return{...t,hackathon:{...n,joinedWeek:sb(e),joinedAt:r,settledAt:r}}},bb=e=>_b(e),xb=(e,t)=>Math.max(0,tb(gb(e).level)-(gb(e).problems[t]?.attempts??0)),Sb=(e,t)=>e.seenDay!==null&&e.seenDay!==void 0&&t<e.seenDay,Cb=e=>t=>{let n=gb(t),r=bb(e);return n.joinedAt===null||n.seenDay&&n.seenDay>=r?t:{...t,hackathon:{...n,seenDay:r}}},wb=(e,t)=>n=>{let r=gb(n);if(!W6(n)||r.joinedAt===null||r.settledAt!==ob(t)||e!==bb(t)||Sb(r,e)||xb(n,e)<=0)return n;let i=r.problems[e]??{attempts:0,bestPoints:0};return{...n,hackathon:{...r,problems:{...r.problems,[e]:{...i,attempts:i.attempts+1}}}}},Tb=(e,t,n)=>r=>{let i=gb(r),a=i.problems[e];return!W6(r)||!a||a.attempts<=0||e!==bb(n)||!Number.isFinite(t)||!(t>a.bestPoints)?r:{...r,hackathon:{...i,problems:{...i.problems,[e]:{...a,bestPoints:t}}}}},Eb=(e,t)=>{let n=gb(e);if(n.level<8)return 0;let r=n.practice?.weekId===sb(t)?n.practice.used:0;return Math.max(0,5-r)},Db=e=>t=>{let n=gb(t);if(!W6(t)||n.joinedAt===null||n.settledAt!==ob(e)||Eb(t,e)<=0||Sb(n,bb(e)))return t;let r=sb(e),i=n.practice?.weekId===r?n.practice.used:0;return{...t,hackathon:{...n,practice:{weekId:r,used:i+1}}}},Ob=(e,t)=>Object.entries(gb(e).problems).filter(([e])=>vb(e)===t).reduce((e,[,t])=>e+t.bestPoints,0),kb=e=>Object.fromEntries(Object.entries(e).sort(([e],[t])=>e<t?1:-1).slice(0,10)),Ab=Array(99).fill(0),jb=(e,t,n)=>{let r=G6(e);if(!(t>0))return{rank:null,next:0};if(r===0)return{rank:null,next:1};let i=ab(t,or.enabled?ib(n,r):Ab);return{rank:i,next:Math.max(1,J6(r,i))}},Mb=e=>t=>{let n=gb(t);if(n.joinedAt===null)return t;let r=ob(e),i=n.settledAt??n.joinedAt;if(i>=r)return t;let{level:a}=n;i<r-V6*R6&&(i=r-V6*R6,a=0);let o={...n.results};for(;i<r;i+=R6){let e=sb(i);if(o[e])continue;let n=Ob(t,e),{rank:r,next:s}=jb(a,n,e);o[e]={level:a,rank:r,outcome:s>a?`up`:s<a?`down`:`stay`,points:n},a=s}let s=Object.fromEntries(Object.entries(n.problems).filter(([e])=>Date.parse(`${e}T00:00:00Z`)>=r));return{...t,hackathon:{...n,level:a,settledAt:r,problems:s,results:kb(o)}}},Nb=864e5,Pb=e=>Date.parse(`${e}T00:00:00Z`)+Nb,Fb=e=>{let{def:t,startGame:n,validation:r}=e6(e,`10m`,`hackathon`);return{def:t,startGame:n,referenceSeconds:r.botSeconds}},Ib=e=>r6(e,e.startValue),Lb=e=>rb(nb({won:n6(e),seconds:e.simSeconds,limitSeconds:e.def.limitSeconds,progress:Ib(e)}),e.referenceSeconds),Rb=(e,t)=>({...e,hackathon:{...gb(e),...t}}),zb=(e,t)=>{let{run:n}=gb(e);if(!n)return e;let r=n6(n),i=Lb(n),a=Pb(n.problemId),o=Math.max(a-Nb,Math.min(t,a-1));return Rb(n.practice?e:Tb(n.problemId,i,o)(e),{run:null,lastRun:{problemId:n.problemId,practice:n.practice,won:r,seconds:r?n.simSeconds:null,points:i}})},Bb=e=>t=>{let{run:n}=gb(t);if(!n)return t;if(n.def.generatorVersion!==12)return Rb(t,{run:null});let r=Pb(n.problemId),i=c6(n,Math.min(e,r)),a=i===n?t:Rb(t,{run:i});return l6(i)||e>=r?zb(a,e):a},Vb=e=>W6(e)||gb(e).joinedAt!==null,Hb=e=>t=>Vb(t)?Mb(e)(Bb(e)(Cb(e)(yb(e)(t)))):t,Ub=(e,t)=>n=>!Number.isFinite(e)||!Number.isFinite(t)?n:Rb(n,{clock:{offsetMs:e,syncedAt:t}}),Wb=(e,t)=>{let n=gb(e).clock?.syncedAt;return Number.isFinite(n)&&t>=n&&t-n<=6e4},Gb=(e,{practice:t=!1}={})=>n=>{if(!Wb(n,e))return n;let r=Hb(e)(n),i=e=>Rb(e,{clock:{...gb(e).clock,syncedAt:null}});if(gb(r).run)return i(r);let a=bb(e),o=t?Db(e)(r):wb(a,e)(r);if(o===r)return i(r);let{def:s,startGame:c,referenceSeconds:l}=Fb(a),u=s6(s,c,e),{clock:d}=gb(o);return Rb(o,{run:{...u,problemId:a,practice:t,startValue:t6(u),referenceSeconds:l},clock:{...d,syncedAt:null}})},Kb=(e,t,n)=>r=>{let i=Hb(n)(r),{run:a}=gb(i);if(!a)return i;let o=u6(a,e,t);if(o===a)return i;let s=Rb(i,{run:o});return l6(o)?zb(s,n):s},qb=e=>t=>zb(Hb(e)(t),e),Jb=e=>!!e&&Object.prototype.toString.call(e)===`[object Object]`&&(Object.getPrototypeOf(e)===null||Object.getPrototypeOf(e)===Object.prototype),Yb=new Set([`Tens`,`Thousands`,`Millions`,`Billions`,`Trillions`,`Quadrillions`,`Pentillions`,`Hexillions`,`Septillions`,`Octillions`,`Nonillions`,`Decillions`]),Xb=[`resources`,`owned`,`purchased`,`purchaseLevels`,`purchaseLevelProgress`,`autobuyers`,`autobuyersEnabled`,`tickspeedLevels`,`autobuyerAttemptBudgets`,`tierProductionAccumulators`,`smartAutobuyer`,`tierTickspeedAutobuyer`,`tierTickspeedAutobuyerEnabled`,`everUnlockedTierIds`],Zb=e=>e&&Jb(e)&&Object.keys(e).some(e=>Yb.has(e)),Qb=e=>{if(!e||!Jb(e)||e.saveSchemaVersion===3)return null;if(e.resources?.Ones!==void 0)return`legacy_money_id`;let t=e.intro;if(t===void 0){if(Xb.some(t=>{let n=e[t];return n&&Jb(n)&&Object.keys(n).length>0}))return`missing_intro`}else{if(t.completed!==void 0&&t.mainGameUnlocked===void 0)return`legacy_intro_gate`;if(t.storageBanks!==void 0||t.storageBanksBuiltTotal!==void 0||t.storageAutoRedeemedSizes!==void 0)return`legacy_storage_fields`}return e.prestige?.pp!==void 0&&e.prestige?.xp===void 0?`legacy_prestige_xp`:e.prestige?.level!==void 0&&e.prestige?.count===void 0?`legacy_prestige_count`:e.autobuyers&&Object.values(e.autobuyers).some(e=>e===!0||e===!1)?`legacy_boolean_autobuyers`:e.autoPrestige===!0||e.autoPrestige===!1?`legacy_boolean_auto_prestige`:Xb.some(t=>Zb(e[t]))?`legacy_tier_ids`:null},$b=[[`reboot`,`purge`],[`prestige`,`purge`],[`autoReboot`,`autoPurge`],[`autoPrestige`,`autoPurge`],[`autoRebootEnabled`,`autoPurgeEnabled`],[`autoPrestigeEnabled`,`autoPurgeEnabled`],[`autoRebootAttemptBudget`,`autoPurgeAttemptBudget`],[`autoPrestigeAttemptBudget`,`autoPurgeAttemptBudget`]],e8=[[`latency`,`speedUp`],[`reboot`,`purge`],[`prestige`,`purge`]],t8=[[`rebootNumber`,`purgeNumber`],[`prestigeNumber`,`purgeNumber`]],n8=(e,t)=>{if(!e||typeof e!=`object`)return e;let n={...e};for(let[e,r]of t)e in n&&(r in n||(n[r]=n[e]),delete n[e]);return n},r8=e=>{let t=n8(e,$b);return t.automationIntervalLevels&&=n8(t.automationIntervalLevels,e8),t.automationAttemptBudgets&&=n8(t.automationAttemptBudgets,e8),Array.isArray(t.prestigeMuseum?.history)&&(t.prestigeMuseum={...t.prestigeMuseum,history:t.prestigeMuseum.history.map(e=>n8(e,t8))}),t},i8=e=>!!e&&Object.prototype.toString.call(e)===`[object Object]`&&(Object.getPrototypeOf(e)===null||Object.getPrototypeOf(e)===Object.prototype),a8=e=>{let{saveSchemaVersion:t,...n}=e;return n},o8=e=>{if(!i8(e))return{ok:!1,reason:`invalid_payload`};if(e.saveSchemaVersion===3)return{ok:!0,payload:a8(e)};if(e.saveSchemaVersion===1||e.saveSchemaVersion===2)return{ok:!0,payload:r8(a8(e))};let t=Qb(e);return t?{ok:!1,reason:t}:{ok:!0,payload:r8(e)}},s8=e=>!!e&&Object.prototype.toString.call(e)===`[object Object]`&&(Object.getPrototypeOf(e)===null||Object.getPrototypeOf(e)===Object.prototype),c8=e=>JSON.parse(e,(e,t)=>{if(e!==`__proto__`&&e!==`constructor`&&e!==`prototype`)return t}),l8=()=>O8(),u8=(e,t=l8())=>{if(!t)return o8(e);if(!e||typeof e!=`object`||Array.isArray(e))return{ok:!1,reason:`invalid_payload`};let{saveSchemaVersion:n,...r}=e;return{ok:!0,payload:r8(r)}},d8=`tens_game_state`,f8=`tens_last_save_timestamp`,p8=`tens_saves_meta`,m8=`dev`,h8=`tens_dev_state`,g8=`tens_dev_timestamp`,_8=`TENS-SUPPORT`,v8=e=>`tens_icloud_before_copy_${e}`,y8=e=>e===m8?h8:e===`0`?d8:`tens_slot_${e}_state`,b8=e=>e===m8?g8:e===`0`?f8:`tens_slot_${e}_timestamp`,x8=e=>`Game ${e+1}`,S8=()=>({activeSlotId:`0`,unlockedSlotCount:1,supporterUnlocked:!1,supporterSource:null,slots:[{id:`0`,name:x8(0)}]}),C8=()=>{try{let e=localStorage.getItem(p8);return e?c8(e):null}catch{return null}},w8=e=>{try{localStorage.setItem(p8,JSON.stringify(e))}catch{}},T8=e=>{let t=e.supporterUnlocked?3:1,n=[],r=new Map;if(e.slots)for(let t of e.slots)r.set(t.id,t);for(let e=0;e<t;e+=1){let t=String(e);n.push(r.get(t)??{id:t,name:x8(e)})}let i=n.some(t=>t.id===e.activeSlotId)?e.activeSlotId:`0`;return{...e,unlockedSlotCount:t,activeSlotId:i,slots:n,supporterUnlocked:!!e.supporterUnlocked,supporterSource:e.supporterSource??null}},E8=e=>{let t=S8();if(!s8(e))return t;let n=!!e.supporterUnlocked,r=new Map;if(Array.isArray(e.slots))for(let t of e.slots){if(!s8(t))continue;let e=String(t.id??``);if(!/^\d+$/.test(e))continue;let n=Number(e);n<0||n>=3||r.set(e,{id:e,name:typeof t.name==`string`&&t.name.trim()&&t.name.trim()!==`Save ${n+1}`?t.name.trim():x8(n)})}return T8({...t,supporterUnlocked:n,supporterSource:e.supporterSource===`code`||e.supporterSource===`dummy_purchase`?e.supporterSource:n?`code`:null,activeSlotId:String(e.activeSlotId??`0`),slots:Array.from(r.values())})},D8=()=>{let e=E8(C8());return w8(e),e},O8=()=>!1,k8=()=>O8()?m8:D8().activeSlotId,A8=e=>!1,j8=(e,t)=>e.activeSlotId===t||!1,M8=e=>{try{return localStorage.getItem(y8(e))!=null}catch{return!1}},N8=()=>{let e=D8();return[{...e.slots.find(t=>t.id===e.activeSlotId),unlocked:!0,isActive:!0,isEmpty:!M8(e.activeSlotId)}]},P8=e=>{if(O8())return{ok:!1,reason:`dev_mode_active`};let t=String(e),n=D8();if(!j8(n,t))return{ok:!1,reason:`locked`};if(n.activeSlotId===t)return{ok:!0,already:!0,meta:n};let r={...n,activeSlotId:t};return w8(r),{ok:!0,meta:r}},F8=(e,t)=>{let n=String(e),r=D8();if(!j8(r,n))return{ok:!1,reason:`locked`};let i=String(t??``).trim();if(!i)return{ok:!1,reason:`empty`};let a=r.slots.findIndex(e=>e.id===n);if(a<0)return{ok:!1,reason:`missing`};let o=r.slots.map((e,t)=>t===a?{...e,name:i.slice(0,40)}:e),s={...r,slots:o};return w8(s),{ok:!0,meta:s}},I8=e=>({ok:!1,reason:`unavailable`}),L8=()=>!1,R8=()=>({ok:!1,reason:`unavailable`}),z8=()=>{let e=D8();return e.slots.find(t=>t.id===e.activeSlotId)?.name??x8(0)},B8=(e=!1)=>{if(e)return`Reset Sandbox progress and start from the Byte Foundry? This cannot be undone.`;let t=D8(),n=z8(),r=[];return t.unlockedSlotCount>1&&r.push(`other game slots`),t.supporterUnlocked&&r.push(`your Supporter unlock`),`Erase "${n}" (current game) and start over from the Byte Foundry?${r.length?`\n\nKept: ${r.join(` and `)}.`:``}\n\nThis cannot be undone.`},V8=e=>`Clear "${e?.name??`this game`}"${e?.isActive?` (currently active — you will restart at the Byte Foundry)`:``}?\n\nOther slots and your Supporter unlock (if any) stay.\n\nThis cannot be undone.`,H8=()=>`Erase ALL game progress on this device?\n\n${D8().supporterUnlocked?`Your Supporter unlock and slot names stay.`:`Slot names stay.`}\n\nThis cannot be undone.`,U8=e=>{try{localStorage.removeItem(y8(e)),localStorage.removeItem(b8(e)),localStorage.removeItem(ox(e)),localStorage.removeItem(v8(e))}catch{}},W8=e=>{if(O8())return{ok:!1,reason:`dev_mode_active`};let t=String(e),n=D8();return j8(n,t)?$4(t)?(U8(t),{ok:!0,clearedActive:n.activeSlotId===t,meta:n}):{ok:!1,reason:`storage_error`}:{ok:!1,reason:`locked`}},G8=()=>O8()?{ok:!1,reason:`dev_mode_active`}:{ok:!1,reason:`unavailable`},K8=e=>{try{let t=k8(),n=(e??localStorage).getItem(y8(t));return n?c8(n):null}catch{return null}},q8=()=>{let e=k8(),t=K8();if(!t)return null;let n=u8(t);return n.ok?null:($4(e)&&U8(e),l8()?null:n.reason)},J8=(e,t)=>({...e,...t??{}}),Y8=e=>s8(e)&&!(`depositedUnits`in e)&&(`deposits`in e||`transfers`in e),X8=e=>Y8(e)&&Array.isArray(e.transfers)?e.transfers.length:0,Z8=e=>{let t=e.deposits??{},n=ti.reduce((e,n)=>e+(Number(t[n])||0)*n,0),r=Math.max(0,Number(e.purchased)||0)+X8(e);return{depositedUnits:n,fillBits:0,purchased:r,boostersUnlocked:n>0||r>0,autoConvertActive:!1,capacityLevel:Math.max(0,Number(e.capacityLevel)||0)}},Q8=(e,t)=>{let n=Ds(),r={};for(let e of Object.keys(n)){let i=t?.[e];if(Y8(i)){n[e]={...n[e],...Z8(i)};let t=X8(i);t>0&&(r[e]=t)}else n[e]={...n[e],...i??{}}}return{dataLakes:n,pendingComputeGrants:r}},$8=(e,t)=>{let n=Object.keys(t);if(n.length===0)return e;let r={...e};for(let e of n){let n=Number(e),i=ei[n-1];if(!i)continue;let a=t[e];r[i]=(r[i]??0)+a,n===1&&(r.computeCoresEverEarned=(r.computeCoresEverEarned??0)+a,r.computeMergePageUnlocked=(r.computeMergePageUnlocked??!1)||r.computeCoresEverEarned>=8)}return r},ex=(e,t)=>{let n={...e,...t??{}};return Vi.forEach(e=>{let t=Number(n[e.levelField]),r=Number.isFinite(t)?Math.max(0,Math.floor(t)):0;n[e.levelField]=e.maxLevel==null?r:Math.min(r,e.maxLevel)}),n},tx=e=>Object.fromEntries(o3.filter(({id:t})=>e===!0||e&&typeof e==`object`&&e[t]===!0).map(({id:e})=>[e,!0])),nx=e=>{let{capacity:t,foundryResetCaps:n}=e,r={};if(Number.isFinite(t)&&cd(t)!==t&&(r.capacity=cd(t),e.speedCapacity===void 0&&(r.speedCapacity=Ju(t))),Number.isFinite(e.speedCapacity)&&(r.speedCapacity=Ju(e.speedCapacity)),Number.isFinite(n?.capacity)){let e=cd(n.capacity);r.foundryResetCaps={...n,capacity:e};let t=n.speedCapacity??(e===n.capacity?void 0:n.capacity);Number.isFinite(t)&&(r.foundryResetCaps.speedCapacity=Math.min(Ju(t),qu(e)))}return r},rx=e=>{let t=e,n=(e,t)=>Number.isFinite(e)&&e>=0&&e<t?e:0,r=Os(),{lastTierTickspeedXpUnlocked:i,lastTierLevelCreditAccumulator:a,autobuyerBulkLevels:o,autoPrestigeAutobuyer:s,autoPrestigeAutobuyerEnabled:c,speedUpCount:l,autoSpeedUp:u,autoSpeedUpEnabled:d,scaledAfterOverclockAvailable:f,...p}=t,{dataLakes:m,pendingComputeGrants:h}=Q8(r.intro.dataLakes,t.intro?.dataLakes),{introPingRechargeRemaining:g,tickSpeedSeconds:_,productionMultiplier:v,productionAccumulator:y,productionMilestoneTier:b,productionMilestoneTierClaims:x,computeFundedBandwidthClaims:S,computeBandwidthSacrificeIndex:C,computeMergeDurationUpgrades:w,foundrySpeedTrial:T,foundrySpeedBenchmark:E,foundrySpeedFills:D,foundrySpeedFillTimes:O,computeAutoBoostType:k,...A}=t.intro??{},j={...t.achievements?.earned??{}},M=t.achievements?.counters?.longestSleepHours,N=j.hibernate===!0&&!(Number.isFinite(M)&&M>=24);return N&&(delete j.hibernate,j.nap=!0),I2(_c(Bl(Is(uf(bs({...r,...p,accelerateBoughtThisCycle:typeof t.accelerateBoughtThisCycle==`boolean`?t.accelerateBoughtThisCycle:t.globalTickspeedMultiplier!=null||t.overclockLastClaimCompletedLevels!=null||(t.overclockCount??0)>0||(t.scaleUpCount??0)>0,overclockFastCapExceeded:T1(t),manualPurchaseThisCycle:typeof t.manualPurchaseThisCycle==`boolean`?t.manualPurchaseThisCycle:Object.values(t.purchased??{}).some(e=>e>0)||t.globalTickspeedMultiplier!=null||t.overclockLastClaimCompletedLevels!=null||(t.overclockCount??0)>0||(t.scaleUpCount??l??0)>0,scaleUpCount:t.scaleUpCount??l??r.scaleUpCount,scaleUpTierCounts:J8(r.scaleUpTierCounts,t.scaleUpTierCounts??Object.fromEntries(Object.keys(r.scaleUpTierCounts).map(e=>[e,t.scaleUpCount??l??0]))),prestigeSpeedBonusUnlocked:t.prestigeSpeedBonusUnlocked===!0,autobuyerJumpStartUnlocked:t.autobuyerJumpStartUnlocked===!0,scaleUpHeadStartLevel:uc(t),factoryTuning:ka(t),buyMaxUnlocked:t.buyMaxUnlocked===!0,autoScaleUp:t.autoScaleUp??u??r.autoScaleUp,autoScaleUpEnabled:t.autoScaleUpEnabled??d??r.autoScaleUpEnabled,resources:J8(r.resources,(({bytes:e,...t})=>t)(t.resources??{})),owned:J8(r.owned,t.owned),purchased:J8(r.purchased,t.purchased),purchaseLevels:J8(r.purchaseLevels,t.purchaseLevels),purchaseLevelProgress:J8(r.purchaseLevelProgress,t.purchaseLevelProgress),autobuyers:J8(r.autobuyers,t.autobuyers),autobuyersEnabled:J8(r.autobuyersEnabled,t.autobuyersEnabled),tickspeedLevels:J8(r.tickspeedLevels,t.tickspeedLevels),autobuyerAttemptBudgets:J8(r.autobuyerAttemptBudgets,t.autobuyerAttemptBudgets),tierProductionAccumulators:J8(r.tierProductionAccumulators,t.tierProductionAccumulators),autobuyerIntervalLevels:J8(r.autobuyerIntervalLevels,t.autobuyerIntervalLevels),automationIntervalLevels:{...r.automationIntervalLevels,...t.automationIntervalLevels??{}},tierTickspeedIntervalLevels:J8(r.tierTickspeedIntervalLevels,t.tierTickspeedIntervalLevels),automationAttemptBudgets:{...r.automationAttemptBudgets,...t.automationAttemptBudgets??{}},tierTickspeedAttemptBudgets:J8(r.tierTickspeedAttemptBudgets,t.tierTickspeedAttemptBudgets),autoOverclock:t.autoOverclock??r.autoOverclock,autoOverclockEnabled:t.autoOverclockEnabled??r.autoOverclockEnabled,computeAutoChargeEnabled:t.computeAutoChargeEnabled??r.computeAutoChargeEnabled,tierTickspeedAutobuyer:J8(r.tierTickspeedAutobuyer,t.tierTickspeedAutobuyer),tierTickspeedAutobuyerEnabled:J8(r.tierTickspeedAutobuyerEnabled,t.tierTickspeedAutobuyerEnabled),everUnlockedTierIds:J8(r.everUnlockedTierIds,t.everUnlockedTierIds),purge:{...r.purge,...t.purge??{},points:Number.isFinite(t.purge?.points)?Math.max(0,no(t.purge.points)):r.purge.points,unboundedUnlocked:!!t.purge?.unboundedUnlocked,dividend:$a(t.purge?.dividend),remindMeLaterWait:null},challenges:{...r.challenges,...t.challenges??{},completed:{...t.challenges?.completed??{}},run:{...r.challenges.run,...t.challenges?.run??{}},bestSeconds:{...t.challenges?.bestSeconds??{}},pausedFactory:p1(t.challenges?.pausedFactory,t.challenges?.active)},achievements:{earned:j,counters:{...r.achievements.counters,...t.achievements?.counters??{},...N?{longestSleepHours:Math.max(4,Number.isFinite(M)?M:0)}:{},...t.eons?.balance>(t.achievements?.counters?.kernelsEarned??0)?{kernelsEarned:t.eons.balance}:{}}},daily:{runs:{...t.daily?.runs??{}},results:t.daily&&!t.daily.rewarded?Object.fromEntries(Object.entries(t.daily.results??{}).map(([e,t])=>{if(!/^\d{4}-\d{2}-\d{2}$/.test(e)||!t?.[`10h`])return[e,t];let{"10h":n,...r}=t;return[e,r]})):{...t.daily?.results??{}},rewarded:t.daily&&!t.daily.rewarded?Object.fromEntries(Object.entries(t.daily.results??{}).flatMap(([e,t])=>[`10m`,`1h`].filter(e=>t?.[e]?.won).map(t=>[`${e}|${t}`,!0]))):{...t.daily?.rewarded??{}},rewardTiers:{...t.daily?.rewardTiers??{}},repairs:{...t.daily?.repairs??{}},checkpointReceipts:{...t.daily?.checkpointReceipts??{}},streak:t.daily?.streak??0,checkpoints:t.daily?.checkpoints??0,streakPaid:t.daily?.streakPaid??0,monthlySpeedWins:t.daily?.monthlySpeedWins??0,autoPause:tx(t.daily?.autoPause)},hackathon:fb(t.hackathon),era:{...r.era,...t.era??{},...t.era?.resetTrends===void 0?{}:{resetTrends:Ba(t.era.resetTrends)}},eons:{...r.eons,...t.eons??{}},hyperscalerCount:t.hyperscalerCount??r.hyperscalerCount,eonsUpgrades:ex(r.eonsUpgrades,t.eonsUpgrades),autoPurgeSettings:{...r.autoPurgeSettings,...t.autoPurgeSettings??{}},computeFlopsAutobuyers:J8(r.computeFlopsAutobuyers,t.computeFlopsAutobuyers),computeFlopsAutobuyersEnabled:J8(r.computeFlopsAutobuyersEnabled,t.computeFlopsAutobuyersEnabled),computeFlopsAutobuyerAttemptBudgets:J8(r.computeFlopsAutobuyerAttemptBudgets,t.computeFlopsAutobuyerAttemptBudgets),prestigeMuseum:{history:Array.isArray(t.prestigeMuseum?.history)?t.prestigeMuseum.history:r.prestigeMuseum.history,pinnedIds:Array.isArray(t.prestigeMuseum?.pinnedIds)?t.prestigeMuseum.pinnedIds:r.prestigeMuseum.pinnedIds},intro:$8({...r.intro,...A,...nx(A),computeDefaultBoostType:Object.hasOwn(A,`computeDefaultBoostType`)?[`burst`,`standard`,`sustain`].includes(A.computeDefaultBoostType)?A.computeDefaultBoostType:null:[`burst`,`sustain`].includes(k)?k:null,bitsRemainder:cd(A.capacity??r.intro.capacity)<8e3?n(A.bitsRemainder,1):0,byteCreditRemainder:cd(A.capacity??r.intro.capacity)>=8e3?n(A.byteCreditRemainder,8):0,bitrateGainLevel:A.bitrateGainLevel??Or.length,foundrySpeedPracticeScope:Number.isInteger(A.foundrySpeedPracticeScope)&&A.foundrySpeedPracticeScope>=0&&A.foundrySpeedPracticeScope<=10?A.foundrySpeedPracticeScope:null,dataLakes:m},h),computeFlops:{pageUnlocked:!!t.computeFlops?.pageUnlocked||Math.max(0,Number(t.purge?.points)||0)>=100,owned:{...r.computeFlops.owned,...t.computeFlops?.owned??{}},cumulativeBoost:{...r.computeFlops.cumulativeBoost,...t.computeFlops?.cumulativeBoost??{}}}}))))),t.guides,t.guides?.catalog===2?void 0:t3())},ix=(e,t=k8())=>{try{localStorage.setItem(y8(t),JSON.stringify({saveSchemaVersion:3,...e})),localStorage.setItem(b8(t),String(Date.now()))}catch{}},ax=e=>{try{let t=K8(e);if(!t)return null;let n=u8(t);return n.ok?rx(n.payload):null}catch{return null}},ox=e=>`${b8(e)}_sleep_began`,sx=(e,t=k8())=>{try{let n=ox(t),r=Number(localStorage.getItem(n));if(r>0&&r<=e)return;localStorage.setItem(n,String(e))}catch{}},cx=(e=k8())=>{try{let t=ox(e),n=Number(localStorage.getItem(t));return localStorage.removeItem(t),Number.isFinite(n)&&n>0?n:null}catch{return null}},lx=()=>{let e=k8();try{let t=localStorage.getItem(b8(e));if(!t)return null;let n=Number(t);return Number.isFinite(n)?n:null}catch{return null}},ux=()=>{if(O8())dx();else return W8(k8())},dx=()=>O8()?(U8(m8),{ok:!0}):{ok:!1,reason:`dev_mode_inactive`},fx=(e,t)=>Object.keys(t).reduce((n,r)=>{if(r===`__proto__`||r===`constructor`||r===`prototype`)return n;let i=t[r],a=e[r];return n[r]=s8(i)&&s8(a)?fx(a,i):i,n},{...e}),px=(e,t)=>{let n;try{n=c8(e)}catch{return{ok:!1,reason:`invalid_json`}}return s8(n)?{ok:!0,state:{...s8(t)?fx(t,n):n,saveSchemaVersion:3}}:{ok:!1,reason:`invalid_json`}},mx=(e,t)=>{if(!O8())return{ok:!1,reason:`dev_mode_inactive`};let n=px(e,t);if(!n.ok)return n;try{localStorage.setItem(h8,JSON.stringify(n.state))}catch{return{ok:!1,reason:`storage_error`}}let r=ax();return r?{ok:!0,state:r}:{ok:!1,reason:`invalid_state`}},hx=e=>JSON.stringify({saveSchemaVersion:3,...e}),gx=e=>{if(!Object.keys(e).some(e=>Object.hasOwn(Os(),e))||e.resources!==void 0&&!s8(e.resources))return!1;let t=e.resources?.base;return t===void 0||Number.isFinite(t)},_x=(e,{devBuild:t=l8()}={})=>{let n;try{n=c8(e)}catch{return{ok:!1,reason:`invalid_json`}}if(!s8(n)||Object.hasOwn(n,`sandboxId`))return{ok:!1,reason:`invalid_json`};let r=u8(n,t);return r.ok?!t&&!gx(r.payload)?{ok:!1,reason:`invalid_state`}:{ok:!0,state:rx(r.payload)}:{ok:!1,reason:`incompatible_save`}},vx=e=>{let t=_x(e);if(t.ok){let e=k8();if(e!==m8&&!$4(e))return{ok:!1,reason:`storage_error`};ix(t.state)}return t},yx=e=>{try{let t=JSON.parse(localStorage.getItem(v8(e)));return typeof t?.payload==`string`&&typeof t?.savedAt==`string`?t:null}catch{return null}},bx=(e,t,n=null,r=null)=>{if(t===m8||k8()!==t)return{ok:!1,reason:`save_changed`};let i=_x(e);if(!i.ok)return i;let a=[];try{let e=Date.now(),o=Number.isFinite(n)&&n>0?Math.min(n,e):e,s=[...r===null?[]:[[v8(t),JSON.stringify({payload:r,savedAt:new Date(e).toISOString()})]],[b8(t),String(o)],[y8(t),hx(i.state)]].map(([e,t])=>[e,t,localStorage.getItem(e)]);for(let[e,t,n]of s)if(localStorage.setItem(e,t),a.push([e,n]),localStorage.getItem(e)!==t)throw Error(`iCloud restore write did not persist`);return i}catch{for(let[e,t]of a.reverse())try{t===null?localStorage.removeItem(e):localStorage.setItem(e,t)}catch{}return{ok:!1,reason:`storage_error`}}},xx=`tens_buy_max_mode`,Sx=()=>{try{return localStorage.getItem(xx)===`true`}catch{return!1}},Cx=e=>{try{localStorage.setItem(xx,e?`true`:`false`)}catch{}},wx=`tens_buy_unit_mode`,Tx=()=>{try{return localStorage.getItem(wx)===`true`}catch{return!1}},Ex=e=>{try{localStorage.setItem(wx,e?`true`:`false`)}catch{}},Dx=`tens_theme_preference`,Ox=()=>{try{let e=localStorage.getItem(Dx);return e===`dark`||e===`light`||e===`system`?e:`system`}catch{return`system`}},kx=`tens_theme_style`,Ax=[`tens`,`tenspop`,`tensneon`,`tensretro`,`highcontrast`,`classic`,`arcade`,`forge`,`circuit`,`beige`,`bios`,`amber`,`blueprint`,`silicon`,`rpg`,`scifi`,`fantasy`,`voxel`,`candy`,`sherbet`,`mintchip`,`jelly`,`lagoon`,`lemonade`],jx=()=>{try{let e=localStorage.getItem(kx);return Ax.includes(e)?e:`tens`}catch{return`tens`}},Mx=e=>{try{Ax.includes(e)&&localStorage.setItem(kx,e)}catch{}},Nx=e=>{try{(e===`dark`||e===`light`||e===`system`)&&localStorage.setItem(Dx,e)}catch{}},Px,Fx=({native:e=!1,platform:t=p0.getPlatform()}={})=>!1,Ix=async()=>{if(!Fx())return null;try{let e=Px??=m0(`ICloudBackup`),t=await e.status();return t.configured?{...t.onlineSaves?{onlineRead:t=>e.onlineRead(t),onlineCommit:t=>e.onlineCommit(t)}:{},...t.onlineMigrationClaims?{claimOnlineMigration:t=>e.claimOnlineMigration(t)}:{},...t.deviceSaves?{deviceAccount:()=>e.deviceAccount(),deviceRename:t=>e.deviceRename(t),deviceList:t=>e.deviceList(t),deviceBackup:t=>e.deviceBackup(t),deviceHistory:t=>e.deviceHistory(t),deviceRead:t=>e.deviceRead(t)}:{},inspect:t=>e.inspect(t),backup:t=>e.backup(t),...t.forceReconciliation?{forceReconcile:t=>e.forceReconcile(t)}:{},restore:t=>e.restore(t),fingerprint:t=>e.fingerprint(t),recoveryList:t=>e.recoveryList(t),recoveryRead:t=>e.recoveryRead(t),protectConflict:t=>e.protectConflict(t),foreground:t=>e.foreground(t),acknowledgeSnapshot:t=>e.acknowledgeSnapshot(t)}:null}catch{return null}},Lx=e=>({not_configured:`iCloud backup is not configured in this build.`,no_account:`Sign in to iCloud in your device settings, then try again.`,account_changed:`The iCloud account changed. Refresh the backup and review it again.`,backup_changed:`The iCloud backup changed. Refresh and review the latest version before trying again.`,invalid_backup:`This iCloud backup could not be read.`,incompatible_backup:`This backup needs a newer version of TENS. Update the app before replacing or restoring it.`,reconciliation_pending:`The shared progress needs to be checked again. Reopen TENS before reviewing snapshots.`,reconciliation_applied:`iCloud was replaced, but this device could not finish switching. Reopen TENS to load the shared progress.`,another_device_active:`This save is being played on another device. Try again when it’s available.`,save_changed:`The active progress changed while you were reviewing this backup. Nothing was replaced.`,storage_error:`Could not save the backup on this device. Current progress was not switched. Check available storage and try again.`,too_large:`There isn’t enough iCloud space or this backup is too large. You can still use Back up progress.`})[e]??`Could not finish the iCloud request. Check your connection and try again.`,Rx=`tens_icloud_device_name`,zx=()=>{try{let e=JSON.parse(localStorage.getItem(Rx));if(typeof e?.name==`string`&&Number.isSafeInteger(e.revision))return e}catch{}return{name:``,revision:0}},Bx=12e4,Vx=e=>e.savesMeta?.activeSlotId??`0`,Hx=(e,t)=>JSON.stringify(e)===JSON.stringify(t),Ux=[`backup_changed`,`incompatible_backup`],Wx=e=>({idle:`Backs up this device automatically. Other devices keep their own progress.`,uploaded:`This device is backed up. Other devices keep their own progress.`,offline:`You can keep playing offline. Backup will retry when connected.`,no_account:`Sign in to iCloud in your device settings to back up this device.`,backup_changed:`iCloud already has a different backup from this device. Review it under Snapshots, or back up this progress instead.`})[e]??Lx(e);function Gx(e){let[t,n]=(0,W.useState)(()=>Fx()?void 0:null),[r,i]=(0,W.useState)(null),[a,o]=(0,W.useState)(()=>zx().name),[s,c]=(0,W.useState)(!1),l=(0,W.useRef)(!1),u=(0,W.useRef)(!1),d=(0,W.useRef)(!1),f=(0,W.useRef)(new Map),p=(0,W.useRef)(null),m=(0,W.useRef)(new Map),h=Vx(e),g=!(!t||e.onlineAuthoritative||e.sandboxActive||e.devModeActive),_=(0,W.useRef)(null);_.current={game:e,eligible:g},(0,W.useEffect)(()=>(l.current=!0,e.onlineAuthoritative||Ix().then(e=>{l.current&&n(e?.deviceBackup?e:null)}),()=>{l.current=!1}),[]);let v=e=>l.current&&_.current.eligible&&Vx(_.current.game)===e&&k8()===e,y=(e,t,n)=>{v(e)&&i({id:e,status:t,savedAt:n})},b=async e=>{let n=Z4(e),{accountToken:r}=await t.deviceAccount()??{};if(!v(e)||!Hx(Z4(e),n))return null;if(typeof r!=`string`||!r)throw{code:`no_account`};let i=n?.accountToken===r;if(i&&n.enabled)return n;let a={enabled:!0,accountToken:r,version:i?n.version:null,savedAt:i?n.savedAt??null:null};if(!Q4(e,a))throw{code:`storage_error`};return a},x=async e=>{if(!v(e)||_.current.game.incompatibleSaveReason)return;if(u.current){d.current=!0;return}if(navigator.onLine===!1){y(e,f.current.get(e)?.code??`offline`);return}u.current=!0;let n=Z4(e);try{let r=f.current.get(e);if(r){let{accountToken:i}=await t.deviceAccount()??{};if(!v(e))return;if(!i||i===r.account||!Hx(Z4(e),n)){y(e,r.code);return}if(f.current.delete(e),n=await b(e),!n)return}let i=m.current.get(e);if(i){if(!Hx(n,i.before))m.current.delete(e);else if(Q4(e,i.after))m.current.delete(e),n=i.after;else throw{code:`storage_error`}}if(!n?.enabled&&(n=await b(e),!n))return;let a=_.current.game.prepareCloudUpload()?.();if(!a||!v(e)||p.current?.id===e&&p.current.account===n.accountToken&&p.current.version===n.version&&p.current.payload===a)return;let o=zx(),s=await t.deviceBackup({slotId:e,accountToken:n.accountToken,schemaVersion:3,payload:a,deviceName:o.name,deviceNameRevision:o.revision,...n.version?{version:n.version}:{}});if(!s?.version)throw{code:`invalid_backup`};let c=Z4(e);if(Hx(c,n)){let t={...c,version:s.version,savedAt:s.savedAt};if(!Q4(e,t)){m.current.set(e,{before:c,after:t}),y(e,`storage_error`);return}p.current={id:e,account:n.accountToken,version:s.version,payload:a},y(e,`uploaded`,s.savedAt)}}catch(t){if(!Hx(Z4(e),n))return;let r=t?.code??`server_error`;if(r===`account_changed`)try{let t=await b(e);if(t&&t.accountToken!==n?.accountToken){d.current=!0;return}}catch(t){y(e,t?.code??`server_error`);return}Ux.includes(r)&&f.current.set(e,{code:r,account:n?.accountToken}),y(e,r)}finally{u.current=!1,d.current&&(d.current=!1,x(Vx(_.current.game)))}};(0,W.useEffect)(()=>{if(!g)return;i(null);let e=()=>void x(h);e();let t=window.setInterval(()=>{document.visibilityState!==`hidden`&&e()},Bx);return window.addEventListener(`online`,e),document.addEventListener(`visibilitychange`,e),()=>{window.clearInterval(t),window.removeEventListener(`online`,e),document.removeEventListener(`visibilitychange`,e)}},[h,g,t]);let S=async()=>{if(!v(h))return!1;c(!0);try{let e=await t.deviceList({slotId:h});if(!v(h))return!1;if(typeof e?.accountToken!=`string`||!e.accountToken||!Array.isArray(e.entries))throw{code:`invalid_backup`};let n=e.entries.find(t=>t?.id===e.localId&&typeof t.version==`string`);if(n&&n.schemaVersion>3)throw{code:`incompatible_backup`};if(!Q4(h,{enabled:!0,accountToken:e.accountToken,version:n?.version??null,savedAt:n?.savedAt??null}))throw{code:`storage_error`};return f.current.delete(h),m.current.delete(h),p.current=null,y(h,`idle`),x(h),!0}catch(e){return y(h,e?.code??`server_error`),!1}finally{l.current&&c(!1)}},C=async e=>{if(!v(h))return!1;let n=typeof e==`string`?e.trim().slice(0,40):``,r=Math.max(Date.now(),zx().revision+1);try{if(localStorage.setItem(Rx,JSON.stringify({name:n,revision:r})),zx().revision!==r)return!1}catch{return!1}o(n);let i=Z4(h);if(i?.enabled&&t.deviceRename)try{await t.deviceRename({slotId:h,accountToken:i.accountToken,deviceName:n,deviceNameRevision:r})}catch(e){y(h,e?.code??`server_error`)}return!0},w=e=>{if(!v(h))return;let t=Z4(h);if(e&&t?.accountToken===e.accountToken){if(!Q4(h,{...t,enabled:!0,version:e.version})){y(h,`storage_error`);return}f.current.delete(h),m.current.delete(h)}x(h)},T=g?Z4(h):null;return{backend:t,eligible:g,linked:!!T?.enabled,busy:s,backUpThisProgress:S,afterCopy:w,deviceName:a,renameDevice:C,status:r?.id===h?r.status:`idle`,savedAt:r?.id===h&&r.savedAt?r.savedAt:T?.savedAt}}var Kx=(e=K4())=>{let[t,n]=(0,W.useState)(null);return(0,W.useEffect)(()=>{let t=!0,r=e.subscribeEntitlements(e=>{t&&n(e)});return e.getEntitlements().then(e=>{t&&n(e)}).catch(()=>{}),()=>{t=!1,r()}},[e]),t},qx=!1,Jx=(e,t=!0)=>!t||m4.includes(e),Yx=(e,t,n=qx)=>!n||m4.includes(e)||t===null||!!t?.themeBundle||!!t?.themes?.includes(e),Xx=({saved:e,preview:t=null,entitlements:n,forSale:r=qx,hidePaid:i=!0})=>t&&Jx(t,i)?t:Jx(e,i)&&Yx(e,n,r)?e:i4,Zx=`tens_achievement_notification_seconds`,Qx=e=>Number.isInteger(e)&&e>=3&&e<=15,$x=()=>{try{let e=Number(localStorage.getItem(Zx));if(Qx(e))return e}catch{}return 10},e5=e=>{if(!Qx(e))return!1;try{localStorage.setItem(Zx,String(e))}catch{}return!0},t5={swipeDismiss:`tens_achievement_swipe_dismiss`,tapExpand:`tens_achievement_tap_expand`},n5={swipeDismiss:!0,tapExpand:!0},r5=()=>{try{return Object.fromEntries(Object.entries(t5).map(([e,t])=>[e,localStorage.getItem(t)!==`off`]))}catch{return n5}},i5=(e,t)=>{try{localStorage.setItem(t5[e],t?`on`:`off`)}catch{}},a5=K.div`
  align-items: center;
  display: flex;
  flex-direction: column;
  gap: ${e=>e.theme.space.sm};
  left: 0;
  padding: calc(3.5rem + env(safe-area-inset-top)) 1rem 0;
  pointer-events: none;
  position: fixed;
  right: 0;
  top: 0;
  z-index: 940;
`,o5=K.div`
  background: ${e=>e.theme.color.surfaceRaised};
  border: 1px solid ${e=>e.theme.color.warn};
  border-radius: ${e=>e.theme.radius.md};
  box-shadow: ${e=>e.theme.shadow.md};
  color: ${e=>e.theme.color.text};
  max-width: 26rem;
  pointer-events: ${e=>e.$interactive?`auto`:`none`};
  position: relative;
  touch-action: ${e=>e.$swipe?`pan-y pinch-zoom`:`auto`};
  ${e=>e.$inverted&&G`transform: rotate(180deg);`}
  padding: ${e=>e.theme.space.sm} ${e=>e.theme.space.lg};
  text-align: center;
  width: 100%;
  ${e=>e.$secret&&l5}
`,s5={background:`linear-gradient(135deg, #120e1c 0%, #1e1631 100%)`,edge:`#b39bff`,text:`#ece8ff`,muted:`#a89fc4`},c5=Mn`
  from { filter: blur(6px); letter-spacing: 0.3em; opacity: 0.2; }
  to { filter: blur(0); letter-spacing: 0.02em; opacity: 1; }
`,l5=G`
  background: ${s5.background};
  border: 1px dashed ${s5.edge};
  box-shadow: 0 0 0 3px rgba(179, 155, 255, 0.18), 0 10px 28px rgba(0, 0, 0, 0.55);
  color: ${s5.text};
  font-family: ${e=>e.theme.font.mono};
  padding: ${e=>e.theme.space.md} ${e=>e.theme.space.lg};
`,u5=K.div`
  animation: ${c5} 0.9s ease-out both;
  font-size: 1.05rem;
  font-weight: 600;
  @media (prefers-reduced-motion: reduce) { animation: none; }
`,d5=K.div`
  color: ${e=>e.$secret?s5.edge:e.theme.color.warn};
  font-size: 0.75rem;
  letter-spacing: 0.04em;
  text-transform: uppercase;
`,f5=K.div`
  color: ${e=>e.$secret?s5.muted:e.theme.color.textMuted};
  font-size: 0.8rem;
  margin-top: ${e=>e.theme.space.xs};
`,p5=K(f5)`
  border-top: 1px solid currentColor;
  color: ${e=>e.$secret?s5.edge:e.theme.color.good};
  font-weight: 600;
  margin-top: 0.35rem;
  padding-top: 0.3rem;
  text-align: center;
  overflow-wrap: anywhere;
`,m5=({children:e,...t})=>(0,J.jsxs)(p5,{role:`group`,"aria-label":`Reward`,...t,children:[(0,J.jsx)(`span`,{"aria-hidden":`true`,children:`🎁\xA0`}),(0,J.jsx)(`span`,{children:e})]}),h5=K.button`
  position: absolute;
  inset: 0;
  background: none;
  border: 0;
  border-radius: inherit;
  cursor: pointer;
  color: inherit;

  &:focus-visible {
    outline: 2px solid currentColor;
    outline-offset: -3px;
  }
`,g5=K.button`
  position: absolute;
  top: 0;
  right: 0;
  min-height: 2.75rem;
  min-width: 2.75rem;
  background: none;
  border: 0;
  border-radius: inherit;
  color: inherit;
  cursor: pointer;
  font-size: 1rem;
  &::before { content: '×'; }
`,_5=({def:e,gestures:t,expanded:n,toggleDetails:r,dismiss:i})=>{let a=(0,W.useId)(),o=(0,W.useRef)(null),s=(0,W.useRef)(!1),c=rl(e),l=t.tapExpand&&n;return(0,J.jsxs)(o5,{$secret:e.secret,$inverted:e.invertToast,$interactive:t.tapExpand||t.swipeDismiss,$swipe:t.swipeDismiss,"data-achievement-toast":!0,"data-secret":e.secret?`true`:void 0,onPointerDown:e=>{(t.swipeDismiss||t.tapExpand)&&e.isPrimary&&e.button===0&&(s.current=!1,o.current={id:e.pointerId,x:e.clientX,y:e.clientY})},onPointerUp:e=>{let n=o.current;if(!n||n.id!==e.pointerId)return;o.current=null;let r=Math.abs(e.clientX-n.x),a=Math.abs(e.clientY-n.y);s.current=Math.hypot(r,a)>12,t.swipeDismiss&&r>=50&&r>a*1.4&&(e.preventDefault(),i())},onPointerCancel:()=>{o.current=null},children:[(0,J.jsx)(d5,{$secret:e.secret,children:e.secret?`🕵️ Secret unlocked`:`Achievement unlocked`}),e.secret?(0,J.jsx)(u5,{children:e.name}):e.name,e.unlockFlavor&&(0,J.jsx)(f5,{$secret:e.secret,children:e.unlockFlavor}),c&&!e.toastRewardInDetails&&(0,J.jsx)(m5,{$secret:e.secret,children:c}),t.tapExpand&&(0,J.jsx)(h5,{type:`button`,"aria-label":`Details for ${e.name}`,"aria-expanded":l,"aria-controls":a,onClick:e=>{e.detail!==0&&s.current?e.preventDefault():r()}}),t.swipeDismiss&&(0,J.jsx)(g5,{type:`button`,"aria-label":`Dismiss ${e.name}`,onClick:i}),t.tapExpand&&(0,J.jsxs)(`div`,{id:a,hidden:!l,children:[l&&e.trigger&&(0,J.jsx)(f5,{$secret:e.secret,children:e.trigger}),l&&(e.toastRewardInDetails?e.bonus??c:e.bonus!==c&&e.bonus)&&(0,J.jsx)(m5,{$secret:e.secret,children:e.bonus??c})]})]})},v5=e=>Object.keys(e.achievements?.earned??{}).filter(t=>e.achievements.earned[t]),y5=()=>typeof document<`u`&&document.visibilityState===`hidden`,b5=e=>{let t=1e4,n=[],r=[],i=null,a=0,o=0,s=null,c=null,l=!1,u=new Map,d=()=>e(r.map(e=>({...e,expanded:e.key===i}))),f=e=>{let t=setTimeout(()=>h(e.key),Math.max(0,e.hideAt-Date.now()));u.set(e.key,t)},p=()=>{u.forEach(clearTimeout),u.clear()},m=e=>{if(!(e===i||e!==null&&!r.some(t=>t.key===e))){if(i=e,p(),e===null){let e=c??Date.now();r=r.map((n,r)=>({...n,hideAt:e+t+r*250})),r.length&&(a=e+(r.length-1)*250),l&&c===null&&r.forEach(f)}d(),g()}},h=e=>{r.some(t=>t.key===e)&&(clearTimeout(u.get(e)),u.delete(e),r=r.filter(t=>t.key!==e),e===i?m(null):(d(),g()))};function g(){if(!l||(clearTimeout(s),s=null,c!==null||i!==null||n.length===0||y5()||r.length>=5))return;let e=a+250-Date.now();if(e>0){s=setTimeout(g,e);return}let u=n.shift(),p=Date.now();o+=1;let m={key:`${u}-${o}`,id:u,hideAt:p+t};r=[...r,m],a=p,d(),f(m),g()}let _=()=>{y5()||g()};return{mount(){l=!0,i===null&&c===null&&r.forEach(f),document.addEventListener(`visibilitychange`,_),g()},unmount(){l=!1,p(),clearTimeout(s),s=null,document.removeEventListener(`visibilitychange`,_)},setDuration(e){t=e*1e3},pause(e,t){if(t&&(e||c!==null)&&(n=[],p(),r=[],i=null,a=0,d()),e===(c!==null))return;if(e){c=Date.now(),p(),g();return}let o=Math.max(0,Date.now()-c);c=null,r=r.map(e=>({...e,hideAt:e.hideAt+o})),l&&i===null&&r.forEach(f),d(),g()},enqueue(e){n.push(...e),g()},dismiss:h,setExpanded:m,clearQueue(){n=[],m(null)}}},x5=[`dialog[open]`,`[role="dialog"][aria-modal="true"]`,`[role="alertdialog"][aria-modal="true"]`].map(e=>`${e}:not([data-guide-sheet])`).join(`, `),S5=()=>{let[e,t]=(0,W.useState)(!1);return(0,W.useLayoutEffect)(()=>{let e=()=>t(Array.from(document.querySelectorAll(x5)).some(e=>!e.closest(`[hidden], [inert]`)&&getComputedStyle(e).display!==`none`&&getComputedStyle(e).visibility!==`hidden`));if(e(),typeof MutationObserver>`u`)return;let n=new MutationObserver(t=>{t.some(e=>e.type===`attributes`||[...e.addedNodes,...e.removedNodes].some(e=>e instanceof Element&&(e.matches(x5)||e.querySelector(x5))))&&e()});return n.observe(document.body,{subtree:!0,childList:!0,attributes:!0,attributeFilter:[`open`,`role`,`aria-modal`,`hidden`,`inert`,`data-guide-sheet`]}),()=>n.disconnect()},[]),e};function C5({state:e,baseline:t,paused:n=!1,durationSeconds:r=10,gestures:i=n5}){let[a,o]=(0,W.useState)([]),s=S5(),c=n||s,l=(0,W.useRef)(null),u=(0,W.useRef)(null),d=(0,W.useRef)(null);d.current===null&&(d.current=b5(o)),(0,W.useLayoutEffect)(()=>{d.current.pause(c,u.current!==null&&u.current!==t.epoch)},[c,t.epoch]),(0,W.useEffect)(()=>{d.current.setDuration(r)},[r]),(0,W.useEffect)(()=>{i.tapExpand||d.current.setExpanded(null)},[i.tapExpand]),(0,W.useEffect)(()=>(d.current.mount(),()=>d.current.unmount()),[]);let f=rr.enabled?v5(e):[],p=f.join(`,`);return(0,W.useEffect)(()=>{let e=new Set(f);(l.current===null||u.current!==t.epoch)&&(l.current!==null&&d.current.clearQueue(),u.current=t.epoch,l.current=new Set(Object.keys(t.earned??{}).filter(e=>t.earned[e])));let n=f.filter(e=>!l.current.has(e)&&Rr[e]&&!Rr[e].secret);l.current=e,d.current.enqueue(n)},[p,t.epoch]),(0,J.jsx)(a5,{"data-toast-viewport":!0,"aria-atomic":`false`,"aria-label":`achievement notifications`,"aria-live":`polite`,"aria-relevant":`additions`,role:`status`,children:!c&&a.map(({key:e,id:t,expanded:n})=>(0,J.jsx)(_5,{def:Rr[t],gestures:i,expanded:n,toggleDetails:()=>d.current.setExpanded(n?null:e),dismiss:()=>d.current.dismiss(e)},e))})}var w5=e=>e>=8e3?`1 KB`:`${X(e/8)} B`,T5=`game`,E5=`foundry`,D5=(e,t)=>Math.max(0,(e.purchaseLevels?.[t.id]??1)-1),O5=(e,t,n)=>({current:Math.min(e,t),target:t,unit:n}),k5=(e,t,n,r,i)=>({id:e,page:t,now:n,next:r,later:i}),A5=e=>{let t=0;for(let n=Math.max(e,8);n<Kr;n=sd(n))t+=1;return t},j5=A5(8),M5=e=>O5(j5-A5(e),j5,`steps to 1 KB`),N5=()=>k5(`openFactory`,T5,{title:`First disk ready`,action:`Open the Factory`}),P5=e=>{let{intro:t}=e,n=t.capacity;if(n>=8e3)return k5(`buildFirstDisk`,E5,{title:`Add your first disk`,hint:`Tap Install 1 KB disk. It’s free.`});let r=sd(n),i=t.capacityUpgradeQueued?`Capacity upgrade running.`:t.speedUpgradeQueued?`Finish the Bitrate upgrade, then upgrade Capacity.`:Sf(e)?`Tap Upgrade Bitrate first. Then Capacity fills much sooner.`:`Tap ${Wu(t)?`Upgrade`:`Upgrade Capacity`}. Saved bits go in at once.`;return k5(`growStream`,E5,{title:`Grow the Data Stream to ${w5(r)}`,hint:i,tip:xf(e)?`Upgrade Bitrate makes bits arrive faster.`:void 0,progress:M5(n)},r===8e3?{title:`Add your first disk`}:{title:`Reach 1 KB to unlock Storage Pools`,value:`${w5(n)} / 1 KB`})},F5=`reboot`,I5=`firstPurge`,L5=`purge`,R5=new Set([F5,I5,L5]),z5=95,B5=e=>`Unlock the ${e.symbol} tier`,V5=e=>{let t=e.intro;if(!t||wo(e))return null;if(!t.mainGameUnlocked){if(!t.byteCreated){if(!(t.bits>0||e.achievements?.counters?.pings>0))return null;let n=t.bits>=8;return k5(n?`compileByte`:`collectBits`,E5,{title:n?`Compile your first Byte`:`Collect 8 bits`,hint:n?`Compile turns them into a generator that makes bits for you.`:`Bits are your money. Each Ping adds 1.`,progress:O5(t.bits,8,`bits`)})}return P5(e)}if(as(e)&&!U5(e,F5))return k5(F5,`hyperscale`,{title:(e.era?.count??0)>0?`Reboot again`:`Make your first Reboot`,hint:`Open Hyperscale to review what carries over before you Reboot.`,action:`Go to Hyperscale`});if(!ql(e)&&!A2(e,`factory`)&&!jc(e)&&!(e.era?.count>0))return N5();let n=jc(e)>0||(e.era?.count??0)>0,r=Yl(e.resources?.base??0),i=n&&!Uo(e)&&(e.purge?.points??0)>=10?{title:`Unlock Compute`,value:`${X(e.purge?.points??0)} / 100 PP`}:void 0;if(ql(e))return n?k5(L5,T5,{title:`Purge`,hint:`Use Purge to earn Purge Points and restart the Factory.`},void 0,i):k5(I5,T5,{title:`Make your first Purge`,hint:`Use Purge to restart Factory production and earn Purge Points.`},void 0,i);if(!Fl(e)&&r>=z5)return k5(n?L5:`googol`,T5,{title:n?`Reach a googol to Purge`:`Reach a googol`,hint:`Build more levels and upgrade Accelerate to push the balance higher.`,progress:O5(r,100,`powers of ten`)},n?{title:`Purge`}:void 0,i);let a=Jl(e),o=q.filter(a),s=q[0],c=wl(e),l=Tl(e),u=D5(e,c),d=Z(e),f={...O5(o.length,q.indexOf(d)+1,`tiers open now`),label:`Factory tier roadmap`},p=a(d),m=c===d?void 0:q[q.indexOf(c)+1],h=m&&!a(m)?m:void 0,g=Ol(e),_=El(e),v=D5(e,d),y=!U5(e,`scaleUp`),b=!U5(e,`overclock`),x=y?{title:`Scale Up`}:void 0,S=b?{title:`Overclock`,value:`${X(Math.min(v,_))} / ${X(_)} ${d.symbol} levels`}:void 0,C=!n&&p&&g!==null&&r>=90?{title:`Reach a googol`,value:`10^${r} / 10^100 Bytes`}:void 0,w=!A2(e,`power`)&&!Qc(e,{kind:`powerPageUnlocked`})&&t.capacity>=Jr/10&&t.capacity<Jr,T=C??i??(w?{title:`Unlock Power with one more Capacity upgrade in Foundry`}:void 0);if(!zc(e))return k5(`growFactory`,T5,{title:`Grow the Factory`,hint:D5(e,s)===0?`Each KB makes Bytes. Tap Buy on the KB row for more.`:`Buy more KB. Disks also complete levels for free.`,progress:f},{title:`Complete 2 KB levels`},T);if(b&&p&&v>=_)return k5(`overclock`,T5,{title:`Overclock`,hint:`Use Overclock to strengthen Accelerate for the next climb.`,progress:f},void 0,T);let E=h?`unlock:${h.id}`:`scaleUp`;if(a(c)&&u>=l&&!U5(e,E)){let e=h?`Scale Up restarts the Factory. Rebuild ${c.symbol} to open ${h.symbol}.`:`Use Scale Up to boost Factory production.`;return k5(E,T5,{title:h?B5(h):`Scale Up`,hint:e,progress:f},p?S:void 0,T)}if(!a(c)&&!(p&&g===null)){let t=o.at(-1),r=q[q.indexOf(t)+1]??c,i=`unlock:${r.id}`;if(!U5(e,i)){let a=!n&&g===null&&e.scaleUpCount===1&&t===s;return k5(i,T5,{title:B5(r),hint:a?`Rebuild 2 KB levels to open MB.`:`Rebuild ${t.symbol} to open ${r.symbol}.`,progress:f},void 0,T)}}return b&&p&&(g===null||!y)?k5(`prepareOverclock`,T5,{title:`Prepare for Overclock`,hint:`Build ${d.symbol} levels.`,progress:f},S,T):k5(h?`unlock:${h.id}`:`prepareScaleUp`,T5,{title:h?B5(h):`Grow the Factory`,hint:`Build ${c.symbol} levels.`,progress:f},x,T)},H5=e=>e===`prepareScaleUp`?`scaleUp`:e===`prepareOverclock`?`overclock`:e,U5=(e,t)=>{if(t===F5)return(e.era?.count??0)>=10;if(t===L5||t===I5||t===`googol`)return jc(e)>=10;let n=H5(t);return Pc(n)?Fc(e,n)>=10:e.guides?.missions?.done?.[t]===!0},W5=(e,t)=>{if(e===`game`)return G5;let n=t.intro;if(e===`foundry`&&n?.byteCreated)return[[`Bits`,`Your money. The Data Stream collects them on its own.`],[`Max`,`The most bits the stream can hold. Upgrade Capacity raises it.`],[`📶 Bitrate`,`How fast bits arrive. Upgrade Bitrate raises it.`],[`Upgrades`,ad(n)?`They take your stored bits at once, then new ones as they arrive.`:`They draw bits from the stream until their bar fills.`],...Lf(t)?[[`Storage Pool`,`Collects bits from the stream to build disks. Tap it to speed it up for a while.`],[`Disks`,n.mainGameUnlocked?`Built from pool data. Each fills itself, then completes a Factory level for free.`:`Built from pool data. Each fills itself.`]]:[],...n.mainGameUnlocked?[[`Factory`,`KB units make Bytes. Spend Bytes on more units.`]]:[]]},G5=[[`KB`,`A generator. Every KB you own makes Bytes on its own.`],[`Bytes`,`Your money, shown at the top. Spend it on more units.`],[`🛒 Buy`,`The number is levels completed. ⏳ is how long until you can afford more. The fill is progress to the next level.`],[`⚙ Speed up`,`Spends units of that tier to make it deliver more often.`],[`Disks`,`Disks built in the Foundry fill up and complete levels for you, free.`]],K5=e=>{let t=V5(e);return t&&!U5(e,t.id)?t:null},q5=e=>t=>{let n=t.guides??{},{active:r,done:i={}}=n.missions??{};if(!e||R5.has(e)||r===e||i[e]===!0)return t;let a=Pc(H5(e)),o=r&&!Pc(H5(r));return a&&!o?t:{...t,guides:{...n,missions:{...a?{}:{active:e},done:o?{...i,[r]:!0}:i}}}},J5=`high`,Y5=`normal`,X5=(e=[])=>({level:e.includes(`high`)?J5:e.length?Y5:!1,weight:Math.min(4,e.length)}),Z5=e=>Array(Math.min(e,4)).fill(Y5),Q5=e=>e??!0,$5={speedUp:[`autoGlobalTickspeed`,`autoGlobalTickspeedEnabled`],scaleUp:[`autoScaleUp`,`autoScaleUpEnabled`],overclock:[`autoOverclock`,`autoOverclockEnabled`],purge:[`autoPurge`,`autoPurgeEnabled`]},e7=(e,t)=>{let[n,r]=$5[t];return Q5(e[r])&&(t===`purge`?e[n]!=null:!!e[n])},t7=(e,t,n)=>e?.[n]!=null&&Q5(t?.[n]),n7=e=>{if(ql(e))return[];let t=zo(e),n=Jl(e);return q.filter(r=>{let i=jo(e,r.id)??r;if(!n(i)||t7(e.autobuyers,e.autobuyersEnabled,i.id))return!1;let a=e.purchaseLevelProgress?.[i.id]??0,o=Math.max(0,t-a);return o>0&&As(i,e.purchaseLevels?.[i.id]??1,t,a,Tu(e,i),o)>=o})},r7=e=>!ql(e)&&!e7(e,`speedUp`)&&!Eo(e,`clockSpeedDisabled`)&&Us(e)&&Vs(e),i7=e=>{if(ql(e)||e7(e,`scaleUp`))return!1;let t=wl(e);return Math.max(0,(e.purchaseLevels?.[t.id]??1)-1)>=Tl(e)},a7=e=>{if(ql(e)||e7(e,`overclock`)||Eo(e,`overclockDisabled`))return!1;let t=Z(e);return Jl(e)(t)?Math.max(0,(e.purchaseLevels?.[t.id]??1)-1)>=El(e):!1},o7=e=>!e7(e,`purge`)&&(e.resources?.base??0)>=Fo(e),s7=e=>[...Z5(n7(e).length),o7(e)&&(ql(e)?`high`:`normal`),r7(e)&&`normal`,i7(e)&&`normal`,a7(e)&&`normal`].filter(Boolean),c7=e=>{let t=e.intro??{},n=t.bits??0,r=i1(e);if(!t.byteCreated)return!r.compile&&n>=8?[J5]:[];let i=[],a=!r.capacity&&!Sf(e)&&vf(e)&&n>=t.capacity,o=!r.bitrate&&xf(e)&&n>=yf(t),s=n>=t.capacity&&!Mp(e);return a&&i.push(s?J5:Y5),o&&i.push(s&&!a?J5:Y5),!r.provision&&!t.diskBuildQueued&&!_p(e)&&Rp(e)&&i.push(Y5),vp(e)&&i.push(Y5),i},l7=e=>{if(!$h(e)||!e.intro?.computeMergePageUnlocked)return[];let t=e.intro??{},n=[];return Yr.forEach(({inputField:r,outputField:i,autoFlagField:a})=>{if(t[a])return;let o=t[r]??0,s=t[i]??0;o>=8&&(eg(e,a)<10||s<mh(e,i))&&n.push(Y5),s>=10&&n.push(Y5)}),n},u7=e=>Uo(e)?Pi.filter(t=>!t7(e.computeFlopsAutobuyers,e.computeFlopsAutobuyersEnabled,t.id)&&Jo(e,t.id)):[],d7=[`speedUp`,`scaleUp`,`restage`,`overclock`,`purge`],f7=e=>{if((e.purge?.count??0)<1||ql(e))return 0;let t=e.purge?.points??0,n=d7.filter(n=>{if(!W_(e,n)||Lo(e,`global`,n))return!1;let r=e.automationIntervalLevels?.[n]??0;return r<B_(n)&&t>=H_(n,r)}).length;for(let{id:r}of q){let i=e.autobuyerIntervalLevels?.[r]??0;e.autobuyers?.[r]!=null&&!Lo(e,`tierAutobuyer`,r)&&i<N_(r)&&t>=I_(i,r)&&n++;let a=e.tierTickspeedIntervalLevels?.[r]??0;e.tierTickspeedAutobuyer?.[r]&&!Lo(e,`tierTickspeed`,r)&&a<K_()&&t>=J_(a,r)&&n++}return n},p7=e=>{if((e.purge?.count??0)<1)return 0;let t=e.purge?.points??0,n=Ec(Cc(e));return[t>=su(e.prestigeDoublePpLevel??0),!e.prestigeSpeedBonusUnlocked&&t>=1,!e.cacheWarmUnlocked&&t>=20,rc(e),vc(e),fc(e),n!==null&&t>=n,!e.playtimeBonusUnlocked&&t>=100].filter(Boolean).length},m7=e=>e.era?.count>0||e.eons?.balance>0?[!(e.eonsUpgrades?.autoHyperscalerUnlocked&&Q5(e.eonsUpgrades.autoHyperscalerEnabled))&&cs(e),hs(e),...Object.keys(Hi).map(t=>ps(e,t))].filter(Boolean).length:0,h7=e=>f7(e)>0,g7=e=>p7(e)>0,_7=(e,t)=>X5([e,t].filter(Boolean)).level,v7=(e,t)=>{let n=!1,r=0;for(let i of new Set(t)){let t=e[i];t?.level&&(n=_7(n,t.level),r+=t.weight)}return{level:n,weight:Math.min(4,r)}},y7=(e,t)=>Nh(e,t)?{kind:`flush`,level:J5}:Ch(e,t)?{kind:`buy`,level:Y5}:Xh(e,t)&&!Ah(e,t)&&!wh(e,t)?{kind:`scale`,level:Y5}:null,b7=e=>X5(Array.from({length:Od(e)},(t,n)=>y7(e,n+1)?.level).filter(Boolean)),x7=e=>({upgrades:X5(Z5(f7(e))),prestige:X5(Z5(p7(e)))}),S7=(e,t=Date.now())=>({game:X5(s7(e)),foundry:X5(c7(e)),boosters:X5(l7(e)),compute:X5(Z5(u7(e).length)),hyperscale:X5([...Z5(m7(e)),...as(e)?[Y5]:[]]),perks:X5(Z5(f7(e)+p7(e))),arena:X5(Z5(L6(e,t))),settings:X5([])}),C7=Mn`
  0%, 100% { transform: scale(1); opacity: 1; }
  50% { transform: scale(0.86); opacity: 0.85; }
`,w7=(e,t)=>(e===`high`?[0,10,11,12,12]:[0,4,6,8,10])[t],T7=K.span`
  background: ${e=>e.$emphasis===`high`?e.$dark?`#ff8b42`:`#bf4b00`:e.theme.color.good};
  border-radius: 50%;
  display: block;
  position: absolute;
  right: ${e=>e.$header?`0`:`0.22rem`};
  top: ${e=>e.$header?`0`:`0.18rem`};
  pointer-events: none;
  height: ${e=>w7(e.$emphasis,e.$weight)}px;
  width: ${e=>w7(e.$emphasis,e.$weight)}px;

  ${e=>e.$emphasis===`high`&&G`
    box-shadow: 0 0 0 2px ${e.theme.color.surfaceRaised};
    animation: ${C7} 1.4s ease-in-out infinite;
    @media (prefers-reduced-motion: reduce) {
      animation: none;
    }
  `}
`,E7=K.div`
  position: fixed;
  /* Above the Factory's sticky balances (100), below notices (850+), toasts and dialogs. */
  z-index: 800;
  width: 17rem;
  max-width: calc(var(--tens-fixed-width, 100vw) - 16px);
  box-sizing: border-box;
  max-height: 60vh;
  overflow-wrap: anywhere;
  overflow-y: auto;
  padding: ${e=>e.theme.space.sm} ${e=>e.theme.space.md};
  border: 1px solid ${e=>e.theme.color.border};
  border-radius: ${e=>e.theme.radius.md};
  background: ${e=>e.theme.color.surface};
  box-shadow: ${e=>e.theme.shadow.sm};
  color: ${e=>e.theme.color.text};
  font-size: ${e=>e.theme.type.scale.sm.size};
  line-height: ${e=>e.theme.type.scale.sm.lineHeight};
  text-align: left;

  &:focus {
    outline: none;
  }
`,D7=K.h4`
  margin: 0 0 ${e=>e.theme.space.xs};
  font-family: ${e=>e.theme.font.display};
  font-size: ${e=>e.theme.type.scale.sm.size};
`,O7=K.dl`
  display: grid;
  grid-template-columns: 1fr auto;
  gap: 2px ${e=>e.theme.space.sm};
  margin: 0;

  dt {
    color: ${e=>e.theme.color.textMuted};
  }

  dd {
    margin: 0;
    text-align: right;
    font-variant-numeric: tabular-nums;
    font-weight: 600;
  }
`,k7=K.p`
  margin: ${e=>e.theme.space.xs} 0 0;
  color: ${e=>e.theme.color.textMuted};
`,A7=8,j7=6,M7=({anchorRef:e,id:t,onClose:n,title:r,rows:i,note:a,children:o})=>{let s=k0(),c=(0,W.useRef)(null),[l,u]=(0,W.useState)(null);return(0,W.useLayoutEffect)(()=>{let t=e.current?.getBoundingClientRect();if(!t)return;let n=c.current?.offsetHeight??0,r=c.current?.offsetWidth??0,i=window.innerHeight-A7-n,a=t.bottom+j7,o=t.top-j7-n,s=a<=i||o<A7?Math.max(A7,Math.min(a,i)):o,l=document.body.clientWidth||window.innerWidth,d=l-t.right,f=Math.max(A7,l-r-A7),p=Math.max(A7,Math.min(d,f));u(e=>e?.top===s&&e?.right===p?e:{top:s,right:p})}),(0,W.useLayoutEffect)(()=>{let t=c.current,n=e.current;return t?.focus({preventScroll:!0}),()=>{t?.contains(document.activeElement)&&n?.focus({preventScroll:!0})}},[e]),(0,W.useEffect)(()=>{let t=()=>!!c.current?.closest(`[inert]`),r=e=>c.current?.contains(e),i=i=>{t()||r(i.target)||e.current?.contains(i.target)||n()},a=e=>{!t()&&!r(e.target)&&n()},o=e=>{!t()&&e.key===`Escape`&&n()};document.addEventListener(`pointerdown`,i,!0),document.addEventListener(`wheel`,a,{capture:!0,passive:!0}),document.addEventListener(`touchmove`,a,{capture:!0,passive:!0}),document.addEventListener(`scroll`,a,!0),document.addEventListener(`keydown`,o);let s=()=>{t()||n()};return window.addEventListener(`resize`,s),()=>{document.removeEventListener(`pointerdown`,i,!0),document.removeEventListener(`wheel`,a,{capture:!0}),document.removeEventListener(`touchmove`,a,{capture:!0}),document.removeEventListener(`scroll`,a,!0),document.removeEventListener(`keydown`,o),window.removeEventListener(`resize`,s)}},[e,n]),(0,D0.createPortal)((0,J.jsxs)(E7,{ref:c,id:t,role:`dialog`,"aria-label":r,tabIndex:-1,style:l??{top:0,right:A7,opacity:0},onClick:e=>e.stopPropagation(),children:[(0,J.jsx)(D7,{children:r}),o??(0,J.jsx)(O7,{children:i.map(({label:e,value:t})=>(0,J.jsxs)(`div`,{style:{display:`contents`},children:[(0,J.jsx)(`dt`,{children:e}),(0,J.jsx)(`dd`,{children:t})]},e))}),a&&(0,J.jsx)(k7,{children:a})]}),s)},N7=K.header`
  align-items: center;
  color: ${e=>e.theme.color.text};
  display: flex;
  flex-direction: column;
  gap: 0.2rem;
  text-align: center;
  width: 100%;
`,P7=Ui`
  color: ${e=>e.theme.game.heading};
  letter-spacing: 0.08em;
  text-shadow: 0 2px 0 ${e=>e.theme.game.depth}, 0 0 14px color-mix(in srgb, ${e=>e.theme.game.glow} 55%, transparent);
  text-transform: uppercase;

  &::after {
    background: linear-gradient(90deg, transparent, ${e=>e.theme.game.frame}, ${e=>e.theme.game.glow}, ${e=>e.theme.game.frame}, transparent);
    border-radius: 2px;
    content: '';
    display: block;
    height: 3px;
    margin: 0.35rem auto 0.15rem;
    width: min(14rem, 70%);
  }
`,F7=K.h1`
  font-family: ${e=>e.theme.font.display};
  font-size: 1.5rem;
  font-weight: 700;
  line-height: 1.2;
  margin: 0;
  min-width: 0;
  overflow-wrap: anywhere;
  ${P7}
`,I7=K.div`
  align-items: center;
  display: grid;
  /* With both a neighbor and "?" on the right, the sides flex so a phone-width title stays on one line. */
  grid-template-columns: ${e=>e.$wide?`minmax(36px, 1fr) auto minmax(68px, 1fr)`:`44px minmax(0, 1fr) 44px`};
  width: 100%;

  > h1 { grid-column: 2; grid-row: 1; }
  ${e=>e.$wide&&`> button, > div > button { width: 36px; }`}
`,L7=K.button`
  appearance: none;
  position: relative;
  background: transparent;
  border: 0;
  border-radius: 0.7rem;
  color: inherit;
  cursor: pointer;
  display: flex;
  align-items: center;
  justify-content: center;
  gap: 6px;
  font: inherit;
  grid-column: ${e=>e.$previous?1:3};
  grid-row: 1;
  height: 44px;
  padding: 0;
  width: 44px;

  [data-page-neighbor-icon] { opacity: 0.75; }
  &:hover [data-page-neighbor-icon], &:focus-visible [data-page-neighbor-icon] { opacity: 1; }
  [data-swipe-icon-hidden] { visibility: hidden; }
  &:focus-visible { outline: 2px solid ${e=>e.theme.color.accent}; outline-offset: -2px; }
`,R7=K.span`
  border: solid currentColor;
  border-width: 0 1.5px 1.5px 0;
  flex: 0 0 6px;
  height: 6px;
  opacity: 0.55;
  transform: rotate(${e=>e.$previous?`135deg`:`-45deg`});
`,z7=K.span`
  font-size: 0.82em;
  margin-inline-end: 0.36em;
  vertical-align: 0.04em;
  &[data-swipe-icon-hidden] { visibility: hidden; }
`,B7=K.span`
  display: inline-block;
  position: relative;
  & > [data-nav-attention] { right: .1em; top: -.15em; }
`,V7=K(T7)`
  &[data-swipe-attention-hidden] { visibility: hidden; }
`,H7=({signal:e})=>{let t=_n();return e?.level?(0,J.jsx)(V7,{$header:!0,$dark:t.mode===`dark`,$emphasis:e.level,$weight:e.weight,"data-nav-attention":!0,"aria-hidden":`true`}):null},U7=K.button`
  appearance: none;
  background: transparent;
  border: 0;
  border-radius: 0.25rem;
  color: inherit;
  cursor: pointer;
  font: inherit;
  padding: 0;
  &:focus-visible { outline: 2px solid currentColor; }
`,W7=K.p`
  color: ${e=>e.theme.color.textMuted};
  font-size: 0.9rem;
  margin: 0;
`,G7=(0,W.createContext)(!1),K7=(0,W.createContext)(void 0),q7=(0,W.createContext)(null),J7=({page:e,previous:t=!1,onNavigate:n,attention:r})=>{if(!e?.icon)return null;let i=e.title??e.label;return(0,J.jsxs)(L7,{$previous:t,"aria-label":`${t?`Previous`:`Next`} screen: ${i}`,"data-page-neighbor":t?`previous`:`next`,"aria-description":r?.level?`Action available on a screen to the ${t?`left`:`right`}`:void 0,onClick:n?e=>n(t?-1:1,e.detail===0?e.currentTarget:null):void 0,title:i,type:`button`,children:[t&&(0,J.jsx)(R7,{$previous:!0,"aria-hidden":`true`,"data-page-neighbor-chevron":``}),(0,J.jsx)(`span`,{"aria-hidden":`true`,"data-page-neighbor-icon":``,children:e.icon}),(0,J.jsx)(H7,{signal:r}),!t&&(0,J.jsx)(R7,{"aria-hidden":`true`,"data-page-neighbor-chevron":``})]})},Y7=K.button`
  appearance: none;
  background: transparent;
  border: 0;
  border-radius: 50%;
  color: ${e=>e.theme.color.textMuted};
  cursor: pointer;
  display: flex;
  align-items: center;
  justify-content: center;
  flex: 0 0 32px;
  font: inherit;
  height: 44px;
  padding: 0;
  width: 32px;

  > span {
    border: 1.5px solid currentColor;
    border-radius: 50%;
    display: grid;
    place-items: center;
    width: 1.5rem;
    height: 1.5rem;
    font-size: 0.9rem;
    font-weight: 700;
    line-height: 1;
  }
  &:hover, &[aria-expanded='true'] { color: ${e=>e.theme.color.text}; }
  &:focus-visible { outline: 2px solid ${e=>e.theme.color.accent}; outline-offset: -2px; }
`,X7=K.div`
  display: flex;
  align-items: center;
  justify-content: flex-end;
  grid-column: 3;
  grid-row: 1;
`,Z7=K.div`
  display: flex;
  justify-content: flex-end;
  width: 100%;
`,Q7=K.dl`
  display: grid;
  grid-template-columns: auto minmax(0, 1fr);
  gap: 0.4rem 0.7rem;
  margin: 0;

  dt { font-weight: 700; }
  dd { margin: 0; color: ${e=>e.theme.color.textMuted}; }
`,$7=({items:e})=>{let[t,n]=(0,W.useState)(!1),r=(0,W.useRef)(null),i=(0,W.useId)(),a=(0,W.useCallback)(()=>n(!1),[]);return(0,J.jsxs)(J.Fragment,{children:[(0,J.jsx)(Y7,{ref:r,type:`button`,"aria-label":`How it works`,title:`How it works`,"aria-haspopup":`dialog`,"aria-expanded":t,"aria-controls":t?i:void 0,onClick:()=>n(e=>!e),children:(0,J.jsx)(`span`,{"aria-hidden":`true`,children:`?`})}),t&&(0,J.jsx)(M7,{anchorRef:r,id:i,onClose:a,title:`How it works`,children:(0,J.jsx)(Q7,{children:e.map(([e,t])=>[(0,J.jsx)(`dt`,{children:e},`${e}-term`),(0,J.jsx)(`dd`,{children:t},`${e}-text`)])})})]})},e9=({title:e,icon:t,hidden:n=!1,children:r,iconAction:i,help:a})=>{let o=(0,W.useContext)(G7),s=(0,W.useContext)(K7),c=(0,W.useContext)(q7),l=(0,W.useRef)(null),u=c?.focusSource,d=c?.clearFocus;(0,W.useLayoutEffect)(()=>{u&&l.current&&((document.activeElement===document.body||document.activeElement===u)&&l.current.focus({preventScroll:!0}),d?.())},[u,d]);let f=t??s;if(o)return(0,J.jsxs)(J.Fragment,{children:[(0,J.jsx)(ua,{as:`h2`,children:e}),r&&(0,J.jsx)(N7,{children:r})]});if(n&&!s){let t=(0,J.jsx)(ua,{as:`h1`,children:e});return a?(0,J.jsxs)(Z7,{children:[t,(0,J.jsx)($7,{items:a})]}):t}let p=f&&(0,J.jsxs)(B7,{"aria-hidden":`true`,"data-page-title-glyph":``,children:[(0,J.jsx)(z7,{"data-page-title-icon":``,children:f}),(0,J.jsx)(H7,{signal:c?.currentAttention})]}),m=(0,J.jsxs)(F7,{ref:l,"aria-description":c?.currentAttention?.level?`Action available on this screen`:void 0,"aria-label":i?e:void 0,tabIndex:c?-1:void 0,children:[p&&(i?(0,J.jsx)(U7,{type:`button`,"aria-label":i.label,onClick:i.activate,children:p}):p),e]}),h=!!(c?.previous?.icon||c?.next?.icon);return(0,J.jsxs)(N7,{children:[h||a?(0,J.jsxs)(I7,{$wide:!!(a&&h),children:[h&&(0,J.jsx)(J7,{page:c.previous,previous:!0,onNavigate:c.onNavigate,attention:c.previousAttention}),m,a?(0,J.jsxs)(X7,{children:[h&&(0,J.jsx)(J7,{page:c.next,onNavigate:c.onNavigate,attention:c.nextAttention}),(0,J.jsx)($7,{items:a})]}):(0,J.jsx)(J7,{page:c.next,onNavigate:c.onNavigate,attention:c.nextAttention})]}):m,r]})},t9=`1.5rem`,n9=K.div`
  box-sizing: border-box;
  display: flex;
  gap: 0.5rem;
  margin: -4px;
  padding: 4px;
  overflow-x: auto;
  overscroll-behavior-x: contain;
  position: relative;
  scroll-snap-type: x proximity;
  scrollbar-width: none;
  width: calc(100% + 8px);
  ${({$fadeStart:e,$fadeEnd:t})=>{if(!e&&!t)return null;let n=`linear-gradient(to right, ${e?`transparent, #000 ${t9}`:`#000`}, ${t?`#000 calc(100% - ${t9}), transparent`:`#000`})`;return G`
    mask-image: ${n};
    -webkit-mask-image: ${n};
  `}}

  &::-webkit-scrollbar {
    display: none;
  }
`,r9=K(aa)`
  flex: 1 0 auto;
  font-size: 0.95rem;
  gap: 0.4rem;
  padding-inline: 0.9rem;
  position: relative;
  scroll-snap-align: center;
  white-space: nowrap;
`,i9=()=>typeof window<`u`&&window.matchMedia?.(`(prefers-reduced-motion: reduce)`).matches,a9=({label:e,tabs:t,value:n,onChange:r,panelId:i})=>{let a=(0,W.useRef)([]),o=(0,W.useRef)(null),[s,c]=(0,W.useState)({start:!1,end:!1}),l=t.findIndex(e=>e.id===n);(0,W.useLayoutEffect)(()=>{let e=o.current;if(!e)return;let t=()=>{let t=e.scrollWidth-e.clientWidth,n=t>1&&e.scrollLeft>1,r=t>1&&e.scrollLeft<t-1;c(e=>e.start===n&&e.end===r?e:{start:n,end:r})};t(),e.addEventListener(`scroll`,t,{passive:!0});let n=typeof ResizeObserver>`u`?null:new ResizeObserver(t);n?.observe(e);for(let e of a.current)e&&n?.observe(e);return()=>{e.removeEventListener(`scroll`,t),n?.disconnect()}},[t.length]);let u=(0,W.useRef)(!1);(0,W.useLayoutEffect)(()=>{let e=o.current,t=a.current[l];if(!e||!t||e.scrollWidth<=e.clientWidth)return;let n=t.offsetLeft-(e.clientWidth-t.offsetWidth)/2,r=u.current&&!i9()?`smooth`:`auto`;u.current=!0,typeof e.scrollTo==`function`?e.scrollTo({left:n,behavior:r}):e.scrollLeft=n},[l,t.length]);let d=(e,n)=>{let i=t.length-1,o={ArrowLeft:n===0?i:n-1,ArrowRight:n===i?0:n+1,Home:0,End:i}[e.key];Number.isInteger(o)&&(e.preventDefault(),a.current[o]?.focus(),r(t[o].id))};return(0,J.jsx)(n9,{ref:o,$fadeEnd:s.end,$fadeStart:s.start,role:`tablist`,"aria-label":e,children:t.map((e,t)=>{let o=e.id===n;return(0,J.jsxs)(r9,{ref:e=>{a.current[t]=e},"aria-controls":i,"aria-describedby":e.describedBy,"aria-label":e.ariaLabel,"aria-selected":o,id:e.tabId,onClick:()=>r(e.id),onKeyDown:e=>d(e,t),role:`tab`,tabIndex:o?0:-1,title:e.title,type:`button`,variant:o?`plain`:`neutral`,children:[e.icon&&(0,J.jsx)(`span`,{"aria-hidden":`true`,children:e.icon}),e.label,e.adornment]},e.id)})})},o9=K.div`
  display: flex;
  flex-direction: column;
  gap: 0.85rem;
  margin-inline: auto;
  padding-top: var(--tens-phone-page-top, calc(1.25rem + env(safe-area-inset-top)));
  width: min(880px, calc(100% - 2rem));
`,s9=K.div`
  ${e=>e.$grouped&&G`
    /* The shared title already owns the top safe-area inset. Custom page
       wrappers can consume the same content gap without adding it again. */
    --tens-grouped-page-gap: ${e.$compact?`0.65rem`:`0.85rem`};
    /* The Dark web's dotted frame adds a border to the already centered
       title row. Count that frame in the compact content gap, not after it. */
    ${e.$compact&&`--tens-grouped-dark-page-gap: .25rem;`}
    /* A page inside a SidePanelLayout keeps its <main> two wrappers down. */
    > main,
    > [data-side-panel] > [data-side-panel-main] > main { padding-top: var(--tens-grouped-page-gap); }
  `}
`,c9=[{id:`achievements`,icon:`⭐`,label:`Achievements`},{id:`milestones`,icon:`🚩`,label:`Milestones`},{id:`darkweb`,icon:`🧅`,label:`Dark web`}],l9=e=>c9.filter(t=>t.id!==`darkweb`||e),u9=e=>c9.some(t=>t.id===e),d9=({group:e,currentPage:t,onNavigate:n,wideProgress:r,showDarkWeb:i,titleIconAction:a,titleOverride:o,help:s,children:c})=>{let l=(0,W.useId)(),u=(0,W.useContext)(q7),d=`${l}-panel`,f=r&&rr.enabled,p=e?.pages.length>1,m=p||f,h=e?.pages.find(e=>e.id===t),g=o??h?.title??h?.label??`Progress`,_=f?l9(i).map(e=>({...e,tabId:`${l}-${e.id}`,ariaLabel:`open ${e.id}`})):[],v=h?.icon??(u?_.find(e=>e.id===t)?.icon:void 0);return(0,J.jsxs)(J.Fragment,{children:[m&&(0,J.jsxs)(o9,{children:[(0,J.jsx)(e9,{icon:v,iconAction:a,title:g,help:s}),f&&(0,J.jsx)(a9,{label:`progress views`,onChange:n,panelId:d,tabs:_,value:t})]}),(0,J.jsx)(s9,{$compact:p,$grouped:m,role:f?`tabpanel`:void 0,id:f?d:void 0,"aria-labelledby":f?`${l}-${t}`:void 0,tabIndex:f?0:void 0,children:(0,J.jsx)(G7.Provider,{value:m,children:(0,J.jsx)(K7.Provider,{value:h?.icon,children:c})})})]})},f9={page:`#241539`,surface:`#201631`,surfaceRaised:`#2d1e46`,surfaceSunken:`#32224e`,border:`#50386e`,borderStrong:`#715391`,text:`#ece8ff`,textMuted:`#c3b4dd`,textFaint:`#a99ac4`,accent:`#c9aaff`,warn:`#c9aaff`,good:`#7ee0a3`},p9=`linear-gradient(145deg, #372052 0, ${f9.page} 28rem)`,m9=e=>({...e,game:null,color:{...e.color,...f9}}),h9=e=>({...m9(e),font:{...e.font,display:e.font.mono,body:e.font.mono}}),g9=({frame:e,heading:t,pattern:n=`grid`})=>{let r=`color-mix(in srgb, ${e} 7%, transparent)`;if(n===`none`)return``;if(n===`scanlines`)return`repeating-linear-gradient(transparent 0 2px, color-mix(in srgb, ${e} 9%, transparent) 2px 3px) fixed,`;if(n===`dots`)return`radial-gradient(circle, color-mix(in srgb, ${e} 16%, transparent) 1px, transparent 1.5px) 0 0 / 24px 24px fixed,`;if(n===`stripes`)return`repeating-linear-gradient(135deg, color-mix(in srgb, ${e} 8%, transparent) 0 12px, transparent 12px 24px) fixed,`;if(n===`bubbles`){let t=`color-mix(in srgb, ${e} 18%, transparent)`;return`radial-gradient(circle, transparent 5px, ${t} 5.5px 6.5px, transparent 7px) 0 0 / 56px 56px fixed,
        radial-gradient(circle, transparent 2.5px, ${t} 3px 3.8px, transparent 4.3px) 28px 30px / 56px 56px fixed,`}if(n===`chips`){let e=`color-mix(in srgb, ${t} 16%, transparent)`;return`radial-gradient(3px 2px, ${e} 90%, transparent) 0 0 / 40px 40px fixed,
        radial-gradient(2px 3px, ${e} 90%, transparent) 20px 26px / 40px 40px fixed,`}return`linear-gradient(transparent 31px, ${r} 32px) 0 0 / 100% 32px fixed,
        linear-gradient(90deg, transparent 31px, ${r} 32px) 0 0 / 32px 100% fixed,`},_9=kn`
  * {
    box-sizing: border-box;
  }

  body {
    /* iPhone titles leave 6px of breathing room below the full system inset. */
    ${e=>e.$iPhone&&`--tens-phone-page-top: calc(env(safe-area-inset-top, 0px) + .375rem);`}
    margin: 0;
    font-family: ${e=>e.theme.font.body};
    font-variant-numeric: ${e=>e.theme.type.numeric};
    -webkit-font-smoothing: antialiased;
    -moz-osx-font-smoothing: grayscale;
    background: ${e=>e.$darkWeb?f9.page:e.theme.color.page};
    color: ${e=>e.theme.color.text};
  }

  ${e=>!e.$darkWeb&&e.theme.game&&`
    body {
      background:
        radial-gradient(120% 60% at 50% 0%, ${e.theme.game.backdrop[0]} 0%, transparent 70%) fixed,
        ${g9(e.theme.game)}
        ${e.theme.game.backdrop[1]};
    }
  `}

  ${e=>e.$foldSingle&&`
    html { background: ${e.$darkWeb?f9.page:e.theme.color.page}; }
    body {
      /*
       * The physical left panel is the one with navigation. Give the shell
       * and body portals the same containing block so fixed HUD and overlays
       * stay on that panel, even with compact/bottom navigation.
       */
      --tens-fixed-width: var(--tens-primary-segment-width);
      width: var(--tens-fixed-width);
      height: 100dvh;
      overflow: hidden;
      contain: layout paint;
    }

  `}

  ${e=>e.$maskedHinge&&`
    body { --tens-primary-segment-width: env(viewport-segment-right 0 0, 100vw); }

    /* Keep the full input-blocking scrim; shift only its content area. The
       percentage uses the fixed containing block, already segment-width in
       the unpaired layout. Anchored, non-modal dialog popovers never opt in. */
    body :is([data-modal-viewport], [data-toast-viewport]) {
      padding-right: calc(var(--tens-modal-inline-padding, 1rem) + max(0px, calc(100% - var(--tens-primary-segment-width))));
    }

    body [data-notice-center] {
      inset-inline: auto;
      left: min(50%, calc(var(--tens-primary-segment-width) / 2));
      max-width: calc(var(--tens-primary-segment-width) - 2rem);
    }

    /* Keep viewport-centered top-layer dialogs on the primary side even when both panes remain visible. */
    body dialog:modal {
      right: calc(100vw - var(--tens-primary-segment-width));
      max-width: calc(var(--tens-primary-segment-width) - 2rem);
      margin-left: auto;
      margin-right: auto;
    }
  `}

  button,
  input,
  textarea,
  select {
    font: inherit;
  }
`,v9=({width:e,height:t})=>!(t>=X2.minHeight)||!(e>=X2.medium)?`compact`:e<X2.expanded?`medium`:e<X2.wide?`expanded`:`wide`;X2.medium,X2.expanded,X2.wide;var y9={layoutClass:`compact`,width:0,height:0},b9=()=>{if(typeof window>`u`)return null;let e=window.visualViewport,t=Math.round(window.innerWidth||e?.width||0),n=Math.round(window.innerHeight||e?.height||0);return t>0&&n>0?{width:t,height:n}:null},x9=()=>{let e=b9();return e?{...e,layoutClass:v9(e)}:y9},S9=()=>{let[e,t]=(0,W.useState)(x9);return(0,W.useEffect)(()=>{if(typeof window>`u`)return;let e=null,n=window.requestAnimationFrame??(e=>setTimeout(e,16)),r=window.cancelAnimationFrame??clearTimeout,i=()=>{e=null;let n=x9();t(e=>e.width===n.width&&e.height===n.height&&e.layoutClass===n.layoutClass?e:n)},a=()=>{e===null&&(e=n(i))};window.addEventListener(`resize`,a),window.addEventListener(`orientationchange`,a);let o=window.visualViewport;return o?.addEventListener(`resize`,a),a(),()=>{window.removeEventListener(`resize`,a),window.removeEventListener(`orientationchange`,a),o?.removeEventListener(`resize`,a),e!==null&&r(e)}},[]),e};(0,W.createContext)(y9);var C9=()=>typeof window>`u`||typeof window.matchMedia!=`function`?s4:window.matchMedia(`(prefers-color-scheme: light)`).matches?`light`:`dark`,w9=e=>e===`light`||e===`dark`?e:C9(),T9=({mode:e=s4,themeStyle:t=i4,children:n})=>(0,J.jsx)(vn,{theme:u4[`${t}:${e}`]??l4[e]??l4.dark,children:n}),E9=`dialog, [role="dialog"], [role="alertdialog"]`,D9=`dialog[open], [role="dialog"][aria-modal="true"], [role="alertdialog"]`,O9=({enabled:e,width:t,viewport:n})=>!!e&&n.width>n.height&&t>=832,k9=(0,W.createContext)(null),A9=(e,t)=>{let[n,r]=(0,W.useState)(0);return(0,W.useLayoutEffect)(()=>{let n=e.current?.parentElement;if(!t||!n){r(0);return}let i=()=>r(Math.round(n.getBoundingClientRect().width));if(i(),typeof ResizeObserver!=`function`)return;let a=new ResizeObserver(i);return a.observe(n),()=>a.disconnect()},[e,t]),n},j9=(e,t)=>{let[n,r]=(0,W.useState)(0);return(0,W.useLayoutEffect)(()=>{let n=e.current?.parentElement;for(;n&&n!==document.body&&!/(auto|scroll)/.test(getComputedStyle(n).overflowY);)n=n.parentElement;if(!t||!n||n===document.body){r(0);return}let i=()=>r(n.clientHeight);if(i(),typeof ResizeObserver!=`function`)return;let a=new ResizeObserver(i);return a.observe(n),()=>a.disconnect()},[e,t]),n},M9=K.div`
  ${e=>!e.$wide&&G`display: contents;`}
  ${e=>e.$wide&&G`
    display: grid;
    grid-template-columns: minmax(18rem, ${e.$mainWidth}) minmax(0, 40rem);
    justify-content: center;
    align-items: start;
    column-gap: 1.5rem;
    padding-inline: 1.5rem;

    > [data-side-panel-main] > * {
      width: 100%;
    }
  `}
`,N9=K.div`
  grid-column: 1 / -1;
  display: grid;
  /* Same columns as the page and the panel below, so a pair lines up over them. */
  grid-template-columns: repeat(2, minmax(0, 1fr));
  grid-template-columns: subgrid;
  align-items: start;
  row-gap: 0.8rem;
  /* The Frame's gap: subgrid inherits it, the fallback columns need it. */
  column-gap: 1.5rem;
  padding-top: var(--tens-grouped-page-gap, var(--tens-phone-page-top, calc(1.25rem + env(safe-area-inset-top))));

  &:empty {
    display: none;
  }

  > * > * {
    grid-column: 1 / -1;
    min-width: 0;
  }

  > * > [data-side-panel-top-pair] {
    grid-column: auto;
  }

  /* The row above already clears the top of the screen. (The sticky panel keeps its own inset.) */
  &:not(:empty) ~ [data-side-panel-main] > * {
    padding-top: 0.8rem;
  }
`,P9=K.div`
  ${e=>!e.$wide&&G`display: contents;`}
`,F9=K.aside`
  position: sticky;
  top: 0;
  max-height: 100dvh;
  overflow: auto;
  overscroll-behavior: contain;
  padding: var(--tens-phone-page-top, calc(1.25rem + env(safe-area-inset-top))) 0 calc(1.25rem + env(safe-area-inset-bottom));
`,I9=K.div`
  background: ${e=>e.theme.color.surface};
  border: 1px solid ${e=>e.theme.color.border};
  border-radius: ${e=>e.theme.radius.lg};
  overflow: hidden;
`,L9=K.div`
  align-items: center;
  border-bottom: 1px solid ${e=>e.theme.color.border};
  display: flex;
  gap: 0.5rem;
  min-height: 2.75rem;
  padding: 0.35rem 0.4rem 0.35rem 0.85rem;

  h2 {
    flex: 1;
    font-size: 1rem;
    font-weight: 600;
    margin: 0;
    min-width: 0;
    outline: none;
    overflow: hidden;
    text-overflow: ellipsis;
    white-space: nowrap;
  }
`,R9=K.p`
  color: ${e=>e.theme.color.textMuted};
  margin: 0;
  padding: 1.25rem 0.85rem;
  text-align: center;
`,z9=({enabled:e,label:t,placeholder:n,closable:r=!0,defaultId:i=null,preferDefault:a=!1,requestedId:o=null,mainWidth:s=`27rem`,bare:c=!1,children:l})=>{let u=(0,W.useRef)(null),d=S9(),f=O9({enabled:e,width:A9(u,e),viewport:d}),p=j9(u,f),m=(0,W.useId)(),h=(0,W.useId)(),[g,_]=(0,W.useState)(null),[v,y]=(0,W.useState)(null),[b,x]=(0,W.useState)(null),[S,C]=(0,W.useState)(!1),w=(0,W.useRef)([]),[T,E]=(0,W.useState)(0),D=(0,W.useRef)([]),O=(0,W.useRef)(null),k=(0,W.useRef)(null),A=(0,W.useRef)(null),j=(0,W.useRef)(!1),M=(0,W.useCallback)((e,t)=>{let n=w.current.find(t=>t.id===e);return n?Object.assign(n,t):(w.current=[...w.current,{id:e,...t}],E(e=>e+1)),()=>{w.current=w.current.filter(t=>t.id!==e),D.current=D.current.filter(t=>t!==e),E(e=>e+1)}},[]),N=(0,W.useCallback)((e,t)=>{D.current=D.current.filter(t=>t!==e),t&&D.current.push(e)},[]),P=()=>{let e=w.current.map(e=>e.id);return(e.includes(i)?i:e[0])??null},[F,ee]=(0,W.useState)(f);if(f!==F&&(ee(f),f)){let e=w.current.map(e=>e.id),t=a&&e.includes(i)?i:[...D.current].reverse().find(t=>e.includes(t));O.current=null,x(t??P()),C(!1)}(0,W.useLayoutEffect)(()=>{if(!f)return;let e=w.current.map(e=>e.id),t=P();b!=null&&e.includes(b)||b==null&&S&&r||t!==b&&(O.current=null,x(t))},[f,b,S,r,i,T]),(0,W.useEffect)(()=>{j.current&&(j.current=!1,k.current?.focus({preventScroll:!0}))},[b]);let I=(0,W.useCallback)((e,t)=>{if(e==null){if(!r)return;x(null),C(!0)}else O.current=t??null,j.current=!!t,x(e),C(!1)},[r]);(0,W.useLayoutEffect)(()=>{f&&o&&w.current.some(e=>e.id===o)&&I(o)},[f,o,I]);let L=(0,W.useCallback)(()=>{let e=[...u.current?.querySelectorAll(`[aria-expanded="true"]`)??[]].find(e=>e.getAttribute(`aria-controls`)===m),t=O.current?.isConnected?O.current:e;I(null),t?.focus({preventScroll:!0})},[I,m]),R=f&&r&&b!=null;(0,W.useEffect)(()=>{let e=A.current;if(!e||!R)return;let t=e=>{e.key!==`Escape`||e.defaultPrevented||e.target?.closest?.(E9)||document.querySelector(D9)||(e.preventDefault(),L())};return e.addEventListener(`keydown`,t),()=>e.removeEventListener(`keydown`,t)},[R,L]);let z=!!e,te=(0,W.useMemo)(()=>({enabled:z,wide:f,selectedId:b,select:I,register:M,noteOpen:N,panelNode:g,topNode:v,panelId:m,closable:r}),[z,f,b,I,M,N,g,v,m,r]),ne=w.current.find(e=>e.id===b);return(0,J.jsx)(k9.Provider,{value:te,children:(0,J.jsxs)(M9,{$mainWidth:s,$wide:f,"data-side-panel":e?f?`wide`:`inline`:`off`,ref:u,children:[f&&(0,J.jsx)(N9,{"data-side-panel-top":!0,ref:y}),(0,J.jsx)(P9,{$wide:f,"data-side-panel-main":!0,children:l}),f&&(0,J.jsx)(F9,{"aria-labelledby":h,"data-no-view-swipe":!0,id:m,ref:A,style:p>0?{maxHeight:p}:void 0,children:(0,J.jsxs)(I9,{style:c?{display:`contents`}:void 0,children:[(0,J.jsxs)(L9,{style:c?{position:`absolute`,clipPath:`inset(50%)`,width:1,height:1,minHeight:0,padding:0,overflow:`hidden`}:void 0,children:[(0,J.jsx)(`h2`,{id:h,ref:k,tabIndex:-1,children:ne?.title??t}),r&&ne&&(0,J.jsx)(aa,{"aria-label":`Close ${ne.title}`,onClick:L,type:`button`,variant:`ghost`,children:`×`})]}),!ne&&n&&(0,J.jsx)(R9,{children:n}),(0,J.jsx)(`div`,{"aria-label":t,ref:_,role:`group`})]})})]})})},B9=({show:e=!0,children:t})=>{let n=(0,W.useContext)(k9),r=(0,W.useRef)(null),[i]=(0,W.useState)(()=>{if(typeof document>`u`)return null;let e=document.createElement(`div`);return e.style.display=`contents`,e}),a=(0,W.useCallback)(e=>{r.current=e,e&&i&&!i.parentNode&&e.appendChild(i)},[i]);return(0,W.useEffect)(()=>()=>i?.remove(),[i]),(0,W.useLayoutEffect)(()=>{let t=n?.wide&&e&&n.topNode?n.topNode:r.current;if(!i||!t||i.parentNode===t)return;let a=i.contains(document.activeElement)?document.activeElement:null;t.appendChild(i),a&&document.activeElement!==a&&a.focus({preventScroll:!0})}),(0,J.jsxs)(J.Fragment,{children:[(0,J.jsx)(`div`,{"data-side-panel-top-slot":!0,ref:a,style:{display:`contents`}}),i&&(0,D0.createPortal)(t,i)]})},V9=()=>!!(0,W.useContext)(k9)?.wide,H9=()=>!!(0,W.useContext)(k9)?.enabled,U9=(e,{title:t,defaultOpen:n=!1,open:r,onOpenChange:i}={})=>{let a=(0,W.useContext)(k9),o=r!==void 0,[s,c]=(0,W.useState)(n),[l,u]=(0,W.useState)(null),d=l??(o?!!r:s),f=!!a?.wide,p=f&&a.selectedId===e,m=(0,W.useRef)(i);m.current=i;let h=(0,W.useRef)(!1);(0,W.useLayoutEffect)(()=>a?.register(e,{title:t}),[a?.register,e,t]),(0,W.useLayoutEffect)(()=>{a?.noteOpen(e,d)},[a?.noteOpen,e,d]);let[g,_]=(0,W.useState)(f);if(f!==g&&(_(f),!f)){let t=!!a&&a.selectedId===e;o?u(t):c(t)}(0,W.useEffect)(()=>{l!=null&&(l===!!r?u(null):m.current?.(l,{byPlayer:!1}))},[l,r]);let v=(0,W.useRef)(!1);(0,W.useLayoutEffect)(()=>{let t=r&&!v.current;v.current=r;let n=h.current;h.current=!1,o&&f&&(t&&!p?a.select(e):!!r!==p&&(v.current=p,m.current?.(p,{byPlayer:n})))});let[y]=(0,W.useState)(()=>{if(typeof document>`u`)return null;let e=document.createElement(`div`);return e.style.display=`contents`,e}),b=(0,W.useRef)(null),x=f?p:d,S=(0,W.useRef)(null);S.current=y?.contains(document.activeElement)?document.activeElement:null,(0,W.useEffect)(()=>()=>y?.remove(),[y]),(0,W.useLayoutEffect)(()=>{let e=f?a?.panelNode:b.current;if(!x||!y||!e||y.parentNode===e)return;let t=S.current;e.appendChild(y),t?.isConnected&&document.activeElement!==t&&t.focus({preventScroll:!0})});let C=t=>{h.current=!0,f?p?a.closable?a.select(null):(h.current=!1,o&&m.current?.(!0,{byPlayer:!0})):a.select(e,t?.currentTarget):o?m.current?.(!d,{byPlayer:!0}):c(e=>!e)};return{open:x,wide:f,toggle:C,show:e=>{x||C(e)},render:e=>(0,J.jsxs)(J.Fragment,{children:[(0,J.jsx)(`div`,{ref:b,style:{display:`contents`}}),x&&y&&(0,D0.createPortal)(e,y)]}),controls:f?a.panelId:void 0}},W9=({id:e,title:t,defaultOpen:n,open:r,onOpenChange:i,children:a})=>a(U9(e,{title:t,defaultOpen:n,open:r,onOpenChange:i})),G9=K.section`
  background: ${e=>e.$raised?e.theme.color.surfaceRaised:e.theme.color.surface};
  border: 1px solid ${e=>e.theme.color.border};
  border-radius: ${e=>e.theme.radius.md};
  box-shadow: ${e=>e.theme.shadow.sm};
  color: ${e=>e.theme.color.text};
  display: flex;
  flex-direction: column;
  gap: 0.6rem;
  padding: 0.85rem 1rem;
  ${Gi}
`,K9=[],q9=e=>Array.from(e.querySelectorAll(`a[href], button, input, select, textarea, [contenteditable="true"], [tabindex]`)).filter(e=>e.tabIndex>=0&&!e.matches(`:disabled`)&&!e.closest(`[hidden], [inert]`)&&e.getClientRects().length>0&&getComputedStyle(e).visibility!==`hidden`);function J9({active:e,modalRef:t,initialFocusRef:n,onEscape:r,remountKey:i}){let a=(0,W.useRef)(r);a.current=r,(0,W.useLayoutEffect)(()=>{let r=t.current;if(!e||!r)return;let i=r.ownerDocument,o=i.defaultView,s=i.activeElement,c=o?.CSS?.supports?.(`selector(:modal)`),l=()=>{if(K9.at(-1)!==r||r.closest(`[inert]`))return!1;let e=c&&i.activeElement?.closest(`dialog:modal`);return!e||e.contains(r)},u=()=>{let e=n?.current;(e&&r.contains(e)&&!e.matches(`:disabled`)?e:q9(r)[0]??r).focus()};K9.push(r),r.closest(`[inert]`)||u();let d=e=>{l()&&!r.contains(e.target)&&u()},f=e=>{if(!l()||e.defaultPrevented)return;if(e.key===`Escape`){e.preventDefault(),e.stopPropagation(),a.current?.(e);return}if(e.key!==`Tab`)return;let t=q9(r),n=t[0],o=t.at(-1),s=i.activeElement;if(!n||!t.includes(s)||s===(e.shiftKey?n:o)){e.preventDefault();let t=e.shiftKey?o:n;t?t.focus():u()}};return i.addEventListener(`focusin`,d),o?.addEventListener(`keydown`,f,!0),()=>{let e=K9.at(-1)===r,t=K9.indexOf(r);t>=0&&K9.splice(t,1),i.removeEventListener(`focusin`,d),o?.removeEventListener(`keydown`,f,!0);let n=i.activeElement;e&&(n===i.body||r.contains(n))&&s?.isConnected&&!s.matches(`:disabled`)&&!s.closest(`[hidden], [inert]`)&&s.focus({preventScroll:!0})}},[e,n,t,i])}var Y9=`tens:confirm-cancelled`,X9=()=>window.dispatchEvent(new Event(Y9)),Z9=(e,t)=>{t&&X9(),e?.()},Q9=()=>{if(typeof window>`u`||window.confirm.tensTracked)return;let e=window.confirm.bind(window),t=t=>{let n=e(t);return n||X9(),n};t.tensTracked=!0,window.confirm=t},$9=K.div`
  align-items: center;
  background: rgba(0, 0, 0, 0.72);
  bottom: 0;
  display: flex;
  justify-content: center;
  left: 0;
  overflow-y: auto;
  overscroll-behavior: contain;
  padding: calc(1.5rem + env(safe-area-inset-top)) calc(1rem + env(safe-area-inset-right))
    calc(1.5rem + env(safe-area-inset-bottom)) calc(1rem + env(safe-area-inset-left));
  position: fixed;
  right: 0;
  top: 0;
  z-index: 950;
  ${e=>e.$prestige&&G`
    backdrop-filter: blur(6px);
    background: rgba(0, 0, 0, 0.78);
    z-index: 1000;
  `}
`,eS=K(G9)`
  align-items: stretch;
  display: flex;
  flex-direction: column;
  gap: ${e=>e.theme.space.md};
  max-height: 100%;
  max-width: 26rem;
  overflow-y: auto;
  overscroll-behavior: contain;
  text-align: center;
  width: 100%;
  ${e=>e.$compactReset&&G`
    background: ${e=>e.theme.color.surfaceRaised};
    border: 1px solid ${e=>e.theme.color.border};
    box-shadow: none;
    gap: ${e=>e.theme.space.sm};
    max-width: 22rem;
    padding: ${e=>e.theme.space.lg};
  `}
  ${e=>e.$prestige&&G`
    background: ${e=>e.theme.color.surfaceRaised};
    border: 1px solid ${e=>e.theme.color.borderStrong};
    border-top: 4px solid ${e=>e.theme.color.warn};
    border-radius: ${e=>e.theme.radius.lg};
    box-shadow: ${e=>e.theme.shadow.md};
    gap: ${e=>e.theme.space.md};
    max-width: 24rem;
    padding: ${e=>e.theme.space.xl} ${e=>e.theme.space.lg} ${e=>e.theme.space.lg};
    ${Ui`
      box-shadow: inset 0 1px 0 ${e=>e.theme.game.bevelHigh}, 0 0 0 3px color-mix(in srgb, ${e=>e.theme.color.warn} 25%, transparent), 0 12px 32px ${e=>e.theme.game.depth};
    `}
  `}
`,tS=K.header`
  display: flex;
  flex-direction: column;
  flex: 0 0 auto;
  gap: ${e=>e.theme.space.xs};
  color: ${e=>e.theme.color.textMuted};

  .icon {
    font-size: ${e=>e.theme.type.scale.hero.size};
    line-height: 1;
  }

  p { margin: 0; }
`,nS=K.h2`
  color: ${e=>e.theme.color.text};
  font-family: ${e=>e.theme.font.display};
  font-size: ${e=>e.theme.type.scale.lg.size};
  flex: 0 0 auto;
  margin: 0;
  overflow-wrap: anywhere;
  ${e=>e.$compactReset&&G`
    text-align: start;
    font-family: inherit;
  `}
  ${e=>e.$prestige&&G`
    color: ${e=>e.theme.color.warn};
    font-size: ${e=>e.theme.type.scale.xl.size};
    font-weight: 700;
    line-height: ${e=>e.theme.type.scale.xl.lineHeight};
  `}
`,rS=K.div`
  color: ${e=>e.theme.color.textMuted};
  display: flex;
  flex-direction: column;
  gap: ${e=>e.theme.space.sm};
  margin: 0;
  min-height: 0;
  overflow-wrap: anywhere;
  overflow-y: auto;
  overscroll-behavior: contain;
  text-align: left;

  &:focus-visible {
    outline: 2px solid currentColor;
    outline-offset: -2px;
  }

  p {
    margin: 0;
  }
`,iS=K.div`
  display: flex;
  flex: 0 0 auto;
  flex-wrap: wrap;
  gap: ${e=>e.theme.space.sm};
  justify-content: center;
  width: 100%;

  > button {
    flex: 1 1 8rem;
    min-width: 44px;
    min-height: 44px;
    white-space: normal;
  }

  ${e=>e.$compactReset&&G`
    > button { flex-basis: 6.5rem; }
  `}

  ${e=>e.$prestige&&G`
    flex-direction: column;
    > button { flex: 0 0 auto; width: 100%; }
  `}
`,aS=({open:e,title:t,children:n,confirmLabel:r=`Confirm`,cancelLabel:i=`Cancel`,confirmVariant:a=`prestige`,onConfirm:o,confirmDisabled:s=!1,cancelDisabled:c=!1,dismissible:l=!0,trackCancellation:u=!0,onCancel:d,ariaLabel:f,prestige:p=!1,compactReset:m=!1,titleIcon:h,subtitle:g})=>{let _=()=>{l&&!c&&Z9(d,u)},v=(0,W.useRef)(null),y=(0,W.useRef)(null),b=(0,W.useRef)(null),x=(0,W.useRef)(null),S=(0,W.useId)(),C=H9(),w=k0(),T=(0,W.useRef)(!1),E=e&&(T.current||C);if(T.current=E,(0,W.useLayoutEffect)(()=>{if(!e||!x.current)return;let t=x.current,n=()=>{t.tabIndex=t.scrollHeight>t.clientHeight?0:-1};n();let r=typeof ResizeObserver>`u`?null:new ResizeObserver(n);return r?.observe(t),()=>r?.disconnect()},[e,E]),J9({active:e,modalRef:b,initialFocusRef:l?v:y,remountKey:E,onEscape:_}),!e)return null;let D=(0,J.jsx)(aa,{type:`button`,variant:a,"aria-label":r,disabled:s,onClick:o,children:r}),O=(0,J.jsx)(aa,{ref:v,type:`button`,variant:`neutral`,"aria-label":i,disabled:c,onClick:_,children:i}),k=(0,J.jsx)($9,{ref:b,"data-modal-viewport":!0,$prestige:p,tabIndex:-1,role:`dialog`,"aria-modal":`true`,"aria-labelledby":p&&f?void 0:S,"aria-label":f??t,onClick:e=>{e.target===e.currentTarget&&_()},children:(0,J.jsxs)(eS,{$raised:!0,$prestige:p,$compactReset:m,children:[p?(0,J.jsxs)(tS,{children:[h&&(0,J.jsx)(`div`,{className:`icon`,"aria-hidden":`true`,children:h}),(0,J.jsx)(nS,{id:S,ref:y,tabIndex:-1,$prestige:!0,children:t}),g&&(0,J.jsx)(`p`,{children:g})]}):(0,J.jsx)(nS,{id:S,ref:y,tabIndex:-1,$compactReset:m,children:t}),(0,J.jsx)(rS,{ref:x,tabIndex:-1,"aria-label":l?`Confirmation details`:`Reset details`,children:n}),(0,J.jsx)(iS,{$prestige:p,$compactReset:m,children:l?p?(0,J.jsxs)(J.Fragment,{children:[D,O]}):(0,J.jsxs)(J.Fragment,{children:[O,D]}):D})]})});return E?(0,D0.createPortal)(k,w):k},oS=`tens_reset_confirmations_v1`,sS=Object.freeze(Object.fromEntries([...[`purge`,`overclock`,`restage`,`reboot`,`restart`,`reformat`,`compactPool`,`scaleOut`].map(e=>[e,10]),...q.map(({id:e,symbol:t})=>[`scaleUp:${e}`,t===`QB`?20:10])])),cS=new Map,lS=e=>{let t={},n;try{n=e??globalThis.localStorage;let r=JSON.parse(n?.getItem(`tens_reset_confirmations_v1`)??`{}`);r&&typeof r==`object`&&!Array.isArray(r)&&(t=r)}catch{}return{store:n,counts:t}},uS=(e,t,n,r)=>{let i=Object.hasOwn(e,t)?e[t]:0;return Math.max(Number.isInteger(i)&&i>=0?Math.min(i,n):0,r?0:cS.get(t)??0)};function dS(e){let t=Object.hasOwn(sS,e)?sS[e]:0;return t?t-uS(lS().counts,e,t):0}function fS(e,t,n,{deferLast:r=!1}={}){if(t||!Object.hasOwn(sS,e))return null;let i=sS[e],{store:a,counts:o}=lS(n),s=uS(o,e,i,n);if(s>=i)return null;if(r&&s===i-1)return 0;try{if(!a)throw Error(`No local storage`);a.setItem(oS,JSON.stringify({...o,[e]:s+1})),n||cS.delete(e)}catch{n||cS.set(e,s+1)}return i-s-1}var pS=K.dl`
  display: grid;
  grid-template-columns: repeat(2, minmax(0, 1fr));
  gap: 0.45rem;
  margin: 0;
  text-align: start;

  > .gain { grid-column: 1 / -1; }
  dt { font-weight: 700; }
  .symbol { margin-inline-end: 0.35em; }
  .gain dt, .keep dt { color: ${({theme:e})=>e.color.good}; }
  .lose dt { color: ${({theme:e})=>e.color.warn}; }
  dd { margin: 0.25rem 0 0; overflow-wrap: anywhere; }
  ul { display: grid; gap: 0.28rem; margin: 0; padding: 0; list-style: none; }
  .note { grid-column: 1 / -1; color: ${({theme:e})=>e.color.textMuted}; }
  > .disclosure {
    grid-column: 1 / -1;
    padding: 0;
    border: 0;
    background: none;
    text-align: center;
  }
  .disclosure dt { position: absolute; width: 1px; height: 1px; overflow: hidden; clip-path: inset(50%); }

  ${e=>!e.$prestige&&G`
    row-gap: ${e=>e.theme.space.sm};
    column-gap: ${e=>e.theme.space.md};
    font-size: ${e=>e.theme.type.scale.sm.size};

    .gain {
      display: flex;
      flex-wrap: wrap;
      align-items: baseline;
      gap: 0.2em 0.55em;
      padding: ${e=>e.theme.space.xs} 0 ${e=>e.theme.space.sm};
      border-bottom: 1px solid ${e=>e.theme.color.border};
    }
    .gain dd { margin: 0; flex: 1 1 10em; }
    dd { color: ${e=>e.theme.color.text}; }
    .note dd { color: inherit; }
  `}

  ${e=>e.$prestige&&G`
    border-top: 1px solid ${e=>e.theme.color.border};
    column-gap: ${e=>e.theme.space.sm};
    padding-top: ${e=>e.theme.space.sm};

    > div {
      padding: 0.2rem 0.45rem;
      border: 0;
      background: none;
      border-radius: 0;
    }
    dt {
      color: ${e=>e.theme.color.textMuted};
      font-size: ${e=>e.theme.type.scale.xs.size};
      letter-spacing: 0.06em;
      text-transform: uppercase;
    }
    dd { color: ${e=>e.theme.color.text}; font-size: ${e=>e.theme.type.scale.sm.size}; }
  `}
`,mS=K.button`
  grid-column: 1 / -1;
  justify-self: center;
  min-height: 44px;
  padding: 0 0.7rem;
  border: 0;
  border-radius: 0.4rem;
  background: transparent;
  color: ${e=>e.theme.color.text};
  font: inherit;
  font-size: ${e=>e.theme.type.scale.sm.size};
  text-decoration: underline;
  cursor: pointer;
`,hS=K.div`
  padding: 0.15rem 0;
  color: ${e=>e.theme.color.warn};
  font-family: ${e=>e.theme.font.display};
  font-size: ${e=>e.theme.type.scale.lg.size};
  font-variant-numeric: ${e=>e.theme.type.numeric};
  font-weight: 700;
  line-height: ${e=>e.theme.type.scale.lg.lineHeight};
  text-align: center;
  overflow-wrap: anywhere;

  ul { display: grid; gap: 0.2rem; margin: 0; padding: 0; list-style: none; }
  li + li { font-size: ${e=>e.theme.type.scale.sm.size}; line-height: 1.3; }
  .label { color: ${e=>e.theme.color.textMuted}; font-size: 0.78rem; letter-spacing: 0.06em; text-transform: uppercase; }
`,gS=Mn`
  0%, 100% { opacity: 1; }
  50% { opacity: 0.68; }
`,_S=K.div`
  color: ${({theme:e,$final:t})=>t?e.color.warn:e.color.textMuted};
  margin: 0.65rem 0 0;
  font-size: 0.8rem;
  text-align: ${e=>e.$prestige?`center`:`start`};
  p { margin: 0; }
  p + p { margin-top: 0.16rem; }
  ${e=>e.$final&&G`
    font-weight: 700;
    @media (prefers-reduced-motion: no-preference) {
      animation: ${gS} 560ms ease-in-out 1;
    }
  `}
`;function vS({items:e}){return(0,J.jsx)(`ul`,{role:`list`,"aria-label":`Gain`,children:[e].flat().map(e=>(0,J.jsx)(`li`,{children:e},e))})}function yS({label:e,symbol:t,items:n,listId:r}){return(0,J.jsxs)(`div`,{className:e.toLowerCase(),children:[(0,J.jsxs)(`dt`,{children:[(0,J.jsx)(`span`,{className:`symbol`,"aria-hidden":`true`,children:t}),(0,J.jsx)(`span`,{children:e})]}),(0,J.jsx)(`dd`,{children:(0,J.jsx)(`ul`,{id:r,role:`list`,"aria-label":e,children:n.map(e=>(0,J.jsx)(`li`,{children:e},e))})})]})}function bS({prestige:e,gain:t,keep:n,lose:r,keepExtra:i=[],loseExtra:a=[],note:o}){let[s,c]=(0,W.useState)(!1),l=(0,W.useId)(),u=`${l}-keep`,d=`${l}-lose`,f=i.length>0||a.length>0;return(0,J.jsxs)(pS,{$prestige:e,children:[!e&&(0,J.jsxs)(`div`,{className:`gain`,children:[(0,J.jsxs)(`dt`,{children:[(0,J.jsx)(`span`,{className:`symbol`,"aria-hidden":`true`,children:`+`}),(0,J.jsx)(`span`,{children:`Gain`})]}),(0,J.jsx)(`dd`,{children:(0,J.jsx)(vS,{items:t})})]}),(0,J.jsx)(yS,{label:`Keep`,symbol:`✓`,listId:u,items:s?[...n,...i]:n}),(0,J.jsx)(yS,{label:`Lose`,symbol:`−`,listId:d,items:s?[...r,...a]:r}),o&&(0,J.jsxs)(`div`,{className:`note`,children:[(0,J.jsx)(`dt`,{children:`Note`}),(0,J.jsx)(`dd`,{children:o})]}),f&&(0,J.jsxs)(`div`,{className:`disclosure`,children:[(0,J.jsx)(`dt`,{className:`sr-only`,children:`Additional tradeoffs`}),(0,J.jsx)(`dd`,{children:(0,J.jsx)(mS,{type:`button`,"aria-expanded":s,"aria-controls":`${u} ${d}`,onClick:()=>c(e=>!e),children:s?`Fewer details`:`More details`})})]})]})}function xS(e){let[t,n]=(0,W.useState)(null),r=(0,W.useRef)(null),i=t?.scope===e?t:null,a=()=>{r.current=null,n(null)};(0,W.useEffect)(()=>{r.current&&r.current.scope!==e&&(r.current=null,n(null))},[e]);let o=({key:t,automated:i=!1,showOnly:a=!1,summaryOnly:o=!1,run:s,...c})=>{if(r.current?.scope===e)return;let l=o?null:fS(t,i,void 0,{deferLast:!0});if(l===null&&(!o||i)){a||s();return}let u={scope:e,resetKey:t,run:s,remaining:l,summaryOnly:o,...c};r.current=u,n(u)},s=i?.remaining===0,c=s&&i.confirmingLast;return{requestReset:o,dialog:i&&(0,J.jsx)(aS,{open:!0,title:i.title,ariaLabel:i.ariaLabel,confirmLabel:s&&!c?`Continue`:i.confirmLabel,onCancel:a,dismissible:!i.summaryOnly,prestige:i.prestige,compactReset:!i.prestige,titleIcon:i.icon,subtitle:i.status,onConfirm:()=>{if(r.current===i){if(s&&!c){let e={...i,confirmingLast:!0};r.current=e,n(e)}else s&&fS(i.resetKey,!1),a(),i.run()}},children:c?(0,J.jsx)(_S,{$prestige:i.prestige,$final:!0,children:(0,J.jsx)(`p`,{children:`You will never see this confirmation again.`})}):(0,J.jsxs)(J.Fragment,{children:[i.prestige&&(0,J.jsxs)(hS,{children:[(0,J.jsx)(`span`,{className:`label`,children:`Gain`}),(0,J.jsx)(`div`,{role:`group`,"aria-label":i.rewardLabel??`${i.confirmLabel} reward`,children:(0,J.jsx)(vS,{items:i.gain})})]}),(0,J.jsx)(bS,{...i}),!i.summaryOnly&&(0,J.jsxs)(_S,{$prestige:i.prestige,$final:s,children:[(0,J.jsx)(`p`,{children:i.remaining===0?`This is the last time you will see this confirmation.`:`You will see this confirmation only ${i.remaining} more ${i.remaining===1?`time`:`times`}.`}),(0,J.jsx)(`p`,{children:`Please read carefully`})]})]})},c?`confirm-last`:`review`)}}var SS=m0(`NativeAppNav`),CS=[{id:`game`,label:`Systems`,initialPage:`foundry`,ariaLabel:`open systems`,icon:`🏭`,pages:[{id:`foundry`,label:`Foundry`,title:`Byte Foundry`,icon:`🔥`},{id:`boosters`,label:`Power`,icon:`⚡`},{id:`game`,label:`Factory`,title:`Byte Factory`,icon:`🏭`},{id:`compute`,label:`Compute`,icon:`🖥️`},{id:`hyperscale`,label:`Hyperscale`,icon:`☁`}]},{id:`perks`,label:`Firmware`,ariaLabel:`open firmware`,icon:`🔧`,pages:[{id:`perks`,label:`Upgrades`,title:`Firmware Upgrades`,icon:`🔧`}]},{id:`challenges`,label:`Challenges`,initialPage:`arena`,ariaLabel:`open challenges`,icon:`🏁`,pages:[{id:`challenges`,label:`Challenges`,title:`Factory Challenges`,icon:`🏁`},{id:`arena`,label:`Sprints`,icon:`🏆`}]},{id:`progress`,label:`Progress`,ariaLabel:`open progress`,icon:`🏅`,pages:[{id:`achievements`,label:`Achievements`,icon:`⭐`},{id:`milestones`,label:`Milestones`,icon:`🚩`},{id:`stats`,label:`Stats`,title:`Game Statistics`,icon:`📊`},{id:`darkweb`,label:`Dark web`,icon:`🧅`}]},{id:`arena`,label:`Arena`,ariaLabel:`open arena`,icon:`🏟️`,prominent:!0,pages:[{id:`minute`,label:`Min It`,title:`Min It`,icon:`⏱`}]}],wS=[{id:`settings`,label:`Settings`,ariaLabel:`open settings`,icon:`⚙️`},{id:`info`,label:`Manual`,ariaLabel:`open manual`,icon:`?`},{id:`dev`,label:`Dev Mode`,ariaLabel:`open dev mode`,icon:`🧪`}],TS=(e,t=CS)=>t.find(t=>t.pages.some(t=>t.id===e)),ES=(e,t=CS)=>t.map(t=>({...t,pages:t.pages.filter(t=>e.has(t.id))})).filter(e=>e.pages.length>0),DS=(e,t,n)=>{let r=e.pages.findIndex(e=>e.id===t);return r===-1?e.pages.find(e=>e.id===n)?.id??e.pages.find(t=>t.id===e.initialPage)?.id??e.pages[0]?.id:e.pages[(r+1)%e.pages.length]?.id},OS=`4.25rem`,kS=e=>G`
  background: ${e=>e.theme.color.surfaceRaised};
  ${e?`border-left`:`border-right`}: 1px solid ${e=>e.theme.color.border};

  ${Ui`
    background: linear-gradient(to bottom, ${e=>e.theme.color.surfaceRaised}, ${e=>e.theme.color.surface});
    ${e?`border-left`:`border-right`}: 2px solid color-mix(in srgb, ${e=>e.theme.game.frame} 65%, ${e=>e.theme.color.border});
    box-shadow: ${e?`-6px`:`6px`} 0 18px ${e=>e.theme.game.depth};
  `}
`,AS=K.nav`
  background: ${e=>e.theme.color.surfaceRaised};
  border-top: 1px solid ${e=>e.theme.color.border};
  bottom: 0;
  left: 0;
  padding: 0 env(safe-area-inset-right) env(safe-area-inset-bottom) env(safe-area-inset-left);
  position: fixed;
  right: 0;
  z-index: 40;
  visibility: ${e=>e.$nativeVisible?`hidden`:`visible`};
  ${Ui`
    background: linear-gradient(to bottom, ${e=>e.theme.color.surfaceRaised}, ${e=>e.theme.color.surface});
    border-top: 2px solid color-mix(in srgb, ${e=>e.theme.game.frame} 65%, ${e=>e.theme.color.border});
    box-shadow: 0 -6px 18px ${e=>e.theme.game.depth};

  `}

  &[data-rail] {
    ${kS(!1)}
    display: flex;
    flex-direction: column;
    border-top: 0;
    padding: env(safe-area-inset-top) 0 env(safe-area-inset-bottom) env(safe-area-inset-left);
    right: auto;
    top: 0;
    width: var(--app-rail-edge);
  }
  &[data-rail-side='right'] {
    ${kS(!0)}
    border-right: 0;
    left: auto;
    right: 0;
    padding-left: 0;
    padding-right: env(safe-area-inset-right);
  }

`,jS=K.div`
  display: flex;
  gap: 0.15rem;
  justify-content: safe center;
  overflow-x: auto;
  overscroll-behavior-x: contain;
  padding: 0.35rem 0.4rem;
  scrollbar-width: none;

  [data-rail] & {
    flex-direction: column;
    flex: 1;
    min-height: 0;
    justify-content: flex-start;
    overflow: auto;
    overscroll-behavior: contain;
  }

`,MS=K.button`
  align-items: center;
  background: ${e=>e.$active?e.theme.color.surfaceSunken:`transparent`};
  border: 1px solid ${e=>e.$active?e.theme.color.borderStrong:`transparent`};
  border-radius: ${e=>e.theme.radius.sm};
  color: ${e=>e.$active?e.theme.color.accent:e.theme.color.textMuted};
  cursor: pointer;
  display: flex;
  flex: 1 0 4.1rem;
  flex-direction: column;
  font-family: ${e=>e.theme.font.body};
  font-size: 0.65rem;
  font-weight: ${e=>e.$active?600:500};
  gap: 0.15rem;
  justify-content: center;
  letter-spacing: 0.01em;
  max-width: 5.5rem;
  min-width: max-content;
  padding: 0.35rem 0.25rem;

  [data-grouped] & {
    flex: 1 1 0;
    min-width: max(44px, 3.45rem);
    padding-inline: 0.125rem;

    ${e=>e.$longLabel&&G`
      @media (max-width: 360px) {
        flex-grow: 1.6;
        padding-inline: 1px;
      }
    `}
  }
  min-height: max(44px, 2.75rem);
  position: relative;
  transition:
    color ${e=>e.theme.motion.duration.base} ${e=>e.theme.motion.easing.standard},
    background ${e=>e.theme.motion.duration.base} ${e=>e.theme.motion.easing.standard},
    border-color ${e=>e.theme.motion.duration.base} ${e=>e.theme.motion.easing.standard};

  [data-rail] & {
    flex: 0 0 auto;
    max-width: none;
    min-width: 0;
  }

  ${e=>e.$active&&Ui`
    background: linear-gradient(to bottom, color-mix(in srgb, ${e=>e.theme.game.glow} 18%, ${e=>e.theme.color.surfaceSunken}), ${e=>e.theme.color.surfaceSunken} 35%);
    border-color: color-mix(in srgb, ${e=>e.theme.game.glow} 60%, ${e=>e.theme.color.borderStrong});
    box-shadow: inset 0 1px 0 ${e=>e.theme.game.bevelHigh}, 0 0 10px color-mix(in srgb, ${e=>e.theme.game.glow} 35%, transparent);
    text-shadow: 0 0 8px color-mix(in srgb, ${e=>e.theme.game.glow} 60%, transparent);
  `}

  ${e=>e.$prominent&&G`
    border-color: ${e=>e.theme.color.accent};
    color: ${e=>e.theme.color.accent};
  `}

  [data-platform='android'] & {
    background: transparent;
    border-color: ${e=>e.$prominent?e.theme.color.accent:`transparent`};
  }

  &:focus-visible {
    outline: 2px solid ${e=>e.theme.color.accent};
    outline-offset: -2px;
  }

  @media (prefers-reduced-motion: reduce) {
    transition: none;
  }
`,NS=K.button`
  display: grid;
  grid-template-columns: auto minmax(0, 1fr) auto;
  grid-template-rows: auto 3px;
  column-gap: .55rem;
  row-gap: 3px;
  align-items: center;
  text-align: start;
  width: calc(100% - 1rem);
  max-width: 28rem;
  margin: .25rem auto 0;
  padding: .3rem .7rem;
  min-height: 44px;
  color: ${e=>e.theme.color.text};
  background: ${e=>e.theme.color.surfaceSunken};
  border: 1px solid ${e=>e.theme.color.borderStrong};
  border-radius: ${e=>e.theme.radius.sm};
  cursor: pointer;
  font: 600 .78rem ${e=>e.theme.font.body};
  > span { min-width: 0; overflow: hidden; text-overflow: ellipsis; white-space: nowrap; }
  > span:first-child { color: ${e=>e.theme.color.accent}; font-size: 1rem; }
  > span:nth-child(3) { font-size: .7rem; color: ${e=>e.theme.color.textMuted}; font-variant-numeric: tabular-nums; }
  &:focus-visible { outline: 2px solid ${e=>e.theme.color.accent}; outline-offset: -2px; }
  [data-rail] & {
    grid-template-columns: minmax(0, 1fr);
    grid-template-rows: auto auto auto 3px;
    gap: 2px;
    padding: .35rem .2rem;
    text-align: center;
    width: calc(100% - .5rem);
    margin: .25rem auto;
    flex: none;
    > span { white-space: normal; overflow-wrap: anywhere; }
    > span:nth-child(2) { font-size: .62rem; }
  }
`,PS=K.span`
  grid-column: 1 / -1;
  background: ${e=>e.theme.color.border};
  border-radius: 999px;
  height: 3px;
  > span { display: block; width: ${e=>e.$percent}%; background: ${e=>e.theme.color.accent}; height: 100%; border-radius: inherit; }
`,FS=K.span`
  font-size: 1.05rem;
  line-height: 1;

  [data-platform='android'] & {
    background: ${e=>e.$active?`color-mix(in srgb, ${e.theme.color.accent} 22%, ${e.theme.color.surfaceRaised})`:`transparent`};
    border-radius: 999px;
    padding: 0.15rem 0.65rem;
  }
`,IS=K.span`
  font-size: ${e=>e.$long?`clamp(0.59rem, 2.6vw, 0.68rem)`:`inherit`};
  line-height: 1.1;
  overflow: hidden;
  text-overflow: ellipsis;
  white-space: nowrap;
  width: 100%;

  [data-grouped] & {
    overflow: visible;
    overflow-wrap: anywhere;
    white-space: normal;
  }

  [data-rail='icons'] & {
    display: none;
  }
`,LS=K.nav`
  display: flex;
  align-items: center;
  justify-content: flex-end;
  padding-inline: max(.25rem, env(safe-area-inset-left, 0px)) max(.25rem, env(safe-area-inset-right, 0px));
  min-height: 44px;
  /* Only the gear/help controls, not empty space across the entire screen,
     may overlay the scrolled page or intercept a title's neighbor button. */
  width: fit-content;
  margin-inline-start: auto;
  margin-top: env(safe-area-inset-top, 0px);
  position: sticky;
  top: env(safe-area-inset-top, 0px);
  z-index: 39;
  /* The game/scrolling content remains visible behind the individual keys. */
  background: transparent;
  [data-rail] & {
    position: relative;
    width: 100%;
    margin: 0;
    padding: .25rem 0;
    /* Internal builds can hide Dev in Sandbox without shifting the rail's
       ordinary utility anchors or changing its scrollable navigation height. */
    padding-block-start: ${e=>e.$reserveDev?`calc(.25rem + 44px)`:`.25rem`};
    border-top: 1px solid ${e=>e.theme.color.border};
    flex-direction: column;
    flex: none;
  }
`,RS=K(MS)`
  flex: 0 0 auto;
  width: 44px;
  min-width: 44px;
  min-height: 44px;
  height: 44px;
  font-size: .72rem;
  padding: 0;
  [data-rail] & { width: 100%; }

  ${e=>e.$optional&&G`
    position: absolute;
    inset-block-start: 0;
    inset-inline-end: calc(max(.25rem, env(safe-area-inset-right, 0px)) + 88px);
    [data-rail] & {
      inset-block-start: .25rem;
      inset-inline: 0;
    }
  `}

  ${e=>!e.$rail&&G`
    /* A 44px target with a smaller visual surface, not a solid toolbar. */
    background: transparent;
    border: 0;
    border-radius: 50%;
    box-shadow: none;
    text-shadow: none;
    color: ${e=>e.theme.color.text};

    > span {
      align-items: center;
      justify-content: center;
      display: flex;
      width: 32px;
      height: 32px;
      border-radius: 50%;
      background: color-mix(in srgb, ${e=>e.theme.color.surfaceRaised} 60%, transparent);
      border: 1px solid color-mix(in srgb, ${e=>e.theme.color.border} 55%, transparent);
      backdrop-filter: blur(8px);
      font-size: 1.05rem;
      font-weight: 700;
    }

    &[aria-current='page'] > span {
      background: ${e=>e.theme.color.surfaceRaised};
      border-color: ${e=>e.theme.color.accent};
      color: ${e=>e.theme.color.accent};
    }
    &:hover > span, &:focus-visible > span {
      border-color: ${e=>e.theme.color.borderStrong};
    }
    @media (prefers-reduced-transparency: reduce), (prefers-contrast: more) {
      > span {
        background: ${e=>e.theme.color.surfaceRaised};
        border-color: ${e=>e.theme.color.borderStrong};
        backdrop-filter: none;
      }
    }
  `}
`,zS=wS.filter(e=>e.id!==`dev`);wS.find(e=>e.id===`dev`);var BS=({currentPage:e,onNavigate:t,showDev:n,rail:r=!1})=>(0,J.jsx)(LS,{"aria-label":`utility navigation`,$reserveDev:r&&!1,children:zS.map(n=>(0,J.jsxs)(RS,{"aria-label":n.ariaLabel,title:n.label,"aria-current":e===n.id?`page`:void 0,$active:e===n.id,$optional:n.id===`dev`,$rail:r,type:`button`,onClick:()=>t(n.id),children:[(0,J.jsx)(FS,{"aria-hidden":`true`,children:n.icon}),r&&(0,J.jsx)(IS,{children:n.label})]},n.id))}),VS=`tensNativeNavSelect`,HS=`tensNativeNavLayout`,US=e=>Number.isFinite(e)&&e>0&&e<window.innerHeight,WS=`[role="dialog"], [role="alertdialog"], dialog[open], [data-nav-overlay]`,GS=(e,t,n)=>{let[r,i]=(0,W.useState)(!1),[a,o]=(0,W.useState)(null),s=p0.getPlatform()===`ios`&&p0.isPluginAvailable(`NativeAppNav`),c=n&&s&&e.items.filter(e=>e.active).length===1,l=(0,W.useEffectEvent)(({bottomClearance:e})=>{c&&r&&US(e)&&o(e)}),u=(0,W.useEffectEvent)(({id:e})=>{c&&r&&t(e)}),d=c?JSON.stringify(e):null;return(0,W.useLayoutEffect)(()=>{if(!c){i(!1),o(null),s&&SS.hide().catch(()=>{});return}let e=e=>{document.querySelector(WS)||u(e)},t=e=>{document.querySelector(WS)||l(e)};return window.addEventListener(VS,e),window.addEventListener(HS,t),()=>{window.removeEventListener(VS,e),window.removeEventListener(HS,t),SS.hide().catch(()=>{})}},[c,s]),(0,W.useLayoutEffect)(()=>{if(d===null)return;let e=!1,t,n=0,r=()=>{let r=!!document.querySelector(WS);if(r===t)return;t=r;let a=++n;r&&(i(!1),o(null)),(r?SS.hide():SS.render({snapshot:d})).then(t=>{!e&&a===n&&(!r&&US(t?.bottomClearance)&&o(t.bottomClearance),i(!r))}).catch(()=>{!e&&a===n&&(i(!1),o(null))})};r();let a=new MutationObserver(e=>{e.some(e=>e.type===`attributes`||[...e.addedNodes,...e.removedNodes].some(e=>e instanceof Element&&(e.matches(WS)||e.querySelector(WS))))&&r()});return a.observe(document.body,{subtree:!0,childList:!0,attributes:!0,attributeFilter:[`role`,`open`,`data-nav-overlay`]}),()=>{e=!0,a.disconnect()}},[d]),{visible:c&&r,clearance:a}},KS=({currentPage:e,groups:t=null,onNavigate:n,onUtilityNavigate:r=n,rail:i=!1,navigationStyle:a=`classic`,railSide:o=`left`,railLabels:s=!0,showTiers:c=!0,showBoosters:l=!1,showComputeFlops:u=!1,showHyperscale:d=!1,showPerks:f=!1,cycleFirmware:p=!1,showChallenges:m=!1,showArena:h=!1,showMinute:g=!1,showDev:_=!1,attention:v={},themeMode:y,darkWeb:b=!1,onClearanceChange:x,accessory:S=null,onAccessoryNavigate:C})=>{let w=t??[{id:`foundry`,ariaLabel:`open byte foundry`,icon:`🔥`,label:`Foundry`,title:`Byte Foundry — Data Stream and Storage`},l&&{id:`boosters`,ariaLabel:`open power`,icon:`⚡`,label:`Power`,title:`Power — Cells, charge chain, Boost`},c&&{id:`game`,ariaLabel:`open byte factory`,icon:`🏭`,label:`Factory`,title:`Byte Factory — buy and produce`},u&&{id:`compute`,ariaLabel:`open compute`,icon:`🖥`,label:`Compute`,title:`Compute — PP Flops tiers boost Factory production`},d&&{id:`hyperscale`,ariaLabel:`open hyperscale`,icon:`☁`,label:`Hyperscale`},f&&{id:`perks`,ariaLabel:`open upgrades`,icon:`🔧`,label:`Upgrades`,title:`Firmware Upgrades — automation and prestige upgrades`},m&&{id:`challenges`,ariaLabel:`open challenges`,icon:`🏁`,label:`Challenges`,title:`Challenges — Factory challenges`},h&&{id:`arena`,ariaLabel:`open sprints`,icon:`🏆`,label:`Sprints`,title:`Daily, Weekly and Monthly Sprints`},{id:`progress`,ariaLabel:`open progress`,icon:`🏅`,label:`Progress`,title:`Achievements and milestones`},{id:`stats`,ariaLabel:`open stats`,icon:`📊`,label:`Stats`,title:`Game statistics`},g&&{id:`minute`,ariaLabel:`open Min It`,icon:`🏟️`,label:`Arena`,title:`Min It`,prominent:!0}].filter(Boolean),T=t=>t.id===e&&((t.pages?.length??0)>1||t.id===`perks`&&p),E=e=>v7(v,e.pages?.map(e=>e.id)??[e.id]),D=(0,W.useRef)(null),O=(0,W.useRef)(null),k=(0,W.useRef)(null),A=_n(),[j,M]=(0,W.useState)(!1);(0,W.useLayoutEffect)(()=>{if(!S)return;let e=()=>M(!!document.querySelector(WS));e();let t=new MutationObserver(t=>{t.some(e=>e.type===`attributes`||[...e.addedNodes,...e.removedNodes].some(e=>e instanceof Element&&(e.matches(WS)||e.querySelector(WS))))&&e()});return t.observe(document.body,{subtree:!0,childList:!0,attributes:!0,attributeFilter:[`role`,`open`,`data-nav-overlay`]}),()=>t.disconnect()},[!!S]);let N=S&&!j?S:null,P=e=>{N?.id===e&&!document.querySelector(WS)&&C?.(e)},F=()=>N&&(0,J.jsxs)(NS,{type:`button`,"aria-label":`${N.label}, ${N.detail}, open ${N.page===`arena`?`Sprint`:N.page===`game`?`Factory`:N.page===`boosters`?`Power`:`Foundry`}`,onClick:()=>P(N.id),children:[(0,J.jsx)(`span`,{"aria-hidden":`true`,children:N.icon}),(0,J.jsx)(`span`,{children:N.label}),(0,J.jsx)(`span`,{children:N.detail}),(0,J.jsx)(PS,{"aria-hidden":`true`,$percent:Math.round(N.progress*100),children:(0,J.jsx)(`span`,{})})]}),{visible:ee,clearance:I}=GS({accent:A.color.accent,dark:b||y===`dark`,darkWeb:b,accessory:N,items:w.map(t=>{let{level:n,weight:r}=E(t);return{id:t.id,label:t.label,accessibilityLabel:t.ariaLabel,canCycle:T(t),active:e===t.id,attention:n||``,attentionWeight:r}})},e=>{typeof e==`string`&&e.startsWith(`accessory:`)?P(e.slice(10)):w.some(t=>t.id===e)&&Array.from(O.current?.querySelectorAll(`[data-nav-id]`)??[]).find(t=>t.dataset.navId===e)?.click()},!i&&a===`liquidGlass`);return(0,W.useLayoutEffect)(()=>{if(i||!x)return;if(ee){x(I==null?`calc(${N?136:74}px + env(safe-area-inset-bottom))`:`${I}px`);return}let e=k.current,t=()=>x(`${e.getBoundingClientRect().height+(parseFloat(getComputedStyle(e).bottom)||0)}px`);if(t(),typeof ResizeObserver>`u`)return;let n=new ResizeObserver(t);return n.observe(e,{box:`border-box`}),()=>n.disconnect()},[i,ee,I,x,!!N]),(0,W.useEffect)(()=>{let e=O.current,t=D.current;if(!e||!t)return;let n=()=>{let n=e.getBoundingClientRect(),r=t.getBoundingClientRect();i?r.top<n.top?e.scrollTop+=r.top-n.top:r.bottom>n.bottom&&(e.scrollTop+=r.bottom-n.bottom):r.left<n.left?e.scrollLeft+=r.left-n.left:r.right>n.right&&(e.scrollLeft+=r.right-n.right)};if(n(),typeof ResizeObserver>`u`)return;let r=new ResizeObserver(n);return r.observe(e),()=>r.disconnect()},[e,l,u,d,c,f,m,h,_,i]),(0,J.jsxs)(AS,{ref:k,"data-grouped":t?``:void 0,$nativeVisible:!i&&ee,"aria-label":`main navigation`,"data-navigation-style":`classic`,"data-platform":p0.getPlatform(),"data-rail":i?s?`labels`:`icons`:void 0,"data-rail-side":i?o:void 0,children:[!i&&F(),(0,J.jsx)(jS,{ref:O,children:w.map(t=>{let r=e===t.id,i=t.label.length>9,{level:a,weight:o}=E(t),s=o?o===1?a===`high`?`Important action available`:`Action available`:a===`high`?`Multiple actions, including an important action`:`Multiple actions available`:``,c=[T(t)&&`Activate again to switch views`,s].filter(Boolean).join(`. `);return(0,J.jsxs)(MS,{"data-nav-id":t.id,ref:r?D:void 0,"aria-current":r?`page`:void 0,"aria-label":t.ariaLabel,"aria-description":c||void 0,$active:r,$longLabel:i,$prominent:t.prominent,onClick:()=>{r&&!T(t)&&V0(),n(t.id)},title:t.title,type:`button`,children:[a&&(0,J.jsx)(T7,{"data-attention-level":a,"data-attention-weight":o,$dark:b||y===`dark`,$emphasis:a,$weight:o,"aria-label":a===`high`?`important action available`:`action available`}),(0,J.jsx)(FS,{$active:r,"aria-hidden":`true`,children:t.icon}),(0,J.jsx)(IS,{$long:i,children:t.label})]},t.id)})}),i&&F(),i&&(0,J.jsx)(BS,{rail:!0,currentPage:e,onNavigate:r,showDev:_})]})},qS=`var(--app-main-nav-height, calc(${OS} + env(safe-area-inset-bottom)))`,JS=[`classic`,`liquidGlass`],YS=`tens_navigation_style`,XS=()=>{try{return localStorage.getItem(`tens_navigation_style`)===`liquidGlass`?`liquidGlass`:`classic`}catch{return`classic`}},ZS=e=>{if(JS.includes(e))try{localStorage.setItem(YS,e)}catch{}},QS=()=>{let e=p0.getPlatform()===`ios`,[t,n]=(0,W.useState)(XS),[r,i]=(0,W.useState)(!1);return(0,W.useEffect)(()=>{if(!e||!p0.isPluginAvailable(`NativeAppNav`))return;let t=!1;return Promise.resolve().then(()=>SS.getCapabilities()).then(e=>{t||i(e?.liquidGlass===!0)}).catch(()=>{}),()=>{t=!0}},[e]),{ios:e,supported:r,style:e&&r?t:`classic`,changeStyle:t=>{e&&JS.includes(t)&&(t!==`liquidGlass`||r)&&(ZS(t),n(t))}}},$S=K.div`
  align-items: center;
  background: transparent;
  color: ${({theme:e})=>e.color.text};
  display: grid;
  grid-template-columns: minmax(0, 1fr) ${({$gap:e})=>e}px minmax(0, 1fr);
  height: ${({$height:e})=>e}px;
  inset: 0 0 auto;
  pointer-events: none;
  position: fixed;
  z-index: 925;
`,eC=K.div`
  color: ${({$points:e,theme:t})=>e?t.color.warn:t.color.text};
  font: 700 0.75rem/1.15 ${({theme:e})=>e.font.mono};
  grid-column: ${({$right:e})=>e?3:1};
  min-width: 0;
  padding-inline: 2px;
  text-align: center;
  /* Keep scrolled content behind the HUD, but outline the glyphs for contrast. */
  text-shadow: 0 0 2px ${({theme:e})=>e.color.page}, 0 0 4px ${({theme:e})=>e.color.page};

  .compact {
    display: none;
  }

  /* A 320px screen with a 215px notch has roughly 50px per shoulder. Preserve the unit
     and the order of magnitude there, with extra precision in the accessible label. */
  @media (max-width: ${({$gap:e})=>e+176}px) {
    .full { display: none; }
    .compact { display: block; }
    font-size: 0.6875rem;
  }
`,tC=e=>{let t=e.eons?.balance??0,n=(e.era?.count??0)>=1||t>0,r=e.purge?.points??0,i=n||(e.purge?.count??0)>=1||r>0,a={id:`pp`,label:`Purge Points`,unit:`PP`,amount:r};return n?[a,{id:`kernels`,label:`Kernels`,unit:`⏻`,amount:t}]:[{id:`bytes`,label:`Factory Bytes`,unit:`B`,amount:Math.floor((e.resources?.base??0)/8)},...i?[a]:[]]};function nC({state:e,shoulders:t}){return t?(0,J.jsx)($S,{"aria-label":`Currency balances`,role:`group`,$gap:t.gap,$height:t.height,children:tC(e).map(({id:e,label:n,unit:r,amount:i},a)=>{let o=X(i),s=o.replace(/\.\d+e/,`e`);return(0,J.jsxs)(eC,{"aria-label":`${n}: ${o}`,role:`group`,$right:a===1,$points:e===`pp`,$gap:t.gap,children:[(0,J.jsxs)(`span`,{"aria-hidden":`true`,className:`full`,children:[o,` `,r]}),(0,J.jsxs)(`span`,{"aria-hidden":`true`,className:`compact`,children:[s,(0,J.jsx)(`br`,{}),r]})]},e)})}):null}var rC=({native:e,insetTop:t,width:n=0,height:r=1,screenShortSide:i=0})=>!e||!(t>=20)||i>500||n>=r?null:{height:t,gap:t>=51?140:215},iC=e=>{if(!e?.body)return null;let t=e.createElement(`div`);return t.setAttribute(`aria-hidden`,`true`),t.style.cssText=`position:fixed;top:0;left:0;width:0;visibility:hidden;pointer-events:none;height:env(safe-area-inset-top, 0px)`,e.body.appendChild(t),t},aC=e=>{let t=e?.getBoundingClientRect().height;return Number.isFinite(t)?t:0},oC=(e=globalThis.document)=>{let t=iC(e),n=aC(t);return t?.remove(),n},sC=(e,t)=>rC({native:e,insetTop:e?t():0,width:window.innerWidth,height:window.innerHeight,screenShortSide:Math.min(window.screen?.width??0,window.screen?.height??0)}),cC=({native:e=p0.isNativePlatform(),measure:t=oC}={})=>{let[n,r]=(0,W.useState)(()=>sC(e,t));return(0,W.useEffect)(()=>{if(!e)return;let n=t===oC?iC(document):null,i=n?()=>aC(n):t,a=()=>{let t=sC(e,i);r(e=>e?.height===t?.height&&e?.gap===t?.gap?e:t)},o=0,s=()=>{a(),cancelAnimationFrame(o),o=requestAnimationFrame(a)},c=n&&typeof ResizeObserver<`u`?new ResizeObserver(a):null;return c?.observe(n),a(),window.addEventListener(`resize`,s),window.addEventListener(`orientationchange`,s),document.addEventListener(`visibilitychange`,s),()=>{c?.disconnect(),n?.remove(),document.removeEventListener(`visibilitychange`,s),cancelAnimationFrame(o),window.removeEventListener(`resize`,s),window.removeEventListener(`orientationchange`,s)}},[e,t]),n},lC=e=>{for(let t=e.parentElement;t&&t!==document.body;t=t.parentElement){let{overflowY:e}=getComputedStyle(t);if((e===`auto`||e===`scroll`)&&t.scrollHeight>t.clientHeight)return t}return null},uC=(e,t,n=0)=>{let r=lC(e),i=r?r.getBoundingClientRect().top:0,a=r?r.scrollTop:window.scrollY,o=e.getBoundingClientRect().bottom+1,s=t?t.getBoundingClientRect().top-n:o,c=Math.max(0,Math.ceil(a+Math.max(o,s)-i));(r??window).scrollTo({top:c,behavior:`instant`})},dC=e=>{e&&(lC(e)??window).scrollTo({top:0,behavior:`instant`})},fC=K.div`
  display: flow-root;
  min-width: 0;
  position: relative;

  &[data-sliding] {
    clip-path: inset(0);
  }
`,pC=K.div`
  display: flow-root;
  min-width: 0;
`,mC=K.div`
  background: ${e=>e.$darkWeb?p9:e.theme.color.page};
  inset: 0;
  overflow: hidden;
  pointer-events: none;
  position: absolute;
  visibility: hidden;

  [data-sliding] > & {
    visibility: visible;
  }
`,hC=K.span`
  display: block;
  left: 0;
  pointer-events: none;
  position: absolute;
  text-align: center;
  top: 0;
  z-index: 1;

  &[hidden] { display: none; }
`,gC=K(hC)`
  border-radius: 50%;
`,_C=({swipe:e,renderPreview:t,children:n})=>{let[r]=(0,W.useState)(()=>typeof document>`u`?null:document.createElement(`div`)),i=(0,W.useEffectEvent)(()=>e.previewReady?.());return(0,W.useLayoutEffect)(()=>{let t=e.incoming.current;if(!r||!t||!e.preview)return;let n=()=>{let e=r.firstElementChild;if(!e?.querySelector(`[data-swipe-preview-ready]`))return!1;let n=e.cloneNode(!0);return n.style.removeProperty(`display`),n.querySelectorAll(`[id]`).forEach(e=>e.removeAttribute(`id`)),n.querySelectorAll(`dialog, [role="dialog"], [role="alertdialog"]`).forEach(e=>e.remove()),n.querySelectorAll(`[autofocus]`).forEach(e=>e.removeAttribute(`autofocus`)),t.replaceChildren(n),i(),!0},a=new MutationObserver(()=>{n()&&a.disconnect()});return n()||a.observe(r,{subtree:!0,childList:!0}),()=>{a.disconnect(),t.replaceChildren()}},[r,e.preview,e.incoming]),(0,J.jsxs)(fC,{ref:e.stage,"data-swipe-stage":``,children:[(0,J.jsx)(pC,{ref:e.outgoing,children:n}),(0,J.jsx)(mC,{$darkWeb:e.preview===`darkweb`,ref:e.incoming,"aria-hidden":`true`,inert:!0,"data-swipe-preview":``}),(0,J.jsx)(hC,{ref:e.flyingIcon,"aria-hidden":`true`,"data-swipe-icon-flight":``,hidden:!0}),(0,J.jsx)(gC,{ref:e.flyingAttention,"aria-hidden":`true`,"data-swipe-attention-flight":``,hidden:!0}),e.preview&&r&&(0,D0.createPortal)((0,J.jsx)(W.Activity,{mode:`hidden`,children:(0,J.jsx)(pC,{children:t(e.preview)},e.preview)}),r)]})},vC=K.div`
  align-items: center;
  background: ${e=>e.theme.color.surfaceRaised};
  border: 1px solid ${e=>e.theme.color.border};
  border-radius: 999px;
  bottom: ${e=>e.$inset};
  display: flex;
  gap: 5px;
  opacity: 0;
  padding: 5px 8px;
  pointer-events: none;
  position: fixed;
  transform: translateX(-50%);
  transition: opacity 160ms ease-out;
  width: max-content;
  z-index: 39;

  &[data-visible] {
    opacity: 1;
  }

  @media (prefers-reduced-motion: reduce) {
    transition: none;
  }
`,yC=K.span`
  background: ${e=>e.$current?e.theme.color.text:e.theme.color.textMuted};
  border-radius: 50%;
  height: 5px;
  opacity: ${e=>e.$current?1:.5};
  width: 5px;
`,bC=({swipe:e,inset:t})=>e.enabled&&(0,J.jsx)(vC,{ref:e.indicator,"aria-hidden":`true`,"data-page-indicator":``,$inset:t,children:e.views.map(t=>(0,J.jsx)(yC,{$current:t.id===e.active,"data-current":t.id===e.active?``:void 0},t.id))}),xC=(e,t,n)=>e+(t-e)*n,SC=({stage:e,outgoing:t,incoming:n,element:r,attentionElement:i,x:a,width:o,direction:s})=>{let c=s>0?`next`:`previous`,l=t.querySelector(`[data-page-neighbor="${c}"]`),u=l?.querySelector(`[data-page-neighbor-icon]`),d=n.querySelector(`[data-page-title-icon]`);if(!u||!d||u.textContent!==d.textContent||!r)return null;let f=e.getBoundingClientRect(),p=u.getBoundingClientRect(),m=d.getBoundingClientRect(),h=window.visualViewport,g=h?.offsetTop??0,_=g+(h?.height??window.innerHeight);if(!p.width||!m.width||p.bottom<=g||p.top>=_||m.bottom<=g||m.top>=_)return null;let v=getComputedStyle(u),y=getComputedStyle(d),b={x:p.left-f.left+p.width/2-a,y:p.top-f.top+p.height/2},x={x:m.left-f.left+m.width/2-a-o*s,y:m.top-f.top+m.height/2},S=-a*s/o,C=parseFloat(y.fontSize)/parseFloat(v.fontSize);if(!Number.isFinite(C)||C<=0)return null;let w=Number(v.opacity),T=Number(y.opacity),E=e=>{let t=-e*s/o;return t>=S?S===1?1:(t-S)/(1-S):0},D=e=>{let t=E(e),n=-e*s/o>=S?xC(b.x+a,x.x,t):b.x+e,r=xC(b.y,x.y,t);return{transform:`translate3d(${n-p.width/2}px, ${r-p.height/2}px, 0) scale(${xC(1,C,t)})`,opacity:xC(w,T,t)}},O=CC({source:l.querySelector(`[data-nav-attention]`),target:d.closest(`[data-page-title-glyph]`)?.querySelector(`[data-nav-attention]`),element:i,room:f,x:a,width:o,direction:s,progressAt:E});return r.textContent=u.textContent,Object.assign(r.style,{fontFamily:v.fontFamily,fontSize:v.fontSize,fontWeight:v.fontWeight,lineHeight:v.lineHeight,color:v.color,width:`${p.width}px`,height:`${p.height}px`,...D(a)}),r.hidden=!1,u.setAttribute(`data-swipe-icon-hidden`,``),d.setAttribute(`data-swipe-icon-hidden`,``),{track:e=>{Object.assign(r.style,D(e)),O?.track(e)},settle:(e,t,n)=>[r.animate([D(e),D(t)],n),...O?[O.settle(e,t,n)]:[]],clear:()=>{O?.clear(),r.hidden=!0,r.textContent=``,r.removeAttribute(`style`),u.removeAttribute(`data-swipe-icon-hidden`),d.removeAttribute(`data-swipe-icon-hidden`)}}};function CC({source:e,target:t,element:n,room:r,x:i,width:a,direction:o,progressAt:s}){if(!e||!t||!n)return null;let c=e.getBoundingClientRect(),l=t.getBoundingClientRect();if(!c.width||!l.width)return null;let u=getComputedStyle(e),d=getComputedStyle(t),f=c.left-r.left+c.width/2,p=c.top-r.top+c.height/2,m=l.left-r.left+l.width/2-i-a*o,h=l.top-r.top+l.height/2,g=u.backgroundColor,_=d.backgroundColor,v=u.boxShadow,y=d.boxShadow,b=Number(u.opacity),x=Number(d.opacity),S=e=>{let t=s(e),n=-e*o/a<-i*o/a?f+e-i:xC(f,m,t),r=xC(p,h,t);return{transform:`translate3d(${n-c.width/2}px, ${r-c.height/2}px, 0) scale(${xC(1,l.width/c.width,t)})`,backgroundColor:t<=0?g:t>=1?_:`color-mix(in srgb, ${g} ${100*(1-t)}%, ${_})`,boxShadow:t<.5?v:y,opacity:xC(b,x,t)}};return Object.assign(n.style,{width:`${c.width}px`,height:`${c.height}px`,...S(i)}),n.hidden=!1,e.setAttribute(`data-swipe-attention-hidden`,``),t.setAttribute(`data-swipe-attention-hidden`,``),{track:e=>Object.assign(n.style,S(e)),settle:(e,t,r)=>n.animate([S(e),S(t)],r),clear:()=>{n.hidden=!0,n.removeAttribute(`style`),e.removeAttribute(`data-swipe-attention-hidden`),t.removeAttribute(`data-swipe-attention-hidden`)}}}var wC=1e3,TC=1450,EC,DC,OC=e=>{clearTimeout(e?.webTimer),clearTimeout(e?.nativeTimer)},kC=e=>{if(!EC||e&&e!==EC.owner)return;let t=EC;EC=null,DC?.disconnect(),OC(t),t.element.removeAttribute(`data-visible`),t.native&&SS.hidePageIndicator().catch(()=>{})},AC=(e,t,n,{pageCount:r,pageIndex:i,tracking:a,rail:o,dark:s})=>{if(!t||r<2||document.querySelector(`dialog[open], [aria-modal="true"], [data-nav-overlay]`))return;EC?.owner!==e&&kC(),OC(EC);let{left:c,width:l}=n.getBoundingClientRect(),u=c+l/2;t.style.left=`${u}px`;let d=p0.getPlatform()===`ios`&&p0.isPluginAvailable(`NativeAppNav`),f={owner:e,element:t,native:d};EC=f;let p=performance.now(),m=()=>{if(EC!==f)return;f.native=!1,clearTimeout(f.nativeTimer);let n=wC-(performance.now()-p);(a||n>0)&&t.setAttribute(`data-visible`,``),a||(f.webTimer=setTimeout(()=>kC(e),Math.max(0,n)))};d?(SS.showPageIndicator({pageCount:r,pageIndex:i,tracking:a,centerX:u,dark:s,...o||n.closest(`[data-pane]`)?{bottomInset:12}:{}}).then(()=>{EC===f&&t.removeAttribute(`data-visible`)},m),a||(f.nativeTimer=setTimeout(()=>{f.native=!1,kC(e)},TC))):m(),DC?.disconnect(),DC=new MutationObserver(t=>{t.some(e=>e.type===`attributes`||[...e.addedNodes].some(e=>e instanceof Element&&(e.matches(`dialog[open], [aria-modal="true"], [data-nav-overlay]`)||e.querySelector(`dialog[open], [aria-modal="true"], [data-nav-overlay]`))))&&document.querySelector(`dialog[open], [aria-modal="true"], [data-nav-overlay]`)&&kC(e)}),DC.observe(document.body,{childList:!0,subtree:!0,attributeFilter:[`open`,`aria-modal`,`data-nav-overlay`]})},jC=`[data-swipe-views]`,MC=`[data-view-scrollport]`,NC=`a,button,input,select,textarea,label,summary,[contenteditable]:not([contenteditable="false"]),[draggable="true"],[role="button"],[role="link"],[role="slider"],[role="switch"],[role="separator"],[role="tablist"],[role="dialog"],[role="alertdialog"],dialog,[data-no-view-swipe]`,PC=12,FC=52,IC=1.4,LC=700,RC=24,zC=180,BC=()=>window.matchMedia?.(`(prefers-reduced-motion: reduce)`).matches,VC=e=>`translate3d(${e}px, 0, 0)`,HC=(e,t,n)=>{let r=e?.findIndex(e=>e.id===t)??-1;return r===-1?void 0:e[r+n]},UC=(e,t)=>{for(let n=e;n&&n!==t;n=n.parentElement){if(n.scrollWidth-n.clientWidth<2)continue;let e=window.getComputedStyle(n).overflowX;if(e===`auto`||e===`scroll`||e===`overlay`)return!0}return!1},WC=(e,t,n,{blocked:r,inner:i,rail:a,dark:o}={})=>{let s=(0,W.useRef)(null),c=(0,W.useRef)(null),l=(0,W.useRef)(null),u=(0,W.useRef)(null),d=(0,W.useRef)(null),f=(0,W.useRef)(null),p=(0,W.useRef)(null),m=(0,W.useRef)(null),h=(0,W.useRef)(null),[g,_]=(0,W.useState)(null),[v,y]=(0,W.useState)(null),b=(0,W.useRef)(null),x=!!(n&&e?.length>1&&e.some(e=>e.id===t)),S=x&&!r,C=(0,W.useEffectEvent)(()=>({views:e,active:t})),w=n=>{let r=s.current;r&&S&&AC(s,d.current,r,{pageCount:e.length,pageIndex:e.findIndex(e=>e.id===t),tracking:n,rail:a,dark:o})},T=(0,W.useEffectEvent)(w),E=()=>{let e=b.current;b.current=null,e?.stopWaiting?.(),e?.animations?.forEach(e=>e.cancel()),e?.iconFlight?.clear(),c.current?.removeAttribute(`data-sliding`),l.current?.style.removeProperty(`transform`),u.current?.style.removeProperty(`transform`),u.current?.style.removeProperty(`top`),_(null)},D=(0,W.useEffectEvent)(E),O=(0,W.useEffectEvent)(()=>{v&&v.id!==t&&y(null)}),k=S?e.map(e=>e.id).join(`|`):``;(0,W.useLayoutEffect)(()=>{if(D(),O(),!S){kC(s);return}if(h.current===t){let e=s.current?.closest(MC),t=i?Math.max(0,(c.current?.getBoundingClientRect().top??0)-(e?.getBoundingClientRect().top??0)+(e?.scrollTop??window.scrollY)):0;(e?.scrollTop??window.scrollY)>t&&(e??window).scrollTo({top:t,behavior:`instant`})}h.current=null;let e=m.current,n=e===null;m.current={active:t,viewOrder:k},e?.active===t&&e.viewOrder===k||n&&i&&s.current?.parentElement?.closest(jC)||T(!1)},[t,S,k,i]),(0,W.useLayoutEffect)(()=>()=>{b.current?.stopWaiting?.(),b.current?.animations?.forEach(e=>e.cancel()),b.current?.iconFlight?.clear(),b.current=null,kC(s)},[]);let A=(e,t)=>{let n=c.current,r=n?.getBoundingClientRect().width;if(!r||!u.current||BC()||typeof l.current?.animate!=`function`)return null;let i=s.current?.closest(MC)?.getBoundingClientRect().top??0,a={next:e,width:r,x:0,direction:t};return b.current=a,u.current.style.top=`${Math.max(0,i-n.getBoundingClientRect().top)}px`,u.current.style.transform=VC(r*t),n.setAttribute(`data-sliding`,``),_(e),a},j=()=>{let e=b.current;!e||e.animations||e.iconFlight||(e.iconFlight=SC({stage:c.current,outgoing:l.current,incoming:u.current,element:f.current,attentionElement:p.current,x:e.x,width:e.width,direction:e.direction}))};function M(e,t,r=null){let i=b.current,a=()=>{e?(0,D0.flushSync)(()=>{h.current=t,y(r&&document.activeElement===r?{id:t,source:r}:null),E(),n(t)}):(E(),w(!1))};if(!i||BC()||!u.current?.firstElementChild){a();return}let{width:o,x:c,direction:d}=i,f=e?-o*d:0;if(c===f){a();return}let p={duration:Math.min(190,105+85*Math.abs(f-c)/o),easing:`cubic-bezier(.22,.75,.28,1)`,fill:`forwards`};i.animations=[l.current.animate([{transform:VC(c)},{transform:VC(f)}],p),u.current.animate([{transform:VC(c+o*d)},{transform:VC(f+o*d)}],p)],i.iconFlight&&i.animations.push(...i.iconFlight.settle(c,f,p)),i.animations[0].finished.then(()=>{b.current===i&&(document.querySelector(`dialog[open], [aria-modal="true"], [data-nav-overlay]`)?(E(),kC(s)):a())}).catch(()=>{})}let N=(0,W.useEffectEvent)(A),P=(0,W.useEffectEvent)((e,t)=>M(e,t));return(0,W.useEffect)(()=>{let e=s.current;if(!S||!e)return;let t=null;function n(n){if(t&&a(),t=null,b.current||n.touches.length!==1||n.defaultPrevented||document.querySelector(`dialog[open], [aria-modal="true"], [data-nav-overlay]`))return;let r=n.target;if(!(r instanceof Element)||r.closest(jC)!==e||r.closest(NC)||UC(r,e))return;let i=n.touches[0],o=window.visualViewport;if((o?.scale??1)>1.01)return;let s=o?.offsetLeft??0,c=s+(o?.width??window.innerWidth);i.clientX-s<RC||c-i.clientX<RC||window.getSelection()?.isCollapsed!==!1&&(t={x:i.clientX,y:i.clientY,id:i.identifier,at:n.timeStamp,active:C().active,direction:0})}function r(e){if(!t)return;let n=e.touches[0],r=C();if(e.touches.length!==1||n.identifier!==t.id||!t.direction&&e.timeStamp-t.at>LC||r.active!==t.active||e.defaultPrevented||document.querySelector(`dialog[open], [aria-modal="true"], [data-nav-overlay]`)){a();return}let i=n.clientX-t.x,o=n.clientY-t.y;if(!t.direction){if(Math.max(Math.abs(i),Math.abs(o))<PC)return;if(Math.abs(i)<Math.abs(o)*IC){t=null;return}let e=i<0?1:-1,n=HC(r.views,r.active,e)?.id;if(!n){t=null;return}t.direction=e,N(n,e),T(!0)}if(b.current){let{width:e,direction:t}=b.current,n=Math.min(e,Math.max(0,-i*t))*-t;b.current.x=n,b.current.iconFlight?.track(n),l.current.style.transform=VC(n),u.current.style.transform=VC(n+e*t)}e.cancelable&&e.preventDefault()}function i(e){let n=t;if(t=null,!n?.direction)return;let r=Array.from(e.changedTouches).find(e=>e.identifier===n.id),i=C();if(!r||i.active!==n.active||e.touches.length!==0||e.defaultPrevented||document.querySelector(`dialog[open], [aria-modal="true"], [data-nav-overlay]`)||window.getSelection()?.isCollapsed===!1){P(!1);return}let a=(n.x-r.clientX)*n.direction,o=Math.abs(r.clientY-n.y),s=HC(i.views,i.active,n.direction)?.id;a<FC||a<o*IC||!s?P(!1):(e.cancelable&&e.preventDefault(),P(!0,s))}function a(){t?.direction&&P(!1),t=null}function o(){t=null,D(),kC(s)}return e.addEventListener(`touchstart`,n,{passive:!0}),e.addEventListener(`touchmove`,r,{passive:!1}),e.addEventListener(`touchend`,i,{passive:!1}),e.addEventListener(`touchcancel`,a,{passive:!0}),window.addEventListener(`resize`,o),window.addEventListener(`blur`,o),document.addEventListener(`visibilitychange`,o),()=>{window.removeEventListener(`resize`,o),window.removeEventListener(`blur`,o),document.removeEventListener(`visibilitychange`,o),e.removeEventListener(`touchstart`,n),e.removeEventListener(`touchmove`,r),e.removeEventListener(`touchend`,i),e.removeEventListener(`touchcancel`,a)}},[S,t,k]),{ref:s,enabled:S,stage:c,outgoing:l,incoming:u,preview:g,indicator:d,views:e,active:t,eligible:x,navigateAdjacent:(n,r)=>{let i=HC(e,t,n)?.id;if(!S||!i||b.current||document.querySelector(`dialog[open], [aria-modal="true"], [data-nav-overlay]`))return;let a=A(i,n);if(!a){M(!0,i,r);return}w(!0);let o=()=>{b.current===a&&(a.stopWaiting(),document.querySelector(`dialog[open], [aria-modal="true"], [data-nav-overlay]`)?(E(),kC(s)):M(!0,i,r))},c=new MutationObserver(()=>{u.current?.firstElementChild&&o()});c.observe(u.current,{childList:!0});let l=setTimeout(o,zC);a.stopWaiting=()=>{c.disconnect(),clearTimeout(l)}},flyingIcon:f,flyingAttention:p,previewReady:j,keyboardLanding:v,clearKeyboardLanding:()=>y(null)}},GC={foundry:`Foundry`,boosters:`Power`,compute:`Compute`,hyperscale:`Hyperscale`,game:`Factory`,perks:`Upgrades`,challenges:`Challenges`,arena:`Sprints`,minute:`Min It`,milestones:`Milestones`,achievements:`Achievements`,darkweb:`Dark web`,stats:`Stats`,info:`Manual`,settings:`Settings`,dev:`Dev Mode`},KC={foundry:[`boosters`,`game`],boosters:[`foundry`],game:[`compute`,`boosters`,`foundry`],compute:[`perks`],perks:[`compute`,`game`],challenges:[`game`],arena:[`game`],milestones:[`achievements`],achievements:[`milestones`],darkweb:[`achievements`]},qC=(e,{available:t,gated:n,challengeActive:r})=>{let i=e=>t.has(e)&&(!n||e===`boosters`);return e===`game`&&r&&i(`challenges`)?`challenges`:KC[e]?.find(i)??null},JC=`(horizontal-viewport-segments: 2)`,YC=(e=globalThis.navigator)=>/\biPad\b/i.test(e?.userAgent??``)||(e?.maxTouchPoints??0)>1&&(/^Mac/i.test(e?.platform??``)||/\bMacintosh\b/i.test(e?.userAgent??``)),XC=new Set([`game`,`foundry`,`settings`,`info`,`arena`,`compute`,`hyperscale`,`achievements`,`perks`,`dev`]),ZC=(e,t)=>t&&XC.has(e),QC=`tens_nav_side`,$C=[`left`,`right`],ew=()=>{try{return window.localStorage.getItem(QC)===`right`?`right`:`left`}catch{return`left`}},tw=e=>{if($C.includes(e))try{window.localStorage.setItem(QC,e)}catch{}},nw=(e,t)=>`calc(${e?`5rem`:`56px`} + ${t?`max(env(safe-area-inset-left, 0px), env(safe-area-inset-right, 0px))`:`env(safe-area-inset-left, 0px)`})`,rw=K.div`
  /* AppLayout transfers a player's explicit scroll offset between the page
     and pane on fold/rotation. Browser scroll anchoring must not rebase it
     on a moving child (the utility strip switches between frame and rail). */
  overflow-anchor: none;
  ${e=>e.$utility&&G`
    --tens-phone-page-top: .375rem;
    --app-utility-height: calc(44px + env(safe-area-inset-top, 0px));
  `}
  ${e=>(e.$rail||e.$centerPrimary||e.$swipe||e.$foldSingle)&&G`
    display: flex;
    flex-direction: column;
    min-height: 100dvh;
  `}
  ${e=>e.$foldSingle&&G`
    display: flex;
    flex-direction: column;
    height: 100dvh;
  `}
  ${e=>e.$rail&&G`
    --app-rail-edge: ${e.$railInset};
    --pane-left: ${e.$mirrored||e.$railSide===`left`?`var(--app-rail-edge)`:`env(safe-area-inset-left, 0px)`};
    --pane-right: ${e.$mirrored||e.$railSide===`right`?`var(--app-rail-edge)`:`env(safe-area-inset-right, 0px)`};
    height: 100dvh;
    padding-left: var(--pane-left);
    padding-right: var(--pane-right);

  `}
`,iw=K.div`
  position: fixed;
  top: 0;
  bottom: 0;
  ${e=>e.$right?`right: 0;`:`left: 0;`}
  width: var(--app-rail-edge);
  pointer-events: none;
  ${e=>kS(e.$right)}
`,aw=K.div`
  display: grid;
  grid-template-columns: minmax(0, 1fr);
  ${e=>e.$fold&&G`
    /* Physical viewport segments, not the center of the content minus the rail. */
    --fold-left: env(viewport-segment-right 0 0, 50vw);
    --fold-right: env(viewport-segment-left 1 0, 50vw);
    grid-template-columns: minmax(0, calc(var(--fold-left) - var(--pane-left)))
      max(0px, calc(var(--fold-right) - var(--fold-left))) minmax(0, 1fr);
    > [data-pane="side"] { grid-column: 3; grid-row: 1; }
  `}
  ${e=>(e.$rail||e.$centerPrimary||e.$swipe||e.$foldSingle)&&G`
    flex: 1;
    min-height: 0;
  `}
`,ow=K.section`
  ${e=>e.$darkWeb&&G`
    background: ${p9};
    min-height: ${e.$rail?`0`:`100dvh`};
  `}
  ${e=>e.$ordinaryCompanion&&G`
    background: ${e.theme.color.page};
  `}
  min-width: 0;
  --tens-page-indicator-bottom: ${e=>e.$rail?`calc(12px + env(safe-area-inset-bottom))`:`calc(${qS} + 8px)`};
  padding-bottom: ${e=>e.$rail?`0`:qS};
  ${e=>(e.$rail||e.$foldSingle)&&G`
    overflow: auto;
    overflow-anchor: none;
    overscroll-behavior: contain;
    scrollbar-width: thin;
  `}

  ${e=>e.$swipe&&!e.$center&&G`
    display: flex;
    flex-direction: column;

    > [data-swipe-stage] { flex: 1 0 auto; }
  `}

  ${e=>e.$center&&G`
    display: grid;
    align-content: safe center;
  `}

  ${e=>e.$factoryFlipped&&G`
    height: ${e.$rail?`100%`:`calc(100dvh - var(--app-main-nav-height, calc(4.25rem + env(safe-area-inset-bottom))) - var(--app-utility-height, 0px))`};
    overflow: auto;
    overscroll-behavior: contain;
    transform: rotate(180deg);
  `}

  /* Keep viewport-fixed game dialogs global. Use container queries for page density only. */
  container: game-pane / inline-size;

`,sw=({rail:e,foldSingle:t,railSide:n=`left`,railInset:r,mirrored:i,primary:a,centerPrimary:o,secondary:s,renderPage:c,factoryFlipped:l,navigation:u,utilityNavigation:d,banner:f,navClearance:p,swipeViews:m,onSwipeView:h,swipeBlocked:g,attention:_={}})=>{let v=_n(),y=WC(m,a,h,{blocked:g,rail:e,dark:a===`darkweb`||v.mode===`dark`}),{ref:b,enabled:x}=y,S=(0,W.useRef)(0),C=e||t,w=(0,W.useRef)(C),T=(0,W.useRef)(0);(0,W.useLayoutEffect)(()=>{let e=b.current,t=C?e:window,n=!1,r=null;if(w.current!==C){let t=S.current,i=T.current,a=()=>{C?e.scrollTop=t:window.scrollTo(0,t)};n=!0,a(),r=requestAnimationFrame(()=>{T.current===i&&a(),S.current=C?e.scrollTop:window.scrollY,n=!1}),w.current=C}let i=()=>{n||(S.current=C?e.scrollTop:window.scrollY)};return t.addEventListener(`scroll`,i,{passive:!0}),()=>{t.removeEventListener(`scroll`,i),r!==null&&cancelAnimationFrame(r)}},[C]);let E=(0,W.useRef)(a);(0,W.useLayoutEffect)(()=>{let e=E.current!==a,t=wS.some(e=>e.id===a||e.id===E.current);E.current=a,e&&t&&(C&&b.current?b.current.scrollTop=0:window.scrollY&&window.scrollTo(0,0),S.current=0,T.current+=1)},[a,C]);let D=!!s,O=D?{"--pane-right":`calc(100vw - var(--fold-left))`}:void 0,k=D?{"--pane-left":`var(--fold-right)`}:void 0,A=(e,t=!1)=>{let n=m?.findIndex(t=>t.id===e)??-1,r=_[e],i=x&&!D&&n>=0?{currentAttention:r,previousAttention:v7(_,m.slice(0,n).map(e=>e.id)),nextAttention:v7(_,m.slice(n+1).map(e=>e.id)),previous:HC(m,e,-1),next:HC(m,e,1),onNavigate:t?void 0:y.navigateAdjacent,focusSource:!t&&y.keyboardLanding?.id===e?y.keyboardLanding.source:null,clearFocus:y.clearKeyboardLanding}:r?.level?{currentAttention:r}:null;return(0,J.jsx)(q7.Provider,{value:i,children:c(e,!0,t)})};return(0,J.jsxs)(rw,{$utility:!!d,$rail:e,$foldSingle:t,$railSide:n,$railInset:r,$mirrored:i,$centerPrimary:o,$swipe:y.eligible,style:!e&&p?{"--app-main-nav-height":p}:void 0,children:[d,f,(0,J.jsxs)(aw,{$rail:e,$foldSingle:t,$centerPrimary:o,$swipe:y.eligible,$fold:D,children:[(0,J.jsxs)(ow,{"data-factory-inverted":l&&a===`game`?``:void 0,$factoryFlipped:l&&a===`game`,ref:b,$foldSingle:t,"data-swipe-views":x?!0:void 0,$darkWeb:a===`darkweb`,$rail:e,$swipe:y.eligible,$center:o,"aria-label":e?`Primary: ${GC[a]}`:void 0,"data-pane":e?`primary`:void 0,"data-view-scrollport":C?``:void 0,style:O,children:[(0,J.jsx)(_C,{swipe:y,renderPreview:e=>A(e,!0),children:A(a)}),(0,J.jsx)(bC,{swipe:y,inset:`var(--tens-page-indicator-bottom)`})]}),D&&(0,J.jsx)(ow,{"data-factory-inverted":l&&s===`game`?``:void 0,$factoryFlipped:l&&s===`game`,$rail:!0,$darkWeb:s===`darkweb`,$ordinaryCompanion:a===`darkweb`&&s!==`darkweb`,"aria-label":`Side: ${GC[s]}`,"data-pane":`side`,"data-view-scrollport":!0,style:k,children:c(s,!1)})]}),e&&i&&(0,J.jsx)(iw,{"aria-hidden":`true`,$right:n===`left`,theme:a===`darkweb`?m9(v):v}),u]})};function cw({strictDisplay:e,displayUpsideDown:t,deviceUpsideDown:n}){return t||!e&&n}function lw({screen:e,orientation:t}=window){let n=e?.orientation?.type;return n?n===`portrait-secondary`:Math.abs(t)===180}function uw({beta:e,gamma:t}){return!Number.isFinite(e)||!Number.isFinite(t)?null:Math.sin(e*Math.PI/180)<=-Math.sqrt(3)/2}function dw({userAgent:e=``,platform:t=``,maxTouchPoints:n=0}){return/iPad/i.test(e)||t===`MacIntel`&&n>1}var fw=p0.getPlatform()===`ios`?m0(`FactoryOrientation`):null;function pw({visible:e,epoch:t,earned:n,onEarn:r}){let[i,a]=(0,W.useState)(!1),[o,s]=(0,W.useState)(null),c=(0,W.useRef)(null),l=(0,W.useRef)(!1),u=(0,W.useRef)({earned:n,onEarn:r});return(0,W.useLayoutEffect)(()=>{u.current={earned:n,onEarn:r}},[n,r]),(0,W.useLayoutEffect)(()=>{if(a(!1),s(null),!e)return;let t=!1,n=!1,r=null,i=null,o=!1,d=!1,f=!1,p=!1,m=l.current||dw(navigator),h,g,_=!1,v,y=navigator.maxTouchPoints>0&&/Android|iPhone|iPod|Mobile/i.test(navigator.userAgent),b=()=>document.visibilityState!==`hidden`,x=()=>{r=null,i=null},S=e=>{x(),o=e,a(e),C()},C=()=>{if(n||u.current.earned||!b())return x();let e=performance.now(),t=!fw&&lw();t&&(l.current=m=!0);let a=h&&e-g<=750,s=cw(fw?{strictDisplay:h?.strictDisplay??!0,displayUpsideDown:a&&h.displayUpsideDown,deviceUpsideDown:a&&h.deviceUpsideDown}:{strictDisplay:m,displayUpsideDown:t,deviceUpsideDown:_})?`real`:o?`simulated`:null;if(!s)return x();i!==s&&(i=s,r=e),e-r>=1e4&&(n=!0,u.current.onEarn())},w=()=>{s(fw?h&&!h.strictDisplay&&!h.motionAvailable?`flip`:null:m?null:!y||f?`flip`:d?null:`check`)},T=()=>{let e=m;C(),!e&&m&&(o&&S(!1),w())},E=e=>{if(!b())return;let t=uw(e);t!==null&&(d||(d=!0,f=!1,p=!1,clearTimeout(v),y&&o&&S(!1),w()),_=t,C())};c.current=async()=>{if(!(t||!b()||(fw?!h||h.strictDisplay||h.motionAvailable:m))){if(fw||!y||f)return S(!o);if(!(d||p)){p=!0;try{let e=window.DeviceOrientationEvent,n=typeof e==`function`&&(typeof e.requestPermission!=`function`||await e.requestPermission()===`granted`);if(t||!b()){p=!1;return}if(n&&!d){v=setTimeout(()=>{p=!1,!d&&b()&&(f=!0,S(!0)),w()},1200);return}n||(f=!0,S(!0))}catch{!t&&b()&&(f=!0,S(!0))}p=!1,t||w()}}};let D=e=>{e.key===`Escape`&&o&&!e.defaultPrevented&&(e.preventDefault(),S(!1))},O=()=>{x(),g=void 0,_=!1,!b()&&o&&S(!1)},k=()=>{x(),g=void 0,_=!1,o&&S(!1)};document.addEventListener(`visibilitychange`,O),window.addEventListener(`pagehide`,k),window.addEventListener(`keydown`,D),window.addEventListener(`deviceorientation`,E),window.addEventListener(`orientationchange`,T);let A=window.screen?.orientation;A?.addEventListener?.(`change`,T);let j=!1,M=async()=>{if(!b())return x();if(!fw)return T();if(!(h&&(n||u.current.earned))){if(j)return C();j=!0;try{let e=await fw.read();if(t||!b())return;let n=performance.now();(g===void 0||n-g>750)&&x();let r=!h||e.strictDisplay!==h.strictDisplay||e.motionAvailable!==h.motionAvailable;h=e,g=n,r&&(o&&(e.strictDisplay||e.motionAvailable)&&S(!1),w()),C()}catch{x()}finally{j=!1}}};w(),M();let N=setInterval(M,200);return()=>{t=!0,c.current=null,clearInterval(N),clearTimeout(v),document.removeEventListener(`visibilitychange`,O),window.removeEventListener(`pagehide`,k),window.removeEventListener(`keydown`,D),window.removeEventListener(`deviceorientation`,E),window.removeEventListener(`orientationchange`,T),A?.removeEventListener?.(`change`,T),fw&&fw.stop().catch(()=>{})}},[e,t]),{flipped:e&&i,control:e?o:null,toggle:()=>c.current?.()}}var mw=`tens_daily_thought`,hw=[`I tried to tell a joke about compression. Long story short.`,`The cloud leaked. Now it’s called rain.`,`Binary jokes have two outcomes: you get them, or you don’t.`,`I asked the server for a joke. It said it was all out of requests.`,`I told the disk a secret. It promised to keep it under wraps and over writes.`,`A bit walked into a bar. It ordered a byte to eat.`,`I told my computer it needed a break. It opened another tab.`,`I bought a used keyboard. The previous owner left no space.`,`The calculator broke up with its partner. Things just didn’t add up.`,`I would make a DNS joke, but it might take a while to resolve.`,`The programmer went camping to get away from all the bugs.`,`My clock has been putting in extra hours. It’s about time.`,`The router tried stand-up. It lost the room when the connection dropped.`,`My backup has my back. It’s the only file I trust behind me.`,`My monitor and I see things differently. It has a better resolution.`,`The easiest way to talk to a computer is bit by bit.`],gw=e=>Date.UTC(e.getFullYear(),e.getMonth(),e.getDate())/864e5,_w=e=>{try{return JSON.parse(e.getItem(mw))}catch{return null}},vw=(e,t=null)=>{try{let n=_w(t??window.localStorage);return n?.day===e&&typeof n.thought==`string`?n.thought:null}catch{return null}},yw=(e,t=null)=>{try{t??=window.localStorage;let n=_w(t);if(Number.isInteger(n?.day)&&n.day>=e)return null;let r=((Number.isInteger(n?.index)&&n.index>=0?n.index:-1)+1)%hw.length,i=hw[r];return t.setItem(mw,JSON.stringify({day:e,index:r,thought:i})),i}catch{return null}},bw=({claim:e,skip:t,signal:n,native:r=!1,getLocks:i=()=>navigator.locks})=>{let a=()=>{n.aborted||(r?e():t())};if(!n.aborted){try{let t=i();if(typeof t?.request==`function`)return t.request(mw,{signal:n},()=>{n.aborted||e()}).catch(a)}catch{}a()}},xw=750,Sw=1e4,Cw=K.aside`
  background: ${e=>e.theme.color.surfaceRaised};
  border: 1px solid ${e=>e.theme.color.borderStrong};
  border-radius: ${e=>e.theme.radius.lg};
  box-shadow: ${e=>e.theme.shadow.md};
  color: ${e=>e.theme.color.text};
  display: flex;
  gap: ${e=>e.theme.space.sm};
  inline-size: min(21rem, calc(100% - 2rem));
  /* Keep the title, first balance, and the fixed Purge meter and navigation readable. */
  inset-block-end: calc(${e=>e.$bottomClearance??`var(--app-main-nav-height, calc(4.25rem + env(safe-area-inset-bottom)))`} + ${e=>e.$reserveMeter?`3.15rem`:`0.65rem`});
  inset-inline-start: ${e=>e.$rail?`auto`:`50%`};
  inset-inline-end: ${e=>e.$rail?`calc(1rem + ${e.$rightInset??`env(safe-area-inset-right, 0px)`})`:`auto`};
  padding: ${e=>e.theme.space.md} ${e=>e.theme.space.sm} ${e=>e.theme.space.md} ${e=>e.theme.space.lg};
  pointer-events: none;
  position: fixed;
  transform: ${e=>e.$rail?`none`:`translateX(-50%)`};
  z-index: 850;
`,ww=K.div`
  flex: 1;
  min-inline-size: 0;
  padding-block: 0.15rem;
`,Tw=K.p`
  color: ${e=>e.theme.color.accent};
  font-size: 0.75rem;
  font-weight: 650;
  letter-spacing: 0.04em;
  margin: 0 0 ${e=>e.theme.space.xs};
  text-transform: uppercase;
`,Ew=K.p`
  font-size: 0.925rem;
  line-height: 1.35;
  margin: 0;
`,Dw=K.button`
  align-self: flex-start;
  background: transparent;
  border: 0;
  border-radius: ${e=>e.theme.radius.md};
  color: ${e=>e.theme.color.textMuted};
  cursor: pointer;
  flex: none;
  font: inherit;
  min-block-size: max(44px, 2.75rem);
  min-inline-size: max(44px, 2.75rem);
  pointer-events: auto;

  &:hover { background: ${e=>e.theme.color.surfaceSunken}; }
  &:focus-visible { outline: 2px solid ${e=>e.theme.color.accent}; }
`,Ow=()=>document.visibilityState===`visible`?gw(new Date):null,kw=({eligible:e,bottomClearance:t,rail:n,rightInset:r,reserveMeter:i})=>{let[a,o]=(0,W.useState)(Ow),[s,c]=(0,W.useState)(null),[l,u]=(0,W.useState)(null),[d,f]=(0,W.useState)(!1),p=e&&a!==null&&l!==a&&s===null,m=ha(p||!!s);(0,W.useEffect)(()=>{let e=()=>{o(Ow()),document.visibilityState!==`visible`&&(c(null),f(!1))};return document.addEventListener(`visibilitychange`,e),window.addEventListener(`pageshow`,e),()=>{document.removeEventListener(`visibilitychange`,e),window.removeEventListener(`pageshow`,e)}},[]);let h=(0,W.useEffectEvent)(t=>{e&&Ow()===t&&!ma()&&(u(t),c(yw(t)))});(0,W.useEffect)(()=>{if(!p||m)return;let e=new AbortController,t=window.setTimeout(()=>{Ow()!==a||ma()||bw({claim:()=>h(a),skip:()=>u(a),signal:e.signal,native:!1})},xw);return()=>{window.clearTimeout(t),e.abort()}},[p,m,a]),(0,W.useEffect)(()=>{if(!s)return;if(!e||m){c(null),f(!1);return}if(d)return;let t=window.setTimeout(()=>c(null),Sw);return()=>window.clearTimeout(t)},[s,e,m,d]);let g=!!(s&&e&&!m);return(0,J.jsxs)(J.Fragment,{children:[(0,J.jsx)(ua,{"aria-live":`polite`,"aria-atomic":`true`,children:g?`Thought for the day: ${s}`:``}),g&&(0,J.jsxs)(Cw,{$bottomClearance:t,$rail:n,$rightInset:r,$reserveMeter:i,"aria-label":`Thought for the day`,"data-daily-thought":!0,children:[(0,J.jsxs)(ww,{children:[(0,J.jsx)(Tw,{children:`Thought for the day`}),(0,J.jsx)(Ew,{children:s})]}),(0,J.jsx)(Dw,{"aria-label":`Dismiss thought for the day`,onFocus:()=>f(!0),onBlur:()=>f(!1),onClick:()=>{f(!1),c(null)},type:`button`,children:`×`})]})]})},Aw=`tens_thought_first_session_started`;function jw(e){let[t]=(0,W.useState)(e),[n,r]=(0,W.useState)(!1),i=(0,W.useRef)(!1);return(0,W.useEffect)(()=>{let e=()=>{let e=document.visibilityState===`visible`;if(e!==i.current&&(i.current=e,e))try{let e=window.localStorage,n=e.getItem(Aw)===`1`;n||e.setItem(Aw,`1`),(t||n)&&r(!0)}catch{}},n=()=>{i.current=!1};return e(),document.addEventListener(`visibilitychange`,e),window.addEventListener(`pagehide`,n),window.addEventListener(`pageshow`,e),()=>{document.removeEventListener(`visibilitychange`,e),window.removeEventListener(`pagehide`,n),window.removeEventListener(`pageshow`,e)}},[t]),n}var Mw=!1,Nw=0,Pw=0,Fw=Date.now(),Iw=e=>{Pw+=Math.max(0,e-Fw),Fw=e},Lw=(e=Date.now())=>(Iw(e),{playing:Mw,revision:Nw,activeMs:Pw}),Rw=1e4,zw=400,Bw=100,Vw=K.div`
  align-items: center;
  background: rgba(0, 0, 0, 0.6);
  bottom: 0;
  display: flex;
  justify-content: center;
  left: 0;
  opacity: ${e=>+!e.$fading};
  padding: calc(1.5rem + env(safe-area-inset-top)) calc(1rem + env(safe-area-inset-right))
    calc(1.5rem + env(safe-area-inset-bottom)) calc(1rem + env(safe-area-inset-left));
  position: fixed;
  right: 0;
  top: 0;
  transition: opacity ${zw}ms ease;
  z-index: 900;

  @media (prefers-reduced-motion: reduce) {
    transition: none;
  }
`,Hw=K(G9).attrs({$raised:!0})`
  align-items: stretch;
  gap: ${e=>e.theme.space.md};
  max-block-size: 100%;
  max-inline-size: 24rem;
  min-block-size: 0;
  overflow-wrap: anywhere;
  overflow-y: auto;
  overscroll-behavior: contain;
  text-align: center;
  width: 100%;
`,Uw=K.h2`
  color: ${e=>e.theme.color.text};
  font-family: ${e=>e.theme.font.display};
  font-size: ${e=>e.theme.type.scale.lg.size};
  line-height: ${e=>e.theme.type.scale.lg.lineHeight};
  margin: 0;
`,Ww=K.dl`
  display: grid;
  gap: ${e=>e.theme.space.sm};
  grid-template-columns: repeat(2, minmax(0, 1fr));
  margin: 0;
`,Gw=K.div`
  background: ${e=>e.theme.color.surfaceSunken};
  border-radius: ${e=>e.theme.radius.md};
  display: flex;
  flex-direction: column;
  gap: 0.15rem;
  padding: 0.55rem 0.5rem;

  dt {
    color: ${e=>e.theme.color.textMuted};
    font-size: ${e=>e.theme.type.scale.sm.size};
    font-weight: 600;
  }

  dd {
    color: ${e=>e.theme.color.text};
    font-family: ${e=>e.theme.font.display};
    font-size: ${e=>e.theme.type.scale.xl.size};
    font-variant-numeric: ${e=>e.theme.type.numeric};
    font-weight: 700;
    line-height: ${e=>e.theme.type.scale.xl.lineHeight};
    margin: 0;
  }
`,Kw=K.div`
  display: flex;
  flex-direction: column;
  gap: 0.3rem;
`,qw=K.div`
  background: ${e=>e.theme.color.surfaceSunken};
  border-radius: 999px;
  height: 0.5rem;
  overflow: hidden;
`,Jw=K.div`
  background: ${e=>e.$full?e.theme.color.good:e.theme.color.accent};
  border-radius: inherit;
  height: 100%;
  width: ${e=>e.$percent}%;
`,Yw=K.p`
  color: ${e=>e.theme.color.text};
  font-size: ${e=>e.theme.type.scale.md.size};
  line-height: ${e=>e.theme.type.scale.md.lineHeight};
  margin: 0;
`,Xw=K.p`
  color: ${e=>e.theme.color.textMuted};
  font-size: ${e=>e.theme.type.scale.sm.size};
  line-height: ${e=>e.theme.type.scale.sm.lineHeight};
  margin: 0;
`,Zw=K.div`
  display: flex;
  flex-direction: column;
  gap: ${e=>e.theme.space.sm};
`,Qw=K(aa)`
  flex-direction: column;
  font-size: 1.05em;
  gap: 0.1rem;
  padding: 0.7em 0.9em;
  width: 100%;
`,$w=K.span`
  font-size: 0.8em;
  font-weight: 500;
`,eT=K(aa)`
  width: 100%;
`,tT={busy:`A video is already loading. Try again in a moment.`,load_failed:`No video is available right now. Try again later.`,failed_to_show:`The video couldn’t play. Try again later.`,ads_unavailable:`No video is available right now. Try again later.`},nT=new Set(Object.keys(tT)),rT=Math.round(li*100),iT=e=>!!(e?.adFree||e?.removeAds),aT=({offlineProgress:e,dismissOfflineProgress:t,claimOfflineAdReward:n,capRaisable:r=!1,requiredChoice:i=!1,onRewardPending:a,monetization:o=K4()})=>{let s=_n(),[c,l]=(0,W.useState)(null),[u,d]=(0,W.useState)(!1),[f,p]=(0,W.useState)(`unavailable`),[m,h]=(0,W.useState)(!1),[g,_]=(0,W.useState)(null),[v,y]=(0,W.useState)(!1),[b,x]=(0,W.useState)(100),[S,C]=(0,W.useState)(!1),[w,T]=(0,W.useState)(null),E=c!==null,D=(0,W.useRef)(null),O=(0,W.useRef)(null);(0,W.useLayoutEffect)(()=>{},[c]),J9({active:!!e&&!0,modalRef:D,initialFocusRef:O,onEscape:()=>{!i&&!E&&t()}});let k=e?xu(e.elapsedRealSeconds,e.capSeconds):0,A=!!n&&!!e&&!e.rewardClaimed&&k>0,j=A&&(o.adsAvailable&&!S||u);if((0,W.useEffect)(()=>{if(!e||!o.adsAvailable||!o.adsBlockedByConsent)return;let t=!0;return o.adsBlockedByConsent().then(e=>{t&&C(e)}).catch(()=>{}),()=>{t=!1}},[e,o]),(0,W.useEffect)(()=>{if(!A)return;let e=!0,t=0,n=n=>{let r=++t;n&&d(iT(n)),iT(n)?p(`owned`):(o.getEntitlements?.().then(n=>{e&&r===t&&d(iT(n))}).catch(()=>{}),o.adsAvailable&&o.getRemoveAdsOffer&&o.getRemoveAdsOffer().then(n=>{e&&r===t&&p(n)}).catch(()=>{}))},r=o.subscribeEntitlements?.(t=>{e&&n(t)});return n(),()=>{e=!1,r?.()}},[A,o]),(0,W.useEffect)(()=>{if(!e)return;let t=Date.now();_({start:t,end:t+Rw}),y(!1),x(100),h(!1),T(null)},[e]),(0,W.useEffect)(()=>{if(E||!e)return;let t=Date.now();_(e=>e&&{start:t,end:t+Rw})},[E,e]),(0,W.useEffect)(()=>{if(i||!e||!g||v||E)return;let{start:t,end:n}=g,r=n-t,a=()=>{let e=n-Date.now();e<=0?(x(0),y(!0)):x(Math.round(e/r*100))};a();let o=setInterval(a,Bw);return()=>clearInterval(o)},[e,g,v,E,i]),(0,W.useEffect)(()=>{if(i||!v||E)return;let e=setTimeout(t,zw);return()=>clearTimeout(e)},[v,E,t,i]),!e)return null;let{elapsedRealSeconds:M,effectiveSeconds:N,capSeconds:P,rewardClaimed:F}=e,ee=Number.isFinite(P)&&M>P,I=ee?P:M,L=F||I<=0?100:Math.min(100,Math.round(N/I*100)),R=async()=>{let t=e;y(!1),T(null),l(`video`),a?.(!0);try{let e=await o.showRewarded(`offline_full_speed`);e.rewarded?await n(t):e.reason===`consent_unavailable`?!o.adsBlockedByConsent||await o.adsBlockedByConsent().catch(()=>!1)?C(!0):T(tT.load_failed):nT.has(e.reason)&&T(tT[e.reason]??tT.load_failed)}catch{T(tT.load_failed)}finally{a?.(!1),l(null)}},z=async()=>{y(!1),h(!1),l(`purchase`);try{let e=await o.purchase(`removeAds`);e.ok&&e.entitlements?.removeAds?(d(!0),p(`owned`)):e.cancelled||h(!0)}catch{h(!0)}finally{l(null)}},te=e=>{!i&&e.target===e.currentTarget&&!E&&t()},ne=i?null:(0,J.jsx)(ua,{role:`progressbar`,"aria-label":`Time until this notice auto-dismisses`,"aria-valuenow":b,"aria-valuemin":0,"aria-valuemax":100});return(0,J.jsx)(Vw,{"data-modal-viewport":!0,"data-nav-overlay":!0,$fading:v,onClick:te,children:(0,J.jsxs)(Hw,{ref:D,role:`dialog`,"aria-modal":`true`,"aria-label":`offline progress notice`,tabIndex:-1,children:[(0,J.jsx)(Uw,{ref:O,tabIndex:-1,children:`💤 Resumed from sleep`}),(0,J.jsxs)(Ww,{children:[(0,J.jsxs)(Gw,{children:[(0,J.jsx)(`dt`,{children:`Away`}),(0,J.jsx)(`dd`,{children:Cu(M)})]}),(0,J.jsxs)(Gw,{children:[(0,J.jsx)(`dt`,{children:i?`Available progress`:`Progress made`}),(0,J.jsx)(`dd`,{children:Cu(N)})]})]}),(0,J.jsxs)(Kw,{children:[(0,J.jsx)(qw,{"aria-label":`Offline progress speed`,"aria-valuemax":100,"aria-valuemin":0,"aria-valuenow":L,role:`meter`,children:(0,J.jsx)(Jw,{$full:L>=100,$percent:L})}),(0,J.jsx)(Yw,{children:i?`Ready to catch up at ${L}% speed.`:F?`Caught up at 100% speed with the bonus.`:`Caught up at ${L}% speed.`})]}),ee&&(0,J.jsxs)(Xw,{children:[`Sleep mode covers up to `,Cu(P),` away.`,r?` Raise the cap in Upgrades → Prestige.`:``]}),(0,J.jsxs)(Zw,{children:[j&&(0,J.jsxs)(Qw,{"aria-label":u?`Claim 100% speed for your time away, without a video`:`Watch a video for 100% speed on your time away`,disabled:E,onClick:R,title:u?`Claim the bonus without a video. If you leave it, you keep ${rT}%.`:`Watch a short video for 100% speed. If you leave it, you keep ${rT}%.`,type:`button`,variant:`primary`,$progress:b,$progressColor:s.color.borderStrong,children:[c===`video`?u?`Claiming…`:`Loading video…`:u?`⚡ Claim 100% speed`:`▶ Watch a video for 100% speed`,!E&&(0,J.jsxs)($w,{children:[`+`,Cu(k),` more progress · or keep `,rT,`%`,!1]}),ne]}),(i||!j)&&(0,J.jsxs)(eT,{"aria-label":i?`Continue at ${L}% speed`:`Continue: dismiss offline progress notice`,disabled:E,variant:i&&!j?`primary`:`neutral`,onClick:t,title:i?`Commit the selected offline progress`:`Close this notice`,type:`button`,$progress:b,$progressColor:s.color.textFaint,children:[i?`Continue at ${L}%`:`Continue`,ne]}),!i&&j&&f===`available`&&(0,J.jsx)(aa,{disabled:E,onClick:z,type:`button`,variant:`ghost`,children:c===`purchase`?`Opening Store…`:`Remove ads`})]}),w&&(0,J.jsx)(Xw,{role:`status`,children:w}),m&&(0,J.jsx)(Xw,{role:`alert`,children:`Couldn’t complete the purchase. Please try again.`})]})})},oT=K.div`
  align-items: center;
  background: rgba(0, 0, 0, 0.82);
  bottom: 0;
  display: flex;
  justify-content: center;
  left: 0;
  padding: calc(1.5rem + env(safe-area-inset-top)) calc(1rem + env(safe-area-inset-right))
    calc(1.5rem + env(safe-area-inset-bottom)) calc(1rem + env(safe-area-inset-left));
  position: fixed;
  right: 0;
  top: 0;
  z-index: 960;
`,sT=K(G9)`
  align-items: stretch;
  display: flex;
  flex-direction: column;
  gap: ${e=>e.theme.space.md};
  max-block-size: 100%;
  max-inline-size: 26rem;
  min-block-size: 0;
  overflow-wrap: anywhere;
  overflow-y: auto;
  overscroll-behavior: contain;
  text-align: center;
  width: 100%;
`,cT=K.h2`
  color: ${e=>e.theme.color.text};
  font-family: ${e=>e.theme.font.display};
  font-size: ${e=>e.theme.type.scale.lg.size};
  margin: 0;
`,lT=K.p`
  color: ${e=>e.theme.color.textMuted};
  margin: 0;
  text-align: left;
`,uT=({onDismiss:e})=>{let t=(0,W.useRef)(null),n=(0,W.useRef)(null),r=(0,W.useId)(),i=(0,W.useId)();return J9({active:!0,modalRef:t,initialFocusRef:n}),(0,J.jsx)(oT,{ref:t,"data-modal-viewport":!0,role:`dialog`,"aria-modal":`true`,"aria-labelledby":r,"aria-describedby":i,tabIndex:-1,children:(0,J.jsxs)(sT,{$raised:!0,children:[(0,J.jsx)(cT,{id:r,ref:n,tabIndex:-1,children:`Progress not compatible`}),(0,J.jsx)(lT,{id:i,children:`This progress is from an older version of TENS and can no longer be loaded. It has been cleared so you can start fresh from the Byte Foundry.`}),(0,J.jsx)(aa,{type:`button`,variant:`prestige`,"aria-label":`Start fresh`,onClick:e,children:`Start fresh`})]})})},dT=`tens_whats_new_seen`,fT=/^\d+\.\d+\.\d+$/,pT=(e=null)=>{try{let t=(e??window.localStorage).getItem(dT);return fT.test(t??``)?t:null}catch{return null}},mT=(e,t=null)=>{try{(t??window.localStorage).setItem(dT,e)}catch{}},hT=(e,t)=>e!=null&&E2(e,t)>=0,gT=(e,{seen:t,current:n,hasPlayed:r})=>hT(t,n)||t==null&&!r?[]:e.filter(e=>E2(e.version,n)<=0&&(t==null?e.version===n:E2(e.version,t)>0)),_T=(e,{itemLimit:t=6,versionLimit:n=3}={})=>{let r=t,i=0,a=[];e.forEach((e,t)=>{let o=[];for(let a of e.sections){if(i+=a.items.length,t>=n||r<=0)continue;let e=a.items.slice(0,r);r-=e.length,e.length&&o.push({...a,items:e})}o.length&&a.push({...e,sections:o})});let o=a.reduce((e,t)=>e+t.sections.reduce((e,t)=>e+t.items.length,0),0);return{entries:a,more:i-o}},vT=()=>U2(()=>import(`./_virtual_tens-changelog-D6DWRt90.js`).then(e=>e.default),[]),yT=12,bT=K.div`
  align-items: center;
  background: rgba(0, 0, 0, 0.72);
  inset: 0;
  display: flex;
  justify-content: center;
  padding: calc(1.5rem + env(safe-area-inset-top)) calc(1rem + env(safe-area-inset-right))
    calc(1.5rem + env(safe-area-inset-bottom)) calc(1rem + env(safe-area-inset-left));
  position: fixed;
  z-index: 950;
`,xT=K(G9)`
  gap: ${e=>e.theme.space.lg};
  max-block-size: 100%;
  max-inline-size: 28rem;
  min-block-size: 0;
  overflow-wrap: anywhere;
  overflow-y: auto;
  overscroll-behavior: contain;
  width: 100%;
`,ST=K.header`
  display: grid;
  flex: none;
  gap: ${e=>e.theme.space.xs};
  text-align: center;
`,CT=K.p`
  color: ${e=>e.theme.color.accent};
  font-size: ${e=>e.theme.type.scale.xs.size};
  font-weight: 650;
  letter-spacing: 0.06em;
  margin: 0;
  text-transform: uppercase;
`,wT=K.h2`
  color: ${e=>e.theme.color.text};
  font-family: ${e=>e.theme.font.display};
  font-size: ${e=>e.theme.type.scale.lg.size};
  margin: 0;
`,TT=K.div`
  display: grid;
  gap: ${e=>e.theme.space.lg};
  min-block-size: min(4.5rem, 25dvh);
  overflow-y: auto;
  overscroll-behavior: contain;

  &:focus-visible { outline: 2px solid ${e=>e.theme.color.accent}; outline-offset: -2px; }
`,ET=K.section`
  display: grid;
  gap: ${e=>e.theme.space.sm};

  & + & {
    border-top: 1px solid ${e=>e.theme.color.border};
    padding-top: ${e=>e.theme.space.lg};
  }
`,DT=K.h3`
  align-items: baseline;
  display: flex;
  font-size: ${e=>e.theme.type.scale.md.size};
  gap: ${e=>e.theme.space.sm};
  justify-content: space-between;
  margin: 0;

  small {
    color: ${e=>e.theme.color.textMuted};
    font-size: ${e=>e.theme.type.scale.sm.size};
    font-weight: 400;
  }
`,OT=K.div`
  display: grid;
  gap: ${e=>e.theme.space.xs};
`,kT=K.h4`
  color: ${e=>e.theme.color[e.$tone]??e.theme.color.textMuted};
  font-size: ${e=>e.theme.type.scale.xs.size};
  font-weight: 650;
  letter-spacing: 0.05em;
  margin: 0;
  text-transform: uppercase;
`,AT=K.ul`
  color: ${e=>e.theme.color.text};
  display: grid;
  font-size: ${e=>e.theme.type.scale.md.size};
  gap: ${e=>e.theme.space.sm};
  line-height: ${e=>e.theme.type.scale.md.lineHeight};
  margin: 0;
  padding-inline-start: 1.1rem;

  ul {
    color: ${e=>e.theme.color.textMuted};
    font-size: ${e=>e.theme.type.scale.sm.size};
    gap: ${e=>e.theme.space.xs};
    line-height: ${e=>e.theme.type.scale.sm.lineHeight};
    margin-top: ${e=>e.theme.space.xs};
  }
`,jT=K.p`
  color: ${e=>e.theme.color.textMuted};
  font-size: ${e=>e.theme.type.scale.sm.size};
  margin: 0;
  text-align: center;
`,MT=K.div`
  display: flex;
  flex: none;
  flex-wrap: wrap;
  gap: ${e=>e.theme.space.sm};

  > button {
    flex: 1 1 8rem;
    min-width: 0;
  }
`,NT={Added:`accent`,Changed:`info`,Fixed:`good`,Removed:`warn`},PT=e=>{if(!e)return null;let t=new Date(`${e}T00:00:00Z`);return Number.isNaN(t.getTime())?null:t.toLocaleDateString(void 0,{day:`numeric`,month:`short`,year:`numeric`,timeZone:`UTC`})},FT=({entry:e,showHeading:t=!0})=>(0,J.jsxs)(ET,{"aria-label":`Version ${e.version}`,children:[t&&(0,J.jsxs)(DT,{children:[(0,J.jsxs)(`span`,{children:[`Version `,e.version]}),e.date&&(0,J.jsx)(`small`,{children:PT(e.date)})]}),e.sections.map(e=>(0,J.jsxs)(OT,{children:[(0,J.jsx)(kT,{$tone:NT[e.kind],children:e.label}),(0,J.jsx)(AT,{children:e.items.map(e=>(0,J.jsxs)(`li`,{children:[e.text,e.details?.length>0&&(0,J.jsx)(AT,{as:`ul`,children:e.details.map(e=>(0,J.jsx)(`li`,{children:e},e))})]},e.text))})]},e.kind))]}),IT=({loader:e})=>{let[t,n]=(0,W.useState)(null),[r,i]=(0,W.useState)(!1),[a,o]=(0,W.useState)(yT);return(0,W.useEffect)(()=>{let t=!0;return e().then(e=>{t&&n(e)},()=>{t&&i(!0)}),()=>{t=!1}},[e]),r?(0,J.jsx)(jT,{role:`status`,children:`Couldn’t load the changelog. Try again later.`}):t?(0,J.jsxs)(J.Fragment,{children:[t.slice(0,a).map(e=>(0,J.jsx)(FT,{entry:e},e.version)),a<t.length&&(0,J.jsx)(aa,{type:`button`,variant:`neutral`,onClick:()=>o(e=>e+yT),children:`Show older updates`})]}):(0,J.jsx)(jT,{role:`status`,children:`Loading…`})},LT=({version:e,entries:t=[],more:n=0,initialView:r=`recent`,onClose:i,loader:a=vT})=>{let[o,s]=(0,W.useState)(r),c=(0,W.useId)(),l=k0(),u=(0,W.useRef)(null),d=(0,W.useRef)(null),f=(0,W.useRef)(null);J9({active:!0,modalRef:u,initialFocusRef:d,onEscape:i}),(0,W.useEffect)(()=>{d.current?.focus({preventScroll:!0}),f.current?.scrollTo?.(0,0)},[o]);let p=o===`full`,m=t.length===1;return(0,D0.createPortal)((0,J.jsx)(bT,{ref:u,role:`dialog`,tabIndex:-1,"aria-modal":`true`,"aria-labelledby":c,"data-whats-new":!0,"data-modal-viewport":!0,onClick:e=>{e.target===e.currentTarget&&i?.()},children:(0,J.jsxs)(xT,{$raised:!0,children:[(0,J.jsxs)(ST,{children:[(0,J.jsx)(CT,{children:p?`Changelog`:`What’s new`}),(0,J.jsx)(wT,{id:c,ref:d,tabIndex:-1,children:p?`Every update to Tens`:`Version ${e}`})]}),(0,J.jsxs)(TT,{ref:f,role:`region`,"aria-label":`Release notes`,tabIndex:0,children:[p?(0,J.jsx)(IT,{loader:a}):t.map(t=>(0,J.jsx)(FT,{entry:t,showHeading:!m||t.version!==e},t.version)),!p&&n>0&&(0,J.jsxs)(jT,{children:[`And `,n,` more `,n===1?`change`:`changes`,` in the full changelog.`]})]}),(0,J.jsx)(MT,{children:p?(0,J.jsxs)(J.Fragment,{children:[r!==`full`&&(0,J.jsx)(aa,{type:`button`,variant:`neutral`,onClick:()=>s(`recent`),children:`Back`}),(0,J.jsx)(aa,{type:`button`,variant:`primary`,onClick:()=>i?.(),children:`Close`})]}):(0,J.jsxs)(J.Fragment,{children:[(0,J.jsx)(aa,{type:`button`,variant:`neutral`,onClick:()=>s(`full`),children:`See full changelog`}),(0,J.jsx)(aa,{type:`button`,variant:`primary`,onClick:()=>i?.(),children:`Got it`})]})})]})}),l)},RT=1200,zT=({eligible:e,hasPlayed:t,isolated:n=!1,version:r=O4,loader:i=vT})=>{let[a,o]=(0,W.useState)(()=>hT(pT(),r)),[s,c]=(0,W.useState)(null);(0,W.useEffect)(()=>{!n&&!t&&pT()==null&&(mT(r),o(!0))},[n,t,r]);let l=e&&!n&&!a&&!s,u=ha(l);return(0,W.useEffect)(()=>{if(!l||u)return;let e=!0,n=window.setTimeout(()=>{i().then(n=>{if(!e||ma())return;let i=gT(n,{seen:pT(),current:r,hasPlayed:t});i.length===0?(mT(r),o(!0)):c(_T(i))},()=>{e&&o(!0)})},RT);return()=>{e=!1,window.clearTimeout(n)}},[l,u,i,r,t]),s?(0,J.jsx)(LT,{version:r,entries:s.entries,more:s.more,loader:i,onClose:()=>{mT(r),o(!0),c(null)}}):null},BT=K.section`
  display: grid;
  gap: ${e=>e.theme.space.xs};
  border-top: 1px solid ${e=>e.theme.color.border};
  color: ${e=>e.theme.color.textMuted};
  padding: 0.6rem 0.75rem;
  font-size: ${e=>e.theme.type.scale.sm.size};

  &[hidden] { display: none; }

  label { color: ${e=>e.theme.color.text}; font-weight: 600; }
  input { width: 100%; margin: 0; accent-color: ${e=>e.theme.color.accent}; }
  button {
    background-color: color-mix(in srgb, ${e=>e.theme.color.surfaceSunken} 45%, ${e=>e.theme.color.surface});
    border-width: 1px;
    border-color: color-mix(in srgb, currentColor 45%, transparent);
  }
`,VT=K.div`
  display: flex;
  justify-content: space-between;
  align-items: center;
  gap: ${e=>e.theme.space.sm};
  font-variant-numeric: tabular-nums;
`,HT=[`ArrowLeft`,`ArrowRight`,`ArrowDown`,`ArrowUp`,`Home`,`End`,`PageDown`,`PageUp`],UT=e=>`${e}× / ${Number((1/e).toFixed(3))}×`;function WT({state:e,speed:t,maximum:n,id:r,hidden:i,label:a=`Foundry speed`,followsDataStream:o,onSave:s,onFollowDataStream:c}){let[l,u]=(0,W.useState)(null),[d,f]=(0,W.useState)(Date.now),p=Nd(e,d),m=`${r}-slider`,h=`${r}-cooldown`,g=`${r}-speed-hint`,_=l??Math.round(t),v=l!=null&&l!==t,y=p>0,b=e=>{l==null&&_!==t&&u(e.currentTarget.valueAsNumber)};return(0,W.useEffect)(()=>{if(!y)return;let e=window.setInterval(()=>f(Date.now()),1e3);return()=>window.clearInterval(e)},[y]),(0,J.jsxs)(BT,{id:r,hidden:i,"aria-label":a,children:[(0,J.jsxs)(VT,{children:[(0,J.jsx)(`label`,{htmlFor:m,children:a}),(0,J.jsxs)(`span`,{children:[o?`Data Stream ·`:`Active`,` `,UT(t)]})]}),(0,J.jsx)(`input`,{id:m,type:`range`,min:1,max:n,step:1,value:_,"aria-valuetext":UT(_),"aria-describedby":y?`${g} ${h}`:g,disabled:y,onClick:b,onKeyUp:e=>{HT.includes(e.key)&&b(e)},onChange:e=>u(Number(e.target.value))}),(0,J.jsx)(`span`,{id:g,children:(l??t)===1?`Fills steadily and reaches full sooner.`:`Fills faster when empty, slower near full.`}),v&&(0,J.jsxs)(VT,{children:[(0,J.jsxs)(`span`,{children:[`Pending `,UT(l)]}),(0,J.jsx)(aa,{variant:`primary`,disabled:y,onClick:()=>s(l),children:`Apply`})]}),!v&&!y&&c&&(0,J.jsx)(VT,{children:(0,J.jsx)(aa,{onClick:c,children:`Use Data Stream speed`})}),y&&(0,J.jsxs)(`span`,{id:h,children:[`Cooldown `,Cu(Math.ceil(p))]})]})}var GT={burst:`Turbo`,standard:`Balanced`,sustain:`Eco`},KT=e=>n_(e)>0,qT=e=>KT(e),JT=(e,t)=>t<n_(e),YT=(e,t)=>t<=n_(e),XT=(e,t=0)=>{let n=Zg(e).filter(e=>e.queue[0]>t);if(n.length===0)return null;let r=n.map(e=>{let t=e.queue.length-1,n=e.remainingSeconds+t*Xr[e.type].durationSeconds;return`${GT[e.type]??e.type} ×${Xr[e.type].multiplier} (${Cu(n)} left${t>0?`, ${t} queued`:``})`});return`Boosted ×${t_(e,t+1)} production by Compute Boosts — ${r.join(` + `)}`},ZT=G`
  --boost-glow: ${e=>e.theme.color.warn};
  box-shadow: 0 0 0 1px var(--boost-glow), 0 0 10px 1px var(--boost-glow);
  animation: ${Mn`
  0%, 100% { box-shadow: 0 0 0 1px var(--boost-glow), 0 0 6px 0 var(--boost-glow); }
  50% { box-shadow: 0 0 0 1px var(--boost-glow), 0 0 14px 2px var(--boost-glow); }
`} 2s ease-in-out infinite;

  @media (prefers-reduced-motion: reduce) {
    animation: none;
  }
`,QT=K.div`
  display: flex;
  flex-direction: column;
  align-items: stretch;
  gap: 6px;
  width: 100%;
`,$T=K.div`
  align-items: center;
  column-gap: ${e=>e.theme.space.sm};
  display: grid;
  grid-template-columns: 3.4rem minmax(0, 1fr);
  width: 100%;
`,eE=K.span`
  color: ${e=>e.theme.color.textMuted};
  font-size: 0.72rem;
  font-variant-numeric: tabular-nums;
  font-weight: 600;
  overflow: hidden;
  text-align: right;
  text-overflow: ellipsis;
  white-space: nowrap;
`,tE=K.p`
  margin: 0;
  width: 100%;
  text-align: center;
  font-size: ${e=>e.theme.type.scale.xs.size};
  color: ${e=>e.theme.color.accent};
`,nE=K.div`
  display: flex;
  flex-wrap: nowrap;
  gap: 4px;
  justify-content: space-between;
  width: 100%;
`,rE=Mn`
  0%, 100% { filter: brightness(1); }
  50% { filter: brightness(1.25); }
`,iE=e=>e.$activeKind===`rebuild`?e.theme.color.warn:e.theme.color.violet,aE=Mn`
  0%, 100% { box-shadow: 0 0 0 1px var(--disk-glow), 0 0 6px 1px var(--disk-glow); }
  50% { box-shadow: 0 0 0 1px var(--disk-glow), 0 0 14px 4px var(--disk-glow); }
`,oE=K.div.attrs(e=>({style:e.$activeKind?{background:`conic-gradient(from 0deg, color-mix(in srgb, ${iE(e)} 70%, transparent) ${Math.round((e.$progress??0)*360)}deg, ${e.theme.color.surfaceSunken} 0deg)`}:void 0}))`
  flex: 1 1 1.2rem;
  min-width: 0;
  max-width: 2rem;
  aspect-ratio: 1;
  display: inline-flex;
  align-items: center;
  justify-content: center;
  padding: 0;
  border-radius: 50%;
  position: relative;
  border: 1.5px solid ${e=>e.$activeKind?iE(e):e.$full?e.theme.color.accent:e.$empty?e.theme.color.textMuted:e.theme.color.surfaceSunken};
  background: ${e=>e.$full?e.$pullEligible?e.theme.color.good:`color-mix(in srgb, ${e.theme.color.accent} 40%, transparent)`:e.$empty?e.theme.color.surfaceSunken:`transparent`};
  ${e=>e.$activeKind?`--disk-glow: ${iE(e)}; box-shadow: 0 0 0 1px var(--disk-glow), 0 0 10px 2px var(--disk-glow);`:``}
  ${e=>e.$queued?`border-style: dashed; border-color: ${e.theme.color.info};`:``}
  animation: ${e=>e.$activeKind&&!e.$paused?aE:e.$pullEligible?rE:`none`} 1.4s ease-in-out infinite;
  font: inherit;
  color: inherit;
  cursor: ${e=>e.$clickable?`pointer`:`default`};

  &:focus-visible {
    outline: 2px solid ${e=>e.theme.color.accent};
    outline-offset: 2px;
  }

  @media (prefers-reduced-motion: reduce) {
    animation: none;
  }
`,sE=K.div`
  display: flex;
  flex-wrap: nowrap;
  gap: 3px;
  width: 100%;
`,cE=K.div`
  flex: 1 1 1.2rem;
  min-width: 0;
  height: 1rem;
  display: inline-flex;
  align-items: center;
  justify-content: center;
  padding: 0;
  border-radius: ${e=>e.theme.radius.sm};
  border: 1.5px solid ${e=>e.$flushing?e.theme.color.info:e.$full?e.theme.color.accent:e.theme.color.surfaceSunken};
  background: ${e=>e.$full?e.$flushing?e.theme.color.info:`color-mix(in srgb, ${e.theme.color.accent} 30%, transparent)`:`transparent`};
  overflow: hidden;
  position: relative;
`,lE=K.div`
  position: absolute;
  inset: 0;
  background: ${e=>e.$flushing?e.theme.color.info:e.theme.color.accent};
  transform-origin: left center;
  transform: scaleX(${e=>e.$fill});
  opacity: 0.85;
  pointer-events: none;
`,uE=K.div`
  display: flex;
  flex-wrap: nowrap;
  gap: 3px;
  width: 100%;
`,dE=K.div`
  flex: 1 1 1.2rem;
  min-width: 0;
  /* The single full-width flush bar ($flushBar) spans roughly DISK_LADDER_SIZE_MULTIPLIER
     collecting segments' combined width; every segment and the flush bar share one thin height. */
  height: 0.75rem;
  border-radius: ${e=>e.theme.radius.sm};
  border: 1.5px solid ${e=>e.$active?e.theme.color.accent:e.theme.color.surfaceSunken};
  background: ${e=>e.$filled?`color-mix(in srgb, ${e.theme.color.accent} 30%, transparent)`:`transparent`};
  overflow: hidden;
  position: relative;
`,fE=K.div`
  position: absolute;
  inset: 0;
  background: ${e=>e.theme.color.info};
  transform-origin: left center;
  transform: scaleX(${e=>e.$fill});
`,pE=({actions:e,size:t,state:n})=>{let{intro:r}=n,i=r.disks?.[t]??0,a=r.disksBuiltTotal??{},o=Math.max(a[t]??0,i),s=Math.max(0,o-i),c=Tm(n,t),l=c!==null,u=df(n,t),d=wm(n,t),f=r.diskBuild?.size===t,p=r.diskCache?.[t]??0,m=t/8,h=Tp(t),g=Ip(m),_=f?(r.disksBuiltTotal?.[t]??0)+1:null,v=f?Math.ceil(r.diskBuild.remainingSeconds):null,y=xp(n),b=_p(n),x=t===y?wp(n,t):0,S=t===y&&!b&&o<9&&(!!r.diskBuildQueued||x>0),C=t===y&&b&&i<9&&o<9,w=S?`provision`:C?`rebuild`:null,T=S?o:C?i:-1,E=S?Math.min(1,x/Sp(n,t)):C&&r.lowerRebuild?.size===t?Math.min(1,r.lowerRebuild.progress??0):0,D=S&&(!r.diskBuildQueued||!Rp(n)||Math.max(0,(Zd(n,Q(t))??0)-pf(n,Q(t)))<=0),O=Math.round(E*100),k=Xp(n,t),A=k?nm(n,t):!1,j=k?em(k):0,M=k?tm(k):0,N=k&&k.segmentsCollected<10,P=k&&k.segmentsCollected>=10,F=om(n,t)&&typeof e?.expediteDiskFill==`function`,ee=sm(n,t),I=Qp(k).length>0,L=hm(n,t),R=!!L,z=R&&vm(n,t),te=R?Math.max(0,1-_m(L)):1,ne=R?t*te:p,re=ym(t);return(0,J.jsxs)(QT,{children:[f?(0,J.jsx)(tE,{children:`Rebuilding ${h} x ${_} array - Ready in ${v}s`}):re?(0,J.jsxs)($T,{children:[(0,J.jsx)(eE,{"aria-hidden":`true`,title:`${g} read-cache blocks`,children:g}),(0,J.jsx)(sE,{role:`group`,"aria-label":R?`${h} read cache flushing to disk${z?` paused for tier match`:``}`:`${h} read cache`,children:Array.from({length:8},(e,r)=>{let i=Math.min(m,Math.max(0,ne-r*m)),a=i>=m,o=!a&&i>0?i/m:0;return(0,J.jsx)(cE,{role:`img`,"aria-label":R?`${h} cache block ${r+1} flushing to disk`:`${h} cache block ${r+1}`,title:R?z?`Flush paused — matching tier claims this size first`:`Flushing read cache to disk (${Math.ceil(L.remainingSeconds/nf(n,Q(t)))}s)`:a?`${g} banked toward ${c??`the matching tier`}`:o>0?`Filling from Staging (${Math.round(o*100)}%)`:`Filling from Staging`,$full:a,$flushing:R&&(a||o>0),children:o>0?(0,J.jsx)(lE,{$fill:o,$flushing:R}):null},r)})})]}):null,k&&!f?(0,J.jsxs)($T,{children:[(0,J.jsxs)(eE,{"aria-hidden":`true`,title:`${h} write cache`,children:[`→ `,h]}),(0,J.jsx)(uE,{role:`progressbar`,"aria-label":P?`${h} write cache flushing to disk`:`${h} write cache collecting${A?` paused for tier match`:``}`,"aria-valuemin":0,"aria-valuemax":100,"aria-valuenow":Math.round((P?M:j)*100),children:N?Array.from({length:10},(e,t)=>{let n=k.segmentsCollected,r=em(k),i=t<n,a=t===n&&r>0;return(0,J.jsx)(dE,{$filled:i||a,$active:a||t===n&&!A,title:A?`Collect paused — matching tier claims those smaller disks first`:i?`Collected`:a?I?`Collecting from smaller disks and Staging`:`Filling from Staging`:ee?`Filling from smaller disks and Staging`:`Waiting for Staging`},t)}):(0,J.jsx)(dE,{$filled:!0,$active:!0,$flushBar:!0,style:{flex:`1 1 100%`},children:(0,J.jsx)(fE,{$fill:M})})})]}):null,(0,J.jsxs)($T,{children:[(0,J.jsx)(eE,{"aria-hidden":`true`,title:`${h} disks`,children:h}),(0,J.jsx)(nE,{role:`group`,"aria-label":`${h} disks`,children:Array.from({length:9},(n,r)=>{let a=r<i,o=!a&&r<i+s,p=w!==null&&r===T,m=o&&!p&&F,g=o&&!p&&ee&&r===i;return(0,J.jsx)(oE,{...p?{role:`progressbar`,"aria-valuemin":0,"aria-valuemax":100,"aria-valuenow":O}:m?null:{role:`img`},...m?{as:`button`,type:`button`,onClick:()=>e.expediteDiskFill(t)}:null,"aria-label":p?`${w===`provision`?`building`:`rebuilding`} ${h} disk`:a?u?`${h} disk pulling into ${c}`:`full ${h} disk`:o?g?`empty ${h} disk queued for filling`:m?`empty ${h} disk — fill sooner from smaller disks`:`empty ${h} disk`:`not yet built ${h} disk`,title:p?`${w===`provision`?`Building`:`Rebuilding`} this disk — ${O}%${D?` (paused)`:``}`:f?`This array is offline while it rebuilds`:a?u?`Pulling into 1 free ${c} — empties it, ready to fill again from Staging`:d?`${c??`Its matching tier`} has already moved past this size — can't fund that tier again until the next Purge${Yp(t)?`, but can still fill a queued larger disk`:``}`:l?`Waiting its turn — the matching tier already has progress toward this level`:`Pulls automatically once ${h}'s own fixed corresponding tier reaches its matching level`:o?re?`Built, waiting to fill from read cache`:g?`Queued — filling from smaller disks and Staging at once`:m?`Filling from Staging — click to also fill it from smaller disks`:`Built, filling from Staging`:`Not yet built`,$full:a,$empty:o,$pullEligible:a&&u,$activeKind:p?w:null,$progress:p?E:0,$paused:p&&D,$clickable:m,$queued:g},r)})})]})]})},mE=K.span.attrs({"aria-hidden":!0})`
  display: inline-block;
  width: 1rem;
  margin-right: 0.25rem;
  font-size: 0.75rem;
  line-height: 1;
  text-align: center;
  font-weight: 400;
`,hE=K.div`
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: ${e=>e.theme.space.lg};
  max-width: 480px;
  margin: 0 auto;
  padding: var(--tens-grouped-page-gap, var(--tens-phone-page-top, calc(${e=>e.theme.space.xl} + env(safe-area-inset-top))))
    ${e=>e.theme.space.lg} ${e=>e.theme.space.xl};
  color: ${e=>e.theme.color.text};
`,gE=K.p`
  margin: 0;
  color: ${e=>e.theme.color.textMuted};
  text-align: center;
`,_E=K.div`
  display: flex;
  flex-direction: column;
  gap: 0;
  width: 100%;
`,vE=K.div`
  align-items: center;
  display: flex;
  justify-content: center;
  min-height: 1.9rem;
  position: relative;
  width: 100%;

  &::before {
    border-left: 2px dashed ${e=>e.theme.color.borderStrong};
    bottom: 0;
    content: '';
    left: 50%;
    position: absolute;
    top: 0;
  }

  > * {
    position: relative;
  }
`,yE=K.div`
  height: 0.6rem;
`,bE=K.div`
  align-items: center;
  display: flex;
  flex: 0 0 auto;
  margin-left: auto;
  gap: 4px;
  ${e=>e.$inline?`flex-direction: column; align-items:stretch; width:calc((100% - 2 * var(--power-gap, 6px)) / 3);`:``}
`,xE=K.span`
  color: ${e=>e.theme.color.textMuted};
  flex: 0 0 auto;
  font-size: 0.78em;
  font-weight: 400;
  white-space: nowrap;
`,SE=K.div`
  display: flex;
  flex-direction: column;
  gap: 6px;
  width: 100%;
  padding: 0.45rem 0.6rem;
  border-radius: ${e=>e.theme.radius.lg};
  background: ${e=>e.theme.color.surface};
  border: 1px solid ${e=>e.$selected?e.theme.color.warn:e.theme.color.border};
  ${e=>e.$inline?`border:0; padding:0; background:transparent; border-radius:0; gap:2px;`:``}
`,CE=K.section`
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: ${e=>e.theme.space.sm};
  width: 100%;
  padding: ${e=>e.theme.space.md};
  border-radius: ${e=>e.theme.radius.md};
  background: ${e=>e.theme.color.surface};
  border: 1px solid ${e=>e.theme.color.border};
`,wE=K.div`
  display: flex;
  align-items: center;
  flex-wrap: ${e=>e.$inline?`nowrap`:`wrap`};
  gap: 4px ${e=>e.theme.space.xs};
  width: 100%;
`,TE=K.button`
  display: flex;
  flex: 1 1 auto;
  align-items: center;
  gap: 0.5rem;
  min-width: fit-content;
  border: none;
  border-radius: ${e=>e.theme.radius.sm};
  background: none;
  padding: 4px;
  cursor: pointer;
  color: inherit;
  font: inherit;
  text-align: left;
  ${e=>e.$inline?`--tier-icon-width:1.15rem; --tier-label-gap:4px; min-width:0; gap:var(--tier-label-gap); min-height:44px; padding:0; align-items:flex-start;`:``}
  ${e=>e.$inline?`[data-inline-tier-title] {flex-wrap:wrap;gap:2px 4px;} [data-inline-tier-title][data-inline-merge-shown] {flex-wrap:nowrap;} [data-inline-tier-body] {gap:4px;min-width:0;} [data-inline-tier-symbol] {line-height:1.15;} [data-inline-tier-symbol] {width:var(--tier-icon-width);} [role=group] {gap:2px;} [role=group] > span {width:.54rem;height:.54rem;}`:``}

  &:hover {
    filter: brightness(1.15);
  }

  &:focus-visible {
    outline: 2px solid ${e=>e.theme.color.accent};
    outline-offset: 2px;
  }
`,EE=K.span`
  flex: 0 0 auto;
  font-weight: 700;
  font-size: 0.95rem;
  white-space: nowrap;
`,DE=K.span`
  display: flex;
  flex: 1 1 auto;
  flex-direction: column;
  gap: 5px;
`,OE=K.span`
  align-items: baseline;
  display: flex;
  gap: 0.35rem;
  min-width: 0;
`,kE=K(xE)`
  flex-shrink: 1;
  min-width: 0;
  overflow: hidden;
  text-overflow: ellipsis;
`,AE=K.span`
  display: inline-flex;
  align-items: baseline;
  gap: 0.32em;
  margin-inline-start: auto;
  flex: 0 0 auto;
  color: ${e=>e.$phase===`running`?e.theme.color.warn:e.$phase===`ready`?e.theme.color.good:e.theme.color.textMuted};
  font-size: ${e=>e.theme.type.scale.xs.size};
  font-variant-numeric: tabular-nums;
  line-height: 1.15;
  white-space: nowrap;
`,jE=K.span`
  display: inline-grid;
  grid-template-columns: repeat(${8}, 1em);
  align-items: center;
  font-size: 0.58rem;
  text-align: center;
  color: ${e=>e.theme.color.text};
  & > :not([data-full]) {
    filter: grayscale(1);
    opacity: 0.34;
  }
`,ME=K.span`
  flex: 0 0 auto;
  width: 1.6rem;
  font-size: 1.15rem;
  text-align: center;
`,NE=K.div`
  display: flex;
  flex: 0 0 auto;
  flex-wrap: nowrap;
  justify-content: flex-start;
  gap: 3px;
`,PE=K.span`
  width: ${e=>e.$alignHeader?`calc(100% + var(--tier-icon-width) + var(--tier-label-gap))`:e.$fullWidth?`100%`:`min(100%, 10rem)`};
  margin-inline-start: ${e=>e.$alignHeader?`calc(-1 * (var(--tier-icon-width) + var(--tier-label-gap)))`:`0`};
  margin-block-start: ${e=>e.$alignHeader?`.55rem`:`0`};
  display:grid;
  grid-template-columns:repeat(10,minmax(0,1fr));
  gap:2px;
  height:.38rem;
  & > i {
    border-radius:2px;
    background:${e=>e.theme.color.borderStrong};
  }
  & > i[data-full] {background:${e=>e.theme.color.good};}
`,FE=K.span`
  flex: 0 0 auto;
  width: 0.62rem;
  height: 0.62rem;
  border-radius: 50%;
  border: 1.2px solid ${e=>e.$filled?e.theme.color.good:e.theme.color.borderStrong};
  background: ${e=>e.$filled?e.theme.color.good:`transparent`};
`,IE=K(aa)`
  font-size: 0.78em;
  padding: 0.35em 0.6em;
  flex: 0 0 auto;
  ${e=>e.$largeTarget?`min-height:44px; min-width:44px;`:``}
`,LE=K(IE)`
  border-radius: 999px;
  font-size: 0.72rem;
  min-height: 1.45rem;
  min-width: 4.5rem;
  padding: 0.1em 0.75em;
  ${e=>e.$largeTarget?`border-radius:.55rem; min-height:44px; min-width:44px; width:100%; padding-inline:.15rem;`:``}
`,RE=K(IE)`
  min-height: 1.9rem;
  min-width: 3.9rem;
`,zE=K.span`
  align-items: center;
  background: ${e=>{let t=e.$running?e.theme.color.warn:e.theme.color.accent,n=e.$running?100:Math.round(e.$fill*100);return`linear-gradient(90deg, color-mix(in srgb, ${t} 28%, ${e.theme.color.surfaceSunken}) ${n}%, ${e.theme.color.surfaceSunken} ${n}%)`}};
  border: 1px solid ${e=>e.$running?e.theme.color.warn:e.theme.color.borderStrong};
  border-radius: ${e=>e.theme.radius.sm};
  color: ${e=>e.$running?e.theme.color.warn:e.theme.color.text};
  display: inline-flex;
  font-size: 0.78em;
  font-variant-numeric: tabular-nums;
  font-weight: 600;
  justify-content: center;
  min-height: 1.9rem;
  min-width: 3.9rem;
  padding: 0 0.6em;
  white-space: nowrap;
`,BE=K.p`
  margin: 0;
  font-size: ${e=>e.theme.type.scale.xs.size};
  color: ${e=>e.theme.color.textMuted};
  text-align: center;
`,VE=K(IE)`
  &&, &&:disabled {
    min-height: 44px;
    padding: 0;
    border: 0;
    box-shadow: none;
    background: transparent;
  }
  &&:active:not(:disabled) { transform: none; }
  &&:active:not(:disabled) > span { transform: translateY(1px); }
`,HE=K.span`
  width: 100%;
  height: 27px;
  box-sizing: border-box;
  display: flex;
  align-items: center;
  justify-content: center;
  gap: 4px;
  white-space: nowrap;
  line-height: 1;
  font-size: .76rem;
  font-weight: 700;
  border: 1.5px solid currentColor;
  border-radius: 6px;
  background: ${e=>e.theme.color.surfaceSunken};
  ${e=>e.theme.game&&`
    border-width: 2px;
    border-radius: ${e.theme.game.corner??`9px`};
    background-image: linear-gradient(to bottom, ${e.theme.game.bevelHigh}, transparent 60%);
    box-shadow: inset 0 1px 0 ${e.theme.game.bevelHigh},
      0 2px 0 color-mix(in srgb, currentColor 45%, ${e.theme.game.depth});
  `}
`,UE=K.div`
  display: flex;
  align-items: center;
  flex-wrap: wrap;
  justify-content: center;
  gap: ${e=>e.theme.space.sm};
  width: 100%;

  ${e=>e.$inCard?`display:grid; grid-template-columns:repeat(3,minmax(0,1fr));gap:var(--power-gap, 6px);margin-top:2px;`:``}
  > button {
    flex: 1 1 0;
    min-width: 0;
    ${e=>e.$inCard?`padding-inline: .15em;`:``}
    @media (max-width: 374px) {
      padding-inline: 0.15em;
    }
  }
`,WE=[{key:`core`,label:`Cells`,symbol:Ey[0],countField:`computeCores`,mergeOutputLabel:`Battery`,mergeOutputField:`computeNodes`,mergeAction:`mergeComputeCoresIntoNode`,autoFlagField:`autoMergeCoresIntoNode`,autoCostLabel:`Batteries`,autoCostField:`computeNodes`,enableAutoAction:`enableAutoMergeCoresIntoNode`,autoAriaLabel:`unlock the Charger for Cells into Batteries`,startAction:`startComputeCoresMerge`,timerField:`computeCoresMergeRemainingSeconds`},{key:`nodesIntoCluster`,label:`Batteries`,symbol:Ey[1],countField:`computeNodes`,mergeOutputLabel:`Pack`,mergeOutputField:`computeClusters`,mergeAction:`mergeComputeNodesIntoCluster`,autoFlagField:`autoMergeNodesIntoCluster`,autoCostLabel:`Packs`,autoCostField:`computeClusters`,enableAutoAction:`enableAutoMergeNodesIntoCluster`,autoAriaLabel:`unlock the Charger for Batteries into Packs`,startAction:`startComputeNodesMerge`,timerField:`computeNodesMergeRemainingSeconds`},{key:`clustersIntoNetwork`,label:`Packs`,symbol:Ey[2],countField:`computeClusters`,mergeOutputLabel:`Bank`,mergeOutputField:`computeNetworks`,mergeAction:`mergeComputeClustersIntoNetwork`,autoFlagField:`autoMergeClustersIntoNetwork`,autoCostLabel:`Banks`,autoCostField:`computeNetworks`,enableAutoAction:`enableAutoMergeClustersIntoNetwork`,autoAriaLabel:`unlock the Charger for Packs into Banks`,startAction:`startComputeClustersMerge`,timerField:`computeClustersMergeRemainingSeconds`},{key:`networksIntoGrid`,label:`Banks`,symbol:Ey[3],countField:`computeNetworks`,mergeOutputLabel:`Generator`,mergeOutputField:`computeGrids`,mergeAction:`mergeComputeNetworksIntoGrid`,autoFlagField:`autoMergeNetworksIntoGrid`,autoCostLabel:`Generators`,autoCostField:`computeGrids`,enableAutoAction:`enableAutoMergeNetworksIntoGrid`,autoAriaLabel:`unlock the Charger for Banks into Generators`,startAction:`startComputeNetworksMerge`,timerField:`computeNetworksMergeRemainingSeconds`},{key:`gridsIntoFabric`,label:`Generators`,symbol:Ey[4],countField:`computeGrids`,mergeOutputLabel:`Turbine`,mergeOutputField:`computeFabrics`,mergeAction:`mergeComputeGridsIntoFabric`,autoFlagField:`autoMergeGridsIntoFabric`,autoCostLabel:`Turbines`,autoCostField:`computeFabrics`,enableAutoAction:`enableAutoMergeGridsIntoFabric`,autoAriaLabel:`unlock the Charger for Generators into Turbines`,startAction:`startComputeGridsMerge`,timerField:`computeGridsMergeRemainingSeconds`},{key:`fabricsIntoCloud`,label:`Turbines`,symbol:Ey[5],countField:`computeFabrics`,mergeOutputLabel:`Plant`,mergeOutputField:`computeClouds`,mergeAction:`mergeComputeFabricsIntoCloud`,autoFlagField:`autoMergeFabricsIntoCloud`,autoCostLabel:`Plants`,autoCostField:`computeClouds`,enableAutoAction:`enableAutoMergeFabricsIntoCloud`,autoAriaLabel:`unlock the Charger for Turbines into Plants`,startAction:`startComputeFabricsMerge`,timerField:`computeFabricsMergeRemainingSeconds`},{key:`cloudsIntoDatacenter`,label:`Plants`,symbol:Ey[6],countField:`computeClouds`,mergeOutputLabel:`Grid`,mergeOutputField:`computeDatacenters`,mergeAction:`mergeComputeCloudsIntoDatacenter`,autoFlagField:`autoMergeCloudsIntoDatacenter`,autoCostLabel:`Grids`,autoCostField:`computeDatacenters`,enableAutoAction:`enableAutoMergeCloudsIntoDatacenter`,autoAriaLabel:`unlock the Charger for Plants into Grids`,startAction:`startComputeCloudsMerge`,timerField:`computeCloudsMergeRemainingSeconds`},{key:`datacentersIntoSupercomputer`,label:`Grids`,symbol:Ey[7],countField:`computeDatacenters`,mergeOutputLabel:`Reactor`,mergeOutputField:`computeSupercomputers`,mergeAction:`mergeComputeDatacentersIntoSupercomputer`,autoFlagField:`autoMergeDatacentersIntoSupercomputer`,autoCostLabel:`Reactors`,autoCostField:`computeSupercomputers`,enableAutoAction:`enableAutoMergeDatacentersIntoSupercomputer`,autoAriaLabel:`unlock the Charger for Grids into Reactors`,startAction:`startComputeDatacentersMerge`,timerField:`computeDatacentersMergeRemainingSeconds`},{key:`supercomputersIntoMegacomputer`,label:`Reactors`,symbol:Ey[8],countField:`computeSupercomputers`,mergeOutputLabel:`Fusion`,mergeOutputField:`computeMegacomputers`,mergeAction:`mergeComputeSupercomputersIntoMegacomputer`,autoFlagField:`autoMergeSupercomputersIntoMegacomputer`,autoCostLabel:`Fusions`,autoCostField:`computeMegacomputers`,enableAutoAction:`enableAutoMergeSupercomputersIntoMegacomputer`,autoAriaLabel:`unlock the Charger for Reactors into Fusions`,startAction:`startComputeSupercomputersMerge`,timerField:`computeSupercomputersMergeRemainingSeconds`},{key:`megacomputer`,label:`Fusions`,symbol:Ey[9],countField:`computeMegacomputers`}],GE=(e,t,n)=>e>=8&&t<n,KE=({game:e,requestedBoostTierIndex:t,embedded:n=!1,collapsed:r=!1,onOpen:i,phoneToggle:a=!1,boostStatus:o,tierLabel:s})=>{let c=(0,W.useId)(),l=(0,W.useRef)(null),u=(0,W.useRef)(!1),d=e=>{a&&(u.current=e.currentTarget===document.activeElement),i?.(e)};(0,W.useLayoutEffect)(()=>{u.current&&(u.current=!1,l.current?.focus({preventScroll:!0}))},[r]);let{actions:f,state:p}=e,{intro:m}=p,h=Zg(m),g=h.length>0,_=n&&h.some(e=>e.queue[0]===t),v=h.map(e=>e.queue[0]),y=WE.reduce((e,t,n)=>(m[t.countField]??0)>0?n:t.autoFlagField&&(m[t.autoFlagField]||eg(p,t.autoFlagField)>0)?Math.max(e,n+1):e,0),b=Math.min(WE.length,y+2),x=e=>{let t=WE[e],n=WE[e-1];return e===0||WE.some((t,n)=>n>=e&&(m[t.countField]??0)>0)||t.autoFlagField&&m[t.autoFlagField]||(m[t.timerField]??0)>0||v.includes(e+1)||n&&((m[n.countField]??0)>=8||m[n.autoFlagField])},[S,C]=(0,W.useState)(()=>{if(n||m.computeMergePageUnlocked&&t>=1&&t<=b&&x(t-1))return t;let e=WE.reduce((e,t,n)=>t.autoFlagField&&m[t.autoFlagField]?n+1:e,0);return e>0?e:Zg(m)[0]?.queue[0]??1}),w=m.computeMergePageUnlocked||n?S:1,T=w?WE[w-1]:null,E=n?WE[t-1]:null;if(n&&r&&E){let e=p.intro[E.countField]??0,{autoFlagField:n,mergeOutputField:r,mergeOutputLabel:i,mergeAction:a,label:c,symbol:u}=E,h=n&&eg(p,n)<10,g=m.computeMergePageUnlocked&&n&&!m[n]&&(h?e>=8:GE(e,m[r]??0,mh(p,r))),_=h?`this tier’s Charger`:`1 ${i?.toLowerCase()}`,v=h?`🔌`:WE[t]?.symbol;return(0,J.jsxs)(SE,{$inline:!0,children:[(0,J.jsxs)(TE,{ref:l,type:`button`,"aria-label":`${s} Power`,"aria-description":`${e} ready${o?`, ${o}`:``}`,"aria-expanded":!1,onClick:d,style:{minHeight:44,display:`grid`,alignContent:`center`,gap:5,width:`100%`,paddingInline:0},children:[(0,J.jsxs)(`span`,{style:{display:`flex`,justifyContent:`space-between`,alignItems:`baseline`,gap:6,width:`100%`},children:[(0,J.jsxs)(`span`,{style:{display:`flex`,alignItems:`baseline`,gap:6},children:[(0,J.jsx)(`span`,{"aria-hidden":`true`,children:E.symbol}),(0,J.jsx)(EE,{children:E.label}),(0,J.jsxs)(xE,{children:[`→ `,ky(t)]})]}),(0,J.jsx)(xE,{children:o??`${X(e)} ready`})]}),(0,J.jsx)(PE,{$fullWidth:!0,"aria-hidden":`true`,"data-cell-meter":!0,children:Array.from({length:10},(t,n)=>(0,J.jsx)(`i`,{"data-full":n<e?``:void 0},n))})]}),g&&(0,J.jsx)(LE,{$largeTarget:!0,type:`button`,variant:`success`,"aria-label":`Charge up 8 ${c.toLowerCase()} into ${_}`,onClick:e=>{e.currentTarget===document.activeElement&&l.current?.focus({preventScroll:!0}),f[a]()},children:(0,J.jsxs)(la,{children:[`Charge up `,(0,J.jsx)(`span`,{"aria-hidden":`true`,children:`8 ${u} → ${v}`})]})})]})}let D=`Costs 1 ${Qr[w-1]} per Boost`,O=T&&(0,J.jsxs)(J.Fragment,{children:[!m.computeMergePageUnlocked&&!n&&(0,J.jsx)(BE,{title:`Boosts ${ky(w,`name`)}`,children:`Boosts ${ky(w)}`}),!n&&(0,J.jsx)(BE,{title:D,children:`🏷️ 1 ${T.symbol}`}),(0,J.jsx)(UE,{$inCard:n,role:`group`,"aria-label":`compute boost`,children:Object.keys(Xr).map(e=>{let t=Jg(e,w),r=Yg(e,w),i=Dy[e].label,a=!!Qg(m,e),o=`×${t} production, ${Oy(r)}`;return(0,J.jsx)(n?VE:IE,{"aria-label":a?`queue ${i.toLowerCase()} compute boost`:`activate ${i.toLowerCase()} compute boost`,"aria-description":n?`${D}; ${o}`:void 0,disabled:!a_(p,e,w),onClick:()=>f.activateComputeBoost(e,w),title:a?`Queue ${i}: runs after the current one, ${o}. ${D} — up to 10x`:`${i}: ${o}. ${D} — runs alongside other boosts and adds up`,type:`button`,variant:`prestige`,children:n?(0,J.jsxs)(HE,{"aria-hidden":`true`,"data-boost-face":!0,children:[(0,J.jsxs)(`span`,{children:[Dy[e].icon,a?`+`:``]}),(0,J.jsxs)(`span`,{children:[`×`,t,` · `,Oy(r)]})]}):(0,J.jsx)(la,{children:`${Dy[e].icon} ×${t} · ${Oy(r)}`})},e)})})]});return(0,J.jsxs)(hE,{style:n?{padding:`0`,gap:0,maxWidth:`100%`,width:`100%`}:void 0,children:[!n&&(0,J.jsx)(e9,{hidden:g,title:`Power`}),g&&!n&&(0,J.jsx)(Uy,{actions:f,state:p}),!g&&!n&&(0,J.jsx)(BE,{children:`No boost running`}),!m.computeMergePageUnlocked&&!n&&(0,J.jsx)(CE,{"aria-label":`boost`,children:O}),m.computeMergePageUnlocked||n?(0,J.jsx)(_E,{"aria-label":`compute entities`,children:WE.slice(0,n?t:b).map((e,r)=>{let a=r+1;if(n&&t!==a)return null;let u=m[e.countField]??0,h=!!e.autoFlagField&&(!n||m.computeMergePageUnlocked),g=h?!!m[e.autoFlagField]:!1,v=e.autoCostField?m[e.autoCostField]??0:0,y=h&&!g&&v>=10,b=h?eg(p,e.autoFlagField):0,S=h&&!g&&b<10,T=Math.min(100,v/10*100),E=e.timerField?m[e.timerField]??0:0,D=E>0,k=h?mh(p,e.mergeOutputField):10,A=h?gh(p,a):0,j=Math.min(u,10),M=!n||!g?null:D?`running`:p.computeAutoChargeEnabled??!0?(m[e.mergeOutputField]??0)>=k?`capped`:A>=8?mg(p,r)>0?`ready`:`waiting`:`collecting`:`paused`,N=`${A}/8`,P=M?`${N} merge slots filled · ${{running:`Auto-charge running, ${Cu(Math.ceil(E))} left`,paused:`Auto-charge paused`,capped:`${e.mergeOutputLabel} storage full`,ready:`Ready to auto-charge`,waiting:`Waiting for pool bandwidth`,collecting:`Collecting for auto-charge`}[M]}`:void 0,F=M===`running`?`⏳ ${Oy(Math.ceil(E))}`:{paused:`⏸`,capped:`⊘`,waiting:`…`}[M],ee=h&&(!g||w===a||D||A>0);if(w!==a&&!x(r))return null;let I=WE[r+1]?.symbol??`⬆`,L=h&&!g&&(0,J.jsx)(LE,{$largeTarget:n,"aria-label":`charge up 8 ${e.label.toLowerCase()} into 1 ${e.mergeOutputLabel.toLowerCase()}`,disabled:S?u<8:!GE(u,m[e.mergeOutputField]??0,k),onClick:()=>f[e.mergeAction](),title:S?`Charge up: spend 8 ${e.label} into this tier's Charger (${b}/10) — the first 10 charges unlock Auto-charge, then it charges automatically`:(m[e.mergeOutputField]??0)>=k?`${e.mergeOutputLabel} is already at the max of ${k}`:`Charge up: spend 8 ${e.label} for 1 ${e.mergeOutputLabel}`,type:`button`,variant:`success`,children:n?(0,J.jsx)(la,{children:`8 ${e.symbol} · ${S?`${b}/10 🔌`:`→1 ${I}`}`}):(0,J.jsx)(la,{children:`${e.symbol} 8→1 ${S?`🔌`:I}`})}),R=h&&(g?(0,J.jsx)(zE,{$fill:A/8,$running:D,"aria-label":D?`${e.label} charger, auto-charge in progress, ${Cu(E)} left`:`${e.label} charger, ${A}/8 filled`,role:`img`,title:D?`Auto-charging: ${Cu(E)} left`:`Charger: ${A}/8 — fills past 10 held and charges on its own when full`,children:D?`⏳ ${Cu(E)}`:`🔌 ${A}/8`}):y?(0,J.jsx)(RE,{"aria-label":e.autoAriaLabel,onClick:()=>f[e.enableAutoAction](),title:`Unlock this tier's Charger now: sacrifice 10 of your ${X(v)} ${e.autoCostLabel}`,type:`button`,variant:`info`,$progress:T,children:(0,J.jsx)(la,{children:`🔓 10/10`})}):(0,J.jsx)(zE,{$fill:b/10,"aria-label":`${e.label} charger unlock, ${b}/10 charges`,role:`img`,title:`Charger: ${b}/10 — this tier's first 10 charges build it, then it charges on its own whenever ${e.label} is completely full`,children:`🔓 ${b}/10`})),z=h&&!g&&ee;return(0,J.jsxs)(W.Fragment,{children:[(0,J.jsxs)(SE,{$inline:n,"data-boost-tier":!0,"aria-label":`${e.label} tier`,$selected:w===a,children:[(0,J.jsxs)(wE,{$inline:n,children:[(0,J.jsxs)(TE,{$inline:n,ref:n&&i?l:void 0,style:n&&g?{position:`relative`,paddingBottom:`.55rem`}:void 0,as:n&&!i?`div`:`button`,type:n&&!i?void 0:`button`,onClick:n?i?d:void 0:()=>C(a),"aria-pressed":n?void 0:w===a,"aria-expanded":n&&i?!0:void 0,"aria-label":n?`${s} Power`:`select ${e.label} to fund a compute boost`,"aria-description":n&&!M?`${e.label}, ${X(j)} ready`:void 0,"aria-describedby":M?c:void 0,title:`Select ${e.label} to show its Boost presets — they'll boost ${ky(a,`name`)}`,$selected:w===a,children:[(0,J.jsx)(ME,{"data-inline-tier-symbol":!0,"aria-hidden":`true`,children:e.symbol}),(0,J.jsxs)(DE,{"data-inline-tier-body":!0,children:[(0,J.jsxs)(OE,{"data-inline-tier-title":!0,"data-inline-merge-shown":M?``:void 0,children:[(0,J.jsxs)(EE,{children:[e.label,(0,J.jsx)(ua,{children:` ${X(j)}/10`})]}),(0,J.jsxs)(kE,{"aria-hidden":`true`,children:[`→ `,ky(a)]}),M&&(0,J.jsxs)(AE,{title:P,$phase:M,"data-inline-merge-status":!0,children:[(0,J.jsx)(jE,{"aria-hidden":`true`,"data-inline-merge-inputs":!0,children:Array.from({length:8},(t,n)=>(0,J.jsx)(`span`,{"data-full":n<A?``:void 0,children:e.symbol},n))}),(0,J.jsxs)(`span`,{"aria-hidden":`true`,"data-inline-merge-output":!0,children:[`→ `,I]}),F&&(0,J.jsx)(`span`,{"aria-hidden":`true`,children:F}),(0,J.jsxs)(ua,{id:c,children:[e.label,`, `,X(j),` ready; `,e.label,` into `,e.mergeOutputLabel,`; `,P]})]})]}),n?!g&&(0,J.jsx)(PE,{$alignHeader:!0,"aria-hidden":`true`,"data-cell-meter":!0,children:Array.from({length:10},(e,t)=>(0,J.jsx)(`i`,{"data-full":t<j?``:void 0},t))}):(0,J.jsx)(NE,{role:`group`,"aria-label":`${e.label} slots`,children:Array.from({length:10},(e,t)=>(0,J.jsx)(FE,{$filled:t<j,"aria-hidden":`true`},t))}),n&&o&&!_&&(0,J.jsx)(xE,{children:o})]}),n&&g&&(0,J.jsx)(J.Fragment,{children:(0,J.jsx)(PE,{$fullWidth:!0,"aria-hidden":`true`,"data-cell-meter":!0,style:{position:`absolute`,bottom:0,left:0},children:Array.from({length:10},(e,t)=>(0,J.jsx)(`i`,{"data-full":t<j?``:void 0},t))})})]}),!(n&&g)&&R&&(0,J.jsx)(bE,{$inline:n,children:n&&z?(0,J.jsxs)(J.Fragment,{children:[L,y&&R]}):R})]}),w===a&&O]}),!n&&(z?(0,J.jsx)(vE,{children:L}):(0,J.jsx)(yE,{}))]},e.key)})}):(0,J.jsx)(gE,{children:`${Ey[0]} ${X(m.computeCores??0)}/10 · ${Ey[1]} ${X(m.computeNodes??0)}/10`}),_&&(0,J.jsx)(Uy,{actions:f,state:p,tierIndex:t})]})},qE=e=>{let t=e.intro;return Math.max(0,...ei.map((e,n)=>(t[e]??0)>0?n+1:0),...Yr.map(({autoFlagField:n},r)=>t[n]||eg(e,n)>0?r+2:0),...Zg(t).flatMap(e=>e.queue))},JE=(e,t)=>{let n=e.filter(e=>e.queue[0]>=t),r=e.some(e=>e.queue[0]!==t&&e.queue.includes(t));return[n.length>1?`${n.length} boosts active`:n[0]?`${Dy[n[0].type].label} · ${Oy(n[0].remainingSeconds)}`:null,r?`Boost queued`:null].filter(Boolean).join(` · `)},YE=K.main`
  display: grid;
  align-content: start;
  gap: .65rem;
  max-width: 480px;
  margin-inline: auto;
  padding: var(--tens-grouped-page-gap, var(--tens-phone-page-top, 1.25rem)) 1rem 1.25rem;
  @container game-pane (min-width: 850px) {
    max-width: 850px;
    grid-template-columns: repeat(2, minmax(0, 1fr));
    > header { grid-column: 1 / -1; }
  }
`;function XE({game:e,requestedBoostTierIndex:t}){let{state:n}=e,r=qE(n),i=Math.max(1,Od(n),r),a=Array.from({length:Math.min(i,q.length)},(e,t)=>t+1).filter(e=>e===1||e<=r||lh(n,e)),[o,s]=(0,W.useState)(t??null),c=Zg(n.intro);return(0,J.jsxs)(YE,{children:[(0,J.jsx)(e9,{title:`Power`}),a.map(t=>{let n=q[t-1].symbol;return(0,J.jsx)(`section`,{"aria-label":`${n} Power card`,children:(0,J.jsx)(KE,{game:e,requestedBoostTierIndex:t,embedded:!0,collapsed:o!==t,phoneToggle:!0,onOpen:()=>s(e=>e===t?null:t),boostStatus:JE(c,t),tierLabel:n})},t)})]})}var ZE=K.div`
  display: flex;
  flex-direction: column;
  align-items: stretch;
  gap: ${e=>e.theme.space.md};
  width: 100%;
`,QE=K.div`
  width: 100%;
  display: flex;
  flex-direction: column;
  gap: 0.4rem;
`,$E=K.div`
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: ${e=>e.theme.space.sm};
`,eD=K.h4`
  display: flex;
  align-items: baseline;
  gap: ${e=>e.theme.space.xs};
  margin: 0;
  min-width: 0;
  font-family: ${e=>e.theme.font.display};
  font-size: ${e=>e.theme.type.scale.sm.size};
  line-height: ${e=>e.theme.type.scale.sm.lineHeight};
  font-weight: 700;
  color: ${e=>e.theme.color.text};
`,tD=K.button`
  display: inline-flex;
  align-items: baseline;
  gap: inherit;
  padding: 0;
  border: 0;
  border-radius: 0.25rem;
  min-block-size: 24px;
  background: none;
  color: inherit;
  font: inherit;
  cursor: pointer;
  text-decoration: none;

  &:focus-visible {
    outline: 2px solid currentColor;
    outline-offset: 2px;
  }
`,nD=K.span`
  flex-shrink: 0;
`,rD=K.div`
  position: relative;
  width: 100%;
  /* Insets the text to the same left/right edges as the pool tile above; a header-only render's
     container (a collapsed pool card's lake row) supplies its own padding instead. */
  padding: ${e=>e.$flush?`0`:`0 0.25rem`};
  box-sizing: border-box;
  display: flex;
  flex-direction: column;
`,iD=K.span`
  display:inline-block;
  flex:none;
  width:.42rem;
  height:.42rem;
  margin-inline-start:.35rem;
  border-radius:50%;
  background:${e=>e.$important?e.theme.color.warn:e.theme.color.good};
`,aD=K.div`
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: ${e=>e.theme.space.sm};
  font-variant-numeric: tabular-nums;
  font-size: ${e=>e.theme.type.scale.xs.size};
  color: ${e=>e.theme.color.textMuted};
  white-space: nowrap;

  & > p {
    text-align: left;
  }
`,oD=K.span`
  position: absolute;
  left: 50%;
  /* With the collapsed header's bar below, center on the title + sub rows only (bar = 4px + 0.3rem margin). */
  top: ${e=>e.$withBar?`calc(50% - 2px - 0.15rem)`:`50%`};
  transform: translate(-50%, -50%);
  pointer-events: none;
  color: ${e=>e.theme.color.text};
  font-family: ${e=>e.theme.font.display};
  font-size: ${e=>e.theme.type.scale.lg.size};
  line-height: ${e=>e.theme.type.scale.lg.lineHeight};
  font-weight: 700;
  font-variant-numeric: tabular-nums;
  white-space: nowrap;
  text-shadow: 0 0 2px ${e=>e.theme.color.surface};
`,sD=K.div`
  position: relative;
  width: 100%;
  height: 4px;
  margin-top: 0.3rem;
  border-radius: 2px;
  overflow: hidden;
  background: color-mix(in srgb, ${e=>e.theme.color.surfaceSunken} 70%, ${e=>e.theme.color.surface});

  &::after {
    content: '';
    position: absolute;
    inset: 0;
    background: ${e=>e.theme.color.accent};
    transform-origin: left center;
    transform: scaleX(${e=>e.$fill??0});
  }
`,cD=K.span`
  flex-shrink: 0;
  margin-left: auto;
  font-size: ${e=>e.theme.type.scale.xs.size};
  font-weight: 600;
  color: ${e=>e.theme.color.textMuted};
  font-variant-numeric: tabular-nums;
  white-space: nowrap;
`,lD=K.span`
  flex-shrink: 0;
  margin-left: auto;
  font-size: ${e=>e.theme.type.scale.xs.size};
  color: ${e=>e.theme.color.textMuted};
  font-variant-numeric: tabular-nums;
  white-space: nowrap;
`,uD=e=>{let t=Math.max(1,Math.ceil(e)),n=Math.floor(t/86400);return n>0?`${n}d ${Math.floor(t%86400/3600)}h`:Cu(t)},dD=K.p`
  margin: 0;
  color: ${e=>e.theme.color.textMuted};
  text-align: center;
  font-variant-numeric: tabular-nums;
`,fD=K.div`
  display: flex;
  flex-wrap: nowrap;
  gap: 4px;
  justify-content: space-between;
  width: 100%;
`,pD=K.div`
  align-items: center;
  column-gap: ${e=>e.theme.space.sm};
  display: grid;
  grid-template-columns: ${e=>e.$tapeDrive?`minmax(3.4rem, max-content)`:`3.4rem`} minmax(0, 1fr);
  width: 100%;
`,mD=K.span`
  color: ${e=>e.theme.color.textMuted};
  font-size: 0.72rem;
  font-variant-numeric: tabular-nums;
  font-weight: 600;
  overflow: hidden;
  text-align: right;
  text-overflow: ellipsis;
  white-space: nowrap;
`,hD=K(mD)`
  line-height: 1.15;
  white-space: normal;

  > span {
    display: block;
    white-space: nowrap;
  }
`,gD=K.div`
  position: relative;
  width: 100%;
  min-height: 1.8rem;
  border-radius: ${e=>e.theme.radius.md};
  overflow: hidden;
  background: color-mix(in srgb, ${e=>e.theme.color.surfaceSunken} 45%, ${e=>e.theme.color.surface});
  display: flex;
  align-items: center;
  justify-content: center;
`,_D=K.div`
  position: absolute;
  inset: 0;
  background: ${e=>e.theme.color.accent};
  opacity: 0.35;
  transform-origin: left center;
  transform: scaleX(${e=>e.$fill});
`,vD=K.span`
  position: relative;
  font-family: ${e=>e.theme.font.display};
  font-size: ${e=>e.theme.type.scale.sm.size};
  font-weight: 600;
  color: ${e=>e.theme.color.text};
  font-variant-numeric: tabular-nums;
`,yD=K.div`
  color: ${e=>e.theme.color.textMuted};
  display: flex;
  font-size: 0.72rem;
  font-variant-numeric: tabular-nums;
  justify-content: space-between;
  margin-top: 0.15rem;
`,bD=K.div`
  position: relative;
  flex: 1 1 1.2rem;
  min-width: 0;
  max-width: 2rem;
  aspect-ratio: 1;
  display: inline-flex;
  align-items: center;
  justify-content: center;
  overflow: hidden;
  border-radius: 50%;
  border: 1.5px solid ${e=>e.$full?e.theme.color.accent:e.theme.color.surfaceSunken};
  background: ${e=>e.$full?`color-mix(in srgb, ${e.theme.color.accent} 40%, transparent)`:`transparent`};
`,xD=K.div`
  position: absolute;
  inset: 0;
  background: ${e=>e.theme.color.accent};
  opacity: 0.8;
  transform-origin: left center;
  transform: scaleX(${e=>e.$fill});
`,SD=K(aa)`
  /* Left padding gives back the 1px border so the pill's text lines up with the title above. */
  padding: 0 0.5rem 0 calc(0.5rem - 1px);
  min-height: 0;
  border-width: 1px;
  font-size: ${e=>e.theme.type.scale.xs.size};
  /* 12px line + 1px borders = the 14px of the pool tile's own second line. */
  line-height: 12px;

  &::before {
    content: '';
    position: absolute;
    inset: -6px -1px;
  }
  /* The pill's own padding must not shift its label off the lake's left/right text edges. */
  margin: 0 -0.5rem;
`,CD=K.hr`
  width: 100%;
  border: none;
  border-top: 1px solid ${e=>e.theme.color.border};
  margin: 0;
`,wD=(e,t)=>`${e.toLocaleString(`en-US`)} ${t}`,TD=e=>{let t=[];for(let n=1;n<=10;n+=1){let r=getDataLakeDepositedUnits(n)(e),i=Pm(e,n),a=Fm(e,n)>0;(r>0||(i?.purchased??0)>0||(i?.boostersUnlocked??!1)||a)&&t.push(n)}return t},ED=({actions:e,state:t,bare:n=!1,tierIndex:r,section:i,onOpenPower:a,onToggle:o,expanded:s})=>{let c=i!==`body`,l=i!==`header`,u=i===`header`,{requestReset:d,dialog:f}=xS([r,t.era?.count,t.purge?.count,JSON.stringify(t.intro?.poolResetCount??{})].join(`:`)),p=r==null?TD(t):[r];if(p.length===0)return null;let m=(0,J.jsx)(ZE,{children:p.map(n=>{let r=Nm(n),i=dh(n)(t),f=$r[n-1]??`Cells`,p=Qr[n-1]??`Cell`,m=zh(n),h=Lm(t,n),g=!Im(t,n)&&ci[Fm(t,n)+1],_=Dp(h*m,n),v=Dp(i*m,n),y=Vm(t,n),b=Wm(t,n),x=Gm(t,n),S=Jm(t,n),C=(y[1e3]??0)>0,w=ii.includes(S?.target),T=C?Math.min(ri,ti.reduce((e,t)=>e+(b[t]??0)*t,0)+qm(t,n)):0,E=Qm(t,n),D=$m(t,n),O=Xh(t,n),k=Jh(t,n),A=lh(t,n),j=vd(t,n),M=jh(t,n),N=Ch(t,n),P=!N&&wh(t,n),F=Ah(t,n),ee=Nh(t,n),I=Zm(t,n)*m,L=eh(t,n),R=L&&Kh(t,n),z=R||L&&j&&Zd(t,n)>=Yd(t,n)?Kd(t,n)*(R?nf(t,n):1)*ch(t,n):0,te=ee||O&&!F&&!P&&!N,ne=o&&u?y7(t,n):null,re={flush:`Flush Pool`,scale:`Scale Out`,buy:`Buy ${p}`}[ne?.kind],ie=i*m,ae=!te&&A&&!P&&z>0&&i<=h&&I<ie?uD((ie-I)/z):null,B=A?E/100:0,oe=(0,J.jsxs)(J.Fragment,{children:[(0,J.jsx)(mE,{children:Ty}),v,(0,J.jsx)(`span`,{"aria-hidden":`true`,children:` → ${Ey[n-1]}`})]}),se=(0,J.jsxs)(J.Fragment,{children:[(0,J.jsxs)(nD,{children:[(0,J.jsx)(mE,{children:`🏞️`}),r]}),(0,J.jsx)(`span`,{children:`Lake`})]}),ce=`${A?E:0}%`;return(0,J.jsxs)(QE,{"aria-label":c?`${r} lake`:void 0,children:[c&&(0,J.jsxs)(rD,{$flush:u,children:[(0,J.jsxs)($E,{children:[(0,J.jsx)(eD,{title:`${r} Data Lake — funds ${f}`,children:o?(0,J.jsxs)(tD,{type:`button`,"aria-label":`${r} Lake`,"aria-description":u&&re?`${re} available`:void 0,"aria-expanded":s,onClick:o,children:[se,u&&re&&(0,J.jsx)(iD,{"data-lake-attention":re,"aria-hidden":`true`,$important:ne?.level===`high`})]}):a?(0,J.jsx)(tD,{type:`button`,"aria-label":`${r} Lake: Go to Power`,onClick:()=>a(n),children:se}):se}),(0,J.jsxs)(cD,{title:`Current fill speed`,children:[`⚡ `,ap(z),`/s`]})]}),o&&a&&!u&&(0,J.jsx)(tD,{type:`button`,"aria-label":`${r} Lake: Go to Power`,style:{minHeight:44},onClick:()=>a(n),children:`⚡ Power →`}),(!o||!u)&&(0,J.jsxs)(aD,{children:[F?(0,J.jsx)(dD,{title:`Auto-converting toward the next ${p} — drawing from this pool's own staging until ${v} is banked, then buys 1 and stops`,children:oe}):P?(0,J.jsx)(dD,{title:`${f} are already at the max — spend or charge it up first`,children:oe}):M?(0,J.jsx)(dD,{title:`Automatically buys the next ${p} for ${v} whenever this lake has enough stored`,children:oe}):N?(0,J.jsx)(SD,{"aria-label":`buy 1 ${p} from the ${r} Data Lake`,onClick:()=>e.startDataLakeAutoConvert(n),title:`Buy 1 ${p} for ${v}`,type:`button`,variant:`success`,children:(0,J.jsx)(la,{children:oe})}):A?(0,J.jsx)(SD,{"aria-label":`start converting toward 1 ${p} from the ${r} Data Lake`,onClick:()=>e.startDataLakeAutoConvert(n),title:`Draws from this pool's own staging automatically until ${v} is banked, then buys 1 ${p} and stops — automatic overflow fill takes over once this entire pool is built`,type:`button`,variant:`success`,children:(0,J.jsx)(la,{children:oe})}):(0,J.jsx)(dD,{title:`Build a ${Tp(m)} disk in Storage to unlock ${f} here`,children:oe}),ee?(0,J.jsx)(SD,{"aria-label":`flush the ${r} Storage Pool`,onClick:()=>d({key:`compactPool`,title:`Flush ${r} Storage Pool?`,confirmLabel:`Flush Pool`,gain:[`+${wD(1e3,r)} permanent Tape Drive capacity`,`Free rebuild`],lose:[`This pool’s live storage`,`This pool’s lake contents`],keep:[`Other pools`,`Power`,`Earlier pool bonuses`,`Factory progress`],run:()=>e.flushStoragePool(n)}),title:`Empty this pool and lake, add ${wD(1e3,r)} of permanent Tape Drive capacity, and begin free automatic disk rebuilding`,type:`button`,variant:`prestige`,children:(0,J.jsx)(la,{children:`🗜 Flush Pool`})}):O&&!F&&!P&&!N?(0,J.jsx)(SD,{"aria-label":`increase the ${r} Data Lake's capacity ×10`,onClick:()=>d({key:`scaleOut`,title:`Scale Out ${r}?`,confirmLabel:`Scale Out`,gain:`Capacity: ${_} → ${Dp(g*m,n)}`,lose:[`Deposits in this lake`],keep:[`Storage Pool disks`,`Power`,`Other lakes`],run:()=>e.doubleDataLakeCapacity(n)}),title:`Empties the lake (${Tp(k)} banked) to grow its capacity from ${_} to ${Dp(g*m,n)} — unlocked by completing that array in Storage`,type:`button`,variant:`prestige`,children:(0,J.jsx)(la,{children:`⚡ Scale Out`})}):ae?(0,J.jsxs)(lD,{title:`Time until the next Cell's cost is banked at the current fill speed`,children:[`⏳ `,ae]}):null]}),u?(0,J.jsx)(oD,{$withBar:!0,title:D?`Banked toward the next ${p} (${v})`:`The next ${p} costs more than this lake can hold (${v}) — Scale Out or Flush Pool`,children:ce}):(0,J.jsx)(oD,{$withBar:!0,title:`Currently filled`,children:tp(Pp(I,n))}),(0,J.jsx)(sD,{role:`progressbar`,"aria-label":`${r} lake fill progress`,"aria-valuenow":A?E:0,"aria-valuemin":0,"aria-valuemax":100,$fill:B})]}),l&&C&&(0,J.jsxs)(gD,{role:`progressbar`,"aria-label":`${r} storage ready for Tape Drives`,"aria-valuenow":Math.floor(T*100)/100,"aria-valuemin":0,"aria-valuemax":1e3,"aria-valuetext":`${Dp(Math.floor(T*100)/100*m,n)} of ${wD(1e3,r)}`,title:`Spend the data already stored on Boosters, or let it fill before consolidating into a Tape Drive`,children:[(0,J.jsx)(_D,{$fill:T/1e3}),(0,J.jsxs)(vD,{children:[Dp(Math.floor(T*100)/100*m,n),` / `,wD(1e3,r)]})]}),l&&!C&&(()=>{let e=A?qm(t,n):0,i=Tp(m);return(0,J.jsxs)(gD,{role:`progressbar`,"aria-label":`${r} lake pool — fills its ${i} buffer`,"aria-valuenow":Math.round(e*100),"aria-valuemin":0,"aria-valuemax":100,title:A?`${r} Lake buffer — pool input fills this permanent ${i} buffer first; each full buffer is then moved into a ${i} disk (or consolidated with 9 disks of every smaller size into a larger one)`:`${r} Lake pool — waiting on a ${i} disk to be built in Storage before this can start filling`,children:[(0,J.jsx)(_D,{$fill:e}),(0,J.jsx)(vD,{children:A?`${Tp(x)} / ${i} buffer`:`Locked · 0 / ${i}`})]})})(),l&&S&&(!C||w)&&(()=>{let e=Ym(t,n),i=w,a=i?`${wD(S.target,r)} Tape Drive`:`${Dp(m*S.target,n)} disk`;return(0,J.jsxs)(`div`,{title:`Moving the full buffer${S.target>1?` and all smaller storage`:``} into one ${a}`,children:[(0,J.jsxs)(yD,{children:[(0,J.jsxs)(`span`,{children:[`→ `,a]}),(0,J.jsxs)(`span`,{children:[Math.round(e*100),`%`]})]}),(0,J.jsx)(sD,{role:`progressbar`,"aria-label":i?`Building a ${a}`:`${r} lake transfer — building a ${a}`,"aria-valuenow":Math.round(e*100),"aria-valuemin":0,"aria-valuemax":100,$fill:e,style:{marginTop:`0.2rem`}})]})})(),l&&ai.filter(e=>(y[e]??0)>0&&(!C||ii.includes(e))).map(e=>{let i=b[e]??0,a=y[e],o=A&&S?.target===e,s=m*e,c=o?Ym(t,n):0,l=ii.includes(e),u=l?wD(e,r):Dp(s,n),d=l?`${u} Tape Drive`:`${u} lake disk`;return(0,J.jsxs)(pD,{$tapeDrive:l,children:[l?(0,J.jsxs)(hD,{"aria-hidden":`true`,children:[(0,J.jsx)(`span`,{children:`Tape Drive`}),(0,J.jsx)(`span`,{children:u})]}):(0,J.jsx)(mD,{"aria-hidden":`true`,children:u}),(0,J.jsx)(fD,{role:`group`,"aria-label":l?`${d}s`:`${r} lake ${u} disks`,children:Array.from({length:a},(e,t)=>{let n=t<i,r=!n&&t===i&&o;return(0,J.jsx)(bD,{$full:n,"aria-label":n?`full ${d}`:r?`filling ${d}, ${Math.round(c*100)}%`:`empty ${d}`,children:r&&(0,J.jsx)(xD,{$fill:c})},t)})})]},e)}),l&&(0,J.jsx)(ua,{role:`progressbar`,"aria-label":`${r} lake deposits`,"aria-valuenow":Math.round((h>0?Math.min(1,Zm(t,n)/h):0)*100),"aria-valuemin":0,"aria-valuemax":100})]},n)})});return n?(0,J.jsxs)(J.Fragment,{children:[c&&!u&&(0,J.jsx)(CD,{}),m,f]}):(0,J.jsxs)(G9,{"aria-label":`Data Lakes`,children:[m,f]})},DD=K.section`
  --mission-accent: ${e=>e.theme.color.accent};
  width: 100%;
  min-width: 0;
  box-sizing: border-box;
  display: grid;
  gap: 0.3rem;
  padding: 0.48rem 0.65rem;
  border: 1px solid ${e=>e.theme.color.borderStrong};
  border-radius: 0.65rem;
  background: ${e=>e.theme.color.surface};
  background:
    linear-gradient(112deg, color-mix(in srgb, var(--mission-accent) 13%, transparent), transparent 65%),
    ${e=>e.theme.color.surface};
  color: ${e=>e.theme.color.text};
  font-variant-numeric: tabular-nums;
  overflow-wrap: anywhere;

  p { margin: 0; }
`,OD=K.div`
  display: grid;
  grid-template-columns: auto minmax(0, 1fr) auto;
  align-items: baseline;
  gap: 0.42rem;

  h2 { margin: 0; font: 700 0.93rem/1.2 ${e=>e.theme.font.display}; }
`,kD=K.span`
  display: grid;
  place-items: center;
  width: 1.25em;
  height: 1.25em;
  align-self: center;
  color: var(--mission-accent);

`,AD=K.p`
  color: ${e=>e.theme.color.textMuted};
  font-size: 0.81rem;
  line-height: 1.33;
`,jD=K.span`
  white-space: nowrap;
  font: 600 0.72rem/1.2 ${e=>e.theme.font.mono};
`,MD=K.div`
  height: 0.34rem;
  border-radius: 0.12rem;
  background: ${e=>e.theme.color.borderStrong};
  overflow: hidden;
  /* Ten visible segments; the actual fill stays continuous and exact. */
  mask-image: repeating-linear-gradient(to right, #000 0 calc(10% - 2px), transparent calc(10% - 2px) 10%);

  &::before {
    content: '';
    display: block;
    width: var(--mission-progress);
    height: 100%;
    background: var(--mission-accent);
  }
`,ND=K(AD)`
  display: flex;
  align-items: baseline;
  gap: 0.35rem;
`,PD=K.dl`
  display: flex;
  flex-wrap: wrap;
  gap: 0.2rem 0.8rem;
  margin: 0;
  color: ${e=>e.theme.color.textMuted};
  font-size: 0.75rem;
  line-height: 1.25;

  > div { display: flex; gap: 0.3rem; align-items: baseline; min-width: 0; }
  dd { margin: 0; min-width: 0; }
  dt {
    flex: none;
    font: 700 0.66rem/1.2 ${e=>e.theme.font.mono};
    text-transform: uppercase;
  }
`,FD=({label:e,step:t})=>t&&(0,J.jsxs)(`div`,{children:[(0,J.jsx)(`dt`,{children:e}),(0,J.jsxs)(`dd`,{children:[t.title,t.value&&` · ${t.value}`]})]}),ID=({mission:e,onContinue:t,continueLabel:n,onShown:r})=>{let i=(0,W.useId)(),a=e?.id;if((0,W.useEffect)(()=>{a&&r?.(a)},[a,r]),!e)return null;let{now:o,next:s,later:c}=e,l=o.progress,u=l?Math.max(0,Math.min(l.current,l.target)):0,d=l&&`${X(u)} / ${X(l.target)}`,f=l&&`${d} ${l.unit}`,p=e=>e&&e.title!==o.title&&e.title!==o.action,m=p(s),h=p(c)&&(!m||s.title!==c.title||s.value!==c.value);return(0,J.jsxs)(DD,{"aria-label":`Current mission`,children:[(0,J.jsxs)(OD,{children:[(0,J.jsx)(kD,{"aria-hidden":`true`,children:(0,J.jsx)(`svg`,{width:`100%`,height:`100%`,viewBox:`0 0 20 20`,fill:`none`,stroke:`currentColor`,strokeWidth:`1.5`,children:(0,J.jsx)(`path`,{d:`M10 2 18 10 10 18 2 10Z M10 6.5 13.5 10 10 13.5 6.5 10Z`})})}),(0,J.jsx)(`h2`,{id:i,children:o.title}),l&&(0,J.jsx)(jD,{"aria-hidden":`true`,children:d})]}),l&&(0,J.jsx)(MD,{role:`progressbar`,"aria-label":l.label,"aria-labelledby":l.label?void 0:i,"aria-valuemin":0,"aria-valuemax":l.target,"aria-valuenow":u,"aria-valuetext":f,style:{"--mission-progress":`${l.target>0?100*u/l.target:0}%`}}),o.hint&&o.hint!==o.title&&(0,J.jsx)(AD,{children:o.hint}),o.tip&&(0,J.jsxs)(ND,{children:[(0,J.jsx)(`span`,{"aria-hidden":`true`,children:`📶`}),(0,J.jsx)(`span`,{children:o.tip})]}),(m||h)&&(0,J.jsxs)(PD,{children:[m&&(0,J.jsx)(FD,{label:`Next`,step:s}),h&&(0,J.jsx)(FD,{label:`Later`,step:c})]}),t&&(0,J.jsx)(aa,{type:`button`,variant:`primary`,onClick:t,children:o.action??n})]})},LD=K.div`
  overflow: hidden;
  margin: 0.3rem 0;
  border: 1px solid ${e=>e.theme.color.border};
  border-radius: ${e=>e.theme.radius.sm};
  font-size: 0.75rem;
`,RD=K.div.attrs(ia)`
  box-sizing: border-box;
  display: grid;
  grid-template-columns: minmax(0, 1fr) auto minmax(0, 1fr);
  align-items: center;
  min-height: 3rem;
  gap: 0.35rem;
  padding: 0.3rem 0.55rem;
  ${ra}
`,zD=K.span`
  justify-self: end;
  color: ${e=>e.theme.color.text};
  text-align: right;
  line-height: 1.2;
`,BD=K.div.attrs(ia).attrs(e=>({$progressColor:e.theme.color.accent}))`
  position: relative;
  box-sizing: border-box;
  min-height: 3rem;
  border-top: 1px solid ${e=>e.theme.color.border};
  ${ra}
`,VD=K.div`
  position: absolute;
  inset: 0;
  display: grid;
  grid-template-columns: repeat(${e=>e.$total}, minmax(0, 1fr));

  > span:not(:last-child) {
    box-shadow: inset -1px 0 ${e=>e.theme.color.border};
  }
`,HD=K.strong`
  justify-self: center;
  font-family: ${e=>e.theme.font.display};
  font-size: ${e=>e.theme.type.scale.md.size};
  font-variant-numeric: tabular-nums;
`,UD=K(HD)`
  position: absolute;
  inset: 0;
  display: grid;
  place-content: center;
`,WD=(e,t,n,r)=>{let{intro:i}=e;if((i.disksBuiltTotal?.[n]??0)<=(i.disks?.[n]??0))return Yd(e,t)<n?{label:`Waiting for pool capacity`,fill:0,priority:0}:{label:`Preparing next disk`,fill:0,priority:0};let a=Xp(e,n);if(a){if(a.segmentsCollected>=10)return{label:`Filling from write cache`,fill:tm(a),priority:3};let n=Qp(a),r=Zd(e,t)>pf(e,t),i=n.some(t=>!Cm(e,t.size));return{label:r||i?`Filling from write cache`:n.length?`Waiting for Factory demand to clear`:`Waiting for staging`,fill:((a.segmentsCollected??0)+em(a))/10,priority:r||i?3:2}}if(n!==r)return{label:`Preparing next disk`,fill:0,priority:0};let o=hm(e,n),s=i.diskCache?.[n]??0;if(o){let t=vm(e,n);return{label:t?`Waiting for Factory demand to clear`:`Filling from read cache`,fill:_m(o),priority:t?2:3}}if(s>=n&&Cm(e,n))return{label:`Waiting for Factory demand to clear`,fill:1,priority:2};let c=Zd(e,t)>0;return{label:c?`Filling read cache`:`Waiting for staging`,fill:s/n,priority:c?3:2}},GD=({poolIndex:e,state:t})=>{let n=Sd(t,e);if(!n)return null;let{readSize:r,remainingSizes:i,restored:a,total:o}=n,s=i.map(n=>({size:n,...WD(t,e,n,r)})).reduce((e,t)=>!e||t.priority>e.priority?t:e,null),c=Math.min(100,Math.max(0,Math.floor(s.fill*100)||0)),l=`${Dp(s.size,e)} disk`;return(0,J.jsxs)(LD,{"aria-label":`Pool Flush recovery`,role:`region`,children:[(0,J.jsxs)(RD,{role:`progressbar`,"aria-label":s.label,"aria-valuenow":c,"aria-valuetext":`${c}% for ${l}`,"aria-valuemin":0,"aria-valuemax":100,$progress:c,children:[(0,J.jsx)(`strong`,{children:l}),(0,J.jsxs)(HD,{"aria-hidden":`true`,children:[c,`%`]}),(0,J.jsx)(zD,{children:s.label})]}),(0,J.jsxs)(BD,{role:`progressbar`,"aria-label":`Disks restored`,"aria-valuemax":o,"aria-valuemin":0,"aria-valuenow":a,"aria-valuetext":`${a} of ${o} disks restored`,$progress:a/o*100,children:[(0,J.jsx)(VD,{$total:o,"aria-hidden":`true`,children:Array.from({length:o},(e,t)=>(0,J.jsx)(`span`,{},t))}),(0,J.jsxs)(UD,{"aria-hidden":`true`,children:[a,`/`,o]})]})]})},KD=K.div`
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: ${e=>e.theme.space.md};
  width: 100%;
  max-width: 480px;
  margin: 0 auto;
  padding: var(--tens-grouped-page-gap, var(--tens-phone-page-top, calc(1.25rem + env(safe-area-inset-top))))
    ${e=>e.theme.space.md} ${e=>e.theme.space.lg};
  color: ${e=>e.theme.color.text};

  ${e=>e.$tabletSinglePage&&G`
    /* Keep portrait comfortable to read and leave narrow or split panes on the
       compact layout. Width is measured inside the rail/safe-area, not at the screen. */
    @container game-pane (min-width: 640px) {
      max-width: 620px;
    }

    @media (orientation: landscape) {
      @container game-pane (min-width: 900px) {
        align-items: start;
        box-sizing: border-box;
        display: grid;
        grid-template-columns: repeat(${e.$multiplePools?2:1}, minmax(0, 1fr));
        gap: 0.8rem;
        max-width: min(970px, calc(100% - 3rem));
        padding-inline: 0;

        > * {
          grid-column: 1 / -1;
          min-width: 0;
        }

        /* The cards SidePanelTop keeps in the page's column span it, as before. */
        > [data-side-panel-top-slot] > * > * {
          grid-column: 1 / -1;
          min-width: 0;
        }

        ${e.$multiplePools&&G`
          > [data-foundry-pool] {
            grid-column: auto;
          }
        `}
      }
    }
  `}
`,qD=K.p`
  grid-area: 1 / 2 / ${e=>e.$bonusActive?2:-1} / 3;
  min-width: 0;
  margin: 0;
  font-family: ${e=>e.theme.font.display};
  font-size: ${e=>e.$bonusActive?e.theme.type.scale.md.size:e.theme.type.scale.xl.size};
  line-height: 1;
  font-weight: 700;
  text-align: center;
  white-space: nowrap;
  overflow: hidden;
  text-overflow: ellipsis;
  text-shadow: 0 0 2px ${e=>e.theme.color.surface};

  @container game-pane (max-width: 360px) {
    ${e=>e.$bonusActive&&G`font-size: ${e.theme.type.scale.sm.size};`}
  }
`,JD=K.button`
  position: relative;
  width: 100%;
  aspect-ratio: 5 / 2;
  border: 1.5px solid ${e=>e.theme.color.accent};
  border-radius: ${e=>e.theme.radius.lg};
  background: ${e=>e.theme.color.surfaceSunken};
  color: ${e=>e.disabled?e.theme.color.disabled:e.theme.color.accent};
  font-family: ${e=>e.theme.font.display};
  font-size: ${e=>e.theme.type.scale.xl.size};
  font-weight: 700;
  cursor: pointer;
  transition: filter 0.15s ease, transform 0.05s ease;

  &:hover:not(:disabled):not([aria-disabled='true']) {
    filter: brightness(1.2);
  }

  &:active:not(:disabled):not([aria-disabled='true']) {
    transform: scale(0.98);
  }

  &:focus-visible {
    outline: 2px solid ${e=>e.theme.color.accent};
    outline-offset: 2px;
  }

  &:disabled {
    cursor: not-allowed;
  }
`,YD=({theme:e})=>G`
  border: 1.5px solid color-mix(in srgb, ${e.color.borderStrong} 65%, ${e.color.text});
  box-shadow: ${e.shadow.md};
`,XD=({theme:e})=>`color-mix(in srgb, ${e.color.surfaceSunken} 45%, ${e.color.surface})`,ZD=K.div`
  display: flex;
  flex-direction: column;
  gap: ${e=>e.theme.space.sm};
  width: 100%;
  padding: ${e=>e.theme.space.sm} 0.5rem 0.5rem;

  ${e=>G`
  button {
    background-color: ${XD(e)};
    border-width: 1px;
    border-color: color-mix(in srgb, currentColor 45%, transparent);
  }
`}
`,QD=K(G9)`
  width: 100%;
  padding: 0;
  overflow: hidden;
  ${YD}
  ${e=>e.$showDiskPasses&&G`gap: 0;`}

  button {
    background-color: ${XD};
    border: 0;
    border-radius: 0;
    min-block-size: ${e=>e.$showDiskPasses?`3rem`:`auto`};
  }
`,$D=K.p`
  margin: 0;
  padding: 0.42rem 0.68rem;
  color: ${e=>e.theme.color.textMuted};
  font-size: 0.78rem;
  line-height: 1.35;
  border-top: 1px solid ${e=>e.theme.color.border};
`,eO=e=>{if(!Number.isFinite(e))return`—`;let t=Math.max(1,Math.ceil(e)),n=Math.floor(t/86400);return n>0?`${n}d ${Math.floor(t%86400/3600)}h`:Cu(t)},tO=(e,t,n,r)=>oo(e,t,t,n,r),nO=(e,t,n,r)=>{if(!(n>0))return 1/0;let i=Math.max(0,e-t);return i===0?e/n:r>0?Math.max(e/n,i/r):1/0},rO=(e,t,n,r)=>{let i=tO(e,t,n,r);return i===null?null:eO(i)},iO=K.div`
  display: flex;
  gap: ${e=>e.theme.space.sm};
  width: 100%;

  > button {
    flex: 1;
    min-width: 0;
  }
`,aO=K.div`
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 2px;
  min-width: 0;
`,oO=Mn`
  from { clip-path: inset(0 100% 0 0); }
  to { clip-path: inset(0 0 0 0); }
`,sO=K.span`
  display: inline-block;
  animation: ${oO} 1.2s steps(4, jump-none) infinite;
  @media (prefers-reduced-motion: reduce) {
    animation: none;
  }
`,cO=K.div`
  display: grid;
  grid-template-columns: minmax(0, 1fr) auto minmax(0, 1fr);
  grid-template-rows: auto auto;
  column-gap: ${e=>e.theme.space.md};
  width: 100%;
  min-width: 0;
  text-align: left;
`,lO=K.span`
  grid-column: 1;
  grid-row: 1;
  align-self: start;
  justify-self: start;
  font-family: ${e=>e.theme.font.display};
  font-size: ${e=>e.theme.type.scale.sm.size};
  line-height: ${e=>e.theme.type.scale.sm.lineHeight};
  font-weight: 700;
  max-width: 100%;
  overflow: hidden;
  text-overflow: ellipsis;
  white-space: nowrap;
`,uO=K.span`
  grid-column: 1;
  grid-row: 2;
  align-self: end;
  justify-self: start;
  font-size: 0.7rem;
  font-weight: 500;
  opacity: 0.85;
  font-variant-numeric: tabular-nums;
  max-width: 100%;
  overflow: hidden;
  text-overflow: ellipsis;
  white-space: nowrap;
  @container game-pane (max-width: 360px) {
    font-size: 0.62rem;
  }
`,dO=K.span`
  grid-column: 2;
  grid-row: 1 / span 2;
  align-self: center;
  justify-self: center;
  font-family: ${e=>e.theme.font.display};
  /* Same size as the Data Lake's filled balance (LakeFilledText). */
  font-size: ${e=>e.theme.type.scale.lg.size};
  /* Like the pool/stream balance, the figure must not make the tile taller than its two text rows. */
  line-height: 1;
  font-weight: 700;
  font-variant-numeric: tabular-nums;
  @container game-pane (max-width: 360px) {
    font-size: ${e=>e.theme.type.scale.md.size};
  }
`,fO=K.span`
  grid-column: 3;
  grid-row: 2;
  align-self: end;
  justify-self: end;
  font-size: 0.7rem;
  font-weight: 500;
  opacity: 0.85;
  font-variant-numeric: tabular-nums;
  white-space: nowrap;
`,pO=K.span`
  grid-column: 3;
  grid-row: 1;
  justify-self: end;
  font-size: ${e=>e.theme.type.scale.sm.size};
  font-weight: 600;
  font-variant-numeric: tabular-nums;
  white-space: nowrap;
`,mO=K(sD)`
  margin-top: 0;
`,hO=K.span`
  font-size: 0.75em;
  font-weight: 500;
  opacity: 0.85;
  max-width: 100%;
  overflow: hidden;
  text-overflow: ellipsis;
  white-space: nowrap;
`,gO=K(G9)`
  width: 100%;
  gap: 0;
  padding: 0;
  overflow: hidden;
  ${YD}
  ${e=>e.$boosted&&ZT}
`,_O=K(G9)`
  width: 100%;
  display: grid;
  align-items: stretch;
  padding:0;
  gap:0;
  overflow:hidden;
  ${YD}
  ${e=>e.$boosted&&ZT}
  & > * {min-width:0}
  & > :first-child {border:0;border-radius:0;box-shadow:none;background:none}
  & > :not(:first-child) {border-top:1px solid ${e=>e.theme.color.border}}
  ${e=>e.$selected&&G`border-color:${e=>e.theme.color.accent};`}
`,vO=K.section`
  display:flex;
  flex-direction:column;
  padding:${e=>e.$power?`.35rem .75rem .5rem`:`.55rem .75rem`};
  gap:.4rem;
  min-width:0;
`,yO=K.div`
  padding: calc(0.6rem - 1px) 0.75rem 0.6rem;
  border-top: 1px solid ${e=>e.theme.color.border};
  &:empty {
    display: none;
  }
`,bO=K.div`
  display: flex;
  flex-direction: column;
  gap: ${e=>e.theme.space.sm};
  padding: ${e=>e.theme.space.sm} 0.5rem 0.5rem;
`,xO=K.div`
  ${e=>e.$panel?G`padding-top: ${e.theme.space.xs};`:G`display: contents;`}
`,SO=K(G9)`
  width: 100%;
  gap: 0;
  padding: 0;
  overflow: hidden;
  ${YD}
  ${e=>e.$boosted&&ZT}

  > :first-child {
    border-bottom-left-radius: 0;
    border-bottom-right-radius: 0;
  }
`,CO=K.button`
  position: absolute;
  inset: 0;
  z-index: 0;
  width: 100%;
  margin: 0;
  padding: 0;
  border: 0;
  border-radius: inherit;
  background: transparent;
  cursor: pointer;

  transition: background 0.15s ease;

  &:hover:not(:disabled) {
    background: color-mix(in srgb, currentColor 10%, transparent);
  }

  &:active:not(:disabled) {
    background: color-mix(in srgb, currentColor 18%, transparent);
  }

  &:focus-visible {
    outline: 2px solid ${e=>e.theme.color.accent};
    outline-offset: 2px;
  }

  &:disabled {
    cursor: not-allowed;
  }
`,wO=K.div`
  position: relative;
  z-index: 1;
  width: 100%;
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 0.15rem;
  pointer-events: none;
`,TO=K.button`
  display: flex;
  align-items: baseline;
  gap: ${e=>e.theme.space.xs};
  margin: 0;
  padding: 0;
  border: 0;
  background: transparent;
  color: inherit;
  font: inherit;
  cursor: pointer;
  pointer-events: auto;
  border-radius: ${e=>e.theme.radius.sm};

  &:focus-visible {
    outline: 2px solid ${e=>e.theme.color.accent};
    outline-offset: 2px;
  }
`,EO=K.div`
  display: grid;
  grid-template-columns: minmax(0, 1fr) fit-content(42%) minmax(0, 1fr);
  grid-template-rows: minmax(1.25rem, auto) auto;
  align-items: center;
  column-gap: ${e=>e.theme.space.xs};
  row-gap: 0.15rem;
  width: 100%;

  > h3 {
    grid-area: 1 / 1;
    min-width: 0;

    > button, > span {
      min-width: 0;
      max-width: 100%;
    }
  }

  > button {
    grid-area: 1 / 3;
    max-width: 100%;
    overflow: hidden;
    text-overflow: ellipsis;
  }

  @container game-pane (max-width: 360px) {
    column-gap: 0.125rem;
  }
`,DO=K.h3`
  display: flex;
  align-items: baseline;
  gap: ${e=>e.theme.space.xs};
  margin: 0;
  min-width: 0;
  font-family: ${e=>e.theme.font.display};
  font-size: ${e=>e.theme.type.scale.sm.size};
  line-height: ${e=>e.theme.type.scale.sm.lineHeight};
  font-weight: 700;
  color: ${e=>e.theme.color.text};
`,OO=K.span`
  flex-shrink: 0;
`,kO=K(K.span`
  flex-shrink: 0;
  margin-left: auto;
  font-size: ${e=>e.theme.type.scale.sm.size};
  font-weight: 600;
  color: ${e=>e.$color??e.theme.color.textMuted};
  font-variant-numeric: tabular-nums;
  white-space: nowrap;
`).attrs({as:`button`,type:`button`})`
  margin: 0 0 0 auto;
  padding: 0;
  border: 0;
  background: transparent;
  font-family: inherit;
  line-height: inherit;
  cursor: pointer;
  pointer-events: auto;
  border-radius: ${e=>e.theme.radius.sm};

  &:focus-visible {
    outline: 2px solid ${e=>e.theme.color.accent};
    outline-offset: 2px;
  }
`,AO=K.div.attrs(ia)`
  width: 100%;
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 0.3rem;
  padding: 0.6rem 0.75rem;
  border: 0;
  border-radius: ${e=>e.theme.radius.sm};
  color: ${e=>e.theme.color.text};
  ${ra}
  background-color: ${XD};
`,jO=K(AO)`
  position: relative;
`,MO=K(AO)`
  align-items: stretch;
  padding-top: calc(0.6rem - 1px);
  border-top: 1px solid ${e=>e.theme.color.border};
  border-radius: 0;
`,NO=K.div`
  position: absolute;
  inset: 0;
  display: flex;
  pointer-events: none;

  > span {
    flex: 1 1 0;
    box-shadow: inset -2px 0 ${e=>e.theme.color.surfaceSunken};
  }

  > span:last-child {
    box-shadow: none;
  }
`,PO=K(AO).attrs(e=>({$progressColor:e.theme.color.accent}))`
  position: relative;
  min-block-size: 3rem;
  box-sizing: border-box;
  display: grid;
  place-items: center;
  border-top: 1px solid ${e=>e.theme.color.border};
  border-radius: 0;
  padding-block: 0.35rem;

  > strong {
    position: relative;
    font-family: ${e=>e.theme.font.display};
    font-size: ${e=>e.theme.type.scale.lg.size};
    line-height: 1;
    font-variant-numeric: tabular-nums;

    @container game-pane (max-width: 360px) {
      font-size: ${e=>e.theme.type.scale.md.size};
    }
  }
`,FO=K(AO)`
  position: relative;
  border-bottom-left-radius: 0;
  border-bottom-right-radius: 0;
`,IO=(e,t,n,r=!0)=>{let i=Wf(t,n),a=i&&e>0&&e<i.divisor?Wf(e,n):i;return r?$f(e,a):Zf(e,a)},LO=(e,t,n=``)=>{let r=n===`/s`?ip(e):Wf(e,!0);return`${ep(e/r.divisor)} → ${ep(t/r.divisor)} ${r.symbol}${n}`},RO=(e,t)=>Zf(e,Wf(e,t)),zO=5e3,BO=e=>/^[\d,]+(\.0+)?(\s|$)/.test(e),VO=e=>{let[t,n]=(0,W.useState)(null),[r,i]=(0,W.useState)(0);return(0,W.useEffect)(()=>{let e=()=>i(e=>e+1);return window.addEventListener(`pointerdown`,e),window.addEventListener(`keydown`,e),()=>{window.removeEventListener(`pointerdown`,e),window.removeEventListener(`keydown`,e)}},[]),(0,W.useEffect)(()=>{if(n(null),!BO(e))return;let t=setTimeout(()=>n(e),zO);return()=>clearTimeout(t)},[e,r]),t===e},HO=({bits:e,capacity:t,poolIndex:n,bonusActive:r,fullForDisplay:i})=>{let a=i?Dp(t,n):Fp(e,n),o=VO(a)&&!i?Pp(e,n):a;return(0,J.jsx)(qD,{$bonusActive:r,children:o})},UO=e=>Math.min(100,Math.max(0,e)),WO=K.span`
  font-size: 0.7rem;
  color: ${e=>e.theme.color.textMuted};
`,GO=8,KO=K.div`
  display: grid;
  grid-area: 2 / 1 / 3 / -1;
  grid-template-columns: 1fr 40% 1fr;
  align-items: center;
  gap: ${e=>e.theme.space.sm};
  width: 100%;
  font-size: 0.7rem;
  font-variant-numeric: tabular-nums;

  ${e=>!e.$hasBonus&&G`
    display: contents;

    > span {
      grid-row: 2;
      min-width: 0;
      white-space: normal;
      overflow-wrap: anywhere;
      line-height: 1.1;
    }

    > :first-child {
      grid-column: 1;
    }
  `}
`,qO=K.span`
  justify-self: start;
  text-align: left;
  color: ${e=>e.theme.color.textMuted};
  white-space: nowrap;
`,JO=K.span`
  justify-self: end;
  font-weight: 600;
  color: ${e=>e.theme.color.warn};
  white-space: nowrap;
`,YO=K.span`
  grid-column: 3;
  justify-self: end;
  text-align: right;
  color: ${e=>e.theme.color.textMuted};
  white-space: nowrap;
`,XO=K.div`
  position: relative;
  min-width: 0;
  height: ${GO}px;
  border-radius: ${e=>e.theme.radius.pill};
  background: transparent;
  overflow: hidden;
`,ZO=K(K.div`
  position: absolute;
  top: 0;
  bottom: 0;
  left: 50%;
  transform: translateX(-50%);
  width: ${e=>e.$widthPercent}%;
  border-radius: inherit;
  background: ${e=>e.theme.color.accent};
`)`
  background: ${e=>e.theme.color.warn};
`,QO=K.span`
  filter: drop-shadow(0 0 1px rgba(0, 0, 0, 0.85));
`,$O=({capacityText:e,bonusPercent:t=0,ariaLabel:n,timeLeftText:r=null,bufferNoun:i=`buffer`})=>{let a=Math.min(100,Math.max(0,t)),o=a>0;return(0,J.jsxs)(KO,{$hasBonus:o,children:[(0,J.jsxs)(qO,{children:[`max `,e]}),o&&(0,J.jsx)(XO,{role:`progressbar`,"aria-label":`${n} ping bonus`,"aria-valuenow":Math.round(a),"aria-valuetext":`+${Math.round(a)}%`,"aria-valuemin":0,"aria-valuemax":100,children:(0,J.jsx)(ZO,{$widthPercent:a/100*100})}),o&&(0,J.jsxs)(JO,{children:[`+`,Math.round(a),`% `,(0,J.jsx)(QO,{children:`👆`})]}),!o&&r&&(0,J.jsxs)(YO,{title:`Estimated time until this ${i} is full, following the fill multiplier and assuming nothing else draws from it`,children:[`⏳ `,r]})]})},ek=[[10,[229,72,77]],[100,[59,130,246]],[1e3,[48,164,108]]],tk=e=>{let t=ek.length-1;if(e<=ek[0][0])return`rgb(${ek[0][1].join(`,`)})`;if(e>=ek[t][0])return`rgb(${ek[t][1].join(`,`)})`;let n=ek.findIndex(([t])=>e<=t),[r,i]=ek[n-1],[a,o]=ek[n],s=Math.log(e/r)/Math.log(a/r);return`rgb(${i.map((e,t)=>Math.round(e+(o[t]-e)*s)).join(`,`)})`},nk=e=>{let{intro:t}=e,n=bp(e),r=_p(e);return r&&!t.diskBuild&&!vp(e)&&!n?Q(xp(e)):t.diskBuild?Q(t.diskBuild.size):t.diskBuildQueued&&!n&&!r?Q(gp(e)):null},rk=e=>{let{state:t}=e.game,n=Od(t),r=e.inlinePower&&e.showPower?qE(t):0,i=Math.max(n,r),[a,o]=(0,W.useState)(null),[s,c]=(0,W.useState)(null),[l,u]=(0,W.useState)({tier:0}),d=e.powerEntry&&e.inlinePower&&n>0?Math.max(1,Math.min(i,e.powerEntry.tierIndex??1)):null;(0,W.useEffect)(()=>{d!=null&&(u({tier:d,power:!0}),c(d))},[e.powerEntry,d]),(0,W.useEffect)(()=>{o(null),c(e=>e>i?null:e)},[n,i]);let f=nk(t),p=s>=1&&s<=i?s:f>=1&&f<=n?f:n,m=!!(e.tabletSinglePage&&t.intro.mainGameUnlocked&&(Lf(t)||r>0)&&i>0);return(0,J.jsx)(z9,{bare:e.inlinePower,closable:!1,defaultId:`pool-${p}`,requestedId:d==null?null:`pool-${d}`,enabled:m,label:e.inlinePower?`Tier details`:`Pool details`,mainWidth:e.inlinePower?`25rem`:`30rem`,preferDefault:!0,children:(0,J.jsx)(ik,{...e,highestPowerTier:r,openCards:l,setOpenCards:u,expandedPoolIndex:a,panelPool:p,setExpandedPoolIndex:o,setPickedPoolIndex:c})})},ik=({game:e,focusNonce:t=0,showOfflineProgress:n=!0,tabletSinglePage:r=!1,showMission:i=!0,onIntroPingMount:a,onOpenFactory:o,onOpenPower:s,expandedPoolIndex:c,panelPool:l,setExpandedPoolIndex:u,setPickedPoolIndex:d,openCards:f,setOpenCards:p,showPower:m,iPadLayout:h,inlinePower:g=!1,highestPowerTier:_=0})=>{let{actions:v,claimOfflineAdReward:y,dismissOfflineProgress:b,offlineProgress:x,state:S}=e,{intro:C}=S,w=V9(),T=nk(S)!=null,E=i?K5(S):null,D=E?.page===`foundry`||E?.now.action===`Open the Factory`?E:null,O=C.bits>=C.capacity,k=VO(IO(C.bits,C.capacity,C.byteCreated,!0)),A=!C.byteCreated&&C.bits>=8,j=Lf(S),M=j&&![C.disksBuiltTotal,C.disks,C.poolExponentBonuses].some(e=>Object.values(e??{}).some(e=>e>0)),N=Od(S),P=Ad(C,N),F=N>=2&&C.byteCreated,[ee,I]=(0,W.useState)(!1),L=(0,W.useId)(),R=w?l:c===0?null:c??N,[z,te]=(0,W.useState)(null),ne=(0,W.useRef)(null),re=(0,W.useCallback)(()=>te(null),[]),ie=e=>te(t=>t===e?null:e),ae=e=>`${tp(ap(e))}/s`,B=Zu(C),oe=e_(C),se=C.byteCreated?ae(id(C)):null,ce=ed(C),le=C.dataStreamTapBonusPercent??0,V=C.byteCreated?rO(C.bits,C.capacity,B*oe*td(C),P):null,H=_p(S),ue=xp(S),de=gp(S),fe=Cp(S,de),pe=Sp(S,de),me=Q(de),he=Math.max(0,Zd(S,me)-pf(S,me)),ge=bp(S),_e=vp(S),ve=Hu(C).toFixed(3),ye=Hu({...C,unlockedDiskSteps:Vu(C)+1}).toFixed(3),be=Tp(pp(Vu(C)+1)),{requestReset:U,dialog:xe}=xS([e.savesMeta?.activeSlotId,e.sandboxActive,S.era?.count,Vu(C),_e].join(`:`)),Se=()=>{_e&&U({key:`reformat`,prestige:!0,icon:`💿`,title:`Unlock ${be} disks?`,confirmLabel:`Reformat`,gain:[`${be} disks`,`Bitrate exponent ${ve} → ${ye}`],lose:[`Live Foundry balances`,`Pool compactions`,`Power units in automated tiers`],keep:[`Factory`,`Manual Power units`,`Previous upgrade levels for Data Stream, disks and lakes`],run:v.unlockNextDiskSize})},Ce=j?Lp(S):[],we=!H&&Rp(S),Te=C.diskBuild,Ee=!H&&!ge&&mf(S)&&!we&&!Te,De=Math.min(pe,wp(S,de)),Oe=Math.min(pe,Math.floor(De+1e-9)),ke=Oe===pe?100:UO((De-Oe)*100),Ae=ke===100?100:Math.min(99,Math.floor(ke+1e-9)),je=De>0||C.diskBuildQueued,Me=Te?UO(100-Te.remainingSeconds/Te.totalSeconds*100):ge?100:je?UO(De/pe*100):0,Ne=Tm(S,de),Pe=Sf(S),Fe=!Pe&&vf(S),Ie=xf(S),Le=!!C.capacityUpgradeQueued,Re=!!C.speedUpgradeQueued,ze=Le||Re,Be=ld(C),Ve=ud(C),He=sd(C.capacity),Ue=`×${ep(He/C.capacity)}`,We=RO(He,!0),Ge=Wu(C),Ke=Zu(Ge?{...C,capacity:He}:{...C,speedCapacity:bf(C)}),qe=`${ap(Ke)}/s`,Je=B>0?`×${Number((Ke/B).toFixed(2))}`:``,Ye=UO(C.bits/8*100),Xe=UO((C.capacityUpgradeProgress??0)/Be*100),Ze=UO((C.speedUpgradeProgress??0)/Ve*100),Qe=Re?Ze:Xe,$e=fd(C),et=$e?.cost??0,tt=$e?.progress??0,nt=$e?.multiplierPercent??100,rt=ae($e?.rate??0),it=$e?.rate??0,at=eO(it>0&&et>0?Math.max(0,et-tt)/it:1/0),ot=UO(C.bits/C.capacity*100),st=()=>{we?v.provisionDisk():v.queueDiskBuild()},ct=C.diskBuildQueued,lt=`${Oe}/${pe}`,ut=!je&&pe>1?` · ${lt}`:``,dt=`Build ${Tp(de)} Disk`,ft=!!ct&&!Te&&!ge&&!H,pt=je&&!Te&&!ge&&!H&&!_e,mt=we?he>0?`building`:`waiting for staging`:Ee?`after disk fill`:`waiting for pool`,ht=H&&!Te&&!_e&&!ge,gt=Q(ue),_t=ht?Kd(S,gt)*nf(S,gt):0,vt=ht?Math.max(0,Zd(S,gt)-pf(S,gt)):0,yt=H?C.diskBuild?`waiting for build`:Cd(S,gt)?`waiting for earlier pool`:wd(S,gt)?`waiting for pool`:Yd(S,gt)<ue||!(_t>0)?`waiting for pool capacity`:vt<=0?`waiting for staging`:null:null,bt=C.lowerRebuild?.size===ue?UO(C.lowerRebuild.progress*100):0,xt=ht?pp(Vu(C)-1):ue,St=xt>ue?`${Tp(ue)} → ${Tp(xt)}`:`${Tp(ue)} disks`,Ct=Math.min(99,Math.floor(bt)),wt=Math.min(9,C.disksBuiltTotal?.[ue]??0),Tt=Math.max(0,(1-bt/100)*ue),Et=Math.min(Tt,vt),Dt=ht&&!yt?of(S,gt)*af(S,gt):0,Ot=Tt>Et,kt=yt?1/0:nO(Tt,Et,_t,Dt),At=Te?{icon:`🏗`,label:`Building ${Tp(Te.size)} Disk`,status:`${Math.ceil(Te.remainingSeconds)}s left`}:ge?{icon:`✅`,label:`All Pools Complete (${Tp(de)})`,status:null}:H?{icon:`🔁`,label:dt,status:`Rebuilding ${Tp(ue)} first · ${yt??`automatic`}`}:ct?{icon:`⏳`,label:`Building ${Tp(de)} Disk`,status:`Queued · ${mt}`}:we?{icon:`🏦`,label:dt,status:`Ready · ${Ty} ${Tp(fe)}${ut}`}:{icon:`🏦`,label:dt,status:`${Ty} ${Tp(fe)}${ut} · tap to queue`,reason:Ee?`disk fill comes first`:`pool not ready (offline, rebuilding or too small)`},jt=nf(S,H?gt:me),Mt=100*jt,Nt=H?_t:Kd(S,me)*jt,Pt=`${tp(ap(Nt))}/s`,Ft=ht?bt:Me,It=Math.max(0,(pe-De)*de),Lt=of(S,me)*af(S,me),Rt=Math.min(It,he),zt=Nt>0?Rt/Nt+(It-Rt)/Math.max(Math.min(Nt,Lt),Number.MIN_VALUE):1/0,Bt=H?eO(kt):Ee?`—`:eO(zt),Vt=ht||j&&!ge&&!Te&&Nt>0&&ct,Ht=(0,J.jsx)(aa,{"aria-label":`reformat to unlock disk size`,onClick:Se,title:`Reformat the Byte Foundry to unlock ${be} disks. The Foundry rebuilds automatically up to its previous upgrade levels. Power tiers with Auto-charge and pool compactions restart. The bitrate exponent rises ${ve} → ${ye}.`,type:`button`,variant:`prestige`,children:(0,J.jsxs)(aO,{children:[(0,J.jsxs)(`span`,{children:[`🔁 Reformat: unlock `,be,` Disks`]}),(0,J.jsx)(hO,{children:`Bitrate exponent ${ve} → ${ye} · auto-rebuilds to your highs`})]})}),Ut=zp(S),Wt=(0,J.jsx)(aa,{"aria-label":`install first disk`,onClick:v.installStarterDisk,type:`button`,variant:`info`,$pulse:!0,children:(0,J.jsxs)(aO,{children:[(0,J.jsxs)(`span`,{children:[`💾 Install `,Tp(de),` Disk`]}),(0,J.jsx)(hO,{children:`Free · ready at once`})]})}),Gt=_e?Ht:Ut?Wt:(0,J.jsxs)(aa,{"aria-label":Te?`disk array rebuilding`:ge?`disk ladder complete`:`build disk`,"aria-description":At.reason?`${At.status} (${At.reason})`:At.status??void 0,disabled:!!Te||ge||H,onClick:st,title:Te?`Building ${Tp(Te.size)} — ${Math.ceil(Te.remainingSeconds)}s (array offline)`:ge?`All ${_d()} storage pools are complete through ${Tp(de)}`:H?`Smaller sizes are rebuilt first (one staging fill per disk, no provisioning cost) (${Tp(ue)} now); ${Tp(de)} unlocks for provisioning once they are done`:ct?`Armed — draws from the pool staging at the pool's fixed bandwidth${Ee?` once Disk Fill is done`:``} (${Oe}/${pe} passes so far)`:we?C.mainGameUnlocked?Ne?`Costs ${Tp(fe)}, paid in ${pe} pass${pe===1?``:`es`} of ${Tp(de)} each (${Oe}/${pe} collected) — creates an empty ${Tp(de)} container; its cache fills it automatically, and once full it is pulled right away to complete a ${Ne} level`:`Costs ${Tp(fe)}, paid in ${pe} pass${pe===1?``:`es`} of ${Tp(de)} each (${Oe}/${pe} collected) — creates an empty ${Tp(de)} container; its cache fills it automatically; it is pulled once its matching tier reaches the matching level`:`Uses ${Tp(fe)} from this Storage Pool. The disk starts empty and fills on its own.`:Ee?`Disk Fill comes first — click to arm this build so it starts the instant it is your turn`:`The pool isn't ready yet (offline, rebuilding or too small) — click to arm this build so it starts as soon as it is (${Oe}/${pe} passes so far)`,type:`button`,variant:ge||H?`neutral`:ct?`smart`:we?`info`:`neutral`,$progress:pt?ke:Ft,$pulse:ft,children:[Vt?(0,J.jsxs)(cO,{children:[(0,J.jsxs)(lO,{children:[At.icon,` `,ht?St:`${Tp(de)} Disk…`]}),(0,J.jsx)(uO,{children:ht?yt?yt[0].toUpperCase()+yt.slice(1):`Reprovisioning`:mt[0].toUpperCase()+mt.slice(1)}),(0,J.jsxs)(dO,{children:[ht?Ct:pt?Ae:Math.floor(Ft),`%`]}),(!ht||!yt)&&(0,J.jsxs)(pO,{style:{color:tk(Mt)},title:`Pool fill bandwidth funding this disk`,children:[`📶 `,Pt]}),Bt!==`—`&&(0,J.jsxs)(fO,{title:ht?`Estimated time to fill the current disk at the present rate`:void 0,children:[`⏳ `,ht&&Ot?`~`:``,Bt]})]}):(0,J.jsxs)(aO,{children:[(0,J.jsxs)(`span`,{children:[At.icon,` `,At.label,ft?`…`:``]}),(At.status||pt)&&(0,J.jsx)(hO,{children:[At.status,pt?`${Ae}% this pass`:null].filter(Boolean).join(` · `)})]}),!pt&&!ht&&(0,J.jsx)(ua,{role:`progressbar`,"aria-label":`byte foundry disk build progress`,"aria-valuenow":Math.round(Ft),"aria-valuemin":0,"aria-valuemax":100})]}),Kt=z===null||z===`stream`&&!!se||z===`upgrade`&&C.byteCreated&&ze&&!!$e||j&&Array.from({length:N},(e,t)=>`pool-${t+1}`).some(e=>z===e||z?.startsWith(`${e}-`));(0,W.useEffect)(()=>{Kt||te(null)},[Kt]);let qt=z===`stream`,Jt=null;if(qt){let e=$u(C),t=0;for(let e=1;e<=N;e+=1)t+=Kd(S,e);Jt=[{label:`Bitrate now`,value:se},{label:`Base Bitrate`,value:ae(B)},...oe===1?[]:[{label:`Compute Boost`,value:`×${oe}`}],{label:`Fill multiplier`,value:`${Math.round(e)}%`},...le>0?[{label:`Remaining Ping bonus`,value:`+${Math.round(le)}%`}]:[],{label:`Bitrate exponent`,value:ve},...j&&N>0?[{label:`Reserved by pools`,value:ae(Math.min(B,t))}]:[],...$e?[{label:`Upgrade bar drawing`,value:rt}]:[],{label:`Buffer`,value:`${Math.floor(ot*10)/10}% full`},{label:`Time to full`,value:V??(O?`Full`:`—`)},...Ie&&!ze?[{label:`After Upgrade Bitrate`,value:`${qe} (${Je})`}]:[]]}let Yt=z===`upgrade`&&!!$e,Xt=Yt?[{label:`Draw now`,value:rt},{label:`Base Bitrate`,value:ae(B)},{label:`Data Stream delivers`,value:se},{label:`Progress`,value:`${np(tt)} / ${np(et)}`},{label:`Time left`,value:at},...$e.kind===`speed`?[{label:`Bitrate after`,value:LO(B,Ke,`/s`)}]:[{label:`Capacity after`,value:LO(C.capacity,He)},...Ge?[{label:`Bitrate after`,value:LO(B,Ke,`/s`)}]:[]]]:null,Zt=C.byteCreated&&j?(0,J.jsxs)(QD,{"aria-label":`Disks`,$showDiskPasses:pt||ht,"data-side-panel-top-pair":!0,children:[Gt,pt&&(0,J.jsxs)(J.Fragment,{children:[(0,J.jsx)(ua,{role:`progressbar`,"aria-label":`Current disk build pass`,"aria-valuemin":0,"aria-valuemax":100,"aria-valuenow":Ae}),(0,J.jsxs)(PO,{role:`progressbar`,"aria-label":`Disk build passes completed`,"aria-valuemin":0,"aria-valuemax":pe,"aria-valuenow":Oe,"aria-valuetext":`${Oe} of ${pe} passes`,$progress:Oe/pe*100,children:[(0,J.jsx)(NO,{"aria-hidden":`true`,"data-provision-pass-segments":!0,children:Array.from({length:pe},(e,t)=>(0,J.jsx)(`span`,{},t))}),(0,J.jsx)(`strong`,{"aria-hidden":`true`,children:lt})]})]}),ht&&(0,J.jsxs)(J.Fragment,{children:[(0,J.jsx)(ua,{role:`progressbar`,"aria-label":`Current disk refill during reprovisioning`,"aria-valuemin":0,"aria-valuemax":100,"aria-valuenow":Ct}),(0,J.jsxs)(PO,{role:`progressbar`,"aria-label":`${Tp(ue)} disks restored`,"aria-valuemin":0,"aria-valuemax":9,"aria-valuenow":wt,"aria-valuetext":`${wt} of 9 disks restored`,$progress:wt/9*100,children:[(0,J.jsx)(NO,{"aria-hidden":`true`,"data-reprovision-disk-segments":!0,children:Array.from({length:9},(e,t)=>(0,J.jsx)(`span`,{},t))}),(0,J.jsxs)(`strong`,{"aria-hidden":`true`,children:[wt,`/`,9]})]})]}),M&&!Ut&&(0,J.jsx)($D,{children:C.mainGameUnlocked?`Disks fill with Foundry data and automatically complete matching Factory levels. Then they refill.`:`Building uses data from this Storage Pool. A finished disk fills and refills.`})]}):null;return(0,J.jsxs)(KD,{$tabletSinglePage:r&&C.mainGameUnlocked&&!w,$multiplePools:N>1,children:[(0,J.jsxs)(B9,{show:!g&&T,children:[n&&(0,J.jsx)(aT,{capRaisable:Tc(S),claimOfflineAdReward:y,dismissOfflineProgress:b,offlineProgress:x}),(0,J.jsx)(e9,{title:`Byte Foundry`,help:W5(`foundry`,S)}),(0,J.jsx)(ID,{mission:D,onShown:e.actions?.recordMissionShown,onContinue:C.mainGameUnlocked&&D?.now.action?o:void 0}),s&&m&&!A2(S,`power`)&&Qc(S,{kind:`powerPageUnlocked`})&&(0,J.jsx)(aa,{type:`button`,variant:`primary`,onClick:()=>s(),children:`⚡ Power is unlocked: open it`}),(0,J.jsxs)(SO,{"aria-label":`Data Stream`,$boosted:qT(C),"data-side-panel-top-pair":!0,children:[(0,J.jsx)(jO,{as:C.mainGameUnlocked?`div`:`section`,"aria-label":C.mainGameUnlocked?void 0:`data stream balance`,$progress:ot,children:(0,J.jsxs)(wO,{children:[(0,J.jsxs)(EO,{children:[(0,J.jsx)(DO,{children:F?(0,J.jsx)(TO,{type:`button`,"aria-expanded":ee,"aria-controls":L,onClick:()=>I(e=>!e),children:(0,J.jsxs)(`span`,{children:[(0,J.jsx)(mE,{children:`🌊`}),`Data Stream`]})}):(0,J.jsxs)(`span`,{children:[(0,J.jsx)(mE,{children:`🌊`}),`Data Stream`]})}),(0,J.jsx)(qD,{$bonusActive:le>0,children:Mp(S)?RO(C.capacity,C.byteCreated):IO(C.bits,C.capacity,C.byteCreated,!k)}),se&&(0,J.jsxs)(kO,{ref:qt?ne:void 0,$color:tk(ce),title:`Delivered bitrate at ${Math.round(ce)}% fill multiplier`,"aria-label":`data stream bitrate ${se}, show bitrate details`,"aria-haspopup":`dialog`,"aria-expanded":qt,"aria-controls":qt?`data-stream-speed-details`:void 0,onClick:()=>ie(`stream`),children:[`📶 `,se]}),qt&&(0,J.jsx)(M7,{anchorRef:ne,id:`data-stream-speed-details`,onClose:re,title:`Data Stream bitrate`,rows:Jt}),(0,J.jsx)($O,{capacityText:RO(C.capacity,C.byteCreated),bonusPercent:le,timeLeftText:V,ariaLabel:`data stream fill-based bitrate multiplier`})]}),(0,J.jsx)(ua,{role:`progressbar`,"aria-label":`data stream bit balance`,"aria-valuenow":C.bits,"aria-valuemin":0,"aria-valuemax":C.capacity})]})}),C.byteCreated&&ze&&(0,J.jsxs)(MO,{"aria-label":Re?`upgrade bitrate`:`upgrade capacity`,as:`section`,title:Re?`Upgrading Bitrate — pulling the Data Stream's Bitrate into the bar`:`Upgrading to ${We} — pulling the Data Stream's base Bitrate into the bar`,children:[(0,J.jsxs)(cO,{children:[(0,J.jsxs)(lO,{children:[(0,J.jsx)(mE,{children:`⏫`}),`Upgrading`,(0,J.jsx)(sO,{children:`…`})]}),(0,J.jsxs)(uO,{children:[(0,J.jsx)(mE,{children:Re?`📶`:`🌊`}),Re?LO(B,Ke,`/s`):LO(C.capacity,He)]}),(0,J.jsxs)(dO,{children:[Math.floor(Qe),`%`]}),(0,J.jsxs)(kO,{ref:Yt?ne:void 0,$color:tk(nt),style:{gridColumn:3,gridRow:1,alignSelf:`start`,justifySelf:`end`},title:`Upgrade draw at a constant 1x Bitrate`,"aria-label":`upgrade draw bitrate ${rt}, show bitrate details`,"aria-haspopup":`dialog`,"aria-expanded":Yt,"aria-controls":Yt?`upgrade-speed-details`:void 0,onClick:()=>ie(`upgrade`),children:[`📶 `,rt]}),Yt&&(0,J.jsx)(M7,{anchorRef:ne,id:`upgrade-speed-details`,onClose:re,title:$e.kind===`speed`?`Upgrade Bitrate draw`:`Upgrade Capacity draw`,rows:Xt}),(0,J.jsxs)(fO,{children:[`⏳ `,at]})]}),(0,J.jsx)(mO,{$fill:Math.min(1,Math.max(0,Qe/100)),"aria-hidden":`true`}),(0,J.jsx)(ua,{role:`progressbar`,"aria-label":`data stream upgrade progress`,"aria-valuenow":Math.round(Qe),"aria-valuemin":0,"aria-valuemax":100})]}),(A||C.byteCreated&&!ze)&&(0,J.jsxs)(ZD,{children:[A&&(0,J.jsxs)(aa,{"aria-label":`compile 8 bits into a Byte`,onClick:v.combineIntroByte,type:`button`,variant:`primary`,$progress:Ye,children:[(0,J.jsx)(la,{children:`🔗 Compile into a Byte`}),(0,J.jsx)(ua,{role:`progressbar`,"aria-label":`byte foundry compile progress`,"aria-valuenow":C.bits,"aria-valuemin":0,"aria-valuemax":8})]}),C.byteCreated&&!ze&&(0,J.jsx)(iO,{children:!ze&&(0,J.jsxs)(J.Fragment,{children:[(0,J.jsx)(aa,{"aria-label":`upgrade data stream capacity`,disabled:!Fe,onClick:v.pickIntroCapacityMilestone,title:Fe?`Pull the Data Stream's base Bitrate into the upgrade; its bar filling makes Capacity ten times bigger${Ge?` and raises Bitrate with it`:``}`:Pe?`Upgrade Bitrate first: it is much quicker`:`Capacity is already at its maximum`,"aria-description":Fe?`Costs ${np(Be)}; capacity ${We}${Ge?` and bitrate ${qe}`:``} after upgrading`:void 0,type:`button`,variant:Fe?`prestige`:`neutral`,children:(0,J.jsxs)(aO,{children:[(0,J.jsx)(`span`,{children:Ge?`Upgrade`:`Upgrade Capacity`}),(0,J.jsx)(hO,{children:Fe?`🏷️ ${np(Be)} · holds ${Ue}${Ge?` · 📶 ${Je}`:``}`:Pe?`Upgrade Bitrate first`:`Max capacity`})]})}),!Ge&&(0,J.jsx)(aa,{"aria-label":`upgrade data stream bitrate`,disabled:!Ie,onClick:v.queueIntroSpeedUpgrade,title:Ie?`Pull the Data Stream's base Bitrate into the upgrade; its bar filling raises Bitrate`:`Base Bitrate cannot exceed Capacity^${ve} — upgrade Capacity first`,"aria-description":Ie?`Costs ${np(Ve)}; bitrate ${qe} after upgrading`:void 0,type:`button`,variant:Ie?`prestige`:`neutral`,children:(0,J.jsxs)(aO,{children:[(0,J.jsx)(`span`,{children:`Upgrade Bitrate`}),(0,J.jsx)(hO,{children:Ie?`🏷️ ${np(Ve)} · ${Je} faster`:`Needs Capacity`})]})})]})})]}),F&&(0,J.jsx)(WT,{state:S,speed:P,maximum:N,id:L,hidden:!ee,onSave:v.saveFoundrySpeed},`${N}:${P}`)]}),!C.byteCreated&&(0,J.jsx)(JD,{ref:a,"aria-label":`ping to generate a bit`,disabled:O,onClick:v.tapIntroBit,type:`button`,children:`👆 Ping`}),(!g||!w)&&Zt]}),Array.from({length:Math.max(j?N:0,_)},(t,n)=>{let r=n+1;if(!j||r>N){let t=q[n].symbol;return(0,J.jsx)(W9,{id:`pool-${r}`,title:`${t} Power`,onOpenChange:(e,{byPlayer:t}={})=>{e&&t&&d(r)},children:n=>{let i=e=>{n.wide?n.show(e):p(e=>e.tier===r?{...e,power:h||!e.power}:{tier:r,power:!0})},a=(a=!1)=>(0,J.jsx)(_O,{$selected:n.wide&&!a&&n.open,"data-tier-stack":r,"data-tier-detail":a||void 0,children:(0,J.jsx)(vO,{$power:!0,"aria-label":`${t} Power card`,children:(0,J.jsx)(KE,{game:e,requestedBoostTierIndex:r,embedded:!0,collapsed:!a&&(n.wide||!(h||f.tier===r&&f.power)),onOpen:a?void 0:i,phoneToggle:!n.wide&&!h,boostStatus:JE(Zg(C),r),tierLabel:t})})});return(0,J.jsxs)(J.Fragment,{children:[a(),n.wide&&n.render((0,J.jsxs)(`div`,{style:{display:`grid`,gap:`.65rem`},children:[Zt,a(!0)]}))]})}},r)}let i=of(S,r),a=Zd(S,r),o=Yd(S,r),c=o>0?UO(a/o*100):0,l=a>=o,y=tf(S,r),b=ef(S,r),x=Fd(C,r,N),w=Pd(C,r),T=`${L}-pool-${r}`,E=rO(a,o,i*r_(C,r)*nf(S,r),x),D=Kh(S,r),O=Ce.filter(e=>Q(e)===r),k=R===r,A=(e,{byPlayer:t}={})=>{u(t=>e?r:(t??N)===r?0:t),t&&d(t=>e?r:t===r?null:t)},M=q[r-1]?.symbol??`#${r}`,P=e=>`${tp(ap(e))}/s`,ee=P(i*af(S,r)),I=z===`pool-${r}`||z?.startsWith(`pool-${r}-`),te=null,ae=Kd(S,r);if(I){let e=0;for(let t=1;t<r;t+=1)e+=Kd(S,t);let t=$d(S,r);te=[{label:`Fill bandwidth now`,value:ee},{label:`Available (before multiplier)`,value:P(i)},{label:`Bandwidth (theoretical)`,value:P(ae)},{label:`Data Stream bitrate`,value:P(B)},...r>1?[{label:`Taken by earlier pools`,value:P(Math.min(B,e))}]:[],{label:`Fill multiplier`,value:`${Math.round(t)}%`},{label:`Ping bonus (refill and transfers)`,value:`+${Math.round(b)}%`},{label:`Staging`,value:`${Math.floor(c*10)/10}% full`},{label:`Time to full`,value:E??(l?`Full`:`—`)},...D?[{label:`Draining to Data Lake`,value:P(ae*nf(S,r))}]:[]]}return(0,J.jsx)(W9,{id:`pool-${r}`,onOpenChange:A,open:k,title:`${M} Pool`,children:t=>{let n=(n=!1)=>{let u=g&&t.wide?`pool-${r}-${n?`detail`:`list`}`:`pool-${r}`,d=z===u,D=e=>n||!t.wide&&(h||f.tier===r&&!!f[e]),k=Zg(C),A=g&&m&&(lh(S,r)||_>=r),j=(e,i)=>{t.wide?n||t.show(i):p(t=>t.tier===r?{...t,[e]:h||!t[e]}:{tier:r,[e]:!0})},P=g?D(`pool`):t.open,I=D(`lake`),L=D(`power`),R=JE(k,r),B=(0,J.jsxs)(xO,{$panel:!g&&t.wide,children:[F&&(0,J.jsx)(WT,{id:T,label:`Pool speed`,state:S,speed:x,maximum:N,followsDataStream:w===null,onSave:e=>v.savePoolFoundrySpeed(r,e),onFollowDataStream:w===null?void 0:()=>v.savePoolFoundrySpeed(r,null)},`${N}:${x}:${w}`),(0,J.jsxs)(bO,{children:[O.map(e=>(0,J.jsx)(pE,{actions:v,size:e,state:S},e)),!g&&(0,J.jsx)(ED,{actions:v,onOpenPower:s,state:S,bare:!0,tierIndex:r})]})]}),oe=(0,J.jsxs)(J.Fragment,{children:[(0,J.jsxs)(gO,{"data-foundry-pool":r,"aria-label":`pool ${r}`,$boosted:!g&&YT(C,r),children:[(0,J.jsxs)(FO,{$progress:c,children:[(0,J.jsx)(CO,{type:`button`,onClick:()=>{b>=100&&V0(),v.tapPoolBuffer(r)},"aria-label":`ping pool ${r} staging`}),(0,J.jsxs)(wO,{children:[(0,J.jsxs)(EO,{children:[(0,J.jsx)(DO,{children:(0,J.jsxs)(TO,{type:`button`,"aria-expanded":P,"aria-controls":t.wide?t.controls:P&&F?T:void 0,"aria-label":g?`${M} Pool`:t.wide?`pool ${r} details`:`${P?`collapse`:`expand`} pool ${r}`,onClick:g?e=>j(`pool`,e):t.toggle,children:[(0,J.jsxs)(OO,{"aria-hidden":`true`,children:[(0,J.jsx)(mE,{children:`💧`}),M]}),(0,J.jsx)(`span`,{children:`Pool`})]})}),(0,J.jsx)(HO,{bits:a,capacity:o,poolIndex:r,bonusActive:b>0,fullForDisplay:l||Mp(S,r)}),(0,J.jsxs)(kO,{ref:d?ne:void 0,$color:tk(y),title:`Available fill bandwidth at ${Math.round(y)}% fill multiplier`,"aria-label":`pool ${r} bandwidth ${ee}, show bandwidth details`,"aria-haspopup":`dialog`,"aria-expanded":d,"aria-controls":d?`pool-${r}-speed-details`:void 0,onClick:()=>ie(u),children:[`📶 `,ee]}),d&&(0,J.jsx)(M7,{anchorRef:ne,id:`pool-${r}-speed-details`,onClose:re,title:`${M} Pool bandwidth`,rows:te,note:i>=ae?void 0:r>1?`Limited by the Data Stream: earlier pools take their Bandwidth first.`:`Limited by the Data Stream's own bitrate.`}),(0,J.jsx)($O,{capacityText:Dp(o,r),bonusPercent:b,timeLeftText:E,bufferNoun:`staging`,ariaLabel:`pool ${r} fill-based bandwidth multiplier`})]}),(0,J.jsx)(WO,{"aria-hidden":`true`,children:`👆 Tap to speed up`}),(0,J.jsx)(ua,{role:`progressbar`,"aria-label":`pool ${r} staging`,"aria-valuenow":Math.round(c),"aria-valuemin":0,"aria-valuemax":100})]})]}),(0,J.jsx)(GD,{poolIndex:r,state:S}),!g&&!P&&(0,J.jsx)(yO,{children:(0,J.jsx)(ED,{actions:v,onOpenPower:s,state:S,bare:!0,section:`header`,tierIndex:r})}),g?P&&B:t.render(B)]}),g&&(0,J.jsx)(vO,{"aria-label":`${M} Lake card`,children:(0,J.jsx)(ED,{actions:v,state:S,bare:!0,section:I?void 0:`header`,tierIndex:r,expanded:I,onOpenPower:s,onToggle:e=>j(`lake`,e)})}),A&&(0,J.jsx)(vO,{$power:!0,"aria-label":`${M} Power card`,children:(0,J.jsx)(KE,{game:e,requestedBoostTierIndex:r,embedded:!0,collapsed:!L,onOpen:n?void 0:e=>j(`power`,e),phoneToggle:!t.wide&&!h,boostStatus:R,tierLabel:M})})]});return g?(0,J.jsx)(_O,{$selected:t.wide&&!n&&t.open,$boosted:YT(C,r),"data-tier-stack":r,"data-tier-detail":n||void 0,children:oe}):oe};return(0,J.jsxs)(J.Fragment,{children:[n(),g&&t.wide&&t.render((0,J.jsxs)(`div`,{style:{display:`grid`,gap:`.65rem`},children:[Zt,n(!0)]}))]})}},r)}),xe]})},ak=({challenge:e,onExit:t,hasPausedPurge:n=!1})=>{let[r,i]=(0,W.useState)(!1);return(0,J.jsxs)(J.Fragment,{children:[(0,J.jsx)(aa,{"aria-label":`Exit challenge ${e.id} ${e.codename}`,onClick:()=>i(!0),title:`Abandon this challenge with no reward`,type:`button`,variant:`prestige`,children:`Exit`}),(0,J.jsx)(aS,{confirmLabel:`Exit challenge`,onCancel:()=>i(!1),onConfirm:()=>{i(!1),t()},open:r,title:`Exit ${e.id}?`,children:(0,J.jsxs)(`p`,{children:[`You’ll lose this challenge’s progress and earn no reward.`,n?` Your previous Purge resumes where you left off.`:` This challenge was started before Purge pausing was available, so the Factory will start a fresh cycle.`]})})]})},ok=K.section`
  min-width: 0;
  --challenge-accent: ${e=>e.theme.color.accent};
  padding: .12rem .72rem;
  background:
    linear-gradient(105deg, color-mix(in srgb, var(--challenge-accent) 11%, transparent), transparent 72%),
    ${e=>e.theme.color.surfaceRaised};
  border: 1px solid ${e=>e.theme.color.border};
  border-radius: ${e=>e.theme.radius.md};
  color: ${e=>e.theme.color.text};
`,sk=K.div`
  display: grid;
  grid-template-columns: minmax(0, 1fr) auto;
  align-items: center;
  column-gap: .6rem;
`,ck=K.button`
  display: flex;
  align-items: center;
  gap: .5rem;
  width: 100%;
  min-height: 44px;
  border: 0;
  background: none;
  color: inherit;
  cursor: pointer;
  font: inherit;
  font-size: ${e=>e.theme.type.scale.md.size};
  font-weight: 750;
  padding: 0;
  text-align: start;
  overflow-wrap: anywhere;
  &:focus-visible { outline: 2px solid ${e=>e.theme.color.accent}; outline-offset: 2px; }
`,lk=K.span`
  display: grid;
  place-items: center;
  flex: none;
  min-width: 2.3rem;
  min-height: 1.9rem;
  padding-inline: .22rem;
  border: 1px solid color-mix(in srgb, var(--challenge-accent) 44%, transparent);
  border-radius: .34rem;
  color: ${e=>e.theme.color.text};
  background:
    repeating-linear-gradient(90deg, transparent 0 4px, color-mix(in srgb, var(--challenge-accent) 42%, transparent) 4px 5px) bottom 3px center / 70% 2px no-repeat,
    color-mix(in srgb, var(--challenge-accent) 15%, transparent);
  font-family: ${e=>e.theme.font.mono};
  font-size: ${e=>e.theme.type.scale.xs.size};
  font-variant-numeric: tabular-nums;
`,uk=K.span`
  color: ${e=>e.theme.color.textMuted};
  flex: none;
`,dk=K.span`
  display: inline-flex;
  align-items: center;
  gap: .25rem;
  white-space: nowrap;
  color: ${e=>e.theme.color.textMuted};
  font-size: ${e=>e.theme.type.scale.sm.size};
  font-variant-numeric: tabular-nums;
  svg { width: .9rem; height: .9rem; color: var(--challenge-accent); flex: none; }
`,fk=K.p`
  margin: .15rem 0 .4rem;
  color: ${e=>e.$warning?e.theme.color.warn:e.theme.color.textMuted};
  font-size: ${e=>e.theme.type.scale.sm.size};
  overflow-wrap: anywhere;
`,pk=K.details`
  padding: 0 .5rem;
  margin-block: 0 .4rem;
  border-inline-start: 2px solid var(--challenge-accent);
  background: color-mix(in srgb, var(--challenge-accent) 9%, transparent);
  border-radius: .34rem;
  font-size: ${e=>e.theme.type.scale.sm.size};
  line-height: 1.35;
  summary {
    cursor: pointer; min-height: 44px; display: flex; align-items: center; gap: .5rem; list-style: none;
    &:focus-visible { outline: 2px solid var(--challenge-accent); }
    &::-webkit-details-marker { display: none; }
  }
  strong { flex: none; font-family: ${e=>e.theme.font.mono}; color: ${e=>e.theme.color.accent}; }
  .help-arrow { margin-inline-start: auto; }
  &[open] .help-arrow { transform: rotate(180deg); }
  p { margin: 0 0 .5rem; }
`,mk=K.div`
  &:not([hidden]) { display: grid; }
  gap: .42rem;
  margin-top: .55rem;
  padding: .55rem 0;
  border-top: 1px solid ${e=>e.theme.color.border};
  color: ${e=>e.theme.color.textMuted};
  font-size: ${e=>e.theme.type.scale.sm.size};
  overflow-wrap: anywhere;
  .challenge-exit { justify-self: end; }
  .challenge-exit > button { min-width: 44px; min-height: 44px; }
`,hk=K.ul`
  display: grid;
  gap: .38rem;
  margin: 0;
  padding: 0;
  list-style: none;
  li {
    border-inline-start: 2px solid color-mix(in srgb, var(--challenge-accent) 45%, transparent);
    padding-inline-start: .5rem;
    line-height: 1.4;
  }
`,gk=()=>(0,J.jsxs)(`svg`,{viewBox:`0 0 16 16`,"aria-hidden":`true`,fill:`none`,stroke:`currentColor`,strokeWidth:`1.5`,strokeLinecap:`round`,children:[(0,J.jsx)(`circle`,{cx:`8`,cy:`8`,r:`5.75`}),(0,J.jsx)(`path`,{d:`M8 4.7V8l2 1.4`})]}),_k=({state:e,onExit:t,children:n})=>{let[r,i]=(0,W.useState)(!1),a=(0,W.useId)(),o=wo(e);if(!o)return null;let s=e0(e.challenges.activeSeconds),c=o.goal===8e100?null:t0(o.goal),l=o.effect===`writeLock`&&(e.challenges.run?.haltSeconds??0)>0,u=o0(e),d=o.effect===`writeLock`&&!l?[]:c0(e);return(0,J.jsxs)(ok,{"aria-label":`active challenge banner`,children:[(0,J.jsxs)(sk,{children:[(0,J.jsxs)(ck,{"aria-expanded":r,"aria-controls":a,"aria-label":`${o.id} ${o.codename} details`,onClick:()=>i(e=>!e),type:`button`,children:[(0,J.jsx)(lk,{children:o.id}),o.codename,(0,J.jsx)(uk,{"aria-hidden":`true`,children:r?`▴`:`▾`})]}),(0,J.jsxs)(dk,{role:`timer`,"aria-label":`Elapsed time`,children:[(0,J.jsx)(gk,{}),` `,s]})]}),u&&(0,J.jsxs)(pk,{children:[(0,J.jsxs)(`summary`,{"aria-label":`F1 for help: ${u.cue}`,children:[(0,J.jsx)(`strong`,{"aria-hidden":`true`,children:`F1?`}),(0,J.jsx)(`span`,{children:u.cue}),(0,J.jsx)(`span`,{className:`help-arrow`,"aria-hidden":`true`,children:`⌄`})]}),(0,J.jsx)(`p`,{children:u.detail})]},u.cue),c&&(0,J.jsxs)(fk,{children:[`Purge target: `,(0,J.jsx)(`strong`,{children:c})]}),d.map(e=>(0,J.jsx)(fk,{$warning:l,"aria-label":`challenge status: ${e}`,children:e},e)),n,(0,J.jsx)(mk,{id:a,hidden:!r,children:r&&(0,J.jsxs)(J.Fragment,{children:[(0,J.jsx)(hk,{role:`list`,"aria-label":`Challenge rules`,children:o.rules.map(e=>(0,J.jsx)(`li`,{children:e},e))}),(0,J.jsx)(`div`,{className:`challenge-exit`,children:(0,J.jsx)(ak,{challenge:o,hasPausedPurge:!!e.challenges.pausedFactory,onExit:t})})]})})]})},vk=K.b`
  color: ${e=>e.theme.color.text};
  font-size: 1.25em;
  padding: 0.25em 0;
  font-variant-numeric: tabular-nums;
`,yk=K.dl`
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(min(100%, 7.5rem), 1fr));
  gap: 0.35rem;
  margin: 0;
  min-width: 0;
`,bk=K.div`
  display: grid;
  align-content: start;
  gap: 0.12rem;
  min-width: 0;
  padding: 0.37rem 0.48rem;
  border: 1px solid ${({theme:e})=>e.color.border};
  border-radius: 0.55rem;
  background: ${({theme:e})=>e.color.surfaceSunken};
  overflow-wrap: anywhere;

  dt { color: ${({theme:e})=>e.color.textMuted}; font-size: 0.78rem; }
  dd { color: ${({theme:e})=>e.color.text}; font-size: 0.875rem; line-height: 1.25; font-weight: 700; font-variant-numeric: tabular-nums; margin: 0; }
  small { display: block; color: ${({theme:e})=>e.color.textMuted}; font-size: 0.78rem; font-weight: 400; }
`,xk=K.p`
  color: ${({theme:e})=>e.color.textMuted};
  font-size: 0.8rem;
  line-height: 1.4;
  margin: 0.3rem 0 0;
  overflow-wrap: anywhere;
`;function Sk({stats:e,note:t}){return(0,J.jsxs)(J.Fragment,{children:[(0,J.jsx)(yk,{children:e.map(([e,t,n])=>(0,J.jsxs)(bk,{children:[(0,J.jsx)(`dt`,{children:e}),(0,J.jsxs)(`dd`,{children:[t,n&&(0,J.jsx)(`small`,{children:n})]})]},e))}),t&&(0,J.jsx)(xk,{children:t})]})}var Ck=`2.5rem`,wk=e=>G`
  @media (orientation: landscape) {
    @container game-pane (min-width: 52rem) { ${e} }
  }
`,Tk=K.main`
  width: ${e=>e.$sprint?`100%`:`min(880px, calc(100% - 2rem))`};
  margin: 0 auto;
  display: flex;
  flex-direction: column;
  gap: 0.85rem;
  padding: ${e=>e.$sprint?e.theme.space.xs:`var(--tens-phone-page-top, calc(1.25rem + env(safe-area-inset-top)))`} 0 calc(1.25rem + env(safe-area-inset-bottom) + ${e=>e.$hasProgressBar?Ck:`0px`});
  font-variant-numeric: tabular-nums;

  ${e=>e.$tabletSinglePage&&G`
    width: min(620px, calc(100% - 2rem));
    ${wk(G`
      width: min(970px, calc(100% - 3rem));
      padding-top: calc(1rem + env(safe-area-inset-top));
      gap: .75rem;
    `)}
  `}
`,Ek=G`
  min-width: 0;
  overflow: hidden;
  text-overflow: ellipsis;
  white-space: nowrap;
`,Dk=K.div`
  display: flex;
  flex-direction: column;
  gap: ${e=>e.theme.space.xs};

  ${e=>e.$tabletSinglePage&&wk(G`
    &:has(> :nth-child(2)) {
      display: grid;
      grid-template-columns: repeat(2, minmax(0, 1fr));
      align-items: start;
      gap: .55rem .8rem;
    }

    > [data-tier-id] {
      min-height: 52px;
      border-radius: 12px;
    }

    > [data-tier-id]:has([aria-expanded="true"]) {
      grid-column: 1 / -1;
    }
  `)}
`,Ok=Mn`
  from { opacity: 0; transform: translateY(4px); }
  to { opacity: 1; transform: translateY(0); }
`,kk=K.p`
  margin: 0;
  text-align: center;
  color: ${e=>e.theme.color.textMuted};
  font-size: 0.8rem;
`,Ak=K.div`
  display: grid;
  grid-template-columns: minmax(0, 1fr) 6.5rem 9rem;
  column-gap: ${e=>e.theme.space.sm};
  width: 100%;
  box-sizing: border-box;
  padding: 0 ${e=>e.theme.space.xs} 0 ${e=>e.theme.space.md};
  /* TierLine's 3px accent edge, so the tracks line up. */
  border-left: 3px solid transparent;
  color: ${e=>e.theme.color.textMuted};
  font-size: 0.7rem;

  > span:not(:first-child) { text-align: center; }

  @container game-pane (max-width: 40rem) {
    grid-template-columns: minmax(0, 1fr) 5.7rem 7.9rem;
    column-gap: 6px;
    padding: 0 3px 0 ${e=>e.theme.space.sm};
  }

  @container game-pane (max-width: 24.5rem) {
    grid-template-columns: minmax(0, 1fr) 5.9rem 7.3rem;
  }

  @container game-pane (max-width: 21rem) {
    grid-template-columns: minmax(0, 1fr) 5.9rem 6.9rem;
    column-gap: 4px;
  }

  /* Two tier columns on a wide tablet: one heading row would line up with neither. */
  ${e=>e.$tabletSinglePage&&wk(G`display: none;`)}
`,jk=K(G9)`
  display: grid;
  grid-template-areas:
    'name upgrade buy'
    'details details details';
  grid-template-columns: minmax(0, 1fr) 6.5rem 9rem;
  align-items: center;
  column-gap: ${e=>e.theme.space.sm};
  row-gap: 0;
  padding: 3px ${e=>e.theme.space.xs} 3px ${e=>e.theme.space.md};
  border-left: 3px solid ${e=>e.$accent};
  transition: border-color ${e=>e.theme.motion.duration.base} ${e=>e.theme.motion.easing.standard};
  animation: ${e=>e.$animateReveal?G`${Ok} 0.4s ease-out`:`none`};
  ${e=>e.$boosted&&ZT}

  &:hover {
    border-color: ${e=>e.theme.color.borderStrong};
    border-left-color: ${e=>e.$accent};
  }

  &:focus-visible {
    outline: 2px solid ${e=>e.$accent};
    outline-offset: 2px;
  }

  @media (prefers-reduced-motion: reduce) {
    animation: none;
  }

  /* Layout-class breakpoints (theme/layout.js, #1152) are 600/900/1360px; these 40rem/24.5rem/21rem
     phone-density literals don't map to them, so they stay as-is (no visual change). */
  @container game-pane (max-width: 40rem) {
    /* Same areas as desktop; narrower fixed button tracks for phone widths. */
    grid-template-columns: minmax(0, 1fr) 5.7rem 7.9rem;
    column-gap: 6px;
    padding: 3px 3px 3px ${e=>e.theme.space.sm};
  }

  @container game-pane (max-width: 24.5rem) {
    grid-template-columns: minmax(0, 1fr) 5.9rem 7.3rem;

    /* Symbol stacks over the owned count so the count gets the full name track (both lines
       together are still shorter than the 2rem buttons, so the row height is unchanged). */
    & > div:first-child {
      flex-direction: column;
      align-items: flex-start;
    }

    & h3 {
      font-size: ${e=>e.theme.type.scale.sm.size};
      line-height: 1.1;
    }

    & h3 > span {
      min-width: 0;
    }
  }

  @container game-pane (max-width: 21rem) {
    grid-template-columns: minmax(0, 1fr) 5.9rem 6.9rem;
    column-gap: 4px;

    & button > span:first-child {
      padding-right: 0.25em;
    }

    & button {
      font-size: 0.7rem;
      padding: 0 0.35em;
    }
  }
`,Mk=e=>G`
  --feature-button-width: 9rem;
  align-items: center;
  border-left: 3px solid ${e};
  column-gap: ${e=>e.theme.space.sm};
  display: grid;
  grid-template-columns: minmax(0, 1fr) var(--feature-button-width);
  padding: 0.3rem ${e=>e.theme.space.xs} 0.3rem ${e=>e.theme.space.md};
  row-gap: 0.4rem;

  > details {
    min-width: 0;
  }

  > button {
    width: var(--feature-button-width);
  }

  &:has(> details[open]) {
    grid-template-columns: minmax(0, 1fr);

    > button {
      justify-self: end;
    }
  }

  h2 {
    font-family: ${e=>e.theme.font.display};
    font-size: 1rem;
    line-height: 1.2;
    margin: 0;
  }

  @container game-pane (max-width: 40rem) {
    --feature-button-width: 7.9rem;
    column-gap: 6px;
    padding: 0.3rem 3px 0.3rem ${e=>e.theme.space.sm};
  }

  @container game-pane (max-width: 24.5rem) {
    --feature-button-width: 7.3rem;
  }

  @container game-pane (max-width: 21rem) {
    --feature-button-width: 6.9rem;
    column-gap: 4px;
  }
`,Nk=K.span`
  color: ${e=>e.theme.color.textMuted};
  font-size: 0.8rem;
  font-weight: 400;
  margin-left: auto;
  white-space: nowrap;
`,Pk=K.div`
  align-items: baseline;
  display: flex;
  flex: 1 1 auto;
  flex-wrap: wrap;
  gap: 0.4rem;
  justify-content: space-between;
  max-width: 100%;
  min-width: 0;

  h2 {
    white-space: nowrap;
  }
`,Fk=K(G9)`
  ${Mk(`#0e7490`)}
`,Ik=K(G9)`
  ${Mk(`#1d4ed8`)}
`,Lk=K(G9)`
  ${Mk(`#8b5cf6`)}
`,Rk=K(G9)`
  ${Mk(`#c2410c`)}
`,zk=K.div`
  display: flex;
  flex-direction: column;
  gap: 0.4rem;

  > * {
    min-width: 0;
  }

  ${e=>e.$tabletSinglePage&&wk(G`
    &:has(> :nth-child(2)) {
      display: grid;
      grid-template-columns: repeat(2, minmax(0, 1fr));
      gap: .8rem;
    }
  `)}
`,Bk=K(G9)`
  align-items: center;
  text-align: center;

  ${e=>e.$actionable&&G`
    cursor: pointer;

    &:hover {
      filter: brightness(1.15);
    }
  `}

  ${e=>e.$actionable&&G`
    &:focus-visible {
      outline: 2px solid ${e.theme.color.warn};
      outline-offset: 2px;
    }
  `}

`,Vk=K.button.attrs({type:`button`})`
  background: transparent;
  border: 0;
  color: inherit;
  cursor: pointer;
  display: block;
  font: inherit;
  padding: 0;
  width: 100%;
  border-radius: ${e=>e.theme.radius.sm};

  &:hover {
    filter: brightness(1.15);
  }

  &:focus-visible {
    outline: 2px solid ${e=>e.theme.color.accent};
    outline-offset: 2px;
  }
`,Hk=K.p`
  color: ${e=>e.theme.color.textMuted};
  margin: 0;
`,Uk=K.b`
  color: ${e=>e.theme.color.warn};
  font-size: 1.25em;
  ${Ui`text-shadow: 0 0 10px color-mix(in srgb, ${e=>e.theme.color.warn} 55%, transparent);`}
`,Wk=K(vk)`
  font-family: ${e=>e.theme.font.body};
  font-size: ${e=>e.theme.type.scale.hero.size};
  line-height: ${e=>e.theme.type.scale.hero.lineHeight};
  padding: 0;
  ${Ui`
    font-family: ${e=>e.theme.font.display};
    letter-spacing: 0.02em;
    text-shadow: 0 2px 0 ${e=>e.theme.game.depth}, 0 0 18px color-mix(in srgb, ${e=>e.theme.game.glow} 45%, transparent);
  `}
`,Gk=K(Hk)`
  text-align: center;
  font-size: ${e=>e.theme.type.scale.sm.size};
  line-height: 1;
  position: absolute;
  left: 0;
  right: 0;
  top: 100%;
  margin-top: 0.1rem;
  pointer-events: none;
`,Kk=K.div`
  position: relative;
`,qk=K.div`
  display: flex;
  gap: 3px;
  margin-top: 0.5rem;
  width: 100%;
`,Jk=K.span`
  background: ${e=>e.theme.color.surfaceSunken};
  border-radius: 2px;
  flex: 1;
  height: 0.4rem;
  ${Ui`
    border-radius: 3px;
    box-shadow: inset 0 1px 2px ${e=>e.theme.game.bevelLow};
    height: 0.55rem;
  `}
  min-width: 0;
  overflow: hidden;
`,Yk=K.span`
  background: ${e=>e.theme.color.accent};
  display: block;
  height: 100%;
  transition: width ${e=>e.theme.motion.duration.slow} ${e=>e.theme.motion.easing.out};
  width: ${e=>e.$fraction*100}%;
  ${Ui`
    background: linear-gradient(to bottom, color-mix(in srgb, ${e=>e.theme.game.glow} 70%, #fff), ${e=>e.theme.game.glow});
    box-shadow: 0 0 8px color-mix(in srgb, ${e=>e.theme.game.glow} 70%, transparent);
  `}

  @media (prefers-reduced-motion: reduce) {
    transition: none;
  }
`,Xk=K.div`
  background: ${e=>e.theme.color.surfaceRaised};
  border-top: 1px solid ${e=>e.theme.color.border};
  bottom: ${qS};
  left: 0;
  padding: ${e=>e.$interactive?`0.25rem`:`0.5rem`} calc(0.75rem + env(safe-area-inset-left)) ${e=>e.$interactive?`0.25rem`:`0.5rem`} calc(0.75rem + env(safe-area-inset-right));
  position: fixed;
  right: 0;
  z-index: 39;
  ${Ui`
    border-top: 2px solid color-mix(in srgb, ${e=>e.theme.game.frame} 60%, ${e=>e.theme.color.border});
    box-shadow: 0 -4px 14px ${e=>e.theme.game.depth};
  `}
  ${e=>e.$transparentTrack&&G`
    background: transparent;
    border-top-color: transparent;
    box-shadow: none;
  `}

  [data-pane] & {
    bottom: env(safe-area-inset-bottom);
    left: var(--pane-left);
    right: var(--pane-right);
  }

  /* The flipped scrollport's top is visually at the bottom. Stick to that
     edge in pane coordinates instead of using viewport insets. */
  [data-factory-inverted] & {
    position: sticky;
    inset: 0 auto auto;
    align-self: center;
    width: 100cqw;
  }
`,Zk=K.div.attrs(e=>ia({style:e.style,$progress:e.$percent}))`
  ${e=>ra({$progress:e.$percent,$progressColor:e.theme.color.accent,theme:e.theme})}
  align-items: center;
  border-radius: ${e=>e.theme.radius.pill};
  display: flex;
  height: 1.5rem;
  justify-content: center;
  margin: 0 auto;
  max-width: min(880px, calc(100vw - 2rem));
  width: 100%;
  ${Ui`
    border: 1.5px solid color-mix(in srgb, ${e=>e.theme.game.frame} 55%, ${e=>e.theme.color.border});
    box-shadow: inset 0 2px 3px ${e=>e.theme.game.bevelLow};
  `}
  ${e=>e.$transparentTrack&&G`
    --purge-fill: color-mix(in srgb, ${e.theme.color.accent} 38%, ${e.theme.color.surfaceSunken});
    background: linear-gradient(to right,
      var(--purge-fill) 0 var(--fill-start, 0%),
      transparent var(--fill-start, 0%) 100%);
    border-color: transparent;
    box-shadow: none;
  `}
`,Qk=K(Zk).attrs({as:`button`})`
  appearance: none;
  // Game styles keep PurgeProgressTrack's frame; only Classic gets the plain border.
  ${e=>e.theme.game?``:`border: 1px solid ${e.theme.color.border};`}
  color: ${e=>e.theme.color.text};
  cursor: pointer;
  font: inherit;
  gap: 0.45rem;
  height: 2rem;
  padding: 0 0.65rem;

  &:focus-visible {
    outline: 2px solid ${e=>e.theme.color.accent};
    outline-offset: 1px;
  }

  > span:first-child {
    overflow: hidden;
    text-overflow: ellipsis;
    white-space: nowrap;
  }

  > span + span {
    flex: none;
    font-size: ${e=>e.theme.type.scale.xs.size};
    white-space: nowrap;
  }
`,$k=K.span`
  ${e=>e.$transparentTrack&&G`
    text-shadow: 0 0 2px ${e.theme.color.page}, 0 0 4px ${e.theme.color.page};
  `}
  color: ${e=>e.theme.color.text};
  font-size: ${e=>e.theme.type.scale.xs.size};
  font-weight: 600;
`,eA=K(Bk)`
  box-shadow: none;
  padding: 0.5rem 1rem;
`,tA=K.ul`
  color: ${e=>e.theme.color.textMuted};
  font-size: 0.8em;
  margin: 0.5rem 0 0;
  padding-left: 1.1rem;
  text-align: left;

  li {
    margin: 0.15rem 0;
  }
`,nA=K.div`
  background: ${e=>e.theme.color.page};
  display: flex;
  flex-direction: ${e=>e.$compressed?`row`:`column`};
  gap: ${e=>e.$compressed?`0.5rem`:`0.6rem`};
  ${e=>e.$sticky&&G`
    position: sticky;
    top: ${e.$belowBar?`${e.$belowBarHeight}px`:`env(safe-area-inset-top)`};
    z-index: 100;
    /* Keep the sticky background from flickering while scrolling in Chromium. */
    will-change: transform;
  `}
  ${Ui`
    background: ${e=>e.$compressed?e.theme.color.page:`transparent`};
  `}

  ${e=>e.$compressed&&G`
    box-shadow: ${e.theme.shadow.md};
    padding: 0.25rem 0;

    ${Bk} {
      flex: 1;
      gap: 0.2rem;
      justify-content: center;
      min-width: 0;
      padding: 0.3rem 0.6rem;
    }

    /* CenteredCard's align-items: center (needed to center these cards' content when expanded)
       otherwise lets a flex-column child shrink-wrap to its own full content width instead of the
       card's allotted share — silently defeating the overflow/ellipsis rules below and letting a
       long balance or PP status string visually spill into the neighboring card. An explicit
       width pins each child to the card's actual width so truncation has something to truncate
       against. */
    ${vk} {
      font-size: 1em;
      overflow: hidden;
      padding: 0;
      text-overflow: ellipsis;
      white-space: nowrap;
      width: 100%;
    }

    p {
      font-size: 0.85em;
      margin: 0;
      overflow: hidden;
      text-overflow: ellipsis;
      white-space: nowrap;
      width: 100%;
    }
  `}
`,rA=K.div`
  height: 16px;
  margin-top: calc(-0.85rem - 16px);
`,iA=K.div`
  align-items: center;
  column-gap: ${e=>e.theme.space.sm};
  display: flex;
  grid-area: name;
  min-width: 0;
  width: 100%;
`,aA=K.div`
  grid-area: details;
  font-size: ${e=>e.theme.type.scale.xs.size};
  line-height: ${e=>e.theme.type.scale.xs.lineHeight};
  margin-top: ${e=>e.theme.space.xs};
  padding-top: ${e=>e.theme.space.xs};
  border-top: 1px solid ${e=>e.theme.color.border};
`,oA=K.div`
  align-items: center;
  background: ${e=>e.theme.color.surfaceRaised};
  border-bottom: 2px solid ${e=>e.theme.color.warn};
  box-shadow: ${e=>e.theme.shadow.sm};
  color: ${e=>e.theme.color.text};
  display: flex;
  flex-wrap: wrap;
  gap: ${e=>e.theme.space.md};
  justify-content: center;
  left: 0;
  padding: calc(${e=>e.theme.space.sm} + env(safe-area-inset-top))
    calc(${e=>e.theme.space.lg} + env(safe-area-inset-right))
    ${e=>e.theme.space.sm}
    calc(${e=>e.theme.space.lg} + env(safe-area-inset-left));
  position: fixed;
  right: 0;
  top: 0;
  z-index: 900;

  [data-pane] & {
    position: sticky;
  }
`,sA=K.div`
  height: ${e=>e.$height}px;

  [data-pane] & {
    display: none;
  }
`,cA=K.p`
  color: ${e=>e.theme.color.textMuted};
  font-size: ${e=>e.theme.type.scale.sm.size};
  line-height: ${e=>e.theme.type.scale.sm.lineHeight};
  margin: 0;
`,lA=K.p`
  color: ${e=>e.theme.color.textMuted};
  margin: 0;
`,uA=K.h3`
  align-items: baseline;
  column-gap: ${e=>e.theme.space.sm};
  display: flex;
  font-family: ${e=>e.theme.font.display};
  font-size: ${e=>e.theme.type.scale.lg.size};
  line-height: ${e=>e.theme.type.scale.lg.lineHeight};
  font-weight: 700;
  flex-shrink: 0;
  margin: 0;

  @container game-pane (max-width: 40rem) {
    font-size: ${e=>e.theme.type.scale.md.size};
    line-height: ${e=>e.theme.type.scale.md.lineHeight};
  }
`,dA=K.span`
  cursor: pointer;
  flex-shrink: 0;
  min-width: 2.2rem;

  &:focus-visible {
    outline: 2px solid ${e=>e.theme.color.accent};
    outline-offset: 2px;
    border-radius: ${e=>e.theme.radius.sm};
  }
`,fA=K.details`
  summary {
    cursor: pointer;
    list-style: none;
    user-select: none;
    width: fit-content;
    max-width: 100%;
    border-radius: ${e=>e.theme.radius.sm};
  }

  summary:focus-visible {
    outline: 2px solid ${e=>e.theme.color.accent};
    outline-offset: 2px;
  }

  summary::-webkit-details-marker {
    display: none;
  }

  summary h2 {
    display: inline;
    margin: 0;
  }

  /* A summary holding a CardTitleGroup spans the card so its effect can sit at the right edge; only
     the name itself stays clickable (the empty gap must not toggle the disclosure). */
  summary:has(${Pk}) {
    pointer-events: none;
    width: 100%;
  }

  summary:has(${Pk}) h2 {
    pointer-events: auto;
  }

  p {
    margin-top: 0.3rem;
  }
`,pA=K.span`
  color: ${e=>e.theme.color.text};
  font-size: ${e=>e.theme.type.scale.sm.size};
  line-height: ${e=>e.theme.type.scale.sm.lineHeight};
  font-variant-numeric: tabular-nums;
  font-weight: 500;
  margin: 0;
  ${Ek}

  @container game-pane (max-width: 24.5rem) {
    font-size: ${e=>e.theme.type.scale.xs.size};
    line-height: 1.15;
  }
`,mA=K(aa)`
  grid-area: buy;
  width: 100%;
  font-size: ${e=>e.theme.type.scale.sm.size};
  font-weight: 700;
  min-height: 2rem;
  padding: 0 0.6em;
  ${Ek}

  @container game-pane (max-width: 40rem) {
    font-size: ${e=>e.theme.type.scale.xs.size};
    padding: 0 0.5em;
  }
`,hA=K(oa)`
  flex: 0 1 auto;
  min-width: 0;
  overflow: hidden;
  white-space: nowrap;
  text-overflow: ellipsis;
  padding-right: 0.5em;
  font-variant-numeric: tabular-nums;
`,gA=K.span`
  font-weight: 800;
`,_A=K(sa)`
  flex: 1 0 auto;
  text-align: right;
`,vA=K(aa)`
  grid-area: upgrade;
  width: 100%;
  font-size: ${e=>e.theme.type.scale.sm.size};
  min-height: 2rem;
  padding: 0 0.5em;
  ${Ek}

  @container game-pane (max-width: 40rem) {
    font-size: ${e=>e.theme.type.scale.xs.size};
    padding: 0 0.4em;
  }
`,yA=(e,t)=>t===`base`?yo(e):t===`bytes`?bo(e):`${X(e)} ${Rn(t)}`,bA=(e,t)=>Math.min(100,Math.round(e/t*100)),xA=e=>(Math.round(e*100)/100).toFixed(2).replace(/\.?0+$/,``),SA=e=>Math.round((e-1)*100),CA=e=>(Math.round((e-1)*100*100)/100).toFixed(2).replace(/\.?0+$/,``),wA=(e,{precise:t=!1}={})=>e>=2?`${xA(e)}x`:`+${t?CA(e):SA(e)}%`,TA=e=>e<60?`${e}s`:e<3600?`${Math.ceil(e/60)}m`:`${Math.ceil(e/3600)}h`,EA=({game:e,showOfflineProgress:t=!0,tabletSinglePage:n=!1,showMission:r=!0,factoryTitleAction:i,onOpenHyperscale:a,hasNotchBalances:o=!1,resetPreview:s=!1})=>{let c=(0,W.useId)(),{actions:l,claimOfflineAdReward:u,dismissOfflineProgress:d,offlineProgress:f,state:p}=e,m=_n(),{purge:h}=p,g=e.goal?null:K5(p),_=r?g:null,v=jc(p)===0&&(p.era?.count??0)===0&&!wo(p),y=v&&g?.id===`googol`,b=e.goal||!v||y,x=!e.goal&&!y,S=p.resources[Bn]>=Fo(p),C=Fl(p),w=p.prestigeDoublePpLevel??0,T=Zs(p),E=Xs(h.count,T),D=fl(p),O=cu(p.resources[Bn],w,Fl(p)),k=y?bA(g.now.progress.current,g.now.progress.target):Zl(p.resources[Bn],Fo(p)),A=$l(p.resources[Bn],Ql(p)),j=Math.round(A*100),M=p.resources[Bn],N=So(M),P=yo(M),F=!!wo(p)&&To(p,wo(p).id),ee=t0(Fo(p)),I=F?0:Math.max(1,O),L=C&&S?`Purge (optional — claim accumulated PP)`:`Purge (requires ${ee})`,R=F?`${L} — completes the challenge repeat, awards no Purge Points`:`${L} — awards +${X(I)} Purge Point${I===1?``:`s`}`,[z]=(0,W.useState)(()=>new Set(q.filter(e=>Jl(p)(e)).map(e=>e.id))),[te,ne]=(0,W.useState)(()=>new Set),re=e=>{te.has(e)||l?.recordTitleDescriptionOpened?.(),ne(t=>{let n=new Set(t);return n.has(e)?n.delete(e):n.add(e),n})},ie=e=>{!e.defaultPrevented&&!e.currentTarget.parentElement.open&&l?.recordTitleDescriptionOpened?.()},ae=(0,W.useRef)(null),B=(0,W.useRef)(new Map),oe=(0,W.useRef)(new Map);(0,W.useEffect)(()=>{if(typeof IntersectionObserver>`u`)return;let e=new IntersectionObserver(e=>{e.forEach(e=>{if(e.isIntersecting)return;let t=e.target.dataset.tierId;ne(e=>{if(!e.has(t))return e;let n=new Set(e);return n.delete(t),n})})});return ae.current=e,()=>e.disconnect()},[]);let se=e=>(oe.current.has(e)||oe.current.set(e,t=>{let n=ae.current,r=B.current.get(e);n&&r&&r!==t&&n.unobserve(r),t?(B.current.set(e,t),n&&n.observe(t)):B.current.delete(e)}),oe.current.get(e)),[ce,le]=(0,W.useState)(!1),V=`${c}-global-multipliers`,H=()=>{Ct?(dC(bt.current),le(!0)):le(e=>!e)},ue=ql(p),de=wo(p),fe=e=>de?.effect===e,pe=de?` — disabled by challenge ${de.id} ${de.codename}`:``,me=h.count===0,he=!!e.buyUnitMode,ge=!!e.buyMaxMode&&ku(p)&&!he,_e=zo(p),ve=ue&&me&&!de,ye=ue,be=!!de||ye||!!e.goal||Zg(p.intro??{}).length>0,U=Z(p),xe=wu(p),Se=p.purchaseLevels?.[U.id]??1,Ce=Jl(p)(U),we=wl(p),Te=p.purchaseLevels?.[we.id]??1,Ee=p.scaleUpCount??0,De=!!(de||e.goal)||zc(p),Oe=Tl(p),ke=Math.max(0,Se-1),Ae=Math.max(0,Te-1),je=Oe,Me=bA(Ae,je),Ne=!ue&&Ae>=Oe,Pe=we.id===U.id?null:q[q.indexOf(we)+1],Fe=Ee>=q.length?null:Pe?{symbol:Pe.symbol,name:Pe.name}:we.symbol===`QB`&&!fe(`overclockDisabled`)?{symbol:`⚡`,name:`Overclock`}:null,Ie=nu(p),Le=Number.isInteger(Ie)?String(Ie):Ie.toFixed(2),Re=Ie===2?`doubles`:`multiplies by ${Le}`,[ze,Be]=(0,W.useState)(Ce);(0,W.useEffect)(()=>{Ce&&Be(!0)},[Ce]);let Ve=Ol(p)??0,He=El(p),Ue=He,We=1+tu(p),Ge=1+tu({...p,overclockLastClaimCompletedLevels:null,overclockCount:0}),Ke=1+Di,qe=bA(ke,Ue),Je=!ue&&!fe(`overclockDisabled`)&&ke>=He,Ye=(p.globalTickspeedMultiplier??null)!==null,Xe=eu(p),Ze=zs(p),Qe=Us(p),$e=!ue&&!fe(`clockSpeedDisabled`)&&Qe&&Vs(p),et=Ks(p),tt=qs(p),nt=p.owned[U.id]??0,rt=p.lastTierXpConsumed??0,it=Math.floor(p.purge.xp??0),at=Ys(rt),ot=bA(it,at),st=et&&tt&&!ue&&!fe(`restageDisabled`)&&it>=at,ct=wA(Js(it)),lt=[e.savesMeta?.activeSlotId,e.sandboxActive,de?.id,p.era?.count,h.count,ue,p.scaleUpCount,we.id,Ve,rt].join(`:`),{requestReset:ut,dialog:dt}=xS(lt),ft=()=>{st&&ut({key:`restage`,prestige:!0,icon:`🧬`,automated:!!(p.autoXpTickspeed&&(p.autoXpTickspeedEnabled??!0)),title:`Restage?`,confirmLabel:`Restage`,gain:`${ct} faster ${U.symbol} ticks`,lose:[`${X(it)} XP`,`Your bits`,`Other tiers’ owned units`],note:nt>0?null:`You have no ${U.name} units, so nothing will be left producing.`,keep:[`${U.name} units`,`Completed tier levels`,`Foundry`,`Purge Points`],run:()=>l.consumeXpForLastTierTickspeed(it)})},pt=(e=!1)=>{if(!S)return;let t=!!de;ut({key:`purge`,showOnly:e===!0,prestige:!0,summaryOnly:ue,automated:(p.autoPurge??null)!==null&&(p.autoPurgeEnabled??!0),title:ve?`Disk full`:t?ue?`Challenge goal reached`:`Complete challenge?`:ue?`Purge ready`:`Purge?`,ariaLabel:ve?`Purge required`:void 0,status:ue?`Production stopped`:void 0,icon:ue?`💾`:`✦`,rewardLabel:t?`Challenge reward`:`Purge reward`,confirmLabel:ve?`Purge now`:t?`Complete challenge`:`Purge`,gain:F?[`Challenge clear`,`No additional PP`]:t?`Unlock ${i0(de)} speed upgrades`:`+${X(I)} Purge Point${I===1?``:`s`}`,lose:t?[`Progress in this challenge run`]:[`Factory balance`,`Tier levels`,`Accelerate`,`Scale Up`,`Overclock progress`],keep:t?[`Your main run`,`Foundry`,`Permanent progress`]:[`Foundry`,`Existing Purge Points`,`Upgrades`,`Active Power Boosts`],run:l.purge})},mt=()=>{Ne&&ut({key:`scaleUp:${we.id}`,prestige:!0,icon:`⏩`,automated:!!(p.autoScaleUp&&(p.autoScaleUpEnabled??!0)),title:`Scale Up · ${we.symbol}?`,confirmLabel:`Scale Up`,gain:[`×${Le} production`,...Fe?[`Unlock ${Fe.name}`]:[]],lose:[`Factory balance`,`Tier levels`,`Accelerate progress`],keep:[`Foundry`,`Purge Points`,`Permanent upgrades`,`Prior Scale Up bonuses`],run:l.scaleUp})},ht=()=>{Je&&ut({key:`overclock`,prestige:!0,icon:`⚡`,automated:!!(p.autoOverclock&&(p.autoOverclockEnabled??!0)),title:`Overclock?`,confirmLabel:`Overclock`,gain:`Accelerate bonus ×${Ke} per completed ${U.symbol} level`,lose:[`Factory balance`,`Tier levels`,`Accelerate`,`Scale Up bonuses`],keep:[`Foundry`,`Purge Points`,`Permanent upgrades`],run:l.overclock})},gt=(0,W.useRef)(null);(0,W.useEffect)(()=>{!s&&ue&&S&&gt.current!==lt&&(gt.current=lt,pt(!0))});let _t=bA(p.resources.base??0,Bs(p)),[vt,yt]=(0,W.useState)(Qe);(0,W.useEffect)(()=>{Qe&&yt(!0)},[Qe]);let bt=(0,W.useRef)(null),[xt,St]=(0,W.useState)(!1),Ct=xt&&!o,wt=ce&&!Ct;(0,W.useEffect)(()=>{let e=bt.current;if(o||!e||typeof IntersectionObserver>`u`)return;let t=new IntersectionObserver(e=>{let t=e.at(-1);t?.rootBounds&&(t.boundingClientRect.bottom<=t.rootBounds.top?St(!0):t.intersectionRatio>=1&&St(!1))},{threshold:[0,1]});return t.observe(e),()=>t.disconnect()},[o]);let Tt=(0,W.useRef)(null),[Et,Dt]=(0,W.useState)(60);(0,W.useEffect)(()=>{let e=Tt.current;if(!e||typeof ResizeObserver>`u`)return;let t=new ResizeObserver(()=>Dt(e.offsetHeight));return t.observe(e),()=>t.disconnect()},[ye]);let Ot=(0,W.useRef)(!o&&h.count>=10),kt=(0,W.useRef)(null),At=(0,W.useRef)(0);return At.current=ye?Et:null,(0,W.useEffect)(()=>{let e=bt.current;if(!Ot.current||!e||typeof IntersectionObserver>`u`)return;let t=requestAnimationFrame(()=>{(0,D0.flushSync)(()=>St(!0)),uC(e,kt.current,At.current??oC())});return()=>cancelAnimationFrame(t)},[]),(0,J.jsxs)(Tk,{$hasProgressBar:!!b,$tabletSinglePage:n,"data-tablet-factory":n?``:void 0,$sprint:!!e.goal?.onToggle,children:[(0,J.jsx)(_k,{onExit:l.exitChallenge,state:p}),ye&&(0,J.jsxs)(J.Fragment,{children:[(0,J.jsxs)(oA,{ref:Tt,"aria-label":`purge available banner`,children:[(0,J.jsxs)(cA,{children:[ee,` reached — production has stopped.`]}),(0,J.jsxs)(aa,{"aria-label":R,variant:`prestige`,onClick:pt,title:`Awards Purge Points and resets your resources`,type:`button`,$pulse:!0,children:[(0,J.jsx)(oa,{children:`✦ `}),(0,J.jsx)(sa,{children:F?`Complete challenge`:`Purge +${X(I)} PP`})]})]}),(0,J.jsx)(sA,{$height:Et})]}),b&&(0,J.jsxs)(Xk,{$transparentTrack:x,$interactive:!!e.goal?.onToggle,"aria-label":e.goal?`goal progress`:y?`googol progress`:`purge progress`,children:[(0,J.jsx)(ua,{role:`progressbar`,"aria-label":e.goal?e.goal.ariaLabel:y?`progress toward a googol`:`progress toward ${ee}, when Purge becomes available`,"aria-valuenow":e.goal?e.goal.percent:k,"aria-valuemin":0,"aria-valuemax":100}),e.goal?.onToggle?(0,J.jsxs)(J.Fragment,{children:[(0,J.jsxs)(Qk,{$percent:e.goal.percent,"aria-controls":e.goal.panelId,"aria-expanded":e.goal.open,"aria-haspopup":`dialog`,"aria-label":`Sprint progress and controls`,onClick:e.goal.onToggle,ref:e.goal.triggerRef,type:`button`,children:[(0,J.jsx)($k,{children:e.goal.label}),(0,J.jsx)(`span`,{children:e.goal.timeLeft}),(0,J.jsx)(`span`,{"aria-hidden":`true`,children:e.goal.open?`▾`:`▴`})]}),e.goal.panel]}):(0,J.jsx)(Zk,{$transparentTrack:x,$percent:e.goal?e.goal.percent:k,children:(0,J.jsx)($k,{$transparentTrack:x,children:e.goal?e.goal.label:`${k}% to ${y?`Googol`:`Purge`}`})})]}),(0,J.jsx)(e9,{hidden:be,title:`Byte Factory`,icon:i?`🏭`:void 0,iconAction:i,help:W5(`game`,p)}),a&&!de&&!e.goal&&(0,J.jsx)(aa,{type:`button`,variant:`prestige`,onClick:a,children:`⏻ Reboot`}),(0,J.jsx)(Uy,{actions:l,state:p}),t&&(0,J.jsx)(aT,{capRaisable:Tc(p),claimOfflineAdReward:u,dismissOfflineProgress:d,offlineProgress:f}),(0,J.jsx)(rA,{ref:bt,"aria-hidden":`true`}),(0,J.jsxs)(nA,{ref:kt,"data-layout":Ct?`cards`:`full`,$sticky:!o,$compressed:Ct,$belowBar:ye,$belowBarHeight:Et,children:[(0,J.jsxs)(Bk,{$raised:!0,children:[(0,J.jsxs)(Kk,{children:[(0,J.jsx)(Vk,{"aria-controls":wt?V:void 0,"aria-expanded":wt,"aria-label":`Money display: ${N}`,onClick:H,title:`Show or hide the global production multipliers currently in effect`,children:(0,J.jsx)(Wk,{children:N})}),!Ct&&N!==P&&(0,J.jsx)(Gk,{"aria-label":`balance in bits: ${P}`,children:P})]}),!Ct&&(0,J.jsxs)(J.Fragment,{children:[(0,J.jsx)(qk,{"aria-hidden":`true`,children:Array.from({length:8},(e,t)=>{let n=t/8,r=Math.min(1,Math.max(0,(A-n)/.125));return(0,J.jsx)(Jk,{children:(0,J.jsx)(Yk,{$fraction:r})},t)})}),(0,J.jsx)(ua,{role:`progressbar`,"aria-label":`progress toward the next power of ten Bytes`,"aria-valuenow":j,"aria-valuemin":0,"aria-valuemax":100})]}),wt&&(0,J.jsxs)(tA,{id:V,"aria-label":`global production multipliers`,children:[!me&&(0,J.jsxs)(`li`,{children:[`Playtime bonus: `,p.playtimeBonusUnlocked?`${wA($s(p))} production speed from ${X(Math.floor((p.activePlaySeconds??0)/3600))}h active play`:`not yet unlocked (${X(100)} PP on Firmware → Prestige)`]}),!me&&(0,J.jsxs)(`li`,{children:[`Prestige speed bonus: `,T?`${wA(E)} production speed from ${X(h.count)} Purge${h.count===1?``:`s`}`:`not yet unlocked (${X(1)} PP on Firmware → Prestige)`]}),D>1&&(0,J.jsxs)(`li`,{children:[`Achievement stars: `,wA(D),` production speed`]}),De&&(0,J.jsxs)(`li`,{children:[`Scale Up: `,Ee>0?`${Ee} activation${Ee===1?``:`s`}; multiplier varies by tier`:`not yet activated (reach ${X(je)} completed levels on ${we.name})`]}),vt&&(0,J.jsxs)(`li`,{children:[`Accelerate: `,Ye?`${wA(Xe,{precise:!0})} faster ticks on every tier`:`not yet active`]}),ze&&(0,J.jsxs)(`li`,{children:[`Overclock: `,Ve>0?`The per-level speed bonus is now ${CA(We)}% (was ${CA(Ge)}%)`:`not yet claimed (reach ${X(Ue)} completed levels on ${U.name})`]})]})]}),!me&&(0,J.jsx)(eA,{"aria-label":`purge points display`,$actionable:S,onClick:S?pt:void 0,onKeyDown:e=>{!S||e.key!==`Enter`&&e.key!==` `||(e.preventDefault(),pt())},role:S?`button`:void 0,tabIndex:S?0:void 0,title:S?`Awards Purge Points and resets your resources`:void 0,children:(0,J.jsxs)(Hk,{children:[(0,J.jsxs)(Uk,{children:[X(h.points),` PP`]}),T&&` · ${wA(E)} production speed`]})})]}),_?.page===`game`&&!_.now.action&&(0,J.jsx)(ID,{mission:_,onShown:e.actions?.recordMissionShown}),(vt||et)&&(0,J.jsxs)(zk,{$tabletSinglePage:n,children:[vt&&(0,J.jsxs)(Ik,{"aria-label":`global accelerate panel`,children:[(0,J.jsxs)(fA,{children:[(0,J.jsx)(`summary`,{onClick:ie,children:(0,J.jsxs)(Pk,{children:[(0,J.jsx)(`h2`,{children:`Accelerate`}),(0,J.jsxs)(Nk,{title:`Each Accelerate level makes every tier's production ticks faster by this factor (this is the live rate: Overclock raises it and some challenges weaken it)`,onClick:e=>{e.preventDefault(),e.stopPropagation()},children:[`🏭 +`,CA(We),`%/lvl`]})]})}),(0,J.jsx)(lA,{children:Ye?`${wA(Xe,{precise:!0})} faster ticks on every tier.`:`Not active yet — spend Bytes to make every tier's production ticks faster, one level at a time.`})]}),(0,J.jsxs)(aa,{"aria-label":Ye?`Upgrade Accelerate for ${bo(Ze)} (currently ${wA(Xe,{precise:!0})} faster ticks on every tier)`:`Enable Accelerate for ${bo(Ze)}`,color:$e?`#3b82f6`:`darkgrey`,disabled:!$e,onClick:l.buyGlobalTickspeedMultiplier,title:`Spend Bytes to make every tier's production ticks faster (more frequent deliveries, not bigger ones) — each level costs the next power of ten${fe(`clockSpeedDisabled`)?pe:``}`,type:`button`,$progress:_t,$progressColor:`#3b82f6`,$pulse:$e,children:[(0,J.jsx)(oa,{children:`🌐 `}),(0,J.jsx)(sa,{children:bo(Ze)}),(0,J.jsx)(ua,{role:`progressbar`,"aria-label":`Accelerate progress`,"aria-valuenow":_t,"aria-valuemin":0,"aria-valuemax":100})]})]}),et&&(0,J.jsxs)(Lk,{"aria-label":`restage panel`,children:[(0,J.jsxs)(fA,{children:[(0,J.jsx)(`summary`,{onClick:ie,children:(0,J.jsxs)(Pk,{children:[(0,J.jsx)(`h2`,{children:`Restage`}),(0,J.jsxs)(Nk,{title:`Each XP consumed makes ${U.name} ticks faster by this factor (compounding)`,onClick:e=>{e.preventDefault(),e.stopPropagation()},children:[U.symbol,` +`,SA(Js(1)),`%/XP`]})]})}),(0,J.jsxs)(lA,{children:[wA(Js(rt),{precise:!0}),` faster `,U.name,` ticks`,` `,`from `,X(rt),` XP consumed. Next consumption needs at least `,X(at),` XP.`]})]}),(0,J.jsxs)(aa,{"aria-label":`Restage: consume ${X(it)} XP for ${ct} ${U.name} tickspeed (resets every other tier's owned quantity and Bits to 0)${fe(`restageDisabled`)?pe:``}`,variant:`smart`,disabled:!st,onClick:ft,title:tt?nt>0?`Consume XP for a compounding +1% ${U.name} tickspeed per XP (min ${X(at)} XP right now) — resets every other tier's owned quantity and Bits to 0`:`No ${U.name} owned right now — Restaging now resets everything with nothing left producing`:void 0,type:`button`,$progress:ot,$pulse:st,children:[(0,J.jsx)(oa,{children:`🧬 `}),(0,J.jsxs)(sa,{children:[X(it),` XP`]}),(0,J.jsx)(ua,{role:`progressbar`,"aria-label":`${U.name} Restage progress`,"aria-valuenow":ot,"aria-valuemin":0,"aria-valuemax":100})]})]})]}),Mc(p)&&(0,J.jsxs)(kk,{children:[`🚀 First run: Kilobytes make ×`,10,` until your first Scale Up, which doubles the normal rate.`]}),(0,J.jsxs)(Ak,{"aria-hidden":`true`,$tabletSinglePage:n,children:[(0,J.jsx)(`span`,{children:`Tier · owned`}),(0,J.jsx)(`span`,{children:`Speed up`}),(0,J.jsx)(`span`,{children:`Buy · levels done`})]}),(0,J.jsx)(Dk,{$tabletSinglePage:n,children:q.map((e,t)=>{if(!Jl(p)(e))return null;let n=p.resources[e.id]??0,r=p.owned[e.id]??0,i=Eu(p,e.id),a=Tu(p,e),o=p.purchaseLevels?.[e.id]??1,s=Math.max(0,o-1),u=p.purchaseLevelProgress?.[e.id]??0,d=jo(p,e.id)??e,f=As(d,o,_e,u,a,2**53-1),h=he?Math.min(1,f):f,g=ks(d,o,_e,u,1),_=h>0?ks(d,o,_e,u,h):g,v=f>0&&!ue,y=u/_e*100,b=h/_e*100,x=p.tickspeedLevels?.[e.id]??1,S=Ls(x)*(e.id===U.id?Js(p.lastTierXpConsumed??0):1),C=wA(S),w=bl(o,yl(p)),T=Sl(p,e.id),O=Math.floor(r*E*D*T*Nc(p,e.id)*w*Ao(p,e.id)),k=e.producesResourceId===`base`?yo(O):e.producesResourceId===`bytes`?bo(O):`${X(O)} ${Rn(e.producesResourceId)}`,A=zn(e.id),j=ru(p,e.id),M=C_(p,e.id,x+1),N=w_(p,e.id,x+1),P=n>=N&&!ue&&!T_(p,e.id),F=ge?zu(p,e.id):{levels:0,cost:0,lastLevelCost:0,partialQuantity:0,partialCost:0},ee=F.levels>0?`Buy ${X(F.levels)} full level${F.levels===1?``:`s`} for ${yo(F.cost)} total; highest level costs ${yo(F.partialQuantity>0?F.partialCost:F.lastLevelCost)}${F.partialQuantity>0?` (${F.partialQuantity} of ${_e} purchases toward the next level)`:``} (${X(s)} completed levels)`:`Buy${h>1?` ×${h}`:``} for ${yo(_)} (${X(s)} completed levels, ${X(u)} of ${_e} purchased toward the next)`,I=`Tickspeed multiplier (+10% faster ticks) for ${yA(M,e.id)}${N>M+1?` (requires ${yA(N,e.id)} owned)`:``}`,L=F.levels>0?`+${X(F.levels)}`:``,R=`⚙ ${yA(M,e.id)}`,ne=bA(n,N),ie=_-a,ae=!v&&!ue&&ie>0&&xe>0&&ie/xe<86400?TA(Math.ceil(ie/xe)):null,B=m.tierAccents[t%m.tierAccents.length],oe=te.has(e.id),ce=`${c}-${e.id}-details`,le=JT(p.intro,t);return(0,J.jsxs)(jk,{ref:se(e.id),"data-tier-id":e.id,"aria-label":`${e.name} layer`,$accent:B,$animateReveal:!z.has(e.id),$boosted:le,children:[(0,J.jsxs)(iA,{children:[(0,J.jsx)(uA,{children:(0,J.jsxs)(dA,{title:e.name,role:`button`,tabIndex:0,"aria-expanded":oe,"aria-controls":ce,onClick:()=>re(e.id),onKeyDown:t=>{(t.key===`Enter`||t.key===` `)&&(t.preventDefault(),re(e.id))},children:[(0,J.jsx)(ua,{children:e.name}),(0,J.jsx)(`span`,{"aria-hidden":`true`,children:e.symbol})]})}),(0,J.jsxs)(pA,{title:`Owned`,children:[(0,J.jsx)(ua,{children:`Owned: `}),X(r)]})]}),oe&&(0,J.jsx)(aA,{id:ce,children:(0,J.jsx)(Sk,{stats:[[`Output`,`+${k.replace(/ (B|b)$/,(e,t)=>t===`B`?` Bytes`:` bits`)}`,`Every ${xA(j)}s`],[`Next level`,`${X(u)} / ${_e}`,`Buys spend bits`],...w>1?[[`Purchase bonus`,`×${xA(w)}`,`${X(i)} lifetime buys`]]:[],...T>1?[[`Scale Up bonus`,`×${xA(T)}`]]:[]],note:[...xA(A)===xA(j)?[]:[`Base ${xA(A)}s`],...S>1?[`Tier speed ×${xA(S)}`]:[],...Xe>1?[`Global speed ×${xA(Xe)}`]:[],...le?[XT(p.intro,t)]:[]].join(` · `)})}),(0,J.jsxs)(vA,{"aria-label":I,variant:`success`,disabled:!P,onClick:()=>l.buyTickspeedMultiplier(e.id),title:`Tickspeed multiplier level ${x} (${C} faster ticks) — the next level makes it 10% more`,$progress:ne,$pulse:P,children:[(0,J.jsx)(la,{children:R}),(0,J.jsx)(ua,{role:`progressbar`,"aria-label":`${e.name} tickspeed multiplier progress`,"aria-valuenow":ne,"aria-valuemin":0,"aria-valuemax":100})]}),(0,J.jsxs)(mA,{"aria-label":ee,variant:`plain`,disabled:!v,onClick:()=>l.buyTierQuantity(e.id),title:`Buy ${e.name} to increase your ${Rn(e.producesResourceId)} production — completing every level (${_e} purchases) also multiplies it by ×${yl(p)}`,$progress:y,$secondaryProgress:b,$pulse:v,children:[(0,J.jsxs)(hA,{children:[`🛒 `,X(s),L&&(0,J.jsx)(gA,{children:L}),ae&&` ⏳${ae}`]}),(0,J.jsx)(_A,{children:yo(F.levels>0?F.partialQuantity>0?F.partialCost:F.lastLevelCost:_)}),(0,J.jsx)(ua,{role:`progressbar`,"aria-label":`${e.name} cost-block progress`,"aria-valuenow":u,"aria-valuemin":0,"aria-valuemax":_e})]})]},e.id)})}),(De||ze)&&(0,J.jsxs)(zk,{$tabletSinglePage:n,children:[De&&(0,J.jsxs)(Fk,{"aria-label":`scale up panel`,children:[(0,J.jsxs)(fA,{children:[(0,J.jsx)(`summary`,{onClick:ie,children:(0,J.jsxs)(Pk,{children:[(0,J.jsx)(`h2`,{children:`Scale Up`}),(0,J.jsxs)(Nk,{title:`${Ie===2?`Doubles`:`Multiplies`} production for tiers unlocked so far`,onClick:e=>{e.preventDefault(),e.stopPropagation()},children:[`🏭 ×`,Le,Fe&&(0,J.jsxs)(J.Fragment,{children:[` · `,(0,J.jsxs)(`span`,{role:`img`,"aria-label":`Next unlock: ${Fe.name}`,children:[`🔓 `,Fe.symbol]})]})]})]})}),(0,J.jsxs)(lA,{children:[`Resets tiers and `,Re,` production of every tier unlocked so far`,Fe?`, and leads to ${Fe.name}`:``,`. Needs `,X(je),` completed `,we.name,` levels.`]})]}),(0,J.jsxs)(aa,{"aria-label":`Scale Up (requires ${je} completed ${we.name} levels) — ${Re} production for tiers unlocked so far${Fe?` and unlocks ${Fe.symbol===`⚡`?Fe.name:Fe.symbol}`:``}`,color:Ne?`#22d3ee`:`darkgrey`,disabled:!Ne,onClick:mt,title:`Resets tiers, ${Re} production for tiers unlocked so far${Fe?`, and leads to ${Fe.name}`:``} — requires ${je} completed ${we.name} levels`,type:`button`,$progress:Me,$progressColor:`#22d3ee`,$pulse:Ne,children:[(0,J.jsx)(oa,{children:`⏩ `}),(0,J.jsxs)(sa,{children:[we.symbol,` `,X(Ae),`/`,X(je)]}),(0,J.jsx)(ua,{role:`progressbar`,"aria-label":`Scale Up progress`,"aria-valuenow":Me,"aria-valuemin":0,"aria-valuemax":100})]})]}),ze&&(0,J.jsxs)(Rk,{"aria-label":`overclock panel`,children:[(0,J.jsxs)(fA,{children:[(0,J.jsx)(`summary`,{onClick:ie,children:(0,J.jsxs)(Pk,{children:[(0,J.jsx)(`h2`,{children:`Overclock`}),(0,J.jsxs)(Nk,{title:`Each completed level multiplies the per-level speed bonus`,onClick:e=>{e.preventDefault(),e.stopPropagation()},children:[`🌐 +`,xA(10),`%/lvl`]})]})}),(0,J.jsx)(lA,{children:Ve>0?`The per-level speed bonus is now ${CA(We)}% (was ${CA(Ge)}%).`:`Not claimed yet — reach ${X(Ue)} completed ${U.name} levels. Each completed level then multiplies the per-level speed bonus by ×${Ke}.`})]}),(0,J.jsxs)(aa,{"aria-label":`Overclock (requires ${Ue} completed ${U.name} levels) — resets Scale Up's bonus; each completed ${U.name} level (${X(ke)} now) multiplies the per-level speed bonus by ×${Ke}`,color:Je?`#fb923c`:`darkgrey`,disabled:!Je,onClick:ht,title:`Resets tiers (and Scale Up's bonus); each completed ${U.name} level multiplies the per-level speed bonus by ×${Ke} — requires ${Ue} completed levels${fe(`overclockDisabled`)?pe:``}`,type:`button`,$progress:qe,$progressColor:`#fb923c`,$pulse:Je,children:[(0,J.jsx)(oa,{children:`⚡ `}),(0,J.jsxs)(sa,{children:[U.symbol,` `,X(ke),`/`,X(Ue)]}),(0,J.jsx)(ua,{role:`progressbar`,"aria-label":`Overclock progress`,"aria-valuenow":qe,"aria-valuemin":0,"aria-valuemax":100})]})]})]}),dt]})},DA=class extends Error{constructor(e){super(e),this.code=e}},OA=800,kA=e=>{let t=_x(e,{devBuild:!1});if(!t.ok)throw new DA(t.reason??`invalid_online_save`);return t.state},AA=({initialState:e,session:t,view:n})=>{let[r,i]=(0,W.useState)(e),a=(0,W.useRef)(null),o=(0,W.useRef)([]),s=(0,W.useRef)(!1),c=(0,W.useRef)(null),l=(0,W.useRef)(!1),u=(0,W.useRef)(null),d=(0,W.useRef)(!0),f=(0,W.useRef)(t);f.current=t;let p=(0,W.useCallback)(()=>{c.current!==null&&window.clearTimeout(c.current),c.current=null,o.current=[],s.current=!1},[]);(0,W.useEffect)(()=>(d.current=!0,()=>{d.current=!1,p()}),[p]),(0,W.useEffect)(()=>{t&&n?.status!==`ready`&&p()},[p,t,n?.status]);let m=(0,W.useMemo)(()=>{if(!t)return null;let r=n?.confirmed;if(!r)return e;let i=u.current;return i?.payload===r.progress&&i.revision===r.revision?i.state:kA(r.progress)},[e,t,n?.confirmed?.progress,n?.confirmed?.revision]),h=(0,W.useCallback)((e=!1)=>{let t=f.current;if(!t||!d.current||l.current)return!1;let n=t.view();if(n.status!==`ready`||navigator.onLine===!1||document.visibilityState!==`visible`)return p(),!1;let r=o.current;if(p(),!e&&r.length===0)return!0;if(r.some(e=>e.revision!==n.revision))return!1;let i=n.liveWindow.elapsedMs;if(i>5e3)return t.suspend(),!1;let s=a.current?i:0,c=u.current,m,h,g=n.buyUnitMode;try{m=c?.payload===n.progress&&c.revision===n.revision?c.state:kA(n.progress),s>0&&(m=a.current(m,s,n.buyUnitMode,n.liveWindow.fromMs+s));for(let{reducer:e,replacementBuyMode:t}of r)e!==null&&(m=typeof e==`function`?e(m):e),t!==void 0&&(g=t);h=hx(m)}catch{return t.suspend(),!1}if(!e&&s===0&&h===n.progress&&g===n.buyUnitMode)return!0;l.current=!0;let _={payload:h,state:m,revision:n.revision+1};return u.current=_,t.checkpoint({expectedRevision:n.revision,elapsedMs:s,reduce:e=>{if(e.progress!==n.progress||e.revision!==n.revision||e.liveWindow.fromMs!==n.liveWindow.fromMs||e.liveWindow.observedMs!==n.liveWindow.observedMs)throw new DA(`stale_revision`);return{progress:h,buyUnitMode:g}}}).catch(()=>{u.current===_&&(u.current=null)}).finally(()=>{l.current=!1}),!0},[p]),g=(0,W.useCallback)((e,t)=>{let n=f.current;if(!n)return i(e),!0;let r=n.view();return!d.current||l.current||r.status!==`ready`||navigator.onLine===!1||document.visibilityState!==`visible`?!1:(o.current.push({reducer:e,replacementBuyMode:t,revision:r.revision}),s.current||(s.current=!0,queueMicrotask(()=>{s.current&&(s.current=!1,h())})),!0)},[h]),_=(0,W.useCallback)(e=>g(e),[g]),v=(0,W.useCallback)(e=>{let t=f.current;return!t||(a.current=e,!d.current||l.current||t.view().status!==`ready`||navigator.onLine===!1||document.visibilityState!==`visible`)?!1:(c.current===null&&(c.current=window.setTimeout(()=>h(!0),OA)),!0)},[h]),y=(0,W.useCallback)(async e=>{let t=f.current;if(!t||!d.current||l.current||t.view().status!==`ready`||navigator.onLine===!1||document.visibilityState!==`visible`)return{ok:!1,reason:`online_busy`};let n=t.view(),r;try{let t=e(kA(n.progress));if(!t)return{ok:!1,reason:`reset_forbidden`};r=hx(t)}catch{return{ok:!1,reason:`invalid_online_save`}}p(),l.current=!0;try{let e=await t.reset({expectedRevision:n.revision,progress:r});return e.status!==`ready`||e.confirmed?.progress!==r?{ok:!1,pending:!0}:{ok:!0}}catch(e){return{ok:!1,reason:e?.code??`commit_unconfirmed`,pending:!0}}finally{l.current=!1}},[p]),b=(0,W.useCallback)((e,t)=>g(t,!!e),[g]);return{state:t?m:r,dispatch:_,tick:v,setCanonicalBuyUnitMode:b,resetConfirmed:y}},jA=(e,t)=>`tens_online_experiment_v1:`+JSON.stringify([e.accountToken,e.playerToken,e.writer,t]),MA=(e,t)=>!!e&&!!t&&e.accountToken===t.accountToken&&e.playerToken===t.playerToken&&e.writer===t.writer&&e.writerEpoch===t.writerEpoch,NA=e=>({ok:!1,reason:e}),PA=({session:e,storage:t,ready:n,encode:r,decode:i,fresh:a,devEnabled:o=!1,sandboxStore:s=null})=>{let c=0,l=null,u=null,d=!1,f=!1,p=e.scope(),m=new Set,h=()=>{if(!n()||e.view().status!==`ready`)return null;let t=e.scope();return t&&[t.accountToken,t.playerToken,t.writer].every(e=>typeof e==`string`&&e.length>0)&&Number.isSafeInteger(t.writerEpoch)?t:null},g=()=>{for(let e of m)e()},_=()=>{let t=e.scope();!t&&p||t&&!MA(p,t)?(p=t,l=null,u=null,c+=1,g()):l?.mode===`sandbox`&&MA(l.scope,t)&&x(t)},v=()=>({mode:l?.mode??`main`,generation:c,state:l?.state??null,preferences:l?.preferences??null,sandboxError:l?.error??null}),y=e=>jA(e,`sandbox-return`),b=e=>{try{t.removeItem(y(e))}catch{}},x=r=>{let i=e.view().liveWindow?.observedMs;if(n()&&e.view().status===`ready`&&Number.isSafeInteger(i))try{t.setItem(y(r),String(i))}catch{}},S=(e,t,n={})=>({mode:`sandbox`,scope:e,state:t,preferences:{buyMaxMode:!!n.buyMaxMode,buyUnitMode:!!n.buyUnitMode},pending:0,tail:Promise.resolve(),error:null,lastTickMs:null}),C=(e,t)=>{if(e===null)return null;let n=JSON.parse(e);if(n.version!==1||typeof n.progress!=`string`||typeof n.buyMaxMode!=`boolean`||typeof n.buyUnitMode!=`boolean`)throw Error(`invalid_experiment`);let r=i(n.progress);if(!r)throw Error(`invalid_experiment`);return S(t,r,n)},w=(e,t)=>JSON.stringify({version:1,progress:r(e),...t}),T=(e,n)=>{let i=r(n),a=jA(e.scope,e.mode);if(t.setItem(a,i),t.getItem(a)!==i)throw Error(`storage_error`);e.state=n},E=e=>{if(!o||l||e!==c)return NA(`experiment_unavailable`);let n=h();if(!n||!MA(p,n))return NA(`online_busy`);try{let e=t.getItem(jA(n,`dev`)),r=e===null?a():i(e);if(!r)return NA(`invalid_experiment`);let o={mode:`dev`,scope:n,state:r};return e===null&&T(o,r),l=o,c+=1,g(),{ok:!0,state:r}}catch{return NA(`storage_error`)}},D=async(t,r=e.scope(),i=!1)=>{let a=performance.now()+3e3;for(;n()&&!l&&t===c&&MA(r,e.scope());){if(z(t)&&(!i||!d))return!0;if(![`ready`,`settling`].includes(e.view().status)||performance.now()>=a)break;await new Promise(e=>setTimeout(e,50))}return!1},O=async t=>{if(!s||!await D(t,e.scope(),!0))return NA(`online_busy`);let n=h();if(!n||d)return NA(`online_busy`);d=!0;try{if(!await s.entitled())return z(t)&&MA(n,h())&&ee(),NA(`purchase_required`);if(!await D(t,n))return NA(`save_changed`);if(u&&MA(n,u.scope))return{ok:!0,exists:!0};let e=await s.read(n);return await D(t,n)?(u=C(e,n),{ok:!0,exists:!!u}):NA(`save_changed`)}catch{return z(t)&&MA(n,h())&&ee(),NA(`storage_error`)}finally{d=!1}},k=async e=>{let t=await O(e);if(!t.ok||t.exists)return t;let n=h();try{let r=await s.legacy();return await D(e,n)?{...t,legacy:!!r}:NA(`save_changed`)}catch{return t}},A=async(t,n,a,o={})=>{if(f)return NA(`online_busy`);f=!0;try{let d=await O(n);if(!d.ok)return d;let f=e.scope();if(!await D(n,f))return NA(`online_busy`);if(t===`resume`){if(!u)return NA(`missing_sandbox`);if(await u.tail,!await D(n,f))return NA(`save_changed`);if(u.error){let e=await s.read(f);if(!await D(n,f))return NA(`save_changed`);let t=C(e,f);if(!t)return NA(`missing_sandbox`);u=t}}else if([`fork`,`replace`,`legacy`].includes(t)){if(t!==`replace`&&u)return NA(`sandbox_exists`);let e=u;e&&await e.tail;let c=t===`legacy`?await s.legacy():null,l=t===`legacy`?c?.state:a();if(!l||!await D(n,f))return NA(`save_changed`);let d=i(r(l));if(!d)return NA(`invalid_experiment`);let p=S(f,d,c??o);if(await s.write(f,w(p.state,p.preferences)),!await D(n,f))return NA(`save_changed`);u=p}else return NA(`experiment_unavailable`);return!u||!await D(n,u.scope)?NA(`save_changed`):(l=u,x(f),c+=1,g(),{ok:!0,state:l.state})}catch{return NA(`storage_error`)}finally{f=!1}},j=async n=>{let r=h();if(!s||!z(n)||!r)return NA(`online_busy`);let i;try{i=t.getItem(y(r))}catch{return NA(`storage_error`)}if(i===null)return NA(`missing_sandbox`);let a=e.view().liveWindow?.observedMs-Number(i);return!Number.isFinite(a)||a<0||a>6e5?(b(r),NA(`expired`)):A(`resume`,n)},M=(t,n,r,i=!1,a={})=>{let o=()=>u===t&&MA(t.scope,h())&&(i?l!==t:l===t&&c===n);return!t||f||t.error||!o()||i&&t.pending>0?NA(`online_busy`):(t.pending+=1,t.tail=t.tail.then(async()=>{if(!o()||t.error)return NA(`online_busy`);try{let n={...t.preferences,...a},i=typeof r==`function`?r(structuredClone(t.state),t.preferences):r;return!i||!o()?NA(`save_changed`):(await s.write(t.scope,w(i,n)),t.state=i,t.preferences=n,l===t&&MA(t.scope,e.scope())&&g(),{ok:!0,state:i})}catch{return t.error=`storage_error`,l===t&&g(),NA(`storage_error`)}}).finally(()=>{--t.pending}),{ok:!0,pending:!0,completion:t.tail})},N=(e,t=null,n=100,r=5e3)=>{let i=u;if(f||!i||i.pending>0||!MA(i.scope,h()))return NA(`online_busy`);if(t===null)return M(i,c,e,l!==i);if(!Number.isSafeInteger(t))return NA(`online_busy`);if(i.lastTickMs===null)return i.lastTickMs=t,NA(`clock_pending`);let a=Math.floor((t-i.lastTickMs)/n)*n;return a<0||a>r?(i.lastTickMs=t,NA(`clock_pending`)):a?(i.lastTickMs+=a,M(i,c,(t,n)=>e(t,n,a),l!==i)):NA(`clock_pending`)},P=async(e,t=!1)=>{let n=l;if(!n||n.mode!==`sandbox`||c!==e||f)return NA(`experiment_unavailable`);f=!0;try{return!t&&(await n.tail,n.error)?NA(`storage_error`):l!==n||c!==e?NA(`save_changed`):(t&&(u=null),b(n.scope),I(e))}finally{f=!1}},F=async e=>{let t=h();if(!s||!u||!t||c!==e)return!1;let n=!1;try{n=await s.entitled()}catch{}return c!==e||!MA(t,h())?!1:(n||ee(),n)},ee=()=>{u&&b(u.scope),l?.mode===`sandbox`&&(l=null,c+=1,g()),u=null},I=e=>!l||e!==c?NA(`experiment_unavailable`):(l=null,c+=1,g(),{ok:!0}),L=(e,t)=>{let n=l;if(!n||e!==c||!MA(n.scope,h()))return NA(`online_busy`);if(n.mode===`sandbox`)return M(n,e,t);try{let r=structuredClone(n.state),i=typeof t==`function`?t(r):t;return!i||!MA(n.scope,h())||l!==n||e!==c?NA(`experiment_unavailable`):(T(n,i),g(),{ok:!0,state:i})}catch{return NA(`storage_error`)}},R=(e,t,n,r=e=>e)=>![`buyMaxMode`,`buyUnitMode`].includes(t)||l?.mode!==`sandbox`?NA(`experiment_unavailable`):M(l,e,r,!1,{[t]:!!n}),z=e=>!l&&e===c&&MA(p,h());return{view:v,sync:_,enterDev:E,enterSandbox:A,inspectSandbox:k,loadEntitledSandbox:O,restoreRecentSandbox:j,setSandboxPreference:R,leaveSandbox:P,tickSandbox:N,revalidateSandbox:F,revokeSandbox:ee,leave:I,dispatch:L,validMain:z,validExperiment:e=>!!l&&e===c&&MA(l.scope,h()),subscribe(e){return m.add(e),()=>m.delete(e)}}},FA=(e,t,n)=>Object.hasOwn(c3,e)&&Number.isSafeInteger(t)&&t>0&&typeof n==`string`&&m3(e,t)===n&&h3(e,t)>5e3,IA=({type:e,formatId:t,expectedPeriod:n,automations:r,enabled:i,viewed:a,actionName:o,arg:s},c)=>l=>{if(!Number.isSafeInteger(c)||c<=0)return l;switch(e){case`start`:return FA(t,c,n)?S6(a,c)(d6(t,c,{period:n,automations:r})(b6(c)(l))):l;case`restart`:{if(!FA(t,c,n))return l;let e=b6(c)(l);return v6(e,t,c)?y6(t,c)(e):e}case`forfeit`:return f6(t)(b6(c)(l));case`view`:return S6(a,c)(l);case`autoPause`:return C6(t,i,a,c)(l);case`play`:return w6(t,o,s,c)(l);case`repair`:return I6(c)(l);default:return l}},LA=5e3,RA=Date.UTC(2020,0,1),zA=Date.UTC(2100,0,1),BA=(e,t)=>{if(!e)return null;if(typeof e.get==`function`)return e.get(t);let n=Object.keys(e).find(e=>e.toLowerCase()===t);return n?e[n]:null},VA=async e=>BA((await fetch(`/tens/?time-sync=${e}`,{method:`HEAD`,cache:`no-store`})).headers,`date`),HA=async({request:e=VA,now:t=Date.now,timeoutMs:n=LA}={})=>{let r=t(),i,a;try{i=await Promise.race([e(r),new Promise((e,t)=>{a=setTimeout(()=>t(Error(`timeout`)),n)})])}catch(e){return{ok:!1,reason:e?.message===`timeout`?`timeout`:`offline`}}finally{clearTimeout(a)}let o=t(),s=typeof i==`string`?Date.parse(i):NaN;if(!Number.isFinite(s)||s<RA||s>=zA)return{ok:!1,reason:`invalid`};let c=s+500+(o-r)/2;return{ok:!0,offsetMs:Math.round(c-o),serverNowMs:Math.round(c)}},UA=e=>Number.isFinite(e)&&e>0?Math.round(e*100):0,WA=12e4,{reportHackathon:GA,ensureArenaAccount:KA,showHackathonLeaderboard:qA,authenticateOnlinePlayer:JA}=(({platform:e=f4,load:t=null,leaderboards:n=S4,signInTimeoutMs:r=WA}={})=>{let i=null,a=null,o=new Map,s=()=>!t||!e||!Object.hasOwn(d4,e)?Promise.resolve(null):i??=t().then(t=>t?.platform===e&&t.provider===d4[e]?t:null,()=>null),c=async e=>{let t=a??Promise.race([e.signIn().then(e=>!!e?.signedIn,()=>!1),new Promise(e=>{setTimeout(()=>e(!1),r)})]);a=t;let n=await t;return!n&&a===t&&(a=null),n},l=async(e,t,r)=>{let i=await s(),a=i&&n[e]?.[i.platform];if(!a||o.get(e)===t)return`skipped`;if(!await c(i))return`failed`;try{return await i.submitScore(a,r),o.set(e,t),`sent`}catch{return`failed`}};return{reportHackathon:async({weekId:e,weekPoints:t,level:n})=>{let r=UA(t),i=r>0?l(`hackathonWeek`,`${e}:${r}`,r):Promise.resolve(`skipped`),a=l(`hackathonLevel`,String(n),n);return{week:await i,level:await a}},ensureArenaAccount:async()=>{let e=await s();return!!e&&c(e)},authenticateOnlinePlayer:async()=>{let e=await s();if(!e||e.platform!==`ios`)return!1;try{return!!(await e.signIn())?.signedIn}catch{return!1}},showHackathonLeaderboard:async()=>{let e=await s(),t=e&&n.hackathonWeek[e.platform];if(!t||!await c(e))return!1;try{return await e.showLeaderboard(t),!0}catch{return!1}}}})(),YA=2**53-1,XA=e=>e?pu:YA,ZA=(e,t=null)=>n=>{let r=S6(null,e,{fromLastTick:!0})(n);return t&&h6(n)?S6(t,e)(r):r},QA=e=>h6(e)?ZA(Date.now())(e):e,$A=(e,t,n=YA)=>{let r=e>0?vu(e,wc(t)):0;return r<=0?null:{state:yu(e,n)(ZA(Date.now())(t)),offlineProgress:e>600?{elapsedRealSeconds:e,effectiveSeconds:r,capSeconds:wc(t)}:null}},ej=()=>{D8();let e=q8(),t=ax(),n=typeof document>`u`||document.visibilityState===`visible`?cx():null;if(!t)return{state:Os(),offlineProgress:null,incompatibleSaveReason:e,baselineEarned:{},baselineChallengeIds:[]};let r=lx(),i=Date.now(),a=$A(r?(i-r)/1e3:0,t,XA(Tx()))??{state:QA(t),offlineProgress:null};return{...a,state:b_(Wo(n===null?a.state:bu((i-n)/1e3)(a.state))),incompatibleSaveReason:null,baselineEarned:t.achievements?.earned??{},baselineChallengeIds:$1(t)}},tj=e=>`tens_player_sandbox_${e}`;m0(`SandboxFile`),Promise.resolve();var nj=(e,t,{buyMaxMode:n,buyUnitMode:r})=>JSON.stringify({sandboxId:e,timestamp:Date.now(),buyMaxMode:n,buyUnitMode:r,state:{saveSchemaVersion:3,...t,sandboxId:e}}),rj=()=>Object.assign(Error(`Sandbox already exists`),{code:`sandbox_exists`}),ij=()=>Object.assign(Error(`Sandbox was replaced`),{code:`sandbox_replaced`}),aj=async(e,t,n,r,i=`update`)=>{let a=nj(t,n,r),o=tj(e),s=localStorage.getItem(o);if(i===`fork`&&s!==null)throw rj();if((i===`update`||i===`restore`)&&JSON.parse(s)?.sandboxId!==t)throw ij();localStorage.setItem(o,a)},oj=`tens_sandbox_session`,sj=e=>{try{localStorage.setItem(oj,JSON.stringify(e))}catch{}};Promise.resolve();var cj=6e4,lj=5e3,uj=6e4,dj=10,fj=({onlineSession:e=null,onlineView:t=null}={})=>{let n=!!e,[r]=(0,W.useState)(()=>{if(!n)return ej();let e=kA(t?.confirmed?.progress);return{state:e,offlineProgress:null,incompatibleSaveReason:null,baselineEarned:e.achievements?.earned??{},baselineChallengeIds:$1(e)}}),{state:i,dispatch:a,tick:o,setCanonicalBuyUnitMode:s,resetConfirmed:c}=AA({initialState:r.state,session:e,view:t}),[l]=(0,W.useState)(()=>n?PA({session:e,storage:localStorage,devEnabled:!1,sandboxStore:null,ready:()=>navigator.onLine!==!1&&document.visibilityState===`visible`,encode:hx,decode:e=>{let t=_x(e,{devBuild:!0});return t.ok?t.state:null},fresh:Os}):null),[u,d]=(0,W.useState)(()=>l?.view());(0,W.useEffect)(()=>{if(!l)return;let t=()=>d(l.view()),n=l.subscribe(t),r=e.subscribe(()=>l.sync());return t(),()=>{n(),r()}},[l,e]);let f=u?.generation,p=u?.mode===`dev`,m=u?.mode===`sandbox`,h=p||m,g=h?u.state:i,_=(0,W.useCallback)(e=>l?h?l.dispatch(f,e).ok:l.validMain(f)&&a(e):a(e),[a,l,h,f]),v=(0,W.useRef)(null),y=(0,W.useRef)(!1),b=(0,W.useCallback)(()=>!y.current&&document.visibilityState===`visible`?v.current:null,[]),x=()=>{let t=e?.view();return t?.status===`ready`?t.liveWindow.observedMs:null},S=e=>{let t=x();return t===null||[`start`,`restart`].includes(e.type)&&!FA(e.formatId,t,e.expectedPeriod)?!1:_(IA(e,t))},C=(0,W.useCallback)((e,t)=>{if(!(l&&l.view().generation!==f)&&(t||v.current===e)){if(v.current=t?e:null,n){let e=x();e!==null&&_(IA({type:`view`,viewed:b()},e))}else _(S6(b(),Date.now()))}},[b,_,l,f]),[w,T]=(0,W.useState)(r.offlineProgress),[E,D]=(0,W.useState)(r.incompatibleSaveReason),[O,k]=(0,W.useState)(()=>n?{activeSlotId:t?.confirmed?.slotId,slots:[],supporterUnlocked:!1}:D8()),[A,j]=(0,W.useState)(()=>n?[]:N8()),[M,N]=(0,W.useState)(()=>!n&&O8()),P=p||M,[F,ee]=(0,W.useState)(()=>!n&&L8()),[I,L]=(0,W.useState)(null),[R]=(0,W.useState)(()=>null),[z,te]=(0,W.useState)(!!R),[ne,re]=(0,W.useState)(!1),ie=(0,W.useRef)(0),ae=(0,W.useRef)(null),B=(0,W.useRef)(!1),oe=(0,W.useRef)(null),se=(0,W.useRef)(0),ce=m||I!==null,le=(0,W.useRef)(null),[V,H]=(0,W.useState)(!1),ue=(0,W.useRef)(!1),de=(0,W.useRef)(-1/0),fe=(0,W.useRef)(null),pe=(0,W.useRef)(0),me=e=>{pe.current+=1,_(nv(ov(e)))},he=()=>n?`online:${e.view().confirmed?.slotId}:${e.view().confirmed?.writerEpoch}`:`${k8()}|${ae.current??``}|${B.current}|${pe.current}`,ge=!n&&A8(O),[_e,ve]=(0,W.useState)([]),[ye,be]=(0,W.useState)(()=>({epoch:0,earned:r.baselineEarned,challengeIds:r.baselineChallengeIds})),U=(0,W.useCallback)((e,t=null)=>{be(n=>({epoch:n.epoch+1,earned:t?.baselineEarned??e?.achievements?.earned??{},challengeIds:t?.baselineChallengeIds??$1(e)}))},[]),xe=(0,W.useRef)(g);(0,W.useEffect)(()=>{xe.current=g},[g]);let Se=(0,W.useRef)(t?.confirmed?.writerEpoch);(0,W.useEffect)(()=>{let e=t?.confirmed?.writerEpoch;n&&e!=null&&e!==Se.current&&(Se.current=e,U(g),ve([]))},[n,t?.confirmed?.writerEpoch,g,U]);let Ce=(0,W.useRef)(J1()),we=(0,W.useRef)(f);(0,W.useEffect)(()=>{l&&we.current!==f&&(we.current=f,v.current=null,Ce.current=J1(),U(g),T(null),ve([]))},[f,l,g,U]);let Te=(0,W.useCallback)(()=>{n||(k(D8()),j(n?[]:N8()))},[]),Ee=(0,W.useCallback)((e,t)=>{V0();let n=performance.now(),r=document.visibilityState===`visible`,i=window.matchMedia?.(`(prefers-reduced-motion: reduce)`)?.matches===!0;_(fv(e,t,{at:n,visible:r,reducedMotion:i}))},[_]),[De,Oe]=(0,W.useState)(Sx),ke=(0,W.useRef)(De),Ae=(0,W.useRef)(De),je=(0,W.useCallback)(e=>{m?l.setSandboxPreference(f,`buyMaxMode`,e):l&&(h?!l.validExperiment(f):!l.validMain(f))||(ke.current=!!e,!h&&!ae.current&&(Ae.current=!!e,Cx(!!e)),Oe(!!e))},[l,h,m,f]),[Me,Ne]=(0,W.useState)(()=>n?!!t?.confirmed?.buyUnitMode:Tx()),Pe=(0,W.useRef)(Me);(0,W.useEffect)(()=>{if(!n||!t?.confirmed||h)return;let e=t.confirmed.buyUnitMode;Pe.current=e,Ne(e)},[n,t?.confirmed?.buyUnitMode,h]),(0,W.useEffect)(()=>{l&&(ke.current=m?u.preferences?.buyMaxMode??!1:!h&&Ae.current,Oe(ke.current),h&&(Pe.current=m?u.preferences?.buyUnitMode??!1:!1,Ne(Pe.current)))},[l,h,m,u?.preferences?.buyMaxMode,u?.preferences?.buyUnitMode]);let Fe=(0,W.useCallback)(e=>{if(m){let t=e?2:1;l.setSandboxPreference(f,`buyUnitMode`,e,e=>Z1(`buyModesTried`,(e.achievements?.counters?.buyModesTried??0)|t)(e));return}if(n&&!h){if(!l.validMain(f))return;let t=e?2:1;s(e,e=>Z1(`buyModesTried`,(e.achievements?.counters?.buyModesTried??0)|t)(e));return}if(h&&!l.validExperiment(f))return;Pe.current=!!e,!h&&!ae.current&&Ex(!!e),Ne(!!e);let t=e?2:1;_(e=>Z1(`buyModesTried`,(e.achievements?.counters?.buyModesTried??0)|t)(e))},[_,l,h,m,f,s]);(0,W.useEffect)(()=>{},[!1,l,e,f]);let Ie=(0,W.useCallback)(()=>({buyMaxMode:ke.current,buyUnitMode:Pe.current}),[]),Le=(0,W.useCallback)((e,t=!1)=>{e.sandboxId?(t||!B.current)&&(e.lastWriteAt=Date.now(),aj(e.slotId,e.sandboxId,e.state,e).catch(()=>{})):ix(e.state,e.slotId)},[]),Re=(0,W.useCallback)((e,t)=>{let n=oe.current;if(!n)return;let r=e(n.state);r!==n.state&&(n.state=r,Le(n)),t&&(n.offlineProgress=t)},[Le]);(0,W.useEffect)(()=>{let t=Date.now(),r=Lw(t),i=0,a=null,s=()=>{let a=Date.now();if(n){if(document.visibilityState!==`visible`||e.view().status!==`ready`||navigator.onLine===!1){t=a;return}if(a-t>2e3){t=a,e.suspend();return}let n=l.view();n.mode,n.mode===`dev`&&l.dispatch(n.generation,t=>{let n=.1,r=pv(t,performance.now(),!0),i=_u(n,XA(Pe.current),{isActivePlay:!0,observeFoundryBuffers:!0,productionPause:r})(t),a=Oc(n)(i);return S6(b(),e.view().liveWindow.observedMs,{fromLastTick:!0})(a)}),o((e,t,n,r)=>{let i=l.view().mode!==`main`,a=.1,o=performance.now(),s=e;for(let e=0;e<t;e+=100){let e=s,t=pv(e,o,!0),r=e[av]?.until<=o?ov(e):e,c=_u(a,XA(n),{isActivePlay:!i,observeFoundryBuffers:!i,productionPause:t})(r),l=i?c:Oc(a)(c);s=i||t||b()?l:iv(e,l,o)}let c=i?null:b(),u=S6(c,r,{fromLastTick:!0})(s),d=c&&s.daily?.runs?.[c],f=c&&u.daily?.runs?.[c];return d&&f&&d.startedAt===f.startedAt&&r-d.lastTickAt<2e3?iv(s,u,o,!1,d.game,f.game,`sprint:${c}:${d.startedAt}`):u}),t=a;return}let s=Lw(a),c=s.playing||s.revision!==r.revision||i>0,u=c?Math.max(0,s.activeMs-r.activeMs)+i:a-t;if(r=s,s.playing){i=u,t=a;return}if(i=0,c&&u<100){t=a;return}let d=u/1e3;if(ae.current&&document.visibilityState===`visible`&&u>6e5&&re(!0),d>2){let e=XA(Pe.current),n=oe.current;if(n){let e=$A(d,n.state,XA(n.buyUnitMode));e&&Re(()=>e.state,e.offlineProgress)}let i=wc(xe.current),o=vu(d,i);if(o>0){let n=b(),s=document.visibilityState===`visible`;_(t=>{let r=yu(d,e)(ZA(a,n)(t));return s?b_(r):r}),d>600&&T({elapsedRealSeconds:d,effectiveSeconds:o,capSeconds:i}),t=Date.now(),r=Lw(t);return}}let f=d>.2&&d<=2?d:.1,p=document.visibilityState===`visible`&&!z;if(d<=2&&oe.current){let e=XA(oe.current.buyUnitMode);Re(_u(f,e,{isActivePlay:!1}))}let m=performance.now(),h=p&&!b()&&!B.current;_(e=>{let t=pv(e,m,p),n=e[av]?.until<=m?ov(e):e,r=_u(f,XA(Pe.current),{isActivePlay:p,observeFoundryBuffers:!0,productionPause:t})(n),i=p?Oc(f)(r):r;return h&&!t?iv(e,i,m):i}),t=Date.now(),r=Lw(t)},c=window.setInterval(s,100),u=()=>{if(y.current=!0,n)return;let e=Date.now();!ae.current&&a===null&&(a={slotId:k8(),at:e},sx(e,a.slotId));let t=S6(null,e);_(e=>t(nv(ov(e))))},d=()=>{if(n)y.current=document.visibilityState!==`visible`,t=Date.now();else if(document.visibilityState===`visible`){if(y.current=!1,!ae.current){let e=k8(),t=cx(e)??(a?.slotId===e?a.at:null);t!==null&&_(bu((Date.now()-t)/1e3))}a=null,s(),_(b_),_(S6(b(),Date.now()))}else u(),_(hu),oe.current?.sandboxId&&!B.current&&Le(oe.current,!0)},f=e=>{e.persisted&&document.visibilityState===`visible`&&d()};return document.addEventListener(`visibilitychange`,d),window.addEventListener(`pagehide`,u),window.addEventListener(`pageshow`,f),()=>{window.clearInterval(c),document.removeEventListener(`visibilitychange`,d),window.removeEventListener(`pagehide`,u),window.removeEventListener(`pageshow`,f)}},[b,Le,z,Re,n,e,o,l,_,!1]),(0,W.useEffect)(()=>{if(n)return;let e=window.setInterval(()=>{let e=Date.now(),t=performance.now(),n=fe.current;fe.current={now:e,mono:t},n&&Math.abs(e-n.now-(t-n.mono))>lj&&(le.current=null,de.current=-1/0,H(!1));let r=le.current,i=!p4||!ar.enabled||r===null?e=>e:Hb(e+r);Re(t=>i(S6(null,e,{fromLastTick:!0})(t)));let a=b();_(n=>{let r=i(S6(a,e,{fromLastTick:!0})(n)),o=a&&n.daily?.runs?.[a],s=a&&r.daily?.runs?.[a];return o&&s&&o.startedAt===s.startedAt&&e-o.lastTickAt<2e3?iv(n,r,t,!1,o.game,s.game,`sprint:${a}:${o.startedAt}`):r}),p4&&ar.enabled&&r===null&&!ue.current&&e-de.current>=cj&&(Vb(xe.current)||oe.current&&Vb(oe.current.state))&&(ue.current=!0,de.current=e,HA().then(e=>{ue.current=!1,e.ok&&(le.current=e.offsetMs,H(!0))}))},1e3);return()=>window.clearInterval(e)},[b,Re,n]);let ze=g.hackathon?.problems,Be=g.hackathon?.level,Ve=g.hackathon?.joinedAt!=null,[He,Ue]=(0,W.useState)(0),We=(0,W.useRef)(0);(0,W.useEffect)(()=>{if(n||!p4||!ar.enabled||!V||!Ve||I||P||le.current===null)return;let e=sb(Date.now()+le.current),t=!1,r=null;return GA({weekId:e,weekPoints:Ob(xe.current,e),level:Be}).then(e=>{t||(Object.values(e??{}).includes(`failed`)?(We.current+=1,We.current<=dj&&(r=window.setTimeout(()=>Ue(e=>e+1),uj))):We.current=0)}),()=>{t=!0,r!==null&&window.clearTimeout(r)}},[P,Ve,Be,ze,V,He,I]),(0,W.useEffect)(()=>{n||I!==ae.current||(I?B.current||(se.current=Date.now(),aj(oe.current.slotId,I,g,Ie()).catch(()=>{})):ix(g,P?void 0:O.activeSlotId))},[De,Me,Ie,P,I,O.activeSlotId,g,n]),(0,W.useEffect)(()=>{if(!I)return;let e=()=>{if(ae.current!==I)return;let e=Date.now();ie.current=e,sj({slotId:oe.current.slotId,sandboxId:I,lastSeenAt:e})},t=document.visibilityState===`hidden`,n=()=>{t||ae.current!==I||B.current||(t=!0,e())},r=()=>{document.visibilityState===`hidden`?n():Date.now()-ie.current>6e5?re(!0):(t=!1,e())},i=window.setInterval(()=>{!t&&document.visibilityState===`visible`&&!B.current&&e()},1e3),a=e=>{e.persisted&&document.visibilityState===`visible`&&r()};return document.addEventListener(`visibilitychange`,r),window.addEventListener(`pagehide`,n),window.addEventListener(`pageshow`,a),()=>{window.clearInterval(i),document.removeEventListener(`visibilitychange`,r),window.removeEventListener(`pagehide`,n),window.removeEventListener(`pageshow`,a)}},[Ie,I]),(0,W.useEffect)(()=>{if(!ge){ve([]);return}let e=()=>{let e=xe.current;ve(t=>{let n=[...t,{t:Date.now(),money:e.resources?.base??0,prestigePoints:e.purge?.points??0}];return n.length>60?n.slice(n.length-60):n})};e();let t=window.setInterval(e,mi);return()=>window.clearInterval(t)},[ge,O.activeSlotId,P,I]);let Ge=(0,W.useCallback)(e=>{if(l&&l.view().generation!==f||!xe.current.intro?.mainGameUnlocked)return;let{rush:t,count:n}=q1(Ce.current,e,Date.now());Ce.current=t,n>(xe.current.achievements?.counters?.maxRapidClicks??0)&&_(Y1(n))},[_,l,f]),Ke=(0,W.useMemo)(()=>{let e=(e,t)=>_(n=>(ke.current&&ku(n)?t:e)(n)),t=(e,t=!1)=>{let n=performance.now(),r=document.visibilityState===`visible`,i=B0();_(a=>{let o=t||Pe.current?Q1(Ou(e,1),e,t?void 0:pu)(a):Q1(ke.current&&ku(a)?Iu(e):Ou(e,YA),e)(a);return r?iv(a,o,n,i):o})};return{recordButtonClick:Ge,openManualLink:()=>_(X1),recordEasterEgg:(e,t=1)=>_(Z1(e,t)),recordTitleDescriptionOpened:()=>_(Z1(`titleDescriptionOpened`)),markGuideSeen:e=>_(P2(e)),recordMissionShown:e=>_(q5(e)),buyTierQuantity:e=>t(e),buySingleTierUnit:e=>t(e,!0),buyTickspeedMultiplier:t=>e(E_(t),Mu(E_(t))),buyAutobuyerIntervalUpgrade:e=>_(R_(e)),buyAutomationIntervalUpgrade:e=>_(G_(e)),buyTierTickspeedIntervalUpgrade:e=>_(Y_(e)),setAutoOverclockEnabled:e=>_(Z_(e)),startComputeCharge:e=>_(bh(e)),setComputeAutoChargeEnabled:e=>_(X_(e)),buyGlobalTickspeedMultiplier:()=>e(e1,Mu(e1)),buyPlaytimeBonus:()=>_(ec),buyCacheWarm:()=>_(tc),buyAutobuyerJumpStart:()=>_(ic),buyScaleUpHeadStart:()=>e(pc,Mu(pc)),buyFactoryTuning:t=>{let n=sc(t);e(n,Mu(n))},buyPurgeDividend:()=>e(yc,Mu(yc)),buySleepModeCapUpgrade:()=>e(Dc,Mu(Dc)),buyPrestigeSpeedBonus:()=>_(Qs),buyPrestigeDoublePp:()=>e(vl,Mu(vl)),buyComputeFlopsTier:t=>e(Xo(t),Mu(Xo(t))),buyHyperscaler:()=>_(ls),setAutoPurgeSetting:(e,t)=>_(Nl(e,t)),buyEonUpgrade:e=>_(ms(e)),buyAutoHyperscaler:()=>_(gs),setAutoHyperscalerEnabled:e=>_(_s(e)),eraAscend:()=>Ee(`reboot`,W1),enterChallenge:e=>_(g1(e)),exitChallenge:()=>_(_1),purge:()=>Ee(`purge`,U1),dailyStart:(e,t)=>n?S({type:`start`,formatId:e,expectedPeriod:t?.period,automations:t?.automations,viewed:e}):_(d6(e,Date.now(),t)),setTrialViewing:C,setTrialAutoPause:(e,t)=>n?S({type:`autoPause`,formatId:e,enabled:t,viewed:b()}):_(C6(e,t,b(),Date.now())),dailyForfeit:e=>n?S({type:`forfeit`,formatId:e}):_(f6(e)),dailyRestart:(e,t)=>n?S({type:`restart`,formatId:e,expectedPeriod:t}):_(y6(e,Date.now())),dailyPlay:(e,t,r)=>{let i=n?x():Date.now();if(i===null)return!1;let a=performance.now(),o=b()===e&&t===`buyTier`,s=B0();_(c=>{let l=n?IA({type:`play`,formatId:e,actionName:t,arg:r},i)(c):w6(e,t,r,i)(c),u=c.daily?.runs?.[e],d=l.daily?.runs?.[e];return o&&u&&d&&u.startedAt===d.startedAt&&i-u.lastTickAt<2e3?iv(c,l,a,s,u.game,d.game,`sprint:${e}:${u.startedAt}`):l})},dailyRepair:()=>n?S({type:`repair`}):_(I6(Date.now())),hackathonStart:async({practice:e=!1}={})=>{if(n)return{ok:!1,reason:`online_operation_unavailable`};if(!p4)return{ok:!1,reason:`platform_unavailable`};if(!ar.enabled)return{ok:!1,reason:`feature_unavailable`};let t=he();if(!await KA())return{ok:!1,reason:`account_required`};if(he()!==t)return{ok:!1,reason:`save_changed`};let r=await HA();return r.ok?(le.current=r.offsetMs,H(!0),he()===t?(_(t=>{let n=Date.now()+r.offsetMs;return Gb(n,{practice:e})(Ub(r.offsetMs,n)(t))}),r):{ok:!1,reason:`save_changed`}):r},hackathonPlay:(e,t)=>{!n&&p4&&ar.enabled&&le.current!==null&&_(Kb(e,t,Date.now()+le.current))},hackathonFinish:()=>{!n&&p4&&ar.enabled&&le.current!==null&&_(qb(Date.now()+le.current))},scaleUp:()=>Ee(`scaleUp`,k1),overclock:()=>Ee(`overclock`,M1),setComputeAutoBoostEnabled:e=>_(g_(e)),setDefaultComputeBoostType:e=>_(v_(e)),consumeXpForLastTierTickspeed:e=>_(V1(e)),setAutoScaleUpEnabled:e=>_(R1(e)),setAutoXpTickspeedEnabled:e=>_(L1(e)),setAutoGlobalTickspeedEnabled:e=>_(z1(e)),setAutoPurgeEnabled:e=>_($_(e)),setAutobuyerEnabled:(e,t)=>_(x_(e,t)),setTierTickspeedAutobuyerEnabled:(e,t)=>_(Q_(e,t)),setComputeFlopsAutobuyerEnabled:(e,t)=>_(xs(e,t)),tapIntroBit:()=>_(hd),saveFoundrySpeed:e=>_(zd(e,Date.now())),savePoolFoundrySpeed:(e,t)=>_(Bd(e,t,Date.now())),tapPoolBuffer:e=>_(sf(e)),combineIntroByte:()=>Ee(`compile`,gd),pickIntroCapacityMilestone:()=>_(Af),queueIntroSpeedUpgrade:()=>_(Cf),unlockNextDiskSize:()=>Ee(`reformat`,yp),clearIntroCapacityUpgradeQueue:()=>_(Nf),convertIntroBitsToKilobytes:()=>_(cp),provisionDisk:()=>_(Vp),installStarterDisk:()=>_(Bp),queueDiskBuild:()=>_(Hp),clearDiskBuildQueue:()=>_(Up),expediteDiskFill:e=>_(cm(e)),doubleDataLakeCapacity:e=>_(Qh(e)),activateComputeBoost:(e,t)=>_(K1(e,t)),stackComputeBoost:e=>_(m_(e)),reclaimComputeBoost:e=>_(u_(e)),forfeitComputeBoost:e=>_(f_(e)),mergeComputeCoresIntoNode:()=>_(ng),mergeComputeNodesIntoCluster:()=>_(rg),mergeComputeClustersIntoNetwork:()=>_(ig),mergeComputeNetworksIntoGrid:()=>_(ag),mergeComputeGridsIntoFabric:()=>_(og),mergeComputeFabricsIntoCloud:()=>_(sg),mergeComputeCloudsIntoDatacenter:()=>_(cg),mergeComputeDatacentersIntoSupercomputer:()=>_(lg),mergeComputeSupercomputersIntoMegacomputer:()=>_(ug),enableAutoMergeCoresIntoNode:()=>_(yg),enableAutoMergeNodesIntoCluster:()=>_(Sg),enableAutoMergeClustersIntoNetwork:()=>_(Tg),enableAutoMergeNetworksIntoGrid:()=>_(Og),enableAutoMergeGridsIntoFabric:()=>_(jg),enableAutoMergeFabricsIntoCloud:()=>_(Pg),enableAutoMergeCloudsIntoDatacenter:()=>_(Lg),enableAutoMergeDatacentersIntoSupercomputer:()=>_(Bg),enableAutoMergeSupercomputersIntoMegacomputer:()=>_(Ug),startComputeCoresMerge:()=>_(bg),startComputeNodesMerge:()=>_(Cg),startComputeClustersMerge:()=>_(Eg),startComputeNetworksMerge:()=>_(kg),startComputeGridsMerge:()=>_(Mg),startComputeFabricsMerge:()=>_(Fg),startComputeCloudsMerge:()=>_(Rg),startComputeDatacentersMerge:()=>_(Vg),startComputeSupercomputersMerge:()=>_(Wg),startDataLakeAutoConvert:e=>_(Fh(e)),flushStoragePool:e=>_(Ph(e)),pinMuseumEntry:e=>ge&&_(b1(e)),unpinMuseumEntry:e=>ge&&_(x1(e))}},[b,Ee,C,_,Ge,ge]),qe=(0,W.useCallback)(()=>{if(m){let e=l.dispatch(f,()=>Os());return e.completion?.then(e=>(e.ok&&l.view().generation===f&&(U(null),T(null),ve([])),e))??e}if(p){let e=l.dispatch(f,()=>Os());return e.ok&&(U(null),T(null),ve([])),e}if(n&&!l.validMain(f))return{ok:!1,reason:`online_busy`};if(n)return c(e=>ql(e)?null:Os());if(!ae.current){let e=ux();if(e?.ok===!1)return e}U(null),me(Os()),T(null),D(null),ve([]),Te()},[Te,n,c,l,p,m,f,U]),Je=(0,W.useCallback)(()=>{Ee(`reformat`,G1)},[Ee]),Ye=(0,W.useCallback)(()=>{_(v1)},[_]),Xe=(0,W.useCallback)(e=>{if(n)return{ok:!1,reason:`online_operation_unavailable`};if(ae.current)return{ok:!1,reason:`sandbox_active`};let t=W8(e);return t.ok&&(t.clearedActive&&(U(null),me(Os()),T(null),D(null),ve([])),Te()),t},[Te]),Ze=(0,W.useCallback)(()=>{if(n)return{ok:!1,reason:`online_operation_unavailable`};if(ae.current)return{ok:!1,reason:`sandbox_active`};let e=G8();return e.ok&&(U(null),me(Os()),T(null),D(null),ve([]),Te()),e},[Te]),Qe=(0,W.useCallback)(()=>T(null),[]),$e=(0,W.useRef)(new WeakSet),[et,tt]=(0,W.useState)(0),nt=(0,W.useRef)(0),rt=(0,W.useCallback)(e=>n||nt.current!==et||!e||e.rewardClaimed||$e.current.has(e)?!1:($e.current.add(e),_(t=>Su(e.elapsedRealSeconds,XA(Pe.current),e.capSeconds)(t)),T(t=>t===e?{...e,effectiveSeconds:e.effectiveSeconds+xu(e.elapsedRealSeconds,e.capSeconds),rewardClaimed:!0}:t),!0),[et]),it=(0,W.useCallback)(()=>{if(n)return;let e=k8();(O8()||$4(e))&&D(null)},[]),at=(0,W.useCallback)(e=>{if(n)return{ok:!1,reason:`online_operation_unavailable`};if(ae.current||B.current)return{ok:!1,reason:`sandbox_active`};ix(xe.current);let t=P8(e);if(!t.ok)return t;if(t.already)return Te(),t;oe.current&&Le(oe.current,!0),oe.current=null;let r=q8(),i=ax()??Os(),a=lx(),o=$A(a?(Date.now()-a)/1e3:0,i,XA(Pe.current));return U(i),me(b_(o?.state??QA(i))),T(o?.offlineProgress??null),D(r),ve([]),Te(),t},[Le,Te]),ot=(0,W.useCallback)(()=>{if(n)return p?l.leave(f):l.enterDev(f)},[Le,Te,l,p,f]),st=(0,W.useCallback)(()=>{if(n){if(!p)return;let e=l.dispatch(f,()=>Os());return e.ok&&(U(null),T(null),ve([])),e}O8()&&(dx(),U(null),me(Os()),T(null),D(null),ve([]))},[l,p,f,_,U]),ct=(0,W.useCallback)(e=>{if(n){if(!p||!l.validExperiment(f))return{ok:!1,reason:`dev_mode_inactive`};let t=px(e,l.view().state);if(!t.ok)return t;let n=_x(JSON.stringify(t.state),{devBuild:!0});if(!n.ok)return n;let r=l.dispatch(f,n.state);return r.ok&&(U(r.state),T(null)),r}let t=mx(e,xe.current);return t.ok&&(U(t.state),me(t.state),T(null),D(null)),t},[l,p,f,U,_]),lt=(0,W.useCallback)(e=>{(n?!p:!O8())||_(t=>uf(e(t)))},[_,p]),ut=(0,W.useCallback)(e=>{if((n?!p:!O8())||ae.current||!(e>0)||p&&!l.validExperiment(f))return{ok:!1};let t=p?l.view().state:xe.current,r=$A(e,t,XA(Pe.current));if(!r)return{ok:!1};if(n){if(!l.dispatch(f,r.state).ok)return{ok:!1}}else xe.current=r.state,_(r.state);return r.offlineProgress&&T(r.offlineProgress),{ok:!0,effectiveSeconds:vu(e,wc(t))}},[l,p,f,_]),dt=()=>!n&&!O8()&&!ae.current&&!B.current,ft=()=>dt()?hx(xe.current):null,pt=()=>{if(n||ae.current||B.current)return null;let e=hx(xe.current),t=he(),r=!O8()&&!B.current;return{json:e,complete:()=>{r&&!O8()&&he()===t&&_(Z1(`manualBackupMade`))}}},mt=(e,t,n)=>{if(!dt()||he()!==t)return{ok:!1,reason:`save_changed`};let r=n(e);return r.ok&&(xe.current=r.state,U(r.state),me(r.state),T(null),D(null)),r},ht=(e,t=he())=>mt(e,t,vx),gt=()=>{if(!dt())return null;let e=he();return()=>he()===e?ft():null},_t=()=>{if(!dt())return null;let e=he();return t=>ht(t,e)},vt=()=>{if(!dt())return null;let e=k8(),t=he();return(n,r=!1)=>mt(n,t,t=>bx(t,e,null,r?hx(xe.current):null))},yt=(0,W.useCallback)(async e=>{if(n){if(!m||!l.validExperiment(f)||!await l.revalidateSandbox(f))return{ok:!1,reason:`purchase_required`};let t=_x(e,{devBuild:!1});if(!t.ok)return t;let n=l.dispatch(f,QA(t.state)),r=n.completion?await n.completion:n;return r.ok&&l.view().generation===f&&(U(r.state),T(null),ve([])),r}let t=ae.current,r=oe.current?.slotId;if(!t||r==null||B.current||O8())return{ok:!1,reason:`sandbox_inactive`};B.current=!0;try{if(!A8(D8()))return{ok:!1,reason:`purchase_required`};let n=_x(e);if(!n.ok)return n;let i=QA(n.state);await aj(r,t,i,Ie(),`restore`);let a=Date.now();return se.current=a,ie.current=a,sj({slotId:r,sandboxId:t,lastSeenAt:a}),nt.current+=1,tt(nt.current),xe.current=i,Ce.current=J1(),U(i),me(i),T(null),D(null),ve([]),{ok:!0}}catch{return{ok:!1,reason:`storage_error`}}finally{B.current=!1}},[Ie,U,l,m,f]),bt=(0,W.useCallback)((e,t)=>{if(n)return{ok:!1,reason:`online_operation_unavailable`};if(ae.current)return{ok:!1,reason:`sandbox_active`};let r=F8(e,t);return r.ok&&Te(),r},[Te]),xt=(0,W.useCallback)(e=>{if(n)return{ok:!1,reason:`online_operation_unavailable`};if(ae.current)return{ok:!1,reason:`sandbox_active`};let t=I8(e);return t.ok&&Te(),t},[Te]),St=(0,W.useCallback)(()=>{if(n)return{ok:!1,reason:`online_operation_unavailable`};let e=R8();return e.ok&&ee(!0),e},[]),Ct=(0,W.useCallback)(()=>l?.inspectSandbox(f),[l,f]),wt=(0,W.useCallback)(async(e,t=null)=>({ok:!1,reason:`unavailable`}),[Ie,w,U,O.activeSlotId,!1,l,f,e]);return(0,W.useEffect)(()=>{},[P,Le,z,ce,O.activeSlotId,n]),(0,W.useRef)(!1),(0,W.useEffect)(()=>{},[wt,R]),(0,W.useEffect)(()=>{ne&&(re(!1),wt(`exit`).then(e=>{if(!e.ok)return wt(`exit_without_saving`)}))},[wt,ne]),{onlineAuthoritative:n,onlineSandboxAvailable:!1,sandboxSaveError:u?.sandboxError,inspectOnlineSandbox:Ct,onlineTimeMs:n?t?.confirmed?.serverObservedMs:void 0,actions:Ke,applyCloudSave:ht,applyDevStateJson:ct,buyMaxMode:De,buyUnitMode:Me,changeSandbox:wt,claimOfflineAdReward:rt,clearSlot:Xe,devModeActive:P,dismissIncompatibleSaveNotice:it,dismissOfflineProgress:Qe,eraseAllSaveProgress:Ze,exportSaveJson:ft,incompatibleSaveReason:E,offlineProgress:w,achievementBaseline:ye,opsSamples:_e,prepareCloudRestore:_t,prepareCloudUpload:gt,prepareICloudRestore:vt,prepareManualBackup:pt,purchaseSupporterDummy:St,redeemUnlockCode:xt,renameSaveSlot:bt,resetByteFoundry:Je,restartPurge:Ye,resetDevState:st,resetGame:qe,restoringSandbox:z,restoreSandboxBackup:yt,sandboxActive:ce,saveSlots:A,savesMeta:O,supporterUnlocked:ge,setBuyMaxMode:je,setBuyUnitMode:Fe,setDevState:lt,skipDevTime:ut,state:g,tierBalanceFeedback:g[tv]?.cue,switchSaveSlot:at,toggleDevMode:ot}},pj=()=>window.matchMedia?.(JC)?.matches===!0,mj=e=>{let t=window.matchMedia?.(JC);return t?.addEventListener?.(`change`,e),()=>t?.removeEventListener?.(`change`,e)},hj=e=>{let[t,n]=(0,W.useState)(!1);return(0,W.useLayoutEffect)(()=>{if(!e)return;let t=document.createElement(`div`);Object.assign(t.style,{position:`fixed`,visibility:`hidden`,pointerEvents:`none`,height:`0`,width:`max(0px, calc(env(viewport-segment-left 1 0, 0px) - env(viewport-segment-right 0 0, 0px)))`}),t.setAttribute(`aria-hidden`,`true`),document.body.append(t);let r=()=>n(t.getBoundingClientRect().width>0),i=typeof ResizeObserver==`function`?new ResizeObserver(r):null;return i?.observe(t),window.addEventListener(`resize`,r),r(),()=>{i?.disconnect(),window.removeEventListener(`resize`,r),t.remove()}},[e]),e&&t},gj=`tens_chunk_reload`,_j=(e,t=()=>window.location.reload(),n=Date.now)=>e().then(e=>{try{sessionStorage.removeItem(gj)}catch{}return e},e=>{try{let e=n(),r=Number(sessionStorage.getItem(gj)),i=e-r;if(!(r>0&&i>=0&&i<6e4))return sessionStorage.setItem(gj,String(e)),t(),new Promise(()=>{})}catch{}throw e}),vj=e=>(0,W.lazy)(()=>_j(e)),yj=vj(()=>U2(()=>import(`./AchievementsPage-DB-Lb-Sz.js`),__vite__mapDeps([2,1]))),bj=vj(()=>U2(()=>import(`./ChallengesPage-CltAw90_.js`).then(e=>e.t),__vite__mapDeps([3,1,4]))),xj=vj(()=>U2(()=>import(`./PerksPage-Heuupx3H.js`),__vite__mapDeps([5,1,6,4]))),Sj=vj(()=>U2(()=>import(`./ComputeFlopsPage-Ca_G22Ub.js`),[])),Cj=vj(()=>U2(()=>import(`./HyperscalePage-Bio-UdIQ.js`),__vite__mapDeps([7,1,5,6,4]))),wj=vj(()=>U2(()=>import(`./ArenaPage-032fAyaH.js`),__vite__mapDeps([8,1,3,4,6]))),Tj=vj(()=>U2(()=>import(`./MinutePage-D4qF0pt4.js`),__vite__mapDeps([9,1,3,4]))),Ej=vj(()=>U2(()=>import(`./InfoPage-GeqG6YZg.js`),__vite__mapDeps([10,1]))),Dj=vj(()=>U2(()=>import(`./MilestonesPage-C_EK7865.js`),[])),Oj=vj(()=>U2(()=>import(`./SettingsPage--aZKM8B5.js`),__vite__mapDeps([11,1,6]))),kj=vj(()=>U2(()=>import(`./StatsPage-DSCD10NE.js`),__vite__mapDeps([12,1]))),Aj=e=>e,jj=[],Mj=()=>w9(Ox());Q9();var Nj=([e,t])=>{let n=new Date().getHours();return e<=t?n>=e&&n<t:n>=e||n<t},Pj=()=>rr.enabled?`achievements`:`milestones`,Fj=new Set([`info`,`boosters`,`compute`,`milestones`,`achievements`,`darkweb`,`stats`,`settings`,`dev`]),Ij=1100,Lj=K.main`
  box-sizing: border-box;
  display: grid;
  align-content: center;
  justify-items: center;
  min-block-size: 100dvh;
  padding: max(1rem, env(safe-area-inset-top)) max(1rem, env(safe-area-inset-right))
    max(1rem, env(safe-area-inset-bottom)) max(1rem, env(safe-area-inset-left));
`,Rj=K.div`
  width: min(calc(100% - 2rem), 34rem);
  margin: 0 auto;
  padding-block: calc(1.25rem + env(safe-area-inset-top));
  color: ${e=>e.theme.color.textMuted};
  text-align: center;
`,zj=K.div`
  width: min(100%, 24rem);
  position: relative;
`,Bj=K.div`
  color: ${e=>e.theme.color.text};
  font-family: ${e=>e.theme.font.display};
  font-size: ${e=>e.theme.type.scale.xl.size};
  font-weight: 700;
  position: absolute;
  inset-inline: 0;
  inset-block-end: calc(100% + 1rem);
  text-align: center;

  small {
    display: block;
    margin-top: 0.25rem;
    color: ${e=>e.theme.color.textMuted};
    font-size: ${e=>e.theme.type.scale.sm.size};
    font-weight: 500;
  }

  @media (prefers-reduced-motion: no-preference) {
    &:not(:empty) { animation: first-ping-signal 220ms ease-out both; }
    @keyframes first-ping-signal {
      from { opacity: 0; transform: translateY(0.3rem); }
      to { opacity: 1; transform: translateY(0); }
    }
  }
`,Vj=K.aside`
  align-items: center;
  background: ${e=>e.theme.color.surfaceRaised};
  border-bottom: 1px solid ${e=>e.theme.color.border};
  color: ${e=>e.theme.color.text};
  display: flex;
  flex-wrap: wrap;
  gap: 0.5rem;
  justify-content: center;
  padding: calc(0.3rem + env(safe-area-inset-top)) 0.75rem 0.3rem;
  position: sticky;
  top: 0;
  z-index: 30;
`;function Hj({onlineSession:e=null,onlineView:t=null,onlineAccount:n=null}={}){let r=fj({onlineSession:e,onlineView:t}),i=Gx(r),[a,o]=(0,W.useState)(!1),s=U0(r.tierBalanceFeedback),{intro:c,guides:l,achievements:u}=r.state,d=jw(!!(c.byteCreated||c.mainGameUnlocked)),f=!r.devModeActive&&!r.sandboxActive&&!r.incompatibleSaveReason&&!c.byteCreated&&!c.mainGameUnlocked&&!(c.bits>0)&&!(u?.counters?.pings>0)&&!Object.values(u?.earned??{}).some(Boolean)&&b2(l)&&!(r.state.purge?.count>0)&&!(r.state.era?.count>0),p=f&&!A2(r.state,`openingPrelude`),m=(0,W.useRef)(!1),h=(0,W.useRef)(null),g=(0,W.useRef)(!1),_=(0,W.useCallback)(e=>{e&&g.current&&(g.current=!1,document.activeElement===document.body&&e.focus())},[]);(0,W.useLayoutEffect)(()=>{!p&&f&&m.current&&(m.current=!1,h.current?.focus())},[f,p]);let v=()=>{m.current=!0,r.actions.markGuideSeen(S2)},[y,b]=(0,W.useState)(!1),x=(0,W.useRef)(!1),S=(0,W.useRef)(!1),C=f||y,w=()=>{f&&!x.current&&(x.current=!0,g.current=document.activeElement===h.current,r.onlineAuthoritative?(S.current=!0,r.actions.tapIntroBit()||(S.current=!1,x.current=!1)):(b(!0),r.actions.tapIntroBit()))};(0,W.useLayoutEffect)(()=>{r.onlineAuthoritative&&S.current&&t?.status===`ready`&&(S.current=!1,c.bits>0&&!f?b(!0):x.current=!1)},[r.onlineAuthoritative,t?.status,c.bits,f]),(0,W.useEffect)(()=>{if(!y)return;let e=setTimeout(()=>b(!1),Ij);return()=>clearTimeout(e)},[y]),(0,W.useEffect)(()=>{f&&!y&&!S.current&&(x.current=!1)},[f,y]);let[T,E]=(0,W.useState)(r5),D=(e,t)=>{E(n=>({...n,[e]:t})),i5(e,t)},[O,k]=(0,W.useState)($x),[A,j]=(0,W.useState)(Ox),[M,N]=(0,W.useState)(Mj),[P,F]=(0,W.useState)(jx),[ee,I]=(0,W.useState)(null),L=Kx(),R=Xx({saved:P,preview:ee,entitlements:L}),[z,te]=(0,W.useState)(`game`),[ne]=(0,W.useState)(()=>YC()),[re,ie]=(0,W.useState)(ew),ae=QS(),B=(0,W.useSyncExternalStore)(mj,pj,()=>!1),oe=hj(B&&!ne),se=ne||p0.getPlatform()===`ios`,[ce,le]=(0,W.useState)(null),V=S9(),H=V.layoutClass!==`compact`,ue=V.width>=X2.expanded,de=ne?re:`left`,fe=nw(ue,ne),pe=e=>{tw(e),ie(e)},[me,he]=(0,W.useState)(!1),[ge,_e]=(0,W.useState)(!1),ve=(0,W.useRef)(!1);(0,W.useEffect)(()=>{ve.current&&!r.sandboxActive&&(te(`game`),_e(!1)),ve.current=r.sandboxActive},[r.sandboxActive]);let ye=(0,W.useRef)(null),[be,U]=(0,W.useState)(null),[xe,Se]=(0,W.useState)(0),Ce=cC(),we=r.state.intro.mainGameUnlocked,Te=!!(we&&Ce),Ee=!Fj.has(z)&&(!we||z===`foundry`),De=u9(z),Oe=$h(r.state),ke=Uo(r.state),Ae=we,je=we&&ju(r.state),Me=(r.state.purge?.count??0)>=1||(r.state.era?.count??0)>=1||ku(r.state)&&Yr.some(e=>r.state.intro?.[e.autoFlagField]),Ne=we&&!wo(r.state)&&Qc(r.state,{kind:`rebootReached`}),Pe=we&&Au(r.state),Fe=we&&Yc(r.state),Ie=f4===`ios`&&!r.devModeActive,Le=new Set([!Oe&&`boosters`,!ke&&`compute`,!Ne&&`hyperscale`,!Ae&&`game`,!je&&`perks`,!Pe&&`challenges`,!Fe&&`arena`,`minute`,`dev`,!rr.enabled&&`achievements`,`darkweb`]),Re=new Set(Object.keys(GC).filter(e=>!Le.has(e))),ze=Ee?`foundry`:Re.has(z)?z:we?`game`:`foundry`,Be=ZC(ze,ne),Ve=H?null:ES(Re),He=Ve?TS(ze,Ve)?.id:void 0,Ue=Ve?.find(e=>e.id===He),We=(0,W.useRef)({});(0,W.useLayoutEffect)(()=>{He&&(We.current[He]=ze)},[He,ze]);let Ge=u9(ze)?`progress`:ze,{recordEasterEgg:Ke}=r.actions,qe=(0,W.useCallback)(e=>{e5(e)&&(k(e),e===5&&Ke(`selfDestructMessage`))},[Ke]),Je=(0,W.useRef)(0),Ye=(0,W.useRef)(0),Xe=(0,W.useRef)(new Set),Ze=`${r.achievementBaseline.epoch}:${r.sandboxActive}`;(0,W.useEffect)(()=>{Je.current=0,Ye.current=0,Xe.current=new Set},[Ze]);let Qe=[`foundry`,Oe&&`boosters`,ke&&`compute`,Ne&&`hyperscale`,Ae&&`game`,je&&`perks`,Pe&&`challenges`,Fe&&`arena`,`progress`,`stats`,`info`,`settings`].filter(Boolean),$e=e=>{Xe.current.add(u9(e)?`progress`:e),!Xe.current.done&&Qe.every(e=>Xe.current.has(e))&&(Xe.current.done=!0,Ke(`webCrawler`))};(0,W.useEffect)(()=>{$e(Ge)},[Ge,Ze,Qe.length]),(0,W.useEffect)(()=>{if(C||typeof navigator<`u`&&navigator.webdriver)return;let e=()=>{Nj(Mr)&&document.visibilityState!==`hidden`&&Ke(`nightOwl`)};e();let t=setInterval(e,6e4);return()=>clearInterval(t)},[Ke,C]);let et=H&&!ne&&B&&V.width>=784?qC(ze,{available:Re,gated:!we,challengeActive:!!wo(r.state)}):null,tt=oe&&(!et||p||C),nt=!r.restoringSandbox&&(ze===`darkweb`||et===`darkweb`),rt=(0,W.useRef)(new Set);(0,W.useLayoutEffect)(()=>{rt.current.clear()},[nt,Ze]);let it=e=>{nt&&al(r.state,e)&&(al(r.state,`pandorasBox`)||Ke(`firstDarkWebLeakOpened`),al(r.state,`tearOne`)||rt.current.size>=3||rt.current.has(e)||(rt.current.add(e),rt.current.size===3&&Ke(`darkWebLeaksRead`,3)))},[at,ot]=(0,W.useState)(null),st=e=>{r.actions.openManualLink(),pt(`info`),ot({section:`achievements section`,anchor:`manual-${e}`,nonce:Date.now()})},[ct,lt]=(0,W.useState)(null),[ut,dt]=(0,W.useState)(null),ft=(0,W.useRef)(0),pt=(e,{boostTierIndex:t,sprintFormat:n}={})=>{ot(null);let r=e===`storage`?`foundry`:e;Re.has(r)&&(dt(r===`arena`&&n?{format:n,epoch:Ze}:null),lt(r===`boosters`&&t!=null?{tierIndex:t,nonce:++ft.current}:null),$e(r),r===`foundry`&&Se(e=>e+1),te(r))},mt=e=>{if(Ve){if(Me&&e===`perks`&&ze===`perks`&&ye.current){ye.current.cycleTab();return}let t=Ve.find(t=>t.id===e);t&&pt(DS(t,ze,We.current[t.id]))}else if(e===`progress`){let e=l9(!1).map(e=>e.id).filter(e=>Re.has(e));pt(De&&e.includes(z)?e[(e.indexOf(z)+1)%e.length]:Pj())}else e===Ge&&ye.current?ye.current.cycleTab():pt(e)},ht=async(e=!1)=>{if(e&&!window.confirm(`Exit Sandbox and lose any unsaved progress?`))return;he(!0);let t=await r.changeSandbox(e?`exit_without_saving`:`exit`);he(!1),_e(!t.ok)},gt=async()=>{if(ql(r.state))return;let e=r.onlineAuthoritative&&!r.devModeActive&&!r.sandboxActive?`Erase the current online game on all devices and start over from the Byte Foundry?

Other game slots and account-level attempts are kept. This cannot be undone.`:r.devModeActive&&r.onlineAuthoritative?`Reset only the detached Dev experiment? Your online game is kept.`:B8(r.sandboxActive);if(!window.confirm(e))return;let t=r.onlineAuthoritative?await r.resetGame():r.resetGame();t?.ok===!1?window.alert(r.onlineAuthoritative?t.pending?`The reset is awaiting online verification. Reconnect before repeating it.`:`The online save is busy or unavailable. No reset was requested.`:`Could not disconnect local sync before resetting. Your progress has not been reset.`):te(`game`)},{requestReset:_t,dialog:vt}=xS([ze,r.savesMeta?.activeSlotId,r.sandboxActive,r.devModeActive,r.state.era?.count,r.state.purge.count,r.state.scaleUpCount,r.state.overclockLastClaimCompletedLevels,wo(r.state)?.id,ql(r.state)].join(`:`)),yt=()=>{ql(r.state)||_t({key:`restart`,title:`Restart current Purge?`,confirmLabel:`Restart Purge`,gain:[`Fresh Factory run`,`No PP`],lose:[`Factory balance`,`Tier levels`,`Accelerate`,`Scale Up`,`Overclock`,`Active Power Boosts`],note:`A running Challenge restarts.`,keep:[`Foundry`,`Existing PP`,`Purge count`,`Permanent upgrades`,`Reboot progress`],run:r.restartPurge})},bt=()=>{ql(r.state)||_t({key:`reformat`,prestige:!0,icon:`💿`,title:`Reformat Byte Foundry?`,confirmLabel:`Reformat`,gain:`Fresh Foundry`,lose:[`Live Foundry balances`,`Disks`,`Pool compactions`,`Lake contents`,`Automated Power units`],keep:[`Factory`,`PP`,`Permanent upgrades`,`Power tiers without Auto-charge`,`Data Stream and disk rebuild milestones`],run:()=>{r.resetByteFoundry(),z===`boosters`&&te(`foundry`)}})},{recordButtonClick:xt}=r.actions;(0,W.useEffect)(()=>{let e=!1,t=t=>{t.repeat&&t.key===`Enter`&&t.target?.closest?.(`button, [role="button"]`)&&(e=!0)},n=t=>{if(e){e=!1;return}let n=t.target?.closest?.(`button, [role="button"]`);n&&xt(n)};return document.addEventListener(`keydown`,t,!0),document.addEventListener(`click`,n,!0),()=>{document.removeEventListener(`keydown`,t,!0),document.removeEventListener(`click`,n,!0)}},[xt]),(0,W.useEffect)(()=>{let e=e=>{let t=e.target?.closest?.(`button`);t?.disabled&&/^buy\b/i.test((t.getAttribute(`aria-label`)??t.textContent??``).trim())&&(Ye.current+=1,Ke(`unaffordableTaps`,Ye.current))},t=()=>Ke(`confirmCancels`);return document.addEventListener(`pointerdown`,e,!0),window.addEventListener(Y9,t),()=>{document.removeEventListener(`pointerdown`,e,!0),window.removeEventListener(Y9,t)}},[Ke]),(0,W.useEffect)(()=>{if(A!==`system`||typeof window.matchMedia!=`function`)return;let e=window.matchMedia(`(prefers-color-scheme: light)`),t=()=>N(w9(`system`));return e.addEventListener(`change`,t),()=>e.removeEventListener(`change`,t)},[A]);let St=(0,W.useCallback)(e=>{Mx(e),F(e),I(null)},[]),Ct=e=>{e!==A&&(Je.current+=1,Ke(`themeSwitches`,Je.current),w9(e)===`light`&&Nj(Nr)&&Ke(`flashbang`)),Nx(e),j(e),N(w9(e))},[wt,Tt]=(0,W.useState)(null),[Et,Dt]=(0,W.useState)(null),Ot=r.devModeActive||r.sandboxActive,kt=ba(Ze,r.achievementBaseline.challengeIds??jj,$1(r.state),!Ot),At=kt.ids.length>0,jt=K4(),Mt={capabilities:{rewardedAds:!Ot&&jt.adsAvailable,store:!Ot&&jt.iapAvailable,cloudSave:!r.onlineAuthoritative&&!Ot&&!1}},Nt=r.achievementBaseline.epoch,Pt=ze,Ft=wt?.epoch===Nt&&wt.page===Pt?wt:null,It=wo(r.state),Lt=!C&&!r.devModeActive&&Pt!==`dev`&&!(It&&Pt===`game`),Rt=new Set([Pt]);et&&Rt.add(et),It&&Rt.delete(`game`);let zt=jc(r.state)>0||r.state.era?.count>0,Bt=Lt?N2(r.state,Mt).filter(e=>(!zt||e.id!==`factory`&&e.id!==`purge`)&&!(r.state.era?.count>0&&e.id===`reboot`)):[],Vt=Bt.find(e=>Rt.has(e.page)||!It&&e.layout===`factoryChain`&&Pt===`foundry`),Ht=Ft?w2[Ft.id]:Vt,Ut=ha(!!Ht,{ignoreAchievementToasts:Ht?.id===`reboot`}),Wt=Et?.epoch===Nt&&Et?.page===Pt,Gt=r.state[av],Kt=!Ut&&!Gt&&!r.incompatibleSaveReason?Ht:null,qt=Wt?w2[Et.id]:Kt,Jt=pw({visible:rr.enabled&&!r.restoringSandbox&&!C&&!qt&&!Gt&&!r.incompatibleSaveReason&&(ze===`game`||et===`game`)&&!(r.state.purge?.count===0&&ql(r.state)),earned:al(r.state,`upsideDownMonitor`),epoch:Ze,onEarn:()=>Ke(`factoryUpsideDown`)});(0,W.useLayoutEffect)(()=>{!Wt&&Kt&&Dt({id:Kt.id,epoch:Nt,page:Pt,preview:!!Ft})},[Wt,Kt,Nt,Pt,Ft]);let Yt=Wt?Et.preview:!!Ft,Xt=()=>{Yt||(r.actions.markGuideSeen(qt.id),qt.layout===`factoryChain`&&ze!==`game`&&pt(`game`)),Dt(null),Tt(null)},Zt=q[0],Qt;if(qt?.layout===`factoryChain`&&!Yt&&!It){let e=r.state,t=Vo(Zt,e.purchaseLevels?.[Zt.id]??1),n=Jl(e)(Zt)&&!ql(e)&&Tu(e,Zt)>=t;Qt={canBuy:n,cost:np(t),onBuy:()=>{n&&(r.actions.buySingleTierUnit(Zt.id),Xt())}}}let $t=(t,a,c=!1)=>{let l=Bt.some(e=>e.presentation===`full`&&e.page===t),u=t===`game`&&!c&&!l&&Jt.control?{label:Jt.flipped?`Restore Factory orientation`:Jt.control===`check`?`Check Factory orientation`:`Flip Factory display`,activate:Jt.toggle}:void 0,d;if(t===`game`&&a&&!c&&!Yt&&qt?.id===`factory`)d=(0,J.jsx)(`div`,{inert:!0,children:$t(`foundry`,!1)});else if(l&&(t===`game`||t===`boosters`))d=(0,J.jsxs)(J.Fragment,{children:[t===`game`&&a&&!c&&(0,J.jsx)(aT,{capRaisable:Tc(r.state),claimOfflineAdReward:r.claimOfflineAdReward,dismissOfflineProgress:r.dismissOfflineProgress,offlineProgress:r.offlineProgress}),(0,J.jsxs)(Rj,{children:[(0,J.jsx)(e9,{title:t===`game`?`Byte Factory`:`Power`}),(0,J.jsx)(`p`,{children:`Intro first, then you can get started.`})]})]});else switch(t){case`foundry`:d=(0,J.jsx)(rk,{showMission:a&&!c,onIntroPingMount:a&&!c?_:void 0,onOpenFactory:()=>pt(`game`),inlinePower:se,iPadLayout:ne,showPower:!1,onOpenPower:Oe&&!c?e=>pt(`boosters`,{boostTierIndex:e}):void 0,focusNonce:c?void 0:xe,game:r,showOfflineProgress:a&&!c,tabletSinglePage:H&&Be&&a&&!c});break;case`info`:d=(0,J.jsx)(Ej,{focus:c?null:at,game:r,tabletSinglePage:H&&Be&&a&&!c});break;case`boosters`:d=(0,J.jsx)(se?XE:KE,{game:r,requestedBoostTierIndex:a&&!c?ct?.tierIndex:void 0},a&&!c?ct?.nonce:void 0);break;case`compute`:d=(0,J.jsx)(Sj,{game:r,tabletSinglePage:H&&Be&&a&&!c});break;case`hyperscale`:d=(0,J.jsx)(Cj,{game:r,rebootIntroPending:l,tabletSinglePage:H&&Be&&a&&!c});break;case`perks`:d=(0,J.jsx)(xj,{onTabChange:void 0,game:r,fullScreens:se,ref:a&&!c?ye:void 0,tabletSinglePage:H&&Be&&a&&!c});break;case`challenges`:d=(0,J.jsx)(bj,{game:r});break;case`arena`:d=(0,J.jsx)(wj,{game:r,initialRunFormat:!c&&a&&ut?.epoch===Ze?ut.format:null,tabletSinglePage:H&&Be&&a&&!c});break;case`minute`:d=(0,J.jsx)(Tj,{game:r,onlineAccount:n,onlineSession:e,allowBots:Ie,eventHaptics:s.supported&&s.events,onRoundChange:a&&!c?o:void 0});break;case`milestones`:d=(0,J.jsx)(Dj,{game:r,onNavigate:c?void 0:pt});break;case`stats`:d=(0,J.jsx)(kj,{game:r});break;case`achievements`:d=(0,J.jsx)(yj,{game:r,onOpenManual:st,tabletSinglePage:H&&Be&&a&&!c},Nt);break;case`darkweb`:d=(0,J.jsx)(yj,{darkWeb:!0,game:r,onOpenManual:st,onOpenLeak:c?void 0:it},`darkweb:${Nt}`);break;case`dev`:d=null;break;case`settings`:d=(0,J.jsx)(Oj,{onlineAccount:n,iCloudSync:i,achievementGestures:T,onAchievementGestureChange:D,achievementNotificationSeconds:O,onAchievementNotificationSecondsChange:qe,game:r,gameHaptics:s,navSide:re,navigationStyle:ae.style,liquidGlassSupported:ae.supported,onNavigationStyleChange:ae.ios?ae.changeStyle:void 0,onNavSideChange:ne?pe:void 0,onReset:gt,onResetByteFoundry:bt,onRestartPurge:yt,onSandboxOpened:()=>te(`game`),onThemePreferenceChange:Ct,themePreference:A,onThemeStyleChange:St,themeStyle:P,themeEntitlements:L,themePreview:ee,onThemePreviewChange:I,tabletSinglePage:H&&Be&&a&&!c});break;default:d=(0,J.jsx)(EA,{game:r,resetPreview:c,hasNotchBalances:Te,onOpenHyperscale:!c&&Ne&&as(r.state)?()=>pt(`hyperscale`):void 0,factoryTitleAction:u,showMission:a&&!c,showOfflineProgress:a&&!c,tabletSinglePage:H&&Be&&a&&!c})}let f=(0,J.jsxs)(W.Suspense,{fallback:null,children:[d,c&&(0,J.jsx)(`span`,{hidden:!0,"data-swipe-preview-ready":!0})]}),p=a?(0,J.jsx)(d9,{group:Ue,titleIconAction:u,help:l?void 0:W5(t,r.state),currentPage:t,onNavigate:pt,wideProgress:H&&u9(t),showDarkWeb:!1,children:f}):f;return(0,J.jsx)(vn,{theme:t===`darkweb`?m9:Aj,children:p})},en=S7(r.state,r.onlineTimeMs);return se&&(en.foundry=v7({...en,lakes:b7(r.state)},[`foundry`,`lakes`])),(0,J.jsxs)(T9,{mode:M,themeStyle:R,children:[(0,J.jsx)(_9,{$darkWeb:ze===`darkweb`,$iPhone:p0.getPlatform()===`ios`&&!ne,$foldSingle:tt,$maskedHinge:oe}),!r.restoringSandbox&&(0,J.jsxs)(J.Fragment,{children:[p?(0,J.jsx)(s2,{guide:w2.openingPrelude,onAcknowledge:v},`opening-prelude`):C?(0,J.jsx)(Lj,{children:(0,J.jsxs)(zj,{children:[(0,J.jsx)(Bj,{role:`status`,children:y?(0,J.jsxs)(J.Fragment,{children:[(0,J.jsx)(`span`,{children:`0 → 1 bit`}),(0,J.jsx)(`small`,{children:`Now fill it.`})]}):null}),(0,J.jsx)(JD,{ref:h,"aria-label":`ping to generate a bit`,"aria-disabled":y,type:`button`,onClick:w,children:`👆 Ping`})]})}):(0,J.jsxs)(J.Fragment,{children:[Te&&(0,J.jsx)(vn,{theme:ze===`darkweb`?m9:Aj,children:(0,J.jsx)(nC,{state:r.state,shoulders:Ce})}),(0,J.jsx)(sw,{rail:H,foldSingle:tt,navClearance:ce,attention:en,railSide:de,railInset:fe,mirrored:ne,primary:ze,swipeViews:Ue?.pages??(H&&u9(ze)&&rr.enabled?l9(!1):void 0),onSwipeView:pt,swipeBlocked:!!(a||qt||Gt||r.incompatibleSaveReason),centerPrimary:ze===`foundry`&&!we,secondary:a?null:et,renderPage:$t,factoryFlipped:Jt.flipped,banner:r.sandboxActive&&(0,J.jsxs)(Vj,{"aria-label":`Sandbox mode`,children:[(0,J.jsx)(`strong`,{children:`Sandbox`}),(0,J.jsx)(aa,{disabled:me,onClick:()=>ht(),type:`button`,variant:`primary`,children:(0,J.jsx)(la,{children:`Exit Sandbox`})}),(ge||r.sandboxSaveError)&&(0,J.jsxs)(J.Fragment,{children:[(0,J.jsx)(`span`,{role:`status`,children:`Could not keep your latest Sandbox progress.`}),(0,J.jsx)(aa,{disabled:me,onClick:()=>ht(!0),type:`button`,variant:`ghost`,children:(0,J.jsx)(la,{children:`Exit and discard latest progress…`})})]})]}),utilityNavigation:!H&&!a&&(0,J.jsx)(vn,{theme:ze===`darkweb`?m9:Aj,children:(0,J.jsx)(BS,{currentPage:ze,onNavigate:pt,showDev:!1})}),navigation:!a&&(0,J.jsx)(vn,{theme:ze===`darkweb`?m9:Aj,children:(0,J.jsx)(KS,{onClearanceChange:le,attention:en,accessory:null,onAccessoryNavigate:e=>{e===void 0&&pt(null.page,null)},currentPage:He??Ge,darkWeb:ze===`darkweb`,groups:Ve,onNavigate:mt,onUtilityNavigate:pt,rail:H,navigationStyle:ae.style,railSide:de,railLabels:ue,showBoosters:Oe,showComputeFlops:ke,showHyperscale:Ne,showDev:!1,showPerks:je,cycleFirmware:Me,showChallenges:Pe,showArena:Fe,showMinute:!1,showTiers:Ae,themeMode:M})})},r.sandboxActive?`sandbox`:`player`),qt&&(0,J.jsx)(s2,{guide:x2(r.state,qt),factoryPurchase:Qt,onAcknowledge:Xt},`${Nt}:${qt.id}`),(0,J.jsx)(ev,{event:Gt,haptics:s.supported&&s.events}),(0,J.jsx)(Sa,{ids:kt.ids,eligible:!qt&&!Gt&&!It&&!r.offlineProgress&&!r.incompatibleSaveReason&&Pe,onDismiss:kt.dismiss,onOpen:()=>{kt.dismiss(),pt(`challenges`)},bottomClearance:H?`env(safe-area-inset-bottom)`:ce,reserveMeter:ze===`game`||et===`game`}),(0,J.jsx)(kw,{bottomClearance:H?`env(safe-area-inset-bottom)`:ce,rail:H,rightInset:ne?fe:void 0,reserveMeter:ze===`game`||et===`game`,eligible:!At&&!Ot&&!Ht&&!qt&&!Gt&&!It&&d&&(c.byteCreated||we)&&!r.incompatibleSaveReason&&(ze===`foundry`||ze===`game`)}),(0,J.jsx)(zT,{hasPlayed:!!(r.state.intro?.byteCreated||we),isolated:Ot,eligible:!At&&!Ht&&!qt&&!Gt&&!It&&!r.incompatibleSaveReason&&!r.offlineProgress}),r.incompatibleSaveReason?(0,J.jsx)(uT,{onDismiss:r.dismissIncompatibleSaveNotice}):null]}),!1,vt,(0,J.jsx)(C5,{paused:p||!!qt,gestures:T,baseline:r.achievementBaseline,state:r.state,durationSeconds:O})]})]})}var Uj=36e5,Wj=`tens:minute:attempt-bank:v1`,Gj=/^match-v[1-9]\d*-[0-9a-f]{32}$/,Kj=64,qj=(e,t)=>{if(e===null)return{balance:1,accruedAt:t,spent:[]};let n=JSON.parse(e);if(!Number.isInteger(n?.balance)||n.balance<0||n.balance>10||!Number.isSafeInteger(n?.accruedAt)||n.accruedAt<0||!Array.isArray(n?.spent)||n.spent.length>Kj||n.spent.some(e=>typeof e!=`string`||!Gj.test(e)))throw Error(`Invalid attempt bank`);return n},Jj=(e,t)=>{if(t<e.accruedAt||e.balance===10)return e;let n=Math.floor((t-e.accruedAt)/Uj);if(n<=0)return e;let r=Math.min(10,e.balance+n);return{...e,balance:r,accruedAt:r===10?t:e.accruedAt+n*Uj}},Yj=(e,t)=>{if(!Number.isSafeInteger(t)||t<0)throw Error(`Invalid time`);let n=e.getItem(Wj);return{record:Jj(qj(n,t),t),raw:n}},Xj=(e,t,n)=>{let r=JSON.stringify(n);t!==r&&e.setItem(Wj,r)},Zj=(e,t)=>{try{let{record:n,raw:r}=Yj(e,t);return Xj(e,r,n),{balance:n.balance,nextAt:n.balance>=10?null:n.accruedAt+Uj}}catch{return null}},Qj=(e,t,n)=>{if(typeof t!=`string`||!Gj.test(t))return!1;try{let{record:r,raw:i}=Yj(e,n);return r.spent.includes(t)?!0:r.balance?(Xj(e,i,{...r,balance:r.balance-1,accruedAt:r.balance===10?Math.max(n,r.accruedAt):r.accruedAt,spent:[...r.spent,t].slice(-64)}),!0):!1}catch{return!1}},$j=[`0`,`1`,`2`],eM=e=>$j.map(t=>({id:t,name:e?.[t]??`Game ${Number(t)+1}`,unlocked:t===`0`})),tM=e=>typeof e==`string`&&e.trim()===e&&e.length>0&&new TextEncoder().encode(e).length<=128&&!/[\u0000-\u001f\u007f]/.test(e);K.section`
  display: grid;
  align-content: center;
  justify-items: center;
  gap: 0.75rem;
  min-height: 100dvh;
  padding: 1rem;
  text-align: center;
  color: ${e=>e.theme.color.text};
  h1 { margin: 0; font-size: 1.25rem; }
  /* Programmatic focus announces the heading; interactive controls retain their themed focus rings. */
  h1:focus { outline: none; }
  p { max-width: 30rem; margin: 0; color: ${e=>e.theme.color.textMuted}; }
  ${e=>e.$retained&&`
    position: fixed;
    inset: 0;
    z-index: 1200;
    min-height: 0;
    width: 100%;
    height: 100%;
    max-width: none;
    max-height: none;
    margin: 0;
    border: 0;
    overflow-y: auto;
    align-content: safe center;
    background: ${e.theme.color.page};
    padding: max(1rem, env(safe-area-inset-top)) max(1rem, env(safe-area-inset-right))
      max(1rem, env(safe-area-inset-bottom)) max(1rem, env(safe-area-inset-left));
  `}
`,K.div`
  position: fixed;
  top: max(0.5rem, env(safe-area-inset-top));
  left: 50%;
  transform: translateX(-50%);
  z-index: 1200;
  max-width: calc(100% - 2rem);
  padding: 0.35rem 0.75rem;
  border-radius: 1rem;
  text-align: center;
  background: ${e=>e.theme.color.page};
  color: ${e=>e.theme.color.text};
  pointer-events: none;
`,K.div`
  width: min(100%, 24rem);
  display: grid;
  gap: 0.5rem;
`;var nM=e=>{e&&e instanceof Function&&U2(async()=>{let{onCLS:e,onINP:t,onFCP:n,onLCP:r,onTTFB:i}=await import(`./web-vitals-fK_gmnL2.js`);return{onCLS:e,onINP:t,onFCP:n,onLCP:r,onTTFB:i}},[]).then(({onCLS:t,onINP:n,onFCP:r,onLCP:i,onTTFB:a})=>{t(e),n(e),r(e),i(e),a(e)})},rM=document.getElementById(`root`);if(!rM)throw Error(`Root element not found`);var iM=B4();iM.init(),(0,Ee.createRoot)(rM,iM.rootOptions).render((0,J.jsx)(W.StrictMode,{children:(0,J.jsx)(Hj,{})})),nM();export{W7 as $,Jr as $i,Wf as $n,as as $r,c2 as $t,ak as A,br as Ai,jl as An,Fl as Ar,$3 as At,JS as B,Pi as Bi,Ql as Bn,rs as Br,v4 as Bt,jk as C,sa as Ci,nl as Cn,al as Cr,M6 as Ct,iA as D,Gi as Di,tl as Dn,zl as Dr,k6 as Dt,dA as E,Ui as Ei,el as En,ku as Er,m3 as Et,$C as F,Ri as Fi,N_ as Fn,_u as Fr,O4 as Ft,W9 as G,ci as Gi,$l as Gn,us as Gr,g4 as Gt,dS as H,Qr as Hi,Rl as Hn,ns as Hr,b4 as Ht,HC as I,qn as Ii,Ps as In,hs as Ir,D4 as It,V9 as J,Gr as Ji,kd as Jn,es as Jr,r4 as Jt,z9 as K,ni as Ki,pl as Kn,os as Kr,i4 as Kt,WC as L,Xr as Li,B_ as Ln,Jo as Lr,E4 as Lt,mw as M,dr as Mi,O_ as Mn,gc as Mr,g6 as Mt,gw as N,Ci as Ni,A_ as Nn,Lf as Nr,m6 as Nt,vA as O,rr as Oi,rl as On,$h as Or,r6 as Ot,vw as P,zi as Pi,I_ as Pn,Jl as Pr,K4 as Pt,q7 as Q,Bi as Qi,wc as Qn,fs as Qr,A2 as Qt,bC as R,ji as Ri,V_ as Rn,ps as Rr,w4 as Rt,pA as S,oa as Si,ul as Sn,Qc as Sr,j6 as St,uA as T,qi as Ti,$c as Tn,W_ as Tr,P6 as Tt,aS as U,pr as Ui,Gc as Un,Qo as Ur,_4 as Ut,xS as V,Yr as Vi,bc as Vn,qo as Vr,h4 as Vt,G9 as W,fr as Wi,cl as Wn,ds as Wr,x4 as Wt,h9 as X,Li as Xi,Bs as Xn,ts as Xr,u4 as Xt,f9 as Y,Hi as Yi,Al as Yn,ss as Yr,c4 as Yt,e9 as Z,Si as Zi,jc as Zn,Uo as Zr,w2 as Zt,Pk as _,G as _a,Oa as _i,fc as _n,K_ as _r,u3 as _t,Qj as a,li as aa,To as ai,t0 as an,au as ar,v7 as at,Wk as b,aa as bi,Zf as bn,w_ as br,v6 as bt,EA as c,di as ca,So as ci,r0 as cn,Zl as cr,Yx as ct,_A as d,q as da,ro as di,e1 as dn,cc as dr,_8 as dt,Kr as ea,zo as ei,Dy as en,Ol as er,a9 as et,hA as f,wi as fa,Na as fi,E_ as fn,Cc as fr,V8 as ft,Nk as g,vn as ga,Aa as gi,vc as gn,Fs as gr,_x as gt,qk as h,K as ha,ja as hi,oc as hn,ks as hr,yx as ht,Zj as i,mr as ia,Fo as ii,m0 as in,su as ir,g7 as it,LT as j,Lr as ji,M_ as jn,ql as jr,f3 as jt,Sk as k,Fr as ki,dl as kn,Us as kr,Z3 as kt,Gk as l,fi as la,no as li,n0 as ln,dc as lr,Wx as lt,Yk as m,Mn as ma,Ja as mi,rc as mn,_d as mr,k8 as mt,tM as n,ui as na,jo as ni,W0 as nn,lc as nr,x7 as nt,HA as o,_i as oa,X as oi,e0 as on,ou as or,qx as ot,Jk as p,Ur as pa,Ya as pi,Ou as pn,Ec as pr,H8 as pt,U9 as q,Wr as qi,__ as qn,ys as qr,t4 as qt,Uj as r,Bn as ra,Io as ri,p0 as rn,$s as rr,h7 as rt,FA as s,Pr as sa,yo as si,i0 as sn,Xs as sr,Jx as st,eM as t,nr as ta,wo as ti,Wv as tn,El as tr,F7 as tt,mA as u,pi as ua,to as ui,a0 as un,uc as ur,Lx as ut,Bk as v,_n as va,Da as vi,Os as vn,q_ as vr,o3 as vt,Dk as w,ua as wi,fl as wn,ol as wr,h3 as wt,Kk as x,la as xi,Cu as xn,Od as xr,X3 as xt,Ik as y,r as ya,wa as yi,np as yn,J_ as yr,T6 as yt,_C as z,Mi as zi,H_ as zn,cs as zr,y4 as zt};