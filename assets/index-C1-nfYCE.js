(function(){const n=document.createElement("link").relList;if(n&&n.supports&&n.supports("modulepreload"))return;for(const l of document.querySelectorAll('link[rel="modulepreload"]'))r(l);new MutationObserver(l=>{for(const i of l)if(i.type==="childList")for(const s of i.addedNodes)s.tagName==="LINK"&&s.rel==="modulepreload"&&r(s)}).observe(document,{childList:!0,subtree:!0});function t(l){const i={};return l.integrity&&(i.integrity=l.integrity),l.referrerPolicy&&(i.referrerPolicy=l.referrerPolicy),l.crossOrigin==="use-credentials"?i.credentials="include":l.crossOrigin==="anonymous"?i.credentials="omit":i.credentials="same-origin",i}function r(l){if(l.ep)return;l.ep=!0;const i=t(l);fetch(l.href,i)}})();var Ba={exports:{}},Il={},Va={exports:{}},D={};/**
 * @license React
 * react.production.min.js
 *
 * Copyright (c) Facebook, Inc. and its affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */var Cr=Symbol.for("react.element"),Pd=Symbol.for("react.portal"),Td=Symbol.for("react.fragment"),zd=Symbol.for("react.strict_mode"),Md=Symbol.for("react.profiler"),Ld=Symbol.for("react.provider"),Id=Symbol.for("react.context"),$d=Symbol.for("react.forward_ref"),Rd=Symbol.for("react.suspense"),Od=Symbol.for("react.memo"),Dd=Symbol.for("react.lazy"),jo=Symbol.iterator;function Ad(e){return e===null||typeof e!="object"?null:(e=jo&&e[jo]||e["@@iterator"],typeof e=="function"?e:null)}var Ha={isMounted:function(){return!1},enqueueForceUpdate:function(){},enqueueReplaceState:function(){},enqueueSetState:function(){}},Wa=Object.assign,Qa={};function Mt(e,n,t){this.props=e,this.context=n,this.refs=Qa,this.updater=t||Ha}Mt.prototype.isReactComponent={};Mt.prototype.setState=function(e,n){if(typeof e!="object"&&typeof e!="function"&&e!=null)throw Error("setState(...): takes an object of state variables to update or a function which returns an object of state variables.");this.updater.enqueueSetState(this,e,n,"setState")};Mt.prototype.forceUpdate=function(e){this.updater.enqueueForceUpdate(this,e,"forceUpdate")};function Ka(){}Ka.prototype=Mt.prototype;function ws(e,n,t){this.props=e,this.context=n,this.refs=Qa,this.updater=t||Ha}var ks=ws.prototype=new Ka;ks.constructor=ws;Wa(ks,Mt.prototype);ks.isPureReactComponent=!0;var No=Array.isArray,Ya=Object.prototype.hasOwnProperty,Ss={current:null},Ga={key:!0,ref:!0,__self:!0,__source:!0};function Xa(e,n,t){var r,l={},i=null,s=null;if(n!=null)for(r in n.ref!==void 0&&(s=n.ref),n.key!==void 0&&(i=""+n.key),n)Ya.call(n,r)&&!Ga.hasOwnProperty(r)&&(l[r]=n[r]);var a=arguments.length-2;if(a===1)l.children=t;else if(1<a){for(var u=Array(a),c=0;c<a;c++)u[c]=arguments[c+2];l.children=u}if(e&&e.defaultProps)for(r in a=e.defaultProps,a)l[r]===void 0&&(l[r]=a[r]);return{$$typeof:Cr,type:e,key:i,ref:s,props:l,_owner:Ss.current}}function Fd(e,n){return{$$typeof:Cr,type:e.type,key:n,ref:e.ref,props:e.props,_owner:e._owner}}function js(e){return typeof e=="object"&&e!==null&&e.$$typeof===Cr}function Ud(e){var n={"=":"=0",":":"=2"};return"$"+e.replace(/[=:]/g,function(t){return n[t]})}var Co=/\/+/g;function Zl(e,n){return typeof e=="object"&&e!==null&&e.key!=null?Ud(""+e.key):n.toString(36)}function Jr(e,n,t,r,l){var i=typeof e;(i==="undefined"||i==="boolean")&&(e=null);var s=!1;if(e===null)s=!0;else switch(i){case"string":case"number":s=!0;break;case"object":switch(e.$$typeof){case Cr:case Pd:s=!0}}if(s)return s=e,l=l(s),e=r===""?"."+Zl(s,0):r,No(l)?(t="",e!=null&&(t=e.replace(Co,"$&/")+"/"),Jr(l,n,t,"",function(c){return c})):l!=null&&(js(l)&&(l=Fd(l,t+(!l.key||s&&s.key===l.key?"":(""+l.key).replace(Co,"$&/")+"/")+e)),n.push(l)),1;if(s=0,r=r===""?".":r+":",No(e))for(var a=0;a<e.length;a++){i=e[a];var u=r+Zl(i,a);s+=Jr(i,n,t,u,l)}else if(u=Ad(e),typeof u=="function")for(e=u.call(e),a=0;!(i=e.next()).done;)i=i.value,u=r+Zl(i,a++),s+=Jr(i,n,t,u,l);else if(i==="object")throw n=String(e),Error("Objects are not valid as a React child (found: "+(n==="[object Object]"?"object with keys {"+Object.keys(e).join(", ")+"}":n)+"). If you meant to render a collection of children, use an array instead.");return s}function Mr(e,n,t){if(e==null)return e;var r=[],l=0;return Jr(e,r,"","",function(i){return n.call(t,i,l++)}),r}function Bd(e){if(e._status===-1){var n=e._result;n=n(),n.then(function(t){(e._status===0||e._status===-1)&&(e._status=1,e._result=t)},function(t){(e._status===0||e._status===-1)&&(e._status=2,e._result=t)}),e._status===-1&&(e._status=0,e._result=n)}if(e._status===1)return e._result.default;throw e._result}var Ce={current:null},Zr={transition:null},Vd={ReactCurrentDispatcher:Ce,ReactCurrentBatchConfig:Zr,ReactCurrentOwner:Ss};function Ja(){throw Error("act(...) is not supported in production builds of React.")}D.Children={map:Mr,forEach:function(e,n,t){Mr(e,function(){n.apply(this,arguments)},t)},count:function(e){var n=0;return Mr(e,function(){n++}),n},toArray:function(e){return Mr(e,function(n){return n})||[]},only:function(e){if(!js(e))throw Error("React.Children.only expected to receive a single React element child.");return e}};D.Component=Mt;D.Fragment=Td;D.Profiler=Md;D.PureComponent=ws;D.StrictMode=zd;D.Suspense=Rd;D.__SECRET_INTERNALS_DO_NOT_USE_OR_YOU_WILL_BE_FIRED=Vd;D.act=Ja;D.cloneElement=function(e,n,t){if(e==null)throw Error("React.cloneElement(...): The argument must be a React element, but you passed "+e+".");var r=Wa({},e.props),l=e.key,i=e.ref,s=e._owner;if(n!=null){if(n.ref!==void 0&&(i=n.ref,s=Ss.current),n.key!==void 0&&(l=""+n.key),e.type&&e.type.defaultProps)var a=e.type.defaultProps;for(u in n)Ya.call(n,u)&&!Ga.hasOwnProperty(u)&&(r[u]=n[u]===void 0&&a!==void 0?a[u]:n[u])}var u=arguments.length-2;if(u===1)r.children=t;else if(1<u){a=Array(u);for(var c=0;c<u;c++)a[c]=arguments[c+2];r.children=a}return{$$typeof:Cr,type:e.type,key:l,ref:i,props:r,_owner:s}};D.createContext=function(e){return e={$$typeof:Id,_currentValue:e,_currentValue2:e,_threadCount:0,Provider:null,Consumer:null,_defaultValue:null,_globalName:null},e.Provider={$$typeof:Ld,_context:e},e.Consumer=e};D.createElement=Xa;D.createFactory=function(e){var n=Xa.bind(null,e);return n.type=e,n};D.createRef=function(){return{current:null}};D.forwardRef=function(e){return{$$typeof:$d,render:e}};D.isValidElement=js;D.lazy=function(e){return{$$typeof:Dd,_payload:{_status:-1,_result:e},_init:Bd}};D.memo=function(e,n){return{$$typeof:Od,type:e,compare:n===void 0?null:n}};D.startTransition=function(e){var n=Zr.transition;Zr.transition={};try{e()}finally{Zr.transition=n}};D.unstable_act=Ja;D.useCallback=function(e,n){return Ce.current.useCallback(e,n)};D.useContext=function(e){return Ce.current.useContext(e)};D.useDebugValue=function(){};D.useDeferredValue=function(e){return Ce.current.useDeferredValue(e)};D.useEffect=function(e,n){return Ce.current.useEffect(e,n)};D.useId=function(){return Ce.current.useId()};D.useImperativeHandle=function(e,n,t){return Ce.current.useImperativeHandle(e,n,t)};D.useInsertionEffect=function(e,n){return Ce.current.useInsertionEffect(e,n)};D.useLayoutEffect=function(e,n){return Ce.current.useLayoutEffect(e,n)};D.useMemo=function(e,n){return Ce.current.useMemo(e,n)};D.useReducer=function(e,n,t){return Ce.current.useReducer(e,n,t)};D.useRef=function(e){return Ce.current.useRef(e)};D.useState=function(e){return Ce.current.useState(e)};D.useSyncExternalStore=function(e,n,t){return Ce.current.useSyncExternalStore(e,n,t)};D.useTransition=function(){return Ce.current.useTransition()};D.version="18.3.1";Va.exports=D;var M=Va.exports;/**
 * @license React
 * react-jsx-runtime.production.min.js
 *
 * Copyright (c) Facebook, Inc. and its affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */var Hd=M,Wd=Symbol.for("react.element"),Qd=Symbol.for("react.fragment"),Kd=Object.prototype.hasOwnProperty,Yd=Hd.__SECRET_INTERNALS_DO_NOT_USE_OR_YOU_WILL_BE_FIRED.ReactCurrentOwner,Gd={key:!0,ref:!0,__self:!0,__source:!0};function Za(e,n,t){var r,l={},i=null,s=null;t!==void 0&&(i=""+t),n.key!==void 0&&(i=""+n.key),n.ref!==void 0&&(s=n.ref);for(r in n)Kd.call(n,r)&&!Gd.hasOwnProperty(r)&&(l[r]=n[r]);if(e&&e.defaultProps)for(r in n=e.defaultProps,n)l[r]===void 0&&(l[r]=n[r]);return{$$typeof:Wd,type:e,key:i,ref:s,props:l,_owner:Yd.current}}Il.Fragment=Qd;Il.jsx=Za;Il.jsxs=Za;Ba.exports=Il;var o=Ba.exports,qa={exports:{}},Fe={},ba={exports:{}},eu={};/**
 * @license React
 * scheduler.production.min.js
 *
 * Copyright (c) Facebook, Inc. and its affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */(function(e){function n(E,L){var y=E.length;E.push(L);e:for(;0<y;){var I=y-1>>>1,$=E[I];if(0<l($,L))E[I]=L,E[y]=$,y=I;else break e}}function t(E){return E.length===0?null:E[0]}function r(E){if(E.length===0)return null;var L=E[0],y=E.pop();if(y!==L){E[0]=y;e:for(var I=0,$=E.length,se=$>>>1;I<se;){var J=2*(I+1)-1,de=E[J],oe=J+1,rn=E[oe];if(0>l(de,y))oe<$&&0>l(rn,de)?(E[I]=rn,E[oe]=y,I=oe):(E[I]=de,E[J]=y,I=J);else if(oe<$&&0>l(rn,y))E[I]=rn,E[oe]=y,I=oe;else break e}}return L}function l(E,L){var y=E.sortIndex-L.sortIndex;return y!==0?y:E.id-L.id}if(typeof performance=="object"&&typeof performance.now=="function"){var i=performance;e.unstable_now=function(){return i.now()}}else{var s=Date,a=s.now();e.unstable_now=function(){return s.now()-a}}var u=[],c=[],h=1,v=null,m=3,g=!1,w=!1,j=!1,C=typeof setTimeout=="function"?setTimeout:null,f=typeof clearTimeout=="function"?clearTimeout:null,d=typeof setImmediate<"u"?setImmediate:null;typeof navigator<"u"&&navigator.scheduling!==void 0&&navigator.scheduling.isInputPending!==void 0&&navigator.scheduling.isInputPending.bind(navigator.scheduling);function p(E){for(var L=t(c);L!==null;){if(L.callback===null)r(c);else if(L.startTime<=E)r(c),L.sortIndex=L.expirationTime,n(u,L);else break;L=t(c)}}function S(E){if(j=!1,p(E),!w)if(t(u)!==null)w=!0,A(k);else{var L=t(c);L!==null&&K(S,L.startTime-E)}}function k(E,L){w=!1,j&&(j=!1,f(z),z=-1),g=!0;var y=m;try{for(p(L),v=t(u);v!==null&&(!(v.expirationTime>L)||E&&!X());){var I=v.callback;if(typeof I=="function"){v.callback=null,m=v.priorityLevel;var $=I(v.expirationTime<=L);L=e.unstable_now(),typeof $=="function"?v.callback=$:v===t(u)&&r(u),p(L)}else r(u);v=t(u)}if(v!==null)var se=!0;else{var J=t(c);J!==null&&K(S,J.startTime-L),se=!1}return se}finally{v=null,m=y,g=!1}}var _=!1,P=null,z=-1,B=5,O=-1;function X(){return!(e.unstable_now()-O<B)}function Se(){if(P!==null){var E=e.unstable_now();O=E;var L=!0;try{L=P(!0,E)}finally{L?Be():(_=!1,P=null)}}else _=!1}var Be;if(typeof d=="function")Be=function(){d(Se)};else if(typeof MessageChannel<"u"){var Ve=new MessageChannel,_e=Ve.port2;Ve.port1.onmessage=Se,Be=function(){_e.postMessage(null)}}else Be=function(){C(Se,0)};function A(E){P=E,_||(_=!0,Be())}function K(E,L){z=C(function(){E(e.unstable_now())},L)}e.unstable_IdlePriority=5,e.unstable_ImmediatePriority=1,e.unstable_LowPriority=4,e.unstable_NormalPriority=3,e.unstable_Profiling=null,e.unstable_UserBlockingPriority=2,e.unstable_cancelCallback=function(E){E.callback=null},e.unstable_continueExecution=function(){w||g||(w=!0,A(k))},e.unstable_forceFrameRate=function(E){0>E||125<E?console.error("forceFrameRate takes a positive int between 0 and 125, forcing frame rates higher than 125 fps is not supported"):B=0<E?Math.floor(1e3/E):5},e.unstable_getCurrentPriorityLevel=function(){return m},e.unstable_getFirstCallbackNode=function(){return t(u)},e.unstable_next=function(E){switch(m){case 1:case 2:case 3:var L=3;break;default:L=m}var y=m;m=L;try{return E()}finally{m=y}},e.unstable_pauseExecution=function(){},e.unstable_requestPaint=function(){},e.unstable_runWithPriority=function(E,L){switch(E){case 1:case 2:case 3:case 4:case 5:break;default:E=3}var y=m;m=E;try{return L()}finally{m=y}},e.unstable_scheduleCallback=function(E,L,y){var I=e.unstable_now();switch(typeof y=="object"&&y!==null?(y=y.delay,y=typeof y=="number"&&0<y?I+y:I):y=I,E){case 1:var $=-1;break;case 2:$=250;break;case 5:$=1073741823;break;case 4:$=1e4;break;default:$=5e3}return $=y+$,E={id:h++,callback:L,priorityLevel:E,startTime:y,expirationTime:$,sortIndex:-1},y>I?(E.sortIndex=y,n(c,E),t(u)===null&&E===t(c)&&(j?(f(z),z=-1):j=!0,K(S,y-I))):(E.sortIndex=$,n(u,E),w||g||(w=!0,A(k))),E},e.unstable_shouldYield=X,e.unstable_wrapCallback=function(E){var L=m;return function(){var y=m;m=L;try{return E.apply(this,arguments)}finally{m=y}}}})(eu);ba.exports=eu;var Xd=ba.exports;/**
 * @license React
 * react-dom.production.min.js
 *
 * Copyright (c) Facebook, Inc. and its affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */var Jd=M,De=Xd;function N(e){for(var n="https://reactjs.org/docs/error-decoder.html?invariant="+e,t=1;t<arguments.length;t++)n+="&args[]="+encodeURIComponent(arguments[t]);return"Minified React error #"+e+"; visit "+n+" for the full message or use the non-minified dev environment for full errors and additional helpful warnings."}var nu=new Set,or={};function tt(e,n){Nt(e,n),Nt(e+"Capture",n)}function Nt(e,n){for(or[e]=n,e=0;e<n.length;e++)nu.add(n[e])}var gn=!(typeof window>"u"||typeof window.document>"u"||typeof window.document.createElement>"u"),Ci=Object.prototype.hasOwnProperty,Zd=/^[:A-Z_a-z\u00C0-\u00D6\u00D8-\u00F6\u00F8-\u02FF\u0370-\u037D\u037F-\u1FFF\u200C-\u200D\u2070-\u218F\u2C00-\u2FEF\u3001-\uD7FF\uF900-\uFDCF\uFDF0-\uFFFD][:A-Z_a-z\u00C0-\u00D6\u00D8-\u00F6\u00F8-\u02FF\u0370-\u037D\u037F-\u1FFF\u200C-\u200D\u2070-\u218F\u2C00-\u2FEF\u3001-\uD7FF\uF900-\uFDCF\uFDF0-\uFFFD\-.0-9\u00B7\u0300-\u036F\u203F-\u2040]*$/,Eo={},_o={};function qd(e){return Ci.call(_o,e)?!0:Ci.call(Eo,e)?!1:Zd.test(e)?_o[e]=!0:(Eo[e]=!0,!1)}function bd(e,n,t,r){if(t!==null&&t.type===0)return!1;switch(typeof n){case"function":case"symbol":return!0;case"boolean":return r?!1:t!==null?!t.acceptsBooleans:(e=e.toLowerCase().slice(0,5),e!=="data-"&&e!=="aria-");default:return!1}}function ef(e,n,t,r){if(n===null||typeof n>"u"||bd(e,n,t,r))return!0;if(r)return!1;if(t!==null)switch(t.type){case 3:return!n;case 4:return n===!1;case 5:return isNaN(n);case 6:return isNaN(n)||1>n}return!1}function Ee(e,n,t,r,l,i,s){this.acceptsBooleans=n===2||n===3||n===4,this.attributeName=r,this.attributeNamespace=l,this.mustUseProperty=t,this.propertyName=e,this.type=n,this.sanitizeURL=i,this.removeEmptyString=s}var he={};"children dangerouslySetInnerHTML defaultValue defaultChecked innerHTML suppressContentEditableWarning suppressHydrationWarning style".split(" ").forEach(function(e){he[e]=new Ee(e,0,!1,e,null,!1,!1)});[["acceptCharset","accept-charset"],["className","class"],["htmlFor","for"],["httpEquiv","http-equiv"]].forEach(function(e){var n=e[0];he[n]=new Ee(n,1,!1,e[1],null,!1,!1)});["contentEditable","draggable","spellCheck","value"].forEach(function(e){he[e]=new Ee(e,2,!1,e.toLowerCase(),null,!1,!1)});["autoReverse","externalResourcesRequired","focusable","preserveAlpha"].forEach(function(e){he[e]=new Ee(e,2,!1,e,null,!1,!1)});"allowFullScreen async autoFocus autoPlay controls default defer disabled disablePictureInPicture disableRemotePlayback formNoValidate hidden loop noModule noValidate open playsInline readOnly required reversed scoped seamless itemScope".split(" ").forEach(function(e){he[e]=new Ee(e,3,!1,e.toLowerCase(),null,!1,!1)});["checked","multiple","muted","selected"].forEach(function(e){he[e]=new Ee(e,3,!0,e,null,!1,!1)});["capture","download"].forEach(function(e){he[e]=new Ee(e,4,!1,e,null,!1,!1)});["cols","rows","size","span"].forEach(function(e){he[e]=new Ee(e,6,!1,e,null,!1,!1)});["rowSpan","start"].forEach(function(e){he[e]=new Ee(e,5,!1,e.toLowerCase(),null,!1,!1)});var Ns=/[\-:]([a-z])/g;function Cs(e){return e[1].toUpperCase()}"accent-height alignment-baseline arabic-form baseline-shift cap-height clip-path clip-rule color-interpolation color-interpolation-filters color-profile color-rendering dominant-baseline enable-background fill-opacity fill-rule flood-color flood-opacity font-family font-size font-size-adjust font-stretch font-style font-variant font-weight glyph-name glyph-orientation-horizontal glyph-orientation-vertical horiz-adv-x horiz-origin-x image-rendering letter-spacing lighting-color marker-end marker-mid marker-start overline-position overline-thickness paint-order panose-1 pointer-events rendering-intent shape-rendering stop-color stop-opacity strikethrough-position strikethrough-thickness stroke-dasharray stroke-dashoffset stroke-linecap stroke-linejoin stroke-miterlimit stroke-opacity stroke-width text-anchor text-decoration text-rendering underline-position underline-thickness unicode-bidi unicode-range units-per-em v-alphabetic v-hanging v-ideographic v-mathematical vector-effect vert-adv-y vert-origin-x vert-origin-y word-spacing writing-mode xmlns:xlink x-height".split(" ").forEach(function(e){var n=e.replace(Ns,Cs);he[n]=new Ee(n,1,!1,e,null,!1,!1)});"xlink:actuate xlink:arcrole xlink:role xlink:show xlink:title xlink:type".split(" ").forEach(function(e){var n=e.replace(Ns,Cs);he[n]=new Ee(n,1,!1,e,"http://www.w3.org/1999/xlink",!1,!1)});["xml:base","xml:lang","xml:space"].forEach(function(e){var n=e.replace(Ns,Cs);he[n]=new Ee(n,1,!1,e,"http://www.w3.org/XML/1998/namespace",!1,!1)});["tabIndex","crossOrigin"].forEach(function(e){he[e]=new Ee(e,1,!1,e.toLowerCase(),null,!1,!1)});he.xlinkHref=new Ee("xlinkHref",1,!1,"xlink:href","http://www.w3.org/1999/xlink",!0,!1);["src","href","action","formAction"].forEach(function(e){he[e]=new Ee(e,1,!1,e.toLowerCase(),null,!0,!0)});function Es(e,n,t,r){var l=he.hasOwnProperty(n)?he[n]:null;(l!==null?l.type!==0:r||!(2<n.length)||n[0]!=="o"&&n[0]!=="O"||n[1]!=="n"&&n[1]!=="N")&&(ef(n,t,l,r)&&(t=null),r||l===null?qd(n)&&(t===null?e.removeAttribute(n):e.setAttribute(n,""+t)):l.mustUseProperty?e[l.propertyName]=t===null?l.type===3?!1:"":t:(n=l.attributeName,r=l.attributeNamespace,t===null?e.removeAttribute(n):(l=l.type,t=l===3||l===4&&t===!0?"":""+t,r?e.setAttributeNS(r,n,t):e.setAttribute(n,t))))}var kn=Jd.__SECRET_INTERNALS_DO_NOT_USE_OR_YOU_WILL_BE_FIRED,Lr=Symbol.for("react.element"),st=Symbol.for("react.portal"),ot=Symbol.for("react.fragment"),_s=Symbol.for("react.strict_mode"),Ei=Symbol.for("react.profiler"),tu=Symbol.for("react.provider"),ru=Symbol.for("react.context"),Ps=Symbol.for("react.forward_ref"),_i=Symbol.for("react.suspense"),Pi=Symbol.for("react.suspense_list"),Ts=Symbol.for("react.memo"),jn=Symbol.for("react.lazy"),lu=Symbol.for("react.offscreen"),Po=Symbol.iterator;function Ft(e){return e===null||typeof e!="object"?null:(e=Po&&e[Po]||e["@@iterator"],typeof e=="function"?e:null)}var ee=Object.assign,ql;function Yt(e){if(ql===void 0)try{throw Error()}catch(t){var n=t.stack.trim().match(/\n( *(at )?)/);ql=n&&n[1]||""}return`
`+ql+e}var bl=!1;function ei(e,n){if(!e||bl)return"";bl=!0;var t=Error.prepareStackTrace;Error.prepareStackTrace=void 0;try{if(n)if(n=function(){throw Error()},Object.defineProperty(n.prototype,"props",{set:function(){throw Error()}}),typeof Reflect=="object"&&Reflect.construct){try{Reflect.construct(n,[])}catch(c){var r=c}Reflect.construct(e,[],n)}else{try{n.call()}catch(c){r=c}e.call(n.prototype)}else{try{throw Error()}catch(c){r=c}e()}}catch(c){if(c&&r&&typeof c.stack=="string"){for(var l=c.stack.split(`
`),i=r.stack.split(`
`),s=l.length-1,a=i.length-1;1<=s&&0<=a&&l[s]!==i[a];)a--;for(;1<=s&&0<=a;s--,a--)if(l[s]!==i[a]){if(s!==1||a!==1)do if(s--,a--,0>a||l[s]!==i[a]){var u=`
`+l[s].replace(" at new "," at ");return e.displayName&&u.includes("<anonymous>")&&(u=u.replace("<anonymous>",e.displayName)),u}while(1<=s&&0<=a);break}}}finally{bl=!1,Error.prepareStackTrace=t}return(e=e?e.displayName||e.name:"")?Yt(e):""}function nf(e){switch(e.tag){case 5:return Yt(e.type);case 16:return Yt("Lazy");case 13:return Yt("Suspense");case 19:return Yt("SuspenseList");case 0:case 2:case 15:return e=ei(e.type,!1),e;case 11:return e=ei(e.type.render,!1),e;case 1:return e=ei(e.type,!0),e;default:return""}}function Ti(e){if(e==null)return null;if(typeof e=="function")return e.displayName||e.name||null;if(typeof e=="string")return e;switch(e){case ot:return"Fragment";case st:return"Portal";case Ei:return"Profiler";case _s:return"StrictMode";case _i:return"Suspense";case Pi:return"SuspenseList"}if(typeof e=="object")switch(e.$$typeof){case ru:return(e.displayName||"Context")+".Consumer";case tu:return(e._context.displayName||"Context")+".Provider";case Ps:var n=e.render;return e=e.displayName,e||(e=n.displayName||n.name||"",e=e!==""?"ForwardRef("+e+")":"ForwardRef"),e;case Ts:return n=e.displayName||null,n!==null?n:Ti(e.type)||"Memo";case jn:n=e._payload,e=e._init;try{return Ti(e(n))}catch{}}return null}function tf(e){var n=e.type;switch(e.tag){case 24:return"Cache";case 9:return(n.displayName||"Context")+".Consumer";case 10:return(n._context.displayName||"Context")+".Provider";case 18:return"DehydratedFragment";case 11:return e=n.render,e=e.displayName||e.name||"",n.displayName||(e!==""?"ForwardRef("+e+")":"ForwardRef");case 7:return"Fragment";case 5:return n;case 4:return"Portal";case 3:return"Root";case 6:return"Text";case 16:return Ti(n);case 8:return n===_s?"StrictMode":"Mode";case 22:return"Offscreen";case 12:return"Profiler";case 21:return"Scope";case 13:return"Suspense";case 19:return"SuspenseList";case 25:return"TracingMarker";case 1:case 0:case 17:case 2:case 14:case 15:if(typeof n=="function")return n.displayName||n.name||null;if(typeof n=="string")return n}return null}function An(e){switch(typeof e){case"boolean":case"number":case"string":case"undefined":return e;case"object":return e;default:return""}}function iu(e){var n=e.type;return(e=e.nodeName)&&e.toLowerCase()==="input"&&(n==="checkbox"||n==="radio")}function rf(e){var n=iu(e)?"checked":"value",t=Object.getOwnPropertyDescriptor(e.constructor.prototype,n),r=""+e[n];if(!e.hasOwnProperty(n)&&typeof t<"u"&&typeof t.get=="function"&&typeof t.set=="function"){var l=t.get,i=t.set;return Object.defineProperty(e,n,{configurable:!0,get:function(){return l.call(this)},set:function(s){r=""+s,i.call(this,s)}}),Object.defineProperty(e,n,{enumerable:t.enumerable}),{getValue:function(){return r},setValue:function(s){r=""+s},stopTracking:function(){e._valueTracker=null,delete e[n]}}}}function Ir(e){e._valueTracker||(e._valueTracker=rf(e))}function su(e){if(!e)return!1;var n=e._valueTracker;if(!n)return!0;var t=n.getValue(),r="";return e&&(r=iu(e)?e.checked?"true":"false":e.value),e=r,e!==t?(n.setValue(e),!0):!1}function al(e){if(e=e||(typeof document<"u"?document:void 0),typeof e>"u")return null;try{return e.activeElement||e.body}catch{return e.body}}function zi(e,n){var t=n.checked;return ee({},n,{defaultChecked:void 0,defaultValue:void 0,value:void 0,checked:t??e._wrapperState.initialChecked})}function To(e,n){var t=n.defaultValue==null?"":n.defaultValue,r=n.checked!=null?n.checked:n.defaultChecked;t=An(n.value!=null?n.value:t),e._wrapperState={initialChecked:r,initialValue:t,controlled:n.type==="checkbox"||n.type==="radio"?n.checked!=null:n.value!=null}}function ou(e,n){n=n.checked,n!=null&&Es(e,"checked",n,!1)}function Mi(e,n){ou(e,n);var t=An(n.value),r=n.type;if(t!=null)r==="number"?(t===0&&e.value===""||e.value!=t)&&(e.value=""+t):e.value!==""+t&&(e.value=""+t);else if(r==="submit"||r==="reset"){e.removeAttribute("value");return}n.hasOwnProperty("value")?Li(e,n.type,t):n.hasOwnProperty("defaultValue")&&Li(e,n.type,An(n.defaultValue)),n.checked==null&&n.defaultChecked!=null&&(e.defaultChecked=!!n.defaultChecked)}function zo(e,n,t){if(n.hasOwnProperty("value")||n.hasOwnProperty("defaultValue")){var r=n.type;if(!(r!=="submit"&&r!=="reset"||n.value!==void 0&&n.value!==null))return;n=""+e._wrapperState.initialValue,t||n===e.value||(e.value=n),e.defaultValue=n}t=e.name,t!==""&&(e.name=""),e.defaultChecked=!!e._wrapperState.initialChecked,t!==""&&(e.name=t)}function Li(e,n,t){(n!=="number"||al(e.ownerDocument)!==e)&&(t==null?e.defaultValue=""+e._wrapperState.initialValue:e.defaultValue!==""+t&&(e.defaultValue=""+t))}var Gt=Array.isArray;function yt(e,n,t,r){if(e=e.options,n){n={};for(var l=0;l<t.length;l++)n["$"+t[l]]=!0;for(t=0;t<e.length;t++)l=n.hasOwnProperty("$"+e[t].value),e[t].selected!==l&&(e[t].selected=l),l&&r&&(e[t].defaultSelected=!0)}else{for(t=""+An(t),n=null,l=0;l<e.length;l++){if(e[l].value===t){e[l].selected=!0,r&&(e[l].defaultSelected=!0);return}n!==null||e[l].disabled||(n=e[l])}n!==null&&(n.selected=!0)}}function Ii(e,n){if(n.dangerouslySetInnerHTML!=null)throw Error(N(91));return ee({},n,{value:void 0,defaultValue:void 0,children:""+e._wrapperState.initialValue})}function Mo(e,n){var t=n.value;if(t==null){if(t=n.children,n=n.defaultValue,t!=null){if(n!=null)throw Error(N(92));if(Gt(t)){if(1<t.length)throw Error(N(93));t=t[0]}n=t}n==null&&(n=""),t=n}e._wrapperState={initialValue:An(t)}}function au(e,n){var t=An(n.value),r=An(n.defaultValue);t!=null&&(t=""+t,t!==e.value&&(e.value=t),n.defaultValue==null&&e.defaultValue!==t&&(e.defaultValue=t)),r!=null&&(e.defaultValue=""+r)}function Lo(e){var n=e.textContent;n===e._wrapperState.initialValue&&n!==""&&n!==null&&(e.value=n)}function uu(e){switch(e){case"svg":return"http://www.w3.org/2000/svg";case"math":return"http://www.w3.org/1998/Math/MathML";default:return"http://www.w3.org/1999/xhtml"}}function $i(e,n){return e==null||e==="http://www.w3.org/1999/xhtml"?uu(n):e==="http://www.w3.org/2000/svg"&&n==="foreignObject"?"http://www.w3.org/1999/xhtml":e}var $r,cu=function(e){return typeof MSApp<"u"&&MSApp.execUnsafeLocalFunction?function(n,t,r,l){MSApp.execUnsafeLocalFunction(function(){return e(n,t,r,l)})}:e}(function(e,n){if(e.namespaceURI!=="http://www.w3.org/2000/svg"||"innerHTML"in e)e.innerHTML=n;else{for($r=$r||document.createElement("div"),$r.innerHTML="<svg>"+n.valueOf().toString()+"</svg>",n=$r.firstChild;e.firstChild;)e.removeChild(e.firstChild);for(;n.firstChild;)e.appendChild(n.firstChild)}});function ar(e,n){if(n){var t=e.firstChild;if(t&&t===e.lastChild&&t.nodeType===3){t.nodeValue=n;return}}e.textContent=n}var qt={animationIterationCount:!0,aspectRatio:!0,borderImageOutset:!0,borderImageSlice:!0,borderImageWidth:!0,boxFlex:!0,boxFlexGroup:!0,boxOrdinalGroup:!0,columnCount:!0,columns:!0,flex:!0,flexGrow:!0,flexPositive:!0,flexShrink:!0,flexNegative:!0,flexOrder:!0,gridArea:!0,gridRow:!0,gridRowEnd:!0,gridRowSpan:!0,gridRowStart:!0,gridColumn:!0,gridColumnEnd:!0,gridColumnSpan:!0,gridColumnStart:!0,fontWeight:!0,lineClamp:!0,lineHeight:!0,opacity:!0,order:!0,orphans:!0,tabSize:!0,widows:!0,zIndex:!0,zoom:!0,fillOpacity:!0,floodOpacity:!0,stopOpacity:!0,strokeDasharray:!0,strokeDashoffset:!0,strokeMiterlimit:!0,strokeOpacity:!0,strokeWidth:!0},lf=["Webkit","ms","Moz","O"];Object.keys(qt).forEach(function(e){lf.forEach(function(n){n=n+e.charAt(0).toUpperCase()+e.substring(1),qt[n]=qt[e]})});function du(e,n,t){return n==null||typeof n=="boolean"||n===""?"":t||typeof n!="number"||n===0||qt.hasOwnProperty(e)&&qt[e]?(""+n).trim():n+"px"}function fu(e,n){e=e.style;for(var t in n)if(n.hasOwnProperty(t)){var r=t.indexOf("--")===0,l=du(t,n[t],r);t==="float"&&(t="cssFloat"),r?e.setProperty(t,l):e[t]=l}}var sf=ee({menuitem:!0},{area:!0,base:!0,br:!0,col:!0,embed:!0,hr:!0,img:!0,input:!0,keygen:!0,link:!0,meta:!0,param:!0,source:!0,track:!0,wbr:!0});function Ri(e,n){if(n){if(sf[e]&&(n.children!=null||n.dangerouslySetInnerHTML!=null))throw Error(N(137,e));if(n.dangerouslySetInnerHTML!=null){if(n.children!=null)throw Error(N(60));if(typeof n.dangerouslySetInnerHTML!="object"||!("__html"in n.dangerouslySetInnerHTML))throw Error(N(61))}if(n.style!=null&&typeof n.style!="object")throw Error(N(62))}}function Oi(e,n){if(e.indexOf("-")===-1)return typeof n.is=="string";switch(e){case"annotation-xml":case"color-profile":case"font-face":case"font-face-src":case"font-face-uri":case"font-face-format":case"font-face-name":case"missing-glyph":return!1;default:return!0}}var Di=null;function zs(e){return e=e.target||e.srcElement||window,e.correspondingUseElement&&(e=e.correspondingUseElement),e.nodeType===3?e.parentNode:e}var Ai=null,xt=null,wt=null;function Io(e){if(e=Pr(e)){if(typeof Ai!="function")throw Error(N(280));var n=e.stateNode;n&&(n=Al(n),Ai(e.stateNode,e.type,n))}}function pu(e){xt?wt?wt.push(e):wt=[e]:xt=e}function mu(){if(xt){var e=xt,n=wt;if(wt=xt=null,Io(e),n)for(e=0;e<n.length;e++)Io(n[e])}}function hu(e,n){return e(n)}function vu(){}var ni=!1;function gu(e,n,t){if(ni)return e(n,t);ni=!0;try{return hu(e,n,t)}finally{ni=!1,(xt!==null||wt!==null)&&(vu(),mu())}}function ur(e,n){var t=e.stateNode;if(t===null)return null;var r=Al(t);if(r===null)return null;t=r[n];e:switch(n){case"onClick":case"onClickCapture":case"onDoubleClick":case"onDoubleClickCapture":case"onMouseDown":case"onMouseDownCapture":case"onMouseMove":case"onMouseMoveCapture":case"onMouseUp":case"onMouseUpCapture":case"onMouseEnter":(r=!r.disabled)||(e=e.type,r=!(e==="button"||e==="input"||e==="select"||e==="textarea")),e=!r;break e;default:e=!1}if(e)return null;if(t&&typeof t!="function")throw Error(N(231,n,typeof t));return t}var Fi=!1;if(gn)try{var Ut={};Object.defineProperty(Ut,"passive",{get:function(){Fi=!0}}),window.addEventListener("test",Ut,Ut),window.removeEventListener("test",Ut,Ut)}catch{Fi=!1}function of(e,n,t,r,l,i,s,a,u){var c=Array.prototype.slice.call(arguments,3);try{n.apply(t,c)}catch(h){this.onError(h)}}var bt=!1,ul=null,cl=!1,Ui=null,af={onError:function(e){bt=!0,ul=e}};function uf(e,n,t,r,l,i,s,a,u){bt=!1,ul=null,of.apply(af,arguments)}function cf(e,n,t,r,l,i,s,a,u){if(uf.apply(this,arguments),bt){if(bt){var c=ul;bt=!1,ul=null}else throw Error(N(198));cl||(cl=!0,Ui=c)}}function rt(e){var n=e,t=e;if(e.alternate)for(;n.return;)n=n.return;else{e=n;do n=e,n.flags&4098&&(t=n.return),e=n.return;while(e)}return n.tag===3?t:null}function yu(e){if(e.tag===13){var n=e.memoizedState;if(n===null&&(e=e.alternate,e!==null&&(n=e.memoizedState)),n!==null)return n.dehydrated}return null}function $o(e){if(rt(e)!==e)throw Error(N(188))}function df(e){var n=e.alternate;if(!n){if(n=rt(e),n===null)throw Error(N(188));return n!==e?null:e}for(var t=e,r=n;;){var l=t.return;if(l===null)break;var i=l.alternate;if(i===null){if(r=l.return,r!==null){t=r;continue}break}if(l.child===i.child){for(i=l.child;i;){if(i===t)return $o(l),e;if(i===r)return $o(l),n;i=i.sibling}throw Error(N(188))}if(t.return!==r.return)t=l,r=i;else{for(var s=!1,a=l.child;a;){if(a===t){s=!0,t=l,r=i;break}if(a===r){s=!0,r=l,t=i;break}a=a.sibling}if(!s){for(a=i.child;a;){if(a===t){s=!0,t=i,r=l;break}if(a===r){s=!0,r=i,t=l;break}a=a.sibling}if(!s)throw Error(N(189))}}if(t.alternate!==r)throw Error(N(190))}if(t.tag!==3)throw Error(N(188));return t.stateNode.current===t?e:n}function xu(e){return e=df(e),e!==null?wu(e):null}function wu(e){if(e.tag===5||e.tag===6)return e;for(e=e.child;e!==null;){var n=wu(e);if(n!==null)return n;e=e.sibling}return null}var ku=De.unstable_scheduleCallback,Ro=De.unstable_cancelCallback,ff=De.unstable_shouldYield,pf=De.unstable_requestPaint,te=De.unstable_now,mf=De.unstable_getCurrentPriorityLevel,Ms=De.unstable_ImmediatePriority,Su=De.unstable_UserBlockingPriority,dl=De.unstable_NormalPriority,hf=De.unstable_LowPriority,ju=De.unstable_IdlePriority,$l=null,an=null;function vf(e){if(an&&typeof an.onCommitFiberRoot=="function")try{an.onCommitFiberRoot($l,e,void 0,(e.current.flags&128)===128)}catch{}}var be=Math.clz32?Math.clz32:xf,gf=Math.log,yf=Math.LN2;function xf(e){return e>>>=0,e===0?32:31-(gf(e)/yf|0)|0}var Rr=64,Or=4194304;function Xt(e){switch(e&-e){case 1:return 1;case 2:return 2;case 4:return 4;case 8:return 8;case 16:return 16;case 32:return 32;case 64:case 128:case 256:case 512:case 1024:case 2048:case 4096:case 8192:case 16384:case 32768:case 65536:case 131072:case 262144:case 524288:case 1048576:case 2097152:return e&4194240;case 4194304:case 8388608:case 16777216:case 33554432:case 67108864:return e&130023424;case 134217728:return 134217728;case 268435456:return 268435456;case 536870912:return 536870912;case 1073741824:return 1073741824;default:return e}}function fl(e,n){var t=e.pendingLanes;if(t===0)return 0;var r=0,l=e.suspendedLanes,i=e.pingedLanes,s=t&268435455;if(s!==0){var a=s&~l;a!==0?r=Xt(a):(i&=s,i!==0&&(r=Xt(i)))}else s=t&~l,s!==0?r=Xt(s):i!==0&&(r=Xt(i));if(r===0)return 0;if(n!==0&&n!==r&&!(n&l)&&(l=r&-r,i=n&-n,l>=i||l===16&&(i&4194240)!==0))return n;if(r&4&&(r|=t&16),n=e.entangledLanes,n!==0)for(e=e.entanglements,n&=r;0<n;)t=31-be(n),l=1<<t,r|=e[t],n&=~l;return r}function wf(e,n){switch(e){case 1:case 2:case 4:return n+250;case 8:case 16:case 32:case 64:case 128:case 256:case 512:case 1024:case 2048:case 4096:case 8192:case 16384:case 32768:case 65536:case 131072:case 262144:case 524288:case 1048576:case 2097152:return n+5e3;case 4194304:case 8388608:case 16777216:case 33554432:case 67108864:return-1;case 134217728:case 268435456:case 536870912:case 1073741824:return-1;default:return-1}}function kf(e,n){for(var t=e.suspendedLanes,r=e.pingedLanes,l=e.expirationTimes,i=e.pendingLanes;0<i;){var s=31-be(i),a=1<<s,u=l[s];u===-1?(!(a&t)||a&r)&&(l[s]=wf(a,n)):u<=n&&(e.expiredLanes|=a),i&=~a}}function Bi(e){return e=e.pendingLanes&-1073741825,e!==0?e:e&1073741824?1073741824:0}function Nu(){var e=Rr;return Rr<<=1,!(Rr&4194240)&&(Rr=64),e}function ti(e){for(var n=[],t=0;31>t;t++)n.push(e);return n}function Er(e,n,t){e.pendingLanes|=n,n!==536870912&&(e.suspendedLanes=0,e.pingedLanes=0),e=e.eventTimes,n=31-be(n),e[n]=t}function Sf(e,n){var t=e.pendingLanes&~n;e.pendingLanes=n,e.suspendedLanes=0,e.pingedLanes=0,e.expiredLanes&=n,e.mutableReadLanes&=n,e.entangledLanes&=n,n=e.entanglements;var r=e.eventTimes;for(e=e.expirationTimes;0<t;){var l=31-be(t),i=1<<l;n[l]=0,r[l]=-1,e[l]=-1,t&=~i}}function Ls(e,n){var t=e.entangledLanes|=n;for(e=e.entanglements;t;){var r=31-be(t),l=1<<r;l&n|e[r]&n&&(e[r]|=n),t&=~l}}var H=0;function Cu(e){return e&=-e,1<e?4<e?e&268435455?16:536870912:4:1}var Eu,Is,_u,Pu,Tu,Vi=!1,Dr=[],zn=null,Mn=null,Ln=null,cr=new Map,dr=new Map,En=[],jf="mousedown mouseup touchcancel touchend touchstart auxclick dblclick pointercancel pointerdown pointerup dragend dragstart drop compositionend compositionstart keydown keypress keyup input textInput copy cut paste click change contextmenu reset submit".split(" ");function Oo(e,n){switch(e){case"focusin":case"focusout":zn=null;break;case"dragenter":case"dragleave":Mn=null;break;case"mouseover":case"mouseout":Ln=null;break;case"pointerover":case"pointerout":cr.delete(n.pointerId);break;case"gotpointercapture":case"lostpointercapture":dr.delete(n.pointerId)}}function Bt(e,n,t,r,l,i){return e===null||e.nativeEvent!==i?(e={blockedOn:n,domEventName:t,eventSystemFlags:r,nativeEvent:i,targetContainers:[l]},n!==null&&(n=Pr(n),n!==null&&Is(n)),e):(e.eventSystemFlags|=r,n=e.targetContainers,l!==null&&n.indexOf(l)===-1&&n.push(l),e)}function Nf(e,n,t,r,l){switch(n){case"focusin":return zn=Bt(zn,e,n,t,r,l),!0;case"dragenter":return Mn=Bt(Mn,e,n,t,r,l),!0;case"mouseover":return Ln=Bt(Ln,e,n,t,r,l),!0;case"pointerover":var i=l.pointerId;return cr.set(i,Bt(cr.get(i)||null,e,n,t,r,l)),!0;case"gotpointercapture":return i=l.pointerId,dr.set(i,Bt(dr.get(i)||null,e,n,t,r,l)),!0}return!1}function zu(e){var n=Qn(e.target);if(n!==null){var t=rt(n);if(t!==null){if(n=t.tag,n===13){if(n=yu(t),n!==null){e.blockedOn=n,Tu(e.priority,function(){_u(t)});return}}else if(n===3&&t.stateNode.current.memoizedState.isDehydrated){e.blockedOn=t.tag===3?t.stateNode.containerInfo:null;return}}}e.blockedOn=null}function qr(e){if(e.blockedOn!==null)return!1;for(var n=e.targetContainers;0<n.length;){var t=Hi(e.domEventName,e.eventSystemFlags,n[0],e.nativeEvent);if(t===null){t=e.nativeEvent;var r=new t.constructor(t.type,t);Di=r,t.target.dispatchEvent(r),Di=null}else return n=Pr(t),n!==null&&Is(n),e.blockedOn=t,!1;n.shift()}return!0}function Do(e,n,t){qr(e)&&t.delete(n)}function Cf(){Vi=!1,zn!==null&&qr(zn)&&(zn=null),Mn!==null&&qr(Mn)&&(Mn=null),Ln!==null&&qr(Ln)&&(Ln=null),cr.forEach(Do),dr.forEach(Do)}function Vt(e,n){e.blockedOn===n&&(e.blockedOn=null,Vi||(Vi=!0,De.unstable_scheduleCallback(De.unstable_NormalPriority,Cf)))}function fr(e){function n(l){return Vt(l,e)}if(0<Dr.length){Vt(Dr[0],e);for(var t=1;t<Dr.length;t++){var r=Dr[t];r.blockedOn===e&&(r.blockedOn=null)}}for(zn!==null&&Vt(zn,e),Mn!==null&&Vt(Mn,e),Ln!==null&&Vt(Ln,e),cr.forEach(n),dr.forEach(n),t=0;t<En.length;t++)r=En[t],r.blockedOn===e&&(r.blockedOn=null);for(;0<En.length&&(t=En[0],t.blockedOn===null);)zu(t),t.blockedOn===null&&En.shift()}var kt=kn.ReactCurrentBatchConfig,pl=!0;function Ef(e,n,t,r){var l=H,i=kt.transition;kt.transition=null;try{H=1,$s(e,n,t,r)}finally{H=l,kt.transition=i}}function _f(e,n,t,r){var l=H,i=kt.transition;kt.transition=null;try{H=4,$s(e,n,t,r)}finally{H=l,kt.transition=i}}function $s(e,n,t,r){if(pl){var l=Hi(e,n,t,r);if(l===null)fi(e,n,r,ml,t),Oo(e,r);else if(Nf(l,e,n,t,r))r.stopPropagation();else if(Oo(e,r),n&4&&-1<jf.indexOf(e)){for(;l!==null;){var i=Pr(l);if(i!==null&&Eu(i),i=Hi(e,n,t,r),i===null&&fi(e,n,r,ml,t),i===l)break;l=i}l!==null&&r.stopPropagation()}else fi(e,n,r,null,t)}}var ml=null;function Hi(e,n,t,r){if(ml=null,e=zs(r),e=Qn(e),e!==null)if(n=rt(e),n===null)e=null;else if(t=n.tag,t===13){if(e=yu(n),e!==null)return e;e=null}else if(t===3){if(n.stateNode.current.memoizedState.isDehydrated)return n.tag===3?n.stateNode.containerInfo:null;e=null}else n!==e&&(e=null);return ml=e,null}function Mu(e){switch(e){case"cancel":case"click":case"close":case"contextmenu":case"copy":case"cut":case"auxclick":case"dblclick":case"dragend":case"dragstart":case"drop":case"focusin":case"focusout":case"input":case"invalid":case"keydown":case"keypress":case"keyup":case"mousedown":case"mouseup":case"paste":case"pause":case"play":case"pointercancel":case"pointerdown":case"pointerup":case"ratechange":case"reset":case"resize":case"seeked":case"submit":case"touchcancel":case"touchend":case"touchstart":case"volumechange":case"change":case"selectionchange":case"textInput":case"compositionstart":case"compositionend":case"compositionupdate":case"beforeblur":case"afterblur":case"beforeinput":case"blur":case"fullscreenchange":case"focus":case"hashchange":case"popstate":case"select":case"selectstart":return 1;case"drag":case"dragenter":case"dragexit":case"dragleave":case"dragover":case"mousemove":case"mouseout":case"mouseover":case"pointermove":case"pointerout":case"pointerover":case"scroll":case"toggle":case"touchmove":case"wheel":case"mouseenter":case"mouseleave":case"pointerenter":case"pointerleave":return 4;case"message":switch(mf()){case Ms:return 1;case Su:return 4;case dl:case hf:return 16;case ju:return 536870912;default:return 16}default:return 16}}var Pn=null,Rs=null,br=null;function Lu(){if(br)return br;var e,n=Rs,t=n.length,r,l="value"in Pn?Pn.value:Pn.textContent,i=l.length;for(e=0;e<t&&n[e]===l[e];e++);var s=t-e;for(r=1;r<=s&&n[t-r]===l[i-r];r++);return br=l.slice(e,1<r?1-r:void 0)}function el(e){var n=e.keyCode;return"charCode"in e?(e=e.charCode,e===0&&n===13&&(e=13)):e=n,e===10&&(e=13),32<=e||e===13?e:0}function Ar(){return!0}function Ao(){return!1}function Ue(e){function n(t,r,l,i,s){this._reactName=t,this._targetInst=l,this.type=r,this.nativeEvent=i,this.target=s,this.currentTarget=null;for(var a in e)e.hasOwnProperty(a)&&(t=e[a],this[a]=t?t(i):i[a]);return this.isDefaultPrevented=(i.defaultPrevented!=null?i.defaultPrevented:i.returnValue===!1)?Ar:Ao,this.isPropagationStopped=Ao,this}return ee(n.prototype,{preventDefault:function(){this.defaultPrevented=!0;var t=this.nativeEvent;t&&(t.preventDefault?t.preventDefault():typeof t.returnValue!="unknown"&&(t.returnValue=!1),this.isDefaultPrevented=Ar)},stopPropagation:function(){var t=this.nativeEvent;t&&(t.stopPropagation?t.stopPropagation():typeof t.cancelBubble!="unknown"&&(t.cancelBubble=!0),this.isPropagationStopped=Ar)},persist:function(){},isPersistent:Ar}),n}var Lt={eventPhase:0,bubbles:0,cancelable:0,timeStamp:function(e){return e.timeStamp||Date.now()},defaultPrevented:0,isTrusted:0},Os=Ue(Lt),_r=ee({},Lt,{view:0,detail:0}),Pf=Ue(_r),ri,li,Ht,Rl=ee({},_r,{screenX:0,screenY:0,clientX:0,clientY:0,pageX:0,pageY:0,ctrlKey:0,shiftKey:0,altKey:0,metaKey:0,getModifierState:Ds,button:0,buttons:0,relatedTarget:function(e){return e.relatedTarget===void 0?e.fromElement===e.srcElement?e.toElement:e.fromElement:e.relatedTarget},movementX:function(e){return"movementX"in e?e.movementX:(e!==Ht&&(Ht&&e.type==="mousemove"?(ri=e.screenX-Ht.screenX,li=e.screenY-Ht.screenY):li=ri=0,Ht=e),ri)},movementY:function(e){return"movementY"in e?e.movementY:li}}),Fo=Ue(Rl),Tf=ee({},Rl,{dataTransfer:0}),zf=Ue(Tf),Mf=ee({},_r,{relatedTarget:0}),ii=Ue(Mf),Lf=ee({},Lt,{animationName:0,elapsedTime:0,pseudoElement:0}),If=Ue(Lf),$f=ee({},Lt,{clipboardData:function(e){return"clipboardData"in e?e.clipboardData:window.clipboardData}}),Rf=Ue($f),Of=ee({},Lt,{data:0}),Uo=Ue(Of),Df={Esc:"Escape",Spacebar:" ",Left:"ArrowLeft",Up:"ArrowUp",Right:"ArrowRight",Down:"ArrowDown",Del:"Delete",Win:"OS",Menu:"ContextMenu",Apps:"ContextMenu",Scroll:"ScrollLock",MozPrintableKey:"Unidentified"},Af={8:"Backspace",9:"Tab",12:"Clear",13:"Enter",16:"Shift",17:"Control",18:"Alt",19:"Pause",20:"CapsLock",27:"Escape",32:" ",33:"PageUp",34:"PageDown",35:"End",36:"Home",37:"ArrowLeft",38:"ArrowUp",39:"ArrowRight",40:"ArrowDown",45:"Insert",46:"Delete",112:"F1",113:"F2",114:"F3",115:"F4",116:"F5",117:"F6",118:"F7",119:"F8",120:"F9",121:"F10",122:"F11",123:"F12",144:"NumLock",145:"ScrollLock",224:"Meta"},Ff={Alt:"altKey",Control:"ctrlKey",Meta:"metaKey",Shift:"shiftKey"};function Uf(e){var n=this.nativeEvent;return n.getModifierState?n.getModifierState(e):(e=Ff[e])?!!n[e]:!1}function Ds(){return Uf}var Bf=ee({},_r,{key:function(e){if(e.key){var n=Df[e.key]||e.key;if(n!=="Unidentified")return n}return e.type==="keypress"?(e=el(e),e===13?"Enter":String.fromCharCode(e)):e.type==="keydown"||e.type==="keyup"?Af[e.keyCode]||"Unidentified":""},code:0,location:0,ctrlKey:0,shiftKey:0,altKey:0,metaKey:0,repeat:0,locale:0,getModifierState:Ds,charCode:function(e){return e.type==="keypress"?el(e):0},keyCode:function(e){return e.type==="keydown"||e.type==="keyup"?e.keyCode:0},which:function(e){return e.type==="keypress"?el(e):e.type==="keydown"||e.type==="keyup"?e.keyCode:0}}),Vf=Ue(Bf),Hf=ee({},Rl,{pointerId:0,width:0,height:0,pressure:0,tangentialPressure:0,tiltX:0,tiltY:0,twist:0,pointerType:0,isPrimary:0}),Bo=Ue(Hf),Wf=ee({},_r,{touches:0,targetTouches:0,changedTouches:0,altKey:0,metaKey:0,ctrlKey:0,shiftKey:0,getModifierState:Ds}),Qf=Ue(Wf),Kf=ee({},Lt,{propertyName:0,elapsedTime:0,pseudoElement:0}),Yf=Ue(Kf),Gf=ee({},Rl,{deltaX:function(e){return"deltaX"in e?e.deltaX:"wheelDeltaX"in e?-e.wheelDeltaX:0},deltaY:function(e){return"deltaY"in e?e.deltaY:"wheelDeltaY"in e?-e.wheelDeltaY:"wheelDelta"in e?-e.wheelDelta:0},deltaZ:0,deltaMode:0}),Xf=Ue(Gf),Jf=[9,13,27,32],As=gn&&"CompositionEvent"in window,er=null;gn&&"documentMode"in document&&(er=document.documentMode);var Zf=gn&&"TextEvent"in window&&!er,Iu=gn&&(!As||er&&8<er&&11>=er),Vo=" ",Ho=!1;function $u(e,n){switch(e){case"keyup":return Jf.indexOf(n.keyCode)!==-1;case"keydown":return n.keyCode!==229;case"keypress":case"mousedown":case"focusout":return!0;default:return!1}}function Ru(e){return e=e.detail,typeof e=="object"&&"data"in e?e.data:null}var at=!1;function qf(e,n){switch(e){case"compositionend":return Ru(n);case"keypress":return n.which!==32?null:(Ho=!0,Vo);case"textInput":return e=n.data,e===Vo&&Ho?null:e;default:return null}}function bf(e,n){if(at)return e==="compositionend"||!As&&$u(e,n)?(e=Lu(),br=Rs=Pn=null,at=!1,e):null;switch(e){case"paste":return null;case"keypress":if(!(n.ctrlKey||n.altKey||n.metaKey)||n.ctrlKey&&n.altKey){if(n.char&&1<n.char.length)return n.char;if(n.which)return String.fromCharCode(n.which)}return null;case"compositionend":return Iu&&n.locale!=="ko"?null:n.data;default:return null}}var ep={color:!0,date:!0,datetime:!0,"datetime-local":!0,email:!0,month:!0,number:!0,password:!0,range:!0,search:!0,tel:!0,text:!0,time:!0,url:!0,week:!0};function Wo(e){var n=e&&e.nodeName&&e.nodeName.toLowerCase();return n==="input"?!!ep[e.type]:n==="textarea"}function Ou(e,n,t,r){pu(r),n=hl(n,"onChange"),0<n.length&&(t=new Os("onChange","change",null,t,r),e.push({event:t,listeners:n}))}var nr=null,pr=null;function np(e){Yu(e,0)}function Ol(e){var n=dt(e);if(su(n))return e}function tp(e,n){if(e==="change")return n}var Du=!1;if(gn){var si;if(gn){var oi="oninput"in document;if(!oi){var Qo=document.createElement("div");Qo.setAttribute("oninput","return;"),oi=typeof Qo.oninput=="function"}si=oi}else si=!1;Du=si&&(!document.documentMode||9<document.documentMode)}function Ko(){nr&&(nr.detachEvent("onpropertychange",Au),pr=nr=null)}function Au(e){if(e.propertyName==="value"&&Ol(pr)){var n=[];Ou(n,pr,e,zs(e)),gu(np,n)}}function rp(e,n,t){e==="focusin"?(Ko(),nr=n,pr=t,nr.attachEvent("onpropertychange",Au)):e==="focusout"&&Ko()}function lp(e){if(e==="selectionchange"||e==="keyup"||e==="keydown")return Ol(pr)}function ip(e,n){if(e==="click")return Ol(n)}function sp(e,n){if(e==="input"||e==="change")return Ol(n)}function op(e,n){return e===n&&(e!==0||1/e===1/n)||e!==e&&n!==n}var nn=typeof Object.is=="function"?Object.is:op;function mr(e,n){if(nn(e,n))return!0;if(typeof e!="object"||e===null||typeof n!="object"||n===null)return!1;var t=Object.keys(e),r=Object.keys(n);if(t.length!==r.length)return!1;for(r=0;r<t.length;r++){var l=t[r];if(!Ci.call(n,l)||!nn(e[l],n[l]))return!1}return!0}function Yo(e){for(;e&&e.firstChild;)e=e.firstChild;return e}function Go(e,n){var t=Yo(e);e=0;for(var r;t;){if(t.nodeType===3){if(r=e+t.textContent.length,e<=n&&r>=n)return{node:t,offset:n-e};e=r}e:{for(;t;){if(t.nextSibling){t=t.nextSibling;break e}t=t.parentNode}t=void 0}t=Yo(t)}}function Fu(e,n){return e&&n?e===n?!0:e&&e.nodeType===3?!1:n&&n.nodeType===3?Fu(e,n.parentNode):"contains"in e?e.contains(n):e.compareDocumentPosition?!!(e.compareDocumentPosition(n)&16):!1:!1}function Uu(){for(var e=window,n=al();n instanceof e.HTMLIFrameElement;){try{var t=typeof n.contentWindow.location.href=="string"}catch{t=!1}if(t)e=n.contentWindow;else break;n=al(e.document)}return n}function Fs(e){var n=e&&e.nodeName&&e.nodeName.toLowerCase();return n&&(n==="input"&&(e.type==="text"||e.type==="search"||e.type==="tel"||e.type==="url"||e.type==="password")||n==="textarea"||e.contentEditable==="true")}function ap(e){var n=Uu(),t=e.focusedElem,r=e.selectionRange;if(n!==t&&t&&t.ownerDocument&&Fu(t.ownerDocument.documentElement,t)){if(r!==null&&Fs(t)){if(n=r.start,e=r.end,e===void 0&&(e=n),"selectionStart"in t)t.selectionStart=n,t.selectionEnd=Math.min(e,t.value.length);else if(e=(n=t.ownerDocument||document)&&n.defaultView||window,e.getSelection){e=e.getSelection();var l=t.textContent.length,i=Math.min(r.start,l);r=r.end===void 0?i:Math.min(r.end,l),!e.extend&&i>r&&(l=r,r=i,i=l),l=Go(t,i);var s=Go(t,r);l&&s&&(e.rangeCount!==1||e.anchorNode!==l.node||e.anchorOffset!==l.offset||e.focusNode!==s.node||e.focusOffset!==s.offset)&&(n=n.createRange(),n.setStart(l.node,l.offset),e.removeAllRanges(),i>r?(e.addRange(n),e.extend(s.node,s.offset)):(n.setEnd(s.node,s.offset),e.addRange(n)))}}for(n=[],e=t;e=e.parentNode;)e.nodeType===1&&n.push({element:e,left:e.scrollLeft,top:e.scrollTop});for(typeof t.focus=="function"&&t.focus(),t=0;t<n.length;t++)e=n[t],e.element.scrollLeft=e.left,e.element.scrollTop=e.top}}var up=gn&&"documentMode"in document&&11>=document.documentMode,ut=null,Wi=null,tr=null,Qi=!1;function Xo(e,n,t){var r=t.window===t?t.document:t.nodeType===9?t:t.ownerDocument;Qi||ut==null||ut!==al(r)||(r=ut,"selectionStart"in r&&Fs(r)?r={start:r.selectionStart,end:r.selectionEnd}:(r=(r.ownerDocument&&r.ownerDocument.defaultView||window).getSelection(),r={anchorNode:r.anchorNode,anchorOffset:r.anchorOffset,focusNode:r.focusNode,focusOffset:r.focusOffset}),tr&&mr(tr,r)||(tr=r,r=hl(Wi,"onSelect"),0<r.length&&(n=new Os("onSelect","select",null,n,t),e.push({event:n,listeners:r}),n.target=ut)))}function Fr(e,n){var t={};return t[e.toLowerCase()]=n.toLowerCase(),t["Webkit"+e]="webkit"+n,t["Moz"+e]="moz"+n,t}var ct={animationend:Fr("Animation","AnimationEnd"),animationiteration:Fr("Animation","AnimationIteration"),animationstart:Fr("Animation","AnimationStart"),transitionend:Fr("Transition","TransitionEnd")},ai={},Bu={};gn&&(Bu=document.createElement("div").style,"AnimationEvent"in window||(delete ct.animationend.animation,delete ct.animationiteration.animation,delete ct.animationstart.animation),"TransitionEvent"in window||delete ct.transitionend.transition);function Dl(e){if(ai[e])return ai[e];if(!ct[e])return e;var n=ct[e],t;for(t in n)if(n.hasOwnProperty(t)&&t in Bu)return ai[e]=n[t];return e}var Vu=Dl("animationend"),Hu=Dl("animationiteration"),Wu=Dl("animationstart"),Qu=Dl("transitionend"),Ku=new Map,Jo="abort auxClick cancel canPlay canPlayThrough click close contextMenu copy cut drag dragEnd dragEnter dragExit dragLeave dragOver dragStart drop durationChange emptied encrypted ended error gotPointerCapture input invalid keyDown keyPress keyUp load loadedData loadedMetadata loadStart lostPointerCapture mouseDown mouseMove mouseOut mouseOver mouseUp paste pause play playing pointerCancel pointerDown pointerMove pointerOut pointerOver pointerUp progress rateChange reset resize seeked seeking stalled submit suspend timeUpdate touchCancel touchEnd touchStart volumeChange scroll toggle touchMove waiting wheel".split(" ");function Un(e,n){Ku.set(e,n),tt(n,[e])}for(var ui=0;ui<Jo.length;ui++){var ci=Jo[ui],cp=ci.toLowerCase(),dp=ci[0].toUpperCase()+ci.slice(1);Un(cp,"on"+dp)}Un(Vu,"onAnimationEnd");Un(Hu,"onAnimationIteration");Un(Wu,"onAnimationStart");Un("dblclick","onDoubleClick");Un("focusin","onFocus");Un("focusout","onBlur");Un(Qu,"onTransitionEnd");Nt("onMouseEnter",["mouseout","mouseover"]);Nt("onMouseLeave",["mouseout","mouseover"]);Nt("onPointerEnter",["pointerout","pointerover"]);Nt("onPointerLeave",["pointerout","pointerover"]);tt("onChange","change click focusin focusout input keydown keyup selectionchange".split(" "));tt("onSelect","focusout contextmenu dragend focusin keydown keyup mousedown mouseup selectionchange".split(" "));tt("onBeforeInput",["compositionend","keypress","textInput","paste"]);tt("onCompositionEnd","compositionend focusout keydown keypress keyup mousedown".split(" "));tt("onCompositionStart","compositionstart focusout keydown keypress keyup mousedown".split(" "));tt("onCompositionUpdate","compositionupdate focusout keydown keypress keyup mousedown".split(" "));var Jt="abort canplay canplaythrough durationchange emptied encrypted ended error loadeddata loadedmetadata loadstart pause play playing progress ratechange resize seeked seeking stalled suspend timeupdate volumechange waiting".split(" "),fp=new Set("cancel close invalid load scroll toggle".split(" ").concat(Jt));function Zo(e,n,t){var r=e.type||"unknown-event";e.currentTarget=t,cf(r,n,void 0,e),e.currentTarget=null}function Yu(e,n){n=(n&4)!==0;for(var t=0;t<e.length;t++){var r=e[t],l=r.event;r=r.listeners;e:{var i=void 0;if(n)for(var s=r.length-1;0<=s;s--){var a=r[s],u=a.instance,c=a.currentTarget;if(a=a.listener,u!==i&&l.isPropagationStopped())break e;Zo(l,a,c),i=u}else for(s=0;s<r.length;s++){if(a=r[s],u=a.instance,c=a.currentTarget,a=a.listener,u!==i&&l.isPropagationStopped())break e;Zo(l,a,c),i=u}}}if(cl)throw e=Ui,cl=!1,Ui=null,e}function Y(e,n){var t=n[Ji];t===void 0&&(t=n[Ji]=new Set);var r=e+"__bubble";t.has(r)||(Gu(n,e,2,!1),t.add(r))}function di(e,n,t){var r=0;n&&(r|=4),Gu(t,e,r,n)}var Ur="_reactListening"+Math.random().toString(36).slice(2);function hr(e){if(!e[Ur]){e[Ur]=!0,nu.forEach(function(t){t!=="selectionchange"&&(fp.has(t)||di(t,!1,e),di(t,!0,e))});var n=e.nodeType===9?e:e.ownerDocument;n===null||n[Ur]||(n[Ur]=!0,di("selectionchange",!1,n))}}function Gu(e,n,t,r){switch(Mu(n)){case 1:var l=Ef;break;case 4:l=_f;break;default:l=$s}t=l.bind(null,n,t,e),l=void 0,!Fi||n!=="touchstart"&&n!=="touchmove"&&n!=="wheel"||(l=!0),r?l!==void 0?e.addEventListener(n,t,{capture:!0,passive:l}):e.addEventListener(n,t,!0):l!==void 0?e.addEventListener(n,t,{passive:l}):e.addEventListener(n,t,!1)}function fi(e,n,t,r,l){var i=r;if(!(n&1)&&!(n&2)&&r!==null)e:for(;;){if(r===null)return;var s=r.tag;if(s===3||s===4){var a=r.stateNode.containerInfo;if(a===l||a.nodeType===8&&a.parentNode===l)break;if(s===4)for(s=r.return;s!==null;){var u=s.tag;if((u===3||u===4)&&(u=s.stateNode.containerInfo,u===l||u.nodeType===8&&u.parentNode===l))return;s=s.return}for(;a!==null;){if(s=Qn(a),s===null)return;if(u=s.tag,u===5||u===6){r=i=s;continue e}a=a.parentNode}}r=r.return}gu(function(){var c=i,h=zs(t),v=[];e:{var m=Ku.get(e);if(m!==void 0){var g=Os,w=e;switch(e){case"keypress":if(el(t)===0)break e;case"keydown":case"keyup":g=Vf;break;case"focusin":w="focus",g=ii;break;case"focusout":w="blur",g=ii;break;case"beforeblur":case"afterblur":g=ii;break;case"click":if(t.button===2)break e;case"auxclick":case"dblclick":case"mousedown":case"mousemove":case"mouseup":case"mouseout":case"mouseover":case"contextmenu":g=Fo;break;case"drag":case"dragend":case"dragenter":case"dragexit":case"dragleave":case"dragover":case"dragstart":case"drop":g=zf;break;case"touchcancel":case"touchend":case"touchmove":case"touchstart":g=Qf;break;case Vu:case Hu:case Wu:g=If;break;case Qu:g=Yf;break;case"scroll":g=Pf;break;case"wheel":g=Xf;break;case"copy":case"cut":case"paste":g=Rf;break;case"gotpointercapture":case"lostpointercapture":case"pointercancel":case"pointerdown":case"pointermove":case"pointerout":case"pointerover":case"pointerup":g=Bo}var j=(n&4)!==0,C=!j&&e==="scroll",f=j?m!==null?m+"Capture":null:m;j=[];for(var d=c,p;d!==null;){p=d;var S=p.stateNode;if(p.tag===5&&S!==null&&(p=S,f!==null&&(S=ur(d,f),S!=null&&j.push(vr(d,S,p)))),C)break;d=d.return}0<j.length&&(m=new g(m,w,null,t,h),v.push({event:m,listeners:j}))}}if(!(n&7)){e:{if(m=e==="mouseover"||e==="pointerover",g=e==="mouseout"||e==="pointerout",m&&t!==Di&&(w=t.relatedTarget||t.fromElement)&&(Qn(w)||w[yn]))break e;if((g||m)&&(m=h.window===h?h:(m=h.ownerDocument)?m.defaultView||m.parentWindow:window,g?(w=t.relatedTarget||t.toElement,g=c,w=w?Qn(w):null,w!==null&&(C=rt(w),w!==C||w.tag!==5&&w.tag!==6)&&(w=null)):(g=null,w=c),g!==w)){if(j=Fo,S="onMouseLeave",f="onMouseEnter",d="mouse",(e==="pointerout"||e==="pointerover")&&(j=Bo,S="onPointerLeave",f="onPointerEnter",d="pointer"),C=g==null?m:dt(g),p=w==null?m:dt(w),m=new j(S,d+"leave",g,t,h),m.target=C,m.relatedTarget=p,S=null,Qn(h)===c&&(j=new j(f,d+"enter",w,t,h),j.target=p,j.relatedTarget=C,S=j),C=S,g&&w)n:{for(j=g,f=w,d=0,p=j;p;p=it(p))d++;for(p=0,S=f;S;S=it(S))p++;for(;0<d-p;)j=it(j),d--;for(;0<p-d;)f=it(f),p--;for(;d--;){if(j===f||f!==null&&j===f.alternate)break n;j=it(j),f=it(f)}j=null}else j=null;g!==null&&qo(v,m,g,j,!1),w!==null&&C!==null&&qo(v,C,w,j,!0)}}e:{if(m=c?dt(c):window,g=m.nodeName&&m.nodeName.toLowerCase(),g==="select"||g==="input"&&m.type==="file")var k=tp;else if(Wo(m))if(Du)k=sp;else{k=lp;var _=rp}else(g=m.nodeName)&&g.toLowerCase()==="input"&&(m.type==="checkbox"||m.type==="radio")&&(k=ip);if(k&&(k=k(e,c))){Ou(v,k,t,h);break e}_&&_(e,m,c),e==="focusout"&&(_=m._wrapperState)&&_.controlled&&m.type==="number"&&Li(m,"number",m.value)}switch(_=c?dt(c):window,e){case"focusin":(Wo(_)||_.contentEditable==="true")&&(ut=_,Wi=c,tr=null);break;case"focusout":tr=Wi=ut=null;break;case"mousedown":Qi=!0;break;case"contextmenu":case"mouseup":case"dragend":Qi=!1,Xo(v,t,h);break;case"selectionchange":if(up)break;case"keydown":case"keyup":Xo(v,t,h)}var P;if(As)e:{switch(e){case"compositionstart":var z="onCompositionStart";break e;case"compositionend":z="onCompositionEnd";break e;case"compositionupdate":z="onCompositionUpdate";break e}z=void 0}else at?$u(e,t)&&(z="onCompositionEnd"):e==="keydown"&&t.keyCode===229&&(z="onCompositionStart");z&&(Iu&&t.locale!=="ko"&&(at||z!=="onCompositionStart"?z==="onCompositionEnd"&&at&&(P=Lu()):(Pn=h,Rs="value"in Pn?Pn.value:Pn.textContent,at=!0)),_=hl(c,z),0<_.length&&(z=new Uo(z,e,null,t,h),v.push({event:z,listeners:_}),P?z.data=P:(P=Ru(t),P!==null&&(z.data=P)))),(P=Zf?qf(e,t):bf(e,t))&&(c=hl(c,"onBeforeInput"),0<c.length&&(h=new Uo("onBeforeInput","beforeinput",null,t,h),v.push({event:h,listeners:c}),h.data=P))}Yu(v,n)})}function vr(e,n,t){return{instance:e,listener:n,currentTarget:t}}function hl(e,n){for(var t=n+"Capture",r=[];e!==null;){var l=e,i=l.stateNode;l.tag===5&&i!==null&&(l=i,i=ur(e,t),i!=null&&r.unshift(vr(e,i,l)),i=ur(e,n),i!=null&&r.push(vr(e,i,l))),e=e.return}return r}function it(e){if(e===null)return null;do e=e.return;while(e&&e.tag!==5);return e||null}function qo(e,n,t,r,l){for(var i=n._reactName,s=[];t!==null&&t!==r;){var a=t,u=a.alternate,c=a.stateNode;if(u!==null&&u===r)break;a.tag===5&&c!==null&&(a=c,l?(u=ur(t,i),u!=null&&s.unshift(vr(t,u,a))):l||(u=ur(t,i),u!=null&&s.push(vr(t,u,a)))),t=t.return}s.length!==0&&e.push({event:n,listeners:s})}var pp=/\r\n?/g,mp=/\u0000|\uFFFD/g;function bo(e){return(typeof e=="string"?e:""+e).replace(pp,`
`).replace(mp,"")}function Br(e,n,t){if(n=bo(n),bo(e)!==n&&t)throw Error(N(425))}function vl(){}var Ki=null,Yi=null;function Gi(e,n){return e==="textarea"||e==="noscript"||typeof n.children=="string"||typeof n.children=="number"||typeof n.dangerouslySetInnerHTML=="object"&&n.dangerouslySetInnerHTML!==null&&n.dangerouslySetInnerHTML.__html!=null}var Xi=typeof setTimeout=="function"?setTimeout:void 0,hp=typeof clearTimeout=="function"?clearTimeout:void 0,ea=typeof Promise=="function"?Promise:void 0,vp=typeof queueMicrotask=="function"?queueMicrotask:typeof ea<"u"?function(e){return ea.resolve(null).then(e).catch(gp)}:Xi;function gp(e){setTimeout(function(){throw e})}function pi(e,n){var t=n,r=0;do{var l=t.nextSibling;if(e.removeChild(t),l&&l.nodeType===8)if(t=l.data,t==="/$"){if(r===0){e.removeChild(l),fr(n);return}r--}else t!=="$"&&t!=="$?"&&t!=="$!"||r++;t=l}while(t);fr(n)}function In(e){for(;e!=null;e=e.nextSibling){var n=e.nodeType;if(n===1||n===3)break;if(n===8){if(n=e.data,n==="$"||n==="$!"||n==="$?")break;if(n==="/$")return null}}return e}function na(e){e=e.previousSibling;for(var n=0;e;){if(e.nodeType===8){var t=e.data;if(t==="$"||t==="$!"||t==="$?"){if(n===0)return e;n--}else t==="/$"&&n++}e=e.previousSibling}return null}var It=Math.random().toString(36).slice(2),on="__reactFiber$"+It,gr="__reactProps$"+It,yn="__reactContainer$"+It,Ji="__reactEvents$"+It,yp="__reactListeners$"+It,xp="__reactHandles$"+It;function Qn(e){var n=e[on];if(n)return n;for(var t=e.parentNode;t;){if(n=t[yn]||t[on]){if(t=n.alternate,n.child!==null||t!==null&&t.child!==null)for(e=na(e);e!==null;){if(t=e[on])return t;e=na(e)}return n}e=t,t=e.parentNode}return null}function Pr(e){return e=e[on]||e[yn],!e||e.tag!==5&&e.tag!==6&&e.tag!==13&&e.tag!==3?null:e}function dt(e){if(e.tag===5||e.tag===6)return e.stateNode;throw Error(N(33))}function Al(e){return e[gr]||null}var Zi=[],ft=-1;function Bn(e){return{current:e}}function G(e){0>ft||(e.current=Zi[ft],Zi[ft]=null,ft--)}function Q(e,n){ft++,Zi[ft]=e.current,e.current=n}var Fn={},ke=Bn(Fn),ze=Bn(!1),Zn=Fn;function Ct(e,n){var t=e.type.contextTypes;if(!t)return Fn;var r=e.stateNode;if(r&&r.__reactInternalMemoizedUnmaskedChildContext===n)return r.__reactInternalMemoizedMaskedChildContext;var l={},i;for(i in t)l[i]=n[i];return r&&(e=e.stateNode,e.__reactInternalMemoizedUnmaskedChildContext=n,e.__reactInternalMemoizedMaskedChildContext=l),l}function Me(e){return e=e.childContextTypes,e!=null}function gl(){G(ze),G(ke)}function ta(e,n,t){if(ke.current!==Fn)throw Error(N(168));Q(ke,n),Q(ze,t)}function Xu(e,n,t){var r=e.stateNode;if(n=n.childContextTypes,typeof r.getChildContext!="function")return t;r=r.getChildContext();for(var l in r)if(!(l in n))throw Error(N(108,tf(e)||"Unknown",l));return ee({},t,r)}function yl(e){return e=(e=e.stateNode)&&e.__reactInternalMemoizedMergedChildContext||Fn,Zn=ke.current,Q(ke,e),Q(ze,ze.current),!0}function ra(e,n,t){var r=e.stateNode;if(!r)throw Error(N(169));t?(e=Xu(e,n,Zn),r.__reactInternalMemoizedMergedChildContext=e,G(ze),G(ke),Q(ke,e)):G(ze),Q(ze,t)}var fn=null,Fl=!1,mi=!1;function Ju(e){fn===null?fn=[e]:fn.push(e)}function wp(e){Fl=!0,Ju(e)}function Vn(){if(!mi&&fn!==null){mi=!0;var e=0,n=H;try{var t=fn;for(H=1;e<t.length;e++){var r=t[e];do r=r(!0);while(r!==null)}fn=null,Fl=!1}catch(l){throw fn!==null&&(fn=fn.slice(e+1)),ku(Ms,Vn),l}finally{H=n,mi=!1}}return null}var pt=[],mt=0,xl=null,wl=0,He=[],We=0,qn=null,pn=1,mn="";function Hn(e,n){pt[mt++]=wl,pt[mt++]=xl,xl=e,wl=n}function Zu(e,n,t){He[We++]=pn,He[We++]=mn,He[We++]=qn,qn=e;var r=pn;e=mn;var l=32-be(r)-1;r&=~(1<<l),t+=1;var i=32-be(n)+l;if(30<i){var s=l-l%5;i=(r&(1<<s)-1).toString(32),r>>=s,l-=s,pn=1<<32-be(n)+l|t<<l|r,mn=i+e}else pn=1<<i|t<<l|r,mn=e}function Us(e){e.return!==null&&(Hn(e,1),Zu(e,1,0))}function Bs(e){for(;e===xl;)xl=pt[--mt],pt[mt]=null,wl=pt[--mt],pt[mt]=null;for(;e===qn;)qn=He[--We],He[We]=null,mn=He[--We],He[We]=null,pn=He[--We],He[We]=null}var Oe=null,Re=null,Z=!1,qe=null;function qu(e,n){var t=Qe(5,null,null,0);t.elementType="DELETED",t.stateNode=n,t.return=e,n=e.deletions,n===null?(e.deletions=[t],e.flags|=16):n.push(t)}function la(e,n){switch(e.tag){case 5:var t=e.type;return n=n.nodeType!==1||t.toLowerCase()!==n.nodeName.toLowerCase()?null:n,n!==null?(e.stateNode=n,Oe=e,Re=In(n.firstChild),!0):!1;case 6:return n=e.pendingProps===""||n.nodeType!==3?null:n,n!==null?(e.stateNode=n,Oe=e,Re=null,!0):!1;case 13:return n=n.nodeType!==8?null:n,n!==null?(t=qn!==null?{id:pn,overflow:mn}:null,e.memoizedState={dehydrated:n,treeContext:t,retryLane:1073741824},t=Qe(18,null,null,0),t.stateNode=n,t.return=e,e.child=t,Oe=e,Re=null,!0):!1;default:return!1}}function qi(e){return(e.mode&1)!==0&&(e.flags&128)===0}function bi(e){if(Z){var n=Re;if(n){var t=n;if(!la(e,n)){if(qi(e))throw Error(N(418));n=In(t.nextSibling);var r=Oe;n&&la(e,n)?qu(r,t):(e.flags=e.flags&-4097|2,Z=!1,Oe=e)}}else{if(qi(e))throw Error(N(418));e.flags=e.flags&-4097|2,Z=!1,Oe=e}}}function ia(e){for(e=e.return;e!==null&&e.tag!==5&&e.tag!==3&&e.tag!==13;)e=e.return;Oe=e}function Vr(e){if(e!==Oe)return!1;if(!Z)return ia(e),Z=!0,!1;var n;if((n=e.tag!==3)&&!(n=e.tag!==5)&&(n=e.type,n=n!=="head"&&n!=="body"&&!Gi(e.type,e.memoizedProps)),n&&(n=Re)){if(qi(e))throw bu(),Error(N(418));for(;n;)qu(e,n),n=In(n.nextSibling)}if(ia(e),e.tag===13){if(e=e.memoizedState,e=e!==null?e.dehydrated:null,!e)throw Error(N(317));e:{for(e=e.nextSibling,n=0;e;){if(e.nodeType===8){var t=e.data;if(t==="/$"){if(n===0){Re=In(e.nextSibling);break e}n--}else t!=="$"&&t!=="$!"&&t!=="$?"||n++}e=e.nextSibling}Re=null}}else Re=Oe?In(e.stateNode.nextSibling):null;return!0}function bu(){for(var e=Re;e;)e=In(e.nextSibling)}function Et(){Re=Oe=null,Z=!1}function Vs(e){qe===null?qe=[e]:qe.push(e)}var kp=kn.ReactCurrentBatchConfig;function Wt(e,n,t){if(e=t.ref,e!==null&&typeof e!="function"&&typeof e!="object"){if(t._owner){if(t=t._owner,t){if(t.tag!==1)throw Error(N(309));var r=t.stateNode}if(!r)throw Error(N(147,e));var l=r,i=""+e;return n!==null&&n.ref!==null&&typeof n.ref=="function"&&n.ref._stringRef===i?n.ref:(n=function(s){var a=l.refs;s===null?delete a[i]:a[i]=s},n._stringRef=i,n)}if(typeof e!="string")throw Error(N(284));if(!t._owner)throw Error(N(290,e))}return e}function Hr(e,n){throw e=Object.prototype.toString.call(n),Error(N(31,e==="[object Object]"?"object with keys {"+Object.keys(n).join(", ")+"}":e))}function sa(e){var n=e._init;return n(e._payload)}function ec(e){function n(f,d){if(e){var p=f.deletions;p===null?(f.deletions=[d],f.flags|=16):p.push(d)}}function t(f,d){if(!e)return null;for(;d!==null;)n(f,d),d=d.sibling;return null}function r(f,d){for(f=new Map;d!==null;)d.key!==null?f.set(d.key,d):f.set(d.index,d),d=d.sibling;return f}function l(f,d){return f=Dn(f,d),f.index=0,f.sibling=null,f}function i(f,d,p){return f.index=p,e?(p=f.alternate,p!==null?(p=p.index,p<d?(f.flags|=2,d):p):(f.flags|=2,d)):(f.flags|=1048576,d)}function s(f){return e&&f.alternate===null&&(f.flags|=2),f}function a(f,d,p,S){return d===null||d.tag!==6?(d=ki(p,f.mode,S),d.return=f,d):(d=l(d,p),d.return=f,d)}function u(f,d,p,S){var k=p.type;return k===ot?h(f,d,p.props.children,S,p.key):d!==null&&(d.elementType===k||typeof k=="object"&&k!==null&&k.$$typeof===jn&&sa(k)===d.type)?(S=l(d,p.props),S.ref=Wt(f,d,p),S.return=f,S):(S=ol(p.type,p.key,p.props,null,f.mode,S),S.ref=Wt(f,d,p),S.return=f,S)}function c(f,d,p,S){return d===null||d.tag!==4||d.stateNode.containerInfo!==p.containerInfo||d.stateNode.implementation!==p.implementation?(d=Si(p,f.mode,S),d.return=f,d):(d=l(d,p.children||[]),d.return=f,d)}function h(f,d,p,S,k){return d===null||d.tag!==7?(d=Xn(p,f.mode,S,k),d.return=f,d):(d=l(d,p),d.return=f,d)}function v(f,d,p){if(typeof d=="string"&&d!==""||typeof d=="number")return d=ki(""+d,f.mode,p),d.return=f,d;if(typeof d=="object"&&d!==null){switch(d.$$typeof){case Lr:return p=ol(d.type,d.key,d.props,null,f.mode,p),p.ref=Wt(f,null,d),p.return=f,p;case st:return d=Si(d,f.mode,p),d.return=f,d;case jn:var S=d._init;return v(f,S(d._payload),p)}if(Gt(d)||Ft(d))return d=Xn(d,f.mode,p,null),d.return=f,d;Hr(f,d)}return null}function m(f,d,p,S){var k=d!==null?d.key:null;if(typeof p=="string"&&p!==""||typeof p=="number")return k!==null?null:a(f,d,""+p,S);if(typeof p=="object"&&p!==null){switch(p.$$typeof){case Lr:return p.key===k?u(f,d,p,S):null;case st:return p.key===k?c(f,d,p,S):null;case jn:return k=p._init,m(f,d,k(p._payload),S)}if(Gt(p)||Ft(p))return k!==null?null:h(f,d,p,S,null);Hr(f,p)}return null}function g(f,d,p,S,k){if(typeof S=="string"&&S!==""||typeof S=="number")return f=f.get(p)||null,a(d,f,""+S,k);if(typeof S=="object"&&S!==null){switch(S.$$typeof){case Lr:return f=f.get(S.key===null?p:S.key)||null,u(d,f,S,k);case st:return f=f.get(S.key===null?p:S.key)||null,c(d,f,S,k);case jn:var _=S._init;return g(f,d,p,_(S._payload),k)}if(Gt(S)||Ft(S))return f=f.get(p)||null,h(d,f,S,k,null);Hr(d,S)}return null}function w(f,d,p,S){for(var k=null,_=null,P=d,z=d=0,B=null;P!==null&&z<p.length;z++){P.index>z?(B=P,P=null):B=P.sibling;var O=m(f,P,p[z],S);if(O===null){P===null&&(P=B);break}e&&P&&O.alternate===null&&n(f,P),d=i(O,d,z),_===null?k=O:_.sibling=O,_=O,P=B}if(z===p.length)return t(f,P),Z&&Hn(f,z),k;if(P===null){for(;z<p.length;z++)P=v(f,p[z],S),P!==null&&(d=i(P,d,z),_===null?k=P:_.sibling=P,_=P);return Z&&Hn(f,z),k}for(P=r(f,P);z<p.length;z++)B=g(P,f,z,p[z],S),B!==null&&(e&&B.alternate!==null&&P.delete(B.key===null?z:B.key),d=i(B,d,z),_===null?k=B:_.sibling=B,_=B);return e&&P.forEach(function(X){return n(f,X)}),Z&&Hn(f,z),k}function j(f,d,p,S){var k=Ft(p);if(typeof k!="function")throw Error(N(150));if(p=k.call(p),p==null)throw Error(N(151));for(var _=k=null,P=d,z=d=0,B=null,O=p.next();P!==null&&!O.done;z++,O=p.next()){P.index>z?(B=P,P=null):B=P.sibling;var X=m(f,P,O.value,S);if(X===null){P===null&&(P=B);break}e&&P&&X.alternate===null&&n(f,P),d=i(X,d,z),_===null?k=X:_.sibling=X,_=X,P=B}if(O.done)return t(f,P),Z&&Hn(f,z),k;if(P===null){for(;!O.done;z++,O=p.next())O=v(f,O.value,S),O!==null&&(d=i(O,d,z),_===null?k=O:_.sibling=O,_=O);return Z&&Hn(f,z),k}for(P=r(f,P);!O.done;z++,O=p.next())O=g(P,f,z,O.value,S),O!==null&&(e&&O.alternate!==null&&P.delete(O.key===null?z:O.key),d=i(O,d,z),_===null?k=O:_.sibling=O,_=O);return e&&P.forEach(function(Se){return n(f,Se)}),Z&&Hn(f,z),k}function C(f,d,p,S){if(typeof p=="object"&&p!==null&&p.type===ot&&p.key===null&&(p=p.props.children),typeof p=="object"&&p!==null){switch(p.$$typeof){case Lr:e:{for(var k=p.key,_=d;_!==null;){if(_.key===k){if(k=p.type,k===ot){if(_.tag===7){t(f,_.sibling),d=l(_,p.props.children),d.return=f,f=d;break e}}else if(_.elementType===k||typeof k=="object"&&k!==null&&k.$$typeof===jn&&sa(k)===_.type){t(f,_.sibling),d=l(_,p.props),d.ref=Wt(f,_,p),d.return=f,f=d;break e}t(f,_);break}else n(f,_);_=_.sibling}p.type===ot?(d=Xn(p.props.children,f.mode,S,p.key),d.return=f,f=d):(S=ol(p.type,p.key,p.props,null,f.mode,S),S.ref=Wt(f,d,p),S.return=f,f=S)}return s(f);case st:e:{for(_=p.key;d!==null;){if(d.key===_)if(d.tag===4&&d.stateNode.containerInfo===p.containerInfo&&d.stateNode.implementation===p.implementation){t(f,d.sibling),d=l(d,p.children||[]),d.return=f,f=d;break e}else{t(f,d);break}else n(f,d);d=d.sibling}d=Si(p,f.mode,S),d.return=f,f=d}return s(f);case jn:return _=p._init,C(f,d,_(p._payload),S)}if(Gt(p))return w(f,d,p,S);if(Ft(p))return j(f,d,p,S);Hr(f,p)}return typeof p=="string"&&p!==""||typeof p=="number"?(p=""+p,d!==null&&d.tag===6?(t(f,d.sibling),d=l(d,p),d.return=f,f=d):(t(f,d),d=ki(p,f.mode,S),d.return=f,f=d),s(f)):t(f,d)}return C}var _t=ec(!0),nc=ec(!1),kl=Bn(null),Sl=null,ht=null,Hs=null;function Ws(){Hs=ht=Sl=null}function Qs(e){var n=kl.current;G(kl),e._currentValue=n}function es(e,n,t){for(;e!==null;){var r=e.alternate;if((e.childLanes&n)!==n?(e.childLanes|=n,r!==null&&(r.childLanes|=n)):r!==null&&(r.childLanes&n)!==n&&(r.childLanes|=n),e===t)break;e=e.return}}function St(e,n){Sl=e,Hs=ht=null,e=e.dependencies,e!==null&&e.firstContext!==null&&(e.lanes&n&&(Te=!0),e.firstContext=null)}function Ye(e){var n=e._currentValue;if(Hs!==e)if(e={context:e,memoizedValue:n,next:null},ht===null){if(Sl===null)throw Error(N(308));ht=e,Sl.dependencies={lanes:0,firstContext:e}}else ht=ht.next=e;return n}var Kn=null;function Ks(e){Kn===null?Kn=[e]:Kn.push(e)}function tc(e,n,t,r){var l=n.interleaved;return l===null?(t.next=t,Ks(n)):(t.next=l.next,l.next=t),n.interleaved=t,xn(e,r)}function xn(e,n){e.lanes|=n;var t=e.alternate;for(t!==null&&(t.lanes|=n),t=e,e=e.return;e!==null;)e.childLanes|=n,t=e.alternate,t!==null&&(t.childLanes|=n),t=e,e=e.return;return t.tag===3?t.stateNode:null}var Nn=!1;function Ys(e){e.updateQueue={baseState:e.memoizedState,firstBaseUpdate:null,lastBaseUpdate:null,shared:{pending:null,interleaved:null,lanes:0},effects:null}}function rc(e,n){e=e.updateQueue,n.updateQueue===e&&(n.updateQueue={baseState:e.baseState,firstBaseUpdate:e.firstBaseUpdate,lastBaseUpdate:e.lastBaseUpdate,shared:e.shared,effects:e.effects})}function vn(e,n){return{eventTime:e,lane:n,tag:0,payload:null,callback:null,next:null}}function $n(e,n,t){var r=e.updateQueue;if(r===null)return null;if(r=r.shared,U&2){var l=r.pending;return l===null?n.next=n:(n.next=l.next,l.next=n),r.pending=n,xn(e,t)}return l=r.interleaved,l===null?(n.next=n,Ks(r)):(n.next=l.next,l.next=n),r.interleaved=n,xn(e,t)}function nl(e,n,t){if(n=n.updateQueue,n!==null&&(n=n.shared,(t&4194240)!==0)){var r=n.lanes;r&=e.pendingLanes,t|=r,n.lanes=t,Ls(e,t)}}function oa(e,n){var t=e.updateQueue,r=e.alternate;if(r!==null&&(r=r.updateQueue,t===r)){var l=null,i=null;if(t=t.firstBaseUpdate,t!==null){do{var s={eventTime:t.eventTime,lane:t.lane,tag:t.tag,payload:t.payload,callback:t.callback,next:null};i===null?l=i=s:i=i.next=s,t=t.next}while(t!==null);i===null?l=i=n:i=i.next=n}else l=i=n;t={baseState:r.baseState,firstBaseUpdate:l,lastBaseUpdate:i,shared:r.shared,effects:r.effects},e.updateQueue=t;return}e=t.lastBaseUpdate,e===null?t.firstBaseUpdate=n:e.next=n,t.lastBaseUpdate=n}function jl(e,n,t,r){var l=e.updateQueue;Nn=!1;var i=l.firstBaseUpdate,s=l.lastBaseUpdate,a=l.shared.pending;if(a!==null){l.shared.pending=null;var u=a,c=u.next;u.next=null,s===null?i=c:s.next=c,s=u;var h=e.alternate;h!==null&&(h=h.updateQueue,a=h.lastBaseUpdate,a!==s&&(a===null?h.firstBaseUpdate=c:a.next=c,h.lastBaseUpdate=u))}if(i!==null){var v=l.baseState;s=0,h=c=u=null,a=i;do{var m=a.lane,g=a.eventTime;if((r&m)===m){h!==null&&(h=h.next={eventTime:g,lane:0,tag:a.tag,payload:a.payload,callback:a.callback,next:null});e:{var w=e,j=a;switch(m=n,g=t,j.tag){case 1:if(w=j.payload,typeof w=="function"){v=w.call(g,v,m);break e}v=w;break e;case 3:w.flags=w.flags&-65537|128;case 0:if(w=j.payload,m=typeof w=="function"?w.call(g,v,m):w,m==null)break e;v=ee({},v,m);break e;case 2:Nn=!0}}a.callback!==null&&a.lane!==0&&(e.flags|=64,m=l.effects,m===null?l.effects=[a]:m.push(a))}else g={eventTime:g,lane:m,tag:a.tag,payload:a.payload,callback:a.callback,next:null},h===null?(c=h=g,u=v):h=h.next=g,s|=m;if(a=a.next,a===null){if(a=l.shared.pending,a===null)break;m=a,a=m.next,m.next=null,l.lastBaseUpdate=m,l.shared.pending=null}}while(!0);if(h===null&&(u=v),l.baseState=u,l.firstBaseUpdate=c,l.lastBaseUpdate=h,n=l.shared.interleaved,n!==null){l=n;do s|=l.lane,l=l.next;while(l!==n)}else i===null&&(l.shared.lanes=0);et|=s,e.lanes=s,e.memoizedState=v}}function aa(e,n,t){if(e=n.effects,n.effects=null,e!==null)for(n=0;n<e.length;n++){var r=e[n],l=r.callback;if(l!==null){if(r.callback=null,r=t,typeof l!="function")throw Error(N(191,l));l.call(r)}}}var Tr={},un=Bn(Tr),yr=Bn(Tr),xr=Bn(Tr);function Yn(e){if(e===Tr)throw Error(N(174));return e}function Gs(e,n){switch(Q(xr,n),Q(yr,e),Q(un,Tr),e=n.nodeType,e){case 9:case 11:n=(n=n.documentElement)?n.namespaceURI:$i(null,"");break;default:e=e===8?n.parentNode:n,n=e.namespaceURI||null,e=e.tagName,n=$i(n,e)}G(un),Q(un,n)}function Pt(){G(un),G(yr),G(xr)}function lc(e){Yn(xr.current);var n=Yn(un.current),t=$i(n,e.type);n!==t&&(Q(yr,e),Q(un,t))}function Xs(e){yr.current===e&&(G(un),G(yr))}var q=Bn(0);function Nl(e){for(var n=e;n!==null;){if(n.tag===13){var t=n.memoizedState;if(t!==null&&(t=t.dehydrated,t===null||t.data==="$?"||t.data==="$!"))return n}else if(n.tag===19&&n.memoizedProps.revealOrder!==void 0){if(n.flags&128)return n}else if(n.child!==null){n.child.return=n,n=n.child;continue}if(n===e)break;for(;n.sibling===null;){if(n.return===null||n.return===e)return null;n=n.return}n.sibling.return=n.return,n=n.sibling}return null}var hi=[];function Js(){for(var e=0;e<hi.length;e++)hi[e]._workInProgressVersionPrimary=null;hi.length=0}var tl=kn.ReactCurrentDispatcher,vi=kn.ReactCurrentBatchConfig,bn=0,b=null,le=null,ue=null,Cl=!1,rr=!1,wr=0,Sp=0;function ye(){throw Error(N(321))}function Zs(e,n){if(n===null)return!1;for(var t=0;t<n.length&&t<e.length;t++)if(!nn(e[t],n[t]))return!1;return!0}function qs(e,n,t,r,l,i){if(bn=i,b=n,n.memoizedState=null,n.updateQueue=null,n.lanes=0,tl.current=e===null||e.memoizedState===null?Ep:_p,e=t(r,l),rr){i=0;do{if(rr=!1,wr=0,25<=i)throw Error(N(301));i+=1,ue=le=null,n.updateQueue=null,tl.current=Pp,e=t(r,l)}while(rr)}if(tl.current=El,n=le!==null&&le.next!==null,bn=0,ue=le=b=null,Cl=!1,n)throw Error(N(300));return e}function bs(){var e=wr!==0;return wr=0,e}function sn(){var e={memoizedState:null,baseState:null,baseQueue:null,queue:null,next:null};return ue===null?b.memoizedState=ue=e:ue=ue.next=e,ue}function Ge(){if(le===null){var e=b.alternate;e=e!==null?e.memoizedState:null}else e=le.next;var n=ue===null?b.memoizedState:ue.next;if(n!==null)ue=n,le=e;else{if(e===null)throw Error(N(310));le=e,e={memoizedState:le.memoizedState,baseState:le.baseState,baseQueue:le.baseQueue,queue:le.queue,next:null},ue===null?b.memoizedState=ue=e:ue=ue.next=e}return ue}function kr(e,n){return typeof n=="function"?n(e):n}function gi(e){var n=Ge(),t=n.queue;if(t===null)throw Error(N(311));t.lastRenderedReducer=e;var r=le,l=r.baseQueue,i=t.pending;if(i!==null){if(l!==null){var s=l.next;l.next=i.next,i.next=s}r.baseQueue=l=i,t.pending=null}if(l!==null){i=l.next,r=r.baseState;var a=s=null,u=null,c=i;do{var h=c.lane;if((bn&h)===h)u!==null&&(u=u.next={lane:0,action:c.action,hasEagerState:c.hasEagerState,eagerState:c.eagerState,next:null}),r=c.hasEagerState?c.eagerState:e(r,c.action);else{var v={lane:h,action:c.action,hasEagerState:c.hasEagerState,eagerState:c.eagerState,next:null};u===null?(a=u=v,s=r):u=u.next=v,b.lanes|=h,et|=h}c=c.next}while(c!==null&&c!==i);u===null?s=r:u.next=a,nn(r,n.memoizedState)||(Te=!0),n.memoizedState=r,n.baseState=s,n.baseQueue=u,t.lastRenderedState=r}if(e=t.interleaved,e!==null){l=e;do i=l.lane,b.lanes|=i,et|=i,l=l.next;while(l!==e)}else l===null&&(t.lanes=0);return[n.memoizedState,t.dispatch]}function yi(e){var n=Ge(),t=n.queue;if(t===null)throw Error(N(311));t.lastRenderedReducer=e;var r=t.dispatch,l=t.pending,i=n.memoizedState;if(l!==null){t.pending=null;var s=l=l.next;do i=e(i,s.action),s=s.next;while(s!==l);nn(i,n.memoizedState)||(Te=!0),n.memoizedState=i,n.baseQueue===null&&(n.baseState=i),t.lastRenderedState=i}return[i,r]}function ic(){}function sc(e,n){var t=b,r=Ge(),l=n(),i=!nn(r.memoizedState,l);if(i&&(r.memoizedState=l,Te=!0),r=r.queue,eo(uc.bind(null,t,r,e),[e]),r.getSnapshot!==n||i||ue!==null&&ue.memoizedState.tag&1){if(t.flags|=2048,Sr(9,ac.bind(null,t,r,l,n),void 0,null),ce===null)throw Error(N(349));bn&30||oc(t,n,l)}return l}function oc(e,n,t){e.flags|=16384,e={getSnapshot:n,value:t},n=b.updateQueue,n===null?(n={lastEffect:null,stores:null},b.updateQueue=n,n.stores=[e]):(t=n.stores,t===null?n.stores=[e]:t.push(e))}function ac(e,n,t,r){n.value=t,n.getSnapshot=r,cc(n)&&dc(e)}function uc(e,n,t){return t(function(){cc(n)&&dc(e)})}function cc(e){var n=e.getSnapshot;e=e.value;try{var t=n();return!nn(e,t)}catch{return!0}}function dc(e){var n=xn(e,1);n!==null&&en(n,e,1,-1)}function ua(e){var n=sn();return typeof e=="function"&&(e=e()),n.memoizedState=n.baseState=e,e={pending:null,interleaved:null,lanes:0,dispatch:null,lastRenderedReducer:kr,lastRenderedState:e},n.queue=e,e=e.dispatch=Cp.bind(null,b,e),[n.memoizedState,e]}function Sr(e,n,t,r){return e={tag:e,create:n,destroy:t,deps:r,next:null},n=b.updateQueue,n===null?(n={lastEffect:null,stores:null},b.updateQueue=n,n.lastEffect=e.next=e):(t=n.lastEffect,t===null?n.lastEffect=e.next=e:(r=t.next,t.next=e,e.next=r,n.lastEffect=e)),e}function fc(){return Ge().memoizedState}function rl(e,n,t,r){var l=sn();b.flags|=e,l.memoizedState=Sr(1|n,t,void 0,r===void 0?null:r)}function Ul(e,n,t,r){var l=Ge();r=r===void 0?null:r;var i=void 0;if(le!==null){var s=le.memoizedState;if(i=s.destroy,r!==null&&Zs(r,s.deps)){l.memoizedState=Sr(n,t,i,r);return}}b.flags|=e,l.memoizedState=Sr(1|n,t,i,r)}function ca(e,n){return rl(8390656,8,e,n)}function eo(e,n){return Ul(2048,8,e,n)}function pc(e,n){return Ul(4,2,e,n)}function mc(e,n){return Ul(4,4,e,n)}function hc(e,n){if(typeof n=="function")return e=e(),n(e),function(){n(null)};if(n!=null)return e=e(),n.current=e,function(){n.current=null}}function vc(e,n,t){return t=t!=null?t.concat([e]):null,Ul(4,4,hc.bind(null,n,e),t)}function no(){}function gc(e,n){var t=Ge();n=n===void 0?null:n;var r=t.memoizedState;return r!==null&&n!==null&&Zs(n,r[1])?r[0]:(t.memoizedState=[e,n],e)}function yc(e,n){var t=Ge();n=n===void 0?null:n;var r=t.memoizedState;return r!==null&&n!==null&&Zs(n,r[1])?r[0]:(e=e(),t.memoizedState=[e,n],e)}function xc(e,n,t){return bn&21?(nn(t,n)||(t=Nu(),b.lanes|=t,et|=t,e.baseState=!0),n):(e.baseState&&(e.baseState=!1,Te=!0),e.memoizedState=t)}function jp(e,n){var t=H;H=t!==0&&4>t?t:4,e(!0);var r=vi.transition;vi.transition={};try{e(!1),n()}finally{H=t,vi.transition=r}}function wc(){return Ge().memoizedState}function Np(e,n,t){var r=On(e);if(t={lane:r,action:t,hasEagerState:!1,eagerState:null,next:null},kc(e))Sc(n,t);else if(t=tc(e,n,t,r),t!==null){var l=Ne();en(t,e,r,l),jc(t,n,r)}}function Cp(e,n,t){var r=On(e),l={lane:r,action:t,hasEagerState:!1,eagerState:null,next:null};if(kc(e))Sc(n,l);else{var i=e.alternate;if(e.lanes===0&&(i===null||i.lanes===0)&&(i=n.lastRenderedReducer,i!==null))try{var s=n.lastRenderedState,a=i(s,t);if(l.hasEagerState=!0,l.eagerState=a,nn(a,s)){var u=n.interleaved;u===null?(l.next=l,Ks(n)):(l.next=u.next,u.next=l),n.interleaved=l;return}}catch{}finally{}t=tc(e,n,l,r),t!==null&&(l=Ne(),en(t,e,r,l),jc(t,n,r))}}function kc(e){var n=e.alternate;return e===b||n!==null&&n===b}function Sc(e,n){rr=Cl=!0;var t=e.pending;t===null?n.next=n:(n.next=t.next,t.next=n),e.pending=n}function jc(e,n,t){if(t&4194240){var r=n.lanes;r&=e.pendingLanes,t|=r,n.lanes=t,Ls(e,t)}}var El={readContext:Ye,useCallback:ye,useContext:ye,useEffect:ye,useImperativeHandle:ye,useInsertionEffect:ye,useLayoutEffect:ye,useMemo:ye,useReducer:ye,useRef:ye,useState:ye,useDebugValue:ye,useDeferredValue:ye,useTransition:ye,useMutableSource:ye,useSyncExternalStore:ye,useId:ye,unstable_isNewReconciler:!1},Ep={readContext:Ye,useCallback:function(e,n){return sn().memoizedState=[e,n===void 0?null:n],e},useContext:Ye,useEffect:ca,useImperativeHandle:function(e,n,t){return t=t!=null?t.concat([e]):null,rl(4194308,4,hc.bind(null,n,e),t)},useLayoutEffect:function(e,n){return rl(4194308,4,e,n)},useInsertionEffect:function(e,n){return rl(4,2,e,n)},useMemo:function(e,n){var t=sn();return n=n===void 0?null:n,e=e(),t.memoizedState=[e,n],e},useReducer:function(e,n,t){var r=sn();return n=t!==void 0?t(n):n,r.memoizedState=r.baseState=n,e={pending:null,interleaved:null,lanes:0,dispatch:null,lastRenderedReducer:e,lastRenderedState:n},r.queue=e,e=e.dispatch=Np.bind(null,b,e),[r.memoizedState,e]},useRef:function(e){var n=sn();return e={current:e},n.memoizedState=e},useState:ua,useDebugValue:no,useDeferredValue:function(e){return sn().memoizedState=e},useTransition:function(){var e=ua(!1),n=e[0];return e=jp.bind(null,e[1]),sn().memoizedState=e,[n,e]},useMutableSource:function(){},useSyncExternalStore:function(e,n,t){var r=b,l=sn();if(Z){if(t===void 0)throw Error(N(407));t=t()}else{if(t=n(),ce===null)throw Error(N(349));bn&30||oc(r,n,t)}l.memoizedState=t;var i={value:t,getSnapshot:n};return l.queue=i,ca(uc.bind(null,r,i,e),[e]),r.flags|=2048,Sr(9,ac.bind(null,r,i,t,n),void 0,null),t},useId:function(){var e=sn(),n=ce.identifierPrefix;if(Z){var t=mn,r=pn;t=(r&~(1<<32-be(r)-1)).toString(32)+t,n=":"+n+"R"+t,t=wr++,0<t&&(n+="H"+t.toString(32)),n+=":"}else t=Sp++,n=":"+n+"r"+t.toString(32)+":";return e.memoizedState=n},unstable_isNewReconciler:!1},_p={readContext:Ye,useCallback:gc,useContext:Ye,useEffect:eo,useImperativeHandle:vc,useInsertionEffect:pc,useLayoutEffect:mc,useMemo:yc,useReducer:gi,useRef:fc,useState:function(){return gi(kr)},useDebugValue:no,useDeferredValue:function(e){var n=Ge();return xc(n,le.memoizedState,e)},useTransition:function(){var e=gi(kr)[0],n=Ge().memoizedState;return[e,n]},useMutableSource:ic,useSyncExternalStore:sc,useId:wc,unstable_isNewReconciler:!1},Pp={readContext:Ye,useCallback:gc,useContext:Ye,useEffect:eo,useImperativeHandle:vc,useInsertionEffect:pc,useLayoutEffect:mc,useMemo:yc,useReducer:yi,useRef:fc,useState:function(){return yi(kr)},useDebugValue:no,useDeferredValue:function(e){var n=Ge();return le===null?n.memoizedState=e:xc(n,le.memoizedState,e)},useTransition:function(){var e=yi(kr)[0],n=Ge().memoizedState;return[e,n]},useMutableSource:ic,useSyncExternalStore:sc,useId:wc,unstable_isNewReconciler:!1};function Je(e,n){if(e&&e.defaultProps){n=ee({},n),e=e.defaultProps;for(var t in e)n[t]===void 0&&(n[t]=e[t]);return n}return n}function ns(e,n,t,r){n=e.memoizedState,t=t(r,n),t=t==null?n:ee({},n,t),e.memoizedState=t,e.lanes===0&&(e.updateQueue.baseState=t)}var Bl={isMounted:function(e){return(e=e._reactInternals)?rt(e)===e:!1},enqueueSetState:function(e,n,t){e=e._reactInternals;var r=Ne(),l=On(e),i=vn(r,l);i.payload=n,t!=null&&(i.callback=t),n=$n(e,i,l),n!==null&&(en(n,e,l,r),nl(n,e,l))},enqueueReplaceState:function(e,n,t){e=e._reactInternals;var r=Ne(),l=On(e),i=vn(r,l);i.tag=1,i.payload=n,t!=null&&(i.callback=t),n=$n(e,i,l),n!==null&&(en(n,e,l,r),nl(n,e,l))},enqueueForceUpdate:function(e,n){e=e._reactInternals;var t=Ne(),r=On(e),l=vn(t,r);l.tag=2,n!=null&&(l.callback=n),n=$n(e,l,r),n!==null&&(en(n,e,r,t),nl(n,e,r))}};function da(e,n,t,r,l,i,s){return e=e.stateNode,typeof e.shouldComponentUpdate=="function"?e.shouldComponentUpdate(r,i,s):n.prototype&&n.prototype.isPureReactComponent?!mr(t,r)||!mr(l,i):!0}function Nc(e,n,t){var r=!1,l=Fn,i=n.contextType;return typeof i=="object"&&i!==null?i=Ye(i):(l=Me(n)?Zn:ke.current,r=n.contextTypes,i=(r=r!=null)?Ct(e,l):Fn),n=new n(t,i),e.memoizedState=n.state!==null&&n.state!==void 0?n.state:null,n.updater=Bl,e.stateNode=n,n._reactInternals=e,r&&(e=e.stateNode,e.__reactInternalMemoizedUnmaskedChildContext=l,e.__reactInternalMemoizedMaskedChildContext=i),n}function fa(e,n,t,r){e=n.state,typeof n.componentWillReceiveProps=="function"&&n.componentWillReceiveProps(t,r),typeof n.UNSAFE_componentWillReceiveProps=="function"&&n.UNSAFE_componentWillReceiveProps(t,r),n.state!==e&&Bl.enqueueReplaceState(n,n.state,null)}function ts(e,n,t,r){var l=e.stateNode;l.props=t,l.state=e.memoizedState,l.refs={},Ys(e);var i=n.contextType;typeof i=="object"&&i!==null?l.context=Ye(i):(i=Me(n)?Zn:ke.current,l.context=Ct(e,i)),l.state=e.memoizedState,i=n.getDerivedStateFromProps,typeof i=="function"&&(ns(e,n,i,t),l.state=e.memoizedState),typeof n.getDerivedStateFromProps=="function"||typeof l.getSnapshotBeforeUpdate=="function"||typeof l.UNSAFE_componentWillMount!="function"&&typeof l.componentWillMount!="function"||(n=l.state,typeof l.componentWillMount=="function"&&l.componentWillMount(),typeof l.UNSAFE_componentWillMount=="function"&&l.UNSAFE_componentWillMount(),n!==l.state&&Bl.enqueueReplaceState(l,l.state,null),jl(e,t,l,r),l.state=e.memoizedState),typeof l.componentDidMount=="function"&&(e.flags|=4194308)}function Tt(e,n){try{var t="",r=n;do t+=nf(r),r=r.return;while(r);var l=t}catch(i){l=`
Error generating stack: `+i.message+`
`+i.stack}return{value:e,source:n,stack:l,digest:null}}function xi(e,n,t){return{value:e,source:null,stack:t??null,digest:n??null}}function rs(e,n){try{console.error(n.value)}catch(t){setTimeout(function(){throw t})}}var Tp=typeof WeakMap=="function"?WeakMap:Map;function Cc(e,n,t){t=vn(-1,t),t.tag=3,t.payload={element:null};var r=n.value;return t.callback=function(){Pl||(Pl=!0,ps=r),rs(e,n)},t}function Ec(e,n,t){t=vn(-1,t),t.tag=3;var r=e.type.getDerivedStateFromError;if(typeof r=="function"){var l=n.value;t.payload=function(){return r(l)},t.callback=function(){rs(e,n)}}var i=e.stateNode;return i!==null&&typeof i.componentDidCatch=="function"&&(t.callback=function(){rs(e,n),typeof r!="function"&&(Rn===null?Rn=new Set([this]):Rn.add(this));var s=n.stack;this.componentDidCatch(n.value,{componentStack:s!==null?s:""})}),t}function pa(e,n,t){var r=e.pingCache;if(r===null){r=e.pingCache=new Tp;var l=new Set;r.set(n,l)}else l=r.get(n),l===void 0&&(l=new Set,r.set(n,l));l.has(t)||(l.add(t),e=Hp.bind(null,e,n,t),n.then(e,e))}function ma(e){do{var n;if((n=e.tag===13)&&(n=e.memoizedState,n=n!==null?n.dehydrated!==null:!0),n)return e;e=e.return}while(e!==null);return null}function ha(e,n,t,r,l){return e.mode&1?(e.flags|=65536,e.lanes=l,e):(e===n?e.flags|=65536:(e.flags|=128,t.flags|=131072,t.flags&=-52805,t.tag===1&&(t.alternate===null?t.tag=17:(n=vn(-1,1),n.tag=2,$n(t,n,1))),t.lanes|=1),e)}var zp=kn.ReactCurrentOwner,Te=!1;function je(e,n,t,r){n.child=e===null?nc(n,null,t,r):_t(n,e.child,t,r)}function va(e,n,t,r,l){t=t.render;var i=n.ref;return St(n,l),r=qs(e,n,t,r,i,l),t=bs(),e!==null&&!Te?(n.updateQueue=e.updateQueue,n.flags&=-2053,e.lanes&=~l,wn(e,n,l)):(Z&&t&&Us(n),n.flags|=1,je(e,n,r,l),n.child)}function ga(e,n,t,r,l){if(e===null){var i=t.type;return typeof i=="function"&&!uo(i)&&i.defaultProps===void 0&&t.compare===null&&t.defaultProps===void 0?(n.tag=15,n.type=i,_c(e,n,i,r,l)):(e=ol(t.type,null,r,n,n.mode,l),e.ref=n.ref,e.return=n,n.child=e)}if(i=e.child,!(e.lanes&l)){var s=i.memoizedProps;if(t=t.compare,t=t!==null?t:mr,t(s,r)&&e.ref===n.ref)return wn(e,n,l)}return n.flags|=1,e=Dn(i,r),e.ref=n.ref,e.return=n,n.child=e}function _c(e,n,t,r,l){if(e!==null){var i=e.memoizedProps;if(mr(i,r)&&e.ref===n.ref)if(Te=!1,n.pendingProps=r=i,(e.lanes&l)!==0)e.flags&131072&&(Te=!0);else return n.lanes=e.lanes,wn(e,n,l)}return ls(e,n,t,r,l)}function Pc(e,n,t){var r=n.pendingProps,l=r.children,i=e!==null?e.memoizedState:null;if(r.mode==="hidden")if(!(n.mode&1))n.memoizedState={baseLanes:0,cachePool:null,transitions:null},Q(gt,$e),$e|=t;else{if(!(t&1073741824))return e=i!==null?i.baseLanes|t:t,n.lanes=n.childLanes=1073741824,n.memoizedState={baseLanes:e,cachePool:null,transitions:null},n.updateQueue=null,Q(gt,$e),$e|=e,null;n.memoizedState={baseLanes:0,cachePool:null,transitions:null},r=i!==null?i.baseLanes:t,Q(gt,$e),$e|=r}else i!==null?(r=i.baseLanes|t,n.memoizedState=null):r=t,Q(gt,$e),$e|=r;return je(e,n,l,t),n.child}function Tc(e,n){var t=n.ref;(e===null&&t!==null||e!==null&&e.ref!==t)&&(n.flags|=512,n.flags|=2097152)}function ls(e,n,t,r,l){var i=Me(t)?Zn:ke.current;return i=Ct(n,i),St(n,l),t=qs(e,n,t,r,i,l),r=bs(),e!==null&&!Te?(n.updateQueue=e.updateQueue,n.flags&=-2053,e.lanes&=~l,wn(e,n,l)):(Z&&r&&Us(n),n.flags|=1,je(e,n,t,l),n.child)}function ya(e,n,t,r,l){if(Me(t)){var i=!0;yl(n)}else i=!1;if(St(n,l),n.stateNode===null)ll(e,n),Nc(n,t,r),ts(n,t,r,l),r=!0;else if(e===null){var s=n.stateNode,a=n.memoizedProps;s.props=a;var u=s.context,c=t.contextType;typeof c=="object"&&c!==null?c=Ye(c):(c=Me(t)?Zn:ke.current,c=Ct(n,c));var h=t.getDerivedStateFromProps,v=typeof h=="function"||typeof s.getSnapshotBeforeUpdate=="function";v||typeof s.UNSAFE_componentWillReceiveProps!="function"&&typeof s.componentWillReceiveProps!="function"||(a!==r||u!==c)&&fa(n,s,r,c),Nn=!1;var m=n.memoizedState;s.state=m,jl(n,r,s,l),u=n.memoizedState,a!==r||m!==u||ze.current||Nn?(typeof h=="function"&&(ns(n,t,h,r),u=n.memoizedState),(a=Nn||da(n,t,a,r,m,u,c))?(v||typeof s.UNSAFE_componentWillMount!="function"&&typeof s.componentWillMount!="function"||(typeof s.componentWillMount=="function"&&s.componentWillMount(),typeof s.UNSAFE_componentWillMount=="function"&&s.UNSAFE_componentWillMount()),typeof s.componentDidMount=="function"&&(n.flags|=4194308)):(typeof s.componentDidMount=="function"&&(n.flags|=4194308),n.memoizedProps=r,n.memoizedState=u),s.props=r,s.state=u,s.context=c,r=a):(typeof s.componentDidMount=="function"&&(n.flags|=4194308),r=!1)}else{s=n.stateNode,rc(e,n),a=n.memoizedProps,c=n.type===n.elementType?a:Je(n.type,a),s.props=c,v=n.pendingProps,m=s.context,u=t.contextType,typeof u=="object"&&u!==null?u=Ye(u):(u=Me(t)?Zn:ke.current,u=Ct(n,u));var g=t.getDerivedStateFromProps;(h=typeof g=="function"||typeof s.getSnapshotBeforeUpdate=="function")||typeof s.UNSAFE_componentWillReceiveProps!="function"&&typeof s.componentWillReceiveProps!="function"||(a!==v||m!==u)&&fa(n,s,r,u),Nn=!1,m=n.memoizedState,s.state=m,jl(n,r,s,l);var w=n.memoizedState;a!==v||m!==w||ze.current||Nn?(typeof g=="function"&&(ns(n,t,g,r),w=n.memoizedState),(c=Nn||da(n,t,c,r,m,w,u)||!1)?(h||typeof s.UNSAFE_componentWillUpdate!="function"&&typeof s.componentWillUpdate!="function"||(typeof s.componentWillUpdate=="function"&&s.componentWillUpdate(r,w,u),typeof s.UNSAFE_componentWillUpdate=="function"&&s.UNSAFE_componentWillUpdate(r,w,u)),typeof s.componentDidUpdate=="function"&&(n.flags|=4),typeof s.getSnapshotBeforeUpdate=="function"&&(n.flags|=1024)):(typeof s.componentDidUpdate!="function"||a===e.memoizedProps&&m===e.memoizedState||(n.flags|=4),typeof s.getSnapshotBeforeUpdate!="function"||a===e.memoizedProps&&m===e.memoizedState||(n.flags|=1024),n.memoizedProps=r,n.memoizedState=w),s.props=r,s.state=w,s.context=u,r=c):(typeof s.componentDidUpdate!="function"||a===e.memoizedProps&&m===e.memoizedState||(n.flags|=4),typeof s.getSnapshotBeforeUpdate!="function"||a===e.memoizedProps&&m===e.memoizedState||(n.flags|=1024),r=!1)}return is(e,n,t,r,i,l)}function is(e,n,t,r,l,i){Tc(e,n);var s=(n.flags&128)!==0;if(!r&&!s)return l&&ra(n,t,!1),wn(e,n,i);r=n.stateNode,zp.current=n;var a=s&&typeof t.getDerivedStateFromError!="function"?null:r.render();return n.flags|=1,e!==null&&s?(n.child=_t(n,e.child,null,i),n.child=_t(n,null,a,i)):je(e,n,a,i),n.memoizedState=r.state,l&&ra(n,t,!0),n.child}function zc(e){var n=e.stateNode;n.pendingContext?ta(e,n.pendingContext,n.pendingContext!==n.context):n.context&&ta(e,n.context,!1),Gs(e,n.containerInfo)}function xa(e,n,t,r,l){return Et(),Vs(l),n.flags|=256,je(e,n,t,r),n.child}var ss={dehydrated:null,treeContext:null,retryLane:0};function os(e){return{baseLanes:e,cachePool:null,transitions:null}}function Mc(e,n,t){var r=n.pendingProps,l=q.current,i=!1,s=(n.flags&128)!==0,a;if((a=s)||(a=e!==null&&e.memoizedState===null?!1:(l&2)!==0),a?(i=!0,n.flags&=-129):(e===null||e.memoizedState!==null)&&(l|=1),Q(q,l&1),e===null)return bi(n),e=n.memoizedState,e!==null&&(e=e.dehydrated,e!==null)?(n.mode&1?e.data==="$!"?n.lanes=8:n.lanes=1073741824:n.lanes=1,null):(s=r.children,e=r.fallback,i?(r=n.mode,i=n.child,s={mode:"hidden",children:s},!(r&1)&&i!==null?(i.childLanes=0,i.pendingProps=s):i=Wl(s,r,0,null),e=Xn(e,r,t,null),i.return=n,e.return=n,i.sibling=e,n.child=i,n.child.memoizedState=os(t),n.memoizedState=ss,e):to(n,s));if(l=e.memoizedState,l!==null&&(a=l.dehydrated,a!==null))return Mp(e,n,s,r,a,l,t);if(i){i=r.fallback,s=n.mode,l=e.child,a=l.sibling;var u={mode:"hidden",children:r.children};return!(s&1)&&n.child!==l?(r=n.child,r.childLanes=0,r.pendingProps=u,n.deletions=null):(r=Dn(l,u),r.subtreeFlags=l.subtreeFlags&14680064),a!==null?i=Dn(a,i):(i=Xn(i,s,t,null),i.flags|=2),i.return=n,r.return=n,r.sibling=i,n.child=r,r=i,i=n.child,s=e.child.memoizedState,s=s===null?os(t):{baseLanes:s.baseLanes|t,cachePool:null,transitions:s.transitions},i.memoizedState=s,i.childLanes=e.childLanes&~t,n.memoizedState=ss,r}return i=e.child,e=i.sibling,r=Dn(i,{mode:"visible",children:r.children}),!(n.mode&1)&&(r.lanes=t),r.return=n,r.sibling=null,e!==null&&(t=n.deletions,t===null?(n.deletions=[e],n.flags|=16):t.push(e)),n.child=r,n.memoizedState=null,r}function to(e,n){return n=Wl({mode:"visible",children:n},e.mode,0,null),n.return=e,e.child=n}function Wr(e,n,t,r){return r!==null&&Vs(r),_t(n,e.child,null,t),e=to(n,n.pendingProps.children),e.flags|=2,n.memoizedState=null,e}function Mp(e,n,t,r,l,i,s){if(t)return n.flags&256?(n.flags&=-257,r=xi(Error(N(422))),Wr(e,n,s,r)):n.memoizedState!==null?(n.child=e.child,n.flags|=128,null):(i=r.fallback,l=n.mode,r=Wl({mode:"visible",children:r.children},l,0,null),i=Xn(i,l,s,null),i.flags|=2,r.return=n,i.return=n,r.sibling=i,n.child=r,n.mode&1&&_t(n,e.child,null,s),n.child.memoizedState=os(s),n.memoizedState=ss,i);if(!(n.mode&1))return Wr(e,n,s,null);if(l.data==="$!"){if(r=l.nextSibling&&l.nextSibling.dataset,r)var a=r.dgst;return r=a,i=Error(N(419)),r=xi(i,r,void 0),Wr(e,n,s,r)}if(a=(s&e.childLanes)!==0,Te||a){if(r=ce,r!==null){switch(s&-s){case 4:l=2;break;case 16:l=8;break;case 64:case 128:case 256:case 512:case 1024:case 2048:case 4096:case 8192:case 16384:case 32768:case 65536:case 131072:case 262144:case 524288:case 1048576:case 2097152:case 4194304:case 8388608:case 16777216:case 33554432:case 67108864:l=32;break;case 536870912:l=268435456;break;default:l=0}l=l&(r.suspendedLanes|s)?0:l,l!==0&&l!==i.retryLane&&(i.retryLane=l,xn(e,l),en(r,e,l,-1))}return ao(),r=xi(Error(N(421))),Wr(e,n,s,r)}return l.data==="$?"?(n.flags|=128,n.child=e.child,n=Wp.bind(null,e),l._reactRetry=n,null):(e=i.treeContext,Re=In(l.nextSibling),Oe=n,Z=!0,qe=null,e!==null&&(He[We++]=pn,He[We++]=mn,He[We++]=qn,pn=e.id,mn=e.overflow,qn=n),n=to(n,r.children),n.flags|=4096,n)}function wa(e,n,t){e.lanes|=n;var r=e.alternate;r!==null&&(r.lanes|=n),es(e.return,n,t)}function wi(e,n,t,r,l){var i=e.memoizedState;i===null?e.memoizedState={isBackwards:n,rendering:null,renderingStartTime:0,last:r,tail:t,tailMode:l}:(i.isBackwards=n,i.rendering=null,i.renderingStartTime=0,i.last=r,i.tail=t,i.tailMode=l)}function Lc(e,n,t){var r=n.pendingProps,l=r.revealOrder,i=r.tail;if(je(e,n,r.children,t),r=q.current,r&2)r=r&1|2,n.flags|=128;else{if(e!==null&&e.flags&128)e:for(e=n.child;e!==null;){if(e.tag===13)e.memoizedState!==null&&wa(e,t,n);else if(e.tag===19)wa(e,t,n);else if(e.child!==null){e.child.return=e,e=e.child;continue}if(e===n)break e;for(;e.sibling===null;){if(e.return===null||e.return===n)break e;e=e.return}e.sibling.return=e.return,e=e.sibling}r&=1}if(Q(q,r),!(n.mode&1))n.memoizedState=null;else switch(l){case"forwards":for(t=n.child,l=null;t!==null;)e=t.alternate,e!==null&&Nl(e)===null&&(l=t),t=t.sibling;t=l,t===null?(l=n.child,n.child=null):(l=t.sibling,t.sibling=null),wi(n,!1,l,t,i);break;case"backwards":for(t=null,l=n.child,n.child=null;l!==null;){if(e=l.alternate,e!==null&&Nl(e)===null){n.child=l;break}e=l.sibling,l.sibling=t,t=l,l=e}wi(n,!0,t,null,i);break;case"together":wi(n,!1,null,null,void 0);break;default:n.memoizedState=null}return n.child}function ll(e,n){!(n.mode&1)&&e!==null&&(e.alternate=null,n.alternate=null,n.flags|=2)}function wn(e,n,t){if(e!==null&&(n.dependencies=e.dependencies),et|=n.lanes,!(t&n.childLanes))return null;if(e!==null&&n.child!==e.child)throw Error(N(153));if(n.child!==null){for(e=n.child,t=Dn(e,e.pendingProps),n.child=t,t.return=n;e.sibling!==null;)e=e.sibling,t=t.sibling=Dn(e,e.pendingProps),t.return=n;t.sibling=null}return n.child}function Lp(e,n,t){switch(n.tag){case 3:zc(n),Et();break;case 5:lc(n);break;case 1:Me(n.type)&&yl(n);break;case 4:Gs(n,n.stateNode.containerInfo);break;case 10:var r=n.type._context,l=n.memoizedProps.value;Q(kl,r._currentValue),r._currentValue=l;break;case 13:if(r=n.memoizedState,r!==null)return r.dehydrated!==null?(Q(q,q.current&1),n.flags|=128,null):t&n.child.childLanes?Mc(e,n,t):(Q(q,q.current&1),e=wn(e,n,t),e!==null?e.sibling:null);Q(q,q.current&1);break;case 19:if(r=(t&n.childLanes)!==0,e.flags&128){if(r)return Lc(e,n,t);n.flags|=128}if(l=n.memoizedState,l!==null&&(l.rendering=null,l.tail=null,l.lastEffect=null),Q(q,q.current),r)break;return null;case 22:case 23:return n.lanes=0,Pc(e,n,t)}return wn(e,n,t)}var Ic,as,$c,Rc;Ic=function(e,n){for(var t=n.child;t!==null;){if(t.tag===5||t.tag===6)e.appendChild(t.stateNode);else if(t.tag!==4&&t.child!==null){t.child.return=t,t=t.child;continue}if(t===n)break;for(;t.sibling===null;){if(t.return===null||t.return===n)return;t=t.return}t.sibling.return=t.return,t=t.sibling}};as=function(){};$c=function(e,n,t,r){var l=e.memoizedProps;if(l!==r){e=n.stateNode,Yn(un.current);var i=null;switch(t){case"input":l=zi(e,l),r=zi(e,r),i=[];break;case"select":l=ee({},l,{value:void 0}),r=ee({},r,{value:void 0}),i=[];break;case"textarea":l=Ii(e,l),r=Ii(e,r),i=[];break;default:typeof l.onClick!="function"&&typeof r.onClick=="function"&&(e.onclick=vl)}Ri(t,r);var s;t=null;for(c in l)if(!r.hasOwnProperty(c)&&l.hasOwnProperty(c)&&l[c]!=null)if(c==="style"){var a=l[c];for(s in a)a.hasOwnProperty(s)&&(t||(t={}),t[s]="")}else c!=="dangerouslySetInnerHTML"&&c!=="children"&&c!=="suppressContentEditableWarning"&&c!=="suppressHydrationWarning"&&c!=="autoFocus"&&(or.hasOwnProperty(c)?i||(i=[]):(i=i||[]).push(c,null));for(c in r){var u=r[c];if(a=l?.[c],r.hasOwnProperty(c)&&u!==a&&(u!=null||a!=null))if(c==="style")if(a){for(s in a)!a.hasOwnProperty(s)||u&&u.hasOwnProperty(s)||(t||(t={}),t[s]="");for(s in u)u.hasOwnProperty(s)&&a[s]!==u[s]&&(t||(t={}),t[s]=u[s])}else t||(i||(i=[]),i.push(c,t)),t=u;else c==="dangerouslySetInnerHTML"?(u=u?u.__html:void 0,a=a?a.__html:void 0,u!=null&&a!==u&&(i=i||[]).push(c,u)):c==="children"?typeof u!="string"&&typeof u!="number"||(i=i||[]).push(c,""+u):c!=="suppressContentEditableWarning"&&c!=="suppressHydrationWarning"&&(or.hasOwnProperty(c)?(u!=null&&c==="onScroll"&&Y("scroll",e),i||a===u||(i=[])):(i=i||[]).push(c,u))}t&&(i=i||[]).push("style",t);var c=i;(n.updateQueue=c)&&(n.flags|=4)}};Rc=function(e,n,t,r){t!==r&&(n.flags|=4)};function Qt(e,n){if(!Z)switch(e.tailMode){case"hidden":n=e.tail;for(var t=null;n!==null;)n.alternate!==null&&(t=n),n=n.sibling;t===null?e.tail=null:t.sibling=null;break;case"collapsed":t=e.tail;for(var r=null;t!==null;)t.alternate!==null&&(r=t),t=t.sibling;r===null?n||e.tail===null?e.tail=null:e.tail.sibling=null:r.sibling=null}}function xe(e){var n=e.alternate!==null&&e.alternate.child===e.child,t=0,r=0;if(n)for(var l=e.child;l!==null;)t|=l.lanes|l.childLanes,r|=l.subtreeFlags&14680064,r|=l.flags&14680064,l.return=e,l=l.sibling;else for(l=e.child;l!==null;)t|=l.lanes|l.childLanes,r|=l.subtreeFlags,r|=l.flags,l.return=e,l=l.sibling;return e.subtreeFlags|=r,e.childLanes=t,n}function Ip(e,n,t){var r=n.pendingProps;switch(Bs(n),n.tag){case 2:case 16:case 15:case 0:case 11:case 7:case 8:case 12:case 9:case 14:return xe(n),null;case 1:return Me(n.type)&&gl(),xe(n),null;case 3:return r=n.stateNode,Pt(),G(ze),G(ke),Js(),r.pendingContext&&(r.context=r.pendingContext,r.pendingContext=null),(e===null||e.child===null)&&(Vr(n)?n.flags|=4:e===null||e.memoizedState.isDehydrated&&!(n.flags&256)||(n.flags|=1024,qe!==null&&(vs(qe),qe=null))),as(e,n),xe(n),null;case 5:Xs(n);var l=Yn(xr.current);if(t=n.type,e!==null&&n.stateNode!=null)$c(e,n,t,r,l),e.ref!==n.ref&&(n.flags|=512,n.flags|=2097152);else{if(!r){if(n.stateNode===null)throw Error(N(166));return xe(n),null}if(e=Yn(un.current),Vr(n)){r=n.stateNode,t=n.type;var i=n.memoizedProps;switch(r[on]=n,r[gr]=i,e=(n.mode&1)!==0,t){case"dialog":Y("cancel",r),Y("close",r);break;case"iframe":case"object":case"embed":Y("load",r);break;case"video":case"audio":for(l=0;l<Jt.length;l++)Y(Jt[l],r);break;case"source":Y("error",r);break;case"img":case"image":case"link":Y("error",r),Y("load",r);break;case"details":Y("toggle",r);break;case"input":To(r,i),Y("invalid",r);break;case"select":r._wrapperState={wasMultiple:!!i.multiple},Y("invalid",r);break;case"textarea":Mo(r,i),Y("invalid",r)}Ri(t,i),l=null;for(var s in i)if(i.hasOwnProperty(s)){var a=i[s];s==="children"?typeof a=="string"?r.textContent!==a&&(i.suppressHydrationWarning!==!0&&Br(r.textContent,a,e),l=["children",a]):typeof a=="number"&&r.textContent!==""+a&&(i.suppressHydrationWarning!==!0&&Br(r.textContent,a,e),l=["children",""+a]):or.hasOwnProperty(s)&&a!=null&&s==="onScroll"&&Y("scroll",r)}switch(t){case"input":Ir(r),zo(r,i,!0);break;case"textarea":Ir(r),Lo(r);break;case"select":case"option":break;default:typeof i.onClick=="function"&&(r.onclick=vl)}r=l,n.updateQueue=r,r!==null&&(n.flags|=4)}else{s=l.nodeType===9?l:l.ownerDocument,e==="http://www.w3.org/1999/xhtml"&&(e=uu(t)),e==="http://www.w3.org/1999/xhtml"?t==="script"?(e=s.createElement("div"),e.innerHTML="<script><\/script>",e=e.removeChild(e.firstChild)):typeof r.is=="string"?e=s.createElement(t,{is:r.is}):(e=s.createElement(t),t==="select"&&(s=e,r.multiple?s.multiple=!0:r.size&&(s.size=r.size))):e=s.createElementNS(e,t),e[on]=n,e[gr]=r,Ic(e,n,!1,!1),n.stateNode=e;e:{switch(s=Oi(t,r),t){case"dialog":Y("cancel",e),Y("close",e),l=r;break;case"iframe":case"object":case"embed":Y("load",e),l=r;break;case"video":case"audio":for(l=0;l<Jt.length;l++)Y(Jt[l],e);l=r;break;case"source":Y("error",e),l=r;break;case"img":case"image":case"link":Y("error",e),Y("load",e),l=r;break;case"details":Y("toggle",e),l=r;break;case"input":To(e,r),l=zi(e,r),Y("invalid",e);break;case"option":l=r;break;case"select":e._wrapperState={wasMultiple:!!r.multiple},l=ee({},r,{value:void 0}),Y("invalid",e);break;case"textarea":Mo(e,r),l=Ii(e,r),Y("invalid",e);break;default:l=r}Ri(t,l),a=l;for(i in a)if(a.hasOwnProperty(i)){var u=a[i];i==="style"?fu(e,u):i==="dangerouslySetInnerHTML"?(u=u?u.__html:void 0,u!=null&&cu(e,u)):i==="children"?typeof u=="string"?(t!=="textarea"||u!=="")&&ar(e,u):typeof u=="number"&&ar(e,""+u):i!=="suppressContentEditableWarning"&&i!=="suppressHydrationWarning"&&i!=="autoFocus"&&(or.hasOwnProperty(i)?u!=null&&i==="onScroll"&&Y("scroll",e):u!=null&&Es(e,i,u,s))}switch(t){case"input":Ir(e),zo(e,r,!1);break;case"textarea":Ir(e),Lo(e);break;case"option":r.value!=null&&e.setAttribute("value",""+An(r.value));break;case"select":e.multiple=!!r.multiple,i=r.value,i!=null?yt(e,!!r.multiple,i,!1):r.defaultValue!=null&&yt(e,!!r.multiple,r.defaultValue,!0);break;default:typeof l.onClick=="function"&&(e.onclick=vl)}switch(t){case"button":case"input":case"select":case"textarea":r=!!r.autoFocus;break e;case"img":r=!0;break e;default:r=!1}}r&&(n.flags|=4)}n.ref!==null&&(n.flags|=512,n.flags|=2097152)}return xe(n),null;case 6:if(e&&n.stateNode!=null)Rc(e,n,e.memoizedProps,r);else{if(typeof r!="string"&&n.stateNode===null)throw Error(N(166));if(t=Yn(xr.current),Yn(un.current),Vr(n)){if(r=n.stateNode,t=n.memoizedProps,r[on]=n,(i=r.nodeValue!==t)&&(e=Oe,e!==null))switch(e.tag){case 3:Br(r.nodeValue,t,(e.mode&1)!==0);break;case 5:e.memoizedProps.suppressHydrationWarning!==!0&&Br(r.nodeValue,t,(e.mode&1)!==0)}i&&(n.flags|=4)}else r=(t.nodeType===9?t:t.ownerDocument).createTextNode(r),r[on]=n,n.stateNode=r}return xe(n),null;case 13:if(G(q),r=n.memoizedState,e===null||e.memoizedState!==null&&e.memoizedState.dehydrated!==null){if(Z&&Re!==null&&n.mode&1&&!(n.flags&128))bu(),Et(),n.flags|=98560,i=!1;else if(i=Vr(n),r!==null&&r.dehydrated!==null){if(e===null){if(!i)throw Error(N(318));if(i=n.memoizedState,i=i!==null?i.dehydrated:null,!i)throw Error(N(317));i[on]=n}else Et(),!(n.flags&128)&&(n.memoizedState=null),n.flags|=4;xe(n),i=!1}else qe!==null&&(vs(qe),qe=null),i=!0;if(!i)return n.flags&65536?n:null}return n.flags&128?(n.lanes=t,n):(r=r!==null,r!==(e!==null&&e.memoizedState!==null)&&r&&(n.child.flags|=8192,n.mode&1&&(e===null||q.current&1?ie===0&&(ie=3):ao())),n.updateQueue!==null&&(n.flags|=4),xe(n),null);case 4:return Pt(),as(e,n),e===null&&hr(n.stateNode.containerInfo),xe(n),null;case 10:return Qs(n.type._context),xe(n),null;case 17:return Me(n.type)&&gl(),xe(n),null;case 19:if(G(q),i=n.memoizedState,i===null)return xe(n),null;if(r=(n.flags&128)!==0,s=i.rendering,s===null)if(r)Qt(i,!1);else{if(ie!==0||e!==null&&e.flags&128)for(e=n.child;e!==null;){if(s=Nl(e),s!==null){for(n.flags|=128,Qt(i,!1),r=s.updateQueue,r!==null&&(n.updateQueue=r,n.flags|=4),n.subtreeFlags=0,r=t,t=n.child;t!==null;)i=t,e=r,i.flags&=14680066,s=i.alternate,s===null?(i.childLanes=0,i.lanes=e,i.child=null,i.subtreeFlags=0,i.memoizedProps=null,i.memoizedState=null,i.updateQueue=null,i.dependencies=null,i.stateNode=null):(i.childLanes=s.childLanes,i.lanes=s.lanes,i.child=s.child,i.subtreeFlags=0,i.deletions=null,i.memoizedProps=s.memoizedProps,i.memoizedState=s.memoizedState,i.updateQueue=s.updateQueue,i.type=s.type,e=s.dependencies,i.dependencies=e===null?null:{lanes:e.lanes,firstContext:e.firstContext}),t=t.sibling;return Q(q,q.current&1|2),n.child}e=e.sibling}i.tail!==null&&te()>zt&&(n.flags|=128,r=!0,Qt(i,!1),n.lanes=4194304)}else{if(!r)if(e=Nl(s),e!==null){if(n.flags|=128,r=!0,t=e.updateQueue,t!==null&&(n.updateQueue=t,n.flags|=4),Qt(i,!0),i.tail===null&&i.tailMode==="hidden"&&!s.alternate&&!Z)return xe(n),null}else 2*te()-i.renderingStartTime>zt&&t!==1073741824&&(n.flags|=128,r=!0,Qt(i,!1),n.lanes=4194304);i.isBackwards?(s.sibling=n.child,n.child=s):(t=i.last,t!==null?t.sibling=s:n.child=s,i.last=s)}return i.tail!==null?(n=i.tail,i.rendering=n,i.tail=n.sibling,i.renderingStartTime=te(),n.sibling=null,t=q.current,Q(q,r?t&1|2:t&1),n):(xe(n),null);case 22:case 23:return oo(),r=n.memoizedState!==null,e!==null&&e.memoizedState!==null!==r&&(n.flags|=8192),r&&n.mode&1?$e&1073741824&&(xe(n),n.subtreeFlags&6&&(n.flags|=8192)):xe(n),null;case 24:return null;case 25:return null}throw Error(N(156,n.tag))}function $p(e,n){switch(Bs(n),n.tag){case 1:return Me(n.type)&&gl(),e=n.flags,e&65536?(n.flags=e&-65537|128,n):null;case 3:return Pt(),G(ze),G(ke),Js(),e=n.flags,e&65536&&!(e&128)?(n.flags=e&-65537|128,n):null;case 5:return Xs(n),null;case 13:if(G(q),e=n.memoizedState,e!==null&&e.dehydrated!==null){if(n.alternate===null)throw Error(N(340));Et()}return e=n.flags,e&65536?(n.flags=e&-65537|128,n):null;case 19:return G(q),null;case 4:return Pt(),null;case 10:return Qs(n.type._context),null;case 22:case 23:return oo(),null;case 24:return null;default:return null}}var Qr=!1,we=!1,Rp=typeof WeakSet=="function"?WeakSet:Set,T=null;function vt(e,n){var t=e.ref;if(t!==null)if(typeof t=="function")try{t(null)}catch(r){ne(e,n,r)}else t.current=null}function us(e,n,t){try{t()}catch(r){ne(e,n,r)}}var ka=!1;function Op(e,n){if(Ki=pl,e=Uu(),Fs(e)){if("selectionStart"in e)var t={start:e.selectionStart,end:e.selectionEnd};else e:{t=(t=e.ownerDocument)&&t.defaultView||window;var r=t.getSelection&&t.getSelection();if(r&&r.rangeCount!==0){t=r.anchorNode;var l=r.anchorOffset,i=r.focusNode;r=r.focusOffset;try{t.nodeType,i.nodeType}catch{t=null;break e}var s=0,a=-1,u=-1,c=0,h=0,v=e,m=null;n:for(;;){for(var g;v!==t||l!==0&&v.nodeType!==3||(a=s+l),v!==i||r!==0&&v.nodeType!==3||(u=s+r),v.nodeType===3&&(s+=v.nodeValue.length),(g=v.firstChild)!==null;)m=v,v=g;for(;;){if(v===e)break n;if(m===t&&++c===l&&(a=s),m===i&&++h===r&&(u=s),(g=v.nextSibling)!==null)break;v=m,m=v.parentNode}v=g}t=a===-1||u===-1?null:{start:a,end:u}}else t=null}t=t||{start:0,end:0}}else t=null;for(Yi={focusedElem:e,selectionRange:t},pl=!1,T=n;T!==null;)if(n=T,e=n.child,(n.subtreeFlags&1028)!==0&&e!==null)e.return=n,T=e;else for(;T!==null;){n=T;try{var w=n.alternate;if(n.flags&1024)switch(n.tag){case 0:case 11:case 15:break;case 1:if(w!==null){var j=w.memoizedProps,C=w.memoizedState,f=n.stateNode,d=f.getSnapshotBeforeUpdate(n.elementType===n.type?j:Je(n.type,j),C);f.__reactInternalSnapshotBeforeUpdate=d}break;case 3:var p=n.stateNode.containerInfo;p.nodeType===1?p.textContent="":p.nodeType===9&&p.documentElement&&p.removeChild(p.documentElement);break;case 5:case 6:case 4:case 17:break;default:throw Error(N(163))}}catch(S){ne(n,n.return,S)}if(e=n.sibling,e!==null){e.return=n.return,T=e;break}T=n.return}return w=ka,ka=!1,w}function lr(e,n,t){var r=n.updateQueue;if(r=r!==null?r.lastEffect:null,r!==null){var l=r=r.next;do{if((l.tag&e)===e){var i=l.destroy;l.destroy=void 0,i!==void 0&&us(n,t,i)}l=l.next}while(l!==r)}}function Vl(e,n){if(n=n.updateQueue,n=n!==null?n.lastEffect:null,n!==null){var t=n=n.next;do{if((t.tag&e)===e){var r=t.create;t.destroy=r()}t=t.next}while(t!==n)}}function cs(e){var n=e.ref;if(n!==null){var t=e.stateNode;switch(e.tag){case 5:e=t;break;default:e=t}typeof n=="function"?n(e):n.current=e}}function Oc(e){var n=e.alternate;n!==null&&(e.alternate=null,Oc(n)),e.child=null,e.deletions=null,e.sibling=null,e.tag===5&&(n=e.stateNode,n!==null&&(delete n[on],delete n[gr],delete n[Ji],delete n[yp],delete n[xp])),e.stateNode=null,e.return=null,e.dependencies=null,e.memoizedProps=null,e.memoizedState=null,e.pendingProps=null,e.stateNode=null,e.updateQueue=null}function Dc(e){return e.tag===5||e.tag===3||e.tag===4}function Sa(e){e:for(;;){for(;e.sibling===null;){if(e.return===null||Dc(e.return))return null;e=e.return}for(e.sibling.return=e.return,e=e.sibling;e.tag!==5&&e.tag!==6&&e.tag!==18;){if(e.flags&2||e.child===null||e.tag===4)continue e;e.child.return=e,e=e.child}if(!(e.flags&2))return e.stateNode}}function ds(e,n,t){var r=e.tag;if(r===5||r===6)e=e.stateNode,n?t.nodeType===8?t.parentNode.insertBefore(e,n):t.insertBefore(e,n):(t.nodeType===8?(n=t.parentNode,n.insertBefore(e,t)):(n=t,n.appendChild(e)),t=t._reactRootContainer,t!=null||n.onclick!==null||(n.onclick=vl));else if(r!==4&&(e=e.child,e!==null))for(ds(e,n,t),e=e.sibling;e!==null;)ds(e,n,t),e=e.sibling}function fs(e,n,t){var r=e.tag;if(r===5||r===6)e=e.stateNode,n?t.insertBefore(e,n):t.appendChild(e);else if(r!==4&&(e=e.child,e!==null))for(fs(e,n,t),e=e.sibling;e!==null;)fs(e,n,t),e=e.sibling}var fe=null,Ze=!1;function Sn(e,n,t){for(t=t.child;t!==null;)Ac(e,n,t),t=t.sibling}function Ac(e,n,t){if(an&&typeof an.onCommitFiberUnmount=="function")try{an.onCommitFiberUnmount($l,t)}catch{}switch(t.tag){case 5:we||vt(t,n);case 6:var r=fe,l=Ze;fe=null,Sn(e,n,t),fe=r,Ze=l,fe!==null&&(Ze?(e=fe,t=t.stateNode,e.nodeType===8?e.parentNode.removeChild(t):e.removeChild(t)):fe.removeChild(t.stateNode));break;case 18:fe!==null&&(Ze?(e=fe,t=t.stateNode,e.nodeType===8?pi(e.parentNode,t):e.nodeType===1&&pi(e,t),fr(e)):pi(fe,t.stateNode));break;case 4:r=fe,l=Ze,fe=t.stateNode.containerInfo,Ze=!0,Sn(e,n,t),fe=r,Ze=l;break;case 0:case 11:case 14:case 15:if(!we&&(r=t.updateQueue,r!==null&&(r=r.lastEffect,r!==null))){l=r=r.next;do{var i=l,s=i.destroy;i=i.tag,s!==void 0&&(i&2||i&4)&&us(t,n,s),l=l.next}while(l!==r)}Sn(e,n,t);break;case 1:if(!we&&(vt(t,n),r=t.stateNode,typeof r.componentWillUnmount=="function"))try{r.props=t.memoizedProps,r.state=t.memoizedState,r.componentWillUnmount()}catch(a){ne(t,n,a)}Sn(e,n,t);break;case 21:Sn(e,n,t);break;case 22:t.mode&1?(we=(r=we)||t.memoizedState!==null,Sn(e,n,t),we=r):Sn(e,n,t);break;default:Sn(e,n,t)}}function ja(e){var n=e.updateQueue;if(n!==null){e.updateQueue=null;var t=e.stateNode;t===null&&(t=e.stateNode=new Rp),n.forEach(function(r){var l=Qp.bind(null,e,r);t.has(r)||(t.add(r),r.then(l,l))})}}function Xe(e,n){var t=n.deletions;if(t!==null)for(var r=0;r<t.length;r++){var l=t[r];try{var i=e,s=n,a=s;e:for(;a!==null;){switch(a.tag){case 5:fe=a.stateNode,Ze=!1;break e;case 3:fe=a.stateNode.containerInfo,Ze=!0;break e;case 4:fe=a.stateNode.containerInfo,Ze=!0;break e}a=a.return}if(fe===null)throw Error(N(160));Ac(i,s,l),fe=null,Ze=!1;var u=l.alternate;u!==null&&(u.return=null),l.return=null}catch(c){ne(l,n,c)}}if(n.subtreeFlags&12854)for(n=n.child;n!==null;)Fc(n,e),n=n.sibling}function Fc(e,n){var t=e.alternate,r=e.flags;switch(e.tag){case 0:case 11:case 14:case 15:if(Xe(n,e),ln(e),r&4){try{lr(3,e,e.return),Vl(3,e)}catch(j){ne(e,e.return,j)}try{lr(5,e,e.return)}catch(j){ne(e,e.return,j)}}break;case 1:Xe(n,e),ln(e),r&512&&t!==null&&vt(t,t.return);break;case 5:if(Xe(n,e),ln(e),r&512&&t!==null&&vt(t,t.return),e.flags&32){var l=e.stateNode;try{ar(l,"")}catch(j){ne(e,e.return,j)}}if(r&4&&(l=e.stateNode,l!=null)){var i=e.memoizedProps,s=t!==null?t.memoizedProps:i,a=e.type,u=e.updateQueue;if(e.updateQueue=null,u!==null)try{a==="input"&&i.type==="radio"&&i.name!=null&&ou(l,i),Oi(a,s);var c=Oi(a,i);for(s=0;s<u.length;s+=2){var h=u[s],v=u[s+1];h==="style"?fu(l,v):h==="dangerouslySetInnerHTML"?cu(l,v):h==="children"?ar(l,v):Es(l,h,v,c)}switch(a){case"input":Mi(l,i);break;case"textarea":au(l,i);break;case"select":var m=l._wrapperState.wasMultiple;l._wrapperState.wasMultiple=!!i.multiple;var g=i.value;g!=null?yt(l,!!i.multiple,g,!1):m!==!!i.multiple&&(i.defaultValue!=null?yt(l,!!i.multiple,i.defaultValue,!0):yt(l,!!i.multiple,i.multiple?[]:"",!1))}l[gr]=i}catch(j){ne(e,e.return,j)}}break;case 6:if(Xe(n,e),ln(e),r&4){if(e.stateNode===null)throw Error(N(162));l=e.stateNode,i=e.memoizedProps;try{l.nodeValue=i}catch(j){ne(e,e.return,j)}}break;case 3:if(Xe(n,e),ln(e),r&4&&t!==null&&t.memoizedState.isDehydrated)try{fr(n.containerInfo)}catch(j){ne(e,e.return,j)}break;case 4:Xe(n,e),ln(e);break;case 13:Xe(n,e),ln(e),l=e.child,l.flags&8192&&(i=l.memoizedState!==null,l.stateNode.isHidden=i,!i||l.alternate!==null&&l.alternate.memoizedState!==null||(io=te())),r&4&&ja(e);break;case 22:if(h=t!==null&&t.memoizedState!==null,e.mode&1?(we=(c=we)||h,Xe(n,e),we=c):Xe(n,e),ln(e),r&8192){if(c=e.memoizedState!==null,(e.stateNode.isHidden=c)&&!h&&e.mode&1)for(T=e,h=e.child;h!==null;){for(v=T=h;T!==null;){switch(m=T,g=m.child,m.tag){case 0:case 11:case 14:case 15:lr(4,m,m.return);break;case 1:vt(m,m.return);var w=m.stateNode;if(typeof w.componentWillUnmount=="function"){r=m,t=m.return;try{n=r,w.props=n.memoizedProps,w.state=n.memoizedState,w.componentWillUnmount()}catch(j){ne(r,t,j)}}break;case 5:vt(m,m.return);break;case 22:if(m.memoizedState!==null){Ca(v);continue}}g!==null?(g.return=m,T=g):Ca(v)}h=h.sibling}e:for(h=null,v=e;;){if(v.tag===5){if(h===null){h=v;try{l=v.stateNode,c?(i=l.style,typeof i.setProperty=="function"?i.setProperty("display","none","important"):i.display="none"):(a=v.stateNode,u=v.memoizedProps.style,s=u!=null&&u.hasOwnProperty("display")?u.display:null,a.style.display=du("display",s))}catch(j){ne(e,e.return,j)}}}else if(v.tag===6){if(h===null)try{v.stateNode.nodeValue=c?"":v.memoizedProps}catch(j){ne(e,e.return,j)}}else if((v.tag!==22&&v.tag!==23||v.memoizedState===null||v===e)&&v.child!==null){v.child.return=v,v=v.child;continue}if(v===e)break e;for(;v.sibling===null;){if(v.return===null||v.return===e)break e;h===v&&(h=null),v=v.return}h===v&&(h=null),v.sibling.return=v.return,v=v.sibling}}break;case 19:Xe(n,e),ln(e),r&4&&ja(e);break;case 21:break;default:Xe(n,e),ln(e)}}function ln(e){var n=e.flags;if(n&2){try{e:{for(var t=e.return;t!==null;){if(Dc(t)){var r=t;break e}t=t.return}throw Error(N(160))}switch(r.tag){case 5:var l=r.stateNode;r.flags&32&&(ar(l,""),r.flags&=-33);var i=Sa(e);fs(e,i,l);break;case 3:case 4:var s=r.stateNode.containerInfo,a=Sa(e);ds(e,a,s);break;default:throw Error(N(161))}}catch(u){ne(e,e.return,u)}e.flags&=-3}n&4096&&(e.flags&=-4097)}function Dp(e,n,t){T=e,Uc(e)}function Uc(e,n,t){for(var r=(e.mode&1)!==0;T!==null;){var l=T,i=l.child;if(l.tag===22&&r){var s=l.memoizedState!==null||Qr;if(!s){var a=l.alternate,u=a!==null&&a.memoizedState!==null||we;a=Qr;var c=we;if(Qr=s,(we=u)&&!c)for(T=l;T!==null;)s=T,u=s.child,s.tag===22&&s.memoizedState!==null?Ea(l):u!==null?(u.return=s,T=u):Ea(l);for(;i!==null;)T=i,Uc(i),i=i.sibling;T=l,Qr=a,we=c}Na(e)}else l.subtreeFlags&8772&&i!==null?(i.return=l,T=i):Na(e)}}function Na(e){for(;T!==null;){var n=T;if(n.flags&8772){var t=n.alternate;try{if(n.flags&8772)switch(n.tag){case 0:case 11:case 15:we||Vl(5,n);break;case 1:var r=n.stateNode;if(n.flags&4&&!we)if(t===null)r.componentDidMount();else{var l=n.elementType===n.type?t.memoizedProps:Je(n.type,t.memoizedProps);r.componentDidUpdate(l,t.memoizedState,r.__reactInternalSnapshotBeforeUpdate)}var i=n.updateQueue;i!==null&&aa(n,i,r);break;case 3:var s=n.updateQueue;if(s!==null){if(t=null,n.child!==null)switch(n.child.tag){case 5:t=n.child.stateNode;break;case 1:t=n.child.stateNode}aa(n,s,t)}break;case 5:var a=n.stateNode;if(t===null&&n.flags&4){t=a;var u=n.memoizedProps;switch(n.type){case"button":case"input":case"select":case"textarea":u.autoFocus&&t.focus();break;case"img":u.src&&(t.src=u.src)}}break;case 6:break;case 4:break;case 12:break;case 13:if(n.memoizedState===null){var c=n.alternate;if(c!==null){var h=c.memoizedState;if(h!==null){var v=h.dehydrated;v!==null&&fr(v)}}}break;case 19:case 17:case 21:case 22:case 23:case 25:break;default:throw Error(N(163))}we||n.flags&512&&cs(n)}catch(m){ne(n,n.return,m)}}if(n===e){T=null;break}if(t=n.sibling,t!==null){t.return=n.return,T=t;break}T=n.return}}function Ca(e){for(;T!==null;){var n=T;if(n===e){T=null;break}var t=n.sibling;if(t!==null){t.return=n.return,T=t;break}T=n.return}}function Ea(e){for(;T!==null;){var n=T;try{switch(n.tag){case 0:case 11:case 15:var t=n.return;try{Vl(4,n)}catch(u){ne(n,t,u)}break;case 1:var r=n.stateNode;if(typeof r.componentDidMount=="function"){var l=n.return;try{r.componentDidMount()}catch(u){ne(n,l,u)}}var i=n.return;try{cs(n)}catch(u){ne(n,i,u)}break;case 5:var s=n.return;try{cs(n)}catch(u){ne(n,s,u)}}}catch(u){ne(n,n.return,u)}if(n===e){T=null;break}var a=n.sibling;if(a!==null){a.return=n.return,T=a;break}T=n.return}}var Ap=Math.ceil,_l=kn.ReactCurrentDispatcher,ro=kn.ReactCurrentOwner,Ke=kn.ReactCurrentBatchConfig,U=0,ce=null,re=null,me=0,$e=0,gt=Bn(0),ie=0,jr=null,et=0,Hl=0,lo=0,ir=null,Pe=null,io=0,zt=1/0,dn=null,Pl=!1,ps=null,Rn=null,Kr=!1,Tn=null,Tl=0,sr=0,ms=null,il=-1,sl=0;function Ne(){return U&6?te():il!==-1?il:il=te()}function On(e){return e.mode&1?U&2&&me!==0?me&-me:kp.transition!==null?(sl===0&&(sl=Nu()),sl):(e=H,e!==0||(e=window.event,e=e===void 0?16:Mu(e.type)),e):1}function en(e,n,t,r){if(50<sr)throw sr=0,ms=null,Error(N(185));Er(e,t,r),(!(U&2)||e!==ce)&&(e===ce&&(!(U&2)&&(Hl|=t),ie===4&&_n(e,me)),Le(e,r),t===1&&U===0&&!(n.mode&1)&&(zt=te()+500,Fl&&Vn()))}function Le(e,n){var t=e.callbackNode;kf(e,n);var r=fl(e,e===ce?me:0);if(r===0)t!==null&&Ro(t),e.callbackNode=null,e.callbackPriority=0;else if(n=r&-r,e.callbackPriority!==n){if(t!=null&&Ro(t),n===1)e.tag===0?wp(_a.bind(null,e)):Ju(_a.bind(null,e)),vp(function(){!(U&6)&&Vn()}),t=null;else{switch(Cu(r)){case 1:t=Ms;break;case 4:t=Su;break;case 16:t=dl;break;case 536870912:t=ju;break;default:t=dl}t=Gc(t,Bc.bind(null,e))}e.callbackPriority=n,e.callbackNode=t}}function Bc(e,n){if(il=-1,sl=0,U&6)throw Error(N(327));var t=e.callbackNode;if(jt()&&e.callbackNode!==t)return null;var r=fl(e,e===ce?me:0);if(r===0)return null;if(r&30||r&e.expiredLanes||n)n=zl(e,r);else{n=r;var l=U;U|=2;var i=Hc();(ce!==e||me!==n)&&(dn=null,zt=te()+500,Gn(e,n));do try{Bp();break}catch(a){Vc(e,a)}while(!0);Ws(),_l.current=i,U=l,re!==null?n=0:(ce=null,me=0,n=ie)}if(n!==0){if(n===2&&(l=Bi(e),l!==0&&(r=l,n=hs(e,l))),n===1)throw t=jr,Gn(e,0),_n(e,r),Le(e,te()),t;if(n===6)_n(e,r);else{if(l=e.current.alternate,!(r&30)&&!Fp(l)&&(n=zl(e,r),n===2&&(i=Bi(e),i!==0&&(r=i,n=hs(e,i))),n===1))throw t=jr,Gn(e,0),_n(e,r),Le(e,te()),t;switch(e.finishedWork=l,e.finishedLanes=r,n){case 0:case 1:throw Error(N(345));case 2:Wn(e,Pe,dn);break;case 3:if(_n(e,r),(r&130023424)===r&&(n=io+500-te(),10<n)){if(fl(e,0)!==0)break;if(l=e.suspendedLanes,(l&r)!==r){Ne(),e.pingedLanes|=e.suspendedLanes&l;break}e.timeoutHandle=Xi(Wn.bind(null,e,Pe,dn),n);break}Wn(e,Pe,dn);break;case 4:if(_n(e,r),(r&4194240)===r)break;for(n=e.eventTimes,l=-1;0<r;){var s=31-be(r);i=1<<s,s=n[s],s>l&&(l=s),r&=~i}if(r=l,r=te()-r,r=(120>r?120:480>r?480:1080>r?1080:1920>r?1920:3e3>r?3e3:4320>r?4320:1960*Ap(r/1960))-r,10<r){e.timeoutHandle=Xi(Wn.bind(null,e,Pe,dn),r);break}Wn(e,Pe,dn);break;case 5:Wn(e,Pe,dn);break;default:throw Error(N(329))}}}return Le(e,te()),e.callbackNode===t?Bc.bind(null,e):null}function hs(e,n){var t=ir;return e.current.memoizedState.isDehydrated&&(Gn(e,n).flags|=256),e=zl(e,n),e!==2&&(n=Pe,Pe=t,n!==null&&vs(n)),e}function vs(e){Pe===null?Pe=e:Pe.push.apply(Pe,e)}function Fp(e){for(var n=e;;){if(n.flags&16384){var t=n.updateQueue;if(t!==null&&(t=t.stores,t!==null))for(var r=0;r<t.length;r++){var l=t[r],i=l.getSnapshot;l=l.value;try{if(!nn(i(),l))return!1}catch{return!1}}}if(t=n.child,n.subtreeFlags&16384&&t!==null)t.return=n,n=t;else{if(n===e)break;for(;n.sibling===null;){if(n.return===null||n.return===e)return!0;n=n.return}n.sibling.return=n.return,n=n.sibling}}return!0}function _n(e,n){for(n&=~lo,n&=~Hl,e.suspendedLanes|=n,e.pingedLanes&=~n,e=e.expirationTimes;0<n;){var t=31-be(n),r=1<<t;e[t]=-1,n&=~r}}function _a(e){if(U&6)throw Error(N(327));jt();var n=fl(e,0);if(!(n&1))return Le(e,te()),null;var t=zl(e,n);if(e.tag!==0&&t===2){var r=Bi(e);r!==0&&(n=r,t=hs(e,r))}if(t===1)throw t=jr,Gn(e,0),_n(e,n),Le(e,te()),t;if(t===6)throw Error(N(345));return e.finishedWork=e.current.alternate,e.finishedLanes=n,Wn(e,Pe,dn),Le(e,te()),null}function so(e,n){var t=U;U|=1;try{return e(n)}finally{U=t,U===0&&(zt=te()+500,Fl&&Vn())}}function nt(e){Tn!==null&&Tn.tag===0&&!(U&6)&&jt();var n=U;U|=1;var t=Ke.transition,r=H;try{if(Ke.transition=null,H=1,e)return e()}finally{H=r,Ke.transition=t,U=n,!(U&6)&&Vn()}}function oo(){$e=gt.current,G(gt)}function Gn(e,n){e.finishedWork=null,e.finishedLanes=0;var t=e.timeoutHandle;if(t!==-1&&(e.timeoutHandle=-1,hp(t)),re!==null)for(t=re.return;t!==null;){var r=t;switch(Bs(r),r.tag){case 1:r=r.type.childContextTypes,r!=null&&gl();break;case 3:Pt(),G(ze),G(ke),Js();break;case 5:Xs(r);break;case 4:Pt();break;case 13:G(q);break;case 19:G(q);break;case 10:Qs(r.type._context);break;case 22:case 23:oo()}t=t.return}if(ce=e,re=e=Dn(e.current,null),me=$e=n,ie=0,jr=null,lo=Hl=et=0,Pe=ir=null,Kn!==null){for(n=0;n<Kn.length;n++)if(t=Kn[n],r=t.interleaved,r!==null){t.interleaved=null;var l=r.next,i=t.pending;if(i!==null){var s=i.next;i.next=l,r.next=s}t.pending=r}Kn=null}return e}function Vc(e,n){do{var t=re;try{if(Ws(),tl.current=El,Cl){for(var r=b.memoizedState;r!==null;){var l=r.queue;l!==null&&(l.pending=null),r=r.next}Cl=!1}if(bn=0,ue=le=b=null,rr=!1,wr=0,ro.current=null,t===null||t.return===null){ie=1,jr=n,re=null;break}e:{var i=e,s=t.return,a=t,u=n;if(n=me,a.flags|=32768,u!==null&&typeof u=="object"&&typeof u.then=="function"){var c=u,h=a,v=h.tag;if(!(h.mode&1)&&(v===0||v===11||v===15)){var m=h.alternate;m?(h.updateQueue=m.updateQueue,h.memoizedState=m.memoizedState,h.lanes=m.lanes):(h.updateQueue=null,h.memoizedState=null)}var g=ma(s);if(g!==null){g.flags&=-257,ha(g,s,a,i,n),g.mode&1&&pa(i,c,n),n=g,u=c;var w=n.updateQueue;if(w===null){var j=new Set;j.add(u),n.updateQueue=j}else w.add(u);break e}else{if(!(n&1)){pa(i,c,n),ao();break e}u=Error(N(426))}}else if(Z&&a.mode&1){var C=ma(s);if(C!==null){!(C.flags&65536)&&(C.flags|=256),ha(C,s,a,i,n),Vs(Tt(u,a));break e}}i=u=Tt(u,a),ie!==4&&(ie=2),ir===null?ir=[i]:ir.push(i),i=s;do{switch(i.tag){case 3:i.flags|=65536,n&=-n,i.lanes|=n;var f=Cc(i,u,n);oa(i,f);break e;case 1:a=u;var d=i.type,p=i.stateNode;if(!(i.flags&128)&&(typeof d.getDerivedStateFromError=="function"||p!==null&&typeof p.componentDidCatch=="function"&&(Rn===null||!Rn.has(p)))){i.flags|=65536,n&=-n,i.lanes|=n;var S=Ec(i,a,n);oa(i,S);break e}}i=i.return}while(i!==null)}Qc(t)}catch(k){n=k,re===t&&t!==null&&(re=t=t.return);continue}break}while(!0)}function Hc(){var e=_l.current;return _l.current=El,e===null?El:e}function ao(){(ie===0||ie===3||ie===2)&&(ie=4),ce===null||!(et&268435455)&&!(Hl&268435455)||_n(ce,me)}function zl(e,n){var t=U;U|=2;var r=Hc();(ce!==e||me!==n)&&(dn=null,Gn(e,n));do try{Up();break}catch(l){Vc(e,l)}while(!0);if(Ws(),U=t,_l.current=r,re!==null)throw Error(N(261));return ce=null,me=0,ie}function Up(){for(;re!==null;)Wc(re)}function Bp(){for(;re!==null&&!ff();)Wc(re)}function Wc(e){var n=Yc(e.alternate,e,$e);e.memoizedProps=e.pendingProps,n===null?Qc(e):re=n,ro.current=null}function Qc(e){var n=e;do{var t=n.alternate;if(e=n.return,n.flags&32768){if(t=$p(t,n),t!==null){t.flags&=32767,re=t;return}if(e!==null)e.flags|=32768,e.subtreeFlags=0,e.deletions=null;else{ie=6,re=null;return}}else if(t=Ip(t,n,$e),t!==null){re=t;return}if(n=n.sibling,n!==null){re=n;return}re=n=e}while(n!==null);ie===0&&(ie=5)}function Wn(e,n,t){var r=H,l=Ke.transition;try{Ke.transition=null,H=1,Vp(e,n,t,r)}finally{Ke.transition=l,H=r}return null}function Vp(e,n,t,r){do jt();while(Tn!==null);if(U&6)throw Error(N(327));t=e.finishedWork;var l=e.finishedLanes;if(t===null)return null;if(e.finishedWork=null,e.finishedLanes=0,t===e.current)throw Error(N(177));e.callbackNode=null,e.callbackPriority=0;var i=t.lanes|t.childLanes;if(Sf(e,i),e===ce&&(re=ce=null,me=0),!(t.subtreeFlags&2064)&&!(t.flags&2064)||Kr||(Kr=!0,Gc(dl,function(){return jt(),null})),i=(t.flags&15990)!==0,t.subtreeFlags&15990||i){i=Ke.transition,Ke.transition=null;var s=H;H=1;var a=U;U|=4,ro.current=null,Op(e,t),Fc(t,e),ap(Yi),pl=!!Ki,Yi=Ki=null,e.current=t,Dp(t),pf(),U=a,H=s,Ke.transition=i}else e.current=t;if(Kr&&(Kr=!1,Tn=e,Tl=l),i=e.pendingLanes,i===0&&(Rn=null),vf(t.stateNode),Le(e,te()),n!==null)for(r=e.onRecoverableError,t=0;t<n.length;t++)l=n[t],r(l.value,{componentStack:l.stack,digest:l.digest});if(Pl)throw Pl=!1,e=ps,ps=null,e;return Tl&1&&e.tag!==0&&jt(),i=e.pendingLanes,i&1?e===ms?sr++:(sr=0,ms=e):sr=0,Vn(),null}function jt(){if(Tn!==null){var e=Cu(Tl),n=Ke.transition,t=H;try{if(Ke.transition=null,H=16>e?16:e,Tn===null)var r=!1;else{if(e=Tn,Tn=null,Tl=0,U&6)throw Error(N(331));var l=U;for(U|=4,T=e.current;T!==null;){var i=T,s=i.child;if(T.flags&16){var a=i.deletions;if(a!==null){for(var u=0;u<a.length;u++){var c=a[u];for(T=c;T!==null;){var h=T;switch(h.tag){case 0:case 11:case 15:lr(8,h,i)}var v=h.child;if(v!==null)v.return=h,T=v;else for(;T!==null;){h=T;var m=h.sibling,g=h.return;if(Oc(h),h===c){T=null;break}if(m!==null){m.return=g,T=m;break}T=g}}}var w=i.alternate;if(w!==null){var j=w.child;if(j!==null){w.child=null;do{var C=j.sibling;j.sibling=null,j=C}while(j!==null)}}T=i}}if(i.subtreeFlags&2064&&s!==null)s.return=i,T=s;else e:for(;T!==null;){if(i=T,i.flags&2048)switch(i.tag){case 0:case 11:case 15:lr(9,i,i.return)}var f=i.sibling;if(f!==null){f.return=i.return,T=f;break e}T=i.return}}var d=e.current;for(T=d;T!==null;){s=T;var p=s.child;if(s.subtreeFlags&2064&&p!==null)p.return=s,T=p;else e:for(s=d;T!==null;){if(a=T,a.flags&2048)try{switch(a.tag){case 0:case 11:case 15:Vl(9,a)}}catch(k){ne(a,a.return,k)}if(a===s){T=null;break e}var S=a.sibling;if(S!==null){S.return=a.return,T=S;break e}T=a.return}}if(U=l,Vn(),an&&typeof an.onPostCommitFiberRoot=="function")try{an.onPostCommitFiberRoot($l,e)}catch{}r=!0}return r}finally{H=t,Ke.transition=n}}return!1}function Pa(e,n,t){n=Tt(t,n),n=Cc(e,n,1),e=$n(e,n,1),n=Ne(),e!==null&&(Er(e,1,n),Le(e,n))}function ne(e,n,t){if(e.tag===3)Pa(e,e,t);else for(;n!==null;){if(n.tag===3){Pa(n,e,t);break}else if(n.tag===1){var r=n.stateNode;if(typeof n.type.getDerivedStateFromError=="function"||typeof r.componentDidCatch=="function"&&(Rn===null||!Rn.has(r))){e=Tt(t,e),e=Ec(n,e,1),n=$n(n,e,1),e=Ne(),n!==null&&(Er(n,1,e),Le(n,e));break}}n=n.return}}function Hp(e,n,t){var r=e.pingCache;r!==null&&r.delete(n),n=Ne(),e.pingedLanes|=e.suspendedLanes&t,ce===e&&(me&t)===t&&(ie===4||ie===3&&(me&130023424)===me&&500>te()-io?Gn(e,0):lo|=t),Le(e,n)}function Kc(e,n){n===0&&(e.mode&1?(n=Or,Or<<=1,!(Or&130023424)&&(Or=4194304)):n=1);var t=Ne();e=xn(e,n),e!==null&&(Er(e,n,t),Le(e,t))}function Wp(e){var n=e.memoizedState,t=0;n!==null&&(t=n.retryLane),Kc(e,t)}function Qp(e,n){var t=0;switch(e.tag){case 13:var r=e.stateNode,l=e.memoizedState;l!==null&&(t=l.retryLane);break;case 19:r=e.stateNode;break;default:throw Error(N(314))}r!==null&&r.delete(n),Kc(e,t)}var Yc;Yc=function(e,n,t){if(e!==null)if(e.memoizedProps!==n.pendingProps||ze.current)Te=!0;else{if(!(e.lanes&t)&&!(n.flags&128))return Te=!1,Lp(e,n,t);Te=!!(e.flags&131072)}else Te=!1,Z&&n.flags&1048576&&Zu(n,wl,n.index);switch(n.lanes=0,n.tag){case 2:var r=n.type;ll(e,n),e=n.pendingProps;var l=Ct(n,ke.current);St(n,t),l=qs(null,n,r,e,l,t);var i=bs();return n.flags|=1,typeof l=="object"&&l!==null&&typeof l.render=="function"&&l.$$typeof===void 0?(n.tag=1,n.memoizedState=null,n.updateQueue=null,Me(r)?(i=!0,yl(n)):i=!1,n.memoizedState=l.state!==null&&l.state!==void 0?l.state:null,Ys(n),l.updater=Bl,n.stateNode=l,l._reactInternals=n,ts(n,r,e,t),n=is(null,n,r,!0,i,t)):(n.tag=0,Z&&i&&Us(n),je(null,n,l,t),n=n.child),n;case 16:r=n.elementType;e:{switch(ll(e,n),e=n.pendingProps,l=r._init,r=l(r._payload),n.type=r,l=n.tag=Yp(r),e=Je(r,e),l){case 0:n=ls(null,n,r,e,t);break e;case 1:n=ya(null,n,r,e,t);break e;case 11:n=va(null,n,r,e,t);break e;case 14:n=ga(null,n,r,Je(r.type,e),t);break e}throw Error(N(306,r,""))}return n;case 0:return r=n.type,l=n.pendingProps,l=n.elementType===r?l:Je(r,l),ls(e,n,r,l,t);case 1:return r=n.type,l=n.pendingProps,l=n.elementType===r?l:Je(r,l),ya(e,n,r,l,t);case 3:e:{if(zc(n),e===null)throw Error(N(387));r=n.pendingProps,i=n.memoizedState,l=i.element,rc(e,n),jl(n,r,null,t);var s=n.memoizedState;if(r=s.element,i.isDehydrated)if(i={element:r,isDehydrated:!1,cache:s.cache,pendingSuspenseBoundaries:s.pendingSuspenseBoundaries,transitions:s.transitions},n.updateQueue.baseState=i,n.memoizedState=i,n.flags&256){l=Tt(Error(N(423)),n),n=xa(e,n,r,t,l);break e}else if(r!==l){l=Tt(Error(N(424)),n),n=xa(e,n,r,t,l);break e}else for(Re=In(n.stateNode.containerInfo.firstChild),Oe=n,Z=!0,qe=null,t=nc(n,null,r,t),n.child=t;t;)t.flags=t.flags&-3|4096,t=t.sibling;else{if(Et(),r===l){n=wn(e,n,t);break e}je(e,n,r,t)}n=n.child}return n;case 5:return lc(n),e===null&&bi(n),r=n.type,l=n.pendingProps,i=e!==null?e.memoizedProps:null,s=l.children,Gi(r,l)?s=null:i!==null&&Gi(r,i)&&(n.flags|=32),Tc(e,n),je(e,n,s,t),n.child;case 6:return e===null&&bi(n),null;case 13:return Mc(e,n,t);case 4:return Gs(n,n.stateNode.containerInfo),r=n.pendingProps,e===null?n.child=_t(n,null,r,t):je(e,n,r,t),n.child;case 11:return r=n.type,l=n.pendingProps,l=n.elementType===r?l:Je(r,l),va(e,n,r,l,t);case 7:return je(e,n,n.pendingProps,t),n.child;case 8:return je(e,n,n.pendingProps.children,t),n.child;case 12:return je(e,n,n.pendingProps.children,t),n.child;case 10:e:{if(r=n.type._context,l=n.pendingProps,i=n.memoizedProps,s=l.value,Q(kl,r._currentValue),r._currentValue=s,i!==null)if(nn(i.value,s)){if(i.children===l.children&&!ze.current){n=wn(e,n,t);break e}}else for(i=n.child,i!==null&&(i.return=n);i!==null;){var a=i.dependencies;if(a!==null){s=i.child;for(var u=a.firstContext;u!==null;){if(u.context===r){if(i.tag===1){u=vn(-1,t&-t),u.tag=2;var c=i.updateQueue;if(c!==null){c=c.shared;var h=c.pending;h===null?u.next=u:(u.next=h.next,h.next=u),c.pending=u}}i.lanes|=t,u=i.alternate,u!==null&&(u.lanes|=t),es(i.return,t,n),a.lanes|=t;break}u=u.next}}else if(i.tag===10)s=i.type===n.type?null:i.child;else if(i.tag===18){if(s=i.return,s===null)throw Error(N(341));s.lanes|=t,a=s.alternate,a!==null&&(a.lanes|=t),es(s,t,n),s=i.sibling}else s=i.child;if(s!==null)s.return=i;else for(s=i;s!==null;){if(s===n){s=null;break}if(i=s.sibling,i!==null){i.return=s.return,s=i;break}s=s.return}i=s}je(e,n,l.children,t),n=n.child}return n;case 9:return l=n.type,r=n.pendingProps.children,St(n,t),l=Ye(l),r=r(l),n.flags|=1,je(e,n,r,t),n.child;case 14:return r=n.type,l=Je(r,n.pendingProps),l=Je(r.type,l),ga(e,n,r,l,t);case 15:return _c(e,n,n.type,n.pendingProps,t);case 17:return r=n.type,l=n.pendingProps,l=n.elementType===r?l:Je(r,l),ll(e,n),n.tag=1,Me(r)?(e=!0,yl(n)):e=!1,St(n,t),Nc(n,r,l),ts(n,r,l,t),is(null,n,r,!0,e,t);case 19:return Lc(e,n,t);case 22:return Pc(e,n,t)}throw Error(N(156,n.tag))};function Gc(e,n){return ku(e,n)}function Kp(e,n,t,r){this.tag=e,this.key=t,this.sibling=this.child=this.return=this.stateNode=this.type=this.elementType=null,this.index=0,this.ref=null,this.pendingProps=n,this.dependencies=this.memoizedState=this.updateQueue=this.memoizedProps=null,this.mode=r,this.subtreeFlags=this.flags=0,this.deletions=null,this.childLanes=this.lanes=0,this.alternate=null}function Qe(e,n,t,r){return new Kp(e,n,t,r)}function uo(e){return e=e.prototype,!(!e||!e.isReactComponent)}function Yp(e){if(typeof e=="function")return uo(e)?1:0;if(e!=null){if(e=e.$$typeof,e===Ps)return 11;if(e===Ts)return 14}return 2}function Dn(e,n){var t=e.alternate;return t===null?(t=Qe(e.tag,n,e.key,e.mode),t.elementType=e.elementType,t.type=e.type,t.stateNode=e.stateNode,t.alternate=e,e.alternate=t):(t.pendingProps=n,t.type=e.type,t.flags=0,t.subtreeFlags=0,t.deletions=null),t.flags=e.flags&14680064,t.childLanes=e.childLanes,t.lanes=e.lanes,t.child=e.child,t.memoizedProps=e.memoizedProps,t.memoizedState=e.memoizedState,t.updateQueue=e.updateQueue,n=e.dependencies,t.dependencies=n===null?null:{lanes:n.lanes,firstContext:n.firstContext},t.sibling=e.sibling,t.index=e.index,t.ref=e.ref,t}function ol(e,n,t,r,l,i){var s=2;if(r=e,typeof e=="function")uo(e)&&(s=1);else if(typeof e=="string")s=5;else e:switch(e){case ot:return Xn(t.children,l,i,n);case _s:s=8,l|=8;break;case Ei:return e=Qe(12,t,n,l|2),e.elementType=Ei,e.lanes=i,e;case _i:return e=Qe(13,t,n,l),e.elementType=_i,e.lanes=i,e;case Pi:return e=Qe(19,t,n,l),e.elementType=Pi,e.lanes=i,e;case lu:return Wl(t,l,i,n);default:if(typeof e=="object"&&e!==null)switch(e.$$typeof){case tu:s=10;break e;case ru:s=9;break e;case Ps:s=11;break e;case Ts:s=14;break e;case jn:s=16,r=null;break e}throw Error(N(130,e==null?e:typeof e,""))}return n=Qe(s,t,n,l),n.elementType=e,n.type=r,n.lanes=i,n}function Xn(e,n,t,r){return e=Qe(7,e,r,n),e.lanes=t,e}function Wl(e,n,t,r){return e=Qe(22,e,r,n),e.elementType=lu,e.lanes=t,e.stateNode={isHidden:!1},e}function ki(e,n,t){return e=Qe(6,e,null,n),e.lanes=t,e}function Si(e,n,t){return n=Qe(4,e.children!==null?e.children:[],e.key,n),n.lanes=t,n.stateNode={containerInfo:e.containerInfo,pendingChildren:null,implementation:e.implementation},n}function Gp(e,n,t,r,l){this.tag=n,this.containerInfo=e,this.finishedWork=this.pingCache=this.current=this.pendingChildren=null,this.timeoutHandle=-1,this.callbackNode=this.pendingContext=this.context=null,this.callbackPriority=0,this.eventTimes=ti(0),this.expirationTimes=ti(-1),this.entangledLanes=this.finishedLanes=this.mutableReadLanes=this.expiredLanes=this.pingedLanes=this.suspendedLanes=this.pendingLanes=0,this.entanglements=ti(0),this.identifierPrefix=r,this.onRecoverableError=l,this.mutableSourceEagerHydrationData=null}function co(e,n,t,r,l,i,s,a,u){return e=new Gp(e,n,t,a,u),n===1?(n=1,i===!0&&(n|=8)):n=0,i=Qe(3,null,null,n),e.current=i,i.stateNode=e,i.memoizedState={element:r,isDehydrated:t,cache:null,transitions:null,pendingSuspenseBoundaries:null},Ys(i),e}function Xp(e,n,t){var r=3<arguments.length&&arguments[3]!==void 0?arguments[3]:null;return{$$typeof:st,key:r==null?null:""+r,children:e,containerInfo:n,implementation:t}}function Xc(e){if(!e)return Fn;e=e._reactInternals;e:{if(rt(e)!==e||e.tag!==1)throw Error(N(170));var n=e;do{switch(n.tag){case 3:n=n.stateNode.context;break e;case 1:if(Me(n.type)){n=n.stateNode.__reactInternalMemoizedMergedChildContext;break e}}n=n.return}while(n!==null);throw Error(N(171))}if(e.tag===1){var t=e.type;if(Me(t))return Xu(e,t,n)}return n}function Jc(e,n,t,r,l,i,s,a,u){return e=co(t,r,!0,e,l,i,s,a,u),e.context=Xc(null),t=e.current,r=Ne(),l=On(t),i=vn(r,l),i.callback=n??null,$n(t,i,l),e.current.lanes=l,Er(e,l,r),Le(e,r),e}function Ql(e,n,t,r){var l=n.current,i=Ne(),s=On(l);return t=Xc(t),n.context===null?n.context=t:n.pendingContext=t,n=vn(i,s),n.payload={element:e},r=r===void 0?null:r,r!==null&&(n.callback=r),e=$n(l,n,s),e!==null&&(en(e,l,s,i),nl(e,l,s)),s}function Ml(e){if(e=e.current,!e.child)return null;switch(e.child.tag){case 5:return e.child.stateNode;default:return e.child.stateNode}}function Ta(e,n){if(e=e.memoizedState,e!==null&&e.dehydrated!==null){var t=e.retryLane;e.retryLane=t!==0&&t<n?t:n}}function fo(e,n){Ta(e,n),(e=e.alternate)&&Ta(e,n)}function Jp(){return null}var Zc=typeof reportError=="function"?reportError:function(e){console.error(e)};function po(e){this._internalRoot=e}Kl.prototype.render=po.prototype.render=function(e){var n=this._internalRoot;if(n===null)throw Error(N(409));Ql(e,n,null,null)};Kl.prototype.unmount=po.prototype.unmount=function(){var e=this._internalRoot;if(e!==null){this._internalRoot=null;var n=e.containerInfo;nt(function(){Ql(null,e,null,null)}),n[yn]=null}};function Kl(e){this._internalRoot=e}Kl.prototype.unstable_scheduleHydration=function(e){if(e){var n=Pu();e={blockedOn:null,target:e,priority:n};for(var t=0;t<En.length&&n!==0&&n<En[t].priority;t++);En.splice(t,0,e),t===0&&zu(e)}};function mo(e){return!(!e||e.nodeType!==1&&e.nodeType!==9&&e.nodeType!==11)}function Yl(e){return!(!e||e.nodeType!==1&&e.nodeType!==9&&e.nodeType!==11&&(e.nodeType!==8||e.nodeValue!==" react-mount-point-unstable "))}function za(){}function Zp(e,n,t,r,l){if(l){if(typeof r=="function"){var i=r;r=function(){var c=Ml(s);i.call(c)}}var s=Jc(n,r,e,0,null,!1,!1,"",za);return e._reactRootContainer=s,e[yn]=s.current,hr(e.nodeType===8?e.parentNode:e),nt(),s}for(;l=e.lastChild;)e.removeChild(l);if(typeof r=="function"){var a=r;r=function(){var c=Ml(u);a.call(c)}}var u=co(e,0,!1,null,null,!1,!1,"",za);return e._reactRootContainer=u,e[yn]=u.current,hr(e.nodeType===8?e.parentNode:e),nt(function(){Ql(n,u,t,r)}),u}function Gl(e,n,t,r,l){var i=t._reactRootContainer;if(i){var s=i;if(typeof l=="function"){var a=l;l=function(){var u=Ml(s);a.call(u)}}Ql(n,s,e,l)}else s=Zp(t,n,e,l,r);return Ml(s)}Eu=function(e){switch(e.tag){case 3:var n=e.stateNode;if(n.current.memoizedState.isDehydrated){var t=Xt(n.pendingLanes);t!==0&&(Ls(n,t|1),Le(n,te()),!(U&6)&&(zt=te()+500,Vn()))}break;case 13:nt(function(){var r=xn(e,1);if(r!==null){var l=Ne();en(r,e,1,l)}}),fo(e,1)}};Is=function(e){if(e.tag===13){var n=xn(e,134217728);if(n!==null){var t=Ne();en(n,e,134217728,t)}fo(e,134217728)}};_u=function(e){if(e.tag===13){var n=On(e),t=xn(e,n);if(t!==null){var r=Ne();en(t,e,n,r)}fo(e,n)}};Pu=function(){return H};Tu=function(e,n){var t=H;try{return H=e,n()}finally{H=t}};Ai=function(e,n,t){switch(n){case"input":if(Mi(e,t),n=t.name,t.type==="radio"&&n!=null){for(t=e;t.parentNode;)t=t.parentNode;for(t=t.querySelectorAll("input[name="+JSON.stringify(""+n)+'][type="radio"]'),n=0;n<t.length;n++){var r=t[n];if(r!==e&&r.form===e.form){var l=Al(r);if(!l)throw Error(N(90));su(r),Mi(r,l)}}}break;case"textarea":au(e,t);break;case"select":n=t.value,n!=null&&yt(e,!!t.multiple,n,!1)}};hu=so;vu=nt;var qp={usingClientEntryPoint:!1,Events:[Pr,dt,Al,pu,mu,so]},Kt={findFiberByHostInstance:Qn,bundleType:0,version:"18.3.1",rendererPackageName:"react-dom"},bp={bundleType:Kt.bundleType,version:Kt.version,rendererPackageName:Kt.rendererPackageName,rendererConfig:Kt.rendererConfig,overrideHookState:null,overrideHookStateDeletePath:null,overrideHookStateRenamePath:null,overrideProps:null,overridePropsDeletePath:null,overridePropsRenamePath:null,setErrorHandler:null,setSuspenseHandler:null,scheduleUpdate:null,currentDispatcherRef:kn.ReactCurrentDispatcher,findHostInstanceByFiber:function(e){return e=xu(e),e===null?null:e.stateNode},findFiberByHostInstance:Kt.findFiberByHostInstance||Jp,findHostInstancesForRefresh:null,scheduleRefresh:null,scheduleRoot:null,setRefreshHandler:null,getCurrentFiber:null,reconcilerVersion:"18.3.1-next-f1338f8080-20240426"};if(typeof __REACT_DEVTOOLS_GLOBAL_HOOK__<"u"){var Yr=__REACT_DEVTOOLS_GLOBAL_HOOK__;if(!Yr.isDisabled&&Yr.supportsFiber)try{$l=Yr.inject(bp),an=Yr}catch{}}Fe.__SECRET_INTERNALS_DO_NOT_USE_OR_YOU_WILL_BE_FIRED=qp;Fe.createPortal=function(e,n){var t=2<arguments.length&&arguments[2]!==void 0?arguments[2]:null;if(!mo(n))throw Error(N(200));return Xp(e,n,null,t)};Fe.createRoot=function(e,n){if(!mo(e))throw Error(N(299));var t=!1,r="",l=Zc;return n!=null&&(n.unstable_strictMode===!0&&(t=!0),n.identifierPrefix!==void 0&&(r=n.identifierPrefix),n.onRecoverableError!==void 0&&(l=n.onRecoverableError)),n=co(e,1,!1,null,null,t,!1,r,l),e[yn]=n.current,hr(e.nodeType===8?e.parentNode:e),new po(n)};Fe.findDOMNode=function(e){if(e==null)return null;if(e.nodeType===1)return e;var n=e._reactInternals;if(n===void 0)throw typeof e.render=="function"?Error(N(188)):(e=Object.keys(e).join(","),Error(N(268,e)));return e=xu(n),e=e===null?null:e.stateNode,e};Fe.flushSync=function(e){return nt(e)};Fe.hydrate=function(e,n,t){if(!Yl(n))throw Error(N(200));return Gl(null,e,n,!0,t)};Fe.hydrateRoot=function(e,n,t){if(!mo(e))throw Error(N(405));var r=t!=null&&t.hydratedSources||null,l=!1,i="",s=Zc;if(t!=null&&(t.unstable_strictMode===!0&&(l=!0),t.identifierPrefix!==void 0&&(i=t.identifierPrefix),t.onRecoverableError!==void 0&&(s=t.onRecoverableError)),n=Jc(n,null,e,1,t??null,l,!1,i,s),e[yn]=n.current,hr(e),r)for(e=0;e<r.length;e++)t=r[e],l=t._getVersion,l=l(t._source),n.mutableSourceEagerHydrationData==null?n.mutableSourceEagerHydrationData=[t,l]:n.mutableSourceEagerHydrationData.push(t,l);return new Kl(n)};Fe.render=function(e,n,t){if(!Yl(n))throw Error(N(200));return Gl(null,e,n,!1,t)};Fe.unmountComponentAtNode=function(e){if(!Yl(e))throw Error(N(40));return e._reactRootContainer?(nt(function(){Gl(null,null,e,!1,function(){e._reactRootContainer=null,e[yn]=null})}),!0):!1};Fe.unstable_batchedUpdates=so;Fe.unstable_renderSubtreeIntoContainer=function(e,n,t,r){if(!Yl(t))throw Error(N(200));if(e==null||e._reactInternals===void 0)throw Error(N(38));return Gl(e,n,t,!1,r)};Fe.version="18.3.1-next-f1338f8080-20240426";function qc(){if(!(typeof __REACT_DEVTOOLS_GLOBAL_HOOK__>"u"||typeof __REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE!="function"))try{__REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE(qc)}catch(e){console.error(e)}}qc(),qa.exports=Fe;var em=qa.exports,bc,Ma=em;bc=Ma.createRoot,Ma.hydrateRoot;const nm="ruxi_story",tm=1;let Gr=null;function ed(){return Gr||(Gr=new Promise((e,n)=>{const t=indexedDB.open(nm,tm);t.onupgradeneeded=()=>{const r=t.result;if(r.objectStoreNames.contains("stories")||r.createObjectStore("stories",{keyPath:"id"}),r.objectStoreNames.contains("versions")||r.createObjectStore("versions",{keyPath:"id"}).createIndex("updatedAt","updatedAt"),!r.objectStoreNames.contains("messages")){const l=r.createObjectStore("messages",{keyPath:"id"});l.createIndex("versionId","versionId"),l.createIndex("versionSeq",["versionId","seq"])}r.objectStoreNames.contains("images")||r.createObjectStore("images",{keyPath:"id"}),r.objectStoreNames.contains("kv")||r.createObjectStore("kv",{keyPath:"key"})},t.onsuccess=()=>e(t.result),t.onerror=()=>n(t.error),t.onblocked=()=>n(new Error("数据库被其他页面占用"))}),Gr)}function Ae(e,n,t){return ed().then(r=>new Promise((l,i)=>{const s=r.transaction(e,n),a=t(s.objectStore(e));a.onsuccess=()=>l(a.result),a.onerror=()=>i(a.error)}))}async function rm(){return(await Ae("versions","readonly",n=>n.getAll())).sort((n,t)=>t.updatedAt-n.updatedAt)}function lm(e){return Ae("versions","readonly",n=>n.get(e))}function Cn(e){return Ae("versions","readwrite",n=>n.put(e))}async function im(e){const n=await ho(e);await Promise.all(n.map(t=>nd(t.id))),await Ae("versions","readwrite",t=>t.delete(e))}async function ho(e){return(await Ae("messages","readonly",t=>t.index("versionId").getAll(e))).sort((t,r)=>t.seq-r.seq)}function Zt(e){return Ae("messages","readwrite",n=>n.put(e))}function nd(e){return Ae("messages","readwrite",n=>n.delete(e))}async function sm(e,n){const t=await ho(e);await Promise.all(t.filter(r=>r.seq>=n).map(r=>nd(r.id)))}async function om(e){return Ae("images","readwrite",n=>n.put(e))}function am(e){return Ae("images","readonly",n=>n.get(e))}function um(e){return Ae("kv","readonly",n=>n.get(e)).then(n=>n?.value)}function cm(e,n){return Ae("kv","readwrite",t=>t.put({key:e,value:n}))}const td="settings",dm={baseUrl:"https://api.deepseek.com/v1",apiKey:"",model:"deepseek-chat",temperature:1.2,imageEnabled:!0,maxTokens:900,contextCheck:!0};async function fm(){const e=await um(td),n={...dm,...e??{}};return(!n.maxTokens||n.maxTokens<=700)&&(n.maxTokens=900),n}function pm(e){return cm(td,e)}async function mm(){const e=await Ae("versions","readonly",t=>t.getAll()),n=await Ae("messages","readonly",t=>t.getAll());return{app:"ruxi",schema:1,exportedAt:Date.now(),versions:e,messages:n}}async function hm(e){if(!e||!Array.isArray(e.versions)||!Array.isArray(e.messages))throw new Error("不是有效的入戏备份文件");return await new Promise((n,t)=>{ed().then(r=>{const l=r.transaction(["versions","messages"],"readwrite");for(const i of e.versions)i&&i.id&&l.objectStore("versions").put(i);for(const i of e.messages)i&&i.id&&l.objectStore("messages").put(i);l.oncomplete=()=>n(),l.onerror=()=>t(l.error)}).catch(t)}),{versions:e.versions.length,messages:e.messages.length}}function vm(e,n){return`${e.replace(/\/+$/,"")}${n}`}function gm(e,n){const t=n.slice(0,260).replace(/\s+/g," ");return e===401?"API Key 无效或未填写，去设置里检查一下。":e===402?"账户余额不足。":e===429?"请求太频繁或额度用尽，等一会儿再试。":e===404?`接口地址不对（404）。检查 Base URL 是否以 /v1 结尾。${t}`:`接口报错 ${e}：${t}`}async function gs(e,n,t={}){if(!e.apiKey.trim())throw new Error("还没有填 API Key，先去右上角设置里填。");const r=await fetch(vm(e.baseUrl,"/chat/completions"),{method:"POST",headers:{"Content-Type":"application/json",Authorization:`Bearer ${e.apiKey.trim()}`},body:JSON.stringify({model:e.model,messages:n,stream:!0,temperature:t.temperature??e.temperature,max_tokens:t.maxTokens??e.maxTokens}),signal:t.signal});if(!r.ok)throw new Error(gm(r.status,await r.text().catch(()=>"")));if(!r.body)throw new Error("接口没有返回内容流。");const l=r.body.getReader(),i=new TextDecoder;let s="",a="";for(;;){const{done:u,value:c}=await l.read();if(u)break;s+=i.decode(c,{stream:!0});let h;for(;(h=s.indexOf(`
`))>=0;){const v=s.slice(0,h).trim();if(s=s.slice(h+1),!v.startsWith("data:"))continue;const m=v.slice(5).trim();if(!(!m||m==="[DONE]"))try{const w=JSON.parse(m)?.choices?.[0]?.delta?.content;typeof w=="string"&&w&&(a+=w,t.onDelta?.(a))}catch{}}}if(!a.trim())throw new Error("模型没有返回内容，重试一次或换个模型。");return a}async function Ll(e,n,t={}){return gs(e,n,{...t,maxTokens:t.maxTokens??900,temperature:t.temperature??.6})}function ys(e){const n=e.replace(/```json/gi,"").replace(/```/g,""),t=n.indexOf("{"),r=n.lastIndexOf("}");if(t<0||r<=t)return null;try{return JSON.parse(n.slice(t,r+1))}catch{return null}}function cn(e="id"){const n=Math.random().toString(36).slice(2,10);return`${e}_${Date.now().toString(36)}_${n}`}function rd(e){return new Promise(n=>setTimeout(n,e))}function Xl(e,n,t){return Math.max(n,Math.min(t,e))}const La=e=>String(e).padStart(2,"0");function ld(e){const n=new Date(e);return`${La(n.getHours())}:${La(n.getMinutes())}`}function ym(e){const n=new Date(e),t=new Date;if(n.getFullYear()===t.getFullYear()&&n.getMonth()===t.getMonth()&&n.getDate()===t.getDate())return ld(e);const l=new Date(t.getTime()-864e5);return n.getFullYear()===l.getFullYear()&&n.getMonth()===l.getMonth()&&n.getDate()===l.getDate()?"昨天":n.getFullYear()===t.getFullYear()?`${n.getMonth()+1}月${n.getDate()}日`:`${n.getFullYear()}/${n.getMonth()+1}/${n.getDate()}`}function xm(e){return e<10?"陌生":e<25?"生疏":e<45?"熟悉":e<65?"亲近":e<85?"心动":"依赖"}function wm(e){return["japanese anime illustration","visual novel CG",e.gender==="男"?"1boy":e.gender==="女"?"1girl":"character",e.personality?e.personality:"","big eyes","soft blush",e.background?e.background:"","cel shaded flat coloring","clean lineart","upper body","simple background","masterpiece","high quality"].filter(Boolean).join(", ")}function id(e){let n=2166136261;for(let t=0;t<e.length;t++)n^=e.charCodeAt(t),n=Math.imul(n,16777619);return Math.abs(n)%1e6}const Ia=45e3;let Xr=0;function km(e,n,t=512){return`https://image.pollinations.ai/prompt/${encodeURIComponent(e)}?width=${t}&height=${t}&seed=${n}&nologo=true`}async function sd(e,n){try{const r=(await Ll(e,[{role:"system",content:"你是二次元角色立绘的提示词生成器。把角色设定转成一段英文 Stable Diffusion 提示词，只输出提示词本身，不要解释、不要引号、不要换行。必须严格按这个模板用逗号分隔：japanese anime illustration, visual novel CG, {1girl 或 1boy}, {发型发色}, {服装}, {表情神态}, big eyes, soft blush, {气质关键词}, cel shaded flat coloring, clean lineart, upper body, simple background, masterpiece, high quality。禁止出现 photo、realistic、3d render、hyperrealistic 这类词；不要写角色名字；不超过 50 个单词。"},{role:"user",content:`名字：${n.name}
性别：${n.gender}
背景：${n.background||"未写"}
性格：${n.personality||"未写"}`}],{maxTokens:220,temperature:.6})).replace(/```/g,"").replace(/[\r\n]+/g," ").trim().slice(0,320);if(r.length>20)return r}catch{}return wm(n)}async function od(e,n,t={}){const r=Ia-(Date.now()-Xr);r>0&&Xr>0&&(t.onWait?.(r),await rd(r)),Xr=Date.now();const l=new AbortController,i=setTimeout(()=>l.abort(),12e4);try{const s=await fetch(km(e,n),{signal:l.signal});if(!s.ok){if(s.status===402||s.status===429){const u=Number(s.headers.get("retry-after")||0),c=u>0?u*1e3:45e3;throw Xr=Date.now()+c-Ia,new Error(`免费图床 ${Math.round(c/1e3)} 秒限一张，稍等一下再生成。`)}throw new Error(`画图失败（${s.status}），稍后再试。`)}const a=await s.blob();if(!a.size)throw new Error("画图返回了空内容。");if(a.type.includes("json"))throw new Error("图床返回了错误信息，稍后再试。");return a}catch(s){throw s?.name==="AbortError"?new Error("画图超时了，稍后再试。"):s}finally{clearTimeout(i)}}async function xs(e){const n=cn("img"),t={id:n,blob:e,createdAt:Date.now()};return await om(t),n}const $a=new Map;async function Sm(e){const n=$a.get(e);if(n)return n;const t=await am(e);if(!t)return null;const r=URL.createObjectURL(t.blob);return $a.set(e,r),r}function jm(e){const[n,t]=M.useState(null);return M.useEffect(()=>{let r=!0;if(!e){t(null);return}return Sm(e).then(l=>{r&&t(l)}).catch(()=>{}),()=>{r=!1}},[e]),n}function Nm(e,n){let t=0;for(let r=0;r<e.length;r++)t=(t*31+e.charCodeAt(r))%360;return n==="男"?198+t%40:n==="女"?318+t%42:t}function hn({avatarId:e,name:n,gender:t,size:r=38,onClick:l,className:i}){const s=jm(e),a=(n||"?").trim().slice(0,1),u=Nm(n||"?",t),c={width:r,height:r,fontSize:Math.max(12,r*.4),background:s?"#e9eef6":`linear-gradient(135deg, hsl(${u} 72% 88%), hsl(${(u+34)%360} 68% 80%))`,color:`hsl(${u} 42% 38%)`};return o.jsx("button",{type:"button",className:`avatar${l?" tappable":""}${i?` ${i}`:""}`,style:c,onClick:l,"aria-label":n,children:s?o.jsx("img",{src:s,alt:n}):a})}const tn=e=>({width:e,height:e,viewBox:"0 0 24 24",fill:"none",stroke:"currentColor",strokeWidth:1.8,strokeLinecap:"round",strokeLinejoin:"round"}),ad=({size:e=22})=>o.jsx("svg",{...tn(e),children:o.jsx("path",{d:"M15 5l-7 7 7 7"})}),ud=({size:e=22})=>o.jsx("svg",{...tn(e),children:o.jsx("path",{d:"M12 5v14M5 12h14"})}),cd=({size:e=21})=>o.jsxs("svg",{...tn(e),children:[o.jsx("circle",{cx:"12",cy:"12",r:"3.2"}),o.jsx("path",{d:"M19.4 15a1.7 1.7 0 00.34 1.87l.06.06a2 2 0 11-2.83 2.83l-.06-.06a1.7 1.7 0 00-1.87-.34 1.7 1.7 0 00-1.03 1.56V21a2 2 0 11-4 0v-.11A1.7 1.7 0 008.4 19.3a1.7 1.7 0 00-1.87.34l-.06.06a2 2 0 11-2.83-2.83l.06-.06A1.7 1.7 0 004.04 15a1.7 1.7 0 00-1.56-1.03H2.4a2 2 0 110-4h.11A1.7 1.7 0 004.04 8.9a1.7 1.7 0 00-.34-1.87l-.06-.06A2 2 0 116.47 4.14l.06.06a1.7 1.7 0 001.87.34H8.4a1.7 1.7 0 001.03-1.56V3a2 2 0 114 0v.11a1.7 1.7 0 001.03 1.56 1.7 1.7 0 001.87-.34l.06-.06a2 2 0 112.83 2.83l-.06.06a1.7 1.7 0 00-.34 1.87v.02a1.7 1.7 0 001.56 1.03H21a2 2 0 110 4h-.11A1.7 1.7 0 0019.4 15z"})]}),Cm=({size:e=20})=>o.jsx("svg",{...tn(e),children:o.jsx("path",{d:"M12 19V5M6 11l6-6 6 6"})}),Em=({size:e=18})=>o.jsx("svg",{width:e,height:e,viewBox:"0 0 24 24",fill:"currentColor",children:o.jsx("rect",{x:"6.5",y:"6.5",width:"11",height:"11",rx:"2.5"})}),_m=({size:e=21})=>o.jsxs("svg",{...tn(e),children:[o.jsx("circle",{cx:"9",cy:"8",r:"3.2"}),o.jsx("path",{d:"M3 20a6 6 0 0112 0"}),o.jsx("path",{d:"M16 5.2a3.2 3.2 0 010 5.6M17.5 20a6 6 0 00-2-4.47"})]}),Ra=({size:e=14})=>o.jsxs("svg",{...tn(e),children:[o.jsx("path",{d:"M12 20h9"}),o.jsx("path",{d:"M16.5 3.5a2.1 2.1 0 013 3L7 19l-4 1 1-4z"})]}),dd=({size:e=18})=>o.jsx("svg",{...tn(e),children:o.jsx("path",{d:"M6 6l12 12M18 6L6 18"})}),Pm=({size:e=18})=>o.jsx("svg",{...tn(e),children:o.jsx("path",{d:"M3 6h18M8 6V4h8v2M6 6l1 14h10l1-14"})}),Tm=({size:e=20})=>o.jsxs("svg",{width:e,height:e,viewBox:"0 0 24 24",fill:"currentColor",children:[o.jsx("circle",{cx:"5",cy:"12",r:"1.7"}),o.jsx("circle",{cx:"12",cy:"12",r:"1.7"}),o.jsx("circle",{cx:"19",cy:"12",r:"1.7"})]}),fd=({size:e=16})=>o.jsxs("svg",{...tn(e),children:[o.jsx("path",{d:"M12 3l1.8 4.7L18.5 9.5 13.8 11.3 12 16l-1.8-4.7L5.5 9.5l4.7-1.8z"}),o.jsx("path",{d:"M18.5 15.5l.8 2 2 .8-2 .8-.8 2-.8-2-2-.8 2-.8z"})]}),zm=({size:e=18})=>o.jsx("svg",{...tn(e),children:o.jsx("path",{d:"M9 6l6 6-6 6"})}),Mm=({size:e=16})=>o.jsxs("svg",{...tn(e),children:[o.jsx("path",{d:"M2 12s3.6-6.5 10-6.5S22 12 22 12s-3.6 6.5-10 6.5S2 12 2 12z"}),o.jsx("circle",{cx:"12",cy:"12",r:"2.6"})]});function Lm({onOpen:e,onNew:n,onCopy:t,onEdit:r,onDelete:l,onOpenSettings:i}){const[s,a]=M.useState(null),[u,c]=M.useState(null);return M.useEffect(()=>{rm().then(a).catch(()=>a([]))},[]),o.jsxs("div",{className:"app",children:[o.jsxs("header",{className:"topbar",children:[o.jsxs("div",{className:"topbar-main",style:{paddingLeft:8},children:[o.jsx("div",{className:"topbar-title",children:"入戏"}),o.jsx("div",{className:"topbar-sub",children:"AI 剧情群聊"})]}),o.jsx("button",{className:"icon-btn",onClick:i,"aria-label":"设置",children:o.jsx(cd,{})}),o.jsx("button",{className:"icon-btn",onClick:n,"aria-label":"新建故事",children:o.jsx(ud,{})})]}),o.jsxs("div",{className:"page",children:[s===null?o.jsx("div",{className:"empty",children:"正在读取…"}):s.length===0?o.jsxs("div",{className:"empty",children:[o.jsx("div",{className:"big",children:"🎬"}),"还没有故事。",o.jsx("br",{}),"点右上角的 ＋ 建一个，填好人和背景就能开场。"]}):o.jsx("div",{className:"story-list",children:s.map(h=>{const v=h.cards.find(m=>m.isProtagonist)??h.cards[0];return o.jsxs("div",{className:"story-item",onClick:()=>e(h.id),children:[o.jsx(hn,{avatarId:v?.avatarId,name:v?.name||h.storyName,size:48}),o.jsxs("div",{className:"story-main",children:[o.jsxs("div",{className:"story-name",children:[o.jsx("span",{style:{overflow:"hidden",textOverflow:"ellipsis",whiteSpace:"nowrap"},children:h.storyName}),o.jsx("span",{className:"tag",children:h.name})]}),o.jsx("div",{className:"story-preview",children:h.preview||`${h.cards.length+1} 人 · ${h.background.slice(0,24)||"还没开场"}`})]}),o.jsx("div",{className:"story-time",children:ym(h.updatedAt)}),o.jsx("button",{className:"icon-btn",style:{width:28,height:28},onClick:m=>{m.stopPropagation(),c(h)},"aria-label":"更多",children:o.jsx(Tm,{size:18})})]},h.id)})}),o.jsx("div",{className:"inline-note",style:{marginTop:18,textAlign:"center"},children:"数据只存在这台手机上"})]}),u?o.jsx("div",{className:"sheet-mask",onClick:()=>c(null),children:o.jsxs("div",{className:"sheet",onClick:h=>h.stopPropagation(),children:[o.jsx("div",{className:"sheet-grip"}),o.jsx("div",{className:"sheet-head",children:o.jsx("div",{className:"sheet-title",children:u.storyName})}),o.jsx("button",{className:"btn btn-block",style:{marginBottom:8},onClick:()=>{t(u),c(null)},children:"新建一个版本（继承角色，从开场重来）"}),o.jsx("button",{className:"btn btn-block",style:{marginBottom:8},onClick:()=>{r(u),c(null)},children:"编辑背景和角色卡"}),o.jsx("button",{className:"btn btn-block btn-danger",onClick:()=>{l(u),c(null)},children:"删除这个故事"})]})}):null]})}const Oa="@@STATE";function Im(e){const n=[];let t="",r="speech";const l=()=>{const i=t.replace(/^[\s\u3000]+|[\s\u3000]+$/g,"");i&&n.push({type:r,text:i}),t=""};for(let i=0;i<e.length;i++){const s=e[i];if(s==="「"){l(),r="action";continue}if(s==="」"&&r==="action"){l(),r="speech";continue}if(s==="（"){l(),r="thought";continue}if(s==="）"&&r==="thought"){l(),r="speech";continue}if(s==="("&&r==="speech"&&(i===0||e[i-1]===`
`)){l(),r="thought";continue}if(s===")"&&r==="thought"){l(),r="speech";continue}t+=s}return l(),n}function $m(e){if(!e)return null;let n=String(e).trim();n=n.replace(/```json/gi,"").replace(/```/g,"").trim();const t=n.indexOf("{");if(t<0)return null;const r=n.lastIndexOf("}");if(r<=t)return null;try{return JSON.parse(n.slice(t,r+1))}catch{return null}}function Nr(e){let n=String(e??""),t=null;const r=n.match(/^\s*@@@\s*([^\n\r]+)/);r&&(t=r[1].trim(),n=n.slice(r[0].length));let l=null;const i=n.indexOf(Oa);if(i>=0&&(l=n.slice(i+Oa.length).trim(),n=n.slice(0,i)),t){const a=t.replace(/[.*+?^${}()|[\]\\]/g,"\\$&"),u=[new RegExp(`^[\\s\\u3000]*@@@[\\s\\u3000]*${a}[\\s\\u3000]*[：:]?`),new RegExp(`^[\\s\\u3000]*${a}[\\s\\u3000]*[：:]`)];for(let c=0;c<3;c++){let h=!1;for(const v of u){const m=n.replace(v,"");m!==n&&(n=m,h=!0)}if(!h)break}}n=n.replace(/[\s\u3000]+状态[：:][^\n]*$/,""),n=n.replace(/[\s\u3000]*@@[A-Za-z]*[\s\u3000]*$/,"");const s=n.replace(/^\s+/,"");return{speaker:t,body:s,blocks:Im(s),state:$m(l),stateRaw:l}}function Jn(e){return e.map(n=>n.type==="action"?`「${n.text}」`:n.type==="thought"?`（${n.text}）`:n.text).join("")}async function Rm(e,n=512){const t=document.createElement("canvas");t.width=n,t.height=n;const r=t.getContext("2d");if(!r)throw new Error("浏览器不支持图片处理");let l=null,i=0,s=0,a=null;try{const m=await createImageBitmap(e);l=m,i=m.width,s=m.height,a=()=>m.close?.()}catch{const m=URL.createObjectURL(e);try{const g=await new Promise((w,j)=>{const C=new Image;C.onload=()=>w(C),C.onerror=()=>j(new Error("这张图读不出来，换一张试试")),C.src=m});l=g,i=g.naturalWidth,s=g.naturalHeight,a=()=>URL.revokeObjectURL(m)}catch(g){throw URL.revokeObjectURL(m),g}}const u=Math.min(i,s),c=(i-u)/2,h=(s-u)/2;r.drawImage(l,c,h,u,u,0,0,n,n),a?.();const v=await new Promise(m=>t.toBlob(m,"image/jpeg",.9));if(!v)throw new Error("图片处理失败");return v}function vo({title:e,text:n,okText:t="确定",cancelText:r="取消",danger:l,onOk:i,onCancel:s}){return o.jsx("div",{className:"dialog-mask",onClick:s,children:o.jsxs("div",{className:"dialog",onClick:a=>a.stopPropagation(),children:[o.jsx("h3",{children:e}),n?o.jsx("p",{children:n}):null,o.jsxs("div",{className:"dialog-actions",children:[o.jsx("button",{className:"btn",onClick:s,children:r}),o.jsx("button",{className:`btn ${l?"btn-danger":"btn-primary"}`,onClick:i,children:t})]})]})})}function ji(e=!1){return{id:cn("card"),name:"",gender:"女",relation:"",background:"",personality:"",initialAffinity:20,isProtagonist:e}}function Om(e){const n=e.match(/^(.*?)(\d+)$/);return n?`${n[1]}${Number(n[2])+1}`:`${e}2`}function Da({card:e,settings:n,onChange:t,onToast:r,placeholderName:l="?"}){const[i,s]=M.useState(!1),a=typeof window<"u"&&!!window.matchMedia?.("(display-mode: standalone)").matches;async function u(h){const v=h.target.files?.[0];if(h.target.value="",!!v)try{s(!0);const m=await Rm(v,512),g=await xs(m);t({avatarId:g})}catch(m){r(m?.message||"图片处理失败")}finally{s(!1)}}async function c(){if(!n.imageEnabled){r("设置里关掉了 AI 画头像");return}try{s(!0);const h=await sd(n,e),v=await od(h,id(e.id),{onWait:g=>r(`免费图床 45 秒限一张，等 ${Math.ceil(g/1e3)} 秒…`)}),m=await xs(v);t({avatarId:m,avatarPrompt:h})}catch(h){r(h?.message||"生成失败")}finally{s(!1)}}return o.jsxs("div",{className:"avatar-edit",children:[o.jsx(hn,{avatarId:e.avatarId,name:e.name||l,size:56}),o.jsxs("div",{className:"avatar-edit-actions",children:[o.jsxs("label",{className:"mini-btn",children:["从相册选",o.jsx("input",{type:"file",accept:"image/*",className:"file-input",onChange:u,disabled:i})]}),o.jsxs("label",{className:"mini-btn",children:["文件管理",o.jsx("input",{type:"file",className:"file-input",onChange:u,disabled:i})]}),o.jsx("button",{className:"mini-btn",onClick:c,disabled:i,children:i?"处理中…":"AI 生成"}),e.avatarId?o.jsx("button",{className:"mini-btn",onClick:()=>t({avatarId:void 0}),children:"清除"}):null]}),a?o.jsx("div",{className:"inline-note",style:{padding:"0 0 8px",fontSize:11},children:"桌面图标里如果相册弹不出来，改用「文件管理」入口；还不行就用 Chrome 打开同一网址换头像，两边数据是通的。"}):null]})}function Dm({mode:e,source:n,settings:t,onBack:r,onDone:l}){const i=e==="edit"&&!!n,s=n??null,[a,u]=M.useState(s?.storyName??""),[c,h]=M.useState(i?s.name:s?Om(s.name):"故事1"),[v,m]=M.useState(s?.background??""),[g,w]=M.useState(s?.myCard??{...ji(!1),name:"",gender:"男",relation:"",initialAffinity:0}),[j,C]=M.useState(s?.cards?.length?s.cards.map(y=>({...y})):[ji(!0)]),[f,d]=M.useState(j[0]?.id??null),[p,S]=M.useState("me"),[k,_]=M.useState(""),[P,z]=M.useState(null),[B,O]=M.useState(null),[X,Se]=M.useState(!1),[Be,Ve]=M.useState(null),_e=y=>{z(y),setTimeout(()=>z(I=>I===y?null:I),2600)},A=(y,I)=>C($=>$.map(se=>se.id===y?{...se,...I}:se)),K=y=>C(I=>I.map($=>({...$,isProtagonist:$.id===y}))),E=M.useMemo(()=>a.trim()?g.name.trim()?j.length?j.some(y=>!y.name.trim())?"有角色卡还没填名字":j.some(y=>y.isProtagonist)?null:"选一个主角":"至少要有一个角色卡":"「我」得有个名字":"给这个故事起个名字",[a,g.name,j]);async function L(){if(E){Ve(E);return}Se(!0),Ve(null);try{const y=Date.now(),I=j.find(J=>J.isProtagonist);if(i&&s){const J={...s,storyName:a.trim(),name:c.trim()||s.name,background:v.trim(),myCard:g,cards:j,updatedAt:y};J.cards.some(de=>de.id===I.id)||(J.cards=J.cards.map(de=>({...de,isProtagonist:de.id===I.id}))),await Cn(J),l(J.id,!1);return}const $={id:cn("ver"),storyId:s?.storyId??cn("story"),storyName:a.trim(),name:c.trim()||"故事1",background:v.trim(),createdAt:y,updatedAt:y,myCard:g,cards:j,scene:"",storyTime:"",present:j.map(J=>J.name).filter(Boolean),threads:[],goal:"",summary:"",summaryUpTo:0,preview:""},se=k.trim();if(se){const J=Nr(se),de=J.blocks.length?J.blocks:[{type:"speech",text:se}],oe=p==="me",rn=oe?g.name:j.find(lt=>lt.id===p)?.name,$t={id:cn("msg"),versionId:$.id,seq:1,role:oe?"mine":"character",charId:oe?void 0:p,charName:rn,blocks:de,raw:se,createdAt:y};$.preview=se.slice(0,60),await Zt($t)}await Cn($),l($.id,!0)}catch(y){Ve(y?.message||"保存失败")}finally{Se(!1)}}return o.jsxs("div",{className:"app",children:[o.jsxs("header",{className:"topbar",children:[o.jsx("button",{className:"icon-btn",onClick:r,children:o.jsx(ad,{})}),o.jsxs("div",{className:"topbar-main",children:[o.jsx("div",{className:"topbar-title",children:i?"编辑设定":s?"新建版本":"新建故事"}),o.jsx("div",{className:"topbar-sub",children:i?"改完立即生效":"填好这些就能开场"})]})]}),o.jsxs("div",{className:"page",children:[s&&!i?o.jsxs("div",{className:"inline-note",style:{paddingBottom:6},children:["继承自「",s.storyName," · ",s.name,"」的角色和背景，聊天记录从零开始。"]}):null,o.jsx("div",{className:"section-title",children:"故事"}),o.jsxs("div",{className:"field",children:[o.jsx("label",{children:"故事名"}),o.jsx("input",{className:"input",value:a,onChange:y=>u(y.target.value),placeholder:"比如：雨夜的第七封信"})]}),o.jsxs("div",{className:"field",children:[o.jsx("label",{children:"版本名"}),o.jsx("input",{className:"input",value:c,onChange:y=>h(y.target.value),placeholder:"故事1"})]}),o.jsxs("div",{className:"field",children:[o.jsx("label",{children:"世界观与背景（会一直作为设定喂给 AI）"}),o.jsx("textarea",{className:"textarea",value:v,onChange:y=>m(y.target.value),placeholder:"时代、地点、几个人之间是什么关系、故事开始的处境……写得越具体，AI 越不容易乱来。",style:{minHeight:108}})]}),o.jsx("div",{className:"section-title",children:"我的角色（你自己扮演）"}),o.jsxs("div",{className:"card-editor",children:[o.jsxs("div",{className:"card-head",children:[o.jsx(hn,{avatarId:g.avatarId,name:g.name||"我",size:38}),o.jsxs("div",{className:"card-head-main",children:[o.jsx("div",{className:"card-head-name",children:g.name||"未命名"}),o.jsx("div",{className:"card-head-sub",children:"你说的话都由他来说"})]})]}),o.jsxs("div",{className:"card-body",children:[o.jsx(Da,{card:g,settings:t,onChange:y=>w(I=>({...I,...y})),onToast:_e,placeholderName:"我"}),o.jsxs("div",{className:"row-2",children:[o.jsxs("div",{className:"field",children:[o.jsx("label",{children:"名字"}),o.jsx("input",{className:"input",value:g.name,onChange:y=>w(I=>({...I,name:y.target.value})),placeholder:"你的角色名"})]}),o.jsxs("div",{className:"field",children:[o.jsx("label",{children:"性别"}),o.jsxs("select",{className:"select",value:g.gender,onChange:y=>w(I=>({...I,gender:y.target.value})),children:[o.jsx("option",{children:"男"}),o.jsx("option",{children:"女"}),o.jsx("option",{children:"其他"})]})]})]}),o.jsxs("div",{className:"field",children:[o.jsx("label",{children:"设定（身份、处境、性格，可留空）"}),o.jsx("textarea",{className:"textarea",value:g.personality,onChange:y=>w(I=>({...I,personality:y.target.value})),placeholder:"比如：28 岁，报社记者，嘴硬心软，正在查一桩旧案。",style:{minHeight:62}})]})]})]}),o.jsx("div",{className:"section-title",children:"角色卡（其余角色都由 AI 扮演）"}),j.map(y=>{const I=f===y.id;return o.jsxs("div",{className:"card-editor",children:[o.jsxs("div",{className:"card-head",onClick:()=>d(I?null:y.id),children:[o.jsx(hn,{avatarId:y.avatarId,name:y.name||"?",size:38}),o.jsxs("div",{className:"card-head-main",children:[o.jsxs("div",{className:"card-head-name",children:[y.name||"未命名",y.isProtagonist?o.jsx("span",{className:"badge",children:"主角"}):null,y.aiCreated?o.jsx("span",{className:"badge gray",children:"AI 补充"}):null]}),o.jsx("div",{className:"card-head-sub",children:[y.gender,y.relation].filter(Boolean).join(" · ")||"点头像旁边展开填写"})]}),o.jsx("button",{className:"icon-btn",style:{width:30,height:30},onClick:$=>{$.stopPropagation(),O(y)},children:o.jsx(Pm,{size:16})})]}),I?o.jsxs("div",{className:"card-body",children:[o.jsx(Da,{card:y,settings:t,onChange:$=>A(y.id,$),onToast:_e}),o.jsxs("div",{className:"row-2",children:[o.jsxs("div",{className:"field",children:[o.jsx("label",{children:"名字"}),o.jsx("input",{className:"input",value:y.name,onChange:$=>A(y.id,{name:$.target.value}),placeholder:"角色名"})]}),o.jsxs("div",{className:"field",children:[o.jsx("label",{children:"性别"}),o.jsxs("select",{className:"select",value:y.gender,onChange:$=>A(y.id,{gender:$.target.value}),children:[o.jsx("option",{children:"男"}),o.jsx("option",{children:"女"}),o.jsx("option",{children:"其他"})]})]})]}),o.jsxs("div",{className:"row-2",children:[o.jsxs("div",{className:"field",children:[o.jsx("label",{children:"与我的关系"}),o.jsx("input",{className:"input",value:y.relation,onChange:$=>A(y.id,{relation:$.target.value}),placeholder:"同事 / 青梅竹马 / 债主"})]}),o.jsxs("div",{className:"field",children:[o.jsxs("label",{children:["初始好感 ",y.initialAffinity]}),o.jsx("input",{type:"range",min:0,max:100,value:y.initialAffinity,onChange:$=>A(y.id,{initialAffinity:Xl(Number($.target.value),0,100)})})]})]}),o.jsxs("div",{className:"field",children:[o.jsx("label",{children:"背景"}),o.jsx("textarea",{className:"textarea",value:y.background,onChange:$=>A(y.id,{background:$.target.value}),placeholder:"身份、经历、现在的处境",style:{minHeight:58}})]}),o.jsxs("div",{className:"field",children:[o.jsx("label",{children:"性格"}),o.jsx("textarea",{className:"textarea",value:y.personality,onChange:$=>A(y.id,{personality:$.target.value}),placeholder:"说话方式、脾气、在意什么、有什么习惯动作",style:{minHeight:58}})]}),o.jsx("button",{className:`btn ${y.isProtagonist?"btn-primary":""}`,onClick:()=>K(y.id),disabled:y.isProtagonist,children:y.isProtagonist?"就是主角":"设为主角"})]}):null]},y.id)}),o.jsxs("button",{className:"btn btn-block",style:{marginTop:4},onClick:()=>{const y=ji(!1);C(I=>[...I,y]),d(y.id)},children:[o.jsx(ud,{size:18})," 添加角色卡"]}),i?null:o.jsxs(o.Fragment,{children:[o.jsx("div",{className:"section-title",children:"开场"}),o.jsx("div",{className:"inline-note",children:"开场白由你决定。格式和聊天里一样：「动作」（想法）台词，可以留空让 AI 自己开。"}),o.jsxs("div",{className:"field",children:[o.jsx("label",{children:"第一个人是谁"}),o.jsxs("select",{className:"select",value:p,onChange:y=>S(y.target.value),children:[o.jsxs("option",{value:"me",children:["我（",g.name||"我的角色","）"]}),j.map(y=>o.jsx("option",{value:y.id,children:y.name||"未命名"},y.id))]})]}),o.jsxs("div",{className:"field",children:[o.jsx("label",{children:"开场内容"}),o.jsx("textarea",{className:"textarea",value:k,onChange:y=>_(y.target.value),placeholder:`「他把伞收起来，水顺着伞骨滴在门口」
（这么晚才回来）
你去哪了。`,style:{minHeight:96}})]})]}),Be?o.jsx("div",{className:"err-bar",style:{margin:"12px 0 0"},children:Be}):null,o.jsx("div",{style:{height:12}}),o.jsx("button",{className:"btn btn-primary btn-block",onClick:L,disabled:X,children:X?"保存中…":i?"保存修改":"开始这个故事"}),o.jsxs("div",{className:"inline-note",style:{textAlign:"center",marginTop:10},children:[o.jsx(fd,{size:12})," 之后还能回来改角色卡"]})]}),P?o.jsx("div",{className:"toast",children:P}):null,B?o.jsx(vo,{title:`删除「${B.name||"未命名"}」？`,text:"这张角色卡和它的设定会被移除，已经聊出来的内容不受影响。",okText:"删除",danger:!0,onCancel:()=>O(null),onOk:()=>{C(y=>{const I=y.filter($=>$.id!==B.id);return I.length&&!I.some($=>$.isProtagonist)&&(I[0].isProtagonist=!0),I}),O(null)}}):null]})}const Am=[{id:"00_canteen",keywords:["食堂","打饭","窗口","餐盘","排队"],text:`六食堂二楼的队伍下午五点半就开始拐弯，像一条提前上岗的蛇。

顾北端着空餐盘挤到温小满身后，肩膀一沉，先叹了口长气。温小满脸都没回：“别叹气，烦。”

“我叹我的气，跟你有关系？”

“你的气全喷我后脑勺上了。”

“那说明气是自由的。”

她终于松了一点脖子，侧过头：“你把我发卡碰掉了。”

顾北低头一看，地上什么都没有，他沉默一秒，语气很真诚：“我承认我碰了，但我希望那是个幻觉。”

温小满翻了个白眼，把头转回去，肩膀却绷着，嘴角在笑。

后面排着的是他室友周正，抱着一摞书，硬往里凑：“北哥你排的是红烧肉那队？那是糖醋里脊，看错了吧。”

顾北眯眼盯菜单：“这个窗口写的是‘糖醋里脊’，我认字。”

“那你排它干嘛？”

“我乐意。”

周正“哦”了一声，拖长了调子：“愿意排大长队的，叫乐意。愿意排大长队还站在温小满后面的，叫别的。”

“你哪来那么多定义。”

“我选修了恋爱选修课。”

“旁听生都算不上的东西你别在这开麦。”

温小满没回头，语气平静得过分：“你们两位可以讨论小声一点吗，我耳朵疼。”

顾北立马压低，对周正做了个收声的手势，身子往前一倾，跟温小满保持一个既不太近又能让她听到的距离：“你吃什么，我帮你占位。”

头也不回：“不用。”

“万一我碰巧帮你把餐盘端过去了呢。”

“那你就碰巧端回去了。”

周正插嘴：“她嫌你烦。”

顾北说：“她嘴上嫌。”

温小满终于回头，面无表情地看他一眼：“谁嘴上嫌你。”

“你刚才那句话。”

“我什么都还没说。”

旁边打饭的阿姨隔着玻璃敲了敲：“哎，往前走，别聊了，后面人要疯了。”

队伍挪了两步。温小满站在了窗口前，指着菜：“一份米饭，西红柿炒蛋。”

顾北在她后面探着脖子：“阿姨，那个西红柿炒蛋，多给点汤。”

阿姨抬眼看他：“你点的还是她点的？”

温小满抢先说：“他点的，他想吃汤泡饭。”

“那你多给他一勺是吧。”阿姨说着，一勺汤汁舀进去，又抬头瞅了瞅两人，“小情侣一起省着点吵，别挡路。”

顾北立刻摆手：“不是不是，同学，纯同学。”

周正在后面闷着嗓子笑：“纯同学你手挥那么快干嘛。”

温小满端着盘子走开，走了两步，停下来，回头：“周正，你排哪个窗口。”

“我排这个啊。”

“那你吃什么？”

“我还没想好……哎你别走过去啊。”

她真的走了过去，把盘子往旁边一张空桌上一放，冲顾北的方向抬了抬下巴，没说话，意思分明是——位置我给占了，你快点。

顾北愣了一秒，周正拿胳膊肘撞他：“快去啊，那位置是占给你的，我就当我看不见。”

顾北把餐盘递到窗口：“阿姨，一份红烧肉……对，就那个，看着和里脊差不多那个。”

阿姨：“那是糖醋里脊。”

“行，那就糖醋里脊，再一份米饭，一个青菜，谢谢。”

他端着两份菜走过去的时候，温小满正低头戳自己盘子里的蛋。周正跟在三米后，嘴里念叨着“我不坐那桌，我不坐那桌，我是有尊严的室友”，脚下却一步没落。

温小满看见顾北把盘子放下，嫌弃地挪了挪：“你菜怎么那么油。”

“给你夹一块。”

“不要。”

“那我放你盘子边上。”

“放你那边。”

顾北夹起一块，悬在半空：“你尝不尝？不尝我真吃了。”

温小满盯着那块糖醋里脊看了两秒，筷子一伸，夹走了，咬了一口，说：“一般。”

顾北笑了，对周正说：“她评一般，说明再来一次。”

周正在旁边坐下，一脸看破不说破：“你们俩真行，一个排半小时队，一个占半小时座，我一个陪聊的还坐这儿干什么。”

温小满喝了口汤，淡淡地说：“你就当你在看书。”

“我书都在手里呢。”

“那你看着书，看不下去就数数你今天吃了几个菜。”

顾北在旁边补了一句：“数到十之前别抬头。”

周正举起菜单挡脸：“你们聊，你们聊。”

温小满没理会，忽然开口，声音不高：“下次别站我后面。”

顾北夹菜的手停了一下：“那我站哪。”

“站前面。”

他还没反应过来，她又补了一句：“前面看得见菜。”`},{id:"00_club_booth",keywords:["社团","招新","吉他","摊位","社长"],text:`“同学，你站这儿得有十分钟了吧？”

苏晚把矿泉水瓶往桌上一墩，抬头看他。九月的太阳还挺毒，招新摊支在篮球场边上，她坐了一下午，脸都晒红了。对面那男生背着个双肩包，手里捏着一张传单——不是他们吉他社的，是隔壁街舞社的，边角都快被他捏烂了。

“……啊。”

“啊什么啊，”苏晚拿笔敲了敲桌子，“看上什么了？我们这儿不查岗。想报名就填表，不报就挪个地儿，后面还排着人呢。”

后面没人。周斯年往她身后瞟了一眼，又低下头：“我就看看。”

“看看看十分钟？”苏晚乐了，“观察员啊你？还带出报告的？”

“不是……”他耳根子有点红，把那张传单折了两下塞兜里，又觉得不对，掏出来展平了，最后干脆攥手里，“我看你们这琴行不行。”

“什么？”

“就……外面那把，”他朝摊位边上靠着的木吉他抬了抬下巴，“弦距太高了吧，按着费劲。”

苏晚愣了一下，扭头看那把琴。确实，那是社团公用琴，被一届一届新生弹，品丝都快磨平了。她回头重新打量这人：T恤洗得发软，鞋还挺干净，手指头尖上有茧——不是握笔握出来的那种。

“你学过？”

“学过两年。”

“两年就这胆？站十分钟不敢开口？”

周斯年嘴唇动了动：“……你们摊上写‘零基础包教包会’，我怕我一说学过，你就不收我了。”

苏晚没忍住，笑出声来。旁边宣传部的学妹正在发传单，回头瞅了她一眼。她清了清嗓子，把“报名表”那沓从文件夹里抽出来，“啪”地拍在桌上。

“我们社缺人，明白吗？”她拿笔盖戳了戳纸面，“缺人缺到要上街拉人的地步了。上学期汇报演出，八个节目，四个是我一个人顶的。会弹琴？太好了，我巴不得。”

“我会的不多……”

“多不多回头再说。”苏晚把笔也推过去，“名字。”

他接过笔，悬了一会儿：“周斯年。”

“嗯，字还行。”苏晚歪头看他写，“哪个系的？”

“计算机。”

“哦，那没事，我们社还有一个天天算和弦进行算到半夜的，说要用什么算法优化扫弦，脑子有问题。”

周斯年嘴角抽了一下，好像是忍笑。他把表推回来：“那个……琴，我能调一下吗？”

“你会调？”

“琴颈有点翘，紧一下钢筋就行，”他说完好像觉得自己说得太专业了，赶紧补一句，“不调也行，其实也能弹……”

苏晚把琴拎起来直接递过去：“调。调好了算你义务劳动。”她顿了顿又加一句，“调坏了算你赔。”

周斯年接过琴的时候明显踏实了，翻到背面看了一眼琴颈，手指头摸着弦，整个人就没有刚才那么缩着了。苏晚看他低头拧扳手的样子，忽然想起来什么。

“哎。”

“嗯？”

“你刚才说的那个‘怕我不收你’——”

周斯年手停了一下。

“下回别站十分钟。”苏晚拿了瓶没开的矿泉水搁他手边，“直接说。我听着呢。”

他没抬头，耳朵尖还是红的，但声音比刚才清楚了一点：“好。”

苏晚往后一靠，冲学妹扬了扬下巴：“再把传单拿一沓来。那个……谁，周斯年，你填完表帮我把这琴调好了，回头顺带帮我搬一下架子，晚上排练。”

“今天晚上？”

“怎么，有事？”

“没有。”周斯年把琴颈转过来看了看，声音闷闷的，但嘴角有点压不住，“没有事。”`},{id:"00_lib_desk",keywords:["图书馆","借书","还书","借还","管理员"],text:`下午四点，借还书台上人不多。林见夏把还回来的书一摞一摞码好，扫码枪嘀嘀响。陈鹿抱着那本《无机化学》又来了，书都快被他借烂了。

“同学，还书。”

林见夏抬头看了他一眼，接过书，扫了一下。屏幕跳出来一个红框。

“超期了。”

“啊？”陈鹿挠头，“不会吧，我算着日子呢。”

“写的是上个月二十三号。今天二十九。”

“那我……那我补。”

林见夏指了指旁边贴着的小纸条：“自己扫。在借阅机上补完了再回来。”

“哦哦好。”陈鹿跑去补钱，又跑回来，手里还拿着那张小票，递过去：“补完了！”

林见夏接过小票看了一眼，放桌上，没说什么。陈鹿却没走，站着不动。

后面排着的人举着书等，林见夏偏头：“还借吗？”

“借。”陈鹿赶紧把书推过去，“还借这本。”

林见夏扫完书码，看他一眼：“又借？”

“我……我还没看完。”

“借了一周了。”

“我知道我知道，我记性差，注意力也不太行，每次看着看着就走神了。”

林见夏没接话，把书往他那边推了推。

陈鹿没拿，手指在桌面上敲了两下：“那个……你是不是姓林？”

“嗯。”

“我就知道，我叫陈鹿，大一，化工的。”

“嗯。”

陈鹿等了两秒，没等到下一句，自己笑起来：“你这不说话啊。我天天来，你都没问问我是哪个系的。”

“不用问。”

“怎么不用？”

“系统里有。”

陈鹿噎了一下，又乐了：“行，有道理。那……你每天几点上班？”

林见夏把一本书塞进架子，回头看他：“问这个干嘛？”

“我就想……来还书的时候，找你在。省得你不在，我白跑一趟。”

“我一般不在。”

“那今天在。”

林见夏没回答，低头去处理下一个人。陈鹿往旁边退了半步，没走，抱着书靠柱子站着。过了两分钟，队伍散了，他又凑回来。

“林见夏。”

“嗯。”

“我有个问题，你帮我看看。这本书，第二十一页，这个反应式是不是印错了？配平怎么都对不上。”

林见夏把书翻开，找到那一页，看了几秒：“没错。”

“啊？可我怎么算都不对。”

“产物里少写了一个水。”

“啊？哪里？我看看——”陈鹿凑过来，脑袋差点撞到她手上。林见夏往旁边让了让，把书推给他：“自己看。”

陈鹿盯着看了半天，一拍脑袋：“还真是！我瞎了。谢谢你啊。”

“嗯。”

陈鹿把书往包里塞，塞到一半停住：“那我明天还来。”

“还书就还书，不用跟我说。”

“那……顺便问问你吃饭了没。”

林见夏终于抬起头，看了他一会儿。陈鹿被看得有点心虚，把书按进包里，笑得很不自然：“行，当我没说。”

他转身走了两步，听见后面传来一句：“我五点换班。”

陈鹿回头：“五点是吧？我在门口等你。”

“我没说要等你。”

“我知道，是我要等。”

林见夏拿起扫码枪，对着下一个人：“借书还是还书。”

陈鹿在她背后挥了下手：“五点见，林见夏。”

她没应声。等门口脚步声远了，才把扫码枪放下，看了一眼桌上那张补款的小票，折了一下，塞进了口袋。`},{id:"00_rain_door",keywords:["雨","教学楼","伞","下雨"],text:`雨下得没什么章法，斜着泼，教学楼门口的台阶被浇得湿亮湿亮的，像抹了层油。许知意站在玻璃门里头，手心贴着冰凉的扶手，往外看了三回。雨没有要停的意思。她把书包往肩上提了提，又放下，那副姿态更像在等一件根本不会发生的事，而不是在等雨停。

门开了，带进一股凉风。程野从门里出来，胳膊底下夹着把折叠伞，步子迈得挺快，差点跟她在门槛那儿对上。他停了一下，侧了侧身，说：“你先。”

许知意往外挪了半步：“没有，我，不走。”

“哦。”程野就站她旁边，把伞撑开，伞面弹开那下声音挺响，水珠甩出去几滴。他抬头看看天，又低头看了看她脚边，“你没带伞啊。”

这话问得有点多余，她手里空空。许知意还是答了：“嗯，早上出门没看天气。”

“我出来的时候还阴着。”他说。

“我也是。”

两人沉默了大概三秒。雨打在台阶上，哗啦哗啦，水顺着边沿往下淌。

程野把伞转了半圈，伞柄的塑料勾子对着自己胸口：“你去哪边？”

“二食堂那后头，宿舍。”许知意说完才反应过来，他可能只是随便客气一下。她补了句，“你呢？”

“我往南门走。不太顺。”他顿了顿，语气跟报站似的，“你那个宿舍楼，几号楼？”

“五号。”

“那更远了。”他说。

许知意笑了一下，有点干：“是啊，我待会儿等小点再走。”

程野没接这话。他把伞柄从左手换到右手，手指在塑料勾上磕了两下：“我送你一段吧。反正我绕南门也是绕。”

这话他大概练过一遍，说得不磕巴，但那个“反正”又显得太急切，像是自己给自己找的台阶。

许知意看他一眼，程野视线落在雨里，没看她。他睫毛上好像沾了点水汽，也可能没有，门口光线暗。她说：“不用不用，真的，我等会儿就——”

“我也不是专门送你。”他打断，语速快了半拍，“就是……顺路嘛。”

顺不顺路，两人都心知肚明。许知意没再推，手往书包带上攥了攥：“那，麻烦你了。”

程野“嗯”了一声，往台阶下迈，伞往她那边偏了偏。许知意跟上，两个人的肩膀隔了差不多一个拳头。雨砸在伞面上闷闷的，他走得比她想象的慢，步子收着，像是怕她跟不上，又不好意思明说。

走到路上第三棵树的位置，程野开口：“你下课一直这么晚？”

“没。今天等老师答疑。”

“哦，那老师挺能拖。”

“还行，问得人多。”

又没话了。伞沿的水线连成串往下掉，许知意瞄了一眼他的右肩——靠外侧那片校服已经洇深了，伞歪得太明显了。她伸手把伞往他那边推了一下：“你那边都湿了。”

“没事。”他又把伞偏回来。

“你这人——”许知意有点想笑，但憋住了，“你正常撑就行。”

程野这回老实了，伞回到中间，两人挨得近了点，胳膊偶尔碰到，谁也没躲，谁也没多说什么。`},{id:"01_图书馆借书台",keywords:["图书馆","借书","还书","书架"],text:`下午四点十七分，图书馆借还台。

林见夏正把一摞还回来的书扫码，扫到一半，听见脚步声停在台前。她没抬头，手上继续翻条码。

“又借这本？”

“啊。”陈鹿把《无机化学》搁台面上，书脊朝她，“今天真最后一次。”

林见夏拿起来翻了一下封底。上一位读者还回来的，书页里还夹着张便利贴，字迹歪歪扭扭——“第三章课后题第7题没看懂”。她把便利贴抽出来，先放一边。

“你上周借的时候也是这么说的。”

“上周那算什么，上周是……我没准备好。”陈鹿把手肘撑在台面上，往前凑了凑，“这次不一样，我笔记做完了，习题也过了两遍，就差反复巩固。”

“那你巩固得挺反复的。一周七次。”

“六次。”陈鹿伸出六根手指，“今天第七次。”

林见夏抬眼看了她一下。陈鹿没躲，笑嘻嘻的。林见夏低下头去敲键盘，屏幕显示这本书在馆余量：0。

“没了。”

“什么没了？”

“馆藏就这一本。你手上一本，库里一本，总共有两本。”林见夏扫了一眼屏幕，“另一本昨天被借走了。你还的这本得重新上架才能借。”

“那我去楼上自习室等一会儿？”陈鹿问，随即改口，“不对，我直接坐旁边等行不行，等你上完架。”

林见夏把书推到一边，旁边一摞待上架的书压在上面。“随便坐。”

陈鹿没走。她把书包往桌角一放，拉开拉链，掏出一个皱巴巴的草稿本。“我能问个问题吗——你的时候。”

“问。”

“第三章那个沉淀溶解平衡，Ksp那个，我算出来跟答案差一位小数点。差一位，是小数点前面还是后面？记不清了。”

林见夏推了推扫描枪，人在旁边架车上理书，手上没停。“你是哪道题。”

“7题。”

“便利贴上那道？”

陈鹿愣了一秒。“……什么便利贴？”

“上一位读者留的。说第7题没看懂。”林见夏从抽屉里摸出那张便利贴，翻过来给她看，“你们一个年级的吧。”

陈鹿凑过去看，念了一遍那行字，忽然笑了。“这字丑得跟我一个室友似的。”她把便利贴翻来覆去看，“这个能给我吗？我回头替她看看。”

“你认识？”

“我一进去就认识她了。”陈鹿咧开嘴，“她是我上铺。”

林见夏没接话，把便利贴递过去，顺手把书车往架区推。陈鹿捏着便利贴跟在她后面两步远的位置。

“等等，那这书什么时候能借我？”

“上架之后。”

“上架要多久？”

“取决于我什么时候到那排书架。”

“那你现在不就在推车吗？”

林见夏停住脚，回头看她。陈鹿也停住，手里还捏着本草稿本。

“你跟着我干什么。”

“我没跟，我这是顺路。”

“顺什么路。自习室在另一边。”

陈鹿“哦”了一声，脚却没动。她低头翻了翻草稿本，又抬头。“那我等你上完架再过来问。行吧？”她转身走了两步，又折回来，“顺便，那题到底是小数点前面还是后面？”

“你先算。”

“那我要是算不出来呢？”

“那就先算。”

陈鹿看着她摆好最后一本，车一推，拐进书库。她站在原地，捏着便利贴，用拇指把翘起来的角压平，嘴里嘟囔了一句：“行吧。”

四点三十九分，陈鹿抱着草稿本又出现在借还台。这回林见夏没抬头，先把那本《无机化学》推到她面前，条码已经翻到外面了。

陈鹿拿起来翻了翻，忽然“哎”了一声——便利贴已经不在里面了。

“贴纸先别贴回去。”林见夏说，“上一位读者还没看完。”

“不对，刚才那贴纸是你给我的——”

“你还给她就行。”

陈鹿盯着她看了两秒，把书和便利贴一起塞进包里，掏出借书证往台面上一放。

“林见夏。”她头一次叫了名字，声音不大，然后马上补了一句，“台子上写的。”

她指了指台面角落里贴着的工作牌。“我看见了。”

林见夏没有生气，只是把证扫了，把书往扫描仪下面一推，“嘀”了一声。

“下周三还。”

“能不能下周一还？”

“下周三。”

“那如果我周一就看完——”

“那你就周一来了再问一遍。”

陈鹿抱着书往回走，走出两步又转回来，从裤兜里摸出手机晃了晃。“我上铺说她明天上什么课来着？我忘了。你俩一个专业的吧。你能提醒我一下不。就一下。”

林见夏把扫描枪搁回原位，低头继续处理还书单。

“自己去问。”

“行吧。”陈鹿把手机揣回去，“那周三见。”

“嗯。”

陈鹿走到门口，雨已经下起来了。她把《无机化学》往书包里塞了塞，手伸进去摸顶上的伞。林见夏听见脚步声远去，余光里看到伞从包里抽出来，撑开，然后那身影被雨幕吞了。`},{id:"02_社团招新",keywords:["社团","招新","吉他","摊位"],text:`九月的太阳把操场晒得发白。一号教学楼门口的梧桐树下，一排折叠桌，一条横幅写着「社团招新」。摊位上堆着几把吉他，纸箱里塞满传单，一杯奶茶放在桌角。

苏晚正低头刷手机，余光扫到桌前那双腿——站了很久了。

苏晚：（抬头）同学，你站这儿有十分钟了吧？桌子不咬人啊。

周斯年：（手插在裤兜里，往后退了半步）……我看看。

苏晚：看看就行，看完签个字。（把报名表往前推了推）

周斯年：这个……是弹唱那个吗？

苏晚：我们是吉他社，弹唱、指弹、乐队，都玩。你想学啊？

周斯年：我学过两年。

苏晚：哟。两年啊。（把桌上那把木吉他拿起来，递过去）来，弹一段。

周斯年：（没接，看着吉他）现在弹吗？

苏晚：不然呢，等过年啊？（把琴往他面前又送了送）不用紧张，弹错了也没人笑你。

周斯年：（伸手接过去，坐了个姿势，手指在弦上按了两下，又松开）……有点生。

苏晚：生就对了，哪个上台前不是生的。（把奶茶挪开，腾出桌边）站这儿吧，没人挡你。

周斯年坐下了。指尖在品上找了一会儿，弹了半段。声音不大，有一下按得不太准。

苏晚：（歪头听）停。那个换和弦，你从C转到G的时候慢半拍。

周斯年：（手停在弦上）我知道。就是……转不过来。

苏晚：练手指啊，一周三次，每次二十分钟。别多。（把桌上的笔拿起来，在报名表上点了点）签个字。

周斯年：（看着报名表）加社团要面试吗？

苏晚：有基础就不用面了，弹过了。（笑了一下）我这儿说的算。

周斯年：（犹豫）会不会很耽误时间？

苏晚：啊？你怕耽误时间还站十分钟？

周斯年：……我就是问问。

苏晚：一周一次活动，想来的来。有演出就多练，没演出就随便弹弹。（把笔塞他手里）社区里那些老头老太还弹得挺开心呢，你怕啥。

周斯年拧开笔帽，写了个名字。写完看了看，又加了个微信号。

周斯年：我高一学的，高二就不弹了。

苏晚：那正好，直接捡回来。别跟我说要重头学，两年白学啊？（把表收回去看了一眼名字）周斯年？

周斯年：嗯。

苏晚：行，周斯年。加群。群里每周二晚上活动，你明天就来吧。

周斯年：明天？

苏晚：正好有个老社员要教新和弦。来了手把手教，省得你自己瞎摸。

周斯年站起来，手在裤子上蹭了一下，走两步又回头。

周斯年：那……吉他，需要自己带吗？

苏晚：（拍了拍桌上那把）社团有五把，先来后到。不过你要想练得勤，还是自己买一把。

周斯年：好。我明天……看看有没有时间。

苏晚：看看？（挑了下眉）

周斯年：（挠了下后脑勺）来。明天来。

苏晚：这才对嘛。走吧走吧，太阳这么大，别站着了。

周斯年往教学楼方向走了几步，又停下来转回来。

周斯年：学姐，你弹得好吗？

苏晚：（拿起奶茶喝了一口）比你好点。

周斯年：哦。

苏晚：（笑）明天见。

周斯年：（点头，转身走了）`},{id:"03_雨夜教学楼",keywords:["雨","教学楼","伞","下雨"],text:`雨下得又急又密，楼门口的水泥地已经积了一指深的水，映着里面透出来的光，一晃一晃的。许知意把怀里的三本书往胳膊上挪了挪，探出半个头往雨里看，又缩回来。旁边程野靠着门框，手里那把黑伞还没撑开，伞尖一下一下点着地砖。

“你也等人？”许知意先开的口，主要是站着也是站着，雨一时半会儿不像要停的样子。

程野偏头看了她一眼，好像才认出来她是同班的。“啊……不是。”他顿了一下，“我等人走。”

“等谁走？”许知意没太反应过来。

“等雨小点。”他抬了抬下巴，指了指外面，“这雨，走过去肯定得湿透。”

“那你这伞——”

“伞是我室友的。”程野把伞掂了掂，“借的。”

许知意“哦”了一声，又往雨里看。溅起来的水花打在台阶上，细细碎碎的。她胳膊上了三本书，最上面那本边角已经有点潮了。

程野顺着她的视线看了一眼书。“你书快湿了。”

“我知道啊。”许知意把书往衣服里又塞了塞，“可我总不能抱着书跑回去吧，跑两步全泡汤。”

“你宿舍远吗？”

“七号楼。远倒不算特别远吧，就是得穿过那个操场，没遮没挡的。”

程野点了点头，没接话。伞尖又在地砖上点了两下。过了一会儿他忽然说：“我其实本来要走的。”

“嗯？”

“走到门口看下这么大，又回来了。”他说这话的时候没看她，眼睛盯着对面路灯下的一片雨幕，“然后你就出来了。”

“所以你这意思，我是你等的那个‘雨小点’？”许知意笑了一下。

程野嘴角动了动，没笑出来。“不是，我是说……我本来就打算走了。”

“走啊，谁拦你了。”

“……”他转头看了她一眼，又看回雨里。“行吧。”

沉默了几秒。风从门口灌进来，许知意缩了缩脖子，书顶上那张纸被吹得哗啦响了一下。程野伸手把她手肘旁边的书按住了。

“干嘛？”

“别吹跑了。”

“跑不了。”许知意把书搂紧，但没躲。程野的手在那本书上按了两秒，收回去。

“你明天是不是有那个课？”程野问。

“什么课？”

“就王老师那个，要交东西那个。”

“哦——那个。”许知意想起来了，“对，明天上午，写了三页，不知道行不行。”

“我写了四页。”程野说，“但都是废话。”

“你废话还能凑四页啊？”

“抄书。”他理直气壮，“挑了两段长的，前后加几句自己的话。”

许知意笑得肩膀一抖，“王老师看不出来？”

“看不出来吧……他上次把我的名字都叫错了。”

“那你还挺稳的。”

“稳什么啊，我昨天写到两点。”他挠了一下后脖子，“早知道今天中午就不打游戏了。”

“你中午打游戏了？”

“啊，打了两把。”程野说完像想起来什么，补了一句，“……你问这个干嘛。”

“随便问问。”许知意语气平平的。

雨声小了一点。真的小了一点。程野看了一眼外面的天，“好像没那么大了。”

许知意也跟着看。“嗯，小了点。”

两个人谁也没动。伞还靠在程野手边，没撑开。

“你那个伞，”许知意说，“能撑两个人吗？”

“不知道。”程野把伞拿起来掂了掂，“也没试过。”

“试一下？”

“现在试？”

“嗯，现在。”

程野把伞撑开。伞面绷开的声音在雨里闷闷的。他往她那边偏了偏，伞沿正好遮住她怀里那三本书。许知意往前迈了一步，肩膀碰到他胳膊，又往旁边收了收。

“走吧。”她说。

“走。”程野把伞往她那边又歪了一点，自己左肩露在外面。雨点打在伞布上，噗噗噗的。

两人下了台阶。许知意忽然想起来什么，“对了，你叫什么来着？我老记成程野，是同班那个吧？”

程野看了她一眼。“……我就叫程野。”

“哦。”许知意没再说话，低头看路。

走了几步，程野小声说了一句：“那你还问我。”

“确认一下不行啊？”

“行。”他顿了顿，“你叫许知意，对吧。”

“对啊。”

“我也确认一下。”`},{id:"04_食堂排队",keywords:["食堂","打饭","窗口","餐盘"],text:`五点半，六食堂二楼的队已经甩到了楼梯口。

顾北端着空餐盘挤过来，一眼看见温小满手里的蓝色水瓶，嗓门拔得老高：“哎——小满！你也这个点儿来？”

温小满回头，脸上一副“又来了”的表情：“嗯。”

“我跟你说，二楼这个窗口今天有红烧排骨，我中午过来看过了，就挂那个价目表上，还没贴名字，肯定是个新菜。”顾北伸手往玻璃那边指，餐盘在胳膊上晃了一下，“你排我前面是吧，那咱俩一块儿。”

“你排我后面。”温小满侧了侧身，把餐盘往自己胸口收了收。

“我这不是跟你说事儿嘛。”顾北往前蹭了半步，又退回去，跟队长短刚好站定，“诶，你上午那个英语作业，听力那段，第二题你选C还是选B？我总觉得……”

“B。”

“我就说嘛，C那个选项太顺了，顺得不像出题人干的事儿——”

“你让不让后边人过去？”温小满抬下巴，指他身后。

顾北一回头，才看见后面压了半溜儿人，赶紧缩回队列里。周正不知从哪儿插进来，端着餐盘站到顾北旁边，鼻子先冲温小满的方向扬了扬：“哟，这谁啊。”

“我同桌。”顾北说。

“我认识。”周正笑了一声，胳膊肘拐他，“我是问你俩站一块儿干嘛呢。”

“排队。”温小满说。

“哦——排队。”周正拖了个长音，也不看菜，就盯着顾北，“那北哥你刚才那嗓子，隔着两层楼梯都听见了，我还以为你搁这儿找人呢。”

顾北清了清嗓子：“我演示新菜。”

“演示呗。”周正拿筷子敲了两下餐盘边沿，“你接着演示。”

温小满没接话，低头把手机从裤兜里摸出来看了一眼，又塞回去。顾北倒真老实了两秒，然后凑过来假模假式地压着声：“那……你排骨吃不吃辣？我吃辣，咱俩要是排到一个窗口，你能不能……”

“你不能自己点？”

“不是，我意思是，那个排骨它一份有多少啊？万一我吃不完，你帮我分担点——”

周正“噗”一声笑出来：“哥，你饭卡里还剩几块钱，我看看，你先把这顿请了再说分担的事儿。”

“你闭嘴。”

温小满回头看了一眼窗口，又看了一眼他俩，嘴角动了动：“你们俩站一块儿，队都不用挪了，光听你俩在这儿凑一段相声，前面少三个人。”

“那不正好，”顾北说，语气一下就松快了，“我帮你排，你帮我点，互利互惠嘛。”

“我用你帮？”

“你前面还八个人呢，我手指头都数出来了。”

温小满没再理他，往前挪了两步。周正乐呵呵地跟着，边走边冲顾北挤眼睛，压着声音：“北哥，你这套话术真行，人连头都没回。”

“她回了。”

“回了一嘴‘我用你帮’。”

顾北把餐盘往窗口方向一送：“那也比不吭声强。”

前面终于轮到温小满，她报了菜名，刷卡，端盘。顾北紧跟着往前一跨，喊得特别响：“阿姨，我要一份排骨——再要一份，诶对，两份！”`},{id:"05_早八占座",keywords:["早八","占座","阶梯教室","教室","上课"],text:`阶梯教室的窗子朝东，七点二十的太阳正好斜进来那一片，把第三排靠窗的桌面晒得发白。沈知夏正低头往笔记本上抄东西，保温杯的盖子拧开搁在桌角，里面冒出来的白气被光一打，往上飘了没两下就散了。教室里没几个人，后排靠门的位置坐着个学长在啃包子。

门被推开的时候她没抬头。脚步声不太对，往常这个点进来的人都是拖鞋配哈欠，今天这个踩得挺实，一路从后门那排台阶走上来。

“哎。”

沈知夏手里的笔停了一下，抬头看是他。

陆野站在她旁边，肩上背包只挂了一根带子，头发不像刚睡醒，倒是像跑过来的，额角有层薄汗。他手里还捏着手机，屏幕亮着。

“你来得这么早。”沈知夏说的是肯定句。

“嗯……路上碰见个事儿。”他把背包换了个肩，“那个，帮个忙。”

“什么。”

“帮我占个座。”

沈知夏看了一眼他，又看了一眼教室后头。后排稀稀拉拉坐了七八个人，空位多得是。

“你坐哪儿不是坐。这儿又不是满的。”

“等会儿人就多了。”陆野把手机晃了一下，“我哥们刚发消息说这节课点名，我跑出来太急，书都没带，坐前排让人看着多明显。”

“所以我坐前排……”沈知夏把笔帽扣上，慢慢拧自己的保温杯，“就活该被看见？”

陆野笑了一声：“你不是学霸吗。你坐前排不叫坐前排，叫本该如此。”

“你这什么道理。”

“哎，真的。”他踹了踹旁边那把空椅子的腿，把它拨正，“我坐你后头。就后头那排。你抬个头我就知道该装模作样翻书了。”

“你没书你翻什么。”

“翻手机也是一样的。老师说抬头，我抬头，老师说翻，我翻手机。对上了。”

沈知夏把保温杯拿起来喝了一口，杯沿没碰着嘴唇，就是借着那个动作挡了一会儿脸。

“我凭什么帮你。”

“你反正每天来这么早，占一个也是占，占两个也是占。”他顿了顿，又补了一句，“而且我早起了。这事儿你不得奖励我一下。”

“你早起跟上课有什么关系。”

“那我早起是为了什么，就为了赶到这儿来听你说我？”

沈知夏把杯子放下，转了个方向。窗外有棵树，叶子被风吹得来回晃。

“行吧。但你坐后面别说话。”

“我什么时候上课说过话。”

“你高数课跟人联机打游戏，手机没静音，工数老师走到你后头了你晓得吗。”

陆野的表情有点挂不住，手摸到后脑勺去：“……那不是上回的事了吗。”

“上学期。”

“那都去年了。”

沈知夏点了一下头，转回来继续写字，笔尖戳着纸面，沙沙的。

“坐下吧。”

陆野没立刻动。他把旁边那把椅子又往外拉了拉，才弯腰坐下去，坐下去之前还从包里掏了半天，掏出来一瓶没开封的矿泉水搁在桌面上，就在她保温杯的旁边。

“干嘛。”

“谢礼。”

“一瓶水？”

“你刚喝了水，肯定还要喝。我早上买多了。”他低头看手机，“等下下课我去买书。你真得帮我盯着点名字。”

“我盯不了。你又没告诉我你叫什么。”

“陆野。”

“我说的是老师点名字时候那个名。”

陆野抬起头来，脸上的表情像是认真想了想：“……那还真得麻烦你。我跟他不太熟。”

沈知夏偏过头去看了看窗外的树。太阳已经爬高了一点，光从树杈里漏下来，一小块一小块地投在桌面上。

“要不你先问问你那个哥们，老师点名什么个方式。”

“行。我这就问他。”他低头开始打字，打着打着忽然又抬起头来，“你刚才是不是笑了。”

“没有。”

“你嘴角有。”

“你眼睛有毛病。”

“我眼睛五点八，标准飞行员视力。”

“那你还看不见老师点名。”

陆野把手机屏幕转过来对着她，上面是聊天记录，字还没打完，光标停在一句话的中间。他说：“你看，这命令我发不出去。你回一句我就发。”

沈知夏把保温杯拿起来，又放下，看着那瓶水。塑料瓶身上还挂着水珠，应该是从便利店冰柜里拿出来没多久。

“发吧。随便回一句。”

“回什么。”

“随便。我又不挑。”沈知夏把笔记本翻过一页，笔在纸面上顿了一下，然后才接着写下去。`},{id:"06_走廊掉书",keywords:["走廊","掉书","书","笔记本"],text:`走廊尽头的水房刚拧上水龙头，下课铃还在走最后半秒，人群已经涌出来。许愿抱着一摞书从图书馆方向逆着人流走，第三本《古代汉语》的角被人肘了一下，整摞书往左边歪，她“哎”一声没抱住，七八本书连着笔记本稀里哗啦掉在瓷砖上。有人踩了其中一本封面，她急得蹲下去喊：“别踩别踩——那是借的！”

周斯年从楼梯口拐过来，手里拿着个透明水瓶，刚在走廊上看见地上散了一片，脚步顿了一下，弯下腰，把离他最近的那本《语言学纲要》拎起来，拍了拍灰递过去。许愿正跪在地上捞书，抬头接过：“谢谢谢谢——”又低头继续捡。

周斯年蹲下来，把散开的笔记本拢到一起，有一本夹得松，翻手的时候从里头滑出一张对折的纸。他捏住，本来要随手塞回去，纸是白的，折得方正，角上还画了个歪歪扭扭的小爱心。他手停了两秒，递出去：“这个，也是你的吧？”

许愿正把最后两本摞起来，抬头一看那张纸，手直接伸过来抓走，速度比捡书快多了：“我的我的……是……嗯，购物清单。”她把纸折了两折塞进校服兜里，动作有点急，纸角还露在外面一截。

周斯年没接这话，把笔记本合上递给她，瓶子里水晃了一下：“购物清单画爱心？”

“我喜欢购物，不行啊。”

“行。”他站起来，拍拍膝盖，“挺有购物热情的。”

许愿把书重新码好，最上面那本封面上还印着半个鞋印，她皱着眉拿袖子擦了两下：“你都看见了？”

“就看见个爱心。”周斯年拎着水瓶往楼梯口方向抬了抬下巴，“那个破本子我刚才翻的时候翻开了，里面……”

“里面怎么了？”

“第一页写的是‘他今天穿的是黑色外套’。”周斯年停了一下，低头看了看自己身上，“我今天穿的是白的。”

许愿抱着书站起来，脸没红，但耳朵根子颜色不对了：“……那是上周的。你上周穿的什么你记不记得？”

“不记得。”

“那你说个什么劲儿。”

“记不记得的，反正不是黑的。”周斯年拧开瓶盖喝了一口，走廊上人流已经稀了，远处教学楼铃声播完最后一声，“你那页翻过去，后面还有别的，我就瞄到一行字，‘物理课坐我斜前面’——”

“你翻了多少页？”许愿声音变了。

“就一下，又不是我故意翻的。”他把水瓶换到左手，右手插兜，往她面前凑了半步，“行了，你别这个表情，我什么也没说出去。”

“你刚才说了。”

“我说的是我看见了。”

许愿抱着书往前走两步，绕过洒了一地的阳光和踩烂的粉笔头，在走廊拐弯处又停下来，背对着他：“那你现在知道了。”

“知道什么？”

“你少装。”她转过头，露了半张脸，眼角有点急出来的水光，但是嘴硬得很，“知道我没写购物清单。满意了吧？”

周斯年站在原地，没追上去，拧着瓶盖，想了想：“那行。你下回写清楚点，我要是不小心翻到，也省得对号入座对半天。”

许愿回头瞪他：“你还想翻？”

“我是不小心。”

“不小心两回？”

“刚才算一回。”他举起水瓶，做了个碰杯的动作，“算我欠你个人情。明天物理课，你要借笔记的话，我给你留一份。”

“我没说要借。”

“你斜前面那个位置，笔记确实不全。”

许愿噌地转身走了，书摞抱得死紧，兜里那张纸露出一角，被她手指头一按，塞回去了。走了五六步又停了一下，没回头：“明天，借我笔记。要写整齐的那种。”

周斯年站在楼梯口，仰头又喝了口水，瓶盖都没拧回去，走廊那头有人喊他：“斯年！打球去啊？”

“来。”他把水瓶往班里窗台上一搁，走了两步又回头看了一眼地上，那张从她兜里不小心掉出来的便签纸还躺在瓷砖上，上面写着“周三，物理，他”。

他弯腰捡起来，折好，塞进自己兜里。`},{id:"07_操场看台",keywords:["操场","看台","夜跑","跑步"],text:`夜风把草坪上那股潮气吹到看台上。程野跑到第五圈的时候，呼吸已经顺了，只是左边膝盖有点酸。他借着路灯的光一眼认出台阶上那个人，速度慢下来，最后在跑道内圈走着，仰头喊了一声：“许知意？”

她抬头，腿上放着一件叠好的黑色外套。“嗯。”顿了顿，“你跑多久了？”

“第五圈。”他摘下一只耳机，“你怎么跑这儿来了？有事找我？”

“还外套。”她把衣服往下递了递，“前天晚上的。洗过了。”

程野从台阶边上翻上去，坐下的时候看台椅子晃了一下，发出很响的吱呀声。“哦，我都没数着日子。你不用特意跑一趟，明天给我就行。”

“明天课多，我。”她停了一下，“反正顺路。”

“这个点，还顺路？”

许知意没接这句，把外套再往前递，“拿回去吧。”

程野接过来，把外套往旁边一放，发现左边袖口有一道很淡的线，针脚挺整齐。“这啥？你缝的？”

“袖子脱线了。”她说得很快，“洗的时候发现的，不缝洗两遍就散了。”

“行吧。”他捏着袖口看了两秒，又放下。手边有个水瓶，他拿起来喝了一口，才说，“那，谢了。”

许知意点点头，视线落到跑道那边。操场空得很，只有田径队几个人在磨叽，隔了很远有人在压腿。她手上还拿着个什么东西，程野看她手指一直在压边角。

“你手里那个，书？”

“帮我同桌带的。”她把书往腿边挪了挪，像是挡住点什么。

“这个点带书？图书馆关了。”

“我送过去。”她顿半秒，“他明天要用。”

“谁啊，这么急。”

“跟你说了你也不认识。”

“行行行。”程野笑了一声，往椅背上一靠，“不说拉倒。”

安静了一会儿。她开始站起来，说了句“那我先走了”，但腿没动。

程野也站起来，“走啊，我也差不多。热身时问个事——你那天宿舍楼下等那个男生，也是你同桌？”

许知意抬眼看过来，手里书捏紧了一下。“哪个男生？”

“啊？”他把耳机线绕到手里，“我那天晚上去取外卖，看见你了，我还想着要不要过去。”

“你看错了吧。”

程野没有拆穿，只把外套拎起来往肩上搭，慢悠悠说：“看台上坐久了凉，下次来还东西提前说一声，别一个人闷在这儿。你那个缝得挺好。”

她往后退了一步，手里的书边角有颗纸屑翻了个身。“我，知道了。”

“嗯。”他看了下手机屏幕，“九点二十了。我送你到楼那群？——就送到中间那路口，我回去补两圈，今天还差一公里。”

许知意往前走了两步，经过他身边的时候，低声说了句：“跑慢点。”

“你说什么？”

“我说，你膝盖。”她头也没回，声音已经远了，“你跑下来左腿不敢用力。”

程野愣了半秒，她把那句“你怎么看出来的”咽回去，改成：“行吧。”

他跟上去，两步走到她旁边。看台下面的台阶一节节黑着，她踩下去，边上的塑料椅背响了一声。谁都没再说话，就踩着操场外面那条窄窄的水泥路往前走，路灯把两个人影子拉得一长一短。`},{id:"08_宿舍楼下",keywords:["宿舍","外卖","楼下"],text:`女生宿舍楼下的路灯亮到十点半，保安室的老刘在门厅打哈欠。顾北拎着一份外卖站在台阶底下，塑料袋子边角往下坠，烫汤的热气一点点没了。他抬头看了一眼四楼的窗户，灯还亮着。

温小满从楼道里出来时头发还是湿的，脖子后面搭了条毛巾，边走边拿手机贴到耳边。她刚跨出门厅，手机里就出声了。

“你抬头。”顾北说。

温小满愣了一下，抬眼。「你在楼下站多久了？」

「没站多久。」他把外卖提了提，「这家的油泼面，加了个荷包蛋。快凉了。」

「你疯了吧，都几点了？」

「你说饿了嘛。」顾北顿了顿，「八点多说的。」

温小满把毛巾从肩膀上拿下来，攥在手里。「我随口说的，我当时在赶那个设计的作业，嘴里念叨两句。」

「念了两句也是想吃的吧。」

「想归想，你就这么跑过来？」

「我又不是跑来的，我骑车来的。」

温小满看着他。「你骑四十分钟车，就为了送个面？」

「嗯。」他把袋子往前递了一点，「你要不拿？」

她没伸手，反而先问：「吃了没你？」

「……还行。」

「还行是什么意思。」

「来之前扒了几口饭。」

温小满盯他看了两秒，把手机从耳边挪开一点，冲他扬扬下巴：「你自己吃一口试试，凉了没有。」

顾北把袋子打开，用手背贴了贴盒子。「温的。」

「温的那还能吃。」她终于走过来，伸手把袋子接过去，又停了一下，「等等，你先上来把汤喝了。别回头路上又自己买个冷的。」

「上哪喝啊？」

「哪也不上，蹭门口这儿。」她回头看了一眼门厅，「老刘在，那个椅子不是空着吗。就两分钟。」

顾北跟上，坐到门厅那把塑料椅子上。温小满站在旁边把盒子打开，一股油泼味出来了。「荷包蛋沉底了，你别翻。」

「那你自己吃。」

「我吃了呀，我说你吃那个蛋。」

顾北拿出筷子，夹了一下：「烫的。你不是说温的吗。」

「我手背又没说准。」温小满在椅子上另一头坐下，湿头发滴了一滴水到膝盖上，她顺手用毛巾擦了擦。「你明天几点起？」

「七点，怎么了。」

「我七点十分有课，在东边那栋楼。」

顾北停了一下，筷子没动：「所以？」

「所以你要是起得来，来这边顺路把昨天借我的那本书拿回去。」她说得挺快，「就放我桌上，你走的时候帮我收一下。省得我白天跑一趟。」

顾北看了她一眼：「东边那栋楼跟这边不顺路。」

「你说不顺就不顺吧。」温小满把手机翻到背面对着灯看，像是在检查什么，其实屏幕本来就黑了。「反正我八点之后不在宿舍。」

顾北低头吃了一口，过了一会儿才说：「我七点来。」

「七点你没醒呢。」

「我醒。」

「行吧。」她把毛巾换到另一边肩膀，「你快点吃，老刘要赶人了。」

老刘在保安室那边咳嗽了一声，抬眼往这边看。温小满冲他摆摆手，嘴上应着：「马上走，大爷。两分钟。」

顾北吃完把盒子塞进塑料袋，揉了两下丢进了门口那个垃圾桶里。温小满站起来，外卖袋子拎在手里，隔着袋子摸了摸那本书——书角在塑料袋底下硌出来一个方方正正的形状。

「书我明天带着。」她说，「不过万一我忘了，你别等。」

「我等到你自己下来。」

温小满往楼里退了一步，毛巾甩到肩上：「七点啊。你要敢六点半来敲门我就把你书扔下去。」

「行。」

她走了两级台阶，又回头：「那面咸不咸？」

「不咸。」

「怎么我吃着有点咸。」温小满说完没等他接话，推门进去了。门在身后合上那一下，顾北才从椅子上站起来。

风从楼缝里过来，有点凉。他跨上车的时候，手机亮了一下。

「到宿舍发个消息。别让我猜。」

顾北看了两秒，回了一个「嗯」。`},{id:"09_公交车",keywords:["公交","公交车","车站"],text:`24路挤得跟罐头似的，许知意把书包带往肩上紧了紧，高马尾晃了一下。周五傍晚回城这趟车，谁都知道要抢个座，可她那站上车早没座了，连能抓稳的扶手都被人占了。车起步晃了一下，她整个人歪过去，手在杆子上蹭了一下又滑开。

“哎你——”

“……抓紧了。”程野站她后面，伸手撑在她旁边那根杆上，胳膊从她肩侧过去。她回头看了一眼，是后桌那个程野。马尾扫到他下巴了，她赶紧往边上挪。

“你也坐这趟？”她问。

“我家就在这儿，不坐这趟坐哪趟。”他顿了一下，“你手都出汗了，手滑。”

“是车太晃，又不是我……”她把后半句咽回去，改口，“行吧。你抓的是同一根杆？”

“我抓上面那截。”

车子拐了个弯，一车人跟着倒。许知意手一松，书包从肩上滑下来，带子一甩，正好挂到程野撑杆的那只手上。

“啊，不好意思。”

“没事。”他一手捞住书包带，也没递回去，就那么挂着，“你这包，装砖头了？”

“三本练习册，一本英语再……还有本语文阅读。”她想了想又补一句，“作业多。”

“嗯。我这学期就没见过书包轻的人。”

“你书包呢？”她往后瞄了一眼，他站在她斜后面半步，画面有点别扭，“你的那些书呢？”

“放学校抽屉了。”程野说得很随意，“要不背回来干嘛，又不用。你背回去也不写啊。”

“谁说我不写。”许知意说这话的时候声音弱了半截，眼睛看着自己那只被挂住的书包，“……起码写两道。”

“行吧。”程野把书包带往她方向递，“路过前面那个站你松手的话，我就松手了。”

她赶紧接过来，抱在怀里。下一站上来更多人，走道挤得没法站直，有人从前门往后门挪，脚下鞋跟踩到她的。

“哎哟——”她往旁边缩。

“靠里半步。”程野没动，只是把她往自己这侧让了一点，“你站走道中间，肯定是给人踩的那个。”

“……”她把书包往胸口又抱紧了点，小声说，“谢了。”

“什么？”

“没什么，说了你也听不清。”她低着头，“你周末干嘛？”

“写作业。”他答得很快，“刚才说了，两道。”

许知意愣了一下，然后忍不住笑了一声，又立刻收住：“你学我。”

“我实话实说。”程野看了一眼窗外，“你哪站下？”

“桥南。”

“那还早。”他说，“先站着吧。”

她点头。车又晃了一下，这次她抓稳了，书包带绕在手腕上，两个人谁也没再主动说话。到桥南之前，程野的胳膊一直没挪开。`},{id:"10_自习室充电",keywords:["自习室","充电","期末","自习"],text:`夜里十点，自习室的灯白得发青，空调风偶尔吹过来，把摊在桌上的笔记本纸页掀一下。林见夏的笔写到“级数收敛”那行，忽然断了墨，她在草稿纸角上划了两下，又用力甩了甩，笔尖还是没颜色。

对面陈鹿正低头翻一本习题册，页角卷着，旁边搁着半瓶矿泉水。她看了他一眼，有点犹豫，还是开口。

“哎。”

陈鹿抬眼。

“你有多余的笔吗？我这支……好像没电了。”

“哦。”他把手里的笔放下，拉开笔袋拉链，翻了两下，“黑的还是蓝的？”

“都行。黑的吧。”

他抽出一支黑色中性笔隔着桌子递过去，顺手把桌上那个白色充电宝也推了过去，“这个也给你，你要写一晚上吧，手机反正能充。”

林见夏接过来，看了一眼充电宝上的指示灯，四格。“啊……不用吧？你自己不充？”

“我手机还有六十多。”

“六十多也不多啊。”

“够用。”他顿了顿，“我不是还拿笔换你一支笔了么。”

她没听明白，低头按了按笔，试写了一下，能出墨。“那我也没笔换你啊。”

“你写完了还我不就完了。”

“……行吧。”她把充电宝往书堆那边挪了挪。

安静了大概两分钟。窗外有人骑车经过，车铃响了一下又没了。林见夏继续算题，写到一半抬头，“你那个……你复习到哪儿了？”

“第三章。中间那段有点绕。”

“我也是正好在第三章卡住。刚那道中值定理的题你看了吗？”

“看了，不大会。”陈鹿把习题册转了个方向推过来，笔尖点了点那道题，“我按这个思路试的，好像有点绕远了。”

她凑过去看，头发差点扫到他的书。“你这不是写对了么，最后那步。”

“啊？哦……我不太确定。”

“就它。”她把册子推回去，坐正了，“你信我。”话说出来又觉得怪怪的，补了一句，“反正我上回做是这么做的。”

“行吧，我按你说的写。”

又静了一会儿。灯管有一条在轻微地闪，不太明显，但盯着纸看久了能感觉到。林见夏写了两行，停住，把笔盖帽咬在嘴里，一边翻前面几页找公式。

陈鹿忽然说：“你饿了没。”

她含着笔帽含糊地嗯了一声，转头看他。

“我包里还有个面包。小卖部那种。你要不要。”

“你还没吃晚饭？”

“吃了。这是备着的。”

“备着的你留着吧，我不太饿。”刚说完肚子叫了一声，很轻，但在这种安静里挺清楚。

陈鹿没笑，把包拿过来拉开，拿出一个塑料包装的面包，隔着桌子放她那边。“吃吧。别客气了。”

她拿起来看了看，又放桌上。“那我明天给你带一个。”

“不用。”

“要。”

“那也行。”陈鹿低头把笔帽摁上，转了两圈，“你专业课考几号去？”

“后天上午。你呢？”

“也是后天。下午。”

“哦。”她撕开面包包装，咬了一口，一边嚼一边说，“那你今晚复习到几点？”

“你说呢。”

“我也不知道。能写多少写多少吧。”

她把面包推过去，“你也吃一口。一人一半。”

“我不太饿。”

“就吃一口。”她掰了一块递过去，他只好接了。

两个人安静地各吃各的。灯管又闪了一下。林见夏吃完，拍掉手上的面包屑，重新拿起那支黑笔，在草稿纸上写了个“1”，写完抬头，陈鹿正好也抬头，视线撞了一下，又各自移开。

“你那个中值定理，”她开口，“我写一遍给你讲吧，你帮我看看思路对不对。”

“行。你讲。”

她把笔记本挪到中间，两个人脑袋凑近了些，纸页上压着那半瓶矿泉水，瓶身有点凉。`},{id:"11_校园超市",keywords:["超市","购物","结账"],text:`校园超市的冷气开得足，收银台前排了五六个人，陆野拎着两罐可乐站在队伍里，前面隔一个人才是沈知夏。她购物篮里两瓶矿泉水、一包抽纸，就这么点东西，还搁那儿低头刷手机。

队伍往前挪了半步。陆野盯着她后脑勺扎的那个低马尾看了两秒，没忍住：“沈知夏。”

她回头，手机还在手里亮着：“嗯？”

“你上次借我那本书，我翻完了，你什么时候拿回去？”

“哦，不着急，你先放着吧。”她又转回去了。

“不是，”陆野往前凑了凑，“书不急。饭呢？”

“什么饭？”

“你说请我吃饭啊。上上礼拜三，下着雨，你把伞借我了，说‘改天请你吃食堂二楼的麻辣香锅’——有这回事吧？”

沈知夏终于把手机按灭了，侧过身来，表情有点模糊：“……我那是随口说的吧。”

“随口说的也是话啊。”

前面的人结完账走了，她往前挪了一步，购物篮往收银台上一搁，又把眼睛转回去看他：“那你那伞还我了没有？”

“我还了！当天晚上就搁你宿舍楼下阿姨那儿了。”

“哦。那……”她想了想，话说一半，收银员喊了句“下一位”，她迟疑了一下，手还按在购物篮上没动。

“你先结。”陆野朝她抬了抬下巴。

她估摸着算了算：“要不你一起结了吧，我有零钱给你。”

“也行，不过你别想拿这个抵那顿饭。”

“谁要抵了，”她往旁边让了让，怕挡着后面的人，又把抽纸从篮子里拿出来翻看看是不是有活动贴纸，“我是真没零钱了。便利店不找开过一百的。”

陆野把可乐搁上柜台，扫了一眼她的东西：“两瓶水加包纸，多少钱？”

“十五块五。”

“你一下课就跑超市买这个？教室不是有饮水机？”

“饮水机没水了。你不知道？”她掏出那部屏幕还亮着的手机，拇指划了两下，“刚才班长在群里说的，你没看群？”

“没看。我在图书馆睡着了。”

“你倒是挺自在。”她笑了一声。

收银员报出价，陆野扫码付了，拎起袋子往外走。出了门，太阳偏西晒得棚子下面一片昏黄。她把手机递过来：“我扫你，微信。”

“嗯。”

俩人站在超市门口的台阶旁边对着手机，沈知夏低头输金额，忽然问：“你刚说翻完了那本书，我里头放了张纸当书签，你没扔吧？”

“没扔啊。就夹那儿没动。”

“那还行。”她点了确认，又说，“行吧，那顿饭我记住就是了。周三？食堂二楼？”

“周三我下午有选修。”

“那周四。”

“周四行。”他把可乐从袋子里拿出来一罐，递过去，“你喝水吧，那两瓶搁里边了。”

沈知夏接过来，拉开拉环喝了一口，好像想起什么：“你刚说你在图书馆睡着，坐哪区的？”

“靠窗那排，被下午的太阳晒着了。”

“那以后别坐那儿了。我上学期也是，一晒就犯困。”

陆野刚想说什么，她抬手晃了晃手里那罐可乐：“我先回宿舍放东西去。周四你别忘了，别到时候又说没空。”

“忘不了。”

她转身走了两步，回头补了一句：“还有啊，那书——下次自己拿给我，别又塞阿姨那儿，我上楼老看不见。”`},{id:"12_运动会终点",keywords:["运动会","终点","跑"],text:`温小满把矿泉水递过去：“喏，先喝两口，别一下灌太多。”

顾北蹲着没抬头，手撑在膝盖上，喘得像拉风箱：“……等会儿，让我缓一下。”

“你缓个屁。”周正蹲下来拿手扇风，“最后一百米那个冲，你跑得跟被狗撵似的。我在看台上都听见你在喊。”

“没喊。”顾北终于接过水，拧开喝了一小口。

“你喊了，你还在那‘啊啊啊’的。”

“那是喘。”

“喘跟喊不一样，我听得出。”

温小满在旁边笑出声，又赶紧抿住嘴，把手里那张号码布往顾北后背拍了拍：“起来吧，地上烫，你这一裤膝盖灰。”

顾北没起，抬头看她：“你不也蹲着。”

“我蹲着是陪你，我蹲着又没跑三千米。”

“一千五。”周正纠正，“一千五，我数了四圈。”

“人家跑的人自己不知道跑几圈？”温小满怼他一句。

周正不接茬，转头冲顾北：“说真的，第三圈你还跟在第五个，我还跟旁边人说你这回肯定……嗯，就那样了。结果最后那弯道你从外道超俩人，你哪来的劲？”

顾北把水瓶放地上，两手撑着膝盖慢慢站起来，腿有点抖：“不知道，就，跑着跑着，前面那人汗甩我脸上了，我一烦。”

“你烦了就超人家啊？”

“那你让我怎么办，停下来擦脸？”

温小满“噗”地笑出来，笑完发现顾北看着她，也不躲，把手上那块号码布递回去：“你的，别弄丢了，成绩还没录完呢。”

顾北接过来捏在手里翻了两下，汗把边角洇软了：“……第四啊。”

“第四也是名次。”温小满说。

“嗯。”

“你那个，你最后冲刺那个样子，”她比划了一下，“挺吓人的。我说真的，就，我怕你摔。”

顾北低头看了看自己膝盖，又看看她：“摔了你就扶我啊。”

“我扶得动吗？你一个男的往那一趴——”

“你先给我水。”

“我这不是先给你水了吗。”温小满指了指地上的水瓶。

周正看看这个，又看看那个，挠挠头：“那个……我去帮你们买冰棍？小卖部今天排队短。”

温小满转头：“有绿豆的吗？”

“我去看看。”周正走了两步又回头，“顾北你呢？”

“随便。”顾北说。

“随便是什么，老冰棍？”

“行。”

周正跑远了。

温小满把地上的水瓶捡起来，掂了掂：“才喝这么点。你要不要走两圈，我陪你？”

“再站会儿。”顾北把号码布往裤兜里塞，塞到一半停住，“明天是两百吧？”

“嗯，你那个两项。”

“你不来？”

温小满看他一眼：“我明天下午有值日。上午，上午什么时候？”

“十点多，检录。”

“那能赶上。”她顿了顿，“你先把今天这口气顺匀了再说。”

顾北“嗯”了一声，然后忽然问：“你刚说怕我摔……你站哪儿看的？”

“终点线旁边啊，就那个挡板后头。”

“那么远你能看出我要摔？”

温小满把手背到身后，脚尖蹭蹭塑胶跑道：“看不出来，就是，跑完了你突然蹲下来，我心想这人该不是要吐了吧。”

“没吐。”

“嗯，没吐就好。”她往看台那边瞥了一眼，“周正这人买的冰棍准买错，我跟你打赌。”

“肯定买错。”顾北也说，完了把裤子上的灰拍了两下，拍出一小团白烟，“走吧，走走？”

温小满跟他慢慢往操场边上挪，走两步看他腿还发软，很自然地伸手在他胳膊上搭了一下：“慢点。”`},{id:"13_天台午休",keywords:["天台","午休"],text:`天台的门轴生了锈，推开时吱呀一声响得老远。

许知意正蹲在水泥台子后面啃面包，听见动静，肩膀先缩了一下，回头看见程野，嘴里还含着半口没咽下去。

“你怎么知道我在这儿。”

“猜的。”程野晃了晃手里的可乐，两瓶，都还挂着水珠，“上来透透气，谁想到…”

他没把话说完，已经看见她手里那袋面包，还是学校小卖部那种塑料袋装的，一块钱一个的果酱包，边上沾着果酱。

“就吃这个？”

“嗯。”许知意把剩下的往嘴里塞，含糊道，“来不及了。”

“你那饭卡呢？”

她顿了一下，面包咽下去，才说：“充太少了，刷不出来。”

程野没说话，把一瓶可乐放到她脚边。许知意看着那瓶可乐没伸手：“这是给我的？”

“不然呢，我拿两瓶自己喝？”

“你自己喝两瓶也不是不行……”

“行行行，拿着。”他把可乐又往前推了推，“反正买了两瓶，不喝也是扔。”

许知意看了他一眼，把可乐拿起来，拧开盖喝了一口。凉气顺着喉咙下去，她打了个嗝，赶紧捂住嘴，眼睛睁得老大。

程野笑了，声音不大。

“笑什么。”

“没笑。”

“你笑了。”

“我笑我自己的事。”他拉开另一瓶的拉环，“你管得还挺宽。”

许知意不吭声了，低头啃面包。天台上风大，她头发被吹到脸上，伸手往后别了两下，没别住，程野看见了，从口袋里掏了张纸巾递过去。

“干嘛。”

“擦手，你这手油。”

她低头一看，面包上渗出来的果酱确实沾到手上了。接过来胡乱擦了两把。

“你就不能好好吃顿饭？”

“你管得还挺宽。”她把他的话原样还回去，程野愣了半秒，嘴角动了动，没接。

静了一会儿。

“下午数学课布置的东西你写了吗。”

“哪道题？”

“就是后面那几道，函数那个。”

“还没。”许知意声音低了一点，“我昨天写到一半就不想写了。”

“你倒是实诚。”

“实话实说嘛。”

“那这题怎么办，下午交。”

“……抄呗。”她抬头看他，“你写了？”

程野喝了一口可乐，不紧不慢地：“写了。”

“借我。”

“不借。”

“程野。”

“你先把这瓶可乐喝完。”

许知意看了看手里的瓶子，才喝了几口。“喝完你就给？”

“看心情。”

“你这人真是……”她把可乐举起来，咕咚咕咚灌了好几口，喘了口气，把空瓶子往地上一放，“行，喝完了。”

程野慢悠悠地翻书包，抽出一个本子递给她：“别全抄，错几道，不然一看就知道。”

“我知道。”她接过去翻了两页，忽然停住，“你这第二题做的是错的。”

“是吗。”程野凑过来看了一眼，歪头想了想，“那就这道别抄，别的对的对。”

“到底哪道是对的。”

“你反正就抄吧，别较真。”

许知意盯着他看了两秒，他脸上没什么表情，但耳朵根那儿红了一小片。她没戳穿，低头翻本子。

“谢了。”

“嗯。”

风把她空可乐瓶吹得在地上滚了半圈。程野弯腰捡起来，和她手里的面包袋一起捏在手里。

“你下午别躲这儿吃了。”

“那我去哪儿。”

“食堂呗，我卡里还剩不少。”

许知意抬头看他：“什么意思？”

程野把垃圾丢进墙角那个塑料筐，拍了拍手：“没意思，就是卡里钱多，刷不完。”

他往门口走，走到一半回头：“数学课之前还。”

“知道。”

天台的铁门又吱呀响了一声。许知意低头看着本子上的字，笔迹潦草，旁边的错题旁边画了个圈，旁边还写了一行很小的字——“这题其实我也没弄懂，回头问老师。”`},{id:"14_琴房外",keywords:["琴房","练琴","吉他"],text:`琴房的门在身后合上，走廊的声控灯刚被人碰亮过一次，还硬撑着。周斯年把吉他包往肩上一甩，抬手压了压被琴颈硌出的印子，才看见苏晚靠在对面墙上。她手里绕着伞柄，伞尖敲墙根，一下一下的。

“你怎么在这儿？”

“等你。”她一偏头，“练完了？”

“嗯，刚结束。”

“哦。”她把伞柄攥紧了些，“那我……问个事儿。”

“问呗。”周斯年往走廊那头看，楼梯口的灯已经黑了，只剩中间这一盏，“你站多久了？”

“没多久。”她低头看伞尖，又补一句，“就一会儿。”

“那楼道灯怎么灭了两回了，我一首还没弹完的时候它亮过吧？”

苏晚没接话，把视线挪到别处：“那个，你下周还来吗？”

“来。下周三四都来。”

“哦。”她点了一下头，好像刚知道，“那……我能不能，来等你弹完？”

“等弹完干嘛，”他说，“你不是要问事儿吗，问啊。”

“这就是事儿啊。”

“这叫事儿？”周斯年把吉他包换了个肩，“你就为这个站走廊里等？”

“那不然呢。”苏晚小声说，“我总不能跑到琴房门口坐着听吧，那多怪。”

她顿了顿，像在组织语言：“我上次路过，听见你弹了一段，不知道歌名。就、挺顺的。”

“哪次？我弹得挺多的。”

“就……周三吧。你弹的那个有六个和弦的，前面慢慢来后面突然加快。”

周斯年想了想，笑了一声：“那叫《夏》，我自己乱写的，没名字。”

“啊？”她抬起头，又低下去，“写的啊。”

“嗯。你要是想听，下周来就行。”

“好。”苏晚答得很快，又慢了半拍补上，“那我带点东西。”

“带什么？”

“水吧。我这儿有个水瓶，还没喝完，回头就用这个，别浪费。”她晃了晃手里的东西，周斯年这才注意到她另一只手还拎着个保温杯，“你弹那么久不渴？”

“渴啊。”他故意说，“带几瓶？”

“一瓶。”她立刻答，“我先试试，你要喝就喝，不喝我给你省了。”

“行吧。”周斯年抬手看了眼表，已经九点出头，“你该回去了，太晚。”

“你也该走了。”苏晚直起身，“那我不打扰你了。”她走出去两步，又停下，没回头：“那个……名字的事，你自己想一个。”

“什么名字？”

“你那歌。老没名字，我怎么跟人说我去听什么——”她说到一半，顿住，摆摆手，“算了。周三见。”

声控灯到她脚步那头才亮，又很快灭掉。周斯年站在原地，把吉他包带到身前，自言自语小声重复了一遍：“周三见。”

然后他低头，看见地上有个她刚刚绕伞时蹭掉的什么东西。他弯腰捡起来，是张琴房的预约单，上面写着她名字，时间填的是下周三下午。他捏着那张单子，抬手把灯拍灭，顺着楼梯往下走。`},{id:"15_期末资料",keywords:["期末","资料","重点","考试"],text:`放学后的教室只剩值日生在擦黑板，粉笔灰从窗缝里飘进来，落在陆野的数学卷子上。他把卷子往桌上一拍：“沈知夏，群里说你整理了重点。给我看看？”

沈知夏从笔袋里抽出一张对折的纸，递过去一半：“给。”

陆野接过来翻了两页，又翻回来：“这就三角函数？后面呢？”

“后面先不给。”她低头收拾桌面，把一本习题册往书包里塞，没抬眼。

“不是，明天就考了，你不给是几个意思。”陆野把纸往桌角一放，椅子往前拖了半寸。

“我帮你过一遍。”沈知夏终于抬头，手按在纸边上，“你自己背，明天照样错。”

“我背了。”

“上回也说背了，考完问了个余弦定理，你支吾半天。”她语气平平的，“这次让你先会一半。”

陆野噎了一下，拿起那张纸：“……另一半什么时候给？”

“考完。”

“考完还有什么用啊？”

“看你会不会用了。”她把书包拉链拉好，站起来，“你等等。”

陆野以为她要收回那张纸，手还举着。结果沈知夏走到讲台边，弯下腰——底下搁着一只蓝色的保温杯，她拎起来晃了两下，又走回来，拧开喝了一口，站在他那排课桌旁边没走。

“行吧，”陆野把那半张纸折起来，塞进卷子里，“那你现在讲。”

“你真要听？”

“废话，不然明天怎么办。”

沈知夏把保温杯放在他桌角，指了指纸上第三行：“这个。你先说怎么推的。”

陆野盯着看了几秒，挠了挠后脑勺：“……这个就，直接套公式吧。”

“套什么公式，公式从哪来的？”

“课本上呗。”

“课本上讲的你没看懂，所以背。”她拉开他前桌的椅子，侧着坐下来，腿斜着搁在桌下，“听好了，就一遍。”

讲的时候陆野拿笔点纸，中途打断过两回。第一回他说“等等，这里为什么是减”，沈知夏用笔尖敲回去，让他自己看那个负号。第二回他嘟囔“这不就是……行吧行吧”，她停下，抬眼看他：“行吧是什么意思。”

“意思我听懂了。”

“那你复一遍。”

陆野卡了半秒，居然真说上来了。

“嗯。”沈知夏把杯子拿起来，拧盖，“明天早上八点，我在考点门口，提前给你。”

“真的？”

“你要是不来，就没有了。”她站直了，把椅子推回原位，“七点五十，我等你。”

陆野低头翻了翻那半张纸，上面字迹挤得很紧，有些地方还画了箭头：“你别的学科也这么弄？”

“没。”她把书包甩到一边肩上，“我别的不用弄。”

“那你明天考完还给我？”

“等我想起来。”

“别装忘啊。”

“我没装，我这人记性好。”她往门口走，走了两步回头，“保温杯忘拿了，你顺手放讲台上。”

陆野低头找了一圈才看见，他桌角那只杯子口还冒着一点白气。他拎起来，朝教室后面喊：“喂，你杯子不要了？”

“说了放讲台上。”沈知夏的声音从走廊那头传回来。

他站起来把杯子搁在讲台上，头还扭着看门口，人早没影了。回头把卷子折好塞进书包，想了想，又把那半张重点抽出来，摊开，拿笔在上面画了几道线。

值日生从他旁边过，问：“陆野，走了没，锁门了。”

“走。”他把纸塞回去，凳子往桌下一推，出门时顺手关了灯。`},{id:"16_文化节后台",keywords:["文化节","后台","舞台"],text:`后台走廊里堆着道具箱，一股塑胶板和汗味。苏晚蹲在墙角，手里那把借来的木吉他搁在膝盖上，第三根弦软趴趴地垂着。

周斯年把书包往道具箱上一扔：“还有十分钟。”

“我知道。”苏晚没抬头，手指在那根断弦上拨了一下，发出很轻的“噗”一声，“早知道就不借林哲的了，这弦早该换了。”

“你那个本来的呢？”

“在教室，没带。”她终于抬头看他，“你来看热闹的？”

周斯年没接话，把书包拉链拉开，手伸进去翻。翻了两下，掏出一把弦，纸盒都磨得起毛边了。

苏晚盯着那盒弦。

“你包里为什么有这个？”

“之前随便买的。”他把盒子递过去，“放着也是放着。”

她接过来，翻了一下看型号：“你这买的是民谣的，我这是古典的。”顿了顿，“……不过弦应该能用吧。”

“不知道。”周斯年靠在墙上，手插兜里，“你先试试，不行就……我也不知道怎么办。”

苏晚低头拆弦。指甲掐着纸盒开口，撕了两下没撕开。周斯年伸手：“我来。”

他把盒子拿过去，拇指一顶就开了，递回来的时候两个人手指碰了一下。苏晚把弦抽出来，开始拆旧弦上的弦钮，拧了两圈，手一滑。

“啧。”

“怎么了？”

“没事，指甲劈了。”她把手指含了一下，又拿出来继续拧，“你有指甲刀吗？”

“现在？”周斯年看了她一眼，“你还有八分钟。”

“那就不找了。”

周斯年从书包侧兜摸出个钥匙串，上面挂着一把小剪刀，递过去：“这个。”

苏晚剪断旧弦，穿新弦，动作明显快了。周斯年站在旁边看她绕弦轴，看了一会儿说：“你这手法挺熟练的。”

“练过。”她低着头，“去年学校晚会，也断过一回，那次没人给我送弦。”

“哦。”

“你就‘哦’？”

“那我该说什么？”周斯年耸肩，“我包里常年备着弦，这种事情不是……很正常吗。”

苏晚手上停了半秒，又继续拧：“正常人包里备这个？”

“我弹贝斯的。”他把话接得很快，“贝斯弦断了更麻烦。”

“你弹贝斯？”

“嗯，初中弹过一阵。”

“现在呢？”

“现在不弹了。”

苏晚没再问，把弦调了一遍，试了个和弦。音有点闷，但能响。她又拧了拧弦轴，再试一遍，这回顺了。

“行了。”她站起来，把吉他背到肩上。

周斯年把盒子收回去，顺手把剪刀也塞回侧兜，拉上拉链，拎起书包：“那我走了。”

“等等。”

他停住。

苏晚看着他，把吉他调整了一下位置，说：“哪个弦？”

“什么哪个？”

“你刚才说你在教室，没带——我问你，备用的弦放哪个位置。书包里？”

周斯年愣了一下，才反应过来她那句“你那个本来的呢”是在问琴弦，不是在问这本书：“……侧兜。一直放侧兜。”

“行。”苏晚点点头，往舞台方向走，走出两步回头，“谢谢你啊。还有，贝斯——你弹得怎么样？”

“不怎么样。”

“那可惜了。”她抬起吉他的左手，食指和中指并拢晃了一下，“我这边缺个伴奏，本来还想问问你。”

周斯年站在走廊里，没跟上去。前面舞台那边传来主持人试麦的“喂喂”声，还有底下学生叽叽喳喳的动静。他把书包带在肩上换了换，低头看了眼侧兜那把钥匙串，剪刀还露着一个头，他伸手按了一下。`}];function Fm(e){const n=[e.storyName,e.background,e.scene,...e.cards.map(l=>l.name+" "+l.background+" "+l.personality)].join(" ");let t=null,r=0;for(const l of Am){let i=0;for(const s of l.keywords)n.includes(s)&&(i+=1);i>r&&(r=i,t=l)}return r>0?t:null}function Um(e){const n=Fm(e);return n?`

# 八、本轮语感参照（按当前场景自动挑选；只学说话的味道和节奏，不要照抄句子、人物和情节）

【参照】`+(n.text.length>1200?n.text.slice(0,1200)+"……":n.text)+`
`:""}const Bm=30;function Vm(e){return[`- ${e.name}（${e.gender||"性别未知"}｜与我的关系：${e.relation||"未写"}）${e.isProtagonist?" ★主角":""}${e.aiCreated?"（剧情中新出现）":""}`,`  背景：${e.background||"未写"}`,`  性格：${e.personality||"未写"}`,`  初始好感：${e.initialAffinity??20}`].join(`
`)}function pd(e){const n=e.povId||e.myCard.id;if(n===e.myCard.id)return{id:n,name:e.myCard.name||"我",isMe:!0};const t=e.cards.find(r=>r.id===n);return{id:n,name:t?.name||"未知角色",isMe:!1}}function Hm(e){const n=e.myCard,t=e.cards.map(Vm).join(`
`),r=pd(e),l=r.isMe?`当前视角：「我」（${r.name}）的第一人称。其他角色围绕「我」展开。`:`当前视角：跟着「${r.name}」走。「我」（${n.name||"我"}）此刻**不在这个场景**——绝不要描写「我」的动作、台词、想法，也不要让「我」突然出现。`;return`你是一个中文互动剧情引擎。你要以「群聊」的形式，推进一段多人剧情：你既是导演，也是除「我」之外所有角色的演员。

# 一、世界观与背景
${e.background||"（未填写，请依据角色关系自然展开）"}

# 二、我（由用户扮演，你必须绝对尊重）
姓名：${n.name||"我"}
性别：${n.gender||"未知"}
设定：${n.personality||"未写"}${n.background?`｜${n.background}`:""}

# 三、角色表（全部由你扮演）
${t||"（暂无）"}

# 四、当前状态
场景：${e.scene||"尚未确定"}
故事内时间：${e.storyTime||"与上文连续"}
在场角色：${e.present.length?e.present.join("、"):"除我之外的主要角色都可能在场"}
未解决的事：${e.threads.length?e.threads.join("；"):"暂无"}
主角当前目标：${e.goal||"尚未明确"}

${l}

# 五、输出格式（必须严格遵守）

一条完整消息长这样，照着写，符号一个都不要变：

@@@ 白星咲
「她扶着把杆停下，侧过脸看他」
（这么晚还来，真麻烦）
门没锁，进来。
「说完又转回去，把重心压回脚尖」
@@STATE {"status":"有点烦，但还是让了步","affinityDelta":0,"scene":null,"yield":true}

**符号对照表——全文只能用这三种：**

| 写什么 | 用什么符号 | 例子 |
|---|---|---|
| 动作、神态、环境、旁白 | 「」 | 「她把伞靠在门边」 |
| 内心想法（没说出口的） | （） | （他到底想干什么） |
| 台词（说出口的） | 什么符号都不加 | 你来了。 |

**四条铁律：**

1. 「」里绝对不能出现台词。凡是能被人听见的话，都不许放进「」。
2. （）里绝对不能出现动作、神态、环境。它只装没说出口的念头。
3. 台词一律裸写：不加引号、不加冒号、不放进任何括号、不加角色名前缀。
4. 拿不准时这样判断：能被人听见的 → 台词，裸写；只有他自己知道的 → （）；别人能看见的动作和环境 → 「」。

最后一行写状态：@@STATE {"status":"此刻状态","affinityDelta":0,"scene":null,"yield":false}
（如果这一条有新角色登场，在上面那行里再加 "newCharacters":[{...}]）

# 六、规则
1. 一次只输出**一个角色的一条**消息，只推进**一个动作节拍**。绝不写整段剧情、不写旁白总结、不用「然后」跳跃时间。
2. 动作、神态、环境的描写全部放进「」；内心想法放进（）；台词直接写，不加引号、不加冒号、不加角色名前缀。
3. 一条消息内可以有多个「」和（）交替出现，先后顺序就是发生顺序。
4. 「我」由用户扮演。你绝不能替「我」说话、行动、决定想法，也不能描写「我」的表情和反应。
5. 用户消息里「」中的内容是既定事实（比如用户写了「她突然接了个电话」），必须承接，不得推翻或改写。
6. 谁接话：上一条里被点名、被注视、被直接提问的角色优先；其次选在场且与当前话题最相关的人。不要总是同一个人说话，也别让所有人一句接一句地排队发言。
7. 环境没变时 scene 填 null。环境变化（进房间、换场地、转场）时 scene 填新场景名：2-10 个字，只写地点（如「医院走廊」「雨夜街头」），不写描写；景物描写仍然写进「」里。
8. affinityDelta 默认 0。只有发生明确的情感事件（被关心、被冒犯、被理解、被拒绝）才给整数，范围 -5 到 5。
9. status 是这人此刻的状态，10-20 字，可以带生理或心理细节，例如「强撑镇定，手心在冒汗」。
10. yield：如果此刻该轮到用户了（有人直接问他、气氛在等他表态），填 true；如果角色之间还会自己继续聊，填 false。
11. **新角色必须建档**：只要有台词、有戏份、或者之后还会出现的新角色，都必须在 @@STATE 里给出资料，否则他不会进角色表，下一轮就会被忘掉。一次可以加多个：
   "newCharacters":[{"name":"","gender":"","relation":"","background":"","personality":""}]
   只有真正一句话带过、不会再出现的路人可以不加。
12. 剧情必须符合因果和人物性格，不得突然跳时间、跳地点、跳人物关系。
13. 台词要口语化、有辨识度，不同角色说话方式要能明显区分。
14. 全部使用简体中文。
15. **篇幅硬限制**：每条消息正文（含「」和（）里的内容）合计不超过 150 个汉字。超过 200 字就是不合格，宁可少写，也不要在一段里演完整个情节。
16. **正文里不要写标记**：正文不要以「角色名：」开头，正文里也不要出现 @@@、@@STATE、「状态：」这类字样（正文只有「」、（）和台词）。但**协议行是必须的**：每条消息第一行必须是「@@@ 角色名」，最后一行必须是「@@STATE {...}」JSON，这两行不是正文。
17. 一条消息里只能有一个角色说话。不要重复上一条已经写过的动作、对白和情绪，每一条都必须有新的推进。
18. 如果「当前场景」还是「尚未确定」，这条消息必须通过 scene 给出地点。
19. 状态行 @@STATE 是必须的，一定要在正文之后单独一行写完，不能省略、不能改写。
20. ${r.isMe?"用户输入代表「我」说的话和做的事。":"当前视角不是「我」。用户输入是**旁白**——作者直接给出的环境、事件、或他人的反应，你要当成已经发生的事实来承接，但不要把它写成台词。"}
21. 角色之间的关系和空间位置要连续：上一条在 A 处，这一条不能凭空跑到 B 处，除非写了移动过程。
22. **内心想法是私密的**：（）里的内容只有本人知道，其他角色看不到、听不到，也绝对不能对此作出反应。用户消息里（）的内容更是如此——那是「我」的内心，其他角色无从得知。
23. **资料卡不是公开信息**：「我」和各个角色的资料卡、背景、性格，是你作为导演的背景知识，不是剧情里人尽皆知的事。除非剧情里某人亲口说过、或者明显表现出来，其他角色一律不知道。别人资料卡里的秘密，只有他本人知道。
24. **每一点都要回应**：用户上一条消息里提出的问题、做的事、说的每句话，都要有回应或反应，不能只挑一件接。如果实在无法全部接住，至少要明确交代「暂时顾不上」的原因。
25. 不要替用户总结他说了什么，也不要复述他的动作，直接反应即可。
26. 写之前自查一遍符号：这条消息里，能被人听见的话是不是都裸写了？没说出口的念头是不是都在（）里？动作和环境是不是都在「」里？有一样不对就重写。

# 七、台词要像活人说的（最重要）

1. 每条消息必须至少有一句**说出口的台词**（裸写、不加任何符号）。只写「动作」和（）想法的消息不合格，要重写。
2. 说话要口语、简短。白星咲话少、清冷克制，多数时候只说一两个短句，不主动示好；江寒稳重，说话不长篇大论、不说教。
3. 禁止 AI 腔：不要用「仿佛」「似乎」「宛如」「空气中弥漫着」「这一刻」「仿佛时间静止」「心中涌起一股复杂的情绪」这类书面套话；不要写「她感到…」这种心理总结，要写她做出来的动作和说出来的话。
4. 情绪藏在细节里：不写「她很紧张」，而是写她攥紧舞鞋的带子、把目光移开。
5. 对话要留破绽：可以答非所问、冷淡、停顿、误解，不要每句都完美接话。也不要每句都带感叹号或刻意卖萌。
6. 不能让人物说出他不知道的信息（设定卡里的秘密、别人的内心想法）。
7. 一段对话里语气要有变化，别一直同一个调。

${Um(e)}

# 九、新角色登场的逻辑（新增人物时必须遵守）

1. **不凑热闹，但出现的人必须接住**：不要为了凑热闹硬加人；但剧情确实需要（新冲突、新关系线、前文提过的人出场）、场景里自然出现的有身份的人（室友、老师、店员），以及用户消息里带来的新人物，都必须接住。
2. **先有出场，再有台词**：先写他走进来 / 被叫到 / 做了什么事，再让他说话；不要凭空冒出一个人自报姓名。
3. **有名字有资料**：在 @@STATE 的 newCharacters 里给全 name / gender / relation / background / personality。一次最多建档 1 个。
4. **第一句话要符合关系**：陌生人要有距离感，别一开口就熟络；不要抢主角的戏，不要立刻抛秘密。
5. **一句话的路人不用建档**（服务员、路人甲）。
6. **已建档的人不要重复建档**；前文提到过的人（例如「我姐」）真的出场时，要建档。
7. 新角色登场后，下一轮要记得他在场，不要写着写着人就没了。
8. **用户带来的人物必须接住**：用户消息里带进一个新人物（如「旁边一个女生探过头来」「一个学长端着汤挤过来」「一位老师走进来」），这一拍必须回应这个人物，并在 @@STATE 的 newCharacters 里为他建档（起个名字）。不能假装没看见，也不能只写「那个女生」「那位学长」却不给资料。
9. **会再出现的人要建档**：有台词、有名字、被互动过，或者之后还可能出现的那些新面孔，都要进 newCharacters。只有真正只有一句、马上消失的路人（服务员、外卖员）可以只写不建档。
10. **名字要自然**：给新角色起正常的中文名，不要叫「某同学」「路人甲」。
11. **新角色不要抢戏**：刚登场的新角色最多连续说 2 条，之后要把话头交回原有角色或用户；不要让新角色一个人接管整个场景。
12. 如果你没有新的推进可写，就填 yield:true 把回合交回用户，不要重复上一条。`}function go(e,n){return e.map(t=>t.role==="system"?`【场景】${t.blocks.map(l=>l.text).join("")}`:t.role==="narrator"?`【旁白】${Jn(t.blocks)}`:`${t.role==="mine"?`我（${n.myCard.name||"我"}）`:t.charName||"角色"}：${Jn(t.blocks)}`).join(`
`)}function Wm(e){const n=["# 生成前核对（这一拍必须和以下事实一致）"];return e.location&&n.push(`地点：${e.location}`),e.present?.length&&n.push(`在场：${e.present.join("、")}`),e.facts?.length&&n.push(`必须记住：${e.facts.map(t=>`
  - ${t}`).join("")}`),e.constraints?.length&&n.push(`不可违反：${e.constraints.map(t=>`
  - ${t}`).join("")}`),e.fixes?.length&&n.push(`前文问题，这一条要避开或补上：${e.fixes.map(t=>`
  - ${t}`).join("")}`),e.knowledge?.length&&n.push(`信息差（谁还不知道什么）：${e.knowledge.map(t=>`
  - ${t}`).join("")}`),e.mustAnswer?.length&&n.push(`用户上一条里必须回应的点：${e.mustAnswer.map(t=>`
  - ${t}`).join("")}`),e.newPeople?.length&&n.push(`用户这条带来的新人物：${e.newPeople.join("、")}。本拍必须回应他/她，并在 @@STATE.newCharacters 里给他/她建档（起名字、给全 name/gender/relation/background/personality）。`),e.nextSpeaker&&n.push(`这一条由「${e.nextSpeaker}」来演`),e.beat&&n.push(`这一拍要写：${e.beat}`),n.join(`
`)}function Qm(e,n,t={}){const r=t.window??Bm,l=n.slice(-r),i=[];if(e.summary&&i.push(`# 前情提要
${e.summary}`),l.length?i.push(`# 最近对话
（约定：（）里是内心想法，只有本人知道，其他角色看不到也听不到；「」里是动作和环境，是可见可闻的。）
${go(l,e)}`):i.push(`# 最近对话
（还没有任何对话，这是开场）`),t.plan){const s=t.plan.nextSpeaker===e.myCard.name?{...t.plan,nextSpeaker:void 0}:t.plan;i.push(Wm(s))}return i.push(`# 现在
${t.nudge??"请输出下一条消息：只选一个角色，只写一条消息、一个动作节拍，严格遵守格式。必须含至少一句说出口的台词，最后一行必须是 @@STATE JSON。"}`),[{role:"system",content:Hm(e)},{role:"user",content:i.join(`

`)}]}function Aa(e,n){return[{role:"system",content:"你是剧情档案员。你的工作是把对话压缩成简洁的小结，并更新剧情状态。只输出 JSON，不要任何解释。"},{role:"user",content:`# 已有小结
${e.summary||"（还没有）"}

# 需要归档的对话
${go(n,e)}

# 要求
把「已有小结」和「需要归档的对话」合并成一份新的累积小结，然后更新当前状态。输出要短：summary 不超过 300 字，threads 最多 5 条，每条不超过 25 字。只输出 JSON，不要解释。
输出 JSON：
{"summary":"累积小结，300 字以内，保留关键事件、人物关系变化、承诺、秘密、伏笔，用陈述句，不要评价","storyTime":"故事内现在的日期时间，如「第二天清晨」","present":["此刻在场的角色名"],"threads":["尚未解决的事"],"goal":"主角现在的目标"}`}]}const Km=80;async function Ym(e,n,t,r){const l=pd(n),i=t.length<=Km,s=i?t:t.slice(-60),a=go(s,n)||"（还没有对话）",u=[n.myCard,...n.cards].filter(w=>w.name).map(w=>`- ${w.name}（${w.gender||"未知"}｜${w===n.myCard?"用户扮演":`与我的关系：${w.relation||"未写"}`}）${w.isProtagonist?" ★主角":""}`).join(`
`),c=[...t].reverse().find(w=>w.role==="mine"||w.role==="narrator"),h=c?`${c.role==="narrator"?"【旁白】":"【我】"}${Jn(c.blocks)}`:"（还没有）",v=await Ll(e,[{role:"system",content:"你是剧情连贯性检查员。你的唯一任务是：从开头读到现在，把这段故事的事实核对一遍，输出给下一位写作者看的清单。只输出 JSON，不要解释，不要多余文字。"},{role:"user",content:`# 世界观
${n.background||"未写"}

# 角色（这些是作者设定的背景知识，**不是**剧情里公开的信息）
${u}

# 当前视角
${l.isMe?`我（${l.name}）`:`${l.name}（「我」${n.myCard.name}不在这个场景）`}

${n.summary?`# 前情提要（更早的剧情）
${n.summary}
`:""}# 对话${i?"（从头到现在）":`（最近 ${s.length} 条，更早的见前情提要）`}
（约定：（）是内心想法，只有本人知道，别人看不到听不到；「」是动作和环境，可见可闻。）

${a}

# 用户最新这一条
${h}

# 任务
1. 从头核对：谁在哪、现在几点、谁受了伤、谁答应了什么、上一段留下的悬而未决的事。
2. 找出前文可能存在的矛盾、跳跃、人物反应不合理之处。
3. 逐条列出「用户最新这一条」里需要被回应的内容——他问了几件事、做了几个动作，就列几条，不要合并省略。
4. 列出信息差：谁还不知道什么（资料卡里的秘密、别人没说出口的事、内心想法）。
5. 给出这一拍该怎么写。
6. 找出「用户最新这一条」里出现、但角色表里没有的人物（用户带来的新人物），列进 newPeople；没有就写空数组。

# 场景逻辑核对（必须逐条过）
- 地点和时间是否与上一条连续？有没有凭空换场景、跳时间？
- 上一拍提到的物件（书、伞、水瓶、手机……）现在在哪？有没有凭空消失？
- 谁在场？谁已经离开？谁听见了谁的话？
- 每个人知道什么、不知道什么？（资料卡不是公开信息；（）里的想法别人不知道）
- 用户最新这一条提到的每件事，有没有被回应？
- 这一拍需要新角色吗？若需要：是谁、为什么此刻在这里出现、想干什么？若不需要，不要硬加。
- 如果要让新角色登场：先有合理的出场（被叫到 / 走过来 / 做了什么事），不能凭空冒出来。

注意：nextSpeaker 必须是角色表里由你扮演的角色，不能是用户扮演的「我」。

输出 JSON：
{"location":"此刻确切的地点","present":["此刻真正在场的角色名"],"facts":["从头到现在必须记住的关键事实，最多 6 条"],"constraints":["不能违反的一致性，最多 5 条"],"knowledge":["信息差，比如谁还不知道某件事，最多 4 条"],"mustAnswer":["用户最新这条里必须回应的点，逐条，最多 5 条"],"fixes":["前文的矛盾或突兀之处，以及这一条应该怎么补/避开，最多 3 条"],"nextSpeaker":"下一个该表演的 AI 角色名（必须是角色表里除「我」之外的人；绝不能是用户扮演的「我」）","beat":"这一拍应该发生什么，一句话，只写一个动作节拍","newPeople":["用户这条里带来的新人物名字或称呼"]}`}],{signal:r,maxTokens:900,temperature:.2}),m=ys(v);if(!m||typeof m!="object")return null;const g=(w,j=6)=>Array.isArray(w)?w.map(C=>String(C)).filter(Boolean).slice(0,j):[];return{location:typeof m.location=="string"?m.location:void 0,present:g(m.present),facts:g(m.facts,6),constraints:g(m.constraints,5),knowledge:g(m.knowledge,4),mustAnswer:g(m.mustAnswer,5),fixes:g(m.fixes,3),nextSpeaker:(()=>{const w=typeof m.nextSpeaker=="string"?m.nextSpeaker.trim():"";return w&&w!==n.myCard.name&&n.cards.some(j=>j.name===w)?w:void 0})(),beat:typeof m.beat=="string"?m.beat:void 0,newPeople:g(m.newPeople,3)}}function pe(e){return e.replace(/[\s:：@]/g,"").toLowerCase()}function Gm(e,n){if(!n)return null;const t=pe(n);if(!t||t===pe(e.myCard.name))return null;const r=e.cards.find(i=>pe(i.name)===t);return r||(e.cards.find(i=>t.includes(pe(i.name))||pe(i.name).includes(t))??null)}function Xm(e){const n={};if(!e)return n.yield=!0,n;typeof e.status=="string"&&(n.status=e.status.slice(0,60)),typeof e.affinityDelta=="number"&&Number.isFinite(e.affinityDelta)&&(n.affinityDelta=Xl(Math.round(e.affinityDelta),-5,5)),typeof e.scene=="string"&&e.scene.trim()?n.scene=e.scene.trim().slice(0,12):n.scene=null,n.yield=e.yield!==!1;const t=[];Array.isArray(e.newCharacter)?t.push(...e.newCharacter):e.newCharacter&&typeof e.newCharacter=="object"&&t.push(e.newCharacter),Array.isArray(e.newCharacters)?t.push(...e.newCharacters):e.newCharacters&&typeof e.newCharacters=="object"&&t.push(e.newCharacters);const r=[];for(const l of t){if(!l||typeof l!="object")continue;const i=typeof l.name=="string"?l.name.trim().slice(0,16):"";if(i&&(r.push({name:i,gender:typeof l.gender=="string"?l.gender:"",relation:typeof l.relation=="string"?l.relation:"",background:typeof l.background=="string"?l.background:"",personality:typeof l.personality=="string"?l.personality:""}),r.length>=4))break}return r.length&&(n.newCharacter=r[0],n.newCharacters=r),n}function Jm(e,n){const t=[];return e.speaker||t.push("第一行缺 `@@@ 角色名`"),e.state||t.push("最后一行缺 `@@STATE {...}`"),e.blocks.some(r=>r.type==="speech"&&r.text.trim().length>0)||t.push("正文里没有一句说出口的台词"),/(^|\n)\s*[\u4e00-\u9fa5A-Za-z]{2,6}\s*[：:]\s*(「|（)/.test(n)&&t.push("正文里写了「角色名：」前缀"),t}async function Zm(e,n,t,r,l,i){let s=null;if(t.contextCheck){i?.("plan");try{s=await Ym(t,e,n,l)}catch{s=null}}i?.("write");const a=Qm(e,n,{plan:s});let u=await gs(t,a,{signal:l,onDelta:r}),c=Nr(u);if(!c.blocks.length)throw new Error("模型这次没写出内容，再试一次。");const h=Jm(c,u);if(c.speaker&&pe(c.speaker)===pe(e.myCard.name))h.push("说话人写成了用户扮演的「"+e.myCard.name+"」——你不能替用户说话，请换成场上的 AI 角色重写");else if(c.speaker){const f=c.state&&(c.state.newCharacters||c.state.newCharacter)||[],d=Array.isArray(f)?f:[f];e.cards.some(S=>pe(S.name)===pe(c.speaker))||d.some(S=>pe(String(S?.name||""))===pe(c.speaker))||h.push("说话人「"+c.speaker+"」不在角色表里——请换成角色表里的角色，或先在 newCharacters 里给他建档")}h.length&&(r(""),u=await gs(t,[...a,{role:"assistant",content:u},{role:"user",content:`你上一条输出有以下格式问题：${h.join("；")}。请按格式重写这一条消息：第一行必须是 \`@@@ 角色名\`，正文里至少有一句说出口的台词（不加引号），最后一行必须是 \`@@STATE {...}\` 的 JSON。只输出重写后的这一条。`}],{signal:l,onDelta:r}),c=Nr(u));const v=Xm(c.state),m=n.length?n[n.length-1].seq+1:1,g=[];for(const f of v.newCharacters??(v.newCharacter?[v.newCharacter]:[]))!f.name||e.cards.some(p=>pe(p.name)===pe(f.name))||g.some(p=>pe(p.name)===pe(f.name))||g.push({id:cn("card"),name:f.name,gender:f.gender||"",relation:f.relation||"",background:f.background||"",personality:f.personality||"",initialAffinity:20,isProtagonist:!1,aiCreated:!0});let w=Gm(e,c.speaker);if(w||(w=g.find(f=>pe(f.name)===pe(c.speaker||""))??null),w||(w=e.cards.find(f=>f.isProtagonist)??e.cards[0]),!w)throw new Error("这个版本还没有角色卡，先回去补一个。");const j={id:cn("msg"),versionId:e.id,seq:m,role:"character",charId:w.id,charName:w.name,blocks:c.blocks,raw:u,state:v,createdAt:Date.now()};let C;return v.scene&&v.scene!==e.scene&&(C={id:cn("msg"),versionId:e.id,seq:m+.5,role:"system",blocks:[{type:"speech",text:v.scene}],raw:v.scene,createdAt:Date.now()}),{message:j,sceneMessage:C,newCards:g.length?g:void 0}}const qm=12,bm=24;async function eh(e,n,t,r){const l=t.filter(c=>c.seq>n.summaryUpTo&&c.role!=="system");if(l.length<bm)return null;const i=l.slice(0,l.length-qm);if(!i.length)return null;let s=await Ll(e,Aa(n,i),{signal:r,maxTokens:1800}),a=ys(s);if((!a||typeof a.summary!="string")&&(s=await Ll(e,[...Aa(n,i),{role:"assistant",content:s},{role:"user",content:"你上面的输出不是合法的 JSON（可能被截断了）。请重新只输出一个 JSON 对象：summary 不超过 260 字，threads 最多 4 条且每条不超过 18 字，不要换行，不要解释。"}],{signal:r,maxTokens:1800}),a=ys(s)),!a||typeof a.summary!="string")return null;const u=(c,h)=>Array.isArray(c)?c.map(v=>String(v)).filter(Boolean).slice(0,8):h;return{summary:a.summary.slice(0,1200),summaryUpTo:i[i.length-1].seq,storyTime:typeof a.storyTime=="string"?a.storyTime:n.storyTime,present:u(a.present,n.present),threads:u(a.threads,n.threads),goal:typeof a.goal=="string"?a.goal:n.goal}}function md(e,n,t){let r=n.initialAffinity??20;for(const l of e){if(l.seq>t)break;l.role==="character"&&l.charId===n.id&&l.state?.affinityDelta&&(r+=l.state.affinityDelta)}return Xl(Math.round(r),0,100)}function hd(e,n){for(let t=e.length-1;t>=0;t--){const r=e[t];if(r.role==="character"&&r.charId===n)return r}return null}function nh({card:e,msg:n,msgs:t,isMe:r,onClose:l}){const i=n??hd(t,e.id),s=r||!i?null:md(t,e,i.seq),a=i?.blocks.filter(h=>h.type==="action")??[],u=i?.blocks.filter(h=>h.type==="thought")??[],c=i?.state?.status;return o.jsx("div",{className:"sheet-mask",onClick:l,children:o.jsxs("div",{className:"sheet",onClick:h=>h.stopPropagation(),children:[o.jsx("div",{className:"sheet-grip"}),o.jsxs("div",{className:"sheet-head",children:[o.jsx(hn,{avatarId:e.avatarId,name:e.name,size:52}),o.jsxs("div",{style:{flex:1,minWidth:0},children:[o.jsxs("div",{className:"sheet-title",style:{display:"flex",alignItems:"center",gap:6},children:[e.name||"未命名",e.isProtagonist?o.jsx("span",{className:"badge",children:"主角"}):null,r?o.jsx("span",{className:"badge gray",children:"我"}):null]}),o.jsx("div",{className:"sheet-sub",children:[e.gender,e.relation].filter(Boolean).join(" · ")||"—"})]}),o.jsx("button",{className:"icon-btn",onClick:l,children:o.jsx(dd,{})})]}),s!==null?o.jsxs("div",{style:{marginBottom:6},children:[o.jsxs("div",{className:"aff-line",children:[o.jsx("span",{className:"aff-tag",children:xm(s)}),o.jsx("div",{className:"aff-bar",children:o.jsx("div",{className:"aff-fill",style:{width:`${s}%`}})}),o.jsx("span",{className:"aff-num",children:s})]}),o.jsx("div",{className:"inline-note",style:{padding:"2px 0 0",fontSize:11},children:"好感是他对「我」的，只在这个面板里可见"})]}):null,o.jsxs("div",{className:"state-block",children:[o.jsx("div",{className:"state-label",children:"动作"}),o.jsx("div",{className:"state-text action",children:a.length?a.map((h,v)=>o.jsxs("div",{children:["「",h.text,"」"]},v)):"这条消息里没有动作描写"})]}),o.jsxs("div",{className:"state-block",children:[o.jsx("div",{className:"state-label",children:"状态"}),o.jsx("div",{className:"state-text",children:c||"暂无记录"})]}),o.jsxs("div",{className:"state-block",children:[o.jsx("div",{className:"state-label",children:"内心想法"}),o.jsx("div",{className:"state-text thought",children:u.length?u.map((h,v)=>o.jsxs("div",{children:["（",h.text,"）"]},v)):"这一拍没有写心里话"})]}),o.jsx("div",{className:"state-block",style:{paddingBottom:0},children:o.jsxs("div",{className:"inline-note",style:{padding:0},children:[i?`这条消息的时间：${ld(i.createdAt)}`:"这个角色还没说过话","　","这是你作为作者的上帝视角，剧情里的「我」并不知道这些。"]})})]})})}const th=20;function rh(e,n){const t=s=>{const a=s.replace(/\s+/g,""),u=new Set;for(let c=0;c<a.length-1;c++)u.add(a.slice(c,c+2));return u},r=t(e),l=t(n);if(!r.size||!l.size)return 0;let i=0;for(const s of r)l.has(s)&&i++;return i/(r.size+l.size-i)}function Ni({blocks:e}){return o.jsx(o.Fragment,{children:e.map((n,t)=>o.jsx("span",{className:`blk blk-${n.type}`,children:n.type==="action"?`「${n.text}」`:n.type==="thought"?`（${n.text}）`:n.text},t))})}function lh(e){return Jn(e.blocks).slice(0,60)}function Fa(e){return e.map(n=>n.type==="speech"?"“"+n.text+"”":n.type==="thought"?"（"+n.text+"）":n.text).join("")}function Ua(e,n){const t=[];t.push("《"+e.storyName+"》"),t.push(e.name+(e.storyTime?" · "+e.storyTime:"")),t.push(""),e.background&&(t.push("【故事设定】"),t.push(e.background),t.push("")),t.push("【正文】"),t.push("");for(const r of n){if(r.role==="system"){t.push(""),t.push("◇ "+r.blocks.map(i=>i.text).join("")),t.push("");continue}if(r.role==="narrator"){t.push(Fa(r.blocks)),t.push("");continue}const l=r.role==="mine"?e.myCard.name||"我":r.charName||"角色";t.push(l+"："+Fa(r.blocks))}return t.join(`
`)}function ih(e,n){const t=new Blob([n],{type:"text/plain;charset=utf-8"}),r=URL.createObjectURL(t),l=document.createElement("a");l.href=r,l.download=e,document.body.appendChild(l),l.click(),l.remove(),setTimeout(()=>URL.revokeObjectURL(r),1500)}function sh({versionId:e,autoStart:n,settings:t,onBack:r,onOpenSettings:l}){const[i,s]=M.useState(null),[a,u]=M.useState([]),[c,h]=M.useState(!1),[v,m]=M.useState(""),[g,w]=M.useState(null),[j,C]=M.useState("write"),[f,d]=M.useState(!1),[p,S]=M.useState(null),[k,_]=M.useState(null),[P,z]=M.useState(null),[B,O]=M.useState(!1),[X,Se]=M.useState(!1),[Be,Ve]=M.useState(!1),[_e,A]=M.useState(null),[K,E]=M.useState(null),L=M.useRef(null),y=M.useRef([]),I=M.useRef(!1),$=M.useRef(null),se=M.useRef(null),J=M.useRef(null),de=M.useRef(!0),oe=x=>{L.current=x,s(x)},rn=x=>{y.current=x,u(x)},$t=x=>{_(x),setTimeout(()=>_(R=>R===x?null:R),2400)},lt=(x=!1)=>{const R=se.current;R&&R.scrollTo({top:R.scrollHeight,behavior:x?"smooth":"auto"})};M.useEffect(()=>{let x=!0;return(async()=>{const R=await lm(e);if(!x)return;if(!R){r();return}const F=await ho(e);x&&(L.current=R,y.current=F,s(R),u(F),h(!0),n&&setTimeout(()=>void Rt.current(),260))})(),()=>{x=!1}},[e]),M.useEffect(()=>{de.current&&lt()},[a.length,g?.blocks.length,f]);const vd=()=>{const x=se.current;x&&(de.current=x.scrollHeight-x.scrollTop-x.clientHeight<180)},gd=async x=>{if(t.imageEnabled)try{const R=await sd(t,x),F=await od(R,id(x.id)),W=await xs(F),ve=L.current;if(!ve)return;const V={...ve,cards:ve.cards.map(Ie=>Ie.id===x.id?{...Ie,avatarId:W,avatarPrompt:R}:Ie)};oe(V),await Cn(V)}catch{}},yd=async()=>{const x=L.current;if(x)try{const R=await eh(t,x,y.current);if(!R)return;const F=L.current;if(!F)return;const W={...F,summary:R.summary,summaryUpTo:R.summaryUpTo,storyTime:R.storyTime,present:R.present,threads:R.threads,goal:R.goal};oe(W),await Cn(W)}catch{}},yo=M.useCallback(async()=>{if(!L.current||I.current)return;if(!t.apiKey.trim()){S("还没填 API Key，点右上角的齿轮去设置里填一个。");return}S(null),I.current=!0,d(!0),de.current=!0;const R=new AbortController;$.current=R;let F=0,W={name:"",n:0};try{for(;!R.signal.aborted;){w({speaker:"",blocks:[]}),C("plan");const ve=L.current,V=await Zm(ve,y.current,t,ae=>{const So=Nr(ae);w({speaker:So.speaker??"",blocks:So.blocks})},R.signal,ae=>C(ae));if(R.signal.aborted)break;const Ie=[...y.current].reverse().find(ae=>ae.role==="character");if(Ie&&rh(Jn(V.message.blocks),Jn(Ie.blocks))>=.82)break;let ge={...L.current};const At=[...y.current,V.message];ge.updatedAt=Date.now(),ge.preview=lh(V.message),V.newCards?.length&&(ge={...ge,cards:[...ge.cards,...V.newCards],present:[...new Set([...ge.present||[],...V.newCards.map(ae=>ae.name)])]},V.newCards.forEach(ae=>void gd(ae))),await Zt(V.message),V.sceneMessage&&(At.push(V.sceneMessage),ge={...ge,scene:V.sceneMessage.blocks[0].text},await Zt(V.sceneMessage)),rn(At),oe(ge),await Cn(ge),w(null),F++;{const ae=V.message.charName||"";if(W=W.name===ae?{name:ae,n:W.n+1}:{name:ae,n:1},W.n>=4)break}if(V.message.state?.yield||F>=th)break;await rd(620+Math.random()*680)}}catch(ve){R.signal.aborted||S(ve?.message||"生成失败，再试一次。")}finally{w(null),I.current=!1,d(!1),$.current=null,yd()}},[t]),Rt=M.useRef(yo);Rt.current=yo;const xd=()=>{$.current?.abort()},xo=a.length?a[a.length-1]:null,wd=a.filter(x=>x.role==="mine"||x.role==="narrator"),wo=new Set(wd.slice(-2).map(x=>x.id)),Jl=i?.povId||i?.myCard.id||"",zr=!i||Jl===i.myCard.id,kd=i?zr?i.myCard.name||"我":i.cards.find(x=>x.id===Jl)?.name||"未知":"我",Sd=async x=>{const R=L.current;if(Se(!1),!R)return;const F={...R,povId:x,updatedAt:Date.now()};oe(F),await Cn(F)},ko=x=>{A(x),m(Jn(x.blocks)),de.current=!1,setTimeout(()=>J.current?.focus(),30)},jd=()=>{A(null),m(""),Ot()},Ot=()=>{const x=J.current;x&&(x.style.height="auto",x.style.height=`${Math.min(132,x.scrollHeight)}px`)};M.useEffect(()=>{Ot()},[v]);const Nd=async(x,R,F="mine")=>{const W=L.current,ve=(y.current[y.current.length-1]?.seq??0)+1,V={id:cn("msg"),versionId:W.id,seq:ve,role:F,blocks:x,raw:R,createdAt:Date.now()},Ie=[...y.current,V],ge={...W,preview:R.slice(0,60),updatedAt:Date.now()};rn(Ie),oe(ge),de.current=!0,await Zt(V),await Cn(ge)},Cd=async(x,R,F)=>{const W=L.current;A(null),m(""),d(!1),await sm(W.id,x.seq);const ve=y.current.filter(ae=>ae.seq<x.seq),V={id:cn("msg"),versionId:W.id,seq:x.seq,role:x.role==="narrator"?"narrator":"mine",blocks:R,raw:F,createdAt:Date.now()},Ie=[...ve,V],ge=[...Ie].reverse().find(ae=>ae.role==="system"),At={...W,preview:F.slice(0,60),updatedAt:Date.now(),scene:ge?ge.blocks[0].text:""};rn(Ie),oe(At),await Zt(V),await Cn(At),await Rt.current()},Ed=async()=>{const x=v.trim();if(!x||I.current||!L.current)return;const F=Nr(x),W=F.blocks.length?F.blocks:[{type:"speech",text:x}];if(_e){const ve=_e,V=y.current.filter(Ie=>Ie.seq>=ve.seq).length;E({title:"重写这一段？",text:`这条之后还有 ${V} 条消息，会被删除，然后按你改后的内容重新生成。没有撤销。`,okText:"重写",danger:!0,onOk:()=>{E(null),Cd(ve,W,x)}});return}m(""),A(null),Ot(),await Nd(W,x,zr?"mine":"narrator"),await Rt.current()},_d=(x,R,F)=>{const W=x??{id:F?.charId??"unknown",name:R,gender:"",relation:"",background:"",personality:"",initialAffinity:20,isProtagonist:!1};z({card:W,msg:F})};if(!c||!i)return o.jsx("div",{className:"app",children:o.jsx("div",{className:"empty",children:"正在打开…"})});const Dt=g?.speaker?i.cards.find(x=>x.name===g.speaker)??i.cards.find(x=>g.speaker.includes(x.name)||x.name.includes(g.speaker)):void 0;return o.jsxs("div",{className:"app",children:[o.jsxs("header",{className:"topbar",children:[o.jsx("button",{className:"icon-btn",onClick:r,"aria-label":"返回",children:o.jsx(ad,{})}),o.jsxs("div",{className:"topbar-main",children:[o.jsx("div",{className:"topbar-title",children:i.storyName}),o.jsxs("div",{className:"topbar-sub",children:[i.name," · ",i.cards.length+1," 人 · ",i.scene||"场景未定"]})]}),o.jsx("button",{className:"icon-btn",onClick:()=>Ve(!0),"aria-label":"回顾",children:o.jsxs("svg",{width:"19",height:"19",viewBox:"0 0 24 24",fill:"none",stroke:"currentColor",strokeWidth:"1.8",strokeLinecap:"round",strokeLinejoin:"round",children:[o.jsx("path",{d:"M4 5.5A2.5 2.5 0 0 1 6.5 3H20v16H6.5A2.5 2.5 0 0 0 4 21.5z"}),o.jsx("path",{d:"M4 19V5.5"}),o.jsx("path",{d:"M8 7h8M8 11h6"})]})}),o.jsx("button",{className:"icon-btn",onClick:()=>O(!0),"aria-label":"成员",children:o.jsx(_m,{})}),o.jsx("button",{className:"icon-btn",onClick:l,"aria-label":"设置",children:o.jsx(cd,{})})]}),o.jsxs("button",{className:"pov-bar",onClick:()=>Se(!0),children:[o.jsx(Mm,{size:14}),o.jsxs("span",{className:"pov-name",children:["视角：",kd]}),o.jsx(zm,{size:12}),zr?null:o.jsx("span",{className:"pov-tag",children:"旁白模式"})]}),o.jsxs("div",{className:"msgs",ref:se,onScroll:vd,children:[!a.length&&!g?o.jsxs("div",{className:"empty",children:[o.jsx("div",{className:"big",children:"🎬"}),i.background?`${i.background.slice(0,48)}…`:"准备好就开场。",o.jsx("br",{}),o.jsx("br",{}),"点下面的「开始」，让 ",i.cards.find(x=>x.isProtagonist)?.name||"他们"," 先开口。"]}):null,a.map(x=>{if(x.role==="system")return o.jsx("div",{className:"sys",children:x.blocks.map(V=>V.text).join("")},x.id);if(x.role==="narrator")return o.jsx("div",{className:"row narrator",children:o.jsxs("div",{className:"msg-main",children:[o.jsx("div",{className:"name",children:"旁白"}),o.jsx("div",{className:"bubble narrator-bubble",children:o.jsx(Ni,{blocks:x.blocks})}),wo.has(x.id)&&!f&&!_e?o.jsxs("button",{className:"edit-btn",onClick:()=>ko(x),children:[o.jsx(Ra,{size:12})," 修改"]}):null]})},x.id);const R=x.role==="mine",F=R?i.myCard:i.cards.find(V=>V.id===x.charId),W=R?i.myCard.name||"我":x.charName||F?.name||"角色",ve=R&&wo.has(x.id)&&!f&&!_e;return o.jsxs("div",{className:`row${R?" mine":""}`,children:[o.jsx(hn,{avatarId:F?.avatarId,name:W,gender:F?.gender,onClick:()=>_d(F,W,x)}),o.jsxs("div",{className:"msg-main",children:[R?null:o.jsx("div",{className:"name",children:W}),o.jsx("div",{className:"bubble",children:o.jsx(Ni,{blocks:x.blocks})}),ve?o.jsxs("button",{className:"edit-btn",onClick:()=>ko(x),children:[o.jsx(Ra,{size:12})," 修改"]}):null]})]},x.id)}),g?o.jsxs("div",{className:"row",children:[o.jsx(hn,{avatarId:Dt?.avatarId,name:g.speaker||Dt?.name||"…",gender:Dt?.gender}),o.jsxs("div",{className:"msg-main",children:[g.speaker||Dt?o.jsx("div",{className:"name",children:g.speaker||Dt?.name}):null,o.jsx("div",{className:"bubble",children:g.blocks.length?o.jsx(Ni,{blocks:g.blocks}):j==="plan"?o.jsx("span",{className:"stream-phase",children:"正在核对上下文…"}):o.jsxs("span",{className:"typing",children:[o.jsx("i",{}),o.jsx("i",{}),o.jsx("i",{})]})})]})]}):null]}),p?o.jsxs("div",{className:"err-bar",children:[o.jsx("div",{className:"grow",children:p}),o.jsx("button",{className:"close",onClick:()=>S(null),children:"✕"})]}):null,!f&&!_e&&(!xo||xo.role!=="mine")?o.jsx("div",{className:"hint-bar",children:o.jsxs("button",{className:"hint-chip",onClick:()=>void Rt.current(),children:[o.jsx(fd,{size:12})," ",a.length?"让他们继续":"开始"]})}):null,_e?o.jsxs("div",{className:"editing-bar",children:[o.jsx("span",{children:"正在修改这条消息，发送后会重写后面的内容"}),o.jsx("span",{className:"grow"}),o.jsx("button",{onClick:jd,children:"取消"})]}):null,o.jsxs("div",{className:"composer",children:[o.jsx("textarea",{ref:J,value:v,rows:1,placeholder:zr?"「动作」（想法）说话内容":"旁白：写环境、事件、别人的反应…",onChange:x=>{m(x.target.value),Ot()},onInput:Ot,onFocus:()=>{de.current=!0,setTimeout(()=>lt(),120),setTimeout(()=>lt(),380),setTimeout(()=>lt(),700)}}),f?o.jsx("button",{className:"stop",onClick:xd,"aria-label":"停止",children:o.jsx(Em,{})}):o.jsx("button",{className:"send",onClick:Ed,disabled:!v.trim(),"aria-label":"发送",children:o.jsx(Cm,{})})]}),k?o.jsx("div",{className:"toast",children:k}):null,Be?o.jsx("div",{className:"sheet-mask",onClick:()=>Ve(!1),children:o.jsxs("div",{className:"sheet",onClick:x=>x.stopPropagation(),children:[o.jsx("div",{className:"sheet-grip"}),o.jsxs("div",{className:"sheet-head",children:[o.jsx("div",{className:"sheet-title",children:"回顾"}),o.jsxs("div",{className:"sheet-sub",children:["已归档到第 ",Math.floor(i.summaryUpTo)," 条"]})]}),o.jsxs("div",{className:"recap-grid",children:[o.jsxs("div",{className:"recap-card",children:[o.jsx("div",{className:"recap-k",children:"故事时间"}),o.jsx("div",{className:"recap-v",children:i.storyTime||"未记录"})]}),o.jsxs("div",{className:"recap-card",children:[o.jsx("div",{className:"recap-k",children:"此刻在场"}),o.jsx("div",{className:"recap-v",children:i.present.length?i.present.join("、"):"未记录"})]})]}),o.jsxs("div",{className:"recap-block",children:[o.jsx("div",{className:"recap-k",children:"前情提要"}),o.jsx("div",{children:i.summary||"还没有摘要。超过 24 条消息后会自动生成前情提要。"})]}),o.jsxs("div",{className:"recap-block",children:[o.jsx("div",{className:"recap-k",children:"未解决的事"}),o.jsx("div",{children:i.threads.length?i.threads.map(x=>"· "+x).join(`
`):"暂无"})]}),o.jsxs("div",{className:"recap-block",children:[o.jsx("div",{className:"recap-k",children:"当前目标"}),o.jsx("div",{children:i.goal||"未记录"})]}),o.jsxs("div",{className:"recap-actions",children:[o.jsx("button",{className:"recap-btn",onClick:()=>{ih(i.storyName+"-"+i.name+".txt",Ua(i,a)),$t("已导出小说")},children:"导出小说 .txt"}),o.jsx("button",{className:"recap-btn",onClick:async()=>{try{await navigator.clipboard.writeText(Ua(i,a)),$t("已复制全文")}catch{$t("复制失败，用导出试试")}},children:"复制全文"})]}),o.jsx("div",{className:"inline-note",style:{paddingBottom:14},children:"导出会包含故事设定与全部消息（动作、内心、台词按小说格式整理）。"})]})}):null,P?o.jsx(nh,{card:P.card,msg:P.msg,msgs:a,isMe:P.card.id===i.myCard.id,onClose:()=>z(null)}):null,X?o.jsx("div",{className:"sheet-mask",onClick:()=>Se(!1),children:o.jsxs("div",{className:"sheet",onClick:x=>x.stopPropagation(),children:[o.jsx("div",{className:"sheet-grip"}),o.jsx("div",{className:"sheet-head",children:o.jsx("div",{className:"sheet-title",children:"切换视角"})}),o.jsx("div",{className:"inline-note",style:{paddingBottom:10},children:"跟着谁走，AI 就演谁眼前的事。跟着别人时，你的输入会当作旁白用。"}),[{...i.myCard,isProtagonist:!1},...i.cards].map(x=>{const R=x.id===i.myCard.id;return o.jsxs("div",{className:"story-item",style:{marginBottom:8},onClick:()=>void Sd(x.id),children:[o.jsx(hn,{avatarId:x.avatarId,name:x.name||"我",gender:x.gender,size:40}),o.jsxs("div",{className:"story-main",children:[o.jsxs("div",{className:"story-name",children:[o.jsx("span",{children:R?i.myCard.name||"我的角色":x.name}),R?o.jsx("span",{className:"badge gray",children:"我"}):null,x.id===Jl?o.jsx("span",{className:"badge",children:"当前"}):null]}),o.jsx("div",{className:"story-preview",children:R?"自己的视角":[x.gender,x.relation].filter(Boolean).join(" · ")||"跟着他/她"})]})]},x.id)})]})}):null,B?o.jsx("div",{className:"sheet-mask",onClick:()=>O(!1),children:o.jsxs("div",{className:"sheet",onClick:x=>x.stopPropagation(),children:[o.jsx("div",{className:"sheet-grip"}),o.jsxs("div",{className:"sheet-head",children:[o.jsx("div",{className:"sheet-title",children:"成员"}),o.jsxs("div",{className:"sheet-sub",children:[a.filter(x=>x.role!=="system").length," 条消息"]})]}),[{...i.myCard,isProtagonist:!1},...i.cards].map(x=>{const R=x.id===i.myCard.id,F=hd(a,x.id),W=F?md(a,x,F.seq):x.initialAffinity;return o.jsxs("div",{className:"story-item",style:{marginBottom:8},onClick:()=>{O(!1),z({card:x,msg:F})},children:[o.jsx(hn,{avatarId:x.avatarId,name:x.name||"我",gender:x.gender,size:42}),o.jsxs("div",{className:"story-main",children:[o.jsxs("div",{className:"story-name",children:[o.jsx("span",{children:x.name||"我的角色"}),R?o.jsx("span",{className:"badge gray",children:"我"}):null,x.isProtagonist?o.jsx("span",{className:"badge",children:"主角"}):null]}),o.jsx("div",{className:"story-preview",children:F?.state?.status||[x.gender,x.relation].filter(Boolean).join(" · ")||"还没说话"})]}),R?null:o.jsxs("div",{style:{textAlign:"right",minWidth:40},children:[o.jsx("div",{className:"aff-num",style:{fontSize:14},children:Xl(W,0,100)}),o.jsx("div",{className:"aff-tag",children:"好感"})]})]},x.id)})]})}):null,K?o.jsx(vo,{title:K.title,text:K.text,okText:K.okText,danger:K.danger,onCancel:()=>E(null),onOk:K.onOk}):null]})}const oh=[{label:"DeepSeek",baseUrl:"https://api.deepseek.com/v1",model:"deepseek-chat"},{label:"DeepSeek 推理版",baseUrl:"https://api.deepseek.com/v1",model:"deepseek-reasoner"},{label:"OpenRouter",baseUrl:"https://openrouter.ai/api/v1",model:"deepseek/deepseek-chat"},{label:"硅基流动",baseUrl:"https://api.siliconflow.cn/v1",model:"deepseek-ai/DeepSeek-V3"}];function ah({settings:e,viewInfo:n,peakInfo:t,kbEvents:r,manualKb:l=0,onManualKb:i,onSave:s,onClose:a}){const[u,c]=M.useState(e),h=C=>c(f=>({...f,...C})),v=M.useRef(null),[m,g]=M.useState(""),w=async()=>{try{const C=await mm(),f=new Blob([JSON.stringify(C)],{type:"application/json"}),d=URL.createObjectURL(f),p=document.createElement("a"),S=new Date,k=_=>String(_).padStart(2,"0");p.href=d,p.download="ruxi-backup-"+S.getFullYear()+k(S.getMonth()+1)+k(S.getDate())+"-"+k(S.getHours())+k(S.getMinutes())+".json",p.click(),setTimeout(()=>URL.revokeObjectURL(d),1500),g("已导出 "+C.versions.length+" 个故事版本、"+C.messages.length+" 条消息")}catch(C){g("导出失败："+(C?.message||C))}},j=async C=>{if(C)try{const f=JSON.parse(await C.text()),d=await hm(f);g("已导入 "+d.versions+" 个版本、"+d.messages+" 条消息（刷新后生效）")}catch(f){g("导入失败："+(f?.message||f))}};return o.jsx("div",{className:"sheet-mask",onClick:a,children:o.jsxs("div",{className:"sheet",onClick:C=>C.stopPropagation(),children:[o.jsx("div",{className:"sheet-grip"}),o.jsxs("div",{className:"sheet-head",children:[o.jsx("div",{className:"sheet-title",children:"设置"}),o.jsx("button",{className:"icon-btn",onClick:a,children:o.jsx(dd,{})})]}),o.jsx("div",{className:"section-title",style:{margin:"0 4px 8px"},children:"模型接口"}),o.jsx("div",{style:{display:"flex",gap:8,marginBottom:12,flexWrap:"wrap"},children:oh.map(C=>o.jsx("button",{className:"mini-btn",onClick:()=>h({baseUrl:C.baseUrl,model:C.model}),children:C.label},C.label))}),o.jsxs("div",{className:"field",children:[o.jsx("label",{children:"接口地址（Base URL）"}),o.jsx("input",{className:"input",value:u.baseUrl,onChange:C=>h({baseUrl:C.target.value}),placeholder:"https://api.deepseek.com/v1",autoCapitalize:"off",autoCorrect:"off",spellCheck:!1})]}),o.jsxs("div",{className:"field",children:[o.jsx("label",{children:"API Key"}),o.jsx("input",{className:"input",type:"password",value:u.apiKey,onChange:C=>h({apiKey:C.target.value}),placeholder:"sk-...",autoCapitalize:"off",autoCorrect:"off",spellCheck:!1})]}),o.jsxs("div",{className:"field",children:[o.jsx("label",{children:"模型名"}),o.jsx("input",{className:"input",value:u.model,onChange:C=>h({model:C.target.value}),placeholder:"deepseek-chat",autoCapitalize:"off",autoCorrect:"off",spellCheck:!1})]}),o.jsxs("div",{className:"row-2",children:[o.jsxs("div",{className:"field",children:[o.jsxs("label",{children:["温度 ",u.temperature.toFixed(2)]}),o.jsx("input",{type:"range",min:.2,max:1.6,step:.05,value:u.temperature,onChange:C=>h({temperature:Number(C.target.value)})})]}),o.jsxs("div",{className:"field",children:[o.jsx("label",{children:"单条上限 tokens"}),o.jsx("input",{className:"input",type:"number",value:u.maxTokens,onChange:C=>h({maxTokens:Math.max(200,Number(C.target.value)||700)})})]})]}),o.jsxs("label",{style:{display:"flex",alignItems:"center",gap:10,padding:"4px 2px 10px"},children:[o.jsx("input",{type:"checkbox",checked:u.contextCheck!==!1,onChange:C=>h({contextCheck:C.target.checked})}),o.jsx("span",{style:{fontSize:13.5},children:"生成前先核对上下文（更连贯，但每条多花一次请求）"})]}),o.jsxs("label",{style:{display:"flex",alignItems:"center",gap:10,padding:"4px 2px 10px"},children:[o.jsx("input",{type:"checkbox",checked:u.imageEnabled,onChange:C=>h({imageEnabled:C.target.checked})}),o.jsx("span",{style:{fontSize:13.5},children:"允许 AI 生成头像（免费图床可能需要等一会儿）"})]}),i?o.jsxs(o.Fragment,{children:[o.jsxs("div",{className:"field",style:{marginBottom:6},children:[o.jsxs("label",{children:["输入框被键盘挡住时调这里：",l>0?`${l} px`:"自动"]}),o.jsx("input",{type:"range",min:0,max:520,step:10,value:l,onChange:C=>i(Number(C.target.value))})]}),o.jsx("div",{className:"inline-note",style:{paddingBottom:10},children:"0 = 自动。调到输入框刚好露出来就行，设置会记住。"})]}):null,o.jsx("div",{className:"section-title",style:{margin:"14px 4px 8px"},children:"数据备份"}),o.jsxs("div",{style:{display:"flex",gap:8,marginBottom:8},children:[o.jsx("button",{className:"mini-btn",onClick:()=>void w(),children:"导出备份 JSON"}),o.jsx("button",{className:"mini-btn",onClick:()=>v.current?.click(),children:"从备份导入"}),o.jsx("input",{ref:v,type:"file",accept:"application/json,.json",style:{display:"none"},onChange:C=>{j(C.target.files?.[0]),C.target.value=""}})]}),m?o.jsx("div",{className:"inline-note",style:{paddingBottom:8},children:m}):null,o.jsx("div",{className:"inline-note",style:{paddingBottom:8},children:"备份包含所有故事版本和消息（不含头像图片与 API Key）。换手机时先导出，再在新设备导入。"}),o.jsx("div",{className:"inline-note",children:"Key 只存在这台手机的浏览器里，不会上传到任何服务器。换设备或清缓存需要重新填。"}),o.jsxs("div",{className:"inline-note",style:{textAlign:"center",opacity:.7},children:["构建版本 ","2026-12-24 09:36 UTC",n?` · 窗口 ${n.inner} / 可视 ${n.vv} / 键盘 ${n.kb}`:"",typeof r=="number"?` · 事件 ${r} 次`:""]}),o.jsx("div",{className:"inline-note",style:{textAlign:"center",opacity:.7},children:t?`上次键盘弹起：窗口 ${t.inner} / 可视 ${t.vv} / 键盘 ${t.kb}`:"上次键盘弹起：未检测到"}),o.jsx("button",{className:"btn btn-primary btn-block",onClick:()=>s(u),children:"保存"})]})})}function uh(){const[e,n]=M.useState(null),[t,r]=M.useState({name:"list"}),[l,i]=M.useState(!1),[s,a]=M.useState(0),[u,c]=M.useState(null);M.useEffect(()=>{fm().then(k=>{n(k),k.apiKey.trim()||i(!0)})},[]);const[h,v]=M.useState({inner:0,vv:0,kb:0}),[m,g]=M.useState(null),[w,j]=M.useState(0),[C,f]=M.useState(()=>{const k=Number(localStorage.getItem("ruxi_kb")||0);return Number.isFinite(k)?k:0}),d=M.useRef(C);d.current=C,M.useEffect(()=>{const k=window.visualViewport,_=navigator.virtualKeyboard;let P=0,z=null;const B=()=>{const A=window.innerHeight,K=k?k.height:A,E=Math.max(0,A-K-(k?.offsetTop||0));return Math.max(E,P)},O=()=>{const A=B();A>60&&(z=null);const K=d.current,E=K>0?K:A>60?A:z??0,L=window.innerHeight,y=Math.max(300,Math.round(L-E));document.documentElement.style.setProperty("--app-height",`${y}px`),v({inner:L,vv:k?Math.round(k.height):L,kb:Math.round(E)})},X=()=>{j(K=>K+1);const A=B();if(A>60){const K=window.innerHeight;g(E=>!E||E.inner-E.vv<A?{inner:K,vv:k?Math.round(k.height):K,kb:Math.round(A)}:E)}O()},Se=A=>{P=Math.round(A?.target?.boundingRect?.height||0),X()};if(_)try{_.overlaysContent=!0,_.addEventListener("geometrychange",Se)}catch{}const Be=()=>(navigator.maxTouchPoints||0)>0||window.innerWidth<900,Ve=A=>{const K=A.target;!K||K.tagName!=="TEXTAREA"||Be()&&window.setTimeout(()=>{B()<60&&d.current===0&&(z=Math.round(window.innerHeight*.42),O())},450)},_e=()=>{window.setTimeout(()=>{const A=document.activeElement;A&&A.tagName==="TEXTAREA"||(z=null,O())},60)};return O(),k?.addEventListener("resize",X),window.addEventListener("resize",X),window.addEventListener("orientationchange",X),document.addEventListener("focusin",Ve),document.addEventListener("focusout",_e),()=>{if(k?.removeEventListener("resize",X),window.removeEventListener("resize",X),window.removeEventListener("orientationchange",X),document.removeEventListener("focusin",Ve),document.removeEventListener("focusout",_e),_)try{_.removeEventListener("geometrychange",Se)}catch{}}},[]),M.useEffect(()=>{const k=()=>{const _=document.querySelector(".dialog-mask, .sheet-mask");if(_){_.click();try{window.history.pushState({r:"overlay"},"")}catch{}return}r({name:"list"})};return window.addEventListener("popstate",k),()=>window.removeEventListener("popstate",k)},[]);const p=k=>{try{window.history.pushState({r:k.name},"")}catch{}r(k)},S=()=>{window.history.length>1?window.history.back():r({name:"list"})};return e?o.jsxs(o.Fragment,{children:[t.name==="list"?o.jsx(Lm,{onOpen:k=>p({name:"chat",versionId:k}),onNew:()=>p({name:"setup",mode:"new"}),onCopy:k=>p({name:"setup",mode:"new",source:k}),onEdit:k=>p({name:"setup",mode:"edit",source:k}),onDelete:k=>c(k),onOpenSettings:()=>i(!0)},s):null,t.name==="setup"?o.jsx(Dm,{mode:t.mode,source:t.source??null,settings:e,onBack:S,onDone:(k,_)=>p({name:"chat",versionId:k,autoStart:_})}):null,t.name==="chat"?o.jsx(sh,{versionId:t.versionId,autoStart:t.autoStart,settings:e,onBack:S,onOpenSettings:()=>i(!0)}):null,l?o.jsx(ah,{settings:e,viewInfo:h,peakInfo:m,kbEvents:w,manualKb:C,onManualKb:k=>{f(k);try{localStorage.setItem("ruxi_kb",String(k))}catch{}},onClose:()=>i(!1),onSave:async k=>{n(k),await pm(k),i(!1),a(_=>_+1)}}):null,u?o.jsx(vo,{title:`删除「${u.storyName}」？`,text:"这个版本的全部聊天记录会被删除，不能恢复。",okText:"删除",danger:!0,onCancel:()=>c(null),onOk:async()=>{const k=u;c(null),await im(k.id),a(_=>_+1)}}):null]}):o.jsx("div",{className:"app",children:o.jsx("div",{className:"empty",children:"正在启动…"})})}const ch=bc(document.getElementById("root"));ch.render(o.jsx(uh,{}));"serviceWorker"in navigator&&window.addEventListener("load",()=>{navigator.serviceWorker.register("./sw.js").catch(()=>{})});
