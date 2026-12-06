(function(F){const e=[7,12,17,22,7,12,17,22,7,12,17,22,7,12,17,22,5,9,14,20,5,9,14,20,5,9,14,20,5,9,14,20,4,11,16,23,4,11,16,23,4,11,16,23,4,11,16,23,6,10,15,21,6,10,15,21,6,10,15,21,6,10,15,21],P=new Uint32Array(64);for(let A=0;A<64;A++)P[A]=Math.floor(Math.abs(Math.sin(A+1))*2**32);function T(A){const S=A.length,p=((S+8>>>6)+1)*16,w=new Uint32Array(p);for(let E=0;E<S;E++)w[E>>>2]|=A[E]<<E%4*8;w[S>>>2]|=128<<S%4*8,w[p-2]=S*8>>>0,w[p-1]=Math.floor(S/536870912);let v=1732584193,u=4023233417,r=2562383102,l=271733878;for(let E=0;E<p;E+=16){let b=v,h=u,i=r,c=l;for(let t=0;t<64;t++){let s,o;t<16?(s=h&i|~h&c,o=t):t<32?(s=c&h|~c&i,o=(5*t+1)%16):t<48?(s=h^i^c,o=(3*t+5)%16):(s=i^(h|~c),o=7*t%16),s=s+b+P[t]+w[E+o]>>>0,b=c,c=i,i=h,h=h+(s<<e[t]|s>>>32-e[t])>>>0}v=v+b>>>0,u=u+h>>>0,r=r+i>>>0,l=l+c>>>0}let g="";for(const E of[v,u,r,l])for(let b=0;b<4;b++)g+=(E>>>b*8&255).toString(16).padStart(2,"0");return g}F.md5=T})(typeof self<"u"?self:globalThis);/*! QR Code Generator for JavaScript. Copyright (c) 2009 Kazuhiko Arase. MIT licence: http://www.opensource.org/licenses/mit-license.php. "QR Code" is a registered trademark of DENSO WAVE INCORPORATED. */var qrcode=function(){var F=function(t,s){var o=236,y=17,d=t,f=P[s],a=null,n=0,k=null,x=[],m={},D=function(K,N){n=d*4+17,a=function(M){for(var I=new Array(M),R=0;R<M;R+=1){I[R]=new Array(M);for(var W=0;W<M;W+=1)I[R][W]=null}return I}(n),q(0,0),q(n-7,0),q(0,n-7),$(),j(),Z(K,N),d>=7&&X(K),k==null&&(k=ue(d,f,x)),te(k,N)},q=function(K,N){for(var M=-1;M<=7;M+=1)if(!(K+M<=-1||n<=K+M))for(var I=-1;I<=7;I+=1)N+I<=-1||n<=N+I||(0<=M&&M<=6&&(I==0||I==6)||0<=I&&I<=6&&(M==0||M==6)||2<=M&&M<=4&&2<=I&&I<=4?a[K+M][N+I]=!0:a[K+M][N+I]=!1)},H=function(){for(var K=0,N=0,M=0;M<8;M+=1){D(!0,M);var I=A.getLostPoint(m);(M==0||K>I)&&(K=I,N=M)}return N},j=function(){for(var K=8;K<n-8;K+=1)a[K][6]==null&&(a[K][6]=K%2==0);for(var N=8;N<n-8;N+=1)a[6][N]==null&&(a[6][N]=N%2==0)},$=function(){for(var K=A.getPatternPosition(d),N=0;N<K.length;N+=1)for(var M=0;M<K.length;M+=1){var I=K[N],R=K[M];if(a[I][R]==null)for(var W=-2;W<=2;W+=1)for(var z=-2;z<=2;z+=1)W==-2||W==2||z==-2||z==2||W==0&&z==0?a[I+W][R+z]=!0:a[I+W][R+z]=!1}},X=function(K){for(var N=A.getBCHTypeNumber(d),M=0;M<18;M+=1){var I=!K&&(N>>M&1)==1;a[Math.floor(M/3)][M%3+n-8-3]=I}for(var M=0;M<18;M+=1){var I=!K&&(N>>M&1)==1;a[M%3+n-8-3][Math.floor(M/3)]=I}},Z=function(K,N){for(var M=f<<3|N,I=A.getBCHTypeInfo(M),R=0;R<15;R+=1){var W=!K&&(I>>R&1)==1;R<6?a[R][8]=W:R<8?a[R+1][8]=W:a[n-15+R][8]=W}for(var R=0;R<15;R+=1){var W=!K&&(I>>R&1)==1;R<8?a[8][n-R-1]=W:R<9?a[8][15-R-1+1]=W:a[8][15-R-1]=W}a[n-8][8]=!K},te=function(K,N){for(var M=-1,I=n-1,R=7,W=0,z=A.getMaskFunction(N),V=n-1;V>0;V-=2)for(V==6&&(V-=1);;){for(var ne=0;ne<2;ne+=1)if(a[I][V-ne]==null){var le=!1;W<K.length&&(le=(K[W]>>>R&1)==1);var Q=z(I,V-ne);Q&&(le=!le),a[I][V-ne]=le,R-=1,R==-1&&(W+=1,R=7)}if(I+=M,I<0||n<=I){I-=M,M=-M;break}}},ie=function(K,N){for(var M=0,I=0,R=0,W=new Array(N.length),z=new Array(N.length),V=0;V<N.length;V+=1){var ne=N[V].dataCount,le=N[V].totalCount-ne;I=Math.max(I,ne),R=Math.max(R,le),W[V]=new Array(ne);for(var Q=0;Q<W[V].length;Q+=1)W[V][Q]=255&K.getBuffer()[Q+M];M+=ne;var ve=A.getErrorCorrectPolynomial(le),me=p(W[V],ve.getLength()-1),Se=me.mod(ve);z[V]=new Array(ve.getLength()-1);for(var Q=0;Q<z[V].length;Q+=1){var Ee=Q+Se.getLength()-z[V].length;z[V][Q]=Ee>=0?Se.getAt(Ee):0}}for(var we=0,Q=0;Q<N.length;Q+=1)we+=N[Q].totalCount;for(var re=new Array(we),ge=0,Q=0;Q<I;Q+=1)for(var V=0;V<N.length;V+=1)Q<W[V].length&&(re[ge]=W[V][Q],ge+=1);for(var Q=0;Q<R;Q+=1)for(var V=0;V<N.length;V+=1)Q<z[V].length&&(re[ge]=z[V][Q],ge+=1);return re},ue=function(K,N,M){for(var I=w.getRSBlocks(K,N),R=v(),W=0;W<M.length;W+=1){var z=M[W];R.put(z.getMode(),4),R.put(z.getLength(),A.getLengthInBits(z.getMode(),K)),z.write(R)}for(var V=0,W=0;W<I.length;W+=1)V+=I[W].dataCount;if(R.getLengthInBits()>V*8)throw"code length overflow. ("+R.getLengthInBits()+">"+V*8+")";for(R.getLengthInBits()+4<=V*8&&R.put(0,4);R.getLengthInBits()%8!=0;)R.putBit(!1);for(;!(R.getLengthInBits()>=V*8||(R.put(o,8),R.getLengthInBits()>=V*8));)R.put(y,8);return ie(R,I)};m.addData=function(K,N){N=N||"Byte";var M=null;switch(N){case"Numeric":M=u(K);break;case"Alphanumeric":M=r(K);break;case"Byte":M=l(K);break;case"Kanji":M=g(K);break;default:throw"mode:"+N}x.push(M),k=null},m.isDark=function(K,N){if(K<0||n<=K||N<0||n<=N)throw K+","+N;return a[K][N]},m.getModuleCount=function(){return n},m.make=function(){if(d<1){for(var K=1;K<40;K++){for(var N=w.getRSBlocks(K,f),M=v(),I=0;I<x.length;I++){var R=x[I];M.put(R.getMode(),4),M.put(R.getLength(),A.getLengthInBits(R.getMode(),K)),R.write(M)}for(var W=0,I=0;I<N.length;I++)W+=N[I].dataCount;if(M.getLengthInBits()<=W*8)break}d=K}D(!1,H())},m.createTableTag=function(K,N){K=K||2,N=typeof N>"u"?K*4:N;var M="";M+='<table style="',M+=" border-width: 0px; border-style: none;",M+=" border-collapse: collapse;",M+=" padding: 0px; margin: "+N+"px;",M+='">',M+="<tbody>";for(var I=0;I<m.getModuleCount();I+=1){M+="<tr>";for(var R=0;R<m.getModuleCount();R+=1)M+='<td style="',M+=" border-width: 0px; border-style: none;",M+=" border-collapse: collapse;",M+=" padding: 0px; margin: 0px;",M+=" width: "+K+"px;",M+=" height: "+K+"px;",M+=" background-color: ",M+=m.isDark(I,R)?"#000000":"#ffffff",M+=";",M+='"/>';M+="</tr>"}return M+="</tbody>",M+="</table>",M},m.createSvgTag=function(K,N,M,I){var R={};typeof arguments[0]=="object"&&(R=arguments[0],K=R.cellSize,N=R.margin,M=R.alt,I=R.title),K=K||2,N=typeof N>"u"?K*4:N,M=typeof M=="string"?{text:M}:M||{},M.text=M.text||null,M.id=M.text?M.id||"qrcode-description":null,I=typeof I=="string"?{text:I}:I||{},I.text=I.text||null,I.id=I.text?I.id||"qrcode-title":null;var W=m.getModuleCount()*K+N*2,z,V,ne,le,Q="",ve;for(ve="l"+K+",0 0,"+K+" -"+K+",0 0,-"+K+"z ",Q+='<svg version="1.1" xmlns="http://www.w3.org/2000/svg"',Q+=R.scalable?"":' width="'+W+'px" height="'+W+'px"',Q+=' viewBox="0 0 '+W+" "+W+'" ',Q+=' preserveAspectRatio="xMinYMin meet"',Q+=I.text||M.text?' role="img" aria-labelledby="'+fe([I.id,M.id].join(" ").trim())+'"':"",Q+=">",Q+=I.text?'<title id="'+fe(I.id)+'">'+fe(I.text)+"</title>":"",Q+=M.text?'<description id="'+fe(M.id)+'">'+fe(M.text)+"</description>":"",Q+='<rect width="100%" height="100%" fill="white" cx="0" cy="0"/>',Q+='<path d="',ne=0;ne<m.getModuleCount();ne+=1)for(le=ne*K+N,z=0;z<m.getModuleCount();z+=1)m.isDark(ne,z)&&(V=z*K+N,Q+="M"+V+","+le+ve);return Q+='" stroke="transparent" fill="black"/>',Q+="</svg>",Q},m.createDataURL=function(K,N){K=K||2,N=typeof N>"u"?K*4:N;var M=m.getModuleCount()*K+N*2,I=N,R=M-N;return c(M,M,function(W,z){if(I<=W&&W<R&&I<=z&&z<R){var V=Math.floor((W-I)/K),ne=Math.floor((z-I)/K);return m.isDark(ne,V)?0:1}else return 1})},m.createImgTag=function(K,N,M){K=K||2,N=typeof N>"u"?K*4:N;var I=m.getModuleCount()*K+N*2,R="";return R+="<img",R+=' src="',R+=m.createDataURL(K,N),R+='"',R+=' width="',R+=I,R+='"',R+=' height="',R+=I,R+='"',M&&(R+=' alt="',R+=fe(M),R+='"'),R+="/>",R};var fe=function(K){for(var N="",M=0;M<K.length;M+=1){var I=K.charAt(M);switch(I){case"<":N+="&lt;";break;case">":N+="&gt;";break;case"&":N+="&amp;";break;case'"':N+="&quot;";break;default:N+=I;break}}return N},he=function(K){var N=1;K=typeof K>"u"?N*2:K;var M=m.getModuleCount()*N+K*2,I=K,R=M-K,W,z,V,ne,le,Q={"\u2588\u2588":"\u2588","\u2588 ":"\u2580"," \u2588":"\u2584","  ":" "},ve={"\u2588\u2588":"\u2580","\u2588 ":"\u2580"," \u2588":" ","  ":" "},me="";for(W=0;W<M;W+=2){for(V=Math.floor((W-I)/N),ne=Math.floor((W+1-I)/N),z=0;z<M;z+=1)le="\u2588",I<=z&&z<R&&I<=W&&W<R&&m.isDark(V,Math.floor((z-I)/N))&&(le=" "),I<=z&&z<R&&I<=W+1&&W+1<R&&m.isDark(ne,Math.floor((z-I)/N))?le+=" ":le+="\u2588",me+=K<1&&W+1>=R?ve[le]:Q[le];me+=`
`}return M%2&&K>0?me.substring(0,me.length-M-1)+Array(M+1).join("\u2580"):me.substring(0,me.length-1)};return m.createASCII=function(K,N){if(K=K||1,K<2)return he(N);K-=1,N=typeof N>"u"?K*2:N;var M=m.getModuleCount()*K+N*2,I=N,R=M-N,W,z,V,ne,le=Array(K+1).join("\u2588\u2588"),Q=Array(K+1).join("  "),ve="",me="";for(W=0;W<M;W+=1){for(V=Math.floor((W-I)/K),me="",z=0;z<M;z+=1)ne=1,I<=z&&z<R&&I<=W&&W<R&&m.isDark(V,Math.floor((z-I)/K))&&(ne=0),me+=ne?le:Q;for(V=0;V<K;V+=1)ve+=me+`
`}return ve.substring(0,ve.length-1)},m.renderTo2dContext=function(K,N){N=N||2;for(var M=m.getModuleCount(),I=0;I<M;I++)for(var R=0;R<M;R++)K.fillStyle=m.isDark(I,R)?"black":"white",K.fillRect(I*N,R*N,N,N)},m};F.stringToBytesFuncs={default:function(t){for(var s=[],o=0;o<t.length;o+=1){var y=t.charCodeAt(o);s.push(y&255)}return s}},F.stringToBytes=F.stringToBytesFuncs.default,F.createStringToBytes=function(t,s){var o=function(){for(var d=h(t),f=function(){var j=d.read();if(j==-1)throw"eof";return j},a=0,n={};;){var k=d.read();if(k==-1)break;var x=f(),m=f(),D=f(),q=String.fromCharCode(k<<8|x),H=m<<8|D;n[q]=H,a+=1}if(a!=s)throw a+" != "+s;return n}(),y=63;return function(d){for(var f=[],a=0;a<d.length;a+=1){var n=d.charCodeAt(a);if(n<128)f.push(n);else{var k=o[d.charAt(a)];typeof k=="number"?(k&255)==k?f.push(k):(f.push(k>>>8),f.push(k&255)):f.push(y)}}return f}};var e={MODE_NUMBER:1,MODE_ALPHA_NUM:2,MODE_8BIT_BYTE:4,MODE_KANJI:8},P={L:1,M:0,Q:3,H:2},T={PATTERN000:0,PATTERN001:1,PATTERN010:2,PATTERN011:3,PATTERN100:4,PATTERN101:5,PATTERN110:6,PATTERN111:7},A=function(){var t=[[],[6,18],[6,22],[6,26],[6,30],[6,34],[6,22,38],[6,24,42],[6,26,46],[6,28,50],[6,30,54],[6,32,58],[6,34,62],[6,26,46,66],[6,26,48,70],[6,26,50,74],[6,30,54,78],[6,30,56,82],[6,30,58,86],[6,34,62,90],[6,28,50,72,94],[6,26,50,74,98],[6,30,54,78,102],[6,28,54,80,106],[6,32,58,84,110],[6,30,58,86,114],[6,34,62,90,118],[6,26,50,74,98,122],[6,30,54,78,102,126],[6,26,52,78,104,130],[6,30,56,82,108,134],[6,34,60,86,112,138],[6,30,58,86,114,142],[6,34,62,90,118,146],[6,30,54,78,102,126,150],[6,24,50,76,102,128,154],[6,28,54,80,106,132,158],[6,32,58,84,110,136,162],[6,26,54,82,110,138,166],[6,30,58,86,114,142,170]],s=1335,o=7973,y=21522,d={},f=function(a){for(var n=0;a!=0;)n+=1,a>>>=1;return n};return d.getBCHTypeInfo=function(a){for(var n=a<<10;f(n)-f(s)>=0;)n^=s<<f(n)-f(s);return(a<<10|n)^y},d.getBCHTypeNumber=function(a){for(var n=a<<12;f(n)-f(o)>=0;)n^=o<<f(n)-f(o);return a<<12|n},d.getPatternPosition=function(a){return t[a-1]},d.getMaskFunction=function(a){switch(a){case T.PATTERN000:return function(n,k){return(n+k)%2==0};case T.PATTERN001:return function(n,k){return n%2==0};case T.PATTERN010:return function(n,k){return k%3==0};case T.PATTERN011:return function(n,k){return(n+k)%3==0};case T.PATTERN100:return function(n,k){return(Math.floor(n/2)+Math.floor(k/3))%2==0};case T.PATTERN101:return function(n,k){return n*k%2+n*k%3==0};case T.PATTERN110:return function(n,k){return(n*k%2+n*k%3)%2==0};case T.PATTERN111:return function(n,k){return(n*k%3+(n+k)%2)%2==0};default:throw"bad maskPattern:"+a}},d.getErrorCorrectPolynomial=function(a){for(var n=p([1],0),k=0;k<a;k+=1)n=n.multiply(p([1,S.gexp(k)],0));return n},d.getLengthInBits=function(a,n){if(1<=n&&n<10)switch(a){case e.MODE_NUMBER:return 10;case e.MODE_ALPHA_NUM:return 9;case e.MODE_8BIT_BYTE:return 8;case e.MODE_KANJI:return 8;default:throw"mode:"+a}else if(n<27)switch(a){case e.MODE_NUMBER:return 12;case e.MODE_ALPHA_NUM:return 11;case e.MODE_8BIT_BYTE:return 16;case e.MODE_KANJI:return 10;default:throw"mode:"+a}else if(n<41)switch(a){case e.MODE_NUMBER:return 14;case e.MODE_ALPHA_NUM:return 13;case e.MODE_8BIT_BYTE:return 16;case e.MODE_KANJI:return 12;default:throw"mode:"+a}else throw"type:"+n},d.getLostPoint=function(a){for(var n=a.getModuleCount(),k=0,x=0;x<n;x+=1)for(var m=0;m<n;m+=1){for(var D=0,q=a.isDark(x,m),H=-1;H<=1;H+=1)if(!(x+H<0||n<=x+H))for(var j=-1;j<=1;j+=1)m+j<0||n<=m+j||H==0&&j==0||q==a.isDark(x+H,m+j)&&(D+=1);D>5&&(k+=3+D-5)}for(var x=0;x<n-1;x+=1)for(var m=0;m<n-1;m+=1){var $=0;a.isDark(x,m)&&($+=1),a.isDark(x+1,m)&&($+=1),a.isDark(x,m+1)&&($+=1),a.isDark(x+1,m+1)&&($+=1),($==0||$==4)&&(k+=3)}for(var x=0;x<n;x+=1)for(var m=0;m<n-6;m+=1)a.isDark(x,m)&&!a.isDark(x,m+1)&&a.isDark(x,m+2)&&a.isDark(x,m+3)&&a.isDark(x,m+4)&&!a.isDark(x,m+5)&&a.isDark(x,m+6)&&(k+=40);for(var m=0;m<n;m+=1)for(var x=0;x<n-6;x+=1)a.isDark(x,m)&&!a.isDark(x+1,m)&&a.isDark(x+2,m)&&a.isDark(x+3,m)&&a.isDark(x+4,m)&&!a.isDark(x+5,m)&&a.isDark(x+6,m)&&(k+=40);for(var X=0,m=0;m<n;m+=1)for(var x=0;x<n;x+=1)a.isDark(x,m)&&(X+=1);var Z=Math.abs(100*X/n/n-50)/5;return k+=Z*10,k},d}(),S=function(){for(var t=new Array(256),s=new Array(256),o=0;o<8;o+=1)t[o]=1<<o;for(var o=8;o<256;o+=1)t[o]=t[o-4]^t[o-5]^t[o-6]^t[o-8];for(var o=0;o<255;o+=1)s[t[o]]=o;var y={};return y.glog=function(d){if(d<1)throw"glog("+d+")";return s[d]},y.gexp=function(d){for(;d<0;)d+=255;for(;d>=256;)d-=255;return t[d]},y}();function p(t,s){if(typeof t.length>"u")throw t.length+"/"+s;var o=function(){for(var d=0;d<t.length&&t[d]==0;)d+=1;for(var f=new Array(t.length-d+s),a=0;a<t.length-d;a+=1)f[a]=t[a+d];return f}(),y={};return y.getAt=function(d){return o[d]},y.getLength=function(){return o.length},y.multiply=function(d){for(var f=new Array(y.getLength()+d.getLength()-1),a=0;a<y.getLength();a+=1)for(var n=0;n<d.getLength();n+=1)f[a+n]^=S.gexp(S.glog(y.getAt(a))+S.glog(d.getAt(n)));return p(f,0)},y.mod=function(d){if(y.getLength()-d.getLength()<0)return y;for(var f=S.glog(y.getAt(0))-S.glog(d.getAt(0)),a=new Array(y.getLength()),n=0;n<y.getLength();n+=1)a[n]=y.getAt(n);for(var n=0;n<d.getLength();n+=1)a[n]^=S.gexp(S.glog(d.getAt(n))+f);return p(a,0).mod(d)},y}var w=function(){var t=[[1,26,19],[1,26,16],[1,26,13],[1,26,9],[1,44,34],[1,44,28],[1,44,22],[1,44,16],[1,70,55],[1,70,44],[2,35,17],[2,35,13],[1,100,80],[2,50,32],[2,50,24],[4,25,9],[1,134,108],[2,67,43],[2,33,15,2,34,16],[2,33,11,2,34,12],[2,86,68],[4,43,27],[4,43,19],[4,43,15],[2,98,78],[4,49,31],[2,32,14,4,33,15],[4,39,13,1,40,14],[2,121,97],[2,60,38,2,61,39],[4,40,18,2,41,19],[4,40,14,2,41,15],[2,146,116],[3,58,36,2,59,37],[4,36,16,4,37,17],[4,36,12,4,37,13],[2,86,68,2,87,69],[4,69,43,1,70,44],[6,43,19,2,44,20],[6,43,15,2,44,16],[4,101,81],[1,80,50,4,81,51],[4,50,22,4,51,23],[3,36,12,8,37,13],[2,116,92,2,117,93],[6,58,36,2,59,37],[4,46,20,6,47,21],[7,42,14,4,43,15],[4,133,107],[8,59,37,1,60,38],[8,44,20,4,45,21],[12,33,11,4,34,12],[3,145,115,1,146,116],[4,64,40,5,65,41],[11,36,16,5,37,17],[11,36,12,5,37,13],[5,109,87,1,110,88],[5,65,41,5,66,42],[5,54,24,7,55,25],[11,36,12,7,37,13],[5,122,98,1,123,99],[7,73,45,3,74,46],[15,43,19,2,44,20],[3,45,15,13,46,16],[1,135,107,5,136,108],[10,74,46,1,75,47],[1,50,22,15,51,23],[2,42,14,17,43,15],[5,150,120,1,151,121],[9,69,43,4,70,44],[17,50,22,1,51,23],[2,42,14,19,43,15],[3,141,113,4,142,114],[3,70,44,11,71,45],[17,47,21,4,48,22],[9,39,13,16,40,14],[3,135,107,5,136,108],[3,67,41,13,68,42],[15,54,24,5,55,25],[15,43,15,10,44,16],[4,144,116,4,145,117],[17,68,42],[17,50,22,6,51,23],[19,46,16,6,47,17],[2,139,111,7,140,112],[17,74,46],[7,54,24,16,55,25],[34,37,13],[4,151,121,5,152,122],[4,75,47,14,76,48],[11,54,24,14,55,25],[16,45,15,14,46,16],[6,147,117,4,148,118],[6,73,45,14,74,46],[11,54,24,16,55,25],[30,46,16,2,47,17],[8,132,106,4,133,107],[8,75,47,13,76,48],[7,54,24,22,55,25],[22,45,15,13,46,16],[10,142,114,2,143,115],[19,74,46,4,75,47],[28,50,22,6,51,23],[33,46,16,4,47,17],[8,152,122,4,153,123],[22,73,45,3,74,46],[8,53,23,26,54,24],[12,45,15,28,46,16],[3,147,117,10,148,118],[3,73,45,23,74,46],[4,54,24,31,55,25],[11,45,15,31,46,16],[7,146,116,7,147,117],[21,73,45,7,74,46],[1,53,23,37,54,24],[19,45,15,26,46,16],[5,145,115,10,146,116],[19,75,47,10,76,48],[15,54,24,25,55,25],[23,45,15,25,46,16],[13,145,115,3,146,116],[2,74,46,29,75,47],[42,54,24,1,55,25],[23,45,15,28,46,16],[17,145,115],[10,74,46,23,75,47],[10,54,24,35,55,25],[19,45,15,35,46,16],[17,145,115,1,146,116],[14,74,46,21,75,47],[29,54,24,19,55,25],[11,45,15,46,46,16],[13,145,115,6,146,116],[14,74,46,23,75,47],[44,54,24,7,55,25],[59,46,16,1,47,17],[12,151,121,7,152,122],[12,75,47,26,76,48],[39,54,24,14,55,25],[22,45,15,41,46,16],[6,151,121,14,152,122],[6,75,47,34,76,48],[46,54,24,10,55,25],[2,45,15,64,46,16],[17,152,122,4,153,123],[29,74,46,14,75,47],[49,54,24,10,55,25],[24,45,15,46,46,16],[4,152,122,18,153,123],[13,74,46,32,75,47],[48,54,24,14,55,25],[42,45,15,32,46,16],[20,147,117,4,148,118],[40,75,47,7,76,48],[43,54,24,22,55,25],[10,45,15,67,46,16],[19,148,118,6,149,119],[18,75,47,31,76,48],[34,54,24,34,55,25],[20,45,15,61,46,16]],s=function(d,f){var a={};return a.totalCount=d,a.dataCount=f,a},o={},y=function(d,f){switch(f){case P.L:return t[(d-1)*4+0];case P.M:return t[(d-1)*4+1];case P.Q:return t[(d-1)*4+2];case P.H:return t[(d-1)*4+3];default:return}};return o.getRSBlocks=function(d,f){var a=y(d,f);if(typeof a>"u")throw"bad rs block @ typeNumber:"+d+"/errorCorrectionLevel:"+f;for(var n=a.length/3,k=[],x=0;x<n;x+=1)for(var m=a[x*3+0],D=a[x*3+1],q=a[x*3+2],H=0;H<m;H+=1)k.push(s(D,q));return k},o}(),v=function(){var t=[],s=0,o={};return o.getBuffer=function(){return t},o.getAt=function(y){var d=Math.floor(y/8);return(t[d]>>>7-y%8&1)==1},o.put=function(y,d){for(var f=0;f<d;f+=1)o.putBit((y>>>d-f-1&1)==1)},o.getLengthInBits=function(){return s},o.putBit=function(y){var d=Math.floor(s/8);t.length<=d&&t.push(0),y&&(t[d]|=128>>>s%8),s+=1},o},u=function(t){var s=e.MODE_NUMBER,o=t,y={};y.getMode=function(){return s},y.getLength=function(a){return o.length},y.write=function(a){for(var n=o,k=0;k+2<n.length;)a.put(d(n.substring(k,k+3)),10),k+=3;k<n.length&&(n.length-k==1?a.put(d(n.substring(k,k+1)),4):n.length-k==2&&a.put(d(n.substring(k,k+2)),7))};var d=function(a){for(var n=0,k=0;k<a.length;k+=1)n=n*10+f(a.charAt(k));return n},f=function(a){if("0"<=a&&a<="9")return a.charCodeAt(0)-48;throw"illegal char :"+a};return y},r=function(t){var s=e.MODE_ALPHA_NUM,o=t,y={};y.getMode=function(){return s},y.getLength=function(f){return o.length},y.write=function(f){for(var a=o,n=0;n+1<a.length;)f.put(d(a.charAt(n))*45+d(a.charAt(n+1)),11),n+=2;n<a.length&&f.put(d(a.charAt(n)),6)};var d=function(f){if("0"<=f&&f<="9")return f.charCodeAt(0)-48;if("A"<=f&&f<="Z")return f.charCodeAt(0)-65+10;switch(f){case" ":return 36;case"$":return 37;case"%":return 38;case"*":return 39;case"+":return 40;case"-":return 41;case".":return 42;case"/":return 43;case":":return 44;default:throw"illegal char :"+f}};return y},l=function(t){var s=e.MODE_8BIT_BYTE,o=t,y=F.stringToBytes(t),d={};return d.getMode=function(){return s},d.getLength=function(f){return y.length},d.write=function(f){for(var a=0;a<y.length;a+=1)f.put(y[a],8)},d},g=function(t){var s=e.MODE_KANJI,o=t,y=F.stringToBytesFuncs.SJIS;if(!y)throw"sjis not supported.";(function(a,n){var k=y(a);if(k.length!=2||(k[0]<<8|k[1])!=n)throw"sjis not supported."})("\u53CB",38726);var d=y(t),f={};return f.getMode=function(){return s},f.getLength=function(a){return~~(d.length/2)},f.write=function(a){for(var n=d,k=0;k+1<n.length;){var x=(255&n[k])<<8|255&n[k+1];if(33088<=x&&x<=40956)x-=33088;else if(57408<=x&&x<=60351)x-=49472;else throw"illegal char at "+(k+1)+"/"+x;x=(x>>>8&255)*192+(x&255),a.put(x,13),k+=2}if(k<n.length)throw"illegal char at "+(k+1)},f},E=function(){var t=[],s={};return s.writeByte=function(o){t.push(o&255)},s.writeShort=function(o){s.writeByte(o),s.writeByte(o>>>8)},s.writeBytes=function(o,y,d){y=y||0,d=d||o.length;for(var f=0;f<d;f+=1)s.writeByte(o[f+y])},s.writeString=function(o){for(var y=0;y<o.length;y+=1)s.writeByte(o.charCodeAt(y))},s.toByteArray=function(){return t},s.toString=function(){var o="";o+="[";for(var y=0;y<t.length;y+=1)y>0&&(o+=","),o+=t[y];return o+="]",o},s},b=function(){var t=0,s=0,o=0,y="",d={},f=function(n){y+=String.fromCharCode(a(n&63))},a=function(n){if(!(n<0)){if(n<26)return 65+n;if(n<52)return 97+(n-26);if(n<62)return 48+(n-52);if(n==62)return 43;if(n==63)return 47}throw"n:"+n};return d.writeByte=function(n){for(t=t<<8|n&255,s+=8,o+=1;s>=6;)f(t>>>s-6),s-=6},d.flush=function(){if(s>0&&(f(t<<6-s),t=0,s=0),o%3!=0)for(var n=3-o%3,k=0;k<n;k+=1)y+="="},d.toString=function(){return y},d},h=function(t){var s=t,o=0,y=0,d=0,f={};f.read=function(){for(;d<8;){if(o>=s.length){if(d==0)return-1;throw"unexpected end of file./"+d}var n=s.charAt(o);if(o+=1,n=="=")return d=0,-1;if(n.match(/^\s$/))continue;y=y<<6|a(n.charCodeAt(0)),d+=6}var k=y>>>d-8&255;return d-=8,k};var a=function(n){if(65<=n&&n<=90)return n-65;if(97<=n&&n<=122)return n-97+26;if(48<=n&&n<=57)return n-48+52;if(n==43)return 62;if(n==47)return 63;throw"c:"+n};return f},i=function(t,s){var o=t,y=s,d=new Array(t*s),f={};f.setPixel=function(x,m,D){d[m*o+x]=D},f.write=function(x){x.writeString("GIF87a"),x.writeShort(o),x.writeShort(y),x.writeByte(128),x.writeByte(0),x.writeByte(0),x.writeByte(0),x.writeByte(0),x.writeByte(0),x.writeByte(255),x.writeByte(255),x.writeByte(255),x.writeString(","),x.writeShort(0),x.writeShort(0),x.writeShort(o),x.writeShort(y),x.writeByte(0);var m=2,D=n(m);x.writeByte(m);for(var q=0;D.length-q>255;)x.writeByte(255),x.writeBytes(D,q,255),q+=255;x.writeByte(D.length-q),x.writeBytes(D,q,D.length-q),x.writeByte(0),x.writeString(";")};var a=function(x){var m=x,D=0,q=0,H={};return H.write=function(j,$){if(j>>>$)throw"length over";for(;D+$>=8;)m.writeByte(255&(j<<D|q)),$-=8-D,j>>>=8-D,q=0,D=0;q=j<<D|q,D=D+$},H.flush=function(){D>0&&m.writeByte(q)},H},n=function(x){for(var m=1<<x,D=(1<<x)+1,q=x+1,H=k(),j=0;j<m;j+=1)H.add(String.fromCharCode(j));H.add(String.fromCharCode(m)),H.add(String.fromCharCode(D));var $=E(),X=a($);X.write(m,q);var Z=0,te=String.fromCharCode(d[Z]);for(Z+=1;Z<d.length;){var ie=String.fromCharCode(d[Z]);Z+=1,H.contains(te+ie)?te=te+ie:(X.write(H.indexOf(te),q),H.size()<4095&&(H.size()==1<<q&&(q+=1),H.add(te+ie)),te=ie)}return X.write(H.indexOf(te),q),X.write(D,q),X.flush(),$.toByteArray()},k=function(){var x={},m=0,D={};return D.add=function(q){if(D.contains(q))throw"dup key:"+q;x[q]=m,m+=1},D.size=function(){return m},D.indexOf=function(q){return x[q]},D.contains=function(q){return typeof x[q]<"u"},D};return f},c=function(t,s,o){for(var y=i(t,s),d=0;d<s;d+=1)for(var f=0;f<t;f+=1)y.setPixel(f,d,o(f,d));var a=E();y.write(a);for(var n=b(),k=a.toByteArray(),x=0;x<k.length;x+=1)n.writeByte(k[x]);return n.flush(),"data:image/gif;base64,"+n};return F}();(function(){qrcode.stringToBytesFuncs["UTF-8"]=function(F){function e(P){for(var T=[],A=0;A<P.length;A++){var S=P.charCodeAt(A);S<128?T.push(S):S<2048?T.push(192|S>>6,128|S&63):S<55296||S>=57344?T.push(224|S>>12,128|S>>6&63,128|S&63):(A++,S=65536+((S&1023)<<10|P.charCodeAt(A)&1023),T.push(240|S>>18,128|S>>12&63,128|S>>6&63,128|S&63))}return T}return e(F)}})(),function(F){typeof define=="function"&&define.amd?define([],F):typeof exports=="object"&&(module.exports=F())}(function(){return qrcode}),window.PK=function(){const F=[],e=["Device","Calculate","Security","Generate","Text","Developer"],P=["Developer"];function T(t){if(!e.includes(t.category))throw new Error(`Unknown category for ${t.id}`);F.push(t)}const A=(t,s="")=>`<svg class="ico ${s}"><use href="#${t}"/></svg>`,S=(t="Copy")=>`<button class="copy-btn" type="button" data-copy>${A("i-copy")}<span>${t}</span></button>`,p=t=>`
    <label class="dropzone">
      <input type="file" id="${t}">
      ${A("i-upload","dz-icon")}
      <span class="dz-text"><strong>Choose a file</strong> or drag it here</span>
    </label>`,w=(t,s,o="")=>`
    <div class="card result">
      <div class="result-head">
        <span class="field-label" id="${t}Label">${s}</span>
        ${S()}
      </div>
      <output id="${t}" class="mono"></output>
      <p class="status" id="${t}Status">${o}</p>
    </div>`;async function v(t){try{return await navigator.clipboard.writeText(t),!0}catch{const s=document.createElement("textarea");s.value=t,s.style.position="fixed",s.style.opacity="0",document.body.appendChild(s),s.select();let o=!1;try{o=document.execCommand("copy")}catch{}return s.remove(),o}}function u(t,s){const o=t.querySelector("span"),y=t.querySelector("use"),d=o.textContent;t.addEventListener("click",async()=>{const f=await v(s());o.textContent=f?"Copied":"Failed",f&&(y.setAttribute("href","#i-check"),t.classList.add("copied")),setTimeout(()=>{o.textContent=d,y.setAttribute("href","#i-copy"),t.classList.remove("copied")},1400)})}function r(t){const s=t.closest(".dropzone"),o=s.querySelector(".dz-text"),y=o.innerHTML;["dragenter","dragover"].forEach(f=>s.addEventListener(f,()=>s.classList.add("dragover"))),["dragleave","drop"].forEach(f=>s.addEventListener(f,()=>s.classList.remove("dragover")));const d=()=>{const f=t.files[0];s.classList.toggle("has-file",!!f),f?o.textContent=f.name:o.innerHTML=y};return t.addEventListener("change",d),{clear(){t.value="",d()}}}function l(t,s,o=!1){t.textContent=s,t.classList.toggle("error",!!o)}const g=t=>String(t).replace(/[&<>"']/g,s=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"})[s]),E=t=>t.toLocaleString()+(t===1?" byte":" bytes");function b(t){const s=Math.floor(4294967296/t)*t,o=new Uint32Array(1);let y;do crypto.getRandomValues(o),y=o[0];while(y>=s);return y%t}function h(t,s=150){let o;return(...y)=>{clearTimeout(o),o=setTimeout(()=>t(...y),s)}}function i(t,s){const o=document.createElement("a");o.href=s,o.download=t,document.body.appendChild(o),o.click(),o.remove()}function c(t){const s=new Intl.RelativeTimeFormat(void 0,{numeric:"auto"}),o=Math.round((t.getTime()-Date.now())/1e3),y=[["year",31536e3],["month",2592e3],["week",604800],["day",86400],["hour",3600],["minute",60],["second",1]];for(const[d,f]of y)if(Math.abs(o)>=f||d==="second")return s.format(Math.round(o/f),d)}return{apps:F,CATEGORIES:e,COLLAPSED_BY_DEFAULT:P,register:T,icon:A,copyButton:S,dropzone:p,resultCard:w,copyText:v,setupCopy:u,setupDropzone:r,setStatus:l,escapeHTML:g,formatBytes:E,randomInt:b,debounce:h,download:i,relativeTime:c}}(),PK.register({id:"gps",title:"GPS Location",desc:"Live latitude, longitude, accuracy, altitude, speed and heading.",icon:"i-pin",category:"Device",keywords:"gps location coordinates latitude longitude altitude speed heading compass geolocation",html:`
    <div class="card gps-control">
      <div class="gps-state">
        <span class="gps-dot" id="gpsDot"></span>
        <div>
          <div class="gps-state-title" id="gpsStateTitle">Not tracking</div>
          <div class="status" id="gpsStatus" style="margin:0">Your location stays on this device. Tap Start to allow access.</div>
        </div>
      </div>
      <button class="btn btn-primary btn-sm" id="gpsToggle" type="button">${PK.icon("i-pin")}<span>Start</span></button>
    </div>

    <div class="card">
      <div class="result-head">
        <span class="field-label">Coordinates</span>
        <div class="btn-row" style="margin:0">
          <a class="btn btn-ghost btn-sm" id="gpsMap" target="_blank" rel="noopener" hidden>${PK.icon("i-arrow")}Open map</a>
          ${PK.copyButton()}
        </div>
      </div>
      <output id="gpsCoords" class="mono big-out"></output>
      <div class="out-list" style="margin-top:12px">
        <div class="out-row"><span class="out-name">Degrees, minutes, seconds</span><span class="out-val" id="gpsDms"></span>${PK.copyButton()}</div>
        <div class="out-row"><span class="out-name">geo: link</span><span class="out-val" id="gpsGeo"></span>${PK.copyButton()}</div>
      </div>
    </div>

    <div class="card">
      <div class="stats gps-stats">
        <div class="stat"><div class="stat-v" id="gpsAcc">\u2014</div><div class="stat-l">Accuracy</div></div>
        <div class="stat"><div class="stat-v" id="gpsAlt">\u2014</div><div class="stat-l">Altitude</div></div>
        <div class="stat"><div class="stat-v" id="gpsSpeed">\u2014</div><div class="stat-l">Speed</div></div>
        <div class="stat gps-heading-stat">
          <svg class="gps-compass" viewBox="0 0 48 48" aria-hidden="true">
            <circle cx="24" cy="24" r="21"/>
            <text x="24" y="10">N</text>
            <path id="gpsNeedle" d="M24 9 29 27 24 24 19 27Z"/>
          </svg>
          <div><div class="stat-v" id="gpsHeading">\u2014</div><div class="stat-l">Heading</div></div>
        </div>
      </div>
      <p class="status" id="gpsMoveNote">Speed and heading appear while you\u2019re moving and the device has a real GPS fix.</p>
    </div>

    <div class="card">
      <h2 class="card-title">Details</h2>
      <table class="kv">
        <tr><th>Latitude</th><td id="gpsLat">\u2014</td></tr>
        <tr><th>Longitude</th><td id="gpsLon">\u2014</td></tr>
        <tr><th>Altitude accuracy</th><td id="gpsAltAcc">\u2014</td></tr>
        <tr><th>Last update</th><td id="gpsTime">\u2014</td></tr>
        <tr><th>Updates received</th><td id="gpsCount">0</td></tr>
      </table>
    </div>`,init(F,e){const P=e("#gpsToggle"),T=P.querySelector("span"),A=e("#gpsStatus"),S=e("#gpsStateTitle"),p=e("#gpsDot"),w=e("#gpsMap"),[v,u,r]=F.querySelectorAll("[data-copy]"),l=["N","NNE","NE","ENE","E","ESE","SE","SSE","S","SSW","SW","WSW","W","WNW","NW","NNW"];let g=null,E=0,b=null;PK.setupCopy(v,()=>e("#gpsCoords").textContent),PK.setupCopy(u,()=>e("#gpsDms").textContent),PK.setupCopy(r,()=>e("#gpsGeo").textContent),[v,u,r].forEach(f=>{f.disabled=!0});const h=(f,a)=>f.toLocaleString(void 0,{maximumFractionDigits:a,minimumFractionDigits:a}),i=f=>f>=1e3?`${h(f/1e3,2)} km`:`${h(f,f<10?1:0)} m`;function c(f,a,n){const k=Math.abs(f),x=Math.floor(k),m=(k-x)*60,D=Math.floor(m),q=(m-D)*60;return`${x}\xB0${String(D).padStart(2,"0")}\u2032${q.toFixed(1).padStart(4,"0")}\u2033${f>=0?a:n}`}function t(f,a,n,k=!1){p.className="gps-dot "+f,S.textContent=a,PK.setStatus(A,n,k)}function s(f){const a=f.coords;E++,b=f;const n=a.latitude.toFixed(6),k=a.longitude.toFixed(6);e("#gpsCoords").textContent=`${n}, ${k}`,e("#gpsDms").textContent=`${c(a.latitude,"N","S")} ${c(a.longitude,"E","W")}`,e("#gpsGeo").textContent=`geo:${n},${k}`,e("#gpsLat").textContent=`${n}\xB0`,e("#gpsLon").textContent=`${k}\xB0`,e("#gpsAcc").textContent=`\xB1${i(a.accuracy)}`,e("#gpsAlt").textContent=a.altitude==null?"\u2014":i(a.altitude),e("#gpsAltAcc").textContent=a.altitudeAccuracy==null?"Not reported":`\xB1${i(a.altitudeAccuracy)}`;const x=a.speed!=null&&!isNaN(a.speed);e("#gpsSpeed").textContent=x?`${h(a.speed*3.6,1)} km/h`:"\u2014",e("#gpsSpeed").title=x?`${h(a.speed,1)} m/s \xB7 ${h(a.speed*2.23694,1)} mph`:"";const m=a.heading!=null&&!isNaN(a.heading);e("#gpsHeading").textContent=m?`${Math.round(a.heading)}\xB0 ${l[Math.round(a.heading/22.5)%16]}`:"\u2014",e("#gpsNeedle").style.transform=m?`rotate(${a.heading}deg)`:"",F.querySelector(".gps-compass").classList.toggle("on",m),e("#gpsMoveNote").hidden=x||m,e("#gpsTime").textContent=new Date(f.timestamp).toLocaleTimeString(),e("#gpsCount").textContent=E,w.href=`https://www.openstreetmap.org/?mlat=${n}&mlon=${k}#map=17/${n}/${k}`,w.hidden=!1,[v,u,r].forEach(q=>{q.disabled=!1});const D=a.accuracy<=20?"Good GPS fix":a.accuracy<=100?"Fair fix":"Rough position (Wi-Fi or cell based)";t("live","Tracking",`${D} \xB7 accuracy \xB1${i(a.accuracy)}`)}function o(f){const a={1:"Location permission was denied. Allow location for this site in your browser settings, then tap Start again.",2:"Your position is unavailable. Check that location services are turned on for your device and browser.",3:"Timed out waiting for a position. Move somewhere with a clearer view of the sky and try again."};(f.code===1||!b)&&d(),t("error",f.code===1?"Permission denied":"No position",a[f.code]||f.message,!0)}function y(){if(!("geolocation"in navigator)){t("error","Not supported","This browser has no location support.",!0);return}if(!window.isSecureContext){t("error","Needs HTTPS","Location only works on a secure (https) connection.",!0);return}t("searching","Finding you\u2026","Waiting for a position. The first fix can take a few seconds outdoors."),g=navigator.geolocation.watchPosition(s,o,{enableHighAccuracy:!0,maximumAge:0,timeout:3e4}),T.textContent="Stop",P.classList.replace("btn-primary","btn-ghost")}function d(){g!==null&&navigator.geolocation.clearWatch(g),g=null,T.textContent=b?"Resume":"Start",P.classList.replace("btn-ghost","btn-primary"),b?t("idle","Paused","Showing the last position. Tap Resume for live updates."):t("idle","Not tracking","Your location stays on this device. Tap Start to allow access.")}P.addEventListener("click",()=>g===null?y():d()),window.addEventListener("hashchange",()=>setTimeout(()=>{F.hidden&&g!==null&&d()}))}}),PK.register({id:"compass",title:"Compass",desc:"A live compass using your phone\u2019s direction sensor.",icon:"i-compass",category:"Device",keywords:"compass heading direction north bearing magnetometer orientation",html:`
    <div class="card gps-control">
      <div class="gps-state">
        <span class="gps-dot" id="cmpDot"></span>
        <div>
          <div class="gps-state-title" id="cmpStateTitle">Not running</div>
          <div class="status" id="cmpStatus" style="margin:0">Tap Start, then hold your phone flat with the top pointing ahead.</div>
        </div>
      </div>
      <button class="btn btn-primary btn-sm" id="cmpToggle" type="button">${PK.icon("i-compass")}<span>Start</span></button>
    </div>

    <div class="card cmp-card">
      <div class="cmp-wrap">
        <svg class="cmp-dial" viewBox="0 0 200 200" aria-hidden="true">
          <g id="cmpRose" class="cmp-rose">
            <circle cx="100" cy="100" r="92" class="cmp-ring"/>
            <g id="cmpTicks"></g>
            <text x="100" y="34" class="cmp-n">N</text>
            <text x="168" y="101" class="cmp-c">E</text>
            <text x="100" y="168" class="cmp-c">S</text>
            <text x="32" y="101" class="cmp-c">W</text>
            <path d="M100 48 108 100 100 94 92 100Z" class="cmp-north"/>
            <path d="M100 152 108 100 100 106 92 100Z" class="cmp-south"/>
            <circle cx="100" cy="100" r="5" class="cmp-hub"/>
          </g>
          <path d="M100 2 107 15 93 15Z" class="cmp-lubber"/>
        </svg>
      </div>
      <div class="cmp-readout">
        <div class="cmp-deg" id="cmpDeg">\u2014</div>
        <div class="cmp-dir" id="cmpDir">Waiting for the sensor</div>
      </div>
      <p class="status" id="cmpNote">Shows magnetic north. Keep away from magnets, laptops and metal for the best reading.</p>
    </div>

    <div class="card">
      <div class="out-list">
        <div class="out-row"><span class="out-name">Bearing</span><span class="out-val" id="cmpBearing"></span>${PK.copyButton()}</div>
        <div class="out-row"><span class="out-name">Sensor accuracy</span><span class="out-val" id="cmpAcc"></span><span></span></div>
        <div class="out-row"><span class="out-name">Source</span><span class="out-val" id="cmpSource"></span><span></span></div>
      </div>
    </div>`,init(F,e){const P=e("#cmpToggle"),T=P.querySelector("span"),A=e("#cmpStatus"),S=e("#cmpRose"),p=["North","North-northeast","Northeast","East-northeast","East","East-southeast","Southeast","South-southeast","South","South-southwest","Southwest","West-southwest","West","West-northwest","Northwest","North-northwest"],w=["N","NNE","NE","ENE","E","ESE","SE","SSE","S","SSW","SW","WSW","W","WNW","NW","NNW"],v=F.querySelector("[data-copy]");PK.setupCopy(v,()=>e("#cmpBearing").textContent),v.disabled=!0,e("#cmpTicks").innerHTML=Array.from({length:36},(d,f)=>{const a=f%3===0;return`<line x1="100" y1="${a?12:14}" x2="100" y2="${a?24:20}" class="${a?"cmp-tick-l":"cmp-tick"}" transform="rotate(${f*10} 100 100)"/>`}).join("");let u=!1,r=null,l=null,g=0,E=null,b=null,h=0;function i(d,f,a,n=!1){e("#cmpDot").className="gps-dot "+d,e("#cmpStateTitle").textContent=f,PK.setStatus(A,a,n)}const c=()=>screen.orientation&&typeof screen.orientation.angle=="number"?screen.orientation.angle:typeof window.orientation=="number"?window.orientation:0;function t(d){let f=null,a="";if(typeof d.webkitCompassHeading=="number"&&!isNaN(d.webkitCompassHeading)){f=d.webkitCompassHeading,a="iOS compass";const n=d.webkitCompassAccuracy;e("#cmpAcc").textContent=typeof n=="number"&&n>=0?`\xB1${Math.round(n)}\xB0`:"Not reported",e("#cmpNote").textContent=n>25?"Low accuracy: move your phone in a figure-of-eight to calibrate.":"Shows magnetic north. Keep away from magnets, laptops and metal for the best reading."}else if(d.absolute&&typeof d.alpha=="number")f=360-d.alpha,a="Absolute device orientation",e("#cmpAcc").textContent="Not reported";else if(typeof d.alpha=="number"){y(),i("error","No compass","This device only reports relative rotation, not direction. It has no usable compass sensor.",!0);return}f!==null&&(f=((f+c())%360+360)%360,clearTimeout(b),h++,l===null&&(g=f),l=f,e("#cmpSource").textContent=a,h===1&&i("live","Running","Hold your phone flat. The red needle points to magnetic north."),E||(E=requestAnimationFrame(s)))}function s(){if(E=null,l===null)return;const d=(l-g+540)%360-180;g+=Math.abs(d)<.2?d:d*.2,S.style.transform=`rotate(${-g}deg)`;const f=Math.round((g%360+360)%360)%360,a=Math.round(f/22.5)%16;e("#cmpDeg").textContent=`${f}\xB0`,e("#cmpDir").textContent=p[a],e("#cmpBearing").textContent=`${f}\xB0 ${w[a]}`,v.disabled=!1,u&&Math.abs(d)>=.2&&(E=requestAnimationFrame(s))}async function o(){if(!("DeviceOrientationEvent"in window)){i("error","Not supported","This browser can\u2019t read direction sensors.",!0);return}if(!window.isSecureContext){i("error","Needs HTTPS","The compass only works on a secure (https) connection.",!0);return}if(typeof DeviceOrientationEvent.requestPermission=="function")try{if(await DeviceOrientationEvent.requestPermission()!=="granted"){i("error","Permission denied","Motion & orientation access was denied. Allow it for this site in your browser settings (on iPhone, reload the page to be asked again), then tap Start.",!0);return}}catch{i("error","Permission needed","Couldn\u2019t ask for motion & orientation access. Tap Start again.",!0);return}r="ondeviceorientationabsolute"in window?"deviceorientationabsolute":"deviceorientation",window.addEventListener(r,t),u=!0,h=0,T.textContent="Stop",P.classList.replace("btn-primary","btn-ghost"),i("searching","Starting\u2026","Waiting for the direction sensor."),b=setTimeout(()=>{h||(y(),i("error","No compass found","No direction readings arrived. Most laptops and desktops have no compass. Try on a phone.",!0))},3e3)}function y(){r&&window.removeEventListener(r,t),r=null,u=!1,clearTimeout(b),T.textContent="Start",P.classList.replace("btn-ghost","btn-primary"),h&&i("idle","Paused","Showing the last direction. Tap Start for live updates.")}P.addEventListener("click",()=>u?y():o()),window.addEventListener("hashchange",()=>setTimeout(()=>{F.hidden&&u&&y()}))}}),PK.register({id:"flashlight",title:"Screen Flashlight",desc:"Turn your whole screen into a light, with steady, SOS and strobe modes.",icon:"i-flashlight",category:"Device",keywords:"flashlight torch light lamp sos morse emergency strobe signal screen",html:`
    <div class="card fl-card">
      <button class="fl-power" id="flPower" type="button" aria-label="Turn the light on">
        <span class="fl-glow" id="flGlow"></span>
        ${PK.icon("i-flashlight")}
      </button>
      <div class="fl-power-label">Tap to turn on</div>
      <p class="status" id="flStatus">Fills the screen with light. Tap anywhere on the light, or press Esc, to turn it off.</p>
    </div>

    <div class="card">
      <div class="field">
        <span class="field-label">Mode</span>
        <div class="segmented" role="radiogroup" aria-label="Mode">
          <label><input type="radio" name="flMode" value="steady" checked><span>Steady</span></label>
          <label><input type="radio" name="flMode" value="sos"><span>SOS</span></label>
          <label><input type="radio" name="flMode" value="strobe"><span>Strobe</span></label>
        </div>
      </div>
      <p class="muted fl-help" id="flHelp"></p>

      <div class="field" id="flSpeedField" hidden>
        <label class="field-label" for="flSpeed">Strobe speed <span class="val" id="flSpeedVal"></span></label>
        <input type="range" id="flSpeed" min="1" max="8" step="1" value="3">
      </div>

      <div class="field" id="flUnitField" hidden>
        <label class="field-label" for="flUnit">SOS speed <span class="val" id="flUnitVal"></span></label>
        <input type="range" id="flUnit" min="150" max="500" step="50" value="250">
      </div>

      <div class="field">
        <span class="field-label">Colour</span>
        <div class="fl-colors" id="flColors" role="radiogroup" aria-label="Colour"></div>
      </div>

      <div class="field">
        <label class="field-label" for="flLevel">Brightness <span class="val" id="flLevelVal"></span></label>
        <input type="range" id="flLevel" min="10" max="100" step="5" value="100">
      </div>

      <p class="status fl-warn" id="flWarn" hidden>Flashing light can trigger seizures in people with photosensitive epilepsy.</p>
    </div>

    <div class="card">
      <div class="card-title">Tips</div>
      <ul class="tip-list muted">
        <li>Turn your phone\u2019s screen brightness all the way up. Web pages can\u2019t change it for you.</li>
        <li>Red light keeps your night vision. Warm light is easier on the eyes for reading.</li>
        <li>SOS repeats three short, three long, three short flashes (\xB7\xB7\xB7 \u2014 \u2014 \u2014 \xB7\xB7\xB7), the international distress signal.</li>
        <li>The screen stays awake while the light is on, where your browser allows it.</li>
      </ul>
    </div>`,init(F,e){const P=[{id:"white",name:"White",value:"#ffffff"},{id:"warm",name:"Warm",value:"#ffd9a0"},{id:"red",name:"Red",value:"#ff1a1a"},{id:"amber",name:"Amber",value:"#ffb000"},{id:"green",name:"Green",value:"#22e05a"},{id:"blue",name:"Blue",value:"#3b82ff"}],T={steady:"A constant light.",sos:"Flashes the SOS distress signal in Morse code, over and over.",strobe:"Flashes on and off quickly, to get attention."},A=[["S",[1,1,1]],["O",[3,3,3]],["S",[1,1,1]]];let S=P[0],p="steady",w=!1,v=null,u=null,r=null,l=null,g=null;e("#flColors").innerHTML=P.map((a,n)=>`<label class="fl-color" title="${a.name}"><input type="radio" name="flColor" value="${a.id}"${n?"":" checked"}><span style="--c:${a.value}"></span><em>${a.name}</em></label>`).join("");function E(){p=F.querySelector('input[name="flMode"]:checked').value,S=P.find(n=>n.id===F.querySelector('input[name="flColor"]:checked').value),e("#flHelp").textContent=T[p],e("#flSpeedField").hidden=p!=="strobe",e("#flUnitField").hidden=p!=="sos",e("#flWarn").hidden=p==="steady",e("#flSpeedVal").textContent=`${e("#flSpeed").value} flashes/s`;const a=Number(e("#flUnit").value);e("#flUnitVal").textContent=a<=200?"Fast":a>=400?"Slow":"Normal",e("#flLevelVal").textContent=`${e("#flLevel").value}%`,e("#flGlow").style.background=S.value,w&&s()}F.addEventListener("input",a=>{a.target.matches("input")&&E()}),E();function b(){r=document.createElement("div"),r.className="fl-overlay",r.tabIndex=-1,r.setAttribute("role","button"),r.setAttribute("aria-label","Turn the light off"),r.innerHTML='<div class="fl-light"></div><div class="fl-caption"></div><div class="fl-hint">Tap to turn off</div>',l=r.querySelector(".fl-light"),g=r.querySelector(".fl-caption"),r.addEventListener("click",d),r.addEventListener("keydown",a=>{["Escape","Enter"," "].includes(a.key)&&(a.preventDefault(),d())}),document.body.appendChild(r)}const h=a=>{l.style.opacity=a?Number(e("#flLevel").value)/100:0};function i(){g.textContent="",h(!0)}function c(){g.textContent="";const a=500/Number(e("#flSpeed").value);let n=!0;const k=()=>{h(n),n=!n,v=setTimeout(k,a)};k()}function t(){const a=Number(e("#flUnit").value),n=[];A.forEach(([,m],D)=>{m.forEach((q,H)=>{n.push([!0,q,D]),n.push([!1,H<m.length-1?1:D<A.length-1?3:7,D])})});let k=0;const x=()=>{const[m,D,q]=n[k];h(m),g.innerHTML=A.map(([H],j)=>`<span${j===q?' class="on"':""}>${H}</span>`).join(""),k=(k+1)%n.length,v=setTimeout(x,D*a)};x()}function s(){clearTimeout(v),l.style.background=S.value,r.classList.toggle("flashing",p!=="steady"),{steady:i,strobe:c,sos:t}[p]()}async function o(){if(!(!("wakeLock"in navigator)||document.visibilityState!=="visible"))try{u=await navigator.wakeLock.request("screen"),u.addEventListener("release",()=>{u=null})}catch{}}async function y(){if(w)return;w=!0,r||b(),r.hidden=!1,document.documentElement.classList.add("fl-active"),s(),r.focus({preventScroll:!0});const a=r.requestFullscreen||r.webkitRequestFullscreen;if(a)try{await a.call(r)}catch{}o(),PK.setStatus(e("#flStatus"),"Light is on.")}function d(){if(!w)return;if(w=!1,clearTimeout(v),r.hidden=!0,document.documentElement.classList.remove("fl-active"),document.fullscreenElement||document.webkitFullscreenElement)try{Promise.resolve((document.exitFullscreen||document.webkitExitFullscreen).call(document)).catch(()=>{})}catch{}u&&(u.release().catch(()=>{}),u=null),PK.setStatus(e("#flStatus"),"Fills the screen with light. Tap anywhere on the light, or press Esc, to turn it off."),F.hidden||e("#flPower").focus({preventScroll:!0})}e("#flPower").addEventListener("click",y);const f=()=>{w&&!(document.fullscreenElement||document.webkitFullscreenElement)&&d()};document.addEventListener("fullscreenchange",f),document.addEventListener("webkitfullscreenchange",f),document.addEventListener("visibilitychange",()=>{w&&!u&&o()}),window.addEventListener("hashchange",()=>setTimeout(()=>{F.hidden&&w&&d()}))}}),PK.register({id:"level",title:"Bubble Level",desc:"A spirit level for surfaces and edges, using your phone\u2019s tilt sensor.",icon:"i-level",category:"Device",keywords:"bubble level spirit level inclinometer tilt angle slope plumb flat surface shelf picture",html:`
    <div class="card gps-control">
      <div class="gps-state">
        <span class="gps-dot" id="lvDot"></span>
        <div>
          <div class="gps-state-title" id="lvStateTitle">Not running</div>
          <div class="status" id="lvStatus" style="margin:0">Tap Start, then lay your phone flat or stand it on an edge.</div>
        </div>
      </div>
      <button class="btn btn-primary btn-sm" id="lvToggle" type="button">${PK.icon("i-level")}<span>Start</span></button>
    </div>

    <div class="card lv-card" id="lvCard">
      <div class="lv-mode" id="lvMode">Lay flat</div>
      <svg class="lv-dial" id="lvDial" viewBox="0 0 200 200" aria-hidden="true">
        <circle cx="100" cy="100" r="94" class="lv-ring"/>
        <circle cx="100" cy="100" r="62" class="lv-guide"/>
        <circle cx="100" cy="100" r="31" class="lv-guide"/>
        <path d="M100 6v188M6 100h188" class="lv-cross"/>
        <circle cx="100" cy="100" r="15" class="lv-target"/>
        <circle cx="100" cy="100" r="13" class="lv-bubble" id="lvBubble"/>
      </svg>
      <svg class="lv-tube" id="lvTube" viewBox="0 0 300 64" aria-hidden="true" hidden>
        <rect x="4" y="12" width="292" height="40" rx="20" class="lv-ring"/>
        <path d="M128 12v40M172 12v40" class="lv-cross"/>
        <ellipse cx="150" cy="32" rx="20" ry="14" class="lv-bubble" id="lvTubeBubble"/>
      </svg>
      <div class="lv-readout">
        <div class="lv-deg" id="lvDeg">\u2014</div>
        <div class="lv-sub" id="lvSub">Waiting for the sensor</div>
      </div>
      <div class="btn-row lv-actions">
        <button class="btn btn-ghost btn-sm" id="lvZero" type="button" disabled>Calibrate</button>
        <button class="btn btn-ghost btn-sm" id="lvReset" type="button" hidden>Reset calibration</button>
      </div>
      <p class="status" id="lvNote">To calibrate, put the phone on a surface you know is level and tap Calibrate.</p>
    </div>

    <div class="card">
      <div class="out-list">
        <div class="out-row"><span class="out-name">Left / right</span><span class="out-val" id="lvX"></span><span></span></div>
        <div class="out-row"><span class="out-name">Front / back</span><span class="out-val" id="lvY"></span><span></span></div>
        <div class="out-row"><span class="out-name">Slope</span><span class="out-val" id="lvSlope"></span>${PK.copyButton()}</div>
      </div>
    </div>`,init(F,e){const P=e("#lvToggle"),T=P.querySelector("span"),A=e("#lvStatus"),S=F.querySelector("[data-copy]");PK.setupCopy(S,()=>e("#lvSlope").textContent),S.disabled=!0;const p=.5,w=10,v=n=>n*180/Math.PI,u=n=>n*Math.PI/180,r=n=>`${n.toFixed(1)}\xB0`;let l=!1,g=0,E=null,b=null,h=null,i=!1,c=null;const t={x:0,y:0,edge:0};function s(n,k,x,m=!1){e("#lvDot").className="gps-dot "+n,e("#lvStateTitle").textContent=k,PK.setStatus(A,x,m)}const o=()=>screen.orientation&&typeof screen.orientation.angle=="number"?screen.orientation.angle:typeof window.orientation=="number"?window.orientation:0;function y(n){if(typeof n.beta!="number"||typeof n.gamma!="number")return;const k=u(n.beta),x=u(n.gamma);let m=-Math.sin(x)*Math.cos(k),D=Math.sin(k);const q=Math.cos(x)*Math.cos(k),H=u(o());[m,D]=[m*Math.cos(H)-D*Math.sin(H),m*Math.sin(H)+D*Math.cos(H)],clearTimeout(E),g++,h?(h.x+=(m-h.x)*.25,h.y+=(D-h.y)*.25,h.z+=(q-h.z)*.25):h={x:m,y:D,z:q},g===1&&s("live","Running","Lay the phone flat for a surface, or stand it on an edge."),b||(b=requestAnimationFrame(d))}function d(){if(b=null,!h||F.hidden)return;const n=Math.abs(h.z)>.8;e("#lvDial").toggleAttribute("hidden",!n),e("#lvTube").toggleAttribute("hidden",n);let k;if(n){const x=Math.abs(h.z),m=v(Math.atan2(h.x,x))-t.x,D=v(Math.atan2(h.y,x))-t.y,q=Math.hypot(m,D);c={flat:n,x:m,y:D},k=q<p;let H=m/w,j=-D/w;const $=Math.hypot(H,j);$>1&&(H/=$,j/=$),e("#lvBubble").setAttribute("cx",(100+H*79).toFixed(1)),e("#lvBubble").setAttribute("cy",(100+j*79).toFixed(1)),e("#lvMode").textContent="Surface",e("#lvDeg").textContent=r(q),e("#lvSub").textContent=k?"Level":`Raise the ${m<0?"right":"left"} side ${r(Math.abs(m))}, the ${D<0?"top":"bottom"} ${r(Math.abs(D))}`,e("#lvX").textContent=`${r(Math.abs(m))} ${Math.abs(m)<.05?"":m>0?"right side high":"left side high"}`.trim(),e("#lvY").textContent=`${r(Math.abs(D))} ${Math.abs(D)<.05?"":D>0?"top high":"bottom high"}`.trim(),e("#lvSlope").textContent=`${r(q)} (${(Math.tan(u(q))*100).toFixed(1)}%)`}else{const x=v(Math.atan2(h.x,h.y)),m=(x-Math.round(x/90)*90-t.edge+540)%360-180;c={flat:n,edge:m+t.edge},k=Math.abs(m)<p;const D=Math.max(-1,Math.min(1,m/w));e("#lvTubeBubble").setAttribute("cx",(150+D*124).toFixed(1)),e("#lvMode").textContent="Edge",e("#lvDeg").textContent=r(Math.abs(m)),e("#lvSub").textContent=k?"Level":`Lower the ${m>0?"right":"left"} end`,e("#lvX").textContent=r(Math.abs(m)),e("#lvY").textContent="",e("#lvSlope").textContent=`${r(Math.abs(m))} (${(Math.tan(u(Math.abs(m)))*100).toFixed(1)}%)`}if(e("#lvCard").classList.toggle("is-level",k),k&&!i&&navigator.vibrate)try{navigator.vibrate(25)}catch{}i=k,S.disabled=!1,e("#lvZero").disabled=!1}e("#lvZero").addEventListener("click",()=>{c&&(c.flat?(t.x+=c.x,t.y+=c.y):t.edge=c.edge,e("#lvReset").hidden=!1,PK.setStatus(e("#lvNote"),`Calibrated the ${c.flat?"surface":"edge"} level. It lasts until you reload the page.`),d())}),e("#lvReset").addEventListener("click",()=>{t.x=t.y=t.edge=0,e("#lvReset").hidden=!0,PK.setStatus(e("#lvNote"),"To calibrate, put the phone on a surface you know is level and tap Calibrate."),d()});async function f(){if(!("DeviceOrientationEvent"in window)){s("error","Not supported","This browser can\u2019t read tilt sensors.",!0);return}if(!window.isSecureContext){s("error","Needs HTTPS","The level only works on a secure (https) connection.",!0);return}if(typeof DeviceOrientationEvent.requestPermission=="function")try{if(await DeviceOrientationEvent.requestPermission()!=="granted"){s("error","Permission denied","Motion & orientation access was denied. Allow it for this site in your browser settings (on iPhone, reload the page to be asked again), then tap Start.",!0);return}}catch{s("error","Permission needed","Couldn\u2019t ask for motion & orientation access. Tap Start again.",!0);return}window.addEventListener("deviceorientation",y),l=!0,g=0,h=null,T.textContent="Stop",P.classList.replace("btn-primary","btn-ghost"),s("searching","Starting\u2026","Waiting for the tilt sensor."),E=setTimeout(()=>{g||(a(),s("error","No tilt sensor found","No tilt readings arrived. Most laptops and desktops have no tilt sensor. Try on a phone.",!0))},3e3)}function a(){window.removeEventListener("deviceorientation",y),l=!1,clearTimeout(E),T.textContent="Start",P.classList.replace("btn-ghost","btn-primary"),g&&s("idle","Paused","Showing the last reading. Tap Start for live updates.")}P.addEventListener("click",()=>l?a():f()),window.addEventListener("hashchange",()=>setTimeout(()=>{F.hidden&&l&&a()}))}}),PK.register({id:"sound",title:"Sound Meter",desc:"Measure how loud it is around you, in approximate decibels.",icon:"i-sound",category:"Device",keywords:"sound meter decibel db noise level loudness microphone mic volume spl",html:`
    <div class="card gps-control">
      <div class="gps-state">
        <span class="gps-dot" id="sndDot"></span>
        <div>
          <div class="gps-state-title" id="sndStateTitle">Not listening</div>
          <div class="status" id="sndStatus" style="margin:0">Sound is measured on this device and never recorded or sent. Tap Start to allow the microphone.</div>
        </div>
      </div>
      <button class="btn btn-primary btn-sm" id="sndToggle" type="button">${PK.icon("i-sound")}<span>Start</span></button>
    </div>

    <div class="card snd-card">
      <div class="snd-now"><span id="sndNow">\u2014</span><small>dB</small></div>
      <div class="snd-level" id="sndLevel">Waiting for the microphone</div>
      <div class="snd-bar" aria-hidden="true"><span id="sndBar"></span><i id="sndPeak"></i></div>
      <div class="snd-scale" aria-hidden="true"><span>20</span><span>40</span><span>60</span><span>80</span><span>100</span><span>120</span></div>
      <canvas class="snd-graph" id="sndGraph" width="600" height="140" aria-label="Loudness over the last minute" role="img"></canvas>
    </div>

    <div class="card">
      <div class="stats">
        <div class="stat"><div class="stat-v" id="sndMin">\u2014</div><div class="stat-l">Minimum</div></div>
        <div class="stat"><div class="stat-v" id="sndAvg">\u2014</div><div class="stat-l">Average</div></div>
        <div class="stat"><div class="stat-v" id="sndMax">\u2014</div><div class="stat-l">Maximum</div></div>
        <div class="stat"><div class="stat-v" id="sndTime">0:00</div><div class="stat-l">Duration</div></div>
      </div>
      <div class="btn-row">
        <button class="btn btn-ghost btn-sm" id="sndReset" type="button">Reset</button>
      </div>
    </div>

    <div class="card">
      <div class="field">
        <label class="field-label" for="sndCal">Calibration <span class="val" id="sndCalVal"></span></label>
        <input type="range" id="sndCal" min="-20" max="20" step="1" value="0">
      </div>
      <p class="status">Phone microphones vary, so readings are estimates, often within 5\u201310 dB. If you have a real sound meter, adjust this until both agree.</p>
      <table class="kv snd-ref">
        <tr><th>30 dB</th><td>Whisper, quiet bedroom</td></tr>
        <tr><th>60 dB</th><td>Normal conversation</td></tr>
        <tr><th>80 dB</th><td>Busy traffic: long exposure can damage hearing</td></tr>
        <tr><th>100 dB</th><td>Motorbike, concert: harmful within minutes</td></tr>
        <tr><th>120 dB</th><td>Siren up close: pain threshold</td></tr>
      </table>
    </div>`,init(F,e){const P=e("#sndToggle"),T=P.querySelector("span"),A=e("#sndStatus"),S=e("#sndGraph"),p=S.getContext("2d"),w=100,v=600;let u=null,r=null,l=null,g=null,E=null,b=!1,h=null,i=0,c=0,t=[],s,o=0,y=0;function d(){s={min:1/0,max:-1/0,energy:0,n:0,start:b?performance.now():0,elapsed:0},t=[],["sndMin","sndAvg","sndMax"].forEach(j=>{e("#"+j).textContent="\u2014"}),e("#sndTime").textContent="0:00",D()}function f(j,$,X,Z=!1){e("#sndDot").className="gps-dot "+j,e("#sndStateTitle").textContent=$,PK.setStatus(A,X,Z)}const a=()=>Number(e("#sndCal").value),n=()=>{e("#sndCalVal").textContent=`${a()>0?"+":""}${a()} dB`};e("#sndCal").addEventListener("input",n),n();function k(j){return j<40?["Quiet","ok"]:j<60?["Moderate","ok"]:j<80?["Loud","warn"]:j<100?["Very loud","bad"]:["Dangerous","bad"]}const x=j=>Math.max(0,Math.min(100,(j-20)/100*100));function m(j){if(E=requestAnimationFrame(m),F.hidden)return;l.getFloatTimeDomainData(g);let $=0;for(let he=0;he<g.length;he++)$+=g[he]*g[he];const X=Math.sqrt($/g.length),Z=Math.max(0,20*Math.log10(Math.max(X,1e-7))+w+a()),te=i?Math.min(j-i,250):16;if(i=j,h=h===null?Z:h+(Z-h)*(1-Math.exp(-te/125)),(h>o||j-y>1500)&&(o=h,y=j),e("#sndBar").style.width=x(h)+"%",e("#sndBar").dataset.level=k(h)[1],e("#sndPeak").style.left=x(o)+"%",j-c<100)return;c=j;const[ie,ue]=k(h);e("#sndNow").textContent=Math.round(h),e("#sndLevel").textContent=ie,e("#sndLevel").className="snd-level "+ue,s.min=Math.min(s.min,h),s.max=Math.max(s.max,h),s.energy+=Math.pow(10,h/10),s.n++,e("#sndMin").textContent=Math.round(s.min),e("#sndMax").textContent=Math.round(s.max),e("#sndAvg").textContent=Math.round(10*Math.log10(s.energy/s.n));const fe=Math.floor((s.elapsed+j-s.start)/1e3);e("#sndTime").textContent=`${Math.floor(fe/60)}:${String(fe%60).padStart(2,"0")}`,t.push(h),t.length>v&&t.shift(),D()}function D(){const j=S.clientWidth||600,$=S.clientHeight||140,X=window.devicePixelRatio||1;S.width!==Math.round(j*X)&&(S.width=Math.round(j*X),S.height=Math.round($*X));const Z=getComputedStyle(F);p.setTransform(X,0,0,X,0,0),p.clearRect(0,0,j,$);const te=he=>$-(Math.max(20,Math.min(120,he))-20)/100*$;p.strokeStyle=Z.getPropertyValue("--border"),p.lineWidth=1,p.font=`10px ${Z.getPropertyValue("--font")}`,p.fillStyle=Z.getPropertyValue("--muted");for(const he of[40,60,80,100])p.beginPath(),p.moveTo(0,te(he)+.5),p.lineTo(j,te(he)+.5),p.stroke(),p.fillText(String(he),4,te(he)-3);if(t.length<2)return;const ie=j/(v-1),ue=j-(t.length-1)*ie,fe=Z.getPropertyValue("--accent");p.beginPath(),t.forEach((he,K)=>K?p.lineTo(ue+K*ie,te(he)):p.moveTo(ue,te(he))),p.strokeStyle=fe,p.lineWidth=2,p.lineJoin="round",p.stroke(),p.lineTo(j,$),p.lineTo(ue,$),p.closePath(),p.globalAlpha=.12,p.fillStyle=fe,p.fill(),p.globalAlpha=1}async function q(){if(!navigator.mediaDevices||!navigator.mediaDevices.getUserMedia){f("error",window.isSecureContext?"Not supported":"Needs HTTPS",window.isSecureContext?"This browser can\u2019t use the microphone.":"The microphone only works on a secure (https) connection.",!0);return}f("searching","Starting\u2026","Waiting for microphone access.");try{u=await navigator.mediaDevices.getUserMedia({audio:{echoCancellation:!1,noiseSuppression:!1,autoGainControl:!1}})}catch($){const X={NotAllowedError:"Microphone access was denied. Allow it for this site in your browser settings, then tap Start.",NotFoundError:"No microphone was found on this device.",NotReadableError:"The microphone is busy in another app. Close it and tap Start again."}[$.name]||`Couldn\u2019t start the microphone (${$.name||$.message}).`;f("error",$.name==="NotAllowedError"?"Permission denied":"No microphone",X,!0);return}const j=window.AudioContext||window.webkitAudioContext;r=new j,r.state==="suspended"&&await r.resume().catch(()=>{}),l=r.createAnalyser(),l.fftSize=2048,g=new Float32Array(l.fftSize),r.createMediaStreamSource(u).connect(l),b=!0,h=null,i=0,c=0,o=0,s.start=performance.now(),T.textContent="Stop",P.classList.replace("btn-primary","btn-ghost"),f("live","Listening","Measuring. Nothing is recorded."),u.getAudioTracks()[0].addEventListener("ended",()=>H()),E=requestAnimationFrame(m)}function H(){b&&(b=!1,cancelAnimationFrame(E),s.elapsed+=performance.now()-s.start,u&&u.getTracks().forEach(j=>j.stop()),r&&r.close().catch(()=>{}),u=r=l=null,T.textContent="Start",P.classList.replace("btn-ghost","btn-primary"),f("idle","Paused","The microphone is off. Tap Start to measure again."))}e("#sndReset").addEventListener("click",d),P.addEventListener("click",()=>b?H():q()),window.addEventListener("hashchange",()=>setTimeout(()=>{F.hidden&&b&&H()})),d(),this.redraw=D},onShow(){this.redraw&&requestAnimationFrame(this.redraw)}});const QRSCAN_V=(document.currentScript&&document.currentScript.src.match(/\?v=\d+/)||[""])[0];PK.register({id:"qrscan",title:"QR Scanner",desc:"Scan QR codes with your camera or from an image.",icon:"i-scan",category:"Device",keywords:"qr scanner reader scan barcode camera decode code wifi link",html:`
    <div class="card gps-control">
      <div class="gps-state">
        <span class="gps-dot" id="qsDot"></span>
        <div>
          <div class="gps-state-title" id="qsStateTitle">Camera off</div>
          <div class="status" id="qsStatus" style="margin:0">Codes are decoded on this device. Tap Start to allow the camera.</div>
        </div>
      </div>
      <button class="btn btn-primary btn-sm" id="qsToggle" type="button">${PK.icon("i-scan")}<span>Start</span></button>
    </div>

    <div class="card qs-cam" id="qsCam" hidden>
      <div class="qs-view">
        <video id="qsVideo" playsinline muted></video>
        <div class="qs-frame" aria-hidden="true"></div>
      </div>
      <div class="btn-row qs-cam-actions">
        <button class="btn btn-ghost btn-sm" id="qsSwitch" type="button" hidden>Switch camera</button>
        <button class="btn btn-ghost btn-sm" id="qsTorch" type="button" hidden aria-pressed="false">Torch</button>
      </div>
    </div>

    <div class="card result" id="qsResultCard" hidden>
      <div class="result-head">
        <span class="field-label" id="qsKind">Text</span>
        <div class="btn-row" style="margin:0">
          <a class="btn btn-ghost btn-sm" id="qsOpen" target="_blank" rel="noopener noreferrer" hidden>${PK.icon("i-arrow")}Open link</a>
          ${PK.copyButton()}
        </div>
      </div>
      <output id="qsResult" class="mono qs-result"></output>
      <div class="out-list qs-wifi" id="qsWifi" hidden></div>
      <p class="status" id="qsResultNote"></p>
      <div class="btn-row"><button class="btn btn-primary btn-sm" id="qsAgain" type="button" hidden>${PK.icon("i-scan")}Scan another</button></div>
    </div>

    <div class="card">
      <span class="field-label">Scan an image</span>
      ${PK.dropzone("qsFile")}
      <p class="status" id="qsFileStatus">A screenshot or photo of a QR code.</p>
    </div>

    <div class="card" id="qsHistoryCard" hidden>
      <div class="result-head">
        <span class="field-label">Recent scans</span>
        <button class="btn btn-ghost btn-sm" id="qsClear" type="button">Clear</button>
      </div>
      <div class="out-list" id="qsHistory"></div>
      <p class="status">Kept only until you close the page.</p>
    </div>`,init(F,e){const P=e("#qsToggle"),T=P.querySelector("span"),A=e("#qsStatus"),S=e("#qsVideo"),p=document.createElement("canvas"),w=p.getContext("2d",{willReadFrequently:!0}),v=e("#qsResultCard [data-copy]");PK.setupCopy(v,()=>e("#qsResult").textContent);const u=PK.setupDropzone(e("#qsFile"));let r=null,l=!1,g=null,E,b=null,h="environment",i=!1;const c=[];function t(m,D,q,H=!1){e("#qsDot").className="gps-dot "+m,e("#qsStateTitle").textContent=D,PK.setStatus(A,q,H)}async function s(){if(E!==void 0)return E;if(E=null,"BarcodeDetector"in window)try{(await window.BarcodeDetector.getSupportedFormats()).includes("qr_code")&&(E=new window.BarcodeDetector({formats:["qr_code"]}))}catch{}return E}function o(){return window.jsQR?Promise.resolve(window.jsQR):(b||(b=new Promise((m,D)=>{const q=document.createElement("script");q.src=`js/vendor/jsqr.js${QRSCAN_V}`,q.onload=()=>window.jsQR?m(window.jsQR):D(new Error("decoder missing")),q.onerror=()=>{b=null,D(new Error("Couldn\u2019t load the QR decoder."))},document.head.appendChild(q)})),b)}async function y(m,D,q,H){const j=await s();if(j){const ie=await j.detect(m);return ie.length?ie[0].rawValue:null}const $=await o(),X=Math.min(1,(H?1200:720)/Math.max(D,q));p.width=Math.max(1,Math.round(D*X)),p.height=Math.max(1,Math.round(q*X)),w.drawImage(m,0,0,p.width,p.height);const Z=w.getImageData(0,0,p.width,p.height),te=$(Z.data,Z.width,Z.height,{inversionAttempts:H?"attemptBoth":"dontInvert"});return te?te.data:null}function d(m){if(!/^WIFI:/i.test(m))return null;const D={},q=/([A-Z]+):((?:\\.|[^;\\])*);/gi;let H;for(;H=q.exec(m.slice(5));)D[H[1].toUpperCase()]=H[2].replace(/\\(.)/g,"$1");return D.S!==void 0?D:null}function f(m,D){e("#qsResultCard").hidden=!1,e("#qsResult").textContent=m;const q=e("#qsOpen"),H=e("#qsWifi");q.hidden=!0,H.hidden=!0;let j="Text",$="",X=null;try{X=new URL(m.trim())}catch{}const Z=d(m);if(X&&/^https?:$/.test(X.protocol))j="Link",q.href=X.href,q.hidden=!1,$=`Goes to ${X.hostname}. Check it\u2019s a site you expect before opening.`;else if(X&&/^(mailto|tel|sms|geo):$/.test(X.protocol))j={"mailto:":"Email","tel:":"Phone number","sms:":"Text message","geo:":"Location"}[X.protocol];else if(Z){j="Wi-Fi network";const te=[["Network",Z.S],["Password",Z.P||""],["Security",Z.T||"None"]];H.innerHTML=te.map(([ie,ue],fe)=>`<div class="out-row"><span class="out-name">${ie}</span><span class="out-val">${PK.escapeHTML(ue)}</span>${fe<2?PK.copyButton():"<span></span>"}</div>`).join(""),H.querySelectorAll("[data-copy]").forEach((ie,ue)=>PK.setupCopy(ie,()=>te[ue][1])),H.hidden=!1,$="Copy the password, then join the network in your Wi-Fi settings."}e("#qsKind").textContent=j,e("#qsResultNote").textContent=$||`${m.length} characters.`,e("#qsAgain").hidden=D!=="camera",a(m,j)}function a(m,D){const q=c.findIndex(H=>H.text===m);q>=0&&c.splice(q,1),c.unshift({text:m,kind:D,at:new Date}),c.length=Math.min(c.length,10),e("#qsHistoryCard").hidden=!1,e("#qsHistory").innerHTML=c.map(H=>`<div class="out-row"><span class="out-name">${H.kind} \xB7 ${H.at.toLocaleTimeString([],{hour:"2-digit",minute:"2-digit"})}</span><span class="out-val">${PK.escapeHTML(H.text)}</span>${PK.copyButton()}</div>`).join(""),e("#qsHistory").querySelectorAll("[data-copy]").forEach((H,j)=>PK.setupCopy(H,()=>c[j].text))}e("#qsClear").addEventListener("click",()=>{c.length=0,e("#qsHistoryCard").hidden=!0});async function n(){if(l){if(!F.hidden&&S.readyState>=2&&S.videoWidth)try{const m=await y(S,S.videoWidth,S.videoHeight,!1);if(m&&l){if(navigator.vibrate)try{navigator.vibrate(40)}catch{}x("Found a code. Tap Scan another to keep going."),f(m,"camera"),e("#qsResultCard").scrollIntoView({behavior:"smooth",block:"nearest"});return}}catch(m){x(),t("error","Decoder failed",m.message||"Couldn\u2019t decode the camera picture.",!0);return}g=setTimeout(n,120)}}async function k(){if(!navigator.mediaDevices||!navigator.mediaDevices.getUserMedia){t("error",window.isSecureContext?"Not supported":"Needs HTTPS",window.isSecureContext?"This browser can\u2019t use the camera. You can still scan an image below.":"The camera only works on a secure (https) connection.",!0);return}t("searching","Starting\u2026","Waiting for camera access.");try{r=await navigator.mediaDevices.getUserMedia({audio:!1,video:{facingMode:{ideal:h},width:{ideal:1280},height:{ideal:720}}})}catch(q){const H={NotAllowedError:"Camera access was denied. Allow it for this site in your browser settings, then tap Start.",NotFoundError:"No camera was found. You can still scan an image below.",NotReadableError:"The camera is busy in another app. Close it and tap Start again.",OverconstrainedError:"This camera isn\u2019t available. Tap Start to try again."}[q.name]||`Couldn\u2019t start the camera (${q.name||q.message}).`;t("error",q.name==="NotAllowedError"?"Permission denied":"No camera",H,!0);return}S.srcObject=r;try{await S.play()}catch{}l=!0,e("#qsCam").hidden=!1,T.textContent="Stop",P.classList.replace("btn-primary","btn-ghost"),t("live","Scanning","Point the camera at a QR code."),e("#qsAgain").hidden=!0;try{const q=(await navigator.mediaDevices.enumerateDevices()).filter(H=>H.kind==="videoinput");e("#qsSwitch").hidden=q.length<2}catch{e("#qsSwitch").hidden=!0}const m=r.getVideoTracks()[0],D=m.getCapabilities?m.getCapabilities():{};i=!1,e("#qsTorch").hidden=!D.torch,e("#qsTorch").setAttribute("aria-pressed","false"),m.addEventListener("ended",()=>x()),n()}function x(m){clearTimeout(g),r&&r.getTracks().forEach(q=>q.stop()),r=null,S.srcObject=null;const D=l;l=!1,e("#qsCam").hidden=!0,T.textContent="Start",P.classList.replace("btn-ghost","btn-primary"),D&&t("idle","Camera off",m||"Tap Start to scan again.")}e("#qsSwitch").addEventListener("click",()=>{h=h==="environment"?"user":"environment",x(),k()}),e("#qsTorch").addEventListener("click",async()=>{const m=r&&r.getVideoTracks()[0];if(m)try{await m.applyConstraints({advanced:[{torch:!i}]}),i=!i,e("#qsTorch").setAttribute("aria-pressed",String(i)),e("#qsTorch").classList.toggle("btn-primary",i),e("#qsTorch").classList.toggle("btn-ghost",!i)}catch{e("#qsTorch").hidden=!0}}),P.addEventListener("click",()=>l?x():k()),e("#qsAgain").addEventListener("click",k),window.addEventListener("hashchange",()=>setTimeout(()=>{F.hidden&&l&&x()})),e("#qsFile").addEventListener("change",async()=>{const m=e("#qsFile").files[0],D=e("#qsFileStatus");if(!m)return;if(!m.type.startsWith("image/")){PK.setStatus(D,"That isn\u2019t an image. Choose a PNG, JPEG or similar.",!0);return}PK.setStatus(D,"Reading\u2026");let q;try{q=await createImageBitmap(m)}catch{q=await new Promise((H,j)=>{const $=new Image;$.onload=()=>H($),$.onerror=j,$.src=URL.createObjectURL(m)}).catch(()=>null)}if(!q){PK.setStatus(D,"Couldn\u2019t open this image.",!0);return}try{const H=await y(q,q.width,q.height,!0);H?(PK.setStatus(D,`Found a code in ${m.name}.`),f(H,"file")):PK.setStatus(D,"No QR code found. Try a sharper or closer picture.",!0)}catch(H){PK.setStatus(D,H.message||"Couldn\u2019t decode this image.",!0)}q.src&&q.src.startsWith("blob:")&&URL.revokeObjectURL(q.src),u.clear()})}}),PK.register({id:"nfc",title:"NFC Reader",desc:"Read NFC tags and stickers with your phone (Chrome on Android).",icon:"i-nfc",category:"Device",keywords:"nfc ndef tag sticker reader rfid contactless serial uid scan",html:`
    <div class="card gps-control">
      <div class="gps-state">
        <span class="gps-dot" id="nfcDot"></span>
        <div>
          <div class="gps-state-title" id="nfcStateTitle">Not scanning</div>
          <div class="status" id="nfcStatus" style="margin:0">Tap Start, then hold a tag against the back of your phone.</div>
        </div>
      </div>
      <button class="btn btn-primary btn-sm" id="nfcToggle" type="button">${PK.icon("i-nfc")}<span>Start</span></button>
    </div>

    <div class="card nfc-unsupported" id="nfcUnsupported" hidden>
      <div class="card-title">NFC isn\u2019t available in this browser</div>
      <p class="muted">Web pages can read NFC tags only in <strong>Chrome on Android</strong>, on a phone with NFC. iPhone and desktop browsers don\u2019t let websites use NFC, so this tool can\u2019t work there.</p>
    </div>

    <div class="card nfc-wait" id="nfcWait" hidden>
      <div class="nfc-pulse" aria-hidden="true">${PK.icon("i-nfc")}</div>
      <p class="muted">Hold a tag flat against the back of your phone, near the camera, for a second.</p>
    </div>

    <div class="card" id="nfcReadsCard" hidden>
      <div class="result-head">
        <span class="field-label">Tags read</span>
        <button class="btn btn-ghost btn-sm" id="nfcClear" type="button">Clear</button>
      </div>
      <div id="nfcReads" class="nfc-reads"></div>
    </div>

    <div class="card">
      <div class="card-title">Good to know</div>
      <ul class="tip-list muted">
        <li>Only tags with NDEF data (links, text, contact cards) show their contents. Bank cards, ID cards and most door or transit cards are locked and can\u2019t be read by web pages.</li>
        <li>NFC must be turned on in your phone\u2019s settings.</li>
        <li>Scanning stops when you leave this page or switch apps.</li>
      </ul>
    </div>`,init(F,e){const P=e("#nfcToggle"),T=P.querySelector("span"),A=e("#nfcStatus"),S="NDEFReader"in window,p=[];let w=null,v=null;function u(c,t,s,o=!1){e("#nfcDot").className="gps-dot "+c,e("#nfcStateTitle").textContent=t,PK.setStatus(A,s,o)}S||(e("#nfcUnsupported").hidden=!1,P.disabled=!0,u("error","Not supported","This browser has no Web NFC."));const r=(c,t=256)=>{const s=Math.min(c.byteLength,t),o=[];for(let y=0;y<s;y++)o.push(c.getUint8(y).toString(16).padStart(2,"0"));return o.join(" ")+(c.byteLength>t?` \u2026 (${c.byteLength} bytes)`:"")},l=(c,t="utf-8")=>{try{return new TextDecoder(t).decode(c)}catch{return new TextDecoder().decode(c)}};function g(c,t=0){const s=c.data;let o=c.recordType,y="";const d=[];switch(c.recordType){case"empty":y="(empty)";break;case"text":o="Text",y=s?l(s,c.encoding||"utf-8"):"",c.lang&&d.push(`language ${c.lang}`);break;case"url":case"absolute-url":o="Link",y=s?l(s):"";break;case"mime":o=`File (${c.mediaType})`,s&&/^(text\/|application\/(json|xml)|text\/vcard)/i.test(c.mediaType||"")?y=l(s):s&&(y=r(s));break;case"smart-poster":{o="Smart poster";let f=[];try{f=c.toRecords()||[]}catch{}y=f.map(a=>{const n=g(a,t+1);return`${n.type}: ${n.value}`}).join(`
`);break}case"unknown":o="Unknown",y=s?r(s):"";break;default:o=`Custom (${c.recordType})`,y=s?r(s):""}return c.id&&d.push(`id ${c.id}`),{type:o,value:y,extra:d.join(" \xB7 ")}}function E(){e("#nfcReadsCard").hidden=p.length===0;const c=e("#nfcReads");c.innerHTML=p.map((s,o)=>`
        <div class="nfc-read">
          <div class="nfc-read-head">
            <strong>Tag ${p.length-o}</strong>
            <span class="muted">${s.at.toLocaleTimeString()}</span>
          </div>
          <div class="out-list">
            <div class="out-row"><span class="out-name">Serial number</span><span class="out-val">${PK.escapeHTML(s.serial)}</span>${s.serial?PK.copyButton():"<span></span>"}</div>
            ${s.records.length?s.records.map(y=>`
              <div class="out-row"><span class="out-name">${PK.escapeHTML(y.type)}${y.extra?`<br><small>${PK.escapeHTML(y.extra)}</small>`:""}</span>
              <span class="out-val nfc-val">${PK.escapeHTML(y.value)}</span>${y.value?PK.copyButton():"<span></span>"}</div>`).join(""):'<div class="out-row"><span class="out-name">Records</span><span class="out-val">No NDEF records (blank or unformatted tag)</span><span></span></div>'}
          </div>
        </div>`).join("");const t=p.flatMap(s=>[...s.serial?[s.serial]:[],...s.records.filter(o=>o.value).map(o=>o.value)]);c.querySelectorAll("[data-copy]").forEach((s,o)=>PK.setupCopy(s,()=>t[o]))}function b(c){const t=[];try{for(const s of c.message.records)t.push(g(s))}catch{}if(p.unshift({at:new Date,serial:c.serialNumber||"",records:t}),p.length=Math.min(p.length,20),navigator.vibrate)try{navigator.vibrate(40)}catch{}u("live","Scanning",`Read a tag with ${t.length} record${t.length===1?"":"s"}. Hold another tag to read it.`),E()}async function h(){if(S){w=new AbortController,v=new window.NDEFReader,v.onreading=b,v.onreadingerror=()=>u("live","Scanning","Couldn\u2019t read that tag. It may be locked, a type web pages can\u2019t read, or moved away too quickly.",!0),u("searching","Starting\u2026","Waiting for NFC permission.");try{await v.scan({signal:w.signal})}catch(c){w=null;const t={NotAllowedError:"NFC access was denied. Allow it for this site in Chrome\u2019s site settings, then tap Start.",NotSupportedError:"NFC is turned off or this phone has none. Turn on NFC in your phone\u2019s settings, then tap Start.",NotReadableError:"NFC is busy. Close other apps using it and tap Start again."}[c.name]||`Couldn\u2019t start NFC (${c.name||c.message}).`;u("error",c.name==="NotAllowedError"?"Permission denied":"NFC unavailable",t,!0);return}T.textContent="Stop",P.classList.replace("btn-primary","btn-ghost"),e("#nfcWait").hidden=!1,u("live","Scanning","Hold a tag against the back of your phone.")}}function i(){w&&(w.abort(),w=null,v&&(v.onreading=v.onreadingerror=null,v=null),T.textContent="Start",P.classList.replace("btn-ghost","btn-primary"),e("#nfcWait").hidden=!0,u("idle","Stopped","Tap Start to read more tags."))}e("#nfcClear").addEventListener("click",()=>{p.length=0,E()}),P.addEventListener("click",()=>w?i():h()),window.addEventListener("hashchange",()=>setTimeout(()=>{F.hidden&&w&&i()}))}}),PK.register({id:"percent",title:"Percentage Calculator",desc:"Percent of a number, percentage change, increases, discounts and more.",icon:"i-percent",category:"Calculate",keywords:"percent percentage calculator increase decrease change discount tip tax markup ratio",html:`
    <div class="card pc-card" data-calc="of">
      <div class="card-title">Percent of a number</div>
      <div class="pc-line">
        <span>What is</span>
        <span class="pc-grp"><input class="input pc-in" data-arg="a" inputmode="decimal" autocomplete="off" aria-label="Percent" value="15"><span>% of</span></span>
        <span class="pc-grp"><input class="input pc-in" data-arg="b" inputmode="decimal" autocomplete="off" aria-label="Number" value="80"><span>?</span></span>
      </div>
      <div class="pc-result"><output class="pc-out"></output>${PK.copyButton()}</div>
      <p class="status pc-note"></p>
    </div>

    <div class="card pc-card" data-calc="ratio">
      <div class="card-title">What percent is it?</div>
      <div class="pc-line">
        <span class="pc-grp"><input class="input pc-in" data-arg="a" inputmode="decimal" autocomplete="off" aria-label="Part" value="30"><span>is what % of</span></span>
        <span class="pc-grp"><input class="input pc-in" data-arg="b" inputmode="decimal" autocomplete="off" aria-label="Whole" value="120"><span>?</span></span>
      </div>
      <div class="pc-result"><output class="pc-out"></output>${PK.copyButton()}</div>
      <p class="status pc-note"></p>
    </div>

    <div class="card pc-card" data-calc="change">
      <div class="card-title">Percentage change</div>
      <div class="pc-line">
        <span>From</span>
        <span class="pc-grp"><input class="input pc-in" data-arg="a" inputmode="decimal" autocomplete="off" aria-label="Old value" value="50"><span>to</span></span>
        <input class="input pc-in" data-arg="b" inputmode="decimal" autocomplete="off" aria-label="New value" value="65">
      </div>
      <div class="pc-result"><output class="pc-out"></output>${PK.copyButton()}</div>
      <p class="status pc-note"></p>
    </div>

    <div class="card pc-card" data-calc="adjust">
      <div class="card-title">Increase or decrease by a percent</div>
      <div class="pc-line">
        <input class="input pc-in" data-arg="b" inputmode="decimal" autocomplete="off" aria-label="Number" value="200">
        <select class="input pc-sel" data-arg="op" aria-label="Increase or decrease">
          <option value="1">plus</option>
          <option value="-1" selected>minus</option>
        </select>
        <span class="pc-grp"><input class="input pc-in" data-arg="a" inputmode="decimal" autocomplete="off" aria-label="Percent" value="25"><span>%</span></span>
      </div>
      <div class="pc-result"><output class="pc-out"></output>${PK.copyButton()}</div>
      <p class="status pc-note"></p>
    </div>

    <div class="card pc-card" data-calc="whole">
      <div class="card-title">Find the whole</div>
      <div class="pc-line">
        <span class="pc-grp"><input class="input pc-in" data-arg="a" inputmode="decimal" autocomplete="off" aria-label="Part" value="45"><span>is</span></span>
        <span class="pc-grp"><input class="input pc-in" data-arg="b" inputmode="decimal" autocomplete="off" aria-label="Percent" value="30"><span>% of what?</span></span>
      </div>
      <div class="pc-result"><output class="pc-out"></output>${PK.copyButton()}</div>
      <p class="status pc-note"></p>
    </div>`,init(F){const e=p=>{const w=String(p).replace(/[\s,_%]/g,"");return w===""||!/^[-+]?(\d+\.?\d*|\.\d+)(e[-+]?\d+)?$/i.test(w)?NaN:Number(w)},P=p=>Number(p.toPrecision(12)),T=p=>{const w=Math.abs(p);return w!==0&&(w>=1e15||w<1e-6)?p.toExponential(6).replace(/\.?0+e/,"e"):p.toLocaleString("en-US",{maximumFractionDigits:8})},A=p=>String(P(p)),S={of:({a:p,b:w})=>{const v=P(p/100*w);return{value:v,text:T(v),note:`${T(p)}% of ${T(w)} is ${T(v)}.`}},ratio:({a:p,b:w})=>{if(w===0)return{error:"The whole can\u2019t be zero."};const v=P(p/w*100);return{value:v,text:`${T(v)}%`,copy:`${A(v)}%`,note:`${T(p)} out of ${T(w)}.`}},change:({a:p,b:w})=>{if(p===0)return{error:"Can\u2019t work out a percentage change from zero."};const v=P((w-p)/Math.abs(p)*100),u=P(w-p),r=v>0?"increase":v<0?"decrease":"no change";return{value:v,text:v===0?"0%":`${v>0?"+":"\u2212"}${T(Math.abs(v))}%`,copy:`${A(v)}%`,note:v===0?"The values are the same.":`A ${T(Math.abs(v))}% ${r}: ${u>0?"up":"down"} ${T(Math.abs(u))}.`,kind:v>0?"up":v<0?"down":""}},adjust:({a:p,b:w,op:v})=>{const u=P(w*p/100),r=P(w+v*u);return{value:r,text:T(r),note:`${v>0?"Adds":"Takes off"} ${T(Math.abs(u))} (${T(p)}% of ${T(w)}).`}},whole:({a:p,b:w})=>{if(w===0)return{error:"The percent can\u2019t be zero."};const v=P(p/w*100);return{value:v,text:T(v),note:`${T(p)} is ${T(w)}% of ${T(v)}.`}}};F.querySelectorAll(".pc-card").forEach(p=>{const w=S[p.dataset.calc],v=p.querySelector(".pc-out"),u=p.querySelector(".pc-note"),r=p.querySelector("[data-copy]"),l=[...p.querySelectorAll("[data-arg]")];let g="";PK.setupCopy(r,()=>g);function E(){const b={};let h=!1;for(const c of l){const t=c.tagName==="SELECT"?Number(c.value):e(c.value),s=c.tagName!=="SELECT"&&!c.value.trim();c.classList.toggle("invalid",!s&&!Number.isFinite(t)),Number.isFinite(t)||(h=!0),b[c.dataset.arg]=t}if(v.className="pc-out",r.disabled=!0,h){v.textContent="\u2014";const c=l.some(t=>t.classList.contains("invalid"));PK.setStatus(u,c?"Enter numbers only, like 12.5 or 1,200.":"",c);return}const i=w(b);if(i.error){v.textContent="\u2014",PK.setStatus(u,i.error,!0);return}v.textContent=i.text,i.kind&&v.classList.add(i.kind),g=i.copy||A(i.value),r.disabled=!1,PK.setStatus(u,i.note)}p.addEventListener("input",E),p.addEventListener("change",E),E()})}}),PK.register({id:"units",title:"Unit Converter",desc:"Convert length, weight, temperature, volume, speed, data and more.",icon:"i-ruler",category:"Calculate",keywords:"unit converter length distance weight mass temperature volume area speed time data storage pressure energy angle fuel metric imperial",html:`
    <div class="card">
      <div class="field">
        <label class="field-label" for="unCat">Measure</label>
        <select class="input" id="unCat"></select>
      </div>
      <div class="un-pair">
        <div class="field">
          <label class="field-label" for="unFromVal">From</label>
          <input class="input mono-in" id="unFromVal" inputmode="decimal" autocomplete="off" spellcheck="false" value="1">
          <select class="input" id="unFrom" aria-label="From unit"></select>
        </div>
        <button class="btn btn-ghost btn-sm un-swap" id="unSwap" type="button" aria-label="Swap units" title="Swap units">\u21C4</button>
        <div class="field">
          <label class="field-label" for="unToVal">To</label>
          <input class="input mono-in" id="unToVal" inputmode="decimal" autocomplete="off" spellcheck="false">
          <select class="input" id="unTo" aria-label="To unit"></select>
        </div>
      </div>
      <div class="un-sum">
        <output id="unSum"></output>
        ${PK.copyButton()}
      </div>
      <p class="status" id="unStatus"></p>
    </div>

    <div class="card">
      <div class="card-title" id="unAllTitle">All units</div>
      <div class="out-list" id="unAll"></div>
    </div>`,init(F,e){const P=a=>({to:n=>n*a,from:n=>n/a}),T=[{id:"length",name:"Length",def:["m","ft"],units:[["nm","Nanometres",1e-9],["um","Micrometres (\xB5m)",1e-6],["mm","Millimetres",.001],["cm","Centimetres",.01],["m","Metres",1],["km","Kilometres",1e3],["in","Inches",.0254],["ft","Feet",.3048],["yd","Yards",.9144],["mi","Miles",1609.344],["nmi","Nautical miles",1852]]},{id:"mass",name:"Weight and mass",def:["kg","lb"],units:[["mg","Milligrams",1e-6],["g","Grams",.001],["kg","Kilograms",1],["t","Tonnes",1e3],["oz","Ounces",.028349523125],["lb","Pounds",.45359237],["st","Stone",6.35029318],["ust","US tons",907.18474],["ukt","UK (long) tons",1016.0469088]]},{id:"temp",name:"Temperature",def:["c","f"],units:[["c","Celsius (\xB0C)",{to:a=>a,from:a=>a}],["f","Fahrenheit (\xB0F)",{to:a=>(a-32)*5/9,from:a=>a*9/5+32}],["k","Kelvin (K)",{to:a=>a-273.15,from:a=>a+273.15}]]},{id:"volume",name:"Volume",def:["l","usgal"],units:[["ml","Millilitres",.001],["l","Litres",1],["m3","Cubic metres",1e3],["cm3","Cubic centimetres",.001],["in3","Cubic inches",.016387064],["ft3","Cubic feet",28.316846592],["tsp","Teaspoons (US)",.00492892159375],["tbsp","Tablespoons (US)",.01478676478125],["usfloz","Fluid ounces (US)",.0295735295625],["cup","Cups (US)",.2365882365],["uspt","Pints (US)",.473176473],["usqt","Quarts (US)",.946352946],["usgal","Gallons (US)",3.785411784],["ukfloz","Fluid ounces (UK)",.0284130625],["ukpt","Pints (UK)",.56826125],["ukgal","Gallons (UK)",4.54609]]},{id:"area",name:"Area",def:["m2","ft2"],units:[["mm2","Square millimetres",1e-6],["cm2","Square centimetres",1e-4],["m2","Square metres",1],["ha","Hectares",1e4],["km2","Square kilometres",1e6],["in2","Square inches",64516e-8],["ft2","Square feet",.09290304],["yd2","Square yards",.83612736],["ac","Acres",4046.8564224],["mi2","Square miles",2589988110336e-6]]},{id:"speed",name:"Speed",def:["kmh","mph"],units:[["ms","Metres per second",1],["kmh","Kilometres per hour",.2777777777777778],["mph","Miles per hour",.44704],["kn","Knots",.5144444444444445],["fts","Feet per second",.3048]]},{id:"time",name:"Time",def:["h","min"],units:[["ns","Nanoseconds",1e-9],["us","Microseconds (\xB5s)",1e-6],["ms","Milliseconds",.001],["s","Seconds",1],["min","Minutes",60],["h","Hours",3600],["d","Days",86400],["wk","Weeks",604800],["mo","Months (average)",2629746],["yr","Years (average)",31556952]]},{id:"data",name:"Digital storage",def:["gb","gib"],units:[["bit","Bits",.125],["b","Bytes",1],["kb","Kilobytes (kB, 1000)",1e3],["mb","Megabytes (MB)",1e6],["gb","Gigabytes (GB)",1e9],["tb","Terabytes (TB)",1e12],["kib","Kibibytes (KiB, 1024)",1024],["mib","Mebibytes (MiB)",1048576],["gib","Gibibytes (GiB)",1073741824],["tib","Tebibytes (TiB)",1099511627776],["kbit","Kilobits",125],["mbit","Megabits",125e3],["gbit","Gigabits",125e6]]},{id:"pressure",name:"Pressure",def:["bar","psi"],units:[["pa","Pascals",1],["kpa","Kilopascals",1e3],["hpa","Hectopascals (mbar)",100],["bar","Bar",1e5],["psi","Pounds per sq inch (psi)",6894.757293168361],["atm","Atmospheres",101325],["mmhg","Millimetres of mercury",133.322387415],["inhg","Inches of mercury",3386.389]]},{id:"energy",name:"Energy",def:["kcal","kj"],units:[["j","Joules",1],["kj","Kilojoules",1e3],["cal","Calories",4.184],["kcal","Kilocalories (food Calories)",4184],["wh","Watt-hours",3600],["kwh","Kilowatt-hours",36e5],["btu","BTU",1055.05585262],["ev","Electronvolts",1602176634e-28]]},{id:"angle",name:"Angle",def:["deg","rad"],units:[["deg","Degrees",1],["rad","Radians",180/Math.PI],["grad","Gradians",.9],["turn","Turns",360],["arcmin","Arcminutes",.016666666666666666],["arcsec","Arcseconds",.0002777777777777778]]},{id:"fuel",name:"Fuel economy",def:["l100","usmpg"],units:[["kml","Kilometres per litre",1],["l100","Litres per 100 km",{to:a=>100/a,from:a=>100/a}],["usmpg","Miles per gallon (US)",.425143707430272],["ukmpg","Miles per gallon (UK)",.3540061899346471]]}];T.forEach(a=>{a.units=a.units.map(([n,k,x])=>({id:n,name:k,...typeof x=="number"?P(x):x}))});const A=e("#unCat"),S=e("#unFrom"),p=e("#unTo"),w=e("#unFromVal"),v=e("#unToVal"),u=e("#unStatus");A.innerHTML=T.map(a=>`<option value="${a.id}">${a.name}</option>`).join("");const r=a=>{const n=String(a).replace(/[\s,_]/g,"");return n===""||!/^[-+]?(\d+\.?\d*|\.\d+)(e[-+]?\d+)?$/i.test(n)?NaN:Number(n)},l=a=>Number(a.toPrecision(12)),g=a=>{const n=Math.abs(a);return n!==0&&(n>=1e15||n<1e-6)?a.toExponential(6).replace(/\.?0+e/,"e"):a.toLocaleString("en-US",{maximumFractionDigits:12})},E=a=>String(l(a)),b=()=>T.find(a=>a.id===A.value),h=a=>b().units.find(n=>n.id===a),i={length:{nm:"nm",um:"\xB5m",mm:"mm",cm:"cm",m:"m",km:"km",in:"in",ft:"ft",yd:"yd",mi:"mi",nmi:"nmi"},mass:{mg:"mg",g:"g",kg:"kg",t:"t",oz:"oz",lb:"lb",st:"st",ust:"US tons",ukt:"UK tons"},temp:{c:"\xB0C",f:"\xB0F",k:"K"},volume:{ml:"mL",l:"L",m3:"m\xB3",cm3:"cm\xB3",in3:"in\xB3",ft3:"ft\xB3",tsp:"tsp",tbsp:"tbsp",usfloz:"US fl oz",cup:"cups",uspt:"US pt",usqt:"US qt",usgal:"US gal",ukfloz:"UK fl oz",ukpt:"UK pt",ukgal:"UK gal"},area:{mm2:"mm\xB2",cm2:"cm\xB2",m2:"m\xB2",ha:"ha",km2:"km\xB2",in2:"in\xB2",ft2:"ft\xB2",yd2:"yd\xB2",ac:"acres",mi2:"mi\xB2"},speed:{ms:"m/s",kmh:"km/h",mph:"mph",kn:"kn",fts:"ft/s"},time:{ns:"ns",us:"\xB5s",ms:"ms",s:"s",min:"min",h:"h",d:"days",wk:"weeks",mo:"months",yr:"years"},data:{bit:"bits",b:"B",kb:"kB",mb:"MB",gb:"GB",tb:"TB",kib:"KiB",mib:"MiB",gib:"GiB",tib:"TiB",kbit:"kbit",mbit:"Mbit",gbit:"Gbit"},pressure:{pa:"Pa",kpa:"kPa",hpa:"hPa",bar:"bar",psi:"psi",atm:"atm",mmhg:"mmHg",inhg:"inHg"},energy:{j:"J",kj:"kJ",cal:"cal",kcal:"kcal",wh:"Wh",kwh:"kWh",btu:"BTU",ev:"eV"},angle:{deg:"\xB0",rad:"rad",grad:"grad",turn:"turns",arcmin:"\u2032",arcsec:"\u2033"},fuel:{kml:"km/L",l100:"L/100 km",usmpg:"mpg (US)",ukmpg:"mpg (UK)"}},c=a=>(i[b().id]||{})[a.id]||a.name.toLowerCase();function t(a){const n=b().units.map(k=>`<option value="${k.id}">${k.name}</option>`).join("");S.innerHTML=n,p.innerHTML=n,[S.value,p.value]=a||b().def}function s(a,n,k){const x=h(k).from(h(n).to(a));return Number.isFinite(x)?l(x):NaN}let o="";function y(a="from"){const[n,k,x,m]=a==="from"?[w,v,S.value,p.value]:[v,w,p.value,S.value];n.classList.remove("invalid"),k.classList.remove("invalid");const D=r(n.value),q=F.querySelector(".un-sum [data-copy]");if(!n.value.trim()||!Number.isFinite(D)){k.value="",e("#unSum").textContent="",q.disabled=!0,n.value.trim()&&n.classList.add("invalid"),PK.setStatus(u,n.value.trim()?"Enter a number, like 12.5 or 1,200.":"",!!n.value.trim()),f(NaN);return}const H=s(D,x,m);k.value=Number.isFinite(H)?E(H):"";const j=r(w.value),$=r(v.value),X=h(S.value),Z=h(p.value);if(Number.isFinite(j)&&Number.isFinite($)){o=`${g(j)} ${c(X)} = ${g($)} ${c(Z)}`,e("#unSum").textContent=o,q.disabled=!1;const te=s(1,S.value,p.value),ie=b().id==="temp"&&j<-273.15&&S.value==="c"?"That\u2019s below absolute zero.":b().id==="temp"||b().id==="fuel"||!Number.isFinite(te)||j===1?"":`1 ${c(X)} = ${g(te)} ${c(Z)}`;PK.setStatus(u,ie)}else e("#unSum").textContent="",q.disabled=!0,PK.setStatus(u,b().id==="fuel"?"Zero can\u2019t be converted between these fuel units.":"",b().id==="fuel");f(j)}let d=[];function f(a){const n=b();e("#unAllTitle").textContent=Number.isFinite(a)?`${g(a)} ${c(h(S.value))} in every unit`:"All units",d=n.units.map(k=>Number.isFinite(a)?s(a,S.value,k.id):NaN),e("#unAll").innerHTML=n.units.map((k,x)=>`<div class="out-row${k.id===S.value?" un-current":""}"><span class="out-name">${k.name}</span><span class="out-val">${Number.isFinite(d[x])?g(d[x]):""}</span>${PK.copyButton()}</div>`).join(""),e("#unAll").querySelectorAll("[data-copy]").forEach((k,x)=>{k.disabled=!Number.isFinite(d[x]),PK.setupCopy(k,()=>E(d[x]))})}PK.setupCopy(F.querySelector(".un-sum [data-copy]"),()=>o),A.addEventListener("change",()=>{t(),A.value==="temp"&&w.value.trim()==="1"&&(w.value="20"),y("from")}),S.addEventListener("change",()=>y("from")),p.addEventListener("change",()=>y("from")),w.addEventListener("input",()=>y("from")),v.addEventListener("input",()=>y("to")),e("#unSwap").addEventListener("click",()=>{[S.value,p.value]=[p.value,S.value],w.value=v.value||w.value,y("from")}),t(),y("from")}}),PK.register({id:"encrypt",title:"Encrypt / Decrypt",desc:"Encrypt and decrypt text or files with AES or classic ciphers, using your own password or key.",icon:"i-encrypt",category:"Security",keywords:"encrypt decrypt encryption decryption cipher aes gcm cbc ctr password key pbkdf2 caesar vigenere xor secret file files document photo protect",html:`
    <div class="enc-top">
      <div class="segmented" role="radiogroup" aria-label="Mode">
        <label><input type="radio" name="encMode" value="enc" checked><span>Encrypt</span></label>
        <label><input type="radio" name="encMode" value="dec"><span>Decrypt</span></label>
      </div>
      <div class="segmented" role="radiogroup" aria-label="Encrypt text or a file">
        <label><input type="radio" name="encSrc" value="text" checked><span>Text</span></label>
        <label><input type="radio" name="encSrc" value="file"><span>File</span></label>
      </div>
    </div>

    <div class="card">
      <div class="row">
        <div class="field">
          <label class="field-label" for="encAlg">Algorithm</label>
          <select class="input" id="encAlg">
            <optgroup label="Secure (AES, built into your browser)">
              <option value="gcm-256" selected>AES-256-GCM (recommended)</option>
              <option value="gcm-128">AES-128-GCM</option>
              <option value="cbc-256">AES-256-CBC</option>
              <option value="cbc-128">AES-128-CBC</option>
              <option value="ctr-256">AES-256-CTR</option>
              <option value="ctr-128">AES-128-CTR</option>
            </optgroup>
            <optgroup label="Classic (not secure: puzzles and learning)">
              <option value="caesar">Caesar shift</option>
              <option value="vigenere">Vigen\xE8re</option>
              <option value="xor">XOR with key</option>
            </optgroup>
          </select>
        </div>
        <div class="field enc-aes-only">
          <span class="field-label">Key type</span>
          <div class="segmented enc-keytype" role="radiogroup" aria-label="Key type">
            <label><input type="radio" name="encKeyType" value="pass" checked><span>Password</span></label>
            <label><input type="radio" name="encKeyType" value="raw"><span>Raw key</span></label>
          </div>
        </div>
      </div>
      <p class="status" id="encAlgNote"></p>

      <div class="field" id="encPassField">
        <label class="field-label" for="encPass">Password <span class="val" id="encPassHint"></span></label>
        <div class="input-copy">
          <input class="input" id="encPass" type="password" autocomplete="new-password" spellcheck="false" placeholder="Choose a strong password">
          <button class="btn btn-ghost btn-sm" id="encPassShow" type="button" aria-pressed="false">Show</button>
        </div>
      </div>

      <div class="field" id="encRawField" hidden>
        <label class="field-label" for="encRaw">Key <span class="val" id="encRawHint"></span></label>
        <div class="input-copy">
          <input class="input mono-in" id="encRaw" autocomplete="off" spellcheck="false" placeholder="64 hex characters">
          <button class="btn btn-ghost btn-sm" id="encGen" type="button">Generate</button>
          ${PK.copyButton()}
        </div>
      </div>

      <div class="field" id="encClassicField" hidden>
        <label class="field-label" for="encClassic" id="encClassicLabel">Key</label>
        <input class="input mono-in" id="encClassic" autocomplete="off" spellcheck="false">
      </div>

      <details class="enc-adv enc-aes-only" id="encAdv">
        <summary>Advanced</summary>
        <div class="field">
          <span class="field-label">Format</span>
          <div class="segmented" role="radiogroup" aria-label="Format">
            <label><input type="radio" name="encFormat" value="bundle" checked><span>Bundled</span></label>
            <label><input type="radio" name="encFormat" value="raw"><span>Separate IV</span></label>
          </div>
          <p class="status" id="encFormatNote"></p>
        </div>
        <div id="encRawParams" hidden>
          <div class="row">
            <div class="field">
              <label class="field-label" for="encIV">IV / nonce (hex) <span class="val" id="encIVHint"></span></label>
              <input class="input mono-in" id="encIV" autocomplete="off" spellcheck="false">
            </div>
          </div>
          <div class="row" id="encSaltRow">
            <div class="field">
              <label class="field-label" for="encSalt">Salt (hex)</label>
              <input class="input mono-in" id="encSalt" autocomplete="off" spellcheck="false">
            </div>
            <div class="field" style="flex:0 1 160px">
              <label class="field-label" for="encIter">PBKDF2 rounds</label>
              <input class="input mono-in" id="encIter" inputmode="numeric" value="600000">
            </div>
          </div>
        </div>
        <div class="field" id="encEncField">
          <span class="field-label">Encrypted text encoding</span>
          <div class="segmented" role="radiogroup" aria-label="Encoding">
            <label><input type="radio" name="encEnc" value="b64" checked><span>Base64</span></label>
            <label><input type="radio" name="encEnc" value="hex"><span>Hex</span></label>
          </div>
        </div>
      </details>
    </div>

    <div class="card">
      <label class="field-label" for="encIn" id="encInLabel">Text to encrypt</label>
      <div id="encTextBox"><textarea id="encIn" spellcheck="false" placeholder="Type or paste text\u2026"></textarea></div>
      <div id="encFileBox" hidden>
        ${PK.dropzone("encFile")}
        <p class="status" id="encFileInfo"></p>
      </div>
      <div class="btn-row">
        <button class="btn btn-primary" id="encGo" type="button">${PK.icon("i-encrypt")}<span>Encrypt</span></button>
        <button class="btn btn-ghost" id="encClear" type="button">Clear</button>
      </div>
    </div>

    <div class="card result">
      <div class="result-head">
        <span class="field-label" id="encOutLabel">Encrypted</span>
        <div class="btn-row" style="margin:0">
          <button class="btn btn-ghost btn-sm" id="encFlip" type="button" disabled>Use as input</button>
          ${PK.copyButton()}
          <button class="btn btn-primary btn-sm" id="encDownload" type="button" hidden disabled>${PK.icon("i-download")}Download</button>
        </div>
      </div>
      <output id="encOut" class="mono enc-out"></output>
      <p class="status" id="encStatus">Everything happens on this device. Your text, files, password and key are never sent anywhere.</p>
    </div>

    <div class="card">
      <div class="card-title">Good to know</div>
      <ul class="tip-list muted">
        <li><strong>AES-GCM</strong> is the best choice: it also detects a wrong key or changed data. CBC and CTR only hide the text, and CTR can\u2019t tell when the key is wrong.</li>
        <li>With a password, the key is made with PBKDF2-SHA256 (600,000 rounds) and a random salt, so the same text encrypts differently every time.</li>
        <li>The bundled output holds everything needed to decrypt except the password or key, including which algorithm was used.</li>
        <li><strong>Files</strong> are encrypted on this device and never uploaded. You get a <code>.enc</code> file to download; the original file name is hidden inside it and comes back when you decrypt. Files work with AES only, up to 256 MB.</li>
        <li>There\u2019s no way to recover data if you lose the password or key.</li>
      </ul>
    </div>`,init(F,e){const P=new TextEncoder,T={gcm:1,cbc:2,ctr:3},A={1:"gcm",2:"cbc",3:"ctr"},S={gcm:"AES-GCM",cbc:"AES-CBC",ctr:"AES-CTR"},p={gcm:12,cbc:16,ctr:16},w=6e5,v=1e7,u=1,r=2,l=256*1024*1024,g=e("#encOut"),E=e("#encStatus"),b=F.querySelector(".result [data-copy]"),h=e("#encRawField [data-copy]"),i=e("#encDownload"),c=e("#encFlip"),t=e("#encFile"),s=PK.setupDropzone(t);let o="",y=null,d=null,f=null;PK.setupCopy(b,()=>o),PK.setupCopy(h,()=>e("#encRaw").value.trim()),b.disabled=!0;const a=C=>F.querySelector(`input[name="${C}"]:checked`).value,n=()=>a("encMode"),k=()=>a("encSrc"),x=()=>e("#encAlg").value,m=()=>/^(gcm|cbc|ctr)-/.test(x()),D=(C=x())=>{const[B,O]=C.split("-");return{m:B,bytes:Number(O)/8}},q=C=>Array.from(C,B=>B.toString(16).padStart(2,"0")).join(""),H=C=>{const B=C.replace(/\s+/g,"").replace(/^0x/i,"");if(!B||B.length%2||/[^0-9a-f]/i.test(B))return null;const O=new Uint8Array(B.length/2);for(let _=0;_<O.length;_++)O[_]=parseInt(B.substr(_*2,2),16);return O},j=C=>{let B="";for(let O=0;O<C.length;O+=32768)B+=String.fromCharCode.apply(null,C.subarray(O,O+32768));return btoa(B)},$=C=>{let B=C.replace(/\s+/g,"").replace(/-/g,"+").replace(/_/g,"/");if(!B||/[^A-Za-z0-9+/=]/.test(B)||(B=B.replace(/=+$/,""),B.length%4===1))return null;B+="=".repeat((4-B.length%4)%4);try{const O=atob(B),_=new Uint8Array(O.length);for(let G=0;G<O.length;G++)_[G]=O.charCodeAt(G);return _}catch{return null}},X=C=>a("encEnc")==="hex"?q(C):j(C),Z=C=>{const B=a("encEnc")==="hex"?[H,$]:[$,H];for(const O of B){const _=O(C);if(_&&_.length)return _}return null},te=C=>crypto.getRandomValues(new Uint8Array(C)),ie=(...C)=>{const B=new Uint8Array(C.reduce((_,G)=>_+G.length,0));let O=0;for(const _ of C)B.set(_,O),O+=_.length;return B},ue=C=>{try{return{text:new TextDecoder("utf-8",{fatal:!0}).decode(C),ok:!0}}catch{return{text:q(C),ok:!1}}};async function fe(C,B,O,_,G){const ae=await crypto.subtle.importKey("raw",P.encode(C),"PBKDF2",!1,["deriveKey"]);return crypto.subtle.deriveKey({name:"PBKDF2",hash:"SHA-256",salt:B,iterations:O},ae,{name:S[_],length:G*8},!1,["encrypt","decrypt"])}const he=(C,B)=>crypto.subtle.importKey("raw",C,{name:S[B]},!1,["encrypt","decrypt"]);function K(C,B,O){return C==="gcm"?{name:"AES-GCM",iv:B,...O?{additionalData:O}:{}}:C==="cbc"?{name:"AES-CBC",iv:B}:{name:"AES-CTR",counter:B,length:64}}async function N(C,B,O,_){if(a("encKeyType")==="pass"){const ae=e("#encPass").value;return ae?{key:await fe(ae,O,_,C,B)}:{error:"Enter a password.",field:e("#encPass")}}const G=H(e("#encRaw").value);return!G||G.length!==B?{error:`The key must be ${B*2} hex characters (${B*8} bits).`,field:e("#encRaw")}:{key:await he(G,C)}}function M(C,B,O,_,G,ae){const ee=[C,T[B],O,_?1:0];return _&&ee.push(G>>>24&255,G>>>16&255,G>>>8&255,G&255,...ae),new Uint8Array(ee)}function I(C){if(C.length<4||C[0]!==u&&C[0]!==r||!A[C[1]]||![16,32].includes(C[2])||C[3]>1)return null;const B=A[C[1]],O=C[2],_=C[3]===1;let G=4,ae=0,ee=null;if(_){if(C.length<24)return null;ae=(C[4]<<24>>>0)+(C[5]<<16)+(C[6]<<8)+C[7],ee=C.slice(8,24),G=24}const de=C.slice(0,G),ce=C.slice(G,G+p[B]),oe=C.slice(G+p[B]);return ce.length!==p[B]||!oe.length?null:{version:C[0],m:B,bytes:O,kdf:_,iterations:ae,salt:ee,header:de,iv:ce,ct:oe}}const R=C=>String(C).replace(/[\\/:*?"<>|\u0000-\u001f\u007f]/g,"_").replace(/^[.\s]+|[.\s]+$/g,"").slice(0,200)||"decrypted";function W(C,B){const O=P.encode(R(C));return ie(new Uint8Array([O.length>>8,O.length&255]),O,B)}function z(C){if(C.length<2)return null;const B=C[0]<<8|C[1];if(2+B>C.length)return null;try{const O=new TextDecoder("utf-8",{fatal:!0}).decode(C.subarray(2,2+B));return{name:R(O),bytes:C.subarray(2+B)}}catch{return null}}const V=(C,B)=>/\.enc$/i.test(C)&&C.length>4?C.slice(0,-4):B||`${C}.decrypted`,ne=(C,B)=>`AES-${B*8}-${C.toUpperCase()}`;async function le(C){const B=typeof C!="string",{m:O,bytes:_}=D(),G=a("encKeyType")==="pass",ae=a("encFormat")==="raw";let ee=w,de=G?te(16):null,ce=te(p[O]);if(ae){const J=e("#encIV").value.trim();if(J&&(ce=H(J),!ce||ce.length!==p[O]))return re(`The IV must be ${p[O]*2} hex characters for ${O.toUpperCase()}.`,e("#encIV"));if(G){const Y=e("#encSalt").value.trim();if(Y&&(de=H(Y),!de||de.length<8))return re("The salt must be at least 16 hex characters.",e("#encSalt"));if(ee=Number(e("#encIter").value),!Number.isInteger(ee)||ee<1e3||ee>v)return re("Rounds must be a whole number from 1,000 to 10,000,000.",e("#encIter"))}}const oe=await N(O,_,de,ee);if(oe.error)return re(oe.error,oe.field);const pe=ae?null:M(B?r:u,O,_,G,ee,de),be=B?ae?C.bytes:W(C.name,C.bytes):P.encode(C),L=new Uint8Array(await crypto.subtle.encrypt(K(O,ce,pe),oe.key,be)),U=`${ne(O,_)}${G?`, key from your password (${ee.toLocaleString("en-US")} rounds)`:", your raw key"}`;if(ae){e("#encIV").value=q(ce),G&&(e("#encSalt").value=q(de),e("#encIter").value=String(ee));const J=e("#encIV").dataset.typed==="1"&&O!=="cbc",Y=`Keep the IV${G?", salt and rounds":""} from Advanced: you need ${G?"them":"it"} to decrypt.${J?" Never reuse an IV with the same key in GCM or CTR mode.":""}`;return B?Ce(`${R(C.name)}.enc`,L,`${ne(O,_)}. ${Y}`):ge(X(L),`${ne(O,_)}. ${Y}`)}return B?Ce(`${R(C.name)}.enc`,ie(pe,ce,L),`Encrypted ${PK.formatBytes(C.bytes.length)} with ${U}. The file name is hidden inside.`):ge(X(ie(pe,ce,L)),`${U}. ${L.length} bytes of ciphertext.`)}async function Q(C){const B=typeof C!="string";let O;if(B){if(O=C.bytes,a("encFormat")==="bundle"&&!I(O)&&O.length<64*1024*1024){const se=ue(O),ye=se.ok&&Z(se.text.trim());ye&&I(ye)&&(O=ye)}}else if(O=Z(C),!O)return re("This isn\u2019t valid Base64 or hex.",e("#encIn"));let _,G,ae,ee,de=null,ce=null,oe=0,pe=a("encKeyType")==="pass",be=0;if(a("encFormat")==="bundle"){const se=I(O);if(!se)return re(B?"This doesn\u2019t look like a file encrypted by this tool. If it came from elsewhere, open Advanced and choose Separate IV.":"This doesn\u2019t look like text encrypted by this tool. If it came from elsewhere, open Advanced and choose Separate IV.",B?null:e("#encIn"));if(!B&&se.version===r)return re("This is an encrypted file, not text. Choose File above and open the .enc file there.",e("#encIn"));if({m:_,bytes:G,iv:ae,ct:ee,header:de,salt:ce,iterations:oe,version:be}=se,se.kdf!==pe&&(pe=se.kdf,F.querySelector(`input[name="encKeyType"][value="${pe?"pass":"raw"}"]`).checked=!0,xe(),pe?!e("#encPass").value:!e("#encRaw").value.trim()))return re(`This was encrypted with ${pe?"a password":"a raw key"}. Enter it above, then tap Decrypt.`);if(pe&&(oe<1e3||oe>v))return re("The data asks for an unsafe number of PBKDF2 rounds, so it was not decrypted.");e("#encAlg").value=`${_}-${G*8}`,xe(),_!=="gcm"&&(de=null)}else{if({m:_,bytes:G}=D(),ae=H(e("#encIV").value),!ae||ae.length!==p[_])return re(`Enter the IV in Advanced: ${p[_]*2} hex characters for ${_.toUpperCase()}.`,e("#encIV"));if(ee=O,pe){if(ce=H(e("#encSalt").value),!ce)return re("Enter the salt (hex) in Advanced.",e("#encSalt"));if(oe=Number(e("#encIter").value),!Number.isInteger(oe)||oe<1||oe>v)return re("Enter the PBKDF2 rounds in Advanced.",e("#encIter"))}}const L=await N(_,G,ce,oe);if(L.error)return re(L.error,L.field);let U;try{U=new Uint8Array(await crypto.subtle.decrypt(K(_,ae,de),L.key,ee))}catch{return re(_==="gcm"?"Couldn\u2019t decrypt: wrong password or key, or the encrypted text was changed.":"Couldn\u2019t decrypt: wrong password or key, or damaged data.")}const J=`${ne(_,G)}${pe?", password":", raw key"}`;if(B){if(be===r){const ye=z(U);return ye?Ce(ye.name,ye.bytes,`Decrypted ${ye.name} (${PK.formatBytes(ye.bytes.length)}) with ${J}.`):re(_==="ctr"?"Couldn\u2019t decrypt: wrong password or key (CTR can\u2019t tell), or damaged data.":"Decrypted, but the file inside is damaged.")}const se=V(R(C.name),be===u?"decrypted.txt":"");return Ce(se,U,_==="ctr"&&be!==u?`Decrypted (${J}). CTR can\u2019t detect a wrong key: if the file won\u2019t open, check your password or key.`:`Decrypted (${J}).`,_==="ctr"&&be!==u)}const Y=ue(U);return Y.ok?ge(Y.text,`Decrypted with ${J}.`):ge(Y.text,_==="ctr"?`Decrypted (${J}), but the result isn\u2019t text, so it\u2019s shown as hex. CTR can\u2019t detect a wrong key: check your password or key.`:`Decrypted (${J}). The result isn\u2019t UTF-8 text, so it\u2019s shown as hex.`,!0)}function ve(C,B){return C.replace(/[a-z]/gi,O=>{const _=O<="Z"?65:97;return String.fromCharCode(((O.charCodeAt(0)-_+B)%26+26)%26+_)})}function me(C,B,O){const _=B.toUpperCase().replace(/[^A-Z]/g,"");let G=0;return C.replace(/[a-z]/gi,ae=>{const ee=ae<="Z"?65:97,de=(_.charCodeAt(G++%_.length)-65)*O;return String.fromCharCode(((ae.charCodeAt(0)-ee+de)%26+26)%26+ee)})}const Se=(C,B)=>C.map((O,_)=>O^B[_%B.length]);function Ee(C){const B=x(),O=n()==="dec",_=e("#encClassic"),G=_.value;if(B==="caesar"){const ce=Number(G.trim());return/^-?\d+$/.test(G.trim())?ge(ve(C,O?-ce:ce),`Shifted letters by ${O?-ce:ce}. Anyone can undo this by trying all 25 shifts.`):re("Enter a whole number to shift by, like 3.",_)}if(B==="vigenere")return/[a-z]/i.test(G)?ge(me(C,G,O?-1:1),"Only letters change; spaces, digits and punctuation stay as they are."):re("Enter a key word made of letters.",_);if(!G)return re("Enter a key.",_);const ae=P.encode(G);if(!O)return ge(X(Se(P.encode(C),ae)),`XOR with a ${ae.length}-byte repeating key. Easy to break; use AES for real secrets.`);const ee=Z(C);if(!ee)return re("XOR output is Base64 or hex. This isn\u2019t valid Base64 or hex.",e("#encIn"));const de=ue(Se(ee,ae));return ge(de.text,de.ok?"Decrypted with XOR.":"The result isn\u2019t text, so it\u2019s shown as hex. Check the key.",!de.ok)}function we(){o="",y=null,g.textContent="",b.disabled=!0,i.disabled=!0,c.disabled=!0}function re(C,B){return B&&B.classList.add("invalid"),we(),PK.setStatus(E,C,!0),!1}function ge(C,B,O=!1){return we(),o=C,g.textContent=C,b.disabled=!1,c.disabled=!1,PK.setStatus(E,B,!1),E.classList.toggle("enc-warn",O),!0}function Ce(C,B,O,_=!1){return we(),y={name:C,bytes:B},g.textContent=`${C} \xB7 ${PK.formatBytes(B.length)}`,i.disabled=!1,c.disabled=!1,PK.setStatus(E,`${O} Tap Download to save it.`,!1),E.classList.toggle("enc-warn",_),!0}let Pe=!1;async function Ae(){if(Pe)return;F.querySelectorAll(".invalid").forEach(_=>_.classList.remove("invalid")),E.classList.remove("enc-warn");const C=k()==="file";let B=e("#encIn").value;if(C){if(!d){re(n()==="enc"?"Choose a file to encrypt.":"Choose the encrypted file (.enc).");return}if(d.size>l){re(`This file is ${PK.formatBytes(d.size)}. Files up to ${PK.formatBytes(l)} are supported.`);return}}else{if(!B){re(n()==="enc"?"Type some text to encrypt.":"Paste the encrypted text.",e("#encIn"));return}if(!m()){Ee(B);return}}if(!(window.crypto&&crypto.subtle)){re("AES needs a secure (https) connection, where your browser\u2019s Web Crypto is available.");return}Pe=!0;const O=e("#encGo");O.disabled=!0,PK.setStatus(E,a("encKeyType")==="pass"?"Working\u2026 (making the key from your password takes a moment)":"Working\u2026");try{C?B={name:d.name,bytes:d instanceof Blob?new Uint8Array(await d.arrayBuffer()):d.data}:n()==="dec"&&(B=B.trim()),await(n()==="enc"?le(B):Q(B))}catch(_){re(`Something went wrong: ${_.message||_.name}`)}finally{Pe=!1,O.disabled=!1}}function xe(){const C=n()==="enc",B=k()==="file";e("#encAlg").querySelector("optgroup:last-of-type").disabled=B,B&&!m()&&(e("#encAlg").value="gcm-256");const O=m(),_=x(),G=a("encKeyType")==="pass",ae=a("encFormat")==="raw";F.querySelectorAll(".enc-aes-only").forEach(pe=>{pe.hidden=!O}),e("#encPassField").hidden=!O||!G,e("#encRawField").hidden=!O||G,e("#encClassicField").hidden=O,e("#encRawParams").hidden=!ae,e("#encSaltRow").hidden=!G,e("#encGo").querySelector("span").textContent=C?"Encrypt":"Decrypt",e("#encInLabel").textContent=B?C?"File to encrypt":"Encrypted file":C?"Text to encrypt":"Encrypted text",e("#encIn").placeholder=C?"Type or paste text\u2026":"Paste the encrypted text\u2026",e("#encOutLabel").textContent=B?C?"Encrypted file":"Decrypted file":C?"Encrypted":"Decrypted",e("#encTextBox").hidden=B,e("#encFileBox").hidden=!B,e("#encEncField").hidden=B,b.hidden=B,i.hidden=!B;const ee={gcm:"Recommended. Detects a wrong key and any change to the encrypted text.",cbc:"Hides the text but can\u2019t detect changes. Prefer GCM unless you need CBC to match another system.",ctr:"Hides the text but can\u2019t detect changes or a wrong key. Prefer GCM unless you need CTR.",caesar:"Not secure. Shifts each letter along the alphabet.",vigenere:"Not secure. Shifts each letter by the matching letter of a key word.",xor:"Not secure with a short key. Output is Base64 or hex."},de=O?D().m:_,ce=e("#encAlgNote");if(PK.setStatus(ce,ee[de]),ce.classList.toggle("enc-warn",!O),O){const{m:pe,bytes:be}=D();e("#encRaw").placeholder=`${be*2} hex characters`;const L=e("#encRaw").value.replace(/\s+/g,"");e("#encRawHint").textContent=L?`${L.length} / ${be*2}`:`${be*8}-bit`,e("#encIVHint").textContent=`${p[pe]*2} hex chars`,e("#encFormatNote").textContent=ae?`For working with other tools: the ciphertext alone${B?" (raw bytes, like openssl enc)":""}, with the IV${G?", salt and rounds":""} kept separately. ${C?"Leave the IV empty to make a random one.":""}`:B?`Recommended: one file holding the algorithm, ${G?"salt, ":""}IV, the file name and the encrypted data.${C?"":" The algorithm is read from it."}`:`Recommended: one piece of text holding the algorithm, ${G?"salt, ":""}IV and ciphertext.${C?"":" The algorithm is read from it."}`}else{const pe={caesar:["Shift (1\u201325)","3"],vigenere:["Key word","LEMON"],xor:["Key","any text"]};e("#encClassicLabel").textContent=pe[_][0],e("#encClassic").placeholder=pe[_][1],e("#encClassic").inputMode=_==="caesar"?"numeric":"text"}const oe=e("#encPass").value;e("#encPassHint").textContent=oe?oe.length<8?"too short":oe.length<12?"okay":"good length":""}F.addEventListener("change",C=>{(C.target.name==="encMode"||C.target.name==="encSrc")&&(we(),PK.setStatus(E,ke)),xe()}),F.addEventListener("input",C=>{C.target.classList.remove("invalid"),C.target.id==="encIV"&&(C.target.dataset.typed=C.target.value.trim()?"1":""),["encPass","encRaw"].includes(C.target.id)&&xe()}),e("#encPassShow").addEventListener("click",C=>{const B=e("#encPass").type==="password";e("#encPass").type=B?"text":"password",C.currentTarget.textContent=B?"Hide":"Show",C.currentTarget.setAttribute("aria-pressed",String(B))}),e("#encGen").addEventListener("click",()=>{e("#encRaw").value=q(te(D().bytes)),e("#encRaw").classList.remove("invalid"),xe(),PK.setStatus(E,"Made a random key. Copy it and keep it safe: you need it to decrypt.")});const ke="Everything happens on this device. Your text, files, password and key are never sent anywhere.";e("#encGo").addEventListener("click",Ae),e("#encIn").addEventListener("keydown",C=>{C.key==="Enter"&&(C.ctrlKey||C.metaKey)&&(C.preventDefault(),Ae())}),e("#encClear").addEventListener("click",()=>{e("#encIn").value="",Le(null),we(),PK.setStatus(E,ke)});const Te=e("#encFileInfo");function Le(C){if(d=C,!C){s.clear(),PK.setStatus(Te,"");return}const B=C.size>l;PK.setStatus(Te,B?`${PK.formatBytes(C.size)}: too big. Files up to ${PK.formatBytes(l)} are supported.`:PK.formatBytes(C.size),B)}t.addEventListener("change",()=>{Le(t.files[0]||null),we(),PK.setStatus(E,ke)});function Ke(C,B){try{const O=new DataTransfer;O.items.add(new File([B],C,{type:"application/octet-stream"})),t.files=O.files,t.dispatchEvent(new Event("change"))}catch{const O=t.closest(".dropzone");O.classList.add("has-file"),O.querySelector(".dz-text").textContent=C}Le({name:C,data:B,size:B.length})}i.addEventListener("click",()=>{y&&(f&&URL.revokeObjectURL(f),f=URL.createObjectURL(new Blob([y.bytes],{type:"application/octet-stream"})),PK.download(y.name,f))}),c.addEventListener("click",()=>{if(!o&&!y)return;y?Ke(y.name,y.bytes):e("#encIn").value=o;const C=n()==="enc"?"dec":"enc";F.querySelector(`input[name="encMode"][value="${C}"]`).checked=!0,we(),xe(),PK.setStatus(E,`Ready to ${C==="dec"?"decrypt":"encrypt"}. Tap ${C==="dec"?"Decrypt":"Encrypt"}.`)}),xe()}}),PK.register({id:"password",title:"Password Generator",desc:"Strong random passwords and memorable passphrases.",icon:"i-lock",category:"Security",keywords:"passphrase random secure secret",html:`
    <div class="segmented" role="radiogroup" aria-label="Type">
      <label><input type="radio" name="pwMode" value="password" checked><span>Password</span></label>
      <label><input type="radio" name="pwMode" value="phrase"><span>Passphrase</span></label>
    </div>
    <div class="card result">
      <output id="pwOutput" class="mono big-out"></output>
      <div class="meter"><span id="pwMeter"></span></div>
      <p class="status" id="pwStrength"></p>
      <div class="btn-row">
        <button class="btn btn-primary btn-sm" id="pwRegen" type="button">${PK.icon("i-refresh")}Generate</button>
        ${PK.copyButton()}
      </div>
    </div>
    <div class="card" id="pwOptions">
      <label class="field-label" for="pwLength">Length <span class="val" id="pwLengthVal"></span></label>
      <input type="range" id="pwLength" min="6" max="64" value="20">
      <div class="checks" style="margin-top:14px">
        <label class="check"><input type="checkbox" id="pwUpper" checked> A\u2013Z</label>
        <label class="check"><input type="checkbox" id="pwLower" checked> a\u2013z</label>
        <label class="check"><input type="checkbox" id="pwDigits" checked> 0\u20139</label>
        <label class="check"><input type="checkbox" id="pwSymbols" checked> !@#$</label>
        <label class="check"><input type="checkbox" id="pwAmbig"> Avoid look-alikes (Il1O0)</label>
      </div>
    </div>
    <div class="card" id="phOptions" hidden>
      <label class="field-label" for="phWords">Words <span class="val" id="phWordsVal"></span></label>
      <input type="range" id="phWords" min="3" max="10" value="5">
      <div class="row">
        <div class="field">
          <label class="field-label" for="phSep">Separator</label>
          <select class="input" id="phSep">
            <option value="-">Hyphen ( - )</option>
            <option value=" ">Space</option>
            <option value=".">Dot ( . )</option>
            <option value="_">Underscore ( _ )</option>
            <option value="">None</option>
          </select>
        </div>
      </div>
      <div class="checks" style="margin-top:14px">
        <label class="check"><input type="checkbox" id="phCap" checked> Capitalize</label>
        <label class="check"><input type="checkbox" id="phNum"> Add a number</label>
      </div>
    </div>`,init(F,e){const P={upper:"ABCDEFGHIJKLMNOPQRSTUVWXYZ",lower:"abcdefghijklmnopqrstuvwxyz",digits:"0123456789",symbols:"!@#$%^&*()-_=+[]{};:,.?/~"},T=/[Il1O0o|]/g,A="able acid aged also area army away baby back ball band bank base bath bear beat bell belt best bike bird blue boat body bone book boot born boss bowl bread brick bring brush cake call calm camp card care cart case cash cave chair chalk cheek chess chief chin city clay clock cloud coal coast coat code coin cold cook cool copy cord corn crab crew crop crow cube cup curl dark dawn deal deer desk dial dice dish dock door dove draw dream dress drum duck dune dust eagle earth east echo edge eggs elbow elm ember fact fair farm fast fern field film fire fish five flag flame flat flute foam fog folk food foot fork fort fox frog fruit fuel game gate gear gift glad glass glow goat gold golf good grape grass green grid gulf hair hall hand harp hawk heat herb hill hint hive honey hood hook horn horse host hour house ice idea inch iron island ivy jade jam jazz jeep jelly jewel job joke juice jump jungle kale keen kettle key kick king kite knee knife knot lake lamp land lane leaf lemon lens light lily lime lion list lock loft log loop lunar maple map march mask meal melon metal mile milk mint mist moon moss moth mouse mud nail name navy neck nest net night noble north note nut oak oasis ocean olive onion opal orbit otter oven owl pace page paint palm panda paper park path peach pearl pen pepper piano pier pine pink pipe plum poem pond pony pool port pot quail queen quest quiet quilt rabbit radio rain ramp raven reef rice ridge ring river road robin rock roof room rope rose ruby sail salt sand scarf sea seal seed shell ship shoe silk silver sky sled snow soap sock sofa solar song soup spark spoon star steam stone storm sugar sun swan table tail tea tent tide tiger toast tool tower town toy train tree tulip tuna valley van vase velvet violet wagon wall wave wheat whale wind wing winter wolf wood wool yard yarn yoga zebra zero zinc".split(" "),S=e("#pwOutput"),p=e("#pwMeter"),w=e("#pwStrength"),v=e("#pwLength"),u=e("#phWords"),r=()=>F.querySelector('input[name="pwMode"]:checked').value,l=i=>i[PK.randomInt(i.length)];function g(){let i=["upper","lower","digits","symbols"].filter(o=>e("#pw"+o[0].toUpperCase()+o.slice(1)).checked).map(o=>P[o]);if(e("#pwAmbig").checked&&(i=i.map(o=>o.replace(T,""))),!i.length)return{text:"",bits:0,error:"Pick at least one character type."};const c=i.join(""),t=Number(v.value),s=i.map(l);for(;s.length<t;)s.push(l(c));for(let o=s.length-1;o>0;o--){const y=PK.randomInt(o+1);[s[o],s[y]]=[s[y],s[o]]}return{text:s.slice(0,t).join(""),bits:t*Math.log2(c.length)}}function E(){const i=Number(u.value),c=e("#phCap").checked,t=Array.from({length:i},()=>{const o=A[PK.randomInt(A.length)];return c?o[0].toUpperCase()+o.slice(1):o});let s=i*Math.log2(A.length);if(e("#phNum").checked){const o=PK.randomInt(t.length);t[o]+=PK.randomInt(100),s+=Math.log2(100)+Math.log2(i)}return{text:t.join(e("#phSep").value),bits:s}}function b(i){return i<40?["Weak","var(--danger)",25]:i<60?["Fair","var(--brass)",50]:i<80?["Strong","var(--success)",75]:["Very strong","var(--success)",100]}function h(){const i=r()==="password";e("#pwOptions").hidden=!i,e("#phOptions").hidden=i,e("#pwLengthVal").textContent=v.value,e("#phWordsVal").textContent=u.value;const c=i?g():E();if(S.textContent=c.text,c.error){PK.setStatus(w,c.error,!0),p.style.width="0";return}const[t,s,o]=b(c.bits);p.style.width=o+"%",p.style.background=s,PK.setStatus(w,`${t} \xB7 about ${Math.round(c.bits)} bits of randomness`)}F.querySelectorAll("input, select").forEach(i=>i.addEventListener("input",h)),e("#pwRegen").addEventListener("click",h),PK.setupCopy(e("[data-copy]"),()=>S.textContent),h()}}),PK.register({id:"uuid",title:"UUID Generator",desc:"Random (v4) or time-ordered (v7) unique IDs, one or many at a time.",icon:"i-dice",category:"Generate",keywords:"guid unique id identifier random",html:`
    <div class="segmented" role="radiogroup" aria-label="Version">
      <label><input type="radio" name="uuidVer" value="4" checked><span>v4 \xB7 random</span></label>
      <label><input type="radio" name="uuidVer" value="7"><span>v7 \xB7 time-ordered</span></label>
    </div>
    <div class="card">
      <div class="row">
        <div class="field" style="flex:0 1 140px">
          <label class="field-label" for="uuidCount">How many</label>
          <input class="input" type="number" id="uuidCount" min="1" max="500" value="5">
        </div>
        <div class="checks">
          <label class="check"><input type="checkbox" id="uuidUpper"> Uppercase</label>
          <label class="check"><input type="checkbox" id="uuidNoDash"> No hyphens</label>
          <label class="check"><input type="checkbox" id="uuidBraces"> {Braces}</label>
        </div>
      </div>
    </div>
    <div class="card result">
      <div class="result-head">
        <span class="field-label" id="uuidLabel">UUIDs</span>
        <div class="btn-row" style="margin:0">
          <button class="btn btn-ghost btn-sm" id="uuidRegen" type="button">${PK.icon("i-refresh")}Generate</button>
          ${PK.copyButton("Copy all")}
        </div>
      </div>
      <output id="uuidOutput" class="mono tall"></output>
    </div>`,init(F,e){const P=e("#uuidOutput"),T=e("#uuidCount"),A=l=>[...l].map(g=>g.toString(16).padStart(2,"0")).join("");function S(){if(crypto.randomUUID)return crypto.randomUUID();const l=crypto.getRandomValues(new Uint8Array(16));return l[6]=l[6]&15|64,l[8]=l[8]&63|128,u(l)}let p=0,w=0;function v(){const l=crypto.getRandomValues(new Uint8Array(16));let g=Date.now();g<=p?(g=p,w++):w=0,p=g;for(let E=5;E>=0;E--)l[E]=g%256,g=Math.floor(g/256);return l[6]=112|w>>8&15,l[7]=w&255,l[8]=l[8]&63|128,u(l)}function u(l){const g=A(l);return`${g.slice(0,8)}-${g.slice(8,12)}-${g.slice(12,16)}-${g.slice(16,20)}-${g.slice(20)}`}function r(){const l=Math.min(500,Math.max(1,Math.floor(Number(T.value))||1)),g=F.querySelector('input[name="uuidVer"]:checked').value,E=Array.from({length:l},()=>{let b=g==="7"?v():S();return e("#uuidNoDash").checked&&(b=b.replace(/-/g,"")),e("#uuidUpper").checked&&(b=b.toUpperCase()),e("#uuidBraces").checked&&(b=`{${b}}`),b});P.textContent=E.join(`
`),e("#uuidLabel").textContent=l===1?"UUID":`${l} UUIDs`}F.querySelectorAll("input").forEach(l=>l.addEventListener("input",r)),e("#uuidRegen").addEventListener("click",r),PK.setupCopy(e("[data-copy]"),()=>P.textContent),r()}}),PK.register({id:"qr",title:"QR Code Maker",desc:"Turn text or a link into a QR code you can download.",icon:"i-qr",category:"Generate",keywords:"qrcode barcode scan link",html:`
    <div class="card">
      <label class="field-label" for="qrInput">Text or link</label>
      <textarea id="qrInput" rows="3" placeholder="https://example.com">https://pocketknife.vibefactory.in/</textarea>
      <div class="row" style="margin-top:14px">
        <div class="field">
          <label class="field-label" for="qrEcc">Error correction</label>
          <select class="input" id="qrEcc">
            <option value="L">Low (7%)</option>
            <option value="M" selected>Medium (15%)</option>
            <option value="Q">Quartile (25%)</option>
            <option value="H">High (30%)</option>
          </select>
        </div>
        <div class="field">
          <label class="field-label" for="qrSize">Download size</label>
          <select class="input" id="qrSize">
            <option value="256">256 px</option>
            <option value="512" selected>512 px</option>
            <option value="1024">1024 px</option>
          </select>
        </div>
      </div>
    </div>
    <div class="card qr-card">
      <div class="qr-box"><canvas id="qrCanvas" aria-label="QR code"></canvas></div>
      <p class="status" id="qrStatus"></p>
      <div class="btn-row qr-actions">
        <button class="btn btn-primary btn-sm" id="qrPng" type="button">${PK.icon("i-download")}PNG</button>
        <button class="btn btn-ghost btn-sm" id="qrSvg" type="button">${PK.icon("i-download")}SVG</button>
      </div>
    </div>`,init(F,e){qrcode.stringToBytes=qrcode.stringToBytesFuncs["UTF-8"];const P=e("#qrInput"),T=e("#qrCanvas"),A=e("#qrStatus"),S=[e("#qrPng"),e("#qrSvg")],p=4;let w=null;function v(){const r=P.value;if(w=null,!r){T.hidden=!0,S.forEach(g=>{g.disabled=!0}),PK.setStatus(A,"Type something to make a QR code.");return}try{const g=qrcode(0,e("#qrEcc").value);g.addData(r),g.make(),w=g}catch{T.hidden=!0,S.forEach(g=>{g.disabled=!0}),PK.setStatus(A,"Too much text for a QR code. Shorten it or lower the error correction.",!0);return}u(T,8),T.hidden=!1,S.forEach(g=>{g.disabled=!1});const l=w.getModuleCount();PK.setStatus(A,`${l}\xD7${l} modules \xB7 ${new TextEncoder().encode(r).length} bytes`)}function u(r,l){const g=w.getModuleCount(),E=(g+p*2)*l;r.width=r.height=E;const b=r.getContext("2d");b.fillStyle="#fff",b.fillRect(0,0,E,E),b.fillStyle="#000";for(let h=0;h<g;h++)for(let i=0;i<g;i++)w.isDark(h,i)&&b.fillRect((i+p)*l,(h+p)*l,l,l)}e("#qrPng").addEventListener("click",()=>{if(!w)return;const r=Number(e("#qrSize").value),l=Math.max(1,Math.round(r/(w.getModuleCount()+p*2))),g=document.createElement("canvas");u(g,l),PK.download("qrcode.png",g.toDataURL("image/png"))}),e("#qrSvg").addEventListener("click",()=>{if(!w)return;const r=w.createSvgTag({cellSize:8,margin:p*8,scalable:!0});PK.download("qrcode.svg","data:image/svg+xml;charset=utf-8,"+encodeURIComponent(r))}),P.addEventListener("input",PK.debounce(v,120)),e("#qrEcc").addEventListener("change",v),v()}}),PK.register({id:"diff",title:"Text Diff",desc:"Compare two texts and highlight what changed.",icon:"i-diff",category:"Text",keywords:"compare difference changes merge",wide:!0,html:`
    <div class="segmented" role="radiogroup" aria-label="Compare by">
      <label><input type="radio" name="diffMode" value="line" checked><span>Lines</span></label>
      <label><input type="radio" name="diffMode" value="word"><span>Words</span></label>
    </div>
    <div class="two-col">
      <div class="card">
        <label class="field-label" for="diffA">Original</label>
        <textarea id="diffA" rows="8" class="mono-in" spellcheck="false">The quick brown fox
jumps over the lazy dog.
Pack my box with five dozen liquor jugs.</textarea>
      </div>
      <div class="card">
        <label class="field-label" for="diffB">Changed</label>
        <textarea id="diffB" rows="8" class="mono-in" spellcheck="false">The quick brown fox
leaps over the lazy cat.
Pack my box with five dozen liquor jugs.
How vexingly quick daft zebras jump!</textarea>
      </div>
    </div>
    <div class="card result">
      <div class="result-head">
        <span class="field-label">Differences <span id="diffSummary"></span></span>
      </div>
      <div id="diffOutput" class="mono diff-out tall"></div>
      <p class="status" id="diffStatus"></p>
    </div>`,init(F,e){const P=e("#diffA"),T=e("#diffB"),A=e("#diffOutput"),S=e("#diffStatus"),p=e("#diffSummary"),w=4e6,v=PK.escapeHTML;function u(g,E){let b=0;for(;b<g.length&&b<E.length&&g[b]===E[b];)b++;let h=g.length,i=E.length;for(;h>b&&i>b&&g[h-1]===E[i-1];)h--,i--;const c=g.slice(b,h),t=E.slice(b,i),s=c.length,o=t.length;if((s+1)*(o+1)>w)return null;const y=Array.from({length:s+1},()=>new Uint32Array(o+1));for(let n=s-1;n>=0;n--)for(let k=o-1;k>=0;k--)y[n][k]=c[n]===t[k]?y[n+1][k+1]+1:Math.max(y[n+1][k],y[n][k+1]);const d=g.slice(0,b).map(n=>({type:"=",value:n}));let f=0,a=0;for(;f<s&&a<o;)c[f]===t[a]?(d.push({type:"=",value:c[f]}),f++,a++):y[f+1][a]>=y[f][a+1]?d.push({type:"-",value:c[f++]}):d.push({type:"+",value:t[a++]});for(;f<s;)d.push({type:"-",value:c[f++]});for(;a<o;)d.push({type:"+",value:t[a++]});return g.slice(h).forEach(n=>d.push({type:"=",value:n})),d}function r(){const g=F.querySelector('input[name="diffMode"]:checked').value==="line",E=t=>g?t.split(`
`):t.split(/(\s+)/).filter(s=>s!==""),b=u(E(P.value),E(T.value));if(!b){A.innerHTML="",p.textContent="",PK.setStatus(S,"These texts are too large to compare here. Try comparing by lines, or smaller pieces.",!0);return}const h=b.filter(t=>t.type==="+"&&t.value.trim()).length,i=b.filter(t=>t.type==="-"&&t.value.trim()).length,c=g?"line":"word";p.innerHTML=`<span class="badge ok">+${h}</span> <span class="badge bad">\u2212${i}</span>`,g?A.innerHTML=b.map(t=>{const s=t.type==="+"?"ins":t.type==="-"?"del":"",o=t.type==="="?" ":t.type==="+"?"+":"\u2212";return`<div class="diff-line ${s}"><span class="diff-sign">${o}</span>${v(t.value)||" "}</div>`}).join(""):A.innerHTML=b.map(t=>t.type==="="?v(t.value):`<${t.type==="+"?"ins":"del"}>${v(t.value)}</${t.type==="+"?"ins":"del"}>`).join(""),PK.setStatus(S,h||i?`${h} ${c}${h===1?"":"s"} added, ${i} removed`:"The texts are identical.")}const l=PK.debounce(r,200);P.addEventListener("input",l),T.addEventListener("input",l),F.querySelectorAll('input[name="diffMode"]').forEach(g=>g.addEventListener("change",r)),r()}}),PK.register({id:"wordcount",title:"Word Counter",desc:"Words, characters, sentences and reading time.",icon:"i-doc",category:"Text",keywords:"count characters letters length reading time",html:`
    <div class="card">
      <label class="field-label" for="wcInput">Text</label>
      <textarea id="wcInput" rows="8" placeholder="Type or paste text\u2026"></textarea>
    </div>
    <div class="card">
      <div class="stats" id="wcStats"></div>
    </div>
    <div class="card" id="wcTopCard" hidden>
      <h2 class="card-title">Most used words</h2>
      <table class="kv" id="wcTop"></table>
    </div>`,init(F,e){const P=e("#wcInput"),T=[["words","Words"],["chars","Characters"],["noSpace","Without spaces"],["sentences","Sentences"],["paragraphs","Paragraphs"],["lines","Lines"],["read","Reading time"],["speak","Speaking time"]];e("#wcStats").innerHTML=T.map(([r,l])=>`<div class="stat"><div class="stat-v" data-stat="${r}">0</div><div class="stat-l">${l}</div></div>`).join("");const A=new Set("the a an and or but of to in on at for with is it this that be as are was by from".split(" ")),S=window.Intl&&Intl.Segmenter?new Intl.Segmenter(void 0,{granularity:"word"}):null,p=window.Intl&&Intl.Segmenter?new Intl.Segmenter(void 0,{granularity:"grapheme"}):null;function w(r){return S?[...S.segment(r)].filter(l=>l.isWordLike).map(l=>l.segment):r.match(/[\p{L}\p{N}'’-]+/gu)||[]}function v(r,l){const g=Math.round(r/l*60);return g?g<60?`${g} s`:`${Math.floor(g/60)} min ${g%60?g%60+" s":""}`.trim():"0 s"}function u(){const r=P.value,l=w(r),g=p?[...p.segment(r)].length:[...r].length,E={words:l.length,chars:g,noSpace:g-(r.match(/\s/g)||[]).length,sentences:r.trim()?(r.match(/[^.!?…]+[.!?…]+(\s|$)|[^.!?…]+$/g)||[]).filter(i=>i.trim()).length:0,paragraphs:r.split(/\n\s*\n/).filter(i=>i.trim()).length,lines:r?r.split(`
`).length:0,read:v(l.length,238),speak:v(l.length,150)};for(const[i]of T)F.querySelector(`[data-stat="${i}"]`).textContent=typeof E[i]=="number"?E[i].toLocaleString():E[i];const b=new Map;l.forEach(i=>{const c=i.toLowerCase();c.length>2&&!A.has(c)&&b.set(c,(b.get(c)||0)+1)});const h=[...b].sort((i,c)=>c[1]-i[1]).slice(0,5).filter(([,i])=>i>1);e("#wcTopCard").hidden=!h.length,e("#wcTop").innerHTML=h.map(([i,c])=>`<tr><th>${PK.escapeHTML(i)}</th><td>${c}\xD7</td></tr>`).join("")}P.addEventListener("input",u),u()}}),PK.register({id:"json",title:"JSON Formatter",desc:"Pretty-print, minify and validate JSON, with clear error locations.",icon:"i-braces",category:"Developer",keywords:"beautify minify validate lint pretty print",wide:!0,html:`
    <div class="card">
      <label class="field-label" for="jsonInput">JSON</label>
      <textarea id="jsonInput" rows="8" class="mono-in" placeholder='{"name": "Pocketknife", "tools": 18}' spellcheck="false"></textarea>
      <div class="row" style="margin-top:14px">
        <div class="field" style="flex:0 1 180px">
          <label class="field-label" for="jsonIndent">Output</label>
          <select class="input" id="jsonIndent">
            <option value="2" selected>Pretty \xB7 2 spaces</option>
            <option value="4">Pretty \xB7 4 spaces</option>
            <option value="tab">Pretty \xB7 tabs</option>
            <option value="min">Minified</option>
          </select>
        </div>
        <div class="checks">
          <label class="check"><input type="checkbox" id="jsonSort"> Sort keys</label>
        </div>
      </div>
    </div>
    ${PK.resultCard("jsonOutput","Formatted")}`,init(F,e){const P=e("#jsonInput"),T=e("#jsonOutput"),A=e("#jsonOutputStatus");T.classList.add("pre","tall");const S=u=>Array.isArray(u)?u.map(S):u&&typeof u=="object"?Object.fromEntries(Object.keys(u).sort().map(r=>[r,S(u[r])])):u;function p(u){let r=0;const l=i=>{throw{pos:r,msg:r>=u.length?"Unexpected end of input":i}},g=()=>{for(;r<u.length&&` 	
\r`.includes(u[r]);)r++},E=i=>{u.startsWith(i,r)?r+=i.length:l("Unexpected character")};function b(){for(r++;r<u.length&&u[r]!=='"';){if(u[r]==="\\"){if(r++,u[r]==="u"){/^[0-9a-fA-F]{4}$/.test(u.substr(r+1,4))||l("Bad \\u escape"),r+=5;continue}'"\\/bfnrt'.includes(u[r])||l("Bad escape")}else u.charCodeAt(r)<32&&l("Unescaped control character in string");r++}r>=u.length&&l("Unterminated string"),r++}function h(){g();const i=u[r];if(i==="{"){if(r++,g(),u[r]==="}"){r++;return}for(;;){if(g(),u[r]!=='"'&&l('Expected a "quoted" key'),b(),g(),u[r]!==":"&&l('Expected ":"'),r++,h(),g(),u[r]===","){r++,g(),u[r]==="}"&&l("Trailing comma");continue}if(u[r]==="}"){r++;return}l('Expected "," or "}"')}}if(i==="["){if(r++,g(),u[r]==="]"){r++;return}for(;;){if(h(),g(),u[r]===","){r++,g(),u[r]==="]"&&l("Trailing comma");continue}if(u[r]==="]"){r++;return}l('Expected "," or "]"')}}if(i==='"')return b();if(i==="t")return E("true");if(i==="f")return E("false");if(i==="n")return E("null");const c=/^-?(0|[1-9]\d*)(\.\d+)?([eE][+-]?\d+)?/.exec(u.slice(r));if(c&&c[0]){r+=c[0].length;return}l(r>=u.length?"Unexpected end of input":"Unexpected character")}try{h(),g(),r<u.length&&l("Unexpected text after the JSON value")}catch(i){if(i.pos===void 0)throw i;const c=u.slice(0,i.pos).split(`
`),t=u[i.pos];return`${i.msg}${t?` "${t}"`:""} at line ${c.length}, column ${c[c.length-1].length+1}`}return null}function w(u){let r=0;return function l(g){if(g&&typeof g=="object")for(const E in g)r++,l(g[E])}(u),r}function v(){const u=P.value;if(P.classList.remove("invalid"),!u.trim()){T.textContent="",PK.setStatus(A,"");return}let r;try{r=JSON.parse(u)}catch(g){P.classList.add("invalid"),T.textContent="";const E=p(u);PK.setStatus(A,`Invalid JSON: ${E||g.message.replace(/^JSON\.parse: /,"")}`,!0);return}e("#jsonSort").checked&&(r=S(r));const l=e("#jsonIndent").value;T.textContent=JSON.stringify(r,null,l==="min"?0:l==="tab"?"	":Number(l)),e("#jsonOutputLabel").textContent=l==="min"?"Minified":"Formatted",PK.setStatus(A,`Valid JSON \xB7 ${w(r).toLocaleString()} values \xB7 ${T.textContent.length.toLocaleString()} characters`)}P.addEventListener("input",PK.debounce(v,120)),e("#jsonIndent").addEventListener("change",v),e("#jsonSort").addEventListener("change",v),PK.setupCopy(e("[data-copy]"),()=>T.textContent)}}),PK.register({id:"regex",title:"Regex Tester",desc:"Test regular expressions with live highlighting and capture groups.",icon:"i-regex",category:"Developer",keywords:"regular expression pattern match replace",wide:!0,html:`
    <div class="card">
      <label class="field-label" for="reInput">Pattern</label>
      <div class="re-pattern">
        <span>/</span>
        <input class="input mono-in" id="reInput" value="(\\w+)@(\\w+)\\.com" autocomplete="off" spellcheck="false" aria-label="Regular expression">
        <span>/</span>
      </div>
      <div class="checks" style="margin-top:12px" id="reFlags">
        <label class="check" title="Find all matches"><input type="checkbox" value="g" checked> g \xB7 global</label>
        <label class="check" title="Ignore case"><input type="checkbox" value="i"> i \xB7 ignore case</label>
        <label class="check" title="^ and $ match at line breaks"><input type="checkbox" value="m"> m \xB7 multiline</label>
        <label class="check" title=". matches newlines"><input type="checkbox" value="s"> s \xB7 dot-all</label>
        <label class="check" title="Unicode mode"><input type="checkbox" value="u"> u \xB7 unicode</label>
      </div>
      <p class="status" id="reStatus"></p>
    </div>
    <div class="two-col">
      <div class="card">
        <label class="field-label" for="reText">Test text</label>
        <textarea id="reText" rows="7" class="mono-in" spellcheck="false">Contact ada@example.com or grace@navy.com.
Not an email: hello@world</textarea>
      </div>
      <div class="card result">
        <div class="result-head"><span class="field-label">Matches</span></div>
        <div id="reHighlight" class="mono re-out"></div>
      </div>
    </div>
    <div class="card" id="reListCard" hidden>
      <h2 class="card-title">Match details</h2>
      <div id="reList" class="re-list"></div>
    </div>
    <div class="card">
      <label class="field-label" for="reReplace">Replace with <span class="muted">(optional \xB7 use $1, $2 or $&lt;name&gt;)</span></label>
      <input class="input mono-in" id="reReplace" placeholder="$2: $1" autocomplete="off" spellcheck="false">
      <div id="reReplaceOut" hidden>
        <div class="result-head" style="margin-top:14px"><span class="field-label">Result</span>${PK.copyButton()}</div>
        <output id="reReplaced" class="mono"></output>
      </div>
    </div>`,init(F,e){const T=e("#reInput"),A=e("#reText"),S=e("#reReplace"),p=e("#reStatus"),w=e("#reHighlight"),v=e("#reList"),u=PK.escapeHTML,r=()=>[...F.querySelectorAll("#reFlags input:checked")].map(E=>E.value).join("");function l(){const E=A.value;T.classList.remove("invalid"),e("#reReplaceOut").hidden=!0;let b;try{b=new RegExp(T.value,r())}catch(s){T.classList.add("invalid"),PK.setStatus(p,s.message.replace(/^Invalid regular expression: /,""),!0),w.textContent=E,e("#reListCard").hidden=!0;return}const h=[];if(T.value){const s=new RegExp(b.source,b.flags.includes("g")?b.flags:b.flags+"g");for(const o of E.matchAll(s))if(h.push(o),!b.flags.includes("g")||h.length>=1e3)break}let i="",c=0;h.forEach((s,o)=>{i+=u(E.slice(c,s.index)),i+=`<mark class="m${o%2}">${u(s[0])||'<span class="re-empty"></span>'}</mark>`,c=s.index+s[0].length}),w.innerHTML=i+u(E.slice(c));const t=h.length>=1e3?" (showing the first 1000)":"";PK.setStatus(p,T.value?`${h.length} match${h.length===1?"":"es"}${t}`:"Type a pattern."),e("#reListCard").hidden=!h.length,v.innerHTML=h.slice(0,100).map((s,o)=>{const y=s.slice(1).map((f,a)=>`<tr><th>Group ${a+1}</th><td>${f===void 0?'<span class="muted">(no match)</span>':u(f)}</td></tr>`).join(""),d=s.groups?Object.entries(s.groups).map(([f,a])=>`<tr><th>${u(f)}</th><td>${a===void 0?'<span class="muted">(no match)</span>':u(a)}</td></tr>`).join(""):"";return`<div class="re-item"><div class="re-item-head"><span class="badge ok">#${o+1}</span> <code>${u(s[0])||"(empty)"}</code> <span class="muted">at index ${s.index}</span></div>${y||d?`<table class="kv">${y}${d}</table>`:""}</div>`}).join(""),S.value&&(e("#reReplaced").textContent=E.replace(b,S.value),e("#reReplaceOut").hidden=!1)}const g=PK.debounce(l,120);[T,A,S].forEach(E=>E.addEventListener("input",g)),F.querySelectorAll("#reFlags input").forEach(E=>E.addEventListener("change",l)),PK.setupCopy(e("[data-copy]"),()=>e("#reReplaced").textContent),l()}}),PK.register({id:"base64",title:"Base64 Encoder",desc:"Encode or decode text and files as Base64.",icon:"i-code",category:"Developer",keywords:"decode atob btoa",html:`
    <div class="segmented" role="radiogroup" aria-label="Mode">
      <label><input type="radio" name="b64Mode" value="encode" checked><span>Encode</span></label>
      <label><input type="radio" name="b64Mode" value="decode"><span>Decode</span></label>
    </div>
    <div class="card">
      <label class="field-label" for="b64Input" id="b64InputLabel">Text</label>
      <textarea id="b64Input" rows="5" placeholder="Type or paste text\u2026"></textarea>
      <div id="b64FileGroup">
        <div class="divider"><span>or</span></div>
        ${PK.dropzone("b64File")}
      </div>
    </div>
    ${PK.resultCard("b64Output","Base64")}`,init(F,e){const P=e("#b64Input"),T=e("#b64File"),A=e("#b64FileGroup"),S=e("#b64Output"),p=e("#b64OutputStatus"),w=e("#b64InputLabel"),v=e("#b64OutputLabel"),u=F.querySelectorAll('input[name="b64Mode"]'),r=PK.setupDropzone(T),l=()=>F.querySelector('input[name="b64Mode"]:checked').value;function g(i){let c="";for(let t=0;t<i.length;t+=32768)c+=String.fromCharCode.apply(null,i.subarray(t,t+32768));return btoa(c)}function E(i){let c=i.replace(/\s+/g,"").replace(/-/g,"+").replace(/_/g,"/");for(;c.length%4;)c+="=";const t=Uint8Array.from(atob(c),s=>s.charCodeAt(0));return new TextDecoder("utf-8",{fatal:!0}).decode(t)}function b(){const i=P.value;if(l()==="encode"){S.textContent=g(new TextEncoder().encode(i)),PK.setStatus(p,i?`Encoded text (${i.length} characters)`:"");return}if(!i.trim()){S.textContent="",PK.setStatus(p,"");return}try{S.textContent=E(i),PK.setStatus(p,"Decoded Base64")}catch(c){S.textContent="",PK.setStatus(p,c instanceof TypeError?"Decoded data is not valid UTF-8 text.":"Not valid Base64.",!0)}}function h(){const i=l()==="encode";w.textContent=i?"Text":"Base64",v.textContent=i?"Base64":"Text",P.placeholder=i?"Type or paste text\u2026":"Paste Base64\u2026",A.hidden=!i,r.clear(),b()}P.addEventListener("input",()=>{r.clear(),b()}),u.forEach(i=>i.addEventListener("change",h)),T.addEventListener("change",async()=>{const i=T.files[0];i&&(P.value="",S.textContent="Encoding\u2026",S.textContent=g(new Uint8Array(await i.arrayBuffer())),PK.setStatus(p,`Encoded file "${i.name}" (${PK.formatBytes(i.size)})`))}),PK.setupCopy(e("[data-copy]"),()=>S.textContent),h()}}),PK.register({id:"url",title:"URL Encoder",desc:"Percent-encode or decode text, and break a URL into its parts.",icon:"i-link",category:"Developer",keywords:"percent encode decode query string uri",html:`
    <div class="segmented" role="radiogroup" aria-label="Mode">
      <label><input type="radio" name="urlMode" value="encode" checked><span>Encode</span></label>
      <label><input type="radio" name="urlMode" value="decode"><span>Decode</span></label>
    </div>
    <div class="card">
      <label class="field-label" for="urlInput" id="urlInputLabel">Text</label>
      <textarea id="urlInput" rows="4" class="mono-in" placeholder="Type or paste text\u2026"></textarea>
      <div class="checks" style="margin-top:12px">
        <label class="check" id="urlWholeWrap"><input type="checkbox" id="urlWhole"> Keep URL characters (: / ? &amp; =)</label>
        <label class="check" id="urlPlusWrap" hidden><input type="checkbox" id="urlPlus" checked> Treat + as space</label>
      </div>
    </div>
    ${PK.resultCard("urlOutput","Encoded")}
    <div class="card" id="urlPartsCard" hidden>
      <h2 class="card-title">URL parts</h2>
      <table class="kv" id="urlParts"></table>
    </div>`,init(F,e){const P=e("#urlInput"),T=e("#urlOutput"),A=e("#urlOutputStatus"),S=e("#urlWhole"),p=e("#urlPlus"),w=e("#urlPartsCard"),v=e("#urlParts"),u=()=>F.querySelector('input[name="urlMode"]:checked').value,r=PK.escapeHTML;function l(h){let i;try{i=new URL(h.trim())}catch{w.hidden=!0;return}if(!/^https?:|^ftp:|^wss?:/.test(i.protocol)){w.hidden=!0;return}const c=[["Protocol",i.protocol.replace(":","")],["Host",i.hostname],["Port",i.port||"(default)"],["Path",g(i.pathname)]];for(const[t,s]of i.searchParams)c.push([`Query: ${t}`,s]);i.hash&&c.push(["Fragment",g(i.hash.slice(1))]),v.innerHTML=c.map(([t,s])=>`<tr><th>${r(t)}</th><td>${r(s)||'<span class="muted">(empty)</span>'}</td></tr>`).join(""),w.hidden=!1}function g(h){try{return decodeURIComponent(h)}catch{return h}}function E(){const h=P.value;if(u()==="encode"){T.textContent=S.checked?encodeURI(h):encodeURIComponent(h),PK.setStatus(A,""),l(h);return}try{T.textContent=decodeURIComponent(p.checked?h.replace(/\+/g," "):h),PK.setStatus(A,""),l(T.textContent)}catch{T.textContent="",PK.setStatus(A,"Malformed percent-encoding (a % must be followed by two hex digits).",!0),w.hidden=!0}}function b(){const h=u()==="encode";e("#urlInputLabel").textContent=h?"Text":"Encoded text",e("#urlOutputLabel").textContent=h?"Encoded":"Decoded",P.placeholder=h?"Type or paste text\u2026":"Paste percent-encoded text\u2026",e("#urlWholeWrap").hidden=!h,e("#urlPlusWrap").hidden=h,E()}P.addEventListener("input",E),S.addEventListener("change",E),p.addEventListener("change",E),F.querySelectorAll('input[name="urlMode"]').forEach(h=>h.addEventListener("change",b)),PK.setupCopy(e("[data-copy]"),()=>T.textContent),b()}}),PK.register({id:"jwt",title:"JWT Decoder",desc:"Read the header, payload and expiry of a JSON Web Token.",icon:"i-key",category:"Developer",keywords:"json web token bearer auth claims",html:`
    <div class="card">
      <label class="field-label" for="jwtInput">Token</label>
      <textarea id="jwtInput" rows="4" class="mono-in" placeholder="eyJhbGciOi\u2026"></textarea>
      <p class="status" id="jwtStatus">The signature is not verified \u2014 this only reads the token.</p>
    </div>
    <div class="card" id="jwtClaimsCard" hidden>
      <h2 class="card-title">Summary</h2>
      <table class="kv" id="jwtClaims"></table>
    </div>
    <div class="two-col">
      <div class="card result">
        <div class="result-head"><span class="field-label">Header</span>${PK.copyButton()}</div>
        <output id="jwtHeader" class="mono pre"></output>
      </div>
      <div class="card result">
        <div class="result-head"><span class="field-label">Payload</span>${PK.copyButton()}</div>
        <output id="jwtPayload" class="mono pre tall"></output>
      </div>
    </div>`,init(F,e){const P=e("#jwtInput"),T=e("#jwtStatus"),A=e("#jwtHeader"),S=e("#jwtPayload"),p=e("#jwtClaimsCard"),w=e("#jwtClaims"),v=PK.escapeHTML,u="The signature is not verified \u2014 this only reads the token.";function r(h){let i=h.replace(/-/g,"+").replace(/_/g,"/");for(;i.length%4;)i+="=";const c=Uint8Array.from(atob(i),t=>t.charCodeAt(0));return JSON.parse(new TextDecoder().decode(c))}function l(h,i){if(typeof i!="number")return"";const c=new Date(i*1e3);return`<tr><th>${h}</th><td>${v(c.toLocaleString())} <span class="muted">(${v(PK.relativeTime(c))})</span></td></tr>`}function g(){const h=P.value.trim().replace(/^Bearer\s+/i,"");if(A.textContent=S.textContent="",p.hidden=!0,P.classList.remove("invalid"),!h){PK.setStatus(T,u);return}const i=h.split(".");if(i.length<2){P.classList.add("invalid"),PK.setStatus(T,"A JWT has parts separated by dots (header.payload.signature).",!0);return}let c,t;try{c=r(i[0])}catch{P.classList.add("invalid"),PK.setStatus(T,"The header is not valid Base64url-encoded JSON.",!0);return}try{t=r(i[1])}catch{P.classList.add("invalid"),PK.setStatus(T,"The payload is not valid Base64url-encoded JSON.",!0);return}A.textContent=JSON.stringify(c,null,2),S.textContent=JSON.stringify(t,null,2);const s=Date.now()/1e3;let o='<span class="badge ok">No expiry</span>';typeof t.exp=="number"&&(o=t.exp<s?'<span class="badge bad">Expired</span>':'<span class="badge ok">Not expired</span>'),typeof t.nbf=="number"&&t.nbf>s&&(o='<span class="badge warn">Not valid yet</span>'),w.innerHTML=`<tr><th>Status</th><td>${o}</td></tr><tr><th>Algorithm</th><td>${v(c.alg||"\u2014")}${c.alg==="none"?' <span class="badge bad">Unsigned</span>':""}</td></tr>`+(t.sub!==void 0?`<tr><th>Subject</th><td>${v(t.sub)}</td></tr>`:"")+(t.iss!==void 0?`<tr><th>Issuer</th><td>${v(t.iss)}</td></tr>`:"")+(t.aud!==void 0?`<tr><th>Audience</th><td>${v([].concat(t.aud).join(", "))}</td></tr>`:"")+l("Issued",t.iat)+l("Not before",t.nbf)+l("Expires",t.exp),p.hidden=!1,PK.setStatus(T,u)}P.addEventListener("input",g);const[E,b]=F.querySelectorAll("[data-copy]");PK.setupCopy(E,()=>A.textContent),PK.setupCopy(b,()=>S.textContent)}}),PK.register({id:"timestamp",title:"Timestamp Converter",desc:"Convert between Unix timestamps and readable dates.",icon:"i-clock",category:"Developer",keywords:"unix epoch time date utc iso",html:`
    <div class="card">
      <h2 class="card-title">Now</h2>
      <div class="out-list">
        <div class="out-row"><span class="out-name">Unix seconds</span><span class="out-val" id="tsNowS"></span>${PK.copyButton()}</div>
        <div class="out-row"><span class="out-name">Unix milliseconds</span><span class="out-val" id="tsNowMs"></span>${PK.copyButton()}</div>
      </div>
    </div>
    <div class="card">
      <h2 class="card-title">Timestamp \u2192 date</h2>
      <label class="field-label" for="tsInput">Unix timestamp (seconds or milliseconds)</label>
      <input class="input mono-in" id="tsInput" inputmode="numeric" placeholder="1700000000" autocomplete="off">
      <p class="status" id="tsStatus"></p>
      <div class="out-list" id="tsOut">
        <div class="out-row"><span class="out-name">Local time</span><span class="out-val" id="tsLocal"></span>${PK.copyButton()}</div>
        <div class="out-row"><span class="out-name">UTC (ISO 8601)</span><span class="out-val" id="tsIso"></span>${PK.copyButton()}</div>
        <div class="out-row"><span class="out-name">Relative</span><span class="out-val" id="tsRel"></span>${PK.copyButton()}</div>
      </div>
    </div>
    <div class="card">
      <h2 class="card-title">Date \u2192 timestamp</h2>
      <label class="field-label" for="tsDate">Local date and time</label>
      <input class="input" type="datetime-local" id="tsDate" step="1">
      <div class="out-list" style="margin-top:12px">
        <div class="out-row"><span class="out-name">Unix seconds</span><span class="out-val" id="tsToS"></span>${PK.copyButton()}</div>
        <div class="out-row"><span class="out-name">Unix milliseconds</span><span class="out-val" id="tsToMs"></span>${PK.copyButton()}</div>
      </div>
    </div>`,init(F,e){const P=e("#tsInput"),T=e("#tsStatus"),A=e("#tsDate"),S=["tsNowS","tsNowMs","tsLocal","tsIso","tsRel","tsToS","tsToMs"];F.querySelectorAll("[data-copy]").forEach((l,g)=>PK.setupCopy(l,()=>e("#"+S[g]).textContent));const p=new Intl.DateTimeFormat(void 0,{dateStyle:"full",timeStyle:"long"});function w(){const l=Date.now();e("#tsNowS").textContent=Math.floor(l/1e3),e("#tsNowMs").textContent=l}function v(){const l=P.value.trim();if(P.classList.remove("invalid"),["tsLocal","tsIso","tsRel"].forEach(h=>{e("#"+h).textContent=""}),!l){PK.setStatus(T,"");return}if(!/^-?\d+(\.\d+)?$/.test(l)){P.classList.add("invalid"),PK.setStatus(T,"Enter digits only, like 1700000000.",!0);return}const g=Number(l),E=Math.abs(g)>=1e11,b=new Date(E?g:g*1e3);if(isNaN(b)){P.classList.add("invalid"),PK.setStatus(T,"That timestamp is out of range.",!0);return}e("#tsLocal").textContent=p.format(b),e("#tsIso").textContent=b.toISOString(),e("#tsRel").textContent=PK.relativeTime(b),PK.setStatus(T,`Read as ${E?"milliseconds":"seconds"}`)}function u(){const l=new Date(A.value);e("#tsToS").textContent=isNaN(l)?"":Math.floor(l.getTime()/1e3),e("#tsToMs").textContent=isNaN(l)?"":l.getTime()}const r=new Date;r.setMilliseconds(0),A.value=new Date(r.getTime()-r.getTimezoneOffset()*6e4).toISOString().slice(0,19),P.value=Math.floor(r.getTime()/1e3),P.addEventListener("input",v),A.addEventListener("input",u),w(),v(),u(),setInterval(()=>{F.hidden||(w(),e("#tsRel").textContent&&v())},1e3)}}),PK.register({id:"numbase",title:"Number Base Converter",desc:"Convert between binary, octal, decimal and hexadecimal.",icon:"i-calc",category:"Developer",keywords:"binary hex hexadecimal octal decimal radix",html:`
    <div class="card">
      <p class="status" style="margin:0 0 12px">Type in any box \u2014 the others update. Works with very large numbers.</p>
      <div class="nb-grid" id="nbGrid"></div>
      <p class="status" id="nbStatus"></p>
    </div>`,init(F,e){const P=[{id:"dec",name:"Decimal",radix:10,re:/^[0-9]+$/,prefix:""},{id:"hex",name:"Hexadecimal",radix:16,re:/^[0-9a-f]+$/i,prefix:"0x"},{id:"bin",name:"Binary",radix:2,re:/^[01]+$/,prefix:"0b"},{id:"oct",name:"Octal",radix:8,re:/^[0-7]+$/,prefix:"0o"}],T=e("#nbStatus");e("#nbGrid").innerHTML=P.map(w=>`
      <div class="field">
        <label class="field-label" for="nb-${w.id}">${w.name} <span class="val">base ${w.radix}</span></label>
        <div class="input-copy">
          <input class="input mono-in" id="nb-${w.id}" autocomplete="off" spellcheck="false" inputmode="${w.radix===10?"numeric":"text"}">
          ${PK.copyButton()}
        </div>
      </div>`).join("");const A=P.map(w=>e("#nb-"+w.id));F.querySelectorAll("[data-copy]").forEach((w,v)=>PK.setupCopy(w,()=>A[v].value));function S(w,v){let u=w.trim().replace(/[\s_]/g,"");const r=u.startsWith("-");if(r&&(u=u.slice(1)),v.prefix&&u.toLowerCase().startsWith(v.prefix)&&(u=u.slice(2)),!u||!v.re.test(u))return null;let l=0n;const g=BigInt(v.radix);for(const E of u.toLowerCase())l=l*g+BigInt(parseInt(E,v.radix));return r?-l:l}function p(w){const v=A.indexOf(w),u=w.value;if(A.forEach(E=>E.classList.remove("invalid")),!u.trim()){A.forEach(E=>{E!==w&&(E.value="")}),PK.setStatus(T,"");return}const r=S(u,P[v]);if(r===null){w.classList.add("invalid"),PK.setStatus(T,`Not a valid ${P[v].name.toLowerCase()} number.`,!0);return}const l=r<0n?-r:r;P.forEach((E,b)=>{b!==v&&(A[b].value=(r<0n?"-":"")+l.toString(E.radix).toUpperCase())});const g=l.toString(2).length;PK.setStatus(T,`${g} bit${g===1?"":"s"}${r>BigInt(Number.MAX_SAFE_INTEGER)?" \xB7 larger than JavaScript\u2019s safe integer range":""}`)}A.forEach(w=>w.addEventListener("input",()=>p(w))),A[0].value="255",p(A[0])}}),PK.register({id:"color",title:"Color Converter",desc:"Convert HEX, RGB and HSL, and check text contrast.",icon:"i-palette",category:"Developer",keywords:"colour hex rgb hsl contrast wcag picker",html:`
    <div class="card">
      <label class="field-label" for="colorInput">Any CSS color</label>
      <div class="row" style="flex-wrap:nowrap">
        <input type="color" id="colorPick" value="#0f766e" aria-label="Pick a color">
        <input class="input mono-in" id="colorInput" value="#0f766e" autocomplete="off" spellcheck="false" placeholder="#0f766e, rgb(15 118 110), hsl(175 77% 26%), teal\u2026">
      </div>
      <p class="status" id="colorStatus"></p>
    </div>
    <div class="card">
      <div class="swatch" id="colorSwatch"><span>Aa</span><span>Aa</span></div>
      <div class="out-list" style="margin-top:16px">
        <div class="out-row"><span class="out-name">HEX</span><span class="out-val" id="cHex"></span>${PK.copyButton()}</div>
        <div class="out-row"><span class="out-name">RGB</span><span class="out-val" id="cRgb"></span>${PK.copyButton()}</div>
        <div class="out-row"><span class="out-name">HSL</span><span class="out-val" id="cHsl"></span>${PK.copyButton()}</div>
      </div>
    </div>
    <div class="card">
      <h2 class="card-title">Contrast</h2>
      <table class="kv" id="colorContrast"></table>
    </div>`,init(F,e){const P=e("#colorInput"),T=e("#colorPick"),A=e("#colorStatus"),S=e("#colorSwatch"),p=["cHex","cRgb","cHsl"].map(b=>e("#"+b));F.querySelectorAll("[data-copy]").forEach((b,h)=>PK.setupCopy(b,()=>p[h].textContent));const w=document.createElement("canvas").getContext("2d");function v(b){const h=b.trim();if(!h||!CSS.supports("color",h))return null;w.clearRect(0,0,1,1),w.fillStyle="#000",w.fillStyle=h,w.fillRect(0,0,1,1);const[i,c,t,s]=w.getImageData(0,0,1,1).data;return{r:i,g:c,b:t,a:s/255}}function u({r:b,g:h,b:i}){b/=255,h/=255,i/=255;const c=Math.max(b,h,i),t=Math.min(b,h,i),s=(c+t)/2;let o=0,y=0;if(c!==t){const d=c-t;y=s>.5?d/(2-c-t):d/(c+t),o=c===b?(h-i)/d+(h<i?6:0):c===h?(i-b)/d+2:(b-h)/d+4,o*=60}return{h:Math.round(o),s:Math.round(y*100),l:Math.round(s*100)}}const r=({r:b,g:h,b:i})=>{const c=t=>(t/=255,t<=.03928?t/12.92:((t+.055)/1.055)**2.4);return .2126*c(b)+.7152*c(h)+.0722*c(i)},l=(b,h)=>{const[i,c]=[r(b),r(h)].sort((t,s)=>s-t);return(i+.05)/(c+.05)},g=b=>b>=7?'<span class="badge ok">AAA</span>':b>=4.5?'<span class="badge ok">AA</span>':b>=3?'<span class="badge warn">AA large text only</span>':'<span class="badge bad">Fails</span>';function E(b){const h=v(b?T.value:P.value);if(P.classList.toggle("invalid",!h),!h){PK.setStatus(A,"Not a color the browser recognises.",!0);return}PK.setStatus(A,h.a<1?"Transparency is ignored for conversion and contrast.":"");const i="#"+[h.r,h.g,h.b].map(d=>d.toString(16).padStart(2,"0")).join(""),c=u(h);b?P.value=i:T.value=i,p[0].textContent=i,p[1].textContent=`rgb(${h.r}, ${h.g}, ${h.b})`,p[2].textContent=`hsl(${c.h}, ${c.s}%, ${c.l}%)`,S.style.background=i;const t={r:255,g:255,b:255},s={r:0,g:0,b:0},o=l(h,t),y=l(h,s);e("#colorContrast").innerHTML=`<tr><th>White text</th><td>${o.toFixed(2)} : 1 ${g(o)}</td></tr><tr><th>Black text</th><td>${y.toFixed(2)} : 1 ${g(y)}</td></tr>`}P.addEventListener("input",()=>E(!1)),T.addEventListener("input",()=>E(!0)),E(!1)}}),PK.register({id:"case",title:"Case Converter",desc:"camelCase, snake_case, Title Case and more, all at once.",icon:"i-case",category:"Developer",keywords:"camel snake kebab pascal title upper lower constant",html:`
    <div class="card">
      <label class="field-label" for="caseInput">Text</label>
      <textarea id="caseInput" rows="3" placeholder="Type or paste text\u2026">Hello world from Pocketknife</textarea>
    </div>
    <div class="card"><div class="out-list" id="caseList"></div></div>`,init(F,e){const P=e("#caseInput"),T=v=>v.replace(/([a-z\d])([A-Z])/g,"$1 $2").replace(/([A-Z]+)([A-Z][a-z])/g,"$1 $2").split(/[^\p{L}\p{N}]+/u).filter(Boolean),A=v=>v.charAt(0).toUpperCase()+v.slice(1).toLowerCase(),S=[["camelCase",v=>v.map((u,r)=>r?A(u):u.toLowerCase()).join("")],["PascalCase",v=>v.map(A).join("")],["snake_case",v=>v.map(u=>u.toLowerCase()).join("_")],["kebab-case",v=>v.map(u=>u.toLowerCase()).join("-")],["CONSTANT_CASE",v=>v.map(u=>u.toUpperCase()).join("_")],["dot.case",v=>v.map(u=>u.toLowerCase()).join(".")],["Title Case",null,v=>v.toLowerCase().replace(/(^|[\s\-(“"'])(\p{L})/gu,(u,r,l)=>r+l.toUpperCase())],["Sentence case",null,v=>v.toLowerCase().replace(/(^\s*|[.!?]\s+)(\p{L})/gu,(u,r,l)=>r+l.toUpperCase())],["lowercase",null,v=>v.toLowerCase()],["UPPERCASE",null,v=>v.toUpperCase()]];e("#caseList").innerHTML=S.map(([v])=>`
      <div class="out-row"><span class="out-name">${v}</span><span class="out-val" data-case></span>${PK.copyButton()}</div>`).join("");const p=[...F.querySelectorAll("[data-case]")];F.querySelectorAll("[data-copy]").forEach((v,u)=>PK.setupCopy(v,()=>p[u].textContent));function w(){const v=P.value,u=T(v);S.forEach(([,r,l],g)=>{p[g].textContent=r?r(u):l(v)})}P.addEventListener("input",w),w()}}),PK.register({id:"md5",title:"MD5 Hasher",desc:"Hash text or files with MD5.",icon:"i-hash",category:"Developer",keywords:"checksum digest",html:`
    <div class="card">
      <label class="field-label" for="md5Input">Text</label>
      <textarea id="md5Input" rows="5" placeholder="Type or paste text\u2026"></textarea>
      <div class="divider"><span>or</span></div>
      ${PK.dropzone("md5File")}
    </div>
    ${PK.resultCard("md5Output","MD5 hash")}`,init(F,e){const P=e("#md5Input"),T=e("#md5File"),A=e("#md5Output"),S=e("#md5OutputStatus"),p=PK.setupDropzone(T),w=new TextEncoder;function v(){A.textContent=md5(w.encode(P.value)),S.textContent=P.value?`Hash of: text (${P.value.length} characters)`:"Hash of: empty text"}P.addEventListener("input",()=>{p.clear(),v()}),T.addEventListener("change",async()=>{const u=T.files[0];u&&(P.value="",A.textContent="Hashing\u2026",A.textContent=md5(new Uint8Array(await u.arrayBuffer())),S.textContent=`Hash of: file "${u.name}" (${PK.formatBytes(u.size)})`)}),PK.setupCopy(e("[data-copy]"),()=>A.textContent),v()}}),PK.register({id:"sha",title:"SHA Hasher",desc:"SHA-1, SHA-256, SHA-384 and SHA-512 for text or files.",icon:"i-shield",category:"Developer",keywords:"sha1 sha256 sha512 checksum digest",html:`
    <div class="card">
      <label class="field-label" for="shaInput">Text</label>
      <textarea id="shaInput" rows="5" placeholder="Type or paste text\u2026"></textarea>
      <div class="divider"><span>or</span></div>
      ${PK.dropzone("shaFile")}
    </div>
    <div class="card">
      <div class="out-list" id="shaList"></div>
      <p class="status" id="shaStatus"></p>
    </div>`,init(F,e){const P=["SHA-1","SHA-256","SHA-384","SHA-512"],T=e("#shaInput"),A=e("#shaFile"),S=e("#shaList"),p=e("#shaStatus"),w=PK.setupDropzone(A),v=new TextEncoder;S.innerHTML=P.map(b=>`
      <div class="out-row">
        <span class="out-name">${b}</span>
        <span class="out-val" data-algo="${b}"></span>
        ${PK.copyButton()}
      </div>`).join("");const u=[...S.querySelectorAll("[data-algo]")];if(S.querySelectorAll("[data-copy]").forEach((b,h)=>PK.setupCopy(b,()=>u[h].textContent)),!(window.crypto&&crypto.subtle)){PK.setStatus(p,"SHA hashing needs a secure (https) connection in this browser.",!0);return}const r=b=>[...new Uint8Array(b)].map(h=>h.toString(16).padStart(2,"0")).join("");let l=0;async function g(b,h){const i=++l,c=await Promise.all(P.map(t=>crypto.subtle.digest(t,b)));i===l&&(c.forEach((t,s)=>{u[s].textContent=r(t)}),PK.setStatus(p,h))}const E=()=>g(v.encode(T.value),T.value?`Hash of: text (${T.value.length} characters)`:"Hash of: empty text");T.addEventListener("input",()=>{w.clear(),E()}),A.addEventListener("change",async()=>{const b=A.files[0];b&&(T.value="",PK.setStatus(p,"Hashing\u2026"),g(await b.arrayBuffer(),`Hash of: file "${b.name}" (${PK.formatBytes(b.size)})`))}),E()}}),PK.register({id:"hex",title:"Hex Viewer",desc:"See the raw bytes of a file or text as hex and ASCII.",icon:"i-chip",category:"Developer",keywords:"hexdump bytes binary inspect",wide:!0,html:`
    <div class="card">
      ${PK.dropzone("hexFile")}
      <div class="divider"><span>or</span></div>
      <label class="field-label" for="hexInput">Text (UTF-8)</label>
      <textarea id="hexInput" rows="3" placeholder="Type or paste text\u2026"></textarea>
    </div>
    ${PK.resultCard("hexOutput","Hex dump")}`,init(F,e){const T=e("#hexInput"),A=e("#hexFile"),S=e("#hexOutput"),p=e("#hexOutputStatus"),w=PK.setupDropzone(A);S.classList.add("pre","tall");const v=r=>r.toString(16).padStart(2,"0");function u(r,l,g=r.length){const E=Math.min(r.length,65536),b=[];for(let i=0;i<E;i+=16){const c=r.subarray(i,Math.min(i+16,E));let t="",s="";for(let o=0;o<16;o++)o===8&&(t+=" "),o<c.length?(t+=v(c[o])+" ",s+=c[o]>=32&&c[o]<127?String.fromCharCode(c[o]):"."):t+="   ";b.push(i.toString(16).padStart(8,"0")+"  "+t+" |"+s+"|")}S.textContent=b.join(`
`);const h=g>65536?` \xB7 showing the first ${PK.formatBytes(65536)}`:"";PK.setStatus(p,g?`${l} \xB7 ${PK.formatBytes(g)}${h}`:"")}T.addEventListener("input",()=>{w.clear(),u(new TextEncoder().encode(T.value),"Text")}),A.addEventListener("change",async()=>{const r=A.files[0];if(!r)return;T.value="",S.textContent="Reading\u2026";const l=new Uint8Array(await r.slice(0,65536).arrayBuffer());u(l,`File "${r.name}"`,r.size)}),PK.setupCopy(e("[data-copy]"),()=>S.textContent)}}),PK.register({id:"lorem",title:"Lorem Ipsum",desc:"Placeholder paragraphs, sentences or words for mock-ups.",icon:"i-text",category:"Developer",keywords:"placeholder dummy filler text",html:`
    <div class="card">
      <div class="row">
        <div class="field" style="flex:0 1 120px">
          <label class="field-label" for="loremCount">Amount</label>
          <input class="input" type="number" id="loremCount" min="1" max="100" value="3">
        </div>
        <div class="field">
          <label class="field-label" for="loremUnit">Of</label>
          <select class="input" id="loremUnit">
            <option value="p" selected>Paragraphs</option>
            <option value="s">Sentences</option>
            <option value="w">Words</option>
          </select>
        </div>
      </div>
      <div class="checks" style="margin-top:14px">
        <label class="check"><input type="checkbox" id="loremStart" checked> Start with \u201CLorem ipsum dolor sit amet\u201D</label>
        <label class="check"><input type="checkbox" id="loremHtml"> Wrap paragraphs in &lt;p&gt;</label>
      </div>
    </div>
    <div class="card result">
      <div class="result-head">
        <span class="field-label">Text</span>
        <div class="btn-row" style="margin:0">
          <button class="btn btn-ghost btn-sm" id="loremRegen" type="button">${PK.icon("i-refresh")}Generate</button>
          ${PK.copyButton()}
        </div>
      </div>
      <output id="loremOutput" class="mono tall lorem-out"></output>
      <p class="status" id="loremStatus"></p>
    </div>`,init(F,e){const P="lorem ipsum dolor sit amet consectetur adipiscing elit sed do eiusmod tempor incididunt ut labore et dolore magna aliqua enim ad minim veniam quis nostrud exercitation ullamco laboris nisi aliquip ex ea commodo consequat duis aute irure in reprehenderit voluptate velit esse cillum fugiat nulla pariatur excepteur sint occaecat cupidatat non proident sunt culpa qui officia deserunt mollit anim id est laborum curabitur pretium tincidunt lacus nunc mauris porta vitae ornare augue integer feugiat scelerisque varius morbi tristique senectus netus malesuada fames turpis egestas pellentesque habitant".split(" "),T="Lorem ipsum dolor sit amet, consectetur adipiscing elit",A=e("#loremOutput"),S=(l,g)=>l+Math.floor(Math.random()*(g-l+1)),p=()=>P[Math.floor(Math.random()*P.length)],w=l=>l[0].toUpperCase()+l.slice(1);function v(){const l=S(6,14),g=Array.from({length:l},p);return l>8&&Math.random()<.5&&(g[S(3,l-4)]+=","),w(g.join(" "))+"."}const u=()=>Array.from({length:S(4,7)},v).join(" ");function r(){const l=Math.min(100,Math.max(1,Math.floor(Number(e("#loremCount").value))||1)),g=e("#loremUnit").value,E=e("#loremStart").checked;let b;if(g==="w"){const i=Array.from({length:l},p);E&&T.toLowerCase().replace(/,/g,"").split(" ").slice(0,l).forEach((c,t)=>{i[t]=c}),b=w(i.join(" "))+"."}else if(g==="s"){const i=Array.from({length:l},v);E&&(i[0]=T+"."),b=i.join(" ")}else{const i=Array.from({length:l},u);E&&(i[0]=T+". "+i[0]),b=e("#loremHtml").checked?i.map(c=>`<p>${c}</p>`).join(`

`):i.join(`

`)}A.textContent=b;const h=b.replace(/<\/?p>/g,"").split(/\s+/).filter(Boolean).length;PK.setStatus(e("#loremStatus"),`${h.toLocaleString()} words \xB7 ${b.length.toLocaleString()} characters`),e("#loremHtml").closest(".check").hidden=g!=="p"}F.querySelectorAll("input, select").forEach(l=>l.addEventListener("input",r)),e("#loremRegen").addEventListener("click",r),PK.setupCopy(e("[data-copy]"),()=>A.textContent),r()}}),function(){const{apps:F,CATEGORIES:e,COLLAPSED_BY_DEFAULT:P,icon:T,escapeHTML:A}=PK,S=Object.fromEntries(F.map(L=>[L.id,L])),p=document.getElementById("navStarred"),w=document.getElementById("navGroups"),v=document.getElementById("homeGroups"),u=document.getElementById("homeStarred"),r=document.getElementById("homeRecent"),l=document.getElementById("content"),g=document.getElementById("homeSearch"),E="pk.starred",b="pk.recent",h=6;function i(L){try{const U=JSON.parse(localStorage.getItem(L));return Array.isArray(U)?U.filter(J=>S[J]):[]}catch{return[]}}function c(L,U){try{localStorage.setItem(L,JSON.stringify(U))}catch{}}let t=i(E),s=i(b);const o=(L,U,J="group-toggle",Y=0)=>`<button class="${J}" type="button" data-collapse="${A(L)}" aria-expanded="true"><span>${A(U)}</span>${Y?`<span class="group-count">${Y}</span>`:""}${T("i-chevron","chev")}</button>`,y=L=>`
    <li><a href="#${L.id}" data-app="${L.id}">
      <span class="nav-icon">${T(L.icon)}</span><span class="nav-label">${A(L.title)}</span>
    </a></li>`,d=(L,U)=>`<button class="${U}" type="button" data-star="${L.id}" aria-pressed="false" aria-label="Star ${A(L.title)}" title="Star">${T("i-star")}</button>`,f=L=>`
    <div class="tile-wrap" data-search="${A((L.title+" "+L.desc+" "+(L.keywords||"")).toLowerCase())}">
      <a class="tile" href="#${L.id}">
        <span class="tile-icon">${T(L.icon)}</span>
        <span class="tile-title">${A(L.title)}</span>
        <span class="tile-desc">${A(L.desc)}</span>
        ${T("i-arrow","tile-arrow")}
      </a>
      ${d(L,"tile-star")}
    </div>`;for(const L of e){const U=F.filter(Y=>Y.category===L);if(!U.length)continue;const J=P.includes(L)?U.length:0;w.insertAdjacentHTML("beforeend",`
      <div class="nav-group" data-collapsible>
        ${o("nav:"+L,L,"nav-section group-toggle",J)}
        <ul class="nav-list" data-collapse-body>${U.map(y).join("")}</ul>
      </div>`),v.insertAdjacentHTML("beforeend",`
      <section class="tile-group" data-group data-collapsible>
        <h2 class="group-title">${o("home:"+L,L,"group-toggle",J)}</h2>
        <div class="tiles" data-collapse-body>${U.map(f).join("")}</div>
      </section>`)}for(const L of F){const U=document.createElement("section");U.className="app"+(L.wide?" app-wide":""),U.dataset.app=L.id,U.dataset.title=L.title,U.hidden=!0,U.innerHTML=`
      <header class="page-head">
        <div class="page-title-row">
          <h1>${A(L.title)}</h1>
          <div class="head-actions">
            <button class="head-btn star-toggle" type="button" data-star="${L.id}" aria-pressed="false">${T("i-star")}<span>Star</span></button>
            <button class="head-btn share-btn" type="button" data-share="${L.id}" aria-label="Share a link to ${A(L.title)}">${T("i-share")}<span>Share</span></button>
          </div>
        </div>
        <p>${A(L.desc)}</p>
      </header>
      ${L.html}`,l.appendChild(U);try{L.init(U,J=>U.querySelector(J))}catch(J){console.error(`Failed to start ${L.id}:`,J),U.insertAdjacentHTML("beforeend",'<p class="status error">This tool failed to start in this browser.</p>')}}function a(){const L=t.map(U=>S[U]);p.hidden=!L.length,p.innerHTML=L.length?`<div class="nav-group" data-collapsible>${o("nav:Starred","Starred","nav-section group-toggle")}
          <ul class="nav-list" data-collapse-body>${L.map(y).join("")}</ul></div>`:"",Z(),u.querySelector(".tiles").innerHTML=L.map(f).join(""),document.querySelectorAll("[data-star]").forEach(U=>{const J=t.includes(U.dataset.star);U.classList.toggle("on",J),U.setAttribute("aria-pressed",String(J));const Y=S[U.dataset.star].title;U.classList.contains("tile-star")?(U.setAttribute("aria-label",`${J?"Unstar":"Star"} ${Y}`),U.title=J?"Unstar":"Star"):U.querySelector("span").textContent=J?"Starred":"Star"}),fe(),R()}function n(){r.querySelector(".tiles").innerHTML=s.map(L=>f(S[L])).join(""),a()}function k(L){t=t.includes(L)?t.filter(U=>U!==L):[...t,L],c(E,t),a()}function x(L){s=[L,...s.filter(U=>U!==L)].slice(0,h),c(b,s)}document.addEventListener("click",L=>{const U=L.target.closest("[data-star]");U&&(L.preventDefault(),k(U.dataset.star))}),document.addEventListener("click",async L=>{const U=L.target.closest("[data-share]");if(!U)return;const J=S[U.dataset.share],Y=location.origin+location.pathname+"#"+J.id,se=U.querySelector("span"),ye=U.querySelector("use"),Be=Me=>{se.textContent=Me,ye.setAttribute("href","#i-check"),U.classList.add("done"),setTimeout(()=>{se.textContent="Share",ye.setAttribute("href","#i-share"),U.classList.remove("done")},1600)},Ne={title:`${J.title} \xB7 Pocketknife`,text:J.desc,url:Y};if(navigator.share&&(!navigator.canShare||navigator.canShare(Ne)))try{await navigator.share(Ne);return}catch(Me){if(Me&&Me.name==="AbortError")return}await PK.copyText(Y)?Be("Link copied"):se.textContent="Couldn\u2019t share"}),document.getElementById("recentClear").addEventListener("click",()=>{s=[],c(b,s),n()});const m="pk.collapsed",D="pk.expanded",q=L=>{try{const U=JSON.parse(localStorage.getItem(L));return new Set(Array.isArray(U)?U:[])}catch{return new Set}},H=q(m),j=q(D),$=L=>P.includes(L.slice(L.indexOf(":")+1)),X=L=>$(L)?!j.has(L):H.has(L);function Z(){const L=g.value.trim()!=="";document.querySelectorAll("[data-collapse]").forEach(U=>{const J=U.dataset.collapse,Y=X(J)&&!(L&&J.startsWith("home:")),se=U.closest("[data-collapsible]");U.setAttribute("aria-expanded",String(!Y)),se.classList.toggle("collapsed",Y),se.querySelector("[data-collapse-body]").hidden=Y})}document.addEventListener("click",L=>{const U=L.target.closest("[data-collapse]");if(!U)return;const J=U.dataset.collapse,[Y,se]=$(J)?[j,D]:[H,m];Y.has(J)?Y.delete(J):Y.add(J);try{localStorage.setItem(se,JSON.stringify([...Y]))}catch{}Z()});const te=document.querySelectorAll("section[data-app]"),ie=document.getElementById("topbarTitle");let ue="home";function fe(){document.querySelectorAll(".nav-list a[data-app]").forEach(L=>{const U=L.dataset.app===ue;L.classList.toggle("active",U),U?L.setAttribute("aria-current","page"):L.removeAttribute("aria-current")})}function he(){const L=location.hash.slice(1),U=[...te].find(se=>se.dataset.app===L)||te[0],J=U.hidden;ue=U.dataset.app,te.forEach(se=>{se.hidden=se!==U}),fe(),ie.textContent=U.dataset.title,document.title=ue==="home"?"Pocketknife":`${U.dataset.title} \xB7 Pocketknife`,J&&window.scrollTo(0,0),ue==="home"?n():x(ue);const Y=S[ue];Y&&Y.onShow&&Y.onShow(),K(!1)}function K(L){document.body.classList.toggle("nav-open",L),document.getElementById("menuBtn").setAttribute("aria-expanded",String(L))}document.getElementById("menuBtn").addEventListener("click",()=>K(!document.body.classList.contains("nav-open"))),document.getElementById("backdrop").addEventListener("click",()=>K(!1)),document.addEventListener("keydown",L=>{L.key==="Escape"&&K(!1)}),window.addEventListener("hashchange",he);const N=document.getElementById("homeSearch"),M=document.getElementById("homeEmpty"),I=()=>N.value.trim()!=="";function R(){u.hidden=I()||!t.length,r.hidden=I()||!s.length}N.addEventListener("input",()=>{const L=N.value.toLowerCase().split(/\s+/).filter(Boolean);let U=!1;document.querySelectorAll("[data-group]").forEach(J=>{let Y=!1;J.querySelectorAll(".tile-wrap").forEach(se=>{const ye=L.every(Be=>se.dataset.search.includes(Be));se.hidden=!ye,Y=Y||ye}),J.hidden=!Y,U=U||Y}),M.hidden=U,R(),Z()}),N.addEventListener("keydown",L=>{if(L.key!=="Enter")return;const U=document.querySelector("#homeGroups .tile-wrap:not([hidden]) .tile");U&&(location.hash=U.getAttribute("href"))}),he(),a(),Z();const W="pk.theme",z=document.querySelectorAll("[data-theme-choice]"),V=document.querySelector('meta[name="theme-color"]'),ne=matchMedia("(prefers-color-scheme: dark)");function le(L){const U=document.documentElement;L==="light"||L==="dark"?U.dataset.theme=L:delete U.dataset.theme,z.forEach(Y=>{const se=Y.dataset.themeChoice===(L||"system");Y.setAttribute("aria-checked",String(se)),Y.tabIndex=se?0:-1});const J=L==="dark"||L!=="light"&&ne.matches;V.setAttribute("content",J?"#11161c":"#eef1f4")}function Q(){try{return localStorage.getItem(W)||"system"}catch{return"system"}}let ve=Q();function me(L){ve=L;try{L==="system"?localStorage.removeItem(W):localStorage.setItem(W,L)}catch{}le(L)}if(z.forEach(L=>L.addEventListener("click",()=>me(L.dataset.themeChoice))),document.getElementById("themeSwitch").addEventListener("keydown",L=>{if(!["ArrowLeft","ArrowRight","ArrowUp","ArrowDown"].includes(L.key))return;L.preventDefault();const U=[...z],J=U.findIndex(se=>se.getAttribute("aria-checked")==="true"),Y=U[(J+(L.key==="ArrowLeft"||L.key==="ArrowUp"?U.length-1:1))%U.length];me(Y.dataset.themeChoice),Y.focus()}),ne.addEventListener("change",()=>{ve==="system"&&le("system")}),le(ve),"serviceWorker"in navigator){const L=!!navigator.serviceWorker.controller;let U=!1;navigator.serviceWorker.addEventListener("controllerchange",()=>{L&&!U&&(U=!0,location.reload())}),navigator.serviceWorker.register("sw.js")}const Se=document.getElementById("installSheet"),Ee=document.getElementById("installActions"),we=document.getElementById("installSteps"),re=document.getElementById("installManual"),ge=document.getElementById("navInstall"),Ce="installDismissedAt",Pe=14,Ae=matchMedia("(display-mode: standalone)"),xe=()=>Ae.matches||navigator.standalone===!0,ke=navigator.userAgent,Te=/iPhone|iPad|iPod/.test(ke)||/Macintosh/.test(ke)&&navigator.maxTouchPoints>1,Le=Te||/Android|Mobi/i.test(ke)||matchMedia("(pointer: coarse)").matches,Ke=Te&&/Safari/.test(ke)&&!/CriOS|FxiOS|EdgiOS|OPiOS/.test(ke);function C(){try{const L=Number(localStorage.getItem(Ce));return L&&Date.now()-L<Pe*864e5}catch{return!1}}function B(){try{localStorage.setItem(Ce,String(Date.now()))}catch{}O()}function O(){Se.hidden=!0,document.body.style.paddingBottom=""}let _=!1;const G=()=>_?O():B();function ae(L,U=!1){_=U,Ee.hidden=L!=="prompt",we.hidden=L!=="ios",re.hidden=L!=="manual",Se.hidden=!1,document.body.style.paddingBottom=Se.offsetHeight+24+"px"}let ee=null,de=!1;const ce=()=>!xe()&&!de&&(!!ee||Te||Le),oe=()=>{ge.hidden=!ce()};async function pe(){if(!ee)return O();const L=ee;ee=null,oe(),O(),L.prompt();const{outcome:U}=await L.userChoice.catch(()=>({outcome:"dismissed"}));U==="accepted"?be():G()}function be(){de=!0,ee=null,O(),oe()}window.addEventListener("beforeinstallprompt",L=>{L.preventDefault(),ee=L,oe(),Le&&!C()&&setTimeout(()=>{ee&&ae("prompt")},1500)}),window.addEventListener("appinstalled",be),Ae.addEventListener?.("change",oe),ge.addEventListener("click",()=>{if(ee)return pe();K(!1),ae(Te?"ios":"manual",!0)}),navigator.getInstalledRelatedApps&&navigator.getInstalledRelatedApps().then(L=>{L.length&&be()}).catch(()=>{}),document.getElementById("installBtn").addEventListener("click",pe),document.getElementById("installLater").addEventListener("click",G),document.getElementById("installClose").addEventListener("click",G),oe(),Ke&&!xe()&&!C()&&setTimeout(()=>ae("ios"),1500)}();
