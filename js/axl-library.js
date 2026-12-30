/* =====================================================================
   AXIOM Library — the shelves, the book page and the reader route
     #/library                 shelves, search, collections
     #/library?c=<shelf>       one shelf      ?col=<id> a collection
     #/library?q=<text>        search         ?s=mine   my books
     #/book/<id>               the book page (contents, edition, actions)
     #/reader/<id>             opens the page-turning reader (axl-reader.js)
   Covers are drawn in CSS from the shelf colour, so 240 books cost no
   image downloads. Book files load only when someone opens a book.
   ===================================================================== */
(function(){
var AXL=window.AXL;if(!AXL)return;
var t3=AXL.t3,esc=AXL.esc,num=AXL.num,L=AXL.L,tx=AXL.tx;

/* ---------------- helpers ---------------- */
function hash(s){var h=2166136261;for(var i=0;i<s.length;i++){h^=s.charCodeAt(i);h=Math.imul(h,16777619)}return h>>>0}
function cat(id){for(var i=0;i<AXL.cats.length;i++)if(AXL.cats[i].id===id)return AXL.cats[i];return {id:id,n:{en:id},h:220}}
function col(id){for(var i=0;i<(AXL.cols||[]).length;i++)if(AXL.cols[i].id===id)return AXL.cols[i];return null}
function loc(b){var l=L();return l==="ru"?b.ru:l==="uz"?b.uz:""}
function blurb(b){var l=L();return b.bl?(l==="ru"?b.bl[1]:l==="uz"?b.bl[2]:b.bl[0]):""}
function fold(s){return String(s||"").toLowerCase().normalize("NFD").replace(/[̀-ͯ]/g,"").replace(/[ʻʼ'’‘`]/g,"")}
function minutes(b){return Math.max(5,Math.round(b.w/230))}
function readTime(b){var m=minutes(b);if(m<60)return t3(m+" min",m+" мин",m+" daq");var h=m/60;h=h<10?Math.round(h*2)/2:Math.round(h);return t3(h+" h",String(h).replace(".",",")+" ч",String(h).replace(".",",")+" soat")}
function pages(b){return Math.max(8,Math.round(b.w/260))}
function qs(){var q=(location.hash.split("?")[1]||""),o={};q.split("&").forEach(function(kv){if(!kv)return;var i=kv.indexOf("=");o[decodeURIComponent(i<0?kv:kv.slice(0,i))]=i<0?"":decodeURIComponent(kv.slice(i+1).replace(/\+/g," "))});return o}
function setQs(o){var p=[];for(var k in o)if(o[k])p.push(k+"="+encodeURIComponent(o[k]));history.replaceState(null,"","#/library"+(p.length?"?"+p.join("&"):""))}
function words(){var n=0;AXL.books.forEach(function(b){n+=b.w});return n}
function bigNum(n){var m=n/1e6;var s=(Math.round(m*10)/10).toString();return t3(s+" million",s.replace(".",",")+" млн",s.replace(".",",")+" mln")}
var SV={
 search:'<svg viewBox="0 0 24 24" aria-hidden="true"><circle cx="11" cy="11" r="6.5"/><path d="M16 16l4.5 4.5"/></svg>',
 heart:'<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 20s-7.5-4.6-7.5-10.2A4.3 4.3 0 0 1 12 7.3a4.3 4.3 0 0 1 7.5 2.5C19.5 15.4 12 20 12 20z"/></svg>',
 check:'<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M5 12.5l4.5 4.5L19 7.5"/></svg>',
 dice:'<svg viewBox="0 0 24 24" aria-hidden="true"><rect x="4" y="4" width="16" height="16" rx="4"/><circle cx="9" cy="9" r="1.2"/><circle cx="15" cy="15" r="1.2"/><circle cx="15" cy="9" r="1.2"/><circle cx="9" cy="15" r="1.2"/></svg>',
 book:'<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M4 5.5C6.5 4.3 9.5 4.3 12 6c2.5-1.7 5.5-1.7 8-.5V19c-2.5-1.2-5.5-1.2-8 .5-2.5-1.7-5.5-1.7-8-.5z"/><path d="M12 6v13.5"/></svg>',
 arrow:'<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M9 5l7 7-7 7"/></svg>',
 back:'<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M15 5l-7 7 7 7"/></svg>',
 x:'<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M6 6l12 12M18 6L6 18"/></svg>'};

/* ---------------- covers ---------------- */
AXL.cover=function(b,big){var c=cat(b.c),h=hash(b.id),v=h%6,hue=(c.h+((h>>4)%36)-18+360)%360;
  var parts=b.t.split(/:\s+/),main=parts[0],sub=parts.slice(1).join(": ");
  if(/^(The )?(First Six Books of )?Euclid/.test(main))sub=sub||"Books I–VI";
  var n=main.length,lz=n<=12?"s":n<=26?"m":n<=44?"l":"x";
  var au=b.a.replace(/ \(ed\.\)$/,"");
  return '<div class="bkc bkc-v'+v+(big?" bkc-big":"")+'" style="--h:'+hue+'" aria-hidden="true"><div class="bkc-in">'+
    '<span class="bkc-o"></span><b class="bkc-t" data-l="'+lz+'">'+esc(main)+'</b>'+(sub?'<span class="bkc-s">'+esc(sub)+'</span>':'')+
    '<i class="bkc-a">'+esc(au)+'</i></div></div>'};

function card(b,opt){opt=opt||{};var p=AXL.progress(b.id),fin=AXL.st().fin[b.id],lt=loc(b);
  return '<a class="axl-bk" href="#/book/'+b.id+'" data-id="'+b.id+'">'+AXL.cover(b)+
    (fin?'<span class="axl-fin" title="'+esc(t3("Finished","Прочитано","Oʻqilgan"))+'">'+SV.check+'</span>':'')+
    '<span class="axl-bkm"><b>'+esc(lt&&opt.loc!==false?lt:b.t)+'</b><small>'+esc(b.a)+'</small>'+
    (p>0&&!fin?'<span class="axl-pbar"><i style="width:'+Math.max(3,Math.round(p*100))+'%"></i></span>':'')+'</span></a>'}
function shelf(title,list,more,cls){if(!list.length)return "";
  return '<section class="axl-shelf'+(cls?" "+cls:"")+'"><div class="axl-sh-h"><h2>'+title+'</h2>'+(more?'<a href="'+more[0]+'" class="axl-more">'+more[1]+SV.arrow+'</a>':'')+'</div>'+
    '<div class="axl-row" role="list">'+list.map(function(b){return card(b)}).join("")+'</div></section>'}
function grid(list){return '<div class="axl-grid">'+list.map(function(b){return card(b)}).join("")+'</div>'}

/* ---------------- #/library ---------------- */
function viewLibrary(a){var q=qs(),B=AXL.books;
  try{el("tbTitle").textContent=t3("Library","Библиотека","Kutubxona")}catch(e){}
  if(!B.length){a.innerHTML='<div class="axl"><p class="axl-empty">'+t3("The library is loading…","Библиотека загружается…","Kutubxona yuklanmoqda…")+'</p></div>';return}
  var feat=pickFeatured();
  var chips='<nav class="axl-chips" aria-label="'+esc(t3("Shelves","Полки","Javonlar"))+'"><button data-c=""'+(!q.c&&!q.col&&!q.s?' class="on"':'')+'>'+t3("All","Все","Hammasi")+'</button>'+
    (AXL.st().want.length||Object.keys(AXL.st().pos).length?'<button data-s="mine"'+(q.s==="mine"?' class="on"':'')+'>'+t3("My books","Мои книги","Mening kitoblarim")+'</button>':'')+
    AXL.cats.map(function(c){return '<button data-c="'+c.id+'" style="--h:'+c.h+'"'+(q.c===c.id?' class="on"':'')+'>'+esc(tx(c.n))+'</button>'}).join("")+'</nav>';
  a.innerHTML='<div class="axl">'+
    '<header class="axl-hero"><div class="axl-hero-t"><span class="axl-eye">'+SV.book+'AXIOM '+t3("Library","Библиотека","Kutubxona")+'</span>'+
      '<h1>'+t3("Great books, complete and free","Великие книги — полностью и бесплатно","Buyuk kitoblar — toʻliq va bepul")+'</h1>'+
      '<p>'+num(B.length)+' '+AXL.pl(B.length,"book","books","книга","книги","книг","ta kitob")+' · '+bigNum(words())+' '+t3("words","слов","soʻz")+' · '+t3("real page turns","настоящее перелистывание","haqiqiy varaqlash")+'</p>'+
      '<label class="axl-search">'+SV.search+'<input type="search" enterkeyhint="search" autocomplete="off" placeholder="'+esc(t3("Title or author","Название или автор","Nomi yoki muallif"))+'" value="'+esc(q.q||"")+'"><button class="axl-clr" type="button" aria-label="'+esc(t3("Clear","Очистить","Tozalash"))+'"'+(q.q?'':' hidden')+'>'+SV.x+'</button></label></div>'+
      '<div class="axl-hero-art" aria-hidden="true">'+feat.map(function(b,i){return '<a href="#/book/'+b.id+'" tabindex="-1" class="axl-ha axl-ha'+i+'">'+AXL.cover(b,1)+'</a>'}).join("")+'</div></header>'+
    chips+'<div class="axl-body"></div></div>';
  var body=a.querySelector(".axl-body"),inp=a.querySelector(".axl-search input"),clr=a.querySelector(".axl-clr");
  function paint(){var q=qs();body.innerHTML=q.q?searchView(q.q):q.col?colView(q.col):q.c?catView(q.c,q.o):q.s==="mine"?mineView():homeView();wire(body)}
  var tmr;inp.addEventListener("input",function(){clearTimeout(tmr);tmr=setTimeout(function(){var v=inp.value.trim();clr.hidden=!v;setQs(v?{q:v}:{});a.querySelectorAll(".axl-chips button").forEach(function(x){x.classList.toggle("on",!v&&x.getAttribute("data-c")==="")});paint()},120)});
  clr.onclick=function(){inp.value="";clr.hidden=true;setQs({});paint();inp.focus()};
  a.querySelectorAll(".axl-chips button").forEach(function(btn){btn.onclick=function(){var c=btn.getAttribute("data-c"),s=btn.getAttribute("data-s");inp.value="";clr.hidden=true;
    setQs(s?{s:s}:c?{c:c}:{});a.querySelectorAll(".axl-chips button").forEach(function(x){x.classList.toggle("on",x===btn)});paint();
    var top=a.querySelector(".axl-chips");if(top&&top.getBoundingClientRect().top<0)top.scrollIntoView({block:"start"});
    try{btn.scrollIntoView({inline:"center",block:"nearest",behavior:"smooth"})}catch(e){}}});
  paint();
  var on=a.querySelector(".axl-chips .on");if(on)try{on.scrollIntoView({inline:"center",block:"nearest"})}catch(e){}}

function pickFeatured(){var d=new Date(),seed=d.getFullYear()*400+d.getMonth()*32+d.getDate(),pool=["pride-and-prejudice","crime-and-punishment","the-republic","on-the-origin-of-species","the-count-of-monte-cristo","meditations","alice-in-wonderland","relativity","war-and-peace","the-rubaiyat","travels-in-central-asia","frankenstein","the-great-gatsby","the-odyssey","flatland","jane-eyre"],out=[];
  for(var i=0;i<3;i++){var b=AXL.byId(pool[(seed+i*5)%pool.length]);if(b&&out.indexOf(b)<0)out.push(b)}
  while(out.length<3&&AXL.books[out.length])out.push(AXL.books[out.length]);return out}

function homeView(){var s=AXL.st(),h="";
  var rd=AXL.reading().slice(0,10).map(function(x){return x.b});
  if(rd.length)h+=continueBlock(rd);
  var want=s.want.map(AXL.byId).filter(Boolean);
  if(want.length)h+=shelf(t3("Want to read","Хочу прочитать","Oʻqimoqchiman"),want.slice(0,14),want.length>6?["#/library?s=mine",t3("All","Все","Hammasi")]:null);
  h+=colsBlock();
  AXL.cats.forEach(function(c,i){var list=AXL.books.filter(function(b){return b.c===c.id});
    h+=shelf(esc(tx(c.n)),list.slice(0,14),["#/library?c="+c.id,t3("See all","Все","Hammasi")+" · "+list.length]);
    if(i===3)h+=shortBlock();
    if(i===6)h+=textbooksTile()});
  h+=sourceNote();return h}
function continueBlock(list){var b=list[0],p=AXL.progress(b.id);
  return '<section class="axl-cont"><div class="axl-sh-h"><h2>'+t3("Continue reading","Продолжить чтение","Oʻqishni davom ettirish")+'</h2></div>'+
    '<div class="axl-cont-main"><a class="axl-cm" href="#/reader/'+b.id+'">'+AXL.cover(b)+'<span class="axl-cm-t"><small>'+esc(tx(cat(b.c).n))+'</small><b>'+esc(b.t)+'</b><i>'+esc(b.a)+'</i>'+
      '<span class="axl-pbar big"><i style="width:'+Math.max(2,Math.round(p*100))+'%"></i></span><em>'+Math.round(p*100)+'% · '+t3("Tap to open where you stopped","Откроется там, где вы остановились","Toʻxtagan joyingizdan ochiladi")+'</em></span></a>'+
    (list.length>1?'<div class="axl-row axl-row-s">'+list.slice(1).map(function(x){return card(x)}).join("")+'</div>':'')+'</div></section>'}
function colsBlock(){var cs=(AXL.cols||[]).filter(function(c){return c.b.length>=4});if(!cs.length)return "";
  return '<section class="axl-shelf"><div class="axl-sh-h"><h2>'+t3("Collections","Подборки","Toʻplamlar")+'</h2></div><div class="axl-cols">'+cs.map(function(c){
    var bs=c.b.slice(0,3).map(AXL.byId).filter(Boolean);
    return '<a class="axl-col" href="#/library?col='+c.id+'" style="--h:'+c.h+'"><span class="axl-col-t"><b>'+esc(tx(c.n))+'</b><small>'+esc(tx(c.d))+'</small><em>'+c.b.length+' '+AXL.pl(c.b.length,"book","books","книга","книги","книг","ta kitob")+'</em></span>'+
      '<span class="axl-col-art">'+bs.map(function(b){return AXL.cover(b)}).join("")+'</span></a>'}).join("")+'</div></section>'}
function shortBlock(){var list=AXL.books.filter(function(b){return b.w<26000}).sort(function(x,y){return x.w-y.w});
  return shelf(t3("Short reads · under two hours","Коротко · меньше двух часов","Qisqa · ikki soatdan kam"),list.slice(0,16),null,"axl-short")}
function textbooksTile(){return '<a class="axl-tbk" href="#/textbooks"><span class="axl-tbk-i">'+SV.book+'</span><span><b>'+t3("Your AXIOM textbooks","Ваши учебники AXIOM","AXIOM darsliklaringiz")+'</b><small>'+t3("Every AXIOM subject as a book, written for this course.","Каждый предмет AXIOM в виде книги, написанной для этого курса.","AXIOMdagi har bir fan shu kurs uchun yozilgan kitob shaklida.")+'</small></span>'+SV.arrow+'</a>'}
function sourceNote(){return '<p class="axl-src">'+t3("Every book here is complete and free. Texts come from Project Gutenberg: they are in the public domain in the United States, and every author and translator died before 1956.","Все книги здесь полные и бесплатные. Тексты взяты из проекта «Гутенберг»: они находятся в общественном достоянии в США, а все авторы и переводчики умерли до 1956 года.","Bu yerdagi barcha kitoblar toʻliq va bepul. Matnlar «Gutenberg» loyihasidan olingan: ular AQShda jamoat mulki hisoblanadi, barcha mualliflar va tarjimonlar 1956-yilgacha vafot etgan.")+'</p>'}

var SORTS=[["","Library order","Порядок полки","Javon tartibi"],["t","Title","Название","Nomi"],["s","Shortest first","Сначала короткие","Avval qisqalari"],["y","Oldest first","Сначала старые","Avval eskilari"]];
function yr(b){var y=String(b.y),m=y.match(/(\d+)(st|nd|rd|th)? ?century/i),n=m?(+m[1]-1)*100+50:+(y.match(/\d+/)||[0])[0];return /BC/.test(y)?-n:n}
function catView(id,o){var c=cat(id),list=AXL.books.filter(function(b){return b.c===id});
  if(o==="t")list.sort(function(x,y){return x.t.localeCompare(y.t)});else if(o==="s")list.sort(function(x,y){return x.w-y.w});else if(o==="y")list.sort(function(x,y){return yr(x)-yr(y)});
  return '<div class="axl-ph" style="--h:'+c.h+'"><h2>'+esc(tx(c.n))+'</h2><span>'+list.length+' '+AXL.pl(list.length,"book","books","книга","книги","книг","ta kitob")+'</span>'+
    '<div class="axl-sort">'+SORTS.map(function(s){return '<button data-o="'+s[0]+'"'+((o||"")===s[0]?' class="on"':'')+'>'+t3(s[1],s[2],s[3])+'</button>'}).join("")+'</div></div>'+grid(list)}
function colView(id){var c=col(id);if(!c)return grid(AXL.books);var list=c.b.map(AXL.byId).filter(Boolean);
  return '<div class="axl-ph axl-ph-col" style="--h:'+c.h+'"><h2>'+esc(tx(c.n))+'</h2><p>'+esc(tx(c.d))+'</p></div>'+grid(list)}
function mineView(){var s=AXL.st(),h="",rd=AXL.reading().map(function(x){return x.b}),want=s.want.map(AXL.byId).filter(Boolean),fin=Object.keys(s.fin).map(AXL.byId).filter(Boolean);
  if(rd.length)h+='<div class="axl-ph"><h2>'+t3("Reading now","Читаю сейчас","Hozir oʻqiyapman")+'</h2></div>'+grid(rd);
  if(want.length)h+='<div class="axl-ph"><h2>'+t3("Want to read","Хочу прочитать","Oʻqimoqchiman")+'</h2></div>'+grid(want);
  if(fin.length)h+='<div class="axl-ph"><h2>'+t3("Finished","Прочитано","Oʻqilgan")+' · '+fin.length+'</h2></div>'+grid(fin);
  return h||'<p class="axl-empty">'+t3("Books you open, save or finish will appear here.","Здесь появятся книги, которые вы откроете, сохраните или дочитаете.","Siz ochgan, saqlagan yoki oʻqib tugatgan kitoblar shu yerda koʻrinadi.")+'</p>'}
function searchView(q){var f=fold(q).split(/\s+/).filter(Boolean),list=AXL.books.filter(function(b){var hay=fold(b.t+" "+b.a+" "+b.ru+" "+b.uz+" "+(b.tr||"")+" "+tx(cat(b.c).n));return f.every(function(w){return hay.indexOf(w)>=0})});
  return '<div class="axl-ph"><h2>'+(list.length?list.length+' '+AXL.pl(list.length,"result","results","результат","результата","результатов","ta natija"):t3("Nothing found","Ничего не найдено","Hech narsa topilmadi"))+'</h2></div>'+
    (list.length?grid(list):'<p class="axl-empty">'+t3("Try an author's surname, or a word from the title.","Попробуйте фамилию автора или слово из названия.","Muallif familiyasi yoki nomdagi bir soʻzni sinab koʻring.")+'</p>')}
function wire(root){root.querySelectorAll(".axl-sort button").forEach(function(b){b.onclick=function(){var q=qs();q.o=b.getAttribute("data-o");setQs(q);
  var body=root;body.innerHTML=catView(q.c,q.o);wire(body)}})}

/* ---------------- #/book/<id> ---------------- */
function viewBook(a,id){var b=AXL.byId(id);
  if(!b){a.innerHTML='<div class="axl"><p class="axl-empty">'+t3("This book is not in the library.","Этой книги нет в библиотеке.","Bu kitob kutubxonada yoʻq.")+' <a href="#/library">'+t3("Open the library","Открыть библиотеку","Kutubxonani ochish")+'</a></p></div>';return}
  try{el("tbTitle").textContent=b.t}catch(e){}
  var c=cat(b.c),lt=loc(b);
  a.innerHTML='<div class="axl axl-bp" style="--h:'+c.h+'">'+
    '<a class="axl-crumb" href="#/library">'+SV.back+t3("Library","Библиотека","Kutubxona")+'</a>'+
    '<div class="axl-bp-top"><div class="axl-bp-cov">'+AXL.cover(b,1)+'</div><div class="axl-bp-info">'+
      '<a class="axl-eye" href="#/library?c='+c.id+'">'+esc(tx(c.n))+'</a><h1>'+esc(b.t)+'</h1>'+(lt&&lt!==b.t?'<p class="axl-lt">'+esc(lt)+'</p>':'')+
      '<p class="axl-by">'+esc(b.a)+' · '+esc(String(b.y))+'</p>'+
      '<div class="axl-facts"><span><b>≈ '+num(pages(b))+'</b>'+t3("pages in print","стр. в печати","bosma sahifa")+'</span><span><b>'+readTime(b)+'</b>'+t3("to read","на чтение","oʻqish uchun")+'</span><span><b>'+num(b.w)+'</b>'+t3("words","слов","soʻz")+'</span>'+(b.img?'<span><b>'+b.img+'</b>'+t3("pictures","иллюстр.","rasm")+'</span>':'')+'</div>'+
      '<div class="axl-acts"><a class="axl-read" href="#/reader/'+b.id+'"></a><button class="axl-ib axl-want" type="button"></button><button class="axl-ib axl-done" type="button"></button></div>'+
    '</div></div>'+
    '<p class="axl-blurb">'+esc(blurb(b))+'</p>'+
    '<section class="axl-toc"><h2>'+t3("Contents","Оглавление","Mundarija")+'</h2><div class="axl-toc-b"><div class="axl-sk"></div><div class="axl-sk"></div><div class="axl-sk"></div></div></section>'+
    '<section class="axl-ed"><h2>'+t3("About this edition","Об этом издании","Ushbu nashr haqida")+'</h2><dl>'+
      (b.tr?'<dt>'+t3("Translated by","Перевод","Tarjimon")+'</dt><dd>'+esc(b.tr)+'</dd>':'')+(b.il?'<dt>'+t3("Illustrated by","Иллюстрации","Rassom")+'</dt><dd>'+esc(b.il)+'</dd>':'')+
      '<dt>'+t3("Language","Язык","Til")+'</dt><dd>'+t3("English","Английский","Ingliz tili")+'</dd>'+
      '<dt>'+t3("Source","Источник","Manba")+'</dt><dd><a href="https://www.gutenberg.org/ebooks/'+b.pg+'" target="_blank" rel="noopener">Project Gutenberg eBook #'+b.pg+'</a></dd>'+
      '<dt>'+t3("Download","Загрузка","Yuklab olish")+'</dt><dd>'+num(b.kb)+' KB · '+t3("saved for offline reading after you open it","сохраняется для чтения офлайн после открытия","ochilgandan keyin oflayn oʻqish uchun saqlanadi")+'</dd></dl>'+
      '<p class="axl-lic">This eBook is for the use of anyone anywhere in the United States and most other parts of the world at no cost and with almost no restrictions whatsoever. You may copy it, give it away or re-use it under the terms of the Project Gutenberg License included with this eBook or online at <a href="https://www.gutenberg.org/license" target="_blank" rel="noopener">www.gutenberg.org/license</a>. '+
      t3("AXIOM removed the Project Gutenberg header and licence pages and re-set the text for reading on screens.","AXIOM убрал служебные страницы и лицензию проекта «Гутенберг» из текста и заново сверстал его для чтения с экрана.","AXIOM «Gutenberg» loyihasining xizmat va litsenziya sahifalarini olib tashlab, matnni ekrandan oʻqish uchun qayta sahifaladi.")+'</p></section>'+
    shelf(t3("More from this shelf","Ещё с этой полки","Shu javondan yana"),AXL.books.filter(function(x){return x.c===b.c&&x.id!==b.id}).slice(0,14),["#/library?c="+b.c,t3("See all","Все","Hammasi")])+
  '</div>';
  paintActs(a,b);
  a.querySelector(".axl-want").onclick=function(){var on=AXL.toggleWant(b.id);paintActs(a,b);try{toast(on?t3("Added to Want to read","Добавлено в «Хочу прочитать»","«Oʻqimoqchiman»ga qoʻshildi"):t3("Removed from Want to read","Убрано из «Хочу прочитать»","«Oʻqimoqchiman»dan olib tashlandi"))}catch(e){}};
  a.querySelector(".axl-done").onclick=function(){var was=!!AXL.st().fin[b.id];AXL.markFinished(b.id,!was);paintActs(a,b);try{toast(was?t3("Marked as not finished","Отметка «прочитано» снята","«Oʻqilgan» belgisi olib tashlandi"):t3("Finished! +25 XP","Прочитано! +25 XP","Oʻqildi! +25 XP"))}catch(e){}};
  var box=a.querySelector(".axl-toc-b");
  AXL.load(b.id).then(function(o){if(!box.isConnected)return;var toc=(o.toc||[]).filter(function(t){return t[3]<=1});
    if(!toc.length){box.innerHTML='<p class="axl-empty sm">'+t3("This book has no chapters — it reads as one piece.","В этой книге нет глав — она читается целиком.","Bu kitobda boblar yoʻq — u yaxlit oʻqiladi.")+'</p>';return}
    var N=10;function list(all){return (all?toc:toc.slice(0,N)).map(function(t){var i=o.toc.indexOf(t);return '<button type="button" data-i="'+i+'" class="d'+t[3]+'"><span>'+esc(t[0])+'</span>'+SV.arrow+'</button>'}).join("")+
      (!all&&toc.length>N?'<button type="button" class="axl-toc-all">'+t3("Show all","Показать всё","Hammasini koʻrsatish")+' · '+toc.length+'</button>':'')}
    box.innerHTML=list(false);
    box.onclick=function(e){var x=e.target.closest("button");if(!x)return;if(x.classList.contains("axl-toc-all")){box.innerHTML=list(true);return}
      var t=o.toc[+x.getAttribute("data-i")];if(t){AXL._at={s:t[1],b:t[2],o:0};location.hash="#/reader/"+b.id}}},
   function(){if(box.isConnected)box.innerHTML='<p class="axl-empty sm">'+t3("Could not load the contents. Check your connection.","Не удалось загрузить оглавление. Проверьте соединение.","Mundarijani yuklab boʻlmadi. Internetni tekshiring.")+'</p>'})}
function paintActs(a,b){var p=AXL.progress(b.id),fin=!!AXL.st().fin[b.id],w=AXL.isWant(b.id);
  var r=a.querySelector(".axl-read");r.innerHTML=SV.book+'<span>'+(p>0&&!fin?t3("Continue","Продолжить","Davom ettirish")+' · '+Math.round(p*100)+'%':fin?t3("Read again","Перечитать","Qayta oʻqish"):t3("Read","Читать","Oʻqish"))+'</span>';
  var wb=a.querySelector(".axl-want");wb.innerHTML=SV.heart+'<span>'+t3("Want to read","Хочу прочитать","Oʻqimoqchiman")+'</span>';wb.classList.toggle("on",w);wb.setAttribute("aria-pressed",w);
  var db=a.querySelector(".axl-done");db.innerHTML=SV.check+'<span>'+(fin?t3("Finished","Прочитано","Oʻqilgan"):t3("Mark finished","Отметить прочитанной","Oʻqildi deb belgilash"))+'</span>';db.classList.toggle("on",fin);db.setAttribute("aria-pressed",fin)}

/* ---------------- #/reader/<id> ---------------- */
var lastHash="";
function viewReaderRoute(a,id){var b=AXL.byId(id);if(!b){viewBook(a,id);return}
  if(!a.querySelector('.axl-bp[data-id="'+id+'"]')){viewBook(a,id);var bp=a.querySelector(".axl-bp");if(bp)bp.setAttribute("data-id",id)}
  var at=AXL._at;AXL._at=null;
  AXL.openReader(id,at);var r=AXL.reader();if(r)r._fromApp=!!lastHash&&!/^#\/reader\//.test(lastHash)}
window.addEventListener("hashchange",function(e){var h=location.hash;
  if(!/^#\/reader\//.test(h)&&AXL.reader())AXL.closeReader();
  try{lastHash=e.oldURL?"#"+(e.oldURL.split("#")[1]||""):lastHash}catch(_){}});
/* refresh the page under the reader when it closes (progress, buttons) */
var _close=AXL.closeReader;AXL.closeReader=function(){_close.apply(this,arguments);var a=el("app"),m=location.hash.match(/^#\/book\/([^?]+)/);if(a&&m&&AXL.byId(m[1])&&a.querySelector(".axl-bp"))paintActs(a,AXL.byId(m[1]))};

/* ---------------- register ---------------- */
if(typeof UROUTES!=="undefined"){
  UROUTES.library=[function(a){viewLibrary(a)},tri("Library","Библиотека","Kutubxona")];
  UROUTES.book=[function(a,p){viewBook(a,p[1])},tri("Book","Книга","Kitob")];
  UROUTES.reader=[function(a,p){viewReaderRoute(a,p[1])},tri("Reading","Чтение","Oʻqish")];
  if(typeof QGENERIC!=="undefined"){QGENERIC.library=1;QGENERIC.book=1;QGENERIC.reader=1}}
try{if(typeof NO_TR==="string"&&NO_TR.indexOf(".axl")<0)NO_TR+=",.axl,.axr"}catch(e){}
/* the menu (desktop side bar and the phone "More" sheet) */
try{var LB="Library";if(typeof RU!=="undefined"&&!RU[LB])RU[LB]="Библиотека";if(typeof UZ!=="undefined"&&!UZ[LB])UZ[LB]="Kutubxona";
  if(typeof NAV!=="undefined"&&!NAV.some(function(x){return x[0]==="/library"}))NAV.splice(1,0,["/library",LB,"library"]);
  if(typeof SIMPLE_NAV!=="undefined"&&SIMPLE_NAV.indexOf("/library")<0)SIMPLE_NAV.splice(1,0,"/library");
  if(typeof TITLES!=="undefined")TITLES.library=LB;
  if(typeof navInit==="function")navInit()}catch(e){}

/* desktop side bar: first item of "Your journey" */
function sideNav(){var sn=el("snav");if(!sn)return;var g=sn.querySelector('.ngrp[data-g="ujour"] .ngrp-b');if(!g||g.querySelector('[data-q="/library"]'))return;
  g.insertAdjacentHTML("afterbegin",'<a href="#/library" data-q="/library">'+(typeof ic==="function"?ic("library"):"")+'<span>'+t3("AXIOM Library","Библиотека AXIOM","AXIOM kutubxonasi")+'</span></a>');
  if(/^#\/(library|book|reader)\b/.test(location.hash)){var x=g.querySelector('[data-q="/library"]');if(x)x.classList.add("on")}}
if(typeof navInit==="function"){var _ni=navInit;navInit=function(){var r=_ni.apply(this,arguments);try{sideNav()}catch(e){}return r};try{sideNav()}catch(e){}}

/* "Continue reading" on Today */
if(typeof viewHome==="function"){var _vh=viewHome;viewHome=function(a){var r=_vh.apply(this,arguments);try{homeCard(a||el("app"))}catch(e){}return r}}
function homeCard(a){if(!a||a.querySelector(".axl-today"))return;var rd=AXL.reading();
  var b=rd.length?rd[0].b:null,h;
  if(b){var p=AXL.progress(b.id);h='<a class="axl-today" href="#/reader/'+b.id+'">'+AXL.cover(b)+'<span><small>'+t3("Continue reading","Продолжить чтение","Oʻqishni davom ettirish")+'</small><b>'+esc(b.t)+'</b><i>'+esc(b.a)+' · '+Math.round(p*100)+'%</i><span class="axl-pbar"><i style="width:'+Math.max(2,Math.round(p*100))+'%"></i></span></span>'+SV.arrow+'</a>'}
  else{var f=pickFeatured()[0];if(!f)return;h='<a class="axl-today" href="#/book/'+f.id+'">'+AXL.cover(f)+'<span><small>'+t3("From the AXIOM Library","Из библиотеки AXIOM","AXIOM kutubxonasidan")+'</small><b>'+esc(f.t)+'</b><i>'+esc(blurb(f))+'</i></span>'+SV.arrow+'</a>'}
  var anchor=a.querySelector(".axh")||a.querySelector(".axi-greet")||a.querySelector(".t-head");if(anchor)anchor.insertAdjacentHTML("afterend",h);else a.insertAdjacentHTML("afterbegin",h)}

AXL.viewLibrary=viewLibrary;AXL.viewBook=viewBook;
})();
