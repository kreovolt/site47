/*! Liquid Glass UI, MIT, © 2026 Bilal Abdullah Gürşen, github.com/bilalgursen/liquid-glass | Preact, MIT, © Jason Miller */
(()=>{var ne,cr,ma,tn,Po,xo,dr,yo,fr,Fo,Ao,pa,ro=Symbol.for("pv"),vo={},Mo=[],ga=/^m(i|n|o|s|text|space)$/,No=Array.isArray,hr=Mo.slice,Mn=Object.assign;function vn(t){t&&t.parentNode&&t.remove()}function oo(t,e,o,i,a){var l={type:t,props:e,key:o,ref:i,__k:null,__:null,__b:0,__e:null,__c:null,constructor:ro,__v:a||++cr,__i:-1,__u:0};return!a&&ne.vnode&&ne.vnode(l),l}function pt(t){return t.children}function nn(t,e){this.props=t,this.context=e,this.__g=0}function Sn(t,e){if(e!=null){for(var o;e<t.__k.length;e++)if((o=t.__k[e])&&o.__e)return o.__e;if(typeof t.type!="function"||t.props.__P)return null}return t.__&&Sn(t.__,t.__i+1)}function lr(t){(8&t.__g||(t.__g|=8,tn.push(t),xo++))&&Po==ne.debounceRendering||((Po=ne.debounceRendering)||queueMicrotask)(mr)}function mr(){try{for(var t,e,o,i,a,l,h,c=1;tn.length;)if(ne.__k&&ne.__k(),tn.length>c&&tn.sort(dr),t=tn.shift(),c=tn.length,t&&8&t.__g&&(a=t.__P)&&(i=(e=t.__v).__e,l=[],h=[],(o=Mn({constructor:ro},e)).__v=e.__v+1,ne.vnode&&ne.vnode(o),Oo(a,o,e,t.__n,a.namespaceURI,32&e.__u?[i]:null,l,i||Sn(e),32&e.__u,h),o.__v=e.__v,o.__.__k[o.__i]=o,_r(l,o,h),e.__=e.__e=null,o.__e!=i))for(;(o=o.__)&&o.__c&&!o.props.__P;)o.__e=null,o.__k.some(function(b){return b&&(o.__e=b.__e)})}finally{(xo=tn.length)&&(Po||queueMicrotask)(mr)}}function pr(t,e,o,i,a,l,h,c,b,y,u){var x,_,f,k,N,A,G,B=i.__k||Mo;for(No(e)||(e=[e]),b=ba(o,e,B,b,A=e.length),x=0;x<A;x++)(f=o.__k[x])!=null&&(_=~f.__i&&B[f.__i]||vo,f.__i=x,G=Oo(t,f,_,a,l,h,c,b,y,u),k=f.__e,(_.ref!=f.ref||8&_.__u)&&(_.ref&&Go(_.ref,null,f,_),f.ref&&u.push(f.ref,f.__c||k,f)),N=N||k,!(4&f.__u)||f.__v&&b&&b==_.__e&&typeof f.type=="function"?typeof f.type=="function"&&G!==void 0?b=G:k&&(b=k.nextSibling):b=gr(f,b,t,!_.__v),_.__&&(_.__=_.__e=null),f.__u&=-21);return o.__e=N,b}function ba(t,e,o,i,a){var l,h,c,b,y,u,x,_,f,k=o.length,N=k,A=0,G=0,B=t.__k=Array(a);for(l=0;l<a;l++)(h=e[l])!=null&&typeof h!="boolean"&&typeof h!="function"?(typeof h!="object"||h.constructor===String?h=B[l]=oo(null,h):No(h)?h=B[l]=oo(pt,{children:h}):h.constructor===ro&&h.__b?h=B[l]=oo(h.type,h.props,h.key,h.ref,h.__v):B[l]=h,b=l+A,h.__=t,h.__b=t.__b+1,c=null,~(y=h.__i=_a(h,o,b,N))&&(N--,(c=o[y])&&(c.__u|=2)),c&&c.__v?(h.__u|=16,y==b-1?A--:y==b+1?A++:y!=b&&(y>b?A--:A++,G=1)):(~y||(a>k?A--:a<k&&A++),typeof h.type!="function"&&(h.__u|=4))):B[l]=null;if(G){for(u=[],x=[],l=0;l<a;l++)if((h=B[l])&&16&h.__u){for(A=0,_=u.length;A<_;)u[f=A+_>>1]<h.__i?A=f+1:_=f;u[A]=h.__i,x[l]=A+1}for(A=u.length;l--;)x[l]&&(x[l]==A?A--:B[l].__u|=4)}if(N)for(l=0;l<k;l++)!(c=o[l])||2&c.__u||(c.__e==i&&(i=Sn(c)),zo(c,c));return i}function gr(t,e,o,i){var a,l,h,c,b;if(typeof t.type=="function"){if(t.props.__P)return e;if(a=t.__k)for(l=0;l<a.length;l++)(h=a[l])&&(h.__=t,e=gr(h,e,o,!1));return e}for(e&&!e.parentNode&&(e=Sn(t))&&!e.parentNode&&(e=null),c=t.__e,b=e;b&&b.nodeType==8;)b=b.nextSibling;for(c!=b&&(!i&&o.moveBefore&&c.parentNode?o.moveBefore(c,e):o.insertBefore(c,e||null)),e=c;(e=e&&e.nextSibling)&&e.nodeType==8&&!e.data.startsWith("$s"););return e}function Do(t,e){return e=e||[],t!=null&&typeof t!="boolean"&&(No(t)?t.some(function(o){Do(o,e)}):e.push(t)),e}function _a(t,e,o,i){var a,l=t.key,h=t.type,c=e[o],b=c&&!(2&c.__u);if(c===null&&l==null||b&&l==c.key&&h==c.type)return o;if(i>(b?1:0)){for(a=o-1;a>=0;a--)if((c=e[a])&&!(2&c.__u)&&l==c.key&&h==c.type)return a;for(a=o+1;a<e.length;a++)if((c=e[a])&&!(2&c.__u)&&l==c.key&&h==c.type)return a}return-1}function ur(t,e,o){o==null&&(o=""),e[0]=="-"?t.setProperty(e,o):t[e]=o}function _o(t,e,o,i,a){var l,h;if(e=="style")if(typeof o=="string")t.style.cssText=o;else{if(typeof i=="string"&&(t.style.cssText=i=""),i)for(e in i)o&&e in o||ur(t.style,e);if(o)for(e in o)i&&o[e]===i[e]||ur(t.style,e,o[e])}else if(e[0]=="o"&&e[1]=="n")typeof o!="function"&&(o=null),(t.__e||(t.__e={}))[e]=o,o&&typeof i=="function"||(h=Ao[e]||(Ao[e]=ya(e)),(t.__a||(t.__a={}))[e]=Fo,l=e!=(e=e.replace(fr,"$1")),(e=e.slice(2))[0]<"a"&&(e=e.toLowerCase()),o?t.addEventListener(e,h,l):t.removeEventListener(e,h,l));else{if(a=="http://www.w3.org/2000/svg")e=e.replace(/xlink(H|:h)/,"h").replace(/sName$/,"s");else if(e!="width"&&e!="height"&&e!="href"&&e!="list"&&e!="form"&&e!="tabIndex"&&e!="download"&&e!="rowSpan"&&e!="colSpan"&&e!="role"&&e!="popover"&&e in t)try{return void(t[e]=o??"")}catch{}if(typeof o=="function")return;o==null||o===!1&&e[4]!="-"?t.removeAttribute(e):t.setAttribute(e,e=="popover"&&o==1?"":o)}}function ya(t){return function(e){var o=this.__e;if(o){if(o=o[t],e[yo]==null)e[yo]=Fo++;else if(e[yo]<this.__a[t])return;return o(ne.event?ne.event(e):e)}}}function Oo(t,e,o,i,a,l,h,c,b,y){var u,x,_,f,k,N,A,G,B,S,w,U,D,ce,Y,oe,te,le,W=e.type;if(e.constructor!==ro)return null;128&o.__u&&(b=32&o.__u,u=o.__c.__z)&&(e.__u|=b,x=l=[],u.nodeType==8?c=wo(u,l):l.push(u),c=l[0]||c),(u=ne.__b)&&u(e);e:if(typeof W=="function"){_=h.length;try{if(G=e.props,B=(u=W.prototype)&&u.render,S=(u=W.contextType)&&i[u.__c],w=u?S?S.props.value:u.__:i,(f=o.__c)?(e.__c=f,2&f.__g&&(f.__g|=1)):(B?e.__c=f=new W(G,w):(e.__c=f=new nn(G,w),f.constructor=W,f.render=xa),S&&S.sub(f),f.state||(f.state={}),f.__n=i,f.__g|=8,f.__h=[],f.__k=[]),B&&(f.__s||(f.__s=f.state),W.getDerivedStateFromProps&&(f.__s==f.state&&(f.__s=Mn({},f.__s)),Mn(f.__s,W.getDerivedStateFromProps(G,f.__s)))),k=f.props,N=f.state,f.__v=e,o.__c){if(G!==k&&B&&!W.getDerivedStateFromProps&&f.componentWillReceiveProps&&f.componentWillReceiveProps(G,w),e.__v==o.__v&&!(8&f.__g)||!(4&f.__g)&&f.shouldComponentUpdate&&f.shouldComponentUpdate(G,f.__s,w)===!1){e.__v!=o.__v&&(f.props=G,f.state=f.__s,f.__g&=-9),e.__e=o.__e,e.__k=o.__k,e.__k.some(function(T){T&&(T.__=e)}),Mo.push.apply(f.__h,f.__k),f.__k=[],f.__h.length&&h.push(f),c=Sn(o);break e}f.componentWillUpdate&&f.componentWillUpdate(G,f.__s,w),B&&f.componentDidUpdate&&f.__h.push(function(){f.componentDidUpdate(k,N,A)})}else B&&!W.getDerivedStateFromProps&&f.componentWillMount&&f.componentWillMount(),B&&f.componentDidMount&&f.__h.push(f.componentDidMount);f.context=w,f.props=G,f.__P=t,f.__g&=-5,U=ne.__r,D=B?1:25;do f.__g&=-9,U&&U(e),u=f.render(f.props,f.state=f.__s,f.context);while(8&f.__g&&--D);B&&(Mo.push.apply(f.__h,f.__k),f.__k=[]),f.state=f.__s,f.getChildContext&&(i=Mn({},i,f.getChildContext())),B&&o.__c&&f.getSnapshotBeforeUpdate&&(A=f.getSnapshotBeforeUpdate(k,N)),ce=u&&u.type===pt&&u.key==null?u.props.children:u,G.__P&&(u=c,a=(t=G.__P).namespaceURI,b=l=null,o.props&&o.props.__P!=t&&(o.__k.some(function(T){T&&zo(T,T)}),o.__k=null),c=o.__k&&Sn(o,0)),c=pr(t,ce,e,o,i,a,l,h,c,b,y),G.__P&&(e.__e=null,c=u),e.__u&=-161,x&&x.some(vn),f.__h.length&&h.push(f),1&f.__g&&(f.__g&=-4)}catch(T){if(h.length=_,e.__v=null,b||l)if(T&&T.then){if(e.__u|=128|b,l){for(~(te=l.indexOf(c||void 0))||(te=l.length);(le=l[te-1])&&le.nodeType==8;)te--;for(;te<l.length;te++)if(le=l[te])if(l[te]=null,Y){if(le==oe)break}else{if(le.nodeType!=8)break;le.data.startsWith("$s")&&(oe=wo(Y=le))}}if(!Y){for(;c&&c.nodeType==8&&c.nextSibling;)c=c.nextSibling;Y=c}(u=wo(Y=e.__c.__z||(e.__c.__z=Y)))?(e.__e=Y,c=u):e.__e=c,c=c&&c.nextSibling}else l&&l.some(vn);else e.__e=o.__e;e.__k||(e.__k=o.__k||[]),e.__k.some(function(ge){ge&&(ge.__=e)}),T&&T.then||br(e),(u=o.__c)&&u.__v!=e&&((e.__c=u).__v=e),ne.__e(T,e,o)}}else c=e.__e=wa(o.__e,e,o,i,a,l,h,b,y,t);return(u=ne.diffed)&&u(e),c}function wo(t,e){if(t&&t.nodeType==8&&t.data.startsWith("$s"))for(var o=1;t=t.nextSibling;){if(t.nodeType==8){if(t.data.startsWith("$s"))o++;else if(t.data.startsWith("/$s")&&!--o)return t}e&&e.push(t)}}function br(t){t&&(t.__c&&(t.__c.__g|=4),t.__k&&t.__k.some(br))}function _r(t,e,o){for(var i=0;i<o.length;)Go(o[i++],o[i++],o[i++]);ne.__c&&ne.__c(e,t),t.some(function(a){try{t=a.__h,a.__h=[],t.some(function(l){l.call(a)})}catch(l){ne.__e(l,a.__v)}})}function wa(t,e,o,i,a,l,h,c,b,y){var u,x,_,f,k,N,A,G,B=o.props||vo,S=e.props,w=e.type;if(w=="svg"?a="http://www.w3.org/2000/svg":w=="math"?a="http://www.w3.org/1998/Math/MathML":a||(a="http://www.w3.org/1999/xhtml"),l){for(u=0;u<l.length;u++)if((k=l[u])&&(w?k.localName==w:k.nodeType==3)){t=k,l[u]=null;break}}if(!t){if(G=y.ownerDocument||document,!w)return G.createTextNode(S);t=G.createElementNS(a,w,S.is?S:y),c&&(ne.__m&&ne.__m(e,l),c=!1),l=null}if(w){if(y=w=="template"&&t.content||t,l=w=="textarea"&&S.defaultValue!=null?null:l&&hr.call(y.childNodes),!c&&l)for(B={},u=0;u<t.attributes.length;u++)B[(k=t.attributes[u]).name]=k.value;for(u in B)k=B[u],u=="dangerouslySetInnerHTML"?_=k:u=="children"||u in S||u=="value"&&"defaultValue"in S||u=="checked"&&"defaultChecked"in S||_o(t,u,null,k,a);for(u in S)k=S[u],u=="children"?f=k:u=="dangerouslySetInnerHTML"?x=k:u=="value"?N=k:u=="checked"?A=k:c&&typeof k!="function"||B[u]===k||_o(t,u,k,B[u],a);x?(c||_&&(x.__html==_.__html||x.__html==t.innerHTML)||(t.innerHTML=x.__html),e.__k=[]):(_&&(t.textContent=""),(w=="foreignObject"||a=="http://www.w3.org/1998/Math/MathML"&&ga.test(w))&&(a="http://www.w3.org/1999/xhtml"),pr(y,f,e,o,i,a,l,h,l?l[0]:o.__k&&Sn(o,0),c,b),l&&l.some(vn)),c&&w!="textarea"||(u="value",w=="progress"&&N==null?t.removeAttribute(u):N==null||N===t[u]&&(w!="progress"||N)||_o(t,u,N,B[u],a),u="checked",A!=null&&A!=t[u]&&_o(t,u,A,B[u],a))}else B===S||c&&t.data==S||(t.data=S);return t}function Go(t,e,o,i){try{typeof t=="function"?e?e.__x=t(e)||1:i&&(i=i.__c||i.__e)&&(e=i.__x)&&(i.__x=null,typeof e=="function"?e():t(null)):t.current=e}catch(a){ne.__e(a,o)}}function zo(t,e,o){var i,a,l,h;if(ne.unmount&&ne.unmount(t),!(i=t.ref)||i.current&&i.current!=t.__e||Go(i,null,e,t),i=t.__c){if(i.componentWillUnmount)try{i.componentWillUnmount()}catch(c){ne.__e(c,e)}i.__P=i.__n=null}if(i=t.__k)for(h=0;h<i.length;h++)i[h]&&zo(i[h],e,typeof t.type!="function"||o&&!t.props.__P);o||((i=t.__c)&&(i=i.__z)&&(a=wo(i,l=[]))&&(i==t.__e&&l.some(vn),vn(a),vn(i)),vn(t.__e)),t.__e=t.__c=t.__=null}function xa(t,e,o){return this.constructor(t,o)}function Io(t,e){var o,i,a,l;ne.__&&ne.__(t,e),e.nodeType==9&&(e=e.documentElement),i=(o=t&&32&t.__u)?null:e.__k,e.__k=oo(pt,{children:[t]}),a=[],l=[],Oo(e,e.__k,i||vo,vo,e.namespaceURI,i?null:e.firstChild?hr.call(e.childNodes):null,a,i?i.__e:e.firstChild,o,l),_r(a,e.__k,l),e.__k.props.children=null}function va(t){return t.children}function yr(t,e){return oo(va,{__P:e,children:t})}ne={__e:function(t,e,o,i){for(var a,l,h;e=e.__;)if((a=e.__c)&&(e=a.__v)&&!(1&a.__g)){a.__g|=4;try{if((h=(l=a.constructor)&&l.getDerivedStateFromError)&&a.setState(l.getDerivedStateFromError(t)),a.componentDidCatch&&(a.componentDidCatch(t,i||{}),h=1),h&&8&a.__g)return void(a.__g|=2)}catch(c){t=c}}throw xo=0,t}},cr=0,ma=function(t){return t!=null&&t.constructor===ro},nn.prototype.setState=function(t,e){var o=this.__s;o&&o!=this.state||(o=this.__s=Mn({},this.state)),typeof t=="function"&&(t=t(Mn({},o),this.props)),t&&(Mn(o,t),this.__v&&(e&&this.__k.push(e),lr(this)))},nn.prototype.forceUpdate=function(t){this.__v&&(this.__g|=4,t&&this.__h.push(t),lr(this))},nn.prototype.render=pt,tn=[],xo=0,dr=function(t,e){return t.__v.__b-e.__v.__b},yo=Symbol(),fr=/(PointerCapture)$|Capture$/i,Fo=0,Ao={},pa=0;var Rr,En,wr,Ma=Object.is,Uo=0,Tr=[],So=[],qe=ne,xr=qe.__r,vr=qe.diffed,Mr=qe.__c,Sr=qe.unmount;function Cr(t){var e=Rr++;qe.__h&&qe.__h(En,e,Uo||t),Uo=0;var o=En.__H||(En.__H={__:[],__h:[]});return o.__[e]||(o.__[e]={})}function Gn(t,e){var o=Cr(3);!qe.__s&&Pr(o.__H,e)&&(o.__P=!0,o.__=t,o.u=e,En.__H.__h.push(o))}function Tt(t){return Uo=5,Lr(function(){return{current:t}},[])}function Lr(t,e){var o=Cr(7);return Pr(o.__H,e)&&(o.__=t(),o.__H=e),o.__}function Br(t){for(var e,o=[],i=function(){try{ao(e)}catch(a){t?qe.__e(a,{__:(e=e.__P)&&e.__v}):(e.__c=function(){throw a},o.push(e))}};e=So.shift();)i();So=o}function Sa(){var t;do for(Br(1);t=Tr.shift();){var e=t.__H;if(t.__P&&e)try{e.__h.some(ao),e.__h.some(Wo),e.__h=[]}catch(o){e.__h=[],qe.__e(o,t.__v)}}while(So.length)}qe.__k=Br,qe.__r=function(t){xr&&xr(t);var e=t.__c,o=e.__H;o&&(En==e?e.__h=[]:(o.__h.some(ao),o.__h.some(Wo)),o.__h=[],o.__.some(function(i){i.__N&&(i.__=i.__N),i.u=i.__N=void 0})),En=e,Rr=0},qe.diffed=function(t){vr&&vr(t);var e=t.__c;e&&e.__H&&(e.__H.__h.length&&kr(Tr.push(e)),e.__H.__.some(function(o){o.u&&(o.__H=o.u)})),En=null},qe.__c=function(t,e){e.some(function(o){try{o.__h.some(ao),o.__h=o.__h.filter(function(i){return!i.__||Wo(i)})}catch(i){o.__h=[function(){throw i}]}}),Mr&&Mr(t,e)},qe.unmount=function(t){Sr&&Sr(t);var e,o,i=t.__c;i&&i.__H&&(i.__H.__.some(function(a){try{if(a.__P&&a.__c){if(o===void 0){for(o=t.__;o&&(!o.__c||!o.__c.__P);)o=o.__;o=o&&o.__c}a.__P=o,kr(So.push(a))}else ao(a)}catch(l){e=l}}),i.__H=void 0,e&&qe.__e(e,i.__v))};var Er=typeof requestAnimationFrame=="function";function Ea(t){var e=function(){clearTimeout(o),Er&&cancelAnimationFrame(i),setTimeout(t)},o=setTimeout(e,35),i=Er&&requestAnimationFrame(e)}function kr(t){t!=1&&wr==qe.requestAnimationFrame||((wr=qe.requestAnimationFrame)||Ea)(Sa)}function ao(t){var e=t.__c;typeof e=="function"&&(t.__c=void 0,e())}function Wo(t){t.__c=t.__()}function Pr(t,e){return!t||t.length!=e.length||e.some(function(o,i){return!Ma(o,t[i])})}var Ar=Object.assign;var Ba=/^(-|f[lo].*[^se]$|g.{5,}[^ps]$|z|o[pr]|(W.{5})?[lL]i.*(t|mp)$|an|(bo|s).{4}Im|sca|m.{6}[ds]|ta|c.*[st]$|wido|ini|asp|fill|st)/;function Dr(t,e){var o=yr(t,e);return o.containerInfo=e,o}var Pa=Symbol.for("react.element"),Aa=/^(?:accent|alignment|arabic|baseline|cap|clip(?!PathU)|color|dominant|fill|flood|font|glyph(?!R)|horiz|image(?!S)|letter|lighting|marker(?!H|W|U)|overline|paint|pointer|shape|stop|strikethrough|stroke|text(?!L)|transform|underline|unicode|units|v|vector|vert|word|writing|x(?!C))[A-Z]/,Fa=/[A-Z0-9]/g,Na=typeof document<"u";var Da=function(t){return/fil|che|rad/.test(t)};nn.prototype.isReactComponent=!0,["componentWillMount","componentWillReceiveProps","componentWillUpdate"].forEach(function(t){Object.defineProperty(nn.prototype,t,{configurable:!0,get:function(){return this["UNSAFE_"+t]},set:function(e){Object.defineProperty(this,t,{configurable:!0,writable:!0,value:e})}})});var Fr=ne.event;ne.event=function(t){return Fr&&(t=Fr(t)),t.persist=function(){},t.isPropagationStopped=function(){return this.cancelBubble},t.isDefaultPrevented=function(){return this.defaultPrevented},t.nativeEvent=t};var Oa={configurable:!0,get:function(){return this.class}},Nr=ne.vnode;ne.vnode=function(t){if(typeof t.type=="string")(function(i){var a=i.props,l=i.type,h={},c=l.indexOf("-")==-1;for(var b in a){var y=a[b];if(!(b=="value"&&"defaultValue"in a&&y==null||Na&&b=="children"&&l=="noscript"||b=="class"||b=="className")){if(b=="style"&&y&&y.constructor==Object){var u=void 0;for(var x in y)typeof y[x]!="number"||Ba.test(x)||(u||(u=y=Ar({},y)),y[x]+="px")}else if(b=="defaultValue"&&"value"in a&&a.value==null)b="value";else if(b=="download"&&y===!0)y="";else if(b=="translate"&&y==="no")y=!1;else if(b[0]=="o"&&b[1]=="n"){var _=b.toLowerCase();_=="ondoubleclick"?b="ondblclick":_!="onchange"||l!="input"&&l!="textarea"||Da(a.type)?_=="onfocus"?b="onfocusin":_=="onblur"&&(b="onfocusout"):_=b="oninput",_=="oninput"&&h[b=_]&&(b="oninputCapture")}else c&&b!="children"&&Aa.test(b)?b=b.replace(Fa,"-$&").toLowerCase():y===null&&(y=void 0);h[b]=y}}l=="select"&&(function(f,k){var N=k.defaultValue!=null?k.defaultValue:k.multiple&&Array.isArray(k.value)?k.value:null;N!=null&&(k.value=Do(f.children).forEach(function(A){A.props.selected=k.multiple?N.indexOf(A.props.value)!=-1:N==A.props.value}))})(a,h),a.class&&!a.className?(h.class=a.class,Object.defineProperty(h,"className",Oa)):a.className&&(h.class=h.className=a.className),i.props=h})(t);else if(typeof t.type=="function"&&("ref"in t.props&&"prototype"in t.type&&t.type.prototype.render&&(t.ref=t.props.ref,delete t.props.ref),t.type.defaultProps)){var e=Ar({},t.props);for(var o in t.type.defaultProps)e[o]===void 0&&(e[o]=t.type.defaultProps[o]);t.props=e}t.ref&&!("ref"in t.props)&&Object.defineProperty(t.props,"ref",{value:t.ref,configurable:!0,writable:!0}),t.$$typeof=Pa,Nr&&Nr(t)};var Ga=["TopLeft","TopRight","BottomRight","BottomLeft"];function Or(t,e,o){let i=t.borderRadius;if(i&&!i.includes("%")&&!i.includes(" ")&&!i.includes("/"))return Math.min(parseFloat(i)||0,e/2,o/2);let a=t.borderTopLeftRadius;return!a.includes("%")&&!a.includes(" ")&&a===t.borderTopRightRadius&&a===t.borderBottomRightRadius&&a===t.borderBottomLeftRadius?Math.min(parseFloat(a)||0,e/2,o/2):Ga.map(l=>{let[h="0",c=h]=t[`border${l}Radius`].split(" ");return{x:Math.max(0,kn(h,e)),y:Math.max(0,kn(c,o))}})}var Vr=t=>typeof t=="number"?t>0:t.some(e=>e.x>0&&e.y>0),za=(t,e)=>typeof t=="number"?Math.max(0,t-e):t.map(o=>({x:Math.max(0,o.x-e),y:Math.max(0,o.y-e)})),io=t=>!!t&&t!=="transparent"&&!/rgba\(.*,\s*0\)$/.test(t)&&!/\/\s*0\)$/.test(t);function Vt(t,e){let o=[],i=0,a=0;for(let l=0;l<t.length;l++){let h=t[l];h==="("?i++:h===")"?i--:h===e&&i===0&&(o.push(t.slice(a,l)),a=l+1)}return o.push(t.slice(a)),o.map(l=>l.trim()).filter(Boolean)}var kn=(t,e)=>t.endsWith("%")?e*parseFloat(t)/100:parseFloat(t)||0;function zn(t,e){if(!t)return e/2;let o=/^calc\(([-\d.]+)% ([+-]) ([\d.]+)px\)$/.exec(t);return o?e*Number(o[1])/100+(o[2]==="-"?-1:1)*Number(o[3]):/^-?[\d.]/.test(t)?kn(t,e):t==="left"||t==="top"?0:t==="right"||t==="bottom"?e:e/2}function Vo(t,e,o){let[i,a,l,h]=Vt(t," ");return h?[i==="right"?e-zn(a,e):zn(a,e),l==="bottom"?o-zn(h,o):zn(h,o)]:((i==="top"||i==="bottom"||a==="left"||a==="right")&&([i,a]=[a,i]),[zn(i,e),zn(a,o)])}var Gr=new WeakMap;function Un(t,e=""){let o=Gr.get(t);if(o&&o.key===e)return o.ok;let i=!1;try{let a=document.createElement("canvas");a.width=a.height=1;let l=a.getContext("2d",{willReadFrequently:!0});l&&(l.drawImage(t,0,0,1,1),l.getImageData(0,0,1,1),i=!0)}catch{}return Gr.set(t,{key:e,ok:i}),i}var Ho=new WeakMap;function qo(t,e){if(t.complete)return t.naturalWidth>0;if(!e)return!1;let o=Ho.get(t);if(!o){let i=o=new Set;Ho.set(t,i),t.addEventListener("load",()=>{Ho.delete(t),i.forEach(a=>a())},{once:!0})}return o.add(e),!1}var Ia=t=>{try{let e=new URL(t,location.href);return e.protocol==="data:"||e.protocol==="blob:"||e.origin===location.origin}catch{return!1}},Eo=new Map;function qr(t){let e=Eo.get(t);return e||(Eo.size>200&&Eo.clear(),e=new Image,Ia(t)||(e.crossOrigin="anonymous"),e.decoding="async",e.src=t,Eo.set(t,e)),e}function zr(t,e,o,i,a,l,h){let c=h.objectFit,b=a.w,y=a.h;if(c!=="fill"){let f=Math.min(a.w/o,a.h/i),k=c==="cover"?Math.max(a.w/o,a.h/i):c==="none"?1:c==="scale-down"?Math.min(1,f):f;b=o*k,y=i*k}let[u,x]=Vo(h.objectPosition,a.w-b,a.h-y),_=Vr(l)||b>a.w+.5||y>a.h+.5;_&&(t.save(),t.beginPath(),t.roundRect(a.x,a.y,a.w,a.h,l),t.clip()),t.drawImage(e,a.x+u,a.y+x,b,y),_&&t.restore()}var Ir=new WeakMap,Ur=!1;function Ua(t,e,o,i,a,l){if(Ur)return;let h=`${o}|${l}|${Math.round(i.w)}x${Math.round(i.h)}`,c=Ir.get(e);if(!c||c.key!==h){let b=e.cloneNode(!0),y=[e,...e.querySelectorAll("*")],u=[b,...b.querySelectorAll("*")];y.forEach((_,f)=>{let k=getComputedStyle(_),N=u[f];N.removeAttribute("class"),N.style.fill=k.fill,N.style.stroke=k.stroke,N.style.animation="none"}),b.setAttribute("xmlns","http://www.w3.org/2000/svg"),b.setAttribute("width",String(i.w)),b.setAttribute("height",String(i.h)),b.style.color=o;let x=new Image;x.src=`data:image/svg+xml;charset=utf-8,${encodeURIComponent(new XMLSerializer().serializeToString(b))}`,c={key:h,image:x},Ir.set(e,c)}qo(c.image,a)&&(Un(c.image)?t.drawImage(c.image,i.x,i.y,i.w,i.h):Ur=!0)}function Wr(t,e){let o=[];for(let i of t){let a=Vt(i," "),l=[];for(;a.length&&/^-?[\d.]+(%|px)$/.test(a[a.length-1]);)l.unshift(a.pop());if(!a.length)continue;let h=a.join(" ").replace(/currentcolor/gi,e);l.length||o.push({color:h,at:null,px:!1});for(let c of l)o.push({color:h,at:parseFloat(c),px:c.endsWith("px")})}return o.length>1?o:null}function Yr(t,e){let o=/^url\((['"]?)(.*)\1\)$/.exec(t);if(o)return{kind:"url",src:o[2]};let i=/^(repeating-)?(linear|radial)-gradient\(([\s\S]*)\)$/.exec(t);if(!i)return null;let a=!!i[1],l=Vt(i[3],","),h=l[0]??"",c=h.replace(/\bin\s+[\w-]+(\s+\w+\s+hue)?/i,"").trim(),b=c===""&&h!=="";if(i[2]==="linear"){let k=Math.PI,N="",A=b;if(/^to\s/.test(c)){let B=/top/.test(c)?"t":/bottom/.test(c)?"b":"",S=/left/.test(c)?"l":/right/.test(c)?"r":"";B&&S?N=B+S:k={t:0,r:Math.PI/2,b:Math.PI,l:Math.PI*1.5}[B||S]??Math.PI,A=!0}else if(/^-?[\d.]+(deg|grad|rad|turn)$/.test(c)){let B=parseFloat(c);k=c.endsWith("turn")?B*Math.PI*2:c.endsWith("grad")?B*Math.PI/200:c.endsWith("rad")?B:B*Math.PI/180,A=!0}let G=Wr(A?l.slice(1):l,e);return G&&{kind:"linear",repeating:a,stops:G,angle:k,corner:N}}let y=b||/^(circle|ellipse|closest-|farthest-|at\s|-?[\d.]+(px|%))/.test(c),[u="",x="center"]=y?c.split(/\s*\bat\s+/):[],_=u.match(/-?[\d.]+(px|%)/g)??[],f=Wr(y?l.slice(1):l,e);return f&&{kind:"radial",repeating:a,stops:f,circle:/circle/.test(u)||_.length===1,extent:/(closest|farthest)-(side|corner)/.exec(u)?.[0]??"farthest-corner",size:_,at:x}}var ko=new Map;function Wa(t){let e=t.backgroundImage,o=/currentcolor/i.test(e)?`${e}|${t.color}`:e,i=ko.get(o);return i||(ko.size>300&&ko.clear(),i=Vt(e,",").map(a=>Yr(a,t.color)),ko.set(o,i)),i}function Hr(t){let e=/^rgba?\(\s*([\d.]+)\s*,\s*([\d.]+)\s*,\s*([\d.]+)/.exec(t);if(e)return`rgba(${e[1]}, ${e[2]}, ${e[3]}, 0)`;let o=/^([a-z-]+\([^/)]+?)\s*(\/[^)]*)?\)$/.exec(t);return o?`${o[1]} / 0)`:t}function $r(t,e,o,i=1){let a=t.map(u=>u.at===null?null:u.px?u.at/Math.max(e,1e-6):u.at/100);a[0]===null&&(a[0]=0),a[a.length-1]===null&&(a[a.length-1]=1);for(let u=1;u<a.length;u++){if(a[u]===null){let x=u;for(;a[x]===null;)x++;let _=a[u-1],f=Math.max(a[x],_);for(let k=u;k<x;k++)a[k]=_+(f-_)*(k-u+1)/(x-u+1)}a[u]=Math.max(a[u],a[u-1])}let l=[];t.forEach((u,x)=>{let _=a[x],f=t[x-1],k=t[x+1],N=!io(u.color),A=N&&!!f&&io(f.color),G=N&&!!k&&io(k.color);A&&l.push([_,Hr(f.color)]),G&&l.push([_,Hr(k.color)]),!A&&!G&&l.push([_,u.color])});let h=l[0][0],c=l[l.length-1][0],b=c-h;if(o&&b>1e-4){let u=Math.floor(-h/b),x=Math.ceil((i-h)/b)-u;if(x>200)return null;let _=l;l=[];for(let f=u;f<u+x;f++)for(let[k,N]of _)l.push([k+f*b,N]);h+=u*b,c=h+x*b}let y=Math.max(c-h,.02/Math.max(e,1e-6));return{from:h,to:h+y,stops:l.map(([u,x])=>[Math.min(1,Math.max(0,(u-h)/y)),x])}}function jr(t,e,o,i){if(e.kind==="linear"){let k=e.angle;if(e.corner){let D=Math.atan2(i,o);k={tr:D,br:Math.PI-D,bl:Math.PI+D,tl:-D}[e.corner]??D}let N=Math.sin(k),A=Math.cos(k),G=Math.abs(o*N)+Math.abs(i*A),B=$r(e.stops,G,e.repeating);if(!B)return;let S=D=>o/2+N*G*(D-.5),w=D=>i/2-A*G*(D-.5),U=t.createLinearGradient(S(B.from),w(B.from),S(B.to),w(B.to));for(let[D,ce]of B.stops)U.addColorStop(D,ce);t.fillStyle=U,t.fillRect(0,0,o,i);return}let[a,l]=Vo(e.at,o,i),h=[Math.abs(a),Math.abs(o-a)],c=[Math.abs(l),Math.abs(i-l)],b=e.extent.startsWith("closest")?Math.min:Math.max,y=b(...h),u=b(...c);if(e.size.length?(y=kn(e.size[0],o),u=e.size[1]?kn(e.size[1],i):y):e.circle?y=u=e.extent.endsWith("corner")?Math.hypot(y,u):b(y,u):e.extent.endsWith("corner")&&(y*=Math.SQRT2,u*=Math.SQRT2),y<.01||u<.01)return;let x=$r(e.stops,y,e.repeating,Math.hypot(Math.max(...h)/y,Math.max(...c)/u));if(!x)return;let _=Math.max(0,y*x.from),f=t.createRadialGradient(0,0,_,0,0,Math.max(y*x.to,_+.001));for(let[k,N]of x.stops)f.addColorStop(k,N);t.save(),t.translate(a,l),t.scale(1,u/y),t.fillStyle=f,t.fillRect(-a,-l*y/u,o,i*y/u),t.restore()}function Ha(t,e,o,i,a){let l=Wa(e),h=Vt(e.backgroundSize,","),c=Vt(e.backgroundPosition,","),b=Vt(e.backgroundRepeat,",");for(let y=l.length-1;y>=0;y--){let u=l[y];if(!u)continue;let x=null,_=o.w,f=o.h;if(u.kind==="url"){if(x=qr(u.src),!qo(x,a)||!Un(x))continue;_=x.naturalWidth,f=x.naturalHeight}let k=h[y%h.length]??"auto";if(k==="cover"||k==="contain"){let W=(k==="cover"?Math.max:Math.min)(o.w/_,o.h/f);_*=W,f*=W}else{let[W="auto",T="auto"]=Vt(k," "),ge=_/f;W!=="auto"&&(_=kn(W,o.w)),T!=="auto"&&(f=kn(T,o.h)),x&&W!=="auto"&&T==="auto"&&(f=_/ge),x&&W==="auto"&&T!=="auto"&&(_=f*ge)}if(!(_>=.5&&f>=.5))continue;let[N,A]=Vo(c[y%c.length]??"0% 0%",o.w-_,o.h-f),G=b[y%b.length]??"repeat",[B,S=B]=G.split(" "),w=G!=="repeat-y"&&B!=="no-repeat",U=G!=="repeat-x"&&S!=="no-repeat",D=o.x+N,ce=o.y+A,Y=w?Math.floor((i.x-D)/_):0,oe=w?Math.floor((i.x+i.w-D-.01)/_):0,te=U?Math.floor((i.y-ce)/f):0,le=U?Math.floor((i.y+i.h-ce-.01)/f):0;if(!((oe-Y+1)*(le-te+1)>400))try{for(let W=te;W<=le;W++)for(let T=Y;T<=oe;T++)t.save(),t.translate(D+T*_,ce+W*f),x?t.drawImage(x,0,0,_,f):jr(t,u,_,f),t.restore()}catch{t.restore()}}}function $a(t,e,o,i,a,l,h,c){let b=e.textContent??"",y=b.replace(/\s+/g," ").trim();if(!y)return;c.selectNodeContents(e);let u=[...c.getClientRects()].filter(S=>S.width>.5);if(!u.some(h))return;let x=o.textTransform;x==="uppercase"?y=y.toLocaleUpperCase(l):x==="lowercase"?y=y.toLocaleLowerCase(l):x==="capitalize"&&(y=y.replace(/(^|\s)(\S)/g,(S,w,U)=>w+U.toUpperCase()));let _=o.direction==="rtl";t.font=`${o.fontStyle} ${o.fontWeight} ${o.fontSize} ${o.fontFamily}`,"letterSpacing"in t&&(t.letterSpacing=o.letterSpacing==="normal"?"0px":o.letterSpacing),t.direction=_?"rtl":"ltr",t.textAlign="left",t.fillStyle=o.color,t.textBaseline="alphabetic";let f=t.measureText("Hgİş"),k=f.fontBoundingBoxAscent,N=f.fontBoundingBoxDescent,A=t.measureText(" ").width,G=y.split(" "),B=0;u.forEach((S,w)=>{let U="";if(w===u.length-1)U=G.slice(B).join(" ");else for(;B<G.length;){let Y=U?`${U} ${G[B]}`:G[B];if(U&&t.measureText(Y).width>S.width+1)break;U=Y,B++}if(!U||!h(S))return;let D=w===0&&!_&&/^\s/.test(b)&&S.width-t.measureText(U).width>A*.5?A:0,ce=S.top-a+(S.height-(k+N))/2+k;t.fillText(U,S.left-i+D,ce)})}var Dt;function Xa(t,e,o,i){let a=t.getTransform(),l=a.a,h=a.d,c=Math.max(0,Math.floor(e.x*l+a.e)),b=Math.max(0,Math.floor(e.y*h+a.f)),y=Math.min(t.canvas.width,Math.ceil((e.x+e.w)*l+a.e))-c,u=Math.min(t.canvas.height,Math.ceil((e.y+e.h)*h+a.f))-b;if(y<1||u<1)return;let x=Math.ceil(i*l*3);Dt??(Dt=document.createElement("canvas")),Dt.width=y+2*x,Dt.height=u+2*x;let _=Dt.getContext("2d");_&&(_.imageSmoothingEnabled=!1,_.drawImage(t.canvas,c,b,y,u,x,x,y,u),_.drawImage(Dt,x,x,1,u,0,x,x,u),_.drawImage(Dt,x+y-1,x,1,u,x+y,x,x,u),_.drawImage(Dt,0,x,y+2*x,1,0,0,y+2*x,x),_.drawImage(Dt,0,x+u-1,y+2*x,1,0,x+u,y+2*x,x),t.save(),t.beginPath(),t.roundRect(e.x,e.y,e.w,e.h,o),t.clip(),t.setTransform(1,0,0,1,0,0),t.globalAlpha=1,t.clearRect(c,b,y,u),t.filter=`blur(${i*l}px)`,t.drawImage(Dt,c-x,b-x),t.restore())}function Va(t,e){let o=t.maskImage||t.webkitMaskImage;if(!o||o==="none"||!o.includes("gradient(")||Vt(o,",").length!==1)return null;let i=t.maskSize||"auto",a=t.maskPosition||"0% 0%";if(i!=="auto"&&i!=="auto auto"||!/^(0%|0px) (0%|0px)$/.test(a))return null;let h=/gradient\(\s*(to\s+(left|right)\s*,|(90|270|-90)deg)/.test(o)?e.w:e.h,c=o.replace(/calc\(\s*(-?[\d.]+)%\s*([+-])\s*([\d.]+)px\s*\)/g,(y,u,x,_)=>`${h*Number(u)/100+(x==="-"?-1:1)*Number(_)}px`);if(c.includes("calc("))return null;let b=Yr(c,t.color);return b&&b.kind!=="url"?b:null}var $o=[],so=0;function qa(t,e,o,i){let a=t.getTransform(),l=Math.max(0,Math.floor(e.x*a.a+a.e)),h=Math.max(0,Math.floor(e.y*a.d+a.f)),c=Math.min(t.canvas.width,Math.ceil((e.x+e.w)*a.a+a.e))-l,b=Math.min(t.canvas.height,Math.ceil((e.y+e.h)*a.d+a.f))-h;if(c<1||b<1)return;let y=$o[so]??($o[so]=[document.createElement("canvas"),document.createElement("canvas")]),u=y.map(f=>(f.width=c,f.height=b,f.getContext("2d"))),[x,_]=u;if(!x||!_)return void i();x.drawImage(t.canvas,l,h,c,b,0,0,c,b),t.save(),t.beginPath(),t.rect(e.x,e.y,e.w,e.h),t.clip(),so++;try{i()}finally{so--,t.restore()}_.drawImage(t.canvas,l,h,c,b,0,0,c,b);try{for(let[f,k]of[[x,"destination-out"],[_,"destination-in"]])f.globalCompositeOperation=k,f.setTransform(a.a,0,0,a.d,a.e-l+e.x*a.a,a.f-h+e.y*a.d),jr(f,o,e.w,e.h),f.setTransform(1,0,0,1,0,0),f.globalCompositeOperation="source-over"}catch{return}t.save(),t.setTransform(1,0,0,1,0,0),t.globalAlpha=1,t.filter="none",t.clearRect(l,h,c,b),t.drawImage(y[0],l,h),t.globalCompositeOperation="lighter",t.drawImage(y[1],l,h),t.restore()}function Ya(t,e){let o=t.position!=="static",i=(o||e)&&t.zIndex!=="auto"&&parseInt(t.zIndex,10)||0;return i?[i<0?0:3,i]:[o||t.opacity!=="1"||t.transform!=="none"||t.filter!=="none"||t.isolation==="isolate"||(t.backdropFilter||"none")!=="none"?2:1,0]}function ja(t,e){if(!t||t==="none")return null;let o=/^path\((?:[a-z-]+\s*,\s*)?["'](.*)["']\)$/s.exec(t);if(o){let N=new Path2D;return N.addPath(new Path2D(o[1]),new DOMMatrix().translate(e.x,e.y)),N}let i=/^inset\((.*)\)$/s.exec(t);if(!i)return null;let[a,l=""]=i[1].split(/\s+round\s+/),h=(N,A)=>N.endsWith("%")?parseFloat(N)/100*A:parseFloat(N)||0,c=a.trim().split(/\s+/),b=h(c[0],e.h),y=h(c[1]??c[0],e.w),u=h(c[2]??c[0],e.h),x=h(c[3]??c[1]??c[0],e.w),_=Math.max(0,e.w-x-y),f=Math.max(0,e.h-b-u),k=new Path2D;return k.roundRect(e.x+x,e.y+b,_,f,Math.min(l?h(l.trim().split(/\s+/)[0],Math.min(_,f)):0,_/2,f/2)),k}var Ka=["Top","Right","Bottom","Left"],In=(t,e)=>[2*t[0]-e[0],2*t[1]-e[1]],Xr=t=>t.width<=0||t.height<=0||t.width<=1&&t.height<=1,Xo;function Ja(t){if(Xo?.of===t)return Xo.is;let e;try{e=Intl.getCanonicalLocales(t)[0]}catch{}return Xo={of:t,is:e},e}function Yo(t,e,o){let{origin:i,region:a,pinnedIn:l,skip:h,onStale:c,cacheKey:b=document.documentElement.className,found:y}=o,u=i.left,x=i.top,_=[],f=S=>!a||S.right>a.left&&S.left<a.right&&S.bottom>a.top&&S.top<a.bottom,k=Ja(document.documentElement.lang),N=document.createRange(),A=(S,w,U=!1,D=getComputedStyle(S),ce)=>{if(h?.(S))return;let Y=D.display;if(Y==="none"||D.visibility==="hidden")return;let oe=w*Number(D.opacity);if(oe<.01)return;let te=U||S===e?"":D.position;if(te==="fixed"||te==="sticky"){_.push({element:S,opacity:w}),y?.pinned.push(S);return}let le=()=>{let j=/flex|grid/.test(Y),Q=[];if(D.contentVisibility==="hidden")return;let J=S instanceof HTMLDetailsElement&&!S.open?S.querySelector(":scope > summary"):void 0;for(let I of S.childNodes){if(J!==void 0&&I!==J)continue;if(!(I instanceof Element)){Q.push({node:I,childStyle:null,layer:1,z:0});continue}let re=getComputedStyle(I),de,je=re.position;if(je!=="fixed"&&je!=="sticky"&&re.display!=="contents"&&(de=I.getBoundingClientRect(),Xr(de)||!f(de)))continue;let[Ge,nt]=Ya(re,j);Q.push({node:I,childStyle:re,layer:Ge,z:nt,rect:de})}Q.sort((I,re)=>I.layer-re.layer||I.z-re.z);for(let{node:I,childStyle:re,rect:de}of Q)re?A(I,oe,!1,re,de):I.nodeType===Node.TEXT_NODE&&(t.globalAlpha=oe,$a(t,I,D,u,x,k,f,N))};if(Y==="contents"){le();return}let W=ce??S.getBoundingClientRect();if(Xr(W)||!f(W))return;if(y){if(U)y.touched=!0;else if(!y.loose){let j=S.style;y.loose=D.animationName!=="none"||D.backgroundImage!=="none"&&D.backgroundAttachment.includes("fixed")||!!j&&!!(j.transform||j.translate||j.rotate||j.scale)}}let T={x:W.left-u,y:W.top-x,w:W.width,h:W.height},ge=ja(D.clipPath,T);ge&&(t.save(),t.clip(ge));try{let j=Va(D,T);j?qa(t,T,j,()=>B(S,D,W,T,oe,le,Y==="inline")):B(S,D,W,T,oe,le,Y==="inline")}finally{ge&&t.restore()}},G=(S,w,U)=>{let D=S.backgroundClip!=="text",ce=D?S.backgroundColor:"";if(D&&io(ce)&&(t.beginPath(),t.roundRect(w.x,w.y,w.w,w.h,U()),t.fillStyle=ce,t.fill()),D&&S.backgroundImage!=="none"){let Y={...w};a&&(Y.x=Math.max(w.x,a.left-u),Y.y=Math.max(w.y,a.top-x),Y.w=Math.min(w.x+w.w,a.right-u)-Y.x,Y.h=Math.min(w.y+w.h,a.bottom-x)-Y.y);let oe=S.backgroundAttachment.includes("fixed")?{x:-u,y:-x,w:innerWidth,h:innerHeight}:w;t.save(),t.beginPath(),t.roundRect(w.x,w.y,w.w,w.h,U()),t.clip(),Ha(t,S,oe,Y,c),t.restore()}if(S.borderWidth!=="0px"){let Y=Ka.map(Q=>({width:parseFloat(S[`border${Q}Width`])||0,line:S[`border${Q}Style`],color:S[`border${Q}Color`]})),[oe,te,le,W]=Y.map(Q=>Q.width),T=Y.every(Q=>Q.width===oe&&Q.line===Y[0].line&&Q.color===Y[0].color),ge=[[w.x,w.y],[w.x+w.w,w.y],[w.x+w.w,w.y+w.h],[w.x,w.y+w.h]],j=[[w.x+W,w.y+oe],[w.x+w.w-te,w.y+oe],[w.x+w.w-te,w.y+w.h-le],[w.x+W,w.y+w.h-le]];Y.forEach(({width:Q,line:J,color:I},re)=>{if(!(!(Q>0)||J==="none"||!io(I)||T&&re>0)){if(t.save(),t.beginPath(),T)t.roundRect(w.x+Q/2,w.y+Q/2,w.w-Q,w.h-Q,za(U(),Q/2));else{let[de,je,Ge,nt]=[ge[re],ge[(re+1)%4],j[(re+1)%4],j[re]];Vr(U())&&(t.roundRect(w.x,w.y,w.w,w.h,U()),t.clip(),t.beginPath());for(let[wt,an]of[In(de,nt),In(je,Ge),In(Ge,je),In(nt,de)])t.lineTo(wt,an);t.clip(),t.beginPath();let He=[(de[0]+nt[0])/2,(de[1]+nt[1])/2],Yt=[(je[0]+Ge[0])/2,(je[1]+Ge[1])/2];t.moveTo(...In(He,Yt)),t.lineTo(...In(Yt,He))}t.lineWidth=Q,t.strokeStyle=I,t.setLineDash(J==="dashed"?[4,3]:[]),t.stroke(),t.restore()}})}},B=(S,w,U,D,ce,Y,oe)=>{let te,le=()=>te??(te=Or(w,U.width,U.height)),W=/blur\(([\d.]+)px\)/.exec(w.backdropFilter);W&&Xa(t,D,le(),Number(W[1])),t.globalAlpha=ce;let T=oe?S.getClientRects():void 0;if(T&&T.length>1){let j=(w.boxDecorationBreak||w.getPropertyValue("-webkit-box-decoration-break"))==="clone",Q=w.direction==="rtl",J=0;for(let re of T)J+=re.width;let I=0;for(let re of T){let de={x:re.left-u,y:re.top-x,w:re.width,h:re.height};t.save(),t.beginPath(),t.rect(de.x,de.y,de.w,de.h),t.clip(),j||(de.x-=Q?J-I-re.width:I,de.w=J),I+=re.width;let je;G(w,de,()=>je??(je=Or(w,de.w,de.h))),t.restore()}}else G(w,D,le);if(S instanceof SVGSVGElement){Ua(t,S,w.color,D,c,b);return}if(S instanceof HTMLCanvasElement){S.width&&S.height&&Un(S)&&t.drawImage(S,D.x,D.y,D.w,D.h);return}if(S instanceof HTMLImageElement){let j=S.currentSrc||S.src;if(!j)return;let Q=S.complete&&S.naturalWidth&&Un(S,j)?S:qr(j);qo(Q,c)&&Un(Q,j)&&zr(t,Q,Q.naturalWidth,Q.naturalHeight,D,le(),w);return}if(S instanceof HTMLVideoElement){S.readyState>=2&&S.videoWidth&&Un(S,S.currentSrc)&&zr(t,S,S.videoWidth,S.videoHeight,D,le(),w);return}let ge=S!==e&&w.overflow!=="visible"&&S!==document.body&&S!==document.documentElement;ge&&(t.save(),t.beginPath(),t.roundRect(D.x,D.y,D.w,D.h,le()),t.clip()),Y(),ge&&t.restore()};A(e,1);for(let S=0;S<_.length;S++){if(l){let w=_[S].element.getBoundingClientRect();if(!(w.right>l.left&&w.left<l.right&&w.bottom>l.top&&w.top<l.bottom))continue}A(_[S].element,_[S].opacity,!0)}t.globalAlpha=1}function Kr(t,e,o,i,a){Yo(t,e,{...a,origin:o,region:{left:o.left-i,top:o.top-i,right:o.left+o.width+i,bottom:o.top+o.height+i}})}function yt(t,e,{omega:o,zeta:i},a){let l=t.x-e;if(i>.9995){let b=t.v+o*l,y=Math.exp(-o*a);t.x=e+(l+b*a)*y,t.v=(t.v-o*b*a)*y}else{let b=o*Math.sqrt(1-i*i),y=(t.v+i*o*l)/b,u=Math.exp(-i*o*a),x=Math.cos(b*a),_=Math.sin(b*a),f=(l*x+y*_)*u;t.x=e+f,t.v=u*b*(y*x-l*_)-i*o*f}let h=Math.max(1,Math.abs(e)),c=Math.abs(t.x-e)<5e-4*h&&Math.abs(t.v)<.005*h;return c&&(t.x=e,t.v=0),!c}var lo={amount:3.55,stack:3,select:.45,selectReach:1.6,selectSpread:1.2,selectLeave:.5,reach:1.65,spread:3,hold:.2,riseSpeed:60,fadeSpeed:5.5,spreadSpeed:5,cover:.9,coverUntil:.1,coverFadeSpeed:10,halo:.35},ue={line:1,band:.7,depth:.58,fall:1,soft:1,gain:1.8,dim:.65,under:.08,underFull:.24,reach:.55,reachMin:24,reachMax:96,near:.25,mid:.35,far:.4,bounce:.6,tint:1,fade:600},Ko={...lo,reach:.7,spread:.7,riseSpeed:24,coverUntil:.5},Za={hold:.05,riseSpeed:90,fadeSpeed:11,spreadSpeed:10},Jr={...lo,stack:3.5,hold:.5},Bs={...Ko,stack:Jr.stack,hold:Jr.hold},tt={on:!0,strength:.3,strengthDark:.16,press:1,size:.9,sizeMin:36,sizeMax:180,rise:.24,riseBounce:.2,fade:.42},Lt={press:{omega:16,zeta:.6},hoverX:{omega:17,zeta:.42},hoverY:{omega:12,zeta:.34},dropletOut:{omega:5,zeta:.72},dropletIn:{omega:13,zeta:.7},budBody:{omega:9,zeta:.6},budOut:{omega:10.8,zeta:.75},budIn:{omega:31.46,zeta:1},slide:{omega:14,zeta:.75},drag:{omega:40,zeta:.999}},_e={on:!0,smallUntil:72,smallReach:4,smallReachPerPx:.15,reach:3,reachPerPx:.04,reachMax:10,resistance:.55,follow:.18,followPerPx:5e-4,release:.5,releaseBounce:.42,stretch:.5,stretchPerSpeed:7e-5,stretchPerDrift:5e-5,smallStretchMax:.2,stretchMax:.12,driftIn:12,driftOut:10},Ot={on:!0,reach:1.2,reachMin:2,reachMax:6,light:.07,lightFade:1};function Jo(t){return Ot.on?Math.min(Math.max(Ot.reach*t,Ot.reachMin),Math.max(Ot.reachMin,Ot.reachMax)):0}var Bt={wait:.117,lead:.05,stagger:.02,from:.5,seed:.35,grown:.55,grownStep:.05,overshoot:.06,softness:.26},jo=new WeakSet;var ea=`[data-glass-tempo=quick]{--glass-swap-time:.25s;--glass-swap-ease:cubic-bezier(0.23,1,0.32,1);--glass-letter-time:.25s;--glass-letter-ease:cubic-bezier(0.23,1,0.32,1)}
[data-glass-tempo=default]{--glass-swap-time:.38s;--glass-swap-ease:cubic-bezier(.2,.8,.2,1);--glass-letter-time:.4s;--glass-letter-ease:ease-out}`;function Zr(t,e,o=.55){return e>0?Math.sign(t)*e*(1-1/(Math.abs(t)*o/e+1)):0}var Ye=(t,e,o)=>t+(e-t)*o,X=(t,e=0,o=1)=>Math.max(e,Math.min(o,t)),Ct=(t,e,o)=>{let i=X((o-t)/(e-t));return i*i*(3-2*i)},Rn=(t,e,o)=>[Ye(t[0],e[0],o),Ye(t[1],e[1],o),Ye(t[2],e[2],o)],ta=t=>`rgb(${Math.round(t[0]*255)} ${Math.round(t[1]*255)} ${Math.round(t[2]*255)})`,Qa=t=>!!t&&t!=="transparent"&&!/rgba\(.*,\s*0\)$/.test(t)&&!/\/\s*0\)$/.test(t);function na(t){for(let e=t;e;e=e.parentElement){let o=getComputedStyle(e).backgroundColor;if(Qa(o))return o}return getComputedStyle(document.documentElement).colorScheme.includes("dark")?"black":"white"}var Wn=120,Qr=["uDrops[0]","uDrops[1]","uDrops[2]","uDrops[3]"],es=`#version 300 es
in vec2 a;
void main() { gl_Position = vec4(a, 0.0, 1.0); }
`,ts=`#version 300 es
precision highp float;
uniform sampler2D uWas, uNext;
uniform vec4 uMix;
out vec4 o;
void main() {
  vec2 st = gl_FragCoord.xy / vec2(textureSize(uNext, 0)) + uMix.xy;
  o = mix(textureLod(uWas, st, 0.0), texelFetch(uNext, ivec2(gl_FragCoord.xy), 0), uMix.z);
}
`,ns=`#version 300 es
precision highp float;
uniform vec2 uSize, uCenter, uHalf, uLightDir, uRoom;
uniform float uUnit, uDevicePx, uRadius, uBevel, uBodyX, uBand, uFieldRadius;
// The body's four corners, where they differ (GlassLens.corners): top left, top right, bottom
// right, bottom left. uCorners is their radius, uFieldCorners the radius the bend follows at each
// (as uRadius and uFieldRadius, which all four equal on every other glass).
uniform vec4 uCorners, uFieldCorners;
uniform vec3 uDrop;
// More droplets (GlassLens.droplets), four at most: centre, radius, bridge softness.
uniform vec4 uDrops[4];
uniform float uDropCount;
uniform vec4 uBlob;
uniform vec2 uBlobShape, uBlobNeck, uBlobFade;
uniform float uRim, uCaustic, uInner, uTopRefl, uTopBase, uRimWidth, uFresnel;
uniform float uShadow, uShadowSoft, uShadowOffset, uShadowFlush;
uniform float uLightMix, uEdgeClear;
uniform vec3 uSurface, uColor, uBorder;
uniform float uBorderWidth, uBorderAlpha;
// An outline (GlassLens.outline): its colour and opacity, and its width.
uniform vec4 uOutline;
uniform float uOutlineWidth;
uniform sampler2D uBack, uFront;
uniform float uTextured, uRefract, uMag, uDisp, uBlurCenter, uBlurEdge, uBlurShift, uFrost, uFrostBlur, uFrostMix;
uniform float uFrostEdge, uSaturation, uBendCurve, uEdgeBand;
uniform vec2 uRadial;
uniform vec4 uBezel;
uniform float uBezelShine;
uniform vec4 uGlow;
uniform vec2 uGlowHalo;
uniform float uGlowBlob;
uniform vec4 uLight;
uniform vec4 uBlobMat;
uniform vec4 uBlobLine;
uniform vec4 uBlobLook;
// The frost of large glass, worked out beforehand at a fraction of the size (FROST_PASS in the
// engine). uFrostPass.x: 0 = no such picture, the frost is worked out here as ever; 1 = this draw
// is that picture; 2 = this draw reads it. Then how many pixels one of its texels covers each
// way, and 1 / (that x the picture's size), to find a pixel in it.
uniform sampler2D uFrostPic;
uniform vec4 uFrostPass;
// How many halvings smaller the picture of the page was painted (BACK_SKIP in the engine): its
// mip levels are read that many lower.
uniform float uBackSkip;
uniform float uCssPx;
uniform sampler2D uAround;
uniform vec4 uAroundBox;
uniform float uAroundScale, uReach;
uniform vec4 uMirror, uSeen;
uniform vec2 uBounce;
uniform float uFall, uSoft;
uniform vec2 uUnder;
// The glass this one melts into (COHESION), up to four, in this glass's design units. uNear: centre
// (from the lens centre) and half size. uNearShape: corner radius, the radius its bend follows (as
// uFieldRadius), the bridge's softness, bevel. What the two share across the bridge: uNearTint
// (tint colour and how much of it covers clear glass, or the colour of tinted glass), uNearLine
// (rim line colour and opacity), uNearLook (bend, 1 = clear, rim line width, cursor light angle),
// uNearShade (shadow, its softness and offset, its design unit in this glass's), uNearMirror (as
// uMirror.z, uReach and uSoft, and how much it mirrors, × this glass's) and the light of a press,
// uNearGlow and uNearLight (as uGlow and uLight).
// uNearPair: 1 = that glass's canvas lies over this one's; how joined the two are (0 = apart, 1 =
// the bridge between them has some body: the light of a press on either fills both).
uniform float uNearCount;
uniform vec4 uNear[4], uNearShape[4], uNearTint[4], uNearLine[4], uNearLook[4], uNearShade[4], uNearMirror[4], uNearGlow[4], uNearLight[4];
uniform vec2 uNearPair[4];
// How far the light of a press runs into the glass it reaches before it has faded (× its half height).
uniform float uNearFade;
out vec4 outColor;

// design units -> texture uv (textures are uploaded flipped: top row at v = 1)
vec2 toUv(vec2 d) {
  vec2 q = d * uUnit;
  return clamp(vec2(q.x / uSize.x, 1.0 - q.y / uSize.y), vec2(0.0005), vec2(0.9995));
}
vec3 backdrop(vec2 st, float lod) {
  vec4 c = textureLod(uBack, st, max(lod - uBackSkip, 0.0));
  return c.rgb + (1.0 - c.a) * uSurface;
}
// What surrounds the glass (GlassLens.reflection), at a point of the canvas in design units and
// blurred over spread. Where the picture is empty, or there is none, it is the surface colour.
vec3 around(vec2 d, float spread) {
  vec2 st = clamp((d - uAroundBox.xy) / uAroundBox.zw, vec2(0.002), vec2(0.998));
  vec4 c = textureLod(uAround, vec2(st.x, 1.0 - st.y), log2(max(spread * uAroundScale, 1.0)));
  return c.rgb + (1.0 - c.a) * uSurface;
}
// Frosted glass: the backdrop under a gaussian blur of deviation sigma (design units),
// gathered from 32 taps on a golden-angle spiral out to 2.5 deviations. Each tap reads a
// mip about as wide as the gap between taps, so the frost stays smooth while the backdrop moves.
vec3 frosted(vec2 p, float sigma) {
  float lod = max(log2(sigma * 0.8 * uUnit) - 0.5, 0.0);
  vec3 sum = vec3(0.0);
  float total = 0.0;
  for (int i = 0; i < 32; i++) {
    float f = float(i) + 0.5;
    float r = sqrt(f / 32.0) * 2.5 * sigma;
    float a = f * 2.39996323;
    float w = exp(-0.5 * r * r / (sigma * sigma));
    sum += backdrop(toUv(p + r * vec2(cos(a), sin(a))), lod) * w;
    total += w;
  }
  return sum / total;
}
// The sharp bend: the backdrop at p pushed by bend, its colours split slightly.
vec3 bent(vec2 p, vec2 bend, float split, float lod) {
  return vec3(
    backdrop(toUv(p + bend * (1.0 + split)), lod).r,
    backdrop(toUv(p + bend), lod).g,
    backdrop(toUv(p + bend * (1.0 - split)), lod).b);
}
float roundRect(vec2 p, vec2 b, float r) {
  vec2 q = abs(p) - b + r;
  return length(max(q, 0.0)) + min(max(q.x, q.y), 0.0) - r;
}
// The body: a rounded box with a radius of its own in each corner. (The four distances agree
// where the quadrants meet: away from a corner, a rounded box does not depend on its radius.)
float bodyRect(vec2 p, vec4 r) {
  return roundRect(p, uHalf, p.x < 0.0 ? (p.y < 0.0 ? r.x : r.w) : (p.y < 0.0 ? r.y : r.z));
}
float melt(float a, float b, float k) {
  float h = clamp(0.5 + 0.5 * (a - b) / k, 0.0, 1.0);
  return mix(a, b, h) - k * h * (1.0 - h);
}
// The glass shape: a pill body, smoothly unioned with a separating droplet.
float bodyShape(vec2 p) {
  float body = bodyRect(p - vec2(uBodyX, 0.0), uCorners);
  if (uDrop.y > 0.0) {
    float d = length(p - vec2(uDrop.x, 0.0)) - uDrop.y;
    float k = max(uDrop.z, 1e-3);
    float h = clamp(0.5 + 0.5 * (d - body) / k, 0.0, 1.0);
    body = mix(d, body, h) - k * h * (1.0 - h);
  }
  // A row of droplets: each melts into the body and the droplets before it, so they leave as a chain.
  for (int i = 0; i < 4; i++) {
    if (float(i) >= uDropCount) break;
    body = melt(length(p - uDrops[i].xy) - uDrops[i].z, body, max(uDrops[i].w, 1e-3));
  }
  return body;
}
// ...and with the optional second box (uBlobShape.y = its bridge softness, 0 = none).
float blobSoft(vec2 p) {
  float k = uBlobShape.y;
  if (uBlobNeck.y > 0.0) {
    float n = (p.x - uBlobNeck.x) / uBlobNeck.y;
    // A peaked falloff: as the softness drops, the bridge thins into a thread before it breaks.
    k *= exp(0.2 - sqrt(n * n + 0.04));
  }
  // On a small body the bridge belongs to the side that faces the second box: towards the far
  // edge the softness fades out (uBlobFade: how much, and how far in), or it raises a ridge there.
  if (uBlobFade.x > 0.0) {
    float back = smoothstep(-uHalf.y, -uHalf.y + 2.0 * uHalf.y * max(uBlobFade.y, 0.01), p.y * sign(uBlob.y));
    k *= mix(1.0, back, uBlobFade.x);
  }
  return max(k, 1e-3);
}
// The glass's own shape: the body, its droplet and its blob.
float selfShape(vec2 p) {
  float s = bodyShape(p);
  if (uBlobShape.y <= 0.0) return s;
  return melt(roundRect(p - uBlob.xy, uBlob.zw, uBlobShape.x), s, blobSoft(p));
}
// A glass this one melts into (COHESION): a rounded box.
float nearBox(int i, vec2 p) {
  return roundRect(p - uNear[i].xy, uNear[i].zw, uNearShape[i].x);
}
// The shape: its own, melted into every glass within reach.
float shape(vec2 p) {
  float s = selfShape(p);
  for (int i = 0; i < 4; i++) {
    if (float(i) >= uNearCount) break;
    s = melt(nearBox(i, p), s, max(uNearShape[i].z, 1e-3));
  }
  return s;
}
// What casts the drop shadow: the body alone once a blob has a glass of its own.
float caster(vec2 p) {
  return uBlobShape.y > 0.0 && uBlobLine.z > 0.5 ? bodyShape(p) : shape(p);
}
// The body with corners at least as round as the bend is deep (see uBand in main).
float field(vec2 p) {
  float f = bodyRect(p - vec2(uBodyX, 0.0), uFieldCorners);
  if (uBlobShape.y > 0.0) f = melt(roundRect(p - uBlob.xy, uBlob.zw, uBlobShape.x), f, blobSoft(p));
  for (int i = 0; i < 4; i++) {
    if (float(i) >= uNearCount) break;
    f = melt(roundRect(p - uNear[i].xy, uNear[i].zw, uNearShape[i].y), f, max(uNearShape[i].z, 1e-3));
  }
  return f;
}
// The reference darkens linear colour; on sRGB values the same factor is k^(1/2.2).
float dim(float k) { return pow(clamp(k, 0.0, 1.0), 1.0 / 2.2); }
vec3 dim(vec3 k) { return pow(clamp(k, 0.0, 1.0), vec3(1.0 / 2.2)); }
float height(vec2 p, float bevel) {
  float t = pow(clamp(-shape(p) / bevel, 0.0, 1.0), 1.0 / 1.4);
  return sqrt(1.0 - (1.0 - t) * (1.0 - t));
}
// Radial bend (the SVG card's): towards the centre, strongest at the rim, fading over the
// half size. uRadial is the full bend per axis (design units); uEdgeBand / 0.35 = bendDepth.
float radialRatio(float d) {
  return clamp(1.0 - abs(d) / (min(uHalf.x, uHalf.y) * uEdgeBand / 0.35), 0.0, 1.0);
}
// d = shape(q): the caller has it already.
vec2 radialBend(vec2 q, float d) {
  vec2 c = q - vec2(uBodyX, 0.0);
  float k = pow(radialRatio(d), uBendCurve) * smoothstep(1.5 * uCssPx, -0.5 * uCssPx, d);
  return -c / max(length(c), 1e-4) * k * uRadial;
}
// Frost after the bend: every tap is bent on its own, and taps outside the glass are left
// out (the SVG filter saw nothing beyond the card), so the rim keeps its colour.
vec3 frostedRadial(vec2 q, float dq, float sigma) {
  float lod = max(log2(sigma * 0.8 * uUnit) - 0.5, 0.0);
  vec3 sum = vec3(0.0);
  float total = 0.0;
  for (int i = 0; i < 32; i++) {
    float f = float(i) + 0.5;
    float r = sqrt(f / 32.0) * 2.5 * sigma;
    float a = f * 2.39996323;
    vec2 t = q + r * vec2(cos(a), sin(a));
    // One shape per tap: it masks the tap and bends it.
    float dt = shape(t);
    float w = exp(-0.5 * r * r / (sigma * sigma)) * step(dt, 0.0);
    sum += backdrop(toUv(uCenter + t + radialBend(t, dt)), lod) * w;
    total += w;
  }
  return total > 1e-4 ? sum / total : backdrop(toUv(uCenter + q + radialBend(q, dq)), lod);
}
// How much of the frost this deep in the glass is read from the picture (0 = worked out here).
// Within four of the picture's texels of the rim it is worked out in full: it changes too fast
// there for a smaller picture. The picture fades in over the inner half of that band.
float frostDeep(float d) {
  if (uFrostPass.x < 1.5) return 0.0;
  float band = 4.0 * uFrostPass.y * uDevicePx;
  return 1.0 - smoothstep(-band, -0.5 * band, d);
}
vec3 frostPicture() {
  return texture(uFrostPic, gl_FragCoord.xy * uFrostPass.zw).rgb;
}

void main() {
  // The frost's own pass draws one texel for every uFrostPass.y pixels each way, and a little
  // past the rim, so that a pixel on the rim finds its neighbours in the picture.
  bool pre = uFrostPass.x > 0.5 && uFrostPass.x < 1.5;
  vec2 fc = pre ? gl_FragCoord.xy * uFrostPass.y : gl_FragCoord.xy;
  float frostReach = pre ? 1.0 + 2.0 * uFrostPass.y * uDevicePx : 1.0;
  vec2 px = vec2(fc.x, uSize.y - fc.y);
  vec2 local = px / uUnit - uCenter;
  float dist = shape(local);

  // Melted into other glass (COHESION), both canvases draw one body: each its own side of the line
  // where the two glasses are as near (side: how much nearer the nearest neighbour is here). What
  // the look depends on is shared across the bridge: a neighbour takes r / (1 + Σ r) of it, none
  // deep in this glass, half on that line, all of it deep in its own glass. Both canvases work out
  // the same values on the line, so it does not show. Without neighbours, each is this glass's own.
  float side = -1.0;
  float share = 1.0;
  float mine = dist;
  float nearTotal = 1.0;
  float nearT[4] = float[4](0.0, 0.0, 0.0, 0.0);
  float nearD[4] = float[4](0.0, 0.0, 0.0, 0.0);
  float scale = 1.0;
  float bevel = uBevel;
  float refract = uRefract;
  float blurShift = uBlurShift;
  float shadowAmount = uShadow;
  float shadowSoft = uShadowSoft;
  float shadowOffset = uShadowOffset;
  float ny = local.y / uHalf.y;
  float nx = (local.x - uBodyX) / uHalf.x;
  float ly = local.y;
  vec2 lightDir = uLightDir;
  vec3 lineColor = uBorder;
  float lineAlpha = step(1e-4, uBorderWidth) * uBorderAlpha;
  float lineWidth = uBorderWidth;
  vec3 mirrorShape = vec3(uMirror.z, uReach, uSoft);
  float glowNear = 0.0;
  float lightNear = 0.0;
  float ownLight = 1.0;
  if (uNearCount > 0.0) {
    mine = selfShape(local);
    float nearest = 1e9;
    float sumScale = 1.0;
    float sumBevel = uBevel;
    float sumRefract = uRefract;
    vec3 sumShadow = vec3(uShadow, uShadowSoft, uShadowOffset);
    vec3 sumPlace = vec3(ny, nx, ly);
    vec2 sumDir = uLightDir;
    vec3 sumLine = uBorder * lineAlpha;
    float sumAlpha = lineAlpha;
    float sumWidth = uBorderWidth * lineAlpha;
    vec3 sumMirror = mirrorShape;
    float apartAll = 0.0;
    float glowJoined = 0.0;
    float lightJoined = 0.0;
    for (int i = 0; i < 4; i++) {
      if (float(i) >= uNearCount) break;
      float d = nearBox(i, local);
      nearD[i] = d;
      nearest = min(nearest, d);
      // How far this point has gone over to the neighbour: 0 to 1 across the bridge's softness.
      float t = clamp(0.5 + (mine - d) / max(uNearShape[i].z, 1e-3), 0.0, 1.0);
      nearT[i] = t;
      float r = t / max(1.0 - t, 1e-4);
      nearTotal += r;
      vec4 n = uNear[i];
      sumScale += r * uNearShade[i].w;
      sumBevel += r * uNearShape[i].w;
      sumRefract += r * uNearLook[i].x;
      sumShadow += r * uNearShade[i].xyz;
      sumPlace += r * vec3((local.y - n.y) / n.w, (local.x - n.x) / n.z, local.y - n.y);
      sumDir += r * vec2(cos(uNearLook[i].w), sin(uNearLook[i].w));
      float a = uNearLine[i].w;
      sumLine += r * a * uNearLine[i].rgb;
      sumAlpha += r * a;
      sumWidth += r * a * uNearLook[i].z;
      sumMirror += r * uNearMirror[i].xyz;
      // The light of a press on either glass: shared like the rest while they are apart, and all of
      // it everywhere once they are joined, so it runs on through the whole body.
      // ...fading as it goes deeper into this glass from the line between them, as a reflection would.
      float join = uNearPair[i].y * exp(-max(d - mine, 0.0) / max(uHalf.y * uNearFade, 0.5));
      float apart = r * (1.0 - join);
      apartAll += apart;
      vec2 gd = (local - uNearGlow[i].xy) / max(uNearGlow[i].z, 1.0);
      float glow = uNearGlow[i].w * exp(-dot(gd, gd));
      float light = uNearLight[i].w * max(1.0 - length(local - uNearLight[i].xy) / max(uNearLight[i].z, 1e-3), 0.0);
      glowNear += apart * glow;
      lightNear += apart * light;
      glowJoined += join * glow;
      lightJoined += join * light;
    }
    side = mine - nearest;
    share = clamp(0.5 - side / (4.0 * uDevicePx), 0.0, 1.0);
    // Lengths built into the look (in design units) follow the shared design unit.
    scale = sumScale / nearTotal;
    bevel = sumBevel / nearTotal;
    refract = sumRefract / nearTotal;
    blurShift = uBlurShift + log2(max(scale, 1e-3));
    shadowAmount = sumShadow.x / nearTotal;
    shadowSoft = sumShadow.y / nearTotal;
    shadowOffset = sumShadow.z / nearTotal;
    ny = sumPlace.x / nearTotal;
    nx = sumPlace.y / nearTotal;
    ly = sumPlace.z / nearTotal;
    if (dot(sumDir, sumDir) > 1e-6) lightDir = normalize(sumDir);
    lineAlpha = sumAlpha / nearTotal;
    if (sumAlpha > 1e-4) {
      lineColor = sumLine / sumAlpha;
      lineWidth = sumWidth / sumAlpha;
    }
    mirrorShape = sumMirror / nearTotal;
    glowNear = glowNear / nearTotal + glowJoined;
    lightNear = lightNear / nearTotal + lightJoined;
    ownLight = 1.0 - apartAll / nearTotal;
  }

  // Drop shadow: tight + ambient, kept near the glass, faded before the canvas edge.
  float vFade = smoothstep(-0.1, 0.9, ny) * 0.92 + 0.08;
  // (uShadowFlush: the shadow is whole from the edge on, with no lighter band between it and the glass.)
  float outside = mix(smoothstep(-4.0 * scale, 14.0 * scale, dist), 1.0, uShadowFlush);
  float near = 1.0 - smoothstep(-6.0 * scale, shadowSoft, caster(local - vec2(0.0, shadowOffset)));
  float far = 1.0 - smoothstep(-10.0 * scale, shadowSoft * 1.5, caster(local - vec2(0.0, shadowOffset * 1.6)));
  // (uRoom: what the canvas keeps at its sides and top for the glass alone. The shadow ends before it.)
  float border = min(min(px.x - uRoom.x, px.y - uRoom.y), min(uSize.x - px.x - uRoom.x, uSize.y - px.y));
  float sh = clamp((near + far) * shadowAmount * vFade * outside, 0.0, 0.85) * smoothstep(0.0, 14.0, border);
  // One glass over the other, the upper one's shadow falls across the line between the two, onto
  // the lower one's side, and the shared place (ny) there says "above my middle: no shadow": the
  // shadow would stop at the line. So stacked glasses each cast their own shadow whole, on both
  // sides of the line, as two that have not melted do (see share below). stacked: 0 for glasses
  // side by side, where nothing of this is done, to 1 for one right over the other.
  float stacked = 0.0;
  if (uNearCount > 0.0) {
    for (int i = 0; i < 4; i++) {
      if (float(i) >= uNearCount) break;
      vec4 n = uNear[i];
      float gapX = abs(n.x - uBodyX) - uHalf.x - n.z;
      float gapY = abs(n.y) - uHalf.y - n.w;
      stacked = max(stacked, smoothstep(0.0, 1.0, (gapY - gapX) / max(min(uHalf.y, n.w), 1e-3)));
    }
    if (stacked > 0.0) {
      bool alone = uBlobShape.y > 0.0 && uBlobLine.z > 0.5;
      vec2 nearAt = local - vec2(0.0, uShadowOffset);
      vec2 farAt = local - vec2(0.0, uShadowOffset * 1.6);
      float ownNear = 1.0 - smoothstep(-6.0, uShadowSoft, alone ? bodyShape(nearAt) : selfShape(nearAt));
      float ownFar = 1.0 - smoothstep(-10.0, uShadowSoft * 1.5, alone ? bodyShape(farAt) : selfShape(farAt));
      float ownFade = smoothstep(-0.1, 0.9, local.y / uHalf.y) * 0.92 + 0.08;
      float ownOutside = mix(smoothstep(-4.0, 14.0, mine), 1.0, uShadowFlush);
      float own = clamp((ownNear + ownFar) * uShadow * ownFade * ownOutside, 0.0, 0.85) * smoothstep(0.0, 14.0, border);
      sh = mix(sh, own, stacked);
    }
  }
  vec4 outsideCol = vec4(0.0, 0.0, 0.0, 1.0 - dim(1.0 - sh));

  // Glow (see below): its strength here. It stays inside the glass unless a halo is asked for
  // (uGlowHalo: 1 = around the body, 2 = around the blob; and how much).
  float glowAt = 0.0;
  if (uGlow.w > 0.0) {
    vec2 gd = (local - uGlow.xy) / max(uGlow.z, 1.0);
    glowAt = uGlow.w * exp(-dot(gd, gd));
    if (uGlowHalo.x > 0.5) {
      // Past that edge it brightens the page the same way: the page's own colour at its
      // brightest, laid over just thick enough to lift the surface colour to L^(1 / (1 + halo)).
      float edgeDist = uGlowHalo.x > 1.5 ? roundRect(local - uBlob.xy, uBlob.zw, uBlobShape.x) : bodyRect(local - vec2(uBodyX, 0.0), uCorners);
      float halo = glowAt * uGlowHalo.y * exp(-max(edgeDist, 0.0) / 28.0) * smoothstep(0.0, 14.0, border);
      float pageL = max(dot(uSurface, vec3(0.2126, 0.7152, 0.0722)), 1e-4);
      float pageMax = max(max(uSurface.r, uSurface.g), uSurface.b);
      float cover = clamp((pow(pageL, 1.0 / (1.0 + halo)) / pageL - 1.0) * pageMax / max(1.0 - pageMax, 1e-3), 0.0, 1.0);
      outsideCol = vec4(uSurface / max(pageMax, 1e-3) * cover, cover + outsideCol.a * (1.0 - cover));
    }
  }

  // Outside the glass the shadow (and the halo) is the whole pixel: about half of every canvas
  // stops here, before the bevel, the bend and the light are worked out.
  float aa = max(fwidth(dist), 1e-4);
  float mask = 1.0 - smoothstep(-aa, aa, dist);
  // Past the line, the neighbour's own canvas draws the body: here only this glass's share of the
  // shadow the two cast together. Along the line the two canvases cross-fade over a few px: the
  // one beneath draws its glass a little past the line, and the one above fades in over it, so
  // what little the two pictures differ by (each blurs its own picture of the page) does not show
  // as a line. cover: how much of the glass this canvas draws here.
  float cover = 1.0;
  if (uNearCount > 0.0) {
    // (Stacked, each casts its own shadow on both sides: see stacked above.)
    outsideCol *= stacked > 0.0 ? mix(share, 1.0, stacked) : share;
    float fade = 4.0 * uCssPx;
    for (int i = 0; i < 4; i++) {
      if (float(i) >= uNearCount) break;
      float s = mine - nearD[i];
      if (uNearPair[i].x > 0.5) cover *= step(s, fade + 2.0 * uDevicePx);
      else cover *= smoothstep(fade, -fade, s);
    }
    if (cover <= 0.0 && !pre) {
      outColor = outsideCol * (1.0 - mask);
      return;
    }
  }
  if (mask <= 0.0 && !pre) {
    outColor = outsideCol;
    return;
  }

  // The lighting belongs to the body. A melted blob takes none of it (no reflection, inner
  // shading, rim light or caustic): its face stays flat, and the light fades out where it begins.
  float lit = 1.0;
  if (uBlobShape.y > 0.0) lit = 1.0 - smoothstep(-2.0, 8.0, bodyRect(local - vec2(uBodyX, 0.0), uCorners));
  // A blob with a glass of its own: its tint, frost and bend take over where the light leaves.
  float own = (1.0 - lit) * uBlobLine.z;
  float frostCover = mix(uFrost, uBlobMat.x, own);
  float frostBlur = mix(uFrostBlur, uBlobMat.y, own);
  float bendCurve = mix(uBendCurve, uBlobMat.z, own);
  float edgeBand = mix(uEdgeBand, uBlobMat.w, own);

  // Surface normal from the bevel height field.
  float e = 1.25 * scale;
  float h = height(local, bevel);
  vec2 grad = vec2(height(local + vec2(e, 0.0), bevel) - h, height(local + vec2(0.0, e), bevel) - h) / e;
  vec3 normal = normalize(vec3(-grad * 42.0 * scale, 1.0));
  float depth = clamp(1.0 - h, 0.0, 1.0);
  float edge = 1.0 - smoothstep(0.0, bevel * edgeBand, -dist);
  vec2 dir = normalize(vec2(shape(local + vec2(e, 0.0)) - dist, shape(local + vec2(0.0, e)) - dist) + 1e-6);

  vec3 glass;
  if (uTextured > 0.5 && uBezel.x > 0.0) {
    // Bezel bend (Glisse's optics, MIT). uBezel: the bevel's width, the pull at the very edge
    // (design units), the zoom, and how far apart the colours are read along the pull.
    // The way in from the rim turns smoothly round each corner: that of a shape whose corners
    // are at least as round as the bevel is wide (the field; see uFieldRadius).
    float fd = field(local);
    vec2 way = normalize(vec2(field(local + vec2(e, 0.0)) - fd, field(local + vec2(0.0, e)) - fd) + 1e-6);
    float x = clamp(-dist / uBezel.x, 0.0, 1.0);
    float pull = uBezel.y * (1.0 - sqrt((2.0 - x) * x));
    vec2 middle = uCenter + vec2(uBodyX, 0.0);
    vec2 base = middle + (local - vec2(uBodyX, 0.0)) / uBezel.z - way * pull;
    vec2 spread = way * pull * uBezel.w;
    // (Read apart by under a fifth of a device px, the colours are one reading.)
    bool split = dot(spread, spread) * uUnit * uUnit >= 0.04;
    if (frostBlur > 0.0 && dist < frostReach) {
      // Frosted: each colour gathers its own patch, where the weight of its readings lies.
      // (Deep in large glass it is read from the frost's own picture, as on every other bend.)
      float deep = frostDeep(dist);
      vec3 frost = deep > 0.0 ? frostPicture() : vec3(0.0);
      if (deep < 1.0) {
        vec3 here = split
          ? vec3(frosted(base + spread * 0.7778, frostBlur).r, frosted(base, frostBlur).g, frosted(base - spread * 0.7778, frostBlur).b)
          : frosted(base, frostBlur);
        frost = mix(here, frost, deep);
      }
      if (pre) {
        outColor = vec4(frost, 1.0);
        return;
      }
      glass = frost;
    } else if (split) {
      // Seven readings along the bend: red weighted to the far end, blue to the near, green
      // between, each as soft as the readings are apart, so the colours run into each other.
      float wide = max(log2(max(length(spread) * uUnit / 3.0, 1.0)), 0.0);
      vec3 a = backdrop(toUv(base + spread), wide);
      vec3 b = backdrop(toUv(base + spread * 0.6667), wide);
      vec3 c = backdrop(toUv(base + spread * 0.3333), wide);
      vec3 d = backdrop(toUv(base), wide);
      vec3 f = backdrop(toUv(base - spread * 0.3333), wide);
      vec3 g = backdrop(toUv(base - spread * 0.6667), wide);
      vec3 k = backdrop(toUv(base - spread), wide);
      glass = vec3(
        (a.r + b.r * 0.6667 + c.r * 0.3333) * 0.5,
        (b.g * 0.3333 + c.g * 0.6667 + d.g + f.g * 0.6667 + g.g * 0.3333) / 3.0,
        (f.b * 0.3333 + g.b * 0.6667 + k.b) * 0.5);
    } else {
      glass = backdrop(toUv(base), 0.0);
    }
    if (uSaturation != 1.0) glass = max(mix(vec3(dot(glass, vec3(0.2126, 0.7152, 0.0722))), glass, uSaturation), 0.0);
  } else if (uTextured > 0.5 && (uRadial.x > 0.0 || uRadial.y > 0.0)) {
    // Radial bend, then frost: the old SVG card's rim.
    float ratio = radialRatio(dist);
    float sharpLod = max(uBlurShift, 0.0);
    if (uFrostBlur > 0.0 && dist < frostReach) {
      float deep = frostDeep(dist);
      vec3 frost = deep > 0.0 ? frostPicture() : vec3(0.0);
      if (deep < 1.0) frost = mix(frostedRadial(local, dist, uFrostBlur * mix(1.0, uFrostEdge, pow(ratio, 1.3))), frost, deep);
      if (pre) {
        outColor = vec4(frost, 1.0);
        return;
      }
      glass = uFrostMix < 1.0 ? mix(bent(uCenter + local, radialBend(local, dist), uDisp * 0.35, sharpLod), frost, uFrostMix) : frost;
    } else {
      glass = bent(uCenter + local, radialBend(local, dist), uDisp * 0.35, sharpLod);
    }
    if (uSaturation != 1.0) glass = max(mix(vec3(dot(glass, vec3(0.2126, 0.7152, 0.0722))), glass, uSaturation), 0.0);
  } else if (uTextured > 0.5) {
    // Refraction: magnify the middle, bend inwards at the rim, split colours slightly.
    // A lens with square corners (uBand > 0) bends deeper than its corner radius. The
    // bend then follows a shape whose corners are at least that round: on the real
    // shape its direction would break along the diagonals. Mask and light keep the real shape.
    float bendEdge = edge;
    vec2 bendDir = dir;
    if (uBand > 0.0) {
      float fd = field(local);
      bendDir = normalize(vec2(field(local + vec2(e, 0.0)) - fd, field(local + vec2(0.0, e)) - fd) + 1e-6);
      bendEdge = 1.0 - smoothstep(0.0, uBand, -fd);
    }
    vec2 magnified = local / (uMag * h + 1.0);
    vec2 bend = -bendDir * refract * pow(bendEdge, bendCurve);
    float split = uDisp * 0.35 * (1.0 - own);
    float lod = max(mix(uBlurCenter, uBlurEdge, pow(bendEdge, 1.3)) + blurShift, 0.0);
    vec2 at = uCenter + magnified;
    if (frostBlur > 0.0 && dist < frostReach) {
      // Frosted (inside the glass only: outside, nothing of it shows). The frost hides the
      // colour split, so one bent point is enough; uFrostMix lets the sharp bend show through.
      float deep = frostDeep(dist);
      vec3 frost = deep > 0.0 ? frostPicture() : vec3(0.0);
      if (deep < 1.0) frost = mix(frosted(at + bend, frostBlur * mix(1.0, uFrostEdge, pow(bendEdge, 1.3))), frost, deep);
      if (pre) {
        outColor = vec4(frost, 1.0);
        return;
      }
      glass = uFrostMix < 1.0 ? mix(bent(at, bend, split, lod), frost, uFrostMix) : frost;
    } else {
      glass = bent(at, bend, split, lod);
    }
    // Vibrancy: what shows through, more (or less) saturated; a blob's own glass has its own.
    float vivid = mix(uSaturation, uBlobLook.w, own);
    if (vivid != 1.0) glass = max(mix(vec3(dot(glass, vec3(0.2126, 0.7152, 0.0722))), glass, vivid), 0.0);
  } else {
    // Tinted glass: its own colour in the middle, thinning towards the rim.
    glass = mix(uSurface, uColor, 1.0 - edge * uEdgeClear);
  }

  // (The frost's own pass ends here: where there is no frost, its picture is empty.)
  if (pre) {
    outColor = vec4(0.0);
    return;
  }

  // Top reflection.
  float top = ((1.0 - smoothstep(-0.05, 0.75, ny)) * (1.0 - nx * 0.12) * uTopRefl * 0.6 + uTopBase) * lit;
  vec3 topDim = dim(1.0 - vec3(1.0, 1.0, 0.72) * top);
  glass *= topDim;
  vec3 seenThrough = glass;

  // Frosted resting state: a still lens is the flat highlight colour.
  glass = mix(glass, mix(uColor, uBlobLook.rgb, own), frostCover * step(0.5, uTextured));
  // Melted into a neighbour (COHESION), the glass turns into that one's tint or colour across the
  // bridge. Clear glass beside tinted turns all the way by the line, for the tinted side cannot
  // draw what lies behind: that one keeps its own look, and the clear side meets it there.
  float mirrorShare = 1.0;
  if (uNearCount > 0.0) {
    vec3 sumLook = glass;
    float sumW = 1.0;
    float sumMirrors = 1.0;
    for (int i = 0; i < 4; i++) {
      if (float(i) >= uNearCount) break;
      bool clearNear = uNearLook[i].y > 0.5;
      float t = clearNear == (uTextured > 0.5) ? nearT[i] : (clearNear ? 0.0 : min(1.0, 2.0 * nearT[i]));
      float w = t / max(1.0 - t, 1e-4);
      vec3 look = clearNear ? mix(seenThrough, uNearTint[i].rgb, uNearTint[i].a) : mix(uSurface, uNearTint[i].rgb, 1.0 - edge * uEdgeClear) * topDim;
      sumLook += w * look;
      sumW += w;
      sumMirrors += w * uNearMirror[i].w;
    }
    glass = sumLook / sumW;
    // What it mirrors is shared the same way: towards tinted glass, which mirrors nothing, it fades
    // out. Each canvas mirrors its own picture of the surroundings, so the mirror fades out across
    // the bridge too, to nothing on the line: the middle of one body mirrors nothing anyway.
    mirrorShare = sumMirrors / sumW;
    for (int i = 0; i < 4; i++) {
      if (float(i) >= uNearCount) break;
      mirrorShare *= 1.0 - 4.0 * nearT[i] * (1.0 - nearT[i]);
    }
  }

  // Inner shading: just inside the rim, a wide band on the left, a deep ring.
  float up = clamp(-dir.y, 0.0, 1.0);
  float right = clamp(dir.x, 0.0, 1.0);
  float left = clamp(-dir.x, 0.0, 1.0);
  float down = clamp(dir.y, 0.0, 1.0);
  float inner = uInner * lit;
  float innerBand = smoothstep(bevel * -0.19, bevel * -0.024, dist);
  glass *= dim(1.0 - innerBand * (up + left * 0.6 + right * 0.3 + down * 0.15) * inner * 2.2);
  float deepBand = smoothstep(bevel * -0.73, bevel * -0.13, dist);
  glass *= dim(1.0 - deepBand * left * inner * 2.0);
  float hx = (dist + bevel * 0.45) / (bevel * 0.26);
  float ring = exp(-hx * hx);
  glass *= dim(1.0 - ring * (right * 0.9 + up * 0.5 + left * 0.4 + down * 0.3) * inner * 1.5);

  // Rim light + fresnel; leans a little towards the cursor when there is one.
  float fresnel = pow(clamp(1.0 - normal.z, 0.0, 1.0), 6.0);
  float rimW = max(uDevicePx * 1.1, scale) * uRimWidth;
  float rimLine = 1.0 - smoothstep(0.0, rimW * 1.6, abs(dist + rimW * 1.8));
  float fall = exp(-(ly / (30.0 * scale)) * (ly / (30.0 * scale)));
  float studio = right * right * fall * 0.9 + down * down * 0.2 + left * left * 0.55;
  float lightCos = dot(dir, lightDir);
  float facing = clamp(lightCos, 0.0, 1.0);
  float away = clamp(-lightCos, 0.0, 1.0);
  float aimed = facing * facing * 0.9 + away * away * 0.55;
  float lean = uLightMix * 0.4;
  float rimDir = mix(studio, aimed, lean);
  float front = mix(right, facing, lean);
  float back = mix(left, away, lean);
  // What this point of the glass mirrors. The bevel is a curved mirror: its very edge looks far
  // out, the way the rim faces there, and the look shortens with depth, down to nothing at the
  // band's inner end (uMirror.z). So a neighbour's picture is squeezed into the rim, deepest
  // where it is nearest and thinner as the rim turns away from it: a crescent on a round glass,
  // on a pill a band that tapers round the ends. Each point gathers a soft patch of the
  // surroundings (uSoft wide) at three places along its look, so the picture has no hard edge.
  // What the glass lies on is gathered the same way on the rim's inner side, as far in as the
  // look goes out (no further than the glass's shorter half): the mirror shows what differs from
  // that, so a picture the glass lies on is not taken for a neighbour. It counts once it differs
  // from the page's surface by more than a neighbour's colour can reach in through those soft
  // patches (uUnder: from where, and where in full): on a plain page it is the surface itself.
  float into = clamp(-dist / mirrorShape.x, 0.0, 1.0);
  float look = mirrorShape.y * (1.0 - into);
  vec2 rimAt = uCenter + local - dir * dist;
  vec2 across = vec2(-dir.y, dir.x) * mirrorShape.z * 0.7;
  bool mirrors = uMirror.x + uMirror.y > 0.0 && into < 1.0;
  float inside = min(uHalf.x, uHalf.y);
  vec3 seen = vec3(0.0);
  vec3 under = mirrors ? vec3(0.0) : uSurface;
  for (int i = 0; i < 3; i++) {
    float ahead = look * (0.4 + 0.3 * float(i));
    vec2 at = rimAt + dir * ahead;
    seen += (around(at, mirrorShape.z) * 0.4 + around(at + across, mirrorShape.z) * 0.3 + around(at - across, mirrorShape.z) * 0.3) * uSeen[i];
    if (mirrors) {
      vec2 below = rimAt - dir * min(ahead, inside);
      under += (around(below, mirrorShape.z) * 0.4 + around(below + across, mirrorShape.z) * 0.3 + around(below - across, mirrorShape.z) * 0.3) * uSeen[i];
    }
  }
  vec3 lies = abs(under - uSurface);
  under = mix(uSurface, under, smoothstep(uUnder.x, uUnder.y, max(max(lies.r, lies.g), lies.b)));
  // The light is white where it lands; the far side and the bottom are lit by what bounces back
  // from the surroundings, and take their colour (white from anything dark or grey).
  float seenMax = max(max(seen.r, seen.g), seen.b);
  vec3 bounce = mix(vec3(1.0), seen / max(seenMax, 1e-3), smoothstep(0.08, 0.5, seenMax) * uBounce.y);
  vec3 rimCol = mix(vec3(1.0), bounce, down * 0.6);
  rimCol = mix(rimCol, bounce * uBounce.x, back * 0.85);
  glass += rimCol * (rimLine * rimDir * uRim + fresnel * front * uFresnel * step(0.001, uRim)) * lit;

  // Reflection: the rim mirrors what differs from what the glass lies on (the page's surface, or
  // the picture under it). A neighbour of another colour shows on the rim that faces it; a darker
  // one dims it a little. What lies under the glass itself shows through it and is mirrored
  // nowhere: the tint covers the glass to its edge.
  // (uMirror: on the line, in the band inside it, that band's depth, the dimming. uSeen.w: the gain.)
  // much: how far what is seen differs from what is under; hue: that difference at full strength.
  vec3 differs = (seen - under) * uSeen.w;
  float much = max(max(abs(differs.r), abs(differs.g)), abs(differs.b));
  vec3 hue = differs / max(much, 1e-4);
  much = min(much, 1.0);
  // On the rim it is the rim light's own line, no thicker; the band begins inside that line.
  float band = pow(1.0 - into, uFall) * uMirror.y * smoothstep(0.0, rimW * 1.8, -dist);
  float mirror = min(lit * max(rimLine * uMirror.x, band), 1.0) * much * mirrorShare;
  // What it lacks of the colour under the glass is taken out of the glass; then the glass is
  // lifted towards the neighbour's colour: dark glass mirrors it on any page.
  glass *= 1.0 - max(-hue, 0.0) * mirror * uMirror.w;
  glass += max(clamp(under + hue, 0.0, 1.0) - glass, 0.0) * mirror;

  // Glow: light let in at one point, fading smoothly with distance. It brightens whatever glass
  // is near, evenly from the middle to the rim, a melted blob included (the halo is above),
  // unless the light is kept to the body (uGlowBlob: how much of it the blob takes).
  // Melted, the light of a press on a neighbour runs on into this side of the bridge.
  float glassL = max(dot(glass, vec3(0.2126, 0.7152, 0.0722)), 1e-4);
  float glowHere = glowAt * mix(uGlowBlob, 1.0, lit);
  if (uNearCount > 0.0) glowHere = glowHere * ownLight + glowNear;
  glass *= pow(glassL, 1.0 / (1.0 + glowHere)) / glassL;

  // Pointer light (LIGHT): white laid over the glass, strongest where the press landed and falling
  // off evenly to nothing at its radius. (uLight: its centre, its radius, how white.)
  float white = uLight.w > 0.0 ? uLight.w * max(1.0 - length(local - uLight.xy) / max(uLight.z, 1e-3), 0.0) : 0.0;
  if (uNearCount > 0.0) white = white * ownLight + lightNear;
  if (white > 0.0) glass = mix(glass, vec3(1.0), min(white, 1.0));

  // Caustic: warm light gathering inside the bottom edge.
  glass += vec3(1.0, 0.92, 0.86) * smoothstep(0.72, 0.98, depth) * down * uCaustic * lit;

  // Bordered body (outline buttons): a flat line just inside the edge.
  glass = mix(glass, lineColor, smoothstep(-lineWidth - aa, -lineWidth + aa, dist) * lineAlpha);
  // An outline on the very edge, over that line: what is left of the line shows just inside it.
  if (uOutlineWidth > 0.0) glass = mix(glass, uOutline.rgb, smoothstep(-uOutlineWidth - aa, -uOutlineWidth + aa, dist) * uOutline.a);
  // The light on a bezel's rim (Glisse's, as iOS draws it): a line brightest at the very edge
  // and gone 1.22px in, slightly bowed. A light from the upper left lights the left side and the
  // top, its echo the right side and the bottom; it fades out over the corners between and is a
  // little wider on the two it faces.
  if (uBezelShine > 0.0) {
    float toLight = abs(dir.x + dir.y);
    float along = max(-dist, 0.0) / (1.22 * uCssPx * sqrt(max(1.0, toLight)));
    if (along < 1.0) glass = mix(glass, vec3(1.0), uBezelShine * pow(min(1.0, toLight), 1.5) * (1.0 - pow(along, 1.5)));
  }
  // ...and the line of a blob with its own glass, in its own shade.
  glass = mix(glass, vec3(uBlobLine.w), smoothstep(-uBlobLine.x - aa, -uBlobLine.x + aa, dist) * uBlobLine.y * own);
  vec4 col = mix(outsideCol, vec4(clamp(glass, 0.0, 1.0), 1.0), mask * cover);
  // Front layer (selected labels) sits on the frosted pill and fades as the lens clears.
  vec4 fg = texture(uFront, gl_FragCoord.xy / uSize) * mask * cover * uFrost * step(0.5, uTextured);
  outColor = fg + col * (1.0 - fg.a);
}
`;function os(){let t=document.createElement("canvas"),e=t.getContext("webgl2",{alpha:!0,premultipliedAlpha:!0,antialias:!1,depth:!1,stencil:!1});if(!e)return null;let o=(n,r)=>{let d=e.createShader(n);return d?(e.shaderSource(d,r),e.compileShader(d),d):null},i=o(e.VERTEX_SHADER,es),a=o(e.FRAGMENT_SHADER,ns),l=e.createProgram();if(!i||!a||!l)return null;if(e.attachShader(l,i),e.attachShader(l,a),e.linkProgram(l),!e.getProgramParameter(l,e.LINK_STATUS)){for(let n of[i,a])e.getShaderParameter(n,e.COMPILE_STATUS)||console.warn("[liquid-glass] shader failed to compile",e.getShaderInfoLog(n));return null}e.useProgram(l),e.bindBuffer(e.ARRAY_BUFFER,e.createBuffer()),e.bufferData(e.ARRAY_BUFFER,new Float32Array([-1,-1,3,-1,-1,3]),e.STATIC_DRAW);let h=e.getAttribLocation(l,"a");e.enableVertexAttribArray(h),e.vertexAttribPointer(h,2,e.FLOAT,!1,0,0);let c=()=>{let n=document.createElement("canvas");return{canvas:n,ctx:n.getContext("2d")}},b=n=>{e.texParameteri(e.TEXTURE_2D,e.TEXTURE_WRAP_S,e.CLAMP_TO_EDGE),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_WRAP_T,e.CLAMP_TO_EDGE),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_MAG_FILTER,e.LINEAR),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_MIN_FILTER,n?e.LINEAR_MIPMAP_LINEAR:e.LINEAR)},y=n=>{let r=e.createTexture();return e.bindTexture(e.TEXTURE_2D,r),e.texImage2D(e.TEXTURE_2D,0,e.RGBA,1,1,0,e.RGBA,e.UNSIGNED_BYTE,new Uint8Array(4)),b(n),n&&e.generateMipmap(e.TEXTURE_2D),r},u=c(),x=(n,r,d,m)=>n.tex&&n.w===r&&n.h===d?(e.bindTexture(e.TEXTURE_2D,n.tex),!1):(n.tex&&e.deleteTexture(n.tex),n.tex=e.createTexture(),e.bindTexture(e.TEXTURE_2D,n.tex),b(m),e.texStorage2D(e.TEXTURE_2D,m?Math.floor(Math.log2(Math.max(r,d)))+1:1,e.RGBA8,r,d),n.w=r,n.h=d,!0),_=(n,r,d,m)=>{let v=r.width,g=r.height;if(x(n,v,g,d)&&(m=null),m&&u.ctx){let s=Math.min(v,Math.max(u.canvas.width,m.w)),M=Math.min(g,Math.max(u.canvas.height,m.h));(u.canvas.width!==s||u.canvas.height!==M)&&(u.canvas.width=s,u.canvas.height=M),m={x:Math.min(m.x,v-s),y:Math.min(m.y,g-M),w:s,h:M};let L=u.ctx;L.globalCompositeOperation="copy",L.imageSmoothingEnabled=!1,L.drawImage(r,m.x,m.y,m.w,m.h,0,0,m.w,m.h),e.texSubImage2D(e.TEXTURE_2D,0,m.x,g-m.y-m.h,e.RGBA,e.UNSIGNED_BYTE,u.canvas)}else m=null,e.texSubImage2D(e.TEXTURE_2D,0,0,0,e.RGBA,e.UNSIGNED_BYTE,r);return d&&e.generateMipmap(e.TEXTURE_2D),m??null},f=c(),k=c();if(!f.ctx||!k.ctx)return null;let N=12,A=new Map,G=0,B=(n,r)=>{let d=c();return d.canvas.width=n,d.canvas.height=r,d},S=(n,r,d,m)=>{let v=`${n}x${r}|${d}x${m}`,g=A.get(v);if(!g){if(A.size>=N){let s="",M=1/0;for(let[O,V]of A)V.used<M&&([s,M]=[O,V.used]);let L=A.get(s);for(let O of L?[L.back,L.front]:[])O&&(O.canvas.width=O.canvas.height=0);A.delete(s)}A.set(v,g={back:B(n,r),front:null,used:0})}return d&&!g.front&&(g.front=B(d,m)),g.used=++G,g},w={most:2},U=(n,r)=>{let d=n.refraction;if(!d||n.blob?.material||X(d.blurMix??1)<1)return 0;let m=Math.max(0,d.blur??0)*Math.min(1,Math.max(.05,n.tune?.frostEdge??1))*r;return m>0?X(Math.floor(Math.log2(m*.8)-.5),0,w.most):0},D=new Map,ce=c();if(!ce.ctx)return null;let Y=[],oe=new Map,te=.5,le=new Set,W=.25,T=2,ge=document.createElement("canvas"),j=ge.getContext("2d",{willReadFrequently:!0}),Q=n=>{if(!j)return null;let r=Math.max(1,Math.round(n.width*W)),d=Math.max(1,Math.round(n.height*W));return(ge.width<r||ge.height<d)&&(ge.width=Math.max(ge.width,r),ge.height=Math.max(ge.height,d)),j.globalCompositeOperation="copy",j.imageSmoothingQuality="high",j.drawImage(n,0,0,n.width,n.height,0,0,r,d),j.getImageData(0,0,r,d).data},J=(n,r)=>{if(n.length!==r.length)return!0;for(let d=0;d<n.length;d++)if(Math.abs(n[d]-r[d])>T)return!0;return!1},I,re=()=>{if(I!==void 0)return I;I=null;let n=o(e.FRAGMENT_SHADER,ts),r=e.createProgram(),d=e.createFramebuffer();return!n||!r||!d||(e.attachShader(r,i),e.attachShader(r,n),e.bindAttribLocation(r,h,"a"),e.linkProgram(r),!e.getProgramParameter(r,e.LINK_STATUS))?null:(e.useProgram(r),e.uniform1i(e.getUniformLocation(r,"uWas"),4),e.uniform1i(e.getUniformLocation(r,"uNext"),5),e.useProgram(l),I={program:r,at:e.getUniformLocation(r,"uMix"),fbo:d,sure:!1})},de=n=>{[n.pic,n.next]=[n.next,n.pic],n.since=0},je=(n,r,d,m)=>{let v=re();if(!v)return de(n);if(e.activeTexture(e.TEXTURE4),e.bindTexture(e.TEXTURE_2D,n.was.tex),e.activeTexture(e.TEXTURE5),e.bindTexture(e.TEXTURE_2D,n.next.tex),e.activeTexture(e.TEXTURE2),x(n.pic,n.w,n.h,!0),e.bindFramebuffer(e.FRAMEBUFFER,v.fbo),e.framebufferTexture2D(e.FRAMEBUFFER,e.COLOR_ATTACHMENT0,e.TEXTURE_2D,n.pic.tex,0),!v.sure&&(v.sure=!0,e.checkFramebufferStatus(e.FRAMEBUFFER)!==e.FRAMEBUFFER_COMPLETE))return e.bindFramebuffer(e.FRAMEBUFFER,null),I=null,de(n);e.viewport(0,0,n.w,n.h),e.useProgram(v.program),e.uniform4f(v.at,n.dx,n.dy,r,0),e.drawArrays(e.TRIANGLES,0,3),e.bindFramebuffer(e.FRAMEBUFFER,null),e.useProgram(l),e.viewport(0,0,d,m),e.generateMipmap(e.TEXTURE_2D)},Ge=400,nt=2e3,He=!1,Yt=!1,wt={back:y(!0),front:y(!1)};e.activeTexture(e.TEXTURE3),e.bindTexture(e.TEXTURE_2D,wt.front),e.activeTexture(e.TEXTURE0);let an=120,Ke={reach:48,after:600};e.pixelStorei(e.UNPACK_FLIP_Y_WEBGL,!0),e.pixelStorei(e.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!0),e.uniform1i(e.getUniformLocation(l,"uBack"),0),e.uniform1i(e.getUniformLocation(l,"uFront"),1),e.uniform1i(e.getUniformLocation(l,"uAround"),2);let sn={area:15e4,sigma:5,texel:2.5,most:3};e.uniform1i(e.getUniformLocation(l,"uFrostPic"),3);let Gt=e.getUniformLocation(l,"uFrostPass"),zt=0,he={tex:null,fbo:null,w:0,h:0,broken:!1},Cn=(n,r)=>{if(he.broken)return!1;if(he.tex&&he.w>=n&&he.h>=r)return!0;let d=Math.max(he.w,n),m=Math.max(he.h,r);return he.tex&&e.deleteTexture(he.tex),he.tex=e.createTexture(),e.activeTexture(e.TEXTURE3),e.bindTexture(e.TEXTURE_2D,he.tex),b(!1),e.texStorage2D(e.TEXTURE_2D,1,e.RGBA8,d,m),he.fbo??(he.fbo=e.createFramebuffer()),e.bindFramebuffer(e.FRAMEBUFFER,he.fbo),e.framebufferTexture2D(e.FRAMEBUFFER,e.COLOR_ATTACHMENT0,e.TEXTURE_2D,he.tex,0),he.broken=e.checkFramebufferStatus(e.FRAMEBUFFER)!==e.FRAMEBUFFER_COMPLETE,e.bindFramebuffer(e.FRAMEBUFFER,null),he.w=d,he.h=m,!he.broken},C=new Map,ln=n=>(C.has(n)||C.set(n,e.getUniformLocation(l,n)),C.get(n)??null),Fe=[],ot=[],Pt=[],R=(n,r,d,m,v)=>{ot.push(n),Pt.push(d===void 0?1:m===void 0?2:v===void 0?3:4),Fe.push(r,d??0,m??0,v??0)},be=new Map,Hn=()=>{for(let n=0;n<ot.length;n++){let r=n*4,d=Fe[r],m=Fe[r+1],v=Fe[r+2],g=Fe[r+3],s=be.get(ot[n]);if(s&&s[0]===d&&s[1]===m&&s[2]===v&&s[3]===g)continue;s?[s[0],s[1],s[2],s[3]]=[d,m,v,g]:be.set(ot[n],s=[d,m,v,g]);let M=ln(ot[n]);Pt[n]===1?e.uniform1f(M,d):Pt[n]===2?e.uniform2f(M,d,m):Pt[n]===3?e.uniform3f(M,d,m,v):e.uniform4f(M,d,m,v,g)}},fo=new WeakMap,lt=new Set,un=window.matchMedia("(prefers-reduced-motion: reduce)"),At=!1,cn=document.createElement("canvas");cn.width=cn.height=1;let xt=cn.getContext("2d",{willReadFrequently:!0}),dn=/^(?:#[0-9a-f]{3,8}|(?:rgba?|hsla?|hwb|lab|lch|oklab|oklch|color)\([^()]*\)|black|white|transparent)$/i,Ft=new Map,fn=n=>{if(!xt)return[1,1,1,1];let r=dn.test(n)&&!/currentcolor/i.test(n),d=r?Ft.get(n):void 0;if(d)return[d[0],d[1],d[2],d[3]];let m=document.createElement("span");m.style.color=n,document.body.appendChild(m);let v=getComputedStyle(m).color;m.remove(),xt.clearRect(0,0,1,1),xt.fillStyle=v,xt.fillRect(0,0,1,1);let[g,s,M,L]=xt.getImageData(0,0,1,1).data;return r&&(Ft.size>400&&Ft.clear(),Ft.set(n,[g/255,s/255,M/255,L/255])),[g/255,s/255,M/255,L/255]},me={x:0,y:0,active:!1,moved:!1,mix:0},Se={x:0,y:0,over:null,id:-1},Be=new Map,vt=!1,Je=n=>n.canvas.parentElement,$n=n=>!!n.blob&&Math.abs(Se.x-(n.sx-n.bodyX+n.blob.x))<=n.blob.hx&&Math.abs(Se.y-(n.sy+n.blob.y))<=n.blob.hy,Xn=(n,r)=>{if((Math.abs(Se.x-r.sx)>r.hx||Math.abs(Se.y-r.sy)>r.hy)&&!$n(r))return!1;if(r.free)return!0;let d=Je(n);return!!d&&Se.over instanceof Node&&d.contains(Se.over)&&!d.matches(':disabled, [data-disabled], [aria-disabled="true"]')},ho=n=>{let r=Je(n);for(let[d,m]of Be){let v=Je(d);if(d!==n&&!m.free&&d.visible&&r&&v&&v!==r&&r.contains(v)&&Xn(d,m))return!1}return!0},Vn=(n,r,d)=>{let m=Be.get(n);if(!m)return!1;let v=m.press||m.key,g=tt.on&&v?tt.press:0;if(d){let s=m.glow.x!==g;return m.glow.x=g,m.glow.v=0,s}return yt(m.glow,g,v?{omega:2*Math.PI/Math.max(tt.rise,.01),zeta:X(1-tt.riseBounce,.05,1)}:{omega:2*Math.PI/Math.max(tt.fade,.01),zeta:1},r)},we=":is([role=option],[role=menuitem],[data-glass-item],[data-glass-pick])",gt=new Map,$e=(n,r=!1)=>{if(r)return{...$e(n),...Za};if(n<=0)return lo;if(n>=1)return Ko;let d={...lo};for(let m of Object.keys(d))d[m]=Ye(lo[m],Ko[m],n);return d},hn=(n,r,d,m,v,g=!1,s=!1)=>{let M=Je(n);if(!M)return null;let L=gt.get(n);L||gt.set(n,L={glow:{x:0,v:0},spread:{x:0,v:0},x:0,y:0,hold:0,level:0,small:0,height:0,by:-1,key:!1,choice:!1,halo:!1,brief:!1});let O=M.getBoundingClientRect();L.glow.x<.08&&(L.spread.x=L.spread.v=0),L.x=r===void 0?0:X(r-(O.left+O.width/2),-O.width/2,O.width/2),L.y=d===void 0?0:X(d-(O.top+O.height/2),-O.height/2,O.height/2),L.choice=!!m,L.halo=g,L.brief=s,L.height=(m??v??M).offsetHeight,L.small=m?0:1-Ct(2,2.4,(v??M).offsetWidth/Math.max(L.height,1));let V=$e(L.small,L.brief);return L.level=Math.min(Math.max(L.glow.x,0)+(m?V.select:1),V.stack),L.hold=V.hold,ye(),L},mo=(n,r,d)=>{let m=gt.get(n);if(!m)return!1;if(d){let O=m.glow.x!==0;return m.glow.x=m.glow.v=m.spread.x=m.spread.v=m.hold=0,O}let v=m.by!==-1||m.key||m.hold>0,g=m.hold>0;m.hold=Math.max(0,m.hold-r);let s=$e(m.small,m.brief),M=yt(m.glow,v?m.level:0,{omega:v?s.riseSpeed:s.fadeSpeed,zeta:1},r),L=yt(m.spread,v||m.glow.x>.004?1:0,{omega:s.spreadSpeed,zeta:1},r);return g||M||L&&m.glow.x>.004},mn=n=>{let r=gt.get(n);if(!r||r.glow.x<=.004)return;let d=$e(r.small,r.brief),m=Math.max(.5,n.grow??1),v=X(r.spread.x),g=r.choice?d.selectReach+d.selectSpread*v:d.reach+d.spread*v;return{x:r.x/m,y:r.y/m,r:r.height*g,amount:Math.max(0,r.glow.x)*d.amount,blob:1,halo:r.halo?{around:"body",amount:d.halo}:void 0}},ft=new Map,qn=n=>{let r=ft.get(n);return r||ft.set(n,r={x:{x:0,v:0},y:{x:0,v:0},by:null,driftX:0,driftY:0,own:null,moved:"",scaled:""}),r},rt=(n,r)=>{let d=n.getBoundingClientRect();return{x:d.left+d.width/2-r.x.x,y:d.top+d.height/2-r.y.x}},Yn=(n,r)=>{r.by=null,n.held=!1},po=(n,r,d)=>{let m=ft.get(n);if(!m&&n.grow===void 0)return!1;let v=Je(n);if(!v)return!1;let g=m??qn(n);g.by&&(n.pull!==!0||!_e.on)&&Yn(n,g);let s=1,M=1,L=!1;if(d)g.x.x=g.x.v=g.y.x=g.y.v=g.driftX=g.driftY=0;else if(g.by||g.x.x!==0||g.y.x!==0||g.x.v!==0||g.y.v!==0||g.driftX!==0||g.driftY!==0){let ie=Math.max(v.offsetWidth,1),ee=Math.max(v.offsetHeight,1),fe=Math.max(ie,ee),ve=fe<=_e.smallUntil,$=0,Z=0,H=g.by;if(H){let ke=rt(v,g),bt=ve?H.nowX-H.x-(ke.x-H.cx):H.nowX-X(H.nowX,ke.x-ie/2,ke.x+ie/2),Et=ve?H.nowY-H.y-(ke.y-H.cy):H.nowY-X(H.nowY,ke.y-ee/2,ke.y+ee/2),_t=ve?_e.smallReach+_e.smallReachPerPx*fe:Math.min(_e.reachMax,_e.reach+_e.reachPerPx*fe);$=Zr(bt,_t,_e.resistance),Z=Zr(Et,_t,_e.resistance),r>0&&(g.driftX+=((ke.x-H.lastX)/r-g.driftX)*Math.min(1,r*_e.driftIn),g.driftY+=((ke.y-H.lastY)/r-g.driftY)*Math.min(1,r*_e.driftIn)),H.lastX=ke.x,H.lastY=ke.y}else g.driftX=Math.abs(g.driftX)<1?0:g.driftX*Math.exp(-r*_e.driftOut),g.driftY=Math.abs(g.driftY)<1?0:g.driftY*Math.exp(-r*_e.driftOut);let pe=H?{omega:2*Math.PI/(_e.follow+_e.followPerPx*H.size),zeta:1}:{omega:2*Math.PI/_e.release,zeta:1-_e.releaseBounce},Ie=yt(g.x,$,pe,r),Ue=yt(g.y,Z,pe,r),We=ve?_e.smallStretchMax:_e.stretchMax,q=(ke,bt,Et)=>Math.min(We,_e.stretch*Math.abs(ke.x)/bt+_e.stretchPerSpeed*Math.abs(ke.v)+_e.stretchPerDrift*Math.abs(Et)),Ce=q(g.x,ie,g.driftX),St=q(g.y,ee,g.driftY);s=(1+Ce)/Math.sqrt(1+St),M=(1+St)/Math.sqrt(1+Ce),L=!!H||Ie||Ue||g.driftX!==0||g.driftY!==0}let O=Math.abs(g.x.x)>.01||Math.abs(g.y.x)>.01,V=`${g.x.x.toFixed(3)}px`,K=`${g.y.x.toFixed(3)}px`,p=O?g.own?`calc(${g.own[0]} + ${V}) calc(${g.own[1]??"0px"} + ${K})`:`${V} ${K}`:"",F=n.grow??1,z=Math.abs(s-1)<1e-4&&Math.abs(M-1)<1e-4,P=z?F===1?"":F.toFixed(4):`${(F*s).toFixed(5)} ${(F*M).toFixed(5)}`;(p!==g.moved||P!==g.scaled)&&(L=!0),p!==g.moved&&(v.style.translate=g.moved=p),P!==g.scaled&&(v.style.scale=g.scaled=P);let se=n.pulled??(n.pulled={x:0,y:0,sx:1,sy:1});return se.x=O?g.x.x:0,se.y=O?g.y.x:0,se.sx=z?1:s,se.sy=z?1:M,L},jn=n=>{let r=me.x-n.screenX,d=me.y-n.screenY,m=Math.hypot(r,d),v=n.cursorLight?me.mix:0;return{aim:v>0&&m>.5?Math.round(Math.atan2(d,r)*(360/Math.PI))*Math.PI/360:-Math.PI/2,mix:v}},Kn=(n,r)=>{let d=tt.on&&r.pointerLight!==!1?X(n.glow.x):0;if(d<=0)return null;let m=.2126*r.surface[0]+.7152*r.surface[1]+.0722*r.surface[2],v=n.onBlob&&n.blob?Math.max(n.blob.hx,n.blob.hy):Math.max(r.hx,r.hy),g=X(tt.size*2*v,tt.sizeMin,Math.max(tt.sizeMin,tt.sizeMax));return[n.x,n.y,g,d*X(Ye(tt.strengthDark,tt.strength,Ct(.25,.6,m)))]},ae=4,at=Array.from({length:ae},(n,r)=>["uNear","uNearShape","uNearTint","uNearLine","uNearLook","uNearShade","uNearMirror","uNearGlow","uNearLight"].map(d=>`${d}[${r}]`)),Oe=Array.from({length:ae},(n,r)=>`uNearPair[${r}]`),Ee=at[0].length*4+2,Xe=n=>n.refraction?n.strength*Math.max(0,n.tune?.mirror??1)*X((1-n.refraction.frost)/.4):0,st=n=>{let r=n.reflection?X(n.reflection.height*ue.reach,ue.reachMin,Math.max(ue.reachMin,ue.reachMax)):0;return{deep:Math.max(.01,ue.depth)*Math.max(1,Math.min(n.hx,n.hy,r||1/0)),reach:Xe(n)>0&&n.reflection?r:0,soft:Math.max(0,ue.soft)*r}},Te=new Map,It=new Set,Nt=!1,Ln=(n,r)=>{let d=Je(n);if(!d||!r||r.width<2||r.height<2)return null;let m=r.scale&&r.scale>0?r.scale:1,v=Math.max(0,Math.min(r.radius,r.hx-.5,r.hy-.5)),g=r.refraction?(r.band??0)*r.unit:0;return{v:n,m:r,host:d,g:m,sx:r.screenX,sy:r.screenY,x:r.screenX+r.bodyX*m,y:r.screenY,hx:Math.max(r.hx,.5*r.unit)*m,hy:Math.max(r.hy,.5*r.unit)*m,r:v*m,fr:Math.min(Math.max(v,g),Math.max(0,Math.min(r.hx,r.hy)-.5))*m,rest:Wn*r.unit*m,du:r.unit*m}},Bn=n=>Number.parseInt(getComputedStyle(n).zIndex)||0,Ze=(n,r,d,m,v)=>{let g=1/n.du,s=r.m,M=s.refraction,L=s.border?Math.max(0,s.borderWidth??1):0,O=s.border??s.color;v.push((r.x-n.sx)*g,(r.y-n.sy)*g,r.hx*g,r.hy*g),v.push(r.r*g,r.fr*g,Math.max(d*g,.001),Math.max(s.bevel,2)*r.du*g),v.push(s.color[0],s.color[1],s.color[2],M?X(M.frost):0),v.push(O[0],O[1],O[2],L>0?X(s.borderAlpha??1):0),v.push((M?.refract??0)*r.du*g,M?1:0,L*r.g*g,jn(s).aim),v.push(s.shadow*s.strength,s.shadowSoftness*r.du*g,s.shadowOffset*r.du*g,r.du*g);let V=st(s),K=Xe(n.m);v.push(V.deep*r.g*g,V.reach*r.g*g,V.soft*r.g*g,K>0?Xe(s)/K:0);let p=s.glow??mn(r.v);p?v.push((r.sx+p.x*r.g-n.sx)*g,(r.sy+p.y*r.g-n.sy)*g,p.r*r.g*g,Math.max(0,p.amount)):v.push(0,0,1,0);let F=Be.get(r.v),z=F?Kn(F,s):null;z?v.push((r.sx+z[0]*r.g-n.sx)*g,(r.sy+z[1]*r.g-n.sy)*g,z[2]*r.g*g,z[3]):v.push(0,0,1,0);let[P,se]=[Bn(n.host),Bn(r.host)];v.push((P!==se?se>P:n.host.compareDocumentPosition(r.host)&Node.DOCUMENT_POSITION_FOLLOWING)?1:0,m)},ht=n=>{let r=[],d=new Set;for(let s of lt){if(s.button!==!0||!s.visible)continue;d.add(s);let M=n.get(s);M===void 0&&n.set(s,M=s.lens(!1));let L=Ln(s,M);L&&r.push(L)}It=d;let m=new Set,v=new Set,g=new Set;for(let s of r){let M=[];for(let p of r){if(p===s||s.host.contains(p.host)||p.host.contains(s.host))continue;let F=Jo(Math.min(s.rest,p.rest));if(F<=0)continue;let z=Math.max(Math.abs(p.x-s.x)-s.hx-p.hx,Math.abs(p.y-s.y)-s.hy-p.hy),P=F*(1-Ct(.5,1,z/F));P>.05&&M.push({b:p,gap:z,k:P,join:(1-Ct(F/4,F/2,z))*X(Ot.light)})}M.sort((p,F)=>p.gap-F.gap);let L=[],O=[];for(let{b:p,k:F,join:z}of M.slice(0,ae))Ze(s,p,F,z,L),O.push(p.host);let V=Te.get(s.v);((V?.length??0)!==L.length||L.some((p,F)=>p!==V[F]))&&m.add(s.v),L.length?(Te.set(s.v,L),g.add(s.v)):Te.delete(s.v);let K=s.v.near??[];(K.length!==O.length||O.some(p=>!K.includes(p)))&&(s.v.near=O.length?O:void 0,v.add(s.v))}for(let s of[...Te.keys()])g.has(s)||(Te.delete(s),m.add(s));return{changed:m,regrouped:v}},Ut={grain:32,most:.85},Pn=(n,r,d,m,v,g)=>{let s=r.refraction;if(!s?.part||g||(s.blur??0)>0||(s.radial??0)>0||s.bezel&&s.bezel.depth>0||s.magnify<=-1||r.blob||r.droplet&&r.droplet.r>0||r.droplets?.length||n.button===!0&&Ot.on&&Te.get(n)?.length)return null;let M=r.unit,L=s.magnify>=0?1:1/(1+s.magnify),O=Math.max(r.hx,M/2)+2,V=Math.max(r.hy,M/2)+2,K=Math.abs(s.refract)*(1+.35*Math.abs(s.dispersion))*M,p=Math.max(s.blurCenter,s.blurEdge)+Math.log2(Math.max(M*d/2.27,.001)),F=2**(Math.ceil(Math.max(p,0))+2)+4,z=(fe,ve,$)=>{let Z=Math.max(0,Math.floor(X(fe*d,0,$)-F)),H=Math.min($,Math.ceil(X(ve*d,0,$)+F)),pe=Math.min($,Math.ceil((H-Z)/Ut.grain)*Ut.grain);return[Math.max(0,Math.min(Z,$-pe)),pe]},[P,se]=z(r.cx+Math.min(0,L*(r.bodyX-O))-K,r.cx+Math.max(0,L*(r.bodyX+O))+K,m),[ie,ee]=z(r.cy-L*V-K,r.cy+L*V+K,v);return se*ee<Ut.most*m*v?{x:P,y:ie,w:se,h:ee}:null},An=(n,r)=>!n||!!r&&n.x<=r.x&&n.y<=r.y&&n.x+n.w>=r.x+r.w&&n.y+n.h>=r.y+r.h,xe={pad:3,most:.85},ut=(n,r,d,m,v,g)=>{if(v||g||n.blob||n.droplet&&n.droplet.r>0||n.droplets?.length)return null;let s=n.unit,M=Math.max(n.hx/s,.5),L=Math.max(n.hy/s,.5),O=M,V=L,K=L;if(n.shadow*n.strength>0){let fe=n.shadowSoftness,ve=n.shadowOffset;if(!(fe>0)||!Number.isFinite(ve))return null;O=M+1.5*fe,V=L+Math.max(0,fe-ve,1.5*fe-1.6*ve),K=L+Math.max(0,fe+ve,1.5*fe+1.6*ve)}let p=s*r,F=(n.cx+n.bodyX)/s,z=n.cy/s,P=Math.max(0,Math.floor((F-O)*p)-xe.pad),se=Math.min(d,Math.ceil((F+O)*p)+xe.pad),ie=Math.max(0,Math.floor((z-V)*p)-xe.pad),ee=Math.min(m,Math.ceil((z+K)*p)+xe.pad);return se>P&&ee>ie&&(se-P)*(ee-ie)<xe.most*d*m?{x:P,y:ie,w:se-P,h:ee-ie}:null},pn=(n,r,d,m,v=!1,g=!1)=>{let s=m!==void 0?m:n.lens(r),M=fo.get(n);if(M||fo.set(n,M={sent:[],box:""}),!s||s.width<2||s.height<2){n.ctx.clearRect(0,0,n.canvas.width,n.canvas.height),M.sent.length=0;return}let L=`${s.left}|${s.top}|${s.width}|${s.height}`;if(L!==M.box){M.box=L;let E=n.canvas.style;E.left=`${s.left}px`,E.top=`${s.top}px`,E.width=`${s.width}px`,E.height=`${s.height}px`}let O=Math.min(window.devicePixelRatio||1,2),V=Math.max(2,Math.round(s.width*O)),K=Math.max(2,Math.round(s.height*O));(n.canvas.width!==V||n.canvas.height!==K)&&(n.canvas.width=V,n.canvas.height=K,M.sent.length=0);let p=s.unit,F=s.refraction,z=!0,P,se,ie=!!F&&F.paint.length>1,ee=U(s,O),fe=F?.part?Pn(n,s,O,V,K,ee):null;if(F){P=D.get(n),P||D.set(n,P={back:{tex:null,w:0,h:0},front:{tex:null,w:0,h:0},w:0,h:0,skip:0,at:0,held:null,near:-1/0});let E=performance.now(),et=P.w===V&&P.h===K&&P.skip===ee,Ve=An(P.held,fe);me.active&&Math.abs(me.x-s.screenX)<=s.width/2+Ke.reach&&Math.abs(me.y-s.screenY)<=s.height/2+Ke.reach&&(P.near=E);let dt=g&&E-P.near>Ke.after;if(z=!d&&et&&Ve&&(v||dt||E-P.at<an),!z){let kt=ee?Math.max(2,Math.ceil(V/2**ee)):V,Rt=ee?Math.max(2,Math.ceil(K/2**ee)):K,Ae=S(kt,Rt,ie?V:0,ie?K:0);Ae.back.ctx.setTransform(1,0,0,1,0,0),Ae.back.ctx.clearRect(0,0,kt,Rt),ee?Ae.back.ctx.setTransform(kt/s.width,0,0,Rt/s.height,0,0):Ae.back.ctx.setTransform(O,0,0,O,0,0),ie&&Ae.front&&(Ae.front.ctx.setTransform(1,0,0,1,0,0),Ae.front.ctx.clearRect(0,0,V,K),Ae.front.ctx.setTransform(O,0,0,O,0,0)),z=F.paint(Ae.back.ctx,(Ae.front??k).ctx)===!1&&et&&Ve,z||(se=Ae,P.w=V,P.h=K,P.skip=ee,P.at=E)}}Fe.length=ot.length=Pt.length=0;let ve=F?X((1-F.frost)/.4):0,$=s.strength*Math.max(0,s.tune?.mirror??1)*ve,Z=$>.001?s.reflection:void 0;if(r&&s.reflection&&!Z){let E=oe.get(n);E&&(E.due=!0)}let H,pe=!1,Ie,Ue=-1;if(Z){let E=oe.get(n);E||(ue.fade>0&&re(),oe.set(n,E={pic:{tex:null,w:0,h:0},was:{tex:null,w:0,h:0},next:{tex:null,w:0,h:0},since:0,over:0,even:!1,dx:0,dy:0,glance:null,w:0,h:0,at:0,left:0,top:0,reach:0,due:!0,timer:0,busy:!1})),Ie=E;let et=E,Ve=X(Z.height*ue.reach,ue.reachMin,Math.max(ue.reachMin,ue.reachMax)),dt=Math.max(2,Math.ceil((s.width+2*Ve)*te)),kt=Math.max(2,Math.ceil((s.height+2*Ve)*te)),Rt=performance.now();if((r||Z.live&&d||E.w!==dt||E.h!==kt||E.reach!==Ve)&&(E.due=!0),!(E.due&&E.w&&n.around==="moving"&&!Z.live)){if(E.due&&E.w&&He&&!Z.live&&Rt-E.at<nt)E.busy=!0;else if(E.due&&E.w&&Rt-E.at<Ge)E.timer||(E.timer=window.setTimeout(()=>{et.timer=0,oe.get(n)===et&&(n.repaint=!0,ye())},Ge-(Rt-E.at)));else if(E.due){E.due=!1,(ce.canvas.width!==dt||ce.canvas.height!==kt)&&(ce.canvas.width=dt,ce.canvas.height=kt);let Ae=ce.ctx;Ae.setTransform(1,0,0,1,0,0),Ae.clearRect(0,0,dt,kt),Ae.setTransform(te,0,0,te,Ve*te,Ve*te),Z.paint(Ae,Ve),H=E,E.since&&Rt-E.since>=E.over&&de(E);let sr=Math.max(0,Z.live?Math.min(ue.fade,Ge):ue.fade),ir=E.pic.tex!==null&&E.w===dt&&E.h===kt&&E.reach===Ve,Bo=sr>0?Q(ce.canvas):null;ir&&Bo&&E.glance&&J(Bo,E.glance)&&re()?(pe=!0,E.since=Rt,E.over=sr,E.even=!!Z.live,E.dx=(s.left-E.left)*te/dt,E.dy=-(s.top-E.top)*te/kt):ir||(E.since=0),E.glance=Bo,E.w=dt,E.h=kt,E.at=Rt,E.left=s.left,E.top=s.top,E.reach=Ve,Y.push(E),z=!1}}if(E.since){z=!1;let Ae=(Rt-E.since)/E.over;Ue=Ae>=1?1:E.even?Ae:.5-.5*Math.cos(Math.PI*Ae),Ae<1&&le.add(n)}R("uAroundBox",(E.left-s.left-E.reach)/p,(E.top-s.top-E.reach)/p,E.w/te/p,E.h/te/p),R("uAroundScale",te*p),R("uReach",Ve/p)}else R("uAroundBox",0,0,1,1),R("uAroundScale",1),R("uReach",0);R("uTextured",F?1:0),R("uRefract",F?.refract??0),R("uMag",F?.magnify??0),R("uDisp",F?.dispersion??0),R("uBlurCenter",F?.blurCenter??0),R("uBlurEdge",F?.blurEdge??0),R("uBlurShift",Math.log2(Math.max(p*O/2.27,.001))),R("uFrost",F?.frost??0),R("uBackSkip",ee),R("uFrostBlur",Math.max(0,F?.blur??0)/p),R("uFrostMix",X(F?.blurMix??1));let We=Math.max(0,F?.radial??0);R("uRadial",We*window.innerWidth/p,We*window.innerHeight/p);let q=F?.bezel&&F.bezel.depth>0?F.bezel:void 0;R("uBezel",q?q.depth/p:0,q?q.bend/p:0,q?X(q.zoom??1,.25,8):1,q?Math.max(0,q.split??0):0),R("uBezelShine",q?X(q.shine??0):0),R("uCssPx",1/p),R("uSize",V,K),R("uRoom",Math.max(0,s.room?.x??0)*O,Math.max(0,s.room?.top??0)*O),R("uUnit",p*O),R("uDevicePx",1/(p*O)),R("uCenter",s.cx/p,s.cy/p),R("uHalf",Math.max(s.hx/p,.5),Math.max(s.hy/p,.5));let Ce=Math.max(0,Math.min(s.radius,s.hx-.5,s.hy-.5)/p);R("uRadius",Ce);let St=F?q?q.depth/p:s.band??0:0;R("uBand",St);let ke=E=>Math.min(Math.max(E,St),Math.max(0,(Math.min(s.hx,s.hy)-.5)/p));R("uFieldRadius",ke(Ce));let[bt,Et,_t,yn]=s.corners?s.corners.map(E=>Math.max(0,Math.min(E,s.hx-.5,s.hy-.5)/p)):[Ce,Ce,Ce,Ce];R("uCorners",bt,Et,_t,yn),R("uFieldCorners",ke(bt),ke(Et),ke(_t),ke(yn)),R("uBodyX",s.bodyX/p),R("uDrop",(s.droplet?.x??0)/p,(s.droplet?.r??0)/p,(s.droplet?.k??0)/p);let Ht=s.droplets,eo=Ht?Math.min(Qr.length,Ht.length):0;R("uDropCount",eo);for(let E=0;E<eo;E++)R(Qr[E],Ht[E].x/p,Ht[E].y/p,Ht[E].r/p,Ht[E].k/p);let Pe=s.blob;R("uBlob",(Pe?.x??0)/p,(Pe?.y??0)/p,(Pe?.hx??0)/p,(Pe?.hy??0)/p),R("uBlobShape",(Pe?.r??0)/p,(Pe?.k??0)/p),R("uBlobNeck",(Pe?.neck?.x??0)/p,(Pe?.neck?.w??0)/p),R("uBlobFade",Pe?.fade?.amount??0,Pe?.fade?.reach??.5);let mt=Pe?.material;R("uBlobMat",X(mt?.frost??0),Math.max(0,mt?.blur??0)/p,Math.max(.05,mt?.bendCurve??1.6),.35*Math.max(.05,mt?.bendDepth??1)),R("uBlobLine",Math.max(0,mt?.borderWidth??0)/p,X(mt?.borderAlpha??0),mt?1:0,X(mt?.borderShade??1));let Ne=mt?.color??s.color;R("uBlobLook",Ne[0],Ne[1],Ne[2],Math.max(0,mt?.saturation??s.tune?.saturation??1)),R("uBevel",Math.max(s.bevel,2));let Me=s.tune??{};R("uRim",.55*s.strength*(Me.rim??1)),R("uCaustic",.08*s.strength*(Me.caustic??1)),R("uInner",.1*s.strength*(Me.inner??1)),R("uTopRefl",.3*s.strength*(Me.reflection??1)),R("uTopBase",.02*s.strength*(Me.reflection??1)),R("uRimWidth",Math.max(.05,Me.rimWidth??1)),R("uFresnel",.02*(Me.fresnel??1));let wn=s.reflection?X(s.reflection.height*ue.reach,ue.reachMin,Math.max(ue.reachMin,ue.reachMax)):0,On=Math.max(.01,ue.depth)*Math.max(1,Math.min(s.hx,s.hy,wn||1/0))/p;R("uMirror",X(ue.line)*$,ue.band*$,On,X(ue.dim)),R("uSoft",Math.max(0,ue.soft)*wn/p);let to=Math.max(ue.near+ue.mid+ue.far,.001);R("uSeen",ue.near/to,ue.mid/to,ue.far/to,Math.max(0,ue.gain)),R("uBounce",Math.max(0,ue.bounce),X(ue.tint)*ve),R("uFall",Math.max(.05,ue.fall)),R("uUnder",Math.max(0,ue.under),Math.max(ue.under+.001,ue.underFull)),R("uBendCurve",Math.max(.05,Me.bendCurve??1.6)),R("uEdgeBand",.35*Math.max(.05,Me.bendDepth??1)),R("uSaturation",Math.max(0,Me.saturation??1)),R("uFrostEdge",Math.max(.05,Me.frostEdge??1)),R("uShadow",s.shadow*s.strength),R("uShadowSoft",s.shadowSoftness),R("uShadowOffset",s.shadowOffset),R("uShadowFlush",s.shadowFlush?1:0),R("uSurface",...s.surface),R("uColor",...s.color),R("uEdgeClear",s.edgeClear),R("uBorder",...s.border??s.color);let Zt=s.outline&&s.outline.alpha>0?Math.max(0,s.outline.width):0;R("uBorderWidth",s.border?(Math.max(0,s.borderWidth??1)+Zt)/p:0),R("uOutline",...s.outline?.color??s.color,Zt?X(s.outline.alpha):0),R("uOutlineWidth",Zt/p),R("uBorderAlpha",X(s.borderAlpha??1));let{aim:Qt,mix:$t}=jn(s);R("uLightDir",Math.cos(Qt),Math.sin(Qt)),R("uLightMix",$t);let De=s.glow??mn(n);R("uGlow",(De?.x??0)/p,(De?.y??0)/p,(De?.r??0)/p,Math.max(0,De?.amount??0)),R("uGlowHalo",De?.halo?De.halo.around==="blob"&&Pe?2:1:0,X(De?.halo?.amount??0)),R("uGlowBlob",X(De?.blob??1));let Re=Be.get(n),xn=s.lightOf&&s.lightOf!==n?Be.get(s.lightOf):void 0;if(xn)Re={...xn,x:xn.x+xn.sx-xn.bodyX-s.screenX,y:xn.y+xn.sy-s.screenY};else if(tt.on&&s.pointerLight!==!1){if(!Re){let et=Je(n);Re={glow:{x:0,v:0},x:0,y:0,press:!1,key:!1,free:!!et&&getComputedStyle(et).pointerEvents==="none",sx:0,sy:0,hx:0,hy:0,bodyX:0,blob:null,onBlob:!1},Be.set(n,Re)}Re.sx=s.screenX+s.bodyX,Re.sy=s.screenY,Re.hx=s.hx,Re.hy=s.hy,Re.bodyX=s.bodyX,Re.blob=Pe?{x:Pe.x,y:Pe.y,hx:Pe.hx,hy:Pe.hy}:null;let E=Re.press||Se.id!==-1&&Xn(n,Re)&&ho(n);E!==Re.press&&(vt=!0,E&&(Re.x=Se.x-s.screenX,Re.y=Se.y-s.screenY,Re.onBlob=$n(Re)&&(Math.abs(Se.x-Re.sx)>Re.hx||Math.abs(Se.y-Re.sy)>Re.hy))),Re.press=E}let no=Re?Kn(Re,s):null;no?R("uLight",no[0]/p,no[1]/p,no[2]/p,no[3]):R("uLight",0,0,1,0);let en=n.button===!0&&Ot.on?Te.get(n):void 0,bo=en?Math.min(ae,en.length/Ee):0;R("uNearCount",bo),bo&&R("uNearFade",Math.max(.01,Ot.lightFade));for(let E=0;E<bo;E++){let et=at[E];for(let Ve=0;Ve<et.length;Ve++){let dt=E*Ee+Ve*4;R(et[Ve],en[dt],en[dt+1],en[dt+2],en[dt+3])}R(Oe[E],en[E*Ee+Ee-2],en[E*Ee+Ee-1])}if(z&&M.sent.length===Fe.length&&Fe.every((E,et)=>E===M.sent[et]))return;M.sent=Fe.slice(),(t.width<V||t.height<K)&&(t.width=Math.max(t.width,V),t.height=Math.max(t.height,K)),e.viewport(0,0,V,K),e.activeTexture(e.TEXTURE0),P&&se?P.held=_(P.back,se.back.canvas,!0,fe):e.bindTexture(e.TEXTURE_2D,P?.back.tex??wt.back),e.activeTexture(e.TEXTURE1),P&&se?.front&&ie?_(P.front,se.front.canvas,!1):e.bindTexture(e.TEXTURE_2D,ie&&P?.front.tex||wt.front),H&&pe?([H.pic,H.was]=[H.was,H.pic],e.activeTexture(e.TEXTURE5),_(H.next,ce.canvas,!0)):H&&(e.activeTexture(H.since?e.TEXTURE5:e.TEXTURE2),_(H.since?H.next:H.pic,ce.canvas,!0)),Ie?.since&&(Ue>=1?de(Ie):je(Ie,Ue,V,K)),e.activeTexture(e.TEXTURE2),e.bindTexture(e.TEXTURE_2D,Ie?.pic.tex||wt.back),Hn();let or=F&&!Pe?.material?Math.max(0,F.blur??0)*Math.min(1,Math.max(.05,Me.frostEdge??1))*O:0,Xt=or>=sn.sigma&&4*s.hx*s.hy*O*O>=sn.area?Math.min(sn.most,Math.floor(or/sn.texel)):0,rr=Xt>=2?Math.ceil(V/Xt)+1:0,ar=Xt>=2?Math.ceil(K/Xt)+1:0;if(Xt>=2&&Cn(rr,ar)){let E=1/(Xt*he.w),et=1/(Xt*he.h);e.activeTexture(e.TEXTURE3),e.bindTexture(e.TEXTURE_2D,wt.front),e.bindFramebuffer(e.FRAMEBUFFER,he.fbo),e.invalidateFramebuffer(e.FRAMEBUFFER,[e.COLOR_ATTACHMENT0]),e.viewport(0,0,rr,ar),e.uniform4f(Gt,1,Xt,E,et),e.drawArrays(e.TRIANGLES,0,3),e.bindFramebuffer(e.FRAMEBUFFER,null),e.viewport(0,0,V,K),e.bindTexture(e.TEXTURE_2D,he.tex),e.uniform4f(Gt,2,Xt,E,et),zt=2}else zt&&(e.uniform4f(Gt,0,1,0,0),zt=0);let it=ut(s,O,V,K,bo,!!De?.halo);it&&(e.enable(e.SCISSOR_TEST),e.scissor(it.x,K-it.y-it.h,it.w,it.h)),e.drawArrays(e.TRIANGLES,0,3),n.ctx.clearRect(0,0,V,K),it?(e.disable(e.SCISSOR_TEST),n.ctx.drawImage(t,it.x,t.height-K+it.y,it.w,it.h,it.x,it.y,it.w,it.h)):n.ctx.drawImage(t,0,t.height-K,V,K,0,0,V,K),n.drawn?.()},jt=new Set,ct=n=>{let r=!1;for(let d of[...jt])d(n)?r=!0:jt.delete(d);return r},gn=!1,bn=0,go=n=>{let r=bn?Math.min((n-bn)/1e3,.03333333333333333):.016666666666666666;bn=n,gn=ct(r),gn?requestAnimationFrame(go):bn=0},Fn=()=>{gn||!jt.size||(gn=!0,requestAnimationFrame(go))},Kt=0,Wt=0,Jn=n=>{if(Kt=0,At)return;let r=Wt?Math.min((n-Wt)/1e3,1/30):1/60;Wt=n;let d=un.matches,m=me.active&&!d?1:0,v=me.mix;me.mix+=(m-me.mix)*Math.min(1,r*6),Math.abs(me.mix-m)<.002&&(me.mix=m);let g=me.moved||me.mix!==v;me.moved=!1;let s=me.mix!==m;He=Yt||s,ct(r)&&(s=He=!0);let M=Ot.on;if(!M&&Te.size){for(let p of Te.keys())p.near=void 0,p.dirty=!0;Te.clear()}let L=[],O=!1,V=!1,K=Nt;Nt=!1;for(let p of lt){let F=p.step(r,d),z=po(p,r,d),P=F||z,se=Vn(p,r,d),ie=mo(p,r,d),ee=se||ie;(P||ee)&&(s=He=!0);let fe=M&&p.button===!0;fe&&p.visible!==It.has(p)&&(K=!0);let ve=le.delete(p);if(!p.visible)continue;let $=p.repaint===!0;if(p.around==="changed"){let Z=oe.get(p);Z&&O?V=!0:(p.around=void 0,Z&&(O=ve=Z.due=!0))}if(P||ee||p.dirty||$||g||ve){let Z=!(P||ee||p.dirty||$||g),H=p.dirty;p.dirty=!1,p.repaint=!1;let pe=!(P||ee||H||$);fe?L.push({v:p,refresh:H,repaint:P||H||$,kept:Z,lightOnly:pe}):pn(p,H,P||H||$,void 0,Z,pe)}}if(M&&(L.length||K)){let p=new Map;for(let P of L)p.set(P.v,P.v.lens(P.refresh));let{changed:F,regrouped:z}=ht(p);for(let P of L)pn(P.v,P.refresh,P.repaint||z.has(P.v),p.get(P.v),P.kept,P.lightOnly&&!F.has(P.v)&&!z.has(P.v));for(let P of F)P.visible&&!L.some(se=>se.v===P)&&pn(P,!1,z.has(P),p.get(P))}if(vt&&(s=!0),vt=!1,s)for(let p of Y)p.busy=!0;if(Y.length=0,Yt=s,s)ye();else{Kt||(Wt=0);let p=!1;for(let[F,z]of oe)z.busy&&(z.busy=!1,z.due=!0,z.at=0,F.repaint=!0,p=!0);p&&ye()}(le.size||V)&&ye()},ye=()=>{!Kt&&!At&&(Kt=requestAnimationFrame(Jn))},_n=()=>{for(let n of lt)n.dirty=!0;ye()},Le=120,ze={at:0,timer:0,boxes:new Set,beside:new Set},Mt=()=>{let n=Le-(performance.now()-ze.at);if(n>1){ze.timer=window.setTimeout(Mt,n);return}ze.timer=0,ze.boxes.clear();let r=!1;for(let d of ze.beside)lt.has(d)&&(d.around="changed",r=!0);ze.beside.clear(),r&&ye()};window.addEventListener("scroll",n=>{let r=n.target instanceof Element?n.target:null;if(!(!r||!oe.size)){if(!ze.boxes.has(r)){ze.boxes.add(r);let d;for(let[m,v]of oe){if(!m.visible||!v.w||ze.beside.has(m)||r.contains(m.canvas))continue;d??(d=r.getBoundingClientRect());let g=m.canvas.getBoundingClientRect();d.right>g.left-v.reach&&d.left<g.right+v.reach&&d.bottom>g.top-v.reach&&d.top<g.bottom+v.reach&&(ze.beside.add(m),m.around="moving")}}ze.at=n.timeStamp,ze.timer||(ze.timer=window.setTimeout(Mt,Le))}},{passive:!0,capture:!0}),window.addEventListener("pointermove",n=>{n.pointerType==="mouse"&&(me.x=n.clientX,me.y=n.clientY,me.active=!0,me.moved=!0,ye())},{passive:!0}),document.documentElement.addEventListener("pointerleave",()=>{me.active=!1,me.moved=!0,ye()}),window.addEventListener("pointerdown",n=>{if(!_e.on||n.button!==0||un.matches||!(n.target instanceof Node)||jo.has(n))return;let r=null,d=null;for(let g of lt){let s=Je(g);if(!(g.pull!==!0||!s||!s.contains(n.target)||s.matches(':disabled, [data-disabled], [aria-disabled="true"]'))){if(ft.get(g)?.by)return;(!d||d.contains(s))&&(r=g,d=s)}}if(!r||!d)return;let m=qn(r);if(!m.moved){let g=getComputedStyle(d).translate;m.own=!g||g==="none"?null:g.split(" ")}let v=rt(d,m);m.by={id:n.pointerId,x:n.clientX,y:n.clientY,nowX:n.clientX,nowY:n.clientY,cx:v.x,cy:v.y,lastX:v.x,lastY:v.y,size:Math.max(d.offsetWidth,d.offsetHeight)},m.driftX=m.driftY=0,r.held=!0,ye()},{passive:!0,capture:!0}),window.addEventListener("pointermove",n=>{for(let r of ft.values())r.by?.id===n.pointerId&&(r.by.nowX=n.clientX,r.by.nowY=n.clientY,ye())},{passive:!0,capture:!0});let Qe=n=>{for(let[r,d]of ft)d.by?.id===n.pointerId&&(Yn(r,d),ye())};window.addEventListener("pointerup",Qe,{passive:!0,capture:!0}),window.addEventListener("pointercancel",Qe,{passive:!0,capture:!0});let Zn=()=>{me.moved=!0,ye()};window.addEventListener("pointermove",n=>{!tt.on||n.pointerId!==Se.id||(Se.x=n.clientX,Se.y=n.clientY,Se.over=n.target,Zn())},{passive:!0,capture:!0}),window.addEventListener("pointerdown",n=>{!tt.on||n.button!==0||jo.has(n)||(Se.x=n.clientX,Se.y=n.clientY,Se.over=n.target,Se.id=n.pointerId,Zn())},{passive:!0,capture:!0});let Nn=n=>{if(n.pointerId===Se.id){Se.id=-1;for(let r of Be.values())r.press=!1;Zn()}};window.addEventListener("pointerup",Nn,{passive:!0,capture:!0}),window.addEventListener("pointercancel",Nn,{passive:!0,capture:!0}),window.addEventListener("pointerdown",n=>{if(n.button!==0||jo.has(n)||!(n.target instanceof Node))return;let r=n.target instanceof Element?n.target.closest(we):null,d=r&&!r.matches('[data-disabled], [aria-disabled="true"]')?r:null,m=null,v=null;for(let s of lt){let M=Je(s);!M||M.matches(':disabled, [data-disabled], [aria-disabled="true"]')||(s.button===!0?!(s.pressArea??M).contains(n.target):!d||s.choices===!1||!s.visible||!M.contains(d))||(!v||v.contains(M))&&(m=s,v=M)}let g=m&&hn(m,n.clientX,n.clientY,m.button===!0?void 0:d??void 0);g&&(g.by=n.pointerId)},{passive:!0,capture:!0});let Qn=n=>{for(let r of gt.values())r.by===n.pointerId&&(r.by=-1,ye())};window.addEventListener("pointerup",Qn,{passive:!0,capture:!0}),window.addEventListener("pointercancel",Qn,{passive:!0,capture:!0});let Dn=n=>{if(n.key!==" "&&n.key!=="Enter")return;let r=n.type==="keydown";if(r&&n.repeat)return;if(!r){for(let M of gt.values())M.key=!1;return ye()}let d=document.activeElement;if(!d)return;let m=d.closest(we),v=m&&!m.matches('[data-disabled], [aria-disabled="true"]')?m:null,g=null,s=null;for(let M of lt){let L=Je(M);if(!(!L||L.matches(':disabled, [data-disabled], [aria-disabled="true"]')))if(M.button===!0){if(!d.contains(M.canvas))continue;let O=hn(M);O&&(O.key=!0)}else v&&M.choices!==!1&&M.visible&&L.contains(v)&&(!s||s.contains(L))&&(g=M,s=L)}if(g&&v){let M=v.getBoundingClientRect(),L=hn(g,M.left+M.width/2,M.top+M.height/2,v);L&&(L.key=!0)}ye()};window.addEventListener("keydown",Dn,!0),window.addEventListener("keyup",Dn,!0),window.addEventListener("focusout",()=>{for(let n of gt.values())n.key=!1;ye()},!0);let Jt=n=>{if(n.key!==" "&&n.key!=="Enter")return;let r=n.type==="keydown";if(r&&(!tt.on||n.repeat))return;let d=document.activeElement;for(let[m,v]of Be){let g=r&&!v.free&&!!d&&d.contains(m.canvas);g&&!v.key&&!v.press&&(v.x=v.bodyX,v.y=0),v.key=g}ye()};return window.addEventListener("keydown",Jt,!0),window.addEventListener("keyup",Jt,!0),window.addEventListener("focusout",()=>{for(let n of Be.values())n.key=!1;ye()},!0),new MutationObserver(_n).observe(document.documentElement,{attributes:!0,attributeFilter:["class","data-theme","style"]}),new MutationObserver(_n).observe(document.body,{attributes:!0,attributeFilter:["data-theme"],subtree:!0}),window.matchMedia("(prefers-color-scheme: dark)").addEventListener("change",_n),window.addEventListener("resize",_n,{passive:!0}),t.addEventListener("webglcontextlost",()=>{At=!0;for(let n of lt)n.lost(),n.ctx.clearRect(0,0,n.canvas.width,n.canvas.height);for(let[n,r]of ft){let d=Je(n);n.held=!1,d&&r.moved&&(d.style.translate=""),d&&r.scaled&&(d.style.scale="")}ft.clear(),Fn(),Ro=void 0}),{add:n=>{lt.add(n),Nt=!0,ye()},remove:n=>{lt.delete(n),Be.delete(n),gt.delete(n),n.button===!0&&(Nt=!0,ye()),Te.delete(n),It.delete(n),n.near=void 0;let r=ft.get(n);if(r){ft.delete(n),n.held=!1;let v=Je(n);v&&r.moved&&(v.style.translate=""),v&&r.scaled&&(v.style.scale="")}let d=oe.get(n);d&&(oe.delete(n),le.delete(n),clearTimeout(d.timer),e.deleteTexture(d.pic.tex),e.deleteTexture(d.was.tex),e.deleteTexture(d.next.tex));let m=D.get(n);m&&(D.delete(n),e.deleteTexture(m.back.tex),e.deleteTexture(m.front.tex))},wake:ye,light:(n,r)=>{n.button===!0||r?.press?hn(n,void 0,void 0,void 0,r?.on,r?.press===!0&&n.button!==!0,r?.brief):hn(n,void 0,void 0,r?.on??Je(n)??void 0,void 0,!1,r?.brief)},lit:n=>(gt.get(n)?.glow.x??0)>.004||(Be.get(n)?.glow.x??0)>.004,drive:n=>(jt.add(n),At?Fn():ye(),()=>{jt.delete(n)}),resolveColor:fn}}var Ro;function oa(){return typeof window>"u"?null:(Ro===void 0&&(Ro=os()),Ro)}var rs=Symbol.for("pv"),as=0;function qt(t,e,o,i,a,l){e||(e={});var h,c,b=e;if("ref"in b&&typeof t!="function")for(c in b={},e)c=="ref"?h=e[c]:b[c]=e[c];var y={type:t,props:b,key:o,ref:h,__k:null,__:null,__b:0,__e:null,__c:null,constructor:rs,__v:--as,__i:-1,__u:0};return(a||l)&&(y.__source=a,y.__self=l),ne.vnode&&ne.vnode(y),y}var ra=1.08,ss=1.04,aa=.08,is=6,ls=.25,sa=new WeakMap;var ia=.16,la=.15,To={x:24,y:20},uo={amount:.5,in:30,out:5,even:4,back:12},Co={after:120,apart:50},ua=0,ca=0;function us(t,e){let o=()=>{let i=Math.max(ua,ca+Co.after)-performance.now();if(i>0)return t(window.setTimeout(o,i));ua=performance.now()+Co.apart,t(0),e()};t(window.setTimeout(o,Co.after))}var Zo=24,Qo=128,er=`
${ea}
/* Layered, so a utility class on the host (absolute, fixed) still wins over relative. */
@layer components{:where([data-glass-host]){position:relative;isolation:isolate}}
/* Unlayered on purpose: once the glass draws, it must beat the host's own fill utilities. */
/* No grey flash on a tap: the glass answers the press itself. */
[data-glass-host],[data-glass-anchor]{-webkit-tap-highlight-color:transparent}
[data-glass-host][data-glass-ready]{background:transparent!important;border-color:transparent!important;box-shadow:none!important;-webkit-backdrop-filter:none!important;backdrop-filter:none!important}
@keyframes glass-marquee{to{transform:translateX(-50%)}}
[data-glass-marquee]{animation:glass-marquee var(--glass-marquee-duration,5s) linear infinite}
/* Swapped labels and icons rise from a soft blur; a check draws itself in. */
@keyframes glass-in{from{opacity:0;filter:blur(3px);transform:translateY(4px)}}
[data-glass-in]{animation:glass-in var(--glass-swap-time,.38s) var(--glass-swap-ease,cubic-bezier(.2,.8,.2,1)) both}
/* What a button says changes letter by letter, each letter out of a blur and the dark (GlassSwap). */
@keyframes glass-letter{from{opacity:0;filter:blur(10px) brightness(0)}}
[data-glass-letter]{animation:glass-letter var(--glass-letter-time,.4s) var(--glass-letter-ease,ease-out) both;animation-delay:calc(var(--glass-c,0) * .01s)}
@keyframes glass-draw{from{stroke-dashoffset:25}}
[data-glass-draw]{stroke-dasharray:25;animation:glass-draw .42s cubic-bezier(.65,0,.35,1) .12s both}
@keyframes glass-spin{to{transform:rotate(1turn)}}
[data-glass-spin]{animation:glass-spin .8s linear infinite}
[data-glass-ready] [data-glass-fallback]{visibility:hidden}
/* A hidden fallback stops moving too. Its marquee ran on unseen, on the main thread, and made the browser work out the page's layers again on every frame of anything else on the page. */
[data-glass-ready] [data-glass-fallback] [data-glass-marquee]{animation:none}
/* Reduced motion keeps what is not movement: a swap fades, a spinner breathes instead of turning. */
@keyframes glass-fade{from{opacity:0}}
@keyframes glass-breathe{50%{opacity:.35}}
@media (prefers-reduced-motion:reduce){[data-glass-marquee],[data-glass-draw]{animation:none}[data-glass-in],[data-glass-letter]{animation:glass-fade .15s ease-out both}[data-glass-spin]{animation:glass-breathe 1.6s ease-in-out infinite}}
`;function cs(){return qt("style",{href:"liquid-glass",precedence:"default",children:er})}function da({material:t="clear",droplet:e="none",tint:o=.6,blur:i=0,backdrop:a,live:l=!1,slack:h=0,except:c,trigger:b,disabled:y=!1,swell:u=!0,pulse:x,pulseHold:_,pull:f=!0,restHeight:k,optics:N}){let A=Tt(null),G=Tt(e);G.current=e;let B=Math.max(0,typeof h=="number"?h:h.x??0),S=Math.max(0,typeof h=="number"?h:h.y??0),w=typeof h=="object"&&!!h.fixedWidth,U=Tt({tint:o,blur:i,optics:N,restHeight:k});U.current={tint:o,blur:i,optics:N,restHeight:k};let D=Tt(null);Gn(()=>D.current?.(),[e,o,i,N,k]);let ce=Tt(null),Y=Tt(_);Y.current=_;let oe=Tt(null),te=Tt(e);Gn(()=>{let W=te.current;te.current=e,W!==e&&W!=="none"&&e!=="none"&&oe.current?.()},[e]);let le=Tt(x);return Gn(()=>{Object.is(le.current,x)||(le.current=x,ce.current?.())},[x]),Gn(()=>{let W=A.current,T=W?.parentElement,ge=W?.getContext("2d"),j=y?null:oa();if(!W||!T||!ge||!j)return;let Q=t==="clear",J=0,I=0,re=!1,de=null,je=null,Ge=[1,1,1],nt=[[1,1,1],[1,1,1]],He=null,Yt=1,wt=null,an=!1,Ke=1,sn=!1,Gt=!1,zt=!1,he=!1,Cn=!1,C={canvas:document.createElement("canvas"),ctx:null,key:"",at:0,stale:!0,fill:"",size:"",lx:0,ly:0,sx:0,sy:0,pinned:[],painted:[],pins:[],rigid:!1,ex:0,ey:0,a:1,d:1,e:0,f:0,box:{left:0,top:0,right:0,bottom:0},read:"",scrolled:!1,timer:0,near:void 0},ln={x:0,v:0},Fe={x:0,v:0},ot={x:0,v:0},Pt={x:1,v:0},R={x:0,v:0},be=[],Hn=[],fo=(ae,at,Oe,Ee)=>{let Xe=`${at.toFixed(1)}|${Oe.toFixed(3)}|${Ee.toFixed(3)}`;if(Hn[ae]===Xe)return;Hn[ae]=Xe;let st=be[ae].el.style;st.setProperty("--glass-drop-x",`${at.toFixed(1)}px`),st.setProperty("--glass-drop-size",Oe.toFixed(3)),st.setProperty("--glass-drop-out",Ee.toFixed(3))},lt=0,un=0,At=0,cn=0,xt=[],dn=0,Ft=0,fn=0,me=!1,Se=()=>{me=!1,he?(Fe.v+=To.x,ot.v+=To.y):fn=ia},Be=0,vt=0,Je="",$n="",Xn="",ho=ae=>{Je!==ae&&(Je=ae,ae?T.style.setProperty("--glass-bend",ae):T.style.removeProperty("--glass-bend"))},Vn=()=>1+2*is/Math.max(J,1),we={canvas:W,ctx:ge,dirty:!0,visible:!1,button:u,pull:f&&u,grow:1,step:(ae,at)=>{if(at){ln.x=Fe.x=ot.x=ln.v=Fe.v=ot.v=0,R.x=re&&G.current==="apart"?1:0,R.v=0;for(let xe of xt)xe.x=R.x,xe.v=0;return dn=R.x?0:1,vt=he?1:0,Ft=fn=Be=0,me=!1,ho(""),Pt.x=1,we.grow=1,Ke!==1&&(we.dirty=!0),Ke=1,!1}let Oe=Ft>0;Ft=Math.max(0,Ft-ae);let Ee=fn>0;fn=Math.max(0,fn-ae);let Xe=he||Oe||Ee?1:0,st=zt||u&&we.held===!0||Oe,Te=st?Math.min(ra,Vn()):Xe?Math.min(ss,Vn()):1,It=yt(ln,st?1:0,Lt.press,ae),Nt=yt(Fe,Xe,Lt.hoverX,ae),Ln=yt(ot,Xe,Lt.hoverY,ae),Bn=yt(Pt,Te,Lt.press,ae),Ze=G.current==="apart"&&we.visible&&!zt,ht=be.length>0,Ut=re?yt(R,Ze?1:0,ht?Ze?Lt.budBody:Lt.budIn:Ze?Lt.dropletOut:Lt.dropletIn,ae):!1;cn=ht&&Ze?cn+ae:0;for(let xe=0;xe<be.length;xe++){let ut=Ze&&cn>=Bt.wait+(xe?Bt.lead+(xe-1)*Bt.stagger:0);(yt(xt[xe]??(xt[xe]={x:0,v:0}),ut?1:0,ut?Lt.budOut:Lt.budIn,ae)||Ze&&!ut)&&(Ut=!0)}dn=X(dn+(Ze?-1:1)*ae*12),me&&(Ze||R.x<la)&&Se(),Be=X(Be+((Oe?1:0)-Be)*Math.min(1,ae*(Oe?uo.in:uo.out))),!Oe&&Be<.004&&(Be=0),vt=X(vt+(Xe-vt)*Math.min(1,ae*(Xe>vt?uo.even:uo.back)));let Pn=Be*uo.amount*2*aa;ho(Be?`${(1+Pn*(Fe.x-vt)*I/Math.max(J,1)).toFixed(4)} ${(1+Pn*(ot.x-vt)).toFixed(4)}`:""),we.grow=Pt.x;let An=1-Ke>.004;return Ke=An?Ke+(1-Ke)*Math.min(1,ae*14):1,It||Nt||Ln||Bn||Ut||Oe||Ee||me||Be>0||An||Q&&l&&we.visible},lens:ae=>{if(ae){J=T.offsetWidth,I=T.offsetHeight;let p=getComputedStyle(T),F=$=>$.endsWith("%")?Math.min(J,I)*parseFloat($)/100:parseFloat($)||0,z=F(p.borderTopLeftRadius);de=z>=Math.min(J,I)/2-.5?null:z;let P=[z,F(p.borderTopRightRadius),F(p.borderBottomRightRadius),F(p.borderBottomLeftRadius)];je=de!==null&&P.some($=>Math.abs($-z)>.01)?P:null;let se=re,ie=G.current==="none"?[]:[...T.children].filter($=>$.hasAttribute("data-glass-drop"));re=ie.length>0;let ee=ie.length===1?ie[0].dataset.glassDrop:"",fe=ee==="above"||ee==="beside";be=ie.length>1||fe?ie.map($=>({x:$.offsetLeft+T.clientLeft+$.offsetWidth/2-J/2,y:$.offsetTop+T.clientTop+$.offsetHeight/2-I/2,r:$.offsetWidth/2,el:$})).sort(($,Z)=>$.x-Z.x).slice(0,4):[],Hn.length=0,lt=be.length>1?Math.max(0,J/2-(be[0].x-be[0].r-Math.max(0,be[1].x-be[1].r-be[0].x-be[0].r))):0,un=ee==="above"?Math.max(0,-I/2-(be[0].y-be[0].r)):0,At=ee!=="beside"?0:be[0].x<0?-Math.max(0,-J/2-(be[0].x-be[0].r)):Math.max(0,be[0].x+be[0].r-J/2),re!==se&&j.wake();let ve=j.resolveColor(na(T.parentElement));if(Ge=[ve[0],ve[1],ve[2]],Q){let $=U.current.optics,Z=.2126*Ge[0]+.7152*Ge[1]+.0722*Ge[2],H=$?.tintColor||getComputedStyle(T).getPropertyValue("--glass-tint").trim()||(Z>.5?"":$?.dark?.tintColor??""),pe=H?j.resolveColor(H):null,Ie=pe?[pe[0],pe[1],pe[2]]:Z>.5?[1,1,1]:[0,0,0],Ue=.2126*Ie[0]+.7152*Ie[1]+.0722*Ie[2]>.5?"light":"dark";T.dataset.glassTone!==Ue&&(T.dataset.glassTone=Ue),an=Ue==="dark",nt=[Ie,Ie];let We=an?{...$,...$?.dark}:$,q=We?.borderColor&&(We.borderAlpha??0)>0?j.resolveColor(We.borderColor):null;He=q?[[q[0],q[1],q[2]],[q[0],q[1],q[2]]]:null,Yt=q?X((We?.borderAlpha??0)*q[3]):1;let Ce=(We?.outlineAlpha??0)>0?j.resolveColor(We?.outlineColor||"#000000"):null;wt=Ce?{color:[Ce[0],Ce[1],Ce[2]],alpha:X((We?.outlineAlpha??0)*Ce[3])}:null,Ke=1,Gt=!0}else{let $="glassReady"in T.dataset,Z=T.style.transition;T.style.transition="none",$&&delete T.dataset.glassReady;let H=getComputedStyle(T),pe=j.resolveColor(H.backgroundColor),Ie=H.borderTopStyle==="solid"&&parseFloat(H.borderTopWidth)||0,Ue=j.resolveColor(H.borderTopColor),We=H.backgroundImage!=="none"||H.borderTopStyle!=="solid"&&H.borderTopStyle!=="none";$&&(T.dataset.glassReady="",getComputedStyle(T).backgroundColor),T.style.transition=Z;let q=Rn(Ge,[pe[0],pe[1],pe[2]],pe[3]),Ce=Ie>0&&Ue[3]>.02?Rn(q,[Ue[0],Ue[1],Ue[2]],Ue[3]):null;sn=We||pe[3]<.02&&!Ce;let St=Gt?Rn(nt[0],nt[1],Ke):q,ke=Gt&&He?Rn(He[0],He[1],Ke):Ce??q,bt=Gt&&(St.some((Et,_t)=>Math.abs(Et-q[_t])>.004)||!!He!=!!Ce);nt=[St,q],He=Ce?[ke,Ce]:null,Ke=bt?0:1,Gt=!0,bt&&j.wake()}}if(J<2||I<2)return null;if(sn)return Cn&&(Cn=!1,delete T.dataset.glassReady),null;let at=X(ln.x,-.12,1.15),Oe=Math.max(.5,Pt.x),Ee=Ye(1,Math.min(ra,Vn()),at)/Oe,Xe=I*aa/Oe,st=be.length>0,Te=re?X(R.x,0,st?1.2:1.06):0,It=st?lt*Te:I*(1+ls)*Te,Nt=un*(1-Te),Ln=Math.abs(At)*(1-Te),Bn=Math.sign(At),Ze=Math.max(1,U.current.restHeight??I),ht=I/2*Ee+Xe*ot.x,Ut=(J/2-I/2)*Ee+Xe*Ye(Fe.x-ot.x,Fe.x*.5,Ct(0,.15,Te)),Pn=st?Math.ceil((be[be.length-1].x-(J/2-lt))*Bt.overshoot)+2:0,An=Math.max(J/2*Ee+Xe*Fe.x,!st&&Te>.001?Ut+ht:0),xe=we.pulled?.sx??1,ut=we.pulled?.sy??1,pn=xe===1&&ut===1?0:Math.max(J,I)<=_e.smallUntil?_e.smallStretchMax:_e.stretchMax,jt=u?Math.ceil(Jo(I)/4)+3:0,ct=U.current.optics,gn=(ct?.shadow??1)>0,bn=(u?34:34*.6)*Math.max(.05,ct?.shadowSoftness??1)*1.5,go=((u?22:22*.5)*Math.max(0,ct?.shadowOffset??1)*1.6+bn)/Wn,Fn=gn&&(ct?.shadowSoftness??1)>1?Math.ceil(Ze*bn/Wn)+8:0,Kt=ct?.bendMode!=="bezel"?0:ct.bendDepth===void 0?Math.min(.3*Math.min(J,I),36):X(ct.bendDepth)*Math.min(J,I)/2,Wt=Kt>0?{depth:Kt,bend:(ct?.refraction??2)*.5*Kt,zoom:ct?.zoom,split:.2*Math.max(0,ct?.dispersion??.6),shine:ct?.rimShine}:void 0,Jn=Wt&&Wt.bend<0?Math.ceil(-Wt.bend)+2:0,ye=p=>Math.max(8,Math.ceil(An*(1+p)-J/2+2),jt,Pn,Fn,Jn,At?Math.ceil(Math.abs(At))+10:0),_n=p=>Math.max(10,Math.ceil(ht*(1+p)-I/2+2),jt,Math.ceil(Fn/3),Jn,un?Math.ceil(un)+10:0),Le=ye(pn),ze=_n(pn),Mt=Math.max(gn?Math.round(Ze*Math.max(.8,go+.08)+4)+(Fn?8:0):ze,Jn),Qe=ze+(B>0||S>0?(Zo-(Math.ceil(I)+ze+Mt)%Zo)%Zo:0),Zn=pn?{x:Le-ye(0),top:ze-_n(0)}:void 0,Nn=B>0&&!w?(Qo-(Math.ceil(J)+2*Le)%Qo)%Qo:0,Qn=`${Le+J/2}px ${Qe+I/2}px`,Dn=xe===1&&ut===1?"":`${(1/xe).toFixed(6)} ${(1/ut).toFixed(6)}`;(Dn!==$n||Dn&&Qn!==Xn)&&(W.style.transformOrigin=Xn=Qn,W.style.scale=$n=Dn);let Jt=T.getBoundingClientRect(),n=X(ln.x),r=Ze/Wn,d=Ye(Wn*.42,62,n),m=de===null?999:de*(ht/(I/2)),v=je?je.map(p=>p*(ht/(I/2))):void 0,{tint:g,blur:s,optics:M}=U.current,L=Math.max(X(M?.light??1,0,3),1e-4),O=I*.34*ut*Ct(0,.15,Te)*(1-Ct(.8,1,Te)),V=Math.hypot(ht*ut,It*Ee*xe/2)-ht*ut,K=st?be.flatMap((p,F)=>{let z=Math.min(xt[F]?.x??0,1+Bt.overshoot),P=Ye(Bt.seed,1,Ct(0,Math.min(1,Bt.grown+F*Bt.grownStep),z)),se=Ye(Ye(be[0].x,p.x,X(Bt.from)),p.x,z);if(fo(F,se-p.x,P,X(z)),z<=.001)return[];let ie=Ze*Bt.softness*Ct(0,.15,z)*(1-Ct(.8,1,z));return[{x:se,y:p.y+Nt/2,r:p.r*P,k:ie*(1-.6*dn)}]}):void 0;return{left:-Le-T.clientLeft,top:-Qe-T.clientTop,width:J+2*Le+Nn,height:I+Qe+Mt,room:Zn,unit:r,cx:Le+J/2,cy:Qe+I/2-Nt/2,hx:((J/2-It/2)*Ee+Xe*Fe.x)*xe+Ln/2,hy:ht*ut+Nt/2,radius:m,corners:v,bodyX:-It/2*Ee*xe+Bn*Ln/2,droplets:K,droplet:!st&&Te>.001?{x:Ut*xe,r:ht*ut,k:Ye(O,Math.min(O,4*V),dn)}:void 0,bevel:(de===null?d:Math.min(d,m/r*1.2))*Math.max(.05,M?.bevel??1),band:de===null||re?void 0:d*.35*Math.max(.05,M?.bendDepth??1),shadow:.12*Ye(.55,1,n)*Math.max(0,M?.shadow??1)/L,shadowSoftness:34*Ye(.6,1,n)*Math.max(.05,M?.shadowSoftness??1),shadowOffset:22*Ye(.5,1,n)*Math.max(0,M?.shadowOffset??1),shadowFlush:M?.shadowFlush,strength:L,tune:M&&{rim:M.rim,rimWidth:M.rimWidth,fresnel:M.fresnel,inner:M.inner,reflection:M.reflection,caustic:M.caustic,mirror:M.mirror,bendCurve:M.bendCurve,bendDepth:M.bendDepth,saturation:M.saturation,frostEdge:M.frostEdge},color:Rn(nt[0],nt[1],Ke),border:He?Rn(He[0],He[1],Ke):void 0,borderAlpha:Q?Yt:void 0,borderWidth:Q?M?.borderWidth:void 0,outline:Q&&wt?{...wt,width:Math.max(0,M?.outlineWidth??1)}:void 0,surface:Ge,edgeClear:.2,cursorLight:M?.cursorLight??!0,pointerLight:!0,reflection:Q?{height:Ze,live:l,paint:(p,F)=>{let z=T.getBoundingClientRect(),P={left:z.left+(z.width-J)/2-Le,top:z.top+(z.height-I)/2-Qe,width:J+2*Le+Nn,height:I+Qe+Mt};Kr(p,(a?T.closest(a):null)??document.body,P,F,{skip:se=>se===T||se.hasAttribute("data-glass-skip")||!!c&&se.matches(c),onStale:$e})}}:void 0,refraction:Q?{paint:p=>{p.translate(Le,Qe);let F=ta(Ge),z=F!==C.fill;C.fill=F,p.fillStyle=F,p.fillRect(-Le,-Qe,J+2*Le+Nn,I+Qe+Mt);let P=(a?T.closest(a):null)??document.body,se=T.getBoundingClientRect(),ie=se.left+(se.width-J)/2,ee=se.top+(se.height-I)/2,fe=p.canvas,ve=`${fe.width}:${fe.height}:${Math.round(ie*2)}:${Math.round(ee*2)}:${Math.round(scrollX)}:${Math.round(scrollY)}`,$=performance.now();C.ctx||(C.ctx=C.canvas.getContext("2d"));let Z={left:ie-Le,top:ee-Qe,right:ie+J+Le,bottom:ee+I+Mt},H=ie-C.lx+scrollX-C.sx,pe=ee-C.ly+scrollY-C.sy,Ie=C.pinned.filter(Ne=>{let Me=Ne.getBoundingClientRect();return Me.width>0&&Me.height>0&&Me.right>Z.left&&Me.left<Z.right&&Me.bottom>Z.top&&Me.top<Z.bottom}),Ue=scrollX===C.sx&&scrollY===C.sy?Ie.every(Ne=>C.painted.includes(Ne)):C.rigid&&!Ie.length&&!C.pins.some(Ne=>Ne.right>H-Le&&Ne.left<H+J+Le&&Ne.bottom>pe-Qe&&Ne.top<pe+I+Mt),We=!l&&Ue&&C.size===`${fe.width}:${fe.height}`&&Math.abs(H)<.05&&Math.abs(pe)<.05,q=p.getTransform(),Ce=ve!==C.key,St=!l&&C.ex+C.ey>0&&Ue&&q.a===C.a&&q.d===C.d&&H-Le>C.box.left-.05&&pe-Qe>C.box.top-.05&&H+J+Le<C.box.right+.05&&pe+I+Mt<C.box.bottom+.05,ke=C.scrolled;C.scrolled=!1,C.near!==we.near&&(C.near=we.near,C.stale=!0);let bt=$-C.at>(l?12:120),Et=We&&ke,_t=!!C.ctx&&(C.stale||(St?z:Ce&&!We||bt&&!Et));if(clearTimeout(C.timer),C.timer=0,C.ctx&&_t){C.stale=!1,C.key=ve,C.at=$,C.size=`${fe.width}:${fe.height}`,C.lx=ie,C.ly=ee,C.sx=scrollX,C.sy=scrollY;let Ne=l?0:B,Me=l?0:S,wn=Math.round(Ne*q.a),On=Math.round(Me*q.d);C.ex=wn,C.ey=On,C.a=q.a,C.d=q.d,C.e=q.e,C.f=q.f,C.box={left:-Le-Ne,top:-Qe-Me,right:J+Le+Ne,bottom:I+Mt+Me};let to={left:Z.left-Ne,top:Z.top-Me,right:Z.right+Ne,bottom:Z.bottom+Me};(C.canvas.width!==fe.width+2*wn||C.canvas.height!==fe.height+2*On)&&(C.canvas.width=fe.width+2*wn,C.canvas.height=fe.height+2*On);let Zt=C.ctx;Zt.setTransform(1,0,0,1,0,0),Zt.clearRect(0,0,C.canvas.width,C.canvas.height),Zt.setTransform(q.a,q.b,q.c,q.d,q.e+wn,q.f+On);let Qt={pinned:[],touched:!1,loose:!1};Yo(Zt,P,{origin:{left:ie,top:ee},region:to,pinnedIn:Z,skip:$t=>$t===T||$t.hasAttribute("data-glass-skip")||!!we.near?.includes($t)||!!c&&$t.matches(c),onStale:()=>{C.stale=!0,we.dirty=!0,j.wake()},found:Qt}),C.pinned=Qt.pinned,C.rigid=!Qt.loose,C.painted=[],C.pins=[];for(let $t of Qt.touched?Qt.pinned:[]){let De=$t.getBoundingClientRect();De.width>0&&De.height>0&&De.right>Z.left&&De.left<Z.right&&De.bottom>Z.top&&De.top<Z.bottom&&(C.painted.push($t),C.pins.push({left:De.left-ie,top:De.top-ee,right:De.right-ie,bottom:De.bottom-ee}))}}p.save(),p.setTransform(1,0,0,1,0,0);let yn=St&&!_t,Ht=yn?-Math.round(C.ex+C.a*H+C.e-q.e):-C.ex,eo=yn?-Math.round(C.ey+C.d*pe+C.f-q.f):-C.ey;p.drawImage(C.canvas,Ht,eo),p.restore(),(yn?!We||!ke&&$-C.at>Co.after:Et&&bt&&!_t)&&us(Ne=>C.timer=Ne,()=>{C.stale=!0,we.repaint=!0,j.wake()});let Pe=`${fe.width}:${fe.height}:${Ht}:${eo}`,mt=Pe!==C.read;return C.read=Pe,yn&&mt&&(ca=$),_t||z||mt},refract:Ye(44,37,n)*Math.max(0,M?.refraction??1),magnify:Math.max(0,M?.magnify??0),dispersion:Math.max(0,M?.dispersion??.12),blurCenter:Math.max(0,M?.clearBlur??.35),blurEdge:Math.max(0,M?.clearBlurEdge??2.2),frost:X(an?M?.dark?.tint??g:g),blur:s,blurMix:M?.frostMix,radial:M?.bendMode==="radial"?.065*Math.max(0,M?.refraction??1):void 0,bezel:Wt}:void 0,screenX:Jt.left+Jt.width/2,screenY:Jt.top+Jt.height/2,scale:Jt.width/Math.max(J*xe,.001)}},drawn:()=>{Cn||(Cn=!0,T.dataset.glassReady="")},lost:()=>{delete T.dataset.glassReady,we.grow=1}},gt=()=>T.matches(":disabled, [aria-disabled='true']"),$e=()=>{we.dirty=!0,j.wake()};D.current=$e,oe.current=()=>{!u||T.matches(":disabled")||(re&&G.current==="merged"&&R.x>=la?me=!0:Se(),$e())},ce.current=()=>{!u||T.matches(":disabled")||(he&&(Fe.v+=To.x,ot.v+=To.y),Ft=Math.max(0,Y.current??ia),j.light(we),$e())},sa.set(T,()=>{j.light(we),$e()});let hn=()=>sa.delete(T),mo=()=>{!u||gt()||(zt=!0,j.wake())},mn=()=>{zt=!1,j.wake()},ft=ae=>{!u||ae.pointerType!=="mouse"||gt()||(he=!0,$e())},qn=()=>{zt=!1,he=!1,$e()},rt=(b?T.closest(b):null)??T;rt!==T&&(we.pressArea=rt),rt.addEventListener("pointerdown",mo),rt.addEventListener("pointerup",mn),rt.addEventListener("pointercancel",mn),rt.addEventListener("pointerenter",ft),rt.addEventListener("pointerleave",qn);let Yn=new IntersectionObserver(([ae])=>{we.visible=ae.isIntersecting,$e()});Yn.observe(T);let po=new ResizeObserver($e);po.observe(T),T.addEventListener("glass-measure",$e);let jn=new MutationObserver($e);jn.observe(T,{childList:!0,attributes:!0,attributeFilter:["class","disabled","aria-pressed","aria-checked","aria-selected","aria-expanded","data-state"]});let Kn=ae=>{let at=ae.target instanceof Element?ae.target:null;if(!at)C.scrolled=!0;else if(at.contains(T))C.stale=!0;else{let Oe=at.getBoundingClientRect(),Ee=W.getBoundingClientRect();if(!(Oe.right>Ee.left&&Oe.left<Ee.right&&Oe.bottom>Ee.top&&Oe.top<Ee.bottom))return}we.repaint=!0,j.wake()};return Q&&addEventListener("scroll",Kn,{passive:!0,capture:!0}),j.add(we),()=>{j.remove(we),clearTimeout(C.timer),ge.clearRect(0,0,W.width,W.height),Yn.disconnect(),po.disconnect(),T.removeEventListener("glass-measure",$e),jn.disconnect(),removeEventListener("scroll",Kn,{capture:!0}),rt.removeEventListener("pointerdown",mo),rt.removeEventListener("pointerup",mn),rt.removeEventListener("pointercancel",mn),rt.removeEventListener("pointerenter",ft),rt.removeEventListener("pointerleave",qn),delete T.dataset.glassReady,delete T.dataset.glassTone,T.style.removeProperty("--glass-bend");for(let ae of be)for(let at of["--glass-drop-x","--glass-drop-size","--glass-drop-out"])ae.el.style.removeProperty(at);W.style.scale="",D.current=null,ce.current=null,oe.current=null,hn()}},[t,a,l,B,S,w,c,b,y,u,f]),qt(pt,{children:[qt(cs,{}),qt("canvas",{ref:A,"aria-hidden":!0,style:{position:"absolute",zIndex:-1,maxWidth:"none",pointerEvents:"none",width:0,height:0}})]})}var fa="http://www.w3.org/2000/svg",ds=!!navigator.userAgentData?.brands?.some(t=>t.brand==="Chromium"),Lo=document.createElementNS(fa,"svg");Lo.setAttribute("aria-hidden","true");Lo.style.cssText="position:absolute;width:0;height:0;overflow:hidden";function co(t,e,o){let i=document.createElement("canvas");i.width=t,i.height=e;let a=i.getContext("2d"),l=a.createImageData(t,e);for(let h=0;h<e;h++)for(let c=0;c<t;c++){let[b,y]=o(c+.5,h+.5),u=(h*t+c)*4;l.data[u]=128+b*127,l.data[u+1]=128+y*127,l.data[u+2]=128,l.data[u+3]=255}return a.putImageData(l,0,0),i.toDataURL()}var Tn=(t,e)=>{let o=document.createElementNS(fa,t);for(let i in e)o.setAttribute(i,String(e[i]));return o},fs=0;function tr(t,{bezel:e=16,bend:o=34,filter:i=""}){if(!ds)return;let a=`lg-${++fs}`,l=Tn("filter",{id:a,filterUnits:"userSpaceOnUse",primitiveUnits:"userSpaceOnUse","color-interpolation-filters":"sRGB",x:0,y:0});Lo.append(l);let h="",c=[],b=()=>{let y=Math.round(t.offsetWidth),u=Math.round(t.offsetHeight);if(y<8||u<8)return;let x=Math.min(parseFloat(getComputedStyle(t).borderTopLeftRadius)||0,y/2,u/2),_=Math.floor(Math.min(Math.max(x,e),y/2,u/2)),f=Math.min(e,_),k=`${_}|${x}|${f}`;if(k!==h){h=k;let A=w=>w>=f?0:Math.pow(1-Math.max(0,w)/f,2.2),G=(w,U)=>co(_,_,(D,ce)=>{let Y=w>0?D:_-D,oe=U>0?ce:_-ce,te=x-Y,le=x-oe;if(te>0&&le>0){let W=Math.hypot(te,le)||1,T=A(x-W);return[w*te/W*T,U*le/W*T]}return Y<oe?[w*A(Y),0]:[0,U*A(oe)]}),B=w=>Tn("feImage",{href:w,preserveAspectRatio:"none"});c=[B(G(1,1)),B(G(-1,1)),B(G(1,-1)),B(G(-1,-1)),B(co(1,_,(w,U)=>[0,A(U)])),B(co(1,_,(w,U)=>[0,-A(_-U)])),B(co(_,1,w=>[A(w),0])),B(co(_,1,w=>[-A(_-w),0]))],c.forEach((w,U)=>w.setAttribute("result",`p${U}`));let S=Tn("feMerge",{result:"map"});S.append(Tn("feMergeNode",{in:"flat"}),...c.map((w,U)=>Tn("feMergeNode",{in:`p${U}`}))),l.replaceChildren(Tn("feFlood",{"flood-color":"rgb(128,128,128)",result:"flat"}),...c,S,Tn("feDisplacementMap",{in:"SourceGraphic",in2:"map",scale:o,xChannelSelector:"R",yChannelSelector:"G"}))}l.setAttribute("width",String(y)),l.setAttribute("height",String(u));let N=(A,G,B,S,w)=>{let U=c[A];U.setAttribute("x",String(G)),U.setAttribute("y",String(B)),U.setAttribute("width",String(Math.max(S,.01))),U.setAttribute("height",String(Math.max(w,.01)))};N(0,0,0,_,_),N(1,y-_,0,_,_),N(2,0,u-_,_,_),N(3,y-_,u-_,_,_),N(4,_,0,y-2*_,_),N(5,_,u-_,y-2*_,_),N(6,0,_,_,u-2*_),N(7,y-_,_,_,u-2*_)};new ResizeObserver(b).observe(t),b(),t.style.backdropFilter=`url(#${a}) ${i}`.trim()}function on(t,e){let o=document.createElement("i");o.className="lg",o.setAttribute("aria-hidden","true"),t.prepend(o),tr(o,e)}document.body.append(Lo);var hs=[[".hdr .btn--primary",{material:"tinted",swell:!1,pull:!1}],[":not(.hdr *):is(.btn--primary, .btn--solid, .btn--light)",{material:"tinted"}]];ne.vnode=(t=>e=>{e.type==="style"&&e.props.href==="liquid-glass"&&(e.type=()=>null),t?.(e)})(ne.vnode);document.head.insertAdjacentHTML("beforeend",`<style>${er}</style>`);var ha=hs.flatMap(([t,e])=>[...document.querySelectorAll(t)].map(o=>({host:o,spec:e})));for(let{host:t}of ha)t.dataset.glassHost="";Io(qt(pt,{children:ha.map(({host:t,spec:e})=>Dr(qt(da,{...e}),t))}),document.createElement("div"));var nr=document.getElementById("hdr");nr&&new MutationObserver(()=>{nr.querySelectorAll("[data-glass-host]").forEach(t=>t.dispatchEvent(new Event("glass-measure")))}).observe(nr,{attributes:!0,attributeFilter:["class"]});var rn=(t,e)=>document.querySelectorAll(t).forEach(e);rn(".hdr__bar",t=>on(t,{bezel:20,bend:44,filter:"blur(5px) saturate(1.5)"}));rn(".menu",t=>on(t,{bezel:26,bend:60,filter:"blur(14px) saturate(1.5)"}));rn(".totop",t=>on(t,{bezel:20,bend:40,filter:"blur(1.5px) saturate(1.4)"}));rn(".btn--glass",t=>on(t,{bezel:18,bend:44,filter:"blur(2px) saturate(1.4)"}));rn(".proof",t=>on(t,{bezel:20,bend:50,filter:"blur(4px) saturate(1.4)"}));rn(".chip-dark, .plate",t=>on(t,{bezel:14,bend:30,filter:"blur(3px) saturate(1.4)"}));rn(".geo__go",t=>on(t,{bezel:14,bend:30,filter:"blur(2px) saturate(1.3)"}));rn(".nav__pill",t=>tr(t,{bezel:13,bend:16}));document.documentElement.classList.add("glass");})();
