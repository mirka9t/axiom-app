/* =====================================================================
   AXIOM Library — data layer (window.AXL)
   · the catalogue (AXL.books, filled by js/axl-cat.js)
   · loading a book: /books/<id>.json.gz → gunzip → JSON. Browsers with
     DecompressionStream use it; older ones (iOS < 16.4) use the small
     inflate below, so every phone can open every book.
   · reading state lives in S.lib, so it is saved and synced with the rest
     of the learner's progress: positions, bookmarks, finished books,
     "want to read" and reader preferences.
   ===================================================================== */
(function(){
var AXL=window.AXL=window.AXL||{};
AXL.books=AXL.books||[];
AXL.cats=AXL.cats||[];
AXL.byId=function(id){for(var i=0;i<AXL.books.length;i++)if(AXL.books[i].id===id)return AXL.books[i];return null};
AXL.L=function(){var l=typeof LANG==="function"?LANG():"en";return l==="ru"||l==="uz"?l:"en"};
AXL.t3=function(en,ru,uz){var l=AXL.L();return l==="ru"?ru:l==="uz"?uz:en};
AXL.tx=function(o){if(o==null)return "";if(typeof o==="object")return o[AXL.L()]||o.en||"";return String(o)};
AXL.esc=function(s){return String(s==null?"":s).replace(/[&<>"']/g,function(c){return {"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]})};
AXL.num=function(n){var l=AXL.L();return Math.round(n).toLocaleString(l==="ru"?"ru-RU":l==="uz"?"uz-Latn-UZ":"en-US")};
/* Russian plural helper */
AXL.pl=function(n,e1,eN,r1,r2,r5,uz){var l=AXL.L(),v=Math.abs(+n||0);if(l==="uz")return uz;if(l==="ru"){var a=v%10,b=v%100;return a===1&&b!==11?r1:a>=2&&a<=4&&(b<12||b>14)?r2:r5}return v===1?e1:eN};

/* ---------------- state ---------------- */
AXL.st=function(){var g=typeof S!=="undefined"?S:(window.__axlS=window.__axlS||{});var s=g.lib;
  if(!s||typeof s!=="object"){s=g.lib={}}
  s.pos=s.pos||{};s.bm=s.bm||{};s.fin=s.fin||{};s.want=s.want||[];s.prefs=s.prefs||{};s.open=s.open||{};
  return s};
AXL.save=function(){try{if(typeof saveS==="function")saveS()}catch(e){}};
AXL.prefs=function(){var p=AXL.st().prefs,d={theme:"auto",font:"literata",size:3,lh:1,just:1,turn:"curl",spread:"auto",margins:1};for(var k in d)if(p[k]==null)p[k]=d[k];return p};
AXL.progress=function(id){var p=AXL.st().pos[id];return p&&typeof p.pct==="number"?p.pct:0};
AXL.reading=function(){var s=AXL.st(),out=[];for(var id in s.pos){var b=AXL.byId(id);if(b&&!s.fin[id])out.push({b:b,t:s.pos[id].t||0,pct:s.pos[id].pct||0})}
  out.sort(function(a,b){return b.t-a.t});return out};
AXL.isWant=function(id){return AXL.st().want.indexOf(id)>=0};
AXL.toggleWant=function(id){var w=AXL.st().want,i=w.indexOf(id);if(i>=0)w.splice(i,1);else w.unshift(id);AXL.save();return i<0};
AXL.markFinished=function(id,on){var s=AXL.st();if(on===false){delete s.fin[id]}else{if(!s.fin[id]){s.fin[id]=Date.now();try{if(typeof addXp==="function")addXp(25)}catch(e){}}}AXL.save()};

/* ---------------- gzip ---------------- */
/* A compact inflate (RFC 1951) for browsers without DecompressionStream. */
function inflate(src){
  var out=new Uint8Array(Math.max(1024,src.length*4)),op=0,ip=0,bitbuf=0,bitcnt=0;
  function need(n){while(bitcnt<n){if(ip>=src.length)throw new Error("inflate: end of input");bitbuf|=src[ip++]<<bitcnt;bitcnt+=8}}
  function bits(n){need(n);var v=bitbuf&((1<<n)-1);bitbuf>>>=n;bitcnt-=n;return v}
  function grow(n){if(op+n<=out.length)return;var no=new Uint8Array(Math.max(out.length*2,op+n));no.set(out);out=no}
  function build(lengths,n){var counts=new Uint16Array(16),offs=new Uint16Array(16),sym=new Uint16Array(n),i;
    for(i=0;i<n;i++)counts[lengths[i]]++;counts[0]=0;for(i=1;i<16;i++)offs[i]=offs[i-1]+counts[i-1];
    for(i=0;i<n;i++)if(lengths[i])sym[offs[lengths[i]]++]=i;return {c:counts,s:sym}}
  function decode(t){var code=0,first=0,index=0,len;for(len=1;len<16;len++){code|=bits(1);var count=t.c[len];if(code-count<first)return t.s[index+(code-first)];index+=count;first+=count;first<<=1;code<<=1}throw new Error("inflate: bad code")}
  var LB=[3,4,5,6,7,8,9,10,11,13,15,17,19,23,27,31,35,43,51,59,67,83,99,115,131,163,195,227,258],LE=[0,0,0,0,0,0,0,0,1,1,1,1,2,2,2,2,3,3,3,3,4,4,4,4,5,5,5,5,0],
      DB=[1,2,3,4,5,7,9,13,17,25,33,49,65,97,129,193,257,385,513,769,1025,1537,2049,3073,4097,6145,8193,12289,16385,24577],DE=[0,0,0,0,1,1,2,2,3,3,4,4,5,5,6,6,7,7,8,8,9,9,10,10,11,11,12,12,13,13],
      CL=[16,17,18,0,8,7,9,6,10,5,11,4,12,3,13,2,14,1,15];
  var fl=new Uint8Array(288),i;for(i=0;i<144;i++)fl[i]=8;for(;i<256;i++)fl[i]=9;for(;i<280;i++)fl[i]=7;for(;i<288;i++)fl[i]=8;
  var FL=build(fl,288),fd=new Uint8Array(30);for(i=0;i<30;i++)fd[i]=5;var FD=build(fd,30);
  function codes(lt,dt){for(;;){var s=decode(lt);if(s<256){grow(1);out[op++]=s}else if(s===256)return;else{s-=257;var len=LB[s]+bits(LE[s]),ds=decode(dt),dist=DB[ds]+bits(DE[ds]);grow(len);for(var k=0;k<len;k++){out[op]=out[op-dist];op++}}}}
  var last;do{last=bits(1);var type=bits(2);
    if(type===0){bitbuf=0;bitcnt=0;var len=src[ip]|(src[ip+1]<<8);ip+=4;grow(len);out.set(src.subarray(ip,ip+len),op);op+=len;ip+=len}
    else if(type===1)codes(FL,FD);
    else if(type===2){var hl=bits(5)+257,hd=bits(5)+1,hc=bits(4)+4,cl=new Uint8Array(19);for(i=0;i<hc;i++)cl[CL[i]]=bits(3);var ct=build(cl,19),ls=new Uint8Array(hl+hd);
      for(i=0;i<hl+hd;){var sy=decode(ct);if(sy<16)ls[i++]=sy;else{var rep=0,prev=0;if(sy===16){prev=ls[i-1];rep=3+bits(2)}else if(sy===17)rep=3+bits(3);else rep=11+bits(7);while(rep--)ls[i++]=prev}}
      codes(build(ls.subarray(0,hl),hl),build(ls.subarray(hl),hd))}
    else throw new Error("inflate: bad block")}while(!last);
  return out.subarray(0,op)}
function gunzipSync(u8){if(u8[0]!==0x1f||u8[1]!==0x8b)return u8;var f=u8[3],p=10;if(f&4){p+=2+(u8[p]|(u8[p+1]<<8))}if(f&8){while(u8[p++]);}if(f&16){while(u8[p++]);}if(f&2)p+=2;return inflate(u8.subarray(p,u8.length-8))}
AXL._inflate=inflate;AXL._gunzipSync=gunzipSync;
function gunzip(buf){var u8=new Uint8Array(buf);
  if(u8[0]!==0x1f||u8[1]!==0x8b)return Promise.resolve(u8); /* the server already decoded it */
  if(typeof DecompressionStream==="function"){try{var ds=new DecompressionStream("gzip");return new Response(new Blob([u8]).stream().pipeThrough(ds)).arrayBuffer().then(function(b){return new Uint8Array(b)}).catch(function(){return gunzipSync(u8)})}catch(e){}}
  return Promise.resolve().then(function(){return gunzipSync(u8)})}

/* ---------------- loading ---------------- */
var flying={},mem={},memOrder=[];
AXL.url=function(id){return "books/"+id+".json.gz"};
AXL.load=function(id){
  if(mem[id])return Promise.resolve(mem[id]);
  if(flying[id])return flying[id];
  var pr=flying[id]=fetch(AXL.url(id)).then(function(r){if(!r.ok)throw new Error("HTTP "+r.status);return r.arrayBuffer()})
   .then(gunzip).then(function(u8){var txt=new TextDecoder("utf-8").decode(u8),o=JSON.parse(txt);
     /* plain-text lengths of each section, for progress percentages */
     var tot=0;o.len=o.sec.map(function(h){var n=h.replace(/<[^>]+>/g,"").length;tot+=n;return n});o.total=tot;
     mem[id]=o;memOrder.push(id);if(memOrder.length>3){delete mem[memOrder.shift()]}
     delete flying[id];return o},function(e){delete flying[id];throw e});
  return pr};
/* is the book file in the offline cache already? */
AXL.cached=function(id){if(!window.caches)return Promise.resolve(false);return caches.match(AXL.url(id)).then(function(r){return !!r}).catch(function(){return false})};
})();
