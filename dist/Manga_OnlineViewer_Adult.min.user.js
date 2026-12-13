// ==UserScript==
// @name          Manga OnlineViewer Adult
// @author        Tago
// @updateURL     https://github.com/tnhs97/MangaOnlineViewer/raw/master/dist/Manga_OnlineViewer_Adult.meta.js
// @downloadURL   https://github.com/tnhs97/MangaOnlineViewer/raw/master/dist/Manga_OnlineViewer_Adult.user.js
// @supportURL    https://github.com/tnhs97/MangaOnlineViewer/issues
// @namespace     https://github.com/TagoDR
// @description   Shows all pages at once in online view for these sites: AkumaMoe, BestPornComix, DoujinMoeNM, Dragon Translation, 8Muses.com, 8Muses.io, ExHentai, e-Hentai, FSIComics, FreeAdultComix, GNTAI.net, HDoujin, Hentai2Read, HentaiEra, HentaiForce, HentaiFox, HentaiHand, nHentai.com, HentaIHere, HentaiNexus, HenTalk, Hitomi, Imhentai, KingComix, Chochox, Comics18, Luscious, MultPorn, MyHentaiGallery, nHentai.net, nHentai.to, nHentai.xxx, 9Hentai, PornComicsHD, Pururin, SchaleNetwork, Simply-Hentai, TMOHentai, 3Hentai, HentaiVox, Tsumino, vermangasporno, vercomicsporno, wnacg, XlecxOne, xyzcomics, Yabai, Madara WordPress Plugin, AllPornComic, Manytoon, Manga District
// @version       2026.12.13.build-1414
// @license       MIT
// @icon          https://cdn-icons-png.flaticon.com/32/9824/9824312.png
// @run-at        document-end
// @grant         unsafeWindow
// @grant         GM_getValue
// @grant         GM_setValue
// @grant         GM_listValues
// @grant         GM_deleteValue
// @grant         GM_xmlhttpRequest
// @grant         GM_addValueChangeListener
// @noframes      on
// @connect       *
// @require       https://cdn.jsdelivr.net/npm/colorjs.io@0.7.1/dist/color.global.min.js
// @require       https://cdnjs.cloudflare.com/ajax/libs/jszip/3.9.1/jszip.min.js
// @require       https://cdnjs.cloudflare.com/ajax/libs/nprogress/0.2.0/nprogress.min.js
// @require       https://cdn.jsdelivr.net/npm/lodash@4.18.1/lodash.min.js
// @require       https://cdn.jsdelivr.net/npm/hotkeys-js@4.0.7/dist/hotkeys-js.min.js
// @require       https://cdn.jsdelivr.net/npm/bowser@2.14.1/bundled.js
// @require       https://cdnjs.cloudflare.com/ajax/libs/blob-util/2.0.2/blob-util.min.js
// @require       https://cdnjs.cloudflare.com/ajax/libs/FileSaver.js/2.0.5/FileSaver.min.js
// @include       /https?:\/\/(www\.)?akuma\.moe\/g\/.+\/.+/
// @include       /https?:\/\/(www\.)?bestporncomix.com\/gallery\/.+/
// @include       /https?:\/\/(www\.)?doujins.com\/.+/
// @include       /https?:\/\/(www\.)?dragontranslation.net\/leer\/.+/
// @include       /https?:\/\/(comics.)?8muses.(com|io)\/(comics\/)?picture\/.+/
// @include       /https?:\/\/(g\.)?(exhentai|e-hentai).org\/s\/.+\/.+/
// @include       /https?:\/\/(www\.)?fsicomics.com\/.+/
// @include       /https?:\/\/(www\.)?freeadultcomix.com\/.+/
// @include       /https?:\/\/(www\.)?gntai.net\/(?!(category|tags|autores))[^/]+\/.+/
// @include       /https?:\/\/(www\.)?hdoujin\.org\/.+/
// @include       /https?:\/\/(www\.)?hentai2read.com\/[^/]+\/\d+(.\d+)?\//
// @include       /https?:\/\/(www\.)?hentaiera.com\/view\/.+\/\d+\/?/
// @include       /https?:\/\/(www\.)?hentaiforce.net\/view\/.+\/\d+/
// @include       /https?:\/\/(www\.)?hentaifox.com\/g\/.+/
// @include       /https?:\/\/(www\.)?(hentaihand|nhentai)\.com\/(?:[a-z]{2}\/)?(?:comic|reader)\/.+\/\d+/
// @include       /https?:\/\/(www\.)?hentaihere.com\/.+\/.+\/.+/
// @include       /https?:\/\/(www\.)?hentainexus.com\/read\/.+/
// @include       /https?:\/\/(www.)?hentalk.pw/
// @include       /https?:\/\/hitomi.la\/reader\/.+/
// @include       /https?:\/\/(www\.)?imhentai.xxx\/view\/.+\/.+\//
// @include       /https?:\/\/(www\.)?(kingcomix|chochox|comics18).(com|org)\/.+/
// @include       /https?:\/\/(www\.)?luscious.net\/.+\/read\/.+/
// @include       /https?:\/\/(www\.)?multporn.net\/(comics|hentai_manga)\/.+/
// @include       /https?:\/\/(www\.)?myhentaigallery.com\/g\/.+\/\d+/
// @include       /https?:\/\/(www\.)?nhentai\.net\/g\/.+/
// @include       /https?:\/\/(www\.)?nhentai\.to\/g\/\d+\/\d+/
// @include       /https?:\/\/(www\.)?nhentai\.xxx\/g\/\d+\/\d+/
// @include       /https?:\/\/(www\.)?9hentai.(so)\/g\/.+\/.+/
// @include       /https?:\/\/(www\.)?porncomicshd.com\/es.*/
// @include       /https?:\/\/(www\.)?pururin.me\/(view|read)\/.+\/.+\/.+/
// @include       /https?:\/\/(www\.)?(niyaniya|shupogaki|hoshino).(moe|one)/
// @include       /https?:\/\/(www\.)?simply-hentai.com\/.+\/page\/.+/
// @include       /https?:\/\/(www\.)?tmohentai\.(com|app)\/(reader|library|view_uploads)\/.+/
// @include       /https?:\/\/(www|es|fr|it|pt|ru)?\.?(3hentai|hentaivox).(net|com)\/(d|view)\/.+\/.+/
// @include       /https?:\/\/(www\.)?tsumino.com\/Read\/Index\/\d+(\?page=.+)?/
// @include       /https?:\/\/(www\.)?(vermangasporno|vercomicsporno).com\/.+/
// @include       /https?:\/\/(www\.)?wnacg.com\/photos-view-id-.+/
// @include       /https?:\/\/(www\.)?xlecx.one\/.+/
// @include       /https?:\/\/(www\.)?xyzcomics.com\/.+/
// @include       /https?:\/\/(www\.)?yabai.si\/g\/.+\/read/
// @include       /https?:\/\/.+\/(porncomic|read-scan|title)\/.+\/.+/
// ==/UserScript==
(function(){var ag=Object.create,wa=Object.defineProperty,sg=Object.getOwnPropertyDescriptor,lg=Object.getOwnPropertyNames,cg=Object.getPrototypeOf,vu=Object.prototype.hasOwnProperty,Mr=(e,t)=>()=>(t||(e((t={exports:{}}).exports,t,t.exports),e=null),t.exports),cn=(e,t)=>{let n={};for(var o in e)wa(n,o,{get:e[o],enumerable:!0});return t||wa(n,Symbol.toStringTag,{value:"Module"}),n},dg=(e,t,n,o)=>{if(t&&typeof t=="object"||typeof t=="function")for(var a=lg(t),s=0,c=a.length,l;s<c;s++)l=a[s],!vu.call(e,l)&&l!==n&&wa(e,l,{get:(u=>t[u]).bind(null,l),enumerable:!(o=sg(t,l))||o.enumerable});return e},_a=(e,t,n)=>(n=e!=null?ag(cg(e)):{},dg(t||!e||!e.__esModule||!vu.call(e,"default")?wa(n,"default",{value:e,enumerable:!0}):n,e)),ug=Mr(((e,t,n)=>{(function(){var o,a="4.18.1",s=200,c="Unsupported core-js use. Try https://npms.io/search?q=ponyfill.",l="Expected a function",u="Invalid `variable` option passed into `_.template`",h="Invalid `imports` option passed into `_.template`",f="__lodash_hash_undefined__",p=500,_="__lodash_placeholder__",m=1,w=2,b=4,v=1,k=2,S=1,I=2,C=4,R=8,V=16,G=32,re=64,N=128,fe=256,ge=512,P=30,Y="...",x=800,J=16,Ae=1,ce=2,Re=3,ae=1/0,Ee=9007199254740991,q=17976931348623157e292,U=NaN,_e=4294967295,pe=_e-1,he=_e>>>1,ot=[["ary",N],["bind",S],["bindKey",I],["curry",R],["curryRight",V],["flip",ge],["partial",G],["partialRight",re],["rearg",fe]],ht="[object Arguments]",Ge="[object Array]",Ze="[object AsyncFunction]",vt="[object Boolean]",it="[object Date]",Tr="[object DOMException]",qt="[object Error]",y="[object Function]",ne="[object GeneratorFunction]",Z="[object Map]",T="[object Number]",O="[object Null]",z="[object Object]",ie="[object Promise]",se="[object Proxy]",F="[object RegExp]",de="[object Set]",me="[object String]",ue="[object Symbol]",Me="[object Undefined]",Xe="[object WeakMap]",qe="[object WeakSet]",Bt="[object ArrayBuffer]",Lr="[object DataView]",ir="[object Float32Array]",kn="[object Float64Array]",ft="[object Int8Array]",Vn="[object Int16Array]",xo="[object Int32Array]",_r="[object Uint8Array]",li="[object Uint8ClampedArray]",ra="[object Uint16Array]",na="[object Uint32Array]",nd=/\b__p \+= '';/g,Ss=/\b(__p \+=) '' \+/g,So=/(__e\(.*?\)|\b__t\)) \+\n'';/g,Mo=/&(?:amp|lt|gt|quot|#39);/g,Mf=/[&<>"']/g,d_=RegExp(Mo.source),u_=RegExp(Mf.source),h_=/<%-([\s\S]+?)%>/g,f_=/<%([\s\S]+?)%>/g,Af=/<%=([\s\S]+?)%>/g,p_=/\.|\[(?:[^[\]]*|(["'])(?:(?!\1)[^\\]|\\.)*?\1)\]/,g_=/^\w*$/,m_=/[^.[\]]+|\[(?:(-?\d+(?:\.\d+)?)|(["'])((?:(?!\2)[^\\]|\\.)*?)\2)\]|(?=(?:\.|\[\])(?:\.|\[\]|$))/g,od=/[\\^$.*+?()[\]{}|]/g,v_=RegExp(od.source),id=/^\s+/,b_=/\s/,w_=/\{(?:\n\/\* \[wrapped with .+\] \*\/)?\n?/,__=/\{\n\/\* \[wrapped with (.+)\] \*/,y_=/,? & /,k_=/[^\x00-\x2f\x3a-\x40\x5b-\x60\x7b-\x7f]+/g,If=/[()=,{}\[\]\/\s]/,E_=/\\(\\)?/g,x_=/\$\{([^\\}]*(?:\\.[^\\}]*)*)\}/g,Of=/\w*$/,S_=/^[-+]0x[0-9a-f]+$/i,M_=/^0b[01]+$/i,A_=/^\[object .+?Constructor\]$/,I_=/^0o[0-7]+$/i,O_=/^(?:0|[1-9]\d*)$/,C_=/[\xc0-\xd6\xd8-\xf6\xf8-\xff\u0100-\u017f]/g,Ms=/($^)/,T_=/['\n\r\u2028\u2029\\]/g,As="\\ud800-\\udfff",Cf="\\u0300-\\u036f\\ufe20-\\ufe2f\\u20d0-\\u20ff",Tf="\\u2700-\\u27bf",Lf="a-z\\xdf-\\xf6\\xf8-\\xff",L_="\\xac\\xb1\\xd7\\xf7",P_="\\x00-\\x2f\\x3a-\\x40\\x5b-\\x60\\x7b-\\xbf",R_="\\u2000-\\u206f",$_=" \\t\\x0b\\f\\xa0\\ufeff\\n\\r\\u2028\\u2029\\u1680\\u180e\\u2000\\u2001\\u2002\\u2003\\u2004\\u2005\\u2006\\u2007\\u2008\\u2009\\u200a\\u202f\\u205f\\u3000",Pf="A-Z\\xc0-\\xd6\\xd8-\\xde",Rf="\\ufe0e\\ufe0f",$f=L_+P_+R_+$_,ad="['’]",D_="["+As+"]",Df="["+$f+"]",Is="["+Cf+"]",zf="\\d+",z_="["+Tf+"]",Bf="["+Lf+"]",Nf="[^"+As+$f+zf+Tf+Lf+Pf+"]",sd="\\ud83c[\\udffb-\\udfff]",B_="(?:"+Is+"|"+sd+")",Hf="[^"+As+"]",ld="(?:\\ud83c[\\udde6-\\uddff]){2}",cd="[\\ud800-\\udbff][\\udc00-\\udfff]",ci="["+Pf+"]",Ff="\\u200d",Gf="(?:"+Bf+"|"+Nf+")",N_="(?:"+ci+"|"+Nf+")",Uf="(?:"+ad+"(?:d|ll|m|re|s|t|ve))?",Wf="(?:"+ad+"(?:D|LL|M|RE|S|T|VE))?",Vf=B_+"?",Zf="["+Rf+"]?",H_="(?:"+Ff+"(?:"+[Hf,ld,cd].join("|")+")"+Zf+Vf+")*",F_="\\d*(?:1st|2nd|3rd|(?![123])\\dth)(?=\\b|[A-Z_])",G_="\\d*(?:1ST|2ND|3RD|(?![123])\\dTH)(?=\\b|[a-z_])",qf=Zf+Vf+H_,U_="(?:"+[z_,ld,cd].join("|")+")"+qf,W_="(?:"+[Hf+Is+"?",Is,ld,cd,D_].join("|")+")",V_=RegExp(ad,"g"),Z_=RegExp(Is,"g"),dd=RegExp(sd+"(?="+sd+")|"+W_+qf,"g"),q_=RegExp([ci+"?"+Bf+"+"+Uf+"(?="+[Df,ci,"$"].join("|")+")",N_+"+"+Wf+"(?="+[Df,ci+Gf,"$"].join("|")+")",ci+"?"+Gf+"+"+Uf,ci+"+"+Wf,G_,F_,zf,U_].join("|"),"g"),j_=RegExp("["+Ff+As+Cf+Rf+"]"),K_=/[a-z][A-Z]|[A-Z]{2}[a-z]|[0-9][a-zA-Z]|[a-zA-Z][0-9]|[^a-zA-Z0-9 ]/,Y_=["Array","Buffer","DataView","Date","Error","Float32Array","Float64Array","Function","Int8Array","Int16Array","Int32Array","Map","Math","Object","Promise","RegExp","Set","String","Symbol","TypeError","Uint8Array","Uint8ClampedArray","Uint16Array","Uint32Array","WeakMap","_","clearTimeout","isFinite","parseInt","setTimeout"],X_=-1,pt={};pt[ir]=pt[kn]=pt[ft]=pt[Vn]=pt[xo]=pt[_r]=pt[li]=pt[ra]=pt[na]=!0,pt[ht]=pt[Ge]=pt[Bt]=pt[vt]=pt[Lr]=pt[it]=pt[qt]=pt[y]=pt[Z]=pt[T]=pt[z]=pt[F]=pt[de]=pt[me]=pt[Xe]=!1;var ct={};ct[ht]=ct[Ge]=ct[Bt]=ct[Lr]=ct[vt]=ct[it]=ct[ir]=ct[kn]=ct[ft]=ct[Vn]=ct[xo]=ct[Z]=ct[T]=ct[z]=ct[F]=ct[de]=ct[me]=ct[ue]=ct[_r]=ct[li]=ct[ra]=ct[na]=!0,ct[qt]=ct[y]=ct[Xe]=!1;var J_={À:"A",Á:"A",Â:"A",Ã:"A",Ä:"A",Å:"A",à:"a",á:"a",â:"a",ã:"a",ä:"a",å:"a",Ç:"C",ç:"c",Ð:"D",ð:"d",È:"E",É:"E",Ê:"E",Ë:"E",è:"e",é:"e",ê:"e",ë:"e",Ì:"I",Í:"I",Î:"I",Ï:"I",ì:"i",í:"i",î:"i",ï:"i",Ñ:"N",ñ:"n",Ò:"O",Ó:"O",Ô:"O",Õ:"O",Ö:"O",Ø:"O",ò:"o",ó:"o",ô:"o",õ:"o",ö:"o",ø:"o",Ù:"U",Ú:"U",Û:"U",Ü:"U",ù:"u",ú:"u",û:"u",ü:"u",Ý:"Y",ý:"y",ÿ:"y",Æ:"Ae",æ:"ae",Þ:"Th",þ:"th",ß:"ss",Ā:"A",Ă:"A",Ą:"A",ā:"a",ă:"a",ą:"a",Ć:"C",Ĉ:"C",Ċ:"C",Č:"C",ć:"c",ĉ:"c",ċ:"c",č:"c",Ď:"D",Đ:"D",ď:"d",đ:"d",Ē:"E",Ĕ:"E",Ė:"E",Ę:"E",Ě:"E",ē:"e",ĕ:"e",ė:"e",ę:"e",ě:"e",Ĝ:"G",Ğ:"G",Ġ:"G",Ģ:"G",ĝ:"g",ğ:"g",ġ:"g",ģ:"g",Ĥ:"H",Ħ:"H",ĥ:"h",ħ:"h",Ĩ:"I",Ī:"I",Ĭ:"I",Į:"I",İ:"I",ĩ:"i",ī:"i",ĭ:"i",į:"i",ı:"i",Ĵ:"J",ĵ:"j",Ķ:"K",ķ:"k",ĸ:"k",Ĺ:"L",Ļ:"L",Ľ:"L",Ŀ:"L",Ł:"L",ĺ:"l",ļ:"l",ľ:"l",ŀ:"l",ł:"l",Ń:"N",Ņ:"N",Ň:"N",Ŋ:"N",ń:"n",ņ:"n",ň:"n",ŋ:"n",Ō:"O",Ŏ:"O",Ő:"O",ō:"o",ŏ:"o",ő:"o",Ŕ:"R",Ŗ:"R",Ř:"R",ŕ:"r",ŗ:"r",ř:"r",Ś:"S",Ŝ:"S",Ş:"S",Š:"S",ś:"s",ŝ:"s",ş:"s",š:"s",Ţ:"T",Ť:"T",Ŧ:"T",ţ:"t",ť:"t",ŧ:"t",Ũ:"U",Ū:"U",Ŭ:"U",Ů:"U",Ű:"U",Ų:"U",ũ:"u",ū:"u",ŭ:"u",ů:"u",ű:"u",ų:"u",Ŵ:"W",ŵ:"w",Ŷ:"Y",ŷ:"y",Ÿ:"Y",Ź:"Z",Ż:"Z",Ž:"Z",ź:"z",ż:"z",ž:"z",Ĳ:"IJ",ĳ:"ij",Œ:"Oe",œ:"oe",ŉ:"'n",ſ:"s"},Q_={"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"},ey={"&amp;":"&","&lt;":"<","&gt;":">","&quot;":'"',"&#39;":"'"},ty={"\\":"\\","'":"'","\n":"n","\r":"r","\u2028":"u2028","\u2029":"u2029"},ry=parseFloat,ny=parseInt,jf=typeof global=="object"&&global&&global.Object===Object&&global,oy=typeof self=="object"&&self&&self.Object===Object&&self,Nt=jf||oy||Function("return this")(),ud=typeof e=="object"&&e&&!e.nodeType&&e,Ao=ud&&typeof t=="object"&&t&&!t.nodeType&&t,Kf=Ao&&Ao.exports===ud,hd=Kf&&jf.process,Pr=(function(){try{var B=Ao&&Ao.require&&Ao.require("util").types;return B||hd&&hd.binding&&hd.binding("util")}catch{}})(),Yf=Pr&&Pr.isArrayBuffer,Xf=Pr&&Pr.isDate,Jf=Pr&&Pr.isMap,Qf=Pr&&Pr.isRegExp,e2=Pr&&Pr.isSet,t2=Pr&&Pr.isTypedArray;function yr(B,X,j){switch(j.length){case 0:return B.call(X);case 1:return B.call(X,j[0]);case 2:return B.call(X,j[0],j[1]);case 3:return B.call(X,j[0],j[1],j[2])}return B.apply(X,j)}function iy(B,X,j,we){for(var De=-1,et=B==null?0:B.length;++De<et;){var Rt=B[De];X(we,Rt,j(Rt),B)}return we}function kr(B,X){for(var j=-1,we=B==null?0:B.length;++j<we&&X(B[j],j,B)!==!1;);return B}function ay(B,X){for(var j=B==null?0:B.length;j--&&X(B[j],j,B)!==!1;);return B}function r2(B,X){for(var j=-1,we=B==null?0:B.length;++j<we;)if(!X(B[j],j,B))return!1;return!0}function Zn(B,X){for(var j=-1,we=B==null?0:B.length,De=0,et=[];++j<we;){var Rt=B[j];X(Rt,j,B)&&(et[De++]=Rt)}return et}function Os(B,X){return!!(B!=null&&B.length)&&di(B,X,0)>-1}function fd(B,X,j){for(var we=-1,De=B==null?0:B.length;++we<De;)if(j(X,B[we]))return!0;return!1}function bt(B,X){for(var j=-1,we=B==null?0:B.length,De=Array(we);++j<we;)De[j]=X(B[j],j,B);return De}function qn(B,X){for(var j=-1,we=X.length,De=B.length;++j<we;)B[De+j]=X[j];return B}function pd(B,X,j,we){var De=-1,et=B==null?0:B.length;for(we&&et&&(j=B[++De]);++De<et;)j=X(j,B[De],De,B);return j}function sy(B,X,j,we){var De=B==null?0:B.length;for(we&&De&&(j=B[--De]);De--;)j=X(j,B[De],De,B);return j}function gd(B,X){for(var j=-1,we=B==null?0:B.length;++j<we;)if(X(B[j],j,B))return!0;return!1}var ly=md("length");function cy(B){return B.split("")}function dy(B){return B.match(k_)||[]}function n2(B,X,j){var we;return j(B,function(De,et,Rt){if(X(De,et,Rt))return we=et,!1}),we}function Cs(B,X,j,we){for(var De=B.length,et=j+(we?1:-1);we?et--:++et<De;)if(X(B[et],et,B))return et;return-1}function di(B,X,j){return X===X?ky(B,X,j):Cs(B,o2,j)}function uy(B,X,j,we){for(var De=j-1,et=B.length;++De<et;)if(we(B[De],X))return De;return-1}function o2(B){return B!==B}function i2(B,X){var j=B==null?0:B.length;return j?bd(B,X)/j:U}function md(B){return function(X){return X==null?o:X[B]}}function vd(B){return function(X){return B==null?o:B[X]}}function a2(B,X,j,we,De){return De(B,function(et,Rt,at){j=we?(we=!1,et):X(j,et,Rt,at)}),j}function hy(B,X){var j=B.length;for(B.sort(X);j--;)B[j]=B[j].value;return B}function bd(B,X){for(var j,we=-1,De=B.length;++we<De;){var et=X(B[we]);et!==o&&(j=j===o?et:j+et)}return j}function wd(B,X){for(var j=-1,we=Array(B);++j<B;)we[j]=X(j);return we}function fy(B,X){return bt(X,function(j){return[j,B[j]]})}function s2(B){return B&&B.slice(0,u2(B)+1).replace(id,"")}function Er(B){return function(X){return B(X)}}function _d(B,X){return bt(X,function(j){return B[j]})}function oa(B,X){return B.has(X)}function l2(B,X){for(var j=-1,we=B.length;++j<we&&di(X,B[j],0)>-1;);return j}function c2(B,X){for(var j=B.length;j--&&di(X,B[j],0)>-1;);return j}function py(B,X){for(var j=B.length,we=0;j--;)B[j]===X&&++we;return we}var gy=vd(J_),my=vd(Q_);function vy(B){return"\\"+ty[B]}function by(B,X){return B==null?o:B[X]}function ui(B){return j_.test(B)}function wy(B){return K_.test(B)}function _y(B){for(var X,j=[];!(X=B.next()).done;)j.push(X.value);return j}function yd(B){var X=-1,j=Array(B.size);return B.forEach(function(we,De){j[++X]=[De,we]}),j}function d2(B,X){return function(j){return B(X(j))}}function jn(B,X){for(var j=-1,we=B.length,De=0,et=[];++j<we;){var Rt=B[j];(Rt===X||Rt===_)&&(B[j]=_,et[De++]=j)}return et}function Ts(B){var X=-1,j=Array(B.size);return B.forEach(function(we){j[++X]=we}),j}function yy(B){var X=-1,j=Array(B.size);return B.forEach(function(we){j[++X]=[we,we]}),j}function ky(B,X,j){for(var we=j-1,De=B.length;++we<De;)if(B[we]===X)return we;return-1}function Ey(B,X,j){for(var we=j+1;we--;)if(B[we]===X)return we;return we}function hi(B){return ui(B)?Sy(B):ly(B)}function Vr(B){return ui(B)?My(B):cy(B)}function u2(B){for(var X=B.length;X--&&b_.test(B.charAt(X)););return X}var xy=vd(ey);function Sy(B){for(var X=dd.lastIndex=0;dd.test(B);)++X;return X}function My(B){return B.match(dd)||[]}function Ay(B){return B.match(q_)||[]}var Kn=(function B(X){X=X==null?Nt:Kn.defaults(Nt.Object(),X,Kn.pick(Nt,Y_));var j=X.Array,we=X.Date,De=X.Error,et=X.Function,Rt=X.Math,at=X.Object,kd=X.RegExp,Iy=X.String,Rr=X.TypeError,Ls=j.prototype,Oy=et.prototype,fi=at.prototype,Ps=X["__core-js_shared__"],Rs=Oy.toString,tt=fi.hasOwnProperty,Cy=0,h2=(function(){var r=/[^.]+$/.exec(Ps&&Ps.keys&&Ps.keys.IE_PROTO||"");return r?"Symbol(src)_1."+r:""})(),$s=fi.toString,Ty=Rs.call(at),Ly=Nt._,Py=kd("^"+Rs.call(tt).replace(od,"\\$&").replace(/hasOwnProperty|(function).*?(?=\\\()| for .+?(?=\\\])/g,"$1.*?")+"$"),Ds=Kf?X.Buffer:o,Yn=X.Symbol,zs=X.Uint8Array,f2=Ds?Ds.allocUnsafe:o,Bs=d2(at.getPrototypeOf,at),p2=at.create,g2=fi.propertyIsEnumerable,Ns=Ls.splice,m2=Yn?Yn.isConcatSpreadable:o,ia=Yn?Yn.iterator:o,Io=Yn?Yn.toStringTag:o,Hs=(function(){try{var r=Po(at,"defineProperty");return r({},"",{}),r}catch{}})(),Ry=X.clearTimeout!==Nt.clearTimeout&&X.clearTimeout,$y=we&&we.now!==Nt.Date.now&&we.now,Dy=X.setTimeout!==Nt.setTimeout&&X.setTimeout,Fs=Rt.ceil,Gs=Rt.floor,Ed=at.getOwnPropertySymbols,zy=Ds?Ds.isBuffer:o,v2=X.isFinite,By=Ls.join,Ny=d2(at.keys,at),$t=Rt.max,jt=Rt.min,Hy=we.now,Fy=X.parseInt,b2=Rt.random,Gy=Ls.reverse,xd=Po(X,"DataView"),aa=Po(X,"Map"),Sd=Po(X,"Promise"),pi=Po(X,"Set"),sa=Po(X,"WeakMap"),la=Po(at,"create"),Us=sa&&new sa,gi={},Uy=Ro(xd),Wy=Ro(aa),Vy=Ro(Sd),Zy=Ro(pi),qy=Ro(sa),Ws=Yn?Yn.prototype:o,ca=Ws?Ws.valueOf:o,w2=Ws?Ws.toString:o;function M(r){if(kt(r)&&!He(r)&&!(r instanceof je)){if(r instanceof $r)return r;if(tt.call(r,"__wrapped__"))return _p(r)}return new $r(r)}var mi=(function(){function r(){}return function(i){if(!yt(i))return{};if(p2)return p2(i);r.prototype=i;var d=new r;return r.prototype=o,d}})();function Vs(){}function $r(r,i){this.__wrapped__=r,this.__actions__=[],this.__chain__=!!i,this.__index__=0,this.__values__=o}M.templateSettings={escape:h_,evaluate:f_,interpolate:Af,variable:"",imports:{_:M}},M.prototype=Vs.prototype,M.prototype.constructor=M,$r.prototype=mi(Vs.prototype),$r.prototype.constructor=$r;function je(r){this.__wrapped__=r,this.__actions__=[],this.__dir__=1,this.__filtered__=!1,this.__iteratees__=[],this.__takeCount__=_e,this.__views__=[]}function jy(){var r=new je(this.__wrapped__);return r.__actions__=ar(this.__actions__),r.__dir__=this.__dir__,r.__filtered__=this.__filtered__,r.__iteratees__=ar(this.__iteratees__),r.__takeCount__=this.__takeCount__,r.__views__=ar(this.__views__),r}function Ky(){if(this.__filtered__){var r=new je(this);r.__dir__=-1,r.__filtered__=!0}else r=this.clone(),r.__dir__*=-1;return r}function Yy(){var r=this.__wrapped__.value(),i=this.__dir__,d=He(r),g=i<0,E=d?r.length:0,A=lE(0,E,this.__views__),L=A.start,$=A.end,H=$-L,oe=g?$:L-1,ee=this.__iteratees__,le=ee.length,ve=0,ke=jt(H,this.__takeCount__);if(!d||!g&&E==H&&ke==H)return U2(r,this.__actions__);var Ie=[];e:for(;H--&&ve<ke;){oe+=i;for(var ze=-1,Oe=r[oe];++ze<le;){var st=ee[ze],Ke=st.iteratee,er=st.type,ln=Ke(Oe);if(er==ce)Oe=ln;else if(!ln){if(er==Ae)continue e;break e}}Ie[ve++]=Oe}return Ie}je.prototype=mi(Vs.prototype),je.prototype.constructor=je;function Oo(r){var i=-1,d=r==null?0:r.length;for(this.clear();++i<d;){var g=r[i];this.set(g[0],g[1])}}function Xy(){this.__data__=la?la(null):{},this.size=0}function Jy(r){var i=this.has(r)&&delete this.__data__[r];return this.size-=i?1:0,i}function Qy(r){var i=this.__data__;if(la){var d=i[r];return d===f?o:d}return tt.call(i,r)?i[r]:o}function ek(r){var i=this.__data__;return la?i[r]!==o:tt.call(i,r)}function tk(r,i){var d=this.__data__;return this.size+=this.has(r)?0:1,d[r]=la&&i===o?f:i,this}Oo.prototype.clear=Xy,Oo.prototype.delete=Jy,Oo.prototype.get=Qy,Oo.prototype.has=ek,Oo.prototype.set=tk;function En(r){var i=-1,d=r==null?0:r.length;for(this.clear();++i<d;){var g=r[i];this.set(g[0],g[1])}}function rk(){this.__data__=[],this.size=0}function nk(r){var i=this.__data__,d=Zs(i,r);return d<0?!1:(d==i.length-1?i.pop():Ns.call(i,d,1),--this.size,!0)}function ok(r){var i=this.__data__,d=Zs(i,r);return d<0?o:i[d][1]}function ik(r){return Zs(this.__data__,r)>-1}function ak(r,i){var d=this.__data__,g=Zs(d,r);return g<0?(++this.size,d.push([r,i])):d[g][1]=i,this}En.prototype.clear=rk,En.prototype.delete=nk,En.prototype.get=ok,En.prototype.has=ik,En.prototype.set=ak;function xn(r){var i=-1,d=r==null?0:r.length;for(this.clear();++i<d;){var g=r[i];this.set(g[0],g[1])}}function sk(){this.size=0,this.__data__={hash:new Oo,map:new(aa||En),string:new Oo}}function lk(r){var i=ol(this,r).delete(r);return this.size-=i?1:0,i}function ck(r){return ol(this,r).get(r)}function dk(r){return ol(this,r).has(r)}function uk(r,i){var d=ol(this,r),g=d.size;return d.set(r,i),this.size+=d.size==g?0:1,this}xn.prototype.clear=sk,xn.prototype.delete=lk,xn.prototype.get=ck,xn.prototype.has=dk,xn.prototype.set=uk;function Co(r){var i=-1,d=r==null?0:r.length;for(this.__data__=new xn;++i<d;)this.add(r[i])}function hk(r){return this.__data__.set(r,f),this}function fk(r){return this.__data__.has(r)}Co.prototype.add=Co.prototype.push=hk,Co.prototype.has=fk;function Zr(r){var i=this.__data__=new En(r);this.size=i.size}function pk(){this.__data__=new En,this.size=0}function gk(r){var i=this.__data__,d=i.delete(r);return this.size=i.size,d}function mk(r){return this.__data__.get(r)}function vk(r){return this.__data__.has(r)}function bk(r,i){var d=this.__data__;if(d instanceof En){var g=d.__data__;if(!aa||g.length<199)return g.push([r,i]),this.size=++d.size,this;d=this.__data__=new xn(g)}return d.set(r,i),this.size=d.size,this}Zr.prototype.clear=pk,Zr.prototype.delete=gk,Zr.prototype.get=mk,Zr.prototype.has=vk,Zr.prototype.set=bk;function _2(r,i){var d=He(r),g=!d&&$o(r),E=!d&&!g&&to(r),A=!d&&!g&&!E&&_i(r),L=d||g||E||A,$=L?wd(r.length,Iy):[],H=$.length;for(var oe in r)(i||tt.call(r,oe))&&!(L&&(oe=="length"||E&&(oe=="offset"||oe=="parent")||A&&(oe=="buffer"||oe=="byteLength"||oe=="byteOffset")||An(oe,H)))&&$.push(oe);return $}function y2(r){var i=r.length;return i?r[Dd(0,i-1)]:o}function wk(r,i){return il(ar(r),To(i,0,r.length))}function _k(r){return il(ar(r))}function Md(r,i,d){(d!==o&&!jr(r[i],d)||d===o&&!(i in r))&&on(r,i,d)}function da(r,i,d){var g=r[i];(!(tt.call(r,i)&&jr(g,d))||d===o&&!(i in r))&&on(r,i,d)}function Zs(r,i){for(var d=r.length;d--;)if(jr(r[d][0],i))return d;return-1}function yk(r,i,d,g){return Xn(r,function(E,A,L){i(g,E,d(E),L)}),g}function k2(r,i){return r&&sn(i,Ht(i),r)}function kk(r,i){return r&&sn(i,lr(i),r)}function on(r,i,d){i=="__proto__"&&Hs?Hs(r,i,{configurable:!0,enumerable:!0,value:d,writable:!0}):r[i]=d}function Ad(r,i){for(var d=-1,g=i.length,E=j(g),A=r==null;++d<g;)E[d]=A?o:lu(r,i[d]);return E}function To(r,i,d){return r===r&&(d!==o&&(r=r<=d?r:d),i!==o&&(r=r>=i?r:i)),r}function Dr(r,i,d,g,E,A){var L,$=i&m,H=i&w,oe=i&b;if(d&&(L=E?d(r,g,E,A):d(r)),L!==o)return L;if(!yt(r))return r;var ee=He(r);if(ee){if(L=dE(r),!$)return ar(r,L)}else{var le=Kt(r),ve=le==y||le==ne;if(to(r))return Z2(r,$);if(le==z||le==ht||ve&&!E){if(L=H||ve?{}:up(r),!$)return H?Qk(r,kk(L,r)):Jk(r,k2(L,r))}else{if(!ct[le])return E?r:{};L=uE(r,le,$)}}A||(A=new Zr);var ke=A.get(r);if(ke)return ke;A.set(r,L),Hp(r)?r.forEach(function(ze){L.add(Dr(ze,i,d,ze,r,A))}):Bp(r)&&r.forEach(function(ze,Oe){L.set(Oe,Dr(ze,i,d,Oe,r,A))});var Ie=ee?o:(oe?H?qd:Zd:H?lr:Ht)(r);return kr(Ie||r,function(ze,Oe){Ie&&(Oe=ze,ze=r[Oe]),da(L,Oe,Dr(ze,i,d,Oe,r,A))}),L}function Ek(r){var i=Ht(r);return function(d){return E2(d,r,i)}}function E2(r,i,d){var g=d.length;if(r==null)return!g;for(r=at(r);g--;){var E=d[g],A=i[E],L=r[E];if(L===o&&!(E in r)||!A(L))return!1}return!0}function x2(r,i,d){if(typeof r!="function")throw new Rr(l);return va(function(){r.apply(o,d)},i)}function ua(r,i,d,g){var E=-1,A=Os,L=!0,$=r.length,H=[],oe=i.length;if(!$)return H;d&&(i=bt(i,Er(d))),g?(A=fd,L=!1):i.length>=s&&(A=oa,L=!1,i=new Co(i));e:for(;++E<$;){var ee=r[E],le=d==null?ee:d(ee);if(ee=g||ee!==0?ee:0,L&&le===le){for(var ve=oe;ve--;)if(i[ve]===le)continue e;H.push(ee)}else A(i,le,g)||H.push(ee)}return H}var Xn=X2(an),S2=X2(Od,!0);function xk(r,i){var d=!0;return Xn(r,function(g,E,A){return d=!!i(g,E,A),d}),d}function qs(r,i,d){for(var g=-1,E=r.length;++g<E;){var A=r[g],L=i(A);if(L!=null&&($===o?L===L&&!Sr(L):d(L,$)))var $=L,H=A}return H}function Sk(r,i,d,g){var E=r.length;for(d=Ue(d),d<0&&(d=-d>E?0:E+d),g=g===o||g>E?E:Ue(g),g<0&&(g+=E),g=d>g?0:Gp(g);d<g;)r[d++]=i;return r}function M2(r,i){var d=[];return Xn(r,function(g,E,A){i(g,E,A)&&d.push(g)}),d}function Ut(r,i,d,g,E){var A=-1,L=r.length;for(d||(d=fE),E||(E=[]);++A<L;){var $=r[A];i>0&&d($)?i>1?Ut($,i-1,d,g,E):qn(E,$):g||(E[E.length]=$)}return E}var Id=J2(),A2=J2(!0);function an(r,i){return r&&Id(r,i,Ht)}function Od(r,i){return r&&A2(r,i,Ht)}function js(r,i){return Zn(i,function(d){return In(r[d])})}function Lo(r,i){i=Qn(i,r);for(var d=0,g=i.length;r!=null&&d<g;)r=r[qr(i[d++])];return d&&d==g?r:o}function I2(r,i,d){var g=i(r);return He(r)?g:qn(g,d(r))}function Jt(r){return r==null?r===o?Me:O:Io&&Io in at(r)?sE(r):_E(r)}function Cd(r,i){return r>i}function Mk(r,i){return r!=null&&tt.call(r,i)}function Ak(r,i){return r!=null&&i in at(r)}function Ik(r,i,d){return r>=jt(i,d)&&r<$t(i,d)}function Td(r,i,d){for(var g=d?fd:Os,E=r[0].length,A=r.length,L=A,$=j(A),H=1/0,oe=[];L--;){var ee=r[L];L&&i&&(ee=bt(ee,Er(i))),H=jt(ee.length,H),$[L]=!d&&(i||E>=120&&ee.length>=120)?new Co(L&&ee):o}ee=r[0];var le=-1,ve=$[0];e:for(;++le<E&&oe.length<H;){var ke=ee[le],Ie=i?i(ke):ke;if(ke=d||ke!==0?ke:0,!(ve?oa(ve,Ie):g(oe,Ie,d))){for(L=A;--L;){var ze=$[L];if(!(ze?oa(ze,Ie):g(r[L],Ie,d)))continue e}ve&&ve.push(Ie),oe.push(ke)}}return oe}function Ok(r,i,d,g){return an(r,function(E,A,L){i(g,d(E),A,L)}),g}function ha(r,i,d){i=Qn(i,r),r=gp(r,i);var g=r==null?r:r[qr(Br(i))];return g==null?o:yr(g,r,d)}function O2(r){return kt(r)&&Jt(r)==ht}function Ck(r){return kt(r)&&Jt(r)==Bt}function Tk(r){return kt(r)&&Jt(r)==it}function fa(r,i,d,g,E){return r===i?!0:r==null||i==null||!kt(r)&&!kt(i)?r!==r&&i!==i:Lk(r,i,d,g,fa,E)}function Lk(r,i,d,g,E,A){var L=He(r),$=He(i),H=L?Ge:Kt(r),oe=$?Ge:Kt(i);H=H==ht?z:H,oe=oe==ht?z:oe;var ee=H==z,le=oe==z,ve=H==oe;if(ve&&to(r)){if(!to(i))return!1;L=!0,ee=!1}if(ve&&!ee)return A||(A=new Zr),L||_i(r)?lp(r,i,d,g,E,A):iE(r,i,H,d,g,E,A);if(!(d&v)){var ke=ee&&tt.call(r,"__wrapped__"),Ie=le&&tt.call(i,"__wrapped__");if(ke||Ie){var ze=ke?r.value():r,Oe=Ie?i.value():i;return A||(A=new Zr),E(ze,Oe,d,g,A)}}return ve?(A||(A=new Zr),aE(r,i,d,g,E,A)):!1}function Pk(r){return kt(r)&&Kt(r)==Z}function Ld(r,i,d,g){var E=d.length,A=E,L=!g;if(r==null)return!A;for(r=at(r);E--;){var $=d[E];if(L&&$[2]?$[1]!==r[$[0]]:!($[0]in r))return!1}for(;++E<A;){$=d[E];var H=$[0],oe=r[H],ee=$[1];if(L&&$[2]){if(oe===o&&!(H in r))return!1}else{var le=new Zr;if(g)var ve=g(oe,ee,H,r,i,le);if(!(ve===o?fa(ee,oe,3,g,le):ve))return!1}}return!0}function C2(r){return!yt(r)||gE(r)?!1:(In(r)?Py:A_).test(Ro(r))}function Rk(r){return kt(r)&&Jt(r)==F}function $k(r){return kt(r)&&Kt(r)==de}function Dk(r){return kt(r)&&ul(r.length)&&!!pt[Jt(r)]}function T2(r){return typeof r=="function"?r:r==null?cr:typeof r=="object"?He(r)?R2(r[0],r[1]):P2(r):eg(r)}function Pd(r){if(!ma(r))return Ny(r);var i=[];for(var d in at(r))tt.call(r,d)&&d!="constructor"&&i.push(d);return i}function zk(r){if(!yt(r))return wE(r);var i=ma(r),d=[];for(var g in r)g=="constructor"&&(i||!tt.call(r,g))||d.push(g);return d}function Rd(r,i){return r<i}function L2(r,i){var d=-1,g=sr(r)?j(r.length):[];return Xn(r,function(E,A,L){g[++d]=i(E,A,L)}),g}function P2(r){var i=Kd(r);return i.length==1&&i[0][2]?fp(i[0][0],i[0][1]):function(d){return d===r||Ld(d,r,i)}}function R2(r,i){return Xd(r)&&hp(i)?fp(qr(r),i):function(d){var g=lu(d,r);return g===o&&g===i?cu(d,r):fa(i,g,3)}}function Ks(r,i,d,g,E){r!==i&&Id(i,function(A,L){if(E||(E=new Zr),yt(A))Bk(r,i,L,d,Ks,g,E);else{var $=g?g(Qd(r,L),A,L+"",r,i,E):o;$===o&&($=A),Md(r,L,$)}},lr)}function Bk(r,i,d,g,E,A,L){var $=Qd(r,d),H=Qd(i,d),oe=L.get(H);if(oe){Md(r,d,oe);return}var ee=A?A($,H,d+"",r,i,L):o,le=ee===o;if(le){var ve=He(H),ke=!ve&&to(H),Ie=!ve&&!ke&&_i(H);ee=H,ve||ke||Ie?He($)?ee=$:St($)?ee=ar($):ke?(le=!1,ee=Z2(H,!0)):Ie?(le=!1,ee=q2(H,!0)):ee=[]:ba(H)||$o(H)?(ee=$,$o($)?ee=Up($):(!yt($)||In($))&&(ee=up(H))):le=!1}le&&(L.set(H,ee),E(ee,H,g,A,L),L.delete(H)),Md(r,d,ee)}function $2(r,i){var d=r.length;if(d)return i+=i<0?d:0,An(i,d)?r[i]:o}function D2(r,i,d){i.length?i=bt(i,function(E){return He(E)?function(A){return Lo(A,E.length===1?E[0]:E)}:E}):i=[cr];var g=-1;return i=bt(i,Er(Ce())),hy(L2(r,function(E,A,L){return{criteria:bt(i,function($){return $(E)}),index:++g,value:E}}),function(E,A){return Xk(E,A,d)})}function Nk(r,i){return z2(r,i,function(d,g){return cu(r,g)})}function z2(r,i,d){for(var g=-1,E=i.length,A={};++g<E;){var L=i[g],$=Lo(r,L);d($,L)&&pa(A,Qn(L,r),$)}return A}function Hk(r){return function(i){return Lo(i,r)}}function $d(r,i,d,g){var E=g?uy:di,A=-1,L=i.length,$=r;for(r===i&&(i=ar(i)),d&&($=bt(r,Er(d)));++A<L;)for(var H=0,oe=i[A],ee=d?d(oe):oe;(H=E($,ee,H,g))>-1;)$!==r&&Ns.call($,H,1),Ns.call(r,H,1);return r}function B2(r,i){for(var d=r?i.length:0,g=d-1;d--;){var E=i[d];if(d==g||E!==A){var A=E;An(E)?Ns.call(r,E,1):Nd(r,E)}}return r}function Dd(r,i){return r+Gs(b2()*(i-r+1))}function Fk(r,i,d,g){for(var E=-1,A=$t(Fs((i-r)/(d||1)),0),L=j(A);A--;)L[g?A:++E]=r,r+=d;return L}function zd(r,i){var d="";if(!r||i<1||i>Ee)return d;do i%2&&(d+=r),i=Gs(i/2),i&&(r+=r);while(i);return d}function Ve(r,i){return eu(pp(r,i,cr),r+"")}function Gk(r){return y2(yi(r))}function Uk(r,i){var d=yi(r);return il(d,To(i,0,d.length))}function pa(r,i,d,g){if(!yt(r))return r;i=Qn(i,r);for(var E=-1,A=i.length,L=A-1,$=r;$!=null&&++E<A;){var H=qr(i[E]),oe=d;if(H==="__proto__"||H==="constructor"||H==="prototype")return r;if(E!=L){var ee=$[H];oe=g?g(ee,H,$):o,oe===o&&(oe=yt(ee)?ee:An(i[E+1])?[]:{})}da($,H,oe),$=$[H]}return r}var N2=Us?function(r,i){return Us.set(r,i),r}:cr,Wk=Hs?function(r,i){return Hs(r,"toString",{configurable:!0,enumerable:!1,value:uu(i),writable:!0})}:cr;function Vk(r){return il(yi(r))}function zr(r,i,d){var g=-1,E=r.length;i<0&&(i=-i>E?0:E+i),d=d>E?E:d,d<0&&(d+=E),E=i>d?0:d-i>>>0,i>>>=0;for(var A=j(E);++g<E;)A[g]=r[g+i];return A}function Zk(r,i){var d;return Xn(r,function(g,E,A){return d=i(g,E,A),!d}),!!d}function Ys(r,i,d){var g=0,E=r==null?g:r.length;if(typeof i=="number"&&i===i&&E<=he){for(;g<E;){var A=g+E>>>1,L=r[A];L!==null&&!Sr(L)&&(d?L<=i:L<i)?g=A+1:E=A}return E}return Bd(r,i,cr,d)}function Bd(r,i,d,g){var E=0,A=r==null?0:r.length;if(A===0)return 0;i=d(i);for(var L=i!==i,$=i===null,H=Sr(i),oe=i===o;E<A;){var ee=Gs((E+A)/2),le=d(r[ee]),ve=le!==o,ke=le===null,Ie=le===le,ze=Sr(le);if(L)var Oe=g||Ie;else oe?Oe=Ie&&(g||ve):$?Oe=Ie&&ve&&(g||!ke):H?Oe=Ie&&ve&&!ke&&(g||!ze):ke||ze?Oe=!1:Oe=g?le<=i:le<i;Oe?E=ee+1:A=ee}return jt(A,pe)}function H2(r,i){for(var d=-1,g=r.length,E=0,A=[];++d<g;){var L=r[d],$=i?i(L):L;if(!d||!jr($,H)){var H=$;A[E++]=L===0?0:L}}return A}function F2(r){return typeof r=="number"?r:Sr(r)?U:+r}function xr(r){if(typeof r=="string")return r;if(He(r))return bt(r,xr)+"";if(Sr(r))return w2?w2.call(r):"";var i=r+"";return i=="0"&&1/r==-1/0?"-0":i}function Jn(r,i,d){var g=-1,E=Os,A=r.length,L=!0,$=[],H=$;if(d)L=!1,E=fd;else if(A>=s){var oe=i?null:nE(r);if(oe)return Ts(oe);L=!1,E=oa,H=new Co}else H=i?[]:$;e:for(;++g<A;){var ee=r[g],le=i?i(ee):ee;if(ee=d||ee!==0?ee:0,L&&le===le){for(var ve=H.length;ve--;)if(H[ve]===le)continue e;i&&H.push(le),$.push(ee)}else E(H,le,d)||(H!==$&&H.push(le),$.push(ee))}return $}function Nd(r,i){i=Qn(i,r);var d=-1,g=i.length;if(!g)return!0;for(;++d<g;){var E=qr(i[d]);if(E==="__proto__"&&!tt.call(r,"__proto__")||(E==="constructor"||E==="prototype")&&d<g-1)return!1}var A=gp(r,i);return A==null||delete A[qr(Br(i))]}function G2(r,i,d,g){return pa(r,i,d(Lo(r,i)),g)}function Xs(r,i,d,g){for(var E=r.length,A=g?E:-1;(g?A--:++A<E)&&i(r[A],A,r););return d?zr(r,g?0:A,g?A+1:E):zr(r,g?A+1:0,g?E:A)}function U2(r,i){var d=r;return d instanceof je&&(d=d.value()),pd(i,function(g,E){return E.func.apply(E.thisArg,qn([g],E.args))},d)}function Hd(r,i,d){var g=r.length;if(g<2)return g?Jn(r[0]):[];for(var E=-1,A=j(g);++E<g;)for(var L=r[E],$=-1;++$<g;)$!=E&&(A[E]=ua(A[E]||L,r[$],i,d));return Jn(Ut(A,1),i,d)}function W2(r,i,d){for(var g=-1,E=r.length,A=i.length,L={};++g<E;){var $=g<A?i[g]:o;d(L,r[g],$)}return L}function Fd(r){return St(r)?r:[]}function Gd(r){return typeof r=="function"?r:cr}function Qn(r,i){return He(r)?r:Xd(r,i)?[r]:wp(rt(r))}var qk=Ve;function eo(r,i,d){var g=r.length;return d=d===o?g:d,!i&&d>=g?r:zr(r,i,d)}var V2=Ry||function(r){return Nt.clearTimeout(r)};function Z2(r,i){if(i)return r.slice();var d=r.length,g=f2?f2(d):new r.constructor(d);return r.copy(g),g}function Ud(r){var i=new r.constructor(r.byteLength);return new zs(i).set(new zs(r)),i}function jk(r,i){var d=i?Ud(r.buffer):r.buffer;return new r.constructor(d,r.byteOffset,r.byteLength)}function Kk(r){var i=new r.constructor(r.source,Of.exec(r));return i.lastIndex=r.lastIndex,i}function Yk(r){return ca?at(ca.call(r)):{}}function q2(r,i){var d=i?Ud(r.buffer):r.buffer;return new r.constructor(d,r.byteOffset,r.length)}function j2(r,i){if(r!==i){var d=r!==o,g=r===null,E=r===r,A=Sr(r),L=i!==o,$=i===null,H=i===i,oe=Sr(i);if(!$&&!oe&&!A&&r>i||A&&L&&H&&!$&&!oe||g&&L&&H||!d&&H||!E)return 1;if(!g&&!A&&!oe&&r<i||oe&&d&&E&&!g&&!A||$&&d&&E||!L&&E||!H)return-1}return 0}function Xk(r,i,d){for(var g=-1,E=r.criteria,A=i.criteria,L=E.length,$=d.length;++g<L;){var H=j2(E[g],A[g]);if(H)return g>=$?H:H*(d[g]=="desc"?-1:1)}return r.index-i.index}function K2(r,i,d,g){for(var E=-1,A=r.length,L=d.length,$=-1,H=i.length,oe=$t(A-L,0),ee=j(H+oe),le=!g;++$<H;)ee[$]=i[$];for(;++E<L;)(le||E<A)&&(ee[d[E]]=r[E]);for(;oe--;)ee[$++]=r[E++];return ee}function Y2(r,i,d,g){for(var E=-1,A=r.length,L=-1,$=d.length,H=-1,oe=i.length,ee=$t(A-$,0),le=j(ee+oe),ve=!g;++E<ee;)le[E]=r[E];for(var ke=E;++H<oe;)le[ke+H]=i[H];for(;++L<$;)(ve||E<A)&&(le[ke+d[L]]=r[E++]);return le}function ar(r,i){var d=-1,g=r.length;for(i||(i=j(g));++d<g;)i[d]=r[d];return i}function sn(r,i,d,g){var E=!d;d||(d={});for(var A=-1,L=i.length;++A<L;){var $=i[A],H=g?g(d[$],r[$],$,d,r):o;H===o&&(H=r[$]),E?on(d,$,H):da(d,$,H)}return d}function Jk(r,i){return sn(r,Yd(r),i)}function Qk(r,i){return sn(r,cp(r),i)}function Js(r,i){return function(d,g){var E=He(d)?iy:yk,A=i?i():{};return E(d,r,Ce(g,2),A)}}function vi(r){return Ve(function(i,d){var g=-1,E=d.length,A=E>1?d[E-1]:o,L=E>2?d[2]:o;for(A=r.length>3&&typeof A=="function"?(E--,A):o,L&&Qt(d[0],d[1],L)&&(A=E<3?o:A,E=1),i=at(i);++g<E;){var $=d[g];$&&r(i,$,g,A)}return i})}function X2(r,i){return function(d,g){if(d==null)return d;if(!sr(d))return r(d,g);for(var E=d.length,A=i?E:-1,L=at(d);(i?A--:++A<E)&&g(L[A],A,L)!==!1;);return d}}function J2(r){return function(i,d,g){for(var E=-1,A=at(i),L=g(i),$=L.length;$--;){var H=L[r?$:++E];if(d(A[H],H,A)===!1)break}return i}}function eE(r,i,d){var g=i&S,E=ga(r);function A(){return(this&&this!==Nt&&this instanceof A?E:r).apply(g?d:this,arguments)}return A}function Q2(r){return function(i){i=rt(i);var d=ui(i)?Vr(i):o,g=d?d[0]:i.charAt(0),E=d?eo(d,1).join(""):i.slice(1);return g[r]()+E}}function bi(r){return function(i){return pd(Jp(Xp(i).replace(V_,"")),r,"")}}function ga(r){return function(){var i=arguments;switch(i.length){case 0:return new r;case 1:return new r(i[0]);case 2:return new r(i[0],i[1]);case 3:return new r(i[0],i[1],i[2]);case 4:return new r(i[0],i[1],i[2],i[3]);case 5:return new r(i[0],i[1],i[2],i[3],i[4]);case 6:return new r(i[0],i[1],i[2],i[3],i[4],i[5]);case 7:return new r(i[0],i[1],i[2],i[3],i[4],i[5],i[6])}var d=mi(r.prototype),g=r.apply(d,i);return yt(g)?g:d}}function tE(r,i,d){var g=ga(r);function E(){for(var A=arguments.length,L=j(A),$=A,H=wi(E);$--;)L[$]=arguments[$];var oe=A<3&&L[0]!==H&&L[A-1]!==H?[]:jn(L,H);return A-=oe.length,A<d?op(r,i,Qs,E.placeholder,o,L,oe,o,o,d-A):yr(this&&this!==Nt&&this instanceof E?g:r,this,L)}return E}function ep(r){return function(i,d,g){var E=at(i);if(!sr(i)){var A=Ce(d,3);i=Ht(i),d=function($){return A(E[$],$,E)}}var L=r(i,d,g);return L>-1?E[A?i[L]:L]:o}}function tp(r){return Mn(function(i){var d=i.length,g=d,E=$r.prototype.thru;for(r&&i.reverse();g--;){var A=i[g];if(typeof A!="function")throw new Rr(l);if(E&&!L&&nl(A)=="wrapper")var L=new $r([],!0)}for(g=L?g:d;++g<d;){A=i[g];var $=nl(A),H=$=="wrapper"?jd(A):o;H&&Jd(H[0])&&H[1]==(N|R|G|fe)&&!H[4].length&&H[9]==1?L=L[nl(H[0])].apply(L,H[3]):L=A.length==1&&Jd(A)?L[$]():L.thru(A)}return function(){var oe=arguments,ee=oe[0];if(L&&oe.length==1&&He(ee))return L.plant(ee).value();for(var le=0,ve=d?i[le].apply(this,oe):ee;++le<d;)ve=i[le].call(this,ve);return ve}})}function Qs(r,i,d,g,E,A,L,$,H,oe){var ee=i&N,le=i&S,ve=i&I,ke=i&(R|V),Ie=i&ge,ze=ve?o:ga(r);function Oe(){for(var st=arguments.length,Ke=j(st),er=st;er--;)Ke[er]=arguments[er];if(ke)var ln=wi(Oe),ro=py(Ke,ln);if(g&&(Ke=K2(Ke,g,E,ke)),A&&(Ke=Y2(Ke,A,L,ke)),st-=ro,ke&&st<oe){var Mt=jn(Ke,ln);return op(r,i,Qs,Oe.placeholder,d,Ke,Mt,$,H,oe-st)}var Kr=le?d:this,Cn=ve?Kr[r]:r;return st=Ke.length,$?Ke=yE(Ke,$):Ie&&st>1&&Ke.reverse(),ee&&H<st&&(Ke.length=H),this&&this!==Nt&&this instanceof Oe&&(Cn=ze||ga(Cn)),Cn.apply(Kr,Ke)}return Oe}function rp(r,i){return function(d,g){return Ok(d,r,i(g),{})}}function el(r,i){return function(d,g){var E;if(d===o&&g===o)return i;if(d!==o&&(E=d),g!==o){if(E===o)return g;typeof d=="string"||typeof g=="string"?(d=xr(d),g=xr(g)):(d=F2(d),g=F2(g)),E=r(d,g)}return E}}function Wd(r){return Mn(function(i){return i=bt(i,Er(Ce())),Ve(function(d){var g=this;return r(i,function(E){return yr(E,g,d)})})})}function tl(r,i){i=i===o?" ":xr(i);var d=i.length;if(d<2)return d?zd(i,r):i;var g=zd(i,Fs(r/hi(i)));return ui(i)?eo(Vr(g),0,r).join(""):g.slice(0,r)}function rE(r,i,d,g){var E=i&S,A=ga(r);function L(){for(var $=-1,H=arguments.length,oe=-1,ee=g.length,le=j(ee+H),ve=this&&this!==Nt&&this instanceof L?A:r;++oe<ee;)le[oe]=g[oe];for(;H--;)le[oe++]=arguments[++$];return yr(ve,E?d:this,le)}return L}function np(r){return function(i,d,g){return g&&typeof g!="number"&&Qt(i,d,g)&&(d=g=o),i=On(i),d===o?(d=i,i=0):d=On(d),g=g===o?i<d?1:-1:On(g),Fk(i,d,g,r)}}function rl(r){return function(i,d){return typeof i=="string"&&typeof d=="string"||(i=Nr(i),d=Nr(d)),r(i,d)}}function op(r,i,d,g,E,A,L,$,H,oe){var ee=i&R,le=ee?L:o,ve=ee?o:L,ke=ee?A:o,Ie=ee?o:A;i|=ee?G:re,i&=~(ee?re:G),i&C||(i&=~(S|I));var ze=[r,i,E,ke,le,Ie,ve,$,H,oe],Oe=d.apply(o,ze);return Jd(r)&&mp(Oe,ze),Oe.placeholder=g,vp(Oe,r,i)}function Vd(r){var i=Rt[r];return function(d,g){if(d=Nr(d),g=g==null?0:jt(Ue(g),292),g&&v2(d)){var E=(rt(d)+"e").split("e");return E=(rt(i(E[0]+"e"+(+E[1]+g)))+"e").split("e"),+(E[0]+"e"+(+E[1]-g))}return i(d)}}var nE=pi&&1/Ts(new pi([,-0]))[1]==ae?function(r){return new pi(r)}:pu;function ip(r){return function(i){var d=Kt(i);return d==Z?yd(i):d==de?yy(i):fy(i,r(i))}}function Sn(r,i,d,g,E,A,L,$){var H=i&I;if(!H&&typeof r!="function")throw new Rr(l);var oe=g?g.length:0;if(oe||(i&=~(G|re),g=E=o),L=L===o?L:$t(Ue(L),0),$=$===o?$:Ue($),oe-=E?E.length:0,i&re){var ee=g,le=E;g=E=o}var ve=H?o:jd(r),ke=[r,i,d,g,E,ee,le,A,L,$];if(ve&&bE(ke,ve),r=ke[0],i=ke[1],d=ke[2],g=ke[3],E=ke[4],$=ke[9]=ke[9]===o?H?0:r.length:$t(ke[9]-oe,0),!$&&i&(R|V)&&(i&=~(R|V)),!i||i==S)var Ie=eE(r,i,d);else i==R||i==V?Ie=tE(r,i,$):(i==G||i==(S|G))&&!E.length?Ie=rE(r,i,d,g):Ie=Qs.apply(o,ke);return vp((ve?N2:mp)(Ie,ke),r,i)}function ap(r,i,d,g){return r===o||jr(r,fi[d])&&!tt.call(g,d)?i:r}function sp(r,i,d,g,E,A){return yt(r)&&yt(i)&&(A.set(i,r),Ks(r,i,o,sp,A),A.delete(i)),r}function oE(r){return ba(r)?o:r}function lp(r,i,d,g,E,A){var L=d&v,$=r.length,H=i.length;if($!=H&&!(L&&H>$))return!1;var oe=A.get(r),ee=A.get(i);if(oe&&ee)return oe==i&&ee==r;var le=-1,ve=!0,ke=d&k?new Co:o;for(A.set(r,i),A.set(i,r);++le<$;){var Ie=r[le],ze=i[le];if(g)var Oe=L?g(ze,Ie,le,i,r,A):g(Ie,ze,le,r,i,A);if(Oe!==o){if(Oe)continue;ve=!1;break}if(ke){if(!gd(i,function(st,Ke){if(!oa(ke,Ke)&&(Ie===st||E(Ie,st,d,g,A)))return ke.push(Ke)})){ve=!1;break}}else if(!(Ie===ze||E(Ie,ze,d,g,A))){ve=!1;break}}return A.delete(r),A.delete(i),ve}function iE(r,i,d,g,E,A,L){switch(d){case Lr:if(r.byteLength!=i.byteLength||r.byteOffset!=i.byteOffset)return!1;r=r.buffer,i=i.buffer;case Bt:return!(r.byteLength!=i.byteLength||!A(new zs(r),new zs(i)));case vt:case it:case T:return jr(+r,+i);case qt:return r.name==i.name&&r.message==i.message;case F:case me:return r==i+"";case Z:var $=yd;case de:var H=g&v;if($||($=Ts),r.size!=i.size&&!H)return!1;var oe=L.get(r);if(oe)return oe==i;g|=k,L.set(r,i);var ee=lp($(r),$(i),g,E,A,L);return L.delete(r),ee;case ue:if(ca)return ca.call(r)==ca.call(i)}return!1}function aE(r,i,d,g,E,A){var L=d&v,$=Zd(r),H=$.length;if(H!=Zd(i).length&&!L)return!1;for(var oe=H;oe--;){var ee=$[oe];if(!(L?ee in i:tt.call(i,ee)))return!1}var le=A.get(r),ve=A.get(i);if(le&&ve)return le==i&&ve==r;var ke=!0;A.set(r,i),A.set(i,r);for(var Ie=L;++oe<H;){ee=$[oe];var ze=r[ee],Oe=i[ee];if(g)var st=L?g(Oe,ze,ee,i,r,A):g(ze,Oe,ee,r,i,A);if(!(st===o?ze===Oe||E(ze,Oe,d,g,A):st)){ke=!1;break}Ie||(Ie=ee=="constructor")}if(ke&&!Ie){var Ke=r.constructor,er=i.constructor;Ke!=er&&"constructor"in r&&"constructor"in i&&!(typeof Ke=="function"&&Ke instanceof Ke&&typeof er=="function"&&er instanceof er)&&(ke=!1)}return A.delete(r),A.delete(i),ke}function Mn(r){return eu(pp(r,o,Ep),r+"")}function Zd(r){return I2(r,Ht,Yd)}function qd(r){return I2(r,lr,cp)}var jd=Us?function(r){return Us.get(r)}:pu;function nl(r){for(var i=r.name+"",d=gi[i],g=tt.call(gi,i)?d.length:0;g--;){var E=d[g],A=E.func;if(A==null||A==r)return E.name}return i}function wi(r){return(tt.call(M,"placeholder")?M:r).placeholder}function Ce(){var r=M.iteratee||hu;return r=r===hu?T2:r,arguments.length?r(arguments[0],arguments[1]):r}function ol(r,i){var d=r.__data__;return pE(i)?d[typeof i=="string"?"string":"hash"]:d.map}function Kd(r){for(var i=Ht(r),d=i.length;d--;){var g=i[d],E=r[g];i[d]=[g,E,hp(E)]}return i}function Po(r,i){var d=by(r,i);return C2(d)?d:o}function sE(r){var i=tt.call(r,Io),d=r[Io];try{r[Io]=o;var g=!0}catch{}var E=$s.call(r);return g&&(i?r[Io]=d:delete r[Io]),E}var Yd=Ed?function(r){return r==null?[]:(r=at(r),Zn(Ed(r),function(i){return g2.call(r,i)}))}:gu,cp=Ed?function(r){for(var i=[];r;)qn(i,Yd(r)),r=Bs(r);return i}:gu,Kt=Jt;(xd&&Kt(new xd(new ArrayBuffer(1)))!=Lr||aa&&Kt(new aa)!=Z||Sd&&Kt(Sd.resolve())!=ie||pi&&Kt(new pi)!=de||sa&&Kt(new sa)!=Xe)&&(Kt=function(r){var i=Jt(r),d=i==z?r.constructor:o,g=d?Ro(d):"";if(g)switch(g){case Uy:return Lr;case Wy:return Z;case Vy:return ie;case Zy:return de;case qy:return Xe}return i});function lE(r,i,d){for(var g=-1,E=d.length;++g<E;){var A=d[g],L=A.size;switch(A.type){case"drop":r+=L;break;case"dropRight":i-=L;break;case"take":i=jt(i,r+L);break;case"takeRight":r=$t(r,i-L)}}return{start:r,end:i}}function cE(r){var i=r.match(__);return i?i[1].split(y_):[]}function dp(r,i,d){i=Qn(i,r);for(var g=-1,E=i.length,A=!1;++g<E;){var L=qr(i[g]);if(!(A=r!=null&&d(r,L)))break;r=r[L]}return A||++g!=E?A:(E=r==null?0:r.length,!!E&&ul(E)&&An(L,E)&&(He(r)||$o(r)))}function dE(r){var i=r.length,d=new r.constructor(i);return i&&typeof r[0]=="string"&&tt.call(r,"index")&&(d.index=r.index,d.input=r.input),d}function up(r){return typeof r.constructor=="function"&&!ma(r)?mi(Bs(r)):{}}function uE(r,i,d){var g=r.constructor;switch(i){case Bt:return Ud(r);case vt:case it:return new g(+r);case Lr:return jk(r,d);case ir:case kn:case ft:case Vn:case xo:case _r:case li:case ra:case na:return q2(r,d);case Z:return new g;case T:case me:return new g(r);case F:return Kk(r);case de:return new g;case ue:return Yk(r)}}function hE(r,i){var d=i.length;if(!d)return r;var g=d-1;return i[g]=(d>1?"& ":"")+i[g],i=i.join(d>2?", ":" "),r.replace(w_,`{
/* [wrapped with `+i+`] */
`)}function fE(r){return He(r)||$o(r)||!!(m2&&r&&r[m2])}function An(r,i){var d=typeof r;return i=i??Ee,!!i&&(d=="number"||d!="symbol"&&O_.test(r))&&r>-1&&r%1==0&&r<i}function Qt(r,i,d){if(!yt(d))return!1;var g=typeof i;return(g=="number"?sr(d)&&An(i,d.length):g=="string"&&i in d)?jr(d[i],r):!1}function Xd(r,i){if(He(r))return!1;var d=typeof r;return d=="number"||d=="symbol"||d=="boolean"||r==null||Sr(r)?!0:g_.test(r)||!p_.test(r)||i!=null&&r in at(i)}function pE(r){var i=typeof r;return i=="string"||i=="number"||i=="symbol"||i=="boolean"?r!=="__proto__":r===null}function Jd(r){var i=nl(r),d=M[i];if(typeof d!="function"||!(i in je.prototype))return!1;if(r===d)return!0;var g=jd(d);return!!g&&r===g[0]}function gE(r){return!!h2&&h2 in r}var mE=Ps?In:mu;function ma(r){var i=r&&r.constructor;return r===(typeof i=="function"&&i.prototype||fi)}function hp(r){return r===r&&!yt(r)}function fp(r,i){return function(d){return d==null?!1:d[r]===i&&(i!==o||r in at(d))}}function vE(r){var i=cl(r,function(g){return d.size===p&&d.clear(),g}),d=i.cache;return i}function bE(r,i){var d=r[1],g=i[1],E=d|g,A=E<(S|I|N),L=g==N&&d==R||g==N&&d==fe&&r[7].length<=i[8]||g==(N|fe)&&i[7].length<=i[8]&&d==R;if(!(A||L))return r;g&S&&(r[2]=i[2],E|=d&S?0:C);var $=i[3];if($){var H=r[3];r[3]=H?K2(H,$,i[4]):$,r[4]=H?jn(r[3],_):i[4]}return $=i[5],$&&(H=r[5],r[5]=H?Y2(H,$,i[6]):$,r[6]=H?jn(r[5],_):i[6]),$=i[7],$&&(r[7]=$),g&N&&(r[8]=r[8]==null?i[8]:jt(r[8],i[8])),r[9]==null&&(r[9]=i[9]),r[0]=i[0],r[1]=E,r}function wE(r){var i=[];if(r!=null)for(var d in at(r))i.push(d);return i}function _E(r){return $s.call(r)}function pp(r,i,d){return i=$t(i===o?r.length-1:i,0),function(){for(var g=arguments,E=-1,A=$t(g.length-i,0),L=j(A);++E<A;)L[E]=g[i+E];E=-1;for(var $=j(i+1);++E<i;)$[E]=g[E];return $[i]=d(L),yr(r,this,$)}}function gp(r,i){return i.length<2?r:Lo(r,zr(i,0,-1))}function yE(r,i){for(var d=r.length,g=jt(i.length,d),E=ar(r);g--;){var A=i[g];r[g]=An(A,d)?E[A]:o}return r}function Qd(r,i){if(!(i==="constructor"&&typeof r[i]=="function")&&i!="__proto__")return r[i]}var mp=bp(N2),va=Dy||function(r,i){return Nt.setTimeout(r,i)},eu=bp(Wk);function vp(r,i,d){var g=i+"";return eu(r,hE(g,kE(cE(g),d)))}function bp(r){var i=0,d=0;return function(){var g=Hy(),E=J-(g-d);if(d=g,E>0){if(++i>=x)return arguments[0]}else i=0;return r.apply(o,arguments)}}function il(r,i){var d=-1,g=r.length,E=g-1;for(i=i===o?g:i;++d<i;){var A=Dd(d,E),L=r[A];r[A]=r[d],r[d]=L}return r.length=i,r}var wp=vE(function(r){var i=[];return r.charCodeAt(0)===46&&i.push(""),r.replace(m_,function(d,g,E,A){i.push(E?A.replace(E_,"$1"):g||d)}),i});function qr(r){if(typeof r=="string"||Sr(r))return r;var i=r+"";return i=="0"&&1/r==-1/0?"-0":i}function Ro(r){if(r!=null){try{return Rs.call(r)}catch{}try{return r+""}catch{}}return""}function kE(r,i){return kr(ot,function(d){var g="_."+d[0];i&d[1]&&!Os(r,g)&&r.push(g)}),r.sort()}function _p(r){if(r instanceof je)return r.clone();var i=new $r(r.__wrapped__,r.__chain__);return i.__actions__=ar(r.__actions__),i.__index__=r.__index__,i.__values__=r.__values__,i}function EE(r,i,d){(d?Qt(r,i,d):i===o)?i=1:i=$t(Ue(i),0);var g=r==null?0:r.length;if(!g||i<1)return[];for(var E=0,A=0,L=j(Fs(g/i));E<g;)L[A++]=zr(r,E,E+=i);return L}function xE(r){for(var i=-1,d=r==null?0:r.length,g=0,E=[];++i<d;){var A=r[i];A&&(E[g++]=A)}return E}function SE(){var r=arguments.length;if(!r)return[];for(var i=j(r-1),d=arguments[0],g=r;g--;)i[g-1]=arguments[g];return qn(He(d)?ar(d):[d],Ut(i,1))}var ME=Ve(function(r,i){return St(r)?ua(r,Ut(i,1,St,!0)):[]}),AE=Ve(function(r,i){var d=Br(i);return St(d)&&(d=o),St(r)?ua(r,Ut(i,1,St,!0),Ce(d,2)):[]}),IE=Ve(function(r,i){var d=Br(i);return St(d)&&(d=o),St(r)?ua(r,Ut(i,1,St,!0),o,d):[]});function OE(r,i,d){var g=r==null?0:r.length;return g?(i=d||i===o?1:Ue(i),zr(r,i<0?0:i,g)):[]}function CE(r,i,d){var g=r==null?0:r.length;return g?(i=d||i===o?1:Ue(i),i=g-i,zr(r,0,i<0?0:i)):[]}function TE(r,i){return r&&r.length?Xs(r,Ce(i,3),!0,!0):[]}function LE(r,i){return r&&r.length?Xs(r,Ce(i,3),!0):[]}function PE(r,i,d,g){var E=r==null?0:r.length;return E?(d&&typeof d!="number"&&Qt(r,i,d)&&(d=0,g=E),Sk(r,i,d,g)):[]}function yp(r,i,d){var g=r==null?0:r.length;if(!g)return-1;var E=d==null?0:Ue(d);return E<0&&(E=$t(g+E,0)),Cs(r,Ce(i,3),E)}function kp(r,i,d){var g=r==null?0:r.length;if(!g)return-1;var E=g-1;return d!==o&&(E=Ue(d),E=d<0?$t(g+E,0):jt(E,g-1)),Cs(r,Ce(i,3),E,!0)}function Ep(r){return r!=null&&r.length?Ut(r,1):[]}function RE(r){return r!=null&&r.length?Ut(r,ae):[]}function $E(r,i){return r!=null&&r.length?(i=i===o?1:Ue(i),Ut(r,i)):[]}function DE(r){for(var i=-1,d=r==null?0:r.length,g={};++i<d;){var E=r[i];on(g,E[0],E[1])}return g}function xp(r){return r&&r.length?r[0]:o}function zE(r,i,d){var g=r==null?0:r.length;if(!g)return-1;var E=d==null?0:Ue(d);return E<0&&(E=$t(g+E,0)),di(r,i,E)}function BE(r){return r!=null&&r.length?zr(r,0,-1):[]}var NE=Ve(function(r){var i=bt(r,Fd);return i.length&&i[0]===r[0]?Td(i):[]}),HE=Ve(function(r){var i=Br(r),d=bt(r,Fd);return i===Br(d)?i=o:d.pop(),d.length&&d[0]===r[0]?Td(d,Ce(i,2)):[]}),FE=Ve(function(r){var i=Br(r),d=bt(r,Fd);return i=typeof i=="function"?i:o,i&&d.pop(),d.length&&d[0]===r[0]?Td(d,o,i):[]});function GE(r,i){return r==null?"":By.call(r,i)}function Br(r){var i=r==null?0:r.length;return i?r[i-1]:o}function UE(r,i,d){var g=r==null?0:r.length;if(!g)return-1;var E=g;return d!==o&&(E=Ue(d),E=E<0?$t(g+E,0):jt(E,g-1)),i===i?Ey(r,i,E):Cs(r,o2,E,!0)}function WE(r,i){return r&&r.length?$2(r,Ue(i)):o}var VE=Ve(Sp);function Sp(r,i){return r&&r.length&&i&&i.length?$d(r,i):r}function ZE(r,i,d){return r&&r.length&&i&&i.length?$d(r,i,Ce(d,2)):r}function qE(r,i,d){return r&&r.length&&i&&i.length?$d(r,i,o,d):r}var jE=Mn(function(r,i){var d=r==null?0:r.length,g=Ad(r,i);return B2(r,bt(i,function(E){return An(E,d)?+E:E}).sort(j2)),g});function KE(r,i){var d=[];if(!(r&&r.length))return d;var g=-1,E=[],A=r.length;for(i=Ce(i,3);++g<A;){var L=r[g];i(L,g,r)&&(d.push(L),E.push(g))}return B2(r,E),d}function tu(r){return r==null?r:Gy.call(r)}function YE(r,i,d){var g=r==null?0:r.length;return g?(d&&typeof d!="number"&&Qt(r,i,d)?(i=0,d=g):(i=i==null?0:Ue(i),d=d===o?g:Ue(d)),zr(r,i,d)):[]}function XE(r,i){return Ys(r,i)}function JE(r,i,d){return Bd(r,i,Ce(d,2))}function QE(r,i){var d=r==null?0:r.length;if(d){var g=Ys(r,i);if(g<d&&jr(r[g],i))return g}return-1}function ex(r,i){return Ys(r,i,!0)}function tx(r,i,d){return Bd(r,i,Ce(d,2),!0)}function rx(r,i){if(r!=null&&r.length){var d=Ys(r,i,!0)-1;if(jr(r[d],i))return d}return-1}function nx(r){return r&&r.length?H2(r):[]}function ox(r,i){return r&&r.length?H2(r,Ce(i,2)):[]}function ix(r){var i=r==null?0:r.length;return i?zr(r,1,i):[]}function ax(r,i,d){return r&&r.length?(i=d||i===o?1:Ue(i),zr(r,0,i<0?0:i)):[]}function sx(r,i,d){var g=r==null?0:r.length;return g?(i=d||i===o?1:Ue(i),i=g-i,zr(r,i<0?0:i,g)):[]}function lx(r,i){return r&&r.length?Xs(r,Ce(i,3),!1,!0):[]}function cx(r,i){return r&&r.length?Xs(r,Ce(i,3)):[]}var dx=Ve(function(r){return Jn(Ut(r,1,St,!0))}),ux=Ve(function(r){var i=Br(r);return St(i)&&(i=o),Jn(Ut(r,1,St,!0),Ce(i,2))}),hx=Ve(function(r){var i=Br(r);return i=typeof i=="function"?i:o,Jn(Ut(r,1,St,!0),o,i)});function fx(r){return r&&r.length?Jn(r):[]}function px(r,i){return r&&r.length?Jn(r,Ce(i,2)):[]}function gx(r,i){return i=typeof i=="function"?i:o,r&&r.length?Jn(r,o,i):[]}function ru(r){if(!(r&&r.length))return[];var i=0;return r=Zn(r,function(d){if(St(d))return i=$t(d.length,i),!0}),wd(i,function(d){return bt(r,md(d))})}function Mp(r,i){if(!(r&&r.length))return[];var d=ru(r);return i==null?d:bt(d,function(g){return yr(i,o,g)})}var mx=Ve(function(r,i){return St(r)?ua(r,i):[]}),vx=Ve(function(r){return Hd(Zn(r,St))}),bx=Ve(function(r){var i=Br(r);return St(i)&&(i=o),Hd(Zn(r,St),Ce(i,2))}),wx=Ve(function(r){var i=Br(r);return i=typeof i=="function"?i:o,Hd(Zn(r,St),o,i)}),_x=Ve(ru);function yx(r,i){return W2(r||[],i||[],da)}function kx(r,i){return W2(r||[],i||[],pa)}var Ex=Ve(function(r){var i=r.length,d=i>1?r[i-1]:o;return d=typeof d=="function"?(r.pop(),d):o,Mp(r,d)});function Ap(r){var i=M(r);return i.__chain__=!0,i}function xx(r,i){return i(r),r}function al(r,i){return i(r)}var Sx=Mn(function(r){var i=r.length,d=i?r[0]:0,g=this.__wrapped__,E=function(A){return Ad(A,r)};return i>1||this.__actions__.length||!(g instanceof je)||!An(d)?this.thru(E):(g=g.slice(d,+d+(i?1:0)),g.__actions__.push({func:al,args:[E],thisArg:o}),new $r(g,this.__chain__).thru(function(A){return i&&!A.length&&A.push(o),A}))});function Mx(){return Ap(this)}function Ax(){return new $r(this.value(),this.__chain__)}function Ix(){this.__values__===o&&(this.__values__=Fp(this.value()));var r=this.__index__>=this.__values__.length;return{done:r,value:r?o:this.__values__[this.__index__++]}}function Ox(){return this}function Cx(r){for(var i,d=this;d instanceof Vs;){var g=_p(d);g.__index__=0,g.__values__=o,i?E.__wrapped__=g:i=g;var E=g;d=d.__wrapped__}return E.__wrapped__=r,i}function Tx(){var r=this.__wrapped__;if(r instanceof je){var i=r;return this.__actions__.length&&(i=new je(this)),i=i.reverse(),i.__actions__.push({func:al,args:[tu],thisArg:o}),new $r(i,this.__chain__)}return this.thru(tu)}function Lx(){return U2(this.__wrapped__,this.__actions__)}var Px=Js(function(r,i,d){tt.call(r,d)?++r[d]:on(r,d,1)});function Rx(r,i,d){var g=He(r)?r2:xk;return d&&Qt(r,i,d)&&(i=o),g(r,Ce(i,3))}function $x(r,i){return(He(r)?Zn:M2)(r,Ce(i,3))}var Dx=ep(yp),zx=ep(kp);function Bx(r,i){return Ut(sl(r,i),1)}function Nx(r,i){return Ut(sl(r,i),ae)}function Hx(r,i,d){return d=d===o?1:Ue(d),Ut(sl(r,i),d)}function Ip(r,i){return(He(r)?kr:Xn)(r,Ce(i,3))}function Op(r,i){return(He(r)?ay:S2)(r,Ce(i,3))}var Fx=Js(function(r,i,d){tt.call(r,d)?r[d].push(i):on(r,d,[i])});function Gx(r,i,d,g){r=sr(r)?r:yi(r),d=d&&!g?Ue(d):0;var E=r.length;return d<0&&(d=$t(E+d,0)),hl(r)?d<=E&&r.indexOf(i,d)>-1:!!E&&di(r,i,d)>-1}var Ux=Ve(function(r,i,d){var g=-1,E=typeof i=="function",A=sr(r)?j(r.length):[];return Xn(r,function(L){A[++g]=E?yr(i,L,d):ha(L,i,d)}),A}),Wx=Js(function(r,i,d){on(r,d,i)});function sl(r,i){return(He(r)?bt:L2)(r,Ce(i,3))}function Vx(r,i,d,g){return r==null?[]:(He(i)||(i=i==null?[]:[i]),d=g?o:d,He(d)||(d=d==null?[]:[d]),D2(r,i,d))}var Zx=Js(function(r,i,d){r[d?0:1].push(i)},function(){return[[],[]]});function qx(r,i,d){var g=He(r)?pd:a2,E=arguments.length<3;return g(r,Ce(i,4),d,E,Xn)}function jx(r,i,d){var g=He(r)?sy:a2,E=arguments.length<3;return g(r,Ce(i,4),d,E,S2)}function Kx(r,i){return(He(r)?Zn:M2)(r,dl(Ce(i,3)))}function Yx(r){return(He(r)?y2:Gk)(r)}function Xx(r,i,d){return(d?Qt(r,i,d):i===o)?i=1:i=Ue(i),(He(r)?wk:Uk)(r,i)}function Jx(r){return(He(r)?_k:Vk)(r)}function Qx(r){if(r==null)return 0;if(sr(r))return hl(r)?hi(r):r.length;var i=Kt(r);return i==Z||i==de?r.size:Pd(r).length}function eS(r,i,d){var g=He(r)?gd:Zk;return d&&Qt(r,i,d)&&(i=o),g(r,Ce(i,3))}var tS=Ve(function(r,i){if(r==null)return[];var d=i.length;return d>1&&Qt(r,i[0],i[1])?i=[]:d>2&&Qt(i[0],i[1],i[2])&&(i=[i[0]]),D2(r,Ut(i,1),[])}),ll=$y||function(){return Nt.Date.now()};function rS(r,i){if(typeof i!="function")throw new Rr(l);return r=Ue(r),function(){if(--r<1)return i.apply(this,arguments)}}function Cp(r,i,d){return i=d?o:i,i=r&&i==null?r.length:i,Sn(r,N,o,o,o,o,i)}function Tp(r,i){var d;if(typeof i!="function")throw new Rr(l);return r=Ue(r),function(){return--r>0&&(d=i.apply(this,arguments)),r<=1&&(i=o),d}}var nu=Ve(function(r,i,d){var g=S;if(d.length){var E=jn(d,wi(nu));g|=G}return Sn(r,g,i,d,E)}),Lp=Ve(function(r,i,d){var g=S|I;if(d.length){var E=jn(d,wi(Lp));g|=G}return Sn(i,g,r,d,E)});function Pp(r,i,d){i=d?o:i;var g=Sn(r,R,o,o,o,o,o,i);return g.placeholder=Pp.placeholder,g}function Rp(r,i,d){i=d?o:i;var g=Sn(r,V,o,o,o,o,o,i);return g.placeholder=Rp.placeholder,g}function $p(r,i,d){var g,E,A,L,$,H,oe=0,ee=!1,le=!1,ve=!0;if(typeof r!="function")throw new Rr(l);i=Nr(i)||0,yt(d)&&(ee=!!d.leading,le="maxWait"in d,A=le?$t(Nr(d.maxWait)||0,i):A,ve="trailing"in d?!!d.trailing:ve);function ke(Mt){var Kr=g,Cn=E;return g=E=o,oe=Mt,L=r.apply(Cn,Kr),L}function Ie(Mt){return oe=Mt,$=va(st,i),ee?ke(Mt):L}function ze(Mt){var Kr=Mt-H,Cn=Mt-oe,tg=i-Kr;return le?jt(tg,A-Cn):tg}function Oe(Mt){var Kr=Mt-H,Cn=Mt-oe;return H===o||Kr>=i||Kr<0||le&&Cn>=A}function st(){var Mt=ll();if(Oe(Mt))return Ke(Mt);$=va(st,ze(Mt))}function Ke(Mt){return $=o,ve&&g?ke(Mt):(g=E=o,L)}function er(){$!==o&&V2($),oe=0,g=H=E=$=o}function ln(){return $===o?L:Ke(ll())}function ro(){var Mt=ll(),Kr=Oe(Mt);if(g=arguments,E=this,H=Mt,Kr){if($===o)return Ie(H);if(le)return V2($),$=va(st,i),ke(H)}return $===o&&($=va(st,i)),L}return ro.cancel=er,ro.flush=ln,ro}var nS=Ve(function(r,i){return x2(r,1,i)}),oS=Ve(function(r,i,d){return x2(r,Nr(i)||0,d)});function iS(r){return Sn(r,ge)}function cl(r,i){if(typeof r!="function"||i!=null&&typeof i!="function")throw new Rr(l);var d=function(){var g=arguments,E=i?i.apply(this,g):g[0],A=d.cache;if(A.has(E))return A.get(E);var L=r.apply(this,g);return d.cache=A.set(E,L)||A,L};return d.cache=new(cl.Cache||xn),d}cl.Cache=xn;function dl(r){if(typeof r!="function")throw new Rr(l);return function(){var i=arguments;switch(i.length){case 0:return!r.call(this);case 1:return!r.call(this,i[0]);case 2:return!r.call(this,i[0],i[1]);case 3:return!r.call(this,i[0],i[1],i[2])}return!r.apply(this,i)}}function aS(r){return Tp(2,r)}var sS=qk(function(r,i){i=i.length==1&&He(i[0])?bt(i[0],Er(Ce())):bt(Ut(i,1),Er(Ce()));var d=i.length;return Ve(function(g){for(var E=-1,A=jt(g.length,d);++E<A;)g[E]=i[E].call(this,g[E]);return yr(r,this,g)})}),ou=Ve(function(r,i){return Sn(r,G,o,i,jn(i,wi(ou)))}),Dp=Ve(function(r,i){return Sn(r,re,o,i,jn(i,wi(Dp)))}),lS=Mn(function(r,i){return Sn(r,fe,o,o,o,i)});function cS(r,i){if(typeof r!="function")throw new Rr(l);return i=i===o?i:Ue(i),Ve(r,i)}function dS(r,i){if(typeof r!="function")throw new Rr(l);return i=i==null?0:$t(Ue(i),0),Ve(function(d){var g=d[i],E=eo(d,0,i);return g&&qn(E,g),yr(r,this,E)})}function uS(r,i,d){var g=!0,E=!0;if(typeof r!="function")throw new Rr(l);return yt(d)&&(g="leading"in d?!!d.leading:g,E="trailing"in d?!!d.trailing:E),$p(r,i,{leading:g,maxWait:i,trailing:E})}function hS(r){return Cp(r,1)}function fS(r,i){return ou(Gd(i),r)}function pS(){if(!arguments.length)return[];var r=arguments[0];return He(r)?r:[r]}function gS(r){return Dr(r,b)}function mS(r,i){return i=typeof i=="function"?i:o,Dr(r,b,i)}function vS(r){return Dr(r,5)}function bS(r,i){return i=typeof i=="function"?i:o,Dr(r,5,i)}function wS(r,i){return i==null||E2(r,i,Ht(i))}function jr(r,i){return r===i||r!==r&&i!==i}var _S=rl(Cd),yS=rl(function(r,i){return r>=i}),$o=O2((function(){return arguments})())?O2:function(r){return kt(r)&&tt.call(r,"callee")&&!g2.call(r,"callee")},He=j.isArray,kS=Yf?Er(Yf):Ck;function sr(r){return r!=null&&ul(r.length)&&!In(r)}function St(r){return kt(r)&&sr(r)}function ES(r){return r===!0||r===!1||kt(r)&&Jt(r)==vt}var to=zy||mu,xS=Xf?Er(Xf):Tk;function SS(r){return kt(r)&&r.nodeType===1&&!ba(r)}function MS(r){if(r==null)return!0;if(sr(r)&&(He(r)||typeof r=="string"||typeof r.splice=="function"||to(r)||_i(r)||$o(r)))return!r.length;var i=Kt(r);if(i==Z||i==de)return!r.size;if(ma(r))return!Pd(r).length;for(var d in r)if(tt.call(r,d))return!1;return!0}function AS(r,i){return fa(r,i)}function IS(r,i,d){d=typeof d=="function"?d:o;var g=d?d(r,i):o;return g===o?fa(r,i,o,d):!!g}function iu(r){if(!kt(r))return!1;var i=Jt(r);return i==qt||i==Tr||typeof r.message=="string"&&typeof r.name=="string"&&!ba(r)}function OS(r){return typeof r=="number"&&v2(r)}function In(r){if(!yt(r))return!1;var i=Jt(r);return i==y||i==ne||i==Ze||i==se}function zp(r){return typeof r=="number"&&r==Ue(r)}function ul(r){return typeof r=="number"&&r>-1&&r%1==0&&r<=Ee}function yt(r){var i=typeof r;return r!=null&&(i=="object"||i=="function")}function kt(r){return r!=null&&typeof r=="object"}var Bp=Jf?Er(Jf):Pk;function CS(r,i){return r===i||Ld(r,i,Kd(i))}function TS(r,i,d){return d=typeof d=="function"?d:o,Ld(r,i,Kd(i),d)}function LS(r){return Np(r)&&r!=+r}function PS(r){if(mE(r))throw new De(c);return C2(r)}function RS(r){return r===null}function $S(r){return r==null}function Np(r){return typeof r=="number"||kt(r)&&Jt(r)==T}function ba(r){if(!kt(r)||Jt(r)!=z)return!1;var i=Bs(r);if(i===null)return!0;var d=tt.call(i,"constructor")&&i.constructor;return typeof d=="function"&&d instanceof d&&Rs.call(d)==Ty}var au=Qf?Er(Qf):Rk;function DS(r){return zp(r)&&r>=-Ee&&r<=Ee}var Hp=e2?Er(e2):$k;function hl(r){return typeof r=="string"||!He(r)&&kt(r)&&Jt(r)==me}function Sr(r){return typeof r=="symbol"||kt(r)&&Jt(r)==ue}var _i=t2?Er(t2):Dk;function zS(r){return r===o}function BS(r){return kt(r)&&Kt(r)==Xe}function NS(r){return kt(r)&&Jt(r)==qe}var HS=rl(Rd),FS=rl(function(r,i){return r<=i});function Fp(r){if(!r)return[];if(sr(r))return hl(r)?Vr(r):ar(r);if(ia&&r[ia])return _y(r[ia]());var i=Kt(r);return(i==Z?yd:i==de?Ts:yi)(r)}function On(r){return r?(r=Nr(r),r===ae||r===-1/0?(r<0?-1:1)*q:r===r?r:0):r===0?r:0}function Ue(r){var i=On(r),d=i%1;return i===i?d?i-d:i:0}function Gp(r){return r?To(Ue(r),0,_e):0}function Nr(r){if(typeof r=="number")return r;if(Sr(r))return U;if(yt(r)){var i=typeof r.valueOf=="function"?r.valueOf():r;r=yt(i)?i+"":i}if(typeof r!="string")return r===0?r:+r;r=s2(r);var d=M_.test(r);return d||I_.test(r)?ny(r.slice(2),d?2:8):S_.test(r)?U:+r}function Up(r){return sn(r,lr(r))}function GS(r){return r?To(Ue(r),-Ee,Ee):r===0?r:0}function rt(r){return r==null?"":xr(r)}var US=vi(function(r,i){if(ma(i)||sr(i)){sn(i,Ht(i),r);return}for(var d in i)tt.call(i,d)&&da(r,d,i[d])}),Wp=vi(function(r,i){sn(i,lr(i),r)}),Vp=vi(function(r,i,d,g){sn(i,lr(i),r,g)}),su=vi(function(r,i,d,g){sn(i,Ht(i),r,g)}),WS=Mn(Ad);function VS(r,i){var d=mi(r);return i==null?d:k2(d,i)}var ZS=Ve(function(r,i){r=at(r);var d=-1,g=i.length,E=g>2?i[2]:o;for(E&&Qt(i[0],i[1],E)&&(g=1);++d<g;)for(var A=i[d],L=lr(A),$=-1,H=L.length;++$<H;){var oe=L[$],ee=r[oe];(ee===o||jr(ee,fi[oe])&&!tt.call(r,oe))&&(r[oe]=A[oe])}return r}),qS=Ve(function(r){return r.push(o,sp),yr(Zp,o,r)});function jS(r,i){return n2(r,Ce(i,3),an)}function KS(r,i){return n2(r,Ce(i,3),Od)}function YS(r,i){return r==null?r:Id(r,Ce(i,3),lr)}function XS(r,i){return r==null?r:A2(r,Ce(i,3),lr)}function JS(r,i){return r&&an(r,Ce(i,3))}function QS(r,i){return r&&Od(r,Ce(i,3))}function eM(r){return r==null?[]:js(r,Ht(r))}function tM(r){return r==null?[]:js(r,lr(r))}function lu(r,i,d){var g=r==null?o:Lo(r,i);return g===o?d:g}function rM(r,i){return r!=null&&dp(r,i,Mk)}function cu(r,i){return r!=null&&dp(r,i,Ak)}var nM=rp(function(r,i,d){i!=null&&typeof i.toString!="function"&&(i=$s.call(i)),r[i]=d},uu(cr)),oM=rp(function(r,i,d){i!=null&&typeof i.toString!="function"&&(i=$s.call(i)),tt.call(r,i)?r[i].push(d):r[i]=[d]},Ce),iM=Ve(ha);function Ht(r){return sr(r)?_2(r):Pd(r)}function lr(r){return sr(r)?_2(r,!0):zk(r)}function aM(r,i){var d={};return i=Ce(i,3),an(r,function(g,E,A){on(d,i(g,E,A),g)}),d}function sM(r,i){var d={};return i=Ce(i,3),an(r,function(g,E,A){on(d,E,i(g,E,A))}),d}var lM=vi(function(r,i,d){Ks(r,i,d)}),Zp=vi(function(r,i,d,g){Ks(r,i,d,g)}),cM=Mn(function(r,i){var d={};if(r==null)return d;var g=!1;i=bt(i,function(A){return A=Qn(A,r),g||(g=A.length>1),A}),sn(r,qd(r),d),g&&(d=Dr(d,7,oE));for(var E=i.length;E--;)Nd(d,i[E]);return d});function dM(r,i){return qp(r,dl(Ce(i)))}var uM=Mn(function(r,i){return r==null?{}:Nk(r,i)});function qp(r,i){if(r==null)return{};var d=bt(qd(r),function(g){return[g]});return i=Ce(i),z2(r,d,function(g,E){return i(g,E[0])})}function hM(r,i,d){i=Qn(i,r);var g=-1,E=i.length;for(E||(E=1,r=o);++g<E;){var A=r==null?o:r[qr(i[g])];A===o&&(g=E,A=d),r=In(A)?A.call(r):A}return r}function fM(r,i,d){return r==null?r:pa(r,i,d)}function pM(r,i,d,g){return g=typeof g=="function"?g:o,r==null?r:pa(r,i,d,g)}var jp=ip(Ht),Kp=ip(lr);function gM(r,i,d){var g=He(r),E=g||to(r)||_i(r);if(i=Ce(i,4),d==null){var A=r&&r.constructor;E?d=g?new A:[]:yt(r)?d=In(A)?mi(Bs(r)):{}:d={}}return(E?kr:an)(r,function(L,$,H){return i(d,L,$,H)}),d}function mM(r,i){return r==null?!0:Nd(r,i)}function vM(r,i,d){return r==null?r:G2(r,i,Gd(d))}function bM(r,i,d,g){return g=typeof g=="function"?g:o,r==null?r:G2(r,i,Gd(d),g)}function yi(r){return r==null?[]:_d(r,Ht(r))}function wM(r){return r==null?[]:_d(r,lr(r))}function _M(r,i,d){return d===o&&(d=i,i=o),d!==o&&(d=Nr(d),d=d===d?d:0),i!==o&&(i=Nr(i),i=i===i?i:0),To(Nr(r),i,d)}function yM(r,i,d){return i=On(i),d===o?(d=i,i=0):d=On(d),r=Nr(r),Ik(r,i,d)}function kM(r,i,d){if(d&&typeof d!="boolean"&&Qt(r,i,d)&&(i=d=o),d===o&&(typeof i=="boolean"?(d=i,i=o):typeof r=="boolean"&&(d=r,r=o)),r===o&&i===o?(r=0,i=1):(r=On(r),i===o?(i=r,r=0):i=On(i)),r>i){var g=r;r=i,i=g}if(d||r%1||i%1){var E=b2();return jt(r+E*(i-r+ry("1e-"+((E+"").length-1))),i)}return Dd(r,i)}var EM=bi(function(r,i,d){return i=i.toLowerCase(),r+(d?Yp(i):i)});function Yp(r){return du(rt(r).toLowerCase())}function Xp(r){return r=rt(r),r&&r.replace(C_,gy).replace(Z_,"")}function xM(r,i,d){r=rt(r),i=xr(i);var g=r.length;d=d===o?g:To(Ue(d),0,g);var E=d;return d-=i.length,d>=0&&r.slice(d,E)==i}function SM(r){return r=rt(r),r&&u_.test(r)?r.replace(Mf,my):r}function MM(r){return r=rt(r),r&&v_.test(r)?r.replace(od,"\\$&"):r}var AM=bi(function(r,i,d){return r+(d?"-":"")+i.toLowerCase()}),IM=bi(function(r,i,d){return r+(d?" ":"")+i.toLowerCase()}),OM=Q2("toLowerCase");function CM(r,i,d){r=rt(r),i=Ue(i);var g=i?hi(r):0;if(!i||g>=i)return r;var E=(i-g)/2;return tl(Gs(E),d)+r+tl(Fs(E),d)}function TM(r,i,d){r=rt(r),i=Ue(i);var g=i?hi(r):0;return i&&g<i?r+tl(i-g,d):r}function LM(r,i,d){r=rt(r),i=Ue(i);var g=i?hi(r):0;return i&&g<i?tl(i-g,d)+r:r}function PM(r,i,d){return d||i==null?i=0:i&&(i=+i),Fy(rt(r).replace(id,""),i||0)}function RM(r,i,d){return(d?Qt(r,i,d):i===o)?i=1:i=Ue(i),zd(rt(r),i)}function $M(){var r=arguments,i=rt(r[0]);return r.length<3?i:i.replace(r[1],r[2])}var DM=bi(function(r,i,d){return r+(d?"_":"")+i.toLowerCase()});function zM(r,i,d){return d&&typeof d!="number"&&Qt(r,i,d)&&(i=d=o),d=d===o?_e:d>>>0,d?(r=rt(r),r&&(typeof i=="string"||i!=null&&!au(i))&&(i=xr(i),!i&&ui(r))?eo(Vr(r),0,d):r.split(i,d)):[]}var BM=bi(function(r,i,d){return r+(d?" ":"")+du(i)});function NM(r,i,d){return r=rt(r),d=d==null?0:To(Ue(d),0,r.length),i=xr(i),r.slice(d,d+i.length)==i}function HM(r,i,d){var g=M.templateSettings;d&&Qt(r,i,d)&&(i=o),r=rt(r),i=su({},i,g,ap);var E=su({},i.imports,g.imports,ap),A=Ht(E),L=_d(E,A);kr(A,function(Oe){if(If.test(Oe))throw new De(h)});var $,H,oe=0,ee=i.interpolate||Ms,le="__p += '",ve=kd((i.escape||Ms).source+"|"+ee.source+"|"+(ee===Af?x_:Ms).source+"|"+(i.evaluate||Ms).source+"|$","g"),ke="//# sourceURL="+(tt.call(i,"sourceURL")?(i.sourceURL+"").replace(/\s/g," "):"lodash.templateSources["+ ++X_+"]")+`
`;r.replace(ve,function(Oe,st,Ke,er,ln,ro){return Ke||(Ke=er),le+=r.slice(oe,ro).replace(T_,vy),st&&($=!0,le+=`' +
__e(`+st+`) +
'`),ln&&(H=!0,le+=`';
`+ln+`;
__p += '`),Ke&&(le+=`' +
((__t = (`+Ke+`)) == null ? '' : __t) +
'`),oe=ro+Oe.length,Oe}),le+=`';
`;var Ie=tt.call(i,"variable")&&i.variable;if(!Ie)le=`with (obj) {
`+le+`
}
`;else if(If.test(Ie))throw new De(u);le=(H?le.replace(nd,""):le).replace(Ss,"$1").replace(So,"$1;"),le="function("+(Ie||"obj")+`) {
`+(Ie?"":`obj || (obj = {});
`)+"var __t, __p = ''"+($?", __e = _.escape":"")+(H?`, __j = Array.prototype.join;
function print() { __p += __j.call(arguments, '') }
`:`;
`)+le+`return __p
}`;var ze=Qp(function(){return et(A,ke+"return "+le).apply(o,L)});if(ze.source=le,iu(ze))throw ze;return ze}function FM(r){return rt(r).toLowerCase()}function UM(r){return rt(r).toUpperCase()}function WM(r,i,d){if(r=rt(r),r&&(d||i===o))return s2(r);if(!r||!(i=xr(i)))return r;var g=Vr(r),E=Vr(i);return eo(g,l2(g,E),c2(g,E)+1).join("")}function VM(r,i,d){if(r=rt(r),r&&(d||i===o))return r.slice(0,u2(r)+1);if(!r||!(i=xr(i)))return r;var g=Vr(r);return eo(g,0,c2(g,Vr(i))+1).join("")}function ZM(r,i,d){if(r=rt(r),r&&(d||i===o))return r.replace(id,"");if(!r||!(i=xr(i)))return r;var g=Vr(r);return eo(g,l2(g,Vr(i))).join("")}function qM(r,i){var d=P,g=Y;if(yt(i)){var E="separator"in i?i.separator:E;d="length"in i?Ue(i.length):d,g="omission"in i?xr(i.omission):g}r=rt(r);var A=r.length;if(ui(r)){var L=Vr(r);A=L.length}if(d>=A)return r;var $=d-hi(g);if($<1)return g;var H=L?eo(L,0,$).join(""):r.slice(0,$);if(E===o)return H+g;if(L&&($+=H.length-$),au(E)){if(r.slice($).search(E)){var oe,ee=H;for(E.global||(E=kd(E.source,rt(Of.exec(E))+"g")),E.lastIndex=0;oe=E.exec(ee);)var le=oe.index;H=H.slice(0,le===o?$:le)}}else if(r.indexOf(xr(E),$)!=$){var ve=H.lastIndexOf(E);ve>-1&&(H=H.slice(0,ve))}return H+g}function jM(r){return r=rt(r),r&&d_.test(r)?r.replace(Mo,xy):r}var KM=bi(function(r,i,d){return r+(d?" ":"")+i.toUpperCase()}),du=Q2("toUpperCase");function Jp(r,i,d){return r=rt(r),i=d?o:i,i===o?wy(r)?Ay(r):dy(r):r.match(i)||[]}var Qp=Ve(function(r,i){try{return yr(r,o,i)}catch(d){return iu(d)?d:new De(d)}}),YM=Mn(function(r,i){return kr(i,function(d){d=qr(d),on(r,d,nu(r[d],r))}),r});function XM(r){var i=r==null?0:r.length,d=Ce();return r=i?bt(r,function(g){if(typeof g[1]!="function")throw new Rr(l);return[d(g[0]),g[1]]}):[],Ve(function(g){for(var E=-1;++E<i;){var A=r[E];if(yr(A[0],this,g))return yr(A[1],this,g)}})}function JM(r){return Ek(Dr(r,m))}function uu(r){return function(){return r}}function QM(r,i){return r==null||r!==r?i:r}var eA=tp(),tA=tp(!0);function cr(r){return r}function hu(r){return T2(typeof r=="function"?r:Dr(r,m))}function rA(r){return P2(Dr(r,m))}function nA(r,i){return R2(r,Dr(i,m))}var oA=Ve(function(r,i){return function(d){return ha(d,r,i)}}),iA=Ve(function(r,i){return function(d){return ha(r,d,i)}});function fu(r,i,d){var g=Ht(i),E=js(i,g);d==null&&!(yt(i)&&(E.length||!g.length))&&(d=i,i=r,r=this,E=js(i,Ht(i)));var A=!(yt(d)&&"chain"in d)||!!d.chain,L=In(r);return kr(E,function($){var H=i[$];r[$]=H,L&&(r.prototype[$]=function(){var oe=this.__chain__;if(A||oe){var ee=r(this.__wrapped__);return(ee.__actions__=ar(this.__actions__)).push({func:H,args:arguments,thisArg:r}),ee.__chain__=oe,ee}return H.apply(r,qn([this.value()],arguments))})}),r}function aA(){return Nt._===this&&(Nt._=Ly),this}function pu(){}function sA(r){return r=Ue(r),Ve(function(i){return $2(i,r)})}var lA=Wd(bt),cA=Wd(r2),dA=Wd(gd);function eg(r){return Xd(r)?md(qr(r)):Hk(r)}function uA(r){return function(i){return r==null?o:Lo(r,i)}}var hA=np(),fA=np(!0);function gu(){return[]}function mu(){return!1}function pA(){return{}}function gA(){return""}function mA(){return!0}function vA(r,i){if(r=Ue(r),r<1||r>Ee)return[];var d=_e,g=jt(r,_e);i=Ce(i),r-=_e;for(var E=wd(g,i);++d<r;)i(d);return E}function bA(r){return He(r)?bt(r,qr):Sr(r)?[r]:ar(wp(rt(r)))}function wA(r){var i=++Cy;return rt(r)+i}var _A=el(function(r,i){return r+i},0),yA=Vd("ceil"),kA=el(function(r,i){return r/i},1),EA=Vd("floor");function xA(r){return r&&r.length?qs(r,cr,Cd):o}function SA(r,i){return r&&r.length?qs(r,Ce(i,2),Cd):o}function MA(r){return i2(r,cr)}function AA(r,i){return i2(r,Ce(i,2))}function IA(r){return r&&r.length?qs(r,cr,Rd):o}function OA(r,i){return r&&r.length?qs(r,Ce(i,2),Rd):o}var CA=el(function(r,i){return r*i},1),TA=Vd("round"),LA=el(function(r,i){return r-i},0);function PA(r){return r&&r.length?bd(r,cr):0}function RA(r,i){return r&&r.length?bd(r,Ce(i,2)):0}return M.after=rS,M.ary=Cp,M.assign=US,M.assignIn=Wp,M.assignInWith=Vp,M.assignWith=su,M.at=WS,M.before=Tp,M.bind=nu,M.bindAll=YM,M.bindKey=Lp,M.castArray=pS,M.chain=Ap,M.chunk=EE,M.compact=xE,M.concat=SE,M.cond=XM,M.conforms=JM,M.constant=uu,M.countBy=Px,M.create=VS,M.curry=Pp,M.curryRight=Rp,M.debounce=$p,M.defaults=ZS,M.defaultsDeep=qS,M.defer=nS,M.delay=oS,M.difference=ME,M.differenceBy=AE,M.differenceWith=IE,M.drop=OE,M.dropRight=CE,M.dropRightWhile=TE,M.dropWhile=LE,M.fill=PE,M.filter=$x,M.flatMap=Bx,M.flatMapDeep=Nx,M.flatMapDepth=Hx,M.flatten=Ep,M.flattenDeep=RE,M.flattenDepth=$E,M.flip=iS,M.flow=eA,M.flowRight=tA,M.fromPairs=DE,M.functions=eM,M.functionsIn=tM,M.groupBy=Fx,M.initial=BE,M.intersection=NE,M.intersectionBy=HE,M.intersectionWith=FE,M.invert=nM,M.invertBy=oM,M.invokeMap=Ux,M.iteratee=hu,M.keyBy=Wx,M.keys=Ht,M.keysIn=lr,M.map=sl,M.mapKeys=aM,M.mapValues=sM,M.matches=rA,M.matchesProperty=nA,M.memoize=cl,M.merge=lM,M.mergeWith=Zp,M.method=oA,M.methodOf=iA,M.mixin=fu,M.negate=dl,M.nthArg=sA,M.omit=cM,M.omitBy=dM,M.once=aS,M.orderBy=Vx,M.over=lA,M.overArgs=sS,M.overEvery=cA,M.overSome=dA,M.partial=ou,M.partialRight=Dp,M.partition=Zx,M.pick=uM,M.pickBy=qp,M.property=eg,M.propertyOf=uA,M.pull=VE,M.pullAll=Sp,M.pullAllBy=ZE,M.pullAllWith=qE,M.pullAt=jE,M.range=hA,M.rangeRight=fA,M.rearg=lS,M.reject=Kx,M.remove=KE,M.rest=cS,M.reverse=tu,M.sampleSize=Xx,M.set=fM,M.setWith=pM,M.shuffle=Jx,M.slice=YE,M.sortBy=tS,M.sortedUniq=nx,M.sortedUniqBy=ox,M.split=zM,M.spread=dS,M.tail=ix,M.take=ax,M.takeRight=sx,M.takeRightWhile=lx,M.takeWhile=cx,M.tap=xx,M.throttle=uS,M.thru=al,M.toArray=Fp,M.toPairs=jp,M.toPairsIn=Kp,M.toPath=bA,M.toPlainObject=Up,M.transform=gM,M.unary=hS,M.union=dx,M.unionBy=ux,M.unionWith=hx,M.uniq=fx,M.uniqBy=px,M.uniqWith=gx,M.unset=mM,M.unzip=ru,M.unzipWith=Mp,M.update=vM,M.updateWith=bM,M.values=yi,M.valuesIn=wM,M.without=mx,M.words=Jp,M.wrap=fS,M.xor=vx,M.xorBy=bx,M.xorWith=wx,M.zip=_x,M.zipObject=yx,M.zipObjectDeep=kx,M.zipWith=Ex,M.entries=jp,M.entriesIn=Kp,M.extend=Wp,M.extendWith=Vp,fu(M,M),M.add=_A,M.attempt=Qp,M.camelCase=EM,M.capitalize=Yp,M.ceil=yA,M.clamp=_M,M.clone=gS,M.cloneDeep=vS,M.cloneDeepWith=bS,M.cloneWith=mS,M.conformsTo=wS,M.deburr=Xp,M.defaultTo=QM,M.divide=kA,M.endsWith=xM,M.eq=jr,M.escape=SM,M.escapeRegExp=MM,M.every=Rx,M.find=Dx,M.findIndex=yp,M.findKey=jS,M.findLast=zx,M.findLastIndex=kp,M.findLastKey=KS,M.floor=EA,M.forEach=Ip,M.forEachRight=Op,M.forIn=YS,M.forInRight=XS,M.forOwn=JS,M.forOwnRight=QS,M.get=lu,M.gt=_S,M.gte=yS,M.has=rM,M.hasIn=cu,M.head=xp,M.identity=cr,M.includes=Gx,M.indexOf=zE,M.inRange=yM,M.invoke=iM,M.isArguments=$o,M.isArray=He,M.isArrayBuffer=kS,M.isArrayLike=sr,M.isArrayLikeObject=St,M.isBoolean=ES,M.isBuffer=to,M.isDate=xS,M.isElement=SS,M.isEmpty=MS,M.isEqual=AS,M.isEqualWith=IS,M.isError=iu,M.isFinite=OS,M.isFunction=In,M.isInteger=zp,M.isLength=ul,M.isMap=Bp,M.isMatch=CS,M.isMatchWith=TS,M.isNaN=LS,M.isNative=PS,M.isNil=$S,M.isNull=RS,M.isNumber=Np,M.isObject=yt,M.isObjectLike=kt,M.isPlainObject=ba,M.isRegExp=au,M.isSafeInteger=DS,M.isSet=Hp,M.isString=hl,M.isSymbol=Sr,M.isTypedArray=_i,M.isUndefined=zS,M.isWeakMap=BS,M.isWeakSet=NS,M.join=GE,M.kebabCase=AM,M.last=Br,M.lastIndexOf=UE,M.lowerCase=IM,M.lowerFirst=OM,M.lt=HS,M.lte=FS,M.max=xA,M.maxBy=SA,M.mean=MA,M.meanBy=AA,M.min=IA,M.minBy=OA,M.stubArray=gu,M.stubFalse=mu,M.stubObject=pA,M.stubString=gA,M.stubTrue=mA,M.multiply=CA,M.nth=WE,M.noConflict=aA,M.noop=pu,M.now=ll,M.pad=CM,M.padEnd=TM,M.padStart=LM,M.parseInt=PM,M.random=kM,M.reduce=qx,M.reduceRight=jx,M.repeat=RM,M.replace=$M,M.result=hM,M.round=TA,M.runInContext=B,M.sample=Yx,M.size=Qx,M.snakeCase=DM,M.some=eS,M.sortedIndex=XE,M.sortedIndexBy=JE,M.sortedIndexOf=QE,M.sortedLastIndex=ex,M.sortedLastIndexBy=tx,M.sortedLastIndexOf=rx,M.startCase=BM,M.startsWith=NM,M.subtract=LA,M.sum=PA,M.sumBy=RA,M.template=HM,M.times=vA,M.toFinite=On,M.toInteger=Ue,M.toLength=Gp,M.toLower=FM,M.toNumber=Nr,M.toSafeInteger=GS,M.toString=rt,M.toUpper=UM,M.trim=WM,M.trimEnd=VM,M.trimStart=ZM,M.truncate=qM,M.unescape=jM,M.uniqueId=wA,M.upperCase=KM,M.upperFirst=du,M.each=Ip,M.eachRight=Op,M.first=xp,fu(M,(function(){var r={};return an(M,function(i,d){tt.call(M.prototype,d)||(r[d]=i)}),r})(),{chain:!1}),M.VERSION=a,kr(["bind","bindKey","curry","curryRight","partial","partialRight"],function(r){M[r].placeholder=M}),kr(["drop","take"],function(r,i){je.prototype[r]=function(d){d=d===o?1:$t(Ue(d),0);var g=this.__filtered__&&!i?new je(this):this.clone();return g.__filtered__?g.__takeCount__=jt(d,g.__takeCount__):g.__views__.push({size:jt(d,_e),type:r+(g.__dir__<0?"Right":"")}),g},je.prototype[r+"Right"]=function(d){return this.reverse()[r](d).reverse()}}),kr(["filter","map","takeWhile"],function(r,i){var d=i+1,g=d==Ae||d==Re;je.prototype[r]=function(E){var A=this.clone();return A.__iteratees__.push({iteratee:Ce(E,3),type:d}),A.__filtered__=A.__filtered__||g,A}}),kr(["head","last"],function(r,i){var d="take"+(i?"Right":"");je.prototype[r]=function(){return this[d](1).value()[0]}}),kr(["initial","tail"],function(r,i){var d="drop"+(i?"":"Right");je.prototype[r]=function(){return this.__filtered__?new je(this):this[d](1)}}),je.prototype.compact=function(){return this.filter(cr)},je.prototype.find=function(r){return this.filter(r).head()},je.prototype.findLast=function(r){return this.reverse().find(r)},je.prototype.invokeMap=Ve(function(r,i){return typeof r=="function"?new je(this):this.map(function(d){return ha(d,r,i)})}),je.prototype.reject=function(r){return this.filter(dl(Ce(r)))},je.prototype.slice=function(r,i){r=Ue(r);var d=this;return d.__filtered__&&(r>0||i<0)?new je(d):(r<0?d=d.takeRight(-r):r&&(d=d.drop(r)),i!==o&&(i=Ue(i),d=i<0?d.dropRight(-i):d.take(i-r)),d)},je.prototype.takeRightWhile=function(r){return this.reverse().takeWhile(r).reverse()},je.prototype.toArray=function(){return this.take(_e)},an(je.prototype,function(r,i){var d=/^(?:filter|find|map|reject)|While$/.test(i),g=/^(?:head|last)$/.test(i),E=M[g?"take"+(i=="last"?"Right":""):i],A=g||/^find/.test(i);E&&(M.prototype[i]=function(){var L=this.__wrapped__,$=g?[1]:arguments,H=L instanceof je,oe=$[0],ee=H||He(L),le=function(st){var Ke=E.apply(M,qn([st],$));return g&&ve?Ke[0]:Ke};ee&&d&&typeof oe=="function"&&oe.length!=1&&(H=ee=!1);var ve=this.__chain__,ke=!!this.__actions__.length,Ie=A&&!ve,ze=H&&!ke;if(!A&&ee){L=ze?L:new je(this);var Oe=r.apply(L,$);return Oe.__actions__.push({func:al,args:[le],thisArg:o}),new $r(Oe,ve)}return Ie&&ze?r.apply(this,$):(Oe=this.thru(le),Ie?g?Oe.value()[0]:Oe.value():Oe)})}),kr(["pop","push","shift","sort","splice","unshift"],function(r){var i=Ls[r],d=/^(?:push|sort|unshift)$/.test(r)?"tap":"thru",g=/^(?:pop|shift)$/.test(r);M.prototype[r]=function(){var E=arguments;if(g&&!this.__chain__){var A=this.value();return i.apply(He(A)?A:[],E)}return this[d](function(L){return i.apply(He(L)?L:[],E)})}}),an(je.prototype,function(r,i){var d=M[i];if(d){var g=d.name+"";tt.call(gi,g)||(gi[g]=[]),gi[g].push({name:i,func:d})}}),gi[Qs(o,I).name]=[{name:"wrapper",func:o}],je.prototype.clone=jy,je.prototype.reverse=Ky,je.prototype.value=Yy,M.prototype.at=Sx,M.prototype.chain=Mx,M.prototype.commit=Ax,M.prototype.next=Ix,M.prototype.plant=Cx,M.prototype.reverse=Tx,M.prototype.toJSON=M.prototype.valueOf=M.prototype.value=Lx,M.prototype.first=M.prototype.head,ia&&(M.prototype[ia]=Ox),M})();typeof define=="function"&&typeof define.amd=="object"&&define.amd?(Nt._=Kn,define(function(){return Kn})):Ao?((Ao.exports=Kn)._=Kn,ud._=Kn):Nt._=Kn}).call(n)})),Te=_a(ug(),1);function fl(e){return Te.default.isEmpty(e)||Te.default.isNil(e)}function Tn(e){return fl(e)||e===!1||e===0}function bu(e){return"listImages"in e&&!Tn(e.listImages)}function wu(e){return"listPages"in e&&!Tn(e.listPages)}function hg(e){return"bruteForce"in e&&!Tn(e.bruteForce)}var $e=(function(e){return e.ENGLISH="English",e.SPANISH="Spanish",e.PORTUGUESE="Portuguese",e.CHINESE="Chinese",e.RAW="Raw",e})({}),Be=(function(e){return e.MANGA="manga",e.COMIC="comic",e.HENTAI="hentai",e})({});function fg(e,t){return t in e}var pg=/^blob:(.+?)\/(.+)$/;function _u(e){return/^data:image\/(png|jpg|jpeg|gif|svg)/.test(e)}function yu(e){return pg.test(e)}function ku(e){switch(e){case"p":return"png";case"b":return"bmp";case"g":return"gif";case"w":return"webp";default:return"jpg"}}function gt(e,t){if(e==null||e==="")return;const n=typeof e=="number"?Math.trunc(e):parseInt(e,10);if(!(!Number.isFinite(n)||n<1)&&!(t&&n>t))return n}function Dt(e,t){if(e.test(window.location.pathname))return`${window.location.pathname.replace(e,t)}${window.location.search}${window.location.hash}`}function Eu(e,t){const n=new URLSearchParams(window.location.search);return n.set(e,String(t)),`${window.location.pathname}?${n.toString()}${window.location.hash}`}var gg={name:["3Hentai","HentaiVox"],url:/https?:\/\/(www|es|fr|it|pt|ru)?\.?(3hentai|hentaivox).(net|com)\/(d|view)\/.+\/.+/,homepage:["https://3hentai.net/","https://hentaivox.com/"],language:[$e.ENGLISH],category:Be.HENTAI,waitVar:"readerPages",getStartPage(){return gt(/\/(?:d|view)\/[^/]+\/(\d+)\/?$/.exec(window.location.pathname)?.[1])},getPageUrl(e){return Dt(/(\/(?:d|view)\/[^/]+\/)\d+(\/?)$/,`$1${e}$2`)},run(){return{title:unsafeWindow.readerPages.title.replace(/- Page.+/,"").trim(),series:unsafeWindow.readerPages.baseUri.replace("%s",""),pages:unsafeWindow.readerPages.lastPage,prev:"#",next:"#",listImages:Te.default.keys(unsafeWindow.readerPages.pages).map(e=>unsafeWindow.readerPages.baseUriImg.replace("%s",unsafeWindow.readerPages.pages[e].f))}}},mg=Mr(((e,t,n)=>{(function(o,a){typeof e=="object"&&typeof t=="object"?t.exports=a():typeof define=="function"&&define.amd?define([],a):typeof e=="object"?e.bowser=a():o.bowser=a()})(n,(function(){return(function(o){var a={};function s(c){if(a[c])return a[c].exports;var l=a[c]={i:c,l:!1,exports:{}};return o[c].call(l.exports,l,l.exports,s),l.l=!0,l.exports}return s.m=o,s.c=a,s.d=function(c,l,u){s.o(c,l)||Object.defineProperty(c,l,{enumerable:!0,get:u})},s.r=function(c){typeof Symbol<"u"&&Symbol.toStringTag&&Object.defineProperty(c,Symbol.toStringTag,{value:"Module"}),Object.defineProperty(c,"__esModule",{value:!0})},s.t=function(c,l){if(1&l&&(c=s(c)),8&l||4&l&&typeof c=="object"&&c&&c.__esModule)return c;var u=Object.create(null);if(s.r(u),Object.defineProperty(u,"default",{enumerable:!0,value:c}),2&l&&typeof c!="string")for(var h in c)s.d(u,h,function(f){return c[f]}.bind(null,h));return u},s.n=function(c){var l=c&&c.__esModule?function(){return c.default}:function(){return c};return s.d(l,"a",l),l},s.o=function(c,l){return Object.prototype.hasOwnProperty.call(c,l)},s.p="",s(s.s=90)})({17:function(o,a,s){"use strict";a.__esModule=!0,a.default=void 0;var c=s(18);a.default=(function(){function l(){}return l.getFirstMatch=function(u,h){var f=h.match(u);return f&&f.length>0&&f[1]||""},l.getSecondMatch=function(u,h){var f=h.match(u);return f&&f.length>1&&f[2]||""},l.matchAndReturnConst=function(u,h,f){if(u.test(h))return f},l.getWindowsVersionName=function(u){switch(u){case"NT":return"NT";case"XP":return"XP";case"NT 5.0":return"2000";case"NT 5.1":return"XP";case"NT 5.2":return"2003";case"NT 6.0":return"Vista";case"NT 6.1":return"7";case"NT 6.2":return"8";case"NT 6.3":return"8.1";case"NT 10.0":return"10";default:return}},l.getMacOSVersionName=function(u){var h=u.split(".").splice(0,2).map((function(_){return parseInt(_,10)||0}));h.push(0);var f=h[0],p=h[1];if(f===10)switch(p){case 5:return"Leopard";case 6:return"Snow Leopard";case 7:return"Lion";case 8:return"Mountain Lion";case 9:return"Mavericks";case 10:return"Yosemite";case 11:return"El Capitan";case 12:return"Sierra";case 13:return"High Sierra";case 14:return"Mojave";case 15:return"Catalina";default:return}switch(f){case 11:return"Big Sur";case 12:return"Monterey";case 13:return"Ventura";case 14:return"Sonoma";case 15:return"Sequoia";default:return}},l.getAndroidVersionName=function(u){var h=u.split(".").splice(0,2).map((function(f){return parseInt(f,10)||0}));if(h.push(0),!(h[0]===1&&h[1]<5))return h[0]===1&&h[1]<6?"Cupcake":h[0]===1&&h[1]>=6?"Donut":h[0]===2&&h[1]<2?"Eclair":h[0]===2&&h[1]===2?"Froyo":h[0]===2&&h[1]>2?"Gingerbread":h[0]===3?"Honeycomb":h[0]===4&&h[1]<1?"Ice Cream Sandwich":h[0]===4&&h[1]<4?"Jelly Bean":h[0]===4&&h[1]>=4?"KitKat":h[0]===5?"Lollipop":h[0]===6?"Marshmallow":h[0]===7?"Nougat":h[0]===8?"Oreo":h[0]===9?"Pie":void 0},l.getVersionPrecision=function(u){return u.split(".").length},l.compareVersions=function(u,h,f){f===void 0&&(f=!1);var p=l.getVersionPrecision(u),_=l.getVersionPrecision(h),m=Math.max(p,_),w=0,b=l.map([u,h],(function(v){var k=m-l.getVersionPrecision(v),S=v+new Array(k+1).join(".0");return l.map(S.split("."),(function(I){return new Array(20-I.length).join("0")+I})).reverse()}));for(f&&(w=m-Math.min(p,_)),m-=1;m>=w;){if(b[0][m]>b[1][m])return 1;if(b[0][m]===b[1][m]){if(m===w)return 0;m-=1}else if(b[0][m]<b[1][m])return-1}},l.map=function(u,h){var f,p=[];if(Array.prototype.map)return Array.prototype.map.call(u,h);for(f=0;f<u.length;f+=1)p.push(h(u[f]));return p},l.find=function(u,h){var f,p;if(Array.prototype.find)return Array.prototype.find.call(u,h);for(f=0,p=u.length;f<p;f+=1){var _=u[f];if(h(_,f))return _}},l.assign=function(u){for(var h,f,p=u,_=arguments.length,m=new Array(_>1?_-1:0),w=1;w<_;w++)m[w-1]=arguments[w];if(Object.assign)return Object.assign.apply(Object,[u].concat(m));var b=function(){var v=m[h];typeof v=="object"&&v!==null&&Object.keys(v).forEach((function(k){p[k]=v[k]}))};for(h=0,f=m.length;h<f;h+=1)b();return u},l.getBrowserAlias=function(u){return c.BROWSER_ALIASES_MAP[u]},l.getBrowserTypeByAlias=function(u){return c.BROWSER_MAP[u]||""},l})(),o.exports=a.default},18:function(o,a,s){"use strict";a.__esModule=!0,a.ENGINE_MAP=a.OS_MAP=a.PLATFORMS_MAP=a.BROWSER_MAP=a.BROWSER_ALIASES_MAP=void 0,a.BROWSER_ALIASES_MAP={AmazonBot:"amazonbot","Amazon Silk":"amazon_silk","Android Browser":"android",BaiduSpider:"baiduspider",Bada:"bada",BingCrawler:"bingcrawler",Brave:"brave",BlackBerry:"blackberry","ChatGPT-User":"chatgpt_user",Chrome:"chrome",ClaudeBot:"claudebot",Chromium:"chromium",Diffbot:"diffbot",DuckDuckBot:"duckduckbot",DuckDuckGo:"duckduckgo",Electron:"electron",Epiphany:"epiphany",FacebookExternalHit:"facebookexternalhit",Firefox:"firefox",Focus:"focus",Generic:"generic","Google Search":"google_search",Googlebot:"googlebot",GPTBot:"gptbot","Internet Explorer":"ie",InternetArchiveCrawler:"internetarchivecrawler","K-Meleon":"k_meleon",LibreWolf:"librewolf",Linespider:"linespider",Maxthon:"maxthon","Meta-ExternalAds":"meta_externalads","Meta-ExternalAgent":"meta_externalagent","Meta-ExternalFetcher":"meta_externalfetcher","Meta-WebIndexer":"meta_webindexer","Microsoft Edge":"edge","MZ Browser":"mz","NAVER Whale Browser":"naver","OAI-SearchBot":"oai_searchbot",Omgilibot:"omgilibot",Opera:"opera","Opera Coast":"opera_coast","Pale Moon":"pale_moon",PerplexityBot:"perplexitybot","Perplexity-User":"perplexity_user",PhantomJS:"phantomjs",PingdomBot:"pingdombot",Puffin:"puffin",QQ:"qq",QQLite:"qqlite",QupZilla:"qupzilla",Roku:"roku",Safari:"safari",Sailfish:"sailfish","Samsung Internet for Android":"samsung_internet",SlackBot:"slackbot",SeaMonkey:"seamonkey",Sleipnir:"sleipnir","Sogou Browser":"sogou",Swing:"swing",Tizen:"tizen","UC Browser":"uc",Vivaldi:"vivaldi","WebOS Browser":"webos",WeChat:"wechat",YahooSlurp:"yahooslurp","Yandex Browser":"yandex",YandexBot:"yandexbot",YouBot:"youbot"},a.BROWSER_MAP={amazonbot:"AmazonBot",amazon_silk:"Amazon Silk",android:"Android Browser",baiduspider:"BaiduSpider",bada:"Bada",bingcrawler:"BingCrawler",blackberry:"BlackBerry",brave:"Brave",chatgpt_user:"ChatGPT-User",chrome:"Chrome",claudebot:"ClaudeBot",chromium:"Chromium",diffbot:"Diffbot",duckduckbot:"DuckDuckBot",duckduckgo:"DuckDuckGo",edge:"Microsoft Edge",electron:"Electron",epiphany:"Epiphany",facebookexternalhit:"FacebookExternalHit",firefox:"Firefox",focus:"Focus",generic:"Generic",google_search:"Google Search",googlebot:"Googlebot",gptbot:"GPTBot",ie:"Internet Explorer",internetarchivecrawler:"InternetArchiveCrawler",k_meleon:"K-Meleon",librewolf:"LibreWolf",linespider:"Linespider",maxthon:"Maxthon",meta_externalads:"Meta-ExternalAds",meta_externalagent:"Meta-ExternalAgent",meta_externalfetcher:"Meta-ExternalFetcher",meta_webindexer:"Meta-WebIndexer",mz:"MZ Browser",naver:"NAVER Whale Browser",oai_searchbot:"OAI-SearchBot",omgilibot:"Omgilibot",opera:"Opera",opera_coast:"Opera Coast",pale_moon:"Pale Moon",perplexitybot:"PerplexityBot",perplexity_user:"Perplexity-User",phantomjs:"PhantomJS",pingdombot:"PingdomBot",puffin:"Puffin",qq:"QQ Browser",qqlite:"QQ Browser Lite",qupzilla:"QupZilla",roku:"Roku",safari:"Safari",sailfish:"Sailfish",samsung_internet:"Samsung Internet for Android",seamonkey:"SeaMonkey",slackbot:"SlackBot",sleipnir:"Sleipnir",sogou:"Sogou Browser",swing:"Swing",tizen:"Tizen",uc:"UC Browser",vivaldi:"Vivaldi",webos:"WebOS Browser",wechat:"WeChat",yahooslurp:"YahooSlurp",yandex:"Yandex Browser",yandexbot:"YandexBot",youbot:"YouBot"},a.PLATFORMS_MAP={bot:"bot",desktop:"desktop",mobile:"mobile",tablet:"tablet",tv:"tv"},a.OS_MAP={Android:"Android",Bada:"Bada",BlackBerry:"BlackBerry",ChromeOS:"Chrome OS",HarmonyOS:"HarmonyOS",iOS:"iOS",Linux:"Linux",MacOS:"macOS",PlayStation4:"PlayStation 4",Roku:"Roku",Tizen:"Tizen",WebOS:"WebOS",Windows:"Windows",WindowsPhone:"Windows Phone"},a.ENGINE_MAP={Blink:"Blink",EdgeHTML:"EdgeHTML",Gecko:"Gecko",Presto:"Presto",Trident:"Trident",WebKit:"WebKit"}},90:function(o,a,s){"use strict";a.__esModule=!0,a.default=void 0;var c,l=(c=s(91))&&c.__esModule?c:{default:c},u=s(18);function h(f,p){for(var _=0;_<p.length;_++){var m=p[_];m.enumerable=m.enumerable||!1,m.configurable=!0,"value"in m&&(m.writable=!0),Object.defineProperty(f,m.key,m)}}a.default=(function(){function f(){}var p,_,m;return f.getParser=function(w,b,v){if(b===void 0&&(b=!1),v===void 0&&(v=null),typeof w!="string")throw new Error("UserAgent should be a string");return new l.default(w,b,v)},f.parse=function(w,b){return b===void 0&&(b=null),new l.default(w,b).getResult()},p=f,m=[{key:"BROWSER_MAP",get:function(){return u.BROWSER_MAP}},{key:"ENGINE_MAP",get:function(){return u.ENGINE_MAP}},{key:"OS_MAP",get:function(){return u.OS_MAP}},{key:"PLATFORMS_MAP",get:function(){return u.PLATFORMS_MAP}}],(_=null)&&h(p.prototype,_),m&&h(p,m),f})(),o.exports=a.default},91:function(o,a,s){"use strict";a.__esModule=!0,a.default=void 0;var c=p(s(92)),l=p(s(93)),u=p(s(94)),h=p(s(95)),f=p(s(17));function p(_){return _&&_.__esModule?_:{default:_}}a.default=(function(){function _(w,b,v){if(b===void 0&&(b=!1),v===void 0&&(v=null),w==null||w==="")throw new Error("UserAgent parameter can't be empty");this._ua=w;var k=!1;typeof b=="boolean"?(k=b,this._hints=v):this._hints=b!=null&&typeof b=="object"?b:null,this.parsedResult={},k!==!0&&this.parse()}var m=_.prototype;return m.getHints=function(){return this._hints},m.hasBrand=function(w){if(!this._hints||!Array.isArray(this._hints.brands))return!1;var b=w.toLowerCase();return this._hints.brands.some((function(v){return v.brand&&v.brand.toLowerCase()===b}))},m.getBrandVersion=function(w){if(this._hints&&Array.isArray(this._hints.brands)){var b=w.toLowerCase(),v=this._hints.brands.find((function(k){return k.brand&&k.brand.toLowerCase()===b}));return v?v.version:void 0}},m.getUA=function(){return this._ua},m.test=function(w){return w.test(this._ua)},m.parseBrowser=function(){var w=this;this.parsedResult.browser={};var b=f.default.find(c.default,(function(v){if(typeof v.test=="function")return v.test(w);if(Array.isArray(v.test))return v.test.some((function(k){return w.test(k)}));throw new Error("Browser's test function is not valid")}));return b&&(this.parsedResult.browser=b.describe(this.getUA(),this)),this.parsedResult.browser},m.getBrowser=function(){return this.parsedResult.browser?this.parsedResult.browser:this.parseBrowser()},m.getBrowserName=function(w){return w?String(this.getBrowser().name).toLowerCase()||"":this.getBrowser().name||""},m.getBrowserVersion=function(){return this.getBrowser().version},m.getOS=function(){return this.parsedResult.os?this.parsedResult.os:this.parseOS()},m.parseOS=function(){var w=this;this.parsedResult.os={};var b=f.default.find(l.default,(function(v){if(typeof v.test=="function")return v.test(w);if(Array.isArray(v.test))return v.test.some((function(k){return w.test(k)}));throw new Error("Browser's test function is not valid")}));return b&&(this.parsedResult.os=b.describe(this.getUA())),this.parsedResult.os},m.getOSName=function(w){var b=this.getOS().name;return w?String(b).toLowerCase()||"":b||""},m.getOSVersion=function(){return this.getOS().version},m.getPlatform=function(){return this.parsedResult.platform?this.parsedResult.platform:this.parsePlatform()},m.getPlatformType=function(w){w===void 0&&(w=!1);var b=this.getPlatform().type;return w?String(b).toLowerCase()||"":b||""},m.parsePlatform=function(){var w=this;this.parsedResult.platform={};var b=f.default.find(u.default,(function(v){if(typeof v.test=="function")return v.test(w);if(Array.isArray(v.test))return v.test.some((function(k){return w.test(k)}));throw new Error("Browser's test function is not valid")}));return b&&(this.parsedResult.platform=b.describe(this.getUA())),this.parsedResult.platform},m.getEngine=function(){return this.parsedResult.engine?this.parsedResult.engine:this.parseEngine()},m.getEngineName=function(w){return w?String(this.getEngine().name).toLowerCase()||"":this.getEngine().name||""},m.parseEngine=function(){var w=this;this.parsedResult.engine={};var b=f.default.find(h.default,(function(v){if(typeof v.test=="function")return v.test(w);if(Array.isArray(v.test))return v.test.some((function(k){return w.test(k)}));throw new Error("Browser's test function is not valid")}));return b&&(this.parsedResult.engine=b.describe(this.getUA())),this.parsedResult.engine},m.parse=function(){return this.parseBrowser(),this.parseOS(),this.parsePlatform(),this.parseEngine(),this},m.getResult=function(){return f.default.assign({},this.parsedResult)},m.satisfies=function(w){var b=this,v={},k=0,S={},I=0;if(Object.keys(w).forEach((function(ge){var P=w[ge];typeof P=="string"?(S[ge]=P,I+=1):typeof P=="object"&&(v[ge]=P,k+=1)})),k>0){var C=Object.keys(v),R=f.default.find(C,(function(ge){return b.isOS(ge)}));if(R){var V=this.satisfies(v[R]);if(V!==void 0)return V}var G=f.default.find(C,(function(ge){return b.isPlatform(ge)}));if(G){var re=this.satisfies(v[G]);if(re!==void 0)return re}}if(I>0){var N=Object.keys(S),fe=f.default.find(N,(function(ge){return b.isBrowser(ge,!0)}));if(fe!==void 0)return this.compareVersion(S[fe])}},m.isBrowser=function(w,b){b===void 0&&(b=!1);var v=this.getBrowserName().toLowerCase(),k=w.toLowerCase(),S=f.default.getBrowserTypeByAlias(k);return b&&S&&(k=S.toLowerCase()),k===v},m.compareVersion=function(w){var b=[0],v=w,k=!1,S=this.getBrowserVersion();if(typeof S=="string")return w[0]===">"||w[0]==="<"?(v=w.substr(1),w[1]==="="?(k=!0,v=w.substr(2)):b=[],w[0]===">"?b.push(1):b.push(-1)):w[0]==="="?v=w.substr(1):w[0]==="~"&&(k=!0,v=w.substr(1)),b.indexOf(f.default.compareVersions(S,v,k))>-1},m.isOS=function(w){return this.getOSName(!0)===String(w).toLowerCase()},m.isPlatform=function(w){return this.getPlatformType(!0)===String(w).toLowerCase()},m.isEngine=function(w){return this.getEngineName(!0)===String(w).toLowerCase()},m.is=function(w,b){return b===void 0&&(b=!1),this.isBrowser(w,b)||this.isOS(w)||this.isPlatform(w)},m.some=function(w){var b=this;return w===void 0&&(w=[]),w.some((function(v){return b.is(v)}))},_})(),o.exports=a.default},92:function(o,a,s){"use strict";a.__esModule=!0,a.default=void 0;var c,l=(c=s(17))&&c.__esModule?c:{default:c},u=/version\/(\d+(\.?_?\d+)+)/i;a.default=[{test:[/gptbot/i],describe:function(h){var f={name:"GPTBot"},p=l.default.getFirstMatch(/gptbot\/(\d+(\.\d+)+)/i,h)||l.default.getFirstMatch(u,h);return p&&(f.version=p),f}},{test:[/chatgpt-user/i],describe:function(h){var f={name:"ChatGPT-User"},p=l.default.getFirstMatch(/chatgpt-user\/(\d+(\.\d+)+)/i,h)||l.default.getFirstMatch(u,h);return p&&(f.version=p),f}},{test:[/oai-searchbot/i],describe:function(h){var f={name:"OAI-SearchBot"},p=l.default.getFirstMatch(/oai-searchbot\/(\d+(\.\d+)+)/i,h)||l.default.getFirstMatch(u,h);return p&&(f.version=p),f}},{test:[/claudebot/i,/claude-web/i,/claude-user/i,/claude-searchbot/i],describe:function(h){var f={name:"ClaudeBot"},p=l.default.getFirstMatch(/(?:claudebot|claude-web|claude-user|claude-searchbot)\/(\d+(\.\d+)+)/i,h)||l.default.getFirstMatch(u,h);return p&&(f.version=p),f}},{test:[/omgilibot/i,/webzio-extended/i],describe:function(h){var f={name:"Omgilibot"},p=l.default.getFirstMatch(/(?:omgilibot|webzio-extended)\/(\d+(\.\d+)+)/i,h)||l.default.getFirstMatch(u,h);return p&&(f.version=p),f}},{test:[/diffbot/i],describe:function(h){var f={name:"Diffbot"},p=l.default.getFirstMatch(/diffbot\/(\d+(\.\d+)+)/i,h)||l.default.getFirstMatch(u,h);return p&&(f.version=p),f}},{test:[/perplexitybot/i],describe:function(h){var f={name:"PerplexityBot"},p=l.default.getFirstMatch(/perplexitybot\/(\d+(\.\d+)+)/i,h)||l.default.getFirstMatch(u,h);return p&&(f.version=p),f}},{test:[/perplexity-user/i],describe:function(h){var f={name:"Perplexity-User"},p=l.default.getFirstMatch(/perplexity-user\/(\d+(\.\d+)+)/i,h)||l.default.getFirstMatch(u,h);return p&&(f.version=p),f}},{test:[/youbot/i],describe:function(h){var f={name:"YouBot"},p=l.default.getFirstMatch(/youbot\/(\d+(\.\d+)+)/i,h)||l.default.getFirstMatch(u,h);return p&&(f.version=p),f}},{test:[/meta-webindexer/i],describe:function(h){var f={name:"Meta-WebIndexer"},p=l.default.getFirstMatch(/meta-webindexer\/(\d+(\.\d+)+)/i,h)||l.default.getFirstMatch(u,h);return p&&(f.version=p),f}},{test:[/meta-externalads/i],describe:function(h){var f={name:"Meta-ExternalAds"},p=l.default.getFirstMatch(/meta-externalads\/(\d+(\.\d+)+)/i,h)||l.default.getFirstMatch(u,h);return p&&(f.version=p),f}},{test:[/meta-externalagent/i],describe:function(h){var f={name:"Meta-ExternalAgent"},p=l.default.getFirstMatch(/meta-externalagent\/(\d+(\.\d+)+)/i,h)||l.default.getFirstMatch(u,h);return p&&(f.version=p),f}},{test:[/meta-externalfetcher/i],describe:function(h){var f={name:"Meta-ExternalFetcher"},p=l.default.getFirstMatch(/meta-externalfetcher\/(\d+(\.\d+)+)/i,h)||l.default.getFirstMatch(u,h);return p&&(f.version=p),f}},{test:[/googlebot/i],describe:function(h){var f={name:"Googlebot"},p=l.default.getFirstMatch(/googlebot\/(\d+(\.\d+))/i,h)||l.default.getFirstMatch(u,h);return p&&(f.version=p),f}},{test:[/linespider/i],describe:function(h){var f={name:"Linespider"},p=l.default.getFirstMatch(/(?:linespider)(?:-[-\w]+)?[\s/](\d+(\.\d+)+)/i,h)||l.default.getFirstMatch(u,h);return p&&(f.version=p),f}},{test:[/amazonbot/i],describe:function(h){var f={name:"AmazonBot"},p=l.default.getFirstMatch(/amazonbot\/(\d+(\.\d+)+)/i,h)||l.default.getFirstMatch(u,h);return p&&(f.version=p),f}},{test:[/bingbot/i],describe:function(h){var f={name:"BingCrawler"},p=l.default.getFirstMatch(/bingbot\/(\d+(\.\d+)+)/i,h)||l.default.getFirstMatch(u,h);return p&&(f.version=p),f}},{test:[/baiduspider/i],describe:function(h){var f={name:"BaiduSpider"},p=l.default.getFirstMatch(/baiduspider\/(\d+(\.\d+)+)/i,h)||l.default.getFirstMatch(u,h);return p&&(f.version=p),f}},{test:[/duckduckbot/i],describe:function(h){var f={name:"DuckDuckBot"},p=l.default.getFirstMatch(/duckduckbot\/(\d+(\.\d+)+)/i,h)||l.default.getFirstMatch(u,h);return p&&(f.version=p),f}},{test:[/ia_archiver/i],describe:function(h){var f={name:"InternetArchiveCrawler"},p=l.default.getFirstMatch(/ia_archiver\/(\d+(\.\d+)+)/i,h)||l.default.getFirstMatch(u,h);return p&&(f.version=p),f}},{test:[/facebookexternalhit/i,/facebookcatalog/i],describe:function(){return{name:"FacebookExternalHit"}}},{test:[/slackbot/i,/slack-imgProxy/i],describe:function(h){var f={name:"SlackBot"},p=l.default.getFirstMatch(/(?:slackbot|slack-imgproxy)(?:-[-\w]+)?[\s/](\d+(\.\d+)+)/i,h)||l.default.getFirstMatch(u,h);return p&&(f.version=p),f}},{test:[/yahoo!?[\s/]*slurp/i],describe:function(){return{name:"YahooSlurp"}}},{test:[/yandexbot/i,/yandexmobilebot/i],describe:function(){return{name:"YandexBot"}}},{test:[/pingdom/i],describe:function(){return{name:"PingdomBot"}}},{test:[/opera/i],describe:function(h){var f={name:"Opera"},p=l.default.getFirstMatch(u,h)||l.default.getFirstMatch(/(?:opera)[\s/](\d+(\.?_?\d+)+)/i,h);return p&&(f.version=p),f}},{test:[/opr\/|opios/i],describe:function(h){var f={name:"Opera"},p=l.default.getFirstMatch(/(?:opr|opios)[\s/](\S+)/i,h)||l.default.getFirstMatch(u,h);return p&&(f.version=p),f}},{test:[/SamsungBrowser/i],describe:function(h){var f={name:"Samsung Internet for Android"},p=l.default.getFirstMatch(u,h)||l.default.getFirstMatch(/(?:SamsungBrowser)[\s/](\d+(\.?_?\d+)+)/i,h);return p&&(f.version=p),f}},{test:[/Whale/i],describe:function(h){var f={name:"NAVER Whale Browser"},p=l.default.getFirstMatch(u,h)||l.default.getFirstMatch(/(?:whale)[\s/](\d+(?:\.\d+)+)/i,h);return p&&(f.version=p),f}},{test:[/PaleMoon/i],describe:function(h){var f={name:"Pale Moon"},p=l.default.getFirstMatch(u,h)||l.default.getFirstMatch(/(?:PaleMoon)[\s/](\d+(?:\.\d+)+)/i,h);return p&&(f.version=p),f}},{test:[/MZBrowser/i],describe:function(h){var f={name:"MZ Browser"},p=l.default.getFirstMatch(/(?:MZBrowser)[\s/](\d+(?:\.\d+)+)/i,h)||l.default.getFirstMatch(u,h);return p&&(f.version=p),f}},{test:[/focus/i],describe:function(h){var f={name:"Focus"},p=l.default.getFirstMatch(/(?:focus)[\s/](\d+(?:\.\d+)+)/i,h)||l.default.getFirstMatch(u,h);return p&&(f.version=p),f}},{test:[/swing/i],describe:function(h){var f={name:"Swing"},p=l.default.getFirstMatch(/(?:swing)[\s/](\d+(?:\.\d+)+)/i,h)||l.default.getFirstMatch(u,h);return p&&(f.version=p),f}},{test:[/coast/i],describe:function(h){var f={name:"Opera Coast"},p=l.default.getFirstMatch(u,h)||l.default.getFirstMatch(/(?:coast)[\s/](\d+(\.?_?\d+)+)/i,h);return p&&(f.version=p),f}},{test:[/opt\/\d+(?:.?_?\d+)+/i],describe:function(h){var f={name:"Opera Touch"},p=l.default.getFirstMatch(/(?:opt)[\s/](\d+(\.?_?\d+)+)/i,h)||l.default.getFirstMatch(u,h);return p&&(f.version=p),f}},{test:[/yabrowser/i],describe:function(h){var f={name:"Yandex Browser"},p=l.default.getFirstMatch(/(?:yabrowser)[\s/](\d+(\.?_?\d+)+)/i,h)||l.default.getFirstMatch(u,h);return p&&(f.version=p),f}},{test:[/ucbrowser/i],describe:function(h){var f={name:"UC Browser"},p=l.default.getFirstMatch(u,h)||l.default.getFirstMatch(/(?:ucbrowser)[\s/](\d+(\.?_?\d+)+)/i,h);return p&&(f.version=p),f}},{test:[/Maxthon|mxios/i],describe:function(h){var f={name:"Maxthon"},p=l.default.getFirstMatch(u,h)||l.default.getFirstMatch(/(?:Maxthon|mxios)[\s/](\d+(\.?_?\d+)+)/i,h);return p&&(f.version=p),f}},{test:[/epiphany/i],describe:function(h){var f={name:"Epiphany"},p=l.default.getFirstMatch(u,h)||l.default.getFirstMatch(/(?:epiphany)[\s/](\d+(\.?_?\d+)+)/i,h);return p&&(f.version=p),f}},{test:[/puffin/i],describe:function(h){var f={name:"Puffin"},p=l.default.getFirstMatch(u,h)||l.default.getFirstMatch(/(?:puffin)[\s/](\d+(\.?_?\d+)+)/i,h);return p&&(f.version=p),f}},{test:[/sleipnir/i],describe:function(h){var f={name:"Sleipnir"},p=l.default.getFirstMatch(u,h)||l.default.getFirstMatch(/(?:sleipnir)[\s/](\d+(\.?_?\d+)+)/i,h);return p&&(f.version=p),f}},{test:[/k-meleon/i],describe:function(h){var f={name:"K-Meleon"},p=l.default.getFirstMatch(u,h)||l.default.getFirstMatch(/(?:k-meleon)[\s/](\d+(\.?_?\d+)+)/i,h);return p&&(f.version=p),f}},{test:[/micromessenger/i],describe:function(h){var f={name:"WeChat"},p=l.default.getFirstMatch(/(?:micromessenger)[\s/](\d+(\.?_?\d+)+)/i,h)||l.default.getFirstMatch(u,h);return p&&(f.version=p),f}},{test:[/qqbrowser/i],describe:function(h){var f={name:/qqbrowserlite/i.test(h)?"QQ Browser Lite":"QQ Browser"},p=l.default.getFirstMatch(/(?:qqbrowserlite|qqbrowser)[/](\d+(\.?_?\d+)+)/i,h)||l.default.getFirstMatch(u,h);return p&&(f.version=p),f}},{test:[/msie|trident/i],describe:function(h){var f={name:"Internet Explorer"},p=l.default.getFirstMatch(/(?:msie |rv:)(\d+(\.?_?\d+)+)/i,h);return p&&(f.version=p),f}},{test:[/\sedg\//i],describe:function(h){var f={name:"Microsoft Edge"},p=l.default.getFirstMatch(/\sedg\/(\d+(\.?_?\d+)+)/i,h);return p&&(f.version=p),f}},{test:[/edg([ea]|ios)/i],describe:function(h){var f={name:"Microsoft Edge"},p=l.default.getSecondMatch(/edg([ea]|ios)\/(\d+(\.?_?\d+)+)/i,h);return p&&(f.version=p),f}},{test:[/vivaldi/i],describe:function(h){var f={name:"Vivaldi"},p=l.default.getFirstMatch(/vivaldi\/(\d+(\.?_?\d+)+)/i,h);return p&&(f.version=p),f}},{test:[/seamonkey/i],describe:function(h){var f={name:"SeaMonkey"},p=l.default.getFirstMatch(/seamonkey\/(\d+(\.?_?\d+)+)/i,h);return p&&(f.version=p),f}},{test:[/sailfish/i],describe:function(h){var f={name:"Sailfish"},p=l.default.getFirstMatch(/sailfish\s?browser\/(\d+(\.\d+)?)/i,h);return p&&(f.version=p),f}},{test:[/silk/i],describe:function(h){var f={name:"Amazon Silk"},p=l.default.getFirstMatch(/silk\/(\d+(\.?_?\d+)+)/i,h);return p&&(f.version=p),f}},{test:[/phantom/i],describe:function(h){var f={name:"PhantomJS"},p=l.default.getFirstMatch(/phantomjs\/(\d+(\.?_?\d+)+)/i,h);return p&&(f.version=p),f}},{test:[/slimerjs/i],describe:function(h){var f={name:"SlimerJS"},p=l.default.getFirstMatch(/slimerjs\/(\d+(\.?_?\d+)+)/i,h);return p&&(f.version=p),f}},{test:[/blackberry|\bbb\d+/i,/rim\stablet/i],describe:function(h){var f={name:"BlackBerry"},p=l.default.getFirstMatch(u,h)||l.default.getFirstMatch(/blackberry[\d]+\/(\d+(\.?_?\d+)+)/i,h);return p&&(f.version=p),f}},{test:[/(web|hpw)[o0]s/i],describe:function(h){var f={name:"WebOS Browser"},p=l.default.getFirstMatch(u,h)||l.default.getFirstMatch(/w(?:eb)?[o0]sbrowser\/(\d+(\.?_?\d+)+)/i,h);return p&&(f.version=p),f}},{test:[/bada/i],describe:function(h){var f={name:"Bada"},p=l.default.getFirstMatch(/dolfin\/(\d+(\.?_?\d+)+)/i,h);return p&&(f.version=p),f}},{test:[/tizen/i],describe:function(h){var f={name:"Tizen"},p=l.default.getFirstMatch(/(?:tizen\s?)?browser\/(\d+(\.?_?\d+)+)/i,h)||l.default.getFirstMatch(u,h);return p&&(f.version=p),f}},{test:[/qupzilla/i],describe:function(h){var f={name:"QupZilla"},p=l.default.getFirstMatch(/(?:qupzilla)[\s/](\d+(\.?_?\d+)+)/i,h)||l.default.getFirstMatch(u,h);return p&&(f.version=p),f}},{test:[/librewolf/i],describe:function(h){var f={name:"LibreWolf"},p=l.default.getFirstMatch(/(?:librewolf)[\s/](\d+(\.?_?\d+)+)/i,h);return p&&(f.version=p),f}},{test:[/firefox|iceweasel|fxios/i],describe:function(h){var f={name:"Firefox"},p=l.default.getFirstMatch(/(?:firefox|iceweasel|fxios)[\s/](\d+(\.?_?\d+)+)/i,h);return p&&(f.version=p),f}},{test:[/electron/i],describe:function(h){var f={name:"Electron"},p=l.default.getFirstMatch(/(?:electron)\/(\d+(\.?_?\d+)+)/i,h);return p&&(f.version=p),f}},{test:[/sogoumobilebrowser/i,/metasr/i,/se 2\.[x]/i],describe:function(h){var f={name:"Sogou Browser"},p=l.default.getFirstMatch(/(?:sogoumobilebrowser)[\s/](\d+(\.?_?\d+)+)/i,h),_=l.default.getFirstMatch(/(?:chrome|crios|crmo)\/(\d+(\.?_?\d+)+)/i,h),m=l.default.getFirstMatch(/se ([\d.]+)x/i,h),w=p||_||m;return w&&(f.version=w),f}},{test:[/MiuiBrowser/i],describe:function(h){var f={name:"Miui"},p=l.default.getFirstMatch(/(?:MiuiBrowser)[\s/](\d+(\.?_?\d+)+)/i,h);return p&&(f.version=p),f}},{test:function(h){return!!h.hasBrand("DuckDuckGo")||h.test(/\sDdg\/[\d.]+$/i)},describe:function(h,f){var p={name:"DuckDuckGo"};if(f){var _=f.getBrandVersion("DuckDuckGo");if(_)return p.version=_,p}var m=l.default.getFirstMatch(/\sDdg\/([\d.]+)$/i,h);return m&&(p.version=m),p}},{test:function(h){return h.hasBrand("Brave")},describe:function(h,f){var p={name:"Brave"};if(f){var _=f.getBrandVersion("Brave");if(_)return p.version=_,p}return p}},{test:[/chromium/i],describe:function(h){var f={name:"Chromium"},p=l.default.getFirstMatch(/(?:chromium)[\s/](\d+(\.?_?\d+)+)/i,h)||l.default.getFirstMatch(u,h);return p&&(f.version=p),f}},{test:[/chrome|crios|crmo/i],describe:function(h){var f={name:"Chrome"},p=l.default.getFirstMatch(/(?:chrome|crios|crmo)\/(\d+(\.?_?\d+)+)/i,h);return p&&(f.version=p),f}},{test:[/GSA/i],describe:function(h){var f={name:"Google Search"},p=l.default.getFirstMatch(/(?:GSA)\/(\d+(\.?_?\d+)+)/i,h);return p&&(f.version=p),f}},{test:function(h){var f=!h.test(/like android/i),p=h.test(/android/i);return f&&p},describe:function(h){var f={name:"Android Browser"},p=l.default.getFirstMatch(u,h);return p&&(f.version=p),f}},{test:[/playstation 4/i],describe:function(h){var f={name:"PlayStation 4"},p=l.default.getFirstMatch(u,h);return p&&(f.version=p),f}},{test:[/safari|applewebkit/i],describe:function(h){var f={name:"Safari"},p=l.default.getFirstMatch(u,h);return p&&(f.version=p),f}},{test:[/.*/i],describe:function(h){var f=h.search("\\(")!==-1?/^(.*)\/(.*)[ \t]\((.*)/:/^(.*)\/(.*) /;return{name:l.default.getFirstMatch(f,h),version:l.default.getSecondMatch(f,h)}}}],o.exports=a.default},93:function(o,a,s){"use strict";a.__esModule=!0,a.default=void 0;var c,l=(c=s(17))&&c.__esModule?c:{default:c},u=s(18);a.default=[{test:[/Roku\/DVP/],describe:function(h){var f=l.default.getFirstMatch(/Roku\/DVP-(\d+\.\d+)/i,h);return{name:u.OS_MAP.Roku,version:f}}},{test:[/windows phone/i],describe:function(h){var f=l.default.getFirstMatch(/windows phone (?:os)?\s?(\d+(\.\d+)*)/i,h);return{name:u.OS_MAP.WindowsPhone,version:f}}},{test:[/windows /i],describe:function(h){var f=l.default.getFirstMatch(/Windows ((NT|XP)( \d\d?.\d)?)/i,h),p=l.default.getWindowsVersionName(f);return{name:u.OS_MAP.Windows,version:f,versionName:p}}},{test:[/Macintosh(.*?) FxiOS(.*?)\//],describe:function(h){var f={name:u.OS_MAP.iOS},p=l.default.getSecondMatch(/(Version\/)(\d[\d.]+)/,h);return p&&(f.version=p),f}},{test:[/macintosh/i],describe:function(h){var f=l.default.getFirstMatch(/mac os x (\d+(\.?_?\d+)+)/i,h).replace(/[_\s]/g,"."),p=l.default.getMacOSVersionName(f),_={name:u.OS_MAP.MacOS,version:f};return p&&(_.versionName=p),_}},{test:[/(ipod|iphone|ipad)/i],describe:function(h){var f=l.default.getFirstMatch(/os (\d+([_\s]\d+)*) like mac os x/i,h).replace(/[_\s]/g,".");return{name:u.OS_MAP.iOS,version:f}}},{test:[/OpenHarmony/i],describe:function(h){var f=l.default.getFirstMatch(/OpenHarmony\s+(\d+(\.\d+)*)/i,h);return{name:u.OS_MAP.HarmonyOS,version:f}}},{test:function(h){var f=!h.test(/like android/i),p=h.test(/android/i);return f&&p},describe:function(h){var f=l.default.getFirstMatch(/android[\s/-](\d+(\.\d+)*)/i,h),p=l.default.getAndroidVersionName(f),_={name:u.OS_MAP.Android,version:f};return p&&(_.versionName=p),_}},{test:[/(web|hpw)[o0]s/i],describe:function(h){var f=l.default.getFirstMatch(/(?:web|hpw)[o0]s\/(\d+(\.\d+)*)/i,h),p={name:u.OS_MAP.WebOS};return f&&f.length&&(p.version=f),p}},{test:[/blackberry|\bbb\d+/i,/rim\stablet/i],describe:function(h){var f=l.default.getFirstMatch(/rim\stablet\sos\s(\d+(\.\d+)*)/i,h)||l.default.getFirstMatch(/blackberry\d+\/(\d+([_\s]\d+)*)/i,h)||l.default.getFirstMatch(/\bbb(\d+)/i,h);return{name:u.OS_MAP.BlackBerry,version:f}}},{test:[/bada/i],describe:function(h){var f=l.default.getFirstMatch(/bada\/(\d+(\.\d+)*)/i,h);return{name:u.OS_MAP.Bada,version:f}}},{test:[/tizen/i],describe:function(h){var f=l.default.getFirstMatch(/tizen[/\s](\d+(\.\d+)*)/i,h);return{name:u.OS_MAP.Tizen,version:f}}},{test:[/linux/i],describe:function(){return{name:u.OS_MAP.Linux}}},{test:[/CrOS/],describe:function(){return{name:u.OS_MAP.ChromeOS}}},{test:[/PlayStation 4/],describe:function(h){var f=l.default.getFirstMatch(/PlayStation 4[/\s](\d+(\.\d+)*)/i,h);return{name:u.OS_MAP.PlayStation4,version:f}}}],o.exports=a.default},94:function(o,a,s){"use strict";a.__esModule=!0,a.default=void 0;var c,l=(c=s(17))&&c.__esModule?c:{default:c},u=s(18);a.default=[{test:[/googlebot/i],describe:function(){return{type:u.PLATFORMS_MAP.bot,vendor:"Google"}}},{test:[/linespider/i],describe:function(){return{type:u.PLATFORMS_MAP.bot,vendor:"Line"}}},{test:[/amazonbot/i],describe:function(){return{type:u.PLATFORMS_MAP.bot,vendor:"Amazon"}}},{test:[/gptbot/i],describe:function(){return{type:u.PLATFORMS_MAP.bot,vendor:"OpenAI"}}},{test:[/chatgpt-user/i],describe:function(){return{type:u.PLATFORMS_MAP.bot,vendor:"OpenAI"}}},{test:[/oai-searchbot/i],describe:function(){return{type:u.PLATFORMS_MAP.bot,vendor:"OpenAI"}}},{test:[/baiduspider/i],describe:function(){return{type:u.PLATFORMS_MAP.bot,vendor:"Baidu"}}},{test:[/bingbot/i],describe:function(){return{type:u.PLATFORMS_MAP.bot,vendor:"Bing"}}},{test:[/duckduckbot/i],describe:function(){return{type:u.PLATFORMS_MAP.bot,vendor:"DuckDuckGo"}}},{test:[/claudebot/i,/claude-web/i,/claude-user/i,/claude-searchbot/i],describe:function(){return{type:u.PLATFORMS_MAP.bot,vendor:"Anthropic"}}},{test:[/omgilibot/i,/webzio-extended/i],describe:function(){return{type:u.PLATFORMS_MAP.bot,vendor:"Webz.io"}}},{test:[/diffbot/i],describe:function(){return{type:u.PLATFORMS_MAP.bot,vendor:"Diffbot"}}},{test:[/perplexitybot/i],describe:function(){return{type:u.PLATFORMS_MAP.bot,vendor:"Perplexity AI"}}},{test:[/perplexity-user/i],describe:function(){return{type:u.PLATFORMS_MAP.bot,vendor:"Perplexity AI"}}},{test:[/youbot/i],describe:function(){return{type:u.PLATFORMS_MAP.bot,vendor:"You.com"}}},{test:[/ia_archiver/i],describe:function(){return{type:u.PLATFORMS_MAP.bot,vendor:"Internet Archive"}}},{test:[/meta-webindexer/i],describe:function(){return{type:u.PLATFORMS_MAP.bot,vendor:"Meta"}}},{test:[/meta-externalads/i],describe:function(){return{type:u.PLATFORMS_MAP.bot,vendor:"Meta"}}},{test:[/meta-externalagent/i],describe:function(){return{type:u.PLATFORMS_MAP.bot,vendor:"Meta"}}},{test:[/meta-externalfetcher/i],describe:function(){return{type:u.PLATFORMS_MAP.bot,vendor:"Meta"}}},{test:[/facebookexternalhit/i,/facebookcatalog/i],describe:function(){return{type:u.PLATFORMS_MAP.bot,vendor:"Meta"}}},{test:[/slackbot/i,/slack-imgProxy/i],describe:function(){return{type:u.PLATFORMS_MAP.bot,vendor:"Slack"}}},{test:[/yahoo/i],describe:function(){return{type:u.PLATFORMS_MAP.bot,vendor:"Yahoo"}}},{test:[/yandexbot/i,/yandexmobilebot/i],describe:function(){return{type:u.PLATFORMS_MAP.bot,vendor:"Yandex"}}},{test:[/pingdom/i],describe:function(){return{type:u.PLATFORMS_MAP.bot,vendor:"Pingdom"}}},{test:[/huawei/i],describe:function(h){var f=l.default.getFirstMatch(/(can-l01)/i,h)&&"Nova",p={type:u.PLATFORMS_MAP.mobile,vendor:"Huawei"};return f&&(p.model=f),p}},{test:[/nexus\s*(?:7|8|9|10).*/i],describe:function(){return{type:u.PLATFORMS_MAP.tablet,vendor:"Nexus"}}},{test:[/ipad/i],describe:function(){return{type:u.PLATFORMS_MAP.tablet,vendor:"Apple",model:"iPad"}}},{test:[/Macintosh(.*?) FxiOS(.*?)\//],describe:function(){return{type:u.PLATFORMS_MAP.tablet,vendor:"Apple",model:"iPad"}}},{test:[/kftt build/i],describe:function(){return{type:u.PLATFORMS_MAP.tablet,vendor:"Amazon",model:"Kindle Fire HD 7"}}},{test:[/silk/i],describe:function(){return{type:u.PLATFORMS_MAP.tablet,vendor:"Amazon"}}},{test:[/tablet(?! pc)/i],describe:function(){return{type:u.PLATFORMS_MAP.tablet}}},{test:function(h){var f=h.test(/ipod|iphone/i),p=h.test(/like (ipod|iphone)/i);return f&&!p},describe:function(h){var f=l.default.getFirstMatch(/(ipod|iphone)/i,h);return{type:u.PLATFORMS_MAP.mobile,vendor:"Apple",model:f}}},{test:[/nexus\s*[0-6].*/i,/galaxy nexus/i],describe:function(){return{type:u.PLATFORMS_MAP.mobile,vendor:"Nexus"}}},{test:[/Nokia/i],describe:function(h){var f=l.default.getFirstMatch(/Nokia\s+([0-9]+(\.[0-9]+)?)/i,h),p={type:u.PLATFORMS_MAP.mobile,vendor:"Nokia"};return f&&(p.model=f),p}},{test:[/[^-]mobi/i],describe:function(){return{type:u.PLATFORMS_MAP.mobile}}},{test:function(h){return h.getBrowserName(!0)==="blackberry"},describe:function(){return{type:u.PLATFORMS_MAP.mobile,vendor:"BlackBerry"}}},{test:function(h){return h.getBrowserName(!0)==="bada"},describe:function(){return{type:u.PLATFORMS_MAP.mobile}}},{test:function(h){return h.getBrowserName()==="windows phone"},describe:function(){return{type:u.PLATFORMS_MAP.mobile,vendor:"Microsoft"}}},{test:function(h){var f=Number(String(h.getOSVersion()).split(".")[0]);return h.getOSName(!0)==="android"&&f>=3},describe:function(){return{type:u.PLATFORMS_MAP.tablet}}},{test:function(h){return h.getOSName(!0)==="android"},describe:function(){return{type:u.PLATFORMS_MAP.mobile}}},{test:[/smart-?tv|smarttv/i],describe:function(){return{type:u.PLATFORMS_MAP.tv}}},{test:[/netcast/i],describe:function(){return{type:u.PLATFORMS_MAP.tv}}},{test:function(h){return h.getOSName(!0)==="macos"},describe:function(){return{type:u.PLATFORMS_MAP.desktop,vendor:"Apple"}}},{test:function(h){return h.getOSName(!0)==="windows"},describe:function(){return{type:u.PLATFORMS_MAP.desktop}}},{test:function(h){return h.getOSName(!0)==="linux"},describe:function(){return{type:u.PLATFORMS_MAP.desktop}}},{test:function(h){return h.getOSName(!0)==="playstation 4"},describe:function(){return{type:u.PLATFORMS_MAP.tv}}},{test:function(h){return h.getOSName(!0)==="roku"},describe:function(){return{type:u.PLATFORMS_MAP.tv}}}],o.exports=a.default},95:function(o,a,s){"use strict";a.__esModule=!0,a.default=void 0;var c,l=(c=s(17))&&c.__esModule?c:{default:c},u=s(18);a.default=[{test:function(h){return h.getBrowserName(!0)==="microsoft edge"},describe:function(h){if(/\sedg\//i.test(h))return{name:u.ENGINE_MAP.Blink};var f=l.default.getFirstMatch(/edge\/(\d+(\.?_?\d+)+)/i,h);return{name:u.ENGINE_MAP.EdgeHTML,version:f}}},{test:[/trident/i],describe:function(h){var f={name:u.ENGINE_MAP.Trident},p=l.default.getFirstMatch(/trident\/(\d+(\.?_?\d+)+)/i,h);return p&&(f.version=p),f}},{test:function(h){return h.test(/presto/i)},describe:function(h){var f={name:u.ENGINE_MAP.Presto},p=l.default.getFirstMatch(/presto\/(\d+(\.?_?\d+)+)/i,h);return p&&(f.version=p),f}},{test:function(h){var f=h.test(/gecko/i),p=h.test(/like gecko/i);return f&&!p},describe:function(h){var f={name:u.ENGINE_MAP.Gecko},p=l.default.getFirstMatch(/gecko\/(\d+(\.?_?\d+)+)/i,h);return p&&(f.version=p),f}},{test:[/(apple)?webkit\/537\.36/i],describe:function(){return{name:u.ENGINE_MAP.Blink}}},{test:[/(apple)?webkit/i],describe:function(h){var f={name:u.ENGINE_MAP.WebKit},p=l.default.getFirstMatch(/webkit\/(\d+(\.?_?\d+)+)/i,h);return p&&(f.version=p),f}}],o.exports=a.default}})}))})),vg=_a(mg(),1);function bg(e,t){typeof unsafeWindow<"u"&&(unsafeWindow[e]=t),typeof window<"u"&&(window[e]=t)}function xe(...e){return console.log("MangaOnlineViewer-adult-min: ",...e),e}function Yt(...e){return["dev","development"].includes("adult-min")&&console.info("MangaOnlineViewer: ",...e),e}function xu(e){typeof GM_deleteValue<"u"?GM_deleteValue(e):Yt("Fake Removing: ",e)}var pl=typeof GM_info<"u"?GM_info:{scriptHandler:"Console",script:{name:"Debug",version:"Testing"}};function wg(e,t){return typeof GM_getValue<"u"?GM_getValue(e,t):(Yt("Fake Getting: ",e," = ",t),t)}function Su(e,t){const n=wg(e,t);if(typeof n=="string"&&n.trim()!=="")try{return JSON.parse(n)}catch(o){return xe("Failed to parse JSON from storage",e,o),t}return n}function _g(e){return Su("settings",e)}function yg(e){return Su(window.location.hostname,e)}function Mu(e,t){return typeof GM_setValue<"u"?(GM_setValue(e,t),xe("Setting: ",e," = ",t),t.toString()):(Yt("Fake Setting: ",e," = ",t),String(t))}function kg(e){return Mu("settings",e)}function Au(e){return Mu(window.location.hostname,e)}var gl,ya;function Iu(){return gl||(gl=vg.default.getParser(window.navigator.userAgent)),gl}function Eg(){const e=Iu().getBrowser();return`${e.name} ${e.version}`}function xg(){return pl.scriptHandler??"Greasemonkey"}var ka=()=>(ya===void 0&&(ya=Iu().getPlatformType(!0)),ya==="mobile"||window.matchMedia("screen and (max-width: 600px)").matches?"mobile":ya==="tablet"||window.matchMedia("screen and (max-width: 992px)").matches?"tablet":"desktop"),Sg=()=>ka()==="mobile"||ka()==="tablet",ml=()=>window.location.protocol==="file:"||window.location.pathname.endsWith("Manga_Local_Viewer.html"),Ou=(e,t="settings")=>{if(typeof GM_addValueChangeListener<"u")try{return GM_addValueChangeListener(t,(n,o,a,s)=>{s&&e(a)})}catch(n){xe("Failed to add settings listener",n)}};function Mg(e,t=document.body){return new Promise(n=>{const o=document.querySelector(e);if(o){n(o);return}const a=new MutationObserver(()=>{const s=document.querySelector(e);s&&(n(s),a.disconnect())});a.observe(t,{childList:!0,subtree:!0,attributes:!0})})}function Ag(e,t=250){return e()?Promise.resolve(!0):new Promise(n=>{const o=setInterval(()=>{e()&&(clearInterval(o),n(!0))},t)})}function Cu(e,t,n=document.body){return new Promise(o=>{const a=n.querySelector(e);if(a?.getAttribute(t)){o(a.getAttribute(t)??"");return}const s=new MutationObserver(()=>{const c=n.querySelector(e);c?.getAttribute(t)&&(o(c.getAttribute(t)??""),s.disconnect())});s.observe(n,{childList:!0,subtree:!0,attributes:!0,attributeFilter:[t]})})}function Tu(e,t=document.body){return new Promise(n=>{if(!Tn(unsafeWindow[e])){n(unsafeWindow[e]);return}const o=new MutationObserver(()=>{Tn(unsafeWindow[e])||(n(unsafeWindow[e]),o.disconnect())});o.observe(t,{childList:!0,subtree:!0,attributes:!0})})}function Ig(e=1e3,t){return new Promise(n=>{setTimeout(()=>n(t),e)})}async function Og(e,t=1e3){const[n]=await Promise.all([e,Ig(t)]);return n}async function Cg(e,t=5e3){let n;const o=new Promise((a,s)=>{n=setTimeout(()=>s(new Error(`Timeout after ${t} ms`)),t)});try{return await Promise.race([e,o])}finally{n!==void 0&&clearTimeout(n)}}async function Lu(e,t,n,o,a="img",s="src"){const c=document.createElement("div");c.setAttribute("style","height: 100vh;width: 100vw;position: fixed;top: 0;left: 0;z-index: 100000;background: white;opacity: 0.5;"),document.body.append(c),e();const l=document.querySelector(n),u=document.querySelector(o),h=[];for(let f=1;f<=t;f+=1)h[f-1]=await Og(Cu(a,s,u??document.body),100),u?.querySelector(a)?.removeAttribute(s),l?.dispatchEvent(new Event("click"));return h}var Tg={name:["8Muses.com","8Muses.io"],obs:"Slow start, bruteforce may be required",url:/https?:\/\/(comics.)?8muses.(com|io)\/(comics\/)?picture\/.+/,homepage:["https://comics.8muses.com/","https://8muses.io/"],language:[$e.ENGLISH],category:Be.HENTAI,async run(){const e=unsafeWindow.link_images?.slice(1,unsafeWindow.link_images.length)??[],t=document.querySelector('link[rel="last"]')?.getAttribute("href")?.match(/\d+$/)?.at(0),n=e?.length??parseInt(t??"0",10),o={title:[...document.querySelectorAll(".top-menu-breadcrumb li:not(:last-child)")].map(a=>a?.textContent?.trim()).join("/"),series:document.querySelector(".top-menu-breadcrumb li:nth-last-child(2) a")?.getAttribute("href"),pages:n,prev:"#",next:"#",lazy:!1,timer:10,listImages:e,async before(){unsafeWindow.link_images?.length||(o.listImages=await Lu(()=>{const a=document.querySelector(".page-prev");for(;document.querySelector(".c-dropdown-toggle")?.textContent?.match(/\d+/)?.at(0)!=="1";)a?.dispatchEvent(new Event("click"))},n,".page-next",".p-picture",".photo img","src"))}};return o}},Lg={name:"9Hentai",url:/https?:\/\/(www\.)?9hentai.(so)\/g\/.+\/.+/,homepage:"https://9hentai.so",language:[$e.ENGLISH],category:Be.HENTAI,waitAttr:["#jumpPageModal input","max"],getStartPage(){return gt(/\/g\/\d+\/(\d+)\/?$/.exec(window.location.pathname)?.[1])},getPageUrl(e){return Dt(/(\/g\/\d+\/)\d+(\/?)$/,`$1${e}$2`)},async run(){const e={id:parseInt(/\d+/.exec(window.location.pathname)?.at(0)??"0",10)},t={method:"POST",body:JSON.stringify(e),headers:{"Content-Type":"application/json"}},n=await fetch("/api/getBookByID",t).then(async o=>o.json());return{title:n.results.title,series:`/g/${n.results.id}/`,pages:n.results.total_page,prev:"#",next:"#",listImages:Array(n.results.total_page).fill(0).map((o,a)=>`${n.results.image_server.replace(".com",".so")+n.results.id}/${a+1}.jpg`)}}},Pg={name:"AkumaMoe",url:/https?:\/\/(www\.)?akuma\.moe\/g\/.+\/.+/,homepage:"https://akuma.moe",language:[$e.RAW],category:Be.HENTAI,waitFunc:()=>unsafeWindow.img_lst?.length===document.querySelectorAll(".reader-nav:first-child .nav-select option")?.length,getStartPage(){return gt(/\/g\/[^/]+\/(\d+)\/?$/.exec(window.location.pathname)?.[1])},getPageUrl(e){return Dt(/(\/g\/[^/]+\/)\d+(\/?)$/,`$1${e}$2`)},async run(){return{title:document.querySelector("h1.sr-only")?.textContent?.trim().replace(/^Reading /,""),series:`https://akuma.moe/g/${/\/g\/([^/]+)\//.exec(window.location.pathname)?.[1]}/`,pages:unsafeWindow.img_lst.length,prev:"#",next:"#",listImages:unsafeWindow.img_lst.map(e=>`${unsafeWindow.img_prt}/${e}`)}}},Rg={name:"BestPornComix",url:/https?:\/\/(www\.)?bestporncomix.com\/gallery\/.+/,homepage:"https://www.bestporncomix.com",language:[$e.ENGLISH],category:Be.HENTAI,waitTime:5e3,run(){const e=[...document.querySelectorAll("figure a")];return{title:document.querySelector("h1.entry-title")?.textContent?.trim(),pages:e.length,prev:"#",next:"#",listImages:e.map(t=>t.getAttribute("href")??"")}}},$g={name:"DoujinMoeNM",url:/https?:\/\/(www\.)?doujins.com\/.+/,homepage:"https://doujins.com/",language:[$e.ENGLISH],category:Be.HENTAI,waitEle:".doujin",run(){const e=[...document.querySelectorAll(".doujin")];return{title:document.querySelector(".folder-title a:last-child")?.textContent?.trim(),series:document.querySelector(".folder-title a:nth-last-child(2)")?.getAttribute("href"),pages:e.length,prev:"#",next:"#",listImages:e.map(t=>t.getAttribute("data-file")??"")}}},Dg={name:"Dragon Translation",url:/https?:\/\/(www\.)?dragontranslation.net\/leer\/.+/,homepage:"https://dragontranslation.net/es",language:[$e.SPANISH],category:Be.HENTAI,waitEle:"#chapter_imgs img",run(){const e=[...document.querySelectorAll("#chapter_imgs img")].map(t=>t.getAttribute("src")??"").filter(t=>t&&t!=="/discord2.jpg");return{title:document.querySelector("h1")?.textContent?.trim(),series:document.querySelector("h2 + div a")?.getAttribute("href"),pages:e.length,prev:document.querySelector(".fa-chevron-circle-left")?.parentElement?.getAttribute("href"),next:document.querySelector(".fa-chevron-circle-right")?.parentElement?.getAttribute("href"),listImages:e}}},zg={name:["ExHentai","e-Hentai"],url:/https?:\/\/(g\.)?(exhentai|e-hentai).org\/s\/.+\/.+/,homepage:["https://exhentai.org/","https://e-hentai.org/"],language:[$e.ENGLISH],obs:"May get your IP Banned, use with moderation",category:Be.HENTAI,async run(){const e=parseInt(document.querySelector(".sn div span:nth-child(2)")?.textContent??"0",10),t=Math.ceil(e/20),n=document.querySelector(".sb a")?.getAttribute("href")?.replace(/\?p=\d+/,""),o=Array(t).fill(0).map(async(s,c)=>fetch(`${n}?p=${c}`).then(async l=>l.text()).then(l=>new DOMParser().parseFromString(l,"text/html"))),a=(await Promise.all(o)).flatMap(s=>[...s.querySelectorAll("#gdt a")].map(c=>c.getAttribute("href")??""));return{title:document.querySelector("#i1 h1")?.textContent?.trim(),series:n,pages:e,begin:parseInt(document.querySelector("div#i2 span")?.textContent??"1",10),prev:"#",next:"#",listPages:a,img:"#img",lazy:!0,async reload(s){const c=`${a[s-1]}`,l=await fetch(c).then(h=>h.text()).then(h=>/nl\('([\d-]+)'\)/.exec(h)?.[1]),u=`${c}${c.indexOf("?")?"&":"?"}nl=${l}`;return fetch(u).then(h=>h.text()).then(h=>new DOMParser()?.parseFromString(h,"text/html")?.querySelector("#img")?.getAttribute("src")??"")}}}},Bg={name:"FreeAdultComix",url:/https?:\/\/(www\.)?freeadultcomix.com\/.+/,homepage:"https://www.freeadultcomix.com",language:[$e.ENGLISH],category:Be.HENTAI,waitTime:5e3,run(){const e=[...document.querySelectorAll("figure img")];return{title:document.querySelector(".post-conteudo h1")?.textContent?.trim(),pages:e.length,prev:"#",next:"#",listImages:e.map(t=>t.getAttribute("src")??"")}}},Ng={name:"FSIComics",url:/https?:\/\/(www\.)?fsicomics.com\/.+/,homepage:"https://fsicomics.com/",language:[$e.ENGLISH],category:Be.HENTAI,run(){const e=[...document.querySelectorAll(".wp-block-gallery img")];return{title:document.querySelector(".s-title")?.textContent?.trim(),pages:e.length,prev:"#",next:"#",listImages:e.map(t=>t.getAttribute("data-large-file")??"")}}},Hg={name:"GNTAI.net",url:/https?:\/\/(www\.)?gntai.net\/(?!(category|tags|autores))[^/]+\/.+/,homepage:"https://www.gntai.net/",language:[$e.SPANISH],category:Be.HENTAI,run(){const e=document.querySelector("#main > script")?.innerHTML.match(/var pages = [^;]+/)?.at(0)?.toString().match(/https?[^"]+/g)??[];return{title:document.querySelector(".entry-header h1")?.textContent?.trim(),pages:e?.length,prev:"#",next:"#",listImages:e}}},Fg={name:"HDoujin",url:/https?:\/\/(www\.)?hdoujin\.org\/.+/,homepage:"https://hdoujin.org/",language:[$e.ENGLISH],category:Be.HENTAI,waitEle:"nav select option",getStartPage(){return gt(/\/read\/(\d+)\/?$/.exec(window.location.pathname)?.[1])},getPageUrl(e){return Dt(/(\/read)(?:\/\d+)?(\/?)$/,`$1/${e}$2`)},async run(){const e=history.state.memo.gallery,t=e.resolution,{base:n,entries:o}=history.state.memo.data,a=o.map(s=>`${n}/${s.path}?w=${t}`);return{title:e.title,series:`/g/${e.id}/${e.key}/`,pages:a.length,prev:"#",next:"#",fetchOptions:{method:"GET",redirect:"follow"},listImages:a}}},Gg={name:"Hentai2Read",url:/https?:\/\/(www\.)?hentai2read.com\/[^/]+\/\d+(.\d+)?\//,homepage:"https://hentai2read.com/",language:[$e.ENGLISH],category:Be.HENTAI,run(){return{title:document.querySelector(".reader-left-text")?.textContent?.trim(),series:unsafeWindow.gData.mainURL,pages:unsafeWindow.gData.images.length,prev:unsafeWindow.gData.previousURL,next:unsafeWindow.gData.nextURL,listImages:unsafeWindow.gData.images.map(e=>`https://static.hentaicdn.com/hentai${e}`)}}},Ug={name:"HentaiEra",url:/https?:\/\/(www\.)?hentaiera.com\/view\/.+\/\d+\/?/,homepage:"https://hentaiera.com/",language:[$e.ENGLISH],category:Be.HENTAI,getStartPage(){return gt(/\/view\/[^/]+\/(\d+)\/?$/.exec(window.location.pathname)?.[1])},getPageUrl(e){return Dt(/(\/view\/[^/]+\/)\d+(\/?)$/,`$1${e}$2`)},run(){const e=parseInt(document.querySelector(".total_pages")?.textContent??"0",10);return{title:document.querySelector("h1")?.textContent?.trim().replace(/ - Page .+$/,""),series:document.querySelector(".return_btn ")?.getAttribute("href"),pages:e,prev:"#",next:"#",listPages:Array(e).fill(0).map((t,n)=>window.location.href.replace(/\/\d*\/?$/,`/${n+1}`)),img:"#gimg",lazyAttr:"data-src"}}},Wg={name:"HentaiForce",url:/https?:\/\/(www\.)?hentaiforce.net\/view\/.+\/\d+/,homepage:"https://hentaiforce.net/",language:[$e.ENGLISH],category:Be.HENTAI,getStartPage(){return gt(/\/view\/[^/]+\/(\d+)\/?$/.exec(window.location.pathname)?.[1])},getPageUrl(e){return Dt(/(\/view\/[^/]+\/)\d+(\/?)$/,`$1${e}$2`)},run(){return{title:document.querySelector("h1")?.textContent?.trim().replace(/ - Page .+$/,""),series:document.querySelector(".reader-go-back ")?.getAttribute("href"),pages:unsafeWindow.readerPages.lastPage,prev:"#",next:"#",listImages:Array(unsafeWindow.readerPages.lastPage).fill(0).map((e,t)=>unsafeWindow.readerPages.baseUriImg.replace("%c",unsafeWindow.readerPages.pages[t+1].l).replace("%s",unsafeWindow.readerPages.pages[t+1].f))}}},Vg={name:"HentaiFox",url:/https?:\/\/(www\.)?hentaifox.com\/g\/.+/,homepage:"https://www.hentaifox.com/",language:[$e.ENGLISH],category:Be.HENTAI,waitVar:"g_th",waitFunc:()=>document.querySelector("#gimg")?.classList.contains("loaded")??!1,getStartPage(){return gt(/\/g\/[^/]+\/(\d+)\/?$/.exec(window.location.pathname)?.[1])},getPageUrl(e){return Dt(/(\/g\/[^/]+\/)\d+(\/?)$/,`$1${e}$2`)},run(){const e=parseInt(document.querySelector(".total_pages")?.textContent??"",10),t=document.querySelector("#gimg")?.getAttribute("src")?.replace(/\d+.\w+$/,"")??"";return{title:document.querySelector("title")?.textContent?.replace(/ - Page .+/,"").trim(),series:document.querySelector(".browse_buttons a")?.getAttribute("href"),pages:e,prev:"#",next:"#",listImages:Array(e).fill(0).map((n,o)=>`${t+(o+1)}.${ku(unsafeWindow.g_th[o+1][0])}`)}}},Zg={name:["HentaiHand","nHentai.com"],url:/https?:\/\/(www\.)?(hentaihand|nhentai)\.com\/(?:[a-z]{2}\/)?(?:comic|reader)\/.+\/\d+/,homepage:["https://hentaihand.com/","https://nhentai.com/"],language:[$e.ENGLISH],category:Be.HENTAI,waitEle:".reader img, #reader img, .comic-page img, .page-image img, #image-container img, .pages-selector, .comic-title",getStartPage(){return gt(/\/(?:comic|reader)\/.+\/(\d+)\/?$/.exec(window.location.pathname)?.[1])},getPageUrl(e){return Dt(/(\/(?:comic|reader)\/.+\/)\d+(\/?)$/,`$1${e}$2`)},async run(){const e=document.querySelector('.reader-header h5 a, .comic-title a, a.back-to-gallery, a.go-back, a[href*="/comic/"]')?.getAttribute("href")??window.location.href.replace(/\/\d+\/?$/,""),t=document.querySelector(".reader-header h5, .comic-title, h1.title, h1")?.textContent?.trim()??document.querySelector("title")?.textContent?.replace(/\s*-\s*Page.*$/i,"")?.trim(),n=[...document.querySelectorAll(".reader img, #reader img, .comic-page img, .page-image img, .reader-images img")];if(n.length>1)return{title:t,series:e,pages:n.length,prev:"#",next:"#",listImages:n.map(s=>s.getAttribute("data-src")??s.getAttribute("src")??"")};try{const s=e.startsWith("http")?e:`${window.location.origin}${e}`,c=await fetch(s).then(async h=>h.text()),l=new DOMParser().parseFromString(c,"text/html"),u=[...l.querySelectorAll(".comic-thumb, .gallery-thumb, .thumbnails > div, #thumbnail-container .thumb-container, .thumbs > div, .grid > div")];if(u.length>0){const h=u.map(f=>{const p=f.querySelector("img");return(p?.getAttribute("data-src")??p?.getAttribute("src")??"").replace(/\/thumb\//,"/image/").replace(/t\.([a-zA-Z0-9]+)$/,".$1")}).filter(f=>f.length>0);return{title:l.querySelector("h1.title, h1, .comic-title")?.textContent?.trim()??t,series:e,pages:h.length,prev:"#",next:"#",listImages:h}}}catch{}const o=document.querySelectorAll("select.pages-selector option, select.page-select option, .page-dropdown option").length||n.length||1,a=(n[0]?.getAttribute("data-src")??n[0]?.getAttribute("src")??document.querySelector("#image-container img, .reader img")?.getAttribute("src")??"").match(/^(.*\/)(0*1)(\.[a-zA-Z0-9]+)(?:\?.*)?$/);if(a&&o>1){const[,s,c,l]=a,u=c.length;return{title:t,series:e,pages:o,prev:"#",next:"#",listImages:Array.from({length:o},(h,f)=>`${s}${String(f+1).padStart(u,"0")}${l}`)}}return{title:t,series:e,pages:o,prev:"#",next:"#",listImages:n.map(s=>s.getAttribute("data-src")??s.getAttribute("src")??"")}}},qg={name:"HentaIHere",url:/https?:\/\/(www\.)?hentaihere.com\/.+\/.+\/.+/,homepage:"https://www.hentaihere.com/",language:[$e.ENGLISH],category:Be.HENTAI,waitVar:"rff_imageList",getStartPage(){return gt(/\/page-(\d+)\/?$/i.exec(window.location.pathname)?.[1])},getPageUrl(e){return Dt(/(\/page-)\d+(\/?)$/i,`$1${e}$2`)},run(){const e=document.querySelector("#arf-reader-img")?.getAttribute("src")?.replace(/\d.+/,"");return{title:unsafeWindow.rff_pageTitle.replace(/.+\|/,"").trim(),series:unsafeWindow.rff_thisManga,pages:unsafeWindow.rff_imageList.length,prev:unsafeWindow.rff_previousChapter,next:unsafeWindow.rff_nextChapter,listImages:unsafeWindow.rff_imageList.map(t=>e+t)}}},jg={name:"HentaiNexus",url:/https?:\/\/(www\.)?hentainexus.com\/read\/.+/,homepage:"https://hentainexus.com/",language:[$e.ENGLISH],category:Be.HENTAI,waitVar:"pageData",getStartPage(){return gt(/\/read\/[^/]+\/(\d+)\/?$/.exec(window.location.pathname)?.[1]??/^#(\d+)$/.exec(window.location.hash.trim())?.[1])},getPageUrl(e){const t=String(e).padStart(3,"0");return Dt(/(\/read\/[^/]+\/)\d+(\/?)$/,`$1${t}$2`)??`${window.location.pathname}${window.location.search}#${t}`},run(){const e=unsafeWindow.pageData?.map(t=>t.image_avif??t.image_fallback??t.image);return{title:document.querySelector("title")?.textContent?.replace(/^\[[\d/]+\]/,"").trim(),series:document.querySelector("#returnGalleryFooter a")?.getAttribute("href"),pages:e.length,prev:"#",next:"#",listImages:e}}},Kg={name:"HenTalk",url:/https?:\/\/(www.)?hentalk.pw/,homepage:"https://hentalk.pw/",language:[$e.ENGLISH],category:Be.HENTAI,async run(){const e="https://hentalk.pw",t=await fetch(`${window.location.pathname}/__data.json?x-sveltekit-trailing-slash=1&x-sveltekit-invalidated=001`).then(async s=>s.json()).then(s=>s.nodes[2].data),n=t?.[t.find(s=>s?.gallery)?.gallery],o=t?.[n?.hash]||t?.[t.find(s=>s?.hash&&s?.id).hash],a=t?.[n.images].map(s=>t[s]).map(s=>t[s.filename]);return{title:t?.[n.title],series:window.location.href.replace(/read\/.+/,""),pages:a?.length,prev:"#",next:"#",listImages:a?.map(s=>`${e}/image/${o}/${s}`)}}},Yg={name:"Hitomi",url:/https?:\/\/hitomi.la\/reader\/.+/,homepage:"https://hitomi.la/",language:[$e.ENGLISH],category:Be.HENTAI,waitAttr:["#comicImages img","src"],waitVar:"galleryinfo",getStartPage(){return gt(/^#(\d+)/.exec(window.location.hash.trim())?.[1])},getPageUrl(e){return`${window.location.pathname}${window.location.search}#${e}`},run(){return{title:document.querySelector("title")?.textContent?.replace("| Hitomi.la","").trim(),series:document.querySelector(".brand")?.getAttribute("href"),pages:unsafeWindow.galleryinfo.files.length,prev:"#",next:"#",listImages:unsafeWindow.galleryinfo.files.map(e=>unsafeWindow.url_from_url_from_hash(unsafeWindow.galleryinfo,e,"webp"))}}},Xg={name:"Imhentai",url:/https?:\/\/(www\.)?imhentai.xxx\/view\/.+\/.+\//,homepage:"https://imhentai.xxx/",language:[$e.ENGLISH],category:Be.HENTAI,waitVar:"g_th",getStartPage(){return gt(/\/view\/[^/]+\/(\d+)\/?$/.exec(window.location.pathname)?.[1])},getPageUrl(e){return Dt(/(\/view\/[^/]+\/)\d+(\/?)$/,`$1${e}$2`)},async run(){const e=document.querySelector("#gallery_id")?.getAttribute("value"),t=document.querySelector("#image_dir")?.getAttribute("value"),n=parseInt(document.querySelector("#pages")?.getAttribute("value")??"",10),o=await Tu("random_server");return{title:document.querySelector("title")?.textContent?.trim(),series:document.querySelector(".return_btn")?.getAttribute("href"),pages:n,prev:"#",next:"#",listImages:Array(n).fill(0).map((a,s)=>`//${o}/${t}/${e}/${s+1}.${ku(unsafeWindow.g_th[s+1][0])}`)}}},Jg={name:["KingComix","Chochox","Comics18"],url:/https?:\/\/(www\.)?(kingcomix|chochox|comics18).(com|org)\/.+/,homepage:["https://kingcomix.com/","https://chochox.com/porno/","https://comics18.org/"],language:[$e.ENGLISH,$e.SPANISH],category:Be.HENTAI,run(){const e=[...document.querySelectorAll("figure img, .entry-content img:not(a img), .wp-content img")];return{title:document.querySelector("h1.singleTitle-h1")?.textContent?.trim(),pages:e.length,prev:"#",next:"#",listImages:e.map(t=>t.getAttribute("data-src")??t.getAttribute("data-full-url")??t.getAttribute("data-lazy-src")??t.getAttribute("src")??"")}}},Qg={name:"Luscious",url:/https?:\/\/(www\.)?luscious.net\/.+\/read\/.+/,homepage:"https://luscious.net/",language:[$e.ENGLISH],category:Be.HENTAI,waitEle:".album-info div",getStartPage(){return gt(new URLSearchParams(window.location.search).get("page")??document.querySelector('input[name="page_number"]')?.value)},getPageUrl(e){return Eu("page",e)},async run(){const e=parseInt(document.querySelector('input[name="page_number"] + span')?.textContent?.match(/\d+/)?.pop()??"0",10),t=Math.ceil(e/50),n=parseInt(document.querySelector(".album-heading a")?.getAttribute("href")?.match(/\d+\//)?.toString()??"0",10),o="&query=%20query%20PictureListInsideAlbum(%24input%3A%20PictureListInput!)%20%7B%20picture%20%7B%20list(input%3A%20%24input)%20%7B%20info%20%7B%20...FacetCollectionInfo%20%7D%20items%20%7B%20__typename%20id%20title%20description%20created%20like_status%20number_of_comments%20number_of_favorites%20moderation_status%20width%20height%20resolution%20aspect_ratio%20url_to_original%20url_to_video%20is_animated%20position%20permissions%20url%20tags%20%7B%20category%20text%20url%20%7D%20thumbnails%20%7B%20width%20height%20size%20url%20%7D%20%7D%20%7D%20%7D%20%7D%20fragment%20FacetCollectionInfo%20on%20FacetCollectionInfo%20%7B%20page%20has_next_page%20has_previous_page%20total_items%20total_pages%20items_per_page%20url_complete%20%7D%20",a=Array(t).fill(0).map(async(c,l)=>{const u=`https://apicdn.luscious.net/graphql/nobatch/?operationName=PictureListInsideAlbum&variables={"input":{"filters":[{"name":"album_id","value":"${n}"}],"display":"position","items_per_page":50,"page":${l+1}}}${o}`;return GM.xmlHttpRequest({method:"GET",url:u}).then(h=>JSON.parse(h.responseText))}),s=(await Promise.all(a)).flatMap(c=>c.data.picture.list.items.map(l=>l.url_to_original));return{title:document.querySelector(".album-heading a")?.textContent?.trim(),series:document.querySelector(".album-heading a")?.getAttribute("href"),pages:e,prev:"#",next:"#",listImages:s}}},Pu=/^([\t\n])*(https?:\/\/)?.+\.(jpg|jpeg|png|gif|bmp|webp).*$/;function Ru(){return[...document.querySelectorAll(".wp-manga-chapter-img, .blocks-gallery-item img, .reading-content img, #chapter-images img, #chapterContent img")].map(e=>{const t=[...e.attributes].filter(n=>/.*(src|url).*/i.test(n.name)&&!/^.*(blank|lazy|loading).*$/.test(n.value));return t.length===0?"":t.find(n=>Pu.test(n.value))?.value??e?.getAttribute("src")??""})}var em={name:["Madara WordPress Plugin","MangaHaus","Isekai Scan","Comic Kiba","Zinmanga","mangatx","Toonily","Mngazuki","JaiminisBox","DisasterScans","ManhuaPlus","TopManhua","NovelMic","Reset-Scans","LeviatanScans","Dragon Tea","SetsuScans","ToonGod","Hades Scans"],url:/https?:\/\/.+\/(manga|series|manhua|comic|ch|novel|webtoon|tmo)\/.+\/.+/,homepage:["https://mangabooth.com/","https://manhuaus.com","https://isekaiscan.com/","https://comickiba.com/","https://zinmanga.com/","https://mangatx.com/","https://toonily.net/","https://mangazuki.me/","https://jaiminisbox.net","https://disasterscans.com/","https://manhuaplus.org/","https://www.topmanhua.com/","https://novelmic.com/","https://reset-scans.com/","https://leviatanscans.com/","https://dragontea.ink/","https://setsuscans.com/","https://toongod.org/home/","https://lectorhades.latamtoon.com"],language:[$e.ENGLISH],obs:"Any Site that uses Madara WordPress Plugin",category:Be.MANGA,waitFunc:()=>{const e=Ru();return e.length>0&&e.every(t=>t&&Pu.test(t))},run(){const e=Ru();return{title:document.querySelector("#chapter-heading")?.textContent?.trim(),series:(document.querySelector(".breadcrumb li:nth-child(3) a")??document.querySelector(".breadcrumb li:nth-child(2) a"))?.getAttribute("href"),pages:e.length,prev:document.querySelector(".prev_page")?.getAttribute("href"),next:document.querySelector(".next_page")?.getAttribute("href"),listImages:e}}},tm={...em,name:["Madara WordPress Plugin","AllPornComic","Manytoon","Manga District"],url:/https?:\/\/.+\/(porncomic|read-scan|title)\/.+\/.+/,homepage:["#","https://allporncomic.com/","https://manytoon.com/","https://mangadistrict.com/"],category:Be.HENTAI},rm={name:"MultPorn",url:/https?:\/\/(www\.)?multporn.net\/(comics|hentai_manga)\/.+/,homepage:"https://multporn.net/",language:[$e.ENGLISH],category:Be.HENTAI,async run(){const e=/"configUrl":"(.+?)",/.exec(document.head.textContent)?.at(1)?.replaceAll("\\","")??"",t=[...(await fetch(e).then(async n=>n.text()).then(n=>new DOMParser().parseFromString(n,"text/xml"))).querySelectorAll("image")];return{title:document.querySelector("#page-title")?.textContent?.trim(),pages:t.length,prev:"#",next:"#",listImages:t.map(n=>n.getAttribute("imageURL")??"")}}},nm={name:"MyHentaiGallery",url:/https?:\/\/(www\.)?myhentaigallery.com\/g\/.+\/\d+/,homepage:"https://www.myhentaigallery.com",language:[$e.ENGLISH],category:Be.HENTAI,getStartPage(){return gt(/\/g\/[^/]+\/(\d+)\/?$/.exec(window.location.pathname)?.[1])},getPageUrl(e){return Dt(/(\/g\/[^/]+\/)\d+(\/?)$/,`$1${e}$2`)},run(){const e=document.getElementById("js__pagination__next")?.parentElement?.previousElementSibling?.querySelector("a"),t=parseInt(e?.textContent??"",10);return{title:document.querySelector("title")?.textContent?.trim(),series:document.querySelector(".back-to-gallery a")?.getAttribute("href"),pages:t,prev:"#",next:"#",listPages:Array(t).fill(0).map((n,o)=>window.location.href.replace(/\/\d+$/,`/${o+1}`)),img:".gallery-slide img"}}},om={j:"jpg",p:"png",w:"webp",g:"gif"},im={name:"nHentai.net",url:/https?:\/\/(www\.)?nhentai\.net\/g\/.+/,homepage:"https://nhentai.net/",language:[$e.ENGLISH],category:Be.HENTAI,waitEle:"#image-container img",getStartPage(){return gt(/\/g\/\d+\/(\d+)\/?$/.exec(window.location.pathname)?.[1])},getPageUrl(e){return Dt(/(\/g\/\d+\/)\d+(\/?)$/,`$1${e}$2`)},async run(){const e=window.location.pathname.split("/")[2],t=document.querySelector(".go-back, .back_btn")?.getAttribute("href")??`/g/${e}/`,n=document.querySelector("title")?.textContent?.split("- Page")[0]?.trim()??"";try{const c=await fetch(`https://nhentai.net/api/gallery/${e}`).then(async l=>l.json());if(c?.media_id&&Array.isArray(c.images?.pages))return{title:c.title?.pretty??c.title?.english??n,series:t,pages:c.images.pages.length,prev:"#",next:"#",listImages:c.images.pages.map((l,u)=>`https://i.nhentai.net/galleries/${c.media_id}/${u+1}.${om[l.t]||"jpg"}`)}}catch{}try{const c=await fetch("https://nhentai.net/api/v2/config").then(async u=>u.json()),l=await fetch(`https://nhentai.net/api/v2/galleries/${e}`).then(async u=>u.json());if(Array.isArray(l?.pages)&&Array.isArray(c?.image_servers))return{title:n,series:t,pages:l.pages.length,prev:"#",next:"#",listImages:l.pages.map(u=>`${c.image_servers[Math.floor(Math.random()*c.image_servers.length)]}/${u.path}`)}}catch{}try{const c=await fetch(`https://nhentai.net/g/${e}/`).then(async h=>h.text()),l=new DOMParser().parseFromString(c,"text/html"),u=[...l.querySelectorAll("#thumbnail-container .thumb-container")];if(u.length>0){const h=u.map(f=>{const p=f.querySelector("img");return(p?.getAttribute("data-src")??p?.getAttribute("src")??"").replace(/\/\/t(\d*)\.nhentai\.net/,"//i$1.nhentai.net").replace(/t\.([a-zA-Z0-9]+)$/,".$1")}).filter(f=>f.length>0);return{title:l.querySelector("#info h1")?.textContent?.trim()??n,series:t,pages:h.length,prev:"#",next:"#",listImages:h}}}catch{}const o=document.querySelector("#image-container img")?.getAttribute("src")??"",a=o.match(/^(https?:\/\/.*\/galleries\/[^/]+\/)\d+\.([a-zA-Z0-9]+)$/),s=Number(document.querySelector(".num-pages")?.textContent?.trim()??0)||1;return{title:n,series:t,pages:s,prev:"#",next:"#",listImages:a?Array.from({length:s},(c,l)=>`${a[1]}${l+1}.${a[2]}`):[o]}}},am={name:"nHentai.to",url:/https?:\/\/(www\.)?nhentai\.to\/g\/\d+\/\d+/,homepage:"https://nhentai.to/",language:[$e.ENGLISH],category:Be.HENTAI,waitEle:"#image-container img",getStartPage(){return gt(/\/g\/\d+\/(\d+)\/?$/.exec(window.location.pathname)?.[1])},getPageUrl(e){return Dt(/(\/g\/\d+\/)\d+(\/?)$/,`$1${e}$2`)},async run(){const e=document.querySelector(".back_btn, .go-back")?.getAttribute("href")??window.location.pathname.replace(/\/\d+\/?$/,"/"),t=document.querySelector("#image-container img")?.getAttribute("src")??"",n=Number(document.querySelector(".num-pages")?.textContent?.trim()??0);try{const s=e.startsWith("http")?e:`${window.location.origin}${e}`,c=await fetch(s).then(async h=>h.text()),l=new DOMParser().parseFromString(c,"text/html"),u=[...l.querySelectorAll("#thumbnail-container .thumb-container")];if(u.length>0){const h=u.map(f=>{const p=f.querySelector("img");return(p?.getAttribute("data-src")??p?.getAttribute("src")??"").replace(/t\.([a-zA-Z0-9]+)$/,".$1")}).filter(f=>f.length>0);return{title:l.querySelector("#info h1")?.textContent?.trim()??document.querySelector("title")?.textContent?.split("> Page")[0]?.trim(),series:e,pages:h.length,prev:"#",next:"#",listImages:h}}}catch{}const o=t.match(/^(https?:\/\/.*\/galleries\/[^/]+\/)\d+\.([a-zA-Z0-9]+)$/),a=n||1;return{title:document.querySelector("title")?.textContent?.split("> Page")[0]?.trim(),series:e,pages:a,prev:"#",next:"#",listImages:o?Array.from({length:a},(s,c)=>`${o[1]}${c+1}.${o[2]}`):[t]}}},sm={name:"nHentai.xxx",url:/https?:\/\/(www\.)?nhentai\.xxx\/g\/\d+\/\d+/,homepage:"https://nhentai.xxx/",language:[$e.ENGLISH],category:Be.HENTAI,waitEle:"#pages, #fimg, .reader_wrap",getStartPage(){return gt(/\/g\/\d+\/(\d+)\/?$/.exec(window.location.pathname)?.[1])},getPageUrl(e){return Dt(/(\/g\/\d+\/)\d+(\/?)$/,`$1${e}$2`)},run(){const e=document.querySelector("#server_id")?.value??document.querySelector("#load_server")?.value??"",t=document.querySelector("#image_dir")?.value??document.querySelector("#load_dir")?.value??"",n=document.querySelector("#gallery_id")?.value??document.querySelector("#load_id")?.value??"",o=Number(document.querySelector("#pages")?.value??document.querySelector("#load_pages")?.value??document.querySelector(".pages_btn .tp")?.textContent?.trim()??0),a=document.querySelector("#fimg"),s=a?.getAttribute("data-src")??a?.getAttribute("src")??"",c=s.match(/\.([a-zA-Z0-9]+)(?:\?.*)?$/),l=c?c[1]:"webp",u=s?s.replace(/\/\d+\.[a-zA-Z0-9]+(?:\?.*)?$/,""):e&&t&&n?`https://i${e}.nhentaimg.com/${t}/${n}`:"";return{title:document.querySelector("title")?.textContent?.split("- Page")[0]?.trim()??a?.getAttribute("alt")?.replace(/\s*page\s*\d+\s*full.*$/i,"")?.trim(),series:document.querySelector(".back_btn, .go-back")?.getAttribute("href")??window.location.pathname.replace(/\/\d+\/?$/,"/"),pages:o,prev:"#",next:"#",listImages:Array.from({length:o},(h,f)=>`${u}/${f+1}.${l}`)}}},lm={name:"PornComicsHD",url:/https?:\/\/(www\.)?porncomicshd.com\/es.*/,homepage:"https://porncomicshd.com/es",language:[$e.SPANISH],category:Be.HENTAI,waitEle:"app-comic-reader img",async run(){const e=[...document.querySelectorAll("app-comic-reader img")];return{title:document.querySelector("h1")?.textContent?.trim(),pages:e.length,prev:"#",next:"#",lazy:!1,listImages:e.map(t=>t.getAttribute("src")??"")}}},cm={name:"Pururin",url:/https?:\/\/(www\.)?pururin.me\/(view|read)\/.+\/.+\/.+/,homepage:"https://pururin.me/",language:[$e.ENGLISH],category:Be.HENTAI,waitAttr:[".img-viewer img","src"],getStartPage(){return gt(/\/(?:view|read)\/[^/]+\/(\d+)\//i.exec(window.location.pathname)?.[1])},getPageUrl(e){return Dt(/(\/(?:view|read)\/[^/]+\/)\d+(\/)/i,`$1${String(e).padStart(2,"0")}$2`)},run(){const e=document.querySelector(".img-viewer img")?.getAttribute("src")??"",t=[...document.querySelectorAll(".img-select option")];return{title:document.querySelector(".title")?.textContent?.trim(),series:document.querySelector(".breadcrumb-item:nth-child(4) a")?.getAttribute("href"),pages:t.length,prev:"#",next:"#",listImages:t.map((n,o)=>e.replace(/\/\d+\./,`/${o+1}.`))}}},dm={name:"SchaleNetwork",url:/https?:\/\/(www\.)?(niyaniya|shupogaki|hoshino).(moe|one)/,homepage:"https://schale.network/",language:[$e.ENGLISH],category:Be.HENTAI,waitEle:"nav select option",getStartPage(){return gt(/\/read\/(\d+)\/?$/.exec(window.location.pathname)?.[1])},getPageUrl(e){return Dt(/(\/read)(?:\/\d+)?(\/?)$/,`$1/${e}$2`)},async run(){const e=history.state.memo.gallery,t=e.resolution,{base:n,entries:o}=history.state.memo.data,a=o.map(s=>`${n}/${s.path}?w=${t}`);return{title:e.title,series:`/g/${e.id}/${e.key}/`,pages:a.length,prev:"#",next:"#",fetchOptions:{method:"GET",redirect:"follow"},listImages:a}}},um={name:"Simply-Hentai",url:/https?:\/\/(www\.)?simply-hentai.com\/.+\/page\/.+/,homepage:"https://simply-hentai.com/",language:[$e.ENGLISH],category:Be.HENTAI,waitEle:"#__NEXT_DATA__",getStartPage(){return gt(/\/page\/(\d+)\/?$/.exec(window.location.pathname)?.[1])},getPageUrl(e){return Dt(/(\/page\/)\d+(\/?)$/,`$1${e}$2`)},async run(){const e=JSON.parse(document.querySelector("#__NEXT_DATA__")?.innerHTML??"").props.pageProps.data.pages.map(t=>t.sizes.full);return{title:document.querySelector(".content-headline a")?.textContent?.trim(),series:document.querySelector(".content-headline a")?.getAttribute("href"),pages:e.length,prev:"#",next:"#",listImages:e}}},hm={name:"TuMangaOnline",url:/https?:\/\/(www\.)?zonatmo\.(com|org|app)\/(viewer|news|view_uploads|reader|library)\/.+/,homepage:"https://zonatmo.org/",language:[$e.SPANISH],category:Be.MANGA,run(){const e=[...document.querySelectorAll(".img-container img, .viewer-container img, .content-image, .viewer-image, .img-fluid, .reader-img-wrap img, .viewer-img, #viewer-container img, .viewer-page")],t=[...document.querySelectorAll("div.container:nth-child(4) select#viewer-pages-select option, #viewer-pages-select option, select#chapter-pages option, select#pages option")],n=e.length>1?e.length:t.length;return{title:document.querySelector("title")?.textContent?.trim(),series:(document.querySelector('a[title="Volver"]')??document.querySelector(".breadcrumb-item:nth-child(2) a")??document.querySelector(".book-name a")??document.querySelector(".breadcrumb-item a"))?.getAttribute("href"),pages:n||1,prev:(document.querySelector(".chapter-prev a")??document.querySelector(".prev_page")??document.querySelector("a.prev-chapter")??document.querySelector(".chapter-prev-btn"))?.getAttribute("href"),next:(document.querySelector(".chapter-next a")??document.querySelector(".next_page")??document.querySelector("a.next-chapter")??document.querySelector(".chapter-next-btn"))?.getAttribute("href"),...e.length<=1&&t.length>1?{listPages:Array(t.length).fill(0).map((o,a)=>`${window.location.href.replace(/\/\d+$/,"")}/${a+1}`)}:{listImages:e.map(o=>o.getAttribute("data-src")??o.getAttribute("data-original")??o.getAttribute("src")??"")},img:"#viewer-container img, .viewer-page, .img-container img, .content-image, .viewer-image, .reader-img-wrap img, .viewer-img",before(){if(window.location.pathname.includes("paginated")&&(window.location.pathname=window.location.pathname.replace(/paginated.*/,"cascade")),window.location.pathname.includes("view_uploads")){const o=document.querySelector("a.btn.btn-primary, .btn-primary a, a.btn-block");o&&o.click()}}}}},fm={...hm,name:"TMOHentai",url:/https?:\/\/(www\.)?tmohentai\.(com|app)\/(reader|library|view_uploads)\/.+/,homepage:"https://tmohentai.app/",language:[$e.SPANISH],category:Be.HENTAI},pm={name:"Tsumino",url:/https?:\/\/(www\.)?tsumino.com\/Read\/Index\/\d+(\?page=.+)?/,homepage:"https://tsumino.com/",language:[$e.ENGLISH],category:Be.HENTAI,getStartPage(){return gt(new URLSearchParams(window.location.search).get("page"))},getPageUrl(e){return Eu("page",e)},async run(){const e=document.querySelector("#image-container")?.getAttribute("data-opt"),t=document.querySelector("#image-container")?.getAttribute("data-cdn")??"",n=`https://www.tsumino.com/Read/Load?q=${e}`,o=await fetch(n).then(async a=>a.json());return{title:document.querySelector("title")?.textContent?.replace(/.+Read/,"").trim(),series:o.reader_start_url,pages:o.reader_page_total,prev:"#",next:"#",listImages:Array(o.reader_page_total).fill(0).map((a,s)=>t.replace("[PAGE]",`${s+1}`))}}},gm={name:["vermangasporno","vercomicsporno"],url:/https?:\/\/(www\.)?(vermangasporno|vercomicsporno).com\/.+/,homepage:["https://vermangasporno.com/","https://vercomicsporno.com/"],language:[$e.SPANISH],category:Be.HENTAI,waitEle:".pp-comic-content img",run(){const e=[...document.querySelectorAll(".pp-comic-content img")];return{title:document.querySelector("h1.titl, title")?.textContent?.trim(),pages:e.length,prev:"#",next:"#",listImages:e.map(t=>t.getAttribute("data-lazy-src")??t.getAttribute("data-src")??t.getAttribute("src")??"")}}},mm={name:"wnacg",url:/https?:\/\/(www\.)?wnacg.com\/photos-view-id-.+/,homepage:"https://wnacg.com/",language:[$e.ENGLISH,$e.RAW,$e.CHINESE],category:Be.HENTAI,getStartPage(){const e=document.querySelector(".pageselect");return e&&e.selectedIndex>=0?e.selectedIndex+1:void 0},run(){const e=[...document.querySelectorAll(".pageselect option")],t=e.map(n=>window.location.pathname.replace(/\d+/,n.value));return{title:document.querySelector(".bread a:last-of-type")?.textContent?.trim(),pages:e.length,prev:"#",next:"#",listPages:t,img:"#picarea",getPageUrl:n=>t[n-1]}}},vm={name:"XlecxOne",url:/https?:\/\/(www\.)?xlecx.one\/.+/,homepage:"https://xlecx.one/",language:[$e.ENGLISH],category:Be.HENTAI,run(){const e=[...new Set([...document.querySelectorAll("article .page__text img , article #content-2 img")].map(t=>t.getAttribute("data-src")??t.getAttribute("data-srce")??t.closest("a")?.getAttribute("href")??t.getAttribute("src")??""))];return{title:document.querySelector("title")?.textContent?.trim(),pages:e.length,prev:"#",next:"#",listImages:e}}},bm={name:"xyzcomics",url:/https?:\/\/(www\.)?xyzcomics.com\/.+/,homepage:"https://xyzcomics.com/",language:[$e.ENGLISH],category:Be.HENTAI,run(){const e=[...document.querySelectorAll(".jig-link")];return{title:document.querySelector(".entry-title")?.textContent?.trim(),pages:e.length,prev:"#",next:"#",listImages:e.map(t=>t.getAttribute("href")??"")}}},wm={name:"Yabai",url:/https?:\/\/(www\.)?yabai.si\/g\/.+\/read/,homepage:"https://yabai.si/",language:[$e.ENGLISH],category:Be.HENTAI,async run(){const e=document.querySelectorAll("nav select option").length,t={title:document.querySelector("title")?.textContent?.trim(),series:"../",pages:e,prev:"#",next:"#",listImages:[""],async before(){t.listImages=await Lu(()=>{const n=document.querySelector("select option");n&&(n.selected=!0),document.querySelector("select")?.dispatchEvent(new Event("change"))},e,'button[title="Next"]',"h1 + div","img.mx-auto","src")}};return t}},_m=[Pg,Rg,$g,Dg,Tg,zg,Ng,Bg,Hg,Fg,Gg,Ug,Wg,Vg,Zg,qg,jg,Kg,Yg,Xg,Jg,Qg,rm,nm,im,am,sm,Lg,lm,cm,dm,um,fm,gg,pm,gm,mm,vm,bm,wm,tm];async function ki(e,t,n,o){if(e!==void 0){xe(n);const a=await t(e);xe(o,a)}}async function ym(e){await ki(e.waitAttr,t=>Cu(t?.[0],t?.[1]),`Waiting for Attribute ${e.waitAttr?.[1]} of ${e.waitAttr?.[0]}`,`Found Attribute ${e.waitAttr?.[1]} of ${e.waitAttr?.[0]} =`),await ki(e.waitEle,Mg,`Waiting for Element ${e.waitEle}`,"Found Element"),await ki(e.waitVar,Tu,`Waiting for Variable ${e.waitVar}`,"Found Variable"),await ki(e.waitFunc,Ag,`Waiting to pass Function check ${e.waitFunc}`,"Found Function check"),await ki(e.waitTime,t=>new Promise(n=>setTimeout(n,t)),`Waiting for ${e.waitTime} milliseconds`,"Continuing after timer")}var tr=[],Ei=0,no=null,vl=4,Ea=globalThis.nanostoresGlobal||={epoch:0},km=()=>{let e,t;for(;Ei<tr.length;){t=Ei,Ei+=vl;let n=no?.get(tr[t]);if(n){if(!n.has(tr[t+1]))continue;n.clear()}try{tr[t](tr[t+1].value,tr[t+2],tr[t+3])}catch(o){e=o}}if(tr.length=Ei=0,e)throw e},oo=e=>{let t=[],n={eq:Object.is,get(){return n.lc||n.listen(()=>{})(),n.value},init:e,lc:0,listen(o){return n.lc=t.push(o),()=>{no?.get(o)?.delete(n);for(let s=Ei;s<tr.length;)tr[s]===o&&tr[s+1]===n?tr.splice(s,vl):s+=vl;let a=t.indexOf(o);~a&&(t.splice(a,1),--n.lc||n.off())}},notify(o,a){Ea.epoch++;let s=!tr.length&&!no;for(let c of t){if(no){let l=no.get(c);if(l||no.set(c,l=new Set),l.has(n))continue;l.add(n)}tr.push(c,n,o,no?void 0:a)}s&&km()},off(){},set(o){let a=n.value;n.eq(a,o)||(n.value=o,n.notify(a))},subscribe(o){let a=n.listen(o);return o(n.value),a},value:e};return n},Em=5,xa=6,Sa=10,xm=(e,t,n,o)=>(e.events=e.events||{},e.events[n+Sa]||(e.events[n+Sa]=o(a=>{e.events[n].reduceRight((s,c)=>(c(s),s),{shared:{},...a})})),e.events[n]=e.events[n]||[],e.events[n].push(t),()=>{let a=e.events[n],s=a.indexOf(t);~s&&(a.splice(s,1),a.length||(e.events[n+Sa](),delete e.events[n+Sa]))}),Sm=1e3,Mm=(e,t)=>xm(e,o=>{let a=t(o);a&&e.events[xa].push(a)},Em,o=>{let a=e.listen;e.listen=(...c)=>(!e.lc&&!e.active&&(e.active=!0,o()),a(...c));let s=e.off;return e.events[xa]=[],e.off=()=>{s(),setTimeout(()=>{if(e.active&&!e.lc){e.active=!1;for(let c of e.events[xa])c();e.events[xa]=[]}},Sm)},()=>{e.listen=a,e.off=s}}),Am=(e,t,n)=>{Array.isArray(e)||(e=[e]);let o,a,s=()=>{if(a===Ea.epoch)return;a=Ea.epoch;let f=e.map(p=>p.get());if(!o?.every((p,_)=>e[_].eq(p,f[_]))){o=f;let p=t(...f);p&&p.then&&p.t?p.then(_=>{o===f&&c.set(_)}):(c.set(p),a=Ea.epoch)}},c=oo(),l=c.get;c.get=()=>(s(),l());let u,h=n?()=>{clearTimeout(u),u=setTimeout(s)}:s;return Mm(c,()=>{let f=e.map(p=>p.listen(h));return s(),()=>{for(let p of f)p()}}),c},Im=(e,t)=>Am(e,t),$u=(e={})=>{let t=oo(e);return t.eqKey=Object.is,t.setKey=function(n,o){let a=t.value;typeof o>"u"&&n in t.value?(t.value={...t.value},delete t.value[n],t.notify(a,n)):t.eqKey(t.value[n],o,n)||(t.value={...t.value,[n]:o},t.notify(a,n))},t},bl=globalThis,Du=e=>e,Ma=bl.trustedTypes,zu=Ma?Ma.createPolicy("lit-html",{createHTML:e=>e}):void 0,wl="$lit$",dn=`lit$${Math.random().toFixed(9).slice(2)}$`,_l="?"+dn,Om=`<${_l}>`,io=document,xi=()=>io.createComment(""),Si=e=>e===null||typeof e!="object"&&typeof e!="function",yl=Array.isArray,Bu=e=>yl(e)||typeof e?.[Symbol.iterator]=="function",kl=`[ 	
\f\r]`,Mi=/<(?:(!--|\/[^a-zA-Z])|(\/?[a-zA-Z][^>\s]*)|(\/?$))/g,Nu=/-->/g,Hu=/>/g,ao=RegExp(`>|${kl}(?:([^\\s"'>=/]+)(${kl}*=${kl}*(?:[^ 	
\f\r"'\`<>=]|("|')|))|$)`,"g"),Fu=/'/g,Gu=/"/g,Uu=/^(?:script|style|textarea|title)$/i,El=e=>(t,...n)=>({_$litType$:e,strings:t,values:n}),Q=El(1),$A=El(2),DA=El(3),Wt=Symbol.for("lit-noChange"),Se=Symbol.for("lit-nothing"),Wu=new WeakMap,so=io.createTreeWalker(io,129);function Vu(e,t){if(!yl(e)||!e.hasOwnProperty("raw"))throw Error("invalid template strings array");return zu!==void 0?zu.createHTML(t):t}var Zu=(e,t)=>{const n=e.length-1,o=[];let a,s=t===2?"<svg>":t===3?"<math>":"",c=Mi;for(let l=0;l<n;l++){const u=e[l];let h,f,p=-1,_=0;for(;_<u.length&&(c.lastIndex=_,f=c.exec(u),f!==null);)_=c.lastIndex,c===Mi?f[1]==="!--"?c=Nu:f[1]!==void 0?c=Hu:f[2]!==void 0?(Uu.test(f[2])&&(a=RegExp("</"+f[2],"g")),c=ao):f[3]!==void 0&&(c=ao):c===ao?f[0]===">"?(c=a??Mi,p=-1):f[1]===void 0?p=-2:(p=c.lastIndex-f[2].length,h=f[1],c=f[3]===void 0?ao:f[3]==='"'?Gu:Fu):c===Gu||c===Fu?c=ao:c===Nu||c===Hu?c=Mi:(c=ao,a=void 0);const m=c===ao&&e[l+1].startsWith("/>")?" ":"";s+=c===Mi?u+Om:p>=0?(o.push(h),u.slice(0,p)+wl+u.slice(p)+dn+m):u+dn+(p===-2?l:m)}return[Vu(e,s+(e[n]||"<?>")+(t===2?"</svg>":t===3?"</math>":"")),o]},xl=class rg{constructor({strings:t,_$litType$:n},o){let a;this.parts=[];let s=0,c=0;const l=t.length-1,u=this.parts,[h,f]=Zu(t,n);if(this.el=rg.createElement(h,o),so.currentNode=this.el.content,n===2||n===3){const p=this.el.content.firstChild;p.replaceWith(...p.childNodes)}for(;(a=so.nextNode())!==null&&u.length<l;){if(a.nodeType===1){if(a.hasAttributes())for(const p of a.getAttributeNames())if(p.endsWith(wl)){const _=f[c++],m=a.getAttribute(p).split(dn),w=/([.?@])?(.*)/.exec(_);u.push({type:1,index:s,name:w[2],strings:m,ctor:w[1]==="."?ju:w[1]==="?"?Ku:w[1]==="@"?Yu:Ai}),a.removeAttribute(p)}else p.startsWith(dn)&&(u.push({type:6,index:s}),a.removeAttribute(p));if(Uu.test(a.tagName)){const p=a.textContent.split(dn),_=p.length-1;if(_>0){a.textContent=Ma?Ma.emptyScript:"";for(let m=0;m<_;m++)a.append(p[m],xi()),so.nextNode(),u.push({type:2,index:++s});a.append(p[_],xi())}}}else if(a.nodeType===8)if(a.data===_l)u.push({type:2,index:s});else{let p=-1;for(;(p=a.data.indexOf(dn,p+1))!==-1;)u.push({type:7,index:s}),p+=dn.length-1}s++}}static createElement(t,n){const o=io.createElement("template");return o.innerHTML=t,o}};function lo(e,t,n=e,o){if(t===Wt)return t;let a=o!==void 0?n._$Co?.[o]:n._$Cl;const s=Si(t)?void 0:t._$litDirective$;return a?.constructor!==s&&(a?._$AO?.(!1),s===void 0?a=void 0:(a=new s(e),a._$AT(e,n,o)),o!==void 0?(n._$Co??=[])[o]=a:n._$Cl=a),a!==void 0&&(t=lo(e,a._$AS(e,t.values),a,o)),t}var qu=class{constructor(e,t){this._$AV=[],this._$AN=void 0,this._$AD=e,this._$AM=t}get parentNode(){return this._$AM.parentNode}get _$AU(){return this._$AM._$AU}u(e){const{el:{content:t},parts:n}=this._$AD,o=(e?.creationScope??io).importNode(t,!0);so.currentNode=o;let a=so.nextNode(),s=0,c=0,l=n[0];for(;l!==void 0;){if(s===l.index){let u;l.type===2?u=new Aa(a,a.nextSibling,this,e):l.type===1?u=new l.ctor(a,l.name,l.strings,this,e):l.type===6&&(u=new Xu(a,this,e)),this._$AV.push(u),l=n[++c]}s!==l?.index&&(a=so.nextNode(),s++)}return so.currentNode=io,o}p(e){let t=0;for(const n of this._$AV)n!==void 0&&(n.strings!==void 0?(n._$AI(e,n,t),t+=n.strings.length-2):n._$AI(e[t])),t++}},Aa=class ng{get _$AU(){return this._$AM?._$AU??this._$Cv}constructor(t,n,o,a){this.type=2,this._$AH=Se,this._$AN=void 0,this._$AA=t,this._$AB=n,this._$AM=o,this.options=a,this._$Cv=a?.isConnected??!0}get parentNode(){let t=this._$AA.parentNode;const n=this._$AM;return n!==void 0&&t?.nodeType===11&&(t=n.parentNode),t}get startNode(){return this._$AA}get endNode(){return this._$AB}_$AI(t,n=this){t=lo(this,t,n),Si(t)?t===Se||t==null||t===""?(this._$AH!==Se&&this._$AR(),this._$AH=Se):t!==this._$AH&&t!==Wt&&this._(t):t._$litType$!==void 0?this.$(t):t.nodeType!==void 0?this.T(t):Bu(t)?this.k(t):this._(t)}O(t){return this._$AA.parentNode.insertBefore(t,this._$AB)}T(t){this._$AH!==t&&(this._$AR(),this._$AH=this.O(t))}_(t){this._$AH!==Se&&Si(this._$AH)?this._$AA.nextSibling.data=t:this.T(io.createTextNode(t)),this._$AH=t}$(t){const{values:n,_$litType$:o}=t,a=typeof o=="number"?this._$AC(t):(o.el===void 0&&(o.el=xl.createElement(Vu(o.h,o.h[0]),this.options)),o);if(this._$AH?._$AD===a)this._$AH.p(n);else{const s=new qu(a,this),c=s.u(this.options);s.p(n),this.T(c),this._$AH=s}}_$AC(t){let n=Wu.get(t.strings);return n===void 0&&Wu.set(t.strings,n=new xl(t)),n}k(t){yl(this._$AH)||(this._$AH=[],this._$AR());const n=this._$AH;let o,a=0;for(const s of t)a===n.length?n.push(o=new ng(this.O(xi()),this.O(xi()),this,this.options)):o=n[a],o._$AI(s),a++;a<n.length&&(this._$AR(o&&o._$AB.nextSibling,a),n.length=a)}_$AR(t=this._$AA.nextSibling,n){for(this._$AP?.(!1,!0,n);t!==this._$AB;){const o=Du(t).nextSibling;Du(t).remove(),t=o}}setConnected(t){this._$AM===void 0&&(this._$Cv=t,this._$AP?.(t))}},Ai=class{get tagName(){return this.element.tagName}get _$AU(){return this._$AM._$AU}constructor(e,t,n,o,a){this.type=1,this._$AH=Se,this._$AN=void 0,this.element=e,this.name=t,this._$AM=o,this.options=a,n.length>2||n[0]!==""||n[1]!==""?(this._$AH=Array(n.length-1).fill(new String),this.strings=n):this._$AH=Se}_$AI(e,t=this,n,o){const a=this.strings;let s=!1;if(a===void 0)e=lo(this,e,t,0),s=!Si(e)||e!==this._$AH&&e!==Wt,s&&(this._$AH=e);else{const c=e;let l,u;for(e=a[0],l=0;l<a.length-1;l++)u=lo(this,c[n+l],t,l),u===Wt&&(u=this._$AH[l]),s||=!Si(u)||u!==this._$AH[l],u===Se?e=Se:e!==Se&&(e+=(u??"")+a[l+1]),this._$AH[l]=u}s&&!o&&this.j(e)}j(e){e===Se?this.element.removeAttribute(this.name):this.element.setAttribute(this.name,e??"")}},ju=class extends Ai{constructor(){super(...arguments),this.type=3}j(e){this.element[this.name]=e===Se?void 0:e}},Ku=class extends Ai{constructor(){super(...arguments),this.type=4}j(e){this.element.toggleAttribute(this.name,!!e&&e!==Se)}},Yu=class extends Ai{constructor(e,t,n,o,a){super(e,t,n,o,a),this.type=5}_$AI(e,t=this){if((e=lo(this,e,t,0)??Se)===Wt)return;const n=this._$AH,o=e===Se&&n!==Se||e.capture!==n.capture||e.once!==n.once||e.passive!==n.passive,a=e!==Se&&(n===Se||o);o&&this.element.removeEventListener(this.name,this,n),a&&this.element.addEventListener(this.name,this,e),this._$AH=e}handleEvent(e){typeof this._$AH=="function"?this._$AH.call(this.options?.host??this.element,e):this._$AH.handleEvent(e)}},Xu=class{constructor(e,t,n){this.element=e,this.type=6,this._$AN=void 0,this._$AM=t,this.options=n}get _$AU(){return this._$AM._$AU}_$AI(e){lo(this,e)}},Cm={M:wl,P:dn,A:_l,C:1,L:Zu,R:qu,D:Bu,V:lo,I:Aa,H:Ai,N:Ku,U:Yu,B:ju,F:Xu},Tm=bl.litHtmlPolyfillSupport;Tm?.(xl,Aa),(bl.litHtmlVersions??=[]).push("3.3.3");var Lm=(e,t,n)=>{const o=n?.renderBefore??t;let a=o._$litPart$;if(a===void 0){const s=n?.renderBefore??null;o._$litPart$=a=new Aa(t.insertBefore(xi(),s),s,void 0,n??{})}return a._$AI(e),a},{I:Pm}=Cm,Ju=e=>e,zA=e=>e===null||typeof e!="object"&&typeof e!="function",BA={HTML:1,SVG:2,MATHML:3},NA=(e,t)=>t===void 0?e?._$litType$!==void 0:e?._$litType$===t,HA=e=>e?._$litType$?.h!=null,FA=e=>e?._$litDirective$!==void 0,GA=e=>e?._$litDirective$,Qu=e=>e.strings===void 0,e0=()=>document.createComment(""),Ii=(e,t,n)=>{const o=e._$AA.parentNode,a=t===void 0?e._$AB:t._$AA;if(n===void 0){const s=o.insertBefore(e0(),a),c=o.insertBefore(e0(),a);n=new Pm(s,c,e,e.options)}else{const s=n._$AB.nextSibling,c=n._$AM,l=c!==e;if(l){let u;n._$AQ?.(e),n._$AM=e,n._$AP!==void 0&&(u=e._$AU)!==c._$AU&&n._$AP(u)}if(s!==a||l){let u=n._$AA;for(;u!==s;){const h=Ju(u).nextSibling;Ju(o).insertBefore(u,a),u=h}}}return n},co=(e,t,n=e)=>(e._$AI(t,n),e),Rm={},t0=(e,t=Rm)=>e._$AH=t,$m=e=>e._$AH,Sl=e=>{e._$AR(),e._$AA.remove()},UA=e=>{e._$AR()},Fr={ATTRIBUTE:1,CHILD:2,PROPERTY:3,BOOLEAN_ATTRIBUTE:4,EVENT:5,ELEMENT:6},Ln=e=>(...t)=>({_$litDirective$:e,values:t}),uo=class{constructor(e){}get _$AU(){return this._$AM._$AU}_$AT(e,t,n){this._$Ct=e,this._$AM=t,this._$Ci=n}_$AS(e,t){return this.update(e,t)}update(e,t){return this.render(...t)}},Oi=(e,t)=>{const n=e._$AN;if(n===void 0)return!1;for(const o of n)o._$AO?.(t,!1),Oi(o,t);return!0},Ia=e=>{let t,n;do{if((t=e._$AM)===void 0)break;n=t._$AN,n.delete(e),e=t}while(n?.size===0)},r0=e=>{for(let t;t=e._$AM;e=t){let n=t._$AN;if(n===void 0)t._$AN=n=new Set;else if(n.has(e))break;n.add(e),Bm(t)}};function Dm(e){this._$AN!==void 0?(Ia(this),this._$AM=e,r0(this)):this._$AM=e}function zm(e,t=!1,n=0){const o=this._$AH,a=this._$AN;if(a!==void 0&&a.size!==0)if(t)if(Array.isArray(o))for(let s=n;s<o.length;s++)Oi(o[s],!1),Ia(o[s]);else o!=null&&(Oi(o,!1),Ia(o));else Oi(this,e)}var Bm=e=>{e.type==Fr.CHILD&&(e._$AP??=zm,e._$AQ??=Dm)},Nm=class extends uo{constructor(){super(...arguments),this._$AN=void 0}_$AT(e,t,n){super._$AT(e,t,n),r0(this),this.isConnected=e._$AU}_$AO(e,t=!0){e!==this.isConnected&&(this.isConnected=e,e?this.reconnected?.():this.disconnected?.()),t&&(Oi(this,e),Ia(this))}setValue(e){if(Qu(this._$Ct))this._$Ct._$AI(e,this);else{const t=[...this._$Ct._$AH];t[this._$Ci]=e,this._$Ct._$AI(t,this,0)}}disconnected(){}reconnected(){}},Ml=()=>new Hm,Hm=class{},Al=new WeakMap,Il=Ln(class extends Nm{render(e){return Se}update(e,[t]){const n=t!==this.G;return n&&this.rt(void 0),(n||this.lt!==this.ct)&&(this.G=t,this.ht=e.options?.host,this.rt(this.ct=e.element)),Se}rt(e){if(this.G!==void 0)if(this.isConnected||(e=void 0),typeof this.G=="function"){const t=this.ht??globalThis;let n=Al.get(t);n===void 0&&(n=new WeakMap,Al.set(t,n)),n.get(this.G)!==void 0&&this.G.call(this.ht,void 0),n.set(this.G,e),e!==void 0&&this.G.call(this.ht,e)}else this.G.value=e}get lt(){return typeof this.G=="function"?Al.get(this.ht??globalThis)?.get(this.G):this.G?.value}disconnected(){this.lt===this.ct&&this.rt(void 0)}reconnected(){this.rt(this.ct)}}),Fm={ID:"de_DE",NAME:"Deutsch",STARTING:"Starte Manga OnlineViewer",RESUME:"Fortsetzen ab Seite ",WAITING:"Bitte warten, 3 Sekunden...",CHOOSE_BEGINNING:"Wähle die Startseite:",BUTTON_START:"Manga OnlineViewer starten",SETTINGS:"Einstellungen",LANGUAGE:"Sprache",COLOR_SCHEME:"Farbschema",THEME:"Design",THEME_COLOR:"Farbe",THEME_HUE:"Farbton",THEME_SHADE:"Schattierung",DEFAULT_LOAD_MODE:"Standard-Lademodus",DEVICE_MODE:"Gerätemodus",DEVICE_MODE_AUTO:"Automatisch",DEVICE_MODE_DESKTOP:"Desktop",DEVICE_MODE_TABLET:"Tablet",DEVICE_MODE_MOBILE:"Mobil",LOAD_MODE_NORMAL:"Normal (3 Sek. warten)",LOAD_MODE_ALWAYS:"Immer (sofort)",LOAD_MODE_NEVER:"Nie (manuell)",LOAD_SPEED:"Ladegeschwindigkeit",DEFAULT_ZOOM:"Standard-Zoom (zwischen 5 und 200)",DEFAULT_ZOOM_MODE:"Standard-Zoommodus",MINIMUM_ZOOM:"Minimaler Zoom relativ zur Bildschirmbreite (zwischen 30 und 100)",ZOOM_STEP:"Zoom-Schrittgröße (zwischen 5 und 50)",DEFAULT_VIEW_MODE:"Standard-Ansichtsmodus",VIEW_MODE_VERTICAL:"Vertikal",VIEW_MODE_LEFT:"Horizontal - Links nach Rechts",VIEW_MODE_RIGHT:"Horizontal - Rechts nach Links",VIEW_MODE_WEBCOMIC:"WebComic",VIEW_MODE_BOOK:"Buch - Links nach Rechts",VIEW_MODE_MANGA:"Manga - Rechts nach Links",VIEW_MODE_GALLERY:"Galerie",FIT_WIDTH_OVERSIZED:"Breite anpassen bei Übergröße",SHOW_THUMBNAILS:"Miniaturansichten anzeigen",HIDE_CONTROLS:"Seitensteuerung immer ausblenden",HEADER_TYPE:"Kopfbereichstyp ändern",HEADER_HOVER:"Hover",HEADER_SCROLL:"Scrollen",HEADER_CLICK:"Klicken",HEADER_FIXED:"Fixiert",HEADER_SIMPLE:"Einfach",BUTTON_DOWNLOAD:"Herunterladen",DOWNLOAD_ZIP:"Zip-Datei herunterladen",DOWNLOAD_IMAGES:"Bilder automatisch als Zip herunterladen",DOWNLOAD_PROGRESS:"Herunterladen: ##num## von ##total##",GENERATING_ZIP:"Zip-Datei wird erstellt...",DOWNLOAD_INCOMPLETE:"Download unvollständig",DOWNLOAD_INCOMPLETE_MESSAGE:"Einige Seiten konnten nicht heruntergeladen werden und wurden übersprungen. Eine Liste der fehlgeschlagenen Seiten wurde der ZIP-Datei hinzugefügt.",BUTTON_NEXT:"Weiter",NEXT_CHAPTER:"Nächstes Kapitel",BUTTON_PREVIOUS:"Zurück",PREVIOUS_CHAPTER:"Vorheriges Kapitel",BOOKMARKS:"Lesezeichen",BOOKMARK:"Lesezeichen",BOOKMARK_REMOVED:"Lesezeichen entfernt",BOOKMARK_SAVED:"Lesezeichen gespeichert",BOOKMARK_MESSAGE:"Beim nächsten Öffnen dieses Kapitels wird ab fortgesetzt: Seite ##num## (Nur EINMAL pro Lesezeichen)",KEYBINDINGS:"Tastenkürzel",EDIT_KEYBINDS:"Tastenkürzel bearbeiten",SAVE_KEYBINDS:"Tastenkürzel speichern",BUTTON_EDIT:"Bearbeiten",BUTTON_SAVE:"Speichern",KEYBIND_RULES:`
    <h3>Unterstützte Tasten</h3>
    Erlaubte Modifikatoren: shift, option, alt, ctrl, control, command. <br/>
    Spezielle Tasten: backspace, tab, clear, enter, return, esc, escape, space, up, down, left, right, home, end, pageup, pagedown, del, delete, f1 - f19, num_0 - num_9, num_multiply, num_add, num_enter, num_subtract, num_decimal, num_divide. <br/>
    Beispiele: <kbd>a</kbd>, <kbd>ctrl+a</kbd>, <kbd>shift+a</kbd>, <kbd>num_2</kbd>, <kbd>2</kbd>
  `,ATTENTION:"Achtung",WARNING:"Warnung",BUTTON_RESET_SETTINGS:"Einstellungen zurücksetzen(Reset Settings)",SETTINGS_RESET:"Die Einstellungen wurden zurückgesetzt, bitte Seite neu laden",LANGUAGE_CHANGED:"Die Sprache wurde geändert, bitte Seite neu laden",AUTO_DOWNLOAD:"Beim nächsten Laden eines Kapitels wirst du automatisch gefragt, ob du speichern möchtest",LAZY_LOAD:"Lazy Load ist mit Zip-Download nicht kompatibel, mit dieser Einstellung kannst du nicht herunterladen.<br/> Empfehlung: <span style='color:red;font-weight:bold'>Miniaturansichten deaktivieren</span> um Bandbreite/Speicher zu sparen.",LAZY_LOAD_IMAGES_ENABLE:"Lazy Load Bilder aktivieren",LAZY_LOAD_IMAGES:"Lazy Start ab Seite (zwischen 5 und 100)",RETURN_CHAPTER_LIST:"Zur Kapitelübersicht zurückkehren",PAGES_LOADED:"Seiten geladen",GO_TO_PAGE:"Gehe zu Seite",ENLARGE:"Vergrößern",RESTORE:"Wiederherstellen",REDUCE:"Wiederherstellen",FIT_WIDTH:"Breite anpassen",FIT_HEIGHT:"Höhe anpassen",PERCENT:"Prozent",TOGGLE_CONTROLS:"Seitensteuerung umschalten",ZOOM_IN:"Hineinzoomen",ZOOM_OUT:"Herauszoomen",ZOOM_RESET:"Zoom zurücksetzen",ZOOM_WIDTH:"Auf Breite zoomen",ZOOM_HEIGHT:"Auf Höhe zoomen",HIDE:"Ausblenden",RELOAD:"Neu laden",SLOWLY:"Langsam",NORMAL:"Normal",FAST:"Schnell",EXTREME:"Extrem",ALL_PAGES:"Alle Seiten",SPEED_WARNING:"Ladegeschwindigkeit zu hoch",SPEED_WARNING_MESSAGE:"Diese Geschwindigkeit wird nicht empfohlen.<br/> Sie kann einige Server überlasten oder deine IP als DDoS-Angreifer markieren.<br/> Bitte mit Vorsicht verwenden!",SCROLL_UP:"Nach oben scrollen",SCROLL_DOWN:"Nach unten scrollen",CLOSE:"Schließen",CANCEL:"Abbrechen",LIST_EMPTY:"Liste leer",SCROLL_START:"Auto-Scroll umschalten",INCREASE_SPEED:"Scrollgeschwindigkeit erhöhen",DECREASE_SPEED:"Scrollgeschwindigkeit verringern",AUTO_SCROLL_HEIGHT:"Auto-Scroll-Geschwindigkeit in Pixel",VERTICAL_SEPARATOR:"Vertikale Trenner anzeigen",END:"Ende",SCOPE:"Bereich",GLOBAL:"Global",GENERAL:"Allgemein",LOADING:"Lädt",ZOOM:"Zoom",OTHERS:"Sonstiges",READER_NAVIGATION:"Lesenavigation",THUMBNAILS:"Miniaturansichten",THUMBNAILS_OFF:"Aus",PAGE_SLIDER:"Seitenregler",SCREEN_EDGE_ARROWS:"Pfeile am Bildschirmrand",PREVIOUS_PAGE:"Vorherige Seite",NEXT_PAGE:"Nächste Seite",NAVBAR_TYPE:"Navigationsleistentyp ändern",NAVBAR_BOTTOM:"Unten",NAVBAR_LEFT:"Links",NAVBAR_RIGHT:"Rechts",NAVBAR_DISABLED:"Deaktiviert",PAGINATION_TYPE:"Paginierungstyp",PAGINATION_DISABLED:"Deaktiviert",PAGINATION_SLIDER:"Schieberegler",PAGINATION_ARROWS:"Seitenpfeile",PAGINATION_BOTH:"Beides",FILE_MENU:"Hauptmenü",VIEW_MENU:"Menü „Ansicht“",ZOOM_MENU:"Zoom-Menü",DOUBLE_PAGE:"Doppelseite umschalten",CHOOSE_FILE:"Datei auswählen",NO_FILES_SELECTED:"Keine Dateien ausgewählt"},Gm={ID:"en_US",NAME:"English (US)",STARTING:"Starting Manga OnlineViewer",RESUME:"Resuming reading from Page ",WAITING:"Please wait, 3 seconds...",CHOOSE_BEGINNING:"Choose the Page to start from:",BUTTON_START:"Start Manga OnlineViewer",SETTINGS:"Settings",LANGUAGE:"Language",COLOR_SCHEME:"Color Scheme",THEME:"Theme",THEME_COLOR:"Color",THEME_HUE:"Color Hue",THEME_SHADE:"Color Shade",DEFAULT_LOAD_MODE:"Default Load Mode",DEVICE_MODE:"Device Mode",DEVICE_MODE_AUTO:"Auto",DEVICE_MODE_DESKTOP:"Desktop",DEVICE_MODE_TABLET:"Tablet",DEVICE_MODE_MOBILE:"Mobile",LOAD_MODE_NORMAL:"Normal(Wait 3 sec)",LOAD_MODE_ALWAYS:"Always(Immediately)",LOAD_MODE_NEVER:"Never(Manually)",LOAD_SPEED:"Load Speed",DEFAULT_ZOOM:"Default Zoom (between 5 and 200)",DEFAULT_ZOOM_MODE:"Default Zoom Mode",MINIMUM_ZOOM:"Minimum Zoom relative to the width of screen (between 30 and 100)",ZOOM_STEP:"Zoom Change Step (between 5 and 50)",DEFAULT_VIEW_MODE:"Default View Mode",VIEW_MODE_VERTICAL:"Vertical",VIEW_MODE_LEFT:"Horizontal - Left to Right",VIEW_MODE_RIGHT:"Horizontal - Right to Left",VIEW_MODE_WEBCOMIC:"WebComic",VIEW_MODE_BOOK:"Book - Left to Right",VIEW_MODE_MANGA:"Manga - Right to Left",VIEW_MODE_GALLERY:"Gallery",FIT_WIDTH_OVERSIZED:"Fit Width if Oversized",SHOW_THUMBNAILS:"Show Thumbnails",HIDE_CONTROLS:"Always Hide Page Controls",HEADER_TYPE:"Change Header Type",HEADER_HOVER:"Hover",HEADER_SCROLL:"Scroll",HEADER_CLICK:"Click",HEADER_FIXED:"Fixed",HEADER_SIMPLE:"Simple",BUTTON_DOWNLOAD:"Download",DOWNLOAD_ZIP:"Download Zip file",DOWNLOAD_IMAGES:"Download Images as Zip Automatically",DOWNLOAD_PROGRESS:"Downloading: ##num## of ##total##",GENERATING_ZIP:"Generating Zip file...",DOWNLOAD_INCOMPLETE:"Download Incomplete",DOWNLOAD_INCOMPLETE_MESSAGE:"Some pages failed to download and were skipped. A list of failed pages has been added to the ZIP file.",BUTTON_NEXT:"Next",NEXT_CHAPTER:"Next Chapter",BUTTON_PREVIOUS:"Previous",PREVIOUS_CHAPTER:"Previous Chapter",BOOKMARKS:"Bookmarks",BOOKMARK:"Bookmark",BOOKMARK_REMOVED:"Bookmark Removed",BOOKMARK_SAVED:"Bookmark Saved",BOOKMARK_MESSAGE:"Next time you open this chapter it will resume from: Page ##num## (Only ONCE per Bookmark)",KEYBINDINGS:"Keybindings",EDIT_KEYBINDS:"Edit KeyBindings",SAVE_KEYBINDS:"Save KeyBindings",BUTTON_EDIT:"Edit",BUTTON_SAVE:"Save",KEYBIND_RULES:`
    <h3>Supported Keys</h3>
    Allowed modifiers: shift, option, alt, ctrl, control, command. <br/>
    Special keys: backspace, tab, clear, enter, return, esc, escape, space, up, down, left, right, home, end, pageup, pagedown, del, delete, f1 - f19, num_0 - num_9, num_multiply, num_add, num_enter, num_subtract, num_decimal, num_divide. <br/>
    Examples: <kbd>a</kbd>, <kbd>ctrl+a</kbd> , <kbd>shift+a</kbd> , <kbd>num_2</kbd> , <kbd>2</kbd>
  `,ATTENTION:"Attention",WARNING:"Warning",BUTTON_RESET_SETTINGS:"Reset Settings",SETTINGS_RESET:"Settings have been reset, reload the page to take effect",LANGUAGE_CHANGED:"Language has been changed, reload the page to take effect",AUTO_DOWNLOAD:"Next time a chapter finish loading you will be prompted to save automatically",LAZY_LOAD:"Lazy load is incompatible with zip download, you will not be able to download with this setting ON.<br/> Suggestion: <span style='color:red;font-weight:bold'>Disable Thumbnails</span> to save Bandwidth/Memory.",LAZY_LOAD_IMAGES_ENABLE:"Enable Lazy Load Images",LAZY_LOAD_IMAGES:"Lazy Start From Page (between 5 and 100)",RETURN_CHAPTER_LIST:"Return to Chapter List",PAGES_LOADED:"Pages Loaded",GO_TO_PAGE:"Go to Page",ENLARGE:"Enlarge",RESTORE:"Restore",REDUCE:"Reduce",FIT_WIDTH:"Fit Width",FIT_HEIGHT:"Fit Height",PERCENT:"Percent",TOGGLE_CONTROLS:"Toggle page controls",ZOOM_IN:"Zoom In",ZOOM_OUT:"Zoom Out",ZOOM_RESET:"Zoom Reset",ZOOM_WIDTH:"Zoom to Width",ZOOM_HEIGHT:"Zoom to Height",HIDE:"Hide",RELOAD:"Reload",SLOWLY:"Slowly",NORMAL:"Normal",FAST:"Fast",EXTREME:"Extreme",ALL_PAGES:"All Pages",SPEED_WARNING:"Loading Speed too High",SPEED_WARNING_MESSAGE:"This speed is not recommended.<br/> It may hurt some servers or get your IP marked as DDoS attacker.<br/> Please use with caution!",SCROLL_UP:"Scroll Up",SCROLL_DOWN:"Scroll Down",CLOSE:"Close",CANCEL:"Cancel",LIST_EMPTY:"List Empty",SCROLL_START:"Toggle Auto Scroll",INCREASE_SPEED:"Increase Scroll Speed",DECREASE_SPEED:"Decrease Scroll Speed",AUTO_SCROLL_HEIGHT:"Auto Scroll Speed in Pixels",VERTICAL_SEPARATOR:"Show Vertical Separators",END:"End",SCOPE:"Scope",GLOBAL:"Global",GENERAL:"General",LOADING:"Loading",ZOOM:"Zoom",OTHERS:"Others",READER_NAVIGATION:"Reader navigation",THUMBNAILS:"Thumbnails",THUMBNAILS_OFF:"Off",PAGE_SLIDER:"Page slider",SCREEN_EDGE_ARROWS:"Screen-edge arrows",PREVIOUS_PAGE:"Previous page",NEXT_PAGE:"Next page",NAVBAR_TYPE:"Change Navbar Type",NAVBAR_BOTTOM:"Bottom",NAVBAR_LEFT:"Left",NAVBAR_RIGHT:"Right",NAVBAR_DISABLED:"Disabled",PAGINATION_TYPE:"Pagination Type",PAGINATION_DISABLED:"Disabled",PAGINATION_SLIDER:"Slider",PAGINATION_ARROWS:"Side Arrows",PAGINATION_BOTH:"Both",FILE_MENU:"Main Menu",VIEW_MENU:"View Menu",ZOOM_MENU:"Zoom Menu",DOUBLE_PAGE:"Toggle Double Page",CHOOSE_FILE:"Choose File",NO_FILES_SELECTED:"No files selected"},Um={ID:"es_ES",NAME:"Español (ES)",STARTING:"Iniciando Manga OnlineViewer",RESUME:"Continuando lectura desde la Página ",WAITING:"Por favor espere, 3 segundos...",CHOOSE_BEGINNING:"Elija la página en la que comenzar:",BUTTON_START:"Iniciar Manga OnlineViewer",SETTINGS:"Ajustes",LANGUAGE:"Idioma",COLOR_SCHEME:"Esquema de color",THEME:"Tema",THEME_COLOR:"Color",THEME_HUE:"Matiz del color",THEME_SHADE:"Saturación del color",DEFAULT_LOAD_MODE:"Modo de carga por defecto",DEVICE_MODE:"Modo de dispositivo",DEVICE_MODE_AUTO:"Automático",DEVICE_MODE_DESKTOP:"Escritorio",DEVICE_MODE_TABLET:"Tableta",DEVICE_MODE_MOBILE:"Móvil",LOAD_MODE_NORMAL:"Normal (Espera 3s)",LOAD_MODE_ALWAYS:"Siempre (Inmediatamente)",LOAD_MODE_NEVER:"Nunca (Manualmente)",LOAD_SPEED:"Velocidad carga",DEFAULT_ZOOM:"Zoom por defecto (entre 5 y 200)",DEFAULT_ZOOM_MODE:"Modo de zoom por defecto",MINIMUM_ZOOM:"Zoom mínimo relativo al ancho de la pantalla",ZOOM_STEP:"Paso entre cambios de zoom (entre 5 y 50)",DEFAULT_VIEW_MODE:"Modo de visualización por defecto",VIEW_MODE_VERTICAL:"Vertical",VIEW_MODE_LEFT:"Horizontal - Izquierda a derecha",VIEW_MODE_RIGHT:"Horizontal - Derecha a izquierda",VIEW_MODE_WEBCOMIC:"WebComic",VIEW_MODE_BOOK:"Libro - Izquierda a derecha",VIEW_MODE_MANGA:"Manga - Derecha a izquierda",VIEW_MODE_GALLERY:"Galería",FIT_WIDTH_OVERSIZED:"Ajustar ancho si es demasiado grande",SHOW_THUMBNAILS:"Mostrar miniaturas",HIDE_CONTROLS:"Ocultar siempre la barra de controles",HEADER_TYPE:"Cambiar tipo de cabecera",HEADER_HOVER:"Pasar por encima",HEADER_SCROLL:"Desplazamiento",HEADER_CLICK:"Hacer click",HEADER_FIXED:"Fijo",HEADER_SIMPLE:"Sencillo",BUTTON_DOWNLOAD:"Descargar",DOWNLOAD_ZIP:"Descargar fichero Zip",DOWNLOAD_IMAGES:"Autodescargar imágenes como Zip",DOWNLOAD_PROGRESS:"Descargando: ##num## de ##total##",GENERATING_ZIP:"Generando archivo Zip...",DOWNLOAD_INCOMPLETE:"Descarga Incompleta",DOWNLOAD_INCOMPLETE_MESSAGE:"Algunas páginas no se pudieron descargar y se saltaron. Se ha añadido una lista de páginas fallidas al archivo ZIP.",BUTTON_NEXT:"Siguiente",NEXT_CHAPTER:"Siguiente capítulo",BUTTON_PREVIOUS:"Anterior",PREVIOUS_CHAPTER:"Capítulo anterior",BOOKMARKS:"Marcadores",BOOKMARK:"Marcador",BOOKMARK_REMOVED:"Marcador eliminado",BOOKMARK_SAVED:"Marcador guardado",BOOKMARK_MESSAGE:"La próxima vez que abra este capítulo, continuará desde la página ##num## (Sólo UNA VEZ por Marcador)",KEYBINDINGS:"Atajos de teclado",EDIT_KEYBINDS:"Editar atajos",SAVE_KEYBINDS:"Guardar atajos",BUTTON_EDIT:"Editar",BUTTON_SAVE:"Guardar",KEYBIND_RULES:`
    <h3>Teclas soportadas</h3>
    Modificadores permitidos: shift, option, alt, ctrl, control, command. <br/>
    Teclas especiales: backspace, tab, clear, enter, return, esc, escape, space, up, down, left, right, home, end, pageup, pagedown, del, delete, f1 - f19, num_0 - num_9, num_multiply, num_add, num_enter, num_subtract, num_decimal, num_divide. <br/>
    Ejemplos: <kbd>a</kbd>, <kbd>ctrl+a</kbd> , <kbd>shift+a</kbd> , <kbd>num_2</kbd> , <kbd>2</kbd>
  `,ATTENTION:"Atención",WARNING:"Alerta",BUTTON_RESET_SETTINGS:"Reiniciar ajustes(Reset Settings)",SETTINGS_RESET:"Se han restablecido los ajustes, vuelve a cargar la página para que surta efecto",LANGUAGE_CHANGED:"Se ha cambiado el idioma, vuelve a cargar la página para que surta efecto",AUTO_DOWNLOAD:"La próxima vez que termine de cargarse un capítulo, se le pedirá que guarde automáticamente",LAZY_LOAD:"La carga diferida es incompatible con la descarga zip, no podrá descargar con este ajuste activado.<br/> Sugerencia: <span style='color:red;font-weight:bold'>Desactivar miniaturas</span> para ahorrar Ancho de banda/Memoria.",LAZY_LOAD_IMAGES_ENABLE:"Habilitar carga de imágenes diferida",LAZY_LOAD_IMAGES:"Empezar carga diferida a partir de la página (entre 5 y 100)",RETURN_CHAPTER_LIST:"Regresar a la lista de capítulos",PAGES_LOADED:"Páginas cargadas",GO_TO_PAGE:"Ir a página",ENLARGE:"Agrandar",RESTORE:"Restaurar",REDUCE:"Reducir",FIT_WIDTH:"Ajustar al ancho",FIT_HEIGHT:"Ajustar al alto",PERCENT:"Porcentual",TOGGLE_CONTROLS:"Alternar controles de página",ZOOM_IN:"Acercar",ZOOM_OUT:"Alejar",ZOOM_RESET:"Restablecer zoom",ZOOM_WIDTH:"Zoom al ancho",ZOOM_HEIGHT:"Zoom al alto",HIDE:"Ocultar",RELOAD:"Recargar",SLOWLY:"Lento",NORMAL:"Normal",FAST:"Rápido",EXTREME:"Extremo",ALL_PAGES:"Todas las páginas",SPEED_WARNING:"Velocidad de carga muy alta",SPEED_WARNING_MESSAGE:"No se recomienda esta velocidad.<br/> Puede dañar algunos servidores o marcar su IP como atacante DDoS.<br/> ¡Utilícelo con precaución!",SCROLL_UP:"Desplazar arriba",SCROLL_DOWN:"Desplazarse hacia abajo",CLOSE:"Cerrar",CANCEL:"Cancelar",LIST_EMPTY:"Lista vacía",SCROLL_START:"Alternar desplazamiento automático",INCREASE_SPEED:"Aumentar la velocidad de desplazamiento",DECREASE_SPEED:"Disminuir la velocidad de desplazamiento",AUTO_SCROLL_HEIGHT:"Velocidad de desplazamiento automático en píxeles",VERTICAL_SEPARATOR:"Mostrar separadores verticales",END:"Fin",SCOPE:"Alcance",GLOBAL:"Global",GENERAL:"General",LOADING:"Carga",ZOOM:"Zoom",OTHERS:"Otros",READER_NAVIGATION:"Navegación de lectura",THUMBNAILS:"Miniaturas",THUMBNAILS_OFF:"Desactivadas",PAGE_SLIDER:"Control deslizante de páginas",SCREEN_EDGE_ARROWS:"Flechas en los bordes de la pantalla",PREVIOUS_PAGE:"Página anterior",NEXT_PAGE:"Página siguiente",NAVBAR_TYPE:"Cambiar el tipo de barra de navegación",NAVBAR_BOTTOM:"Abajo",NAVBAR_LEFT:"Izquierda",NAVBAR_RIGHT:"Derecha",NAVBAR_DISABLED:"Desactivado",PAGINATION_TYPE:"Tipo de paginación",PAGINATION_DISABLED:"Desactivado",PAGINATION_SLIDER:"Control deslizante",PAGINATION_ARROWS:"Flechas laterales",PAGINATION_BOTH:"Ambos",FILE_MENU:"Menú principal",VIEW_MENU:"Ver menú",ZOOM_MENU:"Menú Zoom",DOUBLE_PAGE:"Alternar Página Doble",CHOOSE_FILE:"Elegir archivo",NO_FILES_SELECTED:"No se han seleccionado archivos"},Wm={ID:"fr_FR",NAME:"Français (FR)",STARTING:"Démarrage Manga OnlineViewer",RESUME:"Reprise de la lecture à partir de la Page ",WAITING:"Veuillez patienter, 3 secondes...",CHOOSE_BEGINNING:"Choisissez la page par laquelle commencer :",BUTTON_START:"Démarrer Manga OnlineViewer",SETTINGS:"Paramètres",LANGUAGE:"Langue",COLOR_SCHEME:"Palette de couleurs",THEME:"Thème",THEME_COLOR:"Couleur",THEME_HUE:"Teinte de couleur",THEME_SHADE:"Nuance de couleur",DEFAULT_LOAD_MODE:"Mode de chargement par défaut",DEVICE_MODE:"Mode d'appareil",DEVICE_MODE_AUTO:"Automatique",DEVICE_MODE_DESKTOP:"Bureau",DEVICE_MODE_TABLET:"Tablette",DEVICE_MODE_MOBILE:"Mobile",LOAD_MODE_NORMAL:"Normal (attendre 3 s)",LOAD_MODE_ALWAYS:"Toujours (immédiatement)",LOAD_MODE_NEVER:"Jamais (manuellement)",LOAD_SPEED:"Vitesse de chargement",DEFAULT_ZOOM:"Zoom par défaut (entre 5 et 200)",DEFAULT_ZOOM_MODE:"Mode de zoom par défaut",MINIMUM_ZOOM:"Zoom minimum par rapport à la largeur de l'écran (entre 30 et 100)",ZOOM_STEP:"Pas de changement de zoom (entre 5 et 50)",DEFAULT_VIEW_MODE:"Mode d'affichage par défaut",VIEW_MODE_VERTICAL:"Vertical",VIEW_MODE_LEFT:"Horizontal - De gauche à droite",VIEW_MODE_RIGHT:"Horizontal - De droite à gauche",VIEW_MODE_WEBCOMIC:"WebComic",VIEW_MODE_BOOK:"Livre - De gauche à droite",VIEW_MODE_MANGA:"Manga - De droite à gauche",VIEW_MODE_GALLERY:"Galerie",FIT_WIDTH_OVERSIZED:"Ajuster à la largeur si surdimensionné",SHOW_THUMBNAILS:"Afficher les vignettes",HIDE_CONTROLS:"Toujours masquer les contrôles de page",HEADER_TYPE:"Changer le type d'en-tête",HEADER_HOVER:"Survol",HEADER_SCROLL:"Défilement",HEADER_CLICK:"Clic",HEADER_FIXED:"Fixe",HEADER_SIMPLE:"Simple",BUTTON_DOWNLOAD:"Télécharger",DOWNLOAD_ZIP:"Télécharger le fichier Zip",DOWNLOAD_IMAGES:"Télécharger les images en Zip automatiquement",DOWNLOAD_PROGRESS:"Téléchargement : ##num## sur ##total##",GENERATING_ZIP:"Génération du fichier Zip...",DOWNLOAD_INCOMPLETE:"Téléchargement incomplet",DOWNLOAD_INCOMPLETE_MESSAGE:"Certaines pages n'ont pas pu être téléchargées et ont été ignorées. Une liste des pages concernées a été ajoutée au fichier ZIP.",BUTTON_NEXT:"Suivant",NEXT_CHAPTER:"Chapitre suivant",BUTTON_PREVIOUS:"Précédent",PREVIOUS_CHAPTER:"Chapitre précédent",BOOKMARKS:"Favoris",BOOKMARK:"Favori",BOOKMARK_REMOVED:"Favori supprimé",BOOKMARK_SAVED:"Favori enregistré",BOOKMARK_MESSAGE:"La prochaine fois que vous ouvrirez ce chapitre, il reprendra à partir de: Page ##num## (Seulement UNE FOIS par favori)",KEYBINDINGS:"Raccourcis clavier",EDIT_KEYBINDS:"Modifier les raccourcis clavier",SAVE_KEYBINDS:"Enregistrer les raccourcis clavier",BUTTON_EDIT:"Modifier",BUTTON_SAVE:"Enregistrer",KEYBIND_RULES:`
    <h3>Touches prises en charge</h3>
    Modificateurs autorisés : shift, option, alt, ctrl, control, command. <br/>
    Touches spéciales : backspace, tab, clear, enter, return, esc, escape, space, up, down, left, right, home, end, pageup, pagedown, del, delete, f1 - f19, num_0 - num_9, num_multiply, num_add, num_enter, num_subtract, num_decimal, num_divide. <br/>
    Exemples : <kbd>a</kbd>, <kbd>ctrl+a</kbd> , <kbd>shift+a</kbd> , <kbd>num_2</kbd> , <kbd>2</kbd>
  `,ATTENTION:"Attention",WARNING:"Avertissement",BUTTON_RESET_SETTINGS:"Réinitialiser les paramètres",SETTINGS_RESET:"Les paramètres ont été réinitialisés, rechargez la page pour prendre effet",LANGUAGE_CHANGED:"La langue a été modifiée, rechargez la page pour prendre effet",AUTO_DOWNLOAD:"La prochaine fois qu'un chapitre finira de se charger, il vous sera proposé de l'enregistrer automatiquement",LAZY_LOAD:"Le chargement paresseux est incompatible avec le téléchargement zip, vous ne pourrez pas télécharger avec ce paramètre activé.<br/> Suggestion : <span style='color:red;font-weight:bold'>Désactivez les vignettes</span> pour économiser de la bande passante/mémoire.",LAZY_LOAD_IMAGES_ENABLE:"Activer le chargement paresseux des images",LAZY_LOAD_IMAGES:"Début du chargement paresseux à partir de la page (entre 5 et 100)",RETURN_CHAPTER_LIST:"Retour à la liste des chapitres",PAGES_LOADED:"Pages chargées",GO_TO_PAGE:"Aller à la page",ENLARGE:"Agrandir",RESTORE:"Restaurer",REDUCE:"Réduire",FIT_WIDTH:"Ajuster à la largeur",FIT_HEIGHT:"Ajuster à la hauteur",PERCENT:"Pourcentage",TOGGLE_CONTROLS:"Basculer les contrôles de page",ZOOM_IN:"Zoom avant",ZOOM_OUT:"Zoom arrière",ZOOM_RESET:"Réinitialiser le zoom",ZOOM_WIDTH:"Zoomer à la largeur",ZOOM_HEIGHT:"Zoomer à la hauteur",HIDE:"Masquer",RELOAD:"Recharger",SLOWLY:"Lentement",NORMAL:"Normal",FAST:"Rapide",EXTREME:"Extrême",ALL_PAGES:"Toutes les pages",SPEED_WARNING:"Vitesse de chargement trop élevée",SPEED_WARNING_MESSAGE:"Cette vitesse n'est pas recommandée.<br/> Elle peut nuire à certains serveurs ou marquer votre IP comme un attaquant DDoS.<br/> Veuillez l'utiliser avec prudence !",SCROLL_UP:"Faire défiler vers le haut",SCROLL_DOWN:"Faire défiler vers le bas",CLOSE:"Fermer",CANCEL:"Annuler",LIST_EMPTY:"Liste vide",SCROLL_START:"Basculer le défilement automatique",INCREASE_SPEED:"Augmenter la vitesse de défilement",DECREASE_SPEED:"Diminuer la vitesse de défilement",AUTO_SCROLL_HEIGHT:"Vitesse de défilement automatique en pixels",VERTICAL_SEPARATOR:"Afficher les séparateurs verticaux",END:"Fin",SCOPE:"Portée",GLOBAL:"Global",GENERAL:"Général",LOADING:"Chargement",ZOOM:"Zoom",OTHERS:"Autres",READER_NAVIGATION:"Navigation de lecture",THUMBNAILS:"Miniatures",THUMBNAILS_OFF:"Désactivées",PAGE_SLIDER:"Curseur de page",SCREEN_EDGE_ARROWS:"Flèches aux bords de l’écran",PREVIOUS_PAGE:"Page précédente",NEXT_PAGE:"Page suivante",NAVBAR_TYPE:"Changer le type de barre de navigation",NAVBAR_BOTTOM:"Bas",NAVBAR_LEFT:"Gauche",NAVBAR_RIGHT:"Droite",NAVBAR_DISABLED:"Désactivé",PAGINATION_TYPE:"Type de pagination",PAGINATION_DISABLED:"Désactivé",PAGINATION_SLIDER:"Curseur",PAGINATION_ARROWS:"Flèches latérales",PAGINATION_BOTH:"Les deux",FILE_MENU:"Menu principal",VIEW_MENU:"Menu Affichage",ZOOM_MENU:"Menu Zoom",DOUBLE_PAGE:"Basculer Double Page",CHOOSE_FILE:"Choisir un fichier",NO_FILES_SELECTED:"Aucun fichier sélectionné"},Vm={ID:"pt_BR",NAME:"Portugues (Brasil)",STARTING:"Iniciando Manga OnlineViewer",RESUME:"Continuando leitura na Pagina ",WAITING:"Por Favor espere, 3 segundos...",CHOOSE_BEGINNING:"Escolha a pagina de onde começar:",BUTTON_START:"Iniciar Manga OnlineViewer",SETTINGS:"Configurações",LANGUAGE:"Idioma",COLOR_SCHEME:"Esquema de Color",THEME:"Tema",THEME_COLOR:"Cor",THEME_HUE:"Tom da Cor",THEME_SHADE:"Saturação da Cor",DEFAULT_LOAD_MODE:"Forma de Carregamento Padrão",DEVICE_MODE:"Modo de Dispositivo",DEVICE_MODE_AUTO:"Automático",DEVICE_MODE_DESKTOP:"Desktop",DEVICE_MODE_TABLET:"Tablet",DEVICE_MODE_MOBILE:"Celular",LOAD_MODE_NORMAL:"Normal(Esperando 3 sec)",LOAD_MODE_ALWAYS:"Sempre(Imediatamente)",LOAD_MODE_NEVER:"Nunca(Manualmente)",LOAD_SPEED:"Velocidade de Carregamento",DEFAULT_ZOOM:"Zoom padrão (entre 5 e 200)",DEFAULT_ZOOM_MODE:"Modo de Zoom padrão",MINIMUM_ZOOM:"Zoom minimo, relativo ao tamanho da tela (entre 30 e 100)",ZOOM_STEP:"Precisão da Mudança do Zoom (entre 5 e 50)",DEFAULT_VIEW_MODE:"Modo de Visualização Padrão",VIEW_MODE_VERTICAL:"Vertical",VIEW_MODE_LEFT:"Horizontal - Esquerda para Direita",VIEW_MODE_RIGHT:"Horizontal - Direita para Esquerda",VIEW_MODE_WEBCOMIC:"WebComic",VIEW_MODE_BOOK:"Livro - Esquerda para Direita",VIEW_MODE_MANGA:"Mangá - Direita para Esquerda",VIEW_MODE_GALLERY:"Galeria",FIT_WIDTH_OVERSIZED:"Encher a tela se grande demais",SHOW_THUMBNAILS:"Mostra Miniaturas",HIDE_CONTROLS:"Sempre esconder controles das paginas",HEADER_TYPE:"Mudar Tipo de Cabeçalho",HEADER_HOVER:"Passar por perto",HEADER_SCROLL:"Rolagem do Mouse",HEADER_CLICK:"Click",HEADER_FIXED:"Fixo",HEADER_SIMPLE:"Simples",BUTTON_DOWNLOAD:"Download",DOWNLOAD_ZIP:"Baixar arquivo Zip",DOWNLOAD_IMAGES:"Download das Imagens como Zip Automaticamente",DOWNLOAD_PROGRESS:"Baixando: ##num## de ##total##",GENERATING_ZIP:"Gerando arquivo Zip...",DOWNLOAD_INCOMPLETE:"Download Incompleto",DOWNLOAD_INCOMPLETE_MESSAGE:"Algumas páginas falharam ao baixar e foram puladas. Uma lista de páginas que falharam foi adicionada ao arquivo ZIP.",BUTTON_NEXT:"Proximo",NEXT_CHAPTER:"Proximo Capitulo",BUTTON_PREVIOUS:"Anterior",PREVIOUS_CHAPTER:"Capitulo Anterior",BOOKMARKS:"Marca paginas",BOOKMARK:"Marcar pagina",BOOKMARK_REMOVED:"Marca pagina Removido",BOOKMARK_SAVED:"Marca pagina Salvo",BOOKMARK_MESSAGE:"Proxima vez que abrir este capitulo continuará a partir da Pagina ##num## (Apenas UMA VEZ por marca pagina)",KEYBINDINGS:"Atalhos",EDIT_KEYBINDS:"Editar Atalhos",SAVE_KEYBINDS:"Salvar Atalhos",BUTTON_EDIT:"Editar",BUTTON_SAVE:"Salvar",KEYBIND_RULES:`
    <h3>Teclas Suportadas</h3>
    Modificadores permitidos: shift, option, alt, ctrl, control, command. <br/>
    Teclas Especiais: backspace, tab, clear, enter, return, esc, escape, space, up, down, left, right, home, end, pageup, pagedown, del, delete, f1 - f19, num_0 - num_9, num_multiply, num_add, num_enter, num_subtract, num_decimal, num_divide.<br/>
    Exemplos: <kbd>a</kbd>, <kbd>ctrl+a</kbd> , <kbd>shift+a</kbd> , <kbd>num_2</kbd> , <kbd>2</kbd>
  `,ATTENTION:"Atenção",WARNING:"Alerta",BUTTON_RESET_SETTINGS:"Limpar Configurações(Reset Settings)",SETTINGS_RESET:"Configurações foram limpas, recarregue o site para efetivar a alteração",LANGUAGE_CHANGED:"Idioma foi alterado, recarregue o site para efetivar a alteração",AUTO_DOWNLOAD:"Proxima vez que abrir um capitulo download iniciara automaticamente",LAZY_LOAD:"Carregamento preguiçoso não é compativel com download de zip, não conseguira com essa configuração ativa.<br/> Sugestão: <span style='color:red;font-weight:bold'>Desative Miniaturas</span> para economizar memoria e cota de internet.",LAZY_LOAD_IMAGES_ENABLE:"Ativar Carregamento de imagens preguiçoso",LAZY_LOAD_IMAGES:"Carregamento de paginas preguiçoso começa a partir de (entre 5 e 100)",RETURN_CHAPTER_LIST:"Voltar a lista de Capitulos",PAGES_LOADED:"Paginas Carregadas",GO_TO_PAGE:"Pular para",ENLARGE:"Aumentar",RESTORE:"Restaurar",REDUCE:"Diminuir",FIT_WIDTH:"Preencher Largura",FIT_HEIGHT:"Preencher Altura ",PERCENT:"Percentual",TOGGLE_CONTROLS:"Mostar controles de pagina",ZOOM_IN:"Mais Zoom",ZOOM_OUT:"Menos Zoom",ZOOM_RESET:"Resetar Zoom",ZOOM_WIDTH:"Zoom para Largura",ZOOM_HEIGHT:"Zoom para Altura",HIDE:"Esconder",RELOAD:"Recarregar",SLOWLY:"Devagar",NORMAL:"Normal",FAST:"Rapido",EXTREME:"Extremo",ALL_PAGES:"Todas as Paginas",SPEED_WARNING:"Velocidade de Carregamento muito alta",SPEED_WARNING_MESSAGE:"Essa velocidade não é recomendada.<br/> Ela pode derrubar um servidor or marcar voce como um ataque hacker de DDoS.<br/> Use com cuidado!",SCROLL_UP:"Subir Pagina",SCROLL_DOWN:"Descer Pagina",CLOSE:"Fechar",CANCEL:"Cancelar",LIST_EMPTY:"Lista Vazia",SCROLL_START:"Ativar Rolagem Automatica",INCREASE_SPEED:"Aumentar Valocidade da Rolagem",DECREASE_SPEED:"Diminuir Valocidade da Rolagem",AUTO_SCROLL_HEIGHT:"Velocidade da Rolagem Automatica em Pixels",VERTICAL_SEPARATOR:"Mostrar Separadores Verticais",END:"Fin",SCOPE:"Escopo",GLOBAL:"Global",GENERAL:"Geral",LOADING:"Carregamento",ZOOM:"Zoom",OTHERS:"Outros",READER_NAVIGATION:"Navegação de leitura",THUMBNAILS:"Miniaturas",THUMBNAILS_OFF:"Desativadas",PAGE_SLIDER:"Controle deslizante de páginas",SCREEN_EDGE_ARROWS:"Setas nas bordas da tela",PREVIOUS_PAGE:"Página anterior",NEXT_PAGE:"Próxima página",NAVBAR_TYPE:"Mudar barra de navegação",NAVBAR_BOTTOM:"Embaixo",NAVBAR_LEFT:"Esquerda",NAVBAR_RIGHT:"Direita",NAVBAR_DISABLED:"Desativado",PAGINATION_TYPE:"Tipo de Paginação",PAGINATION_DISABLED:"Desativado",PAGINATION_SLIDER:"Controle deslizante",PAGINATION_ARROWS:"Setas Laterais",PAGINATION_BOTH:"Ambos",FILE_MENU:"Menu Principal",VIEW_MENU:"Menu de Visualizações",ZOOM_MENU:"Menu de Zoom",DOUBLE_PAGE:"Alternar Página Dupla",CHOOSE_FILE:"Escolher arquivo",NO_FILES_SELECTED:"Nenhum arquivo selecionado"},Zm={ID:"zh_CN",NAME:"中文 (简体)",STARTING:"正在启动 Manga OnlineViewer",RESUME:"从页面继续阅读 ",WAITING:"请等待3秒钟...",CHOOSE_BEGINNING:"选择要开始的页数:",BUTTON_START:"启动Manga OnlineViewer",SETTINGS:"设置",LANGUAGE:"语言",COLOR_SCHEME:"配色方案",THEME:"主题",THEME_COLOR:"颜色",THEME_HUE:"色相",THEME_SHADE:"色度",DEFAULT_LOAD_MODE:"默认加载模式",DEVICE_MODE:"设备模式",DEVICE_MODE_AUTO:"自动",DEVICE_MODE_DESKTOP:"桌面",DEVICE_MODE_TABLET:"平板",DEVICE_MODE_MOBILE:"手机",LOAD_MODE_NORMAL:"等待模式(等待3秒自动加载 )",LOAD_MODE_ALWAYS:"自动模式(无需等待)",LOAD_MODE_NEVER:"手动模式(点击启动)",LOAD_SPEED:"加载速度",DEFAULT_ZOOM:"默认缩放 (最小 5 最大 200)",DEFAULT_ZOOM_MODE:"默认缩放模式",MINIMUM_ZOOM:"相对于屏幕宽度的最小缩放 (最小 30 最大 100)",ZOOM_STEP:"缩放级别 (最小 5 最大 50)",DEFAULT_VIEW_MODE:"默认视图模式",VIEW_MODE_VERTICAL:"垂直有缝",VIEW_MODE_LEFT:"横向 - 从左到右",VIEW_MODE_RIGHT:"横向 - 从右到左",VIEW_MODE_WEBCOMIC:"垂直无缝",VIEW_MODE_BOOK:"书籍 - 从左到右",VIEW_MODE_MANGA:"漫画 - 从右到左",VIEW_MODE_GALLERY:"图库",FIT_WIDTH_OVERSIZED:"如果尺寸过大、则适合宽度",SHOW_THUMBNAILS:"显示缩略图",HIDE_CONTROLS:"始终隐藏页面控件",HEADER_TYPE:"更改标题显示方式",HEADER_HOVER:"悬停",HEADER_SCROLL:"滚动",HEADER_CLICK:"点击",HEADER_FIXED:"固定",HEADER_SIMPLE:"简单",BUTTON_DOWNLOAD:"下载",DOWNLOAD_ZIP:"下载压缩文件",DOWNLOAD_IMAGES:"自动将图片下载成ZIP",DOWNLOAD_PROGRESS:"正在下载：第 ##num## 页，共 ##total## 页",GENERATING_ZIP:"正在生成 Zip 文件...",DOWNLOAD_INCOMPLETE:"下载不完整",DOWNLOAD_INCOMPLETE_MESSAGE:"部分页面下载失败并已跳过。失败页面列表已添加到 ZIP 文件中。",BUTTON_NEXT:"下一页",NEXT_CHAPTER:"下一章",BUTTON_PREVIOUS:"上一页",PREVIOUS_CHAPTER:"上一章",BOOKMARKS:"书签",BOOKMARK:"Bookmark",BOOKMARK_REMOVED:"删除书签",BOOKMARK_SAVED:"保存书签",BOOKMARK_MESSAGE:"下次打开本章时，将从: 页码 ##num## (仅一次 每个书签)",KEYBINDINGS:"快捷键",EDIT_KEYBINDS:"编辑键绑定",SAVE_KEYBINDS:"保存键绑定",BUTTON_EDIT:"编辑",BUTTON_SAVE:"救",KEYBIND_RULES:`
    <h3>支持的密钥</h3>
    允许的修饰符: shift, option, alt, ctrl, control, command. <br/>
    特殊键: backspace, tab, clear, enter, return, esc, escape, space, up, down, left, right, home, end, pageup, pagedown, del, delete, f1 - f19, num_0 - num_9, num_multiply, num_add, num_enter, num_subtract, num_decimal, num_divide.<br/>
    例子: <kbd>a</kbd>, <kbd>ctrl+a</kbd> , <kbd>shift+a</kbd> , <kbd>num_2</kbd> , <kbd>2</kbd>
  `,ATTENTION:"注意",WARNING:"警告",BUTTON_RESET_SETTINGS:"重置设置(Reset Settings)",SETTINGS_RESET:"设置已重置、重新加载页面才能生效",LANGUAGE_CHANGED:"语言已更改、重新加载页面才能生效",AUTO_DOWNLOAD:"下次章节加载完成时、系统将提示您自动保存",LAZY_LOAD:"延迟加载与zip下载不兼容、您将无法使用此设置下载.<br/> 建议: <span style='color:red;font-weight:bold'>禁用缩略图</span> 以节省流量和内存.",LAZY_LOAD_IMAGES_ENABLE:"启用延迟加载图像",LAZY_LOAD_IMAGES:"惰性加载从页面 (最小 5 最大 100)",RETURN_CHAPTER_LIST:"返回章节列表",PAGES_LOADED:"已加载的页数",GO_TO_PAGE:"转到页数",ENLARGE:"放大",RESTORE:"还原",REDUCE:"缩小",FIT_WIDTH:"适合宽度",FIT_HEIGHT:"适合高度",PERCENT:"百分之",TOGGLE_CONTROLS:"显示隐藏页面控件",ZOOM_IN:"放大",ZOOM_OUT:"缩小",ZOOM_RESET:"还原",ZOOM_WIDTH:"适合宽度",ZOOM_HEIGHT:"适合高度",HIDE:"显示隐藏页面控件",RELOAD:"重新加载",SLOWLY:"慢速",NORMAL:"正常",FAST:"快速",EXTREME:"极端",ALL_PAGES:"所有页面",SPEED_WARNING:"加载速度过高",SPEED_WARNING_MESSAGE:"不建议使用此速度.<br/>它可能会伤害某些服务器或将您的 IP 标记为 DDoS 攻击者.<br/>请谨慎使用!",SCROLL_UP:"向上滚动",SCROLL_DOWN:"向下滚动",CLOSE:"关闭",CANCEL:"取消",LIST_EMPTY:"没有收藏书签",SCROLL_START:"切换自动滚动",INCREASE_SPEED:"增加滚动速度",DECREASE_SPEED:"降低滚动速度",AUTO_SCROLL_HEIGHT:"自动滚动速度（以像素为单位）",VERTICAL_SEPARATOR:"显示垂直分隔符",END:"结尾",SCOPE:"范围",GLOBAL:"全球",GENERAL:"常规",LOADING:"装载",ZOOM:"缩放",OTHERS:"别人",READER_NAVIGATION:"阅读导航",THUMBNAILS:"缩略图",THUMBNAILS_OFF:"关闭",PAGE_SLIDER:"页码滑块",SCREEN_EDGE_ARROWS:"屏幕边缘箭头",PREVIOUS_PAGE:"上一页",NEXT_PAGE:"下一页",NAVBAR_TYPE:"更改导航栏类型",NAVBAR_BOTTOM:"底部",NAVBAR_LEFT:"左边",NAVBAR_RIGHT:"正确的",NAVBAR_DISABLED:"已禁用",PAGINATION_TYPE:"分页类型",PAGINATION_DISABLED:"已禁用",PAGINATION_SLIDER:"滑块",PAGINATION_ARROWS:"侧边箭头",PAGINATION_BOTH:"两者",FILE_MENU:"主菜单",VIEW_MENU:"查看菜单",ZOOM_MENU:"缩放菜单",DOUBLE_PAGE:"切换双页",CHOOSE_FILE:"选择文件",NO_FILES_SELECTED:"未选择任何文件"},Oa=[Gm,Um,Vm,Zm,Fm,Wm],Ca=globalThis,Ol=Ca.ShadowRoot&&(Ca.ShadyCSS===void 0||Ca.ShadyCSS.nativeShadow)&&"adoptedStyleSheets"in Document.prototype&&"replace"in CSSStyleSheet.prototype,Cl=Symbol(),n0=new WeakMap,o0=class{constructor(e,t,n){if(this._$cssResult$=!0,n!==Cl)throw Error("CSSResult is not constructable. Use `unsafeCSS` or `css` instead.");this.cssText=e,this.t=t}get styleSheet(){let e=this.o;const t=this.t;if(Ol&&e===void 0){const n=t!==void 0&&t.length===1;n&&(e=n0.get(t)),e===void 0&&((this.o=e=new CSSStyleSheet).replaceSync(this.cssText),n&&n0.set(t,e))}return e}toString(){return this.cssText}},Pe=e=>new o0(typeof e=="string"?e:e+"",void 0,Cl),Ot=(e,...t)=>{const n=e.length===1?e[0]:t.reduce((o,a,s)=>o+(c=>{if(c._$cssResult$===!0)return c.cssText;if(typeof c=="number")return c;throw Error("Value passed to 'css' function must be a 'css' function result: "+c+". Use 'unsafeCSS' to pass non-literal values, but take care to ensure page security.")})(a)+e[s+1],e[0]);return new o0(n,e,Cl)},qm=(e,t)=>{if(Ol)e.adoptedStyleSheets=t.map(n=>n instanceof CSSStyleSheet?n:n.styleSheet);else for(const n of t){const o=document.createElement("style"),a=Ca.litNonce;a!==void 0&&o.setAttribute("nonce",a),o.textContent=n.cssText,e.appendChild(o)}},i0=Ol?e=>e:e=>e instanceof CSSStyleSheet?(t=>{let n="";for(const o of t.cssRules)n+=o.cssText;return Pe(n)})(e):e,{is:jm,defineProperty:Km,getOwnPropertyDescriptor:Ym,getOwnPropertyNames:Xm,getOwnPropertySymbols:Jm,getPrototypeOf:Qm}=Object,Ta=globalThis,a0=Ta.trustedTypes,e5=a0?a0.emptyScript:"",t5=Ta.reactiveElementPolyfillSupport,Ci=(e,t)=>e,La={toAttribute(e,t){switch(t){case Boolean:e=e?e5:null;break;case Object:case Array:e=e==null?e:JSON.stringify(e)}return e},fromAttribute(e,t){let n=e;switch(t){case Boolean:n=e!==null;break;case Number:n=e===null?null:Number(e);break;case Object:case Array:try{n=JSON.parse(e)}catch{n=null}}return n}},Tl=(e,t)=>!jm(e,t),s0={attribute:!0,type:String,converter:La,reflect:!1,useDefault:!1,hasChanged:Tl};Symbol.metadata??=Symbol("metadata"),Ta.litPropertyMetadata??=new WeakMap;var Do=class extends HTMLElement{static addInitializer(e){this._$Ei(),(this.l??=[]).push(e)}static get observedAttributes(){return this.finalize(),this._$Eh&&[...this._$Eh.keys()]}static createProperty(e,t=s0){if(t.state&&(t.attribute=!1),this._$Ei(),this.prototype.hasOwnProperty(e)&&((t=Object.create(t)).wrapped=!0),this.elementProperties.set(e,t),!t.noAccessor){const n=Symbol(),o=this.getPropertyDescriptor(e,n,t);o!==void 0&&Km(this.prototype,e,o)}}static getPropertyDescriptor(e,t,n){const{get:o,set:a}=Ym(this.prototype,e)??{get(){return this[t]},set(s){this[t]=s}};return{get:o,set(s){const c=o?.call(this);a?.call(this,s),this.requestUpdate(e,c,n)},configurable:!0,enumerable:!0}}static getPropertyOptions(e){return this.elementProperties.get(e)??s0}static _$Ei(){if(this.hasOwnProperty(Ci("elementProperties")))return;const e=Qm(this);e.finalize(),e.l!==void 0&&(this.l=[...e.l]),this.elementProperties=new Map(e.elementProperties)}static finalize(){if(this.hasOwnProperty(Ci("finalized")))return;if(this.finalized=!0,this._$Ei(),this.hasOwnProperty(Ci("properties"))){const t=this.properties,n=[...Xm(t),...Jm(t)];for(const o of n)this.createProperty(o,t[o])}const e=this[Symbol.metadata];if(e!==null){const t=litPropertyMetadata.get(e);if(t!==void 0)for(const[n,o]of t)this.elementProperties.set(n,o)}this._$Eh=new Map;for(const[t,n]of this.elementProperties){const o=this._$Eu(t,n);o!==void 0&&this._$Eh.set(o,t)}this.elementStyles=this.finalizeStyles(this.styles)}static finalizeStyles(e){const t=[];if(Array.isArray(e)){const n=new Set(e.flat(1/0).reverse());for(const o of n)t.unshift(i0(o))}else e!==void 0&&t.push(i0(e));return t}static _$Eu(e,t){const n=t.attribute;return n===!1?void 0:typeof n=="string"?n:typeof e=="string"?e.toLowerCase():void 0}constructor(){super(),this._$Ep=void 0,this.isUpdatePending=!1,this.hasUpdated=!1,this._$Em=null,this._$Ev()}_$Ev(){this._$ES=new Promise(e=>this.enableUpdating=e),this._$AL=new Map,this._$E_(),this.requestUpdate(),this.constructor.l?.forEach(e=>e(this))}addController(e){(this._$EO??=new Set).add(e),this.renderRoot!==void 0&&this.isConnected&&e.hostConnected?.()}removeController(e){this._$EO?.delete(e)}_$E_(){const e=new Map,t=this.constructor.elementProperties;for(const n of t.keys())this.hasOwnProperty(n)&&(e.set(n,this[n]),delete this[n]);e.size>0&&(this._$Ep=e)}createRenderRoot(){const e=this.shadowRoot??this.attachShadow(this.constructor.shadowRootOptions);return qm(e,this.constructor.elementStyles),e}connectedCallback(){this.renderRoot??=this.createRenderRoot(),this.enableUpdating(!0),this._$EO?.forEach(e=>e.hostConnected?.())}enableUpdating(e){}disconnectedCallback(){this._$EO?.forEach(e=>e.hostDisconnected?.())}attributeChangedCallback(e,t,n){this._$AK(e,n)}_$ET(e,t){const n=this.constructor.elementProperties.get(e),o=this.constructor._$Eu(e,n);if(o!==void 0&&n.reflect===!0){const a=(n.converter?.toAttribute!==void 0?n.converter:La).toAttribute(t,n.type);this._$Em=e,a==null?this.removeAttribute(o):this.setAttribute(o,a),this._$Em=null}}_$AK(e,t){const n=this.constructor,o=n._$Eh.get(e);if(o!==void 0&&this._$Em!==o){const a=n.getPropertyOptions(o),s=typeof a.converter=="function"?{fromAttribute:a.converter}:a.converter?.fromAttribute!==void 0?a.converter:La;this._$Em=o;const c=s.fromAttribute(t,a.type);this[o]=c??this._$Ej?.get(o)??c,this._$Em=null}}requestUpdate(e,t,n,o=!1,a){if(e!==void 0){const s=this.constructor;if(o===!1&&(a=this[e]),n??=s.getPropertyOptions(e),!((n.hasChanged??Tl)(a,t)||n.useDefault&&n.reflect&&a===this._$Ej?.get(e)&&!this.hasAttribute(s._$Eu(e,n))))return;this.C(e,t,n)}this.isUpdatePending===!1&&(this._$ES=this._$EP())}C(e,t,{useDefault:n,reflect:o,wrapped:a},s){n&&!(this._$Ej??=new Map).has(e)&&(this._$Ej.set(e,s??t??this[e]),a!==!0||s!==void 0)||(this._$AL.has(e)||(this.hasUpdated||n||(t=void 0),this._$AL.set(e,t)),o===!0&&this._$Em!==e&&(this._$Eq??=new Set).add(e))}async _$EP(){this.isUpdatePending=!0;try{await this._$ES}catch(t){Promise.reject(t)}const e=this.scheduleUpdate();return e!=null&&await e,!this.isUpdatePending}scheduleUpdate(){return this.performUpdate()}performUpdate(){if(!this.isUpdatePending)return;if(!this.hasUpdated){if(this.renderRoot??=this.createRenderRoot(),this._$Ep){for(const[o,a]of this._$Ep)this[o]=a;this._$Ep=void 0}const n=this.constructor.elementProperties;if(n.size>0)for(const[o,a]of n){const{wrapped:s}=a,c=this[o];s!==!0||this._$AL.has(o)||c===void 0||this.C(o,void 0,a,c)}}let e=!1;const t=this._$AL;try{e=this.shouldUpdate(t),e?(this.willUpdate(t),this._$EO?.forEach(n=>n.hostUpdate?.()),this.update(t)):this._$EM()}catch(n){throw e=!1,this._$EM(),n}e&&this._$AE(t)}willUpdate(e){}_$AE(e){this._$EO?.forEach(t=>t.hostUpdated?.()),this.hasUpdated||(this.hasUpdated=!0,this.firstUpdated(e)),this.updated(e)}_$EM(){this._$AL=new Map,this.isUpdatePending=!1}get updateComplete(){return this.getUpdateComplete()}getUpdateComplete(){return this._$ES}shouldUpdate(e){return!0}update(e){this._$Eq&&=this._$Eq.forEach(t=>this._$ET(t,this[t])),this._$EM()}updated(e){}firstUpdated(e){}};Do.elementStyles=[],Do.shadowRootOptions={mode:"open"},Do[Ci("elementProperties")]=new Map,Do[Ci("finalized")]=new Map,t5?.({ReactiveElement:Do}),(Ta.reactiveElementVersions??=[]).push("2.1.2");var Ll=globalThis,nt=class extends Do{constructor(){super(...arguments),this.renderOptions={host:this},this._$Do=void 0}createRenderRoot(){const e=super.createRenderRoot();return this.renderOptions.renderBefore??=e.firstChild,e}update(e){const t=this.render();this.hasUpdated||(this.renderOptions.isConnected=this.isConnected),super.update(e),this._$Do=Lm(t,this.renderRoot,this.renderOptions)}connectedCallback(){super.connectedCallback(),this._$Do?.setConnected(!0)}disconnectedCallback(){super.disconnectedCallback(),this._$Do?.setConnected(!1)}render(){return Wt}};nt._$litElement$=!0,nt.finalized=!0,Ll.litElementHydrateSupport?.({LitElement:nt});var r5=Ll.litElementPolyfillSupport;r5?.({LitElement:nt}),(Ll.litElementVersions??=[]).push("4.2.2");var dt=e=>(t,n)=>{n!==void 0?n.addInitializer(()=>{customElements.define(e,t)}):customElements.define(e,t)},n5={attribute:!0,type:String,converter:La,reflect:!1,hasChanged:Tl},o5=(e=n5,t,n)=>{const{kind:o,metadata:a}=n;let s=globalThis.litPropertyMetadata.get(a);if(s===void 0&&globalThis.litPropertyMetadata.set(a,s=new Map),o==="setter"&&((e=Object.create(e)).wrapped=!0),s.set(n.name,e),o==="accessor"){const{name:c}=n;return{set(l){const u=t.get.call(this);t.set.call(this,l),this.requestUpdate(c,u,e,!0,l)},init(l){return l!==void 0&&this.C(c,void 0,e,l),l}}}if(o==="setter"){const{name:c}=n;return function(l){const u=this[c];t.call(this,l),this.requestUpdate(c,u,e,!0,l)}}throw Error("Unsupported decorator location: "+o)};function K(e){return(t,n)=>typeof n=="object"?o5(e,t,n):((o,a,s)=>{const c=a.hasOwnProperty(s);return a.constructor.createProperty(s,o),c?Object.getOwnPropertyDescriptor(a,s):void 0})(e,t,n)}function Ct(e){return K({...e,state:!0,attribute:!1})}var l0=(e,t,n)=>(n.configurable=!0,n.enumerable=!0,Reflect.decorate&&typeof t!="object"&&Object.defineProperty(e,t,n),n);function Yr(e,t){return(n,o,a)=>{const s=c=>c.renderRoot?.querySelector(e)??null;if(t){const{get:c,set:l}=typeof o=="object"?n:a??(()=>{const u=Symbol();return{get(){return this[u]},set(h){this[u]=h}}})();return l0(n,o,{get(){let u=c.call(this);return u===void 0&&(u=s(this),(u!==null||this.hasUpdated)&&l.call(this,u)),u}})}return l0(n,o,{get(){return s(this)}})}}var Et=Ln(class extends uo{constructor(e){if(super(e),e.type!==Fr.ATTRIBUTE||e.name!=="class"||e.strings?.length>2)throw Error("`classMap()` can only be used in the `class` attribute and must be the only part in the attribute.")}render(e){return" "+Object.keys(e).filter(t=>e[t]).join(" ")+" "}update(e,[t]){if(this.st===void 0){this.st=new Set,e.strings!==void 0&&(this.nt=new Set(e.strings.join(" ").split(/\s/).filter(o=>o!=="")));for(const o in t)t[o]&&!this.nt?.has(o)&&this.st.add(o);return this.render(t)}const n=e.element.classList;for(const o of this.st)o in t||(n.remove(o),this.st.delete(o));for(const o in t){const a=!!t[o];a===this.st.has(o)||this.nt?.has(o)||(a?(n.add(o),this.st.add(o)):(n.remove(o),this.st.delete(o)))}return Wt}}),Pa=class extends uo{constructor(e){if(super(e),this.it=Se,e.type!==Fr.CHILD)throw Error(this.constructor.directiveName+"() can only be used in child bindings")}render(e){if(e===Se||e==null)return this._t=void 0,this.it=e;if(e===Wt)return e;if(typeof e!="string")throw Error(this.constructor.directiveName+"() called with a non-string value");if(e===this.it)return this._t;this.it=e;const t=[e];return t.raw=t,this._t={_$litType$:this.constructor.resultType,strings:t,values:[]}}};Pa.directiveName="unsafeHTML",Pa.resultType=1;var c0=Ln(Pa),Pl=class extends Pa{};Pl.directiveName="unsafeSVG",Pl.resultType=2;var d0=Ln(Pl);function i5(e){if(e.startsWith("Icon")&&!e.includes("-")&&!e.includes("_"))return e;const t=e.startsWith("Icon")?e.substring(4):e;return`Icon${Te.default.upperFirst(Te.default.camelCase(t))}`}var a5=".icon-tabler-file-download>:nth-child(n+4){color:gold}.icon-tabler-arrow-autofit-width>:nth-child(n+3),.icon-tabler-arrow-autofit-height>:nth-child(n+3){color:#ff0}.icon-tabler-zoom-in-area>:nth-child(2),.icon-tabler-zoom-in-area>:nth-child(3){color:#0f0}.icon-tabler-zoom-out-area>:nth-child(2){color:red}.icon-tabler-zoom-pan>:nth-child(n+4){color:#96f}.icon-tabler-arrow-autofit-down>:nth-child(n+3),.icon-tabler-arrow-autofit-left>:nth-child(n+3),.icon-tabler-arrow-autofit-right>:nth-child(n+3){color:#28ffbf}.icon-tabler-spacing-vertical>:nth-child(4),.icon-tabler-spacing-horizontal>:nth-child(4){color:#f0f}.icon-tabler-list-numbers>:nth-child(n+5){color:#e48900}.icon-tabler-bookmarks>:nth-child(n+2),.icon-tabler-bookmark>:nth-child(2),.icon-tabler-bookmark-off>:nth-child(2){color:orange}.icon-tabler-bookmark-off>:nth-child(3),.icon-tabler-eye-off>:nth-child(4){color:red}.icon-tabler-zoom-cancel>:nth-child(3),.icon-tabler-zoom-cancel>:nth-child(4){color:#96f}.icon-tabler-zoom-in>:nth-child(3),.icon-tabler-zoom-in>:nth-child(4){color:#0f0}.icon-tabler-zoom-out>:nth-child(3){color:red}.icon-tabler-refresh>:nth-child(n+2){color:#0ff}.icon-tabler-photo>:nth-child(n+2),.icon-tabler-photo-off>:nth-child(n+2){color:silver}.icon-tabler-photo-off>:nth-child(6){color:orange}.icon-tabler-message>:nth-child(2),.icon-tabler-message>:nth-child(3),.icon-tabler-book-arrow-left>:nth-child(7),.icon-tabler-book-arrow-left>:nth-child(8),.icon-tabler-book-arrow-right>:nth-child(7),.icon-tabler-book-arrow-right>:nth-child(8),.icon-tabler-books-return>:nth-child(8),.icon-tabler-books-return>:nth-child(9){color:#adff2f}.icon-tabler-file-percent>:nth-child(2),.icon-tabler-file-percent>:nth-child(5),.icon-tabler-file-percent>:nth-child(6){color:#ff0}.icon-tabler-settings-off>:nth-child(4),.icon-tabler-book-off>:nth-child(7){color:red}",s5='<svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" class="icon icon-tabler icons-tabler-outline icon-tabler-adjustments-horizontal"><path stroke="none" d="M0 0h24v24H0z" fill="none"/><path d="M14 6m-2 0a2 2 0 1 0 4 0a2 2 0 1 0 -4 0"/><path d="M4 6l8 0"/><path d="M16 6l4 0"/><path d="M8 12m-2 0a2 2 0 1 0 4 0a2 2 0 1 0 -4 0"/><path d="M4 12l2 0"/><path d="M10 12l10 0"/><path d="M17 18m-2 0a2 2 0 1 0 4 0a2 2 0 1 0 -4 0"/><path d="M4 18l11 0"/><path d="M19 18l1 0"/></svg>',l5='<svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" class="icon icon-tabler icons-tabler-outline icon-tabler-alert-circle"><path stroke="none" d="M0 0h24v24H0z" fill="none"/><path d="M3 12a9 9 0 1 0 18 0a9 9 0 0 0 -18 0"/><path d="M12 8v4"/><path d="M12 16h.01"/></svg>',c5='<svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" class="icon icon-tabler icons-tabler-outline icon-tabler-api-book"><path stroke="none" d="M0 0h24v24H0z" fill="none"/><path d="M3 19a9 9 0 0 1 9 0a9 9 0 0 1 1.006 -.5"/><path d="M3 6a9 9 0 0 1 9 0a9 9 0 0 1 9 0"/><path d="M3 6v13"/><path d="M12 6v13"/><path d="M21 6v6"/><path d="M17.001 19a2 2 0 1 0 4 0a2 2 0 1 0 -4 0"/><path d="M19.001 15.5v1.5"/><path d="M19.001 21v1.5"/><path d="M22.032 17.25l-1.299 .75"/><path d="M17.27 20l-1.3 .75"/><path d="M15.97 17.25l1.3 .75"/><path d="M20.733 20l1.3 .75"/></svg>',d5='<svg xmlns="http://www.w3.org/2000/svg" class="icon icon-tabler icon-tabler-arrow-autofit-down" width="24" height="24" viewBox="0 0 24 24" stroke-width="2" stroke="currentColor" fill="none" stroke-linecap="round" stroke-linejoin="round"><path stroke="none" d="M0 0h24v24H0z" fill="none"/><path d="M12 20h-6a2 2 0 0 1 -2 -2v-12a2 2 0 0 1 2 -2h8"/><path d="M18 4v17"/><path d="M15 18l3 3l3 -3"/></svg>',u5='<svg xmlns="http://www.w3.org/2000/svg" class="icon icon-tabler icon-tabler-arrow-autofit-height" width="24" height="24" viewBox="0 0 24 24" stroke-width="2" stroke="currentColor" fill="none" stroke-linecap="round" stroke-linejoin="round"><path stroke="none" d="M0 0h24v24H0z" fill="none"/><path d="M12 20h-6a2 2 0 0 1 -2 -2v-12a2 2 0 0 1 2 -2h6"/><path d="M18 14v7"/><path d="M18 3v7"/><path d="M15 18l3 3l3 -3"/><path d="M15 6l3 -3l3 3"/></svg>',h5='<svg xmlns="http://www.w3.org/2000/svg" class="icon icon-tabler icon-tabler-arrow-autofit-left" width="24" height="24" viewBox="0 0 24 24" stroke-width="2" stroke="currentColor" fill="none" stroke-linecap="round" stroke-linejoin="round"><path stroke="none" d="M0 0h24v24H0z" fill="none"/><path d="M4 12v-6a2 2 0 0 1 2 -2h12a2 2 0 0 1 2 2v8"/><path d="M20 18h-17"/><path d="M6 15l-3 3l3 3"/></svg>',f5='<svg xmlns="http://www.w3.org/2000/svg" class="icon icon-tabler icon-tabler-arrow-autofit-right" width="24" height="24" viewBox="0 0 24 24" stroke-width="2" stroke="currentColor" fill="none" stroke-linecap="round" stroke-linejoin="round"><path stroke="none" d="M0 0h24v24H0z" fill="none"/><path d="M20 12v-6a2 2 0 0 0 -2 -2h-12a2 2 0 0 0 -2 2v8"/><path d="M4 18h17"/><path d="M18 15l3 3l-3 3"/></svg>',p5='<svg xmlns="http://www.w3.org/2000/svg" class="icon icon-tabler icon-tabler-arrow-autofit-width" width="24" height="24" viewBox="0 0 24 24" stroke-width="2" stroke="currentColor" fill="none" stroke-linecap="round" stroke-linejoin="round"><path stroke="none" d="M0 0h24v24H0z" fill="none"/><path d="M4 12v-6a2 2 0 0 1 2 -2h12a2 2 0 0 1 2 2v6"/><path d="M10 18h-7"/><path d="M21 18h-7"/><path d="M6 15l-3 3l3 3"/><path d="M18 15l3 3l-3 3"/></svg>',g5='<svg xmlns="http://www.w3.org/2000/svg" class="icon icon-tabler icon-tabler-arrow-big-left" width="24" height="24" viewBox="0 0 24 24" stroke-width="2" stroke="currentColor" fill="none" stroke-linecap="round" stroke-linejoin="round"><path stroke="none" d="M0 0h24v24H0z" fill="none"/><path d="M20 15h-8v3.586a1 1 0 0 1 -1.707 .707l-6.586 -6.586a1 1 0 0 1 0 -1.414l6.586 -6.586a1 1 0 0 1 1.707 .707v3.586h8a1 1 0 0 1 1 1v4a1 1 0 0 1 -1 1z"/></svg>',m5='<svg xmlns="http://www.w3.org/2000/svg" class="icon icon-tabler icon-tabler-arrow-big-right" width="24" height="24" viewBox="0 0 24 24" stroke-width="2" stroke="currentColor" fill="none" stroke-linecap="round" stroke-linejoin="round"><path stroke="none" d="M0 0h24v24H0z" fill="none"/><path d="M4 9h8v-3.586a1 1 0 0 1 1.707 -.707l6.586 6.586a1 1 0 0 1 0 1.414l-6.586 6.586a1 1 0 0 1 -1.707 -.707v-3.586h-8a1 1 0 0 1 -1 -1v-4a1 1 0 0 1 1 -1z"/></svg>',v5='<svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" class="icon icon-tabler icons-tabler-outline icon-tabler-arrows-horizontal"><path stroke="none" d="M0 0h24v24H0z" fill="none"/><path d="M7 8l-4 4l4 4"/><path d="M17 8l4 4l-4 4"/><path d="M3 12l18 0"/></svg>',b5='<svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" class="icon icon-tabler icons-tabler-outline icon-tabler-arrows-left-right"><path stroke="none" d="M0 0h24v24H0z" fill="none"/><path d="M21 17l-18 0"/><path d="M6 10l-3 -3l3 -3"/><path d="M3 7l18 0"/><path d="M18 20l3 -3l-3 -3"/></svg>',w5='<svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" class="icon icon-tabler icons-tabler-outline icon-tabler-arrows-move"><path stroke="none" d="M0 0h24v24H0z" fill="none"/><path d="M18 9l3 3l-3 3"/><path d="M15 12h6"/><path d="M6 9l-3 3l3 3"/><path d="M3 12h6"/><path d="M9 18l3 3l3 -3"/><path d="M12 15v6"/><path d="M15 6l-3 -3l-3 3"/><path d="M12 3v6"/></svg>',_5='<svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" class="icon icon-tabler icons-tabler-outline icon-tabler-arrows-move-vertical"><path stroke="none" d="M0 0h24v24H0z" fill="none"/><path d="M9 18l3 3l3 -3"/><path d="M12 15v6"/><path d="M15 6l-3 -3l-3 3"/><path d="M12 3v6"/></svg>',y5='<svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" class="icon icon-tabler icons-tabler-outline icon-tabler-arrows-vertical"><path stroke="none" d="M0 0h24v24H0z" fill="none"/><path d="M8 7l4 -4l4 4"/><path d="M8 17l4 4l4 -4"/><path d="M12 3l0 18"/></svg>',k5='<svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" class="icon icon-tabler icons-tabler-outline icon-tabler-book"><path stroke="none" d="M0 0h24v24H0z" fill="none"/><path d="M3 19a9 9 0 0 1 9 0a9 9 0 0 1 9 0"/><path d="M3 6a9 9 0 0 1 9 0a9 9 0 0 1 9 0"/><path d="M3 6l0 13"/><path d="M12 6l0 13"/><path d="M21 6l0 13"/></svg>',E5='<svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" class="icon icon-tabler icons-tabler-outline icon-tabler-book-arrow-left"><path stroke="none" d="M0 0h24v24H0z" fill="none"/><path d="M3 19a9 9 0 0 1 9 0a9 9 0 0 1 1.006 -.5"/><path d="M3 6a9 9 0 0 1 9 0a9 9 0 0 1 9 0"/><path d="M3 6v13"/><path d="M12 6v13"/><path d="M21 6v6"/><path d="M16 19h6"/><path d="M19 16l-3 3l3 3"/></svg>',x5='<svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" class="icon icon-tabler icons-tabler-outline icon-tabler-book-arrow-right"><path stroke="none" d="M0 0h24v24H0z" fill="none"/><path d="M3 19a9 9 0 0 1 9 0a9 9 0 0 1 1.006 -.5"/><path d="M3 6a9 9 0 0 1 9 0a9 9 0 0 1 9 0"/><path d="M3 6v13"/><path d="M12 6v13"/><path d="M21 6v6"/><path d="M16 19h6"/><path d="M19 16l3 3l-3 3"/></svg>',S5='<svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" class="icon icon-tabler icons-tabler-outline icon-tabler-book-off"><path stroke="none" d="M0 0h24v24H0z" fill="none"/><path d="M3 19a9 9 0 0 1 9 0a9 9 0 0 1 5.899 -1.096"/><path d="M3 6a9 9 0 0 1 2.114 -.884m3.8 -.21c1.07 .17 2.116 .534 3.086 1.094a9 9 0 0 1 9 0"/><path d="M3 6v13"/><path d="M12 6v2m0 4v7"/><path d="M21 6v11"/><path d="M3 3l18 18"/></svg>',M5='<svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" class="icon icon-tabler icons-tabler-outline icon-tabler-book-upload"><path stroke="none" d="M0 0h24v24H0z" fill="none"/><path d="M14 20h-8a2 2 0 0 1 -2 -2v-12a2 2 0 0 1 2 -2h12v5"/><path d="M11 16h-5a2 2 0 0 0 -2 2"/><path d="M15 16l3 -3l3 3"/><path d="M18 13v9"/></svg>',A5='<svg xmlns="http://www.w3.org/2000/svg" class="icon icon-tabler icon-tabler-bookmark" width="24" height="24" viewBox="0 0 24 24" stroke-width="2" stroke="currentColor" fill="none" stroke-linecap="round" stroke-linejoin="round"><path stroke="none" d="M0 0h24v24H0z" fill="none"/><path d="M18 7v14l-6 -4l-6 4v-14a4 4 0 0 1 4 -4h4a4 4 0 0 1 4 4z"/></svg>',I5='<svg xmlns="http://www.w3.org/2000/svg" class="icon icon-tabler icon-tabler-bookmark-off" width="24" height="24" viewBox="0 0 24 24" stroke-width="2" stroke="currentColor" fill="none" stroke-linecap="round" stroke-linejoin="round"><path stroke="none" d="M0 0h24v24H0z" fill="none"/><path d="M7.708 3.721a3.982 3.982 0 0 1 2.292 -.721h4a4 4 0 0 1 4 4v7m0 4v3l-6 -4l-6 4v-14c0 -.308 .035 -.609 .1 -.897"/><path d="M3 3l18 18"/></svg>',O5='<svg xmlns="http://www.w3.org/2000/svg" class="icon icon-tabler icon-tabler-bookmarks" width="24" height="24" viewBox="0 0 24 24" stroke-width="2" stroke="currentColor" fill="none" stroke-linecap="round" stroke-linejoin="round"><path stroke="none" d="M0 0h24v24H0z" fill="none"/><path d="M15 10v11l-5 -3l-5 3v-11a3 3 0 0 1 3 -3h4a3 3 0 0 1 3 3z"/><path d="M11 3h5a3 3 0 0 1 3 3v11"/></svg>',C5='<svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" class="icon icon-tabler icons-tabler-outline icon-tabler-books-return"><defs><mask id="arrow-mask"><rect width="24" height="24" fill="white"/><rect x="15" y="15" width="8" height="8" fill="black"/></mask></defs><path stroke="none" d="M0 0h24v24H0z" fill="none"/><path d="M5 5a1 1 0 0 1 1 -1h2a1 1 0 0 1 1 1v14a1 1 0 0 1 -1 1h-2a1 1 0 0 1 -1 -1l0 -14"/><path d="M9 5a1 1 0 0 1 1 -1h2a1 1 0 0 1 1 1v14a1 1 0 0 1 -1 1h-2a1 1 0 0 1 -1 -1l0 -14"/><path d="M5 8h4"/><path d="M9 16h4"/><g mask="url(#arrow-mask)"><path d="M13.803 4.56l2.184 -.53c.562 -.135 1.133 .19 1.282 .732l3.695 13.418a1.02 1.02 0 0 1 -.634 1.219l-.133 .041l-2.184 .53c-.562 .135 -1.133 -.19 -1.282 -.732l-3.695 -13.418a1.02 1.02 0 0 1 .634 -1.219l.133 -.041"/><path d="M14 9l4 -1"/><path d="M16 16l3.923 -.98"/></g><path d="M16 19h6"/><path d="M19 16l-3 3l3 3"/></svg>',T5='<svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" class="icon icon-tabler icons-tabler-outline icon-tabler-box-align-top"><path stroke="none" d="M0 0h24v24H0z" fill="none"/><path d="M4 10.005h16v-5a1 1 0 0 0 -1 -1h-14a1 1 0 0 0 -1 1v5z"/><path d="M4 15.005v-.01"/><path d="M4 20.005v-.01"/><path d="M9 20.005v-.01"/><path d="M15 20.005v-.01"/><path d="M20 20.005v-.01"/><path d="M20 15.005v-.01"/></svg>',L5='<svg id="Capa_1" enable-background="new 0 0 512 512" height="512" viewBox="0 0 512 512" width="512" xmlns="http://www.w3.org/2000/svg"><g><g><g><path d="m427.508 512h-343.02c-5.69 0-10.302-4.612-10.302-10.302v-491.396c0-5.69 4.612-10.302 10.302-10.302h343.02c5.69 0 10.302 4.612 10.302 10.302v491.396c-.001 5.69-4.613 10.302-10.302 10.302z" fill="#f2eff2"/></g></g><path d="m427.512 0h-41.238c5.687 0 10.302 4.615 10.302 10.302v41.156l-18.039 71.714 18.039 81.268v46.358l-18.039 45.164 18.039 24.847v46.358l-10.302 61.227 10.302 32.149v41.156c0 5.687-4.615 10.302-10.302 10.302h41.238c5.687 0 10.302-4.615 10.302-10.302v-491.397c0-5.687-4.615-10.302-10.302-10.302z" fill="#e1dde1"/><g><path d="m243.51 273.63-47.48 104.08-80.61-10.85v-315.4c0-2.85 2.31-5.15 5.15-5.15h30.86c2.13 0 4.03 1.29 4.8 3.27z" fill="#3ad1e0"/><path d="m243.51 273.63-16.68 36.56-101.52-260.61c-.76-1.95-2.64-3.25-4.74-3.27h30.86c2.13 0 4.03 1.29 4.8 3.27z" fill="#22c7db"/><path d="m310.81 465.69h-190.24c-2.84 0-5.15-2.3-5.15-5.15v-93.68c25.18-34.92 65.99-57.81 112.19-58.37l-16.07 35.21 74.5 39.08 29.56 75.9c1.32 3.37-1.17 7.01-4.79 7.01z" fill="#fb33a8"/><path d="m310.81 465.69h-30.92c3.61 0 6.11-3.64 4.79-7.01l-12.92-33.17c-1.92 4.55-2.88 9.61-2.61 14.91.01.13.01.25.01.38 0 5.92-7.39 8.87-11.45 4.36-6.77-7.49-16.03-11.24-25.29-11.24s-18.54 3.75-25.29 11.24c-1.36 1.52-3.11 2.19-4.83 2.19-3.48 0-6.84-2.78-6.62-6.93.03-.59.04-1.18.04-1.77 0-19.36-16.23-34.99-35.81-33.99-.12.01-.24.01-.37.01-5.92 0-8.87-7.4-4.37-11.46 7.49-6.76 11.24-16.03 11.24-25.29s-3.75-18.52-11.24-25.29c-1.51-1.36-2.18-3.1-2.18-4.81 0-3.48 2.78-6.84 6.92-6.64.6.04 1.19.05 1.77.05 12.81 0 23.98-7.11 29.79-17.57l34.29-1.12-14.22 31.16 74.5 39.08 29.56 75.9c1.32 3.37-1.17 7.01-4.79 7.01z" fill="#fb33a8"/><path d="m396.58 51.46v152.98c0 2.84-2.31 5.15-5.15 5.15h-32l-40.41-29.31-40.41 29.31h-17.82c-2.12 0-4.03-1.3-4.8-3.28l-59.6-152.98c-1.32-3.38 1.18-7.02 4.79-7.02h190.25c2.84 0 5.15 2.3 5.15 5.15z" fill="#fcb44d"/><path d="m396.576 51.457v152.982c0 2.843-2.308 5.151-5.151 5.151h-30.927c2.843 0 5.151-2.308 5.151-5.151v-152.982c0-2.843-2.308-5.151-5.151-5.151h30.927c2.843.001 5.151 2.308 5.151 5.151z" fill="#fb9927"/><g><path d="m359.428 181.065v28.526h-80.818v-28.526c0-22.324 18.1-40.414 40.414-40.414 11.157 0 21.263 4.522 28.567 11.837 7.314 7.314 11.837 17.409 11.837 28.577z" fill="#ae6ad8"/><path d="m359.43 181.065v28.526h-29.237v-28.526c0-11.167-4.522-21.263-11.837-28.577-3.935-3.935-8.674-7.067-13.949-9.107 4.533-1.762 9.467-2.73 14.618-2.73 11.157 0 21.263 4.522 28.567 11.837 7.316 7.314 11.838 17.409 11.838 28.577z" fill="#975bbb"/><g><g><circle cx="319.023" cy="121.497" fill="#f2eff2" r="26.224"/></g></g></g><path d="m396.576 250.798v70.011c0 2.845-2.306 5.151-5.151 5.151h-85.311c-2.123 0-4.029-1.303-4.8-3.281l-27.273-70.011c-1.316-3.377 1.175-7.021 4.8-7.021h112.585c2.844 0 5.15 2.306 5.15 5.151z" fill="#23f1a8"/><path d="m396.576 250.798v70.011c0 2.843-2.308 5.151-5.151 5.151h-30.927c2.843 0 5.151-2.308 5.151-5.151v-70.011c0-2.843-2.308-5.151-5.151-5.151h30.927c2.843 0 5.151 2.307 5.151 5.151z" fill="#27e19d"/><path d="m324.179 362.016h67.246c2.845 0 5.151 2.306 5.151 5.151v93.376c0 2.845-2.306 5.151-5.151 5.151h-30.866c-2.123 0-4.029-1.303-4.799-3.281l-36.38-93.376c-1.316-3.377 1.175-7.021 4.799-7.021z" fill="#23f1a8"/><path d="m396.576 367.167v93.376c0 2.843-2.308 5.151-5.151 5.151h-30.927c2.843 0 5.151-2.308 5.151-5.151v-93.376c0-2.843-2.308-5.151-5.151-5.151h30.927c2.843 0 5.151 2.308 5.151 5.151z" fill="#27e19d"/></g><g><path d="m269.153 413.978c.01.124.01.247.01.371 0 5.924-7.397 8.87-11.456 4.368-6.768-7.489-16.03-11.239-25.291-11.239s-18.533 3.75-25.291 11.239c-1.36 1.514-3.101 2.184-4.821 2.184-3.482 0-6.84-2.782-6.624-6.923.031-.597.041-1.185.041-1.772 0-19.367-16.236-34.995-35.809-33.996-.124.01-.247.01-.371.01-5.924 0-8.87-7.397-4.368-11.456 7.489-6.758 11.239-16.03 11.239-25.291s-3.75-18.523-11.239-25.291c-1.514-1.36-2.184-3.101-2.184-4.811 0-3.482 2.782-6.84 6.923-6.634.597.031 1.185.041 1.772.041 19.367 0 34.995-16.236 33.996-35.799-.01-.124-.01-.247-.01-.371 0-5.934 7.397-8.87 11.456-4.378 6.758 7.489 16.03 11.239 25.291 11.239 3.76 0 7.51-.618 11.095-1.844l42.526 109.158c-10.591 6.183-17.565 17.916-16.885 31.195z" fill="#fdef63"/><path d="m268.516 417.19c.406-.839.648-1.79.648-2.841 0-.123 0-.247-.01-.371-.68-13.279 6.294-25.013 16.885-31.194l-42.526-109.158c-3.585 1.226-7.335 1.844-11.095 1.844-7.992 0-15.988-2.799-22.374-8.378z" fill="#f3d730"/></g><g><g><path d="m229.374 349.967c-4.267 0-7.726-3.459-7.726-7.726v-29.272c0-4.267 3.459-7.726 7.726-7.726s7.726 3.459 7.726 7.726v29.272c0 4.267-3.459 7.726-7.726 7.726z" fill="#554e55"/></g><g><path d="m229.374 377.711c-4.267 0-7.726-3.459-7.726-7.726v-2.061c0-4.267 3.459-7.726 7.726-7.726s7.726 3.459 7.726 7.726v2.061c0 4.267-3.459 7.726-7.726 7.726z" fill="#554e55"/></g></g><g><g><path d="m258.185 86.361h-18.228c-4.267 0-7.726-3.459-7.726-7.726s3.459-7.726 7.726-7.726h18.228c4.267 0 7.726 3.459 7.726 7.726 0 4.266-3.459 7.726-7.726 7.726z" fill="#f2eff2"/></g><g><path d="m266.269 111.168h-18.229c-4.267 0-7.726-3.459-7.726-7.726s3.459-7.726 7.726-7.726h18.228c4.267 0 7.726 3.459 7.726 7.726s-3.458 7.726-7.725 7.726z" fill="#f2eff2"/></g></g></g></svg>',P5=`<?xml version="1.0" encoding="UTF-8"?><svg xmlns="http://www.w3.org/2000/svg" version="1.1" id="Capa_1" x="0px" y="0px" viewBox="0 0 512 512" xml:space="preserve" width="512" height="512"><g><g><g><path style="fill: #f2eff2" d="M422.485,504.5H89.515c-5.523,0-10-4.477-10-10v-477c0-5.523,4.477-10,10-10h332.971&#10;&#9;&#9;&#9;&#9;c5.523,0,10,4.477,10,10v477C432.485,500.023,428.008,504.5,422.485,504.5z"/></g></g><g><g><path style="fill: #e1dde1" d="M432.49,17.5v477c0,5.52-4.48,10-10,10h-40.03c5.52,0,10-4.48,10-10v-477c0-5.52-4.48-10-10-10&#10;&#9;&#9;&#9;&#9;h40.03C428.01,7.5,432.49,11.98,432.49,17.5z"/></g></g><g><path style="\r
          fill: none;\r
          stroke: #000000;\r
          stroke-width: 15;\r
          stroke-linecap: round;\r
          stroke-linejoin: round;\r
          stroke-miterlimit: 10;\r
        " d="&#10;&#9;&#9;&#9;M334.56,7.5H89.515c-5.523,0-10,4.477-10,10v477c0,5.523,4.477,10,10,10h332.971c5.523,0,10-4.477,10-10v-477&#10;&#9;&#9;&#9;c0-5.523-4.477-10-10-10h-54.763"/></g><g><path style="fill: #3ad1e0" d="M313.86,452.74L159.16,55.63c-0.75-1.92-2.6-3.18-4.66-3.18h-29.96c-2.76,0-5,2.24-5,5v397.1&#10;&#9;&#9;&#9;c0,2.76,2.24,5,5,5h184.67C312.72,459.55,315.14,456.01,313.86,452.74z"/><path style="fill: #22c7db" d="M309.21,459.55h-30.02c3.51,0,5.93-3.54,4.65-6.81L129.14,55.63c-0.74-1.9-2.56-3.16-4.6-3.18&#10;&#9;&#9;&#9;h29.96c2.06,0,3.91,1.26,4.66,3.18l154.7,397.11C315.14,456.01,312.72,459.55,309.21,459.55z"/><path style="fill: #fb33a8" d="M258.193,309.845c-9.05-1.894-18.424-2.909-28.037-2.909c-45.55,0-85.862,22.354-110.616,56.676&#10;&#9;&#9;&#9;v90.938c0,2.76,2.24,5,5,5h184.67c3.51,0,5.93-3.54,4.65-6.81L258.193,309.845z"/><path style="fill: #ee2d9a" d="M193.362,311.966c-5.64,10.161-16.48,17.055-28.912,17.055c-0.57,0-1.14-0.01-1.72-0.04&#10;&#9;&#9;&#9;c-4.02-0.2-6.72,3.06-6.72,6.44c0,1.66,0.65,3.35,2.12,4.67c7.27,6.57,10.91,15.56,10.91,24.55s-3.64,17.99-10.91,24.55&#10;&#9;&#9;&#9;c-4.37,3.94-1.51,11.12,4.24,11.12c0.12,0,0.24,0,0.36-0.01c19-0.97,34.76,14.2,34.76,33c0,0.57-0.01,1.14-0.04,1.72&#10;&#9;&#9;&#9;c-0.21,4.02,3.05,6.72,6.43,6.72c1.67,0,3.36-0.65,4.68-2.12c6.56-7.27,15.56-10.91,24.55-10.91c8.99,0,17.98,3.64,24.55,10.91&#10;&#9;&#9;&#9;c3.94,4.37,11.12,1.51,11.12-4.24c0-0.12,0-0.24-0.01-0.36c-0.264-5.151,0.666-10.058,2.527-14.479l12.543,32.197&#10;&#9;&#9;&#9;c1.28,3.27-1.14,6.81-4.65,6.81h30.02c3.51,0,5.93-3.54,4.65-6.81l-55.667-142.895L193.362,311.966z"/><path style="\r
          fill: none;\r
          stroke: #000000;\r
          stroke-width: 15;\r
          stroke-linecap: round;\r
          stroke-linejoin: round;\r
          stroke-miterlimit: 10;\r
        " d="&#10;&#9;&#9;&#9;M230.156,306.937c-45.55,0-85.862,22.354-110.616,56.676"/><path style="fill: #fcb44d" d="M392.46,57.45v148.5c0,2.76-2.24,5-5,5H260.65c-2.06,0-3.91-1.26-4.66-3.18l-57.85-148.5&#10;&#9;&#9;&#9;c-1.28-3.28,1.14-6.82,4.65-6.82h184.67C390.22,52.45,392.46,54.69,392.46,57.45z"/><path style="fill: #fb9927" d="M392.46,57.45v148.5c0,2.76-2.24,5-5,5h-30.021c2.76,0,5-2.24,5-5V57.45c0-2.76-2.24-5-5-5h30.021&#10;&#9;&#9;&#9;C390.22,52.45,392.46,54.69,392.46,57.45z"/><g><path style="fill: #ae6ad8" d="M356.4,183.26v27.69h-78.45v-27.69c0-21.67,17.57-39.23,39.23-39.23&#10;&#9;&#9;&#9;&#9;c10.83,0,20.64,4.39,27.73,11.49C352.01,162.62,356.4,172.42,356.4,183.26z"/><path style="fill: #975bbb" d="M356.402,183.26v27.69h-28.38v-27.69c0-10.84-4.39-20.64-11.49-27.74&#10;&#9;&#9;&#9;&#9;c-3.82-3.82-8.42-6.86-13.54-8.84c4.4-1.71,9.19-2.65,14.19-2.65c10.83,0,20.64,4.39,27.73,11.49&#10;&#9;&#9;&#9;&#9;C352.012,162.62,356.402,172.42,356.402,183.26z"/><path style="\r
            fill: none;\r
            stroke: #000000;\r
            stroke-width: 15;\r
            stroke-linecap: round;\r
            stroke-linejoin: round;\r
            stroke-miterlimit: 10;\r
          " d="&#10;&#9;&#9;&#9;&#9;M277.95,210.95v-27.69c0-21.67,17.57-39.23,39.23-39.23c10.83,0,20.64,4.39,27.73,11.49c7.1,7.1,11.49,16.9,11.49,27.74v27.69"/><g><circle style="fill: #f2eff2" cx="317.179" cy="125.438" r="25.456"/><circle style="\r
              fill: none;\r
              stroke: #000000;\r
              stroke-width: 15;\r
              stroke-linecap: round;\r
              stroke-linejoin: round;\r
              stroke-miterlimit: 10;\r
            " cx="317.179" cy="125.438" r="25.456"/></g></g><path style="fill: #23f1a8" d="M392.46,250.95v67.96c0,2.761-2.239,5-5,5h-82.812c-2.061,0-3.911-1.265-4.659-3.185l-26.474-67.96&#10;&#9;&#9;&#9;c-1.277-3.278,1.141-6.815,4.659-6.815H387.46C390.221,245.95,392.46,248.189,392.46,250.95z"/><path style="fill: #27e19d" d="M392.46,250.95v67.96c0,2.76-2.24,5-5,5h-30.021c2.76,0,5-2.24,5-5v-67.96c0-2.76-2.24-5-5-5&#10;&#9;&#9;&#9;h30.021C390.22,245.95,392.46,248.19,392.46,250.95z"/><path style="fill: #23f1a8" d="M322.184,358.91h65.276c2.761,0,5,2.239,5,5v90.64c0,2.761-2.239,5-5,5h-29.962&#10;&#9;&#9;&#9;c-2.061,0-3.911-1.265-4.659-3.185l-35.314-90.64C316.248,362.447,318.666,358.91,322.184,358.91z"/><path style="fill: #27e19d" d="M392.46,363.91v90.64c0,2.76-2.24,5-5,5h-30.021c2.76,0,5-2.24,5-5v-90.64c0-2.76-2.24-5-5-5&#10;&#9;&#9;&#9;h30.021C390.22,358.91,392.46,361.15,392.46,363.91z"/><path style="\r
          fill: none;\r
          stroke: #000000;\r
          stroke-width: 15;\r
          stroke-linecap: round;\r
          stroke-linejoin: round;\r
          stroke-miterlimit: 10;\r
        " d="&#10;&#9;&#9;&#9;M119.54,242.003V454.55c0,2.761,2.239,5,5,5h184.666c3.518,0,5.936-3.537,4.659-6.815l-154.704-397.1&#10;&#9;&#9;&#9;c-0.748-1.92-2.598-3.185-4.659-3.185H124.54c-2.761,0-5,2.239-5,5v151.391"/><path style="\r
          fill: none;\r
          stroke: #000000;\r
          stroke-width: 15;\r
          stroke-linecap: round;\r
          stroke-linejoin: round;\r
          stroke-miterlimit: 10;\r
        " d="&#10;&#9;&#9;&#9;M392.46,57.45v148.5c0,2.761-2.239,5-5,5H260.648c-2.061,0-3.911-1.265-4.659-3.185l-57.854-148.5&#10;&#9;&#9;&#9;c-1.277-3.278,1.141-6.815,4.659-6.815H387.46C390.221,52.45,392.46,54.689,392.46,57.45z"/><path style="\r
          fill: none;\r
          stroke: #000000;\r
          stroke-width: 15;\r
          stroke-linecap: round;\r
          stroke-linejoin: round;\r
          stroke-miterlimit: 10;\r
        " d="&#10;&#9;&#9;&#9;M306.627,245.95h-28.454c-3.518,0-5.936,3.537-4.659,6.815l26.474,67.96c0.748,1.92,2.598,3.185,4.659,3.185h82.812&#10;&#9;&#9;&#9;c2.761,0,5-2.239,5-5v-67.96c0-2.761-2.239-5-5-5h-47.67"/><path style="\r
          fill: none;\r
          stroke: #000000;\r
          stroke-width: 15;\r
          stroke-linecap: round;\r
          stroke-linejoin: round;\r
          stroke-miterlimit: 10;\r
        " d="&#10;&#9;&#9;&#9;M322.184,358.91h65.276c2.761,0,5,2.239,5,5v90.64c0,2.761-2.239,5-5,5h-29.962c-2.061,0-3.911-1.265-4.659-3.185l-35.314-90.64&#10;&#9;&#9;&#9;C316.248,362.447,318.666,358.91,322.184,358.91z"/></g><g><path style="fill: #fdef63" d="M268.77,409.35c0.01,0.12,0.01,0.24,0.01,0.36c0,5.75-7.18,8.61-11.12,4.24&#10;&#9;&#9;&#9;c-6.57-7.27-15.56-10.91-24.55-10.91c-8.99,0-17.99,3.64-24.55,10.91c-1.32,1.47-3.01,2.12-4.68,2.12c-3.38,0-6.64-2.7-6.43-6.72&#10;&#9;&#9;&#9;c0.03-0.58,0.04-1.15,0.04-1.72c0-18.8-15.76-33.97-34.76-33c-0.12,0.01-0.24,0.01-0.36,0.01c-5.75,0-8.61-7.18-4.24-11.12&#10;&#9;&#9;&#9;c7.27-6.56,10.91-15.56,10.91-24.55s-3.64-17.98-10.91-24.55c-1.47-1.32-2.12-3.01-2.12-4.67c0-3.38,2.7-6.64,6.72-6.44&#10;&#9;&#9;&#9;c0.58,0.03,1.15,0.04,1.72,0.04c18.8,0,33.97-15.76,33-34.75c-0.01-0.12-0.01-0.24-0.01-0.36c0-5.76,7.18-8.61,11.12-4.25&#10;&#9;&#9;&#9;c6.56,7.27,15.56,10.91,24.55,10.91c3.65,0,7.29-0.6,10.77-1.79l41.28,105.96C274.88,385.07,268.11,396.46,268.77,409.35z"/><path style="fill: #f3d730" d="M268.151,412.468c0.394-0.814,0.629-1.738,0.629-2.758c0-0.12,0-0.24-0.01-0.36&#10;&#9;&#9;&#9;c-0.66-12.89,6.11-24.28,16.39-30.28l-41.28-105.96c-3.48,1.19-7.12,1.79-10.77,1.79c-7.758,0-15.52-2.717-21.718-8.132&#10;&#9;&#9;&#9;L268.151,412.468z"/><path style="\r
          fill: none;\r
          stroke: #000000;\r
          stroke-width: 15;\r
          stroke-linecap: round;\r
          stroke-linejoin: round;\r
          stroke-miterlimit: 10;\r
        " d="&#10;&#9;&#9;&#9;M268.77,409.35c0.01,0.12,0.01,0.24,0.01,0.36c0,5.75-7.18,8.61-11.12,4.24c-6.57-7.27-15.56-10.91-24.55-10.91&#10;&#9;&#9;&#9;c-8.99,0-17.99,3.64-24.55,10.91c-1.32,1.47-3.01,2.12-4.68,2.12c-3.38,0-6.64-2.7-6.43-6.72c0.03-0.58,0.04-1.15,0.04-1.72&#10;&#9;&#9;&#9;c0-18.8-15.76-33.97-34.76-33c-0.12,0.01-0.24,0.01-0.36,0.01c-5.75,0-8.61-7.18-4.24-11.12c7.27-6.56,10.91-15.56,10.91-24.55&#10;&#9;&#9;&#9;s-3.64-17.98-10.91-24.55c-1.47-1.32-2.12-3.01-2.12-4.67c0-3.38,2.7-6.64,6.72-6.44c0.58,0.03,1.15,0.04,1.72,0.04&#10;&#9;&#9;&#9;c18.8,0,33.97-15.76,33-34.75c-0.01-0.12-0.01-0.24-0.01-0.36c0-5.76,7.18-8.61,11.12-4.25c6.56,7.27,15.56,10.91,24.55,10.91&#10;&#9;&#9;&#9;c3.65,0,7.29-0.6,10.77-1.79l41.28,105.96C274.88,385.07,268.11,396.46,268.77,409.35z"/></g><g><line style="\r
          fill: none;\r
          stroke: #000000;\r
          stroke-width: 15;\r
          stroke-linecap: round;\r
          stroke-linejoin: round;\r
          stroke-miterlimit: 10;\r
        " x1="230.156" y1="339.714" x2="230.156" y2="311.299"/><line style="\r
          fill: none;\r
          stroke: #000000;\r
          stroke-width: 15;\r
          stroke-linecap: round;\r
          stroke-linejoin: round;\r
          stroke-miterlimit: 10;\r
        " x1="230.156" y1="364.644" x2="230.156" y2="366.646"/></g><g><line style="\r
          fill: none;\r
          stroke: #000000;\r
          stroke-width: 15;\r
          stroke-linecap: round;\r
          stroke-linejoin: round;\r
          stroke-miterlimit: 10;\r
        " x1="240.429" y1="83.83" x2="258.124" y2="83.83"/><line style="\r
          fill: none;\r
          stroke: #000000;\r
          stroke-width: 15;\r
          stroke-linecap: round;\r
          stroke-linejoin: round;\r
          stroke-miterlimit: 10;\r
        " x1="248.276" y1="107.911" x2="265.97" y2="107.911"/></g></g></svg>`,R5=`<?xml version="1.0" encoding="UTF-8"?><svg version="1.1" id="svg3390" xml:space="preserve" width="682.66669" height="682.66669" viewBox="0 0 682.66669 682.66669" xmlns="http://www.w3.org/2000/svg"><defs id="defs3394"><clipPath clipPathUnits="userSpaceOnUse" id="clipPath3404"><path d="M 0,512 H 512 V 0 H 0 Z" id="path3402"/></clipPath></defs><g id="g3396" transform="matrix(1.3333333,0,0,-1.3333333,0,682.66667)"><g id="g3398"><g id="g3400" clip-path="url(#clipPath3404)"><g id="g3406" transform="translate(451.7344)"><path d="m 0,0 h -391.469 c -11.379,0 -20.603,9.225 -20.603,20.604 v 470.792 c 0,11.379 9.224,20.604 20.603,20.604 L 0,512 c 11.379,0 20.604,-9.225 20.604,-20.604 V 20.604 C 20.604,9.225 11.379,0 0,0" style="fill: #efe6e6; fill-opacity: 1; fill-rule: nonzero; stroke: none" id="path3408"/></g><g id="g3410" transform="translate(472.3376,41.2072)"><path d="m 0,0 c -216.202,0 -391.468,175.266 -391.468,391.468 v 79.325 h -20.604 c -11.379,0 -20.604,-9.225 -20.604,-20.604 V -20.604 c 0,-11.379 9.225,-20.603 20.604,-20.603 H -20.603 C -9.224,-41.207 0,-31.983 0,-20.604 Z" style="fill: #e2d7d7; fill-opacity: 1; fill-rule: nonzero; stroke: none" id="path3412"/></g><g id="g3414" transform="translate(235.3964,198.1382)"><path d="M 0,0 H 195.734 V 272.655 H 82.414 Z" style="fill: #ffffff; fill-opacity: 1; fill-rule: nonzero; stroke: none" id="path3416"/></g><g id="g3418" transform="translate(235.3964,198.1382)"><path d="M 0,0 H 195.734 V 272.655 H 82.414 Z" style="fill: #5ad6ff; fill-opacity: 1; fill-rule: nonzero; stroke: none" id="path3420"/></g><g id="g3422" transform="translate(80.8692,198.1382)"><path d="m 0,0 h 113.32 l 82.414,272.655 H 0 Z" style="fill: #f4e74d; fill-opacity: 1; fill-rule: nonzero; stroke: none" id="path3424"/></g><g id="g3426" transform="translate(80.8692,432.6757)"><path d="M 0,0 V -234.537 H 78.01 C 29.021,-169.169 0,-87.974 0,0" style="fill: #eedb00; fill-opacity: 1; fill-rule: nonzero; stroke: none" id="path3428"/></g><path d="M 431.131,41.207 H 80.869 v 115.724 h 350.262 z" style="fill: #b18cd9; fill-opacity: 1; fill-rule: nonzero; stroke: none" id="path3430"/><g id="g3432" transform="translate(194.475,156.931)"><path d="m 0,0 h -113.606 v -115.724 h 350.262 v 2.149 C 144.487,-103.933 61.838,-62.31 0,0" style="fill: #996acc; fill-opacity: 1; fill-rule: nonzero; stroke: none" id="path3434"/></g><g id="g3436" transform="translate(213.2632,94.3332)"><path d="m 0,0 c 0,-10.991 -11.188,-19.901 -24.99,-19.901 -13.801,0 -24.989,8.91 -24.989,19.901 0,10.991 11.188,19.9 24.989,19.9 C -11.188,19.9 0,10.991 0,0" style="fill: #ffffff; fill-opacity: 1; fill-rule: nonzero; stroke: none" id="path3438"/></g><g id="g3440" transform="translate(298.7368,94.3332)"><path d="m 0,0 c 0,-10.991 11.188,-19.901 24.99,-19.901 13.801,0 24.989,8.91 24.989,19.901 0,10.991 -11.188,19.9 -24.989,19.9 C 11.188,19.9 0,10.991 0,0" style="fill: #ffffff; fill-opacity: 1; fill-rule: nonzero; stroke: none" id="path3442"/></g><g id="g3444" transform="translate(202.8374,123.7057)"><path d="M 0,0 V -10.216" style="\r
              fill: none;\r
              stroke: #3d4751;\r
              stroke-width: 15;\r
              stroke-linecap: round;\r
              stroke-linejoin: round;\r
              stroke-miterlimit: 10;\r
              stroke-dasharray: none;\r
              stroke-opacity: 1;\r
            " id="path3446"/></g><g id="g3448" transform="translate(309.1625,123.7057)"><path d="M 0,0 V -10.216" style="\r
              fill: none;\r
              stroke: #3d4751;\r
              stroke-width: 15;\r
              stroke-linecap: round;\r
              stroke-linejoin: round;\r
              stroke-miterlimit: 10;\r
              stroke-dasharray: none;\r
              stroke-opacity: 1;\r
            " id="path3450"/></g><g id="g3452" transform="translate(241.984,113.7942)"><path d="m 0,0 c 3.408,-3.911 8.421,-6.385 14.016,-6.385 5.595,0 10.608,2.474 14.016,6.385" style="\r
              fill: none;\r
              stroke: #3d4751;\r
              stroke-width: 15;\r
              stroke-linecap: round;\r
              stroke-linejoin: round;\r
              stroke-miterlimit: 10;\r
              stroke-dasharray: none;\r
              stroke-opacity: 1;\r
            " id="path3454"/></g><g id="g3456" transform="translate(150.0629,447.8862)"><path d="m 0,0 33.436,22.907 h -102.63 v -161.294 l 21.382,72.58 59.96,-46.151 -25.363,71.287 75.636,-2.093 z" style="fill: #fd5c6f; fill-opacity: 1; fill-rule: nonzero; stroke: none" id="path3458"/></g><g id="g3460" transform="translate(80.8692,432.6757)"><path d="m 0,0 v -123.177 l 10.122,34.358 C 3.502,-60.282 0,-30.55 0,0" style="fill: #f6334c; fill-opacity: 1; fill-rule: nonzero; stroke: none" id="path3462"/></g><g id="g3464" transform="translate(431.1308,271.141)"><path d="m 0,0 -57.698,-44.41 24.406,68.598 -72.782,-2.014 60.066,41.15 -60.066,41.151 72.782,-2.014 -24.406,68.597 L 0,126.649 Z" style="fill: #ffffff; fill-opacity: 1; fill-rule: nonzero; stroke: none" id="path3466"/></g></g></g></g></svg>`,$5=`<?xml version="1.0" encoding="UTF-8"?><svg version="1.1" id="svg5007" xml:space="preserve" width="682.66669" height="682.66669" viewBox="0 0 682.66669 682.66669" xmlns="http://www.w3.org/2000/svg"><defs id="defs5011"><clipPath clipPathUnits="userSpaceOnUse" id="clipPath5021"><path d="M 0,512 H 512 V 0 H 0 Z" id="path5019"/></clipPath></defs><g id="g5013" transform="matrix(1.3333333,0,0,-1.3333333,0,682.66667)"><g id="g5015"><g id="g5017" clip-path="url(#clipPath5021)"><g id="g5023" transform="translate(446,7.5)"><path d="m 0,0 h -380 c -11.046,0 -20,8.954 -20,20 v 457 c 0,11.046 8.954,20 20,20 H 0 c 11.046,0 20,-8.954 20,-20 V 20 C 20,8.954 11.046,0 0,0" style="fill: #efe6e6; fill-opacity: 1; fill-rule: nonzero; stroke: none" id="path5025"/></g><g id="g5027" transform="translate(465.9996,47.5)"><path d="m 0,0 c -209.868,0 -380,170.132 -380,380 v 77 h -20 c -11.045,0 -20,-8.954 -20,-20 V -20 c 0,-11.046 8.955,-20 20,-20 h 380 c 11.046,0 20,8.954 20,20 z" style="fill: #e2d7d7; fill-opacity: 1; fill-rule: nonzero; stroke: none" id="path5029"/></g><g id="g5031" transform="translate(236,199.8333)"><path d="M 0,0 H 190 V 264.667 H 80 Z" style="fill: #ffffff; fill-opacity: 1; fill-rule: nonzero; stroke: none" id="path5033"/></g><g id="g5035" transform="translate(236,199.8333)"><path d="M 0,0 H 190 V 264.667 H 80 Z" style="fill: #5ad6ff; fill-opacity: 1; fill-rule: nonzero; stroke: none" id="path5037"/></g><g id="g5039" transform="translate(86,199.8333)"><path d="m 0,0 h 110 l 80,264.667 H 0 Z" style="fill: #f4e74d; fill-opacity: 1; fill-rule: nonzero; stroke: none" id="path5041"/></g><g id="g5043" transform="translate(86,427.4996)"><path d="M 0,0 V -227.666 H 75.725 C 28.171,-164.213 0,-85.397 0,0" style="fill: #eedb00; fill-opacity: 1; fill-rule: nonzero; stroke: none" id="path5045"/></g><path d="M 426,47.5 H 86 v 112.333 h 340 z" style="fill: #b18cd9; fill-opacity: 1; fill-rule: nonzero; stroke: none" id="path5047"/><g id="g5049" transform="translate(196.2775,159.8334)"><path d="m 0,0 h -110.278 v -112.333 h 340 v 2.085 C 140.254,-100.888 60.026,-60.484 0,0" style="fill: #996acc; fill-opacity: 1; fill-rule: nonzero; stroke: none" id="path5051"/></g><g id="g5053" transform="translate(214.5152,99.0695)"><path d="m 0,0 c 0,-10.669 -10.861,-19.318 -24.258,-19.318 -13.397,0 -24.257,8.649 -24.257,19.318 0,10.669 10.86,19.317 24.257,19.317 C -10.861,19.317 0,10.669 0,0" style="fill: #ffffff; fill-opacity: 1; fill-rule: nonzero; stroke: none" id="path5055"/></g><g id="g5057" transform="translate(297.4848,99.0695)"><path d="m 0,0 c 0,-10.669 10.861,-19.318 24.258,-19.318 13.397,0 24.257,8.649 24.257,19.318 0,10.669 -10.86,19.317 -24.257,19.317 C 10.861,19.317 0,10.669 0,0" style="fill: #ffffff; fill-opacity: 1; fill-rule: nonzero; stroke: none" id="path5059"/></g><g id="g5061" transform="translate(204.3949,127.5815)"><path d="M 0,0 V -9.916" style="\r
              fill: none;\r
              stroke: #000000;\r
              stroke-width: 15;\r
              stroke-linecap: round;\r
              stroke-linejoin: round;\r
              stroke-miterlimit: 10;\r
              stroke-dasharray: none;\r
              stroke-opacity: 1;\r
            " id="path5063"/></g><g id="g5065" transform="translate(307.605,127.5815)"><path d="M 0,0 V -9.916" style="\r
              fill: none;\r
              stroke: #000000;\r
              stroke-width: 15;\r
              stroke-linecap: round;\r
              stroke-linejoin: round;\r
              stroke-miterlimit: 10;\r
              stroke-dasharray: none;\r
              stroke-opacity: 1;\r
            " id="path5067"/></g><g id="g5069" transform="translate(242.3946,117.9604)"><path d="m 0,0 c 3.308,-3.796 8.175,-6.198 13.605,-6.198 5.431,0 10.298,2.402 13.606,6.198" style="\r
              fill: none;\r
              stroke: #000000;\r
              stroke-width: 15;\r
              stroke-linecap: round;\r
              stroke-linejoin: round;\r
              stroke-miterlimit: 10;\r
              stroke-dasharray: none;\r
              stroke-opacity: 1;\r
            " id="path5071"/></g><g id="g5073" transform="translate(153.1665,442.2645)"><path d="m 0,0 32.456,22.235 h -99.623 v -156.568 l 20.756,70.454 58.203,-44.799 -24.62,69.199 73.42,-2.032 z" style="fill: #fd5c6f; fill-opacity: 1; fill-rule: nonzero; stroke: none" id="path5075"/></g><g id="g5077" transform="translate(86,427.4996)"><path d="m 0,0 v -119.568 l 9.825,33.351 C 3.399,-58.516 0,-29.655 0,0" style="fill: #f6334c; fill-opacity: 1; fill-rule: nonzero; stroke: none" id="path5079"/></g><g id="g5081" transform="translate(426,270.6974)"><path d="m 0,0 -56.008,-43.108 23.692,66.587 -70.65,-1.955 58.306,39.945 -58.306,39.945 70.65,-1.955 -23.692,66.588 L 0,122.939 Z" style="fill: #ffffff; fill-opacity: 1; fill-rule: nonzero; stroke: none" id="path5083"/></g><g id="g5085" transform="translate(446,7.5)"><path d="m 0,0 h -380 c -11.046,0 -20,8.954 -20,20 v 457 c 0,11.046 8.954,20 20,20 H 0 c 11.046,0 20,-8.954 20,-20 V 20 C 20,8.954 11.046,0 0,0 Z" style="\r
              fill: none;\r
              stroke: #000000;\r
              stroke-width: 15;\r
              stroke-linecap: round;\r
              stroke-linejoin: round;\r
              stroke-miterlimit: 10;\r
              stroke-dasharray: none;\r
              stroke-opacity: 1;\r
            " id="path5087"/></g><g id="g5089" transform="translate(426,346.167)"><path d="m 0,0 v 118.333 h -110 l -80,-264.667 H 0 V -28" style="\r
              fill: none;\r
              stroke: #000000;\r
              stroke-width: 15;\r
              stroke-linecap: round;\r
              stroke-linejoin: round;\r
              stroke-miterlimit: 10;\r
              stroke-dasharray: none;\r
              stroke-opacity: 1;\r
            " id="path5091"/></g><g id="g5093" transform="translate(86,199.8333)"><path d="m 0,0 h 110 l 80,264.667 H 0 Z" style="\r
              fill: none;\r
              stroke: #000000;\r
              stroke-width: 15;\r
              stroke-linecap: round;\r
              stroke-linejoin: round;\r
              stroke-miterlimit: 10;\r
              stroke-dasharray: none;\r
              stroke-opacity: 1;\r
            " id="path5095"/></g><g id="g5097" transform="translate(154.0172,159.8334)"><path d="m 0,0 h 271.983 v -112.333 h -340 V 0 H -28" style="\r
              fill: none;\r
              stroke: #000000;\r
              stroke-width: 15;\r
              stroke-linecap: round;\r
              stroke-linejoin: round;\r
              stroke-miterlimit: 10;\r
              stroke-dasharray: none;\r
              stroke-opacity: 1;\r
            " id="path5099"/></g><g id="g5101" transform="translate(86,307.9314)"><path d="m 0,0 20.756,70.454 58.203,-44.799 -24.62,69.199 73.419,-2.032 -60.591,41.511 32.455,22.236" style="\r
              fill: none;\r
              stroke: #000000;\r
              stroke-width: 15;\r
              stroke-linecap: round;\r
              stroke-linejoin: round;\r
              stroke-miterlimit: 10;\r
              stroke-dasharray: none;\r
              stroke-opacity: 1;\r
            " id="path5103"/></g><g id="g5105" transform="translate(426,270.6974)"><path d="m 0,0 -56.008,-43.108 23.692,66.587 -70.65,-1.955 58.306,39.945 -58.306,39.945 70.65,-1.955 -23.692,66.588 L 0,122.939" style="\r
              fill: none;\r
              stroke: #000000;\r
              stroke-width: 15;\r
              stroke-linecap: round;\r
              stroke-linejoin: round;\r
              stroke-miterlimit: 10;\r
              stroke-dasharray: none;\r
              stroke-opacity: 1;\r
            " id="path5107"/></g></g></g></g></svg>`,D5='<svg id="Capa_1" enable-background="new 0 0 512 512" height="512" viewBox="0 0 512 512" width="512" xmlns="http://www.w3.org/2000/svg"><g><g><g><path d="m427.508 512h-343.02c-5.69 0-10.302-4.612-10.302-10.302v-491.396c0-5.69 4.612-10.302 10.302-10.302h343.02c5.69 0 10.302 4.612 10.302 10.302v491.396c-.001 5.69-4.613 10.302-10.302 10.302z" fill="#f2eff2"/></g></g><path d="m427.512 0h-41.238c5.687 0 10.302 4.615 10.302 10.302v36.12l-18.016 49.462 18.016 36.952v51.701l-13.787 87.003 13.787 55.974v51.669l-18.016 52.406 18.016 34.008v36.1c0 5.687-4.615 10.302-10.302 10.302h41.238c5.687 0 10.302-4.615 10.302-10.302v-491.395c0-5.687-4.615-10.302-10.302-10.302z" fill="#e1dde1"/><path d="m396.6 46.36v86.52c0 2.85-2.31 5.15-5.15 5.15h-110.11l-22.53-48.41 22.53-48.41h110.11c2.84 0 5.15 2.3 5.15 5.15z" fill="#3ad1e0"/><path d="m396.599 46.358v86.525c0 2.843-2.308 5.151-5.151 5.151h-30.926c2.843 0 5.151-2.308 5.151-5.151v-86.525c0-2.843-2.308-5.151-5.151-5.151h30.926c2.844 0 5.151 2.308 5.151 5.151z" fill="#20bfd5"/><path d="m281.34 41.207h-39.904c-2.845 0-5.151 2.306-5.151 5.151v86.525c0 2.845 2.306 5.151 5.151 5.151h39.904z" fill="#23f1a8"/><path d="m304.73 470.79h-77.71l-39.22-20.29-39.23 20.29h-28.03c-2.84 0-5.15-2.3-5.15-5.15v-86.52c0-2.85 2.31-5.15 5.15-5.15h128.92c1.76 0 3.4.89 4.34 2.37l55.27 86.53c2.19 3.43-.27 7.92-4.34 7.92z" fill="#23f1a8"/><g><path d="m227.019 443.104v27.689h-78.446v-27.689c0-21.669 17.569-39.228 39.228-39.228 10.83 0 20.639 4.39 27.729 11.489 7.099 7.1 11.489 16.899 11.489 27.739z" fill="#ae6ad8"/><path d="m227.021 443.101v27.691h-29.061v-27.691c0-10.838-4.389-20.634-11.486-27.732-3.729-3.74-8.211-6.727-13.207-8.715 4.492-1.793 9.406-2.782 14.536-2.782 10.827 0 20.635 4.389 27.732 11.497 7.097 7.098 11.486 16.895 11.486 27.732z" fill="#975bbb"/></g><path d="m304.728 470.793h-30.926c4.069 0 6.531-4.492 4.347-7.922l-55.269-86.525c-.948-1.483-2.586-2.38-4.347-2.38h30.926c1.762 0 3.4.896 4.347 2.38l55.269 86.525c2.184 3.43-.278 7.922-4.347 7.922z" fill="#27e19d"/><path d="m391.448 373.966h-81.106c-4.068 0-6.531 4.495-4.341 7.924l55.269 86.525c.946 1.482 2.583 2.378 4.341 2.378h25.837c2.845 0 5.151-2.306 5.151-5.151v-86.525c0-2.845-2.306-5.151-5.151-5.151z" fill="#ae6ad8"/><path d="m396.599 379.117v86.525c0 2.843-2.308 5.151-5.151 5.151h-25.837c-.907 0-1.772-.237-2.534-.68 1.556-.886 2.596-2.555 2.596-4.471v-86.525c0-2.843-2.308-5.151-5.151-5.151h30.926c2.844 0 5.151 2.308 5.151 5.151z" fill="#975bbb"/><g><path d="m195.602 46.358v86.525c0 2.845-2.306 5.151-5.151 5.151h-69.91c-2.845 0-5.151-2.306-5.151-5.151v-86.525c0-2.845 2.306-5.151 5.151-5.151h69.91c2.845 0 5.151 2.306 5.151 5.151z" fill="#3ad1e0"/><path d="m195.6 46.358v86.525c0 2.843-2.308 5.151-5.151 5.151h-30.926c2.843 0 5.151-2.308 5.151-5.151v-86.525c0-2.843-2.308-5.151-5.151-5.151h30.926c2.844 0 5.151 2.308 5.151 5.151z" fill="#20bfd5"/></g><g><path d="m396.6 184.39v143.22c0 2.84-2.31 5.15-5.15 5.15h-30.93l-104.53-27.53-104.52 27.53h-30.93c-2.84 0-5.15-2.31-5.15-5.15v-143.22c0-2.84 2.31-5.15 5.15-5.15h47.77l87.68 16.15 87.69-16.15h47.77c2.84 0 5.15 2.31 5.15 5.15z" fill="#fb54b6"/></g><path d="m151.473 332.759c0-57.729 46.798-104.527 104.527-104.527s104.527 46.798 104.527 104.527z" fill="#fb9927"/><path d="m360.522 332.759h-35.397c0-51.694-37.519-94.612-86.824-103.028 5.748-.979 11.662-1.494 17.699-1.494 57.731 0 104.522 46.79 104.522 104.522z" fill="#f98824"/><g><path d="m396.599 184.392v143.216c0 2.843-2.308 5.151-5.151 5.151h-30.926c2.843 0 5.151-2.308 5.151-5.151v-143.216c0-2.843-2.308-5.151-5.151-5.151h30.926c2.844 0 5.151 2.308 5.151 5.151z" fill="#fb33a8"/></g><g><g><path d="m345.43 247.027c-.144 0-.299 0-.453-.01-24.024-1.226-43.947 17.946-43.947 41.722 0 .721.021 1.442.051 2.174.268 5.079-3.853 8.489-8.128 8.489-2.112 0-4.244-.814-5.913-2.678-8.293-9.189-19.676-13.794-31.039-13.794s-22.746 4.605-31.039 13.794c-1.669 1.865-3.801 2.678-5.913 2.678-4.275 0-8.396-3.41-8.128-8.489.031-.731.041-1.453.041-2.174 0-23.777-19.924-42.948-43.937-41.722-.155.01-.309.01-.464.01-7.263 0-10.879-9.076-5.357-14.062 9.189-8.293 13.794-19.666 13.794-31.039 0-7.912-2.225-15.813-6.686-22.685h175.378c-4.461 6.871-6.686 14.773-6.686 22.685 0 11.373 4.605 22.746 13.794 31.039 5.521 4.986 1.905 14.062-5.368 14.062z" fill="#fdef63"/><g><g id="XMLID_00000127012381744132405410000009872483291948348836_"><path d="m280.138 231.696c-4.268 0-7.726-3.459-7.726-7.726v-.107c0-4.267 3.459-7.726 7.726-7.726s7.726 3.459 7.726 7.726v.107c0 4.267-3.459 7.726-7.726 7.726z" fill="#554e55"/></g><g id="XMLID_00000080918978500845250090000017315552773041050031_"><path d="m256 231.696c-4.267 0-7.726-3.459-7.726-7.726v-.107c0-4.267 3.459-7.726 7.726-7.726 4.268 0 7.726 3.459 7.726 7.726v.107c0 4.267-3.458 7.726-7.726 7.726z" fill="#554e55"/></g><g id="XMLID_00000140711681861242238370000008769002181148908969_"><path d="m231.862 231.696c-4.267 0-7.726-3.459-7.726-7.726v-.107c0-4.267 3.459-7.726 7.726-7.726s7.726 3.459 7.726 7.726v.107c.001 4.267-3.459 7.726-7.726 7.726z" fill="#554e55"/></g></g><path d="m345.43 247.037c-.155 0-.299 0-.443-.021-24.034-1.226-43.948 17.956-43.948 41.722 0 .721.01 1.432.052 2.174.258 5.079-3.863 8.499-8.128 8.499-2.122 0-4.255-.824-5.924-2.689-6.954-7.685-16.05-12.167-25.507-13.423 29.968-14.804 50.582-45.678 50.582-81.364 0-7.84-.999-15.442-2.864-22.695h34.429c-4.45 6.871-6.676 14.783-6.676 22.685 0 11.373 4.605 22.757 13.784 31.05 5.532 4.966 1.926 14.062-5.357 14.062z" fill="#f3d730"/></g></g><g><g><g><circle cx="187.8" cy="385.284" fill="#d8b2ec" r="25.455"/></g></g></g><g><g id="XMLID_00000028301319025648580530000009457246182494066313_"><path d="m316.443 111.45c-4.258 0-7.714-3.445-7.726-7.705-.012-4.267 3.438-7.736 7.705-7.747l41.222-.114h.021c4.258 0 7.714 3.445 7.726 7.705.012 4.267-3.438 7.736-7.705 7.747l-41.222.114c-.007 0-.014 0-.021 0z" fill="#f2eff2"/></g><g><path d="m357.665 83.243h-21.761c-4.268 0-7.726-3.459-7.726-7.726s3.459-7.726 7.726-7.726h21.761c4.268 0 7.726 3.459 7.726 7.726s-3.458 7.726-7.726 7.726z" fill="#f2eff2"/></g></g></g></svg>',z5=`<?xml version="1.0" encoding="UTF-8"?><svg xmlns="http://www.w3.org/2000/svg" version="1.1" id="Capa_1" x="0px" y="0px" viewBox="0 0 512 512" xml:space="preserve" width="512" height="512"><g><g><g><path style="fill: #f2eff2" d="M422.485,504.5H89.515c-5.523,0-10-4.477-10-10v-477c0-5.523,4.477-10,10-10h332.971&#10;&#9;&#9;&#9;&#9;c5.523,0,10,4.477,10,10v477C432.485,500.023,428.008,504.5,422.485,504.5z"/></g></g><g><g><path style="fill: #e1dde1" d="M432.49,17.5v477c0,5.52-4.48,10-10,10h-40.03c5.52,0,10-4.48,10-10v-477c0-5.52-4.48-10-10-10&#10;&#9;&#9;&#9;&#9;h40.03C428.01,7.5,432.49,11.98,432.49,17.5z"/></g></g><g><path style="\r
          fill: none;\r
          stroke: #000000;\r
          stroke-width: 15;\r
          stroke-linecap: round;\r
          stroke-linejoin: round;\r
          stroke-miterlimit: 10;\r
        " d="&#10;&#9;&#9;&#9;M158.639,7.5H89.515c-5.523,0-10,4.477-10,10v477c0,5.523,4.477,10,10,10h332.971c5.523,0,10-4.477,10-10v-477&#10;&#9;&#9;&#9;c0-5.523-4.477-10-10-10H191.801"/></g><path style="fill: #3ad1e0" d="M392.482,52.5v83.99c0,2.761-2.239,5-5,5H241.866c-2.761,0-5-2.239-5-5V52.5c0-2.761,2.239-5,5-5&#10;&#9;&#9;h145.617C390.244,47.5,392.482,49.739,392.482,52.5z"/><path style="fill: #20bfd5" d="M392.482,52.5v83.99c0,2.76-2.24,5-5,5h-30.02c2.76,0,5-2.24,5-5V52.5c0-2.76-2.24-5-5-5h30.02&#10;&#9;&#9;C390.242,47.5,392.482,49.74,392.482,52.5z"/><path style="fill: #26d192" d="M280.6,47.5h-38.735c-2.761,0-5,2.239-5,5v83.99c0,2.761,2.239,5,5,5H280.6V47.5z"/><line style="\r
        fill: none;\r
        stroke: #000000;\r
        stroke-width: 15;\r
        stroke-linecap: round;\r
        stroke-linejoin: round;\r
        stroke-miterlimit: 10;\r
      " x1="280.6" y1="141.49" x2="280.6" y2="47.5"/><path style="fill: #23f1a8" d="M124.512,370.51h125.143c1.706,0,3.295,0.87,4.214,2.308l53.65,83.99&#10;&#9;&#9;c2.126,3.328-0.264,7.692-4.214,7.692H124.512c-2.761,0-5-2.239-5-5v-83.99C119.512,372.749,121.751,370.51,124.512,370.51z"/><g><path style="fill: #ae6ad8" d="M227.87,437.622V464.5h-76.148v-26.878c0-21.034,17.054-38.079,38.079-38.079&#10;&#9;&#9;&#9;c10.512,0,20.034,4.261,26.916,11.153C223.609,417.588,227.87,427.1,227.87,437.622z"/><path style="fill: #975bbb" d="M227.872,437.62v26.88h-28.21v-26.88c0-10.52-4.26-20.03-11.15-26.92&#10;&#9;&#9;&#9;c-3.62-3.63-7.97-6.53-12.82-8.46c4.36-1.74,9.13-2.7,14.11-2.7c10.51,0,20.03,4.26,26.92,11.16&#10;&#9;&#9;&#9;C223.612,417.59,227.872,427.1,227.872,437.62z"/><path style="\r
          fill: none;\r
          stroke: #000000;\r
          stroke-width: 15;\r
          stroke-linecap: round;\r
          stroke-linejoin: round;\r
          stroke-miterlimit: 10;\r
        " d="&#10;&#9;&#9;&#9;M151.722,464.5v-26.878c0-21.034,17.054-38.079,38.079-38.079c10.512,0,20.034,4.261,26.916,11.153&#10;&#9;&#9;&#9;c6.892,6.892,11.153,16.404,11.153,26.926V464.5"/></g><path style="fill: #27e19d" d="M303.302,464.5h-30.02c3.95,0,6.34-4.36,4.22-7.69l-53.65-83.99c-0.92-1.44-2.51-2.31-4.22-2.31&#10;&#9;&#9;h30.02c1.71,0,3.3,0.87,4.22,2.31l53.65,83.99C309.642,460.14,307.252,464.5,303.302,464.5z"/><path style="fill: #ae6ad8" d="M387.482,370.51h-78.73c-3.949,0-6.34,4.363-4.214,7.692l53.65,83.99&#10;&#9;&#9;c0.919,1.438,2.507,2.308,4.214,2.308h25.08c2.761,0,5-2.239,5-5v-83.99C392.482,372.749,390.244,370.51,387.482,370.51z"/><path style="fill: #975bbb" d="M392.482,375.51v83.99c0,2.76-2.24,5-5,5h-25.08c-0.88,0-1.72-0.23-2.46-0.66&#10;&#9;&#9;c1.51-0.86,2.52-2.48,2.52-4.34v-83.99c0-2.76-2.24-5-5-5h30.02C390.242,370.51,392.482,372.75,392.482,375.51z"/><path style="\r
        fill: none;\r
        stroke: #000000;\r
        stroke-width: 15;\r
        stroke-linecap: round;\r
        stroke-linejoin: round;\r
        stroke-miterlimit: 10;\r
      " d="&#10;&#9;&#9;M392.482,52.5v83.99c0,2.761-2.239,5-5,5H241.866c-2.761,0-5-2.239-5-5V52.5c0-2.761,2.239-5,5-5h145.617&#10;&#9;&#9;C390.244,47.5,392.482,49.739,392.482,52.5z"/><g><path style="fill: #3ad1e0" d="M197.374,52.5v83.99c0,2.761-2.239,5-5,5h-67.862c-2.761,0-5-2.239-5-5V52.5c0-2.761,2.239-5,5-5&#10;&#9;&#9;&#9;h67.862C195.135,47.5,197.374,49.739,197.374,52.5z"/><path style="fill: #20bfd5" d="M197.372,52.5v83.99c0,2.76-2.24,5-5,5h-30.02c2.76,0,5-2.24,5-5V52.5c0-2.76-2.24-5-5-5h30.02&#10;&#9;&#9;&#9;C195.132,47.5,197.372,49.74,197.372,52.5z"/><path style="\r
          fill: none;\r
          stroke: #000000;\r
          stroke-width: 15;\r
          stroke-linecap: round;\r
          stroke-linejoin: round;\r
          stroke-miterlimit: 10;\r
        " d="&#10;&#9;&#9;&#9;M197.374,52.5v83.99c0,2.761-2.239,5-5,5h-67.862c-2.761,0-5-2.239-5-5V52.5c0-2.761,2.239-5,5-5h67.862&#10;&#9;&#9;&#9;C195.135,47.5,197.374,49.739,197.374,52.5z"/></g><g><path style="fill: #fb54b6" d="M124.512,181.49h262.97c2.761,0,5,2.239,5,5v139.02c0,2.761-2.239,5-5,5h-262.97&#10;&#9;&#9;&#9;c-2.761,0-5-2.239-5-5V186.49C119.512,183.729,121.751,181.49,124.512,181.49z"/></g><path style="fill: #fb9927" d="M154.537,330.51c0-56.038,45.427-101.465,101.465-101.465s101.465,45.427,101.465,101.465H154.537z"/><path style="fill: #f98824" d="M357.462,330.51h-34.36c0-50.18-36.42-91.84-84.28-100.01c5.58-0.95,11.32-1.45,17.18-1.45&#10;&#9;&#9;C312.042,229.05,357.462,274.47,357.462,330.51z"/><path style="\r
        fill: none;\r
        stroke: #000000;\r
        stroke-width: 15;\r
        stroke-linecap: round;\r
        stroke-linejoin: round;\r
        stroke-miterlimit: 10;\r
      " d="&#10;&#9;&#9;M154.537,330.51c0-56.038,45.427-101.465,101.465-101.465s101.465,45.427,101.465,101.465"/><g><path style="fill: #fb33a8" d="M392.482,186.49v139.02c0,2.76-2.24,5-5,5h-30.02c2.76,0,5-2.24,5-5V186.49c0-2.76-2.24-5-5-5&#10;&#9;&#9;&#9;h30.02C390.242,181.49,392.482,183.73,392.482,186.49z"/></g><g><g><path style="fill: #fdef63" d="M342.812,247.29c-0.14,0-0.29,0-0.44-0.01c-23.32-1.19-42.66,17.42-42.66,40.5&#10;&#9;&#9;&#9;&#9;c0,0.7,0.02,1.4,0.05,2.11c0.26,4.93-3.74,8.24-7.89,8.24c-2.05,0-4.12-0.79-5.74-2.6c-8.05-8.92-19.1-13.39-30.13-13.39&#10;&#9;&#9;&#9;&#9;s-22.08,4.47-30.13,13.39c-1.62,1.81-3.69,2.6-5.74,2.6c-4.15,0-8.15-3.31-7.89-8.24c0.03-0.71,0.04-1.41,0.04-2.11&#10;&#9;&#9;&#9;&#9;c0-23.08-19.34-41.69-42.65-40.5c-0.15,0.01-0.3,0.01-0.45,0.01c-7.05,0-10.56-8.81-5.2-13.65c8.92-8.05,13.39-19.09,13.39-30.13&#10;&#9;&#9;&#9;&#9;c0-7.68-2.16-15.35-6.49-22.02h170.24c-4.33,6.67-6.49,14.34-6.49,22.02c0,11.04,4.47,22.08,13.39,30.13&#10;&#9;&#9;&#9;&#9;C353.382,238.48,349.872,247.29,342.812,247.29z"/><g><line id="XMLID_00000127012381744132405410000009872483291948348836_" style="\r
              fill: none;\r
              stroke: #000000;\r
              stroke-width: 15;\r
              stroke-linecap: round;\r
              stroke-linejoin: round;\r
              stroke-miterlimit: 10;\r
            " x1="279.433" y1="224.908" x2="279.433" y2="224.805"/><line id="XMLID_00000080918978500845250090000017315552773041050031_" style="\r
              fill: none;\r
              stroke: #000000;\r
              stroke-width: 15;\r
              stroke-linecap: round;\r
              stroke-linejoin: round;\r
              stroke-miterlimit: 10;\r
            " x1="256.002" y1="224.908" x2="256.002" y2="224.805"/><line id="XMLID_00000140711681861242238370000008769002181148908969_" style="\r
              fill: none;\r
              stroke: #000000;\r
              stroke-width: 15;\r
              stroke-linecap: round;\r
              stroke-linejoin: round;\r
              stroke-miterlimit: 10;\r
            " x1="232.572" y1="224.908" x2="232.572" y2="224.805"/></g><path style="fill: #f3d730" d="M342.812,247.3c-0.15,0-0.29,0-0.43-0.02c-23.33-1.19-42.66,17.43-42.66,40.5&#10;&#9;&#9;&#9;&#9;c0,0.7,0.01,1.39,0.05,2.11c0.25,4.93-3.75,8.25-7.89,8.25c-2.06,0-4.13-0.8-5.75-2.61c-6.75-7.46-15.58-11.81-24.76-13.03&#10;&#9;&#9;&#9;&#9;c29.09-14.37,49.1-44.34,49.1-78.98c0-7.61-0.97-14.99-2.78-22.03h33.42c-4.32,6.67-6.48,14.35-6.48,22.02&#10;&#9;&#9;&#9;&#9;c0,11.04,4.47,22.09,13.38,30.14C353.382,238.47,349.882,247.3,342.812,247.3z"/></g><path style="\r
          fill: none;\r
          stroke: #000000;\r
          stroke-width: 15;\r
          stroke-linecap: round;\r
          stroke-linejoin: round;\r
          stroke-miterlimit: 10;\r
        " d="&#10;&#9;&#9;&#9;M341.122,181.49c-4.33,6.67-6.49,14.34-6.49,22.02c0,11.04,4.47,22.08,13.39,30.13c5.36,4.84,1.85,13.65-5.21,13.65&#10;&#9;&#9;&#9;c-0.14,0-0.29,0-0.44-0.01c-23.32-1.19-42.66,17.42-42.66,40.5c0,0.7,0.02,1.4,0.05,2.11c0.26,4.93-3.74,8.24-7.89,8.24&#10;&#9;&#9;&#9;c-2.05,0-4.12-0.79-5.74-2.6c-8.05-8.92-19.1-13.39-30.13-13.39s-22.08,4.47-30.13,13.39c-1.62,1.81-3.69,2.6-5.74,2.6&#10;&#9;&#9;&#9;c-4.15,0-8.15-3.31-7.89-8.24c0.03-0.71,0.04-1.41,0.04-2.11c0-23.08-19.34-41.69-42.65-40.5c-0.15,0.01-0.3,0.01-0.45,0.01&#10;&#9;&#9;&#9;c-7.05,0-10.56-8.81-5.2-13.65c8.92-8.05,13.39-19.09,13.39-30.13c0-7.68-2.16-15.35-6.49-22.02"/></g><g><path style="\r
          fill: none;\r
          stroke: #000000;\r
          stroke-width: 15;\r
          stroke-linecap: round;\r
          stroke-linejoin: round;\r
          stroke-miterlimit: 10;\r
        " d="&#10;&#9;&#9;&#9;M208.726,181.49h-84.213c-2.761,0-5,2.239-5,5v139.02c0,2.761,2.239,5,5,5h262.97c2.761,0,5-2.239,5-5V186.49c0-2.761-2.239-5-5-5&#10;&#9;&#9;&#9;H241.888"/></g><path style="\r
        fill: none;\r
        stroke: #000000;\r
        stroke-width: 15;\r
        stroke-linecap: round;\r
        stroke-linejoin: round;\r
        stroke-miterlimit: 10;\r
      " d="&#10;&#9;&#9;M124.512,370.51h125.143c1.706,0,3.295,0.87,4.214,2.308l53.65,83.99c2.126,3.328-0.264,7.692-4.214,7.692H124.512&#10;&#9;&#9;c-2.761,0-5-2.239-5-5v-83.99C119.512,372.749,121.751,370.51,124.512,370.51z"/><path style="\r
        fill: none;\r
        stroke: #000000;\r
        stroke-width: 15;\r
        stroke-linecap: round;\r
        stroke-linejoin: round;\r
        stroke-miterlimit: 10;\r
      " d="&#10;&#9;&#9;M392.482,397.976V375.51c0-2.761-2.239-5-5-5h-78.73c-3.949,0-6.34,4.363-4.214,7.692l53.65,83.99&#10;&#9;&#9;c0.919,1.438,2.507,2.308,4.214,2.308h25.08c2.761,0,5-2.239,5-5v-28.362"/><g><g><g><circle style="fill: #d8b2ec" cx="189.8" cy="381.497" r="24.709"/><circle style="\r
              fill: none;\r
              stroke: #000000;\r
              stroke-width: 15;\r
              stroke-linecap: round;\r
              stroke-linejoin: round;\r
              stroke-miterlimit: 10;\r
            " cx="189.8" cy="381.497" r="24.709"/></g></g></g><g><line id="XMLID_00000028301319025648580530000009457246182494066313_" style="\r
          fill: none;\r
          stroke: #000000;\r
          stroke-width: 15;\r
          stroke-linecap: round;\r
          stroke-linejoin: round;\r
          stroke-miterlimit: 10;\r
        " x1="314.674" y1="108.185" x2="354.689" y2="108.075"/><line style="\r
          fill: none;\r
          stroke: #000000;\r
          stroke-width: 15;\r
          stroke-linecap: round;\r
          stroke-linejoin: round;\r
          stroke-miterlimit: 10;\r
        " x1="333.566" y1="80.805" x2="354.689" y2="80.805"/></g></g></svg>`,B5='<svg xmlns="http://www.w3.org/2000/svg" class="icon icon-tabler icon-tabler-category" width="24" height="24" viewBox="0 0 24 24" stroke-width="2" stroke="currentColor" fill="none" stroke-linecap="round" stroke-linejoin="round"><path stroke="none" d="M0 0h24v24H0z" fill="none"/><path d="M4 4h6v6h-6z"/><path d="M14 4h6v6h-6z"/><path d="M4 14h6v6h-6z"/><path d="M17 17m-3 0a3 3 0 1 0 6 0a3 3 0 1 0 -6 0"/></svg>',N5='<svg xmlns="http://www.w3.org/2000/svg" class="icon icon-tabler icon-tabler-check" width="24" height="24" viewBox="0 0 24 24" stroke-width="2" stroke="currentColor" fill="none" stroke-linecap="round" stroke-linejoin="round"><path stroke="none" d="M0 0h24v24H0z" fill="none"/><path d="M5 12l5 5l10 -10"/></svg>',H5='<svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" class="icon icon-tabler icons-tabler-outline icon-tabler-chevron-left"><path stroke="none" d="M0 0h24v24H0z" fill="none"/><path d="M15 6l-6 6l6 6"/></svg>',F5='<svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" class="icon icon-tabler icons-tabler-outline icon-tabler-chevron-right"><path stroke="none" d="M0 0h24v24H0z" fill="none"/><path d="M9 6l6 6l-6 6"/></svg>',G5='<svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" class="icon icon-tabler icons-tabler-outline icon-tabler-circle-check"><path stroke="none" d="M0 0h24v24H0z" fill="none"/><path d="M12 12m-9 0a9 9 0 1 0 18 0a9 9 0 1 0 -18 0"/><path d="M9 12l2 2l4 -4"/></svg>',U5='<svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" class="icon icon-tabler icons-tabler-outline icon-tabler-circle-x"><path stroke="none" d="M0 0h24v24H0z" fill="none"/><path d="M12 12m-9 0a9 9 0 1 0 18 0a9 9 0 1 0 -18 0"/><path d="M10 10l4 4m0 -4l-4 4"/></svg>',W5=`<svg xmlns="http://www.w3.org/2000/svg" class="icon icon-tabler icon-tabler-device-desktop" width="24" height="24" viewBox="0 0 24 24" stroke-width="2" stroke="currentColor" fill="none" stroke-linecap="round" stroke-linejoin="round"><path stroke="none" d="M0 0h24v24H0z" fill="none"/><path d="M3 5a1 1 0 0 1 1 -1h16a1 1 0 0 1 1 1v10a1 1 0 0 1 -1 1h-16a1 1 0 0 1 -1 -1z"/><path d="M7 20h10"/><path d="M9 16v4"/><path d="M15 16v4"/></svg>\r
`,V5='<svg xmlns="http://www.w3.org/2000/svg" class="icon icon-tabler icon-tabler-device-floppy" width="24" height="24" viewBox="0 0 24 24" stroke-width="2" stroke="currentColor" fill="none" stroke-linecap="round" stroke-linejoin="round"><path stroke="none" d="M0 0h24v24H0z" fill="none"/><path d="M6 4h10l4 4v10a2 2 0 0 1 -2 2h-12a2 2 0 0 1 -2 -2v-12a2 2 0 0 1 2 -2"/><path d="M12 14m-2 0a2 2 0 1 0 4 0a2 2 0 1 0 -4 0"/><path d="M14 4l0 4l-6 0l0 -4"/></svg>',Z5=`<svg xmlns="http://www.w3.org/2000/svg" class="icon icon-tabler icon-tabler-device-mobile" width="24" height="24" viewBox="0 0 24 24" stroke-width="2" stroke="currentColor" fill="none" stroke-linecap="round" stroke-linejoin="round"><path stroke="none" d="M0 0h24v24H0z" fill="none"/><path d="M6 5a2 2 0 0 1 2 -2h8a2 2 0 0 1 2 2v14a2 2 0 0 1 -2 2h-8a2 2 0 0 1 -2 -2z"/><path d="M11 4h2"/><path d="M12 17v.01"/></svg>\r
`,q5=`<svg xmlns="http://www.w3.org/2000/svg" class="icon icon-tabler icon-tabler-device-tablet" width="24" height="24" viewBox="0 0 24 24" stroke-width="2" stroke="currentColor" fill="none" stroke-linecap="round" stroke-linejoin="round"><path stroke="none" d="M0 0h24v24H0z" fill="none"/><path d="M5 4a1 1 0 0 1 1 -1h12a1 1 0 0 1 1 1v16a1 1 0 0 1 -1 1h-12a1 1 0 0 1 -1 -1z"/><path d="M11 17a1 1 0 1 0 2 0a1 1 0 0 0 -2 0"/></svg>\r
`,j5='<svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" class="icon icon-tabler icons-tabler-outline icon-tabler-dots-vertical"><path stroke="none" d="M0 0h24v24H0z" fill="none"/><path d="M12 12m-1 0a1 1 0 1 0 2 0a1 1 0 1 0 -2 0"/><path d="M12 19m-1 0a1 1 0 1 0 2 0a1 1 0 1 0 -2 0"/><path d="M12 5m-1 0a1 1 0 1 0 2 0a1 1 0 1 0 -2 0"/></svg>',K5='<svg id="Capa_1" enable-background="new 0 0 512 512" viewBox="0 0 512 512" xmlns="http://www.w3.org/2000/svg"><g><g><path d="m369.32 512h-226.64c-45.516 0-82.414-36.898-82.414-82.414v-347.172c0-45.516 36.898-82.414 82.414-82.414h226.64c45.516 0 82.414 36.898 82.414 82.414v347.171c0 45.517-36.898 82.415-82.414 82.415z" fill="#636978"/></g><g><path d="m225.095 450.189v-388.378c0-34.137 27.673-61.811 61.81-61.811h-144.225c-45.516 0-82.414 36.898-82.414 82.414v347.171c0 45.516 36.898 82.414 82.414 82.414h144.225c-34.137.001-61.81-27.673-61.81-61.81z" fill="#555a66"/></g><g><path d="m369.32 61.811h-226.64c-11.379 0-20.604 9.225-20.604 20.604v336.869c0 11.379 9.225 20.604 20.604 20.604h226.64c11.379 0 20.604-9.225 20.604-20.604v-336.87c0-11.379-9.225-20.603-20.604-20.603z" fill="#96e8ff"/></g><g><path d="m122.076 82.414v336.869c0 11.379 9.225 20.604 20.604 20.604h82.414v-378.076h-82.414c-11.379 0-20.604 9.224-20.604 20.603z" fill="#80dbff"/></g><g><path d="m256 111.277c-27.66-8.24-55.124-9.125-82.742-2.655-5.835 1.367-9.975 6.555-9.975 12.548v95.771c0 6.566 6.064 11.463 12.479 10.063 23.872-5.21 47.636-4.921 71.52.866 5.731 1.389 11.704 1.389 17.435 0 23.884-5.788 47.648-6.077 71.52-.866 6.415 1.4 12.479-3.497 12.479-10.063 0-40.343 0-55.429 0-95.771 0-5.993-4.139-11.181-9.975-12.548-27.617-6.471-55.081-5.585-82.741 2.655z" fill="#fff"/></g><g><path d="m173.258 108.622c-5.835 1.367-9.975 6.555-9.975 12.548v95.771c0 6.566 6.064 11.463 12.479 10.063 23.872-5.21 47.636-4.921 71.52.866 2.866.694 5.791 1.041 8.717 1.041v-117.634c-27.659-8.24-55.123-9.126-82.741-2.655z" fill="#f5fafc"/></g><g><path d="m205.037 104.432c-10.584.315-21.171 1.704-31.781 4.19-5.834 1.367-9.973 6.56-9.973 12.552v95.761c0 6.547 6.037 11.478 12.432 10.08 23.888-5.221 47.667-4.935 71.567.856 2.866.694 8.717 1.042 8.717 1.042 0-13.231-13.741-21.854-26.952-27.087-14.54-5.759-24.011-19.905-24.011-35.544v-61.85z" fill="#e1f1fa"/></g><g><g><path d="m338.414 289.266h-164.829c-4.142 0-7.5-3.357-7.5-7.5s3.358-7.5 7.5-7.5h164.829c4.143 0 7.5 3.357 7.5 7.5s-3.357 7.5-7.5 7.5z" fill="#19cffc"/></g><g><path d="m338.414 330.473h-164.829c-4.142 0-7.5-3.357-7.5-7.5s3.358-7.5 7.5-7.5h164.829c4.143 0 7.5 3.357 7.5 7.5s-3.357 7.5-7.5 7.5z" fill="#19cffc"/></g><g><g><path d="m191.667 385.134c-4.142 0-7.5-3.357-7.5-7.5v-12.362c0-4.143 3.358-7.5 7.5-7.5s7.5 3.357 7.5 7.5v12.362c0 4.142-3.358 7.5-7.5 7.5z" fill="#495560"/></g><g><path d="m320.333 385.134c-4.143 0-7.5-3.357-7.5-7.5v-12.362c0-4.143 3.357-7.5 7.5-7.5s7.5 3.357 7.5 7.5v12.362c0 4.142-3.357 7.5-7.5 7.5z" fill="#495560"/></g><g><path d="m256 392.493c-8.668 0-16.911-3.754-22.615-10.3-2.721-3.123-2.396-7.86.727-10.582 3.122-2.721 7.86-2.396 10.582.727 2.855 3.276 6.976 5.155 11.307 5.155s8.452-1.879 11.307-5.155c2.723-3.122 7.457-3.447 10.582-.727 3.122 2.722 3.448 7.459.727 10.582-5.706 6.546-13.949 10.3-22.617 10.3z" fill="#495560"/></g></g></g></g><g/><g/><g/><g/><g/><g/><g/><g/><g/><g/><g/><g/><g/><g/><g/></svg>',Y5=`<svg version="1.1" id="Capa_1" xmlns="http://www.w3.org/2000/svg" x="0px" y="0px" viewBox="0 0 512 512" xml:space="preserve"><g><path style="fill: #636978" d="M366,504.5H146c-44.183,0-80-35.817-80-80v-337c0-44.183,35.817-80,80-80h220&#10;&#9;&#9;c44.183,0,80,35.817,80,80v337C446,468.683,410.183,504.5,366,504.5z"/><path style="fill: #555a66" d="M226,444.5v-377c0-33.137,26.863-60,60-60H146c-44.183,0-80,35.817-80,80v337&#10;&#9;&#9;c0,44.183,35.817,80,80,80h140C252.863,504.5,226,477.637,226,444.5z"/><path style="fill: #96e8ff" d="M366,67.5H146c-11.046,0-20,8.954-20,20v327c0,11.046,8.954,20,20,20h220c11.046,0,20-8.954,20-20&#10;&#9;&#9;v-327C386,76.454,377.046,67.5,366,67.5z"/><path style="fill: #80dbff" d="M126,87.5v327c0,11.046,8.954,20,20,20h80v-367h-80C134.954,67.5,126,76.454,126,87.5z"/><path style="fill: #ffffff" d="M256,115.517c-26.85-7.998-53.509-8.858-80.318-2.577c-5.664,1.327-9.682,6.363-9.682,12.18&#10;&#9;&#9;c0,39.161,0,53.805,0,92.965c0,6.374,5.886,11.128,12.113,9.768c23.172-5.058,46.241-4.777,69.425,0.841&#10;&#9;&#9;c5.563,1.348,11.361,1.348,16.924,0c23.184-5.618,46.252-5.898,69.425-0.841c6.227,1.359,12.113-3.395,12.113-9.768&#10;&#9;&#9;c0-39.161,0-53.805,0-92.965c0-5.818-4.018-10.853-9.682-12.18C309.509,106.659,282.85,107.518,256,115.517z"/><path style="fill: #f5fafc" d="M175.682,112.94c-5.664,1.327-9.682,6.363-9.682,12.18c0,39.161,0,53.805,0,92.965&#10;&#9;&#9;c0,6.374,5.886,11.128,12.113,9.769c23.172-5.058,46.241-4.777,69.425,0.841c2.782,0.674,5.622,1.011,8.462,1.011V115.517&#10;&#9;&#9;C229.15,107.518,202.491,106.659,175.682,112.94z"/><path style="fill: #e1f1fa" d="M206.53,108.873c-10.274,0.306-20.551,1.654-30.85,4.067c-5.663,1.327-9.681,6.368-9.681,12.184&#10;&#9;&#9;c0,39.155,0,53.801,0,92.955c0,6.355,5.86,11.141,12.068,9.785c23.188-5.068,46.271-4.791,69.47,0.831&#10;&#9;&#9;c2.782,0.674,8.462,1.011,8.462,1.011c0-12.844-13.338-21.214-26.163-26.293c-14.114-5.59-23.307-19.322-23.307-34.502V108.873z"/><g><path style="\r
          fill: none;\r
          stroke: #000000;\r
          stroke-width: 15;\r
          stroke-linecap: round;\r
          stroke-linejoin: round;\r
          stroke-miterlimit: 10;\r
        " d="&#10;&#9;&#9;&#9;M366,504.5H146c-44.183,0-80-35.817-80-80v-337c0-44.183,35.817-80,80-80h220c44.183,0,80,35.817,80,80v337&#10;&#9;&#9;&#9;C446,468.683,410.183,504.5,366,504.5z"/><path style="\r
          fill: none;\r
          stroke: #000000;\r
          stroke-width: 15;\r
          stroke-linecap: round;\r
          stroke-linejoin: round;\r
          stroke-miterlimit: 10;\r
        " d="&#10;&#9;&#9;&#9;M126,398.01v16.49c0,11.046,8.954,20,20,20h220c11.046,0,20-8.954,20-20v-327c0-11.046-8.954-20-20-20H146&#10;&#9;&#9;&#9;c-11.046,0-20,8.954-20,20v280.51"/><line style="\r
          fill: none;\r
          stroke: #000000;\r
          stroke-width: 15;\r
          stroke-linecap: round;\r
          stroke-linejoin: round;\r
          stroke-miterlimit: 10;\r
        " x1="176" y1="281.01" x2="336" y2="281.01"/><line style="\r
          fill: none;\r
          stroke: #000000;\r
          stroke-width: 15;\r
          stroke-linecap: round;\r
          stroke-linejoin: round;\r
          stroke-miterlimit: 10;\r
        " x1="176" y1="321.01" x2="336" y2="321.01"/><path style="\r
          fill: none;\r
          stroke: #000000;\r
          stroke-width: 15;\r
          stroke-linecap: round;\r
          stroke-linejoin: round;\r
          stroke-miterlimit: 10;\r
        " d="&#10;&#9;&#9;&#9;M286.144,109.53c-10.033,0.992-20.075,2.987-30.144,5.986c-26.85-7.998-53.509-8.858-80.318-2.577&#10;&#9;&#9;&#9;c-5.664,1.327-9.682,6.363-9.682,12.18c0,39.161,0,53.805,0,92.965c0,6.374,5.886,11.128,12.113,9.768&#10;&#9;&#9;&#9;c23.172-5.058,46.241-4.777,69.425,0.841c5.563,1.348,11.361,1.348,16.924,0c23.184-5.618,46.252-5.898,69.425-0.841&#10;&#9;&#9;&#9;c6.227,1.359,12.113-3.395,12.113-9.768c0-39.161,0-53.805,0-92.965c0-5.818-4.018-10.853-9.682-12.18&#10;&#9;&#9;&#9;c-6.702-1.57-13.395-2.694-20.084-3.372"/><line style="\r
          fill: none;\r
          stroke: #000000;\r
          stroke-width: 15;\r
          stroke-linecap: round;\r
          stroke-linejoin: round;\r
          stroke-miterlimit: 10;\r
        " x1="256" y1="115.517" x2="256" y2="229.706"/><g><line style="\r
            fill: none;\r
            stroke: #000000;\r
            stroke-width: 15;\r
            stroke-linecap: round;\r
            stroke-linejoin: round;\r
            stroke-miterlimit: 10;\r
          " x1="193.551" y1="362.07" x2="193.551" y2="374.07"/><line style="\r
            fill: none;\r
            stroke: #000000;\r
            stroke-width: 15;\r
            stroke-linecap: round;\r
            stroke-linejoin: round;\r
            stroke-miterlimit: 10;\r
          " x1="318.449" y1="362.07" x2="318.449" y2="374.07"/><path style="\r
            fill: none;\r
            stroke: #000000;\r
            stroke-width: 15;\r
            stroke-linecap: round;\r
            stroke-linejoin: round;\r
            stroke-miterlimit: 10;\r
          " d="&#10;&#9;&#9;&#9;&#9;M239.536,373.713c4.003,4.594,9.892,7.501,16.464,7.501c6.572,0,12.461-2.907,16.464-7.501"/></g></g></g><g/><g/><g/><g/><g/><g/><g/><g/><g/><g/><g/><g/><g/><g/><g/></svg>`,X5='<svg id="Capa_1" enable-background="new 0 0 512 512" height="512" viewBox="0 0 512 512" width="512" xmlns="http://www.w3.org/2000/svg"><g><path d="m449.945 61.818v388.363c0 34.144-27.684 61.818-61.818 61.818h-264.254c-34.134 0-61.818-27.674-61.818-61.818v-388.363c0-34.144 27.684-61.818 61.818-61.818h264.253c34.135 0 61.819 27.674 61.819 61.818z" fill="#808fa4"/><path d="m188.464 512h-64.59c-34.134 0-61.818-27.674-61.818-61.818v-388.364c-.001-34.144 27.683-61.818 61.817-61.818h50.341c-7.367 6.574-15.218 18.092-15.218 37.359v423.909c.001 0-.215 30.24 29.468 50.732z" fill="#64768e"/><path d="m418.912 61.942v147.509l-194.274 13.033 77.912-191.451h85.453c17.072 0 30.909 13.837 30.909 30.909z" fill="#c5ced6"/><path d="m271.516 31.033-46.878 191.451-65.641-6.501-65.909-6.532 20.843-140.421 45.365-37.997z" fill="#abb6c4"/><path d="m159.296 31.033c-.196 2.009-.299 4.121-.299 6.326v178.624l-65.909-6.532v-147.509c0-17.072 13.837-30.909 30.909-30.909z" fill="#9ca9ba"/><path d="m313.676 222.484-18.885 196.428h-135.794l-51.732-35.968-14.177-142.46 65.909-5.379z" fill="#c5ced6"/><path d="m93.088 240.484 65.909-5.378v183.807h-35c-17.072 0-30.909-13.837-30.909-30.909z" fill="#abb6c4"/><path d="m418.912 240.484v147.519c0 17.072-13.837 30.909-30.909 30.909h-62.19l-12.137-196.428z" fill="#64768e"/><path d="m287.487 480.971h-62.974c-8.317 0-15.059-6.742-15.059-15.059v-.913c0-8.317 6.742-15.059 15.059-15.059h62.974c8.317 0 15.059 6.742 15.059 15.059v.913c0 8.316-6.743 15.059-15.059 15.059z" fill="#64768e"/><path d="m418.912 209.451v31.033h-77.644c-8.531 0-15.455 6.924-15.455 15.455v162.974h-31.022v-162.975c0-8.531-6.923-15.455-15.455-15.455h-120.34l-13.147-13.27 13.147-17.763h44.138c6.718 0 12.673-4.348 14.723-10.746l53.658-167.672h31.033l-50.65 158.255c-3.183 9.974 4.255 20.163 14.723 20.163h152.291z" fill="#e8ecf9"/><path d="m93.088 209.451h65.909v31.033h-65.909z" fill="#d7ddf5"/><g><g><path d="m129.509 332.474c-4.268 0-7.727-3.459-7.727-7.727v-12.364c0-4.268 3.459-7.727 7.727-7.727s7.727 3.459 7.727 7.727v12.364c0 4.268-3.459 7.727-7.727 7.727z" fill="#495560"/></g><g><path d="m258.191 332.474c-4.268 0-7.727-3.459-7.727-7.727v-12.364c0-4.268 3.459-7.727 7.727-7.727s7.727 3.459 7.727 7.727v12.364c.001 4.268-3.458 7.727-7.727 7.727z" fill="#495560"/></g><path d="m223.825 324.391c-4.268 0-7.727 3.459-7.727 7.727 0 3.952-3.215 7.167-7.166 7.167-3.952 0-7.167-3.215-7.167-7.167 0-4.268-3.459-7.727-7.727-7.727s-7.727 3.459-7.727 7.727c0 3.952-3.215 7.167-7.166 7.167-3.952 0-7.167-3.215-7.167-7.167 0-4.268-3.459-7.727-7.727-7.727s-7.727 3.459-7.727 7.727c0 12.473 10.148 22.621 22.621 22.621 5.7 0 10.911-2.124 14.894-5.616 3.982 3.492 9.193 5.616 14.894 5.616 12.473 0 22.62-10.148 22.62-22.621-.001-4.268-3.46-7.727-7.728-7.727z" fill="#495560"/></g></g></svg>',J5=`<?xml version="1.0" encoding="UTF-8"?><svg xmlns="http://www.w3.org/2000/svg" version="1.1" id="Capa_1" x="0px" y="0px" viewBox="0 0 511.941 511.941" xml:space="preserve" width="512" height="512"><g><g><path style="fill: #808fa4" d="M444.211,67.5v376.94c0,33.14-26.87,60-60,60H127.73c-33.13,0-60-26.86-60-60V67.5&#10;&#9;&#9;&#9;c0-33.14,26.87-60,60-60h256.48C417.341,7.5,444.211,34.361,444.211,67.5z"/><path style="fill: #64768e" d="M190.421,504.44h-62.69c-33.13,0-60-26.86-60-60V67.5c0-33.14,26.87-60,60-60h48.86&#10;&#9;&#9;&#9;c-7.15,6.38-14.77,17.56-14.77,36.26v411.44C161.821,455.201,161.611,484.551,190.421,504.44z"/><path style="fill: #c5ced6" d="M414.091,67.62v143.17l-188.56,12.65l75.62-185.82h82.94&#10;&#9;&#9;&#9;C400.661,37.62,414.091,51.051,414.091,67.62z"/><polygon style="fill: #abb6c4" points="271.031,37.62 225.531,223.44 161.821,217.131 97.85,210.79 118.08,74.5 162.111,37.62 &#9;&#9;&#10;&#9;&#9;&#9;"/><path style="fill: #9ca9ba" d="M162.111,37.62c-0.19,1.95-0.29,4-0.29,6.14v173.37l-63.97-6.34V67.62c0-16.57,13.43-30,30-30&#10;&#9;&#9;&#9;H162.111z"/><polygon style="fill: #c5ced6" points="311.951,223.44 293.62,414.091 161.821,414.091 111.611,379.181 97.85,240.911 &#10;&#9;&#9;&#9;161.821,235.69 &#9;&#9;"/><path style="fill: #abb6c4" d="M97.85,240.911l63.97-5.22v178.4h-33.97c-16.57,0-30-13.43-30-30V240.911z"/><path style="fill: #64768e" d="M414.091,240.911v143.18c0,16.57-13.43,30-30,30h-60.36l-11.78-190.65L414.091,240.911z"/><path style="fill: #64768e" d="M286.088,474.324h-60.235c-8.317,0-15.059-6.742-15.059-15.059v0&#10;&#9;&#9;&#9;c0-8.317,6.742-15.059,15.059-15.059h60.235c8.317,0,15.059,6.742,15.059,15.059v0&#10;&#9;&#9;&#9;C301.147,467.581,294.405,474.324,286.088,474.324z"/><path style="fill: #e8ecf9" d="M414.091,210.79v30.12h-75.36c-8.28,0-15,6.72-15,15v158.18h-30.11v-158.18c0-8.28-6.72-15-15-15&#10;&#9;&#9;&#9;h-116.8l-12.76-12.88l12.76-17.24h42.84c6.52,0,12.3-4.22,14.29-10.43l52.08-162.74h30.12l-49.16,153.6&#10;&#9;&#9;&#9;c-3.09,9.68,4.13,19.57,14.29,19.57H414.091z"/><rect x="97.85" y="210.79" style="fill: #d7ddf5" width="63.97" height="30.12"/></g><g><path style="\r
          fill: none;\r
          stroke: #000000;\r
          stroke-width: 15;\r
          stroke-linecap: round;\r
          stroke-linejoin: round;\r
          stroke-miterlimit: 10;\r
        " d="&#10;&#9;&#9;&#9;M384.206,504.441H127.735c-33.137,0-60-26.863-60-60V67.5c0-33.137,26.863-60,60-60h256.471c33.137,0,60,26.863,60,60v376.941&#10;&#9;&#9;&#9;C444.206,477.578,417.343,504.441,384.206,504.441z"/><path style="\r
          fill: none;\r
          stroke: #000000;\r
          stroke-width: 15;\r
          stroke-linecap: round;\r
          stroke-linejoin: round;\r
          stroke-miterlimit: 10;\r
        " d="&#10;&#9;&#9;&#9;M384.088,414.088H127.853c-16.569,0-30-13.431-30-30V67.618c0-16.569,13.431-30,30-30h256.235c16.569,0,30,13.431,30,30v316.471&#10;&#9;&#9;&#9;C414.088,400.657,400.657,414.088,384.088,414.088z"/><path style="\r
          fill: none;\r
          stroke: #000000;\r
          stroke-width: 15;\r
          stroke-linecap: round;\r
          stroke-linejoin: round;\r
          stroke-miterlimit: 10;\r
        " d="&#10;&#9;&#9;&#9;M286.088,474.324h-60.235c-8.317,0-15.059-6.742-15.059-15.059c0-8.317,6.742-15.059,15.059-15.059h60.235&#10;&#9;&#9;&#9;c8.317,0,15.059,6.742,15.059,15.059C301.147,467.581,294.405,474.324,286.088,474.324z"/><path style="\r
          fill: none;\r
          stroke: #000000;\r
          stroke-width: 15;\r
          stroke-linecap: round;\r
          stroke-linejoin: round;\r
          stroke-miterlimit: 10;\r
        " d="&#10;&#9;&#9;&#9;M100.85,210.79h103.811c6.523,0,12.298-4.215,14.286-10.428L270.56,39.09"/><path style="\r
          fill: none;\r
          stroke: #000000;\r
          stroke-width: 15;\r
          stroke-linecap: round;\r
          stroke-linejoin: round;\r
          stroke-miterlimit: 10;\r
        " d="&#10;&#9;&#9;&#9;M293.62,410.091v-154.18c0-8.284-6.716-15-15-15H100.85"/><path style="\r
          fill: none;\r
          stroke: #000000;\r
          stroke-width: 15;\r
          stroke-linecap: round;\r
          stroke-linejoin: round;\r
          stroke-miterlimit: 10;\r
        " d="&#10;&#9;&#9;&#9;M411.091,240.911h-72.36c-8.284,0-15,6.716-15,15v154.18"/><path style="\r
          fill: none;\r
          stroke: #000000;\r
          stroke-width: 15;\r
          stroke-linecap: round;\r
          stroke-linejoin: round;\r
          stroke-miterlimit: 10;\r
        " d="&#10;&#9;&#9;&#9;M300.616,39.291l-48.622,151.927c-3.098,9.679,4.124,19.572,14.286,19.572h144.81"/><g><line style="\r
            fill: none;\r
            stroke: #000000;\r
            stroke-width: 15;\r
            stroke-linecap: round;\r
            stroke-linejoin: round;\r
            stroke-miterlimit: 10;\r
          " x1="133.2" y1="310.695" x2="133.2" y2="322.695"/><line style="\r
            fill: none;\r
            stroke: #000000;\r
            stroke-width: 15;\r
            stroke-linecap: round;\r
            stroke-linejoin: round;\r
            stroke-miterlimit: 10;\r
          " x1="258.098" y1="310.695" x2="258.098" y2="322.695"/><g><path style="\r
              fill: none;\r
              stroke: #000000;\r
              stroke-width: 15;\r
              stroke-linecap: round;\r
              stroke-miterlimit: 10;\r
            " d="M195.831,329.85&#10;&#9;&#9;&#9;&#9;&#9;c0,7.984-6.472,14.456-14.456,14.456s-14.456-6.472-14.456-14.456"/><path style="\r
              fill: none;\r
              stroke: #000000;\r
              stroke-width: 15;\r
              stroke-linecap: round;\r
              stroke-miterlimit: 10;\r
            " d="M224.742,329.85&#10;&#9;&#9;&#9;&#9;&#9;c0,7.984-6.472,14.456-14.456,14.456s-14.456-6.472-14.456-14.456"/></g></g></g></g></svg>`,Q5='<svg xmlns="http://www.w3.org/2000/svg" class="icon icon-tabler icon-tabler-external-link" width="24" height="24" viewBox="0 0 24 24" stroke-width="2" stroke="currentColor" fill="none" stroke-linecap="round" stroke-linejoin="round"><path stroke="none" d="M0 0h24v24H0z" fill="none"/><path d="M12 6h-6a2 2 0 0 0 -2 2v10a2 2 0 0 0 2 2h10a2 2 0 0 0 2 -2v-6"/><path d="M11 13l9 -9"/><path d="M15 4h5v5"/></svg>',ev='<svg xmlns="http://www.w3.org/2000/svg" class="icon icon-tabler icon-tabler-eye" width="24" height="24" viewBox="0 0 24 24" stroke-width="2" stroke="currentColor" fill="none" stroke-linecap="round" stroke-linejoin="round"><path stroke="none" d="M0 0h24v24H0z" fill="none"/><path d="M10 12a2 2 0 1 0 4 0a2 2 0 0 0 -4 0"/><path d="M21 12c-2.4 4 -5.4 6 -9 6c-3.6 0 -6.6 -2 -9 -6c2.4 -4 5.4 -6 9 -6c3.6 0 6.6 2 9 6"/></svg>',tv='<svg xmlns="http://www.w3.org/2000/svg" class="icon icon-tabler icon-tabler-eye-off" width="24" height="24" viewBox="0 0 24 24" stroke-width="2" stroke="currentColor" fill="none" stroke-linecap="round" stroke-linejoin="round"><path stroke="none" d="M0 0h24v24H0z" fill="none"/><path d="M10.585 10.587a2 2 0 0 0 2.829 2.828"/><path d="M16.681 16.673a8.717 8.717 0 0 1 -4.681 1.327c-3.6 0 -6.6 -2 -9 -6c1.272 -2.12 2.712 -3.678 4.32 -4.674m2.86 -1.146a9.055 9.055 0 0 1 1.82 -.18c3.6 0 6.6 2 9 6c-.666 1.11 -1.379 2.067 -2.138 2.87"/><path d="M3 3l18 18"/></svg>',rv='<svg xmlns="http://www.w3.org/2000/svg" class="icon icon-tabler icon-tabler-file-download" width="24" height="24" viewBox="0 0 24 24" stroke-width="2" stroke="currentColor" fill="none" stroke-linecap="round" stroke-linejoin="round"><path stroke="none" d="M0 0h24v24H0z" fill="none"/><path d="M14 3v4a1 1 0 0 0 1 1h4"/><path d="M17 21h-10a2 2 0 0 1 -2 -2v-14a2 2 0 0 1 2 -2h7l5 5v11a2 2 0 0 1 -2 2z"/><path d="M12 17v-6"/><path d="M9.5 14.5l2.5 2.5l2.5 -2.5"/></svg>',nv='<svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" class="icon icon-tabler icons-tabler-outline icon-tabler-file-percent"><path stroke="none" d="M0 0h24v24H0z" fill="none"/><path d="M10 17l4 -4"/><path d="M14 3v4a1 1 0 0 0 1 1h4"/><path d="M17 21h-10a2 2 0 0 1 -2 -2v-14a2 2 0 0 1 2 -2h7l5 5v11a2 2 0 0 1 -2 2z"/><path d="M10 13h.01"/><path d="M14 17h.01"/></svg>',ov='<svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round" class="icon icon-tabler icons-tabler-outline icon-tabler-folder-open"><path stroke="none" d="M0 0h24v24H0z" fill="none" /><path d="M5 19l2.757 -7.351a1 1 0 0 1 .936 -.649h12.307a1 1 0 0 1 .986 1.164l-.996 5.211a2 2 0 0 1 -1.964 1.625h-14.026a2 2 0 0 1 -2 -2v-11a2 2 0 0 1 2 -2h4l3 3h7a2 2 0 0 1 2 2v2" /></svg>',iv='<svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" class="icon icon-tabler icons-tabler-outline icon-tabler-hand-click"><path stroke="none" d="M0 0h24v24H0z" fill="none"/><path d="M8 13v-8.5a1.5 1.5 0 0 1 3 0v7.5"/><path d="M11 11.5v-2a1.5 1.5 0 0 1 3 0v2.5"/><path d="M14 10.5a1.5 1.5 0 0 1 3 0v1.5"/><path d="M17 11.5a1.5 1.5 0 0 1 3 0v4.5a6 6 0 0 1 -6 6h-2h.208a6 6 0 0 1 -5.012 -2.7l-.196 -.3c-.312 -.479 -1.407 -2.388 -3.286 -5.728a1.5 1.5 0 0 1 .536 -2.022a1.867 1.867 0 0 1 2.28 .28l1.47 1.47"/><path d="M5 3l-1 -1"/><path d="M4 7h-1"/><path d="M14 3l1 -1"/><path d="M15 6h1"/></svg>',av='<svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" class="icon icon-tabler icons-tabler-outline icon-tabler-help"><path stroke="none" d="M0 0h24v24H0z" fill="none"/><path d="M12 12m-9 0a9 9 0 1 0 18 0a9 9 0 1 0 -18 0"/><path d="M12 17l0 .01"/><path d="M12 13.5a1.5 1.5 0 0 1 1 -1.5a2.6 2.6 0 1 0 -3 -4"/></svg>',sv='<svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" class="icon icon-tabler icons-tabler-outline icon-tabler-info-circle"><path stroke="none" d="M0 0h24v24H0z" fill="none"/><path d="M3 12a9 9 0 1 0 18 0a9 9 0 0 0 -18 0"/><path d="M12 9h.01"/><path d="M11 12h1v4h1"/></svg>',lv='<svg xmlns="http://www.w3.org/2000/svg" class="icon icon-tabler icon-tabler-keyboard" width="24" height="24" viewBox="0 0 24 24" stroke-width="2" stroke="currentColor" fill="none" stroke-linecap="round" stroke-linejoin="round"><path stroke="none" d="M0 0h24v24H0z" fill="none"/><path d="M2 6m0 2a2 2 0 0 1 2 -2h16a2 2 0 0 1 2 2v8a2 2 0 0 1 -2 2h-16a2 2 0 0 1 -2 -2z"/><path d="M6 10l0 .01"/><path d="M10 10l0 .01"/><path d="M14 10l0 .01"/><path d="M18 10l0 .01"/><path d="M6 14l0 .01"/><path d="M18 14l0 .01"/><path d="M10 14l4 .01"/></svg>',cv='<svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" class="icon icon-tabler icons-tabler-outline icon-tabler-layout-bottombar"><path stroke="none" d="M0 0h24v24H0z" fill="none"/><path d="M4 4m0 2a2 2 0 0 1 2 -2h12a2 2 0 0 1 2 2v12a2 2 0 0 1 -2 2h-12a2 2 0 0 1 -2 -2z"/><path d="M4 15l16 0"/></svg>',dv='<svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" class="icon icon-tabler icons-tabler-outline icon-tabler-layout-bottombar-inactive"><path stroke="none" d="M0 0h24v24H0z" fill="none"/><path d="M4 6a2 2 0 0 1 2 -2h12a2 2 0 0 1 2 2v12a2 2 0 0 1 -2 2h-12a2 2 0 0 1 -2 -2v-12z"/><path d="M4 15h1"/><path d="M19 15h1"/><path d="M9 15h1"/><path d="M14 15h1"/></svg>',uv='<svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round" class="icon icon-tabler icons-tabler-outline icon-tabler-layout-dashboard"><path stroke="none" d="M0 0h24v24H0z" fill="none" /><path d="M5 4h4a1 1 0 0 1 1 1v6a1 1 0 0 1 -1 1h-4a1 1 0 0 1 -1 -1v-6a1 1 0 0 1 1 -1" /><path d="M5 16h4a1 1 0 0 1 1 1v2a1 1 0 0 1 -1 1h-4a1 1 0 0 1 -1 -1v-2a1 1 0 0 1 1 -1" /><path d="M15 12h4a1 1 0 0 1 1 1v6a1 1 0 0 1 -1 1h-4a1 1 0 0 1 -1 -1v-6a1 1 0 0 1 1 -1" /><path d="M15 4h4a1 1 0 0 1 1 1v2a1 1 0 0 1 -1 1h-4a1 1 0 0 1 -1 -1v-2a1 1 0 0 1 1 -1" /></svg>',hv='<svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" class="icon icon-tabler icons-tabler-outline icon-tabler-layout-sidebar"><path stroke="none" d="M0 0h24v24H0z" fill="none"/><path d="M4 4m0 2a2 2 0 0 1 2 -2h12a2 2 0 0 1 2 2v12a2 2 0 0 1 -2 2h-12a2 2 0 0 1 -2 -2z"/><path d="M9 4l0 16"/></svg>',fv='<svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" class="icon icon-tabler icons-tabler-outline icon-tabler-layout-sidebar-inactive"><path stroke="none" d="M0 0h24v24H0z" fill="none"/><path d="M4 6a2 2 0 0 1 2 -2h12a2 2 0 0 1 2 2v12a2 2 0 0 1 -2 2h-12a2 2 0 0 1 -2 -2v-12z"/><path d="M9 4v1"/><path d="M9 9v1"/><path d="M9 14v1"/><path d="M9 19v1"/></svg>',pv='<svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" class="icon icon-tabler icons-tabler-outline icon-tabler-layout-sidebar-right"><path stroke="none" d="M0 0h24v24H0z" fill="none"/><path d="M4 4m0 2a2 2 0 0 1 2 -2h12a2 2 0 0 1 2 2v12a2 2 0 0 1 -2 2h-12a2 2 0 0 1 -2 -2z"/><path d="M15 4l0 16"/></svg>',gv='<svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" class="icon icon-tabler icons-tabler-outline icon-tabler-layout-sidebar-right-inactive"><path stroke="none" d="M0 0h24v24H0z" fill="none"/><path d="M4 6a2 2 0 0 1 2 -2h12a2 2 0 0 1 2 2v12a2 2 0 0 1 -2 2h-12a2 2 0 0 1 -2 -2v-12z"/><path d="M15 4v1"/><path d="M15 9v1"/><path d="M15 14v1"/><path d="M15 19v1"/></svg>',mv='<svg xmlns="http://www.w3.org/2000/svg" class="icon icon-tabler icon-tabler-list-numbers" width="24" height="24" viewBox="0 0 24 24" stroke-width="2" stroke="currentColor" fill="none" stroke-linecap="round" stroke-linejoin="round"><path stroke="none" d="M0 0h24v24H0z" fill="none"/><path d="M11 6h9"/><path d="M11 12h9"/><path d="M12 18h8"/><path d="M4 16a2 2 0 1 1 4 0c0 .591 -.5 1 -1 1.5l-3 2.5h4"/><path d="M6 10v-6l-2 2"/></svg>',vv='<svg xmlns="http://www.w3.org/2000/svg" class="icon icon-tabler icon-tabler-loader-2" width="24" height="24" viewBox="0 0 24 24" stroke-width="2" stroke="currentColor" fill="none" stroke-linecap="round" stroke-linejoin="round"><path stroke="none" d="M0 0h24v24H0z" fill="none"/><path d="M12 3a9 9 0 1 0 9 9"/></svg>',bv='<svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" class="icon icon-tabler icons-tabler-outline icon-tabler-location-cog"><path stroke="none" d="M0 0h24v24H0z" fill="none"/><path d="M12 18l-2 -4l-7 -3.5a.55 .55 0 0 1 0 -1l18 -6.5l-3.14 8.697"/><path d="M19.001 19m-2 0a2 2 0 1 0 4 0a2 2 0 1 0 -4 0"/><path d="M19.001 15.5v1.5"/><path d="M19.001 21v1.5"/><path d="M22.032 17.25l-1.299 .75"/><path d="M17.27 20l-1.3 .75"/><path d="M15.97 17.25l1.3 .75"/><path d="M20.733 20l1.3 .75"/></svg>',wv='<svg xmlns="http://www.w3.org/2000/svg" class="icon icon-tabler icon-tabler-menu-2" width="24" height="24" viewBox="0 0 24 24" stroke-width="2" stroke="currentColor" fill="none" stroke-linecap="round" stroke-linejoin="round"><path stroke="none" d="M0 0h24v24H0z" fill="none"/><path d="M4 6l16 0"/><path d="M4 12l16 0"/><path d="M4 18l16 0"/></svg>',_v='<svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" class="icon icon-tabler icons-tabler-outline icon-tabler-menu-deep"><path stroke="none" d="M0 0h24v24H0z" fill="none"/><path d="M4 6h16"/><path d="M7 12h13"/><path d="M10 18h10"/></svg>',yv='<svg xmlns="http://www.w3.org/2000/svg" class="icon icon-tabler icon-tabler-message" width="24" height="24" viewBox="0 0 24 24" stroke-width="2" stroke="currentColor" fill="none" stroke-linecap="round" stroke-linejoin="round"><path stroke="none" d="M0 0h24v24H0z" fill="none"/><path d="M8 9h8"/><path d="M8 13h6"/><path d="M18 4a3 3 0 0 1 3 3v8a3 3 0 0 1 -3 3h-5l-5 3v-3h-2a3 3 0 0 1 -3 -3v-8a3 3 0 0 1 3 -3h12z"/></svg>',kv='<svg xmlns="http://www.w3.org/2000/svg" class="icon icon-tabler icon-tabler-moon" width="24" height="24" viewBox="0 0 24 24" stroke-width="2" stroke="currentColor" fill="none" stroke-linecap="round" stroke-linejoin="round"><path stroke="none" d="M0 0h24v24H0z" fill="none"/><path d="M12 3c.132 0 .263 0 .393 0a7.5 7.5 0 0 0 7.92 12.446a9 9 0 1 1 -8.313 -12.454z"/></svg>',Ev='<svg id="Capa_1" enable-background="new 0 0 512 512" height="512" viewBox="0 0 512 512" width="512" xmlns="http://www.w3.org/2000/svg"><g><path d="m449.945 61.818v388.363c0 34.144-27.684 61.818-61.818 61.818h-264.253c-34.134 0-61.818-27.674-61.818-61.818v-388.363c-.001-34.144 27.684-61.818 61.818-61.818h264.253c34.133 0 61.818 27.674 61.818 61.818z" fill="#e8ecf9"/><path d="m207.555 512h-83.681c-34.134 0-61.818-27.674-61.818-61.818v-388.364c-.001-34.144 27.684-61.818 61.818-61.818h79.993c-11.292 3.421-26.809 12.446-26.809 36.256v436.87c0 26.479 19.854 35.783 30.497 38.874z" fill="#d7ddf5"/><path d="m403.396 62.004v139.751c0 8.541-6.924 15.455-15.455 15.455h-210.883l-51.556-21.729v-124.699l51.556-24.233h210.883c8.531 0 15.455 6.913 15.455 15.455z" fill="#c5ced6"/><path d="m177.058 46.549v170.66h-52.999c-8.531 0-15.455-6.913-15.455-15.455v-139.75c0-8.541 6.924-15.455 15.455-15.455z" fill="#abb6c4"/><path d="m217.209 279.213v8.036l-40.151 41.769-8.809 9.17-59.644 4.307 12.333-53.195 56.121-25.541h24.696c8.541-.001 15.454 6.923 15.454 15.454z" fill="#c5ced6"/><path d="m124.059 263.758h52.999v65.26l-8.809 9.17-59.644 4.307v-63.281c-.001-8.532 6.923-15.456 15.454-15.456z" fill="#abb6c4"/><path d="m217.209 334.365v60.407l-40.151 43.438-4.204 4.543-64.25-8.634 8.573-21.379-8.573-26.551 50.743-51.824z" fill="#c5ced6"/><path d="m177.058 334.365v103.845l-4.204 4.543-64.25-8.634v-47.93l50.743-51.824z" fill="#abb6c4"/><path d="m217.209 287.249v47.116c-2.823 1.731-5.121 4.368-6.388 7.696-2.359 6.182-8.253 9.984-14.496 9.984-1.844 0-3.719-.33-5.543-1.03-.546-.206-1.092-.381-1.638-.525-1.298-.34-2.596-.505-3.895-.505-2.916 0-5.749.824-8.191 2.339l-11.045-14.888 11.045-32.29c1.03.165 2.061.433 3.07.824.587.227 1.175.412 1.772.556 1.247.319 2.514.474 3.771.474 6.244 0 12.137-3.802 14.496-9.984.082-.206.165-.412.258-.608 2.493-5.821 8.191-9.376 14.239-9.376.845.001 1.69.073 2.545.217z" fill="#808fa4"/><path d="m177.058 305.146v47.178c-2.782 1.731-5.049 4.348-6.305 7.645-.196.505-.402.989-.649 1.453-2.669 5.316-8.108 8.521-13.847 8.521-.309 0-.618-.01-.927-.031-1.535-.093-3.091-.412-4.605-.999-1.824-.701-3.699-1.03-5.543-1.03-6.244 0-12.137 3.802-14.496 9.984s-8.242 9.984-14.496 9.984c-1.834 0-3.709-.33-5.533-1.03-.68-.258-1.36-.474-2.05-.628v-43.695c5.038-1.02 9.458-4.523 11.426-9.674 2.359-6.182 8.253-9.984 14.496-9.984 1.844 0 3.709.33 5.533 1.03 1.824.701 3.709 1.03 5.553 1.03 1.113 0 2.226-.124 3.297-.361 2.895-.629 5.574-2.081 7.686-4.193 1.494-1.494 2.699-3.318 3.503-5.419 2.359-6.182 8.242-9.984 14.496-9.984.813-.003 1.637.058 2.461.203z" fill="#64768e"/><path d="m217.209 394.772v55.224c0 8.541-6.913 15.455-15.455 15.455h-24.696l-15.516-24.284 15.516-28.426c1.885-1.618 3.4-3.719 4.348-6.202 2.359-6.172 8.253-9.973 14.496-9.973 1.844 0 3.719.33 5.543 1.03 1.824.701 3.689 1.03 5.533 1.03 1.175 0 2.349-.134 3.472-.402h.01c2.494-.578 4.822-1.762 6.749-3.452z" fill="#808fa4"/><path d="m166.91 416.522c3.74 0 7.346-1.36 10.148-3.781v52.71h-52.999c-8.531 0-15.455-6.913-15.455-15.455v-15.877c3.802-1.968 8.397-2.37 12.704-.721 1.824.701 3.699 1.03 5.543 1.03 6.244 0 12.137-3.802 14.496-9.984s8.242-9.984 14.496-9.984c1.834 0 3.709.33 5.533 1.03 1.824.702 3.7 1.032 5.534 1.032z" fill="#64768e"/><path d="m403.396 351.612v98.384c0 8.541-6.924 15.455-15.455 15.455h-69.051l-55.132-93.686v-92.552c0-8.531 6.924-15.455 15.455-15.455h62.91z" fill="#808fa4"/><path d="m380.121 333.572-61.231 131.879h-39.677c-8.531 0-15.455-6.913-15.455-15.455v-78.231l77.572-53.699z" fill="#abb6c4"/><path d="m403.396 279.213v72.4c-7.058 3.359-14.95 5.234-23.275 5.234-3.534 0-6.996-.34-10.344-.989-17.34-3.338-31.744-14.929-38.956-30.518-3.215-6.924-5.007-14.651-5.007-22.79 0-15.197 6.244-28.941 16.31-38.791h45.818c8.53-.001 15.454 6.923 15.454 15.454z" fill="#c5ced6"/><g><g><ellipse cx="172.744" cy="147.233" fill="#fff" rx="30.72" ry="24.464"/><ellipse cx="339.256" cy="147.233" fill="#fff" rx="30.72" ry="24.464"/><path d="m285.787 117.781c-4.268 0-7.727 3.46-7.727 7.727 0 3.952-3.215 7.166-7.166 7.166s-7.166-3.215-7.166-7.166c0-4.268-3.46-7.727-7.727-7.727-4.268 0-7.727 3.46-7.727 7.727 0 3.952-3.215 7.166-7.166 7.166-3.952 0-7.166-3.215-7.166-7.166 0-4.268-3.46-7.727-7.727-7.727-4.268 0-7.727 3.46-7.727 7.727 0 12.473 10.148 22.621 22.621 22.621 5.701 0 10.911-2.124 14.894-5.616 3.982 3.492 9.193 5.616 14.894 5.616 12.473 0 22.621-10.148 22.621-22.621-.003-4.267-3.463-7.727-7.731-7.727z" fill="#495560"/></g><g><path d="m206.795 121.062c-4.268 0-7.727-3.46-7.727-7.727 0-3.559-2.896-6.454-6.455-6.454s-6.455 2.895-6.455 6.454c0 4.268-3.46 7.727-7.727 7.727-4.268 0-7.727-3.46-7.727-7.727 0-12.081 9.829-21.909 21.91-21.909s21.91 9.828 21.91 21.909c-.001 4.267-3.461 7.727-7.729 7.727z" fill="#495560"/></g><g><path d="m333.569 121.062c-4.268 0-7.727-3.46-7.727-7.727 0-3.559-2.896-6.454-6.455-6.454s-6.455 2.895-6.455 6.454c0 4.268-3.46 7.727-7.727 7.727-4.268 0-7.727-3.46-7.727-7.727 0-12.081 9.829-21.909 21.91-21.909s21.91 9.828 21.91 21.909c-.001 4.267-3.461 7.727-7.729 7.727z" fill="#495560"/></g></g></g></svg>',xv=`<?xml version="1.0" encoding="UTF-8"?><svg xmlns="http://www.w3.org/2000/svg" version="1.1" id="Capa_1" x="0px" y="0px" viewBox="0 0 511.94 511.94" xml:space="preserve" width="512" height="512"><g><g><path style="fill: #e8ecf9" d="M444.21,67.5v376.94c0,33.14-26.87,60-60,60H127.73c-33.13,0-60-26.86-60-60V67.5&#10;&#9;&#9;&#9;c0-33.14,26.87-60,60-60h256.48C417.34,7.5,444.21,34.36,444.21,67.5z"/><path style="fill: #d7ddf5" d="M208.95,504.44h-81.22c-33.13,0-60-26.86-60-60V67.5c0-33.14,26.87-60,60-60h77.64&#10;&#9;&#9;&#9;c-10.96,3.32-26.02,12.08-26.02,35.19v424.02C179.35,492.41,198.62,501.44,208.95,504.44z"/><path style="fill: #c5ced6" d="M399.03,67.68v135.64c0,8.29-6.72,15-15,15H179.35l-50.04-21.09V76.2l50.04-23.52h204.68&#10;&#9;&#9;&#9;C392.31,52.68,399.03,59.39,399.03,67.68z"/><path style="fill: #abb6c4" d="M179.35,52.68v165.64h-51.44c-8.28,0-15-6.71-15-15V67.68c0-8.29,6.72-15,15-15H179.35z"/><path style="fill: #c5ced6" d="M218.32,278.5v7.8l-38.97,40.54l-8.55,8.9l-57.89,4.18l11.97-51.63l54.47-24.79h23.97&#10;&#9;&#9;&#9;C211.61,263.5,218.32,270.22,218.32,278.5z"/><path style="fill: #abb6c4" d="M127.91,263.5h51.44v63.34l-8.55,8.9l-57.89,4.18V278.5C112.91,270.22,119.63,263.5,127.91,263.5z"/><polygon style="fill: #c5ced6" points="218.32,332.03 218.32,390.66 179.35,432.82 175.27,437.23 112.91,428.85 121.23,408.1 &#10;&#9;&#9;&#9;112.91,382.33 162.16,332.03 &#9;&#9;"/><polygon style="fill: #abb6c4" points="179.35,332.03 179.35,432.82 175.27,437.23 112.91,428.85 112.91,382.33 162.16,332.03 &#9;&#9;&#10;&#9;&#9;&#9;"/><path style="fill: #808fa4" d="M218.32,286.3v45.73c-2.74,1.68-4.97,4.24-6.2,7.47c-2.29,6-8.01,9.69-14.07,9.69&#10;&#9;&#9;&#9;c-1.79,0-3.61-0.32-5.38-1c-0.53-0.2-1.06-0.37-1.59-0.51c-1.26-0.33-2.52-0.49-3.78-0.49c-2.83,0-5.58,0.8-7.95,2.27&#10;&#9;&#9;&#9;l-10.72-14.45l10.72-31.34c1,0.16,2,0.42,2.98,0.8c0.57,0.22,1.14,0.4,1.72,0.54c1.21,0.31,2.44,0.46,3.66,0.46&#10;&#9;&#9;&#9;c6.06,0,11.78-3.69,14.07-9.69c0.08-0.2,0.16-0.4,0.25-0.59c2.42-5.65,7.95-9.1,13.82-9.1&#10;&#9;&#9;&#9;C216.67,286.09,217.49,286.16,218.32,286.3z"/><path style="fill: #64768e" d="M179.35,303.67v45.79c-2.7,1.68-4.9,4.22-6.12,7.42c-0.19,0.49-0.39,0.96-0.63,1.41&#10;&#9;&#9;&#9;c-2.59,5.16-7.87,8.27-13.44,8.27c-0.3,0-0.6-0.01-0.9-0.03c-1.49-0.09-3-0.4-4.47-0.97c-1.77-0.68-3.59-1-5.38-1&#10;&#9;&#9;&#9;c-6.06,0-11.78,3.69-14.07,9.69s-8,9.69-14.07,9.69c-1.78,0-3.6-0.32-5.37-1c-0.66-0.25-1.32-0.46-1.99-0.61v-42.41&#10;&#9;&#9;&#9;c4.89-0.99,9.18-4.39,11.09-9.39c2.29-6,8.01-9.69,14.07-9.69c1.79,0,3.6,0.32,5.37,1c1.77,0.68,3.6,1,5.39,1&#10;&#9;&#9;&#9;c1.08,0,2.16-0.12,3.2-0.35c2.81-0.61,5.41-2.02,7.46-4.07c1.45-1.45,2.62-3.22,3.4-5.26c2.29-6,8-9.69,14.07-9.69&#10;&#9;&#9;&#9;C177.75,303.47,178.55,303.53,179.35,303.67z"/><path style="fill: #808fa4" d="M218.32,390.66v53.6c0,8.29-6.71,15-15,15h-23.97l-15.06-23.57l15.06-27.59&#10;&#9;&#9;&#9;c1.83-1.57,3.3-3.61,4.22-6.02c2.29-5.99,8.01-9.68,14.07-9.68c1.79,0,3.61,0.32,5.38,1c1.77,0.68,3.58,1,5.37,1&#10;&#9;&#9;&#9;c1.14,0,2.28-0.13,3.37-0.39h0.01C214.19,393.45,216.45,392.3,218.32,390.66z"/><path style="fill: #64768e" d="M169.5,411.77c3.63,0,7.13-1.32,9.85-3.67v51.16h-51.44c-8.28,0-15-6.71-15-15v-15.41&#10;&#9;&#9;&#9;c3.69-1.91,8.15-2.3,12.33-0.7c1.77,0.68,3.59,1,5.38,1c6.06,0,11.78-3.69,14.07-9.69c2.29-6,8-9.69,14.07-9.69&#10;&#9;&#9;&#9;c1.78,0,3.6,0.32,5.37,1C165.9,411.45,167.72,411.77,169.5,411.77z"/><path style="fill: #808fa4" d="M399.03,348.77v95.49c0,8.29-6.72,15-15,15h-67.02l-53.51-90.93V278.5c0-8.28,6.72-15,15-15h61.06&#10;&#9;&#9;&#9;L399.03,348.77z"/><path style="fill: #abb6c4" d="M376.44,331.26l-59.43,128H278.5c-8.28,0-15-6.71-15-15v-75.93l75.29-52.12L376.44,331.26z"/><path style="fill: #c5ced6" d="M399.03,278.5v70.27c-6.85,3.26-14.51,5.08-22.59,5.08c-3.43,0-6.79-0.33-10.04-0.96&#10;&#9;&#9;&#9;c-16.83-3.24-30.81-14.49-37.81-29.62c-3.12-6.72-4.86-14.22-4.86-22.12c0-14.75,6.06-28.09,15.83-37.65h44.47&#10;&#9;&#9;&#9;C392.31,263.5,399.03,270.22,399.03,278.5z"/><g><g><ellipse style="fill: #ffffff" cx="175.162" cy="150.402" rx="29.816" ry="23.744"/><ellipse style="fill: #ffffff" cx="336.778" cy="150.402" rx="29.816" ry="23.744"/></g></g></g><g><path style="\r
          fill: none;\r
          stroke: #000000;\r
          stroke-width: 15;\r
          stroke-linecap: round;\r
          stroke-linejoin: round;\r
          stroke-miterlimit: 10;\r
        " d="&#10;&#9;&#9;&#9;M67.73,402.54v41.9c0,33.14,26.87,60,60,60h256.48c33.13,0,60-26.86,60-60V67.5c0-33.14-26.87-60-60-60H127.73&#10;&#9;&#9;&#9;c-33.13,0-60,26.86-60,60v300.04"/><path style="\r
          fill: none;\r
          stroke: #000000;\r
          stroke-width: 15;\r
          stroke-linecap: round;\r
          stroke-linejoin: round;\r
          stroke-miterlimit: 10;\r
        " d="&#10;&#9;&#9;&#9;M359,52.68h25.03c8.28,0,15,6.71,15,15v135.64c0,8.29-6.72,15-15,15H127.91c-8.28,0-15-6.71-15-15V67.68c0-8.29,6.72-15,15-15H324&#10;&#9;&#9;&#9;"/><path style="\r
          fill: none;\r
          stroke: #000000;\r
          stroke-width: 15;\r
          stroke-linecap: round;\r
          stroke-linejoin: round;\r
          stroke-miterlimit: 10;\r
        " d="&#10;&#9;&#9;&#9;M203.323,459.264h-75.412c-8.284,0-15-6.716-15-15V278.499c0-8.284,6.716-15,15-15h75.412c8.284,0,15,6.716,15,15v165.765&#10;&#9;&#9;&#9;C218.323,452.548,211.607,459.264,203.323,459.264z"/><path style="\r
          fill: none;\r
          stroke: #000000;\r
          stroke-width: 15;\r
          stroke-linecap: round;\r
          stroke-linejoin: round;\r
          stroke-miterlimit: 10;\r
        " d="&#10;&#9;&#9;&#9;M399.03,278.5v165.76c0,8.29-6.72,15-15,15H278.5c-8.28,0-15-6.71-15-15V278.5c0-8.28,6.72-15,15-15h105.53&#10;&#9;&#9;&#9;C392.31,263.5,399.03,270.22,399.03,278.5z"/><line style="\r
          fill: none;\r
          stroke: #000000;\r
          stroke-width: 15;\r
          stroke-linecap: round;\r
          stroke-linejoin: round;\r
          stroke-miterlimit: 10;\r
        " x1="264.641" y1="367.54" x2="327.14" y2="324.275"/><line style="\r
          fill: none;\r
          stroke: #000000;\r
          stroke-width: 15;\r
          stroke-linecap: round;\r
          stroke-linejoin: round;\r
          stroke-miterlimit: 10;\r
        " x1="335.24" y1="420" x2="317.58" y2="458.04"/><line style="\r
          fill: none;\r
          stroke: #000000;\r
          stroke-width: 15;\r
          stroke-linecap: round;\r
          stroke-linejoin: round;\r
          stroke-miterlimit: 10;\r
        " x1="365.42" y1="354.99" x2="349.98" y2="388.25"/><path style="\r
          fill: none;\r
          stroke: #000000;\r
          stroke-width: 15;\r
          stroke-linecap: round;\r
          stroke-linejoin: round;\r
          stroke-miterlimit: 10;\r
        " d="&#10;&#9;&#9;&#9;M337.07,266.11c-14.481,16.226-16.955,38.907-8.48,57.16c12.198,26.365,43.179,37.557,69.06,26.13"/><path style="\r
          fill: none;\r
          stroke: #000000;\r
          stroke-width: 15;\r
          stroke-linecap: round;\r
          stroke-linejoin: round;\r
          stroke-miterlimit: 10;\r
        " d="&#10;&#9;&#9;&#9;M114.09,339.63c4.39-1.26,8.16-4.51,9.91-9.1c2.29-6,8.01-9.69,14.07-9.69c4.907,0,5.826,2,10.76,2&#10;&#9;&#9;&#9;c6.016,0,11.752-3.643,14.06-9.68c2.29-6,8-9.69,14.07-9.69c3.551,0,5.135,1.068,7.09,1.54c7.171,1.837,14.948-1.942,17.73-9.23&#10;&#9;&#9;&#9;c2.653-6.632,8.993-10.222,15.36-9.63"/><path style="\r
          fill: none;\r
          stroke: #000000;\r
          stroke-width: 15;\r
          stroke-linecap: round;\r
          stroke-linejoin: round;\r
          stroke-miterlimit: 10;\r
        " d="&#10;&#9;&#9;&#9;M114.09,382.66c0.973,0.288,2.952,1.28,6.18,1.28c6.07,0,11.78-3.69,14.07-9.69c2.29-6,8.01-9.69,14.07-9.69&#10;&#9;&#9;&#9;c4.605,0,5.534,1.709,9.85,1.97c6.213,0.414,12.476-3.218,14.97-9.65c2.891-7.576,11.422-11.716,19.44-8.69&#10;&#9;&#9;&#9;c7.75,2.977,16.481-0.911,19.45-8.69c1.05-2.75,2.82-5.02,5.02-6.66"/><path style="\r
          fill: none;\r
          stroke: #000000;\r
          stroke-width: 15;\r
          stroke-linecap: round;\r
          stroke-linejoin: round;\r
          stroke-miterlimit: 10;\r
        " d="&#10;&#9;&#9;&#9;M114.09,428.31c3.44-1.43,7.41-1.59,11.15-0.16c7.75,2.977,16.481-0.911,19.45-8.69c2.29-6,8-9.69,14.07-9.69&#10;&#9;&#9;&#9;c4.886,0,5.854,2,10.74,2c6.07,0,11.78-3.69,14.07-9.69c2.29-5.99,8.01-9.68,14.07-9.68c4.907,0,5.856,2,10.75,2&#10;&#9;&#9;&#9;c3.118,0,6.213-0.998,8.75-2.81"/><g><g><g><path style="\r
                fill: none;\r
                stroke: #000000;\r
                stroke-width: 15;\r
                stroke-linecap: round;\r
                stroke-miterlimit: 10;\r
              " d="M255.97,129.317&#10;&#9;&#9;&#9;&#9;&#9;&#9;c0,7.984-6.472,14.456-14.456,14.456c-7.984,0-14.456-6.472-14.456-14.456"/><path style="\r
                fill: none;\r
                stroke: #000000;\r
                stroke-width: 15;\r
                stroke-linecap: round;\r
                stroke-miterlimit: 10;\r
              " d="M284.881,129.317&#10;&#9;&#9;&#9;&#9;&#9;&#9;c0,7.984-6.472,14.456-14.456,14.456c-7.984,0-14.456-6.472-14.456-14.456"/></g></g><path style="\r
            fill: none;\r
            stroke: #000000;\r
            stroke-width: 15;\r
            stroke-linecap: round;\r
            stroke-linejoin: round;\r
            stroke-miterlimit: 10;\r
          " d="&#10;&#9;&#9;&#9;&#9;M208.213,117.501c0-7.602-6.163-13.765-13.765-13.765c-7.602,0-13.765,6.163-13.765,13.765"/><path style="\r
            fill: none;\r
            stroke: #000000;\r
            stroke-width: 15;\r
            stroke-linecap: round;\r
            stroke-linejoin: round;\r
            stroke-miterlimit: 10;\r
          " d="&#10;&#9;&#9;&#9;&#9;M303.727,117.501c0-7.602,6.163-13.765,13.765-13.765c7.602,0,13.765,6.163,13.765,13.765"/></g></g></g></svg>`,Sv='<svg xmlns="http://www.w3.org/2000/svg" class="icon icon-tabler icon-tabler-palette" width="24" height="24" viewBox="0 0 24 24" stroke-width="2" stroke="currentColor" fill="none" stroke-linecap="round" stroke-linejoin="round"><path stroke="none" d="M0 0h24v24H0z" fill="none"/><path d="M12 21a9 9 0 0 1 0 -18c4.97 0 9 3.582 9 8c0 1.06 -.474 2.078 -1.318 2.828c-.844 .75 -1.989 1.172 -3.182 1.172h-2.5a2 2 0 0 0 -1 3.75a1.3 1.3 0 0 1 -1 2.25"/><path d="M8.5 10.5m-1 0a1 1 0 1 0 2 0a1 1 0 1 0 -2 0"/><path d="M12.5 7.5m-1 0a1 1 0 1 0 2 0a1 1 0 1 0 -2 0"/><path d="M16.5 10.5m-1 0a1 1 0 1 0 2 0a1 1 0 1 0 -2 0"/></svg>',Mv='<svg xmlns="http://www.w3.org/2000/svg" class="icon icon-tabler icon-tabler-pencil" width="24" height="24" viewBox="0 0 24 24" stroke-width="2" stroke="currentColor" fill="none" stroke-linecap="round" stroke-linejoin="round"><path stroke="none" d="M0 0h24v24H0z" fill="none"/><path d="M4 20h4l10.5 -10.5a2.828 2.828 0 1 0 -4 -4l-10.5 10.5v4"/><path d="M13.5 6.5l4 4"/></svg>',Av='<svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" class="icon icon-tabler icons-tabler-outline icon-tabler-pencil-cog"><path stroke="none" d="M0 0h24v24H0z" fill="none"/><path d="M4 20h4l10.5 -10.5a2.828 2.828 0 1 0 -4 -4l-10.5 10.5v4"/><path d="M13.5 6.5l4 4"/><path d="M19.001 19m-2 0a2 2 0 1 0 4 0a2 2 0 1 0 -4 0"/><path d="M19.001 15.5v1.5"/><path d="M19.001 21v1.5"/><path d="M22.032 17.25l-1.299 .75"/><path d="M17.27 20l-1.3 .75"/><path d="M15.97 17.25l1.3 .75"/><path d="M20.733 20l1.3 .75"/></svg>',Iv='<svg xmlns="http://www.w3.org/2000/svg" class="icon icon-tabler icon-tabler-photo" width="24" height="24" viewBox="0 0 24 24" stroke-width="2" stroke="currentColor" fill="none" stroke-linecap="round" stroke-linejoin="round"><path stroke="none" d="M0 0h24v24H0z" fill="none"/><path d="M15 8h.01"/><path d="M3 6a3 3 0 0 1 3 -3h12a3 3 0 0 1 3 3v12a3 3 0 0 1 -3 3h-12a3 3 0 0 1 -3 -3v-12z"/><path d="M3 16l5 -5c.928 -.893 2.072 -.893 3 0l5 5"/><path d="M14 14l1 -1c.928 -.893 2.072 -.893 3 0l3 3"/></svg>',Ov='<svg xmlns="http://www.w3.org/2000/svg" class="icon icon-tabler icon-tabler-photo-off" width="24" height="24" viewBox="0 0 24 24" stroke-width="2" stroke="currentColor" fill="none" stroke-linecap="round" stroke-linejoin="round"><path stroke="none" d="M0 0h24v24H0z" fill="none"/><path d="M15 8h.01"/><path d="M7 3h11a3 3 0 0 1 3 3v11m-.856 3.099a2.991 2.991 0 0 1 -2.144 .901h-12a3 3 0 0 1 -3 -3v-12c0 -.845 .349 -1.608 .91 -2.153"/><path d="M3 16l5 -5c.928 -.893 2.072 -.893 3 0l5 5"/><path d="M16.33 12.338c.574 -.054 1.155 .166 1.67 .662l3 3"/><path d="M3 3l18 18" color="orange"/></svg>',Cv='<svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" class="icon icon-tabler icons-tabler-outline icon-tabler-pin"><path stroke="none" d="M0 0h24v24H0z" fill="none"/><path d="M15 4.5l-4 4l-4 1.5l-1.5 1.5l7 7l1.5 -1.5l1.5 -4l4 -4"/><path d="M9 15l-4.5 4.5"/><path d="M14.5 4l5.5 5.5"/></svg>',Tv='<svg xmlns="http://www.w3.org/2000/svg" class="icon icon-tabler icon-tabler-player-pause" width="24" height="24" viewBox="0 0 24 24" stroke-width="2" stroke="currentColor" fill="none" stroke-linecap="round" stroke-linejoin="round"><path stroke="none" d="M0 0h24v24H0z" fill="none"/><path d="M6 5m0 1a1 1 0 0 1 1 -1h2a1 1 0 0 1 1 1v12a1 1 0 0 1 -1 1h-2a1 1 0 0 1 -1 -1z"/><path d="M14 5m0 1a1 1 0 0 1 1 -1h2a1 1 0 0 1 1 1v12a1 1 0 0 1 -1 1h-2a1 1 0 0 1 -1 -1z"/></svg>',Lv='<svg xmlns="http://www.w3.org/2000/svg" class="icon icon-tabler icon-tabler-player-play" width="24" height="24" viewBox="0 0 24 24" stroke-width="2" stroke="currentColor" fill="none" stroke-linecap="round" stroke-linejoin="round"><path stroke="none" d="M0 0h24v24H0z" fill="none"/><path d="M7 4v16l13 -8z"/></svg>',Pv='<svg xmlns="http://www.w3.org/2000/svg" class="icon icon-tabler icon-tabler-refresh" width="24" height="24" viewBox="0 0 24 24" stroke-width="2" stroke="currentColor" fill="none" stroke-linecap="round" stroke-linejoin="round"><path stroke="none" d="M0 0h24v24H0z" fill="none"/><path d="M20 11a8.1 8.1 0 0 0 -15.5 -2m-.5 -4v4h4"/><path d="M4 13a8.1 8.1 0 0 0 15.5 2m.5 4v-4h-4"/></svg>',Rv='<svg xmlns="http://www.w3.org/2000/svg" class="icon icon-tabler icon-tabler-settings" width="24" height="24" viewBox="0 0 24 24" stroke-width="2" stroke="currentColor" fill="none" stroke-linecap="round" stroke-linejoin="round"><path stroke="none" d="M0 0h24v24H0z" fill="none"/><path d="M10.325 4.317c.426 -1.756 2.924 -1.756 3.35 0a1.724 1.724 0 0 0 2.573 1.066c1.543 -.94 3.31 .826 2.37 2.37a1.724 1.724 0 0 0 1.065 2.572c1.756 .426 1.756 2.924 0 3.35a1.724 1.724 0 0 0 -1.066 2.573c.94 1.543 -.826 3.31 -2.37 2.37a1.724 1.724 0 0 0 -2.572 1.065c-.426 1.756 -2.924 1.756 -3.35 0a1.724 1.724 0 0 0 -2.573 -1.066c-1.543 .94 -3.31 -.826 -2.37 -2.37a1.724 1.724 0 0 0 -1.065 -2.572c-1.756 -.426 -1.756 -2.924 0 -3.35a1.724 1.724 0 0 0 1.066 -2.573c-.94 -1.543 .826 -3.31 2.37 -2.37c1 .608 2.296 .07 2.572 -1.065z"/><path d="M9 12a3 3 0 1 0 6 0a3 3 0 0 0 -6 0"/></svg>',$v='<svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" class="icon icon-tabler icons-tabler-outline icon-tabler-settings-off"><path stroke="none" d="M0 0h24v24H0z" fill="none"/><path d="M9.451 5.437c.418 -.218 .75 -.609 .874 -1.12c.426 -1.756 2.924 -1.756 3.35 0a1.724 1.724 0 0 0 2.573 1.066c1.543 -.94 3.31 .826 2.37 2.37a1.724 1.724 0 0 0 1.065 2.572c1.756 .426 1.756 2.924 0 3.35c-.486 .118 -.894 .44 -1.123 .878m-.188 3.803c-.517 .523 -1.349 .734 -2.125 .262a1.724 1.724 0 0 0 -2.572 1.065c-.426 1.756 -2.924 1.756 -3.35 0a1.724 1.724 0 0 0 -2.573 -1.066c-1.543 .94 -3.31 -.826 -2.37 -2.37a1.724 1.724 0 0 0 -1.065 -2.572c-1.756 -.426 -1.756 -2.924 0 -3.35a1.724 1.724 0 0 0 1.066 -2.573c-.472 -.774 -.262 -1.604 .259 -2.121"/><path d="M9.889 9.869a3 3 0 1 0 4.226 4.26m.592 -3.424a3.012 3.012 0 0 0 -1.419 -1.415"/><path d="M3 3l18 18"/></svg>',Dv='<svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" class="icon icon-tabler icons-tabler-outline icon-tabler-spacing-horizontal"><path stroke="none" d="M0 0h24v24H0z" fill="none"/><path d="M20 20h-2a2 2 0 0 1 -2 -2v-12a2 2 0 0 1 2 -2h2"/><path d="M4 20h2a2 2 0 0 0 2 -2v-12a2 2 0 0 0 -2 -2h-2"/><path d="M12 8v8"/></svg>',zv='<svg xmlns="http://www.w3.org/2000/svg" class="icon icon-tabler icon-tabler-spacing-vertical" width="24" height="24" viewBox="0 0 24 24" stroke-width="2" stroke="currentColor" fill="none" stroke-linecap="round" stroke-linejoin="round"><path stroke="none" d="M0 0h24v24H0z" fill="none"/><path d="M4 20v-2a2 2 0 0 1 2 -2h12a2 2 0 0 1 2 2v2"/><path d="M4 4v2a2 2 0 0 0 2 2h12a2 2 0 0 0 2 -2v-2"/><path d="M16 12h-8"/></svg>',Bv='<svg xmlns="http://www.w3.org/2000/svg" class="icon icon-tabler icon-tabler-sun" width="24" height="24" viewBox="0 0 24 24" stroke-width="2" stroke="currentColor" fill="none" stroke-linecap="round" stroke-linejoin="round"><path stroke="none" d="M0 0h24v24H0z" fill="none"/><path d="M12 12m-4 0a4 4 0 1 0 8 0a4 4 0 1 0 -8 0"/><path d="M3 12h1m8 -9v1m8 8h1m-9 8v1m-6.4 -15.4l.7 .7m12.1 -.7l-.7 .7m0 11.4l.7 .7m-12.1 -.7l-.7 .7"/></svg>',Nv='<svg xmlns="http://www.w3.org/2000/svg" class="icon icon-tabler icon-tabler-trash" width="24" height="24" viewBox="0 0 24 24" stroke-width="2" stroke="currentColor" fill="none" stroke-linecap="round" stroke-linejoin="round"><path stroke="none" d="M0 0h24v24H0z" fill="none"/><path d="M4 7l16 0"/><path d="M10 11l0 6"/><path d="M14 11l0 6"/><path d="M5 7l1 12a2 2 0 0 0 2 2h8a2 2 0 0 0 2 -2l1 -12"/><path d="M9 7v-3a1 1 0 0 1 1 -1h4a1 1 0 0 1 1 1v3"/></svg>',Hv='<svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" class="icon icon-tabler icons-tabler-outline icon-tabler-world-cog"><path stroke="none" d="M0 0h24v24H0z" fill="none"/><path d="M21 12a9 9 0 1 0 -8.979 9"/><path d="M3.6 9h16.8"/><path d="M3.6 15h8.9"/><path d="M11.5 3a17 17 0 0 0 0 18"/><path d="M12.5 3a16.992 16.992 0 0 1 2.522 10.376"/><path d="M19.001 19m-2 0a2 2 0 1 0 4 0a2 2 0 1 0 -4 0"/><path d="M19.001 15.5v1.5"/><path d="M19.001 21v1.5"/><path d="M22.032 17.25l-1.299 .75"/><path d="M17.27 20l-1.3 .75"/><path d="M15.97 17.25l1.3 .75"/><path d="M20.733 20l1.3 .75"/></svg>',Fv='<svg xmlns="http://www.w3.org/2000/svg" class="icon icon-tabler icon-tabler-x" width="24" height="24" viewBox="0 0 24 24" stroke-width="2" stroke="currentColor" fill="none" stroke-linecap="round" stroke-linejoin="round"><path stroke="none" d="M0 0h24v24H0z" fill="none"/><path d="M18 6l-12 12"/><path d="M6 6l12 12"/></svg>',Gv='<svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" class="icon icon-tabler icons-tabler-outline icon-tabler-zoom"><path stroke="none" d="M0 0h24v24H0z" fill="none"/><path d="M10 10m-7 0a7 7 0 1 0 14 0a7 7 0 1 0 -14 0"/><path d="M21 21l-6 -6"/></svg>',Uv='<svg xmlns="http://www.w3.org/2000/svg" class="icon icon-tabler icon-tabler-zoom-cancel" width="24" height="24" viewBox="0 0 24 24" stroke-width="2" stroke="currentColor" fill="none" stroke-linecap="round" stroke-linejoin="round"><path stroke="none" d="M0 0h24v24H0z" fill="none"/><path d="M10 10m-7 0a7 7 0 1 0 14 0a7 7 0 1 0 -14 0"/><path d="M8 8l4 4"/><path d="M12 8l-4 4"/><path d="M21 21l-6 -6"/></svg>',Wv='<svg xmlns="http://www.w3.org/2000/svg" class="icon icon-tabler icon-tabler-zoom-in" width="24" height="24" viewBox="0 0 24 24" stroke-width="2" stroke="currentColor" fill="none" stroke-linecap="round" stroke-linejoin="round"><path stroke="none" d="M0 0h24v24H0z" fill="none"/><path d="M10 10m-7 0a7 7 0 1 0 14 0a7 7 0 1 0 -14 0"/><path d="M7 10l6 0"/><path d="M10 7l0 6"/><path d="M21 21l-6 -6"/></svg>',Vv='<svg xmlns="http://www.w3.org/2000/svg" class="icon icon-tabler icon-tabler-zoom-in-area" width="24" height="24" viewBox="0 0 24 24" stroke-width="2" stroke="currentColor" fill="none" stroke-linecap="round" stroke-linejoin="round"><path stroke="none" d="M0 0h24v24H0z" fill="none"/><path d="M15 13v4"/><path d="M13 15h4"/><path d="M15 15m-5 0a5 5 0 1 0 10 0a5 5 0 1 0 -10 0"/><path d="M22 22l-3 -3"/><path d="M6 18h-1a2 2 0 0 1 -2 -2v-1"/><path d="M3 11v-1"/><path d="M3 6v-1a2 2 0 0 1 2 -2h1"/><path d="M10 3h1"/><path d="M15 3h1a2 2 0 0 1 2 2v1"/></svg>',Zv='<svg xmlns="http://www.w3.org/2000/svg" class="icon icon-tabler icon-tabler-zoom-out" width="24" height="24" viewBox="0 0 24 24" stroke-width="2" stroke="currentColor" fill="none" stroke-linecap="round" stroke-linejoin="round"><path stroke="none" d="M0 0h24v24H0z" fill="none"/><path d="M10 10m-7 0a7 7 0 1 0 14 0a7 7 0 1 0 -14 0"/><path d="M7 10l6 0"/><path d="M21 21l-6 -6"/></svg>',qv='<svg xmlns="http://www.w3.org/2000/svg" class="icon icon-tabler icon-tabler-zoom-out-area" width="24" height="24" viewBox="0 0 24 24" stroke-width="2" stroke="currentColor" fill="none" stroke-linecap="round" stroke-linejoin="round"><path stroke="none" d="M0 0h24v24H0z" fill="none"/><path d="M13 15h4"/><path d="M15 15m-5 0a5 5 0 1 0 10 0a5 5 0 1 0 -10 0"/><path d="M22 22l-3 -3"/><path d="M6 18h-1a2 2 0 0 1 -2 -2v-1"/><path d="M3 11v-1"/><path d="M3 6v-1a2 2 0 0 1 2 -2h1"/><path d="M10 3h1"/><path d="M15 3h1a2 2 0 0 1 2 2v1"/></svg>',jv='<svg xmlns="http://www.w3.org/2000/svg" class="icon icon-tabler icon-tabler-zoom-pan" width="24" height="24" viewBox="0 0 24 24" stroke-width="2" stroke="currentColor" fill="none" stroke-linecap="round" stroke-linejoin="round"><path stroke="none" d="M0 0h24v24H0z" fill="none"/><path d="M12 12m-3 0a3 3 0 1 0 6 0a3 3 0 1 0 -6 0"/><path d="M17 17l-2.5 -2.5"/><path d="M10 5l2 -2l2 2"/><path d="M19 10l2 2l-2 2"/><path d="M5 10l-2 2l2 2"/><path d="M10 19l2 2l2 -2"/></svg>',Kv=cn({IconAdjustmentsHorizontal:()=>s5,IconAlertCircle:()=>l5,IconApiBook:()=>c5,IconArrowAutofitDown:()=>d5,IconArrowAutofitHeight:()=>u5,IconArrowAutofitLeft:()=>h5,IconArrowAutofitRight:()=>f5,IconArrowAutofitWidth:()=>p5,IconArrowBigLeft:()=>g5,IconArrowBigRight:()=>m5,IconArrowsHorizontal:()=>v5,IconArrowsLeftRight:()=>b5,IconArrowsMove:()=>w5,IconArrowsMoveVertical:()=>_5,IconArrowsVertical:()=>y5,IconBook:()=>k5,IconBookArrowLeft:()=>E5,IconBookArrowRight:()=>x5,IconBookOff:()=>S5,IconBookUpload:()=>M5,IconBookmark:()=>A5,IconBookmarkOff:()=>I5,IconBookmarks:()=>O5,IconBooksReturn:()=>C5,IconBoxAlignTop:()=>T5,IconCategory:()=>B5,IconCheck:()=>N5,IconChevronLeft:()=>H5,IconChevronRight:()=>F5,IconCircleCheck:()=>G5,IconCircleX:()=>U5,IconComic1:()=>P5,IconComic1Flat:()=>L5,IconComic2:()=>$5,IconComic2Flat:()=>R5,IconComic3:()=>z5,IconComic3Flat:()=>D5,IconDeviceDesktop:()=>W5,IconDeviceFloppy:()=>V5,IconDeviceMobile:()=>Z5,IconDeviceTablet:()=>q5,IconDotsVertical:()=>j5,IconEReader1:()=>Y5,IconEReader1Flat:()=>K5,IconEReader2:()=>J5,IconEReader2Flat:()=>X5,IconExternalLink:()=>Q5,IconEye:()=>ev,IconEyeOff:()=>tv,IconFileDownload:()=>rv,IconFilePercent:()=>nv,IconFolderOpen:()=>ov,IconHandClick:()=>iv,IconHelp:()=>av,IconInfoCircle:()=>sv,IconKeyboard:()=>lv,IconLayoutBottombar:()=>cv,IconLayoutBottombarInactive:()=>dv,IconLayoutDashboard:()=>uv,IconLayoutSidebar:()=>hv,IconLayoutSidebarInactive:()=>fv,IconLayoutSidebarRight:()=>pv,IconLayoutSidebarRightInactive:()=>gv,IconListNumbers:()=>mv,IconLoader2:()=>vv,IconLocationCog:()=>bv,IconMenu2:()=>wv,IconMenuDeep:()=>_v,IconMessage:()=>yv,IconMoon:()=>kv,IconPage:()=>xv,IconPageFlat:()=>Ev,IconPalette:()=>Sv,IconPencil:()=>Mv,IconPencilCog:()=>Av,IconPhoto:()=>Iv,IconPhotoOff:()=>Ov,IconPin:()=>Cv,IconPlayerPause:()=>Tv,IconPlayerPlay:()=>Lv,IconRefresh:()=>Pv,IconSettings:()=>Rv,IconSettingsOff:()=>$v,IconSpacingHorizontal:()=>Dv,IconSpacingVertical:()=>zv,IconSun:()=>Bv,IconTrash:()=>Nv,IconWorldCog:()=>Hv,IconX:()=>Fv,IconZoom:()=>Gv,IconZoomCancel:()=>Uv,IconZoomIn:()=>Wv,IconZoomInArea:()=>Vv,IconZoomOut:()=>Zv,IconZoomOutArea:()=>qv,IconZoomPan:()=>jv}),Rl=cn({IconAdjustmentsHorizontal:()=>r4,IconAlertCircle:()=>C4,IconApiBook:()=>n4,IconArrowAutofitDown:()=>a4,IconArrowAutofitHeight:()=>s4,IconArrowAutofitLeft:()=>l4,IconArrowAutofitRight:()=>c4,IconArrowAutofitWidth:()=>d4,IconArrowBigLeft:()=>u4,IconArrowBigRight:()=>h4,IconArrowsHorizontal:()=>o4,IconArrowsLeftRight:()=>i4,IconArrowsMove:()=>f4,IconArrowsMoveVertical:()=>p4,IconArrowsVertical:()=>g4,IconBook:()=>m4,IconBookArrowLeft:()=>b4,IconBookArrowRight:()=>w4,IconBookOff:()=>v4,IconBookUpload:()=>y4,IconBookmark:()=>k4,IconBookmarkOff:()=>E4,IconBookmarks:()=>x4,IconBooksReturn:()=>_4,IconBoxAlignTop:()=>S4,IconCategory:()=>M4,IconCheck:()=>A4,IconChevronLeft:()=>I4,IconChevronRight:()=>O4,IconCircleCheck:()=>T4,IconCircleX:()=>L4,IconComic1:()=>$4,IconComic1Flat:()=>D4,IconComic2:()=>z4,IconComic2Flat:()=>B4,IconComic3:()=>N4,IconComic3Flat:()=>H4,IconDeviceDesktop:()=>F4,IconDeviceFloppy:()=>G4,IconDeviceMobile:()=>U4,IconDeviceTablet:()=>W4,IconDotsVertical:()=>V4,IconEReader1:()=>Z4,IconEReader1Flat:()=>q4,IconEReader2:()=>j4,IconEReader2Flat:()=>K4,IconExternalLink:()=>Y4,IconEye:()=>X4,IconEyeOff:()=>J4,IconFileDownload:()=>Q4,IconFilePercent:()=>e3,IconFolderOpen:()=>t3,IconHandClick:()=>r3,IconHelp:()=>P4,IconInfoCircle:()=>R4,IconKeyboard:()=>n3,IconLayoutBottombar:()=>i3,IconLayoutBottombarInactive:()=>a3,IconLayoutDashboard:()=>o3,IconLayoutSidebar:()=>s3,IconLayoutSidebarInactive:()=>l3,IconLayoutSidebarRight:()=>c3,IconLayoutSidebarRightInactive:()=>d3,IconListNumbers:()=>u3,IconLoader2:()=>h3,IconLocationCog:()=>f3,IconMenu2:()=>p3,IconMenuDeep:()=>g3,IconMessage:()=>m3,IconMoon:()=>v3,IconPage:()=>b3,IconPageFlat:()=>w3,IconPalette:()=>_3,IconPencil:()=>y3,IconPencilCog:()=>k3,IconPhoto:()=>u0,IconPhotoOff:()=>h0,IconPin:()=>E3,IconPlayerPause:()=>x3,IconPlayerPlay:()=>S3,IconRefresh:()=>M3,IconSettings:()=>A3,IconSettingsOff:()=>I3,IconSpacingHorizontal:()=>O3,IconSpacingVertical:()=>C3,IconSun:()=>T3,IconTrash:()=>L3,IconWorldCog:()=>P3,IconX:()=>R3,IconZoom:()=>$3,IconZoomCancel:()=>D3,IconZoomIn:()=>z3,IconZoomInArea:()=>B3,IconZoomOut:()=>N3,IconZoomOutArea:()=>H3,IconZoomPan:()=>F3});function Yv(e){return[...e.matchAll(/([^{}]+)\s*\{([^}]+)\}/g)].map(t=>{const n=t[1].trim(),o=t[2],a=/color:\s*([^;]+)/.exec(o);if(a){const s=a[1].trim();return{selectors:n.split(",").map(c=>c.trim().replace(/\s\s+/g," ")),color:s}}return null}).filter(t=>t!==null)}var Xv=Yv(a5),Ra=new Map;for(const e of Xv)for(const t of e.selectors){const n=t.match(/^\s*\.([^ ]+)\s*(.*)$/);if(!n)continue;const[,o,a]=n;let s=a.trim();s.startsWith(">")&&(s=s.substring(1).trim()),s===""&&(s="*"),Ra.has(o)||Ra.set(o,[]),Ra.get(o)?.push({subSelector:s,color:e.color})}var Jv=new DOMParser,Qv=new XMLSerializer;function e4(e,t){const n=Ra.get(t);if(!n?.length)return e;const o=Jv.parseFromString(e,"image/svg+xml").documentElement;if(o.querySelector("parsererror"))return console.error(`Error parsing SVG for ${t}`),e;for(const{subSelector:a,color:s}of n)try{o.querySelectorAll(a).forEach(c=>{c.setAttribute("stroke",s)})}catch(c){console.error(`Invalid selector "${a}" for ${t}`,c)}return Qv.serializeToString(o)}var t4=Te.default.mapValues(Kv,(e,t)=>e4(e,`icon-tabler-${Te.default.kebabCase(t.replace(/^Icon/,""))}`)),{IconAdjustmentsHorizontal:r4,IconApiBook:n4,IconArrowsHorizontal:o4,IconArrowsLeftRight:i4,IconArrowAutofitDown:a4,IconArrowAutofitHeight:s4,IconArrowAutofitLeft:l4,IconArrowAutofitRight:c4,IconArrowAutofitWidth:d4,IconArrowBigLeft:u4,IconArrowBigRight:h4,IconArrowsMove:f4,IconArrowsMoveVertical:p4,IconArrowsVertical:g4,IconBook:m4,IconBookOff:v4,IconBookArrowLeft:b4,IconBookArrowRight:w4,IconBooksReturn:_4,IconBookUpload:y4,IconBookmark:k4,IconBookmarkOff:E4,IconBookmarks:x4,IconBoxAlignTop:S4,IconCategory:M4,IconCheck:A4,IconChevronLeft:I4,IconChevronRight:O4,IconAlertCircle:C4,IconCircleCheck:T4,IconCircleX:L4,IconHelp:P4,IconInfoCircle:R4,IconComic1:$4,IconComic1Flat:D4,IconComic2:z4,IconComic2Flat:B4,IconComic3:N4,IconComic3Flat:H4,IconDeviceDesktop:F4,IconDeviceFloppy:G4,IconDeviceMobile:U4,IconDeviceTablet:W4,IconDotsVertical:V4,IconEReader1:Z4,IconEReader1Flat:q4,IconEReader2:j4,IconEReader2Flat:K4,IconExternalLink:Y4,IconEye:X4,IconEyeOff:J4,IconFileDownload:Q4,IconFilePercent:e3,IconFolderOpen:t3,IconHandClick:r3,IconKeyboard:n3,IconLayoutDashboard:o3,IconLayoutBottombar:i3,IconLayoutBottombarInactive:a3,IconLayoutSidebar:s3,IconLayoutSidebarInactive:l3,IconLayoutSidebarRight:c3,IconLayoutSidebarRightInactive:d3,IconListNumbers:u3,IconLoader2:h3,IconLocationCog:f3,IconMenu2:p3,IconMenuDeep:g3,IconMessage:m3,IconMoon:v3,IconPage:b3,IconPageFlat:w3,IconPalette:_3,IconPencil:y3,IconPencilCog:k3,IconPhoto:u0,IconPhotoOff:h0,IconPin:E3,IconPlayerPause:x3,IconPlayerPlay:S3,IconRefresh:M3,IconSettings:A3,IconSettingsOff:I3,IconSpacingHorizontal:O3,IconSpacingVertical:C3,IconSun:T3,IconTrash:L3,IconWorldCog:P3,IconX:R3,IconZoom:$3,IconZoomCancel:D3,IconZoomIn:z3,IconZoomInArea:B3,IconZoomOut:N3,IconZoomOutArea:H3,IconZoomPan:F3}=t4;function D(e,t,n,o){var a=arguments.length,s=a<3?t:o===null?o=Object.getOwnPropertyDescriptor(t,n):o,c;if(typeof Reflect=="object"&&typeof Reflect.decorate=="function")s=Reflect.decorate(e,t,n,o);else for(var l=e.length-1;l>=0;l--)(c=e[l])&&(s=(a<3?c(s):a>3?c(t,n,s):c(t,n))||s);return a>3&&s&&Object.defineProperty(t,n,s),s}var f0=new Map;function p0(e){let t=f0.get(e);return t===void 0&&(t=i5(e),f0.set(e,t)),t}var ho=class extends nt{constructor(...t){super(...t),this.name="",this.variant="regular",this.family="classic",this.label="",this.size=""}static{this.styles=Ot`
    :host {
      --mov-icon-size: 1rem;
      display: inline-flex;
      align-items: center;
      justify-content: center;
      vertical-align: middle;
      line-height: 1;
      contain: layout style;
    }
    :host([hidden]) {
      display: none;
    }
    svg {
      width: var(--mov-icon-size, 1rem);
      height: var(--mov-icon-size, 1rem);
      display: block;
      color: inherit; /* This will inherit from the host element */
    }
  `}updated(t){if(super.updated(t),t.has("name")){const n=p0(this.name);Rl[n]?(this.dispatchEvent(new CustomEvent("load",{bubbles:!0,composed:!0})),this.dispatchEvent(new CustomEvent("wa-load",{bubbles:!0,composed:!0}))):(this.dispatchEvent(new CustomEvent("error",{bubbles:!0,composed:!0})),this.dispatchEvent(new CustomEvent("wa-error",{bubbles:!0,composed:!0})))}}render(){const t=p0(this.name),n=Rl[t];if(!n)return Se;const o=this.size?`--mov-icon-size: ${this.size};`:"";return Q`<span
      role=${this.label?"img":Se}
      aria-label=${this.label||Se}
      aria-hidden=${this.label?Se:"true"}
      style=${o}
      >${d0(n)}</span
    >`}};D([K({type:String})],ho.prototype,"name",void 0),D([K({type:String,reflect:!0})],ho.prototype,"variant",void 0),D([K({type:String,reflect:!0})],ho.prototype,"family",void 0),D([K({type:String})],ho.prototype,"label",void 0),D([K({type:String})],ho.prototype,"size",void 0),ho=D([dt("mov-icon")],ho);function G3(e,t){const n=document.createElement("style");return n.id=e,n.appendChild(document.createTextNode(t)),n}function $l(e,t){document.querySelector(`#${e}`)||(document.head??document.querySelector("head")).appendChild(G3(e,t))}function U3(e){document.querySelectorAll(`style[id="${e}"]`).forEach(t=>{t.remove()})}function W3(e,t){U3(e),$l(e,t)}var $a=".mov-toast-stack{z-index:2000;pointer-events:none;flex-direction:column;gap:.5rem;width:350px;max-width:100vw;max-height:100vh;padding:1rem;display:flex;position:fixed;overflow:hidden}.mov-toast-stack-top-start{top:0;left:0}.mov-toast-stack-top-center{align-items:center;top:0;left:50%;transform:translate(-50%)}.mov-toast-stack-top-end{top:0;right:0}.mov-toast-stack-bottom-start{flex-direction:column-reverse;bottom:0;left:0}.mov-toast-stack-bottom-center{flex-direction:column-reverse;align-items:center;bottom:0;left:50%;transform:translate(-50%)}.mov-toast-stack-bottom-end{flex-direction:column-reverse;bottom:0;right:0}:host{width:100%;display:block}.mov-toast{pointer-events:auto;background-color:var(--theme-background-color);color:var(--theme-text-color);border:1px solid var(--theme-border-color);opacity:0;visibility:hidden;border-radius:.5rem;flex-direction:column;width:100%;transition:transform .3s cubic-bezier(.4,0,.2,1),opacity .3s cubic-bezier(.4,0,.2,1),visibility .3s cubic-bezier(.4,0,.2,1);display:flex;overflow:hidden;box-shadow:0 4px 12px #00000026}:host([placement$=-end]) .mov-toast{transform:translate(110%)}:host([placement$=-start]) .mov-toast{transform:translate(-110%)}:host([placement=top-center]) .mov-toast{transform:translateY(-110%)}:host([placement=bottom-center]) .mov-toast{transform:translateY(110%)}:host([open]) .mov-toast{opacity:1;visibility:visible;transform:translate(0)}.mov-toast-body{align-items:flex-start;gap:.75rem;padding:.75rem 1rem;display:flex}.mov-toast-icon{flex-shrink:0;justify-content:center;align-items:center;margin-top:.125rem;font-size:20px;display:flex}.mov-toast-icon mov-icon{--mov-icon-size:1.25rem}.mov-toast-content{flex-direction:column;flex-grow:1;gap:.125rem;display:flex}.mov-toast-title{font-size:14px;font-weight:600;line-height:1.25}.mov-toast-description{opacity:.8;font-size:13px;line-height:1.4}.mov-toast-close{cursor:pointer;color:inherit;opacity:.5;background:0 0;border:none;flex-shrink:0;justify-content:center;align-items:center;margin-right:-.25rem;padding:.25rem;transition:opacity .2s;display:flex}.mov-toast-close:hover{opacity:1}.mov-toast-variant-primary .mov-toast-icon{color:var(--mov-color-fill-loud)}.mov-toast-variant-success .mov-toast-icon{color:#28a745}.mov-toast-variant-warning .mov-toast-icon{color:#ffc107}.mov-toast-variant-danger .mov-toast-icon{color:#dc3545}.mov-toast-variant-neutral .mov-toast-icon{color:var(--theme-text-color)}.mov-toast-variant-primary{border-left:4px solid var(--mov-color-fill-loud)}.mov-toast-variant-success{border-left:4px solid #28a745}.mov-toast-variant-warning{border-left:4px solid #ffc107}.mov-toast-variant-danger{border-left:4px solid #dc3545}.mov-toast-variant-neutral{border-left:4px solid var(--theme-border-color)}",Xr=class extends nt{constructor(...t){super(...t),this.open=!1,this.variant="primary",this.duration=3e3,this.closable=!1,this.title="",this.description="",this.placement="bottom-end"}static{this.styles=[Pe($a)]}async show(){if(!this.open)return await this.updateComplete,this.dispatchEvent(new CustomEvent("wa-show",{bubbles:!0,composed:!0})),this.open=!0,this.duration<1/0&&(this.autoHideTimeout=window.setTimeout(()=>this.hide(),this.duration)),new Promise(t=>{setTimeout(()=>{this.dispatchEvent(new CustomEvent("wa-after-show",{bubbles:!0,composed:!0})),t()},300)})}async hide(){if(this.open)return window.clearTimeout(this.autoHideTimeout),this.dispatchEvent(new CustomEvent("wa-hide",{bubbles:!0,composed:!0})),this.open=!1,new Promise(t=>{setTimeout(()=>{this.dispatchEvent(new CustomEvent("wa-after-hide",{bubbles:!0,composed:!0})),this.remove(),t()},300)})}handleCloseClick(){this.hide()}getDefaultIcon(){if(this.icon)return this.icon;switch(this.variant){case"success":return"IconCircleCheck";case"warning":return"IconAlertCircle";case"danger":return"IconCircleX";default:return"IconInfoCircle"}}render(){return Q`
      <div
        part="base"
        class=${Et({"mov-toast":!0,[`mov-toast-variant-${this.variant}`]:!0})}
        role="alert"
        aria-live="assertive"
        aria-atomic="true"
        aria-hidden=${this.open?"false":"true"}
      >
        <div class="mov-toast-body" part="body">
          <div class="mov-toast-icon" part="icon">
            <slot name="icon">
              <mov-icon name=${this.getDefaultIcon()}></mov-icon>
            </slot>
          </div>

          <div class="mov-toast-content" part="content">
            ${this.title?Q`<div class="mov-toast-title" part="title">${this.title}</div>`:""}
            <div class="mov-toast-description" part="description">
              <slot>${this.description}</slot>
            </div>
          </div>

          <slot name="action"></slot>

          ${this.closable?Q`
                <button
                  type="button"
                  class="mov-toast-close"
                  part="close-button"
                  @click=${this.handleCloseClick}
                  aria-label="Close"
                >
                  <mov-icon name="IconX"></mov-icon>
                </button>
              `:""}
        </div>
      </div>
    `}};D([K({type:Boolean,reflect:!0})],Xr.prototype,"open",void 0),D([K({reflect:!0})],Xr.prototype,"variant",void 0),D([K({type:Number})],Xr.prototype,"duration",void 0),D([K({type:Boolean})],Xr.prototype,"closable",void 0),D([K()],Xr.prototype,"title",void 0),D([K()],Xr.prototype,"description",void 0),D([K()],Xr.prototype,"icon",void 0),D([K({reflect:!0})],Xr.prototype,"placement",void 0),Xr=D([dt("mov-toast")],Xr);var ur=e=>{const t=e.placement||"bottom-end",n=`mov-toast-stack-${t}`;let o=document.querySelector(`.mov-toast-stack.${n}`);const a=$a.indexOf(":host"),s=a>-1?$a.substring(0,a).trim():$a;$l("mov-toast-stack-styles",s),o||(o=document.createElement("div"),o.className=`mov-toast-stack ${n}`,document.body.appendChild(o));const c=document.createElement("mov-toast");let l=e.variant||"primary";return l==="info"&&(l="primary"),l==="error"&&(l="danger"),c.variant=l,c.title=e.title||"",c.description=e.description||e.message||"",c.duration=e.duration??3e3,c.closable=e.closable??!0,c.placement=t,e.icon&&(c.icon=e.icon),o.appendChild(c),requestAnimationFrame(()=>{c.show()}),c};ur.info=e=>ur({...e,variant:"primary"}),ur.success=e=>ur({...e,variant:"success"}),ur.warning=e=>ur({...e,variant:"warning"}),ur.error=e=>ur({...e,variant:"danger"});var Ti=(e,t)=>{const n=(o,a)=>Te.default.transform(o,(s,c,l)=>{Te.default.isEqual(c,a[l])||(Te.default.isObject(c)&&Te.default.isObject(a[l])&&!Te.default.isArray(c)?s[l]=n(c,a[l]):s[l]=c)});return n(e,t)},V3={bookmarks:[],colorScheme:"dark",deviceMode:"auto",downloadZip:!1,enabled:!1,fitWidthIfOversize:!0,header:"scroll",hidePageControls:!1,lazyLoadImages:!1,lazyStart:50,loadMode:"wait",locale:"en_US",maxReload:5,minZoom:30,navbar:"bottom",pagination:"disabled",scrollHeight:25,theme:"#29487D",loadSpeed:"Extreme",viewMode:"WebComic",zoomMode:"percent",zoomStep:30,zoomValue:100,keybinds:{SCROLL_UP:["up","W","num_8"],SCROLL_DOWN:["down","S","num_2"],NEXT_CHAPTER:["right","/","D","num_6"],PREVIOUS_CHAPTER:["left",";","A","num_4"],RETURN_CHAPTER_LIST:["backspace","del","num_decimal"],ENLARGE:["-","num_add","E"],REDUCE:["=","num_subtract","Q"],RESTORE:["9","num_divide","R"],FIT_WIDTH:["0","num_multiply","F"],FIT_HEIGHT:["H","num_0"],SETTINGS:["num_divide","num_5","X"],VIEW_MODE_WEBCOMIC:["C"],VIEW_MODE_VERTICAL:["V"],VIEW_MODE_LEFT:["N"],VIEW_MODE_RIGHT:["B"],VIEW_MODE_GALLERY:["G"],SCROLL_START:["space"],INCREASE_SPEED:["."],DECREASE_SPEED:[","],TOGGLE_CONTROLS:["L"],GO_TO_PAGE:["P"]}},Z3={lazyLoadImages:!0,fitWidthIfOversize:!0,navbar:"disabled",viewMode:"WebComic",header:"scroll",hidePageControls:!0,pagination:"disabled"},q3={loadSpeed:"All",lazyLoadImages:!1,downloadZip:!1,theme:"oklch(44.6% 0.043 257.281)"};function Gr(e=!0){const t={...V3,theme:e?"#29487D":"#004526"};let n=Sg()?Te.default.defaultsDeep(Z3,t):t;return ml()&&(n=Te.default.defaultsDeep(q3,n)),n}function j3(e,t){if(Array.isArray(e)&&Array.isArray(t)){if(e.length!==t.length)return!1;const n=s=>`${s.url}-${s.date}`,o=[...e].sort((s,c)=>n(s).localeCompare(n(c))),a=[...t].sort((s,c)=>n(s).localeCompare(n(c)));return Te.default.isEqual(o,a)}}function K3(e,t){if(e&&typeof e=="object"&&t&&typeof t=="object"){const n=e,o=t,a=Te.default.keys(n).sort((c,l)=>c.localeCompare(l)),s=Te.default.keys(o).sort((c,l)=>c.localeCompare(l));if(!Te.default.isEqual(a,s))return!1;for(const c of a){const l=n[c]?[...n[c]].sort((h,f)=>h.localeCompare(f)):[],u=o[c]?[...o[c]].sort((h,f)=>h.localeCompare(f)):[];if(!Te.default.isEqual(l,u))return!1}return!0}}function g0(e,t,n){if(n==="bookmarks")return j3(e,t);if(n==="keybinds")return K3(e,t)}function Da(e,t,n){if(e===t)return!1;if(n){const o={[n]:e},a={[n]:t};return!Te.default.isEqualWith(o,a,g0)}return!Te.default.isEqualWith(e,t,g0)}var rr=Te.default.defaultsDeep(_g(Gr()),Gr()),nr=Te.default.defaultsDeep(yg(Gr(!1)),Gr(!1)),fo=()=>nr?.enabled===!0,Dl=e=>fo()&&!["locale","bookmarks","keybinds"].includes(e),Tt=$u(fo()?{...nr,locale:rr.locale,keybinds:rr.keybinds,bookmarks:rr.bookmarks}:rr),Y3=new Map(Oa.map(e=>[e.ID,e])),po=Im(Tt,e=>Y3.get(e.locale)??Oa[1]);function zl(e=te("deviceMode")){return e==="auto"?ka():e}var Vt=$u({autoScroll:!1,chapter:Ml(),currentPage:0,device:zl(),manga:void 0,panel:"none",scrollToPage:void 0}),un=oo(0),go=oo(0),mo=oo(0),Li=oo(0),m0=oo(void 0);Vt.listen((e,t,n)=>{switch(n){case"manga":un.set(un.get()+1),go.set(go.get()+1),Li.set(Li.get()+1);break;case"images":m0.set(e.images),un.set(un.get()+1);break;case"device":un.set(un.get()+1),go.set(go.get()+1),mo.set(mo.get()+1);break;case"dialog":un.set(un.get()+1);break;case"autoScroll":case"download":go.set(go.get()+1);break;case"panel":mo.set(mo.get()+1);break;case"currentPage":Li.set(Li.get()+1)}});function v0(){const e=Vt.get().manga;return e!==void 0?Promise.resolve(e):new Promise(t=>{const n=Vt.listen((o,a,s)=>{s==="manga"&&o.manga!==void 0&&(n(),t(o.manga))})})}var b0=new Map;function zo(e){let t=b0.get(e);return t||(t=Ml(),b0.set(e,t)),t}function vo(e){if(e){const t=Dl(e)?nr[e]:rr[e],n=Tt.get()?.[e];Da(n,t,e)&&(Tt.setKey(e,t),xe("Refreshed Settings",e,t));return}for(const t in Tt.get()){const n=Tt.get()[t],o=Dl(t)?nr[t]:rr[t];Da(n,o)&&Tt.setKey(t,o)}xe("Refreshed All Settings")}function X3(e){const t=Te.default.defaultsDeep(e,Gr()),n=rr?Ti(t,rr):t;if(!Tn(n)){xe("Imported Global Settings",n),rr=t;for(const o in n)vo(o)}}Ou(Te.default.debounce(X3,300),"settings");function J3(e){const t=Te.default.defaultsDeep(e,Gr(!1)),n=nr?Ti(t,nr):t;if(!Tn(n)){xe("Imported Local Settings",n),nr=t;for(const o in n)vo(o)}}Ou(Te.default.debounce(J3,300),location.hostname);function te(e){return Tt.get()?.[e]}function Bo(e,t){const n=Tt.get()?.[e];Da(n,t,e)&&Tt.setKey(e,t)}function xt(e,t){Da(te(e),t,e)&&(Tt.setKey(e,t),Dl(e)?(nr[e]=t,Au(Ti(nr,Gr(!1)))):(rr[e]=t,kg(Ti(rr,Gr()))))}function No(e,t){Bo(e,t(te(e)))}function ye(e){return Vt.get()[e]}var w0=new Set(["images","manga","dialog","chapter"]),hn=null,za=!1;function _0(e,t,n){const o=e?.ref??zo(n);let a=e===void 0||e.ref!==o;if(!a&&e)for(const s in t){const c=s;if(!Object.is(e[c],t[c])){a=!0;break}}return a?{ref:o,...e,...t}:null}function Pi(){if(za=!1,!hn||hn.size===0)return;const e=hn;hn=null;const t=Vt.get().images;let n=null;for(const[o,a]of e){let s=(n??t)?.[o],c=!1;for(const l of a){const u=_0(s,l(s??{}),o);u&&(s=u,c=!0)}c&&s&&(n||(n={...t}),n[o]=s)}n&&Vt.setKey("images",n)}function Fe(e,t){e==="images"&&(hn=null,za=!1);const n=Vt.get()[e];Object.is(n,t)||!w0.has(e)&&Te.default.isEqual(n,t)||Vt.setKey(e,t)}function Q3(e,t){e==="images"&&Pi();const n=Vt.get()[e],o=t(n);Object.is(n,o)||!w0.has(e)&&Te.default.isEqual(n,o)||Vt.setKey(e,o)}function Jr(e,t){Pi();const n=Vt.get().images,o=n?.[e],a=_0(o,t(o??{}),e);a&&Vt.setKey("images",{...n,[e]:a})}function Pn(e,t){hn||(hn=new Map);let n=hn.get(e);n||(n=[],hn.set(e,n)),n.push(t),za||(za=!0,queueMicrotask(Pi))}function W(e){const t=po.get();return fg(t,e)?t?.[e]??Oa[1]?.[e]:`##MISSING_STRING_${e}##`}function y0(e=!1){return nr.enabled=e,Au(Ti(nr,Gr(!1))),xe("Local Settings ",e?"Enabled":"Disabled"),ur.info({title:"Changed Settings to",description:fo()?"Local":"Global",duration:2e3}),fo()}function eb(){fo()?(xu(location.hostname),nr=Gr(!1),y0(!1)):(xu("settings"),rr=Gr(),vo()),xe("Settings Reset")}var k0,E0=new Map;function Ho(e=location.href){const t=te("bookmarks");return t!==k0&&(k0=t,E0=new Map(t.map(n=>[n.url,n.page]))),E0.get(e)}function tb(e=null){Yt("Current Settings (Local:",fo(),") ",e?Tt.get()[e]:Tt.get(),`
Global Settings`,e?rr[e]:rr,`
Local Settings`,e?nr[e]:nr,`
AppState`,Vt.get())}bg("MOVSettings",tb);function Ba(){const e=te("pagination");return{pageSlider:e==="slider"||e==="both",screenEdgeArrows:e==="side-arrows"||e==="both"}}function x0(e,t){xt("pagination",e?t?"both":"slider":t?"side-arrows":"disabled")}var rb=(e,t,n)=>{if(n&&!["bookmarks","zoomValue"].includes(n)){const o=t[n],a=e[n];ur.info({title:`${n} Changed`,description:`from ${JSON.stringify(o)} to ${JSON.stringify(a)}`,duration:2e3})}};Tt.listen(Te.default.debounce(rb,300));var hr=e=>e??Se,nb=":host{--mov-font-size-scale:1;--mov-font-size-m:calc(16px * var(--mov-font-size-scale));--mov-font-size-s:round(calc(var(--mov-font-size-m) / 1.125), 1px);--mov-font-size-l:round(calc(var(--mov-font-size-m) * 1.125 * 1.125), 1px);--mov-border-width-s:.0625rem;--mov-border-radius-pill:9999px;--mov-transition-fast:75ms;--mov-font-weight-action:500;--mov-focus-ring:solid .1875rem var(--mov-color-fill-loud);--mov-focus-ring-offset:.0625rem;--mov-line-height-condensed:1.2;--mov-form-control-padding-block:.75em;--mov-form-control-padding-inline:1em;--mov-form-control-height:round(calc(2 * var(--mov-form-control-padding-block) + 1em * var(--mov-line-height-condensed)), 1px);display:inline-block}:host([size=small]){font-size:var(--mov-font-size-s)}:host([size=medium]){font-size:var(--mov-font-size-m)}:host([size=large]){font-size:var(--mov-font-size-l)}.button{box-sizing:border-box;user-select:none;white-space:nowrap;vertical-align:middle;transition-property:background,border,box-shadow,color;transition-duration:var(--mov-transition-fast);cursor:pointer;padding:0 var(--mov-form-control-padding-inline);font-family:inherit;font-size:inherit;font-weight:var(--mov-font-weight-action);line-height:calc(var(--mov-form-control-height) - var(--mov-border-width-s) * 2);height:var(--mov-form-control-height);border-radius:var(--mov-border-radius-m,.375rem);border-style:solid;border-width:var(--mov-border-width-s);background-color:var(--mov-color-fill-loud);color:var(--mov-color-on-loud);border-color:#0000;justify-content:center;align-items:center;text-decoration:none;display:inline-flex}:host([appearance~=plain]){& .button{color:var(--mov-color-on-quiet);background-color:#0000;border-color:#0000}@media (hover:hover){& .button:not(.disabled):not(.loading):hover{color:var(--mov-color-on-quiet);background-color:var(--mov-color-fill-quiet)}}& .button:not(.disabled):not(.loading):active{color:var(--mov-color-on-quiet);background-color:color-mix(in oklab, var(--mov-color-fill-quiet), var(--mov-color-mix-active))}}:host([appearance~=outlined]){& .button{color:var(--mov-color-on-quiet);border-color:var(--mov-color-border-loud);background-color:#0000}@media (hover:hover){& .button:not(.disabled):not(.loading):hover{color:var(--mov-color-on-quiet);background-color:var(--mov-color-fill-quiet)}}& .button:not(.disabled):not(.loading):active{color:var(--mov-color-on-quiet);background-color:color-mix(in oklab, var(--mov-color-fill-quiet), var(--mov-color-mix-active))}}:host([appearance~=filled]){& .button{color:var(--mov-color-on-normal);background-color:var(--mov-color-fill-normal);border-color:#0000}@media (hover:hover){& .button:not(.disabled):not(.loading):hover{color:var(--mov-color-on-normal);background-color:color-mix(in oklab, var(--mov-color-fill-normal), var(--mov-color-mix-hover))}}& .button:not(.disabled):not(.loading):active{color:var(--mov-color-on-normal);background-color:color-mix(in oklab, var(--mov-color-fill-normal), var(--mov-color-mix-active))}}:host([appearance~=filled][appearance~=outlined]) .button{border-color:var(--mov-color-border-normal)}:host([appearance~=accent]){& .button{color:var(--mov-color-on-loud);background-color:var(--mov-color-fill-loud);border-color:#0000}@media (hover:hover){& .button:not(.disabled):not(.loading):hover{background-color:color-mix(in oklab, var(--mov-color-fill-loud), var(--mov-color-mix-hover))}}& .button:not(.disabled):not(.loading):active{background-color:color-mix(in oklab, var(--mov-color-fill-loud), var(--mov-color-mix-active))}}.button:focus{outline:none}.button:focus-visible{outline:var(--mov-focus-ring);outline-offset:var(--mov-focus-ring-offset)}.button.disabled{opacity:.5;cursor:not-allowed}.button.disabled *{pointer-events:none}.button.is-icon-button{outline-offset:2px;width:var(--mov-form-control-height);aspect-ratio:1}:host([pill]) .button{border-radius:var(--mov-border-radius-pill)}.start,.end{pointer-events:none;flex:none;align-items:center;display:flex}.label{display:inline-block}.is-icon-button .label{display:flex}mov-icon[part~=caret]{align-self:center;align-items:center;display:flex}mov-icon[part~=caret]::part(svg){width:.875em;height:.875em}.loading{cursor:wait;position:relative}.loading .start,.loading .label,.loading .end,.loading .caret{visibility:hidden}.spinner{--indicator-color:currentColor;--track-color:color-mix(in oklab, currentColor, transparent 90%);border:2px solid var(--track-color);border-top-color:var(--indicator-color);border-radius:50%;width:1em;height:1em;font-size:1em;animation:1s linear infinite spin;position:absolute;top:calc(50% - .5em);left:calc(50% - .5em)}@keyframes spin{to{transform:rotate(360deg)}}slot[name=start]::slotted(*){margin-inline-end:.75em}slot[name=end]::slotted(*),.button:not(.visually-hidden-label) [part~=caret]{margin-inline-start:.75em}",mt=class extends nt{constructor(...t){super(...t),this.isIconButton=!1,this.hasLabel=!1,this.hasStart=!1,this.hasEnd=!1,this.title="",this.appearance="accent",this.variant="brand",this.size="medium",this.withCaret=!1,this.disabled=!1,this.loading=!1,this.pill=!1,this.type="button"}static{this.styles=[Pe(nb)]}handleClick(t){(this.disabled||this.loading)&&(t.preventDefault(),t.stopPropagation())}click(){this.button?.click()}focus(t){this.button?.focus(t)}blur(){this.button?.blur()}render(){const t=!!this.href,n={button:!0,"with-caret":this.withCaret,disabled:this.disabled,loading:this.loading,pill:this.pill,"has-label":this.hasLabel,"has-start":this.hasStart,"has-end":this.hasEnd,"is-icon-button":this.isIconButton},o=Q`
      <slot
        name="start"
        @slotchange=${this.handleLabelSlotChange}
        part="start"
        class="start"
      ></slot>
      <slot
        @slotchange=${this.handleLabelSlotChange}
        part="label"
        class="label"
      ></slot>
      <slot
        name="end"
        @slotchange=${this.handleLabelSlotChange}
        part="end"
        class="end"
      ></slot>
      ${this.withCaret?Q`<mov-icon
            part="caret"
            class="caret"
            name="IconChevronRight"
            style="transform: rotate(90deg)"
          ></mov-icon>`:""}
      ${this.loading?Q`<span
            part="spinner"
            class="spinner"
          ></span>`:""}
    `;return t?Q`
        <a
          part="base"
          class=${Et(n)}
          href=${hr(this.href)}
          target=${hr(this.target)}
          title=${hr(this.title)}
          role="button"
          aria-disabled=${this.disabled?"true":"false"}
          tabindex=${this.disabled?"-1":"0"}
          download=${hr(this.download)}
          @click=${this.handleClick}
        >
          ${o}
        </a>
      `:Q`
        <button
          part="base"
          class=${Et(n)}
          ?disabled=${this.disabled||this.loading}
          type=${hr(this.type)}
          title=${hr(this.title)}
          name=${hr(this.name)}
          value=${hr(this.value)}
          aria-disabled=${this.disabled?"true":"false"}
          tabindex=${this.disabled?"-1":"0"}
        >
          ${o}
        </button>
      `}handleLabelSlotChange(){const t=this.labelSlot?.assignedNodes({flatten:!0})??[],n=t.filter(c=>c.nodeType===Node.ELEMENT_NODE),o=t.filter(c=>c.nodeType===Node.TEXT_NODE&&c.textContent?.trim()!==""),a=c=>["wa-icon","mov-icon","svg"].includes(c.localName),s=n.some(a);this.isIconButton=o.length===0&&s}};D([Yr(".button")],mt.prototype,"button",void 0),D([Yr("slot:not([name])")],mt.prototype,"labelSlot",void 0),D([Ct()],mt.prototype,"isIconButton",void 0),D([Ct()],mt.prototype,"hasLabel",void 0),D([Ct()],mt.prototype,"hasStart",void 0),D([Ct()],mt.prototype,"hasEnd",void 0),D([K()],mt.prototype,"title",void 0),D([K({reflect:!0})],mt.prototype,"appearance",void 0),D([K({reflect:!0})],mt.prototype,"variant",void 0),D([K({reflect:!0})],mt.prototype,"size",void 0),D([K({attribute:"with-caret",type:Boolean,reflect:!0})],mt.prototype,"withCaret",void 0),D([K({type:Boolean,reflect:!0})],mt.prototype,"disabled",void 0),D([K({type:Boolean,reflect:!0})],mt.prototype,"loading",void 0),D([K({type:Boolean,reflect:!0})],mt.prototype,"pill",void 0),D([K()],mt.prototype,"type",void 0),D([K({reflect:!0})],mt.prototype,"name",void 0),D([K({reflect:!0})],mt.prototype,"value",void 0),D([K({reflect:!0})],mt.prototype,"href",void 0),D([K()],mt.prototype,"target",void 0),D([K({reflect:!0})],mt.prototype,"rel",void 0),D([K()],mt.prototype,"download",void 0),D([K({reflect:!0})],mt.prototype,"form",void 0),mt=D([dt("mov-button")],mt);var Ar=class extends nt{constructor(...t){super(...t),this.mode="burger",this.active=!1,this.label="",this.icon="",this.activeIcon="",this.appearance="accent",this.size="medium",this.disabled=!1,this.loading=!1}static{this.styles=Ot`
    :host {
      display: inline-flex;
      vertical-align: middle;
      --burger-size: 1.25rem;
      --burger-line-height: 2px;
      --burger-line-color: currentColor;
      --burger-transition-duration: 0.3s;
    }

    /* Base button styling */
    mov-button {
      position: relative;
    }

    /* Single icon modes - simple rotation in place */
    .single-icon-mode mov-icon {
      transition: transform 0.3s ease;
      display: block;
    }

    .chevron-icon {
      transform: rotate(0deg);
    }

    :host([active]) .chevron-icon {
      transform: rotate(90deg);
    }

    .expand-icon {
      transform: rotate(0deg);
    }

    :host([active]) .expand-icon {
      transform: rotate(180deg);
    }

    /* Two icon modes - positioned for smooth swap */
    .two-icon-mode {
      position: relative;
    }

    .two-icon-mode mov-icon {
      position: absolute;
      top: 50%;
      left: 50%;
      transform: translate(-50%, -50%);
      transition:
        opacity 0.25s ease,
        transform 0.3s ease;
    }

    /* Default state: inactive visible, active hidden */
    .inactive-icon {
      opacity: 1;
      transform: translate(-50%, -50%) scale(1);
    }

    .active-icon {
      opacity: 0;
      transform: translate(-50%, -50%) scale(0.8);
    }

    /* Active state: inactive hidden, active visible */
    :host([active]) .inactive-icon {
      opacity: 0;
      transform: translate(-50%, -50%) scale(0.8);
    }

    :host([active]) .active-icon {
      opacity: 1;
      transform: translate(-50%, -50%) scale(1);
    }

    /* Play-pause uses single icon swap without positioning issues */
    .play-pause-icon {
      transition: opacity 0.2s ease;
      display: block;
    }

    /* Burger Mode Styling */
    .burger-mode {
      display: flex;
      flex-direction: column;
      justify-content: center;
      align-items: center;
      width: var(--burger-size);
      height: var(--burger-size);
      position: relative;
    }

    .burger-line {
      width: 100%;
      height: var(--burger-line-height);
      background-color: var(--burger-line-color);
      border-radius: var(--burger-line-height);
      transition: transform var(--burger-transition-duration) ease,
                  opacity var(--burger-transition-duration) ease;
      position: absolute;
    }

    .burger-line:nth-child(1) { transform: translateY(-6px); }
    .burger-line:nth-child(2) { transform: translateY(0); }
    .burger-line:nth-child(3) { transform: translateY(6px); }

    :host([active]) .burger-line:nth-child(1) {
      transform: translateY(0) rotate(45deg);
    }

    :host([active]) .burger-line:nth-child(2) {
      opacity: 0;
      transform: translateX(4px);
    }

    :host([active]) .burger-line:nth-child(3) {
      transform: translateY(0) rotate(-45deg);
    }

    /* Size adjustments for burger */
    :host([size="small"]) { --burger-size: 1rem; }
    :host([size="large"]) { --burger-size: 1.5rem; }

    /* Simple click feedback without disrupting layout */
    mov-button:active {
      transform: scale(0.96);
    }

    /* Loading state */
    :host([loading]) mov-icon {
      animation: spin 1s linear infinite;
    }

    @keyframes spin {
      to {
        transform: rotate(360deg);
      }
    }

    /* Hover effects */
    mov-button:hover:not(:disabled) {
      filter: brightness(1.05);
    }

    /* Focus visible enhancement */
    mov-button:focus-visible {
      outline: 2px solid var(--mov-color-fill-loud, currentColor);
      outline-offset: 2px;
    }

    /* Ensure proper centering for all modes */
    mov-button.single-icon-mode {
      display: flex;
      align-items: center;
      justify-content: center;
    }

    /* Fix icon sizing consistency */
    mov-icon {
      flex-shrink: 0;
    }
  `}connectedCallback(){super.connectedCallback(),this.label||(this.label=this._getDefaultLabel())}render(){const t=this.active?this.activeLabel??this.label:this.label,n={"two-icon-mode":["custom","theme"].includes(this.mode),"single-icon-mode":["chevron","expand","play-pause"].includes(this.mode),"burger-mode-active":this.mode==="burger"};return Q`
      <mov-button
        @click=${this._onClick}
        .appearance=${hr(this.appearance)}
        .size=${hr(this.size)}
        ?disabled=${hr(this.disabled)}
        ?loading=${hr(this.loading)}
        .title=${hr(this.title)}
        class=${Et(n)}
        title=${t}
        aria-label=${t}
        aria-pressed=${this.active?"true":"false"}
        icon-only
      >
        ${this._renderIcons()}
      </mov-button>
    `}_getDefaultLabel(){switch(this.mode){case"burger":return"Toggle menu";case"chevron":return"Toggle expand";case"theme":return"Toggle theme";case"play-pause":return"Toggle play";case"expand":return"Toggle expand";case"custom":return"Toggle";default:return"Toggle"}}_getIcons(){switch(this.mode){case"chevron":return{inactive:"chevron-right",active:"chevron-right"};case"theme":return{inactive:"moon",active:"sun"};case"play-pause":return{inactive:"player-play",active:"player-pause"};case"expand":return{inactive:"arrow-autofit-down",active:"arrow-autofit-down"};case"custom":return{inactive:this.icon,active:this.activeIcon};default:return{inactive:"",active:""}}}_renderIcons(){if(this.mode==="burger")return Q`
        <div class="burger-mode">
          <div class="burger-line"></div>
          <div class="burger-line"></div>
          <div class="burger-line"></div>
        </div>
      `;const t=this._getIcons();return t.inactive?this.mode==="chevron"?Q`<mov-icon
        class="chevron-icon"
        name=${t.inactive}
      ></mov-icon>`:this.mode==="expand"?Q`<mov-icon
        class="expand-icon"
        name=${t.inactive}
      ></mov-icon>`:this.mode==="play-pause"?Q`<mov-icon
        class="play-pause-icon"
        name=${this.active?t.active:t.inactive}
      ></mov-icon>`:Q`
      <mov-icon
        class="inactive-icon"
        name=${t.inactive}
      ></mov-icon>
      <mov-icon
        class="active-icon"
        name=${t.active}
      ></mov-icon>
    `:Se}_onClick(){if(this.disabled||this.loading)return;const t=this.active;this.active=!this.active,this.dispatchEvent(new CustomEvent("toggle",{detail:{value:this.active,oldValue:t,mode:this.mode},bubbles:!0,composed:!0}))}toggle(){this._onClick()}setActive(t){this.active=t}};D([K({type:String})],Ar.prototype,"mode",void 0),D([K({type:Boolean,reflect:!0})],Ar.prototype,"active",void 0),D([K({type:String})],Ar.prototype,"label",void 0),D([K({type:String})],Ar.prototype,"activeLabel",void 0),D([K({type:String})],Ar.prototype,"icon",void 0),D([K({type:String})],Ar.prototype,"activeIcon",void 0),D([K({type:String,reflect:!0})],Ar.prototype,"appearance",void 0),D([K({type:String,reflect:!0})],Ar.prototype,"size",void 0),D([K({type:Boolean})],Ar.prototype,"disabled",void 0),D([K({type:Boolean,reflect:!0})],Ar.prototype,"loading",void 0),Ar=D([dt("toggle-button")],Ar);var S0="important",ob=" !"+S0,Qr=Ln(class extends uo{constructor(e){if(super(e),e.type!==Fr.ATTRIBUTE||e.name!=="style"||e.strings?.length>2)throw Error("The `styleMap` directive must be used in the `style` attribute and must be the only part in the attribute.")}render(e){return Object.keys(e).reduce((t,n)=>{const o=e[n];return o==null?t:t+`${n=n.includes("-")?n:n.replace(/(?:^(webkit|moz|ms|o)|)(?=[A-Z])/g,"-$&").toLowerCase()}:${o};`},"")}update(e,[t]){const{style:n}=e.element;if(this.ft===void 0)return this.ft=new Set(Object.keys(t)),this.render(t);for(const o of this.ft)t[o]??(this.ft.delete(o),o.includes("-")?n.removeProperty(o):n[o]=null);for(const o in t){const a=t[o];if(a!=null){this.ft.add(o);const s=typeof a=="string"&&a.endsWith(ob);o.includes("-")||s?n.setProperty(o,s?a.slice(0,-11):a,s?S0:""):n[o]=a}}return Wt}});function Ri(e,t){let n=e.length,o,a,s=!1,c=!1;Array.isArray(e[0])?o=e:(o=[e],n=o.length,s=!0),Array.isArray(t[0])?a=t:(a=t.length>0?t.map(f=>[f]):[[]],c=!0);let l=a[0].length,u=a[0].map((f,p)=>a.map(_=>_[p])),h=o.map(f=>u.map(p=>{let _=0;if(!Array.isArray(f)){for(let m of p)_+=f*m;return _}for(let m=0;m<f.length;m++)_+=f[m]*(p[m]||0);return _}));return n===1&&s&&(h=h[0]),l===1&&c?n===1&&s?h[0]:h.map(f=>f[0]):h}function Bl(e,t){return e[0]*t[0]+e[1]*t[1]+e[2]*t[2]}function Ye(e,t,n=[0,0,0]){const o=Bl(e,t[0]),a=Bl(e,t[1]),s=Bl(e,t[2]);return n[0]=o,n[1]=a,n[2]=s,n}var ib=cn({bisectLeft:()=>A0,clamp:()=>Ur,copySign:()=>Na,diag:()=>Ul,interpolate:()=>$i,interpolateInv:()=>M0,inv:()=>db,isInstance:()=>bo,isNone:()=>Ne,isString:()=>Fo,lu:()=>Wl,mapRange:()=>Fl,multiplyMatrices:()=>Ri,multiply_v3_m3x3:()=>Ye,serializeNumber:()=>Nl,skipNone:()=>At,solve:()=>ub,spow:()=>lt,toPrecision:()=>Hl,type:()=>Rn,zdiv:()=>Gl});function Fo(e){return Rn(e)==="string"}function Rn(e){return(Object.prototype.toString.call(e).match(/^\[object\s+(.*?)\]$/)[1]||"").toLowerCase()}function Nl(e,{precision:t=16,unit:n}){return Ne(e)?"none":(e=+Hl(e,t),e+(n??""))}function Ne(e){return e===null}function At(e){return Ne(e)?0:e}function Hl(e,t){if(e===0)return 0;let n=~~e,o=0;n&&t&&(o=~~Math.log10(Math.abs(n))+1);const a=10**(t-o);return Math.floor(e*a+.5)/a}function $i(e,t,n){return Ne(e)||isNaN(e)?t:Ne(t)||isNaN(t)?e:e+(t-e)*n}function M0(e,t,n){return(n-e)/(t-e)}function Fl(e,t,n){return!e||!t||e===t||e[0]===t[0]&&e[1]===t[1]||isNaN(n)||n===null?n:$i(t[0],t[1],M0(e[0],e[1],n))}function Ur(e,t,n){return Math.max(Math.min(n,t),e)}function Na(e,t){return Math.sign(e)===Math.sign(t)?e:-e}function lt(e,t){return Na(Math.abs(e)**t,e)}function Gl(e,t){return t===0?0:e/t}function A0(e,t,n=0,o=e.length){for(;n<o;){const a=n+o>>1;e[a]<t?n=a+1:o=a}return n}function bo(e,t){if(e instanceof t)return!0;const n=t.name;for(;e;){const o=Object.getPrototypeOf(e),a=o?.constructor?.name;if(a===n)return!0;if(!a||a==="Object")return!1;e=o}return!1}function Ul(e){const t=e.length,n=[];for(let o=0;o<t;o++){n[o]=[];for(let a=0;a<t;a++)n[o][a]=o===a?e[o]:0}return n}function Wl(e,{pIndices:t=!1}={}){let n,o,a,s;const c=e.length;t?(n=Array.from({length:c},(l,u)=>u),a=Ul(new Array(c).fill(1))):(o=Ul(new Array(c).fill(1)),a=structuredClone(o)),s=structuredClone(e);for(let l=0;l<c-1;l++){let u=l,h=Math.abs(s[l][l]);for(let f=l+1;f<c;f++){const p=Math.abs(s[f][l]);p>h&&(u=f,h=p)}if(u!=l){if([s[l],s[u]]=[s[u],s[l]],t?[n[l],n[u]]=[n[u],n[l]]:[o[l],o[u]]=[o[u],o[l]],l)for(let f=0;f<l;f++)[a[l][f],a[u][f]]=[a[u][f],a[l][f]]}else if(!h)continue;for(let f=l+1;f<c;f++){const p=s[f][l]/s[l][l];for(let _=l;_<c;_++)s[f][_]+=-s[l][_]*p,a[f][_]+=a[l][_]*p}}return t?[n,a,s]:[o,a,s]}function ab(e,t,n){for(let o=0;o<n;o++){const a=t[o];for(let s=0;s<o;s++)for(let c=0;c<n;c++)a[c]-=e[o][s]*t[s][c];for(let s=0;s<n;s++)a[s]/=e[o][o]}return t}function sb(e,t,n){for(let a=n-1;a>-1;a--){const s=t[a];for(let c=a+1;c<n;c++)for(var o=0;o<n;o++)s[o]-=e[a][c]*t[c][o];for(let c=0;c<n;c++)t[a][c]/=e[a][a]}return t}function lb(e,t,n){for(let o=0;o<n;o++){let a=t[o];for(let s=0;s<o;s++)a-=e[o][s]*t[s];t[o]=a/e[o][o]}return t}function cb(e,t,n){for(let o=n-1;o>-1;o--){let a=t[o];for(let s=o+1;s<n;s++)a-=e[o][s]*t[s];t[o]=a/e[o][o]}return t}function db(e){const[t,n,o]=Wl(e),a=n.length;if(n.map((s,c)=>s[c]*o[c][c]).reduce((s,c)=>s*c,1)===0)throw new Error("Matrix is singular");return sb(o,ab(n,t,a),a)}function ub(e,t){const[n,o,a]=Wl(e,{pIndices:!0}),s=o.length;if(o.map((c,l)=>c[l]*a[l][l]).reduce((c,l)=>c*l,1)===0)throw new Error("Matrix is singular");return cb(a,lb(o,n.map(c=>t[c]),s),s)}var hb=class{add(e,t,n){if(typeof arguments[0]!="string"){for(var e in arguments[0])this.add(e,arguments[0][e],arguments[1]);return}(Array.isArray(e)?e:[e]).forEach(function(o){this[o]=this[o]||[],t&&this[o][n?"unshift":"push"](t)},this)}run(e,t){this[e]=this[e]||[],this[e].forEach(function(n){n.call(t&&t.context?t.context:t,t)})}},$n=new hb,fr={gamut_mapping:"css",precision:5,deltaE:"76",verbose:"production".toLowerCase()!=="test",warn:function(t){this.verbose&&globalThis?.console?.warn?.(t)}},I0=class{type;coordMeta;coordRange;range;constructor(e,t){if(typeof e=="object"&&(this.coordMeta=e),t&&(this.coordMeta=t,this.coordRange=t.range??t.refRange),typeof e=="string"){let n=e.trim().match(/^(?<type><[a-z]+>)(\[(?<min>-?[.\d]+),\s*(?<max>-?[.\d]+)\])?$/);if(!n)throw new TypeError(`Cannot parse ${e} as a type definition.`);this.type=n.groups.type;let{min:o,max:a}=n.groups;(o||a)&&(this.range=[+o,+a])}}get computedRange(){return this.range?this.range:this.type==="<percentage>"?this.percentageRange():this.type==="<angle>"?[0,360]:null}get unit(){return this.type==="<percentage>"?"%":this.type==="<angle>"?"deg":""}resolve(e){if(this.type==="<angle>")return e;let t=this.computedRange,n=this.coordRange;return this.type==="<percentage>"&&(n??=this.percentageRange()),Fl(t,n,e)}serialize(e,t){let n=this.type==="<percentage>"?this.percentageRange(100):this.computedRange,o=this.unit;return e=Fl(this.coordRange,n,e),Nl(e,{unit:o,precision:t})}toString(){let e=this.type;if(this.range){let[t="",n=""]=this.range;e+=`[${t},${n}]`}return e}percentageRange(e=1){let t;return this.coordMeta&&this.coordMeta.range||this.coordRange&&this.coordRange[0]>=0?t=[0,1]:t=[-1,1],[t[0]*e,t[1]*e]}static get(e,t){return bo(e,this)?e:new this(e,t)}},Vl=Symbol("instance"),O0=class og{type;name;spaceCoords;coords;id;alpha;constructor(t,n=t.space){t[Vl]=this,this.type="function",this.name="color",Object.assign(this,t),this.space=n,this.type!=="custom"&&(this.spaceCoords=Object.values(n.coords),this.coords||(this.coords=this.spaceCoords.map(o=>{let a=["<number>","<percentage>"];return o.type==="angle"&&a.push("<angle>"),a})),this.coords=this.coords.map((o,a)=>{let s=this.spaceCoords[a];return typeof o=="string"&&(o=o.trim().split(/\s*\|\s*/)),o.map(c=>I0.get(c,s))}))}serializeCoords(t,n,o){return o=t.map((a,s)=>I0.get(o?.[s]??this.coords[s][0],this.spaceCoords[s])),t.map((a,s)=>o[s].serialize(a,n))}coerceCoords(t,n){return Object.entries(this.space.coords).map(([o,a],s)=>{let c=t[s];if(Ne(c)||isNaN(c))return c;let l=n[s],u=this.coords[s].find(h=>h.type==l);if(!u){let h=a.name||o;throw new TypeError(`${l??c?.raw??c} not allowed for ${h} in ${this.name}()`)}return c=u.resolve(c),u.range&&(n[s]=u.toString()),c})}canSerialize(){return this.type==="function"||this.serialize}parse(t){return null}static get(t,...n){return!t||bo(t,this)?t:t[Vl]?t[Vl]:new og(t,...n)}},Xt={D50:[.3457/.3585,1,.2958/.3585],D65:[.3127/.329,1,.3583/.329]};function Zl(e){return Array.isArray(e)?e:Xt[e]}function Ha(e,t,n,o={}){if(e=Zl(e),t=Zl(t),!e||!t)throw new TypeError(`Missing white point to convert ${e?"":"from"}${!e&&!t?"/":""}${t?"":"to"}`);if(e===t)return n;let a={W1:e,W2:t,XYZ:n,options:o};if($n.run("chromatic-adaptation-start",a),a.M||(a.W1===Xt.D65&&a.W2===Xt.D50?a.M=[[1.0479297925449969,.022946870601609652,-.05019226628920524],[.02962780877005599,.9904344267538799,-.017073799063418826],[-.009243040646204504,.015055191490298152,.7518742814281371]]:a.W1===Xt.D50&&a.W2===Xt.D65&&(a.M=[[.955473421488075,-.02309845494876471,.06325924320057072],[-.0283697093338637,1.0099953980813041,.021041441191917323],[.012314014864481998,-.020507649298898964,1.330365926242124]])),$n.run("chromatic-adaptation-end",a),a.M)return Ye(a.XYZ,a.M);throw new TypeError("Only Bradford CAT with white points D50 and D65 supported for now.")}function C0(e,t){let n={str:String(e)?.trim(),options:t};if($n.run("parse-start",n),n.color)return n.color;n.parsed=pb(n.str);let o,a=n.options?n.options.parseMeta??n.options.meta:null;if(n.parsed){let s=n.parsed.name,c,l,u=n.parsed.args,h=u.map((_,m)=>n.parsed.argMeta[m]?.type);if(s==="color"){let _=u.shift();h.shift();let m=_.startsWith("--")?_.substring(2):`--${_}`,w=[_,m];if(c=be.findFormat({name:s,id:w,type:"function"}),!c){let b,v=_ in be.registry?_:m;if(v in be.registry){let k=be.registry[v].formats?.color?.id;k&&(b=`Did you mean ${e.replace("color("+_,"color("+k)}?`)}throw new TypeError(`Cannot parse ${n.str}. `+(b??"Missing a plugin?"))}l=c.space,c.id.startsWith("--")&&!_.startsWith("--")&&fr.warn(`${l.name} is a non-standard space and not currently supported in the CSS spec. Use prefixed color(${c.id}) instead of color(${_}).`),_.startsWith("--")&&!c.id.startsWith("--")&&fr.warn(`${l.name} is a standard space and supported in the CSS spec. Use color(${c.id}) instead of prefixed color(${_}).`)}else c=be.findFormat({name:s,type:"function"}),l=c.space;a&&Object.assign(a,{format:c,formatId:c.name,types:h,commas:n.parsed.commas});let f=1;n.parsed.lastAlpha&&(f=n.parsed.args.pop(),a&&(a.alphaType=h.pop()));let p=c.coords.length;if(u.length!==p)throw new TypeError(`Expected ${p} coordinates for ${l.id} in ${n.str}), got ${u.length}`);u=c.coerceCoords(u,h),o={spaceId:l.id,coords:u,alpha:f}}else e:for(let s of be.all)for(let c in s.formats){let l=s.formats[c];if(l.type!=="custom"||l.test&&!l.test(n.str))continue;let u=s.getFormat(l),h=u.parse(n.str);if(h){a&&Object.assign(a,{format:u,formatId:c}),o=h;break e}}if(!o)throw new TypeError(`Could not parse ${e} as a color. Missing a plugin?`);return o.alpha=Ne(o.alpha)?o.alpha:o.alpha===void 0?1:Ur(0,o.alpha,1),o}var T0={"%":.01,deg:1,grad:.9,rad:180/Math.PI,turn:360},Fa={function:/^([a-z]+)\(((?:calc\(NaN\)|.)+?)\)$/i,number:/^([-+]?(?:[0-9]*\.)?[0-9]+(e[-+]?[0-9]+)?)$/i,unitValue:RegExp(`(${Object.keys(T0).join("|")})$`),singleArgument:/\/?\s*(none|NaN|calc\(NaN\)|[-+\w.]+(?:%|deg|g?rad|turn)?)/g};function fb(e){let t={},n=e.match(Fa.unitValue)?.[0],o=t.raw=e;return n?(t.type=n==="%"?"<percentage>":"<angle>",t.unit=n,t.unitless=Number(o.slice(0,-n.length)),o=t.unitless*T0[n]):Fa.number.test(o)?(o=Number(o),t.type="<number>"):o==="none"?o=null:o==="NaN"||o==="calc(NaN)"?(o=NaN,t.type="<number>"):t.type="<ident>",{value:o,meta:t}}function pb(e){if(!e)return;e=e.trim();let t=e.match(Fa.function);if(t){let n=[],o=[],a=!1,s=t[1].toLowerCase(),c=t[2].replace(Fa.singleArgument,(l,u)=>{let{value:h,meta:f}=fb(u);return(l.startsWith("/")||s!=="color"&&n.length===3)&&(a=!0),n.push(h),o.push(f),""});return{name:s,args:n,argMeta:o,lastAlpha:a,commas:c.includes(","),rawName:t[1],rawArgs:t[2]}}}function Le(e,t){if(Array.isArray(e))return e.map(o=>Le(o,t));if(!e)throw new TypeError("Empty color reference");Fo(e)&&(e=C0(e,t));let n=e.space||e.spaceId;return typeof n=="string"&&(e.space=be.get(n)),e.alpha===void 0&&(e.alpha=1),e}var gb=75e-6,be=class Hr{constructor(t){this.id=t.id,this.name=t.name,this.base=t.base?Hr.get(t.base):null,this.aliases=t.aliases,this.displaySpaces=t.displaySpaces?.map(a=>Hr.get(a)),this.bases=[];for(let a=this.base;a;a=a.base)this.bases.push(a);t.rgbGamut&&(this.rgbGamut=t.rgbGamut),t.linearGamut&&(this.linearGamut=t.linearGamut),this.base&&(t.fromBase&&(this.fromBase=t.fromBase),t.toBase&&(this.toBase=t.toBase));let n=t.coords??this.base.coords;for(let a in n)"name"in n[a]||(n[a].name=a);this.coords=n;let o=t.white??this.base.white??"D65";this.white=Zl(o),this.formats=t.formats??{};for(let a in this.formats){let s=this.formats[a];s.type||="function",s.name||=a}this.formats.color?.id||(this.formats.color={...this.formats.color??{},id:t.cssId||this.id}),t.gamutSpace?this.gamutSpace=t.gamutSpace==="self"?this:Hr.get(t.gamutSpace):this.isPolar?this.gamutSpace=this.base:this.gamutSpace=this,this.gamutSpace.isUnbounded&&(this.inGamut=(a,s)=>!0),this.M=t.M??{},this.referred=t.referred,Object.defineProperty(this,"path",{value:mb(this).reverse(),writable:!1,enumerable:!0,configurable:!0}),$n.run("colorspace-init-end",this)}inGamut(t,{epsilon:n=gb}={}){if(!this.equals(this.gamutSpace))return t=this.to(this.gamutSpace,t),this.gamutSpace.inGamut(t,{epsilon:n});let o=Object.values(this.coords);return t.every((a,s)=>{let c=o[s];if(c.type!=="angle"&&c.range){if(Ne(a))return!0;let[l,u]=c.range;return(l===void 0||a>=l-n)&&(u===void 0||a<=u+n)}return!0})}get isUnbounded(){return Object.values(this.coords).every(t=>!("range"in t))}get cssId(){return this.formats?.color?.id||this.id}get hueId(){for(let t in this.coords)if(this.coords[t].type==="angle")return t;return null}get hueIndex(){return Object.keys(this.coords).findIndex(t=>this.coords[t].type==="angle")}get isPolar(){return this.hueId!==null}getFormat(t){if(!t)return null;t==="default"?t=Object.values(this.formats)[0]:typeof t=="string"&&(t=this.formats[t]);let n=O0.get(t,this);return n!==t&&t.name in this.formats&&(this.formats[t.name]=n),n}equals(t){return t?this===t||this.id===t||this.id===t.id:!1}to(t,n){if(arguments.length===1){const l=Le(t);[t,n]=[l.space,l.coords]}if(t=Hr.get(t),this.equals(t))return n;n=n.map(l=>Ne(l)?0:l);let o=this.path,a=t.path,s,c;for(let l=0;l<o.length&&o[l].equals(a[l]);l++)s=o[l],c=l;if(!s)throw new Error(`Cannot convert between color spaces ${this} and ${t}: no connection space was found`);for(let l=o.length-1;l>c;l--)n=o[l].toBase(n);for(let l=c+1;l<a.length;l++)n=a[l].fromBase(n);return n}from(t,n){if(arguments.length===1){const o=Le(t);[t,n]=[o.space,o.coords]}return t=Hr.get(t),t.to(this,n)}toString(){return`${this.name} (${this.id})`}getMinCoords(){let t=[];for(let n in this.coords){let o=this.coords[n],a=o.range||o.refRange;t.push(a?.min??0)}return t}static registry={};static get all(){return[...new Set(Object.values(Hr.registry))]}static register(t,n){if(arguments.length===1&&(n=arguments[0],t=n.id),n=this.get(n),this.registry[t]&&this.registry[t]!==n)throw new Error(`Duplicate color space registration: '${t}'`);if(this.registry[t]=n,arguments.length===1&&n.aliases)for(let o of n.aliases)this.register(o,n);return n}static get(t,...n){if(!t||bo(t,this))return t;if(Rn(t)==="string"){let o=Hr.registry[t.toLowerCase()];if(!o)throw new TypeError(`No color space found with id = "${t}"`);return o}if(n.length)return Hr.get(...n);throw new TypeError(`${t} is not a valid color space`)}static findFormat(t,n=Hr.all){if(!t)return null;typeof t=="string"&&(t={name:t});for(let o of n)for(let[a,s]of Object.entries(o.formats)){s.name??=a,s.type??="function";let c=(!t.name||s.name===t.name)&&(!t.type||s.type===t.type);if(t.id){let l=s.ids||[s.id],u=Array.isArray(t.id)?t.id:[t.id];c&&=u.some(h=>l.includes(h))}if(c){let l=O0.get(s,o);return l!==s&&(o.formats[s.name]=l),l}}return null}static resolveCoord(t,n){let o=Rn(t),a,s;if(o==="string"?t.includes(".")?[a,s]=t.split("."):[a,s]=[,t]:Array.isArray(t)?[a,s]=t:(a=t.space,s=t.coordId),a=Hr.get(a),a||(a=n),!a)throw new TypeError(`Cannot resolve coordinate reference ${t}: No color space specified and relative references are not allowed here`);if(o=Rn(s),o==="number"||o==="string"&&s>=0){let u=Object.entries(a.coords)[s];if(u)return{space:a,id:u[0],index:s,...u[1]}}a=Hr.get(a);let c=s.toLowerCase(),l=0;for(let u in a.coords){let h=a.coords[u];if(u.toLowerCase()===c||h.name?.toLowerCase()===c)return{space:a,id:u,index:l,...h};l++}throw new TypeError(`No "${s}" coordinate found in ${a.name}. Its coordinates are: ${Object.keys(a.coords).join(", ")}`)}static DEFAULT_FORMAT={type:"functions",name:"color"}};function mb(e){let t=[e];for(let n=e;n=n.base;)t.push(n);return t}var Lt=new be({id:"xyz-d65",name:"XYZ D65",coords:{x:{refRange:[0,1],name:"X"},y:{refRange:[0,1],name:"Y"},z:{refRange:[0,1],name:"Z"}},white:"D65",formats:{color:{ids:["xyz-d65","xyz"]}},aliases:["xyz"]}),It=class extends be{constructor(e){e.coords||(e.coords={r:{range:[0,1],name:"Red"},g:{range:[0,1],name:"Green"},b:{range:[0,1],name:"Blue"}}),e.base||(e.base=Lt);let t=e.toXYZ_M??e.M?.toXYZ,n=e.fromXYZ_M??e.M?.fromXYZ;e.referred??="display",super(e),t&&n&&(this.M.toXYZ=t,this.M.fromXYZ=n)}toBase(e){let t=Ye(e,this.M.toXYZ);return this.white!==this.base.white&&(t=Ha(this.white,this.base.white,t)),t}fromBase(e){return e=Ha(this.base.white,this.white,e),Ye(e,this.M.fromXYZ)}},ql=new be({id:"xyz-d50",name:"XYZ D50",white:"D50",base:Lt,fromBase:e=>Ha(Lt.white,"D50",e),toBase:e=>Ha("D50",Lt.white,e)}),vb=216/24389,L0=24/116,Ga=24389/27,jl=Xt.D50,pr=new be({id:"lab",name:"Lab",coords:{l:{refRange:[0,100],name:"Lightness"},a:{refRange:[-125,125]},b:{refRange:[-125,125]}},white:jl,base:ql,fromBase(e){let t=e.map((n,o)=>n/jl[o]).map(n=>n>vb?Math.cbrt(n):(Ga*n+16)/116);return[116*t[1]-16,500*(t[0]-t[1]),200*(t[1]-t[2])]},toBase(e){let[t,n,o]=e,a=[];return a[1]=(t+16)/116,a[0]=n/500+a[1],a[2]=a[1]-o/200,[a[0]>L0?Math.pow(a[0],3):(116*a[0]-16)/Ga,e[0]>8?Math.pow((e[0]+16)/116,3):e[0]/Ga,a[2]>L0?Math.pow(a[2],3):(116*a[2]-16)/Ga].map((s,c)=>s*jl[c])},formats:{lab:{coords:["<percentage> | <number>","<number> | <percentage>","<number> | <percentage>"]}}});function Ir(e){return typeof e!="number"?e:(e%360+360)%360}function P0(e,t){let[n,o]=t,a=Ne(n),s=Ne(o);if(a&&s)return[n,o];if(a?n=o:s&&(o=n),e==="raw")return t;n=Ir(n),o=Ir(o);let c=o-n;return e==="increasing"?c<0&&(o+=360):e==="decreasing"?c>0&&(n+=360):e==="longer"?-180<c&&c<180&&(c>0?n+=360:o+=360):e==="shorter"&&(c>180?n+=360:c<-180&&(o+=360)),[n,o]}var zt=new be({id:"lch",name:"LCH",coords:{l:{refRange:[0,100],name:"Lightness"},c:{refRange:[0,150],name:"Chroma"},h:{refRange:[0,360],type:"angle",name:"Hue"}},base:pr,fromBase(e){if(this.ε===void 0){let c=Object.values(this.base.coords)[1].refRange,l=c[1]-c[0];this.ε=l/1e5}let[t,n,o]=e,a=Math.abs(n)<this.ε&&Math.abs(o)<this.ε,s=a?null:Ir(Math.atan2(o,n)*180/Math.PI);return[t,a?0:Math.sqrt(n**2+o**2),s]},toBase(e){let[t,n,o]=e,a=null,s=null;return Ne(o)||(n=n<0?0:n,a=n*Math.cos(o*Math.PI/180),s=n*Math.sin(o*Math.PI/180)),[t,a,s]},formats:{lch:{coords:["<percentage> | <number>","<number> | <percentage>","<number> | <angle>"]}}}),R0=25**7,Ua=Math.PI,$0=180/Ua,Go=Ua/180;function D0(e){const t=e*e;return t*t*t*e}function z0(e,t,{kL:n=1,kC:o=1,kH:a=1}={}){[e,t]=Le([e,t]);let[s,c,l]=pr.from(e),u=zt.from(pr,[s,c,l])[1],[h,f,p]=pr.from(t),_=zt.from(pr,[h,f,p])[1];u<0&&(u=0),_<0&&(_=0);let m=D0((u+_)/2),w=.5*(1-Math.sqrt(m/(m+R0))),b=(1+w)*c,v=(1+w)*f,k=Math.sqrt(b**2+l**2),S=Math.sqrt(v**2+p**2),I=b===0&&l===0?0:Math.atan2(l,b),C=v===0&&p===0?0:Math.atan2(p,v);I<0&&(I+=2*Ua),C<0&&(C+=2*Ua),I*=$0,C*=$0;let R=h-s,V=S-k,G=C-I,re=I+C,N=Math.abs(G),fe;k*S===0?fe=0:N<=180?fe=G:G>180?fe=G-360:G<-180?fe=G+360:fr.warn("the unthinkable has happened");let ge=2*Math.sqrt(S*k)*Math.sin(fe*Go/2),P=(s+h)/2,Y=(k+S)/2,x=D0(Y),J;k*S===0?J=re:N<=180?J=re/2:re<360?J=(re+360)/2:J=(re-360)/2;let Ae=(P-50)**2,ce=1+.015*Ae/Math.sqrt(20+Ae),Re=1+.045*Y,ae=1;ae-=.17*Math.cos((J-30)*Go),ae+=.24*Math.cos(2*J*Go),ae+=.32*Math.cos((3*J+6)*Go),ae-=.2*Math.cos((4*J-63)*Go);let Ee=1+.015*Y*ae,q=30*Math.exp(-1*((J-275)/25)**2),U=2*Math.sqrt(x/(x+R0)),_e=-1*Math.sin(2*q*Go)*U,pe=(R/(n*ce))**2;return pe+=(V/(o*Re))**2,pe+=(ge/(a*Ee))**2,pe+=_e*(V/(o*Re))*(ge/(a*Ee)),Math.sqrt(pe)}var Di={XYZtoLMS:[[.819022437996703,.3619062600528904,-.1288737815209879],[.0329836539323885,.9292868615863434,.0361446663506424],[.0481771893596242,.2642395317527308,.6335478284694309]],LMStoXYZ:[[1.2268798758459243,-.5578149944602171,.2813910456659647],[-.0405757452148008,1.112286803280317,-.0717110580655164],[-.0763729366746601,-.4214933324022432,1.5869240198367816]],LMStoLab:[[.210454268309314,.7936177747023054,-.0040720430116193],[1.9779985324311684,-2.42859224204858,.450593709617411],[.0259040424655478,.7827717124575296,-.8086757549230774]],LabtoLMS:[[1,.3963377773761749,.2158037573099136],[1,-.1055613458156586,-.0638541728258133],[1,-.0894841775298119,-1.2914855480194092]]},Or=new be({id:"oklab",name:"Oklab",coords:{l:{refRange:[0,1],name:"Lightness"},a:{refRange:[-.4,.4]},b:{refRange:[-.4,.4]}},white:"D65",base:Lt,M:Di,fromBase(e){let t=Ye(e,Di.XYZtoLMS);return t[0]=Math.cbrt(t[0]),t[1]=Math.cbrt(t[1]),t[2]=Math.cbrt(t[2]),Ye(t,Di.LMStoLab,t)},toBase(e){let t=Ye(e,Di.LabtoLMS);return t[0]=t[0]**3,t[1]=t[1]**3,t[2]=t[2]**3,Ye(t,Di.LMStoXYZ,t)},formats:{oklab:{coords:["<percentage> | <number>","<number> | <percentage>","<number> | <percentage>"]}}});function Kl(e,t){[e,t]=Le([e,t]);let[n,o,a]=Or.from(e),[s,c,l]=Or.from(t),u=n-s,h=o-c,f=a-l;return Math.sqrt(u**2+h**2+f**2)}var bb=75e-6;function Uo(e,t,{epsilon:n=bb}={}){e=Le(e),t||(t=e.space),t=be.get(t);let o=e.coords;return t!==e.space&&(o=t.from(e)),t.inGamut(o,{epsilon:n})}function We(e,t,{inGamut:n}={}){e=Le(e),t=be.get(t);let o=t.from(e),a={space:t,coords:o,alpha:e.alpha};return n&&(a=pn(a,n===!0?void 0:n)),a}We.returns="color";function zi(e,t){e=Le(e);let n=be.get(t,t?.space),o=t?.precision,a;return!n||e.space.equals(n)?a=e.coords.slice():a=n.from(e),o===void 0?a:a.map(s=>Hl(s,o))}function gr(e,t){if(e=Le(e),t==="alpha")return e.alpha??1;let{space:n,index:o}=be.resolveCoord(t,e.space);return zi(e,n)[o]}var Dn=new be({id:"oklch",name:"OkLCh",coords:{l:{refRange:[0,1],name:"Lightness"},c:{refRange:[0,.4],name:"Chroma"},h:{refRange:[0,360],type:"angle",name:"Hue"}},white:"D65",base:Or,fromBase:zt.fromBase,toBase:zt.toBase,formats:{oklch:{coords:["<percentage> | <number>","<number> | <percentage>","<number> | <angle>"]}}});function Yl(e,t,n,o){return e=Le(e),Array.isArray(t)&&([t,n,o]=[e.space,t,n]),t=be.get(t),e.coords=t===e.space?n.slice():t.to(e.space,n),o!==void 0&&(e.alpha=o),e}Yl.returns="color";function fn(e,t,n){if(e=Le(e),arguments.length===2&&Rn(arguments[1])==="object"){let o=arguments[1];for(let a in o)fn(e,a,o[a])}else if(typeof n=="function"&&(n=n(gr(e,t))),t==="alpha")e.alpha=n;else{let{space:o,index:a}=be.resolveCoord(t,e.space),s=zi(e,o);s[a]=n,Yl(e,o,s)}return e}fn.returns="color";function Wo(e){return{space:e.space,coords:e.coords.slice(),alpha:e.alpha}}function B0(e,t,n="lab"){n=be.get(n);let o=n.from(e),a=n.from(t);return Math.sqrt(o.reduce((s,c,l)=>{let u=a[l];return Ne(c)||Ne(u)?s:s+(u-c)**2},0))}function wb(e,t){return B0(e,t,"lab")}var N0=Math.PI/180;function _b(e,t,{l:n=2,c:o=1}={}){[e,t]=Le([e,t]);let[a,s,c]=pr.from(e),[,l,u]=zt.from(pr,[a,s,c]),[h,f,p]=pr.from(t),_=zt.from(pr,[h,f,p])[1];l<0&&(l=0),_<0&&(_=0);let m=a-h,w=l-_,b=s-f,v=c-p,k=b**2+v**2-w**2,S=.511;a>=16&&(S=.040975*a/(1+.01765*a));let I=.0638*l/(1+.0131*l)+.638,C;Ne(u)&&(u=0),u>=164&&u<=345?C=.56+Math.abs(.2*Math.cos((u+168)*N0)):C=.36+Math.abs(.4*Math.cos((u+35)*N0));let R=Math.pow(l,4),V=Math.sqrt(R/(R+1900)),G=I*(V*C+1-V),re=(m/(n*S))**2;return re+=(w/(o*I))**2,re+=k/G**2,Math.sqrt(re)}var H0=203,Xl=new be({id:"xyz-abs-d65",cssId:"--xyz-abs-d65",name:"Absolute XYZ D65",coords:{x:{refRange:[0,9504.7],name:"Xa"},y:{refRange:[0,1e4],name:"Ya"},z:{refRange:[0,10888.3],name:"Za"}},base:Lt,fromBase(e){return e.map(t=>t*H0)},toBase(e){return e.map(t=>t/H0)}}),F0=1.15,G0=.66,U0=2610/2**14,yb=2**14/2610,W0=3424/4096,V0=2413/128,Z0=2392/128,kb=1.7*2523/32,q0=32/(1.7*2523),j0=-.56,Jl=16295499532821565e-27,Bi={XYZtoCone:[[.41478972,.579999,.014648],[-.20151,1.120649,.0531008],[-.0166008,.2648,.6684799]],ConetoXYZ:[[1.9242264357876067,-1.0047923125953657,.037651404030618],[.35031676209499907,.7264811939316552,-.06538442294808501],[-.09098281098284752,-.3127282905230739,1.5227665613052603]],ConetoIab:[[.5,.5,0],[3.524,-4.066708,.542708],[.199076,1.096799,-1.295875]],IabtoCone:[[1,.13860504327153927,.05804731615611883],[1,-.1386050432715393,-.058047316156118904],[1,-.09601924202631895,-.811891896056039]]},K0=new be({id:"jzazbz",name:"Jzazbz",coords:{jz:{refRange:[0,1],name:"Jz"},az:{refRange:[-.21,.21]},bz:{refRange:[-.21,.21]}},base:Xl,M:Bi,fromBase(e){let[t,n,o]=e,a=F0*t-.1499999999999999*o,s=G0*n- -.33999999999999997*t,c=Ye([a,s,o],Bi.XYZtoCone).map(function(f){let p=W0+V0*lt(f/1e4,U0),_=1+Z0*lt(f/1e4,U0);return lt(p/_,kb)}),[l,u,h]=Ye(c,Bi.ConetoIab);return[.43999999999999995*l/(1+j0*l)-Jl,u,h]},toBase(e){let[t,n,o]=e,a=(t+Jl)/(.43999999999999995-j0*(t+Jl)),s=Ye([a,n,o],Bi.IabtoCone).map(function(f){let p=W0-lt(f,q0),_=Z0*lt(f,q0)-V0;return 1e4*lt(p/_,yb)}),[c,l,u]=Ye(s,Bi.ConetoXYZ),h=(c+.1499999999999999*u)/F0;return[h,(l+-.33999999999999997*h)/G0,u]},formats:{jzazbz:{coords:["<percentage> | <number>","<number> | <percentage>","<number> | <percentage>"]}}}),Ql=new be({id:"jzczhz",name:"JzCzHz",coords:{jz:{refRange:[0,1],name:"Jz"},cz:{refRange:[0,.26],name:"Chroma"},hz:{refRange:[0,360],type:"angle",name:"Hue"}},base:K0,fromBase:zt.fromBase,toBase:zt.toBase,formats:{jzczhz:{coords:["<percentage> | <number>","<number> | <percentage>","<number> | <angle>"]}}});function Eb(e,t){[e,t]=Le([e,t]);let[n,o,a]=Ql.from(e),[s,c,l]=Ql.from(t),u=n-s,h=o-c;Ne(a)&&Ne(l)?(a=0,l=0):Ne(a)?a=l:Ne(l)&&(l=a);let f=a-l,p=2*Math.sqrt(o*c)*Math.sin(f/2*(Math.PI/180));return Math.sqrt(u**2+h**2+p**2)}var Y0=3424/4096,X0=2413/128,J0=2392/128,Q0=2610/16384,xb=2523/32,Sb=16384/2610,eh=32/2523,Ni={XYZtoLMS:[[.3592832590121217,.6976051147779502,-.035891593232029],[-.1920808463704993,1.100476797037432,.0753748658519118],[.0070797844607479,.0748396662186362,.8433265453898765]],LMStoIPT:[[2048/4096,2048/4096,0],[6610/4096,-13613/4096,7003/4096],[17933/4096,-17390/4096,-543/4096]],IPTtoLMS:[[.9999999999999998,.0086090370379328,.111029625003026],[.9999999999999998,-.0086090370379328,-.1110296250030259],[.9999999999999998,.5600313357106791,-.3206271749873188]],LMStoXYZ:[[2.0701522183894223,-1.3263473389671563,.2066510476294053],[.3647385209748072,.6805660249472273,-.0453045459220347],[-.0497472075358123,-.0492609666966131,1.1880659249923042]]},ec=new be({id:"ictcp",name:"ICTCP",coords:{i:{refRange:[0,1],name:"I"},ct:{refRange:[-.5,.5],name:"CT"},cp:{refRange:[-.5,.5],name:"CP"}},base:Xl,M:Ni,fromBase(e){return Mb(Ye(e,Ni.XYZtoLMS))},toBase(e){let t=Ab(e);return Ye(t,Ni.LMStoXYZ)},formats:{ictcp:{coords:["<percentage> | <number>","<number> | <percentage>","<number> | <percentage>"]}}});function Mb(e){let t=e.map(function(n){return((Y0+X0*(n/1e4)**Q0)/(1+J0*(n/1e4)**Q0))**xb});return Ye(t,Ni.LMStoIPT)}function Ab(e){return Ye(e,Ni.IPTtoLMS).map(function(t){return 1e4*(Math.max(t**eh-Y0,0)/(X0-J0*t**eh))**Sb})}function Ib(e,t){[e,t]=Le([e,t]);let[n,o,a]=ec.from(e),[s,c,l]=ec.from(t);return 720*Math.sqrt((n-s)**2+.25*(o-c)**2+(a-l)**2)}function Ob(e,t){[e,t]=Le([e,t]);let n=2,[o,a,s]=Or.from(e),[c,l,u]=Or.from(t),h=o-c,f=n*(a-l),p=n*(s-u);return Math.sqrt(h**2+f**2+p**2)}var Cb=Xt.D65,th=.42,rh=1/th,tc=2*Math.PI,Hi={cat16:[[.401288,.650173,-.051461],[-.250268,1.204414,.045854],[-.002079,.048952,.953127]],cat16Inv:[[1.8620678550872327,-1.0112546305316843,.14918677544445175],[.38752654323613717,.6214474419314753,-.008973985167612518],[-.015841498849333856,-.03412293802851557,1.0499644368778496]],m1:[[460,451,288],[460,-891,-261],[460,-220,-6300]]},Tb={dark:[.8,.525,.8],dim:[.9,.59,.9],average:[1,.69,1]},wo={h:[20.14,90,164.25,237.53,380.14],e:[.8,.7,1,1.2,.8],H:[0,100,200,300,400]},Lb=180/Math.PI,nh=Math.PI/180;function oh(e,t){return e.map(n=>{const o=lt(t*Math.abs(n)*.01,th);return 400*Na(o,n)/(o+27.13)})}function Pb(e,t){const n=100/t*27.13**rh;return e.map(o=>{const a=Math.abs(o);return Na(n*lt(a/(400-a),rh),o)})}function Rb(e){let t=Ir(e);t<=wo.h[0]&&(t+=360);const n=A0(wo.h,t)-1,[o,a]=wo.h.slice(n,n+2),[s,c]=wo.e.slice(n,n+2),l=wo.H[n],u=(t-o)/s;return l+100*u/(u+(a-t)/c)}function $b(e){let t=(e%400+400)%400;const n=Math.floor(.01*t);t=t%100;const[o,a]=wo.h.slice(n,n+2),[s,c]=wo.e.slice(n,n+2);return Ir((t*(c*o-s*a)-100*o*c)/(t*(c-s)-100*c))}function ih(e,t,n,o,a){const s={};s.discounting=a,s.refWhite=e,s.surround=o;const c=e.map(w=>w*100);s.la=t,s.yb=n;const l=c[1],u=Ye(c,Hi.cat16);let h=Tb[s.surround];const f=h[0];s.c=h[1],s.nc=h[2];const p=(1/(5*s.la+1))**4;s.fl=p*s.la+.1*(1-p)*(1-p)*Math.cbrt(5*s.la),s.flRoot=s.fl**.25,s.n=s.yb/l,s.z=1.48+Math.sqrt(s.n),s.nbb=.725*s.n**-.2,s.ncb=s.nbb;const _=a?1:Math.max(Math.min(f*(1-1/3.6*Math.exp((-s.la-42)/92)),1),0);s.dRgb=u.map(w=>$i(1,l/w,_)),s.dRgbInv=s.dRgb.map(w=>1/w);const m=oh(u.map((w,b)=>w*s.dRgb[b]),s.fl);return s.aW=s.nbb*(2*m[0]+m[1]+.05*m[2]),s}var ah=ih(Cb,64/Math.PI*.2,20,"average",!1);function sh(e,t){if(!(e.J!==void 0^e.Q!==void 0))throw new Error("Conversion requires one and only one: 'J' or 'Q'");if(!(e.C!==void 0^e.M!==void 0^e.s!==void 0))throw new Error("Conversion requires one and only one: 'C', 'M' or 's'");if(!(e.h!==void 0^e.H!==void 0))throw new Error("Conversion requires one and only one: 'h' or 'H'");if(e.J===0||e.Q===0)return[0,0,0];let n=0;e.h!==void 0?n=Ir(e.h)*nh:n=$b(e.H)*nh;const o=Math.cos(n),a=Math.sin(n);let s=0;e.J!==void 0?s=lt(e.J,1/2)*.1:e.Q!==void 0&&(s=.25*t.c*e.Q/((t.aW+4)*t.flRoot));let c=0;e.C!==void 0?c=e.C/s:e.M!==void 0?c=e.M/t.flRoot/s:e.s!==void 0&&(c=4e-4*e.s**2*(t.aW+4)/t.c);const l=lt(c*Math.pow(1.64-Math.pow(.29,t.n),-.73),10/9),u=.25*(Math.cos(n+2)+3.8),h=t.aW*lt(s,2/t.c/t.z),f=5e4/13*t.nc*t.ncb*u,p=h/t.nbb,_=23*(p+.305)*Gl(l,23*f+l*(11*o+108*a)),m=_*o,w=_*a,b=Pb(Ye([p,m,w],Hi.m1).map(v=>v*1/1403),t.fl);return Ye(b.map((v,k)=>v*t.dRgbInv[k]),Hi.cat16Inv).map(v=>v/100)}function lh(e,t){const n=e.map(S=>S*100),o=oh(Ye(n,Hi.cat16).map((S,I)=>S*t.dRgb[I]),t.fl),a=o[0]+(-12*o[1]+o[2])/11,s=(o[0]+o[1]-2*o[2])/9,c=(Math.atan2(s,a)%tc+tc)%tc,l=.25*(Math.cos(c+2)+3.8),u=5e4/13*t.nc*t.ncb*Gl(l*Math.sqrt(a**2+s**2),o[0]+o[1]+1.05*o[2]+.305),h=lt(u,.9)*Math.pow(1.64-Math.pow(.29,t.n),.73),f=t.nbb*(2*o[0]+o[1]+.05*o[2]),p=lt(f/t.aW,.5*t.c*t.z),_=100*lt(p,2),m=4/t.c*p*(t.aW+4)*t.flRoot,w=h*p,b=w*t.flRoot,v=Ir(c*Lb),k=Rb(v);return{J:_,C:w,h:v,s:50*lt(t.c*h/(t.aW+4),1/2),Q:m,M:b,H:k}}var Db=new be({id:"cam16-jmh",cssId:"--cam16-jmh",name:"CAM16-JMh",coords:{j:{refRange:[0,100],name:"J"},m:{refRange:[0,105],name:"Colorfulness"},h:{refRange:[0,360],type:"angle",name:"Hue"}},base:Lt,M:Hi,fromBase(e){this.ε===void 0&&(this.ε=Object.values(this.coords)[1].refRange[1]/1e5);const t=lh(e,ah),n=Math.abs(t.M)<this.ε;return[t.J,n?0:t.M,n?null:t.h]},toBase(e){return sh({J:e[0],M:e[1],h:e[2]},ah)}}),zb=Xt.D65,Bb=216/24389,ch=24389/27;function Nb(e){return 116*(e>Bb?Math.cbrt(e):(ch*e+16)/116)-16}function rc(e){return e>8?Math.pow((e+16)/116,3):e/ch}function Hb(e,t){let[n,o,a]=e,s=[],c=0;if(a===0)return[0,0,0];let l=rc(a);a>0?c=.00379058511492914*a**2+.608983189401032*a+.9155088574762233:c=9514440756550361e-21*a**2+.08693057439788597*a-21.928975842194614;const u=2e-12,h=15;let f=0,p=1/0,_=[0,0,0];for(;f<=h;){s=sh({J:c,C:o,h:n},t);const m=Math.abs(s[1]-l);if(m<p){if(m<=u)return s;_=s,p=m}c=c-(s[1]-l)*c/(2*s[1]),f+=1}return _}function Fb(e,t){const n=Nb(e[1]);if(n===0)return[0,0,0];const o=lh(e,Wa);return[Ir(o.h),o.C,n]}var Wa=ih(zb,200/Math.PI*rc(50),rc(50)*100,"average",!1),Fi=new be({id:"hct",name:"HCT",coords:{h:{refRange:[0,360],type:"angle",name:"Hue"},c:{refRange:[0,145],name:"Colorfulness"},t:{refRange:[0,100],name:"Tone"}},base:Lt,fromBase(e){this.ε===void 0&&(this.ε=Object.values(this.coords)[1].refRange[1]/1e5);let t=Fb(e,Wa);return t[1]<this.ε&&(t[1]=0,t[0]=null),t},toBase(e){return Hb(e,Wa)},formats:{color:{id:"--hct",coords:["<number> | <angle>","<percentage> | <number>","<percentage> | <number>"]}}}),Gb=Math.PI/180,dh=[1,.007,.0228];function uh(e){e[1]<0&&(e=Fi.fromBase(Fi.toBase(e)));const t=Math.log(Math.max(1+dh[2]*e[1]*Wa.flRoot,1))/dh[2],n=e[0]*Gb,o=t*Math.cos(n),a=t*Math.sin(n);return[e[2],o,a]}function Ub(e,t){[e,t]=Le([e,t]);let[n,o,a]=uh(Fi.from(e)),[s,c,l]=uh(Fi.from(t));return Math.sqrt((n-s)**2+(o-c)**2+(a-l)**2)}var{cos:Je,sin:Qe,sqrt:Vo,atan2:Zt,exp:Zo,abs:nc,pow:Va,PI:Wb}=Math,Vb=[[1.000042977349746,20718877053183e-18,-4361018085669474e-20],[26946201090235744e-21,.9999906145080147,-14898828405401079e-21],[-7941753620756204e-21,12875204405137254e-21,.9997859822609763]],Zb=[[.9999570254019492,-2071874272730964e-20,4361733292468361e-20],[-2694517763358666e-20,1.000009385946497,1490098223546482e-20],[7943459292954202e-21,-1287824596735154e-20,1.000214063706999]],qb=[[.7212986433113499,.45344826541531813,-.19288975751942616],[-.788211869495579,1.795241376757236,.0876172451181785],[-.0917700599912156,.45765588659459255,1.2922045513917677]],jb=[[1.065107295808859,-.3150044075301121,.1803492381741039],[.4721107713837796,.4271995765962455,.04150680489380985],[-.09156391926309541,-.1736709363194979,.7719790382558294]],oc=[.47229813098762524,.5149184096354483,.5113233386366979],ic=[2.1173067060606283,1.9420552485353544,1.9557096741686448],Kb=[[-.26355622180094096,.4168322883703174,.4926763141656403],[1.8897570508777322,-3.1212232034205774,1.0421666921060384],[.3585108617962056,1.7694028193790368,-1.4120626067695372]],Yb=[[.9183897822815021,.5232051237088666,.7065804598090856],[1.0899090574433026,.07005324849041904,.4319776874787044],[1.598895729264209,.22061850068770233,.012506037355220951]],_o={CAT_TO_HELM:Vb,CAT_FROM_HELM:Zb,M1:qb,M1_INV:jb,M2:Kb,M2_INV:Yb},Xb=-.02833024015436984,hh=-.21131429516166544,fh=.2189784817615645,ph=-.06871898981942523,gh=.005506053349515315,mh=-.0641329861299175,vh=-.053592461436994296,bh=-.00954137464208059,wh=.2676231133101982,_h=.8934892185255707,yh=.7173169828841472,kh=.6915224124600773,Eh=.48647127559605596,xh=.9853124591201782,ac=.5385456675962418,sc=.12508858146241716,lc=.6768950256217603,Sh=-.4963251525324449,Mh=-.09564696283240552,Ah=-.029053748937210654,Ih=1.3346761652952872,Oh=-.1698908144723919,Jb=-.195370576218515,Qb=.5330819227283227,e6=.08863325582067766,t6=.9365540137751136,r6=.13789738139719568,n6=.061650260197979936,o6=.0641970862504494,i6=-.027401052793571013,a6=-.09900209889026965,s6=.059635520647228726,l6=-.013586499967803128,c6=.2253393118474472,d6=-1.5239477450767043,u6=-1.751157310240011,h6=-.43576378069144767,f6=1.060094063845983,p6=.47931193034584496,g6=-.2622579649434462,m6=.13610794232685908,v6=.1168702235362288,b6=-.01617739641422492,w6=.038145638815030566,Ch=-28.2*Wb/180,Za=Je(Ch),qa=Qe(Ch);function Th(e){return Xb*Je(e)+hh*Qe(e)+fh*Je(2*e)+ph*Qe(2*e)+gh*Je(3*e)+mh*Qe(3*e)+vh*Je(4*e)+bh*Qe(4*e)}function _6(e){return .02833024015436984*Qe(e)+hh*Je(e)+-2*fh*Qe(2*e)+2*ph*Je(2*e)+-3*gh*Qe(3*e)+3*mh*Je(3*e)+-4*vh*Qe(4*e)+4*bh*Je(4*e)}function Lh(e){let t=Jb*Je(e)+Qb*Qe(e)+e6*Je(2*e)+t6*Qe(2*e)+r6*Je(3*e)+n6*Qe(3*e)+o6*Je(4*e)+i6*Qe(4*e);return Zo(t)}function Ph(e){let t=e-.5;return Zo(Ur(-30,d6*t+u6*t*t,30))}function Rh(e,t){let n=h6*Je(e)+f6*Qe(e)+p6*Je(2*e)+g6*Qe(2*e);return Zo(Ur(-30,(t-.5)*n,30))}function $h(e){let t=m6*Je(e)+v6*Qe(e)+b6*Je(2*e)+w6*Qe(2*e);return Zo(t)}function Dh(e){return 1+a6*Je(e)+s6*Qe(e)+l6*Je(2*e)+c6*Qe(2*e)}function y6(e,t){let n=e*(1-e),o=e+ac*n+sc*n*(.5-e)+lc*n*n;return o+=n*(Sh*Je(t)+Mh*Qe(t)),o}function k6(e,t){let n=Sh*Je(t)+Mh*Qe(t),o=e;for(let a=0;a<15;a++){let s=o*(1-o),c=1-2*o,l=o+(ac+n)*s+sc*s*(.5-o)+lc*s*s-e,u=1+(ac+n)*c+sc*(c*(.5-o)-s)+lc*2*s*c;nc(u)<1e-10&&(u=1),o-=l/u}return o}function E6(e,t){let n=Ah+Ih*Je(t)+Oh*Qe(t),o=e<1?1-e:0,a=n*e*o*o;return e*Zo(Ur(-30,a,30))}function x6(e,t){let n=Ah+Ih*Je(t)+Oh*Qe(t),o=e;for(let a=0;a<12;a++){let s=o<1?1-o:0,c=n*o*s*s,l=Zo(Ur(-30,c,30)),u=o*l-e,h=n*s*(1-3*o),f=l*(1+o*h);nc(f)<1e-10&&(f=1),o-=u/f}return o}var S6=function(e){let t=Ye(e,_o.CAT_TO_HELM),[n,o,a]=Ye(t,_o.M1),s=lt(n,oc[0]),c=lt(o,oc[1]),l=lt(a,oc[2]),[u,h,f]=Ye([s,c,l],_o.M2),p=Zt(f,h),_=Vo(h*h+f*f),m=Th(p),w=p+m;h=_*Je(w),f=_*Qe(w);let b=Vo(h*h+f*f),v=wh*Va(b,Ur(.01,_h,10)),k=Zt(f,h),S=1+yh*Je(k)+kh*Qe(k)+Eh*Je(2*k)+xh*Qe(2*k);u+=v*S,p=Zt(f,h),u=y6(u,p),p=Zt(f,h),u=E6(u,p),p=Zt(f,h);let I=Lh(p);h*=I,f*=I,p=Zt(f,h),_=Vo(h*h+f*f);let C=Dh(p),R=_>0?Va(_,C):0;h=R*Je(p),f=R*Qe(p);let V=Ph(u);h*=V,f*=V,p=Zt(f,h);let G=Rh(p,u);h*=G,f*=G,p=Zt(f,h),u*=$h(p);let re=h*Za-f*qa,N=h*qa+f*Za;return[u,re,N]},M6=function(e){let[t,n,o]=e,a=n*Za+o*qa,s=-n*qa+o*Za;n=a,o=s;let c=Zt(o,n);t/=$h(c),c=Zt(o,n);let l=Rh(c,t);n/=l,o/=l;let u=Ph(t);n/=u,o/=u,c=Zt(o,n);let h=Vo(n*n+o*o),f=Dh(c),p=h>0?Va(h,1/f):0;n=p*Je(c),o=p*Qe(c),c=Zt(o,n);let _=Lh(c);n/=_,o/=_,c=Zt(o,n),t=x6(t,c),c=Zt(o,n),t=k6(t,c);let m=Vo(n*n+o*o),w=wh*Va(m,Ur(.01,_h,10)),b=Zt(o,n),v=1+yh*Je(b)+kh*Qe(b)+Eh*Je(2*b)+xh*Qe(2*b);t-=w*v;let k=Zt(o,n);h=Vo(n*n+o*o);let S=k;for(let fe=0;fe<8;fe++){let ge=S+Th(S)-k,P=1+_6(S);nc(P)<1e-10&&(P=1),S-=ge/P}n=h*Je(S),o=h*Qe(S);let[I,C,R]=Ye([t,n,o],_o.M2_INV),V=lt(I,ic[0]),G=lt(C,ic[1]),re=lt(R,ic[2]),N=Ye([V,G,re],_o.M1_INV);return Ye(N,_o.CAT_FROM_HELM)},cc=new be({id:"helmlab-metric",name:"Helmlab MetricSpace",cssId:"--helmlab-metric",coords:{l:{refRange:[0,1.6],name:"Lightness"},a:{refRange:[-1.5,1.5]},b:{refRange:[-1.5,1.5]}},white:"D65",base:Lt,M:_o,fromBase(e){return S6(e)},toBase(e){return M6(e)}}),A6=-.9155125151657894,I6=2.9268353744941558,O6=3.966003089807536,C6=1.9737081170404969,T6=52.473130649294724,L6=.47897301074925214;function P6(e,t){[e,t]=Le([e,t]);let[n,o,a]=cc.from(e),[s,c,l]=cc.from(t),u=n-s,h=o-c,f=a-l,p=(n+s)*.5,_=1+A6*(p-.5)**2,m=(Math.sqrt(o**2+a**2)+Math.sqrt(c**2+l**2))*.5,w=1+I6*m,b=(u**2/_**2+O6*(h**2+f**2)/w**2)**(C6/2);return(b/(1+T6*b))**L6}var qo={deltaE76:wb,deltaECMC:_b,deltaE2000:z0,deltaEJz:Eb,deltaEITP:Ib,deltaEOK:Kl,deltaEOK2:Ob,deltaEHCT:Ub,deltaEHelmlab:P6};function R6(e){return Math.max(parseFloat(`1e${(e?Math.floor(Math.log10(Math.abs(e))):0)-2}`),1e-6)}var zh={hct:{method:"hct.c",jnd:2,deltaEMethod:"hct",blackWhiteClamp:{}},"hct-tonal":{method:"hct.c",jnd:0,deltaEMethod:"hct",blackWhiteClamp:{channel:"hct.t",min:0,max:100}}};function pn(e,{method:t=fr.gamut_mapping,space:n=void 0,deltaEMethod:o="",jnd:a=2,blackWhiteClamp:s=void 0}={}){if(e=Le(e),Fo(arguments[1])?n=arguments[1]:n||(n=e.space),n=be.get(n),Uo(e,n,{epsilon:0}))return e;let c;if(t==="css")c=$6(e,{space:n});else if(t==="raytrace")c=z6(e,{space:n});else{if(t!=="clip"){Object.prototype.hasOwnProperty.call(zh,t)&&({method:t,jnd:a,deltaEMethod:o,blackWhiteClamp:s}=zh[t]);let l=z0;if(o!==""){for(let h in qo)if("deltae"+o.toLowerCase()===h.toLowerCase()){l=qo[h];break}}a===0&&(a=1e-16);let u=pn(We(e,n),{method:"clip",space:n});if(l(e,u)>a){if(s&&Object.keys(s).length===3){let k=be.resolveCoord(s.channel),S=gr(We(e,k.space),k.id);if(Ne(S)&&(S=0),S>=s.max)return We({space:"xyz-d65",coords:Xt.D65},e.space);if(S<=s.min)return We({space:"xyz-d65",coords:[0,0,0]},e.space)}let h=be.resolveCoord(t),f=h.space,p=h.id,_=We(e,f);_.coords.forEach((k,S)=>{Ne(k)&&(_.coords[S]=0)});let m=(h.range||h.refRange)[0],w=R6(a),b=m,v=gr(_,p);for(;v-b>w;){let k=Wo(_);k=pn(k,{space:n,method:"clip"}),l(_,k)-a<w?b=gr(_,p):v=gr(_,p),fn(_,p,(b+v)/2)}c=We(_,n)}else c=u}else c=We(e,n);if(t==="clip"||!Uo(c,n,{epsilon:0})){let l=Object.values(n.coords).map(u=>u.range||[]);c.coords=c.coords.map((u,h)=>{let[f,p]=l[h];return f!==void 0&&(u=Math.max(f,u)),p!==void 0&&(u=Math.min(u,p)),u})}}return n!==e.space&&(c=We(c,e.space)),e.coords=c.coords,e}pn.returns="color";var ja={WHITE:{space:Or,coords:[1,0,0],alpha:1},BLACK:{space:Or,coords:[0,0,0],alpha:1}};function $6(e,{space:t}={}){if(e=Le(e),t||(t=e.space),t=be.get(t),t.isUnbounded)return We(e,t);const a=We(e,Dn);let s=a.coords[0];if(s>=1){const m=We(ja.WHITE,t);return m.alpha=e.alpha,We(m,t)}if(s<=0){const m=We(ja.BLACK,t);return m.alpha=e.alpha,We(m,t)}if(Uo(a,t,{epsilon:0}))return We(a,t);function c(m){const w=We(m,t),b=Object.values(t.coords);return w.coords=w.coords.map((v,k)=>{if("range"in b[k]){const[S,I]=b[k].range;return Ur(S,v,I)}return v}),w}let l=0,u=a.coords[1],h=!0,f=Wo(a),p=c(f),_=Kl(p,f);if(_<.02)return p;for(;u-l>1e-4;){const m=(l+u)/2;if(f.coords[1]=m,h&&Uo(f,t,{epsilon:0}))l=m;else if(p=c(f),_=Kl(p,f),_<.02){if(.02-_<1e-4)break;h=!1,l=m}else u=m}return p}function D6(e,t,n=[0,0,0],o=[1,1,1]){let a=1/0,s=-1/0,c=[];for(let l=0;l<3;l++){const u=e[l],h=t[l]-u,f=n[l],p=o[l];if(c.push(h),Math.abs(h)>1e-12){const _=1/h,m=(f-u)*_,w=(p-u)*_;s=Math.max(Math.min(m,w),s),a=Math.min(Math.max(m,w),a)}else if(u<f||u>p)return[]}return s>a||a<0?[]:(s<0&&(s=a),isFinite(s)?[e[0]+c[0]*s,e[1]+c[1]*s,e[2]+c[2]*s]:[])}function z6(e,{space:t}={}){if(e=Le(e),t||(t=e.space),t=be.get(t),t.isUnbounded)return We(e,t);let n=We(e,Dn),[o,a,s]=n.coords;if(o>=1){const b=We(ja.WHITE,t);return b.alpha=e.alpha,We(b,t)}else if(o<=0){const b=We(ja.BLACK,t);return b.alpha=e.alpha,We(b,t)}const c=t,l=t.rgbGamut;if(l!==void 0&&(t=l),!bo(t,It))throw Error("An RGB gamut is required");let[u,h]=Object.values(t.coords)[0].range,f=[h,h,h];const p=t.linearGamut;p!==void 0&&(h=We({space:t,coords:f,alpha:e.alpha},p).coords[0],f=[h,h,h],t=p,u=Object.values(t.coords)[0].range[0]);let _=[u,u,u],m=We(n,t);if(!m.coords.every(b=>u<=b&&b<=h)){let b=We({space:Dn,coords:[o,0,s]},t).coords;const v=u+1e-12,k=h-1e-12;let S=m.coords;for(let I=0;I<4;I++){if(I){const R=We(m,Dn);R.coords[0]=o,R.coords[2]=s,m=We(R,t)}const C=D6(b,m.coords,_,f);if(C.length===0){m.coords=[...S];break}I&&m.coords.every(R=>v<R&&R<k)&&(b=[...m.coords]),S=C,m.coords=[...C]}}m=We(m,c);const w=Object.values(c.coords);return m.coords=m.coords.map((b,v)=>{if("range"in w[v]){const[k,S]=w[v].range;return Ur(k,b,S)}return b}),m}var jo=class extends be{constructor(e){let t=be.get(e.base),n=e.chroma??"c",o=Object.keys(t.coords),a=o.indexOf(n);if(a===-1)throw new TypeError(`GamutRelativeColorSpace needs a "${n}" coordinate, got ${t.id}`);let s=Object.fromEntries(Object.entries(t.coords).map(([l,u])=>[l,{...u}]));s[n].range=[0,1],delete s[n].refRange,e.coords??=s,e.formats??={color:{coords:o.map(l=>{if(t.coords[l].type==="angle")return"<number> | <angle>";let[u,h]=t.coords[l].range??t.coords[l].refRange??[];return l===n||u===0&&h===1?"<percentage> | <number>":"<number> | <percentage>"})}},super(e),this.chromaIndex=a,this.method=`${t.id}.${n}`;let c=[[0,0,1],[0,1,0],[0,1,1],[1,0,0],[1,0,1],[1,1,0]];this.oogChroma=1.01*Math.max(...c.map(l=>t.from(this.gamutSpace,l)[this.chromaIndex]||0))}maxChroma(e){let t=[...e];return t[this.chromaIndex]=this.oogChroma,pn({space:this.base,coords:t},{space:this.gamutSpace,method:this.method,deltaEMethod:"OK",jnd:0}).coords[this.chromaIndex]}toBase(e){return e=[...e],e.some((t,n)=>n!==this.chromaIndex&&Ne(t))?e[this.chromaIndex]!==0&&(e[this.chromaIndex]=null):Ne(e[this.chromaIndex])||(e[this.chromaIndex]*=this.maxChroma(e)),e}fromBase(e){if(e=[...e],e.some((t,n)=>n!==this.chromaIndex&&Ne(t)))e[this.chromaIndex]!==0&&(e[this.chromaIndex]=null);else if(!Ne(e[this.chromaIndex])){let t=this.maxChroma(e);e[this.chromaIndex]=t?e[this.chromaIndex]/t:0}return e}};function Bh(e,t={}){if(Array.isArray(e))return e.map(u=>Bh(u,t));let{cssProperty:n="background-color",element:o,...a}=t,s=null;try{return Le(e,a)}catch(u){s=u}let{CSS:c,getComputedStyle:l}=globalThis;if(Fo(e)&&o&&c&&l&&c.supports(n,e)){let u=o.style[n];e!==u&&(o.style[n]=e);let h=l(o).getPropertyValue(n);if(e!==u&&(o.style[n]=u),h!==e)try{return Le(h,a)}catch(f){s=f}else s={message:"Color value is a valid CSS color, but it could not be resolved :("}}return t.errorMeta&&(t.errorMeta.error=s),null}function Ko(e,t={}){let{precision:n=fr.precision,format:o,inGamut:a=!0,coords:s,alpha:c,commas:l}=t,u,h=Le(e),f=o,p=h.parseMeta;p&&!o&&(p.format.canSerialize()&&(o=p.format,f=p.formatId),s??=p.types,c??=p.alphaType,l??=p.commas),f&&(o=h.space.getFormat(o)??be.findFormat(f)),o||(o=h.space.getFormat("default")??be.DEFAULT_FORMAT,f=o.name),o&&o.space&&o.space!==h.space&&(h=We(h,o.space));let _=h.coords.slice();if(a||=o.toGamut,a&&!Uo(h)&&(_=pn(Wo(h),a===!0?void 0:a).coords),o.type==="custom")if(o.serialize)u=o.serialize(_,h.alpha,t);else throw new TypeError(`format ${f} can only be used to parse colors, not for serialization`);else{let m=o.name||"color",w=o.serializeCoords(_,n,s);if(m==="color"){let I=o.id||o.ids?.[0]||h.space.cssId||h.space.id;w.unshift(I)}let b=h.alpha;c!==void 0&&typeof c!="object"&&(c=typeof c=="string"?{type:c}:{include:c});let v=c?.type??"<number>",k=c?.include===!0||o.alpha===!0||c?.include!==!1&&o.alpha!==!1&&b<1,S="";if(l??=o.commas,k){if(n!==null){let I;v==="<percentage>"&&(I="%",b*=100),b=Nl(b,{precision:n,unit:I})}S=`${l?",":" /"} ${b}`}u=`${m}(${w.join(l?", ":" ")}${S})`}return u}var Nh={toXYZ:[[.6369580483012914,.14461690358620832,.1688809751641721],[.2627002120112671,.6779980715188708,.05930171646986196],[0,.028072693049087428,1.060985057710791]],fromXYZ:[[1.716651187971268,-.355670783776392,-.25336628137366],[-.666684351832489,1.616481236634939,.0157685458139111],[.017639857445311,-.042770613257809,.942103121235474]]},Gi=new It({id:"rec2020-linear",cssId:"--rec2020-linear",name:"Linear REC.2020",white:"D65",M:Nh}),Yo=new It({id:"rec2020",name:"REC.2020",base:Gi,linearGamut:Gi,toBase(e){return e.map(function(t){let n=t<0?-1:1,o=t*n;return n*Math.pow(o,2.4)})},fromBase(e){return e.map(function(t){let n=t<0?-1:1,o=t*n;return n*Math.pow(o,1/2.4)})}}),B6={toXYZ:[[.4865709486482162,.26566769316909306,.1982172852343625],[.2289745640697488,.6917385218365064,.079286914093745],[0,.04511338185890264,1.043944368900976]],fromXYZ:[[2.493496911941425,-.9313836179191239,-.40271078445071684],[-.8294889695615747,1.7626640603183463,.023624685841943577],[.03584583024378447,-.07617238926804182,.9568845240076872]]},dc=new It({id:"p3-linear",cssId:"display-p3-linear",name:"Linear P3",white:"D65",M:B6}),uc={toXYZ:[[.41239079926595934,.357584339383878,.1804807884018343],[.21263900587151027,.715168678767756,.07219231536073371],[.01933081871559182,.11919477979462598,.9505321522496607]],fromXYZ:[[3.2409699419045226,-1.537383177570094,-.4986107602930034],[-.9692436362808796,1.8759675015077202,.04155505740717559],[.05563007969699366,-.20397695888897652,1.0569715142428786]]},hc=new It({id:"srgb-linear",name:"Linear sRGB",white:"D65",M:uc}),Hh={aliceblue:[240/255,248/255,1],antiquewhite:[250/255,235/255,215/255],aqua:[0,1,1],aquamarine:[127/255,1,212/255],azure:[240/255,1,1],beige:[245/255,245/255,220/255],bisque:[1,228/255,196/255],black:[0,0,0],blanchedalmond:[1,235/255,205/255],blue:[0,0,1],blueviolet:[138/255,43/255,226/255],brown:[165/255,42/255,42/255],burlywood:[222/255,184/255,135/255],cadetblue:[95/255,158/255,160/255],chartreuse:[127/255,1,0],chocolate:[210/255,105/255,30/255],coral:[1,127/255,80/255],cornflowerblue:[100/255,149/255,237/255],cornsilk:[1,248/255,220/255],crimson:[220/255,20/255,60/255],cyan:[0,1,1],darkblue:[0,0,139/255],darkcyan:[0,139/255,139/255],darkgoldenrod:[184/255,134/255,11/255],darkgray:[169/255,169/255,169/255],darkgreen:[0,100/255,0],darkgrey:[169/255,169/255,169/255],darkkhaki:[189/255,183/255,107/255],darkmagenta:[139/255,0,139/255],darkolivegreen:[85/255,107/255,47/255],darkorange:[1,140/255,0],darkorchid:[153/255,50/255,204/255],darkred:[139/255,0,0],darksalmon:[233/255,150/255,122/255],darkseagreen:[143/255,188/255,143/255],darkslateblue:[72/255,61/255,139/255],darkslategray:[47/255,79/255,79/255],darkslategrey:[47/255,79/255,79/255],darkturquoise:[0,206/255,209/255],darkviolet:[148/255,0,211/255],deeppink:[1,20/255,147/255],deepskyblue:[0,191/255,1],dimgray:[105/255,105/255,105/255],dimgrey:[105/255,105/255,105/255],dodgerblue:[30/255,144/255,1],firebrick:[178/255,34/255,34/255],floralwhite:[1,250/255,240/255],forestgreen:[34/255,139/255,34/255],fuchsia:[1,0,1],gainsboro:[220/255,220/255,220/255],ghostwhite:[248/255,248/255,1],gold:[1,215/255,0],goldenrod:[218/255,165/255,32/255],gray:[128/255,128/255,128/255],green:[0,128/255,0],greenyellow:[173/255,1,47/255],grey:[128/255,128/255,128/255],honeydew:[240/255,1,240/255],hotpink:[1,105/255,180/255],indianred:[205/255,92/255,92/255],indigo:[75/255,0,130/255],ivory:[1,1,240/255],khaki:[240/255,230/255,140/255],lavender:[230/255,230/255,250/255],lavenderblush:[1,240/255,245/255],lawngreen:[124/255,252/255,0],lemonchiffon:[1,250/255,205/255],lightblue:[173/255,216/255,230/255],lightcoral:[240/255,128/255,128/255],lightcyan:[224/255,1,1],lightgoldenrodyellow:[250/255,250/255,210/255],lightgray:[211/255,211/255,211/255],lightgreen:[144/255,238/255,144/255],lightgrey:[211/255,211/255,211/255],lightpink:[1,182/255,193/255],lightsalmon:[1,160/255,122/255],lightseagreen:[32/255,178/255,170/255],lightskyblue:[135/255,206/255,250/255],lightslategray:[119/255,136/255,153/255],lightslategrey:[119/255,136/255,153/255],lightsteelblue:[176/255,196/255,222/255],lightyellow:[1,1,224/255],lime:[0,1,0],limegreen:[50/255,205/255,50/255],linen:[250/255,240/255,230/255],magenta:[1,0,1],maroon:[128/255,0,0],mediumaquamarine:[102/255,205/255,170/255],mediumblue:[0,0,205/255],mediumorchid:[186/255,85/255,211/255],mediumpurple:[147/255,112/255,219/255],mediumseagreen:[60/255,179/255,113/255],mediumslateblue:[123/255,104/255,238/255],mediumspringgreen:[0,250/255,154/255],mediumturquoise:[72/255,209/255,204/255],mediumvioletred:[199/255,21/255,133/255],midnightblue:[25/255,25/255,112/255],mintcream:[245/255,1,250/255],mistyrose:[1,228/255,225/255],moccasin:[1,228/255,181/255],navajowhite:[1,222/255,173/255],navy:[0,0,128/255],oldlace:[253/255,245/255,230/255],olive:[128/255,128/255,0],olivedrab:[107/255,142/255,35/255],orange:[1,165/255,0],orangered:[1,69/255,0],orchid:[218/255,112/255,214/255],palegoldenrod:[238/255,232/255,170/255],palegreen:[152/255,251/255,152/255],paleturquoise:[175/255,238/255,238/255],palevioletred:[219/255,112/255,147/255],papayawhip:[1,239/255,213/255],peachpuff:[1,218/255,185/255],peru:[205/255,133/255,63/255],pink:[1,192/255,203/255],plum:[221/255,160/255,221/255],powderblue:[176/255,224/255,230/255],purple:[128/255,0,128/255],rebeccapurple:[102/255,51/255,153/255],red:[1,0,0],rosybrown:[188/255,143/255,143/255],royalblue:[65/255,105/255,225/255],saddlebrown:[139/255,69/255,19/255],salmon:[250/255,128/255,114/255],sandybrown:[244/255,164/255,96/255],seagreen:[46/255,139/255,87/255],seashell:[1,245/255,238/255],sienna:[160/255,82/255,45/255],silver:[192/255,192/255,192/255],skyblue:[135/255,206/255,235/255],slateblue:[106/255,90/255,205/255],slategray:[112/255,128/255,144/255],slategrey:[112/255,128/255,144/255],snow:[1,250/255,250/255],springgreen:[0,1,127/255],steelblue:[70/255,130/255,180/255],tan:[210/255,180/255,140/255],teal:[0,128/255,128/255],thistle:[216/255,191/255,216/255],tomato:[1,99/255,71/255],turquoise:[64/255,224/255,208/255],violet:[238/255,130/255,238/255],wheat:[245/255,222/255,179/255],white:[1,1,1],whitesmoke:[245/255,245/255,245/255],yellow:[1,1,0],yellowgreen:[154/255,205/255,50/255]},Fh=Array(3).fill("<percentage> | <number>[0, 255]"),Gh=Array(3).fill("<number>[0, 255]"),mr=new It({id:"srgb",name:"sRGB",base:hc,linearGamut:hc,fromBase:e=>e.map(t=>{let n=t<0?-1:1,o=t*n;return o>.0031308?n*(1.055*o**(1/2.4)-.055):12.92*t}),toBase:e=>e.map(t=>{let n=t<0?-1:1,o=t*n;return o<=.04045?t/12.92:n*((o+.055)/1.055)**2.4}),formats:{rgb:{coords:Fh},rgb_number:{name:"rgb",commas:!0,coords:Gh,alpha:!1},color:{},rgba:{coords:Fh,commas:!0,alpha:!0},rgba_number:{name:"rgba",commas:!0,coords:Gh},hex:{type:"custom",toGamut:!0,test:e=>/^#(([a-f0-9]{2}){3,4}|[a-f0-9]{3,4})$/i.test(e),parse(e){e.length<=5&&(e=e.replace(/[a-f0-9]/gi,"$&$&"));let t=[];return e.replace(/[a-f0-9]{2}/gi,n=>{t.push(parseInt(n,16)/255)}),{spaceId:"srgb",coords:t.slice(0,3),alpha:t.slice(3)[0]}},serialize:(e,t,{collapse:n=!0,alpha:o}={})=>{(o!==!1&&t<1||o===!0)&&e.push(t),e=e.map(s=>Math.round(s*255));let a=n&&e.every(s=>s%17===0);return"#"+e.map(s=>a?(s/17).toString(16):s.toString(16).padStart(2,"0")).join("")}},keyword:{type:"custom",test:e=>/^[a-z]+$/i.test(e),parse(e){e=e.toLowerCase();let t={spaceId:"srgb",coords:null,alpha:1};if(e==="transparent"?(t.coords=Hh.black,t.alpha=0):t.coords=Hh[e],t.coords)return t}}}}),Xo=new It({id:"p3",cssId:"display-p3",name:"P3",base:dc,linearGamut:dc,fromBase:mr.fromBase,toBase:mr.toBase});fr.display_space=mr;var N6;if(typeof CSS<"u"&&CSS.supports)for(let e of[pr,Yo,Xo]){let t={space:e,coords:e.getMinCoords(),alpha:1},n=Ko(t);if(CSS.supports("color",n)){fr.display_space=e;break}}function H6(e,{space:t,supports:n=globalThis.CSS?.supports,...o}={}){e=Le(e);let a=Ko(e,o);if(!n||n("color",a)||!fr.display_space)a=new String(a),a.color=e;else{let s=e;if((e.coords.some(Ne)||Ne(e.alpha))&&!(N6??=n("color","hsl(none 50% 50%)"))&&(s=Wo(e),s.coords=s.coords.map(At),s.alpha=At(s.alpha),a=Ko(s,o),n("color",a)))return a=new String(a),a.color=s,a;if(t===void 0){t=s.space;let c=t.displaySpaces??t.bases;!t.displaySpaces&&!t.id.startsWith("xyz-")&&(c=c.filter(l=>!l.id.startsWith("xyz-")));for(let l of c){let u=We(s,l),h=Ko(u,o);if(n("color",h))return a=new String(h),a.color=u,a}t=fr.display_space}s=We(s,t),a=new String(Ko(s,o)),a.color=s}return a}function F6(e,t,{space:n,hue:o="shorter"}={}){e=Le(e),n||=e.space,n=be.get(n);let a=Object.values(n.coords);[e,t]=[e,t].map(h=>We(h,n));let[s,c]=[e,t].map(h=>h.coords),l=s.map((h,f)=>{let p=a[f],_=c[f];return p.type==="angle"&&([h,_]=P0(o,[h,_])),Uh(h,_)}),u=Uh(e.alpha,t.alpha);return{space:n,coords:l,alpha:u}}function Uh(e,t){return Ne(e)||Ne(t)?e===t?null:0:e-t}function G6(e,t){return e=Le(e),t=Le(t),e.space===t.space&&e.alpha===t.alpha&&e.coords.every((n,o)=>n===t.coords[o])}var U6=cn({getLuminance:()=>zn,register:()=>W6,setLuminance:()=>Wh});function zn(e){return gr(e,[Lt,"y"])}function Wh(e,t){fn(e,[Lt,"y"],t)}function W6(e){Object.defineProperty(e.prototype,"luminance",{get(){return zn(this)},set(t){Wh(this,t)}})}function V6(e,t){e=Le(e),t=Le(t);let n=Math.max(zn(e),0),o=Math.max(zn(t),0);return o>n&&([n,o]=[o,n]),(n+.05)/(o+.05)}var Z6=.56,q6=.57,j6=.62,K6=.65,Vh=.022,Y6=1.414,X6=.1,J6=5e-4,Q6=1.14,Zh=.027,e9=1.14;function qh(e){return e>=Vh?e:e+(Vh-e)**Y6}function Jo(e){return(e<0?-1:1)*Math.pow(Math.abs(e),2.4)}function t9(e,t){t=Le(t),e=Le(e);let n,o,a,s,c,l;t=We(t,"srgb"),[s,c,l]=t.coords.map(m=>Ne(m)?0:m);let u=Jo(s)*.2126729+Jo(c)*.7151522+Jo(l)*.072175;e=We(e,"srgb"),[s,c,l]=e.coords.map(m=>Ne(m)?0:m);let h=Jo(s)*.2126729+Jo(c)*.7151522+Jo(l)*.072175,f=qh(u),p=qh(h),_=p>f;return Math.abs(p-f)<J6?o=0:_?(n=p**Z6-f**q6,o=n*Q6):(n=p**K6-f**j6,o=n*e9),Math.abs(o)<X6?a=0:o>0?a=o-Zh:a=o+Zh,a*100}function r9(e,t){e=Le(e),t=Le(t);let n=Math.max(zn(e),0),o=Math.max(zn(t),0);o>n&&([n,o]=[o,n]);let a=n+o;return a===0?0:(n-o)/a}var n9=5e4;function o9(e,t){e=Le(e),t=Le(t);let n=Math.max(zn(e),0),o=Math.max(zn(t),0);return o>n&&([n,o]=[o,n]),o===0?n9:(n-o)/o}function i9(e,t){e=Le(e),t=Le(t);let n=gr(e,[pr,"l"]),o=gr(t,[pr,"l"]);return Math.abs(n-o)}var a9=216/24389,jh=24/116,Ka=24389/27,fc=Xt.D65,pc=new be({id:"lab-d65",name:"Lab D65",coords:{l:{refRange:[0,100],name:"Lightness"},a:{refRange:[-125,125]},b:{refRange:[-125,125]}},white:fc,base:Lt,fromBase(e){let t=e.map((n,o)=>n/fc[o]).map(n=>n>a9?Math.cbrt(n):(Ka*n+16)/116);return[116*t[1]-16,500*(t[0]-t[1]),200*(t[1]-t[2])]},toBase(e){let t=[];return t[1]=(e[0]+16)/116,t[0]=e[1]/500+t[1],t[2]=t[1]-e[2]/200,[t[0]>jh?Math.pow(t[0],3):(116*t[0]-16)/Ka,e[0]>8?Math.pow((e[0]+16)/116,3):e[0]/Ka,t[2]>jh?Math.pow(t[2],3):(116*t[2]-16)/Ka].map((n,o)=>n*fc[o])},formats:{"lab-d65":{coords:["<number> | <percentage>","<number> | <percentage>","<number> | <percentage>"]}}}),gc=Math.pow(5,.5)*.5+.5;function s9(e,t){e=Le(e),t=Le(t);let n=gr(e,[pc,"l"]),o=gr(t,[pc,"l"]),a=Math.abs(Math.pow(n,gc)-Math.pow(o,gc)),s=Math.pow(a,1/gc)*Math.SQRT2-40;return s<7.5?0:s}var Ya=cn({contrastAPCA:()=>t9,contrastDeltaPhi:()=>s9,contrastLstar:()=>i9,contrastMichelson:()=>r9,contrastWCAG21:()=>V6,contrastWeber:()=>o9});function l9(e,t,n){Fo(n)&&(n={algorithm:n});let{algorithm:o,...a}=n||{};if(!o){let s=Object.keys(Ya).map(c=>c.replace(/^contrast/,"")).join(", ");throw new TypeError(`contrast() function needs a contrast algorithm. Please specify one of: ${s}`)}e=Le(e),t=Le(t);for(let s in Ya)if("contrast"+o.toLowerCase()===s.toLowerCase())return Ya[s](e,t,a);throw new TypeError(`Unknown contrast algorithm: ${o}`)}var c9=cn({register:()=>d9,uv:()=>Xa,xy:()=>Kh});function Xa(e){let[t,n,o]=zi(e,Lt),a=t+15*n+3*o;return[4*t/a,9*n/a]}function Kh(e){let[t,n,o]=zi(e,Lt),a=t+n+o;return[t/a,n/a]}function d9(e){Object.defineProperty(e.prototype,"uv",{get(){return Xa(this)}}),Object.defineProperty(e.prototype,"xy",{get(){return Kh(this)}})}function Ui(e,t,n={}){Fo(n)&&(n={method:n});let{method:o=fr.deltaE,...a}=n;for(let s in qo)if("deltae"+o.toLowerCase()===s.toLowerCase())return qo[s](e,t,a);throw new TypeError(`Unknown deltaE method: ${o}`)}var u9=cn({darken:()=>Xh,lighten:()=>Yh});function Yh(e,t=.25){let n=[be.get("oklch","lch"),"l"];return fn(e,n,o=>o*(1+t))}function Xh(e,t=.25){let n=[be.get("oklch","lch"),"l"];return fn(e,n,o=>o*(1-t))}Yh.returns="color",Xh.returns="color";var h9=cn({isRange:()=>vc,mix:()=>Jh,range:()=>Wi,register:()=>f9,steps:()=>Qh});function Jh(e,t,n,o={}){return[e,t]=[Le(e),Le(t)],Rn(n)==="object"&&([n,o]=[.5,n]),Wi(e,t,o)(n??.5)}function Qh(e,t,n={}){let o;vc(e)&&([o,n]=[e,t],[e,t]=o.rangeArgs.colors);let{maxDeltaE:a,deltaEMethod:s,steps:c=2,maxSteps:l=1e3,...u}=n;o||([e,t]=[Le(e),Le(t)],o=Wi(e,t,u));let h=Ui(e,t,s),f=a>0?Math.max(c,Math.ceil(h/a)+1):c,p=[];if(l!==void 0&&(f=Math.min(f,l)),f===1)p=[{p:.5,color:o(.5)}];else{let _=1/(f-1);p=Array.from({length:f},(m,w)=>{let b=w*_;return{p:b,color:o(b)}})}if(a>0){let _=p.reduce((m,w,b)=>{if(b===0)return 0;let v=Ui(w.color,p[b-1].color,s);return Math.max(m,v)},0);for(;_>a;){_=0;for(let m=1;m<p.length&&p.length<l;m++){let w=p[m-1],b=p[m],v=(b.p+w.p)/2,k=o(v);_=Math.max(_,Ui(k,w.color,s),Ui(k,b.color,s)),p.splice(m,0,{p:v,color:o(v)}),m++}}}return p=p.map(_=>_.color),p}function Wi(e,t,n={}){if(vc(e)){let[f,p]=[e,t];return Wi(...f.rangeArgs.colors,{...f.rangeArgs.options,...p})}let{space:o,outputSpace:a,progression:s,premultiplied:c}=n;e=Le(e),t=Le(t),e=Wo(e),t=Wo(t);let l={colors:[e,t],options:n};o?o=be.get(o):o=be.registry[fr.interpolationSpace]||e.space,a=a?be.get(a):o,e=We(e,o),t=We(t,o),e=pn(e),t=pn(t);let u=o.hueId,h=o.hueIndex;if(u){let f=n.hue=n.hue||"shorter",p=[o,u],[_,m]=[gr(e,p),gr(t,p)];Ne(_)&&!Ne(m)?_=m:Ne(m)&&!Ne(_)&&(m=_),[_,m]=P0(f,[_,m]),fn(e,p,_),fn(t,p,m)}return Ne(e.alpha)&&!Ne(t.alpha)?e.alpha=t.alpha:Ne(t.alpha)&&!Ne(e.alpha)&&(t.alpha=e.alpha),c&&(e.coords=mc(e.coords,e.alpha,h),t.coords=mc(t.coords,t.alpha,h)),Object.assign(f=>{f=s?s(f):f;let p=e.coords.map((w,b)=>{let v=t.coords[b];return $i(w,v,f)}),_=$i(e.alpha,t.alpha,f),m={space:o,coords:p,alpha:_};return c&&(m.coords=mc(m.coords,_,h,!0)),a!==o&&(m=We(m,a)),m},{rangeArgs:l})}function mc(e,t,n,o=!1){return Ne(t)||o&&t===0?e:e.map((a,s)=>s===n||Ne(a)?a:o?a/t:a*t)}function vc(e){return Rn(e)==="function"&&!!e.rangeArgs}fr.interpolationSpace="lab";function f9(e){e.defineFunction("mix",Jh,{returns:"color"}),e.defineFunction("range",Wi,{returns:"function<color>"}),e.defineFunction("steps",Qh,{returns:"array<color>"})}var Wr=new be({id:"hsl",name:"HSL",coords:{h:{refRange:[0,360],type:"angle",name:"Hue"},s:{range:[0,100],name:"Saturation"},l:{range:[0,100],name:"Lightness"}},base:mr,rgbGamut:mr,fromBase:e=>{let t=Math.max(...e),n=Math.min(...e),[o,a,s]=e,[c,l,u]=[null,0,(n+t)/2],h=t-n;if(h!==0){switch(l=u===0||u===1?0:(t-u)/Math.min(u,1-u),t){case o:c=(a-s)/h+(a<s?6:0);break;case a:c=(s-o)/h+2;break;case s:c=(o-a)/h+4}c=c*60}return l<0&&(c+=180,l=Math.abs(l)),c>=360&&(c-=360),[c,l*100,u*100]},toBase:e=>{let[t,n,o]=e;t=t%360,t<0&&(t+=360),n/=100,o/=100;function a(s){let c=(s+t/30)%12,l=n*Math.min(o,1-o);return o-l*Math.max(-1,Math.min(c-3,9-c,1))}return[a(0),a(8),a(4)]},formats:{hsl:{coords:["<number> | <angle>","<percentage> | <number>","<percentage> | <number>"]},hsla:{coords:["<number> | <angle>","<percentage> | <number>","<percentage> | <number>"],commas:!0,alpha:!0}}}),p9=new be({id:"hsl-p3",cssId:"--hsl-p3",name:"HSL P3",coords:{h:{refRange:[0,360],type:"angle",name:"Hue"},s:{range:[0,100],name:"Saturation"},l:{range:[0,100],name:"Lightness"}},base:Xo,rgbGamut:Xo,fromBase:Wr.fromBase,toBase:Wr.toBase}),g9=new be({id:"hsl-rec2020",cssId:"--hsl-rec2020",name:"HSL Rec.2020",coords:{h:{refRange:[0,360],type:"angle",name:"Hue"},s:{range:[0,100],name:"Saturation"},l:{range:[0,100],name:"Lightness"}},base:Yo,rgbGamut:Yo,fromBase:Wr.fromBase,toBase:Wr.toBase}),e1=new be({id:"hsv",name:"HSV",coords:{h:{refRange:[0,360],type:"angle",name:"Hue"},s:{range:[0,100],name:"Saturation"},v:{range:[0,100],name:"Value"}},base:mr,rgbGamut:mr,fromBase(e){let t=Math.max(...e),n=Math.min(...e),[o,a,s]=e,[c,l,u]=[null,0,t],h=t-n;if(h!==0){switch(t){case o:c=(a-s)/h+(a<s?6:0);break;case a:c=(s-o)/h+2;break;case s:c=(o-a)/h+4}c=c*60}return u&&(l=h/u),c>=360&&(c-=360),[c,l*100,u*100]},toBase(e){let[t,n,o]=e;t=t%360,t<0&&(t+=360),n/=100,o/=100;function a(s){let c=(s+t/60)%6;return o-o*n*Math.max(0,Math.min(c,4-c,1))}return[a(5),a(3),a(1)]},formats:{color:{id:"--hsv",coords:["<number> | <angle>","<percentage> | <number>","<percentage> | <number>"]}}}),m9=new be({id:"hwb",name:"HWB",coords:{h:{refRange:[0,360],type:"angle",name:"Hue"},w:{range:[0,100],name:"Whiteness"},b:{range:[0,100],name:"Blackness"}},base:e1,rgbGamut:mr,fromBase(e){let[t,n,o]=e;return[t,o*(100-n)/100,100-o]},toBase(e){let[t,n,o]=e;n/=100,o/=100;let a=n+o;if(a>=1)return[t,0,n/a*100];let s=1-o;return[t,(s===0?0:1-n/s)*100,s*100]},formats:{hwb:{coords:["<number> | <angle>","<percentage> | <number>","<percentage> | <number>"]}}}),v9={toXYZ:[[.5766690429101305,.1855582379065463,.1882286462349947],[.29734497525053605,.6273635662554661,.07529145849399788],[.02703136138641234,.07068885253582723,.9913375368376388]],fromXYZ:[[2.0415879038107465,-.5650069742788596,-.34473135077832956],[-.9692436362808795,1.8759675015077202,.04155505740717557],[.013444280632031142,-.11836239223101838,1.0151749943912054]]},bc=new It({id:"a98rgb-linear",cssId:"--a98-rgb-linear",name:"Linear Adobe® 98 RGB compatible",white:"D65",M:v9}),b9=new It({id:"a98rgb",cssId:"a98-rgb",name:"Adobe® 98 RGB compatible",base:bc,linearGamut:bc,toBase:e=>e.map(t=>Math.pow(Math.abs(t),563/256)*Math.sign(t)),fromBase:e=>e.map(t=>Math.pow(Math.abs(t),256/563)*Math.sign(t))}),w9={toXYZ:[[.7977666449006423,.13518129740053308,.0313477341283922],[.2880748288194013,.711835234241873,8993693872564e-17],[0,0,.8251046025104602]],fromXYZ:[[1.3457868816471583,-.25557208737979464,-.05110186497554526],[-.5446307051249019,1.5082477428451468,.02052744743642139],[0,0,1.2119675456389452]]},wc=new It({id:"prophoto-linear",cssId:"--prophoto-rgb-linear",name:"Linear ProPhoto",white:"D50",base:ql,M:w9}),_9=1/512,y9=16/512,k9=new It({id:"prophoto",cssId:"prophoto-rgb",name:"ProPhoto",base:wc,linearGamut:wc,toBase(e){return e.map(t=>{let n=t<0?-1:1,o=t*n;return o<y9?t/16:n*o**1.8})},fromBase(e){return e.map(t=>{let n=t<0?-1:1,o=t*n;return o>=_9?n*o**(1/1.8):16*t})}}),_c=1.09929682680944,t1=.018053968510807,E9=new It({id:"--rec2020-oetf",name:"REC.2020_Scene_Referred",base:Gi,linearGamut:Gi,referred:"scene",toBase(e){return e.map(function(t){let n=t<0?-1:1,o=t*n;return o<t1*4.5?t/4.5:n*Math.pow((o+_c-1)/_c,1/.45)})},fromBase(e){return e.map(function(t){let n=t<0?-1:1,o=t*n;return o>=t1?n*(_c*Math.pow(o,.45)-.09929682680944008):4.5*t})}}),x9=new jo({id:"oklch-p3",cssId:"--oklch-p3",name:"OKLCh P3",base:Dn,gamutSpace:Xo}),S9=new jo({id:"oklch-srgb",cssId:"--oklch-srgb",name:"OKLCh sRGB",base:Dn,gamutSpace:mr}),M9=new jo({id:"oklch-rec2020",cssId:"--oklch-rec2020",name:"OKLCh Rec.2020",base:Dn,gamutSpace:Yo}),A9=new jo({id:"lch-p3",cssId:"--lch-p3",name:"LCH P3",base:zt,gamutSpace:Xo}),I9=new jo({id:"lch-srgb",cssId:"--lch-srgb",name:"LCH sRGB",base:zt,gamutSpace:mr}),O9=new jo({id:"lch-rec2020",cssId:"--lch-rec2020",name:"LCH Rec.2020",base:zt,gamutSpace:Yo}),Qo=2*Math.PI,en={...Or.M,toLMS:[[.4122214694707629,.5363325372617349,.0514459932675022],[.2119034958178251,.6806995506452344,.1073969535369405],[.0883024591900564,.2817188391361215,.6299787016738222]],toSRGBLinear:[[4.076741636075958,-3.307711539258063,.2309699031821043],[-1.2684379732850315,2.609757349287688,-.341319376002657],[-.0041960761386756,-.7034186179359362,1.7076146940746117]]},Ja=[[[-1.8817031,-.80936501],[1.19086277,1.76576728,.59662641,.75515197,.56771245]],[[1.8144408,-1.19445267],[.73956515,-.45954404,.08285427,.12541073,-.14503204]],[[.13110758,1.81333971],[1.35733652,-.00915799,-1.1513021,-.50559606,.00692167]]],yc=Number.MAX_VALUE,Qa=.206,r1=.03,Vi=1.206/1.03;function Ft(e,t){let n=e.length;if(n!==t.length)throw new Error(`Vectors of size ${n} and ${t.length} are not aligned`);let o=0;return e.forEach((a,s)=>{o+=a*t[s]}),o}function Zi(e){return .5*(Vi*e-Qa+Math.sqrt((Vi*e-Qa)*(Vi*e-Qa)+4*r1*Vi*e))}function ei(e){return(e**2+Qa*e)/(Vi*(e+r1))}function kc(e){let[t,n]=e;return[n/t,n/(1-t)]}function C9(e,t){return[.11516993+1/(7.4477897+4.1590124*t+e*(-2.19557347+1.75198401*t+e*(-2.13704948-10.02301043*t+e*(-4.24894561+5.38770819*t+4.69891013*e)))),.11239642+1/(1.6132032-.68124379*t+e*(.40370612+.90148123*t+e*(-.27087943+.6122399*t+e*(.00299215-.45399568*t-.14661872*e))))]}function Ec(e,t){let n=Ye(e,en.LabtoLMS);return n[0]=n[0]**3,n[1]=n[1]**3,n[2]=n[2]**3,Ye(n,t,n)}function es(e,t,n,o){let a=L9(e,t,n,o),s=Ec([1,a*e,a*t],n),c=lt(1/Math.max(...s),1/3);return[c,c*a]}function T9(e,t,n,o,a,s,c,l){let u;if(l===void 0&&(l=es(e,t,s,c)),(n-a)*l[1]-(l[0]-a)*o<=0)u=l[1]*a/(o*l[0]+l[1]*(a-n));else{u=l[1]*(a-1)/(o*(l[0]-1)+l[1]*(a-n));let h=n-a,f=o,p=Ft(en.LabtoLMS[0].slice(1),[e,t]),_=Ft(en.LabtoLMS[1].slice(1),[e,t]),m=Ft(en.LabtoLMS[2].slice(1),[e,t]),w=h+f*p,b=h+f*_,v=h+f*m,k=a*(1-u)+u*n,S=u*o,I=k+S*p,C=k+S*_,R=k+S*m,V=I**3,G=C**3,re=R**3,N=3*w*I**2,fe=3*b*C**2,ge=3*v*R**2,P=6*w**2*I,Y=6*b**2*C,x=6*v**2*R,J=Ft(s[0],[V,G,re])-1,Ae=Ft(s[0],[N,fe,ge]),ce=Ft(s[0],[P,Y,x]),Re=Ae/(Ae*Ae-.5*J*ce),ae=-J*Re,Ee=Ft(s[1],[V,G,re])-1,q=Ft(s[1],[N,fe,ge]),U=Ft(s[1],[P,Y,x]),_e=q/(q*q-.5*Ee*U),pe=-Ee*_e,he=Ft(s[2],[V,G,re])-1,ot=Ft(s[2],[N,fe,ge]),ht=Ft(s[2],[P,Y,x]),Ge=ot/(ot*ot-.5*he*ht),Ze=-he*Ge;ae=Re>=0?ae:yc,pe=_e>=0?pe:yc,Ze=Ge>=0?Ze:yc,u+=Math.min(ae,Math.min(pe,Ze))}return u}function n1(e,t,n){let[o,a,s]=e,c=es(a,s,t,n),l=T9(a,s,o,1,o,t,n,c),u=kc(c),h=l/Math.min(o*u[0],(1-o)*u[1]),f=C9(a,s),p=o*f[0],_=(1-o)*f[1],m=.9*h*Math.sqrt(Math.sqrt(1/(1/p**4+1/_**4)));return p=o*.4,_=(1-o)*.8,[Math.sqrt(1/(1/p**2+1/_**2)),m,l]}function L9(e,t,n,o){let a,s,c,l,u,h,f,p;Ft(o[0][0],[e,t])>1?([a,s,c,l,u]=o[0][1],[h,f,p]=n[0]):Ft(o[1][0],[e,t])>1?([a,s,c,l,u]=o[1][1],[h,f,p]=n[1]):([a,s,c,l,u]=o[2][1],[h,f,p]=n[2]);let _=a+s*e+c*t+l*e**2+u*e*t,m=Ft(en.LabtoLMS[0].slice(1),[e,t]),w=Ft(en.LabtoLMS[1].slice(1),[e,t]),b=Ft(en.LabtoLMS[2].slice(1),[e,t]),v=1+_*m,k=1+_*w,S=1+_*b,I=v**3,C=k**3,R=S**3,V=3*m*v**2,G=3*w*k**2,re=3*b*S**2,N=6*m**2*v,fe=6*w**2*k,ge=6*b**2*S,P=h*I+f*C+p*R,Y=h*V+f*G+p*re,x=h*N+f*fe+p*ge;return _=_-P*Y/(Y**2-.5*P*x),_}function P9(e,t,n){let[o,a,s]=e,c=ei(s),l=null,u=null;if(o=Ir(o)/360,c!==0&&c!==1&&a!==0){let h=Math.cos(Qo*o),f=Math.sin(Qo*o),[p,_,m]=n1([c,h,f],t,n),w=.8,b=1.25,v,k,S,I;a<w?(v=b*a,k=0,S=w*p,I=1-S/_):(v=5*(a-.8),k=_,S=.2*_**2*1.25**2/p,I=1-S/(m-_));let C=k+v*S/(1-I*v);l=C*h,u=C*f}return[c,l,u]}function R9(e,t,n){let o=1e-7,a=1e-4,s=e[0],c=0,l=Zi(s),u=Math.sqrt(e[1]**2+e[2]**2),h=.5+Math.atan2(-e[2],-e[1])/Qo;if(l!==0&&l!==1&&u!==0){let[p,_,m]=n1([s,e[1]/u,e[2]/u],t,n),w=.8,b=1.25,v,k,S,I;u<_?(k=w*p,S=1-k/_,I=u/(k+S*u),c=I*w):(v=_,k=.2*_**2*b**2/p,S=1-k/(m-_),I=(u-v)/(k+S*(u-v)),c=w+.2*I)}const f=Math.abs(c)<a;return f||l===0||Math.abs(1-l)<o?(h=null,f||(c=0)):h=Ir(h*360),[h,c,l]}var ts=new be({id:"okhsl",name:"Okhsl",coords:{h:{refRange:[0,360],type:"angle",name:"Hue"},s:{range:[0,1],name:"Saturation"},l:{range:[0,1],name:"Lightness"}},base:Or,gamutSpace:"self",M:en,fromBase(e){return R9(e,en.toSRGBLinear,Ja)},toBase(e){return P9(e,en.toSRGBLinear,Ja)},formats:{color:{id:"--okhsl",coords:["<number> | <angle>","<percentage> | <number>","<percentage> | <number>"]}}});ts.rgbGamut=new It({id:"okhsl-prism",cssId:"--okhsl-prism",name:"Okhsl Prism",base:ts,fromBase(e){return Wr.toBase([e[0],e[1]*100,e[2]*100])},toBase(e){const t=Wr.fromBase(e);return t[1]/=100,t[2]/=100,t}});var o1=new be({id:"oklrab",name:"Oklrab",coords:{l:{refRange:[0,1],name:"Lightness"},a:{refRange:[-.4,.4]},b:{refRange:[-.4,.4]}},white:"D65",base:Or,fromBase(e){return[Zi(e[0]),e[1],e[2]]},toBase(e){return[ei(e[0]),e[1],e[2]]},formats:{color:{coords:["<percentage> | <number>","<number> | <percentage>[-1,1]","<number> | <percentage>[-1,1]"]}}}),$9=new be({id:"oklrch",name:"Oklrch",coords:{l:{refRange:[0,1],name:"Lightness"},c:{refRange:[0,.4],name:"Chroma"},h:{refRange:[0,360],type:"angle",name:"Hue"}},white:"D65",base:o1,fromBase:zt.fromBase,toBase:zt.toBase,formats:{color:{coords:["<percentage> | <number>","<number> | <percentage>[0,1]","<number> | <angle>"]}}}),xc={toSRGBLinear:ts.M.toSRGBLinear};function D9(e,t,n){let[o,a,s]=e;o=Ir(o)/360;let c=ei(s),l=null,u=null;if(c!==0&&a!==0){let h=Math.cos(Qo*o),f=Math.sin(Qo*o),p=es(h,f,t,n),[_,m]=kc(p),w=.5,b=1-w/_,v=1-a*w/(w+m-m*b*a),k=a*m*w/(w+m-m*b*a);c=s*v;let S=s*k,I=ei(v),C=k*I/v,R=ei(c);S=S*R/c,c=R;let[V,G,re]=Ec([I,h*C,f*C],t),N=lt(1/Math.max(Math.max(V,G),Math.max(re,0)),1/3);c=c*N,S=S*N,l=S*h,u=S*f}return[c,l,u]}function z9(e,t,n){let o=1e-4,a=e[0],s=0,c=Zi(a),l=Math.sqrt(e[1]**2+e[2]**2),u=.5+Math.atan2(-e[2],-e[1])/Qo;if(a!==0&&a!==1&&l!==0){let h=e[1]/l,f=e[2]/l,p=es(h,f,t,n),[_,m]=kc(p),w=.5,b=1-w/_,v=m/(l+a*m),k=v*a,S=v*l,I=ei(k),C=S*I/k,[R,V,G]=Ec([I,h*C,f*C],t),re=lt(1/Math.max(Math.max(R,V),Math.max(G,0)),1/3);a=a/re,l=l/re,l=l*Zi(a)/a,a=Zi(a),c=a/k,s=(w+m)*S/(m*w+m*b*S)}return Math.abs(s)<o||c===0?u=null:u=Ir(u*360),[u,s,c]}var Sc=new be({id:"okhsv",name:"Okhsv",coords:{h:{refRange:[0,360],type:"angle",name:"Hue"},s:{range:[0,1],name:"Saturation"},v:{range:[0,1],name:"Value"}},base:Or,gamutSpace:"self",M:xc,fromBase(e){return z9(e,xc.toSRGBLinear,Ja)},toBase(e){return D9(e,xc.toSRGBLinear,Ja)},formats:{color:{id:"--okhsv",coords:["<number> | <angle>","<percentage> | <number>","<percentage> | <number>"]}}});Sc.rgbGamut=new It({id:"okhsv-prism",cssId:"--okhsv-prism",name:"Okhsv Prism",base:Sc,fromBase(e){return Wr.toBase([e[0],e[1]*100,e[2]*100])},toBase(e){const t=Wr.fromBase(e);return t[1]/=100,t[2]/=100,t}});var i1=Xt.D65,B9=216/24389,a1=24389/27,[s1,l1]=Xa({space:Lt,coords:i1}),c1=new be({id:"luv",name:"Luv",coords:{l:{refRange:[0,100],name:"Lightness"},u:{refRange:[-215,215]},v:{refRange:[-215,215]}},white:i1,base:Lt,fromBase(e){let t=[At(e[0]),At(e[1]),At(e[2])],n=t[1],[o,a]=Xa({space:Lt,coords:t});if(!Number.isFinite(o)||!Number.isFinite(a))return[0,0,0];let s=n<=B9?a1*n:116*Math.cbrt(n)-16;return[s,13*s*(o-s1),13*s*(a-l1)]},toBase(e){let[t,n,o]=e;if(t===0||Ne(t))return[0,0,0];n=At(n),o=At(o);let a=n/(13*t)+s1,s=o/(13*t)+l1,c=t<=8?t/a1:Math.pow((t+16)/116,3);return[c*(9*a/(4*s)),c,c*((12-3*a-20*s)/(4*s))]},formats:{color:{id:"--luv",coords:["<number> | <percentage>","<number> | <percentage>","<number> | <percentage>"]}}}),Mc=new be({id:"lchuv",name:"LChuv",coords:{l:{refRange:[0,100],name:"Lightness"},c:{refRange:[0,220],name:"Chroma"},h:{refRange:[0,360],type:"angle",name:"Hue"}},base:c1,fromBase:zt.fromBase,toBase:zt.toBase,formats:{color:{id:"--lchuv",coords:["<number> | <percentage>","<number> | <percentage>","<number> | <angle>"]}}}),N9=216/24389,H9=24389/27,gn=uc.fromXYZ,d1=gn[0][0],u1=gn[0][1],Ac=gn[0][2],h1=gn[1][0],f1=gn[1][1],Ic=gn[1][2],p1=gn[2][0],g1=gn[2][1],Oc=gn[2][2];function ti(e,t,n){const o=t/(Math.sin(n)-e*Math.cos(n));return o<0?1/0:o}function rs(e){const t=Math.pow(e+16,3)/1560896,n=t>N9?t:e/H9,o=n*(284517*d1-94839*Ac),a=n*(838422*Ac+769860*u1+731718*d1),s=n*(632260*Ac-126452*u1),c=n*(284517*h1-94839*Ic),l=n*(838422*Ic+769860*f1+731718*h1),u=n*(632260*Ic-126452*f1),h=n*(284517*p1-94839*Oc),f=n*(838422*Oc+769860*g1+731718*p1),p=n*(632260*Oc-126452*g1);return{r0s:o/s,r0i:a*e/s,r1s:o/(s+126452),r1i:(a-769860)*e/(s+126452),g0s:c/u,g0i:l*e/u,g1s:c/(u+126452),g1i:(l-769860)*e/(u+126452),b0s:h/p,b0i:f*e/p,b1s:h/(p+126452),b1i:(f-769860)*e/(p+126452)}}function m1(e,t){const n=t/360*Math.PI*2,o=ti(e.r0s,e.r0i,n),a=ti(e.r1s,e.r1i,n),s=ti(e.g0s,e.g0i,n),c=ti(e.g1s,e.g1i,n),l=ti(e.b0s,e.b0i,n),u=ti(e.b1s,e.b1i,n);return Math.min(o,a,s,c,l,u)}var F9=new be({id:"hsluv",name:"HSLuv",coords:{h:{refRange:[0,360],type:"angle",name:"Hue"},s:{range:[0,100],name:"Saturation"},l:{range:[0,100],name:"Lightness"}},base:Mc,gamutSpace:mr,rgbGamut:mr,fromBase(e){let[t,n,o]=[At(e[0]),At(e[1]),At(e[2])],a;return t>99.9999999?(a=0,t=100):t<1e-8?(a=0,t=0):a=n/m1(rs(t),o)*100,[o,a,t]},toBase(e){let[t,n,o]=[At(e[0]),At(e[1]),At(e[2])],a;return o>99.9999999?(o=100,a=0):o<1e-8?(o=0,a=0):a=m1(rs(o),t)/100*n,[o,a,t]},formats:{color:{id:"--hsluv",coords:["<number> | <angle>","<percentage> | <number>","<percentage> | <number>"]}}}),mn=uc.fromXYZ;mn[0][0],mn[0][1],mn[0][2],mn[1][0],mn[1][1],mn[1][2],mn[2][0],mn[2][1],mn[2][2];function ri(e,t){return Math.abs(t)/Math.sqrt(Math.pow(e,2)+1)}function v1(e){let t=ri(e.r0s,e.r0i),n=ri(e.r1s,e.r1i),o=ri(e.g0s,e.g0i),a=ri(e.g1s,e.g1i),s=ri(e.b0s,e.b0i),c=ri(e.b1s,e.b1i);return Math.min(t,n,o,a,s,c)}var Cc=new be({id:"hpluv",name:"HPLuv",coords:{h:{refRange:[0,360],type:"angle",name:"Hue"},s:{range:[0,100],name:"Saturation"},l:{range:[0,100],name:"Lightness"}},base:Mc,gamutSpace:"self",fromBase(e){let[t,n,o]=[At(e[0]),At(e[1]),At(e[2])],a;return t>99.9999999?(a=0,t=100):t<1e-8?(a=0,t=0):a=n/v1(rs(t))*100,[o,a,t]},toBase(e){let[t,n,o]=[At(e[0]),At(e[1]),At(e[2])],a;return o>99.9999999?(o=100,a=0):o<1e-8?(o=0,a=0):a=v1(rs(o))/100*n,[o,a,t]},formats:{color:{id:"--hpluv",coords:["<number> | <angle>","<percentage> | <number>","<percentage> | <number>"]}}});Cc.rgbGamut=new It({id:"hpluv-prism",cssId:"--hpluv-prism",name:"HPLuv Prism",base:Cc,fromBase(e){return Wr.toBase(e)},toBase(e){return Wr.fromBase(e)}});var ns=.021,os=Math.sqrt(ns/3),G9=os*os*os,b1=.978,w1=.058,_1=264.5*Math.PI/180,Tc=.7,U9=.37,qi={M1:[[.8154832155941288,.36033406153856506,-.12434135574228214],[.03301008352745078,.9292865057066169,.03612192716575443],[.04818827356456861,.2642841575338424,.6334971784195534]],M1_INV:[[1.2325947975032656,-.5557590239287523,.2736201534771583],[-.040801327874216024,1.112228863738653,-.07142753586443781],[-.07673825928337766,-.42172784577108585,1.5875238558143416]],M2:[[.21193779684470104,.7992121834263127,-.00410075161564345],[2.4672018828033475,-2.9877348024830788,.520532919679731],[-.11390787868068575,1.3932982808117473,-1.279390402131062]],M2_INV:[[.9930001151336143,.32599327253052285,.1294508563171392],[.9930001151336139,-.08708353111074627,-.03861361743004929],[.9930001151336136,-.12386097008215022,-.8351991365871061]]},Bn=[0,.05,.1,.15,.2,.25,.3,.35,.4,.45,.5,.55,.6,.65,.7,.75,.8,.85,.9,.95,1],vn=[0,.009494013522189627,.02564569838030986,.055259661658689105,.10574901531227408,.16055853320726027,.21405964892993756,.26786230508811226,.3220435246104499,.3739052098520243,.43020997780918835,.4835465162128873,.5399824670411353,.5956710081330342,.6542161666450478,.7115380216519989,.7702762412711669,.8293313467712837,.889406386197059,.9462829573474728,1],Lc=Bn.length;function Pc(e){let t=e/(2*G9),n=2*os*Math.sinh(Math.asinh(t)/3),o=n*n*n+ns*n-e,a=3*n*n+ns,s=6*n,c=2*a*a-o*s;return Math.abs(c)>1e-30&&(n-=2*o*a/c),n}function Rc(e){return e*e*e+ns*e}function y1(e){let t=Math.max(0,Math.min(1,(e-U9)/.63));return Math.sin(Math.PI*t)**2}function W9(e,t,n){let o=Math.sqrt(t*t+n*n);if(o<1e-12)return[t,n];let a=y1(e);if(a<1e-12)return[t,n];let s=Math.atan2(n,t),c=s-_1;c=c-Math.round(c/(2*Math.PI))*2*Math.PI;let l=Math.exp(-.5*(c/Tc)**2),u=s+w1*a*l;return[o*Math.cos(u),o*Math.sin(u)]}function V9(e,t,n){let o=Math.sqrt(t*t+n*n);if(o<1e-12)return[t,n];let a=y1(e);if(a<1e-12)return[t,n];let s=Math.atan2(n,t),c=Tc*Tc,l=w1*a,u=s;for(let h=0;h<8;h++){let f=u-_1;f=f-Math.round(f/(2*Math.PI))*2*Math.PI;let p=Math.exp(-.5*f*f/c),_=u+l*p-s,m=1+l*p*(-f/c),w=l*p*(-1/c+f*f/(c*c)),b=2*m*m-_*w;Math.abs(b)>1e-30&&(u-=2*_*m/b)}return[o*Math.cos(u),o*Math.sin(u)]}function Z9(e){if(e<=0||e>=1)return e;let t=0,n=Lc-1;for(;n-t>1;){let a=t+n>>1;Bn[a]<=e?t=a:n=a}let o=(e-Bn[t])/(Bn[n]-Bn[t]);return vn[t]+o*(vn[n]-vn[t])}function q9(e){if(e<=vn[0]||e>=vn[Lc-1])return e;let t=0,n=Lc-1;for(;n-t>1;){let a=t+n>>1;vn[a]<=e?t=a:n=a}let o=(e-vn[t])/(vn[n]-vn[t]);return Bn[t]+o*(Bn[n]-Bn[t])}var k1=new be({id:"helmgen",name:"HelmGen",cssId:"--helmgen",coords:{l:{refRange:[0,1],name:"Lightness"},a:{refRange:[-.6,.6]},b:{refRange:[-.6,.6]}},white:"D65",base:Lt,M:qi,fromBase(e){let t=Ye(e,qi.M1),n=Pc(Math.max(t[0],0)),o=Pc(Math.max(t[1],0)),a=Pc(Math.max(t[2],0));{let u=(n+o+a)/3,h=(Math.max(n,o,a)-Math.min(n,o,a))/Math.max(Math.abs(u),1e-30),f=Math.exp(-((h/1e-5)**2));n+=f*(u-n),o+=f*(u-o),a+=f*(u-a)}let[s,c,l]=Ye([n,o,a],qi.M2);{let u=Math.sqrt(c*c+l*l);if(u>1e-12){let h=Math.pow(u,b1)/u;c*=h,l*=h}}return s=Z9(s),[c,l]=W9(s,c,l),[s,c,l]},toBase(e){let[t,n,o]=e;[n,o]=V9(t,n,o),t=q9(t);{let f=Math.sqrt(n*n+o*o);if(f>1e-12){let p=Math.pow(f,1/b1)/f;n*=p,o*=p}}let[a,s,c]=Ye([t,n,o],qi.M2_INV);{let f=(a+s+c)/3,p=(Math.max(a,s,c)-Math.min(a,s,c))/Math.max(Math.abs(f),1e-30),_=Math.exp(-((p/1e-5)**2));a+=_*(f-a),s+=_*(f-s),c+=_*(f-c)}let l=Rc(a),u=Rc(s),h=Rc(c);return Ye([l,u,h],qi.M1_INV)}}),j9=new be({id:"helmgenlch",name:"HelmGenLCh",cssId:"--helmgenlch",coords:{l:{refRange:[0,1],name:"Lightness"},c:{refRange:[0,.65],name:"Chroma"},h:{refRange:[0,360],type:"angle",name:"Hue"}},white:"D65",base:k1,fromBase:zt.fromBase,toBase:zt.toBase}),ji=new It({id:"rec2100-linear",name:"Linear REC.2100",white:"D65",M:Nh}),E1=203,x1=2610/2**14,K9=2**14/2610,Y9=2523/32,S1=32/2523,M1=3424/4096,A1=2413/128,I1=2392/128,X9=new It({id:"rec2100pq",cssId:"rec2100-pq",name:"REC.2100-PQ",base:ji,linearGamut:ji,toBase(e){return e.map(function(t){return(Math.max(t**S1-M1,0)/(A1-I1*t**S1))**K9*1e4/E1})},fromBase(e){return e.map(function(t){let n=Math.max(t*E1/1e4,0);return((M1+A1*n**x1)/(1+I1*n**x1))**Y9})}}),O1=.17883277,C1=.28466892,T1=.55991073,$c=3.7743,J9=new It({id:"rec2100hlg",cssId:"rec2100-hlg",name:"REC.2100-HLG",referred:"scene",base:ji,linearGamut:ji,toBase(e){return e.map(function(t){return t<=.5?t**2/3*$c:(Math.exp((t-T1)/O1)+C1)/12*$c})},fromBase(e){return e.map(function(t){return t/=$c,t<=1/12?lt(3*t,.5):O1*Math.log(12*t-C1)+T1})}}),L1={};$n.add("chromatic-adaptation-start",e=>{e.options.method&&(e.M=P1(e.W1,e.W2,e.options.method))}),$n.add("chromatic-adaptation-end",e=>{e.M||(e.M=P1(e.W1,e.W2,e.options.method))});function is({id:e,toCone_M:t,fromCone_M:n}){L1[e]=arguments[0]}function P1(e,t,n="Bradford"){let o=L1[n],[a,s,c]=Ri(o.toCone_M,e),[l,u,h]=Ri(o.toCone_M,t),f=[[l/a,0,0],[0,u/s,0],[0,0,h/c]],p=Ri(f,o.toCone_M);return Ri(o.fromCone_M,p)}is({id:"von Kries",toCone_M:[[.40024,.7076,-.08081],[-.2263,1.16532,.0457],[0,0,.91822]],fromCone_M:[[1.8599363874558397,-1.1293816185800916,.21989740959619328],[.3611914362417676,.6388124632850422,-6370596838649899e-21],[0,0,1.0890636230968613]]}),is({id:"Bradford",toCone_M:[[.8951,.2664,-.1614],[-.7502,1.7135,.0367],[.0389,-.0685,1.0296]],fromCone_M:[[.9869929054667121,-.14705425642099013,.15996265166373122],[.4323052697233945,.5183602715367774,.049291228212855594],[-.00852866457517732,.04004282165408486,.96848669578755]]}),is({id:"CAT02",toCone_M:[[.7328,.4296,-.1624],[-.7036,1.6975,.0061],[.003,.0136,.9834]],fromCone_M:[[1.0961238208355142,-.27886900021828726,.18274517938277307],[.4543690419753592,.4735331543074117,.07209780371722911],[-.009627608738429355,-.00569803121611342,1.0153256399545427]]}),is({id:"CAT16",toCone_M:[[.401288,.650173,-.051461],[-.250268,1.204414,.045854],[-.002079,.048952,.953127]],fromCone_M:[[1.862067855087233,-1.0112546305316845,.14918677544445172],[.3875265432361372,.6214474419314753,-.008973985167612521],[-.01584149884933386,-.03412293802851557,1.0499644368778496]]}),Object.assign(Xt,{A:[1.0985,1,.35585],C:[.98074,1,1.18232],D55:[.95682,1,.92149],D75:[.94972,1,1.22638],E:[1,1,1],F2:[.99186,1,.67393],F7:[.95041,1,1.08747],F11:[1.00962,1,.6435]}),Xt.ACES=[.32168/.33767,1,.34065/.33767];var Q9={toXYZ:[[.6624541811085053,.13400420645643313,.1561876870049078],[.27222871678091454,.6740817658111484,.05368951740793705],[-.005574649490394108,.004060733528982826,1.0103391003129971]],fromXYZ:[[1.6410233796943257,-.32480329418479,-.23642469523761225],[-.6636628587229829,1.6153315916573379,.016756347685530137],[.011721894328375376,-.008284441996237409,.9883948585390215]]},Dc=new It({id:"acescg",cssId:"--acescg",name:"ACEScg",coords:{r:{range:[0,65504],name:"Red"},g:{range:[0,65504],name:"Green"},b:{range:[0,65504],name:"Blue"}},referred:"scene",white:Xt.ACES,M:Q9}),as=2**-16,zc=-.35828683,ss=(Math.log2(65504)+9.72)/17.52,e7=new It({id:"acescc",cssId:"--acescc",name:"ACEScc",coords:{r:{range:[zc,ss],name:"Red"},g:{range:[zc,ss],name:"Green"},b:{range:[zc,ss],name:"Blue"}},referred:"scene",base:Dc,linearGamut:Dc,toBase(e){const t=-.3013698630136986;return e.map(function(n){return n<=t?(2**(n*17.52-9.72)-as)*2:n<ss?2**(n*17.52-9.72):65504})},fromBase(e){return e.map(function(t){return t<=0?(Math.log2(as)+9.72)/17.52:t<as?(Math.log2(as+t*.5)+9.72)/17.52:(Math.log2(t)+9.72)/17.52})}}),R1=cn({A98RGB:()=>b9,A98RGB_Linear:()=>bc,ACEScc:()=>e7,ACEScg:()=>Dc,CAM16_JMh:()=>Db,HCT:()=>Fi,HPLuv:()=>Cc,HSL:()=>Wr,HSL_P3:()=>p9,HSL_REC2020:()=>g9,HSLuv:()=>F9,HSV:()=>e1,HWB:()=>m9,HelmGen:()=>k1,HelmGenLCh:()=>j9,Helmlab:()=>cc,ICTCP:()=>ec,JzCzHz:()=>Ql,Jzazbz:()=>K0,LCH:()=>zt,LCH_P3:()=>A9,LCH_REC_2020:()=>O9,LCH_sRGB:()=>I9,LCHuv:()=>Mc,Lab:()=>pr,Lab_D65:()=>pc,Luv:()=>c1,OKLCH:()=>Dn,OKLCH_P3:()=>x9,OKLCH_REC_2020:()=>M9,OKLCH_sRGB:()=>S9,OKLab:()=>Or,OKLrCH:()=>$9,OKLrab:()=>o1,Okhsl:()=>ts,Okhsv:()=>Sc,P3:()=>Xo,P3_Linear:()=>dc,ProPhoto:()=>k9,ProPhoto_Linear:()=>wc,REC_2020:()=>Yo,REC_2020_Linear:()=>Gi,REC_2020_Scene_Referred:()=>E9,REC_2100_HLG:()=>J9,REC_2100_Linear:()=>ji,REC_2100_PQ:()=>X9,XYZ_ABS_D65:()=>Xl,XYZ_D50:()=>ql,XYZ_D65:()=>Lt,sRGB:()=>mr,sRGB_Linear:()=>hc}),vr=class dr{constructor(...t){let n;if(t.length===1){let c={};typeof t[0]=="object"&&Object.getPrototypeOf(t[0]).constructor===Object&&(t[0]={...t[0]}),n=Le(t[0],{parseMeta:c}),c.format&&(this.parseMeta=c)}let o,a,s;n?(o=n.space||n.spaceId,a=n.coords,s=n.alpha):[o,a,s]=t,Object.defineProperty(this,"space",{value:be.get(o),writable:!1,enumerable:!0,configurable:!0}),this.coords=a?a.slice():[0,0,0],this.alpha=Ne(s)?s:s===void 0?1:Ur(0,s,1);for(let c in this.space.coords)Object.defineProperty(this,c,{get:()=>this.get(c),set:l=>this.set(c,l)})}get spaceId(){return this.space.id}clone(){return new dr(this.space,this.coords,this.alpha)}toJSON(){return{spaceId:this.spaceId,coords:this.coords,alpha:this.alpha}}display(...t){let n=H6(this,...t);return n.color=new dr(n.color),n}static get(t,...n){return bo(t,this)?t:new dr(t,...n)}static try(t,n){if(bo(t,this))return t;let o=Bh(t,n);return o?new dr(o):null}static defineFunction(t,n,o=n){let{instance:a=!0,returns:s}=o,c=function(...l){let u=n(...l);if(s==="color")u=dr.get(u);else if(s==="function<color>"){let h=u;u=function(...f){let p=h(...f);return dr.get(p)},Object.assign(u,h)}else s==="array<color>"&&(u=u.map(h=>dr.get(h)));return u};t in dr||(dr[t]=c),a&&(dr.prototype[t]=function(...l){return c(this,...l)})}static defineFunctions(t){for(let n in t)dr.defineFunction(n,t[n],t[n])}static extend(t){if(t.register)t.register(dr);else for(let n in t)dr.defineFunction(n,t[n])}};vr.defineFunctions({get:gr,getAll:zi,set:fn,setAll:Yl,to:We,equals:G6,inGamut:Uo,toGamut:pn,distance:B0,deltas:F6,toString:Ko}),Object.assign(vr,{util:ib,hooks:$n,WHITES:Xt,Space:be,spaces:be.registry,parse:C0,defaults:fr});for(let e of Object.keys(R1))be.register(R1[e]);for(let e in be.registry)Bc(e,be.registry[e]);$n.add("colorspace-init-end",e=>{Bc(e.id,e),e.aliases?.forEach(t=>{Bc(t,e)})});function Bc(e,t){let n=e.replace(/-/g,"_");Object.defineProperty(vr.prototype,n,{get(){let o=this.getAll(e);if(typeof Proxy>"u")return o;let a=new Proxy(o,{has:(s,c)=>{try{return be.resolveCoord([t,c]),!0}catch{}return Reflect.has(s,c)},get:(s,c,l)=>{if(c&&typeof c!="symbol"&&!(c in s)&&c in a){let{index:u}=be.resolveCoord([t,c]);if(u>=0)return s[u]}return Reflect.get(s,c,l)},set:(s,c,l,u)=>{if(c&&typeof c!="symbol"&&!(c in s)||Number(c)>=0){let{index:h}=be.resolveCoord([t,c]);if(h>=0)return s[h]=l,this.setAll(e,s),!0}return Reflect.set(s,c,l,u)}});return a},set(o){this.setAll(e,o)},configurable:!0,enumerable:!0})}vr.extend(qo),vr.extend({deltaE:Ui}),Object.assign(vr,{deltaEMethods:qo}),vr.extend(u9),vr.extend({contrast:l9}),vr.extend(c9),vr.extend(U6),vr.extend(h9),vr.extend(Ya);var Cr=vr,Nc={navy:"#001f3f",darkblue:"#1e4f7a",blue:"#1A2F4B",darkgreen:"#062925",green:"#1A3636",grass:"#1B3C53",teal:"#044A42",darkpurple:"#1B0044",purple:"#363062",grape:"#31326F",maroon:"#44000D"},Nn={dark:{50:"#C1C2C5",100:"#A6A7AB",200:"#909296",300:"#5c5f66",400:"#373A40",500:"#2C2E33",600:"#25262b",700:"#1A1B1E",800:"#141517",900:"#101113",950:"#000000"},slate:{50:"oklch(98.4% 0.003 247.858)",100:"oklch(96.8% 0.007 247.896)",200:"oklch(92.9% 0.013 255.508)",300:"oklch(86.9% 0.022 252.894)",400:"oklch(70.4% 0.04 256.788)",500:"oklch(55.4% 0.046 257.417)",600:"oklch(44.6% 0.043 257.281)",700:"oklch(37.2% 0.044 257.287)",800:"oklch(27.9% 0.041 260.031)",900:"oklch(20.8% 0.042 265.755)",950:"oklch(12.9% 0.042 264.695)"},gray:{50:"oklch(98.5% 0.002 247.839)",100:"oklch(96.7% 0.003 264.542)",200:"oklch(92.8% 0.006 264.531)",300:"oklch(87.2% 0.01 258.338)",400:"oklch(70.7% 0.022 261.325)",500:"oklch(55.1% 0.027 264.364)",600:"oklch(44.6% 0.03 256.802)",700:"oklch(37.3% 0.034 259.733)",800:"oklch(27.8% 0.033 256.848)",900:"oklch(21% 0.034 264.665)",950:"oklch(13% 0.028 261.692)"},zinc:{50:"oklch(98.5% 0 0)",100:"oklch(96.7% 0.001 286.375)",200:"oklch(92% 0.004 286.32)",300:"oklch(87.1% 0.006 286.286)",400:"oklch(70.5% 0.015 286.067)",500:"oklch(55.2% 0.016 285.938)",600:"oklch(44.2% 0.017 285.786)",700:"oklch(37% 0.013 285.805)",800:"oklch(27.4% 0.006 286.033)",900:"oklch(21% 0.006 285.885)",950:"oklch(14.1% 0.005 285.823)"},neutral:{50:"oklch(98.5% 0 0)",100:"oklch(97% 0 0)",200:"oklch(92.2% 0 0)",300:"oklch(87% 0 0)",400:"oklch(70.8% 0 0)",500:"oklch(55.6% 0 0)",600:"oklch(43.9% 0 0)",700:"oklch(37.1% 0 0)",800:"oklch(26.9% 0 0)",900:"oklch(20.5% 0 0)",950:"oklch(14.5% 0 0)"},stone:{50:"oklch(98.5% 0.001 106.423)",100:"oklch(97% 0.001 106.424)",200:"oklch(92.3% 0.003 48.717)",300:"oklch(86.9% 0.005 56.366)",400:"oklch(70.9% 0.01 56.259)",500:"oklch(55.3% 0.013 58.071)",600:"oklch(44.4% 0.011 73.639)",700:"oklch(37.4% 0.01 67.558)",800:"oklch(26.8% 0.007 34.298)",900:"oklch(21.6% 0.006 56.043)",950:"oklch(14.7% 0.004 49.25)"},red:{50:"oklch(97.1% 0.013 17.38)",100:"oklch(93.6% 0.032 17.717)",200:"oklch(88.5% 0.062 18.334)",300:"oklch(80.8% 0.114 19.571)",400:"oklch(70.4% 0.191 22.216)",500:"oklch(63.7% 0.237 25.331)",600:"oklch(57.7% 0.245 27.325)",700:"oklch(50.5% 0.213 27.518)",800:"oklch(44.4% 0.177 26.899)",900:"oklch(39.6% 0.141 25.723)",950:"oklch(25.8% 0.092 26.042)"},orange:{50:"oklch(98% 0.016 73.684)",100:"oklch(95.4% 0.038 75.164)",200:"oklch(90.1% 0.076 70.697)",300:"oklch(83.7% 0.128 66.29)",400:"oklch(75% 0.183 55.934)",500:"oklch(70.5% 0.213 47.604)",600:"oklch(64.6% 0.222 41.116)",700:"oklch(55.3% 0.195 38.402)",800:"oklch(47% 0.157 37.304)",900:"oklch(40.8% 0.123 38.172)",950:"oklch(26.6% 0.079 36.259)"},amber:{50:"oklch(98.7% 0.022 95.277)",100:"oklch(96.2% 0.059 95.617)",200:"oklch(92.4% 0.12 95.746)",300:"oklch(87.9% 0.169 91.605)",400:"oklch(82.8% 0.189 84.429)",500:"oklch(76.9% 0.188 70.08)",600:"oklch(66.6% 0.179 58.318)",700:"oklch(55.5% 0.163 48.998)",800:"oklch(47.3% 0.137 46.201)",900:"oklch(41.4% 0.112 45.904)",950:"oklch(27.9% 0.077 45.635)"},yellow:{50:"oklch(98.7% 0.026 102.212)",100:"oklch(97.3% 0.071 103.193)",200:"oklch(94.5% 0.129 101.54)",300:"oklch(90.5% 0.182 98.111)",400:"oklch(85.2% 0.199 91.936)",500:"oklch(79.5% 0.184 86.047)",600:"oklch(68.1% 0.162 75.834)",700:"oklch(55.4% 0.135 66.442)",800:"oklch(47.6% 0.114 61.907)",900:"oklch(42.1% 0.095 57.708)",950:"oklch(28.6% 0.066 53.813)"},lime:{50:"oklch(98.6% 0.031 120.757)",100:"oklch(96.7% 0.067 122.328)",200:"oklch(93.8% 0.127 124.321)",300:"oklch(89.7% 0.196 126.665)",400:"oklch(84.1% 0.238 128.85)",500:"oklch(76.8% 0.233 130.85)",600:"oklch(64.8% 0.2 131.684)",700:"oklch(53.2% 0.157 131.589)",800:"oklch(45.3% 0.124 130.933)",900:"oklch(40.5% 0.101 131.063)",950:"oklch(27.4% 0.072 132.109)"},green:{50:"oklch(98.2% 0.018 155.826)",100:"oklch(96.2% 0.044 156.743)",200:"oklch(92.5% 0.084 155.995)",300:"oklch(87.1% 0.15 154.449)",400:"oklch(79.2% 0.209 151.711)",500:"oklch(72.3% 0.219 149.579)",600:"oklch(62.7% 0.194 149.214)",700:"oklch(52.7% 0.154 150.069)",800:"oklch(44.8% 0.119 151.328)",900:"oklch(39.3% 0.095 152.535)",950:"oklch(26.6% 0.065 152.934)"},emerald:{50:"oklch(97.9% 0.021 166.113)",100:"oklch(95% 0.052 163.051)",200:"oklch(90.5% 0.093 164.15)",300:"oklch(84.5% 0.143 164.978)",400:"oklch(76.5% 0.177 163.223)",500:"oklch(69.6% 0.17 162.48)",600:"oklch(59.6% 0.145 163.225)",700:"oklch(50.8% 0.118 165.612)",800:"oklch(43.2% 0.095 166.913)",900:"oklch(37.8% 0.077 168.94)",950:"oklch(26.2% 0.051 172.552)"},teal:{50:"oklch(98.4% 0.014 180.72)",100:"oklch(95.3% 0.051 180.801)",200:"oklch(91% 0.096 180.426)",300:"oklch(85.5% 0.138 181.071)",400:"oklch(77.7% 0.152 181.912)",500:"oklch(70.4% 0.14 182.503)",600:"oklch(60% 0.118 184.704)",700:"oklch(51.1% 0.096 186.391)",800:"oklch(43.7% 0.078 188.216)",900:"oklch(38.6% 0.063 188.416)",950:"oklch(27.7% 0.046 192.524)"},cyan:{50:"oklch(98.4% 0.019 200.873)",100:"oklch(95.6% 0.045 203.388)",200:"oklch(91.7% 0.08 205.041)",300:"oklch(86.5% 0.127 207.078)",400:"oklch(78.9% 0.154 211.53)",500:"oklch(71.5% 0.143 215.221)",600:"oklch(60.9% 0.126 221.723)",700:"oklch(52% 0.105 223.128)",800:"oklch(45% 0.085 224.283)",900:"oklch(39.8% 0.07 227.392)",950:"oklch(30.2% 0.056 229.695)"},sky:{50:"oklch(97.7% 0.013 236.62)",100:"oklch(95.1% 0.026 236.824)",200:"oklch(90.1% 0.058 230.902)",300:"oklch(82.8% 0.111 230.318)",400:"oklch(74.6% 0.16 232.661)",500:"oklch(68.5% 0.169 237.323)",600:"oklch(58.8% 0.158 241.966)",700:"oklch(50% 0.134 242.749)",800:"oklch(44.3% 0.11 240.79)",900:"oklch(39.1% 0.09 240.876)",950:"oklch(29.3% 0.066 243.157)"},blue:{50:"oklch(97% 0.014 254.604)",100:"oklch(93.2% 0.032 255.585)",200:"oklch(88.2% 0.059 254.128)",300:"oklch(80.9% 0.105 251.813)",400:"oklch(70.7% 0.165 254.624)",500:"oklch(62.3% 0.214 259.815)",600:"oklch(54.6% 0.245 262.881)",700:"oklch(48.8% 0.243 264.376)",800:"oklch(42.4% 0.199 265.638)",900:"oklch(37.9% 0.146 265.522)",950:"oklch(28.2% 0.091 267.935)"},indigo:{50:"oklch(96.2% 0.018 272.314)",100:"oklch(93% 0.034 272.788)",200:"oklch(87% 0.065 274.039)",300:"oklch(78.5% 0.115 274.713)",400:"oklch(67.3% 0.182 276.935)",500:"oklch(58.5% 0.233 277.117)",600:"oklch(51.1% 0.262 276.966)",700:"oklch(45.7% 0.24 277.023)",800:"oklch(39.8% 0.195 277.366)",900:"oklch(35.9% 0.144 278.697)",950:"oklch(25.7% 0.09 281.288)"},violet:{50:"oklch(96.9% 0.016 293.756)",100:"oklch(94.3% 0.029 294.588)",200:"oklch(89.4% 0.057 293.283)",300:"oklch(81.1% 0.111 293.571)",400:"oklch(70.2% 0.183 293.541)",500:"oklch(60.6% 0.25 292.717)",600:"oklch(54.1% 0.281 293.009)",700:"oklch(49.1% 0.27 292.581)",800:"oklch(43.2% 0.232 292.759)",900:"oklch(38% 0.189 293.745)",950:"oklch(28.3% 0.141 291.089)"},purple:{50:"oklch(97.7% 0.014 308.299)",100:"oklch(94.6% 0.033 307.174)",200:"oklch(90.2% 0.063 306.703)",300:"oklch(82.7% 0.119 306.383)",400:"oklch(71.4% 0.203 305.504)",500:"oklch(62.7% 0.265 303.9)",600:"oklch(55.8% 0.288 302.321)",700:"oklch(49.6% 0.265 301.924)",800:"oklch(43.8% 0.218 303.724)",900:"oklch(38.1% 0.176 304.987)",950:"oklch(29.1% 0.149 302.717)"},fuchsia:{50:"oklch(97.7% 0.017 320.058)",100:"oklch(95.2% 0.037 318.852)",200:"oklch(90.3% 0.076 319.62)",300:"oklch(83.3% 0.145 321.434)",400:"oklch(74% 0.238 322.16)",500:"oklch(66.7% 0.295 322.15)",600:"oklch(59.1% 0.293 322.896)",700:"oklch(51.8% 0.253 323.949)",800:"oklch(45.2% 0.211 324.591)",900:"oklch(40.1% 0.17 325.612)",950:"oklch(29.3% 0.136 325.661)"},pink:{50:"oklch(97.1% 0.014 343.198)",100:"oklch(94.8% 0.028 342.258)",200:"oklch(89.9% 0.061 343.231)",300:"oklch(82.3% 0.12 346.018)",400:"oklch(71.8% 0.202 349.761)",500:"oklch(65.6% 0.241 354.308)",600:"oklch(59.2% 0.249 0.584)",700:"oklch(52.5% 0.223 3.958)",800:"oklch(45.9% 0.187 3.815)",900:"oklch(40.8% 0.153 2.432)",950:"oklch(28.4% 0.109 3.907)"},rose:{50:"oklch(96.9% 0.015 12.422)",100:"oklch(94.1% 0.03 12.58)",200:"oklch(89.2% 0.058 10.001)",300:"oklch(81% 0.117 11.638)",400:"oklch(71.2% 0.194 13.428)",500:"oklch(64.5% 0.246 16.439)",600:"oklch(58.6% 0.253 17.585)",700:"oklch(51.4% 0.222 16.935)",800:"oklch(45.5% 0.188 13.697)",900:"oklch(41% 0.159 10.272)",950:"oklch(27.1% 0.105 12.094)"}},ls=new Map;function t7(e){const t=ls.get(e);if(t!==void 0)return t;let n;try{Cr.get(e),n=Cr.contrast(e,"white","Lstar")>Cr.contrast(e,"black","Lstar")}catch{n=!0}return ls.size>=128&&ls.clear(),ls.set(e,n),n}function ni(e){return t7(e)?"#FFFFFF":"#000000"}var r7=Te.default.fromPairs(Te.default.entries(Rl).map(([e,t])=>[e,d0(t)])),{IconAdjustmentsHorizontal:WA,IconApiBook:VA,IconArrowsHorizontal:ZA,IconArrowsLeftRight:qA,IconArrowAutofitDown:jA,IconArrowAutofitHeight:n7,IconArrowAutofitLeft:KA,IconArrowAutofitRight:YA,IconArrowAutofitWidth:o7,IconArrowBigLeft:XA,IconArrowBigRight:JA,IconArrowsMove:QA,IconArrowsMoveVertical:eI,IconArrowsVertical:tI,IconBook:rI,IconBookOff:nI,IconBookArrowLeft:oI,IconBookArrowRight:iI,IconBooksReturn:aI,IconBookUpload:sI,IconBookmark:i7,IconBookmarkOff:a7,IconBookmarks:lI,IconBoxAlignTop:cI,IconCategory:s7,IconCheck:Hc,IconChevronLeft:$1,IconChevronRight:D1,IconAlertCircle:dI,IconCircleCheck:uI,IconCircleX:hI,IconHelp:fI,IconInfoCircle:pI,IconComic1:gI,IconComic1Flat:mI,IconComic2:vI,IconComic2Flat:bI,IconComic3:wI,IconComic3Flat:_I,IconDeviceDesktop:yI,IconDeviceFloppy:kI,IconDeviceMobile:EI,IconDeviceTablet:xI,IconDotsVertical:SI,IconEReader1:MI,IconEReader1Flat:AI,IconEReader2:II,IconEReader2Flat:OI,IconExternalLink:CI,IconEye:l7,IconEyeOff:c7,IconFileDownload:TI,IconFilePercent:LI,IconFolderOpen:PI,IconHandClick:RI,IconKeyboard:$I,IconLayoutDashboard:DI,IconLayoutBottombar:zI,IconLayoutBottombarInactive:BI,IconLayoutSidebar:NI,IconLayoutSidebarInactive:HI,IconLayoutSidebarRight:FI,IconLayoutSidebarRightInactive:GI,IconListNumbers:UI,IconLoader2:WI,IconLocationCog:VI,IconMenu2:ZI,IconMenuDeep:qI,IconMessage:jI,IconMoon:KI,IconPage:YI,IconPageFlat:XI,IconPalette:JI,IconPencil:QI,IconPencilCog:eO,IconPhoto:d7,IconPhotoOff:u7,IconPin:tO,IconPlayerPause:rO,IconPlayerPlay:nO,IconRefresh:h7,IconSettings:oO,IconSettingsOff:iO,IconSpacingHorizontal:f7,IconSpacingVertical:aO,IconSun:sO,IconTrash:lO,IconWorldCog:cO,IconX:z1,IconZoom:dO,IconZoomCancel:p7,IconZoomIn:g7,IconZoomInArea:uO,IconZoomOut:m7,IconZoomOutArea:hO,IconZoomPan:fO}=r7,Hn=class extends nt{constructor(...t){super(...t),this.color="#000000",this.size=26,this.radius="50%",this.contrastColor="#FFFFFF",this.checked=!1}static{this.styles=Ot`
    :host {
      display: inline-flex;
      align-items: center;
      justify-content: center;
      cursor: pointer;
      position: relative;
      box-sizing: border-box;
      -webkit-tap-highlight-color: transparent;
    }

    .swatch {
      position: relative;
      width: 100%;
      height: 100%;
      border-radius: var(--radius);
      background-color: var(--color);
      display: flex;
      align-items: center;
      justify-content: center;
      transition: transform 0.15s ease;
      box-sizing: border-box;
      border: 1px solid var(--theme-border-color, rgba(0, 0, 0, 0.1));
      color: var(--contrast-color);
    }

    :host(:hover) .swatch {
      transform: scale(1.1);
    }

    ::slotted(*) {
      width: 60%;
      height: 60%;
    }

    .check-icon {
      position: absolute;
      top: 0;
      left: 0;
      right: 0;
      bottom: 0;
      color: var(--contrast-color);
      opacity: 0;
      transition: opacity 0.15s ease;
      width: 100%;
      height: 100%;
      display: flex;
      align-items: center;
      justify-content: center;
      font-weight: bold;
      font-size: 16px;
      line-height: 1;
    }

    .check-icon svg {
      width: 60%;
      height: 60%;
    }

    :host([checked]) .check-icon {
      opacity: 1;
    }
  `}willUpdate(t){t.has("color")&&(this.contrastColor=ni(this.color)),t.has("selected")&&(this.checked=this.color.toLowerCase()===this.selected?.toLowerCase())}handleClick(){this.dispatchEvent(new CustomEvent("input",{detail:{value:this.color},bubbles:!0,composed:!0})),this.dispatchEvent(new CustomEvent("change",{detail:{value:this.color},bubbles:!0,composed:!0}))}render(){const t={width:`${this.size}px`,height:`${this.size}px`},n={"--radius":typeof this.radius=="number"?`${this.radius}px`:this.radius,"--color":this.color,"--contrast-color":this.contrastColor};return Q`
      <div style=${Qr(t)}>
        <div
          class="swatch"
          style=${Qr(n)}
          @click=${this.handleClick}
        >
          <slot></slot>
          <span class="check-icon"> ${Hc} </span>
        </div>
      </div>
    `}};D([K({type:String})],Hn.prototype,"color",void 0),D([K({type:String})],Hn.prototype,"selected",void 0),D([K({type:Number})],Hn.prototype,"size",void 0),D([K({type:String})],Hn.prototype,"radius",void 0),D([K({state:!0})],Hn.prototype,"contrastColor",void 0),D([K({type:Boolean,reflect:!0})],Hn.prototype,"checked",void 0),Hn=D([dt("color-swatch")],Hn);function v7(e){const[t,n,o]=e.to("oklch").coords.map(u=>u??0),a=[.95,.9,.8,.7,.6,.5,.4,.3,.2,.1,.05],s=a.map(u=>new Cr("oklch",[u,n,o]).toString({format:"hex"}));let c=-1,l=1/0;for(let u=0;u<a.length;u++){const h=Math.abs(a[u]-t);h<l&&(l=h,c=u)}return c!==-1&&(s[c]=e.toString({format:"hex"})),s.map(u=>u.toUpperCase())}function b7(e){const t=e.to("hsl"),n=[.97,.9,.8,.7,.6,.5,.4,.3,.2,.1,.05],o=[];for(const a of n){const s=t.clone();s.coords[2]=a*100;const c=s.coords[1]??0;a>.8?s.coords[1]=c*.4:a>.6?s.coords[1]=c*.8:a<.3&&(s.coords[1]=Math.min(100,c*1.1)),o.push(s.toString({format:"hex"}).toUpperCase())}return o}function w7(e){const t=[],n=[95,90,80,70,60,50,40,30,20,10,5],o=e.to("hsl");for(const a of n){const s=o.clone();s.coords[2]=a,t.push(s.toString({format:"hex"}).toUpperCase())}return t}function _7(e){const t=new Array(11).fill(""),n=e.to("hsl"),o={lightest:{lightness:95,rotate:-10,saturate:-30},darkest:{lightness:10,rotate:10,saturate:10}},a=5,s=5,c=(o.lightest.lightness-50)/a,l=(50-o.darkest.lightness)/s,u=o.lightest.rotate/a,h=o.darkest.rotate/s,f=o.lightest.saturate/a,p=o.darkest.saturate/s;for(let _=1;_<=a;_++){const m=a-_,w=n.clone();w.coords[2]=(w.coords[2]??0)+c*(_-.5),w.coords[0]=(w.coords[0]??0)+u*_,w.coords[1]=(w.coords[1]??0)+f*_,t[m]=w.toString({format:"hex"})}t[5]=n.clone().toString({format:"hex"});for(let _=1;_<=s;_++){const m=a+_,w=n.clone();w.coords[2]=(w.coords[2]??0)-l*(_-.5),w.coords[0]=(w.coords[0]??0)+h*_,w.coords[1]=(w.coords[1]??0)+p*_,t[m]=w.toString({format:"hex"})}return t}function y7(e){const[t,n,o]=e.to("hsl").coords.map(s=>s??0),a=new Array(11);a[5]=e.toString({format:"hex"});for(let s=0;s<5;s++){const c=(5-s)/6,l=o+(100-o)*c,u=n-n*c;a[s]=new Cr("hsl",[t,u,l]).toString({format:"hex"})}for(let s=0;s<5;s++){const c=(s+1)/6,l=o-o*c,u=n+(100-n)*c;a[s+6]=new Cr("hsl",[t,u,l]).toString({format:"hex"})}return a}var cs=new Map;function B1(e,t="steps"){const n=`${t}:${e}`,o=cs.get(n);if(o)return o;let a;try{a=Cr.get(e)}catch{a=Cr.get(Nc.navy)}let s;switch(t){case"saturation":s=b7(a);break;case"lightness":s=w7(a);break;case"mantine":s=y7(a);break;case"chakra":s=_7(a);break;default:s=v7(a)}return cs.size>=64&&cs.clear(),cs.set(n,s),s}var Fn=class extends nt{constructor(...t){super(...t),this.baseColor="#228be6",this.mode="steps",this.orientation="horizontal",this.value="",this.gradient=[]}static{this.styles=Ot`
    :host {
      display: flex;
      gap: var(--palette-gap, 4px);
      align-items: center;
      justify-content: center;
    }

    .swatch {
      width: var(--swatch-size, 22px);
      height: var(--swatch-size, 22px);
      border-radius: var(--swatch-radius, 4px);
      border: 1px solid var(--theme-border-color, #ccc);
      transition: transform 0.15s ease;
      cursor: pointer;
      background-clip: content-box;
      position: relative;
      display: flex;
      align-items: center;
      justify-content: center;
      box-sizing: border-box;
    }
    .swatch-inner {
      width: 100%;
      height: 100%;
      border-radius: var(--swatch-radius, 4px);
      background-color: var(--color);
      display: flex;
      align-items: center;
      justify-content: center;
    }
    .checkmark {
      position: absolute;
      top: 0;
      left: 0;
      right: 0;
      bottom: 0;
      opacity: 0;
      transition: opacity 0.15s ease;
      width: 100%;
      height: 100%;
      align-items: center;
      justify-content: center;
      display: flex;
      color: var(--text-color);
      font-weight: bold;
      font-size: 16px;
      line-height: 1;
    }

    .checkmark svg {
      width: 60%;
      height: 60%;
    }
    .swatch[checked] .checkmark {
      opacity: 1;
    }
    .swatch:hover {
      transform: scale(1.1);
    }
  `}willUpdate(t){(t.has("baseColor")||t.has("mode"))&&(this.gradient=B1(this.baseColor,this.mode)??[])}handleSwatchClick(t){this.value=t,this.dispatchEvent(new CustomEvent("input",{detail:{value:this.value},bubbles:!0,composed:!0})),this.dispatchEvent(new CustomEvent("change",{detail:{value:this.value},bubbles:!0,composed:!0}))}render(){return Q`
      ${this.gradient.map(t=>{const n=this.selected&&t.toLowerCase()===this.selected.toLowerCase(),o=ni(t);return Q`
          <div
            class="swatch"
            ?checked=${n}
            title=${t}
            @click=${()=>this.handleSwatchClick(t)}
          >
            <div
              class="swatch-inner"
              style="--color: ${t}; --text-color: ${o}"
            >
              <span class="checkmark">${Hc}</span>
            </div>
          </div>
        `})}
    `}};D([K({type:String})],Fn.prototype,"baseColor",void 0),D([K({type:String})],Fn.prototype,"mode",void 0),D([K({type:String,reflect:!0})],Fn.prototype,"orientation",void 0),D([K({type:String})],Fn.prototype,"selected",void 0),D([K({type:String,reflect:!0})],Fn.prototype,"value",void 0),D([Ct()],Fn.prototype,"gradient",void 0),Fn=D([dt("color-palette")],Fn);var ds=class extends nt{constructor(...t){super(...t),this.value=""}static{this.styles=Ot`
    :host {
      display: flex;
      flex-direction: column;
      gap: 4px;
      width: 100%;
    }
    .SwatchGroup {
      display: grid;
      grid-template-columns: auto 1fr;
      align-items: center;
      column-gap: 8px;
    }
    .ColorName {
      font-size: 12px;
      color: var(--theme-text-color);
      text-transform: capitalize;
      min-width: 64px;
    }
    .Swatches {
      display: grid;
      grid-template-columns: repeat(9, 16px);
      gap: 8px;
      align-items: center;
    }
    .ThemeRadio {
      color: var(--mov-color-on-loud);
      height: 20px;
      width: 20px;
      border-radius: 3px;
      margin: 0;
      position: relative;
      display: inline-flex;
      align-items: center;
      justify-content: center;
      cursor: pointer;
      box-shadow: inset 0 0 0 1px rgba(0, 0, 0, 0.2);
    }
    .ThemeRadio:hover,
    .ThemeRadio:focus-visible {
      outline: 2px solid var(--theme-border-color);
      outline-offset: 1px;
    }
    .ThemeRadio.selected {
      box-shadow:
        0 0 0 2px var(--theme-body-background),
        0 0 0 3px var(--theme-text-color);
    }
    .ThemeRadio svg {
      width: 10px;
      height: 10px;
    }
    .ThemeRadio.selected .icon-tabler-check {
      display: inline;
    }
    .ThemeRadio:not(.selected) .icon-tabler-check {
      display: none;
    }
  `}handleColorClick(t){this.value=t.currentTarget.title,this.dispatchEvent(new CustomEvent("input",{detail:{value:this.value},bubbles:!0,composed:!0})),this.dispatchEvent(new CustomEvent("change",{detail:{value:this.value},bubbles:!0,composed:!0}))}render(){const t=Te.default.keys(Nn).filter(o=>!["dark","gray","zinc","neutral","stone"].includes(o)),n=[200,300,400,500,600,700,800,900,950];return t.map(o=>{const a=n.map(s=>{const c=Nn[o][s],l=ni(c),u=this.selected?.toLowerCase()===c.toLowerCase();return Q`
          <span
            title="${c}"
            class="${Et({ThemeRadio:!0,selected:u})}"
            style="background-color: ${c}; color: ${l}"
            @click=${this.handleColorClick}
          >
            ${Hc}
          </span>
        `});return Q` <div class="SwatchGroup">
        <span class="ColorName">${o}</span>
        <div class="Swatches">${a}</div>
      </div>`})}};D([K({type:String,reflect:!0})],ds.prototype,"value",void 0),D([K({type:String})],ds.prototype,"selected",void 0),ds=D([dt("color-panel")],ds);var Gt=class extends nt{constructor(...t){super(...t),this.value="#228be6",this.defaultValue="#228be6",this.label="",this.hint="",this.name="",this.disabled=!1,this.size="medium",this.swatches=null,this.mode="popup",this.opened=!1,this.popupDirection="left",this.sourceSpace="srgb",this.hsv={h:0,s:0,v:0},this.saturationThumbPosition={x:0,y:0},this.hueThumbPosition=0,this.isDraggingSaturation=!1,this.isDraggingHue=!1}static{this.styles=Ot`
    :host {
      display: inline-block;
      position: relative;
    }

    .picker-container {
      width: 250px;
      box-sizing: border-box;
    }

    .picker-container.popup {
      position: absolute;
      top: calc(100% + 4px);
      left: 0;
      z-index: 10;
      border: 1px solid var(--theme-border-color);
      border-radius: 8px;
      background: var(--theme-background-color);
      padding: 12px;
      box-shadow: 0 4px 12px rgba(0, 0, 0, 0.15);
    }

    .picker-container.popup.right {
      left: auto;
      right: 0;
    }

    .saturation-panel {
      position: relative;
      width: 100%;
      height: 180px;
      border-radius: 8px;
      cursor: crosshair;
      -webkit-tap-highlight-color: transparent;
    }

    .saturation-overlay-1,
    .saturation-overlay-2 {
      position: absolute;
      top: 0;
      left: 0;
      right: 0;
      bottom: 0;
      border-radius: inherit;
    }

    .saturation-overlay-1 {
      background: linear-gradient(to right, #fff, transparent);
    }

    .saturation-overlay-2 {
      background: linear-gradient(to top, #000, transparent);
    }

    .saturation-thumb {
      position: absolute;
      width: 16px;
      height: 16px;
      border: 2px solid #fff;
      border-radius: 50%;
      box-shadow: 0 0 2px rgba(0, 0, 0, 0.5);
      transform: translate(-8px, -8px);
      pointer-events: none;
    }

    .sliders {
      display: flex;
      flex-direction: column;
      gap: 12px;
      margin-top: 12px;
    }

    .hue-slider {
      position: relative;
      width: 100%;
      height: 10px;
      border-radius: 5px;
      background: linear-gradient(to right, #f00, #ff0, #0f0, #0ff, #00f, #f0f, #f00);
      cursor: pointer;
    }

    .hue-thumb {
      position: absolute;
      top: 50%;
      width: 16px;
      height: 16px;
      border: 2px solid #fff;
      border-radius: 50%;
      box-shadow: 0 0 2px rgba(0, 0, 0, 0.5);
      transform: translate(-8px, -50%);
      pointer-events: none;
    }

    .swatches {
      display: grid;
      grid-template-columns: repeat(10, 1fr);
      gap: 8px;
      margin-top: 12px;
    }

    .swatch {
      width: 100%;
      aspect-ratio: 1;
      border-radius: 4px;
      border: 1px solid #dee2e6;
      cursor: pointer;
      padding: 0;
      display: flex;
      align-items: center;
      justify-content: center;
      box-sizing: border-box;
      transition: transform 0.1s;
    }

    .swatch:hover {
      transform: scale(1.1);
    }

    .popup-trigger {
      width: 96px;
      height: 32px;
      border-radius: 4px;
      border: 1px solid var(--theme-background-color);
      padding: 4px;
      box-sizing: border-box;
      cursor: pointer;
      background-color: var(--theme-hightlight-color);
    }

    .preview {
      width: 100%;
      height: 100%;
      border-radius: 2px;
    }
  `}connectedCallback(){super.connectedCallback(),this.updateStateFromValue(this.value),window.addEventListener("mousemove",this.handleDrag.bind(this)),window.addEventListener("mouseup",this.handleDragEnd.bind(this)),window.addEventListener("touchmove",this.handleDrag.bind(this),{passive:!1}),window.addEventListener("touchend",this.handleDragEnd.bind(this))}disconnectedCallback(){super.disconnectedCallback(),window.removeEventListener("mousemove",this.handleDrag.bind(this)),window.removeEventListener("mouseup",this.handleDragEnd.bind(this)),window.removeEventListener("touchmove",this.handleDrag.bind(this)),window.removeEventListener("touchend",this.handleDragEnd.bind(this)),window.removeEventListener("click",this.handleClickOutside.bind(this))}updated(t){t.has("mode")&&(this.mode==="popup"?window.addEventListener("click",this.handleClickOutside.bind(this)):window.removeEventListener("click",this.handleClickOutside.bind(this)))}willUpdate(t){t.has("value")&&this.updateStateFromValue(this.value),t.has("mode")&&this.mode==="inline"&&(this.opened=!1)}handleClickOutside(t){this.opened&&!t.composedPath().includes(this)&&this.hide()}show(){this.disabled||this.opened||(this.opened=!0,this.dispatchEvent(new CustomEvent("wa-show",{bubbles:!0,composed:!0})),setTimeout(()=>{this.dispatchEvent(new CustomEvent("wa-after-show",{bubbles:!0,composed:!0}))},150))}hide(){this.opened&&(this.opened=!1,this.dispatchEvent(new CustomEvent("wa-hide",{bubbles:!0,composed:!0})),setTimeout(()=>{this.dispatchEvent(new CustomEvent("wa-after-hide",{bubbles:!0,composed:!0}))},150))}togglePopup(){if(this.mode==="popup")if(this.opened)this.hide();else{const t=this.getBoundingClientRect(),n=250;let o;const a=this.closest("mov-drawer");if(a?.shadowRoot){const s=a.shadowRoot.querySelector("dialog");s?o=s.getBoundingClientRect():o={left:0,right:window.innerWidth}}else o={left:0,right:window.innerWidth};t.left+n>o.right?t.right-n>o.left?this.popupDirection="right":this.popupDirection="left":this.popupDirection="left",this.show()}}isSameColor(t,n){return!t||!n?!1:Cr.deltaE(t,n,{method:"2000"})<1}renderCheckIcon(t){return Q`
      <svg
        xmlns="http://www.w3.org/2000/svg"
        width="16"
        height="16"
        viewBox="0 0 24 24"
        fill="none"
        stroke-width="3"
        stroke-linecap="round"
        stroke-linejoin="round"
        style=${Qr({stroke:ni(t)})}
      >
        <path d="M5 12l5 5l10 -10" />
      </svg>
    `}renderPickerBody(){const t={backgroundColor:`hsl(${this.hsv.h}, 100%, 50%)`},n={h:this.hsv.h,s:this.hsv.s*100,v:this.hsv.v*100},o={top:`${this.saturationThumbPosition.y}%`,left:`${this.saturationThumbPosition.x}%`,backgroundColor:new Cr("hsv",[n.h,n.s,n.v]).toString({format:"hex"})},a={left:`${this.hueThumbPosition}%`};return Q`
      <div
        class="saturation-panel"
        style=${Qr(t)}
        @mousedown=${this.handleSaturationDragStart.bind(this)}
        @touchstart=${this.handleSaturationDragStart.bind(this)}
      >
        <div class="saturation-overlay-1"></div>
        <div class="saturation-overlay-2"></div>
        <div
          class="saturation-thumb"
          style=${Qr(o)}
        ></div>
      </div>

      <div class="sliders">
        <div
          class="hue-slider"
          @mousedown=${this.handleHueDragStart.bind(this)}
          @touchstart=${this.handleHueDragStart.bind(this)}
        >
          <div
            class="hue-thumb"
            style=${Qr(a)}
          ></div>
        </div>
      </div>

      <div class="swatches">
        ${(this.swatches||Te.default.entries(Nn).filter(([s])=>!["dark","gray","zinc","neutral","stone"].includes(s)).map(([,s])=>s[600])).map(s=>Q`
            <button
              class="swatch"
              title=${s}
              style=${Qr({backgroundColor:s})}
              @click=${()=>this.selectSwatch(s)}
            >
              ${this.isSameColor(this.value,s)?this.renderCheckIcon(s):""}
            </button>
          `)}
      </div>
    `}render(){const t={"picker-container":!0,popup:this.mode==="popup",right:this.popupDirection==="right"},n=this.renderPickerBody();return this.mode==="popup"?Q`
        <div
          class="popup-trigger"
          @click=${this.togglePopup}
        >
          <div
            class="preview"
            style=${Qr({backgroundColor:this.value})}
          ></div>
        </div>
        ${this.opened?Q`<div class=${Et(t)}>${n}</div>`:""}
      `:Q`<div class=${Et(t)}>${n}</div>`}parseColor(t){try{return Cr.get(t)}catch(n){return console.error(`[mov-color-picker] Invalid color value: "${t}"`,n),null}}colorToHsv(t){let[n,o,a]=t.to("srgb").to("hsv").coords.map(s=>s??0);return Number.isNaN(n)&&(n=this.hsv.h||0,o=0),o=Math.max(0,Math.min(100,o))/100,a=Math.max(0,Math.min(100,a))/100,{h:n,s:o,v:a}}updateStateFromValue(t){const n=this.parseColor(t);if(!n)return;this.sourceSpace=n.space.id;const o=this.colorToHsv(n);(o.h!==this.hsv.h||o.s!==this.hsv.s||o.v!==this.hsv.v)&&(this.hsv=o,this.updateThumbPositions())}dispatchInput(){this.dispatchEvent(new CustomEvent("input",{detail:{value:this.value},bubbles:!0,composed:!0}))}dispatchChange(){this.dispatchEvent(new CustomEvent("change",{detail:{value:this.value},bubbles:!0,composed:!0}))}updateValueFromHsv(){const t={h:this.hsv.h,s:this.hsv.s*100,v:this.hsv.v*100},n=new Cr("hsv",[t.h,t.s,t.v]);let o;try{!this.sourceSpace||["srgb","hsl","hsv"].includes(this.sourceSpace)?o=n.to("srgb").toString({format:"hex"}):o=n.to(this.sourceSpace).toString({precision:5})}catch(a){console.error(`[mov-color-picker] Could not convert color to space ${this.sourceSpace}`,a),o=n.to("srgb").toString({format:"hex"})}this.value!==o&&(this.value=o,this.dispatchInput())}updateThumbPositions(){this.saturationThumbPosition={x:this.hsv.s*100,y:(1-this.hsv.v)*100},this.hueThumbPosition=this.hsv.h/360*100}handleSaturationDragStart(t){t.preventDefault(),this.isDraggingSaturation=!0,this.saturationPanel=this.shadowRoot?.querySelector(".saturation-panel"),this.updateSaturation(t)}handleHueDragStart(t){t.preventDefault(),this.isDraggingHue=!0,this.hueSlider=this.shadowRoot?.querySelector(".hue-slider"),this.updateHue(t)}handleDrag(t){this.isDraggingSaturation&&this.updateSaturation(t),this.isDraggingHue&&this.updateHue(t)}handleDragEnd(){(this.isDraggingSaturation||this.isDraggingHue)&&this.dispatchChange(),this.isDraggingSaturation=!1,this.isDraggingHue=!1}getEventPosition(t){return"touches"in t?{clientX:t.touches[0].clientX,clientY:t.touches[0].clientY}:{clientX:t.clientX,clientY:t.clientY}}updateSaturation(t){if(!this.saturationPanel)return;const{clientX:n,clientY:o}=this.getEventPosition(t),a=this.saturationPanel.getBoundingClientRect(),s=Math.max(0,Math.min(n-a.left,a.width)),c=Math.max(0,Math.min(o-a.top,a.height));this.hsv.s=s/a.width,this.hsv.v=1-c/a.height,this.updateValueFromHsv(),this.updateThumbPositions()}updateHue(t){if(!this.hueSlider)return;const{clientX:n}=this.getEventPosition(t),o=this.hueSlider.getBoundingClientRect(),a=Math.max(0,Math.min(n-o.left,o.width));this.hsv.h=a/o.width*360,this.updateValueFromHsv(),this.updateThumbPositions()}selectSwatch(t){this.value=t,this.dispatchInput(),this.dispatchChange()}};D([K({type:String})],Gt.prototype,"value",void 0),D([K({type:String,attribute:"default-value"})],Gt.prototype,"defaultValue",void 0),D([K({type:String})],Gt.prototype,"label",void 0),D([K({type:String})],Gt.prototype,"hint",void 0),D([K({type:String})],Gt.prototype,"name",void 0),D([K({type:Boolean,reflect:!0})],Gt.prototype,"disabled",void 0),D([K({type:String,reflect:!0})],Gt.prototype,"size",void 0),D([K({type:Array})],Gt.prototype,"swatches",void 0),D([K({type:String})],Gt.prototype,"mode",void 0),D([Ct()],Gt.prototype,"opened",void 0),D([Ct()],Gt.prototype,"popupDirection",void 0),D([Ct()],Gt.prototype,"sourceSpace",void 0),D([Ct()],Gt.prototype,"hsv",void 0),D([Ct()],Gt.prototype,"saturationThumbPosition",void 0),D([Ct()],Gt.prototype,"hueThumbPosition",void 0),Gt=D([dt("mov-color-picker")],Gt);var k7=(e,t,n)=>{for(const o of t)if(o[0]===e)return(0,o[1])();return n?.()},bn=class extends nt{constructor(...t){super(...t),this.value="",this.labelPosition="side",this.size="medium",this.columns=0,this._options=[],this.resizeObserver=new ResizeObserver(()=>this.updateThumbPosition())}static{this.styles=Ot`
    :host {
      width: 100%;
      display: block;
    }
    .segmented-control {
      position: relative;
      display: flex;
      gap: 0.25rem;
      border-radius: 0.5rem;
      background-color: var(--theme-border-color);
      padding: 0.25rem;
      flex-wrap: wrap;
    }
    .segmented-control.grid {
      display: grid;
      grid-template-columns: repeat(var(--sc-columns, 2), minmax(0, 1fr));
    }
    .thumb {
      position: absolute;
      top: 0;
      left: 0;
      border-radius: 0.5rem;
      background-color: var(--mov-color-fill-loud);
      transition:
        transform 0.3s cubic-bezier(0.4, 0, 0.2, 1),
        width 0.3s cubic-bezier(0.4, 0, 0.2, 1),
        height 0.3s cubic-bezier(0.4, 0, 0.2, 1);
      z-index: 1;
    }
    .option {
      flex: 1;
      text-align: center;
      z-index: 2; /* Ensure button is above thumb */
      position: relative; /* Needed to correctly position the button */
    }

    .button {
      /* The button now acts as the interactive label */
      width: 100%;
      display: flex;
      cursor: pointer;
      align-items: center;
      justify-content: center;
      border-radius: 0.5rem;
      border: none;
      /* Default colors when not selected */
      color: var(--theme-text-color);
      background-color: transparent;
      transition: color 0.15s ease-in-out;
      flex-direction: row;
      gap: 0.25rem;
      padding: 0.5rem 0.75rem; /* Default padding (medium) */
      font-size: 16px; /* Default font-size (medium) */
      box-sizing: border-box; /* Include padding/border in element's total width/height */
    }

    /* Selected State Styles - Driven by the 'selected' class */
    .button.selected {
      color: var(--mov-color-on-loud);
      font-weight: 600;
    }

    /* Size Variations */
    .button.small {
      padding: 0.35rem 0.5rem;
      font-size: 12px;
      line-height: 1.2;
    }
    .button.large {
      padding: 0.75rem 1rem;
      font-size: 18px;
    }

    /* Label Position Variations */
    .button.bottom {
      flex-direction: column;
    }
    .button.bottom.small {
      padding: 0.25rem;
    }
    .button.bottom.medium {
      padding: 0.5rem;
    }
    .button.bottom.large {
      padding: 0.75rem;
    }
  `}connectedCallback(){super.connectedCallback(),this.resizeObserver.observe(this)}disconnectedCallback(){super.disconnectedCallback(),this.resizeObserver.unobserve(this)}handleClick(t,n){this.value=n,this.dispatchEvent(new CustomEvent("change",{detail:this.value,bubbles:!0,composed:!0}))}handleSlotChange(){this._options=this._slotEl.assignedNodes({flatten:!0}).filter(t=>t.nodeName==="SEGMENTED-CONTROL-OPTION").map(t=>({value:t.getAttribute("value")??"",label:t.getAttribute("label")??"",icon:t.getAttribute("icon")??void 0}))}firstUpdated(){this.handleSlotChange(),this.updateComplete.then(()=>this.updateThumbPosition())}updated(t){super.updated(t),(t.has("value")||t.has("_options")||t.has("labelPosition")||t.has("size"))&&Promise.resolve().then(()=>this.updateThumbPosition())}updateThumbPosition(){if(!this.thumb)return;const t=this.shadowRoot?.querySelector(".button.selected");if(t){const{offsetWidth:n,offsetHeight:o}=t,a=t.getBoundingClientRect(),s=this.shadowRoot?.querySelector(".segmented-control")?.getBoundingClientRect(),c=a.left-(s?.left??0),l=a.top-(s?.top??0);this.thumb.style.transform=`translate(${c}px, ${l}px)`,this.thumb.style.width=`${n}px`,this.thumb.style.height=`${o}px`}else this.thumb.style.width="0px",this.thumb.style.height="0px"}render(){return Q`
      <div
        class="${Et({"segmented-control":!0,grid:this.columns>0})}"
        style="${this.columns>0?`--sc-columns: ${this.columns}`:""}"
      >
        <div class="thumb"></div>
        ${this._options.map(t=>Q`
            <div
              class="option"
              title="${this.labelPosition==="tooltip"?t.label:Se}"
            >
              <button
                class="${Et({button:!0,selected:this.value===t.value,bottom:this.labelPosition==="bottom",small:this.size==="small",medium:this.size==="medium",large:this.size==="large"})}"
                @click=${n=>this.handleClick(n,t.value)}
                role="radio"
                aria-checked="${this.value===t.value}"
              >
                ${t.icon?Q`<mov-icon
                      name="${t.icon}"
                      .size=${k7(this.size,[["small",()=>"16px"],["medium",()=>"24px"],["large",()=>"36px"]],()=>this.size)}
                    ></mov-icon>`:Se}
                ${this.labelPosition!=="tooltip"?Q`<span>${t.label}</span>`:Se}
              </button>
            </div>
          `)}
      </div>
      <div style="display: none;">
        <slot @slotchange=${this.handleSlotChange}></slot>
      </div>
    `}};D([K({type:String,reflect:!0})],bn.prototype,"value",void 0),D([K({type:String})],bn.prototype,"labelPosition",void 0),D([K({type:String})],bn.prototype,"size",void 0),D([K({type:Number})],bn.prototype,"columns",void 0),D([Ct()],bn.prototype,"_options",void 0),D([Yr(".thumb")],bn.prototype,"thumb",void 0),D([Yr("slot")],bn.prototype,"_slotEl",void 0),bn=D([dt("segmented-control")],bn);var Ki=class extends nt{constructor(...t){super(...t),this.value="",this.label=""}createRenderRoot(){return this}};D([K({type:String,reflect:!0})],Ki.prototype,"value",void 0),D([K({type:String,reflect:!0})],Ki.prototype,"label",void 0),D([K({type:String,reflect:!0})],Ki.prototype,"icon",void 0),Ki=D([dt("segmented-control-option")],Ki);var br=class extends nt{constructor(...t){super(...t),this.name="",this.value="on",this.checked=!1,this.defaultChecked=!1,this.disabled=!1,this.required=!1,this.size="medium",this.hint="",this.design="graphical",this.textOn="ON",this.textOff="OFF"}static{this.styles=Ot`
    :host {
      --switch-width: 2.75rem;
      --switch-height: 1.5rem;
      --knob-size: 1.125rem;
      display: inline-block;
    }

    :host([size='small']) {
      --switch-width: 2.5rem;
      --switch-height: 1.25rem;
      --knob-size: 16px;
    }

    :host([size='large']) {
      --switch-width: 4rem;
      --switch-height: 2rem;
      --knob-size: 1.75rem;
    }

    *,
    *::before,
    *::after {
      box-sizing: border-box;
    }

    .label {
      position: relative;
      display: inline-flex;
      align-items: center;
    }

    input {
      position: absolute;
      opacity: 0;
      width: 1px;
      height: 1px;
      margin: 0;
      pointer-events: none;
    }

    .switch {
      display: inline-block;
      position: relative;
      width: var(--switch-width);
      height: var(--switch-height);
      border-radius: var(--switch-height);
      background-color: var(--theme-body-background, #2c2e33);
      border: 1px solid var(--theme-border-color, #495057);
      transition:
        background-color 0.2s ease,
        border-color 0.2s ease;
      cursor: pointer;
    }

    input:checked + .switch {
      background-color: var(--mov-color-fill-loud, #29487d);
      border-color: var(--mov-color-fill-loud, #29487d);
    }

    .switch.textual {
      background-color: var(--mov-color-on-loud);
      border-color: var(--mov-color-on-loud);
    }

    input:checked + .switch.textual {
      background-color: var(--mov-color-fill-loud);
      border-color: var(--mov-color-fill-loud);
    }

    input:disabled + .switch {
      background-color: #eee;
      border-color: #ccc;
      cursor: not-allowed;
    }

    .knob {
      position: absolute;
      top: 50%;
      left: 2px;
      transform: translateY(-50%);
      width: var(--knob-size);
      height: var(--knob-size);
      background-color: #fff;
      border-radius: 50%;
      box-shadow: 0 1px 3px rgba(0, 0, 0, 0.35);
      transition: transform 0.2s cubic-bezier(0.22, 1, 0.36, 1);
      display: flex;
      align-items: center;
      justify-content: center;
      font-size: 12px;
      font-weight: bold;
      color: #333;
    }

    input:checked + .switch .knob {
      transform: translate(calc(var(--switch-width) - var(--knob-size) - 6px), -50%);
    }

    input:focus-visible + .switch {
      outline: 2px solid var(--mov-color-fill-loud, #29487d);
      outline-offset: 2px;
    }

    .icon {
      width: 16px;
      height: 16px;
      fill: none;
    }

    .text {
      font-size: 12px;
      font-weight: bold;
      color: #333;
    }

    .hint {
      font-size: 13px;
      opacity: 0.7;
      margin-top: 0.25rem;
    }
  `}handleChange(t){this.disabled||(this.checked=t.target.checked,this.dispatchEvent(new CustomEvent("change",{detail:{checked:this.checked},bubbles:!0,composed:!0})),this.dispatchEvent(new CustomEvent("input",{detail:{checked:this.checked},bubbles:!0,composed:!0})))}render(){const t=this.design.toLowerCase();let n=Se;return t!=="graphical"&&(n=Q`<span class="text">${this.checked?this.textOn:this.textOff}</span>`),Q`
      <div class="base">
        <label class="label">
          <slot></slot>
          <input
            type="checkbox"
            role="switch"
            aria-checked="${this.checked}"
            .name="${this.name}"
            .value="${this.value}"
            .checked=${this.checked}
            ?disabled=${this.disabled}
            ?required=${this.required}
            @change=${this.handleChange}
          />
          <div
            class="${Et({switch:!0,[t]:!0})}"
          >
            <div class="knob">${n}</div>
          </div>
        </label>
        <div class="hint">
          <slot name="hint">${this.hint}</slot>
        </div>
      </div>
    `}};D([K({type:String})],br.prototype,"name",void 0),D([K({type:String})],br.prototype,"value",void 0),D([K({type:Boolean,reflect:!0})],br.prototype,"checked",void 0),D([K({type:Boolean,reflect:!0,attribute:"default-checked"})],br.prototype,"defaultChecked",void 0),D([K({type:Boolean,reflect:!0})],br.prototype,"disabled",void 0),D([K({type:Boolean,reflect:!0})],br.prototype,"required",void 0),D([K({type:String,reflect:!0})],br.prototype,"size",void 0),D([K({type:String})],br.prototype,"hint",void 0),D([K({type:String,reflect:!0})],br.prototype,"design",void 0),D([K({type:String})],br.prototype,"textOn",void 0),D([K({type:String})],br.prototype,"textOff",void 0),br=D([dt("mov-switch")],br);var E7=":host{--mov-slider-track-height:6px;--mov-slider-thumb-size:18px;--mov-slider-tooltip-offset:24px;-webkit-user-select:none;user-select:none;touch-action:none;width:100%;display:block}:host([vertical]){display:inline-block}.mov-slider__container{align-items:center;min-height:24px;display:flex;position:relative}:host([vertical]) .mov-slider__container{flex-direction:column;min-width:24px;min-height:auto}.mov-slider__track{height:var(--mov-slider-track-height);background:var(--theme-border-color,#ccc);cursor:pointer;border-radius:9999px;flex:1;position:relative}:host([vertical]) .mov-slider__track{width:var(--mov-slider-track-height);height:100%;min-height:8rem}.mov-slider__progress{background:var(--mov-color-fill-loud);pointer-events:none;border-radius:9999px;height:100%;transition:background-color .15s;position:absolute}.mov-slider__progress--min-gap{background:#f59e0b;animation:2s ease-in-out infinite pulse-gap}@keyframes pulse-gap{0%,to{opacity:1}50%{opacity:.7}}:host([vertical]) .mov-slider__progress{width:100%;height:auto}.mov-slider__thumb{width:var(--mov-slider-thumb-size);height:var(--mov-slider-thumb-size);border:3px solid var(--mov-color-fill-loud);cursor:grab;touch-action:none;box-sizing:border-box;background:#fff;border-radius:9999px;transition:transform .15s,border-color .15s,box-shadow .15s;position:absolute;top:50%;transform:translate(-50%,-50%);box-shadow:0 1px 3px #0003}.mov-slider__thumb:active{cursor:grabbing;transform:translate(-50%,-50%)scale(1.1)}:host([vertical]) .mov-slider__thumb{inset-inline-start:50%;top:auto;transform:translate(-50%,50%)}:host([vertical]) .mov-slider__thumb:active{transform:translate(-50%,50%)scale(1.1)}.mov-slider__thumb:hover{border-color:var(--mov-color-fill-loud);box-shadow:0 4px 6px -1px #0000001a}.mov-slider__thumb--focused{outline:3px solid var(--mov-color-fill-loud);outline-offset:2px}.mov-slider__thumb--active{z-index:1;transform:translate(-50%,-50%)scale(1.1)}:host([vertical]) .mov-slider__thumb--active{transform:translate(-50%,50%)scale(1.1)}:host([readonly]) .mov-slider__thumb{cursor:default;border-color:var(--theme-border-color)}:host([readonly]) .mov-slider__thumb:active{transform:translate(-50%,-50%)}.mov-slider__input{opacity:0;pointer-events:none;position:absolute}.mov-slider__tooltip{bottom:var(--mov-slider-tooltip-offset);background:var(--theme-hightlight-color,#333);color:#fff;white-space:nowrap;pointer-events:none;opacity:0;z-index:2;border-radius:4px;padding:2px 8px;font-size:14px;transition:opacity .15s;position:absolute;inset-inline-start:50%;transform:translate(-50%)}.mov-slider__thumb:hover .mov-slider__tooltip,.mov-slider__thumb--focused .mov-slider__tooltip,.mov-slider__thumb--active .mov-slider__tooltip{opacity:1}:host([vertical]) .mov-slider__tooltip{bottom:auto;inset-inline-start:var(--mov-slider-tooltip-offset);top:50%;transform:translateY(-50%)}.mov-slider__ticks{top:50%;pointer-events:none;height:8px;position:absolute;inset-inline:0}:host([vertical]) .mov-slider__ticks{top:0;bottom:0;width:8px;height:auto;inset-inline-start:50%}.mov-slider__tick{background:var(--theme-border-color);width:1px;height:8px;position:absolute;transform:translate(-50%)}:host([vertical]) .mov-slider__tick{width:8px;height:1px;transform:translateY(-50%)}.mov-slider__tick-label{color:var(--theme-text-color);opacity:.7;white-space:nowrap;font-size:12px;position:absolute;top:12px;transform:translate(-50%)}:host([vertical]) .mov-slider__tick-label{top:auto;inset-inline-start:12px;transform:translateY(-50%)}:host([size=small]){--mov-slider-track-height:4px;--mov-slider-thumb-size:14px}:host([size=large]){--mov-slider-track-height:10px;--mov-slider-thumb-size:22px}:host([disabled]){opacity:.6;pointer-events:none}:host([disabled]) .mov-slider__thumb{cursor:not-allowed;border-color:var(--theme-border-color);background:#f3f4f6}:host([invalid]) .mov-slider__progress{background:#ef4444}.mov-form-control__label{color:var(--theme-text-color);margin-bottom:.5rem;display:block}.mov-form-control__helper,.mov-form-control__error{margin-top:.5rem;font-size:14px}.mov-form-control__helper{color:var(--theme-text-color);opacity:.8}.mov-form-control__error{color:#ef4444}.mov-slider__live-region{clip:rect(0 0 0 0);border:0;width:1px;height:1px;margin:-1px;padding:0;position:absolute;overflow:hidden}:host([show-ticks]){margin-left:5px;margin-right:5px;padding-bottom:15px}:host([filled]) .mov-slider__thumb{background:var(--mov-color-fill-loud);border-color:var(--mov-color-fill-loud)}",wt=class extends nt{static{this.styles=[Pe(E7)]}constructor(){super(),this.label="",this.helpText="",this.errorMessage="",this.min=0,this.max=100,this.step=1,this.value=0,this.dual=!1,this.vertical=!1,this.filled=!1,this.size="medium",this.disabled=!1,this.readonly=!1,this.invalid=!1,this.showTooltip=!1,this.showTicks=!1,this.tickStep=0,this.tickCount=0,this.focusedThumb=null,this.draggingThumb=null,this.activeDrag=null,this._handlePointerMove=this._handlePointerMove.bind(this),this._handlePointerUp=this._handlePointerUp.bind(this)}get values(){return Array.isArray(this.value)?this.value:[this.min,this.value]}getPercentage(t){return(t-this.min)/(this.max-this.min)*100}getValueFromPercentage(t){const n=this.min+t/100*(this.max-this.min);return this.step?Math.round(n/this.step)*this.step:n}getValueFromPointer(t,n,o){let a;return this.vertical?a=(o.bottom-n)/o.height*100:a=(t-o.left)/o.width*100,a=Math.max(0,Math.min(100,a)),this.getValueFromPercentage(a)}clampValue(t){let n=Math.max(this.min,Math.min(this.max,t));return this.step&&(n=Math.round(n/this.step)*this.step),Number(n.toFixed(10))}handleThumbPointerDown(t,n){this.disabled||this.readonly||!this.track||(t.preventDefault(),t.stopPropagation(),t.currentTarget.setPointerCapture(t.pointerId),this.activeDrag={thumb:n,trackRect:this.track.getBoundingClientRect()},this.draggingThumb=n,document.addEventListener("pointermove",this._handlePointerMove),document.addEventListener("pointerup",this._handlePointerUp),document.addEventListener("pointercancel",this._handlePointerUp))}_handlePointerMove(t){if(!this.activeDrag||this.disabled||this.readonly)return;const{thumb:n,trackRect:o}=this.activeDrag,a=this.getValueFromPointer(t.clientX,t.clientY,o);if(this.dual){const s=this.values;if(n==="min"){const c=Math.min(a,s[1]-(this.step||1));this.updateValue([c,s[1]],"input")}else{const c=Math.max(a,s[0]+(this.step||1));this.updateValue([s[0],c],"input")}}else this.updateValue(a,"input")}_handlePointerUp(t){this.activeDrag&&(this.shadowRoot?.querySelector(".mov-slider__thumb--active")?.releasePointerCapture(t.pointerId),this.updateValue(this.value,"change"),this.activeDrag=null,this.draggingThumb=null,document.removeEventListener("pointermove",this._handlePointerMove),document.removeEventListener("pointerup",this._handlePointerUp),document.removeEventListener("pointercancel",this._handlePointerUp))}updateValue(t,n="change"){this.readonly||this.disabled||(this.dual&&Array.isArray(t)?(t=[this.clampValue(t[0]),this.clampValue(t[1])],t[0]>t[1]&&(t=[t[1],t[0]])):!this.dual&&typeof t=="number"&&(t=this.clampValue(t)),this.value=t,this.dispatchEvent(new CustomEvent(n,{bubbles:!0,composed:!0,detail:{value:t}})))}handleTrackClick(t){if(this.disabled||this.readonly||!this.track)return;const n=this.track.getBoundingClientRect(),o=this.getValueFromPointer(t.clientX,t.clientY,n);if(this.dual){const a=this.values;Math.abs(o-a[0])<Math.abs(o-a[1])?this.updateValue([o,a[1]]):this.updateValue([a[0],o])}else this.updateValue(o)}renderTicks(){if(!this.showTicks)return null;const t=new Set;t.add(this.min),t.add(this.max);let n=this.tickStep;if(this.tickCount>1&&(n=Math.round((this.max-this.min)/(this.tickCount-1))),n>0){const a=Math.floor((this.max-this.min)/n);if(a<=100)for(let s=1;s<=a;s++){const c=this.min+s*n;c<this.max&&t.add(Number(c.toFixed(10)))}}const o=Array.from(t).sort((a,s)=>a-s).map(a=>{const s=this.getPercentage(a),c=this.vertical?`bottom: ${s}%`:`inset-inline-start: ${s}%`;return Q`
        <div class="mov-slider__tick" style="${c}">
          <div class="mov-slider__tick-label">${a}</div>
        </div>
      `});return Q`<div class="mov-slider__ticks">${o}</div>`}renderThumb(t,n){const o=this.getPercentage(t),a=this.focusedThumb===n,s=this.draggingThumb===n,c=this.vertical?`bottom: ${o}%`:`inset-inline-start: ${o}%`;return Q`
      <div
        class="mov-slider__thumb ${a?"mov-slider__thumb--focused":""} ${s?"mov-slider__thumb--active":""}"
        style="${c}"
        @pointerdown=${l=>this.handleThumbPointerDown(l,n)}
      >
        ${this.showTooltip?Q`<div class="mov-slider__tooltip">${t}</div>`:""}
      </div>
    `}renderProgress(){const t=this.values;if(this.dual){const a=this.getPercentage(t[0]),s=this.getPercentage(t[1]),c=this.vertical?`bottom: ${a}%; height: ${s-a}%`:`left: ${a}%; width: ${s-a}%`;return Q`<div
        class="mov-slider__progress"
        style="${c}"
      ></div>`}const n=this.getPercentage(t[1]),o=this.vertical?`bottom: 0; height: ${n}%`:`left: 0; width: ${n}%`;return Q`<div
      class="mov-slider__progress"
      style="${o}"
    ></div>`}render(){const t=this.values;return Q`
      <div
        class="mov-slider"
        part="base"
      >
        ${this.label?Q`<label class="mov-form-control__label">${this.label}</label>`:""}
        <div
          class="mov-slider__container"
          @click=${this.handleTrackClick}
        >
          <div class="mov-slider__track">
            ${this.renderProgress()} ${this.renderTicks()}
            ${this.dual?Q`${this.renderThumb(t[0],"min")}${this.renderThumb(t[1],"max")}`:this.renderThumb(t[1],"single")}
          </div>
        </div>
        ${this.helpText&&!this.invalid?Q`<div class="mov-form-control__helper">${this.helpText}</div>`:""}
        ${this.invalid&&this.errorMessage?Q`<div class="mov-form-control__error">${this.errorMessage}</div>`:""}
      </div>
    `}};D([K({type:String})],wt.prototype,"label",void 0),D([K({attribute:"help-text"})],wt.prototype,"helpText",void 0),D([K({attribute:"error-message"})],wt.prototype,"errorMessage",void 0),D([K({type:Number})],wt.prototype,"min",void 0),D([K({type:Number})],wt.prototype,"max",void 0),D([K({type:Number})],wt.prototype,"step",void 0),D([K({type:Object})],wt.prototype,"value",void 0),D([K({type:Boolean,reflect:!0})],wt.prototype,"dual",void 0),D([K({type:Boolean,reflect:!0})],wt.prototype,"vertical",void 0),D([K({type:Boolean,reflect:!0})],wt.prototype,"filled",void 0),D([K({reflect:!0})],wt.prototype,"size",void 0),D([K({type:Boolean,reflect:!0})],wt.prototype,"disabled",void 0),D([K({type:Boolean,reflect:!0})],wt.prototype,"readonly",void 0),D([K({type:Boolean,reflect:!0})],wt.prototype,"invalid",void 0),D([K({type:Boolean,attribute:"show-tooltip"})],wt.prototype,"showTooltip",void 0),D([K({type:Boolean,attribute:"show-ticks"})],wt.prototype,"showTicks",void 0),D([K({type:Number,attribute:"tick-step"})],wt.prototype,"tickStep",void 0),D([K({type:Number,attribute:"tick-count"})],wt.prototype,"tickCount",void 0),D([Ct()],wt.prototype,"focusedThumb",void 0),D([Ct()],wt.prototype,"draggingThumb",void 0),D([Yr(".mov-slider__track")],wt.prototype,"track",void 0),wt=D([dt("mov-slider")],wt);var Gn=class extends nt{constructor(...t){super(...t),this.open=!1,this.placement="end",this.label="",this.withoutHeader=!1,this.lightDismiss=!0,this.handleKeydown=n=>{n.key==="Escape"&&this.open&&this.lightDismiss&&(n.preventDefault(),this.close())}}static{this.styles=Ot`
    :host {
      --panel-overlay-transition: opacity linear 0.25s;
      --panel-overlay-opacity: 0.5;
      --panel-z-index: 1000;
      --panel-transition: transform 0.25s ease-out;
    }

    .backdrop {
      display: none;
      position: fixed;
      inset: 0;
      background-color: rgba(0, 0, 0, 0.72);
      backdrop-filter: blur(4px);
      opacity: 0;
      transition: var(--panel-overlay-transition);
      z-index: var(--panel-z-index);
    }

    :host([open]) .backdrop {
      display: block;
      opacity: var(--panel-overlay-opacity);
    }

    dialog {
      all: unset;
      background-color: var(--theme-background-color, #fff);
      color: var(--theme-text-color, #000);
      z-index: calc(var(--panel-z-index) + 1);
      position: fixed;
      box-shadow: 0 0 25px rgba(0, 0, 0, 0.5);
      display: flex;
      flex-direction: column;
      visibility: hidden;
      max-width: 100vw;
      max-height: 100vh;
      width: min(380px, 92vw);
      top: 0;
      bottom: 0;
      height: 100%;
      transition: var(--panel-transition);
    }

    :host([open]) dialog,
    .closing {
      visibility: visible;
    }

    /* Header Styles */
    .header-bar {
      display: flex;
      align-items: center;
      padding: 0.75rem 1rem;
      border-bottom: 1px solid var(--theme-border-color, #e0e0e0);
      flex-shrink: 0;
    }
    .action-item {
      order: 1;
    }
    .header-content {
      order: 2;
      flex-grow: 1;
      text-align: center;
      font-weight: bold;
    }
    .close-button-container {
      order: 3;
      display: flex;
      justify-content: flex-end;
    }
    .action-item,
    .close-button-container {
      min-width: 40px;
    }
    .close-button {
      display: inline-flex;
      align-items: center;
      justify-content: center;
      width: 34px;
      height: 34px;
      border-radius: 8px;
      background: transparent;
      border: 1px solid transparent;
      cursor: pointer;
      padding: 0;
      color: var(--theme-muted-text-color, inherit);
      transition:
        background-color 140ms ease,
        color 140ms ease;
    }
    .close-button:hover {
      background-color: color-mix(in srgb, var(--theme-text-color, #fff) 10%, transparent);
      color: var(--theme-text-color, inherit);
    }
    .close-button:focus-visible {
      outline: 2px solid var(--mov-color-fill-loud, #29487d);
      outline-offset: 2px;
    }
    .close-button svg {
      width: 20px;
      height: 20px;
    }
    .content-slot {
      display: block;
      padding: 1rem;
      overflow-y: auto;
      flex-grow: 1;
    }

    :host([placement='start']) dialog {
      left: 0;
      transform: translateX(-100%);
    }
    :host([placement='end']) dialog {
      right: 0;
      transform: translateX(100%);
    }
    :host([placement='top']) dialog {
      top: 0;
      left: 0;
      width: 100%;
      height: auto;
      transform: translateY(-100%);
    }
    :host([placement='bottom']) dialog {
      bottom: 0;
      left: 0;
      width: 100%;
      height: auto;
      top: auto;
      transform: translateY(100%);
    }
    :host([open]) dialog {
      transform: none;
    }
    :host([placement='end']) .action-item {
      order: 3;
    }
    :host([placement='end']) .header-content {
      order: 2;
    }
    :host([placement='end']) .close-button-container {
      order: 1;
      justify-content: flex-start;
    }
    .footer-slot {
      display: block;
      padding: 1rem;
      border-top: 1px solid var(--theme-border-color, #e0e0e0);
    }
  `}disconnectedCallback(){super.disconnectedCallback(),window.removeEventListener("keydown",this.handleKeydown)}close(){this.open=!1}handleCancel(t){t.preventDefault(),this.close()}handleBackdropClick(){this.lightDismiss&&this.close()}handleClick(t){this.lightDismiss&&t.target===this.dialog&&this.close()}updated(t){t.has("open")&&(this.open?(window.addEventListener("keydown",this.handleKeydown),this.dialog.classList.remove("closing"),this.dialog.show(),this.dispatchEvent(new CustomEvent("open",{bubbles:!0,composed:!0})),this.dispatchEvent(new CustomEvent("wa-show",{bubbles:!0,composed:!0})),setTimeout(()=>{this.dispatchEvent(new CustomEvent("wa-after-show",{bubbles:!0,composed:!0}))},250)):t.get("open")===!0&&(window.removeEventListener("keydown",this.handleKeydown),this.dispatchEvent(new CustomEvent("close",{bubbles:!0,composed:!0})),this.dispatchEvent(new CustomEvent("wa-hide",{bubbles:!0,composed:!0})),this.dialog.classList.add("closing"),setTimeout(()=>{this.dialog.classList.remove("closing"),this.dialog.open&&this.dialog.close(),this.dispatchEvent(new CustomEvent("wa-after-hide",{bubbles:!0,composed:!0}))},300)))}render(){return Q`
      <div
        class="backdrop"
        @click=${this.handleBackdropClick}
      ></div>
      <dialog
        part="dialog"
        @cancel=${this.handleCancel}
        @click=${this.handleClick}
      >
        ${this.withoutHeader?"":Q`
          <div
            class="header-bar"
            part="header-bar"
          >
            <div class="action-item">
              <slot name="header-actions"></slot>
            </div>
            <div class="header-content" part="title">
              <slot name="label">${this.label}</slot>
            </div>
            <div
              class="close-button-container"
              part="close-button-container"
            >
              <button
                class="close-button"
                part="close-button"
                @click=${this.close}
                aria-label="Close"
              >
                ${z1}
              </button>
            </div>
          </div>
        `}
        <slot class="content-slot" part="body"></slot>
        <slot name="footer" class="footer-slot" part="footer"></slot>
      </dialog>
    `}};D([K({type:Boolean,reflect:!0})],Gn.prototype,"open",void 0),D([K({type:String,reflect:!0})],Gn.prototype,"placement",void 0),D([K({type:String,reflect:!0})],Gn.prototype,"label",void 0),D([K({type:Boolean,reflect:!0,attribute:"without-header"})],Gn.prototype,"withoutHeader",void 0),D([K({type:Boolean,reflect:!0,attribute:"light-dismiss"})],Gn.prototype,"lightDismiss",void 0),D([Yr("dialog")],Gn.prototype,"dialog",void 0),Gn=D([dt("mov-drawer")],Gn);var tn=class extends nt{constructor(...t){super(...t),this.open=!1,this.mode="dialog",this.fullscreen=!1,this.label="",this.withoutHeader=!1,this.lightDismiss=!0}static{this.styles=Ot`
    :host {
      --panel-overlay-transition: opacity linear 0.25s;
      --panel-overlay-opacity: 0.5;
      --panel-z-index: 1000;
    }

    .backdrop {
      display: none;
      position: fixed;
      inset: 0;
      background-color: rgba(0, 0, 0, 0.72);
      backdrop-filter: blur(4px);
      opacity: 0;
      transition: var(--panel-overlay-transition);
      z-index: var(--panel-z-index);
    }

    :host([open]) .backdrop {
      display: block;
      opacity: var(--panel-overlay-opacity);
    }

    dialog {
      all: unset;
      background-color: var(--theme-background-color, #fff);
      color: var(--theme-text-color, #000);
      z-index: calc(var(--panel-z-index) + 1);
      position: fixed;
      box-shadow: 0 0 25px rgba(0, 0, 0, 0.5);
      display: flex;
      flex-direction: column;
      visibility: hidden;
      max-width: 100vw;
      max-height: 100vh;
    }

    :host([open]:not([mode='inline'])) dialog,
    .closing {
      visibility: visible;
    }

    /* Header Styles */
    .header-bar {
      display: flex;
      align-items: center;
      padding: 0.75rem 1rem;
      border-bottom: 1px solid var(--theme-border-color, #e0e0e0);
      flex-shrink: 0;
    }
    .action-item {
      order: 1;
    }
    .header-content {
      order: 2;
      flex-grow: 1;
      text-align: center;
      font-weight: bold;
    }
    .close-button-container {
      order: 3;
      display: flex;
      justify-content: flex-end;
    }
    .action-item,
    .close-button-container {
      min-width: 40px;
    }
    .close-button {
      background: none;
      border: none;
      cursor: pointer;
      font-size: 24px;
      line-height: 1;
      padding: 0;
      color: inherit;
    }
    .content-slot {
      display: block;
      padding: 1rem;
      overflow-y: auto;
      flex-grow: 1;
    }

    .icon-container {
      display: flex;
      justify-content: center;
      padding-block-end: 1rem;
      text-align: center;
    }
    :host([icon='success']) .icon-container mov-icon {
      color: var(--theme-color-success, #28a745);
    }
    :host([icon='error']) .icon-container mov-icon {
      color: var(--theme-color-danger, #dc3545);
    }
    :host([icon='warning']) .icon-container mov-icon {
      color: var(--theme-color-warning, #ffc107);
    }
    :host([icon='info']) .icon-container mov-icon {
      color: var(--theme-color-info, #17a2b8);
    }
    :host([icon='question']) .icon-container mov-icon {
      color: var(--theme-color-secondary, #6c757d);
    }

    /* --- MODE: INLINE --- */
    :host([mode='inline']) {
      display: block;
      width: 500px;
      max-width: 100%;
    }
    :host([mode='inline']) dialog {
      all: unset;
      background-color: var(--theme-background-color, #fff);
      color: var(--theme-text-color, #000);
      box-shadow: none;
      display: flex;
      flex-direction: column;
      visibility: visible;
      position: relative;
      width: 500px;
      max-width: 100%;
      border: 1px solid var(--theme-border-color, #e0e0e0);
      border-radius: 12px;
    }
    :host([mode='inline']) .backdrop {
      display: none;
    }
    :host([mode='inline']) .close-button {
      display: none; /* No close button in inline mode */
    }

    /* --- MODE: DIALOG --- */
    :host([mode='dialog']) {
      --panel-transition: transform 0.15s ease-out, opacity 0.15s ease-out;
    }
    :host([mode='dialog']) dialog {
      opacity: 0;
      transition: var(--panel-transition);
    }
    :host([mode='dialog'][open]) dialog {
      opacity: 1;
    }
    :host([mode='dialog']:not([fullscreen])) dialog {
      top: 50%;
      left: 50%;
      transform: translate(-50%, -50%) scale(0.9);
      border-radius: 16px;
      border: 1px solid var(--theme-border-color, rgba(255, 255, 255, 0.1));
      width: min(var(--dialog-width, 640px), 94vw);
    }
    :host([mode='dialog']:not([fullscreen])[open]) dialog {
      transform: translate(-50%, -50%) scale(1);
    }
    :host([fullscreen]) {
      --panel-overlay-transition: none;
    }
    :host([fullscreen]) dialog {
      width: 100vw;
      height: 100vh;
      top: 0;
      left: 0;
      transform: translateY(2rem);
      border-radius: 0;
    }
    :host([fullscreen][open]) dialog {
      transform: translateY(0);
    }
  `}close(){this.open=!1}handleCancel(t){t.preventDefault(),this.close()}handleBackdropClick(){this.mode!=="inline"&&this.lightDismiss&&this.close()}handleClick(t){this.mode!=="inline"&&this.lightDismiss&&t.target===this.dialog&&this.close()}updated(t){this.mode!=="inline"&&t.has("open")&&(this.open?(this.dialog.classList.remove("closing"),this.dialog.show(),this.dispatchEvent(new CustomEvent("open",{bubbles:!0,composed:!0})),this.dispatchEvent(new CustomEvent("wa-show",{bubbles:!0,composed:!0})),setTimeout(()=>{this.dispatchEvent(new CustomEvent("wa-after-show",{bubbles:!0,composed:!0}))},150)):t.get("open")===!0&&(this.dispatchEvent(new CustomEvent("close",{bubbles:!0,composed:!0})),this.dispatchEvent(new CustomEvent("wa-hide",{bubbles:!0,composed:!0})),this.dialog.classList.add("closing"),setTimeout(()=>{this.dialog.classList.remove("closing"),this.dialog.open&&this.dialog.close(),this.dispatchEvent(new CustomEvent("wa-after-hide",{bubbles:!0,composed:!0}))},300)))}render(){return Q`
      <div
        class="backdrop"
        @click=${this.handleBackdropClick}
      ></div>
      <dialog
        part="dialog"
        @cancel=${this.handleCancel}
        @click=${this.handleClick}
      >
        ${this.withoutHeader?"":Q`
          <div
            class="header-bar"
            part="header-bar"
          >
            <div class="action-item">
              <slot name="header-actions"></slot>
            </div>
            <div class="header-content" part="title">
              <slot name="label">${this.label}</slot>
            </div>
            <div
              class="close-button-container"
              part="close-button-container"
            >
              <button
                class="close-button"
                part="close-button"
                @click=${this.close}
                aria-label="Close"
              >
                ${z1}
              </button>
            </div>
          </div>
        `}
        <div class="content-slot" part="body">
          ${this.icon?Q`
                <div class="icon-container">
                  <mov-icon
                    .name=${x7(this.icon)}
                    size="4rem"
                  ></mov-icon>
                </div>
              `:""}
          <slot></slot>
        </div>
        <slot name="footer" part="footer"></slot>
      </dialog>
    `}};D([K({type:Boolean,reflect:!0})],tn.prototype,"open",void 0),D([K({type:String,reflect:!0})],tn.prototype,"mode",void 0),D([K({type:Boolean,reflect:!0})],tn.prototype,"fullscreen",void 0),D([K({type:String,reflect:!0})],tn.prototype,"label",void 0),D([K({type:Boolean,reflect:!0,attribute:"without-header"})],tn.prototype,"withoutHeader",void 0),D([K({type:Boolean,reflect:!0,attribute:"light-dismiss"})],tn.prototype,"lightDismiss",void 0),D([K({type:String,reflect:!0})],tn.prototype,"icon",void 0),D([Yr("dialog")],tn.prototype,"dialog",void 0),tn=D([dt("mov-dialog")],tn);function Fc(e){const t=()=>Fe("dialog",null);e.timer&&setTimeout(t,e.timer),Fe("dialog",{open:!0,icon:e.icon,title:e.title,content:Q`<div style="padding: 1rem;">${c0(e.html)}</div>`,footer:Q`
      <div
        slot="footer"
        style="display: flex; justify-content: flex-end; padding: 0.5rem 1rem 1rem;"
      >
        <mov-button @click=${t}>OK</mov-button>
      </div>
    `})}function x7(e){switch(e){case"info":return"info-circle";case"warning":return"alert-circle";case"success":return"circle-check";case"error":return"circle-x";case"question":return"help";default:return""}}var yo=class extends nt{static{this.styles=Ot`
    :host {
      position: relative;
      display: inline-block;
    }
    :host([checkable]) {
      --mov-dropdown-item-checkmark-display: inline-block;
    }
    .dropdown-content {
      display: none;
      position: absolute;
      top: 100%;
      left: 0;
      background-color: var(--theme-background-color, #171a21);
      min-width: 190px;
      box-shadow: var(--theme-shadow-lg, 0 12px 32px rgba(0, 0, 0, 0.4));
      z-index: 100;
      list-style: none;
      padding: 4px;
      margin: 6px 0 0;
      border: 1px solid var(--theme-border-color, rgba(255, 255, 255, 0.1));
      border-radius: 10px;
    }
    :host([placement^='top']) .dropdown-content {
      top: auto;
      bottom: 100%;
      margin: 0 0 4px;
    }
    :host([placement$='end']) .dropdown-content {
      left: auto;
      right: 0;
    }
    :host([open]) .dropdown-content {
      display: block;
    }
  `}constructor(){super(),this.open=!1,this.checkable=!1,this.distance=0,this.skidding=0,this.placement="bottom-start",this.boundClickHandler=this.handleClickOutside.bind(this)}connectedCallback(){super.connectedCallback(),document.addEventListener("click",this.boundClickHandler)}disconnectedCallback(){super.disconnectedCallback(),document.removeEventListener("click",this.boundClickHandler)}handleClickOutside(t){this.open&&!t.composedPath().includes(this)&&this.hide()}show(){this.open||(this.open=!0,this.dispatchEvent(new CustomEvent("wa-show",{bubbles:!0,composed:!0})),setTimeout(()=>{this.dispatchEvent(new CustomEvent("wa-after-show",{bubbles:!0,composed:!0}))},150))}hide(){this.open&&(this.open=!1,this.dispatchEvent(new CustomEvent("wa-hide",{bubbles:!0,composed:!0})),setTimeout(()=>{this.dispatchEvent(new CustomEvent("wa-after-hide",{bubbles:!0,composed:!0}))},150))}toggle(){this.open?this.hide():this.show()}render(){return Q`
      <div
        @click=${this.toggle}
        class="trigger-wrapper"
        part="trigger"
      >
        <slot name="trigger"></slot>
      </div>
      <div
        class="dropdown-content"
        part="menu"
      >
        <slot></slot>
      </div>
    `}};D([K({type:Boolean,reflect:!0})],yo.prototype,"open",void 0),D([K({type:Boolean,reflect:!0})],yo.prototype,"checkable",void 0),D([K({type:Number})],yo.prototype,"distance",void 0),D([K({type:Number})],yo.prototype,"skidding",void 0),D([K({type:String})],yo.prototype,"placement",void 0),yo=D([dt("mov-dropdown")],yo);var Un=class extends nt{constructor(...t){super(...t),this.selected=!1,this.checked=!1,this.disabled=!1,this.value="",this.variant="default",this.type="normal"}static{this.styles=Ot`
    :host {
      display: block;
      min-width: max-content;
    }
    .item {
      display: flex;
      justify-content: space-between;
      align-items: center;
      padding: 8px 12px;
      cursor: pointer;
      color: var(--theme-body-text-color);
      background-color: var(--theme-background-color);
      gap: 10px;
    }
    .item:hover {
      background-color: var(--mov-color-fill-normal);
      color: var(--mov-color-on-normal);
    }
    :host([selected]) .item,
    :host([checked]) .item {
      background-color: var(--mov-color-fill-normal);
      color: var(--mov-color-on-normal);
    }
    :host([disabled]) .item {
      opacity: 0.5;
      cursor: not-allowed;
      pointer-events: none;
    }
    :host([variant='danger']) .item {
      color: var(--theme-color-danger, #dc3545);
    }
    .item-content {
      display: flex;
      align-items: center;
      gap: 10px;
    }
    .check-icon {
      display: var(--mov-dropdown-item-checkmark-display, none);
      visibility: hidden;
      width: 1.2em;
      height: 1.2em;
    }
    :host([selected]) .check-icon,
    :host([checked]) .check-icon {
      visibility: visible;
    }
    ::slotted([slot='details']) {
      font-size: 0.9em;
      opacity: 0.7;
    }
  `}handleSelect(){this.disabled||this.dispatchEvent(new CustomEvent("wa-select",{detail:{item:this},bubbles:!0,composed:!0}))}render(){return Q`
      <div
        class="item"
        @click=${this.handleSelect}
        part="base"
      >
        <div
          class="item-content"
          part="label"
        >
          <mov-icon
            class="check-icon"
            name="IconCheck"
            part="checkmark"
          ></mov-icon>
          <slot
            name="icon"
            part="icon"
          ></slot>
          <slot></slot>
        </div>
        <slot
          name="details"
          part="details"
        ></slot>
      </div>
    `}};D([K({type:Boolean,reflect:!0})],Un.prototype,"selected",void 0),D([K({type:Boolean,reflect:!0})],Un.prototype,"checked",void 0),D([K({type:Boolean,reflect:!0})],Un.prototype,"disabled",void 0),D([K({type:String})],Un.prototype,"value",void 0),D([K({type:String,reflect:!0})],Un.prototype,"variant",void 0),D([K({type:String,reflect:!0})],Un.prototype,"type",void 0),Un=D([dt("mov-dropdown-item")],Un);var Gc=class extends nt{constructor(...t){super(...t),this.orientation="horizontal"}static{this.styles=Ot`
    :host {
      display: block;
    }
    :host([orientation='horizontal']) .divider {
      border-top: 1px solid var(--theme-border-color, #ccc);
      margin: 4px 0;
    }
    :host([orientation='vertical']) .divider {
      border-left: 1px solid var(--theme-border-color, #ccc);
      height: 100%;
      margin: 0 4px;
      display: inline-block;
    }
  `}render(){return Q`<div
      class="divider"
      role="separator"
    ></div>`}};D([K({type:String,reflect:!0})],Gc.prototype,"orientation",void 0),Gc=D([dt("mov-divider")],Gc);var N1="kbd,.key{white-space:nowrap;text-align:center;background-color:#505050;background-color:gradient(linear, left top, left bottom, from(#3c3c3c), to(#505050));color:#fafafa;text-shadow:-1px -1px #464646;cursor:default;-webkit-user-select:none;-moz-user-select:none;-ms-user-select:none;user-select:none;border:none;border-radius:.3em;min-width:1em;padding:.3em .4em .2em .3em;font-family:Lucida Grande,Lucida,Arial,sans-serif;font-size:.85em;font-style:normal;line-height:1;text-decoration:none;display:inline-block;-webkit-box-shadow:inset 0 0 1px #969696,inset 0 -.05em .4em #505050,0 .1em #1e1e1e,0 .1em .1em #0000004d;box-shadow:inset 0 0 1px #969696,inset 0 -.05em .4em #505050,0 .1em #1e1e1e,0 .1em .1em #0000004d}kbd[title],.key[title]{cursor:help}kbd.dark,.dark-keys kbd,.key.dark,.dark-keys .key{white-space:nowrap;text-align:center;background-color:#505050;background-color:gradient(linear, left top, left bottom, from(#3c3c3c), to(#505050));color:#fafafa;text-shadow:-1px -1px #464646;border:none;border-radius:.3em;min-width:1em;padding:.3em .4em .2em .3em;font-family:Lucida Grande,Lucida,Arial,sans-serif;font-style:normal;text-decoration:none;display:inline-block;-webkit-box-shadow:inset 0 0 1px #969696,inset 0 -.05em .4em #505050,0 .1em #1e1e1e,0 .1em .1em #0000004d;box-shadow:inset 0 0 1px #969696,inset 0 -.05em .4em #505050,0 .1em #1e1e1e,0 .1em .1em #0000004d}kbd.light,.light-keys kbd,.key.light,.light-keys .key{white-space:nowrap;text-align:center;background-color:#fafafa;background-color:gradient(linear, left top, left bottom, from(#d2d2d2), to(#fff));color:#323232;text-shadow:0 0 2px #fff;border:none;border-radius:.3em;min-width:1em;padding:.3em .4em .2em .3em;font-family:Lucida Grande,Lucida,Arial,sans-serif;font-style:normal;text-decoration:none;display:inline-block;-webkit-box-shadow:inset 0 0 1px #fff,inset 0 0 .4em #c8c8c8,0 .1em #828282,0 .11em #0006,0 .1em .11em #000000e6;box-shadow:inset 0 0 1px #fff,inset 0 0 .4em #c8c8c8,0 .1em #828282,0 .11em #0006,0 .1em .11em #000000e6}kbd.so,.so-keys kbd,.key.so,.so-keys .key{white-space:nowrap;text-align:center;color:#242729;text-shadow:0 1px #fff;background-color:#e1e3e5;border:1px solid #adb3b9;border-radius:.272727em;min-width:1em;margin:0 .1em;padding:.1em .6em;font-family:Arial,Helvetica Neue,Helvetica,sans-serif;font-style:normal;line-height:1.4;text-decoration:none;display:inline-block;-webkit-box-shadow:0 1px #0c0d0e33,inset 0 0 0 2px #fff;box-shadow:0 1px #0c0d0e33,inset 0 0 0 2px #fff}kbd.github,.github-keys kbd,.key.github,.github-keys .key{white-space:nowrap;text-align:center;color:#444d56;vertical-align:middle;-webkit-box-sizing:border-box;box-sizing:border-box;min-width:1em;text-shadow:none;background-color:#fafbfc;border:1px solid #c6cbd1;border-bottom-color:#959da5;border-radius:.272727em;padding:.272727em .454545em;font-family:SFMono-Regular,Consolas,Liberation Mono,Menlo,Courier,monospace;font-size:68.75%;font-style:normal;line-height:.909091;text-decoration:none;display:inline-block;-webkit-box-shadow:inset 0 -1px #959da5;box-shadow:inset 0 -1px #959da5}",S7=Mr((e=>{Object.defineProperty(e,"__esModule",{value:!0}),e.StoreController=void 0;var t=class{constructor(n,o){this.host=n,this.atom=o,n.addController(this)}hostConnected(){this.unsubscribe=this.atom.subscribe(()=>{this.host.requestUpdate()})}hostDisconnected(){var n;(n=this.unsubscribe)===null||n===void 0||n.call(this)}get value(){return this.atom.get()}};e.StoreController=t})),Uc=Mr((e=>{Object.defineProperty(e,"__esModule",{value:!0}),e.MultiStoreController=void 0;var t=class{constructor(n,o){this.host=n,this.atoms=o,n.addController(this)}hostConnected(){this.unsubscribes=this.atoms.map(n=>n.subscribe(()=>this.host.requestUpdate()))}hostDisconnected(){var n;(n=this.unsubscribes)===null||n===void 0||n.forEach(o=>o())}get values(){return this.atoms.map(n=>n.get())}};e.MultiStoreController=t})),M7=Mr((e=>{Object.defineProperty(e,"__esModule",{value:!0}),e.useStores=void 0;var t=Uc();function n(...o){return a=>class extends a{constructor(...s){super(...s),new t.MultiStoreController(this,o)}}}e.useStores=n})),A7=Mr((e=>{Object.defineProperty(e,"__esModule",{value:!0}),e.withStores=void 0;var t=Uc(),n=(o,a)=>class extends o{constructor(...c){super(...c),new t.MultiStoreController(this,a)}};e.withStores=n})),I7=Mr((e=>{Object.defineProperty(e,"__esModule",{value:!0}),e.withStores=e.useStores=e.MultiStoreController=e.StoreController=void 0;var t=S7();Object.defineProperty(e,"StoreController",{enumerable:!0,get:function(){return t.StoreController}});var n=Uc();Object.defineProperty(e,"MultiStoreController",{enumerable:!0,get:function(){return n.MultiStoreController}});var o=M7();Object.defineProperty(e,"useStores",{enumerable:!0,get:function(){return o.useStores}});var a=A7();Object.defineProperty(e,"withStores",{enumerable:!0,get:function(){return a.withStores}})})),oi=I7(),H1=class extends nt{static{this.styles=Ot`
    :host {
      display: inline-flex;
      vertical-align: middle;
      z-index: 100;
    }

    :host(:has(mov-dropdown[open])) {
      z-index: 110;
    }

    .button-group {
      display: flex;
      flex-wrap: wrap;
    }

    ::slotted(mov-button),
    ::slotted(mov-dropdown) {
      margin-inline-start: -1px;
      --mov-border-radius-m: 0;
    }

    ::slotted(mov-button:first-child),
    ::slotted(mov-dropdown:first-child) {
      margin-inline-start: 0;
      --mov-border-radius-m: 0.375rem 0 0 0.375rem;
    }

    ::slotted(mov-button:last-child),
    ::slotted(mov-dropdown:last-child) {
      --mov-border-radius-m: 0 0.375rem 0.375rem 0;
    }

    ::slotted(mov-button:first-child:last-child),
    ::slotted(mov-dropdown:first-child:last-child) {
      --mov-border-radius-m: 0.375rem;
    }

    /* Handling adjacent button groups visual merge */
    :host(.button-group-merged-start) {
      margin-inline-start: -1px;
    }
    :host(.button-group-merged-start) ::slotted(mov-button:first-child),
    :host(.button-group-merged-start) ::slotted(mov-dropdown:first-child) {
      --mov-border-radius-m: 0 0 0 0;
    }

    :host(.button-group-merged-end) ::slotted(mov-button:last-child),
    :host(.button-group-merged-end) ::slotted(mov-dropdown:last-child) {
      --mov-border-radius-m: 0 0 0 0;
    }

    ::slotted(mov-dropdown) {
      display: flex;
    }
  `}render(){return Q`
      <div
        class="button-group"
        role="group"
      >
        <slot></slot>
      </div>
    `}};H1=D([dt("mov-button-group")],H1);var us=49,O7=100,C7=class ig{constructor(t){this.prevOffset=0,this.headroom="top",this.headerVisible=!0,this.handleScroll=Te.default.throttle(()=>{if(this.isAnyDropdownOpen()){this.prevOffset=window.scrollY;return}const o=te("header"),{scrollY:a}=window;let s="none";te("zoomMode")!=="height"&&a+window.innerHeight+O7>document.body.scrollHeight?s="end":a>this.prevOffset&&a>us?s="hide":o==="scroll"&&a<this.prevOffset&&a>us?s="show":o!=="click"&&a<=us&&(s="top");let c=!1;if(this.headroom!==s&&(this.headroom=s,c=!0),o==="scroll"){const l=s!=="hide";this.headerVisible!==l&&(this.headerVisible=l,c=!0)}c&&this.host.requestUpdate(),this.prevOffset=a},300),this.handleMouseMove=Te.default.throttle(o=>{if(this.isAnyDropdownOpen()){this.headerVisible||(this.headerVisible=!0,this.host.requestUpdate());return}if(["hover","scroll"].includes(te("header"))){const a=ig.isMouseInsideRegion(o,window.innerWidth,us*1.5);this.headerVisible!==a&&(this.headerVisible=a,this.host.requestUpdate())}},300),this.toggleHeaderVisibility=()=>{te("header")==="click"&&(this.headerVisible=!this.headerVisible,this.host.requestUpdate())},this.host=t,t.addController(this);const n=te("header");te("zoomMode")==="height"&&["click","hover"].includes(n)&&(this.headerVisible=!1)}hostConnected(){window.addEventListener("scroll",this.handleScroll,{passive:!0}),window.addEventListener("mousemove",this.handleMouseMove,{passive:!0})}hostDisconnected(){window.removeEventListener("scroll",this.handleScroll),window.removeEventListener("mousemove",this.handleMouseMove)}isAnyDropdownOpen(){if(!this.host.shadowRoot)return!1;const t=this.host.shadowRoot.querySelectorAll("mov-dropdown");for(const n of t)if(n.open)return!0;return!1}static isMouseInsideRegion(t,n,o){return t.clientX>=0&&t.clientX<=n&&t.clientY>=0&&t.clientY<=o}},T7=class{constructor(e){this.canvasContext=null,this.host=e,e.addController(this);const t=document.createElement("canvas");this.canvasContext=t.getContext("2d"),this.resizeObserver=new ResizeObserver(()=>this.update())}hostConnected(){}hostDisconnected(){this.resizeObserver.disconnect()}observe(e,t){!e||!t||(this.element=e,this.text=t,this.resizeObserver.disconnect(),this.resizeObserver.observe(this.element),this.update())}update(){if(!this.element||!this.text||!this.canvasContext){this.value!==this.text&&(this.value=this.text,this.host.requestUpdate());return}const e=window.getComputedStyle(this.element);this.canvasContext.font=`${e.fontWeight} ${e.fontSize} ${e.fontFamily}`;const t=this.text,n=this.element.clientWidth;if(this.canvasContext.measureText(t).width<=n){this.value!==t&&(this.value=t,this.host.requestUpdate());return}const o="...",a=this.canvasContext.measureText(o).width,s=Math.max(0,n-a);let c=0,l=Math.floor(t.length/2),u=0;for(;c<=l;){const f=c+l>>1;this.canvasContext.measureText(t.substring(0,f)).width+this.canvasContext.measureText(t.substring(t.length-f)).width<=s?(u=f,c=f+1):l=f-1}const h=u>0?`${t.substring(0,u)}${o}${t.substring(t.length-u)}`:o;this.value!==h&&(this.value=h,this.host.requestUpdate())}};function F1(){if(!ye("autoScroll"))return;const e=te("viewMode"),t=te("scrollHeight"),n=ye("chapter").value;if(e.startsWith("Fluid")){if(!n)return;const o=e==="FluidRTL",a=o?-1:1;if(o?Math.abs(n.scrollLeft)+n.clientWidth>=n.scrollWidth-2:n.scrollLeft+n.clientWidth>=n.scrollWidth-2){Fe("autoScroll",!1),xe("Finished auto scroll");return}n.scrollBy({top:0,left:t*a,behavior:"instant"})}else{if(window.scrollY+window.innerHeight>=document.documentElement.scrollHeight){Fe("autoScroll",!1),xe("Finished auto scroll");return}window.scrollBy({top:t,left:0,behavior:"instant"})}ye("autoScroll")&&requestAnimationFrame(F1)}function hs(){ye("autoScroll")?(Fe("autoScroll",!1),xe("Stopped auto scroll")):(Fe("autoScroll",!0),requestAnimationFrame(F1),xe("Start auto scroll"))}var fs=!1,L7=Te.default.debounce(()=>{hs(),fs=!1},500);function P7(){!fs&&ye("autoScroll")&&(hs(),fs=!0),fs&&!ye("autoScroll")&&L7()}function R7(){window.addEventListener("wheel",Te.default.throttle(P7,500),{passive:!0})}function Wc(e=window.location.href){Tn(Ho(e))||(xe(`Bookmark Removed ${e}`),No("bookmarks",t=>[...t.filter(n=>n.url!==e)]))}function $7(e){const t=e.currentTarget.value;xe(`Bookmark Removed ${t}`),ur.error({title:W("BOOKMARK_REMOVED"),duration:1e4}),Wc(t)}function D7(){Fe("panel","bookmarks")}function G1(){const e=ye("currentPage"),t={name:ye("manga")?.title??document.documentElement.title??window.location.hostname,url:window.location.href,page:e,date:new Date().toISOString().slice(0,10)};Ho(t.url)?(No("bookmarks",n=>[...n.filter(o=>o.url!==t.url)]),ur.error({title:W("BOOKMARK_REMOVED"),duration:1e4})):(No("bookmarks",n=>[...n,t]),ur.success({title:W("BOOKMARK_SAVED"),description:W("BOOKMARK_MESSAGE").replace("##num##",e.toString()),duration:1e4}))}var z7=Mr((e=>{Object.defineProperty(e,"__esModule",{value:!0}),e.BLANK_URL=e.relativeFirstCharacters=e.whitespaceEscapeCharsRegex=e.urlSchemeRegex=e.ctrlCharactersRegex=e.htmlCtrlEntityRegex=e.htmlEntitiesRegex=e.invalidProtocolRegex=void 0,e.invalidProtocolRegex=/^([^\w]*)(javascript|data|vbscript)/im,e.htmlEntitiesRegex=/&#(\w+)(^\w|;)?/g,e.htmlCtrlEntityRegex=/&(newline|tab);/gi,e.ctrlCharactersRegex=/[\u0000-\u001F\u007F-\u009F\u2000-\u200D\uFEFF]/gim,e.urlSchemeRegex=/^.+(:|&colon;)/gim,e.whitespaceEscapeCharsRegex=/(\\|%5[cC])((%(6[eE]|72|74))|[nrt])/g,e.relativeFirstCharacters=[".","/"],e.BLANK_URL="about:blank"})),B7=Mr((e=>{Object.defineProperty(e,"__esModule",{value:!0}),e.sanitizeUrl=c;var t=z7();function n(l){return t.relativeFirstCharacters.indexOf(l[0])>-1}function o(l){return l.replace(t.ctrlCharactersRegex,"").replace(t.htmlEntitiesRegex,function(u,h){return String.fromCharCode(h)})}function a(l){return URL.canParse(l)}function s(l){try{return decodeURIComponent(l)}catch{return l}}function c(l){if(!l)return t.BLANK_URL;var u,h=s(l.trim());do h=o(h).replace(t.htmlCtrlEntityRegex,"").replace(t.ctrlCharactersRegex,"").replace(t.whitespaceEscapeCharsRegex,"").trim(),h=s(h),u=h.match(t.ctrlCharactersRegex)||h.match(t.htmlEntitiesRegex)||h.match(t.htmlCtrlEntityRegex)||h.match(t.whitespaceEscapeCharsRegex);while(u&&u.length>0);var f=h;if(!f)return t.BLANK_URL;if(n(f))return f;var p=f.trimStart(),_=p.match(t.urlSchemeRegex);if(!_)return f;var m=_[0].toLowerCase().trim();if(t.invalidProtocolRegex.test(m))return t.BLANK_URL;var w=p.replace(/\\/g,"/");if(m==="mailto:"||m.includes("://"))return w;if(m==="http:"||m==="https:"){if(!a(w))return t.BLANK_URL;var b=new URL(w);return b.protocol=b.protocol.toLowerCase(),b.hostname=b.hostname.toLowerCase(),b.toString()}return w}})),N7=Mr(((e,t,n)=>{(function(o,a){typeof define=="function"&&define.amd?define([],a):typeof e<"u"?a():(a(),o.FileSaver={})})(n,function(){"use strict";function o(f,p){return typeof p>"u"?p={autoBom:!1}:typeof p!="object"&&(console.warn("Deprecated: Expected third argument to be a object"),p={autoBom:!p}),p.autoBom&&/^\s*(?:text\/\S*|application\/xml|\S*\/\S*\+xml)\s*;.*charset\s*=\s*utf-8/i.test(f.type)?new Blob(["\uFEFF",f],{type:f.type}):f}function a(f,p,_){var m=new XMLHttpRequest;m.open("GET",f),m.responseType="blob",m.onload=function(){h(m.response,p,_)},m.onerror=function(){console.error("could not download file")},m.send()}function s(f){var p=new XMLHttpRequest;p.open("HEAD",f,!1);try{p.send()}catch{}return 200<=p.status&&299>=p.status}function c(f){try{f.dispatchEvent(new MouseEvent("click"))}catch{var p=document.createEvent("MouseEvents");p.initMouseEvent("click",!0,!0,window,0,0,0,80,20,!1,!1,!1,!1,0,null),f.dispatchEvent(p)}}var l=typeof window=="object"&&window.window===window?window:typeof self=="object"&&self.self===self?self:typeof global=="object"&&global.global===global?global:void 0,u=l.navigator&&/Macintosh/.test(navigator.userAgent)&&/AppleWebKit/.test(navigator.userAgent)&&!/Safari/.test(navigator.userAgent),h=l.saveAs||(typeof window!="object"||window!==l?function(){}:"download"in HTMLAnchorElement.prototype&&!u?function(f,p,_){var m=l.URL||l.webkitURL,w=document.createElement("a");p=p||f.name||"download",w.download=p,w.rel="noopener",typeof f=="string"?(w.href=f,w.origin===location.origin?c(w):s(w.href)?a(f,p,_):c(w,w.target="_blank")):(w.href=m.createObjectURL(f),setTimeout(function(){m.revokeObjectURL(w.href)},4e4),setTimeout(function(){c(w)},0))}:"msSaveOrOpenBlob"in navigator?function(f,p,_){if(p=p||f.name||"download",typeof f!="string")navigator.msSaveOrOpenBlob(o(f,_),p);else if(s(f))a(f,p,_);else{var m=document.createElement("a");m.href=f,m.target="_blank",setTimeout(function(){c(m)})}}:function(f,p,_,m){if(m=m||open("","_blank"),m&&(m.document.title=m.document.body.innerText="downloading..."),typeof f=="string")return a(f,p,_);var w=f.type==="application/octet-stream",b=/constructor/i.test(l.HTMLElement)||l.safari,v=/CriOS\/[\d]+/.test(navigator.userAgent);if((v||w&&b||u)&&typeof FileReader<"u"){var k=new FileReader;k.onloadend=function(){var C=k.result;C=v?C:C.replace(/^data:[^;]*;/,"data:attachment/file;"),m?m.location.href=C:location=C,m=null},k.readAsDataURL(f)}else{var S=l.URL||l.webkitURL,I=S.createObjectURL(f);m?m.location=I:location.href=I,m=null,setTimeout(function(){S.revokeObjectURL(I)},4e4)}});l.saveAs=h.saveAs=h,typeof t<"u"&&(t.exports=h)})})),H7=Mr(((e,t)=>{(function(n){typeof e=="object"&&typeof t<"u"?t.exports=n():typeof define=="function"&&define.amd?define([],n):(typeof window<"u"?window:typeof global<"u"?global:typeof self<"u"?self:this).JSZip=n()})(function(){return(function n(o,a,s){function c(h,f){if(!a[h]){if(!o[h]){var p=typeof require=="function"&&require;if(!f&&p)return p(h,!0);if(l)return l(h,!0);var _=new Error("Cannot find module '"+h+"'");throw _.code="MODULE_NOT_FOUND",_}var m=a[h]={exports:{}};o[h][0].call(m.exports,function(w){var b=o[h][1][w];return c(b||w)},m,m.exports,n,o,a,s)}return a[h].exports}for(var l=typeof require=="function"&&require,u=0;u<s.length;u++)c(s[u]);return c})({1:[function(n,o,a){"use strict";var s=n("./utils"),c=n("./support"),l="ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789+/=";a.encode=function(u){for(var h,f,p,_,m,w,b,v=[],k=0,S=u.length,I=S,C=s.getTypeOf(u)!=="string";k<u.length;)I=S-k,p=C?(h=u[k++],f=k<S?u[k++]:0,k<S?u[k++]:0):(h=u.charCodeAt(k++),f=k<S?u.charCodeAt(k++):0,k<S?u.charCodeAt(k++):0),_=h>>2,m=(3&h)<<4|f>>4,w=1<I?(15&f)<<2|p>>6:64,b=2<I?63&p:64,v.push(l.charAt(_)+l.charAt(m)+l.charAt(w)+l.charAt(b));return v.join("")},a.decode=function(u){var h,f,p,_,m,w,b=0,v=0,k="data:";if(u.substr(0,k.length)===k)throw new Error("Invalid base64 input, it looks like a data url.");var S,I=3*(u=u.replace(/[^A-Za-z0-9\+\/\=]/g,"")).length/4;if(u.charAt(u.length-1)===l.charAt(64)&&I--,u.charAt(u.length-2)===l.charAt(64)&&I--,I%1!=0)throw new Error("Invalid base64 input, bad content length.");for(S=c.uint8array?new Uint8Array(0|I):new Array(0|I);b<u.length;)h=l.indexOf(u.charAt(b++))<<2|(_=l.indexOf(u.charAt(b++)))>>4,f=(15&_)<<4|(m=l.indexOf(u.charAt(b++)))>>2,p=(3&m)<<6|(w=l.indexOf(u.charAt(b++))),S[v++]=h,m!==64&&(S[v++]=f),w!==64&&(S[v++]=p);return S}},{"./support":30,"./utils":32}],2:[function(n,o,a){"use strict";var s=n("./external"),c=n("./stream/DataWorker"),l=n("./stream/Crc32Probe"),u=n("./stream/DataLengthProbe");function h(f,p,_,m,w){this.compressedSize=f,this.uncompressedSize=p,this.crc32=_,this.compression=m,this.compressedContent=w}h.prototype={getContentWorker:function(){var f=new c(s.Promise.resolve(this.compressedContent)).pipe(this.compression.uncompressWorker()).pipe(new u("data_length")),p=this;return f.on("end",function(){if(this.streamInfo.data_length!==p.uncompressedSize)throw new Error("Bug : uncompressed data size mismatch")}),f},getCompressedWorker:function(){return new c(s.Promise.resolve(this.compressedContent)).withStreamInfo("compressedSize",this.compressedSize).withStreamInfo("uncompressedSize",this.uncompressedSize).withStreamInfo("crc32",this.crc32).withStreamInfo("compression",this.compression)}},h.createWorkerFrom=function(f,p,_){return f.pipe(new l).pipe(new u("uncompressedSize")).pipe(p.compressWorker(_)).pipe(new u("compressedSize")).withStreamInfo("compression",p)},o.exports=h},{"./external":6,"./stream/Crc32Probe":25,"./stream/DataLengthProbe":26,"./stream/DataWorker":27}],3:[function(n,o,a){"use strict";var s=n("./stream/GenericWorker");a.STORE={magic:"\0\0",compressWorker:function(c){return new s("STORE compression")},uncompressWorker:function(){return new s("STORE decompression")}},a.DEFLATE=n("./flate")},{"./flate":7,"./stream/GenericWorker":28}],4:[function(n,o,a){"use strict";var s=n("./utils"),c=(function(){for(var l,u=[],h=0;h<256;h++){l=h;for(var f=0;f<8;f++)l=1&l?3988292384^l>>>1:l>>>1;u[h]=l}return u})();o.exports=function(l,u){return l!==void 0&&l.length?s.getTypeOf(l)!=="string"?(function(h,f,p,_){var m=c,w=_+p;h^=-1;for(var b=_;b<w;b++)h=h>>>8^m[255&(h^f[b])];return-1^h})(0|u,l,l.length,0):(function(h,f,p,_){var m=c,w=_+p;h^=-1;for(var b=_;b<w;b++)h=h>>>8^m[255&(h^f.charCodeAt(b))];return-1^h})(0|u,l,l.length,0):0}},{"./utils":32}],5:[function(n,o,a){"use strict";a.base64=!1,a.binary=!1,a.dir=!1,a.createFolders=!0,a.date=null,a.compression=null,a.compressionOptions=null,a.comment=null,a.unixPermissions=null,a.dosPermissions=null},{}],6:[function(n,o,a){"use strict";var s=null;s=typeof Promise<"u"?Promise:n("lie"),o.exports={Promise:s}},{lie:37}],7:[function(n,o,a){"use strict";var s=typeof Uint8Array<"u"&&typeof Uint16Array<"u"&&typeof Uint32Array<"u",c=n("pako"),l=n("./utils"),u=n("./stream/GenericWorker"),h=s?"uint8array":"array";function f(p,_){u.call(this,"FlateWorker/"+p),this._pako=null,this._pakoAction=p,this._pakoOptions=_,this.meta={}}a.magic="\b\0",l.inherits(f,u),f.prototype.processChunk=function(p){this.meta=p.meta,this._pako===null&&this._createPako(),this._pako.push(l.transformTo(h,p.data),!1)},f.prototype.flush=function(){u.prototype.flush.call(this),this._pako===null&&this._createPako(),this._pako.push([],!0)},f.prototype.cleanUp=function(){u.prototype.cleanUp.call(this),this._pako=null},f.prototype._createPako=function(){this._pako=new c[this._pakoAction]({raw:!0,level:this._pakoOptions.level||-1});var p=this;this._pako.onData=function(_){p.push({data:_,meta:p.meta})}},a.compressWorker=function(p){return new f("Deflate",p)},a.uncompressWorker=function(){return new f("Inflate",{})}},{"./stream/GenericWorker":28,"./utils":32,pako:38}],8:[function(n,o,a){"use strict";function s(m,w){var b,v="";for(b=0;b<w;b++)v+=String.fromCharCode(255&m),m>>>=8;return v}function c(m,w,b,v,k,S){var I,C,R=m.file,V=m.compression,G=S!==h.utf8encode,re=l.transformTo("string",S(R.name)),N=l.transformTo("string",h.utf8encode(R.name)),fe=R.comment,ge=l.transformTo("string",S(fe)),P=l.transformTo("string",h.utf8encode(fe)),Y=N.length!==R.name.length,x=P.length!==fe.length,J="",Ae="",ce="",Re=R.dir,ae=R.date,Ee={crc32:0,compressedSize:0,uncompressedSize:0};w&&!b||(Ee.crc32=m.crc32,Ee.compressedSize=m.compressedSize,Ee.uncompressedSize=m.uncompressedSize);var q=0;w&&(q|=8),G||!Y&&!x||(q|=2048);var U=0,_e=0;Re&&(U|=16),k==="UNIX"?(_e=798,U|=(function(he,ot){var ht=he;return he||(ht=ot?16893:33204),(65535&ht)<<16})(R.unixPermissions,Re)):(_e=20,U|=(function(he){return 63&(he||0)})(R.dosPermissions)),I=ae.getUTCHours(),I<<=6,I|=ae.getUTCMinutes(),I<<=5,I|=ae.getUTCSeconds()/2,C=ae.getUTCFullYear()-1980,C<<=4,C|=ae.getUTCMonth()+1,C<<=5,C|=ae.getUTCDate(),Y&&(Ae=s(1,1)+s(f(re),4)+N,J+="up"+s(Ae.length,2)+Ae),x&&(ce=s(1,1)+s(f(ge),4)+P,J+="uc"+s(ce.length,2)+ce);var pe="";return pe+=`
\0`,pe+=s(q,2),pe+=V.magic,pe+=s(I,2),pe+=s(C,2),pe+=s(Ee.crc32,4),pe+=s(Ee.compressedSize,4),pe+=s(Ee.uncompressedSize,4),pe+=s(re.length,2),pe+=s(J.length,2),{fileRecord:p.LOCAL_FILE_HEADER+pe+re+J,dirRecord:p.CENTRAL_FILE_HEADER+s(_e,2)+pe+s(ge.length,2)+"\0\0\0\0"+s(U,4)+s(v,4)+re+J+ge}}var l=n("../utils"),u=n("../stream/GenericWorker"),h=n("../utf8"),f=n("../crc32"),p=n("../signature");function _(m,w,b,v){u.call(this,"ZipFileWorker"),this.bytesWritten=0,this.zipComment=w,this.zipPlatform=b,this.encodeFileName=v,this.streamFiles=m,this.accumulate=!1,this.contentBuffer=[],this.dirRecords=[],this.currentSourceOffset=0,this.entriesCount=0,this.currentFile=null,this._sources=[]}l.inherits(_,u),_.prototype.push=function(m){var w=m.meta.percent||0,b=this.entriesCount,v=this._sources.length;this.accumulate?this.contentBuffer.push(m):(this.bytesWritten+=m.data.length,u.prototype.push.call(this,{data:m.data,meta:{currentFile:this.currentFile,percent:b?(w+100*(b-v-1))/b:100}}))},_.prototype.openedSource=function(m){this.currentSourceOffset=this.bytesWritten,this.currentFile=m.file.name;var w=this.streamFiles&&!m.file.dir;if(w){var b=c(m,w,!1,this.currentSourceOffset,this.zipPlatform,this.encodeFileName);this.push({data:b.fileRecord,meta:{percent:0}})}else this.accumulate=!0},_.prototype.closedSource=function(m){this.accumulate=!1;var w=this.streamFiles&&!m.file.dir,b=c(m,w,!0,this.currentSourceOffset,this.zipPlatform,this.encodeFileName);if(this.dirRecords.push(b.dirRecord),w)this.push({data:(function(v){return p.DATA_DESCRIPTOR+s(v.crc32,4)+s(v.compressedSize,4)+s(v.uncompressedSize,4)})(m),meta:{percent:100}});else for(this.push({data:b.fileRecord,meta:{percent:0}});this.contentBuffer.length;)this.push(this.contentBuffer.shift());this.currentFile=null},_.prototype.flush=function(){for(var m=this.bytesWritten,w=0;w<this.dirRecords.length;w++)this.push({data:this.dirRecords[w],meta:{percent:100}});var b=this.bytesWritten-m,v=(function(k,S,I,C,R){var V=l.transformTo("string",R(C));return p.CENTRAL_DIRECTORY_END+"\0\0\0\0"+s(k,2)+s(k,2)+s(S,4)+s(I,4)+s(V.length,2)+V})(this.dirRecords.length,b,m,this.zipComment,this.encodeFileName);this.push({data:v,meta:{percent:100}})},_.prototype.prepareNextSource=function(){this.previous=this._sources.shift(),this.openedSource(this.previous.streamInfo),this.isPaused?this.previous.pause():this.previous.resume()},_.prototype.registerPrevious=function(m){this._sources.push(m);var w=this;return m.on("data",function(b){w.processChunk(b)}),m.on("end",function(){w.closedSource(w.previous.streamInfo),w._sources.length?w.prepareNextSource():w.end()}),m.on("error",function(b){w.error(b)}),this},_.prototype.resume=function(){return!!u.prototype.resume.call(this)&&(!this.previous&&this._sources.length?(this.prepareNextSource(),!0):this.previous||this._sources.length||this.generatedError?void 0:(this.end(),!0))},_.prototype.error=function(m){var w=this._sources;if(!u.prototype.error.call(this,m))return!1;for(var b=0;b<w.length;b++)try{w[b].error(m)}catch{}return!0},_.prototype.lock=function(){u.prototype.lock.call(this);for(var m=this._sources,w=0;w<m.length;w++)m[w].lock()},o.exports=_},{"../crc32":4,"../signature":23,"../stream/GenericWorker":28,"../utf8":31,"../utils":32}],9:[function(n,o,a){"use strict";var s=n("../compressions"),c=n("./ZipFileWorker");a.generateWorker=function(l,u,h){var f=new c(u.streamFiles,h,u.platform,u.encodeFileName),p=0;try{l.forEach(function(_,m){p++;var w=(function(S,I){var C=S||I,R=s[C];if(!R)throw new Error(C+" is not a valid compression method !");return R})(m.options.compression,u.compression),b=m.options.compressionOptions||u.compressionOptions||{},v=m.dir,k=m.date;m._compressWorker(w,b).withStreamInfo("file",{name:_,dir:v,date:k,comment:m.comment||"",unixPermissions:m.unixPermissions,dosPermissions:m.dosPermissions}).pipe(f)}),f.entriesCount=p}catch(_){f.error(_)}return f}},{"../compressions":3,"./ZipFileWorker":8}],10:[function(n,o,a){"use strict";function s(){if(!(this instanceof s))return new s;if(arguments.length)throw new Error("The constructor with parameters has been removed in JSZip 3.0, please check the upgrade guide.");this.files=Object.create(null),this.comment=null,this.root="",this.clone=function(){var c=new s;for(var l in this)typeof this[l]!="function"&&(c[l]=this[l]);return c}}(s.prototype=n("./object")).loadAsync=n("./load"),s.support=n("./support"),s.defaults=n("./defaults"),s.version="3.9.1",s.loadAsync=function(c,l){return new s().loadAsync(c,l)},s.external=n("./external"),o.exports=s},{"./defaults":5,"./external":6,"./load":11,"./object":15,"./support":30}],11:[function(n,o,a){"use strict";var s=n("./utils"),c=n("./external"),l=n("./utf8"),u=n("./zipEntries"),h=n("./stream/Crc32Probe"),f=n("./nodejsUtils");function p(_){return new c.Promise(function(m,w){var b=_.decompressed.getContentWorker().pipe(new h);b.on("error",function(v){w(v)}).on("end",function(){b.streamInfo.crc32!==_.decompressed.crc32?w(new Error("Corrupted zip : CRC32 mismatch")):m()}).resume()})}o.exports=function(_,m){var w=this;return m=s.extend(m||{},{base64:!1,checkCRC32:!1,optimizedBinaryString:!1,createFolders:!1,decodeFileName:l.utf8decode}),f.isNode&&f.isStream(_)?c.Promise.reject(new Error("JSZip can't accept a stream when loading a zip file.")):s.prepareContent("the loaded zip file",_,!0,m.optimizedBinaryString,m.base64).then(function(b){var v=new u(m);return v.load(b),v}).then(function(b){var v=[c.Promise.resolve(b)],k=b.files;if(m.checkCRC32)for(var S=0;S<k.length;S++)v.push(p(k[S]));return c.Promise.all(v)}).then(function(b){for(var v=b.shift(),k=v.files,S=0;S<k.length;S++){var I=k[S],C=I.fileNameStr,R=s.resolve(I.fileNameStr);w.file(R,I.decompressed,{binary:!0,optimizedBinaryString:!0,date:I.date,dir:I.dir,comment:I.fileCommentStr.length?I.fileCommentStr:null,unixPermissions:I.unixPermissions,dosPermissions:I.dosPermissions,createFolders:m.createFolders}),I.dir||(w.file(R).unsafeOriginalName=C)}return v.zipComment.length&&(w.comment=v.zipComment),w})}},{"./external":6,"./nodejsUtils":14,"./stream/Crc32Probe":25,"./utf8":31,"./utils":32,"./zipEntries":33}],12:[function(n,o,a){"use strict";var s=n("../utils"),c=n("../stream/GenericWorker");function l(u,h){c.call(this,"Nodejs stream input adapter for "+u),this._upstreamEnded=!1,this._bindStream(h)}s.inherits(l,c),l.prototype._bindStream=function(u){var h=this;(this._stream=u).pause(),u.on("data",function(f){h.push({data:f,meta:{percent:0}})}).on("error",function(f){h.isPaused?this.generatedError=f:h.error(f)}).on("end",function(){h.isPaused?h._upstreamEnded=!0:h.end()})},l.prototype.pause=function(){return!!c.prototype.pause.call(this)&&(this._stream.pause(),!0)},l.prototype.resume=function(){return!!c.prototype.resume.call(this)&&(this._upstreamEnded?this.end():this._stream.resume(),!0)},o.exports=l},{"../stream/GenericWorker":28,"../utils":32}],13:[function(n,o,a){"use strict";var s=n("readable-stream").Readable;function c(l,u,h){s.call(this,u),this._helper=l;var f=this;l.on("data",function(p,_){f.push(p)||f._helper.pause(),h&&h(_)}).on("error",function(p){f.emit("error",p)}).on("end",function(){f.push(null)})}n("../utils").inherits(c,s),c.prototype._read=function(){this._helper.resume()},o.exports=c},{"../utils":32,"readable-stream":16}],14:[function(n,o,a){"use strict";o.exports={isNode:typeof Buffer<"u",newBufferFrom:function(s,c){if(Buffer.from&&Buffer.from!==Uint8Array.from)return Buffer.from(s,c);if(typeof s=="number")throw new Error('The "data" argument must not be a number');return new Buffer(s,c)},allocBuffer:function(s){if(Buffer.alloc)return Buffer.alloc(s);var c=new Buffer(s);return c.fill(0),c},isBuffer:function(s){return Buffer.isBuffer(s)},isStream:function(s){return s&&typeof s.on=="function"&&typeof s.pause=="function"&&typeof s.resume=="function"}}},{}],15:[function(n,o,a){"use strict";function s(C,R,V){var G,re=l.getTypeOf(R),N=l.extend(V||{},f);N.date=N.date||new Date,N.compression!==null&&(N.compression=N.compression.toUpperCase()),typeof N.unixPermissions=="string"&&(N.unixPermissions=parseInt(N.unixPermissions,8)),N.unixPermissions&&16384&N.unixPermissions&&(N.dir=!0),N.dosPermissions&&16&N.dosPermissions&&(N.dir=!0),N.dir&&(C=k(C)),N.createFolders&&(G=v(C))&&S.call(this,G,!0);var fe=re==="string"&&N.binary===!1&&N.base64===!1;V&&V.binary!==void 0||(N.binary=!fe),(R instanceof p&&R.uncompressedSize===0||N.dir||!R||R.length===0)&&(N.base64=!1,N.binary=!0,R="",N.compression="STORE",re="string");var ge=null;ge=R instanceof p||R instanceof u?R:w.isNode&&w.isStream(R)?new b(C,R):l.prepareContent(C,R,N.binary,N.optimizedBinaryString,N.base64);var P=new _(C,ge,N);this.files[C]=P}var c=n("./utf8"),l=n("./utils"),u=n("./stream/GenericWorker"),h=n("./stream/StreamHelper"),f=n("./defaults"),p=n("./compressedObject"),_=n("./zipObject"),m=n("./generate"),w=n("./nodejsUtils"),b=n("./nodejs/NodejsStreamInputAdapter"),v=function(C){C.slice(-1)==="/"&&(C=C.substring(0,C.length-1));var R=C.lastIndexOf("/");return 0<R?C.substring(0,R):""},k=function(C){return C.slice(-1)!=="/"&&(C+="/"),C},S=function(C,R){return R=R!==void 0?R:f.createFolders,C=k(C),this.files[C]||s.call(this,C,null,{dir:!0,createFolders:R}),this.files[C]};function I(C){return Object.prototype.toString.call(C)==="[object RegExp]"}o.exports={load:function(){throw new Error("This method has been removed in JSZip 3.0, please check the upgrade guide.")},forEach:function(C){var R,V,G;for(R in this.files)G=this.files[R],(V=R.slice(this.root.length,R.length))&&R.slice(0,this.root.length)===this.root&&C(V,G)},filter:function(C){var R=[];return this.forEach(function(V,G){C(V,G)&&R.push(G)}),R},file:function(C,R,V){if(arguments.length!==1)return C=this.root+C,s.call(this,C,R,V),this;if(I(C)){var G=C;return this.filter(function(N,fe){return!fe.dir&&G.test(N)})}var re=this.files[this.root+C];return re&&!re.dir?re:null},folder:function(C){if(!C)return this;if(I(C))return this.filter(function(re,N){return N.dir&&C.test(re)});var R=this.root+C,V=S.call(this,R),G=this.clone();return G.root=V.name,G},remove:function(C){C=this.root+C;var R=this.files[C];if(R||(C.slice(-1)!=="/"&&(C+="/"),R=this.files[C]),R&&!R.dir)delete this.files[C];else for(var V=this.filter(function(re,N){return N.name.slice(0,C.length)===C}),G=0;G<V.length;G++)delete this.files[V[G].name];return this},generate:function(C){throw new Error("This method has been removed in JSZip 3.0, please check the upgrade guide.")},generateInternalStream:function(C){var R,V={};try{if((V=l.extend(C||{},{streamFiles:!1,compression:"STORE",compressionOptions:null,type:"",platform:"DOS",comment:null,mimeType:"application/zip",encodeFileName:c.utf8encode})).type=V.type.toLowerCase(),V.compression=V.compression.toUpperCase(),V.type==="binarystring"&&(V.type="string"),!V.type)throw new Error("No output type specified.");l.checkSupport(V.type),V.platform!=="darwin"&&V.platform!=="freebsd"&&V.platform!=="linux"&&V.platform!=="sunos"||(V.platform="UNIX"),V.platform==="win32"&&(V.platform="DOS");var G=V.comment||this.comment||"";R=m.generateWorker(this,V,G)}catch(re){(R=new u("error")).error(re)}return new h(R,V.type||"string",V.mimeType)},generateAsync:function(C,R){return this.generateInternalStream(C).accumulate(R)},generateNodeStream:function(C,R){return(C=C||{}).type||(C.type="nodebuffer"),this.generateInternalStream(C).toNodejsStream(R)}}},{"./compressedObject":2,"./defaults":5,"./generate":9,"./nodejs/NodejsStreamInputAdapter":12,"./nodejsUtils":14,"./stream/GenericWorker":28,"./stream/StreamHelper":29,"./utf8":31,"./utils":32,"./zipObject":35}],16:[function(n,o,a){o.exports=n("stream")},{stream:void 0}],17:[function(n,o,a){"use strict";var s=n("./DataReader");function c(l){s.call(this,l);for(var u=0;u<this.data.length;u++)l[u]=255&l[u]}n("../utils").inherits(c,s),c.prototype.byteAt=function(l){return this.data[this.zero+l]},c.prototype.lastIndexOfSignature=function(l){for(var u=l.charCodeAt(0),h=l.charCodeAt(1),f=l.charCodeAt(2),p=l.charCodeAt(3),_=this.length-4;0<=_;--_)if(this.data[_]===u&&this.data[_+1]===h&&this.data[_+2]===f&&this.data[_+3]===p)return _-this.zero;return-1},c.prototype.readAndCheckSignature=function(l){var u=l.charCodeAt(0),h=l.charCodeAt(1),f=l.charCodeAt(2),p=l.charCodeAt(3),_=this.readData(4);return u===_[0]&&h===_[1]&&f===_[2]&&p===_[3]},c.prototype.readData=function(l){if(this.checkOffset(l),l===0)return[];var u=this.data.slice(this.zero+this.index,this.zero+this.index+l);return this.index+=l,u},o.exports=c},{"../utils":32,"./DataReader":18}],18:[function(n,o,a){"use strict";var s=n("../utils");function c(l){this.data=l,this.length=l.length,this.index=0,this.zero=0}c.prototype={checkOffset:function(l){this.checkIndex(this.index+l)},checkIndex:function(l){if(this.length<this.zero+l||l<0)throw new Error("End of data reached (data length = "+this.length+", asked index = "+l+"). Corrupted zip ?")},setIndex:function(l){this.checkIndex(l),this.index=l},skip:function(l){this.setIndex(this.index+l)},byteAt:function(l){},readInt:function(l){var u,h=0;for(this.checkOffset(l),u=this.index+l-1;u>=this.index;u--)h=(h<<8)+this.byteAt(u);return this.index+=l,h},readString:function(l){return s.transformTo("string",this.readData(l))},readData:function(l){},lastIndexOfSignature:function(l){},readAndCheckSignature:function(l){},readDate:function(){var l=this.readInt(4);return new Date(Date.UTC(1980+(l>>25&127),(l>>21&15)-1,l>>16&31,l>>11&31,l>>5&63,(31&l)<<1))}},o.exports=c},{"../utils":32}],19:[function(n,o,a){"use strict";var s=n("./Uint8ArrayReader");function c(l){s.call(this,l)}n("../utils").inherits(c,s),c.prototype.readData=function(l){this.checkOffset(l);var u=this.data.slice(this.zero+this.index,this.zero+this.index+l);return this.index+=l,u},o.exports=c},{"../utils":32,"./Uint8ArrayReader":21}],20:[function(n,o,a){"use strict";var s=n("./DataReader");function c(l){s.call(this,l)}n("../utils").inherits(c,s),c.prototype.byteAt=function(l){return this.data.charCodeAt(this.zero+l)},c.prototype.lastIndexOfSignature=function(l){return this.data.lastIndexOf(l)-this.zero},c.prototype.readAndCheckSignature=function(l){return l===this.readData(4)},c.prototype.readData=function(l){this.checkOffset(l);var u=this.data.slice(this.zero+this.index,this.zero+this.index+l);return this.index+=l,u},o.exports=c},{"../utils":32,"./DataReader":18}],21:[function(n,o,a){"use strict";var s=n("./ArrayReader");function c(l){s.call(this,l)}n("../utils").inherits(c,s),c.prototype.readData=function(l){if(this.checkOffset(l),l===0)return new Uint8Array(0);var u=this.data.subarray(this.zero+this.index,this.zero+this.index+l);return this.index+=l,u},o.exports=c},{"../utils":32,"./ArrayReader":17}],22:[function(n,o,a){"use strict";var s=n("../utils"),c=n("../support"),l=n("./ArrayReader"),u=n("./StringReader"),h=n("./NodeBufferReader"),f=n("./Uint8ArrayReader");o.exports=function(p){var _=s.getTypeOf(p);return s.checkSupport(_),_!=="string"||c.uint8array?_==="nodebuffer"?new h(p):c.uint8array?new f(s.transformTo("uint8array",p)):new l(s.transformTo("array",p)):new u(p)}},{"../support":30,"../utils":32,"./ArrayReader":17,"./NodeBufferReader":19,"./StringReader":20,"./Uint8ArrayReader":21}],23:[function(n,o,a){"use strict";a.LOCAL_FILE_HEADER="PK",a.CENTRAL_FILE_HEADER="PK",a.CENTRAL_DIRECTORY_END="PK",a.ZIP64_CENTRAL_DIRECTORY_LOCATOR="PK\x07",a.ZIP64_CENTRAL_DIRECTORY_END="PK",a.DATA_DESCRIPTOR="PK\x07\b"},{}],24:[function(n,o,a){"use strict";var s=n("./GenericWorker"),c=n("../utils");function l(u){s.call(this,"ConvertWorker to "+u),this.destType=u}c.inherits(l,s),l.prototype.processChunk=function(u){this.push({data:c.transformTo(this.destType,u.data),meta:u.meta})},o.exports=l},{"../utils":32,"./GenericWorker":28}],25:[function(n,o,a){"use strict";var s=n("./GenericWorker"),c=n("../crc32");function l(){s.call(this,"Crc32Probe"),this.withStreamInfo("crc32",0)}n("../utils").inherits(l,s),l.prototype.processChunk=function(u){this.streamInfo.crc32=c(u.data,this.streamInfo.crc32||0),this.push(u)},o.exports=l},{"../crc32":4,"../utils":32,"./GenericWorker":28}],26:[function(n,o,a){"use strict";var s=n("../utils"),c=n("./GenericWorker");function l(u){c.call(this,"DataLengthProbe for "+u),this.propName=u,this.withStreamInfo(u,0)}s.inherits(l,c),l.prototype.processChunk=function(u){if(u){var h=this.streamInfo[this.propName]||0;this.streamInfo[this.propName]=h+u.data.length}c.prototype.processChunk.call(this,u)},o.exports=l},{"../utils":32,"./GenericWorker":28}],27:[function(n,o,a){"use strict";var s=n("../utils"),c=n("./GenericWorker");function l(u){c.call(this,"DataWorker");var h=this;this.dataIsReady=!1,this.index=0,this.max=0,this.data=null,this.type="",this._tickScheduled=!1,u.then(function(f){h.dataIsReady=!0,h.data=f,h.max=f&&f.length||0,h.type=s.getTypeOf(f),h.isPaused||h._tickAndRepeat()},function(f){h.error(f)})}s.inherits(l,c),l.prototype.cleanUp=function(){c.prototype.cleanUp.call(this),this.data=null},l.prototype.resume=function(){return!!c.prototype.resume.call(this)&&(!this._tickScheduled&&this.dataIsReady&&(this._tickScheduled=!0,s.delay(this._tickAndRepeat,[],this)),!0)},l.prototype._tickAndRepeat=function(){this._tickScheduled=!1,this.isPaused||this.isFinished||(this._tick(),this.isFinished||(s.delay(this._tickAndRepeat,[],this),this._tickScheduled=!0))},l.prototype._tick=function(){if(this.isPaused||this.isFinished)return!1;var u=null,h=Math.min(this.max,this.index+16384);if(this.index>=this.max)return this.end();switch(this.type){case"string":u=this.data.substring(this.index,h);break;case"uint8array":u=this.data.subarray(this.index,h);break;case"array":case"nodebuffer":u=this.data.slice(this.index,h)}return this.index=h,this.push({data:u,meta:{percent:this.max?this.index/this.max*100:0}})},o.exports=l},{"../utils":32,"./GenericWorker":28}],28:[function(n,o,a){"use strict";function s(c){this.name=c||"default",this.streamInfo={},this.generatedError=null,this.extraStreamInfo={},this.isPaused=!0,this.isFinished=!1,this.isLocked=!1,this._listeners={data:[],end:[],error:[]},this.previous=null}s.prototype={push:function(c){this.emit("data",c)},end:function(){if(this.isFinished)return!1;this.flush();try{this.emit("end"),this.cleanUp(),this.isFinished=!0}catch(c){this.emit("error",c)}return!0},error:function(c){return!this.isFinished&&(this.isPaused?this.generatedError=c:(this.isFinished=!0,this.emit("error",c),this.previous&&this.previous.error(c),this.cleanUp()),!0)},on:function(c,l){return this._listeners[c].push(l),this},cleanUp:function(){this.streamInfo=this.generatedError=this.extraStreamInfo=null,this._listeners=[]},emit:function(c,l){if(this._listeners[c])for(var u=0;u<this._listeners[c].length;u++)this._listeners[c][u].call(this,l)},pipe:function(c){return c.registerPrevious(this)},registerPrevious:function(c){if(this.isLocked)throw new Error("The stream '"+this+"' has already been used.");this.streamInfo=c.streamInfo,this.mergeStreamInfo(),this.previous=c;var l=this;return c.on("data",function(u){l.processChunk(u)}),c.on("end",function(){l.end()}),c.on("error",function(u){l.error(u)}),this},pause:function(){return!this.isPaused&&!this.isFinished&&(this.isPaused=!0,this.previous&&this.previous.pause(),!0)},resume:function(){if(!this.isPaused||this.isFinished)return!1;var c=this.isPaused=!1;return this.generatedError&&(this.error(this.generatedError),c=!0),this.previous&&this.previous.resume(),!c},flush:function(){},processChunk:function(c){this.push(c)},withStreamInfo:function(c,l){return this.extraStreamInfo[c]=l,this.mergeStreamInfo(),this},mergeStreamInfo:function(){for(var c in this.extraStreamInfo)this.extraStreamInfo.hasOwnProperty(c)&&(this.streamInfo[c]=this.extraStreamInfo[c])},lock:function(){if(this.isLocked)throw new Error("The stream '"+this+"' has already been used.");this.isLocked=!0,this.previous&&this.previous.lock()},toString:function(){var c="Worker "+this.name;return this.previous?this.previous+" -> "+c:c}},o.exports=s},{}],29:[function(n,o,a){"use strict";var s=n("../utils"),c=n("./ConvertWorker"),l=n("./GenericWorker"),u=n("../base64"),h=n("../support"),f=n("../external"),p=null;if(h.nodestream)try{p=n("../nodejs/NodejsStreamOutputAdapter")}catch{}function _(w,b){return new f.Promise(function(v,k){var S=[],I=w._internalType,C=w._outputType,R=w._mimeType;w.on("data",function(V,G){S.push(V),b&&b(G)}).on("error",function(V){S=[],k(V)}).on("end",function(){try{v((function(V,G,re){switch(V){case"blob":return s.newBlob(s.transformTo("arraybuffer",G),re);case"base64":return u.encode(G);default:return s.transformTo(V,G)}})(C,(function(V,G){var re,N=0,fe=null,ge=0;for(re=0;re<G.length;re++)ge+=G[re].length;switch(V){case"string":return G.join("");case"array":return Array.prototype.concat.apply([],G);case"uint8array":for(fe=new Uint8Array(ge),re=0;re<G.length;re++)fe.set(G[re],N),N+=G[re].length;return fe;case"nodebuffer":return Buffer.concat(G);default:throw new Error("concat : unsupported type '"+V+"'")}})(I,S),R))}catch(V){k(V)}S=[]}).resume()})}function m(w,b,v){var k=b;switch(b){case"blob":case"arraybuffer":k="uint8array";break;case"base64":k="string"}try{this._internalType=k,this._outputType=b,this._mimeType=v,s.checkSupport(k),this._worker=w.pipe(new c(k)),w.lock()}catch(S){this._worker=new l("error"),this._worker.error(S)}}m.prototype={accumulate:function(w){return _(this,w)},on:function(w,b){var v=this;return w==="data"?this._worker.on(w,function(k){b.call(v,k.data,k.meta)}):this._worker.on(w,function(){s.delay(b,arguments,v)}),this},resume:function(){return s.delay(this._worker.resume,[],this._worker),this},pause:function(){return this._worker.pause(),this},toNodejsStream:function(w){if(s.checkSupport("nodestream"),this._outputType!=="nodebuffer")throw new Error(this._outputType+" is not supported by this method");return new p(this,{objectMode:this._outputType!=="nodebuffer"},w)}},o.exports=m},{"../base64":1,"../external":6,"../nodejs/NodejsStreamOutputAdapter":13,"../support":30,"../utils":32,"./ConvertWorker":24,"./GenericWorker":28}],30:[function(n,o,a){"use strict";if(a.base64=!0,a.array=!0,a.string=!0,a.arraybuffer=typeof ArrayBuffer<"u"&&typeof Uint8Array<"u",a.nodebuffer=typeof Buffer<"u",a.uint8array=typeof Uint8Array<"u",typeof ArrayBuffer>"u")a.blob=!1;else{var s=new ArrayBuffer(0);try{a.blob=new Blob([s],{type:"application/zip"}).size===0}catch{try{var c=new(self.BlobBuilder||self.WebKitBlobBuilder||self.MozBlobBuilder||self.MSBlobBuilder);c.append(s),a.blob=c.getBlob("application/zip").size===0}catch{a.blob=!1}}}try{a.nodestream=!!n("readable-stream").Readable}catch{a.nodestream=!1}},{"readable-stream":16}],31:[function(n,o,a){"use strict";for(var s=n("./utils"),c=n("./support"),l=n("./nodejsUtils"),u=n("./stream/GenericWorker"),h=new Array(256),f=0;f<256;f++)h[f]=252<=f?6:248<=f?5:240<=f?4:224<=f?3:192<=f?2:1;h[254]=h[254]=1;function p(){u.call(this,"utf-8 decode"),this.leftOver=null}function _(){u.call(this,"utf-8 encode")}a.utf8encode=function(m){return c.nodebuffer?l.newBufferFrom(m,"utf-8"):(function(w){var b,v,k,S,I,C=w.length,R=0;for(S=0;S<C;S++)(64512&(v=w.charCodeAt(S)))==55296&&S+1<C&&(64512&(k=w.charCodeAt(S+1)))==56320&&(v=65536+(v-55296<<10)+(k-56320),S++),R+=v<128?1:v<2048?2:v<65536?3:4;for(b=c.uint8array?new Uint8Array(R):new Array(R),S=I=0;I<R;S++)(64512&(v=w.charCodeAt(S)))==55296&&S+1<C&&(64512&(k=w.charCodeAt(S+1)))==56320&&(v=65536+(v-55296<<10)+(k-56320),S++),v<128?b[I++]=v:(v<2048?b[I++]=192|v>>>6:(v<65536?b[I++]=224|v>>>12:(b[I++]=240|v>>>18,b[I++]=128|v>>>12&63),b[I++]=128|v>>>6&63),b[I++]=128|63&v);return b})(m)},a.utf8decode=function(m){return c.nodebuffer?s.transformTo("nodebuffer",m).toString("utf-8"):(function(w){var b,v,k,S,I=w.length,C=new Array(2*I);for(b=v=0;b<I;)if((k=w[b++])<128)C[v++]=k;else if(4<(S=h[k]))C[v++]=65533,b+=S-1;else{for(k&=S===2?31:S===3?15:7;1<S&&b<I;)k=k<<6|63&w[b++],S--;1<S?C[v++]=65533:k<65536?C[v++]=k:(k-=65536,C[v++]=55296|k>>10&1023,C[v++]=56320|1023&k)}return C.length!==v&&(C.subarray?C=C.subarray(0,v):C.length=v),s.applyFromCharCode(C)})(m=s.transformTo(c.uint8array?"uint8array":"array",m))},s.inherits(p,u),p.prototype.processChunk=function(m){var w=s.transformTo(c.uint8array?"uint8array":"array",m.data);if(this.leftOver&&this.leftOver.length){if(c.uint8array){var b=w;(w=new Uint8Array(b.length+this.leftOver.length)).set(this.leftOver,0),w.set(b,this.leftOver.length)}else w=this.leftOver.concat(w);this.leftOver=null}var v=(function(S,I){var C;for((I=I||S.length)>S.length&&(I=S.length),C=I-1;0<=C&&(192&S[C])==128;)C--;return C<0||C===0?I:C+h[S[C]]>I?C:I})(w),k=w;v!==w.length&&(c.uint8array?(k=w.subarray(0,v),this.leftOver=w.subarray(v,w.length)):(k=w.slice(0,v),this.leftOver=w.slice(v,w.length))),this.push({data:a.utf8decode(k),meta:m.meta})},p.prototype.flush=function(){this.leftOver&&this.leftOver.length&&(this.push({data:a.utf8decode(this.leftOver),meta:{}}),this.leftOver=null)},a.Utf8DecodeWorker=p,s.inherits(_,u),_.prototype.processChunk=function(m){this.push({data:a.utf8encode(m.data),meta:m.meta})},a.Utf8EncodeWorker=_},{"./nodejsUtils":14,"./stream/GenericWorker":28,"./support":30,"./utils":32}],32:[function(n,o,a){"use strict";var s=n("./support"),c=n("./base64"),l=n("./nodejsUtils"),u=n("set-immediate-shim"),h=n("./external");function f(v){return v}function p(v,k){for(var S=0;S<v.length;++S)k[S]=255&v.charCodeAt(S);return k}a.newBlob=function(v,k){a.checkSupport("blob");try{return new Blob([v],{type:k})}catch{try{var S=new(self.BlobBuilder||self.WebKitBlobBuilder||self.MozBlobBuilder||self.MSBlobBuilder);return S.append(v),S.getBlob(k)}catch{throw new Error("Bug : can't construct the Blob.")}}};var _={stringifyByChunk:function(v,k,S){var I=[],C=0,R=v.length;if(R<=S)return String.fromCharCode.apply(null,v);for(;C<R;)k==="array"||k==="nodebuffer"?I.push(String.fromCharCode.apply(null,v.slice(C,Math.min(C+S,R)))):I.push(String.fromCharCode.apply(null,v.subarray(C,Math.min(C+S,R)))),C+=S;return I.join("")},stringifyByChar:function(v){for(var k="",S=0;S<v.length;S++)k+=String.fromCharCode(v[S]);return k},applyCanBeUsed:{uint8array:(function(){try{return s.uint8array&&String.fromCharCode.apply(null,new Uint8Array(1)).length===1}catch{return!1}})(),nodebuffer:(function(){try{return s.nodebuffer&&String.fromCharCode.apply(null,l.allocBuffer(1)).length===1}catch{return!1}})()}};function m(v){var k=65536,S=a.getTypeOf(v),I=!0;if(S==="uint8array"?I=_.applyCanBeUsed.uint8array:S==="nodebuffer"&&(I=_.applyCanBeUsed.nodebuffer),I)for(;1<k;)try{return _.stringifyByChunk(v,S,k)}catch{k=Math.floor(k/2)}return _.stringifyByChar(v)}function w(v,k){for(var S=0;S<v.length;S++)k[S]=v[S];return k}a.applyFromCharCode=m;var b={};b.string={string:f,array:function(v){return p(v,new Array(v.length))},arraybuffer:function(v){return b.string.uint8array(v).buffer},uint8array:function(v){return p(v,new Uint8Array(v.length))},nodebuffer:function(v){return p(v,l.allocBuffer(v.length))}},b.array={string:m,array:f,arraybuffer:function(v){return new Uint8Array(v).buffer},uint8array:function(v){return new Uint8Array(v)},nodebuffer:function(v){return l.newBufferFrom(v)}},b.arraybuffer={string:function(v){return m(new Uint8Array(v))},array:function(v){return w(new Uint8Array(v),new Array(v.byteLength))},arraybuffer:f,uint8array:function(v){return new Uint8Array(v)},nodebuffer:function(v){return l.newBufferFrom(new Uint8Array(v))}},b.uint8array={string:m,array:function(v){return w(v,new Array(v.length))},arraybuffer:function(v){return v.buffer},uint8array:f,nodebuffer:function(v){return l.newBufferFrom(v)}},b.nodebuffer={string:m,array:function(v){return w(v,new Array(v.length))},arraybuffer:function(v){return b.nodebuffer.uint8array(v).buffer},uint8array:function(v){return w(v,new Uint8Array(v.length))},nodebuffer:f},a.transformTo=function(v,k){return k=k||"",v?(a.checkSupport(v),b[a.getTypeOf(k)][v](k)):k},a.resolve=function(v){for(var k=v.split("/"),S=[],I=0;I<k.length;I++){var C=k[I];C==="."||C===""&&I!==0&&I!==k.length-1||(C===".."?S.pop():S.push(C))}return S.join("/")},a.getTypeOf=function(v){return typeof v=="string"?"string":Object.prototype.toString.call(v)==="[object Array]"?"array":s.nodebuffer&&l.isBuffer(v)?"nodebuffer":s.uint8array&&v instanceof Uint8Array?"uint8array":s.arraybuffer&&v instanceof ArrayBuffer?"arraybuffer":void 0},a.checkSupport=function(v){if(!s[v.toLowerCase()])throw new Error(v+" is not supported by this platform")},a.MAX_VALUE_16BITS=65535,a.MAX_VALUE_32BITS=-1,a.pretty=function(v){var k,S,I="";for(S=0;S<(v||"").length;S++)I+="\\x"+((k=v.charCodeAt(S))<16?"0":"")+k.toString(16).toUpperCase();return I},a.delay=function(v,k,S){u(function(){v.apply(S||null,k||[])})},a.inherits=function(v,k){function S(){}S.prototype=k.prototype,v.prototype=new S},a.extend=function(){var v,k,S={};for(v=0;v<arguments.length;v++)for(k in arguments[v])arguments[v].hasOwnProperty(k)&&S[k]===void 0&&(S[k]=arguments[v][k]);return S},a.prepareContent=function(v,k,S,I,C){return h.Promise.resolve(k).then(function(R){return s.blob&&(R instanceof Blob||["[object File]","[object Blob]"].indexOf(Object.prototype.toString.call(R))!==-1)&&typeof FileReader<"u"?new h.Promise(function(V,G){var re=new FileReader;re.onload=function(N){V(N.target.result)},re.onerror=function(N){G(N.target.error)},re.readAsArrayBuffer(R)}):R}).then(function(R){var V=a.getTypeOf(R);return V?(V==="arraybuffer"?R=a.transformTo("uint8array",R):V==="string"&&(C?R=c.decode(R):S&&I!==!0&&(R=(function(G){return p(G,s.uint8array?new Uint8Array(G.length):new Array(G.length))})(R))),R):h.Promise.reject(new Error("Can't read the data of '"+v+"'. Is it in a supported JavaScript type (String, Blob, ArrayBuffer, etc) ?"))})}},{"./base64":1,"./external":6,"./nodejsUtils":14,"./support":30,"set-immediate-shim":54}],33:[function(n,o,a){"use strict";var s=n("./reader/readerFor"),c=n("./utils"),l=n("./signature"),u=n("./zipEntry"),h=(n("./utf8"),n("./support"));function f(p){this.files=[],this.loadOptions=p}f.prototype={checkSignature:function(p){if(!this.reader.readAndCheckSignature(p)){this.reader.index-=4;var _=this.reader.readString(4);throw new Error("Corrupted zip or bug: unexpected signature ("+c.pretty(_)+", expected "+c.pretty(p)+")")}},isSignature:function(p,_){var m=this.reader.index;this.reader.setIndex(p);var w=this.reader.readString(4)===_;return this.reader.setIndex(m),w},readBlockEndOfCentral:function(){this.diskNumber=this.reader.readInt(2),this.diskWithCentralDirStart=this.reader.readInt(2),this.centralDirRecordsOnThisDisk=this.reader.readInt(2),this.centralDirRecords=this.reader.readInt(2),this.centralDirSize=this.reader.readInt(4),this.centralDirOffset=this.reader.readInt(4),this.zipCommentLength=this.reader.readInt(2);var p=this.reader.readData(this.zipCommentLength),_=h.uint8array?"uint8array":"array",m=c.transformTo(_,p);this.zipComment=this.loadOptions.decodeFileName(m)},readBlockZip64EndOfCentral:function(){this.zip64EndOfCentralSize=this.reader.readInt(8),this.reader.skip(4),this.diskNumber=this.reader.readInt(4),this.diskWithCentralDirStart=this.reader.readInt(4),this.centralDirRecordsOnThisDisk=this.reader.readInt(8),this.centralDirRecords=this.reader.readInt(8),this.centralDirSize=this.reader.readInt(8),this.centralDirOffset=this.reader.readInt(8),this.zip64ExtensibleData={};for(var p,_,m,w=this.zip64EndOfCentralSize-44;0<w;)p=this.reader.readInt(2),_=this.reader.readInt(4),m=this.reader.readData(_),this.zip64ExtensibleData[p]={id:p,length:_,value:m}},readBlockZip64EndOfCentralLocator:function(){if(this.diskWithZip64CentralDirStart=this.reader.readInt(4),this.relativeOffsetEndOfZip64CentralDir=this.reader.readInt(8),this.disksCount=this.reader.readInt(4),1<this.disksCount)throw new Error("Multi-volumes zip are not supported")},readLocalFiles:function(){for(var p=0,_;p<this.files.length;p++)_=this.files[p],this.reader.setIndex(_.localHeaderOffset),this.checkSignature(l.LOCAL_FILE_HEADER),_.readLocalPart(this.reader),_.handleUTF8(),_.processAttributes()},readCentralDir:function(){var p;for(this.reader.setIndex(this.centralDirOffset);this.reader.readAndCheckSignature(l.CENTRAL_FILE_HEADER);)(p=new u({zip64:this.zip64},this.loadOptions)).readCentralPart(this.reader),this.files.push(p);if(this.centralDirRecords!==this.files.length&&this.centralDirRecords!==0&&this.files.length===0)throw new Error("Corrupted zip or bug: expected "+this.centralDirRecords+" records in central dir, got "+this.files.length)},readEndOfCentral:function(){var p=this.reader.lastIndexOfSignature(l.CENTRAL_DIRECTORY_END);if(p<0)throw this.isSignature(0,l.LOCAL_FILE_HEADER)?new Error("Corrupted zip: can't find end of central directory"):new Error("Can't find end of central directory : is this a zip file ? If it is, see https://stuk.github.io/jszip/documentation/howto/read_zip.html");this.reader.setIndex(p);var _=p;if(this.checkSignature(l.CENTRAL_DIRECTORY_END),this.readBlockEndOfCentral(),this.diskNumber===c.MAX_VALUE_16BITS||this.diskWithCentralDirStart===c.MAX_VALUE_16BITS||this.centralDirRecordsOnThisDisk===c.MAX_VALUE_16BITS||this.centralDirRecords===c.MAX_VALUE_16BITS||this.centralDirSize===c.MAX_VALUE_32BITS||this.centralDirOffset===c.MAX_VALUE_32BITS){if(this.zip64=!0,(p=this.reader.lastIndexOfSignature(l.ZIP64_CENTRAL_DIRECTORY_LOCATOR))<0)throw new Error("Corrupted zip: can't find the ZIP64 end of central directory locator");if(this.reader.setIndex(p),this.checkSignature(l.ZIP64_CENTRAL_DIRECTORY_LOCATOR),this.readBlockZip64EndOfCentralLocator(),!this.isSignature(this.relativeOffsetEndOfZip64CentralDir,l.ZIP64_CENTRAL_DIRECTORY_END)&&(this.relativeOffsetEndOfZip64CentralDir=this.reader.lastIndexOfSignature(l.ZIP64_CENTRAL_DIRECTORY_END),this.relativeOffsetEndOfZip64CentralDir<0))throw new Error("Corrupted zip: can't find the ZIP64 end of central directory");this.reader.setIndex(this.relativeOffsetEndOfZip64CentralDir),this.checkSignature(l.ZIP64_CENTRAL_DIRECTORY_END),this.readBlockZip64EndOfCentral()}var m=this.centralDirOffset+this.centralDirSize;this.zip64&&(m+=20,m+=12+this.zip64EndOfCentralSize);var w=_-m;if(0<w)this.isSignature(_,l.CENTRAL_FILE_HEADER)||(this.reader.zero=w);else if(w<0)throw new Error("Corrupted zip: missing "+Math.abs(w)+" bytes.")},prepareReader:function(p){this.reader=s(p)},load:function(p){this.prepareReader(p),this.readEndOfCentral(),this.readCentralDir(),this.readLocalFiles()}},o.exports=f},{"./reader/readerFor":22,"./signature":23,"./support":30,"./utf8":31,"./utils":32,"./zipEntry":34}],34:[function(n,o,a){"use strict";var s=n("./reader/readerFor"),c=n("./utils"),l=n("./compressedObject"),u=n("./crc32"),h=n("./utf8"),f=n("./compressions"),p=n("./support");function _(m,w){this.options=m,this.loadOptions=w}_.prototype={isEncrypted:function(){return(1&this.bitFlag)==1},useUTF8:function(){return(2048&this.bitFlag)==2048},readLocalPart:function(m){var w,b;if(m.skip(22),this.fileNameLength=m.readInt(2),b=m.readInt(2),this.fileName=m.readData(this.fileNameLength),m.skip(b),this.compressedSize===-1||this.uncompressedSize===-1)throw new Error("Bug or corrupted zip : didn't get enough information from the central directory (compressedSize === -1 || uncompressedSize === -1)");if((w=(function(v){for(var k in f)if(f.hasOwnProperty(k)&&f[k].magic===v)return f[k];return null})(this.compressionMethod))===null)throw new Error("Corrupted zip : compression "+c.pretty(this.compressionMethod)+" unknown (inner file : "+c.transformTo("string",this.fileName)+")");this.decompressed=new l(this.compressedSize,this.uncompressedSize,this.crc32,w,m.readData(this.compressedSize))},readCentralPart:function(m){this.versionMadeBy=m.readInt(2),m.skip(2),this.bitFlag=m.readInt(2),this.compressionMethod=m.readString(2),this.date=m.readDate(),this.crc32=m.readInt(4),this.compressedSize=m.readInt(4),this.uncompressedSize=m.readInt(4);var w=m.readInt(2);if(this.extraFieldsLength=m.readInt(2),this.fileCommentLength=m.readInt(2),this.diskNumberStart=m.readInt(2),this.internalFileAttributes=m.readInt(2),this.externalFileAttributes=m.readInt(4),this.localHeaderOffset=m.readInt(4),this.isEncrypted())throw new Error("Encrypted zip are not supported");m.skip(w),this.readExtraFields(m),this.parseZIP64ExtraField(m),this.fileComment=m.readData(this.fileCommentLength)},processAttributes:function(){this.unixPermissions=null,this.dosPermissions=null;var m=this.versionMadeBy>>8;this.dir=!!(16&this.externalFileAttributes),m==0&&(this.dosPermissions=63&this.externalFileAttributes),m==3&&(this.unixPermissions=this.externalFileAttributes>>16&65535),this.dir||this.fileNameStr.slice(-1)!=="/"||(this.dir=!0)},parseZIP64ExtraField:function(m){if(this.extraFields[1]){var w=s(this.extraFields[1].value);this.uncompressedSize===c.MAX_VALUE_32BITS&&(this.uncompressedSize=w.readInt(8)),this.compressedSize===c.MAX_VALUE_32BITS&&(this.compressedSize=w.readInt(8)),this.localHeaderOffset===c.MAX_VALUE_32BITS&&(this.localHeaderOffset=w.readInt(8)),this.diskNumberStart===c.MAX_VALUE_32BITS&&(this.diskNumberStart=w.readInt(4))}},readExtraFields:function(m){var w,b,v,k=m.index+this.extraFieldsLength;for(this.extraFields||(this.extraFields={});m.index+4<k;)w=m.readInt(2),b=m.readInt(2),v=m.readData(b),this.extraFields[w]={id:w,length:b,value:v};m.setIndex(k)},handleUTF8:function(){var m=p.uint8array?"uint8array":"array";if(this.useUTF8())this.fileNameStr=h.utf8decode(this.fileName),this.fileCommentStr=h.utf8decode(this.fileComment);else{var w=this.findExtraFieldUnicodePath();if(w!==null)this.fileNameStr=w;else{var b=c.transformTo(m,this.fileName);this.fileNameStr=this.loadOptions.decodeFileName(b)}var v=this.findExtraFieldUnicodeComment();if(v!==null)this.fileCommentStr=v;else{var k=c.transformTo(m,this.fileComment);this.fileCommentStr=this.loadOptions.decodeFileName(k)}}},findExtraFieldUnicodePath:function(){var m=this.extraFields[28789];if(m){var w=s(m.value);return w.readInt(1)!==1||u(this.fileName)!==w.readInt(4)?null:h.utf8decode(w.readData(m.length-5))}return null},findExtraFieldUnicodeComment:function(){var m=this.extraFields[25461];if(m){var w=s(m.value);return w.readInt(1)!==1||u(this.fileComment)!==w.readInt(4)?null:h.utf8decode(w.readData(m.length-5))}return null}},o.exports=_},{"./compressedObject":2,"./compressions":3,"./crc32":4,"./reader/readerFor":22,"./support":30,"./utf8":31,"./utils":32}],35:[function(n,o,a){"use strict";function s(w,b,v){this.name=w,this.dir=v.dir,this.date=v.date,this.comment=v.comment,this.unixPermissions=v.unixPermissions,this.dosPermissions=v.dosPermissions,this._data=b,this._dataBinary=v.binary,this.options={compression:v.compression,compressionOptions:v.compressionOptions}}var c=n("./stream/StreamHelper"),l=n("./stream/DataWorker"),u=n("./utf8"),h=n("./compressedObject"),f=n("./stream/GenericWorker");s.prototype={internalStream:function(w){var b=null,v="string";try{if(!w)throw new Error("No output type specified.");var k=(v=w.toLowerCase())==="string"||v==="text";v!=="binarystring"&&v!=="text"||(v="string"),b=this._decompressWorker();var S=!this._dataBinary;S&&!k&&(b=b.pipe(new u.Utf8EncodeWorker)),!S&&k&&(b=b.pipe(new u.Utf8DecodeWorker))}catch(I){(b=new f("error")).error(I)}return new c(b,v,"")},async:function(w,b){return this.internalStream(w).accumulate(b)},nodeStream:function(w,b){return this.internalStream(w||"nodebuffer").toNodejsStream(b)},_compressWorker:function(w,b){if(this._data instanceof h&&this._data.compression.magic===w.magic)return this._data.getCompressedWorker();var v=this._decompressWorker();return this._dataBinary||(v=v.pipe(new u.Utf8EncodeWorker)),h.createWorkerFrom(v,w,b)},_decompressWorker:function(){return this._data instanceof h?this._data.getContentWorker():this._data instanceof f?this._data:new l(this._data)}};for(var p=["asText","asBinary","asNodeBuffer","asUint8Array","asArrayBuffer"],_=function(){throw new Error("This method has been removed in JSZip 3.0, please check the upgrade guide.")},m=0;m<p.length;m++)s.prototype[p[m]]=_;o.exports=s},{"./compressedObject":2,"./stream/DataWorker":27,"./stream/GenericWorker":28,"./stream/StreamHelper":29,"./utf8":31}],36:[function(n,o,a){(function(s){"use strict";var c,l,u=s.MutationObserver||s.WebKitMutationObserver;if(u){var h=0,f=new u(w),p=s.document.createTextNode("");f.observe(p,{characterData:!0}),c=function(){p.data=h=++h%2}}else if(s.setImmediate||s.MessageChannel===void 0)c="document"in s&&"onreadystatechange"in s.document.createElement("script")?function(){var b=s.document.createElement("script");b.onreadystatechange=function(){w(),b.onreadystatechange=null,b.parentNode.removeChild(b),b=null},s.document.documentElement.appendChild(b)}:function(){setTimeout(w,0)};else{var _=new s.MessageChannel;_.port1.onmessage=w,c=function(){_.port2.postMessage(0)}}var m=[];function w(){var b,v;l=!0;for(var k=m.length;k;){for(v=m,m=[],b=-1;++b<k;)v[b]();k=m.length}l=!1}o.exports=function(b){m.push(b)!==1||l||c()}}).call(this,typeof global<"u"?global:typeof self<"u"?self:typeof window<"u"?window:{})},{}],37:[function(n,o,a){"use strict";var s=n("immediate");function c(){}var l={},u=["REJECTED"],h=["FULFILLED"],f=["PENDING"];function p(k){if(typeof k!="function")throw new TypeError("resolver must be a function");this.state=f,this.queue=[],this.outcome=void 0,k!==c&&b(this,k)}function _(k,S,I){this.promise=k,typeof S=="function"&&(this.onFulfilled=S,this.callFulfilled=this.otherCallFulfilled),typeof I=="function"&&(this.onRejected=I,this.callRejected=this.otherCallRejected)}function m(k,S,I){s(function(){var C;try{C=S(I)}catch(R){return l.reject(k,R)}C===k?l.reject(k,new TypeError("Cannot resolve promise with itself")):l.resolve(k,C)})}function w(k){var S=k&&k.then;if(k&&(typeof k=="object"||typeof k=="function")&&typeof S=="function")return function(){S.apply(k,arguments)}}function b(k,S){var I=!1;function C(G){I||(I=!0,l.reject(k,G))}function R(G){I||(I=!0,l.resolve(k,G))}var V=v(function(){S(R,C)});V.status==="error"&&C(V.value)}function v(k,S){var I={};try{I.value=k(S),I.status="success"}catch(C){I.status="error",I.value=C}return I}(o.exports=p).prototype.finally=function(k){if(typeof k!="function")return this;var S=this.constructor;return this.then(function(I){return S.resolve(k()).then(function(){return I})},function(I){return S.resolve(k()).then(function(){throw I})})},p.prototype.catch=function(k){return this.then(null,k)},p.prototype.then=function(k,S){if(typeof k!="function"&&this.state===h||typeof S!="function"&&this.state===u)return this;var I=new this.constructor(c);return this.state!==f?m(I,this.state===h?k:S,this.outcome):this.queue.push(new _(I,k,S)),I},_.prototype.callFulfilled=function(k){l.resolve(this.promise,k)},_.prototype.otherCallFulfilled=function(k){m(this.promise,this.onFulfilled,k)},_.prototype.callRejected=function(k){l.reject(this.promise,k)},_.prototype.otherCallRejected=function(k){m(this.promise,this.onRejected,k)},l.resolve=function(k,S){var I=v(w,S);if(I.status==="error")return l.reject(k,I.value);var C=I.value;if(C)b(k,C);else{k.state=h,k.outcome=S;for(var R=-1,V=k.queue.length;++R<V;)k.queue[R].callFulfilled(S)}return k},l.reject=function(k,S){k.state=u,k.outcome=S;for(var I=-1,C=k.queue.length;++I<C;)k.queue[I].callRejected(S);return k},p.resolve=function(k){return k instanceof this?k:l.resolve(new this(c),k)},p.reject=function(k){var S=new this(c);return l.reject(S,k)},p.all=function(k){var S=this;if(Object.prototype.toString.call(k)!=="[object Array]")return this.reject(new TypeError("must be an array"));var I=k.length,C=!1;if(!I)return this.resolve([]);for(var R=new Array(I),V=0,G=-1,re=new this(c);++G<I;)N(k[G],G);return re;function N(fe,ge){S.resolve(fe).then(function(P){R[ge]=P,++V!==I||C||(C=!0,l.resolve(re,R))},function(P){C||(C=!0,l.reject(re,P))})}},p.race=function(k){var S=this;if(Object.prototype.toString.call(k)!=="[object Array]")return this.reject(new TypeError("must be an array"));var I=k.length,C=!1;if(!I)return this.resolve([]);for(var R=-1,V=new this(c);++R<I;)G=k[R],S.resolve(G).then(function(re){C||(C=!0,l.resolve(V,re))},function(re){C||(C=!0,l.reject(V,re))});var G;return V}},{immediate:36}],38:[function(n,o,a){"use strict";var s={};(0,n("./lib/utils/common").assign)(s,n("./lib/deflate"),n("./lib/inflate"),n("./lib/zlib/constants")),o.exports=s},{"./lib/deflate":39,"./lib/inflate":40,"./lib/utils/common":41,"./lib/zlib/constants":44}],39:[function(n,o,a){"use strict";var s=n("./zlib/deflate"),c=n("./utils/common"),l=n("./utils/strings"),u=n("./zlib/messages"),h=n("./zlib/zstream"),f=Object.prototype.toString,p=0,_=-1,m=0,w=8;function b(k){if(!(this instanceof b))return new b(k);this.options=c.assign({level:_,method:w,chunkSize:16384,windowBits:15,memLevel:8,strategy:m,to:""},k||{});var S=this.options;S.raw&&0<S.windowBits?S.windowBits=-S.windowBits:S.gzip&&0<S.windowBits&&S.windowBits<16&&(S.windowBits+=16),this.err=0,this.msg="",this.ended=!1,this.chunks=[],this.strm=new h,this.strm.avail_out=0;var I=s.deflateInit2(this.strm,S.level,S.method,S.windowBits,S.memLevel,S.strategy);if(I!==p)throw new Error(u[I]);if(S.header&&s.deflateSetHeader(this.strm,S.header),S.dictionary){var C=typeof S.dictionary=="string"?l.string2buf(S.dictionary):f.call(S.dictionary)==="[object ArrayBuffer]"?new Uint8Array(S.dictionary):S.dictionary;if((I=s.deflateSetDictionary(this.strm,C))!==p)throw new Error(u[I]);this._dict_set=!0}}function v(k,S){var I=new b(S);if(I.push(k,!0),I.err)throw I.msg||u[I.err];return I.result}b.prototype.push=function(k,S){var I,C,R=this.strm,V=this.options.chunkSize;if(this.ended)return!1;C=S===~~S?S:S===!0?4:0,typeof k=="string"?R.input=l.string2buf(k):f.call(k)==="[object ArrayBuffer]"?R.input=new Uint8Array(k):R.input=k,R.next_in=0,R.avail_in=R.input.length;do{if(R.avail_out===0&&(R.output=new c.Buf8(V),R.next_out=0,R.avail_out=V),(I=s.deflate(R,C))!==1&&I!==p)return this.onEnd(I),!(this.ended=!0);R.avail_out!==0&&(R.avail_in!==0||C!==4&&C!==2)||(this.options.to==="string"?this.onData(l.buf2binstring(c.shrinkBuf(R.output,R.next_out))):this.onData(c.shrinkBuf(R.output,R.next_out)))}while((0<R.avail_in||R.avail_out===0)&&I!==1);return C===4?(I=s.deflateEnd(this.strm),this.onEnd(I),this.ended=!0,I===p):C!==2||(this.onEnd(p),!(R.avail_out=0))},b.prototype.onData=function(k){this.chunks.push(k)},b.prototype.onEnd=function(k){k===p&&(this.options.to==="string"?this.result=this.chunks.join(""):this.result=c.flattenChunks(this.chunks)),this.chunks=[],this.err=k,this.msg=this.strm.msg},a.Deflate=b,a.deflate=v,a.deflateRaw=function(k,S){return(S=S||{}).raw=!0,v(k,S)},a.gzip=function(k,S){return(S=S||{}).gzip=!0,v(k,S)}},{"./utils/common":41,"./utils/strings":42,"./zlib/deflate":46,"./zlib/messages":51,"./zlib/zstream":53}],40:[function(n,o,a){"use strict";var s=n("./zlib/inflate"),c=n("./utils/common"),l=n("./utils/strings"),u=n("./zlib/constants"),h=n("./zlib/messages"),f=n("./zlib/zstream"),p=n("./zlib/gzheader"),_=Object.prototype.toString;function m(b){if(!(this instanceof m))return new m(b);this.options=c.assign({chunkSize:16384,windowBits:0,to:""},b||{});var v=this.options;v.raw&&0<=v.windowBits&&v.windowBits<16&&(v.windowBits=-v.windowBits,v.windowBits===0&&(v.windowBits=-15)),!(0<=v.windowBits&&v.windowBits<16)||b&&b.windowBits||(v.windowBits+=32),15<v.windowBits&&v.windowBits<48&&(15&v.windowBits)==0&&(v.windowBits|=15),this.err=0,this.msg="",this.ended=!1,this.chunks=[],this.strm=new f,this.strm.avail_out=0;var k=s.inflateInit2(this.strm,v.windowBits);if(k!==u.Z_OK)throw new Error(h[k]);this.header=new p,s.inflateGetHeader(this.strm,this.header)}function w(b,v){var k=new m(v);if(k.push(b,!0),k.err)throw k.msg||h[k.err];return k.result}m.prototype.push=function(b,v){var k,S,I,C,R,V,G=this.strm,re=this.options.chunkSize,N=this.options.dictionary,fe=!1;if(this.ended)return!1;S=v===~~v?v:v===!0?u.Z_FINISH:u.Z_NO_FLUSH,typeof b=="string"?G.input=l.binstring2buf(b):_.call(b)==="[object ArrayBuffer]"?G.input=new Uint8Array(b):G.input=b,G.next_in=0,G.avail_in=G.input.length;do{if(G.avail_out===0&&(G.output=new c.Buf8(re),G.next_out=0,G.avail_out=re),(k=s.inflate(G,u.Z_NO_FLUSH))===u.Z_NEED_DICT&&N&&(V=typeof N=="string"?l.string2buf(N):_.call(N)==="[object ArrayBuffer]"?new Uint8Array(N):N,k=s.inflateSetDictionary(this.strm,V)),k===u.Z_BUF_ERROR&&fe===!0&&(k=u.Z_OK,fe=!1),k!==u.Z_STREAM_END&&k!==u.Z_OK)return this.onEnd(k),!(this.ended=!0);G.next_out&&(G.avail_out!==0&&k!==u.Z_STREAM_END&&(G.avail_in!==0||S!==u.Z_FINISH&&S!==u.Z_SYNC_FLUSH)||(this.options.to==="string"?(I=l.utf8border(G.output,G.next_out),C=G.next_out-I,R=l.buf2string(G.output,I),G.next_out=C,G.avail_out=re-C,C&&c.arraySet(G.output,G.output,I,C,0),this.onData(R)):this.onData(c.shrinkBuf(G.output,G.next_out)))),G.avail_in===0&&G.avail_out===0&&(fe=!0)}while((0<G.avail_in||G.avail_out===0)&&k!==u.Z_STREAM_END);return k===u.Z_STREAM_END&&(S=u.Z_FINISH),S===u.Z_FINISH?(k=s.inflateEnd(this.strm),this.onEnd(k),this.ended=!0,k===u.Z_OK):S!==u.Z_SYNC_FLUSH||(this.onEnd(u.Z_OK),!(G.avail_out=0))},m.prototype.onData=function(b){this.chunks.push(b)},m.prototype.onEnd=function(b){b===u.Z_OK&&(this.options.to==="string"?this.result=this.chunks.join(""):this.result=c.flattenChunks(this.chunks)),this.chunks=[],this.err=b,this.msg=this.strm.msg},a.Inflate=m,a.inflate=w,a.inflateRaw=function(b,v){return(v=v||{}).raw=!0,w(b,v)},a.ungzip=w},{"./utils/common":41,"./utils/strings":42,"./zlib/constants":44,"./zlib/gzheader":47,"./zlib/inflate":49,"./zlib/messages":51,"./zlib/zstream":53}],41:[function(n,o,a){"use strict";var s=typeof Uint8Array<"u"&&typeof Uint16Array<"u"&&typeof Int32Array<"u";a.assign=function(u){for(var h=Array.prototype.slice.call(arguments,1);h.length;){var f=h.shift();if(f){if(typeof f!="object")throw new TypeError(f+"must be non-object");for(var p in f)f.hasOwnProperty(p)&&(u[p]=f[p])}}return u},a.shrinkBuf=function(u,h){return u.length===h?u:u.subarray?u.subarray(0,h):(u.length=h,u)};var c={arraySet:function(u,h,f,p,_){if(h.subarray&&u.subarray)u.set(h.subarray(f,f+p),_);else for(var m=0;m<p;m++)u[_+m]=h[f+m]},flattenChunks:function(u){for(var h=p=0,f=u.length,p,_,m,w;h<f;h++)p+=u[h].length;for(w=new Uint8Array(p),h=_=0,f=u.length;h<f;h++)m=u[h],w.set(m,_),_+=m.length;return w}},l={arraySet:function(u,h,f,p,_){for(var m=0;m<p;m++)u[_+m]=h[f+m]},flattenChunks:function(u){return[].concat.apply([],u)}};a.setTyped=function(u){u?(a.Buf8=Uint8Array,a.Buf16=Uint16Array,a.Buf32=Int32Array,a.assign(a,c)):(a.Buf8=Array,a.Buf16=Array,a.Buf32=Array,a.assign(a,l))},a.setTyped(s)},{}],42:[function(n,o,a){"use strict";var s=n("./common"),c=!0,l=!0;try{String.fromCharCode.apply(null,[0])}catch{c=!1}try{String.fromCharCode.apply(null,new Uint8Array(1))}catch{l=!1}for(var u=new s.Buf8(256),h=0;h<256;h++)u[h]=252<=h?6:248<=h?5:240<=h?4:224<=h?3:192<=h?2:1;function f(p,_){if(_<65537&&(p.subarray&&l||!p.subarray&&c))return String.fromCharCode.apply(null,s.shrinkBuf(p,_));for(var m="",w=0;w<_;w++)m+=String.fromCharCode(p[w]);return m}u[254]=u[254]=1,a.string2buf=function(p){var _,m,w,b,v,k=p.length,S=0;for(b=0;b<k;b++)(64512&(m=p.charCodeAt(b)))==55296&&b+1<k&&(64512&(w=p.charCodeAt(b+1)))==56320&&(m=65536+(m-55296<<10)+(w-56320),b++),S+=m<128?1:m<2048?2:m<65536?3:4;for(_=new s.Buf8(S),b=v=0;v<S;b++)(64512&(m=p.charCodeAt(b)))==55296&&b+1<k&&(64512&(w=p.charCodeAt(b+1)))==56320&&(m=65536+(m-55296<<10)+(w-56320),b++),m<128?_[v++]=m:(m<2048?_[v++]=192|m>>>6:(m<65536?_[v++]=224|m>>>12:(_[v++]=240|m>>>18,_[v++]=128|m>>>12&63),_[v++]=128|m>>>6&63),_[v++]=128|63&m);return _},a.buf2binstring=function(p){return f(p,p.length)},a.binstring2buf=function(p){for(var _=new s.Buf8(p.length),m=0,w=_.length;m<w;m++)_[m]=p.charCodeAt(m);return _},a.buf2string=function(p,_){var m,w,b,v,k=_||p.length,S=new Array(2*k);for(m=w=0;m<k;)if((b=p[m++])<128)S[w++]=b;else if(4<(v=u[b]))S[w++]=65533,m+=v-1;else{for(b&=v===2?31:v===3?15:7;1<v&&m<k;)b=b<<6|63&p[m++],v--;1<v?S[w++]=65533:b<65536?S[w++]=b:(b-=65536,S[w++]=55296|b>>10&1023,S[w++]=56320|1023&b)}return f(S,w)},a.utf8border=function(p,_){var m;for((_=_||p.length)>p.length&&(_=p.length),m=_-1;0<=m&&(192&p[m])==128;)m--;return m<0||m===0?_:m+u[p[m]]>_?m:_}},{"./common":41}],43:[function(n,o,a){"use strict";o.exports=function(s,c,l,u){for(var h=65535&s|0,f=s>>>16&65535|0,p=0;l!==0;){for(l-=p=2e3<l?2e3:l;f=f+(h=h+c[u++]|0)|0,--p;);h%=65521,f%=65521}return h|f<<16|0}},{}],44:[function(n,o,a){"use strict";o.exports={Z_NO_FLUSH:0,Z_PARTIAL_FLUSH:1,Z_SYNC_FLUSH:2,Z_FULL_FLUSH:3,Z_FINISH:4,Z_BLOCK:5,Z_TREES:6,Z_OK:0,Z_STREAM_END:1,Z_NEED_DICT:2,Z_ERRNO:-1,Z_STREAM_ERROR:-2,Z_DATA_ERROR:-3,Z_BUF_ERROR:-5,Z_NO_COMPRESSION:0,Z_BEST_SPEED:1,Z_BEST_COMPRESSION:9,Z_DEFAULT_COMPRESSION:-1,Z_FILTERED:1,Z_HUFFMAN_ONLY:2,Z_RLE:3,Z_FIXED:4,Z_DEFAULT_STRATEGY:0,Z_BINARY:0,Z_TEXT:1,Z_UNKNOWN:2,Z_DEFLATED:8}},{}],45:[function(n,o,a){"use strict";var s=(function(){for(var c,l=[],u=0;u<256;u++){c=u;for(var h=0;h<8;h++)c=1&c?3988292384^c>>>1:c>>>1;l[u]=c}return l})();o.exports=function(c,l,u,h){var f=s,p=h+u;c^=-1;for(var _=h;_<p;_++)c=c>>>8^f[255&(c^l[_])];return-1^c}},{}],46:[function(n,o,a){"use strict";var s,c=n("../utils/common"),l=n("./trees"),u=n("./adler32"),h=n("./crc32"),f=n("./messages"),p=0,_=4,m=0,w=-2,b=-1,v=4,k=2,S=8,I=9,C=286,R=30,V=19,G=2*C+1,re=15,N=3,fe=258,ge=fe+N+1,P=42,Y=113,x=1,J=2,Ae=3,ce=4;function Re(y,ne){return y.msg=f[ne],ne}function ae(y){return(y<<1)-(4<y?9:0)}function Ee(y){for(var ne=y.length;0<=--ne;)y[ne]=0}function q(y){var ne=y.state,Z=ne.pending;Z>y.avail_out&&(Z=y.avail_out),Z!==0&&(c.arraySet(y.output,ne.pending_buf,ne.pending_out,Z,y.next_out),y.next_out+=Z,ne.pending_out+=Z,y.total_out+=Z,y.avail_out-=Z,ne.pending-=Z,ne.pending===0&&(ne.pending_out=0))}function U(y,ne){l._tr_flush_block(y,0<=y.block_start?y.block_start:-1,y.strstart-y.block_start,ne),y.block_start=y.strstart,q(y.strm)}function _e(y,ne){y.pending_buf[y.pending++]=ne}function pe(y,ne){y.pending_buf[y.pending++]=ne>>>8&255,y.pending_buf[y.pending++]=255&ne}function he(y,ne){var Z,T,O=y.max_chain_length,z=y.strstart,ie=y.prev_length,se=y.nice_match,F=y.strstart>y.w_size-ge?y.strstart-(y.w_size-ge):0,de=y.window,me=y.w_mask,ue=y.prev,Me=y.strstart+fe,Xe=de[z+ie-1],qe=de[z+ie];y.prev_length>=y.good_match&&(O>>=2),se>y.lookahead&&(se=y.lookahead);do if(de[(Z=ne)+ie]===qe&&de[Z+ie-1]===Xe&&de[Z]===de[z]&&de[++Z]===de[z+1]){z+=2,Z++;do;while(de[++z]===de[++Z]&&de[++z]===de[++Z]&&de[++z]===de[++Z]&&de[++z]===de[++Z]&&de[++z]===de[++Z]&&de[++z]===de[++Z]&&de[++z]===de[++Z]&&de[++z]===de[++Z]&&z<Me);if(T=fe-(Me-z),z=Me-fe,ie<T){if(y.match_start=ne,se<=(ie=T))break;Xe=de[z+ie-1],qe=de[z+ie]}}while((ne=ue[ne&me])>F&&--O!=0);return ie<=y.lookahead?ie:y.lookahead}function ot(y){var ne,Z,T,O,z,ie,se,F,de,me,ue=y.w_size;do{if(O=y.window_size-y.lookahead-y.strstart,y.strstart>=ue+(ue-ge)){for(c.arraySet(y.window,y.window,ue,ue,0),y.match_start-=ue,y.strstart-=ue,y.block_start-=ue,ne=Z=y.hash_size;T=y.head[--ne],y.head[ne]=ue<=T?T-ue:0,--Z;);for(ne=Z=ue;T=y.prev[--ne],y.prev[ne]=ue<=T?T-ue:0,--Z;);O+=ue}if(y.strm.avail_in===0)break;if(ie=y.strm,se=y.window,F=y.strstart+y.lookahead,de=O,me=void 0,me=ie.avail_in,de<me&&(me=de),Z=me===0?0:(ie.avail_in-=me,c.arraySet(se,ie.input,ie.next_in,me,F),ie.state.wrap===1?ie.adler=u(ie.adler,se,me,F):ie.state.wrap===2&&(ie.adler=h(ie.adler,se,me,F)),ie.next_in+=me,ie.total_in+=me,me),y.lookahead+=Z,y.lookahead+y.insert>=N)for(z=y.strstart-y.insert,y.ins_h=y.window[z],y.ins_h=(y.ins_h<<y.hash_shift^y.window[z+1])&y.hash_mask;y.insert&&(y.ins_h=(y.ins_h<<y.hash_shift^y.window[z+N-1])&y.hash_mask,y.prev[z&y.w_mask]=y.head[y.ins_h],y.head[y.ins_h]=z,z++,y.insert--,!(y.lookahead+y.insert<N)););}while(y.lookahead<ge&&y.strm.avail_in!==0)}function ht(y,ne){for(var Z,T;;){if(y.lookahead<ge){if(ot(y),y.lookahead<ge&&ne===p)return x;if(y.lookahead===0)break}if(Z=0,y.lookahead>=N&&(y.ins_h=(y.ins_h<<y.hash_shift^y.window[y.strstart+N-1])&y.hash_mask,Z=y.prev[y.strstart&y.w_mask]=y.head[y.ins_h],y.head[y.ins_h]=y.strstart),Z!==0&&y.strstart-Z<=y.w_size-ge&&(y.match_length=he(y,Z)),y.match_length>=N)if(T=l._tr_tally(y,y.strstart-y.match_start,y.match_length-N),y.lookahead-=y.match_length,y.match_length<=y.max_lazy_match&&y.lookahead>=N){for(y.match_length--;y.strstart++,y.ins_h=(y.ins_h<<y.hash_shift^y.window[y.strstart+N-1])&y.hash_mask,Z=y.prev[y.strstart&y.w_mask]=y.head[y.ins_h],y.head[y.ins_h]=y.strstart,--y.match_length!=0;);y.strstart++}else y.strstart+=y.match_length,y.match_length=0,y.ins_h=y.window[y.strstart],y.ins_h=(y.ins_h<<y.hash_shift^y.window[y.strstart+1])&y.hash_mask;else T=l._tr_tally(y,0,y.window[y.strstart]),y.lookahead--,y.strstart++;if(T&&(U(y,!1),y.strm.avail_out===0))return x}return y.insert=y.strstart<N-1?y.strstart:N-1,ne===_?(U(y,!0),y.strm.avail_out===0?Ae:ce):y.last_lit&&(U(y,!1),y.strm.avail_out===0)?x:J}function Ge(y,ne){for(var Z,T,O;;){if(y.lookahead<ge){if(ot(y),y.lookahead<ge&&ne===p)return x;if(y.lookahead===0)break}if(Z=0,y.lookahead>=N&&(y.ins_h=(y.ins_h<<y.hash_shift^y.window[y.strstart+N-1])&y.hash_mask,Z=y.prev[y.strstart&y.w_mask]=y.head[y.ins_h],y.head[y.ins_h]=y.strstart),y.prev_length=y.match_length,y.prev_match=y.match_start,y.match_length=N-1,Z!==0&&y.prev_length<y.max_lazy_match&&y.strstart-Z<=y.w_size-ge&&(y.match_length=he(y,Z),y.match_length<=5&&(y.strategy===1||y.match_length===N&&4096<y.strstart-y.match_start)&&(y.match_length=N-1)),y.prev_length>=N&&y.match_length<=y.prev_length){for(O=y.strstart+y.lookahead-N,T=l._tr_tally(y,y.strstart-1-y.prev_match,y.prev_length-N),y.lookahead-=y.prev_length-1,y.prev_length-=2;++y.strstart<=O&&(y.ins_h=(y.ins_h<<y.hash_shift^y.window[y.strstart+N-1])&y.hash_mask,Z=y.prev[y.strstart&y.w_mask]=y.head[y.ins_h],y.head[y.ins_h]=y.strstart),--y.prev_length!=0;);if(y.match_available=0,y.match_length=N-1,y.strstart++,T&&(U(y,!1),y.strm.avail_out===0))return x}else if(y.match_available){if((T=l._tr_tally(y,0,y.window[y.strstart-1]))&&U(y,!1),y.strstart++,y.lookahead--,y.strm.avail_out===0)return x}else y.match_available=1,y.strstart++,y.lookahead--}return y.match_available&&(T=l._tr_tally(y,0,y.window[y.strstart-1]),y.match_available=0),y.insert=y.strstart<N-1?y.strstart:N-1,ne===_?(U(y,!0),y.strm.avail_out===0?Ae:ce):y.last_lit&&(U(y,!1),y.strm.avail_out===0)?x:J}function Ze(y,ne,Z,T,O){this.good_length=y,this.max_lazy=ne,this.nice_length=Z,this.max_chain=T,this.func=O}function vt(){this.strm=null,this.status=0,this.pending_buf=null,this.pending_buf_size=0,this.pending_out=0,this.pending=0,this.wrap=0,this.gzhead=null,this.gzindex=0,this.method=S,this.last_flush=-1,this.w_size=0,this.w_bits=0,this.w_mask=0,this.window=null,this.window_size=0,this.prev=null,this.head=null,this.ins_h=0,this.hash_size=0,this.hash_bits=0,this.hash_mask=0,this.hash_shift=0,this.block_start=0,this.match_length=0,this.prev_match=0,this.match_available=0,this.strstart=0,this.match_start=0,this.lookahead=0,this.prev_length=0,this.max_chain_length=0,this.max_lazy_match=0,this.level=0,this.strategy=0,this.good_match=0,this.nice_match=0,this.dyn_ltree=new c.Buf16(2*G),this.dyn_dtree=new c.Buf16(2*(2*R+1)),this.bl_tree=new c.Buf16(2*(2*V+1)),Ee(this.dyn_ltree),Ee(this.dyn_dtree),Ee(this.bl_tree),this.l_desc=null,this.d_desc=null,this.bl_desc=null,this.bl_count=new c.Buf16(re+1),this.heap=new c.Buf16(2*C+1),Ee(this.heap),this.heap_len=0,this.heap_max=0,this.depth=new c.Buf16(2*C+1),Ee(this.depth),this.l_buf=0,this.lit_bufsize=0,this.last_lit=0,this.d_buf=0,this.opt_len=0,this.static_len=0,this.matches=0,this.insert=0,this.bi_buf=0,this.bi_valid=0}function it(y){var ne;return y&&y.state?(y.total_in=y.total_out=0,y.data_type=k,(ne=y.state).pending=0,ne.pending_out=0,ne.wrap<0&&(ne.wrap=-ne.wrap),ne.status=ne.wrap?P:Y,y.adler=ne.wrap===2?0:1,ne.last_flush=p,l._tr_init(ne),m):Re(y,w)}function Tr(y){var ne=it(y);return ne===m&&(function(Z){Z.window_size=2*Z.w_size,Ee(Z.head),Z.max_lazy_match=s[Z.level].max_lazy,Z.good_match=s[Z.level].good_length,Z.nice_match=s[Z.level].nice_length,Z.max_chain_length=s[Z.level].max_chain,Z.strstart=0,Z.block_start=0,Z.lookahead=0,Z.insert=0,Z.match_length=Z.prev_length=N-1,Z.match_available=0,Z.ins_h=0})(y.state),ne}function qt(y,ne,Z,T,O,z){if(!y)return w;var ie=1;if(ne===b&&(ne=6),T<0?(ie=0,T=-T):15<T&&(ie=2,T-=16),O<1||I<O||Z!==S||T<8||15<T||ne<0||9<ne||z<0||v<z)return Re(y,w);T===8&&(T=9);var se=new vt;return(y.state=se).strm=y,se.wrap=ie,se.gzhead=null,se.w_bits=T,se.w_size=1<<se.w_bits,se.w_mask=se.w_size-1,se.hash_bits=O+7,se.hash_size=1<<se.hash_bits,se.hash_mask=se.hash_size-1,se.hash_shift=~~((se.hash_bits+N-1)/N),se.window=new c.Buf8(2*se.w_size),se.head=new c.Buf16(se.hash_size),se.prev=new c.Buf16(se.w_size),se.lit_bufsize=1<<O+6,se.pending_buf_size=4*se.lit_bufsize,se.pending_buf=new c.Buf8(se.pending_buf_size),se.d_buf=1*se.lit_bufsize,se.l_buf=3*se.lit_bufsize,se.level=ne,se.strategy=z,se.method=Z,Tr(y)}s=[new Ze(0,0,0,0,function(y,ne){var Z=65535;for(Z>y.pending_buf_size-5&&(Z=y.pending_buf_size-5);;){if(y.lookahead<=1){if(ot(y),y.lookahead===0&&ne===p)return x;if(y.lookahead===0)break}y.strstart+=y.lookahead,y.lookahead=0;var T=y.block_start+Z;if((y.strstart===0||y.strstart>=T)&&(y.lookahead=y.strstart-T,y.strstart=T,U(y,!1),y.strm.avail_out===0)||y.strstart-y.block_start>=y.w_size-ge&&(U(y,!1),y.strm.avail_out===0))return x}return y.insert=0,ne===_?(U(y,!0),y.strm.avail_out===0?Ae:ce):(y.strstart>y.block_start&&(U(y,!1),y.strm.avail_out),x)}),new Ze(4,4,8,4,ht),new Ze(4,5,16,8,ht),new Ze(4,6,32,32,ht),new Ze(4,4,16,16,Ge),new Ze(8,16,32,32,Ge),new Ze(8,16,128,128,Ge),new Ze(8,32,128,256,Ge),new Ze(32,128,258,1024,Ge),new Ze(32,258,258,4096,Ge)],a.deflateInit=function(y,ne){return qt(y,ne,S,15,8,0)},a.deflateInit2=qt,a.deflateReset=Tr,a.deflateResetKeep=it,a.deflateSetHeader=function(y,ne){return y&&y.state?y.state.wrap!==2?w:(y.state.gzhead=ne,m):w},a.deflate=function(y,ne){var Z,T,O,z;if(!y||!y.state||5<ne||ne<0)return y?Re(y,w):w;if(T=y.state,!y.output||!y.input&&y.avail_in!==0||T.status===666&&ne!==_)return Re(y,y.avail_out===0?-5:w);if(T.strm=y,Z=T.last_flush,T.last_flush=ne,T.status===P)if(T.wrap===2)y.adler=0,_e(T,31),_e(T,139),_e(T,8),T.gzhead?(_e(T,(T.gzhead.text?1:0)+(T.gzhead.hcrc?2:0)+(T.gzhead.extra?4:0)+(T.gzhead.name?8:0)+(T.gzhead.comment?16:0)),_e(T,255&T.gzhead.time),_e(T,T.gzhead.time>>8&255),_e(T,T.gzhead.time>>16&255),_e(T,T.gzhead.time>>24&255),_e(T,T.level===9?2:2<=T.strategy||T.level<2?4:0),_e(T,255&T.gzhead.os),T.gzhead.extra&&T.gzhead.extra.length&&(_e(T,255&T.gzhead.extra.length),_e(T,T.gzhead.extra.length>>8&255)),T.gzhead.hcrc&&(y.adler=h(y.adler,T.pending_buf,T.pending,0)),T.gzindex=0,T.status=69):(_e(T,0),_e(T,0),_e(T,0),_e(T,0),_e(T,0),_e(T,T.level===9?2:2<=T.strategy||T.level<2?4:0),_e(T,3),T.status=Y);else{var ie=S+(T.w_bits-8<<4)<<8;ie|=(2<=T.strategy||T.level<2?0:T.level<6?1:T.level===6?2:3)<<6,T.strstart!==0&&(ie|=32),ie+=31-ie%31,T.status=Y,pe(T,ie),T.strstart!==0&&(pe(T,y.adler>>>16),pe(T,65535&y.adler)),y.adler=1}if(T.status===69)if(T.gzhead.extra){for(O=T.pending;T.gzindex<(65535&T.gzhead.extra.length)&&(T.pending!==T.pending_buf_size||(T.gzhead.hcrc&&T.pending>O&&(y.adler=h(y.adler,T.pending_buf,T.pending-O,O)),q(y),O=T.pending,T.pending!==T.pending_buf_size));)_e(T,255&T.gzhead.extra[T.gzindex]),T.gzindex++;T.gzhead.hcrc&&T.pending>O&&(y.adler=h(y.adler,T.pending_buf,T.pending-O,O)),T.gzindex===T.gzhead.extra.length&&(T.gzindex=0,T.status=73)}else T.status=73;if(T.status===73)if(T.gzhead.name){O=T.pending;do{if(T.pending===T.pending_buf_size&&(T.gzhead.hcrc&&T.pending>O&&(y.adler=h(y.adler,T.pending_buf,T.pending-O,O)),q(y),O=T.pending,T.pending===T.pending_buf_size)){z=1;break}z=T.gzindex<T.gzhead.name.length?255&T.gzhead.name.charCodeAt(T.gzindex++):0,_e(T,z)}while(z!==0);T.gzhead.hcrc&&T.pending>O&&(y.adler=h(y.adler,T.pending_buf,T.pending-O,O)),z===0&&(T.gzindex=0,T.status=91)}else T.status=91;if(T.status===91)if(T.gzhead.comment){O=T.pending;do{if(T.pending===T.pending_buf_size&&(T.gzhead.hcrc&&T.pending>O&&(y.adler=h(y.adler,T.pending_buf,T.pending-O,O)),q(y),O=T.pending,T.pending===T.pending_buf_size)){z=1;break}z=T.gzindex<T.gzhead.comment.length?255&T.gzhead.comment.charCodeAt(T.gzindex++):0,_e(T,z)}while(z!==0);T.gzhead.hcrc&&T.pending>O&&(y.adler=h(y.adler,T.pending_buf,T.pending-O,O)),z===0&&(T.status=103)}else T.status=103;if(T.status===103&&(T.gzhead.hcrc?(T.pending+2>T.pending_buf_size&&q(y),T.pending+2<=T.pending_buf_size&&(_e(T,255&y.adler),_e(T,y.adler>>8&255),y.adler=0,T.status=Y)):T.status=Y),T.pending!==0){if(q(y),y.avail_out===0)return T.last_flush=-1,m}else if(y.avail_in===0&&ae(ne)<=ae(Z)&&ne!==_)return Re(y,-5);if(T.status===666&&y.avail_in!==0)return Re(y,-5);if(y.avail_in!==0||T.lookahead!==0||ne!==p&&T.status!==666){var se=T.strategy===2?(function(F,de){for(var me;;){if(F.lookahead===0&&(ot(F),F.lookahead===0)){if(de===p)return x;break}if(F.match_length=0,me=l._tr_tally(F,0,F.window[F.strstart]),F.lookahead--,F.strstart++,me&&(U(F,!1),F.strm.avail_out===0))return x}return F.insert=0,de===_?(U(F,!0),F.strm.avail_out===0?Ae:ce):F.last_lit&&(U(F,!1),F.strm.avail_out===0)?x:J})(T,ne):T.strategy===3?(function(F,de){for(var me,ue,Me,Xe,qe=F.window;;){if(F.lookahead<=fe){if(ot(F),F.lookahead<=fe&&de===p)return x;if(F.lookahead===0)break}if(F.match_length=0,F.lookahead>=N&&0<F.strstart&&(ue=qe[Me=F.strstart-1])===qe[++Me]&&ue===qe[++Me]&&ue===qe[++Me]){Xe=F.strstart+fe;do;while(ue===qe[++Me]&&ue===qe[++Me]&&ue===qe[++Me]&&ue===qe[++Me]&&ue===qe[++Me]&&ue===qe[++Me]&&ue===qe[++Me]&&ue===qe[++Me]&&Me<Xe);F.match_length=fe-(Xe-Me),F.match_length>F.lookahead&&(F.match_length=F.lookahead)}if(F.match_length>=N?(me=l._tr_tally(F,1,F.match_length-N),F.lookahead-=F.match_length,F.strstart+=F.match_length,F.match_length=0):(me=l._tr_tally(F,0,F.window[F.strstart]),F.lookahead--,F.strstart++),me&&(U(F,!1),F.strm.avail_out===0))return x}return F.insert=0,de===_?(U(F,!0),F.strm.avail_out===0?Ae:ce):F.last_lit&&(U(F,!1),F.strm.avail_out===0)?x:J})(T,ne):s[T.level].func(T,ne);if(se!==Ae&&se!==ce||(T.status=666),se===x||se===Ae)return y.avail_out===0&&(T.last_flush=-1),m;if(se===J&&(ne===1?l._tr_align(T):ne!==5&&(l._tr_stored_block(T,0,0,!1),ne===3&&(Ee(T.head),T.lookahead===0&&(T.strstart=0,T.block_start=0,T.insert=0))),q(y),y.avail_out===0))return T.last_flush=-1,m}return ne!==_?m:T.wrap<=0?1:(T.wrap===2?(_e(T,255&y.adler),_e(T,y.adler>>8&255),_e(T,y.adler>>16&255),_e(T,y.adler>>24&255),_e(T,255&y.total_in),_e(T,y.total_in>>8&255),_e(T,y.total_in>>16&255),_e(T,y.total_in>>24&255)):(pe(T,y.adler>>>16),pe(T,65535&y.adler)),q(y),0<T.wrap&&(T.wrap=-T.wrap),T.pending!==0?m:1)},a.deflateEnd=function(y){var ne;return y&&y.state?(ne=y.state.status)!==P&&ne!==69&&ne!==73&&ne!==91&&ne!==103&&ne!==Y&&ne!==666?Re(y,w):(y.state=null,ne===Y?Re(y,-3):m):w},a.deflateSetDictionary=function(y,ne){var Z,T,O,z,ie,se,F,de,me=ne.length;if(!y||!y.state||(z=(Z=y.state).wrap)===2||z===1&&Z.status!==P||Z.lookahead)return w;for(z===1&&(y.adler=u(y.adler,ne,me,0)),Z.wrap=0,me>=Z.w_size&&(z===0&&(Ee(Z.head),Z.strstart=0,Z.block_start=0,Z.insert=0),de=new c.Buf8(Z.w_size),c.arraySet(de,ne,me-Z.w_size,Z.w_size,0),ne=de,me=Z.w_size),ie=y.avail_in,se=y.next_in,F=y.input,y.avail_in=me,y.next_in=0,y.input=ne,ot(Z);Z.lookahead>=N;){for(T=Z.strstart,O=Z.lookahead-(N-1);Z.ins_h=(Z.ins_h<<Z.hash_shift^Z.window[T+N-1])&Z.hash_mask,Z.prev[T&Z.w_mask]=Z.head[Z.ins_h],Z.head[Z.ins_h]=T,T++,--O;);Z.strstart=T,Z.lookahead=N-1,ot(Z)}return Z.strstart+=Z.lookahead,Z.block_start=Z.strstart,Z.insert=Z.lookahead,Z.lookahead=0,Z.match_length=Z.prev_length=N-1,Z.match_available=0,y.next_in=se,y.input=F,y.avail_in=ie,Z.wrap=z,m},a.deflateInfo="pako deflate (from Nodeca project)"},{"../utils/common":41,"./adler32":43,"./crc32":45,"./messages":51,"./trees":52}],47:[function(n,o,a){"use strict";o.exports=function(){this.text=0,this.time=0,this.xflags=0,this.os=0,this.extra=null,this.extra_len=0,this.name="",this.comment="",this.hcrc=0,this.done=!1}},{}],48:[function(n,o,a){"use strict";o.exports=function(s,c){var l=s.state,u=s.next_in,h,f,p,_,m,w,b,v,k,S,I,C,R,V,G,re,N,fe,ge,P,Y,x=s.input,J;h=u+(s.avail_in-5),f=s.next_out,J=s.output,p=f-(c-s.avail_out),_=f+(s.avail_out-257),m=l.dmax,w=l.wsize,b=l.whave,v=l.wnext,k=l.window,S=l.hold,I=l.bits,C=l.lencode,R=l.distcode,V=(1<<l.lenbits)-1,G=(1<<l.distbits)-1;e:do{I<15&&(S+=x[u++]<<I,I+=8,S+=x[u++]<<I,I+=8),re=C[S&V];t:for(;;){if(S>>>=N=re>>>24,I-=N,(N=re>>>16&255)===0)J[f++]=65535&re;else{if(!(16&N)){if((64&N)==0){re=C[(65535&re)+(S&(1<<N)-1)];continue t}if(32&N){l.mode=12;break e}s.msg="invalid literal/length code",l.mode=30;break e}fe=65535&re,(N&=15)&&(I<N&&(S+=x[u++]<<I,I+=8),fe+=S&(1<<N)-1,S>>>=N,I-=N),I<15&&(S+=x[u++]<<I,I+=8,S+=x[u++]<<I,I+=8),re=R[S&G];r:for(;;){if(S>>>=N=re>>>24,I-=N,!(16&(N=re>>>16&255))){if((64&N)==0){re=R[(65535&re)+(S&(1<<N)-1)];continue r}s.msg="invalid distance code",l.mode=30;break e}if(ge=65535&re,I<(N&=15)&&(S+=x[u++]<<I,(I+=8)<N&&(S+=x[u++]<<I,I+=8)),m<(ge+=S&(1<<N)-1)){s.msg="invalid distance too far back",l.mode=30;break e}if(S>>>=N,I-=N,(N=f-p)<ge){if(b<(N=ge-N)&&l.sane){s.msg="invalid distance too far back",l.mode=30;break e}if(Y=k,(P=0)===v){if(P+=w-N,N<fe){for(fe-=N;J[f++]=k[P++],--N;);P=f-ge,Y=J}}else if(v<N){if(P+=w+v-N,(N-=v)<fe){for(fe-=N;J[f++]=k[P++],--N;);if(P=0,v<fe){for(fe-=N=v;J[f++]=k[P++],--N;);P=f-ge,Y=J}}}else if(P+=v-N,N<fe){for(fe-=N;J[f++]=k[P++],--N;);P=f-ge,Y=J}for(;2<fe;)J[f++]=Y[P++],J[f++]=Y[P++],J[f++]=Y[P++],fe-=3;fe&&(J[f++]=Y[P++],1<fe&&(J[f++]=Y[P++]))}else{for(P=f-ge;J[f++]=J[P++],J[f++]=J[P++],J[f++]=J[P++],2<(fe-=3););fe&&(J[f++]=J[P++],1<fe&&(J[f++]=J[P++]))}break}}break}}while(u<h&&f<_);u-=fe=I>>3,S&=(1<<(I-=fe<<3))-1,s.next_in=u,s.next_out=f,s.avail_in=u<h?h-u+5:5-(u-h),s.avail_out=f<_?_-f+257:257-(f-_),l.hold=S,l.bits=I}},{}],49:[function(n,o,a){"use strict";var s=n("../utils/common"),c=n("./adler32"),l=n("./crc32"),u=n("./inffast"),h=n("./inftrees"),f=1,p=2,_=0,m=-2,w=1,b=852,v=592;function k(P){return(P>>>24&255)+(P>>>8&65280)+((65280&P)<<8)+((255&P)<<24)}function S(){this.mode=0,this.last=!1,this.wrap=0,this.havedict=!1,this.flags=0,this.dmax=0,this.check=0,this.total=0,this.head=null,this.wbits=0,this.wsize=0,this.whave=0,this.wnext=0,this.window=null,this.hold=0,this.bits=0,this.length=0,this.offset=0,this.extra=0,this.lencode=null,this.distcode=null,this.lenbits=0,this.distbits=0,this.ncode=0,this.nlen=0,this.ndist=0,this.have=0,this.next=null,this.lens=new s.Buf16(320),this.work=new s.Buf16(288),this.lendyn=null,this.distdyn=null,this.sane=0,this.back=0,this.was=0}function I(P){var Y;return P&&P.state?(Y=P.state,P.total_in=P.total_out=Y.total=0,P.msg="",Y.wrap&&(P.adler=1&Y.wrap),Y.mode=w,Y.last=0,Y.havedict=0,Y.dmax=32768,Y.head=null,Y.hold=0,Y.bits=0,Y.lencode=Y.lendyn=new s.Buf32(b),Y.distcode=Y.distdyn=new s.Buf32(v),Y.sane=1,Y.back=-1,_):m}function C(P){var Y;return P&&P.state?((Y=P.state).wsize=0,Y.whave=0,Y.wnext=0,I(P)):m}function R(P,Y){var x,J;return P&&P.state?(J=P.state,Y<0?(x=0,Y=-Y):(x=1+(Y>>4),Y<48&&(Y&=15)),Y&&(Y<8||15<Y)?m:(J.window!==null&&J.wbits!==Y&&(J.window=null),J.wrap=x,J.wbits=Y,C(P))):m}function V(P,Y){var x,J;return P?(J=new S,(P.state=J).window=null,(x=R(P,Y))!==_&&(P.state=null),x):m}var G,re,N=!0;function fe(P){if(N){var Y;for(G=new s.Buf32(512),re=new s.Buf32(32),Y=0;Y<144;)P.lens[Y++]=8;for(;Y<256;)P.lens[Y++]=9;for(;Y<280;)P.lens[Y++]=7;for(;Y<288;)P.lens[Y++]=8;for(h(f,P.lens,0,288,G,0,P.work,{bits:9}),Y=0;Y<32;)P.lens[Y++]=5;h(p,P.lens,0,32,re,0,P.work,{bits:5}),N=!1}P.lencode=G,P.lenbits=9,P.distcode=re,P.distbits=5}function ge(P,Y,x,J){var Ae,ce=P.state;return ce.window===null&&(ce.wsize=1<<ce.wbits,ce.wnext=0,ce.whave=0,ce.window=new s.Buf8(ce.wsize)),J>=ce.wsize?(s.arraySet(ce.window,Y,x-ce.wsize,ce.wsize,0),ce.wnext=0,ce.whave=ce.wsize):(J<(Ae=ce.wsize-ce.wnext)&&(Ae=J),s.arraySet(ce.window,Y,x-J,Ae,ce.wnext),(J-=Ae)?(s.arraySet(ce.window,Y,x-J,J,0),ce.wnext=J,ce.whave=ce.wsize):(ce.wnext+=Ae,ce.wnext===ce.wsize&&(ce.wnext=0),ce.whave<ce.wsize&&(ce.whave+=Ae))),0}a.inflateReset=C,a.inflateReset2=R,a.inflateResetKeep=I,a.inflateInit=function(P){return V(P,15)},a.inflateInit2=V,a.inflate=function(P,Y){var x,J,Ae,ce,Re,ae,Ee,q,U,_e,pe,he,ot,ht,Ge,Ze,vt,it,Tr,qt,y,ne,Z,T,O=0,z=new s.Buf8(4),ie=[16,17,18,0,8,7,9,6,10,5,11,4,12,3,13,2,14,1,15];if(!P||!P.state||!P.output||!P.input&&P.avail_in!==0)return m;(x=P.state).mode===12&&(x.mode=13),Re=P.next_out,Ae=P.output,Ee=P.avail_out,ce=P.next_in,J=P.input,ae=P.avail_in,q=x.hold,U=x.bits,_e=ae,pe=Ee,ne=_;e:for(;;)switch(x.mode){case w:if(x.wrap===0){x.mode=13;break}for(;U<16;){if(ae===0)break e;ae--,q+=J[ce++]<<U,U+=8}if(2&x.wrap&&q===35615){z[x.check=0]=255&q,z[1]=q>>>8&255,x.check=l(x.check,z,2,0),U=q=0,x.mode=2;break}if(x.flags=0,x.head&&(x.head.done=!1),!(1&x.wrap)||(((255&q)<<8)+(q>>8))%31){P.msg="incorrect header check",x.mode=30;break}if((15&q)!=8){P.msg="unknown compression method",x.mode=30;break}if(U-=4,y=8+(15&(q>>>=4)),x.wbits===0)x.wbits=y;else if(y>x.wbits){P.msg="invalid window size",x.mode=30;break}x.dmax=1<<y,P.adler=x.check=1,x.mode=512&q?10:12,U=q=0;break;case 2:for(;U<16;){if(ae===0)break e;ae--,q+=J[ce++]<<U,U+=8}if(x.flags=q,(255&x.flags)!=8){P.msg="unknown compression method",x.mode=30;break}if(57344&x.flags){P.msg="unknown header flags set",x.mode=30;break}x.head&&(x.head.text=q>>8&1),512&x.flags&&(z[0]=255&q,z[1]=q>>>8&255,x.check=l(x.check,z,2,0)),U=q=0,x.mode=3;case 3:for(;U<32;){if(ae===0)break e;ae--,q+=J[ce++]<<U,U+=8}x.head&&(x.head.time=q),512&x.flags&&(z[0]=255&q,z[1]=q>>>8&255,z[2]=q>>>16&255,z[3]=q>>>24&255,x.check=l(x.check,z,4,0)),U=q=0,x.mode=4;case 4:for(;U<16;){if(ae===0)break e;ae--,q+=J[ce++]<<U,U+=8}x.head&&(x.head.xflags=255&q,x.head.os=q>>8),512&x.flags&&(z[0]=255&q,z[1]=q>>>8&255,x.check=l(x.check,z,2,0)),U=q=0,x.mode=5;case 5:if(1024&x.flags){for(;U<16;){if(ae===0)break e;ae--,q+=J[ce++]<<U,U+=8}x.length=q,x.head&&(x.head.extra_len=q),512&x.flags&&(z[0]=255&q,z[1]=q>>>8&255,x.check=l(x.check,z,2,0)),U=q=0}else x.head&&(x.head.extra=null);x.mode=6;case 6:if(1024&x.flags&&(ae<(he=x.length)&&(he=ae),he&&(x.head&&(y=x.head.extra_len-x.length,x.head.extra||(x.head.extra=new Array(x.head.extra_len)),s.arraySet(x.head.extra,J,ce,he,y)),512&x.flags&&(x.check=l(x.check,J,he,ce)),ae-=he,ce+=he,x.length-=he),x.length))break e;x.length=0,x.mode=7;case 7:if(2048&x.flags){if(ae===0)break e;for(he=0;y=J[ce+he++],x.head&&y&&x.length<65536&&(x.head.name+=String.fromCharCode(y)),y&&he<ae;);if(512&x.flags&&(x.check=l(x.check,J,he,ce)),ae-=he,ce+=he,y)break e}else x.head&&(x.head.name=null);x.length=0,x.mode=8;case 8:if(4096&x.flags){if(ae===0)break e;for(he=0;y=J[ce+he++],x.head&&y&&x.length<65536&&(x.head.comment+=String.fromCharCode(y)),y&&he<ae;);if(512&x.flags&&(x.check=l(x.check,J,he,ce)),ae-=he,ce+=he,y)break e}else x.head&&(x.head.comment=null);x.mode=9;case 9:if(512&x.flags){for(;U<16;){if(ae===0)break e;ae--,q+=J[ce++]<<U,U+=8}if(q!==(65535&x.check)){P.msg="header crc mismatch",x.mode=30;break}U=q=0}x.head&&(x.head.hcrc=x.flags>>9&1,x.head.done=!0),P.adler=x.check=0,x.mode=12;break;case 10:for(;U<32;){if(ae===0)break e;ae--,q+=J[ce++]<<U,U+=8}P.adler=x.check=k(q),U=q=0,x.mode=11;case 11:if(x.havedict===0)return P.next_out=Re,P.avail_out=Ee,P.next_in=ce,P.avail_in=ae,x.hold=q,x.bits=U,2;P.adler=x.check=1,x.mode=12;case 12:if(Y===5||Y===6)break e;case 13:if(x.last){q>>>=7&U,U-=7&U,x.mode=27;break}for(;U<3;){if(ae===0)break e;ae--,q+=J[ce++]<<U,U+=8}switch(x.last=1&q,U-=1,3&(q>>>=1)){case 0:x.mode=14;break;case 1:if(fe(x),x.mode=20,Y!==6)break;q>>>=2,U-=2;break e;case 2:x.mode=17;break;case 3:P.msg="invalid block type",x.mode=30}q>>>=2,U-=2;break;case 14:for(q>>>=7&U,U-=7&U;U<32;){if(ae===0)break e;ae--,q+=J[ce++]<<U,U+=8}if((65535&q)!=(q>>>16^65535)){P.msg="invalid stored block lengths",x.mode=30;break}if(x.length=65535&q,U=q=0,x.mode=15,Y===6)break e;case 15:x.mode=16;case 16:if(he=x.length){if(ae<he&&(he=ae),Ee<he&&(he=Ee),he===0)break e;s.arraySet(Ae,J,ce,he,Re),ae-=he,ce+=he,Ee-=he,Re+=he,x.length-=he;break}x.mode=12;break;case 17:for(;U<14;){if(ae===0)break e;ae--,q+=J[ce++]<<U,U+=8}if(x.nlen=257+(31&q),q>>>=5,U-=5,x.ndist=1+(31&q),q>>>=5,U-=5,x.ncode=4+(15&q),q>>>=4,U-=4,286<x.nlen||30<x.ndist){P.msg="too many length or distance symbols",x.mode=30;break}x.have=0,x.mode=18;case 18:for(;x.have<x.ncode;){for(;U<3;){if(ae===0)break e;ae--,q+=J[ce++]<<U,U+=8}x.lens[ie[x.have++]]=7&q,q>>>=3,U-=3}for(;x.have<19;)x.lens[ie[x.have++]]=0;if(x.lencode=x.lendyn,x.lenbits=7,Z={bits:x.lenbits},ne=h(0,x.lens,0,19,x.lencode,0,x.work,Z),x.lenbits=Z.bits,ne){P.msg="invalid code lengths set",x.mode=30;break}x.have=0,x.mode=19;case 19:for(;x.have<x.nlen+x.ndist;){for(;Ze=(O=x.lencode[q&(1<<x.lenbits)-1])>>>16&255,vt=65535&O,!((Ge=O>>>24)<=U);){if(ae===0)break e;ae--,q+=J[ce++]<<U,U+=8}if(vt<16)q>>>=Ge,U-=Ge,x.lens[x.have++]=vt;else{if(vt===16){for(T=Ge+2;U<T;){if(ae===0)break e;ae--,q+=J[ce++]<<U,U+=8}if(q>>>=Ge,U-=Ge,x.have===0){P.msg="invalid bit length repeat",x.mode=30;break}y=x.lens[x.have-1],he=3+(3&q),q>>>=2,U-=2}else if(vt===17){for(T=Ge+3;U<T;){if(ae===0)break e;ae--,q+=J[ce++]<<U,U+=8}U-=Ge,y=0,he=3+(7&(q>>>=Ge)),q>>>=3,U-=3}else{for(T=Ge+7;U<T;){if(ae===0)break e;ae--,q+=J[ce++]<<U,U+=8}U-=Ge,y=0,he=11+(127&(q>>>=Ge)),q>>>=7,U-=7}if(x.have+he>x.nlen+x.ndist){P.msg="invalid bit length repeat",x.mode=30;break}for(;he--;)x.lens[x.have++]=y}}if(x.mode===30)break;if(x.lens[256]===0){P.msg="invalid code -- missing end-of-block",x.mode=30;break}if(x.lenbits=9,Z={bits:x.lenbits},ne=h(f,x.lens,0,x.nlen,x.lencode,0,x.work,Z),x.lenbits=Z.bits,ne){P.msg="invalid literal/lengths set",x.mode=30;break}if(x.distbits=6,x.distcode=x.distdyn,Z={bits:x.distbits},ne=h(p,x.lens,x.nlen,x.ndist,x.distcode,0,x.work,Z),x.distbits=Z.bits,ne){P.msg="invalid distances set",x.mode=30;break}if(x.mode=20,Y===6)break e;case 20:x.mode=21;case 21:if(6<=ae&&258<=Ee){P.next_out=Re,P.avail_out=Ee,P.next_in=ce,P.avail_in=ae,x.hold=q,x.bits=U,u(P,pe),Re=P.next_out,Ae=P.output,Ee=P.avail_out,ce=P.next_in,J=P.input,ae=P.avail_in,q=x.hold,U=x.bits,x.mode===12&&(x.back=-1);break}for(x.back=0;Ze=(O=x.lencode[q&(1<<x.lenbits)-1])>>>16&255,vt=65535&O,!((Ge=O>>>24)<=U);){if(ae===0)break e;ae--,q+=J[ce++]<<U,U+=8}if(Ze&&(240&Ze)==0){for(it=Ge,Tr=Ze,qt=vt;Ze=(O=x.lencode[qt+((q&(1<<it+Tr)-1)>>it)])>>>16&255,vt=65535&O,!(it+(Ge=O>>>24)<=U);){if(ae===0)break e;ae--,q+=J[ce++]<<U,U+=8}q>>>=it,U-=it,x.back+=it}if(q>>>=Ge,U-=Ge,x.back+=Ge,x.length=vt,Ze===0){x.mode=26;break}if(32&Ze){x.back=-1,x.mode=12;break}if(64&Ze){P.msg="invalid literal/length code",x.mode=30;break}x.extra=15&Ze,x.mode=22;case 22:if(x.extra){for(T=x.extra;U<T;){if(ae===0)break e;ae--,q+=J[ce++]<<U,U+=8}x.length+=q&(1<<x.extra)-1,q>>>=x.extra,U-=x.extra,x.back+=x.extra}x.was=x.length,x.mode=23;case 23:for(;Ze=(O=x.distcode[q&(1<<x.distbits)-1])>>>16&255,vt=65535&O,!((Ge=O>>>24)<=U);){if(ae===0)break e;ae--,q+=J[ce++]<<U,U+=8}if((240&Ze)==0){for(it=Ge,Tr=Ze,qt=vt;Ze=(O=x.distcode[qt+((q&(1<<it+Tr)-1)>>it)])>>>16&255,vt=65535&O,!(it+(Ge=O>>>24)<=U);){if(ae===0)break e;ae--,q+=J[ce++]<<U,U+=8}q>>>=it,U-=it,x.back+=it}if(q>>>=Ge,U-=Ge,x.back+=Ge,64&Ze){P.msg="invalid distance code",x.mode=30;break}x.offset=vt,x.extra=15&Ze,x.mode=24;case 24:if(x.extra){for(T=x.extra;U<T;){if(ae===0)break e;ae--,q+=J[ce++]<<U,U+=8}x.offset+=q&(1<<x.extra)-1,q>>>=x.extra,U-=x.extra,x.back+=x.extra}if(x.offset>x.dmax){P.msg="invalid distance too far back",x.mode=30;break}x.mode=25;case 25:if(Ee===0)break e;if(he=pe-Ee,x.offset>he){if((he=x.offset-he)>x.whave&&x.sane){P.msg="invalid distance too far back",x.mode=30;break}ot=he>x.wnext?(he-=x.wnext,x.wsize-he):x.wnext-he,he>x.length&&(he=x.length),ht=x.window}else ht=Ae,ot=Re-x.offset,he=x.length;for(Ee<he&&(he=Ee),Ee-=he,x.length-=he;Ae[Re++]=ht[ot++],--he;);x.length===0&&(x.mode=21);break;case 26:if(Ee===0)break e;Ae[Re++]=x.length,Ee--,x.mode=21;break;case 27:if(x.wrap){for(;U<32;){if(ae===0)break e;ae--,q|=J[ce++]<<U,U+=8}if(pe-=Ee,P.total_out+=pe,x.total+=pe,pe&&(P.adler=x.check=x.flags?l(x.check,Ae,pe,Re-pe):c(x.check,Ae,pe,Re-pe)),pe=Ee,(x.flags?q:k(q))!==x.check){P.msg="incorrect data check",x.mode=30;break}U=q=0}x.mode=28;case 28:if(x.wrap&&x.flags){for(;U<32;){if(ae===0)break e;ae--,q+=J[ce++]<<U,U+=8}if(q!==(4294967295&x.total)){P.msg="incorrect length check",x.mode=30;break}U=q=0}x.mode=29;case 29:ne=1;break e;case 30:ne=-3;break e;case 31:return-4;default:return m}return P.next_out=Re,P.avail_out=Ee,P.next_in=ce,P.avail_in=ae,x.hold=q,x.bits=U,(x.wsize||pe!==P.avail_out&&x.mode<30&&(x.mode<27||Y!==4))&&ge(P,P.output,P.next_out,pe-P.avail_out)?(x.mode=31,-4):(_e-=P.avail_in,pe-=P.avail_out,P.total_in+=_e,P.total_out+=pe,x.total+=pe,x.wrap&&pe&&(P.adler=x.check=x.flags?l(x.check,Ae,pe,P.next_out-pe):c(x.check,Ae,pe,P.next_out-pe)),P.data_type=x.bits+(x.last?64:0)+(x.mode===12?128:0)+(x.mode===20||x.mode===15?256:0),(_e==0&&pe===0||Y===4)&&ne===_&&(ne=-5),ne)},a.inflateEnd=function(P){if(!P||!P.state)return m;var Y=P.state;return Y.window&&(Y.window=null),P.state=null,_},a.inflateGetHeader=function(P,Y){var x;return P&&P.state?(2&(x=P.state).wrap)==0?m:((x.head=Y).done=!1,_):m},a.inflateSetDictionary=function(P,Y){var x,J=Y.length;return P&&P.state?(x=P.state).wrap!==0&&x.mode!==11?m:x.mode===11&&c(1,Y,J,0)!==x.check?-3:ge(P,Y,J,J)?(x.mode=31,-4):(x.havedict=1,_):m},a.inflateInfo="pako inflate (from Nodeca project)"},{"../utils/common":41,"./adler32":43,"./crc32":45,"./inffast":48,"./inftrees":50}],50:[function(n,o,a){"use strict";var s=n("../utils/common"),c=[3,4,5,6,7,8,9,10,11,13,15,17,19,23,27,31,35,43,51,59,67,83,99,115,131,163,195,227,258,0,0],l=[16,16,16,16,16,16,16,16,17,17,17,17,18,18,18,18,19,19,19,19,20,20,20,20,21,21,21,21,16,72,78],u=[1,2,3,4,5,7,9,13,17,25,33,49,65,97,129,193,257,385,513,769,1025,1537,2049,3073,4097,6145,8193,12289,16385,24577,0,0],h=[16,16,16,16,17,17,18,18,19,19,20,20,21,21,22,22,23,23,24,24,25,25,26,26,27,27,28,28,29,29,64,64];o.exports=function(f,p,_,m,w,b,v,k){var S,I,C,R,V,G,re,N,fe,ge=k.bits,P=0,Y=0,x=0,J=0,Ae=0,ce=0,Re=0,ae=0,Ee=0,q=0,U=null,_e=0,pe=new s.Buf16(16),he=new s.Buf16(16),ot=null,ht=0;for(P=0;P<=15;P++)pe[P]=0;for(Y=0;Y<m;Y++)pe[p[_+Y]]++;for(Ae=ge,J=15;1<=J&&pe[J]===0;J--);if(J<Ae&&(Ae=J),J===0)return w[b++]=20971520,w[b++]=20971520,k.bits=1,0;for(x=1;x<J&&pe[x]===0;x++);for(Ae<x&&(Ae=x),P=ae=1;P<=15;P++)if(ae<<=1,(ae-=pe[P])<0)return-1;if(0<ae&&(f===0||J!==1))return-1;for(he[1]=0,P=1;P<15;P++)he[P+1]=he[P]+pe[P];for(Y=0;Y<m;Y++)p[_+Y]!==0&&(v[he[p[_+Y]]++]=Y);if(G=f===0?(U=ot=v,19):f===1?(U=c,_e-=257,ot=l,ht-=257,256):(U=u,ot=h,-1),P=x,V=b,Re=Y=q=0,C=-1,R=(Ee=1<<(ce=Ae))-1,f===1&&852<Ee||f===2&&592<Ee)return 1;for(;;){for(re=P-Re,fe=v[Y]<G?(N=0,v[Y]):v[Y]>G?(N=ot[ht+v[Y]],U[_e+v[Y]]):(N=96,0),S=1<<P-Re,x=I=1<<ce;w[V+(q>>Re)+(I-=S)]=re<<24|N<<16|fe|0,I!==0;);for(S=1<<P-1;q&S;)S>>=1;if(S!==0?(q&=S-1,q+=S):q=0,Y++,--pe[P]==0){if(P===J)break;P=p[_+v[Y]]}if(Ae<P&&(q&R)!==C){for(Re===0&&(Re=Ae),V+=x,ae=1<<(ce=P-Re);ce+Re<J&&!((ae-=pe[ce+Re])<=0);)ce++,ae<<=1;if(Ee+=1<<ce,f===1&&852<Ee||f===2&&592<Ee)return 1;w[C=q&R]=Ae<<24|ce<<16|V-b|0}}return q!==0&&(w[V+q]=P-Re<<24|4194304),k.bits=Ae,0}},{"../utils/common":41}],51:[function(n,o,a){"use strict";o.exports={2:"need dictionary",1:"stream end",0:"","-1":"file error","-2":"stream error","-3":"data error","-4":"insufficient memory","-5":"buffer error","-6":"incompatible version"}},{}],52:[function(n,o,a){"use strict";var s=n("../utils/common"),c=0,l=1;function u(O){for(var z=O.length;0<=--z;)O[z]=0}var h=0,f=29,p=256,_=p+1+f,m=30,w=19,b=2*_+1,v=15,k=16,S=7,I=256,C=16,R=17,V=18,G=[0,0,0,0,0,0,0,0,1,1,1,1,2,2,2,2,3,3,3,3,4,4,4,4,5,5,5,5,0],re=[0,0,0,0,1,1,2,2,3,3,4,4,5,5,6,6,7,7,8,8,9,9,10,10,11,11,12,12,13,13],N=[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,2,3,7],fe=[16,17,18,0,8,7,9,6,10,5,11,4,12,3,13,2,14,1,15],ge=new Array(2*(_+2));u(ge);var P=new Array(2*m);u(P);var Y=new Array(512);u(Y);var x=new Array(256);u(x);var J=new Array(f);u(J);var Ae,ce,Re,ae=new Array(m);function Ee(O,z,ie,se,F){this.static_tree=O,this.extra_bits=z,this.extra_base=ie,this.elems=se,this.max_length=F,this.has_stree=O&&O.length}function q(O,z){this.dyn_tree=O,this.max_code=0,this.stat_desc=z}function U(O){return O<256?Y[O]:Y[256+(O>>>7)]}function _e(O,z){O.pending_buf[O.pending++]=255&z,O.pending_buf[O.pending++]=z>>>8&255}function pe(O,z,ie){O.bi_valid>k-ie?(O.bi_buf|=z<<O.bi_valid&65535,_e(O,O.bi_buf),O.bi_buf=z>>k-O.bi_valid,O.bi_valid+=ie-k):(O.bi_buf|=z<<O.bi_valid&65535,O.bi_valid+=ie)}function he(O,z,ie){pe(O,ie[2*z],ie[2*z+1])}function ot(O,z){for(var ie=0;ie|=1&O,O>>>=1,ie<<=1,0<--z;);return ie>>>1}function ht(O,z,ie){var se,F,de=new Array(v+1),me=0;for(se=1;se<=v;se++)de[se]=me=me+ie[se-1]<<1;for(F=0;F<=z;F++){var ue=O[2*F+1];ue!==0&&(O[2*F]=ot(de[ue]++,ue))}}function Ge(O){for(var z=0;z<_;z++)O.dyn_ltree[2*z]=0;for(z=0;z<m;z++)O.dyn_dtree[2*z]=0;for(z=0;z<w;z++)O.bl_tree[2*z]=0;O.dyn_ltree[2*I]=1,O.opt_len=O.static_len=0,O.last_lit=O.matches=0}function Ze(O){8<O.bi_valid?_e(O,O.bi_buf):0<O.bi_valid&&(O.pending_buf[O.pending++]=O.bi_buf),O.bi_buf=0,O.bi_valid=0}function vt(O,z,ie,se){var F=2*z,de=2*ie;return O[F]<O[de]||O[F]===O[de]&&se[z]<=se[ie]}function it(O,z,ie){for(var se=O.heap[ie],F=ie<<1;F<=O.heap_len&&(F<O.heap_len&&vt(z,O.heap[F+1],O.heap[F],O.depth)&&F++,!vt(z,se,O.heap[F],O.depth));)O.heap[ie]=O.heap[F],ie=F,F<<=1;O.heap[ie]=se}function Tr(O,z,ie){var se,F,de,me,ue=0;if(O.last_lit!==0)for(;se=O.pending_buf[O.d_buf+2*ue]<<8|O.pending_buf[O.d_buf+2*ue+1],F=O.pending_buf[O.l_buf+ue],ue++,se===0?he(O,F,z):(he(O,(de=x[F])+p+1,z),(me=G[de])!==0&&pe(O,F-=J[de],me),he(O,de=U(--se),ie),(me=re[de])!==0&&pe(O,se-=ae[de],me)),ue<O.last_lit;);he(O,I,z)}function qt(O,z){var ie,se,F,de=z.dyn_tree,me=z.stat_desc.static_tree,ue=z.stat_desc.has_stree,Me=z.stat_desc.elems,Xe=-1;for(O.heap_len=0,O.heap_max=b,ie=0;ie<Me;ie++)de[2*ie]!==0?(O.heap[++O.heap_len]=Xe=ie,O.depth[ie]=0):de[2*ie+1]=0;for(;O.heap_len<2;)de[2*(F=O.heap[++O.heap_len]=Xe<2?++Xe:0)]=1,O.depth[F]=0,O.opt_len--,ue&&(O.static_len-=me[2*F+1]);for(z.max_code=Xe,ie=O.heap_len>>1;1<=ie;ie--)it(O,de,ie);for(F=Me;ie=O.heap[1],O.heap[1]=O.heap[O.heap_len--],it(O,de,1),se=O.heap[1],O.heap[--O.heap_max]=ie,O.heap[--O.heap_max]=se,de[2*F]=de[2*ie]+de[2*se],O.depth[F]=(O.depth[ie]>=O.depth[se]?O.depth[ie]:O.depth[se])+1,de[2*ie+1]=de[2*se+1]=F,O.heap[1]=F++,it(O,de,1),2<=O.heap_len;);O.heap[--O.heap_max]=O.heap[1],(function(qe,Bt){var Lr,ir,kn,ft,Vn,xo,_r=Bt.dyn_tree,li=Bt.max_code,ra=Bt.stat_desc.static_tree,na=Bt.stat_desc.has_stree,nd=Bt.stat_desc.extra_bits,Ss=Bt.stat_desc.extra_base,So=Bt.stat_desc.max_length,Mo=0;for(ft=0;ft<=v;ft++)qe.bl_count[ft]=0;for(_r[2*qe.heap[qe.heap_max]+1]=0,Lr=qe.heap_max+1;Lr<b;Lr++)So<(ft=_r[2*_r[2*(ir=qe.heap[Lr])+1]+1]+1)&&(ft=So,Mo++),_r[2*ir+1]=ft,li<ir||(qe.bl_count[ft]++,Vn=0,Ss<=ir&&(Vn=nd[ir-Ss]),xo=_r[2*ir],qe.opt_len+=xo*(ft+Vn),na&&(qe.static_len+=xo*(ra[2*ir+1]+Vn)));if(Mo!==0){do{for(ft=So-1;qe.bl_count[ft]===0;)ft--;qe.bl_count[ft]--,qe.bl_count[ft+1]+=2,qe.bl_count[So]--,Mo-=2}while(0<Mo);for(ft=So;ft!==0;ft--)for(ir=qe.bl_count[ft];ir!==0;)li<(kn=qe.heap[--Lr])||(_r[2*kn+1]!==ft&&(qe.opt_len+=(ft-_r[2*kn+1])*_r[2*kn],_r[2*kn+1]=ft),ir--)}})(O,z),ht(de,Xe,O.bl_count)}function y(O,z,ie){var se,F,de=-1,me=z[1],ue=0,Me=7,Xe=4;for(me===0&&(Me=138,Xe=3),z[2*(ie+1)+1]=65535,se=0;se<=ie;se++)F=me,me=z[2*(se+1)+1],++ue<Me&&F===me||(ue<Xe?O.bl_tree[2*F]+=ue:F!==0?(F!==de&&O.bl_tree[2*F]++,O.bl_tree[2*C]++):ue<=10?O.bl_tree[2*R]++:O.bl_tree[2*V]++,de=F,Xe=(ue=0)===me?(Me=138,3):F===me?(Me=6,3):(Me=7,4))}function ne(O,z,ie){var se,F,de=-1,me=z[1],ue=0,Me=7,Xe=4;for(me===0&&(Me=138,Xe=3),se=0;se<=ie;se++)if(F=me,me=z[2*(se+1)+1],!(++ue<Me&&F===me)){if(ue<Xe)for(;he(O,F,O.bl_tree),--ue!=0;);else F!==0?(F!==de&&(he(O,F,O.bl_tree),ue--),he(O,C,O.bl_tree),pe(O,ue-3,2)):ue<=10?(he(O,R,O.bl_tree),pe(O,ue-3,3)):(he(O,V,O.bl_tree),pe(O,ue-11,7));de=F,Xe=(ue=0)===me?(Me=138,3):F===me?(Me=6,3):(Me=7,4)}}u(ae);var Z=!1;function T(O,z,ie,se){pe(O,(h<<1)+(se?1:0),3),(function(F,de,me,ue){Ze(F),ue&&(_e(F,me),_e(F,~me)),s.arraySet(F.pending_buf,F.window,de,me,F.pending),F.pending+=me})(O,z,ie,!0)}a._tr_init=function(O){Z||((function(){var z,ie,se,F,de,me=new Array(v+1);for(F=se=0;F<f-1;F++)for(J[F]=se,z=0;z<1<<G[F];z++)x[se++]=F;for(x[se-1]=F,F=de=0;F<16;F++)for(ae[F]=de,z=0;z<1<<re[F];z++)Y[de++]=F;for(de>>=7;F<m;F++)for(ae[F]=de<<7,z=0;z<1<<re[F]-7;z++)Y[256+de++]=F;for(ie=0;ie<=v;ie++)me[ie]=0;for(z=0;z<=143;)ge[2*z+1]=8,z++,me[8]++;for(;z<=255;)ge[2*z+1]=9,z++,me[9]++;for(;z<=279;)ge[2*z+1]=7,z++,me[7]++;for(;z<=287;)ge[2*z+1]=8,z++,me[8]++;for(ht(ge,_+1,me),z=0;z<m;z++)P[2*z+1]=5,P[2*z]=ot(z,5);Ae=new Ee(ge,G,p+1,_,v),ce=new Ee(P,re,0,m,v),Re=new Ee(new Array(0),N,0,w,S)})(),Z=!0),O.l_desc=new q(O.dyn_ltree,Ae),O.d_desc=new q(O.dyn_dtree,ce),O.bl_desc=new q(O.bl_tree,Re),O.bi_buf=0,O.bi_valid=0,Ge(O)},a._tr_stored_block=T,a._tr_flush_block=function(O,z,ie,se){var F,de,me=0;0<O.level?(O.strm.data_type===2&&(O.strm.data_type=(function(ue){var Me,Xe=4093624447;for(Me=0;Me<=31;Me++,Xe>>>=1)if(1&Xe&&ue.dyn_ltree[2*Me]!==0)return c;if(ue.dyn_ltree[18]!==0||ue.dyn_ltree[20]!==0||ue.dyn_ltree[26]!==0)return l;for(Me=32;Me<p;Me++)if(ue.dyn_ltree[2*Me]!==0)return l;return c})(O)),qt(O,O.l_desc),qt(O,O.d_desc),me=(function(ue){var Me;for(y(ue,ue.dyn_ltree,ue.l_desc.max_code),y(ue,ue.dyn_dtree,ue.d_desc.max_code),qt(ue,ue.bl_desc),Me=w-1;3<=Me&&ue.bl_tree[2*fe[Me]+1]===0;Me--);return ue.opt_len+=3*(Me+1)+5+5+4,Me})(O),F=O.opt_len+3+7>>>3,(de=O.static_len+3+7>>>3)<=F&&(F=de)):F=de=ie+5,ie+4<=F&&z!==-1?T(O,z,ie,se):O.strategy===4||de===F?(pe(O,2+(se?1:0),3),Tr(O,ge,P)):(pe(O,4+(se?1:0),3),(function(ue,Me,Xe,qe){var Bt;for(pe(ue,Me-257,5),pe(ue,Xe-1,5),pe(ue,qe-4,4),Bt=0;Bt<qe;Bt++)pe(ue,ue.bl_tree[2*fe[Bt]+1],3);ne(ue,ue.dyn_ltree,Me-1),ne(ue,ue.dyn_dtree,Xe-1)})(O,O.l_desc.max_code+1,O.d_desc.max_code+1,me+1),Tr(O,O.dyn_ltree,O.dyn_dtree)),Ge(O),se&&Ze(O)},a._tr_tally=function(O,z,ie){return O.pending_buf[O.d_buf+2*O.last_lit]=z>>>8&255,O.pending_buf[O.d_buf+2*O.last_lit+1]=255&z,O.pending_buf[O.l_buf+O.last_lit]=255&ie,O.last_lit++,z===0?O.dyn_ltree[2*ie]++:(O.matches++,z--,O.dyn_ltree[2*(x[ie]+p+1)]++,O.dyn_dtree[2*U(z)]++),O.last_lit===O.lit_bufsize-1},a._tr_align=function(O){pe(O,2,3),he(O,I,ge),(function(z){z.bi_valid===16?(_e(z,z.bi_buf),z.bi_buf=0,z.bi_valid=0):8<=z.bi_valid&&(z.pending_buf[z.pending++]=255&z.bi_buf,z.bi_buf>>=8,z.bi_valid-=8)})(O)}},{"../utils/common":41}],53:[function(n,o,a){"use strict";o.exports=function(){this.input=null,this.next_in=0,this.avail_in=0,this.total_in=0,this.output=null,this.next_out=0,this.avail_out=0,this.total_out=0,this.msg="",this.state=null,this.data_type=2,this.adler=0}},{}],54:[function(n,o,a){"use strict";o.exports=typeof setImmediate=="function"?setImmediate:function(){var s=[].slice.apply(arguments);s.splice(1,0,0),setTimeout.apply(null,s)}},{}]},{},[10])(10)})})),U1=B7(),F7=N7(),G7=_a(H7(),1);async function U7(){const e=typeof window<"u"?window:void 0;return e&&"scheduler"in e&&e.scheduler&&typeof e.scheduler.yield=="function"?e.scheduler.yield():new Promise(t=>setTimeout(t,0))}var W7=new Set(["jpg","jpeg","png","webp","gif","avif"]),V7=6,Z7=60,W1=50;function q7(e){switch(e){case"image/jpeg":return"jpg";case"image/png":return"png";case"image/webp":return"webp";case"image/avif":return"avif";case"image/gif":return"gif";case"image/bmp":return"bmp";default:return"png"}}async function j7(e){if(!e.src)return null;try{const t=await fetch(e.src);if(t.ok)return xe(`Got blob for page ${e.src} from fetch`),await t.blob()}catch(t){xe(`Failed to get blob for page ${e.src} from fetch`,t)}return typeof GM_xmlhttpRequest<"u"?new Promise(t=>{GM_xmlhttpRequest({method:"GET",url:e.src,responseType:"blob",onload:n=>{n.status===200?(xe(`Got blob for page ${e.src} from GM_xmlhttpRequest`),t(n.response)):(xe(`Failed to get blob for page ${e.src} from GM_xmlhttpRequest`,n.statusText),t(null))},onerror:n=>{xe(`Failed to get blob for page ${e.src} from GM_xmlhttpRequest`,n),t(null)}})}):null}async function K7(e){const t=e.ref?.value;if(!t)return null;try{const n=document.createElement("canvas"),o=n.getContext("2d");if(o)return n.width=t.naturalWidth,n.height=t.naturalHeight,o.drawImage(t,0,0),await new Promise(a=>{n.toBlob(s=>{s&&xe(`Got blob for page ${e.src} from canvas`),a(s)},"image/png",1)})}catch(n){xe(`Failed to get blob for page ${e.src} from canvas`,n)}return null}async function Y7(e){if(e.blob)return xe(`Got blob for page ${e.src} from cache`),e.blob;const t=await j7(e)||await K7(e);return t||xe(`Failed to get blob for page ${e.src}`),t}async function X7(){Pi(),Fe("download","working");const e=new G7.default,t=ye("images")??{},n=ye("manga"),o=n?.pages??0,a=Math.floor(Math.log10(o||1))+1,s=Object.entries(t).sort(([k],[S])=>Number(k)-Number(S)),c=[],l=W("BUTTON_DOWNLOAD"),u=W("DOWNLOAD_PROGRESS"),h=W("CANCEL");let f=0;const p=(k,S=!1)=>{const I=performance.now();!S&&I-f<Z7||(f=I,Fe("dialog",{open:!0,title:l,content:Q`
        <div style='display: flex; flex-direction: column; gap: 10px;'>
          <p>${u.replace("##num##",k.toString()).replace("##total##",o.toString())}</p>
          <progress value='${k}' max='${o}' style='width: 100%; height: 20px;'></progress>
        </div>
      `,footer:Q`
        <mov-button @click=${()=>Fe("download","cancelled")}>
          ${h}
        </mov-button>
      `}))};p(0,!0);let _=0,m=0,w=performance.now()+W1;const b=async()=>{for(;m<s.length;){if(ye("download")==="cancelled")return;const k=m;m+=1;const[S,I]=s[k];try{const C=await Y7(I);if(ye("download")==="cancelled")return;if(C){const R=q7(C.type),V=`Page-${Number(S).toString().padStart(a,"0")}.${R}`;xe(`${V} Added to Zip from Blob`),e.file(V,C,{createFolders:!1,compression:W7.has(R)?"STORE":"DEFLATE"})}else c.push(I.src??S)}catch(C){xe(`Error processing page ${S}`,C),c.push(I.src??S)}finally{_+=1,p(_,_===s.length)}performance.now()>=w&&(await U7(),w=performance.now()+W1)}},v=Math.min(V7,Math.max(1,s.length));if(await Promise.all(Array.from({length:v},()=>b())),ye("download")==="cancelled"){xe("Download cancelled"),Fe("dialog",null),Fe("download",void 0);return}Fe("dialog",{open:!0,title:l,content:Q`
      <div style='display: flex; flex-direction: column; gap: 10px;'>
        <p>${W("GENERATING_ZIP")}</p>
        <progress style='width: 100%; height: 20px;'></progress>
      </div>
    `,footer:Q``}),c.length>0&&(xe("Some images failed to download:",c),e.file("failed_pages.txt",c.join(`
`),{compression:"DEFLATE"})),xe("Generating Zip"),e.generateAsync({type:"blob",compression:"STORE"}).then(k=>{xe("Download Ready");const S=`${n?.title??document.title}.zip`;(0,F7.saveAs)(k,S,{autoBom:!1}),c.length>0?Fe("dialog",{open:!0,title:W("DOWNLOAD_INCOMPLETE"),icon:"warning",content:Q`<p>${W("DOWNLOAD_INCOMPLETE_MESSAGE")}</p>`,footer:Q`<mov-button @click=${()=>Fe("dialog",null)}>
            ${W("CLOSE")}
          </mov-button>`}):Fe("dialog",null)}).catch(k=>{xe("Error generating zip",k),Fe("dialog",{open:!0,title:W("WARNING"),icon:"error",content:Q`<p>Error generating zip: ${k.message}</p>`,footer:Q`<mov-button @click=${()=>Fe("dialog",null)}>
          ${W("CLOSE")}
        </mov-button>`})}).finally(()=>{Fe("download",void 0)})}function V1(){ye("download")!=="working"&&(xe("Downloading Chapter"),X7().catch(e=>xe("Error downloading chapter",e)))}function J7(){No("hidePageControls",e=>!e)}function Vc(e){const t=e.currentTarget||e.target,n=t.getAttribute("value")??t.getAttribute("href");e.button!==1&&!e.ctrlKey&&(n&&n!=="#"?window.location.href=(0,U1.sanitizeUrl)(n):t.id==="series"&&(ml()?window.location.href=window.location.pathname:window.history.back()))}var Zc=typeof navigator<"u"?navigator.userAgent.toLowerCase().indexOf("firefox")>0:!1;function qc(e,t,n,o){e.addEventListener?e.addEventListener(t,n,o):e.attachEvent&&e.attachEvent(`on${t}`,n)}function Yi(e,t,n,o){e&&(e.removeEventListener?e.removeEventListener(t,n,o):e.detachEvent&&e.detachEvent(`on${t}`,n))}function Z1(e,t){const n=t.slice(0,t.length-1),o=[];for(let a=0;a<n.length;a++)o.push(e[n[a].toLowerCase()]);return o}function q1(e){typeof e!="string"&&(e=""),e=e.replace(/\s/g,"");const t=e.split(",");let n=t.lastIndexOf("");for(;n>=0;)t[n-1]+=",",t.splice(n,1),n=t.lastIndexOf("");return t}function Q7(e,t){const n=e.length>=t.length?e:t,o=e.length>=t.length?t:e;let a=!0;for(let s=0;s<n.length;s++)o.indexOf(n[s])===-1&&(a=!1);return a}function j1(e,t,n){let o=e.keyCode||e.which||e.charCode;if(e.key){const a=e.key.toLowerCase();if(a in t)return t[a];if(a in n)return n[a];if(/^[0-9]$/.test(e.key))return e.key.charCodeAt(0);if(/^[a-z]$/i.test(e.key))return e.key.toUpperCase().charCodeAt(0)}return e.code&&/^Key[A-Z]$/.test(e.code)&&(o=e.code.charCodeAt(3)),o}var ko={backspace:8,"⌫":8,tab:9,clear:12,enter:13,"↩":13,return:13,esc:27,escape:27,space:32,left:37,up:38,right:39,down:40,arrowup:38,arrowdown:40,arrowleft:37,arrowright:39,del:46,delete:46,ins:45,insert:45,home:36,end:35,pageup:33,pagedown:34,capslock:20,num_0:96,num_1:97,num_2:98,num_3:99,num_4:100,num_5:101,num_6:102,num_7:103,num_8:104,num_9:105,num_multiply:106,num_add:107,num_enter:108,num_subtract:109,num_decimal:110,num_divide:111,"⇪":20,",":188,".":190,"/":191,"`":192,"-":Zc?173:189,"=":Zc?61:187,";":Zc?59:186,"'":222,"{":219,"}":221,"[":219,"]":221,"\\":220},or={"⇧":16,shift:16,"⌥":18,alt:18,option:18,"⌃":17,ctrl:17,control:17,"⌘":91,cmd:91,meta:91,command:91},Xi={16:"shiftKey",18:"altKey",17:"ctrlKey",91:"metaKey",shiftKey:16,ctrlKey:17,altKey:18,metaKey:91},Pt={16:!1,18:!1,17:!1,91:!1},_t={};for(let e=1;e<20;e++)ko[`f${e}`]=111+e;var ut=[],Ji=null,ii=null,K1="all",wn=new Map,ai=e=>ko[e.toLowerCase()]||or[e.toLowerCase()]||e.toUpperCase().charCodeAt(0),ew=e=>Object.keys(ko).find(t=>ko[t]===e),tw=e=>Object.keys(or).find(t=>or[t]===e),Y1=e=>{K1=e||"all"},Qi=()=>K1||"all",rw=()=>ut.slice(0),nw=()=>ut.map(e=>ew(e)||tw(e)||String.fromCharCode(e)),ow=()=>{const e=[];return Object.keys(_t).forEach(t=>{_t[t].forEach(({key:n,scope:o,mods:a,shortcut:s})=>{e.push({scope:o,shortcut:s,mods:a,keys:n.split("+").map(c=>ai(c))})})}),e},X1=e=>{const t=e.target||e.srcElement,{tagName:n}=t;let o=!0;const a=n==="INPUT"&&!["checkbox","radio","range","button","file","reset","submit","color"].includes(t.type);return(t.isContentEditable||(a||n==="TEXTAREA"||n==="SELECT")&&!t.readOnly)&&(o=!1),o},iw=e=>(typeof e=="string"&&(e=ai(e)),ut.indexOf(e)!==-1),aw=(e,t)=>{let n,o;e||(e=Qi());for(const a in _t)if(Object.prototype.hasOwnProperty.call(_t,a))for(n=_t[a],o=0;o<n.length;)n[o].scope===e?n.splice(o,1).forEach(({element:s})=>jc(s)):o++;Qi()===e&&Y1(t||"all")};function sw(e){let t=j1(e,ko,or);e.key&&e.key.toLowerCase()==="capslock"&&(t=ai(e.key));const n=ut.indexOf(t);if(n>=0&&ut.splice(n,1),e.key&&e.key.toLowerCase()==="meta"&&ut.splice(0,ut.length),(t===93||t===224)&&(t=91),t in Pt){Pt[t]=!1;for(const o in or)or[o]===t&&(rn[o]=!1)}}var J1=(e,...t)=>{if(typeof e>"u")Object.keys(_t).forEach(n=>{Array.isArray(_t[n])&&_t[n].forEach(o=>ps(o)),delete _t[n]}),jc(null);else if(Array.isArray(e))e.forEach(n=>{n.key&&ps(n)});else if(typeof e=="object")e.key&&ps(e);else if(typeof e=="string"){let[n,o]=t;typeof n=="function"&&(o=n,n=""),ps({key:e,scope:n,method:o,splitKey:"+"})}},ps=({key:e,scope:t,method:n,splitKey:o="+"})=>{q1(e).forEach(a=>{const s=a.split(o),c=s.length,l=s[c-1],u=l==="*"?"*":ai(l);if(!_t[u])return;t||(t=Qi());const h=c>1?Z1(or,s):[],f=[];_t[u]=_t[u].filter(p=>{const _=(n?p.method===n:!0)&&p.scope===t&&Q7(p.mods,h);return _&&f.push(p.element),!_}),f.forEach(p=>jc(p))})};function Q1(e,t,n,o){if(t.element!==o)return;let a;if(t.scope===n||t.scope==="all"){a=t.mods.length>0;for(const s in Pt)Object.prototype.hasOwnProperty.call(Pt,s)&&(!Pt[s]&&t.mods.indexOf(+s)>-1||Pt[s]&&t.mods.indexOf(+s)===-1)&&(a=!1);(t.mods.length===0&&!Pt[16]&&!Pt[18]&&!Pt[17]&&!Pt[91]||a||t.shortcut==="*")&&(t.keys=[],t.keys=t.keys.concat(ut),t.method(e,t)===!1&&(e.preventDefault?e.preventDefault():e.returnValue=!1,e.stopPropagation&&e.stopPropagation(),e.cancelBubble&&(e.cancelBubble=!0)))}}function ef(e,t){const n=_t["*"];let o=j1(e,ko,or);if(e.key&&e.key.toLowerCase()==="capslock"||!(rn.filter||X1).call(this,e))return;if((o===93||o===224)&&(o=91),ut.indexOf(o)===-1&&o!==229&&ut.push(o),["metaKey","ctrlKey","altKey","shiftKey"].forEach(l=>{const u=Xi[l];e[l]&&ut.indexOf(u)===-1?ut.push(u):!e[l]&&ut.indexOf(u)>-1?ut.splice(ut.indexOf(u),1):l==="metaKey"&&e[l]&&(ut=ut.filter(h=>h in Xi||h===o))}),o in Pt){Pt[o]=!0;for(const l in or)if(Object.prototype.hasOwnProperty.call(or,l)){const u=Xi[or[l]];rn[l]=e[u]}if(!n)return}for(const l in Pt)Object.prototype.hasOwnProperty.call(Pt,l)&&(Pt[l]=e[Xi[l]]);e.getModifierState&&!(e.altKey&&!e.ctrlKey)&&e.getModifierState("AltGraph")&&(ut.indexOf(17)===-1&&ut.push(17),ut.indexOf(18)===-1&&ut.push(18),Pt[17]=!0,Pt[18]=!0);const a=Qi();if(n)for(let l=0;l<n.length;l++)n[l].scope===a&&(e.type==="keydown"&&n[l].keydown||e.type==="keyup"&&n[l].keyup)&&Q1(e,n[l],a,t);if(!(o in _t))return;const s=_t[o],c=s.length;for(let l=0;l<c;l++)if((e.type==="keydown"&&s[l].keydown||e.type==="keyup"&&s[l].keyup)&&s[l].key){const u=s[l],{splitKey:h}=u,f=u.key.split(h),p=[];for(let _=0;_<f.length;_++)p.push(ai(f[_]));p.sort().join("")===ut.sort().join("")&&Q1(e,u,a,t)}}var rn=function e(t,n,o){ut=[];const a=q1(t);let s=[],c="all",l=document,u=0,h=!1,f=!0,p="+",_=!1,m=!1;if(o===void 0&&typeof n=="function"&&(o=n),Object.prototype.toString.call(n)==="[object Object]"){const w=n;w.scope&&(c=w.scope),w.element&&(l=w.element),w.keyup&&(h=w.keyup),w.keydown!==void 0&&(f=w.keydown),w.capture!==void 0&&(_=w.capture),typeof w.splitKey=="string"&&(p=w.splitKey),w.single===!0&&(m=!0)}for(typeof n=="string"&&(c=n),m&&J1(t,c);u<a.length;u++){const w=a[u].split(p);s=[],w.length>1&&(s=Z1(or,w));let b=w[w.length-1];b=b==="*"?"*":ai(b),b in _t||(_t[b]=[]),_t[b].push({keyup:h,keydown:f,scope:c,mods:s,shortcut:a[u],method:o,key:a[u],splitKey:p,element:l})}if(typeof l<"u"&&typeof window<"u"){if(!wn.has(l)){const w=(v=window.event)=>ef(v,l),b=(v=window.event)=>{ef(v,l),sw(v)};wn.set(l,{keydownListener:w,keyupListenr:b,capture:_}),qc(l,"keydown",w,_),qc(l,"keyup",b,_)}if(!Ji){const w=()=>{ut=[]};Ji={listener:w,capture:_},qc(window,"focus",w,_)}if(!ii&&typeof document<"u"){const w=()=>{ut=[];for(const k in Pt)Pt[k]=!1;for(const k in or)e[k]=!1},b=w,v=w;document.addEventListener("fullscreenchange",b),document.addEventListener("webkitfullscreenchange",v),ii={fullscreen:b,webkit:v}}}};function lw(e,t="all"){Object.keys(_t).forEach(n=>{_t[n].filter(o=>o.scope===t&&(o.shortcut===e||o.shortcut==="*")).forEach(o=>{o&&o.method&&o.method({},o)})})}function jc(e){const t=Object.values(_t).flat();if(t.findIndex(({element:n})=>n===e)<0&&e){const{keydownListener:n,keyupListenr:o,capture:a}=wn.get(e)||{};n&&o&&(Yi(e,"keyup",o,a),Yi(e,"keydown",n,a),wn.delete(e))}if(t.length<=0||wn.size<=0){if(Array.from(wn.keys()).forEach(n=>{const{keydownListener:o,keyupListenr:a,capture:s}=wn.get(n)||{};o&&a&&(Yi(n,"keyup",a,s),Yi(n,"keydown",o,s),wn.delete(n))}),wn.clear(),Object.keys(_t).forEach(n=>delete _t[n]),Ji){const{listener:n,capture:o}=Ji;Yi(window,"focus",n,o),Ji=null}ii&&typeof document<"u"&&(document.removeEventListener("fullscreenchange",ii.fullscreen),document.removeEventListener("webkitfullscreenchange",ii.webkit),ii=null)}}var Kc={getPressedKeyString:nw,setScope:Y1,getScope:Qi,deleteScope:aw,getPressedKeyCodes:rw,getAllKeyCodes:ow,isPressed:iw,filter:X1,trigger:lw,unbind:J1,keyMap:ko,modifier:or,modifierMap:Xi};for(const e in Kc){const t=e;Object.prototype.hasOwnProperty.call(Kc,t)&&(rn[t]=Kc[t])}if(typeof window<"u"){const e=window.hotkeys;rn.noConflict=t=>(t&&window.hotkeys===rn&&(window.hotkeys=e),rn),window.hotkeys=rn}function cw(e){const t=e.currentTarget.value;y0(t==="true")}function dw(e){const t=e.currentTarget.value;xt("locale",t)}function uw(e){const t=e.currentTarget.value;xt("loadMode",t)}function hw(e){const t=e.detail.checked;xt("fitWidthIfOversize",t)}function fw(e){const t=e.currentTarget.value;xt("navbar",t)}function pw(e){const t=e.detail.checked;xt("downloadZip",t),t&&Fc({title:W("ATTENTION"),html:W("AUTO_DOWNLOAD"),timer:1e4,icon:"info"})}function gw(e){const t=e.detail.checked;xt("lazyLoadImages",t),t&&Fc({title:W("WARNING"),html:W("LAZY_LOAD"),icon:"warning"})}function mw(e){const t=e.detail.value;xt("lazyStart",typeof t=="string"?parseInt(t,10):t)}function vw(e){const t=e.currentTarget.value;xt("loadSpeed",t),["Extreme","All"].includes(t)&&Fc({title:W("SPEED_WARNING"),html:W("SPEED_WARNING_MESSAGE"),icon:"warning"})}function bw(e){const t=e.detail.value;xt("zoomStep",typeof t=="string"?parseInt(t,10):t)}function ww(e){const t=e.detail.value,n=typeof t=="string"?parseInt(t,10):t;W3("MinZoom",`#MangaOnlineViewer .PageContent .PageImg {min-width: ${n}vw;}`),xt("minZoom",n)}function _w(e){const t=e.detail.checked;xt("hidePageControls",t)}function yw(e){const t=e.currentTarget.value;xt("header",t)}function kw(e){const t=e.detail.value;xt("scrollHeight",typeof t=="string"?parseInt(t,10):t)}function tf(e){No("scrollHeight",t=>{const n=t+e*25;if(n<=0)return 0;const o=Math.ceil(window.innerHeight/200)*100;return n>=o?o:n})}function Ew(e){const t=e.currentTarget.value;xt("deviceMode",t),Fe("device",zl(t))}function rf(e){if(e)if(te("viewMode").startsWith("Fluid")){const t=ye("chapter").value;if(t){const n=e.getBoundingClientRect(),o=t.getBoundingClientRect();t.scrollBy({left:n.left-o.left,top:n.top-o.top,behavior:"instant"})}}else{const t=e.getBoundingClientRect();window.scrollTo({top:t.top+window.scrollY,left:t.left+window.scrollX,behavior:"instant"})}}var nf;function xw(e){const t=ye("images")?.[e]?.ref?.value??zo(e).value;return t?.isConnected?t:document.querySelector("manga-online-viewer")?.shadowRoot?.querySelector(`#PageImg${e}`)??null}function gs(e,t=12){if(e<=0)window.scrollTo(0,0);else{const n=xw(e);if(n&&n.getBoundingClientRect().height>0)rf(n);else if(t>0){requestAnimationFrame(()=>gs(e,t-1));return}else n&&rf(n)}clearTimeout(nf),nf=setTimeout(()=>Fe("scrollToPage",void 0),250)}Vt.listen((e,t,n)=>{n==="scrollToPage"&&e.scrollToPage!==void 0&&gs(e.scrollToPage)});function Eo(e){const t=ye("manga");if(!t||!Number.isFinite(e))return;const n=t.begin??1,o=Math.max(n,Math.min(t.pages,Math.trunc(e)));Fe("currentPage",o),Fe("scrollToPage",o)}function of(e,t=te("zoomMode"),n=te("zoomValue"),o=window.innerWidth,a=window.innerHeight){if(t==="width")e.width=o,e.height=void 0;else if(t==="height")e.width=void 0,e.height=a;else if(t==="percent"){const s=e.naturalWidth??e.ref?.value?.naturalWidth;e.width=s?s*(n/100):void 0,e.height=void 0}return e}function Wn(e=te("zoomMode"),t=te("zoomValue")){xe("Zoom",e,t),Pi(),Bo("zoomMode",e),Bo("zoomValue",t),e==="height"?Fe("scrollToPage",ye("currentPage")):vo("header");const n=ye("images"),o=ye("manga"),a=o?.begin??1,s=o?.pages??1,c=window.innerWidth,l=window.innerHeight,u={};let h=!n;for(let f=a;f<=s;f++){const p=n?.[f],_=of({ref:p?.ref??zo(f),...p},e,t,c,l);p&&p.width===_.width&&p.height===_.height&&p.ref===_.ref?u[f]=p:(u[f]=_,h=!0)}if(h&&Fe("images",u),e==="height"){const f=ye("currentPage");f>0&&requestAnimationFrame(()=>gs(f))}}function si(e,t=te("zoomValue")){return()=>{Wn(e,t)}}function ms(e=1){return()=>{const t=te("zoomValue")+e*te("zoomStep");t>0&&t<500&&Wn("percent",t)}}function Sw(e){const t=e.currentTarget.value;xt("zoomMode",t)}function Mw(e){const t=e.detail.value,n=typeof t=="string"?parseInt(t,10):t;xt("zoomValue",n),Wn("percent",n)}var vs=null,Yc=0;function Aw(e){const t=e.detail.value;vs=typeof t=="string"?parseInt(t,10):t,Yc||(Yc=requestAnimationFrame(()=>{if(Yc=0,vs!==null){const n=vs;vs=null,Wn("percent",n)}}))}function wr(e){return()=>{Bo("viewMode",e),["FluidLTR","FluidRTL","Book","Manga"].includes(e)?(Bo("zoomMode","height"),Bo("header","click"),Wn("height")):(vo("zoomMode"),vo("zoomValue"),vo("header"),Wn())}}function Iw(e){const t=e.currentTarget.value;xt("viewMode",t),wr(t)()}function Ow(e){const t=te("viewMode")==="FluidRTL"?-1:1;ye("chapter").value?.scrollBy({left:.8*window.innerWidth*e*t,behavior:"smooth"})}function Cw(e){const t=ye("currentPage")+e;t<0?Fe("scrollToPage",0):t>(ye("manga")?.pages??1)||Fe("scrollToPage",t)}function Tw(e){window.scrollBy({top:.8*window.innerHeight*e,behavior:"smooth"})}function Lw(e){const t=ye("currentPage"),n=ye("manga");if(!n)return;const o=ye("images")??{},a=n.begin??1,s=n.pages??1,c=u=>{if(u<a||u>s)return!1;if(o[u]?.doublePage)return!0;let h=0;for(let f=u-1;f>=a&&!o[f]?.doublePage;f--)h++;return h%2===0};let l;if(e===1)for(l=t+1;l<=s&&!c(l);)l++;else if(c(t))for(l=t-1;l>a&&!c(l);)l--;else for(l=t;l>a&&!c(l);)l--;l<a?Fe("scrollToPage",0):l>s?Fe("scrollToPage",s):Fe("scrollToPage",l)}function af(e){const t=te("viewMode"),n=te("zoomMode");xe("Scrolling view",t,"zoom",n,"sign",e),t.match(/^(Book|Manga)$/)&&n==="height"?Lw(e):t.startsWith("Fluid")?Ow(e):n==="height"?Cw(e):Tw(e)}function Xc(e){const t=ye("manga")?.[e];t&&t!=="#"?window.location.href=(0,U1.sanitizeUrl)(t):e==="series"&&(ml()?window.location.href=window.location.pathname:window.history.back())}var Pw={SCROLL_UP(){af(-1)},SCROLL_DOWN(){af(1)},NEXT_CHAPTER(){Xc("next")},PREVIOUS_CHAPTER(){Xc("prev")},RETURN_CHAPTER_LIST(){Xc("series")},ENLARGE(){ms(1)()},REDUCE(){ms(-1)()},RESTORE(){si("percent",100)()},FIT_WIDTH(){si("width")()},FIT_HEIGHT(){si("height")()},SETTINGS(){Q3("panel",e=>e==="none"?"settings":"none")},VIEW_MODE_WEBCOMIC(){wr("WebComic")()},VIEW_MODE_VERTICAL(){wr("Vertical")()},VIEW_MODE_LEFT(){wr("FluidRTL")()},VIEW_MODE_RIGHT(){wr("FluidLTR")()},VIEW_MODE_GALLERY(){wr("Gallery")()},SCROLL_START(){hs()},INCREASE_SPEED(){tf(1)},DECREASE_SPEED(){tf(-1)},TOGGLE_CONTROLS(){No("hidePageControls",e=>!e)},GO_TO_PAGE(){window.dispatchEvent(new CustomEvent("mov-focus-goto-page"))}};function sf(){document.onkeydown=null,document.onkeyup=null,window.onkeydown=null,window.onkeyup=null,window.onload=null,document.body.onload=null,rn.unbind(),Te.default.keys(te("keybinds")).forEach(e=>{rn(te("keybinds")[e]?.join(",")??"",Te.default.throttle(t=>{ye("panel")!=="keybindingsEditor"&&(t.composedPath().some(n=>n instanceof HTMLElement&&["INPUT","TEXTAREA","SELECT"].includes(n.tagName))||(t.preventDefault(),t.stopImmediatePropagation(),t.stopPropagation(),Pw[e]()))},100))})}function Jc(){Fe("panel","none")}function Rw(){Fe("panel","settings")}function $w(){Fe("panel","keybindings")}function Dw(e){const t={};Te.default.keys(e).forEach(n=>{const o=e[n].value;if(o){const a=o.value.split(",").map(s=>s.trim()).filter(s=>s!=="");t[n]=a.length>0?a:void 0}}),xt("keybinds",t),Fe("panel","keybindings"),sf()}function zw(){Fe("panel","keybindingsEditor")}var Bw="#Header{box-sizing:border-box;will-change:transform;background-color:var(--theme-surface-glass,var(--theme-background-color));-webkit-backdrop-filter:blur(14px)saturate(140%);border-bottom:1px solid var(--theme-border-color);min-height:54px;box-shadow:var(--theme-shadow-md,0 4px 16px #0000004d);z-index:900;flex-flow:row;justify-content:space-between;align-items:center;gap:14px;padding:8px 20px;transition:transform .28s cubic-bezier(.22,1,.36,1),opacity .2s;display:flex;position:sticky;top:0;left:0;right:0}#Header.click{padding-left:60px}#Header:not(.visible,.headroom-top,.fixed,.simple),#Header.scroll.headroom-hide:not(.visible){position:sticky;top:0;transform:translateY(-100%)}#Header.scroll.headroom-show,#Header.headroom-end,#Header.visible{position:sticky;top:0;transform:translateY(0%)}#Header.headroom-top{transform:translateY(0%)}#Header.fixed{position:sticky;top:0;transform:translateY(0%)}#Header.simple{position:static;top:0;transform:translateY(0%)}#Header.zen,#Header.fixed.zen,#Header.simple.zen,#Header.scroll.headroom-show.zen,#Header.headroom-end.zen,#Header.visible.zen{opacity:0;pointer-events:none;transform:translateY(-100%)}#Header mov-button{--mov-color-on-quiet:var(--theme-text-color);--mov-color-fill-quiet:color-mix(in srgb, var(--theme-text-color) 10%, transparent)}#Toolbar,#GlobalFunctions{background:color-mix(in srgb, var(--theme-text-color) 5%, transparent);border:1px solid var(--theme-border-color);border-radius:10px;padding:2px}#menu{z-index:1;color:var(--theme-body-text-color);width:40px;height:40px;position:fixed}#menu:not(.click),#menu.hide{display:none}#menu.click{z-index:901;opacity:.9;top:10px;left:10px}#Toolbar{flex-shrink:0;order:1}#GlobalFunctions{flex-shrink:0;order:4}#ViewerTitle{flex:auto;order:2;justify-content:center;min-width:0;display:flex}#ZoomControl{flex-direction:column;flex-shrink:0;order:3;align-items:center;gap:2px;min-width:118px;padding:2px 8px;display:flex}#ZoomVal{letter-spacing:.01em;color:var(--theme-muted-text-color,var(--theme-text-color));font-variant-numeric:tabular-nums;font-size:12px;font-weight:500}#MangaTitle{letter-spacing:-.01em;white-space:nowrap;text-overflow:ellipsis;min-width:120px;max-width:42vw;margin:0;padding:2px 4px;font-size:16px;font-weight:600;overflow:hidden}",lf="#Header.tablet{flex-flow:wrap;justify-content:center;gap:6px;display:flex}.tablet #ViewerTitle{order:4;min-height:auto}.tablet #GlobalFunctions{order:2}.tablet #Toolbar{order:1}#Header.mobile{flex-flow:row;justify-content:space-between;align-items:center;gap:8px;min-height:50px;padding:6px 10px;display:flex}.mobile #Toolbar{flex-shrink:0;order:1}.mobile #ViewerTitle{flex:auto;order:2;justify-content:flex-start;min-width:0;height:auto;margin-top:0;padding:0}.mobile #GlobalFunctions{flex-shrink:0;order:3}#Header.mobile.click+#Chapter:not(.webcomic,.vertical){position:sticky}.tablet #MangaTitle{max-width:90vw}.mobile #MangaTitle{min-width:0;max-width:100%;font-size:14px}.mobile .PageFunctions{padding:0}.mobile .PageFunctions .PageButton.Bookmark{opacity:1}.mobile #GlobalFunctions #ZoomSlider,.tablet #GlobalFunctions #ZoomSlider,.mobile .PageFunctions .PageButton:not(.Bookmark),.tablet #Counters,.mobile #ZoomControl,.mobile #ZoomDropdown,.mobile #ViewDropdown,.mobile #FileDropdown :where(:nth-child(3),:nth-child(4)),.mobile #BookMode,.mobile #MangaMode,.tablet #BookMode,.tablet #MangaMode{display:none}",ea=class extends nt{static{this.styles=[Pe(Bw),Pe(lf),Pe(N1),Ot``]}constructor(){super(),this.zenMode=!1,this.headroomController=new C7(this),this.titleController=new T7(this)}updated(t){super.updated(t),t.has("manga")&&this.manga&&requestAnimationFrame(()=>{this.manga&&this.titleController.observe(this.mangaTitleElement,this.manga?.title??"Manga Online Viewer")})}render(){if(!this.manga)return Q``;const{headroom:t,headerVisible:n}=this.headroomController,o=te("keybinds"),a=s=>{if(ye("device")!=="desktop")return Se;const c=o[s];return!c||c.length===0?Se:c.map(l=>Q`<kbd slot="details">${l}</kbd>`)};return Q`
      <toggle-button
        id="menu"
        mode="burger"
        class="${Et({[te("header")]:!0,hide:["top","end"].includes(t)})}"
        ?active=${n}
        @toggle=${this.headroomController.toggleHeaderVisibility}
      >
      </toggle-button>
      <header
        id="Header"
        class="${Et({[te("header")]:!0,[`headroom-${t}`]:!0,visible:!this.zenMode&&n&&["hide","none"].includes(t),zen:this.zenMode,[ye("device")]:!0})}"
      >
        <mov-button-group
          id="Toolbar"
          class="${Et({"button-group-merged-end":["mobile","tablet"].includes(ye("device"))})}"
        >
          <mov-dropdown id="FileDropdown">
            <mov-button
              slot="trigger"
              appearance="plain"
              title="${W("FILE_MENU")}"
            >
              <mov-icon
                label="File"
                name="IconDotsVertical"
              ></mov-icon>
            </mov-button>
            <mov-dropdown-item
              id="settings"
              @click=${Rw}
            >
              <mov-icon
                slot="icon"
                name="IconSettings"
              ></mov-icon>
              ${W("SETTINGS")} ${a("SETTINGS")}
            </mov-dropdown-item>
            <mov-dropdown-item
              id="keybindings"
              @click=${$w}
            >
              <mov-icon
                slot="icon"
                name="IconKeyboard"
              ></mov-icon>
              ${W("KEYBINDINGS")}
            </mov-dropdown-item>
            <mov-dropdown-item
              id="bookmarks"
              class="tablets"
              @click=${D7}
            >
              <mov-icon
                slot="icon"
                name="IconBookmarks"
              ></mov-icon>
              ${W("BOOKMARKS")}
            </mov-dropdown-item>
            <mov-divider></mov-divider>
            <mov-dropdown-item
              id="AutoScroll"
              class="${Et({running:ye("autoScroll")})}"
              @click=${hs}
            >
              <mov-icon
                slot="icon"
                name="${ye("autoScroll")?"IconPlayerPause":"IconPlayerPlay"}"
              ></mov-icon>
              ${W("SCROLL_START")} ${a("SCROLL_START")}
            </mov-dropdown-item>
            <mov-dropdown-item
              id="pageControls"
              class="tablets phones"
              @click="${J7}"
              ?selected=${te("hidePageControls")}
            >
              <mov-icon
                slot="icon"
                name="IconListNumbers"
              ></mov-icon>
              ${W("TOGGLE_CONTROLS")} ${a("TOGGLE_CONTROLS")}
            </mov-dropdown-item>
          </mov-dropdown>

          <mov-dropdown
            id="ViewDropdown"
            checkable
          >
            <mov-button
              slot="trigger"
              appearance="plain"
              title="${W("VIEW_MENU")}"
            >
              <mov-icon
                label="View"
                name="IconApiBook"
              ></mov-icon>
            </mov-button>
            <mov-dropdown-item
              id="webComic"
              class="tablets"
              @click="${wr("WebComic")}"
              ?selected=${te("viewMode")==="WebComic"}
            >
              <mov-icon
                slot="icon"
                name="IconSpacingVertical"
              ></mov-icon>
              ${W("VIEW_MODE_WEBCOMIC")} ${a("VIEW_MODE_WEBCOMIC")}
            </mov-dropdown-item>
            <mov-dropdown-item
              id="verticalMode"
              class="tablets"
              @click="${wr("Vertical")}"
              ?selected=${te("viewMode")==="Vertical"}
            >
              <mov-icon
                slot="icon"
                name="IconArrowAutofitDown"
              ></mov-icon>
              ${W("VIEW_MODE_VERTICAL")} ${a("VIEW_MODE_VERTICAL")}
            </mov-dropdown-item>
            <mov-divider></mov-divider>
            <mov-dropdown-item
              id="ltrMode"
              @click="${wr("FluidLTR")}"
              ?selected=${te("viewMode")==="FluidLTR"}
            >
              <mov-icon
                slot="icon"
                name="IconArrowAutofitRight"
              ></mov-icon>
              ${W("VIEW_MODE_LEFT")} ${a("VIEW_MODE_LEFT")}
            </mov-dropdown-item>
            <mov-dropdown-item
              id="rtlMode"
              @click="${wr("FluidRTL")}"
              ?selected=${te("viewMode")==="FluidRTL"}
            >
              <mov-icon
                slot="icon"
                name="IconArrowAutofitLeft"
              ></mov-icon>
              ${W("VIEW_MODE_RIGHT")} ${a("VIEW_MODE_RIGHT")}
            </mov-dropdown-item>
            <mov-divider></mov-divider>
            <mov-dropdown-item
              id="BookMode"
              @click="${wr("Book")}"
              ?selected=${te("viewMode")==="Book"}
            >
              <mov-icon
                slot="icon"
                name="IconBookArrowRight"
              ></mov-icon>
              ${W("VIEW_MODE_BOOK")} ${a("VIEW_MODE_BOOK")}
            </mov-dropdown-item>
            <mov-dropdown-item
              id="MangaMode"
              @click="${wr("Manga")}"
              ?selected=${te("viewMode")==="Manga"}
            >
              <mov-icon
                slot="icon"
                name="IconBookArrowLeft"
              ></mov-icon>
              ${W("VIEW_MODE_MANGA")} ${a("VIEW_MODE_MANGA")}
            </mov-dropdown-item>
            <mov-divider></mov-divider>
            <mov-dropdown-item
              id="GalleryMode"
              @click="${wr("Gallery")}"
              ?selected=${te("viewMode")==="Gallery"}
            >
              <mov-icon
                slot="icon"
                name="IconLayoutDashboard"
              ></mov-icon>
              ${W("VIEW_MODE_GALLERY")} ${a("VIEW_MODE_GALLERY")}
            </mov-dropdown-item>
          </mov-dropdown>
          <mov-dropdown
            id="ZoomDropdown"
            checkable
          >
            <mov-button
              slot="trigger"
              appearance="plain"
              title="${W("ZOOM_MENU")}"
            >
              <mov-icon
                label="Zoom"
                name="IconZoom"
              ></mov-icon>
            </mov-button>
            <mov-dropdown-item
              id="enlarge"
              @click="${ms()}"
            >
              <mov-icon
                slot="icon"
                name="IconZoomInArea"
              ></mov-icon>
              ${W("ENLARGE")} ${a("ENLARGE")}
            </mov-dropdown-item>
            <mov-dropdown-item
              id="restore"
              @click="${si("percent",100)}"
            >
              <mov-icon
                slot="icon"
                name="IconZoomPan"
              ></mov-icon>
              ${W("RESTORE")} ${a("RESTORE")}
            </mov-dropdown-item>
            <mov-dropdown-item
              id="reduce"
              @click="${ms(-1)}"
            >
              <mov-icon
                slot="icon"
                name="IconZoomOutArea"
              ></mov-icon>
              ${W("REDUCE")} ${a("REDUCE")}
            </mov-dropdown-item>
            <mov-divider></mov-divider>
            <mov-dropdown-item
              id="fitWidth"
              @click="${si("width")}"
              ?selected=${te("zoomMode")==="width"}
            >
              <mov-icon
                slot="icon"
                name="IconArrowAutofitWidth"
              ></mov-icon>
              ${W("FIT_WIDTH")} ${a("FIT_WIDTH")}
            </mov-dropdown-item>
            <mov-dropdown-item
              id="fitHeight"
              @click="${si("height")}"
              ?selected=${te("zoomMode")==="height"}
            >
              <mov-icon
                slot="icon"
                name="IconArrowAutofitHeight"
              ></mov-icon>
              ${W("FIT_HEIGHT")} ${a("FIT_HEIGHT")}
            </mov-dropdown-item>
          </mov-dropdown>
        </mov-button-group>
        <mov-button-group
          id="GlobalFunctions"
          class="${Et({"button-group-merged-start":["mobile","tablet"].includes(ye("device"))})}"
        >
          <mov-button
            id="series"
            appearance="plain"
            href="${this.manga.series??Se}"
            @click=${Vc}
            title="${W("RETURN_CHAPTER_LIST")}"
            ?disabled=${!this.manga.series}
          >
            <mov-icon name="IconBooksReturn"></mov-icon>
          </mov-button>
          <mov-button
            id="download"
            appearance="plain"
            title="${W("DOWNLOAD_ZIP")}"
            @click=${V1}
            ?disabled=${ye("download")!=="available"}
            ?loading=${ye("download")==="working"}
          >
            <mov-icon
              name="${ye("download")==="working"?"IconLoader2":"IconFileDownload"}"
            ></mov-icon>
          </mov-button>
          <mov-button
            id="prev"
            appearance="plain"
            href="${this.manga.prev??Se}"
            title="${W("PREVIOUS_CHAPTER")}"
            @click=${Vc}
            ?disabled=${!this.manga.prev}
          >
            <mov-icon name="IconArrowBigLeft"></mov-icon>
          </mov-button>
          <mov-button
            id="next"
            appearance="plain"
            href="${this.manga.next??Se}"
            title="${W("NEXT_CHAPTER")}"
            @click=${Vc}
            ?disabled=${!this.manga.next}
          >
            <mov-icon name="IconArrowBigRight"></mov-icon>
          </mov-button>
        </mov-button-group>
        <div id="ViewerTitle">
          <h1
            id="MangaTitle"
            title="${this.manga.title}"
          >
            ${this.titleController.value??this.manga.title}
          </h1>
        </div>
        <div id="ZoomControl">
          <output id="ZoomVal">
            Zoom:
            ${te("zoomMode")==="percent"?`${te("zoomValue")}%`:te("zoomMode")}
          </output>
          <mov-slider
            id="Zoom"
            name="Zoom"
            .value="${te("zoomValue")}"
            min="${te("minZoom")}"
            max="200"
            show-tooltip
            @input=${Aw}
          ></mov-slider>
        </div>
      </header>
    `}};D([Yr("#MangaTitle")],ea.prototype,"mangaTitleElement",void 0),D([K({type:Object})],ea.prototype,"manga",void 0),D([K({type:Boolean,reflect:!0})],ea.prototype,"zenMode",void 0),ea=D([dt("reader-header"),(0,oi.useStores)(Tt,po,go)],ea);var Nw="#BookmarksPanel{text-align:center;--width:100vw}#BookmarksList{flex-direction:column;gap:8px;max-height:60vh;padding:4px;display:flex;overflow:auto}.bookmark-item{border:1px solid var(--theme-border-color);background-color:var(--theme-hightlight-color);text-align:left;border-radius:10px;align-items:center;gap:1rem;padding:.75rem 1rem;transition:background-color .15s,border-color .15s;display:flex}.bookmark-item:hover{border-color:color-mix(in srgb, var(--mov-color-fill-loud) 55%, var(--theme-border-color))}.bookmark-info{flex-grow:1;min-width:0}.bookmark-name{margin-bottom:2px;font-size:14px;font-weight:600}.bookmark-url{white-space:nowrap;text-overflow:ellipsis;color:var(--theme-muted-text-color,color-mix(in oklab, var(--theme-body-text-color), transparent 35%));font-size:12px;text-decoration:none;display:block;overflow:hidden}.bookmark-url:hover{text-decoration:underline}.bookmark-details{text-align:right;font-variant-numeric:tabular-nums;width:96px;color:var(--theme-muted-text-color,color-mix(in oklab, var(--theme-body-text-color), transparent 35%));flex-shrink:0;font-size:12px}.bookmark-details>div{padding:2px 0}.bookmark-page{color:var(--theme-text-color);font-weight:600}.bookmark-actions{flex-shrink:0;gap:.4rem;display:flex}",cf=class extends nt{static{this.styles=[Pe(Nw)]}listBookmarks(){return fl(te("bookmarks"))?[W("LIST_EMPTY")]:te("bookmarks").map((t,n)=>Q`
        <div
          id="Bookmark${n+1}"
          class="bookmark-item"
        >
          <div class="bookmark-info">
            <div class="bookmark-name">${t.name}</div>
            <a
              class="bookmark-url"
              href="${t.url}"
              target="_blank"
              >${t.url}</a
            >
          </div>
          <div class="bookmark-details">
            <div class="bookmark-date">${new Date(t.date).toISOString().slice(0,10)}</div>
            <div class="bookmark-page">Page: ${t.page}</div>
          </div>
          <div class="bookmark-actions">
            <a
              href="${t.url}"
              target="_blank"
            >
              <mov-button
                title="Open Bookmark"
                size="small"
              >
                <mov-icon
                  name="IconExternalLink"
                  size="16px"
                ></mov-icon>
              </mov-button>
            </a>
            <mov-button
              title="Delete Bookmark"
              size="small"
              value="${t.url}"
              @click=${$7}
            >
              <mov-icon
                name="IconTrash"
                size="16px"
              ></mov-icon>
            </mov-button>
          </div>
        </div>
      `)}render(){const t=ye("panel")==="bookmarks";return Q`
      <mov-dialog
        id="BookmarksPanel"
        ?open=${t}
        light-dismiss
        @close=${Jc}
      >
        <mov-button
          class="Bookmark"
          title="${W("BOOKMARK")}"
          @click=${G1}
          slot="header-actions"
        >
          <mov-icon
            name="${Ho()===void 0?"IconBookmark":"IconBookmarkOff"}"
            size="24px"
          ></mov-icon>
        </mov-button>
        <h2 slot="header">${W("BOOKMARKS")}</h2>
        <h2 slot="label">${W("BOOKMARKS")}</h2>
        <div id="BookmarksList">${t?this.listBookmarks():Se}</div>
      </mov-dialog>
    `}};cf=D([dt("bookmark-panel"),(0,oi.useStores)(Tt,po,mo)],cf);function*Hw(e,t){const n=typeof t=="function";if(e!==void 0){let o=-1;for(const a of e)o>-1&&(yield n?t(o):t),o++,yield a}}var Fw="#KeybindingsPanel div{line-height:1.5}#KeybindingsPanel #KeybindingsList{grid-template-columns:1fr 1.4fr;align-items:center;gap:8px 12px;font-size:13px;display:grid}#KeybindingsPanel .ControlButton{justify-content:center;align-items:center;gap:.5em;margin-left:4px;padding:6px 12px}#KeybindingsPanel label{font-weight:500;display:block}#KeybindingsPanel input{box-sizing:border-box;border:1px solid var(--theme-border-color);background:var(--theme-hightlight-color);width:100%;color:var(--theme-text-color);border-radius:8px;padding:6px 10px;font-size:13px;display:inline-block}#KeybindingsPanel input:focus{outline:2px solid var(--mov-color-fill-loud);outline-offset:1px}#KeybindingsPanel #HotKeysRules{border:1px solid var(--theme-border-color);background:var(--theme-hightlight-color);color:var(--theme-muted-text-color,var(--theme-text-color));border-radius:10px;grid-column:span 2;margin-top:16px;padding:12px;font-size:12px}",df=class extends nt{constructor(...t){super(...t),this.keybindsRefs=Te.default.keys(te("keybinds")).reduce((n,o)=>(n[o]=Ml(),n),{})}static{this.styles=[Pe(Fw),Pe(N1)]}keybindList(){const t=te("keybinds");return Te.default.keys(t).map(n=>{const o=t[n]?.length?Hw(t[n]?.map(a=>Q`<kbd class="dark">${a}</kbd>`)," / "):"";return Q`<span>${W(n)}:</span> <span>${o}</span>`})}keybindEditor(){const t=te("keybinds");return Te.default.keys(t).map(n=>Q`<label for="${n}">${W(n)}:</label>
          <input
            type="text"
            class="KeybindInput"
            id="${n}"
            name="${n}"
            value="${t[n]?.join(" , ")??Se}"
            ${Il(this.keybindsRefs[n])}
          />`)}render(){const t=ye("panel"),n=t.startsWith("keybindings"),o=t==="keybindingsEditor";return Q`
      <mov-drawer
        id="KeybindingsPanel"
        ?open=${n}
        placement="end"
        @close=${Jc}
      >
        <h2 slot="label">${W("KEYBINDINGS")}</h2>
        ${n?Q`
              <div
                class="controls"
                slot="header-actions"
              >
                ${o?Q` <mov-button
                      id="SaveKeybindings"
                      type="button"
                      title="${W("SAVE_KEYBINDS")}"
                      @click=${()=>Dw(this.keybindsRefs)}
                    >
                      <mov-icon
                        name="IconDeviceFloppy"
                        size="16px"
                        slot="start"
                      ></mov-icon>
                      ${W("BUTTON_SAVE")}
                    </mov-button>`:Q` <mov-button
                      id="EditKeybindings"
                      type="button"
                      title="${W("EDIT_KEYBINDS")}"
                      @click=${zw}
                    >
                      <mov-icon
                        name="IconPencil"
                        size="16px"
                        slot="start"
                      ></mov-icon>
                      ${W("BUTTON_EDIT")}
                    </mov-button>`}
              </div>
              <div id="KeybindingsList">
                ${o?this.keybindEditor():this.keybindList()}
              </div>
              <div id="HotKeysRules">${c0(W("KEYBIND_RULES"))}</div>
            `:Se}
      </mov-drawer>
    `}};df=D([dt("keybindings-panel"),(0,oi.useStores)(Tt,po,mo)],df);var Gw={},uf=Ln(class extends uo{constructor(){super(...arguments),this.ot=Gw}render(e,t){return t()}update(e,[t,n]){if(Array.isArray(t)){if(Array.isArray(this.ot)&&this.ot.length===t.length&&t.every((o,a)=>o===this.ot[a]))return Wt}else if(this.ot===t)return Wt;return this.ot=Array.isArray(t)?Array.from(t):t,this.render(t,n)}}),Uw=Ln(class extends uo{constructor(e){if(super(e),e.type!==Fr.PROPERTY&&e.type!==Fr.ATTRIBUTE&&e.type!==Fr.BOOLEAN_ATTRIBUTE)throw Error("The `live` directive is not allowed on child or event bindings");if(!Qu(e))throw Error("`live` bindings can only contain a single expression")}render(e){return e}update(e,[t]){if(t===Wt||t===Se)return t;const n=e.element,o=e.name;if(e.type===Fr.PROPERTY){if(t===n[o])return Wt}else if(e.type===Fr.BOOLEAN_ATTRIBUTE){if(!!t===n.hasAttribute(o))return Wt}else if(e.type===Fr.ATTRIBUTE&&n.getAttribute(o)===t+"")return Wt;return t0(e),t}}),hf=(e,t,n)=>{const o=new Map;for(let a=t;a<=n;a++)o.set(e[a],a);return o},ff=Ln(class extends uo{constructor(e){if(super(e),e.type!==Fr.CHILD)throw Error("repeat() can only be used in text expressions")}dt(e,t,n){let o;n===void 0?n=t:t!==void 0&&(o=t);const a=[],s=[];let c=0;for(const l of e)a[c]=o?o(l,c):c,s[c]=n(l,c),c++;return{values:s,keys:a}}render(e,t,n){return this.dt(e,t,n).values}update(e,[t,n,o]){const a=$m(e),{values:s,keys:c}=this.dt(t,n,o);if(!Array.isArray(a))return this.ut=c,s;const l=this.ut??=[],u=[];let h,f,p=0,_=a.length-1,m=0,w=s.length-1;for(;p<=_&&m<=w;)if(a[p]===null)p++;else if(a[_]===null)_--;else if(l[p]===c[m])u[m]=co(a[p],s[m]),p++,m++;else if(l[_]===c[w])u[w]=co(a[_],s[w]),_--,w--;else if(l[p]===c[w])u[w]=co(a[p],s[w]),Ii(e,u[w+1],a[p]),p++,w--;else if(l[_]===c[m])u[m]=co(a[_],s[m]),Ii(e,a[p],a[_]),_--,m++;else if(h===void 0&&(h=hf(c,m,w),f=hf(l,p,_)),h.has(l[p]))if(h.has(l[_])){const b=f.get(c[m]),v=b!==void 0?a[b]:null;if(v===null){const k=Ii(e,a[p]);co(k,s[m]),u[m]=k}else u[m]=co(v,s[m]),Ii(e,a[p],v),a[b]=null;m++}else Sl(a[_]),_--;else Sl(a[p]),p++;for(;m<=w;){const b=Ii(e,u[w+1]);co(b,s[m]),u[m++]=b}for(;p<=_;){const b=a[p++];b!==null&&Sl(b)}return this.ut=c,t0(e,u),Wt}});function bs(e,t=1){const n=Math.max(1,t),o=e-n+1;if(o<=0)return[];const a=new Array(o);for(let s=0;s<o;s++)a[s]=n+s;return a}function pf(e){e.deltaY&&(e.currentTarget.scrollLeft+=e.deltaY+e.deltaX,e.preventDefault())}function Ww(e){e.deltaY&&(e.currentTarget.scrollLeft-=e.deltaY-e.deltaX,e.preventDefault())}var Vw=":host{--side-rail-width:clamp(84px, calc(23vw + 14px), 102px);--toolbar-height:var(--reader-toolbar-height,54px);color:var(--theme-text-color);font:14px Inter,system-ui,-apple-system,sans-serif;display:block}.dock{z-index:940;background:var(--theme-surface-glass,var(--theme-hightlight-color));-webkit-backdrop-filter:blur(16px)saturate(140%);border:1px solid var(--theme-border-color);width:max-content;max-width:calc(100vw - 24px);box-shadow:var(--theme-shadow-lg,0 12px 32px #00000059);border-radius:16px;transition:transform .28s cubic-bezier(.22,1,.36,1),opacity .2s;position:fixed;bottom:14px;left:50%;overflow:hidden;transform:translate(-50%)}:host([zenmode]) .dock,:host([zenMode]) .dock{opacity:0;pointer-events:none;transform:translate(-50%,calc(100% + 28px))}:host([zenmode]) #Thumbnails,:host([zenMode]) #Thumbnails{opacity:0;pointer-events:none}.reading-progress{background:color-mix(in srgb, var(--theme-text-color) 10%, transparent);z-index:945;pointer-events:none;height:3px;position:fixed;inset:auto 0 0}.reading-progress-fill{background:var(--mov-color-fill-loud);transform-origin:0;width:100%;height:100%;transition:transform .2s}form{box-sizing:border-box;height:calc(var(--toolbar-height) - 2px);justify-content:center;align-items:center;gap:6px;max-width:880px;margin:0 auto;padding:0 10px;display:flex}form:has(.page-slider){min-width:min(520px,100vw - 32px)}button{box-sizing:border-box;min-width:44px;min-height:44px;color:inherit;font:inherit;cursor:pointer;background:0 0;border:1px solid #0000;border-radius:8px;place-items:center;padding:4px;transition:background-color .14s,border-color .14s,transform .12s;display:inline-grid}button:disabled{opacity:.35;cursor:default}button:enabled:hover,.thumbnails-toggle[aria-expanded=true]{background:color-mix(in srgb, var(--mov-color-fill-loud) 18%, transparent);border-color:color-mix(in srgb, var(--mov-color-fill-loud) 40%, var(--theme-border-color))}button:enabled:active{transform:scale(.95)}button:focus-visible,input:focus-visible{outline:2px solid var(--mov-color-fill-loud);outline-offset:-2px}button svg{width:19px;height:19px}.counter{white-space:nowrap;font-variant-numeric:tabular-nums;align-items:center;gap:5px;font-size:13px;font-weight:500;display:flex}#PageNumber{box-sizing:border-box;border:1px solid var(--theme-border-color);background:var(--theme-body-background);width:54px;min-height:38px;color:inherit;text-align:center;font:inherit;border-radius:8px;padding:0 4px;font-size:15px;font-weight:600;transition:border-color .14s,box-shadow .14s}#PageNumber:focus{border-color:var(--mov-color-fill-loud);box-shadow:0 0 0 3px color-mix(in srgb, var(--mov-color-fill-loud) 28%, transparent);outline:none}.page-slider{width:0;min-width:32px;min-height:44px;accent-color:var(--mov-color-fill-loud);cursor:pointer;flex:1;margin:0 4px}#Thumbnails{bottom:var(--toolbar-height);box-sizing:border-box;overscroll-behavior:contain;background:var(--theme-surface-glass,var(--theme-hightlight-color));-webkit-backdrop-filter:blur(16px)saturate(140%);border:1px solid var(--theme-border-color);scrollbar-width:thin;gap:8px;padding:8px;display:flex;position:fixed}#Thumbnails.bottom{-webkit-backdrop-filter:none;background:0 0;border-width:1px 0 0;justify-content:safe center;position:static;overflow-x:auto}#Thumbnails.left,#Thumbnails.right{width:var(--side-rail-width);max-height:calc(100dvh - var(--toolbar-height) - 80px);box-shadow:var(--theme-shadow-lg,0 12px 32px #0006);flex-direction:column;overflow-y:auto}#Thumbnails.left{border-radius:0 12px 0 0;left:0}#Thumbnails.right{border-radius:12px 0 0;right:0}.thumbnail{border:1px solid var(--theme-border-color);background:var(--theme-body-background);font-variant-numeric:tabular-nums;border-radius:8px;flex:none;grid-template-rows:minmax(0,1fr) auto;gap:4px;width:72px;height:96px;padding:4px;font-size:12px}.thumbnail:hover{transform:translateY(-2px)}#Thumbnails:not(.bottom) .thumbnail{width:100%;height:clamp(92px,30vw,114px)}.thumbnails-toggle{align-items:center;gap:6px;padding-inline:10px;display:inline-flex}.thumbnails-toggle[aria-expanded=true]{color:var(--mov-color-on-loud);background:var(--mov-color-fill-loud);border-color:var(--mov-color-fill-loud)}@media (width<=560px){nav:has(.page-slider){--toolbar-height:96px}form:has(.page-slider){grid-template-rows:1fr 1fr;grid-template-columns:auto auto auto minmax(0,1fr);gap:0 4px;display:grid}.page-slider{grid-area:2/1/auto/-1;width:100%;margin:0}.thumbnails-toggle{justify-self:end;min-width:0;max-width:100%}.thumbnails-toggle span{text-overflow:ellipsis;white-space:nowrap;overflow:hidden}}.thumbnail img{object-fit:contain;border-radius:4px;width:100%;height:100%}.thumbnail[aria-current=page]{border-color:var(--mov-color-fill-loud);box-shadow:0 0 0 2px color-mix(in srgb, var(--mov-color-fill-loud) 45%, transparent);font-weight:700}.edge{z-index:99;top:var(--header-height,54px);bottom:var(--toolbar-height);opacity:0;-webkit-tap-highlight-color:transparent;border:0;border-radius:0;width:max(44px,10vw);padding:0;transition:opacity .2s ease-in-out,background .2s;position:fixed}.edge svg{background:var(--theme-surface-glass,#171a21b8);border:1px solid var(--theme-border-color);border-radius:999px;width:44px;max-width:100%;height:44px;padding:8px;box-shadow:0 4px 16px #00000059}.edge.left{left:0}.edge.right{right:0}nav:has(#Thumbnails.left) .edge.left{left:var(--side-rail-width)}nav:has(#Thumbnails.right) .edge.right{right:var(--side-rail-width)}.edge:disabled{display:none}.edge:enabled:hover,.edge:focus-visible{opacity:1;background:color-mix(in srgb, var(--mov-color-fill-loud) 8%, transparent)}.edge:enabled:active{background:color-mix(in srgb, var(--mov-color-fill-loud) 16%, transparent)}",nn=class extends nt{constructor(...t){super(...t),this.mode="bottom",this.showSlider=!1,this.showEdgeArrows=!1,this.thumbnailsOpen=!1,this.zenMode=!1,this.pageInputValue=null,this.dockObserver=new ResizeObserver(([n])=>{this.style.height=`${n.borderBoxSize[0].blockSize}px`}),this.focusPageInput=()=>{this.pageInput?.focus(),this.pageInput?.select()}}static{this.styles=Pe(Vw)}connectedCallback(){super.connectedCallback(),window.addEventListener("mov-focus-goto-page",this.focusPageInput),this.unsubscribeImages=m0.listen(()=>{this.thumbnailsOpen&&this.mode!=="disabled"&&this.requestUpdate()})}disconnectedCallback(){super.disconnectedCallback(),this.dockObserver.disconnect(),this.observedDock=void 0,this.unsubscribeImages?.(),this.unsubscribeImages=void 0,window.removeEventListener("mov-focus-goto-page",this.focusPageInput)}updated(t){const n=this.renderRoot.querySelector(".dock");n&&n!==this.observedDock&&(this.observedDock&&this.dockObserver.unobserve(this.observedDock),this.dockObserver.observe(n),this.observedDock=n);const o=this.thumbnailStrip,a=o?.querySelector('[aria-current="page"]')??void 0,s=t.has("mode");if(o&&a&&(this.activeThumbnail!==a||s)){const c=o.getBoundingClientRect(),l=a.getBoundingClientRect();this.mode==="bottom"?o.scrollLeft+=(l.left+l.right-c.left-c.right)/2:o.scrollTop+=(l.top+l.bottom-c.top-c.bottom)/2}this.activeThumbnail=a}handlePageInput(t){this.pageInputValue=t.currentTarget.value}resetPageInput(){this.pageInputValue=null,this.requestUpdate()}handlePageKeydown(t){t.stopPropagation(),t.key==="Escape"&&this.pageInput?.blur()}submitPage(t){t.preventDefault();const n=this.pageInput?.value.trim();n&&/^\d+$/.test(n)&&Eo(Number(n)),this.pageInput?.blur()}changePageFromSlider(t){Eo(t.currentTarget.valueAsNumber)}renderThumbnails(t,n,o){const a=ye("images"),s=W("GO_TO_PAGE");return Q`
      <div
        id="Thumbnails"
        class=${this.mode}
        role="group"
        aria-label=${W("THUMBNAILS")}
        @wheel=${this.mode==="bottom"?pf:null}
      >
        ${ff(bs(n,t),c=>c,c=>{const l=a?.[c],u=c===o,h=l?.src,f=l?.status;return uf([h,f,u,s],()=>{const p=`${s} ${c}`;return Q`
                <button
                  class="thumbnail"
                  type="button"
                  aria-label=${p}
                  title=${p}
                  aria-current=${u?"page":Se}
                  @click=${()=>Eo(c)}
                >
                  ${h&&f!=="error"?Q`<img
                          src=${h}
                          alt=""
                          loading="lazy"
                          decoding="async"
                          fetchpriority="low"
                        />`:f==="error"?u7:d7}
                  <span>${c}</span>
                </button>
              `})})}
      </div>
    `}render(){const t=ye("manga");if(!t)return Se;const n=t.begin??1,o=Math.max(n,t.pages),a=Math.max(n,Math.min(o,ye("currentPage"))),s=this.mode!=="disabled",c=s&&this.thumbnailsOpen,l=W("PREVIOUS_PAGE"),u=W("NEXT_PAGE"),h=W("GO_TO_PAGE"),f=te("keybinds").GO_TO_PAGE?.join(" / "),p=W("THUMBNAILS"),_=(a-n+1)/(o-n+1)*100;return Q`
      <nav aria-label=${W("READER_NAVIGATION")}>
        ${this.showEdgeArrows?Q`
          <button class="edge left" type="button" ?disabled=${a<=n}
            aria-label=${l} title=${l} @click=${()=>Eo(a-1)}>
            ${$1}
          </button>
          <button class="edge right" type="button" ?disabled=${a>=o}
            aria-label=${u} title=${u} @click=${()=>Eo(a+1)}>
            ${D1}
          </button>
        `:Se}
        ${c&&this.mode!=="bottom"?this.renderThumbnails(n,o,a):Se}
        <div class="dock">
          <form @submit=${this.submitPage}>
            <button class="step" type="button" ?disabled=${a<=n}
              aria-label=${l} title=${l} @click=${()=>Eo(a-1)}>
              ${$1}
            </button>
            <label class="counter">
              <input
                id="PageNumber"
                type="text"
                inputmode="numeric"
                .value=${Uw(this.pageInputValue??String(a))}
                aria-label=${h}
                title=${f?`${h} (${f})`:h}
                @focus=${m=>m.currentTarget.select()}
                @input=${this.handlePageInput}
                @blur=${this.resetPageInput}
                @keydown=${this.handlePageKeydown}
              />
              <span>/ ${o}</span>
            </label>
            ${this.showSlider?Q`
              <input
                class="page-slider"
                type="range"
                min=${n}
                max=${o}
                .value=${String(a)}
                ?disabled=${n===o}
                aria-label=${W("PAGE_SLIDER")}
                @change=${this.changePageFromSlider}
              />
            `:Se}
            <button class="step" type="button" ?disabled=${a>=o}
              aria-label=${u} title=${u} @click=${()=>Eo(a+1)}>
              ${D1}
            </button>
            ${s?Q`
              <button
                class="thumbnails-toggle"
                type="button"
                aria-label=${p}
                title=${p}
                aria-expanded=${c}
                aria-controls=${c?"Thumbnails":Se}
                @click=${()=>{this.thumbnailsOpen=!this.thumbnailsOpen}}
              >${s7}<span>${p}</span></button>
            `:Se}
          </form>
          ${c&&this.mode==="bottom"?this.renderThumbnails(n,o,a):Se}
        </div>
        <div
          class="reading-progress"
          role="progressbar"
          aria-label="Reading progress"
          aria-valuemin=${n}
          aria-valuemax=${o}
          aria-valuenow=${a}
        >
          <div
            class="reading-progress-fill"
            style="transform: scaleX(${_/100})"
          ></div>
        </div>
      </nav>
    `}};D([K({type:String})],nn.prototype,"mode",void 0),D([K({type:Boolean})],nn.prototype,"showSlider",void 0),D([K({type:Boolean})],nn.prototype,"showEdgeArrows",void 0),D([K({type:Boolean})],nn.prototype,"thumbnailsOpen",void 0),D([K({type:Boolean,reflect:!0})],nn.prototype,"zenMode",void 0),D([Ct()],nn.prototype,"pageInputValue",void 0),D([Yr("#PageNumber")],nn.prototype,"pageInput",void 0),D([Yr("#Thumbnails")],nn.prototype,"thumbnailStrip",void 0),nn=D([dt("navbar-thumbnails"),(0,oi.useStores)(Tt,po,Li)],nn);function Zw(){const e=fo()?"true":"false";return Q` <div class="ControlLabel">
    ${W("SCOPE")}
    <segmented-control
      .value=${e}
      @change=${cw}
    >
      <segmented-control-option
        value="false"
        label=${W("GLOBAL")}
        icon="IconWorldCog"
      ></segmented-control-option>
      <segmented-control-option
        value="true"
        label=${window.location.hostname}
        icon="IconLocationCog"
      ></segmented-control-option>
    </segmented-control>
  </div>`}function qw(){return Oa.map(e=>Q`
      <option
        value="${e.ID}"
        ?selected=${te("locale")===e.ID}
      >
        ${e.NAME}
      </option>
    `)}function jw(){return Q` <div class="ControlLabel locale">
    ${W("LANGUAGE")}
    <select
      id="locale"
      @change="${dw}"
    >
      ${qw()}
    </select>
  </div>`}function Kw(){const e=te("deviceMode");return Q` <div class="ControlLabel">
    ${W("DEVICE_MODE")}
    <segmented-control
      .value=${e}
      @change=${Ew}
      labelPosition="bottom"
      size="small"
      .columns=${4}
    >
      <segmented-control-option
        value="auto"
        label=${W("DEVICE_MODE_AUTO")}
        icon="IconAdjustmentsHorizontal"
      ></segmented-control-option>
      <segmented-control-option
        value="desktop"
        label=${W("DEVICE_MODE_DESKTOP")}
        icon="IconDeviceDesktop"
      ></segmented-control-option>
      <segmented-control-option
        value="tablet"
        label=${W("DEVICE_MODE_TABLET")}
        icon="IconDeviceTablet"
      ></segmented-control-option>
      <segmented-control-option
        value="mobile"
        label=${W("DEVICE_MODE_MOBILE")}
        icon="IconDeviceMobile"
      ></segmented-control-option>
    </segmented-control>
  </div>`}var Yw=()=>Q`${Zw()} ${Kw()} ${jw()}`;function Xw(){return Q`
    <div class="ControlLabel loadMode">
      ${W("DEFAULT_LOAD_MODE")}
      <select
        id="loadMode"
        @change="${uw}"
      >
        <option
          value="wait"
          ?selected=${te("loadMode")==="wait"}
        >
          ${W("LOAD_MODE_NORMAL")}
        </option>
        <option
          value="always"
          ?selected=${te("loadMode")==="always"}
        >
          ${W("LOAD_MODE_ALWAYS")}
        </option>
        <option
          value="never"
          ?selected=${te("loadMode")==="never"}
        >
          ${W("LOAD_MODE_NEVER")}
        </option>
      </select>
    </div>
  `}function Jw(){return Q`
    <div class="ControlLabel PagesPerSecond">
      ${W("LOAD_SPEED")}
      <select
        id="PagesPerSecond"
        @change="${vw}"
      >
        <option
          value="Safe"
          ?selected=${te("loadSpeed")==="Safe"}
        >
          ${W("SLOWLY")} (Safe)
        </option>
        <option
          value="Standard"
          ?selected=${te("loadSpeed")==="Standard"}
        >
          ${W("NORMAL")} (Standard)
        </option>
        <option
          value="Faster"
          ?selected=${te("loadSpeed")==="Faster"}
        >
          ${W("FAST")} (Faster)
        </option>
        <option
          value="Extreme"
          ?selected=${te("loadSpeed")==="Extreme"}
        >
          ${W("EXTREME")} (Extreme)
        </option>
        <option
          value="All"
          ?selected=${te("loadSpeed")==="All"}
        >
          ${W("ALL_PAGES")} (All)
        </option>
      </select>
    </div>
  `}var Qw=()=>Q`${Xw()} ${Jw()}`;function e8(){const{pageSlider:e,screenEdgeArrows:t}=Ba();return Q`
    <div class="ControlLabel">
      ${W("THUMBNAILS")}
      <segmented-control
        .value=${te("navbar")}
        @change=${fw}
        labelPosition="bottom"
      >
        <segmented-control-option
          value="bottom"
          label=${W("NAVBAR_BOTTOM")}
          icon="layout-bottombar"
        ></segmented-control-option>
        <segmented-control-option
          value="left"
          label=${W("NAVBAR_LEFT")}
          icon="layout-sidebar"
        ></segmented-control-option>
        <segmented-control-option
          value="right"
          label=${W("NAVBAR_RIGHT")}
          icon="layout-sidebar-right"
        ></segmented-control-option>
        <segmented-control-option
          value="disabled"
          label=${W("THUMBNAILS_OFF")}
          icon="x"
        ></segmented-control-option>
      </segmented-control>
    </div>
    <div class="ControlLabel">
      ${W("PAGE_SLIDER")}
      <mov-switch
        name="pageSlider"
        ?checked=${e}
        @change=${n=>x0(n.detail.checked,Ba().screenEdgeArrows)}
      ></mov-switch>
    </div>
    <div class="ControlLabel">
      ${W("SCREEN_EDGE_ARROWS")}
      <mov-switch
        name="screenEdgeArrows"
        ?checked=${t}
        @change=${n=>x0(Ba().pageSlider,n.detail.checked)}
      ></mov-switch>
    </div>
  `}function t8(){return Q`
    <div class="ControlLabel fitIfOversize">
      ${W("FIT_WIDTH_OVERSIZED")}
      <mov-switch
        name="fitIfOversize"
        ?checked=${te("fitWidthIfOversize")}
        @change=${hw}
      ></mov-switch>
    </div>
    <div class="ControlLabel downloadZip">
      ${W("DOWNLOAD_IMAGES")}
      <mov-switch
        name="downloadZip"
        ?checked=${te("downloadZip")}
        @change=${pw}
      ></mov-switch>
    </div>
    <div class="ControlLabel hidePageControls">
      ${W("HIDE_CONTROLS")}
      <mov-switch
        name="hidePageControls"
        ?checked=${te("hidePageControls")}
        @change=${_w}
      ></mov-switch>
    </div>
    <div class="ControlLabel lazyLoadImages">
      ${W("LAZY_LOAD_IMAGES_ENABLE")}
      <mov-switch
        name="lazyLoadImages"
        ?checked=${te("lazyLoadImages")}
        @change=${gw}
      ></mov-switch>
    </div>
  `}function r8(){return Q`
    <div
      class="${Et({ControlLabel:!0,lazyStart:!0,ControlLabelItem:!0,show:te("lazyLoadImages")})}"
    >
      <span>
        ${W("LAZY_LOAD_IMAGES")}
        <output
          id="lazyStartVal"
          class="RangeValue"
          for="lazyStart"
        >
          ${te("lazyStart")}
        </output>
      </span>
      <mov-slider
        name="lazyStart"
        id="lazyStart"
        .value="${te("lazyStart")}"
        min="5"
        max="100"
        step="5"
        show-tooltip
        show-ticks
        tick-count="3"
        @input="${mw}"
      ></mov-slider>
    </div>
  `}function n8(){return Q`
    <div class="ControlLabel headerType">
      ${W("HEADER_TYPE")}
      <segmented-control
        .value=${te("header")}
        @change=${yw}
        labelPosition="bottom"
      >
        <segmented-control-option
          value="hover"
          label=${W("HEADER_HOVER")}
          icon="arrows-move"
        ></segmented-control-option>
        <segmented-control-option
          value="scroll"
          label=${W("HEADER_SCROLL")}
          icon="arrows-vertical"
        ></segmented-control-option>
        <segmented-control-option
          value="click"
          label=${W("HEADER_CLICK")}
          icon="hand-click"
        ></segmented-control-option>
        <segmented-control-option
          value="fixed"
          label=${W("HEADER_FIXED")}
          icon="pin"
        ></segmented-control-option>
        <segmented-control-option
          value="simple"
          label=${W("HEADER_SIMPLE")}
          icon="box-align-top"
        ></segmented-control-option>
      </segmented-control>
    </div>
  `}function o8(){return Q`
    <div class="ControlLabel autoScroll">
      <span>
        ${W("AUTO_SCROLL_HEIGHT")}
        <output
          id="scrollHeightVal"
          class="RangeValue"
          for="scrollHeight"
        >
          ${te("scrollHeight")}px
        </output>
      </span>
      <mov-slider
        name="scrollHeight"
        id="scrollHeight"
        .value="${te("scrollHeight")}"
        min="1"
        max="${Math.ceil(window.innerHeight/200)*100}"
        step="1"
        show-tooltip
        show-ticks
        tick-count="5"
        @input="${kw}"
      ></mov-slider>
    </div>
  `}var i8=()=>Q`${t8()} ${r8()} ${n8()} ${o8()}`;function a8(){const e=te("colorScheme")==="dark";xt("colorScheme",e?"light":"dark"),document.documentElement.classList.remove(e?"dark":"light"),document.documentElement.classList.add(te("colorScheme"))}function ws(e){const t=e instanceof CustomEvent?e.detail.value:e.currentTarget.value;xt("theme",t)}function s8(){return Q`
    <div class="ControlLabel ColorSchemeSelector">
      <label>${W("COLOR_SCHEME")}</label>
      <toggle-button
        id="ColorScheme"
        mode="theme"
        @click=${a8}
        ?active=${te("colorScheme")==="dark"}
      >
      </toggle-button>
    </div>
    <div class="ControlLabel ThemeSelector">
      <label>${W("THEME_COLOR")}</label>
      <mov-color-picker
        id="ThemeHex"
        .value="${te("theme")}"
        title="${te("theme")}"
        @input=${ws}
        .swatches=${Te.default.values(Nc)}
      ></mov-color-picker>
    </div>
    <color-palette
      .baseColor="${te("theme")}"
      mode="steps"
      .selected=${te("theme")}
      @change="${ws}"
    ></color-palette>
    <span id="ColorRecommendations">
      ${Te.default.values(Nc).map(e=>Q`<color-swatch
            .color="${e}"
            .selected=${te("theme")}
            @change=${ws}
          ></color-swatch>`)}
    </span>
    <details class="ControlLabel">
      <summary>${W("THEME_HUE")} & ${W("THEME_SHADE")}</summary>
      <color-panel
        .selected=${te("theme")}
        @change=${ws}
      ></color-panel>
    </details>
  `}function l8(){return Q` <div class="ControlLabel DefaultZoomMode">
    ${W("DEFAULT_ZOOM_MODE")}
    <segmented-control
      .value=${te("zoomMode")}
      @change=${Sw}
      labelPosition="bottom"
      size="small"
      .columns=${3}
    >
      <segmented-control-option
        value="percent"
        label=${W("PERCENT")}
        icon="file-percent"
      ></segmented-control-option>
      <segmented-control-option
        value="width"
        label=${W("FIT_WIDTH")}
        icon="arrow-autofit-width"
      ></segmented-control-option>
      <segmented-control-option
        value="height"
        label=${W("FIT_HEIGHT")}
        icon="arrow-autofit-height"
      ></segmented-control-option>
    </segmented-control>
  </div>`}function c8(){return Q`
    <div
      class="${Et({ControlLabel:!0,zoomValue:!0,ControlLabelItem:!0,show:te("zoomMode")==="percent"})}"
    >
      <span>
        ${W("DEFAULT_ZOOM")}
        <output
          id="zoomValueVal"
          class="RangeValue"
          for="zoomValue"
        >
          ${te("zoomValue")}%
        </output>
      </span>
      <mov-slider
        name="zoomValue"
        id="zoomValue"
        .value="${te("zoomValue")}"
        min="5"
        max="200"
        step="5"
        show-tooltip
        show-ticks
        tick-count="5"
        @input="${Mw}"
      ></mov-slider>
    </div>
  `}function d8(){return Q`
    <div class="ControlLabel minZoom">
      <span>
        ${W("MINIMUM_ZOOM")}
        <output
          id="minZoomVal"
          class="RangeValue"
          for="minZoom"
        >
          ${te("minZoom")}%
        </output>
      </span>
      <mov-slider
        name="minZoom"
        id="minZoom"
        .value="${te("minZoom")}"
        min="25"
        max="100"
        step="5"
        show-tooltip
        show-ticks
        tick-count="4"
        @input="${ww}"
      ></mov-slider>
    </div>
  `}function u8(){return Q`
    <div class="ControlLabel zoomStep">
      <span>
        ${W("ZOOM_STEP")}
        <output
          id="zoomStepVal"
          class="RangeValue"
          for="zoomStep"
        >
          ${te("zoomStep")}%
        </output>
      </span>
      <mov-slider
        name="zoomStep"
        id="zoomStep"
        .value="${te("zoomStep")}"
        min="10"
        max="50"
        step="5"
        show-tooltip
        show-ticks
        tick-count="5"
        @input="${bw}"
      ></mov-slider>
    </div>
  `}function h8(){return Q`
    <div class="ControlLabel viewMode">
      ${W("DEFAULT_VIEW_MODE")}
      <segmented-control
        .value=${te("viewMode")}
        @change=${Iw}
        labelPosition="side"
        size="small"
        .columns=${2}
      >
        <segmented-control-option
          value="Vertical"
          label=${W("VIEW_MODE_VERTICAL")}
          icon="arrow-autofit-down"
        ></segmented-control-option>
        <segmented-control-option
          value="WebComic"
          label=${W("VIEW_MODE_WEBCOMIC")}
          icon="spacing-vertical"
        ></segmented-control-option>
        <segmented-control-option
          value="FluidLTR"
          label=${W("VIEW_MODE_LEFT")}
          icon="arrow-autofit-right"
        ></segmented-control-option>
        <segmented-control-option
          value="FluidRTL"
          label=${W("VIEW_MODE_RIGHT")}
          icon="arrow-autofit-left"
        ></segmented-control-option>
        <segmented-control-option
            value="Book"
            label=${W("VIEW_MODE_BOOK")}
            icon="IconBookArrowRight"
        ></segmented-control-option>
        <segmented-control-option
            value="Manga"
            label=${W("VIEW_MODE_MANGA")}
            icon="IconBookArrowLeft"
        ></segmented-control-option>
        <segmented-control-option
            value="Gallery"
            label=${W("VIEW_MODE_GALLERY")}
            icon="IconLayoutDashboard"
        ></segmented-control-option>
      </segmented-control>
    </div>
  `}var f8=()=>Q`${l8()} ${c8()} ${d8()} ${u8()} ${h8()}`,p8="#SettingsPanel{color:var(--theme-text-color)}#SettingsPanel .settings-tabs{z-index:5;border:1px solid var(--theme-border-color);background:var(--theme-background-color);border-radius:10px;align-items:center;gap:4px;margin:-4px 0 8px;padding:5px;display:flex;position:sticky;top:-1rem}#SettingsPanel .settings-tab{appearance:none;color:var(--theme-muted-text-color,var(--theme-text-color));font:inherit;cursor:pointer;white-space:nowrap;background:0 0;border:none;border-radius:7px;flex:auto;padding:7px 6px;font-size:12px;font-weight:600;transition:background-color .14s,color .14s}#SettingsPanel .settings-tab:hover{color:var(--theme-text-color);background:var(--theme-hightlight-color)}#SettingsPanel .settings-tab.active{background:var(--mov-color-fill-loud);color:var(--mov-color-on-loud)}#SettingsPanel .settings-tab:focus-visible{outline:2px solid var(--mov-color-fill-loud);outline-offset:1px}#SettingsPanel .content{flex-direction:column;gap:12px;margin-top:8px;display:flex}#SettingsPanel fieldset{border:1px solid var(--theme-border-color);background:var(--theme-hightlight-color);border-radius:12px;flex-direction:column;gap:10px;margin:0;padding:12px 14px;display:flex}#SettingsPanel legend{letter-spacing:.08em;text-transform:uppercase;color:var(--theme-muted-text-color,var(--theme-text-color));padding:0 6px;font-size:11px;font-weight:700}#SettingsPanel .ControlLabel{flex-flow:wrap;justify-content:space-between;align-items:center;gap:8px;padding:4px 0;font-size:14px;display:flex}#SettingsPanel .ControlLabelItem{justify-content:space-between;align-items:center;display:flex}#SettingsPanel .ControlLabelItem:not(.show){display:none}#SettingsPanel input[type=range]{width:100%}#SettingsPanel .RangeValue{color:var(--mov-color-on-loud);font-variant-numeric:tabular-nums;text-align:center;background:var(--mov-color-fill-loud);border-radius:999px;margin-left:8px;padding:2px 8px;font-size:12px;font-weight:600;line-height:18px;display:inline-block}#SettingsPanel select{border:1px solid var(--theme-border-color);background:var(--theme-body-background);height:34px;color:var(--theme-text-color);border-radius:8px;padding:4px 10px;font-size:13px}#SettingsPanel datalist{flex-direction:row;justify-content:space-between;width:100%;display:flex}#SettingsPanel datalist option{writing-mode:vertical-lr;padding:0}#ThemeSelector{width:110px}#ColorRecommendations{flex-flow:wrap;gap:6px;display:flex}#Chapter:not(.Vertical)~#SettingsPanel .verticalSeparator{display:none}#ColorScheme{min-width:28px;min-height:28px;padding:4px}#ResetSettings,#ResetSettings::part(base){width:100%}",Qc=class extends nt{constructor(...t){super(...t),this.activeTab="general"}static{this.styles=[Ot`
      #SettingsPanel.mobile #SettingsPanelZoom,
      #SettingsPanel.mobile .fitIfOversize,
      #SettingsPanel.mobile .showThumbnails,
      #SettingsPanel.mobile .lazyLoadImages,
      #SettingsPanel.mobile .downloadZip,
      #SettingsPanel.mobile .minZoom,
      #SettingsPanel.mobile .zoomStep,
      #SettingsPanel.mobile .headerType,
      #SettingsPanel.mobile .autoScroll {
        display: none;
      }
    `,Pe(p8)]}render(){const t=ye("panel")==="settings",n=a=>this.activeTab==="all"||this.activeTab===a,o=[{id:"general",label:W("GENERAL")},{id:"reader",label:W("ZOOM")},{id:"navigation",label:W("READER_NAVIGATION")},{id:"all",label:"All"}];return Q`
      <mov-drawer
        id="SettingsPanel"
        ?open=${t}
        @close=${Jc}
        placement="start"
        class="${ye("device")}"
      >
        <h2 slot="label">${W("SETTINGS")}</h2>
        ${t?Q`
              <div
                class="settings-tabs"
                role="tablist"
                aria-label="${W("SETTINGS")}"
              >
                ${o.map(a=>Q`
                    <button
                      type="button"
                      role="tab"
                      class="settings-tab ${this.activeTab===a.id?"active":""}"
                      aria-selected="${this.activeTab===a.id}"
                      @click=${()=>{this.activeTab=a.id}}
                    >
                      ${a.label}
                    </button>
                  `)}
              </div>
              <div class="content">
                ${n("general")?Q`
                      <fieldset id="SettingsPanelGeneral">
                        <legend>${W("GENERAL")}</legend>
                        ${Yw()}
                      </fieldset>
                      <fieldset id="SettingsPanelTheme">
                        <legend>${W("THEME")}</legend>
                        ${s8()}
                      </fieldset>
                    `:Se}
                ${n("reader")?Q`
                      <fieldset id="SettingsPanelLoading">
                        <legend>${W("LOADING")}</legend>
                        ${Qw()}
                      </fieldset>
                      <fieldset id="SettingsPanelZoom">
                        <legend>${W("ZOOM")}</legend>
                        ${f8()}
                      </fieldset>
                    `:Se}
                ${n("navigation")?Q`
                      <fieldset id="SettingsPanelNavigation">
                        <legend>${W("READER_NAVIGATION")}</legend>
                        ${e8()}
                      </fieldset>
                      <fieldset id="SettingsPanelOthers">
                        <legend>${W("OTHERS")}</legend>
                        ${i8()}
                      </fieldset>
                    `:Se}
                <mov-button
                  id="ResetSettings"
                  appearance="outlined"
                  @click="${eb}"
                  title="${W("BUTTON_RESET_SETTINGS")}"
                >
                  <mov-icon
                    name="IconSettingsOff"
                    size="18px"
                    slot="start"
                  ></mov-icon>
                  ${W("BUTTON_RESET_SETTINGS")}
                </mov-button>
              </div>
            `:Se}
      </mov-drawer>
    `}};D([Ct()],Qc.prototype,"activeTab",void 0),Qc=D([dt("settings-panel"),(0,oi.useStores)(Tt,po,mo)],Qc);async function g8(e,t){xe("Fetching page: ",e);try{const n=await(await fetch(e)).text();return new DOMParser().parseFromString(n,t)}catch(n){throw xe("Failed to fetch page: ",n),n}}async function m8(e){return g8(e,"text/html")}async function v8(e,t,n){try{return(await m8(e)).querySelector(t)?.getAttribute(n)}catch(o){return xe("Failed to get element attribute: ",o),null}}var b8=class{constructor(e,t){this.queue=[],this.head=0,this.activeCount=0,this.lastRunTime=0;const n={Safe:{concurrency:5,delay:1e3},Standard:{concurrency:5,delay:500},Faster:{concurrency:10,delay:500},Extreme:{concurrency:10,delay:250},All:{concurrency:20,delay:50}}[e];this.maxConcurrency=n.concurrency,this.minDelay=t??n.delay}add(e){this.queue.push(e),this.pump()}dequeue(){if(this.head>=this.queue.length)return;const e=this.queue[this.head];return this.head+=1,this.head>64&&this.head*2>=this.queue.length&&(this.queue=this.queue.slice(this.head),this.head=0),e}pump(){for(;this.activeCount<this.maxConcurrency&&this.head<this.queue.length;){const e=Date.now(),t=e-this.lastRunTime;if(this.minDelay>0&&t<this.minDelay){this.timer===void 0&&(this.timer=setTimeout(()=>{this.timer=void 0,this.pump()},this.minDelay-t));return}const n=this.dequeue();if(!n)return;this.activeCount+=1,this.lastRunTime=e,this.runTask(n)}}async runTask(e){try{await e()}finally{this.activeCount-=1,this.pump()}}},ed,_n=new Set,td=new Set;typeof window<"u"&&window.addEventListener("pagehide",()=>{for(const e of td)URL.revokeObjectURL(e);td.clear()},{once:!0});function w8(e){if(e){let t=e.trim();return t.startsWith("//")&&(t=`https:${t}`),t}return""}async function _s(e,t,n){const o=ye("images")?.[t];if(o?.status&&o.status!=="pending"||_n.has(t))return;_n.add(t);const a=w8(n);if(yu(a)||_u(a)){Pn(t,()=>({src:a,status:"loaded"})),e.pages===t&&Wc();return}Pn(t,()=>({status:"loading"})),ed.add(async()=>{let s=a,c;try{const l=await fetch(s,e.fetchOptions);if(l.ok){const u=l.headers.get("content-type");u?.startsWith("image/")?(c=await l.blob(),s=URL.createObjectURL(c),td.add(s)):xe("Fetched content is not an image",u)}else xe("Fetch failed with status",l.status)}catch(l){xe("Failed to fetch image",l)}Pn(t,()=>({src:s,blob:c,status:"loaded"})),Yt("Loaded Image:",t,"Source:",s)}),e.pages===t&&Wc()}async function gf(e,t,n){const o=ye("images")?.[t];o?.status&&o.status!=="pending"||_n.has(t)||(_n.add(t),Pn(t,()=>({status:"loading"})),ed.add(async()=>{try{const a=await v8(n,e.img,e.lazyAttr??"src");a?(_n.delete(t),Pn(t,()=>({status:"pending"})),await _s(e,t,a)):(_n.delete(t),Pn(t,()=>({status:"error"})))}catch(a){xe("Failed to get page attribute",a),_n.delete(t),Pn(t,()=>({status:"error"}))}}))}function mf(e,t){const n=t.lazy??te("lazyLoadImages"),o=te("lazyStart"),a=bs(t.pages,e),s=n?Math.min(a.length,o+1):a.length;for(let c=0;c<s;c++){const l=a[c];gf(t,l,t.listPages[l-1])}}function vf(e,t){const n=t.lazy??te("lazyLoadImages"),o=te("lazyStart"),a=bs(t.pages,e),s=n?Math.min(a.length,o+1):a.length;for(let c=0;c<s;c++){const l=a[c];_s(t,l,t.listImages[l-1])}}async function _8(){const e=await v0();_n.clear();const t=e.begin??1,n=Math.max(t,Math.min(e.pages,e.startPage??t));ed=new b8(te("loadSpeed"),e.timer),Yt("Loading Images"),Yt(`Speed: ${te("loadSpeed")}`),Yt(`Lazy: ${e.lazy??te("lazyLoadImages")}, Starting from: ${te("lazyStart")}, Start Page: ${n}`),Wn(),bu(e)?(Yt("Method: Images:",e.listImages),vf(n,e)):wu(e)?(Yt("Method: Pages:",e.listPages),mf(n,e)):hg(e)?(Yt("Method: Brute Force"),e.bruteForce({begin:n,addImg:_s,loadImages(o){vf(n,{...e,listImages:o})},loadPages(o,a,s){mf(n,{...e,listPages:o,img:a,lazyAttr:s})},wait:0})):xe("No Loading Method Found"),Vt.listen((o,a,s)=>{if(s==="currentPage"&&o.currentPage>=t){const c=o.currentPage<(a?.currentPage??0)?Math.max(t,o.currentPage-2):o.currentPage,l=Math.min(o.currentPage+5,e.pages+1);for(let u=c;u<l;u++)_n.has(u)||o.images?.[u]?.src!==void 0||o.images?.[u]?.status==="loading"||(bu(e)?_s(e,u,e.listImages[u-1]):wu(e)&&gf(e,u,e.listPages[u-1]))}})}var ys=null;function y8(){return ys?.host.isConnected||(ys=document.querySelector("manga-online-viewer")?.shadowRoot??null),ys}function ks(e,t){const n=t?.[e]?.ref?.value??zo(e).value;if(n?.isConnected)return n;const o=y8()?.querySelector(`#PageImg${e}`)??null;return o?.isConnected?o:null}function Es(e,t,n){const o=e.getBoundingClientRect();return t?n?o.right:o.left:o.top}function k8(){const e=ye("manga"),t=ye("images");if(!e&&!t)return null;const n=e?.begin??1,o=e?.pages??0;if(o<n)return null;const a=te("viewMode"),s=a==="FluidLTR"||a==="FluidRTL",c=a==="FluidRTL",l=s?window.innerWidth/2:window.innerHeight/2;if(a!=="Gallery"){if(c){let m=n,w=o,b=-1;for(;m<=w;){const v=m+w>>1,k=ks(v,t);if(!k){m=v+1;continue}Es(k,!0,!0)<=l?(b=v,w=v-1):m=v+1}return b===-1?n:b}let h=n,f=o,p=-1,_=-1/0;for(;h<=f;){const m=h+f>>1,w=ks(m,t);if(!w){f=m-1;continue}const b=Es(w,s,!1);b<=l?(p=m,_=b,h=m+1):f=m-1}if(p===-1)return n;if(a==="Book"||a==="Manga")for(;p>n;){const m=ks(p-1,t);if(!m)break;if(Math.abs(Es(m,!1,!1)-_)<=.5)p-=1;else break}return p}let u=null;for(let h=n;h<=o;h++){const f=ks(h,t);if(!f)continue;const p=Es(f,!1,!1);p<=l&&(!u||p>u.edge)&&(u={index:h,edge:p})}return u?u.index:n}function E8(e){const t=ye("manga");if(!t?.getPageUrl||e<(t.begin??1)||e>t.pages)return;const n=t.getPageUrl(e);if(n)try{const o=new URL(n,window.location.href);if(o.origin!==window.location.origin)return;const a=`${window.location.pathname}${window.location.search}${window.location.hash}`,s=`${o.pathname}${o.search}${o.hash}`;a!==s&&window.history.replaceState(window.history.state,"",s)}catch{}}var x8=Te.default.debounce(E8,150);Vt.listen((e,t,n)=>{n==="currentPage"&&e.currentPage>0&&x8(e.currentPage)});var rd=!1;function bf(){if(rd=!1,ye("scrollToPage")!==void 0)return;const e=k8();e!=null&&ye("currentPage")!==e&&Fe("currentPage",e)}function S8(){const e=Te.default.throttle(()=>{rd||(rd=!0,requestAnimationFrame(bf))},100);window.addEventListener("scroll",e,{passive:!0}),window.addEventListener("resize",e,{passive:!0}),ye("chapter").value?.addEventListener("scroll",e,{passive:!0}),requestAnimationFrame(bf)}function wf(){if(!ye("chapter").value){requestAnimationFrame(wf);return}S8()}var _f=Te.default.debounce(()=>{Fe("device",zl()),Wn()},200);async function M8(){await v0(),sf(),window.addEventListener("resize",_f,{passive:!0}),window.addEventListener("orientationchange",_f,{passive:!0}),R7(),wf()}var A8=Mr(((e,t,n)=>{(function(o,a){typeof define=="function"&&define.amd?define(a):typeof e=="object"?t.exports=a():o.NProgress=a()})(n,function(){var o={};o.version="0.2.0";var a=o.settings={minimum:.08,easing:"ease",positionUsing:"",speed:200,trickle:!0,trickleRate:.02,trickleSpeed:800,showSpinner:!0,barSelector:'[role="bar"]',spinnerSelector:'[role="spinner"]',parent:"body",template:'<div class="bar" role="bar"><div class="peg"></div></div><div class="spinner" role="spinner"><div class="spinner-icon"></div></div>'};o.configure=function(b){var v,k;for(v in b)k=b[v],k!==void 0&&b.hasOwnProperty(v)&&(a[v]=k);return this},o.status=null,o.set=function(b){var v=o.isStarted();b=s(b,a.minimum,1),o.status=b===1?null:b;var k=o.render(!v),S=k.querySelector(a.barSelector),I=a.speed,C=a.easing;return k.offsetWidth,u(function(R){a.positionUsing===""&&(a.positionUsing=o.getPositioningCSS()),h(S,l(b,I,C)),b===1?(h(k,{transition:"none",opacity:1}),k.offsetWidth,setTimeout(function(){h(k,{transition:"all "+I+"ms linear",opacity:0}),setTimeout(function(){o.remove(),R()},I)},I)):setTimeout(R,I)}),this},o.isStarted=function(){return typeof o.status=="number"},o.start=function(){o.status||o.set(0);var b=function(){setTimeout(function(){o.status&&(o.trickle(),b())},a.trickleSpeed)};return a.trickle&&b(),this},o.done=function(b){return!b&&!o.status?this:o.inc(.3+.5*Math.random()).set(1)},o.inc=function(b){var v=o.status;return v?(typeof b!="number"&&(b=(1-v)*s(Math.random()*v,.1,.95)),v=s(v+b,0,.994),o.set(v)):o.start()},o.trickle=function(){return o.inc(Math.random()*a.trickleRate)},(function(){var b=0,v=0;o.promise=function(k){return!k||k.state()==="resolved"?this:(v===0&&o.start(),b++,v++,k.always(function(){v--,v===0?(b=0,o.done()):o.set((b-v)/b)}),this)}})(),o.render=function(b){if(o.isRendered())return document.getElementById("nprogress");p(document.documentElement,"nprogress-busy");var v=document.createElement("div");v.id="nprogress",v.innerHTML=a.template;var k=v.querySelector(a.barSelector),S=b?"-100":c(o.status||0),I=document.querySelector(a.parent),C;return h(k,{transition:"all 0 linear",transform:"translate3d("+S+"%,0,0)"}),a.showSpinner||(C=v.querySelector(a.spinnerSelector),C&&w(C)),I!=document.body&&p(I,"nprogress-custom-parent"),I.appendChild(v),v},o.remove=function(){_(document.documentElement,"nprogress-busy"),_(document.querySelector(a.parent),"nprogress-custom-parent");var b=document.getElementById("nprogress");b&&w(b)},o.isRendered=function(){return!!document.getElementById("nprogress")},o.getPositioningCSS=function(){var b=document.body.style,v="WebkitTransform"in b?"Webkit":"MozTransform"in b?"Moz":"msTransform"in b?"ms":"OTransform"in b?"O":"";return v+"Perspective"in b?"translate3d":v+"Transform"in b?"translate":"margin"};function s(b,v,k){return b<v?v:b>k?k:b}function c(b){return(-1+b)*100}function l(b,v,k){var S;return a.positionUsing==="translate3d"?S={transform:"translate3d("+c(b)+"%,0,0)"}:a.positionUsing==="translate"?S={transform:"translate("+c(b)+"%,0)"}:S={"margin-left":c(b)+"%"},S.transition="all "+v+"ms "+k,S}var u=(function(){var b=[];function v(){var k=b.shift();k&&k(v)}return function(k){b.push(k),b.length==1&&v()}})(),h=(function(){var b=["Webkit","O","Moz","ms"],v={};function k(R){return R.replace(/^-ms-/,"ms-").replace(/-([\da-z])/gi,function(V,G){return G.toUpperCase()})}function S(R){var V=document.body.style;if(R in V)return R;for(var G=b.length,re=R.charAt(0).toUpperCase()+R.slice(1),N;G--;)if(N=b[G]+re,N in V)return N;return R}function I(R){return R=k(R),v[R]||(v[R]=S(R))}function C(R,V,G){V=I(V),R.style[V]=G}return function(R,V){var G=arguments,re,N;if(G.length==2)for(re in V)N=V[re],N!==void 0&&V.hasOwnProperty(re)&&C(R,re,N);else C(R,G[1],G[2])}})();function f(b,v){return(typeof b=="string"?b:m(b)).indexOf(" "+v+" ")>=0}function p(b,v){var k=m(b),S=k+v;f(k,v)||(b.className=S.substring(1))}function _(b,v){var k=m(b),S;f(b,v)&&(S=k.replace(" "+v+" "," "),b.className=S.substring(1,S.length-1))}function m(b){return(" "+(b.className||"")+" ").replace(/\s+/gi," ")}function w(b){b&&b.parentNode&&b.parentNode.removeChild(b)}return o})})),yf=_a(A8(),1);yf.default.configure({showSpinner:!1});var kf=new WeakMap;function I8(e){let t=kf.get(e);return t||(t=new Set,kf.set(e,t)),t}function O8(e,t){const n=e.replace(/[?&]forceReload=\d+$/,"");return`${n+(n.includes("?")?"&":"?")}forceReload=${t}`}function Ef(e,t){const n=ye("images")?.[e];if(!n?.src)return;const o=(n.reload??0)+1;if(o>te("maxReload")){xe(`Stopped reloading Page ${e} after ${o} attempts`);return}if(xe(`Reloading Page ${e} (Attempt ${o})`,t),t?.removeAttribute("src"),_u(n.src)||yu(n.src))Jr(e,()=>({reload:o})),t?.setAttribute("src",n.src);else{const a=O8(n.src,o);Jr(e,()=>({reload:o,src:a})),t?.setAttribute("src",a)}}function C8(e){const t=e.currentTarget,n=parseInt(t.value,10),o=ye("images")?.[n]?.ref?.value??zo(n).value;o&&Ef(n,o)}function T8(e){const t=e.currentTarget,n=parseInt(t.value,10);Jr(n,o=>({hide:!o.hide}))}function L8(e){const t=e.currentTarget,n=parseInt(t.id.replace("PageImg",""),10),o=t.naturalWidth,a=t.naturalHeight,s=of({naturalWidth:o,naturalHeight:a});Pn(n,()=>({...s,status:"loaded",doublePage:o>a}));const c=ye("manga");if(!c)return;const l=c.startPage??c.begin??1,u=c.pages??1,h=I8(c);n>=l&&n<=u&&h.add(n);const f=h.size,p=Math.max(1,u-(l-1)),_=Math.floor(f/p*100);document.title=`(${_}%) ${c.title}`,yf.default.set(f/p),xe(`Progress: ${_}%`),f>=p&&(xe("Images Loading Complete"),Fe("download","available"),te("downloadZip")&&V1())}function P8(e){const t=e.currentTarget;if(fl(t.getAttribute("src")))return;const n=parseInt(t.id.replace("PageImg",""),10);Jr(n,()=>({status:"error"})),Ef(n,t)}function R8(e){const t=e.currentTarget,n=parseInt(t.value,10),o=1+te("zoomStep")/100;Jr(n,a=>a.naturalWidth?{width:(a.width||a.naturalWidth)*o,height:void 0}:{})}function $8(e){const t=e.currentTarget,n=parseInt(t.value,10),o=1-te("zoomStep")/100;Jr(n,a=>a.naturalWidth?{width:(a.width||a.naturalWidth)*o,height:void 0}:{})}function D8(e){const t=e.currentTarget,n=parseInt(t.value,10);Jr(n,()=>({width:void 0,height:void 0}))}function z8(e){const t=e.currentTarget,n=parseInt(t.value,10);Jr(n,()=>({width:window.innerWidth,height:void 0}))}function B8(e){const t=e.currentTarget,n=parseInt(t.value,10);Jr(n,()=>({width:void 0,height:window.innerHeight-52}))}function N8(e){const t=parseInt(e.currentTarget.value,10);Jr(t,n=>({doublePage:!n.doublePage}))}function H8(e,t,n,o,a,s){return{width:e?.width?`${e.width}px`:"auto",height:e?.height?`${e.height}px`:"auto","max-height":o?`${s}px`:void 0,"min-width":!t&&!n?`${a}vw`:void 0}}var F8=(e,t)=>{const n=ye("images"),o=ye("manga"),a=te("viewMode"),s=te("minZoom"),c=te("locale"),l=!!Ho(),u=a==="Book",h=u||a==="Manga",f=a==="Gallery",p=a.startsWith("Fluid"),_=p?window.innerHeight:0,m=Math.max(1,t),w=Math.max(m,Math.min(e,o?.startPage??m)),b={bookmark:W("BOOKMARK"),zoomIn:W("ZOOM_IN"),zoomReset:W("ZOOM_RESET"),zoomOut:W("ZOOM_OUT"),zoomHeight:W("ZOOM_HEIGHT"),zoomWidth:W("ZOOM_WIDTH"),doublePage:W("DOUBLE_PAGE"),hide:W("HIDE"),reload:W("RELOAD"),end:W("END")},v=bs(e,t);let k=0;const S=v.map(I=>{const C=n?.[I],R=C?.doublePage??!1;let V=!1,G=!1;return R?k=0:(V=u?k%2===0:k%2===1,G=u?k%2===1:k%2===0,k+=1),{index:I,page:C,isDblPage:R,isLeftPage:V,isRightPage:G}});return ff(S,I=>I.index,({index:I,page:C,isDblPage:R,isLeftPage:V,isRightPage:G})=>{const re=I>w+1,N=I===w;return uf([C,a,s,l,R,V,G,re,N,_,c,e],()=>Q`
          <div
            id="Page${I}"
            class="${Et({MangaPage:!0,deferred:re,hide:!!C?.hide,DoublePage:R,LeftPage:V&&!R,RightPage:G&&!R})}"
          >
            <div class="PageFunctions">
              <button
                class="Bookmark PageButton"
                title="${b.bookmark}"
                @click=${G1}
                value="${I}"
              >
                ${l?a7:i7}
              </button>
              <button
                class="ZoomIn PageButton"
                title="${b.zoomIn}"
                @click=${R8}
                value="${I}"
              >
                ${g7}
              </button>
              <button
                class="ZoomRestore PageButton"
                title="${b.zoomReset}"
                @click=${D8}
                value="${I}"
              >
                ${p7}
              </button>
              <button
                class="ZoomOut PageButton"
                title="${b.zoomOut}"
                @click=${$8}
                value="${I}"
              >
                ${m7}
              </button>
              <button
                class="ZoomHeight PageButton"
                title="${b.zoomHeight}"
                @click=${B8}
                value="${I}"
              >
                ${n7}
              </button>
              ${h?Q`
                <button
                  class="DoublePage PageButton"
                  title="${b.doublePage}"
                  @click=${N8}
                  value="${I}"
                >
                  ${f7}
                </button>`:Q`
                  <button
                    class="ZoomWidth PageButton"
                    title="${b.zoomWidth}"
                    @click=${z8}
                    value="${I}"
                  >
                    ${o7}
                  </button>`}
              <button
                class="Hide PageButton"
                title="${b.hide}"
                @click=${T8}
                value="${I}"
              >
                ${C?.hide?l7:c7}
              </button>
              <button
                class="Reload PageButton"
                title="${b.reload}"
                @click=${C8}
                value="${I}"
              >
                ${h7}
              </button>
              <span class="PageIndex">${I}</span>
            </div>
            <div class="PageContent">
              <img
                id="PageImg${I}"
                alt="Page ${I}"
                decoding="async"
                fetchpriority=${N?"high":Se}
                class="${Et({PageImg:!0,imgBroken:C?.status==="error"})}"
                src=${C?.src??Se}
                style="${Qr(H8(C,h,f,p,s,_))}"
                @load=${L8}
                @error=${P8}
                ${Il(C?.ref??zo(I))}
              />
            </div>
          </div>
          <div class="separator">
            [ ${I===e?b.end:`${I} / ${e}`} ]
          </div>
        `)})},G8=(e,t)=>Q`
  <main
    id="Chapter"
    ${Il(ye("chapter"))}
    class="${Et({fitWidthIfOversize:te("fitWidthIfOversize"),[te("viewMode")]:!0,separator:te("viewMode")==="Vertical"})}"
    @click=${n=>{if(!t)return;const o=n.target;o&&(o.closest("button, a, input, select, .PageFunctions")||window.getSelection()?.toString()||(o.classList.contains("PageImg")||o.id==="Chapter")&&t())}}
    @wheel=${n=>{te("viewMode")==="FluidLTR"?pf(n):te("viewMode")==="FluidRTL"&&Ww(n)}}
  >
    ${F8(e.pages,e.begin??0)}
  </main>
`;function xf(e){const t=e.replace(/[\t\n\r]/gim,"").replace(/\s\s+/g," ");return`data:image/svg+xml;charset=UTF-8,${encodeURIComponent(t).replace(/\(/g,"%28").replace(/\)/g,"%29")}`}var pO=Te.default.values(Nn).map(e=>e[900]),U8=":root:not(.light,.dark){--theme-body-background:#0f1115;--theme-body-text-color:#e6e8ee;--theme-text-color:#e6e8ee;--theme-muted-text-color:#9aa2b1;--theme-primary-color:#29487d;--theme-primary-text-color:#fff;--theme-background-color:#171a21;--theme-hightlight-color:#1f2430;--theme-surface-glass:#171a21d6;--theme-border-color:#ffffff1a;--theme-secondary-color:#1f2430;--theme-secondary-text-color:#e6e8ee}:host{all:initial;box-sizing:border-box;display:block}#MangaOnlineViewer{color:var(--theme-body-text-color);background-color:var(--theme-body-background);box-sizing:border-box;--mov-font-size-m:15px;scrollbar-width:thin;scrollbar-color:var(--theme-border-color) transparent;min-height:100vh;text-decoration:none}#Chapter{box-sizing:border-box;overflow-anchor:auto;grid-template-columns:minmax(0,1fr);min-width:0;display:grid}#Chapter.Vertical .PageContent{margin-top:12px;margin-bottom:12px}.closeButton{width:fit-content;height:fit-content;position:absolute;top:12px;right:12px}.overlay{backdrop-filter:blur(4px);z-index:950;cursor:pointer;background-color:#0000008c;display:none;position:fixed;inset:0}.overlay.visible{display:block}select{border:1px solid var(--theme-border-color);background-color:var(--theme-hightlight-color);height:34px;color:var(--theme-text-color);cursor:pointer;border-radius:8px;padding:4px 10px;font-family:inherit;font-size:14px}select:focus-visible{outline:2px solid var(--mov-color-fill-loud);outline-offset:1px}:not(.FluidRTL,.FluidLTR).fitWidthIfOversize .PageContent .PageImg{object-fit:contain;max-width:100%}.hideControls .PageFunctions{visibility:hidden}#MangaOnlineViewer.zen-mode .PageFunctions,#MangaOnlineViewer.zen-mode .PageFunctions:hover{opacity:0;pointer-events:none}",W8="@-webkit-keyframes spin{to{transform:rotate(360deg)}}@keyframes spin{to{transform:rotate(360deg)}}@-webkit-keyframes spin-reverse{0%{transform:rotate(360deg)}to{transform:rotate(0)}}@keyframes spin-reverse{0%{transform:rotate(360deg)}to{transform:rotate(0)}}.icon-tabler-loader-2,.animate-spin{-webkit-animation:1s linear infinite spin;animation:1s linear infinite spin}.animate-spin-reverse{-webkit-animation:1s linear infinite spin-reverse;animation:1s linear infinite spin-reverse}",V8="#Chapter:where(.Book,.Manga){grid-template-columns:1fr 1fr;grid-auto-flow:row;gap:0;width:100%;min-width:auto;display:grid}#Chapter:where(.Book,.Manga) .MangaPage{width:100%;min-height:22px;display:block;position:relative;overflow:hidden}#Chapter:where(.Book,.Manga) .MangaPage .PageFunctions{border-radius:0 0 0 4px;flex-direction:row;top:0;left:auto;right:0}#Chapter:where(.Book,.Manga) .MangaPage.LeftPage .PageFunctions{border-radius:0 0 4px;flex-direction:row-reverse;left:0;right:auto}#Chapter:where(.Book,.Manga) .MangaPage.DoublePage{grid-column:span 2}#Chapter:where(.Book,.Manga) .MangaPage .PageContent{flex-shrink:0;justify-content:center;align-items:center;display:flex;overflow:hidden}#Chapter:where(.Book,.Manga) .MangaPage.LeftPage .PageContent{justify-content:flex-end;padding-right:0}#Chapter:where(.Book,.Manga) .MangaPage.RightPage .PageContent{justify-content:flex-start;padding-left:0}#Chapter:where(.Book,.Manga) .MangaPage.DoublePage .PageContent{justify-content:center}#Chapter.Manga{direction:rtl}#Chapter.Manga .MangaPage{direction:ltr}",Z8="#Chapter.FluidLTR,#Chapter.FluidRTL{min-width:auto;display:flex;overflow-x:auto;& .ZoomWidth{display:none}& .PageImg{min-width:unset}& .MangaPage{width:initial;min-width:fit-content;position:relative}& .MangaPage.deferred{contain-intrinsic-size:auto 600px auto 80vh}& .MangaPage.DoublePage{grid-column:span 2}}#Chapter.FluidLTR{flex-direction:row;& .MangaPage .PageFunctions{direction:rtl;left:0;right:auto}}#Chapter.FluidRTL{flex-direction:row-reverse}",q8="#Chapter.Gallery{flex-wrap:wrap;justify-content:center;gap:10px;padding:10px;display:flex}.Gallery .MangaPage{width:auto;min-width:unset;flex:0 auto}.Gallery .MangaPage.deferred{contain-intrinsic-size:auto 320px auto 450px}.Gallery .MangaPage .PageContent .PageImg{min-width:unset}.Gallery .PageFunctions,.Gallery .separator{display:none}",j8='.PageButton .icon-tabler{vertical-align:sub;width:1rem;height:1rem}.PageButton,.PageButton:visited,.PageButton:link{cursor:pointer;min-width:28px;min-height:28px;color:var(--theme-text-color);background-color:#0000;border:1px solid #0000;border-radius:999px;padding:5px;text-decoration:none;transition:background-color .14s,color .14s,transform .12s}.PageButton:hover{background-color:var(--mov-color-fill-loud);color:var(--mov-color-on-loud)}.PageButton:active{transform:scale(.92)}.PageButton[selected]{background-color:var(--mov-color-fill-normal);color:var(--mov-color-on-normal);border-color:var(--theme-border-color)}.PageButton.hidden{display:none}.MangaPage{text-align:center;width:100%;min-width:100%;min-height:22px;line-height:0;display:inline-block;position:relative}.MangaPage.deferred{content-visibility:auto;contain-intrinsic-size:auto none auto 1000px}@supports not (content-visibility:auto){.MangaPage.deferred{contain:layout style paint}}.PageContent{text-align:center;max-width:100%;height:100%;display:inline-block;overflow:auto hidden}.MangaPage.hide .PageContent{height:0}.PageContent .PageImg[src=""],.PageContent .PageImg:not([src]),.PageContent .PageImg.imgBroken{background-position:50%;background-repeat:no-repeat;background-size:72px;background-color:var(--theme-hightlight-color);border:1px dashed var(--theme-border-color);text-align:center;vertical-align:top;width:40vw;height:80vh;color:var(--theme-muted-text-color,var(--theme-text-color));border-radius:12px;min-width:40vw;max-width:100%;min-height:50vh;max-height:100%;margin:0;font-size:14px;font-weight:500;line-height:80vh;display:inline-block;position:relative}.PageContent .PageImg[src=""]:before,.PageContent .PageImg:not([src]):before,.PageContent .PageImg.imgBroken:before{content:attr(alt);white-space:pre-wrap;text-align:center;color:var(--theme-muted-text-color,var(--theme-text-color));font-size:14px;position:absolute;top:40%;left:50%;transform:translate(-50%,-50%)}.PageFunctions{contain:layout style paint;z-index:10;background:var(--theme-surface-glass,#171a21cc);-webkit-backdrop-filter:blur(10px);border:1px solid var(--theme-border-color);opacity:.65;border-radius:999px;justify-content:flex-end;align-items:center;gap:0;margin:0;padding:3px 4px;font-family:Inter,system-ui,sans-serif;transition:opacity .18s,gap .18s,padding .18s;display:flex;position:absolute;top:10px;right:12px;box-shadow:0 4px 14px #00000047}.PageFunctions:hover,.PageFunctions:focus-within{opacity:1;gap:2px;padding:4px 6px}.PageFunctions>.PageIndex{background-color:var(--mov-color-fill-loud);color:var(--mov-color-on-loud);text-align:center;font-variant-numeric:tabular-nums;border-radius:999px;min-width:24px;margin-left:0;padding:4px 8px;font-size:12px;font-weight:600;line-height:1.1;display:inline-block}.PageFunctions .PageButton{opacity:0;justify-content:center;align-items:center;min-width:0;max-width:0;min-height:26px;margin:0;padding:0;transition:max-width .18s,padding .18s,opacity .15s,background-color .14s,color .14s,transform .12s;display:flex;overflow:hidden}#MangaOnlineViewer .PageFunctions .PageButton svg,#MangaOnlineViewer .PageFunctions .PageButton svg *{stroke:currentColor}.bookmarked .PageFunctions .PageButton.Bookmark{color:var(--mov-color-fill-loud)}.PageFunctions:hover .PageButton,.PageFunctions:focus-within .PageButton{opacity:.9;min-width:26px;max-width:32px;padding:4px}.PageFunctions .PageButton:hover{opacity:1}#Chapter.Vertical .separator{text-align:center;font-variant-numeric:tabular-nums;color:var(--theme-muted-text-color,var(--theme-text-color));align-items:center;gap:12px;padding:6px 24px;font-size:12px;font-weight:500;display:flex}#Chapter.Vertical .separator:before,#Chapter.Vertical .separator:after{content:"";border-bottom:1px solid var(--theme-border-color);flex:1}#Chapter:not(.separator) .separator,#Chapter:not(.Vertical) .separator{display:none}',K8="#MangaOnlineViewer{-webkit-font-smoothing:antialiased;-moz-osx-font-smoothing:grayscale;color:var(--theme-body-text-color);background-color:var(--theme-body-background);margin:0;padding:0;font-family:Inter,-apple-system,BlinkMacSystemFont,Segoe UI,Roboto,Helvetica Neue,Arial,sans-serif;font-size:15px;line-height:1.45}a,a:link,a:visited,a:active,a:focus{color:var(--theme-body-text-color);text-decoration:none}img{vertical-align:middle;border:0;height:auto}",Y8=":root{--theme-primary-color:#007bff;--theme-primary-text-color:#fff;--theme-secondary-color:#6c757d;--theme-secondary-text-color:#fff;--theme-body-background:#212529;--theme-body-text-color:#f8f9fa;--theme-text-color:#f8f9fa;--theme-background-color:#212529;--theme-hightlight-color:#343a40;--theme-border-color:#495057;--mov-color-fill-quiet:#ced4da;--mov-color-fill-normal:#adb5bd;--mov-color-fill-loud:#007bff;--mov-color-border-quiet:#adb5bd;--mov-color-border-normal:#6c757d;--mov-color-border-loud:#495057;--mov-color-on-quiet:#343a40;--mov-color-on-normal:#fff;--mov-color-on-loud:#fff;--mov-color-mix-hover:#00000014;--mov-color-mix-active:#00000029}.light{--theme-body-background:#f8f9fa;--theme-body-text-color:#212529;--theme-text-color:#212529;--theme-background-color:#f8f9fa;--theme-hightlight-color:#e9ecef;--theme-border-color:#dee2e6;--mov-color-fill-quiet:#f8f9fa;--mov-color-fill-normal:#e9ecef;--mov-color-fill-loud:#007bff;--mov-color-border-quiet:#e9ecef;--mov-color-border-normal:#dee2e6;--mov-color-border-loud:#adb5bd;--mov-color-on-quiet:#6c757d;--mov-color-on-normal:#fff;--mov-color-on-loud:#fff;--mov-color-mix-hover:#0000001a;--mov-color-mix-active:#0003}",X8=Ot`
  .PageContent .PageImg[src=''],
  .PageContent .PageImg:not([src]) {
    background-image: url('${Pe(xf(u0))}');
  }

  .PageContent .PageImg.imgBroken {
    background-image: url('${Pe(xf(h0))}');
  }

  ${Pe(Y8)}
  ${Pe(K8)}
  ${Pe(U8)}
  ${Pe(j8)}
  ${Pe(Z8)}
  ${Pe(V8)}
  ${Pe(q8)}
  ${Pe(lf)}
  ${Pe(W8)}
`,xs=new Map,J8=(e="#MangaOnlineViewer",t=te("theme"))=>{const n=te("colorScheme"),o=`${e}|${t}|${n}`,a=xs.get(o);if(a)return a;const s=B1(t),c=ni(t),l=n==="dark"?s[8]:s[2],u=ni(l),h=Ot`
    :where(:root),
    ${Pe(e)},
    .dark,
    ${Pe(e)}.dark {
      --theme-primary-color: ${Pe(t)};
      --theme-primary-text-color: ${Pe(c)};
      --theme-secondary-color: ${Pe(l)};
      --theme-secondary-text-color: ${Pe(u)};

      color-scheme: dark;
      --theme-body-background: #0f1115;
      --theme-body-text-color: #e6e8ee;
      --theme-text-color: #e6e8ee;
      --theme-muted-text-color: #9aa2b1;
      --theme-background-color: #171a21;
      --theme-hightlight-color: #1f2430;
      --theme-surface-glass: rgba(23, 26, 33, 0.84);
      --theme-border-color: rgba(255, 255, 255, 0.1);
      --theme-shadow-lg: 0 12px 32px rgba(0, 0, 0, 0.45);
      --theme-shadow-md: 0 4px 16px rgba(0, 0, 0, 0.32);

      --mov-color-fill-quiet: ${Pe(s[9])};
      --mov-color-fill-normal: var(--theme-secondary-color, ${Pe(s[8])});
      --mov-color-fill-loud: var(--theme-primary-color);
      --mov-color-border-quiet: ${Pe(s[8])};
      --mov-color-border-normal: ${Pe(s[7])};
      --mov-color-border-loud: ${Pe(s[6])};
      --mov-color-on-quiet: ${Pe(s[4])};
      --mov-color-on-normal: var(--theme-secondary-text-color, ${Pe(s[3])});
      --mov-color-on-loud: var(--theme-primary-text-color, white);

      --mov-color-mix-hover: white 10%;
      --mov-color-mix-active: white 18%;
    }

    .light,
    ${Pe(e)}.light {
      color-scheme: light;
      --theme-body-background: #f4f5f7;
      --theme-body-text-color: #181a1f;
      --theme-text-color: #181a1f;
      --theme-muted-text-color: #5b6372;
      --theme-background-color: #ffffff;
      --theme-hightlight-color: #eceff4;
      --theme-surface-glass: rgba(255, 255, 255, 0.86);
      --theme-border-color: rgba(15, 23, 42, 0.12);
      --theme-shadow-lg: 0 12px 32px rgba(15, 23, 42, 0.14);
      --theme-shadow-md: 0 4px 16px rgba(15, 23, 42, 0.08);

      --mov-color-fill-quiet: ${Pe(s[0])};
      --mov-color-fill-normal: var(--theme-secondary-color, ${Pe(s[1])});
      --mov-color-fill-loud: var(--theme-primary-color);
      --mov-color-border-quiet: ${Pe(s[1])};
      --mov-color-border-normal: ${Pe(s[2])};
      --mov-color-border-loud: ${Pe(s[4])};
      --mov-color-on-quiet: ${Pe(s[6])};
      --mov-color-on-normal: var(--theme-secondary-text-color, ${Pe(s[3])});
      --mov-color-on-loud: var(--theme-primary-text-color, white);

      --mov-color-mix-hover: black 8%;
      --mov-color-mix-active: black 16%;
    }
  `;return xs.size>=32&&xs.clear(),xs.set(o,h),h},Q8="#StartMOV{all:revert;backface-visibility:hidden;letter-spacing:.01em;color:#fff;cursor:pointer;text-align:center;z-index:105000;background:linear-gradient(135deg,#29487d,#3b66b0);border:1px solid #ffffff29;border-radius:999px;width:fit-content;max-width:90vw;min-height:46px;margin:0 auto;padding:.75rem 1.75rem;font-family:Inter,system-ui,-apple-system,sans-serif;font-size:15px;font-weight:600;transition:transform .2s,box-shadow .2s,filter .2s;position:fixed;bottom:24px;left:0;right:0;box-shadow:0 8px 28px #0f172a73}#StartMOV:hover{filter:brightness(1.08);transform:translateY(-2px);box-shadow:0 12px 32px #29487d8c}#StartMOV:active{transform:translateY(0)}#StartMOV:focus-visible{outline-offset:2px;outline:2px solid #fff}#pagesSliderVal{text-align:center;font-variant-numeric:tabular-nums;margin-top:15px;font-weight:600;display:block}",yn=class extends nt{constructor(...t){super(...t),this.mangaPages=0,this.begin=1,this.timeoutMs=3e3,this.status="initial-prompt"}static{this.styles=[Pe(Q8)]}connectedCallback(){super.connectedCallback(),this.status==="initial-prompt"&&(this.timeoutId=window.setTimeout(()=>{this.handleStart()},this.timeoutMs))}disconnectedCallback(){super.disconnectedCallback(),window.clearTimeout(this.timeoutId)}handleStart(){window.clearTimeout(this.timeoutId),this.dispatchEvent(new CustomEvent("start",{detail:null}))}handleLateStart(t,n){this.dispatchEvent(new CustomEvent("start",{detail:{begin:t,end:n}}))}handleButtonCLick(){this.beginPage=gt(this.getStartPage?.(),this.mangaPages)??this.begin,this.status="late-start-prompt"}handleDialogClose(t){t.stopPropagation(),window.clearTimeout(this.timeoutId),this.status="late-start-button"}render(){switch(this.status){case"late-start-button":return this.renderLateStartButton();case"late-start-prompt":return this.renderLateStartPrompt();default:return this.renderInitialPrompt()}}renderInitialPrompt(){return Q`
      <mov-dialog
        ?open=${this.status==="initial-prompt"}
        icon="info"
        @close=${this.handleDialogClose}
      >
        <span slot="label">${W("STARTING")}</span>
        <div style="padding: 1rem;">${W("WAITING")}</div>
        <div
          slot="footer"
          style="display: flex; justify-content: space-between; padding: 0.5rem 1rem 1rem;"
        >
          <mov-button
            @click=${this.handleDialogClose}
            style="--mov-color-fill-loud: ${Nn.red[700]}; --mov-color-on-loud: white;"
          >
            Cancel
          </mov-button>
          <mov-button
            @click=${this.handleStart}
            style="--mov-color-fill-loud: ${Nn.green[700]}; --mov-color-on-loud: white;"
          >
            Start Now
          </mov-button>
        </div>
      </mov-dialog>
    `}renderLateStartButton(){return Q`
      <button
        id="StartMOV"
        @click=${this.handleButtonCLick}
      >
        ${W("BUTTON_START")}
      </button>
    `}renderLateStartPrompt(){this.beginPage??=this.begin,this.endPage??=this.mangaPages;const t=n=>{this.beginPage=n.detail.value[0],this.endPage=n.detail.value[1]};return Q`
      <mov-dialog
        ?open=${this.status==="late-start-prompt"}
        icon="question"
        @close=${this.handleDialogClose}
      >
        <span slot="label">${W("STARTING")}</span>
        <div style="padding: 1rem;">
          ${W("CHOOSE_BEGINNING")}
          <div
            id="pageInputGroup"
            style="padding: 1rem 0;"
          >
            <mov-slider
              id="pagesSlider"
              dual
              show-tooltip
              show-ticks
              tick-count="10"
              step="1"
              .value=${[this.beginPage,this.endPage]}
              min="0"
              max="${this.mangaPages}"
              @input=${t}
            ></mov-slider>
            <output
              id="pagesSliderVal"
              class="RangeValue"
              for="pagesSlider"
            >
              [${String(this.beginPage).padStart(3,"0")} ,
              ${String(this.endPage).padStart(3,"0")}]
            </output>
          </div>
        </div>
        <div
          slot="footer"
          style="display: flex; justify-content: flex-end; gap: 0.5rem; padding: 0.5rem 1rem 1rem;"
        >
          <mov-button
            @click=${this.handleDialogClose}
            style="--mov-color-fill-loud: ${Nn.red[700]}; --mov-color-on-loud: white;"
          >
            Close
          </mov-button>
          <mov-button
            @click=${()=>this.handleLateStart(this.beginPage??0,this.endPage??this.mangaPages)}
            style="--mov-color-fill-loud: ${Nn.green[700]}; --mov-color-on-loud: white;"
          >
            Run
          </mov-button>
        </div>
      </mov-dialog>
    `}};D([K({type:Number,reflect:!0})],yn.prototype,"mangaPages",void 0),D([K({type:Number,reflect:!0})],yn.prototype,"begin",void 0),D([K({attribute:!1})],yn.prototype,"getStartPage",void 0),D([K({type:Number})],yn.prototype,"timeoutMs",void 0),D([K({type:String,reflect:!0})],yn.prototype,"status",void 0),D([Ct()],yn.prototype,"beginPage",void 0),D([Ct()],yn.prototype,"endPage",void 0),yn=D([dt("script-startup")],yn);function e_(e){if(!e?.parentNode)return e;const t=e.cloneNode(!0);return e.parentNode.replaceChild(t,e),t}var t_=e=>{e.getAttributeNames().forEach(t=>{e?.removeAttribute(t)})},r_=(...e)=>{e?.forEach(t_),e?.forEach(e_)};function n_(e,t){return t||(t=e.slice(0)),Object.freeze(Object.defineProperties(e,{raw:{value:Object.freeze(t)}}))}var Sf,ta=class extends nt{constructor(...t){super(...t),this.loadMode="wait",this.zenMode=!1,this.toggleZenMode=()=>{this.zenMode=!this.zenMode}}static{this.styles=[Ot``,Pe(X8)]}async start(t,n){if(this.manga){document.documentElement.hasAttribute("mov")||(r_(document.documentElement,document.head,document.body),document.documentElement.setAttribute("mov",""));const o=t??this.manga.begin??1,a=n??this.manga.pages,s=t===void 0?gt(this.manga.getStartPage?.()??this.manga.startPage,a):void 0,c=s&&s>=o&&s<=a?s:o;c>o?(Fe("currentPage",c),Fe("scrollToPage",c)):window.scrollTo(0,0),Fe("manga",{...this.manga,begin:o,pages:a,startPage:c}),c>o&&(await(document.querySelector("manga-online-viewer")??this).updateComplete,requestAnimationFrame(()=>{gs(c)}))}}firstUpdated(){this.loadMode==="always"&&this.start(),M8(),_8()}render(){const t=ye("manga"),n=ye("dialog"),{pageSlider:o,screenEdgeArrows:a}=Ba();return Q`
      <style>
        ${J8()}
      </style>
      <div
        id="MangaOnlineViewer"
        class="${Et({[te("colorScheme")]:!0,hideControls:te("hidePageControls"),bookmarked:!!Ho(),"zen-mode":this.zenMode,[ye("device")]:!0})}"
        style="${Qr({"--reader-toolbar-height":"52px"})}"
        .locale="${te("locale")}"
      >
        ${t?Q` <reader-header
                .manga=${t}
                ?zenMode=${this.zenMode}
              ></reader-header>
              ${G8(t,this.toggleZenMode)}
              <navbar-thumbnails
                .mode=${te("navbar")}
                .showSlider=${o}
                .showEdgeArrows=${a}
                ?zenMode=${this.zenMode}
              ></navbar-thumbnails>
              <keybindings-panel></keybindings-panel>
              <bookmark-panel></bookmark-panel>
              <settings-panel></settings-panel>
              <moaqz-toaster dismissable></moaqz-toaster>`:Q(Sf||(Sf=n_([` <script-startup
              .mangaPages="`,`"
              .getStartPage=`,`
              begin="`,`"
              status="`,`"
              @start=`,`
            ><\/script-startup>`])),this.manga?.pages,this.manga?.getStartPage,this.manga?.begin,this.loadMode==="never"?"late-start-button":"initial-prompt",s=>{this.start(s.detail?.begin,s.detail?.end)})}
        ${n?Q`
              <mov-dialog
                open
                .icon=${n.icon}
                @close=${()=>Fe("dialog",null)}
              >
                <span slot="label">${n.title}</span>
                ${n.content} ${n.footer}
              </mov-dialog>
            `:""}
      </div>
    `}};D([K({type:String,reflect:!0})],ta.prototype,"loadMode",void 0),D([K({type:Object})],ta.prototype,"manga",void 0),D([Ct()],ta.prototype,"zenMode",void 0),ta=D([dt("manga-online-viewer"),(0,oi.useStores)(Tt,po,un)],ta);var o_=`/*! normalize.css v8.0.1 | MIT License | github.com/necolas/normalize.css */
html{-webkit-text-size-adjust:100%;line-height:1.15}body{margin:0}main{display:block}h1{margin:.67em 0;font-size:2em}hr{box-sizing:content-box;height:0;overflow:visible}pre{font-family:monospace;font-size:1em}a{background-color:#0000}abbr[title]{border-bottom:none;text-decoration:underline dotted}b,strong{font-weight:bolder}code,kbd,samp{font-family:monospace;font-size:1em}small{font-size:80%}sub,sup{vertical-align:baseline;font-size:75%;line-height:0;position:relative}sub{bottom:-.25em}sup{top:-.5em}img{border-style:none}button,input,optgroup,select,textarea{margin:0;font-family:inherit;font-size:100%;line-height:1.15}button,input{overflow:visible}button,select{text-transform:none}button,[type=button],[type=reset],[type=submit]{-webkit-appearance:button}button::-moz-focus-inner,[type=button]::-moz-focus-inner,[type=reset]::-moz-focus-inner,[type=submit]::-moz-focus-inner{border-style:none;padding:0}button:-moz-focusring,[type=button]:-moz-focusring,[type=reset]:-moz-focusring,[type=submit]:-moz-focusring{outline:1px dotted buttontext}fieldset{padding:.35em .75em .625em}legend{box-sizing:border-box;color:inherit;white-space:normal;max-width:100%;padding:0;display:table}progress{vertical-align:baseline}textarea{overflow:auto}[type=checkbox],[type=radio]{box-sizing:border-box;padding:0}[type=number]::-webkit-inner-spin-button,[type=number]::-webkit-outer-spin-button{height:auto}[type=search]{-webkit-appearance:textfield;outline-offset:-2px}[type=search]::-webkit-search-decoration{-webkit-appearance:none}::-webkit-file-upload-button{-webkit-appearance:button;font:inherit}details{display:block}summary{display:list-item}template,[hidden]{display:none}`,i_="#nprogress{pointer-events:none}#nprogress .bar{z-index:1031;background:#29d;width:100%;height:2px;position:fixed;top:0;left:0}#nprogress .peg{opacity:1;width:100px;height:100%;display:block;position:absolute;right:0;-webkit-transform:rotate(3deg)translateY(-4px);-ms-transform:rotate(3deg)translateY(-4px);transform:rotate(3deg)translateY(-4px);box-shadow:0 0 10px #29d,0 0 5px #29d}#nprogress .spinner{z-index:1031;display:block;position:fixed;top:15px;right:15px}#nprogress .spinner-icon{box-sizing:border-box;border:2px solid #0000;border-color:#29d #0000 #0000 #29d;border-radius:50%;width:18px;height:18px;-webkit-animation:.4s linear infinite nprogress-spinner;animation:.4s linear infinite nprogress-spinner}.nprogress-custom-parent{position:relative;overflow:hidden}.nprogress-custom-parent #nprogress .spinner,.nprogress-custom-parent #nprogress .bar{position:absolute}@-webkit-keyframes nprogress-spinner{0%{-webkit-transform:rotate(0)}to{-webkit-transform:rotate(360deg)}}@keyframes nprogress-spinner{0%{transform:rotate(0)}to{transform:rotate(360deg)}}",a_="#nprogress .bar{z-index:1031;background:#29d;width:100%;height:4px;position:fixed;top:0;left:0}html[mov] body>:not(manga-online-viewer,#nprogress){display:none!important}html[mov]{all:unset;font-size:16px}",s_=[o_,i_,a_].join(`
`);async function l_([e,t]){xe(`Found Pages: ${t.pages} in ${e?.name}`),t.title||(t.title=document.querySelector("title")?.textContent?.trim());const n=Ho();e?.getStartPage&&!t.getStartPage&&(t.getStartPage=e.getStartPage),e?.getPageUrl&&!t.getPageUrl&&(t.getPageUrl=e.getPageUrl);const o=gt(t.getStartPage?.()??t.startPage,t.pages);t.begin=n??t.begin??1,!n&&o&&o>t.begin&&(t.startPage=o),t.before!==void 0&&(Yt("Executing Preparation"),await t.before(t.begin??0)),$l("externals",s_),Cg(unsafeWindow.customElements.whenDefined("manga-online-viewer"),1e4).then(()=>{const a=document.createElement("manga-online-viewer");a.loadMode=e?.start??te("loadMode"),a.manga=t,document.body.appendChild(a),xe("Viewer Ready",a)}).catch(a=>xe("Define WebComponent failed",a))}async function c_(e){xe(`Starting ${pl.script.name} ${pl.script.version} on ${ka()} ${Eg()} with ${xg()}`),xe(e.length,"Known Manga Sites:",e);const t=e.filter(o=>o.url.test(window.location.href));xe(t.length,"Found sites:",t);const n=t.map(async o=>{xe(`Testing site: ${o.name}`),await ym(o),Yt(o.name,"Passed");const a=await o.run();if(Yt("Processed site:",o,a),a.pages>0)return[o,a];throw new Error(`${o.name} found ${a.pages} pages`)});try{const o=await Promise.any(n);Yt("Going with",o[0].name),l_(o)}catch(o){if(o instanceof AggregateError){xe("All sites failed to run:");for(const a of o.errors)xe(a.message)}else xe("An unexpected error occurred:",o)}}c_(_m).catch(xe)})();
