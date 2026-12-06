(function(O){const e=[7,12,17,22,7,12,17,22,7,12,17,22,7,12,17,22,5,9,14,20,5,9,14,20,5,9,14,20,5,9,14,20,4,11,16,23,4,11,16,23,4,11,16,23,4,11,16,23,6,10,15,21,6,10,15,21,6,10,15,21,6,10,15,21],L=new Uint32Array(64);for(let A=0;A<64;A++)L[A]=Math.floor(Math.abs(Math.sin(A+1))*2**32);function T(A){const k=A.length,h=((k+8>>>6)+1)*16,x=new Uint32Array(h);for(let M=0;M<k;M++)x[M>>>2]|=A[M]<<M%4*8;x[k>>>2]|=128<<k%4*8,x[h-2]=k*8>>>0,x[h-1]=Math.floor(k/536870912);let m=1732584193,u=4023233417,r=2562383102,l=271733878;for(let M=0;M<h;M+=16){let g=m,c=u,i=r,d=l;for(let t=0;t<64;t++){let s,o;t<16?(s=c&i|~c&d,o=t):t<32?(s=d&c|~d&i,o=(5*t+1)%16):t<48?(s=c^i^d,o=(3*t+5)%16):(s=i^(c|~d),o=7*t%16),s=s+g+L[t]+x[M+o]>>>0,g=d,d=i,i=c,c=c+(s<<e[t]|s>>>32-e[t])>>>0}m=m+g>>>0,u=u+c>>>0,r=r+i>>>0,l=l+d>>>0}let f="";for(const M of[m,u,r,l])for(let g=0;g<4;g++)f+=(M>>>g*8&255).toString(16).padStart(2,"0");return f}O.md5=T})(typeof self<"u"?self:globalThis);/*! QR Code Generator for JavaScript. Copyright (c) 2009 Kazuhiko Arase. MIT licence: http://www.opensource.org/licenses/mit-license.php. "QR Code" is a registered trademark of DENSO WAVE INCORPORATED. */var qrcode=function(){var O=function(t,s){var o=236,y=17,p=t,v=L[s],a=null,n=0,S=null,C=[],b={},D=function(B,K){n=p*4+17,a=function(P){for(var I=new Array(P),R=0;R<P;R+=1){I[R]=new Array(P);for(var G=0;G<P;G+=1)I[R][G]=null}return I}(n),q(0,0),q(n-7,0),q(0,n-7),$(),W(),J(B,K),p>=7&&z(B),S==null&&(S=ie(p,v,C)),Z(S,K)},q=function(B,K){for(var P=-1;P<=7;P+=1)if(!(B+P<=-1||n<=B+P))for(var I=-1;I<=7;I+=1)K+I<=-1||n<=K+I||(0<=P&&P<=6&&(I==0||I==6)||0<=I&&I<=6&&(P==0||P==6)||2<=P&&P<=4&&2<=I&&I<=4?a[B+P][K+I]=!0:a[B+P][K+I]=!1)},j=function(){for(var B=0,K=0,P=0;P<8;P+=1){D(!0,P);var I=A.getLostPoint(b);(P==0||B>I)&&(B=I,K=P)}return K},W=function(){for(var B=8;B<n-8;B+=1)a[B][6]==null&&(a[B][6]=B%2==0);for(var K=8;K<n-8;K+=1)a[6][K]==null&&(a[6][K]=K%2==0)},$=function(){for(var B=A.getPatternPosition(p),K=0;K<B.length;K+=1)for(var P=0;P<B.length;P+=1){var I=B[K],R=B[P];if(a[I][R]==null)for(var G=-2;G<=2;G+=1)for(var w=-2;w<=2;w+=1)G==-2||G==2||w==-2||w==2||G==0&&w==0?a[I+G][R+w]=!0:a[I+G][R+w]=!1}},z=function(B){for(var K=A.getBCHTypeNumber(p),P=0;P<18;P+=1){var I=!B&&(K>>P&1)==1;a[Math.floor(P/3)][P%3+n-8-3]=I}for(var P=0;P<18;P+=1){var I=!B&&(K>>P&1)==1;a[P%3+n-8-3][Math.floor(P/3)]=I}},J=function(B,K){for(var P=v<<3|K,I=A.getBCHTypeInfo(P),R=0;R<15;R+=1){var G=!B&&(I>>R&1)==1;R<6?a[R][8]=G:R<8?a[R+1][8]=G:a[n-15+R][8]=G}for(var R=0;R<15;R+=1){var G=!B&&(I>>R&1)==1;R<8?a[8][n-R-1]=G:R<9?a[8][15-R-1+1]=G:a[8][15-R-1]=G}a[n-8][8]=!B},Z=function(B,K){for(var P=-1,I=n-1,R=7,G=0,w=A.getMaskFunction(K),E=n-1;E>0;E-=2)for(E==6&&(E-=1);;){for(var F=0;F<2;F+=1)if(a[I][E-F]==null){var _=!1;G<B.length&&(_=(B[G]>>>R&1)==1);var H=w(I,E-F);H&&(_=!_),a[I][E-F]=_,R-=1,R==-1&&(G+=1,R=7)}if(I+=P,I<0||n<=I){I-=P,P=-P;break}}},ne=function(B,K){for(var P=0,I=0,R=0,G=new Array(K.length),w=new Array(K.length),E=0;E<K.length;E+=1){var F=K[E].dataCount,_=K[E].totalCount-F;I=Math.max(I,F),R=Math.max(R,_),G[E]=new Array(F);for(var H=0;H<G[E].length;H+=1)G[E][H]=255&B.getBuffer()[H+P];P+=F;var V=A.getErrorCorrectPolynomial(_),Q=h(G[E],V.getLength()-1),te=Q.mod(V);w[E]=new Array(V.getLength()-1);for(var H=0;H<w[E].length;H+=1){var ee=H+te.getLength()-w[E].length;w[E][H]=ee>=0?te.getAt(ee):0}}for(var ae=0,H=0;H<K.length;H+=1)ae+=K[H].totalCount;for(var le=new Array(ae),ce=0,H=0;H<I;H+=1)for(var E=0;E<K.length;E+=1)H<G[E].length&&(le[ce]=G[E][H],ce+=1);for(var H=0;H<R;H+=1)for(var E=0;E<K.length;E+=1)H<w[E].length&&(le[ce]=w[E][H],ce+=1);return le},ie=function(B,K,P){for(var I=x.getRSBlocks(B,K),R=m(),G=0;G<P.length;G+=1){var w=P[G];R.put(w.getMode(),4),R.put(w.getLength(),A.getLengthInBits(w.getMode(),B)),w.write(R)}for(var E=0,G=0;G<I.length;G+=1)E+=I[G].dataCount;if(R.getLengthInBits()>E*8)throw"code length overflow. ("+R.getLengthInBits()+">"+E*8+")";for(R.getLengthInBits()+4<=E*8&&R.put(0,4);R.getLengthInBits()%8!=0;)R.putBit(!1);for(;!(R.getLengthInBits()>=E*8||(R.put(o,8),R.getLengthInBits()>=E*8));)R.put(y,8);return ne(R,I)};b.addData=function(B,K){K=K||"Byte";var P=null;switch(K){case"Numeric":P=u(B);break;case"Alphanumeric":P=r(B);break;case"Byte":P=l(B);break;case"Kanji":P=f(B);break;default:throw"mode:"+K}C.push(P),S=null},b.isDark=function(B,K){if(B<0||n<=B||K<0||n<=K)throw B+","+K;return a[B][K]},b.getModuleCount=function(){return n},b.make=function(){if(p<1){for(var B=1;B<40;B++){for(var K=x.getRSBlocks(B,v),P=m(),I=0;I<C.length;I++){var R=C[I];P.put(R.getMode(),4),P.put(R.getLength(),A.getLengthInBits(R.getMode(),B)),R.write(P)}for(var G=0,I=0;I<K.length;I++)G+=K[I].dataCount;if(P.getLengthInBits()<=G*8)break}p=B}D(!1,j())},b.createTableTag=function(B,K){B=B||2,K=typeof K>"u"?B*4:K;var P="";P+='<table style="',P+=" border-width: 0px; border-style: none;",P+=" border-collapse: collapse;",P+=" padding: 0px; margin: "+K+"px;",P+='">',P+="<tbody>";for(var I=0;I<b.getModuleCount();I+=1){P+="<tr>";for(var R=0;R<b.getModuleCount();R+=1)P+='<td style="',P+=" border-width: 0px; border-style: none;",P+=" border-collapse: collapse;",P+=" padding: 0px; margin: 0px;",P+=" width: "+B+"px;",P+=" height: "+B+"px;",P+=" background-color: ",P+=b.isDark(I,R)?"#000000":"#ffffff",P+=";",P+='"/>';P+="</tr>"}return P+="</tbody>",P+="</table>",P},b.createSvgTag=function(B,K,P,I){var R={};typeof arguments[0]=="object"&&(R=arguments[0],B=R.cellSize,K=R.margin,P=R.alt,I=R.title),B=B||2,K=typeof K>"u"?B*4:K,P=typeof P=="string"?{text:P}:P||{},P.text=P.text||null,P.id=P.text?P.id||"qrcode-description":null,I=typeof I=="string"?{text:I}:I||{},I.text=I.text||null,I.id=I.text?I.id||"qrcode-title":null;var G=b.getModuleCount()*B+K*2,w,E,F,_,H="",V;for(V="l"+B+",0 0,"+B+" -"+B+",0 0,-"+B+"z ",H+='<svg version="1.1" xmlns="http://www.w3.org/2000/svg"',H+=R.scalable?"":' width="'+G+'px" height="'+G+'px"',H+=' viewBox="0 0 '+G+" "+G+'" ',H+=' preserveAspectRatio="xMinYMin meet"',H+=I.text||P.text?' role="img" aria-labelledby="'+oe([I.id,P.id].join(" ").trim())+'"':"",H+=">",H+=I.text?'<title id="'+oe(I.id)+'">'+oe(I.text)+"</title>":"",H+=P.text?'<description id="'+oe(P.id)+'">'+oe(P.text)+"</description>":"",H+='<rect width="100%" height="100%" fill="white" cx="0" cy="0"/>',H+='<path d="',F=0;F<b.getModuleCount();F+=1)for(_=F*B+K,w=0;w<b.getModuleCount();w+=1)b.isDark(F,w)&&(E=w*B+K,H+="M"+E+","+_+V);return H+='" stroke="transparent" fill="black"/>',H+="</svg>",H},b.createDataURL=function(B,K){B=B||2,K=typeof K>"u"?B*4:K;var P=b.getModuleCount()*B+K*2,I=K,R=P-K;return d(P,P,function(G,w){if(I<=G&&G<R&&I<=w&&w<R){var E=Math.floor((G-I)/B),F=Math.floor((w-I)/B);return b.isDark(F,E)?0:1}else return 1})},b.createImgTag=function(B,K,P){B=B||2,K=typeof K>"u"?B*4:K;var I=b.getModuleCount()*B+K*2,R="";return R+="<img",R+=' src="',R+=b.createDataURL(B,K),R+='"',R+=' width="',R+=I,R+='"',R+=' height="',R+=I,R+='"',P&&(R+=' alt="',R+=oe(P),R+='"'),R+="/>",R};var oe=function(B){for(var K="",P=0;P<B.length;P+=1){var I=B.charAt(P);switch(I){case"<":K+="&lt;";break;case">":K+="&gt;";break;case"&":K+="&amp;";break;case'"':K+="&quot;";break;default:K+=I;break}}return K},se=function(B){var K=1;B=typeof B>"u"?K*2:B;var P=b.getModuleCount()*K+B*2,I=B,R=P-B,G,w,E,F,_,H={"\u2588\u2588":"\u2588","\u2588 ":"\u2580"," \u2588":"\u2584","  ":" "},V={"\u2588\u2588":"\u2580","\u2588 ":"\u2580"," \u2588":" ","  ":" "},Q="";for(G=0;G<P;G+=2){for(E=Math.floor((G-I)/K),F=Math.floor((G+1-I)/K),w=0;w<P;w+=1)_="\u2588",I<=w&&w<R&&I<=G&&G<R&&b.isDark(E,Math.floor((w-I)/K))&&(_=" "),I<=w&&w<R&&I<=G+1&&G+1<R&&b.isDark(F,Math.floor((w-I)/K))?_+=" ":_+="\u2588",Q+=B<1&&G+1>=R?V[_]:H[_];Q+=`
`}return P%2&&B>0?Q.substring(0,Q.length-P-1)+Array(P+1).join("\u2580"):Q.substring(0,Q.length-1)};return b.createASCII=function(B,K){if(B=B||1,B<2)return se(K);B-=1,K=typeof K>"u"?B*2:K;var P=b.getModuleCount()*B+K*2,I=K,R=P-K,G,w,E,F,_=Array(B+1).join("\u2588\u2588"),H=Array(B+1).join("  "),V="",Q="";for(G=0;G<P;G+=1){for(E=Math.floor((G-I)/B),Q="",w=0;w<P;w+=1)F=1,I<=w&&w<R&&I<=G&&G<R&&b.isDark(E,Math.floor((w-I)/B))&&(F=0),Q+=F?_:H;for(E=0;E<B;E+=1)V+=Q+`
`}return V.substring(0,V.length-1)},b.renderTo2dContext=function(B,K){K=K||2;for(var P=b.getModuleCount(),I=0;I<P;I++)for(var R=0;R<P;R++)B.fillStyle=b.isDark(I,R)?"black":"white",B.fillRect(I*K,R*K,K,K)},b};O.stringToBytesFuncs={default:function(t){for(var s=[],o=0;o<t.length;o+=1){var y=t.charCodeAt(o);s.push(y&255)}return s}},O.stringToBytes=O.stringToBytesFuncs.default,O.createStringToBytes=function(t,s){var o=function(){for(var p=c(t),v=function(){var W=p.read();if(W==-1)throw"eof";return W},a=0,n={};;){var S=p.read();if(S==-1)break;var C=v(),b=v(),D=v(),q=String.fromCharCode(S<<8|C),j=b<<8|D;n[q]=j,a+=1}if(a!=s)throw a+" != "+s;return n}(),y=63;return function(p){for(var v=[],a=0;a<p.length;a+=1){var n=p.charCodeAt(a);if(n<128)v.push(n);else{var S=o[p.charAt(a)];typeof S=="number"?(S&255)==S?v.push(S):(v.push(S>>>8),v.push(S&255)):v.push(y)}}return v}};var e={MODE_NUMBER:1,MODE_ALPHA_NUM:2,MODE_8BIT_BYTE:4,MODE_KANJI:8},L={L:1,M:0,Q:3,H:2},T={PATTERN000:0,PATTERN001:1,PATTERN010:2,PATTERN011:3,PATTERN100:4,PATTERN101:5,PATTERN110:6,PATTERN111:7},A=function(){var t=[[],[6,18],[6,22],[6,26],[6,30],[6,34],[6,22,38],[6,24,42],[6,26,46],[6,28,50],[6,30,54],[6,32,58],[6,34,62],[6,26,46,66],[6,26,48,70],[6,26,50,74],[6,30,54,78],[6,30,56,82],[6,30,58,86],[6,34,62,90],[6,28,50,72,94],[6,26,50,74,98],[6,30,54,78,102],[6,28,54,80,106],[6,32,58,84,110],[6,30,58,86,114],[6,34,62,90,118],[6,26,50,74,98,122],[6,30,54,78,102,126],[6,26,52,78,104,130],[6,30,56,82,108,134],[6,34,60,86,112,138],[6,30,58,86,114,142],[6,34,62,90,118,146],[6,30,54,78,102,126,150],[6,24,50,76,102,128,154],[6,28,54,80,106,132,158],[6,32,58,84,110,136,162],[6,26,54,82,110,138,166],[6,30,58,86,114,142,170]],s=1335,o=7973,y=21522,p={},v=function(a){for(var n=0;a!=0;)n+=1,a>>>=1;return n};return p.getBCHTypeInfo=function(a){for(var n=a<<10;v(n)-v(s)>=0;)n^=s<<v(n)-v(s);return(a<<10|n)^y},p.getBCHTypeNumber=function(a){for(var n=a<<12;v(n)-v(o)>=0;)n^=o<<v(n)-v(o);return a<<12|n},p.getPatternPosition=function(a){return t[a-1]},p.getMaskFunction=function(a){switch(a){case T.PATTERN000:return function(n,S){return(n+S)%2==0};case T.PATTERN001:return function(n,S){return n%2==0};case T.PATTERN010:return function(n,S){return S%3==0};case T.PATTERN011:return function(n,S){return(n+S)%3==0};case T.PATTERN100:return function(n,S){return(Math.floor(n/2)+Math.floor(S/3))%2==0};case T.PATTERN101:return function(n,S){return n*S%2+n*S%3==0};case T.PATTERN110:return function(n,S){return(n*S%2+n*S%3)%2==0};case T.PATTERN111:return function(n,S){return(n*S%3+(n+S)%2)%2==0};default:throw"bad maskPattern:"+a}},p.getErrorCorrectPolynomial=function(a){for(var n=h([1],0),S=0;S<a;S+=1)n=n.multiply(h([1,k.gexp(S)],0));return n},p.getLengthInBits=function(a,n){if(1<=n&&n<10)switch(a){case e.MODE_NUMBER:return 10;case e.MODE_ALPHA_NUM:return 9;case e.MODE_8BIT_BYTE:return 8;case e.MODE_KANJI:return 8;default:throw"mode:"+a}else if(n<27)switch(a){case e.MODE_NUMBER:return 12;case e.MODE_ALPHA_NUM:return 11;case e.MODE_8BIT_BYTE:return 16;case e.MODE_KANJI:return 10;default:throw"mode:"+a}else if(n<41)switch(a){case e.MODE_NUMBER:return 14;case e.MODE_ALPHA_NUM:return 13;case e.MODE_8BIT_BYTE:return 16;case e.MODE_KANJI:return 12;default:throw"mode:"+a}else throw"type:"+n},p.getLostPoint=function(a){for(var n=a.getModuleCount(),S=0,C=0;C<n;C+=1)for(var b=0;b<n;b+=1){for(var D=0,q=a.isDark(C,b),j=-1;j<=1;j+=1)if(!(C+j<0||n<=C+j))for(var W=-1;W<=1;W+=1)b+W<0||n<=b+W||j==0&&W==0||q==a.isDark(C+j,b+W)&&(D+=1);D>5&&(S+=3+D-5)}for(var C=0;C<n-1;C+=1)for(var b=0;b<n-1;b+=1){var $=0;a.isDark(C,b)&&($+=1),a.isDark(C+1,b)&&($+=1),a.isDark(C,b+1)&&($+=1),a.isDark(C+1,b+1)&&($+=1),($==0||$==4)&&(S+=3)}for(var C=0;C<n;C+=1)for(var b=0;b<n-6;b+=1)a.isDark(C,b)&&!a.isDark(C,b+1)&&a.isDark(C,b+2)&&a.isDark(C,b+3)&&a.isDark(C,b+4)&&!a.isDark(C,b+5)&&a.isDark(C,b+6)&&(S+=40);for(var b=0;b<n;b+=1)for(var C=0;C<n-6;C+=1)a.isDark(C,b)&&!a.isDark(C+1,b)&&a.isDark(C+2,b)&&a.isDark(C+3,b)&&a.isDark(C+4,b)&&!a.isDark(C+5,b)&&a.isDark(C+6,b)&&(S+=40);for(var z=0,b=0;b<n;b+=1)for(var C=0;C<n;C+=1)a.isDark(C,b)&&(z+=1);var J=Math.abs(100*z/n/n-50)/5;return S+=J*10,S},p}(),k=function(){for(var t=new Array(256),s=new Array(256),o=0;o<8;o+=1)t[o]=1<<o;for(var o=8;o<256;o+=1)t[o]=t[o-4]^t[o-5]^t[o-6]^t[o-8];for(var o=0;o<255;o+=1)s[t[o]]=o;var y={};return y.glog=function(p){if(p<1)throw"glog("+p+")";return s[p]},y.gexp=function(p){for(;p<0;)p+=255;for(;p>=256;)p-=255;return t[p]},y}();function h(t,s){if(typeof t.length>"u")throw t.length+"/"+s;var o=function(){for(var p=0;p<t.length&&t[p]==0;)p+=1;for(var v=new Array(t.length-p+s),a=0;a<t.length-p;a+=1)v[a]=t[a+p];return v}(),y={};return y.getAt=function(p){return o[p]},y.getLength=function(){return o.length},y.multiply=function(p){for(var v=new Array(y.getLength()+p.getLength()-1),a=0;a<y.getLength();a+=1)for(var n=0;n<p.getLength();n+=1)v[a+n]^=k.gexp(k.glog(y.getAt(a))+k.glog(p.getAt(n)));return h(v,0)},y.mod=function(p){if(y.getLength()-p.getLength()<0)return y;for(var v=k.glog(y.getAt(0))-k.glog(p.getAt(0)),a=new Array(y.getLength()),n=0;n<y.getLength();n+=1)a[n]=y.getAt(n);for(var n=0;n<p.getLength();n+=1)a[n]^=k.gexp(k.glog(p.getAt(n))+v);return h(a,0).mod(p)},y}var x=function(){var t=[[1,26,19],[1,26,16],[1,26,13],[1,26,9],[1,44,34],[1,44,28],[1,44,22],[1,44,16],[1,70,55],[1,70,44],[2,35,17],[2,35,13],[1,100,80],[2,50,32],[2,50,24],[4,25,9],[1,134,108],[2,67,43],[2,33,15,2,34,16],[2,33,11,2,34,12],[2,86,68],[4,43,27],[4,43,19],[4,43,15],[2,98,78],[4,49,31],[2,32,14,4,33,15],[4,39,13,1,40,14],[2,121,97],[2,60,38,2,61,39],[4,40,18,2,41,19],[4,40,14,2,41,15],[2,146,116],[3,58,36,2,59,37],[4,36,16,4,37,17],[4,36,12,4,37,13],[2,86,68,2,87,69],[4,69,43,1,70,44],[6,43,19,2,44,20],[6,43,15,2,44,16],[4,101,81],[1,80,50,4,81,51],[4,50,22,4,51,23],[3,36,12,8,37,13],[2,116,92,2,117,93],[6,58,36,2,59,37],[4,46,20,6,47,21],[7,42,14,4,43,15],[4,133,107],[8,59,37,1,60,38],[8,44,20,4,45,21],[12,33,11,4,34,12],[3,145,115,1,146,116],[4,64,40,5,65,41],[11,36,16,5,37,17],[11,36,12,5,37,13],[5,109,87,1,110,88],[5,65,41,5,66,42],[5,54,24,7,55,25],[11,36,12,7,37,13],[5,122,98,1,123,99],[7,73,45,3,74,46],[15,43,19,2,44,20],[3,45,15,13,46,16],[1,135,107,5,136,108],[10,74,46,1,75,47],[1,50,22,15,51,23],[2,42,14,17,43,15],[5,150,120,1,151,121],[9,69,43,4,70,44],[17,50,22,1,51,23],[2,42,14,19,43,15],[3,141,113,4,142,114],[3,70,44,11,71,45],[17,47,21,4,48,22],[9,39,13,16,40,14],[3,135,107,5,136,108],[3,67,41,13,68,42],[15,54,24,5,55,25],[15,43,15,10,44,16],[4,144,116,4,145,117],[17,68,42],[17,50,22,6,51,23],[19,46,16,6,47,17],[2,139,111,7,140,112],[17,74,46],[7,54,24,16,55,25],[34,37,13],[4,151,121,5,152,122],[4,75,47,14,76,48],[11,54,24,14,55,25],[16,45,15,14,46,16],[6,147,117,4,148,118],[6,73,45,14,74,46],[11,54,24,16,55,25],[30,46,16,2,47,17],[8,132,106,4,133,107],[8,75,47,13,76,48],[7,54,24,22,55,25],[22,45,15,13,46,16],[10,142,114,2,143,115],[19,74,46,4,75,47],[28,50,22,6,51,23],[33,46,16,4,47,17],[8,152,122,4,153,123],[22,73,45,3,74,46],[8,53,23,26,54,24],[12,45,15,28,46,16],[3,147,117,10,148,118],[3,73,45,23,74,46],[4,54,24,31,55,25],[11,45,15,31,46,16],[7,146,116,7,147,117],[21,73,45,7,74,46],[1,53,23,37,54,24],[19,45,15,26,46,16],[5,145,115,10,146,116],[19,75,47,10,76,48],[15,54,24,25,55,25],[23,45,15,25,46,16],[13,145,115,3,146,116],[2,74,46,29,75,47],[42,54,24,1,55,25],[23,45,15,28,46,16],[17,145,115],[10,74,46,23,75,47],[10,54,24,35,55,25],[19,45,15,35,46,16],[17,145,115,1,146,116],[14,74,46,21,75,47],[29,54,24,19,55,25],[11,45,15,46,46,16],[13,145,115,6,146,116],[14,74,46,23,75,47],[44,54,24,7,55,25],[59,46,16,1,47,17],[12,151,121,7,152,122],[12,75,47,26,76,48],[39,54,24,14,55,25],[22,45,15,41,46,16],[6,151,121,14,152,122],[6,75,47,34,76,48],[46,54,24,10,55,25],[2,45,15,64,46,16],[17,152,122,4,153,123],[29,74,46,14,75,47],[49,54,24,10,55,25],[24,45,15,46,46,16],[4,152,122,18,153,123],[13,74,46,32,75,47],[48,54,24,14,55,25],[42,45,15,32,46,16],[20,147,117,4,148,118],[40,75,47,7,76,48],[43,54,24,22,55,25],[10,45,15,67,46,16],[19,148,118,6,149,119],[18,75,47,31,76,48],[34,54,24,34,55,25],[20,45,15,61,46,16]],s=function(p,v){var a={};return a.totalCount=p,a.dataCount=v,a},o={},y=function(p,v){switch(v){case L.L:return t[(p-1)*4+0];case L.M:return t[(p-1)*4+1];case L.Q:return t[(p-1)*4+2];case L.H:return t[(p-1)*4+3];default:return}};return o.getRSBlocks=function(p,v){var a=y(p,v);if(typeof a>"u")throw"bad rs block @ typeNumber:"+p+"/errorCorrectionLevel:"+v;for(var n=a.length/3,S=[],C=0;C<n;C+=1)for(var b=a[C*3+0],D=a[C*3+1],q=a[C*3+2],j=0;j<b;j+=1)S.push(s(D,q));return S},o}(),m=function(){var t=[],s=0,o={};return o.getBuffer=function(){return t},o.getAt=function(y){var p=Math.floor(y/8);return(t[p]>>>7-y%8&1)==1},o.put=function(y,p){for(var v=0;v<p;v+=1)o.putBit((y>>>p-v-1&1)==1)},o.getLengthInBits=function(){return s},o.putBit=function(y){var p=Math.floor(s/8);t.length<=p&&t.push(0),y&&(t[p]|=128>>>s%8),s+=1},o},u=function(t){var s=e.MODE_NUMBER,o=t,y={};y.getMode=function(){return s},y.getLength=function(a){return o.length},y.write=function(a){for(var n=o,S=0;S+2<n.length;)a.put(p(n.substring(S,S+3)),10),S+=3;S<n.length&&(n.length-S==1?a.put(p(n.substring(S,S+1)),4):n.length-S==2&&a.put(p(n.substring(S,S+2)),7))};var p=function(a){for(var n=0,S=0;S<a.length;S+=1)n=n*10+v(a.charAt(S));return n},v=function(a){if("0"<=a&&a<="9")return a.charCodeAt(0)-48;throw"illegal char :"+a};return y},r=function(t){var s=e.MODE_ALPHA_NUM,o=t,y={};y.getMode=function(){return s},y.getLength=function(v){return o.length},y.write=function(v){for(var a=o,n=0;n+1<a.length;)v.put(p(a.charAt(n))*45+p(a.charAt(n+1)),11),n+=2;n<a.length&&v.put(p(a.charAt(n)),6)};var p=function(v){if("0"<=v&&v<="9")return v.charCodeAt(0)-48;if("A"<=v&&v<="Z")return v.charCodeAt(0)-65+10;switch(v){case" ":return 36;case"$":return 37;case"%":return 38;case"*":return 39;case"+":return 40;case"-":return 41;case".":return 42;case"/":return 43;case":":return 44;default:throw"illegal char :"+v}};return y},l=function(t){var s=e.MODE_8BIT_BYTE,o=t,y=O.stringToBytes(t),p={};return p.getMode=function(){return s},p.getLength=function(v){return y.length},p.write=function(v){for(var a=0;a<y.length;a+=1)v.put(y[a],8)},p},f=function(t){var s=e.MODE_KANJI,o=t,y=O.stringToBytesFuncs.SJIS;if(!y)throw"sjis not supported.";(function(a,n){var S=y(a);if(S.length!=2||(S[0]<<8|S[1])!=n)throw"sjis not supported."})("\u53CB",38726);var p=y(t),v={};return v.getMode=function(){return s},v.getLength=function(a){return~~(p.length/2)},v.write=function(a){for(var n=p,S=0;S+1<n.length;){var C=(255&n[S])<<8|255&n[S+1];if(33088<=C&&C<=40956)C-=33088;else if(57408<=C&&C<=60351)C-=49472;else throw"illegal char at "+(S+1)+"/"+C;C=(C>>>8&255)*192+(C&255),a.put(C,13),S+=2}if(S<n.length)throw"illegal char at "+(S+1)},v},M=function(){var t=[],s={};return s.writeByte=function(o){t.push(o&255)},s.writeShort=function(o){s.writeByte(o),s.writeByte(o>>>8)},s.writeBytes=function(o,y,p){y=y||0,p=p||o.length;for(var v=0;v<p;v+=1)s.writeByte(o[v+y])},s.writeString=function(o){for(var y=0;y<o.length;y+=1)s.writeByte(o.charCodeAt(y))},s.toByteArray=function(){return t},s.toString=function(){var o="";o+="[";for(var y=0;y<t.length;y+=1)y>0&&(o+=","),o+=t[y];return o+="]",o},s},g=function(){var t=0,s=0,o=0,y="",p={},v=function(n){y+=String.fromCharCode(a(n&63))},a=function(n){if(!(n<0)){if(n<26)return 65+n;if(n<52)return 97+(n-26);if(n<62)return 48+(n-52);if(n==62)return 43;if(n==63)return 47}throw"n:"+n};return p.writeByte=function(n){for(t=t<<8|n&255,s+=8,o+=1;s>=6;)v(t>>>s-6),s-=6},p.flush=function(){if(s>0&&(v(t<<6-s),t=0,s=0),o%3!=0)for(var n=3-o%3,S=0;S<n;S+=1)y+="="},p.toString=function(){return y},p},c=function(t){var s=t,o=0,y=0,p=0,v={};v.read=function(){for(;p<8;){if(o>=s.length){if(p==0)return-1;throw"unexpected end of file./"+p}var n=s.charAt(o);if(o+=1,n=="=")return p=0,-1;if(n.match(/^\s$/))continue;y=y<<6|a(n.charCodeAt(0)),p+=6}var S=y>>>p-8&255;return p-=8,S};var a=function(n){if(65<=n&&n<=90)return n-65;if(97<=n&&n<=122)return n-97+26;if(48<=n&&n<=57)return n-48+52;if(n==43)return 62;if(n==47)return 63;throw"c:"+n};return v},i=function(t,s){var o=t,y=s,p=new Array(t*s),v={};v.setPixel=function(C,b,D){p[b*o+C]=D},v.write=function(C){C.writeString("GIF87a"),C.writeShort(o),C.writeShort(y),C.writeByte(128),C.writeByte(0),C.writeByte(0),C.writeByte(0),C.writeByte(0),C.writeByte(0),C.writeByte(255),C.writeByte(255),C.writeByte(255),C.writeString(","),C.writeShort(0),C.writeShort(0),C.writeShort(o),C.writeShort(y),C.writeByte(0);var b=2,D=n(b);C.writeByte(b);for(var q=0;D.length-q>255;)C.writeByte(255),C.writeBytes(D,q,255),q+=255;C.writeByte(D.length-q),C.writeBytes(D,q,D.length-q),C.writeByte(0),C.writeString(";")};var a=function(C){var b=C,D=0,q=0,j={};return j.write=function(W,$){if(W>>>$)throw"length over";for(;D+$>=8;)b.writeByte(255&(W<<D|q)),$-=8-D,W>>>=8-D,q=0,D=0;q=W<<D|q,D=D+$},j.flush=function(){D>0&&b.writeByte(q)},j},n=function(C){for(var b=1<<C,D=(1<<C)+1,q=C+1,j=S(),W=0;W<b;W+=1)j.add(String.fromCharCode(W));j.add(String.fromCharCode(b)),j.add(String.fromCharCode(D));var $=M(),z=a($);z.write(b,q);var J=0,Z=String.fromCharCode(p[J]);for(J+=1;J<p.length;){var ne=String.fromCharCode(p[J]);J+=1,j.contains(Z+ne)?Z=Z+ne:(z.write(j.indexOf(Z),q),j.size()<4095&&(j.size()==1<<q&&(q+=1),j.add(Z+ne)),Z=ne)}return z.write(j.indexOf(Z),q),z.write(D,q),z.flush(),$.toByteArray()},S=function(){var C={},b=0,D={};return D.add=function(q){if(D.contains(q))throw"dup key:"+q;C[q]=b,b+=1},D.size=function(){return b},D.indexOf=function(q){return C[q]},D.contains=function(q){return typeof C[q]<"u"},D};return v},d=function(t,s,o){for(var y=i(t,s),p=0;p<s;p+=1)for(var v=0;v<t;v+=1)y.setPixel(v,p,o(v,p));var a=M();y.write(a);for(var n=g(),S=a.toByteArray(),C=0;C<S.length;C+=1)n.writeByte(S[C]);return n.flush(),"data:image/gif;base64,"+n};return O}();(function(){qrcode.stringToBytesFuncs["UTF-8"]=function(O){function e(L){for(var T=[],A=0;A<L.length;A++){var k=L.charCodeAt(A);k<128?T.push(k):k<2048?T.push(192|k>>6,128|k&63):k<55296||k>=57344?T.push(224|k>>12,128|k>>6&63,128|k&63):(A++,k=65536+((k&1023)<<10|L.charCodeAt(A)&1023),T.push(240|k>>18,128|k>>12&63,128|k>>6&63,128|k&63))}return T}return e(O)}})(),function(O){typeof define=="function"&&define.amd?define([],O):typeof exports=="object"&&(module.exports=O())}(function(){return qrcode}),window.PK=function(){const O=[],e=["Device","Calculate","Security","Generate","Text","Developer"],L=["Developer"];function T(t){if(!e.includes(t.category))throw new Error(`Unknown category for ${t.id}`);O.push(t)}const A=(t,s="")=>`<svg class="ico ${s}"><use href="#${t}"/></svg>`,k=(t="Copy")=>`<button class="copy-btn" type="button" data-copy>${A("i-copy")}<span>${t}</span></button>`,h=t=>`
    <label class="dropzone">
      <input type="file" id="${t}">
      ${A("i-upload","dz-icon")}
      <span class="dz-text"><strong>Choose a file</strong> or drag it here</span>
    </label>`,x=(t,s,o="")=>`
    <div class="card result">
      <div class="result-head">
        <span class="field-label" id="${t}Label">${s}</span>
        ${k()}
      </div>
      <output id="${t}" class="mono"></output>
      <p class="status" id="${t}Status">${o}</p>
    </div>`;async function m(t){try{return await navigator.clipboard.writeText(t),!0}catch{const s=document.createElement("textarea");s.value=t,s.style.position="fixed",s.style.opacity="0",document.body.appendChild(s),s.select();let o=!1;try{o=document.execCommand("copy")}catch{}return s.remove(),o}}function u(t,s){const o=t.querySelector("span"),y=t.querySelector("use"),p=o.textContent;t.addEventListener("click",async()=>{const v=await m(s());o.textContent=v?"Copied":"Failed",v&&(y.setAttribute("href","#i-check"),t.classList.add("copied")),setTimeout(()=>{o.textContent=p,y.setAttribute("href","#i-copy"),t.classList.remove("copied")},1400)})}function r(t){const s=t.closest(".dropzone"),o=s.querySelector(".dz-text"),y=o.innerHTML;["dragenter","dragover"].forEach(v=>s.addEventListener(v,()=>s.classList.add("dragover"))),["dragleave","drop"].forEach(v=>s.addEventListener(v,()=>s.classList.remove("dragover")));const p=()=>{const v=t.files[0];s.classList.toggle("has-file",!!v),v?o.textContent=v.name:o.innerHTML=y};return t.addEventListener("change",p),{clear(){t.value="",p()}}}function l(t,s,o=!1){t.textContent=s,t.classList.toggle("error",!!o)}const f=t=>String(t).replace(/[&<>"']/g,s=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"})[s]),M=t=>t.toLocaleString()+(t===1?" byte":" bytes");function g(t){const s=Math.floor(4294967296/t)*t,o=new Uint32Array(1);let y;do crypto.getRandomValues(o),y=o[0];while(y>=s);return y%t}function c(t,s=150){let o;return(...y)=>{clearTimeout(o),o=setTimeout(()=>t(...y),s)}}function i(t,s){const o=document.createElement("a");o.href=s,o.download=t,document.body.appendChild(o),o.click(),o.remove()}function d(t){const s=new Intl.RelativeTimeFormat(void 0,{numeric:"auto"}),o=Math.round((t.getTime()-Date.now())/1e3),y=[["year",31536e3],["month",2592e3],["week",604800],["day",86400],["hour",3600],["minute",60],["second",1]];for(const[p,v]of y)if(Math.abs(o)>=v||p==="second")return s.format(Math.round(o/v),p)}return{apps:O,CATEGORIES:e,COLLAPSED_BY_DEFAULT:L,register:T,icon:A,copyButton:k,dropzone:h,resultCard:x,copyText:m,setupCopy:u,setupDropzone:r,setStatus:l,escapeHTML:f,formatBytes:M,randomInt:g,debounce:c,download:i,relativeTime:d}}(),PK.register({id:"gps",title:"GPS Location",desc:"Live latitude, longitude, accuracy, altitude, speed and heading.",icon:"i-pin",category:"Device",keywords:"gps location coordinates latitude longitude altitude speed heading compass geolocation",html:`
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
    </div>`,init(O,e){const L=e("#gpsToggle"),T=L.querySelector("span"),A=e("#gpsStatus"),k=e("#gpsStateTitle"),h=e("#gpsDot"),x=e("#gpsMap"),[m,u,r]=O.querySelectorAll("[data-copy]"),l=["N","NNE","NE","ENE","E","ESE","SE","SSE","S","SSW","SW","WSW","W","WNW","NW","NNW"];let f=null,M=0,g=null;PK.setupCopy(m,()=>e("#gpsCoords").textContent),PK.setupCopy(u,()=>e("#gpsDms").textContent),PK.setupCopy(r,()=>e("#gpsGeo").textContent),[m,u,r].forEach(v=>{v.disabled=!0});const c=(v,a)=>v.toLocaleString(void 0,{maximumFractionDigits:a,minimumFractionDigits:a}),i=v=>v>=1e3?`${c(v/1e3,2)} km`:`${c(v,v<10?1:0)} m`;function d(v,a,n){const S=Math.abs(v),C=Math.floor(S),b=(S-C)*60,D=Math.floor(b),q=(b-D)*60;return`${C}\xB0${String(D).padStart(2,"0")}\u2032${q.toFixed(1).padStart(4,"0")}\u2033${v>=0?a:n}`}function t(v,a,n,S=!1){h.className="gps-dot "+v,k.textContent=a,PK.setStatus(A,n,S)}function s(v){const a=v.coords;M++,g=v;const n=a.latitude.toFixed(6),S=a.longitude.toFixed(6);e("#gpsCoords").textContent=`${n}, ${S}`,e("#gpsDms").textContent=`${d(a.latitude,"N","S")} ${d(a.longitude,"E","W")}`,e("#gpsGeo").textContent=`geo:${n},${S}`,e("#gpsLat").textContent=`${n}\xB0`,e("#gpsLon").textContent=`${S}\xB0`,e("#gpsAcc").textContent=`\xB1${i(a.accuracy)}`,e("#gpsAlt").textContent=a.altitude==null?"\u2014":i(a.altitude),e("#gpsAltAcc").textContent=a.altitudeAccuracy==null?"Not reported":`\xB1${i(a.altitudeAccuracy)}`;const C=a.speed!=null&&!isNaN(a.speed);e("#gpsSpeed").textContent=C?`${c(a.speed*3.6,1)} km/h`:"\u2014",e("#gpsSpeed").title=C?`${c(a.speed,1)} m/s \xB7 ${c(a.speed*2.23694,1)} mph`:"";const b=a.heading!=null&&!isNaN(a.heading);e("#gpsHeading").textContent=b?`${Math.round(a.heading)}\xB0 ${l[Math.round(a.heading/22.5)%16]}`:"\u2014",e("#gpsNeedle").style.transform=b?`rotate(${a.heading}deg)`:"",O.querySelector(".gps-compass").classList.toggle("on",b),e("#gpsMoveNote").hidden=C||b,e("#gpsTime").textContent=new Date(v.timestamp).toLocaleTimeString(),e("#gpsCount").textContent=M,x.href=`https://www.openstreetmap.org/?mlat=${n}&mlon=${S}#map=17/${n}/${S}`,x.hidden=!1,[m,u,r].forEach(q=>{q.disabled=!1});const D=a.accuracy<=20?"Good GPS fix":a.accuracy<=100?"Fair fix":"Rough position (Wi-Fi or cell based)";t("live","Tracking",`${D} \xB7 accuracy \xB1${i(a.accuracy)}`)}function o(v){const a={1:"Location permission was denied. Allow location for this site in your browser settings, then tap Start again.",2:"Your position is unavailable. Check that location services are turned on for your device and browser.",3:"Timed out waiting for a position. Move somewhere with a clearer view of the sky and try again."};(v.code===1||!g)&&p(),t("error",v.code===1?"Permission denied":"No position",a[v.code]||v.message,!0)}function y(){if(!("geolocation"in navigator)){t("error","Not supported","This browser has no location support.",!0);return}if(!window.isSecureContext){t("error","Needs HTTPS","Location only works on a secure (https) connection.",!0);return}t("searching","Finding you\u2026","Waiting for a position. The first fix can take a few seconds outdoors."),f=navigator.geolocation.watchPosition(s,o,{enableHighAccuracy:!0,maximumAge:0,timeout:3e4}),T.textContent="Stop",L.classList.replace("btn-primary","btn-ghost")}function p(){f!==null&&navigator.geolocation.clearWatch(f),f=null,T.textContent=g?"Resume":"Start",L.classList.replace("btn-ghost","btn-primary"),g?t("idle","Paused","Showing the last position. Tap Resume for live updates."):t("idle","Not tracking","Your location stays on this device. Tap Start to allow access.")}L.addEventListener("click",()=>f===null?y():p()),window.addEventListener("hashchange",()=>setTimeout(()=>{O.hidden&&f!==null&&p()}))}}),PK.register({id:"compass",title:"Compass",desc:"A live compass using your phone\u2019s direction sensor.",icon:"i-compass",category:"Device",keywords:"compass heading direction north bearing magnetometer orientation",html:`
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
    </div>`,init(O,e){const L=e("#cmpToggle"),T=L.querySelector("span"),A=e("#cmpStatus"),k=e("#cmpRose"),h=["North","North-northeast","Northeast","East-northeast","East","East-southeast","Southeast","South-southeast","South","South-southwest","Southwest","West-southwest","West","West-northwest","Northwest","North-northwest"],x=["N","NNE","NE","ENE","E","ESE","SE","SSE","S","SSW","SW","WSW","W","WNW","NW","NNW"],m=O.querySelector("[data-copy]");PK.setupCopy(m,()=>e("#cmpBearing").textContent),m.disabled=!0,e("#cmpTicks").innerHTML=Array.from({length:36},(p,v)=>{const a=v%3===0;return`<line x1="100" y1="${a?12:14}" x2="100" y2="${a?24:20}" class="${a?"cmp-tick-l":"cmp-tick"}" transform="rotate(${v*10} 100 100)"/>`}).join("");let u=!1,r=null,l=null,f=0,M=null,g=null,c=0;function i(p,v,a,n=!1){e("#cmpDot").className="gps-dot "+p,e("#cmpStateTitle").textContent=v,PK.setStatus(A,a,n)}const d=()=>screen.orientation&&typeof screen.orientation.angle=="number"?screen.orientation.angle:typeof window.orientation=="number"?window.orientation:0;function t(p){let v=null,a="";if(typeof p.webkitCompassHeading=="number"&&!isNaN(p.webkitCompassHeading)){v=p.webkitCompassHeading,a="iOS compass";const n=p.webkitCompassAccuracy;e("#cmpAcc").textContent=typeof n=="number"&&n>=0?`\xB1${Math.round(n)}\xB0`:"Not reported",e("#cmpNote").textContent=n>25?"Low accuracy: move your phone in a figure-of-eight to calibrate.":"Shows magnetic north. Keep away from magnets, laptops and metal for the best reading."}else if(p.absolute&&typeof p.alpha=="number")v=360-p.alpha,a="Absolute device orientation",e("#cmpAcc").textContent="Not reported";else if(typeof p.alpha=="number"){y(),i("error","No compass","This device only reports relative rotation, not direction. It has no usable compass sensor.",!0);return}v!==null&&(v=((v+d())%360+360)%360,clearTimeout(g),c++,l===null&&(f=v),l=v,e("#cmpSource").textContent=a,c===1&&i("live","Running","Hold your phone flat. The red needle points to magnetic north."),M||(M=requestAnimationFrame(s)))}function s(){if(M=null,l===null)return;const p=(l-f+540)%360-180;f+=Math.abs(p)<.2?p:p*.2,k.style.transform=`rotate(${-f}deg)`;const v=Math.round((f%360+360)%360)%360,a=Math.round(v/22.5)%16;e("#cmpDeg").textContent=`${v}\xB0`,e("#cmpDir").textContent=h[a],e("#cmpBearing").textContent=`${v}\xB0 ${x[a]}`,m.disabled=!1,u&&Math.abs(p)>=.2&&(M=requestAnimationFrame(s))}async function o(){if(!("DeviceOrientationEvent"in window)){i("error","Not supported","This browser can\u2019t read direction sensors.",!0);return}if(!window.isSecureContext){i("error","Needs HTTPS","The compass only works on a secure (https) connection.",!0);return}if(typeof DeviceOrientationEvent.requestPermission=="function")try{if(await DeviceOrientationEvent.requestPermission()!=="granted"){i("error","Permission denied","Motion & orientation access was denied. Allow it for this site in your browser settings (on iPhone, reload the page to be asked again), then tap Start.",!0);return}}catch{i("error","Permission needed","Couldn\u2019t ask for motion & orientation access. Tap Start again.",!0);return}r="ondeviceorientationabsolute"in window?"deviceorientationabsolute":"deviceorientation",window.addEventListener(r,t),u=!0,c=0,T.textContent="Stop",L.classList.replace("btn-primary","btn-ghost"),i("searching","Starting\u2026","Waiting for the direction sensor."),g=setTimeout(()=>{c||(y(),i("error","No compass found","No direction readings arrived. Most laptops and desktops have no compass. Try on a phone.",!0))},3e3)}function y(){r&&window.removeEventListener(r,t),r=null,u=!1,clearTimeout(g),T.textContent="Start",L.classList.replace("btn-ghost","btn-primary"),c&&i("idle","Paused","Showing the last direction. Tap Start for live updates.")}L.addEventListener("click",()=>u?y():o()),window.addEventListener("hashchange",()=>setTimeout(()=>{O.hidden&&u&&y()}))}}),PK.register({id:"flashlight",title:"Screen Flashlight",desc:"Turn your whole screen into a light, with steady, SOS and strobe modes.",icon:"i-flashlight",category:"Device",keywords:"flashlight torch light lamp sos morse emergency strobe signal screen",html:`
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
    </div>`,init(O,e){const L=[{id:"white",name:"White",value:"#ffffff"},{id:"warm",name:"Warm",value:"#ffd9a0"},{id:"red",name:"Red",value:"#ff1a1a"},{id:"amber",name:"Amber",value:"#ffb000"},{id:"green",name:"Green",value:"#22e05a"},{id:"blue",name:"Blue",value:"#3b82ff"}],T={steady:"A constant light.",sos:"Flashes the SOS distress signal in Morse code, over and over.",strobe:"Flashes on and off quickly, to get attention."},A=[["S",[1,1,1]],["O",[3,3,3]],["S",[1,1,1]]];let k=L[0],h="steady",x=!1,m=null,u=null,r=null,l=null,f=null;e("#flColors").innerHTML=L.map((a,n)=>`<label class="fl-color" title="${a.name}"><input type="radio" name="flColor" value="${a.id}"${n?"":" checked"}><span style="--c:${a.value}"></span><em>${a.name}</em></label>`).join("");function M(){h=O.querySelector('input[name="flMode"]:checked').value,k=L.find(n=>n.id===O.querySelector('input[name="flColor"]:checked').value),e("#flHelp").textContent=T[h],e("#flSpeedField").hidden=h!=="strobe",e("#flUnitField").hidden=h!=="sos",e("#flWarn").hidden=h==="steady",e("#flSpeedVal").textContent=`${e("#flSpeed").value} flashes/s`;const a=Number(e("#flUnit").value);e("#flUnitVal").textContent=a<=200?"Fast":a>=400?"Slow":"Normal",e("#flLevelVal").textContent=`${e("#flLevel").value}%`,e("#flGlow").style.background=k.value,x&&s()}O.addEventListener("input",a=>{a.target.matches("input")&&M()}),M();function g(){r=document.createElement("div"),r.className="fl-overlay",r.tabIndex=-1,r.setAttribute("role","button"),r.setAttribute("aria-label","Turn the light off"),r.innerHTML='<div class="fl-light"></div><div class="fl-caption"></div><div class="fl-hint">Tap to turn off</div>',l=r.querySelector(".fl-light"),f=r.querySelector(".fl-caption"),r.addEventListener("click",p),r.addEventListener("keydown",a=>{["Escape","Enter"," "].includes(a.key)&&(a.preventDefault(),p())}),document.body.appendChild(r)}const c=a=>{l.style.opacity=a?Number(e("#flLevel").value)/100:0};function i(){f.textContent="",c(!0)}function d(){f.textContent="";const a=500/Number(e("#flSpeed").value);let n=!0;const S=()=>{c(n),n=!n,m=setTimeout(S,a)};S()}function t(){const a=Number(e("#flUnit").value),n=[];A.forEach(([,b],D)=>{b.forEach((q,j)=>{n.push([!0,q,D]),n.push([!1,j<b.length-1?1:D<A.length-1?3:7,D])})});let S=0;const C=()=>{const[b,D,q]=n[S];c(b),f.innerHTML=A.map(([j],W)=>`<span${W===q?' class="on"':""}>${j}</span>`).join(""),S=(S+1)%n.length,m=setTimeout(C,D*a)};C()}function s(){clearTimeout(m),l.style.background=k.value,r.classList.toggle("flashing",h!=="steady"),{steady:i,strobe:d,sos:t}[h]()}async function o(){if(!(!("wakeLock"in navigator)||document.visibilityState!=="visible"))try{u=await navigator.wakeLock.request("screen"),u.addEventListener("release",()=>{u=null})}catch{}}async function y(){if(x)return;x=!0,r||g(),r.hidden=!1,document.documentElement.classList.add("fl-active"),s(),r.focus({preventScroll:!0});const a=r.requestFullscreen||r.webkitRequestFullscreen;if(a)try{await a.call(r)}catch{}o(),PK.setStatus(e("#flStatus"),"Light is on.")}function p(){if(!x)return;if(x=!1,clearTimeout(m),r.hidden=!0,document.documentElement.classList.remove("fl-active"),document.fullscreenElement||document.webkitFullscreenElement)try{Promise.resolve((document.exitFullscreen||document.webkitExitFullscreen).call(document)).catch(()=>{})}catch{}u&&(u.release().catch(()=>{}),u=null),PK.setStatus(e("#flStatus"),"Fills the screen with light. Tap anywhere on the light, or press Esc, to turn it off."),O.hidden||e("#flPower").focus({preventScroll:!0})}e("#flPower").addEventListener("click",y);const v=()=>{x&&!(document.fullscreenElement||document.webkitFullscreenElement)&&p()};document.addEventListener("fullscreenchange",v),document.addEventListener("webkitfullscreenchange",v),document.addEventListener("visibilitychange",()=>{x&&!u&&o()}),window.addEventListener("hashchange",()=>setTimeout(()=>{O.hidden&&x&&p()}))}}),PK.register({id:"level",title:"Bubble Level",desc:"A spirit level for surfaces and edges, using your phone\u2019s tilt sensor.",icon:"i-level",category:"Device",keywords:"bubble level spirit level inclinometer tilt angle slope plumb flat surface shelf picture",html:`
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
    </div>`,init(O,e){const L=e("#lvToggle"),T=L.querySelector("span"),A=e("#lvStatus"),k=O.querySelector("[data-copy]");PK.setupCopy(k,()=>e("#lvSlope").textContent),k.disabled=!0;const h=.5,x=10,m=n=>n*180/Math.PI,u=n=>n*Math.PI/180,r=n=>`${n.toFixed(1)}\xB0`;let l=!1,f=0,M=null,g=null,c=null,i=!1,d=null;const t={x:0,y:0,edge:0};function s(n,S,C,b=!1){e("#lvDot").className="gps-dot "+n,e("#lvStateTitle").textContent=S,PK.setStatus(A,C,b)}const o=()=>screen.orientation&&typeof screen.orientation.angle=="number"?screen.orientation.angle:typeof window.orientation=="number"?window.orientation:0;function y(n){if(typeof n.beta!="number"||typeof n.gamma!="number")return;const S=u(n.beta),C=u(n.gamma);let b=-Math.sin(C)*Math.cos(S),D=Math.sin(S);const q=Math.cos(C)*Math.cos(S),j=u(o());[b,D]=[b*Math.cos(j)-D*Math.sin(j),b*Math.sin(j)+D*Math.cos(j)],clearTimeout(M),f++,c?(c.x+=(b-c.x)*.25,c.y+=(D-c.y)*.25,c.z+=(q-c.z)*.25):c={x:b,y:D,z:q},f===1&&s("live","Running","Lay the phone flat for a surface, or stand it on an edge."),g||(g=requestAnimationFrame(p))}function p(){if(g=null,!c||O.hidden)return;const n=Math.abs(c.z)>.8;e("#lvDial").toggleAttribute("hidden",!n),e("#lvTube").toggleAttribute("hidden",n);let S;if(n){const C=Math.abs(c.z),b=m(Math.atan2(c.x,C))-t.x,D=m(Math.atan2(c.y,C))-t.y,q=Math.hypot(b,D);d={flat:n,x:b,y:D},S=q<h;let j=b/x,W=-D/x;const $=Math.hypot(j,W);$>1&&(j/=$,W/=$),e("#lvBubble").setAttribute("cx",(100+j*79).toFixed(1)),e("#lvBubble").setAttribute("cy",(100+W*79).toFixed(1)),e("#lvMode").textContent="Surface",e("#lvDeg").textContent=r(q),e("#lvSub").textContent=S?"Level":`Raise the ${b<0?"right":"left"} side ${r(Math.abs(b))}, the ${D<0?"top":"bottom"} ${r(Math.abs(D))}`,e("#lvX").textContent=`${r(Math.abs(b))} ${Math.abs(b)<.05?"":b>0?"right side high":"left side high"}`.trim(),e("#lvY").textContent=`${r(Math.abs(D))} ${Math.abs(D)<.05?"":D>0?"top high":"bottom high"}`.trim(),e("#lvSlope").textContent=`${r(q)} (${(Math.tan(u(q))*100).toFixed(1)}%)`}else{const C=m(Math.atan2(c.x,c.y)),b=(C-Math.round(C/90)*90-t.edge+540)%360-180;d={flat:n,edge:b+t.edge},S=Math.abs(b)<h;const D=Math.max(-1,Math.min(1,b/x));e("#lvTubeBubble").setAttribute("cx",(150+D*124).toFixed(1)),e("#lvMode").textContent="Edge",e("#lvDeg").textContent=r(Math.abs(b)),e("#lvSub").textContent=S?"Level":`Lower the ${b>0?"right":"left"} end`,e("#lvX").textContent=r(Math.abs(b)),e("#lvY").textContent="",e("#lvSlope").textContent=`${r(Math.abs(b))} (${(Math.tan(u(Math.abs(b)))*100).toFixed(1)}%)`}if(e("#lvCard").classList.toggle("is-level",S),S&&!i&&navigator.vibrate)try{navigator.vibrate(25)}catch{}i=S,k.disabled=!1,e("#lvZero").disabled=!1}e("#lvZero").addEventListener("click",()=>{d&&(d.flat?(t.x+=d.x,t.y+=d.y):t.edge=d.edge,e("#lvReset").hidden=!1,PK.setStatus(e("#lvNote"),`Calibrated the ${d.flat?"surface":"edge"} level. It lasts until you reload the page.`),p())}),e("#lvReset").addEventListener("click",()=>{t.x=t.y=t.edge=0,e("#lvReset").hidden=!0,PK.setStatus(e("#lvNote"),"To calibrate, put the phone on a surface you know is level and tap Calibrate."),p()});async function v(){if(!("DeviceOrientationEvent"in window)){s("error","Not supported","This browser can\u2019t read tilt sensors.",!0);return}if(!window.isSecureContext){s("error","Needs HTTPS","The level only works on a secure (https) connection.",!0);return}if(typeof DeviceOrientationEvent.requestPermission=="function")try{if(await DeviceOrientationEvent.requestPermission()!=="granted"){s("error","Permission denied","Motion & orientation access was denied. Allow it for this site in your browser settings (on iPhone, reload the page to be asked again), then tap Start.",!0);return}}catch{s("error","Permission needed","Couldn\u2019t ask for motion & orientation access. Tap Start again.",!0);return}window.addEventListener("deviceorientation",y),l=!0,f=0,c=null,T.textContent="Stop",L.classList.replace("btn-primary","btn-ghost"),s("searching","Starting\u2026","Waiting for the tilt sensor."),M=setTimeout(()=>{f||(a(),s("error","No tilt sensor found","No tilt readings arrived. Most laptops and desktops have no tilt sensor. Try on a phone.",!0))},3e3)}function a(){window.removeEventListener("deviceorientation",y),l=!1,clearTimeout(M),T.textContent="Start",L.classList.replace("btn-ghost","btn-primary"),f&&s("idle","Paused","Showing the last reading. Tap Start for live updates.")}L.addEventListener("click",()=>l?a():v()),window.addEventListener("hashchange",()=>setTimeout(()=>{O.hidden&&l&&a()}))}}),PK.register({id:"sound",title:"Sound Meter",desc:"Measure how loud it is around you, in approximate decibels.",icon:"i-sound",category:"Device",keywords:"sound meter decibel db noise level loudness microphone mic volume spl",html:`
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
    </div>`,init(O,e){const L=e("#sndToggle"),T=L.querySelector("span"),A=e("#sndStatus"),k=e("#sndGraph"),h=k.getContext("2d"),x=100,m=600;let u=null,r=null,l=null,f=null,M=null,g=!1,c=null,i=0,d=0,t=[],s,o=0,y=0;function p(){s={min:1/0,max:-1/0,energy:0,n:0,start:g?performance.now():0,elapsed:0},t=[],["sndMin","sndAvg","sndMax"].forEach(W=>{e("#"+W).textContent="\u2014"}),e("#sndTime").textContent="0:00",D()}function v(W,$,z,J=!1){e("#sndDot").className="gps-dot "+W,e("#sndStateTitle").textContent=$,PK.setStatus(A,z,J)}const a=()=>Number(e("#sndCal").value),n=()=>{e("#sndCalVal").textContent=`${a()>0?"+":""}${a()} dB`};e("#sndCal").addEventListener("input",n),n();function S(W){return W<40?["Quiet","ok"]:W<60?["Moderate","ok"]:W<80?["Loud","warn"]:W<100?["Very loud","bad"]:["Dangerous","bad"]}const C=W=>Math.max(0,Math.min(100,(W-20)/100*100));function b(W){if(M=requestAnimationFrame(b),O.hidden)return;l.getFloatTimeDomainData(f);let $=0;for(let se=0;se<f.length;se++)$+=f[se]*f[se];const z=Math.sqrt($/f.length),J=Math.max(0,20*Math.log10(Math.max(z,1e-7))+x+a()),Z=i?Math.min(W-i,250):16;if(i=W,c=c===null?J:c+(J-c)*(1-Math.exp(-Z/125)),(c>o||W-y>1500)&&(o=c,y=W),e("#sndBar").style.width=C(c)+"%",e("#sndBar").dataset.level=S(c)[1],e("#sndPeak").style.left=C(o)+"%",W-d<100)return;d=W;const[ne,ie]=S(c);e("#sndNow").textContent=Math.round(c),e("#sndLevel").textContent=ne,e("#sndLevel").className="snd-level "+ie,s.min=Math.min(s.min,c),s.max=Math.max(s.max,c),s.energy+=Math.pow(10,c/10),s.n++,e("#sndMin").textContent=Math.round(s.min),e("#sndMax").textContent=Math.round(s.max),e("#sndAvg").textContent=Math.round(10*Math.log10(s.energy/s.n));const oe=Math.floor((s.elapsed+W-s.start)/1e3);e("#sndTime").textContent=`${Math.floor(oe/60)}:${String(oe%60).padStart(2,"0")}`,t.push(c),t.length>m&&t.shift(),D()}function D(){const W=k.clientWidth||600,$=k.clientHeight||140,z=window.devicePixelRatio||1;k.width!==Math.round(W*z)&&(k.width=Math.round(W*z),k.height=Math.round($*z));const J=getComputedStyle(O);h.setTransform(z,0,0,z,0,0),h.clearRect(0,0,W,$);const Z=se=>$-(Math.max(20,Math.min(120,se))-20)/100*$;h.strokeStyle=J.getPropertyValue("--border"),h.lineWidth=1,h.font=`10px ${J.getPropertyValue("--font")}`,h.fillStyle=J.getPropertyValue("--muted");for(const se of[40,60,80,100])h.beginPath(),h.moveTo(0,Z(se)+.5),h.lineTo(W,Z(se)+.5),h.stroke(),h.fillText(String(se),4,Z(se)-3);if(t.length<2)return;const ne=W/(m-1),ie=W-(t.length-1)*ne,oe=J.getPropertyValue("--accent");h.beginPath(),t.forEach((se,B)=>B?h.lineTo(ie+B*ne,Z(se)):h.moveTo(ie,Z(se))),h.strokeStyle=oe,h.lineWidth=2,h.lineJoin="round",h.stroke(),h.lineTo(W,$),h.lineTo(ie,$),h.closePath(),h.globalAlpha=.12,h.fillStyle=oe,h.fill(),h.globalAlpha=1}async function q(){if(!navigator.mediaDevices||!navigator.mediaDevices.getUserMedia){v("error",window.isSecureContext?"Not supported":"Needs HTTPS",window.isSecureContext?"This browser can\u2019t use the microphone.":"The microphone only works on a secure (https) connection.",!0);return}v("searching","Starting\u2026","Waiting for microphone access.");try{u=await navigator.mediaDevices.getUserMedia({audio:{echoCancellation:!1,noiseSuppression:!1,autoGainControl:!1}})}catch($){const z={NotAllowedError:"Microphone access was denied. Allow it for this site in your browser settings, then tap Start.",NotFoundError:"No microphone was found on this device.",NotReadableError:"The microphone is busy in another app. Close it and tap Start again."}[$.name]||`Couldn\u2019t start the microphone (${$.name||$.message}).`;v("error",$.name==="NotAllowedError"?"Permission denied":"No microphone",z,!0);return}const W=window.AudioContext||window.webkitAudioContext;r=new W,r.state==="suspended"&&await r.resume().catch(()=>{}),l=r.createAnalyser(),l.fftSize=2048,f=new Float32Array(l.fftSize),r.createMediaStreamSource(u).connect(l),g=!0,c=null,i=0,d=0,o=0,s.start=performance.now(),T.textContent="Stop",L.classList.replace("btn-primary","btn-ghost"),v("live","Listening","Measuring. Nothing is recorded."),u.getAudioTracks()[0].addEventListener("ended",()=>j()),M=requestAnimationFrame(b)}function j(){g&&(g=!1,cancelAnimationFrame(M),s.elapsed+=performance.now()-s.start,u&&u.getTracks().forEach(W=>W.stop()),r&&r.close().catch(()=>{}),u=r=l=null,T.textContent="Start",L.classList.replace("btn-ghost","btn-primary"),v("idle","Paused","The microphone is off. Tap Start to measure again."))}e("#sndReset").addEventListener("click",p),L.addEventListener("click",()=>g?j():q()),window.addEventListener("hashchange",()=>setTimeout(()=>{O.hidden&&g&&j()})),p(),this.redraw=D},onShow(){this.redraw&&requestAnimationFrame(this.redraw)}});const QRSCAN_V=(document.currentScript&&document.currentScript.src.match(/\?v=\d+/)||[""])[0];PK.register({id:"qrscan",title:"QR Scanner",desc:"Scan QR codes with your camera or from an image.",icon:"i-scan",category:"Device",keywords:"qr scanner reader scan barcode camera decode code wifi link",html:`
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
    </div>`,init(O,e){const L=e("#qsToggle"),T=L.querySelector("span"),A=e("#qsStatus"),k=e("#qsVideo"),h=document.createElement("canvas"),x=h.getContext("2d",{willReadFrequently:!0}),m=e("#qsResultCard [data-copy]");PK.setupCopy(m,()=>e("#qsResult").textContent);const u=PK.setupDropzone(e("#qsFile"));let r=null,l=!1,f=null,M,g=null,c="environment",i=!1;const d=[];function t(b,D,q,j=!1){e("#qsDot").className="gps-dot "+b,e("#qsStateTitle").textContent=D,PK.setStatus(A,q,j)}async function s(){if(M!==void 0)return M;if(M=null,"BarcodeDetector"in window)try{(await window.BarcodeDetector.getSupportedFormats()).includes("qr_code")&&(M=new window.BarcodeDetector({formats:["qr_code"]}))}catch{}return M}function o(){return window.jsQR?Promise.resolve(window.jsQR):(g||(g=new Promise((b,D)=>{const q=document.createElement("script");q.src=`js/vendor/jsqr.js${QRSCAN_V}`,q.onload=()=>window.jsQR?b(window.jsQR):D(new Error("decoder missing")),q.onerror=()=>{g=null,D(new Error("Couldn\u2019t load the QR decoder."))},document.head.appendChild(q)})),g)}async function y(b,D,q,j){const W=await s();if(W){const ne=await W.detect(b);return ne.length?ne[0].rawValue:null}const $=await o(),z=Math.min(1,(j?1200:720)/Math.max(D,q));h.width=Math.max(1,Math.round(D*z)),h.height=Math.max(1,Math.round(q*z)),x.drawImage(b,0,0,h.width,h.height);const J=x.getImageData(0,0,h.width,h.height),Z=$(J.data,J.width,J.height,{inversionAttempts:j?"attemptBoth":"dontInvert"});return Z?Z.data:null}function p(b){if(!/^WIFI:/i.test(b))return null;const D={},q=/([A-Z]+):((?:\\.|[^;\\])*);/gi;let j;for(;j=q.exec(b.slice(5));)D[j[1].toUpperCase()]=j[2].replace(/\\(.)/g,"$1");return D.S!==void 0?D:null}function v(b,D){e("#qsResultCard").hidden=!1,e("#qsResult").textContent=b;const q=e("#qsOpen"),j=e("#qsWifi");q.hidden=!0,j.hidden=!0;let W="Text",$="",z=null;try{z=new URL(b.trim())}catch{}const J=p(b);if(z&&/^https?:$/.test(z.protocol))W="Link",q.href=z.href,q.hidden=!1,$=`Goes to ${z.hostname}. Check it\u2019s a site you expect before opening.`;else if(z&&/^(mailto|tel|sms|geo):$/.test(z.protocol))W={"mailto:":"Email","tel:":"Phone number","sms:":"Text message","geo:":"Location"}[z.protocol];else if(J){W="Wi-Fi network";const Z=[["Network",J.S],["Password",J.P||""],["Security",J.T||"None"]];j.innerHTML=Z.map(([ne,ie],oe)=>`<div class="out-row"><span class="out-name">${ne}</span><span class="out-val">${PK.escapeHTML(ie)}</span>${oe<2?PK.copyButton():"<span></span>"}</div>`).join(""),j.querySelectorAll("[data-copy]").forEach((ne,ie)=>PK.setupCopy(ne,()=>Z[ie][1])),j.hidden=!1,$="Copy the password, then join the network in your Wi-Fi settings."}e("#qsKind").textContent=W,e("#qsResultNote").textContent=$||`${b.length} characters.`,e("#qsAgain").hidden=D!=="camera",a(b,W)}function a(b,D){const q=d.findIndex(j=>j.text===b);q>=0&&d.splice(q,1),d.unshift({text:b,kind:D,at:new Date}),d.length=Math.min(d.length,10),e("#qsHistoryCard").hidden=!1,e("#qsHistory").innerHTML=d.map(j=>`<div class="out-row"><span class="out-name">${j.kind} \xB7 ${j.at.toLocaleTimeString([],{hour:"2-digit",minute:"2-digit"})}</span><span class="out-val">${PK.escapeHTML(j.text)}</span>${PK.copyButton()}</div>`).join(""),e("#qsHistory").querySelectorAll("[data-copy]").forEach((j,W)=>PK.setupCopy(j,()=>d[W].text))}e("#qsClear").addEventListener("click",()=>{d.length=0,e("#qsHistoryCard").hidden=!0});async function n(){if(l){if(!O.hidden&&k.readyState>=2&&k.videoWidth)try{const b=await y(k,k.videoWidth,k.videoHeight,!1);if(b&&l){if(navigator.vibrate)try{navigator.vibrate(40)}catch{}C("Found a code. Tap Scan another to keep going."),v(b,"camera"),e("#qsResultCard").scrollIntoView({behavior:"smooth",block:"nearest"});return}}catch(b){C(),t("error","Decoder failed",b.message||"Couldn\u2019t decode the camera picture.",!0);return}f=setTimeout(n,120)}}async function S(){if(!navigator.mediaDevices||!navigator.mediaDevices.getUserMedia){t("error",window.isSecureContext?"Not supported":"Needs HTTPS",window.isSecureContext?"This browser can\u2019t use the camera. You can still scan an image below.":"The camera only works on a secure (https) connection.",!0);return}t("searching","Starting\u2026","Waiting for camera access.");try{r=await navigator.mediaDevices.getUserMedia({audio:!1,video:{facingMode:{ideal:c},width:{ideal:1280},height:{ideal:720}}})}catch(q){const j={NotAllowedError:"Camera access was denied. Allow it for this site in your browser settings, then tap Start.",NotFoundError:"No camera was found. You can still scan an image below.",NotReadableError:"The camera is busy in another app. Close it and tap Start again.",OverconstrainedError:"This camera isn\u2019t available. Tap Start to try again."}[q.name]||`Couldn\u2019t start the camera (${q.name||q.message}).`;t("error",q.name==="NotAllowedError"?"Permission denied":"No camera",j,!0);return}k.srcObject=r;try{await k.play()}catch{}l=!0,e("#qsCam").hidden=!1,T.textContent="Stop",L.classList.replace("btn-primary","btn-ghost"),t("live","Scanning","Point the camera at a QR code."),e("#qsAgain").hidden=!0;try{const q=(await navigator.mediaDevices.enumerateDevices()).filter(j=>j.kind==="videoinput");e("#qsSwitch").hidden=q.length<2}catch{e("#qsSwitch").hidden=!0}const b=r.getVideoTracks()[0],D=b.getCapabilities?b.getCapabilities():{};i=!1,e("#qsTorch").hidden=!D.torch,e("#qsTorch").setAttribute("aria-pressed","false"),b.addEventListener("ended",()=>C()),n()}function C(b){clearTimeout(f),r&&r.getTracks().forEach(q=>q.stop()),r=null,k.srcObject=null;const D=l;l=!1,e("#qsCam").hidden=!0,T.textContent="Start",L.classList.replace("btn-ghost","btn-primary"),D&&t("idle","Camera off",b||"Tap Start to scan again.")}e("#qsSwitch").addEventListener("click",()=>{c=c==="environment"?"user":"environment",C(),S()}),e("#qsTorch").addEventListener("click",async()=>{const b=r&&r.getVideoTracks()[0];if(b)try{await b.applyConstraints({advanced:[{torch:!i}]}),i=!i,e("#qsTorch").setAttribute("aria-pressed",String(i)),e("#qsTorch").classList.toggle("btn-primary",i),e("#qsTorch").classList.toggle("btn-ghost",!i)}catch{e("#qsTorch").hidden=!0}}),L.addEventListener("click",()=>l?C():S()),e("#qsAgain").addEventListener("click",S),window.addEventListener("hashchange",()=>setTimeout(()=>{O.hidden&&l&&C()})),e("#qsFile").addEventListener("change",async()=>{const b=e("#qsFile").files[0],D=e("#qsFileStatus");if(!b)return;if(!b.type.startsWith("image/")){PK.setStatus(D,"That isn\u2019t an image. Choose a PNG, JPEG or similar.",!0);return}PK.setStatus(D,"Reading\u2026");let q;try{q=await createImageBitmap(b)}catch{q=await new Promise((j,W)=>{const $=new Image;$.onload=()=>j($),$.onerror=W,$.src=URL.createObjectURL(b)}).catch(()=>null)}if(!q){PK.setStatus(D,"Couldn\u2019t open this image.",!0);return}try{const j=await y(q,q.width,q.height,!0);j?(PK.setStatus(D,`Found a code in ${b.name}.`),v(j,"file")):PK.setStatus(D,"No QR code found. Try a sharper or closer picture.",!0)}catch(j){PK.setStatus(D,j.message||"Couldn\u2019t decode this image.",!0)}q.src&&q.src.startsWith("blob:")&&URL.revokeObjectURL(q.src),u.clear()})}}),PK.register({id:"nfc",title:"NFC Reader",desc:"Read NFC tags and stickers with your phone (Chrome on Android).",icon:"i-nfc",category:"Device",keywords:"nfc ndef tag sticker reader rfid contactless serial uid scan",html:`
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
    </div>`,init(O,e){const L=e("#nfcToggle"),T=L.querySelector("span"),A=e("#nfcStatus"),k="NDEFReader"in window,h=[];let x=null,m=null;function u(d,t,s,o=!1){e("#nfcDot").className="gps-dot "+d,e("#nfcStateTitle").textContent=t,PK.setStatus(A,s,o)}k||(e("#nfcUnsupported").hidden=!1,L.disabled=!0,u("error","Not supported","This browser has no Web NFC."));const r=(d,t=256)=>{const s=Math.min(d.byteLength,t),o=[];for(let y=0;y<s;y++)o.push(d.getUint8(y).toString(16).padStart(2,"0"));return o.join(" ")+(d.byteLength>t?` \u2026 (${d.byteLength} bytes)`:"")},l=(d,t="utf-8")=>{try{return new TextDecoder(t).decode(d)}catch{return new TextDecoder().decode(d)}};function f(d,t=0){const s=d.data;let o=d.recordType,y="";const p=[];switch(d.recordType){case"empty":y="(empty)";break;case"text":o="Text",y=s?l(s,d.encoding||"utf-8"):"",d.lang&&p.push(`language ${d.lang}`);break;case"url":case"absolute-url":o="Link",y=s?l(s):"";break;case"mime":o=`File (${d.mediaType})`,s&&/^(text\/|application\/(json|xml)|text\/vcard)/i.test(d.mediaType||"")?y=l(s):s&&(y=r(s));break;case"smart-poster":{o="Smart poster";let v=[];try{v=d.toRecords()||[]}catch{}y=v.map(a=>{const n=f(a,t+1);return`${n.type}: ${n.value}`}).join(`
`);break}case"unknown":o="Unknown",y=s?r(s):"";break;default:o=`Custom (${d.recordType})`,y=s?r(s):""}return d.id&&p.push(`id ${d.id}`),{type:o,value:y,extra:p.join(" \xB7 ")}}function M(){e("#nfcReadsCard").hidden=h.length===0;const d=e("#nfcReads");d.innerHTML=h.map((s,o)=>`
        <div class="nfc-read">
          <div class="nfc-read-head">
            <strong>Tag ${h.length-o}</strong>
            <span class="muted">${s.at.toLocaleTimeString()}</span>
          </div>
          <div class="out-list">
            <div class="out-row"><span class="out-name">Serial number</span><span class="out-val">${PK.escapeHTML(s.serial)}</span>${s.serial?PK.copyButton():"<span></span>"}</div>
            ${s.records.length?s.records.map(y=>`
              <div class="out-row"><span class="out-name">${PK.escapeHTML(y.type)}${y.extra?`<br><small>${PK.escapeHTML(y.extra)}</small>`:""}</span>
              <span class="out-val nfc-val">${PK.escapeHTML(y.value)}</span>${y.value?PK.copyButton():"<span></span>"}</div>`).join(""):'<div class="out-row"><span class="out-name">Records</span><span class="out-val">No NDEF records (blank or unformatted tag)</span><span></span></div>'}
          </div>
        </div>`).join("");const t=h.flatMap(s=>[...s.serial?[s.serial]:[],...s.records.filter(o=>o.value).map(o=>o.value)]);d.querySelectorAll("[data-copy]").forEach((s,o)=>PK.setupCopy(s,()=>t[o]))}function g(d){const t=[];try{for(const s of d.message.records)t.push(f(s))}catch{}if(h.unshift({at:new Date,serial:d.serialNumber||"",records:t}),h.length=Math.min(h.length,20),navigator.vibrate)try{navigator.vibrate(40)}catch{}u("live","Scanning",`Read a tag with ${t.length} record${t.length===1?"":"s"}. Hold another tag to read it.`),M()}async function c(){if(k){x=new AbortController,m=new window.NDEFReader,m.onreading=g,m.onreadingerror=()=>u("live","Scanning","Couldn\u2019t read that tag. It may be locked, a type web pages can\u2019t read, or moved away too quickly.",!0),u("searching","Starting\u2026","Waiting for NFC permission.");try{await m.scan({signal:x.signal})}catch(d){x=null;const t={NotAllowedError:"NFC access was denied. Allow it for this site in Chrome\u2019s site settings, then tap Start.",NotSupportedError:"NFC is turned off or this phone has none. Turn on NFC in your phone\u2019s settings, then tap Start.",NotReadableError:"NFC is busy. Close other apps using it and tap Start again."}[d.name]||`Couldn\u2019t start NFC (${d.name||d.message}).`;u("error",d.name==="NotAllowedError"?"Permission denied":"NFC unavailable",t,!0);return}T.textContent="Stop",L.classList.replace("btn-primary","btn-ghost"),e("#nfcWait").hidden=!1,u("live","Scanning","Hold a tag against the back of your phone.")}}function i(){x&&(x.abort(),x=null,m&&(m.onreading=m.onreadingerror=null,m=null),T.textContent="Start",L.classList.replace("btn-ghost","btn-primary"),e("#nfcWait").hidden=!0,u("idle","Stopped","Tap Start to read more tags."))}e("#nfcClear").addEventListener("click",()=>{h.length=0,M()}),L.addEventListener("click",()=>x?i():c()),window.addEventListener("hashchange",()=>setTimeout(()=>{O.hidden&&x&&i()}))}}),PK.register({id:"percent",title:"Percentage Calculator",desc:"Percent of a number, percentage change, increases, discounts and more.",icon:"i-percent",category:"Calculate",keywords:"percent percentage calculator increase decrease change discount tip tax markup ratio",html:`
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
    </div>`,init(O){const e=h=>{const x=String(h).replace(/[\s,_%]/g,"");return x===""||!/^[-+]?(\d+\.?\d*|\.\d+)(e[-+]?\d+)?$/i.test(x)?NaN:Number(x)},L=h=>Number(h.toPrecision(12)),T=h=>{const x=Math.abs(h);return x!==0&&(x>=1e15||x<1e-6)?h.toExponential(6).replace(/\.?0+e/,"e"):h.toLocaleString("en-US",{maximumFractionDigits:8})},A=h=>String(L(h)),k={of:({a:h,b:x})=>{const m=L(h/100*x);return{value:m,text:T(m),note:`${T(h)}% of ${T(x)} is ${T(m)}.`}},ratio:({a:h,b:x})=>{if(x===0)return{error:"The whole can\u2019t be zero."};const m=L(h/x*100);return{value:m,text:`${T(m)}%`,copy:`${A(m)}%`,note:`${T(h)} out of ${T(x)}.`}},change:({a:h,b:x})=>{if(h===0)return{error:"Can\u2019t work out a percentage change from zero."};const m=L((x-h)/Math.abs(h)*100),u=L(x-h),r=m>0?"increase":m<0?"decrease":"no change";return{value:m,text:m===0?"0%":`${m>0?"+":"\u2212"}${T(Math.abs(m))}%`,copy:`${A(m)}%`,note:m===0?"The values are the same.":`A ${T(Math.abs(m))}% ${r}: ${u>0?"up":"down"} ${T(Math.abs(u))}.`,kind:m>0?"up":m<0?"down":""}},adjust:({a:h,b:x,op:m})=>{const u=L(x*h/100),r=L(x+m*u);return{value:r,text:T(r),note:`${m>0?"Adds":"Takes off"} ${T(Math.abs(u))} (${T(h)}% of ${T(x)}).`}},whole:({a:h,b:x})=>{if(x===0)return{error:"The percent can\u2019t be zero."};const m=L(h/x*100);return{value:m,text:T(m),note:`${T(h)} is ${T(x)}% of ${T(m)}.`}}};O.querySelectorAll(".pc-card").forEach(h=>{const x=k[h.dataset.calc],m=h.querySelector(".pc-out"),u=h.querySelector(".pc-note"),r=h.querySelector("[data-copy]"),l=[...h.querySelectorAll("[data-arg]")];let f="";PK.setupCopy(r,()=>f);function M(){const g={};let c=!1;for(const d of l){const t=d.tagName==="SELECT"?Number(d.value):e(d.value),s=d.tagName!=="SELECT"&&!d.value.trim();d.classList.toggle("invalid",!s&&!Number.isFinite(t)),Number.isFinite(t)||(c=!0),g[d.dataset.arg]=t}if(m.className="pc-out",r.disabled=!0,c){m.textContent="\u2014";const d=l.some(t=>t.classList.contains("invalid"));PK.setStatus(u,d?"Enter numbers only, like 12.5 or 1,200.":"",d);return}const i=x(g);if(i.error){m.textContent="\u2014",PK.setStatus(u,i.error,!0);return}m.textContent=i.text,i.kind&&m.classList.add(i.kind),f=i.copy||A(i.value),r.disabled=!1,PK.setStatus(u,i.note)}h.addEventListener("input",M),h.addEventListener("change",M),M()})}}),PK.register({id:"units",title:"Unit Converter",desc:"Convert length, weight, temperature, volume, speed, data and more.",icon:"i-ruler",category:"Calculate",keywords:"unit converter length distance weight mass temperature volume area speed time data storage pressure energy angle fuel metric imperial",html:`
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
    </div>`,init(O,e){const L=a=>({to:n=>n*a,from:n=>n/a}),T=[{id:"length",name:"Length",def:["m","ft"],units:[["nm","Nanometres",1e-9],["um","Micrometres (\xB5m)",1e-6],["mm","Millimetres",.001],["cm","Centimetres",.01],["m","Metres",1],["km","Kilometres",1e3],["in","Inches",.0254],["ft","Feet",.3048],["yd","Yards",.9144],["mi","Miles",1609.344],["nmi","Nautical miles",1852]]},{id:"mass",name:"Weight and mass",def:["kg","lb"],units:[["mg","Milligrams",1e-6],["g","Grams",.001],["kg","Kilograms",1],["t","Tonnes",1e3],["oz","Ounces",.028349523125],["lb","Pounds",.45359237],["st","Stone",6.35029318],["ust","US tons",907.18474],["ukt","UK (long) tons",1016.0469088]]},{id:"temp",name:"Temperature",def:["c","f"],units:[["c","Celsius (\xB0C)",{to:a=>a,from:a=>a}],["f","Fahrenheit (\xB0F)",{to:a=>(a-32)*5/9,from:a=>a*9/5+32}],["k","Kelvin (K)",{to:a=>a-273.15,from:a=>a+273.15}]]},{id:"volume",name:"Volume",def:["l","usgal"],units:[["ml","Millilitres",.001],["l","Litres",1],["m3","Cubic metres",1e3],["cm3","Cubic centimetres",.001],["in3","Cubic inches",.016387064],["ft3","Cubic feet",28.316846592],["tsp","Teaspoons (US)",.00492892159375],["tbsp","Tablespoons (US)",.01478676478125],["usfloz","Fluid ounces (US)",.0295735295625],["cup","Cups (US)",.2365882365],["uspt","Pints (US)",.473176473],["usqt","Quarts (US)",.946352946],["usgal","Gallons (US)",3.785411784],["ukfloz","Fluid ounces (UK)",.0284130625],["ukpt","Pints (UK)",.56826125],["ukgal","Gallons (UK)",4.54609]]},{id:"area",name:"Area",def:["m2","ft2"],units:[["mm2","Square millimetres",1e-6],["cm2","Square centimetres",1e-4],["m2","Square metres",1],["ha","Hectares",1e4],["km2","Square kilometres",1e6],["in2","Square inches",64516e-8],["ft2","Square feet",.09290304],["yd2","Square yards",.83612736],["ac","Acres",4046.8564224],["mi2","Square miles",2589988110336e-6]]},{id:"speed",name:"Speed",def:["kmh","mph"],units:[["ms","Metres per second",1],["kmh","Kilometres per hour",.2777777777777778],["mph","Miles per hour",.44704],["kn","Knots",.5144444444444445],["fts","Feet per second",.3048]]},{id:"time",name:"Time",def:["h","min"],units:[["ns","Nanoseconds",1e-9],["us","Microseconds (\xB5s)",1e-6],["ms","Milliseconds",.001],["s","Seconds",1],["min","Minutes",60],["h","Hours",3600],["d","Days",86400],["wk","Weeks",604800],["mo","Months (average)",2629746],["yr","Years (average)",31556952]]},{id:"data",name:"Digital storage",def:["gb","gib"],units:[["bit","Bits",.125],["b","Bytes",1],["kb","Kilobytes (kB, 1000)",1e3],["mb","Megabytes (MB)",1e6],["gb","Gigabytes (GB)",1e9],["tb","Terabytes (TB)",1e12],["kib","Kibibytes (KiB, 1024)",1024],["mib","Mebibytes (MiB)",1048576],["gib","Gibibytes (GiB)",1073741824],["tib","Tebibytes (TiB)",1099511627776],["kbit","Kilobits",125],["mbit","Megabits",125e3],["gbit","Gigabits",125e6]]},{id:"pressure",name:"Pressure",def:["bar","psi"],units:[["pa","Pascals",1],["kpa","Kilopascals",1e3],["hpa","Hectopascals (mbar)",100],["bar","Bar",1e5],["psi","Pounds per sq inch (psi)",6894.757293168361],["atm","Atmospheres",101325],["mmhg","Millimetres of mercury",133.322387415],["inhg","Inches of mercury",3386.389]]},{id:"energy",name:"Energy",def:["kcal","kj"],units:[["j","Joules",1],["kj","Kilojoules",1e3],["cal","Calories",4.184],["kcal","Kilocalories (food Calories)",4184],["wh","Watt-hours",3600],["kwh","Kilowatt-hours",36e5],["btu","BTU",1055.05585262],["ev","Electronvolts",1602176634e-28]]},{id:"angle",name:"Angle",def:["deg","rad"],units:[["deg","Degrees",1],["rad","Radians",180/Math.PI],["grad","Gradians",.9],["turn","Turns",360],["arcmin","Arcminutes",.016666666666666666],["arcsec","Arcseconds",.0002777777777777778]]},{id:"fuel",name:"Fuel economy",def:["l100","usmpg"],units:[["kml","Kilometres per litre",1],["l100","Litres per 100 km",{to:a=>100/a,from:a=>100/a}],["usmpg","Miles per gallon (US)",.425143707430272],["ukmpg","Miles per gallon (UK)",.3540061899346471]]}];T.forEach(a=>{a.units=a.units.map(([n,S,C])=>({id:n,name:S,...typeof C=="number"?L(C):C}))});const A=e("#unCat"),k=e("#unFrom"),h=e("#unTo"),x=e("#unFromVal"),m=e("#unToVal"),u=e("#unStatus");A.innerHTML=T.map(a=>`<option value="${a.id}">${a.name}</option>`).join("");const r=a=>{const n=String(a).replace(/[\s,_]/g,"");return n===""||!/^[-+]?(\d+\.?\d*|\.\d+)(e[-+]?\d+)?$/i.test(n)?NaN:Number(n)},l=a=>Number(a.toPrecision(12)),f=a=>{const n=Math.abs(a);return n!==0&&(n>=1e15||n<1e-6)?a.toExponential(6).replace(/\.?0+e/,"e"):a.toLocaleString("en-US",{maximumFractionDigits:12})},M=a=>String(l(a)),g=()=>T.find(a=>a.id===A.value),c=a=>g().units.find(n=>n.id===a),i={length:{nm:"nm",um:"\xB5m",mm:"mm",cm:"cm",m:"m",km:"km",in:"in",ft:"ft",yd:"yd",mi:"mi",nmi:"nmi"},mass:{mg:"mg",g:"g",kg:"kg",t:"t",oz:"oz",lb:"lb",st:"st",ust:"US tons",ukt:"UK tons"},temp:{c:"\xB0C",f:"\xB0F",k:"K"},volume:{ml:"mL",l:"L",m3:"m\xB3",cm3:"cm\xB3",in3:"in\xB3",ft3:"ft\xB3",tsp:"tsp",tbsp:"tbsp",usfloz:"US fl oz",cup:"cups",uspt:"US pt",usqt:"US qt",usgal:"US gal",ukfloz:"UK fl oz",ukpt:"UK pt",ukgal:"UK gal"},area:{mm2:"mm\xB2",cm2:"cm\xB2",m2:"m\xB2",ha:"ha",km2:"km\xB2",in2:"in\xB2",ft2:"ft\xB2",yd2:"yd\xB2",ac:"acres",mi2:"mi\xB2"},speed:{ms:"m/s",kmh:"km/h",mph:"mph",kn:"kn",fts:"ft/s"},time:{ns:"ns",us:"\xB5s",ms:"ms",s:"s",min:"min",h:"h",d:"days",wk:"weeks",mo:"months",yr:"years"},data:{bit:"bits",b:"B",kb:"kB",mb:"MB",gb:"GB",tb:"TB",kib:"KiB",mib:"MiB",gib:"GiB",tib:"TiB",kbit:"kbit",mbit:"Mbit",gbit:"Gbit"},pressure:{pa:"Pa",kpa:"kPa",hpa:"hPa",bar:"bar",psi:"psi",atm:"atm",mmhg:"mmHg",inhg:"inHg"},energy:{j:"J",kj:"kJ",cal:"cal",kcal:"kcal",wh:"Wh",kwh:"kWh",btu:"BTU",ev:"eV"},angle:{deg:"\xB0",rad:"rad",grad:"grad",turn:"turns",arcmin:"\u2032",arcsec:"\u2033"},fuel:{kml:"km/L",l100:"L/100 km",usmpg:"mpg (US)",ukmpg:"mpg (UK)"}},d=a=>(i[g().id]||{})[a.id]||a.name.toLowerCase();function t(a){const n=g().units.map(S=>`<option value="${S.id}">${S.name}</option>`).join("");k.innerHTML=n,h.innerHTML=n,[k.value,h.value]=a||g().def}function s(a,n,S){const C=c(S).from(c(n).to(a));return Number.isFinite(C)?l(C):NaN}let o="";function y(a="from"){const[n,S,C,b]=a==="from"?[x,m,k.value,h.value]:[m,x,h.value,k.value];n.classList.remove("invalid"),S.classList.remove("invalid");const D=r(n.value),q=O.querySelector(".un-sum [data-copy]");if(!n.value.trim()||!Number.isFinite(D)){S.value="",e("#unSum").textContent="",q.disabled=!0,n.value.trim()&&n.classList.add("invalid"),PK.setStatus(u,n.value.trim()?"Enter a number, like 12.5 or 1,200.":"",!!n.value.trim()),v(NaN);return}const j=s(D,C,b);S.value=Number.isFinite(j)?M(j):"";const W=r(x.value),$=r(m.value),z=c(k.value),J=c(h.value);if(Number.isFinite(W)&&Number.isFinite($)){o=`${f(W)} ${d(z)} = ${f($)} ${d(J)}`,e("#unSum").textContent=o,q.disabled=!1;const Z=s(1,k.value,h.value),ne=g().id==="temp"&&W<-273.15&&k.value==="c"?"That\u2019s below absolute zero.":g().id==="temp"||g().id==="fuel"||!Number.isFinite(Z)||W===1?"":`1 ${d(z)} = ${f(Z)} ${d(J)}`;PK.setStatus(u,ne)}else e("#unSum").textContent="",q.disabled=!0,PK.setStatus(u,g().id==="fuel"?"Zero can\u2019t be converted between these fuel units.":"",g().id==="fuel");v(W)}let p=[];function v(a){const n=g();e("#unAllTitle").textContent=Number.isFinite(a)?`${f(a)} ${d(c(k.value))} in every unit`:"All units",p=n.units.map(S=>Number.isFinite(a)?s(a,k.value,S.id):NaN),e("#unAll").innerHTML=n.units.map((S,C)=>`<div class="out-row${S.id===k.value?" un-current":""}"><span class="out-name">${S.name}</span><span class="out-val">${Number.isFinite(p[C])?f(p[C]):""}</span>${PK.copyButton()}</div>`).join(""),e("#unAll").querySelectorAll("[data-copy]").forEach((S,C)=>{S.disabled=!Number.isFinite(p[C]),PK.setupCopy(S,()=>M(p[C]))})}PK.setupCopy(O.querySelector(".un-sum [data-copy]"),()=>o),A.addEventListener("change",()=>{t(),A.value==="temp"&&x.value.trim()==="1"&&(x.value="20"),y("from")}),k.addEventListener("change",()=>y("from")),h.addEventListener("change",()=>y("from")),x.addEventListener("input",()=>y("from")),m.addEventListener("input",()=>y("to")),e("#unSwap").addEventListener("click",()=>{[k.value,h.value]=[h.value,k.value],x.value=m.value||x.value,y("from")}),t(),y("from")}}),PK.register({id:"encrypt",title:"Encrypt / Decrypt",desc:"Encrypt and decrypt text with AES or classic ciphers, using your own password or key.",icon:"i-encrypt",category:"Security",keywords:"encrypt decrypt encryption decryption cipher aes gcm cbc ctr password key pbkdf2 caesar vigenere xor secret",html:`
    <div class="segmented" role="radiogroup" aria-label="Mode">
      <label><input type="radio" name="encMode" value="enc" checked><span>Encrypt</span></label>
      <label><input type="radio" name="encMode" value="dec"><span>Decrypt</span></label>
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
        <div class="field">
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
      <textarea id="encIn" spellcheck="false" placeholder="Type or paste text\u2026"></textarea>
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
        </div>
      </div>
      <output id="encOut" class="mono enc-out"></output>
      <p class="status" id="encStatus">Everything happens on this device. Your text, password and key are never sent anywhere.</p>
    </div>

    <div class="card">
      <div class="card-title">Good to know</div>
      <ul class="tip-list muted">
        <li><strong>AES-GCM</strong> is the best choice: it also detects a wrong key or changed data. CBC and CTR only hide the text, and CTR can\u2019t tell when the key is wrong.</li>
        <li>With a password, the key is made with PBKDF2-SHA256 (600,000 rounds) and a random salt, so the same text encrypts differently every time.</li>
        <li>The bundled output holds everything needed to decrypt except the password or key, including which algorithm was used.</li>
        <li>There\u2019s no way to recover data if you lose the password or key.</li>
      </ul>
    </div>`,init(O,e){const L=new TextEncoder,T={gcm:1,cbc:2,ctr:3},A={1:"gcm",2:"cbc",3:"ctr"},k={gcm:"AES-GCM",cbc:"AES-CBC",ctr:"AES-CTR"},h={gcm:12,cbc:16,ctr:16},x=6e5,m=1e7,u=1,r=e("#encOut"),l=e("#encStatus"),f=O.querySelector(".result [data-copy]"),M=e("#encRawField [data-copy]");let g="";PK.setupCopy(f,()=>g),PK.setupCopy(M,()=>e("#encRaw").value.trim()),f.disabled=!0;const c=w=>O.querySelector(`input[name="${w}"]:checked`).value,i=()=>c("encMode"),d=()=>e("#encAlg").value,t=()=>/^(gcm|cbc|ctr)-/.test(d()),s=(w=d())=>{const[E,F]=w.split("-");return{m:E,bytes:Number(F)/8}},o=w=>Array.from(w,E=>E.toString(16).padStart(2,"0")).join(""),y=w=>{const E=w.replace(/\s+/g,"").replace(/^0x/i,"");if(!E||E.length%2||/[^0-9a-f]/i.test(E))return null;const F=new Uint8Array(E.length/2);for(let _=0;_<F.length;_++)F[_]=parseInt(E.substr(_*2,2),16);return F},p=w=>{let E="";for(let F=0;F<w.length;F+=32768)E+=String.fromCharCode.apply(null,w.subarray(F,F+32768));return btoa(E)},v=w=>{let E=w.replace(/\s+/g,"").replace(/-/g,"+").replace(/_/g,"/");if(!E||/[^A-Za-z0-9+/=]/.test(E)||(E=E.replace(/=+$/,""),E.length%4===1))return null;E+="=".repeat((4-E.length%4)%4);try{const F=atob(E),_=new Uint8Array(F.length);for(let H=0;H<F.length;H++)_[H]=F.charCodeAt(H);return _}catch{return null}},a=w=>c("encEnc")==="hex"?o(w):p(w),n=w=>{const E=c("encEnc")==="hex"?[y,v]:[v,y];for(const F of E){const _=F(w);if(_&&_.length)return _}return null},S=w=>crypto.getRandomValues(new Uint8Array(w)),C=(...w)=>{const E=new Uint8Array(w.reduce((_,H)=>_+H.length,0));let F=0;for(const _ of w)E.set(_,F),F+=_.length;return E},b=w=>{try{return{text:new TextDecoder("utf-8",{fatal:!0}).decode(w),ok:!0}}catch{return{text:o(w),ok:!1}}};async function D(w,E,F,_,H){const V=await crypto.subtle.importKey("raw",L.encode(w),"PBKDF2",!1,["deriveKey"]);return crypto.subtle.deriveKey({name:"PBKDF2",hash:"SHA-256",salt:E,iterations:F},V,{name:k[_],length:H*8},!1,["encrypt","decrypt"])}const q=(w,E)=>crypto.subtle.importKey("raw",w,{name:k[E]},!1,["encrypt","decrypt"]);function j(w,E,F){return w==="gcm"?{name:"AES-GCM",iv:E,...F?{additionalData:F}:{}}:w==="cbc"?{name:"AES-CBC",iv:E}:{name:"AES-CTR",counter:E,length:64}}async function W(w,E,F,_){if(c("encKeyType")==="pass"){const V=e("#encPass").value;return V?{key:await D(V,F,_,w,E)}:{error:"Enter a password.",field:e("#encPass")}}const H=y(e("#encRaw").value);return!H||H.length!==E?{error:`The key must be ${E*2} hex characters (${E*8} bits).`,field:e("#encRaw")}:{key:await q(H,w)}}function $(w,E,F,_,H){const V=[u,T[w],E,F?1:0];return F&&V.push(_>>>24&255,_>>>16&255,_>>>8&255,_&255,...H),new Uint8Array(V)}function z(w){if(w.length<4||w[0]!==u||!A[w[1]]||![16,32].includes(w[2])||w[3]>1)return null;const E=A[w[1]],F=w[2],_=w[3]===1;let H=4,V=0,Q=null;if(_){if(w.length<24)return null;V=(w[4]<<24>>>0)+(w[5]<<16)+(w[6]<<8)+w[7],Q=w.slice(8,24),H=24}const te=w.slice(0,H),ee=w.slice(H,H+h[E]),ae=w.slice(H+h[E]);return ee.length!==h[E]||!ae.length?null:{m:E,bytes:F,kdf:_,iterations:V,salt:Q,header:te,iv:ee,ct:ae}}const J=(w,E)=>`AES-${E*8}-${w.toUpperCase()}`;async function Z(w){const{m:E,bytes:F}=s(),_=c("encKeyType")==="pass",H=c("encFormat")==="raw";let V=x,Q=_?S(16):null,te=S(h[E]);if(H){const ce=e("#encIV").value.trim();if(ce&&(te=y(ce),!te||te.length!==h[E]))return K(`The IV must be ${h[E]*2} hex characters for ${E.toUpperCase()}.`,e("#encIV"));if(_){const de=e("#encSalt").value.trim();if(de&&(Q=y(de),!Q||Q.length<8))return K("The salt must be at least 16 hex characters.",e("#encSalt"));if(V=Number(e("#encIter").value),!Number.isInteger(V)||V<1e3||V>m)return K("Rounds must be a whole number from 1,000 to 10,000,000.",e("#encIter"))}}const ee=await W(E,F,Q,V);if(ee.error)return K(ee.error,ee.field);const ae=H?null:$(E,F,_,V,Q),le=new Uint8Array(await crypto.subtle.encrypt(j(E,te,ae),ee.key,L.encode(w)));if(H){e("#encIV").value=o(te),_&&(e("#encSalt").value=o(Q),e("#encIter").value=String(V));const ce=e("#encIV").dataset.typed==="1"&&E!=="cbc";return P(a(le),`${J(E,F)}. Keep the IV${_?", salt and rounds":""} from Advanced: you need ${_?"them":"it"} to decrypt.${ce?" Never reuse an IV with the same key in GCM or CTR mode.":""}`)}return P(a(C(ae,te,le)),`${J(E,F)}${_?`, key from your password (${x.toLocaleString("en-US")} rounds)`:", your raw key"}. ${le.length} bytes of ciphertext.`)}async function ne(w){const E=n(w);if(!E)return K("This isn\u2019t valid Base64 or hex.",e("#encIn"));let F,_,H,V,Q=null,te=null,ee=0,ae=c("encKeyType")==="pass";if(c("encFormat")==="bundle"){const pe=z(E);if(!pe)return K("This doesn\u2019t look like text encrypted by this tool. If it came from elsewhere, open Advanced and choose Separate IV.",e("#encIn"));if({m:F,bytes:_,iv:H,ct:V,header:Q,salt:te,iterations:ee}=pe,pe.kdf!==ae&&(ae=pe.kdf,O.querySelector(`input[name="encKeyType"][value="${ae?"pass":"raw"}"]`).checked=!0,G(),ae?!e("#encPass").value:!e("#encRaw").value.trim()))return K(`This was encrypted with ${ae?"a password":"a raw key"}. Enter it above, then tap Decrypt.`);if(ae&&(ee<1e3||ee>m))return K("The data asks for an unsafe number of PBKDF2 rounds, so it was not decrypted.");e("#encAlg").value=`${F}-${_*8}`,G(),F!=="gcm"&&(Q=null)}else{if({m:F,bytes:_}=s(),H=y(e("#encIV").value),!H||H.length!==h[F])return K(`Enter the IV in Advanced: ${h[F]*2} hex characters for ${F.toUpperCase()}.`,e("#encIV"));if(V=E,ae){if(te=y(e("#encSalt").value),!te)return K("Enter the salt (hex) in Advanced.",e("#encSalt"));if(ee=Number(e("#encIter").value),!Number.isInteger(ee)||ee<1||ee>m)return K("Enter the PBKDF2 rounds in Advanced.",e("#encIter"))}}const le=await W(F,_,te,ee);if(le.error)return K(le.error,le.field);let ce;try{ce=new Uint8Array(await crypto.subtle.decrypt(j(F,H,Q),le.key,V))}catch{return K(F==="gcm"?"Couldn\u2019t decrypt: wrong password or key, or the encrypted text was changed.":"Couldn\u2019t decrypt: wrong password or key, or damaged data.")}const de=b(ce),he=`${J(F,_)}${ae?", password":", raw key"}`;return de.ok?P(de.text,`Decrypted with ${he}.`):P(de.text,F==="ctr"?`Decrypted (${he}), but the result isn\u2019t text, so it\u2019s shown as hex. CTR can\u2019t detect a wrong key: check your password or key.`:`Decrypted (${he}). The result isn\u2019t UTF-8 text, so it\u2019s shown as hex.`,!0)}function ie(w,E){return w.replace(/[a-z]/gi,F=>{const _=F<="Z"?65:97;return String.fromCharCode(((F.charCodeAt(0)-_+E)%26+26)%26+_)})}function oe(w,E,F){const _=E.toUpperCase().replace(/[^A-Z]/g,"");let H=0;return w.replace(/[a-z]/gi,V=>{const Q=V<="Z"?65:97,te=(_.charCodeAt(H++%_.length)-65)*F;return String.fromCharCode(((V.charCodeAt(0)-Q+te)%26+26)%26+Q)})}const se=(w,E)=>w.map((F,_)=>F^E[_%E.length]);function B(w){const E=d(),F=i()==="dec",_=e("#encClassic"),H=_.value;if(E==="caesar"){const ee=Number(H.trim());return/^-?\d+$/.test(H.trim())?P(ie(w,F?-ee:ee),`Shifted letters by ${F?-ee:ee}. Anyone can undo this by trying all 25 shifts.`):K("Enter a whole number to shift by, like 3.",_)}if(E==="vigenere")return/[a-z]/i.test(H)?P(oe(w,H,F?-1:1),"Only letters change; spaces, digits and punctuation stay as they are."):K("Enter a key word made of letters.",_);if(!H)return K("Enter a key.",_);const V=L.encode(H);if(!F)return P(a(se(L.encode(w),V)),`XOR with a ${V.length}-byte repeating key. Easy to break; use AES for real secrets.`);const Q=n(w);if(!Q)return K("XOR output is Base64 or hex. This isn\u2019t valid Base64 or hex.",e("#encIn"));const te=b(se(Q,V));return P(te.text,te.ok?"Decrypted with XOR.":"The result isn\u2019t text, so it\u2019s shown as hex. Check the key.",!te.ok)}function K(w,E){return E&&E.classList.add("invalid"),g="",r.textContent="",f.disabled=!0,e("#encFlip").disabled=!0,PK.setStatus(l,w,!0),!1}function P(w,E,F=!1){return g=w,r.textContent=w,f.disabled=!1,e("#encFlip").disabled=!1,PK.setStatus(l,E,!1),l.classList.toggle("enc-warn",F),!0}let I=!1;async function R(){if(I)return;O.querySelectorAll(".invalid").forEach(F=>F.classList.remove("invalid")),l.classList.remove("enc-warn");const w=e("#encIn").value;if(!w){K(i()==="enc"?"Type some text to encrypt.":"Paste the encrypted text.",e("#encIn"));return}if(!t()){B(w);return}if(!(window.crypto&&crypto.subtle)){K("AES needs a secure (https) connection, where your browser\u2019s Web Crypto is available.");return}I=!0;const E=e("#encGo");E.disabled=!0,PK.setStatus(l,c("encKeyType")==="pass"?"Working\u2026 (making the key from your password takes a moment)":"Working\u2026");try{await(i()==="enc"?Z(w):ne(w.trim()))}catch(F){K(`Something went wrong: ${F.message||F.name}`)}finally{I=!1,E.disabled=!1}}function G(){const w=i()==="enc",E=t(),F=d(),_=c("encKeyType")==="pass",H=c("encFormat")==="raw";O.querySelectorAll(".enc-aes-only").forEach(ae=>{ae.hidden=!E}),e("#encPassField").hidden=!E||!_,e("#encRawField").hidden=!E||_,e("#encClassicField").hidden=E,e("#encRawParams").hidden=!H,e("#encSaltRow").hidden=!_,e("#encGo").querySelector("span").textContent=w?"Encrypt":"Decrypt",e("#encInLabel").textContent=w?"Text to encrypt":"Encrypted text",e("#encIn").placeholder=w?"Type or paste text\u2026":"Paste the encrypted text\u2026",e("#encOutLabel").textContent=w?"Encrypted":"Decrypted";const V={gcm:"Recommended. Detects a wrong key and any change to the encrypted text.",cbc:"Hides the text but can\u2019t detect changes. Prefer GCM unless you need CBC to match another system.",ctr:"Hides the text but can\u2019t detect changes or a wrong key. Prefer GCM unless you need CTR.",caesar:"Not secure. Shifts each letter along the alphabet.",vigenere:"Not secure. Shifts each letter by the matching letter of a key word.",xor:"Not secure with a short key. Output is Base64 or hex."},Q=E?s().m:F,te=e("#encAlgNote");if(PK.setStatus(te,V[Q]),te.classList.toggle("enc-warn",!E),E){const{m:ae,bytes:le}=s();e("#encRaw").placeholder=`${le*2} hex characters`;const ce=e("#encRaw").value.replace(/\s+/g,"");e("#encRawHint").textContent=ce?`${ce.length} / ${le*2}`:`${le*8}-bit`,e("#encIVHint").textContent=`${h[ae]*2} hex chars`,e("#encFormatNote").textContent=H?`For working with other tools: the ciphertext alone, with the IV${_?", salt and rounds":""} kept separately. ${w?"Leave the IV empty to make a random one.":""}`:`Recommended: one piece of text holding the algorithm, ${_?"salt, ":""}IV and ciphertext.${w?"":" The algorithm is read from it."}`}else{const ae={caesar:["Shift (1\u201325)","3"],vigenere:["Key word","LEMON"],xor:["Key","any text"]};e("#encClassicLabel").textContent=ae[F][0],e("#encClassic").placeholder=ae[F][1],e("#encClassic").inputMode=F==="caesar"?"numeric":"text"}const ee=e("#encPass").value;e("#encPassHint").textContent=ee?ee.length<8?"too short":ee.length<12?"okay":"good length":""}O.addEventListener("change",w=>{w.target.name==="encMode"&&(g="",r.textContent="",f.disabled=!0,e("#encFlip").disabled=!0,PK.setStatus(l,"Everything happens on this device. Your text, password and key are never sent anywhere.")),G()}),O.addEventListener("input",w=>{w.target.classList.remove("invalid"),w.target.id==="encIV"&&(w.target.dataset.typed=w.target.value.trim()?"1":""),["encPass","encRaw"].includes(w.target.id)&&G()}),e("#encPassShow").addEventListener("click",w=>{const E=e("#encPass").type==="password";e("#encPass").type=E?"text":"password",w.currentTarget.textContent=E?"Hide":"Show",w.currentTarget.setAttribute("aria-pressed",String(E))}),e("#encGen").addEventListener("click",()=>{e("#encRaw").value=o(S(s().bytes)),e("#encRaw").classList.remove("invalid"),G(),PK.setStatus(l,"Made a random key. Copy it and keep it safe: you need it to decrypt.")}),e("#encGo").addEventListener("click",R),e("#encIn").addEventListener("keydown",w=>{w.key==="Enter"&&(w.ctrlKey||w.metaKey)&&(w.preventDefault(),R())}),e("#encClear").addEventListener("click",()=>{e("#encIn").value="",g="",r.textContent="",f.disabled=!0,e("#encFlip").disabled=!0,PK.setStatus(l,"Everything happens on this device. Your text, password and key are never sent anywhere.")}),e("#encFlip").addEventListener("click",()=>{if(!g)return;e("#encIn").value=g;const w=i()==="enc"?"dec":"enc";O.querySelector(`input[name="encMode"][value="${w}"]`).checked=!0,g="",r.textContent="",f.disabled=!0,e("#encFlip").disabled=!0,G(),PK.setStatus(l,`Ready to ${w==="dec"?"decrypt":"encrypt"}. Tap ${w==="dec"?"Decrypt":"Encrypt"}.`)}),G()}}),PK.register({id:"password",title:"Password Generator",desc:"Strong random passwords and memorable passphrases.",icon:"i-lock",category:"Security",keywords:"passphrase random secure secret",html:`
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
    </div>`,init(O,e){const L={upper:"ABCDEFGHIJKLMNOPQRSTUVWXYZ",lower:"abcdefghijklmnopqrstuvwxyz",digits:"0123456789",symbols:"!@#$%^&*()-_=+[]{};:,.?/~"},T=/[Il1O0o|]/g,A="able acid aged also area army away baby back ball band bank base bath bear beat bell belt best bike bird blue boat body bone book boot born boss bowl bread brick bring brush cake call calm camp card care cart case cash cave chair chalk cheek chess chief chin city clay clock cloud coal coast coat code coin cold cook cool copy cord corn crab crew crop crow cube cup curl dark dawn deal deer desk dial dice dish dock door dove draw dream dress drum duck dune dust eagle earth east echo edge eggs elbow elm ember fact fair farm fast fern field film fire fish five flag flame flat flute foam fog folk food foot fork fort fox frog fruit fuel game gate gear gift glad glass glow goat gold golf good grape grass green grid gulf hair hall hand harp hawk heat herb hill hint hive honey hood hook horn horse host hour house ice idea inch iron island ivy jade jam jazz jeep jelly jewel job joke juice jump jungle kale keen kettle key kick king kite knee knife knot lake lamp land lane leaf lemon lens light lily lime lion list lock loft log loop lunar maple map march mask meal melon metal mile milk mint mist moon moss moth mouse mud nail name navy neck nest net night noble north note nut oak oasis ocean olive onion opal orbit otter oven owl pace page paint palm panda paper park path peach pearl pen pepper piano pier pine pink pipe plum poem pond pony pool port pot quail queen quest quiet quilt rabbit radio rain ramp raven reef rice ridge ring river road robin rock roof room rope rose ruby sail salt sand scarf sea seal seed shell ship shoe silk silver sky sled snow soap sock sofa solar song soup spark spoon star steam stone storm sugar sun swan table tail tea tent tide tiger toast tool tower town toy train tree tulip tuna valley van vase velvet violet wagon wall wave wheat whale wind wing winter wolf wood wool yard yarn yoga zebra zero zinc".split(" "),k=e("#pwOutput"),h=e("#pwMeter"),x=e("#pwStrength"),m=e("#pwLength"),u=e("#phWords"),r=()=>O.querySelector('input[name="pwMode"]:checked').value,l=i=>i[PK.randomInt(i.length)];function f(){let i=["upper","lower","digits","symbols"].filter(o=>e("#pw"+o[0].toUpperCase()+o.slice(1)).checked).map(o=>L[o]);if(e("#pwAmbig").checked&&(i=i.map(o=>o.replace(T,""))),!i.length)return{text:"",bits:0,error:"Pick at least one character type."};const d=i.join(""),t=Number(m.value),s=i.map(l);for(;s.length<t;)s.push(l(d));for(let o=s.length-1;o>0;o--){const y=PK.randomInt(o+1);[s[o],s[y]]=[s[y],s[o]]}return{text:s.slice(0,t).join(""),bits:t*Math.log2(d.length)}}function M(){const i=Number(u.value),d=e("#phCap").checked,t=Array.from({length:i},()=>{const o=A[PK.randomInt(A.length)];return d?o[0].toUpperCase()+o.slice(1):o});let s=i*Math.log2(A.length);if(e("#phNum").checked){const o=PK.randomInt(t.length);t[o]+=PK.randomInt(100),s+=Math.log2(100)+Math.log2(i)}return{text:t.join(e("#phSep").value),bits:s}}function g(i){return i<40?["Weak","var(--danger)",25]:i<60?["Fair","var(--brass)",50]:i<80?["Strong","var(--success)",75]:["Very strong","var(--success)",100]}function c(){const i=r()==="password";e("#pwOptions").hidden=!i,e("#phOptions").hidden=i,e("#pwLengthVal").textContent=m.value,e("#phWordsVal").textContent=u.value;const d=i?f():M();if(k.textContent=d.text,d.error){PK.setStatus(x,d.error,!0),h.style.width="0";return}const[t,s,o]=g(d.bits);h.style.width=o+"%",h.style.background=s,PK.setStatus(x,`${t} \xB7 about ${Math.round(d.bits)} bits of randomness`)}O.querySelectorAll("input, select").forEach(i=>i.addEventListener("input",c)),e("#pwRegen").addEventListener("click",c),PK.setupCopy(e("[data-copy]"),()=>k.textContent),c()}}),PK.register({id:"uuid",title:"UUID Generator",desc:"Random (v4) or time-ordered (v7) unique IDs, one or many at a time.",icon:"i-dice",category:"Generate",keywords:"guid unique id identifier random",html:`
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
    </div>`,init(O,e){const L=e("#uuidOutput"),T=e("#uuidCount"),A=l=>[...l].map(f=>f.toString(16).padStart(2,"0")).join("");function k(){if(crypto.randomUUID)return crypto.randomUUID();const l=crypto.getRandomValues(new Uint8Array(16));return l[6]=l[6]&15|64,l[8]=l[8]&63|128,u(l)}let h=0,x=0;function m(){const l=crypto.getRandomValues(new Uint8Array(16));let f=Date.now();f<=h?(f=h,x++):x=0,h=f;for(let M=5;M>=0;M--)l[M]=f%256,f=Math.floor(f/256);return l[6]=112|x>>8&15,l[7]=x&255,l[8]=l[8]&63|128,u(l)}function u(l){const f=A(l);return`${f.slice(0,8)}-${f.slice(8,12)}-${f.slice(12,16)}-${f.slice(16,20)}-${f.slice(20)}`}function r(){const l=Math.min(500,Math.max(1,Math.floor(Number(T.value))||1)),f=O.querySelector('input[name="uuidVer"]:checked').value,M=Array.from({length:l},()=>{let g=f==="7"?m():k();return e("#uuidNoDash").checked&&(g=g.replace(/-/g,"")),e("#uuidUpper").checked&&(g=g.toUpperCase()),e("#uuidBraces").checked&&(g=`{${g}}`),g});L.textContent=M.join(`
`),e("#uuidLabel").textContent=l===1?"UUID":`${l} UUIDs`}O.querySelectorAll("input").forEach(l=>l.addEventListener("input",r)),e("#uuidRegen").addEventListener("click",r),PK.setupCopy(e("[data-copy]"),()=>L.textContent),r()}}),PK.register({id:"qr",title:"QR Code Maker",desc:"Turn text or a link into a QR code you can download.",icon:"i-qr",category:"Generate",keywords:"qrcode barcode scan link",html:`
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
    </div>`,init(O,e){qrcode.stringToBytes=qrcode.stringToBytesFuncs["UTF-8"];const L=e("#qrInput"),T=e("#qrCanvas"),A=e("#qrStatus"),k=[e("#qrPng"),e("#qrSvg")],h=4;let x=null;function m(){const r=L.value;if(x=null,!r){T.hidden=!0,k.forEach(f=>{f.disabled=!0}),PK.setStatus(A,"Type something to make a QR code.");return}try{const f=qrcode(0,e("#qrEcc").value);f.addData(r),f.make(),x=f}catch{T.hidden=!0,k.forEach(f=>{f.disabled=!0}),PK.setStatus(A,"Too much text for a QR code. Shorten it or lower the error correction.",!0);return}u(T,8),T.hidden=!1,k.forEach(f=>{f.disabled=!1});const l=x.getModuleCount();PK.setStatus(A,`${l}\xD7${l} modules \xB7 ${new TextEncoder().encode(r).length} bytes`)}function u(r,l){const f=x.getModuleCount(),M=(f+h*2)*l;r.width=r.height=M;const g=r.getContext("2d");g.fillStyle="#fff",g.fillRect(0,0,M,M),g.fillStyle="#000";for(let c=0;c<f;c++)for(let i=0;i<f;i++)x.isDark(c,i)&&g.fillRect((i+h)*l,(c+h)*l,l,l)}e("#qrPng").addEventListener("click",()=>{if(!x)return;const r=Number(e("#qrSize").value),l=Math.max(1,Math.round(r/(x.getModuleCount()+h*2))),f=document.createElement("canvas");u(f,l),PK.download("qrcode.png",f.toDataURL("image/png"))}),e("#qrSvg").addEventListener("click",()=>{if(!x)return;const r=x.createSvgTag({cellSize:8,margin:h*8,scalable:!0});PK.download("qrcode.svg","data:image/svg+xml;charset=utf-8,"+encodeURIComponent(r))}),L.addEventListener("input",PK.debounce(m,120)),e("#qrEcc").addEventListener("change",m),m()}}),PK.register({id:"diff",title:"Text Diff",desc:"Compare two texts and highlight what changed.",icon:"i-diff",category:"Text",keywords:"compare difference changes merge",wide:!0,html:`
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
    </div>`,init(O,e){const L=e("#diffA"),T=e("#diffB"),A=e("#diffOutput"),k=e("#diffStatus"),h=e("#diffSummary"),x=4e6,m=PK.escapeHTML;function u(f,M){let g=0;for(;g<f.length&&g<M.length&&f[g]===M[g];)g++;let c=f.length,i=M.length;for(;c>g&&i>g&&f[c-1]===M[i-1];)c--,i--;const d=f.slice(g,c),t=M.slice(g,i),s=d.length,o=t.length;if((s+1)*(o+1)>x)return null;const y=Array.from({length:s+1},()=>new Uint32Array(o+1));for(let n=s-1;n>=0;n--)for(let S=o-1;S>=0;S--)y[n][S]=d[n]===t[S]?y[n+1][S+1]+1:Math.max(y[n+1][S],y[n][S+1]);const p=f.slice(0,g).map(n=>({type:"=",value:n}));let v=0,a=0;for(;v<s&&a<o;)d[v]===t[a]?(p.push({type:"=",value:d[v]}),v++,a++):y[v+1][a]>=y[v][a+1]?p.push({type:"-",value:d[v++]}):p.push({type:"+",value:t[a++]});for(;v<s;)p.push({type:"-",value:d[v++]});for(;a<o;)p.push({type:"+",value:t[a++]});return f.slice(c).forEach(n=>p.push({type:"=",value:n})),p}function r(){const f=O.querySelector('input[name="diffMode"]:checked').value==="line",M=t=>f?t.split(`
`):t.split(/(\s+)/).filter(s=>s!==""),g=u(M(L.value),M(T.value));if(!g){A.innerHTML="",h.textContent="",PK.setStatus(k,"These texts are too large to compare here. Try comparing by lines, or smaller pieces.",!0);return}const c=g.filter(t=>t.type==="+"&&t.value.trim()).length,i=g.filter(t=>t.type==="-"&&t.value.trim()).length,d=f?"line":"word";h.innerHTML=`<span class="badge ok">+${c}</span> <span class="badge bad">\u2212${i}</span>`,f?A.innerHTML=g.map(t=>{const s=t.type==="+"?"ins":t.type==="-"?"del":"",o=t.type==="="?" ":t.type==="+"?"+":"\u2212";return`<div class="diff-line ${s}"><span class="diff-sign">${o}</span>${m(t.value)||" "}</div>`}).join(""):A.innerHTML=g.map(t=>t.type==="="?m(t.value):`<${t.type==="+"?"ins":"del"}>${m(t.value)}</${t.type==="+"?"ins":"del"}>`).join(""),PK.setStatus(k,c||i?`${c} ${d}${c===1?"":"s"} added, ${i} removed`:"The texts are identical.")}const l=PK.debounce(r,200);L.addEventListener("input",l),T.addEventListener("input",l),O.querySelectorAll('input[name="diffMode"]').forEach(f=>f.addEventListener("change",r)),r()}}),PK.register({id:"wordcount",title:"Word Counter",desc:"Words, characters, sentences and reading time.",icon:"i-doc",category:"Text",keywords:"count characters letters length reading time",html:`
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
    </div>`,init(O,e){const L=e("#wcInput"),T=[["words","Words"],["chars","Characters"],["noSpace","Without spaces"],["sentences","Sentences"],["paragraphs","Paragraphs"],["lines","Lines"],["read","Reading time"],["speak","Speaking time"]];e("#wcStats").innerHTML=T.map(([r,l])=>`<div class="stat"><div class="stat-v" data-stat="${r}">0</div><div class="stat-l">${l}</div></div>`).join("");const A=new Set("the a an and or but of to in on at for with is it this that be as are was by from".split(" ")),k=window.Intl&&Intl.Segmenter?new Intl.Segmenter(void 0,{granularity:"word"}):null,h=window.Intl&&Intl.Segmenter?new Intl.Segmenter(void 0,{granularity:"grapheme"}):null;function x(r){return k?[...k.segment(r)].filter(l=>l.isWordLike).map(l=>l.segment):r.match(/[\p{L}\p{N}'’-]+/gu)||[]}function m(r,l){const f=Math.round(r/l*60);return f?f<60?`${f} s`:`${Math.floor(f/60)} min ${f%60?f%60+" s":""}`.trim():"0 s"}function u(){const r=L.value,l=x(r),f=h?[...h.segment(r)].length:[...r].length,M={words:l.length,chars:f,noSpace:f-(r.match(/\s/g)||[]).length,sentences:r.trim()?(r.match(/[^.!?…]+[.!?…]+(\s|$)|[^.!?…]+$/g)||[]).filter(i=>i.trim()).length:0,paragraphs:r.split(/\n\s*\n/).filter(i=>i.trim()).length,lines:r?r.split(`
`).length:0,read:m(l.length,238),speak:m(l.length,150)};for(const[i]of T)O.querySelector(`[data-stat="${i}"]`).textContent=typeof M[i]=="number"?M[i].toLocaleString():M[i];const g=new Map;l.forEach(i=>{const d=i.toLowerCase();d.length>2&&!A.has(d)&&g.set(d,(g.get(d)||0)+1)});const c=[...g].sort((i,d)=>d[1]-i[1]).slice(0,5).filter(([,i])=>i>1);e("#wcTopCard").hidden=!c.length,e("#wcTop").innerHTML=c.map(([i,d])=>`<tr><th>${PK.escapeHTML(i)}</th><td>${d}\xD7</td></tr>`).join("")}L.addEventListener("input",u),u()}}),PK.register({id:"json",title:"JSON Formatter",desc:"Pretty-print, minify and validate JSON, with clear error locations.",icon:"i-braces",category:"Developer",keywords:"beautify minify validate lint pretty print",wide:!0,html:`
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
    ${PK.resultCard("jsonOutput","Formatted")}`,init(O,e){const L=e("#jsonInput"),T=e("#jsonOutput"),A=e("#jsonOutputStatus");T.classList.add("pre","tall");const k=u=>Array.isArray(u)?u.map(k):u&&typeof u=="object"?Object.fromEntries(Object.keys(u).sort().map(r=>[r,k(u[r])])):u;function h(u){let r=0;const l=i=>{throw{pos:r,msg:r>=u.length?"Unexpected end of input":i}},f=()=>{for(;r<u.length&&` 	
\r`.includes(u[r]);)r++},M=i=>{u.startsWith(i,r)?r+=i.length:l("Unexpected character")};function g(){for(r++;r<u.length&&u[r]!=='"';){if(u[r]==="\\"){if(r++,u[r]==="u"){/^[0-9a-fA-F]{4}$/.test(u.substr(r+1,4))||l("Bad \\u escape"),r+=5;continue}'"\\/bfnrt'.includes(u[r])||l("Bad escape")}else u.charCodeAt(r)<32&&l("Unescaped control character in string");r++}r>=u.length&&l("Unterminated string"),r++}function c(){f();const i=u[r];if(i==="{"){if(r++,f(),u[r]==="}"){r++;return}for(;;){if(f(),u[r]!=='"'&&l('Expected a "quoted" key'),g(),f(),u[r]!==":"&&l('Expected ":"'),r++,c(),f(),u[r]===","){r++,f(),u[r]==="}"&&l("Trailing comma");continue}if(u[r]==="}"){r++;return}l('Expected "," or "}"')}}if(i==="["){if(r++,f(),u[r]==="]"){r++;return}for(;;){if(c(),f(),u[r]===","){r++,f(),u[r]==="]"&&l("Trailing comma");continue}if(u[r]==="]"){r++;return}l('Expected "," or "]"')}}if(i==='"')return g();if(i==="t")return M("true");if(i==="f")return M("false");if(i==="n")return M("null");const d=/^-?(0|[1-9]\d*)(\.\d+)?([eE][+-]?\d+)?/.exec(u.slice(r));if(d&&d[0]){r+=d[0].length;return}l(r>=u.length?"Unexpected end of input":"Unexpected character")}try{c(),f(),r<u.length&&l("Unexpected text after the JSON value")}catch(i){if(i.pos===void 0)throw i;const d=u.slice(0,i.pos).split(`
`),t=u[i.pos];return`${i.msg}${t?` "${t}"`:""} at line ${d.length}, column ${d[d.length-1].length+1}`}return null}function x(u){let r=0;return function l(f){if(f&&typeof f=="object")for(const M in f)r++,l(f[M])}(u),r}function m(){const u=L.value;if(L.classList.remove("invalid"),!u.trim()){T.textContent="",PK.setStatus(A,"");return}let r;try{r=JSON.parse(u)}catch(f){L.classList.add("invalid"),T.textContent="";const M=h(u);PK.setStatus(A,`Invalid JSON: ${M||f.message.replace(/^JSON\.parse: /,"")}`,!0);return}e("#jsonSort").checked&&(r=k(r));const l=e("#jsonIndent").value;T.textContent=JSON.stringify(r,null,l==="min"?0:l==="tab"?"	":Number(l)),e("#jsonOutputLabel").textContent=l==="min"?"Minified":"Formatted",PK.setStatus(A,`Valid JSON \xB7 ${x(r).toLocaleString()} values \xB7 ${T.textContent.length.toLocaleString()} characters`)}L.addEventListener("input",PK.debounce(m,120)),e("#jsonIndent").addEventListener("change",m),e("#jsonSort").addEventListener("change",m),PK.setupCopy(e("[data-copy]"),()=>T.textContent)}}),PK.register({id:"regex",title:"Regex Tester",desc:"Test regular expressions with live highlighting and capture groups.",icon:"i-regex",category:"Developer",keywords:"regular expression pattern match replace",wide:!0,html:`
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
    </div>`,init(O,e){const T=e("#reInput"),A=e("#reText"),k=e("#reReplace"),h=e("#reStatus"),x=e("#reHighlight"),m=e("#reList"),u=PK.escapeHTML,r=()=>[...O.querySelectorAll("#reFlags input:checked")].map(M=>M.value).join("");function l(){const M=A.value;T.classList.remove("invalid"),e("#reReplaceOut").hidden=!0;let g;try{g=new RegExp(T.value,r())}catch(s){T.classList.add("invalid"),PK.setStatus(h,s.message.replace(/^Invalid regular expression: /,""),!0),x.textContent=M,e("#reListCard").hidden=!0;return}const c=[];if(T.value){const s=new RegExp(g.source,g.flags.includes("g")?g.flags:g.flags+"g");for(const o of M.matchAll(s))if(c.push(o),!g.flags.includes("g")||c.length>=1e3)break}let i="",d=0;c.forEach((s,o)=>{i+=u(M.slice(d,s.index)),i+=`<mark class="m${o%2}">${u(s[0])||'<span class="re-empty"></span>'}</mark>`,d=s.index+s[0].length}),x.innerHTML=i+u(M.slice(d));const t=c.length>=1e3?" (showing the first 1000)":"";PK.setStatus(h,T.value?`${c.length} match${c.length===1?"":"es"}${t}`:"Type a pattern."),e("#reListCard").hidden=!c.length,m.innerHTML=c.slice(0,100).map((s,o)=>{const y=s.slice(1).map((v,a)=>`<tr><th>Group ${a+1}</th><td>${v===void 0?'<span class="muted">(no match)</span>':u(v)}</td></tr>`).join(""),p=s.groups?Object.entries(s.groups).map(([v,a])=>`<tr><th>${u(v)}</th><td>${a===void 0?'<span class="muted">(no match)</span>':u(a)}</td></tr>`).join(""):"";return`<div class="re-item"><div class="re-item-head"><span class="badge ok">#${o+1}</span> <code>${u(s[0])||"(empty)"}</code> <span class="muted">at index ${s.index}</span></div>${y||p?`<table class="kv">${y}${p}</table>`:""}</div>`}).join(""),k.value&&(e("#reReplaced").textContent=M.replace(g,k.value),e("#reReplaceOut").hidden=!1)}const f=PK.debounce(l,120);[T,A,k].forEach(M=>M.addEventListener("input",f)),O.querySelectorAll("#reFlags input").forEach(M=>M.addEventListener("change",l)),PK.setupCopy(e("[data-copy]"),()=>e("#reReplaced").textContent),l()}}),PK.register({id:"base64",title:"Base64 Encoder",desc:"Encode or decode text and files as Base64.",icon:"i-code",category:"Developer",keywords:"decode atob btoa",html:`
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
    ${PK.resultCard("b64Output","Base64")}`,init(O,e){const L=e("#b64Input"),T=e("#b64File"),A=e("#b64FileGroup"),k=e("#b64Output"),h=e("#b64OutputStatus"),x=e("#b64InputLabel"),m=e("#b64OutputLabel"),u=O.querySelectorAll('input[name="b64Mode"]'),r=PK.setupDropzone(T),l=()=>O.querySelector('input[name="b64Mode"]:checked').value;function f(i){let d="";for(let t=0;t<i.length;t+=32768)d+=String.fromCharCode.apply(null,i.subarray(t,t+32768));return btoa(d)}function M(i){let d=i.replace(/\s+/g,"").replace(/-/g,"+").replace(/_/g,"/");for(;d.length%4;)d+="=";const t=Uint8Array.from(atob(d),s=>s.charCodeAt(0));return new TextDecoder("utf-8",{fatal:!0}).decode(t)}function g(){const i=L.value;if(l()==="encode"){k.textContent=f(new TextEncoder().encode(i)),PK.setStatus(h,i?`Encoded text (${i.length} characters)`:"");return}if(!i.trim()){k.textContent="",PK.setStatus(h,"");return}try{k.textContent=M(i),PK.setStatus(h,"Decoded Base64")}catch(d){k.textContent="",PK.setStatus(h,d instanceof TypeError?"Decoded data is not valid UTF-8 text.":"Not valid Base64.",!0)}}function c(){const i=l()==="encode";x.textContent=i?"Text":"Base64",m.textContent=i?"Base64":"Text",L.placeholder=i?"Type or paste text\u2026":"Paste Base64\u2026",A.hidden=!i,r.clear(),g()}L.addEventListener("input",()=>{r.clear(),g()}),u.forEach(i=>i.addEventListener("change",c)),T.addEventListener("change",async()=>{const i=T.files[0];i&&(L.value="",k.textContent="Encoding\u2026",k.textContent=f(new Uint8Array(await i.arrayBuffer())),PK.setStatus(h,`Encoded file "${i.name}" (${PK.formatBytes(i.size)})`))}),PK.setupCopy(e("[data-copy]"),()=>k.textContent),c()}}),PK.register({id:"url",title:"URL Encoder",desc:"Percent-encode or decode text, and break a URL into its parts.",icon:"i-link",category:"Developer",keywords:"percent encode decode query string uri",html:`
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
    </div>`,init(O,e){const L=e("#urlInput"),T=e("#urlOutput"),A=e("#urlOutputStatus"),k=e("#urlWhole"),h=e("#urlPlus"),x=e("#urlPartsCard"),m=e("#urlParts"),u=()=>O.querySelector('input[name="urlMode"]:checked').value,r=PK.escapeHTML;function l(c){let i;try{i=new URL(c.trim())}catch{x.hidden=!0;return}if(!/^https?:|^ftp:|^wss?:/.test(i.protocol)){x.hidden=!0;return}const d=[["Protocol",i.protocol.replace(":","")],["Host",i.hostname],["Port",i.port||"(default)"],["Path",f(i.pathname)]];for(const[t,s]of i.searchParams)d.push([`Query: ${t}`,s]);i.hash&&d.push(["Fragment",f(i.hash.slice(1))]),m.innerHTML=d.map(([t,s])=>`<tr><th>${r(t)}</th><td>${r(s)||'<span class="muted">(empty)</span>'}</td></tr>`).join(""),x.hidden=!1}function f(c){try{return decodeURIComponent(c)}catch{return c}}function M(){const c=L.value;if(u()==="encode"){T.textContent=k.checked?encodeURI(c):encodeURIComponent(c),PK.setStatus(A,""),l(c);return}try{T.textContent=decodeURIComponent(h.checked?c.replace(/\+/g," "):c),PK.setStatus(A,""),l(T.textContent)}catch{T.textContent="",PK.setStatus(A,"Malformed percent-encoding (a % must be followed by two hex digits).",!0),x.hidden=!0}}function g(){const c=u()==="encode";e("#urlInputLabel").textContent=c?"Text":"Encoded text",e("#urlOutputLabel").textContent=c?"Encoded":"Decoded",L.placeholder=c?"Type or paste text\u2026":"Paste percent-encoded text\u2026",e("#urlWholeWrap").hidden=!c,e("#urlPlusWrap").hidden=c,M()}L.addEventListener("input",M),k.addEventListener("change",M),h.addEventListener("change",M),O.querySelectorAll('input[name="urlMode"]').forEach(c=>c.addEventListener("change",g)),PK.setupCopy(e("[data-copy]"),()=>T.textContent),g()}}),PK.register({id:"jwt",title:"JWT Decoder",desc:"Read the header, payload and expiry of a JSON Web Token.",icon:"i-key",category:"Developer",keywords:"json web token bearer auth claims",html:`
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
    </div>`,init(O,e){const L=e("#jwtInput"),T=e("#jwtStatus"),A=e("#jwtHeader"),k=e("#jwtPayload"),h=e("#jwtClaimsCard"),x=e("#jwtClaims"),m=PK.escapeHTML,u="The signature is not verified \u2014 this only reads the token.";function r(c){let i=c.replace(/-/g,"+").replace(/_/g,"/");for(;i.length%4;)i+="=";const d=Uint8Array.from(atob(i),t=>t.charCodeAt(0));return JSON.parse(new TextDecoder().decode(d))}function l(c,i){if(typeof i!="number")return"";const d=new Date(i*1e3);return`<tr><th>${c}</th><td>${m(d.toLocaleString())} <span class="muted">(${m(PK.relativeTime(d))})</span></td></tr>`}function f(){const c=L.value.trim().replace(/^Bearer\s+/i,"");if(A.textContent=k.textContent="",h.hidden=!0,L.classList.remove("invalid"),!c){PK.setStatus(T,u);return}const i=c.split(".");if(i.length<2){L.classList.add("invalid"),PK.setStatus(T,"A JWT has parts separated by dots (header.payload.signature).",!0);return}let d,t;try{d=r(i[0])}catch{L.classList.add("invalid"),PK.setStatus(T,"The header is not valid Base64url-encoded JSON.",!0);return}try{t=r(i[1])}catch{L.classList.add("invalid"),PK.setStatus(T,"The payload is not valid Base64url-encoded JSON.",!0);return}A.textContent=JSON.stringify(d,null,2),k.textContent=JSON.stringify(t,null,2);const s=Date.now()/1e3;let o='<span class="badge ok">No expiry</span>';typeof t.exp=="number"&&(o=t.exp<s?'<span class="badge bad">Expired</span>':'<span class="badge ok">Not expired</span>'),typeof t.nbf=="number"&&t.nbf>s&&(o='<span class="badge warn">Not valid yet</span>'),x.innerHTML=`<tr><th>Status</th><td>${o}</td></tr><tr><th>Algorithm</th><td>${m(d.alg||"\u2014")}${d.alg==="none"?' <span class="badge bad">Unsigned</span>':""}</td></tr>`+(t.sub!==void 0?`<tr><th>Subject</th><td>${m(t.sub)}</td></tr>`:"")+(t.iss!==void 0?`<tr><th>Issuer</th><td>${m(t.iss)}</td></tr>`:"")+(t.aud!==void 0?`<tr><th>Audience</th><td>${m([].concat(t.aud).join(", "))}</td></tr>`:"")+l("Issued",t.iat)+l("Not before",t.nbf)+l("Expires",t.exp),h.hidden=!1,PK.setStatus(T,u)}L.addEventListener("input",f);const[M,g]=O.querySelectorAll("[data-copy]");PK.setupCopy(M,()=>A.textContent),PK.setupCopy(g,()=>k.textContent)}}),PK.register({id:"timestamp",title:"Timestamp Converter",desc:"Convert between Unix timestamps and readable dates.",icon:"i-clock",category:"Developer",keywords:"unix epoch time date utc iso",html:`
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
    </div>`,init(O,e){const L=e("#tsInput"),T=e("#tsStatus"),A=e("#tsDate"),k=["tsNowS","tsNowMs","tsLocal","tsIso","tsRel","tsToS","tsToMs"];O.querySelectorAll("[data-copy]").forEach((l,f)=>PK.setupCopy(l,()=>e("#"+k[f]).textContent));const h=new Intl.DateTimeFormat(void 0,{dateStyle:"full",timeStyle:"long"});function x(){const l=Date.now();e("#tsNowS").textContent=Math.floor(l/1e3),e("#tsNowMs").textContent=l}function m(){const l=L.value.trim();if(L.classList.remove("invalid"),["tsLocal","tsIso","tsRel"].forEach(c=>{e("#"+c).textContent=""}),!l){PK.setStatus(T,"");return}if(!/^-?\d+(\.\d+)?$/.test(l)){L.classList.add("invalid"),PK.setStatus(T,"Enter digits only, like 1700000000.",!0);return}const f=Number(l),M=Math.abs(f)>=1e11,g=new Date(M?f:f*1e3);if(isNaN(g)){L.classList.add("invalid"),PK.setStatus(T,"That timestamp is out of range.",!0);return}e("#tsLocal").textContent=h.format(g),e("#tsIso").textContent=g.toISOString(),e("#tsRel").textContent=PK.relativeTime(g),PK.setStatus(T,`Read as ${M?"milliseconds":"seconds"}`)}function u(){const l=new Date(A.value);e("#tsToS").textContent=isNaN(l)?"":Math.floor(l.getTime()/1e3),e("#tsToMs").textContent=isNaN(l)?"":l.getTime()}const r=new Date;r.setMilliseconds(0),A.value=new Date(r.getTime()-r.getTimezoneOffset()*6e4).toISOString().slice(0,19),L.value=Math.floor(r.getTime()/1e3),L.addEventListener("input",m),A.addEventListener("input",u),x(),m(),u(),setInterval(()=>{O.hidden||(x(),e("#tsRel").textContent&&m())},1e3)}}),PK.register({id:"numbase",title:"Number Base Converter",desc:"Convert between binary, octal, decimal and hexadecimal.",icon:"i-calc",category:"Developer",keywords:"binary hex hexadecimal octal decimal radix",html:`
    <div class="card">
      <p class="status" style="margin:0 0 12px">Type in any box \u2014 the others update. Works with very large numbers.</p>
      <div class="nb-grid" id="nbGrid"></div>
      <p class="status" id="nbStatus"></p>
    </div>`,init(O,e){const L=[{id:"dec",name:"Decimal",radix:10,re:/^[0-9]+$/,prefix:""},{id:"hex",name:"Hexadecimal",radix:16,re:/^[0-9a-f]+$/i,prefix:"0x"},{id:"bin",name:"Binary",radix:2,re:/^[01]+$/,prefix:"0b"},{id:"oct",name:"Octal",radix:8,re:/^[0-7]+$/,prefix:"0o"}],T=e("#nbStatus");e("#nbGrid").innerHTML=L.map(x=>`
      <div class="field">
        <label class="field-label" for="nb-${x.id}">${x.name} <span class="val">base ${x.radix}</span></label>
        <div class="input-copy">
          <input class="input mono-in" id="nb-${x.id}" autocomplete="off" spellcheck="false" inputmode="${x.radix===10?"numeric":"text"}">
          ${PK.copyButton()}
        </div>
      </div>`).join("");const A=L.map(x=>e("#nb-"+x.id));O.querySelectorAll("[data-copy]").forEach((x,m)=>PK.setupCopy(x,()=>A[m].value));function k(x,m){let u=x.trim().replace(/[\s_]/g,"");const r=u.startsWith("-");if(r&&(u=u.slice(1)),m.prefix&&u.toLowerCase().startsWith(m.prefix)&&(u=u.slice(2)),!u||!m.re.test(u))return null;let l=0n;const f=BigInt(m.radix);for(const M of u.toLowerCase())l=l*f+BigInt(parseInt(M,m.radix));return r?-l:l}function h(x){const m=A.indexOf(x),u=x.value;if(A.forEach(M=>M.classList.remove("invalid")),!u.trim()){A.forEach(M=>{M!==x&&(M.value="")}),PK.setStatus(T,"");return}const r=k(u,L[m]);if(r===null){x.classList.add("invalid"),PK.setStatus(T,`Not a valid ${L[m].name.toLowerCase()} number.`,!0);return}const l=r<0n?-r:r;L.forEach((M,g)=>{g!==m&&(A[g].value=(r<0n?"-":"")+l.toString(M.radix).toUpperCase())});const f=l.toString(2).length;PK.setStatus(T,`${f} bit${f===1?"":"s"}${r>BigInt(Number.MAX_SAFE_INTEGER)?" \xB7 larger than JavaScript\u2019s safe integer range":""}`)}A.forEach(x=>x.addEventListener("input",()=>h(x))),A[0].value="255",h(A[0])}}),PK.register({id:"color",title:"Color Converter",desc:"Convert HEX, RGB and HSL, and check text contrast.",icon:"i-palette",category:"Developer",keywords:"colour hex rgb hsl contrast wcag picker",html:`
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
    </div>`,init(O,e){const L=e("#colorInput"),T=e("#colorPick"),A=e("#colorStatus"),k=e("#colorSwatch"),h=["cHex","cRgb","cHsl"].map(g=>e("#"+g));O.querySelectorAll("[data-copy]").forEach((g,c)=>PK.setupCopy(g,()=>h[c].textContent));const x=document.createElement("canvas").getContext("2d");function m(g){const c=g.trim();if(!c||!CSS.supports("color",c))return null;x.clearRect(0,0,1,1),x.fillStyle="#000",x.fillStyle=c,x.fillRect(0,0,1,1);const[i,d,t,s]=x.getImageData(0,0,1,1).data;return{r:i,g:d,b:t,a:s/255}}function u({r:g,g:c,b:i}){g/=255,c/=255,i/=255;const d=Math.max(g,c,i),t=Math.min(g,c,i),s=(d+t)/2;let o=0,y=0;if(d!==t){const p=d-t;y=s>.5?p/(2-d-t):p/(d+t),o=d===g?(c-i)/p+(c<i?6:0):d===c?(i-g)/p+2:(g-c)/p+4,o*=60}return{h:Math.round(o),s:Math.round(y*100),l:Math.round(s*100)}}const r=({r:g,g:c,b:i})=>{const d=t=>(t/=255,t<=.03928?t/12.92:((t+.055)/1.055)**2.4);return .2126*d(g)+.7152*d(c)+.0722*d(i)},l=(g,c)=>{const[i,d]=[r(g),r(c)].sort((t,s)=>s-t);return(i+.05)/(d+.05)},f=g=>g>=7?'<span class="badge ok">AAA</span>':g>=4.5?'<span class="badge ok">AA</span>':g>=3?'<span class="badge warn">AA large text only</span>':'<span class="badge bad">Fails</span>';function M(g){const c=m(g?T.value:L.value);if(L.classList.toggle("invalid",!c),!c){PK.setStatus(A,"Not a color the browser recognises.",!0);return}PK.setStatus(A,c.a<1?"Transparency is ignored for conversion and contrast.":"");const i="#"+[c.r,c.g,c.b].map(p=>p.toString(16).padStart(2,"0")).join(""),d=u(c);g?L.value=i:T.value=i,h[0].textContent=i,h[1].textContent=`rgb(${c.r}, ${c.g}, ${c.b})`,h[2].textContent=`hsl(${d.h}, ${d.s}%, ${d.l}%)`,k.style.background=i;const t={r:255,g:255,b:255},s={r:0,g:0,b:0},o=l(c,t),y=l(c,s);e("#colorContrast").innerHTML=`<tr><th>White text</th><td>${o.toFixed(2)} : 1 ${f(o)}</td></tr><tr><th>Black text</th><td>${y.toFixed(2)} : 1 ${f(y)}</td></tr>`}L.addEventListener("input",()=>M(!1)),T.addEventListener("input",()=>M(!0)),M(!1)}}),PK.register({id:"case",title:"Case Converter",desc:"camelCase, snake_case, Title Case and more, all at once.",icon:"i-case",category:"Developer",keywords:"camel snake kebab pascal title upper lower constant",html:`
    <div class="card">
      <label class="field-label" for="caseInput">Text</label>
      <textarea id="caseInput" rows="3" placeholder="Type or paste text\u2026">Hello world from Pocketknife</textarea>
    </div>
    <div class="card"><div class="out-list" id="caseList"></div></div>`,init(O,e){const L=e("#caseInput"),T=m=>m.replace(/([a-z\d])([A-Z])/g,"$1 $2").replace(/([A-Z]+)([A-Z][a-z])/g,"$1 $2").split(/[^\p{L}\p{N}]+/u).filter(Boolean),A=m=>m.charAt(0).toUpperCase()+m.slice(1).toLowerCase(),k=[["camelCase",m=>m.map((u,r)=>r?A(u):u.toLowerCase()).join("")],["PascalCase",m=>m.map(A).join("")],["snake_case",m=>m.map(u=>u.toLowerCase()).join("_")],["kebab-case",m=>m.map(u=>u.toLowerCase()).join("-")],["CONSTANT_CASE",m=>m.map(u=>u.toUpperCase()).join("_")],["dot.case",m=>m.map(u=>u.toLowerCase()).join(".")],["Title Case",null,m=>m.toLowerCase().replace(/(^|[\s\-(“"'])(\p{L})/gu,(u,r,l)=>r+l.toUpperCase())],["Sentence case",null,m=>m.toLowerCase().replace(/(^\s*|[.!?]\s+)(\p{L})/gu,(u,r,l)=>r+l.toUpperCase())],["lowercase",null,m=>m.toLowerCase()],["UPPERCASE",null,m=>m.toUpperCase()]];e("#caseList").innerHTML=k.map(([m])=>`
      <div class="out-row"><span class="out-name">${m}</span><span class="out-val" data-case></span>${PK.copyButton()}</div>`).join("");const h=[...O.querySelectorAll("[data-case]")];O.querySelectorAll("[data-copy]").forEach((m,u)=>PK.setupCopy(m,()=>h[u].textContent));function x(){const m=L.value,u=T(m);k.forEach(([,r,l],f)=>{h[f].textContent=r?r(u):l(m)})}L.addEventListener("input",x),x()}}),PK.register({id:"md5",title:"MD5 Hasher",desc:"Hash text or files with MD5.",icon:"i-hash",category:"Developer",keywords:"checksum digest",html:`
    <div class="card">
      <label class="field-label" for="md5Input">Text</label>
      <textarea id="md5Input" rows="5" placeholder="Type or paste text\u2026"></textarea>
      <div class="divider"><span>or</span></div>
      ${PK.dropzone("md5File")}
    </div>
    ${PK.resultCard("md5Output","MD5 hash")}`,init(O,e){const L=e("#md5Input"),T=e("#md5File"),A=e("#md5Output"),k=e("#md5OutputStatus"),h=PK.setupDropzone(T),x=new TextEncoder;function m(){A.textContent=md5(x.encode(L.value)),k.textContent=L.value?`Hash of: text (${L.value.length} characters)`:"Hash of: empty text"}L.addEventListener("input",()=>{h.clear(),m()}),T.addEventListener("change",async()=>{const u=T.files[0];u&&(L.value="",A.textContent="Hashing\u2026",A.textContent=md5(new Uint8Array(await u.arrayBuffer())),k.textContent=`Hash of: file "${u.name}" (${PK.formatBytes(u.size)})`)}),PK.setupCopy(e("[data-copy]"),()=>A.textContent),m()}}),PK.register({id:"sha",title:"SHA Hasher",desc:"SHA-1, SHA-256, SHA-384 and SHA-512 for text or files.",icon:"i-shield",category:"Developer",keywords:"sha1 sha256 sha512 checksum digest",html:`
    <div class="card">
      <label class="field-label" for="shaInput">Text</label>
      <textarea id="shaInput" rows="5" placeholder="Type or paste text\u2026"></textarea>
      <div class="divider"><span>or</span></div>
      ${PK.dropzone("shaFile")}
    </div>
    <div class="card">
      <div class="out-list" id="shaList"></div>
      <p class="status" id="shaStatus"></p>
    </div>`,init(O,e){const L=["SHA-1","SHA-256","SHA-384","SHA-512"],T=e("#shaInput"),A=e("#shaFile"),k=e("#shaList"),h=e("#shaStatus"),x=PK.setupDropzone(A),m=new TextEncoder;k.innerHTML=L.map(g=>`
      <div class="out-row">
        <span class="out-name">${g}</span>
        <span class="out-val" data-algo="${g}"></span>
        ${PK.copyButton()}
      </div>`).join("");const u=[...k.querySelectorAll("[data-algo]")];if(k.querySelectorAll("[data-copy]").forEach((g,c)=>PK.setupCopy(g,()=>u[c].textContent)),!(window.crypto&&crypto.subtle)){PK.setStatus(h,"SHA hashing needs a secure (https) connection in this browser.",!0);return}const r=g=>[...new Uint8Array(g)].map(c=>c.toString(16).padStart(2,"0")).join("");let l=0;async function f(g,c){const i=++l,d=await Promise.all(L.map(t=>crypto.subtle.digest(t,g)));i===l&&(d.forEach((t,s)=>{u[s].textContent=r(t)}),PK.setStatus(h,c))}const M=()=>f(m.encode(T.value),T.value?`Hash of: text (${T.value.length} characters)`:"Hash of: empty text");T.addEventListener("input",()=>{x.clear(),M()}),A.addEventListener("change",async()=>{const g=A.files[0];g&&(T.value="",PK.setStatus(h,"Hashing\u2026"),f(await g.arrayBuffer(),`Hash of: file "${g.name}" (${PK.formatBytes(g.size)})`))}),M()}}),PK.register({id:"hex",title:"Hex Viewer",desc:"See the raw bytes of a file or text as hex and ASCII.",icon:"i-chip",category:"Developer",keywords:"hexdump bytes binary inspect",wide:!0,html:`
    <div class="card">
      ${PK.dropzone("hexFile")}
      <div class="divider"><span>or</span></div>
      <label class="field-label" for="hexInput">Text (UTF-8)</label>
      <textarea id="hexInput" rows="3" placeholder="Type or paste text\u2026"></textarea>
    </div>
    ${PK.resultCard("hexOutput","Hex dump")}`,init(O,e){const T=e("#hexInput"),A=e("#hexFile"),k=e("#hexOutput"),h=e("#hexOutputStatus"),x=PK.setupDropzone(A);k.classList.add("pre","tall");const m=r=>r.toString(16).padStart(2,"0");function u(r,l,f=r.length){const M=Math.min(r.length,65536),g=[];for(let i=0;i<M;i+=16){const d=r.subarray(i,Math.min(i+16,M));let t="",s="";for(let o=0;o<16;o++)o===8&&(t+=" "),o<d.length?(t+=m(d[o])+" ",s+=d[o]>=32&&d[o]<127?String.fromCharCode(d[o]):"."):t+="   ";g.push(i.toString(16).padStart(8,"0")+"  "+t+" |"+s+"|")}k.textContent=g.join(`
`);const c=f>65536?` \xB7 showing the first ${PK.formatBytes(65536)}`:"";PK.setStatus(h,f?`${l} \xB7 ${PK.formatBytes(f)}${c}`:"")}T.addEventListener("input",()=>{x.clear(),u(new TextEncoder().encode(T.value),"Text")}),A.addEventListener("change",async()=>{const r=A.files[0];if(!r)return;T.value="",k.textContent="Reading\u2026";const l=new Uint8Array(await r.slice(0,65536).arrayBuffer());u(l,`File "${r.name}"`,r.size)}),PK.setupCopy(e("[data-copy]"),()=>k.textContent)}}),PK.register({id:"lorem",title:"Lorem Ipsum",desc:"Placeholder paragraphs, sentences or words for mock-ups.",icon:"i-text",category:"Developer",keywords:"placeholder dummy filler text",html:`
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
    </div>`,init(O,e){const L="lorem ipsum dolor sit amet consectetur adipiscing elit sed do eiusmod tempor incididunt ut labore et dolore magna aliqua enim ad minim veniam quis nostrud exercitation ullamco laboris nisi aliquip ex ea commodo consequat duis aute irure in reprehenderit voluptate velit esse cillum fugiat nulla pariatur excepteur sint occaecat cupidatat non proident sunt culpa qui officia deserunt mollit anim id est laborum curabitur pretium tincidunt lacus nunc mauris porta vitae ornare augue integer feugiat scelerisque varius morbi tristique senectus netus malesuada fames turpis egestas pellentesque habitant".split(" "),T="Lorem ipsum dolor sit amet, consectetur adipiscing elit",A=e("#loremOutput"),k=(l,f)=>l+Math.floor(Math.random()*(f-l+1)),h=()=>L[Math.floor(Math.random()*L.length)],x=l=>l[0].toUpperCase()+l.slice(1);function m(){const l=k(6,14),f=Array.from({length:l},h);return l>8&&Math.random()<.5&&(f[k(3,l-4)]+=","),x(f.join(" "))+"."}const u=()=>Array.from({length:k(4,7)},m).join(" ");function r(){const l=Math.min(100,Math.max(1,Math.floor(Number(e("#loremCount").value))||1)),f=e("#loremUnit").value,M=e("#loremStart").checked;let g;if(f==="w"){const i=Array.from({length:l},h);M&&T.toLowerCase().replace(/,/g,"").split(" ").slice(0,l).forEach((d,t)=>{i[t]=d}),g=x(i.join(" "))+"."}else if(f==="s"){const i=Array.from({length:l},m);M&&(i[0]=T+"."),g=i.join(" ")}else{const i=Array.from({length:l},u);M&&(i[0]=T+". "+i[0]),g=e("#loremHtml").checked?i.map(d=>`<p>${d}</p>`).join(`

`):i.join(`

`)}A.textContent=g;const c=g.replace(/<\/?p>/g,"").split(/\s+/).filter(Boolean).length;PK.setStatus(e("#loremStatus"),`${c.toLocaleString()} words \xB7 ${g.length.toLocaleString()} characters`),e("#loremHtml").closest(".check").hidden=f!=="p"}O.querySelectorAll("input, select").forEach(l=>l.addEventListener("input",r)),e("#loremRegen").addEventListener("click",r),PK.setupCopy(e("[data-copy]"),()=>A.textContent),r()}}),function(){const{apps:O,CATEGORIES:e,COLLAPSED_BY_DEFAULT:L,icon:T,escapeHTML:A}=PK,k=Object.fromEntries(O.map(N=>[N.id,N])),h=document.getElementById("navStarred"),x=document.getElementById("navGroups"),m=document.getElementById("homeGroups"),u=document.getElementById("homeStarred"),r=document.getElementById("homeRecent"),l=document.getElementById("content"),f=document.getElementById("homeSearch"),M="pk.starred",g="pk.recent",c=6;function i(N){try{const U=JSON.parse(localStorage.getItem(N));return Array.isArray(U)?U.filter(Y=>k[Y]):[]}catch{return[]}}function d(N,U){try{localStorage.setItem(N,JSON.stringify(U))}catch{}}let t=i(M),s=i(g);const o=(N,U,Y="group-toggle",X=0)=>`<button class="${Y}" type="button" data-collapse="${A(N)}" aria-expanded="true"><span>${A(U)}</span>${X?`<span class="group-count">${X}</span>`:""}${T("i-chevron","chev")}</button>`,y=N=>`
    <li><a href="#${N.id}" data-app="${N.id}">
      <span class="nav-icon">${T(N.icon)}</span><span class="nav-label">${A(N.title)}</span>
    </a></li>`,p=(N,U)=>`<button class="${U}" type="button" data-star="${N.id}" aria-pressed="false" aria-label="Star ${A(N.title)}" title="Star">${T("i-star")}</button>`,v=N=>`
    <div class="tile-wrap" data-search="${A((N.title+" "+N.desc+" "+(N.keywords||"")).toLowerCase())}">
      <a class="tile" href="#${N.id}">
        <span class="tile-icon">${T(N.icon)}</span>
        <span class="tile-title">${A(N.title)}</span>
        <span class="tile-desc">${A(N.desc)}</span>
        ${T("i-arrow","tile-arrow")}
      </a>
      ${p(N,"tile-star")}
    </div>`;for(const N of e){const U=O.filter(X=>X.category===N);if(!U.length)continue;const Y=L.includes(N)?U.length:0;x.insertAdjacentHTML("beforeend",`
      <div class="nav-group" data-collapsible>
        ${o("nav:"+N,N,"nav-section group-toggle",Y)}
        <ul class="nav-list" data-collapse-body>${U.map(y).join("")}</ul>
      </div>`),m.insertAdjacentHTML("beforeend",`
      <section class="tile-group" data-group data-collapsible>
        <h2 class="group-title">${o("home:"+N,N,"group-toggle",Y)}</h2>
        <div class="tiles" data-collapse-body>${U.map(v).join("")}</div>
      </section>`)}for(const N of O){const U=document.createElement("section");U.className="app"+(N.wide?" app-wide":""),U.dataset.app=N.id,U.dataset.title=N.title,U.hidden=!0,U.innerHTML=`
      <header class="page-head">
        <div class="page-title-row">
          <h1>${A(N.title)}</h1>
          <div class="head-actions">
            <button class="head-btn star-toggle" type="button" data-star="${N.id}" aria-pressed="false">${T("i-star")}<span>Star</span></button>
            <button class="head-btn share-btn" type="button" data-share="${N.id}" aria-label="Share a link to ${A(N.title)}">${T("i-share")}<span>Share</span></button>
          </div>
        </div>
        <p>${A(N.desc)}</p>
      </header>
      ${N.html}`,l.appendChild(U);try{N.init(U,Y=>U.querySelector(Y))}catch(Y){console.error(`Failed to start ${N.id}:`,Y),U.insertAdjacentHTML("beforeend",'<p class="status error">This tool failed to start in this browser.</p>')}}function a(){const N=t.map(U=>k[U]);h.hidden=!N.length,h.innerHTML=N.length?`<div class="nav-group" data-collapsible>${o("nav:Starred","Starred","nav-section group-toggle")}
          <ul class="nav-list" data-collapse-body>${N.map(y).join("")}</ul></div>`:"",J(),u.querySelector(".tiles").innerHTML=N.map(v).join(""),document.querySelectorAll("[data-star]").forEach(U=>{const Y=t.includes(U.dataset.star);U.classList.toggle("on",Y),U.setAttribute("aria-pressed",String(Y));const X=k[U.dataset.star].title;U.classList.contains("tile-star")?(U.setAttribute("aria-label",`${Y?"Unstar":"Star"} ${X}`),U.title=Y?"Unstar":"Star"):U.querySelector("span").textContent=Y?"Starred":"Star"}),oe(),R()}function n(){r.querySelector(".tiles").innerHTML=s.map(N=>v(k[N])).join(""),a()}function S(N){t=t.includes(N)?t.filter(U=>U!==N):[...t,N],d(M,t),a()}function C(N){s=[N,...s.filter(U=>U!==N)].slice(0,c),d(g,s)}document.addEventListener("click",N=>{const U=N.target.closest("[data-star]");U&&(N.preventDefault(),S(U.dataset.star))}),document.addEventListener("click",async N=>{const U=N.target.closest("[data-share]");if(!U)return;const Y=k[U.dataset.share],X=location.origin+location.pathname+"#"+Y.id,re=U.querySelector("span"),ge=U.querySelector("use"),ke=ye=>{re.textContent=ye,ge.setAttribute("href","#i-check"),U.classList.add("done"),setTimeout(()=>{re.textContent="Share",ge.setAttribute("href","#i-share"),U.classList.remove("done")},1600)},Ae={title:`${Y.title} \xB7 Pocketknife`,text:Y.desc,url:X};if(navigator.share&&(!navigator.canShare||navigator.canShare(Ae)))try{await navigator.share(Ae);return}catch(ye){if(ye&&ye.name==="AbortError")return}await PK.copyText(X)?ke("Link copied"):re.textContent="Couldn\u2019t share"}),document.getElementById("recentClear").addEventListener("click",()=>{s=[],d(g,s),n()});const b="pk.collapsed",D="pk.expanded",q=N=>{try{const U=JSON.parse(localStorage.getItem(N));return new Set(Array.isArray(U)?U:[])}catch{return new Set}},j=q(b),W=q(D),$=N=>L.includes(N.slice(N.indexOf(":")+1)),z=N=>$(N)?!W.has(N):j.has(N);function J(){const N=f.value.trim()!=="";document.querySelectorAll("[data-collapse]").forEach(U=>{const Y=U.dataset.collapse,X=z(Y)&&!(N&&Y.startsWith("home:")),re=U.closest("[data-collapsible]");U.setAttribute("aria-expanded",String(!X)),re.classList.toggle("collapsed",X),re.querySelector("[data-collapse-body]").hidden=X})}document.addEventListener("click",N=>{const U=N.target.closest("[data-collapse]");if(!U)return;const Y=U.dataset.collapse,[X,re]=$(Y)?[W,D]:[j,b];X.has(Y)?X.delete(Y):X.add(Y);try{localStorage.setItem(re,JSON.stringify([...X]))}catch{}J()});const Z=document.querySelectorAll("section[data-app]"),ne=document.getElementById("topbarTitle");let ie="home";function oe(){document.querySelectorAll(".nav-list a[data-app]").forEach(N=>{const U=N.dataset.app===ie;N.classList.toggle("active",U),U?N.setAttribute("aria-current","page"):N.removeAttribute("aria-current")})}function se(){const N=location.hash.slice(1),U=[...Z].find(re=>re.dataset.app===N)||Z[0],Y=U.hidden;ie=U.dataset.app,Z.forEach(re=>{re.hidden=re!==U}),oe(),ne.textContent=U.dataset.title,document.title=ie==="home"?"Pocketknife":`${U.dataset.title} \xB7 Pocketknife`,Y&&window.scrollTo(0,0),ie==="home"?n():C(ie);const X=k[ie];X&&X.onShow&&X.onShow(),B(!1)}function B(N){document.body.classList.toggle("nav-open",N),document.getElementById("menuBtn").setAttribute("aria-expanded",String(N))}document.getElementById("menuBtn").addEventListener("click",()=>B(!document.body.classList.contains("nav-open"))),document.getElementById("backdrop").addEventListener("click",()=>B(!1)),document.addEventListener("keydown",N=>{N.key==="Escape"&&B(!1)}),window.addEventListener("hashchange",se);const K=document.getElementById("homeSearch"),P=document.getElementById("homeEmpty"),I=()=>K.value.trim()!=="";function R(){u.hidden=I()||!t.length,r.hidden=I()||!s.length}K.addEventListener("input",()=>{const N=K.value.toLowerCase().split(/\s+/).filter(Boolean);let U=!1;document.querySelectorAll("[data-group]").forEach(Y=>{let X=!1;Y.querySelectorAll(".tile-wrap").forEach(re=>{const ge=N.every(ke=>re.dataset.search.includes(ke));re.hidden=!ge,X=X||ge}),Y.hidden=!X,U=U||X}),P.hidden=U,R(),J()}),K.addEventListener("keydown",N=>{if(N.key!=="Enter")return;const U=document.querySelector("#homeGroups .tile-wrap:not([hidden]) .tile");U&&(location.hash=U.getAttribute("href"))}),se(),a(),J();const G="pk.theme",w=document.querySelectorAll("[data-theme-choice]"),E=document.querySelector('meta[name="theme-color"]'),F=matchMedia("(prefers-color-scheme: dark)");function _(N){const U=document.documentElement;N==="light"||N==="dark"?U.dataset.theme=N:delete U.dataset.theme,w.forEach(X=>{const re=X.dataset.themeChoice===(N||"system");X.setAttribute("aria-checked",String(re)),X.tabIndex=re?0:-1});const Y=N==="dark"||N!=="light"&&F.matches;E.setAttribute("content",Y?"#11161c":"#eef1f4")}function H(){try{return localStorage.getItem(G)||"system"}catch{return"system"}}let V=H();function Q(N){V=N;try{N==="system"?localStorage.removeItem(G):localStorage.setItem(G,N)}catch{}_(N)}if(w.forEach(N=>N.addEventListener("click",()=>Q(N.dataset.themeChoice))),document.getElementById("themeSwitch").addEventListener("keydown",N=>{if(!["ArrowLeft","ArrowRight","ArrowUp","ArrowDown"].includes(N.key))return;N.preventDefault();const U=[...w],Y=U.findIndex(re=>re.getAttribute("aria-checked")==="true"),X=U[(Y+(N.key==="ArrowLeft"||N.key==="ArrowUp"?U.length-1:1))%U.length];Q(X.dataset.themeChoice),X.focus()}),F.addEventListener("change",()=>{V==="system"&&_("system")}),_(V),"serviceWorker"in navigator){const N=!!navigator.serviceWorker.controller;let U=!1;navigator.serviceWorker.addEventListener("controllerchange",()=>{N&&!U&&(U=!0,location.reload())}),navigator.serviceWorker.register("sw.js")}const te=document.getElementById("installSheet"),ee=document.getElementById("installActions"),ae=document.getElementById("installSteps"),le=document.getElementById("installManual"),ce=document.getElementById("navInstall"),de="installDismissedAt",he=14,pe=matchMedia("(display-mode: standalone)"),Ce=()=>pe.matches||navigator.standalone===!0,fe=navigator.userAgent,be=/iPhone|iPad|iPod/.test(fe)||/Macintosh/.test(fe)&&navigator.maxTouchPoints>1,Te=be||/Android|Mobi/i.test(fe)||matchMedia("(pointer: coarse)").matches,Ke=be&&/Safari/.test(fe)&&!/CriOS|FxiOS|EdgiOS|OPiOS/.test(fe);function Ee(){try{const N=Number(localStorage.getItem(de));return N&&Date.now()-N<he*864e5}catch{return!1}}function Ne(){try{localStorage.setItem(de,String(Date.now()))}catch{}ve()}function ve(){te.hidden=!0,document.body.style.paddingBottom=""}let Le=!1;const we=()=>Le?ve():Ne();function xe(N,U=!1){Le=U,ee.hidden=N!=="prompt",ae.hidden=N!=="ios",le.hidden=N!=="manual",te.hidden=!1,document.body.style.paddingBottom=te.offsetHeight+24+"px"}let ue=null,Pe=!1;const Be=()=>!Ce()&&!Pe&&(!!ue||be||Te),me=()=>{ce.hidden=!Be()};async function Me(){if(!ue)return ve();const N=ue;ue=null,me(),ve(),N.prompt();const{outcome:U}=await N.userChoice.catch(()=>({outcome:"dismissed"}));U==="accepted"?Se():we()}function Se(){Pe=!0,ue=null,ve(),me()}window.addEventListener("beforeinstallprompt",N=>{N.preventDefault(),ue=N,me(),Te&&!Ee()&&setTimeout(()=>{ue&&xe("prompt")},1500)}),window.addEventListener("appinstalled",Se),pe.addEventListener?.("change",me),ce.addEventListener("click",()=>{if(ue)return Me();B(!1),xe(be?"ios":"manual",!0)}),navigator.getInstalledRelatedApps&&navigator.getInstalledRelatedApps().then(N=>{N.length&&Se()}).catch(()=>{}),document.getElementById("installBtn").addEventListener("click",Me),document.getElementById("installLater").addEventListener("click",we),document.getElementById("installClose").addEventListener("click",we),me(),Ke&&!Ce()&&!Ee()&&setTimeout(()=>xe("ios"),1500)}();
