(function(){const e=document.createElement("link").relList;if(e&&e.supports&&e.supports("modulepreload"))return;for(const r of document.querySelectorAll('link[rel="modulepreload"]'))s(r);new MutationObserver(r=>{for(const o of r)if(o.type==="childList")for(const i of o.addedNodes)i.tagName==="LINK"&&i.rel==="modulepreload"&&s(i)}).observe(document,{childList:!0,subtree:!0});function t(r){const o={};return r.integrity&&(o.integrity=r.integrity),r.referrerPolicy&&(o.referrerPolicy=r.referrerPolicy),r.crossOrigin==="use-credentials"?o.credentials="include":r.crossOrigin==="anonymous"?o.credentials="omit":o.credentials="same-origin",o}function s(r){if(r.ep)return;r.ep=!0;const o=t(r);fetch(r.href,o)}})();const ln="modulepreload",cn=function(n){return"/settlelens/"+n},Dt={},dn=function(e,t,s){let r=Promise.resolve();if(t&&t.length>0){document.getElementsByTagName("link");const i=document.querySelector("meta[property=csp-nonce]"),l=i?.nonce||i?.getAttribute("nonce");r=Promise.allSettled(t.map(u=>{if(u=cn(u),u in Dt)return;Dt[u]=!0;const m=u.endsWith(".css"),h=m?'[rel="stylesheet"]':"";if(document.querySelector(`link[href="${u}"]${h}`))return;const w=document.createElement("link");if(w.rel=m?"stylesheet":ln,m||(w.as="script"),w.crossOrigin="",w.href=u,l&&w.setAttribute("nonce",l),document.head.appendChild(w),m)return new Promise((y,x)=>{w.addEventListener("load",y),w.addEventListener("error",()=>x(new Error(`Unable to preload CSS for ${u}`)))})}))}function o(i){const l=new Event("vite:preloadError",{cancelable:!0});if(l.payload=i,window.dispatchEvent(l),!l.defaultPrevented)throw i}return r.then(i=>{for(const l of i||[])l.status==="rejected"&&o(l.reason);return e().catch(o)})};var un=typeof globalThis<"u"?globalThis:typeof window<"u"?window:typeof global<"u"?global:typeof self<"u"?self:{};function fn(n){return n&&n.__esModule&&Object.prototype.hasOwnProperty.call(n,"default")?n.default:n}var Lt={exports:{}};/* @license
Papa Parse
v5.7.1
https://github.com/mholt/PapaParse
License: MIT
*/(function(n,e){((t,s)=>{n.exports=s()})(un,function t(){var s=typeof self<"u"?self:typeof window<"u"?window:s!==void 0?s:{},r=!s.document&&!!s.postMessage,o=s.IS_PAPA_WORKER||!1,i={},l=0,u={};function m(d){return d.charCodeAt(0)===65279?d.slice(1):d}function h(d){this._handle=null,this._finished=!1,this._completed=!1,this._halted=!1,this._input=null,this._baseIndex=0,this._partialLine="",this._rowCount=0,this._start=0,this._nextChunk=null,this.isFirstChunk=!0,this._completeResults={data:[],errors:[],meta:{}},function(c){var a=N(c);a.chunkSize=parseInt(a.chunkSize),c.step||c.chunk||(a.chunkSize=null),this._handle=new F(a),(this._handle.streamer=this)._config=a}.call(this,d),this.parseChunk=function(c,a){var f=parseInt(this._config.skipFirstNLines)||0;if(this.isFirstChunk&&0<f){let _=this._config.newline;_||(v=this._config.quoteChar||'"',_=this._handle.guessLineEndings(c,v)),c=[...c.split(_).slice(f)].join(_)}this.isFirstChunk&&K(this._config.beforeFirstChunk)&&(v=this._config.beforeFirstChunk(c))!==void 0&&(c=v),this.isFirstChunk=!1,this._halted=!1;var f=this._partialLine+c,v=(this._partialLine="",this._handle.parse(f,this._baseIndex,!this._finished));if(!this._handle.paused()&&!this._handle.aborted()){if(c=v.meta.cursor,f=(this._finished||(this._partialLine=f.substring(c-this._baseIndex),this._baseIndex=c),v&&v.data&&(this._rowCount+=v.data.length),this._finished||this._config.preview&&this._rowCount>=this._config.preview),o)s.postMessage({results:v,workerId:u.WORKER_ID,finished:f});else if(K(this._config.chunk)&&!a){if(this._config.chunk(v,this._handle),this._handle.paused()||this._handle.aborted())return void(this._halted=!0);this._completeResults=v=void 0}return this._config.step||this._config.chunk||(this._completeResults.data=this._completeResults.data.concat(v.data),this._completeResults.errors=this._completeResults.errors.concat(v.errors),this._completeResults.meta=v.meta),this._completed||!f||!K(this._config.complete)||v&&v.meta.aborted||(this._config.complete(this._completeResults,this._input),this._completed=!0),f||v&&v.meta.paused||this._nextChunk(),v}this._halted=!0},this._sendError=function(c){K(this._config.error)?this._config.error(c):o&&this._config.error&&s.postMessage({workerId:u.WORKER_ID,error:c,finished:!1})}}function w(d){var c;(d=d||{}).chunkSize||(d.chunkSize=u.RemoteChunkSize),h.call(this,d),this._nextChunk=r?function(){this._readChunk(),this._chunkLoaded()}:function(){this._readChunk()},this.stream=function(a){this._input=a,this._nextChunk()},this._readChunk=function(){if(this._finished)this._chunkLoaded();else{if(c=new XMLHttpRequest,this._config.withCredentials&&(c.withCredentials=this._config.withCredentials),r||(c.onload=V(this._chunkLoaded,this),c.onerror=V(this._chunkError,this)),c.ontimeout=V(this._chunkTimeout,this),c.open(this._config.downloadRequestBody?"POST":"GET",this._input,!r),this._config.downloadTimeout&&!r&&(c.timeout=this._config.downloadTimeout),this._config.downloadRequestHeaders){var a,f=this._config.downloadRequestHeaders;for(a in f)c.setRequestHeader(a,f[a])}var v;this._config.chunkSize&&(v=this._start+this._config.chunkSize-1,c.setRequestHeader("Range","bytes="+this._start+"-"+v));try{c.send(this._config.downloadRequestBody)}catch(_){this._chunkError(_.message)}r&&c.status===0&&this._chunkError()}},this._chunkLoaded=function(){c.readyState===4&&(c.status<200||400<=c.status?this._chunkError():(this._start+=this._config.chunkSize||c.responseText.length,this._finished=!this._config.chunkSize||this._start>=(a=>(a=a.getResponseHeader("Content-Range"))!==null?parseInt(a.substring(a.lastIndexOf("/")+1)):-1)(c),this.parseChunk(c.responseText)))},this._chunkError=function(a){a=c.statusText||a,this._sendError(new Error(a))},this._chunkTimeout=function(){this._chunkError("Request timed out after "+this._config.downloadTimeout+"ms")}}function y(d){(d=d||{}).chunkSize||(d.chunkSize=u.LocalChunkSize),h.call(this,d);var c,a,f=typeof FileReader<"u";this.stream=function(v){this._input=v,a=v.slice||v.webkitSlice||v.mozSlice,f?((c=new FileReader).onload=V(this._chunkLoaded,this),c.onerror=V(this._chunkError,this)):c=new FileReaderSync,this._nextChunk()},this._nextChunk=function(){this._finished||this._config.preview&&!(this._rowCount<this._config.preview)||this._readChunk()},this._readChunk=function(){var v=this._input,_=(this._config.chunkSize&&(_=Math.min(this._start+this._config.chunkSize,this._input.size),v=a.call(v,this._start,_)),c.readAsText(v,this._config.encoding));f||this._chunkLoaded({target:{result:_}})},this._chunkLoaded=function(v){this._start+=this._config.chunkSize,this._finished=!this._config.chunkSize||this._start>=this._input.size,this.parseChunk(v.target.result)},this._chunkError=function(){this._sendError(c.error)}}function x(d){var c;h.call(this,d=d||{}),this.stream=function(a){return c=a,this._nextChunk()},this._nextChunk=function(){var a,f;if(!this._finished)return a=this._config.chunkSize,c=a?(f=c.substring(0,a),c.substring(a)):(f=c,""),this._finished=!c,this.parseChunk(f)}}function A(d){h.call(this,d=d||{});var c=[],a=!0,f=!1;this.pause=function(){h.prototype.pause.apply(this,arguments),this._input.pause()},this.resume=function(){h.prototype.resume.apply(this,arguments),this._input.resume()},this.stream=function(v){this._input=v,this._input.on("data",this._streamData),this._input.on("end",this._streamEnd),this._input.on("error",this._streamError)},this._checkIsFinished=function(){f&&c.length===1&&(this._finished=!0)},this._nextChunk=function(){this._checkIsFinished(),c.length?this.parseChunk(c.shift()):a=!0},this._streamData=V(function(v){try{c.push(typeof v=="string"?v:v.toString(this._config.encoding)),a&&(a=!1,this._checkIsFinished(),this.parseChunk(c.shift()))}catch(_){this._streamError(_)}},this),this._streamError=V(function(v){this._streamCleanUp(),this._sendError(v)},this),this._streamEnd=V(function(){this._streamCleanUp(),f=!0,this._streamData("")},this),this._streamCleanUp=V(function(){this._input.removeListener("data",this._streamData),this._input.removeListener("end",this._streamEnd),this._input.removeListener("error",this._streamError)},this)}function F(d){var c,a,f,v,_=Math.pow(2,53),P=-_,Y=/^\s*-?(\d+\.?|\.\d+|\d+\.\d+)([eE][-+]?\d+)?\s*$/,J=/^((\d{4}-[01]\d-[0-3]\dT[0-2]\d:[0-5]\d:[0-5]\d\.\d+([+-][0-2]\d:[0-5]\d|Z))|(\d{4}-[01]\d-[0-3]\dT[0-2]\d:[0-5]\d:[0-5]\d([+-][0-2]\d:[0-5]\d|Z))|(\d{4}-[01]\d-[0-3]\dT[0-2]\d:[0-5]\d([+-][0-2]\d:[0-5]\d|Z)))$/,D=this,G=0,g=0,W=!1,k=!1,I=[],S={data:[],errors:[],meta:{}};function ee(L){return d.skipEmptyLines==="greedy"?L.join("").trim()==="":L.length===1&&L[0].length===0}function O(){if(S&&f&&(le("Delimiter","UndetectableDelimiter","Unable to auto-detect delimiting character; defaulted to '"+u.DefaultDelimiter+"'"),f=!1),d.skipEmptyLines&&(S.data=S.data.filter(function(ne){return!ee(ne)})),Q()){let ne=function(ie){I.push(ie)};var j=ne;if(S)if(Array.isArray(S.data[0])){for(var L=0;Q()&&L<S.data.length;L++)S.data[L].forEach(ne);S.data.splice(0,1)}else S.data.forEach(ne)}function B(ne,ie){for(var se=d.header?{}:[],X=0;X<ne.length;X++){var U=X,he=ne[X],he=((Z,ae)=>(ce=>(d.dynamicTypingFunction&&d.dynamicTyping[ce]===void 0&&(d.dynamicTyping[ce]=d.dynamicTypingFunction(ce)),(d.dynamicTyping[ce]||d.dynamicTyping)===!0))(Z)?ae==="true"||ae==="TRUE"||ae!=="false"&&ae!=="FALSE"&&((ce=>{if(Y.test(ce)&&(ce=parseFloat(ce),P<ce&&ce<_))return 1})(ae)?parseFloat(ae):J.test(ae)?new Date(ae):ae===""?null:ae):ae)(U=d.header?X>=I.length?"__parsed_extra":I[X]:U,he=d.transform?d.transform(he,U):he);U==="__parsed_extra"?(se[U]=se[U]||[],se[U].push(he)):se[U]=he}return d.header&&(X>I.length?le("FieldMismatch","TooManyFields","Too many fields: expected "+I.length+" fields but parsed "+X,g+ie):X<I.length&&le("FieldMismatch","TooFewFields","Too few fields: expected "+I.length+" fields but parsed "+X,g+ie)),se}var te;S&&(d.header||d.dynamicTyping||d.transform)&&(te=1,!S.data.length||Array.isArray(S.data[0])?(S.data=S.data.map(B),te=S.data.length):S.data=B(S.data,0),d.header&&S.meta&&(S.meta.fields=I),g+=te)}function Q(){return d.header&&I.length===0}function le(L,B,te,j){L={type:L,code:B,message:te},j!==void 0&&(L.row=j),S.errors.push(L)}K(d.step)&&(v=d.step,d.step=function(L){S=L,Q()?O():(O(),S.data.length!==0&&(G+=L.data.length,d.preview&&G>d.preview?a.abort():(S.data=S.data[0],v(S,D))))}),this.parse=function(L,B,te){var j=d.quoteChar||'"',j=(d.newline||(d.newline=this.guessLineEndings(L,j)),f=!1,d.delimiter?K(d.delimiter)&&(d.delimiter=d.delimiter(L),S.meta.delimiter=d.delimiter):((j=((ne,ie,se,X,U)=>{var he,Z,ae,ce;U=U||[",","	","|",";",u.RECORD_SEP,u.UNIT_SEP];for(var Le=0;Le<U.length;Le++){for(var ye,Ue=U[Le],ue=0,$e=0,de=0,pe=(ae=void 0,new b({comments:X,delimiter:Ue,newline:ie,preview:10}).parse(ne)),Se=0;Se<pe.data.length;Se++)se&&ee(pe.data[Se])?de++:(ye=pe.data[Se].length,$e+=ye,ae===void 0?ae=ye:0<ye&&(ue+=Math.abs(ye-ae),ae=ye));0<pe.data.length&&($e/=pe.data.length-de),1.99<$e&&(Z===void 0||ue<Z||ue===Z&&ce<$e)&&(Z=ue,he=Ue,ce=$e)}return{successful:!!(d.delimiter=he),bestDelimiter:he}})(L,d.newline,d.skipEmptyLines,d.comments,d.delimitersToGuess)).successful?d.delimiter=j.bestDelimiter:(f=!0,d.delimiter=u.DefaultDelimiter),S.meta.delimiter=d.delimiter),N(d));return j.header=Q(),d.preview&&d.header&&j.preview++,c=L,a=new b(j),S=a.parse(c,B,te),O(),W?{meta:{paused:!0}}:S||{meta:{paused:!1}}},this.paused=function(){return W},this.pause=function(){W=!0,a.abort(),c=K(d.chunk)?"":c.substring(a.getCharIndex())},this.resume=function(){D.streamer._halted?(W=!1,D.streamer.parseChunk(c,!0)):setTimeout(D.resume,3)},this.aborted=function(){return k},this.abort=function(){k=!0,a.abort(),S.meta.aborted=!0,K(d.complete)&&d.complete(S),c=""},this.guessLineEndings=function(ne,j){ne=ne.substring(0,1048576);var j=new RegExp(p(j)+"([^]*?)"+p(j),"gm"),te=(ne=ne.replace(j,"")).split("\r"),j=ne.split(`
`),ne=1<j.length&&j[0].length<te[0].length;if(te.length===1||ne)return`
`;for(var ie=0,se=0;se<te.length;se++)te[se][0]===`
`&&ie++;return ie>=te.length/2?`\r
`:"\r"}}function p(d){return d.replace(/[.*+?^${}()|[\]\\]/g,"\\$&")}function b(d){var c=(d=d||{}).delimiter,a=d.newline,f=d.comments,v=d.step,_=d.preview,P=d.fastMode,Y=null,J=!1,D=d.quoteChar==null?'"':d.quoteChar,G=D;if(d.escapeChar!==void 0&&(G=d.escapeChar),(typeof c!="string"||-1<u.BAD_DELIMITERS.indexOf(c))&&(c=","),f===c)throw new Error("Comment character same as delimiter");f===!0?f="#":(typeof f!="string"||-1<u.BAD_DELIMITERS.indexOf(f))&&(f=!1),a!==`
`&&a!=="\r"&&a!==`\r
`&&(a=`
`);var g=0,W=!1;this.parse=function(k,I,S){if(typeof k!="string")throw new Error("Input must be a string");var ee=k.length,O=c.length,Q=a.length,le=f.length,L=K(v),B=[],te=[],j=[],ne=g=0;if(!k)return ue();if(P||P!==!1&&k.indexOf(D)===-1){for(var ie=k.split(a),se=0;se<ie.length;se++){if(j=ie[se],g+=j.length,se!==ie.length-1)g+=a.length;else if(S)return ue();if(!f||j.substring(0,le)!==f){if(L){if(B=[],ce(j.split(c)),$e(),W)return ue()}else ce(j.split(c));if(_&&_<=se)return B=B.slice(0,_),ue(!0)}}return ue()}for(var X=k.indexOf(c,g),U=k.indexOf(a,g),he=new RegExp(p(G)+p(D),"g"),Z=k.indexOf(D,g);;)if(k[g]===D)for(Z=g,g++;;){if((Z=k.indexOf(D,Z+1))===-1)return S||te.push({type:"Quotes",code:"MissingQuotes",message:"Quoted field unterminated",row:B.length,index:g}),ye();if(Z===ee-1)return ye(k.substring(g,Z).replace(he,D));if(D===G&&k[Z+1]===G)Z++;else if(D===G||Z===0||k[Z-1]!==G){X!==-1&&X<Z+1&&(X=k.indexOf(c,Z+1));var ae=Le((U=U!==-1&&U<Z+1?k.indexOf(a,Z+1):U)===-1?X:Math.min(X,U));if(k.substr(Z+1+ae,O)===c){j.push(k.substring(g,Z).replace(he,D)),k[g=Z+1+ae+O]!==D&&(Z=k.indexOf(D,g)),X!==-1&&X<g&&(X=k.indexOf(c,g)),U!==-1&&U<g&&(U=k.indexOf(a,g));break}if(ae=Le(U),k.substring(Z+1+ae,Z+1+ae+Q)===a){if(j.push(k.substring(g,Z).replace(he,D)),Ue(Z+1+ae+Q),X!==-1&&X<g&&(X=k.indexOf(c,g)),Z=k.indexOf(D,g),L&&($e(),W))return ue();if(_&&B.length>=_)return ue(!0);break}te.push({type:"Quotes",code:"InvalidQuotes",message:"Trailing quote on quoted field is malformed",row:B.length,index:g}),Z++}}else if(f&&j.length===0&&k.substring(g,g+le)===f){if(U===-1)return ue();g=U+Q,U=k.indexOf(a,g),X!==-1&&X<g&&(X=k.indexOf(c,g))}else if(X!==-1&&(X<U||U===-1))j.push(k.substring(g,X)),g=X+O,X=k.indexOf(c,g);else{if(U===-1)break;if(j.push(k.substring(g,U)),Ue(U+Q),L&&($e(),W))return ue();if(_&&B.length>=_)return ue(!0)}return ye();function ce(de){B.push(de),ne=g}function Le(de){var pe=0;return pe=de!==-1&&(de=k.substring(Z+1,de))&&de.trim()===""?de.length:pe}function ye(de){return S||(de===void 0&&(de=k.substring(g)),j.push(de),g=ee,ce(j),L&&$e()),ue()}function Ue(de){g=de,ce(j),j=[],U=k.indexOf(a,g)}function ue(de){if(d.header&&!I&&B.length&&!J){var pe=B[0],Se=Object.create(null),at=new Set(pe);let Et=!1;for(let Ne=0;Ne<pe.length;Ne++){let ke=m(pe[Ne]);if(Se[ke=K(d.transformHeader)?d.transformHeader(ke,Ne):ke]){let Ve,_t=Se[ke];for(;Ve=ke+"_"+_t,_t++,at.has(Ve););at.add(Ve),pe[Ne]=Ve,Se[ke]++,Et=!0,(Y=Y===null?{}:Y)[Ve]=ke}else Se[ke]=1,pe[Ne]=ke;at.add(ke)}Et&&console.warn("Duplicate headers found and renamed."),J=!0}return{data:B,errors:te,meta:{delimiter:c,linebreak:a,aborted:W,truncated:!!de,cursor:ne+(I||0),renamedHeaders:Y}}}function $e(){v(ue()),B=[],te=[]}},this.abort=function(){W=!0},this.getCharIndex=function(){return g}}function C(d){var c=d.data,a=i[c.workerId],f=!1;if(c.error)a.userError(c.error,c.file);else if(c.results&&c.results.data){var v={abort:function(){f=!0,R(c.workerId,{data:[],errors:[],meta:{aborted:!0}})},pause:M,resume:M};if(K(a.userStep)){for(var _=0;_<c.results.data.length&&(a.userStep({data:c.results.data[_],errors:c.results.errors,meta:c.results.meta},v),!f);_++);delete c.results}else K(a.userChunk)&&(a.userChunk(c.results,v,c.file),delete c.results)}c.finished&&!f&&R(c.workerId,c.results)}function R(d,c){var a=i[d];K(a.userComplete)&&a.userComplete(c),a.terminate(),delete i[d]}function M(){throw new Error("Not implemented.")}function N(d){if(typeof d!="object"||d===null)return d;var c,a=Array.isArray(d)?[]:{};for(c in d)a[c]=N(d[c]);return a}function V(d,c){return function(){d.apply(c,arguments)}}function K(d){return typeof d=="function"}return u.parse=function(d,c){var a=(c=c||{}).dynamicTyping||!1;if(K(a)&&(c.dynamicTypingFunction=a,a={}),c.dynamicTyping=a,c.transform=!!K(c.transform)&&c.transform,c.downloadTimeout!==void 0){var a=parseInt(c.downloadTimeout);if(isNaN(a))throw new Error("Config downloadTimeout value ("+c.downloadTimeout+") not parsable by parseInt(val).");c.downloadTimeout=a}if(!c.worker||!u.WORKERS_SUPPORTED)return a=null,u.NODE_STREAM_INPUT,typeof d=="string"?(d=m(d),a=new(c.download?w:x)(c)):d.readable===!0&&K(d.read)&&K(d.on)?a=new A(c):(s.File&&d instanceof File||d instanceof Object)&&(a=new y(c)),a.stream(d);(a=(()=>{var f;return!!u.WORKERS_SUPPORTED&&(f=(()=>{var v=s.URL||s.webkitURL||null,_=t.toString();return u.BLOB_URL||(u.BLOB_URL=v.createObjectURL(new Blob(["var global = (function() { if (typeof self !== 'undefined') { return self; } if (typeof window !== 'undefined') { return window; } if (typeof global !== 'undefined') { return global; } return {}; })(); global.IS_PAPA_WORKER=true; ","(",_,")();"],{type:"text/javascript"})))})(),(f=new s.Worker(f)).onmessage=C,f.id=l++,i[f.id]=f)})()).userStep=c.step,a.userChunk=c.chunk,a.userComplete=c.complete,a.userError=c.error,c.step=K(c.step),c.chunk=K(c.chunk),c.complete=K(c.complete),c.error=K(c.error),delete c.worker,a.postMessage({input:d,config:c,workerId:a.id})},u.unparse=function(d,c){var a=!1,f=!0,v=",",_=`\r
`,P='"',Y=P+P,J=!1,D=null,G=!1,g=((()=>{if(typeof c=="object"){if(typeof c.delimiter!="string"||u.BAD_DELIMITERS.filter(function(I){return c.delimiter.indexOf(I)!==-1}).length||(v=c.delimiter),typeof c.quotes!="boolean"&&typeof c.quotes!="function"&&!Array.isArray(c.quotes)||(a=c.quotes),typeof c.skipEmptyLines!="boolean"&&typeof c.skipEmptyLines!="string"||(J=c.skipEmptyLines),typeof c.newline=="string"&&(_=c.newline),typeof c.quoteChar=="string"&&(P=c.quoteChar,Y=P+P),typeof c.header=="boolean"&&(f=c.header),Array.isArray(c.columns)){if(c.columns.length===0)throw new Error("Option columns is empty");D=c.columns}c.escapeChar!==void 0&&(Y=c.escapeChar+P),c.escapeFormulae instanceof RegExp?G=c.escapeFormulae:typeof c.escapeFormulae=="boolean"&&c.escapeFormulae&&(G=/^[=+\-@\t\r].*$/)}})(),new RegExp(p(P),"g"));if(typeof d=="string"&&(d=JSON.parse(d)),Array.isArray(d)){if(!d.length)return W(D,d,J);if(Array.isArray(d[0]))return W(null,d,J);if(typeof d[0]=="object")return W(D||Object.keys(d[0]),d,J)}else if(typeof d=="object")return typeof d.data=="string"&&(d.data=JSON.parse(d.data)),Array.isArray(d.data)&&(d.fields||(d.fields=d.meta&&d.meta.fields||D),d.fields||(d.fields=Array.isArray(d.data[0])?d.fields:typeof d.data[0]=="object"?Object.keys(d.data[0]):[]),Array.isArray(d.data[0])||typeof d.data[0]=="object"||(d.data=[d.data])),W(d.fields||[],d.data||[],J);throw new Error("Unable to serialize unrecognized input");function W(I,S,ee){var O="",Q=(typeof I=="string"&&(I=JSON.parse(I)),typeof S=="string"&&(S=JSON.parse(S)),Array.isArray(I)&&0<I.length),le=!Array.isArray(S[0]);if(Q&&f){for(var L=0;L<I.length;L++)0<L&&(O+=v),O+=k(I[L],L);0<S.length&&(O+=_)}for(var B=0;B<S.length;B++){var te=(Q?I:S[B]).length,j=!1,ne=Q?Object.keys(S[B]).length===0:S[B].length===0;if(ee&&!Q&&(j=ee==="greedy"?S[B].join("").trim()==="":S[B].length===1&&(S[B][0]==null||S[B][0].length===0)),ee==="greedy"&&Q){for(var ie=[],se=0;se<te;se++){var X=le?I[se]:se;ie.push(S[B][X])}j=ie.join("").trim()===""}if(!j){for(var U=0;U<te;U++){0<U&&!ne&&(O+=v);var he=Q&&le?I[U]:U;O+=k(S[B][he],U)}B<S.length-1&&(!ee||0<te&&!ne)&&(O+=_)}}return O}function k(I,S){var ee,O,Q;return I==null?"":I.constructor===Date?isNaN(I.getTime())?"":I.toISOString():(Q=!1,ee=I.toString(),G&&typeof I!="number"&&typeof I!="bigint"&&typeof I!="boolean"&&G.test(ee)&&(I=ee="'"+ee,Q=!0),O=ee.replace(g,Y),(Q=Q||a===!0||typeof a=="function"&&a(I,S)||Array.isArray(a)&&a[S]||((le,L)=>{for(var B=0;B<L.length;B++)if(-1<le.indexOf(L[B]))return!0;return!1})(O,u.BAD_DELIMITERS)||-1<O.indexOf(v)||-1<ee.indexOf(P)||O.charAt(0)===" "||O.charAt(O.length-1)===" ")?P+O+P:O)}},u.RECORD_SEP="",u.UNIT_SEP="",u.BYTE_ORDER_MARK="\uFEFF",u.BAD_DELIMITERS=["\r",`
`,'"',u.BYTE_ORDER_MARK],u.WORKERS_SUPPORTED=!r&&!!s.Worker,u.NODE_STREAM_INPUT=1,u.LocalChunkSize=10485760,u.RemoteChunkSize=5242880,u.DefaultDelimiter=",",u.Parser=b,u.ParserHandle=F,u.NetworkStreamer=w,u.FileStreamer=y,u.StringStreamer=x,u.ReadableStreamStreamer=A,o&&(s.onmessage=function(d){d=d.data,u.WORKER_ID===void 0&&d&&(u.WORKER_ID=d.workerId),typeof d.input=="string"?s.postMessage({workerId:u.WORKER_ID,results:u.parse(d.input,d.config),finished:!0}):(s.File&&d.input instanceof File||d.input instanceof Object)&&(d=u.parse(d.input,d.config))&&s.postMessage({workerId:u.WORKER_ID,results:d,finished:!0})}),(w.prototype=Object.create(h.prototype)).constructor=w,(y.prototype=Object.create(h.prototype)).constructor=y,(x.prototype=Object.create(x.prototype)).constructor=x,(A.prototype=Object.create(h.prototype)).constructor=A,u})})(Lt);var hn=Lt.exports;const mn=fn(hn);function ot(n,e){let t=0,s=!1;for(const r of n)r==='"'?s=!s:!s&&r===e&&(t+=1);return t}function nt(n){const e=n.replace(/^\uFEFF/,"").replace(/\r\n/g,`
`).replace(/\r/g,`
`),t=e.split(`
`).find(h=>h.trim().length>0)??"",s=ot(t,"	"),r=ot(t,","),o=ot(t,";"),i=s>0?"	":o>r?";":",",u=mn.parse(e,{delimiter:i,header:!1,skipEmptyLines:"greedy",quoteChar:'"'}).data.map(h=>h.map(w=>(w??"").trim()));return{headers:(u.shift()??[]).map(h=>h.replace(/^\uFEFF/,"").trim()),rows:u,delimiter:i}}function Be(n){return n.toLowerCase().replace(/^\uFEFF/,"").replace(/[\s_]+/g,"-").replace(/[()]/g,"").trim()}function q(n,e){const t=n.map(Be);for(const s of e){const r=t.indexOf(Be(s));if(r>=0)return r}for(const s of e){const r=Be(s),o=t.findIndex(i=>i.includes(r));if(o>=0)return o}return-1}const pn=new Set(["EUR","BRL","SEK","NOK","DKK","PLN","CZK","HUF","TRY","RUB","IDR","VND","CHF"]);function Te(n,e=""){if(typeof n=="number")return n;let t=String(n??"").trim();if(!t)return 0;let s=!1;/^\(.*\)$/.test(t)&&(s=!0,t=t.slice(1,-1)),t=t.replace(/[\s\u00a0\u202f]/g,"").replace(/[₩$€£¥원]/g,""),t.startsWith("-")&&(s=!0,t=t.slice(1)),t.endsWith("-")&&(s=!0,t=t.slice(0,-1));const r=t.includes(","),o=t.includes("."),i=pn.has(e.toUpperCase());r&&o?t.lastIndexOf(",")>t.lastIndexOf(".")?t=t.replace(/\./g,"").replace(",","."):t=t.replace(/,/g,""):r&&!o?/^-?\d{1,3}(,\d{3})+$/.test(t)?t=t.replace(/,/g,""):i?t=t.replace(/\./g,"").replace(",","."):t=t.replace(/,/g,""):!r&&o&&i&&/^-?\d{1,3}(\.\d{3})+$/.test(t)&&(t=t.replace(/\./g,""));const l=Number(t);return Number.isFinite(l)?s?-l:l:0}function De(n){const e=String(n??"").trim();if(!e)return"";let t=/^(\d{4})[-./](\d{1,2})[-./](\d{1,2})/.exec(e);if(t)return it(+t[1],+t[2],+t[3]);if(t=/^(\d{1,2})[-./](\d{1,2})[-./](\d{2,4})/.exec(e),t){let r=+t[3];return r<100&&(r+=2e3),it(r,+t[1],+t[2])}if(t=/^(\d{4})(\d{2})(\d{2})$/.exec(e),t)return it(+t[1],+t[2],+t[3]);const s=new Date(e);return Number.isNaN(s.getTime())?"":s.toISOString().slice(0,10)}function it(n,e,t){return e<1||e>12||t<1||t>31?"":`${n}-${String(e).padStart(2,"0")}-${String(t).padStart(2,"0")}`}function vn(n,e,t){const s=i=>Be(i).replace(/[^a-z0-9]/g,""),r=s(n),o=s(e);return o.includes("currentreserve")||o.includes("previousreserve")?"RESERVE":r==="itemwithheldtax"||o.startsWith("marketplacefacilitatortax")||o.startsWith("marketplacefacilitatorvat")||o.includes("obligatedtaxwithheld")?"TAX_WITHHELD":r==="itemprice"&&(o==="tax"||o==="shippingtax")?"TAX_COLLECTED":r==="costofadvertising"||o.includes("costofadvertising")||o.includes("advertising")?"ADVERTISING":r==="promotion"?"PROMO":r==="fbainventoryreimbursement"?"REIMBURSEMENT":o==="goodwill"||o==="restockingfee"||o.includes("refundreimbursal")?"REFUND_ADJ":r==="itemfees"?o.includes("fbaperunit")||o.includes("fbaweightbased")||o.includes("fbatransportation")||o.includes("fulfillmentfee")||o.includes("shippingchargeback")?"FEE_FBA":o.includes("storage")||o.includes("subscription")||o.includes("servicefee")?"FEE_SERVICE":"FEE_COMMISSION":r==="servicefee"||r==="subscription"||o.includes("storage")||o.includes("subscription")?"FEE_SERVICE":r==="itemprice"?o==="shipping"?"SALES_SHIPPING":o==="principal"?"SALES":o==="tax"||o==="shippingtax"?"TAX_COLLECTED":"SALES":r==="shipmentfees"||r==="orderfees"?"FEE_FBA":"OTHER"}function bn(n,e){const t=[];let s;try{s=nt(n)}catch(y){return{settlements:[],warnings:t,error:`파일을 읽지 못했습니다: ${y.message}`,rowCount:0}}const{headers:r,rows:o}=s,i=r.map(Be);if(i.includes("price-type")||i.includes("item-related-fee-type"))return{settlements:[],warnings:t,error:"구형 Flat File(V1) 형식입니다. 2026-11-11 이후 아마존은 V2(GET_V2_SETTLEMENT_REPORT_DATA_FLAT_FILE_V2)만 지원합니다. 셀러 센트럴 → Finance Report에서 V2 파일을 다시 받아 주세요.",rowCount:o.length};const l={id:q(r,["settlement-id"]),start:q(r,["settlement-start-date"]),end:q(r,["settlement-end-date"]),deposit:q(r,["deposit-date"]),total:q(r,["total-amount"]),currency:q(r,["currency"]),txn:q(r,["transaction-type"]),order:q(r,["order-id"]),adjustment:q(r,["adjustment-id"]),marketplace:q(r,["marketplace-name"]),atype:q(r,["amount-type"]),adesc:q(r,["amount-description"]),amount:q(r,["amount"]),posted:q(r,["posted-date"]),sku:q(r,["sku"]),qty:q(r,["quantity-purchased"]),fulfill:q(r,["fulfillment-id"])};if(l.id<0||l.amount<0)return{settlements:[],warnings:t,error:"정산서 헤더에서 settlement-id / amount 열을 찾지 못했습니다. 아마존 Flat File V2 탭 구분 파일인지 확인해 주세요.",rowCount:o.length};const u=new Map,m=new Map;let h=0;for(const y of o){const x=(y[l.id]??"").trim();if(!x)continue;const A=l.currency>=0?(y[l.currency]||"").trim():"",F=l.atype>=0?y[l.atype]??"":"",p=l.adesc>=0?y[l.adesc]??"":"",b=l.txn>=0?y[l.txn]??"":"",C=l.total>=0?y[l.total]??"":"",R=y[l.amount]??"";if(!R.trim()&&C.trim()){m.set(x,Te(C,A)),u.has(x)||u.set(x,[]);continue}if(!R.trim()&&!F.trim()&&!b.trim())continue;const M=De(l.posted>=0?y[l.posted]:"");M||(h+=1);const N={settlementId:x,start:De(l.start>=0?y[l.start]:""),end:De(l.end>=0?y[l.end]:""),deposit:De(l.deposit>=0?y[l.deposit]:""),currency:A,totalAmount:Te(C,A),transactionType:b,orderId:(l.order>=0?y[l.order]:"").trim(),amountType:F,amountDescription:p,amount:Te(R,A),postedDate:M,sku:(l.sku>=0?y[l.sku]:"").trim(),qty:l.qty>=0&&y[l.qty]?Number(y[l.qty]):null,adjustmentId:(l.adjustment>=0?y[l.adjustment]:"").trim(),fulfillmentId:(l.fulfill>=0?y[l.fulfill]:"").trim(),marketplace:(l.marketplace>=0?y[l.marketplace]:"").trim(),category:vn(F,p),sourceFile:e},V=u.get(x)??[];V.push(N),u.set(x,V)}h>0&&t.push(`게시일(posted-date)을 해석하지 못한 행 ${h}개는 정산기간 종료일로 대체했습니다.`);const w=[];for(const[y,x]of u){if(x.length===0)continue;const A=x[0],F=T(x.reduce((b,C)=>b+C.amount,0)),p=m.has(y)?m.get(y):F;m.has(y)||t.push(`${y}: 합계 행(total-amount)이 없어 상세 행 합계를 정산액으로 사용했습니다.`),Math.abs(F-p)>.02&&t.push(`${y}: 상세 행 합계 ${Ct(F)} ≠ total-amount ${Ct(p)} — 파일이 잘렸거나 행이 누락됐을 수 있습니다.`),x.some(b=>!b.end)&&x.forEach(b=>{b.postedDate||(b.postedDate=b.end||A.end)}),w.push({id:y,start:A.start,end:A.end,deposit:A.deposit,currency:A.currency||x.find(b=>b.currency)?.currency||"",marketplace:A.marketplace||x.find(b=>b.marketplace)?.marketplace||"",totalAmount:p,sumAmount:F,internalDiff:T(F-p),lines:x,sourceFile:e})}return w.sort((y,x)=>(y.deposit||y.end).localeCompare(x.deposit||x.end)),{settlements:w,warnings:t,rowCount:o.length}}function gn(n,e){const t=[];let s;try{s=nt(n)}catch(h){return{orders:[],warnings:t,error:`파일을 읽지 못했습니다: ${h.message}`,rowCount:0}}const{headers:r,rows:o}=s,i={id:q(r,["order-id","주문번호","아마존주문번호","orderid"]),orderDate:q(r,["주문일","주문일자","order-date"]),ship:q(r,["선적일","선적일자","발송일","ship-date","shipped"]),confirm:q(r,["확정일","공급가액확정일","confirm-date"]),currency:q(r,["통화","currency"]),amount:q(r,["판매대금","공급가액","금액","amount","gross"]),channel:q(r,["배송유형","채널","channel","fulfillment"]),evType:q(r,["증빙종류","증빙","evidence"]),evNo:q(r,["증빙번호","신고번호","운송장","evidence-no"]),settle:q(r,["정산-id","정산id","settlement-id"])};if(i.id<0||i.amount<0)return{orders:[],warnings:t,error:"주문 파일에서 order-id / 판매대금 열을 찾지 못했습니다.",rowCount:o.length};i.ship<0&&t.push("선적일 열이 없습니다. 공급시기를 확정할 수 없어 정산 게시일로 대체합니다.");const l=[];for(const h of o){const w=(h[i.id]??"").trim();if(!w)continue;const y=(i.currency>=0?h[i.currency]:"")||"",x=Te(i.amount>=0?h[i.amount]:"",y),A=De(i.ship>=0?h[i.ship]:"");A||t.push(`${w}: 선적일이 비어 있거나 형식이 다릅니다.`),l.push({orderId:w,orderDate:De(i.orderDate>=0?h[i.orderDate]:""),shipDate:A,confirmDate:De(i.confirm>=0?h[i.confirm]:""),currency:y||"USD",grossAmount:x,channel:(i.channel>=0?h[i.channel]:"").trim(),evidenceType:(i.evType>=0?h[i.evType]:"").trim(),evidenceNo:(i.evNo>=0?h[i.evNo]:"").trim(),declaredSettlement:(i.settle>=0?h[i.settle]:"").trim(),sourceFile:e})}const u=new Set,m=new Set;for(const h of l)m.has(h.orderId)&&u.add(h.orderId),m.add(h.orderId);return u.size&&t.push(`주문번호가 중복된 행 ${u.size}건이 있습니다(합산 위험).`),{orders:l,warnings:t,rowCount:o.length}}function wn(n,e){const t=[];let s;try{s=nt(n)}catch(u){return{bank:[],warnings:t,error:`파일을 읽지 못했습니다: ${u.message}`,rowCount:0}}const{headers:r,rows:o}=s,i={date:q(r,["입금일","거래일시","거래일자","거래일","date"]),currency:q(r,["통화","currency"]),fx:q(r,["외화금액","외화","fx","amount-fx"]),krw:q(r,["원화입금액","입금액","원화","krw","amount-krw"]),memo:q(r,["적요","내용","memo","description"]),rate:q(r,["적용환율","송금환율","환율","rate"])};if(i.date<0||i.krw<0)return{bank:[],warnings:t,error:"통장 파일에서 입금일 / 원화입금액(입금액) 열을 찾지 못했습니다.",rowCount:o.length};const l=[];for(const[u,m]of o.entries()){const h=De(i.date>=0?m[i.date]:"");if(!h)continue;const w=((i.currency>=0?m[i.currency]:"")||"KRW").trim().toUpperCase(),y=Te(m[i.krw],"KRW"),x=i.fx>=0?m[i.fx]:"",A=x===""||x===void 0?0:Te(x,w);!y&&!A&&!(i.memo>=0&&m[i.memo])||l.push({id:`b${u+1}`,date:h,currency:w,fxAmount:A,krwAmount:y,memo:(i.memo>=0?m[i.memo]:"").trim(),sourceFile:e})}return{bank:l,warnings:t,rowCount:o.length}}function yn(n,e){const t=[];let s;try{s=nt(n)}catch(u){return{rates:[],warnings:t,error:`파일을 읽지 못했습니다: ${u.message}`}}const{headers:r,rows:o}=s,i={currency:q(r,["통화","currency"]),date:q(r,["일자","날짜","date"]),rate:q(r,["기준환율","환율","rate"]),source:q(r,["출처","source"])};if(i.currency<0||i.date<0||i.rate<0)return{rates:[],warnings:t,error:"환율 파일은 통화 / 일자 / 기준환율 열이 필요합니다."};const l=[];for(const u of o){const m=(u[i.currency]||"").trim().toUpperCase(),h=De(u[i.date]),w=Te(u[i.rate],"KRW");!m||!h||!w||l.push({currency:m,date:h,rate:w,source:(i.source>=0?u[i.source]:"").trim()||e})}return l.sort((u,m)=>u.currency.localeCompare(m.currency)||u.date.localeCompare(m.date)),l.length||t.push("유효한 환율 행이 없습니다."),{rates:l,warnings:t}}function $n(n){const t=(n.replace(/^\uFEFF/,"").split(/\r?\n/).find(s=>s.trim())??"").split(/\t|,|;/).map(Be);return t.includes("settlement-id")||t.includes("price-type")||t.includes("item-related-fee-type")?"settlement":t.some(s=>s==="기준환율"||s==="rate")?"rates":t.some(s=>s==="원화입금액"||s==="입금액"||s==="입금일")?"bank":t.includes("order-id")||t.includes("주문번호")?"orders":"unknown"}function T(n){return Math.round((n+Number.EPSILON)*100)/100}function Ct(n,e=2){return n.toLocaleString("ko-KR",{minimumFractionDigits:e,maximumFractionDigits:e})}function gt(n){const e=new Map;for(const t of n){const s=e.get(t.currency)??[];s.push(t),e.set(t.currency,s)}for(const t of e.values())t.sort((s,r)=>s.date.localeCompare(r.date));return e}function Ke(n,e,t){const s=n.get(e.toUpperCase());if(!s||!s.length)return{rate:null,usedDate:"",exact:!1,fallbackDays:0};if(!t){const u=s[s.length-1];return{rate:u.rate,usedDate:u.date,exact:!1,fallbackDays:0}}const r=s.find(u=>u.date===t);if(r)return{rate:r.rate,usedDate:t,exact:!0,fallbackDays:0};let o,i;for(const u of s)u.date<t?o=u:i||(i=u);const l=(u,m)=>Math.abs(Math.round((Date.parse(u)-Date.parse(m))/864e5));return o&&(!i||l(o.date,t)<=l(i.date,t)||l(o.date,t)<=7)?{rate:o.rate,usedDate:o.date,exact:!1,fallbackDays:l(o.date,t)}:i?{rate:i.rate,usedDate:i.date,exact:!1,fallbackDays:l(i.date,t)}:{rate:null,usedDate:"",exact:!1,fallbackDays:0}}function Pe(n){return n?n.slice(0,7):"미상"}function At(n){if(!/^\d{4}-\d{2}$/.test(n))return"";const[e,t]=n.split("-").map(Number);return new Date(Date.UTC(e,t,0)).toISOString().slice(0,10)}function Nt(n,e){if(!n||!e)return 0;let t=new Date(n+"T00:00:00Z").getTime();const s=new Date(e+"T00:00:00Z").getTime();if(s<=t)return 0;let r=0;for(;t<s;){t+=864e5;const o=new Date(t).getUTCDay();o!==0&&o!==6&&(r+=1)}return r}function Ye(n,e){return e.supplyBasis==="confirm"&&n.confirmDate?{date:n.confirmDate,basis:"확정일"}:n.shipDate?{date:n.shipDate,basis:"선적일"}:n.confirmDate?{date:n.confirmDate,basis:"확정일"}:n.orderDate?{date:n.orderDate,basis:"확정일"}:{date:"",basis:"정산 게시일(대체)"}}function kn(){return{sales:0,shipping:0,promo:0,refundAdj:0,commission:0,fba:0,service:0,advertising:0,reserve:0,taxCollected:0,taxWithheld:0,reimbursement:0,other:0,total:0,declaredTotal:0,diff:0}}function xn(n){const e=kn();for(const t of n.lines)switch(t.category){case"SALES":e.sales+=t.amount;break;case"SALES_SHIPPING":e.shipping+=t.amount;break;case"PROMO":e.promo+=t.amount;break;case"REFUND_ADJ":e.refundAdj+=t.amount;break;case"FEE_COMMISSION":e.commission+=t.amount;break;case"FEE_FBA":e.fba+=t.amount;break;case"FEE_SERVICE":e.service+=t.amount;break;case"ADVERTISING":e.advertising+=t.amount;break;case"RESERVE":e.reserve+=t.amount;break;case"TAX_COLLECTED":e.taxCollected+=t.amount;break;case"TAX_WITHHELD":e.taxWithheld+=t.amount;break;case"REIMBURSEMENT":e.reimbursement+=t.amount;break;default:e.other+=t.amount}return e.total=T(e.sales+e.shipping+e.promo+e.refundAdj+e.commission+e.fba+e.service+e.advertising+e.reserve+e.taxCollected+e.taxWithheld+e.reimbursement+e.other),e.declaredTotal=n.totalAmount,e.diff=T(e.total-n.totalAmount),e}function Sn(n,e){const t=gt(n.rates),s=Array.from(new Set([...n.settlements.map(a=>a.currency),...n.orders.map(a=>a.currency),...n.bank.map(a=>a.currency)].filter(Boolean))).sort(),r=new Map;for(const a of n.orders)r.has(a.orderId)||r.set(a.orderId,a);const o=new Map,i=new Map;for(const a of n.settlements){const f=new Set;for(const v of a.lines)v.orderId&&f.add(v.orderId);i.set(a.id,f);for(const v of f)o.has(v)||o.set(v,a)}const l=[];for(const a of n.orders){const{date:f,basis:v}=Ye(a,e),_=Ke(t,a.currency,f),P=o.get(a.orderId),Y=!!a.evidenceType&&!/없음|미비|none|n\/a/i.test(a.evidenceType)&&!!a.evidenceNo,J=!a.evidenceType||/없음|미비|none|n\/a/i.test(a.evidenceType)?"증빙 없음":a.evidenceNo?"":`${a.evidenceType} 번호 없음`;l.push({order:a,effectiveDate:f,basis:v,rate:_,salesFx:a.grossAmount,salesKrw:_.rate?T(a.grossAmount*_.rate):0,settlement:P,inSettlement:!!P,evidenceOk:Y,evidenceNote:J,isProxy:!1})}const u=[],m=new Map,h=[];for(const a of n.settlements){const f=xn(a);let v=0,_=0,P=0;const Y=new Set,J=new Set,D=new Map;for(const g of a.lines){const W=g.category==="FEE_COMMISSION"||g.category==="FEE_FBA"||g.category==="FEE_SERVICE"||g.category==="ADVERTISING"||g.category==="OTHER"||g.category==="REFUND_ADJ",k=g.category==="SALES"||g.category==="SALES_SHIPPING"||g.category==="PROMO",I=g.orderId?r.get(g.orderId):void 0,S=I?Ye(I,e).date:"",ee=k?g.transactionType.toLowerCase()==="refund"?g.postedDate:S||g.postedDate:g.postedDate,O=g.currency||a.currency,Q=Ke(t,O,ee),le=Q.rate?T(g.amount*Q.rate):0;if(k&&(v+=le),W&&(_+=-le),g.category==="REIMBURSEMENT"&&(_-=le),g.category==="RESERVE"&&(P+=-le),g.category==="OTHER"){const L=`${g.amountType||"?"} / ${g.amountDescription||"?"}`,B=D.get(L)??{count:0,amount:0};B.count+=1,B.amount+=g.amount,D.set(L,B);const te=m.get(L)??{count:0,amount:0};te.count+=1,te.amount+=g.amount,m.set(L,te)}g.orderId&&(J.add(g.orderId),I||(Y.add(g.orderId),h.push(g.orderId)))}const G=J.size;u.push({settlement:a,bridge:f,salesSupplyKrw:T(v),feesKrw:T(_),reserveKrw:T(P),accsKrw:0,fxKrw:0,orderCount:G,missingOrderRefs:Array.from(Y).slice(0,100),unmapped:Array.from(D,([g,W])=>({key:g,count:W.count,amount:T(W.amount)}))})}const w=new Set,y=[],x=new Map(u.map(a=>[a.settlement.id,a]));for(const a of u){const f=a.settlement,v=Math.abs(f.totalAmount),_=f.currency.toUpperCase();let P,Y=Number.POSITIVE_INFINITY;for(const D of n.bank){if(w.has(D.id)||D.currency.toUpperCase()!==_)continue;const G=Nt(f.deposit,D.date),g=(Date.parse(D.date)-Date.parse(f.deposit))/864e5;if(g<-3||g>12)continue;const W=v>0?Math.abs(Math.abs(D.fxAmount)-v)/v:1;if(W>.02)continue;const k=D.memo&&(D.memo.includes(f.id)||f.id.endsWith(D.memo.slice(-6))),I=W*1e3+G*.1+(k?-50:0);I<Y&&(Y=I,P=D)}if(!P){y.push({bank:{id:"",date:"",currency:_,fxAmount:0,krwAmount:0,memo:"",sourceFile:""},fxDiff:0,krwAtReference:0,totalDiff:0,impliedRate:null,accsFeeKrw:0,fxEffectKrw:0,quantityEffectKrw:0,unexplainedKrw:0,daysLate:null,confidence:"미매칭"});continue}w.add(P.id);const J=En(f,P,e,t);y.push(J),a.bank=J,a.accsKrw=J.accsFeeKrw,a.fxKrw=T(a.salesSupplyKrw-a.feesKrw-a.reserveKrw-J.bank.krwAmount-J.accsFeeKrw)}for(const a of u)(!a.bank||a.bank.confidence==="미매칭")&&(a.fxKrw=T(a.salesSupplyKrw-a.feesKrw-a.reserveKrw));const A=n.bank.filter(a=>!w.has(a.id)&&a.currency!=="KRW"&&Math.abs(a.fxAmount)>0),F=new Map,p=a=>{let f=F.get(a);return f||(f={month:a,orders:0,salesFxByCurrency:{},salesKrw:0,salesFx:0,commissionKrw:0,fbaKrw:0,serviceKrw:0,adKrw:0,otherKrw:0,refundKrw:0,payoutKrw:0,fxKrw:0,reserveKrw:0,netKrw:0,missingEvidence:0,proxyOrders:0},F.set(a,f)),f};for(const a of u)for(const f of a.settlement.lines){const v=f.category==="SALES"||f.category==="SALES_SHIPPING"||f.category==="PROMO",_=f.category==="FEE_COMMISSION"||f.category==="FEE_FBA"||f.category==="FEE_SERVICE"||f.category==="ADVERTISING"||f.category==="OTHER"||f.category==="REFUND_ADJ",P=f.orderId?r.get(f.orderId):void 0,Y=P?Ye(P,e).date:"",J=f.transactionType.toLowerCase()==="refund",D=J?f.postedDate:Y||f.postedDate,G=(f.currency||a.settlement.currency).toUpperCase();if(v){const g=Ke(t,G,D),W=g.rate?f.amount*g.rate:0,k=p(Pe(D));k.salesKrw+=W,k.salesFxByCurrency[G]=T((k.salesFxByCurrency[G]??0)+f.amount),J?k.refundKrw+=W:!P&&f.category==="SALES"&&(k.orders+=1)}if(_){const g=Ke(t,G,f.postedDate),W=g.rate?-f.amount*g.rate:0,k=p(Pe(f.postedDate));f.category==="FEE_COMMISSION"?k.commissionKrw+=W:f.category==="FEE_FBA"?k.fbaKrw+=W:f.category==="FEE_SERVICE"?k.serviceKrw+=W:f.category==="ADVERTISING"?k.adKrw+=W:k.otherKrw+=W}}for(const a of l){const f=Pe(a.effectiveDate||a.order.orderDate);if(p(f),a.inSettlement)continue;const v=p(f);v.salesKrw+=a.salesKrw;const _=a.order.currency.toUpperCase();v.salesFxByCurrency[_]=T((v.salesFxByCurrency[_]??0)+a.salesFx),v.orders+=1,a.effectiveDate||(v.proxyOrders+=1),a.evidenceOk||(v.missingEvidence+=1)}for(const a of l){if(!a.inSettlement)continue;const f=p(Pe(a.effectiveDate||a.order.orderDate));f.orders+=1,a.effectiveDate||(f.proxyOrders+=1),a.evidenceOk||(f.missingEvidence+=1)}for(const a of y){if(a.confidence==="미매칭")continue;const f=p(Pe(a.bank.date));f.payoutKrw+=a.bank.krwAmount,f.fxKrw+=x.get(a.settlement?.id??"")?.fxKrw??0}for(const a of u){const f=Pe(a.settlement.deposit||a.settlement.end);p(f).reserveKrw+=a.reserveKrw}for(const a of F.values()){a.salesKrw=T(a.salesKrw),a.commissionKrw=T(a.commissionKrw),a.fbaKrw=T(a.fbaKrw),a.serviceKrw=T(a.serviceKrw),a.adKrw=T(a.adKrw),a.otherKrw=T(a.otherKrw),a.refundKrw=T(a.refundKrw),a.payoutKrw=T(a.payoutKrw),a.fxKrw=T(a.fxKrw),a.reserveKrw=T(a.reserveKrw),a.netKrw=T(a.salesKrw-a.commissionKrw-a.fbaKrw-a.serviceKrw-a.adKrw-a.otherKrw+a.fxKrw);const f=Object.values(a.salesFxByCurrency);a.salesFx=T(f.reduce((v,_)=>v+_,0))}const b=[];for(const a of n.settlements)Math.abs(a.internalDiff)>.02&&b.push({level:"high",scope:"정산",ref:a.id,title:"정산서 합계 불일치",detail:`상세 행 합계 ${a.sumAmount.toLocaleString()} ≠ total-amount ${a.totalAmount.toLocaleString()} (${a.currency}). 파일 누락·절단 여부를 확인하세요.`});for(const a of l)a.order.shipDate||b.push({level:"high",scope:"주문",ref:a.order.orderId,title:"공급시기(선적일) 없음",detail:"영세율 매출을 어느 과세기간에 신고할지 정할 수 없습니다. 수출신고필증·운송장의 선적일을 채워 주세요.",amountKrw:a.salesKrw}),a.evidenceOk||b.push({level:"high",scope:"주문",ref:a.order.orderId,title:`영세율 증빙 ${a.evidenceNote||"누락"}`,detail:`배송 ${a.order.channel||"-"} · 선적일 ${a.order.shipDate||"-"} · 증빙 ${a.order.evidenceType||"없음"}. 수출신고필증/소포수령증/특송 신고자료 중 하나가 필요합니다(부가세법 시행령 §101).`,amountKrw:a.salesKrw}),a.rate.rate||b.push({level:"mid",scope:"환율",ref:a.order.orderId,title:"공급시기 기준환율 없음",detail:`${a.order.currency} ${a.effectiveDate||"날짜 미상"} 기준환율이 환율표에 없어 원화 환산액이 0으로 계산됩니다. 환율표를 보완하세요.`,amountKrw:0}),a.order.declaredSettlement&&a.settlement&&a.order.declaredSettlement!==a.settlement.id&&b.push({level:"low",scope:"주문",ref:a.order.orderId,title:"주문서의 정산ID와 실제 정산서 불일치",detail:`주문서 ${a.order.declaredSettlement} / 정산서 ${a.settlement.id}`});const C=Array.from(new Set(h));for(const a of C.slice(0,30))b.push({level:"mid",scope:"정산",ref:a,title:"정산서에만 있고 주문·선적 파일에 없는 주문",detail:"선적일과 수출증빙을 확인할 수 없습니다. 주문·선적 파일에 추가하거나, 정산 게시일을 공급시기로 사용했는지 확인하세요."});for(const a of A)b.push({level:"mid",scope:"통장",ref:`${a.date} ${a.memo||a.id}`,title:"통장 입금 매칭 실패",detail:`${a.currency} ${a.fxAmount.toLocaleString()} / ${a.krwAmount.toLocaleString()}원 — 대응하는 정산서가 없습니다. 정산서 누락 또는 다른 계좌 입금인지 확인하세요.`,amountKrw:a.krwAmount});for(const a of u)a.bank&&a.bank.confidence!=="미매칭"&&(a.bank.daysLate??0)>5&&b.push({level:"low",scope:"통장",ref:a.settlement.id,title:`입금 지연 ${a.bank.daysLate}영업일`,detail:`정산 송금일 ${a.settlement.deposit} → 통장 입금일 ${a.bank.bank.date}. 아마존 안내는 최대 5영업일입니다.`}),(!a.bank||a.bank.confidence==="미매칭")&&b.push({level:"low",scope:"통장",ref:a.settlement.id,title:"정산서에 대응하는 통장 입금 없음",detail:`${a.settlement.currency} ${a.settlement.totalAmount.toLocaleString()} (송금일 ${a.settlement.deposit}). 통장 파일 기간이 겹치는지 확인하세요.`}),a.bank&&a.bank.confidence!=="미매칭"&&Math.abs(a.bank.unexplainedKrw)>500&&b.push({level:"mid",scope:"통장",ref:a.settlement.id,title:"통장 차이 중 설명되지 않는 금액",detail:`환율·ACCS 수수료·수량차로 설명되지 않는 ${Math.round(a.bank.unexplainedKrw).toLocaleString()}원. 은행 수수료·중개수수료·반올림을 확인하세요.`,amountKrw:a.bank.unexplainedKrw});for(const[a,f]of m)b.push({level:"mid",scope:"정산",ref:a,title:"분류되지 않은 정산 항목",detail:`amount-type / amount-description 조합 "${a}" ${f.count}행 (${f.amount.toLocaleString()}). 임의로 '기타'에 넣지 말고 계정 매핑을 추가하세요.`});const R=(a,f)=>T(a.reduce((v,_)=>v+f(_),0)),M={};for(const a of F.values())for(const[f,v]of Object.entries(a.salesFxByCurrency))M[f]=T((M[f]??0)+v);const N={};for(const a of y){if(a.confidence==="미매칭")continue;const f=a.bank.currency;N[f]=T((N[f]??0)+Math.abs(a.bank.fxAmount))}const V=T(l.filter(a=>!a.inSettlement).reduce((a,f)=>a+f.salesKrw,0)+u.reduce((a,f)=>a+(f.bank?.confidence==="미매칭"?f.salesSupplyKrw-f.feesKrw-f.reserveKrw:0),0)),K={salesKrw:R(Array.from(F.values()),a=>a.salesKrw),salesByCurrency:M,payoutKrw:R(Array.from(F.values()),a=>a.payoutKrw),payoutByCurrency:N,bankKrw:T(n.bank.filter(a=>a.currency!=="KRW").reduce((a,f)=>a+f.krwAmount,0)),feeKrw:R(Array.from(F.values()),a=>a.commissionKrw+a.fbaKrw+a.serviceKrw+a.otherKrw),adKrw:R(Array.from(F.values()),a=>a.adKrw),reserveKrw:R(u,a=>a.reserveKrw),fxKrw:R(u,a=>a.fxKrw),unsoldKrw:V,unmatchedBankKrw:T(A.reduce((a,f)=>a+f.krwAmount,0)),missingEvidence:l.filter(a=>!a.evidenceOk).length,orderCount:l.length,unmatchedBankCount:A.length},d=Array.from(F.values()).sort((a,f)=>a.month.localeCompare(f.month)),c=b.sort((a,f)=>{const v={high:0,mid:1,low:2};return v[a.level]-v[f.level]||(f.amountKrw??0)-(a.amountKrw??0)});return{data:n,settings:e,orders:l,settlements:u,bank:y,months:d,issues:c,unmapped:Array.from(m,([a,f])=>({key:a,count:f.count,amount:T(f.amount)})).sort((a,f)=>Math.abs(f.amount)-Math.abs(a.amount)),totals:K,currencies:s,generatedAt:new Date().toISOString()}}function En(n,e,t,s){const r=n.currency.toUpperCase(),o=Math.abs(n.totalAmount),i=Math.abs(e.fxAmount),l=Math.abs(e.krwAmount),u=(r==="JPY"?t.accsPctJpy:r==="USD"?t.accsPctUsd:t.accsPctOther)/100,h=Ke(s,r,e.date).rate,w=i>0?l/(i*(1-u)):null,y=h?T(o*h):0,x=T(l-y),A=h?T((o-i)*h):0,F=h&&w?T(i*(h-w)):0,p=w?Math.round(i*u*w):0,b=-F,C=-A,R=T(x-(b+C-p)),M=Nt(n.deposit,e.date),N=o>0?Math.abs(i-o)/o:1,V=!!e.memo&&(e.memo.includes(n.id)||n.id.endsWith(e.memo.slice(-6))),K=N<.001?"정확":V?"금액일치":"추정";return{bank:e,settlement:n,fxDiff:T(i-o),krwAtReference:y,totalDiff:x,impliedRate:w,accsFeeKrw:p,fxEffectKrw:b,quantityEffectKrw:C,unexplainedKrw:R,daysLate:M,confidence:N<.02?K:"추정"}}var me=Uint8Array,be=Uint16Array,wt=Int32Array,yt=new me([0,0,0,0,0,0,0,0,1,1,1,1,2,2,2,2,3,3,3,3,4,4,4,4,5,5,5,5,0,0,0,0]),$t=new me([0,0,0,0,1,1,2,2,3,3,4,4,5,5,6,6,7,7,8,8,9,9,10,10,11,11,12,12,13,13,0,0]),Ft=new me([16,17,18,0,8,7,9,6,10,5,11,4,12,3,13,2,14,1,15]),Pt=function(n,e){for(var t=new be(31),s=0;s<31;++s)t[s]=e+=1<<n[s-1];for(var r=new wt(t[30]),s=1;s<30;++s)for(var o=t[s];o<t[s+1];++o)r[o]=o-t[s]<<5|s;return{b:t,r}},Bt=Pt(yt,2),_n=Bt.b,ft=Bt.r;_n[28]=258,ft[258]=28;var Dn=Pt($t,0),Kt=Dn.r,ht=new be(32768);for(var re=0;re<32768;++re){var Ae=(re&43690)>>1|(re&21845)<<1;Ae=(Ae&52428)>>2|(Ae&13107)<<2,Ae=(Ae&61680)>>4|(Ae&3855)<<4,ht[re]=((Ae&65280)>>8|(Ae&255)<<8)>>1}var He=function(n,e,t){for(var s=n.length,r=0,o=new be(e);r<s;++r)n[r]&&++o[n[r]-1];var i=new be(e);for(r=1;r<e;++r)i[r]=i[r-1]+o[r-1]<<1;var l;if(t){l=new be(1<<e);var u=15-e;for(r=0;r<s;++r)if(n[r])for(var m=r<<4|n[r],h=e-n[r],w=i[n[r]-1]++<<h,y=w|(1<<h)-1;w<=y;++w)l[ht[w]>>u]=m}else for(l=new be(s),r=0;r<s;++r)n[r]&&(l[r]=ht[i[n[r]-1]++]>>15-n[r]);return l},Re=new me(288);for(var re=0;re<144;++re)Re[re]=8;for(var re=144;re<256;++re)Re[re]=9;for(var re=256;re<280;++re)Re[re]=7;for(var re=280;re<288;++re)Re[re]=8;var Qe=new me(32);for(var re=0;re<32;++re)Qe[re]=5;var Cn=He(Re,9,0),An=He(Qe,5,0),jt=function(n){return(n+7)/8|0},Ut=function(n,e,t){return(t==null||t>n.length)&&(t=n.length),new me(n.subarray(e,t))},Fn=["unexpected EOF","invalid block type","invalid length/literal","invalid distance","stream finished","no stream handler",,"no callback","invalid UTF-8 data","extra field too long","date not in range 1980-2099","filename too long","stream finishing","invalid zip data"],st=function(n,e,t){var s=new Error(e||Fn[n]);if(s.code=n,Error.captureStackTrace&&Error.captureStackTrace(s,st),!t)throw s;return s},Ee=function(n,e,t){t<<=e&7;var s=e/8|0;n[s]|=t,n[s+1]|=t>>8},ze=function(n,e,t){t<<=e&7;var s=e/8|0;n[s]|=t,n[s+1]|=t>>8,n[s+2]|=t>>16},lt=function(n,e){for(var t=[],s=0;s<n.length;++s)n[s]&&t.push({s,f:n[s]});var r=t.length,o=t.slice();if(!r)return{t:zt,l:0};if(r==1){var i=new me(t[0].s+1);return i[t[0].s]=1,{t:i,l:1}}t.sort(function(N,V){return N.f-V.f}),t.push({s:-1,f:25001});var l=t[0],u=t[1],m=0,h=1,w=2;for(t[0]={s:-1,f:l.f+u.f,l,r:u};h!=r-1;)l=t[t[m].f<t[w].f?m++:w++],u=t[m!=h&&t[m].f<t[w].f?m++:w++],t[h++]={s:-1,f:l.f+u.f,l,r:u};for(var y=o[0].s,s=1;s<r;++s)o[s].s>y&&(y=o[s].s);var x=new be(y+1),A=mt(t[h-1],x,0);if(A>e){var s=0,F=0,p=A-e,b=1<<p;for(o.sort(function(V,K){return x[K.s]-x[V.s]||V.f-K.f});s<r;++s){var C=o[s].s;if(x[C]>e)F+=b-(1<<A-x[C]),x[C]=e;else break}for(F>>=p;F>0;){var R=o[s].s;x[R]<e?F-=1<<e-x[R]++-1:++s}for(;s>=0&&F;--s){var M=o[s].s;x[M]==e&&(--x[M],++F)}A=e}return{t:new me(x),l:A}},mt=function(n,e,t){return n.s==-1?Math.max(mt(n.l,e,t+1),mt(n.r,e,t+1)):e[n.s]=t},It=function(n){for(var e=n.length;e&&!n[--e];);for(var t=new be(++e),s=0,r=n[0],o=1,i=function(u){t[s++]=u},l=1;l<=e;++l)if(n[l]==r&&l!=e)++o;else{if(!r&&o>2){for(;o>138;o-=138)i(32754);o>2&&(i(o>10?o-11<<5|28690:o-3<<5|12305),o=0)}else if(o>3){for(i(r),--o;o>6;o-=6)i(8304);o>2&&(i(o-3<<5|8208),o=0)}for(;o--;)i(r);o=1,r=n[l]}return{c:t.subarray(0,s),n:e}},qe=function(n,e){for(var t=0,s=0;s<e.length;++s)t+=n[s]*e[s];return t},Vt=function(n,e,t){var s=t.length,r=jt(e+2);n[r]=s&255,n[r+1]=s>>8,n[r+2]=n[r]^255,n[r+3]=n[r+1]^255;for(var o=0;o<s;++o)n[r+o+4]=t[o];return(r+4+s)*8},Tt=function(n,e,t,s,r,o,i,l,u,m,h){Ee(e,h++,t),++r[256];for(var w=lt(r,15),y=w.t,x=w.l,A=lt(o,15),F=A.t,p=A.l,b=It(y),C=b.c,R=b.n,M=It(F),N=M.c,V=M.n,K=new be(19),d=0;d<C.length;++d)++K[C[d]&31];for(var d=0;d<N.length;++d)++K[N[d]&31];for(var c=lt(K,7),a=c.t,f=c.l,v=19;v>4&&!a[Ft[v-1]];--v);var _=m+5<<3,P=qe(r,Re)+qe(o,Qe)+i,Y=qe(r,y)+qe(o,F)+i+14+3*v+qe(K,a)+2*K[16]+3*K[17]+7*K[18];if(u>=0&&_<=P&&_<=Y)return Vt(e,h,n.subarray(u,u+m));var J,D,G,g;if(Ee(e,h,1+(Y<P)),h+=2,Y<P){J=He(y,x,0),D=y,G=He(F,p,0),g=F;var W=He(a,f,0);Ee(e,h,R-257),Ee(e,h+5,V-1),Ee(e,h+10,v-4),h+=14;for(var d=0;d<v;++d)Ee(e,h+3*d,a[Ft[d]]);h+=3*v;for(var k=[C,N],I=0;I<2;++I)for(var S=k[I],d=0;d<S.length;++d){var ee=S[d]&31;Ee(e,h,W[ee]),h+=a[ee],ee>15&&(Ee(e,h,S[d]>>5&127),h+=S[d]>>12)}}else J=Cn,D=Re,G=An,g=Qe;for(var d=0;d<l;++d){var O=s[d];if(O>255){var ee=O>>18&31;ze(e,h,J[ee+257]),h+=D[ee+257],ee>7&&(Ee(e,h,O>>23&31),h+=yt[ee]);var Q=O&31;ze(e,h,G[Q]),h+=g[Q],Q>3&&(ze(e,h,O>>5&8191),h+=$t[Q])}else ze(e,h,J[O]),h+=D[O]}return ze(e,h,J[256]),h+D[256]},Kn=new wt([65540,131080,131088,131104,262176,1048704,1048832,2114560,2117632]),zt=new me(0),In=function(n,e,t,s,r,o){var i=o.z||n.length,l=new me(s+i+5*(1+Math.ceil(i/7e3))+r),u=l.subarray(s,l.length-r),m=o.l,h=(o.r||0)&7;if(e){h&&(u[0]=o.r>>3);for(var w=Kn[e-1],y=w>>13,x=w&8191,A=(1<<t)-1,F=o.p||new be(32768),p=o.h||new be(A+1),b=Math.ceil(t/3),C=2*b,R=function(se){return(n[se]^n[se+1]<<b^n[se+2]<<C)&A},M=new wt(25e3),N=new be(288),V=new be(32),K=0,d=0,c=o.i||0,a=0,f=o.w||0,v=0;c+2<i;++c){var _=R(c),P=c&32767,Y=p[_];if(F[P]=Y,p[_]=P,f<=c){var J=i-c;if((K>7e3||a>24576)&&(J>423||!m)){h=Tt(n,u,0,M,N,V,d,a,v,c-v,h),a=K=d=0,v=c;for(var D=0;D<286;++D)N[D]=0;for(var D=0;D<30;++D)V[D]=0}var G=2,g=0,W=x,k=P-Y&32767;if(J>2&&_==R(c-k))for(var I=Math.min(y,J)-1,S=Math.min(32767,c),ee=Math.min(258,J);k<=S&&--W&&P!=Y;){if(n[c+G]==n[c+G-k]){for(var O=0;O<ee&&n[c+O]==n[c+O-k];++O);if(O>G){if(G=O,g=k,O>I)break;for(var Q=Math.min(k,O-2),le=0,D=0;D<Q;++D){var L=c-k+D&32767,B=F[L],te=L-B&32767;te>le&&(le=te,Y=L)}}}P=Y,Y=F[P],k+=P-Y&32767}if(g){M[a++]=268435456|ft[G]<<18|Kt[g];var j=ft[G]&31,ne=Kt[g]&31;d+=yt[j]+$t[ne],++N[257+j],++V[ne],f=c+G,++K}else M[a++]=n[c],++N[n[c]]}}for(c=Math.max(c,f);c<i;++c)M[a++]=n[c],++N[n[c]];h=Tt(n,u,m,M,N,V,d,a,v,c-v,h),m||(o.r=h&7|u[h/8|0]<<3,h-=7,o.h=p,o.p=F,o.i=c,o.w=f)}else{for(var c=o.w||0;c<i+m;c+=65535){var ie=c+65535;ie>=i&&(u[h/8|0]=m,ie=i),h=Vt(u,h+1,n.subarray(c,ie))}o.i=i}return Ut(l,0,s+jt(h)+r)},Tn=function(){for(var n=new Int32Array(256),e=0;e<256;++e){for(var t=e,s=9;--s;)t=(t&1&&-306674912)^t>>>1;n[e]=t}return n}(),Rn=function(){var n=-1;return{p:function(e){for(var t=n,s=0;s<e.length;++s)t=Tn[t&255^e[s]]^t>>>8;n=t},d:function(){return~n}}},Mn=function(n,e,t,s,r){if(!r&&(r={l:1},e.dictionary)){var o=e.dictionary.subarray(-32768),i=new me(o.length+n.length);i.set(o),i.set(n,o.length),n=i,r.w=o.length}return In(n,e.level==null?6:e.level,e.mem==null?r.l?Math.ceil(Math.max(8,Math.min(13,Math.log(n.length)))*1.5):20:12+e.mem,t,s,r)},qt=function(n,e){var t={};for(var s in n)t[s]=n[s];for(var s in e)t[s]=e[s];return t},fe=function(n,e,t){for(;t;++e)n[e]=t,t>>>=8};function On(n,e){return Mn(n,e||{},0,0)}var Ht=function(n,e,t,s){for(var r in n){var o=n[r],i=e+r,l=s;Array.isArray(o)&&(l=qt(s,o[1]),o=o[0]),ArrayBuffer.isView(o)?t[i]=[o,l]:(t[i+="/"]=[new me(0),l],Ht(o,i,t,s))}},Rt=typeof TextEncoder<"u"&&new TextEncoder,Ln=typeof TextDecoder<"u"&&new TextDecoder,Nn=0;try{Ln.decode(zt,{stream:!0}),Nn=1}catch{}function Fe(n,e){var t;if(Rt)return Rt.encode(n);for(var s=n.length,r=new me(n.length+(n.length>>1)),o=0,i=function(m){r[o++]=m},t=0;t<s;++t){if(o+5>r.length){var l=new me(o+8+(s-t<<1));l.set(r),r=l}var u=n.charCodeAt(t);u<128||e?i(u):u<2048?(i(192|u>>6),i(128|u&63)):u>55295&&u<57344?(u=65536+(u&1047552)|n.charCodeAt(++t)&1023,i(240|u>>18),i(128|u>>12&63),i(128|u>>6&63),i(128|u&63)):(i(224|u>>12),i(128|u>>6&63),i(128|u&63))}return Ut(r,0,o)}var pt=function(n){var e=0;if(n)for(var t in n){var s=n[t].length;s>65535&&st(9),e+=s+4}return e},Mt=function(n,e,t,s,r,o,i,l){var u=s.length,m=t.extra,h=l&&l.length,w=pt(m);fe(n,e,i!=null?33639248:67324752),e+=4,i!=null&&(n[e++]=20,n[e++]=t.os),n[e]=20,e+=2,n[e++]=t.flag<<1|(o<0&&8),n[e++]=r&&8,n[e++]=t.compression&255,n[e++]=t.compression>>8;var y=new Date(t.mtime==null?Date.now():t.mtime),x=y.getFullYear()-1980;if((x<0||x>119)&&st(10),fe(n,e,x<<25|y.getMonth()+1<<21|y.getDate()<<16|y.getHours()<<11|y.getMinutes()<<5|y.getSeconds()>>1),e+=4,o!=-1&&(fe(n,e,t.crc),fe(n,e+4,o<0?-o-2:o),fe(n,e+8,t.size)),fe(n,e+12,u),fe(n,e+14,w),e+=16,i!=null&&(fe(n,e,h),fe(n,e+6,t.attrs),fe(n,e+10,i),e+=14),n.set(s,e),e+=u,w)for(var A in m){var F=m[A],p=F.length;fe(n,e,+A),fe(n,e+2,p),n.set(F,e+4),e+=4+p}return h&&(n.set(l,e),e+=h),e},Pn=function(n,e,t,s,r){fe(n,e,101010256),fe(n,e+8,t),fe(n,e+10,t),fe(n,e+12,s),fe(n,e+16,r)};function Bn(n,e){e||(e={});var t={},s=[];Ht(n,"",t,e);var r=0,o=0;for(var i in t){var l=t[i],u=l[0],m=l[1],h=m.level==0?0:8,w=Fe(i),y=w.length,x=m.comment,A=x&&Fe(x),F=A&&A.length,p=pt(m.extra);y>65535&&st(11);var b=h?On(u,m):u,C=b.length,R=Rn();R.p(u),s.push(qt(m,{size:u.length,crc:R.d(),c:b,f:w,m:A,u:y!=i.length||A&&x.length!=F,o:r,compression:h})),r+=30+y+p+C,o+=76+2*(y+p)+(F||0)+C}for(var M=new me(o+22),N=r,V=o-r,K=0;K<s.length;++K){var w=s[K];Mt(M,w.o,w,w.f,w.u,w.c.length);var d=30+w.f.length+pt(w.extra);M.set(w.c,w.o+d),Mt(M,r,w,w.f,w.u,w.c.length,w.o,w.m),r+=16+d+(w.m?w.m.length:0)}return Pn(M,r,s.length,V,N),M}const vt=n=>n.replace(/&/g,"&amp;").replace(/</g,"&lt;").replace(/>/g,"&gt;").replace(/"/g,"&quot;");function ct(n){let e="",t=n;for(;t>0;){const s=(t-1)%26;e=String.fromCharCode(65+s)+e,t=Math.floor((t-1)/26)}return e}function jn(n){const e=n.columns.map((i,l)=>`<col min="${l+1}" max="${l+1}" width="${i.width??14}" customWidth="1"/>`).join(""),t=`<row r="1" ht="22" customHeight="1">${n.columns.map((i,l)=>`<c r="${ct(l+1)}1" t="inlineStr" s="1"><is><t xml:space="preserve">${vt(i.label)}</t></is></c>`).join("")}</row>`,s=n.rows.map((i,l)=>{const u=i.map((m,h)=>{const w=`${ct(h+1)}${l+2}`,y=n.columns[h]?.kind??"text";return m==null||m===""?`<c r="${w}" s="4"/>`:typeof m=="number"&&Number.isFinite(m)?`<c r="${w}" s="${y==="int"?2:y==="rate"?5:3}"><v>${m}</v></c>`:`<c r="${w}" t="inlineStr" s="4"><is><t xml:space="preserve">${vt(String(m))}</t></is></c>`}).join("");return`<row r="${l+2}">${u}</row>`}).join(""),r=`<sheetViews><sheetView workbookViewId="0">${n.freeze===!1?"":'<pane ySplit="1" topLeftCell="A2" activePane="bottomLeft" state="frozen"/>'}</sheetView></sheetViews>`,o=`A1:${ct(n.columns.length)}1`;return`<?xml version="1.0" encoding="UTF-8" standalone="yes"?>
<worksheet xmlns="http://schemas.openxmlformats.org/spreadsheetml/2006/main">${r}<cols>${e}</cols><sheetData>${t}${s}</sheetData><autoFilter ref="${o}"/></worksheet>`}const Un=`<?xml version="1.0" encoding="UTF-8" standalone="yes"?>
<styleSheet xmlns="http://schemas.openxmlformats.org/spreadsheetml/2006/main">
<numFmts count="2"><numFmt numFmtId="164" formatCode="#,##0"/><numFmt numFmtId="165" formatCode="#,##0.0000"/></numFmts>
<fonts count="2"><font><sz val="10"/><name val="맑은 고딕"/></font><font><b/><sz val="10"/><color rgb="FFFFFFFF"/><name val="맑은 고딕"/></font></fonts>
<fills count="3"><fill><patternFill patternType="none"/></fill><fill><patternFill patternType="gray125"/></fill><fill><patternFill patternType="solid"><fgColor rgb="FF1F3A5F"/><bgColor indexed="64"/></patternFill></fill></fills>
<borders count="2"><border><left/><right/><top/><bottom/><diagonal/></border><border><left style="thin"><color rgb="FFD9D9D9"/></left><right style="thin"><color rgb="FFD9D9D9"/></right><top style="thin"><color rgb="FFD9D9D9"/></top><bottom style="thin"><color rgb="FFD9D9D9"/></bottom><diagonal/></border></borders>
<cellStyleXfs count="1"><xf numFmtId="0" fontId="0" fillId="0" borderId="0"/></cellStyleXfs>
<cellXfs count="6">
<xf numFmtId="0" fontId="0" fillId="0" borderId="0" xfId="0"/>
<xf numFmtId="0" fontId="1" fillId="2" borderId="1" xfId="0" applyFont="1" applyFill="1" applyBorder="1" applyAlignment="1"><alignment vertical="center"/></xf>
<xf numFmtId="164" fontId="0" fillId="0" borderId="1" xfId="0" applyNumberFormat="1" applyBorder="1"/>
<xf numFmtId="4" fontId="0" fillId="0" borderId="1" xfId="0" applyNumberFormat="1" applyBorder="1"/>
<xf numFmtId="0" fontId="0" fillId="0" borderId="1" xfId="0" applyBorder="1"/>
<xf numFmtId="165" fontId="0" fillId="0" borderId="1" xfId="0" applyNumberFormat="1" applyBorder="1"/>
</cellXfs>
<cellStyles count="1"><cellStyle name="Normal" xfId="0" builtinId="0"/></cellStyles>
</styleSheet>`;function Vn(n){const e={},t=n.map((s,r)=>`<Override PartName="/xl/worksheets/sheet${r+1}.xml" ContentType="application/vnd.openxmlformats-officedocument.spreadsheetml.worksheet+xml"/>`).join("");return e["[Content_Types].xml"]=Fe(`<?xml version="1.0" encoding="UTF-8" standalone="yes"?>
<Types xmlns="http://schemas.openxmlformats.org/package/2006/content-types">
<Default Extension="rels" ContentType="application/vnd.openxmlformats-package.relationships+xml"/>
<Default Extension="xml" ContentType="application/xml"/>
<Override PartName="/xl/workbook.xml" ContentType="application/vnd.openxmlformats-officedocument.spreadsheetml.sheet.main+xml"/>
<Override PartName="/xl/styles.xml" ContentType="application/vnd.openxmlformats-officedocument.spreadsheetml.styles+xml"/>
${t}
</Types>`),e["_rels/.rels"]=Fe(`<?xml version="1.0" encoding="UTF-8" standalone="yes"?>
<Relationships xmlns="http://schemas.openxmlformats.org/package/2006/relationships">
<Relationship Id="rId1" Type="http://schemas.openxmlformats.org/officeDocument/2006/relationships/officeDocument" Target="xl/workbook.xml"/>
</Relationships>`),e["xl/workbook.xml"]=Fe(`<?xml version="1.0" encoding="UTF-8" standalone="yes"?>
<workbook xmlns="http://schemas.openxmlformats.org/spreadsheetml/2006/main" xmlns:r="http://schemas.openxmlformats.org/officeDocument/2006/relationships">
<sheets>${n.map((s,r)=>`<sheet name="${vt(s.name.slice(0,31))}" sheetId="${r+1}" r:id="rId${r+1}"/>`).join("")}</sheets>
</workbook>`),e["xl/_rels/workbook.xml.rels"]=Fe(`<?xml version="1.0" encoding="UTF-8" standalone="yes"?>
<Relationships xmlns="http://schemas.openxmlformats.org/package/2006/relationships">
${n.map((s,r)=>`<Relationship Id="rId${r+1}" Type="http://schemas.openxmlformats.org/officeDocument/2006/relationships/worksheet" Target="worksheets/sheet${r+1}.xml"/>`).join("")}
<Relationship Id="rId${n.length+1}" Type="http://schemas.openxmlformats.org/officeDocument/2006/relationships/styles" Target="styles.xml"/>
</Relationships>`),e["xl/styles.xml"]=Fe(Un),n.forEach((s,r)=>{e[`xl/worksheets/sheet${r+1}.xml`]=Fe(jn(s))}),Bn(e,{level:6})}const Wt={sales:{code:"4019",name:"수출매출(영세율)"},receivable:{code:"1089",name:"미수금-아마존"},reserve:{code:"1091",name:"미수금-아마존유보금"},commission:{code:"8110",name:"판매수수료"},fba:{code:"8120",name:"FBA물류비"},service:{code:"8130",name:"지급수수료(보관·서비스)"},advertising:{code:"8330",name:"광고선전비"},other:{code:"8199",name:"기타판매비용"},accs:{code:"8140",name:"지급수수료(외환환전)"},fxLoss:{code:"9310",name:"외환차손"},fxGain:{code:"9320",name:"외환차익"},bank:{code:"1030",name:"보통예금"},otherIncome:{code:"9010",name:"잡이익"}};function rt(n,e){const t=[],s=gt(n.data.rates),r="Amazon",o=p=>Math.round(p),i=(p,b,C,R,M,N,V=r)=>{const K=o(Math.abs(M));K&&t.push({date:p,voucher:b,debit:C.name,debitCode:C.code,credit:R.name,creditCode:R.code,amount:K,memo:N,partner:V})},l=new Map,u=(p,b,C,R,M)=>{const N=l.get(p)??{krw:0,fx:{},count:0,ids:new Set};N.krw+=b,N.fx[C]=T((N.fx[C]??0)+R),N.count+=1,M&&N.ids.add(M),l.set(p,N)};for(const p of n.settlements){const b=p.settlement;for(const C of b.lines){if(!(C.category==="SALES"||C.category==="SALES_SHIPPING"||C.category==="PROMO"))continue;const M=n.orders.find(c=>c.order.orderId===C.orderId)?.order,V=C.transactionType.toLowerCase()==="refund"?C.postedDate:M?Ye(M,n.settings).date:C.postedDate,K=(V||C.postedDate||b.end).slice(0,7),d=Ke(s,C.currency||b.currency,V||C.postedDate);u(K,(d.rate??0)*C.amount,(C.currency||b.currency).toUpperCase(),C.amount,b.id)}}for(const p of n.orders)p.inSettlement||u((p.effectiveDate||p.order.orderDate).slice(0,7),p.salesKrw,p.order.currency.toUpperCase(),p.salesFx);for(const p of Array.from(l.keys()).sort()){const b=l.get(p),C=Object.entries(b.fx).map(([M,N])=>`${M} ${N.toLocaleString(void 0,{maximumFractionDigits:2})}`).join(", "),R=At(p)||n.settlements[0]?.settlement.end||n.generatedAt.slice(0,10);i(R,`S${p.replace("-","")}`,e.receivable,e.sales,b.krw,`${p} 영세율 매출 ${b.count}건 · ${C}`.trim())}const m=new Map,h=(p,b)=>{const C=`${p}|${b}`,R=m.get(C)??{krw:0,count:0};return m.set(C,R),R};for(const p of n.settlements)for(const b of p.settlement.lines){const C=(b.postedDate||p.settlement.end).slice(0,7),M=(Ke(s,b.currency||p.settlement.currency,b.postedDate||p.settlement.end).rate??0)*b.amount,N=b.category==="FEE_COMMISSION"?"commission":b.category==="FEE_FBA"?"fba":b.category==="FEE_SERVICE"?"service":b.category==="ADVERTISING"?"advertising":b.category==="REIMBURSEMENT"?"income":b.category==="OTHER"||b.category==="REFUND_ADJ"?"other":"";if(!N)continue;const V=h(C,N);V.krw+=-M,V.count+=1}const w={commission:e.commission,fba:e.fba,service:e.service,advertising:e.advertising,other:e.other},y={commission:"판매수수료",fba:"FBA 물류비",service:"보관·서비스료",advertising:"광고비",other:"기타 비용",income:"아마존 보상금"};for(const p of Array.from(m.keys()).sort()){const[b,C]=p.split("|"),R=m.get(p);if(!R.krw)continue;const M=At(b);C==="income"?i(M,`I${b.replace("-","")}`,e.receivable,e.otherIncome,R.krw,`${b} ${y[C]} ${R.count}건`):i(M,`F${b.replace("-","")}-${C}`,w[C],e.receivable,R.krw,`${b} ${y[C]} ${R.count}건`)}for(const p of n.settlements){const b=p.settlement;Math.abs(p.reserveKrw)>=1&&(p.reserveKrw>0?i(b.end||b.deposit,`R-${b.id}`,e.reserve,e.receivable,p.reserveKrw,`${b.id} 유보금 적립 (${b.currency})`):i(b.end||b.deposit,`R-${b.id}`,e.receivable,e.reserve,-p.reserveKrw,`${b.id} 유보금 해제 (${b.currency})`)),Math.abs(p.fxKrw)>=1&&p.bank&&p.bank.confidence!=="미매칭"&&(p.fxKrw>0?i(p.bank.bank.date,`X-${b.id}`,e.fxLoss,e.receivable,p.fxKrw,`${b.id} 환율차이 (송금환율 ${p.bank.impliedRate?.toFixed(2)??"-"})`):i(p.bank.bank.date,`X-${b.id}`,e.receivable,e.fxGain,-p.fxKrw,`${b.id} 환율차이 (송금환율 ${p.bank.impliedRate?.toFixed(2)??"-"})`)),p.bank&&p.bank.confidence!=="미매칭"&&p.accsKrw>0&&i(p.bank.bank.date,`A-${b.id}`,e.accs,e.receivable,p.accsKrw,`${b.id} ACCS 환전수수료`),p.bank&&p.bank.confidence!=="미매칭"&&i(p.bank.bank.date,`D-${b.id}`,e.bank,e.receivable,p.bank.bank.krwAmount,`${b.id} 정산 입금 (${p.bank.bank.fxAmount.toLocaleString()} ${b.currency})`)}t.sort((p,b)=>p.date.localeCompare(b.date)||p.voucher.localeCompare(b.voucher));let x=0,A=0,F=0;for(const p of t)A+=p.amount,F+=p.amount,p.debit===e.receivable.name&&(x+=p.amount),p.credit===e.receivable.name&&(x-=p.amount);return{rows:t,arBalance:Math.round(x),debitTotal:A,creditTotal:F}}const xe=n=>Math.round(n);function Jt(n){const e=[];for(const s of n){const[r,o,i]=s.date.split("-");e.push([Number(o),Number(i),3,s.debitCode,s.debit,"","Amazon",s.memo,s.amount,""]),e.push([Number(o),Number(i),4,s.creditCode,s.credit,"","Amazon",s.memo,"",s.amount])}return{name:"일반전표(더존)",columns:[{label:"월",width:6,kind:"int"},{label:"일",width:6,kind:"int"},{label:"구분",width:6,kind:"int"},{label:"계정과목코드",width:12},{label:"계정과목명",width:22},{label:"거래처코드",width:10},{label:"거래처명",width:12},{label:"적요",width:52},{label:"차변",width:14,kind:"int"},{label:"대변",width:14,kind:"int"}],rows:e}}function Gt(n){return{name:"일반전표(세무사랑)",columns:[{label:"일자",width:12},{label:"차변계정과목",width:22},{label:"차변금액",width:15,kind:"int"},{label:"대변계정과목",width:22},{label:"대변금액",width:15,kind:"int"},{label:"적요",width:52},{label:"거래처",width:12},{label:"증빙",width:10}],rows:n.map(t=>[t.date,t.debit,t.amount,t.credit,t.amount,t.memo,t.partner,"정산서"])}}function Ze(n){return{name:"월별 요약",columns:[{label:"월",width:10},{label:"주문",width:8,kind:"int"},{label:"영세율 매출",width:16,kind:"int"},{label:"판매수수료",width:15,kind:"int"},{label:"FBA",width:14,kind:"int"},{label:"보관·서비스",width:13,kind:"int"},{label:"광고비",width:13,kind:"int"},{label:"기타",width:12,kind:"int"},{label:"환차",width:13,kind:"int"},{label:"통장 입금",width:15,kind:"int"},{label:"증빙 누락",width:9,kind:"int"}],rows:n.months.map(t=>[t.month,t.orders,xe(t.salesKrw),xe(t.commissionKrw),xe(t.fbaKrw),xe(t.serviceKrw),xe(t.adKrw),xe(t.otherKrw),xe(t.fxKrw),xe(t.payoutKrw),t.missingEvidence])}}function et(n){const e=[{label:"정산ID",width:18},{label:"기간",width:22},{label:"통화",width:7},{label:"판매대금(외화)",width:15,kind:"money"},{label:"수수료(외화)",width:14,kind:"money"},{label:"광고(외화)",width:12,kind:"money"},{label:"유보(외화)",width:13,kind:"money"},{label:"정산액(외화)",width:15,kind:"money"},{label:"통장 외화",width:15,kind:"money"},{label:"통장 원화",width:15,kind:"int"},{label:"기준환율 환산",width:15,kind:"int"},{label:"차이(원화)",width:14,kind:"int"},{label:"환율효과",width:13,kind:"int"},{label:"ACCS",width:12,kind:"int"},{label:"수량·시차",width:13,kind:"int"},{label:"미설명",width:12,kind:"int"},{label:"입금지연(영업일)",width:10,kind:"int"}],t=n.settlements.map(s=>{const r=s.bridge,o=s.bank;return[s.settlement.id,`${s.settlement.start}~${s.settlement.end}`,s.settlement.currency,T(r.sales+r.shipping+r.promo),T(r.commission+r.fba+r.service+r.refundAdj),T(r.advertising),T(r.reserve),s.settlement.totalAmount,o?.confidence==="미매칭"?"":o?.bank.fxAmount??"",o?.confidence==="미매칭"?"":Math.round(o?.bank.krwAmount??0),o?.confidence==="미매칭"?"":o?.krwAtReference??"",o?.confidence==="미매칭"?"":o?.totalDiff??"",o?.confidence==="미매칭"?"":o?.fxEffectKrw??"",o?.confidence==="미매칭"?"":o?.accsFeeKrw??"",o?.confidence==="미매칭"?"":o?.quantityEffectKrw??"",o?.confidence==="미매칭"?"":o?.unexplainedKrw??"",o?.confidence==="미매칭"?"":o?.daysLate??""]});return{name:"3중 차이",columns:e,rows:t}}function bt(n){const e=[{label:"수준",width:8},{label:"구분",width:10},{label:"대상",width:26},{label:"항목",width:36},{label:"내용",width:80},{label:"금액(원)",width:15,kind:"int"}],t={high:"높음",mid:"보통",low:"낮음"};return{name:"증빙 체크",columns:e,rows:n.issues.map(s=>[t[s.level],s.scope,s.ref,s.title,s.detail,s.amountKrw?xe(s.amountKrw):""])}}function zn(n){const e=gt(n.data.rates),t=new Map;for(const s of n.orders){const r=s.order,o=`${r.evidenceNo||"미증빙"}|${r.currency}`,i=t.get(o)??{evidenceNo:r.evidenceNo||"(증빙번호 없음)",evidenceType:r.evidenceType||"없음",shipDate:r.shipDate,currency:r.currency,fxAmount:0,rate:null,krwAmount:0,orders:0};i.fxAmount=T(i.fxAmount+r.grossAmount),i.krwAmount=T(i.krwAmount+s.salesKrw),i.orders+=1,(!i.shipDate||r.shipDate&&r.shipDate<i.shipDate)&&(i.shipDate=r.shipDate);const l=Ke(e,r.currency,r.shipDate||s.effectiveDate);l.rate&&(i.rate=l.rate),t.set(o,i)}return Array.from(t.values()).sort((s,r)=>s.shipDate.localeCompare(r.shipDate))}function kt(n){return{name:"수출실적명세서",columns:[{label:"증빙번호",width:24},{label:"증빙종류",width:16},{label:"선적일",width:12},{label:"통화",width:7},{label:"외화금액",width:15,kind:"money"},{label:"기준환율",width:12,kind:"rate"},{label:"원화금액",width:16,kind:"int"},{label:"주문수",width:8,kind:"int"}],rows:zn(n).map(t=>[t.evidenceNo,t.evidenceType,t.shipDate,t.currency,t.fxAmount,t.rate??"",xe(t.krwAmount),t.orders])}}function xt(n,e,t){const s=[],r=n.settlements.filter(o=>!o.bank||o.bank.confidence==="미매칭").map(o=>o.settlement.id);return s.push(["통장 매칭 완료",n.settlements.length-r.length,"건"]),s.push(["통장 미매칭 정산",r.length,r.join(", ")]),s.push(["미수금 잔액(전표 기준)",e.arBalance,"원"]),s.push(["미정산 매출(추정)",Math.round(n.totals.unsoldKrw),"원"]),s.push(["차이",e.arBalance-Math.round(n.totals.unsoldKrw),"원 (0에 가까워야 함)"]),s.push(["전체 차변 합계",e.debitTotal,"원"]),s.push(["전체 대변 합계",e.creditTotal,"원"]),s.push(["정산서 합계 불일치 건수",n.settlements.filter(o=>Math.abs(o.settlement.internalDiff)>.02).length,"건"]),s.push(["미분류 정산 항목",n.unmapped.length,"종"]),s.push(["기준 계정과목",`${t.receivable.code} ${t.receivable.name} / ${t.sales.code} ${t.sales.name}`,""]),{name:"검증",columns:[{label:"항목",width:30},{label:"값",width:24},{label:"비고",width:60}],rows:s}}function qn(n){const e=s=>{const r=s==null?"":String(s);return/[",\n\r]/.test(r)?`"${r.replace(/"/g,'""')}"`:r},t=[n.columns.map(s=>e(s.label)).join(",")];for(const s of n.rows)t.push(s.map(e).join(","));return"\uFEFF"+t.join(`\r
`)+`\r
`}function Xt(n,e,t){const s=e instanceof Uint8Array?e.slice().buffer:e,r=new Blob([s],{type:t}),o=URL.createObjectURL(r),i=document.createElement("a");i.href=o,i.download=n,document.body.appendChild(i),i.click(),i.remove(),setTimeout(()=>URL.revokeObjectURL(o),2e3)}function je(n,e){Xt(n,qn(e),"text/csv;charset=utf-8")}function Me(n,e){const t=Vn(e);Xt(n,t,"application/vnd.openxmlformats-officedocument.spreadsheetml.sheet")}const $=n=>n==null||!Number.isFinite(n)?"-":(Math.round(n)||0).toLocaleString("ko-KR"),oe=(n,e=2)=>n==null||!Number.isFinite(n)?"-":(Object.is(n,-0)?0:n).toLocaleString("ko-KR",{minimumFractionDigits:e,maximumFractionDigits:e}),Yt=(n,e)=>n==null||!Number.isFinite(n)?"-":`${e==="JPY"?Math.round(n).toLocaleString("ko-KR"):oe(n)} ${e}`,z=n=>String(n??"").replace(/&/g,"&amp;").replace(/</g,"&lt;").replace(/>/g,"&gt;").replace(/"/g,"&quot;"),Hn=[{id:"data",label:"① 데이터",hint:"파일·기준"},{id:"summary",label:"② 월별 요약",hint:"영세율·수수료·환차"},{id:"diff",label:"③ 3중 차이",hint:"주문·정산·통장"},{id:"checklist",label:"④ 증빙 체크",hint:"수출신고필증"},{id:"export",label:"⑤ 업로드 파일",hint:"더존·세무사랑"},{id:"report",label:"⑥ 검토 확인서",hint:"인쇄"}];function Wn(n,e){const t=e.model,s=Hn.map(r=>`<button class="tab ${e.tab===r.id?"on":""}" data-action="tab" data-tab="${r.id}" ${!t&&r.id!=="data"?"disabled":""}><span>${r.label}</span><small>${r.hint}</small></button>`).join("");n.innerHTML=`
<header class="top no-print">
  <div class="brand">
    <span class="logo" aria-hidden="true">◧</span>
    <div class="brand-text">
      <strong>SettleLens</strong>
      <span>아마존 V2 정산 · 영세율 검증</span>
    </div>
  </div>
  <div class="privacy">
    <span class="dot"></span> 100% 브라우저 처리 · 파일은 서버로 전송되지 않습니다
  </div>
  <div class="top-actions">
    ${t?'<button class="btn ghost" data-action="clear">초기화</button>':""}
    <button class="btn ghost" data-action="sample">샘플로 체험</button>
    <button class="btn primary" data-action="upload">파일 올리기</button>
  </div>
</header>
${t?Jn(e):""}
${t&&e.warnings.length?`<div class="alert-bar no-print"><b>파일 경고 ${e.warnings.length}건</b> — ① 데이터 탭에서 내용을 확인하세요. ${z(e.warnings[0])}</div>`:""}
${t&&e.sample?'<div class="sample-bar no-print"><b>샘플 데이터</b> — 실제 정산서를 올리면 이 데이터를 대체합니다. 숫자는 데모용으로 만든 것이지만 합계·유보·대사는 서로 맞도록 생성했습니다.</div>':""}
${t?`<nav class="tabs no-print">${s}</nav>`:""}
<main class="main">${t?Xn(e):Gn()}</main>
<footer class="foot no-print">
  <div>
    <strong>법령·자료 근거</strong>
    <span>부가가치세법 §21(수출 영세율) · 시행령 §28⑥(수출재화 공급시기=선적일) · §59(외화 환산: 공급시기 기준환율/재정환율) · §101(수출실적명세서) · 서면-2016-부가-5226(과세표준은 수수료 차감 전 판매대금) · 아마존 SP-API Flat File V2(2026-11-11 전환, 24열) · ACCS 수수료(원화 1.5%, 엔화 2.0% 고정)</span>
  </div>
  <div class="disclaimer">
    SettleLens는 검증 보조 도구입니다. 계산 결과와 계정 매핑은 최종 신고 전 세무사가 원본 증빙과 대조해 확인해야 하며, 신고 판단의 책임은 작성자에게 있습니다.
  </div>
</footer>`}function Jn(n){const e=n.model,t={settlement:e.data.settlements.length,orders:e.data.orders.length,bank:e.data.bank.length,rates:e.data.rates.length};return`<div class="filestrip no-print">
    <div class="fs-item"><span class="k">정산서</span><b>${t.settlement}건</b><small>${e.data.settlements.reduce((s,r)=>s+r.lines.length,0).toLocaleString()}행</small></div>
    <div class="fs-item"><span class="k">주문·선적</span><b>${t.orders.toLocaleString()}건</b><small>증빙 ${e.orders.filter(s=>s.evidenceOk).length.toLocaleString()}건 확인</small></div>
    <div class="fs-item"><span class="k">통장 입금</span><b>${e.data.bank.length}건</b><small>${e.bank.filter(s=>s.confidence!=="미매칭").length}건 매칭</small></div>
    <div class="fs-item"><span class="k">기준환율</span><b>${t.rates.toLocaleString()}건</b><small>${e.currencies.join(" · ")||"-"}</small></div>
    <div class="fs-item time"><span class="k">검증 시각</span><b>${new Date(e.generatedAt).toLocaleTimeString("ko-KR",{hour:"2-digit",minute:"2-digit"})}</b></div>
  </div>`}function Gn(n){return`
<section class="hero">
  <div class="hero-copy">
    <p class="eyebrow">세무사무소용 · 해외 플랫폼 정산 검증</p>
    <h1>아마존 V2 정산서를 올리면,<br>영세율 신고에 필요한 검증이 끝납니다.</h1>
    <p class="lead">
      주문·정산·통장을 3중으로 맞추고, 유보금(DD+7)·환차·ACCS 1.5%를 분해해
      <b>영세율 매출</b>과 <b>차이 사유</b>, <b>수출증빙 누락</b>을 한 번에 정리합니다.
      더존·세무사랑 업로드 파일과 검토 확인서까지.
    </p>
    <div class="hero-actions">
      <button class="btn primary lg" data-action="sample">샘플 데이터로 바로 체험</button>
      <button class="btn ghost lg" data-action="upload">내 파일 올리기</button>
    </div>
    <p class="privacy-inline"><span class="dot"></span> 모든 계산은 이 브라우저 안에서만 실행됩니다. 정산서·통장 파일은 어디로도 전송되지 않습니다.</p>
  </div>
  <div class="hero-cards">
    <div class="mini-card">
      <span class="tag">정산서</span>
      <b>Flat File V2</b>
      <p>24열 TSV · 2026-11-11 전환 반영<br>V1 파일은 자동 감지해 안내합니다.</p>
    </div>
    <div class="mini-card">
      <span class="tag">차이 분해</span>
      <b>유보 · 환차 · ACCS</b>
      <p>통장 금액과 기준환율 환산액의 차이를<br>사유별로 정확히 나눠 보여줍니다.</p>
    </div>
    <div class="mini-card">
      <span class="tag">산출물</span>
      <b>업로드 파일 + 확인서</b>
      <p>더존(위하고) 일반전표 · 세무사랑Pro 전표<br>수출실적명세서 · 검토 확인서 인쇄</p>
    </div>
  </div>
</section>
<section class="landing-grid">
  <div class="card">
    <h3>무엇이 필요한가요</h3>
    <ol class="steps">
      <li><b>아마존 정산서(V2 TSV)</b><span>셀러 센트럴 → Finance Report에서 기간별로 내려받은 파일. 여러 개를 한꺼번에 올려도 됩니다.</span></li>
      <li><b>주문·선적·증빙 목록(CSV)</b><span>주문번호, 선적일, 판매대금, 증빙종류·번호. 없으면 정산 게시일로 대체하고 경고합니다.</span></li>
      <li><b>통장 입금 내역(CSV)</b><span>입금일, 통화, 외화금액, 원화입금액. 비정산 입금은 자동으로 제외합니다.</span></li>
    </ol>
    <button class="btn primary" data-action="sample">샘플 데이터 불러오기</button>
  </div>
  <div class="card">
    <h3>검증 기준</h3>
    <table class="kv">
      <tr><th>매출 인식</th><td>공급시기(직수출=선적일) 기준. 정산일이 아닙니다.</td></tr>
      <tr><th>환율</th><td>공급시기의 기준환율/재정환율. 통장 입금은 송금일 환율.</td></tr>
      <tr><th>과세표준</th><td>수수료 차감 전 판매대금 전액(서면-2016-부가-5226).</td></tr>
      <tr><th>플랫폼 수수료</th><td>매입세액 공제 없음 → 경비로만 반영.</td></tr>
      <tr><th>증빙</th><td>수출신고필증/소포수령증/특송 자료. 누락 시 0.5% 가산세 위험.</td></tr>
    </table>
  </div>
</section>`}function Xn(n){switch(n.tab){case"data":return Yn(n);case"summary":return Zn(n);case"diff":return ns(n);case"checklist":return as(n);case"export":return is(n);case"report":return ls(n)}}function Yn(n){const e=n.model,t=n.warnings;return`
<section class="page-head">
  <div><h2>데이터 & 기준</h2><p>정산서·주문·통장 파일을 올리고, 신고 기준을 확인하세요. 파일은 브라우저 밖으로 나가지 않습니다.</p></div>
  <button class="btn primary" data-action="upload">파일 추가</button>
</section>

<div class="dropzone" data-action="upload" role="button" tabindex="0">
  <div class="dz-icon">⤓</div>
  <div><b>TSV / CSV 파일을 끌어다 놓으세요</b><div class="muted">정산서(V2 TSV), 주문·선적 CSV, 통장 CSV, 환율표 CSV를 자동으로 구분합니다. 여러 파일 동시 선택 가능.</div></div>
  <span class="btn ghost">파일 선택</span>
</div>

${t.length?`<div class="alert warn"><b>파일 경고 ${t.length}건</b><ul>${t.slice(0,8).map(s=>`<li>${z(s)}</li>`).join("")}${t.length>8?`<li>… 외 ${t.length-8}건</li>`:""}</ul></div>`:""}

<div class="grid-3">
  ${dt("정산서 (필수)","settlement",e.data.settlements.length+"건",e.data.settlements.reduce((s,r)=>s+r.lines.length,0).toLocaleString()+"행","Flat File V2 · 24열 · 탭 구분")}
  ${dt("주문·선적·증빙 (권장)","orders",e.data.orders.length+"건",e.orders.filter(s=>s.evidenceOk).length+"건 증빙 확인","선적일·증빙종류·증빙번호")}
  ${dt("통장 입금 (권장)","bank",e.data.bank.length+"건",e.bank.filter(s=>s.confidence!=="미매칭").length+"건 매칭","입금일·통화·외화·원화")}
</div>

<div class="grid-2">
  <div class="card">
    <div class="card-head"><h3>신고 기준</h3><span class="pill">적용 중</span></div>
    <div class="settings">
      <label class="field">
        <span>매출 공급시기</span>
        <select data-field="supplyBasis">
          <option value="ship" ${n.settings.supplyBasis==="ship"?"selected":""}>선적일 (직수출 · 기본)</option>
          <option value="confirm" ${n.settings.supplyBasis==="confirm"?"selected":""}>공급가액 확정일 (위탁판매수출 · FBA)</option>
        </select>
        <small>직수출은 선적일, FBA 위탁판매수출은 공급가액 확정 시점이 공급시기입니다(부가세법 시행령 §28⑥).</small>
      </label>
      <div class="row-2">
        <label class="field"><span>ACCS 수수료 (USD)</span><input type="number" step="0.1" data-field="accsPctUsd" value="${n.settings.accsPctUsd}"><small>원화 수령 시 고정 1.5%</small></label>
        <label class="field"><span>ACCS 수수료 (JPY)</span><input type="number" step="0.1" data-field="accsPctJpy" value="${n.settings.accsPctJpy}"><small>엔화 수령 시 고정 2.0%</small></label>
      </div>
      <label class="field"><span>유보 추정 (DD+N)</span><input type="number" min="0" max="30" data-field="reserveDays" value="${n.settings.reserveDays}"><small>배송일 + N일 뒤 지급. 아마존 기본은 7일, 계정에 따라 더 길 수 있습니다.</small></label>
      <label class="check"><input type="checkbox" data-field="excludeMarketplaceTax" ${n.settings.excludeMarketplaceTax?"checked":""}> 마켓이 걷는 판매세(Marketplace Facilitator Tax)를 매출에서 제외</label>
      <label class="field"><span>영세율 증빙 미첨부 가산세율</span><input type="number" step="0.1" data-field="vatMissingPenaltyPct" value="${n.settings.vatMissingPenaltyPct}"><small>영세율 과세표준의 0.5% (법 §56② · 국기법 §47조의3 ②2호)</small></label>
    </div>
  </div>
  <div class="card">
    <div class="card-head"><h3>환율표</h3><span class="pill">${e.data.rates.length.toLocaleString()}건</span></div>
    <p class="muted small">공급시기의 기준환율(외국환거래법)로 환산합니다. 비어 있는 날짜는 가장 가까운 영업일 환율로 대체하고, 확인서에 기준일을 표시합니다.</p>
    <div class="rate-scope">
      ${Ot(e,"USD")}${Ot(e,"JPY")}
    </div>
    <div class="row-btns">
      <button class="btn ghost sm" data-action="import-rates">환율표 CSV 추가</button>
      <button class="btn ghost sm" data-action="upload">파일 추가</button>
    </div>
    <p class="note">샘플 환율은 데모 값입니다. 실제 신고에는 서울외국환중개 고시(또는 재정환율)를 사용하세요.</p>
  </div>
</div>

<div class="card">
  <div class="card-head"><h3>올린 파일</h3><span class="muted small">${e.data.files.length}개</span></div>
  <table class="table files">
    <thead><tr><th>파일</th><th>구분</th><th>행</th><th>결과</th><th></th></tr></thead>
    <tbody>
      ${e.data.files.map(s=>`<tr>
        <td class="mono">${z(s.name)}</td>
        <td><span class="chip">${Qn(s.kind)}</span></td>
        <td class="num">${s.rows.toLocaleString()}</td>
        <td>${s.error?`<span class="bad">${z(s.error)}</span>`:s.warnings.length?`<span class="warn-text">${s.warnings.length}건 경고</span>`:'<span class="ok">정상</span>'}</td>
        <td class="right"><button class="link" data-action="remove-file" data-name="${z(s.name)}">빼기</button></td>
      </tr>`).join("")}
    </tbody>
  </table>
</div>

${e.unmapped.length?`<div class="card">
  <div class="card-head"><h3>분류되지 않은 정산 항목</h3><span class="pill bad">${e.unmapped.length}종</span></div>
  <p class="muted small">amount-type / amount-description 조합이 계정 매핑에 없습니다. 임의로 '기타'에 넣지 말고 실제 항목을 확인해 매핑을 추가하세요.</p>
  <table class="table"><thead><tr><th>조합</th><th>행</th><th class="num">외화 합계</th></tr></thead><tbody>
    ${e.unmapped.map(s=>`<tr><td class="mono">${z(s.key)}</td><td>${s.count}</td><td class="num">${oe(s.amount)}</td></tr>`).join("")}
  </tbody></table>
</div>`:""}

<div class="card sources">
  <div class="card-head"><h3>확인한 형식·제도 (2026-12 기준)</h3><span class="muted small">원문 링크</span></div>
  <ul class="facts">
    <li><b>2026-11-11 전환</b> — SP-API 정산 리포트는 Flat File V2(<span class="mono">GET_V2_SETTLEMENT_REPORT_DATA_FLAT_FILE_V2</span>)만 남고 XML·기존 Flat File은 제거되었습니다. V2는 탭 구분 24열이며 금액은 행마다 <span class="mono">amount</span> 한 열, 종류는 <span class="mono">amount-type</span>·<span class="mono">amount-description</span>에 들어갑니다.</li>
    <li><b>정산 구조</b> — 정산서는 지급이 확정된 거래만 담고, 유보는 Current/Previous Reserve 행으로 나옵니다. 기본 유보는 배송일+7일(DD+7), 정산기간은 보통 14일, 송금 후 통장 반영까지 최대 5영업일입니다.</li>
    <li><b>ACCS</b> — 원화 수령은 판매액과 무관하게 <b>1.5% 고정</b>, 엔화는 <b>2.0% 고정</b>. 적용 환율은 송금 개시일의 제휴 환전사 환율입니다.</li>
    <li><b>영세율</b> — 수출은 0%이지만 신고 의무가 있고, 직수출의 공급시기는 선적일, 외화는 공급시기의 기준환율/재정환율로 환산합니다(부가세법 §21, 시행령 §28⑥·§59).</li>
    <li><b>과세표준</b> — 플랫폼 수수료를 차감하기 전 판매대금 전액입니다(서면-2016-부가-5226). 수수료는 매입세액 공제 없이 경비로만 반영합니다.</li>
    <li><b>증빙</b> — 수출신고필증(수출실적명세서)·소포수령증·특송 자료 중 해당 증빙이 필요하고, 신고서에 첨부하지 않으면 영세율 과세표준의 0.5% 가산세가 부과됩니다(법 §56②, 국기법 §47조의3 ②2호).</li>
  </ul>
  <div class="src-links">
    <a href="https://developer-docs.amazon.com/sp-api/changelog/update-removal-of-xml-settlement-report-and-flat-file-settlement-report-date-changed-to-november-11-2026" target="_blank" rel="noopener">Amazon SP-API 변경 공지</a>
    <a href="https://developer-docs.amazon.com/sp-api/docs/report-type-values-settlement" target="_blank" rel="noopener">정산 리포트 V2 열 정의</a>
    <a href="https://sell.amazon.com/programs/amazon-currency-converter" target="_blank" rel="noopener">ACCS 수수료</a>
    <a href="https://www.law.go.kr/LSW/lsInfoR.do?ancYnChk=0&efYd=20260401&lsiSeq=283641" target="_blank" rel="noopener">부가가치세법 시행령 §28·§59</a>
    <a href="https://pandasemusa.com/guide/amazon-shopee-overseas-sales-tax/" target="_blank" rel="noopener">해외 플랫폼 영세율 실무</a>
    <a href="https://baticis.com/insights/amazon-settlement-report-v2" target="_blank" rel="noopener">V2 전환·유보 대사 정리</a>
  </div>
  <p class="note">링크는 새 창에서 열리며, 이 앱은 파일을 전송하지 않습니다. 제도는 바뀔 수 있으니 신고 전 원문을 확인하세요.</p>
</div>`}function dt(n,e,t,s,r){return`<div class="card input-card">
    <div class="ic-head"><h3>${n}</h3><button class="link" data-action="upload" data-kind="${e}">추가</button></div>
    <div class="ic-big">${t}</div>
    <div class="muted small">${s}</div>
    <div class="ic-desc">${r}</div>
  </div>`}function Ot(n,e){const t=n.data.rates.filter(o=>o.currency===e);if(!t.length)return`<div class="rate-row"><b>${e}</b><span class="muted">없음</span></div>`;const s=t[0],r=t[t.length-1];return`<div class="rate-row"><b>${e}</b><span>${oe(s.rate,e==="JPY"?4:2)} ~ ${oe(r.rate,e==="JPY"?4:2)}</span><small class="muted">${s.date} ~ ${r.date}</small></div>`}function Qn(n){return n==="settlement"?"정산서":n==="orders"?"주문·선적":n==="bank"?"통장":n==="rates"?"환율":"미인식"}function Zn(n){const e=n.model,t=e.totals,s=Math.round(e.orders.filter(i=>!i.evidenceOk).reduce((i,l)=>i+l.salesKrw,0)*(n.settings.vatMissingPenaltyPct/100)),r=Math.max(1,...e.months.map(i=>Math.abs(i.salesKrw)));return`
<section class="page-head">
  <div><h2>월별 영세율 요약</h2><p>공급시기(선적일) 기준 매출과 정산에서 차감된 비용, 환차를 월별로 정리했습니다.</p></div>
  <div class="head-note">통화 ${e.currencies.join(" · ")||"-"} · 기준 ${n.settings.supplyBasis==="ship"?"선적일":"확정일"}</div>
</section>

<div class="kpis">
  ${ve("영세율 매출",$(t.salesKrw)+"원",`${t.orderCount.toLocaleString()}건 · ${Object.entries(t.salesByCurrency).map(([i,l])=>Yt(l,i)).join(" / ")}`,"accent")}
  ${ve("아마존 순정산",$(t.payoutKrw)+"원",`통장 입금 ${$(t.bankKrw)}원`)}
  ${ve("플랫폼 비용",$(t.feeKrw)+"원",`광고비 ${$(t.adKrw)}원 별도`)}
  ${ve("환차손익",$(t.fxKrw)+"원","송금환율 − 공급시기 환율",t.fxKrw>0?"bad":"ok")}
  ${ve("유보금 잔액",$(t.reserveKrw)+"원",`DD+${n.settings.reserveDays} 기준 추정`)}
  ${ve("증빙 누락",`${t.missingEvidence}건`,`예상 가산세 ${$(s)}원`,t.missingEvidence?"bad":"ok")}
</div>

<div class="card">
  <div class="card-head"><h3>월별 요약</h3><span class="muted small">단위: 원</span></div>
  <div class="table-wrap">
  <table class="table">
    <thead><tr>
      <th>월</th><th class="num">주문</th><th class="num">영세율 매출</th><th class="num">판매수수료</th>
      <th class="num">FBA</th><th class="num">보관·서비스</th><th class="num">광고비</th><th class="num">기타</th>
      <th class="num">환차</th><th class="num">통장 입금</th><th>매출 비중</th>
    </tr></thead>
    <tbody>
      ${e.months.map(i=>`<tr>
        <td><b>${i.month}</b></td>
        <td class="num">${i.orders}</td>
        <td class="num strong">${$(i.salesKrw)}</td>
        <td class="num neg">${$(-i.commissionKrw)}</td>
        <td class="num neg">${$(-i.fbaKrw)}</td>
        <td class="num neg">${$(-i.serviceKrw)}</td>
        <td class="num neg">${$(-i.adKrw)}</td>
        <td class="num neg">${$(-i.otherKrw)}</td>
        <td class="num ${i.fxKrw>0?"neg":"pos"}">${$(i.fxKrw)}</td>
        <td class="num">${$(i.payoutKrw)}</td>
        <td class="barcell"><span class="bar" style="width:${Math.max(2,Math.round(Math.abs(i.salesKrw)/r*100))}%"></span></td>
      </tr>`).join("")}
    </tbody>
    <tfoot><tr>
      <th>합계</th><th class="num">${e.months.reduce((i,l)=>i+l.orders,0)}</th>
      <th class="num">${$(t.salesKrw)}</th>
      <th class="num">${$(-e.months.reduce((i,l)=>i+l.commissionKrw,0))}</th>
      <th class="num">${$(-e.months.reduce((i,l)=>i+l.fbaKrw,0))}</th>
      <th class="num">${$(-e.months.reduce((i,l)=>i+l.serviceKrw,0))}</th>
      <th class="num">${$(-t.adKrw)}</th>
      <th class="num">${$(-e.months.reduce((i,l)=>i+l.otherKrw,0))}</th>
      <th class="num">${$(t.fxKrw)}</th>
      <th class="num">${$(t.payoutKrw)}</th><th></th>
    </tr></tfoot>
  </table>
  </div>
</div>

<div class="grid-2">
  <div class="card">
    <div class="card-head"><h3>통화별 매출</h3><span class="muted small">공급시기 환율로 원화 환산</span></div>
    <table class="table"><thead><tr><th>통화</th><th class="num">외화 매출</th><th class="num">원화 환산</th></tr></thead><tbody>
      ${es(e)}
    </tbody></table>
    <p class="note">리포트 1건은 통화가 하나입니다. 통화가 다른 정산서는 각각 환산한 뒤 합산합니다.</p>
  </div>
  <div class="card">
    <div class="card-head"><h3>계산 기준</h3></div>
    <ul class="facts">
      <li><b>매출</b> = 수수료 차감 전 판매대금(정산서 ItemPrice·Shipping·Promotion). 마켓 판매세는 제외.</li>
      <li><b>공급시기</b> = ${n.settings.supplyBasis==="ship"?"선적일":"공급가액 확정일"}. 정산일·입금일과 다릅니다.</li>
      <li><b>환율</b> = 공급시기의 기준환율. 정산서 금액이 외화이므로 원화 매출은 환율에 따라 달라집니다.</li>
      <li><b>환차</b> = 정산 순액 × (송금환율 − 공급시기 환율). ACCS 1.5%(엔화 2.0%) 수수료는 별도.</li>
      <li><b>유보금</b> = 이번 기간 적립(Current) − 지난 기간 해제(Previous). 통장 입금에서 빠져 있던 금액입니다.</li>
    </ul>
    <p class="note">영세율 매출은 부가세가 0%지만 신고 의무가 있고, 매입세액은 환급 대상입니다. 플랫폼 수수료는 세금계산서가 없어 매입세액 공제가 되지 않습니다.</p>
  </div>
</div>`}function es(n){const e=ts(n);return e.length?e.map(t=>`<tr><td><b>${t.currency}</b></td><td class="num">${oe(t.fx)}</td><td class="num">${$(t.krw)}</td></tr>`).join(""):'<tr><td colspan="3" class="muted">데이터 없음</td></tr>'}function ts(n){const e=new Map;for(const t of n.months)for(const[s,r]of Object.entries(t.salesFxByCurrency)){const o=e.get(s)??{currency:s,fx:0,krw:0};o.fx+=r,o.krw+=0,e.set(s,o)}for(const t of n.orders){const s=t.order.currency,r=e.get(s)??{currency:s,fx:0,krw:0};t.inSettlement||(r.krw+=t.salesKrw),e.set(s,r)}for(const t of n.settlements){const s=t.settlement.currency,r=e.get(s)??{currency:s,fx:0,krw:0};r.krw+=t.salesSupplyKrw,e.set(s,r)}return Array.from(e.values()).sort((t,s)=>t.currency.localeCompare(s.currency))}function ve(n,e,t,s=""){return`<div class="kpi ${s}"><span class="k-label">${n}</span><b>${e}</b><span class="k-sub">${t}</span></div>`}function ns(n){const e=n.model,t=e.settlements.find(i=>i.settlement.id===n.selected)??e.settlements[0],s=e.bank.filter(i=>i.confidence!=="미매칭").length,r=e.settlements.reduce((i,l)=>i+Math.abs(l.bank?.unexplainedKrw??0),0),o=e.settlements.reduce((i,l)=>i+Math.abs(l.settlement.internalDiff),0);return`
<section class="page-head">
  <div><h2>주문 · 정산 · 통장 3중 대사</h2><p>정산서 안에서 매출이 어떻게 정산액이 되는지, 그 정산액이 통장에 얼마로 들어왔는지 사유별로 분해합니다.</p></div>
  <div class="head-note">통장 매칭 ${s}/${e.settlements.length}건</div>
</section>

<div class="kpis small">
  ${ve("정산서 내부 불일치",$(o)+"원","상세 행 합 vs total-amount",o>0?"bad":"ok")}
  ${ve("통장 미설명 차이",$(r)+"원","환율·ACCS·수량차로 설명 안 됨",r>500?"bad":"ok")}
  ${ve("통장 미매칭 입금",`${e.totals.unmatchedBankCount}건`,$(e.totals.unmatchedBankKrw)+"원",e.totals.unmatchedBankCount?"bad":"ok")}
  ${ve("미정산 매출(추정)",$(e.totals.unsoldKrw)+"원","선적 후 아직 정산서에 없는 주문")}
</div>

<div class="card">
  <div class="card-head"><h3>정산 건별 대사</h3><span class="muted small">행을 누르면 아래에 상세 분해가 표시됩니다</span></div>
  <div class="table-wrap">
  <table class="table clickable">
    <thead><tr>
      <th>정산ID</th><th>기간</th><th>통화</th><th class="num">판매대금</th><th class="num">수수료</th><th class="num">광고</th>
      <th class="num">유보</th><th class="num">정산액</th><th class="num">통장(외화)</th><th class="num">통장(원화)</th>
      <th class="num">차이</th><th>매칭</th>
    </tr></thead>
    <tbody>
      ${e.settlements.map(i=>{const l=i.bridge,u=i.bank,m=u&&u.confidence!=="미매칭";return`<tr data-action="select" data-id="${z(i.settlement.id)}" class="${t?.settlement.id===i.settlement.id?"on":""}">
          <td class="mono">${z(i.settlement.id)}</td>
          <td class="small">${i.settlement.start}~${i.settlement.end}</td>
          <td>${i.settlement.currency}</td>
          <td class="num">${oe(l.sales+l.shipping+l.promo)}</td>
          <td class="num neg">${oe(l.commission+l.fba+l.service+l.refundAdj)}</td>
          <td class="num neg">${oe(l.advertising)}</td>
          <td class="num ${l.reserve<0?"neg":"pos"}">${oe(l.reserve)}</td>
          <td class="num strong">${oe(i.settlement.totalAmount)}</td>
          <td class="num">${m?oe(u.bank.fxAmount):"-"}</td>
          <td class="num">${m?$(u.bank.krwAmount):"-"}</td>
          <td class="num ${m&&Math.abs(u.unexplainedKrw)>500?"bad":""}">${m?$(u.totalDiff):"-"}</td>
          <td>${m?`<span class="chip ${u.confidence==="정확"?"ok":""}">${u.confidence}</span>`:'<span class="chip bad">미매칭</span>'}</td>
        </tr>`}).join("")}
    </tbody>
  </table>
  </div>
</div>

${ss(n)}

${t?rs(t):""}`}function ss(n){const e=n.model,t=e.months.map(r=>{const o=e.orders.filter(u=>(u.effectiveDate||u.order.orderDate).slice(0,7)===r.month),i=o.filter(u=>u.inSettlement),l=u=>Math.round(u.reduce((m,h)=>m+h.salesKrw,0));return{month:r.month,count:o.length,sales:l(o),settledCount:i.length,settled:l(i),openCount:o.length-i.length,open:l(o.filter(u=>!u.inSettlement))}}),s=t.reduce((r,o)=>({count:r.count+o.count,sales:r.sales+o.sales,settledCount:r.settledCount+o.settledCount,settled:r.settled+o.settled,openCount:r.openCount+o.openCount,open:r.open+o.open}),{count:0,sales:0,settledCount:0,settled:0,openCount:0,open:0});return`<div class="card">
  <div class="card-head"><h3>선적월 · 정산 반영 시차</h3><span class="muted small">DD+${n.settings.reserveDays} · 정산기간 14일</span></div>
  <table class="table">
    <thead><tr><th>선적월</th><th class="num">주문</th><th class="num">영세율 매출</th><th class="num">정산 반영</th><th class="num">미반영(이월)</th><th>반영률</th></tr></thead>
    <tbody>
      ${t.map(r=>`<tr>
        <td><b>${r.month}</b></td><td class="num">${r.count}</td><td class="num">${$(r.sales)}</td>
        <td class="num">${$(r.settled)} <small class="muted">(${r.settledCount}건)</small></td>
        <td class="num ${r.open?"neg":""}">${$(r.open)} <small class="muted">(${r.openCount}건)</small></td>
        <td><div class="meter"><span style="width:${r.sales?Math.round(r.settled/r.sales*100):100}%"></span></div><small>${r.sales?Math.round(r.settled/r.sales*100):100}%</small></td>
      </tr>`).join("")}
    </tbody>
    <tfoot><tr><th>합계</th><th class="num">${s.count}</th><th class="num">${$(s.sales)}</th><th class="num">${$(s.settled)}</th><th class="num">${$(s.open)}</th><th></th></tr></tfoot>
  </table>
  <p class="note">선적일이 공급시기이므로 매출은 선적월에 잡고, 정산서 반영은 배송일+${n.settings.reserveDays}일 이후 정산기간으로 넘어갑니다. 반영되지 않은 금액은 <b>미수금(유보·이월)</b>으로 남습니다.</p>
</div>`}function rs(n){const e=n.bridge,t=n.bank,s=t&&t.confidence!=="미매칭",r=n.settlement,o=[["판매대금 (ItemPrice·Shipping)",e.sales+e.shipping,"매출"],["셀러 부담 프로모션",e.promo,"매출 조정"],["판매수수료 (Commission 등)",e.commission,"비용"],["FBA 출고·배송 수수료",e.fba,"비용"],["보관·서비스료",e.service,"비용"],["광고비 (Cost of Advertising)",e.advertising,"비용"],["환불·보상 조정",e.refundAdj+e.reimbursement,"조정"],["유보금 변동 (Current + Previous)",e.reserve,"자금"],["마켓 세금 (수취/납부대행)",e.taxCollected+e.taxWithheld,"제외"],["기타",e.other,"미분류"]];return`
<div class="detail-grid">
  <div class="card">
    <div class="card-head"><h3>${z(r.id)} 정산 구조</h3><span class="muted small">${r.start} ~ ${r.end} · 송금일 ${r.deposit}</span></div>
    <table class="table bridge">
      <thead><tr><th>항목</th><th class="num">금액 (${r.currency})</th><th>구분</th></tr></thead>
      <tbody>
        ${o.filter(([,i])=>Math.abs(i)>.004).map(([i,l,u])=>`<tr>
          <td>${i}</td><td class="num ${l<0?"neg":""}">${oe(l)}</td><td><span class="chip soft">${u}</span></td></tr>`).join("")}
      </tbody>
      <tfoot>
        <tr><th>합계 (상세 행)</th><th class="num">${oe(e.total)}</th><th></th></tr>
        <tr><th>아마존 total-amount</th><th class="num">${oe(r.totalAmount)}</th><th>${Math.abs(e.diff)<.02?'<span class="ok">일치</span>':`<span class="bad">${oe(e.diff)} 차이</span>`}</th></tr>
      </tfoot>
    </table>
    <p class="note">정산서는 <b>지급이 확정된 거래만</b> 담습니다. 유보 중이거나 기간 말에 배송된 주문은 다음 정산서로 넘어갑니다(DD+7).</p>
  </div>

  <div class="card">
    <div class="card-head"><h3>통장 입금 차이 분해</h3>${s?`<span class="chip ok">${t.confidence}</span>`:'<span class="chip bad">미매칭</span>'}</div>
    ${s?`
    <table class="table bridge">
      <tbody>
        <tr><td>정산액(외화)</td><td class="num">${oe(r.totalAmount)} ${r.currency}</td></tr>
        <tr><td>기준환율 환산 (${t.bank.date})</td><td class="num">${$(t.krwAtReference)}</td></tr>
        <tr><td>통장 입금 원화</td><td class="num strong">${$(t.bank.krwAmount)}</td></tr>
        <tr class="sep"><td>차이</td><td class="num ${t.totalDiff<0?"neg":""}">${$(t.totalDiff)}</td></tr>
        <tr><td><span class="cause">환율 효과</span> 송금환율 ${oe(t.impliedRate,2)} vs 기준 ${oe(t.krwAtReference/Math.abs(r.totalAmount||1),2)}</td><td class="num ${t.fxEffectKrw<0?"neg":"pos"}">${$(t.fxEffectKrw)}</td></tr>
        <tr><td><span class="cause">ACCS 수수료</span> ${r.currency==="JPY"?"2.0":"1.5"}%</td><td class="num neg">${$(-t.accsFeeKrw)}</td></tr>
        <tr><td><span class="cause">수량·시차</span> 외화 ${oe(t.fxDiff)} ${r.currency}</td><td class="num ${t.quantityEffectKrw<0?"neg":""}">${$(t.quantityEffectKrw)}</td></tr>
        <tr class="sep"><td>설명되지 않는 차이</td><td class="num ${Math.abs(t.unexplainedKrw)>500?"bad":""}">${$(t.unexplainedKrw)}</td></tr>
      </tbody>
    </table>
    <div class="meta-row">
      <span>입금 지연 <b>${t.daysLate}영업일</b> (송금일 ${r.deposit} → 입금 ${t.bank.date})</span>
      <span>통장 적요 <b>${z(t.bank.memo||"-")}</b></span>
    </div>
    <p class="note">차이는 <b>송금일 환율</b>과 <b>기준환율</b>의 차이, <b>ACCS 환전수수료</b>, <b>정산액과 입금액의 수량 차이</b>로 나뉩니다. 세 항의 합이 총 차이와 같아야 하며, 남는 금액은 은행 수수료·반올림 등입니다.</p>
    `:`<p class="empty">이 정산 건에 대응하는 통장 입금을 찾지 못했습니다. 통장 파일의 기간·통화를 확인하거나, 송금일(${r.deposit}) 이후 입금 내역을 추가하세요.</p>`}
  </div>
</div>

<div class="card">
  <div class="card-head"><h3>정산 → 매출 대사</h3></div>
  <div class="grid-3 tight">
    <div class="stat"><span>정산서 판매대금</span><b>${oe(e.sales+e.shipping+e.promo)} ${r.currency}</b><small>${n.orderCount}개 주문</small></div>
    <div class="stat"><span>이 정산 건의 공급시기 환산 매출</span><b>${$(n.salesSupplyKrw)}</b><small>선적일 기준환율</small></div>
    <div class="stat"><span>플랫폼 비용·유보</span><b>${$(n.feesKrw+n.reserveKrw)}</b><small>비용 ${$(n.feesKrw)} · 유보 ${$(n.reserveKrw)}</small></div>
  </div>
</div>`}function as(n){const e=n.model,t=e.issues.filter(l=>l.level==="high"),s=e.issues.filter(l=>l.level==="mid"),r=e.orders.filter(l=>!l.evidenceOk).reduce((l,u)=>l+u.salesKrw,0),o=Math.round(r*(n.settings.vatMissingPenaltyPct/100)),i=e.issues.filter(l=>n.filter==="all"||l.level===n.filter);return`
<section class="page-head">
  <div><h2>수출증빙 체크리스트</h2><p>영세율 0%를 적용하려면 재화가 국외로 나갔다는 증빙이 필요합니다. 누락·불일치를 주문 단위로 표시합니다.</p></div>
  <button class="btn ghost" data-action="export-checklist" data-kind="csv">체크리스트 CSV</button>
</section>

<div class="kpis small">
  ${ve("즉시 보완",`${t.length}건`,"공급시기·증빙 누락",t.length?"bad":"ok")}
  ${ve("확인 필요",`${s.length}건`,"대사·분류 확인",s.length?"warn":"ok")}
  ${ve("증빙 누락 매출",$(r)+"원",`${e.totals.missingEvidence}건`)}
  ${ve("예상 가산세",$(o)+"원",`영세율 과세표준의 ${n.settings.vatMissingPenaltyPct}%`)}
</div>

<div class="card">
  <div class="card-head"><h3>월별 증빙 충족률</h3><span class="muted small">신고 전 월 단위 점검</span></div>
  <table class="table">
    <thead><tr><th>월</th><th class="num">주문</th><th class="num">증빙 확인</th><th class="num">누락</th><th>충족률</th><th class="num">누락 매출</th></tr></thead>
    <tbody>
      ${e.months.map(l=>{const u=l.orders||1,m=Math.max(0,l.orders-l.missingEvidence),h=Math.round(m/u*100);return`<tr>
          <td><b>${l.month}</b></td><td class="num">${l.orders}</td><td class="num">${m}</td>
          <td class="num ${l.missingEvidence?"bad":""}">${l.missingEvidence}</td>
          <td><div class="meter"><span style="width:${h}%"></span></div><small>${h}%</small></td>
          <td class="num">${$(os(e,l.month))}</td>
        </tr>`}).join("")}
    </tbody>
  </table>
  <p class="note">증빙이 없는 매출은 영세율을 인정받지 못할 수 있고, 신고서에 수출실적명세서를 첨부하지 않으면 영세율 과세표준의 0.5% 가산세가 부과됩니다(법 §56②, 국기법 §47조의3 ②2호).</p>
</div>

<div class="card">
  <div class="card-head">
    <h3>발견 사항 <span class="muted small">${i.length}건</span></h3>
    <div class="filters">
      ${["all","high","mid","low"].map(l=>`<button class="chip-btn ${n.filter===l?"on":""}" data-action="filter" data-level="${l}">${l==="all"?"전체":l==="high"?"즉시":l==="mid"?"확인":"참고"}</button>`).join("")}
    </div>
  </div>
  <div class="issues">
    ${i.length?i.slice(0,120).map(l=>`<div class="issue ${l.level}">
      <div class="i-level">${l.level==="high"?"즉시":l.level==="mid"?"확인":"참고"}</div>
      <div class="i-body">
        <div class="i-title"><b>${z(l.title)}</b><span class="chip soft">${z(l.scope)}</span><span class="mono small">${z(l.ref)}</span></div>
        <p>${z(l.detail)}</p>
      </div>
      <div class="i-amount">${l.amountKrw?$(l.amountKrw):""}</div>
    </div>`).join(""):'<p class="empty">해당 수준의 발견 사항이 없습니다.</p>'}
  </div>
  ${i.length>120?'<p class="note">120건까지 표시합니다. 전체 목록은 CSV로 내려받으세요.</p>':""}
</div>`}function os(n,e){return Math.round(n.orders.filter(t=>!t.evidenceOk&&(t.effectiveDate||t.order.orderDate).slice(0,7)===e).reduce((t,s)=>t+s.salesKrw,0))}function is(n){const e=n.model,t=rt(e,n.accounts),s=["sales","receivable","reserve","commission","fba","service","advertising","other","accs","fxLoss","fxGain","bank","otherIncome"],r={sales:"수출매출(영세율)",receivable:"아마존 미수금",reserve:"아마존 유보금",commission:"판매수수료",fba:"FBA 물류비",service:"보관·서비스료",advertising:"광고비",other:"기타 비용",accs:"외환환전 수수료",fxLoss:"외환차손",fxGain:"외환차익",bank:"보통예금",otherIncome:"잡이익"};return`
<section class="page-head">
  <div><h2>업로드 파일</h2><p>더존(위하고) 일반전표 엑셀, 세무사랑Pro 전표, 수출실적명세서를 바로 내려받습니다.</p></div>
  <div class="head-note">전표 ${t.rows.length}건 · 미수금 잔액 ${$(t.arBalance)}원</div>
</section>

<div class="grid-4">
  ${Xe("더존 위하고 · 일반전표","월/일/구분(3차변·4대변)/계정과목/적요/차변/대변","douzone")}
  ${Xe("세무사랑Pro · 일반전표","일자/차변계정/대변계정/금액/적요","semusarang")}
  ${Xe("수출실적명세서","증빙번호·선적일·통화·환율·외화·원화","proof")}
  ${Xe("검증 세트 (전체)","전표+실적+월별+차이+체크+검증 시트","all")}
</div>

<p class="note">수출실적명세서는 <b>증빙번호 기준으로 묶은 초안</b>입니다. 증빙이 없는 주문은 "(증빙번호 없음)"으로 표시되니 신고 전에 보완하세요. 세무사랑Pro 파일은 프로그램에서 내려받은 엑셀서식에 열 이름만 맞추면 됩니다.</p>

<div class="card">
  <div class="card-head">
    <h3>계정과목 매핑</h3>
    <div class="row-btns">
      <span class="muted small">기본값은 예시 코드입니다 — 고객 계정과목으로 바꾸세요</span>
      <button class="btn ghost sm" data-action="reset-accounts">기본값</button>
    </div>
  </div>
  <div class="acc-grid">
    ${s.map(o=>`<label class="acc">
      <span>${r[o]}</span>
      <div><input class="code" data-acc="${o}" data-field="code" value="${z(n.accounts[o].code)}" aria-label="${r[o]} 코드">
      <input data-acc="${o}" data-field="name" value="${z(n.accounts[o].name)}" aria-label="${r[o]} 계정명"></div>
    </label>`).join("")}
  </div>
</div>

<div class="card">
  <div class="card-head">
    <h3>전표 미리보기</h3>
    <div class="row-btns">
      <span class="chip ${t.debitTotal===t.creditTotal?"ok":"bad"}">차대 ${t.debitTotal===t.creditTotal?"일치":"불일치"}</span>
      <button class="btn ghost sm" data-action="export-douzone" data-kind="xlsx">엑셀</button>
    </div>
  </div>
  <div class="table-wrap tall">
    <table class="table">
      <thead><tr><th>일자</th><th>전표</th><th>차변</th><th>대변</th><th class="num">금액</th><th>적요</th></tr></thead>
      <tbody>
        ${t.rows.slice(0,60).map(o=>`<tr>
          <td class="small">${o.date}</td>
          <td class="mono small">${z(o.voucher)}</td>
          <td>${z(o.debit)} <span class="muted small">${o.debitCode}</span></td>
          <td>${z(o.credit)} <span class="muted small">${o.creditCode}</span></td>
          <td class="num">${$(o.amount)}</td>
          <td class="small">${z(o.memo)}</td>
        </tr>`).join("")}
      </tbody>
    </table>
  </div>
  ${t.rows.length>60?'<p class="note">60건까지 표시합니다. 전체는 내려받기 파일에 포함됩니다.</p>':""}
</div>

<div class="grid-2">
  <div class="card">
    <div class="card-head"><h3>미수금 검증</h3></div>
    <table class="table kv">
      <tr><th>전표 기준 미수금 잔액</th><td class="num">${$(t.arBalance)}</td></tr>
      <tr><th>미정산 매츌(추정)</th><td class="num">${$(e.totals.unsoldKrw)}</td></tr>
      <tr><th>차이</th><td class="num ${Math.abs(t.arBalance-e.totals.unsoldKrw)>1e3?"bad":"ok"}">${$(t.arBalance-e.totals.unsoldKrw)}</td></tr>
      <tr><th>통장 미매칭 정산</th><td class="num">${e.settlements.filter(o=>!o.bank||o.bank.confidence==="미매칭").length}건</td></tr>
    </table>
    <p class="note">미수금 잔액은 <b>선적 후 아직 정산되지 않은 매출 + 유보금</b>과 같아야 합니다. 차이가 크면 통장 누락·정산서 누락·환율 누락을 확인하세요.</p>
  </div>
  <div class="card">
    <div class="card-head"><h3>내려받기 기록</h3></div>
    <ul class="facts">
      <li>전표는 <b>월 단위 매출·비용</b>과 <b>정산 건별 유보·환차·입금</b>으로 나뉩니다.</li>
      <li>더존 파일은 위하고 일반전표 엑셀올리기 형식(월·일·구분·계정과목코드·차변·대변)입니다.</li>
      <li>세무사랑Pro 파일은 일반전표 엑셀서식 기준 열 순서이며, 프로그램에서 서식을 내려받아 열만 맞추면 됩니다.</li>
      <li>모든 금액은 원 단위로 반올림합니다. 외화 금액과 적용 환율은 적요에 남깁니다.</li>
    </ul>
    <p class="note">업로드 전 각 프로그램의 기초코드(계정·거래처)가 등록되어 있어야 합니다.</p>
  </div>
</div>`}function Xe(n,e,t){const s=t==="all"?'<button class="btn primary sm" data-action="export-all" data-kind="xlsx">엑셀 전체</button>':`<button class="btn primary sm" data-action="export-${t}" data-kind="xlsx">엑셀</button>
       <button class="btn ghost sm" data-action="export-${t}" data-kind="csv">CSV</button>`;return`<div class="card export-card">
    <h3>${n}</h3>
    <p class="muted small">${e}</p>
    <div class="row-btns">${s}</div>
  </div>`}function ls(n){const e=n.model,t=n.report,s=e.months[0]?.month??"",r=e.months[e.months.length-1]?.month??"";return`
<section class="page-head no-print">
  <div><h2>검토 확인서</h2><p>거래처에 전달할 검증 결과 확인서입니다. 내용을 확인·수정하고 인쇄하거나 PDF로 저장하세요.</p></div>
  <button class="btn primary" data-action="print">인쇄 / PDF 저장</button>
</section>

<div class="report-form no-print">
  ${Ie("거래처명","clientName",t.clientName,"text","예: ○○상사")}
  ${Ie("사업자등록번호","bizNo",t.bizNo,"text","000-00-00000")}
  ${Ie("검토 시작월","periodStart",t.periodStart||s,"month","")}
  ${Ie("검토 종료월","periodEnd",t.periodEnd||r,"month","")}
  ${Ie("검토자","reviewer",t.reviewer,"text","세무사 ○○○")}
  ${Ie("소속","firm",t.firm,"text","○○세무회계")}
  ${Ie("작성일","reportDate",t.reportDate,"date","")}
  <label class="field wide"><span>검토 의견</span><textarea data-report="opinion" rows="3" placeholder="예: 11월 정산 2건의 통장 입금이 확인되지 않아 보완 요청드립니다.">${z(t.opinion)}</textarea></label>
</div>

${St(n)}`}function St(n){const e=n.model,t=n.report,s=e.totals,r=e.issues.filter(m=>m.level==="high").slice(0,8),o=e.orders.filter(m=>!m.evidenceOk).reduce((m,h)=>m+h.salesKrw,0),i=Math.round(o*(n.settings.vatMissingPenaltyPct/100)),l=e.months[0]?.month??"",u=e.months[e.months.length-1]?.month??"";return`
<article class="report-doc" id="report-doc">
  <header class="doc-head">
    <div class="doc-brand">SettleLens</div>
    <h1>아마존 정산 검증 확인서</h1>
    <p class="doc-sub">영세율 매출 · 수수료 · 환차 · 수출증빙 검토</p>
  </header>

  <table class="doc-kv">
    <tr><th>거래처</th><td>${z(t.clientName||"○○상사")}</td><th>사업자등록번호</th><td>${z(t.bizNo||"000-00-00000")}</td></tr>
    <tr><th>검토 기간</th><td>${z(t.periodStart||l)} ~ ${z(t.periodEnd||u)}</td><th>작성일</th><td>${z(t.reportDate||new Date().toISOString().slice(0,10))}</td></tr>
    <tr><th>검토자</th><td>${z(t.reviewer||"-")}</td><th>소속</th><td>${z(t.firm||"-")}</td></tr>
  </table>

  <h2>1. 검증 범위와 적용 기준</h2>
  <table class="doc-table">
    <tr><th>매출 인식 시점</th><td>${n.settings.supplyBasis==="ship"?"선적일(직수출)":"공급가액 확정일(위탁판매수출)"} — 부가가치세법 시행령 §28⑥</td></tr>
    <tr><th>외화 환산</th><td>공급시기의 기준환율/재정환율 — 부가가치세법 시행령 §59</td></tr>
    <tr><th>과세표준</th><td>플랫폼 수수료 차감 전 판매대금 전액 — 서면-2016-부가-5226</td></tr>
    <tr><th>수수료 처리</th><td>국외 사업자 수수료는 매입세액 공제 없음(경비 반영)</td></tr>
    <tr><th>정산·입금</th><td>아마존 Flat File V2, ACCS 환전수수료 USD 1.5% / JPY 2.0%, 유보 DD+${n.settings.reserveDays}</td></tr>
    <tr><th>검증 자료</th><td>정산서 ${e.data.settlements.length}건 · 주문 ${e.data.orders.length}건 · 통장 ${e.data.bank.length}건 · 기준환율 ${e.data.rates.length}건</td></tr>
  </table>

  <h2>2. 정산 요약</h2>
  <table class="doc-table">
    <thead><tr><th>항목</th><th class="r">금액(원)</th><th>비고</th></tr></thead>
    <tbody>
      <tr><td>영세율 매출 (공급시기 기준)</td><td class="r">${$(s.salesKrw)}</td><td>${s.orderCount}건 · ${Object.entries(s.salesByCurrency).map(([m,h])=>Yt(h,m)).join(" / ")}</td></tr>
      <tr><td>플랫폼 수수료·물류비·보관료</td><td class="r">${$(s.feeKrw)}</td><td>매입세액 공제 없음</td></tr>
      <tr><td>광고비</td><td class="r">${$(s.adKrw)}</td><td>Cost of Advertising</td></tr>
      <tr><td>통장 입금 (ACCS 원화)</td><td class="r">${$(s.bankKrw)}</td><td>송금일 환율 적용</td></tr>
      <tr><td>환차손익</td><td class="r">${$(s.fxKrw)}</td><td>송금환율 − 공급시기 환율</td></tr>
      <tr><td>유보금 잔액(추정)</td><td class="r">${$(s.reserveKrw)}</td><td>DD+${n.settings.reserveDays}</td></tr>
      <tr><td>미정산 매출(추정)</td><td class="r">${$(s.unsoldKrw)}</td><td>기간 말 선적분 이월</td></tr>
    </tbody>
  </table>

  <h2>3. 3중 대사 결과</h2>
  <table class="doc-table">
    <thead><tr><th>정산ID</th><th>기간</th><th class="r">정산액(외화)</th><th class="r">통장(원)</th><th class="r">차이(원)</th><th>사유</th></tr></thead>
    <tbody>
      ${e.settlements.slice(0,12).map(m=>{const h=m.bank,w=h&&h.confidence!=="미매칭";return`<tr><td>${z(m.settlement.id)}</td><td>${m.settlement.start}~${m.settlement.end}</td>
          <td class="r">${oe(m.settlement.totalAmount)} ${m.settlement.currency}</td>
          <td class="r">${w?$(h.bank.krwAmount):"미확인"}</td>
          <td class="r">${w?$(h.totalDiff):"-"}</td>
          <td>${w?`환율 ${$(h.fxEffectKrw)} · ACCS ${$(-h.accsFeeKrw)}`:"통장 입금 미확인"}</td></tr>`}).join("")}
    </tbody>
  </table>

  <h2>4. 주요 발견 사항</h2>
  ${r.length?`<table class="doc-table"><thead><tr><th>구분</th><th>대상</th><th>내용</th></tr></thead><tbody>
    ${r.map(m=>`<tr><td>${z(m.scope)}</td><td>${z(m.ref)}</td><td><b>${z(m.title)}</b><br><span class="small">${z(m.detail)}</span></td></tr>`).join("")}
  </tbody></table>`:'<p class="doc-p">중요 보완 사항은 발견되지 않았습니다.</p>'}

  <h2>5. 수출증빙 및 보완 요청</h2>
  <table class="doc-table">
    <tr><th>증빙 누락 주문</th><td>${e.totals.missingEvidence}건 / 전체 ${e.data.orders.length}건</td></tr>
    <tr><th>누락 매출</th><td>${$(o)}원</td></tr>
    <tr><th>예상 가산세</th><td>${$(i)}원 (영세율 과세표준의 ${n.settings.vatMissingPenaltyPct}%)</td></tr>
    <tr><th>필요 서류</th><td>수출신고필증(수출실적명세서), 소포수령증(EMS), 특송업체 수출신고 자료 중 해당 증빙</td></tr>
  </table>

  <h2>6. 검토 의견</h2>
  <p class="doc-opinion">${z(t.opinion||"위 정산 내역을 검토한 결과, 영세율 매출과 플랫폼 비용·환차를 위 기준에 따라 정리하였습니다. 증빙 누락 건은 보완 후 신고에 반영할 것을 권합니다.")}</p>

  <div class="doc-sign">
    <div><span>검토자</span><b>${z(t.reviewer||"________")}</b><small>(인)</small></div>
    <div><span>소속</span><b>${z(t.firm||"________")}</b></div>
    <div><span>작성일</span><b>${z(t.reportDate||new Date().toISOString().slice(0,10))}</b></div>
  </div>

  <p class="doc-foot">본 확인서는 제공된 정산서·주문·통장 자료를 기준으로 계산한 검증 보조 자료입니다. 최종 신고 판단과 책임은 작성자(세무대리인)에게 있으며, 원본 증빙과의 대조를 권장합니다. · SettleLens</p>
</article>`}function Ie(n,e,t,s,r){return`<label class="field"><span>${n}</span><input type="${s}" data-report="${e}" value="${z(t)}" placeholder="${r}"></label>`}const Ce={settings:"sl.settings",accounts:"sl.accounts",report:"sl.report"},cs={supplyBasis:"ship",accsPctUsd:1.5,accsPctJpy:2,accsPctOther:1.5,reserveDays:7,excludeMarketplaceTax:!0,vatMissingPenaltyPct:.5,companyName:"",companyBizNo:"",reviewerName:"",reviewerFirm:"",reportDate:""},ds={clientName:"",bizNo:"",periodStart:"",periodEnd:"",reviewer:"",firm:"",reportDate:new Date().toISOString().slice(0,10),opinion:""};function ut(n,e){try{const t=localStorage.getItem(n);return t?{...e,...JSON.parse(t)}:e}catch{return e}}const H={settlements:[],orders:[],bank:[],rates:[],files:[]},E={model:null,settings:ut(Ce.settings,cs),accounts:ut(Ce.accounts,Wt),tab:"data",selected:null,report:ut(Ce.report,ds),filter:"all",warnings:[],sample:!1},Ge=document.getElementById("app");function Qt(n,e,t=0){const s=$n(e),r={id:`${n}-${Date.now()}`,name:n,kind:s,bytes:t||e.length,rows:0,warnings:[]},o=[];if(s==="settlement"){const i=bn(e,n);r.rows=i.rowCount,r.warnings=i.warnings,i.error&&(r.error=i.error);for(const l of i.settlements){const u=H.settlements.findIndex(m=>m.id===l.id);u>=0?(H.settlements[u]=l,o.push(`${l.id}: 같은 정산ID 파일이 있어 최신 파일로 교체했습니다.`)):H.settlements.push(l)}o.push(...i.warnings),!i.settlements.length&&!i.error&&(r.error="정산 행을 찾지 못했습니다.")}else if(s==="orders"){const i=gn(e,n);r.rows=i.rowCount,r.warnings=i.warnings,i.error&&(r.error=i.error);const l=new Set(H.orders.map(h=>h.orderId)),u=i.orders.filter(h=>!l.has(h.orderId)||h.sourceFile===n),m=new Map(u.map(h=>[h.orderId,h]));H.orders=H.orders.filter(h=>h.sourceFile!==n&&!m.has(h.orderId)).concat(u),o.push(...i.warnings)}else if(s==="bank"){const i=wn(e,n);r.rows=i.rowCount,r.warnings=i.warnings,i.error&&(r.error=i.error),H.bank=H.bank.filter(l=>l.sourceFile!==n).concat(i.bank),o.push(...i.warnings)}else if(s==="rates"){const i=yn(e,n);r.rows=i.rates.length,r.warnings=i.warnings,i.error&&(r.error=i.error),H.rates=H.rates.filter(l=>l.source!==n).concat(i.rates),o.push(...i.warnings)}else r.error="파일 종류를 인식하지 못했습니다. 아마존 V2 정산서(TSV) 또는 안내된 열 이름의 CSV인지 확인하세요.";return H.files=H.files.filter(i=>i.name!==n).concat(r),{file:r,warnings:o}}function tt(){H.settlements.sort((n,e)=>(n.deposit||n.end).localeCompare(e.deposit||e.end)),E.model=Sn(H,E.settings),(!E.selected||!E.model.settlements.some(n=>n.settlement.id===E.selected))&&(E.selected=E.model.settlements[0]?.settlement.id??null),E.report.periodStart||(E.report.periodStart=E.model.months[0]?.month??""),E.report.periodEnd||(E.report.periodEnd=E.model.months[E.model.months.length-1]?.month??"")}async function Zt(n){const e=[];for(const s of Array.from(n)){if(s.size>15*1024*1024){e.push(`${s.name}: 15MB를 넘어 건너뛰었습니다.`);continue}try{const r=await s.text(),o=Qt(s.name,r,s.size);o.file.error&&e.push(`${s.name}: ${o.file.error}`),e.push(...o.warnings)}catch(r){e.push(`${s.name}: 읽기 실패 (${r.message})`)}}E.warnings=e,E.sample=!1,tt();const t=H.files.some(s=>s.error);E.tab=t||!H.settlements.length?"data":"summary",we()}async function en(){H.settlements=[],H.orders=[],H.bank=[],H.rates=[],H.files=[],E.warnings=[];const{SAMPLE_FILES:n}=await dn(async()=>{const{SAMPLE_FILES:s}=await import("./sample-B_M12s7w.js");return{SAMPLE_FILES:s}},[]),e=n,t=[];for(const[s,r]of e){const o=Qt(s,r,r.length);o.file.error&&t.push(`${s}: ${o.file.error}`),t.push(...o.warnings)}E.warnings=t,E.sample=!0,E.report.clientName="데모셀러(주)",E.report.bizNo="123-45-67890",tt(),E.tab="summary",we()}function Je(n){const e=document.createElement("input");e.type="file",e.accept=".tsv,.csv,.txt,text/tab-separated-values,text/csv",e.multiple=!0,e.addEventListener("change",()=>{e.files?.length&&Zt(e.files)}),e.click()}const us=()=>new Date().toLocaleDateString("sv-SE"),ge=(n,e)=>`SettleLens_${n}_${us()}.${e}`;function Oe(){if(!E.model)throw new Error("no model");return E.model}function tn(n){const e=Oe(),t=rt(e,E.accounts),s=Jt(t.rows);n==="csv"?je(ge("더존_일반전표","csv"),s):Me(ge("더존_일반전표","xlsx"),[s,Ze(e),et(e),xt(e,t,E.accounts)])}function nn(n){const e=Oe(),t=rt(e,E.accounts),s=Gt(t.rows);n==="csv"?je(ge("세무사랑_일반전표","csv"),s):Me(ge("세무사랑_전표","xlsx"),[s,kt(e),xt(e,t,E.accounts)])}function sn(n){const e=Oe(),t=kt(e);n==="csv"?je(ge("수출실적명세서","csv"),t):Me(ge("수출실적명세서","xlsx"),[t])}function rn(n){const e=Oe();n==="csv"?je(ge("월별요약","csv"),Ze(e)):Me(ge("월별요약","xlsx"),[Ze(e)])}function an(n){const e=Oe();n==="csv"?je(ge("3중차이","csv"),et(e)):Me(ge("3중차이","xlsx"),[et(e)])}function on(n){const e=Oe();n==="csv"?je(ge("증빙체크","csv"),bt(e)):Me(ge("증빙체크","xlsx"),[bt(e)])}function fs(){const n=Oe(),e=rt(n,E.accounts);Me(ge("검증세트","xlsx"),[Jt(e.rows),Gt(e.rows),kt(n),Ze(n),et(n),bt(n),xt(n,e,E.accounts)])}const _e={loadSample(){en()},clearAll(){H.settlements=[],H.orders=[],H.bank=[],H.rates=[],H.files=[],E.model=null,E.warnings=[],E.sample=!1,E.tab="data",we()},openFiles(n){Je()},removeFile(n){H.settlements=H.settlements.filter(e=>e.sourceFile!==n),H.orders=H.orders.filter(e=>e.sourceFile!==n),H.bank=H.bank.filter(e=>e.sourceFile!==n),H.rates=H.rates.filter(e=>e.source!==n),H.files=H.files.filter(e=>e.name!==n),H.files.length?tt():E.model=null,we()},setSetting(n,e){E.settings[n]=e,localStorage.setItem(Ce.settings,JSON.stringify(E.settings)),E.model&&tt(),we()},setAccount(n,e,t){E.accounts={...E.accounts,[n]:{...E.accounts[n],[e]:t}},localStorage.setItem(Ce.accounts,JSON.stringify(E.accounts)),we()},resetAccounts(){E.accounts={...Wt},localStorage.removeItem(Ce.accounts),we()},select(n){E.selected=n,we()},setReport(n,e){E.report={...E.report,[n]:e},localStorage.setItem(Ce.report,JSON.stringify(E.report)),we()},setTab(n){E.tab=n,we()},setFilter(n){E.filter=n,we()},exportDouzone:tn,exportSemusarang:nn,exportMonthly:rn,exportDiff:an,exportChecklist:on,exportProof:sn,print(){window.print()},importRates(){Je()}};function we(){Wn(Ge,E)}Ge.addEventListener("click",n=>{const e=n.target.closest("[data-action]");if(!e)return;const t=e.dataset.action,s=e.dataset.kind;switch(t){case"tab":_e.setTab(e.dataset.tab);break;case"sample":en();break;case"upload":Je();break;case"clear":confirm("올린 파일과 결과를 모두 지웁니다.")&&_e.clearAll();break;case"remove-file":e.dataset.name&&_e.removeFile(e.dataset.name);break;case"select":e.dataset.id&&_e.select(e.dataset.id);break;case"filter":_e.setFilter(e.dataset.level??"all");break;case"reset-accounts":_e.resetAccounts();break;case"import-rates":Je();break;case"print":_e.print();break;case"export-douzone":tn(s??"xlsx");break;case"export-semusarang":nn(s??"xlsx");break;case"export-proof":sn(s??"xlsx");break;case"export-monthly":rn(s??"xlsx");break;case"export-diff":an(s??"xlsx");break;case"export-checklist":on(s??"xlsx");break;case"export-all":fs();break}});Ge.addEventListener("change",n=>{const e=n.target;if(e.dataset.field&&e.closest(".settings")){const t=e.dataset.field,s=e instanceof HTMLInputElement&&e.type==="checkbox"?e.checked:e.type==="number"?Number(e.value):e.value;_e.setSetting(t,s);return}if(e.dataset.acc&&e.dataset.field){_e.setAccount(e.dataset.acc,e.dataset.field,e.value);return}if(e.dataset.report){E.report={...E.report,[e.dataset.report]:e.value},localStorage.setItem(Ce.report,JSON.stringify(E.report));const t=document.getElementById("report-doc");t&&E.model&&(t.outerHTML=St(E))}});Ge.addEventListener("input",n=>{const e=n.target;if(e.dataset.report){E.report={...E.report,[e.dataset.report]:e.value},localStorage.setItem(Ce.report,JSON.stringify(E.report));const t=document.getElementById("report-doc");t&&E.model&&(t.outerHTML=St(E))}});Ge.addEventListener("keydown",n=>{const e=n.target;(n.key==="Enter"||n.key===" ")&&e.matches('[data-action="upload"]')&&(n.preventDefault(),Je())});let We=0;window.addEventListener("dragenter",n=>{n.dataTransfer?.types.includes("Files")&&(We+=1,document.body.classList.add("dragging"))});window.addEventListener("dragleave",()=>{We=Math.max(0,We-1),We||document.body.classList.remove("dragging")});window.addEventListener("dragover",n=>{n.dataTransfer?.types.includes("Files")&&n.preventDefault()});window.addEventListener("drop",n=>{n.dataTransfer?.files.length&&(n.preventDefault(),We=0,document.body.classList.remove("dragging"),Zt(n.dataTransfer.files))});we();
