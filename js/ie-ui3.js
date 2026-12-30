/* =====================================================================
   AXIOM · IELTS Studio — pages (part 3): the big library
   #/ielts/topics            topic bank by category, with search
   #/ielts/articles          every article on every topic
   #/ielts/art/<topic>/<n>   article reader (topic words highlighted,
                             ideas to use in Task 2, read aloud)
   Topic page tab "Articles", extra parts for the hub and for each Task 2
   type page (all model essays of that type).
   Articles are practice texts, so they stay in English; everything
   around them is in English, Russian and Uzbek.
   ===================================================================== */
(function(){
if(!window.IE||!IE.pages)return;
var t3=IE.t3,tx=IE.tx,E=IE.esc;

/* ---------- icons for topic emoji the app did not know (one stroke path each, 24×24) ---------- */
if(window.ICONS&&typeof EMO!=="undefined"){
 var NI={train:"M7 3h10a3 3 0 0 1 3 3v8a3 3 0 0 1-3 3H7a3 3 0 0 1-3-3V6a3 3 0 0 1 3-3z M4 10h16 M8.5 13.5h.01 M15.5 13.5h.01 M9 17l-2 4 M15 17l2 4",
  briefcase:"M4 8h16a1 1 0 0 1 1 1v10a1 1 0 0 1-1 1H4a1 1 0 0 1-1-1V9a1 1 0 0 1 1-1z M9 8V6a2 2 0 0 1 2-2h2a2 2 0 0 1 2 2v2 M3 13h18",
  coins:"M9 6a6 2.5 0 1 0 12 0a6 2.5 0 1 0-12 0 M9 6v4c0 1.4 2.7 2.5 6 2.5s6-1.1 6-2.5V6 M3 13a6 2.5 0 1 0 12 0a6 2.5 0 1 0-12 0 M3 13v5c0 1.4 2.7 2.5 6 2.5s6-1.1 6-2.5v-5",
  building:"M5 21V4a1 1 0 0 1 1-1h8a1 1 0 0 1 1 1v17 M15 9h3a1 1 0 0 1 1 1v11 M3 21h18 M8 7h4 M8 11h4 M8 15h4",
  plane:"M10.5 4.5a1.5 1.5 0 0 1 3 0V9l7 4v2l-7-2v4.5l2 1.5v1.5l-3.5-1-3.5 1V19l2-1.5V13l-7 2v-2l7-4z"};
 for(var k in NI)if(!ICONS[k])ICONS[k]=NI[k];
 Object.assign(EMO,{"🚆":"train","💼":"briefcase","🪙":"coins","🏢":"building","🏙":"building","✈":"plane","📺":"news","👨‍👩‍👧":"users","👵":"hourglass","🍲":"burger","🐾":"owl","⚽":"run",
  "🎨":"palette","👫":"venn","🧳":"bag","🏮":"lamp","👗":"shirt","⛅":"cloud","🫂":"hearts","🎵":"music","📜":"scroll","📈":"trendUp","🛰":"satellite"});
 try{EMO_RE=new RegExp("("+Object.keys(EMO).sort(function(a,b){return b.length-a.length}).map(function(k){return k.replace(/[.*+?^${}()|[\]\\]/g,"\\$&")}).join("|")+")\\uFE0F?","g")}catch(e){}}

/* ---------- categories ---------- */
IE.CATS=[
 ["soc","🏛️",tri("Society & people","Общество и люди","Jamiyat va odamlar")],
 ["work","🎓",tri("Education, work & money","Образование, работа и деньги","Taʼlim, ish va pul")],
 ["sci","🔬",tri("Science & technology","Наука и технологии","Fan va texnologiya")],
 ["env","🌿",tri("Environment & nature","Природа и экология","Atrof-muhit va tabiat")],
 ["cult","🎭",tri("Culture, media & arts","Культура, медиа и искусство","Madaniyat, media va sanʼat")],
 ["life","💚",tri("Health & lifestyle","Здоровье и образ жизни","Salomatlik va turmush tarzi")],
 ["me","🗣️",tri("Everyday life · Speaking","Повседневная жизнь · Speaking","Kundalik hayot · Speaking")]];
var CATMAP={environment:"env",animals:"env",technology:"sci",socialmedia:"sci",science:"sci",education:"work",work:"work",health:"life",food:"life",sport:"life",
 ageing:"soc",crime:"soc",government:"soc",globalisation:"soc",cities:"soc",family:"soc",media:"cult",culture:"cult",history:"cult",tourism:"cult"};
IE.catOf=function(t){return t.cat||CATMAP[t.id]||"soc"};

/* ---------- helpers ---------- */
function strip(h){return String(h||"").replace(/<[^>]+>/g," ")}
function wc(paras){var s=strip((paras||[]).join(" ")).trim();return s?s.split(/\s+/).length:0}
IE.artWords=function(A){return wc(A.paras)};
function mins(n){return Math.max(1,Math.round(n/200))}
function allArts(){var out=[];IE.topics.forEach(function(t){(t.arts||[]).forEach(function(A,i){out.push({t:t,a:A,i:i,key:t.id+":"+i})})});return out}
IE.allArts=allArts;
function arSt(){var s=IE.st();s.ar=s.ar||{};return s.ar}
function totals(){var A=allArts(),w=0;A.forEach(function(x){w+=wc(x.a.paras)});var es=0,pr=0;IE.topics.forEach(function(t){es+=IE.samplesOf(t).length;pr+=(t.write||[]).length});
 return {topics:IE.topics.length,arts:A.length,words:w,essays:es,prompts:pr,vocab:IE.vocabAll().length}}
IE.totals=totals;
function num(n){return String(n).replace(/\B(?=(\d{3})+(?!\d))/g," ")}
function tcard(t){var s=IE.st(),vs=IE.vocabAll(t.id),ln=vs.filter(function(v){var x=IE.vstate(v.id);return x&&x.box>=3}).length,rd=s.sc["r:"+t.id],ar=arSt(),nA=(t.arts||[]).length,rA=(t.arts||[]).filter(function(a,i){return ar[t.id+":"+i]}).length,nS=IE.samplesOf(t).length;
 return '<a class="ie-tcard'+(s.seen[t.id]?" seen":"")+'" href="#/ielts/topic/'+t.id+'" style="--c:'+(t.c||"#7f9cff")+'" data-q="'+E((tx(t.title)+" "+(t.title.en||"")+" "+(t.title.ru||"")+" "+(t.title.uz||"")+" "+strip(tx(t.dek))).toLowerCase())+'"><span class="ie-tc-em">'+t.em+'</span><b>'+E(tx(t.title))+'</b><small>'+E(tx(t.dek))+'</small>'+
  '<span class="ie-tc-meta">'+(nA?'<span title="'+t3("articles","статьи","maqolalar")+'">📰 '+(rA?rA+'/':'')+nA+'</span>':'')+(nS?'<span title="'+t3("model essays","образцы эссе","namuna esselar")+'">✍️ '+nS+'</span>':'')+'<span title="'+t3("words learned","слов выучено","oʻrganilgan soʻzlar")+'">🗂️ '+ln+'/'+vs.length+'</span>'+(rd?'<span title="'+t3("reading score","результат чтения","oʻqish natijasi")+'">📖 '+rd.s+'/'+rd.n+'</span>':'')+'</span></a>'}
IE.tcard=tcard;
function catChips(cur,cnt){return '<div class="ie-cats" role="tablist"><button class="ie-cat'+(cur==="all"?" on":"")+'" data-c="all">'+t3("All","Все","Hammasi")+'</button>'+IE.CATS.map(function(c){var n=IE.topics.filter(function(t){return IE.catOf(t)===c[0]}).length;if(cnt)n=cnt(c[0]);return n?'<button class="ie-cat'+(cur===c[0]?" on":"")+'" data-c="'+c[0]+'">'+c[1]+' '+E(tx(c[2]))+' <em>'+n+'</em></button>':''}).join("")+'</div>'}

/* ======================= TOPIC BANK ======================= */
IE.pages.topics=function(a){var T=totals(),cur=IE.q().c||"all";IE.title(t3("Topic bank","Банк тем","Mavzular banki"));
 a.innerHTML='<div class="ie">'+IE.crumb([[t3("Topics","Темы","Mavzular")]])+
  '<section class="ie-hero sm"><h1>'+t3("IELTS topic bank","Банк тем IELTS","IELTS mavzular banki")+'</h1><p>'+t3("Every topic that keeps coming back in IELTS Writing, Speaking and Reading. Each one has ideas for both sides, long articles to read, an exam passage with questions, words with translations, Task 2 questions with model essays, and speaking questions.","Все темы, которые снова и снова встречаются в IELTS Writing, Speaking и Reading. В каждой — идеи за и против, большие статьи, экзаменационный текст с вопросами, слова с переводом, вопросы Task 2 с образцами эссе и вопросы для говорения.","IELTS Writing, Speaking va Readingda qayta-qayta chiqadigan barcha mavzular. Har birida — ikki tomon uchun gʻoyalar, katta maqolalar, savollari bor imtihon matni, tarjimali soʻzlar, namuna esseli Task 2 savollari va gapirish savollari.")+'</p>'+
  '<div class="ie-stats">'+[[T.topics,IE.pl(T.topics,"topic","topics","тема","темы","тем","mavzu")],[T.arts,IE.pl(T.arts,"article","articles","статья","статьи","статей","maqola")],[num(T.words),IE.pl(T.words,"word in articles","words in articles","слово в статьях","слова в статьях","слов в статьях","maqolalardagi soʻz")],[T.essays,IE.pl(T.essays,"model essay","model essays","образец эссе","образца эссе","образцов эссе","namuna esse")],[T.prompts,IE.pl(T.prompts,"Task 2 question","Task 2 questions","вопрос Task 2","вопроса Task 2","вопросов Task 2","Task 2 savoli")],[T.vocab,IE.pl(T.vocab,"topic word","topic words","слово по темам","слова по темам","слов по темам","mavzuli soʻz")]].map(function(x){return '<div><b>'+x[0]+'</b><small>'+x[1]+'</small></div>'}).join("")+'</div></section>'+
  '<div class="ie-find"><label class="ie-search">'+ic("search")+'<input id="ieTq" type="search" autocomplete="off" placeholder="'+E(t3("Find a topic: transport, art, money…","Найти тему: транспорт, искусство, деньги…","Mavzuni toping: transport, sanʼat, pul…"))+'"></label>'+catChips(cur)+'</div>'+
  '<div id="ieTb">'+IE.CATS.map(function(c){var L=IE.topics.filter(function(t){return IE.catOf(t)===c[0]});return L.length?'<section class="ie-sec ie-catsec" data-cat="'+c[0]+'"><h2>'+c[1]+' '+E(tx(c[2]))+' <small>'+L.length+'</small></h2><div class="ie-tgrid">'+L.map(tcard).join("")+'</div></section>':''}).join("")+
  '<p class="ie-empty" id="ieTnone" hidden>'+t3("No topic matches. Try another word.","Ничего не найдено. Попробуй другое слово.","Hech narsa topilmadi. Boshqa soʻzni sinab koʻring.")+'</p></div></div>';
 var qi=a.querySelector("#ieTq");
 function apply(){var v=(qi.value||"").trim().toLowerCase(),any=false;a.querySelectorAll(".ie-catsec").forEach(function(sec){var okC=cur==="all"||sec.getAttribute("data-cat")===cur,vis=0;
   sec.querySelectorAll(".ie-tcard").forEach(function(c){var ok=okC&&(!v||c.getAttribute("data-q").indexOf(v)>-1);c.hidden=!ok;if(ok)vis++});sec.hidden=!vis;if(vis)any=true});a.querySelector("#ieTnone").hidden=any}
 qi.oninput=apply;
 a.querySelectorAll(".ie-cat").forEach(function(b){b.onclick=function(){cur=b.getAttribute("data-c");a.querySelectorAll(".ie-cat").forEach(function(x){x.classList.toggle("on",x===b)});try{history.replaceState(null,"","#/ielts/topics"+(cur==="all"?"":"?c="+cur))}catch(e){}apply()}});
 apply()};

/* ======================= ARTICLES TAB ======================= */
function artCard(t,A,i,o){o=o||{};var n=wc(A.paras),r=arSt()[t.id+":"+i];
 return '<a class="ie-acard'+(r?" read":"")+'" href="#/ielts/art/'+t.id+'/'+(i+1)+'" style="--c:'+(t.c||"#7f9cff")+'" data-q="'+E((A.title+" "+(A.sub||"")+" "+tx(t.title)+" "+(t.title.en||"")).toLowerCase())+'">'+
  (o.topic?'<span class="ie-ac-t">'+t.em+' '+E(tx(t.title))+'</span>':'<span class="ie-ac-n">'+(i+1)+'</span>')+
  '<b>'+E(A.title)+'</b>'+(A.sub?'<small>'+E(A.sub)+'</small>':'')+'<span class="ie-ac-m">'+num(n)+' '+IE.pl(n,"word","words","слово","слова","слов","soʻz")+' · '+mins(n)+' '+t3("min","мин","daq")+(r?' · <i>✓ '+t3("read","прочитано","oʻqildi")+'</i>':'')+'</span></a>'}
IE.ttab.arts=function(b,t){var L=t.arts||[];
 b.innerHTML='<div class="ie-arts"><p class="ie-sub">'+t3("Long magazine-style articles on this topic. Read them for ideas and examples you can use in your essays and in Speaking Part 3 — the topic words are highlighted.","Большие статьи в журнальном стиле на эту тему. Читай их ради идей и примеров для эссе и Speaking Part 3 — слова темы подсвечены.","Shu mavzudagi jurnal uslubidagi katta maqolalar. Ularni esse va Speaking Part 3 uchun gʻoya va misollar olish uchun oʻqing — mavzu soʻzlari ajratib koʻrsatilgan.")+'</p><div class="ie-alist">'+L.map(function(A,i){return artCard(t,A,i)}).join("")+'</div></div>'};

/* ======================= ARTICLE READER ======================= */
function marker(t){var V=(t.vocab||[]).map(function(v,i){return {w:v[0],i:i}}).filter(function(x){return x.w&&x.w.length>2}).sort(function(a,b){return b.w.length-a.w.length});
 if(!V.length)return function(h){return h};
 var esc=function(s){return s.replace(/[.*+?^${}()|[\]\\]/g,"\\$&")},rx=new RegExp("\\b("+V.map(function(x){return esc(x.w)}).join("|")+")(s|es|d|ed)?\\b","gi"),used={},idx={};V.forEach(function(x){idx[x.w.toLowerCase()]=x.i});
 return function(h){return String(h).split(/(<[^>]+>)/).map(function(seg){if(!seg||seg.charAt(0)==="<")return seg;return seg.replace(rx,function(m,w){var k=w.toLowerCase();if(used[k]||idx[k]==null)return m;used[k]=1;return '<mark class="ie-gw" tabindex="0" role="button" data-vi="'+idx[k]+'">'+m+'</mark>'})}).join("")}}
IE.pages.art=function(a,id){var parts=location.hash.split("?")[0].split("/"),t=IE.find("topics",parts[3]||id),n=Math.max(1,parseInt(parts[4],10)||1);
 var L=t&&t.arts||[],A=L[n-1];if(!t||!A){a.innerHTML='<div class="ie"><p>'+t3("Article not found.","Статья не найдена.","Maqola topilmadi.")+' <a href="#/ielts/articles">←</a></p></div>';return}
 var key=t.id+":"+(n-1),words=wc(A.paras),mk=marker(t),W=(t.write||[]).slice(0,3);IE.title(A.title);
 var others=L.map(function(x,i){return i===n-1?"":artCard(t,x,i)}).join("");
 a.innerHTML='<div class="ie ie-artpage">'+IE.crumb([[t3("Articles","Статьи","Maqolalar"),"#/ielts/articles"],[tx(t.title),"#/ielts/topic/"+t.id+"?tab=arts"],[String(n)]])+
  '<article class="ie-article" style="--c:'+(t.c||"#7f9cff")+'"><header><a class="ie-art-topic" href="#/ielts/topic/'+t.id+'">'+t.em+' '+E(tx(t.title))+'</a><h1>'+E(A.title)+'</h1>'+(A.sub?'<p class="ie-art-sub">'+E(A.sub)+'</p>':'')+
  '<div class="ie-art-meta"><span>'+num(words)+' '+IE.pl(words,"word","words","слово","слова","слов","soʻz")+'</span><span>'+mins(words)+' '+t3("min read","мин чтения","daqiqa oʻqish")+'</span><span>'+t3("Article ","Статья ","Maqola ")+n+'/'+L.length+'</span></div>'+
  '<div class="ie-art-tools"><button class="btn sm" id="ieArSay">'+ic("volume")+'<span>'+t3("Read aloud","Читать вслух","Ovoz chiqarib oʻqish")+'</span></button><button class="btn sm ghost" id="ieArHl" aria-pressed="true">'+ic("sparkles")+'<span>'+t3("Topic words","Слова темы","Mavzu soʻzlari")+'</span></button></div></header>'+
  '<div class="ie-art-body prose" id="ieArB">'+A.paras.map(function(p){return '<p>'+mk(p)+'</p>'}).join("")+'</div>'+
  (A.keys&&A.keys.length?'<section class="ie-art-keys"><h3>'+ic("bulb")+' '+t3("Ideas you can use in Task 2 and Speaking Part 3","Идеи для Task 2 и Speaking Part 3","Task 2 va Speaking Part 3 uchun gʻoyalar")+'</h3><ul class="prose">'+A.keys.map(function(k){return '<li>'+k+'</li>'}).join("")+'</ul></section>':'')+
  '<div id="ieArEnd" class="ie-art-end">'+(arSt()[key]?'✓ '+t3("You have read this article","Статья прочитана","Siz bu maqolani oʻqidingiz"):'')+'</div></article>'+
  (W.length?'<section class="ie-sec"><h2>'+ic("pen")+' '+t3("Now write about it","Теперь напиши об этом","Endi bu haqda yozing")+'</h2><div class="ie-drafts">'+W.map(function(w,i){return '<a class="ie-draft" href="#/ielts/write?k='+encodeURIComponent("t:"+t.id+":"+i)+'"><span class="ie-type">'+E(IE.typeName(w.t))+'</span><b class="prose">'+w.q+'</b><small>'+t3("write","написать","yozish")+' →</small></a>'}).join("")+'</div></section>':'')+
  (others?'<section class="ie-sec"><h2>'+ic("book")+' '+t3("More on this topic","Ещё по этой теме","Shu mavzu boʻyicha yana")+'</h2><div class="ie-alist">'+others+'</div></section>':'')+
  '<div class="ie-next">'+(n<L.length?'<a class="btn pri" href="#/ielts/art/'+t.id+'/'+(n+1)+'">'+t3("Next article","Следующая статья","Keyingi maqola")+' →</a>':'<a class="btn pri" href="#/ielts/topic/'+t.id+'?tab=write">'+t3("Write a Task 2 essay on this topic","Написать эссе Task 2 по теме","Shu mavzuda Task 2 esse yozish")+' →</a>')+'<a class="btn" href="#/ielts/articles">'+t3("All articles","Все статьи","Barcha maqolalar")+'</a></div></div>';
 var body=a.querySelector("#ieArB");
 /* topic words: tap for meaning and translation */
 var pop=null;function closePop(){if(pop){pop.remove();pop=null}}
 body.addEventListener("click",function(e){var m=e.target.closest("mark.ie-gw");if(!m){closePop();return}var v=(t.vocab||[])[+m.getAttribute("data-vi")];if(!v)return;closePop();
  var l=IE.lang(),tr=l==="ru"?v[4]:l==="uz"?v[5]:v[4]+" · "+v[5];pop=document.createElement("div");pop.className="ie-gpop";pop.setAttribute("role","dialog");
  pop.innerHTML='<div class="ie-gpop-h"><b>'+E(v[0])+'</b><i>'+E(v[1])+'</i><button class="ie-say" data-say="'+E(v[0])+'" aria-label="'+E(t3("Listen","Послушать","Tinglash"))+'">'+ic("volume")+'</button><button class="ie-gpop-x" aria-label="'+E(t3("Close","Закрыть","Yopish"))+'">✕</button></div><p>'+E(v[2])+'</p><small>'+E(tr)+'</small>';
  m.insertAdjacentElement("afterend",pop);IE.bindSay(pop);pop.querySelector(".ie-gpop-x").onclick=function(ev){ev.stopPropagation();closePop()}});
 body.addEventListener("keydown",function(e){if((e.key==="Enter"||e.key===" ")&&e.target.matches&&e.target.matches("mark.ie-gw")){e.preventDefault();e.target.click()}});
 var hl=a.querySelector("#ieArHl");hl.onclick=function(){var on=hl.getAttribute("aria-pressed")!=="true";hl.setAttribute("aria-pressed",on?"true":"false");body.classList.toggle("nohl",!on);closePop()};
 /* read aloud, paragraph by paragraph */
 var say=a.querySelector("#ieArSay"),reading=false;
 function stop(){reading=false;try{speechSynthesis.cancel()}catch(e){}body.querySelectorAll("p.speaking").forEach(function(p){p.classList.remove("speaking")});say.querySelector("span").textContent=t3("Read aloud","Читать вслух","Ovoz chiqarib oʻqish")}
 function readFrom(i){var ps=body.querySelectorAll("p");if(!reading||i>=ps.length){stop();return}ps.forEach(function(p){p.classList.remove("speaking")});ps[i].classList.add("speaking");
  try{var u=new SpeechSynthesisUtterance(ps[i].textContent),V=window.IEA&&IEA.voices?IEA.voices():[],gb=V.filter(function(v){return /GB/i.test(v.lang)})[0]||V[0];if(gb){u.voice=gb;u.lang=gb.lang}else u.lang="en-GB";u.rate=.95;u.onend=function(){readFrom(i+1)};u.onerror=function(){stop()};speechSynthesis.speak(u)}catch(e){stop()}}
 say.onclick=function(){if(!window.speechSynthesis){toast(t3("Your browser cannot read aloud.","Браузер не умеет читать вслух.","Brauzer ovoz chiqarib oʻqiy olmaydi."));return}if(reading){stop();return}closePop();reading=true;say.querySelector("span").textContent=t3("Stop","Стоп","Toʻxtatish");try{speechSynthesis.cancel()}catch(e){}readFrom(0)};
 window.addEventListener("hashchange",function h(){stop();window.removeEventListener("hashchange",h)});
 /* reaching the end marks the article as read (once) */
 var end=a.querySelector("#ieArEnd"),done=function(){var ar=arSt();if(ar[key])return;ar[key]=Date.now();IE.xp(5,"art:"+key);IE.save();end.textContent="✓ "+t3("You have read this article","Статья прочитана","Siz bu maqolani oʻqidingiz")};
 if(!arSt()[key]){if(window.IntersectionObserver){var io=new IntersectionObserver(function(es){es.forEach(function(x){if(x.isIntersecting){done();io.disconnect()}})},{rootMargin:"0px 0px -10% 0px"});io.observe(end)}else setTimeout(done,20000)}};

/* ======================= ARTICLES LIBRARY ======================= */
IE.pages.articles=function(a){var A=allArts(),T=totals(),ar=arSt(),cur=IE.q().c||"all",readN=A.filter(function(x){return ar[x.key]}).length;IE.title(t3("Articles","Статьи","Maqolalar"));
 a.innerHTML='<div class="ie">'+IE.crumb([[t3("Articles","Статьи","Maqolalar")]])+
  '<section class="ie-hero sm"><h1>'+t3("Articles library","Библиотека статей","Maqolalar kutubxonasi")+'</h1><p>'+t3("Big, magazine-style articles on every IELTS topic. Read one a day: you get ideas and examples for Task 2, topic words in context and the reading speed you need for the exam.","Большие статьи в журнальном стиле на все темы IELTS. Читай по одной в день: идеи и примеры для Task 2, слова темы в контексте и скорость чтения, нужная на экзамене.","Barcha IELTS mavzulari boʻyicha jurnal uslubidagi katta maqolalar. Kuniga bittadan oʻqing: Task 2 uchun gʻoya va misollar, kontekstdagi mavzu soʻzlari va imtihonga kerakli oʻqish tezligi.")+'</p>'+
  '<div class="ie-stats">'+[[T.arts,IE.pl(T.arts,"article","articles","статья","статьи","статей","maqola")],[num(T.words),IE.pl(T.words,"word to read","words to read","слово для чтения","слова для чтения","слов для чтения","oʻqish uchun soʻz")],[T.topics,IE.pl(T.topics,"topic","topics","тема","темы","тем","mavzu")],[readN,t3("read by you","прочитано вами","siz oʻqidingiz")]].map(function(x){return '<div><b>'+x[0]+'</b><small>'+x[1]+'</small></div>'}).join("")+'</div></section>'+
  '<div class="ie-find"><label class="ie-search">'+ic("search")+'<input id="ieAq" type="search" autocomplete="off" placeholder="'+E(t3("Search articles: cars, oceans, ebooks…","Поиск статей: машины, океаны, электронные книги…","Maqolalarni qidiring: mashinalar, okeanlar, elektron kitoblar…"))+'"></label>'+catChips(cur,function(k){return A.filter(function(x){return IE.catOf(x.t)===k}).length})+
  '<label class="ie-unread"><input type="checkbox" id="ieAu"> '+t3("Unread only","Только непрочитанные","Faqat oʻqilmaganlar")+'</label></div>'+
  IE.CATS.map(function(c){var L=A.filter(function(x){return IE.catOf(x.t)===c[0]});return L.length?'<section class="ie-sec ie-catsec" data-cat="'+c[0]+'"><h2>'+c[1]+' '+E(tx(c[2]))+' <small>'+L.length+'</small></h2><div class="ie-alist wide">'+L.map(function(x){return artCard(x.t,x.a,x.i,{topic:true}).replace('class="ie-acard','data-k="'+x.key+'" class="ie-acard')}).join("")+'</div></section>':''}).join("")+
  '<p class="ie-empty" id="ieAnone" hidden>'+t3("Nothing found.","Ничего не найдено.","Hech narsa topilmadi.")+'</p></div>';
 var qi=a.querySelector("#ieAq"),un=a.querySelector("#ieAu");
 function apply(){var v=(qi.value||"").trim().toLowerCase(),u=un.checked,any=false;a.querySelectorAll(".ie-catsec").forEach(function(sec){var okC=cur==="all"||sec.getAttribute("data-cat")===cur,vis=0;
   sec.querySelectorAll(".ie-acard").forEach(function(c){var ok=okC&&(!v||c.getAttribute("data-q").indexOf(v)>-1)&&(!u||!ar[c.getAttribute("data-k")]);c.hidden=!ok;if(ok)vis++});sec.hidden=!vis;if(vis)any=true});a.querySelector("#ieAnone").hidden=any}
 qi.oninput=apply;un.onchange=apply;
 a.querySelectorAll(".ie-cat").forEach(function(b){b.onclick=function(){cur=b.getAttribute("data-c");a.querySelectorAll(".ie-cat").forEach(function(x){x.classList.toggle("on",x===b)});try{history.replaceState(null,"","#/ielts/articles"+(cur==="all"?"":"?c="+cur))}catch(e){}apply()}});
 apply()};

/* ======================= HUB: the library at a glance ======================= */
var _home=IE.pages.home;
IE.pages.home=function(a){_home(a);var T=totals(),ar=arSt(),A=allArts(),readN=A.filter(function(x){return ar[x.key]}).length;
 var st=a.querySelector(".ie-stats");if(st)st.insertAdjacentHTML("beforeend",'<div><b>'+readN+'/'+T.arts+'</b><small>'+t3("articles read","статей прочитано","maqola oʻqildi")+'</small></div>');
 var pick=A.filter(function(x){return !ar[x.key]});if(pick.length>3){var d=IE.today();pick=[pick[d%pick.length],pick[(d*7+3)%pick.length],pick[(d*13+5)%pick.length]].filter(function(x,i,arr){return arr.indexOf(x)===i})}
 var html='<section class="ie-sec ie-libsec"><div class="ie-sec-h"><h2>'+ic("book")+' '+t3("Articles library","Библиотека статей","Maqolalar kutubxonasi")+'</h2><a href="#/ielts/articles">'+t3("All articles","Все статьи","Barcha maqolalar")+' →</a></div>'+
  '<p class="ie-sub">'+T.arts+' '+IE.pl(T.arts,"long article","long articles","большая статья","большие статьи","больших статей","ta katta maqola")+' · '+num(T.words)+' '+IE.pl(T.words,"word","words","слово","слова","слов","soʻz")+' · '+T.topics+' '+IE.pl(T.topics,"topic","topics","тема","темы","тем","mavzu")+' · '+T.essays+' '+IE.pl(T.essays,"model essay","model essays","образец эссе","образца эссе","образцов эссе","namuna esse")+'. '+t3("Today's picks:","Сегодня советуем:","Bugungi tavsiya:")+'</p>'+
  '<div class="ie-alist wide">'+pick.slice(0,3).map(function(x){return artCard(x.t,x.a,x.i,{topic:true})}).join("")+'</div></section>';
 var tb=a.querySelector('a[href="#/ielts/topics"]'),sec=tb&&tb.closest(".ie-sec");if(sec)sec.insertAdjacentHTML("afterend",html);else{var two=a.querySelector(".ie-two");if(two)two.insertAdjacentHTML("beforebegin",html)}};

/* ======================= TASK 2 TYPE PAGE: every model essay of this type ======================= */
var _w2=IE.pages.w2;
if(_w2)IE.pages.w2=function(a,id){_w2(a,id);var L=[];IE.topics.forEach(function(t){IE.samplesOf(t).forEach(function(m,i){if(m.t===id)L.push({t:t,m:m,i:i})})});if(!L.length)return;
 var host=a.querySelector(".ie");if(!host)return;
 host.insertAdjacentHTML("beforeend",'<section class="ie-sec"><h2>'+ic("award")+' '+t3("Model essays of this type on other topics","Образцы эссе этого типа на другие темы","Shu turdagi boshqa mavzulardagi namuna esselar")+' · '+L.length+'</h2><div class="ie-drafts">'+L.map(function(x){return '<a class="ie-draft" href="#/ielts/topic/'+x.t.id+'?tab=write&m='+x.i+'"><span class="ie-type">'+x.t.em+' '+E(tx(x.t.title))+' · band '+E(x.m.band||"7.5")+'</span><b class="prose">'+x.m.q+'</b><small>'+t3("read the model","читать образец","namunani oʻqish")+' →</small></a>'}).join("")+'</div></section>')};
})();
