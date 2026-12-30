/* =====================================================================
   AXIOM Library — the reader (#/reader/<id>)
   · Pagination: each chapter is laid out page by page in a hidden box
     with exactly the page's size and typography. Paragraphs that do not
     fit are split between words (Range geometry), headings are kept with
     the text that follows, pictures and tables never split.
   · Page turns: a real page fold. The finger drags the corner; the fold
     line is the perpendicular bisector of the corner and the finger, the
     turned part shows the back of the paper (mirrored text seen through
     it on phones, the next left page on two-page spreads), with shadows
     along the fold. Tap the edges to turn, tap the middle for controls.
   · Phones show one page; wide screens show a two-page spread.
   · Contents, bookmarks, search, appearance (theme, font, size, spacing,
     justification, turn style), footnote pop-ups, page numbers for the
     whole book (worked out in the background and remembered).
   ===================================================================== */
(function(){
var AXL=window.AXL;if(!AXL)return;
var t3=AXL.t3,esc=AXL.esc;
var SIZES=[14,15,16,17,18,19,20,22,24,27,30],LHS=[1.42,1.56,1.72],MARG=[16,24,34];
var FONTS={
 literata:{n:"Literata",css:"'Literata',Georgia,'Times New Roman',serif",g:"Literata:ital,opsz,wght@0,7..72,400;0,7..72,600;1,7..72,400"},
 georgia:{n:"Georgia",css:"Georgia,'Times New Roman',serif"},
 garamond:{n:"EB Garamond",css:"'EB Garamond',Garamond,Georgia,serif",g:"EB+Garamond:ital,wght@0,400;0,600;1,400",scale:1.08},
 sans:{n:"Sans",css:"system-ui,-apple-system,'Segoe UI',Roboto,'Helvetica Neue',Arial,sans-serif"},
 legible:{n:"Atkinson Hyperlegible",css:"'Atkinson Hyperlegible',system-ui,sans-serif",g:"Atkinson+Hyperlegible:ital,wght@0,400;0,700;1,400"}};
var THEMES=["paper","sepia","gray","night"];
/* the font's stylesheet is added on demand; LINKS[k] resolves once its @font-face rules exist
   (document.fonts.load() resolves at once, with nothing, if they don't exist yet) */
var LINKS={};
function fontCSS(k){var f=FONTS[k]||FONTS.literata;if(f.g&&!LINKS[k]){var l=document.querySelector('link[data-axf="'+k+'"]');
    if(!l){l=document.createElement("link");l.rel="stylesheet";l.setAttribute("data-axf",k);l.href="https://fonts.googleapis.com/css2?family="+f.g+"&display=swap";document.head.appendChild(l)}
    LINKS[k]=new Promise(function(res){if(l.sheet){res();return}l.addEventListener("load",function(){res()});l.addEventListener("error",function(){res()})})}
  return f}
function ic(n){try{return typeof window.ic==="function"?window.ic(n):""}catch(e){return ""}}
var SVG={
 back:'<svg viewBox="0 0 24 24" width="22" height="22" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M15 18l-6-6 6-6"/></svg>',
 toc:'<svg viewBox="0 0 24 24" width="21" height="21" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round"><path d="M8 6h12M8 12h12M8 18h12"/><circle cx="4" cy="6" r="1" fill="currentColor"/><circle cx="4" cy="12" r="1" fill="currentColor"/><circle cx="4" cy="18" r="1" fill="currentColor"/></svg>',
 aa:'<svg viewBox="0 0 28 24" width="24" height="21" fill="currentColor"><text x="0" y="19" font-family="Georgia,serif" font-size="13">A</text><text x="10" y="19" font-family="Georgia,serif" font-size="20">A</text></svg>',
 mark:'<svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linejoin="round"><path d="M6 3h12v18l-6-4.5L6 21z"/></svg>',
 markOn:'<svg viewBox="0 0 24 24" width="20" height="20" fill="currentColor" stroke="currentColor" stroke-width="1.9" stroke-linejoin="round"><path d="M6 3h12v18l-6-4.5L6 21z"/></svg>',
 search:'<svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><circle cx="11" cy="11" r="7"/><path d="M20 20l-3.5-3.5"/></svg>',
 x:'<svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><path d="M6 6l12 12M18 6L6 18"/></svg>'};

/* ---------------- text helpers (character offsets inside a block) ---------------- */
function textNodes(el){var w=document.createTreeWalker(el,NodeFilter.SHOW_TEXT,null),n,a=[];while((n=w.nextNode()))a.push(n);return a}
function locate(nodes,k){var acc=0;for(var i=0;i<nodes.length;i++){var l=nodes[i].data.length;if(k<=acc+l)return {n:nodes[i],o:k-acc};acc+=l}var last=nodes[nodes.length-1];return last?{n:last,o:last.data.length}:null}
/* a copy of block el holding only characters [f, t) */
function part(el,f,t,first){var c=el.cloneNode(true);
  if(t!=null||f){var ns=textNodes(c);
    if(t!=null){var e=locate(ns,t);if(e){var r=document.createRange();r.setStart(e.n,e.o);r.setEndAfter(c.lastChild);r.deleteContents()}}
    if(f){ns=textNodes(c);var s=locate(ns,f);if(s){var r2=document.createRange();r2.setStartBefore(c.firstChild);r2.setEnd(s.n,s.o);r2.deleteContents()}}
    /* drop now-empty inline wrappers at the edges */
    if(f){c.classList.add("xcont");var fc=c.firstChild;while(fc&&fc.nodeType===1&&!fc.textContent&&!/^(IMG|BR|MATH)$/i.test(fc.nodeName)){var nx=fc.nextSibling;c.removeChild(fc);fc=nx}if(c.firstChild&&c.firstChild.nodeType===3)c.firstChild.data=c.firstChild.data.replace(/^\s+/,"")}
    if(t!=null)c.classList.add("split")}
  if(first)c.classList.add("ch0");
  return c}
function splittable(el){return el.tagName==="P"&&!el.classList.contains("m")&&!el.querySelector("img:not(.il)")}

/* ---------------- the paginator ---------------- */
function Pager(box,lineH){this.box=box;this.lh=lineH}
/* returns {pages:[[{b,f,t}]], lens:[block text lengths]} */
Pager.prototype.run=function(html){
  var tpl=document.createElement("div");tpl.innerHTML=html;var blocks=[].slice.call(tpl.children),box=this.box,H=box.clientHeight,lh=this.lh;
  var lens=blocks.map(function(b){return b.textContent.length});
  box.innerHTML="";var pages=[],cur=[],i=0,from=0,guard=0;
  function bottom(el){return el.offsetTop+el.offsetHeight}
  function close(){
    /* keep headings (and scene breaks) with the text that follows */
    var carry=[];while(cur.length>1&&(function(it){var b=blocks[it.b];return b&&(/^H[1-6]$/.test(b.tagName)||b.tagName==="HR")&&it.t==null&&!it.f})(cur[cur.length-1]))carry.unshift(cur.pop());
    pages.push(cur);cur=[];box.innerHTML="";
    carry.forEach(function(it){box.appendChild(part(blocks[it.b],0,null,it.b===0));cur.push(it)})}
  while(i<blocks.length){if(++guard>200000)break;
    var el=part(blocks[i],from,null,i===0&&!from);box.appendChild(el);
    if(bottom(el)<=H+0.5){cur.push({b:i,f:from,t:null});i++;from=0;continue}
    if(splittable(el)){var k=splitAt(el,box,H,lh);
      if(k>0){cur.push({b:i,f:from,t:from+k});from+=k;
        /* the next page starts with the rest of this paragraph */
        close();continue}}
    box.removeChild(el);
    if(!cur.length){cur.push({b:i,f:from,t:null,big:1});i++;from=0;close();continue}
    close()}
  if(cur.length)pages.push(cur);
  if(!pages.length)pages.push([]);
  box.innerHTML="";
  return {pages:pages,lens:lens,blocks:blocks}};
/* first character (at a word start) of el that falls below the page; 0 = nothing fits */
function splitAt(el,box,H,lh){
  var ns=textNodes(el);if(!ns.length)return 0;var total=0;ns.forEach(function(n){total+=n.data.length});
  var top=box.getBoundingClientRect().top,limit=top+H+0.5,r=document.createRange();
  function bot(k){var p=locate(ns,k);if(!p)return Infinity;var o=Math.min(p.o,p.n.data.length-1);if(o<0)return -Infinity;r.setStart(p.n,o);r.setEnd(p.n,o+1);var rects=r.getClientRects();if(!rects.length)return -Infinity;return rects[rects.length-1].bottom}
  var lo=0,hi=total-1;if(bot(0)>limit)return 0;
  while(lo<hi){var mid=(lo+hi+1)>>1;if(bot(mid)<=limit)lo=mid;else hi=mid-1}
  var k=lo+1;if(k>=total)return 0;
  /* move back to the start of the word */
  var flat="";ns.forEach(function(n){flat+=n.data});
  while(k>0&&!/\s/.test(flat.charAt(k-1)))k--;
  if(k<=0)return 0;
  /* never split inside a formula */
  var p=locate(ns,k);if(p&&p.n.parentNode&&p.n.parentNode.closest&&p.n.parentNode.closest("math")){var m=p.n.parentNode.closest("math"),acc=0;for(var i=0;i<ns.length&&!m.contains(ns[i]);i++)acc+=ns[i].data.length;k=acc;while(k>0&&!/\s/.test(flat.charAt(k-1)))k--;if(k<=0)return 0}
  /* at least two lines on this page */
  var elTop=el.getBoundingClientRect().top;if(bot(k-1)-elTop<lh*1.9)return 0;
  return k}

/* ---------------- the page-turn engine ---------------- */
function clipPoly(W,H,nx,ny,mx,my,sign){var P=[[0,0],[W,0],[W,H],[0,H]],o=[];
  for(var i=0;i<4;i++){var a=P[i],b=P[(i+1)%4],da=sign*((a[0]-mx)*nx+(a[1]-my)*ny),db=sign*((b[0]-mx)*nx+(b[1]-my)*ny);
    if(da>=0)o.push(a);if((da>=0)!==(db>=0)){var t=da/(da-db);o.push([a[0]+t*(b[0]-a[0]),a[1]+t*(b[1]-a[1])])}}
  return o}
function poly(pts){if(pts.length<3)return "polygon(0 0,0 0,0 0)";return "polygon("+pts.map(function(p){return p[0].toFixed(1)+"px "+p[1].toFixed(1)+"px"}).join(",")+")"}
function ease(t){return t<.5?4*t*t*t:1-Math.pow(-2*t+2,3)/2}
function easeOut(t){return 1-Math.pow(1-t,3)}

/* ---------------- the reader ---------------- */
var R=null;
AXL.openReader=function(id,at){
  var meta=AXL.byId(id);if(!meta)return;
  if(R&&R.id===id){if(at)R.jump(at);return}
  if(R)R.destroy();
  R=new Reader(meta,at)};
AXL.closeReader=function(){if(R){R.destroy();R=null}};
AXL.reader=function(){return R};

function Reader(meta,at){var self=this;this.id=meta.id;this.meta=meta;this.at=at;this.p=AXL.prefs();
  this.cache={};this.counts=null;this.busy=false;this.chrome=true;
  var root=this.root=document.createElement("div");root.className="axr";root.setAttribute("role","dialog");root.setAttribute("aria-label",meta.t);
  root.innerHTML=
   '<div class="axr-top"><button class="axr-ib" data-a="close" aria-label="'+esc(t3("Back to library","Назад в библиотеку","Kutubxonaga qaytish"))+'">'+SVG.back+'</button>'+
   '<div class="axr-tt"><b>'+esc(meta.t)+'</b><small>'+esc(meta.a)+'</small></div>'+
   '<button class="axr-ib" data-a="search" aria-label="'+esc(t3("Search in book","Поиск по книге","Kitobdan qidirish"))+'">'+SVG.search+'</button>'+
   '<button class="axr-ib" data-a="toc" aria-label="'+esc(t3("Contents","Оглавление","Mundarija"))+'">'+SVG.toc+'</button>'+
   '<button class="axr-ib" data-a="aa" aria-label="'+esc(t3("Appearance","Оформление","Koʻrinish"))+'">'+SVG.aa+'</button>'+
   '<button class="axr-ib axr-bmb" data-a="mark" aria-label="'+esc(t3("Bookmark this page","Закладка на этой странице","Bu sahifaga xatchoʻp"))+'">'+SVG.mark+'</button></div>'+
   '<div class="axr-stage"><div class="axr-book"></div></div>'+
   '<div class="axr-bot"><div class="axr-chap"></div><input class="axr-range" type="range" min="0" max="1000" value="0" aria-label="'+esc(t3("Position in book","Позиция в книге","Kitobdagi oʻrin"))+'"><div class="axr-info"><span class="axr-pgi"></span><span class="axr-left"></span></div></div>'+
   '<div class="axr-meas" aria-hidden="true"><div class="axr-txt"></div></div><div class="axr-meas axr-meas2" aria-hidden="true"><div class="axr-txt"></div></div>'+
   '<div class="axr-sheet" hidden></div><div class="axr-pop" hidden></div>'+
   '<div class="axr-load"><div class="axr-spin"></div><span>'+esc(t3("Opening the book…","Открываем книгу…","Kitob ochilmoqda…"))+'</span></div>';
  document.body.appendChild(root);document.documentElement.classList.add("axr-on");
  this.stage=root.querySelector(".axr-stage");this.bookEl=root.querySelector(".axr-book");
  this.box=root.querySelector(".axr-meas .axr-txt");this.box2=root.querySelector(".axr-meas2 .axr-txt");
  this.applyPrefs(true);
  root.addEventListener("click",function(e){var b=e.target.closest("[data-a]");if(!b||!root.contains(b))return;var a=b.getAttribute("data-a");
    if(a==="close")self.close();else if(a==="toc")self.sheet("toc");else if(a==="aa")self.sheet("aa");else if(a==="search")self.sheet("search");else if(a==="mark")self.toggleMark()});
  this.onKey=function(e){if(!R||R!==self)return;if(e.target&&/INPUT|TEXTAREA|SELECT/.test(e.target.tagName))return;
    if(e.key==="ArrowRight"||e.key==="PageDown"||(e.key===" "&&!e.shiftKey)){e.preventDefault();self.next()}
    else if(e.key==="ArrowLeft"||e.key==="PageUp"||(e.key===" "&&e.shiftKey)){e.preventDefault();self.prev()}
    else if(e.key==="Escape"){if(!root.querySelector(".axr-sheet").hidden)self.sheet(null);else self.close()}};
  document.addEventListener("keydown",this.onKey);
  this.onResize=function(){clearTimeout(self._rz);self._rz=setTimeout(function(){self.relayout()},180)};
  window.addEventListener("resize",this.onResize);
  this.gestures();
  var rng=root.querySelector(".axr-range");
  rng.addEventListener("input",function(){self.scrubPreview(+rng.value)});
  rng.addEventListener("change",function(){self.scrubGo(+rng.value)});
  AXL.load(meta.id).then(function(book){if(R!==self)return;self.book=book;self.lang=meta.lang||"en";
    var st=AXL.st();st.open[meta.id]=Date.now();
    return self.fontsReady().then(function(){if(R!==self)return;self.layout();
      var pos=self.at||st.pos[meta.id]||(book.start?{s:book.start[0],b:book.start[1],o:0}:{s:0,b:0,o:0});
      self.goPos(pos,true);root.querySelector(".axr-load").remove();self.bgCount();
      setTimeout(function(){if(R===self&&self.chrome)self.setChrome(false)},2600)})})
   .catch(function(err){console.error("reader",err);var l=root.querySelector(".axr-load");if(l)l.innerHTML='<p>'+esc(t3("This book could not be opened. Check your connection and try again.","Не удалось открыть книгу. Проверьте подключение и попробуйте ещё раз.","Kitobni ochib boʻlmadi. Internetni tekshirib, qayta urinib koʻring."))+'</p><button class="btn" data-a="close">'+esc(t3("Back","Назад","Orqaga"))+'</button>'})}

Reader.prototype.close=function(){var id=this.id;if(/^#\/reader\//.test(location.hash)){if(history.length>1&&this._fromApp)history.back();else location.hash="#/book/"+id}else AXL.closeReader()};
Reader.prototype.destroy=function(){this.dead=true;try{if(this._fdone)document.fonts.removeEventListener("loadingdone",this._fdone)}catch(e){}document.removeEventListener("keydown",this.onKey);window.removeEventListener("resize",this.onResize);cancelAnimationFrame(this.raf);clearTimeout(this.bgT);if(this.root&&this.root.parentNode)this.root.parentNode.removeChild(this.root);document.documentElement.classList.remove("axr-on");this.save()};

/* ---------- appearance ---------- */
Reader.prototype.theme=function(){var t=this.p.theme;if(t==="auto"){var dark=document.documentElement.getAttribute("data-theme")==="dark"||(document.documentElement.getAttribute("data-theme")!=="light"&&window.matchMedia&&matchMedia("(prefers-color-scheme: dark)").matches);t=dark?"night":"paper"}return t};
Reader.prototype.applyPrefs=function(first){var p=this.p,f=fontCSS(p.font),r=this.root;
  r.setAttribute("data-theme",this.theme());
  var fs=SIZES[Math.max(0,Math.min(SIZES.length-1,p.size))]*(f.scale||1);
  r.style.setProperty("--rf",f.css);r.style.setProperty("--rs",fs+"px");r.style.setProperty("--rl",LHS[p.lh]||LHS[1]);
  r.classList.toggle("axr-rag",!p.just);this.fontPx=fs;this.lineH=fs*(LHS[p.lh]||LHS[1])};
Reader.prototype.fontsReady=function(){var f=FONTS[this.p.font]||FONTS.literata;if(!f.g||!document.fonts||!document.fonts.load)return Promise.resolve();
  var self=this,fam=f.n,sz=this.fontPx+"px ",k=this.p.font;fontCSS(k);var t=new Promise(function(res){setTimeout(res,5000)});
  var ok=function(){self._fok=document.fonts.check(sz+"'"+fam+"'")};
  /* if the font arrives after the book was laid out (slow network), lay it out again with the real font */
  if(!this._fwatch){this._fwatch=1;var onDone=function(){if(!self.book||self._fok)return;var g=FONTS[self.p.font]||FONTS.literata;if(!g.g)return;
      if(document.fonts.check(self.fontPx+"px '"+g.n+"'")){self._fok=true;self.relayout()}};
    try{document.fonts.addEventListener("loadingdone",onDone)}catch(e){}this._fdone=onDone}
  return Promise.race([(LINKS[k]||Promise.resolve()).then(function(){return Promise.all([document.fonts.load(sz+"'"+fam+"'"),document.fonts.load("italic "+sz+"'"+fam+"'"),document.fonts.load("600 "+sz+"'"+fam+"'")])}),t]).catch(function(){}).then(ok)};

/* ---------- geometry ---------- */
Reader.prototype.layout=function(){var vw=window.innerWidth,vh=window.innerHeight,p=this.p;
  var phone=vw<700;var spread=p.spread!=="single"&&vw>=980&&vw/vh>1.12;
  var W,H;
  if(spread){W=Math.floor(Math.min((vw-96)/2,600));H=Math.floor(Math.min(vh-108,W*1.48))}
  else if(phone){W=vw;H=vh}
  else{W=Math.floor(Math.min(vw-56,660));H=Math.floor(Math.min(vh-96,W*1.5))}
  this.spread=spread;this.W=W;this.H=H;this.phone=phone&&!spread;
  var mx=MARG[p.margins==null?1:p.margins]+(phone?0:10),mt=phone?Math.max(46,(window.visualViewport?0:0)+46):48,mb=phone?44:46;
  /* iPhone notch / home bar */
  var sa=getComputedStyle(document.documentElement);var st=parseFloat(sa.getPropertyValue("--sat"))||0,sb=parseFloat(sa.getPropertyValue("--sab"))||0;
  if(phone){mt+=st;mb+=sb*0.6}
  this.tw=W-2*mx;this.th=Math.floor((H-mt-mb)/this.lineH)*this.lineH;/* whole lines only */
  var pad=Math.floor((H-mt-mb-this.th)/2);
  this.mt=mt+pad;this.mb=mb+(H-mt-mb-this.th-pad);this.mx=mx;
  var r=this.root;r.classList.toggle("axr-spread",spread);r.classList.toggle("axr-phone",this.phone);
  r.style.setProperty("--pw",W+"px");r.style.setProperty("--ph",H+"px");r.style.setProperty("--tw",this.tw+"px");r.style.setProperty("--th",this.th+"px");
  r.style.setProperty("--mt",this.mt+"px");r.style.setProperty("--mx",mx+"px");r.style.setProperty("--mb",this.mb+"px");
  [this.box,this.box2].forEach(function(b){b.style.width=this.tw+"px";b.style.height=this.th+"px";b.setAttribute("lang",this.lang||"en")},this);
  this.bookEl.style.width=(spread?2*W:W)+"px";this.bookEl.style.height=H+"px";
  this.pager=new Pager(this.box,this.lineH);this.pager2=new Pager(this.box2,this.lineH);
  this.sig=[this.id,this.p.font,this.fontPx,this.p.lh,this.tw,this.th,this.p.just?1:0,this._fok?1:0].join("|")};
Reader.prototype.relayout=function(){if(!this.book)return;var pos=this.curPos();var oldSig=this.sig;this.applyPrefs();this.layout();
  if(this.sig!==oldSig){this.cache={};this.counts=null;clearTimeout(this.bgT);this.bgCount()}this.goPos(pos,true)};

/* ---------- pagination cache ---------- */
Reader.prototype.sec=function(s){var c=this.cache[s];if(c)return c;c=this.pager.run(this.book.sec[s]);this.cache[s]=c;return c};
Reader.prototype.nPages=function(s){return this.sec(s).pages.length};
/* page count for the whole book, computed in the background and remembered */
Reader.prototype.bgCount=function(){var self=this,key="axl-pc:"+this.sig;
  try{var c=JSON.parse(localStorage.getItem(key)||"null");if(c&&c.length===this.book.sec.length){this.counts=c;this.paint();return}}catch(e){}
  var n=this.book.sec.length,arr=new Array(n),s=0;
  function step(dl){var t0=Date.now();while(s<n&&(Date.now()-t0<12||(dl&&dl.timeRemaining&&dl.timeRemaining()>4))){arr[s]=self.cache[s]?self.cache[s].pages.length:self.pager2.run(self.book.sec[s]).pages.length;s++}
    if(self.dead)return;
    if(s<n){self.bgT=setTimeout(function(){if(window.requestIdleCallback)requestIdleCallback(step,{timeout:400});else step()},30)}
    else{self.counts=arr;try{localStorage.setItem(key,JSON.stringify(arr))}catch(e){}self.paint()}}
  this.bgT=setTimeout(step,400)};
Reader.prototype.globalPage=function(s,p){if(!this.counts)return null;var g=0;for(var i=0;i<s;i++)g+=this.counts[i];return g+p+1};
Reader.prototype.totalPages=function(){if(!this.counts)return null;return this.counts.reduce(function(a,b){return a+b},0)};

/* ---------- positions ---------- */
Reader.prototype.curPos=function(){var c=this.cur;if(!c)return {s:0,b:0,o:0};var pg=this.sec(c.s).pages[c.p]||[];var it=pg[0]||{b:0,f:0};return {s:c.s,b:it.b,o:it.f||0}};
Reader.prototype.findPage=function(pos){var pages=this.sec(pos.s).pages,o=pos.o||0;
  for(var i=0;i<pages.length;i++){var pg=pages[i];for(var j=0;j<pg.length;j++){var it=pg[j];
    if(pos.b<it.b)return Math.max(0,j===0?i-1:i);
    if(pos.b===it.b&&o>=(it.f||0)&&(it.t==null||o<it.t))return i}}
  return Math.max(0,pages.length-1)};
Reader.prototype.goPos=function(pos,instant){var s=Math.max(0,Math.min(this.book.sec.length-1,pos.s|0));var p=this.findPage({s:s,b:pos.b|0,o:pos.o|0});if(this.spread)p-=p%2;this.show(s,p);this.save()};
Reader.prototype.jump=function(at){if(at&&at.s!=null){this.goPos(at)}};
Reader.prototype.pct=function(){var c=this.cur,b=this.book;if(!c)return 0;var S=this.sec(c.s),it=(S.pages[c.p]||[])[0],before=0;for(var i=0;i<c.s;i++)before+=b.len[i];
  if(it){for(var k=0;k<it.b;k++)before+=S.lens[k];before+=it.f||0}
  var lastPage=c.s===b.sec.length-1&&c.p+(this.spread?2:1)>=S.pages.length;return lastPage?1:Math.min(1,before/Math.max(1,b.total))};
Reader.prototype.save=function(){if(!this.book||!this.cur)return;var pos=this.curPos();pos.pct=+this.pct().toFixed(4);pos.t=Date.now();AXL.st().pos[this.id]=pos;clearTimeout(this._sv);this._sv=setTimeout(AXL.save,400)};

/* ---------- rendering pages ---------- */
Reader.prototype.chapterAt=function(s,b){var k=this.tocIndexAt(s,b);return k>=0?this.book.toc[k][0]:""};
Reader.prototype.tocIndexAt=function(s,b){var toc=this.book.toc,k=-1;for(var i=0;i<toc.length;i++){var t=toc[i];if(t[1]<s||(t[1]===s&&t[2]<=b))k=i;else break}return k};
Reader.prototype.pageEl=function(s,p,side){var el=document.createElement("div");el.className="axr-pg"+(side?" axr-"+side:"");
  var S=s<this.book.sec.length?this.sec(s):null,items=S&&S.pages[p];
  if(!items){el.classList.add("axr-blank");el.innerHTML='<div class="axr-pgin"></div>';return el}
  var txt=document.createElement("div");txt.className="axr-txt";txt.setAttribute("lang",this.lang||"en");
  var blocks=S.blocks;items.forEach(function(it){var c=part(blocks[it.b],it.f,it.t,it.b===0&&!it.f);if(it.big)c.classList.add("big");txt.appendChild(c)});
  var first=items[0]||{b:0},isOpen=first.b===0&&!first.f;
  var head=this.spread&&side==="l"?this.meta.t:this.chapterAt(s,first.b);
  var g=this.globalPage(s,p);
  var bm=this.isMarked(s,p);
  el.innerHTML='<div class="axr-pgin"><div class="axr-rh">'+(isOpen?"":esc(head))+'</div><div class="axr-pn">'+(g?g:"")+'</div>'+(bm?'<div class="axr-ribbon"></div>':'')+'</div>';
  el.firstChild.insertBefore(txt,el.firstChild.children[1]);
  if(this.p.font)txt.style.fontFamily="var(--rf)";
  return el};
Reader.prototype.show=function(s,p){this.cur={s:s,p:p};var be=this.bookEl;be.innerHTML="";
  if(this.spread){var l=this.pageEl(s,p,"l"),r=this.pageEl(s,p+1,"r");l.style.left="0";r.style.left=this.W+"px";be.appendChild(l);be.appendChild(r)}
  else{var e=this.pageEl(s,p,"");e.style.left="0";be.appendChild(e)}
  this.paint();this.prefetch()};
Reader.prototype.prefetch=function(){var self=this,c=this.cur,n=this.book.sec.length;clearTimeout(this._pf);this._pf=setTimeout(function(){if(self.dead||!self.cur)return;
  var S=self.sec(c.s);if(c.p+(self.spread?4:2)>=S.pages.length&&c.s+1<n)self.sec(c.s+1);if(c.p<=1&&c.s>0)self.sec(c.s-1)},120)};
/* next / previous page (or spread) coordinates */
Reader.prototype.step=function(dir){var c=this.cur,k=this.spread?2:1,s=c.s,p=c.p+dir*k,n=this.book.sec.length;
  if(dir>0){if(p>=this.nPages(s)){s++;p=0;if(s>=n)return null}}
  else{if(p<0){s--;if(s<0)return null;p=this.nPages(s)-1;if(this.spread)p-=p%2}}
  return {s:s,p:p}};
Reader.prototype.paint=function(){if(!this.cur||!this.book)return;var c=this.cur,r=this.root;
  var tot=this.totalPages(),g=this.globalPage(c.s,c.p),n=this.nPages(c.s),left=n-c.p-(this.spread?2:1);
  var it0=(this.sec(c.s).pages[c.p]||[])[0];r.querySelector(".axr-chap").textContent=this.chapterAt(c.s,it0?it0.b:0);
  var gs=g==null?"":g+(this.spread&&tot&&g+1<=tot&&this.sec(c.s).pages[c.p+1]?"–"+(g+1):"");
  r.querySelector(".axr-pgi").textContent=tot?t3("Page "+gs+" of "+tot,"Стр. "+gs+" из "+tot,gs+"-bet / "+tot):Math.round(this.pct()*100)+"%";
  r.querySelector(".axr-left").textContent=left>0?(left+" "+AXL.pl(left,"page left in chapter","pages left in chapter","страница до конца главы","страницы до конца главы","страниц до конца главы","bet bob oxirigacha")):t3("Last page of the chapter","Последняя страница главы","Bobning oxirgi sahifasi");
  var rng=r.querySelector(".axr-range");if(!this._scrubbing)rng.value=Math.round(this.pct()*1000);
  var bm=r.querySelector(".axr-bmb");var on=this.isMarked(c.s,c.p);bm.innerHTML=on?SVG.markOn:SVG.mark;bm.classList.toggle("on",on);
  this.save()};

/* ---------- turning ---------- */
Reader.prototype.next=function(){this.turn(1)};
Reader.prototype.prev=function(){this.turn(-1)};
Reader.prototype.turn=function(dir,drag){var self=this;if(this.anim){this.finishAnim();}
  var to=this.step(dir);if(!to){if(dir>0)this.endCard();return false}
  if(this.chrome&&!drag)this.setChrome(false);
  var mode=this.p.turn;if(window.matchMedia&&matchMedia("(prefers-reduced-motion: reduce)").matches&&mode==="curl")mode="slide";
  if(mode==="none"){this.show(to.s,to.p);return true}
  if(mode==="slide"){this.slide(dir,to);return true}
  this.curl(dir,to,drag);return true};
Reader.prototype.slide=function(dir,to){var self=this,be=this.bookEl,old=[].slice.call(be.children),W=this.spread?2*this.W:this.W;
  var nw=document.createElement("div");nw.className="axr-slide";nw.style.transform="translateX("+(dir>0?W:-W)+"px)";
  if(this.spread){var l=this.pageEl(to.s,to.p,"l"),r=this.pageEl(to.s,to.p+1,"r");l.style.left="0";r.style.left=this.W+"px";nw.appendChild(l);nw.appendChild(r)}else{var e=this.pageEl(to.s,to.p,"");e.style.left="0";nw.appendChild(e)}
  var ow=document.createElement("div");ow.className="axr-slide";old.forEach(function(o){ow.appendChild(o)});be.appendChild(ow);be.appendChild(nw);
  var t0=performance.now(),D=300;this.anim={end:function(){self.anim=null;self.show(to.s,to.p)}};
  function f(now){var t=Math.min(1,(now-t0)/D),e=easeOut(t);nw.style.transform="translateX("+((dir>0?W:-W)*(1-e))+"px)";ow.style.transform="translateX("+((dir>0?-W:W)*e)+"px)";if(t<1)self.raf=requestAnimationFrame(f);else self.anim&&self.anim.end()}
  this.raf=requestAnimationFrame(f)};
Reader.prototype.finishAnim=function(){cancelAnimationFrame(this.raf);var a=this.anim;this.anim=null;if(a&&a.end)a.end()};

/* The fold. Forward: the turning leaf's front is the current (right) page and its
   back is the next left page (spread) or the current page seen through the paper
   (single). Backward runs the same turn of the previous leaf in reverse. */
Reader.prototype.curl=function(dir,to,drag){var self=this,be=this.bookEl,W=this.W,H=this.H,sp=this.spread,c=this.cur;
  var from=dir>0?c:to,dest=dir>0?to:c; /* the turn always goes from spread "from" to spread "dest" */
  be.innerHTML="";
  var ox=sp?W:0; /* the turning page's left edge inside the book */
  var under,front,backContent,leftStatic;
  if(sp){leftStatic=this.pageEl(from.s,from.p,"l");under=this.pageEl(dest.s,dest.p+1,"r");front=this.pageEl(from.s,from.p+1,"r");backContent=this.pageEl(dest.s,dest.p,"l")}
  else{under=this.pageEl(dest.s,dest.p,"");front=this.pageEl(from.s,from.p,"");backContent=this.pageEl(from.s,from.p,"")}
  /* layers */
  if(sp){leftStatic.style.left="0";be.appendChild(leftStatic);}
  under.style.left=ox+"px";be.appendChild(under);
  var shU=document.createElement("div");shU.className="axr-sh axr-s-u";be.appendChild(shU);
  var fw=document.createElement("div");fw.className="axr-fw";fw.style.left=ox+"px";front.style.left="0";fw.appendChild(front);
  var shC=document.createElement("div");shC.className="axr-sh axr-s-c";fw.appendChild(shC);be.appendChild(fw);
  var flap=document.createElement("div");flap.className="axr-flap";flap.style.left=ox+"px";
  var fin=document.createElement("div");fin.className="axr-flin"+(sp?" axr-mirror":" axr-thru");backContent.style.left="0";fin.appendChild(backContent);
  var shF=document.createElement("div");shF.className="axr-sh axr-s-f";fin.appendChild(shF);flap.appendChild(fin);be.appendChild(flap);
  var bottomCorner=drag?this._cornerY!==false:true;
  var C={x:W,y:bottomCorner?H:0},B={x:0,y:bottomCorner?H:0},T={x:0,y:bottomCorner?0:H},diag=Math.hypot(W,H);
  function constrain(P){var dx=P.x-B.x,dy=P.y-B.y,d=Math.hypot(dx,dy);if(d>W){P={x:B.x+dx*W/d,y:B.y+dy*W/d}}dx=P.x-T.x;dy=P.y-T.y;d=Math.hypot(dx,dy);if(d>diag){P={x:T.x+dx*diag/d,y:T.y+dy*diag/d}}return P}
  var D=diag*2.2;
  function setStrip(el,mx,my,ang,w){el.style.width=w+"px";el.style.height=D+"px";el.style.transform="translate("+mx.toFixed(1)+"px,"+(my-D/2).toFixed(1)+"px) rotate("+ang.toFixed(2)+"deg)"}
  function frame(P){P=constrain(P);var dx=C.x-P.x,dy=C.y-P.y,L=Math.hypot(dx,dy);
    if(L<0.6){fw.style.clipPath="";flap.style.visibility="hidden";shU.style.opacity=0;shC.style.opacity=0;return}
    flap.style.visibility="";
    var nx=dx/L,ny=dy/L,mx=(C.x+P.x)/2,my=(C.y+P.y)/2,ang=Math.atan2(ny,nx)*180/Math.PI;
    fw.style.clipPath=poly(clipPoly(W,H,nx,ny,mx,my,-1));
    fin.style.clipPath=poly(clipPoly(W,H,nx,ny,mx,my,1));
    var a=1-2*nx*nx,b=-2*nx*ny,d=1-2*ny*ny,k=2*(nx*mx+ny*my),e=k*nx,f=k*ny;
    flap.style.transform="matrix("+a.toFixed(5)+","+b.toFixed(5)+","+b.toFixed(5)+","+d.toFixed(5)+","+e.toFixed(2)+","+f.toFixed(2)+")";
    var prog=Math.min(1,L/(2*W)),strength=Math.sin(Math.min(1,prog*1.1)*Math.PI);
    var wu=Math.max(14,Math.min(70,L*0.22));
    setStrip(shU,ox+mx,my,ang,wu);shU.style.opacity=(0.25+0.75*strength).toFixed(3);
    setStrip(shC,mx,my,ang+180,Math.max(10,Math.min(46,L*0.16)));shC.style.opacity=(0.3+0.7*strength).toFixed(3);
    setStrip(shF,mx,my,ang,Math.max(8,L/2+2));
    self._lastP=P}
  var start={x:C.x,y:C.y},end={x:-W,y:C.y};
  var res={frame:frame,start:start,end:end,C:C,dir:dir,
    done:function(ok){self.anim=null;self.dragTurn=null;if(ok)self.show(to.s,to.p);else self.show(c.s,c.p);if(ok&&self.chrome)self.setChrome(false)}};
  this.anim={end:function(){res.done(true)}};
  if(drag){this.dragTurn=res;frame(dir>0?start:end);return}
  /* a tap: animate along a gentle arc, lifting the corner */
  var p0=dir>0?start:end,p1=dir>0?end:start,lift=(bottomCorner?-1:1)*H*0.16,q={x:W*0.42,y:C.y+lift};
  var t0=performance.now(),dur=this.phone?560:640;
  function tick(now){var t=Math.min(1,(now-t0)/dur),e=ease(t),u=1-e;
    var P={x:u*u*p0.x+2*u*e*q.x+e*e*p1.x,y:u*u*p0.y+2*u*e*q.y+e*e*p1.y};frame(P);
    if(t<1)self.raf=requestAnimationFrame(tick);else res.done(true)}
  frame(p0);this.raf=requestAnimationFrame(tick)};
/* animate the dragged fold to the finished or the cancelled state */
Reader.prototype.release=function(complete){var self=this,T=this.dragTurn;if(!T)return;this.dragTurn=null;
  var p0=this._lastP||T.start,target=(T.dir>0)===complete?T.end:T.start;
  var dist=Math.hypot(target.x-p0.x,target.y-p0.y),dur=Math.max(160,Math.min(460,dist*0.55)),t0=performance.now();
  this.anim={end:function(){T.done((T.dir>0)===((target===T.end)))}};
  function tick(now){var t=Math.min(1,(now-t0)/dur),e=easeOut(t);T.frame({x:p0.x+(target.x-p0.x)*e,y:p0.y+(target.y-p0.y)*e});
    if(t<1)self.raf=requestAnimationFrame(tick);else{self.anim=null;T.done(target===T.end?T.dir>0:T.dir<0)}}
  this.raf=requestAnimationFrame(tick)};

/* ---------- gestures ---------- */
Reader.prototype.gestures=function(){var self=this,st=this.stage,g=null;
  function local(e){var r=self.bookEl.getBoundingClientRect();return {x:e.clientX-r.left-(self.spread?self.W:0),y:e.clientY-r.top,r:r}}
  st.addEventListener("pointerdown",function(e){if(!self.book||self.busy)return;if(e.pointerType==="mouse"&&e.button!==0)return;
    if(e.target.closest(".axr-pop,.axr-sheet"))return;
    if(self.anim&&!self.dragTurn){self.finishAnim()}
    g={id:e.pointerId,x0:e.clientX,y0:e.clientY,t0:performance.now(),moved:false,turn:0,hist:[[e.clientX,performance.now()]],tgt:e.target}});
  st.addEventListener("pointermove",function(e){if(!g||e.pointerId!==g.id)return;var dx=e.clientX-g.x0,dy=e.clientY-g.y0;g.hist.push([e.clientX,performance.now()]);if(g.hist.length>6)g.hist.shift();
    if(!g.moved&&Math.abs(dx)>9&&Math.abs(dx)>Math.abs(dy)*0.8){g.moved=true;var dir=dx<0?1:-1;try{st.setPointerCapture(e.pointerId)}catch(_){}try{var sel=window.getSelection();if(sel&&sel.removeAllRanges)sel.removeAllRanges()}catch(_){}
      if(self.p.turn==="curl"&&!(window.matchMedia&&matchMedia("(prefers-reduced-motion: reduce)").matches)){var L=local({clientX:g.x0,clientY:g.y0});self._cornerY=L.y>self.H*0.42;
        if(self.turn(dir,true)){g.turn=dir}else{g.turn=0}}
      else{g.turn=0;self.turn(dir)}}
    else if(!g.moved&&Math.abs(dy)>14){g.moved=true;g.turn=0}
    if(g.turn&&self.dragTurn){var W=self.W,C=self.dragTurn.C,x=e.clientX-g.x0,y=e.clientY-g.y0;
      var P=g.turn>0?{x:C.x+2*x,y:C.y+y*0.9}:{x:-W+2*x,y:C.y+y*0.9};self.dragTurn.frame(P)}});
  function up(e){if(!g||e.pointerId!==g.id)return;var G=g;g=null;
    if(G.turn&&self.dragTurn){var h=G.hist,v=0;if(h.length>1){var a=h[0],b=h[h.length-1];v=(b[0]-a[0])/Math.max(1,b[1]-a[1])}
      var dx=e.clientX-G.x0,W=self.W;var complete=G.turn>0?(dx<-W*0.36||v<-0.32):(dx>W*0.36||v>0.32);if(e.type==="pointercancel")complete=false;self.release(complete);return}
    if(G.moved)return;
    var dt=performance.now()-G.t0;if(dt>600)return;
    var fn=G.tgt&&G.tgt.closest&&G.tgt.closest("sup.fn");if(fn){self.note(fn);return}
    var a=G.tgt&&G.tgt.closest&&G.tgt.closest("a[href]");if(a)return;
    var r=self.stage.getBoundingClientRect(),fx=(e.clientX-r.left)/r.width;
    if(fx>0.68)self.next();else if(fx<0.32)self.prev();else self.setChrome(!self.chrome)}
  st.addEventListener("pointerup",up);st.addEventListener("pointercancel",up);
  st.addEventListener("wheel",function(e){if(!self.book)return;var d=Math.abs(e.deltaX)>Math.abs(e.deltaY)?e.deltaX:e.deltaY;if(Math.abs(d)<24)return;var now=Date.now();if(now-(self._wh||0)<420)return;self._wh=now;e.preventDefault();if(d>0)self.next();else self.prev()},{passive:false})};
Reader.prototype.setChrome=function(on){this.chrome=on;this.root.classList.toggle("axr-ui",on)};

/* ---------- bookmarks ---------- */
Reader.prototype.marks=function(){var b=AXL.st().bm;return b[this.id]||(b[this.id]=[])};
Reader.prototype.isMarked=function(s,p){var pg=this.sec(s).pages[p];if(!pg||!pg.length)return false;var a=pg[0],z=pg[pg.length-1];return this.marks().some(function(m){if(m.s!==s)return false;var after=m.b>a.b||(m.b===a.b&&(m.o||0)>=(a.f||0));var before=m.b<z.b||(m.b===z.b&&(z.t==null||(m.o||0)<z.t));return after&&before})};
Reader.prototype.toggleMark=function(){var c=this.cur;if(!c)return;var self=this,M=this.marks(),pages=this.spread?[c.p,c.p+1]:[c.p];
  var hit=-1;M.forEach(function(m,i){pages.forEach(function(p){var pg=self.sec(c.s).pages[p];if(!pg||!pg.length)return;var a=pg[0],z=pg[pg.length-1];if(m.s===c.s&&(m.b>a.b||(m.b===a.b&&(m.o||0)>=(a.f||0)))&&(m.b<z.b||(m.b===z.b&&(z.t==null||(m.o||0)<z.t))))hit=i})});
  if(hit>=0)M.splice(hit,1);else{var pos=this.curPos(),S=this.sec(c.s),blk=S.blocks[pos.b],snip=blk?blk.textContent.slice(pos.o||0,(pos.o||0)+110).trim():"";M.unshift({s:pos.s,b:pos.b,o:pos.o,ch:this.chapterAt(pos.s,pos.b),x:snip,t:Date.now()})}
  AXL.save();this.show(c.s,c.p);try{if(navigator.vibrate)navigator.vibrate(8)}catch(e){}};

/* ---------- footnotes ---------- */
Reader.prototype.note=function(fn){var id=fn.getAttribute("data-n"),n=this.book.notes&&this.book.notes[id];if(!n)return;var pop=this.root.querySelector(".axr-pop");
  pop.innerHTML='<div class="axr-popc"><button class="axr-ib axr-popx" aria-label="'+esc(t3("Close","Закрыть","Yopish"))+'">'+SVG.x+'</button><div class="axr-popt" lang="'+esc(this.lang)+'">'+n+'</div></div>';pop.hidden=false;
  pop.onclick=function(e){if(e.target===pop||e.target.closest(".axr-popx"))pop.hidden=true}};

/* ---------- sheets: contents, appearance, search ---------- */
Reader.prototype.sheet=function(kind){var self=this,sh=this.root.querySelector(".axr-sheet");
  if(!kind||sh.getAttribute("data-k")===kind&&!sh.hidden){sh.hidden=true;sh.removeAttribute("data-k");return}
  sh.setAttribute("data-k",kind);sh.hidden=false;var html="";
  var head=function(title){return '<div class="axr-shh"><b>'+title+'</b><button class="axr-ib" data-x="1" aria-label="'+esc(t3("Close","Закрыть","Yopish"))+'">'+SVG.x+'</button></div>'};
  if(kind==="toc"){var cur=this.cur?this.tocIndexAt(this.cur.s,(this.sec(this.cur.s).pages[this.cur.p]||[{b:0}])[0].b):-1,M=this.marks();
    html=head(esc(this.meta.t))+'<div class="axr-tabs"><button class="on" data-tab="c">'+esc(t3("Contents","Оглавление","Mundarija"))+'</button><button data-tab="b">'+esc(t3("Bookmarks","Закладки","Xatchoʻplar"))+' <i>'+M.length+'</i></button></div>'+
     '<div class="axr-list" data-p="c">'+(this.book.toc.length?this.book.toc.map(function(t,i){return '<button class="axr-ti d'+t[3]+(i===cur?" on":"")+'" data-s="'+t[1]+'" data-b="'+t[2]+'">'+esc(t[0])+'</button>'}).join(""):'<p class="axr-empty">'+esc(t3("This book has no chapters.","В этой книге нет глав.","Bu kitobda boblar yoʻq."))+'</p>')+'</div>'+
     '<div class="axr-list" data-p="b" hidden>'+(M.length?M.map(function(m,i){return '<div class="axr-bmi"><button class="axr-ti" data-s="'+m.s+'" data-b="'+m.b+'" data-o="'+(m.o||0)+'"><b>'+esc(m.ch||"")+'</b><small>'+esc(m.x||"")+'…</small></button><button class="axr-ib" data-del="'+i+'" aria-label="'+esc(t3("Delete bookmark","Удалить закладку","Xatchoʻpni oʻchirish"))+'">'+SVG.x+'</button></div>'}).join(""):'<p class="axr-empty">'+esc(t3("No bookmarks yet. Tap the ribbon at the top to mark a page.","Закладок пока нет. Нажмите на ленточку вверху, чтобы отметить страницу.","Hozircha xatchoʻp yoʻq. Sahifani belgilash uchun yuqoridagi lentachani bosing."))+'</p>')+'</div>'}
  else if(kind==="aa"){var p=this.p;
    html=head(esc(t3("Appearance","Оформление","Koʻrinish")))+
     '<div class="axr-row axr-sz"><button data-sz="-1" aria-label="'+esc(t3("Smaller text","Мельче","Kichikroq"))+'"><span style="font-size:14px">A</span></button><span class="axr-szv">'+Math.round(this.fontPx)+' px</span><button data-sz="1" aria-label="'+esc(t3("Larger text","Крупнее","Kattaroq"))+'"><span style="font-size:22px">A</span></button></div>'+
     '<div class="axr-lab">'+esc(t3("Theme","Тема","Mavzu"))+'</div><div class="axr-row axr-themes">'+["auto"].concat(THEMES).map(function(t){var n={auto:t3("Auto","Авто","Avto"),paper:t3("Paper","Бумага","Qogʻoz"),sepia:t3("Sepia","Сепия","Sepiya"),gray:t3("Dusk","Сумерки","Shom"),night:t3("Night","Ночь","Tun")}[t];return '<button class="axr-th axr-th-'+t+(p.theme===t?" on":"")+'" data-th="'+t+'"><i></i><span>'+esc(n)+'</span></button>'}).join("")+'</div>'+
     '<div class="axr-lab">'+esc(t3("Font","Шрифт","Shrift"))+'</div><div class="axr-fonts">'+Object.keys(FONTS).map(function(k){return '<button class="'+(p.font===k?"on":"")+'" data-font="'+k+'" style="font-family:'+FONTS[k].css.replace(/"/g,"'")+'">'+esc(FONTS[k].n)+'</button>'}).join("")+'</div>'+
     '<div class="axr-lab">'+esc(t3("Line spacing","Межстрочный интервал","Qator oraligʻi"))+'</div><div class="axr-seg">'+[t3("Compact","Плотно","Zich"),t3("Normal","Обычно","Oddiy"),t3("Airy","Свободно","Keng")].map(function(n,i){return '<button data-lh="'+i+'" class="'+(p.lh===i?"on":"")+'">'+esc(n)+'</button>'}).join("")+'</div>'+
     '<div class="axr-lab">'+esc(t3("Margins","Поля","Hoshiyalar"))+'</div><div class="axr-seg">'+[t3("Narrow","Узкие","Tor"),t3("Normal","Обычные","Oddiy"),t3("Wide","Широкие","Keng")].map(function(n,i){return '<button data-mg="'+i+'" class="'+(p.margins===i?"on":"")+'">'+esc(n)+'</button>'}).join("")+'</div>'+
     '<div class="axr-lab">'+esc(t3("Page turn","Перелистывание","Varaqlash"))+'</div><div class="axr-seg">'+[["curl",t3("Curl","Загиб","Buklanish")],["slide",t3("Slide","Сдвиг","Surilish")],["none",t3("None","Без анимации","Animatsiyasiz")]].map(function(x){return '<button data-turn="'+x[0]+'" class="'+(p.turn===x[0]?"on":"")+'">'+esc(x[1])+'</button>'}).join("")+'</div>'+
     '<label class="axr-sw"><input type="checkbox" data-just'+(p.just?" checked":"")+'><span>'+esc(t3("Justify text","Выравнивать по ширине","Matnni ikki tomonga tekislash"))+'</span></label>'+
     (window.innerWidth>=980?'<label class="axr-sw"><input type="checkbox" data-spread'+(p.spread!=="single"?" checked":"")+'><span>'+esc(t3("Two pages side by side","Две страницы рядом","Ikki sahifa yonma-yon"))+'</span></label>':'')}
  else if(kind==="search"){html=head(esc(t3("Search in this book","Поиск по книге","Kitob ichidan qidirish")))+'<input class="axr-q" type="search" placeholder="'+esc(t3("Word or phrase","Слово или фраза","Soʻz yoki ibora"))+'" autocomplete="off" lang="'+esc(this.lang)+'"><div class="axr-list axr-res"></div>'}
  sh.innerHTML='<div class="axr-shc">'+html+'</div>';
  var box=sh.querySelector(".axr-shc");
  sh.onclick=function(e){if(e.target===sh||e.target.closest("[data-x]")){self.sheet(null);return}
    var tab=e.target.closest("[data-tab]");if(tab){box.querySelectorAll("[data-tab]").forEach(function(b){b.classList.toggle("on",b===tab)});box.querySelectorAll(".axr-list").forEach(function(l){l.hidden=l.getAttribute("data-p")!==tab.getAttribute("data-tab")});return}
    var del=e.target.closest("[data-del]");if(del){self.marks().splice(+del.getAttribute("data-del"),1);AXL.save();self.sheet(null);self.sheet("toc");box=sh.querySelector(".axr-shc");var bt=box.querySelector('[data-tab="b"]');if(bt)bt.click();self.show(self.cur.s,self.cur.p);return}
    var ti=e.target.closest(".axr-ti");if(ti){self.sheet(null);self.goPos({s:+ti.getAttribute("data-s"),b:+ti.getAttribute("data-b"),o:+(ti.getAttribute("data-o")||0)});self.setChrome(false);return}
    var P=self.p,ch=false;
    var sz=e.target.closest("[data-sz]");if(sz){var ns=P.size+(+sz.getAttribute("data-sz"));if(ns>=0&&ns<SIZES.length){P.size=ns;ch=true}}
    var th=e.target.closest("[data-th]");if(th){P.theme=th.getAttribute("data-th");self.applyPrefs();AXL.save();box.querySelectorAll("[data-th]").forEach(function(b){b.classList.toggle("on",b===th)});return}
    var fo=e.target.closest("[data-font]");if(fo){P.font=fo.getAttribute("data-font");ch=true}
    var lh=e.target.closest("[data-lh]");if(lh){P.lh=+lh.getAttribute("data-lh");ch=true}
    var mg=e.target.closest("[data-mg]");if(mg){P.margins=+mg.getAttribute("data-mg");ch=true}
    var tu=e.target.closest("[data-turn]");if(tu){P.turn=tu.getAttribute("data-turn");AXL.save();box.querySelectorAll("[data-turn]").forEach(function(b){b.classList.toggle("on",b===tu)});return}
    if(ch){AXL.save();self.applyPrefs();self.fontsReady().then(function(){self.relayout();var v=box.querySelector(".axr-szv");if(v)v.textContent=Math.round(self.fontPx)+" px";["font","lh","mg"].forEach(function(k){box.querySelectorAll("[data-"+k+"]").forEach(function(b){var val=b.getAttribute("data-"+k);b.classList.toggle("on",k==="font"?val===P.font:k==="lh"?+val===P.lh:+val===P.margins)})})})}};
  sh.onchange=function(e){var P=self.p;if(e.target.hasAttribute("data-just")){P.just=e.target.checked?1:0;AXL.save();self.applyPrefs();self.relayout()}if(e.target.hasAttribute("data-spread")){P.spread=e.target.checked?"auto":"single";AXL.save();self.relayout()}};
  if(kind==="search"){var q=box.querySelector(".axr-q"),res=box.querySelector(".axr-res");setTimeout(function(){q.focus()},60);
    q.oninput=function(){clearTimeout(self._sq);self._sq=setTimeout(function(){self.search(q.value,res)},220)}}
  if(kind==="toc"){var on=box.querySelector(".axr-ti.on");if(on)setTimeout(function(){on.scrollIntoView({block:"center"})},30)}};
Reader.prototype.search=function(q,res){q=(q||"").trim();if(q.length<2){res.innerHTML="";return}
  var b=this.book,out=[],ql=q.toLowerCase(),tpl=document.createElement("div");
  for(var s=0;s<b.sec.length&&out.length<120;s++){if(b.sec[s].toLowerCase().indexOf(ql)<0&&b.sec[s].replace(/<[^>]+>/g,"").toLowerCase().indexOf(ql)<0)continue;tpl.innerHTML=b.sec[s];var kids=tpl.children;
    for(var k=0;k<kids.length&&out.length<120;k++){var tx=kids[k].textContent,i=tx.toLowerCase().indexOf(ql);if(i<0)continue;out.push({s:s,b:k,o:Math.max(0,i),x:tx.slice(Math.max(0,i-50),i+q.length+70),ch:this.chapterAt(s,k),i:i})}}
  res.innerHTML=out.length?'<p class="axr-cnt">'+out.length+(out.length>=120?"+":"")+' '+AXL.pl(out.length,"match","matches","совпадение","совпадения","совпадений","ta topilma")+'</p>'+out.map(function(r){var x=esc(r.x),re=new RegExp("("+q.replace(/[.*+?^${}()|[\]\\]/g,"\\$&")+")","ig");return '<button class="axr-ti" data-s="'+r.s+'" data-b="'+r.b+'" data-o="'+r.o+'"><b>'+esc(r.ch)+'</b><small>…'+x.replace(re,"<mark>$1</mark>")+'…</small></button>'}).join(""):'<p class="axr-empty">'+esc(t3("Nothing found.","Ничего не найдено.","Hech narsa topilmadi."))+'</p>'};

/* ---------- scrubber ---------- */
Reader.prototype.posAtPct=function(f){var b=this.book,target=f*b.total,acc=0;for(var s=0;s<b.sec.length;s++){if(acc+b.len[s]>=target||s===b.sec.length-1){return {s:s,frac:b.len[s]?(target-acc)/b.len[s]:0}}acc+=b.len[s]}return {s:0,frac:0}};
Reader.prototype.scrubPreview=function(v){this._scrubbing=true;var r=this.posAtPct(v/1000),tocI=this.tocIndexAt(r.s,0),toc=this.book.toc;var lab=tocI>=0?toc[tocI][0]:"";
  var info=this.root.querySelector(".axr-pgi");info.textContent=(lab?lab+" · ":"")+Math.round(v/10)+"%"};
Reader.prototype.scrubGo=function(v){this._scrubbing=false;var r=this.posAtPct(v/1000),n=this.nPages(r.s),p=Math.min(n-1,Math.floor(r.frac*n));if(this.spread)p-=p%2;this.show(r.s,p)};

/* ---------- end of book ---------- */
Reader.prototype.endCard=function(){var self=this,fin=!!AXL.st().fin[this.id],pop=this.root.querySelector(".axr-pop");
  pop.innerHTML='<div class="axr-popc axr-end"><div class="axr-endi">✦</div><h3>'+esc(t3("You reached the end","Вы дочитали до конца","Siz oxirigacha oʻqidingiz"))+'</h3><p>'+esc(this.meta.t)+' · '+esc(this.meta.a)+'</p>'+
   (fin?'<p class="axr-done">'+esc(t3("Marked as finished","Отмечено как прочитанное","Oʻqilgan deb belgilangan"))+'</p>':'<button class="btn pri" data-fin="1">'+esc(t3("Mark as finished · +25 XP","Отметить как прочитанное · +25 XP","Oʻqildi deb belgilash · +25 XP"))+'</button>')+
   '<button class="btn" data-lib="1">'+esc(t3("Back to the library","Вернуться в библиотеку","Kutubxonaga qaytish"))+'</button></div>';pop.hidden=false;
  pop.onclick=function(e){if(e.target===pop){pop.hidden=true;return}if(e.target.closest("[data-fin]")){AXL.markFinished(self.id);try{if(typeof toast==="function")toast(t3("Finished! +25 XP","Прочитано! +25 XP","Oʻqildi! +25 XP"))}catch(_){}pop.hidden=true;self.close()}if(e.target.closest("[data-lib]")){pop.hidden=true;location.hash="#/library"}}};
})();
