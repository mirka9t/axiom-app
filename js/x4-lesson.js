/* =====================================================================
   AXIOM 4 — the lesson reader
   One calm column. The lesson opens step by step with one big button, so
   nothing is hidden behind menus and nobody meets a wall of text:
     cover → the lesson in plain words → worked examples you reveal line
     by line → questions with feedback → “go deeper” as a choice → finish
   Sources, in this order:
     X4H["unit/lesson"]  the new lessons in plain language (files js/h-*.js)
     lesson.h            the text the course already had, with the extra
                         “deeper” chapters after <!--nxd-->
     X4T                 Russian and Uzbek for text that existed only in
                         English (files js/t-*.js)
   ===================================================================== */
var X4H=window.X4H=window.X4H||{};
/* AXH4("ph-motion/l1", {en:{hook,html}, ru:{…}, uz:{…}}, {keep:1}) — keep:1 leaves the old main text after the new one */
function AXH4(key,o,opt){o._=opt||{};X4H[key]=o}
var X4T=window.X4T=window.X4T||{ru:{},uz:{}};
/* AXT4([[english, russian, uzbek], …]) */
function x4key(s){return String(s).replace(/&nbsp;| /g," ").replace(/&amp;/g,"&").replace(/&lt;/g,"<").replace(/&gt;/g,">").replace(/\s+/g," ").trim()}
function AXT4(rows){rows.forEach(function(r){var k=x4key(r[0]);if(r[1])X4T.ru[k]=r[1];if(r[2])X4T.uz[k]=r[2]})}
(function(){
var BD=document.body,R=null;
function lg(){return LANG()}
var FS=function(){return S.x4fs||2};
function top_(){var m=document.querySelector('.mainc');if(m)m.scrollTop=0;window.scrollTo(0,0)}

/* ---------- translation of text that exists only in English ---------- */
var TSEL="p,li,h2,h3,h4,h5,td,th,figcaption,.lab,.qc-q,.fbox,.tip,.trap,.note,.plainw,.eg,.cb-l,.cb-t,summary,dt,dd,.nxd-cap,.explain,.qc-lab,button,label span,.mini-h b,.sx-badge,blockquote,cite,.cb-q,.cb-a,.cb-n,div,span";
function looksEn(t){return typeof axDetectLang==="function"?axDetectLang(t)==="en":/\b(the|and|is|of|to)\b/i.test(t)}
X4.tr=function(root,l){if(l==="en")return 0;var D=X4T[l]||{},n=0,left=0;
  function go(e){if(e.nodeType!==1||/^(SVG|SCRIPT|STYLE|PRE|CODE|MATH)$/i.test(e.tagName)&&e.tagName.toLowerCase()!=="svg")return;
    if(e.tagName.toLowerCase()==="svg"){e.querySelectorAll("text").forEach(function(t){if(t.children.length)return;var v=D[x4key(t.textContent)];if(v)t.textContent=v.replace(/<[^>]+>/g,"")});return}
    var k=x4key(e.innerHTML);if(k&&D[k]!==undefined){e.innerHTML=D[k];n++;return}
    ["data-s","placeholder","title","aria-label"].forEach(function(a){var v=e.getAttribute(a);if(v){var w=D[x4key(v)];if(w)e.setAttribute(a,w)}});
    [].slice.call(e.childNodes).forEach(function(c){if(c.nodeType===3){var t=x4key(c.nodeValue);if(t.length>1&&D[t]!==undefined){var s=document.createElement("span");s.innerHTML=/^\s/.test(c.nodeValue)?" "+D[t]:D[t];if(/\s$/.test(c.nodeValue))s.innerHTML+=" ";c.parentNode.replaceChild(s,c);n++}else if(t.length>24&&looksEn(t))left++}else go(c)})}
  [].slice.call(root.children).forEach(go);return {n:n,left:left}};

/* ---------- small words ---------- */
function W(){return {cont:T3("Continue","Дальше","Davom etish"),start:T3("Start","Начать","Boshlash"),fin:T3("Finish the lesson","Закончить урок","Darsni tugatish"),
  ex:T3("Example","Пример","Misol"),step1:T3("Think first, then show the solution","Подумай, потом открой решение","Oʻylab koʻr, keyin yechimni och"),step:T3("Next step","Следующий шаг","Keyingi qadam"),all:T3("Show all","Показать всё","Hammasini koʻrsatish"),
  deep:T3("Go deeper","Идём глубже","Chuqurroq"),try_:T3("Your turn","Твоя очередь","Endi sen"),big:T3("The main idea","Главная мысль","Asosiy gʻoya"),nb:T3("Write it in your notebook","Запиши в тетрадь","Daftaringga yozib ol")}}
var LABS={"example":1,"worked example":1,"пример":1,"misol":1,"разбор примера":1,"yechilgan misol":1};

/* ---------- 1. cut a lesson into steps ---------- */
function text(n){return (n.textContent||"").replace(/\s+/g," ").trim()}
function words(n){return (text(n).match(/[\p{L}\p{N}]+/gu)||[]).length}
function cut(html,o){o=o||{};var box=document.createElement("div");box.innerHTML=html||"";box.querySelectorAll(".nxd-lang,.ax-uzsum-h").forEach(function(x){x.remove()});if(lg()!=="en")o.stat=X4.tr(box,lg());
  var secs=[],cur=null;function open(t,sub){cur={t:t||"",n:[],w:0,q:0,v:0};secs.push(cur)}open(o.first||"");var books=[];
  [].slice.call(box.childNodes).forEach(function(n){if(n.nodeType===8)return;if(n.nodeType===3){if(!n.nodeValue.trim())return;var p=document.createElement("p");p.textContent=n.nodeValue;n=p}if(n.nodeType!==1)return;var c=typeof n.className==="string"?n.className:"";
    if(/^H[23]$/.test(n.tagName)){var tt=n.innerHTML;if(/^(copybook notes|конспект|daftar)/i.test(text(n)))return;open(tt);return}
    if(/\bcb\b/.test(c)&&n.matches(".cb")){books.push(n);return}
    if(n.tagName==="DIV"&&!c&&n.children.length&&!n.id){[].slice.call(n.childNodes).forEach(function(k){if(k.nodeType===1){cur.n.push(k);cur.w+=words(k)}});return}
    cur.n.push(n);if(/\bqc\b/.test(c)){cur.q++}else if(/\bnxv\b|\bminilab\b/.test(c)||n.querySelector&&n.querySelector(".nxv,.minilab"))cur.v++;else cur.w+=words(n)});
  secs=secs.filter(function(s){return s.n.length});return {secs:secs,books:books,stat:o.stat}}
/* join tiny sections, split huge ones, end a step after its questions */
function steps(secs){var out=[],cur=null;function flush(){if(cur&&cur.n.length)out.push(cur);cur=null}
  secs.forEach(function(s){var special=/^(check your|проверь|oʻzingni|see it|посмотри в|amalda|summary|итог|xulosa|think it|подумай|oʻylab)/i.test(s.t.replace(/<[^>]+>/g,""));
    if(cur&&!special&&!cur.q&&!cur.v&&cur.w<58&&s.w<120&&cur.w+s.w<190){if(s.t){var h=document.createElement("h3");h.innerHTML=s.t;cur.n.push(h)}cur.n=cur.n.concat(s.n);cur.w+=s.w;cur.q+=s.q;cur.v+=s.v;return}
    flush();cur={t:s.t,n:[],w:0,q:0,v:0};var qRun=false;
    s.n.forEach(function(n){var isQ=n.matches&&n.matches(".qc"),w=words(n);
      if((cur.w>215&&w>18&&!isQ)||(qRun&&!isQ)){var t=cur.t;flush();cur={t:"",n:[],w:0,q:0,v:0,cont:t}}
      qRun=isQ;cur.n.push(n);if(isQ)cur.q++;else cur.w+=w})});
  flush();
  /* never leave a step with only one short line */
  for(var i=out.length-1;i>0;i--)if(!out[i].t&&out[i].w<22&&!out[i].q&&!out[i].v&&!out[i-1].q){out[i-1].n=out[i-1].n.concat(out[i].n);out[i-1].w+=out[i].w;out.splice(i,1)}
  return out}

/* ---------- 2. make the pieces pleasant ---------- */
/* a worked example becomes: the problem, then the steps on request */
function example(e){var w=W(),lab=e.querySelector(":scope>.lab"),title=lab?lab.innerHTML:"";if(lab)lab.remove();
  var plain=text({textContent:title.replace(/<[^>]+>/g,"")}).toLowerCase();title=title.replace(/^\s*(worked example|разбор примера|yechilgan misol)\s*[·:.-]*\s*/i,"");if(title&&title===title.toUpperCase()&&/[A-ZА-Я]{3}/.test(title)){title=title.charAt(0)+title.slice(1).toLowerCase()}if(LABS[plain]||!title.trim())title=w.ex;
  var blocks=e.querySelector("p,ul,ol,table,pre,figure,svg,h4,.qc,.fbox,div"),segs=[[]];
  if(!blocks){[].slice.call(e.childNodes).forEach(function(n){if(n.nodeName==="BR"){if(segs[segs.length-1].length)segs.push([])}else if(n.nodeType!==3||n.nodeValue.trim()||segs[segs.length-1].length)segs[segs.length-1].push(n)});segs=segs.filter(function(s){return s.some(function(n){return text(n).length>0||n.nodeType===1})})}
  var d=document.createElement("div");d.className="xe";d.innerHTML='<div class="xe-h">'+ic("pen")+'<span>'+title+'</span></div>';
  if(blocks||segs.length<3){var b=document.createElement("div");b.className="xe-q";b.style.fontWeight=450;[].slice.call(e.childNodes).forEach(function(n){b.appendChild(n)});d.appendChild(b);return d}
  var q=document.createElement("div");q.className="xe-q";segs[0].forEach(function(n){q.appendChild(n)});d.appendChild(q);var ol=document.createElement("ol");ol.className="xe-s";
  segs.slice(1).forEach(function(s,i){var li=document.createElement("li");li.hidden=true;li.setAttribute("data-n",i+1);s.forEach(function(n){li.appendChild(n)});li.innerHTML=li.innerHTML.replace(/^\s*(?:[•–-]|\d+[.)])\s+/,"");ol.appendChild(li)});d.appendChild(ol);
  d.insertAdjacentHTML("beforeend",'<div class="xe-n"><button type="button" class="x3b" data-st>'+ic("chevD")+'<span>'+w.step1+'</span></button><button type="button" class="all" data-al hidden>'+w.all+'</button></div>');return d}
function polish(root){
  root.querySelectorAll(".eg").forEach(function(e){if(e.closest(".cb,.nxv,.qc,.xe"))return;e.replaceWith(example(e))});
  root.querySelectorAll("table").forEach(function(t){if(!t.closest(".nxd-tabfig,.tw4,.nxv,.cb")){var w=document.createElement("div");w.className="tw4";t.parentNode.insertBefore(w,t);w.appendChild(t)}});
  root.querySelectorAll(".fbox").forEach(function(f){if(f.closest(".nxv,.cb"))return;try{X4.formula(f)}catch(e){}});
  root.querySelectorAll(".qc-lab").forEach(function(x){x.textContent=W().try_});
  root.querySelectorAll(".qc-row .btn.pri").forEach(function(x){x.textContent=T3("Check","Проверить","Tekshirish")});root.querySelectorAll(".qc-row .btn.ghost").forEach(function(x){x.textContent=T3("Show me","Показать","Koʻrsat")});root.querySelectorAll(".qc-row input").forEach(function(x){x.placeholder=T3("your answer","твой ответ","javobing")});
  root.querySelectorAll(".axn").forEach(function(n){if(!n.querySelector("svg"))n.innerHTML=AXI(n.getAttribute("data-m")||"happy",86,"")+'<div>'+n.innerHTML+'</div>'});
  root.querySelectorAll("[data-video]").forEach(function(v){if(window.X4M)v.outerHTML=X4M.inline(v.getAttribute("data-video"))||""})}
/* formulas: one per line; the older drawing code lost the · sign */
X4.formula=function(f){if(f._x4)return;f._x4=1;f.classList.add("x4f");var h=f.innerHTML;if(/<(?!\/?(b|i|em|strong|sub|sup|span|br)\b)/i.test(h))return;var parts=h.split(/<br\s*\/?>|\n| {4,}|(?:&nbsp;){3,}/i).map(function(x){return x.trim()}).filter(Boolean);f.innerHTML=parts.map(function(p){return '<span class="fseg">'+p+'</span>'}).join("")};

/* ---------- 3. build the lesson ---------- */
function build(u,l){var key=u.id+"/"+l.id,L=lg(),H=X4H[key],hv=H&&(H[L]||null),raw=typeof l.h==="string"?l.h:"",at=raw.indexOf("<!--nxd-->"),base=at<0?raw:raw.slice(0,at),deep=at<0?"":raw.slice(at+10),o={key:key,u:u,l:l,lead:"",main:[],deep:[],eng:false};
  /* lessons with only a short Uzbek summary: the summary is the lesson, the English text is an extra */
  if(L==="uz"&&/ax-uzsum/.test(base)){var t=document.createElement("div");t.innerHTML=base;var sm=t.querySelector(".ax-uzsum");if(sm){sm.remove();var hd=sm.querySelector(".ax-uzsum-h");if(hd)hd.remove();var rest=t.innerHTML;base=sm.innerHTML;o.alt=rest}}
  var a=null;if(hv){a=cut(hv.html);o.lead=hv.hook||"";if(H._.keep){var b0=cut(base);a.secs=a.secs.concat(b0.secs);a.books=b0.books}else a.books=cut(base).books}else{a=cut(base);
    /* the first paragraph is usually a good opening line: it goes on the cover */
    var s0=a.secs[0];if(s0&&!s0.t&&s0.n[0]&&s0.n[0].tagName==="P"&&words(s0.n[0])>7&&words(s0.n[0])<75&&(s0.n.length>1||a.secs.length>1)){o.lead=s0.n[0].innerHTML;s0.w-=words(s0.n[0]);s0.n.shift();if(!s0.n.length)a.secs.shift()}}
  o.main=steps(a.secs);if(o.main[0]&&!o.main[0].t&&o.main[0].w>30)o.main[0].t="";
  var bk=a.books.map(function(b,i){return {t:i?T3("Worked examples","Разобранные примеры","Yechilgan misollar"):W().nb,n:[b],w:40,q:0,v:0,book:1}});if(L==="en"&&bk.length)o.main.push(bk.shift());
  var d=cut(deep);if(o.alt){var al=cut(o.alt);d.secs=al.secs.concat(d.secs)}
  /* interactive pictures belong to the lesson itself, not to the extra part */
  var vis=[],rest2=[];d.secs.forEach(function(s){var only=s.v&&s.w<40;(only&&vis.length<2?vis:rest2).push(s)});if(vis.length){var vs=steps(vis),k=Math.max(1,Math.ceil(o.main.filter(function(x){return !x.book}).length*.6));[].splice.apply(o.main,[k,0].concat(vs))}
  o.deep=steps(rest2).concat(bk);if(L!=="en"&&o.deep.length){var te=0,tt=0;o.deep.forEach(function(s){s.n.forEach(function(n){var x=text(n),w=words(n);if(w>6){tt+=w;if(looksEn(x))te+=w}})});o.eng=tt>0&&te/tt>.3}
  if(L!=="en"){var me=0,mt=0;o.main.forEach(function(s){s.n.forEach(function(n){var w=words(n);if(w>6){mt+=w;if(looksEn(text(n)))me+=w}})});o.mainEn=mt>0&&me/mt>.35}
  /* questions: every main part ends with something to do */
  if(!o.main.some(function(s){return s.q})&&typeof uLessonQs==="function"){try{var Q=uLessonQs(u,l,2).filter(function(q){return q.t==="mc"});if(Q.length){var bx=document.createElement("div");bx.innerHTML=Q.map(function(q){return QCH(L,esc(q.q),q.c.map(function(c){return esc(String(c))}),q.a,esc(q.s||""))}).join("");polish(bx);o.main.push({t:T3("Check yourself","Проверь себя","Oʻzingni tekshir"),n:[].slice.call(bx.children),w:20,q:Q.length,v:0})}}catch(e){}}
  var qn=0;o.main.forEach(function(s){qn+=s.q});o.mins=X4.mins(u,l);var dw=0;o.deep.forEach(function(s){dw+=s.w});o.dmins=Math.max(2,Math.round(dw/130));o.q=qn;return o}

/* ---------- 4. draw ---------- */
function stepHTML(i){var d=document.createElement("section");d.className="xs";d.setAttribute("data-i",i);d.hidden=true;var s=R.st[i],b=document.createElement("div");b.className="xb no-gloss";if(s.t)b.innerHTML='<h2 class="t">'+s.t+'</h2>';s.n.forEach(function(n){b.appendChild(n)});polish(b);d.appendChild(b);return d}
function draw(a,u,l,li){var B=build(u,l),r=X4.realmOf(u.id),m=QMETA[r]||QMETA.math,w=W(),key=B.key,pos=S.lessons[key]?0:((S.lpos||{})[key]||0),V=window.X4M&&X4M.of(key);X4.tint(m.c1);BD.classList.add("x4-read");
  R={a:a,u:u,l:l,li:li,key:key,B:B,st:B.main.slice(),i:-1,deep:false,r:r,m:m,ck:0,ok:0,t0:Date.now()};
  a.innerHTML='<article class="xr fs'+FS()+'" style="--c:'+m.c1+'" lang="'+lg()+'"><div class="xr-top"><button type="button" class="ib" data-x aria-label="'+T3("Close the lesson","Закрыть урок","Darsni yopish")+'">'+ic("x")+'</button><div class="xr-pr" role="progressbar" aria-label="'+T3("Lesson progress","Прогресс урока","Dars jarayoni")+'"><i></i></div><button type="button" class="ib" data-say aria-label="'+T3("Read aloud","Читать вслух","Ovoz chiqarib oʻqish")+'">'+ic("volume")+'</button><button type="button" class="ib" data-mn aria-label="'+T3("Text and contents","Текст и содержание","Matn va mundarija")+'">'+ic("list")+'</button></div>'+
   '<div class="xr-in"><header class="xr-cv">'+X4.obj(r,"bob")+'<div class="wh"><b>'+esc(T(m.name))+'</b> · '+esc(u.title.replace(/ \(.*\)$/,""))+' · '+T3("lesson "+(li+1)+" of "+u.lessons.length,"урок "+(li+1)+" из "+u.lessons.length,(li+1)+"-dars, jami "+u.lessons.length+" ta")+'</div><h1>'+esc(l.t)+'</h1>'+(B.lead?'<div class="ld no-gloss">'+(/^\s*<(p|div)/.test(B.lead)?B.lead:'<p>'+B.lead+'</p>')+'</div>':'')+
   '<div class="mt"><span>'+ic("clock")+T3("about "+B.mins+" min","примерно "+B.mins+" мин","taxminan "+B.mins+" daqiqa")+'</span>'+(B.q?'<span>'+ic("target")+B.q+' '+T3(B.q===1?"question":"questions",B.q%10===1&&B.q%100!==11?"вопрос":B.q%10>1&&B.q%10<5&&(B.q%100<10||B.q%100>20)?"вопроса":"вопросов","ta savol")+'</span>':'')+(S.lessons[key]?'<span>'+ic("checkCircle")+T3("already done","уже пройден","tugatilgan")+'</span>':'')+'</div>'+
   (B.mainEn?'<p class="mt">'+T3("","Этот урок пока частично на английском.","Bu dars hozircha qisman ingliz tilida.")+'</p>':'')+(V?X4M.lessonCard(V):'')+'</header><div class="xr-b"></div></div>'+
   '<div class="xr-bt"><div><button type="button" class="axi-b" data-axi aria-label="'+T3("Ask Axi","Спросить Акси","Axidan soʻrash")+'">'+AXI("happy",48,"")+'</button><button type="button" class="x3b pri" data-go><span>'+w.start+'</span>'+ic("chevD")+'</button></div></div></article>';
  R.body=a.querySelector(".xr-b");R.go=a.querySelector("[data-go]");R.st.forEach(function(s,i){R.body.appendChild(stepHTML(i))});
  a.querySelector(".xr").onclick=click;top_();bar();
  if(pos>0&&pos<R.st.length){for(var i=0;i<=pos;i++)show(i,true);setTimeout(function(){var s=R&&R.body.querySelector('.xs[data-i="'+R.i+'"]');if(s)s.scrollIntoView()},60)}}
function bar(){var n=R.st.length+1,p=Math.round(100*(R.i+1)/n);var i=R.a.querySelector(".xr-pr i");i.style.width=Math.max(R.i<0?2:4,p)+"%";i.parentNode.setAttribute("aria-valuenow",p);var w=W(),last=R.i>=R.st.length-1,half=last&&!R.deep&&R.B.deep.length;
  R.go.innerHTML='<span>'+(R.i<0?w.start:half?T3("I'm done, next","Готово, дальше","Boʻldim, keyingisi"):last?w.fin:w.cont)+'</span>'+ic(last&&!half?"check":"chevD")}
function show(i,quiet){var s=R.body.querySelector('.xs[data-i="'+i+'"]');if(!s)return;s.hidden=false;if(!quiet)s.classList.add("new");R.i=Math.max(R.i,i);S.lpos=S.lpos||{};S.lpos[R.key]=Math.min(R.i,R.B.main.length-1);if(!quiet)saveS();bar();
  try{window.dispatchEvent(new Event("resize"))}catch(e){}}
function next(){hush();if(!R)return;if(R.i<R.st.length-1){show(R.i+1);var s=R.body.querySelector('.xs[data-i="'+R.i+'"]');s.scrollIntoView({behavior:NX.rm&&NX.rm()?"auto":"smooth",block:"start"});try{sfx("page")}catch(e){}return}
  if(!R.deep&&R.B.deep.length){half();return}finish()}
/* the main idea is done; the deeper part is the student's choice */
function half(){if(R.a.querySelector(".xr-half")){finish();return}var d=document.createElement("div");d.className="xr-half xs new";d.innerHTML=AXI("cheer",120,"")+'<h2>'+T3("You have the main idea","Главное ты понял","Asosiysini tushunding")+'</h2><p>'+(R.B.eng?T3("","Дальше есть дополнительная глава: больше примеров и задач. Она пока на английском.","Yana bitta qoʻshimcha bob bor: koʻproq misol va masala. U hozircha ingliz tilida."):T3("There is an extra chapter with more examples, common mistakes and exam questions. About "+R.B.dmins+" minutes.","Есть дополнительная глава: ещё примеры, частые ошибки и вопросы с экзаменов. Примерно "+R.B.dmins+" мин.","Qoʻshimcha bob ham bor: yana misollar, koʻp uchraydigan xatolar va imtihon savollari. Taxminan "+R.B.dmins+" daqiqa."))+'</p><div class="xe-n" style="justify-content:center"><button type="button" class="x3b" data-deep>'+ic("layers")+'<span>'+W().deep+'</span></button></div>';
  R.body.appendChild(d);R.go.innerHTML='<span>'+W().fin+'</span>'+ic("check");d.scrollIntoView({behavior:"smooth",block:"center"})}
function deeper(){var h=R.a.querySelector(".xr-half");if(h)h.remove();R.deep=true;var n=R.st.length;R.st=R.st.concat(R.B.deep);for(var i=n;i<R.st.length;i++)R.body.appendChild(stepHTML(i));next()}
function finish(){hush();var r=R,u=r.u,l=r.l,nx=u.lessons[r.li+1],was=S.lessons[r.key],xp0=S.xp||0,V=window.X4M&&X4M.of(r.key),realm=r.r,unitDone=!nx;
  /* everything that used to happen at the end of a lesson still happens: XP, quests, streak, trophies */
  var cf=window.confetti,h=document.createElement("div");h.style.cssText="position:fixed;left:-9999px;top:0;width:400px;height:10px;overflow:hidden";h.innerHTML='<div id="plStage"></div><div id="plSeg"></div><button id="plNext"></button><button id="plBack"></button><span id="plCount"></span>';BD.appendChild(h);
  try{window.confetti=confetti=function(){};LP={u:u,l:l,li:r.li,seq:[{kind:"cover"}],i:0,key:r.key,b:{pages:[],terms:[],rec:{f:[],t:[],x:[]}},ck:r.ck,okc:r.ok,_u:1,_nxt:1};lpFinish()}catch(e){try{markLesson(u.id,l.id)}catch(x){}}finally{window.confetti=confetti=cf;LP=null;h.remove()}
  S.lpos[r.key]=0;saveS();document.querySelectorAll(".celeb").forEach(function(x){x.remove()});
  var F=[],K=[];r.B.main.forEach(function(s){s.n.forEach(function(n){[n].concat([].slice.call(n.querySelectorAll?n.querySelectorAll(".fbox,.tip"):[])).forEach(function(x){if(x.matches&&x.matches(".fbox")&&F.length<4&&F.indexOf(x.innerHTML)<0)F.push(x.innerHTML);if(x.matches&&x.matches(".tip")&&K.length<4){var c=x.cloneNode(true),b=c.querySelector("b");if(b&&/^(key idea|главное|asosiy|quick check|быстрая|tez)/i.test(text(b)))b.remove();var t=c.innerHTML.trim();if(t&&K.indexOf(t)<0)K.push(t)}})})});
  if(!K.length){r.st.forEach(function(s){if(K.length<4&&s.t&&!s.q&&!s.book)K.push(s.t)})}
  var gain=Math.max(0,(S.xp||0)-xp0),wr=(S.reflect&&S.reflect[r.key])||"";
  r.a.querySelector(".xr-in").innerHTML='<div class="xf">'+AXI(r.ck&&r.ok<r.ck/2?"happy":"cheer",178,"")+'<h1>'+T3("Lesson done","Урок пройден","Dars tugadi")+'</h1><p>'+(r.ck?T3("You answered "+r.ok+" of "+r.ck+" questions right. ","Верных ответов: "+r.ok+" из "+r.ck+". ","Toʻgʻri javoblar: "+r.ck+" tadan "+r.ok+" tasi. "):"")+(was?T3("Coming back is how it stays in your head.","Повторение — это то, что оставляет знания в голове.","Qaytib takrorlash bilimni xotirada saqlaydi."):T3("Now say the main idea out loud, in your own words.","А теперь скажи главную мысль вслух, своими словами.","Endi asosiy gʻoyani oʻz soʻzlaring bilan ovoz chiqarib ayt."))+'</p>'+(gain?'<div class="xf-x">'+ic("zap")+'+'+gain+' XP</div>':'')+
   '<div class="xf-r">'+(F.length||K.length?'<div class="xf-c"><h3>'+T3("Remember this","Запомни","Eslab qol")+'</h3>'+F.map(function(x){return '<div class="fbox x4f">'+x+'</div>'}).join("")+(K.length?'<ul>'+K.map(function(x){return '<li>'+x+'</li>'}).join("")+'</ul>':'')+'</div>':'')+
   '<div class="xf-c"><h3>'+T3("Explain it to Axi","Объясни Акси","Axiga tushuntirib ber")+'</h3><textarea class="xf-t" placeholder="'+T3("Two or three sentences, as if to a friend. If you get stuck, that is the part to read again.","Два-три предложения, как другу. Где запнёшься, то место и перечитай.","Ikki-uch gap, xuddi doʻstingga aytgandek. Qayerda qiynalsang, oʻsha joyni qayta oʻqi.")+'">'+esc(wr)+'</textarea></div></div>'+
   '<div class="xf-n">'+(nx?'<a class="x3b pri" href="#/lesson/'+u.id+'/'+nx.id+'"><span>'+T3("Next: ","Дальше: ","Keyingisi: ")+esc(nx.t)+'</span>'+ic("chevR")+'</a>':'<a class="x3b pri" href="#/quiz/'+u.id+'"><span>'+T3("Unit finished. Take the test","Раздел закончен. Пройди тест","Boʻlim tugadi. Testdan oʻt")+'</span>'+ic("chevR")+'</a>')+'<div class="two"><a class="x3b" href="#/practice/'+u.id+'">'+ic("pen")+'<span>'+T3("Practise this","Потренироваться","Mashq qilish")+'</span></a><a class="x3b" href="#/subject/'+realm+'">'+ic("list")+'<span>'+T3("All lessons","Все уроки","Barcha darslar")+'</span></a></div></div></div>';
  var tx=r.a.querySelector(".xf-t");tx.onchange=function(){S.reflect=S.reflect||{};var v=tx.value.trim();if(v){S.reflect[r.key]=v;try{NX.emit("reflect")}catch(e){}}else delete S.reflect[r.key];saveS()};
  r.a.querySelector(".xr-bt").remove();r.a.querySelector(".xr-pr i").style.width="100%";top_();R=null;try{if(!was)cf(70)}catch(e){}BD.classList.remove("x4-read-lock")}

/* ---------- 5. reading aloud ---------- */
var TT=null;function hush(){if(TT){try{TT.stop()}catch(e){}TT=null}var b=document.querySelector(".xr [data-say]");if(b)b.classList.remove("on")}
function say(){if(TT){hush();return}if(!R)return;var i=Math.max(0,R.i),tx="";if(R.i<0){var c=R.a.querySelector(".xr-cv");tx=text(c.querySelector("h1"))+". "+text(c.querySelector(".ld")||{textContent:""})}else{var s=R.body.querySelector('.xs[data-i="'+i+'"] .xb');tx=[].slice.call(s.children).filter(function(n){return !n.matches("pre,.nxv,.minilab,.fig,.axf,.cb,.qc,table,.tw4,.nxd-tabfig")}).map(text).filter(Boolean).map(function(t){return /[.!?…:]$/.test(t)?t:t+"."}).join(" ")}
  if(!tx)return;try{vUnlock()}catch(e){}var b=R.a.querySelector("[data-say]");b.classList.add("on");try{TT=ttsPlay(vBuild(tx).chunks,{done:hush,fail:function(){hush();toast(T3("Your browser has no voice for this language","В браузере нет голоса для этого языка","Brauzerda bu til uchun ovoz yoʻq"))}},{rate:(S.voice&&S.voice.rrate)||1,lang:lg()})}catch(e){hush()}}

/* ---------- 6. menu: text size, light, contents ---------- */
function menu(){var o=document.querySelector(".xr-mn");if(o){o.remove();return}var d=document.createElement("div"),th=document.documentElement.getAttribute("data-theme"),sv=(S.saved||[]).indexOf(R.key)>-1,nt=(S.notes||{})[R.key];d.className="xr-mn";
  d.innerHTML='<h4>'+T3("Text size","Размер текста","Matn oʻlchami")+'</h4><div class="sg">'+[1,2,3].map(function(n){return '<button type="button" data-fs="'+n+'" class="'+(FS()===n?"on":"")+'" style="font-size:'+(12+n*3)+'px">'+T3("Aa","Аа","Aa")+'</button>'}).join("")+'</div><h4>'+T3("Light","Свет","Yorugʻlik")+'</h4><div class="sg"><button type="button" data-th="dark" class="'+(th!=="light"?"on":"")+'">'+T3("Night","Ночь","Tun")+'</button><button type="button" data-th="light" class="'+(th==="light"?"on":"")+'">'+T3("Day","День","Kun")+'</button></div><h4>'+T3("In this lesson","В этом уроке","Bu darsda")+'</h4>'+R.st.map(function(s,i){return s.t?'<button type="button" class="it'+(i<=R.i?" sn":" off")+'" data-to="'+i+'"><i></i><span>'+s.t.replace(/<[^>]+>/g,"")+'</span></button>':''}).join("")+
   '<h4>'+T3("More","Ещё","Yana")+'</h4><button type="button" class="it" data-save>'+ic("bookmark")+'<span>'+(sv?T3("Saved. Remove","Сохранён. Убрать","Saqlangan. Olib tashlash"):T3("Save the lesson","Сохранить урок","Darsni saqlash"))+'</span></button><button type="button" class="it" data-note>'+ic("pen")+'<span>'+(nt?T3("My note","Моя заметка","Yozuvim"):T3("Write a note","Написать заметку","Yozuv qoldirish"))+'</span></button><a class="it" href="#/textbook/'+R.r+'/'+R.u.id+'/'+R.l.id+'">'+ic("book")+'<span>'+T3("Read as a textbook","Читать как учебник","Darslik kabi oʻqish")+'</span></a><button type="button" class="it" data-every>'+ic("layers")+'<span>'+T3("Open every step","Открыть все шаги","Barcha qadamlarni ochish")+'</span></button>';
  d.onclick=function(e){var b=e.target.closest("[data-fs],[data-th],[data-to],[data-save],[data-note],[data-every],a");if(!b)return;var x=R&&R.a.querySelector(".xr");
    if(b.dataset.fs){S.x4fs=+b.dataset.fs;saveS();x.className="xr fs"+S.x4fs;d.querySelectorAll("[data-fs]").forEach(function(q){q.classList.toggle("on",q===b)});return}
    if(b.dataset.th){try{if((document.documentElement.getAttribute("data-theme")==="light")!==(b.dataset.th==="light")){setTheme(b.dataset.th)}}catch(q){}d.querySelectorAll("[data-th]").forEach(function(q){q.classList.toggle("on",q===b)});return}
    d.remove();if(b.dataset.to!==undefined){var i=+b.dataset.to;for(var k=R.i+1;k<=i;k++)show(k,true);saveS();R.body.querySelector('.xs[data-i="'+i+'"]').scrollIntoView({behavior:"smooth"})}
    else if("save" in b.dataset){S.saved=S.saved||[];var j=S.saved.indexOf(R.key);if(j>-1)S.saved.splice(j,1);else S.saved.unshift(R.key);saveS();toast(j>-1?T3("Removed","Убрано","Olib tashlandi"):T3("Saved. Find it in Me → Saved","Сохранено. Ищи в «Я → Сохранённое»","Saqlandi. «Men → Saqlanganlar» boʻlimida"))}
    else if("note" in b.dataset){try{noteOpen(R.u.id,R.l.id)}catch(q){}}
    else if("every" in b.dataset){for(var z=R.i+1;z<R.st.length;z++)show(z,true);saveS()}};
  BD.appendChild(d);setTimeout(function(){document.addEventListener("pointerdown",function f(e){if(!d.contains(e.target)&&!e.target.closest("[data-mn]")){d.remove()}if(!d.isConnected)document.removeEventListener("pointerdown",f)})},0)}

/* ---------- 7. clicks and keys ---------- */
function click(e){var t=e.target,b;if(!R&&!t.closest("[data-x]"))return;
  if(b=t.closest("[data-x]")){hush();BD.classList.remove("x4-read");var k=(R&&R.r)||QCUR||"math";go("/subject/"+k);return}
  if(t.closest("[data-go]")){if(R.a.querySelector(".xr-half"))finish();else next();return}
  if(t.closest("[data-deep]")){deeper();return}if(t.closest("[data-mn]")){menu();return}if(t.closest("[data-say]")){say();return}
  if(t.closest("[data-axi]")){chatOpen();return}
  if(b=t.closest("[data-st],[data-al]")){var x=b.closest(".xe"),H=[].slice.call(x.querySelectorAll(".xe-s>li[hidden]"));(b.hasAttribute("data-al")?H:H.slice(0,1)).forEach(function(li){li.hidden=false;li.classList.add("new")});if(!x.querySelector(".xe-s>li[hidden]"))x.querySelector(".xe-n").remove();else{x.querySelector("[data-st] span").textContent=W().step;x.querySelector("[data-al]").hidden=false}return}
  if(b=t.closest("[data-mo]")){X4M.play(b.getAttribute("data-mo"));return}}
document.addEventListener("keydown",function(e){if(!R||!document.querySelector(".xr")||/INPUT|TEXTAREA|SELECT/.test((e.target||{}).tagName||"")||document.querySelector(".modal,.x4m")||e.metaKey||e.ctrlKey||e.altKey)return;if(e.key==="ArrowRight"||(e.key==="Enter"&&!/^(BUTTON|A)$/.test(e.target.tagName))){e.preventDefault();if(R.a.querySelector(".xr-half"))finish();else next()}else if(e.key==="Escape"){var m=document.querySelector(".xr-mn");if(m)m.remove()}});
/* count answers inside the lesson */
(function(){var f=window.qchPick;if(typeof f==="function")window.qchPick=qchPick=function(b,i){var q=b.closest(".qch");if(R&&q&&!q._x4){q._x4=1;R.ck++;if(i===+q.getAttribute("data-a"))R.ok++}return f.apply(this,arguments)};
  var c=window.qcCheck;if(typeof c==="function")window.qcCheck=qcCheck=function(b){var q=b.closest(".qc"),r=c.apply(this,arguments);try{if(R&&q&&!q._x4){var o=q.querySelector(".explain");if(o){q._x4=1;R.ck++;if(o.classList.contains("ok"))R.ok++}}}catch(e){}return r}})();
NX.on("route",function(p){if(p[0]!=="lesson"){hush();R=null;var m=document.querySelector(".xr-mn");if(m)m.remove()}});

/* ---------- the route ---------- */
viewLesson=function(a,uid,lid){hush();LP=null;var u=findUnit(uid);if(!u){go("/");return}var li=-1;u.lessons.forEach(function(x,i){if(x.id===lid)li=i});if(li<0){go("/unit/"+uid);return}draw(a,u,u.lessons[li],li);try{S.last=uid+"/"+lid}catch(e){}};
X4.lesson=function(){return R};X4.build=build;
})();
